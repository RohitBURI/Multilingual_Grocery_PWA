import React, { createContext, useState, useContext } from 'react';

const LanguageContext = createContext();

export const LanguageProvider = ({ children }) => {
  const [inputLanguage, setInputLanguage] = useState(null);
  const [outputLanguage, setOutputLanguage] = useState(null);
  const [isLocationDetectionOn, setIsLocationDetectionOn] = useState(false);

  return (
    <LanguageContext.Provider
      value={{
        inputLanguage,
        setInputLanguage,
        outputLanguage,
        setOutputLanguage,
        isLocationDetectionOn,
        setIsLocationDetectionOn,
      }}>
      {children}
    </LanguageContext.Provider>
  );
};

export const useLanguage = () => useContext(LanguageContext);
