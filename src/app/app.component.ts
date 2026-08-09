import { Component, OnInit } from '@angular/core';
import { Router } from '@angular/router';

import { AuthenticationService } from './common/services/authentication.service';
import { User } from './common/models/user';

export interface NavItem {
  label: string;
  routerLink?: string;
  icon?: 'home' | 'list' | 'warning' | 'users' | 'money' | 'id-card' | 'chart' | 'box' | 'cog';
  children?: NavItem[];
}

@Component({
  selector: 'app-root',
  templateUrl: './app.component.html'
})
export class AppComponent implements OnInit {
  title = 'MediHub Distribution';
  user?: User | null;
  items: NavItem[] = [];

  constructor(
    private router: Router,
    private authenticationService: AuthenticationService
  ) { }

  ngOnInit() {
    this.authenticationService.user.subscribe(user => {
      this.user = user;
      if (this.user) {
        this.menuNavigation(this.user.groups);
      } else {
        this.items = [];
      }
    });
  }

  get isAdmin() {
    return this.user && this.user.groups.includes('admin');
  }

  menuNavigation(groups: string[]) {
    if (groups.includes('admin')) {
      this.items = [
        { label: 'Dashboard', icon: 'home', routerLink: '/' },
        {
          label: 'Products',
          children: [
            { label: 'Product List', icon: 'list', routerLink: '/products' },
            { label: 'Low Stock Inventory', icon: 'warning', routerLink: '/products/low-stock-inventory' }
          ]
        },
        {
          label: 'Quotations & Payments',
          children: [
            { label: 'Quotation Requests', icon: 'users', routerLink: '/quotations/requests' },
            { label: 'Pending Payments', icon: 'money', routerLink: '/quotations/payments' },
            { label: 'Customer Accounts', icon: 'id-card', routerLink: '/customers/accounts' }
          ]
        },
        {
          label: 'Reports',
          children: [
            { label: 'Sales Report', icon: 'chart', routerLink: '/reports/sales' }
          ]
        }
      ];
    } else if (groups.includes('account')) {
      this.items = [
        { label: 'Dashboard', icon: 'home', routerLink: '/' },
        {
          label: 'Products',
          children: [
            { label: 'Product List', icon: 'list', routerLink: '/products' },
            { label: 'Low Stock Inventory', icon: 'warning', routerLink: '/products/low-stock-inventory' }
          ]
        },
        { label: 'Quotation Requests', icon: 'users', routerLink: '/quotations/requests' }
      ];
    } else {
      this.items = [
        { label: 'Home', icon: 'home', routerLink: '/customer/home' },
        { label: 'My Orders', icon: 'money', routerLink: '/customer/orders' },
        { label: 'Settings', icon: 'cog', routerLink: '/customer/settings' }
      ];
    }
  }

  logout() {
    this.items = [];
    this.authenticationService.logout();
  }
}
