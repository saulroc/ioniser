import { Component, OnInit } from '@angular/core';

import { Auth, authState } from '@angular/fire/auth';
import { StatusBar, Style } from '@capacitor/status-bar';
import { SplashScreen } from '@capacitor/splash-screen';

@Component({
  standalone: false,
  selector: 'app-root',
  templateUrl: 'app.component.html',
  styleUrls: ['app.component.scss']
})
export class AppComponent implements OnInit {
  public selectedIndex = 0;
  public appPages = [
    {
      title: 'Login',
      url: '/login',
      icon: 'log-in'
    },
    {
      title: 'Game',
      url: '/folder/Game',
      icon: 'game-controller'
    },
    {
      title: 'High Scores',
      url: '/high-score',
      icon: 'podium'
    },
    {
      title: 'Contact',
      url: '/contact',
      icon: 'mail'
    }
  ];
  public labels = ['Family', 'Friends', 'Notes', 'Work', 'Travel', 'Reminders'];
  public userName: String = "Player 1";
  public urlFoto: string = "";

  constructor(
    public afa: Auth
  ) {
    this.initializeApp();
  }

  initializeApp() {
    Promise.resolve().then(() => {
      StatusBar.setStyle({ style: Style.Default }).catch(() => undefined);
      SplashScreen.hide().catch(() => undefined);
    });
  }

  ngOnInit() {
    const path = window.location.pathname.split('folder/')[1];
    
    if (path !== undefined) {
      this.selectedIndex = this.appPages.findIndex(page => path.toLowerCase().startsWith(page.title.toLowerCase()));
    }
    authState(this.afa).subscribe(user => {
        if (!user) {
          this.userName = "Player 1";
          this.urlFoto = "";
          return
        }

        this.userName = user.displayName ? user.displayName : user.email.split('@')[0];
        this.urlFoto = user.photoURL;
    });
  }

  

}
