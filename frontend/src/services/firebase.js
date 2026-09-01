import { initializeApp } from "firebase/app";
import { getAuth } from "firebase/auth";
import { getFirestore } from "firebase/firestore";

const firebaseConfig = {
  apiKey: "AIzaSyCiWGc3sftuqnLm_LzGTXwvcpThHXdToI4",
  authDomain: "timeup-e44f2.firebaseapp.com",
  projectId: "timeup-e44f2",
  storageBucket: "timeup-e44f2.firebasestorage.app",
  messagingSenderId: "767490309803",
  appId: "1:767490309803:web:d5e1d306e549623ca101ee",
  measurementId: "G-VYLS79JXXE"
};


const app = initializeApp(firebaseConfig);
export const auth = getAuth(app);
export const db = getFirestore(app);