import { Component } from '@angular/core';
import { DeliveryService } from './delivery.service';
import Delivery from './Delivery';
import { Router } from '@angular/router';
import { HttpClient } from '@angular/common/http';
import { CartComponent } from './cart/cart.component';
@Component({
  selector: 'app-root',
  templateUrl: './app.component.html',
  standalone: false,
  styleUrl: './app.component.css'
})
export class AppComponent {
[x: string]: any;
  title = 'OnlineFoodDeliverySystem';



}
