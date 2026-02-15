// src/firebase/firestore.js

import app from "./firebaseConfig";
import {
  getFirestore,
  doc,
  setDoc,
  getDoc,
  collection,
  addDoc,
  getDocs
} from "firebase/firestore";

const db = getFirestore(app);

// Save user data (role, name, etc.)
export const saveUserData = async (uid, data) => {
  await setDoc(doc(db, "users", uid), data);
};

// Get user data
export const getUserData = async (uid) => {
  const docSnap = await getDoc(doc(db, "users", uid));
  return docSnap.exists() ? docSnap.data() : null;
};

// Add quiz
export const addQuiz = async (quizData) => {
  await addDoc(collection(db, "quizzes"), quizData);
};

// Get quizzes
export const getQuizzes = async () => {
  const snapshot = await getDocs(collection(db, "quizzes"));
  return snapshot.docs.map(doc => ({
    id: doc.id,
    ...doc.data()
  }));
};

export default db;