import { Component, OnInit, ChangeDetectionStrategy } from '@angular/core';
import { Router } from '@angular/router';
import { CloudGetService } from '../systeme/services/cloud-get.service';
import { TokenService } from '../../extranet/systeme/services/token.service';
import { CloudGetApiService } from '../systeme/services/cloud-get-api.service';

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
    public get: CloudGetApiService,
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
}
