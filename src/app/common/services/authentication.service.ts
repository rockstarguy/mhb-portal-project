import { Injectable } from '@angular/core';
import { Router } from '@angular/router';
import { HttpClient } from '@angular/common/http';
import { BehaviorSubject, Observable } from 'rxjs';
import { map, tap } from 'rxjs/operators';

import { environment } from '../../../environments/environment';
import { User } from '../models/user';

@Injectable({
  providedIn: 'root'
})
export class AuthenticationService {

  private userSubject: BehaviorSubject<User | null>;
  public user: Observable<User | null>;
    
  constructor(
      private router: Router,
      private http: HttpClient
  ) {
      this.userSubject = new BehaviorSubject(JSON.parse(localStorage.getItem('user')!));
      this.user = this.userSubject.asObservable();
  }

  public get userValue() {
      return this.userSubject.value;
  }


  login(username: string, password: string) {
      return this.http.post<any>(`${environment.apiUrl}/auth/login/`, { username, password })
          .pipe(map(user => {
              // store user details and basic auth credentials in local storage to keep user logged in between page refreshes
              const groups = user.groups.includes('admin');
              console.log("User response:", groups);
              user.authdata = window.btoa(username + ':' + password);
              localStorage.setItem('user', JSON.stringify(user));
              this.userSubject.next(user);
              return user;

            //   if (user.groups.includes('admin')) {
            //     return user;
            //   } else {
            //     console.log("false");
            //     this.router.navigate(['/customer/home']);
            //     return user;
            //   }
              
              

            // // console.log("User response:", response);

            // if (response.token) {
            //     localStorage.setItem('token', response.token);
            //     localStorage.setItem('user', JSON.stringify(response.user));
                
            //     // Redirect based on user group
            //     if (response.user.groups.includes('admin')) {
            //       this.router.navigate(['']);
            //     } else {
            //       this.router.navigate(['/customer']);
            //     }
            //   }
              
          }));


  }

  logout() {
      // remove user from local storage to log user out
      localStorage.removeItem('user');
      this.userSubject.next(null);
      this.router.navigate(['/login']);
  }
}