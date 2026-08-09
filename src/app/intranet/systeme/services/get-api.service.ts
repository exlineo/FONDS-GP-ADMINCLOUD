import { Injectable, signal, WritableSignal, inject } from '@angular/core';
import { HttpClient } from '@angular/common/http';
import { CollectionCloud, CollectionCloudI, NoticeCloudI, PrefixCloudI } from '../modeles/Types';
import { EditApiService } from './edit-api.service';
import { ImportNoticesService, ImportResult } from './import-notices.service';
import { environment } from '../../../../environments/environment';

@Injectable({ providedIn: 'root' })
export class GetApiService {
  private http = inject(HttpClient);
  public set = inject(EditApiService);
  public importService = inject(ImportNoticesService);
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
  getConfig(conf?: number) {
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
    this.notices = []; // Vider les notices précédentes pour éviter les doublons
    this.http.post<any[]>(`${this.apiBase}/xmp`, { body: dir }).subscribe({
      next: (resp) => {
        this.scannedData = resp;
        this.scannedData.forEach((n: NoticeCloudI) => this.setScannedCollection(n));
      },
      error: () => this.load = false,
      complete: () => this.load = false
    });
  }
  //   /** Create or update notices using the bulk import endpoint */
  async sendCloudNotices(): Promise<void> {
    this.load = true;
    console.log(this.notices, this.collection);

    // Prepare payload in the format expected by POST /notices/import
    const payload = this.notices.map(n => this.toImportPayload(n));

    // Client-side validation
    const localErrors = this.importService.validateLocally(payload);
    if (localErrors.length > 0) {
      console.error('Erreurs de validation locale', localErrors);
      this.load = false;
      this.lastImportResult = {
        totalInserted: 0,
        allIds: [],
        errors: new Map([[0, { type: 'validation', details: localErrors, originalIndices: localErrors.map(e => e.index) }]]),
        success: false
      };
      return;
    }

    try {
      const result = await this.importService.importNotices(payload);
      this.lastImportResult = result;

      if (result.success && result.allIds.length > 0) {
        // Create/update the collection with the returned IDs
        this.set.addCollection(this.scannedCollection, result.allIds);
        // Vider les notices après création pour éviter un renvoi accidentel
        this.notices = [];
      }
    } catch (e) {
      console.error('Erreur import notices', e);
    } finally {
      this.load = false;
    }
  }

  /** Latest import result (used by UI for progress/errors display) */
  lastImportResult: ImportResult | null = null;

  /** Convert a NoticeCloudI to the import endpoint payload format */
  private toImportPayload(notice: NoticeCloudI): any {
    return {
      date: notice.date ?? new Date().toISOString().slice(0, 10),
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

  /** Get data to create a collection from scanned set of data */
  setScannedCollection(n: NoticeCloudI) {
    // Assign prefixes based on metadata present in the notice
    if (!n.prefix || !Array.isArray(n.prefix) || n.prefix.length === 0) {
      n.prefix = this.detectPrefixes(n);
    }

    this.notices.push(n);

    const nema = n.nema ?? {};
    const dc = n.dc ?? {};

    // Create series
    if (nema.series) {
      let series: Array<string> = [];
      if (Array.isArray(nema.series)) {
        series = nema.series;
      } else if (typeof nema.series === 'string') {
        if (nema.series.indexOf(',') !== -1) {
          series = nema.series.split(',');
        } else if (nema.series.indexOf(';') !== -1) {
          series = nema.series.split(';');
        } else {
          series = [nema.series];
        }
      }
      series.forEach((s: string) => {
        const trimmed = s.trim();
        if (trimmed && !this.scannedCollection.series.includes(trimmed)) {
          this.scannedCollection.series.push(trimmed);
        }
      });
    }
    // Add notices ids to collection list of notices
    // this.scannedCollection.notices.push(n.idnotice);
    // Add Data to collection
    if (this.scannedCollection.titre.length == 0 && nema.collection_name) this.scannedCollection.titre = nema.collection_name;
    if (this.scannedCollection.alias.length == 0 && nema.set_name) this.scannedCollection.alias = nema.set_name.toLowerCase().replace(' ', '-');
    if (this.scannedCollection.setname.length == 0 && nema.set_name) this.scannedCollection.setname = nema.set_name;
    if (this.scannedCollection.createur.length == 0) {
      const creator = nema.collection_manager || nema.creator || dc.creator;
      if (creator) this.scannedCollection.createur = Array.isArray(creator) ? creator[0] : creator;
    }
    if (!this.scannedCollection.date) this.scannedCollection.date = Date.now();
    if (this.scannedCollection.description.length == 0 && nema.collection_infos) this.scannedCollection.description = nema.collection_infos;
    if (!this.scannedCollection.fonds && nema.collection_funds) this.scannedCollection.fonds = nema.collection_funds;
    if (dc.language && !this.scannedCollection.lang) {
      const langMap: Record<string, string> = { 'fr': 'fr_FR', 'en': 'en_UK', 'de': 'de_DE', 'oc': 'oc_OC' };
      const raw = Array.isArray(dc.language) ? dc.language[0] : dc.language;
      const code = raw.trim().toLowerCase().slice(0, 2);
      this.scannedCollection.lang = langMap[code] ?? 'fr_FR';
    }
    if (!this.scannedCollection.publisher && (nema.publisher || nema.who_scans)) this.scannedCollection.publisher = nema.publisher ? nema.publisher : nema.who_scans;
    if (dc.format && (dc.format.indexOf('video') != -1 || dc.format.indexOf('audio') != -1)) this.scannedCollection.type = 'multimedia';
  }

  /**
   * Detect which OAI prefixes are present in the notice's metadata.
   * Maps metadata keys (dc, nema, media, etc.) to their corresponding
   * OAI prefix identifiers from the loaded configuration.
   * Falls back to 'oai_' + key convention if configuration is not loaded.
   */
  private detectPrefixes(notice: NoticeCloudI): string[] {
    const prefixes: string[] = [];

    // Map of metadata keys to check in the notice
    const metadataKeys: { key: keyof NoticeCloudI; fallbackPrefix: string }[] = [
      { key: 'dc', fallbackPrefix: 'oai_dc' },
      { key: 'nema', fallbackPrefix: 'oai_nema' },
      { key: 'media', fallbackPrefix: 'oai_media' }
    ];

    for (const { key, fallbackPrefix } of metadataKeys) {
      const value = notice[key];
      if (value && typeof value === 'object' && Object.keys(value).length > 0) {
        // Try to find the matching prefix from loaded configuration
        const configPrefix = this.prefixs.find(
          p => p.prefix === fallbackPrefix || p.id === key
        );
        prefixes.push(configPrefix ? configPrefix.prefix : fallbackPrefix);
      }
    }

    // If no metadata found, default to oai_dc
    return prefixes.length > 0 ? prefixes : ['oai_dc'];
  }
}
