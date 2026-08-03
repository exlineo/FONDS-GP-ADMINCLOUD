# Design Document: Angular API Services

## Architecture Overview

This feature creates five new Angular injectable services that mirror the existing service interfaces but use Angular signals for state management and communicate with the Symfony REST API. The services follow a signal-based reactive pattern and coexist alongside the existing services without modification.

### High-Level Architecture

```
┌─────────────────────────────────────────────────────────────────┐
│                       Angular Application                        │
├─────────────────────────────────────────────────────────────────┤
│  Existing Services (unchanged)    │  New API Services (-api)     │
│  ┌─────────────────────────┐     │  ┌─────────────────────────┐ │
│  │ AuthService             │     │  │ AuthApiService           │ │
│  │ CloudGetService         │     │  │ CloudGetApiService       │ │
│  │ CloudEditService        │     │  │ CloudEditApiService      │ │
│  │ MediaService            │     │  │ MediaApiService          │ │
│  │ UserService             │     │  │ UserApiService           │ │
│  └─────────────────────────┘     │  └─────────────────────────┘ │
├─────────────────────────────────────────────────────────────────┤
│                  Shared: Models, TokenService                    │
├─────────────────────────────────────────────────────────────────┤
│         HttpClient + Interceptor Chain (automatic auth)          │
├─────────────────────────────────────────────────────────────────┤
│              Symfony REST API (environment.apiUrl)                │
└─────────────────────────────────────────────────────────────────┘
```

### Design Principles

1. **Signal-first state**: All mutable state uses `signal()` from `@angular/core`, replacing plain class properties
2. **Inject-based DI**: All dependencies obtained via `inject()` instead of constructor parameters
3. **Observable methods**: Methods that return Observables keep that contract for composability
4. **Coexistence**: `providedIn: 'root'` with no module changes, no imports from existing services
5. **Interceptor compatibility**: Standard `HttpClient` usage ensures the existing `SecuriteIntercepteur` and `AdminIntercepteur` automatically attach tokens

---

## Components

### 1. AuthApiService

**File:** `src/app/extranet/systeme/services/auth-api.service.ts`

**Responsibilities:**
- Authenticate users via POST to `/auth/login`
- Manage authentication state via signals
- Handle logout (state reset + navigation)
- Delegate token storage to TokenService

```typescript
import { Injectable, signal, WritableSignal, inject } from '@angular/core';
import { HttpClient } from '@angular/common/http';
import { Router } from '@angular/router';
import { NotificationService } from './notification.service';
import { TokenService } from './token.service';
import { UserModel } from '../modeles/user.modele';
import { environment } from '../../../../environments/environment';

@Injectable({ providedIn: 'root' })
export class AuthApiService {
  private http = inject(HttpClient);
  private router = inject(Router);
  private notService = inject(NotificationService);
  public tokenServ = inject(TokenService);

  auth: WritableSignal<boolean> = signal(false);
  userAuth: WritableSignal<UserModel | null> = signal(null);

  constructor() {
    if (sessionStorage.getItem('auth')) {
      this.auth.set(eval(sessionStorage.getItem('auth')!));
    }
  }

  authUser(u: UserModel): void {
    this.http.post<{ token?: string }>(`${environment.apiUrl}/auth/login`, {
      compte: u.compte,
      mot_de_passe: u.mdp
    }).subscribe({
      next: (retour: any) => {
        if (!retour?.token) {
          this.tokenServ.token = undefined;
        } else {
          this.tokenServ.token = retour.token;
          this.userAuth.set({ compte: u.compte, email: u.email, statut: 1 } as UserModel);
          this.tokenServ.statut = this.userAuth()?.statut ?? 1;
          this.connexion(retour.token);
          this.router.navigateByUrl('/intranet');
          this.notService.openSnackBar('Bienvenue ' + u.email, 'connexion');
        }
      },
      error: () => this.notService.openSnackBar('Erreur de connexion', 'Connexion')
    });
  }

  authLocalUser(u: UserModel): void {
    this.http.post<{ token?: string }>(`${environment.apiUrl}/auth/login`, {
      compte: u.compte,
      mot_de_passe: u.mdp
    }).subscribe({
      next: (user: any) => {
        if (!user?.token) {
          this.notService.openSnackBar('Erreur dans les paramètres de connexion', 'Connexion');
          return;
        }
        this.tokenServ.token = user.token;
        this.userAuth.set({ compte: u.compte, email: u.email, statut: 1 } as UserModel);
        this.tokenServ.statut = this.userAuth()?.statut ?? 1;
        this.connexion(user.token);
      },
      error: () => this.notService.openSnackBar('Erreur dans les paramètres de connexion', 'Connexion'),
      complete: () => {
        this.router.navigateByUrl('/intranet');
        this.notService.openSnackBar('Bienvenue ' + u.email, 'connexion');
      }
    });
  }

  deconnexion(): void {
    this.auth.set(false);
    this.userAuth.set(null);
    this.tokenServ.token = undefined;
    this.tokenServ.statut = 0;
    this.router.navigateByUrl('/');
    sessionStorage.setItem('auth', 'null');
  }

  connexion(token: string | null): void {
    sessionStorage.setItem('auth', 'true');
    this.auth.set(true);
    if (token) {
      this.tokenServ.token = token;
    }
  }
}
```

