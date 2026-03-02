import { Injectable } from '@angular/core';
import { HttpClient } from '@angular/common/http';
import { Observable } from 'rxjs';
import { API_CONFIG } from './api.config';
import { Post } from '../models/post.model';

@Injectable({ providedIn: 'root' })
export class PostsService {
  private base = `${API_CONFIG.baseUrl}/${API_CONFIG.resource}`;

  constructor(private http: HttpClient) {}

  // GET: traer todos
  getAll(): Observable<Post[]> {
    return this.http.get<Post[]>(this.base);
  }

  // POST: crear
  create(post: Post): Observable<Post> {
    return this.http.post<Post>(this.base, post);
  }

  // PUT: actualizar (lleva id en la URL)
  update(id: string, post: Post): Observable<any> {
    // IMPORTANTÍSIMO: no mandes _id dentro del body
    const { _id, ...body } = post;
    return this.http.put(`${this.base}/${id}`, body);
  }

  // DELETE: eliminar (lleva id en la URL)
  delete(id: string): Observable<any> {
    return this.http.delete(`${this.base}/${id}`);
  }
}