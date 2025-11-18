// src/app/pages/home/home.component.ts
import { Component, OnInit } from '@angular/core';
import { Product } from '../../models';
import { ProductService } from '../../core/product.service';

@Component({
  selector: 'app-home',
  templateUrl: './home.component.html'
})
export class HomeComponent implements OnInit {
  products: Product[] = [];
  constructor(private ps: ProductService) {}
  ngOnInit(){
    this.ps.getAll().subscribe(list => this.products = list.slice(0,4));
  }
}
