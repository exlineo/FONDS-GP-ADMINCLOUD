import { HttpClient } from '@angular/common/http';
import { Injectable } from '@angular/core';
import { CollectionCloudI, NoticeCloudI } from '../modeles/Types';
import { Observable } from 'rxjs';
import { environment } from '../../../../environments/environment';

@Injectable({
  providedIn: 'root'
})
export class CloudEditService {

  api!:string; // API to call for read / write

  constructor(private http: HttpClient) {
    this.api = environment.apiUrl;
  }

  /** Create a collection */
  addCollection(add: CollectionCloudI):Observable<any> {
    return this.http.post(this.getApiBase() + '/collections', this.toCollectionPayload(add));
  }

  /** Update a collection */
  updateCollection(up: CollectionCloudI):Observable<any> {
    return this.http.put(this.getApiBase() + '/collections/' + encodeURIComponent(up.alias), this.toCollectionPayload(up));
  }

  /** Delete a collection */
  deleteCollection(del:string) {
    this.http.delete(this.getApiBase() + '/collections/' + encodeURIComponent(del)).subscribe({
      next: (resp: any) => {
        console.log('Next', resp);
      },
      error: (e) => console.error(e),
      complete: () => console.info('complete')
    });
  }

  /** Create a notice */
  addNotice(add: NoticeCloudI) {
    this.http.post(this.getApiBase() + '/notices', this.toNoticePayload(add)).subscribe({
      next: (resp: any) => {
        console.log('Next', resp);
      },
      error: (e) => console.error(e),
      complete: () => console.info('complete')
    });
  }

  /** Ajouter une liste de notices (généralement 25 max d'un coup) */
  addListeNotices(add: Array<NoticeCloudI>) {
    return this.http.post(this.getApiBase() + '/notices/batch', add.map((notice: NoticeCloudI) => this.toNoticePayload(notice)));
  }

  /** Update a notice */
  postNotice(up: NoticeCloudI) {
    this.http.put(this.getApiBase() + '/notices/' + (up.idnotice ?? ''), this.toNoticePayload(up)).subscribe({
      next: (resp: any) => {
        console.log('Next', resp);
      },
      error: (e) => console.error(e),
      complete: () => console.info('Mise à jour des notices terminée')
    });
  }

  /** Delete a notice */
  deleteNotice(del:string) {
    this.http.delete(this.getApiBase() + '/notices/' + encodeURIComponent(del)).subscribe({
      next: (resp: any) => {
        console.log('Next', resp);
      },
      error: (e) => console.error(e),
      complete: () => console.info('complete')
    });
  }

  /** Supprimer les notices d'une collection avant de supprimer la collection */
  deleteListeNotices(dels:Array<string>) {
    return this.http.delete(this.getApiBase() + '/notices/batch', { body: dels.map(value => Number(value)) });
  }

  private getApiBase(): string {
    return this.api || environment.apiUrl;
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
    if (collection.lang) {
      return collection.lang;
    }

    if (collection.langue) {
      return collection.langue;
    }

    return 'fr';
  }
}
