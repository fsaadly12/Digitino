import { Injectable } from '@angular/core';
import { Order } from '../models';

@Injectable({
  providedIn: 'root'
})
export class OrderService {
  private key = 'digitino_orders';

  private load(): Order[] {
    const s = localStorage.getItem(this.key);
    return s ? JSON.parse(s) : [];
  }

  getAll(): Order[] {
    return this.load();
  }

  save(order: Order) {
    const list = this.load();
    list.push(order);
    localStorage.setItem(this.key, JSON.stringify(list));
  }
}
