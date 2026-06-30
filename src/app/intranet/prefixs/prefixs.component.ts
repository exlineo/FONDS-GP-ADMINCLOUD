import { Component, ChangeDetectionStrategy } from '@angular/core';
import { CloudGetService } from '../systeme/services/cloud-get.service';
import { UtilsService } from '../systeme/library/utils.service';
import { PrefixCloudI } from '../systeme/modeles/Types';
import { TokenService } from '../../extranet/systeme/services/token.service';
import { NotificationService } from '../../extranet/systeme/services/notification.service';
import { CloudGetApiService } from '../systeme/services/cloud-get-api.service';

@Component({
    selector: 'app-prefixs',
    templateUrl: './prefixs.component.html',
    styleUrls: ['./prefixs.component.css'],
    changeDetection: ChangeDetectionStrategy.Eager,
    standalone: false
})
export class PrefixsComponent {

  prefix!:PrefixCloudI; // The prefix edited actually
  delete:boolean = false; // Ask confirmation before deleting prefix
  detailsCollec:boolean = false;

  constructor(
    public tokenServ:TokenService,
    public get:CloudGetApiService,
    public utils:UtilsService,
    public l:NotificationService) { }
    /**
     * Get data of a prefix in the list of prefixs
     * @param p Nom of the prefix to get
     */
    prefClick(i:number){
      this.prefix = this.get.prefixs[i];
      console.log(this.prefix);
    }
    addPrefif(){
      this.prefix = {
        id:'',
        prefix:'',
        schema:[],
        title:''
      }
    }
}
