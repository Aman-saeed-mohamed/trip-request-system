import { initializeApp } from "firebase/app";
import { getAuth } from "firebase/auth";
import { getDatabase } from "firebase/database";

const firebaseConfig = {
  apiKey: "AIzaSyC7ncxU7k3V9jG7lIWMAc-O_dsrwX4-H_o",
  authDomain: "trip-system-36396.firebaseapp.com",
  databaseURL: "https://trip-system-36396-default-rtdb.firebaseio.com",
  projectId: "trip-system-36396",
  storageBucket: "trip-system-36396.firebasestorage.app",
  messagingSenderId: "819355352996",
  appId: "1:819355352996:web:b506ec4561d068293acb31"
};

const app = initializeApp(firebaseConfig);

const auth = getAuth(app);
const database = getDatabase(app);

export { app, auth, database };