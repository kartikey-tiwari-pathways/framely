// place files you want to import through the `$lib` alias in this folder.
// Import the functions you need from the SDKs you need
import { initializeApp } from "firebase/app";
import { getAuth } from "firebase/auth";
import { getDoc, getFirestore, doc } from "firebase/firestore";

// TODO: Add SDKs for Firebase products that you want to use
// https://firebase.google.com/docs/web/setup#available-libraries

// Your web app's Firebase configuration
// For Firebase JS SDK v7.20.0 and later, measurementId is optional
const firebaseConfig = {
  apiKey: "AIzaSyCy-_Eo-eJnQt3I4C2eVzflpnWSeHT_tAs",
  authDomain: "framely-789fc.firebaseapp.com",
  projectId: "framely-789fc",
  storageBucket: "framely-789fc.firebasestorage.app",
  messagingSenderId: "1004933789887",
  appId: "1:1004933789887:web:c240f5d9e472a7bdc76e0a",
  measurementId: "G-3XRRQQ33QG"
};

// Initialize Firebase
const app = initializeApp(firebaseConfig);
const db = getFirestore(app);
const auth = getAuth(app);
let userData;

if (auth.currentUser) {
  await getDoc(doc(db, "users", auth.currentUser.uid)).then(snapshot => {
    userData = snapshot.data();
  });
} else {
  userData = null;
}

export { db, auth, userData };