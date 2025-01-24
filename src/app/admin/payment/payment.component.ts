import { Component, OnInit } from '@angular/core';
import { Payment } from '../../common/models/payment';
import { PaymentService } from '../../common/services/payment.service';

@Component({
  selector: 'app-payment',
  templateUrl: './payment.component.html',
  styleUrls: ['./payment.component.css']
})
export class PaymentComponent implements OnInit {

  payments: Payment[] = [];
  selectedPayment: any = null;
  updatedStatus: string = '';
  loading: boolean = false; 
  paymentDialog: boolean = false;
  

  constructor(private paymentService: PaymentService) {}

  ngOnInit(): void {
    this.loading = true;
    this.fetchPayments();
  }

  fetchPayments(): void {
    this.paymentService.getPayments().subscribe(
      (data: Payment[]) => {
        console.log('Payments:', data);
        this.payments = data;
        this.loading = false;
      },
      (error) => {
        console.error('Error fetching payments:', error);
      }
    );
  }



  // Select a payment for editing
  selectPayment(payment: any): void {
    this.paymentDialog = true;
    this.selectedPayment = { ...payment }; // Clone the object
    this.updatedStatus = payment.payment_status; // Default status
  }

  // Update payment status
  updatePayment(): void {
    this.loading = true;
    if (!this.selectedPayment) return;

    const updatedData = {
      payment_status: this.updatedStatus
    };

    this.paymentService.updatePayment(this.selectedPayment.id, updatedData).subscribe(
      (response) => {
        console.log('Payment updated successfully:', response);
        this.fetchPayments(); // Refresh data
        this.selectedPayment = null;
        this.paymentDialog = false;
        this.loading = false;
      },
      (error) => {
        this.loading = false;
        console.error('Error updating payment:', error);
      }
    );
  }

}
