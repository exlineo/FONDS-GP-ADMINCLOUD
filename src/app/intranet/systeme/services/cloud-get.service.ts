import { HttpClient } from '@angular/common/http';
import { Injectable } from '@angular/core';
import { CollectionCloud, CollectionCloudI, NoticeCloudI, PrefixCloudI } from '../modeles/Types';
import { CloudEditService } from './cloud-edit.service';
import { environment } from '../../../../environments/environment';

@Injectable({
  providedIn: 'root'
})
export class CloudGetService {

  // config: { stockage: string, schemas: any, source: string } = { stockage: '', schemas: {}, source: environment.source };
  // api!: string;
  // prefixs: Array<PrefixCloudI> = []; // List of prefixes loaded from configuration
  // // Collections
  // collections: Array<CollectionCloudI> = [];
  // collection: CollectionCloudI = new CollectionCloud();
  // // Notices
  // notices: Array<NoticeCloudI> = [];
  // notice: NoticeCloudI = <NoticeCloudI>{};
  // // Scanned folders
  // scannedFolders: Array<string> = []; // List of folder in S3 bucket
  // scannedData!: Array<any>; // List of data inside the documents in the S3 bucket
  // scannedCollection!: CollectionCloudI; // Enregistrer les données de collection après un scan

  // load: boolean = false; // Afficher un spinner lorsque les données sont en train d'être scannées
  // fakeId: string = '';

  // constructor(private http: HttpClient, public set: CloudEditService) {
  //   console.log("Appel de la config");
  //   this.getCloudConfig();
  // }

  // init() {
  //   this.collection = new CollectionCloud();
  //   // Notices
  //   this.notices = [];
  //   this.notice = <NoticeCloudI>{};
  //   // Scanned folders
  //   this.scannedFolders = [];
  //   this.scannedData = [];
  // }

  // /** Get config parameters to call api and ressources from Cloud */
  // getCloudConfig() {
  //   this.api = environment.apiUrl;
  //   this.set.api = this.api;

  //   this.http.get<any[]>(this.api + '/configurations/' + environment.source).subscribe({
  //     next: (p: any) => {
  //       this.config.source = p.source;
  //       this.config.schemas = p.schema;
  //       this.config.stockage = p.stockage;
  //       this.getCollections();
  //       // Get list of prefixes from the configuration schemas
  //       for (let s in this.config.schemas) {
  //         if (typeof this.config.schemas[s] !== 'string') this.prefixs.push(this.config.schemas[s]);
  //       }
  //     },
  //     error: (e) => console.error('Erreur chargement configuration', e),
  //     complete: () => console.log('Configuration chargée', this.config)
  //   });
  // };

  //   /** Get the list of available collections */
  //   getCollections() {
  //     this.http.get<Array<any>>(this.api + '/collections').subscribe(
  //       {
  //         next: collections => {
  //           this.collections = collections.map((collection: any) => this.normalizeCollection(collection));
  //         },
  //         error: er => console.log(er),
  //         complete: () => console.log('Collections chargées')
  //       }
  //     );
  //   }

  //   /** Get list of notices from a collection */
  //   getNoticesByCollec(ids: Set<any>) {
  //     this.http.get<any[]>(this.api + '/notices').subscribe(
  //       {
  //         next: (resp: any) => {
  //           const selectedIds = new Set(Array.from(ids).map(id => String(id)));
  //           this.notices = resp
  //             .filter((notice: any) => selectedIds.has(String(notice.id ?? notice.idnotice)))
  //             .map((notice: any) => this.normalizeNotice(notice));
  //         },
  //         error: er => console.log(er),
  //         complete: () => console.log('Notices de la collection chargées')
  //       }
  //     );
  //   }

  //   /** Get list of folders in S3 */
  //   getFolders() {
  //     this.load = true;
  //     this.scannedFolders = [];
  //     this.http.get(this.api + '/xmp').subscribe(
  //       {
  //         next: (resp: any) => {
  //           this.scannedFolders = resp;
  //         },
  //         error: (e) => {
  //           console.error(e);
  //           this.load = false;
  //         },
  //         complete: () => this.load = false
  //       }
  //     );
  //   }

