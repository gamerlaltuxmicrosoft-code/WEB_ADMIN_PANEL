// firebase-config.js
import { initializeApp } from "https://www.gstatic.com/firebasejs/11.9.1/firebase-app.js";
import { getAnalytics } from "https://www.gstatic.com/firebasejs/11.9.1/firebase-analytics.js";
import { getDatabase } from "https://www.gstatic.com/firebasejs/11.9.1/firebase-database.js";

// For Firebase JS SDK v7.20.0 and later, measurementId is optional
const firebaseConfig = {
  apiKey: "AIzaSyDY9FYcHl_qRLlYn55Z9lRs6kNZLBjjv10",
  authDomain: "hackrrr-pro-5e62b.firebaseapp.com",
  databaseURL: "https://hackrrr-pro-5e62b-default-rtdb.firebaseio.com",
  projectId: "hackrrr-pro-5e62b",
  storageBucket: "hackrrr-pro-5e62b.firebasestorage.app",
  messagingSenderId: "67386960476",
  appId: "1:67386960476:web:f77d11b1ddf88228219499",
  measurementId: "G-S0QH9P9PXG"
};

// Initialize Firebase
const app = initializeApp(firebaseConfig);
const analytics = getAnalytics(app);
const db = getDatabase(app);

// Export the initialized services
export { app, analytics, db };