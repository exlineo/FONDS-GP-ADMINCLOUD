import {
  UtilsService
} from "./chunk-2FDHLDCN.js";
import {
  ChangeDetectionStrategy,
  CommonModule,
  Component,
  HttpClient,
  Injectable,
  MatAccordion,
  MatExpansionPanel,
  MatExpansionPanelHeader,
  MatExpansionPanelTitle,
  MaterialModule,
  NgModule,
  RouterModule,
  setClassMetadata,
  ɵsetClassDebugInfo,
  ɵɵdefineComponent,
  ɵɵdefineInjectable,
  ɵɵdefineInjector,
  ɵɵdefineNgModule,
  ɵɵelement,
  ɵɵelementEnd,
  ɵɵelementStart,
  ɵɵinject,
  ɵɵtext
} from "./chunk-AS4GZSA7.js";

// src/app/intranet/aide/aide/aide.component.ts
var AideComponent = class _AideComponent {
  constructor() {
  }
  ngOnInit() {
  }
  static {
    this.\u0275fac = function AideComponent_Factory(__ngFactoryType__) {
      return new (__ngFactoryType__ || _AideComponent)();
    };
  }
  static {
    this.\u0275cmp = /* @__PURE__ */ \u0275\u0275defineComponent({ type: _AideComponent, selectors: [["app-aide"]], standalone: false, decls: 19, vars: 0, consts: [[1, "screen", "double"]], template: function AideComponent_Template(rf, ctx) {
      if (rf & 1) {
        \u0275\u0275elementStart(0, "section", 0)(1, "aside")(2, "header")(3, "h2");
        \u0275\u0275text(4, "Aide");
        \u0275\u0275elementEnd();
        \u0275\u0275element(5, "hr");
        \u0275\u0275elementStart(6, "p");
        \u0275\u0275text(7, "Cliquez sur les liens ci-dessous pour acc\xE9der \xE0 l'aide correspondante.");
        \u0275\u0275elementEnd()();
        \u0275\u0275elementStart(8, "ul");
        \u0275\u0275element(9, "li");
        \u0275\u0275elementEnd()();
        \u0275\u0275elementStart(10, "section")(11, "header");
        \u0275\u0275element(12, "h2")(13, "hr")(14, "p");
        \u0275\u0275elementEnd();
        \u0275\u0275elementStart(15, "mat-accordion")(16, "mat-expansion-panel")(17, "mat-expansion-panel-header");
        \u0275\u0275element(18, "mat-panel-title");
        \u0275\u0275elementEnd()()()()();
      }
    }, dependencies: [MatAccordion, MatExpansionPanel, MatExpansionPanelHeader, MatExpansionPanelTitle], encapsulation: 2, changeDetection: 1 });
  }
};
(() => {
  (typeof ngDevMode === "undefined" || ngDevMode) && setClassMetadata(AideComponent, [{
    type: Component,
    args: [{ selector: "app-aide", changeDetection: ChangeDetectionStrategy.Eager, standalone: false, template: `<section class="screen double">\r
    <aside>\r
        <header>\r
            <h2>Aide</h2>\r
            <hr>\r
            <p>Cliquez sur les liens ci-dessous pour acc\xE9der \xE0 l'aide correspondante.</p>\r
        </header>\r
        <ul>\r
            <li> </li>\r
        </ul>\r
    </aside>\r
    <section>\r
        <header>\r
            <h2></h2>\r
            <hr>\r
            <p></p>\r
        </header>\r
        <mat-accordion>\r
            <mat-expansion-panel>\r
                <mat-expansion-panel-header>\r
                    <mat-panel-title>\r
                    </mat-panel-title>\r
                    <!-- <mat-panel-description>\r
                        {{ s['Identifiant_unique'] }}\r
                    </mat-panel-description> -->\r
                </mat-expansion-panel-header>\r
\r
            </mat-expansion-panel>\r
        </mat-accordion>\r
    </section>\r
</section>` }]
  }], () => [], null);
})();
(() => {
  (typeof ngDevMode === "undefined" || ngDevMode) && \u0275setClassDebugInfo(AideComponent, { className: "AideComponent", filePath: "src/app/intranet/aide/aide/aide.component.ts", lineNumber: 10 });
})();

// src/app/intranet/aide/aide.service.ts
var AideService = class _AideService {
  constructor(http, utils) {
    this.http = http;
    this.utils = utils;
    this.getAide();
  }
  getAide() {
    this.http.get("/assets/aide/" + this.utils.params.langue + "/help.json").subscribe((aide) => this.aide = aide);
  }
  static {
    this.\u0275fac = function AideService_Factory(__ngFactoryType__) {
      return new (__ngFactoryType__ || _AideService)(\u0275\u0275inject(HttpClient), \u0275\u0275inject(UtilsService));
    };
  }
  static {
    this.\u0275prov = /* @__PURE__ */ \u0275\u0275defineInjectable({ token: _AideService, factory: _AideService.\u0275fac, providedIn: "root" });
  }
};
(() => {
  (typeof ngDevMode === "undefined" || ngDevMode) && setClassMetadata(AideService, [{
    type: Injectable,
    args: [{
      providedIn: "root"
    }]
  }], () => [{ type: HttpClient }, { type: UtilsService }], null);
})();

// src/app/intranet/aide/aide-routing.module.ts
var routes = [
  { path: "", component: AideComponent, children: [
    { path: ":page", component: AideComponent }
  ] }
];
var AideRoutingModule = class _AideRoutingModule {
  static {
    this.\u0275fac = function AideRoutingModule_Factory(__ngFactoryType__) {
      return new (__ngFactoryType__ || _AideRoutingModule)();
    };
  }
  static {
    this.\u0275mod = /* @__PURE__ */ \u0275\u0275defineNgModule({ type: _AideRoutingModule });
  }
  static {
    this.\u0275inj = /* @__PURE__ */ \u0275\u0275defineInjector({ imports: [RouterModule.forChild(routes), RouterModule] });
  }
};
(() => {
  (typeof ngDevMode === "undefined" || ngDevMode) && setClassMetadata(AideRoutingModule, [{
    type: NgModule,
    args: [{
      imports: [RouterModule.forChild(routes)],
      exports: [RouterModule]
    }]
  }], null, null);
})();

// src/app/intranet/aide/aide.module.ts
var AideModule = class _AideModule {
  static {
    this.\u0275fac = function AideModule_Factory(__ngFactoryType__) {
      return new (__ngFactoryType__ || _AideModule)();
    };
  }
  static {
    this.\u0275mod = /* @__PURE__ */ \u0275\u0275defineNgModule({ type: _AideModule });
  }
  static {
    this.\u0275inj = /* @__PURE__ */ \u0275\u0275defineInjector({ providers: [AideService], imports: [
      CommonModule,
      MaterialModule,
      AideRoutingModule
    ] });
  }
};
(() => {
  (typeof ngDevMode === "undefined" || ngDevMode) && setClassMetadata(AideModule, [{
    type: NgModule,
    args: [{
      declarations: [
        AideComponent
      ],
      imports: [
        CommonModule,
        MaterialModule,
        AideRoutingModule
      ],
      providers: [AideService]
    }]
  }], null, null);
})();
export {
  AideModule
};
//# sourceMappingURL=aide.module-J4LGCBER.js.map
