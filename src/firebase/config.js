
import { initializeApp } from "firebase/app";
import { getAnalytics } from "firebase/analytics";
import { getFirestore } from "firebase/firestore";
import { getStorage } from "firebase/storage";
import { getAuth } from "firebase/auth";

const firebaseConfig = {
  apiKey: "AIzaSyDN_vivUHft11xCI9ySIx-tZqf8uuucnpM",
  authDomain: "olx-clone-4553b.firebaseapp.com",
  projectId: "olx-clone-4553b",
  storageBucket: "olx-clone-4553b.firebasestorage.app",
  messagingSenderId: "33632512817",
  appId: "1:33632512817:web:c8b9762b2f5d6763549e10"
};

// Initializing  Firebase
const app = initializeApp(firebaseConfig);
const analytics = getAnalytics(app);
const db = getFirestore(app);
const auth = getAuth(app);
const storage = getStorage(app);

export {db, auth, storage};