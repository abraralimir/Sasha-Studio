import { initializeApp, getApp, getApps } from "firebase/app";
import { getStorage } from "firebase/storage";

const firebaseConfig = {
  "projectId": "rescale-studio",
  "appId": "1:15988536662:web:92b41550b0eb30fb1892f7",
  "storageBucket": "rescale-studio.firebasestorage.app",
  "apiKey": "AIzaSyDxPDEAKg3Xd3i9h0A9L3KWT6TRBRVYKOU",
  "authDomain": "rescale-studio.firebaseapp.com",
  "measurementId": "",
  "messagingSenderId": "15988536662"
};

const app = !getApps().length ? initializeApp(firebaseConfig) : getApp();
const storage = getStorage(app);

export { app, storage };
