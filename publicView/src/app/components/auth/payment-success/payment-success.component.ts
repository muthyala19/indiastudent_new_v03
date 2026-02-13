import { Component, OnInit } from '@angular/core';
import { ActivatedRoute, Router } from '@angular/router';

@Component({
  selector: 'app-payment-success',
  templateUrl: './payment-success.component.html',
  styleUrls: ['./payment-success.component.css']
})
export class PaymentSuccessComponent implements OnInit {
  transactionData: any = {};

  constructor(private route: ActivatedRoute, private router: Router) {}

  ngOnInit(): void {
    this.route.queryParams.subscribe(params => {
      this.transactionData = {
        amount: params['amount'],
        transactionId: params['transactionId'],
        paymentMethod: params['paymentMethod'],
        timestamp: new Date().toLocaleString()
      };
    });

    // Auto redirect to dashboard after 5 seconds
    setTimeout(() => {
      this.goToDashboard();
    }, 5000);
  }

  goToDashboard(): void {
    this.router.navigate(['/dashboard']);
  }
}