import { Component } from '@angular/core';
import { Api } from '../../services/api';
import { CommonModule } from '@angular/common';

@Component({
  selector: 'app-gallery',
  imports: [CommonModule],
  templateUrl: './gallery.html',
  styleUrl: './gallery.scss',
})
export class Gallery {
  galleries: any[] = [];
  constructor(private apiService: Api) {}
  ngOnInit() {
    this.getGallery();
  }

  getGallery() {
    this.apiService.getGallery().subscribe({
      next: (response: any) => {
        if (response && response.gallery) {
          this.galleries = response.gallery;

          console.log(this.galleries);
        }
      },
      error(error) {
        console.error(error);
      },
    });
  }
}
