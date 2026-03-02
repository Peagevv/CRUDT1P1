import { Component } from '@angular/core';
import { CommonModule } from '@angular/common';
import { FormsModule } from '@angular/forms';
import { AlbumsService } from '../../../core/services/albums.service';
import { Album } from '../../../core/models/album.model';

@Component({
  selector: 'app-album-create',
  standalone: true,
  imports: [CommonModule, FormsModule],
  templateUrl: './album-create.html',
})
export class AlbumCreateComponent {
  form: Album = { userId: 1, title: '' };
  response: any = null;
  loading = false;
  error: string | null = null;

  constructor(private albumsService: AlbumsService) {}

  submit() {
    this.loading = true;
    this.error = null;
    this.response = null;

    this.albumsService.create(this.form).subscribe({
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
