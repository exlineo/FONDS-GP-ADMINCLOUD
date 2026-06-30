import { Component, ChangeDetectionStrategy, inject } from '@angular/core';
import { CloudGetApiService } from '../../systeme/services/cloud-get-api.service';

@Component({
    selector: 'app-interface',
    templateUrl: './interface.component.html',
    styleUrls: ['./interface.component.css'],
    changeDetection: ChangeDetectionStrategy.Default,
    standalone: false
})
export class InterfaceComponent {

	get = inject(CloudGetApiService);

}
