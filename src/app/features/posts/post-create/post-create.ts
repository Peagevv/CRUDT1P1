import { Component, OnInit } from '@angular/core';
import { CommonModule } from '@angular/common';
import { FormsModule } from '@angular/forms';
import { PostsService } from '../../../core/services/posts.service';
import { Post } from '../../../core/models/post.model';

@Component({
  selector: 'app-post-create',
  standalone: true,
  imports: [CommonModule, FormsModule],
  templateUrl: './post-create.html'
})
export class PostCreateComponent implements OnInit {
  // Form para crear
  createForm: Post = { userId: 1, title: '', body: '' };

  // Lista (GET)
  posts: Post[] = [];

  // Edición (PUT)
  editingId: string | null = null;
  editForm: Post = { userId: 1, title: '', body: '' };

  // UI state
  loading = false;
  error: string | null = null;
  lastResponse: any = null;

  constructor(private postsService: PostsService) {}

  ngOnInit(): void {
    this.loadAll();
  }

  loadAll() {
    this.loading = true;
    this.error = null;

    this.postsService.getAll().subscribe({
      next: (data) => {
        this.posts = data;
        this.loading = false;
      },
      error: () => {
        this.error = 'No se pudo cargar la lista (GET). Revisa token o conexión.';
        this.loading = false;
      }
    });
  }

  create() {
    this.loading = true;
    this.error = null;
    this.lastResponse = null;

    this.postsService.create(this.createForm).subscribe({
      next: (res) => {
        this.lastResponse = res;
        // limpiar form
        this.createForm = { userId: 1, title: '', body: '' };
        // recargar
        this.loadAll();
      },
      error: () => {
        this.error = 'Falló el POST. Revisa token o conexión.';
        this.loading = false;
      }
    });
  }

  startEdit(p: Post) {
    if (!p._id) return;
    this.editingId = p._id;
    // copiar datos
    this.editForm = {
      _id: p._id,
      userId: p.userId,
      title: p.title,
      body: p.body
    };
  }

  cancelEdit() {
    this.editingId = null;
    this.editForm = { userId: 1, title: '', body: '' };
  }

  saveEdit() {
    if (!this.editingId) return;

    this.loading = true;
    this.error = null;
    this.lastResponse = null;

    this.postsService.update(this.editingId, this.editForm).subscribe({
      next: (res) => {
        this.lastResponse = res; // CrudCrud a veces responde vacío en PUT, es normal
        this.cancelEdit();
        this.loadAll();
      },
      error: () => {
        this.error = 'Falló el PUT. Revisa que estés usando el _id correcto.';
        this.loading = false;
      }
    });
  }

  remove(p: Post) {
    if (!p._id) return;

    this.loading = true;
    this.error = null;
    this.lastResponse = null;

    this.postsService.delete(p._id).subscribe({
      next: (res) => {
        this.lastResponse = res; // normalmente vacío
        this.loadAll();
      },
      error: () => {
        this.error = 'Falló el DELETE. Revisa el _id o el token.';
        this.loading = false;
      }
    });
  }
}