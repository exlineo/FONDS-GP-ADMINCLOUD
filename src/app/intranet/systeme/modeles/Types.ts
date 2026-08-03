import { NemaSerieModel } from "./documents-model";
/** Describe Collections */
export interface CollectionCloudI {
  id?:number;
  titre: string;
  alias: string;
  setname: string;
  description: string;
  type: string;
  createur: string;
  fonds?: string;
  langue?: string; // Set<string> puis Array<string>
  publisher?: string;
  notices: Array<any>; // IDs ou objets NoticeCloudI selon le contexte
  series: Array<string>; // Set<string> puis Array<string>
  draft: boolean;
  lang?:string;
  date?:number;
}
/** Describe notices */
export interface NoticeCloudI {
  idnotice?: any;
  date?: any;
  prefix?: Array<string>;
  dc: any;
  nema?: any;
  media?: any;
  selected?: boolean;
}
/** Describe schemas from prefixs */
export interface PrefixCloudI {
  id: string;
  prefix: string;
  schema: Array<string>;
  title: string;
}
/** Instatiante new Collection */
export class CollectionCloud implements CollectionCloudI {
  id?: number;
  titre = '';
  alias = '';
  setname = '';
  description = '';
  type = 'images';
  createur = '';
  fonds?: string;
  langue?: string;
  publisher?: string;
  notices: Array<any> = [];
  series: Array<string> = [];
  draft = true;
  lang?: string;
  date?: number;
}
