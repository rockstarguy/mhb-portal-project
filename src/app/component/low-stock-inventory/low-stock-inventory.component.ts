import { Component, OnInit } from '@angular/core';
import { first } from 'rxjs/operators';
import { Product } from 'src/app/common/models/product';
import { LowStockInventoryService } from 'src/app/common/services/low-stock-inventory.service';

@Component({
  selector: 'app-low-stock-inventory',
  templateUrl: './low-stock-inventory.component.html',
  styleUrls: ['./low-stock-inventory.component.css']
})
export class LowStockInventoryComponent implements OnInit {

  products: Product[] = []; 
  cols: any[];
  successMessage = '';
  errorMessage = '';
  currentPage = 0;
  loading: boolean = false; 

  constructor( private lowStockInventoryService: LowStockInventoryService) { }

  ngOnInit(): void {
    this.loading = true;
    this.loadProducts();

    this.cols = [
      { field: 'name', header: 'Name' },
      { field: 'stock_quantity', header: 'Quantity' },
      { field: 'opex_price', header: 'Opex Price' },
      { field: 'regular_price', header: 'Regular Price' },
      { field: 'item_type', header: 'Item Type' },
      { field: 'item_tax_type', header: 'Tax Type' },
      { field: 'item_status', header: 'Status' },
    ];

  }

  // loadAllProductList() {
  //   console.log("loadAllProductList");
  //   this.lowStockInventoryService.getLowStockProducts().pipe(first()).subscribe((response: any) => {
      

  //     if (response && response.results) {
  //       this.products = response.results;
  //     } else {
  //       this.products = [];
  //     }

  //     console.log("Display product:", this.products);
  //   });
  // }

  // Load products from the API
  loadProducts(): void {
    
    this.lowStockInventoryService.getProducts(this.currentPage).subscribe(
      (data) => {
        this.products = data.results;
        this.successMessage = 'Products loaded successfully!';
        console.log("loadProducts", this.products);
        this.loading = false;
      },
      (error) => {
        this.loading = false;
        this.errorMessage = 'Failed to load products.';
      }
    );
  }

  // Pagination handling
  loadPage(page: number): void {
    this.currentPage = page;
    this.loadProducts();
  }

  // Edit a product
  editProduct(product: any): void {
    alert(`Edit product: ${product.name}`);
  }

  // Delete a product
  deleteProduct(productId: number): void {
    this.loading = true;
    if (confirm('Are you sure you want to delete this product?')) {
      this.lowStockInventoryService.deleteProduct(productId).subscribe(
        () => {
          this.successMessage = 'Product deleted successfully!';
          this.loadProducts(); // Reload the product list
        },
        (error) => {
          this.loading = false;
          this.errorMessage = 'Failed to delete the product.';
        }
      );
    }

  }

}