  //   /** Scan a folder and get data from XMP lambda */
  //   scanFolder(dir: string) {
  //     this.load = true;
  //     this.http.post(this.api + '/xmp', { body: dir }).subscribe({
  //       next: (resp: any) => {
  //         console.log(resp);
  //         this.scannedCollection = new CollectionCloud();
  //         this.setScannedData(dir, resp);
  //       },
  //       error: (e) => {
  //         console.error(e);
  //         this.load = false;
  //       },
  //       complete: () => this.load = false
  //     });
  //   }

  //   /** setSetNotices */
  //   setScannedData(dir: string, ar: Array<any>) {
  //     this.scannedData = [];
  //     this.fakeId = (Math.random() + 1).toString(36).substring(7) + '_' + dir.replace(/\s/g, '-').toLowerCase() + '_';
  //     ar.forEach(n => { if (n?.oai_media?.size > 0) this.scannedData.push(this.setNotice(dir, n)); });
  //   }

  //   /** Generate notice from scanned data */
  //   setNotice(dir: string, n: any) {
  //     let notice: NoticeCloudI = <NoticeCloudI>{};
  //     if (Object.keys(n).length > 0) {
  //       notice.dc = n.dc ?? n.oai_dc ?? {};
  //       notice.prefix = ['oai_dc'];
  //       const nema = n.nema ?? n.oai_nema;
  //       if (nema) {
  //         notice.nema = nema;
  //         notice.prefix.push('oai_nema');
  //       } else {
  //         notice.nema = {};
  //       }
  //       if (n.oai_media) notice.media = n.oai_media;

  //       notice.idnotice = this.setIdNotices(dir, notice);
  //       // Generate notices from the scanned data
  //       this.setScannedCollection(notice);
  //     }
  //     return notice;
  //   }

  //   /** Create ID for notices from the object's data */
  //   setIdNotices(dir: string, n: any) {
  //     let rand = this.fakeId;
  //     rand += n.media?.file ? n.media.file.toLowerCase() : '';
  //     return rand;
  //   }

  //   /** Get data to create a collection from scanned set of data */
  //   setScannedCollection(n: NoticeCloudI) {
  //     const nema = n.nema ?? {};
  //     const dc = n.dc ?? {};

  //     // Create series
  //     if (nema.series) {
  //       let series = [];
  //       if (nema.series.indexOf(',') != -1) {
  //         series = nema.series.split(',');
  //       } else if (nema.series.indexOf(';') != -1) {
  //         series = nema.series.split(';');
  //       } else {
  //         series.push(nema.series);
  //       }
  //       series.forEach((s: any) => this.scannedCollection.series.add(s.trim()));
  //     }
  //     // Add notices ids to collection list of notices
  //     this.scannedCollection.notices.add(n.idnotice);
  //     // Add Data to collection
  //     if (this.scannedCollection.title.length == 0 && nema.collection_name) this.scannedCollection.title = nema.collection_name;
  //     if (this.scannedCollection.alias.length == 0 && nema.set_name) this.scannedCollection.alias = nema.set_name.toLowerCase().replace(' ', '-');
  //     if (this.scannedCollection.setname.length == 0 && nema.set_name) this.scannedCollection.setname = nema.set_name;
  //     if (this.scannedCollection.creator.length == 0 && nema.collection_manager) this.scannedCollection.creator = nema.collection_manager;
  //     if (!this.scannedCollection.timecode) this.scannedCollection.timecode = Date.now();
  //     if (this.scannedCollection.description.length == 0 && nema.collection_infos) this.scannedCollection.description = nema.collection_infos;
  //     if (!this.scannedCollection.funds && nema.collection_funds) this.scannedCollection.funds = nema.collection_funds;
  //     if (dc.language) this.scannedCollection.languages.add(dc.language);
  //     if (!this.scannedCollection.publisher && (nema.publisher || nema.who_scans)) this.scannedCollection.publisher = nema.publisher ? nema.publisher : nema.who_scans;
  //     if (dc.format && (dc.format.indexOf('video') != -1 || dc.format.indexOf('audio') != -1)) this.scannedCollection.typecollection = 'multimedia';
  //   }

