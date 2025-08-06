// Import the functions you need from the SDKs you need
import { initializeApp } from "firebase/app";
import { getFirestore } from "firebase/firestore";
// TODO: Add SDKs for Firebase products that you want to use
// https://firebase.google.com/docs/web/setup#available-libraries

// Your web app's Firebase configuration
const firebaseConfig = {
  apiKey: "AIzaSyAtop5RL9wP3_rtj28Uod1on1eMPYlXMOw",
  authDomain: "giovanna-ea77e.firebaseapp.com",
  projectId: "giovanna-ea77e",
  storageBucket: "giovanna-ea77e.firebasestorage.app",
  messagingSenderId: "824681005931",
  appId: "1:824681005931:web:c821ef99faa720de6b022e"
};

// Initialize Firebase
const app = initializeApp(firebaseConfig);

const bancoExterno=getFirestore(app);
export {bancoExterno};