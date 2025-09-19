import { inject } from '@angular/core';
import { CanActivateFn, Router } from '@angular/router';
import { Store } from '@ngrx/store';
import { map } from 'rxjs/operators';

export const authGuard: CanActivateFn = () => {
  const store = inject(Store);
  const router = inject(Router);
  return store.select((s: any) => s.auth.token).pipe(
    map((token: string | null) => {
      if (!token) {
        router.navigateByUrl('/login');
        return false;
      }
      return true;
    })
  );
};