  //   /** Create or update notices */
  //   sendCloudNotices() {
  //     this.load = true;
  //     // If all notices are saved, the collection is saved
  //     this.set.addListeNotices(this.scannedData).subscribe({
  //       next: (resp: any) => {
  //         console.log('Création d\'une liste de notices', resp);
  //       },
  //       error: (e) => {
  //         console.error('Erreur sur la création des notices : ', e);
  //         this.load = false;
  //       },
  //       complete: () => {
  //         console.log('Envoi des notices terminé');
  //         this.sendCloudCollection();
  //       }
  //     });
  //   }

  //   /** Edit and manage the scanned collection and send it to database */
  //   sendCloudCollection() {
  //     this.scannedCollection.series = [...this.scannedCollection.series];
  //     this.scannedCollection.notices = [...this.scannedCollection.notices];
  //     this.scannedCollection.languages = [...this.scannedCollection.languages];
  //     this.scannedCollection.idcollection = this.fakeId;
  //     this.set.addCollection(this.scannedCollection).subscribe({
  //       next: (resp: any) => {
  //         console.log('Next', resp);
  //       },
  //       error: (e) => {
  //         this.load = false;
  //         console.error('Notices ok mais la collection bloque', e);
  //       },
  //       complete: () => {
  //         this.load = false;
  //         this.collections.push(this.scannedCollection);
  //         console.info('Collection ajoutée après ses notices');
  //       }
  //     });
  //   }

  //   /** Delete collection's notices then the collection itself */
  //   delCloudNotices() {
  //     this.load = true;
  //     this.set.deleteListeNotices(this.collection.notices).subscribe(
  //       {
  //         next: (resp: any) => {
  //           console.log('Next', resp);
  //         },
  //         error: (e) => {
  //           this.load = false;
  //           console.error(e);
  //         },
  //         complete: () => {
  //           this.load = false;
  //           console.info('complete');
  //         }
  //       }
  //     );
  //   }

  // private normalizeCollection(payload: any): CollectionCloudI {
  //   return {
  //     idcollection: payload.id ?? payload.idcollection ?? '',
  //     title: payload.titre ?? payload.title ?? '',
  //     alias: payload.alias ?? '',
  //     setname: payload.setname ?? payload.alias ?? '',
  //     description: payload.description ?? '',
  //     typecollection: payload.type ?? payload.typecollection ?? 'images',
  //     creator: payload.createur ?? payload.creator ?? '',
  //     funds: payload.fonds ?? payload.funds ?? '',
  //     languages: payload.langue ? [payload.langue] : [],
  //     timecode: payload.date ?? payload.timecode ?? '',
  //     publisher: payload.publisher ?? '',
  //     notices: this.ensureArray(payload.notices),
  //     series: this.ensureArray(payload.series),
  //     draft: false,
  //     lang: payload.langue ?? payload.lang ?? ''
  //   };
  // }

  // private ensureArray(value: any): any[] {
  //   if (!value) return [];
  //   if (Array.isArray(value)) return value;
  //   if (typeof value === 'string') {
  //     try { const parsed = JSON.parse(value); return Array.isArray(parsed) ? parsed : []; }
  //     catch { return []; }
  //   }
  //   return [];
  // }

  // private normalizeNotice(payload: any): NoticeCloudI {
  //   const meta = payload.metadonnees ?? {};
  //   return {
  //     idnotice: payload.id ?? payload.idnotice ?? '',
  //     date: payload.date,
  //     prefix: Array.isArray(payload.prefix) ? payload.prefix : (payload.prefix ? [payload.prefix] : []),
  //     dc: meta.dc ?? payload.dc ?? {},
  //     nema: meta.nema ?? payload.nema ?? {},
  //     media: meta.media ?? payload.media ?? {},
  //     selected: false
  //   };
  // }
}
