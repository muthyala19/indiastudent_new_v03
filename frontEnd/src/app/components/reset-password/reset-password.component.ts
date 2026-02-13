import { HttpClient } from '@angular/common/http';
import { Component, EventEmitter, Input, OnInit, Output } from '@angular/core';
import { FormBuilder, FormGroup, Validators, AbstractControl, ValidationErrors } from '@angular/forms';
import { ActivatedRoute, Router } from '@angular/router';
import { ConfigService } from '../../config.service';

@Component({
  selector: 'app-reset-password',
  templateUrl: './reset-password.component.html'
})
export class ResetPasswordComponent implements OnInit {
  resetForm: FormGroup;
  token: string | null = null;
  submitting = false;
  successMessage = '';
  errorMessage = '';
  
  @Output() closeEvent = new EventEmitter<void>();
  @Input() isUserReset: boolean = false;
 
  constructor(private fb: FormBuilder, private route: ActivatedRoute,
    private http: HttpClient,
    private config: ConfigService,
    private router: Router,

  ) {
    this.resetForm = this.fb.group(
      {
        newPassword: ['', [Validators.required, Validators.minLength(6)]],
        confirmPassword: ['', [Validators.required]]
      },
      { validators: this.passwordMatchValidator }
    );
  }
  _decodedEmail:any;
  
  ngOnInit() {
    // get token from query params
    // if(!this.isUserReset){

      this.token = this.route.snapshot.queryParamMap.get('token');
      this.route.params.subscribe(params => {
       const code = params['code'];
       if(code){
         const today = new Date();
         const day = today.getDate().toString().padStart(2, '0');
         const month = (today.getMonth() + 1).toString().padStart(2, '0');
         const year = today.getFullYear().toString();
         console.log('code------------',params['code']);
         // Extract first 2 chars as day
         const extractedDay = code.substring(0, 2);
   
         // Extract next 2 chars as month
         const extractedMonth = code.substring(2, 4);
   
         // Extract last 4 chars as year
         const extractedYear = code.substring(code.length - 4);
   
         // The remaining middle part is the encoded email
         const encodedEmail = code.substring(4, code.length - 4);
        //  const decodedEmail = atob(encodedEmail);
         const decodedEmail = this.decodeEmail(encodedEmail);
         this._decodedEmail = decodedEmail;
   
         console.log("Extracted Email:", decodedEmail);
         console.log("Extracted Date:", `${extractedDay}-${extractedMonth}-${extractedYear}`);
   
         // ------------------- //
         // Check if date = today
         // ------------------- //
         const todayDay = day;
         const todayMonth = month;
         const todayYear = year;
   
         const isToday =
           extractedDay === todayDay &&
           extractedMonth === todayMonth &&
           extractedYear === todayYear;
   
         console.log("Is code date today?", isToday);
   
         // Example usage
         if (isToday) {
           this.checkEmailExists(decodedEmail);
         } else {
           console.error("Code expired or invalid date");
         }
       }else{
        this.showReset = true;
       }
      });
    // }else{
    //    this.showReset = true;
    // }
  }

  // convenience getters
  get newPassword() {
    return this.resetForm.get('newPassword')!;
  }
  get confirmPassword() {
    return this.resetForm.get('confirmPassword')!;
  }

  // Custom validator
  passwordMatchValidator(group: AbstractControl): ValidationErrors | null {
    const newPass = group.get('newPassword')?.value;
    const confirmPass = group.get('confirmPassword')?.value;
    return newPass && confirmPass && newPass !== confirmPass
      ? { passwordMismatch: true }
      : null;
  }

  submit() {
    if (this.resetForm.invalid || this.submitting) return;

    this.submitting = true;
    this.successMessage = '';
    this.errorMessage = '';

    const payload = {
      token: this.token,
      newPassword: this.newPassword.value
    };

    // TODO: Replace with actual API call
    setTimeout(() => {
      this.submitting = false;
      if (this.newPassword.value) {
        if(!this._decodedEmail){
          const d:any = localStorage.getItem('currentUser');
          let userData:any = JSON.parse(d);
          if(userData){
            this._decodedEmail =   userData.user.email;
          }
        }
        this.http.get<any>(`${this.config.apiUrl}/update_password.php?password=${this.newPassword.value}&email=${this._decodedEmail}`)
            .subscribe({
              next: (response) => {
                  this.successMessage = 'Password has been reset successfully!';
                  setTimeout(()=>{
                     this.router.navigate(['/auth/login']);
                  },500)
              },
              error: (response) => {
                console.log(response, '3');
                this.submitting = false;
                this.successMessage = 'Your email is not exist';
              }
            });
      } else {
        this.errorMessage = 'Invalid or expired reset token.';
      }
    }, 1000);
  }
  showReset = false;
   checkEmailExists(email:any) {
    this.http.get<any>(`${this.config.apiUrl}/checkEmailExists.php?email=${email}`)
      .subscribe({
        next: (response) => {
          if (response.success) {
            if (response.exists) {

              this.showReset = true;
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
  decodeEmail(encodedEmail: string): string {
  return encodedEmail.split('').map(char => {
    if (char >= 'a' && char <= 'z') {
      const index = this.CIPHER.indexOf(char);
      return this.ALPHABET[index];
    }
    return char;
  }).join('');
}

close(){
 this.closeEvent.emit(); 
}
}
