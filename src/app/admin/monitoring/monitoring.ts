import { Component, OnInit } from '@angular/core';
import { CommonModule } from '@angular/common';
import { HttpClient, HttpClientModule } from '@angular/common/http';

@Component({
  selector: 'app-monitoring',
  standalone: true,
  imports: [CommonModule, HttpClientModule],
  templateUrl: './monitoring.html',
  styleUrls: ['./monitoring.css']
})
export class Monitoring implements OnInit {
  logs: any[] = [];

  constructor(private http: HttpClient) {}

  ngOnInit() {
    this.loadLogs();
  }

  loadLogs() {
    this.http.get<any[]>('http://localhost:3000/api/monitoring').subscribe(
      (data) => {
        this.logs = data;
      },
      (error) => {
        console.error('Error loading monitoring logs', error);
      }
    );
  }
}
