import { Component, OnInit } from '@angular/core';
import { ConfigService } from '../../../config.service';
import { NavigationEnd, Router } from '@angular/router';
import { AuthService } from '../../../auth.service';

@Component({
  selector: 'app-reffer',
  // standalone: true,
  // imports: [],
  templateUrl: './reffer.component.html',
  styleUrl: './reffer.component.css'
})
export class RefferComponent implements OnInit {
  constructor(public configService: ConfigService,
    private router: Router,
    private authService: AuthService
  ) {
    // this.configService.emailUrl;  // Example usage
  }
  ngOnInit(): void {
    //  this.router.events.subscribe((event:any) => {
      //       if (event instanceof NavigationEnd) {
        //         const url = event.url.toLowerCase();
        //         alert(url);
        //         if (url.includes('code')) {
          //           this.authService.setShowLoginBtn(true);
          //         } 
          //       }
          //     });
        const windowLocation:any = window.location.href.toLowerCase();
        if (windowLocation.includes('code')) {
          this.authService.setShowLoginBtn(true);
        } 
  }

}
