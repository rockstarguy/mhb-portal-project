import { NgModule } from '@angular/core';
import { Routes, RouterModule } from '@angular/router';

import { HelloworldComponent } from './helloworld/helloworld.component';
import { HomeComponent } from './component/home/home.component';
import { LoginComponent } from './component/login/login.component';
import { ProductComponent } from './component/product/product.component';

import { AuthGuard } from './common/helpers/auth.guard';
import { LowStockInventoryComponent } from './component/low-stock-inventory/low-stock-inventory.component';
import { QuotationComponent } from './component/quotation/quotation.component';

const routes: Routes = [
  // { path: 'hello', component: HelloworldComponent }
  { path: '', component: HomeComponent, canActivate: [AuthGuard] },
  { path: 'login', component: LoginComponent },
  { path: 'products', component: ProductComponent, canActivate: [AuthGuard] },
  { path: 'products/low-stock-inventory', component: LowStockInventoryComponent, canActivate: [AuthGuard] },
  { path: 'quotations/requests', component: QuotationComponent, canActivate: [AuthGuard] },


  // otherwise redirect to home
  { path: '**', redirectTo: '' }
];

@NgModule({
  imports: [RouterModule.forRoot(routes)],
  exports: [RouterModule]
})
export class AppRoutingModule { }
