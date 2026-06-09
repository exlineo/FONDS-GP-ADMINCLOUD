import { Component, OnInit, ChangeDetectionStrategy } from '@angular/core';

@Component({
    selector: 'app-aide',
    templateUrl: './aide.component.html',
    styleUrls: ['./aide.component.css'],
    changeDetection: ChangeDetectionStrategy.Eager,
    standalone: false
})
export class AideComponent implements OnInit {

  constructor() { }

  ngOnInit() {
  }

}
