import { initializeApp } from "https://www.gstatic.com/firebasejs/12.6.0/firebase-app.js";

import { getFirestore } from "https://www.gstatic.com/firebasejs/12.6.0/firebase-firestore.js";

const firebaseConfig = {
    apiKey: "YOUR_API_KEY",
    authDomain: "eyehole-f42d0.firebaseapp.com",
    projectId: "eyehole-f42d0",
    storageBucket: "eyehole-f42d0.firebasestorage.app",
    messagingSenderId: "839443716501",
    appId: "1:839443716501:web:4f4dad3327506e1ef9be9c"
};

const app = initializeApp(firebaseConfig);
const db = getFirestore(app);

export { db };