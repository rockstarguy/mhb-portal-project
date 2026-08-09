import { Injectable } from '@angular/core';
import { Observable, from } from 'rxjs';

import { SupabaseService } from './supabase.service';
import { Product } from '../models/product';

interface PaginatedResponse<T> {
  count: number;
  next: string | null;
  previous: string | null;
  results: T[];
}

const PAGE_SIZE = 10;
const PRODUCT_SELECT = 'id, name, description, opex_price, supplier_price, wholesale_price, wholesale_exc_price, srp_price, ' +
  'stock_quantity, reorder_level, item_tax_type, item_type, image_file:image_path, item_status, category:category_id, ' +
  'supplier:supplier_id, units_of_measure:units_of_measure_id, product_code, product_expiration, batch_lot_number, fda_cpr, ' +
  'created_at, updated_at';

@Injectable({
  providedIn: 'root'
})
export class ProductService {

  constructor(private supabase: SupabaseService) { }

  getProductList(page: number): Observable<PaginatedResponse<Product>> {
    return from(this.fetchProductList(page));
  }

  private async fetchProductList(page: number): Promise<PaginatedResponse<Product>> {
    const pageNum = Number(page) > 0 ? Number(page) : 1;
    const start = (pageNum - 1) * PAGE_SIZE;
    const end = start + PAGE_SIZE - 1;

    const { data, count, error } = await this.supabase.client
      .from('products')
      .select(PRODUCT_SELECT, { count: 'exact' })
      .order('id')
      .range(start, end);

    if (error) { throw error.message; }

    return { count: count ?? 0, next: null, previous: null, results: (data as unknown as Product[]) ?? [] };
  }

  updateProduct(productId: number, productData: Product): Observable<Product> {
    return from(this.doUpdateProduct(productId, productData));
  }

  private async doUpdateProduct(productId: number, productData: any): Promise<Product> {
    const { data, error } = await this.supabase.client
      .from('products')
      .update(this.toRow(productData))
      .eq('id', productId)
      .select(PRODUCT_SELECT)
      .single();
    if (error) { throw error.message; }
    return data as unknown as Product;
  }

  createProduct(productData: any): Observable<Product> {
    return from(this.doCreateProduct(productData));
  }

  private async doCreateProduct(productData: any): Promise<Product> {
    const { data, error } = await this.supabase.client
      .from('products')
      .insert(this.toRow(productData))
      .select(PRODUCT_SELECT)
      .single();
    if (error) { throw error.message; }
    return data as unknown as Product;
  }

  private toRow(productData: any) {
    const { id, category, supplier, units_of_measure, image_file, ...rest } = productData;
    const row: any = { ...rest };
    if (category !== undefined) { row.category_id = category; }
    if (supplier !== undefined) { row.supplier_id = supplier; }
    if (units_of_measure !== undefined) { row.units_of_measure_id = units_of_measure; }
    if (image_file !== undefined) { row.image_path = image_file; }
    return row;
  }

  getSuppliers(): Observable<any[]> {
    return from(this.fetchAll('suppliers'));
  }

  getCategories(): Observable<any[]> {
    return from(this.fetchAll('categories'));
  }

  getUnitsOfMeasure(): Observable<any[]> {
    return from(this.fetchAll('units_of_measure'));
  }

  private async fetchAll(table: string): Promise<any[]> {
    const { data, error } = await this.supabase.client.from(table).select('*').order('name');
    if (error) { throw error.message; }
    return data ?? [];
  }
}
