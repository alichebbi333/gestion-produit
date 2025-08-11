import { NgModule } from '@angular/core';
import { BrowserModule } from '@angular/platform-browser';
import { BrowserAnimationsModule } from '@angular/platform-browser/animations';
import { AppComponent } from './app.component';
import { ButtonModule } from 'primeng/button';
import { InputTextModule } from 'primeng/inputtext';
import { TableModule } from 'primeng/table';
import { SmartphoneListComponent } from './modules/smartphone-list.component';
import { AdminDashboardComponent } from './modules/admin/admin-dashboard.component';
import { ClientSmartphonesComponent } from './modules/client-smartphones/client-smartphones.component';
import { HomeComponent } from './modules/home/home.component';
import { SmartphoneAddComponent } from './modules/smartphone-add/smartphone-add.component';
import { SmartphoneDetailsComponent } from './modules/smartphone-details/smartphone-details.component';
import { SmartphoneEditComponent } from './modules/smartphone-edit/smartphone-edit.component';
import { AdminSmartphonesComponent } from './modules/admin-smartphones/admin-smartphones.component';
import { AppRoutingModule } from './app-routing.module';
import { FormsModule, ReactiveFormsModule } from '@angular/forms';
import { SharedModule } from './shared/shared.module';

import { HttpClientModule } from '@angular/common/http';
import { AdminLoginModule } from './modules/admin-login/admin-login.module';


@NgModule({
  declarations: [AppComponent, SmartphoneListComponent, SmartphoneAddComponent, SmartphoneDetailsComponent, SmartphoneEditComponent, HomeComponent, AdminDashboardComponent, ClientSmartphonesComponent, AdminSmartphonesComponent],
  imports: [
    BrowserModule,
    BrowserAnimationsModule,
    AppRoutingModule,
    ButtonModule,
    InputTextModule,
    TableModule,
    FormsModule,
    ReactiveFormsModule,
    SharedModule,
    HttpClientModule,
    AdminLoginModule
  ],
  providers: [],
  bootstrap: [AppComponent]
})
export class AppModule {}
