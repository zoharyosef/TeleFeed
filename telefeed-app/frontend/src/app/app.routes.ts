import { Routes } from '@angular/router';
import { AuthComponent } from './components/auth/auth.component';
import { FeedComponent } from './components/feed/feed.component';

export const routes: Routes = [
  { path: 'login', component: AuthComponent },
  { path: 'feed', component: FeedComponent },
  { path: '', redirectTo: 'feed', pathMatch: 'full' }
];
