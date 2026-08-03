import { Component, ChangeDetectionStrategy, inject, OnInit } from '@angular/core';
import { UtilsService } from '../systeme/library/utils.service';
import { PrefixCloudI } from '../systeme/modeles/Types';
import { TokenService } from '../../extranet/systeme/services/token.service';
import { NotificationService } from '../../extranet/systeme/services/notification.service';
import { GetApiService } from '../systeme/services/get-api.service';

@Component({
    selector: 'app-prefixs',
    templateUrl: './prefixs.component.html',
    styleUrls: ['./prefixs.component.css'],
    changeDetection: ChangeDetectionStrategy.Eager,
    standalone: false
})
export class PrefixsComponent implements OnInit {

  prefix!: PrefixCloudI;       // The prefix currently selected
  delete: boolean = false;     // Ask confirmation before deleting prefix
  detailsCollec: boolean = false;

  /** Working copy of the schema being edited */
  editableSchema: string[] = [];
  /** Tracks whether the schema has been modified */
  schemaModified: boolean = false;
  /** Index of the schema item currently being edited (-1 = none) */
  editingIndex: number = -1;
  /** Buffer for inline text editing */
  editingValue: string = '';
  /** Buffer for the new item input */
  newSchemaItem: string = '';
  /** Feedback message after save */
  saveStatus: 'idle' | 'saving' | 'success' | 'error' = 'idle';

  tokenServ: TokenService = inject(TokenService);
  get: GetApiService = inject(GetApiService);
  utils: UtilsService = inject(UtilsService);
  l: NotificationService = inject(NotificationService);

  ngOnInit(): void {
    if (this.get.prefixs.length == 0) {
      this.get.getConfig();
    }
  }

  /** Select a prefix from the list */
  prefClick(i: number): void {
    this.prefix = this.get.prefixs[i];
    this.resetSchemaEditor();
    console.log(this.prefix);
  }

  /** Initialise l'éditeur de schema depuis le prefix sélectionné */
  private resetSchemaEditor(): void {
    this.editableSchema = this.prefix ? [...this.prefix.schema] : [];
    this.schemaModified = false;
    this.editingIndex = -1;
    this.editingValue = '';
    this.newSchemaItem = '';
    this.saveStatus = 'idle';
  }

  /** Start inline editing of a schema item */
  startEdit(i: number): void {
    this.editingIndex = i;
    this.editingValue = this.editableSchema[i];
  }

  /** Confirm the edit of a schema item */
  confirmEdit(i: number): void {
    const trimmed = this.editingValue.trim();
    if (trimmed && trimmed !== this.editableSchema[i]) {
      this.editableSchema[i] = trimmed;
      this.schemaModified = true;
    }
    this.editingIndex = -1;
    this.editingValue = '';
  }

  /** Cancel current inline edit */
  cancelEdit(): void {
    this.editingIndex = -1;
    this.editingValue = '';
  }

  /** Remove a schema item */
  removeSchemaItem(i: number): void {
    this.editableSchema.splice(i, 1);
    this.schemaModified = true;
    if (this.editingIndex === i) {
      this.editingIndex = -1;
      this.editingValue = '';
    }
  }

  /** Add a new schema item from the input field */
  addSchemaItem(): void {
    const trimmed = this.newSchemaItem.trim();
    if (!trimmed) return;
    this.editableSchema.push(trimmed);
    this.newSchemaItem = '';
    this.schemaModified = true;
  }

  /** Save the updated schema to the API */
  saveSchema(): void {
    if (!this.prefix || !this.schemaModified) return;
    this.saveStatus = 'saving';

    // Apply changes to the working prefix copy
    const updatedPrefix: PrefixCloudI = { ...this.prefix, schema: [...this.editableSchema] };

    this.get.set.updatePrefixSchema(updatedPrefix).subscribe({
      next: () => {
        // Commit changes to the in-memory prefix
        this.prefix.schema = [...this.editableSchema];
        this.schemaModified = false;
        this.saveStatus = 'success';
        setTimeout(() => this.saveStatus = 'idle', 3000);
      },
      error: (e) => {
        console.error('Erreur mise à jour schema', e);
        this.saveStatus = 'error';
        setTimeout(() => this.saveStatus = 'idle', 4000);
      }
    });
  }

  addPrefif(): void {
    this.prefix = { id: '', prefix: '', schema: [], title: '' };
    this.resetSchemaEditor();
  }
}
