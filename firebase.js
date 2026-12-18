import { initializeApp } from "https://www.gstatic.com/firebasejs/13.5.1/firebase-app.js";
import {
  getAuth,
  GoogleAuthProvider,
  getRedirectResult,
  onAuthStateChanged,
  signInWithPopup,
  signInWithRedirect,
  signOut,
  useDeviceLanguage,
} from "https://www.gstatic.com/firebasejs/13.5.1/firebase-auth.js";

const firebaseConfig = {
  apiKey: "AIzaSyDXELLVH3YR0YmPEuapkcoI3xp02CyXBv4",
  authDomain: "oooo88-309ac.firebaseapp.com",
  projectId: "oooo88-309ac",
  storageBucket: "oooo88-309ac.firebasestorage.app",
  messagingSenderId: "580839992805",
  appId: "1:580839992805:web:6122e8fbc335f4ce2ed30c",
  measurementId: "G-LLJXFF18V3",
};

const app = initializeApp(firebaseConfig);
const auth = getAuth(app);
const googleProvider = new GoogleAuthProvider();

useDeviceLanguage(auth);

export {
  auth,
  getRedirectResult,
  googleProvider,
  onAuthStateChanged,
  signInWithPopup,
  signInWithRedirect,
  signOut,
};
