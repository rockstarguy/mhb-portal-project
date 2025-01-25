import { Injectable } from '@angular/core';
import { Router, CanActivate, ActivatedRouteSnapshot, RouterStateSnapshot, UrlTree } from '@angular/router';
import { Observable } from 'rxjs';

import { AuthenticationService } from '../services/authentication.service';


@Injectable({
  providedIn: 'root'
})
export class AuthGuard implements CanActivate {
  constructor(
    private router: Router,
    private authenticationService: AuthenticationService
) { }

canActivate(route: ActivatedRouteSnapshot, state: RouterStateSnapshot) {
    const user = this.authenticationService.userValue;
    // const user = JSON.parse(localStorage.getItem('user') || '{}');

    if (user) {
        // logged in so return true
        return true;
    }

    // if (user.groups && user.groups.includes('admin')) {
    //   this.router.navigate(['/home']); // Redirect admins to home
    //   return false; // Prevents further navigation execution
    // } else {
    //   this.router.navigate(['/customer/home']); // Redirect customers to customer page
    //   return false; // Prevents further navigation execution
    // }

    // not logged in so redirect to login page with the return url
    this.router.navigate(['/login'], { queryParams: { returnUrl: state.url } });
    return false;
}
  
}
