// Import the functions you need from the SDKs you need
import { initializeApp } from "firebase/app";
import { getAuth } from "firebase/auth";
// TODO: Add SDKs for Firebase products that you want to use
// https://firebase.google.com/docs/web/setup#available-libraries

// Your web app's Firebase configuration
// For Firebase JS SDK v7.20.0 and later, measurementId is optional
const firebaseConfig = {
  apiKey: "AIzaSyAvr668IY1i59XQUhJPeHnlCtvKoVLALY0",
  authDomain: "coffee-store-50da2.firebaseapp.com",
  projectId: "coffee-store-50da2",
  storageBucket: "coffee-store-50da2.firebasestorage.app",
  messagingSenderId: "581355786390",
  appId: "1:581355786390:web:52258e66b2cb180a40b2b7",
  measurementId: "G-H28VDFDG6B"
};

// Initialize Firebase
const app = initializeApp(firebaseConfig);
const auth = getAuth(app);

export default auth;