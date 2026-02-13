import { HttpClient, HttpParams } from '@angular/common/http';
import { Component, OnInit } from '@angular/core';
import { ActivatedRoute, Router } from '@angular/router';
// import { AuthService } from 'src/app/auth.service';
import { environment } from '../../../../environments/environment';
import { AuthService } from '../../../auth.service';
import { AbstractControl, FormBuilder, FormGroup, Validators } from '@angular/forms';
import { ConfigService } from '../../../config.service';
declare var Razorpay: any;   // declare Razorpay global since we are not using npm

@Component({
  selector: 'app-dashboard',
  templateUrl: './dashboard.component.html',
  styleUrls: ['./dashboard.component.css']
})

export class DashboardComponent implements OnInit {
  promoCode: string = '';
  userName: string = '';
  selectedTab: string = 'table0'; 

  bankForm: FormGroup;
  showPopup = false;

  coursePriceList = [
    {
      orginalPrice:'29,999',
      discount:'8,000',
      total:'21,999'
    },
    {
      orginalPrice:'13,999',
      discount:'4,000',
      total:'9,999'
    }
  ]
  
  
  courses = [
    {
      id: 1,
      title: 'Angular Fundamentals',
      description: 'Learn the core concepts of Angular',
      duration: '4 hours',
      playUrl: '#'
    },
    {
      id: 2,
      title: 'PHP Backend Development',
      description: 'Build secure PHP APIs',
      duration: '6 hours',
      playUrl: '#'
    },
    // Add more courses as needed
  ];
  isActive: boolean = false;
  referral_count: any = 0;
  refData = [];
  constructor(
    private route: ActivatedRoute,
    private authService: AuthService,
    private http: HttpClient,
    private fb: FormBuilder,
    private config: ConfigService,
    private router: Router,
  ) { 
    this.bankForm = this.fb.group({
      accountHolder: ['', Validators.required],
      accountNumber: ['', Validators.required],
      // accountNumber: ['', [Validators.required, Validators.pattern(/^[0-9]{9,18}$/)]],
      reAccountNumber: ['', Validators.required],
      // ifscCode: ['', [Validators.required, Validators.pattern(/^[A-Z]{4}0[A-Z0-9]{6}$/)]],
      ifscCode: ['', Validators.required],
      bankName: ['', Validators.required]
    }, { validators: this.accountMatchValidator });
  }
 // ✅ Custom Validator
  accountMatchValidator(group: AbstractControl) {
    const account = group.get('accountNumber')?.value;
    const reAccount = group.get('reAccountNumber')?.value;
    return account && reAccount && account !== reAccount ? { accountMismatch: true } : null;
  }

  userType = 'NUT';
  refCode = '';
  isRefCode:boolean = false;
  ngOnInit(): void {
    this.promoCode = this.route.snapshot.paramMap.get('promoCode') || '';
    if (this.promoCode.startsWith('NUT')) {
      this.userType = 'NUT';
    }else{
      this.userType = '';
    }

    if (this.promoCode.startsWith('OC')) {
      this.userType = 'OC';
    }
    // alert(this.promoCode);

    const currentUser:any = this.authService.currentUser;
    this.userName = currentUser?.username || 'Guest';
    setTimeout(()=>{
      let storedData:any = localStorage.getItem('currentUser');
      let jsonData = JSON.parse(storedData);
      if(jsonData.user){
        this.userName = jsonData.user?.username;
        this.refCode = jsonData.user?.refer_code ? jsonData.user?.refer_code: jsonData.user?.referred_by;
        this.isActive = jsonData.user?.active==1?true:false;
        if(this.refCode){
          this.isRefCode = true;
        }
        // alert(this.isRefCode)
      }else{
        this.userName = jsonData.username;
        this.isActive = jsonData?.active==1?true:false;
      }

      this.applyPromoCode({target:{value:this.refCode}});
      
      console.log('----',jsonData);
      console.log('--currentUser--',currentUser);
    },100)
      this.getCount();
      this.getCountAllMyReferals();
  }
  openPopup() {
    this.showPopup = true;
  }

  closePopup() {
    this.showPopup = false;
  }
 selectedOption:any = 'courseRefer';;
  pay(amount:any, commission:any, promoNotRequired?:any){

    if(!this.refCode && !promoNotRequired){
      alert('Plese Enter Promo Code');
      return;
    }
    if(this.promoCodeError=='Error validating promo code'){
        alert('Plese Enter Valid Promo Code');
      return;
    }

    // this.saveTransaction('razorpay_payment_id:any', amount, commission);
    // alert(this.selectedOption);
    
    const lData:any = localStorage.getItem('currentUser');
    var currentUser:any =  JSON.parse(lData);
    const _this = this;
    const options: any = {
      // key: `${this.config.live1Pay}`, // LIVE replace with your Razorpay Key ID
      key: `${this.config.demoPay}`, // LIVE replace with your Razorpay Key ID
      // amount: 299, // amount in paise => 50000 = ₹500
      amount: amount+'00', //2199900, // amount in paise => 50000 = ₹500
      currency: "INR",
      name: "FamilyPack",
      description: "Course Payment",
      image: "https://www.indiastudent.com/assets/images/logo_1.PNG", // optional logo
      handler: function (response: any) {
        console.log("Razorpay response: " + response);
        console.log("Razorpay razorpay_payment_id: " + response.razorpay_payment_id);
        console.log("Razorpay razorpay_order_id: " + response.razorpay_order_id);
        console.log("Razorpay razorpay_signature: " + response.razorpay_signature);
        // _this.saveTransaction(response.razorpay_payment_id);
        // _this.res = response.razorpay_payment_id;
        // _this.completePayment(event);
      _this.saveTransaction(response.razorpay_payment_id, amount, commission);

      

      },
      prefill: {
        name: currentUser.user.username,
        email: currentUser.user.email,
        contact: currentUser.user.phone
      },
      notes: {
        address: "Razorpay Corporate Office"
      },
      theme: {
        color: "#3399cc"
      }
    };

    const rzp1 = new Razorpay(options);
    rzp1.open();
    rzp1.on('payment.failed', function(response:any) {
      alert('fail');
        console.log("Razorpay response: " + response);

    });


  }
   saveTransaction(razorpay_payment_id:any, amount:any, commission:any){
    const lData:any = localStorage.getItem('currentUser');
    var currentUser:any =  JSON.parse(lData);
    let params = new HttpParams()
      .set('transaction_id', razorpay_payment_id)
      .set('status', 'success')
      .set('user_name', currentUser.user.username)
      .set('user_type', this.selectedOption =='courseNoRefer' ? 'OC':'')
      .set('user_id', currentUser.user.id) 
      .set('referred_by', currentUser.user.refer_code?currentUser.user.refer_code:'ABCD1234') 
      .set('commission', commission) 
      .set('amount', amount) 
      .set('date', `${new Date()}`);
    
    // Make GET request with params
    this.http.get(`${this.config.apiUrl}/save_transactions.php`, { params }).subscribe({
      next: (res: any) => {
       
        if (res.success) {
          
          this.router.navigate(['/dashboard', res.user.promo_core]).then(() => {
            window.location.reload(); // only if you want a full refresh
          });
        } else {
          
        }
      },
      error: (err) => {
        console.error('API Error:', err);
       
      }
    });
  }

