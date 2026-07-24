// Import the functions you need from the SDKs you need
import { initializeApp } from "firebase/app";
import { getAuth, signInWithPopup, GoogleAuthProvider, onAuthStateChanged, User } from "firebase/auth";
import { getFunctions } from "firebase/functions";
// Your web app's Firebase configuration
const firebaseConfig = {
  apiKey: "AIzaSyBrL1erilKS1Nr82JB0Y7i-gHh_AvuoCMo",
  authDomain: "yt-clone-81552.firebaseapp.com",
  projectId: "yt-clone-81552",
  appId: "1:312101424025:web:326aae1f0ee695afb0a108"
};

// Initialize Firebase
const app = initializeApp(firebaseConfig);
const auth = getAuth(app);
export const functions = getFunctions(undefined, "asia-east2");

export function signInWithGoogle(){
    return signInWithPopup(auth, new GoogleAuthProvider());
}

export function signOut(){
    return auth.signOut;
}

export function onAuthStateChangedHelper(callback:(user: User | null) => void){
    return onAuthStateChanged(auth, callback);
}