import { Component, OnInit } from '@angular/core';
import { DashboardService, User } from '../services/dashboard.service';
import { CommonModule } from '@angular/common';
import { ReactiveFormsModule } from '@angular/forms';
import { MatButtonModule } from '@angular/material/button';
import { MatProgressSpinnerModule } from '@angular/material/progress-spinner';
import { PasswordMaskPipe } from '../pipes/password-mask.pipe';

@Component({
  selector: 'app-dashboard',
  templateUrl: './dashboard.component.html',
  imports: [
    CommonModule,
    ReactiveFormsModule,
    MatButtonModule,
    MatProgressSpinnerModule,
    PasswordMaskPipe,
  ],
  styleUrls: ['./dashboard.component.css'],
})
export class DashboardComponent implements OnInit {
  users: User[] = [];
  isLoading = true;
  errorMessage = '';
  userCount = 0;

  constructor(private dashboardService: DashboardService) {}

  ngOnInit(): void {
    this.loadUsers();
  }

  loadUsers(): void {
    this.dashboardService.getAllUsers().subscribe({
      next: (users) => {
        this.users = users;
        this.userCount = users.length;
        this.isLoading = false;
      },
      error: (err) => {
        this.errorMessage = 'Failed to load users. Please try again later.';
        this.isLoading = false;
      },
    });
  }

  refreshUsers(): void {
    this.isLoading = true;
    this.errorMessage = '';
    this.loadUsers();
  }
}
