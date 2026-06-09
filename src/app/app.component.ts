import { Component, ChangeDetectionStrategy } from '@angular/core';
import { ParamsService } from './extranet/systeme/services/params.service';
// import { CloudGetService } from './intranet/systeme/services/cloud-get.service';

@Component({
    selector: 'app-root',
    templateUrl: './app.component.html',
    styleUrls: ['./app.component.css'],
    changeDetection: ChangeDetectionStrategy.Eager,
    standalone: false
})
export class AppComponent {
  title = 'Nemateria';

  constructor(private paramsServ:ParamsService){
    this.paramsServ.setEnv();
  }

}
