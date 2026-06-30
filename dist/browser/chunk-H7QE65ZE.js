import {
  Injectable,
  setClassMetadata,
  ɵɵdefineInjectable
} from "./chunk-QX7SOQCD.js";

// src/app/intranet/systeme/library/utils.service.ts
var UtilsService = class _UtilsService {
  /**
   * Partage de méthodes dans les composants
   */
  constructor() {
    this.params = {
      limite: 20,
      langue: "fr_FR"
    };
    this.limite = 30;
  }
  /**
   * Connaître le type d'un objet
   * @param value Valeur dont on veut connaître le type
   */
  typeOf(value) {
    if (Array.isArray(value)) {
      return "array";
    }
    return typeof value;
  }
  /**
   * Tronquer un tableau pour une pagination
   * @param ar Tableau à tronquer
   * @param page Début et fin du slice sur le tableau
   */
  tronqueTab(ar, page) {
    return ar.slice(page.min, page.max);
  }
  /**
   * Eviter de lister les documents
   * @param c chaîne ou objet représentant une clé dans un objet listé
   */
  getObj(c) {
    if (typeof c !== "object")
      return true;
    return false;
  }
  /**
   * Extension à étudier pour renvoyer un format
   */
  setFormat(ext) {
    console.log(ext);
    switch (ext) {
      case "mp3":
      case "oga":
      case "ogg":
      case "aac":
        return "audio/" + ext;
        break;
      case "wav":
        return "audio/x-wav";
        break;
      case "mp4":
      case "webm":
      case "ogv":
      case "vba":
        return "video/" + ext;
        break;
      case "rtf":
      case "pdf":
        return "application/" + ext;
        break;
      case "jpg":
      case "jpeg":
      case "gif":
      case "png":
      case "webp":
        return "image/" + ext;
        break;
      default:
        return false;
    }
  }
  /**
     * Afficher l'arrière plan d'une notice
     * @param n Notice dont il faut gérer l'affichage d'arrière plan
     */
  setNoticeBg(adr, n) {
    const type = n.dc ? n.dc.format : "image";
    let bg = "";
    if (type && (type.indexOf("video") != -1 || type.indexOf("audio") != -1)) {
      n.dc.coverage ? bg = n.dc.coverage : bg = "assets/img/pictos/picto_media.png";
    } else if (type && type.indexOf("application") != -1) {
      bg = "assets/img/pictos/picto_docs.png";
    } else if (n.media?.url) {
      bg = n.media.url;
    } else if (n.media?.file && n.nema?.set_name) {
      bg = `${adr}${n.nema.set_name}/${n.media.file}`;
    } else {
      bg = "assets/img/pictos/picto_docs.png";
    }
    ;
    return `url("${bg}")`;
  }
  setNoticeUrl(adr, n) {
    if (n.media?.url)
      return n.media.url;
    return `${adr}${n.nema?.set_name ?? ""}/${n.media?.file ?? ""}`;
  }
  /**
   * Jouer une vidéo ou un audio
   * @param ev Evéneùent déclenché
   */
  play(ev) {
    if (ev.currentTarget.previousElementSibling) {
      let el = ev.currentTarget.previousElementSibling;
      if (el.tagName.indexOf("VIDEO") != -1 || el.tagName.indexOf("AUDIO") != -1)
        el.play();
    }
  }
  /**
   * Mettre en pause un média
   * @param ev Evéneùent déclenché
   */
  pause(ev) {
    if (ev.currentTarget.previousElementSibling) {
      let el = ev.currentTarget.previousElementSibling;
      if (el.tagName.indexOf("VIDEO") != -1 || el.tagName.indexOf("AUDIO") != -1)
        el.pause();
    }
  }
  alerte(msg) {
    alert(msg);
  }
  static {
    this.\u0275fac = function UtilsService_Factory(__ngFactoryType__) {
      return new (__ngFactoryType__ || _UtilsService)();
    };
  }
  static {
    this.\u0275prov = /* @__PURE__ */ \u0275\u0275defineInjectable({ token: _UtilsService, factory: _UtilsService.\u0275fac, providedIn: "root" });
  }
};
(() => {
  (typeof ngDevMode === "undefined" || ngDevMode) && setClassMetadata(UtilsService, [{
    type: Injectable,
    args: [{
      providedIn: "root"
    }]
  }], () => [], null);
})();

export {
  UtilsService
};
//# sourceMappingURL=chunk-H7QE65ZE.js.map
