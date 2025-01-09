import { Component, OnInit } from '@angular/core';
import { AuthenticationService } from './common/services/authentication.service';
import { User } from './common/models/user';
import { MenuItem } from 'primeng/api';

@Component({
  selector: 'app-root',
  templateUrl: './app.component.html',
  styleUrls: ['./app.component.css']
})
export class AppComponent implements OnInit {
  title = 'helloworldexample';
  user?: User | null;

  constructor(private authenticationService: AuthenticationService) {
      this.authenticationService.user.subscribe(x => this.user = x);
  }

  items: MenuItem[];

  ngOnInit() {

    this.items = [
        {
            label: 'Dashboard',
            icon: 'pi pi-fw pi-video',
            routerLink: '/' 
        },
        {
            label: 'Product',
            icon: 'pi pi-fw pi-users',
            routerLink: '/product'
        }
    ];
  }
  
  logout() {
      this.authenticationService.logout();
  }
}

