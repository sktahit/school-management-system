import { Component } from '@angular/core';
import { Api } from '../../services/api';
import { CommonModule } from '@angular/common';
import { ReactiveFormsModule, FormBuilder, Validators } from '@angular/forms';

@Component({
  selector: 'app-gallery-dashboard',
  imports: [CommonModule, ReactiveFormsModule],
  templateUrl: './gallery-dashboard.html',
  styleUrl: './gallery-dashboard.scss',
})
export class GalleryDashboard {
  galleries: any[] = [];
  selectedGallery: any = null;
  id: string = '';
  isEdit: boolean = false;
  constructor(
    private apiService: Api,
    private fb: FormBuilder,
  ) {
    this.selectedGallery = this.fb.group({
      title: ['', Validators.required],
      date: ['', Validators.required],
      imageUrl: ['', Validators.required],
    });
  }
  ngOnInit() {
    this.onLoad();
  }
  onLoad() {
    this.apiService.getGallery().subscribe(
      (response: any) => {
        // Handle the response data as needed
        if (response && response.gallery) {
          this.galleries = response.gallery;
          console.log('Galleries fetched successfully:', this.galleries);
        }
      },
      (error: any) => {
        console.error('Error fetching galleries:', error);
      },
    );
  }
  onSubmit() {
    if (this.isEdit) {
      const formValue = this.selectedGallery.value;
      const galleryData = {
        ...formValue,
        imageUrl: formValue.imageUrl
          .split(',')
          .map((url: string) => url.trim())
          .filter((url: string) => url !== ''),
      };
      this.apiService.updateGallery(this.id, galleryData).subscribe(
        (response: any) => {
          if (response && response.result) {
            console.log('Gallery updated successfully:', response);
            // Refresh the gallery list after update
            alert(response.message);
            this.onLoad();
            this.selectedGallery.reset();
          }
        },
        (error: any) => {
          console.error('Error updating gallery:', error.message || error);
        },
      );
    } else {
      const formValue = this.selectedGallery.value;
      const galleryData = {
        ...formValue,
        imageUrl: formValue.imageUrl
          .split(',')
          .map((url: string) => url.trim())
          .filter((url: string) => url !== ''),
      };
      this.apiService.addGallery(galleryData).subscribe(
        (response: any) => {
          if (response && response.result) {
            console.log('Gallery added successfully:', response);
            // Refresh the gallery list after addition
            alert('Gallery added successfully!');
            this.onLoad();
            this.selectedGallery.reset();
          }
        },
        (error: any) => {
          console.error('Error adding gallery:', error.message || error);
        },
      );
    }
  }
  // viewContact(contact: any) {
  //   this.selectedContact = { ...contact };
  //   console.log('Viewing contact:', this.selectedContact);
  // }
  edit(gallery: any) {
    this.isEdit = true;
    const date = new Date(gallery.date).toISOString().split('T')[0];
    // Format date DD-MM-YYYY
    console.log('date :', date);
    this.selectedGallery.patchValue({
      title: gallery.title,
      date: date, // Format date to YYYY-MM-DD
      imageUrl: gallery.imageUrl.join(', '),
    });
    this.id = gallery._id;
  }
  deleteGallery(galleryId: string) {
    console.log('Deleting contact with ID:', galleryId);
    this.apiService.deleteGallery(galleryId).subscribe(
      (response: any) => {
        if (response && response.result) {
          alert(response.message);
          console.log('Gallery deleted successfully:', response);
        }
        // Refresh the contact list after deletion
        this.onLoad();
      },
      (error: any) => {
        console.error('Error deleting contact:', error.message || error);
      },
    );
  }
}
