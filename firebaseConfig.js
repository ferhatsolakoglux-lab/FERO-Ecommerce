import {getAuth} from "firebase/auth";
// Import the functions you need from the SDKs you need
import { initializeApp } from "firebase/app";
// TODO: Add SDKs for Firebase products that you want to use
// https://firebase.google.com/docs/web/setup#available-libraries

// Your web app's Firebase configuration
const firebaseConfig = {
  apiKey: "AIzaSyBhSObgabLMIyNbphVsWGxvfCVYyNDx0-s",
  authDomain: "shop-43c88.firebaseapp.com",
  projectId: "shop-43c88",
  storageBucket: "shop-43c88.firebasestorage.app",
  messagingSenderId: "452475733450",
  appId: "1:452475733450:web:cee35d6928414f0a73fb33"
};

// Initialize Firebase
const app = initializeApp(firebaseConfig);

export const auth=getAuth(app);