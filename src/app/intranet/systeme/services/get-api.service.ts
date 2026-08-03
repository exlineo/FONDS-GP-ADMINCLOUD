import { Injectable, signal, WritableSignal, inject } from '@angular/core';
import { HttpClient } from '@angular/common/http';
import { CollectionCloud, CollectionCloudI, NoticeCloudI, PrefixCloudI } from '../modeles/Types';
import { EditApiService } from './edit-api.service';
import { environment } from '../../../../environments/environment';

@Injectable({ providedIn: 'root' })
export class GetApiService {
  private http = inject(HttpClient);
  public set = inject(EditApiService);
  private apiBase = environment.apiUrl;

  config: { stockage: string, schemas: any, source: string } = { stockage: '', schemas: {}, source: environment.source };
  api!: string;
  prefixs: Array<PrefixCloudI> = []; // List of prefixes loaded from configuration


  collections: Array<CollectionCloudI> = [];
  collection?: CollectionCloudI;
  notices: Array<NoticeCloudI> = [];
  notice?: NoticeCloudI;
  scannedFolders: Array<any> = [];
  scannedData: Array<any> = [];
  scannedCollection: CollectionCloudI = new CollectionCloud(); // Enregistrer les données de collection après un scan
  loading: WritableSignal<boolean> = signal(false);
  /** @deprecated Use loading() signal instead */
  get load(): boolean { return this.loading(); }
  set load(value: boolean) { this.loading.set(value); }
  fakeId: string = '';


  /** Get config parameters to call api and ressources 
   * conf > la configuration à charger (1 par défaut)
  */
  getConfig(conf?:number) {
    this.api = environment.apiUrl;
    this.set.api = this.api;

    this.http.get<any[]>(this.api + '/configurations/' + (conf || environment.source)).subscribe({
      next: (p: any) => {
        this.config.source = p.source;
        this.config.schemas = p.schema;
        this.config.stockage = p.stockage;
        // Get list of prefixes from the configuration schemas
        for (let s in this.config.schemas) {
          if (typeof this.config.schemas[s] !== 'string') this.prefixs.push(this.config.schemas[s]);
        }
      },
      error: (e) => console.error('Erreur chargement configuration', e),
      complete: () => console.log('Configuration chargée', this.config)
    });
  };

  getCollections(): void {
    this.load = true;
    this.http.get<any[]>(`${this.apiBase}/collections`).subscribe({
      next: (collections) => {
        this.collections = collections;
      },
      error: () => this.load = false,
      complete: () => this.load = false
    });
  }

  getNoticesByCollec(ids: Set<any>): void {
    this.load = true;
    this.http.get<any[]>(`${this.apiBase}/notices`).subscribe({
      next: (resp) => {
        const selectedIds = new Set(Array.from(ids).map((id) => String(id)));
        this.notices = resp;
        console.log("Notices de la collection chargées", this.notices);
      },
      error: () => this.load = false,
      complete: () => this.load = false
    });
  }

  getCollecEtNotices(id: number | string): void {
    this.load = true;
    this.http.get<CollectionCloudI>(`${this.apiBase}/collections/${id}/notices`).subscribe({
      next: (col) => {
        this.collection = col;
        console.log("Notices de la collection chargées", this.collection);
      },
      error: () => this.load = false,
      complete: () => this.load = false
    });
  }

  getFolders(): void {
    this.load = true;
    this.scannedFolders = [];
    this.http.get<string[]>(`${this.apiBase}/xmp`).subscribe({
      next: (resp) => this.scannedFolders = resp,
      error: () => this.load = false,
      complete: () => this.load = false
    });
  }

  scanFolder(dir: string): void {
    this.load = true;
    this.scannedCollection = new CollectionCloud();
    this.http.post<any[]>(`${this.apiBase}/xmp`, { body: dir }).subscribe({
      next: (resp) => {
        this.scannedData = resp;
        this.scannedData.forEach((n: NoticeCloudI) => this.setScannedCollection(n));
      },
      error: () => this.load = false,
      complete: () => this.load = false
    });
  }
  //   /** Create or update notices */
  sendCloudNotices() {
    this.load = true;
    console.log(this.notices, this.collection);
    
    this.set.addNoticesCollection(this.notices).subscribe({
          next: res => {
            console.log("Notices créées", res);
            this.set.addCollection(this.scannedCollection, res.ids)},
          error: er => this.load = false,
          complete:()=> this.load = false
        });
  }

  /** Get data to create a collection from scanned set of data */
  setScannedCollection(n: NoticeCloudI) {
    // this.notices.push(this.setNotice(n));
    this.notices.push(n);

    const nema = n.nema ?? {};
    const dc = n.dc ?? {};

    // Create series
    if (nema.series) {
      let series = [];
      if (nema.series.indexOf(',') != -1) {
        series = nema.series.split(',');
      } else if (nema.series.indexOf(';') != -1) {
        series = nema.series.split(';');
      } else {
        series.push(nema.series);
      }
      series.forEach((s: any) => {
        if (!this.scannedCollection.series.includes(s.trim())) {
          this.scannedCollection.series.push(s.trim())
        }
      });
    }
    // Add notices ids to collection list of notices
    // this.scannedCollection.notices.push(n.idnotice);
    // Add Data to collection
    if (this.scannedCollection.titre.length == 0 && nema.collection_name) this.scannedCollection.titre = nema.collection_name;
    if (this.scannedCollection.alias.length == 0 && nema.set_name) this.scannedCollection.alias = nema.set_name.toLowerCase().replace(' ', '-');
    if (this.scannedCollection.setname.length == 0 && nema.set_name) this.scannedCollection.setname = nema.set_name;
    if (this.scannedCollection.createur.length == 0 && nema.collection_manager) this.scannedCollection.createur = nema.collection_manager;
    if (!this.scannedCollection.date) this.scannedCollection.date = Date.now();
    if (this.scannedCollection.description.length == 0 && nema.collection_infos) this.scannedCollection.description = nema.collection_infos;
    if (!this.scannedCollection.fonds && nema.collection_funds) this.scannedCollection.fonds = nema.collection_funds;
    if (dc.language) this.scannedCollection.langue = dc.language;
    if (!this.scannedCollection.publisher && (nema.publisher || nema.who_scans)) this.scannedCollection.publisher = nema.publisher ? nema.publisher : nema.who_scans;
    if (dc.format && (dc.format.indexOf('video') != -1 || dc.format.indexOf('audio') != -1)) this.scannedCollection.type = 'multimedia';
  }
}
