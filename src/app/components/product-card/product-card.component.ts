import { Component, Input } from '@angular/core';
import { Product } from '../../models';
import { CartService } from '../../core/cart.service';

@Component({
  selector: 'app-product-card',
  templateUrl: './product-card.component.html',
  styleUrls: ['./product-card.component.css']
})
export class ProductCardComponent {
  @Input() product!: Product;
  added = false;

  constructor(private cart: CartService) {}

  add(){
    this.cart.add(this.product, 1);
    this.added = true;
    setTimeout(() => this.added = false, 1200);
  }
}
