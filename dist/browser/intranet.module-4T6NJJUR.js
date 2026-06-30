import {
  AuthService,
  NotificationService,
  TokenService,
  environment
} from "./chunk-ZPAYJKCF.js";
import {
  UtilsService
} from "./chunk-H7QE65ZE.js";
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
  Inject,
  Injectable,
  InjectionToken,
  Injector,
  Input,
  KeyValuePipe,
  MatChip,
  MatChipListbox,
  MatChipRemove,
  MatExpansionPanel,
  MatExpansionPanelDescription,
  MatExpansionPanelHeader,
  MatExpansionPanelTitle,
  MatIcon,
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
  take,
  ɵNgNoValidate,
  ɵNgSelectMultipleOption,
  ɵsetClassDebugInfo,
  ɵɵInheritDefinitionFeature,
  ɵɵadvance,
  ɵɵattribute,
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
} from "./chunk-QX7SOQCD.js";

// src/app/intranet/systeme/modeles/Types.ts
var CollectionCloud = class {
  constructor() {
    this.idcollection = "";
    this.title = "";
    this.alias = "";
    this.setname = "";
    this.description = "";
    this.typecollection = "images";
    this.creator = "";
    this.languages = /* @__PURE__ */ new Set();
    this.notices = /* @__PURE__ */ new Set();
    this.series = /* @__PURE__ */ new Set();
    this.draft = true;
  }
};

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
      titre: collection.title,
      alias: collection.alias,
      description: collection.description,
      date: collection.timecode ?? (/* @__PURE__ */ new Date()).toISOString(),
      type: collection.typecollection,
      createur: collection.creator,
      fonds: collection.funds ?? "",
      langue: this.getCollectionLanguage(collection),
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
    if (Array.isArray(collection.languages)) {
      return collection.languages[0] ?? "fr";
    }
    if (collection.languages instanceof Set) {
      const values = Array.from(collection.languages);
      return values[0] ?? "fr";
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

// src/app/intranet/systeme/services/cloud-get.service.ts
var CloudGetService = class _CloudGetService {
  constructor(http, set) {
    this.http = http;
    this.set = set;
    this.config = { stockage: "", schemas: {}, source: environment.source };
    this.prefixs = [];
    this.collections = [];
    this.collection = new CollectionCloud();
    this.notices = [];
    this.notice = {};
    this.scannedFolders = [];
    this.load = false;
    this.fakeId = "";
    console.log("Appel de la config");
    this.getCloudConfig();
  }
  init() {
    this.collection = new CollectionCloud();
    this.notices = [];
    this.notice = {};
    this.scannedFolders = [];
    this.scannedData = [];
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
        this.getCollections();
        for (let s in this.config.schemas) {
          if (typeof this.config.schemas[s] !== "string")
            this.prefixs.push(this.config.schemas[s]);
        }
      },
      error: (e) => console.error("Erreur chargement configuration", e),
      complete: () => console.log("Configuration charg\xE9e", this.config)
    });
  }
  /** Get the list of available collections */
  getCollections() {
    this.http.get(this.api + "/collections").subscribe({
      next: (collections) => {
        this.collections = collections.map((collection) => this.normalizeCollection(collection));
      },
      error: (er) => console.log(er),
      complete: () => console.log("Collections charg\xE9es")
    });
  }
  /** Get list of notices from a collection */
  getNoticesByCollec(ids) {
    this.http.get(this.api + "/notices").subscribe({
      next: (resp) => {
        const selectedIds = new Set(Array.from(ids).map((id) => String(id)));
        this.notices = resp.filter((notice) => selectedIds.has(String(notice.id ?? notice.idnotice))).map((notice) => this.normalizeNotice(notice));
      },
      error: (er) => console.log(er),
      complete: () => console.log("Notices de la collection charg\xE9es")
    });
  }
  /** Get list of folders in S3 */
  getFolders() {
    this.load = true;
    this.scannedFolders = [];
    this.http.get(this.api + "/xmp").subscribe({
      next: (resp) => {
        this.scannedFolders = resp;
      },
      error: (e) => {
        console.error(e);
        this.load = false;
      },
      complete: () => this.load = false
    });
  }
  /** Scan a folder and get data from XMP lambda */
  scanFolder(dir) {
    this.load = true;
    this.http.post(this.api + "/xmp", { body: dir }).subscribe({
      next: (resp) => {
        console.log(resp);
        this.scannedCollection = new CollectionCloud();
        this.setScannedData(dir, resp);
      },
      error: (e) => {
        console.error(e);
        this.load = false;
      },
      complete: () => this.load = false
    });
  }
  /** setSetNotices */
  setScannedData(dir, ar) {
    this.scannedData = [];
    this.fakeId = (Math.random() + 1).toString(36).substring(7) + "_" + dir.replace(/\s/g, "-").toLowerCase() + "_";
    ar.forEach((n) => {
      if (n?.oai_media?.size > 0)
        this.scannedData.push(this.setNotice(dir, n));
    });
  }
  /** Generate notice from scanned data */
  setNotice(dir, n) {
    let notice = {};
    if (Object.keys(n).length > 0) {
      notice.dc = n.dc ?? n.oai_dc ?? {};
      notice.prefix = ["oai_dc"];
      const nema = n.nema ?? n.oai_nema;
      if (nema) {
        notice.nema = nema;
        notice.prefix.push("oai_nema");
      } else {
        notice.nema = {};
      }
      if (n.oai_media)
        notice.media = n.oai_media;
      notice.idnotice = this.setIdNotices(dir, notice);
      this.setScannedCollection(notice);
    }
    return notice;
  }
  /** Create ID for notices from the object's data */
  setIdNotices(dir, n) {
    let rand = this.fakeId;
    rand += n.media?.file ? n.media.file.toLowerCase() : "";
    return rand;
  }
  /** Get data to create a collection from scanned set of data */
  setScannedCollection(n) {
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
      series.forEach((s) => this.scannedCollection.series.add(s.trim()));
    }
    this.scannedCollection.notices.add(n.idnotice);
    if (this.scannedCollection.title.length == 0 && nema.collection_name)
      this.scannedCollection.title = nema.collection_name;
    if (this.scannedCollection.alias.length == 0 && nema.set_name)
      this.scannedCollection.alias = nema.set_name.toLowerCase().replace(" ", "-");
    if (this.scannedCollection.setname.length == 0 && nema.set_name)
      this.scannedCollection.setname = nema.set_name;
    if (this.scannedCollection.creator.length == 0 && nema.collection_manager)
      this.scannedCollection.creator = nema.collection_manager;
    if (!this.scannedCollection.timecode)
      this.scannedCollection.timecode = Date.now();
    if (this.scannedCollection.description.length == 0 && nema.collection_infos)
      this.scannedCollection.description = nema.collection_infos;
    if (!this.scannedCollection.funds && nema.collection_funds)
      this.scannedCollection.funds = nema.collection_funds;
    if (dc.language)
      this.scannedCollection.languages.add(dc.language);
    if (!this.scannedCollection.publisher && (nema.publisher || nema.who_scans))
      this.scannedCollection.publisher = nema.publisher ? nema.publisher : nema.who_scans;
    if (dc.format && (dc.format.indexOf("video") != -1 || dc.format.indexOf("audio") != -1))
      this.scannedCollection.typecollection = "multimedia";
  }
  /** Create or update notices */
  sendCloudNotices() {
    this.load = true;
    this.set.addListeNotices(this.scannedData).subscribe({
      next: (resp) => {
        console.log("Cr\xE9ation d'une liste de notices", resp);
      },
      error: (e) => {
        console.error("Erreur sur la cr\xE9ation des notices : ", e);
        this.load = false;
      },
      complete: () => {
        console.log("Envoi des notices termin\xE9");
        this.sendCloudCollection();
      }
    });
  }
  /** Edit and manage the scanned collection and send it to database */
  sendCloudCollection() {
    this.scannedCollection.series = [...this.scannedCollection.series];
    this.scannedCollection.notices = [...this.scannedCollection.notices];
    this.scannedCollection.languages = [...this.scannedCollection.languages];
    this.scannedCollection.idcollection = this.fakeId;
    this.set.addCollection(this.scannedCollection).subscribe({
      next: (resp) => {
        console.log("Next", resp);
      },
      error: (e) => {
        this.load = false;
        console.error("Notices ok mais la collection bloque", e);
      },
      complete: () => {
        this.load = false;
        this.collections.push(this.scannedCollection);
        console.info("Collection ajout\xE9e apr\xE8s ses notices");
      }
    });
  }
  /** Delete collection's notices then the collection itself */
  delCloudNotices() {
    this.load = true;
    this.set.deleteListeNotices(this.collection.notices).subscribe({
      next: (resp) => {
        console.log("Next", resp);
      },
      error: (e) => {
        this.load = false;
        console.error(e);
      },
      complete: () => {
        this.load = false;
        console.info("complete");
      }
    });
  }
  normalizeCollection(payload) {
    return {
      idcollection: payload.id ?? payload.idcollection ?? "",
      title: payload.titre ?? payload.title ?? "",
      alias: payload.alias ?? "",
      setname: payload.setname ?? payload.alias ?? "",
      description: payload.description ?? "",
      typecollection: payload.type ?? payload.typecollection ?? "images",
      creator: payload.createur ?? payload.creator ?? "",
      funds: payload.fonds ?? payload.funds ?? "",
      languages: payload.langue ? [payload.langue] : [],
      timecode: payload.date ?? payload.timecode ?? "",
      publisher: payload.publisher ?? "",
      notices: this.ensureArray(payload.notices),
      series: this.ensureArray(payload.series),
      draft: false,
      lang: payload.langue ?? payload.lang ?? ""
    };
  }
  ensureArray(value) {
    if (!value)
      return [];
    if (Array.isArray(value))
      return value;
    if (typeof value === "string") {
      try {
        const parsed = JSON.parse(value);
        return Array.isArray(parsed) ? parsed : [];
      } catch (e) {
        return [];
      }
    }
    return [];
  }
  normalizeNotice(payload) {
    const meta = payload.metadonnees ?? {};
    return {
      idnotice: payload.id ?? payload.idnotice ?? "",
      date: payload.date,
      prefix: Array.isArray(payload.prefix) ? payload.prefix : payload.prefix ? [payload.prefix] : [],
      dc: meta.dc ?? payload.dc ?? {},
      nema: meta.nema ?? payload.nema ?? {},
      media: meta.media ?? payload.media ?? {},
      selected: false
    };
  }
  static {
    this.\u0275fac = function CloudGetService_Factory(__ngFactoryType__) {
      return new (__ngFactoryType__ || _CloudGetService)(\u0275\u0275inject(HttpClient), \u0275\u0275inject(CloudEditService));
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
  }], () => [{ type: HttpClient }, { type: CloudEditService }], null);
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
    this.\u0275cmp = /* @__PURE__ */ \u0275\u0275defineComponent({ type: _SidenavComponent, selectors: [["app-sidenav"]], standalone: false, decls: 34, vars: 3, consts: [[1, "logo"], ["href", "", "routerLink", "/intranet", "title", "Nemateria || Valorisation de collections num\xE9ris\xE9es"], ["src", "./assets/img/Logo_Nemateria_v.png", "alt", "Nemateria || Valorisation de collections num\xE9ris\xE9es"], ["routerLinkActive", "active", "routerLink", "/intranet/collections", 3, "matTooltip"], ["routerLinkActive", "active", "routerLink", "/intranet/scan", 3, "matTooltip"], ["routerLinkActive", "active", "routerLink", "/intranet/prefixs", 3, "matTooltip"], [1, "settings"], ["routerLinkActive", "active", "matTooltip", "Se d\xE9connecter", 3, "click"], ["routerLinkActive", "active", "routerLink", "/intranet/profil", "matTooltip", "Acc\xE9der \xE0 mon profil"], ["routerLinkActive", "active", "routerLink", "/intranet/aide", "matTooltip", "Un peu d'aide ?"], ["routerLinkActive", "active", "routerLink", "/intranet/parametres", "matTooltip", "Votre profil et vos param\xE8tres"]], template: function SidenavComponent_Template(rf, ctx) {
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
        \u0275\u0275element(15, "hr");
        \u0275\u0275elementStart(16, "li")(17, "a", 5)(18, "mat-icon");
        \u0275\u0275text(19, "perm_data_setting");
        \u0275\u0275elementEnd()()();
        \u0275\u0275element(20, "hr");
        \u0275\u0275elementEnd()();
        \u0275\u0275elementStart(21, "section", 6)(22, "a", 7);
        \u0275\u0275listener("click", function SidenavComponent_Template_a_click_22_listener() {
          return ctx.authServ.deconnexion();
        });
        \u0275\u0275elementStart(23, "mat-icon");
        \u0275\u0275text(24, "remove_circle_outline");
        \u0275\u0275elementEnd()();
        \u0275\u0275elementStart(25, "a", 8)(26, "mat-icon");
        \u0275\u0275text(27, "account_circle");
        \u0275\u0275elementEnd()();
        \u0275\u0275elementStart(28, "a", 9)(29, "mat-icon");
        \u0275\u0275text(30, "help_outline");
        \u0275\u0275elementEnd()();
        \u0275\u0275elementStart(31, "a", 10)(32, "mat-icon");
        \u0275\u0275text(33, "settings");
        \u0275\u0275elementEnd()()();
      }
      if (rf & 2) {
        \u0275\u0275advance(7);
        \u0275\u0275property("matTooltip", ctx.l.t["MENU_COLLECTIONS_DESCR"]);
        \u0275\u0275advance(5);
        \u0275\u0275property("matTooltip", ctx.l.t["MENU_SCAN_DESCR"]);
        \u0275\u0275advance(5);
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
  constructor(get) {
    this.get = get;
  }
  ngOnInit() {
  }
  static {
    this.\u0275fac = function InterfaceComponent_Factory(__ngFactoryType__) {
      return new (__ngFactoryType__ || _InterfaceComponent)(\u0275\u0275directiveInject(CloudGetService));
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
        \u0275\u0275conditional(ctx.get.load ? 0 : -1);
      }
    }, dependencies: [RouterOutlet, MatProgressSpinner, SidenavComponent], styles: ["\nmain[_ngcontent-%COMP%] {\n  display: inline-flex;\n}\nsection[_ngcontent-%COMP%]:nth-child(1) {\n  width: 90px;\n  background-color: #304753;\n}\nsection[_ngcontent-%COMP%]:nth-child(2) {\n  width: calc(100% - 90px);\n  height: 100vh;\n  flex-flow: column nowrap;\n}\napp-sidenav[_ngcontent-%COMP%] {\n  position: relative;\n}\n/*# sourceMappingURL=interface.component.css.map */"], changeDetection: 1 });
  }
};
(() => {
  (typeof ngDevMode === "undefined" || ngDevMode) && setClassMetadata(InterfaceComponent, [{
    type: Component,
    args: [{ selector: "app-interface", changeDetection: ChangeDetectionStrategy.Eager, standalone: false, template: '@if (get.load) {\n  <div id="loader">\n    <mat-spinner></mat-spinner>\n  </div>\n}\n<main>\n  <section>\n    <app-sidenav></app-sidenav>\n  </section>\n  <section>\n    <!-- <app-header></app-header> -->\n    <router-outlet></router-outlet>\n  </section>\n</main>\n', styles: ["/* src/app/intranet/partage/interface/interface.component.css */\nmain {\n  display: inline-flex;\n}\nsection:nth-child(1) {\n  width: 90px;\n  background-color: #304753;\n}\nsection:nth-child(2) {\n  width: calc(100% - 90px);\n  height: 100vh;\n  flex-flow: column nowrap;\n}\napp-sidenav {\n  position: relative;\n}\n/*# sourceMappingURL=interface.component.css.map */\n"] }]
  }], () => [{ type: CloudGetService }], null);
})();
(() => {
  (typeof ngDevMode === "undefined" || ngDevMode) && \u0275setClassDebugInfo(InterfaceComponent, { className: "InterfaceComponent", filePath: "src/app/intranet/partage/interface/interface.component.ts", lineNumber: 11 });
})();

