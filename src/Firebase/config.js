// Import the functions you need from the SDKs you need
import { initializeApp } from "firebase/app";
// TODO: Add SDKs for Firebase products that you want to use
// https://firebase.google.com/docs/web/setup#available-libraries

// Your web app's Firebase configuration
const firebaseConfig = {
  apiKey: "AIzaSyAVz82MphJaHSzHtwqq4tUBR-DizIB4Gv8",
  authDomain: "wslc-416.firebaseapp.com",
  databaseURL: "https://wslc-416-default-rtdb.firebaseio.com",
  projectId: "wslc-416",
  storageBucket: "wslc-416.firebasestorage.app",
  messagingSenderId: "783229388969",
  appId: "1:783229388969:web:fee8588dfe6e20b1fa81b8"
};

// Initialize Firebase
const app = initializeApp(firebaseConfig);

export default app;