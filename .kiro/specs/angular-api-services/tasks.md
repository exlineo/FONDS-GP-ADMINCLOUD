# Implementation Plan: Angular API Services

## Overview

Create five new Angular injectable services (AuthApiService, CloudEditApiService, CloudGetApiService, MediaApiService, UserApiService) that mirror existing service interfaces using Angular signals for state and `inject()` for DI, communicating with the Symfony REST API via HttpClient. Services are placed alongside existing files with an `-api` suffix and require no modifications to existing code.

## Tasks

- [x] 1. Create CloudEditApiService
  - [x] 1.1 Implement CloudEditApiService with collection and notice CRUD methods
    - Create `src/app/intranet/systeme/services/cloud-edit-api.service.ts`
    - Implement `@Injectable({ providedIn: 'root' })` class with `inject(HttpClient)`
    - Implement `addCollection`, `updateCollection`, `deleteCollection` methods with proper URL construction using `environment.apiUrl`
    - Implement `addNotice`, `addListeNotices`, `postNotice`, `deleteNotice`, `deleteListeNotices` methods
    - Implement private `toCollectionPayload` and `toNoticePayload` mapping helpers
    - Implement private `getCollectionLanguage` helper
    - _Requirements: 3.1, 3.2, 3.3, 3.4, 3.5, 3.6, 3.7, 3.8, 3.9, 3.10, 3.11_

  - [x] 1.2 Write property test for collection payload mapping
    - **Property 4: Collection payload round-trip mapping**
    - **Validates: Requirements 3.1, 3.2**

  - [x] 1.3 Write property test for notice payload mapping
    - **Property 5: Notice payload round-trip mapping**
    - **Validates: Requirements 3.4, 3.5, 3.6**

  - [x] 1.4 Write property test for deleteListeNotices ID conversion
    - **Property 10: deleteListeNotices ID conversion**
    - **Validates: Requirements 3.8**

- [x] 2. Create AuthApiService
  - [x] 2.1 Implement AuthApiService with signal-based auth state and login/logout methods
    - Create `src/app/extranet/systeme/services/auth-api.service.ts`
    - Implement `@Injectable({ providedIn: 'root' })` class with `inject()` for HttpClient, Router, NotificationService, TokenService
    - Implement `auth` WritableSignal<boolean> and `userAuth` WritableSignal<UserModel | null>
    - Implement constructor with sessionStorage restoration
    - Implement `authUser` method with POST to `/auth/login`, signal updates on success, NotificationService on error
    - Implement `authLocalUser` method with same POST endpoint and different success/error handling flow
    - Implement `deconnexion` method resetting all state and navigating to root
    - Implement `connexion` method setting auth signal and storing token
    - _Requirements: 1.1, 1.2, 1.3, 1.4, 1.5, 1.6, 1.7, 1.8, 1.9_

  - [x] 2.2 Write property test for login success state update
    - **Property 1: Login success updates auth state**
    - **Validates: Requirements 1.3, 1.4, 1.6**

  - [x] 2.3 Write property test for login failure preserving state
    - **Property 2: Login failure preserves unauthenticated state**
    - **Validates: Requirements 1.9**

  - [x] 2.4 Write property test for deconnexion state reset
    - **Property 3: Deconnexion resets all auth state**
    - **Validates: Requirements 1.5**

- [x] 3. Create CloudGetApiService
  - [x] 3.1 Implement CloudGetApiService with signal state and data fetching methods
    - Create `src/app/intranet/systeme/services/cloud-get-api.service.ts`
    - Implement `@Injectable({ providedIn: 'root' })` class with `inject()` for HttpClient and CloudEditApiService
    - Implement all WritableSignal state properties: `collections`, `collection`, `notices`, `notice`, `scannedFolders`, `scannedData`, `load`
    - Implement `getCollections` method with GET to `/collections` and `normalizeCollection` mapping
    - Implement `getNoticesByCollec` method with GET to `/notices`, ID filtering, and `normalizeNotice` mapping
    - Implement `getFolders` method with GET to `/xmp`
    - Implement `scanFolder` method with POST to `/xmp`
    - Implement private `normalizeCollection` and `normalizeNotice` helper methods
    - Ensure `load` signal is set to `true` before each request and `false` on completion/error
    - _Requirements: 2.1, 2.2, 2.3, 2.4, 2.5, 2.6, 2.7, 2.8, 2.9, 2.10, 2.11, 2.12, 2.13, 2.14, 2.15_

  - [x] 3.2 Write property test for collection normalization
    - **Property 6: Collection normalization preserves data**
    - **Validates: Requirements 2.8**

  - [x] 3.3 Write property test for notice normalization
    - **Property 7: Notice normalization preserves data**
    - **Validates: Requirements 2.9**

  - [x] 3.4 Write property test for notice filtering by ID set
    - **Property 8: Notice filtering by ID set**
    - **Validates: Requirements 2.9**

  - [x] 3.5 Write property test for load signal lifecycle
    - **Property 9: Load signal lifecycle**
    - **Validates: Requirements 2.14, 2.15**

