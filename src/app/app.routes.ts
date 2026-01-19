import { Routes } from '@angular/router';
import { authGuard } from './auth.guard';
import { guestGuard } from './guest.guard';
import { Auth0DemoComponent } from './auth0-demo/auth0-demo.component';

export const routes: Routes = [
  {
    path: 'products',
    loadChildren: () => import('./products/products.routes').then(m => m.routes)
  },
  {
    path: 'auth',
    loadComponent: () => import('./auth/auth.component').then((m) => m.AuthComponent),
    canActivate: [guestGuard]
  },
  {
    path: 'home',
    loadComponent: () => import('./home/home.component').then((m) => m.HomeComponent),
    canActivate: [authGuard]
  },
  {
    path: 'users',
    loadComponent: () => import('./users/users.component').then((m) => m.UsersComponent),
    canActivate: [authGuard]
  },
  {
    path: 'rxjs-demo',
    loadComponent: () => import('./rxjs-demo/rxjs-demo.component').then(m => m.RxjsDemoComponent)
  },
  {
    path: 'auth0-demo',
    component: Auth0DemoComponent
  },
  {
    path: '',
    redirectTo: 'home',
    pathMatch: 'full',
  },
];
