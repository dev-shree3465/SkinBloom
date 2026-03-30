import { useScanner } from '../hooks/scanning/useScanner';
import { useProfile } from '../hooks/profile/useProfile';
import { ScannerSteps } from '../components/scanning/ScannerSteps';
import { ExpiryDetails } from '../components/scanning/ExpiryDetails';
import { CameraInterface } from '../components/scanning/CameraInterface';
import { ResultCard } from '../components/scanning/result/ResultCard';

export const Scanner = ({ core, onScanComplete }) => {
  const {
    scanStep, setScanStep,
    scanMethod, setScanMethod,
    capturedImages,
    manualDate, setManualDate,
    knowExpiry, setKnowExpiry,
    scanResult,
    handleAction, handleUpload, handleFinalSave, handleDiscard, resetScanner
  } = useScanner(core, onScanComplete);

  const { displaySkinType, activeConditions } = useProfile(core);

  const isCenteredStep = scanStep === 'SCAN_START' || scanStep === 'PROCESSING';

  return (
    <div className={`w-full flex flex-col ${isCenteredStep ? 'justify-center items-center min-h-[70vh]' : ''} transition-all duration-500`}>
      <div className="w-full max-w-2xl mx-auto relative px-2">

        {/* 1. INITIAL STEPS */}
        {(scanStep === 'CHOICE' || scanStep === 'METHOD_SELECT') && (
          <ScannerSteps
            scanStep={scanStep}
            setScanStep={setScanStep}
            setScanMethod={setScanMethod}
            skinType={displaySkinType}
            activeConditions={activeConditions}
          />
        )}

        {/* 2. EXPIRY LOGGING */}
        {scanStep === 'QUICK_LOG_DATE' && (
          <ExpiryDetails
            knowExpiry={knowExpiry}
            setKnowExpiry={setKnowExpiry}
            manualDate={manualDate}
            setManualDate={setManualDate}
            setScanStep={setScanStep}
            resetScanner={resetScanner}
          />
        )}

        {/* 3. CAPTURE INTERFACE */}
        {(scanStep === 'SCAN_START' || scanStep === 'PROCESSING') && (
          <CameraInterface
            scanStep={scanStep}
            scanMethod={scanMethod}
            capturedImages={capturedImages}
            handleAction={handleAction}
            handleUpload={handleUpload}
            resetScanner={resetScanner}
          />
        )}

        {/* 4. RESULT POPUP */}
        {scanResult && (
          <ResultCard
            result={scanResult}
            onClose={handleDiscard}
            onSave={handleFinalSave}
          />
        )}
      </div>
    </div>
  );
};