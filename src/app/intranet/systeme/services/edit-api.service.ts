import { Injectable, inject } from '@angular/core';
import { HttpClient } from '@angular/common/http';
import { Observable } from 'rxjs';
import { CollectionCloudI, NoticeCloudI, PrefixCloudI } from '../modeles/Types';
import { environment } from '../../../../environments/environment';

@Injectable({ providedIn: 'root' })
export class EditApiService {
  private http = inject(HttpClient);
  private apiBase = environment.apiUrl;

  api!: string; // API to call for read / write

  constructor() {
    this.api = environment.apiUrl;
  }

  addCollection(collection: CollectionCloudI, noticesIds: Array<number>) {
    const payload = this.toCollectionPayload(collection);
    payload.notices = noticesIds;
    this.http.post(`${this.apiBase}/collections`, payload).subscribe({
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

  /** Update the schema of a prefix in the configuration */
  updatePrefixSchema(prefix: PrefixCloudI): Observable<any> {
    return this.http.put(
      `${this.apiBase}/configurations/${encodeURIComponent(prefix.id)}/schema`,
      { schema: prefix.schema }
    );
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
      prefix: Array.isArray(notice.prefix) && notice.prefix.length > 0
        ? notice.prefix
        : this.detectPrefixes(notice),
      metadonnees: {
        dc: notice.dc,
        nema: notice.nema ?? {},
        media: notice.media ?? {}
      }
    };
  }

  /**
   * Detect which OAI prefixes are present in the notice's metadata.
   * Checks for non-empty metadata objects and maps them to 'oai_' prefix convention.
   */
  private detectPrefixes(notice: NoticeCloudI): string[] {
    const prefixes: string[] = [];

    const metadataKeys: { key: keyof NoticeCloudI; prefix: string }[] = [
      { key: 'dc', prefix: 'oai_dc' },
      { key: 'nema', prefix: 'oai_nema' },
      { key: 'media', prefix: 'oai_media' }
    ];

    for (const { key, prefix } of metadataKeys) {
      const value = notice[key];
      if (value && typeof value === 'object' && Object.keys(value).length > 0) {
        prefixes.push(prefix);
      }
    }

    return prefixes.length > 0 ? prefixes : ['oai_dc'];
  }

  private getCollectionLanguage(collection: CollectionCloudI): string {
    if (collection.lang) return collection.lang;
    if (collection.langue) return collection.langue;
    return 'fr';
  }
}
