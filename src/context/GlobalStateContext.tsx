import React, { createContext, useState, useContext} from 'react';
import type { ReactNode } from 'react';

interface GlobalContextType {
  isLoading: boolean;
  globalError: string | null;
  setLoading: (state: boolean) => void;
  setGlobalError: (message: string | null) => void;
}

const GlobalStateContext = createContext<GlobalContextType | undefined>(undefined);

export const GlobalStateProvider: React.FC<{ children: ReactNode }> = ({ children }) => {
  const [isLoading, setIsLoading] = useState(false);
  const [globalError, setGlobalError] = useState<string | null>(null);

  const setLoading = (state: boolean) => {
    setIsLoading(state);
  };

  const handleSetGlobalError = (message: string | null) => {
    setGlobalError(message);
    
    if (message) {
      setTimeout(() => setGlobalError(null), 5000);
    }
  };

  const value = {
    isLoading,
    globalError,
    setLoading,
    setGlobalError: handleSetGlobalError,
  };

  return (
    <GlobalStateContext.Provider value={value}>
      {children}
      {/* Optional: Add a global loading spinner/error banner component here */}
      {/* {isLoading && <GlobalSpinner />} */}
      {/* {globalError && <GlobalErrorBanner message={globalError} />} */}
    </GlobalStateContext.Provider>
  );
};

export const useGlobalState = () => {
  const context = useContext(GlobalStateContext);
  if (context === undefined) {
    throw new Error('useGlobalState must be used within a GlobalStateProvider');
  }
  return context;
};