// Import the functions you need from the SDKs you need
import { initializeApp } from "firebase/app";
import { getAuth, GoogleAuthProvider } from "firebase/auth";

// For Firebase JS SDK v7.20.0 and later, measurementId is optional
const firebaseConfig = {
    apiKey: "AIzaSyCoRLRFUYHKGO81z_S33PX-ZyGFLB-tqFg",
    authDomain: "ticctok-8e501.firebaseapp.com",
    projectId: "ticctok-8e501",
    storageBucket: "ticctok-8e501.firebasestorage.app",
    messagingSenderId: "357011234550",
    appId: "1:357011234550:web:6475b082c9f2a265fe16d7",
    measurementId: "G-603S6MKVYE"
};

// Initialize Firebase
const app = initializeApp(firebaseConfig);
const auth = getAuth(app);
const provider = new GoogleAuthProvider();

export { auth, provider };