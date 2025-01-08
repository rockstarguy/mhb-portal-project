import { BrowserModule } from '@angular/platform-browser';
import { ReactiveFormsModule } from '@angular/forms';
import { NgModule } from '@angular/core';

import { AppRoutingModule } from './app-routing.module';
import { HttpClientModule, HTTP_INTERCEPTORS } from '@angular/common/http';

import { AppComponent } from './app.component';
import { BasicAuthInterceptor } from './common/helpers/basic-auth.interceptor';
import { ErrorInterceptor } from './common/helpers/error.interceptor';
import { HelloworldComponent } from './helloworld/helloworld.component';
import { HomeComponent } from './component/home/home.component';
import { LoginComponent } from './component/login/login.component';


// Import the PrimeNG modules
// import { AccordionModule } from 'primeng/accordion';
// import { PanelModule } from 'primeng/panel';
import { ButtonModule } from 'primeng/button';
import { ProductComponent } from './component/product/product.component';
// import { RadioButtonModule } from 'primeng/radioButton';


@NgModule({
  imports: [
    BrowserModule,
    ReactiveFormsModule,
    HttpClientModule,
    AppRoutingModule,
    ButtonModule
  ],
  declarations: [
    AppComponent,
    HelloworldComponent,
    HomeComponent,
    LoginComponent,
    ProductComponent
  ],

  providers: [
    { provide: HTTP_INTERCEPTORS, useClass: BasicAuthInterceptor, multi: true },
    { provide: HTTP_INTERCEPTORS, useClass: ErrorInterceptor, multi: true }
  ],
  bootstrap: [AppComponent]
})
export class AppModule { }
