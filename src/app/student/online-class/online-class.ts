import { Component, OnInit } from '@angular/core';
import { CommonModule } from '@angular/common';
import { FormsModule } from '@angular/forms';

@Component({
  selector: 'app-online-class',
  standalone: true,
  imports: [CommonModule, FormsModule],
  templateUrl: './online-class.html',
  styleUrls: ['./online-class.css']
})
export class OnlineClass implements OnInit {
  selectedDate: string = "";
  searchQuery: string = "";
  classList: { date: string; day: string; subject: string; teacher: string; link: string }[] = [];
  filteredClasses: { date: string; day: string; subject: string; teacher: string; link: string }[] = [];

  ngOnInit() {
    // Example data — backend se replace karo
    this.classList = [
      { date: "2025-09-29", day: "Monday", subject: "Mathematics", teacher: "Mr. Sharma", link: "https://zoom.us/math" },
      { date: "2025-09-29", day: "Monday", subject: "Physics", teacher: "Ms. Gupta", link: "https://zoom.us/physics" },
      { date: "2025-09-30", day: "Tuesday", subject: "Chemistry", teacher: "Dr. Singh", link: "https://zoom.us/chemistry" }
    ];

    this.filteredClasses = [...this.classList];
  }

  onDateChange() {
    this.filterClasses();
  }

  onSearch() {
    this.filterClasses();
  }

  filterClasses() {
    this.filteredClasses = this.classList.filter(cls => {
      const matchesDate = this.selectedDate ? cls.date === this.selectedDate : true;
      const matchesSearch = this.searchQuery
        ? cls.subject.toLowerCase().includes(this.searchQuery.toLowerCase()) ||
          cls.teacher.toLowerCase().includes(this.searchQuery.toLowerCase())
        : true;
      return matchesDate && matchesSearch;
    });
  }
}
