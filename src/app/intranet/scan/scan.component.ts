import { Component, OnInit, ChangeDetectionStrategy } from '@angular/core';
import { Router } from '@angular/router';
import { TokenService } from '../../extranet/systeme/services/token.service';
import { GetApiService } from '../systeme/services/get-api.service';
import { ImportNoticesService } from '../systeme/services/import-notices.service';

@Component({
    selector: 'app-scan',
    templateUrl: './scan.component.html',
    styleUrls: ['./scan.component.css'],
    changeDetection: ChangeDetectionStrategy.Default,
    standalone: false
})
export class ScanComponent implements OnInit {

  dir!:string; // Dossier en cours de scan
  idcollection:number = -1;

  constructor(
    public get: GetApiService,
    public token: TokenService,
    private router: Router
  ) { }

  ngOnInit(): void {
    // this.cloud.getFolders();
  }

  // Get folders on cloud
  scanFold(dir: string) {
    this.dir = dir;
    this.get.scanFolder(dir);
  }

  setIdCollection(e: any) {
    if (e.target.value != -1 && this.get.collection) {
      this.get.collection.id = e.target.value;
    }
  }

  /** Créer une nouvelle collection ou en mettre une à jour */
  setCollection() {
    console.log(this.get.collection);
  }

  /** Naviguer vers le mappage des métadonnées */
  goToMapping(): void {
    this.router.navigate(['intranet', 'mapping']);
  }

  /** Retry a failed batch (server error) by re-sending the corresponding notices */
  retryFailedBatch(batchIndex: number): void {
    if (!this.get.lastImportResult) return;
    const errorEntry = this.get.lastImportResult.errors.get(batchIndex);
    if (!errorEntry) return;

    // Extract the original notices that failed
    const noticesToRetry = errorEntry.originalIndices.map(i => this.get.notices[i]).filter(n => !!n);
    if (noticesToRetry.length === 0) return;

    // Re-import just those notices
    this.get.importService.importNotices(
      noticesToRetry.map(n => ({
        date: n.date ?? new Date().toISOString().slice(0, 10),
        prefix: Array.isArray(n.prefix) ? n.prefix : [n.prefix ?? 'oai_dc'],
        metadonnees: { dc: n.dc, nema: n.nema ?? {}, media: n.media ?? {} }
      }))
    ).then(result => {
      if (result.success) {
        // Remove the error entry on success and update totals
        this.get.lastImportResult!.errors.delete(batchIndex);
        this.get.lastImportResult!.totalInserted += result.totalInserted;
        this.get.lastImportResult!.allIds.push(...result.allIds);
        if (this.get.lastImportResult!.errors.size === 0) {
          this.get.lastImportResult!.success = true;
        }
      }
    });
  }
}
