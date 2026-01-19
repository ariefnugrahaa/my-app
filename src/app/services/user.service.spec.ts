import { TestBed } from '@angular/core/testing';
import { provideHttpClient } from '@angular/common/http';
import { HttpTestingController, provideHttpClientTesting } from '@angular/common/http/testing';
import { UserService } from './user.service';
import { User } from '../models/user.model';

describe('UserService', () => {
    let service: UserService;
    let httpMock: HttpTestingController;

    beforeEach(() => {
        TestBed.configureTestingModule({
            providers: [
                UserService,
                provideHttpClient(),
                provideHttpClientTesting(),
            ],
        });
        service = TestBed.inject(UserService);
        httpMock = TestBed.inject(HttpTestingController);
    });

    afterEach(() => {
        // Verify that no unmatched requests are outstanding
        httpMock.verify();
    });

    it('should be created', () => {
        expect(service).toBeTruthy();
    });

    describe('getAllUsers', () => {
        it('should return users from API', () => {
            const mockUsers: User[] = [
                { id: '1', username: 'johndoe', email: 'john@example.com', roles: ['user'] },
                { id: '2', username: 'janedoe', email: 'jane@example.com', roles: ['admin'] },
            ];

            service.getAllUsers().subscribe(users => {
                expect(users).toEqual(mockUsers);
                expect(users.length).toBe(2);
            });

            const req = httpMock.expectOne('/api/proxy/users');
            expect(req.request.method).toBe('GET');
            req.flush(mockUsers);
        });

        it('should return empty array when no users exist', () => {
            service.getAllUsers().subscribe(users => {
                expect(users).toEqual([]);
                expect(users.length).toBe(0);
            });

            const req = httpMock.expectOne('/api/proxy/users');
            req.flush([]);
        });

        it('should handle HTTP error', () => {
            const errorMessage = 'Server error';

            service.getAllUsers().subscribe({
                next: () => { throw new Error('should have failed'); },
                error: (error) => {
                    expect(error.status).toBe(500);
                },
            });

            const req = httpMock.expectOne('/api/proxy/users');
            req.flush(errorMessage, { status: 500, statusText: 'Server Error' });
        });
    });
});
