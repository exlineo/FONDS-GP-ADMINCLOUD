import { Component, OnInit, EventEmitter, Input, Output, OnDestroy, ChangeDetectionStrategy } from '@angular/core';
import { DomSanitizer } from '@angular/platform-browser';

import { UtilsService } from '../systeme/library/utils.service';
import { AuthService } from '../../extranet/systeme/services/auth.service';
import { CloudGetApiService } from '../systeme/services/cloud-get-api.service';

@Component({
    selector: 'app-notice',
    templateUrl: './notice.component.html',
    styleUrls: ['./notice.component.css'],
    changeDetection: ChangeDetectionStrategy.Eager,
    standalone: false
})
export class NoticeComponent implements OnInit, OnDestroy {
	@Input()
	idNotice!: number | string;

	@Output()
	fermer = new EventEmitter<boolean>();
	update:boolean = false;

	constructor(public get:CloudGetApiService, public utils:UtilsService, public dom:DomSanitizer, public auth:AuthService) {
		// this.noticeServ.getNotice(this.idNotice);
	}

	ngOnInit() {
		console.log(this.idNotice);
		// this.noticeServ.getNotice(this.idNotice);
		// try{
		// 	this.noticeServ.getNotice(this.idNotice);
		// 	console.log("try");
		// }catch{
		// 	this.update = true;
		// 	this.noticeServ.notice = <NoticeModel>{}; // Créer une notice vide
		// }
		// console.log(this.noticeServ.notice);
	}
	ngOnDestroy(){
		// this.noticeServ.notice = <NoticeModel>{};
	}
}
