import { Component, OnInit, ChangeDetectionStrategy, inject } from '@angular/core';
import { UtilsService } from '../systeme/library/utils.service';
import { CollectionCloudI } from '../systeme/modeles/Types';
import { NotificationService } from '../../extranet/systeme/services/notification.service';
import { TokenService } from '../../extranet/systeme/services/token.service';
import { CloudGetApiService } from '../systeme/services/cloud-get-api.service';

@Component({
  selector: 'app-collections',
  templateUrl: './collections.component.html',
  styleUrls: ['./collections.component.css'],
  changeDetection: ChangeDetectionStrategy.Eager,
  standalone: false
})
export class CollectionsComponent implements OnInit {

  tokenServ:TokenService = inject(TokenService);
  get:CloudGetApiService = inject(CloudGetApiService);
  utils:UtilsService = inject(UtilsService);
  l:NotificationService = inject(NotificationService);

  collectionListe: Array<CollectionCloudI> = []; // List of all collections
  idCollection!: number | string; // Selected collection
  idNotice!: number | string; // Selected notice

  detailsCollec: boolean = false; // Udate a collection data
  afficheEnlever: boolean = false;
  delete: boolean = false; // Agree to delete
  pagine = { d: 0, e: 20 }; // Pagination

  filtreSerie: string = ''; // Filter notices by serie name

  ngOnInit() {
    if(this.get.collections.length == 0){
      this.get.getCollections();
    }
  }
  /**
   * Display selected collection
   * @param id Id of the collection to show
   */
  colClick(id: string | number): void {
    console.log("Collection cliquée", id);
    this.idCollection = id;
    // this.get.collection = this.get.collections.find(c => c.idcollection === id)!;
    // if (this.get.collection?.notices) {
    this.get.getCollecEtNotices(id);
    // }
  }
  /**
   *
   * @param id Afficher la fenêtre de validation pour l'enlèvement d'une notice dans une collection
   */
  noticeOnEnlever(id: string | number) {
    console.log("Notice à enlever", id);
    this.idNotice = id;
    this.afficheEnlever = true;
  }
  /**
   * Enlever toutes les fenêtres pop-up et initialiser la collection et les notices
   */
  masque() {
    this.detailsCollec = false;
    this.afficheEnlever = false;
    // this.idNotice = null;
    // this.idCollection = null;
  }
  /** Gérer les paginations */
  suite(sens: boolean) {
    console.log(this.pagine, this.get.notices.length);
    if (sens) {
      // on avance
      if (this.pagine.d + this.pagine.e < this.get.notices.length - 1) {
        this.pagine.d += this.pagine.e;
      } else {
        this.pagine.d = this.pagine.d + this.pagine.e - this.get.notices.length - 1;
      }
    } else {
      // On recule
      if (this.pagine.d - this.pagine.e < 0) {
        this.pagine.d = this.get.notices.length - 1 + this.pagine.d - this.pagine.e;
      } else {
        this.pagine.d -= this.pagine.e;
      }
    }
    console.log(this.pagine, this.get.notices.length);
  }
}
