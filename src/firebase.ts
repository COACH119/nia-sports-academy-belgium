import { initializeApp } from 'firebase/app';
import { getAuth, GoogleAuthProvider } from 'firebase/auth';
import { getFirestore } from 'firebase/firestore';
import { getAnalytics } from 'firebase/analytics';

const firebaseConfig = {
  apiKey: "AIzaSyDSItwhMI9gp9dKycqEkM6d0L_9J0OYiVE",
  authDomain: "nia-sports-academy-belgium.firebaseapp.com",
  databaseURL: "https://nia-sports-academy-belgium-default-rtdb.firebaseio.com",
  projectId: "nia-sports-academy-belgium",
  storageBucket: "nia-sports-academy-belgium.firebasestorage.app",
  messagingSenderId: "356018172011",
  appId: "1:356018172011:web:a94f1ffbf279f9cfc4412e",
  measurementId: "G-WP4QB9QPEL"
};

const app = initializeApp(firebaseConfig);
export const analytics = typeof window !== 'undefined' ? getAnalytics(app) : null;
export const auth = getAuth(app);
export const db = getFirestore(app);
export const googleProvider = new GoogleAuthProvider();
