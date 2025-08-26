import { initializeApp } from "firebase/app";
import { getAuth } from "firebase/auth";

const firebaseConfig = {
  apiKey: "AIzaSyCjg6R-5yCL7NxRH-PN1oeSFpcmOlDnWeY",
  authDomain: "marketplace-ea824.firebaseapp.com",
  projectId: "marketplace-ea824",
  storageBucket: "marketplace-ea824.firebasestorage.app",
  messagingSenderId: "511257467835",
  appId: "1:511257467835:web:26852ef2e717ebd5d0829e",
};

const app = initializeApp(firebaseConfig);
export const auth = getAuth();
export default app;
