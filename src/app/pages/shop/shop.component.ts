// src/app/pages/shop/shop.component.ts
import { Component, OnInit } from '@angular/core';
import { Product } from '../../models';
import { ProductService } from '../../core/product.service';

@Component({
  selector: 'app-shop',
  templateUrl: './shop.component.html'
})
export class ShopComponent implements OnInit {
  products: Product[] = [];
  filtered: Product[] = [];
  categories: string[] = [];

  constructor(private ps: ProductService) {}

  ngOnInit(){
    this.ps.getAll().subscribe(list => {
      this.products = list;
      this.filtered = list;
      this.categories = Array.from(new Set(list.map(p => p.category)));
    });
  }

  filterBy(cat: string){
    if(!cat) this.filtered = this.products;
    else this.filtered = this.products.filter(p => p.category === cat);
  }
}
