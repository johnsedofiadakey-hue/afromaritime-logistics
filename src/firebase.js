// src/firebase.js
import { initializeApp } from "firebase/app";
import { getFirestore } from "firebase/firestore";

// --- AFROMARITIME LOGISTICS CLOUD CONFIGURATION ---
const firebaseConfig = {
  apiKey: "AIzaSyCkYA_NHUzA42PqS2reM1D7NG2NlmXOfTM",
  authDomain: "afromaritmelogistics.firebaseapp.com",
  projectId: "afromaritmelogistics",
  storageBucket: "afromaritmelogistics.firebasestorage.app",
  messagingSenderId: "356049972886",
  appId: "1:356049972886:web:780fd921f635818df3dcb7"
};

// 1. Initialize the Firebase Application
export const app = initializeApp(firebaseConfig);

// 2. Export the Database Connection so the App can use it
export const db = getFirestore(app);