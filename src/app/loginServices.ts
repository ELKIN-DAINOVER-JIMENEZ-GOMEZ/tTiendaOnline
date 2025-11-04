import { Injectable } from '@angular/core';
import { Router } from '@angular/router';
import { FirebaseService } from './firebaseService';
import { signInWithEmailAndPassword } from 'firebase/auth';

@Injectable({
  providedIn: 'root',
})
export class LoginServices {
  token: string | null = null; //this means that token could be string or null

  constructor(private router: Router, private firebaseService: FirebaseService) { }

  login(email: string, password: string) {

    const auth = this.firebaseService.auth;

    signInWithEmailAndPassword(auth, email, password)
      .then(() => {
        auth.currentUser?.getIdToken().then((token) => {
          this.token = token;
          this.router.navigate(['/']);
        });
      })
      .catch((error) => {
        console.error('Error al iniciar sesión:', error);
      });

  }


  getIdToken() {
    return this.token;
  }

  //verifica si el usuario esta autenticado 
  isAutenticado(){
    return this.token !=null
  }

  logout(){
    const auth = this.firebaseService.auth;
    auth.signOut()
     .then(()=>{
      this.token = null//resetea la variable token al cerrar sesion
      this.router.navigate(['/'])
    })
    .catch((error)=>{
      alert('something went wrong')
    })
  }

}
