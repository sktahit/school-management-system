import { HttpClient } from '@angular/common/http';
import { Injectable } from '@angular/core';
import { environment } from '../../environments/environment';

@Injectable({
  providedIn: 'root',
})
export class Api {
  constructor(private http: HttpClient) {}
  getNotices() {
    return this.http.get(`${environment.apiUrl}/notice/getAllNotice`);
  }
  getEvents() {
    return this.http.get(`${environment.apiUrl}/event/getAllEvents`);
  }
  getGallery() {
    return this.http.get(`${environment.apiUrl}/gallery/getAllGalleries`);
  }
  getContacts() {
    return this.http.get(`${environment.apiUrl}/contact/getAllContacts`);
  }
  getTeachers() {
    return this.http.get(`${environment.apiUrl}/teacher/get-all-teacher`);
  }
  submitForm(formData: any) {
    return this.http.post(`${environment.apiUrl}/contact`, formData);
  }
  deleteContact(contactId: string) {
    return this.http.delete(
      `${environment.apiUrl}/contact/delete-ById/${contactId}`,
    );
  }
  addGallery(formData: any) {
    return this.http.post(`${environment.apiUrl}/gallery`, formData);
  }
  updateGallery(id: string, formData: any) {
    return this.http.put(
      `${environment.apiUrl}/gallery/updateGallery/${id}`,
      formData,
    );
  }
  deleteGallery(galleryId: string) {
    return this.http.delete(
      `${environment.apiUrl}/gallery/deleteGallery/${galleryId}`,
    );
  }

  addEvent(data: any) {
    return this.http.post(`${environment.apiUrl}/event`, data);
  }

  updateEvent(id: string, data: any) {
    return this.http.put(`${environment.apiUrl}/event/updateEvent/${id}`, data);
  }

  deleteEvent(id: string) {
    return this.http.delete(`${environment.apiUrl}/event/deleteEvent/${id}`);
  }
  // Teacher APIs

  addTeacher(data: any) {
    return this.http.post(`${environment.apiUrl}/teacher`, data);
  }

  updateTeacher(id: string, data: any) {
    return this.http.put(
      `${environment.apiUrl}/teacher/update-teacher/${id}`,
      data,
    );
  }

  deleteTeacher(id: string) {
    return this.http.delete(
      `${environment.apiUrl}/teacher/remove-teacher/${id}`,
    );
  }

  // Notice APIs

  addNotice(data: any) {
    return this.http.post(`${environment.apiUrl}/notice`, data);
  }

  updateNotice(id: string, data: any) {
    return this.http.put(
      `${environment.apiUrl}/notice/updateNotice/${id}`,
      data,
    );
  }

  deleteNotice(id: string) {
    return this.http.delete(`${environment.apiUrl}/notice/deleteNotice/${id}`);
  }
}
