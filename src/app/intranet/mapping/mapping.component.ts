import { Component, OnInit, ChangeDetectionStrategy } from '@angular/core';
import { CloudGetApiService } from '../systeme/services/cloud-get-api.service';
import {
  MappingApiService,
  MappingProposal,
  MappingGenerateResult,
  MappingBatchGenerateResult
} from '../systeme/services/mapping-api.service';

@Component({
  selector: 'app-mapping',
  templateUrl: './mapping.component.html',
  styleUrls: ['./mapping.component.css'],
  changeDetection: ChangeDetectionStrategy.Default,
  standalone: false
})
export class MappingComponent implements OnInit {

  /** Propositions regroupées par notice_id */
  proposalsByNotice: Map<number, MappingProposal[]> = new Map();

  /** Résultat de la dernière génération */
  generateResult: MappingGenerateResult | null = null;
  batchResult: MappingBatchGenerateResult | null = null;

  /** Filtres actifs */
  filterStatus: string = '';
  filterQuality: string = '';
  filterNemaField: string = '';

  /** Sélection globale */
  allSelected: boolean = false;

  /** Message de feedback */
  feedback: string = '';
  feedbackType: 'success' | 'error' | '' = '';

  /** Étape du workflow : 'generate' | 'review' | 'apply' */
  step: 'generate' | 'review' | 'apply' = 'generate';

  constructor(
    public get: CloudGetApiService,
    public mapping: MappingApiService
  ) {}

  ngOnInit(): void {}

  /** Génère les propositions pour toutes les notices scannées (par collection alias) */
  generateFromScannedData(): void {
    const alias = this.get.scannedCollection?.alias;
    if (!alias) {
      this.showFeedback('Aucune collection scannée trouvée.', 'error');
      return;
    }

    this.mapping.loading.set(true);
    this.mapping.generateBatch({ collection: alias }).subscribe({
      next: (result) => {
        this.batchResult = result;
        this.showFeedback(
          `${result.total_generated} propositions générées (${result.total_auto_accepted} auto-acceptées, ${result.total_pending} en attente).`,
          'success'
        );
        // Charger les propositions pending pour revue
        this.loadProposals();
        this.step = 'review';
      },
      error: (err) => {
        this.mapping.loading.set(false);
        this.showFeedback(err.error?.error?.message || 'Erreur lors de la génération.', 'error');
      }
    });
  }

  /** Génère les propositions pour des notices par IDs */
  generateFromNoticeIds(ids: number[]): void {
    if (!ids.length) return;

    this.mapping.loading.set(true);
    this.mapping.generateBatch({ notice_ids: ids }).subscribe({
      next: (result) => {
        this.batchResult = result;
        this.showFeedback(
          `${result.total_generated} propositions générées pour ${result.processed} notices.`,
          'success'
        );
        this.loadProposals();
        this.step = 'review';
      },
      error: (err) => {
        this.mapping.loading.set(false);
        this.showFeedback(err.error?.error?.message || 'Erreur lors de la génération.', 'error');
      }
    });
  }

  /** Charge les propositions depuis l'API avec les filtres courants */
  loadProposals(): void {
    this.mapping.loading.set(true);
    const filters: any = {};
    if (this.filterStatus) filters.status = this.filterStatus;
    if (this.filterQuality) filters.quality = this.filterQuality;
    if (this.filterNemaField) filters.nema_field = this.filterNemaField;

    const alias = this.get.scannedCollection?.alias;
    if (alias) filters.collection = alias;

    this.mapping.getProposals(filters).subscribe({
      next: (resp) => {
        this.mapping.proposals = resp.data.map(p => ({ ...p, selected: false }));
        this.groupByNotice();
        this.mapping.loading.set(false);
      },
      error: () => this.mapping.loading.set(false)
    });
  }

  /** Regroupe les propositions par notice */
  private groupByNotice(): void {
    this.proposalsByNotice = new Map();
    for (const p of this.mapping.proposals) {
      const group = this.proposalsByNotice.get(p.notice_id) || [];
      group.push(p);
      this.proposalsByNotice.set(p.notice_id, group);
    }
  }

  /** Accepte une proposition individuelle */
  acceptOne(proposal: MappingProposal): void {
    this.mapping.acceptProposal(proposal.id).subscribe({
      next: (updated) => {
        proposal.status = 'accepted';
        this.showFeedback(`Proposition #${proposal.id} acceptée.`, 'success');
      },
      error: () => this.showFeedback('Erreur lors de l\'acceptation.', 'error')
    });
  }

