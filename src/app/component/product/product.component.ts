import { Component, OnInit } from '@angular/core';
import { first } from 'rxjs/operators';
import { FormBuilder, FormGroup, Validators } from '@angular/forms';
import { LazyLoadEvent } from 'primeng/api';

import { Product } from '../../common/models/product';
import { ProductService } from '../../common/services/product.service';

interface PaginatedResponse<T> {
  count: number; // Total number of items
  next: string | null; // URL for the next page
  previous: string | null; // URL for the previous page
  results: T[]; // Array of items (products in this case)
}

@Component({
  selector: 'app-product',
  templateUrl: './product.component.html',
  styleUrls: ['./product.component.css']
})
export class ProductComponent implements OnInit {
  products: Product[] = []; // Stores the product list
  totalRecords: number = 0;
  cols: any[]; // Defines the columns for PrimeNG table
  selectedProducts: Product[] = []; // Tracks selected products
  productDialog: boolean = false; // For showing dialog
  submitted: boolean = false;
  productToEdit: any = {};
  loading: boolean = false; 

  productForm: FormGroup;
  suppliers: any[] = [];
  categories: any[] = [];
  unitsOfMeasure: any[] = [];
  successMessage: string = '';
  errorMessage: string = '';
  createProductDialog: boolean = false; // For showing Create Product dialog

  constructor( private fb: FormBuilder, private productService: ProductService ) {
    this.productForm = this.fb.group({
      name: ['', [Validators.required]],
      description: ['', [Validators.required]],
      opex_price: ['', [Validators.required, Validators.pattern(/^\d+(\.\d{1,2})?$/)]],
      seller_price: ['', [Validators.required, Validators.pattern(/^\d+(\.\d{1,2})?$/)]],
      retailer_price: ['', [Validators.required, Validators.pattern(/^\d+(\.\d{1,2})?$/)]],
      regular_price: ['', [Validators.required, Validators.pattern(/^\d+(\.\d{1,2})?$/)]],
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
    // this.loadAllProductList();

    // Define columns for PrimeNG table
    this.cols = [
      // { field: 'id', header: 'ID' },
      { field: 'name', header: 'Name' },
      // { field: 'category', header: 'Category' },
      // { field: 'supplier', header: 'supplier' },
      { field: 'stock_quantity', header: 'Quantity' },
      { field: 'opex_price', header: 'Opex Price' },
      // { field: 'retailer_price', header: 'Retailer Price' },
      // { field: 'seller_price', header: 'Seller Price' },
      { field: 'regular_price', header: 'Regular Price' },
      { field: 'item_type', header: 'Item Type' },
      { field: 'item_tax_type', header: 'Tax Type' },
      { field: 'item_status', header: 'Status' },
    ];

    // Fetch categories and suppliers when component initializes
    this.getCategories();
    this.getSuppliers();
    this.getUnitsOfMeasure();

  }

  // Function to fetch categories from the service
  getCategories() {
    this.productService.getCategories().subscribe(
      (data) => {
        console.log("Categories:", data);
        this.categories = data;
      },
      (error) => {
        this.errorMessage = 'Failed to load categories';
      }
    );
  }

  // Function to fetch suppliers from the service
  getSuppliers() {
    this.productService.getSuppliers().subscribe(
      (data) => {
        console.log("Suppliers:", data);
        this.suppliers = data;
      },
      (error) => {
        this.errorMessage = 'Failed to load suppliers';
      }
    );
  }
  
  // Function to fetch suppliers from the service
  getUnitsOfMeasure() {
    this.productService.getUnitsOfMeasure().subscribe(
      (data) => {
        console.log("Units Of Measure:", data);
        this.unitsOfMeasure = data;
      },
      (error) => {
        this.errorMessage = 'Failed to load suppliers';
      }
    );
  }


  loadAllProductList() {
    this.loading = true; 
    console.log("Loading all products...");
    var page =  0;

    this.productService.getProductList(page).pipe(first()).subscribe({
      next: (response: PaginatedResponse<Product>) => {
        console.log("Response:", response);
        if (response) {
          this.products = response.results || [];
          this.totalRecords = response.count || 0; // Set the total records
        } else {
          this.products = [];
          this.totalRecords = 0; // Ensure totalRecords is reset if no data
        }
        this.loading = false;
        // Debugging: Check the structure of products
        console.log("Products loaded:", this.products);
        console.log("Total Records:", this.totalRecords);
      },
      error: (error) => {
        console.error("Error loading product list:", error);
        this.loading = false;
      }
    });
  }
  
  loadProductsLazy(event: LazyLoadEvent) {
    this.loading = true; 
    console.log("Lazy load event:", String(event.first));

    var currentNumber = String(event.first);
    var page =  0;
    if (Number(currentNumber) > 1 ) {
      page = Number(currentNumber.slice(0, -1)) + 1;
    } else {
      page = 0;
    }

  
    this.productService.getProductList(page).pipe(first()).subscribe({
      next: (response: PaginatedResponse<Product>) => {
        if (response) {
          this.products = response.results || [];
          this.totalRecords = response.count || 0;
        } else {
          this.products = [];
          this.totalRecords = 0;
        }
        this.loading = false;
        // Debugging
        console.log("Lazy loaded products:", this.products);
      },
      error: (error) => {
        console.error("Error loading products:", error);
        this.loading = false;
      }
    });
  }
  
  // Open dialog for editing a product
  editProduct(product: Product) {
    console.log("Editing product:", product);
    this.productToEdit = { ...product }; // Clone the product to avoid direct mutation

    this.productDialog = true;
  }

  // Save updated product details
  saveProduct() {
    this.loading = true;
    if (this.productToEdit) {
      this.productService.updateProduct(this.productToEdit.id, this.productToEdit).pipe(first()).subscribe({
        next: (updatedProduct) => {
          // Update the product in the list
          const index = this.products.findIndex(p => p.id === updatedProduct.id);
          if (index !== -1) {
            this.products[index] = updatedProduct;
          }
          this.productDialog = false;
          this.loading = false;
          this.loadAllProductList();
        },
        error: (error) => {
          console.error("Error updating product:", error);
          this.loading = false;
        }
      });
    }
  }

  hideDialog() {
    this.productDialog = false;
  }

  // // Other methods for dialog actions
  // openNewDialog() {
  //   this.createProductDialog = true;
  // }

  deleteSelectedProducts() {
    // Implement delete logic
  }

  showCreateProductDialog(): void {
    this.createProductDialog = true;
  }

  onCancel(): void {
    this.productForm.reset();
    this.createProductDialog = false;
  }

  onSubmit(): void {
    if (this.productForm.valid) {
      this.productService.createProduct(this.productForm.value).subscribe({
        next: (response) => {
          this.successMessage = 'Product created successfully!';
          this.errorMessage = '';
          this.productForm.reset();
          this.createProductDialog = false; // Close dialog on success
        },
        error: (error) => {
          this.successMessage = '';
          this.errorMessage = 'Failed to create the product. Please try again.';
          console.error(error);
        },
      });
    } else {
      this.errorMessage = 'Please fill in all required fields correctly.';
    }
  }


}
