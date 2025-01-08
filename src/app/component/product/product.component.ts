import { Component, OnInit } from '@angular/core';
import { first } from 'rxjs/operators';

import { Product } from 'src/app/common/models/product';
import { ProductService } from 'src/app/common/services/product.service';

@Component({
  selector: 'app-product',
  templateUrl: './product.component.html',
  styleUrls: ['./product.component.css']
})
export class ProductComponent implements OnInit {
  loading = false;
  products?: Product[];
  constructor(private productService: ProductService) { }

  ngOnInit(): void {
    this.loadAllProductList();
  }

  loadAllProductList() {
    this.productService.getProductList().pipe(first()).subscribe((response: Product[]) => {
      this.products = response;
      console.log(this.products)
    });
  }
}
