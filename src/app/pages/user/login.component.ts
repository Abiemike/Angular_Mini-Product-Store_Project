import { Component, OnInit } from '@angular/core';
import {
  FormBuilder,
  FormGroup,
  ReactiveFormsModule,
  Validators,
} from '@angular/forms';
import { CommonModule } from '@angular/common';

@Component({
  selector: 'app-login',
  templateUrl: './login.component.html',
  template: `<app-user></app-user>`,
  imports: [CommonModule, ReactiveFormsModule],
})
export class LoginComponent implements OnInit {
  loginForm!: FormGroup; // Definite assignment assertion

  constructor(private fb: FormBuilder) {}

  ngOnInit() {
    this.loginForm = this.fb.group({
      email: ['', [Validators.required, Validators.email]],
      password: ['', [Validators.required, Validators.minLength(6)]],
    });
  }

  onLogin() {
    if (this.loginForm.valid) {
      console.log('Login Data:', this.loginForm.value);
    }
  }
}
// onSubmit() {
//   if (this.loginForm.valid) {
//     console.log('Login Form Submitted:', this.loginForm.value);
//   }
// }

//role based access control for the login page authGuard can be used to restrict access to the login page
//if the user is not logged in redirect to the login page
//if the user is logged in redirect to the dashboard page
//if the user is an admin redirect to the admin dashboard page
//https://stackblitz.com/edit/stackblitz-starters-u3uxkqwu?file=src%2Fmain.ts
