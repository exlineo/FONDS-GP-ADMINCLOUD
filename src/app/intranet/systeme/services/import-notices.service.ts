import { Injectable, inject } from '@angular/core';
import { HttpClient, HttpErrorResponse } from '@angular/common/http';
import { Observable, Subject, BehaviorSubject } from 'rxjs';
import { environment } from '../../../../environments/environment';
import { NoticeCloudI } from '../modeles/Types';

/** Result of a single batch import call */
export interface ImportBatchResult {
  inserted: number;
  ids: number[];
}

/** Validation error detail from 422 response */
export interface ImportValidationDetail {
  index: number;
  reason: string;
}

/** Error structure from 422 response */
export interface ImportValidationError {
  correlationId: string;
  code: string;
  message: string;
  timestamp: string;
  details: ImportValidationDetail[];
}

/** Local (client-side) validation error */
export interface LocalValidationError {
  index: number;
  reason: string;
}

/** Progress state emitted during import */
export interface ImportProgress {
  /** Current batch number (1-based) */
  currentBatch: number;
  /** Total number of batches */
  totalBatches: number;
  /** Percentage of completion (0–100) */
  percent: number;
  /** Status message */
  message: string;
}

/** Final result after all batches processed */
export interface ImportResult {
  /** Total notices successfully inserted */
  totalInserted: number;
  /** All IDs returned by the server */
  allIds: number[];
  /** Errors per batch (batch index → details) */
  errors: Map<number, ImportBatchError>;
  /** Whether the entire import completed without errors */
  success: boolean;
}

/** Validation error for a batch */
export interface ImportBatchValidationError {
  type: 'validation';
  details: ImportValidationDetail[];
  originalIndices: number[];
}

/** Server error for a batch */
export interface ImportBatchServerError {
  type: 'server';
  details: string;
  originalIndices: number[];
}

export type ImportBatchError = ImportBatchValidationError | ImportBatchServerError;

@Injectable({ providedIn: 'root' })
export class ImportNoticesService {
  private http = inject(HttpClient);
  private apiBase = environment.apiUrl;
  private readonly BATCH_SIZE = 500;

  /** Observable progress stream */
  progress$ = new BehaviorSubject<ImportProgress | null>(null);

  /** Whether an import is currently running */
  importing$ = new BehaviorSubject<boolean>(false);

  /**
   * Validate notices locally before sending to API.
   * Returns an empty array if all notices pass validation.
   */
  validateLocally(notices: any[]): LocalValidationError[] {
    const errors: LocalValidationError[] = [];

    for (let i = 0; i < notices.length; i++) {
      const n = notices[i];

      // Must be a non-null object (not array)
      if (n === null || n === undefined || typeof n !== 'object' || Array.isArray(n)) {
        errors.push({ index: i, reason: 'La notice doit être un objet JSON valide (non null, non tableau).' });
        continue;
      }

      // "date" if present must be a non-empty string ≤ 50 chars
      if ('date' in n && n.date !== undefined && n.date !== null) {
        if (typeof n.date !== 'string' || n.date.trim().length === 0) {
          errors.push({ index: i, reason: '"date" doit être une chaîne non vide.' });
        } else if (n.date.length > 50) {
          errors.push({ index: i, reason: '"date" ne doit pas dépasser 50 caractères.' });
        }
      }

      // "metadonnees" if present must be an object
      if ('metadonnees' in n && n.metadonnees !== undefined && n.metadonnees !== null) {
        if (typeof n.metadonnees !== 'object' || Array.isArray(n.metadonnees)) {
          errors.push({ index: i, reason: '"metadonnees" doit être un objet.' });
        }
      }
    }

    return errors;
  }

  /**
   * Import notices via the new /notices/import endpoint.
   * Handles chunking, sequential execution, and progress reporting.
   *
   * @param notices Full array of notices to import (raw payload format)
   * @returns Promise resolving to the final import result
   */
  async importNotices(notices: any[]): Promise<ImportResult> {
    this.importing$.next(true);

    const batches = this.chunk(notices, this.BATCH_SIZE);
    const totalBatches = batches.length;

    const result: ImportResult = {
      totalInserted: 0,
      allIds: [],
      errors: new Map(),
      success: true
    };

    for (let i = 0; i < batches.length; i++) {
      const batchNum = i + 1;
      this.progress$.next({
        currentBatch: batchNum,
        totalBatches,
        percent: Math.round((i / totalBatches) * 100),
        message: `Lot ${batchNum}/${totalBatches} en cours…`
      });

      try {
        const res = await this.sendBatch(batches[i]).toPromise();
        if (res) {
          result.totalInserted += res.inserted;
          result.allIds.push(...res.ids);
        }
      } catch (err) {
        result.success = false;
        const httpErr = err as HttpErrorResponse;

        if (httpErr.status === 422 && httpErr.error?.error) {
          const apiError = httpErr.error.error as ImportValidationError;
          // Map local batch indices back to original notice indices
          const offset = i * this.BATCH_SIZE;
          const originalIndices = (apiError.details || []).map(d => d.index + offset);
          result.errors.set(i, {
            type: 'validation',
            details: (apiError.details || []).map(d => ({ ...d, index: d.index + offset })),
            originalIndices
          });
        } else {
          // Server error (500 or network)
          const offset = i * this.BATCH_SIZE;
          const originalIndices = batches[i].map((_, idx) => idx + offset);
          result.errors.set(i, {
            type: 'server',
            details: httpErr.message || 'Erreur serveur inconnue',
            originalIndices
          });
        }
      }
    }

    this.progress$.next({
      currentBatch: totalBatches,
      totalBatches,
      percent: 100,
      message: result.success
        ? `Import terminé : ${result.totalInserted} notice(s) importée(s).`
        : `Import terminé avec des erreurs. ${result.totalInserted} notice(s) importée(s).`
    });

    this.importing$.next(false);
    return result;
  }

  /**
   * Retry import for a specific subset of notices (e.g. after user corrects them).
   */
  async retryNotices(notices: any[]): Promise<ImportResult> {
    return this.importNotices(notices);
  }

  /** Send a single batch to the import endpoint */
  private sendBatch(batch: any[]): Observable<ImportBatchResult> {
    return this.http.post<ImportBatchResult>(`${this.apiBase}/notices/import`, batch);
  }

  /** Split array into chunks of given size */
  private chunk<T>(arr: T[], size: number): T[][] {
    const chunks: T[][] = [];
    for (let i = 0; i < arr.length; i += size) {
      chunks.push(arr.slice(i, i + size));
    }
    return chunks;
  }
}
