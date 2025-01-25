import { BrowserModule } from '@angular/platform-browser';
import { BrowserAnimationsModule } from '@angular/platform-browser/animations';
import { NoopAnimationsModule } from '@angular/platform-browser/animations';
import { ReactiveFormsModule } from '@angular/forms';
import { NgModule } from '@angular/core';
import { FormsModule } from '@angular/forms'; 

import { AppRoutingModule } from './app-routing.module';
import { HttpClientModule, HTTP_INTERCEPTORS } from '@angular/common/http';

import { AppComponent } from './app.component';
import { BasicAuthInterceptor } from './common/helpers/basic-auth.interceptor';
import { ErrorInterceptor } from './common/helpers/error.interceptor';
import { HelloworldComponent } from './helloworld/helloworld.component';
import { HomeComponent } from './admin/home/home.component';
import { LoginComponent } from './admin/login/login.component';


// Import the PrimeNG modules
// import { AccordionModule } from 'primeng/accordion';
// import { PanelModule } from 'primeng/panel';
import { ButtonModule } from 'primeng/button';
import { ProductComponent } from './admin/product/product.component';
import { TableModule } from 'primeng/table';
// import { RadioButtonModule } from 'primeng/radioButton';
import { ToolbarModule } from 'primeng/toolbar';
import { FileUploadModule } from 'primeng/fileupload';
import { InputTextModule } from 'primeng/inputtext';
import { DialogModule } from 'primeng/dialog';
import { ConfirmDialogModule } from 'primeng/confirmdialog';
import {FieldsetModule} from 'primeng/fieldset';

import {MenubarModule} from 'primeng/menubar';
import {MenuItem} from 'primeng/api';
import {MegaMenuModule} from 'primeng/megamenu';
import {PanelModule} from 'primeng/panel';
import {OrderListModule} from 'primeng/orderlist';
import {CardModule} from 'primeng/card';

import { LowStockInventoryComponent } from './admin/low-stock-inventory/low-stock-inventory.component';
import { QuotationComponent } from './admin/quotation/quotation.component';
import { PaymentComponent } from './admin/payment/payment.component';
import { CustomerComponent } from './admin/customer/customer.component';
import { SalesReportComponent } from './admin/sales-report/sales-report.component';

import { ChartModule } from 'primeng/chart';
import { ToastModule } from 'primeng/toast';
import { MessageService } from 'primeng/api';
import {DropdownModule} from 'primeng/dropdown';

import { CustomerHomeComponent } from './customer/customer-home/customer-home.component';
import { CustomerOrderComponent } from './customer/customer-order/customer-order.component';
import { CustomerSettingComponent } from './customer/customer-setting/customer-setting.component';

@NgModule({
  imports: [
    BrowserModule,
    BrowserAnimationsModule,
    NoopAnimationsModule,
    ReactiveFormsModule,
    HttpClientModule,
    FormsModule,
    AppRoutingModule,

    // PrimeNG modules
    ToolbarModule,
    ButtonModule,
    TableModule,
    FileUploadModule,
    InputTextModule,
    DialogModule,
    ConfirmDialogModule,
    MenubarModule,
    MegaMenuModule,
    FieldsetModule,
    PanelModule,
    CardModule,
    ChartModule,
    ToastModule,
    DropdownModule,
    OrderListModule
  ],
  declarations: [
    AppComponent,
    HelloworldComponent,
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
    CustomerSettingComponent
  ],

  providers: [
    MessageService,
    { provide: HTTP_INTERCEPTORS, useClass: BasicAuthInterceptor, multi: true },
    { provide: HTTP_INTERCEPTORS, useClass: ErrorInterceptor, multi: true }
  ],
  bootstrap: [AppComponent]
})
export class AppModule { }
