import { Component, OnInit } from '@angular/core';
import { Product } from '../../common/models/product';
import { CustomerProductService } from '../../common/services/customer-product.service';

@Component({
  selector: 'app-customer-home',
  templateUrl: './customer-home.component.html',
  styleUrls: ['./customer-home.component.css']
})
export class CustomerHomeComponent implements OnInit {

  products: Product[] = [];
  searchQuery: string = '';
  totalRecords: number = 0;
  loading: boolean = false;
  pageSize: number = 10;
  currentPage: number = 1;
  
  constructor(private customerProductService: CustomerProductService) {}

  ngOnInit(): void {
    this.loadProducts();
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
