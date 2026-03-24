import { CommonModule } from '@angular/common';
import { Component, OnInit } from '@angular/core';
import { FormBuilder, FormGroup, ReactiveFormsModule, Validators } from '@angular/forms';
import { AuthService } from '../../services/auth.service';
import {Router, RouterModule} from '@angular/router';

@Component({
  selector: 'app-signup',
  standalone: true,
  imports: [CommonModule, ReactiveFormsModule,RouterModule],
  templateUrl: './signup.component.html',
  styleUrls: ['./signup.component.css']
})
export class SignupComponent implements OnInit {

  signupForm!: FormGroup;
  successMessage: string = '';
  errorMessage: string = '';

  constructor(private fb: FormBuilder, private authService: AuthService, private router: Router) {}

  ngOnInit(): void {
    this.signupForm = this.fb.group({
  name: [
    '',
    [Validators.required, Validators.minLength(3)]
  ],
  email: [
    '',
    [Validators.required, Validators.email]
  ],
  password: [
    '',
    [Validators.required, Validators.minLength(6)]
  ],
  profile: [
    '',
    [Validators.required]
  ],
  role: [
    '',
    Validators.required
  ]
});
  }

  imageBase64: string = '';

  onFileSelected(event: any) {
    const file = event.target.files[0];
    const reader = new FileReader();
    reader.onload = () => {
      this.imageBase64 = reader.result as string;
    };
    reader.readAsDataURL(file);
  }
 onSubmit() {
  if (this.signupForm.valid) {

    const formData = { ...this.signupForm.value, profile: this.imageBase64 };

    this.authService.signup(formData).subscribe({

      next: (res) => {
        this.successMessage = "Account created successfully!";
        this.errorMessage = '';
        this.signupForm.reset();

        setTimeout(() => {
          this.router.navigate(['/login']);
        }, 1500);
      },

      error: (err) => {
        this.successMessage = '';
        this.errorMessage = err?.error?.message || "Signup failed";
      }

    });

  }
}
}