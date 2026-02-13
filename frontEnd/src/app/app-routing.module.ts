import { NgModule } from '@angular/core';
import { RouterModule, Routes } from '@angular/router';
import { HomeComponent } from './components/home/home.component';
import { CoursesComponent } from './components/courses/courses.component';
import { ProComponent } from './components/packages/pro/pro.component';
import { SupremeComponent } from './components/packages/supreme/supreme.component';
import { PremiumComponent } from './components/packages/premium/premium.component';
import { PremiumPlusComponent } from './components/packages/premium-plus/premium-plus.component';
import { AboutUsComponent } from './components/about-us/about-us.component';
import { LoginComponent } from './components/auth/login/login.component';
import { SignupComponent } from './components/auth/signup/signup.component';
import { ContactComponent } from './components/contact/contact.component';
import { TermsAndConditionComponent } from './components/terms-and-condition/terms-and-condition.component';
import { DisclaimerComponent } from './components/disclaimer/disclaimer.component';
import { PrivacyPolicyComponent } from './components/privacy-policy/privacy-policy.component';
import { BuyPackageComponent } from './components/buy-package/buy-package.component';
import { DashboardComponent } from './components/auth/dashboard/dashboard.component';
import { PaymentComponent } from './components/auth/payment/payment.component';
import { UserComponent } from './components/auth/user/user.component';
import { MockPaymentComponent } from './components/auth/mock-payment/mock-payment.component';
import { PaymentSuccessComponent } from './components/auth/payment-success/payment-success.component';
import { ResetPasswordComponent } from './components/reset-password/reset-password.component';
import { GovtRecognisedComponent } from './components/govt-recognised/govt-recognised.component';
import { LiveClassesComponent } from './components/live-classes/live-classes.component';
import { CourseDetailsComponent } from './components/auth/course-details/course-details.component';
import { RefferComponent } from './components/auth/reffer/reffer.component';
import { FranchiseComponent } from './components/auth/franchise/franchise.component';
import { FranchiseRegComponent } from './components/auth/franchise-reg/franchise-reg.component';
import { DistributionRightsComponent } from './components/auth/distribution-rights/distribution-rights.component';

const routes: Routes = [
  // { path: '', redirectTo: '/home', pathMatch: 'full' },
  { path: 'mock-payment', component: MockPaymentComponent },
  { path: 'payment-success', component: PaymentSuccessComponent },
  { path: 'distributor', component: DistributionRightsComponent },
  { path: '', component: HomeComponent },
  { path: 'buy-package/:packageType', component: BuyPackageComponent },
  { path: 'code/:code',
    component: RefferComponent},
  { path: 'register/:code',
    component: BuyPackageComponent},
  { path: 'register',
    component: BuyPackageComponent},
  // { path: 'code/:code',
  //   component: BuyPackageComponent},
  { path: 'signup', component: BuyPackageComponent },
  { path: 'registration/:type', component: FranchiseRegComponent },
  // buy-package/premium-plus?promocode=28432044435
   { 
    path: 'dashboard/:promoCode', 
    component: DashboardComponent,
  },
   { 
    path: 'reset_password/:code', 
    component: ResetPasswordComponent,
  },
  
  { path: 'payment', component: PaymentComponent },
  { path: 'users', component: UserComponent },
  { path: 'admin', component: UserComponent },
  { path: 'home', component: HomeComponent },
  { path: 'm', component: HomeComponent },
  { path: 'lander', component: RefferComponent },
  { path: 'franchise', component: FranchiseComponent },
  { path: 'courses', component: CoursesComponent },
  {
    path: 'details/:title',
    component: CourseDetailsComponent
  },
  { path: 'family-pack', component: PremiumComponent },
  { path: 'contact', component: ContactComponent },
  { path: 'termsAndCondition', component: TermsAndConditionComponent },
  { path: 'disclaimer', component: DisclaimerComponent },
  { path: 'privacyPolicy', component: PrivacyPolicyComponent },
  { path: 'govtCompliance', component: GovtRecognisedComponent },
  { path: 'mentorship', component: LiveClassesComponent },
  { path: 'packages', children: [
    { path: 'pro', component: ProComponent },
    { path: 'supreme', component: SupremeComponent },
    { path: 'family-pack', component: PremiumComponent },
    { path: 'premium-plus', component: PremiumPlusComponent },
    { path: '', redirectTo: 'pro', pathMatch: 'full' }
  ]},
  { path: 'about-us', component: AboutUsComponent },
  { path: 'auth/login', component: LoginComponent },
  { path: 'auth/signup', component: SignupComponent },
  { path: '**', component: HomeComponent },
  // { path: '**', redirectTo: '/home' } // Handle 404 - Page not found
];

@NgModule({
  imports: [RouterModule.forRoot(routes, { scrollPositionRestoration: 'enabled' })],
  exports: [RouterModule]
})
export class AppRoutingModule { }
