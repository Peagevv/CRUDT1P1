import { Component } from '@angular/core';
import { CommonModule } from '@angular/common';
import { FormsModule } from '@angular/forms';
import { TodosService } from '../../../core/services/todos.service';
import { Todo } from '../../../core/models/todo.model';

@Component({
  selector: 'app-todo-create',
  standalone: true,
  imports: [CommonModule, FormsModule],
  templateUrl: './todo-create.html',
})
export class TodoCreateComponent {
  form: Todo = { userId: 1, title: '', completed: false };
  response: any = null;
  loading = false;
  error: string | null = null;

  constructor(private todosService: TodosService) {}

  submit() {
    this.loading = true;
    this.error = null;
    this.response = null;

    this.todosService.create(this.form).subscribe({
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
