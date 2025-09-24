import { NgModule } from '@angular/core';
import {
  NoPreloading,
  PreloadAllModules,
  PreloadingStrategy,
  RouterModule,
  Routes,
} from '@angular/router';
import { HomeComponent } from './modules/home/components/home/home.component';

import { CustomersComponent } from './modules/customers/components/customers/customers.component';

import { ProductsComponent } from './modules/products/components/products/products.component';
import { CustomPreLoadStrategy } from './strategies/custom.strategy';
import { CustomersModule } from '../app/modules/customers/customers.module';

const routes: Routes = [
  { path: '', redirectTo: 'home', pathMatch: 'full' },
  { path: 'home', component: HomeComponent },
  {
    path: 'customers',
    data: { preload: true },
    loadChildren: () =>
      import('../app/modules/customers/customers.module').then(
        (m) => m.CustomersModule
      ),
  },
  {
    path: 'products',
    data: { preload: false },
    loadChildren: () =>
      import('../app/modules/products/products.module').then(
        (m) => m.ProductsModule
      ),
  },
];

@NgModule({
  imports: [
    RouterModule.forRoot(routes, { preloadingStrategy: CustomPreLoadStrategy }),
  ],
  exports: [RouterModule],
})
export class AppRoutingModule {}
