import { Component, OnInit } from '@angular/core';
import { Api } from '../../services/api';
import { CommonModule } from '@angular/common';
import { ReactiveFormsModule, FormBuilder, Validators } from '@angular/forms';

interface Notice {
  _id: string;
  title: string;
  description: string;
  date: string;
  category: string;
}

@Component({
  selector: 'app-notice-dashboard',
  imports: [CommonModule, ReactiveFormsModule],
  templateUrl: './notice-dashboard.html',
  styleUrl: './notice-dashboard.scss',
})
export class NoticeDashboard implements OnInit {
  notices: Notice[] = [];

  noticeId: string | null = null;
  isEditMode = false;

  noticeForm;

  constructor(
    private api: Api,
    private fb: FormBuilder,
  ) {
    this.noticeForm = this.fb.group({
      title: ['', Validators.required],
      category: ['', Validators.required],
      description: ['', Validators.required],
      date: ['', Validators.required],
    });
  }

  ngOnInit(): void {
    this.getNotices();
  }

  // GET ALL NOTICES
  getNotices() {
    this.api.getNotices().subscribe({
      next: (response: any) => {
        if (response.notice) {
          this.notices = response.notice;
        }
      },
      error: (error) => {
        console.log('Error fetching notices:', error);
      },
    });
  }

  // OPEN ADD NOTICE MODAL
  addNotice() {
    this.isEditMode = false;
    this.noticeId = null;
    this.noticeForm.reset();
  }

  // POST - ADD NOTICE
  onSubmit() {
    if (this.noticeForm.invalid) {
      this.noticeForm.markAllAsTouched();
      return;
    }

    const data = this.noticeForm.value;

    if (this.isEditMode && this.noticeId) {
      this.updateNotice(this.noticeId, data);
    } else {
      this.createNotice(data);
    }
  }

  createNotice(data: any) {
    this.api.addNotice(data).subscribe({
      next: (response: any) => {
        console.log('Notice added successfully:', response);

        this.getNotices();
        this.noticeForm.reset();
      },
      error: (error: any) => {
        console.log('Error adding notice:', error);
      },
    });
  }

  // OPEN EDIT NOTICE MODAL
  editNotice(notice: Notice) {
    this.isEditMode = true;
    this.noticeId = notice._id;

    this.noticeForm.patchValue({
      title: notice.title,
      category: notice.category,
      description: notice.description,
      date: notice.date.split('T')[0],
    });
  }

  // PUT - UPDATE NOTICE
  updateNotice(id: string, data: any) {
    this.api.updateNotice(id, data).subscribe({
      next: (response: any) => {
        console.log('Notice updated successfully:', response);

        this.getNotices();
        this.noticeForm.reset();
        this.noticeId = null;
        this.isEditMode = false;
      },
      error: (error: any) => {
        console.log('Error updating notice:', error);
      },
    });
  }

  // DELETE NOTICE
  deleteNotice(id: string) {
    const confirmDelete = confirm(
      'Are you sure you want to delete this notice?',
    );

    if (!confirmDelete) {
      return;
    }

    this.api.deleteNotice(id).subscribe({
      next: (response: any) => {
        console.log('Notice deleted successfully:', response);
        this.getNotices();
      },
      error: (error: any) => {
        console.log('Error deleting notice:', error);
      },
    });
  }
}
