import { ComponentFixture, TestBed } from '@angular/core/testing';
import { AuthComponent } from './auth.component';
import { AuthService } from '../services/auth.service';
import { Router } from '@angular/router';
import { of, throwError } from 'rxjs';
import { vi } from 'vitest';

describe('AuthComponent', () => {
  let component: AuthComponent;
  let fixture: ComponentFixture<AuthComponent>;
  let mockAuthService: { login: any };
  let mockRouter: { navigate: any };

  beforeEach(async () => {
    // Create mocks
    mockAuthService = {
      login: vi.fn()
    };
    mockRouter = {
      navigate: vi.fn()
    };

    await TestBed.configureTestingModule({
      imports: [AuthComponent],
      providers: [
        { provide: AuthService, useValue: mockAuthService },
        { provide: Router, useValue: mockRouter }
      ]
    }).compileComponents();

    fixture = TestBed.createComponent(AuthComponent);
    component = fixture.componentInstance;
    fixture.detectChanges();
  });

  it('should create', () => {
    expect(component).toBeTruthy();
  });

  it('should login successfully and navigate to home', () => {
    // Arrange
    const response = {
      statusCode: 200,
      message: 'Success',
      data: { token: 'fake-token', username: 'user', roles: ['user'] }
    };
    mockAuthService.login.mockReturnValue(of(response));

    component.username = 'testuser';
    component.password = 'password123';

    // Act
    component.onLogin();

    // Assert
    expect(mockAuthService.login).toHaveBeenCalledWith({ username: 'testuser', password: 'password123' });
    expect(component.isError).toBe(false);
    expect(mockRouter.navigate).toHaveBeenCalledWith(['/home']);
  });

  it('should handle login failure (invalid credentials)', () => {
    // Arrange
    const response = {
      statusCode: 401,
      message: 'Unauthorized',
      data: null
    };
    mockAuthService.login.mockReturnValue(of(response));

    component.username = 'wronguser';
    component.password = 'wrongpass';

    // Act
    component.onLogin();

    // Assert
    expect(mockAuthService.login).toHaveBeenCalled();
    expect(component.isError).toBe(true);
    expect(mockRouter.navigate).not.toHaveBeenCalled();
  });

  it('should handle login error (network/server error)', () => {
    // Arrange
    mockAuthService.login.mockReturnValue(throwError(() => new Error('Network error')));

    component.username = 'testuser';
    component.password = 'password123';

    // Act
    component.onLogin();

    // Assert
    expect(mockAuthService.login).toHaveBeenCalled();
    expect(component.isError).toBe(true);
    expect(mockRouter.navigate).not.toHaveBeenCalled();
  });
});
