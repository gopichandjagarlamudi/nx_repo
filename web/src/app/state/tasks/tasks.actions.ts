import { createAction, props } from '@ngrx/store';

export const loadTasks = createAction('[Tasks] Load');
export const setTasks = createAction('[Tasks] Set', props<{ list:any[] }>());

export const createTask = createAction('[Tasks] Create', props<{ title:string; description?:string; assigneeId?:number }>());
export const updateTask = createAction('[Tasks] Update', props<{ id:number; changes:any }>());
export const deleteTask = createAction('[Tasks] Delete', props<{ id:number }>());
