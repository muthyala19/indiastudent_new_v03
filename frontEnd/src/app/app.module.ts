import { NgModule } from '@angular/core';
import { BrowserModule } from '@angular/platform-browser';
import { CommonModule } from '@angular/common';

import { AppRoutingModule } from './app-routing.module';
import { AppComponent } from './app.component';
import { HeaderComponent } from './shared/header/header.component';
import { FooterComponent } from './shared/footer/footer.component';
import { HeroSectionComponent } from './components/home/hero-section/hero-section.component';
import { HomeComponent } from './components/home/home.component';
import { ProComponent } from './components/packages/pro/pro.component';
import { SupremeComponent } from './components/packages/supreme/supreme.component';
import { PremiumComponent } from './components/packages/premium/premium.component';
import { PremiumPlusComponent } from './components/packages/premium-plus/premium-plus.component';
import { AboutUsComponent } from './components/about-us/about-us.component';
import { LoginComponent } from './components/auth/login/login.component';
import { SignupComponent } from './components/auth/signup/signup.component';
import { FormsModule, ReactiveFormsModule } from '@angular/forms';
import { CoursesComponent } from './components/courses/courses.component';
import { ContactComponent } from './components/contact/contact.component';
import { DisclaimerComponent } from './components/disclaimer/disclaimer.component';
import { PrivacyPolicyComponent } from './components/privacy-policy/privacy-policy.component';
import { TermsAndConditionComponent } from './components/terms-and-condition/terms-and-condition.component';
// import { BuyPackageComponentComponent } from './components/buy-package-component/buy-package-component.component';
import { BuyPackageComponent } from './components/buy-package/buy-package.component';
import { HTTP_INTERCEPTORS, HttpClientModule } from '@angular/common/http';
import { AuthService } from './auth.service';
import { JwtInterceptor } from './jwt.interceptor';
import { DashboardComponent } from './components/auth/dashboard/dashboard.component';
import { PaymentComponent } from './components/auth/payment/payment.component';
import { UserComponent } from './components/auth/user/user.component';
import { provideAnimationsAsync } from '@angular/platform-browser/animations/async';
import { MatTableModule } from '@angular/material/table';
import { MatPaginatorModule } from '@angular/material/paginator';
import { MatSortModule } from '@angular/material/sort';
import { MatFormFieldModule } from '@angular/material/form-field';
import { AllPaymentsComponent } from './components/auth/all-payments/all-payments.component';
import { ReferralTrackerComponent } from './components/auth/referral-tracker/referral-tracker.component';
import { AdminTransactionsComponent } from './components/auth/admin-transactions/admin-transactions.component';
import { UserCommissionsComponent } from './components/auth/user-commissions/user-commissions.component';
// import { MockPaymentComponent } from './components/auth/mock-payment/mock-payment.component';
import { PaymentSuccessComponent } from './components/auth/payment-success/payment-success.component';
import { PaymentService } from './razorpay-service.service';
import { MockPaymentComponent } from './components/auth/mock-payment/mock-payment.component';
import { ResetPasswordComponent } from './components/reset-password/reset-password.component';
import { GovtRecognisedComponent } from './components/govt-recognised/govt-recognised.component';
import { LiveClassesComponent } from './components/live-classes/live-classes.component';
import { SafeUrlPipe } from './components/courses/video-popup/pipes/safe-url.pipe';
import { VideoPopupComponent } from './components/courses/video-popup/video-popup.component';
import { MatSidenavModule } from '@angular/material/sidenav';
import { CourseDetailsComponent } from './components/auth/course-details/course-details.component';
import { RefferComponent } from './components/auth/reffer/reffer.component';
import { FranchiseComponent } from './components/auth/franchise/franchise.component';
import { FranchiseRegComponent } from './components/auth/franchise-reg/franchise-reg.component';
import { DistributionRightsComponent } from './components/auth/distribution-rights/distribution-rights.component';
import { MatDialogModule } from '@angular/material/dialog';
import { MatButtonModule } from '@angular/material/button';
import { MatIconModule } from '@angular/material/icon';
import { BrowserAnimationsModule } from '@angular/platform-browser/animations';



@NgModule({
  declarations: [
    AppComponent,
    HeaderComponent,
    FooterComponent,
    HeroSectionComponent,
    HomeComponent,
    ProComponent,
    SupremeComponent,
    PremiumComponent,
    PremiumPlusComponent,
    AboutUsComponent,
    LoginComponent,
    SignupComponent,
    CoursesComponent,
    ContactComponent,
    DisclaimerComponent,
    PrivacyPolicyComponent,
    TermsAndConditionComponent,
    BuyPackageComponent,
     HeaderComponent,
  FooterComponent,
  DashboardComponent,
  PaymentComponent,
  UserComponent,
  AllPaymentsComponent,
  ReferralTrackerComponent,
  AdminTransactionsComponent,
  UserCommissionsComponent,
  MockPaymentComponent ,
  PaymentSuccessComponent,
  ResetPasswordComponent,
  GovtRecognisedComponent,
  LiveClassesComponent,
  SafeUrlPipe   ,
  VideoPopupComponent,
  CourseDetailsComponent,
  RefferComponent,
  FranchiseComponent,
  FranchiseRegComponent,
  DistributionRightsComponent
  ],
  imports: [
    BrowserModule,
    AppRoutingModule,
    ReactiveFormsModule,
    CommonModule,
    FormsModule ,
    // LoginComponent,
    HttpClientModule,

    
    // Material Modules
    MatTableModule,
    MatPaginatorModule,
    MatSortModule,
    // MatInputModule,
    MatFormFieldModule,
    MatSidenavModule,

     BrowserAnimationsModule,
    MatDialogModule,   // ✅ REQUIRED
    MatButtonModule,
    MatIconModule
  ],
  exports:[LoginComponent, AllPaymentsComponent, ReferralTrackerComponent, AdminTransactionsComponent,
    UserCommissionsComponent,  PaymentSuccessComponent, ResetPasswordComponent
   ],
  providers: [ { provide: HTTP_INTERCEPTORS, useClass: JwtInterceptor, multi: true }, provideAnimationsAsync(), 
    PaymentService,
    // RazorpayEnhancedService
    
  ],
  bootstrap: [AppComponent]
})
export class AppModule { }
