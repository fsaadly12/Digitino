// cart.component.ts
import { Component, OnInit } from '@angular/core';
import { CartService } from '../../core/cart.service';
import { CartItem } from '../../models';
import { Router } from '@angular/router';

@Component({
  selector: 'app-cart',
  templateUrl: './cart.component.html',
  styleUrls: ['./cart.component.css']
})
export class CartComponent implements OnInit {
  items: CartItem[] = [];
  total = 0;

  constructor(private cart: CartService, private router: Router) {}

  ngOnInit(){
    this.cart.items$.subscribe(list => {
      this.items = list;
      this.calculateTotal();
    });
  }

  calculateTotal(){
    this.total = this.items.reduce((s, i) => s + i.product.price * i.quantity, 0);
  }

  updateQty(item: CartItem, value: string){
    const qty = parseInt(value, 10) || 0;
    if (qty <= 0) {
      this.remove(item);
    } else {
      this.cart.updateQuantity(item.product.id, qty);
    }
  }

  remove(item: CartItem){
    this.cart.remove(item.product.id);
  }

  clear(){
    if (confirm('Voulez-vous vider le panier ?')) {
      this.cart.clear();
    }
  }

  proceedToCheckout(){
    // si tu as déjà page /checkout, on y navigue ; sinon on peut créer plus tard
    this.router.navigate(['/checkout']);
  }
}
