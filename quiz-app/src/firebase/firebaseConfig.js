// Import the functions you need from the SDKs you need
import { initializeApp } from "firebase/app";
// import {getAuth} from "firebase/auth";
// import  {getFirestore} from "firebase/firestore"
// import { getAnalytics } from "firebase/analytics";
// TODO: Add SDKs for Firebase products that you want to use
// https://firebase.google.com/docs/web/setup#available-libraries

// Your web app's Firebase configuration
// For Firebase JS SDK v7.20.0 and later, measurementId is optional
const firebaseConfig = {
  apiKey: "AIzaSyBgONrEYSkxXKaAaEqhikTWtAP5BadRxC8",
  authDomain: "quiz-app-ea8af.firebaseapp.com",
  projectId: "quiz-app-ea8af",
  storageBucket: "quiz-app-ea8af.firebasestorage.app",
  messagingSenderId: "365358705189",
  appId: "1:365358705189:web:0c76e7a38fa09f3a39adcc",
  measurementId: "G-SNP111DXDC"
};

// Initialize Firebase
const app = initializeApp(firebaseConfig);
export default app;
// export const auth=getAuth(app);
// export const db=getFirestore(app);
// const analytics = getAnalytics(app);