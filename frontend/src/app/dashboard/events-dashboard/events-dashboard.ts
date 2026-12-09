import { Component } from '@angular/core';
import { Api } from '../../services/api';
import { CommonModule } from '@angular/common';
import { ReactiveFormsModule, FormBuilder, Validators } from '@angular/forms';

@Component({
  selector: 'app-events-dashboard',
  imports: [CommonModule, ReactiveFormsModule],
  templateUrl: './events-dashboard.html',
  styleUrl: './events-dashboard.scss',
})
export class EventsDashboard {
  events: any[] = [];
  selectedEvent: any = null;
  id: string = '';
  isEdit: boolean = false;

  constructor(
    private apiService: Api,
    private fb: FormBuilder,
  ) {
    this.selectedEvent = this.fb.group({
      title: ['', Validators.required],
      date: ['', Validators.required],
      shortDescription: ['', Validators.required],
      time: ['', Validators.required],
      location: ['', Validators.required],
      description: ['', Validators.required],
    });
  }

  ngOnInit() {
    this.onLoad();
  }

  // GET ALL EVENTS
  onLoad() {
    this.apiService.getEvents().subscribe(
      (response: any) => {
        console.log('Events fetched successfully:', response);
        if (response && response.events) {
          this.events = response.events;
          console.log('Events fetched successfully:', this.events);
        }
      },
      (error: any) => {
        console.error('Error fetching events:', error);
      },
    );
  }

  // ADD / UPDATE EVENT
  onSubmit() {
    if (this.isEdit) {
      const eventData = this.selectedEvent.value;

      this.apiService.updateEvent(this.id, eventData).subscribe(
        (response: any) => {
          if (response && response.events) {
            console.log('Event updated successfully:', response);
            alert(response.message);
            this.onLoad();
            this.selectedEvent.reset();
            this.isEdit = false;
          }
        },
        (error: any) => {
          console.error('Error updating event:', error.message || error);
        },
      );
    } else {
      const eventData = this.selectedEvent.value;

      this.apiService.addEvent(eventData).subscribe(
        (response: any) => {
          if (response && response.events) {
            console.log('Event added successfully:', response);
            alert('Event added successfully!');
            this.onLoad();
            this.selectedEvent.reset();
          }
        },
        (error: any) => {
          console.error('Error adding event:', error.message || error);
        },
      );
    }
  }

  // EDIT EVENT
  edit(event: any) {
    this.isEdit = true;

    const date = new Date(event.date).toISOString().split('T')[0];
    // Convert 09:00 AM into 09:00
    const time = new Date(`01/01/2000 ${event.time}`)
      .toTimeString()
      .slice(0, 5);

    this.selectedEvent.patchValue({
      title: event.title,
      shortDescription: event.shortDescription,
      date: date,
      time: time,
      location: event.location,
      description: event.description,
    });

    this.id = event._id;
  }

  // DELETE EVENT
  deleteEvent(eventId: string) {
    console.log('Deleting event with ID:', eventId);

    this.apiService.deleteEvent(eventId).subscribe(
      (response: any) => {
        if (response && response.events) {
          alert(response.message);
          console.log('Event deleted successfully:', response);
        }

        this.onLoad();
      },
      (error: any) => {
        console.error('Error deleting event:', error.message || error);
      },
    );
  }
}
