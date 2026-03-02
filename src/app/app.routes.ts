import { Routes } from '@angular/router';

import { PostCreateComponent } from './features/posts/post-create/post-create';
import { CommentCreateComponent } from './features/comments/comment-create/comment-create';
import { AlbumCreateComponent } from './features/albums/album-create/album-create';
import { TodoCreateComponent } from './features/todos/todo-create/todo-create';

export const routes: Routes = [
  { path: '', redirectTo: 'posts', pathMatch: 'full' },

  { path: 'posts', component: PostCreateComponent },
  { path: 'comments', component: CommentCreateComponent },
  { path: 'albums', component: AlbumCreateComponent },
  { path: 'todos', component: TodoCreateComponent },

  { path: '**', redirectTo: 'posts' },
];
