import { useState, useMemo } from 'react';

export const useAge = (initialAge, notify, savedBirthDate) => {
  const calculateAgeLogic = (dobString) => {
    if (!dobString) return null;
    const today = new Date();
    const birthDateObj = new Date(dobString);
    if (isNaN(birthDateObj.getTime())) return null;

    let age = today.getFullYear() - birthDateObj.getFullYear();
    const monthDiff = today.getMonth() - birthDateObj.getMonth();
    if (monthDiff < 0 || (monthDiff === 0 && today.getDate() < birthDateObj.getDate())) {
      age--;
    }
    return age;
  };

  const [birthDate, setBirthDate] = useState(savedBirthDate || '');

  const [internalAge, setInternalAge] = useState(null);

  const currentAge = useMemo(() => {
    return internalAge || calculateAgeLogic(savedBirthDate) || initialAge || 0;
  }, [internalAge, initialAge, savedBirthDate]);

  const [showAgeStep, setShowAgeStep] = useState(!initialAge && !savedBirthDate);

  const ageMode = useMemo(() => {
    if (currentAge === 0) return null;

    if (currentAge <= 12) {
      return { id: "ULTRA_SAFE", label: "Childhood Care", color: "text-blue-500", description: "Prioritizing gentle protection for your developing skin barrier." };
    }
    if (currentAge <= 24) {
      return { id: "BALANCING", label: "Teen & Young Adult", color: "text-green-500", description: "Balancing oil production and setting up long-term skin health." };
    }
    if (currentAge <= 35) {
      return { id: "PREVENTION", label: "Early Maintenance", color: "text-amber-500", description: "Preserving your natural glow and preventing early signs of stress." };
    }
    return { id: "REPAIR", label: "Adult Maintenance", color: "text-purple-500", description: "Deep recovery and high-performance repair for your skin's prime." };
  }, [currentAge]);

  const validateAndSetAge = (dobString) => {
    const age = calculateAgeLogic(dobString);

    if (age === null) {
      notify?.("Please enter a valid date.", "error");
      return null;
    }
    if (age < 0 || age > 100) {
      notify?.("Please enter a valid birth year.", "error");
      return null;
    }

    setInternalAge(age);
    setBirthDate(dobString);
    return age;
  };

  return {
    birthDate,
    setBirthDate,
    calculatedAge: currentAge,
    setCalculatedAge: setInternalAge,
    showAgeStep,
    setShowAgeStep,
    validateAndSetAge,
    ageMode
  };
};