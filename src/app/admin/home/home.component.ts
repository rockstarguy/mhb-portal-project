import { Component, OnInit } from '@angular/core';
import { MessageService } from 'primeng/api';
import { first } from 'rxjs/operators';

import { User } from 'src/app/common/models/user';
import { UserService } from 'src/app/common/services/user.service';
import { AuthenticationService } from '../../common/services/authentication.service';
import { Router } from '@angular/router';

@Component({
  selector: 'app-home',
  templateUrl: './home.component.html',
  styleUrls: ['./home.component.css']
})
export class HomeComponent implements OnInit {
  loading = false;
  users?: User[];

  data: any;
  currentUser: User[];
  dataSample: any;

  user: any;
  isAdmin: boolean = false;

  constructor(
    private router: Router,
    private userService: UserService,
    private messageService: MessageService,
    private authenticationService: AuthenticationService
  ) { 

    // this.authenticationService.userValue().subscribe(x => this.currentUser = x);

    this.data = {
      labels: ['January', 'February', 'March', 'April', 'May', 'June', 'July'],
      datasets: [
          {
              label: 'Pending Payments',
              data: [65, 59, 80, 81, 56, 55, 40],
              fill: false,
              borderColor: '#4bc0c0'
          },
          {
              label: 'Payment Received',
              data: [28, 48, 40, 19, 86, 27, 90],
              fill: false,
              borderColor: '#565656'
          }
      ]
    }

    this.dataSample = {
      labels: ['January', 'February', 'March', 'April', 'May', 'June', 'July'],
      datasets: [
          {
              label: 'My First dataset',
              backgroundColor: '#42A5F5',
              borderColor: '#1E88E5',
              data: [65, 59, 80, 81, 56, 55, 40]
          },
          {
              label: 'My Second dataset',
              backgroundColor: '#9CCC65',
              borderColor: '#7CB342',
              data: [28, 48, 40, 19, 86, 27, 90]
          }
      ]
    }
  }

  ngOnInit() {
    
    this.user = null;
    // Retrieve user details from localStorage
    const userData = localStorage.getItem('user');

    if (userData) {
      this.user = JSON.parse(userData);

      // Check if the user belongs to the "admin" group
      if (this.user.groups && this.user.groups.includes('admin') || this.user.groups.includes('account')) {
        this.isAdmin = true;
        console.log("Group user is: " , this.user.groups);
        
      } else {
        console.log("User is a customer");
        this.router.navigate(['customer/home']);
      }
    } else {
      console.log("No user data found");
    }

      // this.loading = true;
      // this.userService.getUserInfo().pipe(first()).subscribe(users => {
      //     // this.loading = false;
      //     this.users = users;
      //     console.log("User response:", this.users);
      //     if (this.users?.groups.includes('admin')) {
      //       // console.log('Redirect here')
      //       this.router.navigate(['/warehouse-monitoring']);
      //       return false;
      //     }
          
      // });
  }

  selectData(event) {
    this.messageService.add({severity: 'info', summary: 'Data Selected', 'detail': this.data.datasets[event.element._datasetIndex].data[event.element._index]});
  }

}
