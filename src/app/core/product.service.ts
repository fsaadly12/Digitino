import { Injectable } from '@angular/core';
import { HttpClient } from '@angular/common/http';
import { Product } from '../models';
import { Observable } from 'rxjs';
import { map } from 'rxjs/operators';

@Injectable({
  providedIn: 'root'
})
export class ProductService {
  private url = 'assets/products.json';
  constructor(private http: HttpClient) {}

  getAll(): Observable<Product[]> {
    return this.http.get<Product[]>(this.url);
  }

  getById(id: string): Observable<Product | undefined> {
    return this.getAll().pipe(map(list => list.find(p => p.id === id)));
  }

  getRecommendations(product: Product): Observable<Product[]> {
    return this.getAll().pipe(
      map(list => list.filter(p =>
        p.id !== product.id && p.tags.some(t => product.tags.includes(t))
      ))
    );
  }
}
