import { NgModule } from '@angular/core';
import { CommonModule } from '@angular/common';
import { ProductsComponent } from './components/products/products.component';
import { RouterModule } from '@angular/router';
import { ProductsaddComponent } from './components/productsadd/productsadd.component';

@NgModule({
  declarations: [ProductsComponent, ProductsaddComponent],
  imports: [
    CommonModule,
    RouterModule.forChild([{ path: 'add', component: ProductsaddComponent }]),
  ],
  exports: [ProductsComponent],
})
export class ProductsModule {}
