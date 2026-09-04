import { Routes } from '@angular/router';
import { Home } from './pages/home/home';
import { Auth } from './pages/auth/auth';
import { MyJobs } from './pages/my-jobs/my-jobs';
import { Profile } from './pages/profile/profile';

export const routes: Routes = [
  { path: '', component: Home },
  { path: 'auth', component: Auth },
  { path: 'my-jobs', component: MyJobs },
  { path: 'profile', component: Profile },
  { path: '**', redirectTo: '' },
];
