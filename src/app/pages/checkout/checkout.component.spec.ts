import { Component, OnInit } from '@angular/core';
import { Router } from '@angular/router';
import { CartService } from '../../core/cart.service';
import { OrderService } from '../../core/order.service';
import { CartItem, Order, OrderItem } from '../../models';
import { v4 as uuidv4 } from 'uuid';

@Component({
  selector: 'app-checkout',
  templateUrl: './checkout.component.html',
  styleUrls: ['./checkout.component.css']
})
export class CheckoutComponent implements OnInit {
  items: CartItem[] = [];
  total = 0;

  // form fields
  name = '';
  email = '';
  phone = '';
  address = '';

  message = '';

  constructor(
    private cart: CartService,
    private orderService: OrderService,
    private router: Router
  ) {}

  ngOnInit(): void {
    this.cart.items$.subscribe(list => {
      this.items = list;
      this.total = list.reduce((s, i) => s + i.product.price * i.quantity, 0);
    });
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

    // construire Order
    const orderItems: OrderItem[] = this.items.map(i => ({
      productId: i.product.id,
      title: i.product.title,
      price: i.product.price,
      quantity: i.quantity
    }));

    const order: Order = {
      id: uuidv4 ? uuidv4() : Date.now().toString(),
      name: this.name,
      email: this.email,
      phone: this.phone,
      address: this.address,
      items: orderItems,
      total: this.total,
      createdAt: new Date().toISOString(),
      status: 'pending'
    };

    // sauver l'ordre et vider le panier
    this.orderService.save(order);
    this.cart.clear();

    // message de confirmation + navigation facultative
    this.message = 'Merci ! Votre commande est enregistrée.';
    // option: rediriger vers profil/commandes
    setTimeout(() => {
      this.router.navigate(['/profil']);
    }, 1500);
  }
}
