import { initializeApp } from "firebase/app";
import { getFirestore } from "firebase/firestore";
import { getAuth } from "firebase/auth";

const firebaseConfig = {
  apiKey: "AIzaSyAZ_nkKVArBeGbLcer0wXB1HV_qKn45FgI",
  authDomain: "cafe-456c2.firebaseapp.com",
  projectId: "cafe-456c2",
  storageBucket: "cafe-456c2.firebasestorage.app",
  messagingSenderId: "14889821557",
  appId: "1:14889821557:web:592bc0fb6407bf49b01f3c"
};

const app = initializeApp(firebaseConfig);
export const db = getFirestore(app);
export const auth = getAuth(app);