  hasAccountDetails = false;
  myAccountDetails:any = '';
   submitBankDetails() {
    this.hasAccountDetails = false;
    if (this.bankForm.valid) {
      let reAccountNumber;
      const payload = {
        // userId: '1',
        ...this.bankForm.value
      };
      delete payload['reAccountNumber'];

      let params = new HttpParams();
  
        // Add all form values to params (except reAccountNumber)
        Object.keys(payload).forEach(key => {
            params = params.append(key, this.bankForm.value[key]);
        });
         params = params.append('userId', '1');
      // console.log('payload------------------', params);
      this.http.get(`${this.config.apiUrl}/saveAccountDetails.php`,  {params} ).subscribe({
          next: (res: any) => {
             if (res.success) {
              alert('Bank details submitted successfully!');
              this.closePopup();
              this.bankForm.reset();
             } else {
    this.hasAccountDetails = true;

              console.log(JSON.parse(res.account));
              this.myAccountDetails = JSON.parse(res.account);
              alert('Bank details already exists.');
            }
          },
        error: (err) => {
          console.error('API Error:', err);
          alert('Bank details already exists');
        }
      });
      // this.http.post(`${this.config.apiUrl}/saveAccountDetails.php`, payload).subscribe({
      //   next: (res) => {
      //     alert('Bank details submitted successfully!');
      //     this.closePopup();
      //     this.bankForm.reset();
      //   },
      //   error: (err) => {
      //     alert('Error submitting details');
      //     console.error(err);
      //   }
      // });
    } else {
      this.bankForm.markAllAsTouched();
    }
  }

  isCopied:boolean = false;
  copyPromoCode(event:any){
    event.preventDefault();
      
      // Copy to clipboard
      // navigator.clipboard.writeText(this.promoCode).then(() => {
      navigator.clipboard.writeText(`https://indiastudent.com/code/${this.promoCode}`).then(() => {
        this.isCopied = true;
        setTimeout(() => (this.isCopied = false), 2000); // Reset after 2 sec
      });
  }
  showTab(tab: string) {
    console.log('tab change', this.refData)
      this.selectedTab = tab;
    }
    
  getCount(){
     this.http.get<any>(`${this.config.apiUrl}/get_referral_count.php?promo_code=${this.promoCode}`)
    .subscribe({
      next: (response) => {
        if (response.success) {
          console.log('response----',response)
          console.log('response----',response.referral_count)
          this.referral_count = response.referral_count;
        } else {
          console.log('response----',response)
        }
      },
      error: (e) => {
       console.log('response----',e)
      }
    });
  }
    getCountAllMyReferals(){
     this.http.get<any>(`${this.config.apiUrl}/get_referral_data_by_user.php?referral_code=${this.promoCode}`)
    .subscribe({
      next: (response) => {
        if (response.success) {
          this.refData = response.data;
          console.log('response----',response)
        } else {
          console.log('response----',response)
        }
      },
      error: (e) => {
       console.log('response----',e)
      }
    });
  }

isLoading: boolean = false;
  promoCodeError: string = '';
  originalPrice: number = 29999;
  discount: number = 0;
  finalPrice: number = 29999;
  referrerName: string = '';
 generatePromoCode(input: HTMLInputElement) {
  this.refCode = 'ABCD1234';   // or your generated code
  setTimeout(() => input.focus(), 0);
  setTimeout(() => input.blur(), 10);
}

  isPromoCodeValid = false;
  applyPromoCode(event?: any) {
				const value = event?.target?.value;
				if (!this.refCode && !value) {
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
            this.isPromoCodeValid = true;
            
					  } else {
						this.promoCodeError = 'Invalid promo code';
						this.discount = 0;
            this.referrerName = '';
						this.finalPrice = this.originalPrice;
            this.isPromoCodeValid = false;
					  }
					  this.isLoading = false;
					},
					error: () => {
					  this.promoCodeError = 'Error validating promo code';
					  this.discount = 0;
            this.referrerName = '';
					  this.finalPrice = this.originalPrice;
					  this.isLoading = false;
            this.isPromoCodeValid = false;

					}
				  });
			  }
}