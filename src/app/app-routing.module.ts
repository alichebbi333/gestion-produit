import { NgModule } from '@angular/core';
import { RouterModule, Routes } from '@angular/router';
import { SmartphoneListComponent } from './modules/smartphone-list.component';
import { AdminDashboardComponent } from './modules/admin/admin-dashboard.component';
import { ClientSmartphonesComponent } from './modules/client-smartphones/client-smartphones.component';
import { HomeComponent } from './modules/home/home.component';
import { SmartphoneAddComponent } from './modules/smartphone-add/smartphone-add.component';
import { SmartphoneDetailsComponent } from './modules/smartphone-details/smartphone-details.component';
import { SmartphoneEditComponent } from './modules/smartphone-edit/smartphone-edit.component';
import { AdminSmartphonesComponent } from './modules/admin-smartphones/admin-smartphones.component';
import { AdminLoginComponent } from './modules/admin-login/admin-login.component';
import { AdminGuard } from './core/guards/admin.guard';

const routes: Routes = [
  { path: '', component: HomeComponent },
  { path: 'smartphones', component: ClientSmartphonesComponent },
  { path: 'list', component: SmartphoneListComponent },
  { path: 'add', component: SmartphoneAddComponent },
  { path: 'details/:id', component: SmartphoneDetailsComponent },
  { path: 'edit/:id', component: SmartphoneEditComponent },
  { path: 'admin-login', component: AdminLoginComponent },
  { path: 'admin', component: AdminDashboardComponent, canActivate: [AdminGuard] },
  { path: 'admin-smartphones', component: AdminSmartphonesComponent, canActivate: [AdminGuard] }
];

@NgModule({
  imports: [RouterModule.forRoot(routes)],
  exports: [RouterModule]
})
export class AppRoutingModule { }