  /** Rejette une proposition individuelle */
  rejectOne(proposal: MappingProposal): void {
    this.mapping.rejectProposal(proposal.id).subscribe({
      next: (updated) => {
        proposal.status = 'rejected';
        this.showFeedback(`Proposition #${proposal.id} rejetée.`, 'success');
      },
      error: () => this.showFeedback('Erreur lors du rejet.', 'error')
    });
  }

  /** Accepte toutes les propositions sélectionnées */
  acceptSelected(): void {
    const ids = this.getSelectedIds();
    if (!ids.length) {
      this.showFeedback('Aucune proposition sélectionnée.', 'error');
      return;
    }
    this.mapping.batchAction({ action: 'accept', ids }).subscribe({
      next: (resp) => {
        this.showFeedback(`${resp.affected} propositions acceptées.`, 'success');
        this.loadProposals();
      },
      error: () => this.showFeedback('Erreur lors de l\'acceptation en lot.', 'error')
    });
  }

  /** Rejette toutes les propositions sélectionnées */
  rejectSelected(): void {
    const ids = this.getSelectedIds();
    if (!ids.length) {
      this.showFeedback('Aucune proposition sélectionnée.', 'error');
      return;
    }
    this.mapping.batchAction({ action: 'reject', ids }).subscribe({
      next: (resp) => {
        this.showFeedback(`${resp.affected} propositions rejetées.`, 'success');
        this.loadProposals();
      },
      error: () => this.showFeedback('Erreur lors du rejet en lot.', 'error')
    });
  }

  /** Accepte TOUTES les propositions pending de la collection */
  acceptAll(): void {
    const alias = this.get.scannedCollection?.alias;
    if (!alias) return;
    this.mapping.batchAction({
      action: 'accept',
      filter: { status: 'pending' }
    }).subscribe({
      next: (resp) => {
        this.showFeedback(`${resp.affected} propositions acceptées.`, 'success');
        this.loadProposals();
      },
      error: () => this.showFeedback('Erreur lors de l\'acceptation globale.', 'error')
    });
  }

  /** Applique les propositions acceptées (écrit dans les notices) */
  applyAccepted(): void {
    const alias = this.get.scannedCollection?.alias;
    if (!alias) return;

    this.mapping.loading.set(true);
    this.mapping.applyBatch({ collection: alias }).subscribe({
      next: (resp) => {
        this.mapping.loading.set(false);
        this.showFeedback(
          `${resp.total_applied} champs appliqués sur ${resp.processed} notices.`,
          'success'
        );
        this.step = 'apply';
      },
      error: (err) => {
        this.mapping.loading.set(false);
        this.showFeedback(err.error?.error?.message || 'Erreur lors de l\'application.', 'error');
      }
    });
  }

  /** Toggle sélection globale */
  toggleSelectAll(): void {
    this.allSelected = !this.allSelected;
    this.mapping.proposals.forEach(p => p.selected = this.allSelected);
  }

  /** IDs des propositions sélectionnées */
  private getSelectedIds(): number[] {
    return this.mapping.proposals
      .filter(p => p.selected)
      .map(p => p.id);
  }

  /** Nombre de propositions sélectionnées */
  get selectedCount(): number {
    return this.mapping.proposals.filter(p => p.selected).length;
  }

  /** Nombre de propositions pending */
  get pendingCount(): number {
    return this.mapping.proposals.filter(p => p.status === 'pending').length;
  }

  /** Affiche un message de feedback */
  private showFeedback(message: string, type: 'success' | 'error'): void {
    this.feedback = message;
    this.feedbackType = type;
    setTimeout(() => { this.feedback = ''; this.feedbackType = ''; }, 6000);
  }

  /** Label lisible pour le champ source */
  formatSource(source: string): string {
    return source.replace(':', ' → ');
  }

  /** Label pour la qualité */
  qualityLabel(quality: string): string {
    return quality === 'direct' ? 'Direct' : 'Partiel';
  }

  /** Couleur du badge statut */
  statusClass(status: string): string {
    switch (status) {
      case 'accepted': return 'status-accepted';
      case 'rejected': return 'status-rejected';
      default: return 'status-pending';
    }
  }

  /** Vérifie si une valeur est un tableau */
  isArray(value: any): boolean {
    return Array.isArray(value);
  }
}
