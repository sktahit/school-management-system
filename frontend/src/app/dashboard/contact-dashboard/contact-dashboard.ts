import { Component } from '@angular/core';
import { Api } from '../../services/api';
import { CommonModule } from '@angular/common';

@Component({
  selector: 'app-contact-dashboard',
  imports: [CommonModule],
  templateUrl: './contact-dashboard.html',
  styleUrl: './contact-dashboard.scss',
})
export class ContactDashboard {
  contacts: any[] = [];
  selectedContact = {
    name: '',
    email: '',
    phone: null,
    message: '',
    subject: '',
  };
  constructor(private apiService: Api) {}
  ngOnInit() {
    this.onLoad();
  }
  onLoad() {
    this.apiService.getContacts().subscribe(
      (response: any) => {
        // Handle the response data as needed
        if (response && response.contacts) {
          this.contacts = response.contacts;
          console.log('Contacts fetched successfully:', this.contacts);
        }
      },
      (error: any) => {
        console.error('Error fetching contacts:', error);
      },
    );
  }
  viewContact(contact: any) {
    this.selectedContact = { ...contact };
    console.log('Viewing contact:', this.selectedContact);
  }
  deleteContact(contactId: string) {
    console.log('Deleting contact with ID:', contactId);
    this.apiService.deleteContact(contactId).subscribe(
      (response: any) => {
        console.log('Contact deleted successfully:', response);
        // Refresh the contact list after deletion
        this.onLoad();
      },
      (error: any) => {
        console.error('Error deleting contact:', error.message || error);
      },
    );
  }
}
