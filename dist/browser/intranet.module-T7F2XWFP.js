import {
  AuthService,
  NotificationService,
  TokenService,
  environment
} from "./chunk-Y4K4GQ5P.js";
import {
  UtilsService
} from "./chunk-2FDHLDCN.js";
import {
  BidiModule,
  BreakpointObserver,
  Breakpoints,
  CdkDialogContainer,
  CdkPortalOutlet,
  ChangeDetectionStrategy,
  CheckboxControlValueAccessor,
  CommonModule,
  Component,
  DefaultValueAccessor,
  Dialog,
  DialogModule,
  DomSanitizer,
  ESCAPE,
  EventEmitter,
  FormsModule,
  HttpClient,
  HttpParams,
  Inject,
  Injectable,
  InjectionToken,
  Injector,
  Input,
  KeyValuePipe,
  MatButton,
  MatCheckbox,
  MatChip,
  MatChipListbox,
  MatChipRemove,
  MatChipSet,
  MatExpansionPanel,
  MatExpansionPanelDescription,
  MatExpansionPanelHeader,
  MatExpansionPanelTitle,
  MatFormField,
  MatIcon,
  MatIconButton,
  MatInput,
  MatLabel,
  MatProgressSpinner,
  MatTooltip,
  MaterialModule,
  NgControlStatus,
  NgControlStatusGroup,
  NgForm,
  NgModel,
  NgModule,
  NgSelectOption,
  Output,
  PatternValidator,
  Pipe,
  PortalModule,
  ReactiveFormsModule,
  RequiredValidator,
  Router,
  RouterLink,
  RouterLinkActive,
  RouterModule,
  RouterOutlet,
  SelectControlValueAccessor,
  Service,
  SlicePipe,
  Subject,
  ViewEncapsulation,
  __spreadProps,
  __spreadValues,
  _animationsDisabled,
  createBlockScrollStrategy,
  createGlobalPositionStrategy,
  filter,
  hasModifierKey,
  inject,
  merge,
  setClassMetadata,
  signal,
  take,
  ɵNgNoValidate,
  ɵNgSelectMultipleOption,
  ɵsetClassDebugInfo,
  ɵɵInheritDefinitionFeature,
  ɵɵadvance,
  ɵɵattribute,
  ɵɵclassMap,
  ɵɵclassProp,
  ɵɵconditional,
  ɵɵconditionalCreate,
  ɵɵcontrol,
  ɵɵcontrolCreate,
  ɵɵdefineComponent,
  ɵɵdefineInjectable,
  ɵɵdefineInjector,
  ɵɵdefineNgModule,
  ɵɵdefinePipe,
  ɵɵdefineService,
  ɵɵdirectiveInject,
  ɵɵelement,
  ɵɵelementEnd,
  ɵɵelementStart,
  ɵɵgetCurrentView,
  ɵɵinject,
  ɵɵlistener,
  ɵɵnextContext,
  ɵɵpipe,
  ɵɵpipeBind1,
  ɵɵpipeBind2,
  ɵɵpipeBind3,
  ɵɵproperty,
  ɵɵpureFunction1,
  ɵɵreference,
  ɵɵrepeater,
  ɵɵrepeaterCreate,
  ɵɵrepeaterTrackByIdentity,
  ɵɵresetView,
  ɵɵrestoreView,
  ɵɵsanitizeHtml,
  ɵɵsanitizeResourceUrl,
  ɵɵsanitizeUrl,
  ɵɵstyleProp,
  ɵɵtemplate,
  ɵɵtext,
  ɵɵtextInterpolate,
  ɵɵtextInterpolate1,
  ɵɵtextInterpolate2,
  ɵɵtwoWayBindingSet,
  ɵɵtwoWayListener,
  ɵɵtwoWayProperty
} from "./chunk-AS4GZSA7.js";

// src/app/intranet/systeme/modeles/Types.ts
var CollectionCloud = class {
  constructor() {
    this.titre = "";
    this.alias = "";
    this.setname = "";
    this.description = "";
    this.type = "images";
    this.createur = "";
    this.notices = [];
    this.series = [];
    this.draft = true;
  }
};

// src/app/intranet/systeme/services/cloud-edit-api.service.ts
var CloudEditApiService = class _CloudEditApiService {
  constructor() {
    this.http = inject(HttpClient);
    this.apiBase = environment.apiUrl;
    this.api = environment.apiUrl;
  }
  addCollection(collection, noticesIds) {
    this.http.post(`${this.apiBase}/collections`, __spreadProps(__spreadValues({}, collection), { notices: noticesIds })).subscribe({
      next: (r) => console.log(r),
      error: (e) => console.log("Erreur sur le collection", e)
    });
  }
  addNoticesCollection(notices) {
    return this.http.post(`${this.apiBase}/notices/batch`, notices);
  }
  updateCollection(up) {
    return this.http.put(`${this.apiBase}/collections/${encodeURIComponent(up.alias)}`, this.toCollectionPayload(up));
  }
  deleteCollection(del) {
    this.http.delete(`${this.apiBase}/collections/${encodeURIComponent(del)}`).subscribe({
      error: (e) => console.error(e)
    });
  }
  addNotice(add) {
    this.http.post(`${this.apiBase}/notices`, this.toNoticePayload(add)).subscribe({
      error: (e) => console.error(e)
    });
  }
  addListeNotices(add) {
    return this.http.post(`${this.apiBase}/notices/batch`, add.map((notice) => this.toNoticePayload(notice)));
  }
  postNotice(up) {
    this.http.put(`${this.apiBase}/notices/${up.idnotice ?? ""}`, this.toNoticePayload(up)).subscribe({
      error: (e) => console.error(e)
    });
  }
  deleteNotice(del) {
    this.http.delete(`${this.apiBase}/notices/${encodeURIComponent(del)}`).subscribe({
      error: (e) => console.error(e)
    });
  }
  deleteListeNotices(dels) {
    return this.http.delete(`${this.apiBase}/notices/batch`, {
      body: dels.map((value) => Number(value))
    });
  }
  toCollectionPayload(collection) {
    return {
      titre: collection.titre,
      alias: collection.alias,
      description: collection.description,
      date: collection.date ?? (/* @__PURE__ */ new Date()).toISOString(),
      type: collection.type,
      createur: collection.createur,
      fonds: collection.fonds ?? "",
      langue: collection.langue ?? collection.lang ?? "fr",
      draft: collection.draft ?? false,
      series: Array.isArray(collection.series) ? collection.series : [...collection.series ?? []],
      notices: Array.isArray(collection.notices) ? collection.notices : [...collection.notices ?? []]
    };
  }
  toNoticePayload(notice) {
    return {
      date: notice.date ?? (/* @__PURE__ */ new Date()).toISOString(),
      prefix: Array.isArray(notice.prefix) ? notice.prefix : [notice.prefix ?? "oai_dc"],
      metadonnees: {
        dc: notice.dc,
        nema: notice.nema ?? {},
        media: notice.media ?? {}
      }
    };
  }
  getCollectionLanguage(collection) {
    if (collection.lang)
      return collection.lang;
    if (collection.langue)
      return collection.langue;
    return "fr";
  }
  static {
    this.\u0275fac = function CloudEditApiService_Factory(__ngFactoryType__) {
      return new (__ngFactoryType__ || _CloudEditApiService)();
    };
  }
  static {
    this.\u0275prov = /* @__PURE__ */ \u0275\u0275defineInjectable({ token: _CloudEditApiService, factory: _CloudEditApiService.\u0275fac, providedIn: "root" });
  }
};
(() => {
  (typeof ngDevMode === "undefined" || ngDevMode) && setClassMetadata(CloudEditApiService, [{
    type: Injectable,
    args: [{ providedIn: "root" }]
  }], () => [], null);
})();

// src/app/intranet/systeme/services/cloud-get-api.service.ts
var CloudGetApiService = class _CloudGetApiService {
  constructor() {
    this.http = inject(HttpClient);
    this.set = inject(CloudEditApiService);
    this.apiBase = environment.apiUrl;
    this.config = { stockage: "", schemas: {}, source: environment.source };
    this.prefixs = [];
    this.collections = [];
    this.notices = [];
    this.scannedFolders = [];
    this.scannedData = [];
    this.scannedCollection = new CollectionCloud();
    this.loading = signal(
      false,
      ...ngDevMode ? [{ debugName: "loading" }] : (
        /* istanbul ignore next */
        []
      )
    );
    this.fakeId = "";
  }
  /** @deprecated Use loading() signal instead */
  get load() {
    return this.loading();
  }
  set load(value) {
    this.loading.set(value);
  }
  /** Get config parameters to call api and ressources from Cloud */
  getCloudConfig() {
    this.api = environment.apiUrl;
    this.set.api = this.api;
    this.http.get(this.api + "/configurations/" + environment.source).subscribe({
      next: (p) => {
        this.config.source = p.source;
        this.config.schemas = p.schema;
        this.config.stockage = p.stockage;
        for (let s in this.config.schemas) {
          if (typeof this.config.schemas[s] !== "string")
            this.prefixs.push(this.config.schemas[s]);
        }
      },
      error: (e) => console.error("Erreur chargement configuration", e),
      complete: () => console.log("Configuration charg\xE9e", this.config)
    });
  }
  getCollections() {
    this.load = true;
    this.http.get(`${this.apiBase}/collections`).subscribe({
      next: (collections) => {
        this.collections = collections;
      },
      error: () => this.load = false,
      complete: () => this.load = false
    });
  }
  getNoticesByCollec(ids) {
    this.load = true;
    this.http.get(`${this.apiBase}/notices`).subscribe({
      next: (resp) => {
        const selectedIds = new Set(Array.from(ids).map((id) => String(id)));
        this.notices = resp;
        console.log("Notices de la collection charg\xE9es", this.notices);
      },
      error: () => this.load = false,
      complete: () => this.load = false
    });
  }
  getCollecEtNotices(id) {
    this.load = true;
    this.http.get(`${this.apiBase}/collections/${id}/notices`).subscribe({
      next: (col) => {
        this.collection = col;
        console.log("Notices de la collection charg\xE9es", this.collection);
      },
      error: () => this.load = false,
      complete: () => this.load = false
    });
  }
  getFolders() {
    this.load = true;
    this.scannedFolders = [];
    this.http.get(`${this.apiBase}/xmp`).subscribe({
      next: (resp) => this.scannedFolders = resp,
      error: () => this.load = false,
      complete: () => this.load = false
    });
  }
  scanFolder(dir) {
    this.load = true;
    this.scannedCollection = new CollectionCloud();
    this.http.post(`${this.apiBase}/xmp`, { body: dir }).subscribe({
      next: (resp) => {
        this.scannedData = resp;
        this.scannedData.forEach((n) => this.setScannedCollection(n));
      },
      error: () => this.load = false,
      complete: () => this.load = false
    });
  }
  //   /** Create or update notices */
  sendCloudNotices() {
    this.load = true;
    console.log(this.notices, this.collection);
    this.set.addNoticesCollection(this.notices).subscribe({
      next: (res) => {
        console.log("Notices cr\xE9\xE9es", res);
        this.set.addCollection(this.scannedCollection, res.ids);
      },
      error: (er) => this.load = false,
      complete: () => this.load = false
    });
  }
  /** Get data to create a collection from scanned set of data */
  setScannedCollection(n) {
    this.notices.push(n);
    const nema = n.nema ?? {};
    const dc = n.dc ?? {};
    if (nema.series) {
      let series = [];
      if (nema.series.indexOf(",") != -1) {
        series = nema.series.split(",");
      } else if (nema.series.indexOf(";") != -1) {
        series = nema.series.split(";");
      } else {
        series.push(nema.series);
      }
      series.forEach((s) => {
        if (!this.scannedCollection.series.includes(s.trim())) {
          this.scannedCollection.series.push(s.trim());
        }
      });
    }
    if (this.scannedCollection.titre.length == 0 && nema.collection_name)
      this.scannedCollection.titre = nema.collection_name;
    if (this.scannedCollection.alias.length == 0 && nema.set_name)
      this.scannedCollection.alias = nema.set_name.toLowerCase().replace(" ", "-");
    if (this.scannedCollection.setname.length == 0 && nema.set_name)
      this.scannedCollection.setname = nema.set_name;
    if (this.scannedCollection.createur.length == 0 && nema.collection_manager)
      this.scannedCollection.createur = nema.collection_manager;
    if (!this.scannedCollection.date)
      this.scannedCollection.date = Date.now();
    if (this.scannedCollection.description.length == 0 && nema.collection_infos)
      this.scannedCollection.description = nema.collection_infos;
    if (!this.scannedCollection.fonds && nema.collection_funds)
      this.scannedCollection.fonds = nema.collection_funds;
    if (dc.language)
      this.scannedCollection.langue = dc.language;
    if (!this.scannedCollection.publisher && (nema.publisher || nema.who_scans))
      this.scannedCollection.publisher = nema.publisher ? nema.publisher : nema.who_scans;
    if (dc.format && (dc.format.indexOf("video") != -1 || dc.format.indexOf("audio") != -1))
      this.scannedCollection.type = "multimedia";
  }
  static {
    this.\u0275fac = function CloudGetApiService_Factory(__ngFactoryType__) {
      return new (__ngFactoryType__ || _CloudGetApiService)();
    };
  }
  static {
    this.\u0275prov = /* @__PURE__ */ \u0275\u0275defineInjectable({ token: _CloudGetApiService, factory: _CloudGetApiService.\u0275fac, providedIn: "root" });
  }
};
(() => {
  (typeof ngDevMode === "undefined" || ngDevMode) && setClassMetadata(CloudGetApiService, [{
    type: Injectable,
    args: [{ providedIn: "root" }]
  }], null, null);
})();

// src/app/intranet/partage/sidenav/sidenav.component.ts
var SidenavComponent = class _SidenavComponent {
  constructor(authServ, l) {
    this.authServ = authServ;
    this.l = l;
  }
  ngOnInit() {
  }
  toggleActif(el) {
  }
  static {
    this.\u0275fac = function SidenavComponent_Factory(__ngFactoryType__) {
      return new (__ngFactoryType__ || _SidenavComponent)(\u0275\u0275directiveInject(AuthService), \u0275\u0275directiveInject(NotificationService));
    };
  }
  static {
    this.\u0275cmp = /* @__PURE__ */ \u0275\u0275defineComponent({ type: _SidenavComponent, selectors: [["app-sidenav"]], standalone: false, decls: 38, vars: 3, consts: [[1, "logo"], ["href", "", "routerLink", "/intranet", "title", "Nemateria || Valorisation de collections num\xE9ris\xE9es"], ["src", "./assets/img/Logo_Nemateria_v.png", "alt", "Nemateria || Valorisation de collections num\xE9ris\xE9es"], ["routerLinkActive", "active", "routerLink", "/intranet/collections", 3, "matTooltip"], ["routerLinkActive", "active", "routerLink", "/intranet/scan", 3, "matTooltip"], ["routerLinkActive", "active", "routerLink", "/intranet/mapping", "matTooltip", "Mappage des m\xE9tadonn\xE9es"], ["routerLinkActive", "active", "routerLink", "/intranet/prefixs", 3, "matTooltip"], [1, "settings"], ["routerLinkActive", "active", "matTooltip", "Se d\xE9connecter", 3, "click"], ["routerLinkActive", "active", "routerLink", "/intranet/profil", "matTooltip", "Acc\xE9der \xE0 mon profil"], ["routerLinkActive", "active", "routerLink", "/intranet/aide", "matTooltip", "Un peu d'aide ?"], ["routerLinkActive", "active", "routerLink", "/intranet/parametres", "matTooltip", "Votre profil et vos param\xE8tres"]], template: function SidenavComponent_Template(rf, ctx) {
      if (rf & 1) {
        \u0275\u0275elementStart(0, "header", 0)(1, "a", 1);
        \u0275\u0275element(2, "img", 2);
        \u0275\u0275elementEnd()();
        \u0275\u0275elementStart(3, "nav")(4, "ul");
        \u0275\u0275element(5, "hr");
        \u0275\u0275elementStart(6, "li")(7, "a", 3)(8, "mat-icon");
        \u0275\u0275text(9, "collections");
        \u0275\u0275elementEnd()()();
        \u0275\u0275element(10, "hr");
        \u0275\u0275elementStart(11, "li")(12, "a", 4)(13, "mat-icon");
        \u0275\u0275text(14, "scanner");
        \u0275\u0275elementEnd()()();
        \u0275\u0275elementStart(15, "li")(16, "a", 5)(17, "mat-icon");
        \u0275\u0275text(18, "auto_fix_high");
        \u0275\u0275elementEnd()()();
        \u0275\u0275element(19, "hr");
        \u0275\u0275elementStart(20, "li")(21, "a", 6)(22, "mat-icon");
        \u0275\u0275text(23, "perm_data_setting");
        \u0275\u0275elementEnd()()();
        \u0275\u0275element(24, "hr");
        \u0275\u0275elementEnd()();
        \u0275\u0275elementStart(25, "section", 7)(26, "a", 8);
        \u0275\u0275listener("click", function SidenavComponent_Template_a_click_26_listener() {
          return ctx.authServ.deconnexion();
        });
        \u0275\u0275elementStart(27, "mat-icon");
        \u0275\u0275text(28, "remove_circle_outline");
        \u0275\u0275elementEnd()();
        \u0275\u0275elementStart(29, "a", 9)(30, "mat-icon");
        \u0275\u0275text(31, "account_circle");
        \u0275\u0275elementEnd()();
        \u0275\u0275elementStart(32, "a", 10)(33, "mat-icon");
        \u0275\u0275text(34, "help_outline");
        \u0275\u0275elementEnd()();
        \u0275\u0275elementStart(35, "a", 11)(36, "mat-icon");
        \u0275\u0275text(37, "settings");
        \u0275\u0275elementEnd()()();
      }
      if (rf & 2) {
        \u0275\u0275advance(7);
        \u0275\u0275property("matTooltip", ctx.l.t["MENU_COLLECTIONS_DESCR"]);
        \u0275\u0275advance(5);
        \u0275\u0275property("matTooltip", ctx.l.t["MENU_SCAN_DESCR"]);
        \u0275\u0275advance(9);
        \u0275\u0275property("matTooltip", ctx.l.t["MENU_PREFIXES_DESCR"]);
      }
    }, dependencies: [RouterLink, RouterLinkActive, MatIcon, MatTooltip], styles: ['\nnav[_ngcontent-%COMP%] {\n  margin: auto 0;\n}\nnav[_ngcontent-%COMP%]   ul[_ngcontent-%COMP%] {\n  display: flex;\n  flex-direction: column;\n  margin: 0;\n  padding: 0;\n}\nnav[_ngcontent-%COMP%]   li[_ngcontent-%COMP%] {\n  width: 48px;\n  height: 48px;\n  margin: 0 auto 8px;\n  background-color: white;\n  list-style: none;\n}\nnav[_ngcontent-%COMP%]   li[_ngcontent-%COMP%]   a[_ngcontent-%COMP%] {\n  width: 48px;\n  height: 48px;\n  color: #000;\n  display: flex;\n  transition: all .3s ease;\n}\nnav[_ngcontent-%COMP%]   li[_ngcontent-%COMP%]   a[_ngcontent-%COMP%]:hover {\n  background-color: #FFD600;\n}\nnav[_ngcontent-%COMP%]   li[_ngcontent-%COMP%]   mat-icon[_ngcontent-%COMP%] {\n  margin: auto;\n  display: block;\n}\n.active[_ngcontent-%COMP%] {\n  background-color: #eb974e;\n}\nheader.logo[_ngcontent-%COMP%] {\n  width: 100%;\n  margin: 15px 0;\n  min-height: 10vh;\n}\nheader.logo[_ngcontent-%COMP%]:hover {\n  text-shadow: 0 0px 5px rgba(0, 0, 0, 1);\n}\n.logo[_ngcontent-%COMP%] {\n  display: flex;\n  width: 100%;\n  font-size: 8px;\n  color: #FFD600;\n}\n.logo[_ngcontent-%COMP%]   *[_ngcontent-%COMP%] {\n  -webkit-box-sizing: padding-box;\n  box-sizing: padding-box;\n}\n.logo[_ngcontent-%COMP%]   img[_ngcontent-%COMP%] {\n  width: 100%;\n}\n.logo[_ngcontent-%COMP%]   a[_ngcontent-%COMP%] {\n  color: #FFD600;\n  margin: auto;\n}\n.logo[_ngcontent-%COMP%]    > div[_ngcontent-%COMP%]:nth-child(2) {\n  margin: auto;\n  width: 100%;\n  line-height: 75px;\n}\n.logo[_ngcontent-%COMP%]   h1[_ngcontent-%COMP%] {\n  margin: auto;\n  width: 100%;\n  text-align: center;\n  line-height: 0.8em;\n  font-family:\n    "Lora",\n    Arial,\n    sans-serif;\n  font-size: 14px;\n}\n.logo[_ngcontent-%COMP%]   h5[_ngcontent-%COMP%] {\n  line-height: 0.5em;\n  font-weight: 400;\n}\n.logo[_ngcontent-%COMP%]   .square[_ngcontent-%COMP%] {\n  height: 40px;\n  width: 40px;\n  overflow: hidden;\n  content: "";\n  position: absolute;\n  margin-left: 40px;\n  margin-top: 9px;\n  transform: rotate(45deg);\n  transform-origin: 0 0;\n}\n.logo[_ngcontent-%COMP%]   .square[_ngcontent-%COMP%]:before, \n.logo[_ngcontent-%COMP%]   .square[_ngcontent-%COMP%]:after, \n.logo[_ngcontent-%COMP%]   .square[_ngcontent-%COMP%]   div[_ngcontent-%COMP%]:before, \n.logo[_ngcontent-%COMP%]   .square[_ngcontent-%COMP%]   div[_ngcontent-%COMP%]:after {\n  background-color: #FFD600;\n  position: absolute;\n  content: "";\n  display: block;\n  -webkit-transition: all 0.4s ease-in-out;\n  transition: all 0.4s ease-in-out;\n}\n.logo[_ngcontent-%COMP%]   .square[_ngcontent-%COMP%]:before, \n.logo[_ngcontent-%COMP%]   .square[_ngcontent-%COMP%]:after {\n  height: 2px;\n  width: 40%;\n}\n.logo[_ngcontent-%COMP%]   .square[_ngcontent-%COMP%]   div[_ngcontent-%COMP%]:before, \n.logo[_ngcontent-%COMP%]   .square[_ngcontent-%COMP%]   div[_ngcontent-%COMP%]:after {\n  width: 2px;\n  height: 40%;\n}\n.logo[_ngcontent-%COMP%]   .square[_ngcontent-%COMP%]:before, \n.logo[_ngcontent-%COMP%]   .square[_ngcontent-%COMP%]   div[_ngcontent-%COMP%]:before {\n  left: 0;\n  top: 0;\n}\n.logo[_ngcontent-%COMP%]   .square[_ngcontent-%COMP%]:after, \n.logo[_ngcontent-%COMP%]   .square[_ngcontent-%COMP%]   div[_ngcontent-%COMP%]:after {\n  bottom: 0;\n  right: 0;\n}\n.settings[_ngcontent-%COMP%] {\n  position: absolute;\n  bottom: 0;\n  padding: 10px;\n  width: 100%;\n  display: flex;\n  flex-flow: column nowrap;\n  justify-content: space-between;\n  color: #FFF;\n}\n.settings[_ngcontent-%COMP%]    > *[_ngcontent-%COMP%] {\n  margin: auto;\n}\n.settings[_ngcontent-%COMP%]   mat-icon[_ngcontent-%COMP%] {\n  color: #FFF;\n}\n/*# sourceMappingURL=sidenav.component.css.map */'], changeDetection: 1 });
  }
};
(() => {
  (typeof ngDevMode === "undefined" || ngDevMode) && setClassMetadata(SidenavComponent, [{
    type: Component,
    args: [{ selector: "app-sidenav", changeDetection: ChangeDetectionStrategy.Eager, standalone: false, template: `<header class="logo">\r
    <!-- <div class="square">\r
        <div></div>\r
    </div>\r
    <div>\r
        <h1>Nemateria</h1>\r
    </div> -->\r
    <a href routerLink="/intranet" title="Nemateria || Valorisation de collections num\xE9ris\xE9es"><img src="./assets/img/Logo_Nemateria_v.png" alt="Nemateria || Valorisation de collections num\xE9ris\xE9es"></a>\r
</header>\r
<nav>\r
    <ul>\r
        <hr>\r
        <!-- <li>\r
            <a routerLinkActive="active" routerLink="/intranet" [matTooltip]="l.t['MENU_ACCUEIL_DESCR']">\r
                <mat-icon>dashboard</mat-icon>\r
            </a>\r
        </li> -->\r
        <li>\r
            <a routerLinkActive="active" routerLink="/intranet/collections" [matTooltip]="l.t['MENU_COLLECTIONS_DESCR']">\r
                <mat-icon>collections</mat-icon>\r
            </a>\r
        </li>\r
        <!-- <li>\r
            <a routerLinkActive="active" routerLink="/intranet/notices" [matTooltip]="l.t['MENU_NOTICES_DESCR']">\r
                <mat-icon>burst_mode</mat-icon>\r
            </a>\r
        </li> -->\r
        <hr>\r
        <li>\r
            <a routerLinkActive="active" routerLink="/intranet/scan" [matTooltip]="l.t['MENU_SCAN_DESCR']">\r
                <mat-icon>scanner</mat-icon>\r
            </a>\r
        </li>\r
        <li>\r
            <a routerLinkActive="active" routerLink="/intranet/mapping" matTooltip="Mappage des m\xE9tadonn\xE9es">\r
                <mat-icon>auto_fix_high</mat-icon>\r
            </a>\r
        </li>\r
        <hr>\r
        <li>\r
          <a routerLinkActive="active" routerLink="/intranet/prefixs" [matTooltip]="l.t['MENU_PREFIXES_DESCR']">\r
              <mat-icon>perm_data_setting</mat-icon>\r
          </a>\r
      </li>\r
        <!-- <li>\r
            <a routerLinkActive="active" routerLink="/intranet/prefixes" [matTooltip]="l.t['MENU_PREFIXES_DESCR']">\r
                <mat-icon>all_inbox</mat-icon>\r
            </a>\r
        </li>\r
        <li>\r
            <a routerLinkActive="active" routerLink="/intranet/filtres" matTooltip="Cr\xE9er des filtres dans les donn\xE9es">\r
                <mat-icon>photo_filter</mat-icon>\r
            </a>\r
        </li>\r
        <li>\r
            <a routerLinkActive="active" routerLink="/intranet/mappages" matTooltip="Mapper les donn\xE9es pour un moissonnage futur">\r
                <mat-icon>explore_off</mat-icon>\r
            </a>\r
        </li> -->\r
        <hr>\r
    </ul>\r
</nav>\r
<section class="settings">\r
    <a routerLinkActive="active" (click)="authServ.deconnexion()" matTooltip="Se d\xE9connecter">\r
        <mat-icon>remove_circle_outline</mat-icon>\r
    </a>\r
    <a routerLinkActive="active" routerLink="/intranet/profil" matTooltip="Acc\xE9der \xE0 mon profil">\r
        <mat-icon>account_circle</mat-icon>\r
    </a>\r
    <a routerLinkActive="active" routerLink="/intranet/aide" matTooltip="Un peu d'aide ?">\r
        <mat-icon>help_outline</mat-icon>\r
    </a>\r
    <a routerLinkActive="active" routerLink="/intranet/parametres" matTooltip="Votre profil et vos param\xE8tres">\r
        <mat-icon>settings</mat-icon>\r
    </a>\r
</section>\r
`, styles: ['/* src/app/intranet/partage/sidenav/sidenav.component.css */\nnav {\n  margin: auto 0;\n}\nnav ul {\n  display: flex;\n  flex-direction: column;\n  margin: 0;\n  padding: 0;\n}\nnav li {\n  width: 48px;\n  height: 48px;\n  margin: 0 auto 8px;\n  background-color: white;\n  list-style: none;\n}\nnav li a {\n  width: 48px;\n  height: 48px;\n  color: #000;\n  display: flex;\n  transition: all .3s ease;\n}\nnav li a:hover {\n  background-color: #FFD600;\n}\nnav li mat-icon {\n  margin: auto;\n  display: block;\n}\n.active {\n  background-color: #eb974e;\n}\nheader.logo {\n  width: 100%;\n  margin: 15px 0;\n  min-height: 10vh;\n}\nheader.logo:hover {\n  text-shadow: 0 0px 5px rgba(0, 0, 0, 1);\n}\n.logo {\n  display: flex;\n  width: 100%;\n  font-size: 8px;\n  color: #FFD600;\n}\n.logo * {\n  -webkit-box-sizing: padding-box;\n  box-sizing: padding-box;\n}\n.logo img {\n  width: 100%;\n}\n.logo a {\n  color: #FFD600;\n  margin: auto;\n}\n.logo > div:nth-child(2) {\n  margin: auto;\n  width: 100%;\n  line-height: 75px;\n}\n.logo h1 {\n  margin: auto;\n  width: 100%;\n  text-align: center;\n  line-height: 0.8em;\n  font-family:\n    "Lora",\n    Arial,\n    sans-serif;\n  font-size: 14px;\n}\n.logo h5 {\n  line-height: 0.5em;\n  font-weight: 400;\n}\n.logo .square {\n  height: 40px;\n  width: 40px;\n  overflow: hidden;\n  content: "";\n  position: absolute;\n  margin-left: 40px;\n  margin-top: 9px;\n  transform: rotate(45deg);\n  transform-origin: 0 0;\n}\n.logo .square:before,\n.logo .square:after,\n.logo .square div:before,\n.logo .square div:after {\n  background-color: #FFD600;\n  position: absolute;\n  content: "";\n  display: block;\n  -webkit-transition: all 0.4s ease-in-out;\n  transition: all 0.4s ease-in-out;\n}\n.logo .square:before,\n.logo .square:after {\n  height: 2px;\n  width: 40%;\n}\n.logo .square div:before,\n.logo .square div:after {\n  width: 2px;\n  height: 40%;\n}\n.logo .square:before,\n.logo .square div:before {\n  left: 0;\n  top: 0;\n}\n.logo .square:after,\n.logo .square div:after {\n  bottom: 0;\n  right: 0;\n}\n.settings {\n  position: absolute;\n  bottom: 0;\n  padding: 10px;\n  width: 100%;\n  display: flex;\n  flex-flow: column nowrap;\n  justify-content: space-between;\n  color: #FFF;\n}\n.settings > * {\n  margin: auto;\n}\n.settings mat-icon {\n  color: #FFF;\n}\n/*# sourceMappingURL=sidenav.component.css.map */\n'] }]
  }], () => [{ type: AuthService }, { type: NotificationService }], null);
})();
(() => {
  (typeof ngDevMode === "undefined" || ngDevMode) && \u0275setClassDebugInfo(SidenavComponent, { className: "SidenavComponent", filePath: "src/app/intranet/partage/sidenav/sidenav.component.ts", lineNumber: 12 });
})();

// src/app/intranet/partage/interface/interface.component.ts
function InterfaceComponent_Conditional_0_Template(rf, ctx) {
  if (rf & 1) {
    \u0275\u0275elementStart(0, "div", 0);
    \u0275\u0275element(1, "mat-spinner");
    \u0275\u0275elementEnd();
  }
}
var InterfaceComponent = class _InterfaceComponent {
  constructor() {
    this.get = inject(CloudGetApiService);
  }
  static {
    this.\u0275fac = function InterfaceComponent_Factory(__ngFactoryType__) {
      return new (__ngFactoryType__ || _InterfaceComponent)();
    };
  }
  static {
    this.\u0275cmp = /* @__PURE__ */ \u0275\u0275defineComponent({ type: _InterfaceComponent, selectors: [["app-interface"]], standalone: false, decls: 6, vars: 1, consts: [["id", "loader"]], template: function InterfaceComponent_Template(rf, ctx) {
      if (rf & 1) {
        \u0275\u0275conditionalCreate(0, InterfaceComponent_Conditional_0_Template, 2, 0, "div", 0);
        \u0275\u0275elementStart(1, "main")(2, "section");
        \u0275\u0275element(3, "app-sidenav");
        \u0275\u0275elementEnd();
        \u0275\u0275elementStart(4, "section");
        \u0275\u0275element(5, "router-outlet");
        \u0275\u0275elementEnd()();
      }
      if (rf & 2) {
        \u0275\u0275conditional(ctx.get.loading() ? 0 : -1);
      }
    }, dependencies: [RouterOutlet, MatProgressSpinner, SidenavComponent], styles: ["\nmain[_ngcontent-%COMP%] {\n  display: inline-flex;\n}\nsection[_ngcontent-%COMP%]:nth-child(1) {\n  width: 90px;\n  background-color: #304753;\n}\nsection[_ngcontent-%COMP%]:nth-child(2) {\n  width: calc(100% - 90px);\n  height: 100vh;\n  flex-flow: column nowrap;\n}\napp-sidenav[_ngcontent-%COMP%] {\n  position: relative;\n}\n/*# sourceMappingURL=interface.component.css.map */"], changeDetection: 1 });
  }
};
(() => {
  (typeof ngDevMode === "undefined" || ngDevMode) && setClassMetadata(InterfaceComponent, [{
    type: Component,
    args: [{ selector: "app-interface", changeDetection: ChangeDetectionStrategy.Default, standalone: false, template: '@if (get.loading()) {\n  <div id="loader">\n    <mat-spinner></mat-spinner>\n  </div>\n}\n<main>\n  <section>\n    <app-sidenav></app-sidenav>\n  </section>\n  <section>\n    <!-- <app-header></app-header> -->\n    <router-outlet></router-outlet>\n  </section>\n</main>\n', styles: ["/* src/app/intranet/partage/interface/interface.component.css */\nmain {\n  display: inline-flex;\n}\nsection:nth-child(1) {\n  width: 90px;\n  background-color: #304753;\n}\nsection:nth-child(2) {\n  width: calc(100% - 90px);\n  height: 100vh;\n  flex-flow: column nowrap;\n}\napp-sidenav {\n  position: relative;\n}\n/*# sourceMappingURL=interface.component.css.map */\n"] }]
  }], null, null);
})();
(() => {
  (typeof ngDevMode === "undefined" || ngDevMode) && \u0275setClassDebugInfo(InterfaceComponent, { className: "InterfaceComponent", filePath: "src/app/intranet/partage/interface/interface.component.ts", lineNumber: 11 });
})();

// src/app/intranet/notice/notice.component.ts
function NoticeComponent_Conditional_4_Conditional_2_Template(rf, ctx) {
  if (rf & 1) {
    \u0275\u0275elementStart(0, "p");
    \u0275\u0275element(1, "img", 2);
    \u0275\u0275elementEnd();
  }
  if (rf & 2) {
    const ctx_r0 = \u0275\u0275nextContext(2);
    \u0275\u0275advance();
    \u0275\u0275property("src", ctx_r0.get.notice["media"].url, \u0275\u0275sanitizeUrl);
  }
}
function NoticeComponent_Conditional_4_Conditional_3_Template(rf, ctx) {
  if (rf & 1) {
    \u0275\u0275elementStart(0, "p", 1)(1, "video", 3);
    \u0275\u0275element(2, "source", 4);
    \u0275\u0275elementEnd()();
  }
  if (rf & 2) {
    const ctx_r0 = \u0275\u0275nextContext(2);
    \u0275\u0275advance(2);
    \u0275\u0275property("src", ctx_r0.get.notice["media"].url)("type", ctx_r0.get.notice["dc"].format);
  }
}
function NoticeComponent_Conditional_4_Conditional_4_Template(rf, ctx) {
  if (rf & 1) {
    \u0275\u0275elementStart(0, "p", 1);
    \u0275\u0275element(1, "source", 4);
    \u0275\u0275elementEnd();
  }
  if (rf & 2) {
    const ctx_r0 = \u0275\u0275nextContext(2);
    \u0275\u0275advance();
    \u0275\u0275property("src", ctx_r0.get.notice["media"].url)("type", ctx_r0.get.notice["dc"].format);
  }
}
function NoticeComponent_Conditional_4_Conditional_5_Template(rf, ctx) {
  if (rf & 1) {
    \u0275\u0275elementStart(0, "p");
    \u0275\u0275element(1, "iframe", 2);
    \u0275\u0275elementEnd();
  }
  if (rf & 2) {
    const ctx_r0 = \u0275\u0275nextContext(2);
    \u0275\u0275advance();
    \u0275\u0275property("src", ctx_r0.dom.bypassSecurityTrustResourceUrl(ctx_r0.get.notice["media"].url), \u0275\u0275sanitizeResourceUrl);
  }
}
function NoticeComponent_Conditional_4_Template(rf, ctx) {
  if (rf & 1) {
    \u0275\u0275elementStart(0, "h1");
    \u0275\u0275text(1);
    \u0275\u0275elementEnd();
    \u0275\u0275conditionalCreate(2, NoticeComponent_Conditional_4_Conditional_2_Template, 2, 1, "p");
    \u0275\u0275conditionalCreate(3, NoticeComponent_Conditional_4_Conditional_3_Template, 3, 2, "p", 1);
    \u0275\u0275conditionalCreate(4, NoticeComponent_Conditional_4_Conditional_4_Template, 2, 2, "p", 1);
    \u0275\u0275conditionalCreate(5, NoticeComponent_Conditional_4_Conditional_5_Template, 2, 1, "p");
  }
  if (rf & 2) {
    const ctx_r0 = \u0275\u0275nextContext();
    \u0275\u0275advance();
    \u0275\u0275textInterpolate(ctx_r0.get.notice["dc"].title);
    \u0275\u0275advance();
    \u0275\u0275conditional(ctx_r0.get.notice["dc"].format && ctx_r0.get.notice["dc"].format.indexOf("image") != -1 ? 2 : -1);
    \u0275\u0275advance();
    \u0275\u0275conditional(ctx_r0.get.notice["dc"].format && ctx_r0.get.notice["dc"].format.indexOf("video") != -1 ? 3 : -1);
    \u0275\u0275advance();
    \u0275\u0275conditional(ctx_r0.get.notice["dc"].format && ctx_r0.get.notice["dc"].format.indexOf("audio") != -1 ? 4 : -1);
    \u0275\u0275advance();
    \u0275\u0275conditional(ctx_r0.get.notice["dc"].format && ctx_r0.get.notice["dc"].format.indexOf("application") != -1 ? 5 : -1);
  }
}
function NoticeComponent_Conditional_5_For_3_Conditional_1_Template(rf, ctx) {
  if (rf & 1) {
    \u0275\u0275elementStart(0, "span")(1, "strong");
    \u0275\u0275text(2);
    \u0275\u0275elementEnd();
    \u0275\u0275text(3);
    \u0275\u0275elementEnd();
  }
  if (rf & 2) {
    const n_r2 = \u0275\u0275nextContext().$implicit;
    \u0275\u0275advance(2);
    \u0275\u0275textInterpolate(n_r2.key);
    \u0275\u0275advance();
    \u0275\u0275textInterpolate1(" : ", n_r2.value, " ");
  }
}
function NoticeComponent_Conditional_5_For_3_Conditional_2_For_4_Conditional_1_Template(rf, ctx) {
  if (rf & 1) {
    \u0275\u0275elementStart(0, "span")(1, "strong");
    \u0275\u0275text(2);
    \u0275\u0275elementEnd();
    \u0275\u0275text(3);
    \u0275\u0275elementEnd();
  }
  if (rf & 2) {
    const m_r3 = \u0275\u0275nextContext().$implicit;
    \u0275\u0275advance(2);
    \u0275\u0275textInterpolate(m_r3.key);
    \u0275\u0275advance();
    \u0275\u0275textInterpolate1(" : ", m_r3.value, " ");
  }
}
function NoticeComponent_Conditional_5_For_3_Conditional_2_For_4_Conditional_2_For_4_Conditional_1_Template(rf, ctx) {
  if (rf & 1) {
    \u0275\u0275elementStart(0, "span")(1, "strong");
    \u0275\u0275text(2);
    \u0275\u0275elementEnd();
    \u0275\u0275text(3);
    \u0275\u0275elementEnd();
  }
  if (rf & 2) {
    const l_r4 = \u0275\u0275nextContext().$implicit;
    \u0275\u0275advance(2);
    \u0275\u0275textInterpolate(l_r4.key);
    \u0275\u0275advance();
    \u0275\u0275textInterpolate1(" : ", l_r4.value, " ");
  }
}
function NoticeComponent_Conditional_5_For_3_Conditional_2_For_4_Conditional_2_For_4_Conditional_2_For_4_Template(rf, ctx) {
  if (rf & 1) {
    \u0275\u0275elementStart(0, "li")(1, "strong");
    \u0275\u0275text(2);
    \u0275\u0275elementEnd();
    \u0275\u0275text(3);
    \u0275\u0275elementEnd();
  }
  if (rf & 2) {
    const k_r5 = ctx.$implicit;
    \u0275\u0275advance(2);
    \u0275\u0275textInterpolate(k_r5.key);
    \u0275\u0275advance();
    \u0275\u0275textInterpolate1(" : ", k_r5.value, " ");
  }
}
function NoticeComponent_Conditional_5_For_3_Conditional_2_For_4_Conditional_2_For_4_Conditional_2_Template(rf, ctx) {
  if (rf & 1) {
    \u0275\u0275elementStart(0, "strong");
    \u0275\u0275text(1);
    \u0275\u0275elementEnd();
    \u0275\u0275elementStart(2, "ul");
    \u0275\u0275repeaterCreate(3, NoticeComponent_Conditional_5_For_3_Conditional_2_For_4_Conditional_2_For_4_Conditional_2_For_4_Template, 4, 2, "li", null, \u0275\u0275repeaterTrackByIdentity);
    \u0275\u0275pipe(5, "keyvalue");
    \u0275\u0275elementEnd();
  }
  if (rf & 2) {
    const l_r4 = \u0275\u0275nextContext().$implicit;
    \u0275\u0275advance();
    \u0275\u0275textInterpolate(l_r4.key);
    \u0275\u0275advance(2);
    \u0275\u0275repeater(\u0275\u0275pipeBind1(5, 1, l_r4.value));
  }
}
function NoticeComponent_Conditional_5_For_3_Conditional_2_For_4_Conditional_2_For_4_Template(rf, ctx) {
  if (rf & 1) {
    \u0275\u0275elementStart(0, "li");
    \u0275\u0275conditionalCreate(1, NoticeComponent_Conditional_5_For_3_Conditional_2_For_4_Conditional_2_For_4_Conditional_1_Template, 4, 2, "span")(2, NoticeComponent_Conditional_5_For_3_Conditional_2_For_4_Conditional_2_For_4_Conditional_2_Template, 6, 3);
    \u0275\u0275elementEnd();
  }
  if (rf & 2) {
    const l_r4 = ctx.$implicit;
    const ctx_r0 = \u0275\u0275nextContext(6);
    \u0275\u0275advance();
    \u0275\u0275conditional(ctx_r0.utils.typeOf(l_r4.value) !== "object" ? 1 : 2);
  }
}
function NoticeComponent_Conditional_5_For_3_Conditional_2_For_4_Conditional_2_Template(rf, ctx) {
  if (rf & 1) {
    \u0275\u0275elementStart(0, "strong");
    \u0275\u0275text(1);
    \u0275\u0275elementEnd();
    \u0275\u0275elementStart(2, "ul");
    \u0275\u0275repeaterCreate(3, NoticeComponent_Conditional_5_For_3_Conditional_2_For_4_Conditional_2_For_4_Template, 3, 1, "li", null, \u0275\u0275repeaterTrackByIdentity);
    \u0275\u0275pipe(5, "keyvalue");
    \u0275\u0275elementEnd();
  }
  if (rf & 2) {
    const m_r3 = \u0275\u0275nextContext().$implicit;
    \u0275\u0275advance();
    \u0275\u0275textInterpolate(m_r3.key);
    \u0275\u0275advance(2);
    \u0275\u0275repeater(\u0275\u0275pipeBind1(5, 1, m_r3.value));
  }
}
function NoticeComponent_Conditional_5_For_3_Conditional_2_For_4_Template(rf, ctx) {
  if (rf & 1) {
    \u0275\u0275elementStart(0, "li");
    \u0275\u0275conditionalCreate(1, NoticeComponent_Conditional_5_For_3_Conditional_2_For_4_Conditional_1_Template, 4, 2, "span")(2, NoticeComponent_Conditional_5_For_3_Conditional_2_For_4_Conditional_2_Template, 6, 3);
    \u0275\u0275elementEnd();
  }
  if (rf & 2) {
    const m_r3 = ctx.$implicit;
    const ctx_r0 = \u0275\u0275nextContext(4);
    \u0275\u0275advance();
    \u0275\u0275conditional(ctx_r0.utils.typeOf(m_r3.value) !== "object" ? 1 : 2);
  }
}
function NoticeComponent_Conditional_5_For_3_Conditional_2_Template(rf, ctx) {
  if (rf & 1) {
    \u0275\u0275elementStart(0, "strong");
    \u0275\u0275text(1);
    \u0275\u0275elementEnd();
    \u0275\u0275elementStart(2, "ul");
    \u0275\u0275repeaterCreate(3, NoticeComponent_Conditional_5_For_3_Conditional_2_For_4_Template, 3, 1, "li", null, \u0275\u0275repeaterTrackByIdentity);
    \u0275\u0275pipe(5, "keyvalue");
    \u0275\u0275elementEnd();
  }
  if (rf & 2) {
    const n_r2 = \u0275\u0275nextContext().$implicit;
    \u0275\u0275advance();
    \u0275\u0275textInterpolate(n_r2.key);
    \u0275\u0275advance(2);
    \u0275\u0275repeater(\u0275\u0275pipeBind1(5, 1, n_r2.value));
  }
}
function NoticeComponent_Conditional_5_For_3_Template(rf, ctx) {
  if (rf & 1) {
    \u0275\u0275elementStart(0, "li");
    \u0275\u0275conditionalCreate(1, NoticeComponent_Conditional_5_For_3_Conditional_1_Template, 4, 2, "span")(2, NoticeComponent_Conditional_5_For_3_Conditional_2_Template, 6, 3);
    \u0275\u0275elementEnd();
  }
  if (rf & 2) {
    const n_r2 = ctx.$implicit;
    const ctx_r0 = \u0275\u0275nextContext(2);
    \u0275\u0275advance();
    \u0275\u0275conditional(ctx_r0.utils.typeOf(n_r2.value) !== "object" ? 1 : 2);
  }
}
function NoticeComponent_Conditional_5_Template(rf, ctx) {
  if (rf & 1) {
    \u0275\u0275elementStart(0, "article")(1, "ul");
    \u0275\u0275repeaterCreate(2, NoticeComponent_Conditional_5_For_3_Template, 3, 1, "li", null, \u0275\u0275repeaterTrackByIdentity);
    \u0275\u0275pipe(4, "keyvalue");
    \u0275\u0275elementEnd()();
  }
  if (rf & 2) {
    const ctx_r0 = \u0275\u0275nextContext();
    \u0275\u0275advance(2);
    \u0275\u0275repeater(\u0275\u0275pipeBind1(4, 0, ctx_r0.get.notice));
  }
}
var NoticeComponent = class _NoticeComponent {
  constructor(get, utils, dom, auth) {
    this.get = get;
    this.utils = utils;
    this.dom = dom;
    this.auth = auth;
    this.fermer = new EventEmitter();
    this.update = false;
  }
  ngOnInit() {
    console.log(this.idNotice);
  }
  ngOnDestroy() {
  }
  static {
    this.\u0275fac = function NoticeComponent_Factory(__ngFactoryType__) {
      return new (__ngFactoryType__ || _NoticeComponent)(\u0275\u0275directiveInject(CloudGetApiService), \u0275\u0275directiveInject(UtilsService), \u0275\u0275directiveInject(DomSanitizer), \u0275\u0275directiveInject(AuthService));
    };
  }
  static {
    this.\u0275cmp = /* @__PURE__ */ \u0275\u0275defineComponent({ type: _NoticeComponent, selectors: [["app-notice"]], inputs: { idNotice: "idNotice" }, outputs: { fermer: "fermer" }, standalone: false, decls: 6, vars: 2, consts: [[3, "click"], [1, "media"], [3, "src"], ["controls", ""], [3, "src", "type"]], template: function NoticeComponent_Template(rf, ctx) {
      if (rf & 1) {
        \u0275\u0275elementStart(0, "section")(1, "mat-icon", 0);
        \u0275\u0275listener("click", function NoticeComponent_Template_mat_icon_click_1_listener() {
          return ctx.fermer.emit(false);
        });
        \u0275\u0275text(2, "close");
        \u0275\u0275elementEnd();
        \u0275\u0275elementStart(3, "header");
        \u0275\u0275conditionalCreate(4, NoticeComponent_Conditional_4_Template, 6, 5);
        \u0275\u0275elementEnd();
        \u0275\u0275conditionalCreate(5, NoticeComponent_Conditional_5_Template, 5, 2, "article");
        \u0275\u0275elementEnd();
      }
      if (rf & 2) {
        \u0275\u0275advance(4);
        \u0275\u0275conditional(ctx.get.notice ? 4 : -1);
        \u0275\u0275advance();
        \u0275\u0275conditional(!ctx.update ? 5 : -1);
      }
    }, dependencies: [MatIcon, KeyValuePipe], styles: ["\nsection[_ngcontent-%COMP%] {\n  padding: 10px 20px;\n  flex-flow: row wrap;\n}\nsection[_ngcontent-%COMP%]   header[_ngcontent-%COMP%], \nsection[_ngcontent-%COMP%]   article[_ngcontent-%COMP%] {\n  width: 100%;\n}\nsection[_ngcontent-%COMP%]   header[_ngcontent-%COMP%] {\n  display: flex;\n}\nsection[_ngcontent-%COMP%]   header[_ngcontent-%COMP%]    > *[_ngcontent-%COMP%] {\n  margin: auto;\n}\nsection[_ngcontent-%COMP%]   header[_ngcontent-%COMP%]   p[_ngcontent-%COMP%] {\n  width: 100%;\n}\nh1[_ngcontent-%COMP%] {\n  width: 100%;\n  padding: 10px;\n  text-align: center;\n}\nvideo[_ngcontent-%COMP%], \naudio[_ngcontent-%COMP%] {\n  max-width: 100%;\n}\niframe[_ngcontent-%COMP%] {\n  width: 100%;\n  min-height: 500px;\n}\n/*# sourceMappingURL=notice.component.css.map */"], changeDetection: 1 });
  }
};
(() => {
  (typeof ngDevMode === "undefined" || ngDevMode) && setClassMetadata(NoticeComponent, [{
    type: Component,
    args: [{ selector: "app-notice", changeDetection: ChangeDetectionStrategy.Eager, standalone: false, template: `<section>
  <mat-icon (click)="fermer.emit(false)">close</mat-icon>
  <header>
    @if(get.notice){
    <h1>{{ get.notice['dc'].title }}</h1>
    <!-- Afficher une image -->
    @if (get.notice['dc'].format && get.notice['dc'].format.indexOf('image') != -1) {
    <p>
      <img [src]="get.notice['media'].url">
    </p>
    }
    @if (get.notice['dc'].format && get.notice['dc'].format.indexOf('video') != -1) {
    <p class="media">
      <video controls>
        <source [src]="get.notice['media'].url" [type]="get.notice['dc'].format">
      </video>
    </p>
    }

    @if (get.notice['dc'].format && get.notice['dc'].format.indexOf('audio') != -1) {
    <p class="media">
      <source [src]="get.notice['media'].url" [type]="get.notice['dc'].format">
    </p>
    }
    @if (get.notice['dc'].format && get.notice['dc'].format.indexOf('application') != -1) {
    <p>
      <iframe [src]="dom.bypassSecurityTrustResourceUrl(get.notice['media'].url)"></iframe>
    </p>
    }
    <!-- <ul *ngIf="get.notice['nemateria'].sequences.time_code.length > 0">
    <li *ngFor="let s of get.notice['nemateria'].sequences.time_code; let i=index">
      <p><span>{{ i }}</span><span>{{ get.notice['nemateria'].sequences.resume_sequence[i] }}</span><span>{{ get.notice['nemateria'].sequences.duree_sequence[i] }}</span></p>
      <p>{{ get.notice['nemateria'].sequences.mots_cles_sequences.toString() }}</p>
    </li>
  </ul> -->
    }
  </header>
  @if (!update) {
  <article>
    <ul>
      <!-- tri dans le premier niveau de donn\xE9es -->
      @for (n of get.notice | keyvalue; track n) {
      <li>
        @if (utils.typeOf(n.value) !== 'object') {
        <span>
          <strong>{{ n.key }}</strong> : {{ n.value }}
          <!-- <strong>{{ n.key }} </strong> : <input [(ngModel)]="n.value" [name]="n.key" [disabled]="active === 1 ? false : true"> -->
        </span>
        } @else {
        <strong>{{ n.key }}</strong>
        <ul>
          <!-- Tri dans le deuxi\xE8me niveau de donn\xE9es -->
          @for (m of n.value | keyvalue; track m) {
          <li>
            @if (utils.typeOf(m.value) !== 'object') {
            <span>
              <strong>{{ m.key }}</strong> : {{ m.value }}
            </span>
            } @else {
            <strong>{{ m.key }}</strong>
            <ul>
              <!-- Tri dans le deuxi\xE8me niveau de donn\xE9es -->
              @for (l of m.value | keyvalue; track l) {
              <li>
                @if (utils.typeOf(l.value) !== 'object') {
                <span>
                  <strong>{{ l.key }}</strong> : {{ l.value }}
                </span>
                } @else {
                <strong>{{ l.key }}</strong>
                <ul>
                  <!-- Tri dans le troisi\xE8me niveau de donn\xE9es -->
                  @for (k of l.value | keyvalue; track k) {
                  <li>
                    <strong>{{ k.key }}</strong> : {{ k.value }}
                  </li>
                  }
                </ul>
                }
              </li>
              }
            </ul>
            }
          </li>
          }
        </ul>
        }
      </li>
      }
    </ul>
  </article>
  }
</section>`, styles: ["/* src/app/intranet/notice/notice.component.css */\nsection {\n  padding: 10px 20px;\n  flex-flow: row wrap;\n}\nsection header,\nsection article {\n  width: 100%;\n}\nsection header {\n  display: flex;\n}\nsection header > * {\n  margin: auto;\n}\nsection header p {\n  width: 100%;\n}\nh1 {\n  width: 100%;\n  padding: 10px;\n  text-align: center;\n}\nvideo,\naudio {\n  max-width: 100%;\n}\niframe {\n  width: 100%;\n  min-height: 500px;\n}\n/*# sourceMappingURL=notice.component.css.map */\n"] }]
  }], () => [{ type: CloudGetApiService }, { type: UtilsService }, { type: DomSanitizer }, { type: AuthService }], { idNotice: [{
    type: Input
  }], fermer: [{
    type: Output
  }] });
})();
(() => {
  (typeof ngDevMode === "undefined" || ngDevMode) && \u0275setClassDebugInfo(NoticeComponent, { className: "NoticeComponent", filePath: "src/app/intranet/notice/notice.component.ts", lineNumber: 15 });
})();

// src/app/intranet/systeme/modeles/pipes.modele.ts
var FiltreNotices = class {
  constructor() {
    this.libre = "";
    this.dateDebut = "";
    this.dateFin = "";
    this.type = "";
  }
};

// src/app/intranet/systeme/pipes/filtre-notices.pipe.ts
var FiltreNoticesPipe = class _FiltreNoticesPipe {
  transform(values, filtre) {
    if (!values || !values.length)
      return [];
    if (!filtre)
      return values;
    if (filtre.libre.length > 2) {
      return values.filter((v) => {
        let tmp = JSON.stringify(v).toLowerCase();
        if (tmp.indexOf(filtre.libre) !== -1) {
          return v;
        }
        ;
      });
    } else if (filtre.type) {
      return values.filter((v) => {
        if (v.dc.format.indexOf(filtre.type) !== -1) {
          return v;
        }
        ;
      });
    } else if (filtre.dateDebut) {
      return values.filter((v) => {
        let debut = Date.parse(filtre.dateDebut);
        if (v.dc.date >= debut) {
          return v;
        }
        ;
      });
    } else if (filtre.dateFin) {
      return values.filter((v) => {
        let fin = Date.parse(filtre.dateFin);
        if (v.dc.date <= fin) {
          return v;
        }
        ;
      });
    } else {
      return values;
    }
  }
  static {
    this.\u0275fac = function FiltreNoticesPipe_Factory(__ngFactoryType__) {
      return new (__ngFactoryType__ || _FiltreNoticesPipe)();
    };
  }
  static {
    this.\u0275pipe = /* @__PURE__ */ \u0275\u0275definePipe({ name: "filtreNotices", type: _FiltreNoticesPipe, pure: false, standalone: false });
  }
};
(() => {
  (typeof ngDevMode === "undefined" || ngDevMode) && setClassMetadata(FiltreNoticesPipe, [{
    type: Pipe,
    args: [{
      name: "filtreNotices",
      pure: false,
      standalone: false
    }]
  }], null, null);
})();

// src/app/intranet/collection/collection.component.ts
function CollectionComponent_Conditional_1_Conditional_17_Template(rf, ctx) {
  if (rf & 1) {
    \u0275\u0275elementStart(0, "span");
    \u0275\u0275text(1);
    \u0275\u0275elementEnd();
  }
  if (rf & 2) {
    const ctx_r1 = \u0275\u0275nextContext(2);
    \u0275\u0275advance();
    \u0275\u0275textInterpolate(ctx_r1.l.t["DEPUBLIE"]);
  }
}
function CollectionComponent_Conditional_1_Conditional_18_Template(rf, ctx) {
  if (rf & 1) {
    \u0275\u0275elementStart(0, "span");
    \u0275\u0275text(1);
    \u0275\u0275elementEnd();
  }
  if (rf & 2) {
    const ctx_r1 = \u0275\u0275nextContext(2);
    \u0275\u0275advance();
    \u0275\u0275textInterpolate(ctx_r1.l.t["PUBLIE"]);
  }
}
function CollectionComponent_Conditional_1_For_52_Template(rf, ctx) {
  if (rf & 1) {
    \u0275\u0275elementStart(0, "li");
    \u0275\u0275text(1);
    \u0275\u0275elementEnd();
  }
  if (rf & 2) {
    const s_r3 = ctx.$implicit;
    \u0275\u0275advance();
    \u0275\u0275textInterpolate1(" ", s_r3, " ");
  }
}
function CollectionComponent_Conditional_1_Conditional_59_For_5_Template(rf, ctx) {
  if (rf & 1) {
    \u0275\u0275elementStart(0, "li");
    \u0275\u0275text(1);
    \u0275\u0275elementStart(2, "mat-icon", 23);
    \u0275\u0275text(3, "delete");
    \u0275\u0275elementEnd()();
  }
  if (rf & 2) {
    const n_r4 = ctx.$implicit;
    const ctx_r1 = \u0275\u0275nextContext(3);
    \u0275\u0275advance();
    \u0275\u0275textInterpolate1(" ", n_r4.dc.title, " ");
    \u0275\u0275advance();
    \u0275\u0275property("matTooltip", ctx_r1.l.t["NOTICE_DEL"]);
  }
}
function CollectionComponent_Conditional_1_Conditional_59_Template(rf, ctx) {
  if (rf & 1) {
    \u0275\u0275elementStart(0, "section")(1, "h3");
    \u0275\u0275text(2);
    \u0275\u0275elementEnd();
    \u0275\u0275elementStart(3, "ul");
    \u0275\u0275repeaterCreate(4, CollectionComponent_Conditional_1_Conditional_59_For_5_Template, 4, 2, "li", null, \u0275\u0275repeaterTrackByIdentity);
    \u0275\u0275elementEnd()();
  }
  if (rf & 2) {
    const ctx_r1 = \u0275\u0275nextContext(2);
    \u0275\u0275advance(2);
    \u0275\u0275textInterpolate(ctx_r1.l.t["NOTICES"]);
    \u0275\u0275advance(2);
    \u0275\u0275repeater(ctx_r1.get.collection.notices);
  }
}
function CollectionComponent_Conditional_1_Template(rf, ctx) {
  if (rf & 1) {
    const _r1 = \u0275\u0275getCurrentView();
    \u0275\u0275elementStart(0, "header")(1, "h3");
    \u0275\u0275text(2);
    \u0275\u0275elementStart(3, "mat-icon", 2);
    \u0275\u0275listener("click", function CollectionComponent_Conditional_1_Template_mat_icon_click_3_listener() {
      \u0275\u0275restoreView(_r1);
      const ctx_r1 = \u0275\u0275nextContext();
      return \u0275\u0275resetView(ctx_r1.fermer.emit(false));
    });
    \u0275\u0275text(4, "close");
    \u0275\u0275elementEnd()();
    \u0275\u0275elementStart(5, "h2");
    \u0275\u0275text(6);
    \u0275\u0275elementEnd();
    \u0275\u0275element(7, "p", 3);
    \u0275\u0275elementEnd();
    \u0275\u0275elementStart(8, "form")(9, "section")(10, "form", null, 0)(12, "article")(13, "div")(14, "input", 4);
    \u0275\u0275twoWayListener("ngModelChange", function CollectionComponent_Conditional_1_Template_input_ngModelChange_14_listener($event) {
      \u0275\u0275restoreView(_r1);
      const ctx_r1 = \u0275\u0275nextContext();
      \u0275\u0275twoWayBindingSet(ctx_r1.get.collection.draft, $event) || (ctx_r1.get.collection.draft = $event);
      return \u0275\u0275resetView($event);
    });
    \u0275\u0275elementEnd();
    \u0275\u0275controlCreate();
    \u0275\u0275elementStart(15, "label");
    \u0275\u0275text(16);
    \u0275\u0275conditionalCreate(17, CollectionComponent_Conditional_1_Conditional_17_Template, 2, 1, "span");
    \u0275\u0275conditionalCreate(18, CollectionComponent_Conditional_1_Conditional_18_Template, 2, 1, "span");
    \u0275\u0275elementEnd()();
    \u0275\u0275elementStart(19, "label", 5);
    \u0275\u0275text(20);
    \u0275\u0275elementEnd();
    \u0275\u0275elementStart(21, "input", 6);
    \u0275\u0275twoWayListener("ngModelChange", function CollectionComponent_Conditional_1_Template_input_ngModelChange_21_listener($event) {
      \u0275\u0275restoreView(_r1);
      const ctx_r1 = \u0275\u0275nextContext();
      \u0275\u0275twoWayBindingSet(ctx_r1.get.collection.titre, $event) || (ctx_r1.get.collection.titre = $event);
      return \u0275\u0275resetView($event);
    });
    \u0275\u0275elementEnd();
    \u0275\u0275controlCreate();
    \u0275\u0275elementStart(22, "label", 7);
    \u0275\u0275text(23);
    \u0275\u0275elementEnd();
    \u0275\u0275elementStart(24, "input", 8);
    \u0275\u0275twoWayListener("ngModelChange", function CollectionComponent_Conditional_1_Template_input_ngModelChange_24_listener($event) {
      \u0275\u0275restoreView(_r1);
      const ctx_r1 = \u0275\u0275nextContext();
      \u0275\u0275twoWayBindingSet(ctx_r1.get.collection.alias, $event) || (ctx_r1.get.collection.alias = $event);
      return \u0275\u0275resetView($event);
    });
    \u0275\u0275elementEnd();
    \u0275\u0275controlCreate();
    \u0275\u0275elementStart(25, "label", 9);
    \u0275\u0275text(26);
    \u0275\u0275elementEnd();
    \u0275\u0275elementStart(27, "textarea", 10);
    \u0275\u0275twoWayListener("ngModelChange", function CollectionComponent_Conditional_1_Template_textarea_ngModelChange_27_listener($event) {
      \u0275\u0275restoreView(_r1);
      const ctx_r1 = \u0275\u0275nextContext();
      \u0275\u0275twoWayBindingSet(ctx_r1.get.collection.description, $event) || (ctx_r1.get.collection.description = $event);
      return \u0275\u0275resetView($event);
    });
    \u0275\u0275text(28, "        ");
    \u0275\u0275elementEnd();
    \u0275\u0275controlCreate();
    \u0275\u0275elementStart(29, "label", 11);
    \u0275\u0275text(30);
    \u0275\u0275elementEnd();
    \u0275\u0275elementStart(31, "select", 12);
    \u0275\u0275twoWayListener("ngModelChange", function CollectionComponent_Conditional_1_Template_select_ngModelChange_31_listener($event) {
      \u0275\u0275restoreView(_r1);
      const ctx_r1 = \u0275\u0275nextContext();
      \u0275\u0275twoWayBindingSet(ctx_r1.get.collection.type, $event) || (ctx_r1.get.collection.type = $event);
      return \u0275\u0275resetView($event);
    });
    \u0275\u0275elementStart(32, "option", 13);
    \u0275\u0275text(33);
    \u0275\u0275elementEnd();
    \u0275\u0275elementStart(34, "option", 14);
    \u0275\u0275text(35);
    \u0275\u0275elementEnd()();
    \u0275\u0275controlCreate();
    \u0275\u0275elementStart(36, "label", 15);
    \u0275\u0275text(37);
    \u0275\u0275elementEnd();
    \u0275\u0275elementStart(38, "input", 16);
    \u0275\u0275twoWayListener("ngModelChange", function CollectionComponent_Conditional_1_Template_input_ngModelChange_38_listener($event) {
      \u0275\u0275restoreView(_r1);
      const ctx_r1 = \u0275\u0275nextContext();
      \u0275\u0275twoWayBindingSet(ctx_r1.get.collection.createur, $event) || (ctx_r1.get.collection.createur = $event);
      return \u0275\u0275resetView($event);
    });
    \u0275\u0275elementEnd();
    \u0275\u0275controlCreate();
    \u0275\u0275elementStart(39, "label", 17);
    \u0275\u0275text(40);
    \u0275\u0275elementEnd();
    \u0275\u0275elementStart(41, "input", 18);
    \u0275\u0275twoWayListener("ngModelChange", function CollectionComponent_Conditional_1_Template_input_ngModelChange_41_listener($event) {
      \u0275\u0275restoreView(_r1);
      const ctx_r1 = \u0275\u0275nextContext();
      \u0275\u0275twoWayBindingSet(ctx_r1.get.collection.fonds, $event) || (ctx_r1.get.collection.fonds = $event);
      return \u0275\u0275resetView($event);
    });
    \u0275\u0275elementEnd();
    \u0275\u0275controlCreate();
    \u0275\u0275elementStart(42, "label", 19);
    \u0275\u0275text(43);
    \u0275\u0275elementEnd();
    \u0275\u0275elementStart(44, "input", 20);
    \u0275\u0275twoWayListener("ngModelChange", function CollectionComponent_Conditional_1_Template_input_ngModelChange_44_listener($event) {
      \u0275\u0275restoreView(_r1);
      const ctx_r1 = \u0275\u0275nextContext();
      \u0275\u0275twoWayBindingSet(ctx_r1.get.collection.langue, $event) || (ctx_r1.get.collection.langue = $event);
      return \u0275\u0275resetView($event);
    });
    \u0275\u0275elementEnd();
    \u0275\u0275controlCreate();
    \u0275\u0275elementEnd()();
    \u0275\u0275elementStart(45, "article")(46, "h3");
    \u0275\u0275text(47);
    \u0275\u0275elementEnd();
    \u0275\u0275elementStart(48, "mat-icon");
    \u0275\u0275text(49, "add");
    \u0275\u0275elementEnd();
    \u0275\u0275elementStart(50, "ul");
    \u0275\u0275repeaterCreate(51, CollectionComponent_Conditional_1_For_52_Template, 2, 1, "li", null, \u0275\u0275repeaterTrackByIdentity);
    \u0275\u0275elementEnd();
    \u0275\u0275element(53, "hr");
    \u0275\u0275elementStart(54, "p")(55, "button", 21);
    \u0275\u0275listener("click", function CollectionComponent_Conditional_1_Template_button_click_55_listener() {
      \u0275\u0275restoreView(_r1);
      const ctx_r1 = \u0275\u0275nextContext();
      return \u0275\u0275resetView(ctx_r1.fermer.emit(false));
    });
    \u0275\u0275text(56);
    \u0275\u0275elementEnd();
    \u0275\u0275elementStart(57, "button", 22);
    \u0275\u0275listener("click", function CollectionComponent_Conditional_1_Template_button_click_57_listener() {
      \u0275\u0275restoreView(_r1);
      const ctx_r1 = \u0275\u0275nextContext();
      return \u0275\u0275resetView(ctx_r1.ecrire());
    });
    \u0275\u0275text(58);
    \u0275\u0275elementEnd()()()();
    \u0275\u0275conditionalCreate(59, CollectionComponent_Conditional_1_Conditional_59_Template, 6, 1, "section");
    \u0275\u0275elementEnd();
  }
  if (rf & 2) {
    const f_r5 = \u0275\u0275reference(11);
    const ctx_r1 = \u0275\u0275nextContext();
    \u0275\u0275advance(2);
    \u0275\u0275textInterpolate1("", ctx_r1.l.t["COLLECTION_EDIT_TITRE"], " ");
    \u0275\u0275advance(4);
    \u0275\u0275textInterpolate(ctx_r1.get.collection.titre);
    \u0275\u0275advance();
    \u0275\u0275property("innerHTML", ctx_r1.l.t["COLLECTION_ALERTE"], \u0275\u0275sanitizeHtml);
    \u0275\u0275advance(7);
    \u0275\u0275twoWayProperty("ngModel", ctx_r1.get.collection.draft);
    \u0275\u0275property("checked", ctx_r1.get.collection.draft);
    \u0275\u0275control();
    \u0275\u0275advance(2);
    \u0275\u0275textInterpolate1(" ", ctx_r1.l.t["PUBLIE_STATUT"], " : ");
    \u0275\u0275advance();
    \u0275\u0275conditional(ctx_r1.get.collection.draft ? 17 : -1);
    \u0275\u0275advance();
    \u0275\u0275conditional(!ctx_r1.get.collection.draft ? 18 : -1);
    \u0275\u0275advance(2);
    \u0275\u0275textInterpolate(ctx_r1.l.t["TITRE"]);
    \u0275\u0275advance();
    \u0275\u0275twoWayProperty("ngModel", ctx_r1.get.collection.titre);
    \u0275\u0275control();
    \u0275\u0275advance(2);
    \u0275\u0275textInterpolate(ctx_r1.l.t["ALIAS"]);
    \u0275\u0275advance();
    \u0275\u0275twoWayProperty("ngModel", ctx_r1.get.collection.alias);
    \u0275\u0275control();
    \u0275\u0275advance(2);
    \u0275\u0275textInterpolate(ctx_r1.l.t["DESCR"]);
    \u0275\u0275advance();
    \u0275\u0275twoWayProperty("ngModel", ctx_r1.get.collection.description);
    \u0275\u0275control();
    \u0275\u0275advance(3);
    \u0275\u0275textInterpolate(ctx_r1.l.t["TYPE"]);
    \u0275\u0275advance();
    \u0275\u0275twoWayProperty("ngModel", ctx_r1.get.collection.type);
    \u0275\u0275control();
    \u0275\u0275advance(2);
    \u0275\u0275textInterpolate(ctx_r1.l.t["IMAGES"]);
    \u0275\u0275advance(2);
    \u0275\u0275textInterpolate(ctx_r1.l.t["MULTI"]);
    \u0275\u0275advance(2);
    \u0275\u0275textInterpolate(ctx_r1.l.t["CREATEUR"]);
    \u0275\u0275advance();
    \u0275\u0275twoWayProperty("ngModel", ctx_r1.get.collection.createur);
    \u0275\u0275control();
    \u0275\u0275advance(2);
    \u0275\u0275textInterpolate(ctx_r1.l.t["FONDS"]);
    \u0275\u0275advance();
    \u0275\u0275twoWayProperty("ngModel", ctx_r1.get.collection.fonds);
    \u0275\u0275control();
    \u0275\u0275advance(2);
    \u0275\u0275textInterpolate(ctx_r1.l.t["LANGUE"]);
    \u0275\u0275advance();
    \u0275\u0275twoWayProperty("ngModel", ctx_r1.get.collection.langue);
    \u0275\u0275control();
    \u0275\u0275advance(3);
    \u0275\u0275textInterpolate(ctx_r1.l.t["SERIES"]);
    \u0275\u0275advance(4);
    \u0275\u0275repeater(ctx_r1.get.collection.series);
    \u0275\u0275advance(5);
    \u0275\u0275textInterpolate(ctx_r1.l.t["ANNULE"]);
    \u0275\u0275advance();
    \u0275\u0275property("disabled", f_r5.invalid || ctx_r1.tokenServ.statut < 2);
    \u0275\u0275advance();
    \u0275\u0275textInterpolate(ctx_r1.l.t["COLLECTION_SAVE"]);
    \u0275\u0275advance();
    \u0275\u0275conditional(ctx_r1.get.collection.notices && ctx_r1.idCollection ? 59 : -1);
  }
}
var CollectionComponent = class _CollectionComponent {
  constructor() {
    this.fermer = new EventEmitter();
    this.get = inject(CloudGetApiService);
    this.tokenServ = inject(TokenService);
    this.l = inject(NotificationService);
    this.affiche = false;
    this.maj = false;
    this.cree = false;
  }
  /**
   * Clic sur une collection
   */
  collectionOnClick() {
    this.affiche = true;
  }
  /**
   * Afficher le formulaire de mise à jour
   */
  afficheMaj() {
    this.maj = !this.maj;
  }
  /**
   * Méthode utilisée pour la mise à jour ou l'écriture d'une nouvelle collection
   */
  ecrire() {
    console.log(this.get.collection);
    if (this.get.collection) {
      if (this.get.collection.id) {
        this.get.set.updateCollection(this.get.collection).subscribe({
          next: (resp) => {
            console.log("Next", resp);
          },
          error: (e) => console.error(e),
          complete: () => console.info("complete")
        });
      } else {
      }
    }
  }
  /**
   * Mapper des données reçues pour faire une collection
   */
  // mapSet(set:any) {
  // 	let tmp: any = <CollectionCloudI>{};
  // 	// Peupler les données dans la nouvelle collection
  // 	for (let o in set) {
  // 		if (tmp.hasOwnProperty(o) && o != '_id') {
  // 			tmp[o] = set[o];
  // 		};
  // 	};
  // 	console.log(tmp);
  // 	tmp.series = new Set();
  // 	// Récupérer les séries dans le SET
  // 	set.documents.forEach((s:any) => {
  // 		// console.log(s);
  //   if(s.nemateria.serie){
  //     const se = s.nemateria.serie;
  //     tmp.series.add(se);
  //   }
  // 		// if (s.nemateria.serie && !tmp.series.includes(s.nemateria.serie.serie)) tmp.series.push(s.nemateria.serie.serie);
  // 	});
  // 	// Générer la collection
  // 	return tmp;
  // }
  supprimeNotice(id) {
  }
  static {
    this.\u0275fac = function CollectionComponent_Factory(__ngFactoryType__) {
      return new (__ngFactoryType__ || _CollectionComponent)();
    };
  }
  static {
    this.\u0275cmp = /* @__PURE__ */ \u0275\u0275defineComponent({ type: _CollectionComponent, selectors: [["app-collection"]], inputs: { collection: "collection", idCollection: "idCollection" }, outputs: { fermer: "fermer" }, standalone: false, decls: 2, vars: 1, consts: [["f", "ngForm"], [1, "unique"], [3, "click"], [3, "innerHTML"], ["type", "checkbox", "name", "draft", 3, "ngModelChange", "ngModel", "checked"], ["for", "titre"], ["name", "titre", "required", "", 3, "ngModelChange", "ngModel"], ["for", "alias"], ["name", "alias", "required", "", "pattern", "[a-z0-9-]+", 3, "ngModelChange", "ngModel"], ["for", "description"], ["mat-input", "", "name", "description", "required", "", 3, "ngModelChange", "ngModel"], ["for", "mediatype"], ["name", "mediatype", "required", "", 3, "ngModelChange", "ngModel"], ["value", "images"], ["value", "multimedia"], ["for", "createur"], ["name", "createur", "required", "", 3, "ngModelChange", "ngModel"], ["for", "fonds"], ["name", "fonds", 3, "ngModelChange", "ngModel"], ["for", "lang"], ["name", "lang", 3, "ngModelChange", "ngModel"], [1, "invalid", 3, "click"], [1, "valid", 3, "click", "disabled"], [3, "matTooltip"]], template: function CollectionComponent_Template(rf, ctx) {
      if (rf & 1) {
        \u0275\u0275elementStart(0, "section", 1);
        \u0275\u0275conditionalCreate(1, CollectionComponent_Conditional_1_Template, 60, 29);
        \u0275\u0275elementEnd();
      }
      if (rf & 2) {
        \u0275\u0275advance();
        \u0275\u0275conditional(ctx.get.collection ? 1 : -1);
      }
    }, dependencies: [MatIcon, MatTooltip, \u0275NgNoValidate, NgSelectOption, \u0275NgSelectMultipleOption, DefaultValueAccessor, CheckboxControlValueAccessor, SelectControlValueAccessor, NgControlStatus, NgControlStatusGroup, RequiredValidator, PatternValidator, NgModel, NgForm], encapsulation: 2, changeDetection: 1 });
  }
};
(() => {
  (typeof ngDevMode === "undefined" || ngDevMode) && setClassMetadata(CollectionComponent, [{
    type: Component,
    args: [{ selector: "app-collection", changeDetection: ChangeDetectionStrategy.Eager, standalone: false, template: `<section class="unique">
  @if(get.collection){
  <header>
    <h3>{{ l.t['COLLECTION_EDIT_TITRE']}}
      <mat-icon (click)="fermer.emit(false)">close</mat-icon>
    </h3>
    <h2>{{ get.collection.titre }}</h2>
    <p [innerHTML]="l.t['COLLECTION_ALERTE']"></p>
  </header>

  <form>
    <section>
      <form #f="ngForm">
        <article>
          <div>
            <input type="checkbox" name="draft" [(ngModel)]="get.collection.draft"
              [checked]="get.collection.draft"><label> {{ l.t['PUBLIE_STATUT'] }}
              : @if (get.collection.draft) {
              <span>{{ l.t['DEPUBLIE'] }}</span>
              }@if (!get.collection.draft) {
              <span>{{ l.t['PUBLIE'] }}</span>
              }
            </label>
          </div>

          <label for="titre">{{ l.t['TITRE'] }}</label>
          <input name="titre" [(ngModel)]="get.collection.titre" required>

          <label for="alias">{{ l.t['ALIAS'] }}</label>
          <input name="alias" [(ngModel)]="get.collection.alias" required pattern="[a-z0-9-]+">


          <label for="description">{{ l.t['DESCR'] }}</label>
          <textarea mat-input name="description" [(ngModel)]="get.collection.description" required>
        </textarea>

          <label for="mediatype">{{ l.t['TYPE'] }}</label>
          <select name="mediatype" [(ngModel)]="get.collection.type" required>
            <option value="images">{{ l.t['IMAGES'] }}</option>
            <option value="multimedia">{{ l.t['MULTI'] }}</option>
          </select>

          <label for="createur">{{ l.t['CREATEUR'] }}</label>
          <input name="createur" [(ngModel)]="get.collection.createur" required>

          <label for="fonds">{{ l.t['FONDS'] }}</label>
          <input name="fonds" [(ngModel)]="get.collection.fonds">

          <label for="lang">{{ l.t['LANGUE'] }}</label>
          <input name="lang" [(ngModel)]="get.collection.langue">

        </article>
      </form>
      <article>
        <h3>{{ l.t['SERIES'] }}</h3>
        <mat-icon>add</mat-icon>
        <ul>
          @for (s of get.collection.series; track s) {
          <li>
            {{ s }}
          </li>
          }
        </ul>
        <hr>
        <p>
          <button class="invalid" (click)="fermer.emit(false)">{{ l.t['ANNULE'] }}</button>
          <button class="valid" (click)="ecrire()" [disabled]="f.invalid || tokenServ.statut < 2">{{
            l.t['COLLECTION_SAVE'] }}</button>
        </p>
      </article>
    </section>
    @if (get.collection.notices && idCollection) {
    <section>
      <h3>{{ l.t['NOTICES'] }}</h3>
      <!-- <button (click)="genereNotices()">Ins\xE9rer ces documents comme notices de la collection</button> -->
      <ul>
        @for (n of get.collection.notices; track n) {
        <li>
          {{ n.dc.title }}
          <mat-icon [matTooltip]="l.t['NOTICE_DEL']">delete</mat-icon>
        </li>
        }
      </ul>
    </section>
    }
    <!-- <section *ngIf="!cree">
    <h3>Notices</h3>
    <ul>
      <li *ngFor="let n of get.notices">
        {{ n.dc.title }}
        <mat-icon matTooltip="Enlever cette notice">delete</mat-icon>
      </li>
    </ul>
  </section> -->
  </form>
  }
</section>` }]
  }], null, { collection: [{
    type: Input
  }], idCollection: [{
    type: Input
  }], fermer: [{
    type: Output
  }] });
})();
(() => {
  (typeof ngDevMode === "undefined" || ngDevMode) && \u0275setClassDebugInfo(CollectionComponent, { className: "CollectionComponent", filePath: "src/app/intranet/collection/collection.component.ts", lineNumber: 14 });
})();

// src/app/intranet/notices/notices.component.ts
function NoticesComponent_Conditional_27_For_1_Conditional_2_Template(rf, ctx) {
  if (rf & 1) {
    \u0275\u0275elementStart(0, "video", 24);
    \u0275\u0275element(1, "source", 30);
    \u0275\u0275elementEnd();
  }
  if (rf & 2) {
    const n_r2 = \u0275\u0275nextContext().$implicit;
    \u0275\u0275property("poster", n_r2["dublincore"]["coverage"]);
    \u0275\u0275advance();
    \u0275\u0275property("src", n_r2["media"].url)("type", n_r2["dublincore"]["format"]);
  }
}
function NoticesComponent_Conditional_27_For_1_Conditional_3_Template(rf, ctx) {
  if (rf & 1) {
    \u0275\u0275elementStart(0, "audio");
    \u0275\u0275element(1, "source", 30);
    \u0275\u0275elementEnd();
  }
  if (rf & 2) {
    const n_r2 = \u0275\u0275nextContext().$implicit;
    \u0275\u0275advance();
    \u0275\u0275property("src", n_r2["media"].url)("type", n_r2["dublincore"]["format"]);
  }
}
function NoticesComponent_Conditional_27_For_1_Conditional_20_Template(rf, ctx) {
  if (rf & 1) {
    \u0275\u0275elementStart(0, "mat-icon");
    \u0275\u0275text(1, "check_circle");
    \u0275\u0275elementEnd();
  }
}
function NoticesComponent_Conditional_27_For_1_Conditional_21_Template(rf, ctx) {
  if (rf & 1) {
    \u0275\u0275elementStart(0, "mat-icon");
    \u0275\u0275text(1, "check_circle_outline");
    \u0275\u0275elementEnd();
  }
}
function NoticesComponent_Conditional_27_For_1_Template(rf, ctx) {
  if (rf & 1) {
    const _r1 = \u0275\u0275getCurrentView();
    \u0275\u0275elementStart(0, "li", 23)(1, "div");
    \u0275\u0275conditionalCreate(2, NoticesComponent_Conditional_27_For_1_Conditional_2_Template, 2, 3, "video", 24);
    \u0275\u0275conditionalCreate(3, NoticesComponent_Conditional_27_For_1_Conditional_3_Template, 2, 2, "audio");
    \u0275\u0275elementStart(4, "div", 25);
    \u0275\u0275listener("mouseenter", function NoticesComponent_Conditional_27_For_1_Template_div_mouseenter_4_listener($event) {
      \u0275\u0275restoreView(_r1);
      const ctx_r2 = \u0275\u0275nextContext(2);
      return \u0275\u0275resetView(ctx_r2.utils.play($event));
    })("mouseleave", function NoticesComponent_Conditional_27_For_1_Template_div_mouseleave_4_listener($event) {
      \u0275\u0275restoreView(_r1);
      const ctx_r2 = \u0275\u0275nextContext(2);
      return \u0275\u0275resetView(ctx_r2.utils.pause($event));
    })("click", function NoticesComponent_Conditional_27_For_1_Template_div_click_4_listener() {
      \u0275\u0275restoreView(_r1);
      const ctx_r2 = \u0275\u0275nextContext(2);
      return \u0275\u0275resetView(ctx_r2.fake());
    });
    \u0275\u0275elementStart(5, "div")(6, "mat-icon", 26);
    \u0275\u0275listener("click", function NoticesComponent_Conditional_27_For_1_Template_mat_icon_click_6_listener() {
      const n_r2 = \u0275\u0275restoreView(_r1).$implicit;
      const ctx_r2 = \u0275\u0275nextContext(2);
      return \u0275\u0275resetView(ctx_r2.noticeOnAffiche(n_r2._id));
    });
    \u0275\u0275text(7, "visibility");
    \u0275\u0275elementEnd();
    \u0275\u0275elementStart(8, "mat-icon", 27);
    \u0275\u0275listener("click", function NoticesComponent_Conditional_27_For_1_Template_mat_icon_click_8_listener() {
      const n_r2 = \u0275\u0275restoreView(_r1).$implicit;
      const ctx_r2 = \u0275\u0275nextContext(2);
      return \u0275\u0275resetView(ctx_r2.noticeSelectionnee(n_r2._id));
    });
    \u0275\u0275text(9, "add_circle");
    \u0275\u0275elementEnd();
    \u0275\u0275elementStart(10, "mat-icon", 28);
    \u0275\u0275listener("click", function NoticesComponent_Conditional_27_For_1_Template_mat_icon_click_10_listener() {
      const n_r2 = \u0275\u0275restoreView(_r1).$implicit;
      const ctx_r2 = \u0275\u0275nextContext(2);
      return \u0275\u0275resetView(ctx_r2.noticeSelectionRemove(n_r2._id));
    });
    \u0275\u0275text(11, "remove_circle");
    \u0275\u0275elementEnd();
    \u0275\u0275elementStart(12, "mat-icon", 29);
    \u0275\u0275listener("click", function NoticesComponent_Conditional_27_For_1_Template_mat_icon_click_12_listener() {
      const n_r2 = \u0275\u0275restoreView(_r1).$implicit;
      const ctx_r2 = \u0275\u0275nextContext(2);
      return \u0275\u0275resetView(ctx_r2.noticeOnInfo(n_r2._id));
    });
    \u0275\u0275text(13, "info");
    \u0275\u0275elementEnd()()()();
    \u0275\u0275elementStart(14, "div")(15, "h3");
    \u0275\u0275text(16);
    \u0275\u0275elementEnd();
    \u0275\u0275elementStart(17, "p");
    \u0275\u0275text(18);
    \u0275\u0275elementEnd();
    \u0275\u0275elementStart(19, "div");
    \u0275\u0275conditionalCreate(20, NoticesComponent_Conditional_27_For_1_Conditional_20_Template, 2, 0, "mat-icon");
    \u0275\u0275conditionalCreate(21, NoticesComponent_Conditional_27_For_1_Conditional_21_Template, 2, 0, "mat-icon");
    \u0275\u0275elementEnd()()();
  }
  if (rf & 2) {
    const n_r2 = ctx.$implicit;
    const ctx_r2 = \u0275\u0275nextContext(2);
    \u0275\u0275advance();
    \u0275\u0275styleProp("background-image", ctx_r2.utils.setNoticeBg(ctx_r2.get.config.stockage, n_r2));
    \u0275\u0275classProp("choix", n_r2.selected);
    \u0275\u0275advance();
    \u0275\u0275conditional(n_r2["dublincore"]["format"] && n_r2["dublincore"]["format"].indexOf("video") != -1 ? 2 : -1);
    \u0275\u0275advance();
    \u0275\u0275conditional(n_r2["dublincore"]["format"] && n_r2["dublincore"]["format"].indexOf("audio") != -1 ? 3 : -1);
    \u0275\u0275advance(13);
    \u0275\u0275textInterpolate(n_r2["dublincore"].title);
    \u0275\u0275advance(2);
    \u0275\u0275textInterpolate(n_r2["dublincore"].description);
    \u0275\u0275advance(2);
    \u0275\u0275conditional(n_r2.selected ? 20 : -1);
    \u0275\u0275advance();
    \u0275\u0275conditional(!n_r2.selected ? 21 : -1);
  }
}
function NoticesComponent_Conditional_27_Template(rf, ctx) {
  if (rf & 1) {
    \u0275\u0275repeaterCreate(0, NoticesComponent_Conditional_27_For_1_Template, 22, 10, "li", 23, \u0275\u0275repeaterTrackByIdentity);
    \u0275\u0275pipe(2, "filtreNotices");
  }
  if (rf & 2) {
    const ctx_r2 = \u0275\u0275nextContext();
    \u0275\u0275repeater(\u0275\u0275pipeBind2(2, 0, ctx_r2.get.collection.notices, ctx_r2.filtre));
  }
}
function NoticesComponent_Conditional_39_Template(rf, ctx) {
  if (rf & 1) {
    const _r4 = \u0275\u0275getCurrentView();
    \u0275\u0275elementStart(0, "mat-icon", 31);
    \u0275\u0275listener("click", function NoticesComponent_Conditional_39_Template_mat_icon_click_0_listener() {
      \u0275\u0275restoreView(_r4);
      const ctx_r2 = \u0275\u0275nextContext();
      return \u0275\u0275resetView(ctx_r2.noticesSuppr());
    });
    \u0275\u0275text(1, "delete_forever");
    \u0275\u0275elementEnd();
  }
}
function NoticesComponent_For_44_Template(rf, ctx) {
  if (rf & 1) {
    const _r5 = \u0275\u0275getCurrentView();
    \u0275\u0275elementStart(0, "li")(1, "mat-chip-listbox")(2, "mat-chip", 32);
    \u0275\u0275listener("removed", function NoticesComponent_For_44_Template_mat_chip_removed_2_listener() {
      const n_r6 = \u0275\u0275restoreView(_r5).$implicit;
      const ctx_r2 = \u0275\u0275nextContext();
      return \u0275\u0275resetView(ctx_r2.noticeSelectionRemove(n_r6.idnotice));
    });
    \u0275\u0275text(3);
    \u0275\u0275elementStart(4, "mat-icon", 33);
    \u0275\u0275text(5, "cancel");
    \u0275\u0275elementEnd()()()();
  }
  if (rf & 2) {
    const n_r6 = ctx.$implicit;
    \u0275\u0275advance(3);
    \u0275\u0275textInterpolate1(" ", n_r6["dc"].title, " ");
  }
}
function NoticesComponent_Conditional_48_Template(rf, ctx) {
  if (rf & 1) {
    \u0275\u0275elementStart(0, "article")(1, "h3");
    \u0275\u0275text(2);
    \u0275\u0275elementEnd();
    \u0275\u0275elementStart(3, "ul")(4, "li");
    \u0275\u0275text(5);
    \u0275\u0275elementEnd();
    \u0275\u0275elementStart(6, "li");
    \u0275\u0275text(7);
    \u0275\u0275elementEnd();
    \u0275\u0275elementStart(8, "li");
    \u0275\u0275text(9);
    \u0275\u0275elementEnd()()();
  }
  if (rf & 2) {
    const ctx_r2 = \u0275\u0275nextContext();
    \u0275\u0275advance(2);
    \u0275\u0275textInterpolate(ctx_r2.noticeChoisie["dc"].title);
    \u0275\u0275advance(3);
    \u0275\u0275textInterpolate(ctx_r2.noticeChoisie["dc"].description);
    \u0275\u0275advance(2);
    \u0275\u0275textInterpolate(ctx_r2.noticeChoisie["media"].file);
    \u0275\u0275advance(2);
    \u0275\u0275textInterpolate(ctx_r2.noticeChoisie["media"].url);
  }
}
function NoticesComponent_Conditional_49_Template(rf, ctx) {
  if (rf & 1) {
    const _r7 = \u0275\u0275getCurrentView();
    \u0275\u0275elementStart(0, "app-notice", 34);
    \u0275\u0275listener("fermer", function NoticesComponent_Conditional_49_Template_app_notice_fermer_0_listener() {
      \u0275\u0275restoreView(_r7);
      const ctx_r2 = \u0275\u0275nextContext();
      return \u0275\u0275resetView(ctx_r2.masque(false));
    });
    \u0275\u0275elementEnd();
  }
  if (rf & 2) {
    const ctx_r2 = \u0275\u0275nextContext();
    \u0275\u0275property("idNotice", ctx_r2.idNotice);
  }
}
function NoticesComponent_Conditional_50_Template(rf, ctx) {
  if (rf & 1) {
    const _r8 = \u0275\u0275getCurrentView();
    \u0275\u0275elementStart(0, "app-collection", 35);
    \u0275\u0275listener("fermer", function NoticesComponent_Conditional_50_Template_app_collection_fermer_0_listener() {
      \u0275\u0275restoreView(_r8);
      const ctx_r2 = \u0275\u0275nextContext();
      return \u0275\u0275resetView(ctx_r2.masque(false));
    });
    \u0275\u0275elementEnd();
  }
  if (rf & 2) {
    const ctx_r2 = \u0275\u0275nextContext();
    \u0275\u0275property("idCollection", ctx_r2.idCollection);
  }
}
var NoticesComponent = class _NoticesComponent {
  constructor(get, utils, noticesPipe, tokenServ) {
    this.get = get;
    this.utils = utils;
    this.noticesPipe = noticesPipe;
    this.tokenServ = tokenServ;
    this.noticeListe = [];
    this.noticeSelection = [];
    this.noticeAffiche = false;
    this.afficheDetailNotice = false;
    this.afficheDetailCollec = false;
  }
  ngOnInit() {
    this.idNotice = -1;
    this.filtre = new FiltreNotices();
  }
  /**
   * Afficher le composant avec le détail des infos sur la notice
   *
  */
  noticeOnAffiche(idNotice) {
    this.idNotice = idNotice;
    this.afficheDetailNotice = !this.afficheDetailNotice;
  }
  /**
   * Choisir une notice et la mettre dans la liste
   *
  */
  noticeSelectionnee(idNotice) {
    this.idNotice = idNotice;
    if (!this.noticeSelection.find((n) => n.idnotice == idNotice)) {
    } else {
      this.noticeSelectionRemove(idNotice);
    }
  }
  /**x
   * Afficher les infos d'une notice
   * @param idNotice id de la notice dnt on veut les infos
  */
  noticeOnInfo(idNotice) {
  }
  // Initialiser les sélections
  noticeSelectionDump() {
    this.noticeAffiche = false;
    this.noticeSelection = [];
  }
  /**
   * Enlever une notice de la sélection
   * @param idNotice id de la notice à supprimer
   */
  noticeSelectionRemove(idNotice) {
    for (let index = 0; index < this.noticeSelection.length; index++) {
      let element = this.noticeSelection[index];
      element.selected = false;
      if (element.idnotice == idNotice) {
        this.noticeSelection.splice(index, 1);
      }
    }
  }
  /**
   * Ajouter toutes les notices à la sélection pour constituer une collection en fonction des tris
   */
  noticesToutesChoisies() {
  }
  /**
   * Ne sélectionner aucune notice
   */
  noticesAucuneChoisie() {
    this.noticeSelection = [];
  }
  /**
   * Masque la notice lorsqu'on clique sur le bouton pour la fermer
   * @param bool Booléen pour fermer la fenêtre (false)
   */
  masque(bool) {
    this.afficheDetailNotice = bool;
    this.afficheDetailCollec = bool;
    this.idNotice = -1;
    this.idCollection = -1;
  }
  /**
   * Créer ou visualiser une collection
   * @param id ID de la collection à afficher. -1 veut dire qu'on en crée une nouvelle
   */
  collectionOnAffiche(id = -1) {
    this.idCollection = id;
    this.afficheDetailCollec = true;
  }
  fake() {
  }
  /**
   * Supprimer les notices sélectionnées
   */
  noticesSuppr() {
  }
  static {
    this.\u0275fac = function NoticesComponent_Factory(__ngFactoryType__) {
      return new (__ngFactoryType__ || _NoticesComponent)(\u0275\u0275directiveInject(CloudGetApiService), \u0275\u0275directiveInject(UtilsService), \u0275\u0275directiveInject(FiltreNoticesPipe), \u0275\u0275directiveInject(TokenService));
    };
  }
  static {
    this.\u0275cmp = /* @__PURE__ */ \u0275\u0275defineComponent({ type: _NoticesComponent, selectors: [["app-notices"]], standalone: false, decls: 51, vars: 9, consts: [[1, "screen", "double"], [1, "filtre"], ["for", "libre"], ["name", "libre", "placeholder", "Filtre libre", 3, "ngModelChange", "ngModel"], ["for", "dateDebut"], ["name", "dateDebut", "type", "date", "placeholder", "A partir de...", 3, "ngModelChange", "ngModel"], ["for", "dateFin"], ["name", "dateFin", "type", "date", "placeholder", "... jusqu'\xE0", 3, "ngModelChange", "ngModel"], ["for", "type"], ["name", "type", "placeholder", "Type de fichiers", 3, "ngModelChange", "ngModel"], ["value", "image"], ["value", "video"], ["value", "audio"], ["value", "application"], [1, "notice-liste"], [1, "right-panel"], [1, "demi"], ["matTooltip", "S\xE9lectionner toutes les notices", 3, "click"], ["matTooltip", "D\xE9selectionner toutes les notices", 3, "click"], ["matTooltip", "Cr\xE9er une collection \xE0 partir de la s\xE9lection", 3, "click"], ["matTooltip", "Supprimer les notices s\xE9lectionn\xE9es"], [1, "unique", 3, "idNotice"], [1, "unique", 3, "idCollection"], [1, "notice"], [3, "poster"], [3, "mouseenter", "mouseleave", "click"], ["matTooltip", "Voir la fiche de la notice", 3, "click"], ["matTooltip", "Ajouter cette notice \xE0 la liste s\xE9lectionn\xE9e", 3, "click"], ["matTooltip", "Supprimer la notice", 3, "click"], ["matTooltip", "Informations rapides sur la notice", 3, "click"], [3, "src", "type"], ["matTooltip", "Supprimer les notices s\xE9lectionn\xE9es", 3, "click"], [3, "removed"], ["matChipRemove", ""], [1, "unique", 3, "fermer", "idNotice"], [1, "unique", 3, "fermer", "idCollection"]], template: function NoticesComponent_Template(rf, ctx) {
      if (rf & 1) {
        \u0275\u0275elementStart(0, "section", 0)(1, "section")(2, "header", 1)(3, "h2");
        \u0275\u0275text(4, "Filtrer les notices");
        \u0275\u0275elementEnd();
        \u0275\u0275elementStart(5, "form")(6, "label", 2);
        \u0275\u0275text(7, "Filtre libre ");
        \u0275\u0275elementStart(8, "input", 3);
        \u0275\u0275twoWayListener("ngModelChange", function NoticesComponent_Template_input_ngModelChange_8_listener($event) {
          \u0275\u0275twoWayBindingSet(ctx.filtre.libre, $event) || (ctx.filtre.libre = $event);
          return $event;
        });
        \u0275\u0275elementEnd();
        \u0275\u0275controlCreate();
        \u0275\u0275elementEnd();
        \u0275\u0275elementStart(9, "label", 4);
        \u0275\u0275text(10, "Date de cr\xE9ation (d\xE9but) ");
        \u0275\u0275elementStart(11, "input", 5);
        \u0275\u0275twoWayListener("ngModelChange", function NoticesComponent_Template_input_ngModelChange_11_listener($event) {
          \u0275\u0275twoWayBindingSet(ctx.filtre.dateDebut, $event) || (ctx.filtre.dateDebut = $event);
          return $event;
        });
        \u0275\u0275elementEnd();
        \u0275\u0275controlCreate();
        \u0275\u0275elementEnd();
        \u0275\u0275elementStart(12, "label", 6);
        \u0275\u0275text(13, "Date de cr\xE9ation (fin) ");
        \u0275\u0275elementStart(14, "input", 7);
        \u0275\u0275twoWayListener("ngModelChange", function NoticesComponent_Template_input_ngModelChange_14_listener($event) {
          \u0275\u0275twoWayBindingSet(ctx.filtre.dateFin, $event) || (ctx.filtre.dateFin = $event);
          return $event;
        });
        \u0275\u0275elementEnd();
        \u0275\u0275controlCreate();
        \u0275\u0275elementEnd();
        \u0275\u0275elementStart(15, "label", 8);
        \u0275\u0275text(16, "Types de fichiers ");
        \u0275\u0275elementStart(17, "select", 9);
        \u0275\u0275twoWayListener("ngModelChange", function NoticesComponent_Template_select_ngModelChange_17_listener($event) {
          \u0275\u0275twoWayBindingSet(ctx.filtre.type, $event) || (ctx.filtre.type = $event);
          return $event;
        });
        \u0275\u0275elementStart(18, "option", 10);
        \u0275\u0275text(19, "Images");
        \u0275\u0275elementEnd();
        \u0275\u0275elementStart(20, "option", 11);
        \u0275\u0275text(21, "Vid\xE9os");
        \u0275\u0275elementEnd();
        \u0275\u0275elementStart(22, "option", 12);
        \u0275\u0275text(23, "Audio");
        \u0275\u0275elementEnd();
        \u0275\u0275elementStart(24, "option", 13);
        \u0275\u0275text(25, "Textes");
        \u0275\u0275elementEnd()();
        \u0275\u0275controlCreate();
        \u0275\u0275elementEnd()()();
        \u0275\u0275elementStart(26, "ul", 14);
        \u0275\u0275conditionalCreate(27, NoticesComponent_Conditional_27_Template, 3, 3);
        \u0275\u0275elementEnd()();
        \u0275\u0275elementStart(28, "aside", 15)(29, "section", 16)(30, "header")(31, "h4");
        \u0275\u0275text(32, "Actions group\xE9es : ");
        \u0275\u0275elementEnd();
        \u0275\u0275elementStart(33, "mat-icon", 17);
        \u0275\u0275listener("click", function NoticesComponent_Template_mat_icon_click_33_listener() {
          return ctx.noticesToutesChoisies();
        });
        \u0275\u0275text(34, "filter");
        \u0275\u0275elementEnd();
        \u0275\u0275elementStart(35, "mat-icon", 18);
        \u0275\u0275listener("click", function NoticesComponent_Template_mat_icon_click_35_listener() {
          return ctx.noticesAucuneChoisie();
        });
        \u0275\u0275text(36, "filter_none");
        \u0275\u0275elementEnd();
        \u0275\u0275elementStart(37, "mat-icon", 19);
        \u0275\u0275listener("click", function NoticesComponent_Template_mat_icon_click_37_listener() {
          return ctx.collectionOnAffiche();
        });
        \u0275\u0275text(38, "collections");
        \u0275\u0275elementEnd();
        \u0275\u0275conditionalCreate(39, NoticesComponent_Conditional_39_Template, 2, 0, "mat-icon", 20);
        \u0275\u0275elementEnd();
        \u0275\u0275elementStart(40, "h2");
        \u0275\u0275text(41, "Liste des notices s\xE9lectionn\xE9es");
        \u0275\u0275elementEnd();
        \u0275\u0275elementStart(42, "ul");
        \u0275\u0275repeaterCreate(43, NoticesComponent_For_44_Template, 6, 1, "li", null, \u0275\u0275repeaterTrackByIdentity);
        \u0275\u0275elementEnd()();
        \u0275\u0275elementStart(45, "section", 16)(46, "h2");
        \u0275\u0275text(47, "M\xE9tadonn\xE9es d\u2019une notice s\xE9lectionn\xE9e");
        \u0275\u0275elementEnd();
        \u0275\u0275conditionalCreate(48, NoticesComponent_Conditional_48_Template, 10, 4, "article");
        \u0275\u0275elementEnd()()();
        \u0275\u0275conditionalCreate(49, NoticesComponent_Conditional_49_Template, 1, 1, "app-notice", 21);
        \u0275\u0275conditionalCreate(50, NoticesComponent_Conditional_50_Template, 1, 1, "app-collection", 22);
      }
      if (rf & 2) {
        \u0275\u0275advance(8);
        \u0275\u0275twoWayProperty("ngModel", ctx.filtre.libre);
        \u0275\u0275control();
        \u0275\u0275advance(3);
        \u0275\u0275twoWayProperty("ngModel", ctx.filtre.dateDebut);
        \u0275\u0275control();
        \u0275\u0275advance(3);
        \u0275\u0275twoWayProperty("ngModel", ctx.filtre.dateFin);
        \u0275\u0275control();
        \u0275\u0275advance(3);
        \u0275\u0275twoWayProperty("ngModel", ctx.filtre.type);
        \u0275\u0275control();
        \u0275\u0275advance(10);
        \u0275\u0275conditional(ctx.get.collection && ctx.get.collection.notices ? 27 : -1);
        \u0275\u0275advance(12);
        \u0275\u0275conditional(ctx.tokenServ.statut >= 2 ? 39 : -1);
        \u0275\u0275advance(4);
        \u0275\u0275repeater(ctx.noticeSelection);
        \u0275\u0275advance(5);
        \u0275\u0275conditional(ctx.noticeAffiche ? 48 : -1);
        \u0275\u0275advance();
        \u0275\u0275conditional(ctx.afficheDetailNotice ? 49 : -1);
        \u0275\u0275advance();
        \u0275\u0275conditional(ctx.afficheDetailCollec ? 50 : -1);
      }
    }, dependencies: [MatChip, MatChipListbox, MatChipRemove, MatIcon, MatTooltip, \u0275NgNoValidate, NgSelectOption, \u0275NgSelectMultipleOption, DefaultValueAccessor, SelectControlValueAccessor, NgControlStatus, NgControlStatusGroup, NgModel, NgForm, NoticeComponent, CollectionComponent, FiltreNoticesPipe], styles: ["\nsection[_ngcontent-%COMP%]    > section[_ngcontent-%COMP%]    > ul[_ngcontent-%COMP%] {\n  padding: 0;\n  margin: 0;\n}\naside[_ngcontent-%COMP%]   ul[_ngcontent-%COMP%]   li[_ngcontent-%COMP%] {\n  list-style: none;\n  display: inline-block;\n  margin: 5px;\n}\naside[_ngcontent-%COMP%]    > section[_ngcontent-%COMP%]:nth-child(1) {\n  background-color: #a3c6c2;\n}\naside[_ngcontent-%COMP%]    > section[_ngcontent-%COMP%]:nth-child(2) {\n  background-color: #13c7af;\n}\n/*# sourceMappingURL=notices.component.css.map */"], changeDetection: 1 });
  }
};
(() => {
  (typeof ngDevMode === "undefined" || ngDevMode) && setClassMetadata(NoticesComponent, [{
    type: Component,
    args: [{ selector: "app-notices", changeDetection: ChangeDetectionStrategy.Eager, standalone: false, template: `<section class="screen double">

  <!-- AFFICHER LA LSITE DES NOTICES SELECTIONNEES -->
  <section>
    <header class="filtre">
      <h2>Filtrer les notices</h2>
      <form>
        <label for="libre">Filtre libre
          <input name="libre" placeholder="Filtre libre" [(ngModel)]="filtre.libre"></label>

        <label for="dateDebut">Date de cr\xE9ation (d\xE9but)
          <input name="dateDebut" type="date" placeholder="A partir de..." [(ngModel)]="filtre.dateDebut"></label>

        <label for="dateFin">Date de cr\xE9ation (fin)
          <input name="dateFin" type="date" placeholder="... jusqu'\xE0" [(ngModel)]="filtre.dateFin"></label>

        <label for="type">Types de fichiers
          <select name="type" [(ngModel)]="filtre.type" placeholder="Type de fichiers">
            <option value="image">Images</option>
            <option value="video">Vid\xE9os</option>
            <option value="audio">Audio</option>
            <option value="application">Textes</option>
          </select></label>
      </form>
    </header>
    <ul class="notice-liste">
      @if(get.collection && get.collection.notices){
      @for (n of (get.collection.notices | filtreNotices:filtre); track n) {
      <li class="notice">
        <!-- <a (click)="noticeSelectionnee(notice._id)" matTooltip="Ajouter cette notice \xE0 la liste s\xE9lectionn\xE9e"></a> -->
        <div [style.backgroundImage]="utils.setNoticeBg(get.config.stockage, n)" [class.choix]="n.selected">
          @if (n['dublincore']['format'] && n['dublincore']['format'].indexOf('video')!=-1) {
          <video [poster]="n['dublincore']['coverage']">
            <source [src]="n['media'].url" [type]="n['dublincore']['format']">
          </video>
          }
          @if (n['dublincore']['format'] && n['dublincore']['format'].indexOf('audio')!=-1) {
          <audio>
            <source [src]="n['media'].url" [type]="n['dublincore']['format']">
          </audio>
          }
          <div (mouseenter)="utils.play($event)" (mouseleave)="utils.pause($event)" (click)="fake()">
            <div>
              <mat-icon (click)="noticeOnAffiche(n._id)" matTooltip="Voir la fiche de la notice">visibility</mat-icon>
              <mat-icon (click)="noticeSelectionnee(n._id)"
                matTooltip="Ajouter cette notice \xE0 la liste s\xE9lectionn\xE9e">add_circle</mat-icon>
              <mat-icon matTooltip="Supprimer la notice" (click)="noticeSelectionRemove(n._id)">remove_circle</mat-icon>
              <mat-icon (click)="noticeOnInfo(n._id)" matTooltip="Informations rapides sur la notice">info</mat-icon>
            </div>
          </div>
          <!-- <div (click)="noticeSelectionnee(n._id)"></div> -->
        </div>
        <div>
          <h3>{{ n['dublincore'].title }}</h3>
          <p>{{ n['dublincore'].description }}</p>
          <div>
            @if (n.selected) {
            <mat-icon>check_circle</mat-icon>
            }
            @if (!n.selected) {
            <mat-icon>check_circle_outline</mat-icon>
            }
          </div>
        </div>
      </li>
      }
      }
    </ul>
  </section>
  <!-- OPTIONS LIEES AUX NOTICES : CREER UNE LISTE, AFFICHER LES METADONNEES D'UNE NOTICE -->
  <aside class="right-panel">
    <section class="demi">
      <header>
        <h4>Actions group\xE9es : </h4>
        <mat-icon matTooltip="S\xE9lectionner toutes les notices" (click)="noticesToutesChoisies()">filter</mat-icon>
        <mat-icon matTooltip="D\xE9selectionner toutes les notices" (click)="noticesAucuneChoisie()">filter_none</mat-icon>
        <mat-icon matTooltip="Cr\xE9er une collection \xE0 partir de la s\xE9lection"
          (click)="collectionOnAffiche()">collections</mat-icon>
        @if (tokenServ.statut >= 2) {
        <mat-icon matTooltip="Supprimer les notices s\xE9lectionn\xE9es" (click)="noticesSuppr()">delete_forever</mat-icon>
        }
      </header>

      <h2>Liste des notices s\xE9lectionn\xE9es</h2>
      <ul>
        @for (n of this.noticeSelection; track n) {
        <li>
          <mat-chip-listbox>
            <mat-chip (removed)="noticeSelectionRemove(n.idnotice)">
              {{n['dc'].title}}
              <mat-icon matChipRemove>cancel</mat-icon>
            </mat-chip>
          </mat-chip-listbox>
        </li>
        }
      </ul>
    </section>
    <!-- AFFICHAGE RAPIDE DES META D'UNE NOTICE -->
    <section class="demi">
      <h2>M\xE9tadonn\xE9es d\u2019une notice s\xE9lectionn\xE9e</h2>
      @if (this.noticeAffiche) {
      <article>
        <h3>{{ noticeChoisie['dc'].title}}</h3>
        <ul>
          <li>{{ noticeChoisie['dc'].description }}</li>
          <li>{{ noticeChoisie['media'].file }}</li>
          <li>{{ noticeChoisie['media'].url }}</li>
        </ul>
      </article>
      }
    </section>
  </aside>
</section>
@if (afficheDetailNotice) {
<app-notice [idNotice]="idNotice" (fermer)="masque(false)" class="unique"></app-notice>
}
@if (afficheDetailCollec) {
<app-collection [idCollection]="idCollection" (fermer)="masque(false)" class="unique"></app-collection>
}`, styles: ["/* src/app/intranet/notices/notices.component.css */\nsection > section > ul {\n  padding: 0;\n  margin: 0;\n}\naside ul li {\n  list-style: none;\n  display: inline-block;\n  margin: 5px;\n}\naside > section:nth-child(1) {\n  background-color: #a3c6c2;\n}\naside > section:nth-child(2) {\n  background-color: #13c7af;\n}\n/*# sourceMappingURL=notices.component.css.map */\n"] }]
  }], () => [{ type: CloudGetApiService }, { type: UtilsService }, { type: FiltreNoticesPipe }, { type: TokenService }], null);
})();
(() => {
  (typeof ngDevMode === "undefined" || ngDevMode) && \u0275setClassDebugInfo(NoticesComponent, { className: "NoticesComponent", filePath: "src/app/intranet/notices/notices.component.ts", lineNumber: 18 });
})();

// src/app/intranet/collections/collections.component.ts
function CollectionsComponent_For_9_Template(rf, ctx) {
  if (rf & 1) {
    const _r1 = \u0275\u0275getCurrentView();
    \u0275\u0275elementStart(0, "li", 8);
    \u0275\u0275listener("click", function CollectionsComponent_For_9_Template_li_click_0_listener() {
      const collection_r2 = \u0275\u0275restoreView(_r1).$implicit;
      const ctx_r2 = \u0275\u0275nextContext();
      return \u0275\u0275resetView(ctx_r2.colClick(collection_r2.id));
    });
    \u0275\u0275text(1);
    \u0275\u0275elementEnd();
  }
  if (rf & 2) {
    const collection_r2 = ctx.$implicit;
    \u0275\u0275advance();
    \u0275\u0275textInterpolate2(" ", collection_r2.titre, " (", collection_r2.fonds, ") ");
  }
}
function CollectionsComponent_Conditional_12_Template(rf, ctx) {
  if (rf & 1) {
    const _r4 = \u0275\u0275getCurrentView();
    \u0275\u0275elementStart(0, "div")(1, "mat-icon", 9);
    \u0275\u0275listener("click", function CollectionsComponent_Conditional_12_Template_mat_icon_click_1_listener() {
      \u0275\u0275restoreView(_r4);
      const ctx_r2 = \u0275\u0275nextContext();
      return \u0275\u0275resetView(ctx_r2.delete = true);
    });
    \u0275\u0275text(2, "delete");
    \u0275\u0275elementEnd();
    \u0275\u0275elementStart(3, "mat-icon", 9);
    \u0275\u0275listener("click", function CollectionsComponent_Conditional_12_Template_mat_icon_click_3_listener() {
      \u0275\u0275restoreView(_r4);
      const ctx_r2 = \u0275\u0275nextContext();
      return \u0275\u0275resetView(ctx_r2.detailsCollec = true);
    });
    \u0275\u0275text(4, "edit");
    \u0275\u0275elementEnd()();
  }
  if (rf & 2) {
    const ctx_r2 = \u0275\u0275nextContext();
    \u0275\u0275advance();
    \u0275\u0275property("matTooltip", ctx_r2.l.t["SET_DEL"]);
    \u0275\u0275advance(2);
    \u0275\u0275property("matTooltip", ctx_r2.l.t["COLLECTION_EDIT"]);
  }
}
function CollectionsComponent_Conditional_15_Conditional_3_Template(rf, ctx) {
  if (rf & 1) {
    \u0275\u0275elementStart(0, "span");
    \u0275\u0275text(1);
    \u0275\u0275elementEnd();
  }
  if (rf & 2) {
    const ctx_r2 = \u0275\u0275nextContext(2);
    \u0275\u0275advance();
    \u0275\u0275textInterpolate(ctx_r2.l.t["PUBLIE"]);
  }
}
function CollectionsComponent_Conditional_15_Conditional_4_Template(rf, ctx) {
  if (rf & 1) {
    \u0275\u0275elementStart(0, "span");
    \u0275\u0275text(1);
    \u0275\u0275elementEnd();
  }
  if (rf & 2) {
    const ctx_r2 = \u0275\u0275nextContext(2);
    \u0275\u0275advance();
    \u0275\u0275textInterpolate(ctx_r2.l.t["DEPUBLIE"]);
  }
}
function CollectionsComponent_Conditional_15_For_8_Conditional_1_Template(rf, ctx) {
  if (rf & 1) {
    \u0275\u0275elementStart(0, "li")(1, "strong");
    \u0275\u0275text(2);
    \u0275\u0275elementEnd();
    \u0275\u0275text(3);
    \u0275\u0275elementEnd();
  }
  if (rf & 2) {
    const n_r5 = \u0275\u0275nextContext().$implicit;
    \u0275\u0275advance(2);
    \u0275\u0275textInterpolate(n_r5.key);
    \u0275\u0275advance();
    \u0275\u0275textInterpolate1(" : ", n_r5.value, " ");
  }
}
function CollectionsComponent_Conditional_15_For_8_Template(rf, ctx) {
  if (rf & 1) {
    \u0275\u0275elementStart(0, "div");
    \u0275\u0275conditionalCreate(1, CollectionsComponent_Conditional_15_For_8_Conditional_1_Template, 4, 2, "li");
    \u0275\u0275elementEnd();
  }
  if (rf & 2) {
    const n_r5 = ctx.$implicit;
    \u0275\u0275advance();
    \u0275\u0275conditional(n_r5.key != "notices" && n_r5.key != "series" && n_r5.key != "draft" ? 1 : -1);
  }
}
function CollectionsComponent_Conditional_15_Template(rf, ctx) {
  if (rf & 1) {
    \u0275\u0275elementStart(0, "article")(1, "h3");
    \u0275\u0275text(2);
    \u0275\u0275conditionalCreate(3, CollectionsComponent_Conditional_15_Conditional_3_Template, 2, 1, "span");
    \u0275\u0275conditionalCreate(4, CollectionsComponent_Conditional_15_Conditional_4_Template, 2, 1, "span");
    \u0275\u0275text(5, ")");
    \u0275\u0275elementEnd();
    \u0275\u0275elementStart(6, "ul");
    \u0275\u0275repeaterCreate(7, CollectionsComponent_Conditional_15_For_8_Template, 2, 1, "div", null, \u0275\u0275repeaterTrackByIdentity);
    \u0275\u0275pipe(9, "keyvalue");
    \u0275\u0275elementEnd()();
  }
  if (rf & 2) {
    const ctx_r2 = \u0275\u0275nextContext();
    \u0275\u0275advance(2);
    \u0275\u0275textInterpolate1("", ctx_r2.get.collection.titre, " (");
    \u0275\u0275advance();
    \u0275\u0275conditional(ctx_r2.get.collection.draft ? 3 : -1);
    \u0275\u0275advance();
    \u0275\u0275conditional(!ctx_r2.get.collection.draft ? 4 : -1);
    \u0275\u0275advance(3);
    \u0275\u0275repeater(\u0275\u0275pipeBind1(9, 3, ctx_r2.get.collection));
  }
}
function CollectionsComponent_Conditional_16_For_5_Template(rf, ctx) {
  if (rf & 1) {
    \u0275\u0275elementStart(0, "li");
    \u0275\u0275text(1);
    \u0275\u0275elementEnd();
  }
  if (rf & 2) {
    const serie_r6 = ctx.$implicit;
    \u0275\u0275advance();
    \u0275\u0275textInterpolate1(" ", serie_r6, " ");
  }
}
function CollectionsComponent_Conditional_16_Template(rf, ctx) {
  if (rf & 1) {
    \u0275\u0275elementStart(0, "article")(1, "h3");
    \u0275\u0275text(2);
    \u0275\u0275elementEnd();
    \u0275\u0275elementStart(3, "ul", 10);
    \u0275\u0275repeaterCreate(4, CollectionsComponent_Conditional_16_For_5_Template, 2, 1, "li", null, \u0275\u0275repeaterTrackByIdentity);
    \u0275\u0275elementEnd()();
  }
  if (rf & 2) {
    const ctx_r2 = \u0275\u0275nextContext();
    \u0275\u0275advance(2);
    \u0275\u0275textInterpolate(ctx_r2.l.t["COLLECTION_SERIES"]);
    \u0275\u0275advance(2);
    \u0275\u0275repeater(ctx_r2.get.collection.series);
  }
}
function CollectionsComponent_Conditional_19_For_2_Conditional_2_Template(rf, ctx) {
  if (rf & 1) {
    \u0275\u0275elementStart(0, "video", 13);
    \u0275\u0275element(1, "source", 15);
    \u0275\u0275elementEnd();
  }
  if (rf & 2) {
    const n_r9 = \u0275\u0275nextContext().$implicit;
    \u0275\u0275property("poster", n_r9.metadonnees.dc["coverage"]);
    \u0275\u0275advance();
    \u0275\u0275property("src", n_r9.metadonnees.media.url)("type", n_r9.metadonnees.dc["format"]);
  }
}
function CollectionsComponent_Conditional_19_For_2_Conditional_3_Template(rf, ctx) {
  if (rf & 1) {
    \u0275\u0275elementStart(0, "audio");
    \u0275\u0275element(1, "source", 15);
    \u0275\u0275elementEnd();
  }
  if (rf & 2) {
    const n_r9 = \u0275\u0275nextContext().$implicit;
    const ctx_r2 = \u0275\u0275nextContext(2);
    \u0275\u0275advance();
    \u0275\u0275property("src", ctx_r2.utils.setNoticeUrl(ctx_r2.get.config.stockage, n_r9))("type", n_r9.metadonnees.dc["format"]);
  }
}
function CollectionsComponent_Conditional_19_For_2_Conditional_10_Template(rf, ctx) {
  if (rf & 1) {
    \u0275\u0275elementStart(0, "div")(1, "h3");
    \u0275\u0275text(2);
    \u0275\u0275elementEnd();
    \u0275\u0275elementStart(3, "p");
    \u0275\u0275text(4);
    \u0275\u0275elementEnd()();
  }
  if (rf & 2) {
    const n_r9 = \u0275\u0275nextContext().$implicit;
    \u0275\u0275advance(2);
    \u0275\u0275textInterpolate(n_r9.metadonnees.dc.title);
    \u0275\u0275advance(2);
    \u0275\u0275textInterpolate(n_r9.metadonnees.dc.description);
  }
}
function CollectionsComponent_Conditional_19_For_2_Template(rf, ctx) {
  if (rf & 1) {
    const _r8 = \u0275\u0275getCurrentView();
    \u0275\u0275elementStart(0, "li", 11)(1, "div");
    \u0275\u0275conditionalCreate(2, CollectionsComponent_Conditional_19_For_2_Conditional_2_Template, 2, 3, "video", 13);
    \u0275\u0275conditionalCreate(3, CollectionsComponent_Conditional_19_For_2_Conditional_3_Template, 2, 2, "audio");
    \u0275\u0275elementStart(4, "div", 14);
    \u0275\u0275listener("mouseenter", function CollectionsComponent_Conditional_19_For_2_Template_div_mouseenter_4_listener($event) {
      \u0275\u0275restoreView(_r8);
      const ctx_r2 = \u0275\u0275nextContext(2);
      return \u0275\u0275resetView(ctx_r2.utils.play($event));
    })("mouseleave", function CollectionsComponent_Conditional_19_For_2_Template_div_mouseleave_4_listener($event) {
      \u0275\u0275restoreView(_r8);
      const ctx_r2 = \u0275\u0275nextContext(2);
      return \u0275\u0275resetView(ctx_r2.utils.pause($event));
    });
    \u0275\u0275elementStart(5, "div")(6, "mat-icon", 9);
    \u0275\u0275listener("click", function CollectionsComponent_Conditional_19_For_2_Template_mat_icon_click_6_listener() {
      const n_r9 = \u0275\u0275restoreView(_r8).$implicit;
      const ctx_r2 = \u0275\u0275nextContext(2);
      return \u0275\u0275resetView(ctx_r2.idNotice = n_r9.idnotice);
    });
    \u0275\u0275text(7, " visibility");
    \u0275\u0275elementEnd();
    \u0275\u0275elementStart(8, "mat-icon", 9);
    \u0275\u0275listener("click", function CollectionsComponent_Conditional_19_For_2_Template_mat_icon_click_8_listener() {
      const n_r9 = \u0275\u0275restoreView(_r8).$implicit;
      const ctx_r2 = \u0275\u0275nextContext(2);
      return \u0275\u0275resetView(ctx_r2.noticeOnEnlever(n_r9.idnotice));
    });
    \u0275\u0275text(9, "remove_circle");
    \u0275\u0275elementEnd()()()();
    \u0275\u0275conditionalCreate(10, CollectionsComponent_Conditional_19_For_2_Conditional_10_Template, 5, 2, "div");
    \u0275\u0275elementEnd();
  }
  if (rf & 2) {
    const n_r9 = ctx.$implicit;
    const ctx_r2 = \u0275\u0275nextContext(2);
    \u0275\u0275advance();
    \u0275\u0275styleProp("background-image", "url(" + n_r9.metadonnees.media.url + ")");
    \u0275\u0275advance();
    \u0275\u0275conditional(n_r9.metadonnees.dc["format"] && n_r9.metadonnees.dc["format"].indexOf("video") != -1 ? 2 : -1);
    \u0275\u0275advance();
    \u0275\u0275conditional(n_r9.metadonnees.dc["format"] && n_r9.metadonnees.dc["format"].indexOf("audio") != -1 ? 3 : -1);
    \u0275\u0275advance(3);
    \u0275\u0275property("matTooltip", ctx_r2.l.t["NOTICE_SHOW"]);
    \u0275\u0275advance(2);
    \u0275\u0275property("matTooltip", ctx_r2.l.t["NOTICE_DEL"]);
    \u0275\u0275advance(2);
    \u0275\u0275conditional(ctx_r2.idCollection ? 10 : -1);
  }
}
function CollectionsComponent_Conditional_19_Template(rf, ctx) {
  if (rf & 1) {
    const _r7 = \u0275\u0275getCurrentView();
    \u0275\u0275elementStart(0, "ul", 4);
    \u0275\u0275repeaterCreate(1, CollectionsComponent_Conditional_19_For_2_Template, 11, 7, "li", 11, \u0275\u0275repeaterTrackByIdentity);
    \u0275\u0275pipe(3, "slice");
    \u0275\u0275elementStart(4, "div", 12)(5, "button", 8);
    \u0275\u0275listener("click", function CollectionsComponent_Conditional_19_Template_button_click_5_listener() {
      \u0275\u0275restoreView(_r7);
      const ctx_r2 = \u0275\u0275nextContext();
      return \u0275\u0275resetView(ctx_r2.suite(false));
    });
    \u0275\u0275text(6, " < ");
    \u0275\u0275elementEnd();
    \u0275\u0275elementStart(7, "button", 8);
    \u0275\u0275listener("click", function CollectionsComponent_Conditional_19_Template_button_click_7_listener() {
      \u0275\u0275restoreView(_r7);
      const ctx_r2 = \u0275\u0275nextContext();
      return \u0275\u0275resetView(ctx_r2.suite(true));
    });
    \u0275\u0275text(8, " > ");
    \u0275\u0275elementEnd()()();
  }
  if (rf & 2) {
    const ctx_r2 = \u0275\u0275nextContext();
    \u0275\u0275advance();
    \u0275\u0275repeater(\u0275\u0275pipeBind3(3, 0, ctx_r2.get.collection.notices, ctx_r2.pagine.d, ctx_r2.pagine.d + ctx_r2.pagine.e));
  }
}
function CollectionsComponent_Conditional_20_Template(rf, ctx) {
  if (rf & 1) {
    const _r10 = \u0275\u0275getCurrentView();
    \u0275\u0275elementStart(0, "section", 5)(1, "article")(2, "h3");
    \u0275\u0275text(3);
    \u0275\u0275elementEnd();
    \u0275\u0275element(4, "div", 16);
    \u0275\u0275elementStart(5, "button");
    \u0275\u0275text(6);
    \u0275\u0275elementEnd();
    \u0275\u0275elementStart(7, "button", 8);
    \u0275\u0275listener("click", function CollectionsComponent_Conditional_20_Template_button_click_7_listener() {
      \u0275\u0275restoreView(_r10);
      const ctx_r2 = \u0275\u0275nextContext();
      return \u0275\u0275resetView(ctx_r2.masque());
    });
    \u0275\u0275text(8);
    \u0275\u0275elementEnd()()();
  }
  if (rf & 2) {
    const ctx_r2 = \u0275\u0275nextContext();
    \u0275\u0275advance(3);
    \u0275\u0275textInterpolate(ctx_r2.l.t["NOTICE_DEL"]);
    \u0275\u0275advance();
    \u0275\u0275property("innerHTML", ctx_r2.l.t["NOTICE_DEL_DESCR"], \u0275\u0275sanitizeHtml);
    \u0275\u0275advance(2);
    \u0275\u0275textInterpolate(ctx_r2.l.t["NOTICE_DEL_VALIDE"]);
    \u0275\u0275advance(2);
    \u0275\u0275textInterpolate(ctx_r2.l.t["ANNULE"]);
  }
}
function CollectionsComponent_Conditional_21_Template(rf, ctx) {
  if (rf & 1) {
    const _r11 = \u0275\u0275getCurrentView();
    \u0275\u0275elementStart(0, "section", 5)(1, "article")(2, "h2");
    \u0275\u0275text(3);
    \u0275\u0275elementEnd();
    \u0275\u0275elementStart(4, "p")(5, "mat-icon", 17);
    \u0275\u0275listener("click", function CollectionsComponent_Conditional_21_Template_mat_icon_click_5_listener() {
      \u0275\u0275restoreView(_r11);
      const ctx_r2 = \u0275\u0275nextContext();
      return \u0275\u0275resetView(ctx_r2.delete = false);
    });
    \u0275\u0275text(6, "cancel");
    \u0275\u0275elementEnd();
    \u0275\u0275elementStart(7, "mat-icon", 17);
    \u0275\u0275listener("click", function CollectionsComponent_Conditional_21_Template_mat_icon_click_7_listener() {
      \u0275\u0275restoreView(_r11);
      const ctx_r2 = \u0275\u0275nextContext();
      ctx_r2.utils.alerte("Service collections \xE0 revoir");
      return \u0275\u0275resetView(ctx_r2.delete = false);
    });
    \u0275\u0275text(8, "check_circle");
    \u0275\u0275elementEnd()()()();
  }
  if (rf & 2) {
    const ctx_r2 = \u0275\u0275nextContext();
    \u0275\u0275advance(3);
    \u0275\u0275textInterpolate(ctx_r2.l.t["SUR"]);
    \u0275\u0275advance(2);
    \u0275\u0275property("matTooltip", ctx_r2.l.t["ANNULE_DEL"]);
    \u0275\u0275advance(2);
    \u0275\u0275property("matTooltip", ctx_r2.l.t["VALIDE_DEL"]);
  }
}
function CollectionsComponent_Conditional_22_Template(rf, ctx) {
  if (rf & 1) {
    const _r12 = \u0275\u0275getCurrentView();
    \u0275\u0275elementStart(0, "app-collection", 18);
    \u0275\u0275listener("fermer", function CollectionsComponent_Conditional_22_Template_app_collection_fermer_0_listener() {
      \u0275\u0275restoreView(_r12);
      const ctx_r2 = \u0275\u0275nextContext();
      return \u0275\u0275resetView(ctx_r2.masque());
    });
    \u0275\u0275elementEnd();
  }
  if (rf & 2) {
    const ctx_r2 = \u0275\u0275nextContext();
    \u0275\u0275property("idCollection", ctx_r2.idCollection);
  }
}
function CollectionsComponent_Conditional_23_Template(rf, ctx) {
  if (rf & 1) {
    const _r13 = \u0275\u0275getCurrentView();
    \u0275\u0275elementStart(0, "app-notice", 19);
    \u0275\u0275listener("fermer", function CollectionsComponent_Conditional_23_Template_app_notice_fermer_0_listener() {
      \u0275\u0275restoreView(_r13);
      const ctx_r2 = \u0275\u0275nextContext();
      return \u0275\u0275resetView(ctx_r2.masque());
    });
    \u0275\u0275elementEnd();
  }
  if (rf & 2) {
    const ctx_r2 = \u0275\u0275nextContext();
    \u0275\u0275property("idNotice", ctx_r2.idNotice);
  }
}
var CollectionsComponent = class _CollectionsComponent {
  constructor() {
    this.tokenServ = inject(TokenService);
    this.get = inject(CloudGetApiService);
    this.utils = inject(UtilsService);
    this.l = inject(NotificationService);
    this.collectionListe = [];
    this.detailsCollec = false;
    this.afficheEnlever = false;
    this.delete = false;
    this.pagine = { d: 0, e: 20 };
    this.filtreSerie = "";
  }
  ngOnInit() {
    if (this.get.collections.length == 0) {
      this.get.getCollections();
    }
  }
  /**
   * Display selected collection
   * @param id Id of the collection to show
   */
  colClick(id) {
    console.log("Collection cliqu\xE9e", id);
    this.idCollection = id;
    this.get.getCollecEtNotices(id);
  }
  /**
   *
   * @param id Afficher la fenêtre de validation pour l'enlèvement d'une notice dans une collection
   */
  noticeOnEnlever(id) {
    console.log("Notice \xE0 enlever", id);
    this.idNotice = id;
    this.afficheEnlever = true;
  }
  /**
   * Enlever toutes les fenêtres pop-up et initialiser la collection et les notices
   */
  masque() {
    this.detailsCollec = false;
    this.afficheEnlever = false;
  }
  /** Gérer les paginations */
  suite(sens) {
    console.log(this.pagine, this.get.notices.length);
    if (sens) {
      if (this.pagine.d + this.pagine.e < this.get.notices.length - 1) {
        this.pagine.d += this.pagine.e;
      } else {
        this.pagine.d = this.pagine.d + this.pagine.e - this.get.notices.length - 1;
      }
    } else {
      if (this.pagine.d - this.pagine.e < 0) {
        this.pagine.d = this.get.notices.length - 1 + this.pagine.d - this.pagine.e;
      } else {
        this.pagine.d -= this.pagine.e;
      }
    }
    console.log(this.pagine, this.get.notices.length);
  }
  static {
    this.\u0275fac = function CollectionsComponent_Factory(__ngFactoryType__) {
      return new (__ngFactoryType__ || _CollectionsComponent)();
    };
  }
  static {
    this.\u0275cmp = /* @__PURE__ */ \u0275\u0275defineComponent({ type: _CollectionsComponent, selectors: [["app-collections"]], standalone: false, decls: 24, vars: 11, consts: [[1, "screen", "triple"], [1, "left-panel"], ["routerLink", "/intranet/scan", 3, "matTooltip"], [1, "selection"], [1, "notice-liste"], [1, "pop-up"], [1, "unique", 3, "idCollection"], [1, "unique", 3, "idNotice"], [3, "click"], [3, "click", "matTooltip"], [1, "series"], [1, "notice"], [1, "h"], [3, "poster"], [3, "mouseenter", "mouseleave"], [3, "src", "type"], [3, "innerHTML"], [1, "grand", 3, "click", "matTooltip"], [1, "unique", 3, "fermer", "idCollection"], [1, "unique", 3, "fermer", "idNotice"]], template: function CollectionsComponent_Template(rf, ctx) {
      if (rf & 1) {
        \u0275\u0275elementStart(0, "section", 0)(1, "aside", 1)(2, "header")(3, "h1");
        \u0275\u0275text(4);
        \u0275\u0275elementEnd();
        \u0275\u0275elementStart(5, "mat-icon", 2);
        \u0275\u0275text(6, "playlist_add");
        \u0275\u0275elementEnd()();
        \u0275\u0275elementStart(7, "ul");
        \u0275\u0275repeaterCreate(8, CollectionsComponent_For_9_Template, 2, 2, "li", null, \u0275\u0275repeaterTrackByIdentity);
        \u0275\u0275elementEnd()();
        \u0275\u0275elementStart(10, "section")(11, "header");
        \u0275\u0275conditionalCreate(12, CollectionsComponent_Conditional_12_Template, 5, 2, "div");
        \u0275\u0275elementStart(13, "h2");
        \u0275\u0275text(14);
        \u0275\u0275elementEnd()();
        \u0275\u0275conditionalCreate(15, CollectionsComponent_Conditional_15_Template, 10, 5, "article");
        \u0275\u0275conditionalCreate(16, CollectionsComponent_Conditional_16_Template, 6, 1, "article");
        \u0275\u0275elementEnd();
        \u0275\u0275elementStart(17, "aside")(18, "section", 3);
        \u0275\u0275conditionalCreate(19, CollectionsComponent_Conditional_19_Template, 9, 4, "ul", 4);
        \u0275\u0275elementEnd()()();
        \u0275\u0275conditionalCreate(20, CollectionsComponent_Conditional_20_Template, 9, 4, "section", 5);
        \u0275\u0275conditionalCreate(21, CollectionsComponent_Conditional_21_Template, 9, 3, "section", 5);
        \u0275\u0275conditionalCreate(22, CollectionsComponent_Conditional_22_Template, 1, 1, "app-collection", 6);
        \u0275\u0275conditionalCreate(23, CollectionsComponent_Conditional_23_Template, 1, 1, "app-notice", 7);
      }
      if (rf & 2) {
        \u0275\u0275advance(4);
        \u0275\u0275textInterpolate(ctx.l.t["COLLECTION"]);
        \u0275\u0275advance();
        \u0275\u0275property("matTooltip", ctx.l.t["COLLECTION_ADD"]);
        \u0275\u0275advance(3);
        \u0275\u0275repeater(ctx.get.collections);
        \u0275\u0275advance(4);
        \u0275\u0275conditional(ctx.idCollection ? 12 : -1);
        \u0275\u0275advance(2);
        \u0275\u0275textInterpolate(ctx.l.t["COLLECTION_DESCR"]);
        \u0275\u0275advance();
        \u0275\u0275conditional(ctx.idCollection && ctx.get.collection ? 15 : -1);
        \u0275\u0275advance();
        \u0275\u0275conditional(ctx.get.collection?.series && ctx.idCollection ? 16 : -1);
        \u0275\u0275advance(3);
        \u0275\u0275conditional(ctx.idCollection && ctx.get.collection?.notices ? 19 : -1);
        \u0275\u0275advance();
        \u0275\u0275conditional(ctx.afficheEnlever ? 20 : -1);
        \u0275\u0275advance();
        \u0275\u0275conditional(ctx.delete && ctx.tokenServ.statut >= 2 ? 21 : -1);
        \u0275\u0275advance();
        \u0275\u0275conditional(ctx.detailsCollec ? 22 : -1);
        \u0275\u0275advance();
        \u0275\u0275conditional(ctx.idNotice ? 23 : -1);
      }
    }, dependencies: [RouterLink, MatIcon, MatTooltip, NoticeComponent, CollectionComponent, SlicePipe, KeyValuePipe], styles: ["\nsection.screen[_ngcontent-%COMP%]   section[_ngcontent-%COMP%]   header[_ngcontent-%COMP%]    > div[_ngcontent-%COMP%] {\n  float: right;\n}\nsection.screen[_ngcontent-%COMP%]    > section[_ngcontent-%COMP%] {\n  flex-grow: 3;\n  min-width: 30%;\n}\naside[_ngcontent-%COMP%]:nth-child(3) {\n  flex-grow: 4;\n  min-width: 40%;\n  background-color: rgba(255, 213, 0, 0.5);\n  padding: 0;\n}\naside[_ngcontent-%COMP%]:nth-child(3)   .notice[_ngcontent-%COMP%] {\n  width: 50%;\n}\naside[_ngcontent-%COMP%]:nth-child(3)   ul[_ngcontent-%COMP%], \naside[_ngcontent-%COMP%]:nth-child(3)   section[_ngcontent-%COMP%] {\n  padding: 0;\n  margin: 0;\n}\n/*# sourceMappingURL=collections.component.css.map */"], changeDetection: 1 });
  }
};
(() => {
  (typeof ngDevMode === "undefined" || ngDevMode) && setClassMetadata(CollectionsComponent, [{
    type: Component,
    args: [{ selector: "app-collections", changeDetection: ChangeDetectionStrategy.Eager, standalone: false, template: `<section class="screen triple">
  <!-- <aside class="left-panel" [@openCloseLeftPanel]="leftPanelIsOpen ? 'open' : 'closed' "> -->
  <aside class="left-panel">
    <header>
      <h1>{{ l.t['COLLECTION'] }}</h1>
      <!-- <mat-icon matTooltip="Ajouter une collection" (click)="detailsCollec = true; idCollection = null">playlist_add</mat-icon> -->
      <mat-icon [matTooltip]="l.t['COLLECTION_ADD']" routerLink="/intranet/scan">playlist_add</mat-icon>
    </header>
    <ul>
      @for (collection of get.collections; track collection; let i = $index) {
        <li (click)="colClick(collection.id!) ">
          {{collection.titre}} ({{ collection.fonds }})
        </li>
      }
    </ul>
  </aside>
  <section>
    <header>
      @if (idCollection) {
        <div>
          <mat-icon [matTooltip]="l.t['SET_DEL']" (click)="delete = true">delete</mat-icon>
          <mat-icon [matTooltip]="l.t['COLLECTION_EDIT']" (click)="detailsCollec = true">edit</mat-icon>
        </div>
      }
      <h2>{{ l.t['COLLECTION_DESCR'] }}</h2>
    </header>
    @if (idCollection && get.collection) {
      <article>
        <h3>{{ get.collection.titre }} (@if (get.collection.draft) {
          <span>{{ l.t['PUBLIE'] }}</span>
          }@if (!get.collection.draft) {
          <span>{{ l.t['DEPUBLIE'] }}</span>
        })</h3>
        <!-- <div><input type="checkbox" [(ngModel)]="get.collection.online">
        Statut de publication
        (<span *ngIf="get.collection.online">Publi\xE9</span><span *ngIf="!get.collection.online">Non publi\xE9</span>)
      </div> -->
      <ul>
        @for (n of get.collection | keyvalue; track n) {
          <div>
            @if (n.key!='notices' && n.key!='series' && n.key!='draft') {
              <li>
                <strong>{{ n.key }}</strong> : {{ n.value }}
              </li>
            }
          </div>
        }
      </ul>
    </article>
  }
  @if (get.collection?.series && idCollection) {
    <article>
      <!-- <mat-icon matTooltip="Ajouter une s\xE9rie \xE0 la collection">playlist_add</mat-icon> -->
      <h3>{{ l.t['COLLECTION_SERIES'] }}</h3>
      <ul class="series">
        @for (serie of get.collection.series; track serie) {
          <li>
            {{ serie }}
          </li>
        }
      </ul>
    </article>
  }
</section>
<aside>
  <section class="selection">
    @if (idCollection && get.collection?.notices) {
      <ul class="notice-liste">
        @for (n of get.collection.notices | slice:pagine.d:pagine.d+pagine.e; track n; let i = $index) {
          <li class="notice">
            <!-- <div [style.backgroundImage]="utils.setNoticeBg(get.config.stockage, n)"> -->
              <div [style.background-image]="'url(' + n.metadonnees.media.url + ')'">
              @if (n.metadonnees.dc['format'] && n.metadonnees.dc['format'].indexOf('video')!=-1) {
                <video [poster]="n.metadonnees.dc['coverage']">
                  <source [src]="n.metadonnees.media.url" [type]="n.metadonnees.dc['format']">
                </video>
              }
              @if (n.metadonnees.dc['format'] && n.metadonnees.dc['format'].indexOf('audio')!=-1) {
                <audio>
                  <source [src]="utils.setNoticeUrl(get.config.stockage, n)" [type]="n.metadonnees.dc['format']">
                </audio>
              }
              <div (mouseenter)="utils.play($event)" (mouseleave)="utils.pause($event)">
                <div>
                  <mat-icon (click)="idNotice = n.idnotice" [matTooltip]="l.t['NOTICE_SHOW']">
                  visibility</mat-icon>
                  <mat-icon (click)="noticeOnEnlever(n.idnotice)" [matTooltip]="l.t['NOTICE_DEL']">remove_circle</mat-icon>
                </div>
              </div>
            </div>
            @if (idCollection) {
              <div>
                <h3>{{n.metadonnees.dc.title}}</h3>
                <p>{{n.metadonnees.dc.description}}</p>
              </div>
            }
          </li>
        }
        <div class="h">
          <button (click)="suite(false)"> < </button>
          <button (click)="suite(true)"> > </button>
        </div>
      </ul>
    }
  </section>
</aside>
</section>

<!-- Valider une suppression de notice ou de collection -->
@if (afficheEnlever) {
  <section class="pop-up">
    <article>
      <h3>{{ l.t['NOTICE_DEL'] }}</h3>
      <div [innerHTML]="l.t['NOTICE_DEL_DESCR']"></div>
      <button>{{ l.t['NOTICE_DEL_VALIDE'] }}</button>
      <button (click)="masque()">{{ l.t['ANNULE'] }}</button>
    </article>
  </section>
}

@if (delete && tokenServ.statut >=2) {
  <section class="pop-up">
    <article>
      <h2>{{ l.t['SUR'] }}</h2>
      <p>
        <mat-icon [matTooltip]="l.t['ANNULE_DEL']" (click)="delete = false" class="grand">cancel</mat-icon>
        <!-- <mat-icon [matTooltip]="l.t['VALIDE_DEL']" (click)="colServ.supprCollec(colServ.collection._id);delete = false" class="grand">check_circle</mat-icon> -->
        <mat-icon [matTooltip]="l.t['VALIDE_DEL']" (click)="utils.alerte('Service collections \xE0 revoir');delete = false" class="grand">check_circle</mat-icon>
      </p>
    </article>
  </section>
}
<!-- Afficher la collection choisie -->
@if (detailsCollec) {
  <app-collection [idCollection]="idCollection" (fermer)="masque()" class="unique"></app-collection>
}
<!-- Afficher la notice choisie -->
@if (idNotice) {
  <app-notice [idNotice]="idNotice" (fermer)="masque()" class="unique"></app-notice>
}
`, styles: ["/* src/app/intranet/collections/collections.component.css */\nsection.screen section header > div {\n  float: right;\n}\nsection.screen > section {\n  flex-grow: 3;\n  min-width: 30%;\n}\naside:nth-child(3) {\n  flex-grow: 4;\n  min-width: 40%;\n  background-color: rgba(255, 213, 0, 0.5);\n  padding: 0;\n}\naside:nth-child(3) .notice {\n  width: 50%;\n}\naside:nth-child(3) ul,\naside:nth-child(3) section {\n  padding: 0;\n  margin: 0;\n}\n/*# sourceMappingURL=collections.component.css.map */\n"] }]
  }], null, null);
})();
(() => {
  (typeof ngDevMode === "undefined" || ngDevMode) && \u0275setClassDebugInfo(CollectionsComponent, { className: "CollectionsComponent", filePath: "src/app/intranet/collections/collections.component.ts", lineNumber: 15 });
})();

// src/app/intranet/partage/parametres/parametres.component.ts
function ParametresComponent_Conditional_11_Template(rf, ctx) {
  if (rf & 1) {
    \u0275\u0275elementStart(0, "button");
    \u0275\u0275text(1, "Enregistrer");
    \u0275\u0275elementEnd();
  }
}
function ParametresComponent_For_18_Template(rf, ctx) {
  if (rf & 1) {
    \u0275\u0275elementStart(0, "li");
    \u0275\u0275text(1);
    \u0275\u0275elementEnd();
  }
  if (rf & 2) {
    const u_r2 = ctx.$implicit;
    \u0275\u0275advance();
    \u0275\u0275textInterpolate2(" ", u_r2.key, " : ", u_r2.value, " ... ");
  }
}
var ParametresComponent = class _ParametresComponent {
  constructor(uServ) {
    this.uServ = uServ;
  }
  ngOnInit() {
    this.env = environment;
  }
  static {
    this.\u0275fac = function ParametresComponent_Factory(__ngFactoryType__) {
      return new (__ngFactoryType__ || _ParametresComponent)(\u0275\u0275directiveInject(AuthService));
    };
  }
  static {
    this.\u0275cmp = /* @__PURE__ */ \u0275\u0275defineComponent({ type: _ParametresComponent, selectors: [["app-parametres"]], standalone: false, decls: 20, vars: 4, consts: [["ctlServ", "ngModel"], [1, "screen", "triple"], ["name", "serv", 3, "ngModelChange", "ngModel"]], template: function ParametresComponent_Template(rf, ctx) {
      if (rf & 1) {
        const _r1 = \u0275\u0275getCurrentView();
        \u0275\u0275elementStart(0, "section", 1)(1, "aside")(2, "h2");
        \u0275\u0275text(3, "Param\xE8tres");
        \u0275\u0275elementEnd()();
        \u0275\u0275elementStart(4, "section")(5, "h2");
        \u0275\u0275text(6, "Serveur de donn\xE9es");
        \u0275\u0275elementEnd();
        \u0275\u0275elementStart(7, "p");
        \u0275\u0275text(8, "Adresse de la base de donn\xE9es :");
        \u0275\u0275elementEnd();
        \u0275\u0275elementStart(9, "input", 2, 0);
        \u0275\u0275twoWayListener("ngModelChange", function ParametresComponent_Template_input_ngModelChange_9_listener($event) {
          \u0275\u0275restoreView(_r1);
          \u0275\u0275twoWayBindingSet(ctx.env.SERV, $event) || (ctx.env.SERV = $event);
          return \u0275\u0275resetView($event);
        });
        \u0275\u0275elementEnd();
        \u0275\u0275controlCreate();
        \u0275\u0275conditionalCreate(11, ParametresComponent_Conditional_11_Template, 2, 0, "button");
        \u0275\u0275element(12, "p");
        \u0275\u0275elementEnd();
        \u0275\u0275elementStart(13, "aside")(14, "h2");
        \u0275\u0275text(15, "Votre profil");
        \u0275\u0275elementEnd();
        \u0275\u0275elementStart(16, "ul");
        \u0275\u0275repeaterCreate(17, ParametresComponent_For_18_Template, 2, 2, "li", null, \u0275\u0275repeaterTrackByIdentity);
        \u0275\u0275pipe(19, "keyvalue");
        \u0275\u0275elementEnd()()();
      }
      if (rf & 2) {
        const ctlServ_r3 = \u0275\u0275reference(10);
        \u0275\u0275advance(9);
        \u0275\u0275twoWayProperty("ngModel", ctx.env.SERV);
        \u0275\u0275control();
        \u0275\u0275advance(2);
        \u0275\u0275conditional(ctlServ_r3.touched ? 11 : -1);
        \u0275\u0275advance(6);
        \u0275\u0275repeater(\u0275\u0275pipeBind1(19, 2, ctx.uServ.userAuth));
      }
    }, dependencies: [DefaultValueAccessor, NgControlStatus, NgModel, KeyValuePipe], styles: ["\nsection.triple[_ngcontent-%COMP%]    > section[_ngcontent-%COMP%] {\n  width: 35vw;\n}\nsection.triple[_ngcontent-%COMP%]    > aside[_ngcontent-%COMP%]:nth-child(1) {\n  width: 30vw;\n}\nsection.triple[_ngcontent-%COMP%]    > aside[_ngcontent-%COMP%]:nth-child(3) {\n  width: 35vw;\n}\nsection.screen[_ngcontent-%COMP%]   section[_ngcontent-%COMP%] {\n  padding: 10px 15px;\n}\nsection.screen[_ngcontent-%COMP%]   section[_ngcontent-%COMP%]   header[_ngcontent-%COMP%]    > div[_ngcontent-%COMP%] {\n  float: right;\n}\naside[_ngcontent-%COMP%]:nth-child(1) {\n  background-color: #f06060;\n  flex-grow: 1;\n  min-width: 150px;\n  color: #FFF;\n}\n*[_ngcontent-%COMP%]   aside[_ngcontent-%COMP%]:nth-child(1)   ul[_ngcontent-%COMP%]   li[_ngcontent-%COMP%] {\n  cursor: pointer;\n  padding: 10px;\n  margin-bottom: 5px;\n  background: #FFF;\n  transition: all .3s ease;\n}\naside[_ngcontent-%COMP%]:nth-child(1)   ul[_ngcontent-%COMP%]   li[_ngcontent-%COMP%]   mat-icon[_ngcontent-%COMP%] {\n  margin-top: -5px;\n  float: right;\n}\naside[_ngcontent-%COMP%]:nth-child(1)   ul[_ngcontent-%COMP%]   li[_ngcontent-%COMP%]:hover {\n  background: grey;\n}\naside[_ngcontent-%COMP%]:nth-child(1)    > *[_ngcontent-%COMP%] {\n  width: 100%;\n}\nsection.screen[_ngcontent-%COMP%]    > *[_ngcontent-%COMP%] {\n  flex-grow: 1;\n}\naside[_ngcontent-%COMP%]:nth-child(3) {\n  flex-grow: 1;\n  background-color: #f060607a;\n  padding: 0;\n}\naside[_ngcontent-%COMP%]:nth-child(3)   ul[_ngcontent-%COMP%], \naside[_ngcontent-%COMP%]:nth-child(3)   section[_ngcontent-%COMP%] {\n  padding: 0;\n  margin: 0;\n}\n/*# sourceMappingURL=parametres.component.css.map */"], changeDetection: 1 });
  }
};
(() => {
  (typeof ngDevMode === "undefined" || ngDevMode) && setClassMetadata(ParametresComponent, [{
    type: Component,
    args: [{ selector: "app-parametres", changeDetection: ChangeDetectionStrategy.Eager, standalone: false, template: '<section class="screen triple">\n  <aside>\n    <h2>Param\xE8tres</h2>\n\n  </aside>\n  <section>\n    <h2>Serveur de donn\xE9es</h2>\n    <p>Adresse de la base de donn\xE9es :</p>\n    <input name="serv" [(ngModel)]="env.SERV" #ctlServ="ngModel">\n    @if (ctlServ.touched) {\n      <button>Enregistrer</button>\n    }\n    <p>\n    </p>\n  </section>\n  <aside>\n    <h2>Votre profil</h2>\n    <ul>\n      @for (u of uServ.userAuth | keyvalue; track u) {\n        <li>\n          {{ u.key }} : {{ u.value }} ...\n        </li>\n      }\n    </ul>\n  </aside>\n</section>', styles: ["/* src/app/intranet/partage/parametres/parametres.component.css */\nsection.triple > section {\n  width: 35vw;\n}\nsection.triple > aside:nth-child(1) {\n  width: 30vw;\n}\nsection.triple > aside:nth-child(3) {\n  width: 35vw;\n}\nsection.screen section {\n  padding: 10px 15px;\n}\nsection.screen section header > div {\n  float: right;\n}\naside:nth-child(1) {\n  background-color: #f06060;\n  flex-grow: 1;\n  min-width: 150px;\n  color: #FFF;\n}\n* aside:nth-child(1) ul li {\n  cursor: pointer;\n  padding: 10px;\n  margin-bottom: 5px;\n  background: #FFF;\n  transition: all .3s ease;\n}\naside:nth-child(1) ul li mat-icon {\n  margin-top: -5px;\n  float: right;\n}\naside:nth-child(1) ul li:hover {\n  background: grey;\n}\naside:nth-child(1) > * {\n  width: 100%;\n}\nsection.screen > * {\n  flex-grow: 1;\n}\naside:nth-child(3) {\n  flex-grow: 1;\n  background-color: #f060607a;\n  padding: 0;\n}\naside:nth-child(3) ul,\naside:nth-child(3) section {\n  padding: 0;\n  margin: 0;\n}\n/*# sourceMappingURL=parametres.component.css.map */\n"] }]
  }], () => [{ type: AuthService }], null);
})();
(() => {
  (typeof ngDevMode === "undefined" || ngDevMode) && \u0275setClassDebugInfo(ParametresComponent, { className: "ParametresComponent", filePath: "src/app/intranet/partage/parametres/parametres.component.ts", lineNumber: 12 });
})();

// src/app/intranet/partage/profil/profil.component.ts
var ProfilComponent = class _ProfilComponent {
  constructor() {
  }
  ngOnInit() {
  }
  static {
    this.\u0275fac = function ProfilComponent_Factory(__ngFactoryType__) {
      return new (__ngFactoryType__ || _ProfilComponent)();
    };
  }
  static {
    this.\u0275cmp = /* @__PURE__ */ \u0275\u0275defineComponent({ type: _ProfilComponent, selectors: [["app-profil"]], standalone: false, decls: 2, vars: 0, template: function ProfilComponent_Template(rf, ctx) {
      if (rf & 1) {
        \u0275\u0275elementStart(0, "p");
        \u0275\u0275text(1, "profil works!");
        \u0275\u0275elementEnd();
      }
    }, encapsulation: 2, changeDetection: 1 });
  }
};
(() => {
  (typeof ngDevMode === "undefined" || ngDevMode) && setClassMetadata(ProfilComponent, [{
    type: Component,
    args: [{ selector: "app-profil", changeDetection: ChangeDetectionStrategy.Eager, standalone: false, template: "<p>profil works!</p>\r\n" }]
  }], () => [], null);
})();
(() => {
  (typeof ngDevMode === "undefined" || ngDevMode) && \u0275setClassDebugInfo(ProfilComponent, { className: "ProfilComponent", filePath: "src/app/intranet/partage/profil/profil.component.ts", lineNumber: 10 });
})();

// src/app/intranet/scan/scan.component.ts
function ScanComponent_For_11_Template(rf, ctx) {
  if (rf & 1) {
    const _r1 = \u0275\u0275getCurrentView();
    \u0275\u0275elementStart(0, "li", 3);
    \u0275\u0275listener("click", function ScanComponent_For_11_Template_li_click_0_listener() {
      const fold_r2 = \u0275\u0275restoreView(_r1).$implicit;
      const ctx_r2 = \u0275\u0275nextContext();
      return \u0275\u0275resetView(ctx_r2.scanFold(fold_r2));
    });
    \u0275\u0275text(1);
    \u0275\u0275elementEnd();
  }
  if (rf & 2) {
    const fold_r2 = ctx.$implicit;
    \u0275\u0275advance();
    \u0275\u0275textInterpolate1(" ", fold_r2, " ");
  }
}
function ScanComponent_Conditional_20_Conditional_3_Template(rf, ctx) {
  if (rf & 1) {
    const _r4 = \u0275\u0275getCurrentView();
    \u0275\u0275elementStart(0, "div", 5)(1, "button", 6);
    \u0275\u0275listener("click", function ScanComponent_Conditional_20_Conditional_3_Template_button_click_1_listener() {
      \u0275\u0275restoreView(_r4);
      const ctx_r2 = \u0275\u0275nextContext(2);
      return \u0275\u0275resetView(ctx_r2.goToMapping());
    });
    \u0275\u0275elementStart(2, "mat-icon");
    \u0275\u0275text(3, "auto_fix_high");
    \u0275\u0275elementEnd();
    \u0275\u0275text(4, " Voir le mappage des m\xE9tadonn\xE9es ");
    \u0275\u0275elementEnd();
    \u0275\u0275elementStart(5, "span", 7);
    \u0275\u0275text(6, "Visualisez et validez les correspondances XMP \u2192 Nemateria");
    \u0275\u0275elementEnd()();
  }
}
function ScanComponent_Conditional_20_For_5_Conditional_6_Template(rf, ctx) {
  if (rf & 1) {
    \u0275\u0275text(0);
  }
  if (rf & 2) {
    const doc_r5 = \u0275\u0275nextContext().$implicit;
    \u0275\u0275textInterpolate1(" ", doc_r5.dc.title, " ");
  }
}
function ScanComponent_Conditional_20_For_5_Conditional_7_For_2_Template(rf, ctx) {
  if (rf & 1) {
    \u0275\u0275elementStart(0, "li");
    \u0275\u0275text(1);
    \u0275\u0275elementEnd();
  }
  if (rf & 2) {
    const dc_r6 = ctx.$implicit;
    \u0275\u0275advance();
    \u0275\u0275textInterpolate2("", dc_r6.key, " : ", dc_r6.value);
  }
}
function ScanComponent_Conditional_20_For_5_Conditional_7_Template(rf, ctx) {
  if (rf & 1) {
    \u0275\u0275elementStart(0, "ul");
    \u0275\u0275repeaterCreate(1, ScanComponent_Conditional_20_For_5_Conditional_7_For_2_Template, 2, 2, "li", null, \u0275\u0275repeaterTrackByIdentity);
    \u0275\u0275pipe(3, "keyvalue");
    \u0275\u0275elementEnd();
  }
  if (rf & 2) {
    const doc_r5 = \u0275\u0275nextContext().$implicit;
    \u0275\u0275advance();
    \u0275\u0275repeater(\u0275\u0275pipeBind1(3, 0, doc_r5.dc));
  }
}
function ScanComponent_Conditional_20_For_5_Conditional_8_For_2_Template(rf, ctx) {
  if (rf & 1) {
    \u0275\u0275elementStart(0, "li");
    \u0275\u0275text(1);
    \u0275\u0275elementEnd();
  }
  if (rf & 2) {
    const nema_r7 = ctx.$implicit;
    \u0275\u0275advance();
    \u0275\u0275textInterpolate2("", nema_r7.key, " : ", nema_r7.value);
  }
}
function ScanComponent_Conditional_20_For_5_Conditional_8_Template(rf, ctx) {
  if (rf & 1) {
    \u0275\u0275elementStart(0, "ul");
    \u0275\u0275repeaterCreate(1, ScanComponent_Conditional_20_For_5_Conditional_8_For_2_Template, 2, 2, "li", null, \u0275\u0275repeaterTrackByIdentity);
    \u0275\u0275pipe(3, "keyvalue");
    \u0275\u0275elementEnd();
  }
  if (rf & 2) {
    const doc_r5 = \u0275\u0275nextContext().$implicit;
    \u0275\u0275advance();
    \u0275\u0275repeater(\u0275\u0275pipeBind1(3, 0, doc_r5.nema));
  }
}
function ScanComponent_Conditional_20_For_5_Conditional_9_For_2_Template(rf, ctx) {
  if (rf & 1) {
    \u0275\u0275elementStart(0, "li");
    \u0275\u0275text(1);
    \u0275\u0275elementEnd();
  }
  if (rf & 2) {
    const med_r8 = ctx.$implicit;
    \u0275\u0275advance();
    \u0275\u0275textInterpolate2("", med_r8.key, " : ", med_r8.value);
  }
}
function ScanComponent_Conditional_20_For_5_Conditional_9_Template(rf, ctx) {
  if (rf & 1) {
    \u0275\u0275elementStart(0, "ul");
    \u0275\u0275repeaterCreate(1, ScanComponent_Conditional_20_For_5_Conditional_9_For_2_Template, 2, 2, "li", null, \u0275\u0275repeaterTrackByIdentity);
    \u0275\u0275pipe(3, "keyvalue");
    \u0275\u0275elementEnd();
  }
  if (rf & 2) {
    const doc_r5 = \u0275\u0275nextContext().$implicit;
    \u0275\u0275advance();
    \u0275\u0275repeater(\u0275\u0275pipeBind1(3, 0, doc_r5.media));
  }
}
function ScanComponent_Conditional_20_For_5_Template(rf, ctx) {
  if (rf & 1) {
    \u0275\u0275elementStart(0, "mat-expansion-panel")(1, "mat-expansion-panel-header")(2, "mat-panel-title");
    \u0275\u0275text(3);
    \u0275\u0275elementEnd();
    \u0275\u0275elementStart(4, "mat-panel-description");
    \u0275\u0275text(5);
    \u0275\u0275conditionalCreate(6, ScanComponent_Conditional_20_For_5_Conditional_6_Template, 1, 1);
    \u0275\u0275elementEnd()();
    \u0275\u0275conditionalCreate(7, ScanComponent_Conditional_20_For_5_Conditional_7_Template, 4, 2, "ul");
    \u0275\u0275conditionalCreate(8, ScanComponent_Conditional_20_For_5_Conditional_8_Template, 4, 2, "ul");
    \u0275\u0275conditionalCreate(9, ScanComponent_Conditional_20_For_5_Conditional_9_Template, 4, 2, "ul");
    \u0275\u0275elementEnd();
  }
  if (rf & 2) {
    const doc_r5 = ctx.$implicit;
    const \u0275$index_53_r9 = ctx.$index;
    \u0275\u0275advance(3);
    \u0275\u0275textInterpolate(\u0275$index_53_r9 + 1);
    \u0275\u0275advance(2);
    \u0275\u0275textInterpolate1("", doc_r5.idnotice, " ");
    \u0275\u0275advance();
    \u0275\u0275conditional(doc_r5.dc ? 6 : -1);
    \u0275\u0275advance();
    \u0275\u0275conditional(doc_r5.dc ? 7 : -1);
    \u0275\u0275advance();
    \u0275\u0275conditional(doc_r5.nema ? 8 : -1);
    \u0275\u0275advance();
    \u0275\u0275conditional(doc_r5.media ? 9 : -1);
  }
}
function ScanComponent_Conditional_20_Template(rf, ctx) {
  if (rf & 1) {
    \u0275\u0275elementStart(0, "article")(1, "h3");
    \u0275\u0275text(2, "Notices scann\xE9es");
    \u0275\u0275elementEnd();
    \u0275\u0275conditionalCreate(3, ScanComponent_Conditional_20_Conditional_3_Template, 7, 0, "div", 5);
    \u0275\u0275repeaterCreate(4, ScanComponent_Conditional_20_For_5_Template, 10, 6, "mat-expansion-panel", null, \u0275\u0275repeaterTrackByIdentity);
    \u0275\u0275elementEnd();
  }
  if (rf & 2) {
    const ctx_r2 = \u0275\u0275nextContext();
    \u0275\u0275advance(3);
    \u0275\u0275conditional(ctx_r2.get.scannedData.length > 0 ? 3 : -1);
    \u0275\u0275advance();
    \u0275\u0275repeater(ctx_r2.get.scannedData);
  }
}
function ScanComponent_Conditional_22_For_10_Template(rf, ctx) {
  if (rf & 1) {
    \u0275\u0275elementStart(0, "option", 10);
    \u0275\u0275text(1);
    \u0275\u0275elementEnd();
  }
  if (rf & 2) {
    const c_r11 = ctx.$implicit;
    const \u0275$index_108_r12 = ctx.$index;
    \u0275\u0275property("value", \u0275$index_108_r12);
    \u0275\u0275advance();
    \u0275\u0275textInterpolate1("Mettre \xE0 jour la collection : ", c_r11.titre);
  }
}
function ScanComponent_Conditional_22_Conditional_11_For_33_Template(rf, ctx) {
  if (rf & 1) {
    \u0275\u0275elementStart(0, "li");
    \u0275\u0275text(1);
    \u0275\u0275elementEnd();
  }
  if (rf & 2) {
    const s_r14 = ctx.$implicit;
    \u0275\u0275advance();
    \u0275\u0275textInterpolate1(" ", s_r14, " ");
  }
}
function ScanComponent_Conditional_22_Conditional_11_Conditional_35_Template(rf, ctx) {
  if (rf & 1) {
    \u0275\u0275element(0, "input", 21);
  }
  if (rf & 2) {
    \u0275\u0275nextContext();
    const f_r15 = \u0275\u0275reference(1);
    \u0275\u0275property("disabled", f_r15.invalid);
  }
}
function ScanComponent_Conditional_22_Conditional_11_Conditional_36_Template(rf, ctx) {
  if (rf & 1) {
    \u0275\u0275element(0, "input", 22);
  }
  if (rf & 2) {
    \u0275\u0275nextContext();
    const f_r15 = \u0275\u0275reference(1);
    \u0275\u0275property("disabled", f_r15.invalid);
  }
}
function ScanComponent_Conditional_22_Conditional_11_Template(rf, ctx) {
  if (rf & 1) {
    const _r13 = \u0275\u0275getCurrentView();
    \u0275\u0275elementStart(0, "form", 11, 0);
    \u0275\u0275listener("submit", function ScanComponent_Conditional_22_Conditional_11_Template_form_submit_0_listener() {
      \u0275\u0275restoreView(_r13);
      const ctx_r2 = \u0275\u0275nextContext(2);
      return \u0275\u0275resetView(ctx_r2.get.sendCloudNotices());
    });
    \u0275\u0275elementStart(2, "label");
    \u0275\u0275text(3, "Titre *");
    \u0275\u0275elementEnd();
    \u0275\u0275elementStart(4, "input", 12);
    \u0275\u0275twoWayListener("ngModelChange", function ScanComponent_Conditional_22_Conditional_11_Template_input_ngModelChange_4_listener($event) {
      \u0275\u0275restoreView(_r13);
      const ctx_r2 = \u0275\u0275nextContext(2);
      \u0275\u0275twoWayBindingSet(ctx_r2.get.scannedCollection.titre, $event) || (ctx_r2.get.scannedCollection.titre = $event);
      return \u0275\u0275resetView($event);
    });
    \u0275\u0275elementEnd();
    \u0275\u0275controlCreate();
    \u0275\u0275elementStart(5, "label");
    \u0275\u0275text(6, "Alias *");
    \u0275\u0275elementEnd();
    \u0275\u0275elementStart(7, "input", 13);
    \u0275\u0275twoWayListener("ngModelChange", function ScanComponent_Conditional_22_Conditional_11_Template_input_ngModelChange_7_listener($event) {
      \u0275\u0275restoreView(_r13);
      const ctx_r2 = \u0275\u0275nextContext(2);
      \u0275\u0275twoWayBindingSet(ctx_r2.get.scannedCollection.alias, $event) || (ctx_r2.get.scannedCollection.alias = $event);
      return \u0275\u0275resetView($event);
    });
    \u0275\u0275elementEnd();
    \u0275\u0275controlCreate();
    \u0275\u0275elementStart(8, "label");
    \u0275\u0275text(9, "Set *");
    \u0275\u0275elementEnd();
    \u0275\u0275elementStart(10, "input", 14);
    \u0275\u0275twoWayListener("ngModelChange", function ScanComponent_Conditional_22_Conditional_11_Template_input_ngModelChange_10_listener($event) {
      \u0275\u0275restoreView(_r13);
      const ctx_r2 = \u0275\u0275nextContext(2);
      \u0275\u0275twoWayBindingSet(ctx_r2.get.scannedCollection.setname, $event) || (ctx_r2.get.scannedCollection.setname = $event);
      return \u0275\u0275resetView($event);
    });
    \u0275\u0275elementEnd();
    \u0275\u0275controlCreate();
    \u0275\u0275elementStart(11, "label");
    \u0275\u0275text(12, "Description");
    \u0275\u0275elementEnd();
    \u0275\u0275elementStart(13, "input", 15);
    \u0275\u0275twoWayListener("ngModelChange", function ScanComponent_Conditional_22_Conditional_11_Template_input_ngModelChange_13_listener($event) {
      \u0275\u0275restoreView(_r13);
      const ctx_r2 = \u0275\u0275nextContext(2);
      \u0275\u0275twoWayBindingSet(ctx_r2.get.scannedCollection.description, $event) || (ctx_r2.get.scannedCollection.description = $event);
      return \u0275\u0275resetView($event);
    });
    \u0275\u0275elementEnd();
    \u0275\u0275controlCreate();
    \u0275\u0275elementStart(14, "label");
    \u0275\u0275text(15, "Type *");
    \u0275\u0275elementEnd();
    \u0275\u0275elementStart(16, "select", 16);
    \u0275\u0275twoWayListener("ngModelChange", function ScanComponent_Conditional_22_Conditional_11_Template_select_ngModelChange_16_listener($event) {
      \u0275\u0275restoreView(_r13);
      const ctx_r2 = \u0275\u0275nextContext(2);
      \u0275\u0275twoWayBindingSet(ctx_r2.get.scannedCollection.type, $event) || (ctx_r2.get.scannedCollection.type = $event);
      return \u0275\u0275resetView($event);
    });
    \u0275\u0275elementStart(17, "option", 17);
    \u0275\u0275text(18, "Images");
    \u0275\u0275elementEnd();
    \u0275\u0275elementStart(19, "option", 18);
    \u0275\u0275text(20, "Multim\xE9dia");
    \u0275\u0275elementEnd()();
    \u0275\u0275controlCreate();
    \u0275\u0275elementStart(21, "label");
    \u0275\u0275text(22, "Cr\xE9ateur");
    \u0275\u0275elementEnd();
    \u0275\u0275elementStart(23, "input", 19);
    \u0275\u0275twoWayListener("ngModelChange", function ScanComponent_Conditional_22_Conditional_11_Template_input_ngModelChange_23_listener($event) {
      \u0275\u0275restoreView(_r13);
      const ctx_r2 = \u0275\u0275nextContext(2);
      \u0275\u0275twoWayBindingSet(ctx_r2.get.scannedCollection.createur, $event) || (ctx_r2.get.scannedCollection.createur = $event);
      return \u0275\u0275resetView($event);
    });
    \u0275\u0275elementEnd();
    \u0275\u0275controlCreate();
    \u0275\u0275elementStart(24, "label");
    \u0275\u0275text(25, "Fonds");
    \u0275\u0275elementEnd();
    \u0275\u0275elementStart(26, "input", 20);
    \u0275\u0275twoWayListener("ngModelChange", function ScanComponent_Conditional_22_Conditional_11_Template_input_ngModelChange_26_listener($event) {
      \u0275\u0275restoreView(_r13);
      const ctx_r2 = \u0275\u0275nextContext(2);
      \u0275\u0275twoWayBindingSet(ctx_r2.get.scannedCollection.fonds, $event) || (ctx_r2.get.scannedCollection.fonds = $event);
      return \u0275\u0275resetView($event);
    });
    \u0275\u0275elementEnd();
    \u0275\u0275controlCreate();
    \u0275\u0275elementStart(27, "label");
    \u0275\u0275text(28);
    \u0275\u0275elementEnd();
    \u0275\u0275elementStart(29, "label");
    \u0275\u0275text(30, "S\xE9ries");
    \u0275\u0275elementEnd();
    \u0275\u0275elementStart(31, "ul");
    \u0275\u0275repeaterCreate(32, ScanComponent_Conditional_22_Conditional_11_For_33_Template, 2, 1, "li", null, \u0275\u0275repeaterTrackByIdentity);
    \u0275\u0275elementEnd();
    \u0275\u0275elementStart(34, "div");
    \u0275\u0275conditionalCreate(35, ScanComponent_Conditional_22_Conditional_11_Conditional_35_Template, 1, 1, "input", 21);
    \u0275\u0275conditionalCreate(36, ScanComponent_Conditional_22_Conditional_11_Conditional_36_Template, 1, 1, "input", 22);
    \u0275\u0275element(37, "input", 23);
    \u0275\u0275elementEnd()();
  }
  if (rf & 2) {
    const ctx_r2 = \u0275\u0275nextContext(2);
    \u0275\u0275advance(4);
    \u0275\u0275twoWayProperty("ngModel", ctx_r2.get.scannedCollection.titre);
    \u0275\u0275control();
    \u0275\u0275advance(3);
    \u0275\u0275twoWayProperty("ngModel", ctx_r2.get.scannedCollection.alias);
    \u0275\u0275control();
    \u0275\u0275advance(3);
    \u0275\u0275twoWayProperty("ngModel", ctx_r2.get.scannedCollection.setname);
    \u0275\u0275control();
    \u0275\u0275advance(3);
    \u0275\u0275twoWayProperty("ngModel", ctx_r2.get.scannedCollection.description);
    \u0275\u0275control();
    \u0275\u0275advance(3);
    \u0275\u0275twoWayProperty("ngModel", ctx_r2.get.scannedCollection.type);
    \u0275\u0275control();
    \u0275\u0275advance(7);
    \u0275\u0275twoWayProperty("ngModel", ctx_r2.get.scannedCollection.createur);
    \u0275\u0275control();
    \u0275\u0275advance(3);
    \u0275\u0275twoWayProperty("ngModel", ctx_r2.get.scannedCollection.fonds);
    \u0275\u0275control();
    \u0275\u0275advance(2);
    \u0275\u0275textInterpolate1("Langue ", ctx_r2.get.scannedCollection.lang);
    \u0275\u0275advance(4);
    \u0275\u0275repeater(ctx_r2.get.scannedCollection.series);
    \u0275\u0275advance(3);
    \u0275\u0275conditional(!ctx_r2.get.scannedCollection.id ? 35 : -1);
    \u0275\u0275advance();
    \u0275\u0275conditional(ctx_r2.get.scannedCollection.id ? 36 : -1);
  }
}
function ScanComponent_Conditional_22_Template(rf, ctx) {
  if (rf & 1) {
    const _r10 = \u0275\u0275getCurrentView();
    \u0275\u0275elementStart(0, "section", 4)(1, "h2");
    \u0275\u0275text(2, "Cr\xE9er ou mettre \xE0 jour une collection \xE0 partir de ces donn\xE9es");
    \u0275\u0275elementEnd();
    \u0275\u0275elementStart(3, "article")(4, "p");
    \u0275\u0275text(5, "Vous pouvez choisir l'option 'Cr\xE9er une nouvelle collection' ou s\xE9lectionner une collection existante pour la mettre \xE0 jour.");
    \u0275\u0275elementEnd();
    \u0275\u0275elementStart(6, "select", 8);
    \u0275\u0275twoWayListener("ngModelChange", function ScanComponent_Conditional_22_Template_select_ngModelChange_6_listener($event) {
      \u0275\u0275restoreView(_r10);
      const ctx_r2 = \u0275\u0275nextContext();
      \u0275\u0275twoWayBindingSet(ctx_r2.idcollection, $event) || (ctx_r2.idcollection = $event);
      return \u0275\u0275resetView($event);
    });
    \u0275\u0275listener("change", function ScanComponent_Conditional_22_Template_select_change_6_listener($event) {
      \u0275\u0275restoreView(_r10);
      const ctx_r2 = \u0275\u0275nextContext();
      return \u0275\u0275resetView(ctx_r2.setIdCollection($event));
    });
    \u0275\u0275elementStart(7, "option", 9);
    \u0275\u0275text(8, "Cr\xE9er une nouvelle collection");
    \u0275\u0275elementEnd();
    \u0275\u0275repeaterCreate(9, ScanComponent_Conditional_22_For_10_Template, 2, 2, "option", 10, \u0275\u0275repeaterTrackByIdentity);
    \u0275\u0275elementEnd();
    \u0275\u0275controlCreate();
    \u0275\u0275conditionalCreate(11, ScanComponent_Conditional_22_Conditional_11_Template, 38, 10, "form");
    \u0275\u0275elementEnd()();
  }
  if (rf & 2) {
    const ctx_r2 = \u0275\u0275nextContext();
    \u0275\u0275advance(6);
    \u0275\u0275twoWayProperty("ngModel", ctx_r2.idcollection);
    \u0275\u0275control();
    \u0275\u0275advance(3);
    \u0275\u0275repeater(ctx_r2.get.collections);
    \u0275\u0275advance(2);
    \u0275\u0275conditional(ctx_r2.get.scannedCollection ? 11 : -1);
  }
}
var ScanComponent = class _ScanComponent {
  constructor(get, token, router) {
    this.get = get;
    this.token = token;
    this.router = router;
    this.idcollection = -1;
  }
  ngOnInit() {
  }
  // Get folders on cloud
  scanFold(dir) {
    this.dir = dir;
    this.get.scanFolder(dir);
  }
  setIdCollection(e) {
    if (e.target.value != -1 && this.get.collection) {
      this.get.collection.id = e.target.value;
    }
  }
  /** Créer une nouvelle collection ou en mettre une à jour */
  setCollection() {
    console.log(this.get.collection);
  }
  /** Naviguer vers le mappage des métadonnées */
  goToMapping() {
    this.router.navigate(["intranet", "mapping"]);
  }
  static {
    this.\u0275fac = function ScanComponent_Factory(__ngFactoryType__) {
      return new (__ngFactoryType__ || _ScanComponent)(\u0275\u0275directiveInject(CloudGetApiService), \u0275\u0275directiveInject(TokenService), \u0275\u0275directiveInject(Router));
    };
  }
  static {
    this.\u0275cmp = /* @__PURE__ */ \u0275\u0275defineComponent({ type: _ScanComponent, selectors: [["app-scan"]], standalone: false, decls: 23, vars: 3, consts: [["f", "ngForm"], [1, "screen", "triple"], [1, "left-panel"], [3, "click"], [1, "selection"], [1, "mapping-cta"], ["mat-raised-button", "", "color", "accent", 3, "click"], [1, "mapping-hint"], [3, "ngModelChange", "change", "ngModel"], ["value", "-1"], [3, "value"], [3, "submit"], ["name", "title", "required", "", "placeholder", "Titre de la collection", 3, "ngModelChange", "ngModel"], ["name", "alias", "required", "", "placeholder", "Pas d'espaces ni de caract\xE8res sp\xE9ciaux", 3, "ngModelChange", "ngModel"], ["name", "setname", "required", "", "placeholder", "Pas d'espaces ni de caract\xE8res sp\xE9ciaux", 3, "ngModelChange", "ngModel"], ["name", "description", "placeholder", "Pas d'espaces ni de caract\xE8res sp\xE9ciaux", 3, "ngModelChange", "ngModel"], ["name", "mediatype", 3, "ngModelChange", "ngModel"], ["value", "images"], ["value", "multimedia"], ["name", "creator", "required", "", "placeholder", "Pas d'espaces ni de caract\xE8res sp\xE9ciaux", 3, "ngModelChange", "ngModel"], ["name", "funds", "placeholder", "Pas d'espaces ni de caract\xE8res sp\xE9ciaux", 3, "ngModelChange", "ngModel"], ["type", "submit", "value", "Cr\xE9er la collection", 3, "disabled"], ["type", "submit", "value", "Mettre \xE0 jour la collection", 3, "disabled"], ["type", "reset", "value", "Annuler"]], template: function ScanComponent_Template(rf, ctx) {
      if (rf & 1) {
        \u0275\u0275elementStart(0, "section", 1)(1, "aside", 2)(2, "header")(3, "h1");
        \u0275\u0275text(4, "Scanner des SETs de donn\xE9es");
        \u0275\u0275elementEnd();
        \u0275\u0275elementStart(5, "p");
        \u0275\u0275text(6, "Cliquez sur 'Scanner les dossiers' pour \xE9tablir la liste des SETs disponibles sur votre serveur de donn\xE9es.");
        \u0275\u0275elementEnd()();
        \u0275\u0275elementStart(7, "button", 3);
        \u0275\u0275listener("click", function ScanComponent_Template_button_click_7_listener() {
          return ctx.get.getFolders();
        });
        \u0275\u0275text(8, "Scanner les dossiers");
        \u0275\u0275elementEnd();
        \u0275\u0275elementStart(9, "ul");
        \u0275\u0275repeaterCreate(10, ScanComponent_For_11_Template, 2, 1, "li", null, \u0275\u0275repeaterTrackByIdentity);
        \u0275\u0275elementEnd()();
        \u0275\u0275elementStart(12, "section")(13, "header")(14, "h2");
        \u0275\u0275text(15);
        \u0275\u0275elementEnd();
        \u0275\u0275elementStart(16, "p");
        \u0275\u0275text(17, "Ces donn\xE9es sont extraites des m\xE9dias et class\xE9es en pr\xE9fixes correspondant \xE0 des espaces de noms sur les m\xE9tadonn\xE9es saisies.");
        \u0275\u0275elementEnd();
        \u0275\u0275elementStart(18, "p");
        \u0275\u0275text(19, "Les pr\xE9fixes organisent les donn\xE9es en espaces de noms pour leur exploitation et leur moissonnage.");
        \u0275\u0275elementEnd()();
        \u0275\u0275conditionalCreate(20, ScanComponent_Conditional_20_Template, 6, 1, "article");
        \u0275\u0275elementEnd();
        \u0275\u0275elementStart(21, "aside");
        \u0275\u0275conditionalCreate(22, ScanComponent_Conditional_22_Template, 12, 2, "section", 4);
        \u0275\u0275elementEnd()();
      }
      if (rf & 2) {
        \u0275\u0275advance(10);
        \u0275\u0275repeater(ctx.get.scannedFolders);
        \u0275\u0275advance(5);
        \u0275\u0275textInterpolate1("Informations sur le SET choisi ", "(" + ctx.dir + ")");
        \u0275\u0275advance(5);
        \u0275\u0275conditional(ctx.get.scannedData ? 20 : -1);
        \u0275\u0275advance(2);
        \u0275\u0275conditional(ctx.get.scannedData ? 22 : -1);
      }
    }, dependencies: [MatExpansionPanel, MatExpansionPanelHeader, MatExpansionPanelTitle, MatExpansionPanelDescription, MatIcon, MatButton, \u0275NgNoValidate, NgSelectOption, \u0275NgSelectMultipleOption, DefaultValueAccessor, SelectControlValueAccessor, NgControlStatus, NgControlStatusGroup, RequiredValidator, NgModel, NgForm, KeyValuePipe], styles: ["\naside[_ngcontent-%COMP%]    > section[_ngcontent-%COMP%] {\n  flex-flow: column nowrap;\n}\n.mapping-cta[_ngcontent-%COMP%] {\n  display: flex;\n  align-items: center;\n  gap: 1rem;\n  padding: 1rem;\n  margin-bottom: 1rem;\n  background: #e8eaf6;\n  border-radius: 8px;\n  border-left: 4px solid #3f51b5;\n}\n.mapping-cta[_ngcontent-%COMP%]   .mapping-hint[_ngcontent-%COMP%] {\n  color: #555;\n  font-size: 0.85rem;\n}\n/*# sourceMappingURL=scan.component.css.map */"], changeDetection: 1 });
  }
};
(() => {
  (typeof ngDevMode === "undefined" || ngDevMode) && setClassMetadata(ScanComponent, [{
    type: Component,
    args: [{ selector: "app-scan", changeDetection: ChangeDetectionStrategy.Default, standalone: false, template: `<section class="screen triple">
  <!-- <aside class="left-panel" [@openCloseLeftPanel]="leftPanelIsOpen ? 'open' : 'closed' "> -->
  <aside class="left-panel">
    <header>
      <h1>Scanner des SETs de donn\xE9es</h1>
      <p>Cliquez sur 'Scanner les dossiers' pour \xE9tablir la liste des SETs disponibles sur votre serveur de donn\xE9es.</p>
    </header>
    <button (click)="get.getFolders()">Scanner les dossiers</button>
    <ul>
      @for (fold of get.scannedFolders; track fold) {
      <li (click)="scanFold(fold) ">
        {{ fold }}
        <!-- <mat-icon matTooltip="Afficher les s\xE9ries" *ngIf="collection.series" (click)="toggleSeries('series_'+collection._id)">keyboard_arrow_down</mat-icon> -->
      </li>
      }
    </ul>
  </aside>
  <section>
    <header>
      <h2>Informations sur le SET choisi {{ '('+dir+')' }}</h2>
      <p>Ces donn\xE9es sont extraites des m\xE9dias et class\xE9es en pr\xE9fixes correspondant \xE0 des espaces de noms sur les
        m\xE9tadonn\xE9es saisies.</p>
      <p>Les pr\xE9fixes organisent les donn\xE9es en espaces
        de noms pour leur exploitation et leur moissonnage.</p>
    </header>
    @if (get.scannedData) {
    <article>
      <h3>Notices scann\xE9es</h3>

      <!-- Bouton vers le mappage -->
      @if (get.scannedData.length > 0) {
      <div class="mapping-cta">
        <button mat-raised-button color="accent" (click)="goToMapping()">
          <mat-icon>auto_fix_high</mat-icon>
          Voir le mappage des m\xE9tadonn\xE9es
        </button>
        <span class="mapping-hint">Visualisez et validez les correspondances XMP \u2192 Nemateria</span>
      </div>
      }

      @for (doc of get.scannedData; track doc; let i = $index) {
      <mat-expansion-panel>
        <mat-expansion-panel-header>
          <mat-panel-title>{{ i + 1}}</mat-panel-title>
          <mat-panel-description>{{ doc.idnotice }} @if(doc.dc){ {{ doc.dc.title }} }</mat-panel-description>
        </mat-expansion-panel-header>
        @if (doc.dc) {
        <ul>
          @for (dc of doc.dc | keyvalue; track dc) {
          <li>{{ dc.key }} : {{ dc.value }}</li>
          }
        </ul>
        }
        @if (doc.nema) {
        <ul>
          @for (nema of doc.nema | keyvalue; track nema) {
          <li>{{ nema.key }} : {{ nema.value }}</li>
          }
        </ul>
        }
        @if (doc.media) {
        <ul>
          @for (med of doc.media | keyvalue; track med) {
          <li>{{ med.key }} : {{ med.value }}</li>
          }
        </ul>
        }
      </mat-expansion-panel>
      }
    </article>
    }
  </section>
  <aside>
    @if (get.scannedData) {
    <section class="selection">
      <h2>Cr\xE9er ou mettre \xE0 jour une collection \xE0 partir de ces donn\xE9es</h2>
      <article>
        <p>Vous pouvez choisir l'option 'Cr\xE9er une nouvelle collection' ou s\xE9lectionner une collection existante pour la
          mettre \xE0 jour.</p>
        <select [(ngModel)]="idcollection" (change)="setIdCollection($event)">
          <option value=-1>Cr\xE9er une nouvelle collection</option>
          @for (c of get.collections; track c; let i = $index) {
          <option [value]="i">Mettre \xE0 jour la collection : {{ c.titre }}</option>
          }
        </select>
        @if(get.scannedCollection){
        <form (submit)="get.sendCloudNotices()" #f="ngForm">
          <label>Titre *</label>
          <input name="title" required [(ngModel)]="get.scannedCollection.titre" placeholder="Titre de la collection">
          <label>Alias *</label>
          <input name="alias" required [(ngModel)]="get.scannedCollection.alias"
            placeholder="Pas d'espaces ni de caract\xE8res sp\xE9ciaux">
          <label>Set *</label>
          <input name="setname" required [(ngModel)]="get.scannedCollection.setname"
            placeholder="Pas d'espaces ni de caract\xE8res sp\xE9ciaux">
          <label>Description</label>
          <input name="description" [(ngModel)]="get.scannedCollection.description"
            placeholder="Pas d'espaces ni de caract\xE8res sp\xE9ciaux">
          <label>Type *</label>
          <select name="mediatype" [(ngModel)]="get.scannedCollection.type">
            <option value="images">Images</option>
            <option value="multimedia">Multim\xE9dia</option>
          </select>
          <label>Cr\xE9ateur</label>
          <input name="creator" required [(ngModel)]="get.scannedCollection.createur"
            placeholder="Pas d'espaces ni de caract\xE8res sp\xE9ciaux">
          <label>Fonds</label>
          <input name="funds" [(ngModel)]="get.scannedCollection.fonds"
            placeholder="Pas d'espaces ni de caract\xE8res sp\xE9ciaux">
          <label>Langue {{ get.scannedCollection.lang }}</label>
          <!-- <select name="lang" [(ngModel)]="get.scannedCollection.lang">
          <option value="fr_FR">Fran\xE7ais</option>
          <option value="en_UK">Anglais</option>
          <option value="de_DE">Allemand</option>
          <option value="oc_OC">Occitan</option>
        </select> -->
          <label>S\xE9ries</label>
          <ul>
            @for (s of get.scannedCollection.series; track s) {
            <li> {{ s }} </li>
            }
          </ul>
          <!-- <input name="seres" [(ngModel)]="get.scannedCollection.series" placeholder="S\xE9par\xE9es par des virgules"> -->
          <div>
            @if (!get.scannedCollection.id) {
            <input type="submit" value="Cr\xE9er la collection" [disabled]="f.invalid">
            }
            @if (get.scannedCollection.id) {
            <input type="submit" value="Mettre \xE0 jour la collection" [disabled]="f.invalid">
            }
            <input type="reset" value="Annuler">
          </div>
        </form>
        }
      </article>
      <!-- <article *ngIf="get.scannedData">
    <div></div>
  </article> -->
    </section>
    }
  </aside>
</section>`, styles: ["/* src/app/intranet/scan/scan.component.css */\naside > section {\n  flex-flow: column nowrap;\n}\n.mapping-cta {\n  display: flex;\n  align-items: center;\n  gap: 1rem;\n  padding: 1rem;\n  margin-bottom: 1rem;\n  background: #e8eaf6;\n  border-radius: 8px;\n  border-left: 4px solid #3f51b5;\n}\n.mapping-cta .mapping-hint {\n  color: #555;\n  font-size: 0.85rem;\n}\n/*# sourceMappingURL=scan.component.css.map */\n"] }]
  }], () => [{ type: CloudGetApiService }, { type: TokenService }, { type: Router }], null);
})();
(() => {
  (typeof ngDevMode === "undefined" || ngDevMode) && \u0275setClassDebugInfo(ScanComponent, { className: "ScanComponent", filePath: "src/app/intranet/scan/scan.component.ts", lineNumber: 14 });
})();

// src/app/intranet/systeme/services/mapping-api.service.ts
var MappingApiService = class _MappingApiService {
  constructor() {
    this.http = inject(HttpClient);
    this.apiBase = environment.apiUrl;
    this.loading = signal(
      false,
      ...ngDevMode ? [{ debugName: "loading" }] : (
        /* istanbul ignore next */
        []
      )
    );
    this.proposals = [];
    this.generateResult = null;
    this.batchGenerateResult = null;
    this.rules = [];
  }
  /** Génère les propositions de mappage pour une notice */
  generateForNotice(noticeId) {
    return this.http.post(`${this.apiBase}/mapping/generate/${noticeId}`, {});
  }
  /** Génère les propositions en lot (par IDs ou par collection) */
  generateBatch(params) {
    return this.http.post(`${this.apiBase}/mapping/generate/batch`, params);
  }
  /** Liste les propositions de mappage avec filtres */
  getProposals(filters) {
    let params = new HttpParams();
    if (filters) {
      Object.entries(filters).forEach(([key, value]) => {
        if (value !== void 0 && value !== null && value !== "") {
          params = params.set(key, String(value));
        }
      });
    }
    return this.http.get(`${this.apiBase}/mapping/proposals`, { params });
  }
  /** Détail d'une proposition */
  getProposal(id) {
    return this.http.get(`${this.apiBase}/mapping/proposals/${id}`);
  }
  /** Accepter une proposition */
  acceptProposal(id) {
    return this.http.put(`${this.apiBase}/mapping/proposals/${id}/accept`, {});
  }
  /** Rejeter une proposition */
  rejectProposal(id) {
    return this.http.put(`${this.apiBase}/mapping/proposals/${id}/reject`, {});
  }
  /** Accepter/rejeter en lot */
  batchAction(params) {
    return this.http.put(`${this.apiBase}/mapping/proposals/batch`, params);
  }
  /** Appliquer les propositions acceptées à une notice */
  applyToNotice(noticeId) {
    return this.http.post(`${this.apiBase}/mapping/apply/${noticeId}`, {});
  }
  /** Appliquer en lot */
  applyBatch(params) {
    return this.http.post(`${this.apiBase}/mapping/apply/batch`, params);
  }
  /** Récupérer les règles de validation */
  getRules() {
    return this.http.get(`${this.apiBase}/mapping/rules`);
  }
  static {
    this.\u0275fac = function MappingApiService_Factory(__ngFactoryType__) {
      return new (__ngFactoryType__ || _MappingApiService)();
    };
  }
  static {
    this.\u0275prov = /* @__PURE__ */ \u0275\u0275defineInjectable({ token: _MappingApiService, factory: _MappingApiService.\u0275fac, providedIn: "root" });
  }
};
(() => {
  (typeof ngDevMode === "undefined" || ngDevMode) && setClassMetadata(MappingApiService, [{
    type: Injectable,
    args: [{ providedIn: "root" }]
  }], null, null);
})();

// src/app/intranet/systeme/pipes/proposal-pending-count.pipe.ts
var ProposalPendingCountPipe = class _ProposalPendingCountPipe {
  transform(proposals) {
    return proposals.filter((p) => p.status === "pending").length;
  }
  static {
    this.\u0275fac = function ProposalPendingCountPipe_Factory(__ngFactoryType__) {
      return new (__ngFactoryType__ || _ProposalPendingCountPipe)();
    };
  }
  static {
    this.\u0275pipe = /* @__PURE__ */ \u0275\u0275definePipe({ name: "proposalPendingCount", type: _ProposalPendingCountPipe, pure: true, standalone: false });
  }
};
(() => {
  (typeof ngDevMode === "undefined" || ngDevMode) && setClassMetadata(ProposalPendingCountPipe, [{
    type: Pipe,
    args: [{ name: "proposalPendingCount", standalone: false }]
  }], null, null);
})();

// src/app/intranet/mapping/mapping.component.ts
var _forTrack0 = ($index, $item) => $item.key;
var _forTrack1 = ($index, $item) => $item.id;
function MappingComponent_Conditional_17_Template(rf, ctx) {
  if (rf & 1) {
    \u0275\u0275elementStart(0, "div", 8)(1, "mat-icon");
    \u0275\u0275text(2);
    \u0275\u0275elementEnd();
    \u0275\u0275elementStart(3, "span");
    \u0275\u0275text(4);
    \u0275\u0275elementEnd()();
  }
  if (rf & 2) {
    const ctx_r0 = \u0275\u0275nextContext();
    \u0275\u0275classMap(ctx_r0.feedbackType);
    \u0275\u0275advance(2);
    \u0275\u0275textInterpolate(ctx_r0.feedbackType === "success" ? "check_circle" : "error");
    \u0275\u0275advance(2);
    \u0275\u0275textInterpolate(ctx_r0.feedback);
  }
}
function MappingComponent_Conditional_18_Template(rf, ctx) {
  if (rf & 1) {
    \u0275\u0275elementStart(0, "div", 5);
    \u0275\u0275element(1, "mat-spinner", 9);
    \u0275\u0275elementStart(2, "span");
    \u0275\u0275text(3, "Traitement en cours...");
    \u0275\u0275elementEnd()();
  }
}
function MappingComponent_Conditional_19_Conditional_5_Template(rf, ctx) {
  if (rf & 1) {
    const _r2 = \u0275\u0275getCurrentView();
    \u0275\u0275elementStart(0, "div", 12)(1, "mat-icon");
    \u0275\u0275text(2, "folder_open");
    \u0275\u0275elementEnd();
    \u0275\u0275elementStart(3, "span");
    \u0275\u0275text(4, "Collection : ");
    \u0275\u0275elementStart(5, "strong");
    \u0275\u0275text(6);
    \u0275\u0275elementEnd()();
    \u0275\u0275elementStart(7, "span", 13);
    \u0275\u0275text(8);
    \u0275\u0275elementEnd()();
    \u0275\u0275elementStart(9, "button", 14);
    \u0275\u0275listener("click", function MappingComponent_Conditional_19_Conditional_5_Template_button_click_9_listener() {
      \u0275\u0275restoreView(_r2);
      const ctx_r0 = \u0275\u0275nextContext(2);
      return \u0275\u0275resetView(ctx_r0.generateFromScannedData());
    });
    \u0275\u0275elementStart(10, "mat-icon");
    \u0275\u0275text(11, "auto_fix_high");
    \u0275\u0275elementEnd();
    \u0275\u0275text(12, " G\xE9n\xE9rer les propositions de mappage ");
    \u0275\u0275elementEnd();
  }
  if (rf & 2) {
    const ctx_r0 = \u0275\u0275nextContext(2);
    \u0275\u0275advance(6);
    \u0275\u0275textInterpolate(ctx_r0.get.scannedCollection.titre || ctx_r0.get.scannedCollection.alias);
    \u0275\u0275advance(2);
    \u0275\u0275textInterpolate1("(", ctx_r0.get.notices.length, " notices scann\xE9es)");
    \u0275\u0275advance();
    \u0275\u0275property("disabled", ctx_r0.mapping.loading());
  }
}
function MappingComponent_Conditional_19_Conditional_6_Template(rf, ctx) {
  if (rf & 1) {
    \u0275\u0275elementStart(0, "div", 10)(1, "mat-icon");
    \u0275\u0275text(2, "info");
    \u0275\u0275elementEnd();
    \u0275\u0275elementStart(3, "p");
    \u0275\u0275text(4, "Scannez d'abord un dossier de donn\xE9es depuis l'onglet ");
    \u0275\u0275elementStart(5, "strong");
    \u0275\u0275text(6, "Scanner");
    \u0275\u0275elementEnd();
    \u0275\u0275text(7, " pour pouvoir g\xE9n\xE9rer les propositions.");
    \u0275\u0275elementEnd()();
  }
}
function MappingComponent_Conditional_19_Conditional_7_Conditional_29_Template(rf, ctx) {
  if (rf & 1) {
    const _r3 = \u0275\u0275getCurrentView();
    \u0275\u0275elementStart(0, "button", 23);
    \u0275\u0275listener("click", function MappingComponent_Conditional_19_Conditional_7_Conditional_29_Template_button_click_0_listener() {
      \u0275\u0275restoreView(_r3);
      const ctx_r0 = \u0275\u0275nextContext(3);
      ctx_r0.step = "review";
      return \u0275\u0275resetView(ctx_r0.loadProposals());
    });
    \u0275\u0275elementStart(1, "mat-icon");
    \u0275\u0275text(2, "rate_review");
    \u0275\u0275elementEnd();
    \u0275\u0275text(3);
    \u0275\u0275elementEnd();
  }
  if (rf & 2) {
    const ctx_r0 = \u0275\u0275nextContext(3);
    \u0275\u0275advance(3);
    \u0275\u0275textInterpolate1(" Passer \xE0 la revue (", ctx_r0.batchResult.total_pending, " en attente) ");
  }
}
function MappingComponent_Conditional_19_Conditional_7_Template(rf, ctx) {
  if (rf & 1) {
    \u0275\u0275elementStart(0, "div", 11)(1, "h4");
    \u0275\u0275text(2, "R\xE9sum\xE9 de la g\xE9n\xE9ration");
    \u0275\u0275elementEnd();
    \u0275\u0275elementStart(3, "div", 15)(4, "div", 16)(5, "span", 17);
    \u0275\u0275text(6);
    \u0275\u0275elementEnd();
    \u0275\u0275elementStart(7, "span", 18);
    \u0275\u0275text(8, "Notices trait\xE9es");
    \u0275\u0275elementEnd()();
    \u0275\u0275elementStart(9, "div", 16)(10, "span", 17);
    \u0275\u0275text(11);
    \u0275\u0275elementEnd();
    \u0275\u0275elementStart(12, "span", 18);
    \u0275\u0275text(13, "Propositions g\xE9n\xE9r\xE9es");
    \u0275\u0275elementEnd()();
    \u0275\u0275elementStart(14, "div", 19)(15, "span", 17);
    \u0275\u0275text(16);
    \u0275\u0275elementEnd();
    \u0275\u0275elementStart(17, "span", 18);
    \u0275\u0275text(18, "Auto-accept\xE9es");
    \u0275\u0275elementEnd()();
    \u0275\u0275elementStart(19, "div", 20)(20, "span", 17);
    \u0275\u0275text(21);
    \u0275\u0275elementEnd();
    \u0275\u0275elementStart(22, "span", 18);
    \u0275\u0275text(23, "En attente de revue");
    \u0275\u0275elementEnd()();
    \u0275\u0275elementStart(24, "div", 21)(25, "span", 17);
    \u0275\u0275text(26);
    \u0275\u0275elementEnd();
    \u0275\u0275elementStart(27, "span", 18);
    \u0275\u0275text(28, "Auto-rejet\xE9es");
    \u0275\u0275elementEnd()()();
    \u0275\u0275conditionalCreate(29, MappingComponent_Conditional_19_Conditional_7_Conditional_29_Template, 4, 1, "button", 22);
    \u0275\u0275elementEnd();
  }
  if (rf & 2) {
    const ctx_r0 = \u0275\u0275nextContext(2);
    \u0275\u0275advance(6);
    \u0275\u0275textInterpolate(ctx_r0.batchResult.processed);
    \u0275\u0275advance(5);
    \u0275\u0275textInterpolate(ctx_r0.batchResult.total_generated);
    \u0275\u0275advance(5);
    \u0275\u0275textInterpolate(ctx_r0.batchResult.total_auto_accepted);
    \u0275\u0275advance(5);
    \u0275\u0275textInterpolate(ctx_r0.batchResult.total_pending);
    \u0275\u0275advance(5);
    \u0275\u0275textInterpolate(ctx_r0.batchResult.total_auto_rejected);
    \u0275\u0275advance(3);
    \u0275\u0275conditional(ctx_r0.batchResult.total_pending > 0 ? 29 : -1);
  }
}
function MappingComponent_Conditional_19_Template(rf, ctx) {
  if (rf & 1) {
    \u0275\u0275elementStart(0, "section", 6)(1, "h3");
    \u0275\u0275text(2, "G\xE9n\xE9rer les propositions de mappage");
    \u0275\u0275elementEnd();
    \u0275\u0275elementStart(3, "p");
    \u0275\u0275text(4, " Lancez l'analyse des m\xE9tadonn\xE9es XMP pour g\xE9n\xE9rer automatiquement des propositions de mappage vers les champs Nemateria. Les r\xE8gles de validation automatique seront appliqu\xE9es. ");
    \u0275\u0275elementEnd();
    \u0275\u0275conditionalCreate(5, MappingComponent_Conditional_19_Conditional_5_Template, 13, 3)(6, MappingComponent_Conditional_19_Conditional_6_Template, 8, 0, "div", 10);
    \u0275\u0275conditionalCreate(7, MappingComponent_Conditional_19_Conditional_7_Template, 30, 6, "div", 11);
    \u0275\u0275elementEnd();
  }
  if (rf & 2) {
    const ctx_r0 = \u0275\u0275nextContext();
    \u0275\u0275advance(5);
    \u0275\u0275conditional(ctx_r0.get.scannedCollection && ctx_r0.get.scannedCollection.alias ? 5 : 6);
    \u0275\u0275advance(2);
    \u0275\u0275conditional(ctx_r0.batchResult ? 7 : -1);
  }
}
function MappingComponent_Conditional_20_Conditional_37_Template(rf, ctx) {
  if (rf & 1) {
    \u0275\u0275text(0);
  }
  if (rf & 2) {
    const ctx_r0 = \u0275\u0275nextContext(2);
    \u0275\u0275textInterpolate1(" ", ctx_r0.selectedCount, " s\xE9lectionn\xE9e(s) ");
  }
}
function MappingComponent_Conditional_20_Conditional_50_Template(rf, ctx) {
  if (rf & 1) {
    \u0275\u0275elementStart(0, "div", 10)(1, "mat-icon");
    \u0275\u0275text(2, "inbox");
    \u0275\u0275elementEnd();
    \u0275\u0275elementStart(3, "p");
    \u0275\u0275text(4, "Aucune proposition ne correspond aux filtres s\xE9lectionn\xE9s.");
    \u0275\u0275elementEnd()();
  }
}
function MappingComponent_Conditional_20_For_52_For_27_Conditional_13_For_1_Template(rf, ctx) {
  if (rf & 1) {
    \u0275\u0275elementStart(0, "mat-chip");
    \u0275\u0275text(1);
    \u0275\u0275elementEnd();
  }
  if (rf & 2) {
    const v_r7 = ctx.$implicit;
    \u0275\u0275advance();
    \u0275\u0275textInterpolate(v_r7);
  }
}
function MappingComponent_Conditional_20_For_52_For_27_Conditional_13_Template(rf, ctx) {
  if (rf & 1) {
    \u0275\u0275repeaterCreate(0, MappingComponent_Conditional_20_For_52_For_27_Conditional_13_For_1_Template, 2, 1, "mat-chip", null, \u0275\u0275repeaterTrackByIdentity);
  }
  if (rf & 2) {
    const proposal_r6 = \u0275\u0275nextContext().$implicit;
    \u0275\u0275repeater(proposal_r6.proposed_value);
  }
}
function MappingComponent_Conditional_20_For_52_For_27_Conditional_14_Template(rf, ctx) {
  if (rf & 1) {
    \u0275\u0275elementStart(0, "span");
    \u0275\u0275text(1);
    \u0275\u0275elementEnd();
  }
  if (rf & 2) {
    const proposal_r6 = \u0275\u0275nextContext().$implicit;
    \u0275\u0275advance();
    \u0275\u0275textInterpolate(proposal_r6.proposed_value);
  }
}
function MappingComponent_Conditional_20_For_52_For_27_Conditional_21_Template(rf, ctx) {
  if (rf & 1) {
    \u0275\u0275elementStart(0, "mat-icon", 52);
    \u0275\u0275text(1, "smart_toy");
    \u0275\u0275elementEnd();
  }
}
function MappingComponent_Conditional_20_For_52_For_27_Conditional_23_Template(rf, ctx) {
  if (rf & 1) {
    const _r8 = \u0275\u0275getCurrentView();
    \u0275\u0275elementStart(0, "button", 54);
    \u0275\u0275listener("click", function MappingComponent_Conditional_20_For_52_For_27_Conditional_23_Template_button_click_0_listener() {
      \u0275\u0275restoreView(_r8);
      const proposal_r6 = \u0275\u0275nextContext().$implicit;
      const ctx_r0 = \u0275\u0275nextContext(3);
      return \u0275\u0275resetView(ctx_r0.acceptOne(proposal_r6));
    });
    \u0275\u0275elementStart(1, "mat-icon");
    \u0275\u0275text(2, "check_circle");
    \u0275\u0275elementEnd()();
    \u0275\u0275elementStart(3, "button", 55);
    \u0275\u0275listener("click", function MappingComponent_Conditional_20_For_52_For_27_Conditional_23_Template_button_click_3_listener() {
      \u0275\u0275restoreView(_r8);
      const proposal_r6 = \u0275\u0275nextContext().$implicit;
      const ctx_r0 = \u0275\u0275nextContext(3);
      return \u0275\u0275resetView(ctx_r0.rejectOne(proposal_r6));
    });
    \u0275\u0275elementStart(4, "mat-icon");
    \u0275\u0275text(5, "cancel");
    \u0275\u0275elementEnd()();
  }
}
function MappingComponent_Conditional_20_For_52_For_27_Template(rf, ctx) {
  if (rf & 1) {
    const _r5 = \u0275\u0275getCurrentView();
    \u0275\u0275elementStart(0, "tr")(1, "td", 43)(2, "mat-checkbox", 45);
    \u0275\u0275twoWayListener("ngModelChange", function MappingComponent_Conditional_20_For_52_For_27_Template_mat_checkbox_ngModelChange_2_listener($event) {
      const proposal_r6 = \u0275\u0275restoreView(_r5).$implicit;
      \u0275\u0275twoWayBindingSet(proposal_r6.selected, $event) || (proposal_r6.selected = $event);
      return \u0275\u0275resetView($event);
    });
    \u0275\u0275elementEnd();
    \u0275\u0275controlCreate();
    \u0275\u0275elementEnd();
    \u0275\u0275elementStart(3, "td", 46)(4, "strong");
    \u0275\u0275text(5);
    \u0275\u0275elementEnd()();
    \u0275\u0275elementStart(6, "td", 47)(7, "mat-chip-set")(8, "mat-chip");
    \u0275\u0275text(9);
    \u0275\u0275elementEnd()();
    \u0275\u0275elementStart(10, "span", 48);
    \u0275\u0275text(11);
    \u0275\u0275elementEnd()();
    \u0275\u0275elementStart(12, "td", 49);
    \u0275\u0275conditionalCreate(13, MappingComponent_Conditional_20_For_52_For_27_Conditional_13_Template, 2, 0)(14, MappingComponent_Conditional_20_For_52_For_27_Conditional_14_Template, 2, 1, "span");
    \u0275\u0275elementEnd();
    \u0275\u0275elementStart(15, "td")(16, "span", 50);
    \u0275\u0275text(17);
    \u0275\u0275elementEnd()();
    \u0275\u0275elementStart(18, "td")(19, "span", 51);
    \u0275\u0275text(20);
    \u0275\u0275elementEnd();
    \u0275\u0275conditionalCreate(21, MappingComponent_Conditional_20_For_52_For_27_Conditional_21_Template, 2, 0, "mat-icon", 52);
    \u0275\u0275elementEnd();
    \u0275\u0275elementStart(22, "td", 53);
    \u0275\u0275conditionalCreate(23, MappingComponent_Conditional_20_For_52_For_27_Conditional_23_Template, 6, 0);
    \u0275\u0275elementEnd()();
  }
  if (rf & 2) {
    const proposal_r6 = ctx.$implicit;
    const ctx_r0 = \u0275\u0275nextContext(3);
    \u0275\u0275classMap(ctx_r0.statusClass(proposal_r6.status));
    \u0275\u0275advance(2);
    \u0275\u0275twoWayProperty("ngModel", proposal_r6.selected);
    \u0275\u0275property("disabled", proposal_r6.status !== "pending");
    \u0275\u0275control();
    \u0275\u0275advance(3);
    \u0275\u0275textInterpolate(proposal_r6.nema_field);
    \u0275\u0275advance(4);
    \u0275\u0275textInterpolate(proposal_r6.source_namespace);
    \u0275\u0275advance(2);
    \u0275\u0275textInterpolate(ctx_r0.formatSource(proposal_r6.source));
    \u0275\u0275advance(2);
    \u0275\u0275conditional(ctx_r0.isArray(proposal_r6.proposed_value) ? 13 : 14);
    \u0275\u0275advance(3);
    \u0275\u0275classMap("quality-" + proposal_r6.quality);
    \u0275\u0275advance();
    \u0275\u0275textInterpolate1(" ", ctx_r0.qualityLabel(proposal_r6.quality), " ");
    \u0275\u0275advance(2);
    \u0275\u0275classMap(ctx_r0.statusClass(proposal_r6.status));
    \u0275\u0275advance();
    \u0275\u0275textInterpolate1(" ", proposal_r6.status === "pending" ? "En attente" : proposal_r6.status === "accepted" ? "Accept\xE9e" : "Rejet\xE9e", " ");
    \u0275\u0275advance();
    \u0275\u0275conditional(proposal_r6.auto_validated ? 21 : -1);
    \u0275\u0275advance(2);
    \u0275\u0275conditional(proposal_r6.status === "pending" ? 23 : -1);
  }
}
function MappingComponent_Conditional_20_For_52_Template(rf, ctx) {
  if (rf & 1) {
    \u0275\u0275elementStart(0, "mat-expansion-panel", 40)(1, "mat-expansion-panel-header")(2, "mat-panel-title")(3, "mat-icon");
    \u0275\u0275text(4, "description");
    \u0275\u0275elementEnd();
    \u0275\u0275text(5);
    \u0275\u0275elementEnd();
    \u0275\u0275elementStart(6, "mat-panel-description");
    \u0275\u0275text(7);
    \u0275\u0275pipe(8, "proposalPendingCount");
    \u0275\u0275elementEnd()();
    \u0275\u0275elementStart(9, "table", 42)(10, "thead")(11, "tr");
    \u0275\u0275element(12, "th", 43);
    \u0275\u0275elementStart(13, "th");
    \u0275\u0275text(14, "Champ cible (Nema)");
    \u0275\u0275elementEnd();
    \u0275\u0275elementStart(15, "th");
    \u0275\u0275text(16, "Source");
    \u0275\u0275elementEnd();
    \u0275\u0275elementStart(17, "th");
    \u0275\u0275text(18, "Valeur propos\xE9e");
    \u0275\u0275elementEnd();
    \u0275\u0275elementStart(19, "th");
    \u0275\u0275text(20, "Qualit\xE9");
    \u0275\u0275elementEnd();
    \u0275\u0275elementStart(21, "th");
    \u0275\u0275text(22, "Statut");
    \u0275\u0275elementEnd();
    \u0275\u0275elementStart(23, "th");
    \u0275\u0275text(24, "Actions");
    \u0275\u0275elementEnd()()();
    \u0275\u0275elementStart(25, "tbody");
    \u0275\u0275repeaterCreate(26, MappingComponent_Conditional_20_For_52_For_27_Template, 24, 16, "tr", 44, _forTrack1);
    \u0275\u0275elementEnd()()();
  }
  if (rf & 2) {
    const entry_r9 = ctx.$implicit;
    \u0275\u0275advance(5);
    \u0275\u0275textInterpolate1(" Notice #", entry_r9.key, " ");
    \u0275\u0275advance(2);
    \u0275\u0275textInterpolate2(" ", entry_r9.value.length, " proposition(s) \u2014 ", \u0275\u0275pipeBind1(8, 3, entry_r9.value), " en attente ");
    \u0275\u0275advance(19);
    \u0275\u0275repeater(entry_r9.value);
  }
}
function MappingComponent_Conditional_20_Conditional_54_Template(rf, ctx) {
  if (rf & 1) {
    const _r10 = \u0275\u0275getCurrentView();
    \u0275\u0275elementStart(0, "div", 41)(1, "button", 14);
    \u0275\u0275listener("click", function MappingComponent_Conditional_20_Conditional_54_Template_button_click_1_listener() {
      \u0275\u0275restoreView(_r10);
      const ctx_r0 = \u0275\u0275nextContext(2);
      return \u0275\u0275resetView(ctx_r0.applyAccepted());
    });
    \u0275\u0275elementStart(2, "mat-icon");
    \u0275\u0275text(3, "publish");
    \u0275\u0275elementEnd();
    \u0275\u0275text(4, " Appliquer les propositions accept\xE9es aux notices ");
    \u0275\u0275elementEnd();
    \u0275\u0275elementStart(5, "p", 56);
    \u0275\u0275text(6, "Les valeurs accept\xE9es seront \xE9crites dans les m\xE9tadonn\xE9es Nemateria des notices.");
    \u0275\u0275elementEnd()();
  }
  if (rf & 2) {
    const ctx_r0 = \u0275\u0275nextContext(2);
    \u0275\u0275advance();
    \u0275\u0275property("disabled", ctx_r0.mapping.loading());
  }
}
function MappingComponent_Conditional_20_Template(rf, ctx) {
  if (rf & 1) {
    const _r4 = \u0275\u0275getCurrentView();
    \u0275\u0275elementStart(0, "section", 6)(1, "h3");
    \u0275\u0275text(2, "Revue des propositions");
    \u0275\u0275elementEnd();
    \u0275\u0275elementStart(3, "div", 24)(4, "mat-form-field", 25)(5, "mat-label");
    \u0275\u0275text(6, "Statut");
    \u0275\u0275elementEnd();
    \u0275\u0275elementStart(7, "select", 26);
    \u0275\u0275twoWayListener("ngModelChange", function MappingComponent_Conditional_20_Template_select_ngModelChange_7_listener($event) {
      \u0275\u0275restoreView(_r4);
      const ctx_r0 = \u0275\u0275nextContext();
      \u0275\u0275twoWayBindingSet(ctx_r0.filterStatus, $event) || (ctx_r0.filterStatus = $event);
      return \u0275\u0275resetView($event);
    });
    \u0275\u0275listener("change", function MappingComponent_Conditional_20_Template_select_change_7_listener() {
      \u0275\u0275restoreView(_r4);
      const ctx_r0 = \u0275\u0275nextContext();
      return \u0275\u0275resetView(ctx_r0.loadProposals());
    });
    \u0275\u0275elementStart(8, "option", 27);
    \u0275\u0275text(9, "Tous");
    \u0275\u0275elementEnd();
    \u0275\u0275elementStart(10, "option", 28);
    \u0275\u0275text(11, "En attente");
    \u0275\u0275elementEnd();
    \u0275\u0275elementStart(12, "option", 29);
    \u0275\u0275text(13, "Accept\xE9es");
    \u0275\u0275elementEnd();
    \u0275\u0275elementStart(14, "option", 30);
    \u0275\u0275text(15, "Rejet\xE9es");
    \u0275\u0275elementEnd()();
    \u0275\u0275controlCreate();
    \u0275\u0275elementEnd();
    \u0275\u0275elementStart(16, "mat-form-field", 25)(17, "mat-label");
    \u0275\u0275text(18, "Qualit\xE9");
    \u0275\u0275elementEnd();
    \u0275\u0275elementStart(19, "select", 26);
    \u0275\u0275twoWayListener("ngModelChange", function MappingComponent_Conditional_20_Template_select_ngModelChange_19_listener($event) {
      \u0275\u0275restoreView(_r4);
      const ctx_r0 = \u0275\u0275nextContext();
      \u0275\u0275twoWayBindingSet(ctx_r0.filterQuality, $event) || (ctx_r0.filterQuality = $event);
      return \u0275\u0275resetView($event);
    });
    \u0275\u0275listener("change", function MappingComponent_Conditional_20_Template_select_change_19_listener() {
      \u0275\u0275restoreView(_r4);
      const ctx_r0 = \u0275\u0275nextContext();
      return \u0275\u0275resetView(ctx_r0.loadProposals());
    });
    \u0275\u0275elementStart(20, "option", 27);
    \u0275\u0275text(21, "Toutes");
    \u0275\u0275elementEnd();
    \u0275\u0275elementStart(22, "option", 31);
    \u0275\u0275text(23, "Direct");
    \u0275\u0275elementEnd();
    \u0275\u0275elementStart(24, "option", 32);
    \u0275\u0275text(25, "Partiel");
    \u0275\u0275elementEnd()();
    \u0275\u0275controlCreate();
    \u0275\u0275elementEnd();
    \u0275\u0275elementStart(26, "mat-form-field", 25)(27, "mat-label");
    \u0275\u0275text(28, "Champ cible");
    \u0275\u0275elementEnd();
    \u0275\u0275elementStart(29, "input", 33);
    \u0275\u0275twoWayListener("ngModelChange", function MappingComponent_Conditional_20_Template_input_ngModelChange_29_listener($event) {
      \u0275\u0275restoreView(_r4);
      const ctx_r0 = \u0275\u0275nextContext();
      \u0275\u0275twoWayBindingSet(ctx_r0.filterNemaField, $event) || (ctx_r0.filterNemaField = $event);
      return \u0275\u0275resetView($event);
    });
    \u0275\u0275listener("keyup.enter", function MappingComponent_Conditional_20_Template_input_keyup_enter_29_listener() {
      \u0275\u0275restoreView(_r4);
      const ctx_r0 = \u0275\u0275nextContext();
      return \u0275\u0275resetView(ctx_r0.loadProposals());
    });
    \u0275\u0275elementEnd();
    \u0275\u0275controlCreate();
    \u0275\u0275elementEnd();
    \u0275\u0275elementStart(30, "button", 34);
    \u0275\u0275listener("click", function MappingComponent_Conditional_20_Template_button_click_30_listener() {
      \u0275\u0275restoreView(_r4);
      const ctx_r0 = \u0275\u0275nextContext();
      return \u0275\u0275resetView(ctx_r0.loadProposals());
    });
    \u0275\u0275elementStart(31, "mat-icon");
    \u0275\u0275text(32, "refresh");
    \u0275\u0275elementEnd()()();
    \u0275\u0275elementStart(33, "div", 35)(34, "mat-checkbox", 36);
    \u0275\u0275listener("change", function MappingComponent_Conditional_20_Template_mat_checkbox_change_34_listener() {
      \u0275\u0275restoreView(_r4);
      const ctx_r0 = \u0275\u0275nextContext();
      return \u0275\u0275resetView(ctx_r0.toggleSelectAll());
    });
    \u0275\u0275text(35, " Tout s\xE9lectionner ");
    \u0275\u0275elementEnd();
    \u0275\u0275elementStart(36, "span", 37);
    \u0275\u0275conditionalCreate(37, MappingComponent_Conditional_20_Conditional_37_Template, 1, 1);
    \u0275\u0275elementEnd();
    \u0275\u0275elementStart(38, "button", 14);
    \u0275\u0275listener("click", function MappingComponent_Conditional_20_Template_button_click_38_listener() {
      \u0275\u0275restoreView(_r4);
      const ctx_r0 = \u0275\u0275nextContext();
      return \u0275\u0275resetView(ctx_r0.acceptSelected());
    });
    \u0275\u0275elementStart(39, "mat-icon");
    \u0275\u0275text(40, "check");
    \u0275\u0275elementEnd();
    \u0275\u0275text(41, " Accepter la s\xE9lection ");
    \u0275\u0275elementEnd();
    \u0275\u0275elementStart(42, "button", 38);
    \u0275\u0275listener("click", function MappingComponent_Conditional_20_Template_button_click_42_listener() {
      \u0275\u0275restoreView(_r4);
      const ctx_r0 = \u0275\u0275nextContext();
      return \u0275\u0275resetView(ctx_r0.rejectSelected());
    });
    \u0275\u0275elementStart(43, "mat-icon");
    \u0275\u0275text(44, "close");
    \u0275\u0275elementEnd();
    \u0275\u0275text(45, " Rejeter la s\xE9lection ");
    \u0275\u0275elementEnd();
    \u0275\u0275elementStart(46, "button", 39);
    \u0275\u0275listener("click", function MappingComponent_Conditional_20_Template_button_click_46_listener() {
      \u0275\u0275restoreView(_r4);
      const ctx_r0 = \u0275\u0275nextContext();
      return \u0275\u0275resetView(ctx_r0.acceptAll());
    });
    \u0275\u0275elementStart(47, "mat-icon");
    \u0275\u0275text(48, "done_all");
    \u0275\u0275elementEnd();
    \u0275\u0275text(49, " Tout accepter ");
    \u0275\u0275elementEnd()();
    \u0275\u0275conditionalCreate(50, MappingComponent_Conditional_20_Conditional_50_Template, 5, 0, "div", 10);
    \u0275\u0275repeaterCreate(51, MappingComponent_Conditional_20_For_52_Template, 28, 5, "mat-expansion-panel", 40, _forTrack0);
    \u0275\u0275pipe(53, "keyvalue");
    \u0275\u0275conditionalCreate(54, MappingComponent_Conditional_20_Conditional_54_Template, 7, 1, "div", 41);
    \u0275\u0275elementEnd();
  }
  if (rf & 2) {
    const ctx_r0 = \u0275\u0275nextContext();
    \u0275\u0275advance(7);
    \u0275\u0275twoWayProperty("ngModel", ctx_r0.filterStatus);
    \u0275\u0275control();
    \u0275\u0275advance(12);
    \u0275\u0275twoWayProperty("ngModel", ctx_r0.filterQuality);
    \u0275\u0275control();
    \u0275\u0275advance(10);
    \u0275\u0275twoWayProperty("ngModel", ctx_r0.filterNemaField);
    \u0275\u0275control();
    \u0275\u0275advance(5);
    \u0275\u0275property("checked", ctx_r0.allSelected);
    \u0275\u0275advance(3);
    \u0275\u0275conditional(ctx_r0.selectedCount > 0 ? 37 : -1);
    \u0275\u0275advance();
    \u0275\u0275property("disabled", ctx_r0.selectedCount === 0);
    \u0275\u0275advance(4);
    \u0275\u0275property("disabled", ctx_r0.selectedCount === 0);
    \u0275\u0275advance(8);
    \u0275\u0275conditional(ctx_r0.mapping.proposals.length === 0 && !ctx_r0.mapping.loading() ? 50 : -1);
    \u0275\u0275advance();
    \u0275\u0275repeater(\u0275\u0275pipeBind1(53, 9, ctx_r0.proposalsByNotice));
    \u0275\u0275advance(3);
    \u0275\u0275conditional(ctx_r0.mapping.proposals.length > 0 ? 54 : -1);
  }
}
function MappingComponent_Conditional_21_Template(rf, ctx) {
  if (rf & 1) {
    const _r11 = \u0275\u0275getCurrentView();
    \u0275\u0275elementStart(0, "section", 7)(1, "mat-icon", 57);
    \u0275\u0275text(2, "task_alt");
    \u0275\u0275elementEnd();
    \u0275\u0275elementStart(3, "h3");
    \u0275\u0275text(4, "Mappage appliqu\xE9 avec succ\xE8s");
    \u0275\u0275elementEnd();
    \u0275\u0275elementStart(5, "p");
    \u0275\u0275text(6, "Les m\xE9tadonn\xE9es accept\xE9es ont \xE9t\xE9 \xE9crites dans les notices de la collection.");
    \u0275\u0275elementEnd();
    \u0275\u0275elementStart(7, "div", 58)(8, "button", 59);
    \u0275\u0275listener("click", function MappingComponent_Conditional_21_Template_button_click_8_listener() {
      \u0275\u0275restoreView(_r11);
      const ctx_r0 = \u0275\u0275nextContext();
      ctx_r0.step = "review";
      return \u0275\u0275resetView(ctx_r0.loadProposals());
    });
    \u0275\u0275elementStart(9, "mat-icon");
    \u0275\u0275text(10, "visibility");
    \u0275\u0275elementEnd();
    \u0275\u0275text(11, " Revoir les propositions ");
    \u0275\u0275elementEnd();
    \u0275\u0275elementStart(12, "button", 60);
    \u0275\u0275listener("click", function MappingComponent_Conditional_21_Template_button_click_12_listener() {
      \u0275\u0275restoreView(_r11);
      const ctx_r0 = \u0275\u0275nextContext();
      return \u0275\u0275resetView(ctx_r0.step = "generate");
    });
    \u0275\u0275elementStart(13, "mat-icon");
    \u0275\u0275text(14, "replay");
    \u0275\u0275elementEnd();
    \u0275\u0275text(15, " Nouveau mappage ");
    \u0275\u0275elementEnd()()();
  }
}
var MappingComponent = class _MappingComponent {
  constructor(get, mapping) {
    this.get = get;
    this.mapping = mapping;
    this.proposalsByNotice = /* @__PURE__ */ new Map();
    this.generateResult = null;
    this.batchResult = null;
    this.filterStatus = "";
    this.filterQuality = "";
    this.filterNemaField = "";
    this.allSelected = false;
    this.feedback = "";
    this.feedbackType = "";
    this.step = "generate";
  }
  ngOnInit() {
  }
  /** Génère les propositions pour toutes les notices scannées (par collection alias) */
  generateFromScannedData() {
    const alias = this.get.scannedCollection?.alias;
    if (!alias) {
      this.showFeedback("Aucune collection scann\xE9e trouv\xE9e.", "error");
      return;
    }
    this.mapping.loading.set(true);
    this.mapping.generateBatch({ collection: alias }).subscribe({
      next: (result) => {
        this.batchResult = result;
        this.showFeedback(`${result.total_generated} propositions g\xE9n\xE9r\xE9es (${result.total_auto_accepted} auto-accept\xE9es, ${result.total_pending} en attente).`, "success");
        this.loadProposals();
        this.step = "review";
      },
      error: (err) => {
        this.mapping.loading.set(false);
        this.showFeedback(err.error?.error?.message || "Erreur lors de la g\xE9n\xE9ration.", "error");
      }
    });
  }
  /** Génère les propositions pour des notices par IDs */
  generateFromNoticeIds(ids) {
    if (!ids.length)
      return;
    this.mapping.loading.set(true);
    this.mapping.generateBatch({ notice_ids: ids }).subscribe({
      next: (result) => {
        this.batchResult = result;
        this.showFeedback(`${result.total_generated} propositions g\xE9n\xE9r\xE9es pour ${result.processed} notices.`, "success");
        this.loadProposals();
        this.step = "review";
      },
      error: (err) => {
        this.mapping.loading.set(false);
        this.showFeedback(err.error?.error?.message || "Erreur lors de la g\xE9n\xE9ration.", "error");
      }
    });
  }
  /** Charge les propositions depuis l'API avec les filtres courants */
  loadProposals() {
    this.mapping.loading.set(true);
    const filters = {};
    if (this.filterStatus)
      filters.status = this.filterStatus;
    if (this.filterQuality)
      filters.quality = this.filterQuality;
    if (this.filterNemaField)
      filters.nema_field = this.filterNemaField;
    const alias = this.get.scannedCollection?.alias;
    if (alias)
      filters.collection = alias;
    this.mapping.getProposals(filters).subscribe({
      next: (resp) => {
        this.mapping.proposals = resp.data.map((p) => __spreadProps(__spreadValues({}, p), { selected: false }));
        this.groupByNotice();
        this.mapping.loading.set(false);
      },
      error: () => this.mapping.loading.set(false)
    });
  }
  /** Regroupe les propositions par notice */
  groupByNotice() {
    this.proposalsByNotice = /* @__PURE__ */ new Map();
    for (const p of this.mapping.proposals) {
      const group = this.proposalsByNotice.get(p.notice_id) || [];
      group.push(p);
      this.proposalsByNotice.set(p.notice_id, group);
    }
  }
  /** Accepte une proposition individuelle */
  acceptOne(proposal) {
    this.mapping.acceptProposal(proposal.id).subscribe({
      next: (updated) => {
        proposal.status = "accepted";
        this.showFeedback(`Proposition #${proposal.id} accept\xE9e.`, "success");
      },
      error: () => this.showFeedback("Erreur lors de l'acceptation.", "error")
    });
  }
  /** Rejette une proposition individuelle */
  rejectOne(proposal) {
    this.mapping.rejectProposal(proposal.id).subscribe({
      next: (updated) => {
        proposal.status = "rejected";
        this.showFeedback(`Proposition #${proposal.id} rejet\xE9e.`, "success");
      },
      error: () => this.showFeedback("Erreur lors du rejet.", "error")
    });
  }
  /** Accepte toutes les propositions sélectionnées */
  acceptSelected() {
    const ids = this.getSelectedIds();
    if (!ids.length) {
      this.showFeedback("Aucune proposition s\xE9lectionn\xE9e.", "error");
      return;
    }
    this.mapping.batchAction({ action: "accept", ids }).subscribe({
      next: (resp) => {
        this.showFeedback(`${resp.affected} propositions accept\xE9es.`, "success");
        this.loadProposals();
      },
      error: () => this.showFeedback("Erreur lors de l'acceptation en lot.", "error")
    });
  }
  /** Rejette toutes les propositions sélectionnées */
  rejectSelected() {
    const ids = this.getSelectedIds();
    if (!ids.length) {
      this.showFeedback("Aucune proposition s\xE9lectionn\xE9e.", "error");
      return;
    }
    this.mapping.batchAction({ action: "reject", ids }).subscribe({
      next: (resp) => {
        this.showFeedback(`${resp.affected} propositions rejet\xE9es.`, "success");
        this.loadProposals();
      },
      error: () => this.showFeedback("Erreur lors du rejet en lot.", "error")
    });
  }
  /** Accepte TOUTES les propositions pending de la collection */
  acceptAll() {
    const alias = this.get.scannedCollection?.alias;
    if (!alias)
      return;
    this.mapping.batchAction({
      action: "accept",
      filter: { status: "pending" }
    }).subscribe({
      next: (resp) => {
        this.showFeedback(`${resp.affected} propositions accept\xE9es.`, "success");
        this.loadProposals();
      },
      error: () => this.showFeedback("Erreur lors de l'acceptation globale.", "error")
    });
  }
  /** Applique les propositions acceptées (écrit dans les notices) */
  applyAccepted() {
    const alias = this.get.scannedCollection?.alias;
    if (!alias)
      return;
    this.mapping.loading.set(true);
    this.mapping.applyBatch({ collection: alias }).subscribe({
      next: (resp) => {
        this.mapping.loading.set(false);
        this.showFeedback(`${resp.total_applied} champs appliqu\xE9s sur ${resp.processed} notices.`, "success");
        this.step = "apply";
      },
      error: (err) => {
        this.mapping.loading.set(false);
        this.showFeedback(err.error?.error?.message || "Erreur lors de l'application.", "error");
      }
    });
  }
  /** Toggle sélection globale */
  toggleSelectAll() {
    this.allSelected = !this.allSelected;
    this.mapping.proposals.forEach((p) => p.selected = this.allSelected);
  }
  /** IDs des propositions sélectionnées */
  getSelectedIds() {
    return this.mapping.proposals.filter((p) => p.selected).map((p) => p.id);
  }
  /** Nombre de propositions sélectionnées */
  get selectedCount() {
    return this.mapping.proposals.filter((p) => p.selected).length;
  }
  /** Nombre de propositions pending */
  get pendingCount() {
    return this.mapping.proposals.filter((p) => p.status === "pending").length;
  }
  /** Affiche un message de feedback */
  showFeedback(message, type) {
    this.feedback = message;
    this.feedbackType = type;
    setTimeout(() => {
      this.feedback = "";
      this.feedbackType = "";
    }, 6e3);
  }
  /** Label lisible pour le champ source */
  formatSource(source) {
    return source.replace(":", " \u2192 ");
  }
  /** Label pour la qualité */
  qualityLabel(quality) {
    return quality === "direct" ? "Direct" : "Partiel";
  }
  /** Couleur du badge statut */
  statusClass(status) {
    switch (status) {
      case "accepted":
        return "status-accepted";
      case "rejected":
        return "status-rejected";
      default:
        return "status-pending";
    }
  }
  /** Vérifie si une valeur est un tableau */
  isArray(value) {
    return Array.isArray(value);
  }
  static {
    this.\u0275fac = function MappingComponent_Factory(__ngFactoryType__) {
      return new (__ngFactoryType__ || _MappingComponent)(\u0275\u0275directiveInject(CloudGetApiService), \u0275\u0275directiveInject(MappingApiService));
    };
  }
  static {
    this.\u0275cmp = /* @__PURE__ */ \u0275\u0275defineComponent({ type: _MappingComponent, selectors: [["app-mapping"]], standalone: false, decls: 22, vars: 11, consts: [[1, "mapping-container"], [1, "mapping-header"], [1, "steps"], [3, "click"], [1, "feedback", 3, "class"], [1, "loading-overlay"], [1, "step-content"], [1, "step-content", "step-done"], [1, "feedback"], ["diameter", "40"], [1, "empty-state"], [1, "result-summary"], [1, "generate-info"], [1, "notice-count"], ["mat-raised-button", "", "color", "primary", 3, "click", "disabled"], [1, "summary-grid"], [1, "summary-item"], [1, "number"], [1, "label"], [1, "summary-item", "accepted"], [1, "summary-item", "pending"], [1, "summary-item", "rejected"], ["mat-raised-button", "", "color", "accent"], ["mat-raised-button", "", "color", "accent", 3, "click"], [1, "filters"], ["appearance", "outline"], ["matNativeControl", "", 3, "ngModelChange", "change", "ngModel"], ["value", ""], ["value", "pending"], ["value", "accepted"], ["value", "rejected"], ["value", "direct"], ["value", "partiel"], ["matInput", "", "placeholder", "ex: copyright", 3, "ngModelChange", "keyup.enter", "ngModel"], ["mat-icon-button", "", "matTooltip", "Actualiser", 3, "click"], [1, "batch-actions"], [3, "change", "checked"], [1, "selection-count"], ["mat-raised-button", "", "color", "warn", 3, "click", "disabled"], ["mat-button", "", "color", "primary", "matTooltip", "Accepter toutes les propositions en attente", 3, "click"], [1, "notice-panel"], [1, "apply-section"], [1, "proposals-table"], [1, "col-select"], [3, "class"], [3, "ngModelChange", "ngModel", "disabled"], [1, "field-name"], [1, "source"], [1, "source-detail"], [1, "value"], [1, "quality-badge"], [1, "status-badge"], ["matTooltip", "Valid\xE9 automatiquement par une r\xE8gle", 1, "auto-icon"], [1, "actions"], ["mat-icon-button", "", "color", "primary", "matTooltip", "Accepter", 3, "click"], ["mat-icon-button", "", "color", "warn", "matTooltip", "Rejeter", 3, "click"], [1, "hint"], [1, "done-icon"], [1, "done-actions"], ["mat-raised-button", "", 3, "click"], ["mat-raised-button", "", "color", "primary", 3, "click"]], template: function MappingComponent_Template(rf, ctx) {
      if (rf & 1) {
        \u0275\u0275elementStart(0, "section", 0)(1, "header", 1)(2, "h2");
        \u0275\u0275text(3, "Mappage des m\xE9tadonn\xE9es");
        \u0275\u0275elementEnd();
        \u0275\u0275elementStart(4, "p");
        \u0275\u0275text(5, "Visualisez et validez les correspondances entre les m\xE9tadonn\xE9es XMP extraites et les champs Nemateria cibles.");
        \u0275\u0275elementEnd();
        \u0275\u0275elementStart(6, "div", 2)(7, "span", 3);
        \u0275\u0275listener("click", function MappingComponent_Template_span_click_7_listener() {
          return ctx.step = "generate";
        });
        \u0275\u0275text(8, "1. G\xE9n\xE9rer");
        \u0275\u0275elementEnd();
        \u0275\u0275elementStart(9, "mat-icon");
        \u0275\u0275text(10, "arrow_forward");
        \u0275\u0275elementEnd();
        \u0275\u0275elementStart(11, "span", 3);
        \u0275\u0275listener("click", function MappingComponent_Template_span_click_11_listener() {
          ctx.step === "review" || ctx.loadProposals();
          return ctx.step = "review";
        });
        \u0275\u0275text(12, "2. R\xE9viser");
        \u0275\u0275elementEnd();
        \u0275\u0275elementStart(13, "mat-icon");
        \u0275\u0275text(14, "arrow_forward");
        \u0275\u0275elementEnd();
        \u0275\u0275elementStart(15, "span");
        \u0275\u0275text(16, "3. Appliquer");
        \u0275\u0275elementEnd()()();
        \u0275\u0275conditionalCreate(17, MappingComponent_Conditional_17_Template, 5, 4, "div", 4);
        \u0275\u0275conditionalCreate(18, MappingComponent_Conditional_18_Template, 4, 0, "div", 5);
        \u0275\u0275conditionalCreate(19, MappingComponent_Conditional_19_Template, 8, 2, "section", 6);
        \u0275\u0275conditionalCreate(20, MappingComponent_Conditional_20_Template, 55, 11, "section", 6);
        \u0275\u0275conditionalCreate(21, MappingComponent_Conditional_21_Template, 16, 0, "section", 7);
        \u0275\u0275elementEnd();
      }
      if (rf & 2) {
        \u0275\u0275advance(7);
        \u0275\u0275classProp("active", ctx.step === "generate");
        \u0275\u0275advance(4);
        \u0275\u0275classProp("active", ctx.step === "review");
        \u0275\u0275advance(4);
        \u0275\u0275classProp("active", ctx.step === "apply");
        \u0275\u0275advance(2);
        \u0275\u0275conditional(ctx.feedback ? 17 : -1);
        \u0275\u0275advance();
        \u0275\u0275conditional(ctx.mapping.loading() ? 18 : -1);
        \u0275\u0275advance();
        \u0275\u0275conditional(ctx.step === "generate" ? 19 : -1);
        \u0275\u0275advance();
        \u0275\u0275conditional(ctx.step === "review" ? 20 : -1);
        \u0275\u0275advance();
        \u0275\u0275conditional(ctx.step === "apply" ? 21 : -1);
      }
    }, dependencies: [MatExpansionPanel, MatExpansionPanelHeader, MatExpansionPanelTitle, MatExpansionPanelDescription, MatCheckbox, MatChip, MatChipSet, MatIcon, MatInput, MatFormField, MatLabel, MatButton, MatIconButton, MatProgressSpinner, MatTooltip, NgSelectOption, \u0275NgSelectMultipleOption, DefaultValueAccessor, SelectControlValueAccessor, NgControlStatus, NgModel, KeyValuePipe, ProposalPendingCountPipe], styles: ["\n.mapping-container[_ngcontent-%COMP%] {\n  padding: 1rem;\n  max-width: 1200px;\n  margin: 0 auto;\n}\n.mapping-header[_ngcontent-%COMP%] {\n  margin-bottom: 1.5rem;\n}\n.mapping-header[_ngcontent-%COMP%]   h2[_ngcontent-%COMP%] {\n  margin: 0 0 0.25rem;\n  font-size: 1.5rem;\n}\n.mapping-header[_ngcontent-%COMP%]   p[_ngcontent-%COMP%] {\n  color: #666;\n  margin: 0 0 1rem;\n}\n.steps[_ngcontent-%COMP%] {\n  display: flex;\n  align-items: center;\n  gap: 0.5rem;\n  padding: 0.75rem 1rem;\n  background: #f5f5f5;\n  border-radius: 8px;\n}\n.steps[_ngcontent-%COMP%]   span[_ngcontent-%COMP%] {\n  padding: 0.4rem 0.8rem;\n  border-radius: 4px;\n  cursor: pointer;\n  font-weight: 500;\n  color: #888;\n  transition: all 0.2s;\n}\n.steps[_ngcontent-%COMP%]   span.active[_ngcontent-%COMP%] {\n  background: #1976d2;\n  color: white;\n}\n.steps[_ngcontent-%COMP%]   mat-icon[_ngcontent-%COMP%] {\n  font-size: 16px;\n  width: 16px;\n  height: 16px;\n  color: #bbb;\n}\n.feedback[_ngcontent-%COMP%] {\n  display: flex;\n  align-items: center;\n  gap: 0.5rem;\n  padding: 0.75rem 1rem;\n  border-radius: 6px;\n  margin: 1rem 0;\n  animation: _ngcontent-%COMP%_fadeIn 0.3s ease;\n}\n.feedback.success[_ngcontent-%COMP%] {\n  background: #e8f5e9;\n  color: #2e7d32;\n}\n.feedback.error[_ngcontent-%COMP%] {\n  background: #fbe9e7;\n  color: #c62828;\n}\n@keyframes _ngcontent-%COMP%_fadeIn {\n  from {\n    opacity: 0;\n    transform: translateY(-4px);\n  }\n  to {\n    opacity: 1;\n    transform: translateY(0);\n  }\n}\n.loading-overlay[_ngcontent-%COMP%] {\n  display: flex;\n  align-items: center;\n  gap: 1rem;\n  padding: 1rem;\n  justify-content: center;\n}\n.step-content[_ngcontent-%COMP%] {\n  margin-top: 1rem;\n}\n.step-content[_ngcontent-%COMP%]   h3[_ngcontent-%COMP%] {\n  font-size: 1.2rem;\n  margin: 0 0 0.5rem;\n}\n.generate-info[_ngcontent-%COMP%] {\n  display: flex;\n  align-items: center;\n  gap: 0.5rem;\n  padding: 1rem;\n  background: #e3f2fd;\n  border-radius: 6px;\n  margin: 1rem 0;\n}\n.generate-info[_ngcontent-%COMP%]   .notice-count[_ngcontent-%COMP%] {\n  color: #666;\n  margin-left: 0.25rem;\n}\n.result-summary[_ngcontent-%COMP%] {\n  margin-top: 1.5rem;\n  padding: 1rem;\n  border: 1px solid #e0e0e0;\n  border-radius: 8px;\n}\n.result-summary[_ngcontent-%COMP%]   h4[_ngcontent-%COMP%] {\n  margin: 0 0 1rem;\n}\n.summary-grid[_ngcontent-%COMP%] {\n  display: grid;\n  grid-template-columns: repeat(auto-fit, minmax(140px, 1fr));\n  gap: 1rem;\n  margin-bottom: 1rem;\n}\n.summary-item[_ngcontent-%COMP%] {\n  display: flex;\n  flex-direction: column;\n  align-items: center;\n  padding: 0.75rem;\n  border-radius: 6px;\n  background: #fafafa;\n}\n.summary-item[_ngcontent-%COMP%]   .number[_ngcontent-%COMP%] {\n  font-size: 1.5rem;\n  font-weight: 700;\n}\n.summary-item[_ngcontent-%COMP%]   .label[_ngcontent-%COMP%] {\n  font-size: 0.8rem;\n  color: #666;\n  text-align: center;\n}\n.summary-item.accepted[_ngcontent-%COMP%]   .number[_ngcontent-%COMP%] {\n  color: #2e7d32;\n}\n.summary-item.pending[_ngcontent-%COMP%]   .number[_ngcontent-%COMP%] {\n  color: #f57c00;\n}\n.summary-item.rejected[_ngcontent-%COMP%]   .number[_ngcontent-%COMP%] {\n  color: #c62828;\n}\n.filters[_ngcontent-%COMP%] {\n  display: flex;\n  align-items: center;\n  gap: 1rem;\n  flex-wrap: wrap;\n  margin-bottom: 1rem;\n}\n.filters[_ngcontent-%COMP%]   mat-form-field[_ngcontent-%COMP%] {\n  width: 160px;\n}\n.batch-actions[_ngcontent-%COMP%] {\n  display: flex;\n  align-items: center;\n  gap: 0.75rem;\n  padding: 0.75rem 1rem;\n  background: #fafafa;\n  border-radius: 6px;\n  margin-bottom: 1rem;\n  flex-wrap: wrap;\n}\n.selection-count[_ngcontent-%COMP%] {\n  color: #1976d2;\n  font-weight: 500;\n}\n.empty-state[_ngcontent-%COMP%] {\n  display: flex;\n  flex-direction: column;\n  align-items: center;\n  gap: 0.5rem;\n  padding: 2rem;\n  color: #999;\n}\n.empty-state[_ngcontent-%COMP%]   mat-icon[_ngcontent-%COMP%] {\n  font-size: 48px;\n  width: 48px;\n  height: 48px;\n}\n.notice-panel[_ngcontent-%COMP%] {\n  margin-bottom: 0.5rem;\n}\n.proposals-table[_ngcontent-%COMP%] {\n  width: 100%;\n  border-collapse: collapse;\n  font-size: 0.9rem;\n}\n.proposals-table[_ngcontent-%COMP%]   th[_ngcontent-%COMP%] {\n  text-align: left;\n  padding: 0.5rem 0.75rem;\n  border-bottom: 2px solid #e0e0e0;\n  font-weight: 600;\n  color: #555;\n}\n.proposals-table[_ngcontent-%COMP%]   td[_ngcontent-%COMP%] {\n  padding: 0.5rem 0.75rem;\n  border-bottom: 1px solid #f0f0f0;\n  vertical-align: middle;\n}\n.proposals-table[_ngcontent-%COMP%]   tr[_ngcontent-%COMP%]:hover {\n  background: #f9f9f9;\n}\n.col-select[_ngcontent-%COMP%] {\n  width: 40px;\n}\n.field-name[_ngcontent-%COMP%]   strong[_ngcontent-%COMP%] {\n  color: #1565c0;\n}\n.source-detail[_ngcontent-%COMP%] {\n  display: block;\n  font-size: 0.8rem;\n  color: #888;\n  margin-top: 2px;\n}\n.quality-badge[_ngcontent-%COMP%] {\n  display: inline-block;\n  padding: 2px 8px;\n  border-radius: 12px;\n  font-size: 0.75rem;\n  font-weight: 500;\n}\n.quality-direct[_ngcontent-%COMP%] {\n  background: #e8f5e9;\n  color: #2e7d32;\n}\n.quality-partiel[_ngcontent-%COMP%] {\n  background: #fff3e0;\n  color: #e65100;\n}\n.status-badge[_ngcontent-%COMP%] {\n  display: inline-block;\n  padding: 2px 8px;\n  border-radius: 12px;\n  font-size: 0.75rem;\n  font-weight: 500;\n}\n.status-accepted[_ngcontent-%COMP%] {\n  background: #e8f5e9;\n  color: #2e7d32;\n}\n.status-rejected[_ngcontent-%COMP%] {\n  background: #fbe9e7;\n  color: #c62828;\n}\n.status-pending[_ngcontent-%COMP%] {\n  background: #fff8e1;\n  color: #f57c00;\n}\n.auto-icon[_ngcontent-%COMP%] {\n  font-size: 14px;\n  width: 14px;\n  height: 14px;\n  margin-left: 4px;\n  vertical-align: middle;\n  color: #9e9e9e;\n}\n.actions[_ngcontent-%COMP%] {\n  white-space: nowrap;\n}\n.apply-section[_ngcontent-%COMP%] {\n  margin-top: 1.5rem;\n  padding: 1rem;\n  border-top: 1px solid #e0e0e0;\n  text-align: center;\n}\n.apply-section[_ngcontent-%COMP%]   .hint[_ngcontent-%COMP%] {\n  color: #888;\n  font-size: 0.85rem;\n  margin-top: 0.5rem;\n}\n.step-done[_ngcontent-%COMP%] {\n  text-align: center;\n  padding: 3rem 1rem;\n}\n.step-done[_ngcontent-%COMP%]   .done-icon[_ngcontent-%COMP%] {\n  font-size: 64px;\n  width: 64px;\n  height: 64px;\n  color: #2e7d32;\n}\n.done-actions[_ngcontent-%COMP%] {\n  display: flex;\n  gap: 1rem;\n  justify-content: center;\n  margin-top: 1.5rem;\n}\n/*# sourceMappingURL=mapping.component.css.map */"], changeDetection: 1 });
  }
};
(() => {
  (typeof ngDevMode === "undefined" || ngDevMode) && setClassMetadata(MappingComponent, [{
    type: Component,
    args: [{ selector: "app-mapping", changeDetection: ChangeDetectionStrategy.Default, standalone: false, template: `<section class="mapping-container">\r
  <!-- En-t\xEAte -->\r
  <header class="mapping-header">\r
    <h2>Mappage des m\xE9tadonn\xE9es</h2>\r
    <p>Visualisez et validez les correspondances entre les m\xE9tadonn\xE9es XMP extraites et les champs Nemateria cibles.</p>\r
\r
    <!-- \xC9tapes de progression -->\r
    <div class="steps">\r
      <span [class.active]="step === 'generate'" (click)="step = 'generate'">1. G\xE9n\xE9rer</span>\r
      <mat-icon>arrow_forward</mat-icon>\r
      <span [class.active]="step === 'review'" (click)="step === 'review' || loadProposals(); step = 'review'">2. R\xE9viser</span>\r
      <mat-icon>arrow_forward</mat-icon>\r
      <span [class.active]="step === 'apply'">3. Appliquer</span>\r
    </div>\r
  </header>\r
\r
  <!-- Feedback -->\r
  @if (feedback) {\r
  <div class="feedback" [class]="feedbackType">\r
    <mat-icon>{{ feedbackType === 'success' ? 'check_circle' : 'error' }}</mat-icon>\r
    <span>{{ feedback }}</span>\r
  </div>\r
  }\r
\r
  <!-- Spinner -->\r
  @if (mapping.loading()) {\r
  <div class="loading-overlay">\r
    <mat-spinner diameter="40"></mat-spinner>\r
    <span>Traitement en cours...</span>\r
  </div>\r
  }\r
\r
  <!-- \xC9TAPE 1 : G\xE9n\xE9ration -->\r
  @if (step === 'generate') {\r
  <section class="step-content">\r
    <h3>G\xE9n\xE9rer les propositions de mappage</h3>\r
    <p>\r
      Lancez l'analyse des m\xE9tadonn\xE9es XMP pour g\xE9n\xE9rer automatiquement des propositions de mappage vers les champs Nemateria.\r
      Les r\xE8gles de validation automatique seront appliqu\xE9es.\r
    </p>\r
\r
    @if (get.scannedCollection && get.scannedCollection.alias) {\r
    <div class="generate-info">\r
      <mat-icon>folder_open</mat-icon>\r
      <span>Collection : <strong>{{ get.scannedCollection.titre || get.scannedCollection.alias }}</strong></span>\r
      <span class="notice-count">({{ get.notices.length }} notices scann\xE9es)</span>\r
    </div>\r
\r
    <button mat-raised-button color="primary" (click)="generateFromScannedData()" [disabled]="mapping.loading()">\r
      <mat-icon>auto_fix_high</mat-icon>\r
      G\xE9n\xE9rer les propositions de mappage\r
    </button>\r
    } @else {\r
    <div class="empty-state">\r
      <mat-icon>info</mat-icon>\r
      <p>Scannez d'abord un dossier de donn\xE9es depuis l'onglet <strong>Scanner</strong> pour pouvoir g\xE9n\xE9rer les propositions.</p>\r
    </div>\r
    }\r
\r
    <!-- R\xE9sum\xE9 de la derni\xE8re g\xE9n\xE9ration -->\r
    @if (batchResult) {\r
    <div class="result-summary">\r
      <h4>R\xE9sum\xE9 de la g\xE9n\xE9ration</h4>\r
      <div class="summary-grid">\r
        <div class="summary-item">\r
          <span class="number">{{ batchResult.processed }}</span>\r
          <span class="label">Notices trait\xE9es</span>\r
        </div>\r
        <div class="summary-item">\r
          <span class="number">{{ batchResult.total_generated }}</span>\r
          <span class="label">Propositions g\xE9n\xE9r\xE9es</span>\r
        </div>\r
        <div class="summary-item accepted">\r
          <span class="number">{{ batchResult.total_auto_accepted }}</span>\r
          <span class="label">Auto-accept\xE9es</span>\r
        </div>\r
        <div class="summary-item pending">\r
          <span class="number">{{ batchResult.total_pending }}</span>\r
          <span class="label">En attente de revue</span>\r
        </div>\r
        <div class="summary-item rejected">\r
          <span class="number">{{ batchResult.total_auto_rejected }}</span>\r
          <span class="label">Auto-rejet\xE9es</span>\r
        </div>\r
      </div>\r
      @if (batchResult.total_pending > 0) {\r
      <button mat-raised-button color="accent" (click)="step = 'review'; loadProposals()">\r
        <mat-icon>rate_review</mat-icon>\r
        Passer \xE0 la revue ({{ batchResult.total_pending }} en attente)\r
      </button>\r
      }\r
    </div>\r
    }\r
  </section>\r
  }\r
\r
  <!-- \xC9TAPE 2 : Revue des propositions -->\r
  @if (step === 'review') {\r
  <section class="step-content">\r
    <h3>Revue des propositions</h3>\r
\r
    <!-- Filtres -->\r
    <div class="filters">\r
      <mat-form-field appearance="outline">\r
        <mat-label>Statut</mat-label>\r
        <select matNativeControl [(ngModel)]="filterStatus" (change)="loadProposals()">\r
          <option value="">Tous</option>\r
          <option value="pending">En attente</option>\r
          <option value="accepted">Accept\xE9es</option>\r
          <option value="rejected">Rejet\xE9es</option>\r
        </select>\r
      </mat-form-field>\r
\r
      <mat-form-field appearance="outline">\r
        <mat-label>Qualit\xE9</mat-label>\r
        <select matNativeControl [(ngModel)]="filterQuality" (change)="loadProposals()">\r
          <option value="">Toutes</option>\r
          <option value="direct">Direct</option>\r
          <option value="partiel">Partiel</option>\r
        </select>\r
      </mat-form-field>\r
\r
      <mat-form-field appearance="outline">\r
        <mat-label>Champ cible</mat-label>\r
        <input matInput [(ngModel)]="filterNemaField" placeholder="ex: copyright" (keyup.enter)="loadProposals()">\r
      </mat-form-field>\r
\r
      <button mat-icon-button matTooltip="Actualiser" (click)="loadProposals()">\r
        <mat-icon>refresh</mat-icon>\r
      </button>\r
    </div>\r
\r
    <!-- Actions group\xE9es -->\r
    <div class="batch-actions">\r
      <mat-checkbox [checked]="allSelected" (change)="toggleSelectAll()">\r
        Tout s\xE9lectionner\r
      </mat-checkbox>\r
      <span class="selection-count">\r
        @if (selectedCount > 0) { {{ selectedCount }} s\xE9lectionn\xE9e(s) }\r
      </span>\r
      <button mat-raised-button color="primary" [disabled]="selectedCount === 0" (click)="acceptSelected()">\r
        <mat-icon>check</mat-icon> Accepter la s\xE9lection\r
      </button>\r
      <button mat-raised-button color="warn" [disabled]="selectedCount === 0" (click)="rejectSelected()">\r
        <mat-icon>close</mat-icon> Rejeter la s\xE9lection\r
      </button>\r
      <button mat-button color="primary" (click)="acceptAll()" matTooltip="Accepter toutes les propositions en attente">\r
        <mat-icon>done_all</mat-icon> Tout accepter\r
      </button>\r
    </div>\r
\r
    <!-- Liste des propositions regroup\xE9es par notice -->\r
    @if (mapping.proposals.length === 0 && !mapping.loading()) {\r
    <div class="empty-state">\r
      <mat-icon>inbox</mat-icon>\r
      <p>Aucune proposition ne correspond aux filtres s\xE9lectionn\xE9s.</p>\r
    </div>\r
    }\r
\r
    @for (entry of proposalsByNotice | keyvalue; track entry.key) {\r
    <mat-expansion-panel class="notice-panel">\r
      <mat-expansion-panel-header>\r
        <mat-panel-title>\r
          <mat-icon>description</mat-icon>\r
          Notice #{{ entry.key }}\r
        </mat-panel-title>\r
        <mat-panel-description>\r
          {{ entry.value.length }} proposition(s)\r
          \u2014 {{ entry.value | proposalPendingCount }} en attente\r
        </mat-panel-description>\r
      </mat-expansion-panel-header>\r
\r
      <table class="proposals-table">\r
        <thead>\r
          <tr>\r
            <th class="col-select"></th>\r
            <th>Champ cible (Nema)</th>\r
            <th>Source</th>\r
            <th>Valeur propos\xE9e</th>\r
            <th>Qualit\xE9</th>\r
            <th>Statut</th>\r
            <th>Actions</th>\r
          </tr>\r
        </thead>\r
        <tbody>\r
          @for (proposal of entry.value; track proposal.id) {\r
          <tr [class]="statusClass(proposal.status)">\r
            <td class="col-select">\r
              <mat-checkbox [(ngModel)]="proposal.selected" [disabled]="proposal.status !== 'pending'"></mat-checkbox>\r
            </td>\r
            <td class="field-name">\r
              <strong>{{ proposal.nema_field }}</strong>\r
            </td>\r
            <td class="source">\r
              <mat-chip-set>\r
                <mat-chip>{{ proposal.source_namespace }}</mat-chip>\r
              </mat-chip-set>\r
              <span class="source-detail">{{ formatSource(proposal.source) }}</span>\r
            </td>\r
            <td class="value">\r
              @if (isArray(proposal.proposed_value)) {\r
                @for (v of proposal.proposed_value; track v) {\r
                  <mat-chip>{{ v }}</mat-chip>\r
                }\r
              } @else {\r
                <span>{{ proposal.proposed_value }}</span>\r
              }\r
            </td>\r
            <td>\r
              <span class="quality-badge" [class]="'quality-' + proposal.quality">\r
                {{ qualityLabel(proposal.quality) }}\r
              </span>\r
            </td>\r
            <td>\r
              <span class="status-badge" [class]="statusClass(proposal.status)">\r
                {{ proposal.status === 'pending' ? 'En attente' : proposal.status === 'accepted' ? 'Accept\xE9e' : 'Rejet\xE9e' }}\r
              </span>\r
              @if (proposal.auto_validated) {\r
                <mat-icon class="auto-icon" matTooltip="Valid\xE9 automatiquement par une r\xE8gle">smart_toy</mat-icon>\r
              }\r
            </td>\r
            <td class="actions">\r
              @if (proposal.status === 'pending') {\r
              <button mat-icon-button color="primary" matTooltip="Accepter" (click)="acceptOne(proposal)">\r
                <mat-icon>check_circle</mat-icon>\r
              </button>\r
              <button mat-icon-button color="warn" matTooltip="Rejeter" (click)="rejectOne(proposal)">\r
                <mat-icon>cancel</mat-icon>\r
              </button>\r
              }\r
            </td>\r
          </tr>\r
          }\r
        </tbody>\r
      </table>\r
    </mat-expansion-panel>\r
    }\r
\r
    <!-- Bouton pour passer \xE0 l'application -->\r
    @if (mapping.proposals.length > 0) {\r
    <div class="apply-section">\r
      <button mat-raised-button color="primary" (click)="applyAccepted()" [disabled]="mapping.loading()">\r
        <mat-icon>publish</mat-icon>\r
        Appliquer les propositions accept\xE9es aux notices\r
      </button>\r
      <p class="hint">Les valeurs accept\xE9es seront \xE9crites dans les m\xE9tadonn\xE9es Nemateria des notices.</p>\r
    </div>\r
    }\r
  </section>\r
  }\r
\r
  <!-- \xC9TAPE 3 : Application termin\xE9e -->\r
  @if (step === 'apply') {\r
  <section class="step-content step-done">\r
    <mat-icon class="done-icon">task_alt</mat-icon>\r
    <h3>Mappage appliqu\xE9 avec succ\xE8s</h3>\r
    <p>Les m\xE9tadonn\xE9es accept\xE9es ont \xE9t\xE9 \xE9crites dans les notices de la collection.</p>\r
    <div class="done-actions">\r
      <button mat-raised-button (click)="step = 'review'; loadProposals()">\r
        <mat-icon>visibility</mat-icon> Revoir les propositions\r
      </button>\r
      <button mat-raised-button color="primary" (click)="step = 'generate'">\r
        <mat-icon>replay</mat-icon> Nouveau mappage\r
      </button>\r
    </div>\r
  </section>\r
  }\r
</section>\r
`, styles: ["/* src/app/intranet/mapping/mapping.component.css */\n.mapping-container {\n  padding: 1rem;\n  max-width: 1200px;\n  margin: 0 auto;\n}\n.mapping-header {\n  margin-bottom: 1.5rem;\n}\n.mapping-header h2 {\n  margin: 0 0 0.25rem;\n  font-size: 1.5rem;\n}\n.mapping-header p {\n  color: #666;\n  margin: 0 0 1rem;\n}\n.steps {\n  display: flex;\n  align-items: center;\n  gap: 0.5rem;\n  padding: 0.75rem 1rem;\n  background: #f5f5f5;\n  border-radius: 8px;\n}\n.steps span {\n  padding: 0.4rem 0.8rem;\n  border-radius: 4px;\n  cursor: pointer;\n  font-weight: 500;\n  color: #888;\n  transition: all 0.2s;\n}\n.steps span.active {\n  background: #1976d2;\n  color: white;\n}\n.steps mat-icon {\n  font-size: 16px;\n  width: 16px;\n  height: 16px;\n  color: #bbb;\n}\n.feedback {\n  display: flex;\n  align-items: center;\n  gap: 0.5rem;\n  padding: 0.75rem 1rem;\n  border-radius: 6px;\n  margin: 1rem 0;\n  animation: fadeIn 0.3s ease;\n}\n.feedback.success {\n  background: #e8f5e9;\n  color: #2e7d32;\n}\n.feedback.error {\n  background: #fbe9e7;\n  color: #c62828;\n}\n@keyframes fadeIn {\n  from {\n    opacity: 0;\n    transform: translateY(-4px);\n  }\n  to {\n    opacity: 1;\n    transform: translateY(0);\n  }\n}\n.loading-overlay {\n  display: flex;\n  align-items: center;\n  gap: 1rem;\n  padding: 1rem;\n  justify-content: center;\n}\n.step-content {\n  margin-top: 1rem;\n}\n.step-content h3 {\n  font-size: 1.2rem;\n  margin: 0 0 0.5rem;\n}\n.generate-info {\n  display: flex;\n  align-items: center;\n  gap: 0.5rem;\n  padding: 1rem;\n  background: #e3f2fd;\n  border-radius: 6px;\n  margin: 1rem 0;\n}\n.generate-info .notice-count {\n  color: #666;\n  margin-left: 0.25rem;\n}\n.result-summary {\n  margin-top: 1.5rem;\n  padding: 1rem;\n  border: 1px solid #e0e0e0;\n  border-radius: 8px;\n}\n.result-summary h4 {\n  margin: 0 0 1rem;\n}\n.summary-grid {\n  display: grid;\n  grid-template-columns: repeat(auto-fit, minmax(140px, 1fr));\n  gap: 1rem;\n  margin-bottom: 1rem;\n}\n.summary-item {\n  display: flex;\n  flex-direction: column;\n  align-items: center;\n  padding: 0.75rem;\n  border-radius: 6px;\n  background: #fafafa;\n}\n.summary-item .number {\n  font-size: 1.5rem;\n  font-weight: 700;\n}\n.summary-item .label {\n  font-size: 0.8rem;\n  color: #666;\n  text-align: center;\n}\n.summary-item.accepted .number {\n  color: #2e7d32;\n}\n.summary-item.pending .number {\n  color: #f57c00;\n}\n.summary-item.rejected .number {\n  color: #c62828;\n}\n.filters {\n  display: flex;\n  align-items: center;\n  gap: 1rem;\n  flex-wrap: wrap;\n  margin-bottom: 1rem;\n}\n.filters mat-form-field {\n  width: 160px;\n}\n.batch-actions {\n  display: flex;\n  align-items: center;\n  gap: 0.75rem;\n  padding: 0.75rem 1rem;\n  background: #fafafa;\n  border-radius: 6px;\n  margin-bottom: 1rem;\n  flex-wrap: wrap;\n}\n.selection-count {\n  color: #1976d2;\n  font-weight: 500;\n}\n.empty-state {\n  display: flex;\n  flex-direction: column;\n  align-items: center;\n  gap: 0.5rem;\n  padding: 2rem;\n  color: #999;\n}\n.empty-state mat-icon {\n  font-size: 48px;\n  width: 48px;\n  height: 48px;\n}\n.notice-panel {\n  margin-bottom: 0.5rem;\n}\n.proposals-table {\n  width: 100%;\n  border-collapse: collapse;\n  font-size: 0.9rem;\n}\n.proposals-table th {\n  text-align: left;\n  padding: 0.5rem 0.75rem;\n  border-bottom: 2px solid #e0e0e0;\n  font-weight: 600;\n  color: #555;\n}\n.proposals-table td {\n  padding: 0.5rem 0.75rem;\n  border-bottom: 1px solid #f0f0f0;\n  vertical-align: middle;\n}\n.proposals-table tr:hover {\n  background: #f9f9f9;\n}\n.col-select {\n  width: 40px;\n}\n.field-name strong {\n  color: #1565c0;\n}\n.source-detail {\n  display: block;\n  font-size: 0.8rem;\n  color: #888;\n  margin-top: 2px;\n}\n.quality-badge {\n  display: inline-block;\n  padding: 2px 8px;\n  border-radius: 12px;\n  font-size: 0.75rem;\n  font-weight: 500;\n}\n.quality-direct {\n  background: #e8f5e9;\n  color: #2e7d32;\n}\n.quality-partiel {\n  background: #fff3e0;\n  color: #e65100;\n}\n.status-badge {\n  display: inline-block;\n  padding: 2px 8px;\n  border-radius: 12px;\n  font-size: 0.75rem;\n  font-weight: 500;\n}\n.status-accepted {\n  background: #e8f5e9;\n  color: #2e7d32;\n}\n.status-rejected {\n  background: #fbe9e7;\n  color: #c62828;\n}\n.status-pending {\n  background: #fff8e1;\n  color: #f57c00;\n}\n.auto-icon {\n  font-size: 14px;\n  width: 14px;\n  height: 14px;\n  margin-left: 4px;\n  vertical-align: middle;\n  color: #9e9e9e;\n}\n.actions {\n  white-space: nowrap;\n}\n.apply-section {\n  margin-top: 1.5rem;\n  padding: 1rem;\n  border-top: 1px solid #e0e0e0;\n  text-align: center;\n}\n.apply-section .hint {\n  color: #888;\n  font-size: 0.85rem;\n  margin-top: 0.5rem;\n}\n.step-done {\n  text-align: center;\n  padding: 3rem 1rem;\n}\n.step-done .done-icon {\n  font-size: 64px;\n  width: 64px;\n  height: 64px;\n  color: #2e7d32;\n}\n.done-actions {\n  display: flex;\n  gap: 1rem;\n  justify-content: center;\n  margin-top: 1.5rem;\n}\n/*# sourceMappingURL=mapping.component.css.map */\n"] }]
  }], () => [{ type: CloudGetApiService }, { type: MappingApiService }], null);
})();
(() => {
  (typeof ngDevMode === "undefined" || ngDevMode) && \u0275setClassDebugInfo(MappingComponent, { className: "MappingComponent", filePath: "src/app/intranet/mapping/mapping.component.ts", lineNumber: 17 });
})();

// src/app/intranet/prefixs/prefixs.component.ts
function PrefixsComponent_For_9_Template(rf, ctx) {
  if (rf & 1) {
    const _r1 = \u0275\u0275getCurrentView();
    \u0275\u0275elementStart(0, "li", 4);
    \u0275\u0275listener("click", function PrefixsComponent_For_9_Template_li_click_0_listener() {
      const \u0275$index_15_r2 = \u0275\u0275restoreView(_r1).$index;
      const ctx_r2 = \u0275\u0275nextContext();
      return \u0275\u0275resetView(ctx_r2.prefClick(\u0275$index_15_r2));
    });
    \u0275\u0275text(1);
    \u0275\u0275elementEnd();
  }
  if (rf & 2) {
    const prefix_r4 = ctx.$implicit;
    \u0275\u0275advance();
    \u0275\u0275textInterpolate1(" ", prefix_r4.title, " ");
  }
}
function PrefixsComponent_Conditional_12_Template(rf, ctx) {
  if (rf & 1) {
    const _r5 = \u0275\u0275getCurrentView();
    \u0275\u0275elementStart(0, "div")(1, "mat-icon", 5);
    \u0275\u0275listener("click", function PrefixsComponent_Conditional_12_Template_mat_icon_click_1_listener() {
      \u0275\u0275restoreView(_r5);
      const ctx_r2 = \u0275\u0275nextContext();
      return \u0275\u0275resetView(ctx_r2.delete = true);
    });
    \u0275\u0275text(2, "delete");
    \u0275\u0275elementEnd();
    \u0275\u0275elementStart(3, "mat-icon", 5);
    \u0275\u0275listener("click", function PrefixsComponent_Conditional_12_Template_mat_icon_click_3_listener() {
      \u0275\u0275restoreView(_r5);
      const ctx_r2 = \u0275\u0275nextContext();
      return \u0275\u0275resetView(ctx_r2.detailsCollec = true);
    });
    \u0275\u0275text(4, "edit");
    \u0275\u0275elementEnd()();
  }
  if (rf & 2) {
    const ctx_r2 = \u0275\u0275nextContext();
    \u0275\u0275advance();
    \u0275\u0275property("matTooltip", ctx_r2.l.t["PREFIX_DEL"]);
    \u0275\u0275advance(2);
    \u0275\u0275property("matTooltip", ctx_r2.l.t["PREFIX_EDIT"]);
  }
}
function PrefixsComponent_Conditional_15_For_11_Template(rf, ctx) {
  if (rf & 1) {
    \u0275\u0275elementStart(0, "ul")(1, "li");
    \u0275\u0275text(2);
    \u0275\u0275elementEnd()();
  }
  if (rf & 2) {
    const s_r6 = ctx.$implicit;
    \u0275\u0275advance(2);
    \u0275\u0275textInterpolate1(" ", s_r6, " ");
  }
}
function PrefixsComponent_Conditional_15_Template(rf, ctx) {
  if (rf & 1) {
    \u0275\u0275elementStart(0, "article")(1, "h3");
    \u0275\u0275text(2);
    \u0275\u0275elementEnd();
    \u0275\u0275elementStart(3, "ul")(4, "li");
    \u0275\u0275text(5);
    \u0275\u0275elementEnd();
    \u0275\u0275elementStart(6, "li");
    \u0275\u0275text(7);
    \u0275\u0275elementEnd();
    \u0275\u0275elementStart(8, "li");
    \u0275\u0275text(9);
    \u0275\u0275repeaterCreate(10, PrefixsComponent_Conditional_15_For_11_Template, 3, 1, "ul", null, \u0275\u0275repeaterTrackByIdentity);
    \u0275\u0275elementEnd()()();
  }
  if (rf & 2) {
    const ctx_r2 = \u0275\u0275nextContext();
    \u0275\u0275advance(2);
    \u0275\u0275textInterpolate(ctx_r2.prefix.title);
    \u0275\u0275advance(3);
    \u0275\u0275textInterpolate1("Id : ", ctx_r2.prefix.id);
    \u0275\u0275advance(2);
    \u0275\u0275textInterpolate1("Id : ", ctx_r2.prefix.prefix);
    \u0275\u0275advance(2);
    \u0275\u0275textInterpolate1("", ctx_r2.l.t["SCHEMA"], " : ");
    \u0275\u0275advance();
    \u0275\u0275repeater(ctx_r2.prefix.schema);
  }
}
function PrefixsComponent_Conditional_16_Template(rf, ctx) {
  if (rf & 1) {
    const _r7 = \u0275\u0275getCurrentView();
    \u0275\u0275elementStart(0, "section", 3)(1, "article")(2, "h2");
    \u0275\u0275text(3);
    \u0275\u0275elementEnd();
    \u0275\u0275elementStart(4, "p")(5, "mat-icon", 6);
    \u0275\u0275listener("click", function PrefixsComponent_Conditional_16_Template_mat_icon_click_5_listener() {
      \u0275\u0275restoreView(_r7);
      const ctx_r2 = \u0275\u0275nextContext();
      return \u0275\u0275resetView(ctx_r2.delete = false);
    });
    \u0275\u0275text(6, "cancel");
    \u0275\u0275elementEnd();
    \u0275\u0275elementStart(7, "mat-icon", 6);
    \u0275\u0275listener("click", function PrefixsComponent_Conditional_16_Template_mat_icon_click_7_listener() {
      \u0275\u0275restoreView(_r7);
      const ctx_r2 = \u0275\u0275nextContext();
      ctx_r2.utils.alerte("Manque la fonction supprCollec");
      return \u0275\u0275resetView(ctx_r2.delete = false);
    });
    \u0275\u0275text(8, "check_circle");
    \u0275\u0275elementEnd()()()();
  }
  if (rf & 2) {
    const ctx_r2 = \u0275\u0275nextContext();
    \u0275\u0275advance(3);
    \u0275\u0275textInterpolate(ctx_r2.l.t["SUR"]);
    \u0275\u0275advance(2);
    \u0275\u0275property("matTooltip", ctx_r2.l.t["ANNULE_DEL"]);
    \u0275\u0275advance(2);
    \u0275\u0275property("matTooltip", ctx_r2.l.t["VALIDE_DEL"]);
  }
}
var PrefixsComponent = class _PrefixsComponent {
  constructor(tokenServ, get, utils, l) {
    this.tokenServ = tokenServ;
    this.get = get;
    this.utils = utils;
    this.l = l;
    this.delete = false;
    this.detailsCollec = false;
  }
  /**
   * Get data of a prefix in the list of prefixs
   * @param p Nom of the prefix to get
   */
  prefClick(i) {
    this.prefix = this.get.prefixs[i];
    console.log(this.prefix);
  }
  addPrefif() {
    this.prefix = {
      id: "",
      prefix: "",
      schema: [],
      title: ""
    };
  }
  static {
    this.\u0275fac = function PrefixsComponent_Factory(__ngFactoryType__) {
      return new (__ngFactoryType__ || _PrefixsComponent)(\u0275\u0275directiveInject(TokenService), \u0275\u0275directiveInject(CloudGetApiService), \u0275\u0275directiveInject(UtilsService), \u0275\u0275directiveInject(NotificationService));
    };
  }
  static {
    this.\u0275cmp = /* @__PURE__ */ \u0275\u0275defineComponent({ type: _PrefixsComponent, selectors: [["app-prefixs"]], standalone: false, decls: 17, vars: 6, consts: [[1, "screen", "double"], [1, "left-panel"], ["routerLink", "/intranet/scan", 3, "matTooltip"], [1, "pop-up"], [3, "click"], [3, "click", "matTooltip"], [1, "grand", 3, "click", "matTooltip"]], template: function PrefixsComponent_Template(rf, ctx) {
      if (rf & 1) {
        \u0275\u0275elementStart(0, "section", 0)(1, "aside", 1)(2, "header")(3, "h1");
        \u0275\u0275text(4);
        \u0275\u0275elementEnd();
        \u0275\u0275elementStart(5, "mat-icon", 2);
        \u0275\u0275text(6, "playlist_add");
        \u0275\u0275elementEnd()();
        \u0275\u0275elementStart(7, "ul");
        \u0275\u0275repeaterCreate(8, PrefixsComponent_For_9_Template, 2, 1, "li", null, \u0275\u0275repeaterTrackByIdentity);
        \u0275\u0275elementEnd()();
        \u0275\u0275elementStart(10, "section")(11, "header");
        \u0275\u0275conditionalCreate(12, PrefixsComponent_Conditional_12_Template, 5, 2, "div");
        \u0275\u0275elementStart(13, "h2");
        \u0275\u0275text(14);
        \u0275\u0275elementEnd()();
        \u0275\u0275conditionalCreate(15, PrefixsComponent_Conditional_15_Template, 12, 4, "article");
        \u0275\u0275elementEnd()();
        \u0275\u0275conditionalCreate(16, PrefixsComponent_Conditional_16_Template, 9, 3, "section", 3);
      }
      if (rf & 2) {
        \u0275\u0275advance(4);
        \u0275\u0275textInterpolate(ctx.l.t["COLLECTION"]);
        \u0275\u0275advance();
        \u0275\u0275property("matTooltip", ctx.l.t["PREFIX_ADD"]);
        \u0275\u0275advance(3);
        \u0275\u0275repeater(ctx.get.prefixs);
        \u0275\u0275advance(4);
        \u0275\u0275conditional(ctx.prefix ? 12 : -1);
        \u0275\u0275advance(2);
        \u0275\u0275textInterpolate(ctx.l.t["PREFIXS"]);
        \u0275\u0275advance();
        \u0275\u0275conditional(ctx.prefix ? 15 : -1);
        \u0275\u0275advance();
        \u0275\u0275conditional(ctx.delete && ctx.tokenServ.statut >= 2 ? 16 : -1);
      }
    }, dependencies: [RouterLink, MatIcon, MatTooltip], encapsulation: 2, changeDetection: 1 });
  }
};
(() => {
  (typeof ngDevMode === "undefined" || ngDevMode) && setClassMetadata(PrefixsComponent, [{
    type: Component,
    args: [{ selector: "app-prefixs", changeDetection: ChangeDetectionStrategy.Eager, standalone: false, template: `<section class="screen double">
  <!-- <aside class="left-panel" [@openCloseLeftPanel]="leftPanelIsOpen ? 'open' : 'closed' "> -->
  <aside class="left-panel">
    <header>
      <h1>{{ l.t['COLLECTION'] }}</h1>
      <!-- <mat-icon matTooltip="Ajouter une collection" (click)="detailsCollec = true; prefix = null">playlist_add</mat-icon> -->
      <mat-icon [matTooltip]="l.t['PREFIX_ADD']" routerLink="/intranet/scan">playlist_add</mat-icon>
    </header>
    <ul>
      @for (prefix of get.prefixs; track prefix; let i = $index) {
        <li (click)="prefClick(i) ">
          {{ prefix.title }}
        </li>
      }
    </ul>
  </aside>
  <section>
    <header>
      @if (prefix) {
        <div>
          <mat-icon [matTooltip]="l.t['PREFIX_DEL']" (click)="delete = true">delete</mat-icon>
          <mat-icon [matTooltip]="l.t['PREFIX_EDIT']" (click)="detailsCollec = true">edit</mat-icon>
        </div>
      }
      <h2>{{ l.t['PREFIXS'] }}</h2>
    </header>
    @if (prefix) {
      <article>
        <h3>{{ prefix.title }}</h3>
        <ul>
          <li>Id : {{ prefix.id }}</li>
          <li>Id : {{ prefix.prefix }}</li>
          <li>{{ l.t['SCHEMA'] }} :
            @for (s of prefix.schema; track s) {
              <ul>
                <li>
                  {{ s }}
                </li>
              </ul>
            }
          </li>
        </ul>
      </article>
    }
  </section>
</section>

<!-- VALIDATE THE PREFIX DELETATION -->
@if (delete && tokenServ.statut >=2) {
  <section class="pop-up">
    <article>
      <h2>{{ l.t['SUR'] }}</h2>
      <p>
        <mat-icon [matTooltip]="l.t['ANNULE_DEL']" (click)="delete = false" class="grand">cancel</mat-icon>
        <!-- <mat-icon [matTooltip]="l.t['VALIDE_DEL']" (click)="colServ.supprCollec(colServ.collection._id);delete = false" class="grand">check_circle</mat-icon> -->
         <mat-icon [matTooltip]="l.t['VALIDE_DEL']" (click)="utils.alerte('Manque la fonction supprCollec');delete = false" class="grand">check_circle</mat-icon>
      </p>
    </article>
  </section>
}
` }]
  }], () => [{ type: TokenService }, { type: CloudGetApiService }, { type: UtilsService }, { type: NotificationService }], null);
})();
(() => {
  (typeof ngDevMode === "undefined" || ngDevMode) && \u0275setClassDebugInfo(PrefixsComponent, { className: "PrefixsComponent", filePath: "src/app/intranet/prefixs/prefixs.component.ts", lineNumber: 16 });
})();

// src/app/intranet/intranet-routing.module.ts
var routes = [
  {
    path: "",
    component: InterfaceComponent,
    children: [
      { path: "", component: CollectionsComponent },
      { path: "notices", component: NoticesComponent },
      { path: "notice/:id", component: NoticeComponent },
      { path: "collections", component: CollectionsComponent },
      { path: "collection:id", component: CollectionComponent },
      { path: "scan", component: ScanComponent },
      { path: "mapping", component: MappingComponent },
      { path: "prefixs", component: PrefixsComponent },
      { path: "parameters", component: ParametresComponent },
      { path: "profil", component: ProfilComponent },
      { path: "help", loadChildren: () => import("./aide.module-J4LGCBER.js").then((m) => m.AideModule) }
    ]
  }
];
var IntranetRoutingModule = class _IntranetRoutingModule {
  static {
    this.\u0275fac = function IntranetRoutingModule_Factory(__ngFactoryType__) {
      return new (__ngFactoryType__ || _IntranetRoutingModule)();
    };
  }
  static {
    this.\u0275mod = /* @__PURE__ */ \u0275\u0275defineNgModule({ type: _IntranetRoutingModule });
  }
  static {
    this.\u0275inj = /* @__PURE__ */ \u0275\u0275defineInjector({ imports: [RouterModule.forChild(routes), RouterModule] });
  }
};
(() => {
  (typeof ngDevMode === "undefined" || ngDevMode) && setClassMetadata(IntranetRoutingModule, [{
    type: NgModule,
    args: [{
      imports: [RouterModule.forChild(routes)],
      exports: [RouterModule]
    }]
  }], null, null);
})();

// src/app/intranet/systeme/pipes/filtre.pipe.ts
var FiltrePipe = class _FiltrePipe {
  transform(values, filter2) {
    if (!values || !values.length)
      return [];
    if (!filter2)
      return values;
    if (typeof filter2 == "string") {
      return values.filter((v) => {
        if (v.titre) {
          return v.titre.indexOf(filter2) >= 0;
        }
        if (v.description) {
          return v.description.indexOf(filter2) >= 0;
        }
      });
    }
    if (typeof filter2 == "number") {
      return values.filter((v) => {
        if (v._id) {
          return values.find((not) => not._id == filter2);
        }
      });
    }
  }
  static {
    this.\u0275fac = function FiltrePipe_Factory(__ngFactoryType__) {
      return new (__ngFactoryType__ || _FiltrePipe)();
    };
  }
  static {
    this.\u0275pipe = /* @__PURE__ */ \u0275\u0275definePipe({ name: "filtre", type: _FiltrePipe, pure: true, standalone: false });
  }
};
(() => {
  (typeof ngDevMode === "undefined" || ngDevMode) && setClassMetadata(FiltrePipe, [{
    type: Pipe,
    args: [{
      name: "filtre",
      standalone: false
    }]
  }], null, null);
})();
var MediaUrlPipe = class _MediaUrlPipe {
  // constructor(private get:CloudGetService){}
  transform(notice, s3) {
    if (!notice)
      return "assets/img/pictos/picto_media.png";
    if (!s3)
      return "assets/img/pictos/picto_media.png";
    return s3 + notice.nema.set_name + "/" + notice.idnotice;
  }
  static {
    this.\u0275fac = function MediaUrlPipe_Factory(__ngFactoryType__) {
      return new (__ngFactoryType__ || _MediaUrlPipe)();
    };
  }
  static {
    this.\u0275pipe = /* @__PURE__ */ \u0275\u0275definePipe({ name: "mediaUrl", type: _MediaUrlPipe, pure: true, standalone: false });
  }
};
(() => {
  (typeof ngDevMode === "undefined" || ngDevMode) && setClassMetadata(MediaUrlPipe, [{
    type: Pipe,
    args: [{
      name: "mediaUrl",
      standalone: false
    }]
  }], null, null);
})();
var IsStringPipe = class _IsStringPipe {
  // constructor(private get:CloudGetService){}
  transform(val) {
    if (!val)
      return;
    console.log(val.filter((s) => typeof s !== "string"));
  }
  static {
    this.\u0275fac = function IsStringPipe_Factory(__ngFactoryType__) {
      return new (__ngFactoryType__ || _IsStringPipe)();
    };
  }
  static {
    this.\u0275pipe = /* @__PURE__ */ \u0275\u0275definePipe({ name: "isString", type: _IsStringPipe, pure: true, standalone: false });
  }
};
(() => {
  (typeof ngDevMode === "undefined" || ngDevMode) && setClassMetadata(IsStringPipe, [{
    type: Pipe,
    args: [{
      name: "isString",
      standalone: false
    }]
  }], null, null);
})();

// src/app/intranet/systeme/services/cloud-get.service.ts
var CloudGetService = class _CloudGetService {
  static {
    this.\u0275fac = function CloudGetService_Factory(__ngFactoryType__) {
      return new (__ngFactoryType__ || _CloudGetService)();
    };
  }
  static {
    this.\u0275prov = /* @__PURE__ */ \u0275\u0275defineInjectable({ token: _CloudGetService, factory: _CloudGetService.\u0275fac, providedIn: "root" });
  }
};
(() => {
  (typeof ngDevMode === "undefined" || ngDevMode) && setClassMetadata(CloudGetService, [{
    type: Injectable,
    args: [{
      providedIn: "root"
    }]
  }], null, null);
})();

// src/app/intranet/systeme/services/cloud-edit.service.ts
var CloudEditService = class _CloudEditService {
  constructor(http) {
    this.http = http;
    this.api = environment.apiUrl;
  }
  /** Create a collection */
  addCollection(add) {
    return this.http.post(this.getApiBase() + "/collections", this.toCollectionPayload(add));
  }
  /** Update a collection */
  updateCollection(up) {
    return this.http.put(this.getApiBase() + "/collections/" + encodeURIComponent(up.alias), this.toCollectionPayload(up));
  }
  /** Delete a collection */
  deleteCollection(del) {
    this.http.delete(this.getApiBase() + "/collections/" + encodeURIComponent(del)).subscribe({
      next: (resp) => {
        console.log("Next", resp);
      },
      error: (e) => console.error(e),
      complete: () => console.info("complete")
    });
  }
  /** Create a notice */
  addNotice(add) {
    this.http.post(this.getApiBase() + "/notices", this.toNoticePayload(add)).subscribe({
      next: (resp) => {
        console.log("Next", resp);
      },
      error: (e) => console.error(e),
      complete: () => console.info("complete")
    });
  }
  /** Ajouter une liste de notices (généralement 25 max d'un coup) */
  addListeNotices(add) {
    return this.http.post(this.getApiBase() + "/notices/batch", add.map((notice) => this.toNoticePayload(notice)));
  }
  /** Update a notice */
  postNotice(up) {
    this.http.put(this.getApiBase() + "/notices/" + (up.idnotice ?? ""), this.toNoticePayload(up)).subscribe({
      next: (resp) => {
        console.log("Next", resp);
      },
      error: (e) => console.error(e),
      complete: () => console.info("Mise \xE0 jour des notices termin\xE9e")
    });
  }
  /** Delete a notice */
  deleteNotice(del) {
    this.http.delete(this.getApiBase() + "/notices/" + encodeURIComponent(del)).subscribe({
      next: (resp) => {
        console.log("Next", resp);
      },
      error: (e) => console.error(e),
      complete: () => console.info("complete")
    });
  }
  /** Supprimer les notices d'une collection avant de supprimer la collection */
  deleteListeNotices(dels) {
    return this.http.delete(this.getApiBase() + "/notices/batch", { body: dels.map((value) => Number(value)) });
  }
  getApiBase() {
    return this.api || environment.apiUrl;
  }
  toCollectionPayload(collection) {
    return {
      titre: collection.titre,
      alias: collection.alias,
      description: collection.description,
      date: collection.date ?? (/* @__PURE__ */ new Date()).toISOString(),
      type: collection.type,
      createur: collection.createur,
      fonds: collection.fonds ?? "",
      langue: collection.langue ?? collection.lang ?? "fr",
      draft: collection.draft ?? false,
      series: Array.isArray(collection.series) ? collection.series : [...collection.series ?? []],
      notices: Array.isArray(collection.notices) ? collection.notices : [...collection.notices ?? []]
    };
  }
  toNoticePayload(notice) {
    return {
      date: notice.date ?? (/* @__PURE__ */ new Date()).toISOString(),
      prefix: Array.isArray(notice.prefix) ? notice.prefix : [notice.prefix ?? "oai_dc"],
      metadonnees: {
        dc: notice.dc,
        nema: notice.nema ?? {},
        media: notice.media ?? {}
      }
    };
  }
  getCollectionLanguage(collection) {
    if (collection.lang) {
      return collection.lang;
    }
    if (collection.langue) {
      return collection.langue;
    }
    return "fr";
  }
  static {
    this.\u0275fac = function CloudEditService_Factory(__ngFactoryType__) {
      return new (__ngFactoryType__ || _CloudEditService)(\u0275\u0275inject(HttpClient));
    };
  }
  static {
    this.\u0275prov = /* @__PURE__ */ \u0275\u0275defineInjectable({ token: _CloudEditService, factory: _CloudEditService.\u0275fac, providedIn: "root" });
  }
};
(() => {
  (typeof ngDevMode === "undefined" || ngDevMode) && setClassMetadata(CloudEditService, [{
    type: Injectable,
    args: [{
      providedIn: "root"
    }]
  }], () => [{ type: HttpClient }], null);
})();

// node_modules/@angular/material/fesm2022/bottom-sheet.mjs
function MatBottomSheetContainer_ng_template_0_Template(rf, ctx) {
}
var ENTER_ANIMATION = "_mat-bottom-sheet-enter";
var EXIT_ANIMATION = "_mat-bottom-sheet-exit";
var MatBottomSheetContainer = class _MatBottomSheetContainer extends CdkDialogContainer {
  _breakpointSubscription;
  _animationsDisabled = _animationsDisabled();
  _animationState = "void";
  _animationStateChanged = new EventEmitter();
  _destroyed = false;
  constructor() {
    super();
    const breakpointObserver = inject(BreakpointObserver);
    this._breakpointSubscription = breakpointObserver.observe([Breakpoints.Medium, Breakpoints.Large, Breakpoints.XLarge]).subscribe(() => {
      const classList = this._elementRef.nativeElement.classList;
      classList.toggle("mat-bottom-sheet-container-medium", breakpointObserver.isMatched(Breakpoints.Medium));
      classList.toggle("mat-bottom-sheet-container-large", breakpointObserver.isMatched(Breakpoints.Large));
      classList.toggle("mat-bottom-sheet-container-xlarge", breakpointObserver.isMatched(Breakpoints.XLarge));
    });
  }
  enter() {
    if (!this._destroyed) {
      this._animationState = "visible";
      this._changeDetectorRef.markForCheck();
      this._changeDetectorRef.detectChanges();
      if (this._animationsDisabled) {
        this._simulateAnimation(ENTER_ANIMATION);
      }
    }
  }
  exit() {
    if (!this._destroyed) {
      this._elementRef.nativeElement.setAttribute("mat-exit", "");
      this._animationState = "hidden";
      this._changeDetectorRef.markForCheck();
      if (this._animationsDisabled) {
        this._simulateAnimation(EXIT_ANIMATION);
      }
    }
  }
  ngOnDestroy() {
    super.ngOnDestroy();
    this._breakpointSubscription.unsubscribe();
    this._destroyed = true;
  }
  _simulateAnimation(name) {
    this._ngZone.run(() => {
      this._handleAnimationEvent(true, name);
      setTimeout(() => this._handleAnimationEvent(false, name));
    });
  }
  _trapFocus() {
    super._trapFocus({
      preventScroll: true
    });
  }
  _handleAnimationEvent(isStart, animationName) {
    const isEnter = animationName === ENTER_ANIMATION;
    const isExit = animationName === EXIT_ANIMATION;
    if (isEnter || isExit) {
      this._animationStateChanged.emit({
        toState: isEnter ? "visible" : "hidden",
        phase: isStart ? "start" : "done"
      });
    }
  }
  static \u0275fac = function MatBottomSheetContainer_Factory(__ngFactoryType__) {
    return new (__ngFactoryType__ || _MatBottomSheetContainer)();
  };
  static \u0275cmp = /* @__PURE__ */ \u0275\u0275defineComponent({
    type: _MatBottomSheetContainer,
    selectors: [["mat-bottom-sheet-container"]],
    hostAttrs: ["tabindex", "-1", 1, "mat-bottom-sheet-container"],
    hostVars: 9,
    hostBindings: function MatBottomSheetContainer_HostBindings(rf, ctx) {
      if (rf & 1) {
        \u0275\u0275listener("animationstart", function MatBottomSheetContainer_animationstart_HostBindingHandler($event) {
          return ctx._handleAnimationEvent(true, $event.animationName);
        })("animationend", function MatBottomSheetContainer_animationend_HostBindingHandler($event) {
          return ctx._handleAnimationEvent(false, $event.animationName);
        })("animationcancel", function MatBottomSheetContainer_animationcancel_HostBindingHandler($event) {
          return ctx._handleAnimationEvent(false, $event.animationName);
        });
      }
      if (rf & 2) {
        \u0275\u0275attribute("role", ctx._config.role)("aria-modal", ctx._config.ariaModal)("aria-label", ctx._config.ariaLabel);
        \u0275\u0275classProp("mat-bottom-sheet-container-animations-enabled", !ctx._animationsDisabled)("mat-bottom-sheet-container-enter", ctx._animationState === "visible")("mat-bottom-sheet-container-exit", ctx._animationState === "hidden");
      }
    },
    features: [\u0275\u0275InheritDefinitionFeature],
    decls: 1,
    vars: 0,
    consts: [["cdkPortalOutlet", ""]],
    template: function MatBottomSheetContainer_Template(rf, ctx) {
      if (rf & 1) {
        \u0275\u0275template(0, MatBottomSheetContainer_ng_template_0_Template, 0, 0, "ng-template", 0);
      }
    },
    dependencies: [CdkPortalOutlet],
    styles: ["@keyframes _mat-bottom-sheet-enter {\n  from {\n    transform: translateY(100%);\n  }\n  to {\n    transform: none;\n  }\n}\n@keyframes _mat-bottom-sheet-exit {\n  from {\n    transform: none;\n  }\n  to {\n    transform: translateY(100%);\n  }\n}\n.mat-bottom-sheet-container {\n  box-shadow: 0px 8px 10px -5px rgba(0, 0, 0, 0.2), 0px 16px 24px 2px rgba(0, 0, 0, 0.14), 0px 6px 30px 5px rgba(0, 0, 0, 0.12);\n  padding: 8px 16px;\n  min-width: 100vw;\n  box-sizing: border-box;\n  display: block;\n  outline: 0;\n  max-height: 80vh;\n  overflow: auto;\n  position: relative;\n  background: var(--mat-bottom-sheet-container-background-color, var(--mat-sys-surface-container-low));\n  color: var(--mat-bottom-sheet-container-text-color, var(--mat-sys-on-surface));\n  font-family: var(--mat-bottom-sheet-container-text-font, var(--mat-sys-body-large-font));\n  font-size: var(--mat-bottom-sheet-container-text-size, var(--mat-sys-body-large-size));\n  line-height: var(--mat-bottom-sheet-container-text-line-height, var(--mat-sys-body-large-line-height));\n  font-weight: var(--mat-bottom-sheet-container-text-weight, var(--mat-sys-body-large-weight));\n  letter-spacing: var(--mat-bottom-sheet-container-text-tracking, var(--mat-sys-body-large-tracking));\n}\n@media (forced-colors: active) {\n  .mat-bottom-sheet-container {\n    outline: 1px solid;\n  }\n}\n\n.mat-bottom-sheet-container-animations-enabled {\n  transform: translateY(100%);\n}\n.mat-bottom-sheet-container-animations-enabled.mat-bottom-sheet-container-enter {\n  animation: _mat-bottom-sheet-enter 195ms cubic-bezier(0, 0, 0.2, 1) forwards;\n}\n.mat-bottom-sheet-container-animations-enabled.mat-bottom-sheet-container-exit {\n  animation: _mat-bottom-sheet-exit 375ms cubic-bezier(0.4, 0, 1, 1) backwards;\n}\n\n.mat-bottom-sheet-container-xlarge, .mat-bottom-sheet-container-large, .mat-bottom-sheet-container-medium {\n  border-top-left-radius: var(--mat-bottom-sheet-container-shape, 28px);\n  border-top-right-radius: var(--mat-bottom-sheet-container-shape, 28px);\n}\n\n.mat-bottom-sheet-container-medium {\n  min-width: 384px;\n  max-width: calc(100vw - 128px);\n}\n\n.mat-bottom-sheet-container-large {\n  min-width: 512px;\n  max-width: calc(100vw - 256px);\n}\n\n.mat-bottom-sheet-container-xlarge {\n  min-width: 576px;\n  max-width: calc(100vw - 384px);\n}\n"],
    encapsulation: 2,
    changeDetection: 1
  });
};
(() => {
  (typeof ngDevMode === "undefined" || ngDevMode) && setClassMetadata(MatBottomSheetContainer, [{
    type: Component,
    args: [{
      selector: "mat-bottom-sheet-container",
      changeDetection: ChangeDetectionStrategy.Eager,
      encapsulation: ViewEncapsulation.None,
      host: {
        "class": "mat-bottom-sheet-container",
        "[class.mat-bottom-sheet-container-animations-enabled]": "!_animationsDisabled",
        "[class.mat-bottom-sheet-container-enter]": '_animationState === "visible"',
        "[class.mat-bottom-sheet-container-exit]": '_animationState === "hidden"',
        "tabindex": "-1",
        "[attr.role]": "_config.role",
        "[attr.aria-modal]": "_config.ariaModal",
        "[attr.aria-label]": "_config.ariaLabel",
        "(animationstart)": "_handleAnimationEvent(true, $event.animationName)",
        "(animationend)": "_handleAnimationEvent(false, $event.animationName)",
        "(animationcancel)": "_handleAnimationEvent(false, $event.animationName)"
      },
      imports: [CdkPortalOutlet],
      template: "<ng-template cdkPortalOutlet></ng-template>\r\n",
      styles: ["@keyframes _mat-bottom-sheet-enter {\n  from {\n    transform: translateY(100%);\n  }\n  to {\n    transform: none;\n  }\n}\n@keyframes _mat-bottom-sheet-exit {\n  from {\n    transform: none;\n  }\n  to {\n    transform: translateY(100%);\n  }\n}\n.mat-bottom-sheet-container {\n  box-shadow: 0px 8px 10px -5px rgba(0, 0, 0, 0.2), 0px 16px 24px 2px rgba(0, 0, 0, 0.14), 0px 6px 30px 5px rgba(0, 0, 0, 0.12);\n  padding: 8px 16px;\n  min-width: 100vw;\n  box-sizing: border-box;\n  display: block;\n  outline: 0;\n  max-height: 80vh;\n  overflow: auto;\n  position: relative;\n  background: var(--mat-bottom-sheet-container-background-color, var(--mat-sys-surface-container-low));\n  color: var(--mat-bottom-sheet-container-text-color, var(--mat-sys-on-surface));\n  font-family: var(--mat-bottom-sheet-container-text-font, var(--mat-sys-body-large-font));\n  font-size: var(--mat-bottom-sheet-container-text-size, var(--mat-sys-body-large-size));\n  line-height: var(--mat-bottom-sheet-container-text-line-height, var(--mat-sys-body-large-line-height));\n  font-weight: var(--mat-bottom-sheet-container-text-weight, var(--mat-sys-body-large-weight));\n  letter-spacing: var(--mat-bottom-sheet-container-text-tracking, var(--mat-sys-body-large-tracking));\n}\n@media (forced-colors: active) {\n  .mat-bottom-sheet-container {\n    outline: 1px solid;\n  }\n}\n\n.mat-bottom-sheet-container-animations-enabled {\n  transform: translateY(100%);\n}\n.mat-bottom-sheet-container-animations-enabled.mat-bottom-sheet-container-enter {\n  animation: _mat-bottom-sheet-enter 195ms cubic-bezier(0, 0, 0.2, 1) forwards;\n}\n.mat-bottom-sheet-container-animations-enabled.mat-bottom-sheet-container-exit {\n  animation: _mat-bottom-sheet-exit 375ms cubic-bezier(0.4, 0, 1, 1) backwards;\n}\n\n.mat-bottom-sheet-container-xlarge, .mat-bottom-sheet-container-large, .mat-bottom-sheet-container-medium {\n  border-top-left-radius: var(--mat-bottom-sheet-container-shape, 28px);\n  border-top-right-radius: var(--mat-bottom-sheet-container-shape, 28px);\n}\n\n.mat-bottom-sheet-container-medium {\n  min-width: 384px;\n  max-width: calc(100vw - 128px);\n}\n\n.mat-bottom-sheet-container-large {\n  min-width: 512px;\n  max-width: calc(100vw - 256px);\n}\n\n.mat-bottom-sheet-container-xlarge {\n  min-width: 576px;\n  max-width: calc(100vw - 384px);\n}\n"]
    }]
  }], () => [], null);
})();
var MAT_BOTTOM_SHEET_DATA = new InjectionToken("MatBottomSheetData");
var MatBottomSheetConfig = class {
  viewContainerRef;
  injector;
  panelClass;
  direction;
  data = null;
  hasBackdrop = true;
  backdropClass;
  disableClose = false;
  ariaLabel = null;
  ariaModal = false;
  closeOnNavigation = true;
  autoFocus = "first-tabbable";
  restoreFocus = true;
  scrollStrategy;
  height = "";
  minHeight;
  maxHeight;
  bindings;
};
var MatBottomSheetRef = class {
  _ref;
  get instance() {
    return this._ref.componentInstance;
  }
  get componentRef() {
    return this._ref.componentRef;
  }
  containerInstance;
  disableClose;
  _afterOpened = new Subject();
  _result;
  _closeFallbackTimeout;
  constructor(_ref, config, containerInstance) {
    this._ref = _ref;
    this.containerInstance = containerInstance;
    this.disableClose = config.disableClose;
    containerInstance._animationStateChanged.pipe(filter((event) => event.phase === "done" && event.toState === "visible"), take(1)).subscribe(() => {
      this._afterOpened.next();
      this._afterOpened.complete();
    });
    containerInstance._animationStateChanged.pipe(filter((event) => event.phase === "done" && event.toState === "hidden"), take(1)).subscribe(() => {
      clearTimeout(this._closeFallbackTimeout);
      this._ref.close(this._result);
    });
    _ref.overlayRef.detachments().subscribe(() => {
      this._ref.close(this._result);
    });
    merge(this.backdropClick(), this.keydownEvents().pipe(filter((event) => event.keyCode === ESCAPE))).subscribe((event) => {
      if (!this.disableClose && (event.type !== "keydown" || !hasModifierKey(event))) {
        event.preventDefault();
        this.dismiss();
      }
    });
  }
  dismiss(result) {
    if (!this.containerInstance) {
      return;
    }
    this.containerInstance._animationStateChanged.pipe(filter((event) => event.phase === "start"), take(1)).subscribe(() => {
      this._closeFallbackTimeout = setTimeout(() => this._ref.close(this._result), 500);
      this._ref.overlayRef.detachBackdrop();
    });
    this._result = result;
    this.containerInstance.exit();
    this.containerInstance = null;
  }
  afterDismissed() {
    return this._ref.closed;
  }
  afterOpened() {
    return this._afterOpened;
  }
  backdropClick() {
    return this._ref.backdropClick;
  }
  keydownEvents() {
    return this._ref.keydownEvents;
  }
};
var MAT_BOTTOM_SHEET_DEFAULT_OPTIONS = new InjectionToken("mat-bottom-sheet-default-options");
var MatBottomSheet = class _MatBottomSheet {
  _injector = inject(Injector);
  _parentBottomSheet = inject(_MatBottomSheet, {
    optional: true,
    skipSelf: true
  });
  _animationsDisabled = _animationsDisabled();
  _defaultOptions = inject(MAT_BOTTOM_SHEET_DEFAULT_OPTIONS, {
    optional: true
  });
  _bottomSheetRefAtThisLevel = null;
  _dialog = inject(Dialog);
  get _openedBottomSheetRef() {
    const parent = this._parentBottomSheet;
    return parent ? parent._openedBottomSheetRef : this._bottomSheetRefAtThisLevel;
  }
  set _openedBottomSheetRef(value) {
    if (this._parentBottomSheet) {
      this._parentBottomSheet._openedBottomSheetRef = value;
    } else {
      this._bottomSheetRefAtThisLevel = value;
    }
  }
  open(componentOrTemplateRef, config) {
    const _config = __spreadValues(__spreadValues({}, this._defaultOptions || new MatBottomSheetConfig()), config);
    let ref;
    this._dialog.open(componentOrTemplateRef, __spreadProps(__spreadValues({}, _config), {
      disableClose: true,
      closeOnOverlayDetachments: false,
      maxWidth: "100%",
      container: MatBottomSheetContainer,
      scrollStrategy: _config.scrollStrategy || createBlockScrollStrategy(this._injector),
      positionStrategy: createGlobalPositionStrategy(this._injector).centerHorizontally().bottom("0"),
      disableAnimations: this._animationsDisabled,
      templateContext: () => ({
        bottomSheetRef: ref
      }),
      providers: (cdkRef, _cdkConfig, container) => {
        ref = new MatBottomSheetRef(cdkRef, _config, container);
        return [{
          provide: MatBottomSheetRef,
          useValue: ref
        }, {
          provide: MAT_BOTTOM_SHEET_DATA,
          useValue: _config.data
        }];
      }
    }));
    ref.afterDismissed().subscribe(() => {
      if (this._openedBottomSheetRef === ref) {
        this._openedBottomSheetRef = null;
      }
    });
    if (this._openedBottomSheetRef) {
      this._openedBottomSheetRef.afterDismissed().subscribe(() => ref.containerInstance?.enter());
      this._openedBottomSheetRef.dismiss();
    } else {
      ref.containerInstance.enter();
    }
    this._openedBottomSheetRef = ref;
    return ref;
  }
  dismiss(result) {
    if (this._openedBottomSheetRef) {
      this._openedBottomSheetRef.dismiss(result);
    }
  }
  ngOnDestroy() {
    if (this._bottomSheetRefAtThisLevel) {
      this._bottomSheetRefAtThisLevel.dismiss();
    }
  }
  static \u0275fac = function MatBottomSheet_Factory(__ngFactoryType__) {
    return new (__ngFactoryType__ || _MatBottomSheet)();
  };
  static \u0275prov = /* @__PURE__ */ \u0275\u0275defineService({
    token: _MatBottomSheet,
    factory: _MatBottomSheet.\u0275fac
  });
};
(() => {
  (typeof ngDevMode === "undefined" || ngDevMode) && setClassMetadata(MatBottomSheet, [{
    type: Service
  }], null, null);
})();
var MatBottomSheetModule = class _MatBottomSheetModule {
  static \u0275fac = function MatBottomSheetModule_Factory(__ngFactoryType__) {
    return new (__ngFactoryType__ || _MatBottomSheetModule)();
  };
  static \u0275mod = /* @__PURE__ */ \u0275\u0275defineNgModule({
    type: _MatBottomSheetModule,
    imports: [DialogModule, PortalModule, MatBottomSheetContainer],
    exports: [MatBottomSheetContainer, BidiModule]
  });
  static \u0275inj = /* @__PURE__ */ \u0275\u0275defineInjector({
    providers: [MatBottomSheet],
    imports: [DialogModule, PortalModule, BidiModule]
  });
};
(() => {
  (typeof ngDevMode === "undefined" || ngDevMode) && setClassMetadata(MatBottomSheetModule, [{
    type: NgModule,
    args: [{
      imports: [DialogModule, PortalModule, MatBottomSheetContainer],
      exports: [MatBottomSheetContainer, BidiModule],
      providers: [MatBottomSheet]
    }]
  }], null, null);
})();

// src/app/intranet/systeme/services/media.service.ts
var MediaService = class _MediaService {
  constructor(http) {
    this.http = http;
    this.dataStorage = environment.apiUrl;
    this.initMedias = [];
    this.loadAllMedias();
  }
  /**
   * @method createMedia() - Retourne un obs. d'un create de media
   * @returns {Observable}
   */
  createMedia(media) {
    const formData = new FormData();
    formData.append("file", media.file ?? media);
    formData.append("prefix", media.prefix ?? "default");
    return this.http.post(this.dataStorage + "/media", formData);
  }
  /**
   * @method readMedia() - Retourne un obs. d'un read de media
   * @returns {Observable}
   */
  readMedia(idMedia) {
    return this.http.get(this.dataStorage + "/media/" + idMedia);
  }
  /**
   * @method createMedia() - Retourne un obs. d'un update de media
   * @returns {Observable}
   */
  updateMedia(media) {
    return this.http.put(this.dataStorage + "/media/" + media._id, media);
  }
  /**
   * @method createMedia() - Retourne un obs. d'un delete de media
   * @returns {Observable}
   */
  deleteMedia(media) {
    return this.http.delete(this.dataStorage + "/media/" + media._id);
  }
  /**
   * @method readAllMedia() - Retourne un obs. d'un read de tous les medias
   * @returns {Observable}
   */
  readAllMedia() {
    return this.http.get(this.dataStorage + "/media");
  }
  /**
   * @method loadAllMedias() - Enregistre la liste des médias dans une variables
   */
  loadAllMedias() {
    this.readAllMedia().subscribe((data) => {
      this.initMedias = data;
    });
  }
  /**
   * @method testCrudMedia() - test du service
   * @returns {Observable}
   */
  testCrudMedia() {
  }
  static {
    this.\u0275fac = function MediaService_Factory(__ngFactoryType__) {
      return new (__ngFactoryType__ || _MediaService)(\u0275\u0275inject(HttpClient));
    };
  }
  static {
    this.\u0275prov = /* @__PURE__ */ \u0275\u0275defineInjectable({ token: _MediaService, factory: _MediaService.\u0275fac, providedIn: "root" });
  }
};
(() => {
  (typeof ngDevMode === "undefined" || ngDevMode) && setClassMetadata(MediaService, [{
    type: Injectable,
    args: [{
      providedIn: "root"
    }]
  }], () => [{ type: HttpClient }], null);
})();

// src/app/intranet/partage/option-pop-in/option-pop-in.component.ts
var _c0 = (a0) => ["/intranet/medias/afficher", a0];
var OptionPopInComponent = class _OptionPopInComponent {
  constructor(bottomSheetRef, notificationService, data, mediaService) {
    this.bottomSheetRef = bottomSheetRef;
    this.notificationService = notificationService;
    this.data = data;
    this.mediaService = mediaService;
  }
  /**
   * @method openLink() - Desactive le pop in apres choix de l'utilisateur
   * @param {MouseEvent} event - event du lien à empecher
   */
  openLink(event) {
    this.bottomSheetRef.dismiss();
    event.preventDefault();
  }
  /**
   * @method openFiche() - Desactive le pop in apres choix de l'utilisateur
   * @param {MouseEvent} event event du lien à empecher
   */
  openFiche(event) {
    this.bottomSheetRef.dismiss();
    event.preventDefault();
  }
  static {
    this.\u0275fac = function OptionPopInComponent_Factory(__ngFactoryType__) {
      return new (__ngFactoryType__ || _OptionPopInComponent)(\u0275\u0275directiveInject(MatBottomSheetRef), \u0275\u0275directiveInject(NotificationService), \u0275\u0275directiveInject(MAT_BOTTOM_SHEET_DATA), \u0275\u0275directiveInject(MediaService));
    };
  }
  static {
    this.\u0275cmp = /* @__PURE__ */ \u0275\u0275defineComponent({ type: _OptionPopInComponent, selectors: [["app-option-pop-in"]], standalone: false, decls: 16, vars: 3, consts: [["href", "", 3, "click"], ["href", "", 3, "click", "routerLink"], ["href", "", "routerLink", "/intranet/medias/modifier", 3, "click"]], template: function OptionPopInComponent_Template(rf, ctx) {
      if (rf & 1) {
        \u0275\u0275elementStart(0, "nav")(1, "a", 0);
        \u0275\u0275listener("click", function OptionPopInComponent_Template_a_click_1_listener($event) {
          return ctx.openLink($event);
        });
        \u0275\u0275elementStart(2, "span");
        \u0275\u0275text(3, "Selection");
        \u0275\u0275elementEnd();
        \u0275\u0275elementStart(4, "span");
        \u0275\u0275text(5, "Ajouter ce m\xE9dia \xE0 la selection pour cr\xE9er une collection");
        \u0275\u0275elementEnd()();
        \u0275\u0275elementStart(6, "a", 1);
        \u0275\u0275listener("click", function OptionPopInComponent_Template_a_click_6_listener($event) {
          return ctx.openLink($event);
        });
        \u0275\u0275elementStart(7, "span");
        \u0275\u0275text(8, "M\xE9dia");
        \u0275\u0275elementEnd();
        \u0275\u0275elementStart(9, "span");
        \u0275\u0275text(10, "Voir la fiche du M\xE9dia");
        \u0275\u0275elementEnd()();
        \u0275\u0275elementStart(11, "a", 2);
        \u0275\u0275listener("click", function OptionPopInComponent_Template_a_click_11_listener($event) {
          return ctx.openLink($event);
        });
        \u0275\u0275elementStart(12, "span");
        \u0275\u0275text(13, "M\xE9dia");
        \u0275\u0275elementEnd();
        \u0275\u0275elementStart(14, "span");
        \u0275\u0275text(15, "Modifier les informations de ce M\xE9dia");
        \u0275\u0275elementEnd()()();
      }
      if (rf & 2) {
        \u0275\u0275advance(6);
        \u0275\u0275property("routerLink", \u0275\u0275pureFunction1(1, _c0, ctx.data.idMediaSelected));
      }
    }, dependencies: [RouterLink], encapsulation: 2, changeDetection: 1 });
  }
};
(() => {
  (typeof ngDevMode === "undefined" || ngDevMode) && setClassMetadata(OptionPopInComponent, [{
    type: Component,
    args: [{ selector: "app-option-pop-in", changeDetection: ChangeDetectionStrategy.Eager, standalone: false, template: `<nav>\r
  <a href (click)="openLink($event)">\r
    <span>Selection</span>\r
    <span>Ajouter ce m\xE9dia \xE0 la selection pour cr\xE9er une collection</span>\r
  </a>\r
\r
  <a href [routerLink]="['/intranet/medias/afficher', data.idMediaSelected]" (click)="openLink($event)">\r
    <span>M\xE9dia</span>\r
    <span>Voir la fiche du M\xE9dia</span>\r
  </a>\r
\r
  <a href routerLink="/intranet/medias/modifier" (click)="openLink($event)">\r
    <span>M\xE9dia</span>\r
    <span>Modifier les informations de ce M\xE9dia</span>\r
  </a>\r
</nav>\r
` }]
  }], () => [{ type: MatBottomSheetRef }, { type: NotificationService }, { type: void 0, decorators: [{
    type: Inject,
    args: [MAT_BOTTOM_SHEET_DATA]
  }] }, { type: MediaService }], null);
})();
(() => {
  (typeof ngDevMode === "undefined" || ngDevMode) && \u0275setClassDebugInfo(OptionPopInComponent, { className: "OptionPopInComponent", filePath: "src/app/intranet/partage/option-pop-in/option-pop-in.component.ts", lineNumber: 14 });
})();

// src/app/intranet/intranet.module.ts
var IntranetModule = class _IntranetModule {
  static {
    this.\u0275fac = function IntranetModule_Factory(__ngFactoryType__) {
      return new (__ngFactoryType__ || _IntranetModule)();
    };
  }
  static {
    this.\u0275mod = /* @__PURE__ */ \u0275\u0275defineNgModule({ type: _IntranetModule });
  }
  static {
    this.\u0275inj = /* @__PURE__ */ \u0275\u0275defineInjector({ providers: [
      UtilsService,
      NotificationService,
      CloudGetService,
      CloudEditService
    ], imports: [
      CommonModule,
      IntranetRoutingModule,
      MaterialModule,
      FormsModule,
      ReactiveFormsModule
    ] });
  }
};
(() => {
  (typeof ngDevMode === "undefined" || ngDevMode) && setClassMetadata(IntranetModule, [{
    type: NgModule,
    args: [{
      imports: [
        CommonModule,
        IntranetRoutingModule,
        MaterialModule,
        FormsModule,
        ReactiveFormsModule
      ],
      providers: [
        UtilsService,
        NotificationService,
        CloudGetService,
        CloudEditService
      ],
      declarations: [
        SidenavComponent,
        InterfaceComponent,
        OptionPopInComponent,
        NoticeComponent,
        CollectionComponent,
        NoticesComponent,
        CollectionsComponent,
        FiltrePipe,
        FiltreNoticesPipe,
        ProposalPendingCountPipe,
        MediaUrlPipe,
        ParametresComponent,
        ProfilComponent,
        ScanComponent,
        MappingComponent,
        PrefixsComponent
      ]
    }]
  }], null, null);
})();
export {
  IntranetModule
};
//# sourceMappingURL=intranet.module-T7F2XWFP.js.map
