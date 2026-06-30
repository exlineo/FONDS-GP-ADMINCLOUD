// Angular Library
import { Injectable } from '@angular/core';
import { HttpClient } from '@angular/common/http';
import { Router } from '@angular/router';

import { NotificationService } from "../../systeme/services/notification.service";
import { TokenService } from './token.service';
import { UserModel } from '../modeles/user.modele';
import { environment } from '../../../../environments/environment';

@Injectable({
  providedIn: 'root'
})
export class AuthService {

  auth: boolean = false;
  userAuth!: UserModel;

  constructor(private http: HttpClient, private router: Router, private notService: NotificationService, public tokenServ: TokenService) {
    this.restoreSession();
  }

  /** Restaurer la session depuis le sessionStorage */
  private restoreSession() {
    const token = sessionStorage.getItem('token');
    const userJson = sessionStorage.getItem('userAuth');
    if (token && userJson) {
      this.auth = true;
      this.tokenServ.token = token;
      this.userAuth = JSON.parse(userJson);
      this.tokenServ.statut = this.userAuth.statut ?? 1;
    }
  }

  /** Sauvegarder la session dans le sessionStorage */
  private saveSession() {
    sessionStorage.setItem('auth', 'true');
    sessionStorage.setItem('token', this.tokenServ.token ?? '');
    sessionStorage.setItem('userAuth', JSON.stringify(this.userAuth));
  }

  /** Effacer la session du sessionStorage */
  private clearSession() {
    sessionStorage.removeItem('auth');
    sessionStorage.removeItem('token');
    sessionStorage.removeItem('userAuth');
  }

  /**
   * Authentifier un utilisateur
   * @param u Objet d'identification
   * @method authUser() - Authentifie un user en fct. d'un email et d'un mdp
   */
  authUser(u: UserModel): void {
    this.http.post<{ token?: string }>(`${environment.apiUrl}/auth/login`, {
      compte: u.compte,
      mot_de_passe: u.mdp
    }).subscribe(
      {
        next: (retour: any) => {
          if (!retour?.token) {
            this.tokenServ.token = undefined;
            console.log('Echec de la connexion');
          } else {
            this.tokenServ.token = retour.token;
            this.userAuth = { compte: u.compte, email: u.email, statut: 1 } as UserModel;
            this.tokenServ.statut = this.userAuth.statut ?? 1;
            this.connexion(retour.token);
            this.router.navigateByUrl('/intranet');
            this.notService.openSnackBar('Bienvenue ' + u.email, 'connexion');
          }
        },
        error: (er) => console.log(er),
        complete: () => console.log('Identification réussie')
      }
    );
  }

  /** Système d'authentification temporaire */
  authLocalUser(u: UserModel) {
    this.http.post<{ token?: string }>(`${environment.apiUrl}/auth/login`, {
      compte: u.compte,
      mot_de_passe: u.mdp
    }).subscribe(
      {
        next: (user: any) => {
          if (!user?.token) {
            this.notService.openSnackBar('Erreur dans les paramètres de connexion', 'Connexion');
            return;
          }
          this.tokenServ.token = user.token;
          this.userAuth = { compte: u.compte, email: u.email, statut: 1 } as UserModel;
          this.tokenServ.statut = this.userAuth.statut ?? 1;
          this.connexion(user.token);
        },
        error: (er) => this.notService.openSnackBar('Erreur dans les paramètres de connexion', 'Connexion'),
        complete: () => {
          this.router.navigateByUrl('/intranet');
          this.notService.openSnackBar('Bienvenue ' + u.email, 'connexion');
        }
      }
    );
  }

  /**
   * Déconnecter l'utilisateur
   */
  deconnexion() {
    this.auth = false;
    this.tokenServ.token = undefined;
    this.tokenServ.statut = 0;
    this.clearSession();
    this.router.navigateByUrl('/');
  }

  /**
   * Connecter un utilisateur
   */
  connexion(token:string | null) {
    this.auth = true;
    if (token) {
      this.tokenServ.token = token;
    }
    this.saveSession();
  }
}
