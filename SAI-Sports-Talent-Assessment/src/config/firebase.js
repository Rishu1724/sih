import { initializeApp } from 'firebase/app';
import { getAuth } from 'firebase/auth';
import { getFirestore } from 'firebase/firestore';
import { getAnalytics, isSupported } from 'firebase/analytics';
import { Platform } from 'react-native';

// Your web app's Firebase configuration
const firebaseConfig = {
  apiKey: "AIzaSyCUK6Fp1Z--Sl-b9jG9HpwIYqT7WKAOqR0",
  authDomain: "sihnew-4c27b.firebaseapp.com",
  projectId: "sihnew-4c27b",
  storageBucket: "sihnew-4c27b.appspot.com",
  messagingSenderId: "1097171240577",
  appId: "1:1097171240577:web:6dea794e40e68408cbaf80"
};

// Initialize Firebase
const app = initializeApp(firebaseConfig);

// Initialize Firebase Auth
export const auth = getAuth(app);

// Initialize Firestore
export const db = getFirestore(app);

// Initialize Analytics (only for web platform and when supported)
export let analytics = null;
if (Platform.OS === 'web') {
  isSupported().then(yes => {
    if (yes) {
      analytics = getAnalytics(app);
    }
  });
}

export default app;