import { TestBed } from '@angular/core/testing';
import { HttpClient } from '@angular/common/http';
import { Router } from '@angular/router';
import { of } from 'rxjs';
import { environment } from '../../../../environments/environment';
import { CloudEditApiService } from './cloud-edit-api.service';
import { CloudGetApiService } from './cloud-get-api.service';
import { MediaApiService } from './media-api.service';
import { UserApiService } from './user-api.service';
import { AuthApiService } from '../../../extranet/systeme/services/auth-api.service';
import { NotificationService } from '../../../extranet/systeme/services/notification.service';
import { TokenService } from '../../../extranet/systeme/services/token.service';

/**
 * Property 12: All API requests use environment.apiUrl base
 *
 * For any HTTP request made by any of the five API services,
 * the request URL SHALL start with the value of `environment.apiUrl`.
 *
 * **Validates: Requirements 3.11, 4.10, 5.4, 8.2**
 */
describe('Cross-service Property 12: All API requests use environment.apiUrl base', () => {

  describe('CloudEditApiService - addCollection uses environment.apiUrl', () => {
    let service: CloudEditApiService;
    let httpSpy: jasmine.SpyObj<HttpClient>;

    beforeEach(() => {
      httpSpy = jasmine.createSpyObj('HttpClient', ['get', 'post', 'put', 'delete']);
      httpSpy.post.and.returnValue(of({}));

      TestBed.configureTestingModule({
        providers: [
          CloudEditApiService,
          { provide: HttpClient, useValue: httpSpy }
        ]
      });

      service = TestBed.inject(CloudEditApiService);
    });

    it('should send POST request with URL starting with environment.apiUrl', () => {
      const collection = {
        title: 'Test',
        alias: 'test-alias',
        setname: 'test',
        description: 'desc',
        typecollection: 'images',
        creator: 'admin',
        notices: [],
        series: [],
        draft: false
      };

      service.addCollection(collection).subscribe();

      expect(httpSpy.post).toHaveBeenCalled();
      const url = httpSpy.post.calls.mostRecent().args[0] as string;
      expect(url.startsWith(environment.apiUrl)).toBeTrue();
    });
  });

  describe('CloudGetApiService - getCollections uses environment.apiUrl', () => {
    let service: CloudGetApiService;
    let httpSpy: jasmine.SpyObj<HttpClient>;

    beforeEach(() => {
      httpSpy = jasmine.createSpyObj('HttpClient', ['get', 'post', 'put', 'delete']);
      httpSpy.get.and.returnValue(of([]));
      httpSpy.post.and.returnValue(of({}));

      TestBed.configureTestingModule({
        providers: [
          CloudGetApiService,
          CloudEditApiService,
          { provide: HttpClient, useValue: httpSpy }
        ]
      });

      service = TestBed.inject(CloudGetApiService);
    });

    it('should send GET request with URL starting with environment.apiUrl', () => {
      service.getCollections();

      expect(httpSpy.get).toHaveBeenCalled();
      const url = httpSpy.get.calls.mostRecent().args[0] as string;
      expect(url.startsWith(environment.apiUrl)).toBeTrue();
    });
  });

  describe('MediaApiService - readAllMedia uses environment.apiUrl', () => {
    let service: MediaApiService;
    let httpSpy: jasmine.SpyObj<HttpClient>;

    beforeEach(() => {
      httpSpy = jasmine.createSpyObj('HttpClient', ['get', 'post', 'put', 'delete']);
      httpSpy.get.and.returnValue(of([]));

      TestBed.configureTestingModule({
        providers: [
          MediaApiService,
          { provide: HttpClient, useValue: httpSpy }
        ]
      });

      service = TestBed.inject(MediaApiService);
    });

    it('should send GET request with URL starting with environment.apiUrl', () => {
      service.readAllMedia().subscribe();

      expect(httpSpy.get).toHaveBeenCalled();
      const url = httpSpy.get.calls.mostRecent().args[0] as string;
      expect(url.startsWith(environment.apiUrl)).toBeTrue();
    });
  });

  describe('UserApiService - loadListe uses environment.apiUrl', () => {
    let service: UserApiService;
    let httpSpy: jasmine.SpyObj<HttpClient>;

    beforeEach(() => {
      httpSpy = jasmine.createSpyObj('HttpClient', ['get', 'post', 'put', 'delete']);
      httpSpy.get.and.returnValue(of([]));

      TestBed.configureTestingModule({
        providers: [
          UserApiService,
          { provide: HttpClient, useValue: httpSpy }
        ]
      });

      service = TestBed.inject(UserApiService);
    });

    it('should send GET request with URL starting with environment.apiUrl', () => {
      service.loadListe().subscribe();

      expect(httpSpy.get).toHaveBeenCalled();
      const url = httpSpy.get.calls.mostRecent().args[0] as string;
      expect(url.startsWith(environment.apiUrl)).toBeTrue();
    });
  });

  describe('AuthApiService - authUser uses environment.apiUrl', () => {
    let service: AuthApiService;
    let httpSpy: jasmine.SpyObj<HttpClient>;
    let routerSpy: jasmine.SpyObj<Router>;
    let notificationSpy: jasmine.SpyObj<NotificationService>;
    let tokenService: TokenService;

    beforeEach(() => {
      httpSpy = jasmine.createSpyObj('HttpClient', ['get', 'post', 'put', 'delete']);
      httpSpy.post.and.returnValue(of({ token: 'test-token' }));
      routerSpy = jasmine.createSpyObj('Router', ['navigateByUrl']);
      notificationSpy = jasmine.createSpyObj('NotificationService', ['openSnackBar']);
      tokenService = new TokenService();

      TestBed.configureTestingModule({
        providers: [
          AuthApiService,
          { provide: HttpClient, useValue: httpSpy },
          { provide: Router, useValue: routerSpy },
          { provide: NotificationService, useValue: notificationSpy },
          { provide: TokenService, useValue: tokenService }
        ]
      });

      service = TestBed.inject(AuthApiService);
    });

    it('should send POST request with URL starting with environment.apiUrl', () => {
      const user = { compte: 'admin', mdp: 'password', email: 'admin@test.com' };

      service.authUser(user);

      expect(httpSpy.post).toHaveBeenCalled();
      const url = httpSpy.post.calls.mostRecent().args[0] as string;
      expect(url.startsWith(environment.apiUrl)).toBeTrue();
    });
  });
});
