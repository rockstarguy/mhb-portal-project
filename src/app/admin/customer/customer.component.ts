import { Component, OnInit } from '@angular/core';
import { CustomerService } from '../../common/services/customer.service';
import { ToastService } from '../../common/components/toast/toast.service';

@Component({
  selector: 'app-customer',
  templateUrl: './customer.component.html'
})
export class CustomerComponent implements OnInit {

  customers: any[] = [];
  filterText = '';
  loading = false;
  selectedCustomer: any = null;
  detailDialog = false;

  constructor(private customerService: CustomerService, private toast: ToastService) {}

  ngOnInit(): void {
    this.loadCustomers();
  }

  get filteredCustomers(): any[] {
    if (!this.filterText.trim()) { return this.customers; }
    const needle = this.filterText.trim().toLowerCase();
    return this.customers.filter(c =>
      `${c.first_name} ${c.last_name}`.toLowerCase().includes(needle) ||
      (c.company_name || '').toLowerCase().includes(needle) ||
      (c.contact_email || '').toLowerCase().includes(needle)
    );
  }

  loadCustomers(): void {
    this.loading = true;
    this.customerService.getCustomers().subscribe({
      next: (data) => {
        this.customers = data.results;
        this.loading = false;
      },
      error: () => {
        this.loading = false;
        this.toast.add({ severity: 'error', summary: 'Failed to load customers' });
      }
    });
  }

  selectCustomer(customer: any): void {
    this.selectedCustomer = { ...customer };
    this.detailDialog = true;
  }

  hideDialog(): void {
    this.detailDialog = false;
    this.selectedCustomer = null;
  }

}
