import { NgModule } from '@angular/core';
import { Routes, RouterModule } from '@angular/router';

import { HelloworldComponent } from './helloworld/helloworld.component';
import { HomeComponent } from './component/home/home.component';
import { LoginComponent } from './component/login/login.component';
import { ProductComponent } from './component/product/product.component';

import { AuthGuard } from './common/helpers/auth.guard';

const routes: Routes = [
  // { path: 'hello', component: HelloworldComponent }
  { path: '', component: HomeComponent, canActivate: [AuthGuard] },
  { path: 'login', component: LoginComponent },
  { path: 'product', component: ProductComponent, canActivate: [AuthGuard] },

  // otherwise redirect to home
  { path: '**', redirectTo: '' }
];

@NgModule({
  imports: [RouterModule.forRoot(routes)],
  exports: [RouterModule]
})
export class AppRoutingModule { }
