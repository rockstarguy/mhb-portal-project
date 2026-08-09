import { Component, OnInit } from '@angular/core';
import { SalesReportService } from '../../common/services/sales-report.service';
import { ToastService } from '../../common/components/toast/toast.service';

@Component({
  selector: 'app-sales-report',
  templateUrl: './sales-report.component.html'
})
export class SalesReportComponent implements OnInit {

  salesReports: any[] = [];
  startDate = '';
  endDate = '';
  loading = false;
  searched = false;

  constructor(private salesReportService: SalesReportService, private toast: ToastService) {}

  ngOnInit(): void {}

  searchSalesReports(): void {
    if (!this.startDate || !this.endDate) {
      this.toast.add({ severity: 'warn', summary: 'Please select both a start and end date' });
      return;
    }

    this.loading = true;
    this.searched = true;
    this.salesReportService.getSalesReport(this.startDate, this.endDate).subscribe({
      next: (data) => {
        this.salesReports = data;
        this.loading = false;
      },
      error: () => {
        this.loading = false;
        this.toast.add({ severity: 'error', summary: 'Failed to load sales report' });
      }
    });
  }

}
