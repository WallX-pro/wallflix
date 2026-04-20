import { initializeApp } from "firebase/app";
import { getAuth, GoogleAuthProvider, signInWithPopup, signOut } from "firebase/auth";

const firebaseConfig = {
  apiKey: "AIzaSyBvEVwYoVebQRoFnNzuuBv81cysX7S6tq4",
  authDomain: "wallflix-ef587.firebaseapp.com",
  projectId: "wallflix-ef587",
  storageBucket: "wallflix-ef587.firebasestorage.app",
  messagingSenderId: "883472670682",
  appId: "1:883472670682:web:0eb63e4d3853b987c6eae3",
  measurementId: "G-ZJZZX1Z3EJ"
};

const app = initializeApp(firebaseConfig);
export const auth = getAuth(app);
const provider = new GoogleAuthProvider();

export const loginWithGoogle = async () => {
  try {
    const result = await signInWithPopup(auth, provider);
    return result.user;
  } catch (error) {
    console.error("Error signing in with Google", error);
    throw error;
  }
};

export const logout = async () => {
  try {
    await signOut(auth);
  } catch (error) {
    console.error("Error signing out", error);
    throw error;
  }
};
