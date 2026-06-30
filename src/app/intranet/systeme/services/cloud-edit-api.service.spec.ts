import { TestBed } from '@angular/core/testing';
import { HttpClient } from '@angular/common/http';
import { of } from 'rxjs';
import { CloudEditApiService } from './cloud-edit-api.service';
import { NoticeCloudI } from '../modeles/Types';

/**
 * Property 5: Notice payload round-trip mapping
 *
 * For any valid NoticeCloudI object, the toNoticePayload mapping SHALL produce a payload where:
 * - payload.metadonnees.dc === notice.dc
 * - payload.prefix is always an array
 * - payload.date is always defined (falling back to current ISO date)
 *
 * **Validates: Requirements 3.4, 3.5, 3.6**
 */
describe('CloudEditApiService - Property 5: Notice payload round-trip mapping', () => {
  let service: CloudEditApiService;
  let httpSpy: jasmine.SpyObj<HttpClient>;

  beforeEach(() => {
    httpSpy = jasmine.createSpyObj('HttpClient', ['post', 'put', 'delete']);
    httpSpy.post.and.returnValue(of({}));
    httpSpy.put.and.returnValue(of({}));
    httpSpy.delete.and.returnValue(of({}));

    TestBed.configureTestingModule({
      providers: [
        CloudEditApiService,
        { provide: HttpClient, useValue: httpSpy }
      ]
    });

    service = TestBed.inject(CloudEditApiService);
  });

  it('should map notice with explicit date → payload.date equals notice.date', () => {
    const notice: NoticeCloudI = {
      idnotice: '1',
      date: '2024-06-15T10:30:00.000Z',
      prefix: ['oai_dc'],
      dc: { title: 'Test Notice' }
    };

    service.addNotice(notice);

    const payload = httpSpy.post.calls.mostRecent().args[1];
    expect(payload.date).toBe('2024-06-15T10:30:00.000Z');
  });

  it('should map notice without date → payload.date is a valid ISO string (fallback)', () => {
    const notice: NoticeCloudI = {
      idnotice: '2',
      dc: { title: 'No Date Notice' }
    };

    const before = new Date().toISOString();
    service.addNotice(notice);
    const after = new Date().toISOString();

    const payload = httpSpy.post.calls.mostRecent().args[1];
    expect(payload.date).toBeDefined();
    // Verify it's a valid ISO date string
    expect(new Date(payload.date).toISOString()).toBe(payload.date);
    // Verify it's within the expected time range
    expect(payload.date >= before).toBeTrue();
    expect(payload.date <= after).toBeTrue();
  });

  it('should map notice with prefix as array → payload.prefix is same array', () => {
    const prefixArray = ['oai_dc', 'marc21'];
    const notice: NoticeCloudI = {
      idnotice: '3',
      date: '2024-01-01T00:00:00.000Z',
      prefix: prefixArray,
      dc: { title: 'Array Prefix' }
    };

    service.addNotice(notice);

    const payload = httpSpy.post.calls.mostRecent().args[1];
    expect(Array.isArray(payload.prefix)).toBeTrue();
    expect(payload.prefix).toEqual(['oai_dc', 'marc21']);
  });

  it('should map notice with prefix as string → payload.prefix is array wrapping the string', () => {
    const notice: NoticeCloudI = {
      idnotice: '4',
      date: '2024-01-01T00:00:00.000Z',
      prefix: 'marc21' as any, // force string to test coercion
      dc: { title: 'String Prefix' }
    };

    service.addNotice(notice);

    const payload = httpSpy.post.calls.mostRecent().args[1];
    expect(Array.isArray(payload.prefix)).toBeTrue();
    expect(payload.prefix).toEqual(['marc21']);
  });

  it('should map notice with no prefix → payload.prefix defaults to [\'oai_dc\']', () => {
    const notice: NoticeCloudI = {
      idnotice: '5',
      date: '2024-01-01T00:00:00.000Z',
      dc: { title: 'No Prefix' }
    };

    service.addNotice(notice);

    const payload = httpSpy.post.calls.mostRecent().args[1];
    expect(Array.isArray(payload.prefix)).toBeTrue();
    expect(payload.prefix).toEqual(['oai_dc']);
  });

  it('should map notice with dc object → payload.metadonnees.dc equals notice.dc', () => {
    const dcObject = { title: 'My Title', creator: 'Author', subject: 'Testing' };
    const notice: NoticeCloudI = {
      idnotice: '6',
      date: '2024-01-01T00:00:00.000Z',
      prefix: ['oai_dc'],
      dc: dcObject
    };

    service.addNotice(notice);

    const payload = httpSpy.post.calls.mostRecent().args[1];
    expect(payload.metadonnees.dc).toEqual(dcObject);
  });

  it('should always produce an array for prefix in batch mode (addListeNotices)', () => {
    const notices: NoticeCloudI[] = [
      { dc: { title: 'A' }, prefix: ['oai_dc'], date: '2024-01-01T00:00:00.000Z' },
      { dc: { title: 'B' }, prefix: 'marc21' as any, date: '2024-01-01T00:00:00.000Z' },
      { dc: { title: 'C' }, date: '2024-01-01T00:00:00.000Z' }
    ];

    service.addListeNotices(notices).subscribe();

    const payloadArray = httpSpy.post.calls.mostRecent().args[1];
    expect(Array.isArray(payloadArray)).toBeTrue();
    payloadArray.forEach((payload: any) => {
      expect(Array.isArray(payload.prefix)).toBeTrue();
      expect(payload.date).toBeDefined();
      expect(payload.metadonnees.dc).toBeDefined();
    });
  });

  it('should preserve dc reference in payload.metadonnees.dc for complex dc objects', () => {
    const complexDc = {
      title: 'Complex',
      creator: 'Author',
      date: '2020',
      format: 'application/pdf',
      identifier: 'ISBN-123',
      language: 'fr',
      subject: ['topic1', 'topic2']
    };
    const notice: NoticeCloudI = {
      idnotice: '7',
      date: '2024-03-20T00:00:00.000Z',
      prefix: ['oai_dc'],
      dc: complexDc
    };

    service.addNotice(notice);

    const payload = httpSpy.post.calls.mostRecent().args[1];
    expect(payload.metadonnees.dc).toBe(complexDc);
  });
});
