// Angular Library
import { Injectable } from '@angular/core';
import { HttpClient } from '@angular/common/http';
import { Router } from '@angular/router';

import { NotificationService } from "../../systeme/services/notification.service";
import { TokenService } from './token.service';
import { UserModel } from '../modeles/user.modele';

@Injectable({
  providedIn: 'root'
})
export class AuthService {

  auth: boolean = false;
  userAuth!: UserModel;

  constructor(private http: HttpClient, private router: Router, private notService: NotificationService, public tokenServ: TokenService) {
    if (sessionStorage.getItem('auth')) {
      this.auth = eval(sessionStorage.getItem('auth')!);
    };
  }

  /**
   * Authentifier un utilisateur
   * @param u Objet d'identification
   * @method authUser() - Authentifie un user en fct. d'un email et d'un mdp
   */
  authUser(u: UserModel): void {
    this.http.get('assets/serveur/' + u.compte + '/' + u.mdp + '.json').subscribe(
      {
        next:(retour:any) => {
          if (retour['status'] == '401' || !retour['compte']) {
            this.tokenServ.token = undefined;
            console.log("Echec de la connexion");
          } else {
            this.tokenServ.token = retour['token'];
            this.userAuth = retour['compte'];
            if (this.userAuth.statut) this.tokenServ.statut = this.userAuth.statut;
            console.log(this.tokenServ.statut);
            this.connexion(null);
            this.router.navigateByUrl('/intranet');
            this.notService.openSnackBar('Bienvenue ' + u.email, 'connexion');
          }
        },
        error:(er) => console.log(er),
        complete:() => console.log('Identification réussie')
      }
    )
  }
  /** Système d'authentification temporaire */
  authLocalUser(u: UserModel) {
      this.http.get(`assets/serveur/${u.compte}@${u.mdp}.json`).subscribe(
        {
          next: (user:any) => {
            this.tokenServ.token = user['token'];
            this.userAuth = user;
            if (this.userAuth.statut) this.tokenServ.statut = this.userAuth.statut;
            this.connexion(null);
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
    this.router.navigateByUrl('/');
    sessionStorage.setItem('auth', 'null');
  }
  /**
   * Connecter un utilisateur
   */
  connexion(token:string | null) {
    sessionStorage.setItem('auth', 'true');
    this.auth = true;
    console.log("Auth", this.auth);
    if (token) {
      this.tokenServ.token = token;
    }
  }
}
