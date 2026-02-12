import { CommonModule } from '@angular/common';
import { Component } from '@angular/core';
import { FormsModule } from '@angular/forms';
import { Router } from '@angular/router';

@Component({
  selector: 'app-login',
  standalone: true,
  imports: [FormsModule, CommonModule],
  templateUrl: './login.html',
  styleUrls: ['./login.css']
})
export class Login {
  activeForm: 'register' | 'login' | 'forgot' = 'register';
  registerObj: registerModel = new registerModel();
  loginObj: loginModel = new loginModel();
  forgotObj: forgotModel = new forgotModel();

  // Added general for messages
  errors: { name?: string; email?: string; password?: string; newPassword?: string; general?: string } = {};

  constructor(private router: Router) {
    // Optionally clear localStorage for fresh testing
    // localStorage.clear();
  }

  toggleForm(form: 'register' | 'login' | 'forgot') {
    this.activeForm = form;
    this.errors = {};
  }

  private isValidEmail(email: string): boolean {
    const emailRegex = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
    return emailRegex.test(email);
  }

  registerForm() {
    this.errors = {};
    let isValid = true;

    const nameRegex = /^[A-Za-z\s]{3,}$/;
    const passwordRegex = /^(?=.*[A-Z])(?=.*\d)[A-Za-z\d@$!%*?&]{6,}$/;

    // Name validation
    if (!this.registerObj.name.trim()) {
      this.errors.name = 'Name is required';
      isValid = false;
    } else if (!nameRegex.test(this.registerObj.name)) {
      this.errors.name = 'Name must have only letters (min 3 chars)';
      isValid = false;
    }

    // Email validation
    if (!this.registerObj.email.trim()) {
      this.errors.email = 'Email is required';
      isValid = false;
    } else if (!this.isValidEmail(this.registerObj.email)) {
      this.errors.email = 'Invalid email format';
      isValid = false;
    }

    // Password validation
    if (!this.registerObj.password.trim()) {
      this.errors.password = 'Password is required';
      isValid = false;
    } else if (!passwordRegex.test(this.registerObj.password)) {
      this.errors.password = 'Must be 6+ chars, include 1 uppercase & 1 number';
      isValid = false;
    }

    if (!isValid) return;

    const users = JSON.parse(localStorage.getItem('users') || '[]');

    // Prevent duplicate email for any role
    if (users.some((u: any) => u.email === this.registerObj.email)) {
      this.errors.email = 'This email is already registered with another role';
      return;
    }

    // Save user
    users.push(this.registerObj);
    localStorage.setItem('users', JSON.stringify(users));

    // Show success message in form
    this.errors.general = 'Registration successful! Please login.';

    // Clear form
    this.registerObj = new registerModel();

    // Directly go to login page
    this.toggleForm('login');
  }

  loginForm() {
    this.errors = {};
    if (!this.loginObj.email || !this.loginObj.password) {
      this.errors.general = 'Email and Password are required';
      return;
    }

    const users = JSON.parse(localStorage.getItem('users') || '[]');
    const isUserExist = users.find(
      (user: registerModel) =>
        user.email === this.loginObj.email &&
        user.password === this.loginObj.password &&
        user.role === this.loginObj.role
    );

    if (isUserExist) {
      this.errors.general = 'Login Successful';
      localStorage.setItem('loggedUser', JSON.stringify(isUserExist));
      localStorage.setItem('username', isUserExist.name);

      if (isUserExist.role === 'student') this.router.navigateByUrl('/student');
      else if (isUserExist.role === 'teacher') this.router.navigateByUrl('/teacher');
      else if (isUserExist.role === 'admin') this.router.navigateByUrl('/admin');
    } else {
      this.errors.general = 'Invalid Email, Password or Role';
    }
  }

  resetPassword() {
    this.errors = {};
    const emailRegex = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
    const passwordRegex = /^(?=.*[A-Z])(?=.*\d)[A-Za-z\d@$!%*?&]{6,}$/;

    // Email validation
    if (!this.forgotObj.email?.trim()) {
      this.errors.email = "Email is required";
    } else if (!emailRegex.test(this.forgotObj.email)) {
      this.errors.email = "Enter a valid email address";
    }

    // Password validation
    if (!this.forgotObj.newPassword?.trim()) {
      this.errors.newPassword = "Password is required";
    } else if (!passwordRegex.test(this.forgotObj.newPassword)) {
      this.errors.newPassword = "Password must be 6+ chars, include 1 uppercase & 1 number";
    }

    if (Object.keys(this.errors).length > 0) return;

    const users = JSON.parse(localStorage.getItem("users") || "[]");
    const userIndex = users.findIndex(
      (u: registerModel) =>
        u.email === this.forgotObj.email && u.role === this.forgotObj.role
    );

    if (userIndex !== -1) {
      users[userIndex].password = this.forgotObj.newPassword;
      localStorage.setItem("users", JSON.stringify(users));
      this.errors.general = "Password reset successfully!";
      this.toggleForm("login");
      this.forgotObj = new forgotModel();
    } else {
      this.errors.email = "Email not found for selected role";
    }
  }
}

export class registerModel {
  name: string;
  email: string;
  password: string;
  role: 'student' | 'teacher' | 'admin';
  constructor() {
    this.name = '';
    this.email = '';
    this.password = '';
    this.role = 'student';
  }
}

export class loginModel {
  email: string;
  password: string;
  role: 'student' | 'teacher' | 'admin';
  constructor() {
    this.email = '';
    this.password = '';
    this.role = 'student';
  }
}

export class forgotModel {
  email: string;
  newPassword: string;
  role: 'student' | 'teacher' | 'admin';
  constructor() {
    this.email = '';
    this.newPassword = '';
    this.role = 'student';
  }
}
