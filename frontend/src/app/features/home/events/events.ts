import { Component } from '@angular/core';
import { Api } from '../../../services/api';
import { RouterLink } from '@angular/router';
import { CommonModule } from '@angular/common';

@Component({
  selector: 'app-events',
  imports: [RouterLink, CommonModule],
  templateUrl: './events.html',
  styleUrl: './events.scss',
})
export class Events {
  events: any[] = [];
  constructor(private apiService: Api) {}
  ngOnInit() {
    this.getEvents();
  }

  getEvents() {
    this.apiService.getEvents().subscribe({
      next: (response: any) => {
        if (response && response.events) {
          this.events = response.events;
        }
      },
      error(error) {
        console.error(error);
      },
    });
  }
}
