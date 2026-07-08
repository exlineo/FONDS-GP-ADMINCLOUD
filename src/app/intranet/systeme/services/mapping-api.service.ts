import { Injectable, inject, signal, WritableSignal } from '@angular/core';
import { HttpClient, HttpParams } from '@angular/common/http';
import { Observable } from 'rxjs';
import { environment } from '../../../../environments/environment';

/** Proposition de mappage retournée par l'API */
export interface MappingProposal {
  id: number;
  notice_id: number;
  nema_field: string;
  proposed_value: any;
  source_namespace: string;
  source: string;
  raw_value: any;
  quality: 'direct' | 'partiel';
  status: 'pending' | 'accepted' | 'rejected';
  auto_validated: boolean;
  validation_rule_id: number | null;
  validated_at: string | null;
  validated_by: number | null;
  created_at: string;
  /** Sélectionné pour action batch (local) */
  selected?: boolean;
}

/** Résultat de la génération de propositions pour une notice */
export interface MappingGenerateResult {
  notice_id: number;
  generated: number;
  auto_accepted: number;
  auto_rejected: number;
  pending: number;
  proposals: MappingProposal[];
}

/** Résultat de la génération batch */
export interface MappingBatchGenerateResult {
  processed: number;
  total_generated: number;
  total_auto_accepted: number;
  total_auto_rejected: number;
  total_pending: number;
  errors: any[];
}

/** Résultat de l'application des propositions */
export interface MappingApplyResult {
  notice_id: number;
  applied: number;
  mapping_status: string;
  metadonnees: any;
}

/** Résultat batch d'application */
export interface MappingBatchApplyResult {
  processed: number;
  total_applied: number;
}

/** Réponse paginée des propositions */
export interface MappingProposalsResponse {
  total: number;
  page: number;
  limit: number;
  data: MappingProposal[];
}

/** Règle de validation automatique */
export interface MappingRule {
  id: number;
  name: string;
  nema_field: string | null;
  source_namespace: string | null;
  quality_filter: string | null;
  collection_id: number | null;
  action: 'auto_accept' | 'auto_reject';
  priority: number;
  active: boolean;
  created_by: number | null;
  created_at: string;
}

@Injectable({ providedIn: 'root' })
export class MappingApiService {
  private http = inject(HttpClient);
  private apiBase = environment.apiUrl;

  loading: WritableSignal<boolean> = signal(false);
  proposals: MappingProposal[] = [];
  generateResult: MappingGenerateResult | null = null;
  batchGenerateResult: MappingBatchGenerateResult | null = null;
  rules: MappingRule[] = [];

  /** Génère les propositions de mappage pour une notice */
  generateForNotice(noticeId: number): Observable<MappingGenerateResult> {
    return this.http.post<MappingGenerateResult>(
      `${this.apiBase}/mapping/generate/${noticeId}`, {}
    );
  }

  /** Génère les propositions en lot (par IDs ou par collection) */
  generateBatch(params: { notice_ids?: number[]; collection?: string }): Observable<MappingBatchGenerateResult> {
    return this.http.post<MappingBatchGenerateResult>(
      `${this.apiBase}/mapping/generate/batch`, params
    );
  }

  /** Liste les propositions de mappage avec filtres */
  getProposals(filters?: {
    status?: string;
    notice_id?: number;
    collection?: string;
    nema_field?: string;
    quality?: string;
    page?: number;
  }): Observable<MappingProposalsResponse> {
    let params = new HttpParams();
    if (filters) {
      Object.entries(filters).forEach(([key, value]) => {
        if (value !== undefined && value !== null && value !== '') {
          params = params.set(key, String(value));
        }
      });
    }
    return this.http.get<MappingProposalsResponse>(
      `${this.apiBase}/mapping/proposals`, { params }
    );
  }

  /** Détail d'une proposition */
  getProposal(id: number): Observable<MappingProposal> {
    return this.http.get<MappingProposal>(`${this.apiBase}/mapping/proposals/${id}`);
  }

  /** Accepter une proposition */
  acceptProposal(id: number): Observable<MappingProposal> {
    return this.http.put<MappingProposal>(
      `${this.apiBase}/mapping/proposals/${id}/accept`, {}
    );
  }

  /** Rejeter une proposition */
  rejectProposal(id: number): Observable<MappingProposal> {
    return this.http.put<MappingProposal>(
      `${this.apiBase}/mapping/proposals/${id}/reject`, {}
    );
  }

  /** Accepter/rejeter en lot */
  batchAction(params: {
    action: 'accept' | 'reject';
    ids?: number[];
    filter?: { notice_id?: number; quality?: string; status?: string };
  }): Observable<{ action: string; affected: number }> {
    return this.http.put<{ action: string; affected: number }>(
      `${this.apiBase}/mapping/proposals/batch`, params
    );
  }

  /** Appliquer les propositions acceptées à une notice */
  applyToNotice(noticeId: number): Observable<MappingApplyResult> {
    return this.http.post<MappingApplyResult>(
      `${this.apiBase}/mapping/apply/${noticeId}`, {}
    );
  }

  /** Appliquer en lot */
  applyBatch(params: { notice_ids?: number[]; collection?: string }): Observable<MappingBatchApplyResult> {
    return this.http.post<MappingBatchApplyResult>(
      `${this.apiBase}/mapping/apply/batch`, params
    );
  }

  /** Récupérer les règles de validation */
  getRules(): Observable<MappingRule[]> {
    return this.http.get<MappingRule[]>(`${this.apiBase}/mapping/rules`);
  }
}
