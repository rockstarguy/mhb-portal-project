export class Payment {
    id: number;
    quotation_request: number;  // Foreign key reference to QuotationRequest
    transaction_reference: string;
    amount_paid: number;
    payment_method: string;
    payment_date: string; // ISO format (YYYY-MM-DD)
    payment_status: string; // e.g., "Completed", "Pending"
  }
  