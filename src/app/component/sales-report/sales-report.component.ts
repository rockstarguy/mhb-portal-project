import { Component, OnInit } from '@angular/core';
import { Injectable } from '@angular/core';
import { Observable, of } from 'rxjs';
import { SalesReportService } from '../../common/services/sales-report.service';

@Component({
  selector: 'app-sales-report',
  templateUrl: './sales-report.component.html',
  styleUrls: ['./sales-report.component.css']
})
export class SalesReportComponent implements OnInit {

  salesReports: any[] = [];
  startDate: string = '';
  endDate: string = '';

  constructor(private salesReportService: SalesReportService) {}

  ngOnInit(): void {}

  // Method to fetch sales reports based on the date range
  searchSalesReports(): void {
    if (this.startDate && this.endDate) {
      this.salesReportService.getSalesReport(this.startDate, this.endDate).subscribe(
        (data) => {
          this.salesReports = data;
        },
        (error) => {
          console.error('Error fetching sales reports:', error);
        }
      );
    } else {
      alert('Please enter both start date and end date');
    }
  }

}
