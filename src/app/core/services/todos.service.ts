import { Injectable } from '@angular/core';
import { HttpClient } from '@angular/common/http';
import { Observable } from 'rxjs';
import { API_CONFIG } from './api.config';
import { Todo } from '../models/todo.model';

@Injectable({ providedIn: 'root' })
export class TodosService {
  private url = `${API_CONFIG.baseUrl}/todos`;

  constructor(private http: HttpClient) {}

  create(todo: Todo): Observable<any> {
    return this.http.post(this.url, todo);
  }
}
