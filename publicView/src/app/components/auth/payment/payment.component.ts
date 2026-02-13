import { Component, OnInit } from '@angular/core';
import { Router, NavigationExtras } from '@angular/router';
import { HttpClient, HttpHeaders } from '@angular/common/http';
import { HttpParams } from '@angular/common/http';
import { FormBuilder, FormGroup } from '@angular/forms';
import { environment } from '../../../../environments/environment';
// import { AuthService } from 'src/app/auth.service';
import { ConfigService } from '../../../config.service';
import { AuthService } from '../../../auth.service';
import { Location } from '@angular/common';

import { PaymentService } from '../../../razorpay-service.service';
 declare var Razorpay: any;   // declare Razorpay global since we are not using npm

@Component({
  selector: 'app-payment',
  templateUrl: './payment.component.html',
  styleUrls: ['./payment.component.css']
})
export class PaymentComponent implements OnInit {
  orderData: any;
  userDetails: any;
  showUserDetails: boolean = false;
  returnUrl: any =  '/dashboard';
  // trns_id:string = '';
  // upi_type:string = '';
  paymentForm!: FormGroup; // FormGroup type
  promo_code:string = '';


  constructor(private router: Router,
    private location: Location,
    private config: ConfigService,
    private paymentService: PaymentService,

    private http: HttpClient,private fb: FormBuilder, private authService:AuthService ) {
    const navigation = this.router.getCurrentNavigation();
    this.orderData = navigation?.extras.state?.['orderData'];
    this.userDetails = this.orderData?.userDetails;
    this.showUserDetails = !!this.userDetails;
    console.log('this.orderData',this.orderData);
     this.paymentForm = this.fb.group({
      trns_id: [''],
      upi_type: [''],
    });
  }
 goBack(): void {
    this.location.back();   // ✅ behaves like browser back
  }
  ngOnInit(): void {
   
    if (!this.orderData) {
      this.router.navigate(['/buy-package']);
    }
     // Load Razorpay script dynamically
    // this.loadRazorpayScript();
  }
  res:any;
completePayment(event: Event) {
  event.preventDefault();
  // if (!this.paymentForm.value.trns_id || !this.paymentForm.value.upi_type) {
  //   alert('enter trns id and type');
  //   return;
  // }
  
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
    .set('trns_id', this.paymentForm.value.trns_id)
    .set('upi_type', this.paymentForm.value.upi_type)
    .set('created_at', `${new Date()}`);

  // Make GET request with params
  this.http.get(apiUrl, { params }).subscribe({
    next: (res: any) => {
      console.log('API Response:', res);
      // this.res = res;
      // localStorage.setItem('currentUser', JSON.stringify(res.user));
      this.promo_code = res.user.promo_code;
      // this.payNow();
      if (res.success) {
          //  localStorage.setItem('currentUser', JSON.stringify(res.user));
          this.promo_code = res.user.promo_code;
          // this.completePayment(event);
          // this.authService.createUser(this.res);
          this.authService.createUser(res);
          this.saveTransaction(this.res);
         this.router.navigate([this.returnUrl+'/'+this.promo_code]);

        //  this.authService.createUser(res);
        // alert(`Payment of ${this.orderData.finalPrice} INR completed!`);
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
  payNow(event:any) {
    this.showPaymentScreen = false;
    // handlePaymentSuccess(response, {
    //           // name: name,
    //           // email: email,
    //           // contact: contact,
    //           // amount: amount / 100 // Convert back to rupees
    //       });
    const _this = this;
    const options: any = {
      // key: `${this.config.live1Pay}`, // LIVE replace with your Razorpay Key ID
      key: `${this.config.demoPay}`, // LIVE replace with your Razorpay Key ID
      amount: 299, // amount in paise => 50000 = ₹500
      // amount: 2199900, // amount in paise => 50000 = ₹500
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
        _this.res = response.razorpay_payment_id;
        _this.completePayment(event);
        _this.showPaymentScreen = false;
      

      },
      prefill: {
        name: _this.userDetails.username,
        email: _this.userDetails.email,
        contact: _this.userDetails.phone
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
        _this.showPaymentScreen = true;


    });
  }
saveTransaction(razorpay_payment_id:any){
  let params = new HttpParams()
    .set('transaction_id', razorpay_payment_id)
    .set('status', 'success')
    .set('user_name', this.userDetails.username)
    .set('user_id', this.userDetails.username)
    .set('date', `${new Date()}`);
  
  // Make GET request with params
  this.http.get(`${this.config.apiUrl}/save_transactions.php`, { params }).subscribe({
    next: (res: any) => {
     
      if (res.success) {
        
      } else {
        
      }
    },
    error: (err) => {
      console.error('API Error:', err);
     
    }
  });
}

test($event:any){
    const key_id = "rzp_test_RCfNoJiXAOTUgF";
    const key_secret = "BpTk53vcb4XqznCgCH1TgCn3";
    const authHeader = 'Basic ' + btoa(key_id + ':' + key_secret);

    const headers = new HttpHeaders({
      'Content-Type': 'application/json',
      'Authorization': authHeader
    });

    const body = {
      amount: 29900,  // in paise
      currency: 'INR',
      receipt: 'receipt#1'
    };

    this.http.post('https://api.razorpay.com/v1/orders', body, { headers })
      .subscribe({
        next: (data: any) => {
          console.log('Order Created:', data);
        },
        error: (err) => {
          console.error('Error creating order:', err);
        }
      });
  }


}