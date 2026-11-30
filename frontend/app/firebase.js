import { initializeApp, getApps, getApp } from "firebase/app";
import { getAuth } from "firebase/auth";

const firebaseConfig = {
  apiKey: "AIzaSyBVHoyQH18gswbnXz_9fFg_mHrANXJfIrQ",
  authDomain: "notes-f78bf.firebaseapp.com",
  projectId: "notes-f78bf",
  storageBucket: "notes-f78bf.firebasestorage.app",
  messagingSenderId: "491056964722",
  appId: "1:491056964722:web:d346dce393928542550eeb"
};

// This checks if an app already exists. If it does, use it. If not, create it.
const app = !getApps().length ? initializeApp(firebaseConfig) : getApp();
export const auth = getAuth(app);