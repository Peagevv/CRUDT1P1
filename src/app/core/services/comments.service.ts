import { Injectable } from '@angular/core';
import { HttpClient } from '@angular/common/http';
import { Observable } from 'rxjs';
import { API_CONFIG } from './api.config';
import { Comment } from '../models/comment.model';

@Injectable({ providedIn: 'root' })
export class CommentsService {
  private url = `${API_CONFIG.baseUrl}/comments`;

  constructor(private http: HttpClient) {}

  create(comment: Comment): Observable<any> {
    return this.http.post(this.url, comment);
  }
}
