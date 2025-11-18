// src/app/app-routing.module.ts
import { NgModule } from '@angular/core';
import { RouterModule, Routes } from '@angular/router';
import { HomeComponent } from './pages/home/home.component';
import { ShopComponent } from './pages/shop/shop.component';
import { ProductDetailComponent } from './pages/product-detail/product-detail.component';
import { CartComponent } from './pages/cart/cart.component';
import { ProfileComponent } from './pages/profile/profile.component';
import { CheckoutComponent } from './pages/checkout/checkout.component';

const routes: Routes = [
  { path: '', component: HomeComponent },
  { path: 'boutique', component: ShopComponent },
  { path: 'produit/:id', component: ProductDetailComponent },
  { path: 'panier', component: CartComponent },
  { path: 'profil', component: ProfileComponent },
  { path: '**', redirectTo: '' },
  { path: '', component: HomeComponent },
  { path: 'boutique', component: ShopComponent },
  { path: 'produit/:id', component: ProductDetailComponent },
  { path: 'panier', component: CartComponent },
  { path: 'profil', component: ProfileComponent },
  { path: 'checkout', component: CheckoutComponent }, // <= ajouter
  { path: '**', redirectTo: '' }

];

@NgModule({
  imports: [RouterModule.forRoot(routes)],
  exports: [RouterModule]
})
export class AppRoutingModule { }
