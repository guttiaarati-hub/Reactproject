// Import the functions you need from the SDKs you need
import { initializeApp } from "firebase/app";
import { getFirestore } from "firebase/firestore";
import { getAuth } from "firebase/auth";
// TODO: Add SDKs for Firebase products that you want to use
// https://firebase.google.com/docs/web/setup#available-libraries

// Your web app's Firebase configuration
const firebaseConfig = {
  apiKey: "AIzaSyAD8iPPmElHe0s51AnxwPD_YMHW9473ibA",
  authDomain: "recipebookapp-c0f5d.firebaseapp.com",
  projectId: "recipebookapp-c0f5d",
  storageBucket: "recipebookapp-c0f5d.firebasestorage.app",
  messagingSenderId: "437651554442",
  appId: "1:437651554442:web:9481332b731ed74999ad73"
};

// Initialize Firebase
const app = initializeApp(firebaseConfig);
export const db = getFirestore(app);
export const auth = getAuth(app);