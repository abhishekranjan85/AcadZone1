import { Component, OnInit, Inject, PLATFORM_ID } from '@angular/core';
import { Router, RouterModule } from '@angular/router';
import { CommonModule } from '@angular/common';
import { isPlatformBrowser } from '@angular/common';

@Component({
  selector: 'teacher-dashboard',
  standalone: true,
  imports: [CommonModule, RouterModule],
  templateUrl: './teacher-dashboard.html',
  styleUrls: ['./teacher-dashboard.css']
})
export class TeacherDashboard implements OnInit {
  isSidebarOpen = false;
  username: string = "Teacher";

  constructor(
    private router: Router,
    @Inject(PLATFORM_ID) private platformId: Object
  ) {}

  ngOnInit() {
    if (isPlatformBrowser(this.platformId)) {
      const loggedUser = localStorage.getItem('loggedUser');
      if (loggedUser) {
        try {
          const user = JSON.parse(loggedUser);
          this.username = user.name || "Teacher";
        } catch (e) {
          console.error("Invalid loggedUser in localStorage", e);
        }
      }
    }
  }

  toggleSidebar() {
    this.isSidebarOpen = !this.isSidebarOpen;
  }

  logout() {
    if (isPlatformBrowser(this.platformId)) {
      localStorage.removeItem('loggedUser');
    }
    this.router.navigateByUrl('/');
  }

  navigate(path: string) {
    this.router.navigate([`teacher/${path}`]);
  }
}
