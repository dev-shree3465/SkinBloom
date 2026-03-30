import { useState } from 'react';
import { useAge } from '../age/useAge';

export const useQuiz = (core, initialAge) => {
  const {
    setUser, setSkinProfile, setPendingUser, pendingUser, user,
    setIsNewRegistration, setShowSuccessPopup, setActiveTab, notify
  } = core;

  const {
    birthDate, setBirthDate,
    showAgeStep, setShowAgeStep,
    calculatedAge, validateAndSetAge, ageMode
  } = useAge(initialAge, notify);

  const [currentStep, setCurrentStep] = useState(0);
  const [answers, setAnswers] = useState([]);
  const [showSummary, setShowSummary] = useState(false);
  const [isTransitioning, setIsTransitioning] = useState(false);

  const handleAnswer = (option) => {
    const newAnswers = [...answers];
    newAnswers[currentStep] = option;
    setAnswers(newAnswers);

    if (currentStep < 6) {
      setCurrentStep(prev => prev + 1);
    } else {
      setIsTransitioning(true);
      setTimeout(() => {
        setShowSummary(true);
        setIsTransitioning(false);
      }, 700);
    }
  };

  const handleBack = () => {
    if (currentStep > 0) setCurrentStep(prev => prev - 1);
  };

  const handleSummaryBack = () => {
    setShowSummary(false);
    setCurrentStep(6);
  };

  const confirmFinalResults = () => {
    // 1. CALCULATE OIL SCORE (Uses Q1, Q2, Q4, Q7)
    const oilScore = answers.reduce((sum, ans) => {
      return sum + (ans.isSensitive ? 0 : (ans.points || 0));
    }, 0);

    const finalAge = calculatedAge || initialAge;

    // 2. MAPPING THE CONDITIONS (Using Q3, Q5, Q6 + Logical Inferences)
    const conditions = {
      // Q5: Reaction to products + Q3: Redness/Burning
      sensitive: answers[4]?.code === 'A' || answers[2]?.code === 'D',

      // Q3: Breakout frequency
      acneprone: answers[2]?.code === 'A' || answers[2]?.code === 'B',

      // Q6: Cold weather reaction + Q1: Midday tightness
      dehydrated: answers[5]?.code === 'A' || answers[0]?.code === 'C',

      // Q5: Immediate stinging/itching (Classic barrier failure)
      damagedbarrier: answers[4]?.code === 'A',

      // Q3: Chronic redness/burning
      eczema: answers[2]?.code === 'D',

      // Q3: Redness triggered by environment/products
      rosacea: answers[2]?.code === 'D',

      // Set to false as these require visual confirmation/specialist input
      fungalacne: false,
      hyperpigmentation: false
    };

    // 3. DETERMINING PRIMARY SKIN TYPE (Based on Q1, Q2, Q4, Q7)
    let finalType = "";
    if (oilScore >= 16) finalType = "oily";
    else if (oilScore >= 11) finalType = "combination";
    else if (oilScore >= 6) finalType = "normal";
    else finalType = "dry";

    const newProfile = {
      type: finalType,
      conditions: conditions,
      answers: answers,
      birthYear: new Date().getFullYear() - finalAge,
      age: String(finalAge),
      date: new Date().toISOString()
    };

    // 3. PERSISTENCE
    setSkinProfile(newProfile);
    setShowSuccessPopup(true);

    const targetEmail = user?.email || pendingUser?.email;

    if (targetEmail) {
      const allProfiles = JSON.parse(localStorage.getItem(`skinbloom_all_profiles`) || "{}");
      allProfiles[targetEmail] = newProfile;
      localStorage.setItem(`skinbloom_all_profiles`, JSON.stringify(allProfiles));

      const registeredUsers = JSON.parse(localStorage.getItem("skinbloom_registered_users") || "[]");

      if (pendingUser) {
        const finalUser = { ...pendingUser, age: String(finalAge) };
        localStorage.setItem("skinbloom_registered_users", JSON.stringify([...registeredUsers, finalUser]));
        setUser(finalUser);
        setPendingUser(null);
      } else {
        const updatedUsers = registeredUsers.map(u => {
          if (u.email.toLowerCase() === targetEmail.toLowerCase()) {
            return { ...u, age: String(finalAge) };
          }
          return u;
        });
        localStorage.setItem("skinbloom_registered_users", JSON.stringify(updatedUsers));
        setUser(prev => ({ ...prev, age: String(finalAge) }));
      }
    }

    setTimeout(() => {
      setShowSuccessPopup(false);
      setIsNewRegistration(false);
      setActiveTab(pendingUser ? 'DASHBOARD' : 'PROFILE');
    }, 3000);
  };

  const progress = (showSummary || isTransitioning) ? 100 : Math.round((currentStep  / 7) * 100);

  return {
    birthDate, setBirthDate, showAgeStep, setShowAgeStep,
    currentStep, handleAnswer, handleBack, handleSummaryBack,
    validateAndSetAge, calculatedAge, showSummary, answers, confirmFinalResults, ageMode,
    progress
  };
};