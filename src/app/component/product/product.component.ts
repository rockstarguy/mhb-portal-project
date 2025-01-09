import { Component, OnInit } from '@angular/core';
import { first } from 'rxjs/operators';

import { ProductService } from 'src/app/common/services/product.service';


@Component({
  selector: 'app-product',
  templateUrl: './product.component.html',
  styleUrls: ['./product.component.css']
})
export class ProductComponent implements OnInit {
  products: any[] = []; // Stores the product list
  cols: any[]; // Defines the columns for PrimeNG table
  selectedProducts: any[] = []; // Tracks selected products
  productDialog: boolean = false; // For showing dialog
  submitted: boolean = false;

  constructor(private productService: ProductService) {}

  ngOnInit(): void {
    this.loadAllProductList();

    // Define columns for PrimeNG table
    this.cols = [
      { field: 'id', header: 'ID' },
      { field: 'name', header: 'Name' },
      // { field: 'description', header: 'Description' },
      { field: 'stock_quantity', header: 'Quantity' },
      { field: 'item_status', header: 'Status' },
      { field: 'category', header: 'Category' }
    ];

    
  }

  loadAllProductList() {
    console.log("loadAllProductList");
    this.productService.getProductList().pipe(first()).subscribe((response: any) => {
      // Extract the array of products from the 'results' key
      // this.products = response.results;
  
      // Debugging: Check the structure of `products`
      console.log(this.products);

      if (response && response.results) {
        this.products = response.results;
      } else {
        this.products = [];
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
