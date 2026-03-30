import { useState, useEffect, useRef, useMemo } from 'react';
import { parseExpiryDate } from '../../utils/scanning/scannerUtils';

export const useNotification = (scannedProducts = []) => {
  const [showNotifications, setShowNotifications] = useState(false);
  const dropdownRef = useRef(null);

  const expiryNotifications = useMemo(() => {
    const today = new Date();
    today.setHours(0, 0, 0, 0);

    return (scannedProducts || [])
      .map(p => ({
        ...p,
        expiryDateObj: parseExpiryDate(p.expiry)
      }))
      .filter(p => {
        if (!p.expiryDateObj) return false;
        const diffTime = p.expiryDateObj.getTime() - today.getTime();
        const diffDays = Math.ceil(diffTime / (1000 * 60 * 60 * 24));
        return diffDays >= -1 && diffDays <= 5;
      });
  }, [scannedProducts]);

  useEffect(() => {
    const handleClickOutside = (e) => {
      if (dropdownRef.current && !dropdownRef.current.contains(e.target)) {
        setShowNotifications(false);
      }
    };
    document.addEventListener("mousedown", handleClickOutside);
    return () => document.removeEventListener("mousedown", handleClickOutside);
  }, []);

  return {
    showNotifications,
    dropdownRef,
    expiryNotifications,
    toggleNotifications: () => setShowNotifications(!showNotifications),
    closeNotifications: () => setShowNotifications(false)
  };
};