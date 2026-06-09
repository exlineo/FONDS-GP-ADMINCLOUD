// Angular Library
import { Component, OnInit, ChangeDetectionStrategy } from '@angular/core';
import { FormGroup, FormControl, FormGroupDirective, NgForm, Validators } from '@angular/forms';

// Service
import { MatDialogRef } from '@angular/material/dialog';
import { UserModel } from '../systeme/modeles/user.modele';
import { NotificationService } from '../systeme/services/notification.service';
import { AuthService } from '../systeme/services/auth.service';

@Component({
    selector: 'app-inscription',
    templateUrl: './inscription.component.html',
    styleUrls: ['./inscription.component.css'],
    changeDetection: ChangeDetectionStrategy.Eager,
    standalone: false
})
export class InscriptionComponent implements OnInit {
	userForm = new FormGroup({
		nom: new FormControl('', [
			Validators.required
		]),
		email: new FormControl('', [
			Validators.required,
			Validators.email,
		]),
		mdp: new FormControl('', [
			Validators.required,
			Validators.minLength(8)
		]),
	});

	constructor(
		private notService: NotificationService,
		public authService: AuthService,
		public dialogRef: MatDialogRef<InscriptionComponent>
	) { }

	ngOnInit() {
	}

	onNoClick(): void {
		this.dialogRef.close();
	}

	/**
	 * @method save() - Envois une requête de connexion via authService
	 */
	save(): void {
		if (this.userForm.valid) {
			this.authService.authUser(this.userForm.value as UserModel);
			//this.dialogRef.close();
		} else {
			this.notService.openSnackBar('formulaire non valide', 'inscription');
		}

	}

	/**
	 * @method reset() - Reinitialyse le formulaire
	 */
	reset(): void {
		this.userForm = new FormGroup({
			nom: new FormControl('', [
				Validators.required
			]),
			email: new FormControl('', [
				Validators.required,
				Validators.email,
			]),
			mdp: new FormControl('', [
				Validators.required,
				Validators.minLength(8)
			]),
		});
	}

}
