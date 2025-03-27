import { Component } from '@angular/core';
import { UsersService } from '../services/user.service';
import { FormControl, FormGroup, Validators } from '@angular/forms';

export interface User {
  id: number;
  username: string;
  email: string;
  password: string;
}
@Component({
  selector: 'app-user',
  template: `
    <button class="btn btn-primary">Signup</button>
    <button class="btn btn-primary">Login</button>
    <button class="btn btn-primary">Logout</button>
    <!--add a form to add a new product-->
  `,
})
export class UserPage {
  signupForm = new FormGroup({
    username: new FormControl('', [Validators.required]),
    email: new FormControl('', [Validators.required, Validators.email]),
    password: new FormControl('', [Validators.required, Validators.minLength(6)]),
  });
  loginForm = new FormGroup({
    email: new FormControl('', [Validators.required, Validators.email]),
    password: new FormControl('', [Validators.required, Validators.minLength(6)]),
  });
  constructor(private userService: UsersService) {}
  onSignup() {
    if (this.signupForm.valid) {
      console.log('Signup Form Submitted:', this.signupForm.value);
    }
  }
  onLogin() {
    if (this.loginForm.valid) {
      console.log('Login Form Submitted:', this.loginForm.value);
    }
  }
}
