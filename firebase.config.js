
import { initializeApp } from "firebase/app";

const firebaseConfig = {
  apiKey: "AIzaSyAavzwei8n-LqXEgZjMvh3wUNcfi2PY1Po",
  authDomain: "airbase-afa8b.firebaseapp.com",
  databaseURL: "https://airbase-afa8b-default-rtdb.firebaseio.com",
  projectId: "airbase-afa8b",
  storageBucket: "airbase-afa8b.firebasestorage.app",
  messagingSenderId: "794980558187",
  appId: "1:794980558187:web:ea26b26db7329a4fe9982e"
};

// Initialize Firebase
const app = initializeApp(firebaseConfig);
export default firebaseConfig;