import {
  HttpClient,
  Injectable,
  MatSnackBar,
  Router,
  __async,
  setClassMetadata,
  ɵɵdefineInjectable,
  ɵɵinject
} from "./chunk-AS4GZSA7.js";

// src/app/extranet/systeme/services/notification.service.ts
var NotificationService = class _NotificationService {
  constructor(snackBar) {
    this.snackBar = snackBar;
    this.langage = "fr_FR";
    this.t = {};
    this.notifications = [
      {
        titre: "FGP on the road",
        soustitre: "Le projet avance",
        description: "La gestion des collections est pr\xEAte (reste leur administration un peu amicau), le site doit s'enrichir de contenus et les infrastructures sont pr\xEAtes",
        lien: "http://fonds-gp.org"
      }
    ];
    console.log("initialisation du service de notifications");
    this.getLangue(this.langage);
  }
  openSnackBar(message, action) {
    this.snackBar.open(message, action, {
      duration: 2e3
    });
  }
  /** Load language data
   * @param {string} lang Language shortcut
   */
  getLangue(lang) {
    return __async(this, null, function* () {
      console.log("Appel des donn\xE9es");
      if (this.langage != lang)
        this.langage = lang;
      try {
        const response = yield fetch(`/assets/langues/${lang}/l.json`);
        this.t = yield response.json();
      } catch (e) {
        console.error("Erreur chargement langue", e);
      }
      console.log(this.t);
    });
  }
  static {
    this.\u0275fac = function NotificationService_Factory(__ngFactoryType__) {
      return new (__ngFactoryType__ || _NotificationService)(\u0275\u0275inject(MatSnackBar));
    };
  }
  static {
    this.\u0275prov = /* @__PURE__ */ \u0275\u0275defineInjectable({ token: _NotificationService, factory: _NotificationService.\u0275fac, providedIn: "root" });
  }
};
(() => {
  (typeof ngDevMode === "undefined" || ngDevMode) && setClassMetadata(NotificationService, [{
    type: Injectable,
    args: [{
      providedIn: "root"
    }]
  }], () => [{ type: MatSnackBar }], null);
})();

// src/environments/environment.ts
var environment = {
  production: false,
  apiUrl: "http://localhost:8000/api",
  source: "1"
};

// src/app/extranet/systeme/services/token.service.ts
var TokenService = class _TokenService {
  constructor() {
    this.statut = 0;
  }
  static {
    this.\u0275fac = function TokenService_Factory(__ngFactoryType__) {
      return new (__ngFactoryType__ || _TokenService)();
    };
  }
  static {
    this.\u0275prov = /* @__PURE__ */ \u0275\u0275defineInjectable({ token: _TokenService, factory: _TokenService.\u0275fac, providedIn: "root" });
  }
};
(() => {
  (typeof ngDevMode === "undefined" || ngDevMode) && setClassMetadata(TokenService, [{
    type: Injectable,
    args: [{
      providedIn: "root"
    }]
  }], () => [], null);
})();

// src/app/extranet/systeme/services/auth.service.ts
var AuthService = class _AuthService {
  constructor(http, router, notService, tokenServ) {
    this.http = http;
    this.router = router;
    this.notService = notService;
    this.tokenServ = tokenServ;
    this.auth = false;
    this.restoreSession();
  }
  /** Restaurer la session depuis le sessionStorage */
  restoreSession() {
    const token = sessionStorage.getItem("token");
    const userJson = sessionStorage.getItem("userAuth");
    if (token && userJson) {
      this.auth = true;
      this.tokenServ.token = token;
      this.userAuth = JSON.parse(userJson);
      this.tokenServ.statut = this.userAuth.statut ?? 1;
    }
  }
  /** Sauvegarder la session dans le sessionStorage */
  saveSession() {
    sessionStorage.setItem("auth", "true");
    sessionStorage.setItem("token", this.tokenServ.token ?? "");
    sessionStorage.setItem("userAuth", JSON.stringify(this.userAuth));
  }
  /** Effacer la session du sessionStorage */
  clearSession() {
    sessionStorage.removeItem("auth");
    sessionStorage.removeItem("token");
    sessionStorage.removeItem("userAuth");
  }
  /**
   * Authentifier un utilisateur
   * @param u Objet d'identification
   * @method authUser() - Authentifie un user en fct. d'un email et d'un mdp
   */
  authUser(u) {
    this.http.post(`${environment.apiUrl}/auth/login`, {
      compte: u.compte,
      mot_de_passe: u.mdp
    }).subscribe({
      next: (retour) => {
        if (!retour?.token) {
          this.tokenServ.token = void 0;
          console.log("Echec de la connexion");
        } else {
          this.tokenServ.token = retour.token;
          this.userAuth = { compte: u.compte, email: u.email, statut: 1 };
          this.tokenServ.statut = this.userAuth.statut ?? 1;
          this.connexion(retour.token);
          this.router.navigateByUrl("/intranet");
          this.notService.openSnackBar("Bienvenue " + u.email, "connexion");
        }
      },
      error: (er) => console.log(er),
      complete: () => console.log("Identification r\xE9ussie")
    });
  }
  /** Système d'authentification temporaire */
  authLocalUser(u) {
    this.http.post(`${environment.apiUrl}/auth/login`, {
      compte: u.compte,
      mot_de_passe: u.mdp
    }).subscribe({
      next: (user) => {
        if (!user?.token) {
          this.notService.openSnackBar("Erreur dans les param\xE8tres de connexion", "Connexion");
          return;
        }
        this.tokenServ.token = user.token;
        this.userAuth = { compte: u.compte, email: u.email, statut: 1 };
        this.tokenServ.statut = this.userAuth.statut ?? 1;
        this.connexion(user.token);
      },
      error: (er) => this.notService.openSnackBar("Erreur dans les param\xE8tres de connexion", "Connexion"),
      complete: () => {
        this.router.navigateByUrl("/intranet");
        this.notService.openSnackBar("Bienvenue " + u.email, "connexion");
      }
    });
  }
  /**
   * Déconnecter l'utilisateur
   */
  deconnexion() {
    this.auth = false;
    this.tokenServ.token = void 0;
    this.tokenServ.statut = 0;
    this.clearSession();
    this.router.navigateByUrl("/");
  }
  /**
   * Connecter un utilisateur
   */
  connexion(token) {
    this.auth = true;
    if (token) {
      this.tokenServ.token = token;
    }
    this.saveSession();
  }
  static {
    this.\u0275fac = function AuthService_Factory(__ngFactoryType__) {
      return new (__ngFactoryType__ || _AuthService)(\u0275\u0275inject(HttpClient), \u0275\u0275inject(Router), \u0275\u0275inject(NotificationService), \u0275\u0275inject(TokenService));
    };
  }
  static {
    this.\u0275prov = /* @__PURE__ */ \u0275\u0275defineInjectable({ token: _AuthService, factory: _AuthService.\u0275fac, providedIn: "root" });
  }
};
(() => {
  (typeof ngDevMode === "undefined" || ngDevMode) && setClassMetadata(AuthService, [{
    type: Injectable,
    args: [{
      providedIn: "root"
    }]
  }], () => [{ type: HttpClient }, { type: Router }, { type: NotificationService }, { type: TokenService }], null);
})();

export {
  TokenService,
  NotificationService,
  environment,
  AuthService
};
//# sourceMappingURL=chunk-Y4K4GQ5P.js.map
