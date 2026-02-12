import { Component, OnInit } from '@angular/core';
import { CommonModule } from '@angular/common';
import { FormsModule } from '@angular/forms';
import { HttpClient, HttpClientModule } from '@angular/common/http';

@Component({
  selector: 'app-manage-exam',
  standalone: true,
  imports: [CommonModule, FormsModule, HttpClientModule],
  templateUrl: './manage-exam.html',
  styleUrls: ['./manage-exam.css']
})
export class ManageExam implements OnInit {
  exams: { id: number; subject: string; date: string; duration: string }[] = [];
  newSubject: string = "";
  newDate: string = "";
  newDuration: string = "";

  constructor(private http: HttpClient) {}

  ngOnInit() {
    this.loadExams();
  }

  loadExams() {
    // TODO: Change URL to your backend endpoint
    this.http.get<any[]>('http://localhost:3000/api/exams').subscribe(
      (data) => {
        this.exams = data;
      },
      (error) => {
        console.error('Error loading exams', error);
      }
    );
  }

  addExam() {
    if (!this.newSubject || !this.newDate || !this.newDuration) {
      alert("Please fill all exam details");
      return;
    }

    const examData = {
      subject: this.newSubject,
      date: this.newDate,
      duration: this.newDuration
    };

    // TODO: Change URL to your backend endpoint
    this.http.post('http://localhost:3000/api/exams', examData).subscribe(
      (response) => {
        console.log('Exam added', response);
        this.loadExams();
        this.newSubject = "";
        this.newDate = "";
        this.newDuration = "";
      },
      (error) => {
        console.error('Error adding exam', error);
      }
    );
  }

  deleteExam(id: number) {
    // TODO: Change URL to your backend endpoint
    this.http.delete(`http://localhost:3000/api/exams/${id}`).subscribe(
      (response) => {
        console.log('Exam deleted', response);
        this.loadExams();
      },
      (error) => {
        console.error('Error deleting exam', error);
      }
    );
  }
}
