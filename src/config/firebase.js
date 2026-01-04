import { initializeApp } from "firebase/app";
import { getFirestore } from "firebase/firestore";

const firebaseConfig = {
  apiKey: "API_KEY_KAMU",
  authDomain: "chill-movie-6511b.firebaseapp.com",
  projectId: "chill-movie-6511b",
  storageBucket: "chill-movie-6511b.appspot.com",
  messagingSenderId: "282284560990",
  appId: "1:282284560990:web:7c4d7c5bff1d6b179e1acf",
};

const app = initializeApp(firebaseConfig);
export const db = getFirestore(app);
