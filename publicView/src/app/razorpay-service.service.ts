// RazorpayService 
import { Injectable } from '@angular/core';
import { HttpClient } from '@angular/common/http';

declare var Razorpay: any;

@Injectable({
  providedIn: 'root'
})
export class PaymentService {
  private apiUrl = 'http://your-backend-url/api'; // Replace with your backend URL

  constructor(private http: HttpClient) {}

  createOrder(orderData: any) {
    return this.http.post(`${this.apiUrl}/create-order.php`, orderData);
  }

  verifyPayment(paymentData: any) {
    return this.http.post(`${this.apiUrl}/verify-payment.php`, paymentData);
  }

  openRazorpayCheckout(options: any): Promise<any> {
    return new Promise((resolve, reject) => {
      const rzp = new Razorpay(options);
      rzp.open();
      
      rzp.on('payment.success', (response: any) => {
        resolve(response);
      });
      
      rzp.on('payment.error', (error: any) => {
        reject(error);
      });
    });
  }
}