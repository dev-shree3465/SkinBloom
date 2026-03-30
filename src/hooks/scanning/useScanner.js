import { useState, useEffect } from 'react';
import { getRandomScannedProduct, detectApplicationType, extractExpiryFromText } from '../../utils/scanning/scannerUtils';
import { getLiveStatus } from '../../utils/engine/safetyEngine';

export const useScanner = (core, onScanComplete) => {
  const { skinProfile, notify, setIsPopupActive } = core;

  const [scanStep, setScanStep] = useState('CHOICE');
  const [scanMethod, setScanMethod] = useState(null);
  const [manualDate, setManualDate] = useState('');
  const [knowExpiry, setKnowExpiry] = useState(null);
  const [scanResult, setScanResult] = useState(null);
  const [scannedProduct, setScannedProduct] = useState(null);
  const [tempData, setTempData] = useState({ appType: 'LEAVE_ON', foundExpiry: '' });

  const [capturedImages, setCapturedImages] = useState({
    front: null,
    back: null,
    expiry: null
  });

  useEffect(() => {
    setIsPopupActive(!!scanResult);
    return () => setIsPopupActive(false);
  }, [scanResult, setIsPopupActive]);

  const processFinalResults = async (dateStr) => {
    setScanStep('PROCESSING');
    await new Promise(resolve => setTimeout(resolve, 2000));

    const productToProcess = scannedProduct || getRandomScannedProduct();
    const currentAge = core.getDynamicAge();

    const productWithContext = {
      ...productToProcess,
      applicationType: tempData.appType
    };

    const liveSafety = getLiveStatus(productWithContext, { ...skinProfile, age: currentAge });

    setScanResult({
      ...productWithContext,
      status: liveSafety.status,
      reasons: liveSafety.reasons,
      expiry: dateStr || tempData.foundExpiry || "No Date",
      date: new Date().toISOString(),
      scannedTime: new Date().toLocaleTimeString([], { hour: '2-digit', minute: '2-digit' })
    });
    setScanStep('COMPLETED');
  };

  const handleAction = (type) => {
    setCapturedImages(prev => ({ ...prev, [type]: 'dummy_img_data' }));

    let activeProduct = scannedProduct;
    if (!activeProduct) {
      activeProduct = getRandomScannedProduct();
      setScannedProduct(activeProduct);
    }

    const ocrResult = activeProduct.name;

    if (type === 'front') {
      const detectedType = detectApplicationType(ocrResult);
      setTempData(prev => ({ ...prev, appType: detectedType }));
      notify?.("Brand Info captured", "success");
    }
    else if (type === 'back') {
      const expiryFromOcr = extractExpiryFromText(ocrResult);
      const typeFromOcr = detectApplicationType(ocrResult);

      setTempData(prev => ({ ...prev, appType: typeFromOcr, foundExpiry: expiryFromOcr }));
      notify?.("Ingredients captured", "success");

      if (expiryFromOcr || manualDate || knowExpiry === 'NO') {
        processFinalResults(manualDate || expiryFromOcr);
      } else {
        setScanMethod('CAMERA');
      }
    }
    else if (type === 'expiry') {
      notify?.("Expiry date captured", "success");
      processFinalResults(manualDate);
    }
  };

  const handleUpload = (e, type) => {
    const file = e.target.files?.[0];
    if (!file) return;
    setCapturedImages(prev => ({ ...prev, [type]: file }));

    const fileNameOcr = file.name;

    if (type === 'front') {
      setTempData(prev => ({ ...prev, appType: detectApplicationType(fileNameOcr) }));
      notify?.("Front label uploaded", "success");
    }
    else if (type === 'back') {
      const expiryFromOcr = extractExpiryFromText(fileNameOcr);
      setTempData(prev => ({ ...prev, foundExpiry: expiryFromOcr }));
      notify?.("Ingredients uploaded", "success");

      if (expiryFromOcr || manualDate || knowExpiry === 'NO') {
        processFinalResults(manualDate || expiryFromOcr);
      } else {
        setScanMethod('CAMERA');
        notify?.("Please use camera for expiry snapshot", "info");
      }
    }
  };

  const handleFinalSave = () => {
    onScanComplete(scanResult);
    setScanResult(null);
    resetScanner();
  };

  const handleDiscard = () => {
    setScanResult(null);
    resetScanner();
    setScanStep('CHOICE');
  };

  const resetScanner = () => {
    setScanStep('CHOICE');
    setScanMethod(null);
    setManualDate('');
    setKnowExpiry(null);
    setScannedProduct(null);
    setTempData({ appType: 'LEAVE_ON', foundExpiry: '' });
    setCapturedImages({ front: null, back: null, expiry: null });
  };

  return {
    scanStep, setScanStep, scanMethod, setScanMethod, capturedImages,
    manualDate, setManualDate, knowExpiry, setKnowExpiry, scanResult,
    handleAction, handleFinalSave, resetScanner, handleDiscard, handleUpload
  };
};