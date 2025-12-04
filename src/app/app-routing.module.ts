import { NgModule } from '@angular/core';
import { RouterModule, Routes } from '@angular/router';
import { HomeComponent } from './pages/home/home.component';
import { ShopComponent } from './pages/shop/shop.component';
import { ProductDetailComponent } from './pages/product-detail/product-detail.component';
import { CartComponent } from './pages/cart/cart.component';
import { ProfileComponent } from './pages/profile/profile.component';
import { CheckoutComponent } from './pages/checkout/checkout.component';
import { InscriptionComponent } from './pages/inscription/inscription.component';
import { AdminComponent } from './pages/admin/admin.component';
import { ContactComponent } from './pages/contact/contact.component';
import { AproposComponent } from './pages/apropos/apropos.component';

const routes: Routes = [
  { path: '', component: HomeComponent },
  { path: 'boutique', component: ShopComponent },
  { path: 'produit/:id', component: ProductDetailComponent },
  { path: 'panier', component: CartComponent },
  { path: 'checkout', component: CheckoutComponent },
  { path: 'profil', component: ProfileComponent },
  { path: 'inscription', component: InscriptionComponent },
  { path: 'admin', component: AdminComponent },
  { path: 'contact', component: ContactComponent },
  { path: 'apropos', component: AproposComponent },
  { path: '**', redirectTo: '' }
];

@NgModule({
  imports: [RouterModule.forRoot(routes)],
  exports: [RouterModule]
})
export class AppRoutingModule { }
