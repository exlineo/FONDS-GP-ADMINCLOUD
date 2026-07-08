import { Pipe, PipeTransform } from '@angular/core';
import { MappingProposal } from '../services/mapping-api.service';

@Pipe({ name: 'proposalPendingCount', standalone: false })
export class ProposalPendingCountPipe implements PipeTransform {
  transform(proposals: MappingProposal[]): number {
    return proposals.filter(p => p.status === 'pending').length;
  }
}
