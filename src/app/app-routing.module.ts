import { NgModule } from '@angular/core';
import { RouterModule, Routes } from '@angular/router';

import { HomeComponent } from '../pages/home/home';
import { CoursesComponent } from '../pages/courses/courses';
import { LessonComponent } from '../pages/lesson/lesson';
import { QuizComponent } from '../pages/quiz/quiz';
import { DashboardComponent } from '../pages/dashboard/dashboard';
import { ProfileComponent } from '../pages/profile/profile';

const routes: Routes = [
  { path: '', component: HomeComponent },
  { path: 'courses', component: CoursesComponent },
  { path: 'lesson/:id', component: LessonComponent },
  { path: 'quiz/:id', component: QuizComponent },
  { path: 'dashboard', component: DashboardComponent },
  { path: 'profile', component: ProfileComponent }
];

@NgModule({
  imports: [RouterModule.forRoot(routes)],
  exports: [RouterModule]
})
export class AppRoutingModule {}
