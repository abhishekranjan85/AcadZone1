import { Component, OnInit } from '@angular/core';
import { CommonModule } from '@angular/common';
import { FormsModule } from '@angular/forms';
import { HttpClient, HttpClientModule } from '@angular/common/http';

@Component({
  selector: 'app-manage-students',
  standalone: true,
  imports: [CommonModule, FormsModule, HttpClientModule],
  templateUrl: './manage-students.html',
  styleUrls: ['./manage-students.css']
})
export class ManageStudents implements OnInit {
  students: any[] = [];
  newStudent = { name: '', email: '', course: '' };
  editingStudent: any = null;

  constructor(private http: HttpClient) {}

  ngOnInit() {
    this.loadStudents();
  }

  loadStudents() {
    this.http.get<any[]>('http://localhost:3000/api/students').subscribe(
      (data) => {
        this.students = data;
      },
      (error) => {
        console.error('Error loading students', error);
      }
    );
  }

  addStudent() {
    if (!this.newStudent.name || !this.newStudent.email || !this.newStudent.course) {
      alert('Please fill all fields');
      return;
    }

    this.http.post('http://localhost:3000/api/students', this.newStudent).subscribe(
      () => {
        this.loadStudents();
        this.newStudent = { name: '', email: '', course: '' };
      },
      (error) => {
        console.error('Error adding student', error);
      }
    );
  }

  editStudent(student: any) {
    this.editingStudent = { ...student };
  }

  updateStudent() {
    this.http.put(`http://localhost:3000/api/students/${this.editingStudent.id}`, this.editingStudent).subscribe(
      () => {
        this.loadStudents();
        this.editingStudent = null;
      },
      (error) => {
        console.error('Error updating student', error);
      }
    );
  }

  deleteStudent(id: number) {
    this.http.delete(`http://localhost:3000/api/students/${id}`).subscribe(
      () => {
        this.loadStudents();
      },
      (error) => {
        console.error('Error deleting student', error);
      }
    );
  }

  cancelEdit() {
    this.editingStudent = null;
  }
}