---

### 2. CloudEditApiService

**File:** `src/app/intranet/systeme/services/cloud-edit-api.service.ts`

**Responsibilities:**
- CRUD operations for collections (POST, PUT, DELETE)
- CRUD operations for notices (POST, PUT, DELETE, batch)
- Payload mapping from domain models to API format

```typescript
import { Injectable, inject } from '@angular/core';
import { HttpClient } from '@angular/common/http';
import { Observable } from 'rxjs';
import { CollectionCloudI, NoticeCloudI } from '../modeles/Types';
import { environment } from '../../../../environments/environment';

@Injectable({ providedIn: 'root' })
export class CloudEditApiService {
  private http = inject(HttpClient);
  private apiBase = environment.apiUrl;

  addCollection(add: CollectionCloudI): Observable<any> {
    return this.http.post(`${this.apiBase}/collections`, this.toCollectionPayload(add));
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
      titre: collection.title,
      alias: collection.alias,
      description: collection.description,
      date: collection.timecode ?? new Date().toISOString(),
      type: collection.typecollection,
      createur: collection.creator,
      fonds: collection.funds ?? '',
      langue: this.getCollectionLanguage(collection) | 'fr'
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
    if (Array.isArray(collection.languages)) return collection.languages[0] ?? 'fr';
    if (collection.languages instanceof Set) {
      return Array.from(collection.languages as Set<string>)[0] ?? 'fr';
    }
    return 'fr';
  }
}
```

---

### 3. CloudGetApiService

**File:** `src/app/intranet/systeme/services/cloud-get-api.service.ts`

**Responsibilities:**
- Fetch collections and notices from the API
- Normalize API responses into domain model format
- Manage loading state via signal
- Scan S3 folders and process XMP data

```typescript
import { Injectable, signal, WritableSignal, inject } from '@angular/core';
import { HttpClient } from '@angular/common/http';
import { CollectionCloud, CollectionCloudI, NoticeCloudI } from '../modeles/Types';
import { CloudEditApiService } from './cloud-edit-api.service';
import { environment } from '../../../../environments/environment';

@Injectable({ providedIn: 'root' })
export class CloudGetApiService {
  private http = inject(HttpClient);
  public set = inject(CloudEditApiService);
  private apiBase = environment.apiUrl;

  collections: WritableSignal<CollectionCloudI[]> = signal([]);
  collection: WritableSignal<CollectionCloudI> = signal(new CollectionCloud());
  notices: WritableSignal<NoticeCloudI[]> = signal([]);
  notice: WritableSignal<NoticeCloudI> = signal(<NoticeCloudI>{});
  scannedFolders: WritableSignal<string[]> = signal([]);
  scannedData: WritableSignal<any[]> = signal([]);
  load: WritableSignal<boolean> = signal(false);

  getCollections(): void {
    this.load.set(true);
    this.http.get<any[]>(`${this.apiBase}/collections`).subscribe({
      next: (collections) => {
        this.collections.set(collections.map((c) => this.normalizeCollection(c)));
      },
      error: () => this.load.set(false),
      complete: () => this.load.set(false)
    });
  }

  getNoticesByCollec(ids: Set<any>): void {
    this.load.set(true);
    this.http.get<any[]>(`${this.apiBase}/notices`).subscribe({
      next: (resp) => {
        const selectedIds = new Set(Array.from(ids).map((id) => String(id)));
        this.notices.set(
          resp
            .filter((notice) => selectedIds.has(String(notice.id ?? notice.idnotice)))
            .map((notice) => this.normalizeNotice(notice))
        );
      },
      error: () => this.load.set(false),
      complete: () => this.load.set(false)
    });
  }

  getFolders(): void {
    this.load.set(true);
    this.scannedFolders.set([]);
    this.http.get<string[]>(`${this.apiBase}/xmp`).subscribe({
      next: (resp) => this.scannedFolders.set(resp),
      error: () => this.load.set(false),
      complete: () => this.load.set(false)
    });
  }

  scanFolder(dir: string): void {
    this.load.set(true);
    this.http.post<any[]>(`${this.apiBase}/xmp`, { body: dir }).subscribe({
      next: (resp) => this.scannedData.set(resp),
      error: () => this.load.set(false),
      complete: () => this.load.set(false)
    });
  }

  private normalizeCollection(payload: any): CollectionCloudI {
    return {
      idcollection: payload.id ?? payload.idcollection ?? '',
      title: payload.titre ?? payload.title ?? '',
      alias: payload.alias ?? '',
      setname: payload.setname ?? payload.alias ?? '',
      description: payload.description ?? '',
      typecollection: payload.type ?? payload.typecollection ?? 'images',
      creator: payload.createur ?? payload.creator ?? '',
      funds: payload.fonds ?? payload.funds ?? '',
      languages: payload.langue ? [payload.langue] : [],
      timecode: payload.date ?? payload.timecode ?? '',
      publisher: payload.publisher ?? '',
      notices: payload.notices ?? [],
      series: payload.series ?? [],
      draft: false,
      lang: payload.langue ?? payload.lang ?? 'fr'
    };
  }

  private normalizeNotice(payload: any): NoticeCloudI {
    return {
      idnotice: payload.id ?? payload.idnotice ?? '',
      date: payload.date,
      prefix: Array.isArray(payload.prefix) ? payload.prefix : (payload.prefix ? [payload.prefix] : []),
      dc: payload.metadonnees ?? payload.dc ?? {},
      nema: payload.nema ?? {},
      media: payload.media ?? {},
      selected: false
    };
  }
}
```

