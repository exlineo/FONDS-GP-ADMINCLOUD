import { Injectable, Injector } from '@angular/core';
import { HttpEvent, HttpInterceptor, HttpHandler, HttpRequest, HttpErrorResponse } from '@angular/common/http';
import { Observable, throwError } from 'rxjs';
import { catchError } from 'rxjs/operators';
import { AuthService } from './auth.service';

@Injectable()
export class SecuriteIntercepteur implements HttpInterceptor {

  private auth?: AuthService;

  constructor(private injector: Injector) {}

  private getAuth(): AuthService {
    if (!this.auth) {
      this.auth = this.injector.get(AuthService);
    }
    return this.auth;
  }

  intercept(req: HttpRequest<any>, next: HttpHandler): Observable<HttpEvent<any>> {
    const auth = this.getAuth();
    const authReq = auth.tokenServ.token
      ? req.clone({ setHeaders: { Authorization: `Bearer ${auth.tokenServ.token}` } })
      : req;

    return next.handle(authReq)
      .pipe(
        catchError((erreur) => {
          if (erreur instanceof HttpErrorResponse && erreur.status == 401) {
            auth.deconnexion();
            console.log('Une erreur s\'est produite');
            console.log(erreur);
          }
          return throwError(() => erreur);
        })
      ) as any;
  }
}