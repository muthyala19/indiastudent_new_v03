import { Component, OnInit } from '@angular/core';
import { NavigationEnd, Router } from '@angular/router';
import { filter } from 'rxjs';

@Component({
  selector: 'app-root',
  templateUrl: './app.component.html',
  styleUrls: ['./app.component.css']
})
export class AppComponent implements OnInit {
   constructor(
    private router: Router
    ) {}
  showHedFoot = true;
  showFooter = true;
  ngOnInit(): void {
      // const currentUrl = this.router.url;
       const fullUrl = window.location.href;
       
      
      if (fullUrl.includes('admin')  || fullUrl.includes('signup')) {
          console.log('URL contains admin');
          // 👉 put your condition here
          this.showHedFoot = false;
        } else {
          console.log('URL does not contain admin');
          this.showHedFoot = true;
        }
         if (fullUrl.includes('dashboard')) {
          this.showFooter = false;
        }else{
          this.showFooter = true;
        }
        this.router.events
      .pipe(filter(event => event instanceof NavigationEnd))
      .subscribe((event: any) => {
        this.change();
        });
      
  }
 change(): void {
    // if (changes) {
       const fullUrl = window.location.href;
       
      
      // if (fullUrl.includes('admin') || fullUrl.includes('code') || fullUrl.includes('registration') || fullUrl.includes('signup')) {
      if (fullUrl.includes('admin') || fullUrl.includes('register') || fullUrl.includes('registration') || fullUrl.includes('signup')) {
          console.log('URL contains admin');
          // 👉 put your condition here
          this.showHedFoot = false;
        } else {
          console.log('URL does not contain admin');
          this.showHedFoot = true;
        }
         if (fullUrl.includes('dashboard')) {
          this.showFooter = false;
        }else{
          this.showFooter = true;
        }
    // }

  }
  title = 'india-stud';
}
