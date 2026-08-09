import { Component, OnInit } from '@angular/core';
import { Product } from '../../common/models/product';
import { CustomerProductService } from '../../common/services/customer-product.service';
import { QuotationService } from '../../common/services/quotation.service';
import { FormBuilder, FormGroup, Validators } from '@angular/forms';
import { ToastService } from '../../common/components/toast/toast.service';

@Component({
  selector: 'app-customer-home',
  templateUrl: './customer-home.component.html'
})
export class CustomerHomeComponent implements OnInit {

  products: Product[] = [];
  searchQuery = '';
  totalRecords = 0;
  loading = false;
  pageSize = 10;
  currentPage = 1;

  quotationForm: FormGroup;
  paymentOptions = ['Bank Transfer', 'GCash', 'COD', 'Online Transfer', 'Cheque'];
  user: any = null;

  showRequestForm = false;
  submittingQuotation = false;

  constructor(
    private customerProductService: CustomerProductService,
    private fb: FormBuilder,
    private quotationService: QuotationService,
    private toast: ToastService
  ) {}

  ngOnInit(): void {
    const userData = localStorage.getItem('user');
    if (userData) {
      this.user = JSON.parse(userData);
    }

    const today = new Date();
    const validUntilDate = new Date();
    validUntilDate.setDate(today.getDate() + 10);

    this.quotationForm = this.fb.group({
      payment_terms: ['', Validators.required],
      valid_until: [validUntilDate.toISOString().split('T')[0], Validators.required],
      customer_id: [this.user?.customer_id],
      remarks: ['']
    });

    this.loadProducts();
  }

  openRequestForm(): void {
    this.showRequestForm = true;
  }

  closeRequestForm(): void {
    this.showRequestForm = false;
  }

  submitQuotation() {
    if (this.quotationForm.invalid) {
      this.quotationForm.markAllAsTouched();
      return;
    }

    this.submittingQuotation = true;
    this.quotationService.createQuotationRequest(this.quotationForm.value).subscribe({
      next: () => {
        this.submittingQuotation = false;
        this.toast.add({ severity: 'success', summary: 'Quotation request submitted' });
        this.showRequestForm = false;
        this.quotationForm.reset({
          payment_terms: '',
          valid_until: this.quotationForm.value.valid_until,
          customer_id: this.user?.customer_id,
          remarks: ''
        });
      },
      error: () => {
        this.submittingQuotation = false;
        this.toast.add({ severity: 'error', summary: 'Failed to submit quotation request' });
      }
    });
  }

  loadProducts() {
    this.loading = true;
    this.customerProductService.getProducts(this.searchQuery, this.currentPage).subscribe({
      next: (response) => {
        this.products = response.results;
        this.totalRecords = response.count;
        this.loading = false;
      },
      error: () => {
        this.loading = false;
        this.toast.add({ severity: 'error', summary: 'Failed to load products' });
      }
    });
  }

  searchProducts() {
    this.currentPage = 1;
    this.loadProducts();
  }

  onPageChange(page: number) {
    this.currentPage = page;
    this.loadProducts();
  }

  addToOrder(product: Product) {
    this.toast.add({ severity: 'info', summary: `Added ${product.name} to order` });
  }

}
