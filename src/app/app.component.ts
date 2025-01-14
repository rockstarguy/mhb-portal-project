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
          routerLink: '/' 
        },
        {
          label: 'Product',
          items: [
            { 
              label: 'Product Listing', 
              icon: 'pi pi-fw pi-trash',
              routerLink: '/product',
            },
            {
              label: 'Inventory (Low Stock)', 
              icon: 'pi pi-fw pi-refresh'
            }
          ]
        },
        {
          label: 'Quotation & Payments',
          items: [
            { 
              label: 'Customer Requests', 
              icon: 'pi pi-fw pi-trash',
              routerLink: '/product',
            },
            {
              label: 'Pending Payments', 
              icon: 'pi pi-fw pi-refresh'
            },
            {
              label: 'Customer Account', 
              icon: 'pi pi-fw pi-refresh'
            }
          ]
        },
        {
          label: 'Reports',
          items: [
            { 
              label: 'Sales Report', 
              icon: 'pi pi-fw pi-trash',
              routerLink: '/product',
            },
            {
              label: 'Stock Report', 
              icon: 'pi pi-fw pi-refresh'
            }
          ]
        },
        {
          label: 'Settings',
          routerLink: '/settings' 
        },
    ];
  }
  
  logout() {
      this.authenticationService.logout();
  }
}

