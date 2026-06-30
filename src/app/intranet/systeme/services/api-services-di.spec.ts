import { TestBed } from '@angular/core/testing';
import { HttpClient } from '@angular/common/http';
import { Router } from '@angular/router';

import { CloudEditApiService } from './cloud-edit-api.service';
import { CloudGetApiService } from './cloud-get-api.service';
import { MediaApiService } from './media-api.service';
import { UserApiService } from './user-api.service';
import { AuthApiService } from '../../../extranet/systeme/services/auth-api.service';
import { NotificationService } from '../../../extranet/systeme/services/notification.service';
import { TokenService } from '../../../extranet/systeme/services/token.service';

/**
 * DI Pattern Validation Tests
 *
 * Validates that all API services follow the correct DI patterns:
 * - Use inject() for all dependencies (constructor.length === 0)
 * - Use providedIn: 'root' (services resolve via TestBed without explicit registration)
 * - No dependency on existing old services (verified via compilation and runtime DI graph)
 *
 * **Validates: Requirements 6.4, 7.1, 7.2, 7.3, 7.4, 8.1**
 */
describe('API Services DI Pattern Validation', () => {

  describe('Verify inject() pattern - all services use inject() instead of constructor DI parameters', () => {

    it('CloudEditApiService constructor should have 0 parameters (uses inject())', () => {
      expect(CloudEditApiService.length).toBe(0);
    });

    it('CloudGetApiService constructor should have 0 parameters (uses inject())', () => {
      expect(CloudGetApiService.length).toBe(0);
    });

    it('MediaApiService constructor should have 0 parameters (uses inject())', () => {
      expect(MediaApiService.length).toBe(0);
    });

    it('UserApiService constructor should have 0 parameters (uses inject())', () => {
      expect(UserApiService.length).toBe(0);
    });

    it('AuthApiService constructor should have 0 parameters (uses inject())', () => {
      expect(AuthApiService.length).toBe(0);
    });
  });

  describe('Verify providedIn: root - services resolve via TestBed without explicit provider registration', () => {

    afterEach(() => {
      TestBed.resetTestingModule();
    });

    it('CloudEditApiService should be injectable without being listed as a provider', () => {
      TestBed.configureTestingModule({
        providers: [
          { provide: HttpClient, useValue: jasmine.createSpyObj('HttpClient', ['get', 'post', 'put', 'delete']) }
        ]
      });

      const service = TestBed.inject(CloudEditApiService);
      expect(service).toBeTruthy();
      expect(service).toBeInstanceOf(CloudEditApiService);
    });

    it('CloudGetApiService should be injectable without being listed as a provider', () => {
      TestBed.configureTestingModule({
        providers: [
          { provide: HttpClient, useValue: jasmine.createSpyObj('HttpClient', ['get', 'post', 'put', 'delete']) }
        ]
      });

      const service = TestBed.inject(CloudGetApiService);
      expect(service).toBeTruthy();
      expect(service).toBeInstanceOf(CloudGetApiService);
    });

    it('MediaApiService should be injectable without being listed as a provider', () => {
      TestBed.configureTestingModule({
        providers: [
          { provide: HttpClient, useValue: jasmine.createSpyObj('HttpClient', ['get', 'post', 'put', 'delete']) }
        ]
      });

      const service = TestBed.inject(MediaApiService);
      expect(service).toBeTruthy();
      expect(service).toBeInstanceOf(MediaApiService);
    });

    it('UserApiService should be injectable without being listed as a provider', () => {
      TestBed.configureTestingModule({
        providers: [
          { provide: HttpClient, useValue: jasmine.createSpyObj('HttpClient', ['get', 'post', 'put', 'delete']) }
        ]
      });

      const service = TestBed.inject(UserApiService);
      expect(service).toBeTruthy();
      expect(service).toBeInstanceOf(UserApiService);
    });

    it('AuthApiService should be injectable without being listed as a provider', () => {
      TestBed.configureTestingModule({
        providers: [
          { provide: HttpClient, useValue: jasmine.createSpyObj('HttpClient', ['get', 'post', 'put', 'delete']) },
          { provide: Router, useValue: jasmine.createSpyObj('Router', ['navigateByUrl']) },
          { provide: NotificationService, useValue: jasmine.createSpyObj('NotificationService', ['openSnackBar']) },
          { provide: TokenService, useValue: { token: undefined, statut: 0 } }
        ]
      });

      const service = TestBed.inject(AuthApiService);
      expect(service).toBeTruthy();
      expect(service).toBeInstanceOf(AuthApiService);
    });
  });

  describe('Verify no dependency on old services - import isolation check', () => {

    /**
     * These tests verify that the new API services do NOT depend on the old services.
     * If any -api service imported from an old service (cloud-get.service, cloud-edit.service,
     * auth.service, media.service, user.service), the DI graph would require those old services
     * to be provided. Since we only provide HttpClient (and required auth dependencies for AuthApiService),
     * a successful injection proves no dependency on old services exists.
     *
     * Allowed dependencies: HttpClient, Router, NotificationService, TokenService, CloudEditApiService (for CloudGetApiService)
     */

    afterEach(() => {
      TestBed.resetTestingModule();
    });

    it('CloudEditApiService should resolve with only HttpClient provided (no old service deps)', () => {
      TestBed.configureTestingModule({
        providers: [
          { provide: HttpClient, useValue: jasmine.createSpyObj('HttpClient', ['get', 'post', 'put', 'delete']) }
        ]
      });

      // If CloudEditApiService imported from cloud-edit.service, this would fail
      expect(() => TestBed.inject(CloudEditApiService)).not.toThrow();
    });

    it('CloudGetApiService should resolve with only HttpClient provided (depends on CloudEditApiService, not old services)', () => {
      TestBed.configureTestingModule({
        providers: [
          { provide: HttpClient, useValue: jasmine.createSpyObj('HttpClient', ['get', 'post', 'put', 'delete']) }
        ]
      });

      // CloudGetApiService depends on CloudEditApiService (also providedIn: root), not on old cloud-get.service
      expect(() => TestBed.inject(CloudGetApiService)).not.toThrow();
    });

    it('MediaApiService should resolve with only HttpClient provided (no old service deps)', () => {
      TestBed.configureTestingModule({
        providers: [
          { provide: HttpClient, useValue: jasmine.createSpyObj('HttpClient', ['get', 'post', 'put', 'delete']) }
        ]
      });

      // If MediaApiService imported from media.service, this would fail
      expect(() => TestBed.inject(MediaApiService)).not.toThrow();
    });

    it('UserApiService should resolve with only HttpClient provided (no old service deps)', () => {
      TestBed.configureTestingModule({
        providers: [
          { provide: HttpClient, useValue: jasmine.createSpyObj('HttpClient', ['get', 'post', 'put', 'delete']) }
        ]
      });

      // If UserApiService imported from user.service, this would fail
      expect(() => TestBed.inject(UserApiService)).not.toThrow();
    });

    it('AuthApiService should resolve with only allowed deps provided (no old auth.service dep)', () => {
      TestBed.configureTestingModule({
        providers: [
          { provide: HttpClient, useValue: jasmine.createSpyObj('HttpClient', ['get', 'post', 'put', 'delete']) },
          { provide: Router, useValue: jasmine.createSpyObj('Router', ['navigateByUrl']) },
          { provide: NotificationService, useValue: jasmine.createSpyObj('NotificationService', ['openSnackBar']) },
          { provide: TokenService, useValue: { token: undefined, statut: 0 } }
        ]
      });

      // If AuthApiService imported from auth.service, this would fail
      expect(() => TestBed.inject(AuthApiService)).not.toThrow();
    });
  });
});
