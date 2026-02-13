// dashboard.component.ts
import { Component, OnInit } from '@angular/core';
import { AuthService } from 'src/app/auth.service';

@Component({
  selector: 'app-dashboard',
  templateUrl: './dashboard.component.html',
  // styleUrls: ['./dashboard.component.css']
})
export class DashboardComponent implements OnInit {
  currentUser: any;
  promoCodeLink: string | undefined;

  constructor(private authService: AuthService) { }

  ngOnInit() {
    this.currentUser = this.authService.currentUser;
    this.promoCodeLink = `${window.location.origin}/register?ref=${this.currentUser.promo_code}`;
  }

  logout() {
    this.authService.logout();
  }
}