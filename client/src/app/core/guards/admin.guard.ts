import { CanActivateFn, Router } from '@angular/router';
import { inject } from '@angular/core';
import { AuthService } from '../services/auth.service';

export const adminGuard: CanActivateFn = () => {
  const auth = inject(AuthService);
  const router = inject(Router);
  if (!auth.isLoggedIn() || auth.currentUser()?.role !== 'Admin') {
    router.navigate(['/dashboard']);
    return false;
  }
  return true;
};
