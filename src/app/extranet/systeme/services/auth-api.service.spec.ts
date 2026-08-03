import { TestBed } from '@angular/core/testing';
import { HttpClient } from '@angular/common/http';
import { Router } from '@angular/router';
import { of } from 'rxjs';
import { AuthApiService } from './auth-api.service';
import { NotificationService } from './notification.service';
import { TokenService } from './token.service';
import { UserModel } from '../modeles/user.modele';

/**
 * Property 3: Deconnexion resets all auth state
 *
 * For any previously authenticated state (any UserModel, any token value),
 * calling `deconnexion` SHALL result in:
 * - `auth` signal being `false`
 * - `userAuth` signal being `null`
 * - `tokenServ.token` being `undefined`
 * - `tokenServ.statut` being `0`
 *
 * **Validates: Requirements 1.5**
 */
describe('AuthApiService - Property 3: Deconnexion resets all auth state', () => {
  let service: AuthApiService;
  let httpSpy: jasmine.SpyObj<HttpClient>;
  let routerSpy: jasmine.SpyObj<Router>;
  let notificationSpy: jasmine.SpyObj<NotificationService>;
  let tokenService: TokenService;
  let sessionStorageSpy: jasmine.Spy;

  beforeEach(() => {
    httpSpy = jasmine.createSpyObj('HttpClient', ['post', 'get', 'put', 'delete']);
    routerSpy = jasmine.createSpyObj('Router', ['navigateByUrl']);
    notificationSpy = jasmine.createSpyObj('NotificationService', ['openSnackBar']);

    // Mock sessionStorage to prevent side effects
    spyOn(sessionStorage, 'getItem').and.returnValue(null);
    sessionStorageSpy = spyOn(sessionStorage, 'setItem');

    TestBed.configureTestingModule({
      providers: [
        AuthApiService,
        TokenService,
        { provide: HttpClient, useValue: httpSpy },
        { provide: Router, useValue: routerSpy },
        { provide: NotificationService, useValue: notificationSpy }
      ]
    });

    tokenService = TestBed.inject(TokenService);
    service = TestBed.inject(AuthApiService);
  });

  /**
   * Helper: sets up authenticated state with given user and token
   */
  function setAuthenticatedState(user: UserModel, token: string, statut: number): void {
    service.auth.set(true);
    service.userAuth.set(user);
    service.tokenServ.token = token;
    service.tokenServ.statut = statut;
  }

  it('should reset auth signal to false after deconnexion from standard authenticated state', () => {
    const user: UserModel = { compte: 'admin', email: 'admin@test.com', statut: 1 };
    setAuthenticatedState(user, 'jwt-token-abc123', 1);

    // Verify authenticated state is set
    expect(service.auth()).toBeTrue();

    service.deconnexion();

    expect(service.auth()).toBeFalse();
  });

  it('should reset userAuth signal to null after deconnexion', () => {
    const user: UserModel = { compte: 'admin', email: 'admin@test.com', statut: 1 };
    setAuthenticatedState(user, 'jwt-token-abc123', 1);

    // Verify user is set
    expect(service.userAuth()).not.toBeNull();

    service.deconnexion();

    expect(service.userAuth()).toBeNull();
  });

  it('should reset tokenServ.token to undefined after deconnexion', () => {
    const user: UserModel = { compte: 'admin', email: 'admin@test.com', statut: 1 };
    setAuthenticatedState(user, 'jwt-token-abc123', 1);

    // Verify token is set
    expect(service.tokenServ.token).toBe('jwt-token-abc123');

    service.deconnexion();

    expect(service.tokenServ.token).toBeUndefined();
  });

  it('should reset tokenServ.statut to 0 after deconnexion', () => {
    const user: UserModel = { compte: 'admin', email: 'admin@test.com', statut: 1 };
    setAuthenticatedState(user, 'jwt-token-abc123', 1);

    // Verify statut is set
    expect(service.tokenServ.statut).toBe(1);

    service.deconnexion();

    expect(service.tokenServ.statut).toBe(0);
  });

  it('should navigate to root route "/" after deconnexion', () => {
    const user: UserModel = { compte: 'admin', email: 'admin@test.com', statut: 1 };
    setAuthenticatedState(user, 'jwt-token-abc123', 1);

    service.deconnexion();

    expect(routerSpy.navigateByUrl).toHaveBeenCalledWith('/');
  });

  it('should update sessionStorage with "null" after deconnexion', () => {
    const user: UserModel = { compte: 'admin', email: 'admin@test.com', statut: 1 };
    setAuthenticatedState(user, 'jwt-token-abc123', 1);

    service.deconnexion();

    expect(sessionStorageSpy).toHaveBeenCalledWith('auth', 'null');
  });

  // Property-based: test with different pre-authenticated states
  it('should reset all state for user with elevated statut (statut=2)', () => {
    const user: UserModel = { compte: 'superadmin', email: 'super@enterprise.com', statut: 2 };
    setAuthenticatedState(user, 'elevated-token-xyz789', 2);

    service.deconnexion();

    expect(service.auth()).toBeFalse();
    expect(service.userAuth()).toBeNull();
    expect(service.tokenServ.token).toBeUndefined();
    expect(service.tokenServ.statut).toBe(0);
    expect(routerSpy.navigateByUrl).toHaveBeenCalledWith('/');
    expect(sessionStorageSpy).toHaveBeenCalledWith('auth', 'null');
  });

  it('should reset all state for user with long complex token', () => {
    const user: UserModel = {
      _id: 'mongo-id-123',
      nom: 'Dupont',
      compte: 'jdupont',
      email: 'jean.dupont@example.fr',
      description: 'Administrateur principal',
      statut: 1
    };
    const longToken = 'eyJhbGciOiJSUzI1NiIsInR5cCI6IkpXVCJ9.eyJzdWIiOiIxMjM0NTY3ODkwIiwibmFtZSI6IkpvaG4gRG9lIiwiYWRtaW4iOnRydWV9.signature';
    setAuthenticatedState(user, longToken, 1);

    service.deconnexion();

    expect(service.auth()).toBeFalse();
    expect(service.userAuth()).toBeNull();
    expect(service.tokenServ.token).toBeUndefined();
    expect(service.tokenServ.statut).toBe(0);
    expect(routerSpy.navigateByUrl).toHaveBeenCalledWith('/');
  });

  it('should reset all state for user with minimal fields', () => {
    const user: UserModel = { compte: 'min' };
    setAuthenticatedState(user, 'short-tok', 1);

    service.deconnexion();

    expect(service.auth()).toBeFalse();
    expect(service.userAuth()).toBeNull();
    expect(service.tokenServ.token).toBeUndefined();
    expect(service.tokenServ.statut).toBe(0);
    expect(routerSpy.navigateByUrl).toHaveBeenCalledWith('/');
  });

  it('should reset all state for user with statut=0 (edge case)', () => {
    const user: UserModel = { compte: 'readonly', email: 'read@test.com', statut: 0 };
    setAuthenticatedState(user, 'readonly-token-000', 0);

    // Even with statut=0 token, auth was true
    expect(service.auth()).toBeTrue();

    service.deconnexion();

    expect(service.auth()).toBeFalse();
    expect(service.userAuth()).toBeNull();
    expect(service.tokenServ.token).toBeUndefined();
    expect(service.tokenServ.statut).toBe(0);
    expect(routerSpy.navigateByUrl).toHaveBeenCalledWith('/');
  });
});
