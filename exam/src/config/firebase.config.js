import { initializeApp } from "firebase/app";
import { getFirestore } from "firebase/firestore";
import { getAuth } from "firebase/auth";

const firebaseConfig = {
  apiKey: "AIzaSyDE8rzLYvNtGF7J7OTawuUIKUSW8s5bNC8",
  authDomain: "recipe-bce08.firebaseapp.com",
  projectId: "recipe-bce08",
  storageBucket: "recipe-bce08.firebasestorage.app",
  messagingSenderId: "896506433866",
  appId: "1:896506433866:web:fdeab2c266b7e91317f1b3"
};


const app = initializeApp(firebaseConfig);
export const db = getFirestore(app);
export const auth = getAuth(app);