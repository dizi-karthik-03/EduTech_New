import { NgModule } from '@angular/core';
import { RouterModule, Routes } from '@angular/router';
import { MainComponent } from './main/main.component';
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


const routes: Routes = [
  
  { path: 'main', component: MainComponent },  // Add a new route configuration
 { path: 'about-us', component: AboutUsComponent},  // Add a new route configuration
 { path: 'add-course', component: AddCourseComponent},  // Add a new route configuration
{ path: 'become-an-instructor', component: BecomeAnInstructorComponent},
{ path: 'blog-2-grid', component: Blog2GridComponent},
{ path: 'blog-3-grid', component: Blog3GridComponent},
{ path: 'blog-carousal', component: BlogCarousalComponent},
{ path: 'blog-details-left-sidebar', component: BlogDetailsLeftSidebarComponent},
{ path: ' blog-details-right-sidebar', component: BlogDetailsRightSidebarComponent},
{ path: 'blog-details', component: BlogDetailsComponent},
{ path: 'blog-grid', component: BlogGridComponent},
{ path: 'blog-left-sidebar', component: BlogLeftSidebarComponent},
{ path: 'blog-masonry', component: BlogMasonryComponent},
{ path: 'blog-right-sidebar', component: BlogRightSidebarComponent},
{ path: 'cart', component: CartComponent},
{ path: 'checkout', component: CheckoutComponent},
{ path: 'coming-soon', component: ComingSoonComponent},
{ path: 'contact-us', component: ContactUsComponent},
{ path: 'course-category-2', component: CourseCategory2Component},
{ path: 'course-category-3', component: CourseCategory3Component},
{ path: 'course-category', component: CourseCategoryComponent},
{ path: 'course-details-2', component: CourseDetails2Component},
{ path: 'course-details', component: CourseDetailsComponent},
{ path: 'course-grid', component: CourseGridComponent},
{ path: 'course-list', component: CourseListComponent},
{ path: 'course-resume', component: CourseResumeComponent},
{ path: 'course-watch', component: CourseWatchComponent},
{ path: 'faq', component: FaqComponent},
{ path: 'forgot-password', component: ForgotPasswordComponent},
{ path: 'instructor-announcements', component: InstructorAnnouncementsComponent},
{ path: 'instructor-assignment', component: InstructorAnnouncementsComponent},
{ path: 'instructor-certificate', component: InstructorCertificateComponent},
{ path: 'instructor-change-password', component: InstructorChangePasswordComponent},
{ path: 'instructor-course-grid', component: InstructorCourseGridComponent},
{ path: 'instructor-course', component: InstructorCourseComponent},
{ path: 'instructor-dashboard', component: InstructorDashboardComponent},
{ path: 'instructor-details', component: InstructorDetailsComponent},
{ path: 'instructor-earnings', component: InstructorEarningsComponent},
{ path: 'instructor-grid', component: InstructorGridComponent},
{ path: 'instructor-integrations', component: InstructorIntegrationsComponent},
{ path: 'instructor-linked-accounts', component: InstructorLinkedAccountsComponent},
{ path: 'instructor-list', component: InstructorListComponent},
{ path: 'instructor-message', component: InstructorMessageComponent},
{ path: 'instructor-notifications', component: InstructorNotificationsComponent},
{ path: 'instructor-payout', component: InstructorPayoutComponent},
{ path: 'instructor-plans', component: InstructorPlansComponent},
{ path: 'instructor-profile', component: InstructorProfileComponent},
{ path: 'instructor-quiz-questions', component: InstructorQuizQuestionsComponent},
{ path: 'instructor-quiz-results', component: InstructorQuizResultsComponent},
{ path: 'instructor-quiz', component: InstructorQuizComponent},
{ path: 'instructor-settings', component: InstructorSettingsComponent},
{ path: 'instructor-social-profiles', component: InstructorSocialProfilesComponent},
{ path: 'instructor-statements', component: InstructorStatementsComponent},
{ path: 'instructor-tickets', component: InstructorTicketsComponent},
{ path: 'instructor-withdraw', component: InstructorWithdrawComponent},
{ path: 'lock-screen', component: LockScreenComponent},
{ path: 'login', component: LoginComponent},
{ path: 'notifications', component: NotificationsComponent},
{ path: 'otp', component: OtpComponent},
{ path: 'pricing-plan', component: PricingPlanComponent},
{ path: 'privacy-policy', component: PrivacyPolicyComponent},
{ path: 'register', component: RegisterComponent},
{ path: 'reset-password', component: ResetPasswordComponent},
{ path: 'set-password', component: SetPasswordComponent},
{ path: 'student-billing-address', component: StudentBillingAddressComponent},
{ path: 'student-certificates', component: StudentCertificatesComponent},
{ path: 'student-change-password', component: StudentChangePasswordComponent},
{ path: 'student-courses', component: StudentCoursesComponent},
{ path: 'student-dashboard', component: StudentDashboardComponent},
{ path: 'student-details', component: StudentDetailsComponent},
{ path: 'student-linked-accounts', component: StudentLinkedAccountsComponent},
{ path: 'student-list', component: StudentListComponent},
{ path: 'student-messages', component: StudentMessagesComponent},
{ path: 'student-notifications', component: StudentNotificationsComponent},
{ path: 'student-order-history', component: StudentOrderHistoryComponent},
{ path: 'student-profile', component: StudentProfileComponent},
{ path: 'student-quiz-questions', component: StudentQuizQuestionsComponent},
{ path: 'student-quiz', component: StudentQuizComponent},
{ path: 'student-referral', component: StudentReferralComponent},
{ path: 'student-reviews', component: StudentReviewsComponent},
{ path: 'student-settings', component: StudentSettingsComponent},
{ path: 'student-social-profile', component: StudentSocialProfileComponent},
{ path: 'student-tickets', component: StudentTicketsComponent},
{ path: 'student-wishlist', component: StudentWishlistComponent},
{ path: 'students', component: StudentsComponent},
{ path: 'terms-and-conditions', component: TermsAndConditionsComponent},
{ path: 'testimonials', component: TestimonialsComponent},
{ path: 'under-construction', component: UnderConstructionComponent},


  { path: '', redirectTo: '/main', pathMatch: 'full' }, // Default route
  { path: '**', redirectTo: '/main' }, // Redirect any other route to home];
];

@NgModule({
  imports: [RouterModule.forRoot(routes)],
  exports: [RouterModule]
})
export class AppRoutingModule { }
