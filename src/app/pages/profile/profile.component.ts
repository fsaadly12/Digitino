import { Component, OnInit } from '@angular/core';
import { AuthService, User } from '../../core/auth.service';
import { OrderService } from '../../core/order.service';
import { Order } from '../../models';

@Component({
  selector: 'app-profile',
  templateUrl: './profile.component.html',
  styleUrls: ['./profile.component.css']
})
export class ProfileComponent implements OnInit {

  user: User | null = null;
  orders: Order[] = [];

  // champs pour le login
  emailForLogin = '';
  passwordForLogin = '';
  loginMessage = '';

  constructor(
    private auth: AuthService,
    private orderService: OrderService
  ) {}

  ngOnInit(): void {
    this.user = this.auth.getCurrentUser();
    if (this.user) {
      this.loadOrders();
    }
  }

  loadOrders() {
    if (!this.user) return;
    const all = this.orderService.getAll();
    this.orders = all.filter(o => o.email === this.user!.email);
  }

  login() {
    if (this.auth.login(this.emailForLogin, this.passwordForLogin)) {
      this.user = this.auth.getCurrentUser();
      this.loginMessage = '';
      this.loadOrders();
    } else {
      this.loginMessage = 'Email ou mot de passe incorrect.';
    }
  }

  logout() {
    this.auth.logout();
    this.user = null;
    this.orders = [];
    this.emailForLogin = '';
    this.passwordForLogin = '';
    this.loginMessage = '';
  }
}
