import { Injectable, inject } from '@angular/core';
import { HttpClient } from '@angular/common/http';
import { Observable } from 'rxjs';
import { UserModel } from '../modeles/user.modele';
import { environment } from '../../../../environments/environment';

@Injectable({ providedIn: 'root' })
export class UserApiService {
  private http = inject(HttpClient);
  private apiBase = environment.apiUrl;

  loadListe(): Observable<UserModel[]> {
    return this.http.get<UserModel[]>(`${this.apiBase}/comptes`);
  }
}
