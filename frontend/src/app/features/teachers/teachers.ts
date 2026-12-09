import { Component } from '@angular/core';
import { Api } from '../../services/api';

interface Teacher {
  _id: string;
  name: string;
  subject: string;
  designation: string;
  bio: string;
  image: string;
}

@Component({
  selector: 'app-teachers',
  imports: [],
  templateUrl: './teachers.html',
  styleUrl: './teachers.scss',
})
export class Teachers {
  teachers: Teacher[] = [];
  constructor(private apiService: Api) {}

  ngOnInit() {
    this.getTeachers();
  }
  getTeachers() {
    this.apiService.getTeachers().subscribe({
      next: (response: any) => {
        // console.log('Teachers:', response);
        if (response && response.teacher) {
          this.teachers = response.teacher;
          console.log(typeof this.teachers);
          console.log('Teachers:', this.teachers);
        }
      },
      error: (error: any) => {
        console.error(error);
      },
    });
  }
  error(error: any) {
    console.error(error);
  }
}
