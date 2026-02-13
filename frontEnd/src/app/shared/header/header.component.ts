import { Component, HostListener, OnInit, Renderer2 } from '@angular/core';
import { ActivatedRoute, Router } from '@angular/router';
import { AuthService } from '../../auth.service';
import { HttpClient } from '@angular/common/http';
import { ConfigService } from '../../config.service';
// import { AuthService } from 'src/app/auth.service';

@Component({
  selector: 'app-header',
  templateUrl: './header.component.html',
  styleUrls: ['./header.component.css']
})
export class HeaderComponent implements OnInit {
  userName: any;
  email: any;
  referred_by: any;
  isActive: boolean = false;
  showSignBtn = false;
  isLander: boolean = false;
  constructor(private renderer: Renderer2,
    private router: Router,
    private activatedRoute: ActivatedRoute,
    private authService: AuthService,
    private http: HttpClient,
    private config:  ConfigService
  ) {

  }
  _showUserDetails = false;
  showUserDetails() {
    this._showUserDetails = !this._showUserDetails;
     let storedData: any = localStorage.getItem('currentUser');
    let jsonData = JSON.parse(storedData);
    if (jsonData?.user) {
      this.userName = jsonData.user?.username;
      this.isActive = jsonData.user?.active == 1 ? true : false;
    } else {
      this.userName = jsonData?.username;
      this.isActive = jsonData?.active == 1 ? true : false;
    }
  }
  @HostListener('document:click', ['$event'])
  onDocumentClick(event: MouseEvent) {
    const target = event.target as HTMLElement;
     if (target.id === '_userDropdown' || target.id ==='_i') {
      console.log('Clicked on userDropdown (ignored)');
      return;
    }
    this._showUserDetails = false;
  }
   ngOnChanges() {
     this.authService.flag$.subscribe(value => {
      this.showSignBtn = value;   // auto updates when flag changes
    });
   }
   showFranchise = false;
   showDistributor = false;
   referralCodeUser: any = false
  ngOnInit(): void {
     const windowLocation:any = window.location.href;
    if (windowLocation.includes('code')) {
      this.referralCodeUser = true;
    }
    if (window.location.pathname === '/franchise') {
        this.authService.setShowLoginBtn(true);
        this.showFranchise = true;
      } 
    if (window.location.pathname === '/lander') {
        this.authService.setShowLoginBtn(true);
        this.isLander = true;
      } 
    if (window.location.pathname === '/distributor') {
        this.authService.setShowLoginBtn(true);
        this.showFranchise = true;
        this.showDistributor = true;
      } 
    if (window.location.pathname === '/m') {
        this.authService.setShowLoginBtn(true);
      } 
      

     this.authService.flag$.subscribe(value => {
      this.showSignBtn = value;   // auto updates when flag changes
    });
    this.isDashboardWithIdRoute();
    this.authService.currentUser.subscribe(res => {
      if (res != null) {
        this.isLogin = true;
      } else {
        this.isLogin = false;
      }
      let storedData: any = localStorage.getItem('currentUser');
      let jsonData = JSON.parse(storedData);
      if (jsonData && jsonData?.user) {
        this.userName = jsonData.user?.username;
        this.email = jsonData.user?.email;
        const ref = jsonData.user?.refer_code ? jsonData.user?.refer_code : jsonData.user?.referred_by; 
        this.applyPromoCode(ref);
        this.isActive = jsonData.user?.active == 1 ? true : false;
      } else if(jsonData) {
        this.userName = jsonData?.username;
        this.email = jsonData?.email;
        this.applyPromoCode(jsonData?.referred_by);
        this.isActive = jsonData?.active == 1 ? true : false;
      }
    })
    let storedData: any = localStorage.getItem('currentUser');
    let jsonData = JSON.parse(storedData);
    if (jsonData?.user) {
      this.userName = jsonData.user?.username;
      this.isActive = jsonData.user?.active == 1 ? true : false;
    } else {
      this.userName = jsonData?.username;
      this.isActive = jsonData?.active == 1 ? true : false;
    }

  }
  logout() {
    this.authService.logout();
    this.router.navigate(['/']);
  }
  openSideNav() {
    const sidenav = document.getElementById('mySidenav');
    if (sidenav) {
      this.renderer.setStyle(sidenav, 'width', '250px');
    }
  }

  closeSideNav() {
    const sidenav = document.getElementById('mySidenav');
    if (sidenav) {
      this.renderer.setStyle(sidenav, 'width', '0');
    }
  }
  isLogin: boolean = false;
  isDashboardWithIdRoute() {
    setTimeout(() => {
      // this.isLogin = /^\/dashboard\/\d+$/.test(this.router.url);
      this.isLogin = (this.router.url).includes('/dashboard/');
      console.log('this.router.url', this.router.url);
      // alert(this.isLogin);
    }, 100);
  }


  applyPromoCode(event: any) {
    const value = event;   
    this.http.get<any>(`${this.config.apiUrl}/get_referrer.php?promo_code=${value}`)
      .subscribe({
        next: (response:any) => {
          if (response.success) {
            console.log('referred_by',response);

              this.referred_by = response.referrer.name;
          } else {
            console.log('Invalid referred_by');

          }
        },
        error: () => {
          console.log('Error validating referred_by');
        }
      });
  }
  isOpen = false;
  open(initialEmail: string = '') {
    this.isOpen = true;
  }
  close(initialEmail: string = '') {
    this.isOpen = false;
  }
}
