import { createReducer, on } from '@ngrx/store';
import { setTasks } from './tasks.actions';

export interface TasksState {
  list: any[];
}
const initial: TasksState = { list: [] };

export const tasksReducer = createReducer(initial,
  on(setTasks, (s, { list }) => ({ ...s, list })),
);
