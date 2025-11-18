// src/app/pages/product-detail/product-detail.component.ts
import { Component, OnInit } from '@angular/core';
import { ActivatedRoute } from '@angular/router';
import { Product } from '../../models';
import { ProductService } from '../../core/product.service';
import { CartService } from '../../core/cart.service';

@Component({
  selector: 'app-product-detail',
  templateUrl: './product-detail.component.html'
})
export class ProductDetailComponent implements OnInit {
  product?: Product;
  recommendations: Product[] = [];

  constructor(
    private route: ActivatedRoute,
    private ps: ProductService,
    private cart: CartService
  ){}

  ngOnInit(){
    const id = this.route.snapshot.paramMap.get('id') || '';
    this.ps.getById(id).subscribe(p => {
      if(p){
        this.product = p;
        this.ps.getRecommendations(p).subscribe(r => this.recommendations = r);
      }
    });
  }

  addToCart(){
    if(this.product) this.cart.add(this.product,1);
  }
}
