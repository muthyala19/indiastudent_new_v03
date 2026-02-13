import { Component, OnInit } from '@angular/core';
import { FormBuilder, FormGroup, Validators } from '@angular/forms';
import { Router, ActivatedRoute } from '@angular/router';
import { first } from 'rxjs/operators';
import { AuthService } from '../../../auth.service';
// import { AuthService } from 'src/app/auth.service'
import { HttpClient, HttpHeaders } from '@angular/common/http';
import { ConfigService } from '../../../config.service';
// ;

@Component({
  selector: 'app-login',
  templateUrl: './login.component.html',
  styleUrls: ['./login.component.css']
})
export class LoginComponent implements OnInit {
  loginForm: any;
  loading = false;
  submitted = false;
  returnUrl: any;
  error = '';
  forgotForm: FormGroup;
  isOpen = false;
  submitting = false;
  successMessage = '';
  errorMessage = '';


  constructor(
    private formBuilder: FormBuilder,
    private route: ActivatedRoute,
    private router: Router,
    private authService: AuthService,
    private http: HttpClient,
    private config: ConfigService,
    private fb: FormBuilder
  ) { 
    // Redirect to home if already logged in
    // if (this.authService.currentUser) {
    //   let d:any = this.authService.currentUser;
    //   if(d.source._value==null){
    //     this.router.navigate(['/']);
    //   }
    // }
    this.authService.logout();
    this.authService.currentUser.subscribe(res => {
      if(res!=null){
          this.router.navigate(['/']);
      }
    })
    this.forgotForm = this.fb.group({
      email: ['', [Validators.required, Validators.email]]
    });
  }
showPassword = false;
hideSignupBtn = false;
  ngOnInit() {

     this.route.queryParams.subscribe(params => {
      if (params['id'] == 1) {
        this.hideSignupBtn = true;
      }
    });
    
    this.loginForm = this.formBuilder.group({
      email: ['', [Validators.required, Validators.email]],
      password: ['', Validators.required]
    });

    // Get return URL from route parameters or default to '/'
    this.returnUrl = this.route.snapshot.queryParams['returnUrl'] || '/dashboard';
  }

  // Convenience getter for easy access to form fields
  get f() { return this.loginForm.controls; }
  // convenience getter
  

  onSubmit() {
    this.submitted = true;

    // Stop here if form is invalid
    if (this.loginForm.invalid) {
      return;
    }

    this.loading = true;
    this.authService.login(this.f.email.value, this.f.password.value)
      .pipe(first())
      .subscribe(
        data => {
          // localStorage.getItem('currentUser');
          let storedData:any = localStorage.getItem('currentUser');
          let jsonData = JSON.parse(storedData);
          console.log('----',jsonData.user);
          this.router.navigate([this.returnUrl+'/'+jsonData.user.promocode]);
        },
        error => {
          this.error = error.error?.message || 'Login failed. Please check your credentials.';
          this.loading = false;
        });
  }
  forgetPassword(){
    // Make GET request with params
    // this.http.get(`${this.config.apiUrl}/reset_password.php?a=0`).subscribe({
    this.http.get(`https://studentindia.com/api/mail.php`).subscribe({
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

  get email() {
    return this.forgotForm.get('email')!;
  }
  open(initialEmail: string = '') {
    this.successMessage = '';
    this.errorMessage = '';
    this.submitting = false;
    this.forgotForm.reset({ email: initialEmail });
    this.isOpen = true;
    // optional: focus handling can be done with ViewChild in real usage
  }
  close() {
    this.isOpen = false;
  }
  submit() {
    if (this.forgotForm.invalid || this.submitting) return;

    this.submitting = true;
    this.successMessage = '';
    this.errorMessage = '';

    const emailValue = this.email.value;

    this.checkEmailExists();

    // Simulate API call: replace this block with your actual HTTP request.
    // For example inject a service and call authService.requestPasswordReset(emailValue).subscribe(...)
    setTimeout(() => {
      // simulate success
      // this.submitting = false;
      // this.successMessage = 'Reset link sent to your email if it exists in our system.';

      // optionally auto-close after success:
      // setTimeout(() => this.close(), 1500);
    }, 900);
  }
   checkEmailExists() {
    this.http.get<any>(`${this.config.apiUrl}/checkEmailExists.php?email=${this.forgotForm.value.email}`)
      .subscribe({
        next: (response) => {
          if (response.success) {
            if (response.exists) {
              console.log(response, '1');
               this.submitting = false;



            // const email = btoa(this.forgotForm.value.email);
            const email = this.encodeEmail(this.forgotForm.value.email);
            const today = new Date();
            const day = today.getDate().toString().padStart(2, '0');
            const month = (today.getMonth() + 1).toString().padStart(2, '0');
            const year = today.getFullYear().toString();
            const code = `${day}${month}${email}${year}`;
            const url = `${this.config.emailUrl}/reset_password/${code}`;
              this.sendMail(url,this.forgotForm.value.email);
              console.log(code,'-----');
               this.successMessage = 'Mail sent';
            } else {
               this.submitting = false;
               this.successMessage = 'Your email is not exist';
            }
          } else {
            console.log(response, '2');
             this.submitting = false;
               this.successMessage = 'Your email is not exist';
          }
        },
        error: (response) => {
          console.log(response, '3');
           this.submitting = false;
          this.successMessage = 'Your email is not exist';
        }
      });
  }


  sendMail(url:any, email:any){
    // $get_email = isset($_GET['email']) ? $_GET['email'] : '';
    // $get_url = isset($_GET['url']) ? $_GET['url'] : '';
    // $get_name = isset($_GET['name']) ? $_GET['name'] : '';
    const params = `email=${email}&name=User&url=${url}`;
    this.http.get<any>(`${this.config.apiUrl}/reset_password.php?${params}`)
      .subscribe({
        next: (response) => {
          if (response.success) {
            if (response.exists) {
              console.log(response, '1');
               this.submitting = false;
                }
              }
        },
        error: (response) => {
          console.log(response, '3');
           this.submitting = false;
          this.successMessage = 'Your email is not exist';
        }
      });
    }

 CIPHER = "zxcvbnmasdfghjklqwertyuiop";
 ALPHABET = "abcdefghijklmnopqrstuvwxyz";
  encodeEmail(email: string): string {
  return email.toLowerCase().split('').map(char => {
    if (char >= 'a' && char <= 'z') {
      const index = this.ALPHABET.indexOf(char);
      return this.CIPHER[index];
    }
    return char;
  }).join('');
}

decodeEmail(encodedEmail: string): string {
  return encodedEmail.split('').map(char => {
    if (char >= 'a' && char <= 'z') {
      const index = this.CIPHER.indexOf(char);
      return this.ALPHABET[index];
    }
    return char;
  }).join('');
}
}