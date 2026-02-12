import { Component, OnInit } from '@angular/core';
import { CommonModule } from '@angular/common';
import { HttpClient, HttpClientModule } from '@angular/common/http';
import { FormsModule } from '@angular/forms';

@Component({
  selector: 'app-reports',
  standalone: true,
  imports: [CommonModule, HttpClientModule, FormsModule],
  templateUrl: './reports.html',
  styleUrls: ['./reports.css']
})
export class Reports implements OnInit {
  reportType: string = '';
  startDate: string = '';
  endDate: string = '';
  reports: any[] = [];

  constructor(private http: HttpClient) {}

  ngOnInit() {}

  generateReport() {
    if (!this.reportType || !this.startDate || !this.endDate) {
      alert('Please select report type and date range');
      return;
    }

    const params = {
      type: this.reportType,
      startDate: this.startDate,
      endDate: this.endDate
    };

    this.http.get<any[]>('http://localhost:3000/api/reports', { params }).subscribe(
      (data) => {
        this.reports = data;
      },
      (error) => {
        console.error('Error fetching reports', error);
      }
    );
  }
}
