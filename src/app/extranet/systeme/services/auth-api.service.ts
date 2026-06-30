import { Injectable, signal, WritableSignal, inject } from '@angular/core';
import { HttpClient } from '@angular/common/http';
import { Router } from '@angular/router';
import { NotificationService } from './notification.service';
import { TokenService } from './token.service';
import { UserModel } from '../modeles/user.modele';
import { environment } from '../../../../environments/environment';

@Injectable({ providedIn: 'root' })
export class AuthApiService {
  private http = inject(HttpClient);
  private router = inject(Router);
  private notService = inject(NotificationService);
  public tokenServ = inject(TokenService);

  auth: WritableSignal<boolean> = signal(false);
  userAuth: WritableSignal<UserModel | null> = signal(null);

  constructor() {
    if (sessionStorage.getItem('auth')) {
      this.auth.set(eval(sessionStorage.getItem('auth')!));
    }
  }

  /**
   * Authentifier un utilisateur
   * @param u Objet d'identification
   */
  authUser(u: UserModel): void {
    this.http.post<{ token?: string }>(`${environment.apiUrl}/auth/login`, {
      compte: u.compte,
      mot_de_passe: u.mdp
    }).subscribe({
      next: (retour: any) => {
        if (!retour?.token) {
          this.tokenServ.token = undefined;
        } else {
          this.tokenServ.token = retour.token;
          this.userAuth.set({ compte: u.compte, email: u.email, statut: 1 } as UserModel);
          this.tokenServ.statut = this.userAuth()?.statut ?? 1;
          this.connexion(retour.token);
          this.router.navigateByUrl('/intranet');
          this.notService.openSnackBar('Bienvenue ' + u.email, 'connexion');
        }
      },
      error: () => this.notService.openSnackBar('Erreur de connexion', 'Connexion')
    });
  }

  /**
   * Système d'authentification locale
   * @param u Objet d'identification
   */
  authLocalUser(u: UserModel): void {
    this.http.post<{ token?: string }>(`${environment.apiUrl}/auth/login`, {
      compte: u.compte,
      mot_de_passe: u.mdp
    }).subscribe({
      next: (user: any) => {
        if (!user?.token) {
          this.notService.openSnackBar('Erreur dans les paramètres de connexion', 'Connexion');
          return;
        }
        this.tokenServ.token = user.token;
        this.userAuth.set({ compte: u.compte, email: u.email, statut: 1 } as UserModel);
        this.tokenServ.statut = this.userAuth()?.statut ?? 1;
        this.connexion(user.token);
      },
      error: () => this.notService.openSnackBar('Erreur dans les paramètres de connexion', 'Connexion'),
      complete: () => {
        this.router.navigateByUrl('/intranet');
        this.notService.openSnackBar('Bienvenue ' + u.email, 'connexion');
      }
    });
  }

  /**
   * Déconnecter l'utilisateur
   */
  deconnexion(): void {
    this.auth.set(false);
    this.userAuth.set(null);
    this.tokenServ.token = undefined;
    this.tokenServ.statut = 0;
    this.router.navigateByUrl('/');
    sessionStorage.setItem('auth', 'null');
  }

  /**
   * Connecter un utilisateur
   */
  connexion(token: string | null): void {
    sessionStorage.setItem('auth', 'true');
    this.auth.set(true);
    if (token) {
      this.tokenServ.token = token;
    }
  }
}
