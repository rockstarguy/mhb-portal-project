import { Component, OnInit } from '@angular/core';
import { CustomerService } from '../../common/services/customer.service';

@Component({
  selector: 'app-customer',
  templateUrl: './customer.component.html',
  styleUrls: ['./customer.component.css']
})
export class CustomerComponent implements OnInit {

  customers: any[] = [];
  selectedCustomer: any = null;

  constructor(private customerService: CustomerService) {}

  ngOnInit(): void {
    this.loadCustomers();
  }

  // Fetch all customers
  loadCustomers(): void {
    this.customerService.getCustomers().subscribe(
      (data) => {
        console.log('Customers:', data);
        this.customers = data.results;
      },
      (error) => {
        console.error('Error fetching customers:', error);
      }
    );
  }

  // Select a customer to view details
  selectCustomer(customer: any): void {
    this.selectedCustomer = { ...customer };
  }

}
