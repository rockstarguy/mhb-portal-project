import { Component, OnInit } from '@angular/core';
import { Product } from 'src/app/common/models/product';
import { LowStockInventoryService } from 'src/app/common/services/low-stock-inventory.service';
import { ToastService } from '../../common/components/toast/toast.service';

@Component({
  selector: 'app-low-stock-inventory',
  templateUrl: './low-stock-inventory.component.html'
})
export class LowStockInventoryComponent implements OnInit {

  products: Product[] = [];
  totalRecords = 0;
  page = 1;
  pageSize = 10;
  loading = false;

  constructor(private lowStockInventoryService: LowStockInventoryService, private toast: ToastService) { }

  ngOnInit(): void {
    this.loadProducts(1);
  }

  loadProducts(page: number): void {
    this.loading = true;
    this.page = page;
    this.lowStockInventoryService.getProducts(page).subscribe({
      next: (data) => {
        this.products = data.results;
        this.totalRecords = data.count || 0;
        this.loading = false;
      },
      error: () => {
        this.loading = false;
        this.toast.add({ severity: 'error', summary: 'Failed to load products' });
      }
    });
  }

  onPageChange(page: number): void {
    this.loadProducts(page);
  }

  editProduct(product: any): void {
    this.toast.add({ severity: 'info', summary: `Edit ${product.name} from the Products page` });
  }

  deleteProduct(product: any): void {
    if (!confirm(`Delete ${product.name}? This cannot be undone.`)) { return; }

    this.loading = true;
    this.lowStockInventoryService.deleteProduct(product.id).subscribe({
      next: () => {
        this.toast.add({ severity: 'success', summary: 'Product deleted' });
        this.loadProducts(this.page);
      },
      error: () => {
        this.loading = false;
        this.toast.add({ severity: 'error', summary: 'Failed to delete the product' });
      }
    });
  }

}
