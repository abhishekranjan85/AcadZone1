import { Component, OnInit } from '@angular/core';
import { Router, RouterModule } from '@angular/router';
import { CommonModule } from '@angular/common';

@Component({
  selector: 'admin-dashboard',
  standalone: true,
  imports: [CommonModule, RouterModule],
  templateUrl: './admin-dashboard.html',
  styleUrls: ['./admin-dashboard.css']
})
export class AdminDashboard implements OnInit {
  isSidebarOpen = false;
  username: string = "Admin";

  constructor(private router: Router) {}

  ngOnInit() {
    if (typeof window !== 'undefined' && typeof localStorage !== 'undefined') {
      const loggedUser = localStorage.getItem('loggedUser');
      if (loggedUser) {
        const user = JSON.parse(loggedUser);
        this.username = user.name || "Admin";
      }
    }
  }

  toggleSidebar() {
    this.isSidebarOpen = !this.isSidebarOpen;
  }

  logout() {
    if (typeof window !== 'undefined' && typeof localStorage !== 'undefined') {
      localStorage.removeItem('loggedUser');
    }
    this.router.navigateByUrl('/');
  }

  navigate(path: string) {
    this.router.navigate([`admin/${path}`]);
  }
}
