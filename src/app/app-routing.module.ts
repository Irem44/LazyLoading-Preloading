import { NgModule } from '@angular/core';
import { RouterModule, Routes } from '@angular/router';
import { HomeComponent } from './modules/home/components/home/home.component';

import { CustomersComponent } from './modules/customers/components/customers/customers.component';

import { ProductsComponent } from './modules/products/components/products/products.component';

const routes: Routes = [
  { path: '', redirectTo: 'home', pathMatch: 'full' },
  { path: 'home', component: HomeComponent },
  {
    path: 'customers',
    loadChildren: () =>
      import('../app/modules/customers/customers.module').then(
        (m) => m.CustomersModule
      ),
  },
  {
    path: 'products',
    loadChildren: () =>
      import('../app/modules/products/products.module').then(
        (m) => m.ProductsModule
      ),
  },
];

@NgModule({
  imports: [RouterModule.forRoot(routes)],
  exports: [RouterModule],
})
export class AppRoutingModule {}
