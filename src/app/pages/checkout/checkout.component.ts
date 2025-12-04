// src/app/pages/checkout/checkout.component.ts
import { Component, OnInit } from '@angular/core';
import { Router } from '@angular/router';
import { CartService } from '../../core/cart.service';
import { OrderService } from '../../core/order.service';
import { CartItem, OrderItem, Order } from '../../models';
import { AuthService } from '../../core/auth.service';

@Component({
  selector: 'app-checkout',
  templateUrl: './checkout.component.html',
  styleUrls: ['./checkout.component.css']
})
export class CheckoutComponent implements OnInit {
  items: CartItem[] = [];
  total = 0;

  name = '';
  email = '';
  phone = '';
  address = '';

  message = '';

  constructor(
  private cart: CartService,
  private orderService: OrderService,
  private router: Router,
  private auth: AuthService
) {}

  ngOnInit(): void {
  this.cart.items$.subscribe(list => {
    this.items = list;
    this.total = list.reduce((s, i) => s + i.product.price * i.quantity, 0);
  });

  const user = this.auth.getCurrentUser();
  if (user) {
    this.name = user.name;
    this.email = user.email;
  }
}

  placeOrder() {
    if (!this.name || !this.email) {
      this.message = 'Veuillez saisir votre nom et email.';
      return;
    }
    if (!this.items.length) {
      this.message = 'Votre panier est vide.';
      return;
    }

    const orderItems: OrderItem[] = this.items.map(i => ({
      productId: i.product.id,
      title: i.product.title,
      price: i.product.price,
      quantity: i.quantity
    }));

    const id = Date.now().toString(); // simple id fallback
    const order: Order = {
      id,
      name: this.name,
      email: this.email,
      phone: this.phone,
      address: this.address,
      items: orderItems,
      total: this.total,
      createdAt: new Date().toISOString(),
      status: 'pending'
    };

    this.orderService.save(order);
    this.cart.clear();

    this.message = 'Merci ! Votre commande est enregistrée.';
    setTimeout(() => this.router.navigate(['/profil']), 1400);
  }
}
