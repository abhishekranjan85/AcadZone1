import { Component, OnInit } from '@angular/core';
import { CommonModule } from '@angular/common';
import { FormsModule } from '@angular/forms';
import { HttpClient, HttpClientModule } from '@angular/common/http';

@Component({
  selector: 'app-manage-teachers',
  standalone: true,
  imports: [CommonModule, FormsModule, HttpClientModule],
  templateUrl: './manage-teachers.html',
  styleUrls: ['./manage-teachers.css']
})
export class ManageTeachers implements OnInit {
  teachers: any[] = [];
  newTeacher = { name: '', email: '', subject: '' };
  editingTeacher: any = null;

  constructor(private http: HttpClient) {}

  ngOnInit() {
    this.loadTeachers();
  }

  loadTeachers() {
    this.http.get<any[]>('http://localhost:3000/api/teachers').subscribe(
      (data) => {
        this.teachers = data;
      },
      (error) => {
        console.error('Error loading teachers', error);
      }
    );
  }

  addTeacher() {
    if (!this.newTeacher.name || !this.newTeacher.email || !this.newTeacher.subject) {
      alert('Please fill all fields');
      return;
    }

    this.http.post('http://localhost:3000/api/teachers', this.newTeacher).subscribe(
      () => {
        this.loadTeachers();
        this.newTeacher = { name: '', email: '', subject: '' };
      },
      (error) => {
        console.error('Error adding teacher', error);
      }
    );
  }

  editTeacher(teacher: any) {
    this.editingTeacher = { ...teacher };
  }

  updateTeacher() {
    this.http.put(`http://localhost:3000/api/teachers/${this.editingTeacher.id}`, this.editingTeacher).subscribe(
      () => {
        this.loadTeachers();
        this.editingTeacher = null;
      },
      (error) => {
        console.error('Error updating teacher', error);
      }
    );
  }

  deleteTeacher(id: number) {
    this.http.delete(`http://localhost:3000/api/teachers/${id}`).subscribe(
      () => {
        this.loadTeachers();
      },
      (error) => {
        console.error('Error deleting teacher', error);
      }
    );
  }

  cancelEdit() {
    this.editingTeacher = null;
  }
}
