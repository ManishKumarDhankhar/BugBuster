// firebase.js
import { initializeApp } from "firebase/app";
import { getFirestore, serverTimestamp } from "firebase/firestore";

const firebaseConfig = {
  apiKey: "AIzaSyAGcrxgm61Eb1cdkm2ydz_euWRDmBXr8RQ",
  authDomain: "bug-buster-3b6eb.firebaseapp.com",
  projectId: "bug-buster-3b6eb",
  storageBucket: "bug-buster-3b6eb.appspot.com",
  messagingSenderId: "224747231701",
  appId: "1:224747231701:web:3bc369e1c1bc288277855c",
  measurementId: "G-84PTSSSRQF"
};

const app = initializeApp(firebaseConfig);
const db = getFirestore(app);

export { db, serverTimestamp };
