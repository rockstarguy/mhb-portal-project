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
  successMessage = '';
  errorMessage = '';
  currentPage = 0;

  constructor( private lowStockInventoryService: LowStockInventoryService) { }

  ngOnInit(): void {
    this.loadProducts();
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
      },
      (error) => {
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
    if (confirm('Are you sure you want to delete this product?')) {
      this.lowStockInventoryService.deleteProduct(productId).subscribe(
        () => {
          this.successMessage = 'Product deleted successfully!';
          this.loadProducts(); // Reload the product list
        },
        (error) => {
          this.errorMessage = 'Failed to delete the product.';
        }
      );
    }

  }

}