import { Injectable } from '@angular/core';
import { Observable, of } from 'rxjs';

@Injectable({
  providedIn: 'root'
})
export class SalesReportService {

  constructor() { }

  // Fetch dummy sales report data
  getSalesReport(startDate: string, endDate: string): Observable<any[]> {
    // Dummy data simulating sales report
    const dummyData = [
      { id: 1, product: 'Product A', quantity: 10, totalSales: 1000, date: '2025-01-01' },
      { id: 2, product: 'Product B', quantity: 5, totalSales: 500, date: '2025-01-02' },
      { id: 3, product: 'Product C', quantity: 8, totalSales: 800, date: '2025-01-05' },
      { id: 4, product: 'Product D', quantity: 12, totalSales: 1200, date: '2025-01-10' },
      { id: 5, product: 'Product E', quantity: 15, totalSales: 1500, date: '2025-01-12' }
    ];

    // Filter data based on date range
    const filteredData = dummyData.filter(item => {
      return item.date >= startDate && item.date <= endDate;
    });

    return of(filteredData);
  }

}
