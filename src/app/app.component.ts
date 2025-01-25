import { Component, OnInit } from '@angular/core';
import { AuthenticationService } from './common/services/authentication.service';
import { User } from './common/models/user';
import { MenuItem } from 'primeng/api';
import { Router } from '@angular/router';
import { Role } from './common/constant/global.constant';

@Component({
  selector: 'app-root',
  templateUrl: './app.component.html',
  styleUrls: ['./app.component.css']
})
export class AppComponent implements OnInit {
  title = 'helloworldexample';
  user?: User | null;
  items: MenuItem[] = []; // Initialize empty menu
  
  constructor(
    private router: Router,
    private authenticationService: AuthenticationService
  ) {
      // this.authenticationService.user.subscribe(x => this.user = x);
  }

  ngOnInit() {
    console.log("user details:", this.user);

    this.authenticationService.user.subscribe(user => {
      this.user = user;
    if (this.user) {
      this.menuNavigation(this.user.groups);
      if (this.user.groups && this.user.groups.includes('admin') && this.user.groups.includes('account')) {
        this.router.navigate(['']); // Redirect admins to home
        return false; // Prevents further navigation execution
      } else {
        this.router.navigate(['/customer/home']); // Redirect customers to customer page
        return false; // Prevents further navigation execution
      }
    }
    else {
      this.items = []; // Ensure the menu is empty when no user is logged in
    }
  });
    
  }
  
  get isAdmin() {
    // console.log(this.currentUser.role)
    return this.user && this.user.groups === Role.Admin;
  }

  menuNavigation(groups) {

    if (groups.includes('admin')) {
      this.items = [
        {
          label: 'Dashboard',
          icon: 'pi pi-fw pi-home',
          routerLink: '/'
        },
        {
          label: 'Products',
          items: [
            { label: 'Product List', icon: 'pi pi-fw pi-list', routerLink: '/products' },
            { label: 'Low Stock Inventory', icon: 'pi pi-fw pi-exclamation-triangle', routerLink: '/products/low-stock-inventory' }
          ]
        },
        {
          label: 'Quotations & Payments',
          items: [
            { label: 'Quotation Requests', icon: 'pi pi-fw pi-users', routerLink: '/quotations/requests' },
            { label: 'Pending Payments', icon: 'pi pi-fw pi-money-bill', routerLink: '/quotations/payments' },
            { label: 'Customer Accounts', icon: 'pi pi-fw pi-id-card', routerLink: '/customers/accounts' }
          ]
        },
        {
          label: 'Reports',
          items: [
            { label: 'Sales Report', icon: 'pi pi-fw pi-chart-line', routerLink: '/reports/sales' },
            { label: 'Stock Report', icon: 'pi pi-fw pi-box', routerLink: '/reports/stock' }
          ]
        },
        {
          label: 'Settings',
          icon: 'pi pi-fw pi-cog',
          routerLink: '/settings'
        }
      ];
    } else if (groups.includes('account')) {
      this.items = [
        {
          label: 'Dashboard',
          icon: 'pi pi-fw pi-home',
          routerLink: '/'
        },
        {
          label: 'Products',
          items: [
            { label: 'Product List', icon: 'pi pi-fw pi-list', routerLink: '/products' },
            { label: 'Low Stock Inventory', icon: 'pi pi-fw pi-exclamation-triangle', routerLink: '/products/low-stock-inventory' }
          ]
        },
        {
          label: 'Quotation Requests', 
          icon: 'pi pi-fw pi-users', 
          routerLink: '/quotations/requests'
        },
        {
          label: 'Settings',
          icon: 'pi pi-fw pi-cog',
          routerLink: '/settings'
        }
      ];
    } else {
      this.items = [
        { label: 'Quotation Requests', icon: 'pi pi-fw pi-home', routerLink: '/customer/home' },
        // { label: 'Quotation Requests', icon: 'pi pi-fw pi-users', routerLink: '/customer/quotations-requests' },
        { label: 'My Order', icon: 'pi pi-fw pi-money-bill', routerLink: '/customer/orders' },
        { label: 'Settings', icon: 'pi pi-fw pi-users', routerLink: '/customer/settings' }
      ];
    }
  }

  logout() {
    this.items = [];
    // localStorage.removeItem('user');
    this.items = []; // Clear the menu when logging out
    this.authenticationService.logout();
    this.router.navigate(['/login']); // Redirect to login page

    // this.authenticationService.logout();
  }
}

