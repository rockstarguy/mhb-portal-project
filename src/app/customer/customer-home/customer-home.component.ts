import { Component, OnInit } from '@angular/core';
import { Product } from '../../common/models/product';
import { CustomerProductService } from '../../common/services/customer-product.service';
import { QuotationService } from '../../common/services/quotation.service';
import { FormBuilder, FormGroup, Validators } from '@angular/forms';
import { MessageService } from 'primeng/api';
import { QuotationRequest } from '../../common/models/quotation';

@Component({
  selector: 'app-customer-home',
  templateUrl: './customer-home.component.html',
  styleUrls: ['./customer-home.component.css'],
  providers: [MessageService]
})
export class CustomerHomeComponent implements OnInit {

  products: Product[] = [];
  searchQuery: string = '';
  totalRecords: number = 0;
  loading: boolean = false;
  pageSize: number = 10;
  currentPage: number = 1;
  
  quotationForm: FormGroup;
  quotations: any[] = [];
  paymentOptions: any[] = [];
  user: any = null;

  hideRequestForm: boolean = false;
  isProductHidden: boolean = false;
  quotationRequestRes: QuotationRequest | any = null;

  constructor(
    private customerProductService: CustomerProductService,
    private fb: FormBuilder,
    private quotationService: QuotationService,
    private messageService: MessageService
  ) {}

  ngOnInit(): void {

    this.isProductHidden = true;
    this.hideRequestForm = true;
    const quoteRequestId = 5;
    this.quotationService.getQuotation(quoteRequestId).subscribe((data) => {
      this.quotationRequestRes = data;
      console.log('Quotation:', this.quotationRequestRes);
    });



    /// DO NOT DELETE
    const userData = localStorage.getItem('user');
    
    if (userData) {
      this.user = JSON.parse(userData);
    }
    
    const today = new Date();
    const validUntilDate = new Date();
    validUntilDate.setDate(today.getDate() + 10); // Add 10 days

    // Dropdown options
    this.paymentOptions = [
      { label: 'Bank Transfer', value: 'Bank Transfer' },
      { label: 'GCash', value: 'GCash' },
      { label: 'COD', value: 'COD' },
      { label: 'Online Transfer', value: 'Online Transfer' },
      { label: 'Cheque', value: 'Cheque' }
    ];

    this.loadProducts();
    this.quotationForm = this.fb.group({
      payment_terms: ['', Validators.required],
      valid_until: [validUntilDate.toISOString().split('T')[0], Validators.required], // Set default value
      customer_id: this.user.customer_id,
      remarks: ['']
    });
  }

  submitQuotation() {
    if (this.quotationForm.valid) {
      this.quotationService.createQuotationRequest(this.quotationForm.value).subscribe(response => {
        this.quotationRequestRes = response;
        console.log("quotationRequestRes: ", this.quotationRequestRes)
        this.messageService.add({ severity: 'success', summary: 'Success', detail: 'Quotation Request Submitted' });
        this.isProductHidden = true;
        this.hideRequestForm = true;
        this.quotationForm.reset();
      });
    }
  }

  loadProducts() {
    this.loading = true;
    this.customerProductService.getProducts(this.searchQuery, this.currentPage).subscribe(response => {
      this.products = response.results;

      console.log("products result: ", this.products)
      this.totalRecords = response.count;
      this.loading = false;
    });
  }

  searchProducts() {
    this.currentPage = 1;
    this.loadProducts();
  }

  onPageChange(event: any) {
    this.currentPage = event.first / event.rows + 1;
    this.loadProducts();
  }

  addToOrder(product: Product) {
    alert(`Added ${product.name} to order!`);
    // Implement order logic here
  }
  
}
