import { Injectable } from '@angular/core';
import { HttpClient } from '@angular/common/http';
import { Product } from '../models';
import { Observable, of } from 'rxjs';
import { map } from 'rxjs/operators';

@Injectable({
  providedIn: 'root'
})
export class ProductService {
  private url = 'assets/products.json';
  private extraKey = 'digitino_products';

  constructor(private http: HttpClient) {}

  private loadExtra(): Product[] {
    const s = localStorage.getItem(this.extraKey);
    return s ? JSON.parse(s) : [];
  }

  private saveExtra(list: Product[]) {
    localStorage.setItem(this.extraKey, JSON.stringify(list));
  }

  getAll(): Observable<Product[]> {
    return this.http.get<Product[]>(this.url).pipe(
      map(base => {
        const extra = this.loadExtra();
        const all = [...base];

        // extra produits = overrides + nouveaux
        extra.forEach(p => {
          const idx = all.findIndex(b => b.id === p.id);
          if (idx > -1) {
            all[idx] = p; // override produit de base
          } else {
            all.push(p);  // nouveau produit
          }
        });

        return all;
      })
    );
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

  addOrUpdateProduct(p: Product): Observable<Product> {
    const extra = this.loadExtra();
    const idx = extra.findIndex(e => e.id === p.id);
    if (idx > -1) extra[idx] = p;
    else extra.push(p);
    this.saveExtra(extra);
    return of(p);
  }

  deleteProduct(id: string): Observable<void> {
    const extra = this.loadExtra().filter(p => p.id !== id);
    this.saveExtra(extra);
    return of(undefined);
  }
}
