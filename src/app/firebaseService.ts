import { Injectable } from '@angular/core';


// Import the functions you need from the SDKs you need
import { initializeApp } from 'firebase/app';
import { Auth, getAuth } from 'firebase/auth';
import { Firestore, getFirestore } from 'firebase/firestore';


@Injectable({
providedIn: 'root',
})
export class FirebaseService {
firebaseConfig = {
  apiKey: "AIzaSyDxh0gZds0u-K-gW1DrQzeOb8upE50-4qI",
  authDomain: "tienda-online-ad0dc.firebaseapp.com",
  databaseURL: "https://tienda-online-ad0dc-default-rtdb.firebaseio.com",
  projectId: "tienda-online-ad0dc",
  storageBucket: "tienda-online-ad0dc.firebasestorage.app",
  messagingSenderId: "992910347675",
  appId: "1:992910347675:web:2f10f8992894457e91653e"
};
public auth: Auth;
public firebase: Firestore;
constructor() {
const app = initializeApp(this.firebaseConfig);
this.auth = getAuth(app);
this.firebase = getFirestore(app);
}
}
