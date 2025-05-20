// Import the functions you need from the SDKs you need
import { initializeApp } from "firebase/app";
import { getFirestore } from "firebase/firestore";

// Your web app's Firebase configuration
// For Firebase JS SDK v7.20.0 and later, measurementId is optional
const firebaseConfig = {
  apiKey: "AIzaSyAIjZxc_LuE6mDb65QbxG2JbX0RrSfeaEg",
  authDomain: "agentsappx.firebaseapp.com",
  projectId: "agentsappx",
  storageBucket: "agentsappx.firebasestorage.app",
  messagingSenderId: "808762676458",
  appId: "1:808762676458:web:e10e346c7fa514acb33393",
  measurementId: "G-L0YEMXTKTP",
};

// Initialize Firebase
const app = initializeApp(firebaseConfig);
const firestore = getFirestore(app);

export { firestore };
