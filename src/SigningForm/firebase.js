// firebase.js
import { initializeApp } from "firebase/app";
import { getAnalytics } from "firebase/analytics";

const firebaseConfig = {
  apiKey: "AIzaSyAira5vAY7Wg88X40ECHlJAh2jev9aydYw",
  authDomain: "medcabambulance.firebaseapp.com",
  projectId: "medcabambulance",
  storageBucket: "medcabambulance.firebasestorage.app",
  messagingSenderId: "67334687233",
  appId: "1:67334687233:web:b468644497cfc655324e00",
  measurementId: "G-LJK0XTQL5G"
};

export const app = initializeApp(firebaseConfig);
export const analytics = getAnalytics(app);
