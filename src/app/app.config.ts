import { ApplicationConfig } from '@angular/core';
import { provideRouter } from '@angular/router';
import { routes } from './app.routes';
import { provideHttpClient, withFetch, withInterceptors } from '@angular/common/http';
import { provideClientHydration } from '@angular/platform-browser';
import { authInterceptor } from './interceptors/auth.interceptor';
import { provideAuth0 } from '@auth0/auth0-angular';

export const appConfig: ApplicationConfig = {
  providers: [
    provideRouter(routes),
    provideHttpClient(withFetch(), withInterceptors([authInterceptor])),
    provideClientHydration(),
    // Implementasi Auth0: Hanya inject di browser (client-side) untuk menghindari error SSR 'location not defined'
    ...(typeof window !== 'undefined' ? [
      provideAuth0({
        domain: 'dev-glxh52gx17ufa08w.us.auth0.com',
        clientId: 'NnsqwyUhF2VvQoni10Nia73phAGuAaU3',
        authorizationParams: {
          redirect_uri: window.location.origin
        }
      })
    ] : [])
  ]
};
