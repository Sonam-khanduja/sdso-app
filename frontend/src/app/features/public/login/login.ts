import { Component, OnInit } from '@angular/core';

interface LoginForm {
  Email: string;
  password: string;
  captchaInput: string;
  rememberMe: boolean;
}

@Component({
  selector: 'app-login',
  standalone: true,

  templateUrl: './login.html',
  styleUrl: './login.scss',
})
export class Login implements OnInit {
  form: LoginForm = {
    Email: '',
    password: '',
    captchaInput: '',
    rememberMe: false,
  };

  showPassword  = false;
  isSubmitting  = false;
  errorMessage  = '';
  captchaText   = '';
  captchaError  = false;
  currentYear   = new Date().getFullYear();

  // Characters used — no ambiguous chars like 0/O, 1/l/I
  private readonly CHARS = 'ABCDEFGHJKLMNPQRSTUVWXYZabcdefghjkmnpqrstuvwxyz23456789';

  ngOnInit(): void {
    this.generateCaptcha();
  }

  generateCaptcha(): void {
    let result = '';
    for (let i = 0; i < 6; i++) {
      result += this.CHARS.charAt(Math.floor(Math.random() * this.CHARS.length));
    }
    this.captchaText = result;
    this.form.captchaInput = '';
    this.captchaError = false;
  }

  togglePassword(): void {
    this.showPassword = !this.showPassword;
  }

  onSubmit(): void {
    this.errorMessage = '';
    this.captchaError = false;

    if (!this.form.Email.trim() || !this.form.password.trim()) {
      this.errorMessage = 'Please enter both Email and Password.';
      return;
    }

    // CAPTCHA validation (frontend check only — backend will re-validate)
    if (this.form.captchaInput.trim() !== this.captchaText) {
      this.captchaError = true;
      this.generateCaptcha();
      return;
    }

    this.isSubmitting = true;

    // TODO: replace with actual auth service call
    // this.authService.login(this.form).subscribe(...)
    setTimeout(() => {
      this.isSubmitting = false;
      this.generateCaptcha();
      // this.router.navigate(['/dashboard']);
    }, 1200);
  }
}
