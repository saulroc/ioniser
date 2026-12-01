import { Component, OnInit } from '@angular/core';
import { Router } from '@angular/router';
import { Auth, authState, signInWithPopup, signInWithEmailAndPassword, signOut, createUserWithEmailAndPassword, FacebookAuthProvider, EmailAuthProvider } from '@angular/fire/auth';
import { sendEmailVerification } from 'firebase/auth';
import {ToastService} from '../services/toast.service';

@Component({
  standalone: false,
  selector: 'app-login',
  templateUrl: './login.page.html',
  styleUrls: ['./login.page.scss'],
})
export class LoginPage implements OnInit {

  userName: string;
  password: string;
  urlFoto: string;
  isAuthenticated: boolean;

  constructor(private router: Router,
    private afa: Auth,
    private toast: ToastService) { 

    }

  ngOnInit() {
    authState(this.afa).subscribe(user => {
      if (!user) {
        this.userName = "Player 1";
        this.urlFoto = "";
        this.isAuthenticated = false;
        return
      }
      this.isAuthenticated = true;
      this.userName = user.displayName ? user.displayName : user.email;
      this.urlFoto = user.photoURL;
  });
  }

  loginFacebook() {
    const provider = new FacebookAuthProvider();
    provider.setCustomParameters({
      'display': 'popup'
    });
    signInWithPopup(this.afa, provider).then(result => {
      
      //var token = result.user.getIdToken;
      var user = result.user;
      this.router.navigate(["high-score"]);
      // ...
    }).catch(error => {
      const errorMessage = error.message;
      this.toast.present(errorMessage);
    });
  }

  login() {
    signInWithEmailAndPassword(this.afa, this.userName, this.password).then(result => {
    
      //var token = result.user.getIdToken;
      var user = result.user;
      this.router.navigate(["high-score"]);
      
    }).catch(error => {
      const errorMessage = error.message;
      this.toast.present(errorMessage);
    });
  }

  logout() {
    signOut(this.afa).then(function() {
      // Sign-out successful.
    }).catch(function(error) {
      // An error happened.
    });
  }

  register() {
    createUserWithEmailAndPassword(this.afa, 'saulrocx@gmail.com','123456')
    .then(userCredential => {
      sendEmailVerification(userCredential.user);
      console.log("Register-then", userCredential);
    })
    .catch(error => console.log("REGISTER-ERROR", error));
  }
}
