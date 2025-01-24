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
    console.log("user details:", this.user);
    this.items = [
      {
        label: 'Dashboard',
        icon: 'pi pi-fw pi-home',
        routerLink: '/' 
      },
      {
        label: 'Products',
        items: [
          { 
            label: 'Product List', 
            icon: 'pi pi-fw pi-list',
            routerLink: '/products',
          },
          {
            label: 'Low Stock Inventory', 
            icon: 'pi pi-fw pi-exclamation-triangle',
            routerLink: '/products/low-stock-inventory'
          }
        ]
      },
      {
        label: 'Quotations & Payments',
        items: [
          { 
            label: 'Quotation Requests', 
            icon: 'pi pi-fw pi-users',
            routerLink: '/quotations/requests',
          },
          {
            label: 'Pending Payments', 
            icon: 'pi pi-fw pi-money-bill',
            routerLink: '/quotations/payments'
          },
          {
            label: 'Customer Accounts', 
            icon: 'pi pi-fw pi-id-card',
            routerLink: '/customers/accounts'
          }
        ]
      },
      {
        label: 'Reports',
        items: [
          { 
            label: 'Sales Report', 
            icon: 'pi pi-fw pi-chart-line',
            routerLink: '/reports/sales',
          },
          {
            label: 'Stock Report', 
            icon: 'pi pi-fw pi-box',
            routerLink: '/reports/stock'
          }
        ]
      },
      {
        label: 'Settings',
        icon: 'pi pi-fw pi-cog',
        routerLink: '/settings' 
      }
    ];
    
  }
  
  logout() {
      this.authenticationService.logout();
  }
}

