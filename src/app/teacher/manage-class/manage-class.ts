import { Component, OnInit } from '@angular/core';
import { CommonModule } from '@angular/common';
import { FormsModule } from '@angular/forms';
import { HttpClient, HttpClientModule } from '@angular/common/http';

@Component({
  selector: 'app-manage-class',
  standalone: true,
  imports: [CommonModule, FormsModule, HttpClientModule],
  templateUrl: './manage-class.html',
  styleUrls: ['./manage-class.css']
})
export class ManageClass implements OnInit {
  classes: { id: number; name: string; teacher: string }[] = [];
  newClassName: string = "";
  newTeacherName: string = "";

  constructor(private http: HttpClient) {}

  ngOnInit() {
    this.loadClasses();
  }

  loadClasses() {
    // TODO: Change URL to your backend endpoint
    this.http.get<any[]>('http://localhost:3000/api/classes').subscribe(
      (data) => {
        this.classes = data;
      },
      (error) => {
        console.error('Error loading classes', error);
      }
    );
  }

  addClass() {
    if (!this.newClassName || !this.newTeacherName) {
      alert("Please enter class name and teacher name");
      return;
    }

    const classData = {
      name: this.newClassName,
      teacher: this.newTeacherName
    };

    // TODO: Change URL to your backend endpoint
    this.http.post('http://localhost:3000/api/classes', classData).subscribe(
      (response) => {
        console.log('Class added', response);
        this.loadClasses();
        this.newClassName = "";
        this.newTeacherName = "";
      },
      (error) => {
        console.error('Error adding class', error);
      }
    );
  }

  deleteClass(id: number) {
    // TODO: Change URL to your backend endpoint
    this.http.delete(`http://localhost:3000/api/classes/${id}`).subscribe(
      (response) => {
        console.log('Class deleted', response);
        this.loadClasses();
      },
      (error) => {
        console.error('Error deleting class', error);
      }
    );
  }
}