---

### 4. MediaApiService

**File:** `src/app/intranet/systeme/services/media-api.service.ts`

**Responsibilities:**
- CRUD operations for media files
- Signal-based storage of loaded media list
- FormData construction for file uploads

```typescript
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
```

---

### 5. UserApiService

**File:** `src/app/intranet/systeme/services/user-api.service.ts`

**Responsibilities:**
- Fetch user list from the API

```typescript
import { Injectable, inject } from '@angular/core';
import { HttpClient } from '@angular/common/http';
import { Observable } from 'rxjs';
import { UserModel } from '../../systeme/modeles/user.modele';
import { environment } from '../../../../environments/environment';

@Injectable({ providedIn: 'root' })
export class UserApiService {
  private http = inject(HttpClient);
  private apiBase = environment.apiUrl;

  loadListe(): Observable<UserModel[]> {
    return this.http.get<UserModel[]>(`${this.apiBase}/comptes`);
  }
}
```

---

## Interfaces and Data Models

The new services reuse existing model interfaces without modification:

| Model | Location | Usage |
|-------|----------|-------|
| `UserModel` | `src/app/extranet/systeme/modeles/user.modele.ts` | Auth state, user list |
| `CollectionCloudI` | `src/app/intranet/systeme/modeles/Types.ts` | Collection CRUD |
| `CollectionCloud` | `src/app/intranet/systeme/modeles/Types.ts` | Default collection instance |
| `NoticeCloudI` | `src/app/intranet/systeme/modeles/Types.ts` | Notice CRUD |
| `PrefixCloudI` | `src/app/intranet/systeme/modeles/Types.ts` | Schema prefix config |
| `MediaModel` | `src/app/intranet/systeme/modeles/media.modele.ts` | Media CRUD |

### API Payload Mapping

The services translate between domain models and API payloads:

**Collection mapping (domain → API):**
```
title       → titre
alias       → alias (unchanged)
description → description (unchanged)
timecode    → date
typecollection → type
creator     → createur
funds       → fonds
languages[0] / lang → langue
```

**Notice mapping (domain → API):**
```
date   → date
prefix → prefix (array)
dc     → metadonnees.dc
nema   → metadonnees.nema
media  → metadonnees.media
```

**Collection mapping (API → domain):**
```
id / idcollection → idcollection
titre / title     → title
alias             → alias
type / typecollection → typecollection
createur / creator → creator
fonds / funds      → funds
langue             → languages[] and lang
date / timecode    → timecode
```

---

## Error Handling

| Scenario | Behavior |
|----------|----------|
| Login failure (AuthApiService) | Call `NotificationService.openSnackBar()` with error message; state remains unauthenticated |
| Data fetch failure (CloudGetApiService) | Set `load` signal to `false`; log error to console |
| CRUD failure (CloudEditApiService) | Log error to console; no state mutation |
| Media operation failure | Observable propagates error to subscriber |

---

## Dependency Graph

```
AuthApiService
  ├── HttpClient
  ├── Router
  ├── NotificationService
  └── TokenService

CloudEditApiService
  └── HttpClient

CloudGetApiService
  ├── HttpClient
  └── CloudEditApiService

MediaApiService
  └── HttpClient

UserApiService
  └── HttpClient
```

