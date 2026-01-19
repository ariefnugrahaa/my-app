import { inject } from '@angular/core';
import { Router, CanActivateFn } from '@angular/router';
import { AuthService } from './services/auth.service';

export const guestGuard: CanActivateFn = (route, state) => {
    const authService = inject(AuthService);
    const router = inject(Router);

    if (authService.isLoggedIn()) {
        // If logged in, redirect to home
        return router.createUrlTree(['/home']);
    }

    // If not logged in, allow access to login page
    return true;
};
