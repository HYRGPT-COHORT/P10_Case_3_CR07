import { Component } from '@angular/core';
import { FormsModule } from '@angular/forms';
import { CommonModule } from '@angular/common';
import { AuthService } from '../../services/auth.service';
import { Router, RouterLink, RouterModule } from '@angular/router';

@Component({
  selector: 'app-login',
  standalone: true,
  imports: [CommonModule, FormsModule, RouterModule, RouterLink],
  templateUrl: './login.component.html',
  styleUrls: ['./login.component.css']
})
export class LoginComponent {

  email: string = '';
  password: string = '';
  role: string = '';
  name: string = '';

  errorMessage: string = '';

  constructor(private authService: AuthService, private router: Router) {}

  onSubmit(form: any) {
    if (form.valid) {

      const data = {
        name: this.name,
        email: this.email,
        password: this.password,
        role: this.role
      };

      this.authService.login(data).subscribe({
        next: (res: any) => {

          const user = {
            userId: res.userId,
            name: res.name,
            email: res.email,
            profile: res.profile,
            role: res.role
          };

    
          localStorage.setItem('user', JSON.stringify(user));

          // (Optional) keep these if you still need them
          localStorage.setItem('userId', res.userId.toString());
          localStorage.setItem('role', res.role.toString());

          // ✅ Routing
          if (res.role == 0) {
            this.router.navigate(['/project-owner']);
          } else if (res.role == 1) {
            this.router.navigate(['/assignee-dashboard']);
          }

        },
        error: (err) => {
          this.errorMessage = err?.error || "Login failed";
        }
      });

    }
  }
}