- [x] 4. Checkpoint - Validate core services
  - Ensure all tests pass, ask the user if questions arise.

- [x] 5. Create MediaApiService
  - [x] 5.1 Implement MediaApiService with signal state and media CRUD methods
    - Create `src/app/intranet/systeme/services/media-api.service.ts`
    - Implement `@Injectable({ providedIn: 'root' })` class with `inject(HttpClient)`
    - Implement `initMedias` WritableSignal<MediaModel[]> initialized to empty array
    - Implement `createMedia` method with FormData POST to `/media`
    - Implement `readMedia` method with GET to `/media/{id}`
    - Implement `updateMedia` method with PUT to `/media/{id}`
    - Implement `deleteMedia` method with DELETE to `/media/{id}`
    - Implement `readAllMedia` method with GET to `/media`
    - Implement `loadAllMedias` method that calls `readAllMedia` and updates `initMedias` signal
    - _Requirements: 4.1, 4.2, 4.3, 4.4, 4.5, 4.6, 4.7, 4.8, 4.9, 4.10_

  - [x] 5.2 Write property test for loadAllMedias signal assignment
    - **Property 11: loadAllMedias signal assignment**
    - **Validates: Requirements 4.7**

- [x] 6. Create UserApiService
  - [x] 6.1 Implement UserApiService with loadListe method
    - Create `src/app/intranet/systeme/services/user-api.service.ts`
    - Implement `@Injectable({ providedIn: 'root' })` class with `inject(HttpClient)`
    - Implement `loadListe` method with GET to `/comptes` returning Observable<UserModel[]>
    - _Requirements: 5.1, 5.2, 5.3, 5.4_

- [x] 7. Cross-service validation
  - [x] 7.1 Write property test for environment.apiUrl base URL usage
    - **Property 12: All API requests use environment.apiUrl base**
    - **Validates: Requirements 3.11, 4.10, 5.4, 8.2**

  - [x] 7.2 Write unit tests verifying inject() pattern and providedIn: 'root'
    - Verify each service uses `inject()` for all dependencies
    - Verify each service uses `providedIn: 'root'`
    - Verify no service imports from existing services (except shared models and TokenService)
    - _Requirements: 6.4, 7.1, 7.2, 7.3, 7.4, 8.1_

- [x] 8. Final checkpoint - Ensure all tests pass
  - Ensure all tests pass, ask the user if questions arise.

## Notes

- Tasks marked with `*` are optional and can be skipped for faster MVP
- Each task references specific requirements for traceability
- Checkpoints ensure incremental validation
- Property tests validate universal correctness properties from the design document
- Unit tests validate specific examples and edge cases
- The project uses Jasmine/Karma as the test framework (`ng test`)
- CloudEditApiService is created first (task 1) since CloudGetApiService depends on it via `inject()`
- All services use `environment.apiUrl` as base URL and rely on the existing interceptor chain for auth headers
- No existing files are modified — all new files are created alongside existing services

## Task Dependency Graph

```json
{
  "waves": [
    { "id": 0, "tasks": ["1.1", "6.1"] },
    { "id": 1, "tasks": ["1.2", "1.3", "1.4", "2.1", "5.1"] },
    { "id": 2, "tasks": ["2.2", "2.3", "2.4", "3.1", "5.2"] },
    { "id": 3, "tasks": ["3.2", "3.3", "3.4", "3.5", "7.1", "7.2"] }
  ]
}
```
