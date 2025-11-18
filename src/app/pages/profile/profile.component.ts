// src/app/pages/profile/profile.component.ts
import { Component, OnInit } from '@angular/core';
import { AuthService } from '../../core/auth.service';

@Component({
  selector: 'app-profile',
  templateUrl: './profile.component.html'
})
export class ProfileComponent implements OnInit {
  user: any = null;
  name = '';
  email = '';

  constructor(private auth: AuthService){}

  ngOnInit(){
    this.user = this.auth.getUser();
    if(this.user){ this.name = this.user.name; this.email = this.user.email; }
  }

  login(){
    if(this.name && this.email) {
      this.auth.login(this.name, this.email);
      this.user = this.auth.getUser();
    }
  }

  logout(){
    this.auth.logout();
    this.user = null;
    this.name = '';
    this.email = '';
  }
}
