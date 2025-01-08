import { Injectable } from '@angular/core';
import { HttpClient } from '@angular/common/http';

import { environment } from 'src/environments/environment';
import { Product } from '../models/product';

@Injectable({
  providedIn: 'root'
})
export class ProductService {
  getAllProduct() {
    throw new Error('Method not implemented.');
  }
  constructor(private http: HttpClient) { }

  getProductList() {
      return this.http.get<Product[]>(`${environment.apiUrl}/products/list/`);
  }
}