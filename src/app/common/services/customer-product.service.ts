import { Injectable } from '@angular/core';
import { Observable, from } from 'rxjs';

import { SupabaseService } from './supabase.service';

const PAGE_SIZE = 10;
// Mirrors the old ProductCustomerListSerializer: excludes opex_price, flattens
// category/supplier/unit-of-measure names for display.
const CUSTOMER_PRODUCT_SELECT = 'id, name, description, supplier_price, wholesale_price, wholesale_exc_price, srp_price, ' +
  'stock_quantity, reorder_level, item_tax_type, item_type, image_file:image_path, item_status, product_code, ' +
  'product_expiration, batch_lot_number, fda_cpr, created_at, updated_at, ' +
  'category:categories(name), supplier:suppliers(name), unit_of_measure:units_of_measure(name)';

@Injectable({
  providedIn: 'root'
})
export class CustomerProductService {

  constructor(private supabase: SupabaseService) {}

  getProducts(searchQuery: string = '', page: number): Observable<any> {
    return from(this.fetchProducts(searchQuery, page));
  }

  private async fetchProducts(searchQuery: string, page: number) {
    const pageNum = Number(page) > 0 ? Number(page) : 1;
    const start = (pageNum - 1) * PAGE_SIZE;
    const end = start + PAGE_SIZE - 1;

    let query = this.supabase.client
      .from('products')
      .select(CUSTOMER_PRODUCT_SELECT, { count: 'exact' })
      .eq('item_status', 'Active');

    if (searchQuery) {
      query = query.ilike('name', `%${searchQuery}%`);
    }

    const { data, count, error } = await query.order('name').range(start, end);
    if (error) { throw error.message; }

    const results = (data ?? []).map((row: any) => ({
      ...row,
      category_name: row.category?.name ?? null,
      supplier_name: row.supplier?.name ?? null,
      unit_of_measure_name: row.unit_of_measure?.name ?? null
    }));

    return { count: count ?? 0, next: null, previous: null, results };
  }
}
