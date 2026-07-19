import { initializeApp } from "https://www.gstatic.com/firebasejs/11.9.1/firebase-app.js";
import {
  getFirestore
}
from "https://www.gstatic.com/firebasejs/11.9.1/firebase-firestore.js";
const firebaseConfig = { 
  apiKey : "AIzaSyBokxBvMebmM6hnUHa8Rw6ubQEXm9LBL6Y" , 
  authDomain : "ecosys-104a8.firebaseapp.com" , 
  projectId : "ecosys-104a8" , 
  storageBucket : "ecosys-104a8.firebasestorage.app" , 
  messagingSenderId : "361083555872" , 
  appId : "1:361083555872:web:4fd2d3095bf847e9d92c45" , 
  measurementId : "G-W1QR5WN7T2" 
};
const app = initializeApp(firebaseConfig);
const db = getFirestore(app);

export { db };
