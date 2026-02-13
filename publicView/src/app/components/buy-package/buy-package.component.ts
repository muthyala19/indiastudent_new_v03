import { Component, ElementRef, OnInit, ViewChild } from '@angular/core';
import { ActivatedRoute, Router } from '@angular/router';
import { HttpClient, HttpParams } from '@angular/common/http';
import { FormBuilder, FormGroup, Validators } from '@angular/forms';
import { environment } from '../../../environments/environment';
import { ConfigService } from '../../config.service';
import { AuthService } from '../../auth.service';
 declare var Razorpay: any;   // declare Razorpay global since we are not using npm

@Component({
  selector: 'app-buy-package',
  templateUrl: './buy-package.component.html',
  styleUrls: ['./buy-package.component.css']
})
export class BuyPackageComponent implements OnInit {
  packageType: string = 'Family Pack';
  promoCode: string = '';
  originalPrice: number = 29999;
  discount: number = 0;
  finalPrice: number = 29999;
  referrerName: string = '';
  isLoading: boolean = false;
  promoCodeError: string = '';
  showRegistrationForm: boolean = true;
  paymentProcessing: boolean = false;

  registrationForm: FormGroup;

  

  constructor(
    private route: ActivatedRoute,
    private http: HttpClient,
    private fb: FormBuilder,
    private router: Router,
    private config: ConfigService,
    private authService:AuthService
  ) {
    this.registrationForm = this.fb.group({
      username: ['',[ Validators.required]],
      phone: ['', [Validators.required,
        Validators.minLength(10),  // at least 10
      Validators.maxLength(10),  
        Validators.pattern('^[0-9]{10}$')]],
      email: ['', [Validators.required, Validators.pattern("^[a-zA-Z0-9._%+-]+@[a-zA-Z0-9.-]+\\.[a-zA-Z]{2,}$")]],
      password: ['', [Validators.required, Validators.minLength(6)]],
      acceptTerms: [false, [Validators.requiredTrue]]
    });
  }
  params:any;
  showSignBtn = false;

  ngOnInit(): void {
    this.authService.flag$.subscribe(value => {
      this.showSignBtn = value;   // auto updates when flag changes
    });
    this.route.paramMap.subscribe(params => {
      this.packageType = params.get('packageType') || 'Family Pack';
      // this.params = params.get('packageType');
    });

    this.route.queryParamMap.subscribe(params => {
      this.promoCode = params.get('promocode') || '';
      console.log('--00-0-0-', params);
      this.showRegistrationForm = true; // Always show form
      if (this.promoCode) {
        this.applyPromoCode();
      }
    });
    this.route.params.subscribe(params => {
      if (params['code']) {
         this.params = params['code'];
        this.promoCode = params['code'] || '';
        console.log('Promo code:', this.promoCode); // Should log "JANESM22"
        this.showRegistrationForm = true; // Always show form
        this.applyPromoCode();
      }
    });
    
   
  }
  ngAfterViewInit() {
    this.emailInput.nativeElement.addEventListener('blur', () => {
      this.checkEmailExists();
    });
    this.registrationForm.valueChanges.subscribe(values => {
      if(this.registrationForm.valid){
        this.paymentProcessing = true;
      }
  });

  }
  @ViewChild('emailInput') emailInput!: ElementRef;
  applyPromoCode(event?: any) {
    const value = event?.target?.value;
    console.log("Blurred value:", value);
    if (!this.promoCode && !value) {
      this.discount = 0;
      this.finalPrice = this.originalPrice;
      this.referrerName = '';
      return;
    }

    this.isLoading = true;
    this.promoCodeError = '';

    if (this.promoCode === '28432044435') {
      this.discount = 8000;
      this.finalPrice = this.originalPrice - this.discount;
      this.isLoading = false;
      return;
    }

    if(!this.promoCode){
      this.promoCode = value;
    }

    this.http.get<any>(`${this.config.apiUrl}/get_referrer.php?promo_code=${value || this.promoCode}`)
      .subscribe({
        next: (response) => {
          if (response.success) {
            this.referrerName = response.referrer.name;
            this.discount = 8000; // Or discount from API if available
            this.finalPrice = this.originalPrice - this.discount;
          } else {
            this.promoCodeError = 'Invalid promo code';
            this.discount = 0;
            this.finalPrice = this.originalPrice;
          }
          this.isLoading = false;
        },
        error: () => {
          this.promoCodeError = 'Error validating promo code';
          this.discount = 0;
          this.finalPrice = this.originalPrice;
          this.isLoading = false;
        }
      });
  }

  orderData: any;
  userDetails: any;
  private markFormGroupTouched(formGroup: FormGroup) {
    Object.values(formGroup.controls).forEach(control => {
      control.markAsTouched();

      if (control instanceof FormGroup) {
        this.markFormGroupTouched(control);
      }
    });
  }


  isEmailExist = false;
  checkEmailExists() {
    this.http.get<any>(`${this.config.apiUrl}/checkEmailExists.php?email=${this.registrationForm.value.email}`)
      .subscribe({
        next: (response) => {
          if (response.success) {
            console.log(response, '1');
            if (response.exists) {
              this.isEmailExist = true;
            } else {
              this.isEmailExist = false;
            }
          } else {
            console.log(response, '2');
          }
          this.isLoading = false;
        },
        error: (response) => {
          console.log(response, '3');
          this.isLoading = false;
        }
      });
  }


  promo_code:string = '';
  returnUrl: any =  '/dashboard';
  res:any;
  completeRegistration(event: Event) {
    event.preventDefault();
     const orderData = {
      packageType: this.packageType,
      originalPrice: this.originalPrice,
      discount: this.discount,
      finalPrice: this.finalPrice,
      promoCode: this.promoCode,
      referrerName: this.referrerName,
      userDetails: this.registrationForm.value
    };

    this.orderData = orderData; //navigation?.extras.state?.['orderData'];
    this.userDetails = this.orderData?.userDetails;
    
    if (!this.userDetails) {
      alert('User details not found.');
      return;
    }
    const apiUrl = `${this.config.apiUrl}/register.php`;
  
    // Build query parameters
    let params = new HttpParams()
      .set('username', this.userDetails.username)
      .set('phone', this.userDetails.phone)
      .set('email', this.userDetails.email)
      .set('password', this.userDetails.password)
      .set('refer_code', this.orderData.promoCode)
      .set('trns_id', '')
      .set('upi_type', '')
      .set('created_at', `${new Date()}`);
    this.http.get(apiUrl, { params }).subscribe({
      next: (res: any) => {
        this.promo_code = res.user.promo_code;
        if (res.success) {
            this.promo_code = res.user.promo_code;
            this.authService.createUser(res);
           this.router.navigate([this.returnUrl+'/'+this.promo_code]);
        } else {
          alert(res.message || 'Unable to register user.');
        }
      },
      error: (err) => {
        console.error('API Error:', err);
        alert('Email / User already exists');
      }
    });
  }

    showPaymentScreen = true;
  register(event:any) {
    this.showPaymentScreen = false;
    this.markFormGroupTouched(this.registrationForm);
    if (this.registrationForm.invalid) {
      this.markFormGroupTouched(this.registrationForm);
      return;
    }
    this.paymentProcessing = true;
    this.completeRegistration(event);
  }

  showPassword: boolean = false;

  togglePassword() {
    this.showPassword = !this.showPassword;
  }
  
}