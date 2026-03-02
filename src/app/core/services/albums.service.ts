import { Injectable } from '@angular/core';
import { HttpClient } from '@angular/common/http';
import { Observable } from 'rxjs';
import { API_CONFIG } from './api.config';
import { Album } from '../models/album.model';

@Injectable({ providedIn: 'root' })
export class AlbumsService {
  private url = `${API_CONFIG.baseUrl}/albums`;

  constructor(private http: HttpClient) {}

  create(album: Album): Observable<any> {
    return this.http.post(this.url, album);
  }
}
