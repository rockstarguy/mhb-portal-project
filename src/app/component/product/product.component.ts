import { Component, OnInit } from '@angular/core';
import { first } from 'rxjs/operators';
import { Product } from '../../common/models/product';
import { ProductService } from '../../common/services/product.service';

interface PaginatedResponse<T> {
  count: number; // Total number of items
  next: string | null; // URL for the next page
  previous: string | null; // URL for the previous page
  results: T[]; // Array of items (products in this case)
}

@Component({
  selector: 'app-product',
  templateUrl: './product.component.html',
  styleUrls: ['./product.component.css']
})
export class ProductComponent implements OnInit {
  products: Product[] = []; // Stores the product list
  cols: any[]; // Defines the columns for PrimeNG table
  selectedProducts: Product[] = []; // Tracks selected products
  productDialog: boolean = false; // For showing dialog
  submitted: boolean = false;

  constructor(private productService: ProductService) {}

  ngOnInit(): void {
    this.loadAllProductList();

    // Define columns for PrimeNG table
    this.cols = [
      { field: 'id', header: 'ID' },
      { field: 'name', header: 'Name' },
      { field: 'stock_quantity', header: 'Quantity' },
      { field: 'item_status', header: 'Status' },
      { field: 'category', header: 'Category' }
    ];
  }

  loadAllProductList() {
    console.log("Loading all products...");

    this.productService.getProductList().pipe(first()).subscribe({
      next: (response: PaginatedResponse<Product>) => {

        console.log("Response:", response);
        
        if (response && response.results) {
          this.products = response.results;
        } else {
          this.products = [];
        }

        // Debugging: Check the structure of products
        console.log("Products loaded:", this.products);
      },
      error: (error) => {
        console.error("Error loading product list:", error);
      }
    });
  }

  // Other methods for dialog actions
  openNew() {
    this.productDialog = true;
  }

  deleteSelectedProducts() {
    // Implement delete logic
  }

  saveProduct() {
    // Implement save logic
    this.hideDialog();
  }

  hideDialog() {
    this.productDialog = false;
  }
}
