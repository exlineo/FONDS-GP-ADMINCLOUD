import { TestBed } from '@angular/core/testing';
import { HttpClient } from '@angular/common/http';
import { of } from 'rxjs';
import { MediaApiService } from './media-api.service';
import { MediaModel } from '../modeles/media.modele';

/**
 * Property 11: loadAllMedias signal assignment
 *
 * For any array of MediaModel objects returned by the /media endpoint,
 * calling loadAllMedias SHALL result in the initMedias signal containing that exact array.
 *
 * **Validates: Requirements 4.7**
 */
describe('MediaApiService - Property 11: loadAllMedias signal assignment', () => {
  let service: MediaApiService;
  let httpSpy: jasmine.SpyObj<HttpClient>;

  beforeEach(() => {
    httpSpy = jasmine.createSpyObj('HttpClient', ['get', 'post', 'put', 'delete']);
    httpSpy.get.and.returnValue(of([]));
    httpSpy.post.and.returnValue(of({}));
    httpSpy.put.and.returnValue(of({}));
    httpSpy.delete.and.returnValue(of({}));

    TestBed.configureTestingModule({
      providers: [
        MediaApiService,
        { provide: HttpClient, useValue: httpSpy }
      ]
    });

    service = TestBed.inject(MediaApiService);
  });

  it('should have initMedias signal initialized to empty array (reactive initial value)', () => {
    expect(service.initMedias()).toEqual([]);
  });

  it('should set initMedias to empty array when readAllMedia returns []', () => {
    httpSpy.get.and.returnValue(of([]));

    service.loadAllMedias();

    expect(service.initMedias()).toEqual([]);
  });

  it('should set initMedias to single media item when readAllMedia returns one item', () => {
    const singleMedia: MediaModel[] = [
      { _id: 1, type: 'image', nom: 'photo.jpg', description: 'A photo', dossier: '/images', fichier: 'photo.jpg' }
    ];
    httpSpy.get.and.returnValue(of(singleMedia));

    service.loadAllMedias();

    expect(service.initMedias()).toEqual(singleMedia);
    expect(service.initMedias().length).toBe(1);
    expect(service.initMedias()[0]._id).toBe(1);
    expect(service.initMedias()[0].nom).toBe('photo.jpg');
  });

  it('should set initMedias to multiple media items in order when readAllMedia returns multiple items', () => {
    const multipleMedias: MediaModel[] = [
      { _id: 1, type: 'image', nom: 'photo1.jpg', description: 'First photo', dossier: '/images', fichier: 'photo1.jpg' },
      { _id: 2, type: 'video', nom: 'video.mp4', description: 'A video', dossier: '/videos', fichier: 'video.mp4' },
      { _id: 3, type: 'audio', nom: 'song.mp3', description: 'A song', dossier: '/audio', fichier: 'song.mp3' }
    ];
    httpSpy.get.and.returnValue(of(multipleMedias));

    service.loadAllMedias();

    expect(service.initMedias()).toEqual(multipleMedias);
    expect(service.initMedias().length).toBe(3);
    expect(service.initMedias()[0]._id).toBe(1);
    expect(service.initMedias()[1]._id).toBe(2);
    expect(service.initMedias()[2]._id).toBe(3);
  });

  it('should update initMedias reactively when loadAllMedias is called multiple times', () => {
    // Initial state
    expect(service.initMedias()).toEqual([]);

    // First load
    const firstBatch: MediaModel[] = [
      { _id: 10, type: 'image', nom: 'a.png', description: 'desc', dossier: '/d', fichier: 'a.png' }
    ];
    httpSpy.get.and.returnValue(of(firstBatch));
    service.loadAllMedias();
    expect(service.initMedias()).toEqual(firstBatch);

    // Second load replaces the signal content
    const secondBatch: MediaModel[] = [
      { _id: 20, type: 'video', nom: 'b.mp4', description: 'desc2', dossier: '/v', fichier: 'b.mp4' },
      { _id: 21, type: 'audio', nom: 'c.mp3', description: 'desc3', dossier: '/a', fichier: 'c.mp3' }
    ];
    httpSpy.get.and.returnValue(of(secondBatch));
    service.loadAllMedias();
    expect(service.initMedias()).toEqual(secondBatch);
  });

  it('should preserve exact MediaModel structure including optional fields', () => {
    const mediaWithOptional: MediaModel[] = [
      { _id: 5, type: 'document', nom: 'doc.pdf', description: 'PDF file', dossier: '/docs', fichier: 'doc.pdf', created: 1700000000, updated: 1700001000 }
    ];
    httpSpy.get.and.returnValue(of(mediaWithOptional));

    service.loadAllMedias();

    const result = service.initMedias();
    expect(result[0].created).toBe(1700000000);
    expect(result[0].updated).toBe(1700001000);
  });
});
