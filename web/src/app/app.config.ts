import { ApplicationConfig, importProvidersFrom } from '@angular/core';
import { provideRouter, withInMemoryScrolling } from '@angular/router';
import { routes } from './app.routes';
import { HttpClientModule, HTTP_INTERCEPTORS } from '@angular/common/http';
import { provideStore } from '@ngrx/store';
import { provideEffects } from '@ngrx/effects';
import { authReducer } from './state/auth/auth.reducer';
import { AuthEffects } from './state/auth/auth.effects';
import { tasksReducer } from './state/tasks/tasks.reducer';
import { TasksEffects } from './state/tasks/tasks.effects';
import { StoreDevtoolsModule } from '@ngrx/store-devtools';

export const appConfig: ApplicationConfig = {
  providers: [
    provideRouter(routes, withInMemoryScrolling({scrollPositionRestoration: 'enabled'})),
    importProvidersFrom(HttpClientModule, StoreDevtoolsModule.instrument({ maxAge: 25 })),
    provideStore({ auth: authReducer, tasks: tasksReducer }),
    provideEffects([AuthEffects, TasksEffects]),
  ],
};
