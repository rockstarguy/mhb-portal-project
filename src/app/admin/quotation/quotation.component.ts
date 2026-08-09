import { Component, OnInit, ElementRef, ViewChild } from '@angular/core';
import { first } from 'rxjs/operators';
import { QuotationService } from '../../common/services/quotation.service';
import { QuotationItem, QuotationRequest } from 'src/app/common/models/quotation';
import { Customer } from '../../common/models/customer';
import { PaymentNotesService } from '../../common/services/payment-notes.service';
import { PaymentNotes } from 'src/app/common/models/payment-notes';
import { ToastService } from '../../common/components/toast/toast.service';

interface PaginatedResponse<T> {
  count: number;
  next: string | null;
  previous: string | null;
  results: T[];
}

@Component({
  selector: 'app-quotation',
  templateUrl: './quotation.component.html'
})
export class QuotationComponent implements OnInit {

  @ViewChild('printSection', { static: false }) printSection: ElementRef;
  todayDate = new Date().toLocaleDateString();

  quotations: QuotationRequest[] = [];
  loading = false;
  filterText = '';

  productOrderList: QuotationItem[] = [];
  productListDialog = false;
  orderTotalAmount = 0;

  customer: Customer | null = null;
  salesQuotation: QuotationRequest | null = null;

  notes: PaymentNotes[] = [];
  newNote: PaymentNotes = { payment: 1, message: '' };
  notesDialog = false;
  notesLoading = false;

  quotation_request: number;

  constructor(
    private quotationService: QuotationService,
    private paymentNotesService: PaymentNotesService,
    private toast: ToastService
  ) { }

  ngOnInit(): void {
    this.fetchQuotations();
  }

  get filteredQuotations(): QuotationRequest[] {
    if (!this.filterText.trim()) { return this.quotations; }
    const needle = this.filterText.trim().toLowerCase();
    return this.quotations.filter(q =>
      (q.quotation_number || '').toLowerCase().includes(needle) ||
      ((q.customer as any)?.company_name || '').toLowerCase().includes(needle)
    );
  }

  fetchQuotations(): void {
    this.loading = true;
    this.quotationService.getAllQuotations(0).pipe(first()).subscribe({
      next: (response: PaginatedResponse<QuotationRequest>) => {
        this.quotations = response.results || [];
        this.loading = false;
      },
      error: () => {
        this.loading = false;
        this.toast.add({ severity: 'error', summary: 'Failed to load quotations' });
      },
    });
  }

  showProductListDialog(items: QuotationItem[], customer: Customer, totalAmount: number, salesQuotation: QuotationRequest) {
    this.quotation_request = items?.length ? items[0].quotation_request : salesQuotation.id;
    this.productOrderList = items || [];
    this.orderTotalAmount = totalAmount;
    this.salesQuotation = salesQuotation;
    this.customer = customer;
    this.productListDialog = true;
  }

  hideProductListDialog() {
    this.orderTotalAmount = 0;
    this.productListDialog = false;
  }

  printPage() {
    const printContent = this.printSection.nativeElement.innerHTML;
    const printWindow = window.open('', '_blank');
    printWindow.document.open();
    printWindow.document.write(`
      <html>
        <head>
          <title>Print</title>
          <style>
            body { font-family: Arial, sans-serif; font-size: 8px; }
            table { width: 100%; border-collapse: collapse; }
            th, td { border: 1px solid black; padding: 10px; text-align: left; }
          </style>
        </head>
        <body onload="window.print(); window.close();">
          ${printContent}
        </body>
      </html>
    `);
    printWindow.document.close();
  }

  showNotesDialog(paymentId: number) {
    this.newNote = { payment: paymentId, message: '' };
    this.productListDialog = false;
    this.notesDialog = true;
    this.notesLoading = true;
    this.paymentNotesService.getNotesByPayment(paymentId).subscribe({
      next: (data) => {
        this.notes = data;
        this.notesLoading = false;
      },
      error: () => {
        this.notesLoading = false;
        this.toast.add({ severity: 'error', summary: 'Failed to load notes' });
      }
    });
  }

  hideNotesDialog() {
    this.notesDialog = false;
    this.productListDialog = true;
  }

  addNote(): void {
    if (!this.newNote.message.trim()) { return; }

    this.paymentNotesService.createNote(this.newNote).subscribe({
      next: (note) => {
        this.notes.unshift(note);
        this.newNote.message = '';
      },
      error: () => this.toast.add({ severity: 'error', summary: 'Failed to add note' })
    });
  }

}
