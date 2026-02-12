import { Component, OnInit } from '@angular/core';
import { CommonModule } from '@angular/common';
import { FormsModule } from '@angular/forms';
import { HttpClient, HttpClientModule } from '@angular/common/http';

@Component({
  selector: 'app-manage-attendance',
  standalone: true,
  imports: [CommonModule, FormsModule, HttpClientModule],
  templateUrl: './manage-attendance.html',
  styleUrls: ['./manage-attendance.css']
})
export class ManageAttendance implements OnInit {
  selectedDate: string = "";
  students: { rollNo: number; name: string; present: boolean }[] = [];

  constructor(private http: HttpClient) {}

  ngOnInit() {
    // Backend se student list load karo
    this.loadStudents();
  }

  loadStudents() {
    // TODO: Change URL to your backend endpoint
    this.http.get<any[]>('http://localhost:3000/api/students').subscribe(
      (data) => {
        this.students = data.map(student => ({
          rollNo: student.rollNo,
          name: student.name,
          present: false
        }));
      },
      (error) => {
        console.error('Error loading students', error);
      }
    );
  }

  saveAttendance() {
    if (!this.selectedDate) {
      alert("Please select a date first!");
      return;
    }

    const attendanceData = {
      date: this.selectedDate,
      attendance: this.students
    };

    // TODO: Change URL to your backend endpoint
    this.http.post('http://localhost:3000/api/attendance', attendanceData).subscribe(
      (response) => {
        console.log('Attendance saved', response);
        alert("Attendance saved successfully!");
      },
      (error) => {
        console.error('Error saving attendance', error);
        alert("Error saving attendance!");
      }
    );
  }
}
