import { Injectable } from '@angular/core';
import { Actions, createEffect, ofType } from '@ngrx/effects';
import { login, loginSuccess, loginFailure } from './auth.actions';
import { switchMap, map, catchError, tap } from 'rxjs/operators';
import { of } from 'rxjs';
import { HttpClient, HttpHeaders } from '@angular/common/http';
import { Router } from '@angular/router';

@Injectable()
export class AuthEffects {
  private base = 'http://localhost:3333/api';

  constructor(private actions$: Actions, private http: HttpClient, private router: Router) {}

  login$ = createEffect(() =>
    this.actions$.pipe(
      ofType(login),
      switchMap(({ email, password }) =>
        this.http.post<any>(`${this.base}/auth/login`, { email, password }).pipe(
          switchMap(res => this.http.get<any>(`${this.base}/users/me`, {
            headers: new HttpHeaders({ Authorization: `Bearer ${res.access_token}`})
          }).pipe(
            map(user => loginSuccess({ token: res.access_token, user })),
            tap(()=> this.router.navigateByUrl('/'))
          )),
          catchError(error => of(loginFailure({ error })))
        )
      )
    )
  );
}
