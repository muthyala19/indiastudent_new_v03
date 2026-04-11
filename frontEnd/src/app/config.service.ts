import { Injectable } from '@angular/core';

@Injectable({
  providedIn: 'root'
})
export class ConfigService {
  // readonly apiUrl = 'http://localhost/api/auth';
  // readonly emailUrl = 'http://localhost:4200';

  // readonly apiUrl = 'http://localhost/indiastudent_new_v02/backEnd/auth';
  // readonly emailUrl = 'http://localhost:4200';

  // readonly apiUrl = 'http://indiastudent.com/api/auth';
  // readonly emailUrl = 'http://indiastudent.com';

  readonly apiUrl = 'http://studentindia.com/api/auth';
  readonly emailUrl = 'http://studentindia.com';
  
  // readonly apiUrl = 'http://test.indiastudent.com/api/auth';
  // readonly emailUrl = 'http://test.indiastudent.com';


  // readonly apiUrl = '/api/auth';
  // static apiUrl: 'http://localhost/api/auth';
  // static apiUrl: 'http://test.indiastudent.com/api/auth';


  // readonly demoPay = "rzp_test_RZGI7sqpDGaeql";//"rzp_test_RCfNoJiXAOTUgF"; // DEMO replace with your Razorpay Key ID
  readonly demoPay = "rzp_live_RFteO5ST1SeiTS";//"rzp_test_RCfNoJiXAOTUgF"; // DEMO replace with your Razorpay Key ID
  readonly livePay = "rzp_live_RFteO5ST1SeiTS"; // LIVE replace with your Razorpay Key ID
  readonly live1Pay = "rzp_live_RFteO5ST1SeiTS"; // LIVE replace with your Razorpay Key ID
  

  constructor() { }
}
