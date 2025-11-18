import { Injectable } from '@angular/core';
import { BehaviorSubject } from 'rxjs';
import { CartItem, Product } from '../models';

@Injectable({
  providedIn: 'root'
})
export class CartService {
  private key = 'digitino_cart';
  private _items = new BehaviorSubject<CartItem[]>(this.load());
  items$ = this._items.asObservable();

  private load(): CartItem[] {
    const s = localStorage.getItem(this.key);
    return s ? JSON.parse(s) : [];
  }
  private save(items: CartItem[]) {
    localStorage.setItem(this.key, JSON.stringify(items));
    this._items.next(items);
  }

  add(product: Product, qty = 1) {
    const items = this.load();
    const idx = items.findIndex(i => i.product.id === product.id);
    if (idx > -1) items[idx].quantity += qty;
    else items.push({ product, quantity: qty });
    this.save(items);
  }

  updateQuantity(productId: string, qty: number) {
    const items = this.load();
    const idx = items.findIndex(i => i.product.id === productId);
    if (idx > -1) {
      items[idx].quantity = qty;
      if (items[idx].quantity <= 0) items.splice(idx, 1);
      this.save(items);
    }
  }

  remove(productId: string) {
    const items = this.load().filter(i => i.product.id !== productId);
    this.save(items);
  }

  clear() {
    this.save([]);
  }
}
