import { HttpClient } from '@angular/common/http';
import { Component, OnInit, TemplateRef, ViewChild } from '@angular/core';
import { FormBuilder, FormGroup, Validators } from '@angular/forms';
declare var bootstrap: any;
import { ConfigService } from '../../../config.service';
import { ActivatedRoute } from '@angular/router';
import { MatDialog } from '@angular/material/dialog';
 declare var Razorpay: any;   // declare Razorpay global since we are not using npm


@Component({
  selector: 'app-franchise-reg',
  // stan/dalone: true,
  // imports: [],
  templateUrl: './franchise-reg.component.html',
  styleUrl: './franchise-reg.component.css'
})
export class FranchiseRegComponent implements OnInit {
  showForm = false;
    registrationForm: FormGroup;
    userType: any;
    
    
    @ViewChild('paymentDialog') paymentDialog!: TemplateRef<any>;
    @ViewChild('successDialog') successDialog!: TemplateRef<any>;
    
  constructor(
        private fb: FormBuilder,
    private http: HttpClient,
    private config: ConfigService,
    private route: ActivatedRoute,
    private dialog: MatDialog
    
  ) { 
    this.registrationForm = this.fb.group({
        username: ['', [Validators.required]],
        phone: ['', [
          Validators.required,
          Validators.minLength(10),
          Validators.maxLength(10),
          Validators.pattern('^[0-9]{10}$')
        ]],
        email: ['', [
          Validators.required,
          Validators.pattern("^[a-zA-Z0-9._%+-]+@[a-zA-Z0-9.-]+\\.[a-zA-Z]{2,}$")
        ]],
        password: ['', [
          Validators.required,
          Validators.minLength(6)
        ]],
        city: ['', [Validators.required]],
        district: ['', [Validators.required]],
        state: ['', [Validators.required]],
        acceptTerms: [false, [Validators.requiredTrue]]
      });

  }
  ngOnInit(): void {
    this.route.paramMap.subscribe(params => {
      this.userType = params.get('type') || 'franchise';
      // this.params = params.get('packageType');
    });
  }
  submitForm(event:any) {
    // Redirect to PHP email sender
    // window.location.href = "/assets/php/sendMail.php";
     event.preventDefault();

    if (this.registrationForm.invalid) {
      this.registrationForm.markAllAsTouched();
      return;
    }
    

    const formData = this.registrationForm.value;
          this.showSuccessPopup();

    this.http.post(`${this.config.apiUrl}/send-mail.php`, formData)
      .subscribe({
        next: (res: any) => {
          // this.showSuccessPopup();
          this.registrationForm.reset();
        },
        error: (err) => {
          alert("Something went wrong. Please try again.");
        }
      });
  }
  public showPopup: boolean = false;
  public  showPopupSuccess: boolean = false;
  showSuccessPopup() {
    // let popup = new bootstrap.Modal(document.getElementById('successModal'));
    // popup.show();
    this.showPopup =  true;
     this.dialog.open(this.paymentDialog, {
        width: '100vw',
        maxWidth: '100vw',
        height: '100vh',
      disableClose: true
    });
  }
  closePaymentModal() {
    this.dialog.closeAll();
  }
  thanksPopup() {
    // close payment dialog
    this.dialog.closeAll();

    // open success dialog
    setTimeout(() => {
      this.dialog.open(this.successDialog, {
         width: '90vw',
        maxWidth: '90vw',
        height: '90vh',
        panelClass: 'success-full-dialog'
      });
    }, 200);
  }
  closeSuccessModal() {
    this.showPopupSuccess = false;
    document.body.classList.remove('modal-open');
  }
  showPassword: boolean = false;

  togglePassword() {
    this.showPassword = !this.showPassword;
  }


  payNow(event:any) {
    console.log("Payment initiated", event);
    // this.showPaymentScreen = false;
    // handlePaymentSuccess(response, {
    //           // name: name,
    //           // email: email,
    //           // contact: contact,
    //           // amount: amount / 100 // Convert back to rupees
    //       });
          // this.thanksPopup();
          // return;

    const _this = this;
    const options: any = {
      // key: `${this.config.live1Pay}`, // LIVE replace with your Razorpay Key ID
      key: `${this.config.demoPay}`, // LIVE replace with your Razorpay Key ID
      amount: event+'00', // amount in paise => 50000 = ₹500
      // amount: 2199900, // amount in paise => 50000 = ₹500
      currency: "INR",
      name: "FamilyPack",
      description: "Course Payment",
      image: "https://www.indiastudent.com/assets/images/logo_1.PNG", // optional logo
      handler: function (response: any) {
        
          _this.thanksPopup();
        // console.log("Razorpay response: " + response);
        // console.log("Razorpay razorpay_payment_id: " + response.razorpay_payment_id);
        // console.log("Razorpay razorpay_order_id: " + response.razorpay_order_id);
        // console.log("Razorpay razorpay_signature: " + response.razorpay_signature);
        // _this.saveTransaction(response.razorpay_payment_id);
        // _this.res = response.razorpay_payment_id;
        // _this.completePayment(event);
        // _this.showPaymentScreen = false;
      

      },
      prefill: {
        name: _this.registrationForm.value.username,
        email: _this.registrationForm.value.email,
        contact: _this.registrationForm.value.phone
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
        // _this.showPaymentScreen = true;


    });
  }
  
}
