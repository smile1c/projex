import { initializeApp } from 'firebase/app';
import { getFirestore } from 'firebase/firestore';
import { getStorage } from 'firebase/storage';

const firebaseConfig = {
    apiKey: "AIzaSyAdev19jziQB1IZItB2eAfWFl4Kil_sYZc",
    authDomain: "webproject-6ff75.firebaseapp.com",
    projectId: "webproject-6ff75",
    storageBucket: "webproject-6ff75.appspot.com",
    messagingSenderId: "937077649906",
    appId: "1:937077649906:web:d5c874f99d53723a0f7b6b"
};

const app = initializeApp(firebaseConfig);
const db =  getFirestore(app);
const imageDB = getStorage(app)

export {db, imageDB}
