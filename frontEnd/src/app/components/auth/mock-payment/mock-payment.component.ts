/**
import { Component, OnInit } from '@angular/core';
import { FormBuilder, FormGroup, Validators } from '@angular/forms';
import { ActivatedRoute, Router } from '@angular/router';
import { HttpClient, HttpParams } from '@angular/common/http';

@Component({
  selector: 'app-mock-payment',
  templateUrl: './mock-payment.component.html',
  styleUrls: ['./mock-payment.component.css']
})
export class MockPaymentComponent implements OnInit {
  paymentForm: FormGroup;
  amount: number = 0;
  loading: boolean = false;

  constructor(
    private fb: FormBuilder,
    private router: Router,
    private route: ActivatedRoute,
    private http: HttpClient
  ) {
    this.paymentForm = this.fb.group({
      cardNumber: ['', [Validators.required, Validators.pattern(/^\d{16}$/)]],
      cardHolder: ['', [Validators.required]],
      expiryDate: ['', [Validators.required, Validators.pattern(/^(0[1-9]|1[0-2])\/\d{2}$/)]],
      cvv: ['', [Validators.required, Validators.pattern(/^\d{3,4}$/)]],
      paymentMethod: ['credit', [Validators.required]]
    });
  }

  ngOnInit(): void {
    // Get amount from query parameters or state
    this.route.queryParams.subscribe(params => {
      this.amount = params['amount'] || 0;
    });
  }

  processPayment(): void {
    if (this.paymentForm.invalid) {
      alert('Please fill all required fields correctly.');
      return;
    }

    this.loading = true;
    
    // Simulate payment processing
    setTimeout(() => {
      this.loading = false;
      
      // Always succeed for mock payment
      this.router.navigate(['/payment-success'], {
        queryParams: {
          amount: this.amount,
          transactionId: this.generateTransactionId(),
          paymentMethod: this.paymentForm.value.paymentMethod
        }
      });
    }, 2000);
  }

  private generateTransactionId(): string {
    return 'TXN' + Date.now() + Math.random().toString(36).substr(2, 9).toUpperCase();
  }

  get cardNumber() { return this.paymentForm.get('cardNumber'); }
  get cardHolder() { return this.paymentForm.get('cardHolder'); }
  get expiryDate() { return this.paymentForm.get('expiryDate'); }
  get cvv() { return this.paymentForm.get('cvv'); }
}
**/
import { Component } from '@angular/core';

declare var Razorpay: any; // declare Razorpay global since we are not using npm

@Component({
  selector: 'app-mock-payment',
  templateUrl: './mock-payment.component.html',
  styleUrls: ['./mock-payment.component.css']
})
export class MockPaymentComponent {

  payNow() {
    // handlePaymentSuccess(response, {
    //           // name: name,
    //           // email: email,
    //           // contact: contact,
    //           // amount: amount / 100 // Convert back to rupees
    //       });
    const options: any = {
      key: "rzp_test_RCfNoJiXAOTUgF", // replace with your Razorpay Key ID
      amount: 50000, // amount in paise => 50000 = ₹500
      currency: "INR",
      name: "My Course",
      description: "Course Payment",
      image: "https://your-logo-url.com/logo.png", // optional logo
      handler: function (response: any) {
        console.log("Razorpay razorpay_payment_id: " + response.razorpay_payment_id);
        console.log("Razorpay razorpay_order_id: " + response.razorpay_order_id);
        console.log("Razorpay razorpay_signature: " + response.razorpay_signature);
        alert("Payment Successful. Payment ID: " + response.razorpay_payment_id);
        //  handlePaymentSuccess(response, {
        //       // name: name,
        //       // email: email,
        //       // contact: contact,
        //       // amount: amount / 100 // Convert back to rupees
        //   });
      },
      prefill: {
        name: "Naresh Muthyala",
        email: "naresh@example.com",
        contact: "9999999999"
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
  handlePaymentSuccess(response:any, userData:any) {
          // Show success message
          // $('#loader').hide();
          // showStatus('success', '');
          
          // // Prepare data to send to your API
          // const transactionData = {
          //     razorpay_payment_id: response.razorpay_payment_id,
          //     razorpay_order_id: response.razorpay_order_id,
          //     razorpay_signature: response.razorpay_signature,
          //     customer_name: userData.name,
          //     customer_email: userData.email,
          //     customer_contact: userData.contact,
          //     amount: userData.amount,
          //     currency: "INR",
          //     status: "completed",
          //     timestamp: new Date().toISOString()
          // };
          
          // // Display transaction details
          // $('#detail-id').text(transactionData.razorpay_payment_id);
          // $('#detail-amount').text('₹' + transactionData.amount);
          // $('#detail-status').text(transactionData.status);
          // $('#detail-api').text('Pending...');
          // $('#transaction-details').show();
          
          // Send data to your API
          // $.ajax({
          //     url: 'https://your-api-endpoint.com/save-transaction', // Replace with your API endpoint
          //     type: 'POST',
          //     contentType: 'application/json',
          //     data: JSON.stringify(transactionData),
          //     success: function(apiResponse) {
          //         $('#detail-api').text('Success');
          //         showStatus('success', 'Payment successful! Transaction details saved.');
          //     },
          //     error: function(xhr, status, error) {
          //         $('#detail-api').text('Failed: ' + error);
          //         showStatus('error', 'Payment succeeded but failed to save details. Please contact support.');
          //     }
          // });
  }

}
