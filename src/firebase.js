import { initializeApp } from "firebase/app";
import {
    getAuth,
    GoogleAuthProvider,
    signInWithPopup,
    signOut,
} from "firebase/auth";
const firebaseConfig = {
  apiKey: "AIzaSyByfA9kzpNmjzQEER7qrDZT65BYavtfxWI",
  authDomain: "lastproject-44f9c.firebaseapp.com",
  projectId: "lastproject-44f9c",
  storageBucket: "lastproject-44f9c.firebasestorage.app",
  messagingSenderId: "632635356776",
  appId: "1:632635356776:web:b9bc1cd82e82d0b068addd"
};
const app = initializeApp(firebaseConfig);
export const auth = getAuth(app);
export const provider = new GoogleAuthProvider();
export const loginWithGoogle = () => signInWithPopup(auth, provider);
export const logout = () => signOut(auth); 