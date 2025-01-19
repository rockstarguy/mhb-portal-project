import { Customer } from "./customer";
import { Product } from "./product";

export class QuotationItem {
    id: number;
    quotation_request: number;
    product: Product[];
    quantity: number;
    unit_price: string;
    subtotal: string;

    // constructor(data: any) {
    //     this.id = data.id;
    //     this.quotationRequest = data.quotation_request;
    //     this.product = data.product;
    //     this.quantity = data.quantity;
    //     this.unitPrice = data.unit_price;
    //     this.subtotal = data.subtotal;
    // }
}

export class QuotationRequest {
    id: number;
    customer: Customer[];
    customer_reference: string;
    quotation_number: string;
    payment_terms: string;
    valid_until: string;
    items: any[];
    total_amount: string;
    remarks: string;
    status: string;
    created_at: string;
    updated_at: string;
    quotation_items: QuotationItem[];

    // constructor(data: any) {
    //     this.id = data.id;
    //     this.customer = data.customer;
    //     this.customerReference = data.customer_reference;
    //     this.quotationNumber = data.quotation_number;
    //     this.paymentTerms = data.payment_terms;
    //     this.validUntil = data.valid_until;
    //     this.remarks = data.remarks;
    //     this.status = data.status;
    //     this.createdAt = data.created_at;
    //     this.updatedAt = data.updated_at;
    //     this.quotationItems = data.quotation_items.map((item: any) => new QuotationItem(item));
    // }
}


