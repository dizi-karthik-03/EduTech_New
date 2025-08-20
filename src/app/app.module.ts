import { NgModule } from '@angular/core';
import { BrowserModule } from '@angular/platform-browser';

import { AppRoutingModule } from './app-routing.module';
import { AppComponent } from './app.component';
import { MainComponent } from './main/main.component';
import { NgbModule } from '@ng-bootstrap/ng-bootstrap';
import { HeaderComponent } from './header/header.component';
import { FooterComponent } from './footer/footer.component';
import { AboutUsComponent } from './about-us/about-us.component';
import { AddCourseComponent } from './add-course/add-course.component';
import { BecomeAnInstructorComponent } from './become-an-instructor/become-an-instructor.component';
import { Blog2GridComponent } from './blog-2-grid/blog-2-grid.component';
import { Blog3GridComponent } from './blog-3-grid/blog-3-grid.component';
import { BlogCarousalComponent } from './blog-carousal/blog-carousal.component';
import { BlogDetailsLeftSidebarComponent } from './blog-details-left-sidebar/blog-details-left-sidebar.component';
import { BlogDetailsRightSidebarComponent } from './blog-details-right-sidebar/blog-details-right-sidebar.component';
import { BlogDetailsComponent } from './blog-details/blog-details.component';
import { BlogGridComponent } from './blog-grid/blog-grid.component';
import { BlogLeftSidebarComponent } from './blog-left-sidebar/blog-left-sidebar.component';
import { BlogMasonryComponent } from './blog-masonry/blog-masonry.component';
import { BlogRightSidebarComponent } from './blog-right-sidebar/blog-right-sidebar.component';
import { CartComponent } from './cart/cart.component';
import { CheckoutComponent } from './checkout/checkout.component';
import { ComingSoonComponent } from './coming-soon/coming-soon.component';
import { ContactUsComponent } from './contact-us/contact-us.component';
import { CourseCategory2Component } from './course-category-2/course-category-2.component';
import { CourseCategory3Component } from './course-category-3/course-category-3.component';
import { CourseCategoryComponent } from './course-category/course-category.component';
import { CourseDetails2Component } from './course-details-2/course-details-2.component';
import { CourseDetailsComponent } from './course-details/course-details.component';
import { CourseGridComponent } from './course-grid/course-grid.component';
import { CourseListComponent } from './course-list/course-list.component';
import { CourseResumeComponent } from './course-resume/course-resume.component';
import { CourseWatchComponent } from './course-watch/course-watch.component';
import { FaqComponent } from './faq/faq.component';
import { ForgotPasswordComponent } from './forgot-password/forgot-password.component';
import { InstructorAnnouncementsComponent } from './instructor-announcements/instructor-announcements.component';
import { InstructorAssignmentComponent } from './instructor-assignment/instructor-assignment.component';
import { InstructorCertificateComponent } from './instructor-certificate/instructor-certificate.component';
import { InstructorChangePasswordComponent } from './instructor-change-password/instructor-change-password.component';
import { InstructorCourseGridComponent } from './instructor-course-grid/instructor-course-grid.component';
import { InstructorCourseComponent } from './instructor-course/instructor-course.component';
import { InstructorDashboardComponent } from './instructor-dashboard/instructor-dashboard.component';
import { InstructorDetailsComponent } from './instructor-details/instructor-details.component';
import { InstructorEarningsComponent } from './instructor-earnings/instructor-earnings.component';
import { InstructorGridComponent } from './instructor-grid/instructor-grid.component';
import { InstructorIntegrationsComponent } from './instructor-integrations/instructor-integrations.component';
import { InstructorLinkedAccountsComponent } from './instructor-linked-accounts/instructor-linked-accounts.component';
import { InstructorListComponent } from './instructor-list/instructor-list.component';
import { InstructorMessageComponent } from './instructor-message/instructor-message.component';
import { InstructorNotificationsComponent } from './instructor-notifications/instructor-notifications.component';
import { InstructorPayoutComponent } from './instructor-payout/instructor-payout.component';
import { InstructorPlansComponent } from './instructor-plans/instructor-plans.component';
import { InstructorProfileComponent } from './instructor-profile/instructor-profile.component';
import { InstructorQuizQuestionsComponent } from './instructor-quiz-questions/instructor-quiz-questions.component';
import { InstructorQuizResultsComponent } from './instructor-quiz-results/instructor-quiz-results.component';
import { InstructorQuizComponent } from './instructor-quiz/instructor-quiz.component';
import { InstructorSettingsComponent } from './instructor-settings/instructor-settings.component';
import { InstructorSocialProfilesComponent } from './instructor-social-profiles/instructor-social-profiles.component';
import { InstructorStatementsComponent } from './instructor-statements/instructor-statements.component';
import { InstructorTicketsComponent } from './instructor-tickets/instructor-tickets.component';
import { InstructorWithdrawComponent } from './instructor-withdraw/instructor-withdraw.component';
import { LockScreenComponent } from './lock-screen/lock-screen.component';
import { LoginComponent } from './login/login.component';
import { NotificationsComponent } from './notifications/notifications.component';
import { OtpComponent } from './otp/otp.component';
import { PricingPlanComponent } from './pricing-plan/pricing-plan.component';
import { PrivacyPolicyComponent } from './privacy-policy/privacy-policy.component';

