import { Component, OnInit } from '@angular/core';
import { first } from 'rxjs/operators';
import { FormBuilder, FormGroup, FormArray, Validators } from '@angular/forms';
import { QuotationService, Quotation } from '../../common/services/quotation.service';
import { QuotationItem, QuotationRequest } from 'src/app/common/models/quotation';
import { Product } from 'src/app/common/models/product';


interface PaginatedResponse<T> {
  count: number; // Total number of items
  next: string | null; // URL for the next page
  previous: string | null; // URL for the previous page
  results: T[]; // Array of items (products in this case)
}

@Component({
  selector: 'app-quotation',
  templateUrl: './quotation.component.html',
  styleUrls: ['./quotation.component.css']
})
export class QuotationComponent implements OnInit {

  quotationForm: FormGroup;
  quotations: QuotationRequest[] = []; // To store quotation requests with their items
  loading: boolean = false; 

  quotation: Quotation | null = null;

  productOrderList: QuotationItem[] = [];
  productListDialog: boolean = false;
  orderTotalAmount: number = 0;

  constructor(
    private fb: FormBuilder, 
    private quotationService: QuotationService
  ) {
    this.quotationForm = this.fb.group({
      customerId: [null, Validators.required],
      paymentTerms: ['', Validators.required],
      remarks: [''],
      items: this.fb.array([this.createItemFormGroup()]), // Start with one item
    });
  }

  ngOnInit(): void {
    this.fetchQuotations();

    // this.fetchQuotation();
  }

  // fetchQuotation(): void {
  //   this.quotationService.getQuotation().subscribe((data) => {
  //     this.quotation = data;
  //     console.log('Quotation:', this.quotation);
  //   });
  // }

  // saveQuotation(): void {
  //   if (this.quotation) {
  //     this.quotationService.saveQuotation(this.quotation).subscribe(response => {
  //       console.log('Quotation saved successfully', response);
  //     });
  //   }
  // }
  

  fetchQuotations(): void {
    this.loading = true; // Show loading spinner
    var page =  0;
    this.quotationService.getAllQuotations(page).pipe(first()).subscribe({
      next: (response: PaginatedResponse<QuotationRequest>) => {
        console.log('Response:', response);
        this.quotations = response.results || []; // Store the fetched data
        console.log('Quotations:', this.quotations || []);
        this.loading = false; // Hide loading spinner
      },
      error: (err) => {
        console.error('Error fetching quotations:', err);
        this.loading = false; // Hide loading spinner
        alert('Failed to load quotations. Please try again.');
      },
    });
  }

  get items(): FormArray {
    return this.quotationForm.get('items') as FormArray;
  }

  createItemFormGroup(): FormGroup {
    return this.fb.group({
      productId: [null, Validators.required],
      quantity: [1, [Validators.required, Validators.min(1)]],
      unitPrice: [0, [Validators.required, Validators.min(0)]],
    });
  }

  addItem(): void {
    this.items.push(this.createItemFormGroup());
  }

  removeItem(index: number): void {
    this.items.removeAt(index);
  }

  submitQuotation(): void {
    if (this.quotationForm.valid) {
      const quotationRequest = this.quotationForm.value;
      this.quotationService.createQuotationRequest(quotationRequest).subscribe({
        next: (response) => {
          alert('Quotation request created successfully!');
          this.quotationForm.reset();
          this.items.clear();
          this.items.push(this.createItemFormGroup()); // Reset to one item
        },
        error: (err) => {
          console.error('Error creating quotation request:', err);
          alert('Failed to create quotation request. Please try again.');
        },
      });
    } else {
      alert('Please fill out all required fields.');
    }
  }

  showProductListDialog(items: QuotationItem[], totalAmount: number) {
    console.log('Items:', items);
    this.productOrderList = items;
    this.orderTotalAmount = totalAmount;
    this.productListDialog = true;
  }
  hideProductListDialogg() {
    this.orderTotalAmount = null;
    this.productListDialog = false;
  }



}
