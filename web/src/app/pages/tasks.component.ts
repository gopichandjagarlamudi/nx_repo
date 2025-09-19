import { Component, OnInit } from '@angular/core';
import { CommonModule } from '@angular/common';
import { Store } from '@ngrx/store';
import { FormsModule } from '@angular/forms';
import { loadTasks, createTask, updateTask, deleteTask } from '../state/tasks/tasks.actions';

@Component({
  standalone: true,
  selector: 'app-tasks',
  imports: [CommonModule, FormsModule],
  template: `
  <div class="topbar">
    <div>Secure Tasks</div>
    <div>Role: {{role || '—'}}</div>
    <button (click)="logout()">Logout</button>
  </div>

  <div class="new" *ngIf="role==='ADMIN' || role==='MANAGER'">
    <h3>Create Task</h3>
    <input placeholder="Title" [(ngModel)]="newTitle"/>
    <input placeholder="Description" [(ngModel)]="newDesc"/>
    <input placeholder="Assignee ID (optional)" type="number" [(ngModel)]="assigneeId"/>
    <button (click)="add()">Add</button>
  </div>

  <h3>Tasks</h3>
  <div class="task" *ngFor="let t of tasks">
    <div class="row">
      <b>#{{t.id}}</b> {{t.title}} — <i>{{t.status}}</i>
      <span class="spacer"></span>
      <button *ngIf="role==='ADMIN'" (click)="remove(t.id)">Delete</button>
    </div>
    <div class="row">
      <input [(ngModel)]="t.title"/>
      <input [(ngModel)]="t.description"/>
      <select [(ngModel)]="t.status">
        <option>OPEN</option>
        <option>IN_PROGRESS</option>
        <option>DONE</option>
      </select>
      <button (click)="save(t)">Save</button>
    </div>
    <div class="small">Assignee ID: {{t.assignee?.id || '—'}}</div>
  </div>
  `,
  styles: [`
    .topbar{display:flex;gap:16px;align-items:center;justify-content:space-between;padding:10px;border-bottom:1px solid #eee}
    .spacer{flex:1}
    .new{margin:16px 0;padding:12px;border:1px dashed #ddd}
    .task{padding:10px;border:1px solid #eee;border-radius:8px;margin-bottom:10px}
    .row{display:flex;gap:8px;align-items:center}
    input, select{padding:6px}
    button{padding:6px 10px}
    .small{opacity:.7;margin-top:4px}
  `]
})
export class TasksComponent implements OnInit {
  tasks:any[] = [];
  role:string|undefined;
  newTitle=''; newDesc=''; assigneeId:number|undefined;

  constructor(private store: Store<any>) {}

  ngOnInit() {
    this.store.select(s => s.auth.user).subscribe(u => this.role = u?.role);
    this.store.select(s => s.tasks.list).subscribe(list => this.tasks = list);
    this.store.dispatch(loadTasks());
  }

  add() {
    this.store.dispatch(createTask({ title: this.newTitle, description: this.newDesc, assigneeId: this.assigneeId }));
    this.newTitle=''; this.newDesc=''; this.assigneeId=undefined;
  }

  save(t:any) {
    this.store.dispatch(updateTask({ id: t.id, changes: { title:t.title, description:t.description, status:t.status } }));
  }

  remove(id:number) {
    this.store.dispatch(deleteTask({ id }));
  }

  logout() {
    localStorage.removeItem('token');
    location.href='/login';
  }
}
