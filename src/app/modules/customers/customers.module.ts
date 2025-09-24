import { NgModule } from '@angular/core';
import { CommonModule } from '@angular/common';
import { CustomersComponent } from './components/customers/customers.component';
import { RouterModule } from '@angular/router';
import { CustomersaddComponent } from './components/customersadd/customersadd.component';

@NgModule({
  declarations: [CustomersComponent, CustomersaddComponent],
  imports: [
    CommonModule,
    RouterModule.forChild([{ path: 'add', component: CustomersaddComponent }]),
  ],
  exports: [CustomersComponent],
})
export class CustomersModule {}
