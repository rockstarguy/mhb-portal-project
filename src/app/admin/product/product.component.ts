import { Component, OnInit } from '@angular/core';
import { first } from 'rxjs/operators';
import { FormBuilder, FormGroup, Validators } from '@angular/forms';

import { Product } from '../../common/models/product';
import { ProductService } from '../../common/services/product.service';
import { ToastService } from '../../common/components/toast/toast.service';

interface PaginatedResponse<T> {
  count: number;
  next: string | null;
  previous: string | null;
  results: T[];
}

@Component({
  selector: 'app-product',
  templateUrl: './product.component.html'
})
export class ProductComponent implements OnInit {
  products: Product[] = [];
  totalRecords = 0;
  page = 1;
  pageSize = 10;
  loading = false;
  filterText = '';

  productDialog = false;
  productToEdit: any = {};
  savingProduct = false;

  productForm: FormGroup;
  suppliers: any[] = [];
  categories: any[] = [];
  unitsOfMeasure: any[] = [];
  createProductDialog = false;
  submittingProduct = false;

  constructor(
    private fb: FormBuilder,
    private productService: ProductService,
    private toast: ToastService
  ) {
    this.productForm = this.fb.group({
      name: ['', [Validators.required]],
      description: ['', [Validators.required]],
      opex_price: ['', [Validators.required, Validators.pattern(/^\d+(\.\d{1,2})?$/)]],
      supplier_price: ['', [Validators.required, Validators.pattern(/^\d+(\.\d{1,2})?$/)]],
      wholesale_price: ['', [Validators.required, Validators.pattern(/^\d+(\.\d{1,2})?$/)]],
      srp_price: ['', [Validators.required, Validators.pattern(/^\d+(\.\d{1,2})?$/)]],
      stock_quantity: ['', [Validators.required, Validators.pattern(/^\d+$/)]],
      reorder_level: ['', [Validators.required, Validators.pattern(/^\d+$/)]],
      item_tax_type: ['', [Validators.required]],
      item_type: ['', [Validators.required]],
      item_status: ['', [Validators.required]],
      category: ['', [Validators.required]],
      supplier: ['', [Validators.required]],
      units_of_measure: ['', [Validators.required]],
    });
  }

  ngOnInit() {
    this.loadProducts(1);
    this.getCategories();
    this.getSuppliers();
    this.getUnitsOfMeasure();
  }

  get filteredProducts(): Product[] {
    if (!this.filterText.trim()) { return this.products; }
    const needle = this.filterText.trim().toLowerCase();
    return this.products.filter(p => (p.name || '').toLowerCase().includes(needle));
  }

  getCategories() {
    this.productService.getCategories().subscribe({
      next: (data) => this.categories = data,
      error: () => this.toast.add({ severity: 'error', summary: 'Failed to load categories' })
    });
  }

  getSuppliers() {
    this.productService.getSuppliers().subscribe({
      next: (data) => this.suppliers = data,
      error: () => this.toast.add({ severity: 'error', summary: 'Failed to load suppliers' })
    });
  }

  getUnitsOfMeasure() {
    this.productService.getUnitsOfMeasure().subscribe({
      next: (data) => this.unitsOfMeasure = data,
      error: () => this.toast.add({ severity: 'error', summary: 'Failed to load units of measure' })
    });
  }

  loadProducts(page: number) {
    this.loading = true;
    this.page = page;
    this.productService.getProductList(page).pipe(first()).subscribe({
      next: (response: PaginatedResponse<Product>) => {
        this.products = response?.results || [];
        this.totalRecords = response?.count || 0;
        this.loading = false;
      },
      error: () => {
        this.products = [];
        this.totalRecords = 0;
        this.loading = false;
        this.toast.add({ severity: 'error', summary: 'Failed to load products' });
      }
    });
  }

  onPageChange(page: number) {
    this.loadProducts(page);
  }

  editProduct(product: Product) {
    this.productToEdit = { ...product };
    this.productDialog = true;
  }

  saveProduct() {
    if (!this.productToEdit) { return; }
    this.savingProduct = true;
    this.productService.updateProduct(this.productToEdit.id, this.productToEdit).pipe(first()).subscribe({
      next: (updatedProduct) => {
        const index = this.products.findIndex(p => p.id === updatedProduct.id);
        if (index !== -1) {
          this.products[index] = updatedProduct;
        }
        this.productDialog = false;
        this.savingProduct = false;
        this.toast.add({ severity: 'success', summary: 'Product updated' });
      },
      error: () => {
        this.savingProduct = false;
        this.toast.add({ severity: 'error', summary: 'Failed to update product' });
      }
    });
  }

  hideDialog() {
    this.productDialog = false;
  }

  showCreateProductDialog(): void {
    this.createProductDialog = true;
  }

  onCancel(): void {
    this.productForm.reset();
    this.createProductDialog = false;
  }

  onSubmit(): void {
    if (this.productForm.invalid) {
      this.productForm.markAllAsTouched();
      this.toast.add({ severity: 'warn', summary: 'Please fill in all required fields correctly' });
      return;
    }

    this.submittingProduct = true;
    this.productService.createProduct(this.productForm.value).subscribe({
      next: () => {
        this.submittingProduct = false;
        this.toast.add({ severity: 'success', summary: 'Product created successfully' });
        this.productForm.reset();
        this.createProductDialog = false;
        this.loadProducts(1);
      },
      error: () => {
        this.submittingProduct = false;
        this.toast.add({ severity: 'error', summary: 'Failed to create the product' });
      }
    });
  }
}
