import { Component } from '@angular/core';

@Component({
  selector: 'app-footer',
  template: `
    <div class="alert alert-primary" role="alert">
      <i class="bi bi-c-circle-fill"></i> Copyright &copy; 2023 My Store App
    </div>
    <div class="alert alert-secondary" role="alert">
      <a href="#">Privacy Policy</a>
      <a href="#">Terms of Service</a>
    </div>
  `,
})
export class FooterComponent {}
