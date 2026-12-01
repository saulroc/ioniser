import { Injectable } from "@angular/core";
import { Router, CanActivate, ActivatedRouteSnapshot } from "@angular/router";
import { Auth } from '@angular/fire/auth';
import { ToastService } from './toast.service';

@Injectable({
  providedIn: "root"
})
export class AuthGuardService implements CanActivate {
  constructor(private router: Router,
    private toast: ToastService,
    private auth: Auth) {}

  canActivate(route: ActivatedRouteSnapshot): boolean {
    console.log(route);

    let authInfo = {
      authenticated: false
    };
    if (this.auth.currentUser)
      authInfo.authenticated = true;

    if (!authInfo.authenticated) {
      this.router.navigate(["login"]);
      this.toast.present("Must login to play!");
      return false;
    }

    return true;
  }
}
