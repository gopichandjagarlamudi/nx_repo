import { Component } from '@angular/core';
import { Store } from '@ngrx/store';
import { FormsModule } from '@angular/forms';
import { CommonModule } from '@angular/common';
import { login } from '../state/auth/auth.actions';

@Component({
  standalone: true,
  selector: 'app-login',
  imports: [CommonModule, FormsModule],
  template: \`
  <div class="auth">
    <h2>Login</h2>
    <form (ngSubmit)="onSubmit()">
      <label>Email
        <input [(ngModel)]="email" name="email" type="email" required />
      </label>
      <label>Password
        <input [(ngModel)]="password" name="password" type="password" required />
      </label>
      <button type="submit">Sign In</button>
    </form>
    <p class="hint">Try admin@demo.io, Admin@123</p>
  </div>
  \`,
  styles: [\`
    .auth{max-width:360px;margin:40px auto;padding:20px;border:1px solid #eee;border-radius:8px}
    label{display:block;margin:8px 0}
    input{width:100%;padding:8px}
    button{margin-top:8px;padding:8px 12px}
    .hint{opacity:.7;margin-top:8px}
  \`]
})
export class LoginComponent {
  email = '';
  password = '';
  constructor(private store: Store) {}
  onSubmit() {
    this.store.dispatch(login({ email: this.email, password: this.password }));
  }
}
