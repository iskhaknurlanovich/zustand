import { create } from "zustand";
import {
  createUserWithEmailAndPassword,
  FacebookAuthProvider,
  GoogleAuthProvider,
  onAuthStateChanged,
  signInWithEmailAndPassword,
  signInWithPopup,
  signOut,
  updateProfile,
} from "firebase/auth";
import { auth } from "../helpers/fire";

export const useAuth = create((set) => ({
  user: null,

  checkUser: () => {
    onAuthStateChanged(auth, (user) => {
      if (user) {
        set({ user: user });
      } else {
        set({ user: null });
      }
    });
  },
  logInUser: async (email, password) => {
    try {
      let { user } = await signInWithEmailAndPassword(auth, email, password);
      set({ user: user });
    } catch (error) {
      console.log("Error:", error);
    }
  },
  register: async (email, password, name, lastName) => {
    try {
      let { user } = await createUserWithEmailAndPassword(
        auth,
        email,
        password
      ).then((res) => {
        const person = res.user;
        updateProfile(person, { displayName: `${name} ${lastName}` });
      });
      set({ user: user });
    } catch (error) {
      console.error("Error:", error);
    }
  },
  signInWithGoogle: async () => {
    try {
      const googleProvider = new GoogleAuthProvider();
      let { user } = await signInWithPopup(auth, googleProvider);
      set({ user: user });
    } catch (error) {
      console.error("Error:", error);
    }
  },
  signInWithFaceBook: async () => {
    try {
      const faceBookProvider = new FacebookAuthProvider();
      let { user } = await signInWithPopup(auth, faceBookProvider);
      set({ user: user });
    } catch (error) {
      console.error("Error:", error);
    }
  },
  logout: (navigate) => {
    navigate("/");
    signOut(auth).then(() => {
      set({ user: null });
    });
  },
}));
