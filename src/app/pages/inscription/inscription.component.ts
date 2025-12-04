import { Component } from '@angular/core';
import { Router } from '@angular/router';
import { AuthService } from '../../core/auth.service';

@Component({
  selector: 'app-inscription',
  templateUrl: './inscription.component.html',
  styleUrls: ['./inscription.component.css']
})
export class InscriptionComponent {
  name = '';
  email = '';
  password = '';
  message = '';

  constructor(private auth: AuthService, private router: Router) {}

  register() {
    if (!this.name || !this.email) {
      this.message = 'Veuillez saisir votre nom et email.';
      return;
    }

    this.auth.registerClient(this.name, this.email, this.password || undefined);
    this.message = 'Inscription réussie. Redirection...';

    setTimeout(() => {
      this.router.navigate(['/profil']);
    }, 1200);
  }
}
