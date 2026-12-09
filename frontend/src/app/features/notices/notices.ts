import { Component } from '@angular/core';
import { Api } from '../../services/api';
import { CommonModule } from '@angular/common';

@Component({
  selector: 'app-notices',
  imports: [CommonModule],
  templateUrl: './notices.html',
  styleUrl: './notices.scss',
})
export class Notices {
  notices: any = [];
  selectedNotice = {
    category: 'Sports',
    date: '',
    description: '',
    title: '',
  };
  constructor(private apiService: Api) {}
  ngOnInit() {
    this.getNotices();
  }

  getNotices() {
    this.apiService.getNotices().subscribe({
      next: (response: any) => {
        if (response && response.notice) {
          this.notices = response.notice;
        }
      },
      error(error: any) {
        console.error(error);
      },
    });
  }
  showNotice(notice: any) {
    this.selectedNotice = notice;
  }
}