All services depend on `environment.apiUrl` for base URL configuration. The existing `SecuriteIntercepteur` and `AdminIntercepteur` intercept all HttpClient requests automatically through the Angular DI system.

---

## File Placement

| Service | File Path |
|---------|-----------|
| AuthApiService | `src/app/extranet/systeme/services/auth-api.service.ts` |
| CloudGetApiService | `src/app/intranet/systeme/services/cloud-get-api.service.ts` |
| CloudEditApiService | `src/app/intranet/systeme/services/cloud-edit-api.service.ts` |
| MediaApiService | `src/app/intranet/systeme/services/media-api.service.ts` |
| UserApiService | `src/app/intranet/systeme/services/user-api.service.ts` |

---

## Correctness Properties

*A property is a characteristic or behavior that should hold true across all valid executions of a system — essentially, a formal statement about what the system should do. Properties serve as the bridge between human-readable specifications and machine-verifiable correctness guarantees.*

### Property 1: Login success updates auth state

*For any* valid UserModel with non-empty `compte` and `mdp`, when the login HTTP POST returns a response containing a `token` field, calling `authUser` or `authLocalUser` SHALL result in `auth` signal being `true` and `userAuth` signal containing the user's data.

**Validates: Requirements 1.3, 1.4, 1.6**

### Property 2: Login failure preserves unauthenticated state

*For any* UserModel, when the login HTTP POST returns an error or a response without a `token` field, the `auth` signal SHALL remain `false` and `userAuth` signal SHALL remain `null`.

**Validates: Requirements 1.9**

### Property 3: Deconnexion resets all auth state

*For any* previously authenticated state (any UserModel, any token value), calling `deconnexion` SHALL result in `auth` signal being `false`, `userAuth` signal being `null`, `tokenServ.token` being `undefined`, and `tokenServ.statut` being `0`.

**Validates: Requirements 1.5**

### Property 4: Collection payload round-trip mapping

*For any* valid `CollectionCloudI` object, the `toCollectionPayload` mapping SHALL produce a payload where `payload.titre === collection.title`, `payload.alias === collection.alias`, `payload.createur === collection.creator`, `payload.type === collection.typecollection`, and `payload.fonds === (collection.funds ?? '')`.

**Validates: Requirements 3.1, 3.2**

### Property 5: Notice payload round-trip mapping

*For any* valid `NoticeCloudI` object, the `toNoticePayload` mapping SHALL produce a payload where `payload.metadonnees.dc === notice.dc`, `payload.prefix` is always an array, and `payload.date` is always defined (falling back to current ISO date).

**Validates: Requirements 3.4, 3.5, 3.6**

### Property 6: Collection normalization preserves data

*For any* API response object representing a collection, `normalizeCollection` SHALL produce a `CollectionCloudI` where all fields are populated from the response using the documented field mapping (titre→title, createur→creator, etc.) with appropriate defaults for missing fields.

**Validates: Requirements 2.8**

### Property 7: Notice normalization preserves data

*For any* API response object representing a notice, `normalizeNotice` SHALL produce a `NoticeCloudI` where `idnotice` is extracted from `id` or `idnotice`, `prefix` is always an array, and `dc` is extracted from `metadonnees` or `dc` field.

**Validates: Requirements 2.9**

### Property 8: Notice filtering by ID set

*For any* set of IDs and any array of API notice responses, `getNoticesByCollec` SHALL store in the `notices` signal only those notices whose `id` or `idnotice` (as string) is contained in the input ID set.

**Validates: Requirements 2.9**

### Property 9: Load signal lifecycle

*For any* data-fetching method in CloudGetApiService (`getCollections`, `getNoticesByCollec`, `getFolders`, `scanFolder`), the `load` signal SHALL be `true` while the HTTP request is in flight and SHALL be `false` after the request completes (whether success or error).

**Validates: Requirements 2.14, 2.15**

### Property 10: deleteListeNotices ID conversion

*For any* array of string IDs representing valid integers, `deleteListeNotices` SHALL send a DELETE request body containing the corresponding numeric (Number) array where each element equals `Number(stringId)`.

**Validates: Requirements 3.8**

### Property 11: loadAllMedias signal assignment

*For any* array of `MediaModel` objects returned by the `/media` endpoint, calling `loadAllMedias` SHALL result in the `initMedias` signal containing that exact array.

**Validates: Requirements 4.7**

### Property 12: All API requests use environment.apiUrl base

*For any* HTTP request made by any of the five API services, the request URL SHALL start with the value of `environment.apiUrl`.

**Validates: Requirements 3.11, 4.10, 5.4, 8.2**
