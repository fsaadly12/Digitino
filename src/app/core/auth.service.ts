import { Injectable } from '@angular/core';

@Injectable({
  providedIn: 'root'
})
export class AuthService {
  private key = 'digitino_user';

  login(name: string, email: string) {
    const user = { name, email };
    localStorage.setItem(this.key, JSON.stringify(user));
  }

  logout() {
    localStorage.removeItem(this.key);
  }

  getUser() {
    const s = localStorage.getItem(this.key);
    return s ? JSON.parse(s) : null;
  }
}
