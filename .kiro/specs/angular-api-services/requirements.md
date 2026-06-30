# Requirements Document

## Introduction

Create duplicate Angular services that mirror the existing service interfaces (AuthService, CloudGetService, CloudEditService, MediaService, UserService) but use Angular signals for state management and communicate with the new Symfony REST API. The new services are placed alongside existing files with an `-api` suffix and do not require modifications to existing components or services.

## Glossary

- **API_Service**: A new Angular injectable service that communicates with the Symfony REST API using HttpClient and manages state via Angular signals
- **Signal_State**: An Angular `signal()` primitive used to hold reactive state instead of mutable class properties
- **Existing_Service**: One of the five current services (AuthService, CloudGetService, CloudEditService, MediaService, UserService) whose interface the API_Service mirrors
- **Symfony_API**: The REST API backend accessible at `environment.apiUrl` (http://localhost:8000/api) with routes documented in API_ROUTES.md
- **HttpClient**: Angular's built-in HTTP client used for making REST requests
- **Interceptor_Chain**: The existing SecuriteIntercepteur and AdminIntercepteur that automatically attach authentication headers to HTTP requests

## Requirements

### Requirement 1: Auth API Service Creation

**User Story:** As a developer, I want an AuthApiService that mirrors AuthService's authentication functionality using signals, so that I can authenticate users through the Symfony API without modifying existing code.

#### Acceptance Criteria

1. THE API_Service SHALL expose a `auth` signal of type `WritableSignal<boolean>` that mirrors the `auth` property of the Existing_Service
2. THE API_Service SHALL expose a `userAuth` signal of type `WritableSignal<UserModel | null>` that mirrors the `userAuth` property of the Existing_Service
3. WHEN `authUser` is called with a UserModel, THE API_Service SHALL send a POST request to the Symfony_API login endpoint and update Signal_State upon success
4. WHEN `authLocalUser` is called with a UserModel, THE API_Service SHALL send a POST request to the Symfony_API login endpoint and update Signal_State upon success
5. WHEN `deconnexion` is called, THE API_Service SHALL reset all Signal_State values to their default unauthenticated state and navigate to the root route
6. WHEN `connexion` is called with a token, THE API_Service SHALL set the `auth` signal to true and store the token via TokenService
7. THE API_Service SHALL be placed in the file `src/app/extranet/systeme/services/auth-api.service.ts`
8. THE API_Service SHALL use `inject()` to obtain dependencies (HttpClient, Router, NotificationService, TokenService)
9. IF the login POST request fails, THEN THE API_Service SHALL notify the user via NotificationService and retain the unauthenticated Signal_State

### Requirement 2: Cloud Get API Service Creation

**User Story:** As a developer, I want a CloudGetApiService that mirrors CloudGetService's data retrieval functionality using signals, so that I can fetch collections, notices, and folder data from the Symfony API.

#### Acceptance Criteria

1. THE API_Service SHALL expose a `collections` signal of type `WritableSignal<CollectionCloudI[]>` initialized to an empty array
2. THE API_Service SHALL expose a `collection` signal of type `WritableSignal<CollectionCloudI>` initialized to a default CollectionCloud instance
3. THE API_Service SHALL expose a `notices` signal of type `WritableSignal<NoticeCloudI[]>` initialized to an empty array
4. THE API_Service SHALL expose a `notice` signal of type `WritableSignal<NoticeCloudI>` initialized to an empty object cast as NoticeCloudI
5. THE API_Service SHALL expose a `scannedFolders` signal of type `WritableSignal<string[]>` initialized to an empty array
6. THE API_Service SHALL expose a `scannedData` signal of type `WritableSignal<any[]>` initialized to an empty array
7. THE API_Service SHALL expose a `load` signal of type `WritableSignal<boolean>` initialized to false
8. WHEN `getCollections` is called, THE API_Service SHALL send a GET request to the `/collections` endpoint and update the `collections` signal with normalized data
9. WHEN `getNoticesByCollec` is called with a set of IDs, THE API_Service SHALL send a GET request to the `/notices` endpoint and update the `notices` signal with filtered and normalized results
10. WHEN `getFolders` is called, THE API_Service SHALL send a GET request to the `/xmp` endpoint and update the `scannedFolders` signal
11. WHEN `scanFolder` is called with a directory path, THE API_Service SHALL send a POST request to the `/xmp` endpoint and update the `scannedData` signal with processed results
12. THE API_Service SHALL be placed in the file `src/app/intranet/systeme/services/cloud-get-api.service.ts`
13. THE API_Service SHALL use `inject()` to obtain HttpClient and CloudEditApiService dependencies
14. WHILE a data loading operation is in progress, THE API_Service SHALL set the `load` signal to true
15. WHEN a data loading operation completes or fails, THE API_Service SHALL set the `load` signal to false

### Requirement 3: Cloud Edit API Service Creation

**User Story:** As a developer, I want a CloudEditApiService that mirrors CloudEditService's CRUD functionality using signals, so that I can create, update, and delete collections and notices through the Symfony API.

#### Acceptance Criteria

1. WHEN `addCollection` is called with a CollectionCloudI object, THE API_Service SHALL send a POST request to the `/collections` endpoint with the mapped payload and return an Observable
2. WHEN `updateCollection` is called with a CollectionCloudI object, THE API_Service SHALL send a PUT request to the `/collections/{alias}` endpoint with the mapped payload and return an Observable
3. WHEN `deleteCollection` is called with a collection alias string, THE API_Service SHALL send a DELETE request to the `/collections/{alias}` endpoint
4. WHEN `addNotice` is called with a NoticeCloudI object, THE API_Service SHALL send a POST request to the `/notices` endpoint with the mapped payload
5. WHEN `addListeNotices` is called with an array of NoticeCloudI objects, THE API_Service SHALL send a POST request to the `/notices/batch` endpoint with the mapped payload array and return an Observable
6. WHEN `postNotice` is called with a NoticeCloudI object, THE API_Service SHALL send a PUT request to the `/notices/{id}` endpoint with the mapped payload
7. WHEN `deleteNotice` is called with an ID string, THE API_Service SHALL send a DELETE request to the `/notices/{id}` endpoint
8. WHEN `deleteListeNotices` is called with an array of ID strings, THE API_Service SHALL send a DELETE request to the `/notices/batch` endpoint with the numeric ID array as body and return an Observable
9. THE API_Service SHALL be placed in the file `src/app/intranet/systeme/services/cloud-edit-api.service.ts`
10. THE API_Service SHALL use `inject()` to obtain the HttpClient dependency
11. THE API_Service SHALL use `environment.apiUrl` as the base URL for all requests

### Requirement 4: Media API Service Creation

**User Story:** As a developer, I want a MediaApiService that mirrors MediaService's media CRUD functionality using signals, so that I can manage media files through the Symfony API.

#### Acceptance Criteria

1. THE API_Service SHALL expose an `initMedias` signal of type `WritableSignal<MediaModel[]>` initialized to an empty array
2. WHEN `createMedia` is called with a MediaModel, THE API_Service SHALL send a POST request with FormData to the `/media` endpoint and return an Observable
3. WHEN `readMedia` is called with a numeric ID, THE API_Service SHALL send a GET request to the `/media/{id}` endpoint and return an Observable of MediaModel array
4. WHEN `updateMedia` is called with a MediaModel, THE API_Service SHALL send a PUT request to the `/media/{id}` endpoint and return an Observable
5. WHEN `deleteMedia` is called with a MediaModel, THE API_Service SHALL send a DELETE request to the `/media/{id}` endpoint and return an Observable
6. WHEN `readAllMedia` is called, THE API_Service SHALL send a GET request to the `/media` endpoint and return an Observable of MediaModel array
7. WHEN `loadAllMedias` is called, THE API_Service SHALL call `readAllMedia` and update the `initMedias` signal with the response data
8. THE API_Service SHALL be placed in the file `src/app/intranet/systeme/services/media-api.service.ts`
9. THE API_Service SHALL use `inject()` to obtain the HttpClient dependency
10. THE API_Service SHALL use `environment.apiUrl` as the base URL for all requests

### Requirement 5: User API Service Creation

**User Story:** As a developer, I want a UserApiService that mirrors UserService's user listing functionality using signals, so that I can retrieve user data from the Symfony API.

#### Acceptance Criteria

1. WHEN `loadListe` is called, THE API_Service SHALL send a GET request to the `/comptes` endpoint and return an Observable of UserModel array
2. THE API_Service SHALL be placed in the file `src/app/intranet/systeme/services/user-api.service.ts`
3. THE API_Service SHALL use `inject()` to obtain the HttpClient dependency
4. THE API_Service SHALL use `environment.apiUrl` as the base URL for all requests

### Requirement 6: Signal-Based State Management

**User Story:** As a developer, I want all new API services to use Angular signals instead of mutable class properties, so that state changes are reactive and trackable without RxJS subscriptions for state.

#### Acceptance Criteria

1. THE API_Service SHALL use `signal()` from `@angular/core` for all mutable state properties that were plain class properties in the Existing_Service
2. THE API_Service SHALL use `computed()` from `@angular/core` for any derived state that depends on other signals
3. THE API_Service SHALL retain Observable return types on methods that previously returned Observables (for composability with existing subscribe patterns)
4. THE API_Service SHALL use `inject()` from `@angular/core` for dependency injection instead of constructor parameters

### Requirement 7: Non-Modification of Existing Code

**User Story:** As a developer, I want the new API services to coexist with existing services without any modifications to existing components, modules, or services, so that the current application remains unaffected.

#### Acceptance Criteria

1. THE API_Service SHALL use `providedIn: 'root'` in the `@Injectable` decorator so that no module declarations are required
2. THE API_Service SHALL not import from or depend on any Existing_Service (except shared models and TokenService)
3. THE API_Service SHALL reuse existing model interfaces (UserModel, MediaModel, CollectionCloudI, NoticeCloudI, PrefixCloudI) without modification
4. THE API_Service SHALL not modify any existing service, component, module, or template file

### Requirement 8: HTTP and Interceptor Compatibility

**User Story:** As a developer, I want the new API services to work with the existing HTTP interceptor chain, so that authentication tokens are automatically attached to requests.

#### Acceptance Criteria

1. THE API_Service SHALL use Angular HttpClient (from `@angular/common/http`) for all HTTP requests so the Interceptor_Chain applies automatically
2. THE API_Service SHALL use `environment.apiUrl` from `src/environments/environment.ts` as the base URL prefix for all API calls
3. WHEN an HTTP request is made by the API_Service, THE Interceptor_Chain SHALL automatically attach the authorization token without additional configuration in the API_Service
