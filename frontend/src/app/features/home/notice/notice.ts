import { Component } from '@angular/core';
import { Api } from '../../../services/api';
import { RouterLink } from '@angular/router';

@Component({
  selector: 'app-notice',
  imports: [RouterLink],
  templateUrl: './notice.html',
  styleUrl: './notice.scss',
})
export class Notice {
  notices = '';
  constructor(private apiService: Api) {}
  ngOnInit() {
    this.getNotices();
  }
  getNotices() {
    this.apiService.getNotices().subscribe({
      next: (response: any) => {
        if (response && response.notice) {
          let noticeArray: any = [];
          response.notice.map((obj: any) => {
            noticeArray.push(obj.title);
          });
          this.notices = noticeArray.join(', ');
        }
      },
      error(error: any) {
        console.error(error);
      },
    });
  }
}
