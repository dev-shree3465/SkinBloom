import { useAge } from "../age/useAge";

export const useProfile = (core = {}) => {
  const {
    user = null,
    skinProfile = null,
    setIsNewRegistration = () => { },
    notify = () => { }
  } = core;

  const isLoggedIn = !!user;

  const currentAge = user?.age || (skinProfile?.birthYear ? new Date().getFullYear() - skinProfile.birthYear : 0);
  const { ageMode } = useAge(currentAge, notify);

  const getAge = () => {
    if (user?.age) return user.age;
    if (skinProfile?.birthYear) return new Date().getFullYear() - skinProfile.birthYear;
    return 0;
  };

  const handleResetProfile = () => {
    if (!user) return;
    setIsNewRegistration(true);
    notify("Profile Reset! Retake the quiz.", "info");
  };

  // Variables for UI display
  const displayName = isLoggedIn ? (user.name || "User") : "Guest User";
  const displayAge = isLoggedIn ? getAge() : "0";
  const userId = isLoggedIn && user.id ? `SKIN-${user.id.toString().slice(-4)}` : "Not Available";
  const displayEmail = isLoggedIn ? (user.email || "Email not linked") : "Email not linked";
  const displayPhone = isLoggedIn ? (user.phone || "Phone not linked") : "Phone not linked";

  // --- DATA LOGIC START ---
  let typeValue = "NONE";
  let activeConditions = [];

  if (isLoggedIn && skinProfile) {
    // Get the Type
    typeValue = skinProfile.type || skinProfile.skinType || "NONE";

    // Get the Conditions (The 8 flags)
    const conditions = skinProfile.conditions || {};
    activeConditions = Object.entries(conditions)
      .filter(([, value]) => value === true)
      .map(([key]) => key.replace('is', ''));

    if (activeConditions.length === 0) {
      activeConditions.push("Healthy Balance");
    }
  }

  return {
    displayName,
    displayAge,
    userId,
    displayEmail,
    displayPhone,
    displaySkinType: typeValue.toUpperCase(),
    activeConditions,
    isLoggedIn,
    handleResetProfile,
    getAge, ageMode
  };
};