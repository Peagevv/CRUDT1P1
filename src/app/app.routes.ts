import { Routes } from '@angular/router';
import { PostCreateComponent } from './features/posts/post-create/post-create';

export const routes: Routes = [
  { path: '', redirectTo: 'posts', pathMatch: 'full' },
  { path: 'posts', component: PostCreateComponent },
  { path: '**', redirectTo: 'posts' }
];