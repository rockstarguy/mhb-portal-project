import { Injectable } from '@angular/core';
import { Observable, from } from 'rxjs';

import { SupabaseService } from './supabase.service';

const PAGE_SIZE = 10;
const LOW_STOCK_THRESHOLD = 10;
const PRODUCT_SELECT = 'id, name, description, opex_price, supplier_price, wholesale_price, wholesale_exc_price, srp_price, ' +
  'stock_quantity, reorder_level, item_tax_type, item_type, image_file:image_path, item_status, category:category_id, ' +
  'supplier:supplier_id, units_of_measure:units_of_measure_id, product_code, product_expiration, batch_lot_number, fda_cpr, ' +
  'created_at, updated_at';

@Injectable({
  providedIn: 'root'
})
export class LowStockInventoryService {

  constructor(private supabase: SupabaseService) { }

  // Fetch products below the low-stock threshold, paginated
  getProducts(page: number): Observable<any> {
    return from(this.fetchLowStockProducts(page));
  }

  private async fetchLowStockProducts(page: number) {
    const pageNum = Number(page) > 0 ? Number(page) : 1;
    const start = (pageNum - 1) * PAGE_SIZE;
    const end = start + PAGE_SIZE - 1;

    const { data, count, error } = await this.supabase.client
      .from('products')
      .select(PRODUCT_SELECT, { count: 'exact' })
      .lt('stock_quantity', LOW_STOCK_THRESHOLD)
      .order('stock_quantity')
      .range(start, end);

    if (error) { throw error.message; }
    return { count: count ?? 0, next: null, previous: null, results: data ?? [] };
  }

  // Delete a product
  deleteProduct(productId: number): Observable<void> {
    return from(this.doDeleteProduct(productId));
  }

  private async doDeleteProduct(productId: number): Promise<void> {
    const { error } = await this.supabase.client.from('products').delete().eq('id', productId);
    if (error) { throw error.message; }
  }

}
