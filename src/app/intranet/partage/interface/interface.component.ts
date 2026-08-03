import { Component, ChangeDetectionStrategy, inject } from '@angular/core';
import { GetApiService } from '../../systeme/services/get-api.service';

@Component({
    selector: 'app-interface',
    templateUrl: './interface.component.html',
    styleUrls: ['./interface.component.css'],
    changeDetection: ChangeDetectionStrategy.Default,
    standalone: false
})
export class InterfaceComponent {

	get = inject(GetApiService);

}
