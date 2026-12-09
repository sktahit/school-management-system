import { Component, OnInit } from '@angular/core';
import { Api } from '../../services/api';
import { CommonModule } from '@angular/common';
import { ReactiveFormsModule, FormBuilder, Validators } from '@angular/forms';

interface Teacher {
  _id: string;
  name: string;
  subject: string;
  designation: string;
  bio: string;
  image: string;
}

@Component({
  selector: 'app-teachers-dashboard',
  imports: [CommonModule, ReactiveFormsModule],
  templateUrl: './teachers-dashboard.html',
  styleUrl: './teachers-dashboard.scss',
})
export class TeachersDashboard implements OnInit {
  teachers: Teacher[] = [];

  teacherId: string | null = null;
  isEditMode = false;

  teacherForm;

  constructor(
    private api: Api,
    private fb: FormBuilder,
  ) {
    this.teacherForm = this.fb.group({
      name: ['', Validators.required],
      subject: ['', Validators.required],
      designation: ['', Validators.required],
      image: ['', Validators.required],
      bio: ['', Validators.required],
    });
  }

  ngOnInit(): void {
    this.getTeachers();
  }

  // GET ALL TEACHERS
  getTeachers() {
    this.api.getTeachers().subscribe({
      next: (response: any) => {
        if (response.teacher) {
          this.teachers = response.teacher;
        }
      },
      error: (error) => {
        console.log('Error fetching teachers:', error);
      },
    });
  }

  // OPEN ADD TEACHER MODAL
  addTeacher() {
    this.isEditMode = false;
    this.teacherId = null;
    this.teacherForm.reset();
  }

  // POST - ADD TEACHER
  onSubmit() {
    if (this.teacherForm.invalid) {
      this.teacherForm.markAllAsTouched();
      return;
    }

    const data = this.teacherForm.value;

    if (this.isEditMode && this.teacherId) {
      this.updateTeacher(this.teacherId, data);
    } else {
      this.createTeacher(data);
    }
  }

  createTeacher(data: any) {
    this.api.addTeacher(data).subscribe({
      next: (response: any) => {
        console.log('Teacher added successfully:', response);

        this.getTeachers();
        this.teacherForm.reset();
      },
      error: (error) => {
        console.log('Error adding teacher:', error);
      },
    });
  }

  // OPEN EDIT TEACHER MODAL
  editTeacher(teacher: Teacher) {
    this.isEditMode = true;
    this.teacherId = teacher._id;

    this.teacherForm.patchValue({
      name: teacher.name,
      subject: teacher.subject,
      designation: teacher.designation,
      image: teacher.image,
      bio: teacher.bio,
    });
  }

  // PUT - UPDATE TEACHER
  updateTeacher(id: string, data: any) {
    this.api.updateTeacher(id, data).subscribe({
      next: (response: any) => {
        console.log('Teacher updated successfully:', response);

        this.getTeachers();
        this.teacherForm.reset();
        this.teacherId = null;
        this.isEditMode = false;
      },
      error: (error) => {
        console.log('Error updating teacher:', error);
      },
    });
  }

  // DELETE TEACHER
  deleteTeacher(id: string) {
    const confirmDelete = confirm(
      'Are you sure you want to delete this teacher?',
    );

    if (!confirmDelete) {
      return;
    }

    this.api.deleteTeacher(id).subscribe({
      next: (response: any) => {
        console.log('Teacher deleted successfully:', response);
        this.getTeachers();
      },
      error: (error: any) => {
        console.log('Error deleting teacher:', error);
      },
    });
  }
}
