import { Injectable, signal, WritableSignal, inject } from '@angular/core';
import { HttpClient } from '@angular/common/http';
import { Observable } from 'rxjs';
import { MediaModel } from '../modeles/media.modele';
import { environment } from '../../../../environments/environment';

@Injectable({ providedIn: 'root' })
export class MediaApiService {
  private http = inject(HttpClient);
  private apiBase = environment.apiUrl;

  initMedias: WritableSignal<MediaModel[]> = signal([]);

  createMedia(media: MediaModel): Observable<any> {
    const formData = new FormData();
    formData.append('file', (media as any).file ?? media as any);
    formData.append('prefix', (media as any).prefix ?? 'default');
    return this.http.post(`${this.apiBase}/media`, formData);
  }

  readMedia(idMedia: number): Observable<MediaModel[]> {
    return this.http.get<MediaModel[]>(`${this.apiBase}/media/${idMedia}`);
  }

  updateMedia(media: MediaModel): Observable<any> {
    return this.http.put(`${this.apiBase}/media/${media._id}`, media);
  }

  deleteMedia(media: MediaModel): Observable<any> {
    return this.http.delete(`${this.apiBase}/media/${media._id}`);
  }

  readAllMedia(): Observable<MediaModel[]> {
    return this.http.get<MediaModel[]>(`${this.apiBase}/media`);
  }

  loadAllMedias(): void {
    this.readAllMedia().subscribe((data) => {
      this.initMedias.set(data);
    });
  }
}
