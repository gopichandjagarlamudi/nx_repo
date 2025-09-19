import { Injectable } from '@angular/core';
import { Actions, createEffect, ofType } from '@ngrx/effects';
import { createTask, deleteTask, loadTasks, setTasks, updateTask } from './tasks.actions';
import { switchMap, map, withLatestFrom } from 'rxjs/operators';
import { HttpClient, HttpHeaders } from '@angular/common/http';
import { Store } from '@ngrx/store';

@Injectable()
export class TasksEffects {
  private base = 'http://localhost:3333/api';

  constructor(private actions$: Actions, private http: HttpClient, private store: Store<any>) {}

  private headers() {
    const token = localStorage.getItem('token') || '';
    return { headers: new HttpHeaders({ Authorization: `Bearer ${token}` }) };
  }

  load$ = createEffect(() =>
    this.actions$.pipe(ofType(loadTasks), switchMap(() =>
      this.http.get<any[]>(`${this.base}/tasks`, this.headers()).pipe(map(list => setTasks({ list })))
    ))
  );

  create$ = createEffect(() =>
    this.actions$.pipe(ofType(createTask), switchMap(({ title, description, assigneeId }) =>
      this.http.post(`${this.base}/tasks`, { title, description, assigneeId }, this.headers())
        .pipe(map(()=> loadTasks()))
    ))
  );

  update$ = createEffect(() =>
    this.actions$.pipe(ofType(updateTask), switchMap(({ id, changes }) =>
      this.http.patch(`${this.base}/tasks/${id}`, changes, this.headers())
        .pipe(map(()=> loadTasks()))
    ))
  );

  delete$ = createEffect(() =>
    this.actions$.pipe(ofType(deleteTask), switchMap(({ id }) =>
      this.http.delete(`${this.base}/tasks/${id}`, this.headers())
        .pipe(map(()=> loadTasks()))
    ))
  );
}
