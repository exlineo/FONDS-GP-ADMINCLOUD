import { TestBed } from '@angular/core/testing';
import { HttpClient } from '@angular/common/http';
import { Subject, throwError } from 'rxjs';
import { CloudGetApiService } from './cloud-get-api.service';
import { CloudEditApiService } from './cloud-edit-api.service';

/**
 * Property 9: Load signal lifecycle
 *
 * For any data-fetching method in CloudGetApiService (getCollections, getNoticesByCollec,
 * getFolders, scanFolder), the load signal SHALL be true while the HTTP request is in flight
 * and SHALL be false after the request completes (whether success or error).
 *
 * **Validates: Requirements 2.14, 2.15**
 */
describe('CloudGetApiService - Property 9: Load signal lifecycle', () => {
  let service: CloudGetApiService;
  let httpSpy: jasmine.SpyObj<HttpClient>;

  beforeEach(() => {
    httpSpy = jasmine.createSpyObj('HttpClient', ['get', 'post']);

    TestBed.configureTestingModule({
      providers: [
        CloudGetApiService,
        CloudEditApiService,
        { provide: HttpClient, useValue: httpSpy }
      ]
    });

    service = TestBed.inject(CloudGetApiService);
  });

  describe('getCollections', () => {
    it('load is false before calling getCollections', () => {
      expect(service.load()).toBe(false);
    });

    it('load is true while HTTP request is in flight', () => {
      const subject = new Subject<any[]>();
      httpSpy.get.and.returnValue(subject.asObservable());

      service.getCollections();

      expect(service.load()).toBe(true);
    });

    it('load is false after successful response', () => {
      const subject = new Subject<any[]>();
      httpSpy.get.and.returnValue(subject.asObservable());

      service.getCollections();
      expect(service.load()).toBe(true);

      subject.next([{ id: '1', titre: 'Test' }]);
      subject.complete();

      expect(service.load()).toBe(false);
    });

    it('load is false after error response', () => {
      const subject = new Subject<any[]>();
      httpSpy.get.and.returnValue(subject.asObservable());

      service.getCollections();
      expect(service.load()).toBe(true);

      subject.error(new Error('Network error'));

      expect(service.load()).toBe(false);
    });
  });

  describe('getNoticesByCollec', () => {
    it('load is false before calling getNoticesByCollec', () => {
      expect(service.load()).toBe(false);
    });

    it('load is true while HTTP request is in flight', () => {
      const subject = new Subject<any[]>();
      httpSpy.get.and.returnValue(subject.asObservable());

      service.getNoticesByCollec(new Set(['1', '2']));

      expect(service.load()).toBe(true);
    });

    it('load is false after successful response', () => {
      const subject = new Subject<any[]>();
      httpSpy.get.and.returnValue(subject.asObservable());

      service.getNoticesByCollec(new Set(['1']));
      expect(service.load()).toBe(true);

      subject.next([{ id: '1', date: '2024-01-01', dc: {} }]);
      subject.complete();

      expect(service.load()).toBe(false);
    });

    it('load is false after error response', () => {
      const subject = new Subject<any[]>();
      httpSpy.get.and.returnValue(subject.asObservable());

      service.getNoticesByCollec(new Set(['1']));
      expect(service.load()).toBe(true);

      subject.error(new Error('Server error'));

      expect(service.load()).toBe(false);
    });
  });

  describe('getFolders', () => {
    it('load is false before calling getFolders', () => {
      expect(service.load()).toBe(false);
    });

    it('load is true while HTTP request is in flight', () => {
      const subject = new Subject<string[]>();
      httpSpy.get.and.returnValue(subject.asObservable());

      service.getFolders();

      expect(service.load()).toBe(true);
    });

    it('load is false after successful response', () => {
      const subject = new Subject<string[]>();
      httpSpy.get.and.returnValue(subject.asObservable());

      service.getFolders();
      expect(service.load()).toBe(true);

      subject.next(['/folder1', '/folder2']);
      subject.complete();

      expect(service.load()).toBe(false);
    });

    it('load is false after error response', () => {
      const subject = new Subject<string[]>();
      httpSpy.get.and.returnValue(subject.asObservable());

      service.getFolders();
      expect(service.load()).toBe(true);

      subject.error(new Error('Timeout'));

      expect(service.load()).toBe(false);
    });
  });

  describe('scanFolder', () => {
    it('load is false before calling scanFolder', () => {
      expect(service.load()).toBe(false);
    });

    it('load is true while HTTP request is in flight', () => {
      const subject = new Subject<any[]>();
      httpSpy.post.and.returnValue(subject.asObservable());

      service.scanFolder('/test/directory');

      expect(service.load()).toBe(true);
    });

    it('load is false after successful response', () => {
      const subject = new Subject<any[]>();
      httpSpy.post.and.returnValue(subject.asObservable());

      service.scanFolder('/test/directory');
      expect(service.load()).toBe(true);

      subject.next([{ file: 'test.xmp' }]);
      subject.complete();

      expect(service.load()).toBe(false);
    });

    it('load is false after error response', () => {
      const subject = new Subject<any[]>();
      httpSpy.post.and.returnValue(subject.asObservable());

      service.scanFolder('/test/directory');
      expect(service.load()).toBe(true);

      subject.error(new Error('Permission denied'));

      expect(service.load()).toBe(false);
    });
  });

  describe('sequential calls reset load state correctly', () => {
    it('load resets between consecutive getCollections calls', () => {
      const subject1 = new Subject<any[]>();
      httpSpy.get.and.returnValue(subject1.asObservable());

      service.getCollections();
      expect(service.load()).toBe(true);

      subject1.next([]);
      subject1.complete();
      expect(service.load()).toBe(false);

      const subject2 = new Subject<any[]>();
      httpSpy.get.and.returnValue(subject2.asObservable());

      service.getCollections();
      expect(service.load()).toBe(true);

      subject2.next([{ id: '1', titre: 'Collection' }]);
      subject2.complete();
      expect(service.load()).toBe(false);
    });
  });
});