import { RegisterComponent } from './register/register.component';
import { ResetPasswordComponent } from './reset-password/reset-password.component';
import { SetPasswordComponent } from './set-password/set-password.component';
import { StudentBillingAddressComponent } from './student/student-billing-address/student-billing-address.component';
import { StudentCertificatesComponent } from './student/student-certificates/student-certificates.component';
import { StudentChangePasswordComponent } from './student/student-change-password/student-change-password.component';
import { StudentCoursesComponent } from './student/student-courses/student-courses.component';
import { StudentDashboardComponent } from './student/student-dashboard/student-dashboard.component';
import { StudentDetailsComponent } from './student/student-details/student-details.component';
import { StudentLinkedAccountsComponent } from './student/student-linked-accounts/student-linked-accounts.component';
import { StudentListComponent } from './student/student-list/student-list.component';
import { StudentMessagesComponent } from './student/student-messages/student-messages.component';
import { StudentNotificationsComponent } from './student/student-notifications/student-notifications.component';
import { StudentOrderHistoryComponent } from './student/student-order-history/student-order-history.component';
import { StudentProfileComponent } from './student/student-profile/student-profile.component';
import { StudentQuizQuestionsComponent } from './student/student-quiz-questions/student-quiz-questions.component';
import { StudentQuizComponent } from './student/student-quiz/student-quiz.component';

import { StudentReferralComponent } from './student/student-referral/student-referral.component';
import { StudentReviewsComponent } from './student/student-reviews/student-reviews.component';
import { StudentSettingsComponent } from './student/student-settings/student-settings.component';
import { StudentSocialProfileComponent } from './student/student-social-profile/student-social-profile.component';
import { StudentTicketsComponent } from './student/student-tickets/student-tickets.component';
import { StudentWishlistComponent } from './student/student-wishlist/student-wishlist.component';
import { StudentsComponent } from './student/students/students.component';
import { TermsAndConditionsComponent } from './terms-and-conditions/terms-and-conditions.component';
import { TestimonialsComponent } from './testimonials/testimonials.component';
import { UnderConstructionComponent } from './under-construction/under-construction.component';
import { HeaderTopComponent } from './header-top/header-top.component';
import { HeaderTwoComponent } from './header-two/header-two.component';
import { FooterTwoComponent } from './footer-two/footer-two.component';
import { NgxSliderModule } from '@angular-slider/ngx-slider';



@NgModule({
  declarations: [
    AppComponent,
    MainComponent,
    HeaderComponent,
    FooterComponent,
    AboutUsComponent,
    AddCourseComponent,
    BecomeAnInstructorComponent,
    Blog2GridComponent,
    Blog3GridComponent,
    BlogCarousalComponent,
    BlogDetailsLeftSidebarComponent,
    BlogDetailsRightSidebarComponent,
    BlogDetailsComponent,
    BlogGridComponent,
    BlogLeftSidebarComponent,
    BlogMasonryComponent,
    BlogRightSidebarComponent,
    CartComponent,
    CheckoutComponent,
    ComingSoonComponent,
    ContactUsComponent,
    CourseCategory2Component,
    CourseCategory3Component,
    CourseCategoryComponent,
    CourseDetails2Component,
    CourseDetailsComponent,
    CourseGridComponent,
    CourseListComponent,
    CourseResumeComponent,
    CourseWatchComponent,
    FaqComponent,
    ForgotPasswordComponent,
    InstructorAnnouncementsComponent,
    InstructorAssignmentComponent,
    InstructorCertificateComponent,
    InstructorChangePasswordComponent,
    InstructorCourseGridComponent,
    InstructorCourseComponent,
    InstructorDashboardComponent,
    InstructorDetailsComponent,
    InstructorEarningsComponent,
    InstructorGridComponent,
    InstructorIntegrationsComponent,
    InstructorLinkedAccountsComponent,
    InstructorListComponent,
    InstructorMessageComponent,
    InstructorNotificationsComponent,
    InstructorPayoutComponent,
    InstructorPlansComponent,
    InstructorProfileComponent,
    InstructorQuizQuestionsComponent,
    InstructorQuizResultsComponent,
    InstructorQuizComponent,
    InstructorSettingsComponent,
    InstructorSocialProfilesComponent,
    InstructorStatementsComponent,
    InstructorTicketsComponent,
    InstructorWithdrawComponent,
    LockScreenComponent,
    LoginComponent,
    NotificationsComponent,
    OtpComponent,
    PricingPlanComponent,
    PrivacyPolicyComponent,
 
    RegisterComponent,
       ResetPasswordComponent,
       SetPasswordComponent,
       StudentBillingAddressComponent,
       StudentCertificatesComponent,
       StudentChangePasswordComponent,
       StudentCoursesComponent,
       StudentDashboardComponent,
       StudentDetailsComponent,
       StudentLinkedAccountsComponent,
       StudentListComponent,
       StudentMessagesComponent,
       StudentNotificationsComponent,
       StudentOrderHistoryComponent,
       StudentProfileComponent,
       StudentQuizQuestionsComponent,
       StudentQuizComponent,
    
       StudentReferralComponent,
             StudentReviewsComponent,
             StudentSettingsComponent,
             StudentSocialProfileComponent,
             StudentTicketsComponent,
             StudentWishlistComponent,
             StudentsComponent,
             TermsAndConditionsComponent,
             TestimonialsComponent,
             UnderConstructionComponent,
             HeaderTopComponent,
             HeaderTwoComponent,
             FooterTwoComponent,
       
 
  
  ],
  imports: [
    BrowserModule,
    AppRoutingModule,
    NgxSliderModule,
    NgbModule
  ],
  providers: [],
  bootstrap: [AppComponent]
})
export class AppModule { }
