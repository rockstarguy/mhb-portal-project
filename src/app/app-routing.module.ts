import { NgModule } from '@angular/core';
import { Routes, RouterModule } from '@angular/router';

import { HelloworldComponent } from './helloworld/helloworld.component';
import { HomeComponent } from './admin/home/home.component';
import { LoginComponent } from './admin/login/login.component';
import { ProductComponent } from './admin/product/product.component';

import { AuthGuard } from './common/helpers/auth.guard';
import { LowStockInventoryComponent } from './admin/low-stock-inventory/low-stock-inventory.component';
import { QuotationComponent } from './admin/quotation/quotation.component';
import { PaymentComponent } from './admin/payment/payment.component';
import { CustomerComponent } from './admin/customer/customer.component';
import { SalesReportComponent } from './admin/sales-report/sales-report.component';
import { CustomerHomeComponent } from './customer/customer-home/customer-home.component';
import { CustomerOrderComponent } from './customer/customer-order/customer-order.component';
import { CustomerSettingComponent } from './customer/customer-setting/customer-setting.component';

const routes: Routes = [
  // { path: 'hello', component: HelloworldComponent }
  { path: '', component: HomeComponent, canActivate: [AuthGuard] },
  { path: 'login', component: LoginComponent },
  { path: 'products', component: ProductComponent, canActivate: [AuthGuard] },
  { path: 'products/low-stock-inventory', component: LowStockInventoryComponent, canActivate: [AuthGuard] },
  { path: 'quotations/requests', component: QuotationComponent, canActivate: [AuthGuard] },
  { path: 'quotations/payments', component: PaymentComponent, canActivate: [AuthGuard] },
  { path: 'customers/accounts', component: CustomerComponent, canActivate: [AuthGuard] },
  { path: 'reports/sales', component: SalesReportComponent, canActivate: [AuthGuard] },

  // Customer routes
  
  { path: 'customer/home', component: CustomerHomeComponent, canActivate: [AuthGuard] },
  { path: 'customer/orders', component: CustomerOrderComponent, canActivate: [AuthGuard] },
  { path: 'customer/settings', component: CustomerSettingComponent, canActivate: [AuthGuard] },

  // otherwise redirect to home
  { path: '**', redirectTo: '' }
];

@NgModule({
  imports: [RouterModule.forRoot(routes)],
  exports: [RouterModule]
})
export class AppRoutingModule { }
