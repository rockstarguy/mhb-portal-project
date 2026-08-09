import { AfterViewInit, Component, ElementRef, OnInit, ViewChild } from '@angular/core';
import * as Chart from 'chart.js';
import { Router } from '@angular/router';

import { User } from 'src/app/common/models/user';
import { AuthenticationService } from '../../common/services/authentication.service';

@Component({
  selector: 'app-home',
  templateUrl: './home.component.html'
})
export class HomeComponent implements OnInit, AfterViewInit {
  @ViewChild('salesChart') salesChartRef?: ElementRef<HTMLCanvasElement>;

  user: User | null = null;
  isAdmin = false;

  constructor(
    private router: Router,
    private authenticationService: AuthenticationService
  ) { }

  ngOnInit() {
    const userData = localStorage.getItem('user');
    if (userData) {
      this.user = JSON.parse(userData);
      if (this.user?.groups && (this.user.groups.includes('admin') || this.user.groups.includes('account'))) {
        this.isAdmin = true;
      } else {
        this.router.navigate(['customer/home']);
      }
    }
  }

  ngAfterViewInit() {
    if (!this.salesChartRef) { return; }

    new Chart(this.salesChartRef.nativeElement, {
      type: 'line',
      data: {
        labels: ['January', 'February', 'March', 'April', 'May', 'June', 'July'],
        datasets: [
          {
            label: 'Pending Payments',
            data: [65, 59, 80, 81, 56, 55, 40],
            fill: false,
            borderColor: '#0D9488',
            tension: 0.35
          },
          {
            label: 'Payment Received',
            data: [28, 48, 40, 19, 86, 27, 90],
            fill: false,
            borderColor: '#0F172A',
            tension: 0.35
          }
        ]
      },
      options: {
        responsive: true,
        maintainAspectRatio: false,
        legend: { position: 'bottom' }
      }
    });
  }

}
