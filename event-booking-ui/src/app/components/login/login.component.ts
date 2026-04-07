import { Component } from '@angular/core';
import { FormBuilder, Validators } from '@angular/forms';
import { Router } from '@angular/router';
import { MatSnackBar } from '@angular/material/snack-bar';
import { AuthService } from '../../services/auth.service';

@Component({
  selector: 'app-login',
  templateUrl: './login.component.html',
  styleUrls: ['./login.component.scss']
})
export class LoginComponent {
  mode: 'login' | 'register' = 'login';
  loading = false;

  form = this.fb.group({
    username: ['', Validators.required],
    password: ['', [Validators.required, Validators.minLength(6)]],
    is_admin: [false],
  });

  constructor(
    private fb: FormBuilder,
    private auth: AuthService,
    private router: Router,
    private snack: MatSnackBar
  ) {}

  submit() {
    if (this.form.invalid) return;
    this.loading = true;
    const { username, password, is_admin } = this.form.value;

    const req = this.mode === 'login'
      ? this.auth.login(username!, password!)
      : this.auth.register({ username, password, is_admin });

    req.subscribe({
      next: () => {
        this.auth.fetchMe().subscribe(() => {
          this.router.navigate(['/calendar']);
        });
      },
      error: (err) => {
        this.loading = false;
        const msg = err.error?.detail || err.error?.username?.[0] || 'Something went wrong';
        this.snack.open(msg, 'Close', { duration: 3000 });
      }
    });
  }

  toggle() {
    this.mode = this.mode === 'login' ? 'register' : 'login';
    this.form.reset();
  }
}
