import { initializeApp, getApps, getApp } from "firebase/app";
import { initializeAuth, getReactNativePersistence } from "firebase/auth";
import { getFirestore } from "firebase/firestore";
import AsyncStorage from "@react-native-async-storage/async-storage";

const firebaseConfig = {
  apiKey: "AIzaSyBk-j4c7RSzrAlTPZMagPoTAyLMQN8m3Nk",
  authDomain: "lista-supermercado-diego.firebaseapp.com",
  projectId: "lista-supermercado-diego",
  storageBucket: "lista-supermercado-diego.firebasestorage.app",
  messagingSenderId: "355450206092",
  appId: "1:355450206092:web:0341f4f0839aeed4bc08a9"
};

const app = getApps().length === 0
  ? initializeApp(firebaseConfig)
  : getApp();

const auth = initializeAuth(app, {
  persistence: getReactNativePersistence(AsyncStorage)
});

const db = getFirestore(app);

export { auth, db };