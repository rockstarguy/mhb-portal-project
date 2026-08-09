import { BrowserModule } from '@angular/platform-browser';
import { BrowserAnimationsModule } from '@angular/platform-browser/animations';
import { ReactiveFormsModule, FormsModule } from '@angular/forms';
import { NgModule } from '@angular/core';

import { AppRoutingModule } from './app-routing.module';
import { HttpClientModule, HTTP_INTERCEPTORS } from '@angular/common/http';

import { AppComponent } from './app.component';
import { ErrorInterceptor } from './common/helpers/error.interceptor';
import { HomeComponent } from './admin/home/home.component';
import { LoginComponent } from './admin/login/login.component';
import { ProductComponent } from './admin/product/product.component';
import { LowStockInventoryComponent } from './admin/low-stock-inventory/low-stock-inventory.component';
import { QuotationComponent } from './admin/quotation/quotation.component';
import { PaymentComponent } from './admin/payment/payment.component';
import { CustomerComponent } from './admin/customer/customer.component';
import { SalesReportComponent } from './admin/sales-report/sales-report.component';
import { CustomerHomeComponent } from './customer/customer-home/customer-home.component';
import { CustomerOrderComponent } from './customer/customer-order/customer-order.component';
import { CustomerSettingComponent } from './customer/customer-setting/customer-setting.component';

import { ModalComponent } from './common/components/modal/modal.component';
import { ToastComponent } from './common/components/toast/toast.component';
import { PaginationComponent } from './common/components/pagination/pagination.component';

@NgModule({
  imports: [
    BrowserModule,
    BrowserAnimationsModule,
    ReactiveFormsModule,
    HttpClientModule,
    FormsModule,
    AppRoutingModule
  ],
  declarations: [
    AppComponent,
    HomeComponent,
    LoginComponent,
    ProductComponent,
    LowStockInventoryComponent,
    QuotationComponent,
    PaymentComponent,
    CustomerComponent,
    SalesReportComponent,
    CustomerHomeComponent,
    CustomerOrderComponent,
    CustomerSettingComponent,
    ModalComponent,
    ToastComponent,
    PaginationComponent
  ],
  providers: [
    { provide: HTTP_INTERCEPTORS, useClass: ErrorInterceptor, multi: true }
  ],
  bootstrap: [AppComponent]
})
export class AppModule { }
