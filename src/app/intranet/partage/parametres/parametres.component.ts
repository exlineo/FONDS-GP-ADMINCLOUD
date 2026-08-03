import { Component, OnInit, ChangeDetectionStrategy } from '@angular/core';
import { AuthService } from '../../../extranet/systeme/services/auth.service';
import { environment } from '../../../../environments/environment';

@Component({
    selector: 'app-parametres',
    templateUrl: './parametres.component.html',
    styleUrls: ['./parametres.component.css'],
    changeDetection: ChangeDetectionStrategy.Eager,
    standalone: false
})
export class ParametresComponent implements OnInit {

  env:any;

  constructor(public uServ:AuthService) { }

  ngOnInit() {
    this.env = environment;
  }

}
