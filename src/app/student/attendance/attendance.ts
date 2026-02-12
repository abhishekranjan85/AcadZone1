import { Component, OnInit } from '@angular/core';
import { CommonModule } from '@angular/common';
import { FormsModule } from '@angular/forms';

@Component({
  selector: 'app-attendance',
  standalone: true,
  imports: [CommonModule, FormsModule],
  templateUrl: './attendance.html',
  styleUrls: ['./attendance.css']
})
export class Attendance implements OnInit {
  selectedDate: string = "";
  attendanceList: { date: string; day: string; status: string }[] = [];

  ngOnInit() {
    // Initial me blank list
    this.attendanceList = [];
  }

  onDateChange() {
    if (this.selectedDate) {
      const dateObj = new Date(this.selectedDate);
      const dayNames = ["Sunday", "Monday", "Tuesday", "Wednesday", "Thursday", "Friday", "Saturday"];
      this.attendanceList = [
        {
          date: this.selectedDate,
          day: dayNames[dateObj.getDay()],
          status: "" // initially blank
        }
      ];
    } else {
      this.attendanceList = [];
    }
  }
}
