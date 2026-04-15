import React, { createContext, useContext, useEffect, useState } from 'react';
import { initFirebaseFeatures } from './firebase';

interface FirebaseContextType {
  isReady: boolean;
  remoteConfig: any;
  analytics: any;
}

const FirebaseContext = createContext<FirebaseContextType>({
  isReady: false,
  remoteConfig: null,
  analytics: null,
});

export const FirebaseProvider: React.FC<{ children: React.ReactNode }> = ({ children }) => {
  const [state, setState] = useState<FirebaseContextType>({
    isReady: false,
    remoteConfig: null,
    analytics: null,
  });

  useEffect(() => {
    const init = async () => {
      const features = await initFirebaseFeatures();
      setState({
        isReady: true,
        remoteConfig: features.remoteConfig,
        analytics: features.analytics,
      });
    };
    init();
  }, []);

  return (
    <FirebaseContext.Provider value={state}>
      {children}
    </FirebaseContext.Provider>
  );
};

export const useFirebase = () => useContext(FirebaseContext);
