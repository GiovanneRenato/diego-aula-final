import { initializeApp } from 'firebase/app';
import { getAuth } from 'firebase/auth';
import { getFirestore } from 'firebase/firestore';
import { getAnalytics, isSupported as isAnalyticsSupported } from 'firebase/analytics';
import { getRemoteConfig, fetchAndActivate, getValue } from 'firebase/remote-config';
import firebaseConfig from '../firebase-applet-config.json';

// Initialize Firebase
const app = initializeApp(firebaseConfig);

// Initialize Services
export const auth = getAuth(app);
export const db = getFirestore(app, firebaseConfig.firestoreDatabaseId);

// Analytics and Remote Config are initialized asynchronously or conditionally
export const initFirebaseFeatures = async () => {
  let analytics = null;
  if (await isAnalyticsSupported()) {
    analytics = getAnalytics(app);
  }

  const remoteConfig = getRemoteConfig(app);
  remoteConfig.settings.minimumFetchIntervalMillis = 3600000; // 1 hour
  
  // Default values for Remote Config
  remoteConfig.defaultConfig = {
    'hero_title': 'Transforme links em experiências visuais.',
    'show_share_button': true,
  };

  try {
    await fetchAndActivate(remoteConfig);
  } catch (err) {
    console.error('Failed to fetch Remote Config:', err);
  }

  return { analytics, remoteConfig };
};

export { getValue };
export default app;
