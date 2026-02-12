import { Component, OnInit } from '@angular/core';
import { CommonModule } from '@angular/common';
import { FormsModule } from '@angular/forms';
import { RouterModule } from '@angular/router';

@Component({
  selector: 'app-online-exams',
  standalone: true,
  imports: [CommonModule, FormsModule, RouterModule],
  templateUrl: './online-exams.html',
  styleUrls: ['./online-exams.css']
})
export class OnlineExams implements OnInit {
  selectedDate: string = "";
  searchQuery: string = "";
  examList: { date: string; subject: string; teacher: string; resultAvailable: boolean; resultLink?: string }[] = [];
  filteredExams: { date: string; subject: string; teacher: string; resultAvailable: boolean; resultLink?: string }[] = [];

  ngOnInit() {
    this.examList = [
      { date: "2025-09-29", subject: "Mathematics", teacher: "Mr. Sharma", resultAvailable: true, resultLink: "/results/math" },
      { date: "2025-09-29", subject: "Physics", teacher: "Ms. Gupta", resultAvailable: false },
      { date: "2025-09-30", subject: "Chemistry", teacher: "Dr. Singh", resultAvailable: true, resultLink: "/results/chemistry" }
    ];
    this.filteredExams = [...this.examList];
  }

  onDateChange() {
    this.filterExams();
  }

  onSearch() {
    this.filterExams();
  }

  filterExams() {
    this.filteredExams = this.examList.filter(exam => {
      const matchesDate = this.selectedDate ? exam.date === this.selectedDate : true;
      const matchesSearch = this.searchQuery
        ? exam.subject.toLowerCase().includes(this.searchQuery.toLowerCase()) ||
          exam.teacher.toLowerCase().includes(this.searchQuery.toLowerCase())
        : true;
      return matchesDate && matchesSearch;
    });
  }
}
