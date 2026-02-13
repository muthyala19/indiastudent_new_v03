import { Component, HostListener, OnInit } from '@angular/core';
import { AuthService } from '../../auth.service';
import { NavigationEnd, Router } from '@angular/router';

@Component({
  selector: 'app-footer',
  templateUrl: './footer.component.html',
  styleUrls: ['./footer.component.css']
})
export class FooterComponent implements OnInit {
    showSignBtn = false;
    isDistributor: boolean = false;
  promoCode: any = 'ABCD1234';
  isLander: boolean = false;
   constructor(private authService: AuthService, private router: Router,) {}
   ngOnChanges() {
     this.authService.flag$.subscribe(value => {
      this.showSignBtn = value;   // auto updates when flag changes
    });
   }
   showFranchise = false;
  
  ngOnInit(): void {
      this.checkScreenWidth();
     if (window.location.pathname === '/m') {
        this.authService.setShowLoginBtn(true);
      } 
     if (window.location.pathname === '/franchise' || window.location.pathname === '/distributor') {
        this.authService.setShowLoginBtn(true);
        this.showFranchise = true;
      } 
     if (window.location.pathname === '/lander') {
        this.authService.setShowLoginBtn(true);
        this.isLander = true;
      } 

     this.authService.flag$.subscribe(value => {
      this.showSignBtn = value;   // auto updates when flag changes
    });

      this.router.events.subscribe(event => {
       const windowLocation:any = window.location.href;
        if (windowLocation.includes('code')) {
      //     this.authService.setShowLoginBtn(true);
      //     this.showFranchise = false;
      //   this.showDistributor = false;
      this.promoCode = windowLocation.split('code/')[1].split('/')[0];
        } 

    
      if (event instanceof NavigationEnd) {
        const url = event.url.toLowerCase();

        if ( windowLocation.includes('code') ||url.includes('lander') || url.includes('franchise') || url.includes('distributor')) {
          this.authService.setShowLoginBtn(true);
        } 
        if (url.includes('distributor')) {
          this.isDistributor = true;
        } 
      }
    });
  }
  showLoginForGeneralUser: boolean = false;
   checkScreenWidth() {
      this.showLoginForGeneralUser = window.innerWidth <= 768; // mobile & tablet
    }
    isScrolled = false;

    @HostListener('window:scroll', [])
    onWindowScroll() {
      this.isScrolled = true;
      const scrollTop =
        window.pageYOffset ||
        document.documentElement.scrollTop ||
        document.body.scrollTop || 0;

        
      // if scroll down
      // if (scrollTop > 100) {
      if (!document.documentElement.scrollTop) {
        this.isScrolled = true;
      } else {
        // scroll top
        this.isScrolled = false;
      }
      if (scrollTop > 100) {
      // if (!document.documentElement.scrollTop) {
        this.isScrolled = true;
      }
    }
  }

