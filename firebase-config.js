// Import the functions you need from the SDKs you need
import { initializeApp } from "firebase/app";
import { getAnalytics } from "firebase/analytics";
// TODO: Add SDKs for Firebase products that you want to use
// https://firebase.google.com/docs/web/setup#available-libraries
// Your web app's Firebase configuration
// For Firebase JS SDK v7.20.0 and later, measurementId is optional
const firebaseConfig = {
  apiKey: "AIzaSyDqpzm0ID-PeIgXgtbvwCubQgedCkokhMk",
  authDomain: "bernard-zulu-projects.firebaseapp.com",
  projectId: "bernard-zulu-projects",
  storageBucket: "bernard-zulu-projects.firebasestorage.app",
  messagingSenderId: "580777956340",
  appId: "1:580777956340:web:a7b734c9fb82a500d05fa1",
  measurementId: "G-ZEH2K7RC59"
};
// Initialize Firebase
const app = initializeApp(firebaseConfig);
const analytics = getAnalytics(app);
