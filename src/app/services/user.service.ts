import { Injectable, inject } from '@angular/core';
import { HttpClient } from '@angular/common/http';
import { Observable } from 'rxjs';

import { environment } from '../../environments/environment';
import { User } from '../models/user.model';

@Injectable({
    providedIn: 'root',
})
export class UserService {
    private http = inject(HttpClient);
    private apiUrl = `${environment.apiUrl}/admin`;

    getAllUsers(): Observable<User[]> {
        // MENGGUNAKAN PROXY: Request ke Node Server kita sendiri (lokal)
        // Browser Network Tab akan melihat: GET /api/proxy/users
        // Browser TIDAK akan melihat: GET http://localhost:8080/api/admin/users
        return this.http.get<User[]>('/api/proxy/users');

        // return this.http.get<User[]>(`${this.apiUrl}/users`); // CODE LAMA (Direct)
    }
}
