import { createReducer, on } from '@ngrx/store';
import { loginSuccess } from './auth.actions';

export interface AuthState {
  token: string | null;
  user: any | null;
}
const initial: AuthState = {
  token: localStorage.getItem('token'),
  user: (()=>{
    const raw = localStorage.getItem('user');
    try { return raw ? JSON.parse(raw) : null; } catch { return null; }
  })(),
};

export const authReducer = createReducer(initial,
  on(loginSuccess, (state, { token, user }) => {
    localStorage.setItem('token', token);
    localStorage.setItem('user', JSON.stringify(user));
    return { ...state, token, user };
  }),
);