// src/app/intranet/notice/notice.component.ts
function NoticeComponent_Conditional_6_Template(rf, ctx) {
  if (rf & 1) {
    \u0275\u0275elementStart(0, "p");
    \u0275\u0275element(1, "img", 2);
    \u0275\u0275elementEnd();
  }
  if (rf & 2) {
    const ctx_r0 = \u0275\u0275nextContext();
    \u0275\u0275advance();
    \u0275\u0275property("src", ctx_r0.get.notice["media"].url, \u0275\u0275sanitizeUrl);
  }
}
function NoticeComponent_Conditional_7_Template(rf, ctx) {
  if (rf & 1) {
    \u0275\u0275elementStart(0, "p", 1)(1, "video", 3);
    \u0275\u0275element(2, "source", 4);
    \u0275\u0275elementEnd()();
  }
  if (rf & 2) {
    const ctx_r0 = \u0275\u0275nextContext();
    \u0275\u0275advance(2);
    \u0275\u0275property("src", ctx_r0.get.notice["media"].url)("type", ctx_r0.get.notice["dc"].format);
  }
}
function NoticeComponent_Conditional_8_Template(rf, ctx) {
  if (rf & 1) {
    \u0275\u0275elementStart(0, "p", 1);
    \u0275\u0275element(1, "source", 4);
    \u0275\u0275elementEnd();
  }
  if (rf & 2) {
    const ctx_r0 = \u0275\u0275nextContext();
    \u0275\u0275advance();
    \u0275\u0275property("src", ctx_r0.get.notice["media"].url)("type", ctx_r0.get.notice["dc"].format);
  }
}
function NoticeComponent_Conditional_9_Template(rf, ctx) {
  if (rf & 1) {
    \u0275\u0275elementStart(0, "p");
    \u0275\u0275element(1, "iframe", 2);
    \u0275\u0275elementEnd();
  }
  if (rf & 2) {
    const ctx_r0 = \u0275\u0275nextContext();
    \u0275\u0275advance();
    \u0275\u0275property("src", ctx_r0.dom.bypassSecurityTrustResourceUrl(ctx_r0.get.notice["media"].url), \u0275\u0275sanitizeResourceUrl);
  }
}
function NoticeComponent_Conditional_10_For_3_Conditional_1_Template(rf, ctx) {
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
function NoticeComponent_Conditional_10_For_3_Conditional_2_For_4_Conditional_1_Template(rf, ctx) {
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
function NoticeComponent_Conditional_10_For_3_Conditional_2_For_4_Conditional_2_For_4_Conditional_1_Template(rf, ctx) {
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
function NoticeComponent_Conditional_10_For_3_Conditional_2_For_4_Conditional_2_For_4_Conditional_2_For_4_Template(rf, ctx) {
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
function NoticeComponent_Conditional_10_For_3_Conditional_2_For_4_Conditional_2_For_4_Conditional_2_Template(rf, ctx) {
  if (rf & 1) {
    \u0275\u0275elementStart(0, "strong");
    \u0275\u0275text(1);
    \u0275\u0275elementEnd();
    \u0275\u0275elementStart(2, "ul");
    \u0275\u0275repeaterCreate(3, NoticeComponent_Conditional_10_For_3_Conditional_2_For_4_Conditional_2_For_4_Conditional_2_For_4_Template, 4, 2, "li", null, \u0275\u0275repeaterTrackByIdentity);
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
function NoticeComponent_Conditional_10_For_3_Conditional_2_For_4_Conditional_2_For_4_Template(rf, ctx) {
  if (rf & 1) {
    \u0275\u0275elementStart(0, "li");
    \u0275\u0275conditionalCreate(1, NoticeComponent_Conditional_10_For_3_Conditional_2_For_4_Conditional_2_For_4_Conditional_1_Template, 4, 2, "span")(2, NoticeComponent_Conditional_10_For_3_Conditional_2_For_4_Conditional_2_For_4_Conditional_2_Template, 6, 3);
    \u0275\u0275elementEnd();
  }
  if (rf & 2) {
    const l_r4 = ctx.$implicit;
    const ctx_r0 = \u0275\u0275nextContext(6);
    \u0275\u0275advance();
    \u0275\u0275conditional(ctx_r0.utils.typeOf(l_r4.value) !== "object" ? 1 : 2);
  }
}
function NoticeComponent_Conditional_10_For_3_Conditional_2_For_4_Conditional_2_Template(rf, ctx) {
  if (rf & 1) {
    \u0275\u0275elementStart(0, "strong");
    \u0275\u0275text(1);
    \u0275\u0275elementEnd();
    \u0275\u0275elementStart(2, "ul");
    \u0275\u0275repeaterCreate(3, NoticeComponent_Conditional_10_For_3_Conditional_2_For_4_Conditional_2_For_4_Template, 3, 1, "li", null, \u0275\u0275repeaterTrackByIdentity);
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
function NoticeComponent_Conditional_10_For_3_Conditional_2_For_4_Template(rf, ctx) {
  if (rf & 1) {
    \u0275\u0275elementStart(0, "li");
    \u0275\u0275conditionalCreate(1, NoticeComponent_Conditional_10_For_3_Conditional_2_For_4_Conditional_1_Template, 4, 2, "span")(2, NoticeComponent_Conditional_10_For_3_Conditional_2_For_4_Conditional_2_Template, 6, 3);
    \u0275\u0275elementEnd();
  }
  if (rf & 2) {
    const m_r3 = ctx.$implicit;
    const ctx_r0 = \u0275\u0275nextContext(4);
    \u0275\u0275advance();
    \u0275\u0275conditional(ctx_r0.utils.typeOf(m_r3.value) !== "object" ? 1 : 2);
  }
}
function NoticeComponent_Conditional_10_For_3_Conditional_2_Template(rf, ctx) {
  if (rf & 1) {
    \u0275\u0275elementStart(0, "strong");
    \u0275\u0275text(1);
    \u0275\u0275elementEnd();
    \u0275\u0275elementStart(2, "ul");
    \u0275\u0275repeaterCreate(3, NoticeComponent_Conditional_10_For_3_Conditional_2_For_4_Template, 3, 1, "li", null, \u0275\u0275repeaterTrackByIdentity);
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
function NoticeComponent_Conditional_10_For_3_Template(rf, ctx) {
  if (rf & 1) {
    \u0275\u0275elementStart(0, "li");
    \u0275\u0275conditionalCreate(1, NoticeComponent_Conditional_10_For_3_Conditional_1_Template, 4, 2, "span")(2, NoticeComponent_Conditional_10_For_3_Conditional_2_Template, 6, 3);
    \u0275\u0275elementEnd();
  }
  if (rf & 2) {
    const n_r2 = ctx.$implicit;
    const ctx_r0 = \u0275\u0275nextContext(2);
    \u0275\u0275advance();
    \u0275\u0275conditional(ctx_r0.utils.typeOf(n_r2.value) !== "object" ? 1 : 2);
  }
}
function NoticeComponent_Conditional_10_Template(rf, ctx) {
  if (rf & 1) {
    \u0275\u0275elementStart(0, "article")(1, "ul");
    \u0275\u0275repeaterCreate(2, NoticeComponent_Conditional_10_For_3_Template, 3, 1, "li", null, \u0275\u0275repeaterTrackByIdentity);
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
      return new (__ngFactoryType__ || _NoticeComponent)(\u0275\u0275directiveInject(CloudGetService), \u0275\u0275directiveInject(UtilsService), \u0275\u0275directiveInject(DomSanitizer), \u0275\u0275directiveInject(AuthService));
    };
  }
  static {
    this.\u0275cmp = /* @__PURE__ */ \u0275\u0275defineComponent({ type: _NoticeComponent, selectors: [["app-notice"]], inputs: { idNotice: "idNotice" }, outputs: { fermer: "fermer" }, standalone: false, decls: 11, vars: 6, consts: [[3, "click"], [1, "media"], [3, "src"], ["controls", ""], [3, "src", "type"]], template: function NoticeComponent_Template(rf, ctx) {
      if (rf & 1) {
        \u0275\u0275elementStart(0, "section")(1, "mat-icon", 0);
        \u0275\u0275listener("click", function NoticeComponent_Template_mat_icon_click_1_listener() {
          return ctx.fermer.emit(false);
        });
        \u0275\u0275text(2, "close");
        \u0275\u0275elementEnd();
        \u0275\u0275elementStart(3, "header")(4, "h1");
        \u0275\u0275text(5);
        \u0275\u0275elementEnd();
        \u0275\u0275conditionalCreate(6, NoticeComponent_Conditional_6_Template, 2, 1, "p");
        \u0275\u0275conditionalCreate(7, NoticeComponent_Conditional_7_Template, 3, 2, "p", 1);
        \u0275\u0275conditionalCreate(8, NoticeComponent_Conditional_8_Template, 2, 2, "p", 1);
        \u0275\u0275conditionalCreate(9, NoticeComponent_Conditional_9_Template, 2, 1, "p");
        \u0275\u0275elementEnd();
        \u0275\u0275conditionalCreate(10, NoticeComponent_Conditional_10_Template, 5, 2, "article");
        \u0275\u0275elementEnd();
      }
      if (rf & 2) {
        \u0275\u0275advance(5);
        \u0275\u0275textInterpolate(ctx.get.notice["dc"].title);
        \u0275\u0275advance();
        \u0275\u0275conditional(ctx.get.notice["dc"].format && ctx.get.notice["dc"].format.indexOf("image") != -1 ? 6 : -1);
        \u0275\u0275advance();
        \u0275\u0275conditional(ctx.get.notice["dc"].format && ctx.get.notice["dc"].format.indexOf("video") != -1 ? 7 : -1);
        \u0275\u0275advance();
        \u0275\u0275conditional(ctx.get.notice["dc"].format && ctx.get.notice["dc"].format.indexOf("audio") != -1 ? 8 : -1);
        \u0275\u0275advance();
        \u0275\u0275conditional(ctx.get.notice["dc"].format && ctx.get.notice["dc"].format.indexOf("application") != -1 ? 9 : -1);
        \u0275\u0275advance();
        \u0275\u0275conditional(!ctx.update ? 10 : -1);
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
</section>
`, styles: ["/* src/app/intranet/notice/notice.component.css */\nsection {\n  padding: 10px 20px;\n  flex-flow: row wrap;\n}\nsection header,\nsection article {\n  width: 100%;\n}\nsection header {\n  display: flex;\n}\nsection header > * {\n  margin: auto;\n}\nsection header p {\n  width: 100%;\n}\nh1 {\n  width: 100%;\n  padding: 10px;\n  text-align: center;\n}\nvideo,\naudio {\n  max-width: 100%;\n}\niframe {\n  width: 100%;\n  min-height: 500px;\n}\n/*# sourceMappingURL=notice.component.css.map */\n"] }]
  }], () => [{ type: CloudGetService }, { type: UtilsService }, { type: DomSanitizer }, { type: AuthService }], { idNotice: [{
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
function CollectionComponent_Conditional_18_Template(rf, ctx) {
  if (rf & 1) {
    \u0275\u0275elementStart(0, "span");
    \u0275\u0275text(1);
    \u0275\u0275elementEnd();
  }
  if (rf & 2) {
    const ctx_r1 = \u0275\u0275nextContext();
    \u0275\u0275advance();
    \u0275\u0275textInterpolate(ctx_r1.l.t["DEPUBLIE"]);
  }
}
function CollectionComponent_Conditional_19_Template(rf, ctx) {
  if (rf & 1) {
    \u0275\u0275elementStart(0, "span");
    \u0275\u0275text(1);
    \u0275\u0275elementEnd();
  }
  if (rf & 2) {
    const ctx_r1 = \u0275\u0275nextContext();
    \u0275\u0275advance();
    \u0275\u0275textInterpolate(ctx_r1.l.t["PUBLIE"]);
  }
}
function CollectionComponent_For_53_Template(rf, ctx) {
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
function CollectionComponent_Conditional_60_For_5_Template(rf, ctx) {
  if (rf & 1) {
    \u0275\u0275elementStart(0, "li");
    \u0275\u0275text(1);
    \u0275\u0275elementStart(2, "mat-icon", 23);
    \u0275\u0275text(3, "delete");
    \u0275\u0275elementEnd()();
  }
  if (rf & 2) {
    const n_r4 = ctx.$implicit;
    const ctx_r1 = \u0275\u0275nextContext(2);
    \u0275\u0275advance();
    \u0275\u0275textInterpolate1(" ", n_r4.dc.title, " ");
    \u0275\u0275advance();
    \u0275\u0275property("matTooltip", ctx_r1.l.t["NOTICE_DEL"]);
  }
}
function CollectionComponent_Conditional_60_Template(rf, ctx) {
  if (rf & 1) {
    \u0275\u0275elementStart(0, "section")(1, "h3");
    \u0275\u0275text(2);
    \u0275\u0275elementEnd();
    \u0275\u0275elementStart(3, "ul");
    \u0275\u0275repeaterCreate(4, CollectionComponent_Conditional_60_For_5_Template, 4, 2, "li", null, \u0275\u0275repeaterTrackByIdentity);
    \u0275\u0275elementEnd()();
  }
  if (rf & 2) {
    const ctx_r1 = \u0275\u0275nextContext();
    \u0275\u0275advance(2);
    \u0275\u0275textInterpolate(ctx_r1.l.t["NOTICES"]);
    \u0275\u0275advance(2);
    \u0275\u0275repeater(ctx_r1.get.notices);
  }
}
var CollectionComponent = class _CollectionComponent {
  constructor(get, tokenServ, l) {
    this.get = get;
    this.tokenServ = tokenServ;
    this.l = l;
    this.fermer = new EventEmitter();
    this.affiche = false;
    this.maj = false;
    this.cree = false;
  }
  ngOnInit() {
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
    if (this.get.collection.idcollection) {
      this.get.set.updateCollection(this.get.collection).subscribe({
        next: (resp) => {
          console.log("Next", resp);
        },
        error: (e) => console.error(e),
        complete: () => console.info("complete")
      });
    } else {
      this.get.set.addCollection(this.get.collection).subscribe({
        next: (resp) => {
          console.log("Next", resp);
        },
        error: (e) => console.error(e),
        complete: () => console.info("complete")
      });
      ;
    }
  }
  /**
   * Mapper des données reçues pour faire une collection
   */
  mapSet(set) {
    let tmp = {};
    for (let o in set) {
      if (tmp.hasOwnProperty(o) && o != "_id") {
        tmp[o] = set[o];
      }
      ;
    }
    ;
    console.log(tmp);
    tmp.series = /* @__PURE__ */ new Set();
    set.documents.forEach((s) => {
      if (s.nemateria.serie) {
        const se = s.nemateria.serie;
        tmp.series.add(se);
      }
    });
    return tmp;
  }
  /**
   * Générer des notices à partir des documents du SET (lorsqu'utile)
   */
  genereNotices() {
  }
  supprimeNotice(id) {
  }
  static {
    this.\u0275fac = function CollectionComponent_Factory(__ngFactoryType__) {
      return new (__ngFactoryType__ || _CollectionComponent)(\u0275\u0275directiveInject(CloudGetService), \u0275\u0275directiveInject(TokenService), \u0275\u0275directiveInject(NotificationService));
    };
  }
  static {
    this.\u0275cmp = /* @__PURE__ */ \u0275\u0275defineComponent({ type: _CollectionComponent, selectors: [["app-collection"]], inputs: { collection: "collection", idCollection: "idCollection" }, outputs: { fermer: "fermer" }, standalone: false, decls: 61, vars: 29, consts: [["f", "ngForm"], [1, "unique"], [3, "click"], [3, "innerHTML"], ["type", "checkbox", "name", "draft", 3, "ngModelChange", "ngModel", "checked"], ["for", "titre"], ["name", "titre", "required", "", 3, "ngModelChange", "ngModel"], ["for", "alias"], ["name", "alias", "required", "", "pattern", "[a-z0-9-]+", 3, "ngModelChange", "ngModel"], ["for", "description"], ["mat-input", "", "name", "description", "required", "", 3, "ngModelChange", "ngModel"], ["for", "mediatype"], ["name", "mediatype", "required", "", 3, "ngModelChange", "ngModel"], ["value", "images"], ["value", "multimedia"], ["for", "createur"], ["name", "createur", "required", "", 3, "ngModelChange", "ngModel"], ["for", "fonds"], ["name", "fonds", 3, "ngModelChange", "ngModel"], ["for", "lang"], ["name", "lang", 3, "ngModelChange", "ngModel"], [1, "invalid", 3, "click"], [1, "valid", 3, "click", "disabled"], [3, "matTooltip"]], template: function CollectionComponent_Template(rf, ctx) {
      if (rf & 1) {
        const _r1 = \u0275\u0275getCurrentView();
        \u0275\u0275elementStart(0, "section", 1)(1, "header")(2, "h3");
        \u0275\u0275text(3);
        \u0275\u0275elementStart(4, "mat-icon", 2);
        \u0275\u0275listener("click", function CollectionComponent_Template_mat_icon_click_4_listener() {
          return ctx.fermer.emit(false);
        });
        \u0275\u0275text(5, "close");
        \u0275\u0275elementEnd()();
        \u0275\u0275elementStart(6, "h2");
        \u0275\u0275text(7);
        \u0275\u0275elementEnd();
        \u0275\u0275element(8, "p", 3);
        \u0275\u0275elementEnd();
        \u0275\u0275elementStart(9, "form")(10, "section")(11, "form", null, 0)(13, "article")(14, "div")(15, "input", 4);
        \u0275\u0275twoWayListener("ngModelChange", function CollectionComponent_Template_input_ngModelChange_15_listener($event) {
          \u0275\u0275restoreView(_r1);
          \u0275\u0275twoWayBindingSet(ctx.get.collection.draft, $event) || (ctx.get.collection.draft = $event);
          return \u0275\u0275resetView($event);
        });
        \u0275\u0275elementEnd();
        \u0275\u0275controlCreate();
        \u0275\u0275elementStart(16, "label");
        \u0275\u0275text(17);
        \u0275\u0275conditionalCreate(18, CollectionComponent_Conditional_18_Template, 2, 1, "span");
        \u0275\u0275conditionalCreate(19, CollectionComponent_Conditional_19_Template, 2, 1, "span");
        \u0275\u0275elementEnd()();
        \u0275\u0275elementStart(20, "label", 5);
        \u0275\u0275text(21);
        \u0275\u0275elementEnd();
        \u0275\u0275elementStart(22, "input", 6);
        \u0275\u0275twoWayListener("ngModelChange", function CollectionComponent_Template_input_ngModelChange_22_listener($event) {
          \u0275\u0275restoreView(_r1);
          \u0275\u0275twoWayBindingSet(ctx.get.collection.title, $event) || (ctx.get.collection.title = $event);
          return \u0275\u0275resetView($event);
        });
        \u0275\u0275elementEnd();
        \u0275\u0275controlCreate();
        \u0275\u0275elementStart(23, "label", 7);
        \u0275\u0275text(24);
        \u0275\u0275elementEnd();
        \u0275\u0275elementStart(25, "input", 8);
        \u0275\u0275twoWayListener("ngModelChange", function CollectionComponent_Template_input_ngModelChange_25_listener($event) {
          \u0275\u0275restoreView(_r1);
          \u0275\u0275twoWayBindingSet(ctx.get.collection.alias, $event) || (ctx.get.collection.alias = $event);
          return \u0275\u0275resetView($event);
        });
        \u0275\u0275elementEnd();
        \u0275\u0275controlCreate();
        \u0275\u0275elementStart(26, "label", 9);
        \u0275\u0275text(27);
        \u0275\u0275elementEnd();
        \u0275\u0275elementStart(28, "textarea", 10);
        \u0275\u0275twoWayListener("ngModelChange", function CollectionComponent_Template_textarea_ngModelChange_28_listener($event) {
          \u0275\u0275restoreView(_r1);
          \u0275\u0275twoWayBindingSet(ctx.get.collection.description, $event) || (ctx.get.collection.description = $event);
          return \u0275\u0275resetView($event);
        });
        \u0275\u0275text(29, "        ");
        \u0275\u0275elementEnd();
        \u0275\u0275controlCreate();
        \u0275\u0275elementStart(30, "label", 11);
        \u0275\u0275text(31);
        \u0275\u0275elementEnd();
        \u0275\u0275elementStart(32, "select", 12);
        \u0275\u0275twoWayListener("ngModelChange", function CollectionComponent_Template_select_ngModelChange_32_listener($event) {
          \u0275\u0275restoreView(_r1);
          \u0275\u0275twoWayBindingSet(ctx.get.collection.typecollection, $event) || (ctx.get.collection.typecollection = $event);
          return \u0275\u0275resetView($event);
        });
        \u0275\u0275elementStart(33, "option", 13);
        \u0275\u0275text(34);
        \u0275\u0275elementEnd();
        \u0275\u0275elementStart(35, "option", 14);
        \u0275\u0275text(36);
        \u0275\u0275elementEnd()();
        \u0275\u0275controlCreate();
        \u0275\u0275elementStart(37, "label", 15);
        \u0275\u0275text(38);
        \u0275\u0275elementEnd();
        \u0275\u0275elementStart(39, "input", 16);
        \u0275\u0275twoWayListener("ngModelChange", function CollectionComponent_Template_input_ngModelChange_39_listener($event) {
          \u0275\u0275restoreView(_r1);
          \u0275\u0275twoWayBindingSet(ctx.get.collection.creator, $event) || (ctx.get.collection.creator = $event);
          return \u0275\u0275resetView($event);
        });
        \u0275\u0275elementEnd();
        \u0275\u0275controlCreate();
        \u0275\u0275elementStart(40, "label", 17);
        \u0275\u0275text(41);
        \u0275\u0275elementEnd();
        \u0275\u0275elementStart(42, "input", 18);
        \u0275\u0275twoWayListener("ngModelChange", function CollectionComponent_Template_input_ngModelChange_42_listener($event) {
          \u0275\u0275restoreView(_r1);
          \u0275\u0275twoWayBindingSet(ctx.get.collection.funds, $event) || (ctx.get.collection.funds = $event);
          return \u0275\u0275resetView($event);
        });
        \u0275\u0275elementEnd();
        \u0275\u0275controlCreate();
        \u0275\u0275elementStart(43, "label", 19);
        \u0275\u0275text(44);
        \u0275\u0275elementEnd();
        \u0275\u0275elementStart(45, "input", 20);
        \u0275\u0275twoWayListener("ngModelChange", function CollectionComponent_Template_input_ngModelChange_45_listener($event) {
          \u0275\u0275restoreView(_r1);
          \u0275\u0275twoWayBindingSet(ctx.get.collection.languages, $event) || (ctx.get.collection.languages = $event);
          return \u0275\u0275resetView($event);
        });
        \u0275\u0275elementEnd();
        \u0275\u0275controlCreate();
        \u0275\u0275elementEnd()();
        \u0275\u0275elementStart(46, "article")(47, "h3");
        \u0275\u0275text(48);
        \u0275\u0275elementEnd();
        \u0275\u0275elementStart(49, "mat-icon");
        \u0275\u0275text(50, "add");
        \u0275\u0275elementEnd();
        \u0275\u0275elementStart(51, "ul");
        \u0275\u0275repeaterCreate(52, CollectionComponent_For_53_Template, 2, 1, "li", null, \u0275\u0275repeaterTrackByIdentity);
        \u0275\u0275elementEnd();
        \u0275\u0275element(54, "hr");
        \u0275\u0275elementStart(55, "p")(56, "button", 21);
        \u0275\u0275listener("click", function CollectionComponent_Template_button_click_56_listener() {
          return ctx.fermer.emit(false);
        });
        \u0275\u0275text(57);
        \u0275\u0275elementEnd();
        \u0275\u0275elementStart(58, "button", 22);
        \u0275\u0275listener("click", function CollectionComponent_Template_button_click_58_listener() {
          return ctx.ecrire();
        });
        \u0275\u0275text(59);
        \u0275\u0275elementEnd()()()();
        \u0275\u0275conditionalCreate(60, CollectionComponent_Conditional_60_Template, 6, 1, "section");
        \u0275\u0275elementEnd()();
      }
      if (rf & 2) {
        const f_r5 = \u0275\u0275reference(12);
        \u0275\u0275advance(3);
        \u0275\u0275textInterpolate1("", ctx.l.t["COLLECTION_EDIT_TITRE"], " ");
        \u0275\u0275advance(4);
        \u0275\u0275textInterpolate(ctx.get.collection.title);
        \u0275\u0275advance();
        \u0275\u0275property("innerHTML", ctx.l.t["COLLECTION_ALERTE"], \u0275\u0275sanitizeHtml);
        \u0275\u0275advance(7);
        \u0275\u0275twoWayProperty("ngModel", ctx.get.collection.draft);
        \u0275\u0275property("checked", ctx.get.collection.draft);
        \u0275\u0275control();
        \u0275\u0275advance(2);
        \u0275\u0275textInterpolate1(" ", ctx.l.t["PUBLIE_STATUT"], " : ");
        \u0275\u0275advance();
        \u0275\u0275conditional(ctx.get.collection.draft ? 18 : -1);
        \u0275\u0275advance();
        \u0275\u0275conditional(!ctx.get.collection.draft ? 19 : -1);
        \u0275\u0275advance(2);
        \u0275\u0275textInterpolate(ctx.l.t["TITRE"]);
        \u0275\u0275advance();
        \u0275\u0275twoWayProperty("ngModel", ctx.get.collection.title);
        \u0275\u0275control();
        \u0275\u0275advance(2);
        \u0275\u0275textInterpolate(ctx.l.t["ALIAS"]);
        \u0275\u0275advance();
        \u0275\u0275twoWayProperty("ngModel", ctx.get.collection.alias);
        \u0275\u0275control();
        \u0275\u0275advance(2);
        \u0275\u0275textInterpolate(ctx.l.t["DESCR"]);
        \u0275\u0275advance();
        \u0275\u0275twoWayProperty("ngModel", ctx.get.collection.description);
        \u0275\u0275control();
        \u0275\u0275advance(3);
        \u0275\u0275textInterpolate(ctx.l.t["TYPE"]);
        \u0275\u0275advance();
        \u0275\u0275twoWayProperty("ngModel", ctx.get.collection.typecollection);
        \u0275\u0275control();
        \u0275\u0275advance(2);
        \u0275\u0275textInterpolate(ctx.l.t["IMAGES"]);
        \u0275\u0275advance(2);
        \u0275\u0275textInterpolate(ctx.l.t["MULTI"]);
        \u0275\u0275advance(2);
        \u0275\u0275textInterpolate(ctx.l.t["CREATEUR"]);
        \u0275\u0275advance();
        \u0275\u0275twoWayProperty("ngModel", ctx.get.collection.creator);
        \u0275\u0275control();
        \u0275\u0275advance(2);
        \u0275\u0275textInterpolate(ctx.l.t["FONDS"]);
        \u0275\u0275advance();
        \u0275\u0275twoWayProperty("ngModel", ctx.get.collection.funds);
        \u0275\u0275control();
        \u0275\u0275advance(2);
        \u0275\u0275textInterpolate(ctx.l.t["LANGUE"]);
        \u0275\u0275advance();
        \u0275\u0275twoWayProperty("ngModel", ctx.get.collection.languages);
        \u0275\u0275control();
        \u0275\u0275advance(3);
        \u0275\u0275textInterpolate(ctx.l.t["SERIES"]);
        \u0275\u0275advance(4);
        \u0275\u0275repeater(ctx.get.collection.series);
        \u0275\u0275advance(5);
        \u0275\u0275textInterpolate(ctx.l.t["ANNULE"]);
        \u0275\u0275advance();
        \u0275\u0275property("disabled", f_r5.invalid || ctx.tokenServ.statut < 2);
        \u0275\u0275advance();
        \u0275\u0275textInterpolate(ctx.l.t["COLLECTION_SAVE"]);
        \u0275\u0275advance();
        \u0275\u0275conditional(ctx.get.notices && ctx.idCollection ? 60 : -1);
      }
    }, dependencies: [MatIcon, MatTooltip, \u0275NgNoValidate, NgSelectOption, \u0275NgSelectMultipleOption, DefaultValueAccessor, CheckboxControlValueAccessor, SelectControlValueAccessor, NgControlStatus, NgControlStatusGroup, RequiredValidator, PatternValidator, NgModel, NgForm], encapsulation: 2, changeDetection: 1 });
  }
};
(() => {
  (typeof ngDevMode === "undefined" || ngDevMode) && setClassMetadata(CollectionComponent, [{
    type: Component,
    args: [{ selector: "app-collection", changeDetection: ChangeDetectionStrategy.Eager, standalone: false, template: `<section class="unique">

  <header>
    <h3>{{ l.t['COLLECTION_EDIT_TITRE']}}
      <mat-icon (click)="fermer.emit(false)">close</mat-icon>
    </h3>
    <h2>{{ get.collection.title }}</h2>
    <p [innerHTML]="l.t['COLLECTION_ALERTE']"></p>
  </header>

  <form>
    <section>
      <form #f="ngForm">
        <article>
          <div>
            <input type="checkbox" name="draft" [(ngModel)]="get.collection.draft" [checked]="get.collection.draft"><label> {{ l.t['PUBLIE_STATUT'] }}
             : @if (get.collection.draft) {
            <span>{{ l.t['DEPUBLIE'] }}</span>
            }@if (!get.collection.draft) {
            <span>{{ l.t['PUBLIE'] }}</span>
            }
          </label>
        </div>

        <label for="titre">{{ l.t['TITRE'] }}</label>
        <input name="titre" [(ngModel)]="get.collection.title" required>

        <label for="alias">{{ l.t['ALIAS'] }}</label>
        <input name="alias" [(ngModel)]="get.collection.alias" required pattern="[a-z0-9-]+">


        <label for="description">{{ l.t['DESCR'] }}</label>
        <textarea mat-input name="description" [(ngModel)]="get.collection.description" required>
        </textarea>

        <label for="mediatype">{{ l.t['TYPE'] }}</label>
        <select name="mediatype" [(ngModel)]="get.collection.typecollection" required>
          <option value="images">{{ l.t['IMAGES'] }}</option>
          <option value="multimedia">{{ l.t['MULTI'] }}</option>
        </select>

        <label for="createur">{{ l.t['CREATEUR'] }}</label>
        <input name="createur" [(ngModel)]="get.collection.creator" required>

        <label for="fonds">{{ l.t['FONDS'] }}</label>
        <input name="fonds" [(ngModel)]="get.collection.funds">

        <label for="lang">{{ l.t['LANGUE'] }}</label>
        <input name="lang" [(ngModel)]="get.collection.languages">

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
          <button class="valid" (click)="ecrire()" [disabled]="f.invalid || tokenServ.statut < 2">{{ l.t['COLLECTION_SAVE'] }}</button>
        </p>
      </article>
    </section>
    @if (get.notices && idCollection) {
      <section>
        <h3>{{ l.t['NOTICES'] }}</h3>
        <!-- <button (click)="genereNotices()">Ins\xE9rer ces documents comme notices de la collection</button> -->
        <ul>
          @for (n of get.notices; track n) {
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
</section>
` }]
  }], () => [{ type: CloudGetService }, { type: TokenService }, { type: NotificationService }], { collection: [{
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
function NoticesComponent_For_28_Conditional_2_Template(rf, ctx) {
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
function NoticesComponent_For_28_Conditional_3_Template(rf, ctx) {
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
function NoticesComponent_For_28_Conditional_20_Template(rf, ctx) {
  if (rf & 1) {
    \u0275\u0275elementStart(0, "mat-icon");
    \u0275\u0275text(1, "check_circle");
    \u0275\u0275elementEnd();
  }
}
function NoticesComponent_For_28_Conditional_21_Template(rf, ctx) {
  if (rf & 1) {
    \u0275\u0275elementStart(0, "mat-icon");
    \u0275\u0275text(1, "check_circle_outline");
    \u0275\u0275elementEnd();
  }
}
function NoticesComponent_For_28_Template(rf, ctx) {
  if (rf & 1) {
    const _r1 = \u0275\u0275getCurrentView();
    \u0275\u0275elementStart(0, "li", 15)(1, "div");
    \u0275\u0275conditionalCreate(2, NoticesComponent_For_28_Conditional_2_Template, 2, 3, "video", 24);
    \u0275\u0275conditionalCreate(3, NoticesComponent_For_28_Conditional_3_Template, 2, 2, "audio");
    \u0275\u0275elementStart(4, "div", 25);
    \u0275\u0275listener("mouseenter", function NoticesComponent_For_28_Template_div_mouseenter_4_listener($event) {
      \u0275\u0275restoreView(_r1);
      const ctx_r2 = \u0275\u0275nextContext();
      return \u0275\u0275resetView(ctx_r2.utils.play($event));
    })("mouseleave", function NoticesComponent_For_28_Template_div_mouseleave_4_listener($event) {
      \u0275\u0275restoreView(_r1);
      const ctx_r2 = \u0275\u0275nextContext();
      return \u0275\u0275resetView(ctx_r2.utils.pause($event));
    })("click", function NoticesComponent_For_28_Template_div_click_4_listener() {
      \u0275\u0275restoreView(_r1);
      const ctx_r2 = \u0275\u0275nextContext();
      return \u0275\u0275resetView(ctx_r2.fake());
    });
    \u0275\u0275elementStart(5, "div")(6, "mat-icon", 26);
    \u0275\u0275listener("click", function NoticesComponent_For_28_Template_mat_icon_click_6_listener() {
      const n_r2 = \u0275\u0275restoreView(_r1).$implicit;
      const ctx_r2 = \u0275\u0275nextContext();
      return \u0275\u0275resetView(ctx_r2.noticeOnAffiche(n_r2._id));
    });
    \u0275\u0275text(7, "visibility");
    \u0275\u0275elementEnd();
    \u0275\u0275elementStart(8, "mat-icon", 27);
    \u0275\u0275listener("click", function NoticesComponent_For_28_Template_mat_icon_click_8_listener() {
      const n_r2 = \u0275\u0275restoreView(_r1).$implicit;
      const ctx_r2 = \u0275\u0275nextContext();
      return \u0275\u0275resetView(ctx_r2.noticeSelectionnee(n_r2._id));
    });
    \u0275\u0275text(9, "add_circle");
    \u0275\u0275elementEnd();
    \u0275\u0275elementStart(10, "mat-icon", 28);
    \u0275\u0275listener("click", function NoticesComponent_For_28_Template_mat_icon_click_10_listener() {
      const n_r2 = \u0275\u0275restoreView(_r1).$implicit;
      const ctx_r2 = \u0275\u0275nextContext();
      return \u0275\u0275resetView(ctx_r2.noticeSelectionRemove(n_r2._id));
    });
    \u0275\u0275text(11, "remove_circle");
    \u0275\u0275elementEnd();
    \u0275\u0275elementStart(12, "mat-icon", 29);
    \u0275\u0275listener("click", function NoticesComponent_For_28_Template_mat_icon_click_12_listener() {
      const n_r2 = \u0275\u0275restoreView(_r1).$implicit;
      const ctx_r2 = \u0275\u0275nextContext();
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
    \u0275\u0275conditionalCreate(20, NoticesComponent_For_28_Conditional_20_Template, 2, 0, "mat-icon");
    \u0275\u0275conditionalCreate(21, NoticesComponent_For_28_Conditional_21_Template, 2, 0, "mat-icon");
    \u0275\u0275elementEnd()()();
  }
  if (rf & 2) {
    const n_r2 = ctx.$implicit;
    const ctx_r2 = \u0275\u0275nextContext();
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
function NoticesComponent_Conditional_41_Template(rf, ctx) {
  if (rf & 1) {
    const _r4 = \u0275\u0275getCurrentView();
    \u0275\u0275elementStart(0, "mat-icon", 31);
    \u0275\u0275listener("click", function NoticesComponent_Conditional_41_Template_mat_icon_click_0_listener() {
      \u0275\u0275restoreView(_r4);
      const ctx_r2 = \u0275\u0275nextContext();
      return \u0275\u0275resetView(ctx_r2.noticesSuppr());
    });
    \u0275\u0275text(1, "delete_forever");
    \u0275\u0275elementEnd();
  }
}
function NoticesComponent_For_46_Template(rf, ctx) {
  if (rf & 1) {
    const _r5 = \u0275\u0275getCurrentView();
    \u0275\u0275elementStart(0, "li")(1, "mat-chip-listbox")(2, "mat-chip", 32);
    \u0275\u0275listener("removed", function NoticesComponent_For_46_Template_mat_chip_removed_2_listener() {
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
function NoticesComponent_Conditional_50_Template(rf, ctx) {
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
function NoticesComponent_Conditional_51_Template(rf, ctx) {
  if (rf & 1) {
    const _r7 = \u0275\u0275getCurrentView();
    \u0275\u0275elementStart(0, "app-notice", 34);
    \u0275\u0275listener("fermer", function NoticesComponent_Conditional_51_Template_app_notice_fermer_0_listener() {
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
function NoticesComponent_Conditional_52_Template(rf, ctx) {
  if (rf & 1) {
    const _r8 = \u0275\u0275getCurrentView();
    \u0275\u0275elementStart(0, "app-collection", 35);
    \u0275\u0275listener("fermer", function NoticesComponent_Conditional_52_Template_app_collection_fermer_0_listener() {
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
      return new (__ngFactoryType__ || _NoticesComponent)(\u0275\u0275directiveInject(CloudGetService), \u0275\u0275directiveInject(UtilsService), \u0275\u0275directiveInject(FiltreNoticesPipe), \u0275\u0275directiveInject(TokenService));
    };
  }
  static {
    this.\u0275cmp = /* @__PURE__ */ \u0275\u0275defineComponent({ type: _NoticesComponent, selectors: [["app-notices"]], standalone: false, decls: 53, vars: 11, consts: [[1, "screen", "double"], [1, "filtre"], ["for", "libre"], ["name", "libre", "placeholder", "Filtre libre", 3, "ngModelChange", "ngModel"], ["for", "dateDebut"], ["name", "dateDebut", "type", "date", "placeholder", "A partir de...", 3, "ngModelChange", "ngModel"], ["for", "dateFin"], ["name", "dateFin", "type", "date", "placeholder", "... jusqu'\xE0", 3, "ngModelChange", "ngModel"], ["for", "type"], ["name", "type", "placeholder", "Type de fichiers", 3, "ngModelChange", "ngModel"], ["value", "image"], ["value", "video"], ["value", "audio"], ["value", "application"], [1, "notice-liste"], [1, "notice"], [1, "right-panel"], [1, "demi"], ["matTooltip", "S\xE9lectionner toutes les notices", 3, "click"], ["matTooltip", "D\xE9selectionner toutes les notices", 3, "click"], ["matTooltip", "Cr\xE9er une collection \xE0 partir de la s\xE9lection", 3, "click"], ["matTooltip", "Supprimer les notices s\xE9lectionn\xE9es"], [1, "unique", 3, "idNotice"], [1, "unique", 3, "idCollection"], [3, "poster"], [3, "mouseenter", "mouseleave", "click"], ["matTooltip", "Voir la fiche de la notice", 3, "click"], ["matTooltip", "Ajouter cette notice \xE0 la liste s\xE9lectionn\xE9e", 3, "click"], ["matTooltip", "Supprimer la notice", 3, "click"], ["matTooltip", "Informations rapides sur la notice", 3, "click"], [3, "src", "type"], ["matTooltip", "Supprimer les notices s\xE9lectionn\xE9es", 3, "click"], [3, "removed"], ["matChipRemove", ""], [1, "unique", 3, "fermer", "idNotice"], [1, "unique", 3, "fermer", "idCollection"]], template: function NoticesComponent_Template(rf, ctx) {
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
        \u0275\u0275repeaterCreate(27, NoticesComponent_For_28_Template, 22, 10, "li", 15, \u0275\u0275repeaterTrackByIdentity);
        \u0275\u0275pipe(29, "filtreNotices");
        \u0275\u0275elementEnd()();
        \u0275\u0275elementStart(30, "aside", 16)(31, "section", 17)(32, "header")(33, "h4");
        \u0275\u0275text(34, "Actions group\xE9es : ");
        \u0275\u0275elementEnd();
        \u0275\u0275elementStart(35, "mat-icon", 18);
        \u0275\u0275listener("click", function NoticesComponent_Template_mat_icon_click_35_listener() {
          return ctx.noticesToutesChoisies();
        });
        \u0275\u0275text(36, "filter");
        \u0275\u0275elementEnd();
        \u0275\u0275elementStart(37, "mat-icon", 19);
        \u0275\u0275listener("click", function NoticesComponent_Template_mat_icon_click_37_listener() {
          return ctx.noticesAucuneChoisie();
        });
        \u0275\u0275text(38, "filter_none");
        \u0275\u0275elementEnd();
        \u0275\u0275elementStart(39, "mat-icon", 20);
        \u0275\u0275listener("click", function NoticesComponent_Template_mat_icon_click_39_listener() {
          return ctx.collectionOnAffiche();
        });
        \u0275\u0275text(40, "collections");
        \u0275\u0275elementEnd();
        \u0275\u0275conditionalCreate(41, NoticesComponent_Conditional_41_Template, 2, 0, "mat-icon", 21);
        \u0275\u0275elementEnd();
        \u0275\u0275elementStart(42, "h2");
        \u0275\u0275text(43, "Liste des notices s\xE9lectionn\xE9es");
        \u0275\u0275elementEnd();
        \u0275\u0275elementStart(44, "ul");
        \u0275\u0275repeaterCreate(45, NoticesComponent_For_46_Template, 6, 1, "li", null, \u0275\u0275repeaterTrackByIdentity);
        \u0275\u0275elementEnd()();
        \u0275\u0275elementStart(47, "section", 17)(48, "h2");
        \u0275\u0275text(49, "M\xE9tadonn\xE9es d\u2019une notice s\xE9lectionn\xE9e");
        \u0275\u0275elementEnd();
        \u0275\u0275conditionalCreate(50, NoticesComponent_Conditional_50_Template, 10, 4, "article");
        \u0275\u0275elementEnd()()();
        \u0275\u0275conditionalCreate(51, NoticesComponent_Conditional_51_Template, 1, 1, "app-notice", 22);
        \u0275\u0275conditionalCreate(52, NoticesComponent_Conditional_52_Template, 1, 1, "app-collection", 23);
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
        \u0275\u0275repeater(\u0275\u0275pipeBind2(29, 8, ctx.get.notices, ctx.filtre));
        \u0275\u0275advance(14);
        \u0275\u0275conditional(ctx.tokenServ.statut >= 2 ? 41 : -1);
        \u0275\u0275advance(4);
        \u0275\u0275repeater(ctx.noticeSelection);
        \u0275\u0275advance(5);
        \u0275\u0275conditional(ctx.noticeAffiche ? 50 : -1);
        \u0275\u0275advance();
        \u0275\u0275conditional(ctx.afficheDetailNotice ? 51 : -1);
        \u0275\u0275advance();
        \u0275\u0275conditional(ctx.afficheDetailCollec ? 52 : -1);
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
              @for (n of (get.notices | filtreNotices:filtre); track n) {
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
                        <mat-icon (click)="noticeSelectionnee(n._id)" matTooltip="Ajouter cette notice \xE0 la liste s\xE9lectionn\xE9e">add_circle</mat-icon>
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
            </ul>
          </section>
          <!-- OPTIONS LIEES AUX NOTICES : CREER UNE LISTE, AFFICHER LES METADONNEES D'UNE NOTICE -->
          <aside class="right-panel">
            <section class="demi">
              <header>
                <h4>Actions group\xE9es : </h4>
                <mat-icon matTooltip="S\xE9lectionner toutes les notices" (click)="noticesToutesChoisies()">filter</mat-icon>
                <mat-icon matTooltip="D\xE9selectionner toutes les notices" (click)="noticesAucuneChoisie()">filter_none</mat-icon>
                <mat-icon matTooltip="Cr\xE9er une collection \xE0 partir de la s\xE9lection" (click)="collectionOnAffiche()">collections</mat-icon>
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
        }
`, styles: ["/* src/app/intranet/notices/notices.component.css */\nsection > section > ul {\n  padding: 0;\n  margin: 0;\n}\naside ul li {\n  list-style: none;\n  display: inline-block;\n  margin: 5px;\n}\naside > section:nth-child(1) {\n  background-color: #a3c6c2;\n}\naside > section:nth-child(2) {\n  background-color: #13c7af;\n}\n/*# sourceMappingURL=notices.component.css.map */\n"] }]
  }], () => [{ type: CloudGetService }, { type: UtilsService }, { type: FiltreNoticesPipe }, { type: TokenService }], null);
})();
(() => {
  (typeof ngDevMode === "undefined" || ngDevMode) && \u0275setClassDebugInfo(NoticesComponent, { className: "NoticesComponent", filePath: "src/app/intranet/notices/notices.component.ts", lineNumber: 17 });
})();

// src/app/intranet/collections/collections.component.ts
function CollectionsComponent_For_9_Template(rf, ctx) {
  if (rf & 1) {
    const _r1 = \u0275\u0275getCurrentView();
    \u0275\u0275elementStart(0, "li", 8);
    \u0275\u0275listener("click", function CollectionsComponent_For_9_Template_li_click_0_listener() {
      const collection_r2 = \u0275\u0275restoreView(_r1).$implicit;
      const ctx_r2 = \u0275\u0275nextContext();
      return \u0275\u0275resetView(ctx_r2.colClick(collection_r2.idcollection));
    });
    \u0275\u0275text(1);
    \u0275\u0275elementEnd();
  }
  if (rf & 2) {
    const collection_r2 = ctx.$implicit;
    \u0275\u0275advance();
    \u0275\u0275textInterpolate2(" ", collection_r2.title, " (", collection_r2.funds, ") ");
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
    \u0275\u0275textInterpolate1("", ctx_r2.get.collection.title, " (");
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
    \u0275\u0275property("poster", n_r9.dc["coverage"]);
    \u0275\u0275advance();
    \u0275\u0275property("src", n_r9.media.url)("type", n_r9.dc["format"]);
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
    \u0275\u0275property("src", ctx_r2.utils.setNoticeUrl(ctx_r2.get.config.stockage, n_r9))("type", n_r9.dc["format"]);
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
    \u0275\u0275textInterpolate(n_r9.dc.title);
    \u0275\u0275advance(2);
    \u0275\u0275textInterpolate(n_r9.dc.description);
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
    \u0275\u0275styleProp("background-image", ctx_r2.utils.setNoticeBg(ctx_r2.get.config.stockage, n_r9));
    \u0275\u0275advance();
    \u0275\u0275conditional(n_r9.dc["format"] && n_r9.dc["format"].indexOf("video") != -1 ? 2 : -1);
    \u0275\u0275advance();
    \u0275\u0275conditional(n_r9.dc["format"] && n_r9.dc["format"].indexOf("audio") != -1 ? 3 : -1);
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
    \u0275\u0275repeater(\u0275\u0275pipeBind3(3, 0, ctx_r2.get.notices, ctx_r2.pagine.d, ctx_r2.pagine.d + ctx_r2.pagine.e));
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
  /**
  *
  * @param tokenServ Security token service
  * @param get Calling data from Cloud
  * @param utils Some shared code
  * @param l Access to notifications and language service
  */
  constructor(tokenServ, get, utils, l) {
    this.tokenServ = tokenServ;
    this.get = get;
    this.utils = utils;
    this.l = l;
    this.collectionListe = [];
    this.detailsCollec = false;
    this.afficheEnlever = false;
    this.delete = false;
    this.pagine = { d: 0, e: 20 };
    this.filtreSerie = "";
  }
  ngOnInit() {
  }
  /**
   * Display selected collection
   * @param id Id of the collection to show
   */
  colClick(id) {
    console.log("Collection cliqu\xE9e", id);
    this.idCollection = id;
    this.get.collection = this.get.collections.find((c) => c.idcollection === id);
    if (this.get.collection?.notices) {
      this.get.getNoticesByCollec(new Set(this.get.collection.notices));
    }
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
      return new (__ngFactoryType__ || _CollectionsComponent)(\u0275\u0275directiveInject(TokenService), \u0275\u0275directiveInject(CloudGetService), \u0275\u0275directiveInject(UtilsService), \u0275\u0275directiveInject(NotificationService));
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
        \u0275\u0275conditional(ctx.idCollection ? 15 : -1);
        \u0275\u0275advance();
        \u0275\u0275conditional(ctx.get.collection.series && ctx.idCollection ? 16 : -1);
        \u0275\u0275advance(3);
        \u0275\u0275conditional(ctx.idCollection ? 19 : -1);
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
        <li (click)="colClick(collection.idcollection) ">
          {{collection.title}} ({{ collection.funds }})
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
    @if (idCollection) {
      <article>
        <h3>{{ get.collection.title }} (@if (get.collection.draft) {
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
  @if (get.collection.series && idCollection) {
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
    @if (idCollection) {
      <ul class="notice-liste">
        @for (n of get.notices | slice:pagine.d:pagine.d+pagine.e; track n; let i = $index) {
          <li class="notice">
            <div [style.backgroundImage]="utils.setNoticeBg(get.config.stockage, n)">
              @if (n.dc['format'] && n.dc['format'].indexOf('video')!=-1) {
                <video [poster]="n.dc['coverage']">
                  <source [src]="n.media.url" [type]="n.dc['format']">
                </video>
              }
              @if (n.dc['format'] && n.dc['format'].indexOf('audio')!=-1) {
                <audio>
                  <source [src]="utils.setNoticeUrl(get.config.stockage, n)" [type]="n.dc['format']">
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
                <h3>{{n.dc.title}}</h3>
                <p>{{n.dc.description}}</p>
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
  }], () => [{ type: TokenService }, { type: CloudGetService }, { type: UtilsService }, { type: NotificationService }], null);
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
function ScanComponent_Conditional_20_For_4_Conditional_6_For_2_Template(rf, ctx) {
  if (rf & 1) {
    \u0275\u0275elementStart(0, "li");
    \u0275\u0275text(1);
    \u0275\u0275elementEnd();
  }
  if (rf & 2) {
    const dc_r4 = ctx.$implicit;
    \u0275\u0275advance();
    \u0275\u0275textInterpolate2("", dc_r4.key, " : ", dc_r4.value);
  }
}
function ScanComponent_Conditional_20_For_4_Conditional_6_Template(rf, ctx) {
  if (rf & 1) {
    \u0275\u0275elementStart(0, "ul");
    \u0275\u0275repeaterCreate(1, ScanComponent_Conditional_20_For_4_Conditional_6_For_2_Template, 2, 2, "li", null, \u0275\u0275repeaterTrackByIdentity);
    \u0275\u0275pipe(3, "keyvalue");
    \u0275\u0275elementEnd();
  }
  if (rf & 2) {
    const doc_r5 = \u0275\u0275nextContext().$implicit;
    \u0275\u0275advance();
    \u0275\u0275repeater(\u0275\u0275pipeBind1(3, 0, doc_r5.dc));
  }
}
function ScanComponent_Conditional_20_For_4_Conditional_7_For_2_Template(rf, ctx) {
  if (rf & 1) {
    \u0275\u0275elementStart(0, "li");
    \u0275\u0275text(1);
    \u0275\u0275elementEnd();
  }
  if (rf & 2) {
    const nema_r6 = ctx.$implicit;
    \u0275\u0275advance();
    \u0275\u0275textInterpolate2("", nema_r6.key, " : ", nema_r6.value);
  }
}
function ScanComponent_Conditional_20_For_4_Conditional_7_Template(rf, ctx) {
  if (rf & 1) {
    \u0275\u0275elementStart(0, "ul");
    \u0275\u0275repeaterCreate(1, ScanComponent_Conditional_20_For_4_Conditional_7_For_2_Template, 2, 2, "li", null, \u0275\u0275repeaterTrackByIdentity);
    \u0275\u0275pipe(3, "keyvalue");
    \u0275\u0275elementEnd();
  }
  if (rf & 2) {
    const doc_r5 = \u0275\u0275nextContext().$implicit;
    \u0275\u0275advance();
    \u0275\u0275repeater(\u0275\u0275pipeBind1(3, 0, doc_r5.nema));
  }
}
function ScanComponent_Conditional_20_For_4_Conditional_8_For_2_Template(rf, ctx) {
  if (rf & 1) {
    \u0275\u0275elementStart(0, "li");
    \u0275\u0275text(1);
    \u0275\u0275elementEnd();
  }
  if (rf & 2) {
    const med_r7 = ctx.$implicit;
    \u0275\u0275advance();
    \u0275\u0275textInterpolate2("", med_r7.key, " : ", med_r7.value);
  }
}
function ScanComponent_Conditional_20_For_4_Conditional_8_Template(rf, ctx) {
  if (rf & 1) {
    \u0275\u0275elementStart(0, "ul");
    \u0275\u0275repeaterCreate(1, ScanComponent_Conditional_20_For_4_Conditional_8_For_2_Template, 2, 2, "li", null, \u0275\u0275repeaterTrackByIdentity);
    \u0275\u0275pipe(3, "keyvalue");
    \u0275\u0275elementEnd();
  }
  if (rf & 2) {
    const doc_r5 = \u0275\u0275nextContext().$implicit;
    \u0275\u0275advance();
    \u0275\u0275repeater(\u0275\u0275pipeBind1(3, 0, doc_r5.media));
  }
}
function ScanComponent_Conditional_20_For_4_Template(rf, ctx) {
  if (rf & 1) {
    \u0275\u0275elementStart(0, "mat-expansion-panel")(1, "mat-expansion-panel-header")(2, "mat-panel-title");
    \u0275\u0275text(3);
    \u0275\u0275elementEnd();
    \u0275\u0275elementStart(4, "mat-panel-description");
    \u0275\u0275text(5);
    \u0275\u0275elementEnd()();
    \u0275\u0275conditionalCreate(6, ScanComponent_Conditional_20_For_4_Conditional_6_Template, 4, 2, "ul");
    \u0275\u0275conditionalCreate(7, ScanComponent_Conditional_20_For_4_Conditional_7_Template, 4, 2, "ul");
    \u0275\u0275conditionalCreate(8, ScanComponent_Conditional_20_For_4_Conditional_8_Template, 4, 2, "ul");
    \u0275\u0275elementEnd();
  }
  if (rf & 2) {
    const doc_r5 = ctx.$implicit;
    const \u0275$index_41_r8 = ctx.$index;
    \u0275\u0275advance(3);
    \u0275\u0275textInterpolate(\u0275$index_41_r8 + 1);
    \u0275\u0275advance(2);
    \u0275\u0275textInterpolate(doc_r5.idnotice);
    \u0275\u0275advance();
    \u0275\u0275conditional(doc_r5.dc ? 6 : -1);
    \u0275\u0275advance();
    \u0275\u0275conditional(doc_r5.nema ? 7 : -1);
    \u0275\u0275advance();
    \u0275\u0275conditional(doc_r5.media ? 8 : -1);
  }
}
function ScanComponent_Conditional_20_Template(rf, ctx) {
  if (rf & 1) {
    \u0275\u0275elementStart(0, "article")(1, "h3");
    \u0275\u0275text(2, "Notices scann\xE9es");
    \u0275\u0275elementEnd();
    \u0275\u0275repeaterCreate(3, ScanComponent_Conditional_20_For_4_Template, 9, 5, "mat-expansion-panel", null, \u0275\u0275repeaterTrackByIdentity);
    \u0275\u0275elementEnd();
  }
  if (rf & 2) {
    const ctx_r2 = \u0275\u0275nextContext();
    \u0275\u0275advance(3);
    \u0275\u0275repeater(ctx_r2.get.scannedData);
  }
}
function ScanComponent_Conditional_22_For_10_Template(rf, ctx) {
  if (rf & 1) {
    \u0275\u0275elementStart(0, "option", 7);
    \u0275\u0275text(1);
    \u0275\u0275elementEnd();
  }
  if (rf & 2) {
    const c_r10 = ctx.$implicit;
    const \u0275$index_94_r11 = ctx.$index;
    \u0275\u0275property("value", \u0275$index_94_r11);
    \u0275\u0275advance();
    \u0275\u0275textInterpolate1("Mettre \xE0 jour la collection : ", c_r10.title);
  }
}
function ScanComponent_Conditional_22_For_44_Template(rf, ctx) {
  if (rf & 1) {
    \u0275\u0275elementStart(0, "li");
    \u0275\u0275text(1);
    \u0275\u0275elementEnd();
  }
  if (rf & 2) {
    const s_r12 = ctx.$implicit;
    \u0275\u0275advance();
    \u0275\u0275textInterpolate1(" ", s_r12, " ");
  }
}
function ScanComponent_Conditional_22_Conditional_46_Template(rf, ctx) {
  if (rf & 1) {
    \u0275\u0275element(0, "input", 18);
  }
  if (rf & 2) {
    \u0275\u0275nextContext();
    const f_r13 = \u0275\u0275reference(12);
    \u0275\u0275property("disabled", f_r13.invalid);
  }
}
function ScanComponent_Conditional_22_Conditional_47_Template(rf, ctx) {
  if (rf & 1) {
    \u0275\u0275element(0, "input", 19);
  }
  if (rf & 2) {
    \u0275\u0275nextContext();
    const f_r13 = \u0275\u0275reference(12);
    \u0275\u0275property("disabled", f_r13.invalid);
  }
}
function ScanComponent_Conditional_22_Template(rf, ctx) {
  if (rf & 1) {
    const _r9 = \u0275\u0275getCurrentView();
    \u0275\u0275elementStart(0, "section", 4)(1, "h2");
    \u0275\u0275text(2, "Cr\xE9er ou mettre \xE0 jour une collection \xE0 partir de ces donn\xE9es");
    \u0275\u0275elementEnd();
    \u0275\u0275elementStart(3, "article")(4, "p");
    \u0275\u0275text(5, "Vous pouvez choisir l'option 'Cr\xE9er une nouvelle collection' ou s\xE9lectionner une collection existante pour la mettre \xE0 jour.");
    \u0275\u0275elementEnd();
    \u0275\u0275elementStart(6, "select", 5);
    \u0275\u0275twoWayListener("ngModelChange", function ScanComponent_Conditional_22_Template_select_ngModelChange_6_listener($event) {
      \u0275\u0275restoreView(_r9);
      const ctx_r2 = \u0275\u0275nextContext();
      \u0275\u0275twoWayBindingSet(ctx_r2.idcollection, $event) || (ctx_r2.idcollection = $event);
      return \u0275\u0275resetView($event);
    });
    \u0275\u0275listener("change", function ScanComponent_Conditional_22_Template_select_change_6_listener($event) {
      \u0275\u0275restoreView(_r9);
      const ctx_r2 = \u0275\u0275nextContext();
      return \u0275\u0275resetView(ctx_r2.setIdCollection($event));
    });
    \u0275\u0275elementStart(7, "option", 6);
    \u0275\u0275text(8, "Cr\xE9er une nouvelle collection");
    \u0275\u0275elementEnd();
    \u0275\u0275repeaterCreate(9, ScanComponent_Conditional_22_For_10_Template, 2, 2, "option", 7, \u0275\u0275repeaterTrackByIdentity);
    \u0275\u0275elementEnd();
    \u0275\u0275controlCreate();
    \u0275\u0275elementStart(11, "form", 8, 0);
    \u0275\u0275listener("submit", function ScanComponent_Conditional_22_Template_form_submit_11_listener() {
      \u0275\u0275restoreView(_r9);
      const ctx_r2 = \u0275\u0275nextContext();
      return \u0275\u0275resetView(ctx_r2.get.sendCloudNotices());
    });
    \u0275\u0275elementStart(13, "label");
    \u0275\u0275text(14, "Titre *");
    \u0275\u0275elementEnd();
    \u0275\u0275elementStart(15, "input", 9);
    \u0275\u0275twoWayListener("ngModelChange", function ScanComponent_Conditional_22_Template_input_ngModelChange_15_listener($event) {
      \u0275\u0275restoreView(_r9);
      const ctx_r2 = \u0275\u0275nextContext();
      \u0275\u0275twoWayBindingSet(ctx_r2.get.scannedCollection.title, $event) || (ctx_r2.get.scannedCollection.title = $event);
      return \u0275\u0275resetView($event);
    });
    \u0275\u0275elementEnd();
    \u0275\u0275controlCreate();
    \u0275\u0275elementStart(16, "label");
    \u0275\u0275text(17, "Alias *");
    \u0275\u0275elementEnd();
    \u0275\u0275elementStart(18, "input", 10);
    \u0275\u0275twoWayListener("ngModelChange", function ScanComponent_Conditional_22_Template_input_ngModelChange_18_listener($event) {
      \u0275\u0275restoreView(_r9);
      const ctx_r2 = \u0275\u0275nextContext();
      \u0275\u0275twoWayBindingSet(ctx_r2.get.scannedCollection.alias, $event) || (ctx_r2.get.scannedCollection.alias = $event);
      return \u0275\u0275resetView($event);
    });
    \u0275\u0275elementEnd();
    \u0275\u0275controlCreate();
    \u0275\u0275elementStart(19, "label");
    \u0275\u0275text(20, "Set *");
    \u0275\u0275elementEnd();
    \u0275\u0275elementStart(21, "input", 11);
    \u0275\u0275twoWayListener("ngModelChange", function ScanComponent_Conditional_22_Template_input_ngModelChange_21_listener($event) {
      \u0275\u0275restoreView(_r9);
      const ctx_r2 = \u0275\u0275nextContext();
      \u0275\u0275twoWayBindingSet(ctx_r2.get.scannedCollection.setname, $event) || (ctx_r2.get.scannedCollection.setname = $event);
      return \u0275\u0275resetView($event);
    });
    \u0275\u0275elementEnd();
    \u0275\u0275controlCreate();
    \u0275\u0275elementStart(22, "label");
    \u0275\u0275text(23, "Description");
    \u0275\u0275elementEnd();
    \u0275\u0275elementStart(24, "input", 12);
    \u0275\u0275twoWayListener("ngModelChange", function ScanComponent_Conditional_22_Template_input_ngModelChange_24_listener($event) {
      \u0275\u0275restoreView(_r9);
      const ctx_r2 = \u0275\u0275nextContext();
      \u0275\u0275twoWayBindingSet(ctx_r2.get.scannedCollection.description, $event) || (ctx_r2.get.scannedCollection.description = $event);
      return \u0275\u0275resetView($event);
    });
    \u0275\u0275elementEnd();
    \u0275\u0275controlCreate();
    \u0275\u0275elementStart(25, "label");
    \u0275\u0275text(26, "Type *");
    \u0275\u0275elementEnd();
    \u0275\u0275elementStart(27, "select", 13);
    \u0275\u0275twoWayListener("ngModelChange", function ScanComponent_Conditional_22_Template_select_ngModelChange_27_listener($event) {
      \u0275\u0275restoreView(_r9);
      const ctx_r2 = \u0275\u0275nextContext();
      \u0275\u0275twoWayBindingSet(ctx_r2.get.scannedCollection.typecollection, $event) || (ctx_r2.get.scannedCollection.typecollection = $event);
      return \u0275\u0275resetView($event);
    });
    \u0275\u0275elementStart(28, "option", 14);
    \u0275\u0275text(29, "Images");
    \u0275\u0275elementEnd();
    \u0275\u0275elementStart(30, "option", 15);
    \u0275\u0275text(31, "Multim\xE9dia");
    \u0275\u0275elementEnd()();
    \u0275\u0275controlCreate();
    \u0275\u0275elementStart(32, "label");
    \u0275\u0275text(33, "Cr\xE9ateur");
    \u0275\u0275elementEnd();
    \u0275\u0275elementStart(34, "input", 16);
    \u0275\u0275twoWayListener("ngModelChange", function ScanComponent_Conditional_22_Template_input_ngModelChange_34_listener($event) {
      \u0275\u0275restoreView(_r9);
      const ctx_r2 = \u0275\u0275nextContext();
      \u0275\u0275twoWayBindingSet(ctx_r2.get.scannedCollection.creator, $event) || (ctx_r2.get.scannedCollection.creator = $event);
      return \u0275\u0275resetView($event);
    });
    \u0275\u0275elementEnd();
    \u0275\u0275controlCreate();
    \u0275\u0275elementStart(35, "label");
    \u0275\u0275text(36, "Fonds");
    \u0275\u0275elementEnd();
    \u0275\u0275elementStart(37, "input", 17);
    \u0275\u0275twoWayListener("ngModelChange", function ScanComponent_Conditional_22_Template_input_ngModelChange_37_listener($event) {
      \u0275\u0275restoreView(_r9);
      const ctx_r2 = \u0275\u0275nextContext();
      \u0275\u0275twoWayBindingSet(ctx_r2.get.scannedCollection.funds, $event) || (ctx_r2.get.scannedCollection.funds = $event);
      return \u0275\u0275resetView($event);
    });
    \u0275\u0275elementEnd();
    \u0275\u0275controlCreate();
    \u0275\u0275elementStart(38, "label");
    \u0275\u0275text(39);
    \u0275\u0275elementEnd();
    \u0275\u0275elementStart(40, "label");
    \u0275\u0275text(41, "S\xE9ries");
    \u0275\u0275elementEnd();
    \u0275\u0275elementStart(42, "ul");
    \u0275\u0275repeaterCreate(43, ScanComponent_Conditional_22_For_44_Template, 2, 1, "li", null, \u0275\u0275repeaterTrackByIdentity);
    \u0275\u0275elementEnd();
    \u0275\u0275elementStart(45, "div");
    \u0275\u0275conditionalCreate(46, ScanComponent_Conditional_22_Conditional_46_Template, 1, 1, "input", 18);
    \u0275\u0275conditionalCreate(47, ScanComponent_Conditional_22_Conditional_47_Template, 1, 1, "input", 19);
    \u0275\u0275element(48, "input", 20);
    \u0275\u0275elementEnd()()()();
  }
  if (rf & 2) {
    const ctx_r2 = \u0275\u0275nextContext();
    \u0275\u0275advance(6);
    \u0275\u0275twoWayProperty("ngModel", ctx_r2.idcollection);
    \u0275\u0275control();
    \u0275\u0275advance(3);
    \u0275\u0275repeater(ctx_r2.get.scannedData);
    \u0275\u0275advance(6);
    \u0275\u0275twoWayProperty("ngModel", ctx_r2.get.scannedCollection.title);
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
    \u0275\u0275twoWayProperty("ngModel", ctx_r2.get.scannedCollection.typecollection);
    \u0275\u0275control();
    \u0275\u0275advance(7);
    \u0275\u0275twoWayProperty("ngModel", ctx_r2.get.scannedCollection.creator);
    \u0275\u0275control();
    \u0275\u0275advance(3);
    \u0275\u0275twoWayProperty("ngModel", ctx_r2.get.scannedCollection.funds);
    \u0275\u0275control();
    \u0275\u0275advance(2);
    \u0275\u0275textInterpolate1("Langue ", ctx_r2.get.scannedCollection.lang);
    \u0275\u0275advance(4);
    \u0275\u0275repeater(ctx_r2.get.scannedCollection.series);
    \u0275\u0275advance(3);
    \u0275\u0275conditional(!ctx_r2.get.scannedCollection.idcollection ? 46 : -1);
    \u0275\u0275advance();
    \u0275\u0275conditional(ctx_r2.get.scannedCollection.idcollection ? 47 : -1);
  }
}
var ScanComponent = class _ScanComponent {
  constructor(get, token) {
    this.get = get;
    this.token = token;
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
    if (e.target.value != -1) {
      this.get.collection.idcollection = e.target.value;
    }
  }
  /** Créer une nouvelle collection ou en mettre une à jour */
  setCollection() {
    console.log(this.get.collection);
  }
  static {
    this.\u0275fac = function ScanComponent_Factory(__ngFactoryType__) {
      return new (__ngFactoryType__ || _ScanComponent)(\u0275\u0275directiveInject(CloudGetService), \u0275\u0275directiveInject(TokenService));
    };
  }
  static {
    this.\u0275cmp = /* @__PURE__ */ \u0275\u0275defineComponent({ type: _ScanComponent, selectors: [["app-scan"]], standalone: false, decls: 23, vars: 3, consts: [["f", "ngForm"], [1, "screen", "triple"], [1, "left-panel"], [3, "click"], [1, "selection"], [3, "ngModelChange", "change", "ngModel"], ["value", "-1"], [3, "value"], [3, "submit"], ["name", "title", "required", "", "placeholder", "Titre de la collection", 3, "ngModelChange", "ngModel"], ["name", "alias", "required", "", "placeholder", "Pas d'espaces ni de caract\xE8res sp\xE9ciaux", 3, "ngModelChange", "ngModel"], ["name", "setname", "required", "", "placeholder", "Pas d'espaces ni de caract\xE8res sp\xE9ciaux", 3, "ngModelChange", "ngModel"], ["name", "description", "placeholder", "Pas d'espaces ni de caract\xE8res sp\xE9ciaux", 3, "ngModelChange", "ngModel"], ["name", "mediatype", 3, "ngModelChange", "ngModel"], ["value", "images"], ["value", "multimedia"], ["name", "creator", "required", "", "placeholder", "Pas d'espaces ni de caract\xE8res sp\xE9ciaux", 3, "ngModelChange", "ngModel"], ["name", "funds", "placeholder", "Pas d'espaces ni de caract\xE8res sp\xE9ciaux", 3, "ngModelChange", "ngModel"], ["type", "submit", "value", "Cr\xE9er la collection", 3, "disabled"], ["type", "submit", "value", "Mettre \xE0 jour la collection", 3, "disabled"], ["type", "reset", "value", "Annuler"]], template: function ScanComponent_Template(rf, ctx) {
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
        \u0275\u0275conditionalCreate(20, ScanComponent_Conditional_20_Template, 5, 0, "article");
        \u0275\u0275elementEnd();
        \u0275\u0275elementStart(21, "aside");
        \u0275\u0275conditionalCreate(22, ScanComponent_Conditional_22_Template, 49, 11, "section", 4);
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
    }, dependencies: [MatExpansionPanel, MatExpansionPanelHeader, MatExpansionPanelTitle, MatExpansionPanelDescription, \u0275NgNoValidate, NgSelectOption, \u0275NgSelectMultipleOption, DefaultValueAccessor, SelectControlValueAccessor, NgControlStatus, NgControlStatusGroup, RequiredValidator, NgModel, NgForm, KeyValuePipe], styles: ["\naside[_ngcontent-%COMP%]    > section[_ngcontent-%COMP%] {\n  flex-flow: column nowrap;\n}\n/*# sourceMappingURL=scan.component.css.map */"], changeDetection: 1 });
  }
};
(() => {
  (typeof ngDevMode === "undefined" || ngDevMode) && setClassMetadata(ScanComponent, [{
    type: Component,
    args: [{ selector: "app-scan", changeDetection: ChangeDetectionStrategy.Eager, standalone: false, template: `<section class="screen triple">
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
      <p>Ces donn\xE9es sont extraites des m\xE9dias et class\xE9es en pr\xE9fixes correspondant \xE0 des espaces de noms sur les m\xE9tadonn\xE9es saisies.</p>
      <p>Les pr\xE9fixes organisent les donn\xE9es en espaces
      de noms pour leur exploitation et leur moissonnage.</p>
    </header>
    @if (get.scannedData) {
      <article>
        <h3>Notices scann\xE9es</h3>
        <!-- <div *ngFor="let doc of get.scannedData; let i=index"> -->
        <!-- {{ doc | json }} -->
        @for (doc of get.scannedData; track doc; let i = $index) {
          <mat-expansion-panel>
            <mat-expansion-panel-header>
              <mat-panel-title>{{ i + 1}}</mat-panel-title>
              <mat-panel-description>{{ doc.idnotice }}</mat-panel-description>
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
      <!-- </div> -->
    </article>
  }
</section>
<aside>
  @if (get.scannedData) {
    <section class="selection">
      <h2>Cr\xE9er ou mettre \xE0 jour une collection \xE0 partir de ces donn\xE9es</h2>
      <article>
        <p>Vous pouvez choisir l'option 'Cr\xE9er une nouvelle collection' ou s\xE9lectionner une collection existante pour la mettre \xE0 jour.</p>
        <select [(ngModel)]="idcollection" (change)="setIdCollection($event)">
          <option value=-1>Cr\xE9er une nouvelle collection</option>
          @for (c of get.scannedData; track c; let i = $index) {
            <option [value]="i">Mettre \xE0 jour la collection : {{ c.title }}</option>
          }
        </select>
        <form (submit)="get.sendCloudNotices()" #f="ngForm">
          <label>Titre *</label>
          <input name="title" required [(ngModel)]="get.scannedCollection.title" placeholder="Titre de la collection">
          <label>Alias *</label>
          <input name="alias" required [(ngModel)]="get.scannedCollection.alias" placeholder="Pas d'espaces ni de caract\xE8res sp\xE9ciaux">
          <label>Set *</label>
          <input name="setname" required [(ngModel)]="get.scannedCollection.setname" placeholder="Pas d'espaces ni de caract\xE8res sp\xE9ciaux">
          <label>Description</label>
          <input name="description" [(ngModel)]="get.scannedCollection.description" placeholder="Pas d'espaces ni de caract\xE8res sp\xE9ciaux">
          <label>Type *</label>
          <select name="mediatype" [(ngModel)]="get.scannedCollection.typecollection">
            <option value="images">Images</option>
            <option value="multimedia">Multim\xE9dia</option>
          </select>
          <label>Cr\xE9ateur</label>
          <input name="creator" required [(ngModel)]="get.scannedCollection.creator" placeholder="Pas d'espaces ni de caract\xE8res sp\xE9ciaux">
          <label>Fonds</label>
          <input name="funds" [(ngModel)]="get.scannedCollection.funds" placeholder="Pas d'espaces ni de caract\xE8res sp\xE9ciaux">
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
            <li> {{  s }} </li>
          }
        </ul>
        <!-- <input name="seres" [(ngModel)]="get.scannedCollection.series" placeholder="S\xE9par\xE9es par des virgules"> -->
        <div>
          @if (!get.scannedCollection.idcollection) {
            <input type="submit" value="Cr\xE9er la collection" [disabled]="f.invalid">
          }
          @if (get.scannedCollection.idcollection) {
            <input type="submit" value="Mettre \xE0 jour la collection" [disabled]="f.invalid">
          }
          <input type="reset" value="Annuler">
        </div>
      </form>
    </article>
    <!-- <article *ngIf="get.scannedData">
    <div></div>
  </article> -->
</section>
}
</aside>
</section>
`, styles: ["/* src/app/intranet/scan/scan.component.css */\naside > section {\n  flex-flow: column nowrap;\n}\n/*# sourceMappingURL=scan.component.css.map */\n"] }]
  }], () => [{ type: CloudGetService }, { type: TokenService }], null);
})();
(() => {
  (typeof ngDevMode === "undefined" || ngDevMode) && \u0275setClassDebugInfo(ScanComponent, { className: "ScanComponent", filePath: "src/app/intranet/scan/scan.component.ts", lineNumber: 12 });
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
      return new (__ngFactoryType__ || _PrefixsComponent)(\u0275\u0275directiveInject(TokenService), \u0275\u0275directiveInject(CloudGetService), \u0275\u0275directiveInject(UtilsService), \u0275\u0275directiveInject(NotificationService));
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
  }], () => [{ type: TokenService }, { type: CloudGetService }, { type: UtilsService }, { type: NotificationService }], null);
})();
(() => {
  (typeof ngDevMode === "undefined" || ngDevMode) && \u0275setClassDebugInfo(PrefixsComponent, { className: "PrefixsComponent", filePath: "src/app/intranet/prefixs/prefixs.component.ts", lineNumber: 15 });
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
      { path: "prefixs", component: PrefixsComponent },
      { path: "parameters", component: ParametresComponent },
      { path: "profil", component: ProfilComponent },
      { path: "help", loadChildren: () => import("./aide.module-XAWVUJNJ.js").then((m) => m.AideModule) }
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
        MediaUrlPipe,
        ParametresComponent,
        ProfilComponent,
        ScanComponent,
        PrefixsComponent
      ]
    }]
  }], null, null);
})();
export {
  IntranetModule
};
//# sourceMappingURL=intranet.module-4T6NJJUR.js.map
