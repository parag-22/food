import { NgModule } from '@angular/core';
import { RouterModule, Routes } from '@angular/router';
import { CustomerComponent } from './customer/customer.component';
import { MenuComponent } from './menu/menu.component';
import { OrdersComponent } from './order/order.component';
import { DeliveryComponent } from './delivery/delivery.component';
import { PaymentComponent } from './payment/payment.component';
import { HomeComponent } from './home/home.component';
import { AppComponent } from './app.component';
import { CartComponent } from './cart/cart.component';

const routes: Routes = [
  {path : 'home', component:HomeComponent},
  {path : 'customer', component:CustomerComponent},
  {path : 'menu', component:MenuComponent},
  {path : 'order', component:OrdersComponent},
  {path : 'delivery', component:DeliveryComponent},
  {path : 'payment', component:PaymentComponent},
  {path:'cart', component:CartComponent}
];

@NgModule({
  imports: [RouterModule.forRoot(routes)],
  exports: [RouterModule]
})
export class AppRoutingModule { }
