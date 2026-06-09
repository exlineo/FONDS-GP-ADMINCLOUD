// Angular Library
import { BrowserModule } from '@angular/platform-browser';
import { NgModule } from '@angular/core';
import { HTTP_INTERCEPTORS, provideHttpClient, withInterceptorsFromDi, withXhr } from '@angular/common/http';
import { BrowserAnimationsModule } from '@angular/platform-browser/animations';
import { FormsModule, ReactiveFormsModule } from '@angular/forms';
import { MaterialModule } from './library/material-module';
import { AppRoutingModule } from './app-routing.module';

import { AppComponent } from './app.component';
import { ConnexionComponent } from './extranet/connexion/connexion.component';
import { Erreur404Component } from './extranet/erreur/erreur404.component';
import { InscriptionComponent } from './extranet/inscription/inscription.component';

import { AuthService } from "./extranet/systeme/services/auth.service";
import { TokenService } from './extranet/systeme/services/token.service';
import { NotificationService } from "./extranet/systeme/services/notification.service";

import { SecuriteIntercepteur } from './extranet/systeme/services/securite.intercepteur';
import { ExtranetComponent } from './extranet/extranet.component';
import { ActualitesComponent } from './extranet/actualites/actualites.component';
import { AdminIntercepteur } from './extranet/systeme/services/admin.intercepteur';

@NgModule({ declarations: [
        AppComponent,
        ConnexionComponent,
        Erreur404Component,
        InscriptionComponent,
        ExtranetComponent,
        ActualitesComponent
    ],
    bootstrap: [AppComponent], imports: [BrowserModule,
        BrowserAnimationsModule,
        AppRoutingModule,
        MaterialModule,
        FormsModule,
        ReactiveFormsModule], providers: [
        AuthService,
        TokenService,
        NotificationService,
        { provide: HTTP_INTERCEPTORS, useClass: AdminIntercepteur, multi: true },
        { provide: HTTP_INTERCEPTORS, useClass: SecuriteIntercepteur, multi: true },
        provideHttpClient(withXhr(), withInterceptorsFromDi())
    ] })
export class AppModule { }
