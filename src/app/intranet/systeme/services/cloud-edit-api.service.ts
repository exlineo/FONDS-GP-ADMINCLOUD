import { Injectable, inject } from '@angular/core';
import { HttpClient } from '@angular/common/http';
import { Observable, switchMap } from 'rxjs';
import { CollectionCloudI, NoticeCloudI } from '../modeles/Types';
import { environment } from '../../../../environments/environment';

@Injectable({ providedIn: 'root' })
export class CloudEditApiService {
  private http = inject(HttpClient);
  private apiBase = environment.apiUrl;

  api!: string; // API to call for read / write

  constructor() {
    this.api = environment.apiUrl;
  }

  addCollection(collection: CollectionCloudI, noticesIds: Array<number>) {
    this.http.post(`${this.apiBase}/collections`, { ...collection, notices:noticesIds }).subscribe({
      next: r => console.log(r),
      error: e => console.log("Erreur sur le collection", e)
    });
  }
  addNoticesCollection(notices: Array<NoticeCloudI>) {
    return this.http.post<{ created: number; ids: number[]; errors: any[] }>(`${this.apiBase}/notices/batch`, notices);
  }
  updateCollection(up: CollectionCloudI): Observable<any> {
    return this.http.put(
      `${this.apiBase}/collections/${encodeURIComponent(up.alias)}`,
      this.toCollectionPayload(up)
    );
  }

  deleteCollection(del: string): void {
    this.http.delete(`${this.apiBase}/collections/${encodeURIComponent(del)}`).subscribe({
      error: (e) => console.error(e)
    });
  }

  addNotice(add: NoticeCloudI): void {
    this.http.post(`${this.apiBase}/notices`, this.toNoticePayload(add)).subscribe({
      error: (e) => console.error(e)
    });
  }

  addListeNotices(add: NoticeCloudI[]): Observable<any> {
    return this.http.post(
      `${this.apiBase}/notices/batch`,
      add.map((notice) => this.toNoticePayload(notice))
    );
  }

  postNotice(up: NoticeCloudI): void {
    this.http.put(
      `${this.apiBase}/notices/${up.idnotice ?? ''}`,
      this.toNoticePayload(up)
    ).subscribe({
      error: (e) => console.error(e)
    });
  }

  deleteNotice(del: string): void {
    this.http.delete(`${this.apiBase}/notices/${encodeURIComponent(del)}`).subscribe({
      error: (e) => console.error(e)
    });
  }

  deleteListeNotices(dels: string[]): Observable<any> {
    return this.http.delete(`${this.apiBase}/notices/batch`, {
      body: dels.map((value) => Number(value))
    });
  }

  private toCollectionPayload(collection: CollectionCloudI): any {
    return {
      titre: collection.titre,
      alias: collection.alias,
      description: collection.description,
      date: collection.date ?? new Date().toISOString(),
      type: collection.type,
      createur: collection.createur,
      fonds: collection.fonds ?? '',
      langue: collection.langue ?? collection.lang ?? 'fr',
      draft: collection.draft ?? false,
      series: Array.isArray(collection.series) ? collection.series : [...(collection.series ?? [])],
      notices: Array.isArray(collection.notices) ? collection.notices : [...(collection.notices ?? [])]
    };
  }

  private toNoticePayload(notice: NoticeCloudI): any {
    return {
      date: notice.date ?? new Date().toISOString(),
      prefix: Array.isArray(notice.prefix) ? notice.prefix : [notice.prefix ?? 'oai_dc'],
      metadonnees: {
        dc: notice.dc,
        nema: notice.nema ?? {},
        media: notice.media ?? {}
      }
    };
  }

  private getCollectionLanguage(collection: CollectionCloudI): string {
    if (collection.lang) return collection.lang;
    if (collection.langue) return collection.langue;
    return 'fr';
  }
}
