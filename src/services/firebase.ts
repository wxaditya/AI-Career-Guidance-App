// src/services/firebase.ts
import { initializeApp } from "firebase/app";
import { getAuth } from "firebase/auth";
import { getFirestore } from "firebase/firestore";


const firebaseConfig = {
  apiKey: "AIzaSyCLm-m_ySeH37D4wBjtZw_snAvRyaWhqCg",
  authDomain: "career-guidance-free.firebaseapp.com",
  projectId: "career-guidance-free",
  storageBucket: "career-guidance-free.appspot.com",  // corrected
  messagingSenderId: "746103891501",
  appId: "1:746103891501:web:513534bd793941f6e9faa4",
};

const app = initializeApp(firebaseConfig);

export const auth = getAuth(app);
export const db = getFirestore(app);
export default app;
