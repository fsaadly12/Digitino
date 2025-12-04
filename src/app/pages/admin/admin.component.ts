import { Component, OnInit } from '@angular/core';
import { Product, Order } from '../../models';
import { ProductService } from '../../core/product.service';
import { AuthService, User } from '../../core/auth.service';
import { Router } from '@angular/router';
import { OrderService } from '../../core/order.service';

@Component({
  selector: 'app-admin',
  templateUrl: './admin.component.html',
  styleUrls: ['./admin.component.css']
})
export class AdminComponent implements OnInit {
  products: Product[] = [];
  orders: Order[] = [];
  clients: User[] = [];

  // form produit
  title = '';
  description = '';
  price: number | null = null;
  category = '';
  tags = '';
  stock: number | null = null;
  imageUrl = '';

  editingId: string | null = null;
  message = '';

  constructor(
    private ps: ProductService,
    private auth: AuthService,
    private router: Router,
    private orderService: OrderService
  ) {}

  ngOnInit() {
    if (!this.auth.isAdmin()) {
      this.router.navigate(['/profil']);
      return;
    }
    this.refresh();
  }

  refresh() {
    this.ps.getAll().subscribe(list => this.products = list);
    this.orders = this.orderService.getAll();
    this.clients = this.auth.getAllClients();
  }

  startEdit(p: Product) {
    this.editingId = p.id;
    this.title = p.title;
    this.description = p.description;
    this.price = p.price;
    this.category = p.category;
    this.tags = p.tags.join(', ');
    this.stock = p.stock;
    this.imageUrl = p.image || '';
  }

  addOrUpdateProduct() {
    if (!this.title || this.price == null || !this.category) {
      this.message = 'Titre, prix et catégorie sont obligatoires.';
      return;
    }

    const base: Product = {
      id: this.editingId ?? ('extra-' + Date.now()),
      title: this.title,
      description: this.description || '',
      price: this.price,
      category: this.category,
      tags: this.tags ? this.tags.split(',').map(t => t.trim()) : [],
      stock: this.stock ?? 0,
      image: this.imageUrl || 'assets/img/default.png'
    };

    this.ps.addOrUpdateProduct(base).subscribe(() => {
      this.afterSave();
    });
  }

  afterSave() {
    this.message = 'Produit enregistré.';
    this.title = '';
    this.description = '';
    this.price = null;
    this.category = '';
    this.tags = '';
    this.stock = null;
    this.imageUrl = '';
    this.editingId = null;
    this.refresh();
  }

  deleteProduct(p: Product) {
    if (!p.id.startsWith('extra-')) {
      alert('Ce produit est de base. Vous pouvez le modifier, mais pas le supprimer.');
      return;
    }
    this.ps.deleteProduct(p.id).subscribe(() => {
      this.refresh();
    });
  }

  updateOrderStatus(order: Order, status: 'pending' | 'confirmed' | 'cancelled') {
    this.orderService.updateStatus(order.id, status);
    this.refresh();
  }
}
