import { Routes } from '@angular/router';
import { StudentDashboard } from './student-dashboard/student-dashboard';
import { TeacherDashboard } from './teacher-dashboard/teacher-dashboard';
import { AdminDashboard } from './admin-dashboard/admin-dashboard';
import { Login } from './login/login';
import { Attendance } from './student/attendance/attendance';
import { OnlineClass } from './student/online-class/online-class';
import { OnlineExams } from './student/online-exams/online-exams';
import { Elibrary } from './student/elibrary/elibrary';
import { ManageAttendance } from './teacher/manage-attendance/manage-attendance';
import { ManageClass } from './teacher/manage-class/manage-class';
import { ManageExam } from './teacher/manage-exam/manage-exam';
import { UploadBooks } from './teacher/upload-books/upload-books';
import { ManageStudents } from './admin/manage-students/manage-students';
import { ManageTeachers } from './admin/manage-teachers/manage-teachers';
import { Reports } from './admin/reports/reports';
import { Monitoring } from './admin/monitoring/monitoring';


export const routes: Routes = [
  { path: '', redirectTo: 'login', pathMatch: 'full' },
  { path: 'login', component: Login },
  { path: 'student', component: StudentDashboard },
  { path: 'teacher', component: TeacherDashboard },
  { path: 'admin', component: AdminDashboard },

  // student
  { path: 'student/attendance', component: Attendance },
  { path: 'student/online-class', component: OnlineClass },
  { path: 'student/online-exams', component: OnlineExams },
  { path: 'student/elibrary', component: Elibrary },

  // teacher
  { path: 'teacher/manage-attendance', component: ManageAttendance },
  { path: 'teacher/manage-class', component: ManageClass },
  { path: 'teacher/manage-exam', component: ManageExam },
  { path: 'teacher/upload-books', component: UploadBooks },


  // admin
  { path: 'admin/manage-students', component: ManageStudents },
  { path: 'admin/manage-teachers', component: ManageTeachers },
  { path: 'admin/reports', component: Reports },
  { path: 'admin/monitoring', component: Monitoring },
];
