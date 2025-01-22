export class Product {
    id: number;
    name: string;
    description: string;
    opex_price: string;
    seller_price: string;
    retailer_price: string;
    regular_price: string;
    stock_quantity: number;
    reorder_level: number;
    item_tax_type: string;
    item_type: string;
    image_file: string | null;
    item_status: string;
    category: number;
    supplier: number;
    units_of_measure: number;
    product_code: string;
  
    constructor(init?: Partial<Product>) {
      Object.assign(this, init);
    }
  }
  