import { Component, OnInit } from '@angular/core';
import { first } from 'rxjs/operators';
import { Product } from '../../common/models/product';
import { ProductService } from '../../common/services/product.service';

import { LazyLoadEvent } from 'primeng/api';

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
  totalRecords: number = 0;
  cols: any[]; // Defines the columns for PrimeNG table
  selectedProducts: Product[] = []; // Tracks selected products
  productDialog: boolean = false; // For showing dialog
  submitted: boolean = false;
  productToEdit: any = {};


  constructor(private productService: ProductService) {}

  ngOnInit(): void {
    // this.loadAllProductList();

    // Define columns for PrimeNG table
    this.cols = [
      // { field: 'id', header: 'ID' },
      { field: 'name', header: 'Name' },
      // { field: 'category', header: 'Category' },
      // { field: 'supplier', header: 'supplier' },
      { field: 'stock_quantity', header: 'Quantity' },
      { field: 'opex_price', header: 'Opex Price' },
      // { field: 'retailer_price', header: 'Retailer Price' },
      // { field: 'seller_price', header: 'Seller Price' },
      { field: 'regular_price', header: 'Regular Price' },
      { field: 'item_type', header: 'Item Type' },
      { field: 'item_tax_type', header: 'Tax Type' },
      { field: 'item_status', header: 'Status' },
    ];
  }

  // loadAllProductList() {
  //   console.log("Loading all products...");
  
  //   this.productService.getProductList().pipe(first()).subscribe({
  //     next: (response: PaginatedResponse<Product>) => {
  //       console.log("Response:", response);
  //       if (response) {
  //         this.products = response.results || [];
  //         this.totalRecords = response.count || 0; // Set the total records
  //       } else {
  //         this.products = [];
  //         this.totalRecords = 0; // Ensure totalRecords is reset if no data
  //       }
  
  //       // Debugging: Check the structure of products
  //       console.log("Products loaded:", this.products);
  //       console.log("Total Records:", this.totalRecords);
  //     },
  //     error: (error) => {
  //       console.error("Error loading product list:", error);
  //     }
  //   });
  // }
  
  loadProductsLazy(event: LazyLoadEvent) {

    console.log("Lazy load event:", String(event.first));

    var currentNumber = String(event.first);
    var page =  0;
    if (Number(currentNumber) > 1 ) {
      page = Number(currentNumber.slice(0, -1)) + 1;
    } else {
      page = 0;
    }

  
    this.productService.getProductList(page).pipe(first()).subscribe({
      next: (response: PaginatedResponse<Product>) => {
        if (response) {
          this.products = response.results || [];
          this.totalRecords = response.count || 0;
        } else {
          this.products = [];
          this.totalRecords = 0;
        }
  
        // Debugging
        console.log("Lazy loaded products:", this.products);
      },
      error: (error) => {
        console.error("Error loading products:", error);
      }
    });
  }
  

  // Open dialog for editing a product
  editProduct(product: Product) {
    console.log("Editing product:", product);
    this.productToEdit = { ...product }; // Clone the product to avoid direct mutation

    this.productDialog = true;
  }

  // Save updated product details
  saveProduct() {
    if (this.productToEdit) {
      this.productService.updateProduct(this.productToEdit.id, this.productToEdit).pipe(first()).subscribe({
        next: (updatedProduct) => {
          // Update the product in the list
          const index = this.products.findIndex(p => p.id === updatedProduct.id);
          if (index !== -1) {
            this.products[index] = updatedProduct;
          }
          this.productDialog = false;
        },
        error: (error) => {
          console.error("Error updating product:", error);
        }
      });
    }
  }

  hideDialog() {
    this.productDialog = false;
  }

  // Other methods for dialog actions
  openNew() {
    this.productDialog = true;
  }

  deleteSelectedProducts() {
    // Implement delete logic
  }

}
