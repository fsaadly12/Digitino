import { Injectable } from '@angular/core';

export interface User {
  name: string;
  email: string;
  password?: string;
  role: 'user' | 'admin';
}

@Injectable({
  providedIn: 'root'
})
export class AuthService {

  private CURRENT_KEY = 'digitino_current_user';
  private CLIENTS_KEY = 'digitino_clients';

  private ADMIN_EMAIL = 'admin@digitino.tn';
  private ADMIN_PASSWORD = 'admin123';

  getCurrentUser(): User | null {
    const s = localStorage.getItem(this.CURRENT_KEY);
    return s ? JSON.parse(s) : null;
  }

  private saveCurrentUser(user: User) {
    localStorage.setItem(this.CURRENT_KEY, JSON.stringify(user));
  }

  getAllClients(): User[] {
    const s = localStorage.getItem(this.CLIENTS_KEY);
    return s ? JSON.parse(s) : [];
  }

  private saveClients(list: User[]) {
    localStorage.setItem(this.CLIENTS_KEY, JSON.stringify(list));
  }

  registerClient(name: string, email: string, password?: string) {
    const clients = this.getAllClients();
    const idx = clients.findIndex(c => c.email === email);
    const user: User = { name, email, password, role: 'user' };

    if (idx > -1) clients[idx] = user;
    else clients.push(user);

    this.saveClients(clients);
    this.saveCurrentUser(user);
  }

   
  login(email: string, password?: string): boolean {
    // 1) admin 
    if (email === this.ADMIN_EMAIL && password === this.ADMIN_PASSWORD) {
      const admin: User = {
        name: 'Administrateur',
        email: this.ADMIN_EMAIL,
        role: 'admin',
        password: this.ADMIN_PASSWORD
      };
      this.saveCurrentUser(admin);
      return true;
    }


    const clients = this.getAllClients();
    const user = clients.find(
      c => c.email === email && (!c.password || c.password === password)
    );

    if (user) {
      this.saveCurrentUser(user);
      return true;
    }
    return false;
  }

  logout() {
    localStorage.removeItem(this.CURRENT_KEY);
  }

  isAdmin(): boolean {
    const u = this.getCurrentUser();
    return !!u && u.role === 'admin';
  }
}
