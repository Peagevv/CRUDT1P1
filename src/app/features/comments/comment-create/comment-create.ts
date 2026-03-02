import { Component } from '@angular/core';
import { CommonModule } from '@angular/common';
import { FormsModule } from '@angular/forms';
import { CommentsService } from '../../../core/services/comments.service';
import { Comment } from '../../../core/models/comment.model';

@Component({
  selector: 'app-comment-create',
  standalone: true,
  imports: [CommonModule, FormsModule],
  templateUrl: './comment-create.html',
})
export class CommentCreateComponent {
  form: Comment = { postId: 1, name: '', email: '', body: '' };
  response: any = null;
  loading = false;
  error: string | null = null;

  constructor(private commentsService: CommentsService) {}

  submit() {
    this.loading = true;
    this.error = null;
    this.response = null;

    this.commentsService.create(this.form).subscribe({
      next: (res) => {
        this.response = res;
        this.loading = false;
      },
      error: () => {
        this.error = 'Error en la petición POST (revisa conexión).';
        this.loading = false;
      },
    });
  }
}
