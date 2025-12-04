import { Component } from '@angular/core';
import { AuthService, User } from '../../core/auth.service';

@Component({
  selector: 'app-header',
  templateUrl: './header.component.html',
  styleUrls: ['./header.component.css']
})
export class HeaderComponent {
  constructor(private auth: AuthService) {}

  get user(): User | null {
    return this.auth.getCurrentUser(); // <--  
  }

  get isAdmin(): boolean {
    return this.auth.isAdmin();
  }
}
