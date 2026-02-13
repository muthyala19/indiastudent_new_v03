import { Component } from '@angular/core';
import { ConfigService } from '../../config.service';
 declare var Razorpay: any;   // declare Razorpay global since we are not using npm

@Component({
  selector: 'app-live-classes',
  templateUrl: './live-classes.component.html',
  styleUrl: './live-classes.component.css'
})
export class LiveClassesComponent {
  constructor(
    private config: ConfigService,){
    }
  name:any;
  email:any;
  contact:any;
  pay($event:any){
    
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
      },
      prefill: {
        name: _this.name,
        email: _this.email,
        contact: _this.contact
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
}
