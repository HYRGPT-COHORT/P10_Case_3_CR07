import { CanActivateFn, Router } from '@angular/router';
import { inject } from '@angular/core';

export const roleGuard: CanActivateFn = (route) => {

  const router = inject(Router);

  const role = localStorage.getItem('role');
  const expectedRole = route.data?.['role'];

  if (role === expectedRole) {
    return true;
  } else {
    router.navigate(['/login']);
    return false;
  }
};