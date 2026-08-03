import { Component, OnInit, ChangeDetectionStrategy } from '@angular/core';
import { NotificationService } from '../systeme/services/notification.service';

@Component({
    selector: 'app-actualites',
    templateUrl: './actualites.component.html',
    styleUrls: ['./actualites.component.css'],
    changeDetection: ChangeDetectionStrategy.Eager,
    standalone: false
})
export class ActualitesComponent implements OnInit {

  constructor(public notifs:NotificationService) { }

  ngOnInit() {
  }

}
