import { createContext, useContext, useState, useEffect } from 'react';

const AccessibilityContext = createContext();

// eslint-disable-next-line react-refresh/only-export-components
export const useAccessibility = () => {
  const context = useContext(AccessibilityContext);
  if (!context) {
    throw new Error('useAccessibility must be used within AccessibilityProvider');
  }
  return context;
};

// Get initial settings from localStorage
const getInitialSettings = () => {
  const savedSettings = localStorage.getItem('accessibilitySettings');
  if (savedSettings) {
    try {
      return JSON.parse(savedSettings);
    } catch {
      return {
        fontSize: 'medium',
        colorTheme: 'light',
        audioEnabled: true,
        animationSpeed: 'normal',
        symbolMode: false,
        userType: 'child',
      };
    }
  }
  return {
    fontSize: 'medium',
    colorTheme: 'light',
    audioEnabled: true,
    animationSpeed: 'normal',
    symbolMode: false,
    userType: 'child',
  };
};

export const AccessibilityProvider = ({ children }) => {
  const [settings, setSettings] = useState(getInitialSettings);

  // Save settings to localStorage whenever they change
  useEffect(() => {
    localStorage.setItem('accessibilitySettings', JSON.stringify(settings));
    // Apply settings to document
    document.documentElement.setAttribute('data-font-size', settings.fontSize);
    document.documentElement.setAttribute('data-theme', settings.colorTheme);
    document.documentElement.setAttribute('data-animation', settings.animationSpeed);
  }, [settings]);

  const updateSetting = (key, value) => {
    setSettings(prev => ({ ...prev, [key]: value }));
  };

  const playAudio = (text) => {
    if (settings.audioEnabled && 'speechSynthesis' in window) {
      const utterance = new SpeechSynthesisUtterance(text);
      utterance.rate = 0.9; // Slightly slower for clarity
      utterance.pitch = 1.0;
      utterance.volume = 0.8;
      window.speechSynthesis.speak(utterance);
    }
  };

  return (
    <AccessibilityContext.Provider value={{ settings, updateSetting, playAudio }}>
      {children}
    </AccessibilityContext.Provider>
  );
};
