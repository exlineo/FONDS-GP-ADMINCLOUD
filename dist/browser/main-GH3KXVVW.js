var sI=Object.defineProperty,aI=Object.defineProperties;var cI=Object.getOwnPropertyDescriptors;var gc=Object.getOwnPropertySymbols;var Zv=Object.prototype.hasOwnProperty,Qv=Object.prototype.propertyIsEnumerable;var Yv=(t,n,e)=>n in t?sI(t,n,{enumerable:true,configurable:true,writable:true,value:e}):t[n]=e,g=(t,n)=>{for(var e in n||={})Zv.call(n,e)&&Yv(t,e,n[e]);if(gc)for(var e of gc(n))Qv.call(n,e)&&Yv(t,e,n[e]);return t},B=(t,n)=>aI(t,cI(n));var Kv=(t,n)=>{var e={};for(var i in t)Zv.call(t,i)&&n.indexOf(i)<0&&(e[i]=t[i]);if(t!=null&&gc)for(var i of gc(t))n.indexOf(i)<0&&Qv.call(t,i)&&(e[i]=t[i]);return e};var me=(t,n,e)=>new Promise((i,r)=>{var o=c=>{try{a(e.next(c));}catch(l){r(l);}},s=c=>{try{a(e.throw(c));}catch(l){r(l);}},a=c=>c.done?i(c.value):Promise.resolve(c.value).then(o,s);a((e=e.apply(t,n)).next());});var pt$1=null,vc=false,Df=1,Ue=Symbol("SIGNAL");function P(t){let n=pt$1;return pt$1=t,n}function _c(){return pt$1}var Ti$1={version:0,lastCleanEpoch:0,dirty:false,producers:void 0,producersTail:void 0,consumers:void 0,consumersTail:void 0,recomputing:false,consumerAllowSignalWrites:false,consumerIsAlwaysLive:false,kind:"unknown",producerMustRecompute:()=>false,producerRecomputeValue:()=>{},consumerMarkedDirty:()=>{},consumerOnSignalRead:()=>{}};function ki$1(t){if(vc)throw new Error("");if(pt$1===null)return;pt$1.consumerOnSignalRead(t);let n=pt$1.producersTail;if(n!==void 0&&n.producer===t)return;let e,i=pt$1.recomputing;if(i&&(e=n!==void 0?n.nextProducer:pt$1.producers,e!==void 0&&e.producer===t)){pt$1.producersTail=e,e.lastReadVersion=t.version;return}let r=t.consumersTail;if(r!==void 0&&r.consumer===pt$1&&(!i||uI(r,pt$1)))return;let o=no(pt$1),s={producer:t,consumer:pt$1,nextProducer:e,prevConsumer:r,lastReadVersion:t.version,nextConsumer:void 0};pt$1.producersTail=s,n!==void 0?n.nextProducer=s:pt$1.producers=s,o&&t_(t,s);}function Xv(){Df++;}function hr$1(t){if(!(no(t)&&!t.dirty)&&!(!t.dirty&&t.lastCleanEpoch===Df)){if(!t.producerMustRecompute(t)&&!to(t)){eo(t);return}t.producerRecomputeValue(t),eo(t);}}function wf(t){if(t.consumers===void 0)return;let n=vc;vc=true;try{for(let e=t.consumers;e!==void 0;e=e.nextConsumer){let i=e.consumer;i.dirty||dI(i);}}finally{vc=n;}}function Cf(){return pt$1?.consumerAllowSignalWrites!==false}function dI(t){t.dirty=true,wf(t),t.consumerMarkedDirty?.(t);}function eo(t){t.dirty=false,t.lastCleanEpoch=Df;}function ei(t){return t&&Jv(t),P(t)}function Jv(t){t.producersTail=void 0,t.recomputing=true;}function Ri$1(t,n){P(n),t&&e_(t);}function e_(t){t.recomputing=false;let n=t.producersTail,e=n!==void 0?n.nextProducer:t.producers;if(e!==void 0){if(no(t))do e=Ef(e);while(e!==void 0);n!==void 0?n.nextProducer=void 0:t.producers=void 0;}}function to(t){for(let n=t.producers;n!==void 0;n=n.nextProducer){let e=n.producer,i=n.lastReadVersion;if(i!==e.version||(hr$1(e),i!==e.version))return  true}return  false}function Ai$1(t){if(no(t)){let n=t.producers;for(;n!==void 0;)n=Ef(n);}t.producers=void 0,t.producersTail=void 0,t.consumers=void 0,t.consumersTail=void 0;}function t_(t,n){let e=t.consumersTail,i=no(t);if(e!==void 0?(n.nextConsumer=e.nextConsumer,e.nextConsumer=n):(n.nextConsumer=void 0,t.consumers=n),n.prevConsumer=e,t.consumersTail=n,!i)for(let r=t.producers;r!==void 0;r=r.nextProducer)t_(r.producer,r);}function Ef(t){let n=t.producer,e=t.nextProducer,i=t.nextConsumer,r=t.prevConsumer;if(t.nextConsumer=void 0,t.prevConsumer=void 0,i!==void 0?i.prevConsumer=r:n.consumersTail=r,r!==void 0)r.nextConsumer=i;else if(n.consumers=i,!no(n)){let o=n.producers;for(;o!==void 0;)o=Ef(o);}return e}function no(t){return t.consumerIsAlwaysLive||t.consumers!==void 0}function uI(t,n){let e=n.producersTail;if(e!==void 0){let i=n.producers;do{if(i===t)return  true;if(i===e)break;i=i.nextProducer;}while(i!==void 0)}return  false}function ps(t,n){return Object.is(t,n)}function ms(t,n){let e=Object.create(fI);e.computation=t,n!==void 0&&(e.equal=n);let i=()=>{if(hr$1(e),ki$1(e),e.value===Sn)throw e.error;return e.value};return i[Ue]=e,i}var ur=Symbol("UNSET"),fr$1=Symbol("COMPUTING"),Sn=Symbol("ERRORED"),fI=B(g({},Ti$1),{value:ur,dirty:true,error:null,equal:ps,kind:"computed",producerMustRecompute(t){return t.value===ur||t.value===fr$1},producerRecomputeValue(t){if(t.value===fr$1)throw new Error("");let n=t.value;t.value=fr$1;let e=ei(t),i,r=false;try{i=t.computation(),P(null),r=n!==ur&&n!==Sn&&i!==Sn&&t.equal(n,i);}catch(o){i=Sn,t.error=o;}finally{Ri$1(t,e);}if(r){t.value=n;return}t.value=i,t.version++;}});function hI(){throw new Error}var n_=hI;function i_(t){n_(t);}function xf(t){n_=t;}function If(t,n){let e=Object.create(gs);e.value=t,n!==void 0&&(e.equal=n);let i=()=>r_(e);return i[Ue]=e,[i,s=>pr$1(e,s),s=>yc(e,s)]}function r_(t){return ki$1(t),t.value}function pr$1(t,n){Cf()||i_(t),t.equal(t.value,n)||(t.value=n,mI(t));}function yc(t,n){Cf()||i_(t),pr$1(t,n(t.value));}var gs=B(g({},Ti$1),{equal:ps,value:void 0,kind:"signal"});function mI(t){t.version++,Xv(),wf(t);}var Sf=B(g({},Ti$1),{consumerIsAlwaysLive:true,consumerAllowSignalWrites:true,dirty:true,kind:"effect"});function Mf(t){if(t.dirty=false,t.version>0&&!to(t))return;t.version++;let n=ei(t);try{t.cleanup(),t.fn();}finally{Ri$1(t,n);}}var Tf;function bc(){return Tf}function Mn(t){let n=Tf;return Tf=t,n}var o_=Symbol("NotFound");function io(t){return t===o_||t?.name==="\u0275NotFound"}function kf(t,n,e){let i=Object.create(gI);i.source=t,i.computation=n,e!=null&&(i.equal=e);let o=()=>{if(hr$1(i),ki$1(i),i.value===Sn)throw i.error;return i.value};return o[Ue]=i,o}function s_(t,n){hr$1(t),pr$1(t,n),eo(t);}function a_(t,n){if(hr$1(t),t.value===Sn)throw t.error;yc(t,n),eo(t);}var gI=B(g({},Ti$1),{value:ur,dirty:true,error:null,equal:ps,kind:"linkedSignal",producerMustRecompute(t){return t.value===ur||t.value===fr$1},producerRecomputeValue(t){if(t.value===fr$1)throw new Error("");let n=t.value;t.value=fr$1;let e=ei(t),i,r=false;try{let o=t.source(),s=n!==ur&&n!==Sn,a=s?{source:t.sourceValue,value:n}:void 0;i=t.computation(o,a),t.sourceValue=o,P(null),r=s&&i!==Sn&&t.equal(n,i);}catch(o){i=Sn,t.error=o;}finally{Ri$1(t,e);}if(r){t.value=n;return}t.value=i,t.version++;}});function c_(t){let n=P(null);try{return t()}finally{P(n);}}function ne(t){return typeof t=="function"}function ro(t){let e=t(i=>{Error.call(i),i.stack=new Error().stack;});return e.prototype=Object.create(Error.prototype),e.prototype.constructor=e,e}var Dc=ro(t=>function(e){t(this),this.message=e?`${e.length} errors occurred during unsubscription:
${e.map((i,r)=>`${r+1}) ${i.toString()}`).join(`
  `)}`:"",this.name="UnsubscriptionError",this.errors=e;});function mr$1(t,n){if(t){let e=t.indexOf(n);0<=e&&t.splice(e,1);}}var de=class t{constructor(n){this.initialTeardown=n,this.closed=false,this._parentage=null,this._finalizers=null;}unsubscribe(){let n;if(!this.closed){this.closed=true;let{_parentage:e}=this;if(e)if(this._parentage=null,Array.isArray(e))for(let o of e)o.remove(this);else e.remove(this);let{initialTeardown:i}=this;if(ne(i))try{i();}catch(o){n=o instanceof Dc?o.errors:[o];}let{_finalizers:r}=this;if(r){this._finalizers=null;for(let o of r)try{l_(o);}catch(s){n=n??[],s instanceof Dc?n=[...n,...s.errors]:n.push(s);}}if(n)throw new Dc(n)}}add(n){var e;if(n&&n!==this)if(this.closed)l_(n);else {if(n instanceof t){if(n.closed||n._hasParent(this))return;n._addParent(this);}(this._finalizers=(e=this._finalizers)!==null&&e!==void 0?e:[]).push(n);}}_hasParent(n){let{_parentage:e}=this;return e===n||Array.isArray(e)&&e.includes(n)}_addParent(n){let{_parentage:e}=this;this._parentage=Array.isArray(e)?(e.push(n),e):e?[e,n]:n;}_removeParent(n){let{_parentage:e}=this;e===n?this._parentage=null:Array.isArray(e)&&mr$1(e,n);}remove(n){let{_finalizers:e}=this;e&&mr$1(e,n),n instanceof t&&n._removeParent(this);}};de.EMPTY=(()=>{let t=new de;return t.closed=true,t})();var Rf=de.EMPTY;function wc(t){return t instanceof de||t&&"closed"in t&&ne(t.remove)&&ne(t.add)&&ne(t.unsubscribe)}function l_(t){ne(t)?t():t.unsubscribe();}var nn$1={Promise:void 0};var oo={setTimeout(t,n,...e){return setTimeout(t,n,...e)},clearTimeout(t){return (clearTimeout)(t)},delegate:void 0};function Cc(t){oo.setTimeout(()=>{throw t});}function vs$1(){}function so(t){t();}var vr$1=class vr extends de{constructor(n){super(),this.isStopped=false,n?(this.destination=n,wc(n)&&n.add(this)):this.destination=yI;}static create(n,e,i){return new ti$1(n,e,i)}next(n){this.isStopped?Of():this._next(n);}error(n){this.isStopped?Of():(this.isStopped=true,this._error(n));}complete(){this.isStopped?Of():(this.isStopped=true,this._complete());}unsubscribe(){this.closed||(this.isStopped=true,super.unsubscribe(),this.destination=null);}_next(n){this.destination.next(n);}_error(n){try{this.destination.error(n);}finally{this.unsubscribe();}}_complete(){try{this.destination.complete();}finally{this.unsubscribe();}}};var Ff=class{constructor(n){this.partialObserver=n;}next(n){let{partialObserver:e}=this;if(e.next)try{e.next(n);}catch(i){Ec(i);}}error(n){let{partialObserver:e}=this;if(e.error)try{e.error(n);}catch(i){Ec(i);}else Ec(n);}complete(){let{partialObserver:n}=this;if(n.complete)try{n.complete();}catch(e){Ec(e);}}},ti$1=class ti extends vr$1{constructor(n,e,i){super();let r;if(ne(n)||!n)r={next:n??void 0,error:e??void 0,complete:i??void 0};else {r=n;}this.destination=new Ff(r);}};function Ec(t){Cc(t);}function _I(t){throw t}function Of(t,n){}var yI={closed:true,next:vs$1,error:_I,complete:vs$1};var ao=typeof Symbol=="function"&&Symbol.observable||"@@observable";function Lt$1(t){return t}function Pf(...t){return Lf(t)}function Lf(t){return t.length===0?Lt$1:t.length===1?t[0]:function(e){return t.reduce((i,r)=>r(i),e)}}var J=(()=>{class t{constructor(e){e&&(this._subscribe=e);}lift(e){let i=new t;return i.source=this,i.operator=e,i}subscribe(e,i,r){let o=DI(e)?e:new ti$1(e,i,r);return so(()=>{let{operator:s,source:a}=this;o.add(s?s.call(o,a):a?this._subscribe(o):this._trySubscribe(o));}),o}_trySubscribe(e){try{return this._subscribe(e)}catch(i){e.error(i);}}forEach(e,i){return i=p_(i),new i((r,o)=>{let s=new ti$1({next:a=>{try{e(a);}catch(c){o(c),s.unsubscribe();}},error:o,complete:r});this.subscribe(s);})}_subscribe(e){var i;return (i=this.source)===null||i===void 0?void 0:i.subscribe(e)}[ao](){return this}pipe(...e){return Lf(e)(this)}toPromise(e){return e=p_(e),new e((i,r)=>{let o;this.subscribe(s=>o=s,s=>r(s),()=>i(o));})}}return t.create=n=>new t(n),t})();function p_(t){var n;return (n=t??nn$1.Promise)!==null&&n!==void 0?n:Promise}function bI(t){return t&&ne(t.next)&&ne(t.error)&&ne(t.complete)}function DI(t){return t&&t instanceof vr$1||bI(t)&&wc(t)}function wI(t){return ne(t?.lift)}function ae$1(t){return n=>{if(wI(n))return n.lift(function(e){try{return t(e,this)}catch(i){this.error(i);}});throw new TypeError("Unable to lift unknown Observable type")}}function ce(t,n,e,i,r){return new Vf(t,n,e,i,r)}var Vf=class extends vr$1{constructor(n,e,i,r,o,s){super(n),this.onFinalize=o,this.shouldUnsubscribe=s,this._next=e?function(a){try{e(a);}catch(c){n.error(c);}}:super._next,this._error=r?function(a){try{r(a);}catch(c){n.error(c);}finally{this.unsubscribe();}}:super._error,this._complete=i?function(){try{i();}catch(a){n.error(a);}finally{this.unsubscribe();}}:super._complete;}unsubscribe(){var n;if(!this.shouldUnsubscribe||this.shouldUnsubscribe()){let{closed:e}=this;super.unsubscribe(),!e&&((n=this.onFinalize)===null||n===void 0||n.call(this));}}};var m_=ro(t=>function(){t(this),this.name="ObjectUnsubscribedError",this.message="object unsubscribed";});var b=(()=>{class t extends J{constructor(){super(),this.closed=false,this.currentObservers=null,this.observers=[],this.isStopped=false,this.hasError=false,this.thrownError=null;}lift(e){let i=new xc(this,this);return i.operator=e,i}_throwIfClosed(){if(this.closed)throw new m_}next(e){so(()=>{if(this._throwIfClosed(),!this.isStopped){this.currentObservers||(this.currentObservers=Array.from(this.observers));for(let i of this.currentObservers)i.next(e);}});}error(e){so(()=>{if(this._throwIfClosed(),!this.isStopped){this.hasError=this.isStopped=true,this.thrownError=e;let{observers:i}=this;for(;i.length;)i.shift().error(e);}});}complete(){so(()=>{if(this._throwIfClosed(),!this.isStopped){this.isStopped=true;let{observers:e}=this;for(;e.length;)e.shift().complete();}});}unsubscribe(){this.isStopped=this.closed=true,this.observers=this.currentObservers=null;}get observed(){var e;return ((e=this.observers)===null||e===void 0?void 0:e.length)>0}_trySubscribe(e){return this._throwIfClosed(),super._trySubscribe(e)}_subscribe(e){return this._throwIfClosed(),this._checkFinalizedStatuses(e),this._innerSubscribe(e)}_innerSubscribe(e){let{hasError:i,isStopped:r,observers:o}=this;return i||r?Rf:(this.currentObservers=null,o.push(e),new de(()=>{this.currentObservers=null,mr$1(o,e);}))}_checkFinalizedStatuses(e){let{hasError:i,thrownError:r,isStopped:o}=this;i?e.error(r):o&&e.complete();}asObservable(){let e=new J;return e.source=this,e}}return t.create=(n,e)=>new xc(n,e),t})(),xc=class extends b{constructor(n,e){super(),this.destination=n,this.source=e;}next(n){var e,i;(i=(e=this.destination)===null||e===void 0?void 0:e.next)===null||i===void 0||i.call(e,n);}error(n){var e,i;(i=(e=this.destination)===null||e===void 0?void 0:e.error)===null||i===void 0||i.call(e,n);}complete(){var n,e;(e=(n=this.destination)===null||n===void 0?void 0:n.complete)===null||e===void 0||e.call(n);}_subscribe(n){var e,i;return (i=(e=this.source)===null||e===void 0?void 0:e.subscribe(n))!==null&&i!==void 0?i:Rf}};var tt$1=class tt extends b{constructor(n){super(),this._value=n;}get value(){return this.getValue()}_subscribe(n){let e=super._subscribe(n);return !e.closed&&n.next(this._value),e}getValue(){let{hasError:n,thrownError:e,_value:i}=this;if(n)throw e;return this._throwIfClosed(),i}next(n){super.next(this._value=n);}};var _s$1={now(){return (_s$1.delegate||Date).now()},delegate:void 0};var Ni$1=class Ni extends b{constructor(n=1/0,e=1/0,i=_s$1){super(),this._bufferSize=n,this._windowTime=e,this._timestampProvider=i,this._buffer=[],this._infiniteTimeWindow=true,this._infiniteTimeWindow=e===1/0,this._bufferSize=Math.max(1,n),this._windowTime=Math.max(1,e);}next(n){let{isStopped:e,_buffer:i,_infiniteTimeWindow:r,_timestampProvider:o,_windowTime:s}=this;e||(i.push(n),!r&&i.push(o.now()+s)),this._trimBuffer(),super.next(n);}_subscribe(n){this._throwIfClosed(),this._trimBuffer();let e=this._innerSubscribe(n),{_infiniteTimeWindow:i,_buffer:r}=this,o=r.slice();for(let s=0;s<o.length&&!n.closed;s+=i?1:2)n.next(o[s]);return this._checkFinalizedStatuses(n),e}_trimBuffer(){let{_bufferSize:n,_timestampProvider:e,_buffer:i,_infiniteTimeWindow:r}=this,o=(r?1:2)*n;if(n<1/0&&o<i.length&&i.splice(0,i.length-o),!r){let s=e.now(),a=0;for(let c=1;c<i.length&&i[c]<=s;c+=2)a=c;a&&i.splice(0,a+1);}}};var Ic=class extends de{constructor(n,e){super();}schedule(n,e=0){return this}};var ys$1={setInterval(t,n,...e){let{delegate:i}=ys$1;return i?.setInterval?i.setInterval(t,n,...e):setInterval(t,n,...e)},clearInterval(t){return (clearInterval)(t)},delegate:void 0};var Sc=class extends Ic{constructor(n,e){super(n,e),this.scheduler=n,this.work=e,this.pending=false;}schedule(n,e=0){var i;if(this.closed)return this;this.state=n;let r=this.id,o=this.scheduler;return r!=null&&(this.id=this.recycleAsyncId(o,r,e)),this.pending=true,this.delay=e,this.id=(i=this.id)!==null&&i!==void 0?i:this.requestAsyncId(o,this.id,e),this}requestAsyncId(n,e,i=0){return ys$1.setInterval(n.flush.bind(n,this),i)}recycleAsyncId(n,e,i=0){if(i!=null&&this.delay===i&&this.pending===false)return e;e!=null&&ys$1.clearInterval(e);}execute(n,e){if(this.closed)return new Error("executing a cancelled action");this.pending=false;let i=this._execute(n,e);if(i)return i;this.pending===false&&this.id!=null&&(this.id=this.recycleAsyncId(this.scheduler,this.id,null));}_execute(n,e){let i=false,r;try{this.work(n);}catch(o){i=true,r=o||new Error("Scheduled action threw falsy error");}if(i)return this.unsubscribe(),r}unsubscribe(){if(!this.closed){let{id:n,scheduler:e}=this,{actions:i}=e;this.work=this.state=this.scheduler=null,this.pending=false,mr$1(i,this),n!=null&&(this.id=this.recycleAsyncId(e,n,null)),this.delay=null,super.unsubscribe();}}};var co=class t{constructor(n,e=t.now){this.schedulerActionCtor=n,this.now=e;}schedule(n,e=0,i){return new this.schedulerActionCtor(this,n).schedule(i,e)}};co.now=_s$1.now;var Mc=class extends co{constructor(n,e=co.now){super(n,e),this.actions=[],this._active=false;}flush(n){let{actions:e}=this;if(this._active){e.push(n);return}let i;this._active=true;do if(i=n.execute(n.state,n.delay))break;while(n=e.shift());if(this._active=false,i){for(;n=e.shift();)n.unsubscribe();throw i}}};var bs$1=new Mc(Sc),g_=bs$1;var Le$1=new J(t=>t.complete());function Tc(t){return t&&ne(t.schedule)}function jf(t){return t[t.length-1]}function kc(t){return ne(jf(t))?t.pop():void 0}function Tn(t){return Tc(jf(t))?t.pop():void 0}function v_(t,n){return typeof jf(t)=="number"?t.pop():n}function y_(t,n,e,i){function r(o){return o instanceof e?o:new e(function(s){s(o);})}return new(e||(e=Promise))(function(o,s){function a(u){try{l(i.next(u));}catch(f){s(f);}}function c(u){try{l(i.throw(u));}catch(f){s(f);}}function l(u){u.done?o(u.value):r(u.value).then(a,c);}l((i=i.apply(t,[])).next());})}function __(t){var n=typeof Symbol=="function"&&Symbol.iterator,e=n&&t[n],i=0;if(e)return e.call(t);if(t&&typeof t.length=="number")return {next:function(){return t&&i>=t.length&&(t=void 0),{value:t&&t[i++],done:!t}}};throw new TypeError(n?"Object is not iterable.":"Symbol.iterator is not defined.")}function _r$1(t){return this instanceof _r$1?(this.v=t,this):new _r$1(t)}function b_(t,n,e){if(!Symbol.asyncIterator)throw new TypeError("Symbol.asyncIterator is not defined.");var i=e.apply(t,n||[]),r,o=[];return r=Object.create((typeof AsyncIterator=="function"?AsyncIterator:Object).prototype),a("next"),a("throw"),a("return",s),r[Symbol.asyncIterator]=function(){return this},r;function s(p){return function(v){return Promise.resolve(v).then(p,f)}}function a(p,v){i[p]&&(r[p]=function(_){return new Promise(function(x,Y){o.push([p,_,x,Y])>1||c(p,_);})},v&&(r[p]=v(r[p])));}function c(p,v){try{l(i[p](v));}catch(_){h(o[0][3],_);}}function l(p){p.value instanceof _r$1?Promise.resolve(p.value.v).then(u,f):h(o[0][2],p);}function u(p){c("next",p);}function f(p){c("throw",p);}function h(p,v){p(v),o.shift(),o.length&&c(o[0][0],o[0][1]);}}function D_(t){if(!Symbol.asyncIterator)throw new TypeError("Symbol.asyncIterator is not defined.");var n=t[Symbol.asyncIterator],e;return n?n.call(t):(t=typeof __=="function"?__(t):t[Symbol.iterator](),e={},i("next"),i("throw"),i("return"),e[Symbol.asyncIterator]=function(){return this},e);function i(o){e[o]=t[o]&&function(s){return new Promise(function(a,c){s=t[o](s),r(a,c,s.done,s.value);})};}function r(o,s,a,c){Promise.resolve(c).then(function(l){o({value:l,done:a});},s);}}var Rc=t=>t&&typeof t.length=="number"&&typeof t!="function";function Ac(t){return ne(t?.then)}function Nc(t){return ne(t[ao])}function Oc(t){return Symbol.asyncIterator&&ne(t?.[Symbol.asyncIterator])}function Fc(t){return new TypeError(`You provided ${t!==null&&typeof t=="object"?"an invalid object":`'${t}'`} where a stream was expected. You can provide an Observable, Promise, ReadableStream, Array, AsyncIterable, or Iterable.`)}function CI(){return typeof Symbol!="function"||!Symbol.iterator?"@@iterator":Symbol.iterator}var Pc=CI();function Lc(t){return ne(t?.[Pc])}function Vc(t){return b_(this,arguments,function*(){let e=t.getReader();try{for(;;){let{value:i,done:r}=yield _r$1(e.read());if(r)return yield _r$1(void 0);yield yield _r$1(i);}}finally{e.releaseLock();}})}function jc(t){return ne(t?.getReader)}function Ne$1(t){if(t instanceof J)return t;if(t!=null){if(Nc(t))return EI(t);if(Rc(t))return xI(t);if(Ac(t))return II(t);if(Oc(t))return w_(t);if(Lc(t))return SI(t);if(jc(t))return MI(t)}throw Fc(t)}function EI(t){return new J(n=>{let e=t[ao]();if(ne(e.subscribe))return e.subscribe(n);throw new TypeError("Provided object does not correctly implement Symbol.observable")})}function xI(t){return new J(n=>{for(let e=0;e<t.length&&!n.closed;e++)n.next(t[e]);n.complete();})}function II(t){return new J(n=>{t.then(e=>{n.closed||(n.next(e),n.complete());},e=>n.error(e)).then(null,Cc);})}function SI(t){return new J(n=>{for(let e of t)if(n.next(e),n.closed)return;n.complete();})}function w_(t){return new J(n=>{TI(t,n).catch(e=>n.error(e));})}function MI(t){return w_(Vc(t))}function TI(t,n){var e,i,r,o;return y_(this,void 0,void 0,function*(){try{for(e=D_(t);i=yield e.next(),!i.done;){let s=i.value;if(n.next(s),n.closed)return}}catch(s){r={error:s};}finally{try{i&&!i.done&&(o=e.return)&&(yield o.call(e));}finally{if(r)throw r.error}}n.complete();})}function Tt(t,n,e,i=0,r=false){let o=n.schedule(function(){e(),r?t.add(this.schedule(null,i)):this.unsubscribe();},i);if(t.add(o),!r)return o}function Bc(t,n=0){return ae$1((e,i)=>{e.subscribe(ce(i,r=>Tt(i,t,()=>i.next(r),n),()=>Tt(i,t,()=>i.complete(),n),r=>Tt(i,t,()=>i.error(r),n)));})}function Hc(t,n=0){return ae$1((e,i)=>{i.add(t.schedule(()=>e.subscribe(i),n));})}function C_(t,n){return Ne$1(t).pipe(Hc(n),Bc(n))}function E_(t,n){return Ne$1(t).pipe(Hc(n),Bc(n))}function x_(t,n){return new J(e=>{let i=0;return n.schedule(function(){i===t.length?e.complete():(e.next(t[i++]),e.closed||this.schedule());})})}function I_(t,n){return new J(e=>{let i;return Tt(e,n,()=>{i=t[Pc](),Tt(e,n,()=>{let r,o;try{({value:r,done:o}=i.next());}catch(s){e.error(s);return}o?e.complete():e.next(r);},0,true);}),()=>ne(i?.return)&&i.return()})}function Uc(t,n){if(!t)throw new Error("Iterable cannot be null");return new J(e=>{Tt(e,n,()=>{let i=t[Symbol.asyncIterator]();Tt(e,n,()=>{i.next().then(r=>{r.done?e.complete():e.next(r.value);});},0,true);});})}function S_(t,n){return Uc(Vc(t),n)}function M_(t,n){if(t!=null){if(Nc(t))return C_(t,n);if(Rc(t))return x_(t,n);if(Ac(t))return E_(t,n);if(Oc(t))return Uc(t,n);if(Lc(t))return I_(t,n);if(jc(t))return S_(t,n)}throw Fc(t)}function Se(t,n){return n?M_(t,n):Ne$1(t)}function k(...t){let n=Tn(t);return Se(t,n)}function Ds(t,n){let e=ne(t)?t:()=>t,i=r=>r.error(e());return new J(i)}function ws(t){return !!t&&(t instanceof J||ne(t.lift)&&ne(t.subscribe))}var yr$1=ro(t=>function(){t(this),this.name="EmptyError",this.message="no elements in sequence";});function T_(t){return t instanceof Date&&!isNaN(t)}function oe(t,n){return ae$1((e,i)=>{let r=0;e.subscribe(ce(i,o=>{i.next(t.call(n,o,r++));}));})}var{isArray:kI}=Array;function RI(t,n){return kI(n)?t(...n):t(n)}function zc(t){return oe(n=>RI(t,n))}var{isArray:AI}=Array,{getPrototypeOf:NI,prototype:OI,keys:FI}=Object;function $c(t){if(t.length===1){let n=t[0];if(AI(n))return {args:n,keys:null};if(PI(n)){let e=FI(n);return {args:e.map(i=>n[i]),keys:e}}}return {args:t,keys:null}}function PI(t){return t&&typeof t=="object"&&NI(t)===OI}function Gc(t,n){return t.reduce((e,i,r)=>(e[i]=n[r],e),{})}function lo(...t){let n=Tn(t),e=kc(t),{args:i,keys:r}=$c(t);if(i.length===0)return Se([],n);let o=new J(LI(i,n,r?s=>Gc(r,s):Lt$1));return e?o.pipe(zc(e)):o}function LI(t,n,e=Lt$1){return i=>{k_(n,()=>{let{length:r}=t,o=new Array(r),s=r,a=r;for(let c=0;c<r;c++)k_(n,()=>{let l=Se(t[c],n),u=false;l.subscribe(ce(i,f=>{o[c]=f,u||(u=true,a--),a||i.next(e(o.slice()));},()=>{--s||i.complete();}));},i);},i);}}function k_(t,n,e){t?Tt(e,t,n):n();}function R_(t,n,e,i,r,o,s,a){let c=[],l=0,u=0,f=false,h=()=>{f&&!c.length&&!l&&n.complete();},p=_=>l<i?v(_):c.push(_),v=_=>{l++;let x=false;Ne$1(e(_,u++)).subscribe(ce(n,Y=>{n.next(Y);},()=>{x=true;},void 0,()=>{if(x)try{for(l--;c.length&&l<i;){let Y=c.shift();s?Tt(n,s,()=>v(Y)):v(Y);}h();}catch(Y){n.error(Y);}}));};return t.subscribe(ce(n,p,()=>{f=true,h();})),()=>{}}function ft$1(t,n,e=1/0){return ne(n)?ft$1((i,r)=>oe((o,s)=>n(i,o,r,s))(Ne$1(t(i,r))),e):(typeof n=="number"&&(e=n),ae$1((i,r)=>R_(i,r,t,e)))}function kn(t=1/0){return ft$1(Lt$1,t)}function A_(){return kn(1)}function Oi$1(...t){return A_()(Se(t,Tn(t)))}function ni$1(t){return new J(n=>{Ne$1(t()).subscribe(n);})}function Cs$1(...t){let n=kc(t),{args:e,keys:i}=$c(t),r=new J(o=>{let{length:s}=e;if(!s){o.complete();return}let a=new Array(s),c=s,l=s;for(let u=0;u<s;u++){let f=false;Ne$1(e[u]).subscribe(ce(o,h=>{f||(f=true,l--),a[u]=h;},()=>c--,void 0,()=>{(!c||!f)&&(l||o.next(i?Gc(i,a):a),o.complete());}));}});return n?r.pipe(zc(n)):r}function N_(t=0,n,e=g_){let i=-1;return n!=null&&(Tc(n)?e=n:i=n),new J(r=>{let o=T_(t)?+t-e.now():t;o<0&&(o=0);let s=0;return e.schedule(function(){r.closed||(r.next(s++),0<=i?this.schedule(void 0,i):r.complete());},o)})}function Rn(...t){let n=Tn(t),e=v_(t,1/0),i=t;return i.length?i.length===1?Ne$1(i[0]):kn(e)(Se(i,n)):Le$1}function ue(t,n){return ae$1((e,i)=>{let r=0;e.subscribe(ce(i,o=>t.call(n,o,r++)&&i.next(o)));})}function O_(t){return ae$1((n,e)=>{let i=!1,r=null,o=null,s=!1,a=()=>{if(o?.unsubscribe(),o=null,i){i=!1;let l=r;r=null,e.next(l);}s&&e.complete();},c=()=>{o=null,s&&e.complete();};n.subscribe(ce(e,l=>{i=!0,r=l,o||Ne$1(t(l)).subscribe(o=ce(e,a,c));},()=>{s=!0,(!i||!o||o.closed)&&e.complete();}));})}function Wc(t,n=bs$1){return O_(()=>N_(t,n))}function Fi$1(t){return ae$1((n,e)=>{let i=null,r=!1,o;i=n.subscribe(ce(e,void 0,void 0,s=>{o=Ne$1(t(s,Fi$1(t)(n))),i?(i.unsubscribe(),i=null,o.subscribe(e)):r=!0;})),r&&(i.unsubscribe(),i=null,o.subscribe(e));})}function Pi$1(t,n){return ne(n)?ft$1(t,n,1):ft$1(t,1)}function Es$1(t,n=bs$1){return ae$1((e,i)=>{let r=null,o=null,s=null,a=()=>{if(r){r.unsubscribe(),r=null;let l=o;o=null,i.next(l);}};function c(){let l=s+t,u=n.now();if(u<l){r=this.schedule(void 0,l-u),i.add(r);return}a();}e.subscribe(ce(i,l=>{o=l,s=n.now(),r||(r=n.schedule(c,t),i.add(r));},()=>{a(),i.complete();},void 0,()=>{o=r=null;}));})}function F_(t){return ae$1((n,e)=>{let i=!1;n.subscribe(ce(e,r=>{i=!0,e.next(r);},()=>{i||e.next(t),e.complete();}));})}function ze$1(t){return t<=0?()=>Le$1:ae$1((n,e)=>{let i=0;n.subscribe(ce(e,r=>{++i<=t&&(e.next(r),t<=i&&e.complete());}));})}function qc(t,n=Lt$1){return t=t??VI,ae$1((e,i)=>{let r,o=!0;e.subscribe(ce(i,s=>{let a=n(s);(o||!t(r,a))&&(o=!1,r=a,i.next(s));}));})}function VI(t,n){return t===n}function P_(t=jI){return ae$1((n,e)=>{let i=!1;n.subscribe(ce(e,r=>{i=!0,e.next(r);},()=>i?e.complete():e.error(t())));})}function jI(){return new yr$1}function Li$1(t){return ae$1((n,e)=>{try{n.subscribe(e);}finally{e.add(t);}})}function ii$1(t,n){let e=arguments.length>=2;return i=>i.pipe(t?ue((r,o)=>t(r,o,i)):Lt$1,ze$1(1),e?F_(n):P_(()=>new yr$1))}function Yc(t){return t<=0?()=>Le$1:ae$1((n,e)=>{let i=[];n.subscribe(ce(e,r=>{i.push(r),t<i.length&&i.shift();},()=>{for(let r of i)e.next(r);e.complete();},void 0,()=>{i=null;}));})}function Zc(){return ae$1((t,n)=>{let e,i=!1;t.subscribe(ce(n,r=>{let o=e;e=r,i&&n.next([o,r]),i=!0;}));})}function xs(t={}){let{connector:n=()=>new b,resetOnError:e=true,resetOnComplete:i=true,resetOnRefCountZero:r=true}=t;return o=>{let s,a,c,l=0,u=false,f=false,h=()=>{a?.unsubscribe(),a=void 0;},p=()=>{h(),s=c=void 0,u=f=false;},v=()=>{let _=s;p(),_?.unsubscribe();};return ae$1((_,x)=>{l++,!f&&!u&&h();let Y=c=c??n();x.add(()=>{l--,l===0&&!f&&!u&&(a=Bf(v,r));}),Y.subscribe(x),!s&&l>0&&(s=new ti$1({next:$=>Y.next($),error:$=>{f=!0,h(),a=Bf(p,e,$),Y.error($);},complete:()=>{u=!0,h(),a=Bf(p,i),Y.complete();}}),Ne$1(_).subscribe(s));})(o)}}function Bf(t,n,...e){if(n===true){t();return}if(n===false)return;let i=new ti$1({next:()=>{i.unsubscribe(),t();}});return n(...e).subscribe(i)}function Qc(t,n,e){let i,r=false;return t&&typeof t=="object"?{bufferSize:i=1/0,windowTime:n=1/0,refCount:r=false,scheduler:e}=t:i=t??1/0,xs({connector:()=>new Ni$1(i,n,e),resetOnError:true,resetOnComplete:false,resetOnRefCountZero:r})}function Is(t){return ue((n,e)=>t<=e)}function Xe(...t){let n=Tn(t);return ae$1((e,i)=>{(n?Oi$1(t,e,n):Oi$1(t,e)).subscribe(i);})}function ct$1(t,n){return ae$1((e,i)=>{let r=null,o=0,s=!1,a=()=>s&&!r&&i.complete();e.subscribe(ce(i,c=>{r?.unsubscribe();let l=0,u=o++;Ne$1(t(c,u)).subscribe(r=ce(i,f=>i.next(n?n(c,f,u,l++):f),()=>{r=null,a();}));},()=>{s=!0,a();}));})}function ge$1(t){return ae$1((n,e)=>{Ne$1(t).subscribe(ce(e,()=>e.complete(),vs$1)),!e.closed&&n.subscribe(e);})}function lt$1(t,n,e){let i=ne(t)||n||e?{next:t,error:n,complete:e}:t;return i?ae$1((r,o)=>{var s;(s=i.subscribe)===null||s===void 0||s.call(i);let a=!0;r.subscribe(ce(o,c=>{var l;(l=i.next)===null||l===void 0||l.call(i,c),o.next(c);},()=>{var c;a=!1,(c=i.complete)===null||c===void 0||c.call(i),o.complete();},c=>{var l;a=!1,(l=i.error)===null||l===void 0||l.call(i,c),o.error(c);},()=>{var c,l;a&&((c=i.unsubscribe)===null||c===void 0||c.call(i)),(l=i.finalize)===null||l===void 0||l.call(i);}));}):Lt$1}var il="https://angular.dev/best-practices/security#preventing-cross-site-scripting-xss",y=class extends Error{code;constructor(n,e){super(on$1(n,e)),this.code=n;}};function BI(t){return `NG0${Math.abs(t)}`}function on$1(t,n){return `${BI(t)}${n?": "+n:""}`}function De$1(t){for(let n in t)if(t[n]===De$1)return n;throw Error("")}function H_(t,n){for(let e in n)n.hasOwnProperty(e)&&!t.hasOwnProperty(e)&&(t[e]=n[e]);}function As(t){if(typeof t=="string")return t;if(Array.isArray(t))return `[${t.map(As).join(", ")}]`;if(t==null)return ""+t;let n=t.overriddenName||t.name;if(n)return `${n}`;let e=t.toString();if(e==null)return ""+e;let i=e.indexOf(`
`);return i>=0?e.slice(0,i):e}function rl(t,n){return t?n?`${t} ${n}`:t:n||""}var HI=De$1({__forward_ref__:De$1});function $e(t){return t.__forward_ref__=$e,t}function nt$1(t){return Jf(t)?t():t}function Jf(t){return typeof t=="function"&&t.hasOwnProperty(HI)&&t.__forward_ref__===$e}function N(t){return {token:t.token,providedIn:t.providedIn||null,factory:t.factory,value:void 0}}function I(t){return {providers:t.providers||[],imports:t.imports||[]}}function Ns$1(t){return UI(t,ol)}function eh(t){return Ns$1(t)!==null}function UI(t,n){return t.hasOwnProperty(n)&&t[n]||null}function zI(t){let n=t?.[ol]??null;return n||null}function Uf(t){return t&&t.hasOwnProperty(Xc)?t[Xc]:null}var ol=De$1({\u0275prov:De$1}),Xc=De$1({\u0275inj:De$1}),m$1=class m{_desc;ngMetadataName="InjectionToken";\u0275prov;constructor(n,e){this._desc=n,this.\u0275prov=void 0,typeof e=="number"?this.__NG_ELEMENT_ID__=e:e!==void 0&&(this.\u0275prov=N({token:this,providedIn:e.providedIn||"root",factory:e.factory}));}get multi(){return this}toString(){return `InjectionToken ${this._desc}`}};function th(t){return t&&!!t.\u0275providers}var nh=De$1({\u0275cmp:De$1}),ih=De$1({\u0275dir:De$1}),rh=De$1({\u0275pipe:De$1}),oh=De$1({\u0275mod:De$1}),Ms$1=De$1({\u0275fac:De$1}),Er$1=De$1({__NG_ELEMENT_ID__:De$1}),L_=De$1({__NG_ENV_ID__:De$1});function U_(t){return al(t),t[oh]||null}function si$1(t){return al(t),t[nh]||null}function sl(t){return al(t),t[ih]||null}function z_(t){return al(t),t[rh]||null}function al(t,n){if(t==null)throw new y(-919,false)}function xr$1(t){return typeof t=="string"?t:t==null?"":String(t)}var $_=De$1({ngErrorCode:De$1}),$I=De$1({ngErrorMessage:De$1});De$1({ngTokenPath:De$1});function sh(t,n){return G_("",-200)}function cl(t,n){throw new y(-201,false)}function G_(t,n,e){let i=new y(n,t);return i[$_]=n,i[$I]=t,i}function WI(t){return t[$_]}var zf;function W_(){return zf}function Et(t){let n=zf;return zf=t,n}function ah(t,n,e){let i=Ns$1(t);if(i&&i.providedIn=="root")return i.value===void 0?i.value=i.factory():i.value;if(e&8)return null;if(n!==void 0)return n;cl();}var gt$1=globalThis;var qI={},br$1=qI,YI="__NG_DI_FLAG__",$f=class{injector;constructor(n){this.injector=n;}retrieve(n,e){let i=Dr$1(e)||0;try{return this.injector.get(n,i&8?null:br$1,i)}catch(r){if(io(r))return r;throw r}}};function ZI(t,n=0){let e=bc();if(e===void 0)throw new y(-203,false);if(e===null)return ah(t,void 0,n);{let i=QI(n),r=e.retrieve(t,i);if(io(r)){if(i.optional)return null;throw r}return r}}function E(t,n=0){return (W_()||ZI)(nt$1(t),n)}function d(t,n){return E(t,Dr$1(n))}function Dr$1(t){return typeof t>"u"||typeof t=="number"?t:0|(t.optional&&8)|(t.host&&1)|(t.self&&2)|(t.skipSelf&&4)}function QI(t){return {optional:!!(t&8),host:!!(t&1),self:!!(t&2),skipSelf:!!(t&4)}}function Gf(t){let n=[];for(let e=0;e<t.length;e++){let i=nt$1(t[e]);if(Array.isArray(i)){if(i.length===0)throw new y(900,false);let r,o=0;for(let s=0;s<i.length;s++){let a=i[s],c=KI(a);typeof c=="number"?c===-1?r=a.token:o|=c:r=a;}n.push(E(r,o));}else n.push(E(i));}return n}function KI(t){return t[YI]}function Vi$1(t,n){let e=t.hasOwnProperty(Ms$1);return e?t[Ms$1]:null}function q_(t,n,e){if(t.length!==n.length)return  false;for(let i=0;i<t.length;i++){let r=t[i],o=n[i];if(e&&(r=e(r),o=e(o)),o!==r)return  false}return  true}function Y_(t){return t.flat(Number.POSITIVE_INFINITY)}function ll(t,n){t.forEach(e=>Array.isArray(e)?ll(e,n):n(e));}function ch(t,n,e){n>=t.length?t.push(e):t.splice(n,0,e);}function Os(t,n){return n>=t.length-1?t.pop():t.splice(n,1)[0]}function Z_(t,n){let e=[];for(let i=0;i<t;i++)e.push(n);return e}function Q_(t,n,e,i){let r=t.length;if(r==n)t.push(e,i);else if(r===1)t.push(i,t[0]),t[0]=e;else {for(r--,t.push(t[r-1],t[r]);r>n;){let o=r-2;t[r]=t[o],r--;}t[n]=e,t[n+1]=i;}}function dl(t,n,e){let i=ho(t,n);return i>=0?t[i|1]=e:(i=~i,Q_(t,i,n,e)),i}function ul(t,n){let e=ho(t,n);if(e>=0)return t[e|1]}function ho(t,n){return XI(t,n,1)}function XI(t,n,e){let i=0,r=t.length>>e;for(;r!==i;){let o=i+(r-i>>1),s=t[o<<e];if(n===s)return o<<e;s>n?r=o:i=o+1;}return ~(r<<e)}var Bi$1={},mt$1=[],Hi$1=new m$1(""),Fs=new m$1("",-1),lh=new m$1(""),fo=class{get(n,e=br$1){if(e===br$1){let r=G_("",-201);throw r.name="\u0275NotFound",r}return e}};function Ui$1(t){return {\u0275providers:t}}function K_(...t){return {\u0275providers:dh(true,t),\u0275fromNgModule:true}}function dh(t,...n){let e=[],i=new Set,r,o=s=>{e.push(s);};return ll(n,s=>{let a=s;Jc(a,o,[],i)&&(r||=[],r.push(a));}),r!==void 0&&X_(r,o),e}function X_(t,n){for(let e=0;e<t.length;e++){let{ngModule:i,providers:r}=t[e];uh(r,o=>{n(o,i);});}}function Jc(t,n,e,i){if(t=nt$1(t),!t)return  false;let r=null,o=Uf(t),s=!o&&si$1(t);if(!o&&!s){let c=t.ngModule;if(o=Uf(c),o)r=c;else return  false}else {if(s&&!s.standalone)return  false;r=t;}let a=i.has(r);if(s){if(a)return  false;if(i.add(r),s.dependencies){let c=typeof s.dependencies=="function"?s.dependencies():s.dependencies;for(let l of c)Jc(l,n,e,i);}}else if(o){if(o.imports!=null&&!a){i.add(r);let l;ll(o.imports,u=>{Jc(u,n,e,i)&&(l||=[],l.push(u));}),l!==void 0&&X_(l,n);}if(!a){let l=Vi$1(r)||(()=>new r);n({provide:r,useFactory:l,deps:mt$1},r),n({provide:lh,useValue:r,multi:true},r),n({provide:Hi$1,useValue:()=>E(r),multi:true},r);}let c=o.providers;if(c!=null&&!a){let l=t;uh(c,u=>{n(u,l);});}}else return  false;return r!==t&&t.providers!==void 0}function uh(t,n){for(let e of t)th(e)&&(e=e.\u0275providers),Array.isArray(e)?uh(e,n):n(e);}var JI=De$1({provide:String,useValue:De$1});function J_(t){return t!==null&&typeof t=="object"&&JI in t}function eS(t){return !!(t&&t.useExisting)}function tS(t){return !!(t&&t.useFactory)}function wr$1(t){return typeof t=="function"}function ey(t){return !!t.useClass}var Ps$1=new m$1(""),Kc={},V_={},Hf;function po(){return Hf===void 0&&(Hf=new fo),Hf}var we=class{},Cr$1=class Cr extends we{parent;source;scopes;records=new Map;_ngOnDestroyHooks=new Set;_onDestroyHooks=[];get destroyed(){return this._destroyed}_destroyed=false;injectorDefTypes;constructor(n,e,i,r){super(),this.parent=e,this.source=i,this.scopes=r,qf(n,s=>this.processProvider(s)),this.records.set(Fs,uo(void 0,this)),r.has("environment")&&this.records.set(we,uo(void 0,this));let o=this.records.get(Ps$1);o!=null&&typeof o.value=="string"&&this.scopes.add(o.value),this.injectorDefTypes=new Set(this.get(lh,mt$1,{self:true}));}retrieve(n,e){let i=Dr$1(e)||0;try{return this.get(n,br$1,i)}catch(r){if(io(r))return r;throw r}}destroy(){Ss$1(this),this._destroyed=true;let n=P(null);try{for(let i of this._ngOnDestroyHooks)i.ngOnDestroy();let e=this._onDestroyHooks;this._onDestroyHooks=[];for(let i of e)i();}finally{this.records.clear(),this._ngOnDestroyHooks.clear(),this.injectorDefTypes.clear(),P(n);}}onDestroy(n){return Ss$1(this),this._onDestroyHooks.push(n),()=>this.removeOnDestroy(n)}runInContext(n){Ss$1(this);let e=Mn(this),i=Et(void 0);try{return n()}finally{Mn(e),Et(i);}}get(n,e=br$1,i){if(Ss$1(this),n.hasOwnProperty(L_))return n[L_](this);let r=Dr$1(i),s=Mn(this),a=Et(void 0);try{if(!(r&4)){let l=this.records.get(n);if(l===void 0){let u=sS(n)&&Ns$1(n);u&&this.injectableDefInScope(u)?l=uo(Wf(n),Kc):l=null,this.records.set(n,l);}if(l!=null)return this.hydrate(n,l,r)}let c=r&2?po():this.parent;return e=r&8&&e===br$1?null:e,c.get(n,e)}catch(c){let l=WI(c);throw l===-200||l===-201?new y(l,null):c}finally{Et(a),Mn(s);}}resolveInjectorInitializers(){let n=P(null),e=Mn(this),i=Et(void 0);try{let o=this.get(Hi$1,mt$1,{self:!0});for(let s of o)s();}finally{Mn(e),Et(i),P(n);}}toString(){return "R3Injector[...]"}processProvider(n){n=nt$1(n);let e=wr$1(n)?n:nt$1(n&&n.provide),i=iS(n);if(!wr$1(n)&&n.multi===true){let r=this.records.get(e);r||(r=uo(void 0,Kc,true),r.factory=()=>Gf(r.multi),this.records.set(e,r)),e=n,r.multi.push(n);}this.records.set(e,i);}hydrate(n,e,i){let r=P(null);try{if(e.value===V_)throw sh("");return e.value===Kc&&(e.value=V_,e.value=e.factory(void 0,i)),typeof e.value=="object"&&e.value&&oS(e.value)&&this._ngOnDestroyHooks.add(e.value),e.value}finally{P(r);}}injectableDefInScope(n){if(!n.providedIn)return  false;let e=nt$1(n.providedIn);return typeof e=="string"?e==="any"||this.scopes.has(e):this.injectorDefTypes.has(e)}removeOnDestroy(n){let e=this._onDestroyHooks.indexOf(n);e!==-1&&this._onDestroyHooks.splice(e,1);}};function Wf(t){let n=Ns$1(t),e=n!==null?n.factory:Vi$1(t);if(e!==null)return e;if(t instanceof m$1)throw new y(-204,false);if(t instanceof Function)return nS(t);throw new y(-204,false)}function nS(t){if(t.length>0)throw new y(-204,false);let e=zI(t);return e!==null?()=>e.factory(t):()=>new t}function iS(t){if(J_(t))return uo(void 0,t.useValue);{let n=fh(t);return uo(n,Kc)}}function fh(t,n,e){let i;if(wr$1(t)){let r=nt$1(t);return Vi$1(r)||Wf(r)}else if(J_(t))i=()=>nt$1(t.useValue);else if(tS(t))i=()=>t.useFactory(...Gf(t.deps||[]));else if(eS(t))i=(r,o)=>E(nt$1(t.useExisting),o!==void 0&&o&8?8:void 0);else {let r=nt$1(t&&(t.useClass||t.provide));if(rS(t))i=()=>new r(...Gf(t.deps));else return Vi$1(r)||Wf(r)}return i}function Ss$1(t){if(t.destroyed)throw new y(-205,false)}function uo(t,n,e=false){return {factory:t,value:n,multi:e?[]:void 0}}function rS(t){return !!t.deps}function oS(t){return t!==null&&typeof t=="object"&&typeof t.ngOnDestroy=="function"}function sS(t){return typeof t=="function"||typeof t=="object"&&t.ngMetadataName==="InjectionToken"}function qf(t,n){for(let e of t)Array.isArray(e)?qf(e,n):e&&th(e)?qf(e.\u0275providers,n):n(e);}function rt$1(t,n){let e;t instanceof Cr$1?(Ss$1(t),e=t):e=new $f(t);let r=Mn(e),o=Et(void 0);try{return n()}finally{Mn(r),Et(o);}}function hh(){return W_()!==void 0||bc()!=null}var sn$1=0,A=1,Q=2,it$1=3,qt$1=4,vt=5,Ir$1=6,mo=7,Ge=8,An=9,an$1=10,xe$1=11,go=12,ph=13,Sr$1=14,It$1=15,zi$1=16,Mr$1=17,Nn=18,On=19,mh=20,ri$1=21,fl=22,ji$1=23,Vt$1=24,Tr$1=25,Fn=26,Oe=27,ty=1,gh=6,$i$1=7,Ls=8,kr$1=9,Ve=10;function ai$1(t){return Array.isArray(t)&&typeof t[ty]=="object"}function Yt$1(t){return Array.isArray(t)&&t[ty]===true}function vh(t){return (t.flags&4)!==0}function ci$1(t){return t.componentOffset>-1}function vo(t){return (t.flags&1)===1}function cn(t){return !!t.template}function _o(t){return (t[Q]&512)!==0}function Rr$1(t){return (t[Q]&256)===256}var _h="svg",ny="math";function Zt$1(t){for(;Array.isArray(t);)t=t[sn$1];return t}function yh(t,n){return Zt$1(n[t])}function Qt$1(t,n){return Zt$1(n[t.index])}function hl(t,n){return t.data[n]}function Vs(t,n){return t[n]}function bh(t,n,e,i){e>=t.data.length&&(t.data[e]=null,t.blueprint[e]=null),n[e]=i;}function Kt$1(t,n){let e=n[t];return ai$1(e)?e:e[sn$1]}function iy(t){return (t[Q]&4)===4}function pl(t){return (t[Q]&128)===128}function ry(t){return Yt$1(t[it$1])}function Xt$1(t,n){return n==null?null:t[n]}function Dh(t){t[Mr$1]=0;}function wh(t){t[Q]&1024||(t[Q]|=1024,pl(t)&&Ar$1(t));}function oy(t,n){for(;t>0;)n=n[Sr$1],t--;return n}function js(t){return !!(t[Q]&9216||t[Vt$1]?.dirty)}function ml(t){t[an$1].changeDetectionScheduler?.notify(8),t[Q]&64&&(t[Q]|=1024),js(t)&&Ar$1(t);}function Ar$1(t){t[an$1].changeDetectionScheduler?.notify(0);let n=oi$1(t);for(;n!==null&&!(n[Q]&8192||(n[Q]|=8192,!pl(n)));)n=oi$1(n);}function gl(t,n){if(Rr$1(t))throw new y(911,false);t[ri$1]===null&&(t[ri$1]=[]),t[ri$1].push(n);}function sy(t,n){if(t[ri$1]===null)return;let e=t[ri$1].indexOf(n);e!==-1&&t[ri$1].splice(e,1);}function oi$1(t){let n=t[it$1];return Yt$1(n)?n[it$1]:n}function Ch(t){return t[mo]??=[]}function Eh(t){return t.cleanup??=[]}function ay(t,n,e,i){let r=Ch(n);r.push(e),t.firstCreatePass&&Eh(t).push(i,r.length-1);}var se$1={lFrame:yy(null),bindingsEnabled:true,skipHydrationRootTNode:null};var Yf=false;function cy(){return se$1.lFrame.elementDepthCount}function ly(){se$1.lFrame.elementDepthCount++;}function xh(){se$1.lFrame.elementDepthCount--;}function vl(){return se$1.bindingsEnabled}function Ih(){return se$1.skipHydrationRootTNode!==null}function Sh(t){return se$1.skipHydrationRootTNode===t}function Mh(){se$1.skipHydrationRootTNode=null;}function j(){return se$1.lFrame.lView}function Te(){return se$1.lFrame.tView}function _l(t){return se$1.lFrame.contextLView=t,t[Ge]}function yl(t){return se$1.lFrame.contextLView=null,t}function We(){let t=Th();for(;t!==null&&t.type===64;)t=t.parent;return t}function Th(){return se$1.lFrame.currentTNode}function dy(){let t=se$1.lFrame,n=t.currentTNode;return t.isParent?n:n.parent}function yo(t,n){let e=se$1.lFrame;e.currentTNode=t,e.isParent=n;}function kh(){return se$1.lFrame.isParent}function Rh(){se$1.lFrame.isParent=false;}function uy(){return se$1.lFrame.contextLView}function Ah(){return Yf}function Ts$1(t){let n=Yf;return Yf=t,n}function bl(){let t=se$1.lFrame,n=t.bindingRootIndex;return n===-1&&(n=t.bindingRootIndex=t.tView.bindingStartIndex),n}function fy(){return se$1.lFrame.bindingIndex}function hy(t){return se$1.lFrame.bindingIndex=t}function Gi$1(){return se$1.lFrame.bindingIndex++}function Dl(t){let n=se$1.lFrame,e=n.bindingIndex;return n.bindingIndex=n.bindingIndex+t,e}function py(){return se$1.lFrame.inI18n}function my(t,n){let e=se$1.lFrame;e.bindingIndex=e.bindingRootIndex=t,wl(n);}function gy(){return se$1.lFrame.currentDirectiveIndex}function wl(t){se$1.lFrame.currentDirectiveIndex=t;}function vy(t){let n=se$1.lFrame.currentDirectiveIndex;return n===-1?null:t[n]}function Cl(){return se$1.lFrame.currentQueryIndex}function Bs(t){se$1.lFrame.currentQueryIndex=t;}function aS(t){let n=t[A];return n.type===2?n.declTNode:n.type===1?t[vt]:null}function Nh(t,n,e){if(e&4){let r=n,o=t;for(;r=r.parent,r===null&&!(e&1);)if(r=aS(o),r===null||(o=o[Sr$1],r.type&10))break;if(r===null)return  false;n=r,t=o;}let i=se$1.lFrame=_y();return i.currentTNode=n,i.lView=t,true}function El(t){let n=_y(),e=t[A];se$1.lFrame=n,n.currentTNode=e.firstChild,n.lView=t,n.tView=e,n.contextLView=t,n.bindingIndex=e.bindingStartIndex,n.inI18n=false;}function _y(){let t=se$1.lFrame,n=t===null?null:t.child;return n===null?yy(t):n}function yy(t){let n={currentTNode:null,isParent:true,lView:null,tView:null,selectedIndex:-1,contextLView:null,elementDepthCount:0,currentNamespace:null,currentDirectiveIndex:-1,bindingRootIndex:-1,bindingIndex:-1,currentQueryIndex:0,parent:t,child:null,inI18n:false};return t!==null&&(t.child=n),n}function by(){let t=se$1.lFrame;return se$1.lFrame=t.parent,t.currentTNode=null,t.lView=null,t}var Oh=by;function xl(){let t=by();t.isParent=true,t.tView=null,t.selectedIndex=-1,t.contextLView=null,t.elementDepthCount=0,t.currentDirectiveIndex=-1,t.currentNamespace=null,t.bindingRootIndex=-1,t.bindingIndex=-1,t.currentQueryIndex=0;}function Dy(t){return (se$1.lFrame.contextLView=oy(t,se$1.lFrame.contextLView))[Ge]}function Pn(){return se$1.lFrame.selectedIndex}function Wi$1(t){se$1.lFrame.selectedIndex=t;}function bo(){let t=se$1.lFrame;return hl(t.tView,t.selectedIndex)}function ln$1(){se$1.lFrame.currentNamespace=_h;}function Do(){cS();}function cS(){se$1.lFrame.currentNamespace=null;}function Fh(){return se$1.lFrame.currentNamespace}var wy=true;function Il(){return wy}function Hs(t){wy=t;}function Zf(t,n=null,e=null,i){let r=Ph(t,n,e);return r.resolveInjectorInitializers(),r}function Ph(t,n=null,e=null,i,r=new Set){let o=[e||mt$1,K_(t)];return new Cr$1(o,n||po(),null,r)}var R=class t{static THROW_IF_NOT_FOUND=br$1;static NULL=new fo;static create(n,e){if(Array.isArray(n))return Zf({name:""},e,n);{let i=n.name??"";return Zf({name:i},n.parent,n.providers)}}static \u0275prov=N({token:t,providedIn:"any",factory:()=>E(Fs)});static __NG_ELEMENT_ID__=-1},S$1=new m$1(""),ot$1=(()=>{class t{static __NG_ELEMENT_ID__=lS;static __NG_ENV_ID__=e=>e}return t})(),el=class extends ot$1{_lView;constructor(n){super(),this._lView=n;}get destroyed(){return Rr$1(this._lView)}onDestroy(n){let e=this._lView;return gl(e,n),()=>sy(e,n)}};function lS(){return new el(j())}var Lh=false,Cy=new m$1(""),dn=(()=>{class t{taskId=0;pendingTasks=new Set;destroyed=false;pendingTask=new tt$1(false);debugTaskTracker=d(Cy,{optional:true});get hasPendingTasks(){return this.destroyed?false:this.pendingTask.value}get hasPendingTasksObservable(){return this.destroyed?new J(e=>{e.next(false),e.complete();}):this.pendingTask}add(){!this.hasPendingTasks&&!this.destroyed&&this.pendingTask.next(true);let e=this.taskId++;return this.pendingTasks.add(e),this.debugTaskTracker?.add(e),e}has(e){return this.pendingTasks.has(e)}remove(e){this.pendingTasks.delete(e),this.debugTaskTracker?.remove(e),this.pendingTasks.size===0&&this.hasPendingTasks&&this.pendingTask.next(false);}ngOnDestroy(){this.pendingTasks.clear(),this.hasPendingTasks&&this.pendingTask.next(false),this.destroyed=true,this.pendingTask.unsubscribe();}static \u0275prov=N({token:t,providedIn:"root",factory:()=>new t})}return t})(),Qf=class extends b{__isAsync;destroyRef=void 0;pendingTasks=void 0;constructor(n=false){super(),this.__isAsync=n,hh()&&(this.destroyRef=d(ot$1,{optional:true})??void 0,this.pendingTasks=d(dn,{optional:true})??void 0);}emit(n){let e=P(null);try{super.next(n);}finally{P(e);}}subscribe(n,e,i){let r=n,o=e||(()=>null),s=i;if(n&&typeof n=="object"){let c=n;r=c.next?.bind(c),o=c.error?.bind(c),s=c.complete?.bind(c);}this.__isAsync&&(o=this.wrapInTimeout(o),r&&(r=this.wrapInTimeout(r)),s&&(s=this.wrapInTimeout(s)));let a=super.subscribe({next:r,error:o,complete:s});return n instanceof de&&n.add(a),a}wrapInTimeout(n){return e=>{let i=this.pendingTasks?.add();setTimeout(()=>{try{n(e);}finally{i!==void 0&&this.pendingTasks?.remove(i);}});}}},U$1=Qf;function tl(...t){}function Vh(t){let n,e;function i(){t=tl;try{e!==void 0&&typeof cancelAnimationFrame=="function"&&cancelAnimationFrame(e),n!==void 0&&clearTimeout(n);}catch(r){}}return n=setTimeout(()=>{t(),i();}),typeof requestAnimationFrame=="function"&&(e=requestAnimationFrame(()=>{t(),i();})),()=>i()}function Ey(t){return queueMicrotask(()=>t()),()=>{t=tl;}}var jh="isAngularZone",ks=jh+"_ID",dS=0,w=class t{hasPendingMacrotasks=false;hasPendingMicrotasks=false;isStable=true;onUnstable=new U$1(false);onMicrotaskEmpty=new U$1(false);onStable=new U$1(false);onError=new U$1(false);constructor(n){let{enableLongStackTrace:e=false,shouldCoalesceEventChangeDetection:i=false,shouldCoalesceRunChangeDetection:r=false,scheduleInRootZone:o=Lh}=n;if(typeof Zone>"u")throw new y(908,false);Zone.assertZonePatched();let s=this;s._nesting=0,s._outer=s._inner=Zone.current,Zone.TaskTrackingZoneSpec&&(s._inner=s._inner.fork(new Zone.TaskTrackingZoneSpec)),e&&Zone.longStackTraceZoneSpec&&(s._inner=s._inner.fork(Zone.longStackTraceZoneSpec)),s.shouldCoalesceEventChangeDetection=!r&&i,s.shouldCoalesceRunChangeDetection=r,s.callbackScheduled=false,s.scheduleInRootZone=o,hS(s);}static isInAngularZone(){return typeof Zone<"u"&&Zone.current.get(jh)===true}static assertInAngularZone(){if(!t.isInAngularZone())throw new y(909,false)}static assertNotInAngularZone(){if(t.isInAngularZone())throw new y(909,false)}run(n,e,i){return this._inner.run(n,e,i)}runTask(n,e,i,r){let o=this._inner,s=o.scheduleEventTask("NgZoneEvent: "+r,n,uS,tl,tl);try{return o.runTask(s,e,i)}finally{o.cancelTask(s);}}runGuarded(n,e,i){return this._inner.runGuarded(n,e,i)}runOutsideAngular(n){return this._outer.run(n)}},uS={};function Bh(t){if(t._nesting==0&&!t.hasPendingMicrotasks&&!t.isStable)try{t._nesting++,t.onMicrotaskEmpty.emit(null);}finally{if(t._nesting--,!t.hasPendingMicrotasks)try{t.runOutsideAngular(()=>t.onStable.emit(null));}finally{t.isStable=true;}}}function fS(t){if(t.isCheckStableRunning||t.callbackScheduled)return;t.callbackScheduled=true;function n(){Vh(()=>{t.callbackScheduled=false,Kf(t),t.isCheckStableRunning=true,Bh(t),t.isCheckStableRunning=false;});}t.scheduleInRootZone?Zone.root.run(()=>{n();}):t._outer.run(()=>{n();}),Kf(t);}function hS(t){let n=()=>{fS(t);},e=dS++;t._inner=t._inner.fork({name:"angular",properties:{[jh]:true,[ks]:e,[ks+e]:true},onInvokeTask:(i,r,o,s,a,c)=>{if(pS(c))return i.invokeTask(o,s,a,c);try{return j_(t),i.invokeTask(o,s,a,c)}finally{(t.shouldCoalesceEventChangeDetection&&s.type==="eventTask"||t.shouldCoalesceRunChangeDetection)&&n(),B_(t);}},onInvoke:(i,r,o,s,a,c,l)=>{try{return j_(t),i.invoke(o,s,a,c,l)}finally{t.shouldCoalesceRunChangeDetection&&!t.callbackScheduled&&!mS(c)&&n(),B_(t);}},onHasTask:(i,r,o,s)=>{i.hasTask(o,s),r===o&&(s.change=="microTask"?(t._hasPendingMicrotasks=s.microTask,Kf(t),Bh(t)):s.change=="macroTask"&&(t.hasPendingMacrotasks=s.macroTask));},onHandleError:(i,r,o,s)=>(i.handleError(o,s),t.runOutsideAngular(()=>t.onError.emit(s)),false)});}function Kf(t){t._hasPendingMicrotasks||(t.shouldCoalesceEventChangeDetection||t.shouldCoalesceRunChangeDetection)&&t.callbackScheduled===true?t.hasPendingMicrotasks=true:t.hasPendingMicrotasks=false;}function j_(t){t._nesting++,t.isStable&&(t.isStable=false,t.onUnstable.emit(null));}function B_(t){t._nesting--,Bh(t);}var Rs=class{hasPendingMicrotasks=false;hasPendingMacrotasks=false;isStable=true;onUnstable=new U$1;onMicrotaskEmpty=new U$1;onStable=new U$1;onError=new U$1;run(n,e,i){return n.apply(e,i)}runGuarded(n,e,i){return n.apply(e,i)}runOutsideAngular(n){return n()}runTask(n,e,i,r){return n.apply(e,i)}};function pS(t){return xy(t,"__ignore_ng_zone__")}function mS(t){return xy(t,"__scheduler_tick__")}function xy(t,n){return !Array.isArray(t)||t.length!==1?false:t[0]?.data?.[n]===true}var xt$1=class xt{_console=console;handleError(n){this._console.error("ERROR",n);}},kt$1=new m$1("",{factory:()=>{let t=d(w),n=d(we),e;return i=>{t.runOutsideAngular(()=>{n.destroyed&&!e?setTimeout(()=>{throw i}):(e??=n.get(xt$1),e.handleError(i));});}}}),Iy={provide:Hi$1,useValue:()=>{d(xt$1,{optional:true});},multi:true};function ie(t,n){let [e,i,r]=If(t,n?.equal),o=e;o[Ue];return o.set=i,o.update=r,o.asReadonly=Sl.bind(o),o}function Sl(){let t=this[Ue];if(t.readonlyFn===void 0){let n=()=>this();n[Ue]=t,t.readonlyFn=n;}return t.readonlyFn}var li$1=new m$1("",{factory:()=>gS}),gS="ng";var Ml=new m$1(""),Nr$1=new m$1("",{providedIn:"platform",factory:()=>"unknown"}),Us=new m$1(""),Or$1=new m$1("",{factory:()=>d(S$1).body?.querySelector("[ngCspNonce]")?.getAttribute("ngCspNonce")||null});var wo=(()=>{class t{view;node;constructor(e,i){this.view=e,this.node=i;}static __NG_ELEMENT_ID__=vS}return t})();function vS(){return new wo(j(),We())}var rn$1=class rn{},Co=new m$1("",{factory:()=>true});var Tl=new m$1(""),kl=(()=>{class t{static \u0275prov=N({token:t,providedIn:"root",factory:()=>new Xf})}return t})(),Xf=class{dirtyEffectCount=0;queues=new Map;add(n){this.enqueue(n),this.schedule(n);}schedule(n){n.dirty&&this.dirtyEffectCount++;}remove(n){let e=n.zone,i=this.queues.get(e);i.has(n)&&(i.delete(n),n.dirty&&this.dirtyEffectCount--);}enqueue(n){let e=n.zone;this.queues.has(e)||this.queues.set(e,new Set);let i=this.queues.get(e);i.has(n)||i.add(n);}flush(){for(;this.dirtyEffectCount>0;){let n=false;for(let[e,i]of this.queues)e===null?n||=this.flushQueue(i):n||=e.run(()=>this.flushQueue(i));n||(this.dirtyEffectCount=0);}}flushQueue(n){let e=false;for(let i of n)i.dirty&&(this.dirtyEffectCount--,e=true,i.run());return e}},nl=class{[Ue];constructor(n){this[Ue]=n;}destroy(){this[Ue].destroy();}};function un$1(t,n){let e=n?.injector??d(R),i=n?.manualCleanup!==true?e.get(ot$1):null,r,o=e.get(wo,null,{optional:true}),s=e.get(rn$1);return o!==null?(r=bS(o.view,s,t),i instanceof el&&i._lView===o.view&&(i=null)):r=DS(t,e.get(kl),s),r.injector=e,i!==null&&(r.onDestroyFns=[i.onDestroy(()=>r.destroy())]),new nl(r)}var Sy=B(g({},Sf),{cleanupFns:void 0,zone:null,onDestroyFns:null,run(){let t=Ts$1(false);try{Mf(this);}finally{Ts$1(t);}},cleanup(){if(!this.cleanupFns?.length)return;let t=P(null);try{for(;this.cleanupFns.length;)this.cleanupFns.pop()();}finally{this.cleanupFns=[],P(t);}}}),_S=B(g({},Sy),{consumerMarkedDirty(){this.scheduler.schedule(this),this.notifier.notify(12);},destroy(){if(Ai$1(this),this.onDestroyFns!==null)for(let t of this.onDestroyFns)t();this.cleanup(),this.scheduler.remove(this);}}),yS=B(g({},Sy),{consumerMarkedDirty(){this.view[Q]|=8192,Ar$1(this.view),this.notifier.notify(13);},destroy(){if(Ai$1(this),this.onDestroyFns!==null)for(let t of this.onDestroyFns)t();this.cleanup(),this.view[ji$1]?.delete(this);}});function bS(t,n,e){let i=Object.create(yS);return i.view=t,i.zone=typeof Zone<"u"?Zone.current:null,i.notifier=n,i.fn=My(i,e),t[ji$1]??=new Set,t[ji$1].add(i),i.consumerMarkedDirty(i),i}function DS(t,n,e){let i=Object.create(_S);return i.fn=My(i,t),i.scheduler=n,i.notifier=e,i.zone=typeof Zone<"u"?Zone.current:null,i.scheduler.add(i),i.notifier.notify(12),i}function My(t,n){return ()=>{n(e=>(t.cleanupFns??=[]).push(e));}}function Ln(t){return typeof t=="function"&&t[Ue]!==void 0}function Rl(t){return Ln(t)&&typeof t.set=="function"}var Eo=(()=>{class t{internalPendingTasks=d(dn);scheduler=d(rn$1);errorHandler=d(kt$1);add(){let e=this.internalPendingTasks.add();return ()=>{this.internalPendingTasks.has(e)&&(this.scheduler.notify(11),this.internalPendingTasks.remove(e));}}run(e){let i=this.add();e().catch(this.errorHandler).finally(i);}static \u0275prov=N({token:t,providedIn:"root",factory:()=>new t})}return t})();function ea(t){return {toString:t}.toString()}function gb(t,n,e,i){n!==null?n.applyValueToInputSignal(n,i):t[e]=i;}var Hl=class{previousValue;currentValue;firstChange;constructor(n,e,i){this.previousValue=n,this.currentValue=e,this.firstChange=i;}isFirstChange(){return this.firstChange}},ke$1=(()=>{let t=()=>vb;return t.ngInherit=true,t})();function vb(t){return t.type.prototype.ngOnChanges&&(t.setInput=RS),kS}function kS(){let t=yb(this),n=t?.current;if(n){let e=t.previous;if(e===Bi$1)t.previous=n;else for(let i in n)e[i]=n[i];t.current=null,this.ngOnChanges(n);}}function RS(t,n,e,i,r){let o=this.declaredInputs[i],s=yb(t)||AS(t,{previous:Bi$1,current:null}),a=s.current||(s.current={}),c=s.previous,l=c[o];a[o]=new Hl(l&&l.currentValue,e,c===Bi$1),gb(t,n,r,e);}var _b="__ngSimpleChanges__";function yb(t){return t[_b]||null}function AS(t,n){return t[_b]=n}var Ty=[];var Me$1=function(t,n=null,e){for(let i=0;i<Ty.length;i++){let r=Ty[i];r(t,n,e);}},ve=(function(t){return t[t.TemplateCreateStart=0]="TemplateCreateStart",t[t.TemplateCreateEnd=1]="TemplateCreateEnd",t[t.TemplateUpdateStart=2]="TemplateUpdateStart",t[t.TemplateUpdateEnd=3]="TemplateUpdateEnd",t[t.LifecycleHookStart=4]="LifecycleHookStart",t[t.LifecycleHookEnd=5]="LifecycleHookEnd",t[t.OutputStart=6]="OutputStart",t[t.OutputEnd=7]="OutputEnd",t[t.BootstrapApplicationStart=8]="BootstrapApplicationStart",t[t.BootstrapApplicationEnd=9]="BootstrapApplicationEnd",t[t.BootstrapComponentStart=10]="BootstrapComponentStart",t[t.BootstrapComponentEnd=11]="BootstrapComponentEnd",t[t.ChangeDetectionStart=12]="ChangeDetectionStart",t[t.ChangeDetectionEnd=13]="ChangeDetectionEnd",t[t.ChangeDetectionSyncStart=14]="ChangeDetectionSyncStart",t[t.ChangeDetectionSyncEnd=15]="ChangeDetectionSyncEnd",t[t.AfterRenderHooksStart=16]="AfterRenderHooksStart",t[t.AfterRenderHooksEnd=17]="AfterRenderHooksEnd",t[t.ComponentStart=18]="ComponentStart",t[t.ComponentEnd=19]="ComponentEnd",t[t.DeferBlockStateStart=20]="DeferBlockStateStart",t[t.DeferBlockStateEnd=21]="DeferBlockStateEnd",t[t.DynamicComponentStart=22]="DynamicComponentStart",t[t.DynamicComponentEnd=23]="DynamicComponentEnd",t[t.HostBindingsUpdateStart=24]="HostBindingsUpdateStart",t[t.HostBindingsUpdateEnd=25]="HostBindingsUpdateEnd",t})(ve||{});function NS(t,n,e){let{ngOnChanges:i,ngOnInit:r,ngDoCheck:o}=n.type.prototype;if(i){let s=vb(n);(e.preOrderHooks??=[]).push(t,s),(e.preOrderCheckHooks??=[]).push(t,s);}r&&(e.preOrderHooks??=[]).push(0-t,r),o&&((e.preOrderHooks??=[]).push(t,o),(e.preOrderCheckHooks??=[]).push(t,o));}function bb(t,n){for(let e=n.directiveStart,i=n.directiveEnd;e<i;e++){let o=t.data[e].type.prototype,{ngAfterContentInit:s,ngAfterContentChecked:a,ngAfterViewInit:c,ngAfterViewChecked:l,ngOnDestroy:u}=o;s&&(t.contentHooks??=[]).push(-e,s),a&&((t.contentHooks??=[]).push(e,a),(t.contentCheckHooks??=[]).push(e,a)),c&&(t.viewHooks??=[]).push(-e,c),l&&((t.viewHooks??=[]).push(e,l),(t.viewCheckHooks??=[]).push(e,l)),u!=null&&(t.destroyHooks??=[]).push(e,u);}}function Ll(t,n,e){Db(t,n,3,e);}function Vl(t,n,e,i){(t[Q]&3)===e&&Db(t,n,e,i);}function Hh(t,n){let e=t[Q];(e&3)===n&&(e&=16383,e+=1,t[Q]=e);}function Db(t,n,e,i){let r=i!==void 0?t[Mr$1]&65535:0,o=i??-1,s=n.length-1,a=0;for(let c=r;c<s;c++)if(typeof n[c+1]=="number"){if(a=n[c],i!=null&&a>=i)break}else n[c]<0&&(t[Mr$1]+=65536),(a<o||o==-1)&&(OS(t,e,n,c),t[Mr$1]=(t[Mr$1]&4294901760)+c+2),c++;}function ky(t,n){Me$1(ve.LifecycleHookStart,t,n);let e=P(null);try{n.call(t);}finally{P(e),Me$1(ve.LifecycleHookEnd,t,n);}}function OS(t,n,e,i){let r=e[i]<0,o=e[i+1],s=r?-e[i]:e[i],a=t[s];r?t[Q]>>14<t[Mr$1]>>16&&(t[Q]&3)===n&&(t[Q]+=16384,ky(a,o)):ky(a,o);}var Io=-1,Pr$1=class Pr{factory;name;injectImpl;resolving=false;canSeeViewProviders;multi;componentProviders;index;providerFactory;constructor(n,e,i,r){this.factory=n,this.name=r,this.canSeeViewProviders=e,this.injectImpl=i;}};function FS(t){return (t.flags&8)!==0}function PS(t){return (t.flags&16)!==0}function LS(t,n,e){let i=0;for(;i<e.length;){let r=e[i];if(typeof r=="number"){if(r!==0)break;i++;let o=e[i++],s=e[i++],a=e[i++];t.setAttribute(n,s,a,o);}else {let o=r,s=e[++i];VS(o)?t.setProperty(n,o,s):t.setAttribute(n,o,s),i++;}}return i}function wb(t){return t===3||t===4||t===6}function VS(t){return t.charCodeAt(0)===64}function So(t,n){if(!(n===null||n.length===0))if(t===null||t.length===0)t=n.slice();else {let e=-1;for(let i=0;i<n.length;i++){let r=n[i];typeof r=="number"?e=r:e===0||(e===-1||e===2?Ry(t,e,r,null,n[++i]):Ry(t,e,r,null,null));}}return t}function Ry(t,n,e,i,r){let o=0,s=t.length;if(n===-1)s=-1;else for(;o<t.length;){let a=t[o++];if(typeof a=="number"){if(a===n){s=-1;break}else if(a>n){s=o-1;break}}}for(;o<t.length;){let a=t[o];if(typeof a=="number")break;if(a===e){r!==null&&(t[o+1]=r);return}o++,r!==null&&o++;}s!==-1&&(t.splice(s,0,n),o=s+1),t.splice(o++,0,e),r!==null&&t.splice(o++,0,r);}function Cb(t){return t!==Io}function Ul(t){return t&32767}function jS(t){return t>>16}function zl(t,n){let e=jS(t),i=n;for(;e>0;)i=i[Sr$1],e--;return i}var Kh=true;function $l(t){let n=Kh;return Kh=t,n}var BS=256,Eb=BS-1,xb=5,HS=0,Vn={};function US(t,n,e){let i;typeof e=="string"?i=e.charCodeAt(0)||0:e.hasOwnProperty(Er$1)&&(i=e[Er$1]),i==null&&(i=e[Er$1]=HS++);let r=i&Eb,o=1<<r;n.data[t+(r>>xb)]|=o;}function Gl(t,n){let e=Ib(t,n);if(e!==-1)return e;let i=n[A];i.firstCreatePass&&(t.injectorIndex=n.length,Uh(i.data,t),Uh(n,null),Uh(i.blueprint,null));let r=Np(t,n),o=t.injectorIndex;if(Cb(r)){let s=Ul(r),a=zl(r,n),c=a[A].data;for(let l=0;l<8;l++)n[o+l]=a[s+l]|c[s+l];}return n[o+8]=r,o}function Uh(t,n){t.push(0,0,0,0,0,0,0,0,n);}function Ib(t,n){return t.injectorIndex===-1||t.parent&&t.parent.injectorIndex===t.injectorIndex||n[t.injectorIndex+8]===null?-1:t.injectorIndex}function Np(t,n){if(t.parent&&t.parent.injectorIndex!==-1)return t.parent.injectorIndex;let e=0,i=null,r=n;for(;r!==null;){if(i=Rb(r),i===null)return Io;if(e++,r=r[Sr$1],i.injectorIndex!==-1)return i.injectorIndex|e<<16}return Io}function Xh(t,n,e){US(t,n,e);}function zS(t,n){if(n==="class")return t.classes;if(n==="style")return t.styles;let e=t.attrs;if(e){let i=e.length,r=0;for(;r<i;){let o=e[r];if(wb(o))break;if(o===0)r=r+2;else if(typeof o=="number")for(r++;r<i&&typeof e[r]=="string";)r++;else {if(o===n)return e[r+1];r=r+2;}}}return null}function Sb(t,n,e){if(e&8||t!==void 0)return t;cl();}function Mb(t,n,e,i){if(e&8&&i===void 0&&(i=null),(e&3)===0){let r=t[An],o=Et(void 0);try{return r?r.get(n,i,e&8):ah(n,i,e&8)}finally{Et(o);}}return Sb(i,n,e)}function Tb(t,n,e,i=0,r){if(t!==null){if(n[Q]&2048&&!(i&2)){let s=qS(t,n,e,i,Vn);if(s!==Vn)return s}let o=kb(t,n,e,i,Vn);if(o!==Vn)return o}return Mb(n,e,i,r)}function kb(t,n,e,i,r){let o=GS(e);if(typeof o=="function"){if(!Nh(n,t,i))return i&1?Sb(r,e,i):Mb(n,e,i,r);try{let s;if(s=o(i),s==null&&!(i&8))cl(e);else return s}finally{Oh();}}else if(typeof o=="number"){let s=null,a=Ib(t,n),c=Io,l=i&1?n[It$1][vt]:null;for((a===-1||i&4)&&(c=a===-1?Np(t,n):n[a+8],c===Io||!Ny(i,false)?a=-1:(s=n[A],a=Ul(c),n=zl(c,n)));a!==-1;){let u=n[A];if(Ay(o,a,u.data)){let f=$S(a,n,e,s,i,l);if(f!==Vn)return f}c=n[a+8],c!==Io&&Ny(i,n[A].data[a+8]===l)&&Ay(o,a,n)?(s=u,a=Ul(c),n=zl(c,n)):a=-1;}}return r}function $S(t,n,e,i,r,o){let s=n[A],a=s.data[t+8],c=i==null?ci$1(a)&&Kh:i!=s&&(a.type&3)!==0,l=r&1&&o===a,u=jl(a,s,e,c,l);return u!==null?Ws(n,s,u,a,r):Vn}function jl(t,n,e,i,r){let o=t.providerIndexes,s=n.data,a=o&1048575,c=t.directiveStart,l=t.directiveEnd,u=o>>20,f=i?a:a+u,h=r?a+u:l;for(let p=f;p<h;p++){let v=s[p];if(p<c&&e===v||p>=c&&v.type===e)return p}if(r){let p=s[c];if(p&&cn(p)&&p.type===e)return c}return null}function Ws(t,n,e,i,r){let o=t[e],s=n.data;if(o instanceof Pr$1){let a=o;if(a.resolving)throw sh();let c=$l(a.canSeeViewProviders);a.resolving=true;s[e].type||s[e];let f=a.injectImpl?Et(a.injectImpl):null;Nh(t,i,0);try{o=t[e]=a.factory(void 0,r,s,t,i),n.firstCreatePass&&e>=i.directiveStart&&NS(e,s[e],n);}finally{f!==null&&Et(f),$l(c),a.resolving=false,Oh();}}return o}function GS(t){if(typeof t=="string")return t.charCodeAt(0)||0;let n=t.hasOwnProperty(Er$1)?t[Er$1]:void 0;return typeof n=="number"?n>=0?n&Eb:WS:n}function Ay(t,n,e){let i=1<<t;return !!(e[n+(t>>xb)]&i)}function Ny(t,n){return !(t&2)&&!(t&1&&n)}var qi$1=class qi{_tNode;_lView;constructor(n,e){this._tNode=n,this._lView=e;}get(n,e,i){return Tb(this._tNode,this._lView,n,Dr$1(i),e)}};function WS(){return new qi$1(We(),j())}function Re$1(t){return ea(()=>{let n=t.prototype.constructor,e=n[Ms$1]||Jh(n),i=Object.prototype,r=Object.getPrototypeOf(t.prototype).constructor;for(;r&&r!==i;){let o=r[Ms$1]||Jh(r);if(o&&o!==e)return o;r=Object.getPrototypeOf(r);}return o=>new o})}function Jh(t){return Jf(t)?()=>{let n=Jh(nt$1(t));return n&&n()}:Vi$1(t)}function qS(t,n,e,i,r){let o=t,s=n;for(;o!==null&&s!==null&&s[Q]&2048&&!_o(s);){let a=kb(o,s,e,i|2,Vn);if(a!==Vn)return a;let c=o.parent;if(!c){let l=s[mh];if(l){let u=l.get(e,Vn,i&-5);if(u!==Vn)return u}c=Rb(s),s=s[Sr$1];}o=c;}return r}function Rb(t){let n=t[A],e=n.type;return e===2?n.declTNode:e===1?t[vt]:null}function ta(t){return zS(We(),t)}function D(t){return {token:t.token,providedIn:t.autoProvided===false?null:"root",factory:t.factory,value:void 0}}function YS(){return Ro(We(),j())}function Ro(t,n){return new T(Qt$1(t,n))}var T=(()=>{class t{nativeElement;constructor(e){this.nativeElement=e;}static __NG_ELEMENT_ID__=YS}return t})();function Nb(t){return t instanceof T?t.nativeElement:t}function ZS(){return this._results[Symbol.iterator]()}var pn=class{_emitDistinctChangesOnly;dirty=true;_onDirty=void 0;_results=[];_changesDetected=false;_changes=void 0;length=0;first=void 0;last=void 0;get changes(){return this._changes??=new b}constructor(n=false){this._emitDistinctChangesOnly=n;}get(n){return this._results[n]}map(n){return this._results.map(n)}filter(n){return this._results.filter(n)}find(n){return this._results.find(n)}reduce(n,e){return this._results.reduce(n,e)}forEach(n){this._results.forEach(n);}some(n){return this._results.some(n)}toArray(){return this._results.slice()}toString(){return this._results.toString()}reset(n,e){this.dirty=false;let i=Y_(n);(this._changesDetected=!q_(this._results,i,e))&&(this._results=i,this.length=i.length,this.last=i[this.length-1],this.first=i[0]);}notifyOnChanges(){this._changes!==void 0&&(this._changesDetected||!this._emitDistinctChangesOnly)&&this._changes.next(this);}onDirty(n){this._onDirty=n;}setDirty(){this.dirty=true,this._onDirty?.();}destroy(){this._changes!==void 0&&(this._changes.complete(),this._changes.unsubscribe());}[Symbol.iterator]=ZS};function Ob(t){return (t.flags&128)===128}var Op=(function(t){return t[t.OnPush=0]="OnPush",t[t.Eager=1]="Eager",t[t.Default=1]="Default",t})(Op||{}),Fb=new Map,QS=0;function KS(){return QS++}function XS(t){Fb.set(t[On],t);}function ep(t){Fb.delete(t[On]);}var Oy="__ngContext__";function Mo(t,n){ai$1(n)?(t[Oy]=n[On],XS(n)):t[Oy]=n;}function Pb(t){return Vb(t[go])}function Lb(t){return Vb(t[qt$1])}function Vb(t){for(;t!==null&&!Yt$1(t);)t=t[qt$1];return t}var tp;function Fp(t){tp=t;}function Pp(){if(tp!==void 0)return tp;if(typeof document<"u")return document;throw new y(210,false)}var jb="r";var Bb="di";var Lp=new m$1(""),Hb=false,Ub=new m$1("",{factory:()=>Hb});var rd=new m$1("");var Fy=new WeakMap;function JS(t,n){if(t==null||typeof t!="object")return;let e=Fy.get(t);e||(e=new WeakSet,Fy.set(t,e)),e.add(n);}function od(t){return (t.flags&32)===32}var nM=()=>null;function zb(t,n,e=false){return nM()}function $b(t,n){let e=t.contentQueries;if(e!==null){let i=P(null);try{for(let r=0;r<e.length;r+=2){let o=e[r],s=e[r+1];if(s!==-1){let a=t.data[s];Bs(o),a.contentQueries(2,n[s],s);}}}finally{P(i);}}}function np(t,n,e){Bs(0);let i=P(null);try{n(t,e);}finally{P(i);}}function Vp(t,n,e){if(vh(n)){let i=P(null);try{let r=n.directiveStart,o=n.directiveEnd;for(let s=r;s<o;s++){let a=t.data[s];if(a.contentQueries){let c=e[s];a.contentQueries(1,c,s);}}}finally{P(i);}}}var mn=(function(t){return t[t.Emulated=0]="Emulated",t[t.None=2]="None",t[t.ShadowDom=3]="ShadowDom",t[t.ExperimentalIsolatedShadowDom=4]="ExperimentalIsolatedShadowDom",t})(mn||{});var Al;function iM(){if(Al===void 0&&(Al=null,gt$1.trustedTypes))try{Al=gt$1.trustedTypes.createPolicy("angular",{createHTML:t=>t,createScript:t=>t,createScriptURL:t=>t});}catch(t){}return Al}function sd(t){return iM()?.createHTML(t)||t}var Nl;function Gb(){if(Nl===void 0&&(Nl=null,gt$1.trustedTypes))try{Nl=gt$1.trustedTypes.createPolicy("angular#unsafe-bypass",{createHTML:t=>t,createScript:t=>t,createScriptURL:t=>t});}catch(t){}return Nl}function Py(t){return Gb()?.createHTML(t)||t}function Ly(t){return Gb()?.createScriptURL(t)||t}var di$1=class di{changingThisBreaksApplicationSecurity;constructor(n){this.changingThisBreaksApplicationSecurity=n;}toString(){return `SafeValue must use [property]=binding: ${this.changingThisBreaksApplicationSecurity} (see ${il})`}},ip=class extends di$1{getTypeName(){return "HTML"}},rp=class extends di$1{getTypeName(){return "Style"}},op=class extends di$1{getTypeName(){return "Script"}},sp=class extends di$1{getTypeName(){return "URL"}},ap=class extends di$1{getTypeName(){return "ResourceURL"}};function Bt$1(t){return t instanceof di$1?t.changingThisBreaksApplicationSecurity:t}function Hn(t,n){let e=Wb(t);if(e!=null&&e!==n){if(e==="ResourceURL"&&n==="URL")return  true;throw new Error(`Required a safe ${n}, got a ${e} (see ${il})`)}return e===n}function Wb(t){return t instanceof di$1&&t.getTypeName()||null}function jp(t){return new ip(t)}function Bp(t){return new rp(t)}function Hp(t){return new op(t)}function Up(t){return new sp(t)}function zp(t){return new ap(t)}function rM(t){let n=new lp(t);return oM()?new cp(n):n}var cp=class{inertDocumentHelper;constructor(n){this.inertDocumentHelper=n;}getInertBodyElement(n){n="<body><remove></remove>"+n;try{let e=new window.DOMParser().parseFromString(sd(n),"text/html").body;return e===null?this.inertDocumentHelper.getInertBodyElement(n):(e.firstChild?.remove(),e)}catch(e){return null}}},lp=class{defaultDoc;inertDocument;constructor(n){this.defaultDoc=n,this.inertDocument=this.defaultDoc.implementation.createHTMLDocument("sanitization-inert");}getInertBodyElement(n){let e=this.inertDocument.createElement("template");return e.innerHTML=sd(n),e}};function oM(){try{return !!new window.DOMParser().parseFromString(sd(""),"text/html")}catch(t){return  false}}var sM=/^(?!javascript:)(?:[a-z0-9+.-]+:|[^&:\/?#]*(?:[\/?#]|$))/i;function na(t){return t=String(t),t.match(sM)?t:"unsafe:"+t}function ui$1(t){let n={};for(let e of t.split(","))n[e]=true;return n}function ia(...t){let n={};for(let e of t)for(let i in e)e.hasOwnProperty(i)&&(n[i]=true);return n}var qb=ui$1("area,br,col,hr,img,wbr"),Yb=ui$1("colgroup,dd,dt,li,p,tbody,td,tfoot,th,thead,tr"),Zb=ui$1("rp,rt"),aM=ia(Zb,Yb),cM=ia(Yb,ui$1("address,article,aside,blockquote,caption,center,del,details,dialog,dir,div,dl,figure,figcaption,footer,h1,h2,h3,h4,h5,h6,header,hgroup,hr,ins,main,map,menu,nav,ol,pre,section,summary,table,ul")),lM=ia(Zb,ui$1("a,abbr,acronym,audio,b,bdi,bdo,big,br,cite,code,del,dfn,em,font,i,img,ins,kbd,label,map,mark,picture,q,ruby,rp,rt,s,samp,small,source,span,strike,strong,sub,sup,time,track,tt,u,var,video")),Vy=ia(qb,cM,lM,aM),Qb=ui$1("background,cite,href,itemtype,longdesc,poster,src,xlink:href"),dM=ui$1("abbr,accesskey,align,alt,autoplay,axis,bgcolor,border,cellpadding,cellspacing,class,clear,color,cols,colspan,compact,controls,coords,datetime,default,dir,download,face,headers,height,hidden,hreflang,hspace,ismap,itemscope,itemprop,kind,label,lang,language,loop,media,muted,nohref,nowrap,open,preload,rel,rev,role,rows,rowspan,rules,scope,scrolling,shape,size,sizes,span,srclang,srcset,start,summary,tabindex,target,title,translate,type,usemap,valign,value,vspace,width"),uM=ui$1("aria-activedescendant,aria-atomic,aria-autocomplete,aria-busy,aria-checked,aria-colcount,aria-colindex,aria-colspan,aria-controls,aria-current,aria-describedby,aria-details,aria-disabled,aria-dropeffect,aria-errormessage,aria-expanded,aria-flowto,aria-grabbed,aria-haspopup,aria-hidden,aria-invalid,aria-keyshortcuts,aria-label,aria-labelledby,aria-level,aria-live,aria-modal,aria-multiline,aria-multiselectable,aria-orientation,aria-owns,aria-placeholder,aria-posinset,aria-pressed,aria-readonly,aria-relevant,aria-required,aria-roledescription,aria-rowcount,aria-rowindex,aria-rowspan,aria-selected,aria-setsize,aria-sort,aria-valuemax,aria-valuemin,aria-valuenow,aria-valuetext"),fM=ia(Qb,dM,uM),hM=ui$1("script,style,template"),dp=class{sanitizedSomething=false;buf=[];sanitizeChildren(n){let e=n.firstChild,i=true,r=[];for(;e;){if(e.nodeType===Node.ELEMENT_NODE?i=this.startElement(e):e.nodeType===Node.TEXT_NODE?this.chars(e.nodeValue):this.sanitizedSomething=true,i&&e.firstChild){r.push(e),e=gM(e);continue}for(;e;){e.nodeType===Node.ELEMENT_NODE&&this.endElement(e);let o=mM(e);if(o){e=o;break}e=r.pop();}}return this.buf.join("")}startElement(n){let e=jy(n).toLowerCase();if(!Vy.hasOwnProperty(e))return this.sanitizedSomething=true,!hM.hasOwnProperty(e);this.buf.push("<"),this.buf.push(e);let i=n.attributes;for(let r=0;r<i.length;r++){let o=i.item(r),s=o.name,a=s.toLowerCase();if(!fM.hasOwnProperty(a)){this.sanitizedSomething=true;continue}let c=o.value;Qb[a]&&(c=na(c)),this.buf.push(" ",s,'="',By(c),'"');}return this.buf.push(">"),true}endElement(n){let e=jy(n).toLowerCase();Vy.hasOwnProperty(e)&&!qb.hasOwnProperty(e)&&(this.buf.push("</"),this.buf.push(e),this.buf.push(">"));}chars(n){this.buf.push(By(n));}};function pM(t,n){return (t.compareDocumentPosition(n)&Node.DOCUMENT_POSITION_CONTAINED_BY)!==Node.DOCUMENT_POSITION_CONTAINED_BY}function mM(t){let n=t.nextSibling;if(n&&t!==n.previousSibling)throw Kb(n);return n}function gM(t){let n=t.firstChild;if(n&&pM(t,n))throw Kb(n);return n}function jy(t){let n=t.nodeName;return typeof n=="string"?n:"FORM"}function Kb(t){return new Error(`Failed to sanitize html because the element is clobbered: ${t.outerHTML}`)}var vM=/[\uD800-\uDBFF][\uDC00-\uDFFF]/g,_M=/([^\#-~ |!])/g;function By(t){return t.replace(/&/g,"&amp;").replace(vM,function(n){let e=n.charCodeAt(0),i=n.charCodeAt(1);return "&#"+((e-55296)*1024+(i-56320)+65536)+";"}).replace(_M,function(n){return "&#"+n.charCodeAt(0)+";"}).replace(/</g,"&lt;").replace(/>/g,"&gt;")}var Ol;function ad(t,n){let e=null;try{Ol=Ol||rM(t);let i=n?String(n):"";e=Ol.getInertBodyElement(i);let r=5,o=i;do{if(r===0)throw new Error("Failed to sanitize html because the input is unstable");r--,i=o,o=e.innerHTML,e=Ol.getInertBodyElement(i);}while(i!==o);let a=new dp().sanitizeChildren(Hy(e)||e);return sd(a)}finally{if(e){let i=Hy(e)||e;for(;i.firstChild;)i.firstChild.remove();}}}function Hy(t){return "content"in t&&yM(t)?t.content:null}function yM(t){return t.nodeType===Node.ELEMENT_NODE&&t.nodeName==="TEMPLATE"}var bM=/^>|^->|<!--|-->|--!>|<!-$/g,DM=/(<|>)/g,wM="\u200B$1\u200B";function CM(t){return t.replace(bM,n=>n.replace(DM,wM))}function EM(t,n){return t.createText(n)}function xM(t,n,e){t.setValue(n,e);}function IM(t,n){return t.createComment(CM(n))}function Xb(t,n,e){return t.createElement(n,e)}function Wl(t,n,e,i,r){t.insertBefore(n,e,i,r);}function Jb(t,n,e){t.appendChild(n,e);}function Uy(t,n,e,i,r){i!==null?Wl(t,n,e,i,r):Jb(t,n,e);}function eD(t,n,e,i){t.removeChild(null,n,e,i);}function SM(t,n,e){t.setAttribute(n,"style",e);}function MM(t,n,e){e===""?t.removeAttribute(n,"class"):t.setAttribute(n,"class",e);}function tD(t,n,e){let{mergedAttrs:i,classes:r,styles:o}=e;i!==null&&LS(t,n,i),r!==null&&MM(t,n,r),o!==null&&SM(t,n,o);}var et$1=(function(t){return t[t.NONE=0]="NONE",t[t.HTML=1]="HTML",t[t.STYLE=2]="STYLE",t[t.SCRIPT=3]="SCRIPT",t[t.URL=4]="URL",t[t.RESOURCE_URL=5]="RESOURCE_URL",t[t.ATTRIBUTE_NO_BINDING=6]="ATTRIBUTE_NO_BINDING",t})(et$1||{});function TM(t){let n=Gp();return n?Py(n.sanitize(et$1.HTML,t)||""):Hn(t,"HTML")?Py(Bt$1(t)):ad(Pp(),xr$1(t))}function nD(t){let n=Gp();return n?n.sanitize(et$1.URL,t)||"":Hn(t,"URL")?Bt$1(t):na(xr$1(t))}function iD(t){let n=Gp();if(n)return Ly(n.sanitize(et$1.RESOURCE_URL,t)||"");if(Hn(t,"ResourceURL"))return Ly(Bt$1(t));throw new y(904,false)}var kM={embed:{src:true},frame:{src:true},iframe:{src:true},media:{src:true},base:{href:true},link:{href:true},object:{data:true,codebase:true}};function RM(t,n){return kM[t.toLowerCase()]?.[n.toLowerCase()]===true?iD:nD}function $p(t,n,e){return RM(n,e)(t)}function Gp(){let t=j();return t&&t[an$1].sanitizer}function AM(t){return t instanceof Function?t():t}function NM(t,n,e){let i=t.length;for(;;){let r=t.indexOf(n,e);if(r===-1)return r;if(r===0||t.charCodeAt(r-1)<=32){let o=n.length;if(r+o===i||t.charCodeAt(r+o)<=32)return r}e=r+1;}}var rD="ng-template";function OM(t,n,e,i){let r=0;if(i){for(;r<n.length&&typeof n[r]=="string";r+=2)if(n[r]==="class"&&NM(n[r+1].toLowerCase(),e,0)!==-1)return  true}else if(Wp(t))return  false;if(r=n.indexOf(1,r),r>-1){let o;for(;++r<n.length&&typeof(o=n[r])=="string";)if(o.toLowerCase()===e)return  true}return  false}function Wp(t){return t.type===4&&t.value!==rD}function FM(t,n,e){let i=t.type===4&&!e?rD:t.value;return n===i}function PM(t,n,e){let i=4,r=t.attrs,o=r!==null?jM(r):0,s=false;for(let a=0;a<n.length;a++){let c=n[a];if(typeof c=="number"){if(!s&&!fn(i)&&!fn(c))return  false;if(s&&fn(c))continue;s=false,i=c|i&1;continue}if(!s)if(i&4){if(i=2|i&1,c!==""&&!FM(t,c,e)||c===""&&n.length===1){if(fn(i))return  false;s=true;}}else if(i&8){if(r===null||!OM(t,r,c,e)){if(fn(i))return  false;s=true;}}else {let l=n[++a],u=LM(c,r,Wp(t),e);if(u===-1){if(fn(i))return  false;s=true;continue}if(l!==""){let f;if(u>o?f="":f=r[u+1].toLowerCase(),i&2&&l!==f){if(fn(i))return  false;s=true;}}}}return fn(i)||s}function fn(t){return (t&1)===0}function LM(t,n,e,i){if(n===null)return  -1;let r=0;if(i||!e){let o=false;for(;r<n.length;){let s=n[r];if(s===t)return r;if(s===3||s===6)o=true;else if(s===1||s===2){let a=n[++r];for(;typeof a=="string";)a=n[++r];continue}else {if(s===4)break;if(s===0){r+=4;continue}}r+=o?1:2;}return  -1}else return BM(n,t)}function oD(t,n,e=false){for(let i=0;i<n.length;i++)if(PM(t,n[i],e))return  true;return  false}function VM(t){let n=t.attrs;if(n!=null){let e=n.indexOf(5);if((e&1)===0)return n[e+1]}return null}function jM(t){for(let n=0;n<t.length;n++){let e=t[n];if(wb(e))return n}return t.length}function BM(t,n){let e=t.indexOf(4);if(e>-1)for(e++;e<t.length;){let i=t[e];if(typeof i=="number")return  -1;if(i===n)return e;e++;}return  -1}function HM(t,n){e:for(let e=0;e<n.length;e++){let i=n[e];if(t.length===i.length){for(let r=0;r<t.length;r++)if(t[r]!==i[r])continue e;return  true}}return  false}function zy(t,n){return t?":not("+n.trim()+")":n}function UM(t){let n=t[0],e=1,i=2,r="",o=false;for(;e<t.length;){let s=t[e];if(typeof s=="string")if(i&2){let a=t[++e];r+="["+s+(a.length>0?'="'+a+'"':"")+"]";}else i&8?r+="."+s:i&4&&(r+=" "+s);else r!==""&&!fn(s)&&(n+=zy(o,r),r=""),i=s,o=o||!fn(i);e++;}return r!==""&&(n+=zy(o,r)),n}function zM(t){return t.map(UM).join(",")}function $M(t){let n=[],e=[],i=1,r=2;for(;i<t.length;){let o=t[i];if(typeof o=="string")r===2?o!==""&&n.push(o,t[++i]):r===8&&e.push(o);else {if(!fn(r))break;r=o;}i++;}return e.length&&n.push(1,...e),n}var Rt$1={};function qp(t,n,e,i,r,o,s,a,c,l,u){let f=Oe+i,h=f+r,p=GM(f,h),v=typeof l=="function"?l():l;return p[A]={type:t,blueprint:p,template:e,queries:null,viewQuery:a,declTNode:n,data:p.slice().fill(null,f),bindingStartIndex:f,expandoStartIndex:h,hostBindingOpCodes:null,firstCreatePass:true,firstUpdatePass:true,staticViewQueries:false,staticContentQueries:false,preOrderHooks:null,preOrderCheckHooks:null,contentHooks:null,contentCheckHooks:null,viewHooks:null,viewCheckHooks:null,destroyHooks:null,cleanup:null,contentQueries:null,components:null,directiveRegistry:typeof o=="function"?o():o,pipeRegistry:typeof s=="function"?s():s,firstChild:null,schemas:c,consts:v,incompleteFirstPass:false,ssrId:u}}function GM(t,n){let e=[];for(let i=0;i<n;i++)e.push(i<t?null:Rt$1);return e}function WM(t){let n=t.tView;return n===null||n.incompleteFirstPass?t.tView=qp(1,null,t.template,t.decls,t.vars,t.directiveDefs,t.pipeDefs,t.viewQuery,t.schemas,t.consts,t.id):n}function Yp(t,n,e,i,r,o,s,a,c,l,u){let f=n.blueprint.slice();return f[sn$1]=r,f[Q]=i|4|128|8|64|1024,(l!==null||t&&t[Q]&2048)&&(f[Q]|=2048),Dh(f),f[it$1]=f[Sr$1]=t,f[Ge]=e,f[an$1]=s||t&&t[an$1],f[xe$1]=a||t&&t[xe$1],f[An]=c||t&&t[An]||null,f[vt]=o,f[On]=KS(),f[Ir$1]=u,f[mh]=l,f[It$1]=n.type==2?t[It$1]:f,f}function qM(t,n,e){let i=Qt$1(n,t),r=WM(e),o=t[an$1].rendererFactory,s=Zp(t,Yp(t,r,null,sD(e),i,n,null,o.createRenderer(i,e),null,null,null));return t[n.index]=s}function sD(t){let n=16;return t.signals?n=4096:t.onPush&&(n=64),n}function aD(t,n,e,i){if(e===0)return  -1;let r=n.length;for(let o=0;o<e;o++)n.push(i),t.blueprint.push(i),t.data.push(null);return r}function Zp(t,n){return t[go]?t[ph][qt$1]=n:t[go]=n,t[ph]=n,n}function V(t=1){cD(Te(),j(),Pn()+t);}function cD(t,n,e,i){if((n[Q]&3)===3){let o=t.preOrderCheckHooks;o!==null&&Ll(n,o,e);}else {let o=t.preOrderHooks;o!==null&&Vl(n,o,0,e);}Wi$1(e);}var cd=(function(t){return t[t.None=0]="None",t[t.SignalBased=1]="SignalBased",t[t.HasDecoratorInputTransform=2]="HasDecoratorInputTransform",t})(cd||{});function Lr$1(t,n,e,i){let r=P(null);try{let[o,s,a]=t.inputs[e],c=null;(s&cd.SignalBased)!==0&&(c=n[o][Ue]),c!==null&&c.transformFn!==void 0?i=c.transformFn(i):a!==null&&(i=a.call(n,i)),t.setInput!==null?t.setInput(n,c,i,e,o):gb(n,c,o,i);}finally{P(r);}}var jn=(function(t){return t[t.Important=1]="Important",t[t.DashCase=2]="DashCase",t})(jn||{}),YM;function Qp(t,n){return YM(t,n)}typeof document<"u"&&typeof document?.documentElement?.getAnimations=="function";var up=new WeakMap,zs=new WeakSet;function ZM(t,n){let e=up.get(t);if(!e||e.length===0)return;let i=n.parentNode,r=n.previousSibling;for(let o=e.length-1;o>=0;o--){let s=e[o],a=s.parentNode;s===n?(e.splice(o,1),zs.add(s),s.dispatchEvent(new CustomEvent("animationend",{detail:{cancel:true}}))):(r&&s===r||a&&i&&a!==i)&&(e.splice(o,1),s.dispatchEvent(new CustomEvent("animationend",{detail:{cancel:true}})),s.parentNode?.removeChild(s));}}function QM(t,n){let e=up.get(t);e?e.includes(n)||e.push(n):up.set(t,[n]);}var Yi$1=new Set,ld=(function(t){return t[t.CHANGE_DETECTION=0]="CHANGE_DETECTION",t[t.AFTER_NEXT_RENDER=1]="AFTER_NEXT_RENDER",t})(ld||{}),gn=new m$1(""),$y=new Set;function Jt$1(t){$y.has(t)||($y.add(t),performance?.mark?.("mark_feature_usage",{detail:{feature:t}}));}var dd=(()=>{class t{impl=null;execute(){this.impl?.execute();}static \u0275prov=N({token:t,providedIn:"root",factory:()=>new t})}return t})(),Kp=[0,1,2,3],Xp=(()=>{class t{ngZone=d(w);scheduler=d(rn$1);errorHandler=d(xt$1,{optional:true});sequences=new Set;deferredRegistrations=new Set;executing=false;constructor(){d(gn,{optional:true});}execute(){let e=this.sequences.size>0;e&&Me$1(ve.AfterRenderHooksStart),this.executing=true;for(let i of Kp)for(let r of this.sequences)if(!(r.erroredOrDestroyed||!r.hooks[i]))try{r.pipelinedValue=this.ngZone.runOutsideAngular(()=>this.maybeTrace(()=>{let o=r.hooks[i];return o(r.pipelinedValue)},r.snapshot));}catch(o){r.erroredOrDestroyed=true,this.errorHandler?.handleError(o);}this.executing=false;for(let i of this.sequences)i.afterRun(),i.once&&(this.sequences.delete(i),i.destroy());for(let i of this.deferredRegistrations)this.sequences.add(i);this.deferredRegistrations.size>0&&this.scheduler.notify(7),this.deferredRegistrations.clear(),e&&Me$1(ve.AfterRenderHooksEnd);}register(e){let{view:i}=e;i!==void 0?((i[Tr$1]??=[]).push(e),Ar$1(i),i[Q]|=8192):this.executing?this.deferredRegistrations.add(e):this.addSequence(e);}addSequence(e){this.sequences.add(e),this.scheduler.notify(7);}unregister(e){this.executing&&this.sequences.has(e)?(e.erroredOrDestroyed=true,e.pipelinedValue=void 0,e.once=true):(this.sequences.delete(e),this.deferredRegistrations.delete(e));}maybeTrace(e,i){return i?i.run(ld.AFTER_NEXT_RENDER,e):e()}static \u0275prov=N({token:t,providedIn:"root",factory:()=>new t})}return t})(),qs=class{impl;hooks;view;once;snapshot;erroredOrDestroyed=false;pipelinedValue=void 0;unregisterOnDestroy;constructor(n,e,i,r,o,s=null){this.impl=n,this.hooks=e,this.view=i,this.once=r,this.snapshot=s,this.unregisterOnDestroy=o?.onDestroy(()=>this.destroy());}afterRun(){this.erroredOrDestroyed=false,this.pipelinedValue=void 0,this.snapshot?.dispose(),this.snapshot=null;}destroy(){this.impl.unregister(this),this.unregisterOnDestroy?.();let n=this.view?.[Tr$1];n&&(this.view[Tr$1]=n.filter(e=>e!==this));}};function qe$1(t,n){let e=n?.injector??d(R);return Jt$1("NgAfterNextRender"),XM(t,e,n,true)}function KM(t){return t instanceof Function?[void 0,void 0,t,void 0]:[t.earlyRead,t.write,t.mixedReadWrite,t.read]}function XM(t,n,e,i){let r=n.get(dd);r.impl??=n.get(Xp);let o=n.get(gn,null,{optional:true}),s=e?.manualCleanup!==true?n.get(ot$1):null,a=n.get(wo,null,{optional:true}),c=new qs(r.impl,KM(t),a?.view,i,s,o?.snapshot(null));return r.impl.register(c),c}var Jp=new m$1("",{factory:()=>{let t=d(we),n=new Set;return t.onDestroy(()=>n.clear()),{queue:n,isScheduled:false,scheduler:null,injector:t}}});function lD(t,n,e){let i=t.get(Jp);if(Array.isArray(n))for(let r of n)i.queue.add(r),e?.detachedLeaveAnimationFns?.push(r);else i.queue.add(n),e?.detachedLeaveAnimationFns?.push(n);i.scheduler&&i.scheduler(t);}function JM(t,n){let e=t.get(Jp);if(Array.isArray(n))for(let i of n)e.queue.delete(i);else e.queue.delete(n);}function eT(t,n){let e=t.get(Jp);if(n.detachedLeaveAnimationFns){for(let i of n.detachedLeaveAnimationFns)e.queue.delete(i);n.detachedLeaveAnimationFns=void 0;}}function tT(t,n){for(let[e,i]of n)lD(t,i.animateFns);}function Gy(t,n,e,i){let r=t?.[Fn]?.enter;n!==null&&r&&r.has(e.index)&&tT(i,r);}function Wy(t,n,e,i){try{e.get(Fs);}catch(s){return i(false)}let r=t?.[Fn];r?.enter?.has(n.index)&&JM(e,r.enter.get(n.index).animateFns);let o=nT(t,n,r);if(o.size===0){let s=false;if(t){let a=[];ud(t,n,a),s=a.length>0;}if(!s)return i(false)}t&&Yi$1.add(t[On]),lD(e,()=>iT(t,n,r||void 0,o,i),r||void 0);}function nT(t,n,e){let i=new Map,r=e?.leave;if(r&&r.has(n.index)&&i.set(n.index,r.get(n.index)),t&&r)for(let[o,s]of r){if(i.has(o))continue;let c=t[A].data[o].parent;for(;c;){if(c===n){i.set(o,s);break}c=c.parent;}}return i}function iT(t,n,e,i,r){let o=[];if(e&&e.leave)for(let[s]of i){if(!e.leave.has(s))continue;let a=e.leave.get(s);for(let c of a.animateFns){let{promise:l}=c();o.push(l);}e.detachedLeaveAnimationFns=void 0;}if(t&&ud(t,n,o),o.length>0){let s=e||t?.[Fn];if(s){let a=s.running;a&&o.push(a),s.running=Promise.allSettled(o),oT(t,s.running,r);}else Promise.allSettled(o).then(()=>{t&&Yi$1.delete(t[On]),r(true);});}else t&&Yi$1.delete(t[On]),r(false);}function ud(t,n,e){if(n.type&12){let r=t[n.index];if(Yt$1(r))for(let o=Ve;o<r.length;o++){let s=r[o];s[A].type===2&&rT(s,e);}}let i=n.child;for(;i;)ud(t,i,e),i=i.next;}function rT(t,n){let e=t[Fn];if(e&&e.leave)for(let r of e.leave.values())for(let o of r.animateFns){let{promise:s}=o();n.push(s);}let i=t[A].firstChild;for(;i;)ud(t,i,n),i=i.next;}function oT(t,n,e){n.then(()=>{t[Fn]?.running===n&&(t[Fn].running=void 0,Yi$1.delete(t[On])),e(true);});}function xo(t,n,e,i,r,o,s,a){if(r!=null){let c,l=false;Yt$1(r)?c=r:ai$1(r)&&(l=true,r=r[sn$1]);let u=Zt$1(r);t===0&&i!==null?(Gy(a,i,o,e),s==null?Jb(n,i,u):Wl(n,i,u,s||null,true)):t===1&&i!==null?(Gy(a,i,o,e),Wl(n,i,u,s||null,true),ZM(o,u)):t===2?(a?.[Fn]?.leave?.has(o.index)&&QM(o,u),zs.delete(u),Wy(a,o,e,f=>{if(zs.has(u)){zs.delete(u);return}eD(n,u,l,f);})):t===3&&(zs.delete(u),Wy(a,o,e,()=>{n.destroyNode(u);})),c!=null&&mT(n,t,e,c,o,i,s);}}function sT(t,n){dD(t,n),n[sn$1]=null,n[vt]=null;}function aT(t,n,e,i,r,o){i[sn$1]=r,i[vt]=n,hd(t,i,e,1,r,o);}function dD(t,n){n[an$1].changeDetectionScheduler?.notify(9),hd(t,n,n[xe$1],2,null,null);}function cT(t){let n=t[go];if(!n)return zh(t[A],t);for(;n;){let e=null;if(ai$1(n))e=n[go];else {let i=n[Ve];i&&(e=i);}if(!e){for(;n&&!n[qt$1]&&n!==t;)ai$1(n)&&zh(n[A],n),n=n[it$1];n===null&&(n=t),ai$1(n)&&zh(n[A],n),e=n&&n[qt$1];}n=e;}}function em(t,n){let e=t[kr$1],i=e.indexOf(n);e.splice(i,1);}function fd(t,n){if(Rr$1(n))return;let e=n[xe$1];e.destroyNode&&hd(t,n,e,3,null,null),cT(n);}function zh(t,n){if(Rr$1(n))return;let e=P(null);try{n[Q]&=-129,n[Q]|=256,n[Vt$1]&&Ai$1(n[Vt$1]),dT(t,n),lT(t,n),n[A].type===1&&n[xe$1].destroy();let i=n[zi$1];if(i!==null&&Yt$1(n[it$1])){i!==n[it$1]&&em(i,n);let r=n[Nn];r!==null&&r.detachView(t);}ep(n);}finally{P(e);}}function lT(t,n){let e=t.cleanup,i=n[mo];if(e!==null)for(let s=0;s<e.length-1;s+=2)if(typeof e[s]=="string"){let a=e[s+3];a>=0?i[a]():i[-a].unsubscribe(),s+=2;}else {let a=i[e[s+1]];e[s].call(a);}i!==null&&(n[mo]=null);let r=n[ri$1];if(r!==null){n[ri$1]=null;for(let s=0;s<r.length;s++){let a=r[s];a();}}let o=n[ji$1];if(o!==null){n[ji$1]=null;for(let s of o)s.destroy();}}function dT(t,n){let e;if(t!=null&&(e=t.destroyHooks)!=null)for(let i=0;i<e.length;i+=2){let r=n[e[i]];if(!(r instanceof Pr$1)){let o=e[i+1];if(Array.isArray(o))for(let s=0;s<o.length;s+=2){let a=r[o[s]],c=o[s+1];Me$1(ve.LifecycleHookStart,a,c);try{c.call(a);}finally{Me$1(ve.LifecycleHookEnd,a,c);}}else {Me$1(ve.LifecycleHookStart,r,o);try{o.call(r);}finally{Me$1(ve.LifecycleHookEnd,r,o);}}}}}function uD(t,n,e){return uT(t,n.parent,e)}function uT(t,n,e){let i=n;for(;i!==null&&i.type&168;)n=i,i=n.parent;if(i===null)return e[sn$1];if(ci$1(i)){let{encapsulation:r}=t.data[i.directiveStart+i.componentOffset];if(r===mn.None||r===mn.Emulated)return null}return Qt$1(i,e)}function fD(t,n,e){return hT(t,n,e)}function fT(t,n,e){return t.type&40?Qt$1(t,e):null}var hT=fT;function tm(t,n,e,i){let r=uD(t,i,n),o=n[xe$1],s=i.parent||n[vt],a=fD(s,i,n);if(r!=null)if(Array.isArray(e))for(let c=0;c<e.length;c++)Uy(o,r,e[c],a,false);else Uy(o,r,e,a,false);}function $s(t,n){if(n!==null){let e=n.type;if(e&3)return Qt$1(n,t);if(e&4)return fp(-1,t[n.index]);if(e&8){let i=n.child;if(i!==null)return $s(t,i);{let r=t[n.index];return Yt$1(r)?fp(-1,r):Zt$1(r)}}else {if(e&128)return $s(t,n.next);if(e&32)return Qp(n,t)()||Zt$1(t[n.index]);{let i=hD(t,n);if(i!==null){if(Array.isArray(i))return i[0];let r=oi$1(t[It$1]);return $s(r,i)}else return $s(t,n.next)}}}return null}function hD(t,n){if(n!==null){let i=t[It$1][vt],r=n.projection;return i.projection[r]}return null}function fp(t,n){let e=Ve+t+1;if(e<n.length){let i=n[e],r=i[A].firstChild;if(r!==null)return $s(i,r)}return n[$i$1]}function nm(t,n,e,i,r,o,s){for(;e!=null;){let a=i[An];if(e.type===128){e=e.next;continue}let c=i[e.index],l=e.type;if(s&&n===0&&(c&&Mo(Zt$1(c),i),e.flags|=2),!od(e))if(l&8)nm(t,n,e.child,i,r,o,false),xo(n,t,a,r,c,e,o,i);else if(l&32){let u=Qp(e,i),f;for(;f=u();)xo(n,t,a,r,f,e,o,i);xo(n,t,a,r,c,e,o,i);}else l&16?pD(t,n,i,e,r,o):xo(n,t,a,r,c,e,o,i);e=s?e.projectionNext:e.next;}}function hd(t,n,e,i,r,o){nm(e,i,t.firstChild,n,r,o,false);}function pT(t,n,e){let i=n[xe$1],r=uD(t,e,n),o=e.parent||n[vt],s=fD(o,e,n);pD(i,0,n,e,r,s);}function pD(t,n,e,i,r,o){let s=e[It$1],c=s[vt].projection[i.projection];if(Array.isArray(c))for(let l=0;l<c.length;l++){let u=c[l];xo(n,t,e[An],r,u,i,o,e);}else {let l=c,u=s[it$1];Ob(i)&&(l.flags|=128),nm(t,n,l,u,r,o,true);}}function mT(t,n,e,i,r,o,s){let a=i[$i$1],c=Zt$1(i);a!==c&&xo(n,t,e,o,a,r,s);for(let l=Ve;l<i.length;l++){let u=i[l];hd(u[A],u,t,n,o,a);}}function gT(t,n,e,i,r){if(n)r?t.addClass(e,i):t.removeClass(e,i);else {let o=i.indexOf("-")===-1?void 0:jn.DashCase;r==null?t.removeStyle(e,i,o):(typeof r=="string"&&r.endsWith("!important")&&(r=r.slice(0,-10),o|=jn.Important),t.setStyle(e,i,r,o));}}function mD(t,n,e,i,r){let o=Pn(),s=i&2;try{Wi$1(-1),s&&n.length>Oe&&cD(t,n,Oe,!1);let a=s?ve.TemplateUpdateStart:ve.TemplateCreateStart;Me$1(a,r,e),e(i,r);}finally{Wi$1(o);let a=s?ve.TemplateUpdateEnd:ve.TemplateCreateEnd;Me$1(a,r,e);}}function pd(t,n,e){wT(t,n,e),(e.flags&64)===64&&CT(t,n,e);}function ra(t,n,e=Qt$1){let i=n.localNames;if(i!==null){let r=n.index+1;for(let o=0;o<i.length;o+=2){let s=i[o+1],a=s===-1?e(n,t):t[s];t[r++]=a;}}}function vT(t,n,e,i){let o=i.get(Ub,Hb)||e===mn.ShadowDom||e===mn.ExperimentalIsolatedShadowDom,s=t.selectRootElement(n,o);if(s.tagName.toLowerCase()==="script")throw new y(905,false);return s}function bT(t){return t==="class"?"className":t==="for"?"htmlFor":t==="formaction"?"formAction":t==="innerHtml"?"innerHTML":t==="readonly"?"readOnly":t==="tabindex"?"tabIndex":t}function gD(t,n,e,i,r,o){let s=n[A];if(sm(t,s,n,e,i)){ci$1(t)&&DT(n,t.index);return}t.type&3&&(e=bT(e)),vD(t,n,e,i,r,o);}function vD(t,n,e,i,r,o){if(t.type&3){let s=Qt$1(t,n);i=o!=null?o(i,t.value||"",e):i,r.setProperty(s,e,i);}else t.type&12;}function DT(t,n){let e=Kt$1(n,t);e[Q]&16||(e[Q]|=64);}function wT(t,n,e){let i=e.directiveStart,r=e.directiveEnd;ci$1(e)&&qM(n,e,t.data[i+e.componentOffset]),t.firstCreatePass||Gl(e,n);let o=e.initialInputs;for(let s=i;s<r;s++){let a=t.data[s],c=Ws(n,t,s,e);if(Mo(c,n),o!==null&&ST(n,s-i,c,a,e,o),cn(a)){let l=Kt$1(e.index,n);l[Ge]=Ws(n,t,s,e);}}}function CT(t,n,e){let i=e.directiveStart,r=e.directiveEnd,o=e.index,s=gy();try{Wi$1(o);for(let a=i;a<r;a++){let c=t.data[a],l=n[a];wl(a),(c.hostBindings!==null||c.hostVars!==0||c.hostAttrs!==null)&&ET(c,l);}}finally{Wi$1(-1),wl(s);}}function ET(t,n){t.hostBindings!==null&&t.hostBindings(1,n);}function im(t,n){let e=t.directiveRegistry,i=null;if(e)for(let r=0;r<e.length;r++){let o=e[r];oD(n,o.selectors,false)&&(i??=[],cn(o)?i.unshift(o):i.push(o));}return i}function xT(t,n,e,i,r,o){let s=Qt$1(t,n);IT(n[xe$1],s,o,t.value,e,i,r);}function IT(t,n,e,i,r,o,s){if(o==null)t.removeAttribute(n,r,e);else {let a=s==null?xr$1(o):s(o,i||"",r);t.setAttribute(n,r,a,e);}}function ST(t,n,e,i,r,o){let s=o[n];if(s!==null)for(let a=0;a<s.length;a+=2){let c=s[a],l=s[a+1];Lr$1(i,e,c,l);}}function rm(t,n,e,i,r){let o=Oe+e,s=n[A],a=r(s,n,t,i,e);n[o]=a,yo(t,true);let c=t.type===2;return c?(tD(n[xe$1],a,t),(cy()===0||vo(t))&&Mo(a,n),ly()):Mo(a,n),Il()&&(!c||!od(t))&&tm(s,n,a,t),t}function om(t){let n=t;return kh()?Rh():(n=n.parent,yo(n,false)),n}function MT(t,n){let e=t[An];if(!e)return;let i;try{i=e.get(kt$1,null);}catch(r){i=null;}i?.(n);}function sm(t,n,e,i,r){let o=t.inputs?.[i],s=t.hostDirectiveInputs?.[i],a=false;if(s)for(let c=0;c<s.length;c+=2){let l=s[c],u=s[c+1],f=n.data[l];Lr$1(f,e[l],u,r),a=true;}if(o)for(let c of o){let l=e[c],u=n.data[c];Lr$1(u,l,i,r),a=true;}return a}function TT(t,n,e,i,r,o){let s=null,a=null,c=null,l=false,u=t.directiveToIndex.get(i.type);if(typeof u=="number"?s=u:[s,a,c]=u,a!==null&&c!==null&&t.hostDirectiveInputs?.hasOwnProperty(r)){let f=t.hostDirectiveInputs[r];for(let h=0;h<f.length;h+=2){let p=f[h];if(p>=a&&p<=c){let v=n.data[p],_=f[h+1];Lr$1(v,e[p],_,o),l=true;}else if(p>c)break}}return s!==null&&i.inputs.hasOwnProperty(r)&&(Lr$1(i,e[s],r,o),l=true),l}function kT(t,n){let e=Kt$1(n,t),i=e[A];RT(i,e);let r=e[sn$1];r!==null&&e[Ir$1]===null&&(e[Ir$1]=zb(r,e[An])),Me$1(ve.ComponentStart);try{am(i,e,e[Ge]);}finally{Me$1(ve.ComponentEnd,e[Ge]);}}function RT(t,n){for(let e=n.length;e<t.blueprint.length;e++)n.push(t.blueprint[e]);}function am(t,n,e){El(n);try{let i=t.viewQuery;i!==null&&np(1,i,e);let r=t.template;r!==null&&mD(t,n,r,1,e),t.firstCreatePass&&(t.firstCreatePass=!1),n[Nn]?.finishViewCreation(t),t.staticContentQueries&&$b(t,n),t.staticViewQueries&&np(2,t.viewQuery,e);let o=t.components;o!==null&&AT(n,o);}catch(i){throw t.firstCreatePass&&(t.incompleteFirstPass=true,t.firstCreatePass=false),i}finally{n[Q]&=-5,xl();}}function AT(t,n){for(let e=0;e<n.length;e++)kT(t,n[e]);}function oa(t,n,e,i){let r=P(null);try{let o=n.tView,a=t[Q]&4096?4096:16,c=Yp(t,o,e,a,null,n,null,null,i?.injector??null,i?.embeddedViewInjector??null,i?.dehydratedView??null),l=t[n.index];c[zi$1]=l;let u=t[Nn];return u!==null&&(c[Nn]=u.createEmbeddedView(o)),am(o,c,e),c}finally{P(r);}}function To(t,n){return !n||n.firstChild===null||Ob(t)}function Ys(t,n,e,i,r=false){for(;e!==null;){if(e.type===128){e=r?e.projectionNext:e.next;continue}let o=n[e.index];o!==null&&i.push(Zt$1(o)),Yt$1(o)&&_D(o,i);let s=e.type;if(s&8)Ys(t,n,e.child,i);else if(s&32){let a=Qp(e,n),c;for(;c=a();)i.push(c);}else if(s&16){let a=hD(n,e);if(Array.isArray(a))i.push(...a);else {let c=oi$1(n[It$1]);Ys(c[A],c,a,i,true);}}e=r?e.projectionNext:e.next;}return i}function _D(t,n){for(let e=Ve;e<t.length;e++){let i=t[e],r=i[A].firstChild;r!==null&&Ys(i[A],i,r,n);}t[$i$1]!==t[sn$1]&&n.push(t[$i$1]);}function yD(t){if(t[Tr$1]!==null){for(let n of t[Tr$1])n.impl.addSequence(n);t[Tr$1].length=0;}}var bD=[];function NT(t){return t[Vt$1]??OT(t)}function OT(t){let n=bD.pop()??Object.create(PT);return n.lView=t,n}function FT(t){t.lView[Vt$1]!==t&&(t.lView=null,bD.push(t));}var PT=B(g({},Ti$1),{consumerIsAlwaysLive:true,kind:"template",consumerMarkedDirty:t=>{Ar$1(t.lView);},consumerOnSignalRead(){this.lView[Vt$1]=this;}});function LT(t){let n=t[Vt$1]??Object.create(VT);return n.lView=t,n}var VT=B(g({},Ti$1),{consumerIsAlwaysLive:true,kind:"template",consumerMarkedDirty:t=>{let n=oi$1(t.lView);for(;n&&!DD(n[A]);)n=oi$1(n);n&&wh(n);},consumerOnSignalRead(){this.lView[Vt$1]=this;}});function DD(t){return t.type!==2}function wD(t){if(t[ji$1]===null)return;let n=true;for(;n;){let e=false;for(let i of t[ji$1])i.dirty&&(e=true,i.zone===null||Zone.current===i.zone?i.run():i.zone.run(()=>i.run()));n=e&&!!(t[Q]&8192);}}var jT=100;function CD(t,n=0){let i=t[an$1].rendererFactory;i.begin?.();try{BT(t,n);}finally{i.end?.();}}function BT(t,n){let e=Ah();try{Ts$1(!0),hp(t,n);let i=0;for(;js(t);){if(i===jT)throw new y(103,!1);i++,hp(t,1);}}finally{Ts$1(e);}}function HT(t,n,e,i){if(Rr$1(n))return;let r=n[Q],o=false,s=false;El(n);let a=true,c=null,l=null;(DD(t)?(l=NT(n),c=ei(l)):_c()===null?(a=false,l=LT(n),c=ei(l)):n[Vt$1]&&(Ai$1(n[Vt$1]),n[Vt$1]=null));try{Dh(n),hy(t.bindingStartIndex),e!==null&&mD(t,n,e,2,i);let u=(r&3)===3;if(!o)if(u){let p=t.preOrderCheckHooks;p!==null&&Ll(n,p,null);}else {let p=t.preOrderHooks;p!==null&&Vl(n,p,0,null),Hh(n,0);}if(s||UT(n),wD(n),ED(n,0),t.contentQueries!==null&&$b(t,n),!o)if(u){let p=t.contentCheckHooks;p!==null&&Ll(n,p);}else {let p=t.contentHooks;p!==null&&Vl(n,p,1),Hh(n,1);}$T(t,n);let f=t.components;f!==null&&ID(n,f,0);let h=t.viewQuery;if(h!==null&&np(2,h,i),!o)if(u){let p=t.viewCheckHooks;p!==null&&Ll(n,p);}else {let p=t.viewHooks;p!==null&&Vl(n,p,2),Hh(n,2);}if(t.firstUpdatePass===!0&&(t.firstUpdatePass=!1),n[fl]){for(let p of n[fl])p();n[fl]=null;}o||(yD(n),n[Q]&=-73);}catch(u){throw Ar$1(n),u}finally{l!==null&&(Ri$1(l,c),a&&FT(l)),xl();}}function ED(t,n){for(let e=Pb(t);e!==null;e=Lb(e))for(let i=Ve;i<e.length;i++){let r=e[i];xD(r,n);}}function UT(t){for(let n=Pb(t);n!==null;n=Lb(n)){if(!(n[Q]&2))continue;let e=n[kr$1];for(let i=0;i<e.length;i++){let r=e[i];wh(r);}}}function zT(t,n,e){Me$1(ve.ComponentStart);let i=Kt$1(n,t);try{xD(i,e);}finally{Me$1(ve.ComponentEnd,i[Ge]);}}function xD(t,n){pl(t)&&hp(t,n);}function hp(t,n){let i=t[A],r=t[Q],o=t[Vt$1],s=!!(n===0&&r&16);if(s||=!!(r&64&&n===0),s||=!!(r&1024),s||=!!(o?.dirty&&to(o)),s||=false,o&&(o.dirty=false),t[Q]&=-9217,s)HT(i,t,i.template,t[Ge]);else if(r&8192){let a=P(null);try{wD(t),ED(t,1);let c=i.components;c!==null&&ID(t,c,1),yD(t);}finally{P(a);}}}function ID(t,n,e){for(let i=0;i<n.length;i++)zT(t,n[i],e);}function $T(t,n){let e=t.hostBindingOpCodes;if(e!==null)try{for(let i=0;i<e.length;i++){let r=e[i];if(r<0)Wi$1(~r);else {let o=r,s=e[++i],a=e[++i];my(s,o);let c=n[o];Me$1(ve.HostBindingsUpdateStart,c);try{a(2,c);}finally{Me$1(ve.HostBindingsUpdateEnd,c);}}}}finally{Wi$1(-1);}}function cm(t,n){let e=Ah()?64:1088;for(t[an$1].changeDetectionScheduler?.notify(n);t;){t[Q]|=e;let i=oi$1(t);if(_o(t)&&!i)return t;t=i;}return null}function SD(t,n,e,i){return [t,true,0,n,null,i,null,e,null,null]}function MD(t,n){let e=Ve+n;if(e<t.length)return t[e]}function sa(t,n,e,i=true){let r=n[A];if(GT(r,n,t,e),i){let s=fp(e,t),a=n[xe$1],c=a.parentNode(t[$i$1]);c!==null&&aT(r,t[vt],a,n,c,s);}let o=n[Ir$1];o!==null&&o.firstChild!==null&&(o.firstChild=null);}function TD(t,n){let e=Zs(t,n);return e!==void 0&&fd(e[A],e),e}function Zs(t,n){if(t.length<=Ve)return;let e=Ve+n,i=t[e];if(i){let r=i[zi$1];r!==null&&r!==t&&em(r,i),n>0&&(t[e-1][qt$1]=i[qt$1]);let o=Os(t,Ve+n);sT(i[A],i);let s=o[Nn];s!==null&&s.detachView(o[A]),i[it$1]=null,i[qt$1]=null,i[Q]&=-129;}return i}function GT(t,n,e,i){let r=Ve+i,o=e.length;i>0&&(e[r-1][qt$1]=n),i<o-Ve?(n[qt$1]=e[r],ch(e,Ve+i,n)):(e.push(n),n[qt$1]=null),n[it$1]=e;let s=n[zi$1];s!==null&&e!==s&&kD(s,n);let a=n[Nn];a!==null&&a.insertView(t),ml(n),n[Q]|=128;}function kD(t,n){let e=t[kr$1],i=n[it$1];if(ai$1(i))t[Q]|=2;else {let r=i[it$1][It$1];n[It$1]!==r&&(t[Q]|=2);}e===null?t[kr$1]=[n]:e.push(n);}var Zi$1=class Zi{_lView;_cdRefInjectingView;_appRef=null;_attachedToViewContainer=false;exhaustive;get rootNodes(){let n=this._lView,e=n[A];return Ys(e,n,e.firstChild,[])}constructor(n,e){this._lView=n,this._cdRefInjectingView=e;}get context(){return this._lView[Ge]}set context(n){this._lView[Ge]=n;}get destroyed(){return Rr$1(this._lView)}destroy(){if(this._appRef)this._appRef.detachView(this);else if(this._attachedToViewContainer){let n=this._lView[it$1];if(Yt$1(n)){let e=n[Ls],i=e?e.indexOf(this):-1;i>-1&&(Zs(n,i),Os(e,i));}this._attachedToViewContainer=false;}fd(this._lView[A],this._lView);}onDestroy(n){gl(this._lView,n);}markForCheck(){cm(this._cdRefInjectingView||this._lView,4);}detach(){this._lView[Q]&=-129;}reattach(){ml(this._lView),this._lView[Q]|=128;}detectChanges(){this._lView[Q]|=1024,CD(this._lView);}checkNoChanges(){}attachToViewContainerRef(){if(this._appRef)throw new y(902,false);this._attachedToViewContainer=true;}detachFromAppRef(){this._appRef=null;let n=_o(this._lView),e=this._lView[zi$1];e!==null&&!n&&em(e,this._lView),dD(this._lView[A],this._lView);}attachToAppRef(n){if(this._attachedToViewContainer)throw new y(902,false);this._appRef=n;let e=_o(this._lView),i=this._lView[zi$1];i!==null&&!e&&kD(i,this._lView),ml(this._lView);}};var St$1=(()=>{class t{_declarationLView;_declarationTContainer;elementRef;static __NG_ELEMENT_ID__=WT;constructor(e,i,r){this._declarationLView=e,this._declarationTContainer=i,this.elementRef=r;}get ssrId(){return this._declarationTContainer.tView?.ssrId||null}createEmbeddedView(e,i){return this.createEmbeddedViewImpl(e,i)}createEmbeddedViewImpl(e,i,r){let o=oa(this._declarationLView,this._declarationTContainer,e,{embeddedViewInjector:i,dehydratedView:r});return new Zi$1(o)}}return t})();function WT(){return md(We(),j())}function md(t,n){return t.type&4?new St$1(n,t,Ro(t,n)):null}function Ao(t,n,e,i,r){let o=t.data[n];if(o===null)o=qT(t,n,e,i,r),py()&&(o.flags|=32);else if(o.type&64){o.type=e,o.value=i,o.attrs=r;let s=dy();o.injectorIndex=s===null?-1:s.injectorIndex;}return yo(o,true),o}function qT(t,n,e,i,r){let o=Th(),s=kh(),a=s?o:o&&o.parent,c=t.data[n]=ZT(t,a,e,n,i,r);return YT(t,c,o,s),c}function YT(t,n,e,i){t.firstChild===null&&(t.firstChild=n),e!==null&&(i?e.child==null&&n.parent!==null&&(e.child=n):e.next===null&&(e.next=n,n.prev=e));}function ZT(t,n,e,i,r,o){let s=n?n.injectorIndex:-1,a=0;return Ih()&&(a|=128),{type:e,index:i,insertBeforeIndex:null,injectorIndex:s,directiveStart:-1,directiveEnd:-1,directiveStylingLast:-1,componentOffset:-1,controlDirectiveIndex:-1,customControlIndex:-1,propertyBindings:null,flags:a,providerIndexes:0,value:r,namespace:Fh(),attrs:o,mergedAttrs:null,localNames:null,initialInputs:null,inputs:null,hostDirectiveInputs:null,outputs:null,hostDirectiveOutputs:null,directiveToIndex:null,tView:null,next:null,prev:null,projectionNext:null,child:null,parent:n,projection:null,styles:null,stylesWithoutHost:null,residualStyles:void 0,classes:null,classesWithoutHost:null,residualClasses:void 0,classBindings:0,styleBindings:0}}function QT(t){let n=t[gh]??[],i=t[it$1][xe$1],r=[];for(let o of n)o.data[Bb]!==void 0?r.push(o):KT(o,i);t[gh]=r;}function KT(t,n){let e=0,i=t.firstChild;if(i){let r=t.data[jb];for(;e<r;){let o=i.nextSibling;eD(n,i,false),i=o,e++;}}}var XT=()=>null,JT=()=>null;function ql(t,n){return XT()}function RD(t,n,e){return JT()}var AD=class{},Je$1=class Je{},_e=(()=>{class t{destroyNode=null;static __NG_ELEMENT_ID__=()=>ek()}return t})();function ek(){let t=j(),n=We(),e=Kt$1(n.index,t);return (ai$1(e)?e:t)[xe$1]}var ND=(()=>{class t{static \u0275prov=N({token:t,providedIn:"root",factory:()=>null})}return t})();function OD(t){return t.debugInfo?.className||t.type.name||null}var Bl={},Yl=class{injector;parentInjector;constructor(n,e){this.injector=n,this.parentInjector=e;}get(n,e,i){let r=this.injector.get(n,Bl,i);return r!==Bl||e===Bl?r:this.parentInjector.get(n,e,i)}};function lm(t){return t!==null&&(typeof t=="function"||typeof t=="object")}function dm(t,n,e){return t[n]=e}function jt$1(t,n,e){if(e===Rt$1)return  false;let i=t[n];return Object.is(i,e)?false:(t[n]=e,true)}function um(t,n,e,i){let r=jt$1(t,n,e);return jt$1(t,n+1,i)||r}function tk(t,n,e,i,r){let o=um(t,n,e,i);return jt$1(t,n+2,r)||o}function Fr$1(t,n,e){return function i(r){let o=i.__ngNativeEl__;o!==void 0&&JS(r,o);let s=ci$1(t)?Kt$1(t.index,n):n;cm(s,5);let a=n[Ge],c=Yy(n,a,e,r),l=i.__ngNextListenerFn__;for(;l;)c=Yy(n,a,l,r)&&c,l=l.__ngNextListenerFn__;return c}}function Yy(t,n,e,i){let r=P(null);try{return Me$1(ve.OutputStart,n,e),e(i)!==!1}catch(o){return MT(t,o),false}finally{Me$1(ve.OutputEnd,n,e),P(r);}}function fm(t,n,e,i,r,o,s,a){let c=vo(t),l=false,u=null;if(!i&&c&&(u=ik(n,e,o,t.index)),u!==null){let f=u.__ngLastListenerFn__||u;f.__ngNextListenerFn__=s,u.__ngLastListenerFn__=s,l=true;}else {let f=Qt$1(t,e),h=i?i(f):f;i||(a.__ngNativeEl__=f);let p=r.listen(h,o,a);if(!nk(o)){let v=i?_=>i(Zt$1(_[t.index])):t.index;FD(v,n,e,o,a,p,false);}}return l}function nk(t){return t.startsWith("animation")||t.startsWith("transition")}function ik(t,n,e,i){let r=t.cleanup;if(r!=null)for(let o=0;o<r.length-1;o+=2){let s=r[o];if(s===e&&r[o+1]===i){let a=n[mo],c=r[o+2];return a&&a.length>c?a[c]:null}typeof s=="string"&&(o+=2);}return null}function FD(t,n,e,i,r,o,s){let a=n.firstCreatePass?Eh(n):null,c=Ch(e),l=c.length;c.push(r,o),a&&a.push(i,t,l,(l+1)*(s?-1:1));}function Zy(t,n,e,i,r){let o=null,s=null,a=null,c=false,l=t.directiveToIndex.get(e.type);if(typeof l=="number"?o=l:[o,s,a]=l,s!==null&&a!==null&&t.hostDirectiveOutputs?.hasOwnProperty(i)){let u=t.hostDirectiveOutputs[i];for(let f=0;f<u.length;f+=2){let h=u[f];if(h>=s&&h<=a)c=true,Zl(t,n,h,u[f+1],i,r);else if(h>a)break}}return e.outputs.hasOwnProperty(i)&&(c=true,Zl(t,n,o,i,i,r)),c}function Zl(t,n,e,i,r,o){let s=n[e],a=n[A],l=a.data[e].outputs[i],f=s[l].subscribe(o);FD(t.index,a,n,r,o,f,true);}function rk(){ok();}function ok(){let t=j(),n=Te(),e=We();if(n.firstCreatePass&&ck(n,e),e.controlDirectiveIndex===-1)return;Jt$1("NgSignalForms");let i=t[e.controlDirectiveIndex];n.data[e.controlDirectiveIndex].controlDef.create(i,new Ql(t,n,e));}function sk(){ak();}function ak(){let t=j(),n=Te(),e=bo();if(e.controlDirectiveIndex===-1)return;let i=n.data[e.controlDirectiveIndex].controlDef,r=t[e.controlDirectiveIndex];i.update(r,new Ql(t,n,e));}var Ql=class{lView;tView;tNode;hasPassThrough;constructor(n,e,i){this.lView=n,this.tView=e,this.tNode=i,this.hasPassThrough=!!(i.flags&4096);}get customControl(){return this.tNode.customControlIndex!==-1?this.lView[this.tNode.customControlIndex]:void 0}get nativeElement(){return Qt$1(this.tNode,this.lView)}get descriptor(){return `<${this.tNode.value}>`}listenToCustomControlOutput(n,e){let i=this.tView.data[this.tNode.customControlIndex];Zy(this.tNode,this.lView,i,n,Fr$1(this.tNode,this.lView,e));}listenToCustomControlModel(n){let e=this.tNode.flags&1024?"valueChange":"checkedChange",i=this.tView.data[this.tNode.customControlIndex];Zy(this.tNode,this.lView,i,e,Fr$1(this.tNode,this.lView,n));}listenToDom(n,e){fm(this.tNode,this.tView,this.lView,void 0,this.lView[xe$1],n,e,Fr$1(this.tNode,this.lView,e));}setInputOnDirectives(n,e){let i=this.tNode.inputs?.[n],r=this.tNode.hostDirectiveInputs?.[n];if(!i&&!r)return  false;let o=false;if(i)for(let s of i){if(s===this.tNode.controlDirectiveIndex)continue;let a=this.tView.data[s],c=this.lView[s];Lr$1(a,c,n,e),o=true;}if(r)for(let s=0;s<r.length;s+=2){let a=r[s];if(a===this.tNode.controlDirectiveIndex)continue;let c=r[s+1],l=this.tView.data[a],u=this.lView[a];Lr$1(l,u,c,e),o=true;}return o}setCustomControlModelInput(n){let e=this.tView.data[this.tNode.customControlIndex],i=this.tNode.flags&1024?"value":"checked";TT(this.tNode,this.tView,this.lView,e,i,n);}customControlHasInput(n){if(this.tNode.customControlIndex===-1)return  false;let e=this.tView.data[this.tNode.customControlIndex];return (e.signalFormsInputPresence??=this._buildCustomControlInputCache(e))[n]===true}_buildCustomControlInputCache(n){let e={};for(let i in n.inputs)e[i]=true;if(n.hostDirectives!==null){let i=[...n.hostDirectives];for(;i.length>0;){let r=i.shift();if(typeof r!="function"){for(let s in r.inputs)e[r.inputs[s]]=true;let o=Qy(r.directive);o!==null&&i.push(...o);continue}for(let o of r()){if(typeof o=="function")continue;if(o.inputs)for(let a=0;a<o.inputs.length;a+=2){let c=o.inputs[a+1]||o.inputs[a];e[c]=true;}let s=Qy(o.directive);s!==null&&i.push(...s);}}}return e}};function Qy(t){return typeof t=="function"&&"\u0275dir"in t?t.\u0275dir.hostDirectives??null:null}function ck(t,n,e){for(let r=n.directiveStart;r<n.directiveEnd;r++)if(t.data[r].controlDef){n.controlDirectiveIndex=r;break}if(n.controlDirectiveIndex===-1)return;let i=t.data[n.controlDirectiveIndex].controlDef;if(i.passThroughInput&&(n.inputs?.[i.passThroughInput]?.length??0)>1){n.flags|=4096;return}lk(t,n);}function lk(t,n){for(let e=n.directiveStart;e<n.directiveEnd;e++){let i=t.data[e];if(!(n.directiveToIndex&&!n.directiveToIndex.has(i.type))){if(Ky(i,"value")){n.flags|=1024,n.customControlIndex=e;return}if(Ky(i,"checked")){n.flags|=2048,n.customControlIndex=e;return}}}if(n.hostDirectiveInputs!==null&&n.hostDirectiveOutputs!==null&&n.directiveToIndex!==null){let e=(i,r)=>{let o=n.hostDirectiveInputs[i],s=n.hostDirectiveOutputs[i+"Change"];if(!o||!s)return  false;for(let a=0;a<o.length;a+=2){let c=o[a];for(let l=0;l<s.length;l+=2){let u=s[l];if(c===u)for(let f of n.directiveToIndex.values()){if(!Array.isArray(f))continue;let[h,p,v]=f;if(c>=p&&c<=v)return n.flags|=r,n.customControlIndex=h,true}}}return  false};if(e("value",1024)||e("checked",2048))return}}function Ky(t,n){return dk(t,n)&&uk(t,n+"Change")}function dk(t,n){return n in t.inputs}function uk(t,n){return n in t.outputs}var pp=Symbol("BINDING");var Br$1=new m$1("");function Kl(t,n,e){let i=e?t.styles:null,r=e?t.classes:null,o=0;if(n!==null)for(let s=0;s<n.length;s++){let a=n[s];if(typeof a=="number")o=a;else if(o==1)r=rl(r,a);else if(o==2){let c=a,l=n[++s];i=rl(i,c+": "+l+";");}}e?t.styles=i:t.stylesWithoutHost=i,e?t.classes=r:t.classesWithoutHost=r;}function O(t,n=0){let e=j();if(e===null)return E(t,n);let i=We();return Tb(i,e,nt$1(t),n)}function aa(){let t="invalid";throw new Error(t)}function PD(t,n,e,i,r){let o=i===null?null:{"":-1},s=r(t,e);if(s!==null){let a=s,c=null,l=null;for(let u of s)if(u.resolveHostDirectives!==null){[a,c,l]=u.resolveHostDirectives(s);break}pk(t,n,e,a,o,c,l);}o!==null&&i!==null&&fk(e,i,o);}function fk(t,n,e){let i=t.localNames=[];for(let r=0;r<n.length;r+=2){let o=e[n[r+1]];if(o==null)throw new y(-301,false);i.push(n[r],o);}}function hk(t,n,e){n.componentOffset=e,(t.components??=[]).push(n.index);}function pk(t,n,e,i,r,o,s){let a=i.length,c=null;for(let h=0;h<a;h++){let p=i[h];c===null&&cn(p)&&(c=p,hk(t,e,h)),Xh(Gl(e,n),t,p.type);}bk(e,t.data.length,a),c?.viewProvidersResolver&&c.viewProvidersResolver(c);for(let h=0;h<a;h++){let p=i[h];p.providersResolver&&p.providersResolver(p);}let l=false,u=false,f=aD(t,n,a,null);a>0&&(e.directiveToIndex=new Map);for(let h=0;h<a;h++){let p=i[h];if(e.mergedAttrs=So(e.mergedAttrs,p.hostAttrs),gk(t,e,n,f,p),yk(f,p,r),s!==null&&s.has(p)){let[_,x]=s.get(p);e.directiveToIndex.set(p.type,[f,_+e.directiveStart,x+e.directiveStart]);}else (o===null||!o.has(p))&&e.directiveToIndex.set(p.type,f);p.contentQueries!==null&&(e.flags|=4),(p.hostBindings!==null||p.hostAttrs!==null||p.hostVars!==0)&&(e.flags|=64);let v=p.type.prototype;!l&&(v.ngOnChanges||v.ngOnInit||v.ngDoCheck)&&((t.preOrderHooks??=[]).push(e.index),l=true),!u&&(v.ngOnChanges||v.ngDoCheck)&&((t.preOrderCheckHooks??=[]).push(e.index),u=true),f++;}mk(t,e,o);}function mk(t,n,e){for(let i=n.directiveStart;i<n.directiveEnd;i++){let r=t.data[i];if(e===null||!e.has(r))Xy(0,n,r,i),Xy(1,n,r,i),eb(n,i,false);else {let o=e.get(r);Jy(0,n,o,i),Jy(1,n,o,i),eb(n,i,true);}}}function Xy(t,n,e,i){let r=t===0?e.inputs:e.outputs;for(let o in r)if(r.hasOwnProperty(o)){let s;t===0?s=n.inputs??={}:s=n.outputs??={},s[o]??=[],s[o].push(i),LD(n,o);}}function Jy(t,n,e,i){let r=t===0?e.inputs:e.outputs;for(let o in r)if(r.hasOwnProperty(o)){let s=r[o],a;t===0?a=n.hostDirectiveInputs??={}:a=n.hostDirectiveOutputs??={},a[s]??=[],a[s].push(i,o),LD(n,s);}}function LD(t,n){n==="class"?t.flags|=8:n==="style"&&(t.flags|=16);}function eb(t,n,e){let{attrs:i,inputs:r,hostDirectiveInputs:o}=t;if(i===null||!e&&r===null||e&&o===null||Wp(t)){t.initialInputs??=[],t.initialInputs.push(null);return}let s=null,a=0;for(;a<i.length;){let c=i[a];if(c===0){a+=4;continue}else if(c===5){a+=2;continue}else if(typeof c=="number")break;if(!e&&r.hasOwnProperty(c)){let l=r[c];for(let u of l)if(u===n){s??=[],s.push(c,i[a+1]);break}}else if(e&&o.hasOwnProperty(c)){let l=o[c];for(let u=0;u<l.length;u+=2)if(l[u]===n){s??=[],s.push(l[u+1],i[a+1]);break}}a+=2;}t.initialInputs??=[],t.initialInputs.push(s);}function gk(t,n,e,i,r){t.data[i]=r;let o=r.factory||(r.factory=Vi$1(r.type)),s=new Pr$1(o,cn(r),O,null);t.blueprint[i]=s,e[i]=s,vk(t,n,i,aD(t,e,r.hostVars,Rt$1),r);}function vk(t,n,e,i,r){let o=r.hostBindings;if(o){let s=t.hostBindingOpCodes;s===null&&(s=t.hostBindingOpCodes=[]);let a=~n.index;_k(s)!=a&&s.push(a),s.push(e,i,o);}}function _k(t){let n=t.length;for(;n>0;){let e=t[--n];if(typeof e=="number"&&e<0)return e}return 0}function yk(t,n,e){if(e){if(n.exportAs)for(let i=0;i<n.exportAs.length;i++)e[n.exportAs[i]]=t;cn(n)&&(e[""]=t);}}function bk(t,n,e){t.flags|=1,t.directiveStart=n,t.directiveEnd=n+e,t.providerIndexes=n;}function hm(t,n,e,i,r,o,s,a){let c=n[A],l=c.consts,u=Xt$1(l,s),f=Ao(c,t,e,i,u);return PD(c,n,f,Xt$1(l,a),r),f.mergedAttrs=So(f.mergedAttrs,f.attrs),f.attrs!==null&&Kl(f,f.attrs,false),f.mergedAttrs!==null&&Kl(f,f.mergedAttrs,true),c.queries!==null&&c.queries.elementStart(c,f),f}function pm(t,n){bb(t,n),vh(n)&&t.queries.elementEnd(n);}function Dk(t,n,e,i,r,o){let s=n.consts,a=Xt$1(s,r),c=Ao(n,t,e,i,a);if(c.mergedAttrs=So(c.mergedAttrs,c.attrs),o!=null){let l=Xt$1(s,o);c.localNames=[];for(let u=0;u<l.length;u+=2)c.localNames.push(l[u],-1);}return c.attrs!==null&&Kl(c,c.attrs,false),c.mergedAttrs!==null&&Kl(c,c.mergedAttrs,true),n.queries!==null&&n.queries.elementStart(n,c),c}var VD=typeof ShadowRoot<"u",wk=typeof Document<"u";function Ck(t){return Object.keys(t).map(n=>{let[e,i,r]=t[n],o={propName:e,templateName:n,isSignal:(i&cd.SignalBased)!==0};return r&&(o.transform=r),o})}function Ek(t){return Object.keys(t).map(n=>({propName:t[n],templateName:n}))}function xk(t,n,e){let i=n instanceof we?n:n?.injector;return i&&t.getStandaloneInjector!==null&&(i=t.getStandaloneInjector(i)||i),i?new Yl(e,i):e}function Ik(t){let n=t.get(Je$1,null);if(n===null)throw new y(407,false);let e=t.get(ND,null),i=t.get(rn$1,null),r=t.get(gn,null,{optional:true});return {rendererFactory:n,sanitizer:e,changeDetectionScheduler:i,ngReflect:false,tracingService:r}}function Sk(t,n){let e=jD(t);return Xb(n,e,e==="svg"?_h:e==="math"?ny:null)}function jD(t){return (t.selectors[0][0]||"div").toLowerCase()}var Vr$1=class Vr{componentDef;ngModule;selector;componentType;ngContentSelectors;isBoundToModule;cachedInputs=null;cachedOutputs=null;get inputs(){return this.cachedInputs??=Ck(this.componentDef.inputs),this.cachedInputs}get outputs(){return this.cachedOutputs??=Ek(this.componentDef.outputs),this.cachedOutputs}constructor(n,e){this.componentDef=n,this.ngModule=e,this.componentType=n.type,this.selector=zM(n.selectors),this.ngContentSelectors=n.ngContentSelectors??[],this.isBoundToModule=!!e;}create(n,e,i,r,o,s){Me$1(ve.DynamicComponentStart);let a=P(null);try{let c=this.componentDef,l=xk(c,r||this.ngModule,n),u=Ik(l),f=u.tracingService;return f&&f.componentCreate?f.componentCreate(OD(c),()=>this.createComponentRef(u,l,e,i,o,s)):this.createComponentRef(u,l,e,i,o,s)}finally{P(a);}}createComponentRef(n,e,i,r,o,s){let a=this.componentDef,c=Mk(r,a,s,o),l=n.rendererFactory.createRenderer(null,a),u=r?vT(l,r,a.encapsulation,e):Sk(a,l),f=e.get(Br$1,null),h=Tk(u,()=>e.get(S$1,null)??Pp());f&&f.addHost(h);let p=s?.some(tb)||o?.some(x=>typeof x!="function"&&x.bindings.some(tb)),v=Yp(null,c,null,512|sD(a),null,null,n,l,e,null,zb(u,e,true));f&&VD&&h instanceof ShadowRoot&&gl(v,()=>{f.removeHost(h);}),v[Oe]=u,El(v);let _=null;try{let x=hm(Oe,v,2,"#host",()=>c.directiveRegistry,!0,0);tD(l,u,x),Mo(u,v),pd(c,v,x),Vp(c,x,v),pm(c,x),i!==void 0&&Rk(x,this.ngContentSelectors,i),_=Kt$1(x.index,v),v[Ge]=_[Ge],am(c,v,null);}catch(x){throw _!==null&&ep(_),ep(v),x}finally{Me$1(ve.DynamicComponentEnd),xl();}return new Xl(this.componentType,v,!!p)}};function Mk(t,n,e,i){let r=t?["ng-version","22.0.0"]:$M(n.selectors[0]),o=null,s=null,a=0;if(e)for(let u of e)a+=u[pp].requiredVars,u.create&&(u.targetIdx=0,(o??=[]).push(u)),u.update&&(u.targetIdx=0,(s??=[]).push(u));if(i)for(let u=0;u<i.length;u++){let f=i[u];if(typeof f!="function")for(let h of f.bindings){a+=h[pp].requiredVars;let p=u+1;h.create&&(h.targetIdx=p,(o??=[]).push(h)),h.update&&(h.targetIdx=p,(s??=[]).push(h));}}let c=[n];if(i)for(let u of i){let f=typeof u=="function"?u:u.type,h=sl(f);c.push(h);}return qp(0,null,kk(o,s),1,a,c,null,null,null,[r],null)}function Tk(t,n){let e=t.getRootNode?.();return wk&&e instanceof Document?e.head:e&&VD&&e instanceof ShadowRoot?e:n().head}function kk(t,n){return !t&&!n?null:e=>{if(e&1&&t)for(let i of t)i.create();if(e&2&&n)for(let i of n)i.update();}}function tb(t){let n=t[pp].kind;return n==="input"||n==="twoWay"}var Xl=class extends AD{_rootLView;_hasInputBindings;instance;hostView;changeDetectorRef;componentType;location;previousInputValues=null;_tNode;constructor(n,e,i){super(),this._rootLView=e,this._hasInputBindings=i,this._tNode=hl(e[A],Oe),this.location=Ro(this._tNode,e),this.instance=Kt$1(this._tNode.index,e)[Ge],this.hostView=this.changeDetectorRef=new Zi$1(e,void 0),this.componentType=n;}setInput(n,e){this._hasInputBindings;let i=this._tNode;if(this.previousInputValues??=new Map,this.previousInputValues.has(n)&&Object.is(this.previousInputValues.get(n),e))return;let r=this._rootLView;sm(i,r[A],r,n,e);this.previousInputValues.set(n,e);let s=Kt$1(i.index,r);cm(s,1);}get injector(){return new qi$1(this._tNode,this._rootLView)}destroy(){this.hostView.destroy();}onDestroy(n){this.hostView.onDestroy(n);}};function Rk(t,n,e){let i=t.projection=[];for(let r=0;r<n.length;r++){let o=e[r];i.push(o!=null&&o.length?Array.from(o):null);}}var _t$1=(()=>{class t{static __NG_ELEMENT_ID__=Ak}return t})();function Ak(){let t=We();return BD(t,j())}var mp=class t extends _t$1{_lContainer;_hostTNode;_hostLView;constructor(n,e,i){super(),this._lContainer=n,this._hostTNode=e,this._hostLView=i;}get element(){return Ro(this._hostTNode,this._hostLView)}get injector(){return new qi$1(this._hostTNode,this._hostLView)}get parentInjector(){let n=Np(this._hostTNode,this._hostLView);if(Cb(n)){let e=zl(n,this._hostLView),i=Ul(n),r=e[A].data[i+8];return new qi$1(r,e)}else return new qi$1(null,this._hostLView)}clear(){for(;this.length>0;)this.remove(this.length-1);}get(n){let e=nb(this._lContainer);return e!==null&&e[n]||null}get length(){return this._lContainer.length-Ve}createEmbeddedView(n,e,i){let r,o;typeof i=="number"?r=i:i!=null&&(r=i.index,o=i.injector);let s=ql(this._lContainer,n.ssrId),a=n.createEmbeddedViewImpl(e||{},o,s);return this.insertImpl(a,r,To(this._hostTNode,s)),a}createComponent(n,e,i,r,o,s,a){let c,l=e||{};c=l.index,i=l.injector,r=l.projectableNodes,o=l.environmentInjector||l.ngModuleRef,s=l.directives,a=l.bindings;let u=new Vr$1(si$1(n)),f=i||this.parentInjector;if(!o&&u.ngModule==null){let Y=this.parentInjector.get(we,null);Y&&(o=Y);}let h=si$1(u.componentType??{}),p=ql(this._lContainer,h?.id??null),v=null,_=u.create(f,r,v,o,s,a);return this.insertImpl(_.hostView,c,To(this._hostTNode,p)),_}insert(n,e){return this.insertImpl(n,e,true)}insertImpl(n,e,i){let r=n._lView;if(ry(r)){let a=this.indexOf(n);if(a!==-1)this.detach(a);else {let c=r[it$1],l=new t(c,c[vt],c[it$1]);l.detach(l.indexOf(n));}}let o=this._adjustIndex(e),s=this._lContainer;return sa(s,r,o,i),n.attachToViewContainerRef(),ch($h(s),o,n),n}move(n,e){return this.insert(n,e)}indexOf(n){let e=nb(this._lContainer);return e!==null?e.indexOf(n):-1}remove(n){let e=this._adjustIndex(n,-1),i=Zs(this._lContainer,e);i&&(Os($h(this._lContainer),e),fd(i[A],i));}detach(n){let e=this._adjustIndex(n,-1),i=Zs(this._lContainer,e);return i&&Os($h(this._lContainer),e)!=null?new Zi$1(i):null}_adjustIndex(n,e=0){return n??this.length+e}};function nb(t){return t[Ls]}function $h(t){return t[Ls]||(t[Ls]=[])}function BD(t,n){let e,i=n[t.index];return Yt$1(i)?e=i:(e=SD(i,n,null,t),n[t.index]=e,Zp(n,e)),Ok(e,n,t,i),new mp(e,t,n)}function Nk(t,n){let e=t[xe$1],i=e.createComment(""),r=Qt$1(n,t),o=e.parentNode(r);return Wl(e,o,i,e.nextSibling(r),false),i}var Ok=Lk;function Lk(t,n,e,i){if(t[$i$1])return;let r;e.type&8?r=Zt$1(i):r=Nk(n,e),t[$i$1]=r;}var gp=class t{queryList;matches=null;constructor(n){this.queryList=n;}clone(){return new t(this.queryList)}setDirty(){this.queryList.setDirty();}},vp=class t{queries;constructor(n=[]){this.queries=n;}createEmbeddedView(n){let e=n.queries;if(e!==null){let i=n.contentQueries!==null?n.contentQueries[0]:e.length,r=[];for(let o=0;o<i;o++){let s=e.getByIndex(o),a=this.queries[s.indexInDeclarationView];r.push(a.clone());}return new t(r)}return null}insertView(n){this.dirtyQueriesWithMatches(n);}detachView(n){this.dirtyQueriesWithMatches(n);}finishViewCreation(n){this.dirtyQueriesWithMatches(n);}dirtyQueriesWithMatches(n){for(let e=0;e<this.queries.length;e++)gm(n,e).matches!==null&&this.queries[e].setDirty();}},Jl=class{flags;read;predicate;constructor(n,e,i=null){this.flags=e,this.read=i,typeof n=="string"?this.predicate=Uk(n):this.predicate=n;}},_p=class t{queries;constructor(n=[]){this.queries=n;}elementStart(n,e){for(let i=0;i<this.queries.length;i++)this.queries[i].elementStart(n,e);}elementEnd(n){for(let e=0;e<this.queries.length;e++)this.queries[e].elementEnd(n);}embeddedTView(n){let e=null;for(let i=0;i<this.length;i++){let r=e!==null?e.length:0,o=this.getByIndex(i).embeddedTView(n,r);o&&(o.indexInDeclarationView=i,e!==null?e.push(o):e=[o]);}return e!==null?new t(e):null}template(n,e){for(let i=0;i<this.queries.length;i++)this.queries[i].template(n,e);}getByIndex(n){return this.queries[n]}get length(){return this.queries.length}track(n){this.queries.push(n);}},yp=class t{metadata;matches=null;indexInDeclarationView=-1;crossesNgTemplate=false;_declarationNodeIndex;_appliesToNextNode=true;constructor(n,e=-1){this.metadata=n,this._declarationNodeIndex=e;}elementStart(n,e){this.isApplyingToNode(e)&&this.matchTNode(n,e);}elementEnd(n){this._declarationNodeIndex===n.index&&(this._appliesToNextNode=false);}template(n,e){this.elementStart(n,e);}embeddedTView(n,e){return this.isApplyingToNode(n)?(this.crossesNgTemplate=true,this.addMatch(-n.index,e),new t(this.metadata)):null}isApplyingToNode(n){if(this._appliesToNextNode&&(this.metadata.flags&1)!==1){let e=this._declarationNodeIndex,i=n.parent;for(;i!==null&&i.type&8&&i.index!==e;)i=i.parent;return e===(i!==null?i.index:-1)}return this._appliesToNextNode}matchTNode(n,e){let i=this.metadata.predicate;if(Array.isArray(i))for(let r=0;r<i.length;r++){let o=i[r];this.matchTNodeWithReadOption(n,e,Vk(e,o)),this.matchTNodeWithReadOption(n,e,jl(e,n,o,false,false));}else i===St$1?e.type&4&&this.matchTNodeWithReadOption(n,e,-1):this.matchTNodeWithReadOption(n,e,jl(e,n,i,false,false));}matchTNodeWithReadOption(n,e,i){if(i!==null){let r=this.metadata.read;if(r!==null)if(r===T||r===_t$1||r===St$1&&e.type&4)this.addMatch(e.index,-2);else {let o=jl(e,n,r,false,false);o!==null&&this.addMatch(e.index,o);}else this.addMatch(e.index,i);}}addMatch(n,e){this.matches===null?this.matches=[n,e]:this.matches.push(n,e);}};function Vk(t,n){let e=t.localNames;if(e!==null){for(let i=0;i<e.length;i+=2)if(e[i]===n)return e[i+1]}return null}function jk(t,n){return t.type&11?Ro(t,n):t.type&4?md(t,n):null}function Bk(t,n,e,i){return e===-1?jk(n,t):e===-2?Hk(t,n,i):Ws(t,t[A],e,n)}function Hk(t,n,e){if(e===T)return Ro(n,t);if(e===St$1)return md(n,t);if(e===_t$1)return BD(n,t)}function HD(t,n,e,i){let r=n[Nn].queries[i];if(r.matches===null){let o=t.data,s=e.matches,a=[];for(let c=0;s!==null&&c<s.length;c+=2){let l=s[c];if(l<0)a.push(null);else {let u=o[l];a.push(Bk(n,u,s[c+1],e.metadata.read));}}r.matches=a;}return r.matches}function bp(t,n,e,i){let r=t.queries.getByIndex(e),o=r.matches;if(o!==null){let s=HD(t,n,r,e);for(let a=0;a<o.length;a+=2){let c=o[a];if(c>0)i.push(s[a/2]);else {let l=o[a+1],u=n[-c];for(let f=Ve;f<u.length;f++){let h=u[f];h[zi$1]===h[it$1]&&bp(h[A],h,l,i);}if(u[kr$1]!==null){let f=u[kr$1];for(let h=0;h<f.length;h++){let p=f[h];bp(p[A],p,l,i);}}}}}return i}function mm(t,n){return t[Nn].queries[n].queryList}function UD(t,n,e){let i=new pn((e&4)===4);return ay(t,n,i,i.destroy),(n[Nn]??=new vp).queries.push(new gp(i))-1}function zD(t,n,e){let i=Te();return i.firstCreatePass&&(GD(i,new Jl(t,n,e),-1),(n&2)===2&&(i.staticViewQueries=true)),UD(i,j(),n)}function $D(t,n,e,i){let r=Te();if(r.firstCreatePass){let o=We();GD(r,new Jl(n,e,i),o.index),zk(r,t),(e&2)===2&&(r.staticContentQueries=true);}return UD(r,j(),e)}function Uk(t){return t.split(",").map(n=>n.trim())}function GD(t,n,e){t.queries===null&&(t.queries=new _p),t.queries.track(new yp(n,e));}function zk(t,n){let e=t.contentQueries||(t.contentQueries=[]),i=e.length?e[e.length-1]:-1;n!==i&&e.push(t.queries.length-1,n);}function gm(t,n){return t.queries.getByIndex(n)}function WD(t,n){let e=t[A],i=gm(e,n);return i.crossesNgTemplate?bp(e,t,n,[]):HD(e,t,i,n)}function qD(t,n,e){let i,r=ms(()=>{i._dirtyCounter();let o=$k(i,t);if(n&&o===void 0)throw new y(-951,false);return o});return i=r[Ue],i._dirtyCounter=ie(0),i._flatValue=void 0,r}function vm(t){return qD(true,false)}function _m(t){return qD(true,true)}function YD(t,n){let e=t[Ue];e._lView=j(),e._queryIndex=n,e._queryList=mm(e._lView,n),e._queryList.onDirty(()=>e._dirtyCounter.update(i=>i+1));}function $k(t,n){let e=t._lView,i=t._queryIndex;if(e===void 0||i===void 0||e[Q]&4)return n?void 0:mt$1;let r=mm(e,i),o=WD(e,i);return r.reset(o,Nb),n?r.first:r._changesDetected||t._flatValue===void 0?t._flatValue=r.toArray():t._flatValue}function fi$1(t){return !!t&&typeof t.then=="function"}function gd(t){return !!t&&typeof t.subscribe=="function"}var Bn=class{},vd=class{};var Qs=class extends Bn{ngModuleType;_parent;_bootstrapComponents=[];_r3Injector;instance;destroyCbs=[];constructor(n,e,i,r=true){super(),this.ngModuleType=n,this._parent=e;let o=U_(n);this._bootstrapComponents=AM(o.bootstrap),this._r3Injector=Ph(n,e,[{provide:Bn,useValue:this},...i],As(n),new Set(["environment"])),r&&this.resolveInjectorInitializers();}resolveInjectorInitializers(){this._r3Injector.resolveInjectorInitializers(),this.instance=this._r3Injector.get(this.ngModuleType);}get injector(){return this._r3Injector}destroy(){let n=this._r3Injector;!n.destroyed&&n.destroy(),this.destroyCbs.forEach(e=>e()),this.destroyCbs=null;}onDestroy(n){this.destroyCbs.push(n);}},Ks=class extends vd{moduleType;constructor(n){super(),this.moduleType=n;}create(n){return new Qs(this.moduleType,n,[])}};function ZD(t,n,e){return new Qs(t,n,e,false)}var ed=class extends Bn{injector;instance=null;constructor(n){super();let e=new Cr$1([...n.providers,{provide:Bn,useValue:this}],n.parent||po(),n.debugName,new Set(["environment"]));this.injector=e,n.runEnvironmentInitializers&&e.resolveInjectorInitializers();}destroy(){this.injector.destroy();}onDestroy(n){this.injector.onDestroy(n);}};function No(t,n,e=null){return new ed({providers:t,parent:n,debugName:e,runEnvironmentInitializers:true}).injector}var Gk=(()=>{class t{_injector;cachedInjectors=new Map;constructor(e){this._injector=e;}getOrCreateStandaloneInjector(e){if(!e.standalone)return null;if(!this.cachedInjectors.has(e)){let i=dh(false,e.type),r=i.length>0?No([i],this._injector,""):null;this.cachedInjectors.set(e,r);}return this.cachedInjectors.get(e)}ngOnDestroy(){try{for(let e of this.cachedInjectors.values())e!==null&&e.destroy();}finally{this.cachedInjectors.clear();}}static \u0275prov=N({token:t,providedIn:"environment",factory:()=>new t(E(we))})}return t})();function Z$1(t){return ea(()=>{let n=QD(t),e=B(g({},n),{decls:t.decls,vars:t.vars,template:t.template,consts:t.consts||null,ngContentSelectors:t.ngContentSelectors,onPush:t.changeDetection!==Op.Eager,directiveDefs:null,pipeDefs:null,dependencies:n.standalone&&t.dependencies||null,getStandaloneInjector:n.standalone?r=>r.get(Gk).getOrCreateStandaloneInjector(e):null,getExternalStyles:null,signals:t.signals??false,data:t.data||{},encapsulation:t.encapsulation||mn.Emulated,styles:t.styles||mt$1,_:null,schemas:t.schemas||null,tView:null,id:""});n.standalone&&Jt$1("NgStandalone"),KD(e);let i=t.dependencies;return e.directiveDefs=ib(i,Wk),e.pipeDefs=ib(i,z_),e.id=Zk(e),e})}function Wk(t){return si$1(t)||sl(t)}function M(t){return ea(()=>({type:t.type,bootstrap:t.bootstrap||mt$1,declarations:t.declarations||mt$1,imports:t.imports||mt$1,exports:t.exports||mt$1,transitiveCompileScopes:null,schemas:t.schemas||null,id:t.id||null}))}function qk(t,n){if(t==null)return Bi$1;let e={};for(let i in t)if(t.hasOwnProperty(i)){let r=t[i],o,s,a,c;Array.isArray(r)?(a=r[0],o=r[1],s=r[2]??o,c=r[3]||null):(o=r,s=r,a=cd.None,c=null),e[o]=[i,a,c],n[o]=s;}return e}function Yk(t){if(t==null)return Bi$1;let n={};for(let e in t)t.hasOwnProperty(e)&&(n[t[e]]=e);return n}function C(t){return ea(()=>{let n=QD(t);return KD(n),n})}function ca(t){return {type:t.type,name:t.name,factory:null,pure:t.pure!==false,standalone:t.standalone??true,onDestroy:t.type.prototype.ngOnDestroy||null}}function QD(t){let n={};return {type:t.type,providersResolver:null,viewProvidersResolver:null,factory:null,hostBindings:t.hostBindings||null,hostVars:t.hostVars||0,hostAttrs:t.hostAttrs||null,contentQueries:t.contentQueries||null,declaredInputs:n,inputConfig:t.inputs||Bi$1,exportAs:t.exportAs||null,standalone:t.standalone??true,signals:t.signals===true,selectors:t.selectors||mt$1,viewQuery:t.viewQuery||null,features:t.features||null,setInput:null,resolveHostDirectives:null,hostDirectives:null,controlDef:null,signalFormsInputPresence:null,inputs:qk(t.inputs,n),outputs:Yk(t.outputs),debugInfo:null}}function KD(t){t.features?.forEach(n=>n(t));}function ib(t,n){return t?()=>{let e=typeof t=="function"?t():t,i=[];for(let r of e){let o=n(r);o!==null&&i.push(o);}return i}:null}function Zk(t){let n=0,e=typeof t.consts=="function"?"":t.consts,i=[t.selectors,t.ngContentSelectors,t.hostVars,t.hostAttrs,e,t.vars,t.decls,t.encapsulation,t.standalone,t.signals,t.exportAs,JSON.stringify(t.inputs),JSON.stringify(t.outputs),Object.getOwnPropertyNames(t.type.prototype),!!t.contentQueries,!!t.viewQuery];for(let o of i.join("|"))n=Math.imul(31,n)+o.charCodeAt(0)<<0;return n+=2147483648,"c"+n}var ym=new m$1("");function _d(t){return Ui$1([{provide:ym,multi:true,useValue:t}])}var bm=(()=>{class t{resolve;reject;initialized=false;done=false;donePromise=new Promise((e,i)=>{this.resolve=e,this.reject=i;});appInits=d(ym,{optional:true})??[];injector=d(R);constructor(){}runInitializers(){if(this.initialized)return;let e=[];for(let r of this.appInits){let o=rt$1(this.injector,r);if(fi$1(o))e.push(o);else if(gd(o)){let s=new Promise((a,c)=>{o.subscribe({complete:a,error:c});});e.push(s);}}let i=()=>{this.done=true,this.resolve();};Promise.all(e).then(()=>{i();}).catch(r=>{this.reject(r);}),e.length===0&&i(),this.initialized=true;}static \u0275fac=function(i){return new(i||t)};static \u0275prov=D({token:t,factory:t.\u0275fac})}return t})();function yd(t){return n=>{n.controlDef={create:(e,i)=>{e?.\u0275ngControlCreate(i);},update:(e,i)=>{e?.\u0275ngControlUpdate?.(i);},passThroughInput:t};}}function wm(t){let n=e=>{let i=Array.isArray(t);e.hostDirectives===null?(e.resolveHostDirectives=Xk,e.hostDirectives=i?t.map(wp):[t]):i?e.hostDirectives.unshift(...t.map(wp)):e.hostDirectives.unshift(t);};return n.ngInherit=true,n}function Xk(t){let n=[],e=false,i=null,r=null;for(let o=0;o<t.length;o++){let s=t[o];if(s.hostDirectives!==null){let a=n.length;i??=new Map,r??=new Map,JD(s,n,i,t),r.set(s,[a,n.length-1]);}o===0&&cn(s)&&(e=true,n.push(s));}for(let o=e?1:0;o<t.length;o++)n.push(t[o]);return i!==null&&i.forEach((o,s)=>{Jk(s.declaredInputs,o.inputs);}),[n,i,r]}function JD(t,n,e,i){if(t.hostDirectives!==null)for(let r of t.hostDirectives)if(typeof r=="function"){let o=r();for(let s of o)rb(wp(s),n,e,i);}else rb(r,n,e,i);}function rb(t,n,e,i){let r=sl(t.directive);if(JD(r,n,e,i),e.has(r)){let o=e.get(r);ob(o,t.inputs,"input"),ob(o,t.outputs,"output");}else i.includes(r)||(e.set(r,t),n.push(r));}function ob(t,n,e){let i=e==="input"?t.inputs:t.outputs;Object.keys(n).forEach(r=>{let o=n[r];(!i.hasOwnProperty(r)||i[r]===o)&&(i[r]=o);});}function wp(t){return typeof t=="function"?{directive:nt$1(t),inputs:{},outputs:{}}:{directive:nt$1(t.directive),inputs:sb(t.inputs),outputs:sb(t.outputs)}}function sb(t){let n={};if(t!==void 0&&t.length>0)for(let e=0;e<t.length;e+=2)n[t[e]]=t[e+1];return n}function Jk(t,n){for(let e in n)if(n.hasOwnProperty(e)){let i=n[e],r=t[e];t[i]=r;}}function eR(t){return Object.getPrototypeOf(t.prototype).constructor}function re$1(t){let n=eR(t.type),e=true,i=[t];for(;n;){let r;if(cn(t))r=n.\u0275cmp||n.\u0275dir;else {if(n.\u0275cmp)throw new y(903,false);r=n.\u0275dir;}if(r){if(e){i.push(r);let s=t;s.inputs=Gh(t.inputs),s.declaredInputs=Gh(t.declaredInputs),s.outputs=Gh(t.outputs);let a=r.hostBindings;a&&oR(t,a);let c=r.viewQuery,l=r.contentQueries;if(c&&iR(t,c),l&&rR(t,l),tR(t,r),H_(t.outputs,r.outputs),cn(r)&&r.data.animation){let u=t.data;u.animation=(u.animation||[]).concat(r.data.animation);}}let o=r.features;if(o)for(let s=0;s<o.length;s++){let a=o[s];a&&a.ngInherit&&a(t),a===re$1&&(e=false);}}n=Object.getPrototypeOf(n);}nR(i);}function tR(t,n){for(let e in n.inputs){if(!n.inputs.hasOwnProperty(e)||t.inputs.hasOwnProperty(e))continue;let i=n.inputs[e];i!==void 0&&(t.inputs[e]=i,t.declaredInputs[e]=n.declaredInputs[e]);}}function nR(t){let n=0,e=null;for(let i=t.length-1;i>=0;i--){let r=t[i];r.hostVars=n+=r.hostVars,r.hostAttrs=So(r.hostAttrs,e=So(e,r.hostAttrs));}}function Gh(t){return t===Bi$1?{}:t===mt$1?[]:t}function iR(t,n){let e=t.viewQuery;e?t.viewQuery=(i,r)=>{n(i,r),e(i,r);}:t.viewQuery=n;}function rR(t,n){let e=t.contentQueries;e?t.contentQueries=(i,r,o)=>{n(i,r,o),e(i,r,o);}:t.contentQueries=n;}function oR(t,n){let e=t.hostBindings;e?t.hostBindings=(i,r)=>{n(i,r),e(i,r);}:t.hostBindings=n;}function ew(t,n,e,i,r,o,s,a){if(e.firstCreatePass){t.mergedAttrs=So(t.mergedAttrs,t.attrs);let u=t.tView=qp(2,t,r,o,s,e.directiveRegistry,e.pipeRegistry,null,e.schemas,e.consts,null);e.queries!==null&&(e.queries.template(e,t),u.queries=e.queries.embeddedTView(t));}a&&(t.flags|=a),yo(t,false);let c=aR(e,n);Il()&&tm(e,n,c,t),Mo(c,n);let l=SD(c,n,c,t);n[i+Oe]=l,Zp(n,l);}function sR(t,n,e,i,r,o,s,a,c,l,u){let f=e+Oe,h;return n.firstCreatePass?(h=Ao(n,f,4,s||null,a||null),PD(n,t,h,Xt$1(n.consts,l),im),bb(n,h)):h=n.data[f],ew(h,t,n,e,i,r,o,c),vo(h)&&pd(n,t,h),l!=null&&ra(t,h,u),h}function Xs(t,n,e,i,r,o,s,a,c,l,u){let f=e+Oe,h;if(n.firstCreatePass){if(h=Ao(n,f,4,s||null,a||null),l!=null){let p=Xt$1(n.consts,l);h.localNames=[];for(let v=0;v<p.length;v+=2)h.localNames.push(p[v],-1);}}else h=n.data[f];return ew(h,t,n,e,i,r,o,c),l!=null&&ra(t,h,u),h}function dt$1(t,n,e,i,r,o,s,a){let c=j(),l=Te(),u=Xt$1(l.consts,o);return sR(c,l,t,n,e,i,r,u,void 0,s,a),dt$1}var aR=cR;function cR(t,n,e,i){return Hs(true),n[xe$1].createComment("")}var bd=(()=>{class t{log(e){console.log(e);}warn(e){console.warn(e);}static \u0275fac=function(i){return new(i||t)};static \u0275prov=N({token:t,factory:t.\u0275fac,providedIn:"platform"})}return t})();var Dd=new m$1(""),Oo=new m$1(""),Cm=new m$1("USE_PENDING_TASKS",{providedIn:"root",factory:()=>typeof Zone>"u"}),la=(()=>{class t{_ngZone;registry;_isZoneStable=true;_callbacks=[];_taskTrackingZone=null;_destroyRef;pendingTasksInternal=d(dn);_usePendingTasks=d(Cm);constructor(e,i,r){this._ngZone=e,this.registry=i,hh()&&(this._destroyRef=d(ot$1,{optional:true})??void 0),Em||(tw(r),r.addToWindow(i)),this._watchAngularEvents(),e.run(()=>{this._taskTrackingZone=typeof Zone>"u"?null:Zone.current.get("TaskTrackingZone");});}_watchAngularEvents(){let e=this._ngZone.onUnstable.subscribe({next:()=>{this._isZoneStable=false;}}),i,r;this._ngZone.runOutsideAngular(()=>{this._usePendingTasks&&(i=this.pendingTasksInternal.hasPendingTasksObservable.subscribe(()=>{this.isStable()&&this._ngZone.runOutsideAngular(()=>{this._runCallbacksIfReady();});})),r=this._ngZone.onStable.subscribe({next:()=>{w.assertNotInAngularZone(),queueMicrotask(()=>{this._isZoneStable=true,this._runCallbacksIfReady();});}});}),this._destroyRef?.onDestroy(()=>{e.unsubscribe(),i?.unsubscribe(),r.unsubscribe();});}isStable(){return this._isZoneStable&&!this._ngZone.hasPendingMacrotasks&&(!this._usePendingTasks||!this.pendingTasksInternal.hasPendingTasks)}_runCallbacksIfReady(){if(this.isStable())queueMicrotask(()=>{for(;this._callbacks.length!==0;){let e=this._callbacks.pop();clearTimeout(e.timeoutId),e.doneCb();}});else {let e=this.getPendingTasks();this._callbacks=this._callbacks.filter(i=>i.updateCb&&i.updateCb(e)?(clearTimeout(i.timeoutId),false):true);}}getPendingTasks(){return this._taskTrackingZone?this._taskTrackingZone.macroTasks.map(e=>({source:e.source,creationLocation:e.creationLocation,data:e.data})):[]}addCallback(e,i,r){let o=-1;i&&i>0&&(o=setTimeout(()=>{this._callbacks=this._callbacks.filter(s=>s.timeoutId!==o),e();},i)),this._callbacks.push({doneCb:e,timeoutId:o,updateCb:r});}whenStable(e,i,r){if(r&&!this._taskTrackingZone)throw new Error('Task tracking zone is required when passing an update callback to whenStable(). Is "zone.js/plugins/task-tracking" loaded?');this.addCallback(e,i,r),this._runCallbacksIfReady();}registerApplication(e){this.registry.registerApplication(e,this);}unregisterApplication(e){this.registry.unregisterApplication(e);}findProviders(e,i,r){return []}static \u0275fac=function(i){return new(i||t)(E(w),E(da),E(Oo))};static \u0275prov=N({token:t,factory:t.\u0275fac})}return t})(),da=(()=>{class t{_applications=new Map;registerApplication(e,i){this._applications.set(e,i);}unregisterApplication(e){this._applications.delete(e);}unregisterAllApplications(){this._applications.clear();}getTestability(e){return this._applications.get(e)||null}getAllTestabilities(){return Array.from(this._applications.values())}getAllRootElements(){return Array.from(this._applications.keys())}findTestabilityInTree(e,i=true){return Em?.findTestabilityInTree(this,e,i)??null}static \u0275fac=function(i){return new(i||t)};static \u0275prov=N({token:t,factory:t.\u0275fac,providedIn:"platform"})}return t})();function tw(t){Em=t;}var Em,ua=new m$1("");function nw(){xf(()=>{let t="";throw new y(600,t)});}var lR=10;function xm(t,n){return Array.isArray(n)?n.reduce(xm,t):g(g({},t),n)}var ut$1=(()=>{class t{_runningTick=false;_destroyed=false;_destroyListeners=[];_views=[];internalErrorHandler=d(kt$1);afterRenderManager=d(dd);zonelessEnabled=d(Co);rootEffectScheduler=d(kl);dirtyFlags=0;tracingSnapshot=null;allTestViews=new Set;autoDetectTestViews=new Set;includeAllTestViews=false;afterTick=new b;get allViews(){return [...(this.includeAllTestViews?this.allTestViews:this.autoDetectTestViews).keys(),...this._views]}get destroyed(){return this._destroyed}componentTypes=[];components=[];internalPendingTask=d(dn);get isStable(){return this.internalPendingTask.hasPendingTasksObservable.pipe(oe(e=>!e))}constructor(){d(gn,{optional:true});}whenStable(){let e;return new Promise(i=>{e=this.isStable.subscribe({next:r=>{r&&i();}});}).finally(()=>{e.unsubscribe();})}_injector=d(we);_rendererFactory=null;get injector(){return this._injector}bootstrap(e,i){return this.bootstrapImpl(e,i)}bootstrapImpl(e,i,r=R.NULL){return this._injector.get(w).run(()=>{if(Me$1(ve.BootstrapComponentStart),!this._injector.get(bm).done){let Y="";throw new y(405,Y)}let a=si$1(e),c=this._injector.get(Bn),l=new Vr$1(a,c);this.componentTypes.push(e);let{hostElement:u,directives:f,bindings:h}=dR(i),p=u||l.selector,v=l.create(r,[],p,c.injector,f,h),_=v.location.nativeElement,x=v.injector.get(Dd,null);return x?.registerApplication(_),v.onDestroy(()=>{this.detachView(v.hostView),Gs(this.components,v),x?.unregisterApplication(_);}),this._loadComponent(v),Me$1(ve.BootstrapComponentEnd,v),v})}tick(){this.zonelessEnabled||(this.dirtyFlags|=1),this._tick();}_tick(){Me$1(ve.ChangeDetectionStart),this.tracingSnapshot!==null?this.tracingSnapshot.run(ld.CHANGE_DETECTION,this.tickImpl):this.tickImpl();}tickImpl=()=>{if(this._runningTick)throw Me$1(ve.ChangeDetectionEnd),new y(101,false);let e=P(null);try{this._runningTick=!0,this.synchronize();}finally{this._runningTick=false,this.tracingSnapshot?.dispose(),this.tracingSnapshot=null,P(e),this.afterTick.next(),Me$1(ve.ChangeDetectionEnd);}};synchronize(){this._rendererFactory===null&&!this._injector.destroyed&&(this._rendererFactory=this._injector.get(Je$1,null,{optional:true}));let e=0;for(;this.dirtyFlags!==0&&e++<lR;){Me$1(ve.ChangeDetectionSyncStart);try{this.synchronizeOnce();}finally{Me$1(ve.ChangeDetectionSyncEnd);}}}synchronizeOnce(){this.dirtyFlags&16&&(this.dirtyFlags&=-17,this.rootEffectScheduler.flush());let e=false;if(this.dirtyFlags&7){let i=!!(this.dirtyFlags&1);this.dirtyFlags&=-8,this.dirtyFlags|=8;for(let{_lView:r}of this.allViews){if(!i&&!js(r))continue;let o=i&&!this.zonelessEnabled?0:1;CD(r,o),e=true;}if(this.dirtyFlags&=-5,this.syncDirtyFlagsWithViews(),this.dirtyFlags&23)return}e||(this._rendererFactory?.begin?.(),this._rendererFactory?.end?.()),this.dirtyFlags&8&&(this.dirtyFlags&=-9,this.afterRenderManager.execute()),this.syncDirtyFlagsWithViews();}syncDirtyFlagsWithViews(){if(this.allViews.some(({_lView:e})=>js(e))){this.dirtyFlags|=2;return}else this.dirtyFlags&=-8;}attachView(e){let i=e;this._views.push(i),i.attachToAppRef(this);}detachView(e){let i=e;Gs(this._views,i),i.detachFromAppRef();}_loadComponent(e){this.attachView(e.hostView);try{this.tick();}catch(r){this.internalErrorHandler(r);}this.components.push(e),this._injector.get(ua,[]).forEach(r=>r(e));}ngOnDestroy(){if(!this._destroyed)try{this._destroyListeners.forEach(e=>e()),this._views.slice().forEach(e=>e.destroy());}finally{this._destroyed=true,this._views=[],this._destroyListeners=[];}}onDestroy(e){return this._destroyListeners.push(e),()=>Gs(this._destroyListeners,e)}destroy(){if(this._destroyed)throw new y(406,false);let e=this._injector;e.destroy&&!e.destroyed&&e.destroy();}get viewCount(){return this._views.length}static \u0275fac=function(i){return new(i||t)};static \u0275prov=D({token:t,factory:t.\u0275fac})}return t})();function dR(t){return t===void 0||typeof t=="string"||t instanceof Element?{hostElement:t}:t}function Gs(t,n){let e=t.indexOf(n);e>-1&&t.splice(e,1);}function K(t,n,e,i){let r=j(),o=Gi$1();if(jt$1(r,o,n)){Te();let a=bo();xT(a,r,t,n,e,i);}return K}var Cp=class{destroy(n){}updateValue(n,e){}swap(n,e){let i=Math.min(n,e),r=Math.max(n,e),o=this.detach(r);if(r-i>1){let s=this.detach(i);this.attach(i,o),this.attach(r,s);}else this.attach(i,o);}move(n,e){this.attach(e,this.detach(n));}};function Wh(t,n,e,i,r){return t===e&&Object.is(n,i)?1:Object.is(r(t,n),r(e,i))?-1:0}function uR(t,n,e,i){let r,o,s=0,a=t.length-1;if(Array.isArray(n)){P(i);let l=n.length-1;for(P(null);s<=a&&s<=l;){let u=t.at(s),f=n[s],h=Wh(s,u,s,f,e);if(h!==0){h<0&&t.updateValue(s,f),s++;continue}let p=t.at(a),v=n[l],_=Wh(a,p,l,v,e);if(_!==0){_<0&&t.updateValue(a,v),a--,l--;continue}let x=e(s,u),Y=e(a,p),$=e(s,f);if(Object.is($,Y)){let te=e(l,v);Object.is(te,x)?(t.swap(s,a),t.updateValue(a,v),l--,a--):t.move(a,s),t.updateValue(s,f),s++;continue}if(r??=new td,o??=cb(t,s,a,e),Ep(t,r,s,$))t.updateValue(s,f),s++,a++;else if(o.has($))r.set(x,t.detach(s)),a--;else {let te=t.create(s,n[s]);t.attach(s,te),s++,a++;}}for(;s<=l;)ab(t,r,e,s,n[s]),s++;}else if(n!=null){P(i);let l=n[Symbol.iterator]();P(null);let u=l.next();for(;!u.done&&s<=a;){let f=t.at(s),h=u.value,p=Wh(s,f,s,h,e);if(p!==0)p<0&&t.updateValue(s,h),s++,u=l.next();else {r??=new td,o??=cb(t,s,a,e);let v=e(s,h);if(Ep(t,r,s,v))t.updateValue(s,h),s++,a++,u=l.next();else if(!o.has(v))t.attach(s,t.create(s,h)),s++,a++,u=l.next();else {let _=e(s,f);r.set(_,t.detach(s)),a--;}}}for(;!u.done;)ab(t,r,e,t.length,u.value),u=l.next();}for(;s<=a;)t.destroy(t.detach(a--));r?.forEach(l=>{t.destroy(l);});}function Ep(t,n,e,i){return n!==void 0&&n.has(i)?(t.attach(e,n.get(i)),n.delete(i),true):false}function ab(t,n,e,i,r){if(Ep(t,n,i,e(i,r)))t.updateValue(i,r);else {let o=t.create(i,r);t.attach(i,o);}}function cb(t,n,e,i){let r=new Set;for(let o=n;o<=e;o++)r.add(i(o,t.at(o)));return r}var td=class{kvMap=new Map;_vMap=void 0;has(n){return this.kvMap.has(n)}delete(n){if(!this.has(n))return  false;let e=this.kvMap.get(n);return this._vMap!==void 0&&this._vMap.has(e)?(this.kvMap.set(n,this._vMap.get(e)),this._vMap.delete(e)):this.kvMap.delete(n),true}get(n){return this.kvMap.get(n)}set(n,e){if(this.kvMap.has(n)){let i=this.kvMap.get(n);this._vMap===void 0&&(this._vMap=new Map);let r=this._vMap;for(;r.has(i);)i=r.get(i);r.set(i,e);}else this.kvMap.set(n,e);}forEach(n){for(let[e,i]of this.kvMap)if(n(i,e),this._vMap!==void 0){let r=this._vMap;for(;r.has(i);)i=r.get(i),n(i,e);}}};function Ce$1(t,n,e,i,r,o,s,a){Jt$1("NgControlFlow");let c=j(),l=Te(),u=Xt$1(l.consts,o);return Xs(c,l,t,n,e,i,r,u,256,s,a),Im}function Im(t,n,e,i,r,o,s,a){Jt$1("NgControlFlow");let c=j(),l=Te(),u=Xt$1(l.consts,o);return Xs(c,l,t,n,e,i,r,u,512,s,a),Im}function Ee(t,n){Jt$1("NgControlFlow");let e=j(),i=Gi$1(),r=e[i]!==Rt$1?e[i]:-1,o=r!==-1?nd(e,Oe+r):void 0,s=0;if(jt$1(e,i,t)){let a=P(null);try{if(o!==void 0&&TD(o,s),t!==-1){let c=Oe+t,l=nd(e,c),u=Mp(e[A],c),f=RD(l,u,e),h=oa(e,u,n,{dehydratedView:f});sa(l,h,s,To(u,f));}}finally{P(a);}}else if(o!==void 0){let a=MD(o,s);a!==void 0&&(a[Ge]=n);}}var xp=class{lContainer;$implicit;$index;constructor(n,e,i){this.lContainer=n,this.$implicit=e,this.$index=i;}get $count(){return this.lContainer.length-Ve}};function fR(t,n){return n}var Ip=class{hasEmptyBlock;trackByFn;liveCollection;constructor(n,e,i){this.hasEmptyBlock=n,this.trackByFn=e,this.liveCollection=i;}};function hR(t,n,e,i,r,o,s,a,c,l,u,f,h){Jt$1("NgControlFlow");let p=j(),v=Te(),_=c!==void 0,x=j(),Y=s,$=new Ip(_,Y);x[Oe+t]=$,Xs(p,v,t+1,n,e,i,r,Xt$1(v.consts,o),256);}var Sp=class extends Cp{lContainer;hostLView;templateTNode;operationsCounter=void 0;needsIndexUpdate=false;constructor(n,e,i){super(),this.lContainer=n,this.hostLView=e,this.templateTNode=i;}get length(){return this.lContainer.length-Ve}at(n){return this.getLView(n)[Ge].$implicit}attach(n,e){let i=e[Ir$1];this.needsIndexUpdate||=n!==this.length,sa(this.lContainer,e,n,To(this.templateTNode,i)),mR(this.lContainer,n);}detach(n){return this.needsIndexUpdate||=n!==this.length-1,gR(this.lContainer,n),vR(this.lContainer,n)}create(n,e){let i=ql(this.lContainer,this.templateTNode.tView.ssrId);return oa(this.hostLView,this.templateTNode,new xp(this.lContainer,e,n),{dehydratedView:i})}destroy(n){fd(n[A],n);}updateValue(n,e){this.getLView(n)[Ge].$implicit=e;}reset(){this.needsIndexUpdate=false;}updateIndexes(){if(this.needsIndexUpdate)for(let n=0;n<this.length;n++)this.getLView(n)[Ge].$index=n;}getLView(n){return _R(this.lContainer,n)}};function pR(t){let n=P(null),e=Pn();try{let i=j(),r=i[A],o=i[e],s=e+1,a=nd(i,s);if(o.liveCollection===void 0){let l=Mp(r,s);o.liveCollection=new Sp(a,i,l);}else o.liveCollection.reset();let c=o.liveCollection;if(uR(c,t,o.trackByFn,n),c.updateIndexes(),o.hasEmptyBlock){let l=Gi$1(),u=c.length===0;if(jt$1(i,l,u)){let f=e+2,h=nd(i,f);if(u){let p=Mp(r,f),v=RD(h,p,i),_=oa(i,p,void 0,{dehydratedView:v});sa(h,_,0,To(p,v));}else r.firstUpdatePass&&QT(h),TD(h,0);}}}finally{P(n);}}function nd(t,n){return t[n]}function mR(t,n){if(t.length<=Ve)return;let e=Ve+n,i=t[e],r=i?i[Fn]:void 0;if(i&&r&&r.detachedLeaveAnimationFns&&r.detachedLeaveAnimationFns.length>0){let o=i[An];eT(o,r),Yi$1.delete(i[On]),r.detachedLeaveAnimationFns=void 0;}}function gR(t,n){if(t.length<=Ve)return;let e=Ve+n,i=t[e],r=i?i[Fn]:void 0;r&&r.leave&&r.leave.size>0&&(r.detachedLeaveAnimationFns=[]);}function vR(t,n){return Zs(t,n)}function _R(t,n){return MD(t,n)}function Mp(t,n){return hl(t,n)}function He(t,n,e){let i=j(),r=Gi$1();if(jt$1(i,r,n)){Te();let s=bo();gD(s,i,t,n,i[xe$1],e);}return He}function Tp(t,n,e,i,r){sm(n,t,e,r?"class":"style",i);}function L(t,n,e,i){let r=j(),o=r[A],s=t+Oe,a=o.firstCreatePass?hm(s,r,2,n,im,vl(),e,i):o.data[s];if(ci$1(a)){let c=r[an$1].tracingService;if(c&&c.componentCreate){let l=o.data[a.directiveStart+a.componentOffset];return c.componentCreate(OD(l),()=>(lb(t,n,r,a,i),L))}}return lb(t,n,r,a,i),L}function lb(t,n,e,i,r){if(rm(i,e,t,n,iw),vo(i)){let o=e[A];pd(o,e,i),Vp(o,i,e);}r!=null&&ra(e,i);}function G(){let t=Te(),n=We(),e=om(n);return t.firstCreatePass&&pm(t,e),Sh(e)&&Mh(),xh(),e.classesWithoutHost!=null&&FS(e)&&Tp(t,e,j(),e.classesWithoutHost,true),e.stylesWithoutHost!=null&&PS(e)&&Tp(t,e,j(),e.stylesWithoutHost,false),G}function Fe$1(t,n,e,i){return L(t,n,e,i),G(),Fe$1}function Ye(t,n,e,i){let r=j(),o=r[A],s=t+Oe,a=o.firstCreatePass?Dk(s,o,2,n,e,i):o.data[s];return rm(a,r,t,n,iw),i!=null&&ra(r,a),Ye}function st$1(){let t=We(),n=om(t);return Sh(n)&&Mh(),xh(),st$1}function At(t,n,e,i){return Ye(t,n,e,i),st$1(),At}var iw=(t,n,e,i,r)=>(Hs(true),Xb(n[xe$1],i,Fh()));function fa(t,n,e){let i=j(),r=i[A],o=t+Oe,s=r.firstCreatePass?hm(o,i,8,"ng-container",im,vl(),n,e):r.data[o];if(rm(s,i,t,"ng-container",yR),vo(s)){let a=i[A];pd(a,i,s),Vp(a,s,i);}return e!=null&&ra(i,s),fa}function ha(){let t=Te(),n=We(),e=om(n);return t.firstCreatePass&&pm(t,e),ha}function Qi$1(t,n,e){return fa(t,n,e),ha(),Qi$1}var yR=(t,n,e,i,r)=>(Hs(true),IM(n[xe$1],""));function Sm(){return j()}function yt$1(t,n,e){let i=j(),r=Gi$1();if(jt$1(i,r,n)){Te();let s=bo();vD(s,i,t,n,i[xe$1],e);}return yt$1}var pa="en-US";function rw(t){typeof t=="string"&&(t.toLowerCase().replace(/_/g,"-"));}function pe$1(t,n,e){let i=j(),r=Te(),o=We();return ow(r,i,i[xe$1],o,t,n,e),pe$1}function wd(t,n,e){let i=j(),r=Te(),o=We();return (o.type&3||e)&&fm(o,r,i,e,i[xe$1],t,n,Fr$1(o,i,n)),wd}function ow(t,n,e,i,r,o,s){let a=true,c=null;if((i.type&3||s)&&(c??=Fr$1(i,n,o),fm(i,t,n,s,e,r,o,c)&&(a=false)),a){let l=i.outputs?.[r],u=i.hostDirectiveOutputs?.[r];if(u&&u.length)for(let f=0;f<u.length;f+=2){let h=u[f],p=u[f+1];c??=Fr$1(i,n,o),Zl(i,n,h,p,r,c);}if(l&&l.length)for(let f of l)c??=Fr$1(i,n,o),Zl(i,n,f,r,r,c);}}function ht$1(t=1){return Dy(t)}function DR(t,n){let e=null,i=VM(t);for(let r=0;r<n.length;r++){let o=n[r];if(o==="*"){e=r;continue}if(i===null?oD(t,o,true):HM(i,o))return r}return e}function Pe$1(t){let n=j()[It$1][vt];if(!n.projection){let e=t?t.length:1,i=n.projection=Z_(e,null),r=i.slice(),o=n.child;for(;o!==null;){if(o.type!==128){let s=t?DR(o,t):0;s!==null&&(r[s]?r[s].projectionNext=o:i[s]=o,r[s]=o);}o=o.next;}}}function X$1(t,n=0,e,i,r,o){let s=j(),a=Te(),c=null;let l=Ao(a,Oe+t,16,null,null);l.projection===null&&(l.projection=n),Rh();let f=!s[Ir$1]||Ih();s[It$1][vt].projection[l.projection]===null&&c!==null?wR(s,a,c):f&&!od(l)&&pT(a,s,l);}function wR(t,n,e){let i=Oe+e,r=n.data[i],o=t[i],s=ql(o,r.tView.ssrId),a=oa(t,r,void 0,{dehydratedView:s});sa(o,a,0,To(r,s));}function Nt(t,n,e,i){return $D(t,n,e,i),Nt}function Ze(t,n,e){return zD(t,n,e),Ze}function W$1(t){let n=j(),e=Te(),i=Cl();Bs(i+1);let r=gm(e,i);if(t.dirty&&iy(n)===((r.metadata.flags&2)===2)){if(r.matches===null)t.reset([]);else {let o=WD(n,i);t.reset(o,Nb),t.notifyOnChanges();}return  true}return  false}function q(){return mm(j(),Cl())}function Cd(t,n,e,i,r){return YD(n,$D(t,e,i,r)),Cd}function Ed(t,n,e,i){return YD(t,zD(n,e,i)),Ed}function xd(t=1){Bs(Cl()+t);}function Ki$1(t){let n=uy();return Vs(n,Oe+t)}function Fl(t,n){return t<<17|n<<2}function jr$1(t){return t>>17&32767}function CR(t){return (t&2)==2}function ER(t,n){return t&131071|n<<17}function kp(t){return t|2}function ko(t){return (t&131068)>>2}function qh(t,n){return t&-131069|n<<2}function xR(t){return (t&1)===1}function Rp(t){return t|1}function IR(t,n,e,i,r,o){let s=o?n.classBindings:n.styleBindings,a=jr$1(s),c=ko(s);t[i]=e;let l=false,u;if(Array.isArray(e)){let f=e;u=f[1],(u===null||ho(f,u)>0)&&(l=true);}else u=e;if(r)if(c!==0){let h=jr$1(t[a+1]);t[i+1]=Fl(h,a),h!==0&&(t[h+1]=qh(t[h+1],i)),t[a+1]=ER(t[a+1],i);}else t[i+1]=Fl(a,0),a!==0&&(t[a+1]=qh(t[a+1],i)),a=i;else t[i+1]=Fl(c,0),a===0?a=i:t[c+1]=qh(t[c+1],i),c=i;l&&(t[i+1]=kp(t[i+1])),db(t,u,i,true),db(t,u,i,false),SR(n,u,t,i,o),s=Fl(a,c),o?n.classBindings=s:n.styleBindings=s;}function SR(t,n,e,i,r){let o=r?t.residualClasses:t.residualStyles;o!=null&&typeof n=="string"&&ho(o,n)>=0&&(e[i+1]=Rp(e[i+1]));}function db(t,n,e,i){let r=t[e+1],o=n===null,s=i?jr$1(r):ko(r),a=false;for(;s!==0&&(a===false||o);){let c=t[s],l=t[s+1];MR(c,n)&&(a=true,t[s+1]=i?Rp(l):kp(l)),s=i?jr$1(l):ko(l);}a&&(t[e+1]=i?kp(r):Rp(r));}function MR(t,n){return t===null||n==null||(Array.isArray(t)?t[1]:t)===n?true:Array.isArray(t)&&typeof n=="string"?ho(t,n)>=0:false}var hn={textEnd:0,key:0,keyEnd:0,value:0,valueEnd:0};function TR(t){return t.substring(hn.key,hn.keyEnd)}function kR(t){return RR(t),sw(t,aw(t,0,hn.textEnd))}function sw(t,n){let e=hn.textEnd;return e===n?-1:(n=hn.keyEnd=AR(t,hn.key=n,e),aw(t,n,e))}function RR(t){hn.key=0,hn.keyEnd=0,hn.value=0,hn.valueEnd=0,hn.textEnd=t.length;}function aw(t,n,e){for(;n<e&&t.charCodeAt(n)<=32;)n++;return n}function AR(t,n,e){for(;n<e&&t.charCodeAt(n)>32;)n++;return n}function vn(t,n,e){return cw(t,n,e,false),vn}function H(t,n){return cw(t,n,null,true),H}function Ht$1(t){OR(BR,NR,t,true);}function NR(t,n){for(let e=kR(n);e>=0;e=sw(n,e))dl(t,TR(n),true);}function cw(t,n,e,i){let r=j(),o=Te(),s=Dl(2);if(o.firstUpdatePass&&dw(o,t,s,i),n!==Rt$1&&jt$1(r,s,n)){let a=o.data[Pn()];uw(o,a,r,r[xe$1],t,r[s+1]=UR(n,e),i,s);}}function OR(t,n,e,i){let r=Te(),o=Dl(2);r.firstUpdatePass&&dw(r,null,o,i);let s=j();if(e!==Rt$1&&jt$1(s,o,e)){let a=r.data[Pn()];if(fw(a,i)&&!lw(r,o)){let c=a.classesWithoutHost;c!==null&&(e=rl(c,e||"")),Tp(r,a,s,e,i);}else HR(r,a,s,s[xe$1],s[o+1],s[o+1]=jR(t,n,e),i,o);}}function lw(t,n){return n>=t.expandoStartIndex}function dw(t,n,e,i){let r=t.data;if(r[e+1]===null){let o=r[Pn()],s=lw(t,e);fw(o,i)&&n===null&&!s&&(n=false),n=FR(r,o,n,i),IR(r,o,n,e,s,i);}}function FR(t,n,e,i){let r=vy(t),o=i?n.residualClasses:n.residualStyles;if(r===null)(i?n.classBindings:n.styleBindings)===0&&(e=Yh(null,t,n,e,i),e=Js(e,n.attrs,i),o=null);else {let s=n.directiveStylingLast;if(s===-1||t[s]!==r)if(e=Yh(r,t,n,e,i),o===null){let c=PR(t,n,i);c!==void 0&&Array.isArray(c)&&(c=Yh(null,t,n,c[1],i),c=Js(c,n.attrs,i),LR(t,n,i,c));}else o=VR(t,n,i);}return o!==void 0&&(i?n.residualClasses=o:n.residualStyles=o),e}function PR(t,n,e){let i=e?n.classBindings:n.styleBindings;if(ko(i)!==0)return t[jr$1(i)]}function LR(t,n,e,i){let r=e?n.classBindings:n.styleBindings;t[jr$1(r)]=i;}function VR(t,n,e){let i,r=n.directiveEnd;for(let o=1+n.directiveStylingLast;o<r;o++){let s=t[o].hostAttrs;i=Js(i,s,e);}return Js(i,n.attrs,e)}function Yh(t,n,e,i,r){let o=null,s=e.directiveEnd,a=e.directiveStylingLast;for(a===-1?a=e.directiveStart:a++;a<s&&(o=n[a],i=Js(i,o.hostAttrs,r),o!==t);)a++;return t!==null&&(e.directiveStylingLast=a),i}function Js(t,n,e){let i=e?1:2,r=-1;if(n!==null)for(let o=0;o<n.length;o++){let s=n[o];typeof s=="number"?r=s:r===i&&(Array.isArray(t)||(t=t===void 0?[]:["",t]),dl(t,s,e?true:n[++o]));}return t===void 0?null:t}function jR(t,n,e){if(e==null||e==="")return mt$1;let i=[],r=Bt$1(e);if(Array.isArray(r))for(let o=0;o<r.length;o++)t(i,r[o],true);else if(r instanceof Set)for(let o of r)t(i,o,true);else if(typeof r=="object")for(let o in r)r.hasOwnProperty(o)&&t(i,o,r[o]);else typeof r=="string"&&n(i,r);return i}function BR(t,n,e){let i=String(n);i!==""&&!i.includes(" ")&&dl(t,i,e);}function HR(t,n,e,i,r,o,s,a){r===Rt$1&&(r=mt$1);let c=0,l=0,u=0<r.length?r[0]:null,f=0<o.length?o[0]:null;for(;u!==null||f!==null;){let h=c<r.length?r[c+1]:void 0,p=l<o.length?o[l+1]:void 0,v=null,_;u===f?(c+=2,l+=2,h!==p&&(v=f,_=p)):f===null||u!==null&&u<f?(c+=2,v=u):(l+=2,v=f,_=p),v!==null&&uw(t,n,e,i,v,_,s,a),u=c<r.length?r[c]:null,f=l<o.length?o[l]:null;}}function uw(t,n,e,i,r,o,s,a){if(!(n.type&3))return;let c=t.data,l=c[a+1],u=xR(l)?ub(c,n,e,r,ko(l),s):void 0;if(!id(u)){id(o)||CR(l)&&(o=ub(c,null,e,r,a,s));let f=yh(Pn(),e);gT(i,s,f,r,o);}}function ub(t,n,e,i,r,o){let s=n===null,a;for(;r>0;){let c=t[r],l=Array.isArray(c),u=l?c[1]:c,f=u===null,h=e[r+1];h===Rt$1&&(h=f?mt$1:void 0);let p=f?ul(h,i):u===i?h:void 0;if(l&&!id(p)&&(p=ul(c,i)),id(p)&&(a=p,s))return a;let v=t[r+1];r=s?jr$1(v):ko(v);}if(n!==null){let c=o?n.residualClasses:n.residualStyles;c!=null&&(a=ul(c,i));}return a}function id(t){return t!==void 0}function UR(t,n){return t==null||t===""||(typeof n=="string"?t=t+n:typeof t=="object"&&(t=As(Bt$1(t)))),t}function fw(t,n){return (t.flags&(n?8:16))!==0}function Un(t,n=""){let e=j(),i=Te(),r=t+Oe,o=i.firstCreatePass?Ao(i,r,1,n,null):i.data[r],s=zR(i,e,o,n);e[r]=s,Il()&&tm(i,e,s,o),yo(o,false);}var zR=(t,n,e,i)=>(Hs(true),EM(n[xe$1],i));function $R(t,n,e,i=""){return jt$1(t,Gi$1(),e)?n+xr$1(e)+i:Rt$1}function GR(t,n,e,i,r,o=""){let s=fy(),a=um(t,s,e,r);return Dl(2),a?n+xr$1(e)+i+xr$1(r)+o:Rt$1}function Fo(t){return Xi$1("",t),Fo}function Xi$1(t,n,e){let i=j(),r=$R(i,t,n,e);return r!==Rt$1&&pw(i,Pn(),r),Xi$1}function hw(t,n,e,i,r){let o=j(),s=GR(o,t,n,e,i,r);return s!==Rt$1&&pw(o,Pn(),s),hw}function pw(t,n,e){let i=yh(n,t);xM(t[xe$1],i,e);}function mw(t,n,e){Rl(n)&&(n=n());let i=j(),r=Gi$1();if(jt$1(i,r,n)){Te();let s=bo();gD(s,i,t,n,i[xe$1],e);}return mw}function WR(t,n){let e=Rl(t);return e&&t.set(n),e}function gw(t,n){let e=j(),i=Te(),r=We();return ow(i,e,e[xe$1],r,t,n),gw}function fb(t,n,e){let i=Te();i.firstCreatePass&&vw(n,i.data,i.blueprint,cn(t),e);}function vw(t,n,e,i,r){if(t=nt$1(t),Array.isArray(t))for(let o=0;o<t.length;o++)vw(t[o],n,e,i,r);else {let o=Te(),s=j(),a=We(),c=wr$1(t)?t:nt$1(t.provide),l=fh(t),u=a.providerIndexes&1048575,f=a.directiveStart,h=a.providerIndexes>>20;if(wr$1(t)||!t.multi){let p=new Pr$1(l,r,O,null),v=Qh(c,n,u+h,f);v===-1?(Xh(Gl(a,s),o,c),Zh(o,t,n.length),n.push(c),a.directiveStart++,a.directiveEnd++,e.push(p),s.push(p)):(e[v]=p,s[v]=p);}else {let p=Qh(c,n,u+h,f),v=Qh(c,n,u,u+h),_=p>=0&&e[p],x=v>=0&&e[v];if(!_){Xh(Gl(a,s),o,c);let Y=ZR(qR,e.length,r,i,l);x&&(e[v].providerFactory=Y),Zh(o,t,n.length,0),n.push(c),a.directiveStart++,a.directiveEnd++,e.push(Y),s.push(Y);}else {let Y=_w(e[p],l,i);Zh(o,t,p>-1?p:v,Y);}i&&x&&e[v].componentProviders++;}}}function Zh(t,n,e,i){let r=wr$1(n),o=ey(n);if(r||o){let c=(o?nt$1(n.useClass):n).prototype.ngOnDestroy;if(c){let l=t.destroyHooks||(t.destroyHooks=[]);if(!r&&n.multi){let u=l.indexOf(e);u===-1?l.push(e,[i,c]):l[u+1].push(i,c);}else l.push(e,c);}}}function _w(t,n,e){return e&&t.componentProviders++,t.multi.push(n)-1}function Qh(t,n,e,i){for(let r=e;r<i;r++)if(n[r]===t)return r;return  -1}function qR(t,n,e,i,r){return Ap(this.multi,[])}function Ap(t,n){for(let e=0;e<t.length;e++){let i=t[e];n.push(i());}return n}function ZR(t,n,e,i,r,o){let s=new Pr$1(t,e,O,null);return s.multi=[],s.index=n,s.componentProviders=0,_w(s,r,i&&!e),s}function fe$1(t,n){return e=>{e.providersResolver=(i,r)=>fb(i,r?r(t):t,false);}}function Mm(t,n){let e=t[n];return e===Rt$1?void 0:e}function QR(t,n,e,i,r,o){let s=n+e;return jt$1(t,s,r)?dm(t,s+1,o?i.call(o,r):i(r)):Mm(t,s+1)}function KR(t,n,e,i,r,o,s){let a=n+e;return um(t,a,r,o)?dm(t,a+2,s?i.call(s,r,o):i(r,o)):Mm(t,a+2)}function XR(t,n,e,i,r,o,s,a){let c=n+e;return tk(t,c,r,o,s)?dm(t,c+3,a?i.call(a,r,o,s):i(r,o,s)):Mm(t,c+3)}function JR(t,n){let e=Te(),i,r=t+Oe;e.firstCreatePass?(i=eA(n,e.pipeRegistry),e.data[r]=i,i.onDestroy&&(e.destroyHooks??=[]).push(r,i.onDestroy)):i=e.data[r];let o=i.factory||(i.factory=Vi$1(i.type)),a=Et(O);try{let c=$l(!1),l=o();return $l(c),bh(e,j(),r,l),l}finally{Et(a);}}function eA(t,n){if(n)for(let e=n.length-1;e>=0;e--){let i=n[e];if(t===i.name)return i}}function tA(t,n,e){let i=t+Oe,r=j(),o=Vs(r,i);return Tm(r,i)?QR(r,bl(),n,o.transform,e,o):o.transform(e)}function nA(t,n,e,i){let r=t+Oe,o=j(),s=Vs(o,r);return Tm(o,r)?KR(o,bl(),n,s.transform,e,i,s):s.transform(e,i)}function iA(t,n,e,i,r){let o=t+Oe,s=j(),a=Vs(s,o);return Tm(s,o)?XR(s,bl(),n,a.transform,e,i,r,a):a.transform(e,i,r)}function Tm(t,n){return t[A].data[n].pure}function ma(t,n){return md(t,n)}var bw=(()=>{class t{applicationErrorHandler=d(kt$1);appRef=d(ut$1);taskService=d(dn);ngZone=d(w);zonelessEnabled=d(Co);tracing=d(gn,{optional:true});zoneIsDefined=typeof Zone<"u"&&!!Zone.root.run;schedulerTickApplyArgs=[{data:{__scheduler_tick__:true}}];subscriptions=new de;angularZoneId=this.zoneIsDefined?this.ngZone._inner?.get(ks):null;scheduleInRootZone=!this.zonelessEnabled&&this.zoneIsDefined&&(d(Tl,{optional:true})??false);cancelScheduledCallback=null;useMicrotaskScheduler=false;runningTick=false;pendingRenderTaskId=null;constructor(){this.subscriptions.add(this.appRef.afterTick.subscribe(()=>{let e=this.taskService.add();if(!this.runningTick&&(this.cleanup(),!this.zonelessEnabled||this.appRef.includeAllTestViews)){this.taskService.remove(e);return}this.switchToMicrotaskScheduler(),this.taskService.remove(e);})),this.subscriptions.add(this.ngZone.onUnstable.subscribe(()=>{this.runningTick||this.cleanup();}));}switchToMicrotaskScheduler(){this.ngZone.runOutsideAngular(()=>{let e=this.taskService.add();this.useMicrotaskScheduler=true,queueMicrotask(()=>{this.useMicrotaskScheduler=false,this.taskService.remove(e);});});}notify(e){if(!this.zonelessEnabled&&e===5)return;switch(e){case 0:case 2:{this.appRef.dirtyFlags|=2;break}case 3:case 4:case 5:case 1:{this.appRef.dirtyFlags|=4;break}case 6:{this.appRef.dirtyFlags|=2;break}case 12:{this.appRef.dirtyFlags|=16;break}case 13:{this.appRef.dirtyFlags|=2;break}case 11:break;default:this.appRef.dirtyFlags|=8;}if(this.appRef.tracingSnapshot=this.tracing?.snapshot(this.appRef.tracingSnapshot)??null,!this.shouldScheduleTick())return;let i=this.useMicrotaskScheduler?Ey:Vh;this.pendingRenderTaskId=this.taskService.add(),this.scheduleInRootZone?this.cancelScheduledCallback=Zone.root.run(()=>i(()=>this.tick())):this.cancelScheduledCallback=this.ngZone.runOutsideAngular(()=>i(()=>this.tick()));}shouldScheduleTick(){return !(this.appRef.destroyed||this.pendingRenderTaskId!==null||this.runningTick||this.appRef._runningTick||!this.zonelessEnabled&&this.zoneIsDefined&&Zone.current.get(ks+this.angularZoneId))}tick(){if(this.runningTick||this.appRef.destroyed)return;if(this.appRef.dirtyFlags===0){this.cleanup();return}!this.zonelessEnabled&&this.appRef.dirtyFlags&7&&(this.appRef.dirtyFlags|=1);let e=this.taskService.add();try{this.ngZone.run(()=>{this.runningTick=!0,this.appRef._tick();},void 0,this.schedulerTickApplyArgs);}catch(i){this.applicationErrorHandler(i);}finally{this.taskService.remove(e),this.cleanup();}}ngOnDestroy(){this.subscriptions.unsubscribe(),this.cleanup();}cleanup(){if(this.runningTick=false,this.cancelScheduledCallback?.(),this.cancelScheduledCallback=null,this.pendingRenderTaskId!==null){let e=this.pendingRenderTaskId;this.pendingRenderTaskId=null,this.taskService.remove(e);}}static \u0275fac=function(i){return new(i||t)};static \u0275prov=D({token:t,factory:t.\u0275fac})}return t})();function Dw(){return [{provide:rn$1,useExisting:bw},{provide:w,useClass:Rs},{provide:Co,useValue:true}]}var km=(()=>{class t{compileModuleSync(e){return new Ks(e)}compileModuleAsync(e){return Promise.resolve(this.compileModuleSync(e))}clearCache(){}clearCacheFor(e){}getModuleId(e){}static \u0275fac=function(i){return new(i||t)};static \u0275prov=D({token:t,factory:t.\u0275fac})}return t})();new m$1("");function rA(){return typeof $localize<"u"&&$localize.locale||pa}var Id=new m$1("",{factory:()=>d(Id,{optional:true,skipSelf:true})||rA()});function bt(t,n){return ms(t,n?.equal)}function le(t){return c_(t)}var oA=t=>t;function Rm(t,n){if(typeof t=="function"){let e=kf(t,oA,n?.equal);return Cw(e)}else {let e=kf(t.source,t.computation,t.equal);return Cw(e,t.debugName)}}function Cw(t,n){let e=t[Ue],i=t;return i.set=r=>s_(e,r),i.update=r=>a_(e,r),i.asReadonly=Sl.bind(t),i}var Rw=Symbol("InputSignalNode#UNSET"),mA=B(g({},gs),{transformFn:void 0,applyValueToInputSignal(t,n){pr$1(t,n);}});function Aw(t,n){let e=Object.create(mA);e.value=t,e.transformFn=n?.transform;function i(){if(ki$1(e),e.value===Rw){let r=null;throw new y(-950,r)}return e.value}return i[Ue]=e,i}var zn=class{attributeName;constructor(n){this.attributeName=n;}__NG_ELEMENT_ID__=()=>ta(this.attributeName);toString(){return `HostAttributeToken ${this.attributeName}`}},Nw=(()=>{let t=new m$1("");return t.__NG_ELEMENT_ID__=n=>{let e=We();if(e===null)throw new y(-204,false);if(e.type&2)return e.value;if(n&8)return null;throw new y(-204,false)},t})();function Vm(t){return gA(t)?t.default:t}function gA(t){return t&&typeof t=="object"&&"default"in t}function Ew(t,n){return Aw(t,n)}function vA(t){return Aw(Rw,t)}var Po=(Ew.required=vA,Ew);function xw(t,n){return vm()}function _A(t,n){return _m()}var va=(xw.required=_A,xw);function Iw(t,n){return vm()}function yA(t,n){return _m()}var Ow=(Iw.required=yA,Iw);var Fw=(()=>{class t{constructor(e){}static \u0275fac=function(i){return new(i||t)(E(ut$1))};static \u0275mod=M({type:t});static \u0275inj=I({})}return t})();var Nm=class{supports(n){return n instanceof Map||lm(n)}create(){return new Om}},Om=class{_records=new Map;_mapHead=null;_appendAfter=null;_previousMapHead=null;_changesHead=null;_changesTail=null;_additionsHead=null;_additionsTail=null;_removalsHead=null;get isDirty(){return this._additionsHead!==null||this._changesHead!==null||this._removalsHead!==null}forEachItem(n){let e;for(e=this._mapHead;e!==null;e=e._next)n(e);}forEachPreviousItem(n){let e;for(e=this._previousMapHead;e!==null;e=e._nextPrevious)n(e);}forEachChangedItem(n){let e;for(e=this._changesHead;e!==null;e=e._nextChanged)n(e);}forEachAddedItem(n){let e;for(e=this._additionsHead;e!==null;e=e._nextAdded)n(e);}forEachRemovedItem(n){let e;for(e=this._removalsHead;e!==null;e=e._nextRemoved)n(e);}diff(n){if(!n)n=new Map;else if(!(n instanceof Map||lm(n)))throw new y(900,false);return this.check(n)?this:null}check(n){this._reset();let e=this._mapHead;if(this._appendAfter=null,this._forEach(n,(i,r)=>{if(e&&e.key===r)this._maybeAddToChanges(e,i),this._appendAfter=e,e=e._next;else {let o=this._getOrCreateRecordForKey(r,i);e=this._insertBeforeOrAppend(e,o);}}),e){e._prev&&(e._prev._next=null),this._removalsHead=e;for(let i=e;i!==null;i=i._nextRemoved)i===this._mapHead&&(this._mapHead=null),this._records.delete(i.key),i._nextRemoved=i._next,i.previousValue=i.currentValue,i.currentValue=null,i._prev=null,i._next=null;}return this._changesTail&&(this._changesTail._nextChanged=null),this._additionsTail&&(this._additionsTail._nextAdded=null),this.isDirty}_insertBeforeOrAppend(n,e){if(n){let i=n._prev;return e._next=n,e._prev=i,n._prev=e,i&&(i._next=e),n===this._mapHead&&(this._mapHead=e),this._appendAfter=n,n}return this._appendAfter?(this._appendAfter._next=e,e._prev=this._appendAfter):this._mapHead=e,this._appendAfter=e,null}_getOrCreateRecordForKey(n,e){if(this._records.has(n)){let r=this._records.get(n);this._maybeAddToChanges(r,e);let o=r._prev,s=r._next;return o&&(o._next=s),s&&(s._prev=o),r._next=null,r._prev=null,r}let i=new Fm(n);return this._records.set(n,i),i.currentValue=e,this._addToAdditions(i),i}_reset(){if(this.isDirty){let n;for(this._previousMapHead=this._mapHead,n=this._previousMapHead;n!==null;n=n._next)n._nextPrevious=n._next;for(n=this._changesHead;n!==null;n=n._nextChanged)n.previousValue=n.currentValue;for(n=this._additionsHead;n!=null;n=n._nextAdded)n.previousValue=n.currentValue;this._changesHead=this._changesTail=null,this._additionsHead=this._additionsTail=null,this._removalsHead=null;}}_maybeAddToChanges(n,e){Object.is(e,n.currentValue)||(n.previousValue=n.currentValue,n.currentValue=e,this._addToChanges(n));}_addToAdditions(n){this._additionsHead===null?this._additionsHead=this._additionsTail=n:(this._additionsTail._nextAdded=n,this._additionsTail=n);}_addToChanges(n){this._changesHead===null?this._changesHead=this._changesTail=n:(this._changesTail._nextChanged=n,this._changesTail=n);}_forEach(n,e){n instanceof Map?n.forEach(e):Object.keys(n).forEach(i=>e(n[i],i));}},Fm=class{key;previousValue=null;currentValue=null;_nextPrevious=null;_next=null;_prev=null;_nextAdded=null;_nextRemoved=null;_nextChanged=null;constructor(n){this.key=n;}};function Sw(){return new jm([new Nm])}var jm=(()=>{class t{static \u0275prov=N({token:t,providedIn:"root",factory:Sw});factories;constructor(e){this.factories=e;}static create(e,i){if(i){let r=i.factories.slice();e=e.concat(r);}return new t(e)}static extend(e){return {provide:t,useFactory:()=>{let i=d(t,{optional:true,skipSelf:true});return t.create(e,i||Sw())}}}find(e){let i=this.factories.find(r=>r.supports(e));if(i)return i;throw new y(901,false)}}return t})(),Ie$1=(()=>{class t{static __NG_ELEMENT_ID__=DA}return t})();function DA(t){return wA(We(),j(),(t&16)===16)}function wA(t,n,e){if(ci$1(t)&&!e){let i=Kt$1(t.index,n);return new Zi$1(i,i)}else if(t.type&175){let i=n[It$1];return new Zi$1(i,n)}return null}var CA=(()=>{class t{zone=d(w);changeDetectionScheduler=d(rn$1);applicationRef=d(ut$1);applicationErrorHandler=d(kt$1);_onMicrotaskEmptySubscription;initialize(){this._onMicrotaskEmptySubscription||(this._onMicrotaskEmptySubscription=this.zone.onMicrotaskEmpty.subscribe({next:()=>{this.changeDetectionScheduler.runningTick||this.zone.run(()=>{try{this.applicationRef.dirtyFlags|=1,this.applicationRef._tick();}catch(e){this.applicationErrorHandler(e);}});}}));}ngOnDestroy(){this._onMicrotaskEmptySubscription?.unsubscribe();}static \u0275fac=function(i){return new(i||t)};static \u0275prov=D({token:t,factory:t.\u0275fac})}return t})(),EA=new m$1("",{factory:()=>false});function xA({ngZoneFactory:t,scheduleInRootZone:n}){return t??=()=>new w(B(g({},Pw()),{scheduleInRootZone:n})),[{provide:Co,useValue:false},{provide:w,useFactory:t},{provide:Hi$1,multi:true,useFactory:()=>{let e=d(CA,{optional:true});return ()=>e.initialize()}},{provide:Hi$1,multi:true,useFactory:()=>{let e=d(IA);return ()=>{e.initialize();}}},{provide:Tl,useValue:Lh}]}function Jq(t){let n=t?.scheduleInRootZone,e=xA({ngZoneFactory:()=>{let i=Pw(t);return i.scheduleInRootZone=n,i.shouldCoalesceEventChangeDetection&&Jt$1("NgZone_CoalesceEvent"),new w(i)},scheduleInRootZone:n});return Ui$1([{provide:EA,useValue:true},e])}function Pw(t){return {enableLongStackTrace:false,shouldCoalesceEventChangeDetection:t?.eventCoalescing??false,shouldCoalesceRunChangeDetection:t?.runCoalescing??false}}var IA=(()=>{class t{subscription=new de;initialized=false;zone=d(w);pendingTasks=d(dn);initialize(){if(this.initialized)return;this.initialized=true;let e=null;!this.zone.isStable&&!this.zone.hasPendingMacrotasks&&!this.zone.hasPendingMicrotasks&&(e=this.pendingTasks.add()),this.zone.runOutsideAngular(()=>{this.subscription.add(this.zone.onStable.subscribe(()=>{w.assertNotInAngularZone(),queueMicrotask(()=>{e!==null&&!this.zone.hasPendingMacrotasks&&!this.zone.hasPendingMicrotasks&&(this.pendingTasks.remove(e),e=null);});}));}),this.subscription.add(this.zone.onUnstable.subscribe(()=>{w.assertInAngularZone(),e??=this.pendingTasks.add();}));}ngOnDestroy(){this.subscription.unsubscribe();}static \u0275fac=function(i){return new(i||t)};static \u0275prov=D({token:t,factory:t.\u0275fac})}return t})();function SA(t,n,e){let i=new Ks(e);return Promise.resolve(i)}var Sd=new m$1(""),MA=new m$1("");function ga(t){return !t.moduleRef}function TA(t){let n=ga(t)?t.r3Injector:t.moduleRef.injector,e=n.get(w);return e.run(()=>{ga(t)?t.r3Injector.resolveInjectorInitializers():t.moduleRef.resolveInjectorInitializers();let i=n.get(kt$1),r;if(e.runOutsideAngular(()=>{r=e.onError.subscribe({next:i});}),ga(t)){let o=()=>n.destroy(),s=t.platformInjector.get(Sd);s.add(o),n.onDestroy(()=>{r.unsubscribe(),s.delete(o);});}else {let o=()=>t.moduleRef.destroy(),s=t.platformInjector.get(Sd);s.add(o),t.moduleRef.onDestroy(()=>{Gs(t.allPlatformModules,t.moduleRef),r.unsubscribe(),s.delete(o);});}return RA(i,e,()=>{let o=n.get(dn),s=o.add(),a=n.get(bm);return a.runInitializers(),a.donePromise.then(()=>{let c=n.get(Id,pa);if(rw(c||pa),!n.get(MA,!0))return ga(t)?n.get(ut$1):(t.allPlatformModules.push(t.moduleRef),t.moduleRef);if(ga(t)){let u=n.get(ut$1);return t.rootComponent!==void 0&&u.bootstrap(t.rootComponent),u}else return Lw?.(t.moduleRef,t.allPlatformModules),t.moduleRef}).finally(()=>{o.remove(s);})})})}var Lw;function Tw(){Lw=kA;}function kA(t,n){let e=t.injector.get(ut$1);if(t._bootstrapComponents.length>0)t._bootstrapComponents.forEach(i=>e.bootstrap(i));else if(t.instance.ngDoBootstrap)t.instance.ngDoBootstrap(e);else throw new y(-403,false);n.push(t);}function RA(t,n,e){try{let i=e();return fi$1(i)?i.catch(r=>{throw n.runOutsideAngular(()=>t(r)),r}):i}catch(i){throw n.runOutsideAngular(()=>t(i)),i}}var Vw=(()=>{class t{_injector;_modules=[];_destroyListeners=[];_destroyed=false;constructor(e){this._injector=e;}bootstrapModuleFactory(e,i){let r=[Dw(),...i?.applicationProviders??[],Iy],o=ZD(e.moduleType,this.injector,r);return Tw(),TA({moduleRef:o,allPlatformModules:this._modules,platformInjector:this.injector})}bootstrapModule(e,i=[]){let r=xm({},i);return Tw(),SA(this.injector,r,e).then(o=>this.bootstrapModuleFactory(o,r))}onDestroy(e){this._destroyListeners.push(e);}get injector(){return this._injector}destroy(){if(this._destroyed)throw new y(404,false);this._modules.slice().forEach(i=>i.destroy()),this._destroyListeners.forEach(i=>i());let e=this._injector.get(Sd,null);e&&(e.forEach(i=>i()),e.clear()),this._destroyed=true;}get destroyed(){return this._destroyed}static \u0275fac=function(i){return new(i||t)(E(R))};static \u0275prov=N({token:t,factory:t.\u0275fac,providedIn:"platform"})}return t})();var Bm=null;function AA(t){if(Um())throw new y(400,false);nw(),Bm=t;let n=t.get(Vw);return FA(t),n}function Hm(t,n,e=[]){let i=`Platform: ${n}`,r=new m$1(i);return (o=[])=>{let s=Um();if(!s){let a=[...e,...o,{provide:r,useValue:true}];s=t?.(a)??AA(NA(a,i));}return OA()}}function NA(t=[],n){return R.create({name:n,providers:[{provide:Ps$1,useValue:"platform"},{provide:Sd,useValue:new Set([()=>Bm=null])},...t]})}function OA(t){let n=Um();if(!n)throw new y(-401,false);return n}function Um(){return Bm?.get(Vw)??null}function FA(t){let n=t.get(Ml,null);rt$1(t,()=>{n?.forEach(e=>e());});}function z$1(t){return typeof t=="boolean"?t:t!=null&&t!=="false"}function Ot(t,n=NaN){return !isNaN(parseFloat(t))&&!isNaN(Number(t))?Number(t):n}var Am=Symbol("NOT_SET"),jw=new Set,PA=B(g({},gs),{kind:"afterRenderEffectPhase",consumerIsAlwaysLive:true,consumerAllowSignalWrites:true,value:Am,cleanup:null,consumerMarkedDirty(){if(this.sequence.impl.executing){if(this.sequence.lastPhase===null||this.sequence.lastPhase<this.phase)return;this.sequence.erroredOrDestroyed=true;}this.sequence.scheduler.notify(7);},phaseFn(t){if(this.sequence.lastPhase=this.phase,!this.dirty)return this.signal;if(this.dirty=false,this.value!==Am&&!to(this))return this.signal;try{for(let r of this.cleanup??jw)r();}finally{this.cleanup?.clear();}let n=[];t!==void 0&&n.push(t),n.push(this.registerCleanupFn);let e=ei(this),i;try{i=this.userFn.apply(null,n);}finally{Ri$1(this,e);}return (this.value===Am||!this.equal(this.value,i))&&(this.value=i,this.version++),this.signal}}),Pm=class extends qs{scheduler;lastPhase=null;nodes=[void 0,void 0,void 0,void 0];onDestroyFns=null;constructor(n,e,i,r,o,s=null){super(n,[void 0,void 0,void 0,void 0],i,false,o.get(ot$1),s),this.scheduler=r;for(let a of Kp){let c=e[a];if(c===void 0)continue;let l=Object.create(PA);l.sequence=this,l.phase=a,l.userFn=c,l.dirty=true,l.signal=()=>(ki$1(l),l.value),l.signal[Ue]=l,l.registerCleanupFn=u=>(l.cleanup??=new Set).add(u),this.nodes[a]=l,this.hooks[a]=u=>l.phaseFn(u);}}afterRun(){super.afterRun(),this.lastPhase=null;}destroy(){if(this.onDestroyFns!==null)for(let n of this.onDestroyFns)n();super.destroy();for(let n of this.nodes)if(n)try{for(let e of n.cleanup??jw)e();}finally{Ai$1(n);}}};function Bw(t,n){let e=d(R),i=e.get(rn$1),r=e.get(dd),o=e.get(gn,null,{optional:true});r.impl??=e.get(Xp);let s=t;typeof s=="function"&&(s={mixedReadWrite:t});let a=e.get(wo,null,{optional:true}),c=new Pm(r.impl,[s.earlyRead,s.write,s.mixedReadWrite,s.read],a?.view,i,e,o?.snapshot(null));return r.impl.register(c),c}var Hw=Hm(null,"core",[]);function Md(t,n){let e=si$1(t),i=n.elementInjector||po();return new Vr$1(e).create(i,n.projectableNodes,n.hostElement,n.environmentInjector,n.directives,n.bindings)}function Uw(t){let n=si$1(t);if(!n)return null;let e=new Vr$1(n);return {get selector(){return e.selector},get type(){return e.componentType},get inputs(){return e.inputs},get outputs(){return e.outputs},get ngContentSelectors(){return e.ngContentSelectors},get isStandalone(){return n.standalone},get isSignal(){return n.signals}}}var zw=null;function Ut$1(){return zw}function zm(t){zw??=t;}var _a=class{},hi$1=(()=>{class t{historyGo(e){throw new Error("")}static \u0275fac=function(i){return new(i||t)};static \u0275prov=N({token:t,factory:()=>d($w),providedIn:"platform"})}return t})(),$m=new m$1(""),$w=(()=>{class t extends hi$1{_location;_history;_doc=d(S$1);constructor(){super(),this._location=window.location,this._history=window.history;}getBaseHrefFromDOM(){return Ut$1().getBaseHref(this._doc)}onPopState(e){let i=Ut$1().getGlobalEventTarget(this._doc,"window");return i.addEventListener("popstate",e,false),()=>i.removeEventListener("popstate",e)}onHashChange(e){let i=Ut$1().getGlobalEventTarget(this._doc,"window");return i.addEventListener("hashchange",e,false),()=>i.removeEventListener("hashchange",e)}get href(){return this._location.href}get protocol(){return this._location.protocol}get hostname(){return this._location.hostname}get port(){return this._location.port}get pathname(){return this._location.pathname}get search(){return this._location.search}get hash(){return this._location.hash}set pathname(e){this._location.pathname=e;}pushState(e,i,r){this._history.pushState(e,i,r);}replaceState(e,i,r){this._history.replaceState(e,i,r);}forward(){this._history.forward();}back(){this._history.back();}historyGo(e=0){this._history.go(e);}getState(){return this._history.state}static \u0275fac=function(i){return new(i||t)};static \u0275prov=N({token:t,factory:()=>new t,providedIn:"platform"})}return t})();function Td(t,n){return t?n?t.endsWith("/")?n.startsWith("/")?t+n.slice(1):t+n:n.startsWith("/")?t+n:`${t}/${n}`:t:n}function Gw(t){let n=t.search(/#|\?|$/);return t[n-1]==="/"?t.slice(0,n-1)+t.slice(n):t}function _n(t){return t&&t[0]!=="?"?`?${t}`:t}var yn=(()=>{class t{historyGo(e){throw new Error("")}static \u0275fac=function(i){return new(i||t)};static \u0275prov=N({token:t,factory:()=>d(Rd),providedIn:"root"})}return t})(),kd=new m$1(""),Rd=(()=>{class t extends yn{_platformLocation;_baseHref;_removeListenerFns=[];constructor(e,i){super(),this._platformLocation=e,this._baseHref=i??this._platformLocation.getBaseHrefFromDOM()??d(S$1).location?.origin??"";}ngOnDestroy(){for(;this._removeListenerFns.length;)this._removeListenerFns.pop()();}onPopState(e){this._removeListenerFns.push(this._platformLocation.onPopState(e),this._platformLocation.onHashChange(e));}getBaseHref(){return this._baseHref}prepareExternalUrl(e){return Td(this._baseHref,e)}path(e=false){let i=this._platformLocation.pathname+_n(this._platformLocation.search),r=this._platformLocation.hash;return r&&e?`${i}${r}`:i}pushState(e,i,r,o){let s=this.prepareExternalUrl(r+_n(o));this._platformLocation.pushState(e,i,s);}replaceState(e,i,r,o){let s=this.prepareExternalUrl(r+_n(o));this._platformLocation.replaceState(e,i,s);}forward(){this._platformLocation.forward();}back(){this._platformLocation.back();}getState(){return this._platformLocation.getState()}historyGo(e=0){this._platformLocation.historyGo?.(e);}static \u0275fac=function(i){return new(i||t)(E(hi$1),E(kd,8))};static \u0275prov=N({token:t,factory:t.\u0275fac,providedIn:"root"})}return t})();var $n=(()=>{class t{_subject=new b;_basePath;_locationStrategy;_urlChangeListeners=[];_urlChangeSubscription=null;constructor(e){this._locationStrategy=e;let i=this._locationStrategy.getBaseHref();this._basePath=jA(Gw(Ww(i))),this._locationStrategy.onPopState(r=>{this._subject.next({url:this.path(true),pop:true,state:r.state,type:r.type});});}ngOnDestroy(){this._urlChangeSubscription?.unsubscribe(),this._urlChangeListeners=[];}path(e=false){return this.normalize(this._locationStrategy.path(e))}getState(){return this._locationStrategy.getState()}isCurrentPathEqualTo(e,i=""){return this.path()==this.normalize(e+_n(i))}normalize(e){return t.stripTrailingSlash(VA(this._basePath,Ww(e)))}prepareExternalUrl(e){return e&&e[0]!=="/"&&(e="/"+e),this._locationStrategy.prepareExternalUrl(e)}go(e,i="",r=null){this._locationStrategy.pushState(r,"",e,i),this._notifyUrlChangeListeners(this.prepareExternalUrl(e+_n(i)),r);}replaceState(e,i="",r=null){this._locationStrategy.replaceState(r,"",e,i),this._notifyUrlChangeListeners(this.prepareExternalUrl(e+_n(i)),r);}forward(){this._locationStrategy.forward();}back(){this._locationStrategy.back();}historyGo(e=0){this._locationStrategy.historyGo?.(e);}onUrlChange(e){return this._urlChangeListeners.push(e),this._urlChangeSubscription??=this.subscribe(i=>{this._notifyUrlChangeListeners(i.url,i.state);}),()=>{let i=this._urlChangeListeners.indexOf(e);this._urlChangeListeners.splice(i,1),this._urlChangeListeners.length===0&&(this._urlChangeSubscription?.unsubscribe(),this._urlChangeSubscription=null);}}_notifyUrlChangeListeners(e="",i){this._urlChangeListeners.forEach(r=>r(e,i));}subscribe(e,i,r){return this._subject.subscribe({next:e,error:i??void 0,complete:r??void 0})}static normalizeQueryParams=_n;static joinWithSlash=Td;static stripTrailingSlash=Gw;static \u0275fac=function(i){return new(i||t)(E(yn))};static \u0275prov=N({token:t,factory:()=>LA(),providedIn:"root"})}return t})();function LA(){return new $n(E(yn))}function VA(t,n){if(!t||!n.startsWith(t))return n;let e=n.substring(t.length);return e===""||["/",";","?","#"].includes(e[0])?e:n}function Ww(t){return t.replace(/\/index\.html$/,"")}function jA(t){if(new RegExp("^(https?:)?//").test(t)){let[,e]=t.split(/\/\/[^\/]+/);return e}return t}var qm=(()=>{class t extends yn{_platformLocation;_baseHref="";_removeListenerFns=[];constructor(e,i){super(),this._platformLocation=e,i!=null&&(this._baseHref=i);}ngOnDestroy(){for(;this._removeListenerFns.length;)this._removeListenerFns.pop()();}onPopState(e){this._removeListenerFns.push(this._platformLocation.onPopState(e),this._platformLocation.onHashChange(e));}getBaseHref(){return this._baseHref}path(e=false){let i=this._platformLocation.hash??"#";return i.length>0?i.substring(1):i}prepareExternalUrl(e){let i=Td(this._baseHref,e);return i.length>0?"#"+i:i}pushState(e,i,r,o){let s=this.prepareExternalUrl(r+_n(o))||this._platformLocation.pathname;this._platformLocation.pushState(e,i,s);}replaceState(e,i,r,o){let s=this.prepareExternalUrl(r+_n(o))||this._platformLocation.pathname;this._platformLocation.replaceState(e,i,s);}forward(){this._platformLocation.forward();}back(){this._platformLocation.back();}getState(){return this._platformLocation.getState()}historyGo(e=0){this._platformLocation.historyGo?.(e);}static \u0275fac=function(i){return new(i||t)(E(hi$1),E(kd,8))};static \u0275prov=N({token:t,factory:t.\u0275fac})}return t})();var ya=(()=>{class t{_viewContainerRef;_viewRef=null;ngTemplateOutletContext=null;ngTemplateOutlet=null;ngTemplateOutletInjector=null;injector=d(R);constructor(e){this._viewContainerRef=e;}ngOnChanges(e){if(this._shouldRecreateView(e)){let i=this._viewContainerRef;if(this._viewRef&&i.remove(i.indexOf(this._viewRef)),!this.ngTemplateOutlet){this._viewRef=null;return}let r=this._createContextForwardProxy();this._viewRef=i.createEmbeddedView(this.ngTemplateOutlet,r,{injector:this._getInjector()});}}_getInjector(){return this.ngTemplateOutletInjector==="outlet"?this.injector:this.ngTemplateOutletInjector??void 0}_shouldRecreateView(e){return !!e.ngTemplateOutlet||!!e.ngTemplateOutletInjector}_createContextForwardProxy(){return new Proxy({},{set:(e,i,r)=>this.ngTemplateOutletContext?Reflect.set(this.ngTemplateOutletContext,i,r):false,get:(e,i,r)=>{if(this.ngTemplateOutletContext)return Reflect.get(this.ngTemplateOutletContext,i,r)}})}static \u0275fac=function(i){return new(i||t)(O(_t$1))};static \u0275dir=C({type:t,selectors:[["","ngTemplateOutlet",""]],inputs:{ngTemplateOutletContext:"ngTemplateOutletContext",ngTemplateOutlet:"ngTemplateOutlet",ngTemplateOutletInjector:"ngTemplateOutletInjector"},features:[ke$1]})}return t})();function Yw(t,n){return new y(2100,false)}var Gm=class{createSubscription(n,e,i){return le(()=>n.subscribe({next:e,error:i}))}dispose(n){le(()=>n.unsubscribe());}},Wm=class{createSubscription(n,e,i){return n.then(r=>e?.(r),r=>i?.(r)),{unsubscribe:()=>{e=null,i=null;}}}dispose(n){n.unsubscribe();}},HA=new Wm,UA=new Gm,zA=(()=>{class t{_ref;_latestValue=null;markForCheckOnValueUpdate=true;_subscription=null;_obj=null;_strategy=null;applicationErrorHandler=d(kt$1);constructor(e){this._ref=e;}ngOnDestroy(){this._subscription&&this._dispose(),this._ref=null;}transform(e){if(!this._obj){if(e)try{this.markForCheckOnValueUpdate=!1,this._subscribe(e);}finally{this.markForCheckOnValueUpdate=true;}return this._latestValue}return e!==this._obj?(this._dispose(),this.transform(e)):this._latestValue}_subscribe(e){this._obj=e,this._strategy=this._selectStrategy(e),this._subscription=this._strategy.createSubscription(e,i=>this._updateLatestValue(e,i),i=>this.applicationErrorHandler(i));}_selectStrategy(e){if(fi$1(e))return HA;if(gd(e))return UA;throw Yw()}_dispose(){this._strategy.dispose(this._subscription),this._latestValue=null,this._subscription=null,this._obj=null;}_updateLatestValue(e,i){e===this._obj&&(this._latestValue=i,this.markForCheckOnValueUpdate&&this._ref?.markForCheck());}static \u0275fac=function(i){return new(i||t)(O(Ie$1,16))};static \u0275pipe=ca({name:"async",type:t,pure:false})}return t})();function $A(t,n){return {key:t,value:n}}var GA=(()=>{class t{differs;constructor(e){this.differs=e;}differ;keyValues=[];compareFn=qw;transform(e,i=qw){if(!e||!(e instanceof Map)&&typeof e!="object")return null;this.differ??=this.differs.find(e).create();let r=this.differ.diff(e),o=i!==this.compareFn;return r&&(this.keyValues=[],r.forEachItem(s=>{this.keyValues.push($A(s.key,s.currentValue));})),(r||o)&&(i&&this.keyValues.sort(i),this.compareFn=i),this.keyValues}static \u0275fac=function(i){return new(i||t)(O(jm,16))};static \u0275pipe=ca({name:"keyvalue",type:t,pure:false})}return t})();function qw(t,n){let e=t.key,i=n.key;if(e===i)return 0;if(e==null)return 1;if(i==null)return  -1;if(typeof e=="string"&&typeof i=="string")return e<i?-1:1;if(typeof e=="number"&&typeof i=="number")return e-i;if(typeof e=="boolean"&&typeof i=="boolean")return e<i?-1:1;let r=String(e),o=String(i);return r==o?0:r<o?-1:1}var WA=(()=>{class t{transform(e,i,r){if(e==null)return null;if(!(typeof e=="string"||Array.isArray(e)))throw Yw();return e.slice(i,r)}static \u0275fac=function(i){return new(i||t)};static \u0275pipe=ca({name:"slice",type:t,pure:false})}return t})();var Ym=(()=>{class t{static \u0275fac=function(i){return new(i||t)};static \u0275mod=M({type:t});static \u0275inj=I({})}return t})();function ba(t,n){n=encodeURIComponent(n);for(let e of t.split(";")){let i=e.indexOf("="),[r,o]=i==-1?[e,""]:[e.slice(0,i),e.slice(i+1)];if(r.trim()===n)return decodeURIComponent(o)}return null}var qA=(()=>{class t{build(){return new XMLHttpRequest}static \u0275fac=function(i){return new(i||t)};static \u0275prov=D({token:t,factory:t.\u0275fac})}return t})(),Zm=(()=>{class t{static \u0275fac=function(i){return new(i||t)};static \u0275prov=N({token:t,factory:function(i){let r=null;return i?r=new(i||t):r=E(qA),r},providedIn:"root"})}return t})();var Km="browser";function Zw(t){return t===Km}var Xm=(()=>{class t{static \u0275prov=N({token:t,providedIn:"root",factory:()=>new Qm(d(S$1),window)})}return t})(),Qm=class{document;window;offset=()=>[0,0];constructor(n,e){this.document=n,this.window=e;}setOffset(n){Array.isArray(n)?this.offset=()=>n:this.offset=n;}getScrollPosition(){return [this.window.scrollX,this.window.scrollY]}scrollToPosition(n,e){this.window.scrollTo(B(g({},e),{left:n[0],top:n[1]}));}scrollToAnchor(n,e){let i=ZA(this.document,n);i&&(this.scrollToElement(i,e),i.focus({preventScroll:true}));}setHistoryScrollRestoration(n){try{this.window.history.scrollRestoration=n;}catch(e){console.warn(on$1(2400,false));}}scrollToElement(n,e){let i=n.getBoundingClientRect(),r=i.left+this.window.pageXOffset,o=i.top+this.window.pageYOffset,s=this.offset();this.window.scrollTo(B(g({},e),{left:r-s[0],top:o-s[1]}));}};function ZA(t,n){let e=t.getElementById(n)||t.getElementsByName(n)[0];if(e)return e;if(typeof t.createTreeWalker=="function"&&t.body&&typeof t.body.attachShadow=="function"){let i=t.createTreeWalker(t.body,NodeFilter.SHOW_ELEMENT),r=i.currentNode;for(;r;){let o=r.shadowRoot;if(o){let s=o.getElementById(n)||o.querySelector(`[name="${n}"]`);if(s)return s}r=i.nextNode();}}return null}var Da=class{_doc;constructor(n){this._doc=n;}manager},Ad=(()=>{class t extends Da{constructor(e){super(e);}supports(e){return  true}addEventListener(e,i,r,o){return e.addEventListener(i,r,o),()=>this.removeEventListener(e,i,r,o)}removeEventListener(e,i,r,o){return e.removeEventListener(i,r,o)}static \u0275fac=function(i){return new(i||t)(E(S$1))};static \u0275prov=N({token:t,factory:t.\u0275fac})}return t})(),Fd=new m$1(""),ng=(()=>{class t{_zone;_plugins;_eventNameToPlugin=new Map;constructor(e,i){this._zone=i,e.forEach(s=>{s.manager=this;});let r=e.filter(s=>!(s instanceof Ad));this._plugins=r.slice().reverse();let o=e.find(s=>s instanceof Ad);o&&this._plugins.push(o);}addEventListener(e,i,r,o){return this._findPluginFor(i).addEventListener(e,i,r,o)}getZone(){return this._zone}_findPluginFor(e){let i=this._eventNameToPlugin.get(e);if(i)return i;if(i=this._plugins.find(o=>o.supports(e)),!i)throw new y(5101,false);return this._eventNameToPlugin.set(e,i),i}static \u0275fac=function(i){return new(i||t)(E(Fd),E(w))};static \u0275prov=N({token:t,factory:t.\u0275fac})}return t})(),Jm="ng-app-id";function Qw(t){for(let n of t)n.remove();}function Kw(t,n){let e=n.createElement("style");return e.textContent=t,e}function KA(t,n,e,i){let r=t.head?.querySelectorAll(`style[${Jm}="${n}"],link[${Jm}="${n}"]`);if(!r||r.length===0)return  false;for(let o of r)o.removeAttribute(Jm),o instanceof HTMLLinkElement?i.set(o.href.slice(o.href.lastIndexOf("/")+1),{usage:0,elements:[o]}):o.textContent&&e.set(o.textContent,{usage:0,elements:[o]});return  true}function tg(t,n){let e=n.createElement("link");return e.setAttribute("rel","stylesheet"),e.setAttribute("href",t),e}var ig=(()=>{class t{doc;appId;nonce;inline=new Map;external=new Map;hosts=new Set;constructor(e,i,r,o={}){this.doc=e,this.appId=i,this.nonce=r,KA(e,i,this.inline,this.external)&&this.hosts.add(e.head);}addStyles(e,i){for(let r of e)this.addUsage(r,this.inline,Kw);i?.forEach(r=>this.addUsage(r,this.external,tg));}removeStyles(e,i){for(let r of e)this.removeUsage(r,this.inline);i?.forEach(r=>this.removeUsage(r,this.external));}addUsage(e,i,r){let o=i.get(e);o?o.usage++:i.set(e,{usage:1,elements:[...this.hosts].map(s=>this.addElement(s,r(e,this.doc)))});}removeUsage(e,i){let r=i.get(e);r&&(r.usage--,r.usage<=0&&(Qw(r.elements),i.delete(e)));}ngOnDestroy(){for(let[,{elements:e}]of [...this.inline,...this.external])Qw(e);this.hosts.clear();}addHost(e){if(!this.hosts.has(e)){this.hosts.add(e);for(let[i,{elements:r}]of this.inline)r.push(this.addElement(e,Kw(i,this.doc)));for(let[i,{elements:r}]of this.external)r.push(this.addElement(e,tg(i,this.doc)));}}removeHost(e){this.hosts.delete(e);for(let i of [...this.inline.values(),...this.external.values()]){let r=[];for(let o of i.elements)o.parentNode===e?o.remove():r.push(o);i.elements=r;}}addElement(e,i){return this.nonce&&i.setAttribute("nonce",this.nonce),e.appendChild(i)}static \u0275fac=function(i){return new(i||t)(E(S$1),E(li$1),E(Or$1,8),E(Nr$1))};static \u0275prov=N({token:t,factory:t.\u0275fac})}return t})(),eg={svg:"http://www.w3.org/2000/svg",xhtml:"http://www.w3.org/1999/xhtml",xlink:"http://www.w3.org/1999/xlink",xml:"http://www.w3.org/XML/1998/namespace",xmlns:"http://www.w3.org/2000/xmlns/",math:"http://www.w3.org/1998/Math/MathML"},rg=/%COMP%/g;var Jw="%COMP%",XA=`_nghost-${Jw}`,JA=`_ngcontent-${Jw}`,eN=true,tN=new m$1("",{factory:()=>eN});function nN(t){return JA.replace(rg,t)}function iN(t){return XA.replace(rg,t)}function eC(t,n){return n.map(e=>e.replace(rg,t))}var og=(()=>{class t{eventManager;sharedStylesHost;appId;removeStylesOnCompDestroy;doc;ngZone;nonce;tracingService;rendererByCompId=new Map;defaultRenderer;constructor(e,i,r,o,s,a,c=null,l=null){this.eventManager=e,this.sharedStylesHost=i,this.appId=r,this.removeStylesOnCompDestroy=o,this.doc=s,this.ngZone=a,this.nonce=c,this.tracingService=l,this.defaultRenderer=new wa(e,s,a,this.tracingService);}createRenderer(e,i){if(!e||!i)return this.defaultRenderer;let r=this.getOrCreateRenderer(e,i);return r instanceof Od?r.applyToHost(e):r instanceof Ca&&r.applyStyles(),r}getOrCreateRenderer(e,i){let r=this.rendererByCompId,o=r.get(i.id);if(!o){let s=this.doc,a=this.ngZone,c=this.eventManager,l=this.sharedStylesHost,u=this.removeStylesOnCompDestroy,f=this.tracingService;switch(i.encapsulation){case mn.Emulated:o=new Od(c,l,i,this.appId,u,s,a,f);break;case mn.ShadowDom:return new Nd(c,e,i,s,a,this.nonce,f,l);case mn.ExperimentalIsolatedShadowDom:return new Nd(c,e,i,s,a,this.nonce,f);default:o=new Ca(c,l,i,u,s,a,f);break}r.set(i.id,o);}return o}ngOnDestroy(){this.rendererByCompId.clear();}componentReplaced(e){this.rendererByCompId.delete(e);}static \u0275fac=function(i){return new(i||t)(E(ng),E(Br$1),E(li$1),E(tN),E(S$1),E(w),E(Or$1),E(gn,8))};static \u0275prov=N({token:t,factory:t.\u0275fac})}return t})(),wa=class{eventManager;doc;ngZone;tracingService;data=Object.create(null);throwOnSyntheticProps=true;constructor(n,e,i,r){this.eventManager=n,this.doc=e,this.ngZone=i,this.tracingService=r;}destroy(){}destroyNode=null;createElement(n,e){return e?this.doc.createElementNS(eg[e]||e,n):this.doc.createElement(n)}createComment(n){return this.doc.createComment(n)}createText(n){return this.doc.createTextNode(n)}appendChild(n,e){(Xw(n)?n.content:n).appendChild(e);}insertBefore(n,e,i){n&&(Xw(n)?n.content:n).insertBefore(e,i);}removeChild(n,e){e.remove();}selectRootElement(n,e){let i=typeof n=="string"?this.doc.querySelector(n):n;if(!i)throw new y(-5104,false);return e||(i.textContent=""),i}parentNode(n){return n.parentNode}nextSibling(n){return n.nextSibling}setAttribute(n,e,i,r){if(r){e=r+":"+e;let o=eg[r];o?n.setAttributeNS(o,e,i):n.setAttribute(e,i);}else n.setAttribute(e,i);}removeAttribute(n,e,i){if(i){let r=eg[i];r?n.removeAttributeNS(r,e):n.removeAttribute(`${i}:${e}`);}else n.removeAttribute(e);}addClass(n,e){n.classList.add(e);}removeClass(n,e){n.classList.remove(e);}setStyle(n,e,i,r){r&(jn.DashCase|jn.Important)?n.style.setProperty(e,i,r&jn.Important?"important":""):n.style[e]=i;}removeStyle(n,e,i){i&jn.DashCase?n.style.removeProperty(e):n.style[e]="";}setProperty(n,e,i){n!=null&&(n[e]=i);}setValue(n,e){n.nodeValue=e;}listen(n,e,i,r){if(typeof n=="string"&&(n=Ut$1().getGlobalEventTarget(this.doc,n),!n))throw new y(5102,false);let o=this.decoratePreventDefault(i);return this.tracingService?.wrapEventListener&&(o=this.tracingService.wrapEventListener(n,e,o)),this.eventManager.addEventListener(n,e,o,r)}decoratePreventDefault(n){return e=>{if(e==="__ngUnwrap__")return n;n(e)===false&&e.preventDefault();}}};function Xw(t){return t.tagName==="TEMPLATE"&&t.content!==void 0}var Nd=class extends wa{hostEl;sharedStylesHost;shadowRoot;constructor(n,e,i,r,o,s,a,c){super(n,r,o,a),this.hostEl=e,this.sharedStylesHost=c,this.shadowRoot=e.attachShadow({mode:"open"}),this.sharedStylesHost&&this.sharedStylesHost.addHost(this.shadowRoot);let l=i.styles;l=eC(i.id,l);for(let f of l){let h=document.createElement("style");s&&h.setAttribute("nonce",s),h.textContent=f,this.shadowRoot.appendChild(h);}let u=i.getExternalStyles?.();if(u)for(let f of u){let h=tg(f,r);s&&h.setAttribute("nonce",s),this.shadowRoot.appendChild(h);}}nodeOrShadowRoot(n){return n===this.hostEl?this.shadowRoot:n}appendChild(n,e){return super.appendChild(this.nodeOrShadowRoot(n),e)}insertBefore(n,e,i){return super.insertBefore(this.nodeOrShadowRoot(n),e,i)}removeChild(n,e){return super.removeChild(null,e)}parentNode(n){return this.nodeOrShadowRoot(super.parentNode(this.nodeOrShadowRoot(n)))}destroy(){this.sharedStylesHost&&this.sharedStylesHost.removeHost(this.shadowRoot);}},Ca=class extends wa{sharedStylesHost;removeStylesOnCompDestroy;styles;styleUrls;constructor(n,e,i,r,o,s,a,c){super(n,o,s,a),this.sharedStylesHost=e,this.removeStylesOnCompDestroy=r;let l=i.styles;this.styles=c?eC(c,l):l,this.styleUrls=i.getExternalStyles?.(c);}applyStyles(){this.sharedStylesHost.addStyles(this.styles,this.styleUrls);}destroy(){this.removeStylesOnCompDestroy&&Yi$1.size===0&&this.sharedStylesHost.removeStyles(this.styles,this.styleUrls);}},Od=class extends Ca{contentAttr;hostAttr;constructor(n,e,i,r,o,s,a,c){let l=r+"-"+i.id;super(n,e,i,o,s,a,c,l),this.contentAttr=nN(l),this.hostAttr=iN(l);}applyToHost(n){this.applyStyles(),this.setAttribute(n,this.hostAttr,"");}createElement(n,e){let i=super.createElement(n,e);return super.setAttribute(i,this.contentAttr,""),i}};var Pd=class t extends _a{supportsDOMEvents=true;static makeCurrent(){zm(new t);}onAndCancel(n,e,i,r){return n.addEventListener(e,i,r),()=>{n.removeEventListener(e,i,r);}}dispatchEvent(n,e){n.dispatchEvent(e);}remove(n){n.remove();}createElement(n,e){return e=e||this.getDefaultDocument(),e.createElement(n)}createHtmlDocument(){return document.implementation.createHTMLDocument("fakeTitle")}getDefaultDocument(){return document}isElementNode(n){return n.nodeType===Node.ELEMENT_NODE}isShadowRoot(n){return n instanceof DocumentFragment}getGlobalEventTarget(n,e){return e==="window"?window:e==="document"?n:e==="body"?n.body:null}getBaseHref(n){let e=rN();return e==null?null:oN(e)}resetBaseElement(){Ea=null;}getUserAgent(){return window.navigator.userAgent}getCookie(n){return ba(document.cookie,n)}},Ea=null;function rN(){return Ea=Ea||document.head.querySelector("base"),Ea?Ea.getAttribute("href"):null}function oN(t){return new URL(t,document.baseURI).pathname}var Ld=class{addToWindow(n){gt$1.getAngularTestability=(i,r=true)=>{let o=n.findTestabilityInTree(i,r);if(o==null)throw new y(5103,false);return o},gt$1.getAllAngularTestabilities=()=>n.getAllTestabilities(),gt$1.getAllAngularRootElements=()=>n.getAllRootElements();let e=i=>{let r=gt$1.getAllAngularTestabilities(),o=r.length,s=function(){o--,o==0&&i();};r.forEach(a=>{a.whenStable(s);});};gt$1.frameworkStabilizers||(gt$1.frameworkStabilizers=[]),gt$1.frameworkStabilizers.push(e);}findTestabilityInTree(n,e,i){if(e==null)return null;let r=n.getTestability(e);return r??(i?Ut$1().isShadowRoot(e)?this.findTestabilityInTree(n,e.host,true):this.findTestabilityInTree(n,e.parentElement,true):null)}},tC=["alt","control","meta","shift"],sN={"\b":"Backspace","	":"Tab","\x7F":"Delete","\x1B":"Escape",Del:"Delete",Esc:"Escape",Left:"ArrowLeft",Right:"ArrowRight",Up:"ArrowUp",Down:"ArrowDown",Menu:"ContextMenu",Scroll:"ScrollLock",Win:"OS"},aN={alt:t=>t.altKey,control:t=>t.ctrlKey,meta:t=>t.metaKey,shift:t=>t.shiftKey},nC=(()=>{class t extends Da{constructor(e){super(e);}supports(e){return t.parseEventName(e)!=null}addEventListener(e,i,r,o){let s=t.parseEventName(i),a=t.eventCallback(s.fullKey,r,this.manager.getZone());return this.manager.getZone().runOutsideAngular(()=>Ut$1().onAndCancel(e,s.domEventName,a,o))}static parseEventName(e){let i=e.toLowerCase().split("."),r=i.shift();if(i.length===0||!(r==="keydown"||r==="keyup"))return null;let o=t._normalizeKey(i.pop()),s="",a=i.indexOf("code");if(a>-1&&(i.splice(a,1),s="code."),tC.forEach(l=>{let u=i.indexOf(l);u>-1&&(i.splice(u,1),s+=l+".");}),s+=o,i.length!=0||o.length===0)return null;let c={};return c.domEventName=r,c.fullKey=s,c}static matchEventFullKeyCode(e,i){let r=sN[e.key]||e.key,o="";return i.indexOf("code.")>-1&&(r=e.code,o="code."),r==null||!r?false:(r=r.toLowerCase(),r===" "?r="space":r==="."&&(r="dot"),tC.forEach(s=>{if(s!==r){let a=aN[s];a(e)&&(o+=s+".");}}),o+=r,o===i)}static eventCallback(e,i,r){return o=>{t.matchEventFullKeyCode(o,e)&&r.runGuarded(()=>i(o));}}static _normalizeKey(e){return e==="esc"?"escape":e}static \u0275fac=function(i){return new(i||t)(E(S$1))};static \u0275prov=N({token:t,factory:t.\u0275fac})}return t})();function cN(){Pd.makeCurrent();}function lN(){return new xt$1}function dN(){return Fp(document),document}var uN=[{provide:Nr$1,useValue:Km},{provide:Ml,useValue:cN,multi:true},{provide:S$1,useFactory:dN}],fN=Hm(Hw,"browser",uN);var hN=[{provide:Oo,useClass:Ld},{provide:Dd,useClass:la,deps:[w,da,Oo]},{provide:la,useClass:la,deps:[w,da,Oo]}],pN=[{provide:Ps$1,useValue:"root"},{provide:xt$1,useFactory:lN},{provide:Fd,useClass:Ad,multi:true},{provide:Fd,useClass:nC,multi:true},og,{provide:Br$1,useClass:ig},{provide:ig,useExisting:Br$1},ng,{provide:Je$1,useExisting:og},[]],mN=(()=>{class t{constructor(){}static \u0275fac=function(i){return new(i||t)};static \u0275mod=M({type:t});static \u0275inj=I({providers:[...pN,...hN],imports:[Ym,Fw]})}return t})();var Wn=class t{headers;normalizedNames=new Map;lazyInit;lazyUpdate=null;constructor(n){n?typeof n=="string"?this.lazyInit=()=>{this.headers=new Map,n.split(`
`).forEach(e=>{let i=e.indexOf(":");if(i>0){let r=e.slice(0,i),o=e.slice(i+1).trim();this.addHeaderEntry(r,o);}});}:typeof Headers<"u"&&n instanceof Headers?(this.headers=new Map,n.forEach((e,i)=>{this.addHeaderEntry(i,e);})):this.lazyInit=()=>{this.headers=new Map,Object.entries(n).forEach(([e,i])=>{this.setHeaderEntries(e,i);});}:this.headers=new Map;}has(n){return this.init(),this.headers.has(n.toLowerCase())}get(n){this.init();let e=this.headers.get(n.toLowerCase());return e&&e.length>0?e[0]:null}keys(){return this.init(),Array.from(this.normalizedNames.values())}getAll(n){return this.init(),this.headers.get(n.toLowerCase())||null}append(n,e){return this.clone({name:n,value:e,op:"a"})}set(n,e){return this.clone({name:n,value:e,op:"s"})}delete(n,e){return this.clone({name:n,value:e,op:"d"})}maybeSetNormalizedName(n,e){this.normalizedNames.has(e)||this.normalizedNames.set(e,n);}init(){this.lazyInit&&(this.lazyInit instanceof t?this.copyFrom(this.lazyInit):this.lazyInit(),this.lazyInit=null,this.lazyUpdate&&(this.lazyUpdate.forEach(n=>this.applyUpdate(n)),this.lazyUpdate=null));}copyFrom(n){n.init(),Array.from(n.headers.keys()).forEach(e=>{this.headers.set(e,n.headers.get(e)),this.normalizedNames.set(e,n.normalizedNames.get(e));});}clone(n){let e=new t;return e.lazyInit=this.lazyInit&&this.lazyInit instanceof t?this.lazyInit:this,e.lazyUpdate=(this.lazyUpdate||[]).concat([n]),e}applyUpdate(n){let e=n.name.toLowerCase();switch(n.op){case "a":case "s":let i=n.value;if(typeof i=="string"&&(i=[i]),i.length===0)return;this.maybeSetNormalizedName(n.name,e);let r=(n.op==="a"?this.headers.get(e):void 0)||[];r.push(...i),this.headers.set(e,r);break;case "d":let o=n.value;if(!o)this.headers.delete(e),this.normalizedNames.delete(e);else {let s=this.headers.get(e);if(!s)return;s=s.filter(a=>o.indexOf(a)===-1),s.length===0?(this.headers.delete(e),this.normalizedNames.delete(e)):this.headers.set(e,s);}break}}addHeaderEntry(n,e){let i=n.toLowerCase();this.maybeSetNormalizedName(n,i),this.headers.has(i)?this.headers.get(i).push(e):this.headers.set(i,[e]);}setHeaderEntries(n,e){let i=(Array.isArray(e)?e:[e]).map(o=>o.toString()),r=n.toLowerCase();this.headers.set(r,i),this.maybeSetNormalizedName(n,r);}forEach(n){this.init(),Array.from(this.normalizedNames.keys()).forEach(e=>n(this.normalizedNames.get(e),this.headers.get(e)));}};var jd=class{map=new Map;set(n,e){return this.map.set(n,e),this}get(n){return this.map.has(n)||this.map.set(n,n.defaultValue()),this.map.get(n)}delete(n){return this.map.delete(n),this}has(n){return this.map.has(n)}keys(){return this.map.keys()}},Bd=class{encodeKey(n){return iC(n)}encodeValue(n){return iC(n)}decodeKey(n){return decodeURIComponent(n)}decodeValue(n){return decodeURIComponent(n)}};function gN(t,n){let e=new Map;return t.length>0&&t.replace(/^\?/,"").split("&").forEach(r=>{let o=r.indexOf("="),[s,a]=o==-1?[n.decodeKey(r),""]:[n.decodeKey(r.slice(0,o)),n.decodeValue(r.slice(o+1))],c=e.get(s)||[];c.push(a),e.set(s,c);}),e}var vN=/%(\d[a-f0-9])/gi,_N={40:"@","3A":":",24:"$","2C":",","3B":";","3D":"=","3F":"?","2F":"/"};function iC(t){return encodeURIComponent(t).replace(vN,(n,e)=>_N[e]??n)}function Vd(t){return `${t}`}var pi$1=class t{map;encoder;updates=null;cloneFrom=null;constructor(n={}){if(this.encoder=n.encoder||new Bd,n.fromString){if(n.fromObject)throw new y(2805,false);this.map=gN(n.fromString,this.encoder);}else n.fromObject?(this.map=new Map,Object.keys(n.fromObject).forEach(e=>{let i=n.fromObject[e],r=Array.isArray(i)?i.map(Vd):[Vd(i)];this.map.set(e,r);})):this.map=null;}has(n){return this.init(),this.map.has(n)}get(n){this.init();let e=this.map.get(n);return e?e[0]:null}getAll(n){return this.init(),this.map.get(n)||null}keys(){return this.init(),Array.from(this.map.keys())}append(n,e){return this.clone({param:n,value:e,op:"a"})}appendAll(n){let e=[];return Object.keys(n).forEach(i=>{let r=n[i];Array.isArray(r)?r.forEach(o=>{e.push({param:i,value:o,op:"a"});}):e.push({param:i,value:r,op:"a"});}),this.clone(e)}set(n,e){return this.clone({param:n,value:e,op:"s"})}delete(n,e){return this.clone({param:n,value:e,op:"d"})}toString(){return this.init(),this.keys().map(n=>{let e=this.encoder.encodeKey(n);return this.map.get(n).map(i=>e+"="+this.encoder.encodeValue(i)).join("&")}).filter(n=>n!=="").join("&")}clone(n){let e=new t({encoder:this.encoder});return e.cloneFrom=this.cloneFrom||this,e.updates=(this.updates||[]).concat(n),e}init(){this.map===null&&(this.map=new Map),this.cloneFrom!==null&&(this.cloneFrom.init(),this.cloneFrom.keys().forEach(n=>this.map.set(n,this.cloneFrom.map.get(n))),this.updates.forEach(n=>{switch(n.op){case "a":case "s":let e=(n.op==="a"?this.map.get(n.param):void 0)||[];e.push(Vd(n.value)),this.map.set(n.param,e);break;case "d":if(n.value!==void 0){let i=this.map.get(n.param)||[],r=i.indexOf(Vd(n.value));r!==-1&&i.splice(r,1),i.length>0?this.map.set(n.param,i):this.map.delete(n.param);}else {this.map.delete(n.param);break}}}),this.cloneFrom=this.updates=null);}};function yN(t){switch(t){case "DELETE":case "GET":case "HEAD":case "OPTIONS":case "JSONP":return  false;default:return  true}}function rC(t){return typeof ArrayBuffer<"u"&&t instanceof ArrayBuffer}function oC(t){return typeof Blob<"u"&&t instanceof Blob}function sC(t){return typeof FormData<"u"&&t instanceof FormData}function bN(t){return typeof URLSearchParams<"u"&&t instanceof URLSearchParams}var xa="Content-Type",Hd="Accept",lC="text/plain",dC="application/json",uC=`${dC}, ${lC}, */*`,Lo=class t{url;body=null;headers;context;reportProgress=false;reportUploadProgress=false;reportDownloadProgress=false;withCredentials=false;credentials;keepalive=false;cache;priority;mode;redirect;referrer;integrity;referrerPolicy;responseType="json";method;params;urlWithParams;transferCache;timeout;constructor(n,e,i,r){this.url=e,this.method=n.toUpperCase();let o;if(yN(this.method)||r?(this.body=i!==void 0?i:null,o=r):o=i,o){if(this.reportProgress=!!o.reportProgress,this.reportUploadProgress=!!o.reportUploadProgress,this.reportDownloadProgress=!!o.reportDownloadProgress,this.withCredentials=!!o.withCredentials,this.keepalive=!!o.keepalive,o.responseType&&(this.responseType=o.responseType),o.headers&&(this.headers=o.headers),o.context&&(this.context=o.context),o.params&&(this.params=o.params),o.priority&&(this.priority=o.priority),o.cache&&(this.cache=o.cache),o.credentials&&(this.credentials=o.credentials),typeof o.timeout=="number"){if(o.timeout<1||!Number.isInteger(o.timeout))throw new y(2822,"");this.timeout=o.timeout;}o.mode&&(this.mode=o.mode),o.redirect&&(this.redirect=o.redirect),o.integrity&&(this.integrity=o.integrity),o.referrer&&(this.referrer=o.referrer),o.referrerPolicy&&(this.referrerPolicy=o.referrerPolicy),this.transferCache=o.transferCache;}if(this.headers??=new Wn,this.context??=new jd,!this.params)this.params=new pi$1,this.urlWithParams=e;else {let s=this.params.toString();if(s.length===0)this.urlWithParams=e;else {let a=e.indexOf("?"),c=a===-1?"?":a<e.length-1?"&":"";this.urlWithParams=e+c+s;}}}serializeBody(){return this.body===null?null:typeof this.body=="string"||rC(this.body)||oC(this.body)||sC(this.body)||bN(this.body)?this.body:this.body instanceof pi$1?this.body.toString():typeof this.body=="object"||typeof this.body=="boolean"||Array.isArray(this.body)?JSON.stringify(this.body):this.body.toString()}detectContentTypeHeader(){return this.body===null||sC(this.body)?null:oC(this.body)?this.body.type||null:rC(this.body)?null:typeof this.body=="string"?lC:this.body instanceof pi$1?"application/x-www-form-urlencoded;charset=UTF-8":typeof this.body=="object"||typeof this.body=="number"||typeof this.body=="boolean"?dC:null}clone(n={}){let e=n.method||this.method,i=n.url||this.url,r=n.responseType||this.responseType,o=n.keepalive??this.keepalive,s=n.priority||this.priority,a=n.cache||this.cache,c=n.mode||this.mode,l=n.redirect||this.redirect,u=n.credentials||this.credentials,f=n.referrer||this.referrer,h=n.integrity||this.integrity,p=n.referrerPolicy||this.referrerPolicy,v=n.transferCache??this.transferCache,_=n.timeout??this.timeout,x=n.body!==void 0?n.body:this.body,Y=n.withCredentials??this.withCredentials,$=n.reportProgress??this.reportProgress,te=n.reportUploadProgress??this.reportUploadProgress,Ct=n.reportDownloadProgress??this.reportDownloadProgress,Ii=n.headers||this.headers,Be=n.params||this.params,Si=n.context??this.context;return n.setHeaders!==void 0&&(Ii=Object.keys(n.setHeaders).reduce((Mi,Jn)=>Mi.set(Jn,n.setHeaders[Jn]),Ii)),n.setParams&&(Be=Object.keys(n.setParams).reduce((Mi,Jn)=>Mi.set(Jn,n.setParams[Jn]),Be)),new t(e,i,x,{params:Be,headers:Ii,context:Si,reportProgress:$,reportUploadProgress:te,reportDownloadProgress:Ct,responseType:r,withCredentials:Y,transferCache:v,keepalive:o,cache:a,priority:s,timeout:_,mode:c,redirect:l,credentials:u,referrer:f,integrity:h,referrerPolicy:p})}},mi$1=(function(t){return t[t.Sent=0]="Sent",t[t.UploadProgress=1]="UploadProgress",t[t.ResponseHeader=2]="ResponseHeader",t[t.DownloadProgress=3]="DownloadProgress",t[t.Response=4]="Response",t[t.User=5]="User",t})(mi$1||{}),Vo=class{headers;status;statusText;url;ok;type;redirected;responseType;constructor(n,e=200,i="OK"){this.headers=n.headers||new Wn,this.status=n.status!==void 0?n.status:e,this.statusText=n.statusText||i,this.url=n.url||null,this.redirected=n.redirected,this.responseType=n.responseType,this.ok=this.status>=200&&this.status<300;}},Ia=class t extends Vo{constructor(n={}){super(n);}type=mi$1.ResponseHeader;clone(n={}){return new t({headers:n.headers||this.headers,status:n.status!==void 0?n.status:this.status,statusText:n.statusText||this.statusText,url:n.url||this.url||void 0})}},jo=class t extends Vo{body;constructor(n={}){super(n),this.body=n.body!==void 0?n.body:null;}type=mi$1.Response;clone(n={}){return new t({body:n.body!==void 0?n.body:this.body,headers:n.headers||this.headers,status:n.status!==void 0?n.status:this.status,statusText:n.statusText||this.statusText,url:n.url||this.url||void 0,redirected:n.redirected??this.redirected,responseType:n.responseType??this.responseType})}},Gn=class extends Vo{name="HttpErrorResponse";message;error;ok=false;constructor(n){super(n,0,"Unknown Error"),this.status>=200&&this.status<300?this.message=`Http failure during parsing for ${n.url||"(unknown url)"}`:this.message=`Http failure response for ${n.url||"(unknown url)"}: ${n.status} ${n.statusText}`,this.error=n.error||null;}},fC=200,DN=204;var wN=/^\)\]\}',?\n/,hC=new m$1("",{factory:()=>null}),Ud=(()=>{class t{fetchImpl=d(ag,{optional:true})?.fetch??((...e)=>globalThis.fetch(...e));ngZone=d(w);destroyRef=d(ot$1);maxResponseSize=d(hC);handle(e){return new J(i=>{let r=new AbortController;this.doRequest(e,r.signal,i).then(cg,s=>i.error(new Gn({error:s})));let o;return e.timeout&&(o=this.ngZone.runOutsideAngular(()=>setTimeout(()=>{r.signal.aborted||r.abort(new DOMException("signal timed out","TimeoutError"));},e.timeout))),()=>{o!==void 0&&clearTimeout(o),r.abort();}})}doRequest(e,i,r){return me(this,null,function*(){let o=this.createRequestInit(e),s;try{let x=this.ngZone.runOutsideAngular(()=>this.fetchImpl(e.urlWithParams,g({signal:i},o)));CN(x),r.next({type:mi$1.Sent}),s=yield x;}catch(x){r.error(new Gn({error:x,status:x.status??0,statusText:x.statusText,url:e.urlWithParams,headers:x.headers}));return}let a=new Wn(s.headers),c=s.statusText,l=s.url||e.urlWithParams,u=s.status,f=null,h=e.reportProgress||e.reportDownloadProgress;if(h&&r.next(new Ia({headers:a,status:u,statusText:c,url:l})),s.body){let x=s.headers.get("content-length"),Y=x!==null?Number(x):NaN;this.maxResponseSize!==null&&Number.isFinite(Y)&&Y>this.maxResponseSize&&aC(this.maxResponseSize);let $=[],te=s.body.getReader(),Ct=0,Ii,Be,Si=typeof Zone<"u"&&Zone.current,Mi=false;if(yield this.ngZone.runOutsideAngular(()=>me(this,null,function*(){for(;;){if(this.destroyRef.destroyed){yield te.cancel(),Mi=true;break}let{done:fs,value:bf}=yield te.read();if(fs)break;if($.push(bf),Ct+=bf.length,this.maxResponseSize!==null&&Ct>this.maxResponseSize&&(yield te.cancel(),aC(this.maxResponseSize)),h){Be=e.responseType==="text"?(Be??"")+(Ii??=new TextDecoder).decode(bf,{stream:true}):void 0;let qv=()=>r.next({type:mi$1.DownloadProgress,total:Number.isFinite(Y)?Y:void 0,loaded:Ct,partialText:Be});Si?Si.run(qv):qv();}}})),Mi){r.complete();return}let Jn=this.concatChunks($,Ct);try{let fs=s.headers.get(xa)??"";f=this.parseBody(e,Jn,fs,u);}catch(fs){r.error(new Gn({error:fs,headers:new Wn(s.headers),status:s.status,statusText:s.statusText,url:s.url||e.urlWithParams}));return}}u===0&&(u=f?fC:0);let p=u>=200&&u<300,v=s.redirected,_=s.type;p?(r.next(new jo({body:f,headers:a,status:u,statusText:c,url:l,redirected:v,responseType:_})),r.complete()):r.error(new Gn({error:f,headers:a,status:u,statusText:c,url:l,redirected:v,responseType:_}));})}parseBody(e,i,r,o){switch(e.responseType){case "json":let s=new TextDecoder().decode(i).replace(wN,"");if(s==="")return null;try{return JSON.parse(s)}catch(a){if(o<200||o>=300)return s;throw a}case "text":return new TextDecoder().decode(i);case "blob":return new Blob([i],{type:r});case "arraybuffer":return i.buffer}}createRequestInit(e){if(e.reportUploadProgress)throw new y(2824,false);let i={},r;if(r=e.credentials,e.withCredentials&&(r="include"),e.headers.forEach((o,s)=>i[o]=s.join(",")),e.headers.has(Hd)||(i[Hd]=uC),!e.headers.has(xa)){let o=e.detectContentTypeHeader();o!==null&&(i[xa]=o);}return {body:e.serializeBody(),method:e.method,headers:i,credentials:r,keepalive:e.keepalive,cache:e.cache,priority:e.priority,mode:e.mode,redirect:e.redirect,referrer:e.referrer,integrity:e.integrity,referrerPolicy:e.referrerPolicy}}concatChunks(e,i){let r=new Uint8Array(i),o=0;for(let s of e)r.set(s,o),o+=s.length;return r}static \u0275fac=function(i){return new(i||t)};static \u0275prov=D({token:t,factory:t.\u0275fac})}return t})(),ag=class{};function cg(){}function CN(t){t.then(cg,cg);}function aC(t){throw new y(2825,false)}function pC(t,n){return n(t)}function EN(t,n){return (e,i)=>n.intercept(e,{handle:r=>t(r,i)})}function xN(t,n,e){return (i,r)=>rt$1(e,()=>n(i,o=>t(o,r)))}var mC=new m$1(""),dg=new m$1("",{factory:()=>[]}),gC=new m$1(""),ug=new m$1("",{factory:()=>true});function IN(){let t=null;return (n,e)=>{t===null&&(t=(d(mC,{optional:true})??[]).reduceRight(EN,pC));let i=d(Eo);if(d(ug)){let o=i.add();return t(n,e).pipe(Li$1(o))}else return t(n,e)}}var $d=(()=>{class t{static \u0275fac=function(i){return new(i||t)};static \u0275prov=N({token:t,factory:function(i){let r=null;return i?r=new(i||t):r=E(Ud),r},providedIn:"root"})}return t})();var zd=(()=>{class t{backend;injector;chain=null;pendingTasks=d(Eo);contributeToStability=d(ug);constructor(e,i){this.backend=e,this.injector=i;}handle(e){if(this.chain===null){let i=Array.from(new Set([...this.injector.get(dg),...this.injector.get(gC,[])]));this.chain=i.reduceRight((r,o)=>xN(r,o,this.injector),pC);}if(this.contributeToStability){let i=this.pendingTasks.add();return this.chain(e,r=>this.backend.handle(r)).pipe(Li$1(i))}else return this.chain(e,i=>this.backend.handle(i))}static \u0275fac=function(i){return new(i||t)(E($d),E(we))};static \u0275prov=N({token:t,factory:t.\u0275fac,providedIn:"root"})}return t})(),fg=(()=>{class t{static \u0275fac=function(i){return new(i||t)};static \u0275prov=N({token:t,factory:function(i){let r=null;return i?r=new(i||t):r=E(zd),r},providedIn:"root"})}return t})();function sg(t,n){return {body:n,headers:t.headers,context:t.context,observe:t.observe,params:t.params,reportProgress:t.reportProgress,responseType:t.responseType,withCredentials:t.withCredentials,credentials:t.credentials,transferCache:t.transferCache,timeout:t.timeout,keepalive:t.keepalive,priority:t.priority,cache:t.cache,mode:t.mode,redirect:t.redirect,integrity:t.integrity,referrer:t.referrer,referrerPolicy:t.referrerPolicy}}var Gd=(()=>{class t{handler;constructor(e){this.handler=e;}request(e,i,r={}){let o;if(e instanceof Lo)o=e;else {let c;r.headers instanceof Wn?c=r.headers:c=new Wn(r.headers);let l;r.params&&(r.params instanceof pi$1?l=r.params:l=new pi$1({fromObject:r.params})),o=new Lo(e,i,r.body!==void 0?r.body:null,{headers:c,context:r.context,params:l,reportProgress:r.reportProgress,reportUploadProgress:r.reportUploadProgress,reportDownloadProgress:r.reportDownloadProgress,responseType:r.responseType||"json",withCredentials:r.withCredentials,transferCache:r.transferCache,keepalive:r.keepalive,priority:r.priority,cache:r.cache,mode:r.mode,redirect:r.redirect,credentials:r.credentials,referrer:r.referrer,referrerPolicy:r.referrerPolicy,integrity:r.integrity,timeout:r.timeout});}let s=k(o).pipe(Pi$1(c=>this.handler.handle(c)));if(e instanceof Lo||r.observe==="events")return s;let a=s.pipe(ue(c=>c instanceof jo));switch(r.observe||"body"){case "body":switch(o.responseType){case "arraybuffer":return a.pipe(oe(c=>{if(c.body!==null&&!(c.body instanceof ArrayBuffer))throw new y(2806,false);return c.body}));case "blob":return a.pipe(oe(c=>{if(c.body!==null&&!(c.body instanceof Blob))throw new y(2807,false);return c.body}));case "text":return a.pipe(oe(c=>{if(c.body!==null&&typeof c.body!="string")throw new y(2808,false);return c.body}));default:return a.pipe(oe(c=>c.body))}case "response":return a;default:throw new y(2809,false)}}delete(e,i={}){return this.request("DELETE",e,i)}get(e,i={}){return this.request("GET",e,i)}head(e,i={}){return this.request("HEAD",e,i)}jsonp(e,i){return this.request("JSONP",e,{params:new pi$1().append(i,"JSONP_CALLBACK"),observe:"body",responseType:"json"})}options(e,i={}){return this.request("OPTIONS",e,i)}patch(e,i,r={}){return this.request("PATCH",e,sg(r,i))}post(e,i,r={}){return this.request("POST",e,sg(r,i))}put(e,i,r={}){return this.request("PUT",e,sg(r,i))}static \u0275fac=function(i){return new(i||t)(E(fg))};static \u0275prov=N({token:t,factory:t.\u0275fac,providedIn:"root"})}return t})();var SN=/^\)\]\}',?\n/;var lg=(()=>{class t{xhrFactory;tracingService=d(gn,{optional:true});constructor(e){this.xhrFactory=e;}maybePropagateTrace(e){return this.tracingService?.propagate?this.tracingService.propagate(e):e}handle(e){if(e.method==="JSONP")throw new y(-2800,false);let i=this.xhrFactory;return k(null).pipe(ct$1(()=>new J(o=>{let s=i.build();if(s.open(e.method,e.urlWithParams),e.withCredentials&&(s.withCredentials=true),e.headers.forEach(($,te)=>s.setRequestHeader($,te.join(","))),e.headers.has(Hd)||s.setRequestHeader(Hd,uC),!e.headers.has(xa)){let $=e.detectContentTypeHeader();$!==null&&s.setRequestHeader(xa,$);}if(e.timeout&&(s.timeout=e.timeout),e.responseType){let $=e.responseType.toLowerCase();s.responseType=$!=="json"?$:"text";}let a=e.serializeBody(),c=null,l=()=>{if(c!==null)return c;let $=s.statusText||"OK",te=new Wn(s.getAllResponseHeaders()),Ct=s.responseURL||e.url;return c=new Ia({headers:te,status:s.status,statusText:$,url:Ct}),c},u=this.maybePropagateTrace(()=>{let{headers:$,status:te,statusText:Ct,url:Ii}=l(),Be=null;te!==DN&&(Be=typeof s.response>"u"?s.responseText:s.response),te===0&&(te=Be?fC:0);let Si=te>=200&&te<300;if(e.responseType==="json"&&typeof Be=="string"){let Mi=Be;Be=Be.replace(SN,"");try{Be=Be!==""?JSON.parse(Be):null;}catch(Jn){Be=Mi,Si&&(Si=false,Be={error:Jn,text:Be});}}Si?(o.next(new jo({body:Be,headers:$,status:te,statusText:Ct,url:Ii||void 0})),o.complete()):o.error(new Gn({error:Be,headers:$,status:te,statusText:Ct,url:Ii||void 0}));}),f=this.maybePropagateTrace($=>{let{url:te}=l(),Ct=new Gn({error:$,status:s.status||0,statusText:s.statusText||"Unknown Error",url:te||void 0});o.error(Ct);}),h=f;e.timeout&&(h=this.maybePropagateTrace($=>{let{url:te}=l(),Ct=new Gn({error:new DOMException("Request timed out","TimeoutError"),status:s.status||0,statusText:s.statusText||"Request timeout",url:te||void 0});o.error(Ct);}));let p=false,v=this.maybePropagateTrace($=>{p||(o.next(l()),p=true);let te={type:mi$1.DownloadProgress,loaded:$.loaded};$.lengthComputable&&(te.total=$.total),e.responseType==="text"&&s.responseText&&(te.partialText=s.responseText),o.next(te);}),_=this.maybePropagateTrace($=>{let te={type:mi$1.UploadProgress,loaded:$.loaded};$.lengthComputable&&(te.total=$.total),o.next(te);});s.addEventListener("load",u),s.addEventListener("error",f),s.addEventListener("timeout",h),s.addEventListener("abort",f);let x=e.reportProgress||e.reportUploadProgress,Y=e.reportProgress||e.reportDownloadProgress;return Y&&s.addEventListener("progress",v),x&&a!==null&&s.upload&&s.upload.addEventListener("progress",_),s.send(a),o.next({type:mi$1.Sent}),()=>{s.removeEventListener("error",f),s.removeEventListener("abort",f),s.removeEventListener("load",u),s.removeEventListener("timeout",h),Y&&s.removeEventListener("progress",v),x&&a!==null&&s.upload&&s.upload.removeEventListener("progress",_),s.readyState!==s.DONE&&s.abort();}})))}static \u0275fac=function(i){return new(i||t)(E(Zm))};static \u0275prov=N({token:t,factory:t.\u0275fac,providedIn:"root"})}return t})(),MN=new m$1("",{factory:()=>true}),TN="XSRF-TOKEN",kN=new m$1("",{factory:()=>TN}),RN="X-XSRF-TOKEN",AN=new m$1("",{factory:()=>RN}),NN=(()=>{class t{cookieName=d(kN);doc=d(S$1);lastCookieString="";lastToken=null;parseCount=0;getToken(){let e=this.doc.cookie||"";return e!==this.lastCookieString&&(this.parseCount++,this.lastToken=ba(e,this.cookieName),this.lastCookieString=e),this.lastToken}static \u0275fac=function(i){return new(i||t)};static \u0275prov=D({token:t,factory:t.\u0275fac})}return t})(),vC=(()=>{class t{static \u0275fac=function(i){return new(i||t)};static \u0275prov=N({token:t,factory:function(i){let r=null;return i?r=new(i||t):r=E(NN),r},providedIn:"root"})}return t})();function ON(t,n){if(!d(MN)||t.method==="GET"||t.method==="HEAD")return n(t);try{let r=d(hi$1).href,{origin:o}=new URL(r),{origin:s}=new URL(t.url,o);if(o!==s)return n(t)}catch(r){return n(t)}let e=d(vC).getToken(),i=d(AN);return e!=null&&!t.headers.has(i)&&(t=t.clone({headers:t.headers.set(i,e)})),n(t)}var Wd=(function(t){return t[t.Interceptors=0]="Interceptors",t[t.LegacyInterceptors=1]="LegacyInterceptors",t[t.CustomXsrfConfiguration=2]="CustomXsrfConfiguration",t[t.NoXsrfProtection=3]="NoXsrfProtection",t[t.JsonpSupport=4]="JsonpSupport",t[t.RequestsMadeViaParent=5]="RequestsMadeViaParent",t[t.Fetch=6]="Fetch",t[t.Xhr=7]="Xhr",t})(Wd||{});function _C(t,n){return {\u0275kind:t,\u0275providers:n}}function FN(...t){let n=[Gd,Ud,zd,{provide:fg,useExisting:zd},{provide:$d,useFactory:()=>d(Ud)},{provide:dg,useValue:ON,multi:true}];for(let e of t)n.push(...e.\u0275providers);return Ui$1(n)}var cC=new m$1("");function PN(){return _C(Wd.LegacyInterceptors,[{provide:cC,useFactory:IN},{provide:dg,useExisting:cC,multi:true}])}function LN(){return _C(Wd.Xhr,[lg,{provide:$d,useExisting:lg}])}var yC=(()=>{class t{_doc;constructor(e){this._doc=e;}getTitle(){return this._doc.title}setTitle(e){this._doc.title=e||"";}static \u0275fac=function(i){return new(i||t)(E(S$1))};static \u0275prov=N({token:t,factory:t.\u0275fac,providedIn:"root"})}return t})();var Sa=(()=>{class t{static \u0275fac=function(i){return new(i||t)};static \u0275prov=N({token:t,factory:function(i){let r=null;return i?r=new(i||t):r=E(jN),r},providedIn:"root"})}return t})(),jN=(()=>{class t extends Sa{_doc=d(S$1);sanitize(e,i){if(i==null)return null;switch(e){case et$1.NONE:return i;case et$1.HTML:return Hn(i,"HTML")?Bt$1(i):ad(this._doc,String(i)).toString();case et$1.STYLE:return Hn(i,"Style")?Bt$1(i):i;case et$1.SCRIPT:if(Hn(i,"Script"))return Bt$1(i);throw new y(5200,false);case et$1.URL:return Hn(i,"URL")?Bt$1(i):na(String(i));case et$1.RESOURCE_URL:if(Hn(i,"ResourceURL"))return Bt$1(i);throw new y(5201,false);default:throw new y(5202,false)}}bypassSecurityTrustHtml(e){return jp(e)}bypassSecurityTrustStyle(e){return Bp(e)}bypassSecurityTrustScript(e){return Hp(e)}bypassSecurityTrustUrl(e){return Up(e)}bypassSecurityTrustResourceUrl(e){return zp(e)}static \u0275fac=function(i){return new(i||t)};static \u0275prov=D({token:t,factory:t.\u0275fac})}return t})();var TC=(()=>{class t{_renderer;_elementRef;onChange=e=>{};onTouched=()=>{};constructor(e,i){this._renderer=e,this._elementRef=i;}setProperty(e,i){this._renderer.setProperty(this._elementRef.nativeElement,e,i);}registerOnTouched(e){this.onTouched=e;}registerOnChange(e){this.onChange=e;}setDisabledState(e){this.setProperty("disabled",e);}static \u0275fac=function(i){return new(i||t)(O(_e),O(T))};static \u0275dir=C({type:t})}return t})(),ru=(()=>{class t extends TC{static \u0275fac=(()=>{let e;return function(r){return (e||(e=Re$1(t)))(r||t)}})();static \u0275dir=C({type:t,features:[re$1]})}return t})(),qn=new m$1(""),BN={provide:qn,useExisting:$e(()=>HN),multi:true},HN=(()=>{class t extends ru{writeValue(e){this.setProperty("checked",e);}static \u0275fac=(()=>{let e;return function(r){return (e||(e=Re$1(t)))(r||t)}})();static \u0275dir=C({type:t,selectors:[["input","type","checkbox","formControlName","",3,"ngNoCva",""],["input","type","checkbox","formControl","",3,"ngNoCva",""],["input","type","checkbox","ngModel","",3,"ngNoCva",""]],hostBindings:function(i,r){i&1&&pe$1("change",function(s){return r.onChange(s.target.checked)})("blur",function(){return r.onTouched()});},standalone:false,features:[fe$1([BN]),re$1]})}return t})(),UN={provide:qn,useExisting:$e(()=>kC),multi:true};function zN(){let t=Ut$1()?Ut$1().getUserAgent():"";return /android (\d+)/.test(t.toLowerCase())}var $N=new m$1(""),kC=(()=>{class t extends TC{_compositionMode;_composing=false;constructor(e,i,r){super(e,i),this._compositionMode=r,this._compositionMode==null&&(this._compositionMode=!zN());}writeValue(e){let i=e??"";this.setProperty("value",i);}_handleInput(e){(!this._compositionMode||this._compositionMode&&!this._composing)&&this.onChange(e);}_compositionStart(){this._composing=true;}_compositionEnd(e){this._composing=false,this._compositionMode&&this.onChange(e);}static \u0275fac=function(i){return new(i||t)(O(_e),O(T),O($N,8))};static \u0275dir=C({type:t,selectors:[["input","formControlName","",3,"type","checkbox",3,"ngNoCva",""],["textarea","formControlName","",3,"ngNoCva",""],["input","formControl","",3,"type","checkbox",3,"ngNoCva",""],["textarea","formControl","",3,"ngNoCva",""],["input","ngModel","",3,"type","checkbox",3,"ngNoCva",""],["textarea","ngModel","",3,"ngNoCva",""],["","ngDefaultControl",""]],hostBindings:function(i,r){i&1&&pe$1("input",function(s){return r._handleInput(s.target.value)})("blur",function(){return r.onTouched()})("compositionstart",function(){return r._compositionStart()})("compositionend",function(s){return r._compositionEnd(s.target.value)});},standalone:false,features:[fe$1([UN]),re$1]})}return t})();function gg(t){return t==null||vg(t)===0}function vg(t){return t==null?null:Array.isArray(t)||typeof t=="string"?t.length:t instanceof Set?t.size:null}var vi$1=new m$1(""),ou=new m$1(""),GN=/^(?=.{1,254}$)(?=.{1,64}@)[a-zA-Z0-9!#$%&'*+/=?^_`{|}~-]+(?:\.[a-zA-Z0-9!#$%&'*+/=?^_`{|}~-]+)*@[a-zA-Z0-9](?:[a-zA-Z0-9-]{0,61}[a-zA-Z0-9])?(?:\.[a-zA-Z0-9](?:[a-zA-Z0-9-]{0,61}[a-zA-Z0-9])?)*$/,Uo=class{static min(n){return WN(n)}static max(n){return qN(n)}static required(n){return RC(n)}static requiredTrue(n){return YN(n)}static email(n){return ZN(n)}static minLength(n){return AC(n)}static maxLength(n){return QN(n)}static pattern(n){return NC(n)}static nullValidator(n){return Yd()}static compose(n){return jC(n)}static composeAsync(n){return BC(n)}};function WN(t){return n=>{if(n.value==null||t==null)return null;let e=parseFloat(n.value);return !isNaN(e)&&e<t?{min:{min:t,actual:n.value}}:null}}function qN(t){return n=>{if(n.value==null||t==null)return null;let e=parseFloat(n.value);return !isNaN(e)&&e>t?{max:{max:t,actual:n.value}}:null}}function RC(t){return gg(t.value)?{required:true}:null}function YN(t){return t.value===true?null:{required:true}}function ZN(t){return gg(t.value)||GN.test(t.value)?null:{email:true}}function AC(t){return n=>{let e=n.value?.length??vg(n.value);return e===null||e===0?null:e<t?{minlength:{requiredLength:t,actualLength:e}}:null}}function QN(t){return n=>{let e=n.value?.length??vg(n.value);return e!==null&&e>t?{maxlength:{requiredLength:t,actualLength:e}}:null}}function NC(t){if(!t)return Yd;let n,e;return typeof t=="string"?(e="",t.charAt(0)!=="^"&&(e+="^"),e+=t,t.charAt(t.length-1)!=="$"&&(e+="$"),n=new RegExp(e)):(e=t.toString(),n=t),i=>{if(gg(i.value))return null;let r=i.value;return n.test(r)?null:{pattern:{requiredPattern:e,actualValue:r}}}}function Yd(t){return null}function OC(t){return t!=null}function FC(t){return fi$1(t)?Se(t):t}function PC(t){let n={};return t.forEach(e=>{n=e!=null?g(g({},n),e):n;}),Object.keys(n).length===0?null:n}function LC(t,n){return n.map(e=>e(t))}function KN(t){return !t.validate}function VC(t){return t.map(n=>KN(n)?n:e=>n.validate(e))}function jC(t){if(!t)return null;let n=t.filter(OC);return n.length==0?null:function(e){return PC(LC(e,n))}}function _g(t){return t!=null?jC(VC(t)):null}function BC(t){if(!t)return null;let n=t.filter(OC);return n.length==0?null:function(e){let i=LC(e,n).map(FC);return Cs$1(i).pipe(oe(PC))}}function yg(t){return t!=null?BC(VC(t)):null}function DC(t,n){return t===null?[n]:Array.isArray(t)?[...t,n]:[t,n]}function HC(t){return t._rawValidators}function UC(t){return t._rawAsyncValidators}function hg(t){return t?Array.isArray(t)?t:[t]:[]}function Zd(t,n){return Array.isArray(t)?t.includes(n):t===n}function wC(t,n){let e=hg(n);return hg(t).forEach(r=>{Zd(e,r)||e.push(r);}),e}function CC(t,n){return hg(n).filter(e=>!Zd(t,e))}var Qd=class{get value(){return this.control?this.control.value:null}get valid(){return this.control?this.control.valid:null}get invalid(){return this.control?this.control.invalid:null}get pending(){return this.control?this.control.pending:null}get disabled(){return this.control?this.control.disabled:null}get enabled(){return this.control?this.control.enabled:null}get errors(){return this.control?this.control.errors:null}get pristine(){return this.control?this.control.pristine:null}get dirty(){return this.control?this.control.dirty:null}get touched(){return this.control?this.control.touched:null}get status(){return this.control?this.control.status:null}get untouched(){return this.control?this.control.untouched:null}get statusChanges(){return this.control?this.control.statusChanges:null}get valueChanges(){return this.control?this.control.valueChanges:null}get path(){return null}_composedValidatorFn;_composedAsyncValidatorFn;_rawValidators=[];_rawAsyncValidators=[];_setValidators(n){this._rawValidators=n||[],this._composedValidatorFn=_g(this._rawValidators);}_setAsyncValidators(n){this._rawAsyncValidators=n||[],this._composedAsyncValidatorFn=yg(this._rawAsyncValidators);}get validator(){return this._composedValidatorFn||null}get asyncValidator(){return this._composedAsyncValidatorFn||null}_onDestroyCallbacks=[];_registerOnDestroy(n){this._onDestroyCallbacks.push(n);}_invokeOnDestroyCallbacks(){this._onDestroyCallbacks.forEach(n=>n()),this._onDestroyCallbacks=[];}reset(n=void 0){this.control?.reset(n);}hasError(n,e){return this.control?this.control.hasError(n,e):false}getError(n,e){return this.control?this.control.getError(n,e):null}},gi$1=class gi extends Qd{name;get formDirective(){return null}get path(){return null}};var Ma="VALID",qd="INVALID",Bo="PENDING",Ta="DISABLED",Ji$1=class Ji{},Kd=class extends Ji$1{value;source;constructor(n,e){super(),this.value=n,this.source=e;}},Ra=class extends Ji$1{pristine;source;constructor(n,e){super(),this.pristine=n,this.source=e;}},Aa=class extends Ji$1{touched;source;constructor(n,e){super(),this.touched=n,this.source=e;}},Ho=class extends Ji$1{status;source;constructor(n,e){super(),this.status=n,this.source=e;}},Xd=class extends Ji$1{source;constructor(n){super(),this.source=n;}},zo=class extends Ji$1{source;constructor(n){super(),this.source=n;}};function zC(t){return (su(t)?t.validators:t)||null}function XN(t){return Array.isArray(t)?_g(t):t||null}function $C(t,n){return (su(n)?n.asyncValidators:t)||null}function JN(t){return Array.isArray(t)?yg(t):t||null}function su(t){return t!=null&&!Array.isArray(t)&&typeof t=="object"}function eO(t,n,e){let i=t.controls;if(!(Object.keys(i)).length)throw new y(1e3,"");if(!i[e])throw new y(1001,"")}function tO(t,n,e){t._forEachChild((i,r)=>{if(e[r]===void 0)throw new y(-1002,"")});}var Jd=class{_pendingDirty=false;_hasOwnPendingAsyncValidator=null;_pendingTouched=false;_onCollectionChange=()=>{};_updateOn;_hasRequired=ie(false);_parent=null;_asyncValidationSubscription;_composedValidatorFn;_composedAsyncValidatorFn;_rawValidators;_rawAsyncValidators;value;constructor(n,e){this._assignValidators(n),this._assignAsyncValidators(e);}get validator(){return this._composedValidatorFn}set validator(n){this._rawValidators=this._composedValidatorFn=n,this._updateHasRequiredValidator();}get asyncValidator(){return this._composedAsyncValidatorFn}set asyncValidator(n){this._rawAsyncValidators=this._composedAsyncValidatorFn=n;}get parent(){return this._parent}get status(){return le(this.statusReactive)}set status(n){le(()=>this.statusReactive.set(n));}_status=bt(()=>this.statusReactive());statusReactive=ie(void 0);get valid(){return this.status===Ma}get invalid(){return this.status===qd}get pending(){return this.status===Bo}get disabled(){return this.status===Ta}get enabled(){return this.status!==Ta}errors;get pristine(){return le(this.pristineReactive)}set pristine(n){le(()=>this.pristineReactive.set(n));}_pristine=bt(()=>this.pristineReactive());pristineReactive=ie(true);get dirty(){return !this.pristine}get touched(){return le(this.touchedReactive)}set touched(n){le(()=>this.touchedReactive.set(n));}_touched=bt(()=>this.touchedReactive());touchedReactive=ie(false);get untouched(){return !this.touched}_events=new b;events=this._events.asObservable();valueChanges;statusChanges;get updateOn(){return this._updateOn?this._updateOn:this.parent?this.parent.updateOn:"change"}setValidators(n){this._assignValidators(n);}setAsyncValidators(n){this._assignAsyncValidators(n);}addValidators(n){this.setValidators(wC(n,this._rawValidators));}addAsyncValidators(n){this.setAsyncValidators(wC(n,this._rawAsyncValidators));}removeValidators(n){this.setValidators(CC(n,this._rawValidators));}removeAsyncValidators(n){this.setAsyncValidators(CC(n,this._rawAsyncValidators));}hasValidator(n){return Zd(this._rawValidators,n)}hasAsyncValidator(n){return Zd(this._rawAsyncValidators,n)}clearValidators(){this.validator=null;}clearAsyncValidators(){this.asyncValidator=null;}markAsTouched(n={}){let e=this.touched===false;this.touched=true;let i=n.sourceControl??this;n.onlySelf||this._parent?.markAsTouched(B(g({},n),{sourceControl:i})),e&&n.emitEvent!==false&&this._events.next(new Aa(true,i));}markAllAsDirty(n={}){this.markAsDirty({onlySelf:true,emitEvent:n.emitEvent,sourceControl:this}),this._forEachChild(e=>e.markAllAsDirty(n));}markAllAsTouched(n={}){this.markAsTouched({onlySelf:true,emitEvent:n.emitEvent,sourceControl:this}),this._forEachChild(e=>e.markAllAsTouched(n));}markAsUntouched(n={}){let e=this.touched===true;this.touched=false,this._pendingTouched=false;let i=n.sourceControl??this;this._forEachChild(r=>{r.markAsUntouched({onlySelf:true,emitEvent:n.emitEvent,sourceControl:i});}),n.onlySelf||this._parent?._updateTouched(n,i),e&&n.emitEvent!==false&&this._events.next(new Aa(false,i));}markAsDirty(n={}){let e=this.pristine===true;this.pristine=false;let i=n.sourceControl??this;n.onlySelf||this._parent?.markAsDirty(B(g({},n),{sourceControl:i})),e&&n.emitEvent!==false&&this._events.next(new Ra(false,i));}markAsPristine(n={}){let e=this.pristine===false;this.pristine=true,this._pendingDirty=false;let i=n.sourceControl??this;this._forEachChild(r=>{r.markAsPristine({onlySelf:true,emitEvent:n.emitEvent});}),n.onlySelf||this._parent?._updatePristine(n,i),e&&n.emitEvent!==false&&this._events.next(new Ra(true,i));}markAsPending(n={}){this.status=Bo;let e=n.sourceControl??this;n.emitEvent!==false&&(this._events.next(new Ho(this.status,e)),this.statusChanges.emit(this.status)),n.onlySelf||this._parent?.markAsPending(B(g({},n),{sourceControl:e}));}disable(n={}){let e=this._parentMarkedDirty(n.onlySelf);this.status=Ta,this.errors=null,this._forEachChild(r=>{r.disable(B(g({},n),{onlySelf:true}));}),this._updateValue();let i=n.sourceControl??this;n.emitEvent!==false&&(this._events.next(new Kd(this.value,i)),this._events.next(new Ho(this.status,i)),this.valueChanges.emit(this.value),this.statusChanges.emit(this.status)),this._updateAncestors(B(g({},n),{skipPristineCheck:e}),this),this._onDisabledChange.forEach(r=>r(true));}enable(n={}){let e=this._parentMarkedDirty(n.onlySelf);this.status=Ma,this._forEachChild(i=>{i.enable(B(g({},n),{onlySelf:true}));}),this.updateValueAndValidity({onlySelf:true,emitEvent:n.emitEvent}),this._updateAncestors(B(g({},n),{skipPristineCheck:e}),this),this._onDisabledChange.forEach(i=>i(false));}_updateAncestors(n,e){n.onlySelf||(this._parent?.updateValueAndValidity(n),n.skipPristineCheck||this._parent?._updatePristine({},e),this._parent?._updateTouched({},e));}setParent(n){this._parent=n;}getRawValue(){return this.value}updateValueAndValidity(n={}){if(this._setInitialStatus(),this._updateValue(),this.enabled){let i=this._cancelExistingSubscription();this.errors=this._runValidator(),this.status=this._calculateStatus(),(this.status===Ma||this.status===Bo)&&this._runAsyncValidator(i,n.emitEvent);}let e=n.sourceControl??this;n.emitEvent!==false&&(this._events.next(new Kd(this.value,e)),this._events.next(new Ho(this.status,e)),this.valueChanges.emit(this.value),this.statusChanges.emit(this.status)),n.onlySelf||this._parent?.updateValueAndValidity(B(g({},n),{sourceControl:e}));}_updateTreeValidity(n={emitEvent:true}){this._forEachChild(e=>e._updateTreeValidity(n)),this.updateValueAndValidity({onlySelf:true,emitEvent:n.emitEvent});}_setInitialStatus(){this.status=this._allControlsDisabled()?Ta:Ma;}_runValidator(){return this.validator?this.validator(this):null}_runAsyncValidator(n,e){if(this.asyncValidator){this.status=Bo,this._hasOwnPendingAsyncValidator={emitEvent:e!==false,shouldHaveEmitted:n!==false};let i=FC(this.asyncValidator(this));this._asyncValidationSubscription=i.subscribe(r=>{this._hasOwnPendingAsyncValidator=null,this.setErrors(r,{emitEvent:e,shouldHaveEmitted:n});});}}_cancelExistingSubscription(){if(this._asyncValidationSubscription){this._asyncValidationSubscription.unsubscribe();let n=(this._hasOwnPendingAsyncValidator?.emitEvent||this._hasOwnPendingAsyncValidator?.shouldHaveEmitted)??false;return this._hasOwnPendingAsyncValidator=null,n}return  false}setErrors(n,e={}){this.errors=n,this._updateControlsErrors(e.emitEvent!==false,this,e.shouldHaveEmitted);}get(n){let e=n;return e==null||(Array.isArray(e)||(e=e.split(".")),e.length===0)?null:e.reduce((i,r)=>i&&i._find(r),this)}getError(n,e){let i=e?this.get(e):this;return i?.errors?i.errors[n]:null}hasError(n,e){return !!this.getError(n,e)}get root(){let n=this;for(;n._parent;)n=n._parent;return n}_updateControlsErrors(n,e,i){this.status=this._calculateStatus(),n&&this.statusChanges.emit(this.status),(n||i)&&this._events.next(new Ho(this.status,e)),this._parent&&this._parent._updateControlsErrors(n,e,i);}_initObservables(){this.valueChanges=new U$1,this.statusChanges=new U$1;}_calculateStatus(){return this._allControlsDisabled()?Ta:this.errors?qd:this._hasOwnPendingAsyncValidator||this._anyControlsHaveStatus(Bo)?Bo:this._anyControlsHaveStatus(qd)?qd:Ma}_anyControlsHaveStatus(n){return this._anyControls(e=>e.status===n)}_anyControlsDirty(){return this._anyControls(n=>n.dirty)}_anyControlsTouched(){return this._anyControls(n=>n.touched)}_updatePristine(n,e){let i=!this._anyControlsDirty(),r=this.pristine!==i;this.pristine=i,n.onlySelf||this._parent?._updatePristine(n,e),r&&this._events.next(new Ra(this.pristine,e));}_updateTouched(n={},e){this.touched=this._anyControlsTouched(),this._events.next(new Aa(this.touched,e)),n.onlySelf||this._parent?._updateTouched(n,e);}_onDisabledChange=[];_registerOnCollectionChange(n){this._onCollectionChange=n;}_setUpdateStrategy(n){su(n)&&n.updateOn!=null&&(this._updateOn=n.updateOn);}_parentMarkedDirty(n){return !n&&!!this._parent?.dirty&&!this._parent._anyControlsDirty()}_find(n){return null}_assignValidators(n){this._rawValidators=Array.isArray(n)?n.slice():n,this._composedValidatorFn=XN(this._rawValidators),this._updateHasRequiredValidator();}_assignAsyncValidators(n){this._rawAsyncValidators=Array.isArray(n)?n.slice():n,this._composedAsyncValidatorFn=JN(this._rawAsyncValidators);}_updateHasRequiredValidator(){le(()=>this._hasRequired.set(this.hasValidator(Uo.required)));}};function nO(t){return t.tagName==="INPUT"||t.tagName==="SELECT"||t.tagName==="TEXTAREA"}function iO(t,n,e,i){switch(e){case "name":t.setAttribute(n,e,i);break;case "disabled":case "readonly":case "required":i?t.setAttribute(n,e,""):t.removeAttribute(n,e);break;case "max":case "min":case "minLength":case "maxLength":i!==void 0?t.setAttribute(n,e,i.toString()):t.removeAttribute(n,e);break}}var pg=class{kind;context;control;message;constructor({kind:n,context:e,control:i}){this.kind=n,this.context=e,this.control=i;}};function rO(t){return typeof t=="number"?t:parseInt(t,10)}var bg=(()=>{class t{_validator=Yd;_onChange;_enabled;ngOnChanges(e){if(this.inputName in e){let i=this.normalizeInput(e[this.inputName].currentValue);this._enabled=this.enabled(i),this._validator=this._enabled?this.createValidator(i):Yd,this._onChange?.();}}validate(e){return this._validator(e)}registerOnValidatorChange(e){this._onChange=e;}enabled(e){return e!=null}static \u0275fac=function(i){return new(i||t)};static \u0275dir=C({type:t,features:[ke$1]})}return t})();var oO={provide:vi$1,useExisting:$e(()=>GC),multi:true};var GC=(()=>{class t extends bg{required;inputName="required";normalizeInput=z$1;createValidator=e=>RC;enabled(e){return e}static \u0275fac=(()=>{let e;return function(r){return (e||(e=Re$1(t)))(r||t)}})();static \u0275dir=C({type:t,selectors:[["","required","","formControlName","",3,"type","checkbox"],["","required","","formControl","",3,"type","checkbox"],["","required","","ngModel","",3,"type","checkbox"]],hostVars:1,hostBindings:function(i,r){i&2&&K("required",r._enabled?"":null);},inputs:{required:"required"},standalone:false,features:[fe$1([oO]),re$1]})}return t})();var sO={provide:vi$1,useExisting:$e(()=>aO),multi:true},aO=(()=>{class t extends bg{minlength;inputName="minlength";normalizeInput=e=>rO(e);createValidator=e=>AC(e);static \u0275fac=(()=>{let e;return function(r){return (e||(e=Re$1(t)))(r||t)}})();static \u0275dir=C({type:t,selectors:[["","minlength","","formControlName",""],["","minlength","","formControl",""],["","minlength","","ngModel",""]],hostVars:1,hostBindings:function(i,r){i&2&&K("minlength",r._enabled?r.minlength:null);},inputs:{minlength:"minlength"},standalone:false,features:[fe$1([sO]),re$1]})}return t})();var cO={provide:vi$1,useExisting:$e(()=>lO),multi:true},lO=(()=>{class t extends bg{pattern;inputName="pattern";normalizeInput=e=>e;createValidator=e=>NC(e);static \u0275fac=(()=>{let e;return function(r){return (e||(e=Re$1(t)))(r||t)}})();static \u0275dir=C({type:t,selectors:[["","pattern","","formControlName",""],["","pattern","","formControl",""],["","pattern","","ngModel",""]],hostVars:1,hostBindings:function(i,r){i&2&&K("pattern",r._enabled?r.pattern:null);},inputs:{pattern:"pattern"},standalone:false,features:[fe$1([cO]),re$1]})}return t})(),dO=new m$1(""),Na=new m$1("",{factory:()=>au}),au="always";function WC(t,n){return [...n.path,t]}function mg(t,n,e=au){Dg(t,n),n.valueAccessor.writeValue(t.value),(t.disabled||e==="always")&&n.valueAccessor.setDisabledState?.(t.disabled),fO(t,n),pO(t,n),hO(t,n),uO(t,n);}function EC(t,n,e=true){let i=()=>{};n?.valueAccessor?.registerOnChange(i),n?.valueAccessor?.registerOnTouched(i),tu(t,n),t&&(n._invokeOnDestroyCallbacks(),t._registerOnCollectionChange(()=>{}));}function eu(t,n){t.forEach(e=>{e.registerOnValidatorChange&&e.registerOnValidatorChange(n);});}function uO(t,n){if(n.valueAccessor.setDisabledState){let e=i=>{n.valueAccessor.setDisabledState(i);};t.registerOnDisabledChange(e),n._registerOnDestroy(()=>{t._unregisterOnDisabledChange(e);});}}function Dg(t,n){let e=HC(t);n.validator!==null?t.setValidators(DC(e,n.validator)):typeof e=="function"&&t.setValidators([e]);let i=UC(t);n.asyncValidator!==null?t.setAsyncValidators(DC(i,n.asyncValidator)):typeof i=="function"&&t.setAsyncValidators([i]);let r=()=>t.updateValueAndValidity();eu(n._rawValidators,r),eu(n._rawAsyncValidators,r);}function tu(t,n){let e=false;if(t!==null){if(n.validator!==null){let r=HC(t);if(Array.isArray(r)&&r.length>0){let o=r.filter(s=>s!==n.validator);o.length!==r.length&&(e=true,t.setValidators(o));}}if(n.asyncValidator!==null){let r=UC(t);if(Array.isArray(r)&&r.length>0){let o=r.filter(s=>s!==n.asyncValidator);o.length!==r.length&&(e=true,t.setAsyncValidators(o));}}}let i=()=>{};return eu(n._rawValidators,i),eu(n._rawAsyncValidators,i),e}function fO(t,n){n.valueAccessor.registerOnChange(e=>{t._pendingValue=e,t._pendingChange=true,t._pendingDirty=true,t.updateOn==="change"&&qC(t,n);});}function hO(t,n){n.valueAccessor.registerOnTouched(()=>{t._pendingTouched=true,t.updateOn==="blur"&&t._pendingChange&&qC(t,n),t.updateOn!=="submit"&&t.markAsTouched();});}function qC(t,n){t._pendingDirty&&t.markAsDirty(),t.setValue(t._pendingValue,{emitModelToViewChange:false}),n.viewToModelUpdate(t._pendingValue),t._pendingChange=false;}function pO(t,n){let e=(i,r)=>{n.valueAccessor.writeValue(i),r&&n.viewToModelUpdate(i);};t.registerOnChange(e),n._registerOnDestroy(()=>{t._unregisterOnChange(e);});}function YC(t,n){Dg(t,n);}function mO(t,n){return tu(t,n)}function ZC(t,n){if(!t.hasOwnProperty("model"))return  false;let e=t.model;return e.isFirstChange()?true:!Object.is(n,e.currentValue)}function gO(t){return Object.getPrototypeOf(t.constructor)===ru}function QC(t,n){t._syncPendingControls(),n.forEach(e=>{let i=e.control;i.updateOn==="submit"&&i._pendingChange&&(e.viewToModelUpdate(i._pendingValue),i._pendingChange=false);});}function vO(t,n){if(!n)return null;let e,i,r;return n.forEach(o=>{o.constructor===kC?e=o:gO(o)?i=o:r=o;}),r||i||e||null}function _O(t,n){let e=t.indexOf(n);e>-1&&t.splice(e,1);}var KC={provide:dO,useFactory:()=>{let t=d(bn,{self:true});return {setParseErrors:n=>{t.setParseErrorSource(n);},set onReset(n){t.onReset=n;}}}},bn=class extends Qd{_parent=null;name=null;valueAccessor=null;isCustomControlBased=false;userOnReset;resetSubscription;set onReset(n){this.userOnReset=n,this.resetSubscription?.unsubscribe(),this.resetSubscription=void 0,this.control&&(this.resetSubscription=this.control.events.subscribe(e=>{e instanceof zo&&this.control&&this.userOnReset?.(this.control.value);}),this.subscription?.add(this.resetSubscription));}isNativeFormElement=false;rawValueAccessors;_selectedValueAccessor=null;get selectedValueAccessor(){return this._selectedValueAccessor??=vO(this,this.rawValueAccessors)}parseErrorsValidator=null;renderer;injector;requiredValidatorViaDi;subscription;customControlBindings=null;constructor(n,e,i){super(),this.injector=n,this.renderer=e,this.rawValueAccessors=i,this.injector?.get(ot$1)?.onDestroy(()=>{this.removeParseErrorsValidator(this.control),this.subscription?.unsubscribe();});}setupCustomControl(){this.subscription?.unsubscribe();let n=this.injector?.get(Ie$1);if(!this.control||!n)return;let e=n.markForCheck.bind(n);this.subscription=new de,this.subscription.add(this.control.valueChanges.subscribe(e)),this.subscription.add(this.control.statusChanges.subscribe(e)),this.resetSubscription?.unsubscribe(),this.resetSubscription=void 0,this.userOnReset&&(this.resetSubscription=this.control.events.subscribe(i=>{i instanceof zo&&this.control&&this.userOnReset?.(this.control.value);}),this.subscription.add(this.resetSubscription)),this.parseErrorsValidator&&this.control.addValidators(this.parseErrorsValidator);}ngControlCreate(n){!n.nativeElement.hasAttribute?.("ngNoCva")&&(this.rawValueAccessors&&this.rawValueAccessors.length>0||this.valueAccessor!==null)||!n.customControl||(this.isCustomControlBased=true,n.listenToCustomControlModel(r=>{this.control?.setValue(r,{emitModelToViewChange:false}),this.control?.markAsDirty(),this.viewToModelUpdate(r);}),n.listenToCustomControlOutput("touch",()=>{this.control?.markAsTouched();}),this.customControlBindings={},this.isNativeFormElement=nO(n.nativeElement),this.requiredValidatorViaDi=this._rawValidators.find(r=>r instanceof GC));}ngControlUpdate(n,e){if(!this.isCustomControlBased)return;let i=this.control,r=this.customControlBindings;Object.is(r.value,i.value)||(r.value=i.value,n.setCustomControlModelInput(i.value)),this.bindControlProperty(n,r,"touched",i.touched),this.bindControlProperty(n,r,"dirty",i.dirty),this.bindControlProperty(n,r,"valid",i.valid),this.bindControlProperty(n,r,"invalid",i.invalid),this.bindControlProperty(n,r,"pending",i.pending),this.bindControlProperty(n,r,"disabled",i.disabled),this.shouldBindRequired&&this.bindControlProperty(n,r,"required",this.isRequired);let o=i.errors;if(r.errors!==o){r.errors=o;let s=this._convertErrors(o);n.setInputOnDirectives("errors",s);}}get isRequired(){return (this.requiredValidatorViaDi?._enabled||this.control?._hasRequired())??false}get shouldBindRequired(){return  true}bindControlProperty(n,e,i,r){if(e[i]===r)return;e[i]=r;let o=n.setInputOnDirectives(i,r);this.isNativeFormElement&&!o&&(i==="disabled"||i==="required")&&this.renderer&&iO(this.renderer,n.nativeElement,i,r);}_convertErrors(n){if(n===null)return [];let e=this.control;return Object.entries(n).map(([i,r])=>new pg({context:r,kind:i,control:e}))}setParseErrorSource(n){if(n===void 0)return;let e=null,i=bt(()=>{let r=n();return r.length===0?null:r.reduce((o,s)=>(o[s.kind]=s,o),{})});this.parseErrorsValidator=(()=>e).bind(this),un$1(()=>{e=i(),this.control?.updateValueAndValidity({emitEvent:false});},{injector:this.injector});}removeParseErrorsValidator(n){this.parseErrorsValidator&&(n?.removeValidators(this.parseErrorsValidator),n?.updateValueAndValidity({emitEvent:false}));}},nu=class{_cd;constructor(n){this._cd=n;}get isTouched(){return this._cd?.control?._touched?.(),!!this._cd?.control?.touched}get isUntouched(){return !!this._cd?.control?.untouched}get isPristine(){return this._cd?.control?._pristine?.(),!!this._cd?.control?.pristine}get isDirty(){return !!this._cd?.control?.dirty}get isValid(){return this._cd?.control?._status?.(),!!this._cd?.control?.valid}get isInvalid(){return !!this._cd?.control?.invalid}get isPending(){return !!this._cd?.control?.pending}get isSubmitted(){return this._cd?._submitted?.(),!!this._cd?.submitted}};var yY=(()=>{class t extends nu{constructor(e){super(e);}static \u0275fac=function(i){return new(i||t)(O(bn,2))};static \u0275dir=C({type:t,selectors:[["","formControlName",""],["","ngModel",""],["","formControl",""]],hostVars:14,hostBindings:function(i,r){i&2&&H("ng-untouched",r.isUntouched)("ng-touched",r.isTouched)("ng-pristine",r.isPristine)("ng-dirty",r.isDirty)("ng-valid",r.isValid)("ng-invalid",r.isInvalid)("ng-pending",r.isPending);},standalone:false,features:[re$1]})}return t})(),bY=(()=>{class t extends nu{constructor(e){super(e);}static \u0275fac=function(i){return new(i||t)(O(gi$1,10))};static \u0275dir=C({type:t,selectors:[["","formGroupName",""],["","formArrayName",""],["","ngModelGroup",""],["","formGroup",""],["","formArray",""],["form",3,"ngNoForm",""],["","ngForm",""]],hostVars:16,hostBindings:function(i,r){i&2&&H("ng-untouched",r.isUntouched)("ng-touched",r.isTouched)("ng-pristine",r.isPristine)("ng-dirty",r.isDirty)("ng-valid",r.isValid)("ng-invalid",r.isInvalid)("ng-pending",r.isPending)("ng-submitted",r.isSubmitted);},standalone:false,features:[re$1]})}return t})(),iu=class extends Jd{constructor(n,e,i){super(zC(e),$C(i,e)),this.controls=n,this._initObservables(),this._setUpdateStrategy(e),this._setUpControls(),this.updateValueAndValidity({onlySelf:true,emitEvent:!!this.asyncValidator});}controls;registerControl(n,e){return this.controls[n]?this.controls[n]:(this.controls[n]=e,e.setParent(this),e._registerOnCollectionChange(this._onCollectionChange),e)}addControl(n,e,i={}){this.registerControl(n,e),this.updateValueAndValidity({emitEvent:i.emitEvent}),this._onCollectionChange();}removeControl(n,e={}){this.controls[n]&&this.controls[n]._registerOnCollectionChange(()=>{}),delete this.controls[n],this.updateValueAndValidity({emitEvent:e.emitEvent}),this._onCollectionChange();}setControl(n,e,i={}){this.controls[n]&&this.controls[n]._registerOnCollectionChange(()=>{}),delete this.controls[n],e&&this.registerControl(n,e),this.updateValueAndValidity({emitEvent:i.emitEvent}),this._onCollectionChange();}contains(n){return this.controls.hasOwnProperty(n)&&this.controls[n].enabled}setValue(n,e={}){le(()=>{tO(this,true,n),Object.keys(n).forEach(i=>{eO(this,true,i),this.controls[i].setValue(n[i],{onlySelf:true,emitEvent:e.emitEvent});}),this.updateValueAndValidity(e);});}patchValue(n,e={}){n!=null&&(Object.keys(n).forEach(i=>{let r=this.controls[i];r&&r.patchValue(n[i],{onlySelf:true,emitEvent:e.emitEvent});}),this.updateValueAndValidity(e));}reset(n={},e={}){this._forEachChild((i,r)=>{i.reset(n?n[r]:null,B(g({},e),{onlySelf:true}));}),this._updatePristine(e,this),this._updateTouched(e,this),this.updateValueAndValidity(e),e?.emitEvent!==false&&this._events.next(new zo(this));}getRawValue(){return this._reduceChildren({},(n,e,i)=>(n[i]=e.getRawValue(),n))}_syncPendingControls(){let n=this._reduceChildren(false,(e,i)=>i._syncPendingControls()?true:e);return n&&this.updateValueAndValidity({onlySelf:true}),n}_forEachChild(n){Object.keys(this.controls).forEach(e=>{let i=this.controls[e];i&&n(i,e);});}_setUpControls(){this._forEachChild(n=>{n.setParent(this),n._registerOnCollectionChange(this._onCollectionChange);});}_updateValue(){this.value=this._reduceValue();}_anyControls(n){for(let[e,i]of Object.entries(this.controls))if(this.contains(e)&&n(i))return  true;return  false}_reduceValue(){let n={};return this._reduceChildren(n,(e,i,r)=>((i.enabled||this.disabled)&&(e[r]=i.value),e))}_reduceChildren(n,e){let i=n;return this._forEachChild((r,o)=>{i=e(i,r,o);}),i}_allControlsDisabled(){for(let n of Object.keys(this.controls))if(this.controls[n].enabled)return  false;return Object.keys(this.controls).length>0||this.disabled}_find(n){return this.controls.hasOwnProperty(n)?this.controls[n]:null}};var yO={provide:gi$1,useExisting:$e(()=>cu)},ka=Promise.resolve(),cu=(()=>{class t extends gi$1{callSetDisabledState;get submitted(){return le(this.submittedReactive)}_submitted=bt(()=>this.submittedReactive());submittedReactive=ie(false);_directives=new Set;form;ngSubmit=new U$1;options;constructor(e,i,r){super(),this.callSetDisabledState=r,this.form=new iu({},_g(e),yg(i));}ngAfterViewInit(){this._setUpdateStrategy();}get formDirective(){return this}get control(){return this.form}get path(){return []}get controls(){return this.form.controls}addControl(e){ka.then(()=>{let i=this._findContainer(e.path);e.control=i.registerControl(e.name,e.control),e._setupWithForm(this.callSetDisabledState),e.control.updateValueAndValidity({emitEvent:false}),this._directives.add(e);});}getControl(e){return this.form.get(e.path)}removeControl(e){ka.then(()=>{this._findContainer(e.path)?.removeControl(e.name),this._directives.delete(e);});}addFormGroup(e){ka.then(()=>{let i=this._findContainer(e.path),r=new iu({});YC(r,e),i.registerControl(e.name,r),r.updateValueAndValidity({emitEvent:false});});}removeFormGroup(e){ka.then(()=>{this._findContainer(e.path)?.removeControl?.(e.name);});}getFormGroup(e){return this.form.get(e.path)}updateModel(e,i){ka.then(()=>{this.form.get(e.path).setValue(i);});}setValue(e){this.control.setValue(e);}onSubmit(e){return this.submittedReactive.set(true),QC(this.form,this._directives),this.ngSubmit.emit(e),this.form._events.next(new Xd(this.control)),e?.target?.method==="dialog"}onReset(){this.resetForm();}resetForm(e=void 0){this.form.reset(e),this.submittedReactive.set(false);}_setUpdateStrategy(){this.options&&this.options.updateOn!=null&&(this.form._updateOn=this.options.updateOn);}_findContainer(e){return e.pop(),e.length?this.form.get(e):this.form}static \u0275fac=function(i){return new(i||t)(O(vi$1,10),O(ou,10),O(Na,8))};static \u0275dir=C({type:t,selectors:[["form",3,"ngNoForm","",3,"formGroup","",3,"formArray",""],["ng-form"],["","ngForm",""]],hostBindings:function(i,r){i&1&&pe$1("submit",function(s){return r.onSubmit(s)})("reset",function(){return r.onReset()});},inputs:{options:[0,"ngFormOptions","options"]},outputs:{ngSubmit:"ngSubmit"},exportAs:["ngForm"],standalone:false,features:[fe$1([yO]),re$1]})}return t})();function xC(t,n){let e=t.indexOf(n);e>-1&&t.splice(e,1);}function IC(t){return typeof t=="object"&&t!==null&&Object.keys(t).length===2&&"value"in t&&"disabled"in t}var XC=class extends Jd{defaultValue=null;_onChange=[];_pendingValue;_pendingChange=false;constructor(n=null,e,i){super(zC(e),$C(i,e)),this._applyFormState(n),this._setUpdateStrategy(e),this._initObservables(),this.updateValueAndValidity({onlySelf:true,emitEvent:!!this.asyncValidator}),su(e)&&(e.nonNullable||e.initialValueIsDefault)&&(IC(n)?this.defaultValue=n.value:this.defaultValue=n);}setValue(n,e={}){le(()=>{this.value=this._pendingValue=n,this._onChange.length&&e.emitModelToViewChange!==false&&this._onChange.forEach(i=>i(this.value,e.emitViewToModelChange!==false)),this.updateValueAndValidity(e);});}patchValue(n,e={}){this.setValue(n,e);}reset(n=this.defaultValue,e={}){this._applyFormState(n),this.markAsPristine(e),this.markAsUntouched(e),this.setValue(this.value,e),e.overwriteDefaultValue&&(this.defaultValue=this.value),this._pendingChange=false,e?.emitEvent!==false&&this._events.next(new zo(this));}_updateValue(){}_anyControls(n){return  false}_allControlsDisabled(){return this.disabled}registerOnChange(n){this._onChange.push(n);}_unregisterOnChange(n){xC(this._onChange,n);}registerOnDisabledChange(n){this._onDisabledChange.push(n);}_unregisterOnDisabledChange(n){xC(this._onDisabledChange,n);}_forEachChild(n){}_syncPendingControls(){return this.updateOn==="submit"&&(this._pendingDirty&&this.markAsDirty(),this._pendingTouched&&this.markAsTouched(),this._pendingChange)?(this.setValue(this._pendingValue,{onlySelf:true,emitModelToViewChange:false}),true):false}_applyFormState(n){IC(n)?(this.value=this._pendingValue=n.value,n.disabled?this.disable({onlySelf:true,emitEvent:false}):this.enable({onlySelf:true,emitEvent:false})):this.value=this._pendingValue=n;}};var bO=t=>t instanceof XC;var DO={provide:bn,useExisting:$e(()=>wO)},SC=Promise.resolve(),wO=(()=>{class t extends bn{_changeDetectorRef;callSetDisabledState;control=new XC;static ngAcceptInputType_isDisabled;_registered=false;viewModel;name="";isDisabled;model;options;update=new U$1;constructor(e,i,r,o,s,a,c,l){super(c,l,o),this._changeDetectorRef=s,this.callSetDisabledState=a,this._parent=e,this._setValidators(i),this._setAsyncValidators(r);}ngOnChanges(e){if(this._checkForErrors(),!this._registered||"name"in e){if(this._registered&&(this._checkName(),this.formDirective)){let i=e.name.previousValue;this.formDirective.removeControl({name:i,path:this._getPath(i)});}this._setUpControl();}"isDisabled"in e&&this._updateDisabled(e),ZC(e,this.viewModel)&&(this._updateValue(this.model),this.viewModel=this.model);}ngOnDestroy(){this.formDirective?.removeControl(this);}\u0275ngControlCreate(e){super.ngControlCreate(e);}\u0275ngControlUpdate(e){super.ngControlUpdate(e,false);}get shouldBindRequired(){return  false}get path(){return this._getPath(this.name)}get formDirective(){return this._parent?this._parent.formDirective:null}viewToModelUpdate(e){this.viewModel=e,this.update.emit(e);}_setUpControl(){this._setUpdateStrategy(),this._isStandalone()?this._setUpStandalone():this.formDirective.addControl(this),this._registered=true;}_setUpdateStrategy(){this.options&&this.options.updateOn!=null&&(this.control._updateOn=this.options.updateOn);}_isStandalone(){return !this._parent||!!(this.options&&this.options.standalone)}_setUpStandalone(){this.isCustomControlBased?this.setupCustomControl():(this.valueAccessor??=this.selectedValueAccessor,mg(this.control,this,this.callSetDisabledState)),this.control.updateValueAndValidity({emitEvent:false});}_setupWithForm(e){this.isCustomControlBased?this.setupCustomControl():(this.valueAccessor??=this.selectedValueAccessor,mg(this.control,this,e));}_checkForErrors(){this._checkName();}_checkName(){this.options&&this.options.name&&(this.name=this.options.name),!this._isStandalone()&&this.name;}_updateValue(e){SC.then(()=>{this.control.setValue(e,{emitViewToModelChange:false}),this._changeDetectorRef?.markForCheck();});}_updateDisabled(e){let i=e.isDisabled.currentValue,r=i!==0&&z$1(i);SC.then(()=>{r&&!this.control.disabled?this.control.disable():!r&&this.control.disabled&&this.control.enable(),this._changeDetectorRef?.markForCheck();});}_getPath(e){return this._parent?WC(e,this._parent):[e]}static \u0275fac=function(i){return new(i||t)(O(gi$1,9),O(vi$1,10),O(ou,10),O(qn,10),O(Ie$1,8),O(Na,8),O(R,8),O(_e,8))};static \u0275dir=C({type:t,selectors:[["","ngModel","",3,"formControlName","",3,"formControl",""]],inputs:{name:"name",isDisabled:[0,"disabled","isDisabled"],model:[0,"ngModel","model"],options:[0,"ngModelOptions","options"]},outputs:{update:"ngModelChange"},exportAs:["ngModel"],standalone:false,features:[fe$1([DO,KC]),re$1,ke$1,yd(null)]})}return t})();var wY=(()=>{class t{static \u0275fac=function(i){return new(i||t)};static \u0275dir=C({type:t,selectors:[["form",3,"ngNoForm","",3,"ngNativeValidate",""]],hostAttrs:["novalidate",""],standalone:false})}return t})();var CO=(()=>{class t extends gi$1{callSetDisabledState;get submitted(){return le(this._submittedReactive)}set submitted(e){this._submittedReactive.set(e);}_submitted=bt(()=>this._submittedReactive());_submittedReactive=ie(false);_oldForm;_onCollectionChange=()=>this._updateDomValue();directives=[];constructor(e,i,r){super(),this.callSetDisabledState=r,this._setValidators(e),this._setAsyncValidators(i);}ngOnChanges(e){this.onChanges(e);}ngOnDestroy(){this.onDestroy();}onChanges(e){this._checkFormPresent(),e.hasOwnProperty("form")&&(this._updateValidators(),this._updateDomValue(),this._updateRegistrations(),this._oldForm=this.form);}onDestroy(){this.form&&(tu(this.form,this),this.form._onCollectionChange===this._onCollectionChange&&this.form._registerOnCollectionChange(()=>{}));}get formDirective(){return this}get path(){return []}addControl(e){let i=this.form.get(e.path);return e._setupWithForm(i,this.callSetDisabledState),i.updateValueAndValidity({emitEvent:false}),this.directives.push(e),i}getControl(e){return this.form.get(e.path)}removeControl(e){EC(e.control||null,e,false),_O(this.directives,e);}addFormGroup(e){this._setUpFormContainer(e);}removeFormGroup(e){this._cleanUpFormContainer(e);}getFormGroup(e){return this.form.get(e.path)}getFormArray(e){return this.form.get(e.path)}addFormArray(e){this._setUpFormContainer(e);}removeFormArray(e){this._cleanUpFormContainer(e);}updateModel(e,i){this.form.get(e.path).setValue(i);}onReset(){this.resetForm();}resetForm(e=void 0,i={}){this.form.reset(e,i),this._submittedReactive.set(false);}onSubmit(e){return this.submitted=true,QC(this.form,this.directives),this.ngSubmit.emit(e),this.form._events.next(new Xd(this.control)),e?.target?.method==="dialog"}_updateDomValue(){this.directives.forEach(e=>{let i=e.control,r=this.form.get(e.path);i!==r&&(EC(i||null,e),bO(r)&&e._setupWithForm(r,this.callSetDisabledState));}),this.form._updateTreeValidity({emitEvent:false});}_setUpFormContainer(e){let i=this.form.get(e.path);YC(i,e),i.updateValueAndValidity({emitEvent:false});}_cleanUpFormContainer(e){let i=this.form?.get(e.path);i&&mO(i,e)&&i.updateValueAndValidity({emitEvent:false});}_updateRegistrations(){this.form._registerOnCollectionChange(this._onCollectionChange),this._oldForm?._registerOnCollectionChange(()=>{});}_updateValidators(){Dg(this.form,this),this._oldForm&&tu(this._oldForm,this);}_checkFormPresent(){this.form;}static \u0275fac=function(i){return new(i||t)(O(vi$1,10),O(ou,10),O(Na,8))};static \u0275dir=C({type:t,features:[re$1,ke$1]})}return t})();var JC=new m$1("");var EO={provide:bn,useExisting:$e(()=>xO)},xO=(()=>{class t extends bn{_ngModelWarningConfig;_added=false;viewModel;control;name=null;set isDisabled(e){}model;update=new U$1;static _ngModelWarningSentOnce=false;_ngModelWarningSent=false;constructor(e,i,r,o,s,a,c){super(c,a,o),this._ngModelWarningConfig=s,this._parent=e,this._setValidators(i),this._setAsyncValidators(r);}_setupWithForm(e,i){this.control=e,this.isCustomControlBased?this.setupCustomControl():(this.valueAccessor??=this.selectedValueAccessor,mg(e,this,i));}ngOnChanges(e){this._added||this._setUpControl(),ZC(e,this.viewModel)&&(this.viewModel=this.model,this.formDirective.updateModel(this,this.model));}ngOnDestroy(){this.formDirective?.removeControl(this);}viewToModelUpdate(e){this.viewModel=e,this.update.emit(e);}get path(){return WC(this.name==null?this.name:this.name.toString(),this._parent)}get formDirective(){return this._parent?this._parent.formDirective:null}_setUpControl(){this.control=this.formDirective.addControl(this),this._added=true;}\u0275ngControlCreate(e){super.ngControlCreate(e);}\u0275ngControlUpdate(e){this.isCustomControlBased&&(this._added||this._setUpControl(),super.ngControlUpdate(e,true));}static \u0275fac=function(i){return new(i||t)(O(gi$1,13),O(vi$1,10),O(ou,10),O(qn,10),O(JC,8),O(_e,8),O(R,8))};static \u0275dir=C({type:t,selectors:[["","formControlName",""]],inputs:{name:[0,"formControlName","name"],isDisabled:[0,"disabled","isDisabled"],model:[0,"ngModel","model"]},outputs:{update:"ngModelChange"},standalone:false,features:[fe$1([EO,KC]),re$1,ke$1,yd(null)]})}return t})();var IO={provide:gi$1,useExisting:$e(()=>lu)},lu=(()=>{class t extends CO{form=null;ngSubmit=new U$1;get control(){return this.form}static \u0275fac=(()=>{let e;return function(r){return (e||(e=Re$1(t)))(r||t)}})();static \u0275dir=C({type:t,selectors:[["","formGroup",""]],hostBindings:function(i,r){i&1&&pe$1("submit",function(s){return r.onSubmit(s)})("reset",function(){return r.onReset()});},inputs:{form:[0,"formGroup","form"]},outputs:{ngSubmit:"ngSubmit"},exportAs:["ngForm"],standalone:false,features:[fe$1([IO]),re$1]})}return t})(),SO={provide:qn,useExisting:$e(()=>tE),multi:true};function eE(t,n){return t==null?`${n}`:(n&&typeof n=="object"&&(n="Object"),`${t}: ${n}`.slice(0,50))}function MO(t){return t.split(":")[0]}var tE=(()=>{class t extends ru{value;_optionMap=new Map;_idCounter=0;set compareWith(e){this._compareWith=e;}_compareWith=Object.is;appRefInjector=d(ut$1).injector;destroyRef=d(ot$1);cdr=d(Ie$1);_queuedWrite=false;_writeValueAfterRender(){this._queuedWrite||this.appRefInjector.destroyed||(this._queuedWrite=true,qe$1({write:()=>{this.destroyRef.destroyed||(this._queuedWrite=false,this.writeValue(this.value));}},{injector:this.appRefInjector}));}writeValue(e){this.cdr.markForCheck(),this.value=e;let i=this._getOptionId(e),r=eE(i,e);this.setProperty("value",r);}registerOnChange(e){this.onChange=i=>{this.value=this._getOptionValue(i),e(this.value);};}_registerOption(){return (this._idCounter++).toString()}_getOptionId(e){for(let i of this._optionMap.keys())if(this._compareWith(this._optionMap.get(i),e))return i;return null}_getOptionValue(e){let i=MO(e);return this._optionMap.has(i)?this._optionMap.get(i):e}static \u0275fac=(()=>{let e;return function(r){return (e||(e=Re$1(t)))(r||t)}})();static \u0275dir=C({type:t,selectors:[["select","formControlName","",3,"multiple","",3,"ngNoCva",""],["select","formControl","",3,"multiple","",3,"ngNoCva",""],["select","ngModel","",3,"multiple","",3,"ngNoCva",""]],hostBindings:function(i,r){i&1&&pe$1("change",function(s){return r.onChange(s.target.value)})("blur",function(){return r.onTouched()});},inputs:{compareWith:"compareWith"},standalone:false,features:[fe$1([SO]),re$1]})}return t})(),CY=(()=>{class t{_element;_renderer;_select;id;constructor(e,i,r){this._element=e,this._renderer=i,this._select=r,this._select&&(this.id=this._select._registerOption());}set ngValue(e){this._select!=null&&(this._select._optionMap.set(this.id,e),this._setElementValue(eE(this.id,e)),this._select._writeValueAfterRender());}set value(e){this._setElementValue(e),this._select?._writeValueAfterRender();}_setElementValue(e){this._renderer.setProperty(this._element.nativeElement,"value",e);}ngOnDestroy(){this._select?._optionMap.delete(this.id),this._select?._writeValueAfterRender();}static \u0275fac=function(i){return new(i||t)(O(T),O(_e),O(tE,9))};static \u0275dir=C({type:t,selectors:[["option"]],inputs:{ngValue:"ngValue",value:"value"},standalone:false})}return t})(),TO={provide:qn,useExisting:$e(()=>nE),multi:true};function MC(t,n){return t==null?`${n}`:(typeof n=="string"&&(n=`'${n}'`),n&&typeof n=="object"&&(n="Object"),`${t}: ${n}`.slice(0,50))}function kO(t){return t.split(":")[0]}var nE=(()=>{class t extends ru{value;_optionMap=new Map;_idCounter=0;set compareWith(e){this._compareWith=e;}_compareWith=Object.is;writeValue(e){this.value=e;let i;if(Array.isArray(e)){let r=e.map(o=>this._getOptionId(o));i=(o,s)=>{o._setSelected(r.indexOf(s)>-1);};}else i=r=>{r._setSelected(false);};this._optionMap.forEach(i);}registerOnChange(e){this.onChange=i=>{let r=[],o=i.selectedOptions;if(o!==void 0){let s=o;for(let a=0;a<s.length;a++){let c=s[a],l=this._getOptionValue(c.value);r.push(l);}}else {let s=i.options;for(let a=0;a<s.length;a++){let c=s[a];if(c.selected){let l=this._getOptionValue(c.value);r.push(l);}}}this.value=r,e(r);};}_registerOption(e){let i=(this._idCounter++).toString();return this._optionMap.set(i,e),i}_getOptionId(e){for(let i of this._optionMap.keys())if(this._compareWith(this._optionMap.get(i)._value,e))return i;return null}_getOptionValue(e){let i=kO(e);return this._optionMap.has(i)?this._optionMap.get(i)._value:e}static \u0275fac=(()=>{let e;return function(r){return (e||(e=Re$1(t)))(r||t)}})();static \u0275dir=C({type:t,selectors:[["select","multiple","","formControlName","",3,"ngNoCva",""],["select","multiple","","formControl","",3,"ngNoCva",""],["select","multiple","","ngModel","",3,"ngNoCva",""]],hostBindings:function(i,r){i&1&&pe$1("change",function(s){return r.onChange(s.target)})("blur",function(){return r.onTouched()});},inputs:{compareWith:"compareWith"},standalone:false,features:[fe$1([TO]),re$1]})}return t})(),EY=(()=>{class t{_element;_renderer;_select;id;_value;constructor(e,i,r){this._element=e,this._renderer=i,this._select=r,this._select&&(this.id=this._select._registerOption(this));}set ngValue(e){this._select!=null&&(this._value=e,this._setElementValue(MC(this.id,e)),this._select.writeValue(this._select.value));}set value(e){this._select?(this._value=e,this._setElementValue(MC(this.id,e)),this._select.writeValue(this._select.value)):this._setElementValue(e);}_setElementValue(e){this._renderer.setProperty(this._element.nativeElement,"value",e);}_setSelected(e){this._renderer.setProperty(this._element.nativeElement,"selected",e);}ngOnDestroy(){this._select&&(this._select._optionMap.delete(this.id),this._select.writeValue(this._select.value));}static \u0275fac=function(i){return new(i||t)(O(T),O(_e),O(nE,9))};static \u0275dir=C({type:t,selectors:[["option"]],inputs:{ngValue:"ngValue",value:"value"},standalone:false})}return t})();var iE=(()=>{class t{static \u0275fac=function(i){return new(i||t)};static \u0275mod=M({type:t});static \u0275inj=I({})}return t})();var xY=(()=>{class t{static withConfig(e){return {ngModule:t,providers:[{provide:Na,useValue:e.callSetDisabledState??au}]}}static \u0275fac=function(i){return new(i||t)};static \u0275mod=M({type:t});static \u0275inj=I({imports:[iE]})}return t})(),IY=(()=>{class t{static withConfig(e){return {ngModule:t,providers:[{provide:JC,useValue:e.warnOnNgModelWithFormControl??"always"},{provide:Na,useValue:e.callSetDisabledState??au}]}}static \u0275fac=function(i){return new(i||t)};static \u0275mod=M({type:t});static \u0275inj=I({imports:[iE]})}return t})();var wg;try{wg=typeof Intl<"u"&&Intl.v8BreakIterator;}catch(t){wg=false;}var he=(()=>{class t{_platformId=d(Nr$1);isBrowser=this._platformId?Zw(this._platformId):typeof document=="object"&&!!document;EDGE=this.isBrowser&&/(edge)/i.test(navigator.userAgent);TRIDENT=this.isBrowser&&/(msie|trident)/i.test(navigator.userAgent);BLINK=this.isBrowser&&!!(window.chrome||wg)&&typeof CSS<"u"&&!this.EDGE&&!this.TRIDENT;WEBKIT=this.isBrowser&&/AppleWebKit/i.test(navigator.userAgent)&&!this.BLINK&&!this.EDGE&&!this.TRIDENT;IOS=this.isBrowser&&/iPad|iPhone|iPod/.test(navigator.userAgent)&&!("MSStream"in window);FIREFOX=this.isBrowser&&/(firefox|minefield)/i.test(navigator.userAgent);ANDROID=this.isBrowser&&/android/i.test(navigator.userAgent)&&!this.TRIDENT;SAFARI=this.isBrowser&&/safari/i.test(navigator.userAgent)&&this.WEBKIT;static \u0275fac=function(i){return new(i||t)};static \u0275prov=D({token:t,factory:t.\u0275fac})}return t})();var Cg;function rE(){if(Cg==null){let t=typeof document<"u"?document.head:null;Cg=!!(t&&(t.createShadowRoot||t.attachShadow));}return Cg}function Eg(t){if(rE()){let n=t.getRootNode?t.getRootNode():null;if(typeof ShadowRoot<"u"&&ShadowRoot&&n instanceof ShadowRoot)return n}return null}function Oa(){let t=typeof document<"u"&&document?document.activeElement:null;for(;t&&t.shadowRoot;){let n=t.shadowRoot.activeElement;if(n===t)break;t=n;}return t}function Ft$1(t){return t.composedPath?t.composedPath()[0]:t.target}function xg(){return typeof __karma__<"u"&&!!__karma__||typeof jasmine<"u"&&!!jasmine||typeof jest<"u"&&!!jest||typeof Mocha<"u"&&!!Mocha}var du=new WeakMap,Qe=(()=>{class t{_appRef;_injector=d(R);_environmentInjector=d(we);load(e){let i=this._appRef=this._appRef||this._injector.get(ut$1),r=du.get(i);r||(r={loaders:new Set,refs:[]},du.set(i,r),i.onDestroy(()=>{du.get(i)?.refs.forEach(o=>o.destroy()),du.delete(i);})),r.loaders.has(e)||(r.loaders.add(e),r.refs.push(Md(e,{environmentInjector:this._environmentInjector})));}static \u0275fac=function(i){return new(i||t)};static \u0275prov=D({token:t,factory:t.\u0275fac})}return t})();function Ke(t){return t==null?"":typeof t=="string"?t:`${t}px`}function $o(t){return Array.isArray(t)?t:[t]}function _i$1(t,n=0){return oE(t)?Number(t):arguments.length===2?n:0}function oE(t){return !isNaN(parseFloat(t))&&!isNaN(Number(t))}function zt$1(t){return t instanceof T?t.nativeElement:t}var RO=new m$1("cdk-dir-doc",{providedIn:"root",factory:()=>d(S$1)}),AO=/^(ar|ckb|dv|he|iw|fa|nqo|ps|sd|ug|ur|yi|.*[-_](Adlm|Arab|Hebr|Nkoo|Rohg|Thaa))(?!.*[-_](Latn|Cyrl)($|-|_))($|-|_)/i;function sE(t){let n=t?.toLowerCase()||"";return n==="auto"&&typeof navigator<"u"&&navigator?.language?AO.test(navigator.language)?"rtl":"ltr":n==="rtl"?"rtl":"ltr"}var Pt=(()=>{class t{get value(){return this.valueSignal()}valueSignal=ie("ltr");change=new U$1;constructor(){let e=d(RO,{optional:true});if(e){let i=e.body?e.body.dir:null,r=e.documentElement?e.documentElement.dir:null;this.valueSignal.set(sE(i||r||"ltr"));}}ngOnDestroy(){this.change.complete();}static \u0275fac=function(i){return new(i||t)};static \u0275prov=D({token:t,factory:t.\u0275fac})}return t})();var Dn=(function(t){return t[t.NORMAL=0]="NORMAL",t[t.NEGATED=1]="NEGATED",t[t.INVERTED=2]="INVERTED",t})(Dn||{}),uu,Hr$1;function fu(){if(Hr$1==null){if(typeof document!="object"||!document||typeof Element!="function"||!Element)return Hr$1=false,Hr$1;if(document.documentElement?.style&&"scrollBehavior"in document.documentElement.style)Hr$1=true;else {let t=Element.prototype.scrollTo;t?Hr$1=!/\{\s*\[native code\]\s*\}/.test(t.toString()):Hr$1=false;}}return Hr$1}function Go(){if(typeof document!="object"||!document)return Dn.NORMAL;if(uu==null){let t=document.createElement("div"),n=t.style;t.dir="rtl",n.width="1px",n.overflow="auto",n.visibility="hidden",n.pointerEvents="none",n.position="absolute";let e=document.createElement("div"),i=e.style;i.width="2px",i.height="1px",t.appendChild(e),document.body.appendChild(t),uu=Dn.NORMAL,t.scrollLeft===0&&(t.scrollLeft=1,uu=t.scrollLeft===0?Dn.NEGATED:Dn.INVERTED),t.remove();}return uu}var ye$1=(()=>{class t{static \u0275fac=function(i){return new(i||t)};static \u0275mod=M({type:t});static \u0275inj=I({})}return t})();var NO=20,Ur$1=(()=>{class t{_ngZone=d(w);_platform=d(he);_renderer=d(Je$1).createRenderer(null,null);_cleanupGlobalListener;_scrolled=new b;_scrolledCount=0;scrollContainers=new Map;register(e){this.scrollContainers.has(e)||this.scrollContainers.set(e,e.elementScrolled().subscribe(()=>this._scrolled.next(e)));}deregister(e){let i=this.scrollContainers.get(e);i&&(i.unsubscribe(),this.scrollContainers.delete(e));}scrolled(e=NO){return this._platform.isBrowser?new J(i=>{this._cleanupGlobalListener||(this._cleanupGlobalListener=this._ngZone.runOutsideAngular(()=>this._renderer.listen("document","scroll",()=>this._scrolled.next())));let r=e>0?this._scrolled.pipe(Wc(e)).subscribe(i):this._scrolled.subscribe(i);return this._scrolledCount++,()=>{r.unsubscribe(),this._scrolledCount--,this._scrolledCount||(this._cleanupGlobalListener?.(),this._cleanupGlobalListener=void 0);}}):k()}ngOnDestroy(){this._cleanupGlobalListener?.(),this._cleanupGlobalListener=void 0,this.scrollContainers.forEach((e,i)=>this.deregister(i)),this._scrolled.complete();}ancestorScrolled(e,i){let r=this.getAncestorScrollContainers(e);return this.scrolled(i).pipe(ue(o=>!o||r.indexOf(o)>-1))}getAncestorScrollContainers(e){let i=[];return this.scrollContainers.forEach((r,o)=>{this._targetContainsElement(o,e)&&i.push(o);}),i}_targetContainsElement(e,i){let r=zt$1(i),o=e.getElementRef().nativeElement;do if(r==o)return  true;while(r=r.parentElement);return  false}static \u0275fac=function(i){return new(i||t)};static \u0275prov=D({token:t,factory:t.\u0275fac})}return t})(),Ig=(()=>{class t{elementRef=d(T);scrollDispatcher=d(Ur$1);ngZone=d(w);dir=d(Pt,{optional:true});_scrollElement=this.elementRef.nativeElement;_destroyed=new b;_renderer=d(_e);_cleanupScroll;_elementScrolled=new b;ngOnInit(){this._cleanupScroll=this.ngZone.runOutsideAngular(()=>this._renderer.listen(this._scrollElement,"scroll",e=>this._elementScrolled.next(e))),this.scrollDispatcher.register(this);}ngOnDestroy(){this._cleanupScroll?.(),this._elementScrolled.complete(),this.scrollDispatcher.deregister(this),this._destroyed.next(),this._destroyed.complete();}elementScrolled(){return this._elementScrolled}getElementRef(){return this.elementRef}scrollTo(e){let i=this.elementRef.nativeElement,r=this.dir&&this.dir.value=="rtl";e.left==null&&(e.left=r?e.end:e.start),e.right==null&&(e.right=r?e.start:e.end),e.bottom!=null&&(e.top=i.scrollHeight-i.clientHeight-e.bottom),r&&Go()!=Dn.NORMAL?(e.left!=null&&(e.right=i.scrollWidth-i.clientWidth-e.left),Go()==Dn.INVERTED?e.left=e.right:Go()==Dn.NEGATED&&(e.left=e.right?-e.right:e.right)):e.right!=null&&(e.left=i.scrollWidth-i.clientWidth-e.right),this._applyScrollToOptions(e);}_applyScrollToOptions(e){let i=this.elementRef.nativeElement;fu()?i.scrollTo(e):(e.top!=null&&(i.scrollTop=e.top),e.left!=null&&(i.scrollLeft=e.left));}measureScrollOffset(e){let i="left",r="right",o=this.elementRef.nativeElement;if(e=="top")return o.scrollTop;if(e=="bottom")return o.scrollHeight-o.clientHeight-o.scrollTop;let s=this.dir&&this.dir.value=="rtl";return e=="start"?e=s?r:i:e=="end"&&(e=s?i:r),s&&Go()==Dn.INVERTED?e==i?o.scrollWidth-o.clientWidth-o.scrollLeft:o.scrollLeft:s&&Go()==Dn.NEGATED?e==i?o.scrollLeft+o.scrollWidth-o.clientWidth:-o.scrollLeft:e==i?o.scrollLeft:o.scrollWidth-o.clientWidth-o.scrollLeft}static \u0275fac=function(i){return new(i||t)};static \u0275dir=C({type:t,selectors:[["","cdk-scrollable",""],["","cdkScrollable",""]]})}return t})(),OO=20,zr$1=(()=>{class t{_platform=d(he);_listeners;_viewportSize=null;_change=new b;_document=d(S$1);constructor(){let e=d(w),i=d(Je$1).createRenderer(null,null);e.runOutsideAngular(()=>{if(this._platform.isBrowser){let r=o=>this._change.next(o);this._listeners=[i.listen("window","resize",r),i.listen("window","orientationchange",r)];}this.change().subscribe(()=>this._viewportSize=null);});}ngOnDestroy(){this._listeners?.forEach(e=>e()),this._change.complete();}getViewportSize(){this._viewportSize||this._updateViewportSize();let e={width:this._viewportSize.width,height:this._viewportSize.height};return this._platform.isBrowser||(this._viewportSize=null),e}getViewportRect(){let e=this.getViewportScrollPosition(),{width:i,height:r}=this.getViewportSize();return {top:e.top,left:e.left,bottom:e.top+r,right:e.left+i,height:r,width:i}}getViewportScrollPosition(){if(!this._platform.isBrowser)return {top:0,left:0};let e=this._document,i=this._getWindow(),r=e.documentElement,o=r.getBoundingClientRect(),s=-o.top||e.body?.scrollTop||i.scrollY||r.scrollTop||0,a=-o.left||e.body?.scrollLeft||i.scrollX||r.scrollLeft||0;return {top:s,left:a}}change(e=OO){return e>0?this._change.pipe(Wc(e)):this._change}_getWindow(){return this._document.defaultView||window}_updateViewportSize(){let e=this._getWindow();this._viewportSize=this._platform.isBrowser?{width:e.innerWidth,height:e.innerHeight}:{width:0,height:0};}static \u0275fac=function(i){return new(i||t)};static \u0275prov=D({token:t,factory:t.\u0275fac})}return t})();var Fa=(()=>{class t{static \u0275fac=function(i){return new(i||t)};static \u0275mod=M({type:t});static \u0275inj=I({})}return t})(),Pa=(()=>{class t{static \u0275fac=function(i){return new(i||t)};static \u0275mod=M({type:t});static \u0275inj=I({imports:[ye$1,Fa,ye$1,Fa]})}return t})();var Sg={},Ae$1=class t{_appId=d(li$1);static _infix=`a${Math.floor(Math.random()*1e5).toString()}`;getId(n,e=false){return this._appId!=="ng"&&(n+=this._appId),Sg.hasOwnProperty(n)||(Sg[n]=0),`${n}${e?t._infix+"-":""}${Sg[n]++}`}static \u0275fac=function(e){return new(e||t)};static \u0275prov=D({token:t,factory:t.\u0275fac})};var La=class{_attachedHost=null;attach(n){return this._attachedHost=n,n.attach(this)}detach(){let n=this._attachedHost;n!=null&&(this._attachedHost=null,n.detach());}get isAttached(){return this._attachedHost!=null}setAttachedHost(n){this._attachedHost=n;}},wn=class extends La{component;viewContainerRef;injector;projectableNodes;bindings;directives;constructor(n,e,i,r,o,s){super(),this.component=n,this.viewContainerRef=e,this.injector=i,this.projectableNodes=r,this.bindings=o||null,this.directives=s||null;}},Yn=class extends La{templateRef;viewContainerRef;context;injector;constructor(n,e,i,r){super(),this.templateRef=n,this.viewContainerRef=e,this.context=i,this.injector=r;}get origin(){return this.templateRef.elementRef}attach(n,e=this.context){return this.context=e,super.attach(n)}detach(){return this.context=void 0,super.detach()}},Mg=class extends La{element;constructor(n){super(),this.element=n instanceof T?n.nativeElement:n;}},er=class{_attachedPortal=null;_disposeFn=null;_isDisposed=false;hasAttached(){return !!this._attachedPortal}attach(n){if(n instanceof wn)return this._attachedPortal=n,this.attachComponentPortal(n);if(n instanceof Yn)return this._attachedPortal=n,this.attachTemplatePortal(n);if(this.attachDomPortal&&n instanceof Mg)return this._attachedPortal=n,this.attachDomPortal(n)}attachDomPortal=null;detach(){this._attachedPortal&&(this._attachedPortal.setAttachedHost(null),this._attachedPortal=null),this._invokeDisposeFn();}dispose(){this.hasAttached()&&this.detach(),this._invokeDisposeFn(),this._isDisposed=true;}setDisposeFn(n){this._disposeFn=n;}_invokeDisposeFn(){this._disposeFn&&(this._disposeFn(),this._disposeFn=null);}},hu=class extends er{outletElement;_appRef;_defaultInjector;constructor(n,e,i){super(),this.outletElement=n,this._appRef=e,this._defaultInjector=i;}attachComponentPortal(n){let e;if(n.viewContainerRef){let i=n.injector||n.viewContainerRef.injector,r=i.get(Bn,null,{optional:true})||void 0;e=n.viewContainerRef.createComponent(n.component,{index:n.viewContainerRef.length,injector:i,ngModuleRef:r,projectableNodes:n.projectableNodes||void 0,bindings:n.bindings||void 0,directives:n.directives||void 0}),this.setDisposeFn(()=>e.destroy());}else {let i=this._appRef,r=n.injector||this._defaultInjector||R.NULL,o=r.get(we,i.injector);e=Md(n.component,{elementInjector:r,environmentInjector:o,projectableNodes:n.projectableNodes||void 0,bindings:n.bindings||void 0,directives:n.directives||void 0}),i.attachView(e.hostView),this.setDisposeFn(()=>{i.viewCount>0&&i.detachView(e.hostView),e.destroy();});}return this.outletElement.appendChild(this._getComponentRootNode(e)),this._attachedPortal=n,e}attachTemplatePortal(n){let e=n.viewContainerRef,i=e.createEmbeddedView(n.templateRef,n.context,{injector:n.injector});return i.rootNodes.forEach(r=>this.outletElement.appendChild(r)),i.detectChanges(),this.setDisposeFn(()=>{let r=e.indexOf(i);r!==-1&&e.remove(r);}),this._attachedPortal=n,i}attachDomPortal=n=>{let e=n.element;e.parentNode;let i=this.outletElement.ownerDocument.createComment("dom-portal");e.parentNode.insertBefore(i,e),this.outletElement.appendChild(e),this._attachedPortal=n,super.setDisposeFn(()=>{i.parentNode&&i.parentNode.replaceChild(e,i);});};dispose(){super.dispose(),this.outletElement.remove();}_getComponentRootNode(n){return n.hostView.rootNodes[0]}};var Zn=(()=>{class t extends er{_moduleRef=d(Bn,{optional:true});_document=d(S$1);_viewContainerRef=d(_t$1);_isInitialized=false;_attachedRef=null;get portal(){return this._attachedPortal}set portal(e){this.hasAttached()&&!e&&!this._isInitialized||(this.hasAttached()&&super.detach(),e&&super.attach(e),this._attachedPortal=e||null);}attached=new U$1;get attachedRef(){return this._attachedRef}ngOnInit(){this._isInitialized=true;}ngOnDestroy(){super.dispose(),this._attachedRef=this._attachedPortal=null;}attachComponentPortal(e){e.setAttachedHost(this);let i=e.viewContainerRef!=null?e.viewContainerRef:this._viewContainerRef,r=i.createComponent(e.component,{index:i.length,injector:e.injector||i.injector,projectableNodes:e.projectableNodes||void 0,ngModuleRef:this._moduleRef||void 0,bindings:e.bindings||void 0,directives:e.directives||void 0});return i!==this._viewContainerRef&&this._getRootNode().appendChild(r.hostView.rootNodes[0]),super.setDisposeFn(()=>r.destroy()),this._attachedPortal=e,this._attachedRef=r,this.attached.emit(r),r}attachTemplatePortal(e){e.setAttachedHost(this);let i=this._viewContainerRef.createEmbeddedView(e.templateRef,e.context,{injector:e.injector});return super.setDisposeFn(()=>this._viewContainerRef.clear()),this._attachedPortal=e,this._attachedRef=i,this.attached.emit(i),i}attachDomPortal=e=>{let i=e.element;i.parentNode;let r=this._document.createComment("dom-portal");e.setAttachedHost(this),i.parentNode.insertBefore(r,i),this._getRootNode().appendChild(i),this._attachedPortal=e,super.setDisposeFn(()=>{r.parentNode&&r.parentNode.replaceChild(i,r);});};_getRootNode(){let e=this._viewContainerRef.element.nativeElement;return e.nodeType===e.ELEMENT_NODE?e:e.parentNode}static \u0275fac=(()=>{let e;return function(r){return (e||(e=Re$1(t)))(r||t)}})();static \u0275dir=C({type:t,selectors:[["","cdkPortalOutlet",""]],inputs:{portal:[0,"cdkPortalOutlet","portal"]},outputs:{attached:"attached"},exportAs:["cdkPortalOutlet"],features:[re$1]})}return t})(),Cn=(()=>{class t{static \u0275fac=function(i){return new(i||t)};static \u0275mod=M({type:t});static \u0275inj=I({})}return t})();function Qn(t,...n){return n.length?n.some(e=>t[e]):t.altKey||t.shiftKey||t.ctrlKey||t.metaKey}var aE=fu();function qo(t){return new pu(t.get(zr$1),t.get(S$1))}var pu=class{_viewportRuler;_previousHTMLStyles={top:"",left:""};_previousScrollPosition;_isEnabled=false;_document;constructor(n,e){this._viewportRuler=n,this._document=e;}attach(){}enable(){if(this._canBeEnabled()){let n=this._document.documentElement;this._previousScrollPosition=this._viewportRuler.getViewportScrollPosition(),this._previousHTMLStyles.left=n.style.left||"",this._previousHTMLStyles.top=n.style.top||"",n.style.left=Ke(-this._previousScrollPosition.left),n.style.top=Ke(-this._previousScrollPosition.top),n.classList.add("cdk-global-scrollblock"),this._isEnabled=true;}}disable(){if(this._isEnabled){let n=this._document.documentElement,e=this._document.body,i=n.style,r=e.style,o=i.scrollBehavior||"",s=r.scrollBehavior||"";this._isEnabled=false,i.left=this._previousHTMLStyles.left,i.top=this._previousHTMLStyles.top,n.classList.remove("cdk-global-scrollblock"),aE&&(i.scrollBehavior=r.scrollBehavior="auto"),window.scroll(this._previousScrollPosition.left,this._previousScrollPosition.top),aE&&(i.scrollBehavior=o,r.scrollBehavior=s);}}_canBeEnabled(){if(this._document.documentElement.classList.contains("cdk-global-scrollblock")||this._isEnabled)return  false;let e=this._document.documentElement,i=this._viewportRuler.getViewportSize();return e.scrollHeight>i.height||e.scrollWidth>i.width}};function pE(t,n){return new mu(t.get(Ur$1),t.get(w),t.get(zr$1),n)}var mu=class{_scrollDispatcher;_ngZone;_viewportRuler;_config;_scrollSubscription=null;_overlayRef;_initialScrollPosition;constructor(n,e,i,r){this._scrollDispatcher=n,this._ngZone=e,this._viewportRuler=i,this._config=r;}attach(n){this._overlayRef,this._overlayRef=n;}enable(){if(this._scrollSubscription)return;let n=this._scrollDispatcher.scrolled(0).pipe(ue(e=>!e||!this._overlayRef.overlayElement.contains(e.getElementRef().nativeElement)));this._config&&this._config.threshold&&this._config.threshold>1?(this._initialScrollPosition=this._viewportRuler.getViewportScrollPosition().top,this._scrollSubscription=n.subscribe(()=>{let e=this._viewportRuler.getViewportScrollPosition().top;Math.abs(e-this._initialScrollPosition)>this._config.threshold?this._detach():this._overlayRef.updatePosition();})):this._scrollSubscription=n.subscribe(this._detach);}disable(){this._scrollSubscription&&(this._scrollSubscription.unsubscribe(),this._scrollSubscription=null);}detach(){this.disable(),this._overlayRef=null;}_detach=()=>{this.disable(),this._overlayRef.hasAttached()&&this._ngZone.run(()=>this._overlayRef.detach());}};var Va=class{enable(){}disable(){}attach(){}};function Tg(t,n){return n.some(e=>{let i=t.bottom<e.top,r=t.top>e.bottom,o=t.right<e.left,s=t.left>e.right;return i||r||o||s})}function cE(t,n){return n.some(e=>{let i=t.top<e.top,r=t.bottom>e.bottom,o=t.left<e.left,s=t.right>e.right;return i||r||o||s})}function bu(t,n){return new gu(t.get(Ur$1),t.get(zr$1),t.get(w),n)}var gu=class{_scrollDispatcher;_viewportRuler;_ngZone;_config;_scrollSubscription=null;_overlayRef;constructor(n,e,i,r){this._scrollDispatcher=n,this._viewportRuler=e,this._ngZone=i,this._config=r;}attach(n){this._overlayRef,this._overlayRef=n;}enable(){if(!this._scrollSubscription){let n=this._config?this._config.scrollThrottle:0;this._scrollSubscription=this._scrollDispatcher.scrolled(n).subscribe(()=>{if(this._overlayRef.updatePosition(),this._config&&this._config.autoClose){let e=this._overlayRef.overlayElement.getBoundingClientRect(),{width:i,height:r}=this._viewportRuler.getViewportSize();Tg(e,[{width:i,height:r,bottom:r,right:i,top:0,left:0}])&&(this.disable(),this._ngZone.run(()=>this._overlayRef.detach()));}});}}disable(){this._scrollSubscription&&(this._scrollSubscription.unsubscribe(),this._scrollSubscription=null);}detach(){this.disable(),this._overlayRef=null;}},mE=(()=>{class t{_injector=d(R);noop=()=>new Va;close=e=>pE(this._injector,e);block=()=>qo(this._injector);reposition=e=>bu(this._injector,e);static \u0275fac=function(i){return new(i||t)};static \u0275prov=D({token:t,factory:t.\u0275fac})}return t})(),tr$1=class tr{positionStrategy;scrollStrategy=new Va;panelClass="";hasBackdrop=false;backdropClass="cdk-overlay-dark-backdrop";disableAnimations;width;height;minWidth;minHeight;maxWidth;maxHeight;direction;disposeOnNavigation=false;usePopover;eventPredicate;constructor(n){if(n){let e=Object.keys(n);for(let i of e)n[i]!==void 0&&(this[i]=n[i]);}}};var vu=class{connectionPair;scrollableViewProperties;constructor(n,e){this.connectionPair=n,this.scrollableViewProperties=e;}};var gE=(()=>{class t{_attachedOverlays=[];_document=d(S$1);_isAttached=false;ngOnDestroy(){this.detach();}add(e){this.remove(e),this._attachedOverlays.push(e);}remove(e){let i=this._attachedOverlays.indexOf(e);i>-1&&this._attachedOverlays.splice(i,1),this._attachedOverlays.length===0&&this.detach();}canReceiveEvent(e,i,r){return r.observers.length<1?false:e.eventPredicate?e.eventPredicate(i):true}static \u0275fac=function(i){return new(i||t)};static \u0275prov=D({token:t,factory:t.\u0275fac})}return t})(),vE=(()=>{class t extends gE{_ngZone=d(w);_renderer=d(Je$1).createRenderer(null,null);_cleanupKeydown;add(e){super.add(e),this._isAttached||(this._ngZone.runOutsideAngular(()=>{this._cleanupKeydown=this._renderer.listen("body","keydown",this._keydownListener);}),this._isAttached=true);}detach(){this._isAttached&&(this._cleanupKeydown?.(),this._isAttached=false);}_keydownListener=e=>{let i=this._attachedOverlays;for(let r=i.length-1;r>-1;r--){let o=i[r];if(this.canReceiveEvent(o,e,o._keydownEvents)){this._ngZone.run(()=>o._keydownEvents.next(e));break}}};static \u0275fac=function(i){return new(i||t)};static \u0275prov=D({token:t,factory:t.\u0275fac})}return t})(),_E=(()=>{class t extends gE{_platform=d(he);_ngZone=d(w);_renderer=d(Je$1).createRenderer(null,null);_cursorOriginalValue;_cursorStyleIsSet=false;_pointerDownEventTarget=null;_cleanups;add(e){if(super.add(e),!this._isAttached){let i=this._document.body,r={capture:true},o=this._renderer;this._cleanups=this._ngZone.runOutsideAngular(()=>[o.listen(i,"pointerdown",this._pointerDownListener,r),o.listen(i,"click",this._clickListener,r),o.listen(i,"auxclick",this._clickListener,r),o.listen(i,"contextmenu",this._clickListener,r)]),this._platform.IOS&&!this._cursorStyleIsSet&&(this._cursorOriginalValue=i.style.cursor,i.style.cursor="pointer",this._cursorStyleIsSet=true),this._isAttached=true;}}detach(){this._isAttached&&(this._cleanups?.forEach(e=>e()),this._cleanups=void 0,this._platform.IOS&&this._cursorStyleIsSet&&(this._document.body.style.cursor=this._cursorOriginalValue,this._cursorStyleIsSet=false),this._isAttached=false);}_pointerDownListener=e=>{this._pointerDownEventTarget=Ft$1(e);};_clickListener=e=>{let i=Ft$1(e),r=e.type==="click"&&this._pointerDownEventTarget?this._pointerDownEventTarget:i;this._pointerDownEventTarget=null;let o=this._attachedOverlays.slice();for(let s=o.length-1;s>-1;s--){let a=o[s],c=a._outsidePointerEvents;if(!(!a.hasAttached()||!this.canReceiveEvent(a,e,c))){if(lE(a.overlayElement,i)||lE(a.overlayElement,r))break;this._ngZone?this._ngZone.run(()=>c.next(e)):c.next(e);}}};static \u0275fac=function(i){return new(i||t)};static \u0275prov=D({token:t,factory:t.\u0275fac})}return t})();function lE(t,n){let e=typeof ShadowRoot<"u"&&ShadowRoot,i=n;for(;i;){if(i===t)return  true;i=e&&i instanceof ShadowRoot?i.host:i.parentNode;}return  false}var yE=(()=>{class t{static \u0275fac=function(i){return new(i||t)};static \u0275cmp=Z$1({type:t,selectors:[["ng-component"]],hostAttrs:["cdk-overlay-style-loader",""],decls:0,vars:0,template:function(i,r){},styles:[`.cdk-overlay-container, .cdk-global-overlay-wrapper {
  pointer-events: none;
  top: 0;
  left: 0;
  height: 100%;
  width: 100%;
}

.cdk-overlay-container {
  position: fixed;
}
@layer cdk-overlay {
  .cdk-overlay-container {
    z-index: 1000;
  }
}
.cdk-overlay-container:empty {
  display: none;
}

.cdk-global-overlay-wrapper {
  display: flex;
  position: absolute;
}
@layer cdk-overlay {
  .cdk-global-overlay-wrapper {
    z-index: 1000;
  }
}

.cdk-overlay-pane {
  position: absolute;
  pointer-events: auto;
  box-sizing: border-box;
  display: flex;
  max-width: 100%;
  max-height: 100%;
}
@layer cdk-overlay {
  .cdk-overlay-pane {
    z-index: 1000;
  }
}

.cdk-overlay-backdrop {
  position: absolute;
  top: 0;
  bottom: 0;
  left: 0;
  right: 0;
  pointer-events: auto;
  -webkit-tap-highlight-color: transparent;
  opacity: 0;
  touch-action: manipulation;
}
@layer cdk-overlay {
  .cdk-overlay-backdrop {
    z-index: 1000;
    transition: opacity 400ms cubic-bezier(0.25, 0.8, 0.25, 1);
  }
}
@media (prefers-reduced-motion) {
  .cdk-overlay-backdrop {
    transition-duration: 1ms;
  }
}

.cdk-overlay-backdrop-showing {
  opacity: 1;
}
@media (forced-colors: active) {
  .cdk-overlay-backdrop-showing {
    opacity: 0.6;
  }
}

@layer cdk-overlay {
  .cdk-overlay-dark-backdrop {
    background: rgba(0, 0, 0, 0.32);
  }
}

.cdk-overlay-transparent-backdrop {
  transition: visibility 1ms linear, opacity 1ms linear;
  visibility: hidden;
  opacity: 1;
}
.cdk-overlay-transparent-backdrop.cdk-overlay-backdrop-showing, .cdk-high-contrast-active .cdk-overlay-transparent-backdrop {
  opacity: 0;
  visibility: visible;
}

.cdk-overlay-backdrop-noop-animation {
  transition: none;
}

.cdk-overlay-connected-position-bounding-box {
  position: absolute;
  display: flex;
  flex-direction: column;
  min-width: 1px;
  min-height: 1px;
}
@layer cdk-overlay {
  .cdk-overlay-connected-position-bounding-box {
    z-index: 1000;
  }
}

.cdk-global-scrollblock {
  position: fixed;
  width: 100%;
  overflow-y: scroll;
}

.cdk-overlay-popover {
  background: none;
  border: none;
  padding: 0;
  outline: 0;
  overflow: visible;
  position: fixed;
  pointer-events: none;
  white-space: normal;
  color: inherit;
  text-decoration: none;
  width: 100%;
  height: 100%;
  inset: auto;
  top: 0;
  left: 0;
}
.cdk-overlay-popover::backdrop {
  display: none;
}
.cdk-overlay-popover .cdk-overlay-backdrop {
  position: fixed;
  z-index: auto;
}
`],encapsulation:2})}return t})(),Du=(()=>{class t{_platform=d(he);_containerElement;_document=d(S$1);_styleLoader=d(Qe);ngOnDestroy(){this._containerElement?.remove();}getContainerElement(){return this._loadStyles(),this._containerElement||this._createContainer(),this._containerElement}_createContainer(){let e="cdk-overlay-container";if(this._platform.isBrowser||xg()){let r=this._document.querySelectorAll(`.${e}[platform="server"], .${e}[platform="test"]`);for(let o=0;o<r.length;o++)r[o].remove();}let i=this._document.createElement("div");i.classList.add(e),xg()?i.setAttribute("platform","test"):this._platform.isBrowser||i.setAttribute("platform","server"),this._document.body.appendChild(i),this._containerElement=i;}_loadStyles(){this._styleLoader.load(yE);}static \u0275fac=function(i){return new(i||t)};static \u0275prov=D({token:t,factory:t.\u0275fac})}return t})(),kg=class{_renderer;_ngZone;element;_cleanupClick;_cleanupTransitionEnd;_fallbackTimeout;constructor(n,e,i,r){this._renderer=e,this._ngZone=i,this.element=n.createElement("div"),this.element.classList.add("cdk-overlay-backdrop"),this._cleanupClick=e.listen(this.element,"click",r);}detach(){this._ngZone.runOutsideAngular(()=>{let n=this.element;clearTimeout(this._fallbackTimeout),this._cleanupTransitionEnd?.(),this._cleanupTransitionEnd=this._renderer.listen(n,"transitionend",this.dispose),this._fallbackTimeout=setTimeout(this.dispose,500),n.style.pointerEvents="none",n.classList.remove("cdk-overlay-backdrop-showing");});}dispose=()=>{clearTimeout(this._fallbackTimeout),this._cleanupClick?.(),this._cleanupTransitionEnd?.(),this._cleanupClick=this._cleanupTransitionEnd=this._fallbackTimeout=void 0,this.element.remove();}};function Rg(t){return t&&t.nodeType===1}var Wo=class{_portalOutlet;_host;_pane;_config;_ngZone;_keyboardDispatcher;_document;_location;_outsideClickDispatcher;_animationsDisabled;_injector;_renderer;_backdropClick=new b;_attachments=new b;_detachments=new b;_positionStrategy;_scrollStrategy;_locationChanges=de.EMPTY;_backdropRef=null;_detachContentMutationObserver;_detachContentAfterRenderRef;_disposed=false;_previousHostParent;_keydownEvents=new b;_outsidePointerEvents=new b;_afterNextRenderRef;constructor(n,e,i,r,o,s,a,c,l,u=false,f,h){this._portalOutlet=n,this._host=e,this._pane=i,this._config=r,this._ngZone=o,this._keyboardDispatcher=s,this._document=a,this._location=c,this._outsideClickDispatcher=l,this._animationsDisabled=u,this._injector=f,this._renderer=h,r.scrollStrategy&&(this._scrollStrategy=r.scrollStrategy,this._scrollStrategy.attach(this)),this._positionStrategy=r.positionStrategy;}get overlayElement(){return this._pane}get backdropElement(){return this._backdropRef?.element||null}get hostElement(){return this._host}get eventPredicate(){return this._config?.eventPredicate||null}attach(n){if(this._disposed)return null;this._attachHost();let e=this._portalOutlet.attach(n);return this._positionStrategy?.attach(this),this._updateStackingOrder(),this._updateElementSize(),this._updateElementDirection(),this._scrollStrategy&&this._scrollStrategy.enable(),this._afterNextRenderRef?.destroy(),this._afterNextRenderRef=qe$1(()=>{this.hasAttached()&&this.updatePosition();},{injector:this._injector}),this._togglePointerEvents(true),this._config.hasBackdrop&&this._attachBackdrop(),this._config.panelClass&&this._toggleClasses(this._pane,this._config.panelClass,true),this._attachments.next(),this._completeDetachContent(),this._keyboardDispatcher.add(this),this._config.disposeOnNavigation&&(this._locationChanges=this._location.subscribe(()=>this.dispose())),this._outsideClickDispatcher.add(this),typeof e?.onDestroy=="function"&&e.onDestroy(()=>{this.hasAttached()&&this._ngZone.runOutsideAngular(()=>Promise.resolve().then(()=>this.detach()));}),e}detach(){if(!this.hasAttached())return;this.detachBackdrop(),this._togglePointerEvents(false),this._positionStrategy&&this._positionStrategy.detach&&this._positionStrategy.detach(),this._scrollStrategy&&this._scrollStrategy.disable();let n=this._portalOutlet.detach();return this._detachments.next(),this._completeDetachContent(),this._keyboardDispatcher.remove(this),this._detachContentWhenEmpty(),this._locationChanges.unsubscribe(),this._outsideClickDispatcher.remove(this),n}dispose(){if(this._disposed)return;let n=this.hasAttached();this._positionStrategy&&this._positionStrategy.dispose(),this._disposeScrollStrategy(),this._backdropRef?.dispose(),this._locationChanges.unsubscribe(),this._keyboardDispatcher.remove(this),this._portalOutlet.dispose(),this._attachments.complete(),this._backdropClick.complete(),this._keydownEvents.complete(),this._outsidePointerEvents.complete(),this._outsideClickDispatcher.remove(this),this._host?.remove(),this._afterNextRenderRef?.destroy(),this._previousHostParent=this._pane=this._host=this._backdropRef=null,n&&this._detachments.next(),this._detachments.complete(),this._completeDetachContent(),this._disposed=true;}hasAttached(){return this._portalOutlet.hasAttached()}backdropClick(){return this._backdropClick}attachments(){return this._attachments}detachments(){return this._detachments}keydownEvents(){return this._keydownEvents}outsidePointerEvents(){return this._outsidePointerEvents}getConfig(){return this._config}updatePosition(){this._positionStrategy&&this._positionStrategy.apply();}updatePositionStrategy(n){n!==this._positionStrategy&&(this._positionStrategy&&this._positionStrategy.dispose(),this._positionStrategy=n,this.hasAttached()&&(n.attach(this),this.updatePosition()));}updateSize(n){this._config=g(g({},this._config),n),this._updateElementSize();}setDirection(n){this._config=B(g({},this._config),{direction:n}),this._updateElementDirection();}addPanelClass(n){this._pane&&this._toggleClasses(this._pane,n,true);}removePanelClass(n){this._pane&&this._toggleClasses(this._pane,n,false);}getDirection(){let n=this._config.direction;return n?typeof n=="string"?n:n.value:"ltr"}updateScrollStrategy(n){n!==this._scrollStrategy&&(this._disposeScrollStrategy(),this._scrollStrategy=n,this.hasAttached()&&(n.attach(this),n.enable()));}_updateElementDirection(){this._host.setAttribute("dir",this.getDirection());}_updateElementSize(){if(!this._pane)return;let n=this._pane.style;n.width=Ke(this._config.width),n.height=Ke(this._config.height),n.minWidth=Ke(this._config.minWidth),n.minHeight=Ke(this._config.minHeight),n.maxWidth=Ke(this._config.maxWidth),n.maxHeight=Ke(this._config.maxHeight);}_togglePointerEvents(n){this._pane.style.pointerEvents=n?"":"none";}_attachHost(){if(!this._host.parentElement){let n=this._config.usePopover?this._positionStrategy?.getPopoverInsertionPoint?.():null;Rg(n)?n.after(this._host):n?.type==="parent"?n.element.appendChild(this._host):this._previousHostParent?.appendChild(this._host);}if(this._config.usePopover)try{this._host.showPopover();}catch(n){}}_attachBackdrop(){let n="cdk-overlay-backdrop-showing";this._backdropRef?.dispose(),this._backdropRef=new kg(this._document,this._renderer,this._ngZone,e=>{this._backdropClick.next(e);}),this._animationsDisabled&&this._backdropRef.element.classList.add("cdk-overlay-backdrop-noop-animation"),this._config.backdropClass&&this._toggleClasses(this._backdropRef.element,this._config.backdropClass,true),this._config.usePopover?this._host.prepend(this._backdropRef.element):this._host.parentElement.insertBefore(this._backdropRef.element,this._host),!this._animationsDisabled&&typeof requestAnimationFrame<"u"?this._ngZone.runOutsideAngular(()=>{requestAnimationFrame(()=>this._backdropRef?.element.classList.add(n));}):this._backdropRef.element.classList.add(n);}_updateStackingOrder(){!this._config.usePopover&&this._host.nextSibling&&this._host.parentNode.appendChild(this._host);}detachBackdrop(){this._animationsDisabled?(this._backdropRef?.dispose(),this._backdropRef=null):this._backdropRef?.detach();}_toggleClasses(n,e,i){let r=$o(e||[]).filter(o=>!!o);r.length&&(i?n.classList.add(...r):n.classList.remove(...r));}_detachContentWhenEmpty(){let n=false;try{this._detachContentAfterRenderRef=qe$1(()=>{n=!0,this._detachContent();},{injector:this._injector});}catch(e){if(n)throw e;this._detachContent();}globalThis.MutationObserver&&this._pane&&(this._detachContentMutationObserver||=new globalThis.MutationObserver(()=>{this._detachContent();}),this._detachContentMutationObserver.observe(this._pane,{childList:true}));}_detachContent(){(!this._pane||!this._host||this._pane.children.length===0)&&(this._pane&&this._config.panelClass&&this._toggleClasses(this._pane,this._config.panelClass,false),this._host&&this._host.parentElement&&(this._previousHostParent=this._host.parentElement,this._host.remove()),this._completeDetachContent());}_completeDetachContent(){this._detachContentAfterRenderRef?.destroy(),this._detachContentAfterRenderRef=void 0,this._detachContentMutationObserver?.disconnect();}_disposeScrollStrategy(){let n=this._scrollStrategy;n?.disable(),n?.detach?.();}},dE="cdk-overlay-connected-position-bounding-box",PO=/([A-Za-z%]+)$/;function wu(t,n){return new _u(n,t.get(zr$1),t.get(S$1),t.get(he),t.get(Du))}var _u=class{_viewportRuler;_document;_platform;_overlayContainer;_overlayRef;_isInitialRender=false;_lastBoundingBoxSize={width:0,height:0};_isPushed=false;_canPush=true;_growAfterOpen=false;_hasFlexibleDimensions=true;_positionLocked=false;_originRect;_overlayRect;_viewportRect;_containerRect;_viewportMargin=0;_scrollables=[];_preferredPositions=[];_origin;_pane;_isDisposed=false;_boundingBox=null;_lastPosition=null;_lastScrollVisibility=null;_positionChanges=new b;_resizeSubscription=de.EMPTY;_offsetX=0;_offsetY=0;_transformOriginSelector;_appliedPanelClasses=[];_previousPushAmount=null;_popoverLocation="global";positionChanges=this._positionChanges;get positions(){return this._preferredPositions}constructor(n,e,i,r,o){this._viewportRuler=e,this._document=i,this._platform=r,this._overlayContainer=o,this.setOrigin(n);}attach(n){this._overlayRef&&this._overlayRef,this._validatePositions(),n.hostElement.classList.add(dE),this._overlayRef=n,this._boundingBox=n.hostElement,this._pane=n.overlayElement,this._isDisposed=false,this._isInitialRender=true,this._lastPosition=null,this._resizeSubscription.unsubscribe(),this._resizeSubscription=this._viewportRuler.change().subscribe(()=>{this._isInitialRender=true,this.apply();});}apply(){if(this._isDisposed||!this._platform.isBrowser)return;if(!this._isInitialRender&&this._positionLocked&&this._lastPosition){this.reapplyLastPosition();return}this._clearPanelClasses(),this._resetOverlayElementStyles(),this._resetBoundingBoxStyles(),this._viewportRect=this._getNarrowedViewportRect(),this._originRect=this._getOriginRect(),this._overlayRect=this._pane.getBoundingClientRect(),this._containerRect=this._getContainerRect();let n=this._originRect,e=this._overlayRect,i=this._viewportRect,r=this._containerRect,o=[],s;for(let a of this._preferredPositions){let c=this._getOriginPoint(n,r,a),l=this._getOverlayPoint(c,e,a),u=this._getOverlayFit(l,e,i,a);if(u.isCompletelyWithinViewport){this._isPushed=false,this._applyPosition(a,c);return}if(this._canFitWithFlexibleDimensions(u,l,i)){o.push({position:a,origin:c,overlayRect:e,boundingBoxRect:this._calculateBoundingBoxRect(c,a)});continue}(!s||s.overlayFit.visibleArea<u.visibleArea)&&(s={overlayFit:u,overlayPoint:l,originPoint:c,position:a,overlayRect:e});}if(o.length){let a=null,c=-1;for(let l of o){let u=l.boundingBoxRect.width*l.boundingBoxRect.height*(l.position.weight||1);u>c&&(c=u,a=l);}this._isPushed=false,this._applyPosition(a.position,a.origin);return}if(this._canPush){this._isPushed=true,this._applyPosition(s.position,s.originPoint);return}this._applyPosition(s.position,s.originPoint);}detach(){this._clearPanelClasses(),this._lastPosition=null,this._previousPushAmount=null,this._resizeSubscription.unsubscribe();}dispose(){this._isDisposed||(this._boundingBox&&$r$1(this._boundingBox.style,{top:"",left:"",right:"",bottom:"",height:"",width:"",alignItems:"",justifyContent:""}),this._pane&&this._resetOverlayElementStyles(),this._overlayRef&&this._overlayRef.hostElement.classList.remove(dE),this.detach(),this._positionChanges.complete(),this._overlayRef=this._boundingBox=null,this._isDisposed=true);}reapplyLastPosition(){if(this._isDisposed||!this._platform.isBrowser)return;let n=this._lastPosition;n?(this._originRect=this._getOriginRect(),this._overlayRect=this._pane.getBoundingClientRect(),this._viewportRect=this._getNarrowedViewportRect(),this._containerRect=this._getContainerRect(),this._applyPosition(n,this._getOriginPoint(this._originRect,this._containerRect,n))):this.apply();}withScrollableContainers(n){return this._scrollables=n,this}withPositions(n){return this._preferredPositions=n,n.indexOf(this._lastPosition)===-1&&(this._lastPosition=null),this._validatePositions(),this}withViewportMargin(n){return this._viewportMargin=n,this}withFlexibleDimensions(n=true){return this._hasFlexibleDimensions=n,this}withGrowAfterOpen(n=true){return this._growAfterOpen=n,this}withPush(n=true){return this._canPush=n,this}withLockedPosition(n=true){return this._positionLocked=n,this}setOrigin(n){return this._origin=n,this}withDefaultOffsetX(n){return this._offsetX=n,this}withDefaultOffsetY(n){return this._offsetY=n,this}withTransformOriginOn(n){return this._transformOriginSelector=n,this}withPopoverLocation(n){return this._popoverLocation=n,this}getPopoverInsertionPoint(){return this._popoverLocation==="global"?null:this._popoverLocation!=="inline"?this._popoverLocation:this._origin instanceof T?this._origin.nativeElement:Rg(this._origin)?this._origin:null}_getOriginPoint(n,e,i){let r;if(i.originX=="center")r=n.left+n.width/2;else {let s=this._isRtl()?n.right:n.left,a=this._isRtl()?n.left:n.right;r=i.originX=="start"?s:a;}e.left<0&&(r-=e.left);let o;return i.originY=="center"?o=n.top+n.height/2:o=i.originY=="top"?n.top:n.bottom,e.top<0&&(o-=e.top),{x:r,y:o}}_getOverlayPoint(n,e,i){let r;i.overlayX=="center"?r=-e.width/2:i.overlayX==="start"?r=this._isRtl()?-e.width:0:r=this._isRtl()?0:-e.width;let o;return i.overlayY=="center"?o=-e.height/2:o=i.overlayY=="top"?0:-e.height,{x:n.x+r,y:n.y+o}}_getOverlayFit(n,e,i,r){let o=fE(e),{x:s,y:a}=n,c=this._getOffset(r,"x"),l=this._getOffset(r,"y");c&&(s+=c),l&&(a+=l);let u=0-s,f=s+o.width-i.width,h=0-a,p=a+o.height-i.height,v=this._subtractOverflows(o.width,u,f),_=this._subtractOverflows(o.height,h,p),x=v*_;return {visibleArea:x,isCompletelyWithinViewport:o.width*o.height===x,fitsInViewportVertically:_===o.height,fitsInViewportHorizontally:v==o.width}}_canFitWithFlexibleDimensions(n,e,i){if(this._hasFlexibleDimensions){let r=i.bottom-e.y,o=i.right-e.x,s=uE(this._overlayRef.getConfig().minHeight),a=uE(this._overlayRef.getConfig().minWidth),c=n.fitsInViewportVertically||s!=null&&s<=r,l=n.fitsInViewportHorizontally||a!=null&&a<=o;return c&&l}return  false}_pushOverlayOnScreen(n,e,i){if(this._previousPushAmount&&this._positionLocked)return {x:n.x+this._previousPushAmount.x,y:n.y+this._previousPushAmount.y};let r=fE(e),o=this._viewportRect,s=Math.max(n.x+r.width-o.width,0),a=Math.max(n.y+r.height-o.height,0),c=Math.max(o.top-i.top-n.y,0),l=Math.max(o.left-i.left-n.x,0),u=0,f=0;return r.width<=o.width?u=l||-s:u=n.x<this._getViewportMarginStart()?o.left-i.left-n.x:0,r.height<=o.height?f=c||-a:f=n.y<this._getViewportMarginTop()?o.top-i.top-n.y:0,this._previousPushAmount={x:u,y:f},{x:n.x+u,y:n.y+f}}_applyPosition(n,e){if(this._setTransformOrigin(n),this._setOverlayElementStyles(e,n),this._setBoundingBoxStyles(e,n),n.panelClass&&this._addPanelClasses(n.panelClass),this._positionChanges.observers.length){let i=this._getScrollVisibility();if(n!==this._lastPosition||!this._lastScrollVisibility||!LO(this._lastScrollVisibility,i)){let r=new vu(n,i);this._positionChanges.next(r);}this._lastScrollVisibility=i;}this._lastPosition=n,this._isInitialRender=false;}_setTransformOrigin(n){if(!this._transformOriginSelector)return;let e=this._boundingBox.querySelectorAll(this._transformOriginSelector),i,r=n.overlayY;n.overlayX==="center"?i="center":this._isRtl()?i=n.overlayX==="start"?"right":"left":i=n.overlayX==="start"?"left":"right";for(let o=0;o<e.length;o++)e[o].style.transformOrigin=`${i} ${r}`;}_calculateBoundingBoxRect(n,e){let i=this._viewportRect,r=this._isRtl(),o,s,a;if(e.overlayY==="top")s=n.y,o=i.height-s+this._getViewportMarginBottom();else if(e.overlayY==="bottom")a=i.height-n.y+this._getViewportMarginTop()+this._getViewportMarginBottom(),o=i.height-a+this._getViewportMarginTop();else {let p=Math.min(i.bottom-n.y+i.top,n.y),v=this._lastBoundingBoxSize.height;o=p*2,s=n.y-p,o>v&&!this._isInitialRender&&!this._growAfterOpen&&(s=n.y-v/2);}let c=e.overlayX==="start"&&!r||e.overlayX==="end"&&r,l=e.overlayX==="end"&&!r||e.overlayX==="start"&&r,u,f,h;if(l)h=i.width-n.x+this._getViewportMarginStart()+this._getViewportMarginEnd(),u=n.x-this._getViewportMarginStart();else if(c)f=n.x,u=i.right-n.x-this._getViewportMarginEnd();else {let p=Math.min(i.right-n.x+i.left,n.x),v=this._lastBoundingBoxSize.width;u=p*2,f=n.x-p,u>v&&!this._isInitialRender&&!this._growAfterOpen&&(f=n.x-v/2);}return {top:s,left:f,bottom:a,right:h,width:u,height:o}}_setBoundingBoxStyles(n,e){let i=this._calculateBoundingBoxRect(n,e);!this._isInitialRender&&!this._growAfterOpen&&(i.height=Math.min(i.height,this._lastBoundingBoxSize.height),i.width=Math.min(i.width,this._lastBoundingBoxSize.width));let r={};if(this._hasExactPosition())r.top=r.left="0",r.bottom=r.right="auto",r.maxHeight=r.maxWidth="",r.width=r.height="100%";else {let o=this._overlayRef.getConfig().maxHeight,s=this._overlayRef.getConfig().maxWidth;r.width=Ke(i.width),r.height=Ke(i.height),r.top=Ke(i.top)||"auto",r.bottom=Ke(i.bottom)||"auto",r.left=Ke(i.left)||"auto",r.right=Ke(i.right)||"auto",e.overlayX==="center"?r.alignItems="center":r.alignItems=e.overlayX==="end"?"flex-end":"flex-start",e.overlayY==="center"?r.justifyContent="center":r.justifyContent=e.overlayY==="bottom"?"flex-end":"flex-start",o&&(r.maxHeight=Ke(o)),s&&(r.maxWidth=Ke(s));}this._lastBoundingBoxSize=i,$r$1(this._boundingBox.style,r);}_resetBoundingBoxStyles(){$r$1(this._boundingBox.style,{top:"0",left:"0",right:"0",bottom:"0",height:"",width:"",alignItems:"",justifyContent:""});}_resetOverlayElementStyles(){$r$1(this._pane.style,{top:"",left:"",bottom:"",right:"",position:"",transform:""});}_setOverlayElementStyles(n,e){let i={},r=this._hasExactPosition(),o=this._hasFlexibleDimensions,s=this._overlayRef.getConfig();if(r){let u=this._viewportRuler.getViewportScrollPosition();$r$1(i,this._getExactOverlayY(e,n,u)),$r$1(i,this._getExactOverlayX(e,n,u));}else i.position="static";let a="",c=this._getOffset(e,"x"),l=this._getOffset(e,"y");c&&(a+=`translateX(${c}px) `),l&&(a+=`translateY(${l}px)`),i.transform=a.trim(),s.maxHeight&&(r?i.maxHeight=Ke(s.maxHeight):o&&(i.maxHeight="")),s.maxWidth&&(r?i.maxWidth=Ke(s.maxWidth):o&&(i.maxWidth="")),$r$1(this._pane.style,i);}_getExactOverlayY(n,e,i){let r={top:"",bottom:""},o=this._getOverlayPoint(e,this._overlayRect,n);if(this._isPushed&&(o=this._pushOverlayOnScreen(o,this._overlayRect,i)),n.overlayY==="bottom"){let s=this._document.documentElement.clientHeight;r.bottom=`${s-(o.y+this._overlayRect.height)}px`;}else r.top=Ke(o.y);return r}_getExactOverlayX(n,e,i){let r={left:"",right:""},o=this._getOverlayPoint(e,this._overlayRect,n);this._isPushed&&(o=this._pushOverlayOnScreen(o,this._overlayRect,i));let s;if(this._isRtl()?s=n.overlayX==="end"?"left":"right":s=n.overlayX==="end"?"right":"left",s==="right"){let a=this._document.documentElement.clientWidth;r.right=`${a-(o.x+this._overlayRect.width)}px`;}else r.left=Ke(o.x);return r}_getScrollVisibility(){let n=this._getOriginRect(),e=this._pane.getBoundingClientRect(),i=this._scrollables.map(r=>r.getElementRef().nativeElement.getBoundingClientRect());return {isOriginClipped:cE(n,i),isOriginOutsideView:Tg(n,i),isOverlayClipped:cE(e,i),isOverlayOutsideView:Tg(e,i)}}_subtractOverflows(n,...e){return e.reduce((i,r)=>i-Math.max(r,0),n)}_getNarrowedViewportRect(){let n=this._document.documentElement.clientWidth,e=this._document.documentElement.clientHeight,i=this._viewportRuler.getViewportScrollPosition();return {top:i.top+this._getViewportMarginTop(),left:i.left+this._getViewportMarginStart(),right:i.left+n-this._getViewportMarginEnd(),bottom:i.top+e-this._getViewportMarginBottom(),width:n-this._getViewportMarginStart()-this._getViewportMarginEnd(),height:e-this._getViewportMarginTop()-this._getViewportMarginBottom()}}_isRtl(){return this._overlayRef.getDirection()==="rtl"}_hasExactPosition(){return !this._hasFlexibleDimensions||this._isPushed}_getOffset(n,e){return e==="x"?n.offsetX==null?this._offsetX:n.offsetX:n.offsetY==null?this._offsetY:n.offsetY}_validatePositions(){}_addPanelClasses(n){this._pane&&$o(n).forEach(e=>{e!==""&&this._appliedPanelClasses.indexOf(e)===-1&&(this._appliedPanelClasses.push(e),this._pane.classList.add(e));});}_clearPanelClasses(){this._pane&&(this._appliedPanelClasses.forEach(n=>{this._pane.classList.remove(n);}),this._appliedPanelClasses=[]);}_getViewportMarginStart(){return typeof this._viewportMargin=="number"?this._viewportMargin:this._viewportMargin?.start??0}_getViewportMarginEnd(){return typeof this._viewportMargin=="number"?this._viewportMargin:this._viewportMargin?.end??0}_getViewportMarginTop(){return typeof this._viewportMargin=="number"?this._viewportMargin:this._viewportMargin?.top??0}_getViewportMarginBottom(){return typeof this._viewportMargin=="number"?this._viewportMargin:this._viewportMargin?.bottom??0}_getOriginRect(){let n=this._origin;if(n instanceof T)return n.nativeElement.getBoundingClientRect();if(n instanceof Element)return n.getBoundingClientRect();let e=n.width||0,i=n.height||0;return {top:n.y,bottom:n.y+i,left:n.x,right:n.x+e,height:i,width:e}}_getContainerRect(){let n=this._overlayRef.getConfig().usePopover&&this._popoverLocation!=="global",e=this._overlayContainer.getContainerElement();n&&(e.style.display="block");let i=e.getBoundingClientRect();return n&&(e.style.display=""),i}};function $r$1(t,n){for(let e in n)n.hasOwnProperty(e)&&(t[e]=n[e]);return t}function uE(t){if(typeof t!="number"&&t!=null){let[n,e]=t.split(PO);return !e||e==="px"?parseFloat(n):null}return t||null}function fE(t){return {top:Math.floor(t.top),right:Math.floor(t.right),bottom:Math.floor(t.bottom),left:Math.floor(t.left),width:Math.floor(t.width),height:Math.floor(t.height)}}function LO(t,n){return t===n?true:t.isOriginClipped===n.isOriginClipped&&t.isOriginOutsideView===n.isOriginOutsideView&&t.isOverlayClipped===n.isOverlayClipped&&t.isOverlayOutsideView===n.isOverlayOutsideView}var hE="cdk-global-overlay-wrapper";function nr$1(t){return new yu}var yu=class{_overlayRef;_cssPosition="static";_topOffset="";_bottomOffset="";_alignItems="";_xPosition="";_xOffset="";_width="";_height="";_isDisposed=false;attach(n){let e=n.getConfig();this._overlayRef=n,this._width&&!e.width&&n.updateSize({width:this._width}),this._height&&!e.height&&n.updateSize({height:this._height}),n.hostElement.classList.add(hE),this._isDisposed=false;}top(n=""){return this._bottomOffset="",this._topOffset=n,this._alignItems="flex-start",this}left(n=""){return this._xOffset=n,this._xPosition="left",this}bottom(n=""){return this._topOffset="",this._bottomOffset=n,this._alignItems="flex-end",this}right(n=""){return this._xOffset=n,this._xPosition="right",this}start(n=""){return this._xOffset=n,this._xPosition="start",this}end(n=""){return this._xOffset=n,this._xPosition="end",this}width(n=""){return this._overlayRef?this._overlayRef.updateSize({width:n}):this._width=n,this}height(n=""){return this._overlayRef?this._overlayRef.updateSize({height:n}):this._height=n,this}centerHorizontally(n=""){return this.left(n),this._xPosition="center",this}centerVertically(n=""){return this.top(n),this._alignItems="center",this}apply(){if(!this._overlayRef||!this._overlayRef.hasAttached())return;let n=this._overlayRef.overlayElement.style,e=this._overlayRef.hostElement.style,i=this._overlayRef.getConfig(),{width:r,height:o,maxWidth:s,maxHeight:a}=i,c=(r==="100%"||r==="100vw")&&(!s||s==="100%"||s==="100vw"),l=(o==="100%"||o==="100vh")&&(!a||a==="100%"||a==="100vh"),u=this._xPosition,f=this._xOffset,h=this._overlayRef.getConfig().direction==="rtl",p="",v="",_="";c?_="flex-start":u==="center"?(_="center",h?v=f:p=f):h?u==="left"||u==="end"?(_="flex-end",p=f):(u==="right"||u==="start")&&(_="flex-start",v=f):u==="left"||u==="start"?(_="flex-start",p=f):(u==="right"||u==="end")&&(_="flex-end",v=f),n.position=this._cssPosition,n.marginLeft=c?"0":p,n.marginTop=l?"0":this._topOffset,n.marginBottom=this._bottomOffset,n.marginRight=c?"0":v,e.justifyContent=_,e.alignItems=l?"flex-start":this._alignItems;}dispose(){if(this._isDisposed||!this._overlayRef)return;let n=this._overlayRef.overlayElement.style,e=this._overlayRef.hostElement,i=e.style;e.classList.remove(hE),i.justifyContent=i.alignItems=n.marginTop=n.marginBottom=n.marginLeft=n.marginRight=n.position="",this._overlayRef=null,this._isDisposed=true;}},bE=(()=>{class t{_injector=d(R);global(){return nr$1()}flexibleConnectedTo(e){return wu(this._injector,e)}static \u0275fac=function(i){return new(i||t)};static \u0275prov=D({token:t,factory:t.\u0275fac})}return t})(),DE=new m$1("OVERLAY_DEFAULT_CONFIG");function ir$1(t,n){t.get(Qe).load(yE);let e=t.get(Du),i=t.get(S$1),r=t.get(Ae$1),o=t.get(ut$1),s=t.get(Pt),a=t.get(_e,null,{optional:true})||t.get(Je$1).createRenderer(null,null),c=new tr$1(n),l=t.get(DE,null,{optional:true})?.usePopover??true;c.direction=c.direction||s.value,"showPopover"in i.body?c.usePopover=n?.usePopover??l:c.usePopover=false;let u=i.createElement("div"),f=i.createElement("div");u.id=r.getId("cdk-overlay-"),u.classList.add("cdk-overlay-pane"),f.appendChild(u),c.usePopover&&(f.setAttribute("popover","manual"),f.classList.add("cdk-overlay-popover"));let h=c.usePopover?c.positionStrategy?.getPopoverInsertionPoint?.():null;return Rg(h)?h.after(f):h?.type==="parent"?h.element.appendChild(f):e.getContainerElement().appendChild(f),new Wo(new hu(u,o,t),f,u,c,t.get(w),t.get(vE),i,t.get($n),t.get(_E),n?.disableAnimations??t.get(Us,null,{optional:true})==="NoopAnimations",t.get(we),a)}var wE=(()=>{class t{scrollStrategies=d(mE);_positionBuilder=d(bE);_injector=d(R);create(e){return ir$1(this._injector,e)}position(){return this._positionBuilder}static \u0275fac=function(i){return new(i||t)};static \u0275prov=D({token:t,factory:t.\u0275fac})}return t})();var yi$1=(()=>{class t{static \u0275fac=function(i){return new(i||t)};static \u0275mod=M({type:t});static \u0275inj=I({providers:[wE],imports:[ye$1,Cn,Pa,Pa]})}return t})();function ja(t){return t.buttons===0||t.detail===0}function Ba(t){let n=t.touches&&t.touches[0]||t.changedTouches&&t.changedTouches[0];return !!n&&n.identifier===-1&&(n.radiusX==null||n.radiusX===1)&&(n.radiusY==null||n.radiusY===1)}var Ha;function CE(){if(Ha==null&&typeof window<"u")try{window.addEventListener("test",null,Object.defineProperty({},"passive",{get:()=>Ha=!0}));}finally{Ha=Ha||false;}return Ha}function Yo(t){return CE()?t:!!t.capture}var EE=new m$1("cdk-input-modality-detector-options"),xE={ignoreKeys:[18,17,224,91,16]},IE=650,Ag={passive:true,capture:true},SE=(()=>{class t{_platform=d(he);_listenerCleanups;modalityDetected;modalityChanged;get mostRecentModality(){return this._modality.value}_mostRecentTarget=null;_modality=new tt$1(null);_options;_lastTouchMs=0;_onKeydown=e=>{this._options?.ignoreKeys?.some(i=>i===e.keyCode)||(this._modality.next("keyboard"),this._mostRecentTarget=Ft$1(e));};_onMousedown=e=>{Date.now()-this._lastTouchMs<IE||(this._modality.next(ja(e)?"keyboard":"mouse"),this._mostRecentTarget=Ft$1(e));};_onTouchstart=e=>{if(Ba(e)){this._modality.next("keyboard");return}this._lastTouchMs=Date.now(),this._modality.next("touch"),this._mostRecentTarget=Ft$1(e);};constructor(){let e=d(w),i=d(S$1),r=d(EE,{optional:true});if(this._options=g(g({},xE),r),this.modalityDetected=this._modality.pipe(Is(1)),this.modalityChanged=this.modalityDetected.pipe(qc()),this._platform.isBrowser){let o=d(Je$1).createRenderer(null,null);this._listenerCleanups=e.runOutsideAngular(()=>[o.listen(i,"keydown",this._onKeydown,Ag),o.listen(i,"mousedown",this._onMousedown,Ag),o.listen(i,"touchstart",this._onTouchstart,Ag)]);}}ngOnDestroy(){this._modality.complete(),this._listenerCleanups?.forEach(e=>e());}static \u0275fac=function(i){return new(i||t)};static \u0275prov=D({token:t,factory:t.\u0275fac})}return t})(),Ua=(function(t){return t[t.IMMEDIATE=0]="IMMEDIATE",t[t.EVENTUAL=1]="EVENTUAL",t})(Ua||{}),ME=new m$1("cdk-focus-monitor-default-options"),Cu=Yo({passive:true,capture:true}),En=(()=>{class t{_ngZone=d(w);_platform=d(he);_inputModalityDetector=d(SE);_origin=null;_lastFocusOrigin=null;_windowFocused=false;_windowFocusTimeoutId;_originTimeoutId;_originFromTouchInteraction=false;_elementInfo=new Map;_monitoredElementCount=0;_rootNodeFocusListenerCount=new Map;_detectionMode;_windowFocusListener=()=>{this._windowFocused=true,this._windowFocusTimeoutId=setTimeout(()=>this._windowFocused=false);};_document=d(S$1);_stopInputModalityDetector=new b;constructor(){let e=d(ME,{optional:true});this._detectionMode=e?.detectionMode||Ua.IMMEDIATE;}_rootNodeFocusAndBlurListener=e=>{let i=Ft$1(e);for(let r=i;r;r=r.parentElement)e.type==="focus"?this._onFocus(e,r):this._onBlur(e,r);};monitor(e,i=false){let r=zt$1(e);if(!this._platform.isBrowser||r.nodeType!==1)return k();let o=Eg(r)||this._document,s=this._elementInfo.get(r);if(s)return i&&(s.checkChildren=true),s.subject;let a={checkChildren:i,subject:new b,rootNode:o};return this._elementInfo.set(r,a),this._registerGlobalListeners(a),a.subject}stopMonitoring(e){let i=zt$1(e),r=this._elementInfo.get(i);r&&(r.subject.complete(),this._setClasses(i),this._elementInfo.delete(i),this._removeGlobalListeners(r));}focusVia(e,i,r){let o=zt$1(e),s=this._document.activeElement;o===s?this._getClosestElementsInfo(o).forEach(([a,c])=>this._originChanged(a,i,c)):(this._setOrigin(i),typeof o.focus=="function"&&o.focus(r));}ngOnDestroy(){this._elementInfo.forEach((e,i)=>this.stopMonitoring(i));}_getWindow(){return this._document.defaultView||window}_getFocusOrigin(e){return this._origin?this._originFromTouchInteraction?this._shouldBeAttributedToTouch(e)?"touch":"program":this._origin:this._windowFocused&&this._lastFocusOrigin?this._lastFocusOrigin:e&&this._isLastInteractionFromInputLabel(e)?"mouse":"program"}_shouldBeAttributedToTouch(e){return this._detectionMode===Ua.EVENTUAL||!!e?.contains(this._inputModalityDetector._mostRecentTarget)}_setClasses(e,i){e.classList.toggle("cdk-focused",!!i),e.classList.toggle("cdk-touch-focused",i==="touch"),e.classList.toggle("cdk-keyboard-focused",i==="keyboard"),e.classList.toggle("cdk-mouse-focused",i==="mouse"),e.classList.toggle("cdk-program-focused",i==="program");}_setOrigin(e,i=false){this._ngZone.runOutsideAngular(()=>{if(this._origin=e,this._originFromTouchInteraction=e==="touch"&&i,this._detectionMode===Ua.IMMEDIATE){clearTimeout(this._originTimeoutId);let r=this._originFromTouchInteraction?IE:1;this._originTimeoutId=setTimeout(()=>this._origin=null,r);}});}_onFocus(e,i){let r=this._elementInfo.get(i),o=Ft$1(e);!r||!r.checkChildren&&i!==o||this._originChanged(i,this._getFocusOrigin(o),r);}_onBlur(e,i){let r=this._elementInfo.get(i);!r||r.checkChildren&&e.relatedTarget instanceof Node&&i.contains(e.relatedTarget)||(this._setClasses(i),this._emitOrigin(r,null));}_emitOrigin(e,i){e.subject.observers.length&&this._ngZone.run(()=>e.subject.next(i));}_registerGlobalListeners(e){if(!this._platform.isBrowser)return;let i=e.rootNode,r=this._rootNodeFocusListenerCount.get(i)||0;r||this._ngZone.runOutsideAngular(()=>{i.addEventListener("focus",this._rootNodeFocusAndBlurListener,Cu),i.addEventListener("blur",this._rootNodeFocusAndBlurListener,Cu);}),this._rootNodeFocusListenerCount.set(i,r+1),++this._monitoredElementCount===1&&(this._ngZone.runOutsideAngular(()=>{this._getWindow().addEventListener("focus",this._windowFocusListener);}),this._inputModalityDetector.modalityDetected.pipe(ge$1(this._stopInputModalityDetector)).subscribe(o=>{this._setOrigin(o,true);}));}_removeGlobalListeners(e){let i=e.rootNode;if(this._rootNodeFocusListenerCount.has(i)){let r=this._rootNodeFocusListenerCount.get(i);r>1?this._rootNodeFocusListenerCount.set(i,r-1):(i.removeEventListener("focus",this._rootNodeFocusAndBlurListener,Cu),i.removeEventListener("blur",this._rootNodeFocusAndBlurListener,Cu),this._rootNodeFocusListenerCount.delete(i));}--this._monitoredElementCount||(this._getWindow().removeEventListener("focus",this._windowFocusListener),this._stopInputModalityDetector.next(),clearTimeout(this._windowFocusTimeoutId),clearTimeout(this._originTimeoutId));}_originChanged(e,i,r){this._setClasses(e,i),this._emitOrigin(r,i),this._lastFocusOrigin=i;}_getClosestElementsInfo(e){let i=[];return this._elementInfo.forEach((r,o)=>{(o===e||r.checkChildren&&o.contains(e))&&i.push([o,r]);}),i}_isLastInteractionFromInputLabel(e){let{_mostRecentTarget:i,mostRecentModality:r}=this._inputModalityDetector;if(r!=="mouse"||!i||i===e||e.nodeName!=="INPUT"&&e.nodeName!=="TEXTAREA"||e.disabled)return  false;let o=e.labels;if(o){for(let s=0;s<o.length;s++)if(o[s].contains(i))return  true}return  false}static \u0275fac=function(i){return new(i||t)};static \u0275prov=D({token:t,factory:t.\u0275fac})}return t})();var Zo=(()=>{class t{static \u0275fac=function(i){return new(i||t)};static \u0275cmp=Z$1({type:t,selectors:[["ng-component"]],exportAs:["cdkVisuallyHidden"],decls:0,vars:0,template:function(i,r){},styles:[`.cdk-visually-hidden {
  border: 0;
  clip: rect(0 0 0 0);
  height: 1px;
  margin: -1px;
  overflow: hidden;
  padding: 0;
  position: absolute;
  width: 1px;
  white-space: nowrap;
  outline: 0;
  -webkit-appearance: none;
  -moz-appearance: none;
  left: 0;
}
[dir=rtl] .cdk-visually-hidden {
  left: auto;
  right: 0;
}
`],encapsulation:2})}return t})(),Eu;function VO(){if(Eu===void 0&&(Eu=null,typeof window<"u")){let t=window;t.trustedTypes!==void 0&&(Eu=t.trustedTypes.createPolicy("angular#components",{createHTML:n=>n}));}return Eu}function Gr$1(t){return VO()?.createHTML(t)||t}function TE(t,n,e){let i=e.sanitize(et$1.HTML,n);t.innerHTML=Gr$1(i||"");}var kE=new Set,Wr$1,Qo=(()=>{class t{_platform=d(he);_nonce=d(Or$1,{optional:true});_matchMedia;constructor(){this._matchMedia=this._platform.isBrowser&&window.matchMedia?window.matchMedia.bind(window):BO;}matchMedia(e){return (this._platform.WEBKIT||this._platform.BLINK)&&jO(e,this._nonce),this._matchMedia(e)}static \u0275fac=function(i){return new(i||t)};static \u0275prov=D({token:t,factory:t.\u0275fac})}return t})();function jO(t,n){if(!kE.has(t))try{Wr$1||(Wr$1=document.createElement("style"),n&&Wr$1.setAttribute("nonce",n),Wr$1.setAttribute("type","text/css"),document.head.appendChild(Wr$1)),Wr$1.sheet&&(Wr$1.sheet.insertRule(`@media ${t} {body{ }}`,0),kE.add(t));}catch(e){console.error(e);}}function BO(t){return {matches:t==="all"||t==="",media:t,addListener:()=>{},removeListener:()=>{}}}var za=(()=>{class t{_mediaMatcher=d(Qo);_zone=d(w);_queries=new Map;_destroySubject=new b;ngOnDestroy(){this._destroySubject.next(),this._destroySubject.complete();}isMatched(e){return RE($o(e)).some(r=>this._registerQuery(r).mql.matches)}observe(e){let r=RE($o(e)).map(s=>this._registerQuery(s).observable),o=lo(r);return o=Oi$1(o.pipe(ze$1(1)),o.pipe(Is(1),Es$1(0))),o.pipe(oe(s=>{let a={matches:false,breakpoints:{}};return s.forEach(({matches:c,query:l})=>{a.matches=a.matches||c,a.breakpoints[l]=c;}),a}))}_registerQuery(e){if(this._queries.has(e))return this._queries.get(e);let i=this._mediaMatcher.matchMedia(e),o={observable:new J(s=>{let a=c=>this._zone.run(()=>s.next(c));return i.addListener(a),()=>{i.removeListener(a);}}).pipe(Xe(i),oe(({matches:s})=>({query:e,matches:s})),ge$1(this._destroySubject)),mql:i};return this._queries.set(e,o),o}static \u0275fac=function(i){return new(i||t)};static \u0275prov=D({token:t,factory:t.\u0275fac})}return t})();function RE(t){return t.map(n=>n.split(",")).reduce((n,e)=>n.concat(e)).map(n=>n.trim())}var HO=(()=>{class t{create(e){return typeof MutationObserver>"u"?null:new MutationObserver(e)}static \u0275fac=function(i){return new(i||t)};static \u0275prov=D({token:t,factory:t.\u0275fac})}return t})();var xu=(()=>{class t{static \u0275fac=function(i){return new(i||t)};static \u0275mod=M({type:t});static \u0275inj=I({providers:[HO]})}return t})();var Fg=(()=>{class t{_platform=d(he);isDisabled(e){return e.hasAttribute("disabled")}isVisible(e){return zO(e)&&getComputedStyle(e).visibility==="visible"}isTabbable(e){if(!this._platform.isBrowser)return  false;let i=UO(KO(e));if(i&&(AE(i)===-1||!this.isVisible(i)))return  false;let r=e.nodeName.toLowerCase(),o=AE(e);return e.hasAttribute("contenteditable")?o!==-1:r==="iframe"||r==="object"||this._platform.WEBKIT&&this._platform.IOS&&!ZO(e)?false:r==="audio"?e.hasAttribute("controls")?o!==-1:false:r==="video"?o===-1?false:o!==null?true:this._platform.FIREFOX||e.hasAttribute("controls"):e.tabIndex>=0}isFocusable(e,i){return QO(e)&&!this.isDisabled(e)&&(i?.ignoreVisibility||this.isVisible(e))}static \u0275fac=function(i){return new(i||t)};static \u0275prov=D({token:t,factory:t.\u0275fac})}return t})();function UO(t){try{return t.frameElement}catch(n){return null}}function zO(t){return !!(t.offsetWidth||t.offsetHeight||typeof t.getClientRects=="function"&&t.getClientRects().length)}function $O(t){let n=t.nodeName.toLowerCase();return n==="input"||n==="select"||n==="button"||n==="textarea"}function GO(t){return qO(t)&&t.type=="hidden"}function WO(t){return YO(t)&&t.hasAttribute("href")}function qO(t){return t.nodeName.toLowerCase()=="input"}function YO(t){return t.nodeName.toLowerCase()=="a"}function FE(t){if(!t.hasAttribute("tabindex")||t.tabIndex===void 0)return  false;let n=t.getAttribute("tabindex");return !!(n&&!isNaN(parseInt(n,10)))}function AE(t){if(!FE(t))return null;let n=parseInt(t.getAttribute("tabindex")||"",10);return isNaN(n)?-1:n}function ZO(t){let n=t.nodeName.toLowerCase(),e=n==="input"&&t.type;return e==="text"||e==="password"||n==="select"||n==="textarea"}function QO(t){return GO(t)?false:$O(t)||WO(t)||t.hasAttribute("contenteditable")||FE(t)}function KO(t){return t.ownerDocument&&t.ownerDocument.defaultView||window}var Og=class{_element;_checker;_ngZone;_document;_injector;_startAnchor=null;_endAnchor=null;_hasAttached=false;startAnchorListener=()=>this.focusLastTabbableElement();endAnchorListener=()=>this.focusFirstTabbableElement();get enabled(){return this._enabled}set enabled(n){this._enabled=n,this._startAnchor&&this._endAnchor&&(this._toggleAnchorTabIndex(n,this._startAnchor),this._toggleAnchorTabIndex(n,this._endAnchor));}_enabled=true;constructor(n,e,i,r,o=false,s){this._element=n,this._checker=e,this._ngZone=i,this._document=r,this._injector=s,o||this.attachAnchors();}destroy(){let n=this._startAnchor,e=this._endAnchor;n&&(n.removeEventListener("focus",this.startAnchorListener),n.remove()),e&&(e.removeEventListener("focus",this.endAnchorListener),e.remove()),this._startAnchor=this._endAnchor=null,this._hasAttached=false;}attachAnchors(){return this._hasAttached?true:(this._ngZone.runOutsideAngular(()=>{this._startAnchor||(this._startAnchor=this._createAnchor(),this._startAnchor.addEventListener("focus",this.startAnchorListener)),this._endAnchor||(this._endAnchor=this._createAnchor(),this._endAnchor.addEventListener("focus",this.endAnchorListener));}),this._element.parentNode&&(this._element.parentNode.insertBefore(this._startAnchor,this._element),this._element.parentNode.insertBefore(this._endAnchor,this._element.nextSibling),this._hasAttached=true),this._hasAttached)}focusInitialElementWhenReady(n){return new Promise(e=>{this._executeOnStable(()=>e(this.focusInitialElement(n)));})}focusFirstTabbableElementWhenReady(n){return new Promise(e=>{this._executeOnStable(()=>e(this.focusFirstTabbableElement(n)));})}focusLastTabbableElementWhenReady(n){return new Promise(e=>{this._executeOnStable(()=>e(this.focusLastTabbableElement(n)));})}_getRegionBoundary(n){let e=this._element.querySelectorAll(`[cdk-focus-region-${n}], [cdkFocusRegion${n}], [cdk-focus-${n}]`);return n=="start"?e.length?e[0]:this._getFirstTabbableElement(this._element):e.length?e[e.length-1]:this._getLastTabbableElement(this._element)}focusInitialElement(n){let e=this._element.querySelector("[cdk-focus-initial], [cdkFocusInitial]");if(e){if(!this._checker.isFocusable(e)){let i=this._getFirstTabbableElement(e);return i?.focus(n),!!i}return e.focus(n),true}return this.focusFirstTabbableElement(n)}focusFirstTabbableElement(n){let e=this._getRegionBoundary("start");return e&&e.focus(n),!!e}focusLastTabbableElement(n){let e=this._getRegionBoundary("end");return e&&e.focus(n),!!e}hasAttached(){return this._hasAttached}_getFirstTabbableElement(n){if(this._checker.isFocusable(n)&&this._checker.isTabbable(n))return n;let e=n.children;for(let i=0;i<e.length;i++){let r=e[i].nodeType===this._document.ELEMENT_NODE?this._getFirstTabbableElement(e[i]):null;if(r)return r}return null}_getLastTabbableElement(n){if(this._checker.isFocusable(n)&&this._checker.isTabbable(n))return n;let e=n.children;for(let i=e.length-1;i>=0;i--){let r=e[i].nodeType===this._document.ELEMENT_NODE?this._getLastTabbableElement(e[i]):null;if(r)return r}return null}_createAnchor(){let n=this._document.createElement("div");return this._toggleAnchorTabIndex(this._enabled,n),n.classList.add("cdk-visually-hidden"),n.classList.add("cdk-focus-trap-anchor"),n.setAttribute("aria-hidden","true"),n}_toggleAnchorTabIndex(n,e){n?e.setAttribute("tabindex","0"):e.removeAttribute("tabindex");}toggleAnchors(n){this._startAnchor&&this._endAnchor&&(this._toggleAnchorTabIndex(n,this._startAnchor),this._toggleAnchorTabIndex(n,this._endAnchor));}_executeOnStable(n){qe$1(n,{injector:this._injector});}},Pg=(()=>{class t{_checker=d(Fg);_ngZone=d(w);_document=d(S$1);_injector=d(R);constructor(){d(Qe).load(Zo);}create(e,i=false){return new Og(e,this._checker,this._ngZone,this._document,i,this._injector)}static \u0275fac=function(i){return new(i||t)};static \u0275prov=D({token:t,factory:t.\u0275fac})}return t})();var PE=new m$1("liveAnnouncerElement",{providedIn:"root",factory:()=>null}),LE=new m$1("LIVE_ANNOUNCER_DEFAULT_OPTIONS"),XO=0,Lg=(()=>{class t{_ngZone=d(w);_defaultOptions=d(LE,{optional:true});_liveElement;_document=d(S$1);_sanitizer=d(Sa);_previousTimeout;_currentPromise;_currentResolve;constructor(){let e=d(PE,{optional:true});this._liveElement=e||this._createLiveElement();}announce(e,...i){let r=this._defaultOptions,o,s;return i.length===1&&typeof i[0]=="number"?s=i[0]:[o,s]=i,this.clear(),clearTimeout(this._previousTimeout),o||(o=r&&r.politeness?r.politeness:"polite"),s==null&&r&&(s=r.duration),this._liveElement.setAttribute("aria-live",o),this._liveElement.id&&this._exposeAnnouncerToModals(this._liveElement.id),this._ngZone.runOutsideAngular(()=>(this._currentPromise||(this._currentPromise=new Promise(a=>this._currentResolve=a)),clearTimeout(this._previousTimeout),this._previousTimeout=setTimeout(()=>{!e||typeof e=="string"?this._liveElement.textContent=e:TE(this._liveElement,e,this._sanitizer),typeof s=="number"&&(this._previousTimeout=setTimeout(()=>this.clear(),s)),this._currentResolve?.(),this._currentPromise=this._currentResolve=void 0;},100),this._currentPromise))}clear(){this._liveElement&&(this._liveElement.textContent="");}ngOnDestroy(){clearTimeout(this._previousTimeout),this._liveElement?.remove(),this._liveElement=null,this._currentResolve?.(),this._currentPromise=this._currentResolve=void 0;}_createLiveElement(){let e="cdk-live-announcer-element",i=this._document.getElementsByClassName(e),r=this._document.createElement("div");for(let o=0;o<i.length;o++)i[o].remove();return r.classList.add(e),r.classList.add("cdk-visually-hidden"),r.setAttribute("aria-atomic","true"),r.setAttribute("aria-live","polite"),r.id=`cdk-live-announcer-${XO++}`,this._document.body.appendChild(r),r}_exposeAnnouncerToModals(e){let i=this._document.querySelectorAll('body > .cdk-overlay-container [aria-modal="true"]');for(let r=0;r<i.length;r++){let o=i[r],s=o.getAttribute("aria-owns");s?s.indexOf(e)===-1&&o.setAttribute("aria-owns",s+" "+e):o.setAttribute("aria-owns",e);}}static \u0275fac=function(i){return new(i||t)};static \u0275prov=D({token:t,factory:t.\u0275fac})}return t})();var rr$1=(function(t){return t[t.NONE=0]="NONE",t[t.BLACK_ON_WHITE=1]="BLACK_ON_WHITE",t[t.WHITE_ON_BLACK=2]="WHITE_ON_BLACK",t})(rr$1||{}),NE="cdk-high-contrast-black-on-white",OE="cdk-high-contrast-white-on-black",Ng="cdk-high-contrast-active",VE=(()=>{class t{_platform=d(he);_hasCheckedHighContrastMode=false;_document=d(S$1);_breakpointSubscription;constructor(){this._breakpointSubscription=d(za).observe("(forced-colors: active)").subscribe(()=>{this._hasCheckedHighContrastMode&&(this._hasCheckedHighContrastMode=false,this._applyBodyHighContrastModeCssClasses());});}getHighContrastMode(){if(!this._platform.isBrowser)return rr$1.NONE;let e=this._document.createElement("div");e.style.backgroundColor="rgb(1,2,3)",e.style.position="absolute",this._document.body.appendChild(e);let i=this._document.defaultView||window,r=i&&i.getComputedStyle?i.getComputedStyle(e):null,o=(r&&r.backgroundColor||"").replace(/ /g,"");switch(e.remove(),o){case "rgb(0,0,0)":case "rgb(45,50,54)":case "rgb(32,32,32)":return rr$1.WHITE_ON_BLACK;case "rgb(255,255,255)":case "rgb(255,250,239)":return rr$1.BLACK_ON_WHITE}return rr$1.NONE}ngOnDestroy(){this._breakpointSubscription.unsubscribe();}_applyBodyHighContrastModeCssClasses(){if(!this._hasCheckedHighContrastMode&&this._platform.isBrowser&&this._document.body){let e=this._document.body.classList;e.remove(Ng,NE,OE),this._hasCheckedHighContrastMode=true;let i=this.getHighContrastMode();i===rr$1.BLACK_ON_WHITE?e.add(Ng,NE):i===rr$1.WHITE_ON_BLACK&&e.add(Ng,OE);}}static \u0275fac=function(i){return new(i||t)};static \u0275prov=D({token:t,factory:t.\u0275fac})}return t})(),$a=(()=>{class t{constructor(){d(VE)._applyBodyHighContrastModeCssClasses();}static \u0275fac=function(i){return new(i||t)};static \u0275mod=M({type:t});static \u0275inj=I({imports:[xu]})}return t})();function JO(t,n){}var or$1=class or{viewContainerRef;injector;id;role="dialog";panelClass="";hasBackdrop=true;backdropClass="";disableClose=false;closePredicate;width="";height="";minWidth;minHeight;maxWidth;maxHeight;positionStrategy;data=null;direction;ariaDescribedBy=null;ariaLabelledBy=null;ariaLabel=null;ariaModal=false;autoFocus="first-tabbable";restoreFocus=true;scrollStrategy;closeOnNavigation=true;closeOnDestroy=true;closeOnOverlayDetachments=true;disableAnimations=false;providers;container;templateContext;bindings};var jg=(()=>{class t extends er{_elementRef=d(T);_focusTrapFactory=d(Pg);_config;_interactivityChecker=d(Fg);_ngZone=d(w);_focusMonitor=d(En);_renderer=d(_e);_changeDetectorRef=d(Ie$1);_injector=d(R);_platform=d(he);_document=d(S$1);_portalOutlet;_focusTrapped=new b;_focusTrap=null;_elementFocusedBeforeDialogWasOpened=null;_closeInteractionType=null;_ariaLabelledByQueue=[];_isDestroyed=false;constructor(){super(),this._config=d(or$1,{optional:true})||new or$1,this._config.ariaLabelledBy&&this._ariaLabelledByQueue.push(this._config.ariaLabelledBy);}_addAriaLabelledBy(e){this._ariaLabelledByQueue.push(e),this._changeDetectorRef.markForCheck();}_removeAriaLabelledBy(e){let i=this._ariaLabelledByQueue.indexOf(e);i>-1&&(this._ariaLabelledByQueue.splice(i,1),this._changeDetectorRef.markForCheck());}_contentAttached(){this._initializeFocusTrap(),this._captureInitialFocus();}_captureInitialFocus(){this._trapFocus();}ngOnDestroy(){this._focusTrapped.complete(),this._isDestroyed=true,this._restoreFocus();}attachComponentPortal(e){this._portalOutlet.hasAttached();let i=this._portalOutlet.attachComponentPortal(e);return this._contentAttached(),i}attachTemplatePortal(e){this._portalOutlet.hasAttached();let i=this._portalOutlet.attachTemplatePortal(e);return this._contentAttached(),i}attachDomPortal=e=>{this._portalOutlet.hasAttached();let i=this._portalOutlet.attachDomPortal(e);return this._contentAttached(),i};_recaptureFocus(){this._containsFocus()||this._trapFocus();}_forceFocus(e,i){this._interactivityChecker.isFocusable(e)||(e.tabIndex=-1,this._ngZone.runOutsideAngular(()=>{let r=()=>{o(),s(),e.removeAttribute("tabindex");},o=this._renderer.listen(e,"blur",r),s=this._renderer.listen(e,"mousedown",r);})),e.focus(i);}_focusByCssSelector(e,i){let r=this._elementRef.nativeElement.querySelector(e);r&&this._forceFocus(r,i);}_trapFocus(e){this._isDestroyed||qe$1(()=>{let i=this._elementRef.nativeElement;switch(this._config.autoFocus){case  false:case "dialog":this._containsFocus()||i.focus(e);break;case  true:case "first-tabbable":this._focusTrap?.focusInitialElement(e)||this._focusDialogContainer(e);break;case "first-heading":this._focusByCssSelector('h1, h2, h3, h4, h5, h6, [role="heading"]',e);break;default:this._focusByCssSelector(this._config.autoFocus,e);break}this._focusTrapped.next();},{injector:this._injector});}_restoreFocus(){let e=this._config.restoreFocus,i=null;if(typeof e=="string"?i=this._document.querySelector(e):typeof e=="boolean"?i=e?this._elementFocusedBeforeDialogWasOpened:null:e&&(i=e),this._config.restoreFocus&&i&&typeof i.focus=="function"){let r=Oa(),o=this._elementRef.nativeElement;(!r||r===this._document.body||r===o||o.contains(r))&&(this._focusMonitor?(this._focusMonitor.focusVia(i,this._closeInteractionType),this._closeInteractionType=null):i.focus());}this._focusTrap&&this._focusTrap.destroy();}_focusDialogContainer(e){this._elementRef.nativeElement.focus?.(e);}_containsFocus(){let e=this._elementRef.nativeElement,i=Oa();return e===i||e.contains(i)}_initializeFocusTrap(){this._platform.isBrowser&&(this._focusTrap=this._focusTrapFactory.create(this._elementRef.nativeElement),this._document&&(this._elementFocusedBeforeDialogWasOpened=Oa()));}static \u0275fac=function(i){return new(i||t)};static \u0275cmp=Z$1({type:t,selectors:[["cdk-dialog-container"]],viewQuery:function(i,r){if(i&1&&Ze(Zn,7),i&2){let o;W$1(o=q())&&(r._portalOutlet=o.first);}},hostAttrs:["tabindex","-1",1,"cdk-dialog-container"],hostVars:6,hostBindings:function(i,r){i&2&&K("id",r._config.id||null)("role",r._config.role)("aria-modal",r._config.ariaModal)("aria-labelledby",r._config.ariaLabel?null:r._ariaLabelledByQueue[0])("aria-label",r._config.ariaLabel)("aria-describedby",r._config.ariaDescribedBy||null);},features:[re$1],decls:1,vars:0,consts:[["cdkPortalOutlet",""]],template:function(i,r){i&1&&dt$1(0,JO,0,0,"ng-template",0);},dependencies:[Zn],styles:[`.cdk-dialog-container {
  display: block;
  width: 100%;
  height: 100%;
  min-height: inherit;
  max-height: inherit;
}
`],encapsulation:2,changeDetection:1})}return t})(),Ga=class{overlayRef;config;componentInstance=null;componentRef=null;containerInstance;disableClose;closed=new b;backdropClick;keydownEvents;outsidePointerEvents;id;_detachSubscription;constructor(n,e){this.overlayRef=n,this.config=e,this.disableClose=e.disableClose,this.backdropClick=n.backdropClick(),this.keydownEvents=n.keydownEvents(),this.outsidePointerEvents=n.outsidePointerEvents(),this.id=e.id,this.keydownEvents.subscribe(i=>{i.keyCode===27&&!this.disableClose&&!Qn(i)&&(i.preventDefault(),this.close(void 0,{focusOrigin:"keyboard"}));}),this.backdropClick.subscribe(()=>{!this.disableClose&&this._canClose()?this.close(void 0,{focusOrigin:"mouse"}):this.containerInstance._recaptureFocus?.();}),this._detachSubscription=n.detachments().subscribe(()=>{e.closeOnOverlayDetachments!==false&&this.close();});}close(n,e){if(this._canClose(n)){let i=this.closed;this.containerInstance._closeInteractionType=e?.focusOrigin||"program",this._detachSubscription.unsubscribe(),this.overlayRef.dispose(),i.next(n),i.complete(),this.componentInstance=this.containerInstance=null;}}updatePosition(){return this.overlayRef.updatePosition(),this}updateSize(n="",e=""){return this.overlayRef.updateSize({width:n,height:e}),this}addPanelClass(n){return this.overlayRef.addPanelClass(n),this}removePanelClass(n){return this.overlayRef.removePanelClass(n),this}_canClose(n){let e=this.config;return !!this.containerInstance&&(!e.closePredicate||e.closePredicate(n,e,this.componentInstance))}},eF=new m$1("DialogScrollStrategy",{providedIn:"root",factory:()=>{let t=d(R);return ()=>qo(t)}}),tF=new m$1("DialogData"),nF=new m$1("DefaultDialogConfig");function iF(t){let n=ie(t),e=new U$1;return {valueSignal:n,get value(){return n()},change:e,ngOnDestroy(){e.complete();}}}var Bg=(()=>{class t{_injector=d(R);_defaultOptions=d(nF,{optional:true});_parentDialog=d(t,{optional:true,skipSelf:true});_overlayContainer=d(Du);_idGenerator=d(Ae$1);_openDialogsAtThisLevel=[];_afterAllClosedAtThisLevel=new b;_afterOpenedAtThisLevel=new b;_ariaHiddenElements=new Map;_scrollStrategy=d(eF);get openDialogs(){return this._parentDialog?this._parentDialog.openDialogs:this._openDialogsAtThisLevel}get afterOpened(){return this._parentDialog?this._parentDialog.afterOpened:this._afterOpenedAtThisLevel}afterAllClosed=ni$1(()=>this.openDialogs.length?this._getAfterAllClosed():this._getAfterAllClosed().pipe(Xe(void 0)));open(e,i){let r=this._defaultOptions||new or$1;i=g(g({},r),i),i.id=i.id||this._idGenerator.getId("cdk-dialog-"),i.id&&this.getDialogById(i.id);let o=this._getOverlayConfig(i),s=ir$1(this._injector,o),a=new Ga(s,i),c=this._attachContainer(s,a,i);if(a.containerInstance=c,!this.openDialogs.length){let l=this._overlayContainer.getContainerElement();c._focusTrapped?c._focusTrapped.pipe(ze$1(1)).subscribe(()=>{this._hideNonDialogContentFromAssistiveTechnology(l);}):this._hideNonDialogContentFromAssistiveTechnology(l);}return this._attachDialogContent(e,a,c,i),this.openDialogs.push(a),a.closed.subscribe(()=>this._removeOpenDialog(a,true)),this.afterOpened.next(a),a}closeAll(){Vg(this.openDialogs,e=>e.close());}getDialogById(e){return this.openDialogs.find(i=>i.id===e)}ngOnDestroy(){Vg(this._openDialogsAtThisLevel,e=>{e.config.closeOnDestroy===false&&this._removeOpenDialog(e,false);}),Vg(this._openDialogsAtThisLevel,e=>e.close()),this._afterAllClosedAtThisLevel.complete(),this._afterOpenedAtThisLevel.complete(),this._openDialogsAtThisLevel=[];}_getOverlayConfig(e){let i=new tr$1({positionStrategy:e.positionStrategy||nr$1().centerHorizontally().centerVertically(),scrollStrategy:e.scrollStrategy||this._scrollStrategy(),panelClass:e.panelClass,hasBackdrop:e.hasBackdrop,direction:e.direction,minWidth:e.minWidth,minHeight:e.minHeight,maxWidth:e.maxWidth,maxHeight:e.maxHeight,width:e.width,height:e.height,disposeOnNavigation:e.closeOnNavigation,disableAnimations:e.disableAnimations});return e.backdropClass&&(i.backdropClass=e.backdropClass),i}_attachContainer(e,i,r){let o=r.injector||r.viewContainerRef?.injector,s=[{provide:or$1,useValue:r},{provide:Ga,useValue:i},{provide:Wo,useValue:e}],a;r.container?typeof r.container=="function"?a=r.container:(a=r.container.type,s.push(...r.container.providers(r))):a=jg;let c=new wn(a,r.viewContainerRef,R.create({parent:o||this._injector,providers:s}));return e.attach(c).instance}_attachDialogContent(e,i,r,o){if(e instanceof St$1){let s=this._createInjector(o,i,r,void 0),a={$implicit:o.data,dialogRef:i};o.templateContext&&(a=g(g({},a),typeof o.templateContext=="function"?o.templateContext():o.templateContext)),r.attachTemplatePortal(new Yn(e,null,a,s));}else {let s=this._createInjector(o,i,r,this._injector),a=r.attachComponentPortal(new wn(e,o.viewContainerRef,s,null,o.bindings));i.componentRef=a,i.componentInstance=a.instance;}}_createInjector(e,i,r,o){let s=e.injector||e.viewContainerRef?.injector,a=[{provide:tF,useValue:e.data},{provide:Ga,useValue:i}];return e.providers&&(typeof e.providers=="function"?a.push(...e.providers(i,e,r)):a.push(...e.providers)),e.direction&&(!s||!s.get(Pt,null,{optional:true}))&&a.push({provide:Pt,useValue:iF(e.direction)}),R.create({parent:s||o,providers:a})}_removeOpenDialog(e,i){let r=this.openDialogs.indexOf(e);r>-1&&(this.openDialogs.splice(r,1),this.openDialogs.length||(this._ariaHiddenElements.forEach((o,s)=>{o?s.setAttribute("aria-hidden",o):s.removeAttribute("aria-hidden");}),this._ariaHiddenElements.clear(),i&&this._getAfterAllClosed().next()));}_hideNonDialogContentFromAssistiveTechnology(e){if(e.parentElement){let i=e.parentElement.children;for(let r=i.length-1;r>-1;r--){let o=i[r];o!==e&&o.nodeName!=="SCRIPT"&&o.nodeName!=="STYLE"&&!o.hasAttribute("aria-live")&&!o.hasAttribute("popover")&&(this._ariaHiddenElements.set(o,o.getAttribute("aria-hidden")),o.setAttribute("aria-hidden","true"));}}}_getAfterAllClosed(){let e=this._parentDialog;return e?e._getAfterAllClosed():this._afterAllClosedAtThisLevel}static \u0275fac=function(i){return new(i||t)};static \u0275prov=D({token:t,factory:t.\u0275fac})}return t})();function Vg(t,n){let e=t.length;for(;e--;)n(t[e]);}var jE=(()=>{class t{static \u0275fac=function(i){return new(i||t)};static \u0275mod=M({type:t});static \u0275inj=I({providers:[Bg],imports:[yi$1,Cn,$a,Cn]})}return t})();function bi$1(t){return t!=null&&`${t}`!="false"}var BE={HandsetPortrait:"(max-width: 599.98px) and (orientation: portrait)"};var rF=new m$1("MATERIAL_ANIMATIONS"),HE=null;function Hg(){return d(rF,{optional:true})?.animationsDisabled||d(Us,{optional:true})==="NoopAnimations"?"di-disabled":(HE??=d(Qo).matchMedia("(prefers-reduced-motion)").matches,HE?"reduced-motion":"enabled")}function je(){return Hg()!=="enabled"}var oF=200,Su=class{_letterKeyStream=new b;_items=[];_selectedItemIndex=-1;_pressedLetters=[];_skipPredicateFn;_selectedItem=new b;selectedItem=this._selectedItem;constructor(n,e){let i=typeof e?.debounceInterval=="number"?e.debounceInterval:oF;e?.skipPredicate&&(this._skipPredicateFn=e.skipPredicate),this.setItems(n),this._setupKeyHandler(i);}destroy(){this._pressedLetters=[],this._letterKeyStream.complete(),this._selectedItem.complete();}setCurrentSelectedItemIndex(n){this._selectedItemIndex=n;}setItems(n){this._items=n;}handleKey(n){let e=n.keyCode;n.key&&n.key.length===1?this._letterKeyStream.next(n.key.toLocaleUpperCase()):(e>=65&&e<=90||e>=48&&e<=57)&&this._letterKeyStream.next(String.fromCharCode(e));}isTyping(){return this._pressedLetters.length>0}reset(){this._pressedLetters=[];}_setupKeyHandler(n){this._letterKeyStream.pipe(lt$1(e=>this._pressedLetters.push(e)),Es$1(n),ue(()=>this._pressedLetters.length>0),oe(()=>this._pressedLetters.join("").toLocaleUpperCase())).subscribe(e=>{for(let i=1;i<this._items.length+1;i++){let r=(this._selectedItemIndex+i)%this._items.length,o=this._items[r];if(!this._skipPredicateFn?.(o)&&o.getLabel?.().toLocaleUpperCase().trim().indexOf(e)===0){this._selectedItem.next(o);break}}this._pressedLetters=[];});}};var Mu=class{_items;_activeItemIndex=ie(-1);_activeItem=ie(null);_wrap=false;_typeaheadSubscription=de.EMPTY;_itemChangesSubscription;_vertical=true;_horizontal=null;_allowedModifierKeys=[];_homeAndEnd=false;_pageUpAndDown={enabled:false,delta:10};_effectRef;_typeahead;_skipPredicateFn=n=>n.disabled;constructor(n,e){this._items=n,n instanceof pn?this._itemChangesSubscription=n.changes.subscribe(i=>this._itemsChanged(i.toArray())):Ln(n)&&(this._effectRef=un$1(()=>this._itemsChanged(n()),{injector:e}));}tabOut=new b;change=new b;skipPredicate(n){return this._skipPredicateFn=n,this}withWrap(n=true){return this._wrap=n,this}withVerticalOrientation(n=true){return this._vertical=n,this}withHorizontalOrientation(n){return this._horizontal=n,this}withAllowedModifierKeys(n){return this._allowedModifierKeys=n,this}withTypeAhead(n=200){this._typeaheadSubscription.unsubscribe();let e=this._getItemsArray();return this._typeahead=new Su(e,{debounceInterval:typeof n=="number"?n:void 0,skipPredicate:i=>this._skipPredicateFn(i)}),this._typeaheadSubscription=this._typeahead.selectedItem.subscribe(i=>{this.setActiveItem(i);}),this}cancelTypeahead(){return this._typeahead?.reset(),this}withHomeAndEnd(n=true){return this._homeAndEnd=n,this}withPageUpDown(n=true,e=10){return this._pageUpAndDown={enabled:n,delta:e},this}setActiveItem(n){let e=this._activeItem();this.updateActiveItem(n),this._activeItem()!==e&&this.change.next(this._activeItemIndex());}onKeydown(n){let e=n.keyCode,r=["altKey","ctrlKey","metaKey","shiftKey"].every(o=>!n[o]||this._allowedModifierKeys.indexOf(o)>-1);switch(e){case 9:this.tabOut.next();return;case 40:if(this._vertical&&r){this.setNextItemActive();break}else return;case 38:if(this._vertical&&r){this.setPreviousItemActive();break}else return;case 39:if(this._horizontal&&r){this._horizontal==="rtl"?this.setPreviousItemActive():this.setNextItemActive();break}else return;case 37:if(this._horizontal&&r){this._horizontal==="rtl"?this.setNextItemActive():this.setPreviousItemActive();break}else return;case 36:if(this._homeAndEnd&&r){this.setFirstItemActive();break}else return;case 35:if(this._homeAndEnd&&r){this.setLastItemActive();break}else return;case 33:if(this._pageUpAndDown.enabled&&r){let o=this._activeItemIndex()-this._pageUpAndDown.delta;this._setActiveItemByIndex(o>0?o:0,1);break}else return;case 34:if(this._pageUpAndDown.enabled&&r){let o=this._activeItemIndex()+this._pageUpAndDown.delta,s=this._getItemsArray().length;this._setActiveItemByIndex(o<s?o:s-1,-1);break}else return;default:(r||Qn(n,"shiftKey"))&&this._typeahead?.handleKey(n);return}this._typeahead?.reset(),n.preventDefault();}get activeItemIndex(){return this._activeItemIndex()}get activeItem(){return this._activeItem()}isTyping(){return !!this._typeahead&&this._typeahead.isTyping()}setFirstItemActive(){this._setActiveItemByIndex(0,1);}setLastItemActive(){this._setActiveItemByIndex(this._getItemsArray().length-1,-1);}setNextItemActive(){this._activeItemIndex()<0?this.setFirstItemActive():this._setActiveItemByDelta(1);}setPreviousItemActive(){this._activeItemIndex()<0&&this._wrap?this.setLastItemActive():this._setActiveItemByDelta(-1);}updateActiveItem(n){let e=this._getItemsArray(),i=typeof n=="number"?n:e.indexOf(n),r=e[i];this._activeItem.set(r??null),this._activeItemIndex.set(i),this._typeahead?.setCurrentSelectedItemIndex(i);}destroy(){this._typeaheadSubscription.unsubscribe(),this._itemChangesSubscription?.unsubscribe(),this._effectRef?.destroy(),this._typeahead?.destroy(),this.tabOut.complete(),this.change.complete();}_setActiveItemByDelta(n){this._wrap?this._setActiveInWrapMode(n):this._setActiveInDefaultMode(n);}_setActiveInWrapMode(n){let e=this._getItemsArray();for(let i=1;i<=e.length;i++){let r=(this._activeItemIndex()+n*i+e.length)%e.length,o=e[r];if(!this._skipPredicateFn(o)){this.setActiveItem(r);return}}}_setActiveInDefaultMode(n){this._setActiveItemByIndex(this._activeItemIndex()+n,n);}_setActiveItemByIndex(n,e){let i=this._getItemsArray();if(i[n]){for(;this._skipPredicateFn(i[n]);)if(n+=e,!i[n])return;this.setActiveItem(n);}}_getItemsArray(){return Ln(this._items)?this._items():this._items instanceof pn?this._items.toArray():this._items}_itemsChanged(n){this._typeahead?.setItems(n);let e=this._activeItem();if(e){let i=n.indexOf(e);i>-1&&i!==this._activeItemIndex()&&(this._activeItemIndex.set(i),this._typeahead?.setCurrentSelectedItemIndex(i));}}};var qr$1=class qr extends Mu{_origin="program";setFocusOrigin(n){return this._origin=n,this}setActiveItem(n){super.setActiveItem(n),this.activeItem&&this.activeItem.focus(this._origin);}};var zE=" ";function aF(t,n,e){let i=ku(t,n);e=e.trim(),!i.some(r=>r.trim()===e)&&(i.push(e),t.setAttribute(n,i.join(zE)));}function cF(t,n,e){let i=ku(t,n);e=e.trim();let r=i.filter(o=>o!==e);r.length?t.setAttribute(n,r.join(zE)):t.removeAttribute(n);}function ku(t,n){return t.getAttribute(n)?.match(/\S+/g)??[]}var $E="cdk-describedby-message",Tu="cdk-describedby-host",zg=0,GE=(()=>{class t{_platform=d(he);_document=d(S$1);_messageRegistry=new Map;_messagesContainer=null;_id=`${zg++}`;constructor(){d(Qe).load(Zo),this._id=d(li$1)+"-"+zg++;}describe(e,i,r){if(!this._canBeDescribed(e,i))return;let o=Ug(i,r);typeof i!="string"?(UE(i,this._id),this._messageRegistry.set(o,{messageElement:i,referenceCount:0})):this._messageRegistry.has(o)||this._createMessageElement(i,r),this._isElementDescribedByMessage(e,o)||this._addMessageReference(e,o);}removeDescription(e,i,r){if(!i||!this._isElementNode(e))return;let o=Ug(i,r);if(this._isElementDescribedByMessage(e,o)&&this._removeMessageReference(e,o),typeof i=="string"){let s=this._messageRegistry.get(o);s&&s.referenceCount===0&&this._deleteMessageElement(o);}this._messagesContainer?.childNodes.length===0&&(this._messagesContainer.remove(),this._messagesContainer=null);}ngOnDestroy(){let e=this._document.querySelectorAll(`[${Tu}="${this._id}"]`);for(let i=0;i<e.length;i++)this._removeCdkDescribedByReferenceIds(e[i]),e[i].removeAttribute(Tu);this._messagesContainer?.remove(),this._messagesContainer=null,this._messageRegistry.clear();}_createMessageElement(e,i){let r=this._document.createElement("div");UE(r,this._id),r.textContent=e,i&&r.setAttribute("role",i),this._createMessagesContainer(),this._messagesContainer.appendChild(r),this._messageRegistry.set(Ug(e,i),{messageElement:r,referenceCount:0});}_deleteMessageElement(e){this._messageRegistry.get(e)?.messageElement?.remove(),this._messageRegistry.delete(e);}_createMessagesContainer(){if(this._messagesContainer)return;let e="cdk-describedby-message-container",i=this._document.querySelectorAll(`.${e}[platform="server"]`);for(let o=0;o<i.length;o++)i[o].remove();let r=this._document.createElement("div");r.style.visibility="hidden",r.classList.add(e),r.classList.add("cdk-visually-hidden"),this._platform.isBrowser||r.setAttribute("platform","server"),this._document.body.appendChild(r),this._messagesContainer=r;}_removeCdkDescribedByReferenceIds(e){let i=ku(e,"aria-describedby").filter(r=>r.indexOf($E)!=0);e.setAttribute("aria-describedby",i.join(" "));}_addMessageReference(e,i){let r=this._messageRegistry.get(i);aF(e,"aria-describedby",r.messageElement.id),e.setAttribute(Tu,this._id),r.referenceCount++;}_removeMessageReference(e,i){let r=this._messageRegistry.get(i);r.referenceCount--,cF(e,"aria-describedby",r.messageElement.id),e.removeAttribute(Tu);}_isElementDescribedByMessage(e,i){let r=ku(e,"aria-describedby"),o=this._messageRegistry.get(i),s=o&&o.messageElement.id;return !!s&&r.indexOf(s)!=-1}_canBeDescribed(e,i){if(!this._isElementNode(e))return  false;if(i&&typeof i=="object")return  true;let r=i==null?"":`${i}`.trim(),o=e.getAttribute("aria-label");return r?!o||o.trim()!==r:false}_isElementNode(e){return e.nodeType===this._document.ELEMENT_NODE}static \u0275fac=function(i){return new(i||t)};static \u0275prov=D({token:t,factory:t.\u0275fac})}return t})();function Ug(t,n){return typeof t=="string"?`${n||""}/${t}`:t}function UE(t,n){t.id||(t.id=`${$E}-${n}-${zg++}`);}function lF(t,n){}var Au=class{viewContainerRef;injector;id;role="dialog";panelClass="";hasBackdrop=true;backdropClass="";disableClose=false;closePredicate;width="";height="";minWidth;minHeight;maxWidth;maxHeight;position;data=null;direction;ariaDescribedBy=null;ariaLabelledBy=null;ariaLabel=null;ariaModal=false;autoFocus="first-tabbable";restoreFocus=true;delayFocusTrap=true;scrollStrategy;closeOnNavigation=true;enterAnimationDuration;exitAnimationDuration;bindings},$g="mdc-dialog--open",WE="mdc-dialog--opening",qE="mdc-dialog--closing",dF=150,uF=75,fF=(()=>{class t extends jg{_animationStateChanged=new U$1;_animationsEnabled=!je();_actionSectionCount=0;_hostElement=this._elementRef.nativeElement;_enterAnimationDuration=this._animationsEnabled?ZE(this._config.enterAnimationDuration)??dF:0;_exitAnimationDuration=this._animationsEnabled?ZE(this._config.exitAnimationDuration)??uF:0;_animationTimer=null;_contentAttached(){super._contentAttached(),this._startOpenAnimation();}_startOpenAnimation(){this._animationStateChanged.emit({state:"opening",totalTime:this._enterAnimationDuration}),this._animationsEnabled?(this._hostElement.style.setProperty(YE,`${this._enterAnimationDuration}ms`),this._requestAnimationFrame(()=>this._hostElement.classList.add(WE,$g)),this._waitForAnimationToComplete(this._enterAnimationDuration,this._finishDialogOpen)):(this._hostElement.classList.add($g),Promise.resolve().then(()=>this._finishDialogOpen()));}_startExitAnimation(){this._animationStateChanged.emit({state:"closing",totalTime:this._exitAnimationDuration}),this._hostElement.classList.remove($g),this._animationsEnabled?(this._hostElement.style.setProperty(YE,`${this._exitAnimationDuration}ms`),this._requestAnimationFrame(()=>this._hostElement.classList.add(qE)),this._waitForAnimationToComplete(this._exitAnimationDuration,this._finishDialogClose)):Promise.resolve().then(()=>this._finishDialogClose());}_updateActionSectionCount(e){this._actionSectionCount+=e,this._changeDetectorRef.markForCheck();}_finishDialogOpen=()=>{this._clearAnimationClasses(),this._openAnimationDone(this._enterAnimationDuration);};_finishDialogClose=()=>{this._clearAnimationClasses(),this._animationStateChanged.emit({state:"closed",totalTime:this._exitAnimationDuration});};_clearAnimationClasses(){this._hostElement.classList.remove(WE,qE);}_waitForAnimationToComplete(e,i){this._animationTimer!==null&&clearTimeout(this._animationTimer),this._animationTimer=setTimeout(i,e);}_requestAnimationFrame(e){this._ngZone.runOutsideAngular(()=>{typeof requestAnimationFrame=="function"?requestAnimationFrame(e):e();});}_captureInitialFocus(){this._config.delayFocusTrap||this._trapFocus();}_openAnimationDone(e){this._config.delayFocusTrap&&this._trapFocus(),this._animationStateChanged.next({state:"opened",totalTime:e});}ngOnDestroy(){super.ngOnDestroy(),this._animationTimer!==null&&clearTimeout(this._animationTimer);}attachComponentPortal(e){let i=super.attachComponentPortal(e);return i.location.nativeElement.classList.add("mat-mdc-dialog-component-host"),i}static \u0275fac=(()=>{let e;return function(r){return (e||(e=Re$1(t)))(r||t)}})();static \u0275cmp=Z$1({type:t,selectors:[["mat-dialog-container"]],hostAttrs:["tabindex","-1",1,"mat-mdc-dialog-container","mdc-dialog"],hostVars:10,hostBindings:function(i,r){i&2&&(yt$1("id",r._config.id),K("aria-modal",r._config.ariaModal)("role",r._config.role)("aria-labelledby",r._config.ariaLabel?null:r._ariaLabelledByQueue[0])("aria-label",r._config.ariaLabel)("aria-describedby",r._config.ariaDescribedBy||null),H("_mat-animation-noopable",!r._animationsEnabled)("mat-mdc-dialog-container-with-actions",r._actionSectionCount>0));},features:[re$1],decls:3,vars:0,consts:[[1,"mat-mdc-dialog-inner-container","mdc-dialog__container"],[1,"mat-mdc-dialog-surface","mdc-dialog__surface"],["cdkPortalOutlet",""]],template:function(i,r){i&1&&(L(0,"div",0)(1,"div",1),dt$1(2,lF,0,0,"ng-template",2),G()());},dependencies:[Zn],styles:[`.mat-mdc-dialog-container {
  width: 100%;
  height: 100%;
  display: block;
  box-sizing: border-box;
  max-height: inherit;
  min-height: inherit;
  min-width: inherit;
  max-width: inherit;
  outline: 0;
}

.cdk-overlay-pane.mat-mdc-dialog-panel {
  max-width: var(--mat-dialog-container-max-width, 560px);
  min-width: var(--mat-dialog-container-min-width, 280px);
}
@media (max-width: 599px) {
  .cdk-overlay-pane.mat-mdc-dialog-panel {
    max-width: var(--mat-dialog-container-small-max-width, calc(100vw - 32px));
  }
}

.mat-mdc-dialog-inner-container {
  display: flex;
  flex-direction: row;
  align-items: center;
  justify-content: space-around;
  box-sizing: border-box;
  height: 100%;
  opacity: 0;
  transition: opacity linear var(--mat-dialog-transition-duration, 0ms);
  max-height: inherit;
  min-height: inherit;
  min-width: inherit;
  max-width: inherit;
}
.mdc-dialog--closing .mat-mdc-dialog-inner-container {
  transition: opacity 75ms linear;
  transform: none;
}
.mdc-dialog--open .mat-mdc-dialog-inner-container {
  opacity: 1;
}
._mat-animation-noopable .mat-mdc-dialog-inner-container {
  transition: none;
}

.mat-mdc-dialog-surface {
  display: flex;
  flex-direction: column;
  flex-grow: 0;
  flex-shrink: 0;
  box-sizing: border-box;
  width: 100%;
  height: 100%;
  position: relative;
  overflow-y: auto;
  outline: 0;
  transform: scale(0.8);
  transition: transform var(--mat-dialog-transition-duration, 0ms) cubic-bezier(0, 0, 0.2, 1);
  max-height: inherit;
  min-height: inherit;
  min-width: inherit;
  max-width: inherit;
  box-shadow: var(--mat-dialog-container-elevation-shadow, none);
  border-radius: var(--mat-dialog-container-shape, var(--mat-sys-corner-extra-large, 4px));
  background-color: var(--mat-dialog-container-color, var(--mat-sys-surface, white));
}
[dir=rtl] .mat-mdc-dialog-surface {
  text-align: right;
}
.mdc-dialog--open .mat-mdc-dialog-surface, .mdc-dialog--closing .mat-mdc-dialog-surface {
  transform: none;
}
._mat-animation-noopable .mat-mdc-dialog-surface {
  transition: none;
}
.mat-mdc-dialog-surface::before {
  position: absolute;
  box-sizing: border-box;
  width: 100%;
  height: 100%;
  top: 0;
  left: 0;
  border: 2px solid transparent;
  border-radius: inherit;
  content: "";
  pointer-events: none;
}

.mat-mdc-dialog-title {
  display: block;
  position: relative;
  flex-shrink: 0;
  box-sizing: border-box;
  margin: 0 0 1px;
  padding: var(--mat-dialog-headline-padding, 6px 24px 13px);
}
.mat-mdc-dialog-title::before {
  display: inline-block;
  width: 0;
  height: 40px;
  content: "";
  vertical-align: 0;
}
[dir=rtl] .mat-mdc-dialog-title {
  text-align: right;
}
.mat-mdc-dialog-container .mat-mdc-dialog-title {
  color: var(--mat-dialog-subhead-color, var(--mat-sys-on-surface, rgba(0, 0, 0, 0.87)));
  font-family: var(--mat-dialog-subhead-font, var(--mat-sys-headline-small-font, inherit));
  line-height: var(--mat-dialog-subhead-line-height, var(--mat-sys-headline-small-line-height, 1.5rem));
  font-size: var(--mat-dialog-subhead-size, var(--mat-sys-headline-small-size, 1rem));
  font-weight: var(--mat-dialog-subhead-weight, var(--mat-sys-headline-small-weight, 400));
  letter-spacing: var(--mat-dialog-subhead-tracking, var(--mat-sys-headline-small-tracking, 0.03125em));
}

.mat-mdc-dialog-content {
  display: block;
  flex-grow: 1;
  box-sizing: border-box;
  margin: 0;
  overflow: auto;
  max-height: 65vh;
}
.mat-mdc-dialog-content > :first-child {
  margin-top: 0;
}
.mat-mdc-dialog-content > :last-child {
  margin-bottom: 0;
}
.mat-mdc-dialog-container .mat-mdc-dialog-content {
  color: var(--mat-dialog-supporting-text-color, var(--mat-sys-on-surface-variant, rgba(0, 0, 0, 0.6)));
  font-family: var(--mat-dialog-supporting-text-font, var(--mat-sys-body-medium-font, inherit));
  line-height: var(--mat-dialog-supporting-text-line-height, var(--mat-sys-body-medium-line-height, 1.5rem));
  font-size: var(--mat-dialog-supporting-text-size, var(--mat-sys-body-medium-size, 1rem));
  font-weight: var(--mat-dialog-supporting-text-weight, var(--mat-sys-body-medium-weight, 400));
  letter-spacing: var(--mat-dialog-supporting-text-tracking, var(--mat-sys-body-medium-tracking, 0.03125em));
}
.mat-mdc-dialog-container .mat-mdc-dialog-content {
  padding: var(--mat-dialog-content-padding, 20px 24px);
}
.mat-mdc-dialog-container-with-actions .mat-mdc-dialog-content {
  padding: var(--mat-dialog-with-actions-content-padding, 20px 24px 0);
}
.mat-mdc-dialog-container .mat-mdc-dialog-title + .mat-mdc-dialog-content {
  padding-top: 0;
}

.mat-mdc-dialog-actions {
  display: flex;
  position: relative;
  flex-shrink: 0;
  flex-wrap: wrap;
  align-items: center;
  box-sizing: border-box;
  min-height: 52px;
  margin: 0;
  border-top: 1px solid transparent;
  padding: var(--mat-dialog-actions-padding, 16px 24px);
  justify-content: var(--mat-dialog-actions-alignment, flex-end);
}
@media (forced-colors: active) {
  .mat-mdc-dialog-actions {
    border-top-color: CanvasText;
  }
}
.mat-mdc-dialog-actions.mat-mdc-dialog-actions-align-start, .mat-mdc-dialog-actions[align=start] {
  justify-content: start;
}
.mat-mdc-dialog-actions.mat-mdc-dialog-actions-align-center, .mat-mdc-dialog-actions[align=center] {
  justify-content: center;
}
.mat-mdc-dialog-actions.mat-mdc-dialog-actions-align-end, .mat-mdc-dialog-actions[align=end] {
  justify-content: flex-end;
}
.mat-mdc-dialog-actions .mat-button-base + .mat-button-base,
.mat-mdc-dialog-actions .mat-mdc-button-base + .mat-mdc-button-base {
  margin-left: 8px;
}
[dir=rtl] .mat-mdc-dialog-actions .mat-button-base + .mat-button-base,
[dir=rtl] .mat-mdc-dialog-actions .mat-mdc-button-base + .mat-mdc-button-base {
  margin-left: 0;
  margin-right: 8px;
}

.mat-mdc-dialog-component-host {
  display: contents;
}
`],encapsulation:2,changeDetection:1})}return t})(),YE="--mat-dialog-transition-duration";function ZE(t){return t==null?null:typeof t=="number"?t:t.endsWith("ms")?_i$1(t.substring(0,t.length-2)):t.endsWith("s")?_i$1(t.substring(0,t.length-1))*1e3:t==="0"?0:null}var Ru=(function(t){return t[t.OPEN=0]="OPEN",t[t.CLOSING=1]="CLOSING",t[t.CLOSED=2]="CLOSED",t})(Ru||{}),Nu=class{_ref;_config;_containerInstance;componentInstance;componentRef=null;disableClose;id;_afterOpened=new Ni$1(1);_beforeClosed=new Ni$1(1);_result;_closeFallbackTimeout;_state=Ru.OPEN;_closeInteractionType;constructor(n,e,i){this._ref=n,this._config=e,this._containerInstance=i,this.disableClose=e.disableClose,this.id=n.id,n.addPanelClass("mat-mdc-dialog-panel"),i._animationStateChanged.pipe(ue(r=>r.state==="opened"),ze$1(1)).subscribe(()=>{this._afterOpened.next(),this._afterOpened.complete();}),i._animationStateChanged.pipe(ue(r=>r.state==="closed"),ze$1(1)).subscribe(()=>{clearTimeout(this._closeFallbackTimeout),this._finishDialogClose();}),n.overlayRef.detachments().subscribe(()=>{this._beforeClosed.next(this._result),this._beforeClosed.complete(),this._finishDialogClose();}),Rn(this.backdropClick(),this.keydownEvents().pipe(ue(r=>r.keyCode===27&&!this.disableClose&&!Qn(r)))).subscribe(r=>{this.disableClose||(r.preventDefault(),hF(this,r.type==="keydown"?"keyboard":"mouse"));});}close(n){let e=this._config.closePredicate;e&&!e(n,this._config,this.componentInstance)||(this._result=n,this._containerInstance._animationStateChanged.pipe(ue(i=>i.state==="closing"),ze$1(1)).subscribe(i=>{this._beforeClosed.next(n),this._beforeClosed.complete(),this._ref.overlayRef.detachBackdrop(),this._closeFallbackTimeout=setTimeout(()=>this._finishDialogClose(),i.totalTime+100);}),this._state=Ru.CLOSING,this._containerInstance._startExitAnimation());}afterOpened(){return this._afterOpened}afterClosed(){return this._ref.closed}beforeClosed(){return this._beforeClosed}backdropClick(){return this._ref.backdropClick}keydownEvents(){return this._ref.keydownEvents}updatePosition(n){let e=this._ref.config.positionStrategy;return n&&(n.left||n.right)?n.left?e.left(n.left):e.right(n.right):e.centerHorizontally(),n&&(n.top||n.bottom)?n.top?e.top(n.top):e.bottom(n.bottom):e.centerVertically(),this._ref.updatePosition(),this}updateSize(n="",e=""){return this._ref.updateSize(n,e),this}addPanelClass(n){return this._ref.addPanelClass(n),this}removePanelClass(n){return this._ref.removePanelClass(n),this}getState(){return this._state}_finishDialogClose(){this._state=Ru.CLOSED,this._ref.close(this._result,{focusOrigin:this._closeInteractionType}),this.componentInstance=null;}};function hF(t,n,e){return t._closeInteractionType=n,t.close(e)}var pF=new m$1("MatMdcDialogData"),mF=new m$1("mat-mdc-dialog-default-options"),gF=new m$1("mat-mdc-dialog-scroll-strategy",{providedIn:"root",factory:()=>{let t=d(R);return ()=>qo(t)}}),QE=(()=>{class t{_defaultOptions=d(mF,{optional:true});_scrollStrategy=d(gF);_parentDialog=d(t,{optional:true,skipSelf:true});_idGenerator=d(Ae$1);_injector=d(R);_dialog=d(Bg);_animationsDisabled=je();_openDialogsAtThisLevel=[];_afterAllClosedAtThisLevel=new b;_afterOpenedAtThisLevel=new b;dialogConfigClass=Au;_dialogRefConstructor;_dialogContainerType;_dialogDataToken;get openDialogs(){return this._parentDialog?this._parentDialog.openDialogs:this._openDialogsAtThisLevel}get afterOpened(){return this._parentDialog?this._parentDialog.afterOpened:this._afterOpenedAtThisLevel}_getAfterAllClosed(){let e=this._parentDialog;return e?e._getAfterAllClosed():this._afterAllClosedAtThisLevel}afterAllClosed=ni$1(()=>this.openDialogs.length?this._getAfterAllClosed():this._getAfterAllClosed().pipe(Xe(void 0)));constructor(){this._dialogRefConstructor=Nu,this._dialogContainerType=fF,this._dialogDataToken=pF;}open(e,i){let r;i=g(g({},this._defaultOptions||new Au),i),i.id=i.id||this._idGenerator.getId("mat-mdc-dialog-"),i.scrollStrategy=i.scrollStrategy||this._scrollStrategy();let o=this._dialog.open(e,B(g({},i),{positionStrategy:nr$1(this._injector).centerHorizontally().centerVertically(),disableClose:true,closePredicate:void 0,closeOnDestroy:false,closeOnOverlayDetachments:false,disableAnimations:this._animationsDisabled||i.enterAnimationDuration?.toLocaleString()==="0"||i.exitAnimationDuration?.toString()==="0",container:{type:this._dialogContainerType,providers:()=>[{provide:this.dialogConfigClass,useValue:i},{provide:or$1,useValue:i}]},templateContext:()=>({dialogRef:r}),providers:(s,a,c)=>(r=new this._dialogRefConstructor(s,i,c),r.updatePosition(i?.position),[{provide:this._dialogContainerType,useValue:c},{provide:this._dialogDataToken,useValue:a.data},{provide:this._dialogRefConstructor,useValue:r}])}));return r.componentRef=o.componentRef,r.componentInstance=o.componentInstance,this.openDialogs.push(r),this.afterOpened.next(r),r.afterClosed().subscribe(()=>{let s=this.openDialogs.indexOf(r);s>-1&&(this.openDialogs.splice(s,1),this.openDialogs.length||this._getAfterAllClosed().next());}),r}closeAll(){this._closeDialogs(this.openDialogs);}getDialogById(e){return this.openDialogs.find(i=>i.id===e)}ngOnDestroy(){this._closeDialogs(this._openDialogsAtThisLevel),this._afterAllClosedAtThisLevel.complete(),this._afterOpenedAtThisLevel.complete();}_closeDialogs(e){let i=e.length;for(;i--;)e[i].close();}static \u0275fac=function(i){return new(i||t)};static \u0275prov=D({token:t,factory:t.\u0275fac})}return t})();var KE=(()=>{class t{_dialogRef=d(Nu,{optional:true});_elementRef=d(T);_dialog=d(QE);ngOnInit(){this._dialogRef||(this._dialogRef=vF(this._elementRef,this._dialog.openDialogs)),this._dialogRef&&Promise.resolve().then(()=>{this._onAdd();});}ngOnDestroy(){this._dialogRef?._containerInstance&&Promise.resolve().then(()=>{this._onRemove();});}static \u0275fac=function(i){return new(i||t)};static \u0275dir=C({type:t})}return t})(),AK=(()=>{class t extends KE{id=d(Ae$1).getId("mat-mdc-dialog-title-");_onAdd(){this._dialogRef._containerInstance?._addAriaLabelledBy?.(this.id);}_onRemove(){this._dialogRef?._containerInstance?._removeAriaLabelledBy?.(this.id);}static \u0275fac=(()=>{let e;return function(r){return (e||(e=Re$1(t)))(r||t)}})();static \u0275dir=C({type:t,selectors:[["","mat-dialog-title",""],["","matDialogTitle",""]],hostAttrs:[1,"mat-mdc-dialog-title","mdc-dialog__title"],hostVars:1,hostBindings:function(i,r){i&2&&yt$1("id",r.id);},inputs:{id:"id"},exportAs:["matDialogTitle"],features:[re$1]})}return t})(),NK=(()=>{class t{static \u0275fac=function(i){return new(i||t)};static \u0275dir=C({type:t,selectors:[["","mat-dialog-content",""],["mat-dialog-content"],["","matDialogContent",""]],hostAttrs:[1,"mat-mdc-dialog-content","mdc-dialog__content"],features:[wm([Ig])]})}return t})(),OK=(()=>{class t extends KE{align;_onAdd(){this._dialogRef._containerInstance?._updateActionSectionCount?.(1);}_onRemove(){this._dialogRef._containerInstance?._updateActionSectionCount?.(-1);}static \u0275fac=(()=>{let e;return function(r){return (e||(e=Re$1(t)))(r||t)}})();static \u0275dir=C({type:t,selectors:[["","mat-dialog-actions",""],["mat-dialog-actions"],["","matDialogActions",""]],hostAttrs:[1,"mat-mdc-dialog-actions","mdc-dialog__actions"],hostVars:6,hostBindings:function(i,r){i&2&&H("mat-mdc-dialog-actions-align-start",r.align==="start")("mat-mdc-dialog-actions-align-center",r.align==="center")("mat-mdc-dialog-actions-align-end",r.align==="end");},inputs:{align:"align"},features:[re$1]})}return t})();function vF(t,n){let e=t.nativeElement.parentElement;for(;e&&!e.classList.contains("mat-mdc-dialog-container");)e=e.parentElement;return e?n.find(i=>i.id===e.id):null}var XE=(()=>{class t{static \u0275fac=function(i){return new(i||t)};static \u0275mod=M({type:t});static \u0275inj=I({providers:[QE],imports:[jE,yi$1,Cn,ye$1]})}return t})();function JE(t){return Error(`Unable to find icon with the name "${t}"`)}function _F(){return Error("Could not find HttpClient for use with Angular Material icons. Please add provideHttpClient() to your providers.")}function e0(t){return Error(`The URL provided to MatIconRegistry was not trusted as a resource URL via Angular's DomSanitizer. Attempted URL was "${t}".`)}function t0(t){return Error(`The literal provided to MatIconRegistry was not trusted as safe HTML by Angular's DomSanitizer. Attempted literal was "${t}".`)}var Di$1=class Di{url;svgText;options;svgElement=null;constructor(n,e,i){this.url=n,this.svgText=e,this.options=i;}},i0=(()=>{class t{_httpClient;_sanitizer;_errorHandler;_document;_svgIconConfigs=new Map;_iconSetConfigs=new Map;_cachedIconsByUrl=new Map;_inProgressUrlFetches=new Map;_fontCssClassesByAlias=new Map;_resolvers=[];_defaultFontSetClass=["material-icons","mat-ligature-font"];constructor(e,i,r,o){this._httpClient=e,this._sanitizer=i,this._errorHandler=o,this._document=r;}addSvgIcon(e,i,r){return this.addSvgIconInNamespace("",e,i,r)}addSvgIconLiteral(e,i,r){return this.addSvgIconLiteralInNamespace("",e,i,r)}addSvgIconInNamespace(e,i,r,o){return this._addSvgIconConfig(e,i,new Di$1(r,null,o))}addSvgIconResolver(e){return this._resolvers.push(e),this}addSvgIconLiteralInNamespace(e,i,r,o){let s=this._sanitizer.sanitize(et$1.HTML,r);if(!s)throw t0(r);let a=Gr$1(s);return this._addSvgIconConfig(e,i,new Di$1("",a,o))}addSvgIconSet(e,i){return this.addSvgIconSetInNamespace("",e,i)}addSvgIconSetLiteral(e,i){return this.addSvgIconSetLiteralInNamespace("",e,i)}addSvgIconSetInNamespace(e,i,r){return this._addSvgIconSetConfig(e,new Di$1(i,null,r))}addSvgIconSetLiteralInNamespace(e,i,r){let o=this._sanitizer.sanitize(et$1.HTML,i);if(!o)throw t0(i);let s=Gr$1(o);return this._addSvgIconSetConfig(e,new Di$1("",s,r))}registerFontClassAlias(e,i=e){return this._fontCssClassesByAlias.set(e,i),this}classNameForFontAlias(e){return this._fontCssClassesByAlias.get(e)||e}setDefaultFontSetClass(...e){return this._defaultFontSetClass=e,this}getDefaultFontSetClass(){return this._defaultFontSetClass}getSvgIconFromUrl(e){let i=this._sanitizer.sanitize(et$1.RESOURCE_URL,e);if(!i)throw e0(e);let r=this._cachedIconsByUrl.get(i);return r?k(Ou(r)):this._loadSvgIconFromConfig(new Di$1(e,null)).pipe(lt$1(o=>this._cachedIconsByUrl.set(i,o)),oe(o=>Ou(o)))}getNamedSvgIcon(e,i=""){let r=n0(i,e),o=this._svgIconConfigs.get(r);if(o)return this._getSvgFromConfig(o);if(o=this._getIconConfigFromResolvers(i,e),o)return this._svgIconConfigs.set(r,o),this._getSvgFromConfig(o);let s=this._iconSetConfigs.get(i);return s?this._getSvgFromIconSetConfigs(e,s):Ds(JE(r))}ngOnDestroy(){this._resolvers=[],this._svgIconConfigs.clear(),this._iconSetConfigs.clear(),this._cachedIconsByUrl.clear();}_getSvgFromConfig(e){return e.svgText?k(Ou(this._svgElementFromConfig(e))):this._loadSvgIconFromConfig(e).pipe(oe(i=>Ou(i)))}_getSvgFromIconSetConfigs(e,i){let r=this._extractIconWithNameFromAnySet(e,i);if(r)return k(r);let o=i.filter(s=>!s.svgText).map(s=>this._loadSvgIconSetFromConfig(s).pipe(Fi$1(a=>{let l=`Loading icon set URL: ${this._sanitizer.sanitize(et$1.RESOURCE_URL,s.url)} failed: ${a.message}`;return this._errorHandler.handleError(new Error(l)),k(null)})));return Cs$1(o).pipe(oe(()=>{let s=this._extractIconWithNameFromAnySet(e,i);if(!s)throw JE(e);return s}))}_extractIconWithNameFromAnySet(e,i){for(let r=i.length-1;r>=0;r--){let o=i[r];if(o.svgText&&o.svgText.toString().indexOf(e)>-1){let s=this._svgElementFromConfig(o),a=this._extractSvgIconFromSet(s,e,o.options);if(a)return a}}return null}_loadSvgIconFromConfig(e){return this._fetchIcon(e).pipe(lt$1(i=>e.svgText=i),oe(()=>this._svgElementFromConfig(e)))}_loadSvgIconSetFromConfig(e){return e.svgText?k(null):this._fetchIcon(e).pipe(lt$1(i=>e.svgText=i))}_extractSvgIconFromSet(e,i,r){let o=e.querySelector(`[id="${i}"]`);if(!o)return null;let s=o.cloneNode(true);if(s.removeAttribute("id"),s.nodeName.toLowerCase()==="svg")return this._setSvgAttributes(s,r);if(s.nodeName.toLowerCase()==="symbol")return this._setSvgAttributes(this._toSvgElement(s),r);let a=this._svgElementFromString(Gr$1("<svg></svg>"));return a.appendChild(s),this._setSvgAttributes(a,r)}_svgElementFromString(e){let i=this._document.createElement("DIV");i.innerHTML=e;let r=i.querySelector("svg");if(!r)throw Error("<svg> tag not found");return r}_toSvgElement(e){let i=this._svgElementFromString(Gr$1("<svg></svg>")),r=e.attributes;for(let o=0;o<r.length;o++){let{name:s,value:a}=r[o];s!=="id"&&i.setAttribute(s,a);}for(let o=0;o<e.childNodes.length;o++)e.childNodes[o].nodeType===this._document.ELEMENT_NODE&&i.appendChild(e.childNodes[o].cloneNode(true));return i}_setSvgAttributes(e,i){return e.setAttribute("fit",""),e.setAttribute("height","100%"),e.setAttribute("width","100%"),e.setAttribute("preserveAspectRatio","xMidYMid meet"),e.setAttribute("focusable","false"),i&&i.viewBox&&e.setAttribute("viewBox",i.viewBox),e}_fetchIcon(e){let{url:i,options:r}=e,o=r?.withCredentials??false;if(!this._httpClient)throw _F();if(i==null)throw Error(`Cannot fetch icon from URL "${i}".`);let s=this._sanitizer.sanitize(et$1.RESOURCE_URL,i);if(!s)throw e0(i);let a=this._inProgressUrlFetches.get(s);if(a)return a;let c=this._httpClient.get(s,{responseType:"text",withCredentials:o}).pipe(oe(l=>Gr$1(l)),Li$1(()=>this._inProgressUrlFetches.delete(s)),xs());return this._inProgressUrlFetches.set(s,c),c}_addSvgIconConfig(e,i,r){return this._svgIconConfigs.set(n0(e,i),r),this}_addSvgIconSetConfig(e,i){let r=this._iconSetConfigs.get(e);return r?r.push(i):this._iconSetConfigs.set(e,[i]),this}_svgElementFromConfig(e){if(!e.svgElement){let i=this._svgElementFromString(e.svgText);this._setSvgAttributes(i,e.options),e.svgElement=i;}return e.svgElement}_getIconConfigFromResolvers(e,i){for(let r=0;r<this._resolvers.length;r++){let o=this._resolvers[r](i,e);if(o)return yF(o)?new Di$1(o.url,null,o.options):new Di$1(o,null)}}static \u0275fac=function(i){return new(i||t)(E(Gd,8),E(Sa),E(S$1,8),E(xt$1))};static \u0275prov=N({token:t,factory:t.\u0275fac,providedIn:"root"})}return t})();function Ou(t){return t.cloneNode(true)}function n0(t,n){return t+":"+n}function yF(t){return !!(t.url&&t.options)}var bF=["*"],DF=new m$1("MAT_ICON_DEFAULT_OPTIONS"),wF=new m$1("mat-icon-location",{providedIn:"root",factory:()=>{let t=d(S$1),n=t?t.location:null;return {getPathname:()=>n?n.pathname+n.search:""}}}),r0=["clip-path","color-profile","src","cursor","fill","filter","marker","marker-start","marker-mid","marker-end","mask","stroke"],CF=r0.map(t=>`[${t}]`).join(", "),EF=/^url\(['"]?#(.*?)['"]?\)$/,eX=(()=>{class t{_elementRef=d(T);_iconRegistry=d(i0);_location=d(wF);_errorHandler=d(xt$1);_defaultColor;get color(){return this._color||this._defaultColor}set color(e){this._color=e;}_color;inline=false;get svgIcon(){return this._svgIcon}set svgIcon(e){e!==this._svgIcon&&(e?this._updateSvgIcon(e):this._svgIcon&&this._clearSvgElement(),this._svgIcon=e);}_svgIcon;get fontSet(){return this._fontSet}set fontSet(e){let i=this._cleanupFontValue(e);i!==this._fontSet&&(this._fontSet=i,this._updateFontIconClasses());}_fontSet;get fontIcon(){return this._fontIcon}set fontIcon(e){let i=this._cleanupFontValue(e);i!==this._fontIcon&&(this._fontIcon=i,this._updateFontIconClasses());}_fontIcon;_previousFontSetClass=[];_previousFontIconClass;_svgName=null;_svgNamespace=null;_previousPath;_elementsWithExternalReferences;_currentIconFetch=de.EMPTY;constructor(){let e=d(new zn("aria-hidden"),{optional:true}),i=d(DF,{optional:true});i&&(i.color&&(this.color=this._defaultColor=i.color),i.fontSet&&(this.fontSet=i.fontSet)),e||this._elementRef.nativeElement.setAttribute("aria-hidden","true");}_splitIconName(e){if(!e)return ["",""];let i=e.split(":");switch(i.length){case 1:return ["",i[0]];case 2:return i;default:throw Error(`Invalid icon name: "${e}"`)}}ngOnInit(){this._updateFontIconClasses();}ngAfterViewChecked(){let e=this._elementsWithExternalReferences;if(e&&e.size){let i=this._location.getPathname();i!==this._previousPath&&(this._previousPath=i,this._prependPathToReferences(i));}}ngOnDestroy(){this._currentIconFetch.unsubscribe(),this._elementsWithExternalReferences&&this._elementsWithExternalReferences.clear();}_usingFontIcon(){return !this.svgIcon}_setSvgElement(e){this._clearSvgElement();let i=this._location.getPathname();this._previousPath=i,this._cacheChildrenWithExternalReferences(e),this._prependPathToReferences(i),this._elementRef.nativeElement.appendChild(e);}_clearSvgElement(){let e=this._elementRef.nativeElement,i=e.childNodes.length;for(this._elementsWithExternalReferences&&this._elementsWithExternalReferences.clear();i--;){let r=e.childNodes[i];(r.nodeType!==1||r.nodeName.toLowerCase()==="svg")&&r.remove();}}_updateFontIconClasses(){if(!this._usingFontIcon())return;let e=this._elementRef.nativeElement,i=(this.fontSet?this._iconRegistry.classNameForFontAlias(this.fontSet).split(/ +/):this._iconRegistry.getDefaultFontSetClass()).filter(r=>r.length>0);this._previousFontSetClass.forEach(r=>e.classList.remove(r)),i.forEach(r=>e.classList.add(r)),this._previousFontSetClass=i,this.fontIcon!==this._previousFontIconClass&&!i.includes("mat-ligature-font")&&(this._previousFontIconClass&&e.classList.remove(this._previousFontIconClass),this.fontIcon&&e.classList.add(this.fontIcon),this._previousFontIconClass=this.fontIcon);}_cleanupFontValue(e){return typeof e=="string"?e.trim().split(" ")[0]:e}_prependPathToReferences(e){let i=this._elementsWithExternalReferences;i&&i.forEach((r,o)=>{r.forEach(s=>{o.setAttribute(s.name,`url('${e}#${s.value}')`);});});}_cacheChildrenWithExternalReferences(e){let i=e.querySelectorAll(CF),r=this._elementsWithExternalReferences=this._elementsWithExternalReferences||new Map;for(let o=0;o<i.length;o++)r0.forEach(s=>{let a=i[o],c=a.getAttribute(s),l=c?c.match(EF):null;if(l){let u=r.get(a);u||(u=[],r.set(a,u)),u.push({name:s,value:l[1]});}});}_updateSvgIcon(e){if(this._svgNamespace=null,this._svgName=null,this._currentIconFetch.unsubscribe(),e){let[i,r]=this._splitIconName(e);i&&(this._svgNamespace=i),r&&(this._svgName=r),this._currentIconFetch=this._iconRegistry.getNamedSvgIcon(r,i).pipe(ze$1(1)).subscribe(o=>this._setSvgElement(o),o=>{let s=`Error retrieving icon ${i}:${r}! ${o.message}`;this._errorHandler.handleError(new Error(s));});}}static \u0275fac=function(i){return new(i||t)};static \u0275cmp=Z$1({type:t,selectors:[["mat-icon"]],hostAttrs:["role","img",1,"mat-icon","notranslate"],hostVars:10,hostBindings:function(i,r){i&2&&(K("data-mat-icon-type",r._usingFontIcon()?"font":"svg")("data-mat-icon-name",r._svgName||r.fontIcon)("data-mat-icon-namespace",r._svgNamespace||r.fontSet)("fontIcon",r._usingFontIcon()?r.fontIcon:null),Ht$1(r.color?"mat-"+r.color:""),H("mat-icon-inline",r.inline)("mat-icon-no-color",r.color!=="primary"&&r.color!=="accent"&&r.color!=="warn"));},inputs:{color:"color",inline:[2,"inline","inline",z$1],svgIcon:"svgIcon",fontSet:"fontSet",fontIcon:"fontIcon"},exportAs:["matIcon"],ngContentSelectors:bF,decls:1,vars:0,template:function(i,r){i&1&&(Pe$1(),X$1(0));},styles:[`mat-icon, mat-icon.mat-primary, mat-icon.mat-accent, mat-icon.mat-warn {
  color: var(--mat-icon-color, inherit);
}

.mat-icon {
  -webkit-user-select: none;
  user-select: none;
  background-repeat: no-repeat;
  display: inline-block;
  fill: currentColor;
  height: 24px;
  width: 24px;
  overflow: hidden;
}
.mat-icon.mat-icon-inline {
  font-size: inherit;
  height: inherit;
  line-height: inherit;
  width: inherit;
}
.mat-icon.mat-ligature-font[fontIcon]::before {
  content: attr(fontIcon);
}

[dir=rtl] .mat-icon-rtl-mirror {
  transform: scale(-1, 1);
}

.mat-form-field:not(.mat-form-field-appearance-legacy) .mat-form-field-prefix .mat-icon,
.mat-form-field:not(.mat-form-field-appearance-legacy) .mat-form-field-suffix .mat-icon {
  display: block;
}
.mat-form-field:not(.mat-form-field-appearance-legacy) .mat-form-field-prefix .mat-icon-button .mat-icon,
.mat-form-field:not(.mat-form-field-appearance-legacy) .mat-form-field-suffix .mat-icon-button .mat-icon {
  margin: auto;
}
`],encapsulation:2})}return t})(),o0=(()=>{class t{static \u0275fac=function(i){return new(i||t)};static \u0275mod=M({type:t});static \u0275inj=I({imports:[ye$1]})}return t})();var xF=["determinateSpinner"];function IF(t,n){if(t&1&&(ln$1(),L(0,"svg",11),Fe$1(1,"circle",12),G()),t&2){let e=ht$1();K("viewBox",e._viewBox()),V(),vn("stroke-dasharray",e._strokeCircumference(),"px")("stroke-dashoffset",e._strokeCircumference()/2,"px")("stroke-width",e._circleStrokeWidth(),"%"),K("r",e._circleRadius());}}var SF=new m$1("mat-progress-spinner-default-options",{providedIn:"root",factory:()=>({diameter:s0})}),s0=100,MF=10,uX=(()=>{class t{_elementRef=d(T);_noopAnimations;get color(){return this._color||this._defaultColor}set color(e){this._color=e;}_color;_defaultColor="primary";_determinateCircle;constructor(){let e=d(SF),i=Hg(),r=this._elementRef.nativeElement;this._noopAnimations=i==="di-disabled"&&!!e&&!e._forceAnimations,this.mode=r.nodeName.toLowerCase()==="mat-spinner"?"indeterminate":"determinate",!this._noopAnimations&&i==="reduced-motion"&&r.classList.add("mat-progress-spinner-reduced-motion"),e&&(e.color&&(this.color=this._defaultColor=e.color),e.diameter&&(this.diameter=e.diameter),e.strokeWidth&&(this.strokeWidth=e.strokeWidth));}mode;get value(){return this.mode==="determinate"?this._value:0}set value(e){this._value=Math.max(0,Math.min(100,e||0));}_value=0;get diameter(){return this._diameter}set diameter(e){this._diameter=e||0;}_diameter=s0;get strokeWidth(){return this._strokeWidth??this.diameter/10}set strokeWidth(e){this._strokeWidth=e||0;}_strokeWidth;_circleRadius(){return (this.diameter-MF)/2}_viewBox(){let e=this._circleRadius()*2+this.strokeWidth;return `0 0 ${e} ${e}`}_strokeCircumference(){return 2*Math.PI*this._circleRadius()}_strokeDashOffset(){return this.mode==="determinate"?this._strokeCircumference()*(100-this._value)/100:null}_circleStrokeWidth(){return this.strokeWidth/this.diameter*100}static \u0275fac=function(i){return new(i||t)};static \u0275cmp=Z$1({type:t,selectors:[["mat-progress-spinner"],["mat-spinner"]],viewQuery:function(i,r){if(i&1&&Ze(xF,5),i&2){let o;W$1(o=q())&&(r._determinateCircle=o.first);}},hostAttrs:["role","progressbar","tabindex","-1",1,"mat-mdc-progress-spinner","mdc-circular-progress"],hostVars:18,hostBindings:function(i,r){i&2&&(K("aria-valuemin",0)("aria-valuemax",100)("aria-valuenow",r.mode==="determinate"?r.value:null)("mode",r.mode),Ht$1("mat-"+r.color),vn("width",r.diameter,"px")("height",r.diameter,"px")("--mat-progress-spinner-size",r.diameter+"px")("--mat-progress-spinner-active-indicator-width",r.diameter+"px"),H("_mat-animation-noopable",r._noopAnimations)("mdc-circular-progress--indeterminate",r.mode==="indeterminate"));},inputs:{color:"color",mode:"mode",value:[2,"value","value",Ot],diameter:[2,"diameter","diameter",Ot],strokeWidth:[2,"strokeWidth","strokeWidth",Ot]},exportAs:["matProgressSpinner"],decls:14,vars:11,consts:[["circle",""],["determinateSpinner",""],["aria-hidden","true",1,"mdc-circular-progress__determinate-container"],["xmlns","http://www.w3.org/2000/svg","focusable","false",1,"mdc-circular-progress__determinate-circle-graphic"],["cx","50%","cy","50%",1,"mdc-circular-progress__determinate-circle"],["aria-hidden","true",1,"mdc-circular-progress__indeterminate-container"],[1,"mdc-circular-progress__spinner-layer"],[1,"mdc-circular-progress__circle-clipper","mdc-circular-progress__circle-left"],[3,"ngTemplateOutlet"],[1,"mdc-circular-progress__gap-patch"],[1,"mdc-circular-progress__circle-clipper","mdc-circular-progress__circle-right"],["xmlns","http://www.w3.org/2000/svg","focusable","false",1,"mdc-circular-progress__indeterminate-circle-graphic"],["cx","50%","cy","50%"]],template:function(i,r){if(i&1&&(dt$1(0,IF,2,8,"ng-template",null,0,ma),L(2,"div",2,1),ln$1(),L(4,"svg",3),Fe$1(5,"circle",4),G()(),Do(),L(6,"div",5)(7,"div",6)(8,"div",7),Qi$1(9,8),G(),L(10,"div",9),Qi$1(11,8),G(),L(12,"div",10),Qi$1(13,8),G()()()),i&2){let o=Ki$1(1);V(4),K("viewBox",r._viewBox()),V(),vn("stroke-dasharray",r._strokeCircumference(),"px")("stroke-dashoffset",r._strokeDashOffset(),"px")("stroke-width",r._circleStrokeWidth(),"%"),K("r",r._circleRadius()),V(4),He("ngTemplateOutlet",o),V(2),He("ngTemplateOutlet",o),V(2),He("ngTemplateOutlet",o);}},dependencies:[ya],styles:[`.mat-mdc-progress-spinner {
  --mat-progress-spinner-animation-multiplier: 1;
  display: block;
  overflow: hidden;
  line-height: 0;
  position: relative;
  direction: ltr;
  transition: opacity 250ms cubic-bezier(0.4, 0, 0.6, 1);
}
.mat-mdc-progress-spinner circle {
  stroke-width: var(--mat-progress-spinner-active-indicator-width, 4px);
}
.mat-mdc-progress-spinner._mat-animation-noopable, .mat-mdc-progress-spinner._mat-animation-noopable .mdc-circular-progress__determinate-circle {
  transition: none !important;
}
.mat-mdc-progress-spinner._mat-animation-noopable .mdc-circular-progress__indeterminate-circle-graphic,
.mat-mdc-progress-spinner._mat-animation-noopable .mdc-circular-progress__spinner-layer,
.mat-mdc-progress-spinner._mat-animation-noopable .mdc-circular-progress__indeterminate-container {
  animation: none !important;
}
.mat-mdc-progress-spinner._mat-animation-noopable .mdc-circular-progress__indeterminate-container circle {
  stroke-dasharray: 0 !important;
}
@media (forced-colors: active) {
  .mat-mdc-progress-spinner .mdc-circular-progress__indeterminate-circle-graphic,
  .mat-mdc-progress-spinner .mdc-circular-progress__determinate-circle {
    stroke: currentColor;
    stroke: CanvasText;
  }
}

.mat-progress-spinner-reduced-motion {
  --mat-progress-spinner-animation-multiplier: 1.25;
}

.mdc-circular-progress__determinate-container,
.mdc-circular-progress__indeterminate-circle-graphic,
.mdc-circular-progress__indeterminate-container,
.mdc-circular-progress__spinner-layer {
  position: absolute;
  width: 100%;
  height: 100%;
}

.mdc-circular-progress__determinate-container {
  transform: rotate(-90deg);
}
.mdc-circular-progress--indeterminate .mdc-circular-progress__determinate-container {
  opacity: 0;
}

.mdc-circular-progress__indeterminate-container {
  font-size: 0;
  letter-spacing: 0;
  white-space: nowrap;
  opacity: 0;
}
.mdc-circular-progress--indeterminate .mdc-circular-progress__indeterminate-container {
  opacity: 1;
  animation: mdc-circular-progress-container-rotate calc(1568.2352941176ms * var(--mat-progress-spinner-animation-multiplier)) linear infinite;
}

.mdc-circular-progress__determinate-circle-graphic,
.mdc-circular-progress__indeterminate-circle-graphic {
  fill: transparent;
}

.mat-mdc-progress-spinner .mdc-circular-progress__determinate-circle,
.mat-mdc-progress-spinner .mdc-circular-progress__indeterminate-circle-graphic {
  stroke: var(--mat-progress-spinner-active-indicator-color, var(--mat-sys-primary));
}
@media (forced-colors: active) {
  .mat-mdc-progress-spinner .mdc-circular-progress__determinate-circle,
  .mat-mdc-progress-spinner .mdc-circular-progress__indeterminate-circle-graphic {
    stroke: CanvasText;
  }
}

.mdc-circular-progress__determinate-circle {
  transition: stroke-dashoffset 500ms cubic-bezier(0, 0, 0.2, 1);
}

.mdc-circular-progress__gap-patch {
  position: absolute;
  top: 0;
  left: 47.5%;
  box-sizing: border-box;
  width: 5%;
  height: 100%;
  overflow: hidden;
}

.mdc-circular-progress__gap-patch .mdc-circular-progress__indeterminate-circle-graphic {
  left: -900%;
  width: 2000%;
  transform: rotate(180deg);
}
.mdc-circular-progress__circle-clipper .mdc-circular-progress__indeterminate-circle-graphic {
  width: 200%;
}
.mdc-circular-progress__circle-right .mdc-circular-progress__indeterminate-circle-graphic {
  left: -100%;
}
.mdc-circular-progress--indeterminate .mdc-circular-progress__circle-left .mdc-circular-progress__indeterminate-circle-graphic {
  animation: mdc-circular-progress-left-spin calc(1333ms * var(--mat-progress-spinner-animation-multiplier)) cubic-bezier(0.4, 0, 0.2, 1) infinite both;
}
.mdc-circular-progress--indeterminate .mdc-circular-progress__circle-right .mdc-circular-progress__indeterminate-circle-graphic {
  animation: mdc-circular-progress-right-spin calc(1333ms * var(--mat-progress-spinner-animation-multiplier)) cubic-bezier(0.4, 0, 0.2, 1) infinite both;
}

.mdc-circular-progress__circle-clipper {
  display: inline-flex;
  position: relative;
  width: 50%;
  height: 100%;
  overflow: hidden;
}

.mdc-circular-progress--indeterminate .mdc-circular-progress__spinner-layer {
  animation: mdc-circular-progress-spinner-layer-rotate calc(5332ms * var(--mat-progress-spinner-animation-multiplier)) cubic-bezier(0.4, 0, 0.2, 1) infinite both;
}

@keyframes mdc-circular-progress-container-rotate {
  to {
    transform: rotate(360deg);
  }
}
@keyframes mdc-circular-progress-spinner-layer-rotate {
  12.5% {
    transform: rotate(135deg);
  }
  25% {
    transform: rotate(270deg);
  }
  37.5% {
    transform: rotate(405deg);
  }
  50% {
    transform: rotate(540deg);
  }
  62.5% {
    transform: rotate(675deg);
  }
  75% {
    transform: rotate(810deg);
  }
  87.5% {
    transform: rotate(945deg);
  }
  100% {
    transform: rotate(1080deg);
  }
}
@keyframes mdc-circular-progress-left-spin {
  from {
    transform: rotate(265deg);
  }
  50% {
    transform: rotate(130deg);
  }
  to {
    transform: rotate(265deg);
  }
}
@keyframes mdc-circular-progress-right-spin {
  from {
    transform: rotate(-265deg);
  }
  50% {
    transform: rotate(-130deg);
  }
  to {
    transform: rotate(-265deg);
  }
}
`],encapsulation:2})}return t})();var a0=(()=>{class t{static \u0275fac=function(i){return new(i||t)};static \u0275mod=M({type:t});static \u0275inj=I({imports:[ye$1]})}return t})();var Ko,c0=["color","button","checkbox","date","datetime-local","email","file","hidden","image","month","number","password","radio","range","reset","search","submit","tel","text","time","url","week"];function Gg(){if(Ko)return Ko;if(typeof document!="object"||!document)return Ko=new Set(c0),Ko;let t=document.createElement("input");return Ko=new Set(c0.filter(n=>(t.setAttribute("type",n),t.type===n))),Ko}var en$1=(function(t){return t[t.FADING_IN=0]="FADING_IN",t[t.VISIBLE=1]="VISIBLE",t[t.FADING_OUT=2]="FADING_OUT",t[t.HIDDEN=3]="HIDDEN",t})(en$1||{}),Wg=class{_renderer;element;config;_animationForciblyDisabledThroughCss;state=en$1.HIDDEN;constructor(n,e,i,r=false){this._renderer=n,this.element=e,this.config=i,this._animationForciblyDisabledThroughCss=r;}fadeOut(){this._renderer.fadeOutRipple(this);}},l0=Yo({passive:true,capture:true}),qg=class{_events=new Map;addHandler(n,e,i,r){let o=this._events.get(e);if(o){let s=o.get(i);s?s.add(r):o.set(i,new Set([r]));}else this._events.set(e,new Map([[i,new Set([r])]])),n.runOutsideAngular(()=>{document.addEventListener(e,this._delegateEventHandler,l0);});}removeHandler(n,e,i){let r=this._events.get(n);if(!r)return;let o=r.get(e);o&&(o.delete(i),o.size===0&&r.delete(e),r.size===0&&(this._events.delete(n),document.removeEventListener(n,this._delegateEventHandler,l0)));}_delegateEventHandler=n=>{let e=Ft$1(n);e&&this._events.get(n.type)?.forEach((i,r)=>{(r===e||r.contains(e))&&i.forEach(o=>o.handleEvent(n));});}},Wa={enterDuration:225,exitDuration:150},TF=800,d0=Yo({passive:true,capture:true}),u0=["mousedown","touchstart"],f0=["mouseup","mouseleave","touchend","touchcancel"],kF=(()=>{class t{static \u0275fac=function(i){return new(i||t)};static \u0275cmp=Z$1({type:t,selectors:[["ng-component"]],hostAttrs:["mat-ripple-style-loader",""],decls:0,vars:0,template:function(i,r){},styles:[`.mat-ripple {
  overflow: hidden;
  position: relative;
}
.mat-ripple:not(:empty) {
  transform: translateZ(0);
}

.mat-ripple.mat-ripple-unbounded {
  overflow: visible;
}

.mat-ripple-element {
  position: absolute;
  border-radius: 50%;
  pointer-events: none;
  transition: opacity, transform 0ms cubic-bezier(0, 0, 0.2, 1);
  transform: scale3d(0, 0, 0);
  background-color: var(--mat-ripple-color, color-mix(in srgb, var(--mat-sys-on-surface) 10%, transparent));
}
@media (forced-colors: active) {
  .mat-ripple-element {
    display: none;
  }
}
.cdk-drag-preview .mat-ripple-element, .cdk-drag-placeholder .mat-ripple-element {
  display: none;
}
`],encapsulation:2})}return t})(),qa=class t{_target;_ngZone;_platform;_containerElement;_triggerElement=null;_isPointerDown=false;_activeRipples=new Map;_mostRecentTransientRipple=null;_lastTouchStartEvent;_pointerUpEventsRegistered=false;_containerRect=null;static _eventManager=new qg;constructor(n,e,i,r,o){this._target=n,this._ngZone=e,this._platform=r,r.isBrowser&&(this._containerElement=zt$1(i)),o&&o.get(Qe).load(kF);}fadeInRipple(n,e,i={}){let r=this._containerRect=this._containerRect||this._containerElement.getBoundingClientRect(),o=g(g({},Wa),i.animation);i.centered&&(n=r.left+r.width/2,e=r.top+r.height/2);let s=i.radius||RF(n,e,r),a=n-r.left,c=e-r.top,l=o.enterDuration,u=document.createElement("div");u.classList.add("mat-ripple-element"),u.style.left=`${a-s}px`,u.style.top=`${c-s}px`,u.style.height=`${s*2}px`,u.style.width=`${s*2}px`,i.color!=null&&(u.style.backgroundColor=i.color),u.style.transitionDuration=`${l}ms`,this._containerElement.appendChild(u);let f=window.getComputedStyle(u),h=f.transitionProperty,p=f.transitionDuration,v=h==="none"||p==="0s"||p==="0s, 0s"||r.width===0&&r.height===0,_=new Wg(this,u,i,v);u.style.transform="scale3d(1, 1, 1)",_.state=en$1.FADING_IN,i.persistent||(this._mostRecentTransientRipple=_);let x=null;return !v&&(l||o.exitDuration)&&this._ngZone.runOutsideAngular(()=>{let Y=()=>{x&&(x.fallbackTimer=null),clearTimeout(te),this._finishRippleTransition(_);},$=()=>this._destroyRipple(_),te=setTimeout($,l+100);u.addEventListener("transitionend",Y),u.addEventListener("transitioncancel",$),x={onTransitionEnd:Y,onTransitionCancel:$,fallbackTimer:te};}),this._activeRipples.set(_,x),(v||!l)&&this._finishRippleTransition(_),_}fadeOutRipple(n){if(n.state===en$1.FADING_OUT||n.state===en$1.HIDDEN)return;let e=n.element,i=g(g({},Wa),n.config.animation);e.style.transitionDuration=`${i.exitDuration}ms`,e.style.opacity="0",n.state=en$1.FADING_OUT,(n._animationForciblyDisabledThroughCss||!i.exitDuration)&&this._finishRippleTransition(n);}fadeOutAll(){this._getActiveRipples().forEach(n=>n.fadeOut());}fadeOutAllNonPersistent(){this._getActiveRipples().forEach(n=>{n.config.persistent||n.fadeOut();});}setupTriggerEvents(n){let e=zt$1(n);!this._platform.isBrowser||!e||e===this._triggerElement||(this._removeTriggerEvents(),this._triggerElement=e,u0.forEach(i=>{t._eventManager.addHandler(this._ngZone,i,e,this);}));}handleEvent(n){n.type==="mousedown"?this._onMousedown(n):n.type==="touchstart"?this._onTouchStart(n):this._onPointerUp(),this._pointerUpEventsRegistered||(this._ngZone.runOutsideAngular(()=>{f0.forEach(e=>{this._triggerElement.addEventListener(e,this,d0);});}),this._pointerUpEventsRegistered=true);}_finishRippleTransition(n){n.state===en$1.FADING_IN?this._startFadeOutTransition(n):n.state===en$1.FADING_OUT&&this._destroyRipple(n);}_startFadeOutTransition(n){let e=n===this._mostRecentTransientRipple,{persistent:i}=n.config;n.state=en$1.VISIBLE,!i&&(!e||!this._isPointerDown)&&n.fadeOut();}_destroyRipple(n){let e=this._activeRipples.get(n)??null;this._activeRipples.delete(n),this._activeRipples.size||(this._containerRect=null),n===this._mostRecentTransientRipple&&(this._mostRecentTransientRipple=null),n.state=en$1.HIDDEN,e!==null&&(n.element.removeEventListener("transitionend",e.onTransitionEnd),n.element.removeEventListener("transitioncancel",e.onTransitionCancel),e.fallbackTimer!==null&&clearTimeout(e.fallbackTimer)),n.element.remove();}_onMousedown(n){let e=ja(n),i=this._lastTouchStartEvent&&Date.now()<this._lastTouchStartEvent+TF;!this._target.rippleDisabled&&!e&&!i&&(this._isPointerDown=true,this.fadeInRipple(n.clientX,n.clientY,this._target.rippleConfig));}_onTouchStart(n){if(!this._target.rippleDisabled&&!Ba(n)){this._lastTouchStartEvent=Date.now(),this._isPointerDown=true;let e=n.changedTouches;if(e)for(let i=0;i<e.length;i++)this.fadeInRipple(e[i].clientX,e[i].clientY,this._target.rippleConfig);}}_onPointerUp(){this._isPointerDown&&(this._isPointerDown=false,this._getActiveRipples().forEach(n=>{let e=n.state===en$1.VISIBLE||n.config.terminateOnPointerUp&&n.state===en$1.FADING_IN;!n.config.persistent&&e&&n.fadeOut();}));}_getActiveRipples(){return Array.from(this._activeRipples.keys())}_removeTriggerEvents(){let n=this._triggerElement;n&&(u0.forEach(e=>t._eventManager.removeHandler(e,n,this)),this._pointerUpEventsRegistered&&(f0.forEach(e=>n.removeEventListener(e,this,d0)),this._pointerUpEventsRegistered=false));}};function RF(t,n,e){let i=Math.max(Math.abs(t-e.left),Math.abs(t-e.right)),r=Math.max(Math.abs(n-e.top),Math.abs(n-e.bottom));return Math.sqrt(i*i+r*r)}var Ya=new m$1("mat-ripple-global-options"),h0=(()=>{class t{_elementRef=d(T);_animationsDisabled=je();color;unbounded=false;centered=false;radius=0;animation;get disabled(){return this._disabled}set disabled(e){e&&this.fadeOutAllNonPersistent(),this._disabled=e,this._setupTriggerEventsIfEnabled();}_disabled=false;get trigger(){return this._trigger||this._elementRef.nativeElement}set trigger(e){this._trigger=e,this._setupTriggerEventsIfEnabled();}_trigger;_rippleRenderer;_globalOptions;_isInitialized=false;constructor(){let e=d(w),i=d(he),r=d(Ya,{optional:true}),o=d(R);this._globalOptions=r||{},this._rippleRenderer=new qa(this,e,this._elementRef,i,o);}ngOnInit(){this._isInitialized=true,this._setupTriggerEventsIfEnabled();}ngOnDestroy(){this._rippleRenderer._removeTriggerEvents();}fadeOutAll(){this._rippleRenderer.fadeOutAll();}fadeOutAllNonPersistent(){this._rippleRenderer.fadeOutAllNonPersistent();}get rippleConfig(){return {centered:this.centered,radius:this.radius,color:this.color,animation:g(g(g({},this._globalOptions.animation),this._animationsDisabled?{enterDuration:0,exitDuration:0}:{}),this.animation),terminateOnPointerUp:this._globalOptions.terminateOnPointerUp}}get rippleDisabled(){return this.disabled||!!this._globalOptions.disabled}_setupTriggerEventsIfEnabled(){!this.disabled&&this._isInitialized&&this._rippleRenderer.setupTriggerEvents(this.trigger);}launch(e,i=0,r){return typeof e=="number"?this._rippleRenderer.fadeInRipple(e,i,g(g({},this.rippleConfig),r)):this._rippleRenderer.fadeInRipple(0,0,g(g({},this.rippleConfig),e))}static \u0275fac=function(i){return new(i||t)};static \u0275dir=C({type:t,selectors:[["","mat-ripple",""],["","matRipple",""]],hostAttrs:[1,"mat-ripple"],hostVars:2,hostBindings:function(i,r){i&2&&H("mat-ripple-unbounded",r.unbounded);},inputs:{color:[0,"matRippleColor","color"],unbounded:[0,"matRippleUnbounded","unbounded"],centered:[0,"matRippleCentered","centered"],radius:[0,"matRippleRadius","radius"],animation:[0,"matRippleAnimation","animation"],disabled:[0,"matRippleDisabled","disabled"],trigger:[0,"matRippleTrigger","trigger"]},exportAs:["matRipple"]})}return t})();var AF={capture:true},NF=["focus","mousedown","mouseenter","touchstart"],Yg="mat-ripple-loader-uninitialized",Zg="mat-ripple-loader-class-name",p0="mat-ripple-loader-centered",Fu="mat-ripple-loader-disabled",Pu=(()=>{class t{_document=d(S$1);_animationsDisabled=je();_globalRippleOptions=d(Ya,{optional:true});_platform=d(he);_ngZone=d(w);_injector=d(R);_eventCleanups;_hosts=new Map;constructor(){let e=d(Je$1).createRenderer(null,null);this._eventCleanups=this._ngZone.runOutsideAngular(()=>NF.map(i=>e.listen(this._document,i,this._onInteraction,AF)));}ngOnDestroy(){let e=this._hosts.keys();for(let i of e)this.destroyRipple(i);this._eventCleanups.forEach(i=>i());}configureRipple(e,i){e.setAttribute(Yg,this._globalRippleOptions?.namespace??""),(i.className||!e.hasAttribute(Zg))&&e.setAttribute(Zg,i.className||""),i.centered&&e.setAttribute(p0,""),i.disabled&&e.setAttribute(Fu,"");}setDisabled(e,i){let r=this._hosts.get(e);r?(r.target.rippleDisabled=i,!i&&!r.hasSetUpEvents&&(r.hasSetUpEvents=true,r.renderer.setupTriggerEvents(e))):i?e.setAttribute(Fu,""):e.removeAttribute(Fu);}_onInteraction=e=>{let i=Ft$1(e);if(i instanceof HTMLElement){let r=i.closest(`[${Yg}="${this._globalRippleOptions?.namespace??""}"]`);r&&this._createRipple(r);}};_createRipple(e){if(!this._document||this._hosts.has(e))return;e.querySelector(".mat-ripple")?.remove();let i=this._document.createElement("span");i.classList.add("mat-ripple",e.getAttribute(Zg)),e.append(i);let r=this._globalRippleOptions,o=this._animationsDisabled?0:r?.animation?.enterDuration??Wa.enterDuration,s=this._animationsDisabled?0:r?.animation?.exitDuration??Wa.exitDuration,a={rippleDisabled:this._animationsDisabled||r?.disabled||e.hasAttribute(Fu),rippleConfig:{centered:e.hasAttribute(p0),terminateOnPointerUp:r?.terminateOnPointerUp,animation:{enterDuration:o,exitDuration:s}}},c=new qa(a,this._ngZone,i,this._platform,this._injector),l=!a.rippleDisabled;l&&c.setupTriggerEvents(e),this._hosts.set(e,{target:a,renderer:c,hasSetUpEvents:l}),e.removeAttribute(Yg);}destroyRipple(e){let i=this._hosts.get(e);i&&(i.renderer._removeTriggerEvents(),this._hosts.delete(e));}static \u0275fac=function(i){return new(i||t)};static \u0275prov=D({token:t,factory:t.\u0275fac})}return t})();var wi$1=(()=>{class t{static \u0275fac=function(i){return new(i||t)};static \u0275cmp=Z$1({type:t,selectors:[["structural-styles"]],decls:0,vars:0,template:function(i,r){},styles:[`.mat-focus-indicator {
  position: relative;
}
.mat-focus-indicator::before {
  top: 0;
  left: 0;
  right: 0;
  bottom: 0;
  position: absolute;
  box-sizing: border-box;
  pointer-events: none;
  display: var(--mat-focus-indicator-display, none);
  border-width: var(--mat-focus-indicator-border-width, 3px);
  border-style: var(--mat-focus-indicator-border-style, solid);
  border-color: var(--mat-focus-indicator-border-color, transparent);
  border-radius: var(--mat-focus-indicator-border-radius, 4px);
}
.mat-focus-indicator:focus-visible::before {
  content: "";
}

@media (forced-colors: active) {
  html {
    --mat-focus-indicator-display: block;
  }
}
`],encapsulation:2})}return t})();var OF=["*",[["","progressIndicator",""]]],FF=["*","[progressIndicator]"];function PF(t,n){t&1&&(Ye(0,"div",1),X$1(1,1),st$1());}var LF=new m$1("MAT_BUTTON_CONFIG");function m0(t){return t==null?void 0:Ot(t)}var Qg=(()=>{class t{_elementRef=d(T);_ngZone=d(w);_animationsDisabled=je();_config=d(LF,{optional:true});_focusMonitor=d(En);_cleanupClick;_renderer=d(_e);_rippleLoader=d(Pu);_isAnchor;_isFab=false;color;get disableRipple(){return this._disableRipple}set disableRipple(e){this._disableRipple=e,this._updateRippleDisabled();}_disableRipple=false;get disabled(){return this._disabled}set disabled(e){this._disabled=e,this._updateRippleDisabled();}_disabled=false;ariaDisabled;disabledInteractive;tabIndex;set _tabindex(e){this.tabIndex=e;}showProgress=Po(false,{transform:z$1});constructor(){d(Qe).load(wi$1);let e=this._elementRef.nativeElement;this._isAnchor=e.tagName==="A",this.disabledInteractive=this._config?.disabledInteractive??false,this.color=this._config?.color??null,this._rippleLoader?.configureRipple(e,{className:"mat-mdc-button-ripple"});}ngAfterViewInit(){this._focusMonitor.monitor(this._elementRef,true),this._isAnchor&&this._setupAsAnchor();}ngOnDestroy(){this._cleanupClick?.(),this._focusMonitor.stopMonitoring(this._elementRef),this._rippleLoader?.destroyRipple(this._elementRef.nativeElement);}focus(e="program",i){e?this._focusMonitor.focusVia(this._elementRef.nativeElement,e,i):this._elementRef.nativeElement.focus(i);}_getAriaDisabled(){return this.ariaDisabled!=null?this.ariaDisabled:this._isAnchor?this.disabled||null:this.disabled&&this.disabledInteractive?true:null}_getDisabledAttribute(){return this.disabledInteractive||!this.disabled?null:true}_updateRippleDisabled(){this._rippleLoader?.setDisabled(this._elementRef.nativeElement,this.disableRipple||this.disabled);}_getTabIndex(){return this._isAnchor?this.disabled&&!this.disabledInteractive?-1:this.tabIndex:this.tabIndex}_setupAsAnchor(){this._cleanupClick=this._ngZone.runOutsideAngular(()=>this._renderer.listen(this._elementRef.nativeElement,"click",e=>{this.disabled&&(e.preventDefault(),e.stopImmediatePropagation());}));}static \u0275fac=function(i){return new(i||t)};static \u0275dir=C({type:t,hostAttrs:[1,"mat-mdc-button-base"],hostVars:15,hostBindings:function(i,r){i&2&&(K("disabled",r._getDisabledAttribute())("aria-disabled",r._getAriaDisabled())("tabindex",r._getTabIndex()),Ht$1(r.color?"mat-"+r.color:""),H("mat-mdc-button-progress-indicator-shown",r.showProgress())("mat-mdc-button-disabled",r.disabled)("mat-mdc-button-disabled-interactive",r.disabledInteractive)("mat-unthemed",!r.color)("_mat-animation-noopable",r._animationsDisabled));},inputs:{color:"color",disableRipple:[2,"disableRipple","disableRipple",z$1],disabled:[2,"disabled","disabled",z$1],ariaDisabled:[2,"aria-disabled","ariaDisabled",z$1],disabledInteractive:[2,"disabledInteractive","disabledInteractive",z$1],tabIndex:[2,"tabIndex","tabIndex",m0],_tabindex:[2,"tabindex","_tabindex",m0],showProgress:[1,"showProgress"]}})}return t})(),VF=(()=>{class t extends Qg{constructor(){super(),this._rippleLoader.configureRipple(this._elementRef.nativeElement,{centered:true});}static \u0275fac=function(i){return new(i||t)};static \u0275cmp=Z$1({type:t,selectors:[["button","mat-icon-button",""],["a","mat-icon-button",""],["button","matIconButton",""],["a","matIconButton",""]],hostAttrs:[1,"mdc-icon-button","mat-mdc-icon-button"],exportAs:["matButton","matAnchor"],features:[re$1],ngContentSelectors:FF,decls:5,vars:1,consts:[[1,"mat-mdc-button-persistent-ripple","mdc-icon-button__ripple"],[1,"mat-mdc-button-progress-indicator-container"],[1,"mat-focus-indicator"],[1,"mat-mdc-button-touch-target"]],template:function(i,r){i&1&&(Pe$1(OF),At(0,"span",0),X$1(1),Ce$1(2,PF,2,0,"div",1),At(3,"span",2)(4,"span",3)),i&2&&(V(2),Ee(r.showProgress()?2:-1));},styles:[`.mat-mdc-icon-button {
  -webkit-user-select: none;
  user-select: none;
  display: inline-block;
  position: relative;
  box-sizing: border-box;
  border: none;
  outline: none;
  background-color: transparent;
  fill: currentColor;
  text-decoration: none;
  cursor: pointer;
  z-index: 0;
  overflow: visible;
  border-radius: var(--mat-icon-button-container-shape, var(--mat-sys-corner-full, 50%));
  flex-shrink: 0;
  text-align: center;
  width: var(--mat-icon-button-state-layer-size, 40px);
  height: var(--mat-icon-button-state-layer-size, 40px);
  padding: calc(calc(var(--mat-icon-button-state-layer-size, 40px) - var(--mat-icon-button-icon-size, 24px)) / 2);
  font-size: var(--mat-icon-button-icon-size, 24px);
  color: var(--mat-icon-button-icon-color, var(--mat-sys-on-surface-variant));
  -webkit-tap-highlight-color: transparent;
}
.mat-mdc-icon-button .mat-mdc-button-ripple,
.mat-mdc-icon-button .mat-mdc-button-persistent-ripple,
.mat-mdc-icon-button .mat-mdc-button-persistent-ripple::before {
  top: 0;
  left: 0;
  right: 0;
  bottom: 0;
  position: absolute;
  pointer-events: none;
  border-radius: inherit;
}
.mat-mdc-icon-button .mat-mdc-button-ripple {
  overflow: hidden;
}
.mat-mdc-icon-button .mat-mdc-button-persistent-ripple::before {
  content: "";
  opacity: 0;
}
.mat-mdc-icon-button .mdc-button__label,
.mat-mdc-icon-button .mat-icon {
  z-index: 1;
  position: relative;
}
.mat-mdc-icon-button .mat-focus-indicator {
  top: 0;
  left: 0;
  right: 0;
  bottom: 0;
  position: absolute;
  border-radius: inherit;
}
.mat-mdc-icon-button:focus-visible > .mat-focus-indicator::before {
  content: "";
  border-radius: inherit;
}
.mat-mdc-icon-button .mat-ripple-element {
  background-color: var(--mat-icon-button-ripple-color, color-mix(in srgb, var(--mat-sys-on-surface-variant) calc(var(--mat-sys-pressed-state-layer-opacity) * 100%), transparent));
}
.mat-mdc-icon-button .mat-mdc-button-persistent-ripple::before {
  background-color: var(--mat-icon-button-state-layer-color, var(--mat-sys-on-surface-variant));
}
.mat-mdc-icon-button.mat-mdc-button-disabled .mat-mdc-button-persistent-ripple::before {
  background-color: var(--mat-icon-button-disabled-state-layer-color, var(--mat-sys-on-surface-variant));
}
.mat-mdc-icon-button:hover > .mat-mdc-button-persistent-ripple::before {
  opacity: var(--mat-icon-button-hover-state-layer-opacity, var(--mat-sys-hover-state-layer-opacity));
}
.mat-mdc-icon-button.cdk-program-focused > .mat-mdc-button-persistent-ripple::before, .mat-mdc-icon-button.cdk-keyboard-focused > .mat-mdc-button-persistent-ripple::before, .mat-mdc-icon-button.mat-mdc-button-disabled-interactive:focus > .mat-mdc-button-persistent-ripple::before {
  opacity: var(--mat-icon-button-focus-state-layer-opacity, var(--mat-sys-focus-state-layer-opacity));
}
.mat-mdc-icon-button:active > .mat-mdc-button-persistent-ripple::before {
  opacity: var(--mat-icon-button-pressed-state-layer-opacity, var(--mat-sys-pressed-state-layer-opacity));
}
.mat-mdc-icon-button .mat-mdc-button-touch-target {
  position: absolute;
  top: 50%;
  height: var(--mat-icon-button-touch-target-size, 48px);
  display: var(--mat-icon-button-touch-target-display, block);
  left: 50%;
  width: var(--mat-icon-button-touch-target-size, 48px);
  transform: translate(-50%, -50%);
}
.mat-mdc-icon-button._mat-animation-noopable {
  transition: none !important;
  animation: none !important;
}
.mat-mdc-icon-button[disabled], .mat-mdc-icon-button.mat-mdc-button-disabled {
  cursor: default;
  pointer-events: none;
  color: var(--mat-icon-button-disabled-icon-color, color-mix(in srgb, var(--mat-sys-on-surface) 38%, transparent));
}
.mat-mdc-icon-button.mat-mdc-button-disabled-interactive {
  pointer-events: auto;
}
.mat-mdc-icon-button img,
.mat-mdc-icon-button svg {
  width: var(--mat-icon-button-icon-size, 24px);
  height: var(--mat-icon-button-icon-size, 24px);
  vertical-align: baseline;
}
.mat-mdc-icon-button .mat-mdc-button-progress-indicator-container .mdc-circular-progress__determinate-circle-graphic {
  width: inherit;
  height: inherit;
}
.mat-mdc-icon-button .mat-mdc-button-progress-indicator-container .mdc-circular-progress__indeterminate-circle-graphic {
  height: 100%;
}
.mat-mdc-icon-button .mat-mdc-button-persistent-ripple {
  border-radius: var(--mat-icon-button-container-shape, var(--mat-sys-corner-full, 50%));
}
.mat-mdc-icon-button[hidden] {
  display: none;
}
.mat-mdc-icon-button.mat-unthemed:not(.mdc-ripple-upgraded):focus::before, .mat-mdc-icon-button.mat-primary:not(.mdc-ripple-upgraded):focus::before, .mat-mdc-icon-button.mat-accent:not(.mdc-ripple-upgraded):focus::before, .mat-mdc-icon-button.mat-warn:not(.mdc-ripple-upgraded):focus::before {
  background: transparent;
  opacity: 1;
}

.mat-mdc-button-progress-indicator-container {
  position: absolute;
  inset-inline-start: 0;
  inset-block-start: 0;
  display: flex;
  align-items: center;
  justify-content: center;
  width: 100%;
  height: 100%;
  box-sizing: border-box;
}

.mat-mdc-button-progress-indicator-shown mat-icon {
  visibility: hidden;
}
`,`@media (forced-colors: active) {
  .mat-mdc-button:not(.mdc-button--outlined),
  .mat-mdc-unelevated-button:not(.mdc-button--outlined),
  .mat-mdc-raised-button:not(.mdc-button--outlined),
  .mat-mdc-outlined-button:not(.mdc-button--outlined),
  .mat-mdc-button-base.mat-tonal-button,
  .mat-mdc-icon-button.mat-mdc-icon-button,
  .mat-mdc-outlined-button .mdc-button__ripple {
    outline: solid 1px;
  }
}
`],encapsulation:2})}return t})();var Yr$1=(()=>{class t{static \u0275fac=function(i){return new(i||t)};static \u0275mod=M({type:t});static \u0275inj=I({imports:[ye$1]})}return t})();var jF=[[["",8,"material-icons",3,"iconPositionEnd",""],["mat-icon",3,"iconPositionEnd",""],["","matButtonIcon","",3,"iconPositionEnd",""]],"*",[["","iconPositionEnd","",8,"material-icons"],["mat-icon","iconPositionEnd",""],["","matButtonIcon","","iconPositionEnd",""]],[["","progressIndicator",""]]],BF=[".material-icons:not([iconPositionEnd]), mat-icon:not([iconPositionEnd]), [matButtonIcon]:not([iconPositionEnd])","*",".material-icons[iconPositionEnd], mat-icon[iconPositionEnd], [matButtonIcon][iconPositionEnd]","[progressIndicator]"];function HF(t,n){t&1&&(Ye(0,"div",2),X$1(1,3),st$1());}var g0=new Map([["text",["mat-mdc-button"]],["filled",["mdc-button--unelevated","mat-mdc-unelevated-button"]],["elevated",["mdc-button--raised","mat-mdc-raised-button"]],["outlined",["mdc-button--outlined","mat-mdc-outlined-button"]],["tonal",["mat-tonal-button"]]]),v0=(()=>{class t extends Qg{get appearance(){return this._appearance}set appearance(e){this.setAppearance(e||this._config?.defaultAppearance||"text");}_appearance=null;constructor(){super();let e=UF(this._elementRef.nativeElement);e&&this.setAppearance(e);}setAppearance(e){if(e===this._appearance)return;let i=this._elementRef.nativeElement.classList,r=this._appearance?g0.get(this._appearance):null,o=g0.get(e);r&&i.remove(...r),i.add(...o),this._appearance=e;}static \u0275fac=function(i){return new(i||t)};static \u0275cmp=Z$1({type:t,selectors:[["button","matButton",""],["a","matButton",""],["button","mat-button",""],["button","mat-raised-button",""],["button","mat-flat-button",""],["button","mat-stroked-button",""],["a","mat-button",""],["a","mat-raised-button",""],["a","mat-flat-button",""],["a","mat-stroked-button",""]],hostAttrs:[1,"mdc-button"],inputs:{appearance:[0,"matButton","appearance"]},exportAs:["matButton","matAnchor"],features:[re$1],ngContentSelectors:BF,decls:8,vars:5,consts:[[1,"mat-mdc-button-persistent-ripple"],[1,"mdc-button__label"],[1,"mat-mdc-button-progress-indicator-container"],[1,"mat-focus-indicator"],[1,"mat-mdc-button-touch-target"]],template:function(i,r){i&1&&(Pe$1(jF),At(0,"span",0),X$1(1),Ye(2,"span",1),X$1(3,1),st$1(),X$1(4,2),Ce$1(5,HF,2,0,"div",2),At(6,"span",3)(7,"span",4)),i&2&&(H("mdc-button__ripple",!r._isFab)("mdc-fab__ripple",r._isFab),V(5),Ee(r.showProgress()?5:-1));},styles:[`.mat-mdc-button-base {
  text-decoration: none;
}
.mat-mdc-button-base .mat-icon {
  min-height: fit-content;
  flex-shrink: 0;
}
@media (hover: none) {
  .mat-mdc-button-base:hover > span.mat-mdc-button-persistent-ripple::before {
    opacity: 0;
  }
}

.mdc-button {
  -webkit-user-select: none;
  user-select: none;
  position: relative;
  display: inline-flex;
  align-items: center;
  justify-content: center;
  box-sizing: border-box;
  min-width: 64px;
  border: none;
  outline: none;
  line-height: inherit;
  -webkit-appearance: none;
  overflow: visible;
  vertical-align: middle;
  background: transparent;
  padding: 0 8px;
}
.mdc-button::-moz-focus-inner {
  padding: 0;
  border: 0;
}
.mdc-button:active {
  outline: none;
}
.mdc-button:hover {
  cursor: pointer;
}
.mdc-button:disabled {
  cursor: default;
  pointer-events: none;
}
.mdc-button[hidden] {
  display: none;
}
.mdc-button .mdc-button__label {
  position: relative;
}

.mat-mdc-button {
  padding: 0 var(--mat-button-text-horizontal-padding, 12px);
  height: var(--mat-button-text-container-height, 40px);
  font-family: var(--mat-button-text-label-text-font, var(--mat-sys-label-large-font));
  font-size: var(--mat-button-text-label-text-size, var(--mat-sys-label-large-size));
  letter-spacing: var(--mat-button-text-label-text-tracking, var(--mat-sys-label-large-tracking));
  text-transform: var(--mat-button-text-label-text-transform);
  font-weight: var(--mat-button-text-label-text-weight, var(--mat-sys-label-large-weight));
}
.mat-mdc-button, .mat-mdc-button .mdc-button__ripple {
  border-radius: var(--mat-button-text-container-shape, var(--mat-sys-corner-full));
}
.mat-mdc-button:not(:disabled) {
  color: var(--mat-button-text-label-text-color, var(--mat-sys-primary));
}
.mat-mdc-button[disabled], .mat-mdc-button.mat-mdc-button-disabled {
  cursor: default;
  pointer-events: none;
  color: var(--mat-button-text-disabled-label-text-color, color-mix(in srgb, var(--mat-sys-on-surface) 38%, transparent));
}
.mat-mdc-button.mat-mdc-button-disabled-interactive {
  pointer-events: auto;
}
.mat-mdc-button:has(.material-icons, mat-icon, [matButtonIcon]) {
  padding: 0 var(--mat-button-text-with-icon-horizontal-padding, 16px);
}
.mat-mdc-button > .mat-icon {
  margin-right: var(--mat-button-text-icon-spacing, 8px);
  margin-left: var(--mat-button-text-icon-offset, -4px);
}
[dir=rtl] .mat-mdc-button > .mat-icon {
  margin-right: var(--mat-button-text-icon-offset, -4px);
  margin-left: var(--mat-button-text-icon-spacing, 8px);
}
.mat-mdc-button .mdc-button__label + .mat-icon {
  margin-right: var(--mat-button-text-icon-offset, -4px);
  margin-left: var(--mat-button-text-icon-spacing, 8px);
}
[dir=rtl] .mat-mdc-button .mdc-button__label + .mat-icon {
  margin-right: var(--mat-button-text-icon-spacing, 8px);
  margin-left: var(--mat-button-text-icon-offset, -4px);
}
.mat-mdc-button .mat-ripple-element {
  background-color: var(--mat-button-text-ripple-color, color-mix(in srgb, var(--mat-sys-primary) calc(var(--mat-sys-pressed-state-layer-opacity) * 100%), transparent));
}
.mat-mdc-button .mat-mdc-button-persistent-ripple::before {
  background-color: var(--mat-button-text-state-layer-color, var(--mat-sys-primary));
}
.mat-mdc-button.mat-mdc-button-disabled .mat-mdc-button-persistent-ripple::before {
  background-color: var(--mat-button-text-disabled-state-layer-color, var(--mat-sys-on-surface-variant));
}
.mat-mdc-button:hover > .mat-mdc-button-persistent-ripple::before {
  opacity: var(--mat-button-text-hover-state-layer-opacity, var(--mat-sys-hover-state-layer-opacity));
}
.mat-mdc-button.cdk-program-focused > .mat-mdc-button-persistent-ripple::before, .mat-mdc-button.cdk-keyboard-focused > .mat-mdc-button-persistent-ripple::before, .mat-mdc-button.mat-mdc-button-disabled-interactive:focus > .mat-mdc-button-persistent-ripple::before {
  opacity: var(--mat-button-text-focus-state-layer-opacity, var(--mat-sys-focus-state-layer-opacity));
}
.mat-mdc-button:active > .mat-mdc-button-persistent-ripple::before {
  opacity: var(--mat-button-text-pressed-state-layer-opacity, var(--mat-sys-pressed-state-layer-opacity));
}
.mat-mdc-button .mat-mdc-button-touch-target {
  position: absolute;
  top: 50%;
  height: var(--mat-button-text-touch-target-size, 48px);
  display: var(--mat-button-text-touch-target-display, block);
  left: 0;
  right: 0;
  transform: translateY(-50%);
}

.mat-mdc-unelevated-button {
  transition: box-shadow 280ms cubic-bezier(0.4, 0, 0.2, 1);
  height: var(--mat-button-filled-container-height, 40px);
  font-family: var(--mat-button-filled-label-text-font, var(--mat-sys-label-large-font));
  font-size: var(--mat-button-filled-label-text-size, var(--mat-sys-label-large-size));
  letter-spacing: var(--mat-button-filled-label-text-tracking, var(--mat-sys-label-large-tracking));
  text-transform: var(--mat-button-filled-label-text-transform);
  font-weight: var(--mat-button-filled-label-text-weight, var(--mat-sys-label-large-weight));
  padding: 0 var(--mat-button-filled-horizontal-padding, 24px);
}
.mat-mdc-unelevated-button > .mat-icon {
  margin-right: var(--mat-button-filled-icon-spacing, 8px);
  margin-left: var(--mat-button-filled-icon-offset, -8px);
}
[dir=rtl] .mat-mdc-unelevated-button > .mat-icon {
  margin-right: var(--mat-button-filled-icon-offset, -8px);
  margin-left: var(--mat-button-filled-icon-spacing, 8px);
}
.mat-mdc-unelevated-button .mdc-button__label + .mat-icon {
  margin-right: var(--mat-button-filled-icon-offset, -8px);
  margin-left: var(--mat-button-filled-icon-spacing, 8px);
}
[dir=rtl] .mat-mdc-unelevated-button .mdc-button__label + .mat-icon {
  margin-right: var(--mat-button-filled-icon-spacing, 8px);
  margin-left: var(--mat-button-filled-icon-offset, -8px);
}
.mat-mdc-unelevated-button .mat-ripple-element {
  background-color: var(--mat-button-filled-ripple-color, color-mix(in srgb, var(--mat-sys-on-primary) calc(var(--mat-sys-pressed-state-layer-opacity) * 100%), transparent));
}
.mat-mdc-unelevated-button .mat-mdc-button-persistent-ripple::before {
  background-color: var(--mat-button-filled-state-layer-color, var(--mat-sys-on-primary));
}
.mat-mdc-unelevated-button.mat-mdc-button-disabled .mat-mdc-button-persistent-ripple::before {
  background-color: var(--mat-button-filled-disabled-state-layer-color, var(--mat-sys-on-surface-variant));
}
.mat-mdc-unelevated-button:hover > .mat-mdc-button-persistent-ripple::before {
  opacity: var(--mat-button-filled-hover-state-layer-opacity, var(--mat-sys-hover-state-layer-opacity));
}
.mat-mdc-unelevated-button.cdk-program-focused > .mat-mdc-button-persistent-ripple::before, .mat-mdc-unelevated-button.cdk-keyboard-focused > .mat-mdc-button-persistent-ripple::before, .mat-mdc-unelevated-button.mat-mdc-button-disabled-interactive:focus > .mat-mdc-button-persistent-ripple::before {
  opacity: var(--mat-button-filled-focus-state-layer-opacity, var(--mat-sys-focus-state-layer-opacity));
}
.mat-mdc-unelevated-button:active > .mat-mdc-button-persistent-ripple::before {
  opacity: var(--mat-button-filled-pressed-state-layer-opacity, var(--mat-sys-pressed-state-layer-opacity));
}
.mat-mdc-unelevated-button .mat-mdc-button-touch-target {
  position: absolute;
  top: 50%;
  height: var(--mat-button-filled-touch-target-size, 48px);
  display: var(--mat-button-filled-touch-target-display, block);
  left: 0;
  right: 0;
  transform: translateY(-50%);
}
.mat-mdc-unelevated-button:not(:disabled) {
  color: var(--mat-button-filled-label-text-color, var(--mat-sys-on-primary));
  background-color: var(--mat-button-filled-container-color, var(--mat-sys-primary));
}
.mat-mdc-unelevated-button, .mat-mdc-unelevated-button .mdc-button__ripple {
  border-radius: var(--mat-button-filled-container-shape, var(--mat-sys-corner-full));
}
.mat-mdc-unelevated-button .mat-mdc-button-progress-indicator-container {
  --mat-progress-spinner-active-indicator-color: var(--mat-button-filled-progress-active-indicator-color, var(--mat-sys-on-primary));
}
.mat-mdc-unelevated-button[disabled], .mat-mdc-unelevated-button.mat-mdc-button-disabled {
  cursor: default;
  pointer-events: none;
  color: var(--mat-button-filled-disabled-label-text-color, color-mix(in srgb, var(--mat-sys-on-surface) 38%, transparent));
  background-color: var(--mat-button-filled-disabled-container-color, color-mix(in srgb, var(--mat-sys-on-surface) 12%, transparent));
}
.mat-mdc-unelevated-button.mat-mdc-button-disabled-interactive {
  pointer-events: auto;
}

.mat-mdc-raised-button {
  transition: box-shadow 280ms cubic-bezier(0.4, 0, 0.2, 1);
  box-shadow: var(--mat-button-protected-container-elevation-shadow, var(--mat-sys-level1));
  height: var(--mat-button-protected-container-height, 40px);
  font-family: var(--mat-button-protected-label-text-font, var(--mat-sys-label-large-font));
  font-size: var(--mat-button-protected-label-text-size, var(--mat-sys-label-large-size));
  letter-spacing: var(--mat-button-protected-label-text-tracking, var(--mat-sys-label-large-tracking));
  text-transform: var(--mat-button-protected-label-text-transform);
  font-weight: var(--mat-button-protected-label-text-weight, var(--mat-sys-label-large-weight));
  padding: 0 var(--mat-button-protected-horizontal-padding, 24px);
}
.mat-mdc-raised-button > .mat-icon {
  margin-right: var(--mat-button-protected-icon-spacing, 8px);
  margin-left: var(--mat-button-protected-icon-offset, -8px);
}
[dir=rtl] .mat-mdc-raised-button > .mat-icon {
  margin-right: var(--mat-button-protected-icon-offset, -8px);
  margin-left: var(--mat-button-protected-icon-spacing, 8px);
}
.mat-mdc-raised-button .mdc-button__label + .mat-icon {
  margin-right: var(--mat-button-protected-icon-offset, -8px);
  margin-left: var(--mat-button-protected-icon-spacing, 8px);
}
[dir=rtl] .mat-mdc-raised-button .mdc-button__label + .mat-icon {
  margin-right: var(--mat-button-protected-icon-spacing, 8px);
  margin-left: var(--mat-button-protected-icon-offset, -8px);
}
.mat-mdc-raised-button .mat-ripple-element {
  background-color: var(--mat-button-protected-ripple-color, color-mix(in srgb, var(--mat-sys-primary) calc(var(--mat-sys-pressed-state-layer-opacity) * 100%), transparent));
}
.mat-mdc-raised-button .mat-mdc-button-persistent-ripple::before {
  background-color: var(--mat-button-protected-state-layer-color, var(--mat-sys-primary));
}
.mat-mdc-raised-button.mat-mdc-button-disabled .mat-mdc-button-persistent-ripple::before {
  background-color: var(--mat-button-protected-disabled-state-layer-color, var(--mat-sys-on-surface-variant));
}
.mat-mdc-raised-button:hover > .mat-mdc-button-persistent-ripple::before {
  opacity: var(--mat-button-protected-hover-state-layer-opacity, var(--mat-sys-hover-state-layer-opacity));
}
.mat-mdc-raised-button.cdk-program-focused > .mat-mdc-button-persistent-ripple::before, .mat-mdc-raised-button.cdk-keyboard-focused > .mat-mdc-button-persistent-ripple::before, .mat-mdc-raised-button.mat-mdc-button-disabled-interactive:focus > .mat-mdc-button-persistent-ripple::before {
  opacity: var(--mat-button-protected-focus-state-layer-opacity, var(--mat-sys-focus-state-layer-opacity));
}
.mat-mdc-raised-button:active > .mat-mdc-button-persistent-ripple::before {
  opacity: var(--mat-button-protected-pressed-state-layer-opacity, var(--mat-sys-pressed-state-layer-opacity));
}
.mat-mdc-raised-button .mat-mdc-button-touch-target {
  position: absolute;
  top: 50%;
  height: var(--mat-button-protected-touch-target-size, 48px);
  display: var(--mat-button-protected-touch-target-display, block);
  left: 0;
  right: 0;
  transform: translateY(-50%);
}
.mat-mdc-raised-button:not(:disabled) {
  color: var(--mat-button-protected-label-text-color, var(--mat-sys-primary));
  background-color: var(--mat-button-protected-container-color, var(--mat-sys-surface));
}
.mat-mdc-raised-button, .mat-mdc-raised-button .mdc-button__ripple {
  border-radius: var(--mat-button-protected-container-shape, var(--mat-sys-corner-full));
}
@media (hover: hover) {
  .mat-mdc-raised-button:hover {
    box-shadow: var(--mat-button-protected-hover-container-elevation-shadow, var(--mat-sys-level2));
  }
}
.mat-mdc-raised-button:focus {
  box-shadow: var(--mat-button-protected-focus-container-elevation-shadow, var(--mat-sys-level1));
}
.mat-mdc-raised-button:active, .mat-mdc-raised-button:focus:active {
  box-shadow: var(--mat-button-protected-pressed-container-elevation-shadow, var(--mat-sys-level1));
}
.mat-mdc-raised-button[disabled], .mat-mdc-raised-button.mat-mdc-button-disabled {
  cursor: default;
  pointer-events: none;
  color: var(--mat-button-protected-disabled-label-text-color, color-mix(in srgb, var(--mat-sys-on-surface) 38%, transparent));
  background-color: var(--mat-button-protected-disabled-container-color, color-mix(in srgb, var(--mat-sys-on-surface) 12%, transparent));
}
.mat-mdc-raised-button[disabled].mat-mdc-button-disabled, .mat-mdc-raised-button.mat-mdc-button-disabled.mat-mdc-button-disabled {
  box-shadow: var(--mat-button-protected-disabled-container-elevation-shadow, var(--mat-sys-level0));
}
.mat-mdc-raised-button.mat-mdc-button-disabled-interactive {
  pointer-events: auto;
}

.mat-mdc-outlined-button {
  border-style: solid;
  transition: border 280ms cubic-bezier(0.4, 0, 0.2, 1);
  height: var(--mat-button-outlined-container-height, 40px);
  font-family: var(--mat-button-outlined-label-text-font, var(--mat-sys-label-large-font));
  font-size: var(--mat-button-outlined-label-text-size, var(--mat-sys-label-large-size));
  letter-spacing: var(--mat-button-outlined-label-text-tracking, var(--mat-sys-label-large-tracking));
  text-transform: var(--mat-button-outlined-label-text-transform);
  font-weight: var(--mat-button-outlined-label-text-weight, var(--mat-sys-label-large-weight));
  border-radius: var(--mat-button-outlined-container-shape, var(--mat-sys-corner-full));
  border-width: var(--mat-button-outlined-outline-width, 1px);
  padding: 0 var(--mat-button-outlined-horizontal-padding, 24px);
}
.mat-mdc-outlined-button > .mat-icon {
  margin-right: var(--mat-button-outlined-icon-spacing, 8px);
  margin-left: var(--mat-button-outlined-icon-offset, -8px);
}
[dir=rtl] .mat-mdc-outlined-button > .mat-icon {
  margin-right: var(--mat-button-outlined-icon-offset, -8px);
  margin-left: var(--mat-button-outlined-icon-spacing, 8px);
}
.mat-mdc-outlined-button .mdc-button__label + .mat-icon {
  margin-right: var(--mat-button-outlined-icon-offset, -8px);
  margin-left: var(--mat-button-outlined-icon-spacing, 8px);
}
[dir=rtl] .mat-mdc-outlined-button .mdc-button__label + .mat-icon {
  margin-right: var(--mat-button-outlined-icon-spacing, 8px);
  margin-left: var(--mat-button-outlined-icon-offset, -8px);
}
.mat-mdc-outlined-button .mat-ripple-element {
  background-color: var(--mat-button-outlined-ripple-color, color-mix(in srgb, var(--mat-sys-primary) calc(var(--mat-sys-pressed-state-layer-opacity) * 100%), transparent));
}
.mat-mdc-outlined-button .mat-mdc-button-persistent-ripple::before {
  background-color: var(--mat-button-outlined-state-layer-color, var(--mat-sys-primary));
}
.mat-mdc-outlined-button.mat-mdc-button-disabled .mat-mdc-button-persistent-ripple::before {
  background-color: var(--mat-button-outlined-disabled-state-layer-color, var(--mat-sys-on-surface-variant));
}
.mat-mdc-outlined-button:hover > .mat-mdc-button-persistent-ripple::before {
  opacity: var(--mat-button-outlined-hover-state-layer-opacity, var(--mat-sys-hover-state-layer-opacity));
}
.mat-mdc-outlined-button.cdk-program-focused > .mat-mdc-button-persistent-ripple::before, .mat-mdc-outlined-button.cdk-keyboard-focused > .mat-mdc-button-persistent-ripple::before, .mat-mdc-outlined-button.mat-mdc-button-disabled-interactive:focus > .mat-mdc-button-persistent-ripple::before {
  opacity: var(--mat-button-outlined-focus-state-layer-opacity, var(--mat-sys-focus-state-layer-opacity));
}
.mat-mdc-outlined-button:active > .mat-mdc-button-persistent-ripple::before {
  opacity: var(--mat-button-outlined-pressed-state-layer-opacity, var(--mat-sys-pressed-state-layer-opacity));
}
.mat-mdc-outlined-button .mat-mdc-button-touch-target {
  position: absolute;
  top: 50%;
  height: var(--mat-button-outlined-touch-target-size, 48px);
  display: var(--mat-button-outlined-touch-target-display, block);
  left: 0;
  right: 0;
  transform: translateY(-50%);
}
.mat-mdc-outlined-button:not(:disabled) {
  color: var(--mat-button-outlined-label-text-color, var(--mat-sys-primary));
  border-color: var(--mat-button-outlined-outline-color, var(--mat-sys-outline));
}
.mat-mdc-outlined-button[disabled], .mat-mdc-outlined-button.mat-mdc-button-disabled {
  cursor: default;
  pointer-events: none;
  color: var(--mat-button-outlined-disabled-label-text-color, color-mix(in srgb, var(--mat-sys-on-surface) 38%, transparent));
  border-color: var(--mat-button-outlined-disabled-outline-color, color-mix(in srgb, var(--mat-sys-on-surface) 12%, transparent));
}
.mat-mdc-outlined-button.mat-mdc-button-disabled-interactive {
  pointer-events: auto;
}

.mat-tonal-button {
  transition: box-shadow 280ms cubic-bezier(0.4, 0, 0.2, 1);
  height: var(--mat-button-tonal-container-height, 40px);
  font-family: var(--mat-button-tonal-label-text-font, var(--mat-sys-label-large-font));
  font-size: var(--mat-button-tonal-label-text-size, var(--mat-sys-label-large-size));
  letter-spacing: var(--mat-button-tonal-label-text-tracking, var(--mat-sys-label-large-tracking));
  text-transform: var(--mat-button-tonal-label-text-transform);
  font-weight: var(--mat-button-tonal-label-text-weight, var(--mat-sys-label-large-weight));
  padding: 0 var(--mat-button-tonal-horizontal-padding, 24px);
}
.mat-tonal-button:not(:disabled) {
  color: var(--mat-button-tonal-label-text-color, var(--mat-sys-on-secondary-container));
  background-color: var(--mat-button-tonal-container-color, var(--mat-sys-secondary-container));
}
.mat-tonal-button, .mat-tonal-button .mdc-button__ripple {
  border-radius: var(--mat-button-tonal-container-shape, var(--mat-sys-corner-full));
}
.mat-tonal-button[disabled], .mat-tonal-button.mat-mdc-button-disabled {
  cursor: default;
  pointer-events: none;
  color: var(--mat-button-tonal-disabled-label-text-color, color-mix(in srgb, var(--mat-sys-on-surface) 38%, transparent));
  background-color: var(--mat-button-tonal-disabled-container-color, color-mix(in srgb, var(--mat-sys-on-surface) 12%, transparent));
}
.mat-tonal-button.mat-mdc-button-disabled-interactive {
  pointer-events: auto;
}
.mat-tonal-button > .mat-icon {
  margin-right: var(--mat-button-tonal-icon-spacing, 8px);
  margin-left: var(--mat-button-tonal-icon-offset, -8px);
}
[dir=rtl] .mat-tonal-button > .mat-icon {
  margin-right: var(--mat-button-tonal-icon-offset, -8px);
  margin-left: var(--mat-button-tonal-icon-spacing, 8px);
}
.mat-tonal-button .mdc-button__label + .mat-icon {
  margin-right: var(--mat-button-tonal-icon-offset, -8px);
  margin-left: var(--mat-button-tonal-icon-spacing, 8px);
}
[dir=rtl] .mat-tonal-button .mdc-button__label + .mat-icon {
  margin-right: var(--mat-button-tonal-icon-spacing, 8px);
  margin-left: var(--mat-button-tonal-icon-offset, -8px);
}
.mat-tonal-button .mat-ripple-element {
  background-color: var(--mat-button-tonal-ripple-color, color-mix(in srgb, var(--mat-sys-on-secondary-container) calc(var(--mat-sys-pressed-state-layer-opacity) * 100%), transparent));
}
.mat-tonal-button .mat-mdc-button-persistent-ripple::before {
  background-color: var(--mat-button-tonal-state-layer-color, var(--mat-sys-on-secondary-container));
}
.mat-tonal-button.mat-mdc-button-disabled .mat-mdc-button-persistent-ripple::before {
  background-color: var(--mat-button-tonal-disabled-state-layer-color, var(--mat-sys-on-surface-variant));
}
.mat-tonal-button:hover > .mat-mdc-button-persistent-ripple::before {
  opacity: var(--mat-button-tonal-hover-state-layer-opacity, var(--mat-sys-hover-state-layer-opacity));
}
.mat-tonal-button.cdk-program-focused > .mat-mdc-button-persistent-ripple::before, .mat-tonal-button.cdk-keyboard-focused > .mat-mdc-button-persistent-ripple::before, .mat-tonal-button.mat-mdc-button-disabled-interactive:focus > .mat-mdc-button-persistent-ripple::before {
  opacity: var(--mat-button-tonal-focus-state-layer-opacity, var(--mat-sys-focus-state-layer-opacity));
}
.mat-tonal-button:active > .mat-mdc-button-persistent-ripple::before {
  opacity: var(--mat-button-tonal-pressed-state-layer-opacity, var(--mat-sys-pressed-state-layer-opacity));
}
.mat-tonal-button .mat-mdc-button-touch-target {
  position: absolute;
  top: 50%;
  height: var(--mat-button-tonal-touch-target-size, 48px);
  display: var(--mat-button-tonal-touch-target-display, block);
  left: 0;
  right: 0;
  transform: translateY(-50%);
}

.mat-mdc-button,
.mat-mdc-unelevated-button,
.mat-mdc-raised-button,
.mat-mdc-outlined-button,
.mat-tonal-button {
  -webkit-tap-highlight-color: transparent;
}
.mat-mdc-button .mat-mdc-button-ripple,
.mat-mdc-button .mat-mdc-button-persistent-ripple,
.mat-mdc-button .mat-mdc-button-persistent-ripple::before,
.mat-mdc-unelevated-button .mat-mdc-button-ripple,
.mat-mdc-unelevated-button .mat-mdc-button-persistent-ripple,
.mat-mdc-unelevated-button .mat-mdc-button-persistent-ripple::before,
.mat-mdc-raised-button .mat-mdc-button-ripple,
.mat-mdc-raised-button .mat-mdc-button-persistent-ripple,
.mat-mdc-raised-button .mat-mdc-button-persistent-ripple::before,
.mat-mdc-outlined-button .mat-mdc-button-ripple,
.mat-mdc-outlined-button .mat-mdc-button-persistent-ripple,
.mat-mdc-outlined-button .mat-mdc-button-persistent-ripple::before,
.mat-tonal-button .mat-mdc-button-ripple,
.mat-tonal-button .mat-mdc-button-persistent-ripple,
.mat-tonal-button .mat-mdc-button-persistent-ripple::before {
  top: 0;
  left: 0;
  right: 0;
  bottom: 0;
  position: absolute;
  pointer-events: none;
  border-radius: inherit;
}
.mat-mdc-button .mat-mdc-button-ripple,
.mat-mdc-unelevated-button .mat-mdc-button-ripple,
.mat-mdc-raised-button .mat-mdc-button-ripple,
.mat-mdc-outlined-button .mat-mdc-button-ripple,
.mat-tonal-button .mat-mdc-button-ripple {
  overflow: hidden;
}
.mat-mdc-button .mat-mdc-button-persistent-ripple::before,
.mat-mdc-unelevated-button .mat-mdc-button-persistent-ripple::before,
.mat-mdc-raised-button .mat-mdc-button-persistent-ripple::before,
.mat-mdc-outlined-button .mat-mdc-button-persistent-ripple::before,
.mat-tonal-button .mat-mdc-button-persistent-ripple::before {
  content: "";
  opacity: 0;
}
.mat-mdc-button .mdc-button__label,
.mat-mdc-button .mat-icon,
.mat-mdc-unelevated-button .mdc-button__label,
.mat-mdc-unelevated-button .mat-icon,
.mat-mdc-raised-button .mdc-button__label,
.mat-mdc-raised-button .mat-icon,
.mat-mdc-outlined-button .mdc-button__label,
.mat-mdc-outlined-button .mat-icon,
.mat-tonal-button .mdc-button__label,
.mat-tonal-button .mat-icon {
  z-index: 1;
  position: relative;
}
.mat-mdc-button .mat-focus-indicator,
.mat-mdc-unelevated-button .mat-focus-indicator,
.mat-mdc-raised-button .mat-focus-indicator,
.mat-mdc-outlined-button .mat-focus-indicator,
.mat-tonal-button .mat-focus-indicator {
  top: 0;
  left: 0;
  right: 0;
  bottom: 0;
  position: absolute;
  border-radius: inherit;
}
.mat-mdc-button:focus-visible > .mat-focus-indicator::before,
.mat-mdc-unelevated-button:focus-visible > .mat-focus-indicator::before,
.mat-mdc-raised-button:focus-visible > .mat-focus-indicator::before,
.mat-mdc-outlined-button:focus-visible > .mat-focus-indicator::before,
.mat-tonal-button:focus-visible > .mat-focus-indicator::before {
  content: "";
  border-radius: inherit;
}
.mat-mdc-button._mat-animation-noopable,
.mat-mdc-unelevated-button._mat-animation-noopable,
.mat-mdc-raised-button._mat-animation-noopable,
.mat-mdc-outlined-button._mat-animation-noopable,
.mat-tonal-button._mat-animation-noopable {
  transition: none !important;
  animation: none !important;
}
.mat-mdc-button > .mat-icon,
.mat-mdc-unelevated-button > .mat-icon,
.mat-mdc-raised-button > .mat-icon,
.mat-mdc-outlined-button > .mat-icon,
.mat-tonal-button > .mat-icon {
  display: inline-block;
  position: relative;
  vertical-align: top;
  font-size: 1.125rem;
  height: 1.125rem;
  width: 1.125rem;
}

.mat-mdc-outlined-button .mat-mdc-button-ripple,
.mat-mdc-outlined-button .mdc-button__ripple {
  top: -1px;
  left: -1px;
  bottom: -1px;
  right: -1px;
}

.mat-mdc-unelevated-button .mat-focus-indicator::before,
.mat-tonal-button .mat-focus-indicator::before,
.mat-mdc-raised-button .mat-focus-indicator::before {
  margin: calc(calc(var(--mat-focus-indicator-border-width, 3px) + 2px) * -1);
}

.mat-mdc-outlined-button .mat-focus-indicator::before {
  margin: calc(calc(var(--mat-focus-indicator-border-width, 3px) + 3px) * -1);
}

.mat-mdc-button-progress-indicator-container {
  position: absolute;
  inset-inline-start: 0;
  inset-block-start: 0;
  display: flex;
  align-items: center;
  justify-content: center;
  width: 100%;
  height: 100%;
  box-sizing: border-box;
}

.mat-mdc-button-progress-indicator-shown mat-icon,
.mat-mdc-button-progress-indicator-shown [matButtonIcon],
.mat-mdc-button-progress-indicator-shown .mdc-button__label {
  visibility: hidden;
}
`,`@media (forced-colors: active) {
  .mat-mdc-button:not(.mdc-button--outlined),
  .mat-mdc-unelevated-button:not(.mdc-button--outlined),
  .mat-mdc-raised-button:not(.mdc-button--outlined),
  .mat-mdc-outlined-button:not(.mdc-button--outlined),
  .mat-mdc-button-base.mat-tonal-button,
  .mat-mdc-icon-button.mat-mdc-icon-button,
  .mat-mdc-outlined-button .mdc-button__ripple {
    outline: solid 1px;
  }
}
`],encapsulation:2})}return t})();function UF(t){return t.hasAttribute("mat-raised-button")?"elevated":t.hasAttribute("mat-stroked-button")?"outlined":t.hasAttribute("mat-flat-button")?"filled":t.hasAttribute("mat-button")?"text":null}var Lu=(()=>{class t{static \u0275fac=function(i){return new(i||t)};static \u0275mod=M({type:t});static \u0275inj=I({imports:[Yr$1,ye$1]})}return t})();function zF(t,n){if(t&1){let e=Sm();L(0,"div",1)(1,"button",2),pe$1("click",function(){_l(e);let r=ht$1();return yl(r.action())}),Un(2),G()();}if(t&2){let e=ht$1();V(2),Xi$1(" ",e.data.action," ");}}var $F=["label"];function GF(t,n){}var WF=Math.pow(2,31)-1,Za=class{_overlayRef;instance;containerInstance;_afterDismissed=new b;_afterOpened=new b;_onAction=new b;_durationTimeoutId;_dismissedByAction=false;constructor(n,e){this._overlayRef=e,this.containerInstance=n,n._onExit.subscribe(()=>this._finishDismiss());}dismiss(){this._afterDismissed.closed||this.containerInstance.exit(),clearTimeout(this._durationTimeoutId);}dismissWithAction(){this._onAction.closed||(this._dismissedByAction=true,this._onAction.next(),this._onAction.complete(),this.dismiss()),clearTimeout(this._durationTimeoutId);}closeWithAction(){this.dismissWithAction();}_dismissAfter(n){this._durationTimeoutId=setTimeout(()=>this.dismiss(),Math.min(n,WF));}_open(){this._afterOpened.closed||(this._afterOpened.next(),this._afterOpened.complete());}_finishDismiss(){this._overlayRef.dispose(),this._onAction.closed||this._onAction.complete(),this._afterDismissed.next({dismissedByAction:this._dismissedByAction}),this._afterDismissed.complete(),this._dismissedByAction=false;}afterDismissed(){return this._afterDismissed}afterOpened(){return this.containerInstance._onEnter}onAction(){return this._onAction}},_0=new m$1("MatSnackBarData"),Xo=class{politeness="polite";announcementMessage="";viewContainerRef;duration=0;panelClass;direction;data=null;horizontalPosition="center";verticalPosition="bottom"},qF=(()=>{class t{static \u0275fac=function(i){return new(i||t)};static \u0275dir=C({type:t,selectors:[["","matSnackBarLabel",""]],hostAttrs:[1,"mat-mdc-snack-bar-label","mdc-snackbar__label"]})}return t})(),YF=(()=>{class t{static \u0275fac=function(i){return new(i||t)};static \u0275dir=C({type:t,selectors:[["","matSnackBarActions",""]],hostAttrs:[1,"mat-mdc-snack-bar-actions","mdc-snackbar__actions"]})}return t})(),ZF=(()=>{class t{static \u0275fac=function(i){return new(i||t)};static \u0275dir=C({type:t,selectors:[["","matSnackBarAction",""]],hostAttrs:[1,"mat-mdc-snack-bar-action","mdc-snackbar__action"]})}return t})(),y0=(()=>{class t{snackBarRef=d(Za);data=d(_0);action(){this.snackBarRef.dismissWithAction();}get hasAction(){return !!this.data.action}static \u0275fac=function(i){return new(i||t)};static \u0275cmp=Z$1({type:t,selectors:[["simple-snack-bar"]],hostAttrs:[1,"mat-mdc-simple-snack-bar"],exportAs:["matSnackBar"],decls:3,vars:2,consts:[["matSnackBarLabel",""],["matSnackBarActions",""],["matButton","","matSnackBarAction","",3,"click"]],template:function(i,r){i&1&&(L(0,"div",0),Un(1),G(),Ce$1(2,zF,3,1,"div",1)),i&2&&(V(),Xi$1(" ",r.data.message,`
`),V(),Ee(r.hasAction?2:-1));},dependencies:[v0,qF,YF,ZF],styles:[`.mat-mdc-simple-snack-bar {
  display: flex;
}
.mat-mdc-simple-snack-bar .mat-mdc-snack-bar-label {
  max-height: 50vh;
  overflow: auto;
}
`],encapsulation:2})}return t})(),Kg="_mat-snack-bar-enter",Xg="_mat-snack-bar-exit",QF=(()=>{class t extends er{_ngZone=d(w);_elementRef=d(T);_changeDetectorRef=d(Ie$1);_platform=d(he);_animationsDisabled=je();snackBarConfig=d(Xo);_document=d(S$1);_trackedModals=new Set;_enterFallback;_exitFallback;_injector=d(R);_announceDelay=150;_announceTimeoutId;_destroyed=false;_portalOutlet;_onAnnounce=new b;_onExit=new b;_onEnter=new b;_animationState="void";_live;_label;_role;_liveElementId=d(Ae$1).getId("mat-snack-bar-container-live-");constructor(){super();let e=this.snackBarConfig;e.politeness==="assertive"&&!e.announcementMessage?this._live="assertive":e.politeness==="off"?this._live="off":this._live="polite",this._platform.FIREFOX&&(this._live==="polite"&&(this._role="status"),this._live==="assertive"&&(this._role="alert"));}attachComponentPortal(e){this._assertNotAttached();let i=this._portalOutlet.attachComponentPortal(e);return this._afterPortalAttached(),i}attachTemplatePortal(e){this._assertNotAttached();let i=this._portalOutlet.attachTemplatePortal(e);return this._afterPortalAttached(),i}attachDomPortal=e=>{this._assertNotAttached();let i=this._portalOutlet.attachDomPortal(e);return this._afterPortalAttached(),i};onAnimationEnd(e){e===Xg?this._completeExit():e===Kg&&(clearTimeout(this._enterFallback),this._ngZone.run(()=>{this._onEnter.next(),this._onEnter.complete();}));}enter(){this._destroyed||(this._animationState="visible",this._changeDetectorRef.markForCheck(),this._changeDetectorRef.detectChanges(),this._screenReaderAnnounce(),this._animationsDisabled?qe$1(()=>{this._ngZone.run(()=>queueMicrotask(()=>this.onAnimationEnd(Kg)));},{injector:this._injector}):(clearTimeout(this._enterFallback),this._enterFallback=setTimeout(()=>{this._elementRef.nativeElement.classList.add("mat-snack-bar-fallback-visible"),this.onAnimationEnd(Kg);},200)));}exit(){return this._destroyed?k(void 0):(this._ngZone.run(()=>{this._animationState="hidden",this._changeDetectorRef.markForCheck(),this._elementRef.nativeElement.setAttribute("mat-exit",""),clearTimeout(this._announceTimeoutId),this._animationsDisabled?qe$1(()=>{this._ngZone.run(()=>queueMicrotask(()=>this.onAnimationEnd(Xg)));},{injector:this._injector}):(clearTimeout(this._exitFallback),this._exitFallback=setTimeout(()=>this.onAnimationEnd(Xg),200));}),this._onExit)}ngOnDestroy(){this._destroyed=true,this._clearFromModals(),this._completeExit();}_completeExit(){clearTimeout(this._exitFallback),queueMicrotask(()=>{this._onExit.next(),this._onExit.complete();});}_afterPortalAttached(){let e=this._elementRef.nativeElement,i=this.snackBarConfig.panelClass;i&&(Array.isArray(i)?i.forEach(s=>e.classList.add(s)):e.classList.add(i)),this._exposeToModals();let r=this._label.nativeElement,o="mdc-snackbar__label";r.classList.toggle(o,!r.querySelector(`.${o}`));}_exposeToModals(){let e=this._liveElementId,i=this._document.querySelectorAll('body > .cdk-overlay-container [aria-modal="true"]');for(let r=0;r<i.length;r++){let o=i[r],s=o.getAttribute("aria-owns");this._trackedModals.add(o),s?s.indexOf(e)===-1&&o.setAttribute("aria-owns",s+" "+e):o.setAttribute("aria-owns",e);}}_clearFromModals(){this._trackedModals.forEach(e=>{let i=e.getAttribute("aria-owns");if(i){let r=i.replace(this._liveElementId,"").trim();r.length>0?e.setAttribute("aria-owns",r):e.removeAttribute("aria-owns");}}),this._trackedModals.clear();}_assertNotAttached(){this._portalOutlet.hasAttached();}_screenReaderAnnounce(){this._announceTimeoutId||this._ngZone.runOutsideAngular(()=>{this._announceTimeoutId=setTimeout(()=>{if(this._destroyed)return;let e=this._elementRef.nativeElement,i=e.querySelector("[aria-hidden]"),r=e.querySelector("[aria-live]");if(i&&r){let o=null;this._platform.isBrowser&&document.activeElement instanceof HTMLElement&&i.contains(document.activeElement)&&(o=document.activeElement),i.removeAttribute("aria-hidden"),r.appendChild(i),o?.focus(),this._onAnnounce.next(),this._onAnnounce.complete();}},this._announceDelay);});}static \u0275fac=function(i){return new(i||t)};static \u0275cmp=Z$1({type:t,selectors:[["mat-snack-bar-container"]],viewQuery:function(i,r){if(i&1&&Ze(Zn,7)($F,7),i&2){let o;W$1(o=q())&&(r._portalOutlet=o.first),W$1(o=q())&&(r._label=o.first);}},hostAttrs:[1,"mdc-snackbar","mat-mdc-snack-bar-container"],hostVars:6,hostBindings:function(i,r){i&1&&pe$1("animationend",function(s){return r.onAnimationEnd(s.animationName)})("animationcancel",function(s){return r.onAnimationEnd(s.animationName)}),i&2&&H("mat-snack-bar-container-enter",r._animationState==="visible")("mat-snack-bar-container-exit",r._animationState==="hidden")("mat-snack-bar-container-animations-enabled",!r._animationsDisabled);},features:[re$1],decls:6,vars:3,consts:[["label",""],[1,"mdc-snackbar__surface","mat-mdc-snackbar-surface"],[1,"mat-mdc-snack-bar-label"],["aria-hidden","true"],["cdkPortalOutlet",""]],template:function(i,r){i&1&&(L(0,"div",1)(1,"div",2,0)(3,"div",3),dt$1(4,GF,0,0,"ng-template",4),G(),Fe$1(5,"div"),G()()),i&2&&(V(5),K("aria-live",r._live)("role",r._role)("id",r._liveElementId));},dependencies:[Zn],styles:[`@keyframes _mat-snack-bar-enter {
  from {
    transform: scale(0.8);
    opacity: 0;
  }
  to {
    transform: scale(1);
    opacity: 1;
  }
}
@keyframes _mat-snack-bar-exit {
  from {
    opacity: 1;
  }
  to {
    opacity: 0;
  }
}
.mat-mdc-snack-bar-container {
  display: flex;
  align-items: center;
  justify-content: center;
  box-sizing: border-box;
  -webkit-tap-highlight-color: rgba(0, 0, 0, 0);
  margin: 8px;
}
.mat-mdc-snack-bar-handset .mat-mdc-snack-bar-container {
  width: 100vw;
}

.mat-snack-bar-container-animations-enabled {
  opacity: 0;
}
.mat-snack-bar-container-animations-enabled.mat-snack-bar-fallback-visible {
  opacity: 1;
}
.mat-snack-bar-container-animations-enabled.mat-snack-bar-container-enter {
  animation: _mat-snack-bar-enter 150ms cubic-bezier(0, 0, 0.2, 1) forwards;
}
.mat-snack-bar-container-animations-enabled.mat-snack-bar-container-exit {
  animation: _mat-snack-bar-exit 75ms cubic-bezier(0.4, 0, 1, 1) forwards;
}

.mat-mdc-snackbar-surface {
  box-shadow: 0px 3px 5px -1px rgba(0, 0, 0, 0.2), 0px 6px 10px 0px rgba(0, 0, 0, 0.14), 0px 1px 18px 0px rgba(0, 0, 0, 0.12);
  display: flex;
  align-items: center;
  justify-content: flex-start;
  box-sizing: border-box;
  padding-left: 0;
  padding-right: 8px;
}
[dir=rtl] .mat-mdc-snackbar-surface {
  padding-right: 0;
  padding-left: 8px;
}
.mat-mdc-snack-bar-container .mat-mdc-snackbar-surface {
  min-width: 344px;
  max-width: 672px;
}
.mat-mdc-snack-bar-handset .mat-mdc-snackbar-surface {
  width: 100%;
  min-width: 0;
}
@media (forced-colors: active) {
  .mat-mdc-snackbar-surface {
    outline: solid 1px;
  }
}
.mat-mdc-snack-bar-container .mat-mdc-snackbar-surface {
  color: var(--mat-snack-bar-supporting-text-color, var(--mat-sys-inverse-on-surface));
  border-radius: var(--mat-snack-bar-container-shape, var(--mat-sys-corner-extra-small));
  background-color: var(--mat-snack-bar-container-color, var(--mat-sys-inverse-surface));
}

.mdc-snackbar__label {
  width: 100%;
  flex-grow: 1;
  box-sizing: border-box;
  margin: 0;
  padding: 14px 8px 14px 16px;
}
[dir=rtl] .mdc-snackbar__label {
  padding-left: 8px;
  padding-right: 16px;
}
.mat-mdc-snack-bar-container .mdc-snackbar__label {
  font-family: var(--mat-snack-bar-supporting-text-font, var(--mat-sys-body-medium-font));
  font-size: var(--mat-snack-bar-supporting-text-size, var(--mat-sys-body-medium-size));
  font-weight: var(--mat-snack-bar-supporting-text-weight, var(--mat-sys-body-medium-weight));
  line-height: var(--mat-snack-bar-supporting-text-line-height, var(--mat-sys-body-medium-line-height));
}

.mat-mdc-snack-bar-actions {
  display: flex;
  flex-shrink: 0;
  align-items: center;
  box-sizing: border-box;
}

.mat-mdc-snack-bar-handset,
.mat-mdc-snack-bar-container,
.mat-mdc-snack-bar-label {
  flex: 1 1 auto;
}

.mat-mdc-snack-bar-container .mat-mdc-button.mat-mdc-snack-bar-action:not(:disabled).mat-unthemed {
  color: var(--mat-snack-bar-button-color, var(--mat-sys-inverse-primary));
}
.mat-mdc-snack-bar-container .mat-mdc-button.mat-mdc-snack-bar-action:not(:disabled) {
  --mat-button-text-state-layer-color: currentColor;
  --mat-button-text-ripple-color: currentColor;
}
.mat-mdc-snack-bar-container .mat-mdc-button.mat-mdc-snack-bar-action:not(:disabled) .mat-ripple-element {
  opacity: 0.1;
}
`],encapsulation:2,changeDetection:1})}return t})(),KF=new m$1("mat-snack-bar-default-options",{providedIn:"root",factory:()=>new Xo}),XF=(()=>{class t{_live=d(Lg);_injector=d(R);_breakpointObserver=d(za);_parentSnackBar=d(t,{optional:true,skipSelf:true});_defaultConfig=d(KF);_animationsDisabled=je();_snackBarRefAtThisLevel=null;simpleSnackBarComponent=y0;snackBarContainerComponent=QF;handsetCssClass="mat-mdc-snack-bar-handset";get _openedSnackBarRef(){let e=this._parentSnackBar;return e?e._openedSnackBarRef:this._snackBarRefAtThisLevel}set _openedSnackBarRef(e){this._parentSnackBar?this._parentSnackBar._openedSnackBarRef=e:this._snackBarRefAtThisLevel=e;}openFromComponent(e,i){return this._attach(e,i)}openFromTemplate(e,i){return this._attach(e,i)}open(e,i="",r){let o=g(g({},this._defaultConfig),r);return o.data={message:e,action:i},o.announcementMessage===e&&(o.announcementMessage=void 0),this.openFromComponent(this.simpleSnackBarComponent,o)}dismiss(){this._openedSnackBarRef&&this._openedSnackBarRef.dismiss();}ngOnDestroy(){this._snackBarRefAtThisLevel&&this._snackBarRefAtThisLevel.dismiss();}_attachSnackBarContainer(e,i){let r=i&&i.viewContainerRef&&i.viewContainerRef.injector,o=R.create({parent:r||this._injector,providers:[{provide:Xo,useValue:i}]}),s=new wn(this.snackBarContainerComponent,i.viewContainerRef,o),a=e.attach(s);return a.instance.snackBarConfig=i,a.instance}_attach(e,i){let r=g(g(g({},new Xo),this._defaultConfig),i),o=this._createOverlay(r),s=this._attachSnackBarContainer(o,r),a=new Za(s,o);if(e instanceof St$1){let c=new Yn(e,null,{$implicit:r.data,snackBarRef:a});a.instance=s.attachTemplatePortal(c);}else {let c=this._createInjector(r,a),l=new wn(e,void 0,c),u=s.attachComponentPortal(l);a.instance=u.instance;}return this._breakpointObserver.observe(BE.HandsetPortrait).pipe(ge$1(o.detachments())).subscribe(c=>{o.overlayElement.classList.toggle(this.handsetCssClass,c.matches);}),r.announcementMessage&&s._onAnnounce.subscribe(()=>{this._live.announce(r.announcementMessage,r.politeness);}),this._animateSnackBar(a,r),this._openedSnackBarRef=a,this._openedSnackBarRef}_animateSnackBar(e,i){e.afterDismissed().subscribe(()=>{this._openedSnackBarRef==e&&(this._openedSnackBarRef=null),i.announcementMessage&&this._live.clear();}),i.duration&&i.duration>0&&e.afterOpened().subscribe(()=>e._dismissAfter(i.duration)),this._openedSnackBarRef?(this._openedSnackBarRef.afterDismissed().subscribe(()=>{e.containerInstance.enter();}),this._openedSnackBarRef.dismiss()):e.containerInstance.enter();}_createOverlay(e){let i=new tr$1;i.direction=e.direction;let r=nr$1(this._injector),o=e.direction==="rtl",s=e.horizontalPosition==="left"||e.horizontalPosition==="start"&&!o||e.horizontalPosition==="end"&&o,a=!s&&e.horizontalPosition!=="center";return s?r.left("0"):a?r.right("0"):r.centerHorizontally(),e.verticalPosition==="top"?r.top("0"):r.bottom("0"),i.positionStrategy=r,i.disableAnimations=this._animationsDisabled,ir$1(this._injector,i)}_createInjector(e,i){let r=e&&e.viewContainerRef&&e.viewContainerRef.injector;return R.create({parent:r||this._injector,providers:[{provide:Za,useValue:i},{provide:_0,useValue:e.data}]})}static \u0275fac=function(i){return new(i||t)};static \u0275prov=D({token:t,factory:t.\u0275fac})}return t})();var b0=(()=>{class t{static \u0275fac=function(i){return new(i||t)};static \u0275mod=M({type:t});static \u0275inj=I({providers:[XF],imports:[yi$1,Cn,Lu,y0,ye$1]})}return t})();var JF=["tooltip"],eP=20;var tP=new m$1("mat-tooltip-scroll-strategy",{providedIn:"root",factory:()=>{let t=d(R);return ()=>bu(t,{scrollThrottle:eP})}}),nP=new m$1("mat-tooltip-default-options",{providedIn:"root",factory:()=>({showDelay:0,hideDelay:0,touchendHideDelay:1500})});var D0="tooltip-panel",iP={passive:true},rP=8,oP=8,sP=24,aP=200,cP=(()=>{class t{_elementRef=d(T);_ngZone=d(w);_platform=d(he);_ariaDescriber=d(GE);_focusMonitor=d(En);_dir=d(Pt);_injector=d(R);_viewContainerRef=d(_t$1);_mediaMatcher=d(Qo);_document=d(S$1);_renderer=d(_e);_animationsDisabled=je();_defaultOptions=d(nP,{optional:true});_overlayRef=null;_tooltipInstance=null;_overlayPanelClass;_portal;_position="below";_positionAtOrigin=false;_disabled=false;_tooltipClass;_viewInitialized=false;_pointerExitEventsInitialized=false;_tooltipComponent=w0;_viewportMargin=8;_currentPosition;_cssClassPrefix="mat-mdc";_ariaDescriptionPending=false;_dirSubscribed=false;get position(){return this._position}set position(e){e!==this._position&&(this._position=e,this._overlayRef&&(this._updatePosition(this._overlayRef),this._tooltipInstance?.show(0),this._overlayRef.updatePosition()));}get positionAtOrigin(){return this._positionAtOrigin}set positionAtOrigin(e){this._positionAtOrigin=bi$1(e),this._detach(),this._overlayRef=null;}get disabled(){return this._disabled}set disabled(e){let i=bi$1(e);this._disabled!==i&&(this._disabled=i,i?this.hide(0):this._setupPointerEnterEventsIfNeeded(),this._syncAriaDescription(this.message));}get showDelay(){return this._showDelay}set showDelay(e){this._showDelay=_i$1(e);}_showDelay;get hideDelay(){return this._hideDelay}set hideDelay(e){this._hideDelay=_i$1(e),this._tooltipInstance&&(this._tooltipInstance._mouseLeaveHideDelay=this._hideDelay);}_hideDelay;touchGestures="auto";get message(){return this._message}set message(e){let i=this._message;this._message=e!=null?String(e).trim():"",!this._message&&this._isTooltipVisible()?this.hide(0):(this._setupPointerEnterEventsIfNeeded(),this._updateTooltipMessage()),this._syncAriaDescription(i);}_message="";get tooltipClass(){return this._tooltipClass}set tooltipClass(e){this._tooltipClass=e,this._tooltipInstance&&this._setTooltipClass(this._tooltipClass);}_eventCleanups=[];_touchstartTimeout=null;_destroyed=new b;_isDestroyed=false;constructor(){let e=this._defaultOptions;e&&(this._showDelay=e.showDelay,this._hideDelay=e.hideDelay,e.position&&(this.position=e.position),e.positionAtOrigin&&(this.positionAtOrigin=e.positionAtOrigin),e.touchGestures&&(this.touchGestures=e.touchGestures),e.tooltipClass&&(this.tooltipClass=e.tooltipClass)),this._viewportMargin=rP;}ngAfterViewInit(){this._viewInitialized=true,this._setupPointerEnterEventsIfNeeded(),this._focusMonitor.monitor(this._elementRef).pipe(ge$1(this._destroyed)).subscribe(e=>{e?e==="keyboard"&&this._ngZone.run(()=>this.show()):this._ngZone.run(()=>this.hide(0));});}ngOnDestroy(){let e=this._elementRef.nativeElement;this._touchstartTimeout&&clearTimeout(this._touchstartTimeout),this._overlayRef&&(this._overlayRef.dispose(),this._tooltipInstance=null),this._eventCleanups.forEach(i=>i()),this._eventCleanups.length=0,this._destroyed.next(),this._destroyed.complete(),this._isDestroyed=true,this._ariaDescriber.removeDescription(e,this.message,"tooltip"),this._focusMonitor.stopMonitoring(e);}show(e=this.showDelay,i){if(this.disabled||!this.message||this._isTooltipVisible()){this._tooltipInstance?._cancelPendingAnimations();return}let r=this._createOverlay(i);this._detach(),this._portal=this._portal||new wn(this._tooltipComponent,this._viewContainerRef);let o=this._tooltipInstance=r.attach(this._portal).instance;o._triggerElement=this._elementRef.nativeElement,o._mouseLeaveHideDelay=this._hideDelay,o.afterHidden().pipe(ge$1(this._destroyed)).subscribe(()=>this._detach()),this._setTooltipClass(this._tooltipClass),this._updateTooltipMessage(),o.show(e);}hide(e=this.hideDelay){let i=this._tooltipInstance;i&&(i.isVisible()?i.hide(e):(i._cancelPendingAnimations(),this._detach()));}toggle(e){this._isTooltipVisible()?this.hide():this.show(void 0,e);}_isTooltipVisible(){return !!this._tooltipInstance&&this._tooltipInstance.isVisible()}_createOverlay(e){if(this._overlayRef){let s=this._overlayRef.getConfig().positionStrategy;if((!this.positionAtOrigin||!e)&&s._origin instanceof T)return this._overlayRef;this._detach();}let i=this._injector.get(Ur$1).getAncestorScrollContainers(this._elementRef),r=`${this._cssClassPrefix}-${D0}`,o=wu(this._injector,this.positionAtOrigin?e||this._elementRef:this._elementRef).withTransformOriginOn(`.${this._cssClassPrefix}-tooltip`).withFlexibleDimensions(false).withViewportMargin(this._viewportMargin).withScrollableContainers(i).withPopoverLocation("global");return o.positionChanges.pipe(ge$1(this._destroyed)).subscribe(s=>{this._updateCurrentPositionClass(s.connectionPair),this._tooltipInstance&&s.scrollableViewProperties.isOverlayClipped&&this._tooltipInstance.isVisible()&&this._ngZone.run(()=>this.hide(0));}),this._overlayRef=ir$1(this._injector,{direction:this._dir,positionStrategy:o,panelClass:this._overlayPanelClass?[...this._overlayPanelClass,r]:r,scrollStrategy:this._injector.get(tP)(),disableAnimations:this._animationsDisabled,eventPredicate:this._overlayEventPredicate}),this._updatePosition(this._overlayRef),this._overlayRef.detachments().pipe(ge$1(this._destroyed)).subscribe(()=>this._detach()),this._overlayRef.outsidePointerEvents().pipe(ge$1(this._destroyed)).subscribe(()=>this._tooltipInstance?._handleBodyInteraction()),this._overlayRef.keydownEvents().pipe(ge$1(this._destroyed)).subscribe(s=>{s.preventDefault(),s.stopPropagation(),this._ngZone.run(()=>this.hide(0));}),this._defaultOptions?.disableTooltipInteractivity&&this._overlayRef.addPanelClass(`${this._cssClassPrefix}-tooltip-panel-non-interactive`),this._dirSubscribed||(this._dirSubscribed=true,this._dir.change.pipe(ge$1(this._destroyed)).subscribe(()=>{this._overlayRef&&this._updatePosition(this._overlayRef);})),this._overlayRef}_detach(){this._overlayRef&&this._overlayRef.hasAttached()&&this._overlayRef.detach(),this._tooltipInstance=null;}_updatePosition(e){let i=e.getConfig().positionStrategy,r=this._getOrigin(),o=this._getOverlayPosition();i.withPositions([this._addOffset(g(g({},r.main),o.main)),this._addOffset(g(g({},r.fallback),o.fallback))]);}_addOffset(e){let i=oP,r=!this._dir||this._dir.value=="ltr";return e.originY==="top"?e.offsetY=-i:e.originY==="bottom"?e.offsetY=i:e.originX==="start"?e.offsetX=r?-i:i:e.originX==="end"&&(e.offsetX=r?i:-i),e}_getOrigin(){let e=!this._dir||this._dir.value=="ltr",i=this.position,r;i=="above"||i=="below"?r={originX:"center",originY:i=="above"?"top":"bottom"}:i=="before"||i=="left"&&e||i=="right"&&!e?r={originX:"start",originY:"center"}:(i=="after"||i=="right"&&e||i=="left"&&!e)&&(r={originX:"end",originY:"center"});let{x:o,y:s}=this._invertPosition(r.originX,r.originY);return {main:r,fallback:{originX:o,originY:s}}}_getOverlayPosition(){let e=!this._dir||this._dir.value=="ltr",i=this.position,r;i=="above"?r={overlayX:"center",overlayY:"bottom"}:i=="below"?r={overlayX:"center",overlayY:"top"}:i=="before"||i=="left"&&e||i=="right"&&!e?r={overlayX:"end",overlayY:"center"}:(i=="after"||i=="right"&&e||i=="left"&&!e)&&(r={overlayX:"start",overlayY:"center"});let{x:o,y:s}=this._invertPosition(r.overlayX,r.overlayY);return {main:r,fallback:{overlayX:o,overlayY:s}}}_updateTooltipMessage(){this._tooltipInstance&&(this._tooltipInstance.message=this.message,this._tooltipInstance._markForCheck(),qe$1(()=>{this._tooltipInstance&&this._overlayRef.updatePosition();},{injector:this._injector}));}_setTooltipClass(e){this._tooltipInstance&&(this._tooltipInstance.tooltipClass=e instanceof Set?Array.from(e):e,this._tooltipInstance._markForCheck());}_invertPosition(e,i){return this.position==="above"||this.position==="below"?i==="top"?i="bottom":i==="bottom"&&(i="top"):e==="end"?e="start":e==="start"&&(e="end"),{x:e,y:i}}_updateCurrentPositionClass(e){let{overlayY:i,originX:r,originY:o}=e,s;if(i==="center"?this._dir&&this._dir.value==="rtl"?s=r==="end"?"left":"right":s=r==="start"?"left":"right":s=i==="bottom"&&o==="top"?"above":"below",s!==this._currentPosition){let a=this._overlayRef;if(a){let c=`${this._cssClassPrefix}-${D0}-`;a.removePanelClass(c+this._currentPosition),a.addPanelClass(c+s);}this._currentPosition=s;}}_setupPointerEnterEventsIfNeeded(){this._disabled||!this.message||!this._viewInitialized||this._eventCleanups.length||(this._isTouchPlatform()?this.touchGestures!=="off"&&(this._disableNativeGesturesIfNecessary(),this._addListener("touchstart",e=>{let i=e.targetTouches?.[0],r=i?{x:i.clientX,y:i.clientY}:void 0;this._setupPointerExitEventsIfNeeded(),this._touchstartTimeout&&clearTimeout(this._touchstartTimeout);let o=500;this._touchstartTimeout=setTimeout(()=>{this._touchstartTimeout=null,this.show(void 0,r);},this._defaultOptions?.touchLongPressShowDelay??o);})):this._addListener("mouseenter",e=>{this._setupPointerExitEventsIfNeeded();let i;e.x!==void 0&&e.y!==void 0&&(i=e),this.show(void 0,i);}));}_setupPointerExitEventsIfNeeded(){if(!this._pointerExitEventsInitialized){if(this._pointerExitEventsInitialized=true,!this._isTouchPlatform())this._addListener("mouseleave",e=>{let i=e.relatedTarget;(!i||!this._overlayRef?.overlayElement.contains(i))&&this.hide();}),this._addListener("wheel",e=>{if(this._isTooltipVisible()){let i=this._document.elementFromPoint(e.clientX,e.clientY),r=this._elementRef.nativeElement;i!==r&&!r.contains(i)&&this.hide();}});else if(this.touchGestures!=="off"){this._disableNativeGesturesIfNecessary();let e=()=>{this._touchstartTimeout&&clearTimeout(this._touchstartTimeout),this.hide(this._defaultOptions?.touchendHideDelay);};this._addListener("touchend",e),this._addListener("touchcancel",e);}}}_addListener(e,i){this._eventCleanups.push(this._renderer.listen(this._elementRef.nativeElement,e,i,iP));}_isTouchPlatform(){let e=this._defaultOptions?.detectHoverCapability;return typeof e=="function"?!e():this._platform.IOS||this._platform.ANDROID?true:this._platform.isBrowser?!!e&&this._mediaMatcher.matchMedia("(any-hover: none)").matches:false}_disableNativeGesturesIfNecessary(){let e=this.touchGestures;if(e!=="off"){let i=this._elementRef.nativeElement,r=i.style;(e==="on"||i.nodeName!=="INPUT"&&i.nodeName!=="TEXTAREA")&&(r.userSelect=r.msUserSelect=r.webkitUserSelect=r.MozUserSelect="none"),(e==="on"||!i.draggable)&&(r.webkitUserDrag="none"),r.touchAction="none",r.webkitTapHighlightColor="transparent";}}_syncAriaDescription(e){this._ariaDescriptionPending||(this._ariaDescriptionPending=true,this._ariaDescriber.removeDescription(this._elementRef.nativeElement,e,"tooltip"),this._isDestroyed||qe$1({write:()=>{this._ariaDescriptionPending=false,this.message&&!this.disabled&&this._ariaDescriber.describe(this._elementRef.nativeElement,this.message,"tooltip");}},{injector:this._injector}));}_overlayEventPredicate=e=>e.type==="keydown"?this._isTooltipVisible()&&e.keyCode===27&&!Qn(e):true;static \u0275fac=function(i){return new(i||t)};static \u0275dir=C({type:t,selectors:[["","matTooltip",""]],hostAttrs:[1,"mat-mdc-tooltip-trigger"],hostVars:2,hostBindings:function(i,r){i&2&&H("mat-mdc-tooltip-disabled",r.disabled);},inputs:{position:[0,"matTooltipPosition","position"],positionAtOrigin:[0,"matTooltipPositionAtOrigin","positionAtOrigin"],disabled:[0,"matTooltipDisabled","disabled"],showDelay:[0,"matTooltipShowDelay","showDelay"],hideDelay:[0,"matTooltipHideDelay","hideDelay"],touchGestures:[0,"matTooltipTouchGestures","touchGestures"],message:[0,"matTooltip","message"],tooltipClass:[0,"matTooltipClass","tooltipClass"]},exportAs:["matTooltip"]})}return t})(),w0=(()=>{class t{_changeDetectorRef=d(Ie$1);_elementRef=d(T);_isMultiline=false;message;tooltipClass;_showTimeoutId;_hideTimeoutId;_triggerElement;_mouseLeaveHideDelay;_animationsDisabled=je();_tooltip;_closeOnInteraction=false;_isVisible=false;_onHide=new b;_showAnimation="mat-mdc-tooltip-show";_hideAnimation="mat-mdc-tooltip-hide";show(e){this._hideTimeoutId!=null&&clearTimeout(this._hideTimeoutId),this._showTimeoutId=setTimeout(()=>{this._toggleVisibility(true),this._showTimeoutId=void 0;},e);}hide(e){this._showTimeoutId!=null&&clearTimeout(this._showTimeoutId),this._hideTimeoutId=setTimeout(()=>{this._toggleVisibility(false),this._hideTimeoutId=void 0;},e);}afterHidden(){return this._onHide}isVisible(){return this._isVisible}ngOnDestroy(){this._cancelPendingAnimations(),this._onHide.complete(),this._triggerElement=null;}_handleBodyInteraction(){this._closeOnInteraction&&this.hide(0);}_markForCheck(){this._changeDetectorRef.markForCheck();}_handleMouseLeave({relatedTarget:e}){(!e||!this._triggerElement.contains(e))&&(this.isVisible()?this.hide(this._mouseLeaveHideDelay):this._finalizeAnimation(false));}_onShow(){this._isMultiline=this._isTooltipMultiline(),this._markForCheck();}_isTooltipMultiline(){let e=this._elementRef.nativeElement.getBoundingClientRect();return e.height>sP&&e.width>=aP}_handleAnimationEnd({animationName:e}){(e===this._showAnimation||e===this._hideAnimation)&&this._finalizeAnimation(e===this._showAnimation);}_cancelPendingAnimations(){this._showTimeoutId!=null&&clearTimeout(this._showTimeoutId),this._hideTimeoutId!=null&&clearTimeout(this._hideTimeoutId),this._showTimeoutId=this._hideTimeoutId=void 0;}_finalizeAnimation(e){e?this._closeOnInteraction=true:this.isVisible()||this._onHide.next();}_toggleVisibility(e){let i=this._tooltip.nativeElement,r=this._showAnimation,o=this._hideAnimation;if(i.classList.remove(e?o:r),i.classList.add(e?r:o),this._isVisible!==e&&(this._isVisible=e,this._changeDetectorRef.markForCheck()),e&&!this._animationsDisabled&&typeof getComputedStyle=="function"){let s=getComputedStyle(i);(s.getPropertyValue("animation-duration")==="0s"||s.getPropertyValue("animation-name")==="none")&&(this._animationsDisabled=true);}e&&this._onShow(),this._animationsDisabled&&(i.classList.add("_mat-animation-noopable"),this._finalizeAnimation(e));}static \u0275fac=function(i){return new(i||t)};static \u0275cmp=Z$1({type:t,selectors:[["mat-tooltip-component"]],viewQuery:function(i,r){if(i&1&&Ze(JF,7),i&2){let o;W$1(o=q())&&(r._tooltip=o.first);}},hostAttrs:["aria-hidden","true"],hostBindings:function(i,r){i&1&&pe$1("mouseleave",function(s){return r._handleMouseLeave(s)});},decls:4,vars:5,consts:[["tooltip",""],[1,"mdc-tooltip","mat-mdc-tooltip",3,"animationend"],[1,"mat-mdc-tooltip-surface","mdc-tooltip__surface"]],template:function(i,r){i&1&&(Ye(0,"div",1,0),wd("animationend",function(s){return r._handleAnimationEnd(s)}),Ye(2,"div",2),Un(3),st$1()()),i&2&&(Ht$1(r.tooltipClass),H("mdc-tooltip--multiline",r._isMultiline),V(3),Fo(r.message));},styles:[`.mat-mdc-tooltip {
  position: relative;
  transform: scale(0);
  display: inline-flex;
}
.mat-mdc-tooltip::before {
  content: "";
  top: 0;
  right: 0;
  bottom: 0;
  left: 0;
  z-index: -1;
  position: absolute;
}
.mat-mdc-tooltip-panel-below .mat-mdc-tooltip::before {
  top: -8px;
}
.mat-mdc-tooltip-panel-above .mat-mdc-tooltip::before {
  bottom: -8px;
}
.mat-mdc-tooltip-panel-right .mat-mdc-tooltip::before {
  left: -8px;
}
.mat-mdc-tooltip-panel-left .mat-mdc-tooltip::before {
  right: -8px;
}
.mat-mdc-tooltip._mat-animation-noopable {
  animation: none;
  transform: scale(1);
}

.mat-mdc-tooltip-surface {
  word-break: normal;
  overflow-wrap: anywhere;
  padding: 4px 8px;
  min-width: 40px;
  max-width: 200px;
  min-height: 24px;
  max-height: 40vh;
  box-sizing: border-box;
  overflow: hidden;
  text-align: center;
  will-change: transform, opacity;
  background-color: var(--mat-tooltip-container-color, var(--mat-sys-inverse-surface));
  color: var(--mat-tooltip-supporting-text-color, var(--mat-sys-inverse-on-surface));
  border-radius: var(--mat-tooltip-container-shape, var(--mat-sys-corner-extra-small));
  font-family: var(--mat-tooltip-supporting-text-font, var(--mat-sys-body-small-font));
  font-size: var(--mat-tooltip-supporting-text-size, var(--mat-sys-body-small-size));
  font-weight: var(--mat-tooltip-supporting-text-weight, var(--mat-sys-body-small-weight));
  line-height: var(--mat-tooltip-supporting-text-line-height, var(--mat-sys-body-small-line-height));
  letter-spacing: var(--mat-tooltip-supporting-text-tracking, var(--mat-sys-body-small-tracking));
}
.mat-mdc-tooltip-surface::before {
  position: absolute;
  box-sizing: border-box;
  width: 100%;
  height: 100%;
  top: 0;
  left: 0;
  border: 1px solid transparent;
  border-radius: inherit;
  content: "";
  pointer-events: none;
}
.mdc-tooltip--multiline .mat-mdc-tooltip-surface {
  text-align: left;
}
[dir=rtl] .mdc-tooltip--multiline .mat-mdc-tooltip-surface {
  text-align: right;
}

.mat-mdc-tooltip-panel {
  line-height: normal;
}
.mat-mdc-tooltip-panel.mat-mdc-tooltip-panel-non-interactive {
  pointer-events: none;
}

@keyframes mat-mdc-tooltip-show {
  0% {
    opacity: 0;
    transform: scale(0.8);
  }
  100% {
    opacity: 1;
    transform: scale(1);
  }
}
@keyframes mat-mdc-tooltip-hide {
  0% {
    opacity: 1;
    transform: scale(1);
  }
  100% {
    opacity: 0;
    transform: scale(0.8);
  }
}
.mat-mdc-tooltip-show {
  animation: mat-mdc-tooltip-show 150ms cubic-bezier(0, 0, 0.2, 1) forwards;
}

.mat-mdc-tooltip-hide {
  animation: mat-mdc-tooltip-hide 75ms cubic-bezier(0.4, 0, 1, 1) forwards;
}
`],encapsulation:2})}return t})();var C0=(()=>{class t{static \u0275fac=function(i){return new(i||t)};static \u0275mod=M({type:t});static \u0275inj=I({imports:[$a,yi$1,ye$1,Fa]})}return t})();var Vu=(()=>{class t{isErrorState(e,i){return !!(e&&e.invalid&&(e.touched||i&&i.submitted))}static \u0275fac=function(i){return new(i||t)};static \u0275prov=D({token:t,factory:t.\u0275fac})}return t})();var ju=class{_defaultMatcher;ngControl;_parentFormGroup;_parentForm;_stateChanges;errorState=false;matcher;constructor(n,e,i,r,o){this._defaultMatcher=n,this.ngControl=e,this._parentFormGroup=i,this._parentForm=r,this._stateChanges=o;}updateErrorState(){let n=this.errorState,e=this._parentFormGroup||this._parentForm,i=this.matcher||this._defaultMatcher,r=this.ngControl?this.ngControl.control:null,o=i?.isErrorState(r,e)??false;o!==n&&(this.errorState=o,this._stateChanges.next());}};var lP=["*"],E0=(()=>{class t{labelPosition="after";static \u0275fac=function(i){return new(i||t)};static \u0275cmp=Z$1({type:t,selectors:[["div","mat-internal-form-field",""]],hostAttrs:[1,"mdc-form-field","mat-internal-form-field"],hostVars:2,hostBindings:function(i,r){i&2&&H("mdc-form-field--align-end",r.labelPosition==="before");},inputs:{labelPosition:"labelPosition"},ngContentSelectors:lP,decls:1,vars:0,template:function(i,r){i&1&&(Pe$1(),X$1(0));},styles:[`.mat-internal-form-field {
  -moz-osx-font-smoothing: grayscale;
  -webkit-font-smoothing: antialiased;
  display: inline-flex;
  align-items: center;
  vertical-align: middle;
}
.mat-internal-form-field > label {
  margin-left: 0;
  margin-right: auto;
  padding-left: 4px;
  padding-right: 0;
  order: 0;
}
[dir=rtl] .mat-internal-form-field > label {
  margin-left: auto;
  margin-right: 0;
  padding-left: 0;
  padding-right: 4px;
}

.mdc-form-field--align-end > label {
  margin-left: auto;
  margin-right: 0;
  padding-left: 0;
  padding-right: 4px;
  order: -1;
}
[dir=rtl] .mdc-form-field--align-end .mdc-form-field--align-end label {
  margin-left: 0;
  margin-right: auto;
  padding-left: 4px;
  padding-right: 0;
}
`],encapsulation:2})}return t})();var Jg=class{_box;_destroyed=new b;_resizeSubject=new b;_resizeObserver;_elementObservables=new Map;constructor(n){this._box=n,typeof ResizeObserver<"u"&&(this._resizeObserver=new ResizeObserver(e=>this._resizeSubject.next(e)));}observe(n){return this._elementObservables.has(n)||this._elementObservables.set(n,new J(e=>{let i=this._resizeSubject.subscribe(e);return this._resizeObserver?.observe(n,{box:this._box}),()=>{this._resizeObserver?.unobserve(n),i.unsubscribe(),this._elementObservables.delete(n);}}).pipe(ue(e=>e.some(i=>i.target===n)),Qc({bufferSize:1,refCount:true}),ge$1(this._destroyed))),this._elementObservables.get(n)}destroy(){this._destroyed.next(),this._destroyed.complete(),this._resizeSubject.complete(),this._elementObservables.clear();}},x0=(()=>{class t{_cleanupErrorListener;_observers=new Map;_ngZone=d(w);constructor(){}ngOnDestroy(){for(let[,e]of this._observers)e.destroy();this._observers.clear(),this._cleanupErrorListener?.();}observe(e,i){let r=i?.box||"content-box";return this._observers.has(r)||this._observers.set(r,new Jg(r)),this._observers.get(r).observe(e)}static \u0275fac=function(i){return new(i||t)};static \u0275prov=D({token:t,factory:t.\u0275fac})}return t})();var dP=["notch"],uP=["*"],I0=["iconPrefixContainer"],S0=["textPrefixContainer"],M0=["iconSuffixContainer"],T0=["textSuffixContainer"],fP=["textField"],hP=["*",[["mat-label"]],[["","matPrefix",""],["","matIconPrefix",""]],[["","matTextPrefix",""]],[["","matTextSuffix",""]],[["","matSuffix",""],["","matIconSuffix",""]],[["mat-error"],["","matError",""]],[["mat-hint",3,"align","end"]],[["mat-hint","align","end"]]],pP=["*","mat-label","[matPrefix], [matIconPrefix]","[matTextPrefix]","[matTextSuffix]","[matSuffix], [matIconSuffix]","mat-error, [matError]","mat-hint:not([align='end'])","mat-hint[align='end']"];function mP(t,n){t&1&&Fe$1(0,"span",21);}function gP(t,n){if(t&1&&(L(0,"label",20),X$1(1,1),Ce$1(2,mP,1,0,"span",21),G()),t&2){let e=ht$1(2);He("floating",e._shouldLabelFloat())("monitorResize",e._hasOutline())("id",e._labelId),K("for",e._control.disableAutomaticLabeling?null:e._control.id),V(2),Ee(!e.hideRequiredMarker&&e._control.required?2:-1);}}function vP(t,n){if(t&1&&Ce$1(0,gP,3,5,"label",20),t&2){let e=ht$1();Ee(e._hasFloatingLabel()?0:-1);}}function _P(t,n){t&1&&Fe$1(0,"div",7);}function yP(t,n){}function bP(t,n){if(t&1&&dt$1(0,yP,0,0,"ng-template",13),t&2){ht$1(2);let e=Ki$1(1);He("ngTemplateOutlet",e);}}function DP(t,n){if(t&1&&(L(0,"div",9),Ce$1(1,bP,1,1,null,13),G()),t&2){let e=ht$1();He("matFormFieldNotchedOutlineOpen",e._shouldLabelFloat()),V(),Ee(e._forceDisplayInfixLabel()?-1:1);}}function wP(t,n){t&1&&(L(0,"div",10,2),X$1(2,2),G());}function CP(t,n){t&1&&(L(0,"div",11,3),X$1(2,3),G());}function EP(t,n){}function xP(t,n){if(t&1&&dt$1(0,EP,0,0,"ng-template",13),t&2){ht$1();let e=Ki$1(1);He("ngTemplateOutlet",e);}}function IP(t,n){t&1&&(L(0,"div",14,4),X$1(2,4),G());}function SP(t,n){t&1&&(L(0,"div",15,5),X$1(2,5),G());}function MP(t,n){t&1&&Fe$1(0,"div",16);}function TP(t,n){t&1&&(L(0,"div",18),X$1(1,6),G());}function kP(t,n){if(t&1&&(L(0,"mat-hint",22),Un(1),G()),t&2){let e=ht$1(2);He("id",e._hintLabelId),V(),Fo(e.hintLabel);}}function RP(t,n){if(t&1&&(L(0,"div",19),Ce$1(1,kP,2,2,"mat-hint",22),X$1(2,7),Fe$1(3,"div",23),X$1(4,8),G()),t&2){let e=ht$1();V(),Ee(e.hintLabel?1:-1);}}var Hu=(()=>{class t{static \u0275fac=function(i){return new(i||t)};static \u0275dir=C({type:t,selectors:[["mat-label"]]})}return t})(),P0=new m$1("MatError"),L0=(()=>{class t{id=d(Ae$1).getId("mat-mdc-error-");static \u0275fac=function(i){return new(i||t)};static \u0275dir=C({type:t,selectors:[["mat-error"],["","matError",""]],hostAttrs:[1,"mat-mdc-form-field-error","mat-mdc-form-field-bottom-align"],hostVars:1,hostBindings:function(i,r){i&2&&yt$1("id",r.id);},inputs:{id:"id"},features:[fe$1([{provide:P0,useExisting:t}])]})}return t})(),Uu=(()=>{class t{align="start";id=d(Ae$1).getId("mat-mdc-hint-");static \u0275fac=function(i){return new(i||t)};static \u0275dir=C({type:t,selectors:[["mat-hint"]],hostAttrs:[1,"mat-mdc-form-field-hint","mat-mdc-form-field-bottom-align"],hostVars:4,hostBindings:function(i,r){i&2&&(yt$1("id",r.id),K("align",null),H("mat-mdc-form-field-hint-end",r.align==="end"));},inputs:{align:"align",id:"id"}})}return t})(),AP=new m$1("MatPrefix");var NP=new m$1("MatSuffix");var V0=new m$1("FloatingLabelParent"),k0=(()=>{class t{_elementRef=d(T);get floating(){return this._floating}set floating(e){this._floating=e,this.monitorResize&&this._handleResize();}_floating=false;get monitorResize(){return this._monitorResize}set monitorResize(e){this._monitorResize=e,this._monitorResize?this._subscribeToResize():this._resizeSubscription.unsubscribe();}_monitorResize=false;_resizeObserver=d(x0);_ngZone=d(w);_parent=d(V0);_resizeSubscription=new de;ngOnDestroy(){this._resizeSubscription.unsubscribe();}getWidth(){return OP(this._elementRef.nativeElement)}get element(){return this._elementRef.nativeElement}_handleResize(){setTimeout(()=>this._parent._handleLabelResized());}_subscribeToResize(){this._resizeSubscription.unsubscribe(),this._ngZone.runOutsideAngular(()=>{this._resizeSubscription=this._resizeObserver.observe(this._elementRef.nativeElement,{box:"border-box"}).subscribe(()=>this._handleResize());});}static \u0275fac=function(i){return new(i||t)};static \u0275dir=C({type:t,selectors:[["label","matFormFieldFloatingLabel",""]],hostAttrs:[1,"mdc-floating-label","mat-mdc-floating-label"],hostVars:2,hostBindings:function(i,r){i&2&&H("mdc-floating-label--float-above",r.floating);},inputs:{floating:"floating",monitorResize:"monitorResize"}})}return t})();function OP(t){let n=t;if(n.offsetParent!==null)return n.scrollWidth;let e=n.cloneNode(true);e.style.setProperty("position","absolute"),e.style.setProperty("transform","translate(-9999px, -9999px)"),document.documentElement.appendChild(e);let i=e.scrollWidth;return e.remove(),i}var R0="mdc-line-ripple--active",Bu="mdc-line-ripple--deactivating",A0=(()=>{class t{_elementRef=d(T);_cleanupTransitionEnd;constructor(){let e=d(w),i=d(_e);e.runOutsideAngular(()=>{this._cleanupTransitionEnd=i.listen(this._elementRef.nativeElement,"transitionend",this._handleTransitionEnd);});}activate(){let e=this._elementRef.nativeElement.classList;e.remove(Bu),e.add(R0);}deactivate(){this._elementRef.nativeElement.classList.add(Bu);}_handleTransitionEnd=e=>{let i=this._elementRef.nativeElement.classList,r=i.contains(Bu);e.propertyName==="opacity"&&r&&i.remove(R0,Bu);};ngOnDestroy(){this._cleanupTransitionEnd();}static \u0275fac=function(i){return new(i||t)};static \u0275dir=C({type:t,selectors:[["div","matFormFieldLineRipple",""]],hostAttrs:[1,"mdc-line-ripple"]})}return t})(),N0=(()=>{class t{_elementRef=d(T);_ngZone=d(w);open=false;_notch;ngAfterViewInit(){let e=this._elementRef.nativeElement,i=e.querySelector(".mdc-floating-label");i?(e.classList.add("mdc-notched-outline--upgraded"),typeof requestAnimationFrame=="function"&&(i.style.transitionDuration="0s",this._ngZone.runOutsideAngular(()=>{requestAnimationFrame(()=>i.style.transitionDuration="");}))):e.classList.add("mdc-notched-outline--no-label");}_setNotchWidth(e){let i=this._notch.nativeElement;!this.open||!e?i.style.width="":i.style.width=`calc(${e}px * var(--mat-mdc-form-field-floating-label-scale, 0.75) + 9px)`;}_setMaxWidth(e){this._notch.nativeElement.style.setProperty("--mat-form-field-notch-max-width",`calc(100% - ${e}px)`);}static \u0275fac=function(i){return new(i||t)};static \u0275cmp=Z$1({type:t,selectors:[["div","matFormFieldNotchedOutline",""]],viewQuery:function(i,r){if(i&1&&Ze(dP,5),i&2){let o;W$1(o=q())&&(r._notch=o.first);}},hostAttrs:[1,"mdc-notched-outline"],hostVars:2,hostBindings:function(i,r){i&2&&H("mdc-notched-outline--notched",r.open);},inputs:{open:[0,"matFormFieldNotchedOutlineOpen","open"]},ngContentSelectors:uP,decls:5,vars:0,consts:[["notch",""],[1,"mat-mdc-notch-piece","mdc-notched-outline__leading"],[1,"mat-mdc-notch-piece","mdc-notched-outline__notch"],[1,"mat-mdc-notch-piece","mdc-notched-outline__trailing"]],template:function(i,r){i&1&&(Pe$1(),At(0,"div",1),Ye(1,"div",2,0),X$1(3),st$1(),At(4,"div",3));},encapsulation:2})}return t})(),ev=(()=>{class t{value=null;stateChanges;id;placeholder;ngControl=null;focused=false;empty=false;shouldLabelFloat=false;required=false;disabled=false;errorState=false;controlType;autofilled;userAriaDescribedBy;disableAutomaticLabeling;describedByIds;static \u0275fac=function(i){return new(i||t)};static \u0275dir=C({type:t})}return t})();var tv=new m$1("MatFormField"),FP=new m$1("MAT_FORM_FIELD_DEFAULT_OPTIONS"),O0="fill",PP="auto",F0="fixed",LP="translateY(-50%)",nv=(()=>{class t{_elementRef=d(T);_changeDetectorRef=d(Ie$1);_platform=d(he);_idGenerator=d(Ae$1);_ngZone=d(w);_defaults=d(FP,{optional:true});_currentDirection;_textField;_iconPrefixContainer;_textPrefixContainer;_iconSuffixContainer;_textSuffixContainer;_floatingLabel;_notchedOutline;_lineRipple;_iconPrefixContainerSignal=va("iconPrefixContainer");_textPrefixContainerSignal=va("textPrefixContainer");_iconSuffixContainerSignal=va("iconSuffixContainer");_textSuffixContainerSignal=va("textSuffixContainer");_prefixSuffixContainers=bt(()=>[this._iconPrefixContainerSignal(),this._textPrefixContainerSignal(),this._iconSuffixContainerSignal(),this._textSuffixContainerSignal()].map(e=>e?.nativeElement).filter(e=>e!==void 0));_formFieldControl;_prefixChildren;_suffixChildren;_errorChildren;_hintChildren;_labelChild=Ow(Hu);get hideRequiredMarker(){return this._hideRequiredMarker}set hideRequiredMarker(e){this._hideRequiredMarker=bi$1(e);}_hideRequiredMarker=false;color="primary";get floatLabel(){return this._floatLabel||this._defaults?.floatLabel||PP}set floatLabel(e){e!==this._floatLabel&&(this._floatLabel=e,this._changeDetectorRef.markForCheck());}_floatLabel;get appearance(){return this._appearanceSignal()}set appearance(e){let i=e||this._defaults?.appearance||O0;this._appearanceSignal.set(i);}_appearanceSignal=ie(O0);get subscriptSizing(){return this._subscriptSizing||this._defaults?.subscriptSizing||F0}set subscriptSizing(e){this._subscriptSizing=e||this._defaults?.subscriptSizing||F0;}_subscriptSizing=null;get hintLabel(){return this._hintLabel}set hintLabel(e){this._hintLabel=e,this._processHints();}_hintLabel="";_hasIconPrefix=false;_hasTextPrefix=false;_hasIconSuffix=false;_hasTextSuffix=false;_labelId=this._idGenerator.getId("mat-mdc-form-field-label-");_hintLabelId=this._idGenerator.getId("mat-mdc-hint-");_describedByIds;get _control(){return this._explicitFormFieldControl||this._formFieldControl}set _control(e){this._explicitFormFieldControl=e;}_destroyed=new b;_isFocused=null;_explicitFormFieldControl;_previousControl=null;_previousControlValidatorFn=null;_stateChanges;_valueChanges;_describedByChanges;_outlineLabelOffsetResizeObserver=null;_animationsDisabled=je();constructor(){let e=this._defaults,i=d(Pt);e&&(e.appearance&&(this.appearance=e.appearance),this._hideRequiredMarker=!!e?.hideRequiredMarker,e.color&&(this.color=e.color)),un$1(()=>this._currentDirection=i.valueSignal()),this._syncOutlineLabelOffset();}ngAfterViewInit(){this._updateFocusState(),this._animationsDisabled||this._ngZone.runOutsideAngular(()=>{setTimeout(()=>{this._elementRef.nativeElement.classList.add("mat-form-field-animations-enabled");},300);}),this._changeDetectorRef.detectChanges();}ngAfterContentInit(){this._assertFormFieldControl(),this._initializeSubscript(),this._initializePrefixAndSuffix();}ngAfterContentChecked(){this._assertFormFieldControl(),this._control!==this._previousControl&&(this._initializeControl(this._previousControl),this._control.ngControl&&this._control.ngControl.control&&(this._previousControlValidatorFn=this._control.ngControl.control.validator),this._previousControl=this._control),this._control.ngControl&&this._control.ngControl.control&&this._control.ngControl.control.validator!==this._previousControlValidatorFn&&this._changeDetectorRef.markForCheck();}ngOnDestroy(){this._outlineLabelOffsetResizeObserver?.disconnect(),this._stateChanges?.unsubscribe(),this._valueChanges?.unsubscribe(),this._describedByChanges?.unsubscribe(),this._destroyed.next(),this._destroyed.complete();}getLabelId=bt(()=>this._hasFloatingLabel()?this._labelId:null);getConnectedOverlayOrigin(){return this._textField||this._elementRef}_animateAndLockLabel(){this._hasFloatingLabel()&&(this.floatLabel="always");}_initializeControl(e){let i=this._control,r="mat-mdc-form-field-type-";e&&this._elementRef.nativeElement.classList.remove(r+e.controlType),i.controlType&&this._elementRef.nativeElement.classList.add(r+i.controlType),this._stateChanges?.unsubscribe(),this._stateChanges=i.stateChanges.subscribe(()=>{this._updateFocusState(),this._changeDetectorRef.markForCheck();}),this._describedByChanges?.unsubscribe(),this._describedByChanges=i.stateChanges.pipe(Xe([void 0,void 0]),oe(()=>[i.errorState,i.userAriaDescribedBy]),Zc(),ue(([[o,s],[a,c]])=>o!==a||s!==c)).subscribe(()=>this._syncDescribedByIds()),this._valueChanges?.unsubscribe(),i.ngControl&&i.ngControl.valueChanges&&(this._valueChanges=i.ngControl.valueChanges.pipe(ge$1(this._destroyed)).subscribe(()=>this._changeDetectorRef.markForCheck()));}_checkPrefixAndSuffixTypes(){this._hasIconPrefix=!!this._prefixChildren.find(e=>!e._isText),this._hasTextPrefix=!!this._prefixChildren.find(e=>e._isText),this._hasIconSuffix=!!this._suffixChildren.find(e=>!e._isText),this._hasTextSuffix=!!this._suffixChildren.find(e=>e._isText);}_initializePrefixAndSuffix(){this._checkPrefixAndSuffixTypes(),Rn(this._prefixChildren.changes,this._suffixChildren.changes).subscribe(()=>{this._checkPrefixAndSuffixTypes(),this._changeDetectorRef.markForCheck();});}_initializeSubscript(){this._hintChildren.changes.subscribe(()=>{this._processHints(),this._changeDetectorRef.markForCheck();}),this._errorChildren.changes.subscribe(()=>{this._syncDescribedByIds(),this._changeDetectorRef.markForCheck();}),this._validateHints(),this._syncDescribedByIds();}_assertFormFieldControl(){this._control;}_updateFocusState(){let e=this._control.focused;e&&!this._isFocused?(this._isFocused=true,this._lineRipple?.activate()):!e&&(this._isFocused||this._isFocused===null)&&(this._isFocused=false,this._lineRipple?.deactivate()),this._elementRef.nativeElement.classList.toggle("mat-focused",e),this._textField?.nativeElement.classList.toggle("mdc-text-field--focused",e);}_syncOutlineLabelOffset(){Bw({earlyRead:()=>{if(this._appearanceSignal()!=="outline")return this._outlineLabelOffsetResizeObserver?.disconnect(),null;if(globalThis.ResizeObserver){this._outlineLabelOffsetResizeObserver||=new globalThis.ResizeObserver(()=>{this._writeOutlinedLabelStyles(this._getOutlinedLabelOffset());});for(let e of this._prefixSuffixContainers())this._outlineLabelOffsetResizeObserver.observe(e,{box:"border-box"});}return this._getOutlinedLabelOffset()},write:e=>this._writeOutlinedLabelStyles(e())});}_shouldAlwaysFloat(){return this.floatLabel==="always"}_hasOutline(){return this.appearance==="outline"}_forceDisplayInfixLabel(){return !this._platform.isBrowser&&this._prefixChildren.length&&!this._shouldLabelFloat()}_hasFloatingLabel=bt(()=>!!this._labelChild());_shouldLabelFloat(){return this._hasFloatingLabel()?this._control.shouldLabelFloat||this._shouldAlwaysFloat():false}_shouldForward(e){let i=this._control?this._control.ngControl:null;return i&&i[e]}_getSubscriptMessageType(){return this._errorChildren&&this._errorChildren.length>0&&this._control.errorState?"error":"hint"}_handleLabelResized(){this._refreshOutlineNotchWidth();}_refreshOutlineNotchWidth(){!this._hasOutline()||!this._floatingLabel||!this._shouldLabelFloat()?this._notchedOutline?._setNotchWidth(0):this._notchedOutline?._setNotchWidth(this._floatingLabel.getWidth());}_processHints(){this._validateHints(),this._syncDescribedByIds();}_validateHints(){this._hintChildren;}_syncDescribedByIds(){if(this._control){let e=[];if(this._control.userAriaDescribedBy&&typeof this._control.userAriaDescribedBy=="string"&&e.push(...this._control.userAriaDescribedBy.split(" ")),this._getSubscriptMessageType()==="hint"){let o=this._hintChildren?this._hintChildren.find(a=>a.align==="start"):null,s=this._hintChildren?this._hintChildren.find(a=>a.align==="end"):null;o?e.push(o.id):this._hintLabel&&e.push(this._hintLabelId),s&&e.push(s.id);}else this._errorChildren&&e.push(...this._errorChildren.map(o=>o.id));let i=this._control.describedByIds,r;if(i){let o=this._describedByIds||e;r=e.concat(i.filter(s=>s&&!o.includes(s)));}else r=e;this._control.setDescribedByIds(r),this._describedByIds=e;}}_getOutlinedLabelOffset(){if(!this._hasOutline()||!this._floatingLabel)return null;if(!this._iconPrefixContainer&&!this._textPrefixContainer)return ["",null];if(!this._isAttachedToDom())return null;let e=this._iconPrefixContainer?.nativeElement,i=this._textPrefixContainer?.nativeElement,r=this._iconSuffixContainer?.nativeElement,o=this._textSuffixContainer?.nativeElement,s=e?.getBoundingClientRect().width??0,a=i?.getBoundingClientRect().width??0,c=r?.getBoundingClientRect().width??0,l=o?.getBoundingClientRect().width??0,u=this._currentDirection==="rtl"?"-1":"1",f=`${s+a}px`,p=`calc(${u} * (${f} + var(--mat-mdc-form-field-label-offset-x, 0px)))`,v=`var(--mat-mdc-form-field-label-transform, ${LP} translateX(${p}))`,_=s+a+c+l;return [v,_]}_writeOutlinedLabelStyles(e){if(e!==null){let[i,r]=e;this._floatingLabel&&(this._floatingLabel.element.style.transform=i),r!==null&&this._notchedOutline?._setMaxWidth(r);}}_isAttachedToDom(){let e=this._elementRef.nativeElement;if(e.getRootNode){let i=e.getRootNode();return i&&i!==e}return document.documentElement.contains(e)}static \u0275fac=function(i){return new(i||t)};static \u0275cmp=Z$1({type:t,selectors:[["mat-form-field"]],contentQueries:function(i,r,o){if(i&1&&(Cd(o,r._labelChild,Hu,5),Nt(o,ev,5)(o,AP,5)(o,NP,5)(o,P0,5)(o,Uu,5)),i&2){xd();let s;W$1(s=q())&&(r._formFieldControl=s.first),W$1(s=q())&&(r._prefixChildren=s),W$1(s=q())&&(r._suffixChildren=s),W$1(s=q())&&(r._errorChildren=s),W$1(s=q())&&(r._hintChildren=s);}},viewQuery:function(i,r){if(i&1&&(Ed(r._iconPrefixContainerSignal,I0,5)(r._textPrefixContainerSignal,S0,5)(r._iconSuffixContainerSignal,M0,5)(r._textSuffixContainerSignal,T0,5),Ze(fP,5)(I0,5)(S0,5)(M0,5)(T0,5)(k0,5)(N0,5)(A0,5)),i&2){xd(4);let o;W$1(o=q())&&(r._textField=o.first),W$1(o=q())&&(r._iconPrefixContainer=o.first),W$1(o=q())&&(r._textPrefixContainer=o.first),W$1(o=q())&&(r._iconSuffixContainer=o.first),W$1(o=q())&&(r._textSuffixContainer=o.first),W$1(o=q())&&(r._floatingLabel=o.first),W$1(o=q())&&(r._notchedOutline=o.first),W$1(o=q())&&(r._lineRipple=o.first);}},hostAttrs:[1,"mat-mdc-form-field"],hostVars:38,hostBindings:function(i,r){i&2&&H("mat-mdc-form-field-label-always-float",r._shouldAlwaysFloat())("mat-mdc-form-field-has-icon-prefix",r._hasIconPrefix)("mat-mdc-form-field-has-icon-suffix",r._hasIconSuffix)("mat-form-field-invalid",r._control.errorState)("mat-form-field-disabled",r._control.disabled)("mat-form-field-autofilled",r._control.autofilled)("mat-form-field-appearance-fill",r.appearance=="fill")("mat-form-field-appearance-outline",r.appearance=="outline")("mat-form-field-hide-placeholder",r._hasFloatingLabel()&&!r._shouldLabelFloat())("mat-primary",r.color!=="accent"&&r.color!=="warn")("mat-accent",r.color==="accent")("mat-warn",r.color==="warn")("ng-untouched",r._shouldForward("untouched"))("ng-touched",r._shouldForward("touched"))("ng-pristine",r._shouldForward("pristine"))("ng-dirty",r._shouldForward("dirty"))("ng-valid",r._shouldForward("valid"))("ng-invalid",r._shouldForward("invalid"))("ng-pending",r._shouldForward("pending"));},inputs:{hideRequiredMarker:"hideRequiredMarker",color:"color",floatLabel:"floatLabel",appearance:"appearance",subscriptSizing:"subscriptSizing",hintLabel:"hintLabel"},exportAs:["matFormField"],features:[fe$1([{provide:tv,useExisting:t},{provide:V0,useExisting:t}])],ngContentSelectors:pP,decls:18,vars:21,consts:[["labelTemplate",""],["textField",""],["iconPrefixContainer",""],["textPrefixContainer",""],["textSuffixContainer",""],["iconSuffixContainer",""],[1,"mat-mdc-text-field-wrapper","mdc-text-field",3,"click"],[1,"mat-mdc-form-field-focus-overlay"],[1,"mat-mdc-form-field-flex"],["matFormFieldNotchedOutline","",3,"matFormFieldNotchedOutlineOpen"],[1,"mat-mdc-form-field-icon-prefix"],[1,"mat-mdc-form-field-text-prefix"],[1,"mat-mdc-form-field-infix"],[3,"ngTemplateOutlet"],[1,"mat-mdc-form-field-text-suffix"],[1,"mat-mdc-form-field-icon-suffix"],["matFormFieldLineRipple",""],["aria-atomic","true","aria-live","polite",1,"mat-mdc-form-field-subscript-wrapper","mat-mdc-form-field-bottom-align"],[1,"mat-mdc-form-field-error-wrapper"],[1,"mat-mdc-form-field-hint-wrapper"],["matFormFieldFloatingLabel","",3,"floating","monitorResize","id"],["aria-hidden","true",1,"mat-mdc-form-field-required-marker","mdc-floating-label--required"],[3,"id"],[1,"mat-mdc-form-field-hint-spacer"]],template:function(i,r){if(i&1&&(Pe$1(hP),dt$1(0,vP,1,1,"ng-template",null,0,ma),L(2,"div",6,1),pe$1("click",function(s){return r._control.onContainerClick(s)}),Ce$1(4,_P,1,0,"div",7),L(5,"div",8),Ce$1(6,DP,2,2,"div",9),Ce$1(7,wP,3,0,"div",10),Ce$1(8,CP,3,0,"div",11),L(9,"div",12),Ce$1(10,xP,1,1,null,13),X$1(11),G(),Ce$1(12,IP,3,0,"div",14),Ce$1(13,SP,3,0,"div",15),G(),Ce$1(14,MP,1,0,"div",16),G(),L(15,"div",17),Ce$1(16,TP,2,0,"div",18)(17,RP,5,1,"div",19),G()),i&2){let o;V(2),H("mdc-text-field--filled",!r._hasOutline())("mdc-text-field--outlined",r._hasOutline())("mdc-text-field--no-label",!r._hasFloatingLabel())("mdc-text-field--disabled",r._control.disabled)("mdc-text-field--invalid",r._control.errorState),V(2),Ee(!r._hasOutline()&&!r._control.disabled?4:-1),V(2),Ee(r._hasOutline()?6:-1),V(),Ee(r._hasIconPrefix?7:-1),V(),Ee(r._hasTextPrefix?8:-1),V(2),Ee(!r._hasOutline()||r._forceDisplayInfixLabel()?10:-1),V(2),Ee(r._hasTextSuffix?12:-1),V(),Ee(r._hasIconSuffix?13:-1),V(),Ee(r._hasOutline()?-1:14),V(),H("mat-mdc-form-field-subscript-dynamic-size",r.subscriptSizing==="dynamic");let s=r._getSubscriptMessageType();V(),Ee((o=s)==="error"?16:o==="hint"?17:-1);}},dependencies:[k0,N0,ya,A0,Uu],styles:[`.mdc-text-field {
  display: inline-flex;
  align-items: baseline;
  padding: 0 16px;
  position: relative;
  box-sizing: border-box;
  overflow: hidden;
  will-change: opacity, transform, color;
  border-top-left-radius: 4px;
  border-top-right-radius: 4px;
  border-bottom-right-radius: 0;
  border-bottom-left-radius: 0;
}

.mdc-text-field__input {
  width: 100%;
  min-width: 0;
  border: none;
  border-radius: 0;
  background: none;
  padding: 0;
  -moz-appearance: none;
  -webkit-appearance: none;
  height: 28px;
}
.mdc-text-field__input::-webkit-calendar-picker-indicator, .mdc-text-field__input::-webkit-search-cancel-button {
  display: none;
}
.mdc-text-field__input::-ms-clear {
  display: none;
}
.mdc-text-field__input:focus {
  outline: none;
}
.mdc-text-field__input:invalid {
  box-shadow: none;
}
.mdc-text-field__input::placeholder {
  opacity: 0;
}
.mdc-text-field__input::-moz-placeholder {
  opacity: 0;
}
.mdc-text-field__input::-webkit-input-placeholder {
  opacity: 0;
}
.mdc-text-field__input:-ms-input-placeholder {
  opacity: 0;
}
.mdc-text-field--no-label .mdc-text-field__input::placeholder, .mdc-text-field--focused .mdc-text-field__input::placeholder {
  opacity: 1;
}
.mdc-text-field--no-label .mdc-text-field__input::-moz-placeholder, .mdc-text-field--focused .mdc-text-field__input::-moz-placeholder {
  opacity: 1;
}
.mdc-text-field--no-label .mdc-text-field__input::-webkit-input-placeholder, .mdc-text-field--focused .mdc-text-field__input::-webkit-input-placeholder {
  opacity: 1;
}
.mdc-text-field--no-label .mdc-text-field__input:-ms-input-placeholder, .mdc-text-field--focused .mdc-text-field__input:-ms-input-placeholder {
  opacity: 1;
}
.mdc-text-field--disabled:not(.mdc-text-field--no-label) .mdc-text-field__input.mat-mdc-input-disabled-interactive::placeholder {
  opacity: 0;
}
.mdc-text-field--disabled:not(.mdc-text-field--no-label) .mdc-text-field__input.mat-mdc-input-disabled-interactive::-moz-placeholder {
  opacity: 0;
}
.mdc-text-field--disabled:not(.mdc-text-field--no-label) .mdc-text-field__input.mat-mdc-input-disabled-interactive::-webkit-input-placeholder {
  opacity: 0;
}
.mdc-text-field--disabled:not(.mdc-text-field--no-label) .mdc-text-field__input.mat-mdc-input-disabled-interactive:-ms-input-placeholder {
  opacity: 0;
}
.mdc-text-field--outlined .mdc-text-field__input, .mdc-text-field--filled.mdc-text-field--no-label .mdc-text-field__input {
  height: 100%;
}
.mdc-text-field--outlined .mdc-text-field__input {
  display: flex;
  border: none !important;
  background-color: transparent;
}
.mdc-text-field--disabled .mdc-text-field__input {
  pointer-events: auto;
}
.mdc-text-field--filled:not(.mdc-text-field--disabled) .mdc-text-field__input {
  color: var(--mat-form-field-filled-input-text-color, var(--mat-sys-on-surface));
  caret-color: var(--mat-form-field-filled-caret-color, var(--mat-sys-primary));
}
.mdc-text-field--filled:not(.mdc-text-field--disabled) .mdc-text-field__input::placeholder {
  color: var(--mat-form-field-filled-input-text-placeholder-color, var(--mat-sys-on-surface-variant));
}
.mdc-text-field--filled:not(.mdc-text-field--disabled) .mdc-text-field__input::-moz-placeholder {
  color: var(--mat-form-field-filled-input-text-placeholder-color, var(--mat-sys-on-surface-variant));
}
.mdc-text-field--filled:not(.mdc-text-field--disabled) .mdc-text-field__input::-webkit-input-placeholder {
  color: var(--mat-form-field-filled-input-text-placeholder-color, var(--mat-sys-on-surface-variant));
}
.mdc-text-field--filled:not(.mdc-text-field--disabled) .mdc-text-field__input:-ms-input-placeholder {
  color: var(--mat-form-field-filled-input-text-placeholder-color, var(--mat-sys-on-surface-variant));
}
.mdc-text-field--outlined:not(.mdc-text-field--disabled) .mdc-text-field__input {
  color: var(--mat-form-field-outlined-input-text-color, var(--mat-sys-on-surface));
  caret-color: var(--mat-form-field-outlined-caret-color, var(--mat-sys-primary));
}
.mdc-text-field--outlined:not(.mdc-text-field--disabled) .mdc-text-field__input::placeholder {
  color: var(--mat-form-field-outlined-input-text-placeholder-color, var(--mat-sys-on-surface-variant));
}
.mdc-text-field--outlined:not(.mdc-text-field--disabled) .mdc-text-field__input::-moz-placeholder {
  color: var(--mat-form-field-outlined-input-text-placeholder-color, var(--mat-sys-on-surface-variant));
}
.mdc-text-field--outlined:not(.mdc-text-field--disabled) .mdc-text-field__input::-webkit-input-placeholder {
  color: var(--mat-form-field-outlined-input-text-placeholder-color, var(--mat-sys-on-surface-variant));
}
.mdc-text-field--outlined:not(.mdc-text-field--disabled) .mdc-text-field__input:-ms-input-placeholder {
  color: var(--mat-form-field-outlined-input-text-placeholder-color, var(--mat-sys-on-surface-variant));
}
.mdc-text-field--filled.mdc-text-field--invalid:not(.mdc-text-field--disabled) .mdc-text-field__input {
  caret-color: var(--mat-form-field-filled-error-caret-color, var(--mat-sys-error));
}
.mdc-text-field--outlined.mdc-text-field--invalid:not(.mdc-text-field--disabled) .mdc-text-field__input {
  caret-color: var(--mat-form-field-outlined-error-caret-color, var(--mat-sys-error));
}
.mdc-text-field--filled.mdc-text-field--disabled .mdc-text-field__input {
  color: var(--mat-form-field-filled-disabled-input-text-color, color-mix(in srgb, var(--mat-sys-on-surface) 38%, transparent));
}
.mdc-text-field--outlined.mdc-text-field--disabled .mdc-text-field__input {
  color: var(--mat-form-field-outlined-disabled-input-text-color, color-mix(in srgb, var(--mat-sys-on-surface) 38%, transparent));
}
@media (forced-colors: active) {
  .mdc-text-field--disabled .mdc-text-field__input {
    background-color: Window;
  }
}

.mdc-text-field--filled {
  height: 56px;
  border-bottom-right-radius: 0;
  border-bottom-left-radius: 0;
  border-top-left-radius: var(--mat-form-field-filled-container-shape, var(--mat-sys-corner-extra-small));
  border-top-right-radius: var(--mat-form-field-filled-container-shape, var(--mat-sys-corner-extra-small));
}
.mdc-text-field--filled:not(.mdc-text-field--disabled) {
  background-color: var(--mat-form-field-filled-container-color, var(--mat-sys-surface-variant));
}
.mdc-text-field--filled.mdc-text-field--disabled {
  background-color: var(--mat-form-field-filled-disabled-container-color, color-mix(in srgb, var(--mat-sys-on-surface) 4%, transparent));
}

.mdc-text-field--outlined {
  height: 56px;
  overflow: visible;
  padding-right: max(16px, var(--mat-form-field-outlined-container-shape, var(--mat-sys-corner-extra-small)));
  padding-left: max(16px, var(--mat-form-field-outlined-container-shape, var(--mat-sys-corner-extra-small)) + 4px);
}
[dir=rtl] .mdc-text-field--outlined {
  padding-right: max(16px, var(--mat-form-field-outlined-container-shape, var(--mat-sys-corner-extra-small)) + 4px);
  padding-left: max(16px, var(--mat-form-field-outlined-container-shape, var(--mat-sys-corner-extra-small)));
}

.mdc-floating-label {
  position: absolute;
  left: 0;
  transform-origin: left top;
  line-height: 1.15rem;
  text-align: left;
  text-overflow: ellipsis;
  white-space: nowrap;
  cursor: text;
  overflow: hidden;
  will-change: transform;
}
[dir=rtl] .mdc-floating-label {
  right: 0;
  left: auto;
  transform-origin: right top;
  text-align: right;
}
.mdc-text-field .mdc-floating-label {
  top: 50%;
  transform: translateY(-50%);
  pointer-events: none;
}
.mdc-notched-outline .mdc-floating-label {
  display: inline-block;
  position: relative;
  max-width: 100%;
}
.mdc-text-field--outlined .mdc-floating-label {
  left: 4px;
  right: auto;
}
[dir=rtl] .mdc-text-field--outlined .mdc-floating-label {
  left: auto;
  right: 4px;
}
.mdc-text-field--filled .mdc-floating-label {
  left: 16px;
  right: auto;
}
[dir=rtl] .mdc-text-field--filled .mdc-floating-label {
  left: auto;
  right: 16px;
}
.mdc-text-field--disabled .mdc-floating-label {
  cursor: default;
}
@media (forced-colors: active) {
  .mdc-text-field--disabled .mdc-floating-label {
    z-index: 1;
  }
}
.mdc-text-field--filled.mdc-text-field--no-label .mdc-floating-label {
  display: none;
}
.mdc-text-field--filled:not(.mdc-text-field--disabled) .mdc-floating-label {
  color: var(--mat-form-field-filled-label-text-color, var(--mat-sys-on-surface-variant));
}
.mdc-text-field--filled:not(.mdc-text-field--disabled).mdc-text-field--focused .mdc-floating-label {
  color: var(--mat-form-field-filled-focus-label-text-color, var(--mat-sys-primary));
}
.mdc-text-field--filled:not(.mdc-text-field--disabled):not(.mdc-text-field--focused):hover .mdc-floating-label {
  color: var(--mat-form-field-filled-hover-label-text-color, var(--mat-sys-on-surface-variant));
}
.mdc-text-field--filled.mdc-text-field--disabled .mdc-floating-label {
  color: var(--mat-form-field-filled-disabled-label-text-color, color-mix(in srgb, var(--mat-sys-on-surface) 38%, transparent));
}
.mdc-text-field--filled:not(.mdc-text-field--disabled).mdc-text-field--invalid .mdc-floating-label {
  color: var(--mat-form-field-filled-error-label-text-color, var(--mat-sys-error));
}
.mdc-text-field--filled:not(.mdc-text-field--disabled).mdc-text-field--invalid.mdc-text-field--focused .mdc-floating-label {
  color: var(--mat-form-field-filled-error-focus-label-text-color, var(--mat-sys-error));
}
.mdc-text-field--filled:not(.mdc-text-field--disabled).mdc-text-field--invalid:not(.mdc-text-field--disabled):hover .mdc-floating-label {
  color: var(--mat-form-field-filled-error-hover-label-text-color, var(--mat-sys-on-error-container));
}
.mdc-text-field--filled .mdc-floating-label {
  font-family: var(--mat-form-field-filled-label-text-font, var(--mat-sys-body-large-font));
  font-size: var(--mat-form-field-filled-label-text-size, var(--mat-sys-body-large-size));
  font-weight: var(--mat-form-field-filled-label-text-weight, var(--mat-sys-body-large-weight));
  letter-spacing: var(--mat-form-field-filled-label-text-tracking, var(--mat-sys-body-large-tracking));
}
.mdc-text-field--outlined:not(.mdc-text-field--disabled) .mdc-floating-label {
  color: var(--mat-form-field-outlined-label-text-color, var(--mat-sys-on-surface-variant));
}
.mdc-text-field--outlined:not(.mdc-text-field--disabled).mdc-text-field--focused .mdc-floating-label {
  color: var(--mat-form-field-outlined-focus-label-text-color, var(--mat-sys-primary));
}
.mdc-text-field--outlined:not(.mdc-text-field--disabled):not(.mdc-text-field--focused):hover .mdc-floating-label {
  color: var(--mat-form-field-outlined-hover-label-text-color, var(--mat-sys-on-surface));
}
.mdc-text-field--outlined.mdc-text-field--disabled .mdc-floating-label {
  color: var(--mat-form-field-outlined-disabled-label-text-color, color-mix(in srgb, var(--mat-sys-on-surface) 38%, transparent));
}
.mdc-text-field--outlined:not(.mdc-text-field--disabled).mdc-text-field--invalid .mdc-floating-label {
  color: var(--mat-form-field-outlined-error-label-text-color, var(--mat-sys-error));
}
.mdc-text-field--outlined:not(.mdc-text-field--disabled).mdc-text-field--invalid.mdc-text-field--focused .mdc-floating-label {
  color: var(--mat-form-field-outlined-error-focus-label-text-color, var(--mat-sys-error));
}
.mdc-text-field--outlined:not(.mdc-text-field--disabled).mdc-text-field--invalid:not(.mdc-text-field--disabled):hover .mdc-floating-label {
  color: var(--mat-form-field-outlined-error-hover-label-text-color, var(--mat-sys-on-error-container));
}
.mdc-text-field--outlined .mdc-floating-label {
  font-family: var(--mat-form-field-outlined-label-text-font, var(--mat-sys-body-large-font));
  font-size: var(--mat-form-field-outlined-label-text-size, var(--mat-sys-body-large-size));
  font-weight: var(--mat-form-field-outlined-label-text-weight, var(--mat-sys-body-large-weight));
  letter-spacing: var(--mat-form-field-outlined-label-text-tracking, var(--mat-sys-body-large-tracking));
}

.mdc-floating-label--float-above {
  cursor: auto;
  transform: translateY(-106%) scale(0.75);
}
.mdc-text-field--filled .mdc-floating-label--float-above {
  transform: translateY(-106%) scale(0.75);
}
.mdc-text-field--outlined .mdc-floating-label--float-above {
  transform: translateY(-37.25px) scale(1);
  font-size: 0.75rem;
}
.mdc-notched-outline .mdc-floating-label--float-above {
  text-overflow: clip;
}
.mdc-notched-outline--upgraded .mdc-floating-label--float-above {
  max-width: 133.3333333333%;
}
.mdc-text-field--outlined.mdc-notched-outline--upgraded .mdc-floating-label--float-above, .mdc-text-field--outlined .mdc-notched-outline--upgraded .mdc-floating-label--float-above {
  transform: translateY(-34.75px) scale(0.75);
}
.mdc-text-field--outlined.mdc-notched-outline--upgraded .mdc-floating-label--float-above, .mdc-text-field--outlined .mdc-notched-outline--upgraded .mdc-floating-label--float-above {
  font-size: 1rem;
}

.mdc-floating-label--required:not(.mdc-floating-label--hide-required-marker)::after {
  margin-left: 1px;
  margin-right: 0;
  content: "*";
}
[dir=rtl] .mdc-floating-label--required:not(.mdc-floating-label--hide-required-marker)::after {
  margin-left: 0;
  margin-right: 1px;
}

.mdc-notched-outline {
  display: flex;
  position: absolute;
  top: 0;
  right: 0;
  left: 0;
  box-sizing: border-box;
  width: 100%;
  max-width: 100%;
  height: 100%;
  text-align: left;
  pointer-events: none;
}
[dir=rtl] .mdc-notched-outline {
  text-align: right;
}
.mdc-text-field--outlined .mdc-notched-outline {
  z-index: 1;
}

.mat-mdc-notch-piece {
  box-sizing: border-box;
  height: 100%;
  pointer-events: none;
  border: none;
  border-top: 1px solid;
  border-bottom: 1px solid;
}
.mdc-text-field--focused .mat-mdc-notch-piece {
  border-width: 2px;
}
.mdc-text-field--outlined:not(.mdc-text-field--disabled) .mat-mdc-notch-piece {
  border-color: var(--mat-form-field-outlined-outline-color, var(--mat-sys-outline));
  border-width: var(--mat-form-field-outlined-outline-width, 1px);
}
.mdc-text-field--outlined:not(.mdc-text-field--disabled):not(.mdc-text-field--focused):hover .mat-mdc-notch-piece {
  border-color: var(--mat-form-field-outlined-hover-outline-color, var(--mat-sys-on-surface));
}
.mdc-text-field--outlined:not(.mdc-text-field--disabled).mdc-text-field--focused .mat-mdc-notch-piece {
  border-color: var(--mat-form-field-outlined-focus-outline-color, var(--mat-sys-primary));
}
.mdc-text-field--outlined.mdc-text-field--disabled .mat-mdc-notch-piece {
  border-color: var(--mat-form-field-outlined-disabled-outline-color, color-mix(in srgb, var(--mat-sys-on-surface) 12%, transparent));
}
.mdc-text-field--outlined:not(.mdc-text-field--disabled).mdc-text-field--invalid .mat-mdc-notch-piece {
  border-color: var(--mat-form-field-outlined-error-outline-color, var(--mat-sys-error));
}
.mdc-text-field--outlined:not(.mdc-text-field--disabled).mdc-text-field--invalid:not(.mdc-text-field--focused):hover .mdc-notched-outline .mat-mdc-notch-piece {
  border-color: var(--mat-form-field-outlined-error-hover-outline-color, var(--mat-sys-on-error-container));
}
.mdc-text-field--outlined:not(.mdc-text-field--disabled).mdc-text-field--invalid.mdc-text-field--focused .mat-mdc-notch-piece {
  border-color: var(--mat-form-field-outlined-error-focus-outline-color, var(--mat-sys-error));
}
.mdc-text-field--outlined:not(.mdc-text-field--disabled).mdc-text-field--focused .mdc-notched-outline .mat-mdc-notch-piece {
  border-width: var(--mat-form-field-outlined-focus-outline-width, 2px);
}

.mdc-notched-outline__leading {
  border-left: 1px solid;
  border-right: none;
  border-top-right-radius: 0;
  border-bottom-right-radius: 0;
  border-top-left-radius: var(--mat-form-field-outlined-container-shape, var(--mat-sys-corner-extra-small));
  border-bottom-left-radius: var(--mat-form-field-outlined-container-shape, var(--mat-sys-corner-extra-small));
}
.mdc-text-field--outlined .mdc-notched-outline .mdc-notched-outline__leading {
  width: max(12px, var(--mat-form-field-outlined-container-shape, var(--mat-sys-corner-extra-small)));
}
[dir=rtl] .mdc-notched-outline__leading {
  border-left: none;
  border-right: 1px solid;
  border-bottom-left-radius: 0;
  border-top-left-radius: 0;
  border-top-right-radius: var(--mat-form-field-outlined-container-shape, var(--mat-sys-corner-extra-small));
  border-bottom-right-radius: var(--mat-form-field-outlined-container-shape, var(--mat-sys-corner-extra-small));
}

.mdc-notched-outline__trailing {
  flex-grow: 1;
  border-left: none;
  border-right: 1px solid;
  border-top-left-radius: 0;
  border-bottom-left-radius: 0;
  border-top-right-radius: var(--mat-form-field-outlined-container-shape, var(--mat-sys-corner-extra-small));
  border-bottom-right-radius: var(--mat-form-field-outlined-container-shape, var(--mat-sys-corner-extra-small));
}
[dir=rtl] .mdc-notched-outline__trailing {
  border-left: 1px solid;
  border-right: none;
  border-top-right-radius: 0;
  border-bottom-right-radius: 0;
  border-top-left-radius: var(--mat-form-field-outlined-container-shape, var(--mat-sys-corner-extra-small));
  border-bottom-left-radius: var(--mat-form-field-outlined-container-shape, var(--mat-sys-corner-extra-small));
}

.mdc-notched-outline__notch {
  flex: 0 0 auto;
  width: auto;
}
.mdc-text-field--outlined .mdc-notched-outline .mdc-notched-outline__notch {
  max-width: min(var(--mat-form-field-notch-max-width, 100%), calc(100% - max(12px, var(--mat-form-field-outlined-container-shape, var(--mat-sys-corner-extra-small))) * 2));
}
.mdc-text-field--outlined .mdc-notched-outline--notched .mdc-notched-outline__notch {
  max-width: min(100%, calc(100% - max(12px, var(--mat-form-field-outlined-container-shape, var(--mat-sys-corner-extra-small))) * 2));
}
.mdc-text-field--outlined .mdc-notched-outline--notched .mdc-notched-outline__notch {
  padding-top: 1px;
}
.mdc-text-field--focused.mdc-text-field--outlined .mdc-notched-outline--notched .mdc-notched-outline__notch {
  padding-top: 2px;
}
.mdc-notched-outline--notched .mdc-notched-outline__notch {
  padding-left: 0;
  padding-right: 8px;
  border-top: none;
}
[dir=rtl] .mdc-notched-outline--notched .mdc-notched-outline__notch {
  padding-left: 8px;
  padding-right: 0;
}
.mdc-notched-outline--no-label .mdc-notched-outline__notch {
  display: none;
}

.mdc-line-ripple::before, .mdc-line-ripple::after {
  position: absolute;
  bottom: 0;
  left: 0;
  width: 100%;
  border-bottom-style: solid;
  content: "";
}
.mdc-line-ripple::before {
  z-index: 1;
  border-bottom-width: var(--mat-form-field-filled-active-indicator-height, 1px);
}
.mdc-text-field--filled:not(.mdc-text-field--disabled) .mdc-line-ripple::before {
  border-bottom-color: var(--mat-form-field-filled-active-indicator-color, var(--mat-sys-on-surface-variant));
}
.mdc-text-field--filled:not(.mdc-text-field--disabled):not(.mdc-text-field--focused):hover .mdc-line-ripple::before {
  border-bottom-color: var(--mat-form-field-filled-hover-active-indicator-color, var(--mat-sys-on-surface));
}
.mdc-text-field--filled.mdc-text-field--disabled .mdc-line-ripple::before {
  border-bottom-color: var(--mat-form-field-filled-disabled-active-indicator-color, color-mix(in srgb, var(--mat-sys-on-surface) 38%, transparent));
}
.mdc-text-field--filled:not(.mdc-text-field--disabled).mdc-text-field--invalid .mdc-line-ripple::before {
  border-bottom-color: var(--mat-form-field-filled-error-active-indicator-color, var(--mat-sys-error));
}
.mdc-text-field--filled:not(.mdc-text-field--disabled).mdc-text-field--invalid:not(.mdc-text-field--focused):hover .mdc-line-ripple::before {
  border-bottom-color: var(--mat-form-field-filled-error-hover-active-indicator-color, var(--mat-sys-on-error-container));
}
.mdc-line-ripple::after {
  transform: scaleX(0);
  opacity: 0;
  z-index: 2;
}
.mdc-text-field--filled .mdc-line-ripple::after {
  border-bottom-width: var(--mat-form-field-filled-focus-active-indicator-height, 2px);
}
.mdc-text-field--filled:not(.mdc-text-field--disabled) .mdc-line-ripple::after {
  border-bottom-color: var(--mat-form-field-filled-focus-active-indicator-color, var(--mat-sys-primary));
}
.mdc-text-field--filled.mdc-text-field--invalid:not(.mdc-text-field--disabled) .mdc-line-ripple::after {
  border-bottom-color: var(--mat-form-field-filled-error-focus-active-indicator-color, var(--mat-sys-error));
}

.mdc-line-ripple--active::after {
  transform: scaleX(1);
  opacity: 1;
}

.mdc-line-ripple--deactivating::after {
  opacity: 0;
}

.mdc-text-field--disabled {
  pointer-events: none;
}

.mat-mdc-form-field-textarea-control {
  vertical-align: middle;
  resize: vertical;
  box-sizing: border-box;
  height: auto;
  margin: 0;
  padding: 0;
  border: none;
  overflow: auto;
}

.mat-mdc-form-field-input-control.mat-mdc-form-field-input-control {
  -moz-osx-font-smoothing: grayscale;
  -webkit-font-smoothing: antialiased;
  font: inherit;
  letter-spacing: inherit;
  text-decoration: inherit;
  text-transform: inherit;
  border: none;
}

.mat-mdc-form-field .mat-mdc-floating-label.mdc-floating-label {
  -moz-osx-font-smoothing: grayscale;
  -webkit-font-smoothing: antialiased;
  line-height: normal;
  pointer-events: all;
  will-change: auto;
}

.mat-mdc-form-field:not(.mat-form-field-disabled) .mat-mdc-floating-label.mdc-floating-label {
  cursor: inherit;
}

.mdc-text-field--no-label:not(.mdc-text-field--textarea) .mat-mdc-form-field-input-control.mdc-text-field__input,
.mat-mdc-text-field-wrapper .mat-mdc-form-field-input-control {
  height: auto;
}

.mat-mdc-text-field-wrapper .mat-mdc-form-field-input-control.mdc-text-field__input[type=color] {
  height: 23px;
}

.mat-mdc-text-field-wrapper {
  height: auto;
  flex: auto;
  will-change: auto;
}

.mat-mdc-form-field-has-icon-prefix .mat-mdc-text-field-wrapper {
  padding-left: 0;
  --mat-mdc-form-field-label-offset-x: -16px;
}

.mat-mdc-form-field-has-icon-suffix .mat-mdc-text-field-wrapper {
  padding-right: 0;
}

[dir=rtl] .mat-mdc-text-field-wrapper {
  padding-left: 16px;
  padding-right: 16px;
}
[dir=rtl] .mat-mdc-form-field-has-icon-suffix .mat-mdc-text-field-wrapper {
  padding-left: 0;
}
[dir=rtl] .mat-mdc-form-field-has-icon-prefix .mat-mdc-text-field-wrapper {
  padding-right: 0;
}

.mat-form-field-disabled .mdc-text-field__input::placeholder {
  color: var(--mat-form-field-disabled-input-text-placeholder-color, color-mix(in srgb, var(--mat-sys-on-surface) 38%, transparent));
}
.mat-form-field-disabled .mdc-text-field__input::-moz-placeholder {
  color: var(--mat-form-field-disabled-input-text-placeholder-color, color-mix(in srgb, var(--mat-sys-on-surface) 38%, transparent));
}
.mat-form-field-disabled .mdc-text-field__input::-webkit-input-placeholder {
  color: var(--mat-form-field-disabled-input-text-placeholder-color, color-mix(in srgb, var(--mat-sys-on-surface) 38%, transparent));
}
.mat-form-field-disabled .mdc-text-field__input:-ms-input-placeholder {
  color: var(--mat-form-field-disabled-input-text-placeholder-color, color-mix(in srgb, var(--mat-sys-on-surface) 38%, transparent));
}

.mat-mdc-form-field-label-always-float .mdc-text-field__input::placeholder {
  transition-delay: 40ms;
  transition-duration: 110ms;
  opacity: 1;
}

.mat-mdc-text-field-wrapper .mat-mdc-form-field-infix .mat-mdc-floating-label {
  left: auto;
  right: auto;
}

.mat-mdc-text-field-wrapper.mdc-text-field--outlined .mdc-text-field__input {
  display: inline-block;
}

.mat-mdc-form-field .mat-mdc-text-field-wrapper.mdc-text-field .mdc-notched-outline__notch {
  padding-top: 0;
}

.mat-mdc-form-field.mat-mdc-form-field.mat-mdc-form-field.mat-mdc-form-field.mat-mdc-form-field.mat-mdc-form-field .mdc-notched-outline__notch {
  border-left: 1px solid transparent;
}

[dir=rtl] .mat-mdc-form-field.mat-mdc-form-field.mat-mdc-form-field.mat-mdc-form-field.mat-mdc-form-field.mat-mdc-form-field .mdc-notched-outline__notch {
  border-left: none;
  border-right: 1px solid transparent;
}

.mat-mdc-form-field-infix {
  min-height: var(--mat-form-field-container-height, 56px);
  padding-top: var(--mat-form-field-filled-with-label-container-padding-top, 24px);
  padding-bottom: var(--mat-form-field-filled-with-label-container-padding-bottom, 8px);
}
.mdc-text-field--outlined .mat-mdc-form-field-infix, .mdc-text-field--no-label .mat-mdc-form-field-infix {
  padding-top: var(--mat-form-field-container-vertical-padding, 16px);
  padding-bottom: var(--mat-form-field-container-vertical-padding, 16px);
}

.mat-mdc-text-field-wrapper .mat-mdc-form-field-flex .mat-mdc-floating-label {
  top: calc(var(--mat-form-field-container-height, 56px) / 2);
}

.mdc-text-field--filled .mat-mdc-floating-label {
  display: var(--mat-form-field-filled-label-display, block);
}

.mat-mdc-text-field-wrapper.mdc-text-field--outlined .mdc-notched-outline--upgraded .mdc-floating-label--float-above {
  --mat-mdc-form-field-label-transform: translateY(calc(calc(6.75px + var(--mat-form-field-container-height, 56px) / 2) * -1))
    scale(var(--mat-mdc-form-field-floating-label-scale, 0.75));
  transform: var(--mat-mdc-form-field-label-transform);
}

@keyframes _mat-form-field-subscript-animation {
  from {
    opacity: 0;
    transform: translateY(-5px);
  }
  to {
    opacity: 1;
    transform: translateY(0);
  }
}
.mat-mdc-form-field-subscript-wrapper {
  box-sizing: border-box;
  width: 100%;
  position: relative;
}

.mat-mdc-form-field-hint-wrapper,
.mat-mdc-form-field-error-wrapper {
  position: absolute;
  top: 0;
  left: 0;
  right: 0;
  padding: 0 16px;
  opacity: 1;
  transform: translateY(0);
  animation: _mat-form-field-subscript-animation 0ms cubic-bezier(0.55, 0, 0.55, 0.2);
}

.mat-mdc-form-field-subscript-dynamic-size .mat-mdc-form-field-hint-wrapper,
.mat-mdc-form-field-subscript-dynamic-size .mat-mdc-form-field-error-wrapper {
  position: static;
}

.mat-mdc-form-field-bottom-align::before {
  content: "";
  display: inline-block;
  height: 16px;
}

.mat-mdc-form-field-bottom-align.mat-mdc-form-field-subscript-dynamic-size::before {
  content: unset;
}

.mat-mdc-form-field-hint-end {
  order: 1;
}

.mat-mdc-form-field-hint-wrapper {
  display: flex;
}

.mat-mdc-form-field-hint-spacer {
  flex: 1 0 1em;
}

.mat-mdc-form-field-error {
  display: block;
  color: var(--mat-form-field-error-text-color, var(--mat-sys-error));
}

.mat-mdc-form-field-subscript-wrapper,
.mat-mdc-form-field-bottom-align::before {
  -moz-osx-font-smoothing: grayscale;
  -webkit-font-smoothing: antialiased;
  font-family: var(--mat-form-field-subscript-text-font, var(--mat-sys-body-small-font));
  line-height: var(--mat-form-field-subscript-text-line-height, var(--mat-sys-body-small-line-height));
  font-size: var(--mat-form-field-subscript-text-size, var(--mat-sys-body-small-size));
  letter-spacing: var(--mat-form-field-subscript-text-tracking, var(--mat-sys-body-small-tracking));
  font-weight: var(--mat-form-field-subscript-text-weight, var(--mat-sys-body-small-weight));
}

.mat-mdc-form-field-focus-overlay {
  top: 0;
  left: 0;
  right: 0;
  bottom: 0;
  position: absolute;
  opacity: 0;
  pointer-events: none;
  background-color: var(--mat-form-field-state-layer-color, var(--mat-sys-on-surface));
}
.mat-mdc-text-field-wrapper:hover .mat-mdc-form-field-focus-overlay {
  opacity: var(--mat-form-field-hover-state-layer-opacity, var(--mat-sys-hover-state-layer-opacity));
}
.mat-mdc-form-field.mat-focused .mat-mdc-form-field-focus-overlay {
  opacity: var(--mat-form-field-focus-state-layer-opacity, 0);
}

select.mat-mdc-form-field-input-control {
  -moz-appearance: none;
  -webkit-appearance: none;
  background-color: transparent;
  display: inline-flex;
  box-sizing: border-box;
}
select.mat-mdc-form-field-input-control:not(:disabled) {
  cursor: pointer;
}
select.mat-mdc-form-field-input-control:not(.mat-mdc-native-select-inline) option {
  color: var(--mat-form-field-select-option-text-color, var(--mat-sys-neutral10));
}
select.mat-mdc-form-field-input-control:not(.mat-mdc-native-select-inline) option:disabled {
  color: var(--mat-form-field-select-disabled-option-text-color, color-mix(in srgb, var(--mat-sys-neutral10) 38%, transparent));
}

.mat-mdc-form-field-type-mat-native-select .mat-mdc-form-field-infix::after {
  content: "";
  width: 0;
  height: 0;
  border-left: 5px solid transparent;
  border-right: 5px solid transparent;
  border-top: 5px solid;
  position: absolute;
  right: 0;
  top: 50%;
  margin-top: -2.5px;
  pointer-events: none;
  color: var(--mat-form-field-enabled-select-arrow-color, var(--mat-sys-on-surface-variant));
}
[dir=rtl] .mat-mdc-form-field-type-mat-native-select .mat-mdc-form-field-infix::after {
  right: auto;
  left: 0;
}
.mat-mdc-form-field-type-mat-native-select.mat-focused .mat-mdc-form-field-infix::after {
  color: var(--mat-form-field-focus-select-arrow-color, var(--mat-sys-primary));
}
.mat-mdc-form-field-type-mat-native-select.mat-form-field-disabled .mat-mdc-form-field-infix::after {
  color: var(--mat-form-field-disabled-select-arrow-color, color-mix(in srgb, var(--mat-sys-on-surface) 38%, transparent));
}
.mat-mdc-form-field-type-mat-native-select .mat-mdc-form-field-input-control {
  padding-right: 15px;
}
[dir=rtl] .mat-mdc-form-field-type-mat-native-select .mat-mdc-form-field-input-control {
  padding-right: 0;
  padding-left: 15px;
}

@media (forced-colors: active) {
  .mat-form-field-appearance-fill .mat-mdc-text-field-wrapper {
    outline: solid 1px;
  }
}
@media (forced-colors: active) {
  .mat-form-field-appearance-fill.mat-form-field-disabled .mat-mdc-text-field-wrapper {
    outline-color: GrayText;
  }
}

@media (forced-colors: active) {
  .mat-form-field-appearance-fill.mat-focused .mat-mdc-text-field-wrapper {
    outline: dashed 3px;
  }
}

@media (forced-colors: active) {
  .mat-mdc-form-field.mat-focused .mdc-notched-outline {
    border: dashed 3px;
  }
}

.mat-mdc-form-field-input-control[type=date], .mat-mdc-form-field-input-control[type=datetime], .mat-mdc-form-field-input-control[type=datetime-local], .mat-mdc-form-field-input-control[type=month], .mat-mdc-form-field-input-control[type=week], .mat-mdc-form-field-input-control[type=time] {
  line-height: 1;
}
.mat-mdc-form-field-input-control::-webkit-datetime-edit {
  line-height: 1;
  padding: 0;
  margin-bottom: -2px;
}

.mat-mdc-form-field {
  --mat-mdc-form-field-floating-label-scale: 0.75;
  display: inline-flex;
  flex-direction: column;
  min-width: 0;
  text-align: left;
  -moz-osx-font-smoothing: grayscale;
  -webkit-font-smoothing: antialiased;
  font-family: var(--mat-form-field-container-text-font, var(--mat-sys-body-large-font));
  line-height: var(--mat-form-field-container-text-line-height, var(--mat-sys-body-large-line-height));
  font-size: var(--mat-form-field-container-text-size, var(--mat-sys-body-large-size));
  letter-spacing: var(--mat-form-field-container-text-tracking, var(--mat-sys-body-large-tracking));
  font-weight: var(--mat-form-field-container-text-weight, var(--mat-sys-body-large-weight));
}
.mat-mdc-form-field .mdc-text-field--outlined .mdc-floating-label--float-above {
  font-size: calc(var(--mat-form-field-outlined-label-text-populated-size) * var(--mat-mdc-form-field-floating-label-scale));
}
.mat-mdc-form-field .mdc-text-field--outlined .mdc-notched-outline--upgraded .mdc-floating-label--float-above {
  font-size: var(--mat-form-field-outlined-label-text-populated-size);
}
[dir=rtl] .mat-mdc-form-field {
  text-align: right;
}

.mat-mdc-form-field-flex {
  display: inline-flex;
  align-items: baseline;
  box-sizing: border-box;
  width: 100%;
}

.mat-mdc-text-field-wrapper {
  width: 100%;
  z-index: 0;
}

.mat-mdc-form-field-icon-prefix,
.mat-mdc-form-field-icon-suffix {
  align-self: center;
  line-height: 0;
  pointer-events: auto;
  position: relative;
  z-index: 1;
}
.mat-mdc-form-field-icon-prefix > .mat-icon,
.mat-mdc-form-field-icon-suffix > .mat-icon {
  padding: 0 12px;
  box-sizing: content-box;
}

.mat-mdc-form-field-icon-prefix {
  color: var(--mat-form-field-leading-icon-color, var(--mat-sys-on-surface-variant));
}
.mat-form-field-disabled .mat-mdc-form-field-icon-prefix {
  color: var(--mat-form-field-disabled-leading-icon-color, color-mix(in srgb, var(--mat-sys-on-surface) 38%, transparent));
}

.mat-mdc-form-field-icon-suffix {
  color: var(--mat-form-field-trailing-icon-color, var(--mat-sys-on-surface-variant));
}
.mat-form-field-disabled .mat-mdc-form-field-icon-suffix {
  color: var(--mat-form-field-disabled-trailing-icon-color, color-mix(in srgb, var(--mat-sys-on-surface) 38%, transparent));
}
.mat-form-field-invalid .mat-mdc-form-field-icon-suffix {
  color: var(--mat-form-field-error-trailing-icon-color, var(--mat-sys-error));
}
.mat-form-field-invalid:not(.mat-focused):not(.mat-form-field-disabled) .mat-mdc-text-field-wrapper:hover .mat-mdc-form-field-icon-suffix {
  color: var(--mat-form-field-error-hover-trailing-icon-color, var(--mat-sys-on-error-container));
}
.mat-form-field-invalid.mat-focused .mat-mdc-text-field-wrapper .mat-mdc-form-field-icon-suffix {
  color: var(--mat-form-field-error-focus-trailing-icon-color, var(--mat-sys-error));
}

.mat-mdc-form-field-icon-prefix,
[dir=rtl] .mat-mdc-form-field-icon-suffix {
  padding: 0 4px 0 0;
}

.mat-mdc-form-field-icon-suffix,
[dir=rtl] .mat-mdc-form-field-icon-prefix {
  padding: 0 0 0 4px;
}

.mat-mdc-form-field-subscript-wrapper .mat-icon,
.mat-mdc-form-field label .mat-icon {
  width: 1em;
  height: 1em;
  font-size: inherit;
}

.mat-mdc-form-field-infix {
  flex: auto;
  min-width: 0;
  width: 180px;
  position: relative;
  box-sizing: border-box;
}
.mat-mdc-form-field-infix:has(textarea[cols]) {
  width: auto;
}

.mat-mdc-form-field .mdc-notched-outline__notch {
  margin-left: -1px;
  -webkit-clip-path: inset(-9em -999em -9em 1px);
  clip-path: inset(-9em -999em -9em 1px);
}
[dir=rtl] .mat-mdc-form-field .mdc-notched-outline__notch {
  margin-left: 0;
  margin-right: -1px;
  -webkit-clip-path: inset(-9em 1px -9em -999em);
  clip-path: inset(-9em 1px -9em -999em);
}

.mat-mdc-form-field.mat-form-field-animations-enabled .mdc-floating-label {
  transition: transform 150ms cubic-bezier(0.4, 0, 0.2, 1), color 150ms cubic-bezier(0.4, 0, 0.2, 1);
}
.mat-mdc-form-field.mat-form-field-animations-enabled .mdc-text-field__input {
  transition: opacity 150ms cubic-bezier(0.4, 0, 0.2, 1);
}
.mat-mdc-form-field.mat-form-field-animations-enabled .mdc-text-field__input::placeholder {
  transition: opacity 67ms cubic-bezier(0.4, 0, 0.2, 1);
}
.mat-mdc-form-field.mat-form-field-animations-enabled .mdc-text-field__input::-moz-placeholder {
  transition: opacity 67ms cubic-bezier(0.4, 0, 0.2, 1);
}
.mat-mdc-form-field.mat-form-field-animations-enabled .mdc-text-field__input::-webkit-input-placeholder {
  transition: opacity 67ms cubic-bezier(0.4, 0, 0.2, 1);
}
.mat-mdc-form-field.mat-form-field-animations-enabled .mdc-text-field__input:-ms-input-placeholder {
  transition: opacity 67ms cubic-bezier(0.4, 0, 0.2, 1);
}
.mat-mdc-form-field.mat-form-field-animations-enabled.mdc-text-field--no-label .mdc-text-field__input::placeholder, .mat-mdc-form-field.mat-form-field-animations-enabled.mdc-text-field--focused .mdc-text-field__input::placeholder {
  transition-delay: 40ms;
  transition-duration: 110ms;
}
.mat-mdc-form-field.mat-form-field-animations-enabled.mdc-text-field--no-label .mdc-text-field__input::-moz-placeholder, .mat-mdc-form-field.mat-form-field-animations-enabled.mdc-text-field--focused .mdc-text-field__input::-moz-placeholder {
  transition-delay: 40ms;
  transition-duration: 110ms;
}
.mat-mdc-form-field.mat-form-field-animations-enabled.mdc-text-field--no-label .mdc-text-field__input::-webkit-input-placeholder, .mat-mdc-form-field.mat-form-field-animations-enabled.mdc-text-field--focused .mdc-text-field__input::-webkit-input-placeholder {
  transition-delay: 40ms;
  transition-duration: 110ms;
}
.mat-mdc-form-field.mat-form-field-animations-enabled.mdc-text-field--no-label .mdc-text-field__input:-ms-input-placeholder, .mat-mdc-form-field.mat-form-field-animations-enabled.mdc-text-field--focused .mdc-text-field__input:-ms-input-placeholder {
  transition-delay: 40ms;
  transition-duration: 110ms;
}
.mat-mdc-form-field.mat-form-field-animations-enabled .mdc-text-field--filled:not(.mdc-ripple-upgraded):focus .mdc-text-field__ripple::before {
  transition-duration: 75ms;
}
.mat-mdc-form-field.mat-form-field-animations-enabled .mdc-line-ripple::after {
  transition: transform 180ms cubic-bezier(0.4, 0, 0.2, 1), opacity 180ms cubic-bezier(0.4, 0, 0.2, 1);
}
.mat-mdc-form-field.mat-form-field-animations-enabled .mat-mdc-form-field-hint-wrapper,
.mat-mdc-form-field.mat-form-field-animations-enabled .mat-mdc-form-field-error-wrapper {
  animation-duration: 300ms;
}

.mdc-notched-outline .mdc-floating-label {
  max-width: calc(100% + 1px);
}

.mdc-notched-outline--upgraded .mdc-floating-label--float-above {
  max-width: calc(133.3333333333% + 1px);
}
`],encapsulation:2})}return t})();var U0=["*",[["mat-chip-avatar"],["","matChipAvatar",""]],[["mat-chip-trailing-icon"],["","matChipRemove",""],["","matChipTrailingIcon",""]]],z0=["*","mat-chip-avatar, [matChipAvatar]","mat-chip-trailing-icon,[matChipRemove],[matChipTrailingIcon]"];function VP(t,n){t&1&&(L(0,"span",3),X$1(1,1),G());}function jP(t,n){t&1&&(L(0,"span",6),X$1(1,2),G());}function BP(t,n){t&1&&(L(0,"span",3),X$1(1,1),L(2,"span",7),ln$1(),L(3,"svg",8),Fe$1(4,"path",9),G()()());}function HP(t,n){t&1&&(L(0,"span",6),X$1(1,2),G());}var UP=`.mdc-evolution-chip,
.mdc-evolution-chip__cell,
.mdc-evolution-chip__action {
  display: inline-flex;
  align-items: center;
}

.mdc-evolution-chip {
  position: relative;
  max-width: 100%;
}

.mdc-evolution-chip__cell,
.mdc-evolution-chip__action {
  height: 100%;
}

.mdc-evolution-chip__cell--primary {
  flex-basis: 100%;
  overflow-x: hidden;
}

.mdc-evolution-chip__cell--trailing {
  flex: 1 0 auto;
}

.mdc-evolution-chip__action {
  align-items: center;
  background: none;
  border: none;
  box-sizing: content-box;
  cursor: pointer;
  display: inline-flex;
  justify-content: center;
  outline: none;
  padding: 0;
  text-decoration: none;
  color: inherit;
}

.mdc-evolution-chip__action--presentational {
  cursor: auto;
}

.mdc-evolution-chip--disabled,
.mdc-evolution-chip__action:disabled {
  pointer-events: none;
}
@media (forced-colors: active) {
  .mdc-evolution-chip--disabled,
  .mdc-evolution-chip__action:disabled {
    forced-color-adjust: none;
  }
}

.mdc-evolution-chip__action--primary {
  font: inherit;
  letter-spacing: inherit;
  white-space: inherit;
  overflow-x: hidden;
}
.mat-mdc-standard-chip .mdc-evolution-chip__action--primary::before {
  border-width: var(--mat-chip-outline-width, 1px);
  border-radius: var(--mat-chip-container-shape-radius, 8px);
  box-sizing: border-box;
  content: "";
  height: 100%;
  left: 0;
  position: absolute;
  pointer-events: none;
  top: 0;
  width: 100%;
  z-index: 1;
  border-style: solid;
}
.mat-mdc-standard-chip .mdc-evolution-chip__action--primary {
  padding-left: 12px;
  padding-right: 12px;
}
.mat-mdc-standard-chip.mdc-evolution-chip--with-primary-graphic .mdc-evolution-chip__action--primary {
  padding-left: 0;
  padding-right: 12px;
}
[dir=rtl] .mat-mdc-standard-chip.mdc-evolution-chip--with-primary-graphic .mdc-evolution-chip__action--primary {
  padding-left: 12px;
  padding-right: 0;
}
.mat-mdc-standard-chip:not(.mdc-evolution-chip--disabled) .mdc-evolution-chip__action--primary::before {
  border-color: var(--mat-chip-outline-color, var(--mat-sys-outline));
}
.mdc-evolution-chip__action--primary:not(.mdc-evolution-chip__action--presentational):not(.mdc-ripple-upgraded):focus::before {
  border-color: var(--mat-chip-focus-outline-color, var(--mat-sys-on-surface-variant));
}
.mat-mdc-standard-chip.mdc-evolution-chip--disabled .mdc-evolution-chip__action--primary::before {
  border-color: var(--mat-chip-disabled-outline-color, color-mix(in srgb, var(--mat-sys-on-surface) 12%, transparent));
}
.mat-mdc-standard-chip.mdc-evolution-chip--selected .mdc-evolution-chip__action--primary::before {
  border-width: var(--mat-chip-flat-selected-outline-width, 0);
}
.mat-mdc-basic-chip .mdc-evolution-chip__action--primary {
  font: inherit;
}
.mat-mdc-standard-chip.mdc-evolution-chip--with-leading-action .mdc-evolution-chip__action--primary {
  padding-left: 0;
  padding-right: 12px;
}
[dir=rtl] .mat-mdc-standard-chip.mdc-evolution-chip--with-leading-action .mdc-evolution-chip__action--primary {
  padding-left: 12px;
  padding-right: 0;
}
.mat-mdc-standard-chip.mdc-evolution-chip--with-trailing-action .mdc-evolution-chip__action--primary {
  padding-left: 12px;
  padding-right: 0;
}
[dir=rtl] .mat-mdc-standard-chip.mdc-evolution-chip--with-trailing-action .mdc-evolution-chip__action--primary {
  padding-left: 0;
  padding-right: 12px;
}
.mat-mdc-standard-chip.mdc-evolution-chip--with-leading-action.mdc-evolution-chip--with-trailing-action .mdc-evolution-chip__action--primary {
  padding-left: 0;
  padding-right: 0;
}
.mat-mdc-standard-chip.mdc-evolution-chip--with-primary-graphic.mdc-evolution-chip--with-trailing-action .mdc-evolution-chip__action--primary {
  padding-left: 0;
  padding-right: 0;
}
[dir=rtl] .mat-mdc-standard-chip.mdc-evolution-chip--with-primary-graphic.mdc-evolution-chip--with-trailing-action .mdc-evolution-chip__action--primary {
  padding-left: 0;
  padding-right: 0;
}
.mdc-evolution-chip--with-avatar.mdc-evolution-chip--with-primary-graphic .mdc-evolution-chip__action--primary {
  padding-left: 0;
  padding-right: 12px;
}
[dir=rtl] .mdc-evolution-chip--with-avatar.mdc-evolution-chip--with-primary-graphic .mdc-evolution-chip__action--primary {
  padding-left: 12px;
  padding-right: 0;
}
.mdc-evolution-chip--with-avatar.mdc-evolution-chip--with-primary-graphic.mdc-evolution-chip--with-trailing-action .mdc-evolution-chip__action--primary {
  padding-left: 0;
  padding-right: 0;
}
[dir=rtl] .mdc-evolution-chip--with-avatar.mdc-evolution-chip--with-primary-graphic.mdc-evolution-chip--with-trailing-action .mdc-evolution-chip__action--primary {
  padding-left: 0;
  padding-right: 0;
}

.mdc-evolution-chip__action--secondary {
  position: relative;
  overflow: visible;
}
.mat-mdc-standard-chip:not(.mdc-evolution-chip--disabled) .mdc-evolution-chip__action--secondary {
  color: var(--mat-chip-with-trailing-icon-trailing-icon-color, var(--mat-sys-on-surface-variant));
}
.mat-mdc-standard-chip.mdc-evolution-chip--disabled .mdc-evolution-chip__action--secondary {
  color: var(--mat-chip-with-trailing-icon-disabled-trailing-icon-color, var(--mat-sys-on-surface));
}
.mat-mdc-standard-chip.mdc-evolution-chip--with-trailing-action .mdc-evolution-chip__action--secondary {
  padding-left: 8px;
  padding-right: 8px;
}
.mat-mdc-standard-chip.mdc-evolution-chip--with-primary-graphic.mdc-evolution-chip--with-trailing-action .mdc-evolution-chip__action--secondary {
  padding-left: 8px;
  padding-right: 8px;
}
.mdc-evolution-chip--with-avatar.mdc-evolution-chip--with-primary-graphic.mdc-evolution-chip--with-trailing-action .mdc-evolution-chip__action--secondary {
  padding-left: 8px;
  padding-right: 8px;
}
[dir=rtl] .mdc-evolution-chip--with-avatar.mdc-evolution-chip--with-primary-graphic.mdc-evolution-chip--with-trailing-action .mdc-evolution-chip__action--secondary {
  padding-left: 8px;
  padding-right: 8px;
}

.mdc-evolution-chip__text-label {
  -webkit-user-select: none;
  user-select: none;
  white-space: nowrap;
  text-overflow: ellipsis;
  overflow: hidden;
}
.mat-mdc-standard-chip .mdc-evolution-chip__text-label {
  font-family: var(--mat-chip-label-text-font, var(--mat-sys-label-large-font));
  line-height: var(--mat-chip-label-text-line-height, var(--mat-sys-label-large-line-height));
  font-size: var(--mat-chip-label-text-size, var(--mat-sys-label-large-size));
  font-weight: var(--mat-chip-label-text-weight, var(--mat-sys-label-large-weight));
  letter-spacing: var(--mat-chip-label-text-tracking, var(--mat-sys-label-large-tracking));
}
.mat-mdc-standard-chip:not(.mdc-evolution-chip--disabled) .mdc-evolution-chip__text-label {
  color: var(--mat-chip-label-text-color, var(--mat-sys-on-surface-variant));
}
.mat-mdc-standard-chip.mdc-evolution-chip--selected:not(.mdc-evolution-chip--disabled) .mdc-evolution-chip__text-label {
  color: var(--mat-chip-selected-label-text-color, var(--mat-sys-on-secondary-container));
}
.mat-mdc-standard-chip.mdc-evolution-chip--disabled .mdc-evolution-chip__text-label, .mat-mdc-standard-chip.mdc-evolution-chip--selected.mdc-evolution-chip--disabled .mdc-evolution-chip__text-label {
  color: var(--mat-chip-disabled-label-text-color, color-mix(in srgb, var(--mat-sys-on-surface) 38%, transparent));
}

.mdc-evolution-chip__graphic {
  align-items: center;
  display: inline-flex;
  justify-content: center;
  overflow: hidden;
  pointer-events: none;
  position: relative;
  flex: 1 0 auto;
}
.mat-mdc-standard-chip .mdc-evolution-chip__graphic {
  width: var(--mat-chip-with-avatar-avatar-size, 24px);
  height: var(--mat-chip-with-avatar-avatar-size, 24px);
  font-size: var(--mat-chip-with-avatar-avatar-size, 24px);
}
.mdc-evolution-chip--selecting .mdc-evolution-chip__graphic {
  transition: width 150ms 0ms cubic-bezier(0.4, 0, 0.2, 1);
}
.mdc-evolution-chip--selectable:not(.mdc-evolution-chip--selected):not(.mdc-evolution-chip--with-primary-icon) .mdc-evolution-chip__graphic {
  width: 0;
}
.mat-mdc-standard-chip.mdc-evolution-chip--with-primary-graphic .mdc-evolution-chip__graphic {
  padding-left: 6px;
  padding-right: 6px;
}
.mdc-evolution-chip--with-avatar.mdc-evolution-chip--with-primary-graphic .mdc-evolution-chip__graphic {
  padding-left: 4px;
  padding-right: 8px;
}
[dir=rtl] .mdc-evolution-chip--with-avatar.mdc-evolution-chip--with-primary-graphic .mdc-evolution-chip__graphic {
  padding-left: 8px;
  padding-right: 4px;
}
.mat-mdc-standard-chip.mdc-evolution-chip--with-primary-graphic.mdc-evolution-chip--with-trailing-action .mdc-evolution-chip__graphic {
  padding-left: 6px;
  padding-right: 6px;
}
.mdc-evolution-chip--with-avatar.mdc-evolution-chip--with-primary-graphic.mdc-evolution-chip--with-trailing-action .mdc-evolution-chip__graphic {
  padding-left: 4px;
  padding-right: 8px;
}
[dir=rtl] .mdc-evolution-chip--with-avatar.mdc-evolution-chip--with-primary-graphic.mdc-evolution-chip--with-trailing-action .mdc-evolution-chip__graphic {
  padding-left: 8px;
  padding-right: 4px;
}
.mdc-evolution-chip--with-avatar.mdc-evolution-chip--with-primary-graphic.mdc-evolution-chip--with-leading-action .mdc-evolution-chip__graphic {
  padding-left: 0;
}

.mdc-evolution-chip__checkmark {
  position: absolute;
  opacity: 0;
  top: 50%;
  left: 50%;
  height: 20px;
  width: 20px;
}
.mat-mdc-standard-chip:not(.mdc-evolution-chip--disabled) .mdc-evolution-chip__checkmark {
  color: var(--mat-chip-with-icon-selected-icon-color, var(--mat-sys-on-secondary-container));
}
.mat-mdc-standard-chip.mdc-evolution-chip--disabled .mdc-evolution-chip__checkmark {
  color: var(--mat-chip-with-icon-disabled-icon-color, var(--mat-sys-on-surface));
}
.mdc-evolution-chip--selecting .mdc-evolution-chip__checkmark {
  transition: transform 150ms 0ms cubic-bezier(0.4, 0, 0.2, 1);
  transform: translate(-75%, -50%);
}
.mdc-evolution-chip--selected .mdc-evolution-chip__checkmark {
  transform: translate(-50%, -50%);
  opacity: 1;
}

.mdc-evolution-chip__checkmark-svg {
  display: block;
}

.mdc-evolution-chip__checkmark-path {
  stroke-width: 2px;
  stroke-dasharray: 29.7833385;
  stroke-dashoffset: 29.7833385;
  stroke: currentColor;
}
.mdc-evolution-chip--selecting .mdc-evolution-chip__checkmark-path {
  transition: stroke-dashoffset 150ms 45ms cubic-bezier(0.4, 0, 0.2, 1);
}
.mdc-evolution-chip--selected .mdc-evolution-chip__checkmark-path {
  stroke-dashoffset: 0;
}
@media (forced-colors: active) {
  .mdc-evolution-chip__checkmark-path {
    stroke: CanvasText !important;
  }
}

.mat-mdc-standard-chip .mdc-evolution-chip__icon--trailing {
  height: 18px;
  width: 18px;
  font-size: 18px;
}
.mdc-evolution-chip--disabled .mdc-evolution-chip__icon--trailing.mat-mdc-chip-remove {
  opacity: calc(var(--mat-chip-trailing-action-opacity, 1) * var(--mat-chip-with-trailing-icon-disabled-trailing-icon-opacity, 0.38));
}
.mdc-evolution-chip--disabled .mdc-evolution-chip__icon--trailing.mat-mdc-chip-remove:focus {
  opacity: calc(var(--mat-chip-trailing-action-focus-opacity, 1) * var(--mat-chip-with-trailing-icon-disabled-trailing-icon-opacity, 0.38));
}

.mat-mdc-standard-chip {
  border-radius: var(--mat-chip-container-shape-radius, 8px);
  height: var(--mat-chip-container-height, 32px);
}
.mat-mdc-standard-chip:not(.mdc-evolution-chip--disabled) {
  background-color: var(--mat-chip-elevated-container-color, transparent);
}
.mat-mdc-standard-chip.mdc-evolution-chip--disabled {
  background-color: var(--mat-chip-elevated-disabled-container-color);
}
.mat-mdc-standard-chip.mdc-evolution-chip--selected:not(.mdc-evolution-chip--disabled) {
  background-color: var(--mat-chip-elevated-selected-container-color, var(--mat-sys-secondary-container));
}
.mat-mdc-standard-chip.mdc-evolution-chip--selected.mdc-evolution-chip--disabled {
  background-color: var(--mat-chip-flat-disabled-selected-container-color, color-mix(in srgb, var(--mat-sys-on-surface) 12%, transparent));
}
@media (forced-colors: active) {
  .mat-mdc-standard-chip {
    outline: solid 1px;
  }
}

.mat-mdc-standard-chip .mdc-evolution-chip__icon--primary {
  border-radius: var(--mat-chip-with-avatar-avatar-shape-radius, 24px);
  width: var(--mat-chip-with-icon-icon-size, 18px);
  height: var(--mat-chip-with-icon-icon-size, 18px);
  font-size: var(--mat-chip-with-icon-icon-size, 18px);
}
.mdc-evolution-chip--selected .mdc-evolution-chip__icon--primary {
  opacity: 0;
}
.mat-mdc-standard-chip:not(.mdc-evolution-chip--disabled) .mdc-evolution-chip__icon--primary {
  color: var(--mat-chip-with-icon-icon-color, var(--mat-sys-on-surface-variant));
}
.mat-mdc-standard-chip.mdc-evolution-chip--disabled .mdc-evolution-chip__icon--primary {
  color: var(--mat-chip-with-icon-disabled-icon-color, var(--mat-sys-on-surface));
}

.mat-mdc-chip-highlighted {
  --mat-chip-with-icon-icon-color: var(--mat-chip-with-icon-selected-icon-color, var(--mat-sys-on-secondary-container));
  --mat-chip-elevated-container-color: var(--mat-chip-elevated-selected-container-color, var(--mat-sys-secondary-container));
  --mat-chip-label-text-color: var(--mat-chip-selected-label-text-color, var(--mat-sys-on-secondary-container));
  --mat-chip-outline-width: var(--mat-chip-flat-selected-outline-width, 0);
}

.mat-mdc-chip-focus-overlay {
  background: var(--mat-chip-focus-state-layer-color, var(--mat-sys-on-surface-variant));
}
.mat-mdc-chip-selected .mat-mdc-chip-focus-overlay, .mat-mdc-chip-highlighted .mat-mdc-chip-focus-overlay {
  background: var(--mat-chip-selected-focus-state-layer-color, var(--mat-sys-on-secondary-container));
}
.mat-mdc-chip:hover .mat-mdc-chip-focus-overlay {
  background: var(--mat-chip-hover-state-layer-color, var(--mat-sys-on-surface-variant));
  opacity: var(--mat-chip-hover-state-layer-opacity, var(--mat-sys-hover-state-layer-opacity));
}
.mat-mdc-chip-focus-overlay .mat-mdc-chip-selected:hover, .mat-mdc-chip-highlighted:hover .mat-mdc-chip-focus-overlay {
  background: var(--mat-chip-selected-hover-state-layer-color, var(--mat-sys-on-secondary-container));
  opacity: var(--mat-chip-selected-hover-state-layer-opacity, var(--mat-sys-hover-state-layer-opacity));
}
.mat-mdc-chip.cdk-focused .mat-mdc-chip-focus-overlay {
  background: var(--mat-chip-focus-state-layer-color, var(--mat-sys-on-surface-variant));
  opacity: var(--mat-chip-focus-state-layer-opacity, var(--mat-sys-focus-state-layer-opacity));
}
.mat-mdc-chip-selected.cdk-focused .mat-mdc-chip-focus-overlay, .mat-mdc-chip-highlighted.cdk-focused .mat-mdc-chip-focus-overlay {
  background: var(--mat-chip-selected-focus-state-layer-color, var(--mat-sys-on-secondary-container));
  opacity: var(--mat-chip-selected-focus-state-layer-opacity, var(--mat-sys-focus-state-layer-opacity));
}

.mdc-evolution-chip--disabled:not(.mdc-evolution-chip--selected) .mat-mdc-chip-avatar {
  opacity: var(--mat-chip-with-avatar-disabled-avatar-opacity, 0.38);
}

.mdc-evolution-chip--disabled .mdc-evolution-chip__icon--trailing {
  opacity: var(--mat-chip-with-trailing-icon-disabled-trailing-icon-opacity, 0.38);
}

.mdc-evolution-chip--disabled.mdc-evolution-chip--selected .mdc-evolution-chip__checkmark {
  opacity: var(--mat-chip-with-icon-disabled-icon-opacity, 0.38);
}

.mat-mdc-standard-chip.mdc-evolution-chip--disabled {
  opacity: var(--mat-chip-disabled-container-opacity, 1);
}
.mat-mdc-standard-chip.mdc-evolution-chip--selected .mdc-evolution-chip__icon--trailing, .mat-mdc-standard-chip.mat-mdc-chip-highlighted .mdc-evolution-chip__icon--trailing {
  color: var(--mat-chip-selected-trailing-icon-color, var(--mat-sys-on-secondary-container));
}
.mat-mdc-standard-chip.mdc-evolution-chip--selected.mdc-evolution-chip--disabled .mdc-evolution-chip__icon--trailing, .mat-mdc-standard-chip.mat-mdc-chip-highlighted.mdc-evolution-chip--disabled .mdc-evolution-chip__icon--trailing {
  color: var(--mat-chip-selected-disabled-trailing-icon-color, var(--mat-sys-on-surface));
}

.mat-mdc-chip-edit, .mat-mdc-chip-remove {
  opacity: var(--mat-chip-trailing-action-opacity, 1);
}
.mat-mdc-chip-edit:focus, .mat-mdc-chip-remove:focus {
  opacity: var(--mat-chip-trailing-action-focus-opacity, 1);
}
.mat-mdc-chip-edit::after, .mat-mdc-chip-remove::after {
  background-color: var(--mat-chip-trailing-action-state-layer-color, var(--mat-sys-on-surface-variant));
}
.mat-mdc-chip-edit:hover::after, .mat-mdc-chip-remove:hover::after {
  opacity: calc(var(--mat-chip-hover-state-layer-opacity, var(--mat-sys-hover-state-layer-opacity)) + var(--mat-chip-trailing-action-hover-state-layer-opacity, var(--mat-sys-hover-state-layer-opacity)));
}
.mat-mdc-chip-edit:focus::after, .mat-mdc-chip-remove:focus::after {
  opacity: calc(var(--mat-chip-hover-state-layer-opacity, var(--mat-sys-hover-state-layer-opacity)) + var(--mat-chip-trailing-action-focus-state-layer-opacity, var(--mat-sys-focus-state-layer-opacity)));
}

.mat-mdc-chip-selected .mat-mdc-chip-remove::after,
.mat-mdc-chip-highlighted .mat-mdc-chip-remove::after {
  background-color: var(--mat-chip-selected-trailing-action-state-layer-color, var(--mat-sys-on-secondary-container));
}

.mat-mdc-chip.cdk-focused .mat-mdc-chip-edit:focus::after, .mat-mdc-chip.cdk-focused .mat-mdc-chip-remove:focus::after {
  opacity: calc(var(--mat-chip-selected-focus-state-layer-opacity, var(--mat-sys-focus-state-layer-opacity)) + var(--mat-chip-trailing-action-focus-state-layer-opacity, var(--mat-sys-focus-state-layer-opacity)));
}
.mat-mdc-chip.cdk-focused .mat-mdc-chip-edit:hover::after, .mat-mdc-chip.cdk-focused .mat-mdc-chip-remove:hover::after {
  opacity: calc(var(--mat-chip-selected-focus-state-layer-opacity, var(--mat-sys-focus-state-layer-opacity)) + var(--mat-chip-trailing-action-hover-state-layer-opacity, var(--mat-sys-hover-state-layer-opacity)));
}

.mat-mdc-standard-chip {
  -webkit-tap-highlight-color: transparent;
}
.mat-mdc-standard-chip .mat-mdc-chip-graphic,
.mat-mdc-standard-chip .mat-mdc-chip-trailing-icon {
  box-sizing: content-box;
}
.mat-mdc-standard-chip._mat-animation-noopable,
.mat-mdc-standard-chip._mat-animation-noopable .mdc-evolution-chip__graphic,
.mat-mdc-standard-chip._mat-animation-noopable .mdc-evolution-chip__checkmark,
.mat-mdc-standard-chip._mat-animation-noopable .mdc-evolution-chip__checkmark-path {
  transition-duration: 1ms;
  animation-duration: 1ms;
}

.mat-mdc-chip-focus-overlay {
  top: 0;
  left: 0;
  right: 0;
  bottom: 0;
  position: absolute;
  pointer-events: none;
  opacity: 0;
  border-radius: inherit;
  transition: opacity 150ms linear;
}
._mat-animation-noopable .mat-mdc-chip-focus-overlay {
  transition: none;
}
.mat-mdc-basic-chip .mat-mdc-chip-focus-overlay {
  display: none;
}

.mat-mdc-chip .mat-ripple.mat-mdc-chip-ripple {
  top: 0;
  left: 0;
  right: 0;
  bottom: 0;
  position: absolute;
  pointer-events: none;
  border-radius: inherit;
}

.mat-mdc-chip-avatar {
  text-align: center;
  line-height: 1;
  color: var(--mat-chip-with-icon-icon-color, currentColor);
}

.mat-mdc-chip {
  position: relative;
  z-index: 0;
}

.mat-mdc-chip-action-label {
  text-align: left;
  z-index: 1;
}
[dir=rtl] .mat-mdc-chip-action-label {
  text-align: right;
}
.mat-mdc-chip.mdc-evolution-chip--with-trailing-action .mat-mdc-chip-action-label {
  position: relative;
}
.mat-mdc-chip-action-label .mat-mdc-chip-primary-focus-indicator {
  position: absolute;
  top: 0;
  right: 0;
  bottom: 0;
  left: 0;
  pointer-events: none;
}
.mat-mdc-chip-action-label .mat-focus-indicator::before {
  margin: calc(calc(var(--mat-focus-indicator-border-width, 3px) + 2px) * -1);
}

.mat-mdc-chip-edit::before, .mat-mdc-chip-remove::before {
  margin: calc(var(--mat-focus-indicator-border-width, 3px) * -1);
  left: 8px;
  right: 8px;
}
.mat-mdc-chip-edit::after, .mat-mdc-chip-remove::after {
  content: "";
  display: block;
  opacity: 0;
  position: absolute;
  top: -3px;
  bottom: -3px;
  left: 5px;
  right: 5px;
  border-radius: 50%;
  box-sizing: border-box;
  padding: 12px;
  margin: -12px;
  background-clip: content-box;
}
.mat-mdc-chip-edit .mat-icon, .mat-mdc-chip-remove .mat-icon {
  width: 18px;
  height: 18px;
  font-size: 18px;
  box-sizing: content-box;
}

.mat-chip-edit-input {
  cursor: text;
  display: inline-block;
  color: inherit;
  outline: 0;
}

@media (forced-colors: active) {
  .mat-mdc-chip-selected:not(.mat-mdc-chip-multiple) {
    outline-width: 3px;
  }
}

.mat-mdc-chip-action:focus-visible .mat-focus-indicator::before {
  content: "";
}

.mdc-evolution-chip__icon, .mat-mdc-chip-edit .mat-icon, .mat-mdc-chip-remove .mat-icon {
  min-height: fit-content;
}

img.mdc-evolution-chip__icon {
  min-height: 0;
}
`;var $0=["*"],zP=`.mat-mdc-chip-set {
  display: flex;
}
.mat-mdc-chip-set:focus {
  outline: none;
}
.mat-mdc-chip-set .mdc-evolution-chip-set__chips {
  min-width: 100%;
  margin-left: -8px;
  margin-right: 0;
}
.mat-mdc-chip-set .mdc-evolution-chip {
  margin: 4px 0 4px 8px;
}
[dir=rtl] .mat-mdc-chip-set .mdc-evolution-chip-set__chips {
  margin-left: 0;
  margin-right: -8px;
}
[dir=rtl] .mat-mdc-chip-set .mdc-evolution-chip {
  margin-left: 0;
  margin-right: 8px;
}

.mdc-evolution-chip-set__chips {
  display: flex;
  flex-flow: wrap;
  min-width: 0;
}

.mat-mdc-chip-set-stacked {
  flex-direction: column;
  align-items: flex-start;
}
.mat-mdc-chip-set-stacked .mat-mdc-chip {
  width: 100%;
}
.mat-mdc-chip-set-stacked .mdc-evolution-chip__graphic {
  flex-grow: 0;
}
.mat-mdc-chip-set-stacked .mdc-evolution-chip__action--primary {
  flex-basis: 100%;
  justify-content: start;
}

input.mat-mdc-chip-input {
  flex: 1 0 150px;
  margin-left: 8px;
}
[dir=rtl] input.mat-mdc-chip-input {
  margin-left: 0;
  margin-right: 8px;
}
.mat-mdc-form-field:not(.mat-form-field-hide-placeholder) input.mat-mdc-chip-input::placeholder {
  opacity: 1;
}
.mat-mdc-form-field:not(.mat-form-field-hide-placeholder) input.mat-mdc-chip-input::-moz-placeholder {
  opacity: 1;
}
.mat-mdc-form-field:not(.mat-form-field-hide-placeholder) input.mat-mdc-chip-input::-webkit-input-placeholder {
  opacity: 1;
}
.mat-mdc-form-field:not(.mat-form-field-hide-placeholder) input.mat-mdc-chip-input:-ms-input-placeholder {
  opacity: 1;
}
.mat-mdc-chip-set + input.mat-mdc-chip-input {
  margin-left: 0;
  margin-right: 0;
}
`,av=new m$1("mat-chips-default-options",{providedIn:"root",factory:()=>({separatorKeyCodes:[13]})}),j0=new m$1("MatChipAvatar"),B0=new m$1("MatChipTrailingIcon"),H0=new m$1("MatChipEdit"),iv=new m$1("MatChipRemove"),cv=new m$1("MatChip"),G0=(()=>{class t{_elementRef=d(T);_parentChip=d(cv);_isPrimary=true;_isLeading=false;get disabled(){return this._disabled||this._parentChip?.disabled||false}set disabled(e){this._disabled=e;}_disabled=false;tabIndex=-1;_allowFocusWhenDisabled=false;_getDisabledAttribute(){return this.disabled&&!this._allowFocusWhenDisabled?"":null}constructor(){d(Qe).load(wi$1),this._elementRef.nativeElement.nodeName==="BUTTON"&&this._elementRef.nativeElement.setAttribute("type","button");}focus(){this._elementRef.nativeElement.focus();}static \u0275fac=function(i){return new(i||t)};static \u0275dir=C({type:t,selectors:[["","matChipContent",""]],hostAttrs:[1,"mat-mdc-chip-action","mdc-evolution-chip__action","mdc-evolution-chip__action--presentational"],hostVars:8,hostBindings:function(i,r){i&2&&(K("disabled",r._getDisabledAttribute())("aria-disabled",r.disabled),H("mdc-evolution-chip__action--primary",r._isPrimary)("mdc-evolution-chip__action--secondary",!r._isPrimary)("mdc-evolution-chip__action--trailing",!r._isPrimary&&!r._isLeading));},inputs:{disabled:[2,"disabled","disabled",z$1],tabIndex:[2,"tabIndex","tabIndex",e=>e==null?-1:Ot(e)],_allowFocusWhenDisabled:"_allowFocusWhenDisabled"}})}return t})(),lv=(()=>{class t extends G0{_getTabindex(){return this.disabled&&!this._allowFocusWhenDisabled?null:this.tabIndex.toString()}_handleClick(e){!this.disabled&&this._isPrimary&&(e.preventDefault(),this._parentChip._handlePrimaryActionInteraction());}_handleKeydown(e){(e.keyCode===13||e.keyCode===32)&&!this.disabled&&this._isPrimary&&!this._parentChip._isEditing&&(e.preventDefault(),this._parentChip._handlePrimaryActionInteraction());}static \u0275fac=(()=>{let e;return function(r){return (e||(e=Re$1(t)))(r||t)}})();static \u0275dir=C({type:t,selectors:[["","matChipAction",""]],hostVars:3,hostBindings:function(i,r){i&1&&pe$1("click",function(s){return r._handleClick(s)})("keydown",function(s){return r._handleKeydown(s)}),i&2&&(K("tabindex",r._getTabindex()),H("mdc-evolution-chip__action--presentational",false));},features:[re$1]})}return t})();var $ee=(()=>{class t extends lv{_isPrimary=false;_handleClick(e){this.disabled||(e.stopPropagation(),e.preventDefault(),this._parentChip.remove());}_handleKeydown(e){(e.keyCode===13||e.keyCode===32)&&!this.disabled&&(e.stopPropagation(),e.preventDefault(),this._parentChip.remove());}static \u0275fac=(()=>{let e;return function(r){return (e||(e=Re$1(t)))(r||t)}})();static \u0275dir=C({type:t,selectors:[["","matChipRemove",""]],hostAttrs:["role","button",1,"mat-mdc-chip-remove","mat-mdc-chip-trailing-icon","mat-focus-indicator","mdc-evolution-chip__icon","mdc-evolution-chip__icon--trailing"],hostVars:1,hostBindings:function(i,r){i&2&&K("aria-hidden",null);},features:[fe$1([{provide:iv,useExisting:t}]),re$1]})}return t})(),rv=(()=>{class t{_changeDetectorRef=d(Ie$1);_elementRef=d(T);_tagName=d(Nw);_ngZone=d(w);_focusMonitor=d(En);_globalRippleOptions=d(Ya,{optional:true});_document=d(S$1);_onFocus=new b;_onBlur=new b;_isBasicChip=false;role=null;_hasFocusInternal=false;_pendingFocus=false;_actionChanges;_animationsDisabled=je();_allLeadingIcons;_allTrailingIcons;_allEditIcons;_allRemoveIcons;_hasFocus(){return this._hasFocusInternal}id=d(Ae$1).getId("mat-mdc-chip-");ariaLabel=null;ariaDescription=null;_chipListDisabled=false;_hadFocusOnRemove=false;_textElement;get value(){return this._value!==void 0?this._value:this._textElement.textContent.trim()}set value(e){this._value=e;}_value;color;removable=true;highlighted=false;disableRipple=false;get disabled(){return this._disabled||this._chipListDisabled}set disabled(e){this._disabled=e;}_disabled=false;removed=new U$1;destroyed=new U$1;basicChipAttrName="mat-basic-chip";leadingIcon;editIcon;trailingIcon;removeIcon;primaryAction;_rippleLoader=d(Pu);_injector=d(R);constructor(){let e=d(Qe);e.load(wi$1),e.load(Zo),this._monitorFocus(),this._rippleLoader?.configureRipple(this._elementRef.nativeElement,{className:"mat-mdc-chip-ripple",disabled:this._isRippleDisabled()});}ngOnInit(){this._isBasicChip=this._elementRef.nativeElement.hasAttribute(this.basicChipAttrName)||this._tagName.toLowerCase()===this.basicChipAttrName;}ngAfterViewInit(){this._textElement=this._elementRef.nativeElement.querySelector(".mat-mdc-chip-action-label"),this._pendingFocus&&(this._pendingFocus=false,this.focus());}ngAfterContentInit(){this._actionChanges=Rn(this._allLeadingIcons.changes,this._allTrailingIcons.changes,this._allEditIcons.changes,this._allRemoveIcons.changes).subscribe(()=>this._changeDetectorRef.markForCheck());}ngDoCheck(){this._rippleLoader.setDisabled(this._elementRef.nativeElement,this._isRippleDisabled());}ngOnDestroy(){this._focusMonitor.stopMonitoring(this._elementRef),this._rippleLoader?.destroyRipple(this._elementRef.nativeElement),this._actionChanges?.unsubscribe(),this.destroyed.emit({chip:this}),this.destroyed.complete();}remove(){this.removable&&(this._hadFocusOnRemove=this._hasFocus(),this.removed.emit({chip:this}));}_isRippleDisabled(){return this.disabled||this.disableRipple||this._animationsDisabled||this._isBasicChip||!this._hasInteractiveActions()||!!this._globalRippleOptions?.disabled}_hasTrailingIcon(){return !!(this.trailingIcon||this.removeIcon)}_handleKeydown(e){(e.keyCode===8&&!e.repeat||e.keyCode===46)&&(e.preventDefault(),this.remove());}focus(){this.disabled||(this.primaryAction?this.primaryAction.focus():this._pendingFocus=true);}_getSourceAction(e){return this._getActions().find(i=>{let r=i._elementRef.nativeElement;return r===e||r.contains(e)})}_getActions(){let e=[];return this.editIcon&&e.push(this.editIcon),this.primaryAction&&e.push(this.primaryAction),this.removeIcon&&e.push(this.removeIcon),e}_handlePrimaryActionInteraction(){}_hasInteractiveActions(){return this._getActions().length>0}_edit(e){}_monitorFocus(){this._focusMonitor.monitor(this._elementRef,true).subscribe(e=>{let i=e!==null;i!==this._hasFocusInternal&&(this._hasFocusInternal=i,i?this._onFocus.next({chip:this}):(this._changeDetectorRef.markForCheck(),setTimeout(()=>this._ngZone.run(()=>this._onBlur.next({chip:this})))));});}static \u0275fac=function(i){return new(i||t)};static \u0275cmp=Z$1({type:t,selectors:[["mat-basic-chip"],["","mat-basic-chip",""],["mat-chip"],["","mat-chip",""]],contentQueries:function(i,r,o){if(i&1&&Nt(o,j0,5)(o,H0,5)(o,B0,5)(o,iv,5)(o,j0,5)(o,B0,5)(o,H0,5)(o,iv,5),i&2){let s;W$1(s=q())&&(r.leadingIcon=s.first),W$1(s=q())&&(r.editIcon=s.first),W$1(s=q())&&(r.trailingIcon=s.first),W$1(s=q())&&(r.removeIcon=s.first),W$1(s=q())&&(r._allLeadingIcons=s),W$1(s=q())&&(r._allTrailingIcons=s),W$1(s=q())&&(r._allEditIcons=s),W$1(s=q())&&(r._allRemoveIcons=s);}},viewQuery:function(i,r){if(i&1&&Ze(lv,5),i&2){let o;W$1(o=q())&&(r.primaryAction=o.first);}},hostAttrs:[1,"mat-mdc-chip"],hostVars:31,hostBindings:function(i,r){i&1&&pe$1("keydown",function(s){return r._handleKeydown(s)}),i&2&&(yt$1("id",r.id),K("role",r.role)("aria-label",r.ariaLabel),Ht$1("mat-"+(r.color||"primary")),H("mdc-evolution-chip",!r._isBasicChip)("mdc-evolution-chip--disabled",r.disabled)("mdc-evolution-chip--with-trailing-action",r._hasTrailingIcon())("mdc-evolution-chip--with-primary-graphic",r.leadingIcon)("mdc-evolution-chip--with-primary-icon",r.leadingIcon)("mdc-evolution-chip--with-avatar",r.leadingIcon)("mat-mdc-chip-with-avatar",r.leadingIcon)("mat-mdc-chip-highlighted",r.highlighted)("mat-mdc-chip-disabled",r.disabled)("mat-mdc-basic-chip",r._isBasicChip)("mat-mdc-standard-chip",!r._isBasicChip)("mat-mdc-chip-with-trailing-icon",r._hasTrailingIcon())("_mat-animation-noopable",r._animationsDisabled));},inputs:{role:"role",id:"id",ariaLabel:[0,"aria-label","ariaLabel"],ariaDescription:[0,"aria-description","ariaDescription"],value:"value",color:"color",removable:[2,"removable","removable",z$1],highlighted:[2,"highlighted","highlighted",z$1],disableRipple:[2,"disableRipple","disableRipple",z$1],disabled:[2,"disabled","disabled",z$1]},outputs:{removed:"removed",destroyed:"destroyed"},exportAs:["matChip"],features:[fe$1([{provide:cv,useExisting:t}])],ngContentSelectors:z0,decls:8,vars:2,consts:[[1,"mat-mdc-chip-focus-overlay"],[1,"mdc-evolution-chip__cell","mdc-evolution-chip__cell--primary"],["matChipContent",""],[1,"mdc-evolution-chip__graphic","mat-mdc-chip-graphic"],[1,"mdc-evolution-chip__text-label","mat-mdc-chip-action-label"],[1,"mat-mdc-chip-primary-focus-indicator","mat-focus-indicator"],[1,"mdc-evolution-chip__cell","mdc-evolution-chip__cell--trailing"]],template:function(i,r){i&1&&(Pe$1(U0),Fe$1(0,"span",0),L(1,"span",1)(2,"span",2),Ce$1(3,VP,2,0,"span",3),L(4,"span",4),X$1(5),Fe$1(6,"span",5),G()()(),Ce$1(7,jP,2,0,"span",6)),i&2&&(V(3),Ee(r.leadingIcon?3:-1),V(4),Ee(r._hasTrailingIcon()?7:-1));},dependencies:[G0],styles:[`.mdc-evolution-chip,
.mdc-evolution-chip__cell,
.mdc-evolution-chip__action {
  display: inline-flex;
  align-items: center;
}

.mdc-evolution-chip {
  position: relative;
  max-width: 100%;
}

.mdc-evolution-chip__cell,
.mdc-evolution-chip__action {
  height: 100%;
}

.mdc-evolution-chip__cell--primary {
  flex-basis: 100%;
  overflow-x: hidden;
}

.mdc-evolution-chip__cell--trailing {
  flex: 1 0 auto;
}

.mdc-evolution-chip__action {
  align-items: center;
  background: none;
  border: none;
  box-sizing: content-box;
  cursor: pointer;
  display: inline-flex;
  justify-content: center;
  outline: none;
  padding: 0;
  text-decoration: none;
  color: inherit;
}

.mdc-evolution-chip__action--presentational {
  cursor: auto;
}

.mdc-evolution-chip--disabled,
.mdc-evolution-chip__action:disabled {
  pointer-events: none;
}
@media (forced-colors: active) {
  .mdc-evolution-chip--disabled,
  .mdc-evolution-chip__action:disabled {
    forced-color-adjust: none;
  }
}

.mdc-evolution-chip__action--primary {
  font: inherit;
  letter-spacing: inherit;
  white-space: inherit;
  overflow-x: hidden;
}
.mat-mdc-standard-chip .mdc-evolution-chip__action--primary::before {
  border-width: var(--mat-chip-outline-width, 1px);
  border-radius: var(--mat-chip-container-shape-radius, 8px);
  box-sizing: border-box;
  content: "";
  height: 100%;
  left: 0;
  position: absolute;
  pointer-events: none;
  top: 0;
  width: 100%;
  z-index: 1;
  border-style: solid;
}
.mat-mdc-standard-chip .mdc-evolution-chip__action--primary {
  padding-left: 12px;
  padding-right: 12px;
}
.mat-mdc-standard-chip.mdc-evolution-chip--with-primary-graphic .mdc-evolution-chip__action--primary {
  padding-left: 0;
  padding-right: 12px;
}
[dir=rtl] .mat-mdc-standard-chip.mdc-evolution-chip--with-primary-graphic .mdc-evolution-chip__action--primary {
  padding-left: 12px;
  padding-right: 0;
}
.mat-mdc-standard-chip:not(.mdc-evolution-chip--disabled) .mdc-evolution-chip__action--primary::before {
  border-color: var(--mat-chip-outline-color, var(--mat-sys-outline));
}
.mdc-evolution-chip__action--primary:not(.mdc-evolution-chip__action--presentational):not(.mdc-ripple-upgraded):focus::before {
  border-color: var(--mat-chip-focus-outline-color, var(--mat-sys-on-surface-variant));
}
.mat-mdc-standard-chip.mdc-evolution-chip--disabled .mdc-evolution-chip__action--primary::before {
  border-color: var(--mat-chip-disabled-outline-color, color-mix(in srgb, var(--mat-sys-on-surface) 12%, transparent));
}
.mat-mdc-standard-chip.mdc-evolution-chip--selected .mdc-evolution-chip__action--primary::before {
  border-width: var(--mat-chip-flat-selected-outline-width, 0);
}
.mat-mdc-basic-chip .mdc-evolution-chip__action--primary {
  font: inherit;
}
.mat-mdc-standard-chip.mdc-evolution-chip--with-leading-action .mdc-evolution-chip__action--primary {
  padding-left: 0;
  padding-right: 12px;
}
[dir=rtl] .mat-mdc-standard-chip.mdc-evolution-chip--with-leading-action .mdc-evolution-chip__action--primary {
  padding-left: 12px;
  padding-right: 0;
}
.mat-mdc-standard-chip.mdc-evolution-chip--with-trailing-action .mdc-evolution-chip__action--primary {
  padding-left: 12px;
  padding-right: 0;
}
[dir=rtl] .mat-mdc-standard-chip.mdc-evolution-chip--with-trailing-action .mdc-evolution-chip__action--primary {
  padding-left: 0;
  padding-right: 12px;
}
.mat-mdc-standard-chip.mdc-evolution-chip--with-leading-action.mdc-evolution-chip--with-trailing-action .mdc-evolution-chip__action--primary {
  padding-left: 0;
  padding-right: 0;
}
.mat-mdc-standard-chip.mdc-evolution-chip--with-primary-graphic.mdc-evolution-chip--with-trailing-action .mdc-evolution-chip__action--primary {
  padding-left: 0;
  padding-right: 0;
}
[dir=rtl] .mat-mdc-standard-chip.mdc-evolution-chip--with-primary-graphic.mdc-evolution-chip--with-trailing-action .mdc-evolution-chip__action--primary {
  padding-left: 0;
  padding-right: 0;
}
.mdc-evolution-chip--with-avatar.mdc-evolution-chip--with-primary-graphic .mdc-evolution-chip__action--primary {
  padding-left: 0;
  padding-right: 12px;
}
[dir=rtl] .mdc-evolution-chip--with-avatar.mdc-evolution-chip--with-primary-graphic .mdc-evolution-chip__action--primary {
  padding-left: 12px;
  padding-right: 0;
}
.mdc-evolution-chip--with-avatar.mdc-evolution-chip--with-primary-graphic.mdc-evolution-chip--with-trailing-action .mdc-evolution-chip__action--primary {
  padding-left: 0;
  padding-right: 0;
}
[dir=rtl] .mdc-evolution-chip--with-avatar.mdc-evolution-chip--with-primary-graphic.mdc-evolution-chip--with-trailing-action .mdc-evolution-chip__action--primary {
  padding-left: 0;
  padding-right: 0;
}

.mdc-evolution-chip__action--secondary {
  position: relative;
  overflow: visible;
}
.mat-mdc-standard-chip:not(.mdc-evolution-chip--disabled) .mdc-evolution-chip__action--secondary {
  color: var(--mat-chip-with-trailing-icon-trailing-icon-color, var(--mat-sys-on-surface-variant));
}
.mat-mdc-standard-chip.mdc-evolution-chip--disabled .mdc-evolution-chip__action--secondary {
  color: var(--mat-chip-with-trailing-icon-disabled-trailing-icon-color, var(--mat-sys-on-surface));
}
.mat-mdc-standard-chip.mdc-evolution-chip--with-trailing-action .mdc-evolution-chip__action--secondary {
  padding-left: 8px;
  padding-right: 8px;
}
.mat-mdc-standard-chip.mdc-evolution-chip--with-primary-graphic.mdc-evolution-chip--with-trailing-action .mdc-evolution-chip__action--secondary {
  padding-left: 8px;
  padding-right: 8px;
}
.mdc-evolution-chip--with-avatar.mdc-evolution-chip--with-primary-graphic.mdc-evolution-chip--with-trailing-action .mdc-evolution-chip__action--secondary {
  padding-left: 8px;
  padding-right: 8px;
}
[dir=rtl] .mdc-evolution-chip--with-avatar.mdc-evolution-chip--with-primary-graphic.mdc-evolution-chip--with-trailing-action .mdc-evolution-chip__action--secondary {
  padding-left: 8px;
  padding-right: 8px;
}

.mdc-evolution-chip__text-label {
  -webkit-user-select: none;
  user-select: none;
  white-space: nowrap;
  text-overflow: ellipsis;
  overflow: hidden;
}
.mat-mdc-standard-chip .mdc-evolution-chip__text-label {
  font-family: var(--mat-chip-label-text-font, var(--mat-sys-label-large-font));
  line-height: var(--mat-chip-label-text-line-height, var(--mat-sys-label-large-line-height));
  font-size: var(--mat-chip-label-text-size, var(--mat-sys-label-large-size));
  font-weight: var(--mat-chip-label-text-weight, var(--mat-sys-label-large-weight));
  letter-spacing: var(--mat-chip-label-text-tracking, var(--mat-sys-label-large-tracking));
}
.mat-mdc-standard-chip:not(.mdc-evolution-chip--disabled) .mdc-evolution-chip__text-label {
  color: var(--mat-chip-label-text-color, var(--mat-sys-on-surface-variant));
}
.mat-mdc-standard-chip.mdc-evolution-chip--selected:not(.mdc-evolution-chip--disabled) .mdc-evolution-chip__text-label {
  color: var(--mat-chip-selected-label-text-color, var(--mat-sys-on-secondary-container));
}
.mat-mdc-standard-chip.mdc-evolution-chip--disabled .mdc-evolution-chip__text-label, .mat-mdc-standard-chip.mdc-evolution-chip--selected.mdc-evolution-chip--disabled .mdc-evolution-chip__text-label {
  color: var(--mat-chip-disabled-label-text-color, color-mix(in srgb, var(--mat-sys-on-surface) 38%, transparent));
}

.mdc-evolution-chip__graphic {
  align-items: center;
  display: inline-flex;
  justify-content: center;
  overflow: hidden;
  pointer-events: none;
  position: relative;
  flex: 1 0 auto;
}
.mat-mdc-standard-chip .mdc-evolution-chip__graphic {
  width: var(--mat-chip-with-avatar-avatar-size, 24px);
  height: var(--mat-chip-with-avatar-avatar-size, 24px);
  font-size: var(--mat-chip-with-avatar-avatar-size, 24px);
}
.mdc-evolution-chip--selecting .mdc-evolution-chip__graphic {
  transition: width 150ms 0ms cubic-bezier(0.4, 0, 0.2, 1);
}
.mdc-evolution-chip--selectable:not(.mdc-evolution-chip--selected):not(.mdc-evolution-chip--with-primary-icon) .mdc-evolution-chip__graphic {
  width: 0;
}
.mat-mdc-standard-chip.mdc-evolution-chip--with-primary-graphic .mdc-evolution-chip__graphic {
  padding-left: 6px;
  padding-right: 6px;
}
.mdc-evolution-chip--with-avatar.mdc-evolution-chip--with-primary-graphic .mdc-evolution-chip__graphic {
  padding-left: 4px;
  padding-right: 8px;
}
[dir=rtl] .mdc-evolution-chip--with-avatar.mdc-evolution-chip--with-primary-graphic .mdc-evolution-chip__graphic {
  padding-left: 8px;
  padding-right: 4px;
}
.mat-mdc-standard-chip.mdc-evolution-chip--with-primary-graphic.mdc-evolution-chip--with-trailing-action .mdc-evolution-chip__graphic {
  padding-left: 6px;
  padding-right: 6px;
}
.mdc-evolution-chip--with-avatar.mdc-evolution-chip--with-primary-graphic.mdc-evolution-chip--with-trailing-action .mdc-evolution-chip__graphic {
  padding-left: 4px;
  padding-right: 8px;
}
[dir=rtl] .mdc-evolution-chip--with-avatar.mdc-evolution-chip--with-primary-graphic.mdc-evolution-chip--with-trailing-action .mdc-evolution-chip__graphic {
  padding-left: 8px;
  padding-right: 4px;
}
.mdc-evolution-chip--with-avatar.mdc-evolution-chip--with-primary-graphic.mdc-evolution-chip--with-leading-action .mdc-evolution-chip__graphic {
  padding-left: 0;
}

.mdc-evolution-chip__checkmark {
  position: absolute;
  opacity: 0;
  top: 50%;
  left: 50%;
  height: 20px;
  width: 20px;
}
.mat-mdc-standard-chip:not(.mdc-evolution-chip--disabled) .mdc-evolution-chip__checkmark {
  color: var(--mat-chip-with-icon-selected-icon-color, var(--mat-sys-on-secondary-container));
}
.mat-mdc-standard-chip.mdc-evolution-chip--disabled .mdc-evolution-chip__checkmark {
  color: var(--mat-chip-with-icon-disabled-icon-color, var(--mat-sys-on-surface));
}
.mdc-evolution-chip--selecting .mdc-evolution-chip__checkmark {
  transition: transform 150ms 0ms cubic-bezier(0.4, 0, 0.2, 1);
  transform: translate(-75%, -50%);
}
.mdc-evolution-chip--selected .mdc-evolution-chip__checkmark {
  transform: translate(-50%, -50%);
  opacity: 1;
}

.mdc-evolution-chip__checkmark-svg {
  display: block;
}

.mdc-evolution-chip__checkmark-path {
  stroke-width: 2px;
  stroke-dasharray: 29.7833385;
  stroke-dashoffset: 29.7833385;
  stroke: currentColor;
}
.mdc-evolution-chip--selecting .mdc-evolution-chip__checkmark-path {
  transition: stroke-dashoffset 150ms 45ms cubic-bezier(0.4, 0, 0.2, 1);
}
.mdc-evolution-chip--selected .mdc-evolution-chip__checkmark-path {
  stroke-dashoffset: 0;
}
@media (forced-colors: active) {
  .mdc-evolution-chip__checkmark-path {
    stroke: CanvasText !important;
  }
}

.mat-mdc-standard-chip .mdc-evolution-chip__icon--trailing {
  height: 18px;
  width: 18px;
  font-size: 18px;
}
.mdc-evolution-chip--disabled .mdc-evolution-chip__icon--trailing.mat-mdc-chip-remove {
  opacity: calc(var(--mat-chip-trailing-action-opacity, 1) * var(--mat-chip-with-trailing-icon-disabled-trailing-icon-opacity, 0.38));
}
.mdc-evolution-chip--disabled .mdc-evolution-chip__icon--trailing.mat-mdc-chip-remove:focus {
  opacity: calc(var(--mat-chip-trailing-action-focus-opacity, 1) * var(--mat-chip-with-trailing-icon-disabled-trailing-icon-opacity, 0.38));
}

.mat-mdc-standard-chip {
  border-radius: var(--mat-chip-container-shape-radius, 8px);
  height: var(--mat-chip-container-height, 32px);
}
.mat-mdc-standard-chip:not(.mdc-evolution-chip--disabled) {
  background-color: var(--mat-chip-elevated-container-color, transparent);
}
.mat-mdc-standard-chip.mdc-evolution-chip--disabled {
  background-color: var(--mat-chip-elevated-disabled-container-color);
}
.mat-mdc-standard-chip.mdc-evolution-chip--selected:not(.mdc-evolution-chip--disabled) {
  background-color: var(--mat-chip-elevated-selected-container-color, var(--mat-sys-secondary-container));
}
.mat-mdc-standard-chip.mdc-evolution-chip--selected.mdc-evolution-chip--disabled {
  background-color: var(--mat-chip-flat-disabled-selected-container-color, color-mix(in srgb, var(--mat-sys-on-surface) 12%, transparent));
}
@media (forced-colors: active) {
  .mat-mdc-standard-chip {
    outline: solid 1px;
  }
}

.mat-mdc-standard-chip .mdc-evolution-chip__icon--primary {
  border-radius: var(--mat-chip-with-avatar-avatar-shape-radius, 24px);
  width: var(--mat-chip-with-icon-icon-size, 18px);
  height: var(--mat-chip-with-icon-icon-size, 18px);
  font-size: var(--mat-chip-with-icon-icon-size, 18px);
}
.mdc-evolution-chip--selected .mdc-evolution-chip__icon--primary {
  opacity: 0;
}
.mat-mdc-standard-chip:not(.mdc-evolution-chip--disabled) .mdc-evolution-chip__icon--primary {
  color: var(--mat-chip-with-icon-icon-color, var(--mat-sys-on-surface-variant));
}
.mat-mdc-standard-chip.mdc-evolution-chip--disabled .mdc-evolution-chip__icon--primary {
  color: var(--mat-chip-with-icon-disabled-icon-color, var(--mat-sys-on-surface));
}

.mat-mdc-chip-highlighted {
  --mat-chip-with-icon-icon-color: var(--mat-chip-with-icon-selected-icon-color, var(--mat-sys-on-secondary-container));
  --mat-chip-elevated-container-color: var(--mat-chip-elevated-selected-container-color, var(--mat-sys-secondary-container));
  --mat-chip-label-text-color: var(--mat-chip-selected-label-text-color, var(--mat-sys-on-secondary-container));
  --mat-chip-outline-width: var(--mat-chip-flat-selected-outline-width, 0);
}

.mat-mdc-chip-focus-overlay {
  background: var(--mat-chip-focus-state-layer-color, var(--mat-sys-on-surface-variant));
}
.mat-mdc-chip-selected .mat-mdc-chip-focus-overlay, .mat-mdc-chip-highlighted .mat-mdc-chip-focus-overlay {
  background: var(--mat-chip-selected-focus-state-layer-color, var(--mat-sys-on-secondary-container));
}
.mat-mdc-chip:hover .mat-mdc-chip-focus-overlay {
  background: var(--mat-chip-hover-state-layer-color, var(--mat-sys-on-surface-variant));
  opacity: var(--mat-chip-hover-state-layer-opacity, var(--mat-sys-hover-state-layer-opacity));
}
.mat-mdc-chip-focus-overlay .mat-mdc-chip-selected:hover, .mat-mdc-chip-highlighted:hover .mat-mdc-chip-focus-overlay {
  background: var(--mat-chip-selected-hover-state-layer-color, var(--mat-sys-on-secondary-container));
  opacity: var(--mat-chip-selected-hover-state-layer-opacity, var(--mat-sys-hover-state-layer-opacity));
}
.mat-mdc-chip.cdk-focused .mat-mdc-chip-focus-overlay {
  background: var(--mat-chip-focus-state-layer-color, var(--mat-sys-on-surface-variant));
  opacity: var(--mat-chip-focus-state-layer-opacity, var(--mat-sys-focus-state-layer-opacity));
}
.mat-mdc-chip-selected.cdk-focused .mat-mdc-chip-focus-overlay, .mat-mdc-chip-highlighted.cdk-focused .mat-mdc-chip-focus-overlay {
  background: var(--mat-chip-selected-focus-state-layer-color, var(--mat-sys-on-secondary-container));
  opacity: var(--mat-chip-selected-focus-state-layer-opacity, var(--mat-sys-focus-state-layer-opacity));
}

.mdc-evolution-chip--disabled:not(.mdc-evolution-chip--selected) .mat-mdc-chip-avatar {
  opacity: var(--mat-chip-with-avatar-disabled-avatar-opacity, 0.38);
}

.mdc-evolution-chip--disabled .mdc-evolution-chip__icon--trailing {
  opacity: var(--mat-chip-with-trailing-icon-disabled-trailing-icon-opacity, 0.38);
}

.mdc-evolution-chip--disabled.mdc-evolution-chip--selected .mdc-evolution-chip__checkmark {
  opacity: var(--mat-chip-with-icon-disabled-icon-opacity, 0.38);
}

.mat-mdc-standard-chip.mdc-evolution-chip--disabled {
  opacity: var(--mat-chip-disabled-container-opacity, 1);
}
.mat-mdc-standard-chip.mdc-evolution-chip--selected .mdc-evolution-chip__icon--trailing, .mat-mdc-standard-chip.mat-mdc-chip-highlighted .mdc-evolution-chip__icon--trailing {
  color: var(--mat-chip-selected-trailing-icon-color, var(--mat-sys-on-secondary-container));
}
.mat-mdc-standard-chip.mdc-evolution-chip--selected.mdc-evolution-chip--disabled .mdc-evolution-chip__icon--trailing, .mat-mdc-standard-chip.mat-mdc-chip-highlighted.mdc-evolution-chip--disabled .mdc-evolution-chip__icon--trailing {
  color: var(--mat-chip-selected-disabled-trailing-icon-color, var(--mat-sys-on-surface));
}

.mat-mdc-chip-edit, .mat-mdc-chip-remove {
  opacity: var(--mat-chip-trailing-action-opacity, 1);
}
.mat-mdc-chip-edit:focus, .mat-mdc-chip-remove:focus {
  opacity: var(--mat-chip-trailing-action-focus-opacity, 1);
}
.mat-mdc-chip-edit::after, .mat-mdc-chip-remove::after {
  background-color: var(--mat-chip-trailing-action-state-layer-color, var(--mat-sys-on-surface-variant));
}
.mat-mdc-chip-edit:hover::after, .mat-mdc-chip-remove:hover::after {
  opacity: calc(var(--mat-chip-hover-state-layer-opacity, var(--mat-sys-hover-state-layer-opacity)) + var(--mat-chip-trailing-action-hover-state-layer-opacity, var(--mat-sys-hover-state-layer-opacity)));
}
.mat-mdc-chip-edit:focus::after, .mat-mdc-chip-remove:focus::after {
  opacity: calc(var(--mat-chip-hover-state-layer-opacity, var(--mat-sys-hover-state-layer-opacity)) + var(--mat-chip-trailing-action-focus-state-layer-opacity, var(--mat-sys-focus-state-layer-opacity)));
}

.mat-mdc-chip-selected .mat-mdc-chip-remove::after,
.mat-mdc-chip-highlighted .mat-mdc-chip-remove::after {
  background-color: var(--mat-chip-selected-trailing-action-state-layer-color, var(--mat-sys-on-secondary-container));
}

.mat-mdc-chip.cdk-focused .mat-mdc-chip-edit:focus::after, .mat-mdc-chip.cdk-focused .mat-mdc-chip-remove:focus::after {
  opacity: calc(var(--mat-chip-selected-focus-state-layer-opacity, var(--mat-sys-focus-state-layer-opacity)) + var(--mat-chip-trailing-action-focus-state-layer-opacity, var(--mat-sys-focus-state-layer-opacity)));
}
.mat-mdc-chip.cdk-focused .mat-mdc-chip-edit:hover::after, .mat-mdc-chip.cdk-focused .mat-mdc-chip-remove:hover::after {
  opacity: calc(var(--mat-chip-selected-focus-state-layer-opacity, var(--mat-sys-focus-state-layer-opacity)) + var(--mat-chip-trailing-action-hover-state-layer-opacity, var(--mat-sys-hover-state-layer-opacity)));
}

.mat-mdc-standard-chip {
  -webkit-tap-highlight-color: transparent;
}
.mat-mdc-standard-chip .mat-mdc-chip-graphic,
.mat-mdc-standard-chip .mat-mdc-chip-trailing-icon {
  box-sizing: content-box;
}
.mat-mdc-standard-chip._mat-animation-noopable,
.mat-mdc-standard-chip._mat-animation-noopable .mdc-evolution-chip__graphic,
.mat-mdc-standard-chip._mat-animation-noopable .mdc-evolution-chip__checkmark,
.mat-mdc-standard-chip._mat-animation-noopable .mdc-evolution-chip__checkmark-path {
  transition-duration: 1ms;
  animation-duration: 1ms;
}

.mat-mdc-chip-focus-overlay {
  top: 0;
  left: 0;
  right: 0;
  bottom: 0;
  position: absolute;
  pointer-events: none;
  opacity: 0;
  border-radius: inherit;
  transition: opacity 150ms linear;
}
._mat-animation-noopable .mat-mdc-chip-focus-overlay {
  transition: none;
}
.mat-mdc-basic-chip .mat-mdc-chip-focus-overlay {
  display: none;
}

.mat-mdc-chip .mat-ripple.mat-mdc-chip-ripple {
  top: 0;
  left: 0;
  right: 0;
  bottom: 0;
  position: absolute;
  pointer-events: none;
  border-radius: inherit;
}

.mat-mdc-chip-avatar {
  text-align: center;
  line-height: 1;
  color: var(--mat-chip-with-icon-icon-color, currentColor);
}

.mat-mdc-chip {
  position: relative;
  z-index: 0;
}

.mat-mdc-chip-action-label {
  text-align: left;
  z-index: 1;
}
[dir=rtl] .mat-mdc-chip-action-label {
  text-align: right;
}
.mat-mdc-chip.mdc-evolution-chip--with-trailing-action .mat-mdc-chip-action-label {
  position: relative;
}
.mat-mdc-chip-action-label .mat-mdc-chip-primary-focus-indicator {
  position: absolute;
  top: 0;
  right: 0;
  bottom: 0;
  left: 0;
  pointer-events: none;
}
.mat-mdc-chip-action-label .mat-focus-indicator::before {
  margin: calc(calc(var(--mat-focus-indicator-border-width, 3px) + 2px) * -1);
}

.mat-mdc-chip-edit::before, .mat-mdc-chip-remove::before {
  margin: calc(var(--mat-focus-indicator-border-width, 3px) * -1);
  left: 8px;
  right: 8px;
}
.mat-mdc-chip-edit::after, .mat-mdc-chip-remove::after {
  content: "";
  display: block;
  opacity: 0;
  position: absolute;
  top: -3px;
  bottom: -3px;
  left: 5px;
  right: 5px;
  border-radius: 50%;
  box-sizing: border-box;
  padding: 12px;
  margin: -12px;
  background-clip: content-box;
}
.mat-mdc-chip-edit .mat-icon, .mat-mdc-chip-remove .mat-icon {
  width: 18px;
  height: 18px;
  font-size: 18px;
  box-sizing: content-box;
}

.mat-chip-edit-input {
  cursor: text;
  display: inline-block;
  color: inherit;
  outline: 0;
}

@media (forced-colors: active) {
  .mat-mdc-chip-selected:not(.mat-mdc-chip-multiple) {
    outline-width: 3px;
  }
}

.mat-mdc-chip-action:focus-visible .mat-focus-indicator::before {
  content: "";
}

.mdc-evolution-chip__icon, .mat-mdc-chip-edit .mat-icon, .mat-mdc-chip-remove .mat-icon {
  min-height: fit-content;
}

img.mdc-evolution-chip__icon {
  min-height: 0;
}
`],encapsulation:2})}return t})();var $P=(()=>{class t extends rv{_defaultOptions=d(av,{optional:true});chipListSelectable=true;_chipListMultiple=false;_chipListHideSingleSelectionIndicator=this._defaultOptions?.hideSingleSelectionIndicator??false;get selectable(){return this._selectable&&this.chipListSelectable}set selectable(e){this._selectable=e,this._changeDetectorRef.markForCheck();}_selectable=true;get selected(){return this._selected}set selected(e){this._setSelectedState(e,false,true);}_selected=false;get ariaSelected(){return this.selectable?this.selected.toString():null}basicChipAttrName="mat-basic-chip-option";selectionChange=new U$1;ngOnInit(){super.ngOnInit(),this.role="presentation";}select(){this._setSelectedState(true,false,true);}deselect(){this._setSelectedState(false,false,true);}selectViaInteraction(){this._setSelectedState(true,true,true);}toggleSelected(e=false){return this._setSelectedState(!this.selected,e,true),this.selected}_handlePrimaryActionInteraction(){this.disabled||(this.focus(),this.selectable&&this.toggleSelected(true));}_hasLeadingGraphic(){return this.leadingIcon?true:!this._chipListHideSingleSelectionIndicator||this._chipListMultiple}_setSelectedState(e,i,r){e!==this.selected&&(this._selected=e,r&&this.selectionChange.emit({source:this,isUserInput:i,selected:this.selected}),this._changeDetectorRef.markForCheck());}static \u0275fac=(()=>{let e;return function(r){return (e||(e=Re$1(t)))(r||t)}})();static \u0275cmp=Z$1({type:t,selectors:[["mat-basic-chip-option"],["","mat-basic-chip-option",""],["mat-chip-option"],["","mat-chip-option",""]],hostAttrs:[1,"mat-mdc-chip","mat-mdc-chip-option"],hostVars:37,hostBindings:function(i,r){i&2&&(yt$1("id",r.id),K("tabindex",null)("aria-label",null)("aria-description",null)("role",r.role),H("mdc-evolution-chip",!r._isBasicChip)("mdc-evolution-chip--filter",!r._isBasicChip)("mdc-evolution-chip--selectable",!r._isBasicChip)("mat-mdc-chip-selected",r.selected)("mat-mdc-chip-multiple",r._chipListMultiple)("mat-mdc-chip-disabled",r.disabled)("mat-mdc-chip-with-avatar",r.leadingIcon)("mdc-evolution-chip--disabled",r.disabled)("mdc-evolution-chip--selected",r.selected)("mdc-evolution-chip--selecting",!r._animationsDisabled)("mdc-evolution-chip--with-trailing-action",r._hasTrailingIcon())("mdc-evolution-chip--with-primary-icon",r.leadingIcon)("mdc-evolution-chip--with-primary-graphic",r._hasLeadingGraphic())("mdc-evolution-chip--with-avatar",r.leadingIcon)("mat-mdc-chip-highlighted",r.highlighted)("mat-mdc-chip-with-trailing-icon",r._hasTrailingIcon()));},inputs:{selectable:[2,"selectable","selectable",z$1],selected:[2,"selected","selected",z$1]},outputs:{selectionChange:"selectionChange"},features:[fe$1([{provide:rv,useExisting:t},{provide:cv,useExisting:t}]),re$1],ngContentSelectors:z0,decls:8,vars:6,consts:[[1,"mat-mdc-chip-focus-overlay"],[1,"mdc-evolution-chip__cell","mdc-evolution-chip__cell--primary"],["matChipAction","","role","option",3,"_allowFocusWhenDisabled"],[1,"mdc-evolution-chip__graphic","mat-mdc-chip-graphic"],[1,"mdc-evolution-chip__text-label","mat-mdc-chip-action-label"],[1,"mat-mdc-chip-primary-focus-indicator","mat-focus-indicator"],[1,"mdc-evolution-chip__cell","mdc-evolution-chip__cell--trailing"],[1,"mdc-evolution-chip__checkmark"],["viewBox","-2 -3 30 30","focusable","false","aria-hidden","true",1,"mdc-evolution-chip__checkmark-svg"],["fill","none","stroke","currentColor","d","M1.73,12.91 8.1,19.28 22.79,4.59",1,"mdc-evolution-chip__checkmark-path"]],template:function(i,r){i&1&&(Pe$1(U0),Fe$1(0,"span",0),L(1,"span",1)(2,"button",2),Ce$1(3,BP,5,0,"span",3),L(4,"span",4),X$1(5),Fe$1(6,"span",5),G()()(),Ce$1(7,HP,2,0,"span",6)),i&2&&(V(2),He("_allowFocusWhenDisabled",true),K("aria-description",r.ariaDescription)("aria-label",r.ariaLabel)("aria-selected",r.ariaSelected),V(),Ee(r._hasLeadingGraphic()?3:-1),V(4),Ee(r._hasTrailingIcon()?7:-1));},dependencies:[lv],styles:[UP],encapsulation:2})}return t})();var GP=(()=>{class t{_elementRef=d(T);_changeDetectorRef=d(Ie$1);_dir=d(Pt,{optional:true});_lastDestroyedFocusedChipIndex=null;_keyManager;_destroyed=new b;_defaultRole="presentation";get chipFocusChanges(){return this._getChipStream(e=>e._onFocus)}get chipDestroyedChanges(){return this._getChipStream(e=>e.destroyed)}get chipRemovedChanges(){return this._getChipStream(e=>e.removed)}get disabled(){return this._disabled}set disabled(e){this._disabled=e,this._syncChipsState();}_disabled=false;get empty(){return !this._chips||this._chips.length===0}get role(){return this._explicitRole?this._explicitRole:this.empty?null:this._defaultRole}tabIndex=0;set role(e){this._explicitRole=e;}_explicitRole=null;get focused(){return this._hasFocusedChip()}_chips;_chipActions=new pn;ngAfterViewInit(){this._setUpFocusManagement(),this._trackChipSetChanges(),this._trackDestroyedFocusedChip();}ngOnDestroy(){this._keyManager?.destroy(),this._chipActions.destroy(),this._destroyed.next(),this._destroyed.complete();}_hasFocusedChip(){return this._chips&&this._chips.some(e=>e._hasFocus())}_syncChipsState(){this._chips?.forEach(e=>{e._chipListDisabled=this._disabled,e._changeDetectorRef.markForCheck();});}focus(){}_handleKeydown(e){this._originatesFromChip(e)&&this._keyManager.onKeydown(e);}_isValidIndex(e){return e>=0&&e<this._chips.length}_allowFocusEscape(){let e=this._elementRef.nativeElement.tabIndex;e!==-1&&(this._elementRef.nativeElement.tabIndex=-1,setTimeout(()=>this._elementRef.nativeElement.tabIndex=e));}_getChipStream(e){return this._chips.changes.pipe(Xe(null),ct$1(()=>Rn(...this._chips.map(e))))}_originatesFromChip(e){let i=e.target;for(;i&&i!==this._elementRef.nativeElement;){if(i.classList.contains("mat-mdc-chip"))return  true;i=i.parentElement;}return  false}_setUpFocusManagement(){this._chips.changes.pipe(Xe(this._chips)).subscribe(e=>{let i=[];e.forEach(r=>r._getActions().forEach(o=>i.push(o))),this._chipActions.reset(i),this._chipActions.notifyOnChanges();}),this._keyManager=new qr$1(this._chipActions).withVerticalOrientation().withHorizontalOrientation(this._dir?this._dir.value:"ltr").withHomeAndEnd().skipPredicate(e=>this._skipPredicate(e)),this.chipFocusChanges.pipe(ge$1(this._destroyed)).subscribe(({chip:e})=>{let i=e._getSourceAction(document.activeElement);i&&this._keyManager.updateActiveItem(i);}),this._dir?.change.pipe(ge$1(this._destroyed)).subscribe(e=>this._keyManager.withHorizontalOrientation(e));}_skipPredicate(e){return e.disabled}_trackChipSetChanges(){this._chips.changes.pipe(Xe(null),ge$1(this._destroyed)).subscribe(()=>{this.disabled&&Promise.resolve().then(()=>this._syncChipsState()),this._redirectDestroyedChipFocus();});}_trackDestroyedFocusedChip(){this.chipDestroyedChanges.pipe(ge$1(this._destroyed)).subscribe(e=>{let r=this._chips.toArray().indexOf(e.chip),o=e.chip._hasFocus(),s=e.chip._hadFocusOnRemove&&this._keyManager.activeItem&&e.chip._getActions().includes(this._keyManager.activeItem),a=o||s;this._isValidIndex(r)&&a&&(this._lastDestroyedFocusedChipIndex=r);});}_redirectDestroyedChipFocus(){if(this._lastDestroyedFocusedChipIndex!=null){if(this._chips.length){let e=Math.min(this._lastDestroyedFocusedChipIndex,this._chips.length-1),i=this._chips.toArray()[e];i.disabled?this._chips.length===1?this.focus():this._keyManager.setPreviousItemActive():i.focus();}else this.focus();this._lastDestroyedFocusedChipIndex=null;}}static \u0275fac=function(i){return new(i||t)};static \u0275cmp=Z$1({type:t,selectors:[["mat-chip-set"]],contentQueries:function(i,r,o){if(i&1&&Nt(o,rv,5),i&2){let s;W$1(s=q())&&(r._chips=s);}},hostAttrs:[1,"mat-mdc-chip-set","mdc-evolution-chip-set"],hostVars:1,hostBindings:function(i,r){i&1&&pe$1("keydown",function(s){return r._handleKeydown(s)}),i&2&&K("role",r.role);},inputs:{disabled:[2,"disabled","disabled",z$1],role:"role",tabIndex:[2,"tabIndex","tabIndex",e=>e==null?0:Ot(e)]},ngContentSelectors:$0,decls:2,vars:0,consts:[["role","presentation",1,"mdc-evolution-chip-set__chips"]],template:function(i,r){i&1&&(Pe$1(),Ye(0,"div",0),X$1(1),st$1());},styles:[`.mat-mdc-chip-set {
  display: flex;
}
.mat-mdc-chip-set:focus {
  outline: none;
}
.mat-mdc-chip-set .mdc-evolution-chip-set__chips {
  min-width: 100%;
  margin-left: -8px;
  margin-right: 0;
}
.mat-mdc-chip-set .mdc-evolution-chip {
  margin: 4px 0 4px 8px;
}
[dir=rtl] .mat-mdc-chip-set .mdc-evolution-chip-set__chips {
  margin-left: 0;
  margin-right: -8px;
}
[dir=rtl] .mat-mdc-chip-set .mdc-evolution-chip {
  margin-left: 0;
  margin-right: 8px;
}

.mdc-evolution-chip-set__chips {
  display: flex;
  flex-flow: wrap;
  min-width: 0;
}

.mat-mdc-chip-set-stacked {
  flex-direction: column;
  align-items: flex-start;
}
.mat-mdc-chip-set-stacked .mat-mdc-chip {
  width: 100%;
}
.mat-mdc-chip-set-stacked .mdc-evolution-chip__graphic {
  flex-grow: 0;
}
.mat-mdc-chip-set-stacked .mdc-evolution-chip__action--primary {
  flex-basis: 100%;
  justify-content: start;
}

input.mat-mdc-chip-input {
  flex: 1 0 150px;
  margin-left: 8px;
}
[dir=rtl] input.mat-mdc-chip-input {
  margin-left: 0;
  margin-right: 8px;
}
.mat-mdc-form-field:not(.mat-form-field-hide-placeholder) input.mat-mdc-chip-input::placeholder {
  opacity: 1;
}
.mat-mdc-form-field:not(.mat-form-field-hide-placeholder) input.mat-mdc-chip-input::-moz-placeholder {
  opacity: 1;
}
.mat-mdc-form-field:not(.mat-form-field-hide-placeholder) input.mat-mdc-chip-input::-webkit-input-placeholder {
  opacity: 1;
}
.mat-mdc-form-field:not(.mat-form-field-hide-placeholder) input.mat-mdc-chip-input:-ms-input-placeholder {
  opacity: 1;
}
.mat-mdc-chip-set + input.mat-mdc-chip-input {
  margin-left: 0;
  margin-right: 0;
}
`],encapsulation:2})}return t})(),ov=class{source;value;constructor(n,e){this.source=n,this.value=e;}},WP={provide:qn,useExisting:$e(()=>qP),multi:true},qP=(()=>{class t extends GP{_onTouched=()=>{};_onChange=()=>{};_defaultRole="listbox";_defaultOptions=d(av,{optional:true});get multiple(){return this._multiple}set multiple(e){this._multiple=e,this._syncListboxProperties();}_multiple=false;get selected(){let e=this._chips.toArray().filter(i=>i.selected);return this.multiple?e:e[0]}ariaOrientation="horizontal";get selectable(){return this._selectable}set selectable(e){this._selectable=e,this._syncListboxProperties();}_selectable=true;compareWith=(e,i)=>e===i;required=false;get hideSingleSelectionIndicator(){return this._hideSingleSelectionIndicator}set hideSingleSelectionIndicator(e){this._hideSingleSelectionIndicator=e,this._syncListboxProperties();}_hideSingleSelectionIndicator=this._defaultOptions?.hideSingleSelectionIndicator??false;get chipSelectionChanges(){return this._getChipStream(e=>e.selectionChange)}get chipBlurChanges(){return this._getChipStream(e=>e._onBlur)}get value(){return this._value}set value(e){this._chips&&this._chips.length&&this._setSelectionByValue(e,false),this._value=e;}_value;change=new U$1;_chips=void 0;ngAfterContentInit(){this._chips.changes.pipe(Xe(null),ge$1(this._destroyed)).subscribe(()=>{this.value!==void 0&&Promise.resolve().then(()=>{this._setSelectionByValue(this.value,false);}),this._syncListboxProperties();}),this.chipBlurChanges.pipe(ge$1(this._destroyed)).subscribe(()=>this._blur()),this.chipSelectionChanges.pipe(ge$1(this._destroyed)).subscribe(e=>{this.multiple||this._chips.forEach(i=>{i!==e.source&&i._setSelectedState(false,false,false);}),e.isUserInput&&this._propagateChanges();});}focus(){if(this.disabled)return;let e=this._getFirstSelectedChip();e&&!e.disabled?e.focus():this._chips.length>0?this._keyManager.setFirstItemActive():this._elementRef.nativeElement.focus();}writeValue(e){e!=null?this.value=e:this.value=void 0;}registerOnChange(e){this._onChange=e;}registerOnTouched(e){this._onTouched=e;}setDisabledState(e){this.disabled=e;}_setSelectionByValue(e,i=true){this._clearSelection(),Array.isArray(e)?e.forEach(r=>this._selectValue(r,i)):this._selectValue(e,i);}_blur(){this.disabled||setTimeout(()=>{this.focused||this._markAsTouched();});}_keydown(e){e.keyCode===9&&super._allowFocusEscape();}_markAsTouched(){this._onTouched(),this._changeDetectorRef.markForCheck();}_propagateChanges(){let e=null;Array.isArray(this.selected)?e=this.selected.map(i=>i.value):e=this.selected?this.selected.value:void 0,this._value=e,this.change.emit(new ov(this,e)),this._onChange(e),this._changeDetectorRef.markForCheck();}_clearSelection(e){this._chips.forEach(i=>{i!==e&&i.deselect();});}_selectValue(e,i){let r=this._chips.find(o=>o.value!=null&&this.compareWith(o.value,e));return r&&(i?r.selectViaInteraction():r.select()),r}_syncListboxProperties(){this._chips&&Promise.resolve().then(()=>{this._chips.forEach(e=>{e._chipListMultiple=this.multiple,e.chipListSelectable=this._selectable,e._chipListHideSingleSelectionIndicator=this.hideSingleSelectionIndicator,e._changeDetectorRef.markForCheck();});});}_getFirstSelectedChip(){return Array.isArray(this.selected)?this.selected.length?this.selected[0]:void 0:this.selected}_skipPredicate(e){return  false}static \u0275fac=(()=>{let e;return function(r){return (e||(e=Re$1(t)))(r||t)}})();static \u0275cmp=Z$1({type:t,selectors:[["mat-chip-listbox"]],contentQueries:function(i,r,o){if(i&1&&Nt(o,$P,5),i&2){let s;W$1(s=q())&&(r._chips=s);}},hostAttrs:[1,"mdc-evolution-chip-set","mat-mdc-chip-listbox"],hostVars:10,hostBindings:function(i,r){i&1&&pe$1("focus",function(){return r.focus()})("blur",function(){return r._blur()})("keydown",function(s){return r._keydown(s)}),i&2&&(yt$1("tabIndex",r.disabled||r.empty?-1:r.tabIndex),K("role",r.role)("aria-required",r.role?r.required:null)("aria-disabled",r.disabled.toString())("aria-multiselectable",r.multiple)("aria-orientation",r.ariaOrientation),H("mat-mdc-chip-list-disabled",r.disabled)("mat-mdc-chip-list-required",r.required));},inputs:{multiple:[2,"multiple","multiple",z$1],ariaOrientation:[0,"aria-orientation","ariaOrientation"],selectable:[2,"selectable","selectable",z$1],compareWith:"compareWith",required:[2,"required","required",z$1],hideSingleSelectionIndicator:[2,"hideSingleSelectionIndicator","hideSingleSelectionIndicator",z$1],value:"value"},outputs:{change:"change"},features:[fe$1([WP]),re$1],ngContentSelectors:$0,decls:2,vars:0,consts:[["role","presentation",1,"mdc-evolution-chip-set__chips"]],template:function(i,r){i&1&&(Pe$1(),Ye(0,"div",0),X$1(1),st$1());},styles:[zP],encapsulation:2})}return t})();var W0=(()=>{class t{static \u0275fac=function(i){return new(i||t)};static \u0275mod=M({type:t});static \u0275inj=I({providers:[Vu,{provide:av,useValue:{separatorKeyCodes:[13]}}],imports:[Yr$1,ye$1]})}return t})();var q0=(()=>{class t{static \u0275fac=function(i){return new(i||t)};static \u0275mod=M({type:t});static \u0275inj=I({imports:[Pa]})}return t})();var Ka=(()=>{class t{_listeners=[];notify(e,i){for(let r of this._listeners)r(e,i);}listen(e){return this._listeners.push(e),()=>{this._listeners=this._listeners.filter(i=>e!==i);}}ngOnDestroy(){this._listeners=[];}static \u0275fac=function(i){return new(i||t)};static \u0275prov=D({token:t,factory:t.\u0275fac})}return t})();var Y0=(()=>{class t{static \u0275fac=function(i){return new(i||t)};static \u0275mod=M({type:t});static \u0275inj=I({imports:[q0,ye$1]})}return t})();var dv=new m$1("CdkAccordion"),Z0=(()=>{class t{_stateChanges=new b;_openCloseAllActions=new b;id=d(Ae$1).getId("cdk-accordion-");multi=false;openAll(){this.multi&&this._openCloseAllActions.next(true);}closeAll(){this._openCloseAllActions.next(false);}ngOnChanges(e){this._stateChanges.next(e);}ngOnDestroy(){this._stateChanges.complete(),this._openCloseAllActions.complete();}static \u0275fac=function(i){return new(i||t)};static \u0275dir=C({type:t,selectors:[["cdk-accordion"],["","cdkAccordion",""]],inputs:{multi:[2,"multi","multi",z$1]},exportAs:["cdkAccordion"],features:[fe$1([{provide:dv,useExisting:t}]),ke$1]})}return t})(),Q0=(()=>{class t{accordion=d(dv,{optional:true,skipSelf:true});_changeDetectorRef=d(Ie$1);_expansionDispatcher=d(Ka);_openCloseAllSubscription=de.EMPTY;closed=new U$1;opened=new U$1;destroyed=new U$1;expandedChange=new U$1;id=d(Ae$1).getId("cdk-accordion-child-");get expanded(){return this._expanded}set expanded(e){if(this._expanded!==e){if(this._expanded=e,this.expandedChange.emit(e),e){this.opened.emit();let i=this.accordion?this.accordion.id:this.id;this._expansionDispatcher.notify(this.id,i);}else this.closed.emit();this._changeDetectorRef.markForCheck();}}_expanded=false;get disabled(){return this._disabled()}set disabled(e){this._disabled.set(e);}_disabled=ie(false);_removeUniqueSelectionListener=()=>{};ngOnInit(){this._removeUniqueSelectionListener=this._expansionDispatcher.listen((e,i)=>{this.accordion&&!this.accordion.multi&&this.accordion.id===i&&this.id!==e&&(this.expanded=false);}),this.accordion&&(this._openCloseAllSubscription=this._subscribeToOpenCloseAllActions());}ngOnDestroy(){this.opened.complete(),this.closed.complete(),this.destroyed.emit(),this.destroyed.complete(),this._removeUniqueSelectionListener(),this._openCloseAllSubscription.unsubscribe();}toggle(){this.disabled||(this.expanded=!this.expanded);}close(){this.disabled||(this.expanded=false);}open(){this.disabled||(this.expanded=true);}_subscribeToOpenCloseAllActions(){return this.accordion._openCloseAllActions.subscribe(e=>{this.disabled||(this.expanded=e);})}static \u0275fac=function(i){return new(i||t)};static \u0275dir=C({type:t,selectors:[["cdk-accordion-item"],["","cdkAccordionItem",""]],inputs:{expanded:[2,"expanded","expanded",z$1],disabled:[2,"disabled","disabled",z$1]},outputs:{closed:"closed",opened:"opened",destroyed:"destroyed",expandedChange:"expandedChange"},exportAs:["cdkAccordionItem"],features:[fe$1([{provide:dv,useValue:void 0}])]})}return t})(),K0=(()=>{class t{static \u0275fac=function(i){return new(i||t)};static \u0275mod=M({type:t});static \u0275inj=I({})}return t})();var YP=["body"],ZP=["bodyWrapper"],QP=[[["mat-expansion-panel-header"]],"*",[["mat-action-row"]]],KP=["mat-expansion-panel-header","*","mat-action-row"];function XP(t,n){}var JP=[[["mat-panel-title"]],[["mat-panel-description"]],"*"],e1=["mat-panel-title","mat-panel-description","*"];function t1(t,n){t&1&&(Ye(0,"span",1),ln$1(),Ye(1,"svg",2),At(2,"path",3),st$1()());}var uv=new m$1("MAT_ACCORDION"),X0=new m$1("MAT_EXPANSION_PANEL"),n1=(()=>{class t{_template=d(St$1);_expansionPanel=d(X0,{optional:true});static \u0275fac=function(i){return new(i||t)};static \u0275dir=C({type:t,selectors:[["ng-template","matExpansionPanelContent",""]]})}return t})(),J0=new m$1("MAT_EXPANSION_PANEL_DEFAULT_OPTIONS"),i1=(()=>{class t extends Q0{_viewContainerRef=d(_t$1);_animationsDisabled=je();_document=d(S$1);_ngZone=d(w);_elementRef=d(T);_renderer=d(_e);_cleanupTransitionEnd;get hideToggle(){return this._hideToggle||this.accordion&&this.accordion.hideToggle}set hideToggle(e){this._hideToggle=e;}_hideToggle=false;get togglePosition(){return this._togglePosition||this.accordion&&this.accordion.togglePosition}set togglePosition(e){this._togglePosition=e;}_togglePosition;afterExpand=new U$1;afterCollapse=new U$1;_inputChanges=new b;accordion=d(uv,{optional:true,skipSelf:true});_lazyContent;_body;_bodyWrapper;_portal;_headerId=d(Ae$1).getId("mat-expansion-panel-header-");constructor(){super();let e=d(J0,{optional:true});this._expansionDispatcher=d(Ka),e&&(this.hideToggle=e.hideToggle);}_hasSpacing(){return this.accordion?this.expanded&&this.accordion.displayMode==="default":false}_getExpandedState(){return this.expanded?"expanded":"collapsed"}toggle(){this.expanded=!this.expanded;}close(){this.expanded=false;}open(){this.expanded=true;}ngAfterContentInit(){this._lazyContent&&this._lazyContent._expansionPanel===this&&this.opened.pipe(Xe(null),ue(()=>this.expanded&&!this._portal),ze$1(1)).subscribe(()=>{this._portal=new Yn(this._lazyContent._template,this._viewContainerRef);}),this._setupAnimationEvents();}ngOnChanges(e){this._inputChanges.next(e);}ngOnDestroy(){super.ngOnDestroy(),this._cleanupTransitionEnd?.(),this._inputChanges.complete();}_containsFocus(){if(this._body){let e=this._document.activeElement,i=this._body.nativeElement;return e===i||i.contains(e)}return  false}_transitionEndListener=({target:e,propertyName:i})=>{e===this._bodyWrapper?.nativeElement&&i==="grid-template-rows"&&this._ngZone.run(()=>{this.expanded?this.afterExpand.emit():this.afterCollapse.emit();});};_setupAnimationEvents(){this._ngZone.runOutsideAngular(()=>{this._animationsDisabled?(this.opened.subscribe(()=>this._ngZone.run(()=>this.afterExpand.emit())),this.closed.subscribe(()=>this._ngZone.run(()=>this.afterCollapse.emit()))):setTimeout(()=>{let e=this._elementRef.nativeElement;this._cleanupTransitionEnd=this._renderer.listen(e,"transitionend",this._transitionEndListener),e.classList.add("mat-expansion-panel-animations-enabled");},200);});}static \u0275fac=function(i){return new(i||t)};static \u0275cmp=Z$1({type:t,selectors:[["mat-expansion-panel"]],contentQueries:function(i,r,o){if(i&1&&Nt(o,n1,5),i&2){let s;W$1(s=q())&&(r._lazyContent=s.first);}},viewQuery:function(i,r){if(i&1&&Ze(YP,5)(ZP,5),i&2){let o;W$1(o=q())&&(r._body=o.first),W$1(o=q())&&(r._bodyWrapper=o.first);}},hostAttrs:[1,"mat-expansion-panel"],hostVars:4,hostBindings:function(i,r){i&2&&H("mat-expanded",r.expanded)("mat-expansion-panel-spacing",r._hasSpacing());},inputs:{hideToggle:[2,"hideToggle","hideToggle",z$1],togglePosition:"togglePosition"},outputs:{afterExpand:"afterExpand",afterCollapse:"afterCollapse"},exportAs:["matExpansionPanel"],features:[fe$1([{provide:uv,useValue:void 0},{provide:X0,useExisting:t}]),re$1,ke$1],ngContentSelectors:KP,decls:9,vars:4,consts:[["bodyWrapper",""],["body",""],[1,"mat-expansion-panel-content-wrapper"],["role","region",1,"mat-expansion-panel-content",3,"id"],[1,"mat-expansion-panel-body"],[3,"cdkPortalOutlet"]],template:function(i,r){i&1&&(Pe$1(QP),X$1(0),L(1,"div",2,0)(3,"div",3,1)(5,"div",4),X$1(6,1),dt$1(7,XP,0,0,"ng-template",5),G(),X$1(8,2),G()()),i&2&&(V(),K("inert",r.expanded?null:""),V(2),He("id",r.id),K("aria-labelledby",r._headerId),V(4),He("cdkPortalOutlet",r._portal));},dependencies:[Zn],styles:[`.mat-expansion-panel {
  box-sizing: content-box;
  display: block;
  margin: 0;
  overflow: hidden;
}
.mat-expansion-panel.mat-expansion-panel-animations-enabled {
  transition: margin 225ms cubic-bezier(0.4, 0, 0.2, 1), box-shadow 280ms cubic-bezier(0.4, 0, 0.2, 1);
}
.mat-expansion-panel {
  position: relative;
  background: var(--mat-expansion-container-background-color, var(--mat-sys-surface));
  color: var(--mat-expansion-container-text-color, var(--mat-sys-on-surface));
  border-radius: var(--mat-expansion-container-shape, 12px);
}
.mat-expansion-panel:not([class*=mat-elevation-z]) {
  box-shadow: var(--mat-expansion-container-elevation-shadow, 0px 3px 1px -2px rgba(0, 0, 0, 0.2), 0px 2px 2px 0px rgba(0, 0, 0, 0.14), 0px 1px 5px 0px rgba(0, 0, 0, 0.12));
}
.mat-accordion .mat-expansion-panel:not(.mat-expanded), .mat-accordion .mat-expansion-panel:not(.mat-expansion-panel-spacing) {
  border-radius: 0;
}
.mat-accordion .mat-expansion-panel:first-of-type {
  border-top-right-radius: var(--mat-expansion-container-shape, 12px);
  border-top-left-radius: var(--mat-expansion-container-shape, 12px);
}
.mat-accordion .mat-expansion-panel:last-of-type {
  border-bottom-right-radius: var(--mat-expansion-container-shape, 12px);
  border-bottom-left-radius: var(--mat-expansion-container-shape, 12px);
}
@media (forced-colors: active) {
  .mat-expansion-panel {
    outline: solid 1px;
  }
}

.mat-expansion-panel-content-wrapper {
  display: grid;
  grid-template-rows: 0fr;
  grid-template-columns: 100%;
}
.mat-expansion-panel-animations-enabled .mat-expansion-panel-content-wrapper {
  transition: grid-template-rows 225ms cubic-bezier(0.4, 0, 0.2, 1);
}
.mat-expansion-panel.mat-expanded > .mat-expansion-panel-content-wrapper {
  grid-template-rows: 1fr;
}
@supports not (grid-template-rows: 0fr) {
  .mat-expansion-panel-content-wrapper {
    height: 0;
  }
  .mat-expansion-panel.mat-expanded > .mat-expansion-panel-content-wrapper {
    height: auto;
  }
}
@media print {
  .mat-expansion-panel-content-wrapper {
    height: 0;
  }
  .mat-expansion-panel.mat-expanded > .mat-expansion-panel-content-wrapper {
    height: auto;
  }
}

.mat-expansion-panel-content {
  display: flex;
  flex-direction: column;
  overflow: visible;
  min-height: 0;
  visibility: hidden;
}
.mat-expansion-panel-animations-enabled .mat-expansion-panel-content {
  transition: visibility 190ms linear;
}
.mat-expansion-panel.mat-expanded > .mat-expansion-panel-content-wrapper > .mat-expansion-panel-content {
  visibility: visible;
}
.mat-expansion-panel-content {
  font-family: var(--mat-expansion-container-text-font, var(--mat-sys-body-large-font));
  font-size: var(--mat-expansion-container-text-size, var(--mat-sys-body-large-size));
  font-weight: var(--mat-expansion-container-text-weight, var(--mat-sys-body-large-weight));
  line-height: var(--mat-expansion-container-text-line-height, var(--mat-sys-body-large-line-height));
  letter-spacing: var(--mat-expansion-container-text-tracking, var(--mat-sys-body-large-tracking));
}

.mat-expansion-panel-body {
  padding: 0 24px 16px;
}

.mat-expansion-panel-spacing {
  margin: 16px 0;
}
.mat-accordion > .mat-expansion-panel-spacing:first-child, .mat-accordion > *:first-child:not(.mat-expansion-panel) .mat-expansion-panel-spacing {
  margin-top: 0;
}
.mat-accordion > .mat-expansion-panel-spacing:last-child, .mat-accordion > *:last-child:not(.mat-expansion-panel) .mat-expansion-panel-spacing {
  margin-bottom: 0;
}

.mat-action-row {
  border-top-style: solid;
  border-top-width: 1px;
  display: flex;
  flex-direction: row;
  justify-content: flex-end;
  padding: 16px 8px 16px 24px;
  border-top-color: var(--mat-expansion-actions-divider-color, var(--mat-sys-outline));
}
.mat-action-row .mat-button-base,
.mat-action-row .mat-mdc-button-base {
  margin-left: 8px;
}
[dir=rtl] .mat-action-row .mat-button-base,
[dir=rtl] .mat-action-row .mat-mdc-button-base {
  margin-left: 0;
  margin-right: 8px;
}
`],encapsulation:2})}return t})();var r1=(()=>{class t{panel=d(i1,{host:true});_element=d(T);_focusMonitor=d(En);_changeDetectorRef=d(Ie$1);_parentChangeSubscription=de.EMPTY;constructor(){d(Qe).load(wi$1);let e=this.panel,i=d(J0,{optional:true}),r=d(new zn("tabindex"),{optional:true}),o=e.accordion?e.accordion._stateChanges.pipe(ue(s=>!!(s.hideToggle||s.togglePosition))):Le$1;this.tabIndex=parseInt(r||"")||0,this._parentChangeSubscription=Rn(e.opened,e.closed,o,e._inputChanges.pipe(ue(s=>!!(s.hideToggle||s.disabled||s.togglePosition)))).subscribe(()=>this._changeDetectorRef.markForCheck()),e.closed.pipe(ue(()=>e._containsFocus())).subscribe(()=>this._focusMonitor.focusVia(this._element,"program")),i&&(this.expandedHeight=i.expandedHeight,this.collapsedHeight=i.collapsedHeight);}expandedHeight;collapsedHeight;tabIndex=0;get disabled(){return this.panel.disabled}_toggle(){this.disabled||this.panel.toggle();}_isExpanded(){return this.panel.expanded}_getExpandedState(){return this.panel._getExpandedState()}_getPanelId(){return this.panel.id}_getTogglePosition(){return this.panel.togglePosition}_showToggle(){return !this.panel.hideToggle&&!this.panel.disabled}_getHeaderHeight(){let e=this._isExpanded();return e&&this.expandedHeight?this.expandedHeight:!e&&this.collapsedHeight?this.collapsedHeight:null}_keydown(e){switch(e.keyCode){case 32:case 13:Qn(e)||(e.preventDefault(),this._toggle());break;default:this.panel.accordion&&this.panel.accordion._handleHeaderKeydown(e);return}}focus(e,i){e?this._focusMonitor.focusVia(this._element,e,i):this._element.nativeElement.focus(i);}ngAfterViewInit(){this._focusMonitor.monitor(this._element).subscribe(e=>{e&&this.panel.accordion&&this.panel.accordion._handleHeaderFocus(this);});}ngOnDestroy(){this._parentChangeSubscription.unsubscribe(),this._focusMonitor.stopMonitoring(this._element);}static \u0275fac=function(i){return new(i||t)};static \u0275cmp=Z$1({type:t,selectors:[["mat-expansion-panel-header"]],hostAttrs:["role","button",1,"mat-expansion-panel-header","mat-focus-indicator"],hostVars:13,hostBindings:function(i,r){i&1&&pe$1("click",function(){return r._toggle()})("keydown",function(s){return r._keydown(s)}),i&2&&(K("id",r.panel._headerId)("tabindex",r.disabled?-1:r.tabIndex)("aria-controls",r._getPanelId())("aria-expanded",r._isExpanded())("aria-disabled",r.panel.disabled),vn("height",r._getHeaderHeight()),H("mat-expanded",r._isExpanded())("mat-expansion-toggle-indicator-after",r._getTogglePosition()==="after")("mat-expansion-toggle-indicator-before",r._getTogglePosition()==="before"));},inputs:{expandedHeight:"expandedHeight",collapsedHeight:"collapsedHeight",tabIndex:[2,"tabIndex","tabIndex",e=>e==null?0:Ot(e)]},ngContentSelectors:e1,decls:5,vars:3,consts:[[1,"mat-content"],[1,"mat-expansion-indicator"],["xmlns","http://www.w3.org/2000/svg","viewBox","0 -960 960 960","aria-hidden","true","focusable","false"],["d","M480-345 240-585l56-56 184 184 184-184 56 56-240 240Z"]],template:function(i,r){i&1&&(Pe$1(JP),Ye(0,"span",0),X$1(1),X$1(2,1),X$1(3,2),st$1(),Ce$1(4,t1,3,0,"span",1)),i&2&&(H("mat-content-hide-toggle",!r._showToggle()),V(4),Ee(r._showToggle()?4:-1));},styles:[`.mat-expansion-panel-header {
  display: flex;
  flex-direction: row;
  align-items: center;
  padding: 0 24px;
  border-radius: inherit;
}
.mat-expansion-panel-animations-enabled .mat-expansion-panel-header {
  transition: height 225ms cubic-bezier(0.4, 0, 0.2, 1);
}
.mat-expansion-panel-header::before {
  border-radius: inherit;
}
.mat-expansion-panel-header {
  height: var(--mat-expansion-header-collapsed-state-height, 48px);
  font-family: var(--mat-expansion-header-text-font, var(--mat-sys-title-medium-font));
  font-size: var(--mat-expansion-header-text-size, var(--mat-sys-title-medium-size));
  font-weight: var(--mat-expansion-header-text-weight, var(--mat-sys-title-medium-weight));
  line-height: var(--mat-expansion-header-text-line-height, var(--mat-sys-title-medium-line-height));
  letter-spacing: var(--mat-expansion-header-text-tracking, var(--mat-sys-title-medium-tracking));
}
.mat-expansion-panel-header.mat-expanded {
  height: var(--mat-expansion-header-expanded-state-height, 64px);
}
.mat-expansion-panel-header[aria-disabled=true] {
  color: var(--mat-expansion-header-disabled-state-text-color, color-mix(in srgb, var(--mat-sys-on-surface) 38%, transparent));
}
.mat-expansion-panel-header:not([aria-disabled=true]) {
  cursor: pointer;
}
.mat-expansion-panel:not(.mat-expanded) .mat-expansion-panel-header:not([aria-disabled=true]):hover {
  background: var(--mat-expansion-header-hover-state-layer-color, color-mix(in srgb, var(--mat-sys-on-surface) calc(var(--mat-sys-hover-state-layer-opacity) * 100%), transparent));
}
@media (hover: none) {
  .mat-expansion-panel:not(.mat-expanded) .mat-expansion-panel-header:not([aria-disabled=true]):hover {
    background: var(--mat-expansion-container-background-color, var(--mat-sys-surface));
  }
}
.mat-expansion-panel .mat-expansion-panel-header:not([aria-disabled=true]).cdk-keyboard-focused, .mat-expansion-panel .mat-expansion-panel-header:not([aria-disabled=true]).cdk-program-focused {
  background: var(--mat-expansion-header-focus-state-layer-color, color-mix(in srgb, var(--mat-sys-on-surface) calc(var(--mat-sys-focus-state-layer-opacity) * 100%), transparent));
}
.mat-expansion-panel-header._mat-animation-noopable {
  transition: none;
}
.mat-expansion-panel-header:focus, .mat-expansion-panel-header:hover {
  outline: none;
}
.mat-expansion-panel-header.mat-expanded:focus, .mat-expansion-panel-header.mat-expanded:hover {
  background: inherit;
}
.mat-expansion-panel-header.mat-expansion-toggle-indicator-before {
  flex-direction: row-reverse;
}
.mat-expansion-panel-header.mat-expansion-toggle-indicator-before .mat-expansion-indicator {
  margin: 0 16px 0 0;
}
[dir=rtl] .mat-expansion-panel-header.mat-expansion-toggle-indicator-before .mat-expansion-indicator {
  margin: 0 0 0 16px;
}

.mat-content {
  display: flex;
  flex: 1;
  flex-direction: row;
  overflow: hidden;
}
.mat-content.mat-content-hide-toggle {
  margin-right: 8px;
}
[dir=rtl] .mat-content.mat-content-hide-toggle {
  margin-right: 0;
  margin-left: 8px;
}
.mat-expansion-toggle-indicator-before .mat-content.mat-content-hide-toggle {
  margin-left: 24px;
  margin-right: 0;
}
[dir=rtl] .mat-expansion-toggle-indicator-before .mat-content.mat-content-hide-toggle {
  margin-right: 24px;
  margin-left: 0;
}

.mat-expansion-panel-header-title {
  color: var(--mat-expansion-header-text-color, var(--mat-sys-on-surface));
}

.mat-expansion-panel-header-title,
.mat-expansion-panel-header-description {
  display: flex;
  flex-grow: 1;
  flex-basis: 0;
  margin-right: 16px;
  align-items: center;
}
[dir=rtl] .mat-expansion-panel-header-title,
[dir=rtl] .mat-expansion-panel-header-description {
  margin-right: 0;
  margin-left: 16px;
}
.mat-expansion-panel-header[aria-disabled=true] .mat-expansion-panel-header-title,
.mat-expansion-panel-header[aria-disabled=true] .mat-expansion-panel-header-description {
  color: inherit;
}

.mat-expansion-panel-header-description {
  flex-grow: 2;
  color: var(--mat-expansion-header-description-color, var(--mat-sys-on-surface-variant));
}

.mat-expansion-panel-animations-enabled .mat-expansion-indicator {
  transition: transform 225ms cubic-bezier(0.4, 0, 0.2, 1);
}
.mat-expansion-panel-header.mat-expanded .mat-expansion-indicator {
  transform: rotate(180deg);
}
.mat-expansion-indicator::after {
  border-style: solid;
  border-width: 0 2px 2px 0;
  content: "";
  padding: 3px;
  transform: rotate(45deg);
  vertical-align: middle;
  color: var(--mat-expansion-header-indicator-color, var(--mat-sys-on-surface-variant));
  display: var(--mat-expansion-legacy-header-indicator-display, none);
}
.mat-expansion-indicator svg {
  width: 24px;
  height: 24px;
  margin: 0 -8px;
  vertical-align: middle;
  fill: var(--mat-expansion-header-indicator-color, var(--mat-sys-on-surface-variant));
  display: var(--mat-expansion-header-indicator-display, inline-block);
}

@media (forced-colors: active) {
  .mat-expansion-panel-content {
    border-top: 1px solid;
    border-top-left-radius: 0;
    border-top-right-radius: 0;
  }
}
`],encapsulation:2})}return t})(),ene=(()=>{class t{static \u0275fac=function(i){return new(i||t)};static \u0275dir=C({type:t,selectors:[["mat-panel-description"]],hostAttrs:[1,"mat-expansion-panel-header-description"]})}return t})(),tne=(()=>{class t{static \u0275fac=function(i){return new(i||t)};static \u0275dir=C({type:t,selectors:[["mat-panel-title"]],hostAttrs:[1,"mat-expansion-panel-header-title"]})}return t})(),nne=(()=>{class t extends Z0{_keyManager;_ownHeaders=new pn;_headers;hideToggle=false;displayMode="default";togglePosition="after";ngAfterContentInit(){this._headers.changes.pipe(Xe(this._headers)).subscribe(e=>{this._ownHeaders.reset(e.filter(i=>i.panel.accordion===this)),this._ownHeaders.notifyOnChanges();}),this._keyManager=new qr$1(this._ownHeaders).withWrap().withHomeAndEnd();}_handleHeaderKeydown(e){this._keyManager.onKeydown(e);}_handleHeaderFocus(e){this._keyManager.updateActiveItem(e);}ngOnDestroy(){super.ngOnDestroy(),this._keyManager?.destroy(),this._ownHeaders.destroy();}static \u0275fac=(()=>{let e;return function(r){return (e||(e=Re$1(t)))(r||t)}})();static \u0275dir=C({type:t,selectors:[["mat-accordion"]],contentQueries:function(i,r,o){if(i&1&&Nt(o,r1,5),i&2){let s;W$1(s=q())&&(r._headers=s);}},hostAttrs:[1,"mat-accordion"],hostVars:2,hostBindings:function(i,r){i&2&&H("mat-accordion-multi",r.multi);},inputs:{hideToggle:[2,"hideToggle","hideToggle",z$1],displayMode:"displayMode",togglePosition:"togglePosition"},exportAs:["matAccordion"],features:[fe$1([{provide:uv,useExisting:t}]),re$1]})}return t})(),fv=(()=>{class t{static \u0275fac=function(i){return new(i||t)};static \u0275mod=M({type:t});static \u0275inj=I({imports:[K0,Cn,ye$1]})}return t})();var o1=["input"],s1=["label"],a1=["*"],hv={color:"accent",clickAction:"check-indeterminate",disabledInteractive:false},c1=new m$1("mat-checkbox-default-options",{providedIn:"root",factory:()=>hv}),Dt=(function(t){return t[t.Init=0]="Init",t[t.Checked=1]="Checked",t[t.Unchecked=2]="Unchecked",t[t.Indeterminate=3]="Indeterminate",t})(Dt||{}),pv=class{source;checked},l1=(()=>{class t{_elementRef=d(T);_changeDetectorRef=d(Ie$1);_ngZone=d(w);_animationsDisabled=je();_options=d(c1,{optional:true});focus(){this._inputElement.nativeElement.focus();}_createChangeEvent(e){let i=new pv;return i.source=this,i.checked=e,i}_getAnimationTargetElement(){return this._inputElement?.nativeElement}_animationClasses={uncheckedToChecked:"mdc-checkbox--anim-unchecked-checked",uncheckedToIndeterminate:"mdc-checkbox--anim-unchecked-indeterminate",checkedToUnchecked:"mdc-checkbox--anim-checked-unchecked",checkedToIndeterminate:"mdc-checkbox--anim-checked-indeterminate",indeterminateToChecked:"mdc-checkbox--anim-indeterminate-checked",indeterminateToUnchecked:"mdc-checkbox--anim-indeterminate-unchecked"};ariaLabel="";ariaLabelledby=null;ariaDescribedby;ariaExpanded;ariaControls;ariaOwns;_uniqueId;id;get inputId(){return `${this.id||this._uniqueId}-input`}required=false;labelPosition="after";name=null;change=new U$1;indeterminateChange=new U$1;value;disableRipple=false;_inputElement;_labelElement;tabIndex;color;disabledInteractive;_onTouched=()=>{};_currentAnimationClass="";_currentCheckState=Dt.Init;_controlValueAccessorChangeFn=()=>{};_validatorChangeFn=()=>{};constructor(){d(Qe).load(wi$1);let e=d(new zn("tabindex"),{optional:true});this._options=this._options||hv,this.color=this._options.color||hv.color,this.tabIndex=e==null?0:parseInt(e)||0,this.id=this._uniqueId=d(Ae$1).getId("mat-mdc-checkbox-"),this.disabledInteractive=this._options?.disabledInteractive??false;}ngOnChanges(e){e.required&&this._validatorChangeFn();}ngAfterViewInit(){this._syncIndeterminate(this.indeterminate);}get checked(){return this._checked}set checked(e){e!=this.checked&&(this._checked=e,this._changeDetectorRef.markForCheck());}_checked=false;get disabled(){return this._disabled}set disabled(e){e!==this.disabled&&(this._disabled=e,this._changeDetectorRef.markForCheck());}_disabled=false;get indeterminate(){return this._indeterminate()}set indeterminate(e){let i=e!=this._indeterminate();this._indeterminate.set(e),i&&(e?this._transitionCheckState(Dt.Indeterminate):this._transitionCheckState(this.checked?Dt.Checked:Dt.Unchecked),this.indeterminateChange.emit(e)),this._syncIndeterminate(e);}_indeterminate=ie(false);_isRippleDisabled(){return this.disableRipple||this.disabled}_onLabelTextChange(){this._changeDetectorRef.detectChanges();}writeValue(e){this.checked=!!e;}registerOnChange(e){this._controlValueAccessorChangeFn=e;}registerOnTouched(e){this._onTouched=e;}setDisabledState(e){this.disabled=e;}validate(e){return this.required&&e.value!==true?{required:true}:null}registerOnValidatorChange(e){this._validatorChangeFn=e;}_transitionCheckState(e){let i=this._currentCheckState,r=this._getAnimationTargetElement();if(!(i===e||!r)&&(this._currentAnimationClass&&r.classList.remove(this._currentAnimationClass),this._currentAnimationClass=this._getAnimationClassForCheckStateTransition(i,e),this._currentCheckState=e,this._currentAnimationClass.length>0)){r.classList.add(this._currentAnimationClass);let o=this._currentAnimationClass;this._ngZone.runOutsideAngular(()=>{setTimeout(()=>{r.classList.remove(o);},1e3);});}}_emitChangeEvent(){this._controlValueAccessorChangeFn(this.checked),this.change.emit(this._createChangeEvent(this.checked)),this._inputElement&&(this._inputElement.nativeElement.checked=this.checked);}toggle(){this.checked=!this.checked,this._controlValueAccessorChangeFn(this.checked);}_handleInputClick(){let e=this._options?.clickAction;!this.disabled&&e!=="noop"?(this.indeterminate&&e!=="check"&&Promise.resolve().then(()=>{this._indeterminate.set(false),this.indeterminateChange.emit(false);}),this._checked=!this._checked,this._transitionCheckState(this._checked?Dt.Checked:Dt.Unchecked),this._emitChangeEvent()):(this.disabled&&this.disabledInteractive||!this.disabled&&e==="noop")&&(this._inputElement.nativeElement.checked=this.checked,this._inputElement.nativeElement.indeterminate=this.indeterminate);}_onInteractionEvent(e){e.stopPropagation();}_onBlur(){Promise.resolve().then(()=>{this._onTouched(),this._changeDetectorRef.markForCheck();});}_getAnimationClassForCheckStateTransition(e,i){if(this._animationsDisabled)return "";switch(e){case Dt.Init:if(i===Dt.Checked)return this._animationClasses.uncheckedToChecked;if(i==Dt.Indeterminate)return this._checked?this._animationClasses.checkedToIndeterminate:this._animationClasses.uncheckedToIndeterminate;break;case Dt.Unchecked:return i===Dt.Checked?this._animationClasses.uncheckedToChecked:this._animationClasses.uncheckedToIndeterminate;case Dt.Checked:return i===Dt.Unchecked?this._animationClasses.checkedToUnchecked:this._animationClasses.checkedToIndeterminate;case Dt.Indeterminate:return i===Dt.Checked?this._animationClasses.indeterminateToChecked:this._animationClasses.indeterminateToUnchecked}return ""}_syncIndeterminate(e){let i=this._inputElement;i&&(i.nativeElement.indeterminate=e);}_onInputClick(){this._handleInputClick();}_onTouchTargetClick(){this._handleInputClick(),this.disabled||this._inputElement.nativeElement.focus();}_preventBubblingFromLabel(e){e.target&&this._labelElement.nativeElement.contains(e.target)&&e.stopPropagation();}static \u0275fac=function(i){return new(i||t)};static \u0275cmp=Z$1({type:t,selectors:[["mat-checkbox"]],viewQuery:function(i,r){if(i&1&&Ze(o1,5)(s1,5),i&2){let o;W$1(o=q())&&(r._inputElement=o.first),W$1(o=q())&&(r._labelElement=o.first);}},hostAttrs:[1,"mat-mdc-checkbox"],hostVars:16,hostBindings:function(i,r){i&2&&(yt$1("id",r.id),K("tabindex",null)("aria-label",null)("aria-labelledby",null),Ht$1(r.color?"mat-"+r.color:"mat-accent"),H("_mat-animation-noopable",r._animationsDisabled)("mdc-checkbox--disabled",r.disabled)("mat-mdc-checkbox-disabled",r.disabled)("mat-mdc-checkbox-checked",r.checked)("mat-mdc-checkbox-disabled-interactive",r.disabledInteractive));},inputs:{ariaLabel:[0,"aria-label","ariaLabel"],ariaLabelledby:[0,"aria-labelledby","ariaLabelledby"],ariaDescribedby:[0,"aria-describedby","ariaDescribedby"],ariaExpanded:[2,"aria-expanded","ariaExpanded",z$1],ariaControls:[0,"aria-controls","ariaControls"],ariaOwns:[0,"aria-owns","ariaOwns"],id:"id",required:[2,"required","required",z$1],labelPosition:"labelPosition",name:"name",value:"value",disableRipple:[2,"disableRipple","disableRipple",z$1],tabIndex:[2,"tabIndex","tabIndex",e=>e==null?void 0:Ot(e)],color:"color",disabledInteractive:[2,"disabledInteractive","disabledInteractive",z$1],checked:[2,"checked","checked",z$1],disabled:[2,"disabled","disabled",z$1],indeterminate:[2,"indeterminate","indeterminate",z$1]},outputs:{change:"change",indeterminateChange:"indeterminateChange"},exportAs:["matCheckbox"],features:[fe$1([{provide:qn,useExisting:$e(()=>t),multi:true},{provide:vi$1,useExisting:t,multi:true}]),ke$1],ngContentSelectors:a1,decls:15,vars:23,consts:[["checkbox",""],["input",""],["label",""],["mat-internal-form-field","",3,"click","labelPosition"],[1,"mdc-checkbox"],["aria-hidden","true",1,"mat-mdc-checkbox-touch-target",3,"click"],["type","checkbox",1,"mdc-checkbox__native-control",3,"blur","click","change","checked","indeterminate","disabled","id","required","tabIndex"],["aria-hidden","true",1,"mdc-checkbox__ripple"],["aria-hidden","true",1,"mdc-checkbox__background"],["focusable","false","viewBox","0 0 24 24",1,"mdc-checkbox__checkmark"],["fill","none","d","M1.73,12.91 8.1,19.28 22.79,4.59",1,"mdc-checkbox__checkmark-path"],[1,"mdc-checkbox__mixedmark"],["mat-ripple","","aria-hidden","true",1,"mat-mdc-checkbox-ripple","mat-focus-indicator",3,"matRippleTrigger","matRippleDisabled","matRippleCentered"],[1,"mdc-label",3,"for"]],template:function(i,r){if(i&1&&(Pe$1(),L(0,"div",3),pe$1("click",function(s){return r._preventBubblingFromLabel(s)}),L(1,"div",4,0)(3,"div",5),pe$1("click",function(){return r._onTouchTargetClick()}),G(),L(4,"input",6,1),pe$1("blur",function(){return r._onBlur()})("click",function(){return r._onInputClick()})("change",function(s){return r._onInteractionEvent(s)}),G(),Fe$1(6,"div",7),L(7,"div",8),ln$1(),L(8,"svg",9),Fe$1(9,"path",10),G(),Do(),Fe$1(10,"div",11),G(),Fe$1(11,"div",12),G(),L(12,"label",13,2),X$1(14),G()()),i&2){let o=Ki$1(2);He("labelPosition",r.labelPosition),V(4),H("mdc-checkbox--selected",r.checked),He("checked",r.checked)("indeterminate",r.indeterminate)("disabled",r.disabled&&!r.disabledInteractive)("id",r.inputId)("required",r.required)("tabIndex",r.disabled&&!r.disabledInteractive?-1:r.tabIndex),K("aria-label",r.ariaLabel||null)("aria-labelledby",r.ariaLabelledby)("aria-describedby",r.ariaDescribedby)("aria-checked",r.indeterminate?"mixed":null)("aria-controls",r.ariaControls)("aria-disabled",r.disabled&&r.disabledInteractive?true:null)("aria-expanded",r.ariaExpanded)("aria-owns",r.ariaOwns)("name",r.name)("value",r.value),V(7),He("matRippleTrigger",o)("matRippleDisabled",r.disableRipple||r.disabled)("matRippleCentered",true),V(),He("for",r.inputId);}},dependencies:[h0,E0],styles:[`.mdc-checkbox {
  display: inline-block;
  position: relative;
  flex: 0 0 18px;
  box-sizing: content-box;
  width: 18px;
  height: 18px;
  line-height: 0;
  white-space: nowrap;
  cursor: pointer;
  vertical-align: bottom;
  padding: calc((var(--mat-checkbox-state-layer-size, 40px) - 18px) / 2);
  margin: calc((var(--mat-checkbox-state-layer-size, 40px) - var(--mat-checkbox-state-layer-size, 40px)) / 2);
}
.mdc-checkbox:hover > .mdc-checkbox__ripple {
  opacity: var(--mat-checkbox-unselected-hover-state-layer-opacity, var(--mat-sys-hover-state-layer-opacity));
  background-color: var(--mat-checkbox-unselected-hover-state-layer-color, var(--mat-sys-on-surface));
}
.mdc-checkbox:hover > .mat-mdc-checkbox-ripple > .mat-ripple-element {
  background-color: var(--mat-checkbox-unselected-hover-state-layer-color, var(--mat-sys-on-surface));
}
.mdc-checkbox .mdc-checkbox__native-control:focus + .mdc-checkbox__ripple {
  opacity: var(--mat-checkbox-unselected-focus-state-layer-opacity, var(--mat-sys-focus-state-layer-opacity));
  background-color: var(--mat-checkbox-unselected-focus-state-layer-color, var(--mat-sys-on-surface));
}
.mdc-checkbox .mdc-checkbox__native-control:focus ~ .mat-mdc-checkbox-ripple .mat-ripple-element {
  background-color: var(--mat-checkbox-unselected-focus-state-layer-color, var(--mat-sys-on-surface));
}
.mdc-checkbox:active > .mdc-checkbox__native-control + .mdc-checkbox__ripple {
  opacity: var(--mat-checkbox-unselected-pressed-state-layer-opacity, var(--mat-sys-pressed-state-layer-opacity));
  background-color: var(--mat-checkbox-unselected-pressed-state-layer-color, var(--mat-sys-primary));
}
.mdc-checkbox:active > .mdc-checkbox__native-control ~ .mat-mdc-checkbox-ripple .mat-ripple-element {
  background-color: var(--mat-checkbox-unselected-pressed-state-layer-color, var(--mat-sys-primary));
}
.mdc-checkbox:hover > .mdc-checkbox__native-control:checked + .mdc-checkbox__ripple {
  opacity: var(--mat-checkbox-selected-hover-state-layer-opacity, var(--mat-sys-hover-state-layer-opacity));
  background-color: var(--mat-checkbox-selected-hover-state-layer-color, var(--mat-sys-primary));
}
.mdc-checkbox:hover > .mdc-checkbox__native-control:checked ~ .mat-mdc-checkbox-ripple .mat-ripple-element {
  background-color: var(--mat-checkbox-selected-hover-state-layer-color, var(--mat-sys-primary));
}
.mdc-checkbox .mdc-checkbox__native-control:focus:checked + .mdc-checkbox__ripple {
  opacity: var(--mat-checkbox-selected-focus-state-layer-opacity, var(--mat-sys-focus-state-layer-opacity));
  background-color: var(--mat-checkbox-selected-focus-state-layer-color, var(--mat-sys-primary));
}
.mdc-checkbox .mdc-checkbox__native-control:focus:checked ~ .mat-mdc-checkbox-ripple .mat-ripple-element {
  background-color: var(--mat-checkbox-selected-focus-state-layer-color, var(--mat-sys-primary));
}
.mdc-checkbox:active > .mdc-checkbox__native-control:checked + .mdc-checkbox__ripple {
  opacity: var(--mat-checkbox-selected-pressed-state-layer-opacity, var(--mat-sys-pressed-state-layer-opacity));
  background-color: var(--mat-checkbox-selected-pressed-state-layer-color, var(--mat-sys-on-surface));
}
.mdc-checkbox:active > .mdc-checkbox__native-control:checked ~ .mat-mdc-checkbox-ripple .mat-ripple-element {
  background-color: var(--mat-checkbox-selected-pressed-state-layer-color, var(--mat-sys-on-surface));
}
.mdc-checkbox--disabled.mat-mdc-checkbox-disabled-interactive .mdc-checkbox .mdc-checkbox__native-control ~ .mat-mdc-checkbox-ripple .mat-ripple-element,
.mdc-checkbox--disabled.mat-mdc-checkbox-disabled-interactive .mdc-checkbox .mdc-checkbox__native-control + .mdc-checkbox__ripple {
  background-color: var(--mat-checkbox-unselected-hover-state-layer-color, var(--mat-sys-on-surface));
}
.mdc-checkbox .mdc-checkbox__native-control {
  position: absolute;
  margin: 0;
  padding: 0;
  opacity: 0;
  cursor: inherit;
  z-index: 1;
  width: var(--mat-checkbox-state-layer-size, 40px);
  height: var(--mat-checkbox-state-layer-size, 40px);
  top: calc((var(--mat-checkbox-state-layer-size, 40px) - var(--mat-checkbox-state-layer-size, 40px)) / 2);
  right: calc((var(--mat-checkbox-state-layer-size, 40px) - var(--mat-checkbox-state-layer-size, 40px)) / 2);
  left: calc((var(--mat-checkbox-state-layer-size, 40px) - var(--mat-checkbox-state-layer-size, 40px)) / 2);
}

.mdc-checkbox--disabled {
  cursor: default;
  pointer-events: none;
}

.mdc-checkbox__background {
  display: inline-flex;
  position: absolute;
  align-items: center;
  justify-content: center;
  box-sizing: border-box;
  width: 18px;
  height: 18px;
  border: 2px solid currentColor;
  border-radius: 2px;
  background-color: transparent;
  pointer-events: none;
  will-change: background-color, border-color;
  transition: background-color 90ms cubic-bezier(0.4, 0, 0.6, 1), border-color 90ms cubic-bezier(0.4, 0, 0.6, 1);
  -webkit-print-color-adjust: exact;
  color-adjust: exact;
  border-color: var(--mat-checkbox-unselected-icon-color, var(--mat-sys-on-surface-variant));
  top: calc((var(--mat-checkbox-state-layer-size, 40px) - 18px) / 2);
  left: calc((var(--mat-checkbox-state-layer-size, 40px) - 18px) / 2);
}

.mdc-checkbox__native-control:enabled:checked ~ .mdc-checkbox__background,
.mdc-checkbox__native-control:enabled:indeterminate ~ .mdc-checkbox__background {
  border-color: var(--mat-checkbox-selected-icon-color, var(--mat-sys-primary));
  background-color: var(--mat-checkbox-selected-icon-color, var(--mat-sys-primary));
}

.mdc-checkbox--disabled .mdc-checkbox__background {
  border-color: var(--mat-checkbox-disabled-unselected-icon-color, color-mix(in srgb, var(--mat-sys-on-surface) 38%, transparent));
}
@media (forced-colors: active) {
  .mdc-checkbox--disabled .mdc-checkbox__background {
    border-color: GrayText;
  }
}

.mdc-checkbox__native-control:disabled:checked ~ .mdc-checkbox__background,
.mdc-checkbox__native-control:disabled:indeterminate ~ .mdc-checkbox__background {
  background-color: var(--mat-checkbox-disabled-selected-icon-color, color-mix(in srgb, var(--mat-sys-on-surface) 38%, transparent));
  border-color: transparent;
}
@media (forced-colors: active) {
  .mdc-checkbox__native-control:disabled:checked ~ .mdc-checkbox__background,
  .mdc-checkbox__native-control:disabled:indeterminate ~ .mdc-checkbox__background {
    border-color: GrayText;
  }
}

.mdc-checkbox:hover > .mdc-checkbox__native-control:not(:checked) ~ .mdc-checkbox__background,
.mdc-checkbox:hover > .mdc-checkbox__native-control:not(:indeterminate) ~ .mdc-checkbox__background {
  border-color: var(--mat-checkbox-unselected-hover-icon-color, var(--mat-sys-on-surface));
  background-color: transparent;
}

.mdc-checkbox:hover > .mdc-checkbox__native-control:checked ~ .mdc-checkbox__background,
.mdc-checkbox:hover > .mdc-checkbox__native-control:indeterminate ~ .mdc-checkbox__background {
  border-color: var(--mat-checkbox-selected-hover-icon-color, var(--mat-sys-primary));
  background-color: var(--mat-checkbox-selected-hover-icon-color, var(--mat-sys-primary));
}

.mdc-checkbox__native-control:focus:focus:not(:checked) ~ .mdc-checkbox__background,
.mdc-checkbox__native-control:focus:focus:not(:indeterminate) ~ .mdc-checkbox__background {
  border-color: var(--mat-checkbox-unselected-focus-icon-color, var(--mat-sys-on-surface));
}

.mdc-checkbox__native-control:focus:focus:checked ~ .mdc-checkbox__background,
.mdc-checkbox__native-control:focus:focus:indeterminate ~ .mdc-checkbox__background {
  border-color: var(--mat-checkbox-selected-focus-icon-color, var(--mat-sys-primary));
  background-color: var(--mat-checkbox-selected-focus-icon-color, var(--mat-sys-primary));
}

.mdc-checkbox--disabled.mat-mdc-checkbox-disabled-interactive .mdc-checkbox:hover > .mdc-checkbox__native-control ~ .mdc-checkbox__background,
.mdc-checkbox--disabled.mat-mdc-checkbox-disabled-interactive .mdc-checkbox .mdc-checkbox__native-control:focus ~ .mdc-checkbox__background,
.mdc-checkbox--disabled.mat-mdc-checkbox-disabled-interactive .mdc-checkbox__background {
  border-color: var(--mat-checkbox-disabled-unselected-icon-color, color-mix(in srgb, var(--mat-sys-on-surface) 38%, transparent));
}
@media (forced-colors: active) {
  .mdc-checkbox--disabled.mat-mdc-checkbox-disabled-interactive .mdc-checkbox:hover > .mdc-checkbox__native-control ~ .mdc-checkbox__background,
  .mdc-checkbox--disabled.mat-mdc-checkbox-disabled-interactive .mdc-checkbox .mdc-checkbox__native-control:focus ~ .mdc-checkbox__background,
  .mdc-checkbox--disabled.mat-mdc-checkbox-disabled-interactive .mdc-checkbox__background {
    border-color: GrayText;
  }
}
.mdc-checkbox--disabled.mat-mdc-checkbox-disabled-interactive .mdc-checkbox__native-control:checked ~ .mdc-checkbox__background,
.mdc-checkbox--disabled.mat-mdc-checkbox-disabled-interactive .mdc-checkbox__native-control:indeterminate ~ .mdc-checkbox__background {
  background-color: var(--mat-checkbox-disabled-selected-icon-color, color-mix(in srgb, var(--mat-sys-on-surface) 38%, transparent));
  border-color: transparent;
}

.mdc-checkbox__checkmark {
  position: absolute;
  top: 0;
  right: 0;
  bottom: 0;
  left: 0;
  width: 100%;
  opacity: 0;
  transition: opacity 180ms cubic-bezier(0.4, 0, 0.6, 1);
  color: var(--mat-checkbox-selected-checkmark-color, var(--mat-sys-on-primary));
}
@media (forced-colors: active) {
  .mdc-checkbox__checkmark {
    color: CanvasText;
  }
}

.mdc-checkbox--disabled .mdc-checkbox__checkmark, .mdc-checkbox--disabled.mat-mdc-checkbox-disabled-interactive .mdc-checkbox__checkmark {
  color: var(--mat-checkbox-disabled-selected-checkmark-color, var(--mat-sys-surface));
}
@media (forced-colors: active) {
  .mdc-checkbox--disabled .mdc-checkbox__checkmark, .mdc-checkbox--disabled.mat-mdc-checkbox-disabled-interactive .mdc-checkbox__checkmark {
    color: GrayText;
  }
}

.mdc-checkbox__checkmark-path {
  transition: stroke-dashoffset 180ms cubic-bezier(0.4, 0, 0.6, 1);
  stroke: currentColor;
  stroke-width: 3.12px;
  stroke-dashoffset: 29.7833385;
  stroke-dasharray: 29.7833385;
}

.mdc-checkbox__mixedmark {
  width: 100%;
  height: 0;
  transform: scaleX(0) rotate(0deg);
  border-width: 1px;
  border-style: solid;
  opacity: 0;
  transition: opacity 90ms cubic-bezier(0.4, 0, 0.6, 1), transform 90ms cubic-bezier(0.4, 0, 0.6, 1);
  border-color: var(--mat-checkbox-selected-checkmark-color, var(--mat-sys-on-primary));
}
@media (forced-colors: active) {
  .mdc-checkbox__mixedmark {
    margin: 0 1px;
  }
}

.mdc-checkbox--disabled .mdc-checkbox__mixedmark, .mdc-checkbox--disabled.mat-mdc-checkbox-disabled-interactive .mdc-checkbox__mixedmark {
  border-color: var(--mat-checkbox-disabled-selected-checkmark-color, var(--mat-sys-surface));
}
@media (forced-colors: active) {
  .mdc-checkbox--disabled .mdc-checkbox__mixedmark, .mdc-checkbox--disabled.mat-mdc-checkbox-disabled-interactive .mdc-checkbox__mixedmark {
    border-color: GrayText;
  }
}

.mdc-checkbox--anim-unchecked-checked .mdc-checkbox__background,
.mdc-checkbox--anim-unchecked-indeterminate .mdc-checkbox__background,
.mdc-checkbox--anim-checked-unchecked .mdc-checkbox__background,
.mdc-checkbox--anim-indeterminate-unchecked .mdc-checkbox__background {
  animation-duration: 180ms;
  animation-timing-function: linear;
}

.mdc-checkbox--anim-unchecked-checked .mdc-checkbox__checkmark-path {
  animation: mdc-checkbox-unchecked-checked-checkmark-path 180ms linear;
  transition: none;
}

.mdc-checkbox--anim-unchecked-indeterminate .mdc-checkbox__mixedmark {
  animation: mdc-checkbox-unchecked-indeterminate-mixedmark 90ms linear;
  transition: none;
}

.mdc-checkbox--anim-checked-unchecked .mdc-checkbox__checkmark-path {
  animation: mdc-checkbox-checked-unchecked-checkmark-path 90ms linear;
  transition: none;
}

.mdc-checkbox--anim-checked-indeterminate .mdc-checkbox__checkmark {
  animation: mdc-checkbox-checked-indeterminate-checkmark 90ms linear;
  transition: none;
}
.mdc-checkbox--anim-checked-indeterminate .mdc-checkbox__mixedmark {
  animation: mdc-checkbox-checked-indeterminate-mixedmark 90ms linear;
  transition: none;
}

.mdc-checkbox--anim-indeterminate-checked .mdc-checkbox__checkmark {
  animation: mdc-checkbox-indeterminate-checked-checkmark 500ms linear;
  transition: none;
}
.mdc-checkbox--anim-indeterminate-checked .mdc-checkbox__mixedmark {
  animation: mdc-checkbox-indeterminate-checked-mixedmark 500ms linear;
  transition: none;
}

.mdc-checkbox--anim-indeterminate-unchecked .mdc-checkbox__mixedmark {
  animation: mdc-checkbox-indeterminate-unchecked-mixedmark 300ms linear;
  transition: none;
}

.mdc-checkbox__native-control:checked ~ .mdc-checkbox__background,
.mdc-checkbox__native-control:indeterminate ~ .mdc-checkbox__background {
  transition: border-color 90ms cubic-bezier(0, 0, 0.2, 1), background-color 90ms cubic-bezier(0, 0, 0.2, 1);
}
.mdc-checkbox__native-control:checked ~ .mdc-checkbox__background > .mdc-checkbox__checkmark > .mdc-checkbox__checkmark-path,
.mdc-checkbox__native-control:indeterminate ~ .mdc-checkbox__background > .mdc-checkbox__checkmark > .mdc-checkbox__checkmark-path {
  stroke-dashoffset: 0;
}

.mdc-checkbox__native-control:checked ~ .mdc-checkbox__background > .mdc-checkbox__checkmark {
  transition: opacity 180ms cubic-bezier(0, 0, 0.2, 1), transform 180ms cubic-bezier(0, 0, 0.2, 1);
  opacity: 1;
}
.mdc-checkbox__native-control:checked ~ .mdc-checkbox__background > .mdc-checkbox__mixedmark {
  transform: scaleX(1) rotate(-45deg);
}

.mdc-checkbox__native-control:indeterminate ~ .mdc-checkbox__background > .mdc-checkbox__checkmark {
  transform: rotate(45deg);
  opacity: 0;
  transition: opacity 90ms cubic-bezier(0.4, 0, 0.6, 1), transform 90ms cubic-bezier(0.4, 0, 0.6, 1);
}
.mdc-checkbox__native-control:indeterminate ~ .mdc-checkbox__background > .mdc-checkbox__mixedmark {
  transform: scaleX(1) rotate(0deg);
  opacity: 1;
}

@keyframes mdc-checkbox-unchecked-checked-checkmark-path {
  0%, 50% {
    stroke-dashoffset: 29.7833385;
  }
  50% {
    animation-timing-function: cubic-bezier(0, 0, 0.2, 1);
  }
  100% {
    stroke-dashoffset: 0;
  }
}
@keyframes mdc-checkbox-unchecked-indeterminate-mixedmark {
  0%, 68.2% {
    transform: scaleX(0);
  }
  68.2% {
    animation-timing-function: cubic-bezier(0, 0, 0, 1);
  }
  100% {
    transform: scaleX(1);
  }
}
@keyframes mdc-checkbox-checked-unchecked-checkmark-path {
  from {
    animation-timing-function: cubic-bezier(0.4, 0, 1, 1);
    opacity: 1;
    stroke-dashoffset: 0;
  }
  to {
    opacity: 0;
    stroke-dashoffset: -29.7833385;
  }
}
@keyframes mdc-checkbox-checked-indeterminate-checkmark {
  from {
    animation-timing-function: cubic-bezier(0, 0, 0.2, 1);
    transform: rotate(0deg);
    opacity: 1;
  }
  to {
    transform: rotate(45deg);
    opacity: 0;
  }
}
@keyframes mdc-checkbox-indeterminate-checked-checkmark {
  from {
    animation-timing-function: cubic-bezier(0.14, 0, 0, 1);
    transform: rotate(45deg);
    opacity: 0;
  }
  to {
    transform: rotate(360deg);
    opacity: 1;
  }
}
@keyframes mdc-checkbox-checked-indeterminate-mixedmark {
  from {
    animation-timing-function: cubic-bezier(0, 0, 0.2, 1);
    transform: rotate(-45deg);
    opacity: 0;
  }
  to {
    transform: rotate(0deg);
    opacity: 1;
  }
}
@keyframes mdc-checkbox-indeterminate-checked-mixedmark {
  from {
    animation-timing-function: cubic-bezier(0.14, 0, 0, 1);
    transform: rotate(0deg);
    opacity: 1;
  }
  to {
    transform: rotate(315deg);
    opacity: 0;
  }
}
@keyframes mdc-checkbox-indeterminate-unchecked-mixedmark {
  0% {
    animation-timing-function: linear;
    transform: scaleX(1);
    opacity: 1;
  }
  32.8%, 100% {
    transform: scaleX(0);
    opacity: 0;
  }
}
.mat-mdc-checkbox {
  display: inline-block;
  position: relative;
  -webkit-tap-highlight-color: transparent;
}
.mat-mdc-checkbox._mat-animation-noopable > .mat-internal-form-field > .mdc-checkbox > .mat-mdc-checkbox-touch-target,
.mat-mdc-checkbox._mat-animation-noopable > .mat-internal-form-field > .mdc-checkbox > .mdc-checkbox__native-control,
.mat-mdc-checkbox._mat-animation-noopable > .mat-internal-form-field > .mdc-checkbox > .mdc-checkbox__ripple,
.mat-mdc-checkbox._mat-animation-noopable > .mat-internal-form-field > .mdc-checkbox > .mat-mdc-checkbox-ripple::before,
.mat-mdc-checkbox._mat-animation-noopable > .mat-internal-form-field > .mdc-checkbox > .mdc-checkbox__background,
.mat-mdc-checkbox._mat-animation-noopable > .mat-internal-form-field > .mdc-checkbox > .mdc-checkbox__background > .mdc-checkbox__checkmark,
.mat-mdc-checkbox._mat-animation-noopable > .mat-internal-form-field > .mdc-checkbox > .mdc-checkbox__background > .mdc-checkbox__checkmark > .mdc-checkbox__checkmark-path,
.mat-mdc-checkbox._mat-animation-noopable > .mat-internal-form-field > .mdc-checkbox > .mdc-checkbox__background > .mdc-checkbox__mixedmark {
  transition: none !important;
  animation: none !important;
}
.mat-mdc-checkbox label {
  cursor: pointer;
}
.mat-mdc-checkbox .mat-internal-form-field {
  color: var(--mat-checkbox-label-text-color, var(--mat-sys-on-surface));
  font-family: var(--mat-checkbox-label-text-font, var(--mat-sys-body-medium-font));
  line-height: var(--mat-checkbox-label-text-line-height, var(--mat-sys-body-medium-line-height));
  font-size: var(--mat-checkbox-label-text-size, var(--mat-sys-body-medium-size));
  letter-spacing: var(--mat-checkbox-label-text-tracking, var(--mat-sys-body-medium-tracking));
  font-weight: var(--mat-checkbox-label-text-weight, var(--mat-sys-body-medium-weight));
}
.mat-mdc-checkbox.mat-mdc-checkbox-disabled.mat-mdc-checkbox-disabled-interactive {
  pointer-events: auto;
}
.mat-mdc-checkbox.mat-mdc-checkbox-disabled.mat-mdc-checkbox-disabled-interactive input {
  cursor: default;
}
.mat-mdc-checkbox.mat-mdc-checkbox-disabled label {
  cursor: default;
  color: var(--mat-checkbox-disabled-label-color, color-mix(in srgb, var(--mat-sys-on-surface) 38%, transparent));
}
@media (forced-colors: active) {
  .mat-mdc-checkbox.mat-mdc-checkbox-disabled label {
    color: GrayText;
  }
}
.mat-mdc-checkbox label:empty {
  display: none;
}
.mat-mdc-checkbox .mdc-checkbox__ripple {
  opacity: 0;
}

.mat-mdc-checkbox .mat-mdc-checkbox-ripple,
.mdc-checkbox__ripple {
  top: 0;
  left: 0;
  right: 0;
  bottom: 0;
  position: absolute;
  border-radius: 50%;
  pointer-events: none;
}
.mat-mdc-checkbox .mat-mdc-checkbox-ripple:not(:empty),
.mdc-checkbox__ripple:not(:empty) {
  transform: translateZ(0);
}

.mat-mdc-checkbox-ripple .mat-ripple-element {
  opacity: 0.1;
}

.mat-mdc-checkbox-touch-target {
  position: absolute;
  top: 50%;
  left: 50%;
  height: var(--mat-checkbox-touch-target-size, 48px);
  width: var(--mat-checkbox-touch-target-size, 48px);
  transform: translate(-50%, -50%);
  display: var(--mat-checkbox-touch-target-display, block);
}

.mat-mdc-checkbox .mat-mdc-checkbox-ripple::before {
  border-radius: 50%;
}

.mdc-checkbox__native-control:focus-visible ~ .mat-focus-indicator::before {
  content: "";
}
`],encapsulation:2})}return t})(),ex=(()=>{class t{static \u0275fac=function(i){return new(i||t)};static \u0275mod=M({type:t});static \u0275inj=I({imports:[l1,ye$1]})}return t})();var Xa=(()=>{class t{static \u0275fac=function(i){return new(i||t)};static \u0275mod=M({type:t});static \u0275inj=I({imports:[xu,nv,ye$1]})}return t})();var f1=(()=>{class t{static \u0275fac=function(i){return new(i||t)};static \u0275cmp=Z$1({type:t,selectors:[["ng-component"]],hostAttrs:["cdk-text-field-style-loader",""],decls:0,vars:0,template:function(i,r){},styles:[`textarea.cdk-textarea-autosize {
  resize: none;
}

textarea.cdk-textarea-autosize-measuring {
  padding: 2px 0 !important;
  box-sizing: content-box !important;
  height: auto !important;
  overflow: hidden !important;
}

textarea.cdk-textarea-autosize-measuring-firefox {
  padding: 2px 0 !important;
  box-sizing: content-box !important;
  height: 0 !important;
}

@keyframes cdk-text-field-autofill-start { /*!*/ }
@keyframes cdk-text-field-autofill-end { /*!*/ }
.cdk-text-field-autofill-monitored:-webkit-autofill {
  animation: cdk-text-field-autofill-start 0s 1ms;
}

.cdk-text-field-autofill-monitored:not(:-webkit-autofill) {
  animation: cdk-text-field-autofill-end 0s 1ms;
}
`],encapsulation:2})}return t})(),h1={passive:true},tx=(()=>{class t{_platform=d(he);_ngZone=d(w);_renderer=d(Je$1).createRenderer(null,null);_styleLoader=d(Qe);_monitoredElements=new Map;monitor(e){if(!this._platform.isBrowser)return Le$1;this._styleLoader.load(f1);let i=zt$1(e),r=this._monitoredElements.get(i);if(r)return r.subject;let o=new b,s="cdk-text-field-autofilled",a=l=>{l.animationName==="cdk-text-field-autofill-start"&&!i.classList.contains(s)?(i.classList.add(s),this._ngZone.run(()=>o.next({target:l.target,isAutofilled:true}))):l.animationName==="cdk-text-field-autofill-end"&&i.classList.contains(s)&&(i.classList.remove(s),this._ngZone.run(()=>o.next({target:l.target,isAutofilled:false})));},c=this._ngZone.runOutsideAngular(()=>(i.classList.add("cdk-text-field-autofill-monitored"),this._renderer.listen(i,"animationstart",a,h1)));return this._monitoredElements.set(i,{subject:o,unlisten:c}),o}stopMonitoring(e){let i=zt$1(e),r=this._monitoredElements.get(i);r&&(r.unlisten(),r.subject.complete(),i.classList.remove("cdk-text-field-autofill-monitored"),i.classList.remove("cdk-text-field-autofilled"),this._monitoredElements.delete(i));}ngOnDestroy(){this._monitoredElements.forEach((e,i)=>this.stopMonitoring(i));}static \u0275fac=function(i){return new(i||t)};static \u0275prov=D({token:t,factory:t.\u0275fac})}return t})();var nx=(()=>{class t{static \u0275fac=function(i){return new(i||t)};static \u0275mod=M({type:t});static \u0275inj=I({})}return t})();var ix=new m$1("MAT_INPUT_VALUE_ACCESSOR");var p1=["button","checkbox","file","hidden","image","radio","range","reset","submit"],m1=new m$1("MAT_INPUT_CONFIG"),tie=(()=>{class t{_elementRef=d(T);_platform=d(he);ngControl=d(bn,{optional:true,self:true});_autofillMonitor=d(tx);_ngZone=d(w);_formField=d(tv,{optional:true});_renderer=d(_e);_uid=d(Ae$1).getId("mat-input-");_previousNativeValue;_inputValueAccessor;_signalBasedValueAccessor;_previousPlaceholder=null;_errorStateTracker;_config=d(m1,{optional:true});_cleanupIosKeyup;_cleanupWebkitWheel;_isServer=false;_isNativeSelect=false;_isTextarea=false;_isInFormField=false;focused=false;stateChanges=new b;controlType="mat-input";autofilled=false;get disabled(){return this._disabled}set disabled(e){this._disabled=bi$1(e),this.focused&&(this.focused=false,this.stateChanges.next());}_disabled=false;get id(){return this._id}set id(e){this._id=e||this._uid;}_id;placeholder;name;get required(){return this._required??this.ngControl?.control?.hasValidator(Uo.required)??false}set required(e){this._required=bi$1(e);}_required;get type(){return this._type}set type(e){this._type=e||"text",this._validateType(),!this._isTextarea&&Gg().has(this._type)&&(this._elementRef.nativeElement.type=this._type);}_type="text";get errorStateMatcher(){return this._errorStateTracker.matcher}set errorStateMatcher(e){this._errorStateTracker.matcher=e;}userAriaDescribedBy;get value(){return this._signalBasedValueAccessor?this._signalBasedValueAccessor.value():this._inputValueAccessor.value}set value(e){e!==this.value&&(this._signalBasedValueAccessor?this._signalBasedValueAccessor.value.set(e):this._inputValueAccessor.value=e,this.stateChanges.next());}get readonly(){return this._readonly}set readonly(e){this._readonly=bi$1(e);}_readonly=false;disabledInteractive;get errorState(){return this._errorStateTracker.errorState}set errorState(e){this._errorStateTracker.errorState=e;}_neverEmptyInputTypes=["date","datetime","datetime-local","month","time","week"].filter(e=>Gg().has(e));constructor(){let e=d(cu,{optional:true}),i=d(lu,{optional:true}),r=d(Vu),o=d(ix,{optional:true,self:true}),s=this._elementRef.nativeElement,a=s.nodeName.toLowerCase();o?Ln(o.value)?this._signalBasedValueAccessor=o:this._inputValueAccessor=o:this._inputValueAccessor=s,this._previousNativeValue=this.value,this.id=this.id,this._platform.IOS&&this._ngZone.runOutsideAngular(()=>{this._cleanupIosKeyup=this._renderer.listen(s,"keyup",this._iOSKeyupListener);}),this._errorStateTracker=new ju(r,this.ngControl,i,e,this.stateChanges),this._isServer=!this._platform.isBrowser,this._isNativeSelect=a==="select",this._isTextarea=a==="textarea",this._isInFormField=!!this._formField,this.disabledInteractive=this._config?.disabledInteractive||false,this._isNativeSelect&&(this.controlType=s.multiple?"mat-native-select-multiple":"mat-native-select"),this._signalBasedValueAccessor&&un$1(()=>{this._signalBasedValueAccessor.value(),this.stateChanges.next();});}ngAfterViewInit(){this._platform.isBrowser&&this._autofillMonitor.monitor(this._elementRef.nativeElement).subscribe(e=>{this.autofilled=e.isAutofilled,this.stateChanges.next();});}ngOnChanges(){this.stateChanges.next();}ngOnDestroy(){this.stateChanges.complete(),this._platform.isBrowser&&this._autofillMonitor.stopMonitoring(this._elementRef.nativeElement),this._cleanupIosKeyup?.(),this._cleanupWebkitWheel?.();}ngDoCheck(){this.ngControl&&(this.updateErrorState(),this.ngControl.disabled!==null&&this.ngControl.disabled!==this.disabled&&(this.disabled=this.ngControl.disabled,this.stateChanges.next())),this._dirtyCheckNativeValue(),this._dirtyCheckPlaceholder();}focus(e){this._elementRef.nativeElement.focus(e);}updateErrorState(){this._errorStateTracker.updateErrorState();}_focusChanged(e){if(e!==this.focused){if(!this._isNativeSelect&&e&&this.disabled&&this.disabledInteractive){let i=this._elementRef.nativeElement;i.type==="number"?(i.type="text",i.setSelectionRange(0,0),i.type="number"):i.setSelectionRange(0,0);}this.focused=e,this.stateChanges.next();}}_onInput(){}_dirtyCheckNativeValue(){let e=this._elementRef.nativeElement.value;this._previousNativeValue!==e&&(this._previousNativeValue=e,this.stateChanges.next());}_dirtyCheckPlaceholder(){let e=this._getPlaceholder();if(e!==this._previousPlaceholder){let i=this._elementRef.nativeElement;this._previousPlaceholder=e,e?i.setAttribute("placeholder",e):i.removeAttribute("placeholder");}}_getPlaceholder(){return this.placeholder||null}_validateType(){p1.indexOf(this._type)>-1;}_isNeverEmpty(){return this._neverEmptyInputTypes.indexOf(this._type)>-1}_isBadInput(){let e=this._elementRef.nativeElement.validity;return e&&e.badInput}get empty(){return !this._isNeverEmpty()&&!this._elementRef.nativeElement.value&&!this._isBadInput()&&!this.autofilled}get shouldLabelFloat(){if(this._isNativeSelect){let e=this._elementRef.nativeElement,i=e.options[0];return this.focused||e.multiple||!this.empty||!!(e.selectedIndex>-1&&i&&i.label)}else return this.focused&&!this.disabled||!this.empty}get describedByIds(){return this._elementRef.nativeElement.getAttribute("aria-describedby")?.split(" ")||[]}setDescribedByIds(e){let i=this._elementRef.nativeElement;e.length?i.setAttribute("aria-describedby",e.join(" ")):i.removeAttribute("aria-describedby");}onContainerClick(){this.focused||this.focus();}_isInlineSelect(){let e=this._elementRef.nativeElement;return this._isNativeSelect&&(e.multiple||e.size>1)}_iOSKeyupListener=e=>{let i=e.target;!i.value&&i.selectionStart===0&&i.selectionEnd===0&&(i.setSelectionRange(1,1),i.setSelectionRange(0,0));};_getReadonlyAttribute(){return this._isNativeSelect?null:this.readonly||this.disabled&&this.disabledInteractive?"true":null}static \u0275fac=function(i){return new(i||t)};static \u0275dir=C({type:t,selectors:[["input","matInput",""],["textarea","matInput",""],["select","matNativeControl",""],["input","matNativeControl",""],["textarea","matNativeControl",""]],hostAttrs:[1,"mat-mdc-input-element"],hostVars:21,hostBindings:function(i,r){i&1&&pe$1("focus",function(){return r._focusChanged(true)})("blur",function(){return r._focusChanged(false)})("input",function(){return r._onInput()}),i&2&&(yt$1("id",r.id)("disabled",r.disabled&&!r.disabledInteractive)("required",r.required),K("name",r.name||null)("readonly",r._getReadonlyAttribute())("aria-disabled",r.disabled&&r.disabledInteractive?"true":null)("aria-invalid",r.empty&&r.required?null:r.errorState)("aria-required",r.required)("id",r.id),H("mat-input-server",r._isServer)("mat-mdc-form-field-textarea-control",r._isInFormField&&r._isTextarea)("mat-mdc-form-field-input-control",r._isInFormField)("mat-mdc-input-disabled-interactive",r.disabledInteractive)("mdc-text-field__input",r._isInFormField)("mat-mdc-native-select-inline",r._isInlineSelect()));},inputs:{disabled:"disabled",id:"id",placeholder:"placeholder",name:"name",required:"required",type:"type",errorStateMatcher:"errorStateMatcher",userAriaDescribedBy:[0,"aria-describedby","userAriaDescribedBy"],value:"value",readonly:"readonly",disabledInteractive:[2,"disabledInteractive","disabledInteractive",z$1]},exportAs:["matInput"],features:[fe$1([{provide:ev,useExisting:t}]),ke$1]})}return t})(),rx=(()=>{class t{static \u0275fac=function(i){return new(i||t)};static \u0275mod=M({type:t});static \u0275inj=I({imports:[Xa,Xa,nx,ye$1]})}return t})();var vie=(()=>{class t{static{this.\u0275fac=function(i){return new(i||t)};}static{this.\u0275mod=M({type:t});}static{this.\u0275inj=I({imports:[fv,Y0,fv,ex,W0,XE,o0,rx,Lu,a0,Yr$1,b0,C0,Xa]});}}return t})();var ee="primary",uc=Symbol("RouteTitle"),yv=class{params;constructor(n){this.params=n||{};}has(n){return Object.prototype.hasOwnProperty.call(this.params,n)}get(n){if(this.has(n)){let e=this.params[n];return Array.isArray(e)?e[0]:e}return null}getAll(n){if(this.has(n)){let e=this.params[n];return Array.isArray(e)?e:[e]}return []}get keys(){return Object.keys(this.params)}};function Qr$1(t){return new yv(t)}function mv(t,n,e){for(let i=0;i<t.length;i++){let r=t[i],o=n[i];if(r[0]===":")e[r.substring(1)]=o;else if(r!==o.path)return  false}return  true}function ux(t,n,e){let i=e.path.split("/"),r=i.indexOf("**");if(r===-1){if(i.length>t.length||e.pathMatch==="full"&&(n.hasChildren()||i.length<t.length))return null;let c={},l=t.slice(0,i.length);return mv(i,l,c)?{consumed:l,posParams:c}:null}if(r!==i.lastIndexOf("**"))return null;let o=i.slice(0,r),s=i.slice(r+1);if(o.length+s.length>t.length||e.pathMatch==="full"&&n.hasChildren()&&e.path!=="**")return null;let a={};return !mv(o,t.slice(0,o.length),a)||!mv(s,t.slice(t.length-s.length),a)?null:{consumed:t,posParams:a}}function Yu(t){return new Promise((n,e)=>{t.pipe(ii$1()).subscribe({next:i=>n(i),error:i=>e(i)});})}function g1(t,n){if(t.length!==n.length)return  false;for(let e=0;e<t.length;++e)if(!Kn(t[e],n[e]))return  false;return  true}function Kn(t,n){let e=t?bv(t):void 0,i=n?bv(n):void 0;if(!e||!i||e.length!=i.length)return  false;let r;for(let o=0;o<e.length;o++)if(r=e[o],!fx(t[r],n[r]))return  false;return  true}function bv(t){return [...Object.keys(t),...Object.getOwnPropertySymbols(t)]}function fx(t,n){if(Array.isArray(t)&&Array.isArray(n)){if(t.length!==n.length)return  false;let e=[...t].sort(),i=[...n].sort();return e.every((r,o)=>i[o]===r)}else return t===n}function v1(t){return t.length>0?t[t.length-1]:null}function Xr$1(t){return ws(t)?t:fi$1(t)?Se(Promise.resolve(t)):k(t)}function hx(t){return ws(t)?Yu(t):Promise.resolve(t)}var _1={exact:mx,subset:gx},px={exact:y1,subset:b1,ignored:()=>true},Ov={paths:"exact",fragment:"ignored",matrixParams:"ignored",queryParams:"exact"},ic={paths:"subset",fragment:"ignored",matrixParams:"ignored",queryParams:"subset"};function Fv(t,n,e){let i=t instanceof Mt?t:n.parseUrl(t);return bt(()=>Dv(n.lastSuccessfulNavigation()?.finalUrl??new Mt,i,g(g({},ic),e)))}function Dv(t,n,e){return _1[e.paths](t.root,n.root,e.matrixParams)&&px[e.queryParams](t.queryParams,n.queryParams)&&!(e.fragment==="exact"&&t.fragment!==n.fragment)}function y1(t,n){return Kn(t,n)}function mx(t,n,e){if(!Zr$1(t.segments,n.segments)||!Gu(t.segments,n.segments,e)||t.numberOfChildren!==n.numberOfChildren)return  false;for(let i in n.children)if(!t.children[i]||!mx(t.children[i],n.children[i],e))return  false;return  true}function b1(t,n){return Object.keys(n).length<=Object.keys(t).length&&Object.keys(n).every(e=>fx(t[e],n[e]))}function gx(t,n,e){return vx(t,n,n.segments,e)}function vx(t,n,e,i){if(t.segments.length>e.length){let r=t.segments.slice(0,e.length);return !(!Zr$1(r,e)||n.hasChildren()||!Gu(r,e,i))}else if(t.segments.length===e.length){if(!Zr$1(t.segments,e)||!Gu(t.segments,e,i))return  false;for(let r in n.children)if(!t.children[r]||!gx(t.children[r],n.children[r],i))return  false;return  true}else {let r=e.slice(0,t.segments.length),o=e.slice(t.segments.length);return !Zr$1(t.segments,r)||!Gu(t.segments,r,i)||!t.children[ee]?false:vx(t.children[ee],n,o,i)}}function Gu(t,n,e){return n.every((i,r)=>px[e](t[r].parameters,i.parameters))}var Mt=class{root;queryParams;fragment;_queryParamMap;constructor(n=new be([],{}),e={},i=null){this.root=n,this.queryParams=e,this.fragment=i;}get queryParamMap(){return this._queryParamMap??=Qr$1(this.queryParams),this._queryParamMap}toString(){return C1.serialize(this)}},be=class{segments;children;parent=null;constructor(n,e){this.segments=n,this.children=e,Object.values(e).forEach(i=>i.parent=this);}hasChildren(){return this.numberOfChildren>0}get numberOfChildren(){return Object.keys(this.children).length}toString(){return Wu(this)}},sr$1=class sr{path;parameters;_parameterMap;constructor(n,e){this.path=n,this.parameters=e;}get parameterMap(){return this._parameterMap??=Qr$1(this.parameters),this._parameterMap}toString(){return yx(this)}};function D1(t,n){return Zr$1(t,n)&&t.every((e,i)=>Kn(e.parameters,n[i].parameters))}function Zr$1(t,n){return t.length!==n.length?false:t.every((e,i)=>e.path===n[i].path)}function w1(t,n){let e=[];return Object.entries(t.children).forEach(([i,r])=>{i===ee&&(e=e.concat(n(r,i)));}),Object.entries(t.children).forEach(([i,r])=>{i!==ee&&(e=e.concat(n(r,i)));}),e}var lr$1=(()=>{class t{static \u0275fac=function(i){return new(i||t)};static \u0275prov=D({token:t,factory:()=>new Ei$1})}return t})(),Ei$1=class Ei{parse(n){let e=new Cv(n);return new Mt(e.parseRootSegment(),e.parseQueryParams(),e.parseFragment())}serialize(n){let e=`/${Ja(n.root,true)}`,i=I1(n.queryParams),r=typeof n.fragment=="string"?`#${E1(n.fragment)}`:"";return `${e}${i}${r}`}},C1=new Ei$1;function Wu(t){return t.segments.map(n=>yx(n)).join("/")}function Ja(t,n){if(!t.hasChildren())return Wu(t);if(n){let e=t.children[ee]?Ja(t.children[ee],false):"",i=[];return Object.entries(t.children).forEach(([r,o])=>{r!==ee&&i.push(`${r}:${Ja(o,false)}`);}),i.length>0?`${e}(${i.join("//")})`:e}else {let e=w1(t,(i,r)=>r===ee?[Ja(t.children[ee],false)]:[`${r}:${Ja(i,false)}`]);return Object.keys(t.children).length===1&&t.children[ee]!=null?`${Wu(t)}/${e[0]}`:`${Wu(t)}/(${e.join("//")})`}}function _x(t){return encodeURIComponent(t).replace(/%40/g,"@").replace(/%3A/gi,":").replace(/%24/g,"$").replace(/%2C/gi,",")}function zu(t){return _x(t).replace(/%3B/gi,";")}function E1(t){return encodeURI(t)}function wv(t){return _x(t).replace(/\(/g,"%28").replace(/\)/g,"%29").replace(/%26/gi,"&")}function qu(t){return decodeURIComponent(t)}function ox(t){return qu(t.replace(/\+/g,"%20"))}function yx(t){return `${wv(t.path)}${x1(t.parameters)}`}function x1(t){return Object.entries(t).map(([n,e])=>`;${wv(n)}=${wv(e)}`).join("")}function I1(t){let n=Object.entries(t).map(([e,i])=>Array.isArray(i)?i.map(r=>`${zu(e)}=${zu(r)}`).join("&"):`${zu(e)}=${zu(i)}`).filter(e=>e);return n.length?`?${n.join("&")}`:""}var S1=/^[^\/()?;#]+/;function gv(t){let n=t.match(S1);return n?n[0]:""}var M1=/^[^\/()?;=#]+/;function T1(t){let n=t.match(M1);return n?n[0]:""}var k1=/^[^=?&#]+/;function R1(t){let n=t.match(k1);return n?n[0]:""}var A1=/^[^&#]+/;function N1(t){let n=t.match(A1);return n?n[0]:""}var Cv=class{url;remaining;constructor(n){this.url=n,this.remaining=n;}parseRootSegment(){for(;this.consumeOptional("/"););return this.remaining===""||this.peekStartsWith("?")||this.peekStartsWith("#")?new be([],{}):new be([],this.parseChildren())}parseQueryParams(){let n={};if(this.consumeOptional("?"))do this.parseQueryParam(n);while(this.consumeOptional("&"));return n}parseFragment(){return this.consumeOptional("#")?decodeURIComponent(this.remaining):null}parseChildren(n=0){if(n>50)throw new y(4010,false);if(this.remaining==="")return {};this.consumeOptional("/");let e=[];for(this.peekStartsWith("(")||e.push(this.parseSegment());this.peekStartsWith("/")&&!this.peekStartsWith("//")&&!this.peekStartsWith("/(");)this.capture("/"),e.push(this.parseSegment());let i={};this.peekStartsWith("/(")&&(this.capture("/"),i=this.parseParens(true,n));let r={};return this.peekStartsWith("(")&&(r=this.parseParens(false,n)),(e.length>0||Object.keys(i).length>0)&&(r[ee]=new be(e,i)),r}parseSegment(){let n=gv(this.remaining);if(n===""&&this.peekStartsWith(";"))throw new y(4009,false);return this.capture(n),new sr$1(qu(n),this.parseMatrixParams())}parseMatrixParams(){let n={};for(;this.consumeOptional(";");)this.parseParam(n);return n}parseParam(n){let e=T1(this.remaining);if(!e)return;this.capture(e);let i="";if(this.consumeOptional("=")){let r=gv(this.remaining);r&&(i=r,this.capture(i));}n[qu(e)]=qu(i);}parseQueryParam(n){let e=R1(this.remaining);if(!e)return;this.capture(e);let i="";if(this.consumeOptional("=")){let s=N1(this.remaining);s&&(i=s,this.capture(i));}let r=ox(e),o=ox(i);if(n.hasOwnProperty(r)){let s=n[r];Array.isArray(s)||(s=[s],n[r]=s),s.push(o);}else n[r]=o;}parseParens(n,e){let i={};for(this.capture("(");!this.consumeOptional(")")&&this.remaining.length>0;){let r=gv(this.remaining),o=this.remaining[r.length];if(o!=="/"&&o!==")"&&o!==";")throw new y(4010,false);let s;r.indexOf(":")>-1?(s=r.slice(0,r.indexOf(":")),this.capture(s),this.capture(":")):n&&(s=ee);let a=this.parseChildren(e+1);i[s??ee]=Object.keys(a).length===1&&a[ee]?a[ee]:new be([],a),this.consumeOptional("//");}return i}peekStartsWith(n){return this.remaining.startsWith(n)}consumeOptional(n){return this.peekStartsWith(n)?(this.remaining=this.remaining.substring(n.length),true):false}capture(n){if(!this.consumeOptional(n))throw new y(4011,false)}};function bx(t){return t.segments.length>0?new be([],{[ee]:t}):t}function Dx(t){let n={};for(let[i,r]of Object.entries(t.children)){let o=Dx(r);if(i===ee&&o.segments.length===0&&o.hasChildren())for(let[s,a]of Object.entries(o.children))n[s]=a;else (o.segments.length>0||o.hasChildren())&&(n[i]=o);}let e=new be(t.segments,n);return O1(e)}function O1(t){if(t.numberOfChildren===1&&t.children[ee]){let n=t.children[ee];return new be(t.segments.concat(n.segments),n.children)}return t}function ar$1(t){return t instanceof Mt}function wx(t,n,e=null,i=null,r=new Ei$1){let o=Cx(t);return Ex(o,n,e,i,r)}function Cx(t){let n;function e(o){let s={};for(let c of o.children){let l=e(c);s[c.outlet]=l;}let a=new be(o.url,s);return o===t&&(n=a),a}let i=e(t.root),r=bx(i);return n??r}function Ex(t,n,e,i,r){let o=t;for(;o.parent;)o=o.parent;if(n.length===0)return vv(o,o,o,e,i,r);let s=F1(n);if(s.toRoot())return vv(o,o,new be([],{}),e,i,r);let a=P1(s,o,t),c=a.processChildren?tc(a.segmentGroup,a.index,s.commands):Ix(a.segmentGroup,a.index,s.commands);return vv(o,a.segmentGroup,c,e,i,r)}function Zu(t){return typeof t=="object"&&t!=null&&!t.outlets&&!t.segmentPath}function rc(t){return typeof t=="object"&&t!=null&&t.outlets}function sx(t,n,e){t||="\u0275";let i=new Mt;return i.queryParams={[t]:n},e.parse(e.serialize(i)).queryParams[t]}function vv(t,n,e,i,r,o){let s={};for(let[l,u]of Object.entries(i??{}))s[l]=Array.isArray(u)?u.map(f=>sx(l,f,o)):sx(l,u,o);let a;t===n?a=e:a=xx(t,n,e);let c=bx(Dx(a));return new Mt(c,s,r)}function xx(t,n,e){let i={};return Object.entries(t.children).forEach(([r,o])=>{o===n?i[r]=e:i[r]=xx(o,n,e);}),new be(t.segments,i)}var Qu=class{isAbsolute;numberOfDoubleDots;commands;constructor(n,e,i){if(this.isAbsolute=n,this.numberOfDoubleDots=e,this.commands=i,n&&i.length>0&&Zu(i[0]))throw new y(4003,false);let r=i.find(rc);if(r&&r!==v1(i))throw new y(4004,false)}toRoot(){return this.isAbsolute&&this.commands.length===1&&this.commands[0]=="/"}};function F1(t){if(typeof t[0]=="string"&&t.length===1&&t[0]==="/")return new Qu(true,0,t);let n=0,e=false,i=t.reduce((r,o,s)=>{if(typeof o=="object"&&o!=null){if(o.outlets){let a={};return Object.entries(o.outlets).forEach(([c,l])=>{a[c]=typeof l=="string"?l.split("/"):l;}),[...r,{outlets:a}]}if(o.segmentPath)return [...r,o.segmentPath]}return typeof o!="string"?[...r,o]:s===0?(o.split("/").forEach((a,c)=>{c==0&&a==="."||(c==0&&a===""?e=true:a===".."?n++:a!=""&&r.push(a));}),r):[...r,o]},[]);return new Qu(e,n,i)}var es$1=class es{segmentGroup;processChildren;index;constructor(n,e,i){this.segmentGroup=n,this.processChildren=e,this.index=i;}};function P1(t,n,e){if(t.isAbsolute)return new es$1(n,true,0);if(!e)return new es$1(n,false,NaN);if(e.parent===null)return new es$1(e,true,0);let i=Zu(t.commands[0])?0:1,r=e.segments.length-1+i;return L1(e,r,t.numberOfDoubleDots)}function L1(t,n,e){let i=t,r=n,o=e;for(;o>r;){if(o-=r,i=i.parent,!i)throw new y(4005,false);r=i.segments.length;}return new es$1(i,false,r-o)}function V1(t){return rc(t[0])?t[0].outlets:{[ee]:t}}function Ix(t,n,e){if(t??=new be([],{}),t.segments.length===0&&t.hasChildren())return tc(t,n,e);let i=j1(t,n,e),r=e.slice(i.commandIndex);if(i.match&&i.pathIndex<t.segments.length){let o=new be(t.segments.slice(0,i.pathIndex),{});return o.children[ee]=new be(t.segments.slice(i.pathIndex),t.children),tc(o,0,r)}else return i.match&&r.length===0?new be(t.segments,{}):i.match&&!t.hasChildren()?Ev(t,n,e):i.match?tc(t,0,r):Ev(t,n,e)}function tc(t,n,e){if(e.length===0)return new be(t.segments,{});{let i=V1(e),r={};if(Object.keys(i).some(o=>o!==ee)&&t.children[ee]&&t.numberOfChildren===1&&t.children[ee].segments.length===0){let o=tc(t.children[ee],n,e);return new be(t.segments,o.children)}return Object.entries(i).forEach(([o,s])=>{typeof s=="string"&&(s=[s]),s!==null&&(r[o]=Ix(t.children[o],n,s));}),Object.entries(t.children).forEach(([o,s])=>{i[o]===void 0&&(r[o]=s);}),new be(t.segments,r)}}function j1(t,n,e){let i=0,r=n,o={match:false,pathIndex:0,commandIndex:0};for(;r<t.segments.length;){if(i>=e.length)return o;let s=t.segments[r],a=e[i];if(rc(a))break;let c=`${a}`,l=i<e.length-1?e[i+1]:null;if(r>0&&c===void 0)break;if(c&&l&&typeof l=="object"&&l.outlets===void 0){if(!cx(c,l,s))return o;i+=2;}else {if(!cx(c,{},s))return o;i++;}r++;}return {match:true,pathIndex:r,commandIndex:i}}function Ev(t,n,e){let i=t.segments.slice(0,n),r=0;for(;r<e.length;){let o=e[r];if(rc(o)){let c=B1(o.outlets);return new be(i,c)}if(r===0&&Zu(e[0])){let c=t.segments[n];i.push(new sr$1(c.path,ax(e[0]))),r++;continue}let s=rc(o)?o.outlets[ee]:`${o}`,a=r<e.length-1?e[r+1]:null;s&&a&&Zu(a)?(i.push(new sr$1(s,ax(a))),r+=2):(i.push(new sr$1(s,{})),r++);}return new be(i,{})}function B1(t){let n={};return Object.entries(t).forEach(([e,i])=>{typeof i=="string"&&(i=[i]),i!==null&&(n[e]=Ev(new be([],{}),0,i));}),n}function ax(t){let n={};return Object.entries(t).forEach(([e,i])=>n[e]=`${i}`),n}function cx(t,n,e){return t==e.path&&Kn(n,e.parameters)}var ts$1="imperative",at$1=(function(t){return t[t.NavigationStart=0]="NavigationStart",t[t.NavigationEnd=1]="NavigationEnd",t[t.NavigationCancel=2]="NavigationCancel",t[t.NavigationError=3]="NavigationError",t[t.RoutesRecognized=4]="RoutesRecognized",t[t.ResolveStart=5]="ResolveStart",t[t.ResolveEnd=6]="ResolveEnd",t[t.GuardsCheckStart=7]="GuardsCheckStart",t[t.GuardsCheckEnd=8]="GuardsCheckEnd",t[t.RouteConfigLoadStart=9]="RouteConfigLoadStart",t[t.RouteConfigLoadEnd=10]="RouteConfigLoadEnd",t[t.ChildActivationStart=11]="ChildActivationStart",t[t.ChildActivationEnd=12]="ChildActivationEnd",t[t.ActivationStart=13]="ActivationStart",t[t.ActivationEnd=14]="ActivationEnd",t[t.Scroll=15]="Scroll",t[t.NavigationSkipped=16]="NavigationSkipped",t})(at$1||{}),Gt$1=class Gt{id;url;constructor(n,e){this.id=n,this.url=e;}},cr$1=class cr extends Gt$1{type=at$1.NavigationStart;navigationTrigger;restoredState;constructor(n,e,i="imperative",r=null){super(n,e),this.navigationTrigger=i,this.restoredState=r;}toString(){return `NavigationStart(id: ${this.id}, url: '${this.url}')`}},Wt$1=class Wt extends Gt$1{urlAfterRedirects;type=at$1.NavigationEnd;constructor(n,e,i){super(n,e),this.urlAfterRedirects=i;}toString(){return `NavigationEnd(id: ${this.id}, url: '${this.url}', urlAfterRedirects: '${this.urlAfterRedirects}')`}},wt=(function(t){return t[t.Redirect=0]="Redirect",t[t.SupersededByNewNavigation=1]="SupersededByNewNavigation",t[t.NoDataFromResolver=2]="NoDataFromResolver",t[t.GuardRejected=3]="GuardRejected",t[t.Aborted=4]="Aborted",t})(wt||{}),is$1=(function(t){return t[t.IgnoredSameUrlNavigation=0]="IgnoredSameUrlNavigation",t[t.IgnoredByUrlHandlingStrategy=1]="IgnoredByUrlHandlingStrategy",t})(is$1||{}),tn$1=class tn extends Gt$1{reason;code;type=at$1.NavigationCancel;constructor(n,e,i,r){super(n,e),this.reason=i,this.code=r;}toString(){return `NavigationCancel(id: ${this.id}, url: '${this.url}')`}};function Sx(t){return t instanceof tn$1&&(t.code===wt.Redirect||t.code===wt.SupersededByNewNavigation)}var Xn=class extends Gt$1{reason;code;type=at$1.NavigationSkipped;constructor(n,e,i,r){super(n,e),this.reason=i,this.code=r;}},Kr$1=class Kr extends Gt$1{error;target;type=at$1.NavigationError;constructor(n,e,i,r){super(n,e),this.error=i,this.target=r;}toString(){return `NavigationError(id: ${this.id}, url: '${this.url}', error: ${this.error})`}},oc=class extends Gt$1{urlAfterRedirects;state;type=at$1.RoutesRecognized;constructor(n,e,i,r){super(n,e),this.urlAfterRedirects=i,this.state=r;}toString(){return `RoutesRecognized(id: ${this.id}, url: '${this.url}', urlAfterRedirects: '${this.urlAfterRedirects}', state: ${this.state})`}},Ku=class extends Gt$1{urlAfterRedirects;state;type=at$1.GuardsCheckStart;constructor(n,e,i,r){super(n,e),this.urlAfterRedirects=i,this.state=r;}toString(){return `GuardsCheckStart(id: ${this.id}, url: '${this.url}', urlAfterRedirects: '${this.urlAfterRedirects}', state: ${this.state})`}},Xu=class extends Gt$1{urlAfterRedirects;state;shouldActivate;type=at$1.GuardsCheckEnd;constructor(n,e,i,r,o){super(n,e),this.urlAfterRedirects=i,this.state=r,this.shouldActivate=o;}toString(){return `GuardsCheckEnd(id: ${this.id}, url: '${this.url}', urlAfterRedirects: '${this.urlAfterRedirects}', state: ${this.state}, shouldActivate: ${this.shouldActivate})`}},Ju=class extends Gt$1{urlAfterRedirects;state;type=at$1.ResolveStart;constructor(n,e,i,r){super(n,e),this.urlAfterRedirects=i,this.state=r;}toString(){return `ResolveStart(id: ${this.id}, url: '${this.url}', urlAfterRedirects: '${this.urlAfterRedirects}', state: ${this.state})`}},ef=class extends Gt$1{urlAfterRedirects;state;type=at$1.ResolveEnd;constructor(n,e,i,r){super(n,e),this.urlAfterRedirects=i,this.state=r;}toString(){return `ResolveEnd(id: ${this.id}, url: '${this.url}', urlAfterRedirects: '${this.urlAfterRedirects}', state: ${this.state})`}},tf=class{route;type=at$1.RouteConfigLoadStart;constructor(n){this.route=n;}toString(){return `RouteConfigLoadStart(path: ${this.route.path})`}},nf=class{route;type=at$1.RouteConfigLoadEnd;constructor(n){this.route=n;}toString(){return `RouteConfigLoadEnd(path: ${this.route.path})`}},rf=class{snapshot;type=at$1.ChildActivationStart;constructor(n){this.snapshot=n;}toString(){return `ChildActivationStart(path: '${this.snapshot.routeConfig&&this.snapshot.routeConfig.path||""}')`}},of=class{snapshot;type=at$1.ChildActivationEnd;constructor(n){this.snapshot=n;}toString(){return `ChildActivationEnd(path: '${this.snapshot.routeConfig&&this.snapshot.routeConfig.path||""}')`}},sf=class{snapshot;type=at$1.ActivationStart;constructor(n){this.snapshot=n;}toString(){return `ActivationStart(path: '${this.snapshot.routeConfig&&this.snapshot.routeConfig.path||""}')`}},af=class{snapshot;type=at$1.ActivationEnd;constructor(n){this.snapshot=n;}toString(){return `ActivationEnd(path: '${this.snapshot.routeConfig&&this.snapshot.routeConfig.path||""}')`}},rs$1=class rs{routerEvent;position;anchor;scrollBehavior;type=at$1.Scroll;constructor(n,e,i,r){this.routerEvent=n,this.position=e,this.anchor=i,this.scrollBehavior=r;}toString(){let n=this.position?`${this.position[0]}, ${this.position[1]}`:null;return `Scroll(anchor: '${this.anchor}', position: '${n}')`}},os$1=class os{},sc=class{},ss$1=class ss{url;navigationBehaviorOptions;constructor(n,e){this.url=n,this.navigationBehaviorOptions=e;}};function H1(t){return !(t instanceof os$1)&&!(t instanceof ss$1)&&!(t instanceof sc)}var cf=class{rootInjector;outlet=null;route=null;children;attachRef=null;get injector(){return this.route?.snapshot._environmentInjector??this.rootInjector}constructor(n){this.rootInjector=n,this.children=new Jr$1(this.rootInjector);}},Jr$1=(()=>{class t{rootInjector;contexts=new Map;constructor(e){this.rootInjector=e;}onChildOutletCreated(e,i){let r=this.getOrCreateContext(e);r.outlet=i,this.contexts.set(e,r);}onChildOutletDestroyed(e){let i=this.getContext(e);i&&(i.outlet=null,i.attachRef=null);}onOutletDeactivated(){let e=this.contexts;return this.contexts=new Map,e}onOutletReAttached(e){this.contexts=e;}getOrCreateContext(e){let i=this.getContext(e);return i||(i=new cf(this.rootInjector),this.contexts.set(e,i)),i}getContext(e){return this.contexts.get(e)||null}static \u0275fac=function(i){return new(i||t)(E(we))};static \u0275prov=N({token:t,factory:t.\u0275fac,providedIn:"root"})}return t})(),lf=class{_root;constructor(n){this._root=n;}get root(){return this._root.value}parent(n){let e=this.pathFromRoot(n);return e.length>1?e[e.length-2]:null}children(n){let e=xv(n,this._root);return e?e.children.map(i=>i.value):[]}firstChild(n){let e=xv(n,this._root);return e&&e.children.length>0?e.children[0].value:null}siblings(n){let e=Iv(n,this._root);return e.length<2?[]:e[e.length-2].children.map(r=>r.value).filter(r=>r!==n)}pathFromRoot(n){return Iv(n,this._root).map(e=>e.value)}};function xv(t,n){if(t===n.value)return n;for(let e of n.children){let i=xv(t,e);if(i)return i}return null}function Iv(t,n){if(t===n.value)return [n];for(let e of n.children){let i=Iv(t,e);if(i.length)return i.unshift(n),i}return []}var $t$1=class $t{value;children;constructor(n,e){this.value=n,this.children=e;}toString(){return `TreeNode(${this.value})`}};function Jo(t){let n={};return t&&t.children.forEach(e=>n[e.value.outlet]=e),n}var ac=class extends lf{snapshot;constructor(n,e){super(n),this.snapshot=e,Lv(this,n);}toString(){return this.snapshot.toString()}};function Mx(t,n){let e=U1(t,n),i=new tt$1([new sr$1("",{})]),r=new tt$1({}),o=new tt$1({}),s=new tt$1({}),a=new tt$1(""),c=new xi$1(i,r,s,a,o,ee,t,e.root);return c.snapshot=e.root,new ac(new $t$1(c,[]),e)}function U1(t,n){let e={},i={},r={},s=new as([],e,r,"",i,ee,t,null,{},n);return new cc("",new $t$1(s,[]))}var xi$1=class xi{urlSubject;paramsSubject;queryParamsSubject;fragmentSubject;dataSubject;outlet;component;snapshot;_futureSnapshot;_routerState;_paramMap;_queryParamMap;title;url;params;queryParams;fragment;data;constructor(n,e,i,r,o,s,a,c){this.urlSubject=n,this.paramsSubject=e,this.queryParamsSubject=i,this.fragmentSubject=r,this.dataSubject=o,this.outlet=s,this.component=a,this._futureSnapshot=c,this.title=this.dataSubject?.pipe(oe(l=>l[uc]))??k(void 0),this.url=n,this.params=e,this.queryParams=i,this.fragment=r,this.data=o;}get routeConfig(){return this._futureSnapshot.routeConfig}get root(){return this._routerState.root}get parent(){return this._routerState.parent(this)}get firstChild(){return this._routerState.firstChild(this)}get children(){return this._routerState.children(this)}get pathFromRoot(){return this._routerState.pathFromRoot(this)}get paramMap(){return this._paramMap??=this.params.pipe(oe(n=>Qr$1(n))),this._paramMap}get queryParamMap(){return this._queryParamMap??=this.queryParams.pipe(oe(n=>Qr$1(n))),this._queryParamMap}toString(){return this.snapshot?this.snapshot.toString():`Future(${this._futureSnapshot})`}},z1="always";function Pv(t,n,e){let i,{routeConfig:r}=t;return n!==null&&(e==="always"||r?.path===""||!n.component&&!n.routeConfig?.loadComponent)?i={params:g(g({},n.params),t.params),data:g(g({},n.data),t.data),resolve:g(g(g(g({},t.data),n.data),r?.data),t._resolvedData)}:i={params:g({},t.params),data:g({},t.data),resolve:g(g({},t.data),t._resolvedData??{})},r&&kx(r)&&(i.resolve[uc]=r.title),i}var as=class{url;params;queryParams;fragment;data;outlet;component;routeConfig;_resolve;_resolvedData;_routerState;_paramMap;_queryParamMap;_environmentInjector;get title(){return this.data?.[uc]}constructor(n,e,i,r,o,s,a,c,l,u){this.url=n,this.params=e,this.queryParams=i,this.fragment=r,this.data=o,this.outlet=s,this.component=a,this.routeConfig=c,this._resolve=l,this._environmentInjector=u;}get root(){return this._routerState.root}get parent(){return this._routerState.parent(this)}get firstChild(){return this._routerState.firstChild(this)}get children(){return this._routerState.children(this)}get pathFromRoot(){return this._routerState.pathFromRoot(this)}get paramMap(){return this._paramMap??=Qr$1(this.params),this._paramMap}get queryParamMap(){return this._queryParamMap??=Qr$1(this.queryParams),this._queryParamMap}toString(){let n=this.url.map(i=>i.toString()).join("/"),e=this.routeConfig?this.routeConfig.path:"";return `Route(url:'${n}', path:'${e}')`}},cc=class extends lf{url;constructor(n,e){super(e),this.url=n,Lv(this,e);}toString(){return Tx(this._root)}};function Lv(t,n){n.value._routerState=t,n.children.forEach(e=>Lv(t,e));}function Tx(t){let n=t.children.length>0?` { ${t.children.map(Tx).join(", ")} } `:"";return `${t.value}${n}`}function _v(t){if(t.snapshot){let n=t.snapshot,e=t._futureSnapshot;t.snapshot=e,Kn(n.queryParams,e.queryParams)||t.queryParamsSubject.next(e.queryParams),n.fragment!==e.fragment&&t.fragmentSubject.next(e.fragment),Kn(n.params,e.params)||t.paramsSubject.next(e.params),g1(n.url,e.url)||t.urlSubject.next(e.url),Kn(n.data,e.data)||t.dataSubject.next(e.data);}else t.snapshot=t._futureSnapshot,t.dataSubject.next(t._futureSnapshot.data);}function Sv(t,n){let e=Kn(t.params,n.params)&&D1(t.url,n.url),i=!t.parent!=!n.parent;return e&&!i&&(!t.parent||Sv(t.parent,n.parent))}function kx(t){return typeof t.title=="string"||t.title===null}var Rx=new m$1(""),Vv=(()=>{class t{activated=null;get activatedComponentRef(){return this.activated}_activatedRoute=null;name=ee;activateEvents=new U$1;deactivateEvents=new U$1;attachEvents=new U$1;detachEvents=new U$1;routerOutletData=Po();parentContexts=d(Jr$1);location=d(_t$1);changeDetector=d(Ie$1);inputBinder=d(fc,{optional:true});supportsBindingToComponentInputs=true;ngOnChanges(e){if(e.name){let{firstChange:i,previousValue:r}=e.name;if(i)return;this.isTrackedInParentContexts(r)&&(this.deactivate(),this.parentContexts.onChildOutletDestroyed(r)),this.initializeOutletWithName();}}ngOnDestroy(){this.isTrackedInParentContexts(this.name)&&this.parentContexts.onChildOutletDestroyed(this.name),this.inputBinder?.unsubscribeFromRouteData(this);}isTrackedInParentContexts(e){return this.parentContexts.getContext(e)?.outlet===this}ngOnInit(){this.initializeOutletWithName();}initializeOutletWithName(){if(this.parentContexts.onChildOutletCreated(this.name,this),this.activated)return;let e=this.parentContexts.getContext(this.name);e?.route&&(e.attachRef?this.attach(e.attachRef,e.route):this.activateWith(e.route,e.injector));}get isActivated(){return !!this.activated}get component(){if(!this.activated)throw new y(4012,false);return this.activated.instance}get activatedRoute(){if(!this.activated)throw new y(4012,false);return this._activatedRoute}get activatedRouteData(){return this._activatedRoute?this._activatedRoute.snapshot.data:{}}detach(){if(!this.activated)throw new y(4012,false);this.location.detach();let e=this.activated;return this.activated=null,this._activatedRoute=null,this.detachEvents.emit(e.instance),e}attach(e,i){this.activated=e,this._activatedRoute=i,this.location.insert(e.hostView),this.inputBinder?.bindActivatedRouteToOutletComponent(this),this.attachEvents.emit(e.instance);}deactivate(){if(this.activated){let e=this.component;this.activated.destroy(),this.activated=null,this._activatedRoute=null,this.deactivateEvents.emit(e);}}activateWith(e,i){if(this.isActivated)throw new y(4013,false);this._activatedRoute=e;let r=this.location,s=e.snapshot.component,a=this.parentContexts.getOrCreateContext(this.name).children,c=new Mv(e,a,r.injector,this.routerOutletData);this.activated=r.createComponent(s,{index:r.length,injector:c,environmentInjector:i}),this.changeDetector.markForCheck(),this.inputBinder?.bindActivatedRouteToOutletComponent(this),this.activateEvents.emit(this.activated.instance);}static \u0275fac=function(i){return new(i||t)};static \u0275dir=C({type:t,selectors:[["router-outlet"]],inputs:{name:"name",routerOutletData:[1,"routerOutletData"]},outputs:{activateEvents:"activate",deactivateEvents:"deactivate",attachEvents:"attach",detachEvents:"detach"},exportAs:["outlet"],features:[ke$1]})}return t})(),Mv=class{route;childContexts;parent;outletData;constructor(n,e,i,r){this.route=n,this.childContexts=e,this.parent=i,this.outletData=r;}get(n,e){return n===xi$1?this.route:n===Jr$1?this.childContexts:n===Rx?this.outletData:this.parent.get(n,e)}},fc=new m$1(""),Ax=(()=>{class t{options;outletDataSubscriptions=new Map;outletSeenKeys=new Map;constructor(e){this.options=e,this.options.queryParams??=true;}bindActivatedRouteToOutletComponent(e){this.unsubscribeFromRouteData(e),this.subscribeToRouteData(e);}unsubscribeFromRouteData(e){this.outletDataSubscriptions.get(e)?.unsubscribe(),this.outletDataSubscriptions.delete(e),this.outletSeenKeys.delete(e);}subscribeToRouteData(e){let{activatedRoute:i}=e,r=lo([this.options.queryParams?i.queryParams:k({}),i.params,i.data]).pipe(ct$1(([o,s,a],c)=>(a=g(g(g({},o),s),a),c===0?k(a):Promise.resolve(a)))).subscribe(o=>{if(!e.isActivated||!e.activatedComponentRef||e.activatedRoute!==i||i.component===null){this.unsubscribeFromRouteData(e);return}let s=Uw(i.component);if(!s){this.unsubscribeFromRouteData(e);return}let a=this.outletSeenKeys.get(e);a||(a=new Set,this.outletSeenKeys.set(e,a));for(let l of Object.keys(o))a.add(l);let c=this.options.unmatchedInputBehavior??"alwaysUndefined";for(let{templateName:l}of s.inputs){let u=o[l];(u!==void 0||c==="alwaysUndefined"||a.has(l))&&e.activatedComponentRef.setInput(l,u);}});this.outletDataSubscriptions.set(e,r);}static \u0275fac=function(i){aa();};static \u0275prov=N({token:t,factory:t.\u0275fac})}return t})(),jv=(()=>{class t{static \u0275fac=function(i){return new(i||t)};static \u0275cmp=Z$1({type:t,selectors:[["ng-component"]],exportAs:["emptyRouterOutlet"],decls:1,vars:0,template:function(i,r){i&1&&Fe$1(0,"router-outlet");},dependencies:[Vv],encapsulation:2,changeDetection:1})}return t})();function Bv(t){let n=t.children&&t.children.map(Bv),e=n?B(g({},t),{children:n}):g({},t);return !e.component&&!e.loadComponent&&(n||e.loadChildren)&&e.outlet&&e.outlet!==ee&&(e.component=jv),e}function $1(t,n,e){let i=lc(t,n._root,e?e._root:void 0);return new ac(i,n)}function lc(t,n,e){if(e&&t.shouldReuseRoute(n.value,e.value.snapshot)){let i=e.value;i._futureSnapshot=n.value;let r=G1(t,n,e);return new $t$1(i,r)}else {if(t.shouldAttach(n.value)){let o=t.retrieve(n.value);if(o!==null){let s=o.route;return s.value._futureSnapshot=n.value,s.children=n.children.map(a=>lc(t,a)),s}}let i=W1(n.value),r=n.children.map(o=>lc(t,o));return new $t$1(i,r)}}function G1(t,n,e){return n.children.map(i=>{for(let r of e.children)if(t.shouldReuseRoute(i.value,r.value.snapshot))return lc(t,i,r);return lc(t,i)})}function W1(t){return new xi$1(new tt$1(t.url),new tt$1(t.params),new tt$1(t.queryParams),new tt$1(t.fragment),new tt$1(t.data),t.outlet,t.component,t)}var cs$1=class cs{redirectTo;navigationBehaviorOptions;constructor(n,e){this.redirectTo=n,this.navigationBehaviorOptions=e;}},Nx="ngNavigationCancelingError";function df(t,n){let{redirectTo:e,navigationBehaviorOptions:i}=ar$1(n)?{redirectTo:n,navigationBehaviorOptions:void 0}:n,r=Ox(false,wt.Redirect);return r.url=e,r.navigationBehaviorOptions=i,r}function Ox(t,n){let e=new Error(`NavigationCancelingError: ${""}`);return e[Nx]=true,e.cancellationCode=n,e}function q1(t){return Fx(t)&&ar$1(t.url)}function Fx(t){return !!t&&t[Nx]}var Tv=class{routeReuseStrategy;futureState;currState;forwardEvent;inputBindingEnabled;constructor(n,e,i,r,o){this.routeReuseStrategy=n,this.futureState=e,this.currState=i,this.forwardEvent=r,this.inputBindingEnabled=o;}activate(n){let e=this.futureState._root,i=this.currState?this.currState._root:null;this.deactivateChildRoutes(e,i,n),_v(this.futureState.root),this.activateChildRoutes(e,i,n);}deactivateChildRoutes(n,e,i){let r=Jo(e);n.children.forEach(o=>{let s=o.value.outlet;this.deactivateRoutes(o,r[s],i),delete r[s];}),Object.values(r).forEach(o=>{this.deactivateRouteAndItsChildren(o,i);});}deactivateRoutes(n,e,i){let r=n.value,o=e?e.value:null;if(r===o)if(r.component){let s=i.getContext(r.outlet);s&&this.deactivateChildRoutes(n,e,s.children);}else this.deactivateChildRoutes(n,e,i);else o&&this.deactivateRouteAndItsChildren(e,i);}deactivateRouteAndItsChildren(n,e){n.value.component&&this.routeReuseStrategy.shouldDetach(n.value.snapshot)?this.detachAndStoreRouteSubtree(n,e):this.deactivateRouteAndOutlet(n,e);}detachAndStoreRouteSubtree(n,e){let i=e.getContext(n.value.outlet),r=i&&n.value.component?i.children:e,o=Jo(n);for(let s of Object.values(o))this.deactivateRouteAndItsChildren(s,r);if(i&&i.outlet){let s=i.outlet.detach(),a=i.children.onOutletDeactivated();this.routeReuseStrategy.store(n.value.snapshot,{componentRef:s,route:n,contexts:a});}}deactivateRouteAndOutlet(n,e){let i=e.getContext(n.value.outlet),r=i&&n.value.component?i.children:e,o=Jo(n);for(let s of Object.values(o))this.deactivateRouteAndItsChildren(s,r);i&&(i.outlet&&(i.outlet.deactivate(),i.children.onOutletDeactivated()),i.attachRef=null,i.route=null);}activateChildRoutes(n,e,i){let r=Jo(e);n.children.forEach(o=>{this.activateRoutes(o,r[o.value.outlet],i),this.forwardEvent(new af(o.value.snapshot));}),n.children.length&&this.forwardEvent(new of(n.value.snapshot));}activateRoutes(n,e,i){let r=n.value,o=e?e.value:null;if(_v(r),r===o)if(r.component){let s=i.getOrCreateContext(r.outlet);this.activateChildRoutes(n,e,s.children);}else this.activateChildRoutes(n,e,i);else if(r.component){let s=i.getOrCreateContext(r.outlet);if(this.routeReuseStrategy.shouldAttach(r.snapshot)){let a=this.routeReuseStrategy.retrieve(r.snapshot);this.routeReuseStrategy.store(r.snapshot,null),s.children.onOutletReAttached(a.contexts),s.attachRef=a.componentRef,s.route=a.route.value,s.outlet&&s.outlet.attach(a.componentRef,a.route.value),_v(a.route.value),this.activateChildRoutes(n,null,s.children);}else s.attachRef=null,s.route=r,s.outlet&&s.outlet.activateWith(r,s.injector),this.activateChildRoutes(n,null,s.children);}else this.activateChildRoutes(n,null,i);}},uf=class{path;route;constructor(n){this.path=n,this.route=this.path[this.path.length-1];}},ns$1=class ns{component;route;constructor(n,e){this.component=n,this.route=e;}};function Y1(t,n,e){let i=t._root,r=n?n._root:null;return ec(i,r,e,[i.value])}function Z1(t){let n=t.routeConfig?t.routeConfig.canActivateChild:null;return !n||n.length===0?null:{node:t,guards:n}}function ds(t,n){let e=Symbol(),i=n.get(t,e);return i===e?typeof t=="function"&&!eh(t)?t:n.get(t):i}function ec(t,n,e,i,r={canDeactivateChecks:[],canActivateChecks:[]}){let o=Jo(n);return t.children.forEach(s=>{Q1(s,o[s.value.outlet],e,i.concat([s.value]),r),delete o[s.value.outlet];}),Object.entries(o).forEach(([s,a])=>nc(a,e.getContext(s),r)),r}function Q1(t,n,e,i,r={canDeactivateChecks:[],canActivateChecks:[]}){let o=t.value,s=n?n.value:null,a=e?e.getContext(t.value.outlet):null;if(s&&o.routeConfig===s.routeConfig){let c=K1(s,o,o.routeConfig.runGuardsAndResolvers);c?r.canActivateChecks.push(new uf(i)):(o.data=s.data,o._resolvedData=s._resolvedData),o.component?ec(t,n,a?a.children:null,i,r):ec(t,n,e,i,r),c&&a&&a.outlet&&a.outlet.isActivated&&r.canDeactivateChecks.push(new ns$1(a.outlet.component,s));}else s&&nc(n,a,r),r.canActivateChecks.push(new uf(i)),o.component?ec(t,null,a?a.children:null,i,r):ec(t,null,e,i,r);return r}function K1(t,n,e){if(typeof e=="function")return rt$1(n._environmentInjector,()=>e(t,n));switch(e){case "pathParamsChange":return !Zr$1(t.url,n.url);case "pathParamsOrQueryParamsChange":return !Zr$1(t.url,n.url)||!Kn(t.queryParams,n.queryParams);case "always":return  true;case "paramsOrQueryParamsChange":return !Sv(t,n)||!Kn(t.queryParams,n.queryParams);default:return !Sv(t,n)}}function nc(t,n,e){let i=Jo(t),r=t.value;Object.entries(i).forEach(([o,s])=>{r.component?n?nc(s,n.children.getContext(o),e):nc(s,null,e):nc(s,n,e);}),r.component?n&&n.outlet&&n.outlet.isActivated?e.canDeactivateChecks.push(new ns$1(n.outlet.component,r)):e.canDeactivateChecks.push(new ns$1(null,r)):e.canDeactivateChecks.push(new ns$1(null,r));}function hc(t){return typeof t=="function"}function X1(t){return typeof t=="boolean"}function J1(t){return t&&hc(t.canLoad)}function eL(t){return t&&hc(t.canActivate)}function tL(t){return t&&hc(t.canActivateChild)}function nL(t){return t&&hc(t.canDeactivate)}function iL(t){return t&&hc(t.canMatch)}function Px(t){return t instanceof yr$1||t?.name==="EmptyError"}var $u=Symbol("INITIAL_VALUE");function ls$1(){return ct$1(t=>lo(t.map(n=>n.pipe(ze$1(1),Xe($u)))).pipe(oe(n=>{for(let e of n)if(e!==true){if(e===$u)return $u;if(e===false||rL(e))return e}return  true}),ue(n=>n!==$u),ze$1(1)))}function rL(t){return ar$1(t)||t instanceof cs$1}function Lx(t){return t.aborted?k(void 0).pipe(ze$1(1)):new J(n=>{let e=()=>{n.next(),n.complete();};return t.addEventListener("abort",e),()=>t.removeEventListener("abort",e)})}function Vx(t){return ge$1(Lx(t))}function oL(t){return ft$1(n=>{let{targetSnapshot:e,currentSnapshot:i,guards:{canActivateChecks:r,canDeactivateChecks:o}}=n;return o.length===0&&r.length===0?k(B(g({},n),{guardsResult:true})):sL(o,e,i).pipe(ft$1(s=>s&&X1(s)?aL(e,r,t):k(s)),oe(s=>B(g({},n),{guardsResult:s})))})}function sL(t,n,e){return Se(t).pipe(ft$1(i=>fL(i.component,i.route,e,n)),ii$1(i=>i!==true,true))}function aL(t,n,e){return Se(n).pipe(Pi$1(i=>Oi$1(lL(i.route.parent,e),cL(i.route,e),uL(t,i.path),dL(t,i.route))),ii$1(i=>i!==true,true))}function cL(t,n){return t!==null&&n&&n(new sf(t)),k(true)}function lL(t,n){return t!==null&&n&&n(new rf(t)),k(true)}function dL(t,n){let e=n.routeConfig?n.routeConfig.canActivate:null;if(!e||e.length===0)return k(true);let i=e.map(r=>ni$1(()=>{let o=n._environmentInjector,s=ds(r,o),a=eL(s)?s.canActivate(n,t):rt$1(o,()=>s(n,t));return Xr$1(a).pipe(ii$1())}));return k(i).pipe(ls$1())}function uL(t,n){let e=n[n.length-1],r=n.slice(0,n.length-1).reverse().map(o=>Z1(o)).filter(o=>o!==null).map(o=>ni$1(()=>{let s=o.guards.map(a=>{let c=o.node._environmentInjector,l=ds(a,c),u=tL(l)?l.canActivateChild(e,t):rt$1(c,()=>l(e,t));return Xr$1(u).pipe(ii$1())});return k(s).pipe(ls$1())}));return k(r).pipe(ls$1())}function fL(t,n,e,i){let r=n&&n.routeConfig?n.routeConfig.canDeactivate:null;if(!r||r.length===0)return k(true);let o=r.map(s=>{let a=n._environmentInjector,c=ds(s,a),l=nL(c)?c.canDeactivate(t,n,e,i):rt$1(a,()=>c(t,n,e,i));return Xr$1(l).pipe(ii$1())});return k(o).pipe(ls$1())}function hL(t,n,e,i,r){let o=n.canLoad;if(o===void 0||o.length===0)return k(true);let s=o.map(a=>{let c=ds(a,t),l=J1(c)?c.canLoad(n,e):rt$1(t,()=>c(n,e)),u=Xr$1(l);return r?u.pipe(Vx(r)):u});return k(s).pipe(ls$1(),jx(i))}function jx(t){return Pf(lt$1(n=>{if(typeof n!="boolean")throw df(t,n)}),oe(n=>n===true))}function pL(t,n,e,i,r,o){let s=n.canMatch;if(!s||s.length===0)return k(true);let a=s.map(c=>{let l=ds(c,t),u=iL(l)?l.canMatch(n,e,r):rt$1(t,()=>l(n,e,r));return Xr$1(u).pipe(Vx(o))});return k(a).pipe(ls$1(),jx(i))}var Ci$1=class t extends Error{segmentGroup;constructor(n){super(),this.segmentGroup=n||null,Object.setPrototypeOf(this,t.prototype);}},dc=class t extends Error{urlTree;constructor(n){super(),this.urlTree=n,Object.setPrototypeOf(this,t.prototype);}};function mL(t){throw new y(4e3,false)}function gL(t){throw Ox(false,wt.GuardRejected)}var kv=class{urlSerializer;urlTree;constructor(n,e){this.urlSerializer=n,this.urlTree=e;}lineralizeSegments(n,e){return me(this,null,function*(){let i=[],r=e.root;for(;;){if(i=i.concat(r.segments),r.numberOfChildren===0)return i;if(r.numberOfChildren>1||!r.children[ee])throw mL(`${n.redirectTo}`);r=r.children[ee];}})}applyRedirectCommands(n,e,i,r,o){return me(this,null,function*(){let s=yield vL(e,r,o);if(s instanceof Mt)throw new dc(s);let a=this.applyRedirectCreateUrlTree(s,this.urlSerializer.parse(s),n,i);if(s[0]==="/")throw new dc(a);return a})}applyRedirectCreateUrlTree(n,e,i,r){let o=this.createSegmentGroup(n,e.root,i,r);return new Mt(o,this.createQueryParams(e.queryParams,this.urlTree.queryParams),e.fragment)}createQueryParams(n,e){let i={};return Object.entries(n).forEach(([r,o])=>{if(typeof o=="string"&&o[0]===":"){let a=o.substring(1);i[r]=e[a];}else i[r]=o;}),i}createSegmentGroup(n,e,i,r){let o=this.createSegments(n,e.segments,i,r),s={};return Object.entries(e.children).forEach(([a,c])=>{s[a]=this.createSegmentGroup(n,c,i,r);}),new be(o,s)}createSegments(n,e,i,r){return e.map(o=>o.path[0]===":"?this.findPosParam(n,o,r):this.findOrReturn(o,i))}findPosParam(n,e,i){let r=i[e.path.substring(1)];if(!r)throw new y(4001,false);return r}findOrReturn(n,e){let i=0;for(let r of e){if(r.path===n.path)return e.splice(i),r;i++;}return n}};function vL(t,n,e){if(typeof t=="string")return Promise.resolve(t);let i=t;return Yu(Xr$1(rt$1(e,()=>i(n))))}function _L(t,n){return t.providers&&!t._injector&&(t._injector=No(t.providers,n,`Route: ${t.path}`)),t._injector??n}function xn(t){return t.outlet||ee}function yL(t,n){let e=t.filter(i=>xn(i)===n);return e.push(...t.filter(i=>xn(i)!==n)),e}var Rv={matched:false,consumedSegments:[],remainingSegments:[],parameters:{},positionalParamSegments:{}};function Bx(t){return {routeConfig:t.routeConfig,url:t.url,params:t.params,queryParams:t.queryParams,fragment:t.fragment,data:t.data,outlet:t.outlet,title:t.title,paramMap:t.paramMap,queryParamMap:t.queryParamMap}}function bL(t,n,e,i,r,o,s){let a=Hx(t,n,e);if(!a.matched)return k(a);let c=Bx(o(a));return i=_L(n,i),pL(i,n,e,r,c,s).pipe(oe(l=>l===true?a:g({},Rv)))}function Hx(t,n,e){if(n.path==="")return n.pathMatch==="full"&&(t.hasChildren()||e.length>0)?g({},Rv):{matched:true,consumedSegments:[],remainingSegments:e,parameters:{},positionalParamSegments:{}};let r=(n.matcher||ux)(e,t,n);if(!r)return g({},Rv);let o={};Object.entries(r.posParams??{}).forEach(([a,c])=>{o[a]=c.path;});let s=r.consumed.length>0?g(g({},o),r.consumed[r.consumed.length-1].parameters):o;return {matched:true,consumedSegments:r.consumed,remainingSegments:e.slice(r.consumed.length),parameters:s,positionalParamSegments:r.posParams??{}}}function lx(t,n,e,i,r){return e.length>0&&CL(t,e,i,r)?{segmentGroup:new be(n,wL(i,new be(e,t.children))),slicedSegments:[]}:e.length===0&&EL(t,e,i)?{segmentGroup:new be(t.segments,DL(t,e,i,t.children)),slicedSegments:e}:{segmentGroup:new be(t.segments,t.children),slicedSegments:e}}function DL(t,n,e,i){let r={};for(let o of e)if(hf(t,n,o)&&!i[xn(o)]){let s=new be([],{});r[xn(o)]=s;}return g(g({},i),r)}function wL(t,n){let e={};e[ee]=n;for(let i of t)if(i.path===""&&xn(i)!==ee){let r=new be([],{});e[xn(i)]=r;}return e}function CL(t,n,e,i){return e.some(r=>!hf(t,n,r)||!(xn(r)!==ee)?false:!(i!==void 0&&xn(r)===i))}function EL(t,n,e){return e.some(i=>hf(t,n,i))}function hf(t,n,e){return (t.hasChildren()||n.length>0)&&e.pathMatch==="full"?false:e.path===""}function xL(t,n,e){return n.length===0&&!t.children[e]}var Av=class{};function IL(t,n,e,i,r,o,s,a){return me(this,null,function*(){return new Nv(t,n,e,i,r,s,o,a).recognize()})}var SL=31,Nv=class{injector;configLoader;rootComponentType;config;urlTree;paramsInheritanceStrategy;urlSerializer;abortSignal;applyRedirects;absoluteRedirectCount=0;allowRedirects=true;constructor(n,e,i,r,o,s,a,c){this.injector=n,this.configLoader=e,this.rootComponentType=i,this.config=r,this.urlTree=o,this.paramsInheritanceStrategy=s,this.urlSerializer=a,this.abortSignal=c,this.applyRedirects=new kv(this.urlSerializer,this.urlTree);}noMatchError(n){return new y(4002,`'${n.segmentGroup}'`)}recognize(){return me(this,null,function*(){let n=lx(this.urlTree.root,[],[],this.config).segmentGroup,{children:e,rootSnapshot:i}=yield this.match(n),r=new $t$1(i,e),o=new cc("",r),s=wx(i,[],this.urlTree.queryParams,this.urlTree.fragment);return s.queryParams=this.urlTree.queryParams,o.url=this.urlSerializer.serialize(s),{state:o,tree:s}})}match(n){return me(this,null,function*(){let e=new as([],Object.freeze({}),Object.freeze(g({},this.urlTree.queryParams)),this.urlTree.fragment,Object.freeze({}),ee,this.rootComponentType,null,{},this.injector);try{return {children:yield this.processSegmentGroup(this.injector,this.config,n,ee,e),rootSnapshot:e}}catch(i){if(i instanceof dc)return this.urlTree=i.urlTree,this.match(i.urlTree.root);throw i instanceof Ci$1?this.noMatchError(i):i}})}processSegmentGroup(n,e,i,r,o){return me(this,null,function*(){if(i.segments.length===0&&i.hasChildren())return this.processChildren(n,e,i,o);let s=yield this.processSegment(n,e,i,i.segments,r,true,o);return s instanceof $t$1?[s]:[]})}processChildren(n,e,i,r){return me(this,null,function*(){let o=[];for(let c of Object.keys(i.children))c==="primary"?o.unshift(c):o.push(c);let s=[];for(let c of o){let l=i.children[c],u=yL(e,c),f=yield this.processSegmentGroup(n,u,l,c,r);s.push(...f);}let a=Ux(s);return ML(a),a})}processSegment(n,e,i,r,o,s,a){return me(this,null,function*(){for(let c of e)try{return yield this.processSegmentAgainstRoute(c._injector??n,e,c,i,r,o,s,a)}catch(l){if(l instanceof Ci$1||Px(l))continue;throw l}if(xL(i,r,o))return new Av;throw new Ci$1(i)})}processSegmentAgainstRoute(n,e,i,r,o,s,a,c){return me(this,null,function*(){if(xn(i)!==s&&(s===ee||!hf(r,o,i)))throw new Ci$1(r);if(i.redirectTo===void 0)return this.matchSegmentAgainstRoute(n,r,i,o,s,c);if(this.allowRedirects&&a)return this.expandSegmentAgainstRouteUsingRedirect(n,r,e,i,o,s,c);throw new Ci$1(r)})}expandSegmentAgainstRouteUsingRedirect(n,e,i,r,o,s,a){return me(this,null,function*(){let{matched:c,parameters:l,consumedSegments:u,positionalParamSegments:f,remainingSegments:h}=Hx(e,r,o);if(!c)throw new Ci$1(e);typeof r.redirectTo=="string"&&r.redirectTo[0]==="/"&&(this.absoluteRedirectCount++,this.absoluteRedirectCount>SL&&(this.allowRedirects=false));let p=this.createSnapshot(n,r,o,l,a);if(this.abortSignal.aborted)throw new Error(this.abortSignal.reason);let v=yield this.applyRedirects.applyRedirectCommands(u,r.redirectTo,f,Bx(p),n),_=yield this.applyRedirects.lineralizeSegments(r,v);return this.processSegment(n,i,e,_.concat(h),s,false,a)})}createSnapshot(n,e,i,r,o){let s=new as(i,r,Object.freeze(g({},this.urlTree.queryParams)),this.urlTree.fragment,kL(e),xn(e),e.component??e._loadedComponent??null,e,RL(e),n),a=Pv(s,o,this.paramsInheritanceStrategy);return s.params=Object.freeze(a.params),s.data=Object.freeze(a.data),s}matchSegmentAgainstRoute(n,e,i,r,o,s){return me(this,null,function*(){if(this.abortSignal.aborted)throw new Error(this.abortSignal.reason);let a=te=>this.createSnapshot(n,i,te.consumedSegments,te.parameters,s),c=yield Yu(bL(e,i,r,n,this.urlSerializer,a,this.abortSignal));if(i.path==="**"&&(e.children={}),!c?.matched)throw new Ci$1(e);n=i._injector??n;let{routes:l}=yield this.getChildConfig(n,i,r),u=i._loadedInjector??n,{parameters:f,consumedSegments:h,remainingSegments:p}=c,v=this.createSnapshot(n,i,h,f,s),{segmentGroup:_,slicedSegments:x}=lx(e,h,p,l,o);if(x.length===0&&_.hasChildren()){let te=yield this.processChildren(u,l,_,v);return new $t$1(v,te)}if(l.length===0&&x.length===0)return new $t$1(v,[]);let Y=xn(i)===o,$=yield this.processSegment(u,l,_,x,Y?ee:o,true,v);return new $t$1(v,$ instanceof $t$1?[$]:[])})}getChildConfig(n,e,i){return me(this,null,function*(){if(e.children)return {routes:e.children,injector:n};if(e.loadChildren){if(e._loadedRoutes!==void 0){let o=e._loadedNgModuleFactory;return o&&!e._loadedInjector&&(e._loadedInjector=o.create(n).injector),{routes:e._loadedRoutes,injector:e._loadedInjector}}if(this.abortSignal.aborted)throw new Error(this.abortSignal.reason);if(yield Yu(hL(n,e,i,this.urlSerializer,this.abortSignal))){let o=yield this.configLoader.loadChildren(n,e);return e._loadedRoutes=o.routes,e._loadedInjector=o.injector,e._loadedNgModuleFactory=o.factory,o}throw gL()}return {routes:[],injector:n}})}};function ML(t){t.sort((n,e)=>n.value.outlet===ee?-1:e.value.outlet===ee?1:n.value.outlet.localeCompare(e.value.outlet));}function TL(t){let n=t.value.routeConfig;return n&&n.path===""}function Ux(t){let n=[],e=new Set;for(let i of t){if(!TL(i)){n.push(i);continue}let r=n.find(o=>i.value.routeConfig===o.value.routeConfig);r!==void 0?(r.children.push(...i.children),e.add(r)):n.push(i);}for(let i of e){let r=Ux(i.children);n.push(new $t$1(i.value,r));}return n.filter(i=>!e.has(i))}function kL(t){return t.data||{}}function RL(t){return t.resolve||{}}function AL(t,n,e,i,r,o,s){return ft$1(a=>me(null,null,function*(){let{state:c,tree:l}=yield IL(t,n,e,i,a.extractedUrl,r,o,s);return B(g({},a),{targetSnapshot:c,urlAfterRedirects:l})}))}function NL(t){return ft$1(n=>{let{targetSnapshot:e,guards:{canActivateChecks:i}}=n;if(!i.length)return k(n);let r=new Set(i.map(a=>a.route)),o=new Set;for(let a of r)if(!o.has(a))for(let c of zx(a))o.add(c);let s=0;return Se(o).pipe(Pi$1(a=>r.has(a)?OL(a,e,t):(a.data=Pv(a,a.parent,t).resolve,k(void 0))),lt$1(()=>s++),Yc(1),ft$1(a=>s===o.size?k(n):Le$1))})}function zx(t){let n=t.children.map(e=>zx(e)).flat();return [t,...n]}function OL(t,n,e){let i=t.routeConfig,r=t._resolve;return i?.title!==void 0&&!kx(i)&&(r[uc]=i.title),ni$1(()=>(t.data=Pv(t,t.parent,e).resolve,FL(r,t,n).pipe(oe(o=>(t._resolvedData=o,t.data=g(g({},t.data),o),null)))))}function FL(t,n,e){let i=bv(t);if(i.length===0)return k({});let r={};return Se(i).pipe(ft$1(o=>PL(t[o],n,e).pipe(ii$1(),lt$1(s=>{if(s instanceof cs$1)throw df(new Ei$1,s);r[o]=s;}))),Yc(1),oe(()=>r),Fi$1(o=>Px(o)?Le$1:Ds(o)))}function PL(t,n,e){let i=n._environmentInjector,r=ds(t,i),o=r.resolve?r.resolve(n,e):rt$1(i,()=>r(n,e));return Xr$1(o)}function dx(t){return ct$1(n=>{let e=t(n);return e?Se(e).pipe(oe(()=>n)):k(n)})}var Hv=(()=>{class t{buildTitle(e){let i,r=e.root;for(;r!==void 0;)i=this.getResolvedTitleForRoute(r)??i,r=r.children.find(o=>o.outlet===ee);return i}getResolvedTitleForRoute(e){return e.data[uc]}static \u0275fac=function(i){return new(i||t)};static \u0275prov=D({token:t,factory:()=>d($x)})}return t})(),$x=(()=>{class t extends Hv{title;constructor(e){super(),this.title=e;}updateTitle(e){let i=this.buildTitle(e);i!==void 0&&this.title.setTitle(i);}static \u0275fac=function(i){return new(i||t)(E(yC))};static \u0275prov=N({token:t,factory:t.\u0275fac,providedIn:"root"})}return t})(),dr$1=new m$1("",{factory:()=>({})}),us$1=new m$1(""),pf=(()=>{class t{componentLoaders=new WeakMap;childrenLoaders=new WeakMap;onLoadStartListener;onLoadEndListener;compiler=d(km);loadComponent(e,i){return me(this,null,function*(){if(this.componentLoaders.get(i))return this.componentLoaders.get(i);if(i._loadedComponent)return Promise.resolve(i._loadedComponent);this.onLoadStartListener&&this.onLoadStartListener(i);let r=me(this,null,function*(){try{let o=yield hx(rt$1(e,()=>i.loadComponent())),s=yield Wx(Vm(o));return this.onLoadEndListener&&this.onLoadEndListener(i),i._loadedComponent=s,s}finally{this.componentLoaders.delete(i);}});return this.componentLoaders.set(i,r),r})}loadChildren(e,i){if(this.childrenLoaders.get(i))return this.childrenLoaders.get(i);if(i._loadedRoutes)return Promise.resolve({routes:i._loadedRoutes,injector:i._loadedInjector});this.onLoadStartListener&&this.onLoadStartListener(i);let r=me(this,null,function*(){try{let o=yield Gx(i,this.compiler,e,this.onLoadEndListener);return i._loadedRoutes=o.routes,i._loadedInjector=o.injector,i._loadedNgModuleFactory=o.factory,o}finally{this.childrenLoaders.delete(i);}});return this.childrenLoaders.set(i,r),r}static \u0275fac=function(i){return new(i||t)};static \u0275prov=D({token:t,factory:t.\u0275fac})}return t})();function Gx(t,n,e,i){return me(this,null,function*(){let r=yield hx(rt$1(e,()=>t.loadChildren())),o=yield Wx(Vm(r)),s;o instanceof vd||Array.isArray(o)?s=o:s=yield n.compileModuleAsync(o),i&&i(t);let a,c,u;return Array.isArray(s)?(c=s,true):(a=s.create(e).injector,u=s,c=a.get(us$1,[],{optional:true,self:true}).flat()),{routes:c.map(Bv),injector:a,factory:u}})}function Wx(t){return me(this,null,function*(){return t})}var mf=(()=>{class t{static \u0275fac=function(i){return new(i||t)};static \u0275prov=D({token:t,factory:()=>d(LL)})}return t})(),LL=(()=>{class t{shouldProcessUrl(e){return  true}extract(e){return e}merge(e,i){return e}static \u0275fac=function(i){return new(i||t)};static \u0275prov=D({token:t,factory:t.\u0275fac})}return t})(),Uv=new m$1(""),zv=new m$1("");function qx(t,n,e){let i=t.get(zv),r=t.get(S$1);if(!r.startViewTransition||i.skipNextTransition)return i.skipNextTransition=false,new Promise(l=>setTimeout(l));let o,s=new Promise(l=>{o=l;}),a=r.startViewTransition(()=>(o(),VL(t)));a.updateCallbackDone.catch(l=>{}),a.ready.catch(l=>{}),a.finished.catch(l=>{});let{onViewTransitionCreated:c}=i;return c&&rt$1(t,()=>c({transition:a,from:n,to:e})),s}function VL(t){return new Promise(n=>{qe$1({read:()=>setTimeout(n)},{injector:t});})}var jL=()=>{},$v=new m$1(""),gf=(()=>{class t{currentNavigation=ie(null,{equal:()=>false});currentTransition=null;lastSuccessfulNavigation=ie(null);events=new b;transitionAbortWithErrorSubject=new b;configLoader=d(pf);environmentInjector=d(we);destroyRef=d(ot$1);urlSerializer=d(lr$1);rootContexts=d(Jr$1);location=d($n);inputBindingEnabled=d(fc,{optional:true})!==null;titleStrategy=d(Hv);options=d(dr$1,{optional:true})||{};paramsInheritanceStrategy=this.options.paramsInheritanceStrategy||z1;urlHandlingStrategy=d(mf);createViewTransition=d(Uv,{optional:true});navigationErrorHandler=d($v,{optional:true});navigationId=0;get hasRequestedNavigation(){return this.navigationId!==0}transitions;afterPreactivation=()=>k(void 0);rootComponentType=null;destroyed=false;constructor(){let e=r=>this.events.next(new tf(r)),i=r=>this.events.next(new nf(r));this.configLoader.onLoadEndListener=i,this.configLoader.onLoadStartListener=e,this.destroyRef.onDestroy(()=>{this.destroyed=true;});}complete(){this.transitions?.complete();}handleNavigationRequest(e){let i=++this.navigationId;le(()=>{this.transitions?.next(B(g({},e),{extractedUrl:this.urlHandlingStrategy.extract(e.rawUrl),targetSnapshot:null,targetRouterState:null,guards:{canActivateChecks:[],canDeactivateChecks:[]},guardsResult:null,id:i,routesRecognizeHandler:{},beforeActivateHandler:{}}));});}setupNavigations(e){return this.transitions=new tt$1(null),this.transitions.pipe(ue(i=>i!==null),ct$1(i=>{let r=true,o=false,s=new AbortController,a=()=>!o&&this.currentTransition?.id===i.id;return k(i).pipe(ct$1(c=>{if(this.navigationId>i.id)return this.cancelNavigationTransition(i,"",wt.SupersededByNewNavigation),Le$1;this.currentTransition=i;let l=this.lastSuccessfulNavigation();this.currentNavigation.set({id:c.id,initialUrl:c.rawUrl,extractedUrl:c.extractedUrl,targetBrowserUrl:typeof c.extras.browserUrl=="string"?this.urlSerializer.parse(c.extras.browserUrl):c.extras.browserUrl,trigger:c.source,extras:c.extras,previousNavigation:l?B(g({},l),{previousNavigation:null}):null,abort:()=>s.abort(),routesRecognizeHandler:c.routesRecognizeHandler,beforeActivateHandler:c.beforeActivateHandler});let u=!e.navigated||this.isUpdatingInternalState()||this.isUpdatedBrowserUrl(),f=c.extras.onSameUrlNavigation??e.onSameUrlNavigation;if(!u&&f!=="reload")return this.events.next(new Xn(c.id,this.urlSerializer.serialize(c.rawUrl),"",is$1.IgnoredSameUrlNavigation)),c.resolve(false),Le$1;if(this.urlHandlingStrategy.shouldProcessUrl(c.rawUrl))return k(c).pipe(ct$1(h=>(this.events.next(new cr$1(h.id,this.urlSerializer.serialize(h.extractedUrl),h.source,h.restoredState)),h.id!==this.navigationId?Le$1:Promise.resolve(h))),AL(this.environmentInjector,this.configLoader,this.rootComponentType,e.config,this.urlSerializer,this.paramsInheritanceStrategy,s.signal),lt$1(h=>{i.targetSnapshot=h.targetSnapshot,i.urlAfterRedirects=h.urlAfterRedirects,this.currentNavigation.update(p=>(p.finalUrl=h.urlAfterRedirects,p)),this.events.next(new sc);}),ct$1(h=>Se(i.routesRecognizeHandler.deferredHandle??k(void 0)).pipe(oe(()=>h))),lt$1(()=>{let h=new oc(c.id,this.urlSerializer.serialize(c.extractedUrl),this.urlSerializer.serialize(c.urlAfterRedirects),c.targetSnapshot);this.events.next(h);}));if(u&&this.urlHandlingStrategy.shouldProcessUrl(c.currentRawUrl)){let{id:h,extractedUrl:p,source:v,restoredState:_,extras:x}=c,Y=new cr$1(h,this.urlSerializer.serialize(p),v,_);this.events.next(Y);let $=Mx(this.rootComponentType,this.environmentInjector).snapshot;return this.currentTransition=i=B(g({},c),{targetSnapshot:$,urlAfterRedirects:p,extras:B(g({},x),{skipLocationChange:false,replaceUrl:false})}),this.currentNavigation.update(te=>(te.finalUrl=p,te)),k(i)}else return this.events.next(new Xn(c.id,this.urlSerializer.serialize(c.extractedUrl),"",is$1.IgnoredByUrlHandlingStrategy)),c.resolve(false),Le$1}),oe(c=>{let l=new Ku(c.id,this.urlSerializer.serialize(c.extractedUrl),this.urlSerializer.serialize(c.urlAfterRedirects),c.targetSnapshot);return this.events.next(l),this.currentTransition=i=B(g({},c),{guards:Y1(c.targetSnapshot,c.currentSnapshot,this.rootContexts)}),i}),oL(c=>this.events.next(c)),ct$1(c=>{if(i.guardsResult=c.guardsResult,c.guardsResult&&typeof c.guardsResult!="boolean")throw df(this.urlSerializer,c.guardsResult);let l=new Xu(c.id,this.urlSerializer.serialize(c.extractedUrl),this.urlSerializer.serialize(c.urlAfterRedirects),c.targetSnapshot,!!c.guardsResult);if(this.events.next(l),!a())return Le$1;if(!c.guardsResult)return this.cancelNavigationTransition(c,"",wt.GuardRejected),Le$1;if(c.guards.canActivateChecks.length===0)return k(c);let u=new Ju(c.id,this.urlSerializer.serialize(c.extractedUrl),this.urlSerializer.serialize(c.urlAfterRedirects),c.targetSnapshot);if(this.events.next(u),!a())return Le$1;let f=false;return k(c).pipe(NL(this.paramsInheritanceStrategy),lt$1({next:()=>{f=true;let h=new ef(c.id,this.urlSerializer.serialize(c.extractedUrl),this.urlSerializer.serialize(c.urlAfterRedirects),c.targetSnapshot);this.events.next(h);},complete:()=>{f||this.cancelNavigationTransition(c,"",wt.NoDataFromResolver);}}))}),dx(c=>{let l=f=>{let h=[];if(f.routeConfig?._loadedComponent)f.component=f.routeConfig?._loadedComponent;else if(f.routeConfig?.loadComponent){let p=f._environmentInjector;h.push(this.configLoader.loadComponent(p,f.routeConfig).then(v=>{f.component=v;}));}for(let p of f.children)h.push(...l(p));return h},u=l(c.targetSnapshot.root);return u.length===0?k(c):Se(Promise.all(u).then(()=>c))}),ct$1(c=>{let l=$1(e.routeReuseStrategy,c.targetSnapshot,c.currentRouterState);return this.currentTransition=i=c=B(g({},c),{targetRouterState:l}),this.currentNavigation.update(u=>(u.targetRouterState=l,u)),k(c)}),dx(()=>this.afterPreactivation()),ct$1(()=>{let{currentSnapshot:c,targetSnapshot:l}=i,u=this.createViewTransition?.(this.environmentInjector,c.root,l.root);return u?Se(u).pipe(oe(()=>i)):k(i)}),ze$1(1),ct$1(c=>{r=false,this.events.next(new os$1);let l=i.beforeActivateHandler.deferredHandle;return l?Se(l.then(()=>c)):k(c)}),lt$1(c=>{new Tv(e.routeReuseStrategy,i.targetRouterState,i.currentRouterState,l=>this.events.next(l),this.inputBindingEnabled).activate(this.rootContexts),a()&&(o=true,this.currentNavigation.update(l=>(l.abort=jL,l)),this.lastSuccessfulNavigation.set(le(this.currentNavigation)),this.events.next(new Wt$1(c.id,this.urlSerializer.serialize(c.extractedUrl),this.urlSerializer.serialize(c.urlAfterRedirects))),this.titleStrategy?.updateTitle(c.targetRouterState.snapshot),c.resolve(true));}),ge$1(Lx(s.signal).pipe(ue(()=>!o&&r),lt$1(()=>{this.cancelNavigationTransition(i,s.signal.reason+"",wt.Aborted);}))),lt$1({complete:()=>{o=true;}}),ge$1(this.transitionAbortWithErrorSubject.pipe(lt$1(c=>{throw c}))),Li$1(()=>{s.abort(),o||this.cancelNavigationTransition(i,"",wt.SupersededByNewNavigation),this.currentTransition?.id===i.id&&(this.currentNavigation.set(null),this.currentTransition=null);}),Fi$1(c=>{if(o=true,this.destroyed)return i.resolve(false),Le$1;if(Fx(c))this.events.next(new tn$1(i.id,this.urlSerializer.serialize(i.extractedUrl),c.message,c.cancellationCode)),q1(c)?this.events.next(new ss$1(c.url,c.navigationBehaviorOptions)):i.resolve(false);else {let l=new Kr$1(i.id,this.urlSerializer.serialize(i.extractedUrl),c,i.targetSnapshot??void 0);try{let u=rt$1(this.environmentInjector,()=>this.navigationErrorHandler?.(l));if(u instanceof cs$1){let{message:f,cancellationCode:h}=df(this.urlSerializer,u);this.events.next(new tn$1(i.id,this.urlSerializer.serialize(i.extractedUrl),f,h)),this.events.next(new ss$1(u.redirectTo,u.navigationBehaviorOptions));}else throw this.events.next(l),c}catch(u){this.options.resolveNavigationPromiseOnError?i.resolve(false):i.reject(u);}}return Le$1}))}))}cancelNavigationTransition(e,i,r){let o=new tn$1(e.id,this.urlSerializer.serialize(e.extractedUrl),i,r);this.events.next(o),e.resolve(false);}isUpdatingInternalState(){return this.currentTransition?.extractedUrl.toString()!==this.currentTransition?.currentUrlTree.toString()}isUpdatedBrowserUrl(){let e=this.urlHandlingStrategy.extract(this.urlSerializer.parse(this.location.path(true))),i=le(this.currentNavigation),r=i?.targetBrowserUrl??i?.extractedUrl;return e.toString()!==r?.toString()&&!i?.extras.skipLocationChange}static \u0275fac=function(i){return new(i||t)};static \u0275prov=D({token:t,factory:t.\u0275fac})}return t})();function BL(t){return t!==ts$1}var Yx=new m$1("");var Zx=(()=>{class t{static \u0275fac=function(i){return new(i||t)};static \u0275prov=D({token:t,factory:()=>d(HL)})}return t})(),ff=class{shouldDetach(n){return  false}store(n,e){}shouldAttach(n){return  false}retrieve(n){return null}shouldReuseRoute(n,e){return n.routeConfig===e.routeConfig}shouldDestroyInjector(n){return  true}},HL=(()=>{class t extends ff{static \u0275fac=function(i){return new(i||t)};static \u0275prov=D({token:t,factory:t.\u0275fac})}return t})(),vf=(()=>{class t{urlSerializer=d(lr$1);options=d(dr$1,{optional:true})||{};canceledNavigationResolution=this.options.canceledNavigationResolution||"replace";location=d($n);urlHandlingStrategy=d(mf);urlUpdateStrategy=this.options.urlUpdateStrategy||"deferred";currentUrlTree=new Mt;getCurrentUrlTree(){return this.currentUrlTree}rawUrlTree=this.currentUrlTree;getRawUrlTree(){return this.rawUrlTree}createBrowserPath({finalUrl:e,initialUrl:i,targetBrowserUrl:r}){let o=e!==void 0?this.urlHandlingStrategy.merge(e,i):i,s=r??o;return s instanceof Mt?this.urlSerializer.serialize(s):s}routerUrlState(e){return e?.targetBrowserUrl===void 0||e?.finalUrl===void 0?{}:{\u0275routerUrl:this.urlSerializer.serialize(e.finalUrl)}}commitTransition({targetRouterState:e,finalUrl:i,initialUrl:r}){i&&e?(this.currentUrlTree=i,this.rawUrlTree=this.urlHandlingStrategy.merge(i,r),this.routerState=e):this.rawUrlTree=r;}routerState=Mx(null,d(we));getRouterState(){return this.routerState}_stateMemento=this.createStateMemento();get stateMemento(){return this._stateMemento}updateStateMemento(){this._stateMemento=this.createStateMemento();}createStateMemento(){return {rawUrlTree:this.rawUrlTree,currentUrlTree:this.currentUrlTree,routerState:this.routerState}}restoredState(){return this.location.getState()}static \u0275fac=function(i){return new(i||t)};static \u0275prov=D({token:t,factory:()=>d(UL)})}return t})(),UL=(()=>{class t extends vf{currentPageId=0;lastSuccessfulId=-1;get browserPageId(){return this.canceledNavigationResolution!=="computed"?this.currentPageId:this.restoredState()?.\u0275routerPageId??this.currentPageId}registerNonRouterCurrentEntryChangeListener(e){return this.location.subscribe(i=>{i.type==="popstate"&&setTimeout(()=>{e(i.url,i.state,"popstate",{replaceUrl:true});});})}handleRouterEvent(e,i){e instanceof cr$1?this.updateStateMemento():e instanceof Xn?this.commitTransition(i):e instanceof oc?this.urlUpdateStrategy==="eager"&&(i.extras.skipLocationChange||this.setBrowserUrl(this.createBrowserPath(i),i)):e instanceof os$1?(this.commitTransition(i),this.urlUpdateStrategy==="deferred"&&!i.extras.skipLocationChange&&this.setBrowserUrl(this.createBrowserPath(i),i)):e instanceof tn$1&&!Sx(e)?this.restoreHistory(i):e instanceof Kr$1?this.restoreHistory(i,true):e instanceof Wt$1&&(this.lastSuccessfulId=e.id,this.currentPageId=this.browserPageId);}setBrowserUrl(e,i){let{extras:r,id:o}=i,{replaceUrl:s,state:a}=r;if(this.location.isCurrentPathEqualTo(e)||s){let c=this.browserPageId,l=g(g({},a),this.generateNgRouterState(o,c,i));this.location.replaceState(e,"",l);}else {let c=g(g({},a),this.generateNgRouterState(o,this.browserPageId+1,i));this.location.go(e,"",c);}}restoreHistory(e,i=false){if(this.canceledNavigationResolution==="computed"){let r=this.browserPageId,o=this.currentPageId-r;o!==0?this.location.historyGo(o):this.getCurrentUrlTree()===e.finalUrl&&o===0&&(this.resetInternalState(e),this.resetUrlToCurrentUrlTree());}else this.canceledNavigationResolution==="replace"&&(i&&this.resetInternalState(e),this.resetUrlToCurrentUrlTree());}resetInternalState({finalUrl:e}){this.routerState=this.stateMemento.routerState,this.currentUrlTree=this.stateMemento.currentUrlTree,this.rawUrlTree=this.urlHandlingStrategy.merge(this.currentUrlTree,e??this.rawUrlTree);}resetUrlToCurrentUrlTree(){this.location.replaceState(this.urlSerializer.serialize(this.getRawUrlTree()),"",this.generateNgRouterState(this.lastSuccessfulId,this.currentPageId));}generateNgRouterState(e,i,r){return this.canceledNavigationResolution==="computed"?g({navigationId:e,\u0275routerPageId:i},this.routerUrlState(r)):g({navigationId:e},this.routerUrlState(r))}static \u0275fac=function(i){return new(i||t)};static \u0275prov=D({token:t,factory:t.\u0275fac})}return t})();function _f(t,n){t.events.pipe(ue(e=>e instanceof Wt$1||e instanceof tn$1||e instanceof Kr$1||e instanceof Xn),oe(e=>e instanceof Wt$1||e instanceof Xn?0:(e instanceof tn$1?e.code===wt.Redirect||e.code===wt.SupersededByNewNavigation:false)?2:1),ue(e=>e!==2),ze$1(1)).subscribe(()=>{n();});}var In=(()=>{class t{get currentUrlTree(){return this.stateManager.getCurrentUrlTree()}get rawUrlTree(){return this.stateManager.getRawUrlTree()}disposed=false;nonRouterCurrentEntryChangeSubscription;console=d(bd);stateManager=d(vf);options=d(dr$1,{optional:true})||{};pendingTasks=d(dn);urlUpdateStrategy=this.options.urlUpdateStrategy||"deferred";navigationTransitions=d(gf);urlSerializer=d(lr$1);location=d($n);urlHandlingStrategy=d(mf);injector=d(we);_events=new b;get events(){return this._events}get routerState(){return this.stateManager.getRouterState()}navigated=false;routeReuseStrategy=d(Zx);injectorCleanup=d(Yx,{optional:true});onSameUrlNavigation=this.options.onSameUrlNavigation||"ignore";config=d(us$1,{optional:true})?.flat()??[];componentInputBindingEnabled=!!d(fc,{optional:true});currentNavigation=this.navigationTransitions.currentNavigation.asReadonly();constructor(){this.resetConfig(this.config),this.navigationTransitions.setupNavigations(this).subscribe({error:e=>{}}),this.subscribeToNavigationEvents();}eventsSubscription=new de;subscribeToNavigationEvents(){let e=this.navigationTransitions.events.subscribe(i=>{try{let r=this.navigationTransitions.currentTransition,o=le(this.navigationTransitions.currentNavigation);if(r!==null&&o!==null){if(this.stateManager.handleRouterEvent(i,o),i instanceof tn$1&&i.code!==wt.Redirect&&i.code!==wt.SupersededByNewNavigation)this.navigated=!0;else if(i instanceof Wt$1)this.navigated=!0,this.injectorCleanup?.(this.routeReuseStrategy,this.routerState,this.config);else if(i instanceof ss$1){let s=i.navigationBehaviorOptions,a=this.urlHandlingStrategy.merge(i.url,r.currentRawUrl),c=g({scroll:r.extras.scroll,browserUrl:r.extras.browserUrl,info:r.extras.info,skipLocationChange:r.extras.skipLocationChange,replaceUrl:r.extras.replaceUrl||this.urlUpdateStrategy==="eager"||BL(r.source)},s);this.scheduleNavigation(a,ts$1,null,c,{resolve:r.resolve,reject:r.reject,promise:r.promise});}}H1(i)&&this._events.next(i);}catch(r){this.navigationTransitions.transitionAbortWithErrorSubject.next(r);}});this.eventsSubscription.add(e);}resetRootComponentType(e){this.routerState.root.component=e,this.navigationTransitions.rootComponentType=e;}initialNavigation(){this.setUpLocationChangeListener(),this.navigationTransitions.hasRequestedNavigation||this.navigateToSyncWithBrowser(this.location.path(true),ts$1,this.stateManager.restoredState(),{replaceUrl:true});}setUpLocationChangeListener(){this.nonRouterCurrentEntryChangeSubscription??=this.stateManager.registerNonRouterCurrentEntryChangeListener((e,i,r,o)=>{this.navigateToSyncWithBrowser(e,r,i,o);});}navigateToSyncWithBrowser(e,i,r,o){let s=r?.navigationId?r:null,a=r?.\u0275routerUrl??e;if(r?.\u0275routerUrl&&(o=B(g({},o),{browserUrl:e})),r){let l=g({},r);delete l.navigationId,delete l.\u0275routerPageId,delete l.\u0275routerUrl,Object.keys(l).length!==0&&(o.state=l);}let c=this.parseUrl(a);this.scheduleNavigation(c,i,s,o).catch(l=>{this.disposed||this.injector.get(kt$1)(l);});}get url(){return this.serializeUrl(this.currentUrlTree)}getCurrentNavigation(){return le(this.navigationTransitions.currentNavigation)}get lastSuccessfulNavigation(){return this.navigationTransitions.lastSuccessfulNavigation}resetConfig(e){this.config=e.map(Bv),this.navigated=false;}ngOnDestroy(){this.dispose();}dispose(){this._events.unsubscribe(),this.navigationTransitions.complete(),this.nonRouterCurrentEntryChangeSubscription?.unsubscribe(),this.nonRouterCurrentEntryChangeSubscription=void 0,this.disposed=true,this.eventsSubscription.unsubscribe();}createUrlTree(e,i={}){let{relativeTo:r,queryParams:o,fragment:s,queryParamsHandling:a,preserveFragment:c}=i,l=c?this.currentUrlTree.fragment:s,u=null;switch(a??this.options.defaultQueryParamsHandling){case "merge":u=g(g({},this.currentUrlTree.queryParams),o);break;case "preserve":u=this.currentUrlTree.queryParams;break;default:u=o||null;}u!==null&&(u=this.removeEmptyProps(u));let f;try{let h=r?r.snapshot:this.routerState.snapshot.root;f=Cx(h);}catch(h){(typeof e[0]!="string"||e[0][0]!=="/")&&(e=[]),f=this.currentUrlTree.root;}return Ex(f,e,u,l??null,this.urlSerializer)}navigateByUrl(e,i={skipLocationChange:false}){let r=ar$1(e)?e:this.parseUrl(e),o=this.urlHandlingStrategy.merge(r,this.rawUrlTree);return this.scheduleNavigation(o,ts$1,null,i)}navigate(e,i={skipLocationChange:false}){return zL(e),this.navigateByUrl(this.createUrlTree(e,i),i)}serializeUrl(e){return this.urlSerializer.serialize(e)}parseUrl(e){try{return this.urlSerializer.parse(e)}catch(i){return this.console.warn(on$1(4018,false)),this.urlSerializer.parse("/")}}isActive(e,i){let r;if(i===true?r=g({},Ov):i===false?r=g({},ic):r=g(g({},ic),i),ar$1(e))return Dv(this.currentUrlTree,e,r);let o=this.parseUrl(e);return Dv(this.currentUrlTree,o,r)}removeEmptyProps(e){return Object.entries(e).reduce((i,[r,o])=>(o!=null&&(i[r]=o),i),{})}scheduleNavigation(e,i,r,o,s){if(this.disposed)return Promise.resolve(false);let a,c,l;s?(a=s.resolve,c=s.reject,l=s.promise):l=new Promise((f,h)=>{a=f,c=h;});let u=this.pendingTasks.add();return _f(this,()=>{queueMicrotask(()=>this.pendingTasks.remove(u));}),this.navigationTransitions.handleNavigationRequest({source:i,restoredState:r,currentUrlTree:this.currentUrlTree,currentRawUrl:this.currentUrlTree,rawUrl:e,extras:o,resolve:a,reject:c,promise:l,currentSnapshot:this.routerState.snapshot,currentRouterState:this.routerState}),l.catch(Promise.reject.bind(Promise))}static \u0275fac=function(i){return new(i||t)};static \u0275prov=D({token:t,factory:t.\u0275fac})}return t})();function zL(t){for(let n=0;n<t.length;n++)if(t[n]==null)throw new y(4008,false)}var $L=(()=>{class t{router=d(In);stateManager=d(vf);fragment=ie("");queryParams=ie({});path=ie("");serializer=d(lr$1);constructor(){this.updateState(),this.router.events?.subscribe(e=>{e instanceof Wt$1&&this.updateState();});}updateState(){let{fragment:e,root:i,queryParams:r}=this.stateManager.getCurrentUrlTree();this.fragment.set(e),this.queryParams.set(r),this.path.set(this.serializer.serialize(new Mt(i)));}static \u0275fac=function(i){return new(i||t)};static \u0275prov=D({token:t,factory:t.\u0275fac})}return t})(),yf=(()=>{class t{router;route;tabIndexAttribute;renderer;el;locationStrategy;hrefAttributeValue=d(new zn("href"),{optional:true});reactiveHref=Rm(()=>this.isAnchorElement?this.computeHref(this._urlTree()):this.hrefAttributeValue);get href(){return le(this.reactiveHref)}set href(e){this.reactiveHref.set(e);}set target(e){this._target.set(e);}get target(){return le(this._target)}_target=ie(void 0);set queryParams(e){this._queryParams.set(e);}get queryParams(){return le(this._queryParams)}_queryParams=ie(void 0,{equal:()=>false});set fragment(e){this._fragment.set(e);}get fragment(){return le(this._fragment)}_fragment=ie(void 0);set queryParamsHandling(e){this._queryParamsHandling.set(e);}get queryParamsHandling(){return le(this._queryParamsHandling)}_queryParamsHandling=ie(void 0);set state(e){this._state.set(e);}get state(){return le(this._state)}_state=ie(void 0,{equal:()=>false});set info(e){this._info.set(e);}get info(){return le(this._info)}_info=ie(void 0,{equal:()=>false});set relativeTo(e){this._relativeTo.set(e);}get relativeTo(){return le(this._relativeTo)}_relativeTo=ie(void 0);set preserveFragment(e){this._preserveFragment.set(e);}get preserveFragment(){return le(this._preserveFragment)}_preserveFragment=ie(false);set skipLocationChange(e){this._skipLocationChange.set(e);}get skipLocationChange(){return le(this._skipLocationChange)}_skipLocationChange=ie(false);set replaceUrl(e){this._replaceUrl.set(e);}get replaceUrl(){return le(this._replaceUrl)}_replaceUrl=ie(false);browserUrl=Po(void 0);isAnchorElement;onChanges=new b;applicationErrorHandler=d(kt$1);options=d(dr$1,{optional:true});reactiveRouterState=d($L);constructor(e,i,r,o,s,a){this.router=e,this.route=i,this.tabIndexAttribute=r,this.renderer=o,this.el=s,this.locationStrategy=a;let c=s.nativeElement.tagName?.toLowerCase();this.isAnchorElement=c==="a"||c==="area"||!!(typeof customElements=="object"&&customElements.get(c)?.observedAttributes?.includes?.("href"));}setTabIndexIfNotOnNativeEl(e){this.tabIndexAttribute!=null||this.isAnchorElement||this.applyAttributeValue("tabindex",e);}ngOnChanges(e){this.onChanges.next(this);}routerLinkInput=ie(null);set routerLink(e){e==null?(this.routerLinkInput.set(null),this.setTabIndexIfNotOnNativeEl(null)):(ar$1(e)?this.routerLinkInput.set(e):this.routerLinkInput.set(Array.isArray(e)?e:[e]),this.setTabIndexIfNotOnNativeEl("0"));}onClick(e,i,r,o,s){let a=this._urlTree();if(a===null||this.isAnchorElement&&(e!==0||i||r||o||s||typeof this.target=="string"&&this.target!="_self"))return  true;let c=this.browserUrl(),l=g({skipLocationChange:this.skipLocationChange,replaceUrl:this.replaceUrl,state:this.state,info:this.info},c!==void 0&&{browserUrl:c});return this.router.navigateByUrl(a,l)?.catch(u=>{this.applicationErrorHandler(u);}),!this.isAnchorElement}ngOnDestroy(){}applyAttributeValue(e,i){let r=this.renderer,o=this.el.nativeElement;i!==null?r.setAttribute(o,e,i):r.removeAttribute(o,e);}_urlTree=bt(()=>{this.reactiveRouterState.path(),this._preserveFragment()&&this.reactiveRouterState.fragment();let e=r=>r==="preserve"||r==="merge";(e(this._queryParamsHandling())||e(this.options?.defaultQueryParamsHandling))&&this.reactiveRouterState.queryParams();let i=this.routerLinkInput();return i===null||!this.router.createUrlTree?null:ar$1(i)?i:this.router.createUrlTree(i,{relativeTo:this._relativeTo()!==void 0?this._relativeTo():this.route,queryParams:this._queryParams(),fragment:this._fragment(),queryParamsHandling:this._queryParamsHandling(),preserveFragment:this._preserveFragment()})},{equal:(e,i)=>this.computeHref(e)===this.computeHref(i)});get urlTree(){return le(this._urlTree)}computeHref(e){return e!==null&&this.locationStrategy?this.locationStrategy?.prepareExternalUrl(this.router.serializeUrl(e))??"":null}static \u0275fac=function(i){return new(i||t)(O(In),O(xi$1),ta("tabindex"),O(_e),O(T),O(yn))};static \u0275dir=C({type:t,selectors:[["","routerLink",""]],hostVars:2,hostBindings:function(i,r){i&1&&pe$1("click",function(s){return r.onClick(s.button,s.ctrlKey,s.shiftKey,s.altKey,s.metaKey)}),i&2&&K("href",r.reactiveHref(),$p)("target",r._target());},inputs:{target:"target",queryParams:"queryParams",fragment:"fragment",queryParamsHandling:"queryParamsHandling",state:"state",info:"info",relativeTo:"relativeTo",preserveFragment:[2,"preserveFragment","preserveFragment",z$1],skipLocationChange:[2,"skipLocationChange","skipLocationChange",z$1],replaceUrl:[2,"replaceUrl","replaceUrl",z$1],browserUrl:[1,"browserUrl"],routerLink:"routerLink"},features:[ke$1]})}return t})(),GL=(()=>{class t{router;element;renderer;cdr;links;classes=[];routerEventsSubscription;linkInputChangesSubscription;_isActive=false;get isActive(){return this._isActive}routerLinkActiveOptions={exact:false};ariaCurrentWhenActive;isActiveChange=new U$1;link=d(yf,{optional:true});constructor(e,i,r,o){this.router=e,this.element=i,this.renderer=r,this.cdr=o,this.routerEventsSubscription=e.events.subscribe(s=>{s instanceof Wt$1&&this.update();});}ngAfterContentInit(){k(this.links.changes,k(null)).pipe(kn()).subscribe(e=>{this.update(),this.subscribeToEachLinkOnChanges();});}subscribeToEachLinkOnChanges(){this.linkInputChangesSubscription?.unsubscribe();let e=[...this.links.toArray(),this.link].filter(i=>!!i).map(i=>i.onChanges);this.linkInputChangesSubscription=Se(e).pipe(kn()).subscribe(i=>{this._isActive!==this.isLinkActive(this.router)(i)&&this.update();});}set routerLinkActive(e){let i=Array.isArray(e)?e:e.split(" ");this.classes=i.filter(r=>!!r);}ngOnChanges(e){this.update();}ngOnDestroy(){this.routerEventsSubscription.unsubscribe(),this.linkInputChangesSubscription?.unsubscribe();}update(){!this.links||!this.router.navigated||queueMicrotask(()=>{let e=this.hasActiveLinks();this.classes.forEach(i=>{e?this.renderer.addClass(this.element.nativeElement,i):this.renderer.removeClass(this.element.nativeElement,i);}),e&&this.ariaCurrentWhenActive!==void 0?this.renderer.setAttribute(this.element.nativeElement,"aria-current",this.ariaCurrentWhenActive.toString()):this.renderer.removeAttribute(this.element.nativeElement,"aria-current"),this._isActive!==e&&(this._isActive=e,this.cdr.markForCheck(),this.isActiveChange.emit(e));});}isLinkActive(e){let i=WL(this.routerLinkActiveOptions)?this.routerLinkActiveOptions:this.routerLinkActiveOptions.exact??false?g({},Ov):g({},ic);return r=>{let o=r.urlTree;return o?le(Fv(o,e,i)):false}}hasActiveLinks(){let e=this.isLinkActive(this.router);return this.link&&e(this.link)||this.links.some(e)}static \u0275fac=function(i){return new(i||t)(O(In),O(T),O(_e),O(Ie$1))};static \u0275dir=C({type:t,selectors:[["","routerLinkActive",""]],contentQueries:function(i,r,o){if(i&1&&Nt(o,yf,5),i&2){let s;W$1(s=q())&&(r.links=s);}},inputs:{routerLinkActiveOptions:"routerLinkActiveOptions",ariaCurrentWhenActive:"ariaCurrentWhenActive",routerLinkActive:"routerLinkActive"},outputs:{isActiveChange:"isActiveChange"},exportAs:["routerLinkActive"],features:[ke$1]})}return t})();function WL(t){let n=t;return !!(n.paths||n.matrixParams||n.queryParams||n.fragment)}var pc=class{};var Qx=(()=>{class t{router;injector;preloadingStrategy;loader;subscription;constructor(e,i,r,o){this.router=e,this.injector=i,this.preloadingStrategy=r,this.loader=o;}setUpPreloading(){this.subscription=this.router.events.pipe(ue(e=>e instanceof Wt$1),Pi$1(()=>this.preload())).subscribe(()=>{});}preload(){return this.processRoutes(this.injector,this.router.config)}ngOnDestroy(){this.subscription?.unsubscribe();}processRoutes(e,i){let r=[];for(let o of i){o.providers&&!o._injector&&(o._injector=No(o.providers,e,""));let s=o._injector??e;o._loadedNgModuleFactory&&!o._loadedInjector&&(o._loadedInjector=o._loadedNgModuleFactory.create(s).injector);let a=o._loadedInjector??s;(o.loadChildren&&!o._loadedRoutes&&o.canLoad===void 0||o.loadComponent&&!o._loadedComponent)&&r.push(this.preloadConfig(s,o)),(o.children||o._loadedRoutes)&&r.push(this.processRoutes(a,o.children??o._loadedRoutes));}return Se(r).pipe(kn())}preloadConfig(e,i){return this.preloadingStrategy.preload(i,()=>{if(e.destroyed)return k(null);let r;i.loadChildren&&i.canLoad===void 0?r=Se(this.loader.loadChildren(e,i)):r=k(null);let o=r.pipe(ft$1(s=>s===null?k(void 0):(i._loadedRoutes=s.routes,i._loadedInjector=s.injector,i._loadedNgModuleFactory=s.factory,this.processRoutes(s.injector??e,s.routes))));if(i.loadComponent&&!i._loadedComponent){let s=this.loader.loadComponent(e,i);return Se([o,s]).pipe(kn())}else return o})}static \u0275fac=function(i){return new(i||t)(E(In),E(we),E(pc),E(pf))};static \u0275prov=N({token:t,factory:t.\u0275fac,providedIn:"root"})}return t})(),Kx=new m$1(""),qL=(()=>{class t{options;routerEventsSubscription;scrollEventsSubscription;lastId=0;lastSource=ts$1;restoredId=0;store={};isHydrating=d(Lp,{optional:true})??false;urlSerializer=d(lr$1);zone=d(w);viewportScroller=d(Xm);transitions=d(gf);constructor(e){this.options=e,this.options.scrollPositionRestoration||="disabled",this.options.anchorScrolling||="disabled",this.isHydrating&&d(ut$1).whenStable().then(()=>{this.isHydrating=false;});}init(){this.options.scrollPositionRestoration!=="disabled"&&this.viewportScroller.setHistoryScrollRestoration("manual"),this.routerEventsSubscription=this.createScrollEvents(),this.scrollEventsSubscription=this.consumeScrollEvents();}createScrollEvents(){return this.transitions.events.subscribe(e=>{e instanceof cr$1?(this.store[this.lastId]=this.viewportScroller.getScrollPosition(),this.lastSource=e.navigationTrigger,this.restoredId=e.restoredState?e.restoredState.navigationId:0):e instanceof Wt$1?(this.lastId=e.id,this.scheduleScrollEvent(e,this.urlSerializer.parse(e.urlAfterRedirects).fragment)):e instanceof Xn&&e.code===is$1.IgnoredSameUrlNavigation&&(this.lastSource=void 0,this.restoredId=0,this.scheduleScrollEvent(e,this.urlSerializer.parse(e.url).fragment));})}consumeScrollEvents(){return this.transitions.events.subscribe(e=>{if(!(e instanceof rs$1)||e.scrollBehavior==="manual")return;let i={behavior:"instant"};e.position?this.options.scrollPositionRestoration==="top"?this.viewportScroller.scrollToPosition([0,0],i):this.options.scrollPositionRestoration==="enabled"&&this.viewportScroller.scrollToPosition(e.position,i):e.anchor&&this.options.anchorScrolling==="enabled"?this.viewportScroller.scrollToAnchor(e.anchor):this.options.scrollPositionRestoration!=="disabled"&&this.viewportScroller.scrollToPosition([0,0]);})}scheduleScrollEvent(e,i){if(this.isHydrating)return;let r=le(this.transitions.currentNavigation)?.extras.scroll;this.zone.runOutsideAngular(()=>me(this,null,function*(){yield new Promise(o=>{setTimeout(o),typeof requestAnimationFrame<"u"&&requestAnimationFrame(o);}),this.zone.run(()=>{this.transitions.events.next(new rs$1(e,this.lastSource==="popstate"?this.store[this.restoredId]:null,i,r));});}));}ngOnDestroy(){this.routerEventsSubscription?.unsubscribe(),this.scrollEventsSubscription?.unsubscribe();}static \u0275fac=function(i){aa();};static \u0275prov=N({token:t,factory:t.\u0275fac})}return t})();function YL(){return d(In).routerState.root}function mc(t,n){return {\u0275kind:t,\u0275providers:n}}function ZL(){let t=d(R);return n=>{let e=t.get(ut$1);if(n!==e.components[0])return;let i=t.get(In),r=t.get(Xx);t.get(Wv)===1&&i.initialNavigation(),t.get(tI,null,{optional:true})?.setUpPreloading(),t.get(Kx,null,{optional:true})?.init(),i.resetRootComponentType(e.componentTypes[0]),r.closed||(r.next(),r.complete(),r.unsubscribe());}}var Xx=new m$1("",{factory:()=>new b}),Wv=new m$1("",{factory:()=>1});function Jx(){let t=[{provide:rd,useValue:true},{provide:Wv,useValue:0},_d(()=>{let n=d(R);return n.get($m,Promise.resolve()).then(()=>new Promise(i=>{let r=n.get(In),o=n.get(Xx);_f(r,()=>{i(true);}),n.get(gf).afterPreactivation=()=>(i(true),o.closed?k(void 0):o),r.initialNavigation();}))})];return mc(2,t)}function eI(){let t=[_d(()=>{d(In).setUpLocationChangeListener();}),{provide:Wv,useValue:2}];return mc(3,t)}var tI=new m$1("");function nI(t){return mc(0,[{provide:tI,useExisting:Qx},{provide:pc,useExisting:t}])}function iI(t={}){return mc(8,[{provide:fc,useFactory:()=>new Ax(t)}])}function rI(t){Jt$1("NgRouterViewTransitions");let n=[{provide:Uv,useValue:qx},{provide:zv,useValue:g({skipNextTransition:false},t)}];return mc(9,n)}var oI=[$n,{provide:lr$1,useClass:Ei$1},In,Jr$1,{provide:xi$1,useFactory:YL},pf],QL=(()=>{class t{constructor(){}static forRoot(e,i){return {ngModule:t,providers:[oI,[],{provide:us$1,multi:true,useValue:e},[],i?.errorHandler?{provide:$v,useValue:i.errorHandler}:[],{provide:dr$1,useValue:i||{}},i?.useHash?XL():JL(),KL(),i?.preloadingStrategy?nI(i.preloadingStrategy).\u0275providers:[],i?.initialNavigation?eV(i):[],i?.bindToComponentInputs?iI(typeof i.bindToComponentInputs=="object"?i.bindToComponentInputs:{}).\u0275providers:[],i?.enableViewTransitions?rI().\u0275providers:[],tV()]}}static forChild(e){return {ngModule:t,providers:[{provide:us$1,multi:true,useValue:e}]}}static \u0275fac=function(i){return new(i||t)};static \u0275mod=M({type:t});static \u0275inj=I({})}return t})();function KL(){return {provide:Kx,useFactory:()=>{let t=d(Xm),n=d(dr$1);return n.scrollOffset&&t.setOffset(n.scrollOffset),new qL(n)}}}function XL(){return {provide:yn,useClass:qm}}function JL(){return {provide:yn,useClass:Rd}}function eV(t){return [t.initialNavigation==="disabled"?eI().\u0275providers:[],t.initialNavigation==="enabledBlocking"?Jx().\u0275providers:[]]}var Gv=new m$1("");function tV(){return [{provide:Gv,useFactory:ZL},{provide:ua,multi:true,useExisting:Gv}]}
var m=(()=>{class o{constructor(t){this.snackBar=t,this.langage="fr_FR",this.t={},this.notifications=[{titre:"FGP on the road",soustitre:"Le projet avance",description:"La gestion des collections est pr\xEAte (reste leur administration un peu amicau), le site doit s'enrichir de contenus et les infrastructures sont pr\xEAtes",lien:"http://fonds-gp.org"}],console.log("initialisation du service de notifications"),this.getLangue(this.langage);}openSnackBar(t,e){this.snackBar.open(t,e,{duration:2e3});}getLangue(t){return me(this,null,function*(){console.log("Appel des donn\xE9es"),this.langage!=t&&(this.langage=t);try{let e=yield fetch(`/assets/langues/${t}/l.json`);this.t=yield e.json();}catch(e){console.error("Erreur chargement langue",e);}console.log(this.t);})}static{this.\u0275fac=function(e){return new(e||o)(E(XF))};}static{this.\u0275prov=N({token:o,factory:o.\u0275fac,providedIn:"root"});}}return o})();var s={production:true,apiUrl:"https://api.archives-en-commun.org/api",source:"1"};var p=(()=>{class o{constructor(){this.statut=0;}static{this.\u0275fac=function(e){return new(e||o)};}static{this.\u0275prov=N({token:o,factory:o.\u0275fac,providedIn:"root"});}}return o})();var U=(()=>{class o{constructor(t,e,l,f){this.http=t,this.router=e,this.notService=l,this.tokenServ=f,this.auth=false,this.restoreSession();}restoreSession(){let t=sessionStorage.getItem("token"),e=sessionStorage.getItem("userAuth");t&&e&&(this.auth=true,this.tokenServ.token=t,this.userAuth=JSON.parse(e),this.tokenServ.statut=this.userAuth.statut??1);}saveSession(){sessionStorage.setItem("auth","true"),sessionStorage.setItem("token",this.tokenServ.token??""),sessionStorage.setItem("userAuth",JSON.stringify(this.userAuth));}clearSession(){sessionStorage.removeItem("auth"),sessionStorage.removeItem("token"),sessionStorage.removeItem("userAuth");}authUser(t){this.http.post(`${s.apiUrl}/auth/login`,{compte:t.compte,mot_de_passe:t.mdp}).subscribe({next:e=>{e?.token?(this.tokenServ.token=e.token,this.userAuth={compte:t.compte,email:t.email,statut:1},this.tokenServ.statut=this.userAuth.statut??1,this.connexion(e.token),this.router.navigateByUrl("/intranet"),this.notService.openSnackBar("Bienvenue "+t.email,"connexion")):(this.tokenServ.token=void 0,console.log("Echec de la connexion"));},error:e=>console.log(e),complete:()=>console.log("Identification r\xE9ussie")});}authLocalUser(t){this.http.post(`${s.apiUrl}/auth/login`,{compte:t.compte,mot_de_passe:t.mdp}).subscribe({next:e=>{if(!e?.token){this.notService.openSnackBar("Erreur dans les param\xE8tres de connexion","Connexion");return}this.tokenServ.token=e.token,this.userAuth={compte:t.compte,email:t.email,statut:1},this.tokenServ.statut=this.userAuth.statut??1,this.connexion(e.token);},error:e=>this.notService.openSnackBar("Erreur dans les param\xE8tres de connexion","Connexion"),complete:()=>{this.router.navigateByUrl("/intranet"),this.notService.openSnackBar("Bienvenue "+t.email,"connexion");}});}deconnexion(){this.auth=false,this.tokenServ.token=void 0,this.tokenServ.statut=0,this.clearSession(),this.router.navigateByUrl("/");}connexion(t){this.auth=true,t&&(this.tokenServ.token=t),this.saveSession();}static{this.\u0275fac=function(e){return new(e||o)(E(Gd),E(In),E(m),E(p))};}static{this.\u0275prov=N({token:o,factory:o.\u0275fac,providedIn:"root"});}}return o})();
var S=(function(i){return i[i.State=0]="State",i[i.Transition=1]="Transition",i[i.Sequence=2]="Sequence",i[i.Group=3]="Group",i[i.Animate=4]="Animate",i[i.Keyframes=5]="Keyframes",i[i.Style=6]="Style",i[i.Trigger=7]="Trigger",i[i.Reference=8]="Reference",i[i.AnimateChild=9]="AnimateChild",i[i.AnimateRef=10]="AnimateRef",i[i.Query=11]="Query",i[i.Stagger=12]="Stagger",i})(S||{}),Y="*";function ti(i,e=null){return {type:S.Sequence,steps:i,options:e}}function kt(i){return {type:S.Style,styles:i,offset:null}}var re=class{_onDoneFns=[];_onStartFns=[];_onDestroyFns=[];_originalOnDoneFns=[];_originalOnStartFns=[];_started=false;_destroyed=false;_finished=false;_position=0;parentPlayer=null;totalTime;constructor(e=0,t=0){this.totalTime=e+t;}_onFinish(){this._finished||(this._finished=true,this._onDoneFns.forEach(e=>e()),this._onDoneFns=[]);}onStart(e){this._originalOnStartFns.push(e),this._onStartFns.push(e);}onDone(e){this._originalOnDoneFns.push(e),this._onDoneFns.push(e);}onDestroy(e){this._onDestroyFns.push(e);}hasStarted(){return this._started}init(){}play(){this.hasStarted()||(this._onStart(),this.triggerMicrotask()),this._started=true;}triggerMicrotask(){queueMicrotask(()=>this._onFinish());}_onStart(){this._onStartFns.forEach(e=>e()),this._onStartFns=[];}pause(){}restart(){}finish(){this._onFinish();}destroy(){this._destroyed||(this._destroyed=true,this.hasStarted()||this._onStart(),this.finish(),this._onDestroyFns.forEach(e=>e()),this._onDestroyFns=[]);}reset(){this._started=false,this._finished=false,this._onStartFns=this._originalOnStartFns,this._onDoneFns=this._originalOnDoneFns;}setPosition(e){this._position=this.totalTime?e*this.totalTime:1;}getPosition(){return this.totalTime?this._position/this.totalTime:1}triggerCallback(e){let t=e=="start"?this._onStartFns:this._onDoneFns;t.forEach(n=>n()),t.length=0;}},Ce=class{_onDoneFns=[];_onStartFns=[];_finished=false;_started=false;_destroyed=false;_onDestroyFns=[];parentPlayer=null;totalTime=0;players;constructor(e){this.players=e;let t=0,n=0,r=0,s=this.players.length;s==0?queueMicrotask(()=>this._onFinish()):this.players.forEach(o=>{o.onDone(()=>{++t==s&&this._onFinish();}),o.onDestroy(()=>{++n==s&&this._onDestroy();}),o.onStart(()=>{++r==s&&this._onStart();});}),this.totalTime=this.players.reduce((o,a)=>Math.max(o,a.totalTime),0);}_onFinish(){this._finished||(this._finished=true,this._onDoneFns.forEach(e=>e()),this._onDoneFns=[]);}init(){this.players.forEach(e=>e.init());}onStart(e){this._onStartFns.push(e);}_onStart(){this.hasStarted()||(this._started=true,this._onStartFns.forEach(e=>e()),this._onStartFns=[]);}onDone(e){this._onDoneFns.push(e);}onDestroy(e){this._onDestroyFns.push(e);}hasStarted(){return this._started}play(){this.parentPlayer||this.init(),this._onStart(),this.players.forEach(e=>e.play());}pause(){this.players.forEach(e=>e.pause());}restart(){this.players.forEach(e=>e.restart());}finish(){this._onFinish(),this.players.forEach(e=>e.finish());}destroy(){this._onDestroy();}_onDestroy(){this._destroyed||(this._destroyed=true,this._onFinish(),this.players.forEach(e=>e.destroy()),this._onDestroyFns.forEach(e=>e()),this._onDestroyFns=[]);}reset(){this.players.forEach(e=>e.reset()),this._destroyed=false,this._finished=false,this._started=false;}setPosition(e){let t=e*this.totalTime;this.players.forEach(n=>{let r=n.totalTime?Math.min(1,t/n.totalTime):1;n.setPosition(r);});}getPosition(){let e=this.players.reduce((t,n)=>t===null||n.totalTime>t.totalTime?n:t,null);return e!=null?e.getPosition():0}beforeDestroy(){this.players.forEach(e=>{e.beforeDestroy&&e.beforeDestroy();});}triggerCallback(e){let t=e=="start"?this._onStartFns:this._onDoneFns;t.forEach(n=>n()),t.length=0;}},De="!";function ni(i){return new y(3e3,false)}function hr(){return new y(3100,false)}function mr(){return new y(3101,false)}function dr(i){return new y(3001,false)}function fr(i){return new y(3003,false)}function pr(i){return new y(3004,false)}function ri(i,e){return new y(3005,false)}function si(){return new y(3006,false)}function oi(){return new y(3007,false)}function ai(i,e){return new y(3008,false)}function li(i){return new y(3002,false)}function ci(i,e,t,n,r){return new y(3010,false)}function ui(){return new y(3011,false)}function hi(){return new y(3012,false)}function mi(){return new y(3200,false)}function di(){return new y(3202,false)}function fi(){return new y(3013,false)}function pi(i){return new y(3014,false)}function gi(i){return new y(3015,false)}function yi(i){return new y(3016,false)}function _i(i,e){return new y(3404,false)}function gr(i){return new y(3502,false)}function Si(i){return new y(3503,false)}function Ei(){return new y(3300,false)}function vi(i){return new y(3504,false)}function Ti(i){return new y(3301,false)}function bi(i,e){return new y(3302,false)}function wi(i){return new y(3303,false)}function Ci(i,e){return new y(3400,false)}function Pi(i){return new y(3401,false)}function Mi(i){return new y(3402,false)}function Ai(i,e){return new y(3505,false)}function se(i){switch(i.length){case 0:return new re;case 1:return i[0];default:return new Ce(i)}}function Lt(i,e,t=new Map,n=new Map){let r=[],s=[],o=-1,a=null;if(e.forEach(l=>{let c=l.get("offset"),h=c==o,u=h&&a||new Map;l.forEach((v,_)=>{let d=_,g=v;if(_!=="offset")switch(d=i.normalizePropertyName(d,r),g){case De:g=t.get(_);break;case Y:g=n.get(_);break;default:g=i.normalizeStyleValue(_,d,g,r);break}u.set(d,g);}),h||s.push(u),a=u,o=c;}),r.length)throw gr();return s}function Je(i,e,t,n){switch(e){case "start":i.onStart(()=>n(t&&Ft(t,"start",i)));break;case "done":i.onDone(()=>n(t&&Ft(t,"done",i)));break;case "destroy":i.onDestroy(()=>n(t&&Ft(t,"destroy",i)));break}}function Ft(i,e,t){let n=t.totalTime,r=!!t.disabled,s=et(i.element,i.triggerName,i.fromState,i.toState,e||i.phaseName,n??i.totalTime,r),o=i._data;return o!=null&&(s._data=o),s}function et(i,e,t,n,r="",s=0,o){return {element:i,triggerName:e,fromState:t,toState:n,phaseName:r,totalTime:s,disabled:!!o}}function x(i,e,t){let n=i.get(e);return n||i.set(e,n=t),n}function xt(i){let e=i.indexOf(":"),t=i.substring(1,e),n=i.slice(e+1);return [t,n]}var yr=typeof document>"u"?null:document.documentElement;function tt(i){let e=i.parentNode||i.host||null;return e===yr?null:e}function _r(i){return i.substring(1,6)=="ebkit"}var fe=null,ii=false;function Ni(i){fe||(fe=Sr()||{},ii=fe.style?"WebkitAppearance"in fe.style:false);let e=true;return fe.style&&!_r(i)&&(e=i in fe.style,!e&&ii&&(e="Webkit"+i.charAt(0).toUpperCase()+i.slice(1)in fe.style)),e}function Sr(){return typeof document<"u"?document.body:null}function zt(i,e){for(;e;){if(e===i)return  true;e=tt(e);}return  false}function qt(i,e,t){if(t)return Array.from(i.querySelectorAll(e));let n=i.querySelector(e);return n?[n]:[]}var Er=1e3,Kt="{{",vr="}}",Bt="ng-enter",nt="ng-leave",ke="ng-trigger",Fe=".ng-trigger",jt="ng-animating",it=".ng-animating";function te(i){if(typeof i=="number")return i;let e=i.match(/^(-?[\.\d]+)(m?s)/);return !e||e.length<2?0:It(parseFloat(e[1]),e[2])}function It(i,e){return e==="s"?i*Er:i}function Ie(i,e,t){return i.hasOwnProperty("duration")?i:br(i,e,t)}var Tr=/^(-?[\.\d]+)(m?s)(?:\s+(-?[\.\d]+)(m?s))?(?:\s+([-a-z]+(?:\(.+?\))?))?$/i;function br(i,e,t){let n,r=0,s="";if(typeof i=="string"){let o=i.match(Tr);if(o===null)return e.push(ni()),{duration:0,delay:0,easing:""};n=It(parseFloat(o[1]),o[2]);let a=o[3];a!=null&&(r=It(parseFloat(a),o[4]));let l=o[5];l&&(s=l);}else n=i;if(!t){let o=false,a=e.length;n<0&&(e.push(hr()),o=true),r<0&&(e.push(mr()),o=true),o&&e.splice(a,0,ni());}return {duration:n,delay:r,easing:s}}function Oi(i){return i.length?i[0]instanceof Map?i:i.map(e=>new Map(Object.entries(e))):[]}function X(i,e,t){e.forEach((n,r)=>{let s=rt(r);t&&!t.has(r)&&t.set(r,i.style[s]),i.style[s]=n;});}function ae(i,e){e.forEach((t,n)=>{let r=rt(n);i.style[r]="";});}function Pe(i){return Array.isArray(i)?i.length==1?i[0]:ti(i):i}function Di(i,e,t){let n=e.params||{},r=Vt(i);r.length&&r.forEach(s=>{n.hasOwnProperty(s)||t.push(dr());});}var Rt=new RegExp(`${Kt}\\s*(.+?)\\s*${vr}`,"g");function Vt(i){let e=[];if(typeof i=="string"){let t;for(;t=Rt.exec(i);)e.push(t[1]);Rt.lastIndex=0;}return e}function Me(i,e,t){let n=`${i}`,r=n.replace(Rt,(s,o)=>{let a=e[o];return a==null&&(t.push(fr()),a=""),a.toString()});return r==n?i:r}var wr=/-+([a-z0-9])/g;function rt(i){return i.replace(wr,(...e)=>e[1].toUpperCase())}function ki(i,e){return i===0||e===0}function Fi(i,e,t){if(t.size&&e.length){let n=e[0],r=[];if(t.forEach((s,o)=>{n.has(o)||r.push(o),n.set(o,s);}),r.length)for(let s=1;s<e.length;s++){let o=e[s];r.forEach(a=>o.set(a,st(i,a)));}}return e}function z(i,e,t){switch(e.type){case S.Trigger:return i.visitTrigger(e,t);case S.State:return i.visitState(e,t);case S.Transition:return i.visitTransition(e,t);case S.Sequence:return i.visitSequence(e,t);case S.Group:return i.visitGroup(e,t);case S.Animate:return i.visitAnimate(e,t);case S.Keyframes:return i.visitKeyframes(e,t);case S.Style:return i.visitStyle(e,t);case S.Reference:return i.visitReference(e,t);case S.AnimateChild:return i.visitAnimateChild(e,t);case S.AnimateRef:return i.visitAnimateRef(e,t);case S.Query:return i.visitQuery(e,t);case S.Stagger:return i.visitStagger(e,t);default:throw pr(e.type)}}function st(i,e){return window.getComputedStyle(i)[e]}var an=(()=>{class i{validateStyleProperty(t){return Ni(t)}containsElement(t,n){return zt(t,n)}getParentElement(t){return tt(t)}query(t,n,r){return qt(t,n,r)}computeStyle(t,n,r){return r||""}animate(t,n,r,s,o,a=[],l){return new re(r,s)}static \u0275fac=function(n){return new(n||i)};static \u0275prov=N({token:i,factory:i.\u0275fac})}return i})(),ge=class{static NOOP=new an},ye=class{};var Cr=new Set(["width","height","minWidth","minHeight","maxWidth","maxHeight","left","top","bottom","right","fontSize","outlineWidth","outlineOffset","paddingTop","paddingLeft","paddingBottom","paddingRight","marginTop","marginLeft","marginBottom","marginRight","borderRadius","borderWidth","borderTopWidth","borderLeftWidth","borderRightWidth","borderBottomWidth","textIndent","perspective"]),ut=class extends ye{normalizePropertyName(e,t){return rt(e)}normalizeStyleValue(e,t,n,r){let s="",o=n.toString().trim();if(Cr.has(t)&&n!==0&&n!=="0")if(typeof n=="number")s="px";else {let a=n.match(/^[+-]?[\d\.]+([a-z]*)$/);a&&a[1].length==0&&r.push(ri());}return o+s}};var ht="*";function Pr(i,e){let t=[];return typeof i=="string"?i.split(/\s*,\s*/).forEach(n=>Mr(n,t,e)):t.push(i),t}function Mr(i,e,t){if(i[0]==":"){let l=Ar(i,t);if(typeof l=="function"){e.push(l);return}i=l;}let n=i.match(/^(\*|[-\w]+)\s*(<?[=-]>)\s*(\*|[-\w]+)$/);if(n==null||n.length<4)return t.push(gi()),e;let r=n[1],s=n[2],o=n[3];e.push(Ii(r,o));let a=r==ht&&o==ht;s[0]=="<"&&!a&&e.push(Ii(o,r));}function Ar(i,e){switch(i){case ":enter":return "void => *";case ":leave":return "* => void";case ":increment":return (t,n)=>parseFloat(n)>parseFloat(t);case ":decrement":return (t,n)=>parseFloat(n)<parseFloat(t);default:return e.push(yi()),"* => *"}}var ot=new Set(["true","1"]),at=new Set(["false","0"]);function Ii(i,e){let t=ot.has(i)||at.has(i),n=ot.has(e)||at.has(e);return (r,s)=>{let o=i==ht||i==r,a=e==ht||e==s;return !o&&t&&typeof r=="boolean"&&(o=r?ot.has(i):at.has(i)),!a&&n&&typeof s=="boolean"&&(a=s?ot.has(e):at.has(e)),o&&a}}var Qi=":self",Nr=new RegExp(`s*${Qi}s*,?`,"g");function Gi(i,e,t,n){return new Ht(i).build(e,t,n)}var Ri="",Ht=class{_driver;constructor(e){this._driver=e;}build(e,t,n){let r=new Yt(t);return this._resetContextStyleTimingState(r),z(this,Pe(e),r)}_resetContextStyleTimingState(e){e.currentQuerySelector=Ri,e.collectedStyles=new Map,e.collectedStyles.set(Ri,new Map),e.currentTime=0;}visitTrigger(e,t){let n=t.queryCount=0,r=t.depCount=0,s=[],o=[];return e.name.charAt(0)=="@"&&t.errors.push(si()),e.definitions.forEach(a=>{if(this._resetContextStyleTimingState(t),a.type==S.State){let l=a,c=l.name;c.toString().split(/\s*,\s*/).forEach(h=>{l.name=h,s.push(this.visitState(l,t));}),l.name=c;}else if(a.type==S.Transition){let l=this.visitTransition(a,t);n+=l.queryCount,r+=l.depCount,o.push(l);}else t.errors.push(oi());}),{type:S.Trigger,name:e.name,states:s,transitions:o,queryCount:n,depCount:r,options:null}}visitState(e,t){let n=this.visitStyle(e.styles,t),r=e.options&&e.options.params||null;if(n.containsDynamicStyles){let s=new Set,o=r||{};n.styles.forEach(a=>{a instanceof Map&&a.forEach(l=>{Vt(l).forEach(c=>{o.hasOwnProperty(c)||s.add(c);});});}),s.size&&t.errors.push(ai(e.name,[...s.values()]));}return {type:S.State,name:e.name,style:n,options:r?{params:r}:null}}visitTransition(e,t){t.queryCount=0,t.depCount=0;let n=z(this,Pe(e.animation),t),r=Pr(e.expr,t.errors);return {type:S.Transition,matchers:r,animation:n,queryCount:t.queryCount,depCount:t.depCount,options:pe(e.options)}}visitSequence(e,t){return {type:S.Sequence,steps:e.steps.map(n=>z(this,n,t)),options:pe(e.options)}}visitGroup(e,t){let n=t.currentTime,r=0,s=e.steps.map(o=>{t.currentTime=n;let a=z(this,o,t);return r=Math.max(r,t.currentTime),a});return t.currentTime=r,{type:S.Group,steps:s,options:pe(e.options)}}visitAnimate(e,t){let n=Fr(e.timings,t.errors);t.currentAnimateTimings=n;let r,s=e.styles?e.styles:kt({});if(s.type==S.Keyframes)r=this.visitKeyframes(s,t);else {let o=e.styles,a=false;if(!o){a=true;let c={};n.easing&&(c.easing=n.easing),o=kt(c);}t.currentTime+=n.duration+n.delay;let l=this.visitStyle(o,t);l.isEmptyStep=a,r=l;}return t.currentAnimateTimings=null,{type:S.Animate,timings:n,style:r,options:null}}visitStyle(e,t){let n=this._makeStyleAst(e,t);return this._validateStyleAst(n,t),n}_makeStyleAst(e,t){let n=[],r=Array.isArray(e.styles)?e.styles:[e.styles];for(let a of r)typeof a=="string"?a===Y?n.push(a):t.errors.push(li()):n.push(new Map(Object.entries(a)));let s=false,o=null;return n.forEach(a=>{if(a instanceof Map&&(a.has("easing")&&(o=a.get("easing"),a.delete("easing")),!s)){for(let l of a.values())if(l.toString().indexOf(Kt)>=0){s=true;break}}}),{type:S.Style,styles:n,easing:o,offset:e.offset,containsDynamicStyles:s,options:null}}_validateStyleAst(e,t){let n=t.currentAnimateTimings,r=t.currentTime,s=t.currentTime;n&&s>0&&(s-=n.duration+n.delay),e.styles.forEach(o=>{typeof o!="string"&&o.forEach((a,l)=>{let c=t.collectedStyles.get(t.currentQuerySelector),h=c.get(l),u=true;h&&(s!=r&&s>=h.startTime&&r<=h.endTime&&(t.errors.push(ci(l,h.startTime,h.endTime)),u=false),s=h.startTime),u&&c.set(l,{startTime:s,endTime:r}),t.options&&Di(a,t.options,t.errors);});});}visitKeyframes(e,t){let n={type:S.Keyframes,styles:[],options:null};if(!t.currentAnimateTimings)return t.errors.push(ui()),n;let r=1,s=0,o=[],a=false,l=false,c=0,h=e.steps.map(A=>{let N=this._makeStyleAst(A,t),F=N.offset!=null?N.offset:kr(N.styles),D=0;return F!=null&&(s++,D=N.offset=F),l=l||D<0||D>1,a=a||D<c,c=D,o.push(D),N});l&&t.errors.push(hi()),a&&t.errors.push(mi());let u=e.steps.length,v=0;s>0&&s<u?t.errors.push(di()):s==0&&(v=r/(u-1));let _=u-1,d=t.currentTime,g=t.currentAnimateTimings,P=g.duration;return h.forEach((A,N)=>{let F=v>0?N==_?1:v*N:o[N],D=F*P;t.currentTime=d+g.delay+D,g.duration=D,this._validateStyleAst(A,t),A.offset=F,n.styles.push(A);}),n}visitReference(e,t){return {type:S.Reference,animation:z(this,Pe(e.animation),t),options:pe(e.options)}}visitAnimateChild(e,t){return t.depCount++,{type:S.AnimateChild,options:pe(e.options)}}visitAnimateRef(e,t){return {type:S.AnimateRef,animation:this.visitReference(e.animation,t),options:pe(e.options)}}visitQuery(e,t){let n=t.currentQuerySelector,r=e.options||{};t.queryCount++,t.currentQuery=e;let[s,o]=Or(e.selector);t.currentQuerySelector=n.length?n+" "+s:s,x(t.collectedStyles,t.currentQuerySelector,new Map);let a=z(this,Pe(e.animation),t);return t.currentQuery=null,t.currentQuerySelector=n,{type:S.Query,selector:s,limit:r.limit||0,optional:!!r.optional,includeSelf:o,animation:a,originalSelector:e.selector,options:pe(e.options)}}visitStagger(e,t){t.currentQuery||t.errors.push(fi());let n=e.timings==="full"?{duration:0,delay:0,easing:"full"}:Ie(e.timings,t.errors,true);return {type:S.Stagger,animation:z(this,Pe(e.animation),t),timings:n,options:null}}};function Or(i){let e=!!i.split(/\s*,\s*/).find(t=>t==Qi);return e&&(i=i.replace(Nr,"")),i=i.replace(/@\*/g,Fe).replace(/@\w+/g,t=>Fe+"-"+t.slice(1)).replace(/:animating/g,it),[i,e]}function Dr(i){return i?g({},i):null}var Yt=class{errors;queryCount=0;depCount=0;currentTransition=null;currentQuery=null;currentQuerySelector=null;currentAnimateTimings=null;currentTime=0;collectedStyles=new Map;options=null;unsupportedCSSPropertiesFound=new Set;constructor(e){this.errors=e;}};function kr(i){if(typeof i=="string")return null;let e=null;if(Array.isArray(i))i.forEach(t=>{if(t instanceof Map&&t.has("offset")){let n=t;e=parseFloat(n.get("offset")),n.delete("offset");}});else if(i instanceof Map&&i.has("offset")){let t=i;e=parseFloat(t.get("offset")),t.delete("offset");}return e}function Fr(i,e){if(i.hasOwnProperty("duration"))return i;if(typeof i=="number"){let s=Ie(i,e).duration;return Qt(s,0,"")}let t=i;if(t.split(/\s+/).some(s=>s.charAt(0)=="{"&&s.charAt(1)=="{")){let s=Qt(0,0,"");return s.dynamic=true,s.strValue=t,s}let r=Ie(t,e);return Qt(r.duration,r.delay,r.easing)}function pe(i){return i?(i=g({},i),i.params&&(i.params=Dr(i.params))):i={},i}function Qt(i,e,t){return {duration:i,delay:e,easing:t}}function ln(i,e,t,n,r,s,o=null,a=false){return {type:1,element:i,keyframes:e,preStyleProps:t,postStyleProps:n,duration:r,delay:s,totalTime:r+s,easing:o,subTimeline:a}}var Le=class{_map=new Map;get(e){return this._map.get(e)||[]}append(e,t){let n=this._map.get(e);n||this._map.set(e,n=[]),n.push(...t);}has(e){return this._map.has(e)}clear(){this._map.clear();}},Ir=1,Rr=":enter",Lr=new RegExp(Rr,"g"),xr=":leave",zr=new RegExp(xr,"g");function $i(i,e,t,n,r,s=new Map,o=new Map,a,l,c=[]){return new Xt().buildKeyframes(i,e,t,n,r,s,o,a,l,c)}var Xt=class{buildKeyframes(e,t,n,r,s,o,a,l,c,h=[]){c=c||new Le;let u=new Zt(e,t,c,r,s,h,[]);u.options=l;let v=l.delay?te(l.delay):0;u.currentTimeline.delayNextStep(v),u.currentTimeline.setStyles([o],null,u.errors,l),z(this,n,u);let _=u.timelines.filter(d=>d.containsAnimation());if(_.length&&a.size){let d;for(let g=_.length-1;g>=0;g--){let P=_[g];if(P.element===t){d=P;break}}d&&!d.allowOnlyTimelineStyles()&&d.setStyles([a],null,u.errors,l);}return _.length?_.map(d=>d.buildKeyframes()):[ln(t,[],[],[],0,v,"",false)]}visitTrigger(e,t){}visitState(e,t){}visitTransition(e,t){}visitAnimateChild(e,t){let n=t.subInstructions.get(t.element);if(n){let r=t.createSubContext(e.options),s=t.currentTimeline.currentTime,o=this._visitSubInstructions(n,r,r.options);s!=o&&t.transformIntoNewTimeline(o);}t.previousNode=e;}visitAnimateRef(e,t){let n=t.createSubContext(e.options);n.transformIntoNewTimeline(),this._applyAnimationRefDelays([e.options,e.animation.options],t,n),this.visitReference(e.animation,n),t.transformIntoNewTimeline(n.currentTimeline.currentTime),t.previousNode=e;}_applyAnimationRefDelays(e,t,n){for(let r of e){let s=r?.delay;if(s){let o=typeof s=="number"?s:te(Me(s,r?.params??{},t.errors));n.delayNextStep(o);}}}_visitSubInstructions(e,t,n){let s=t.currentTimeline.currentTime,o=n.duration!=null?te(n.duration):null,a=n.delay!=null?te(n.delay):null;return o!==0&&e.forEach(l=>{let c=t.appendInstructionToTimeline(l,o,a);s=Math.max(s,c.duration+c.delay);}),s}visitReference(e,t){t.updateOptions(e.options,true),z(this,e.animation,t),t.previousNode=e;}visitSequence(e,t){let n=t.subContextCount,r=t,s=e.options;if(s&&(s.params||s.delay)&&(r=t.createSubContext(s),r.transformIntoNewTimeline(),s.delay!=null)){r.previousNode.type==S.Style&&(r.currentTimeline.snapshotCurrentStyles(),r.previousNode=mt);let o=te(s.delay);r.delayNextStep(o);}e.steps.length&&(e.steps.forEach(o=>z(this,o,r)),r.currentTimeline.applyStylesToKeyframe(),r.subContextCount>n&&r.transformIntoNewTimeline()),t.previousNode=e;}visitGroup(e,t){let n=[],r=t.currentTimeline.currentTime,s=e.options&&e.options.delay?te(e.options.delay):0;e.steps.forEach(o=>{let a=t.createSubContext(e.options);s&&a.delayNextStep(s),z(this,o,a),r=Math.max(r,a.currentTimeline.currentTime),n.push(a.currentTimeline);}),n.forEach(o=>t.currentTimeline.mergeTimelineCollectedStyles(o)),t.transformIntoNewTimeline(r),t.previousNode=e;}_visitTiming(e,t){if(e.dynamic){let n=e.strValue,r=t.params?Me(n,t.params,t.errors):n;return Ie(r,t.errors)}else return {duration:e.duration,delay:e.delay,easing:e.easing}}visitAnimate(e,t){let n=t.currentAnimateTimings=this._visitTiming(e.timings,t),r=t.currentTimeline;n.delay&&(t.incrementTime(n.delay),r.snapshotCurrentStyles());let s=e.style;s.type==S.Keyframes?this.visitKeyframes(s,t):(t.incrementTime(n.duration),this.visitStyle(s,t),r.applyStylesToKeyframe()),t.currentAnimateTimings=null,t.previousNode=e;}visitStyle(e,t){let n=t.currentTimeline,r=t.currentAnimateTimings;!r&&n.hasCurrentStyleProperties()&&n.forwardFrame();let s=r&&r.easing||e.easing;e.isEmptyStep?n.applyEmptyStep(s):n.setStyles(e.styles,s,t.errors,t.options),t.previousNode=e;}visitKeyframes(e,t){let n=t.currentAnimateTimings,r=t.currentTimeline.duration,s=n.duration,a=t.createSubContext().currentTimeline;a.easing=n.easing,e.styles.forEach(l=>{let c=l.offset||0;a.forwardTime(c*s),a.setStyles(l.styles,l.easing,t.errors,t.options),a.applyStylesToKeyframe();}),t.currentTimeline.mergeTimelineCollectedStyles(a),t.transformIntoNewTimeline(r+s),t.previousNode=e;}visitQuery(e,t){let n=t.currentTimeline.currentTime,r=e.options||{},s=r.delay?te(r.delay):0;s&&(t.previousNode.type===S.Style||n==0&&t.currentTimeline.hasCurrentStyleProperties())&&(t.currentTimeline.snapshotCurrentStyles(),t.previousNode=mt);let o=n,a=t.invokeQuery(e.selector,e.originalSelector,e.limit,e.includeSelf,!!r.optional,t.errors);t.currentQueryTotal=a.length;let l=null;a.forEach((c,h)=>{t.currentQueryIndex=h;let u=t.createSubContext(e.options,c);s&&u.delayNextStep(s),c===t.element&&(l=u.currentTimeline),z(this,e.animation,u),u.currentTimeline.applyStylesToKeyframe();let v=u.currentTimeline.currentTime;o=Math.max(o,v);}),t.currentQueryIndex=0,t.currentQueryTotal=0,t.transformIntoNewTimeline(o),l&&(t.currentTimeline.mergeTimelineCollectedStyles(l),t.currentTimeline.snapshotCurrentStyles()),t.previousNode=e;}visitStagger(e,t){let n=t.parentContext,r=t.currentTimeline,s=e.timings,o=Math.abs(s.duration),a=o*(t.currentQueryTotal-1),l=o*t.currentQueryIndex;switch(s.duration<0?"reverse":s.easing){case "reverse":l=a-l;break;case "full":l=n.currentStaggerTime;break}let h=t.currentTimeline;l&&h.delayNextStep(l);let u=h.currentTime;z(this,e.animation,t),t.previousNode=e,n.currentStaggerTime=r.currentTime-u+(r.startTime-n.currentTimeline.startTime);}},mt={},Zt=class i{_driver;element;subInstructions;_enterClassName;_leaveClassName;errors;timelines;parentContext=null;currentTimeline;currentAnimateTimings=null;previousNode=mt;subContextCount=0;options={};currentQueryIndex=0;currentQueryTotal=0;currentStaggerTime=0;constructor(e,t,n,r,s,o,a,l){this._driver=e,this.element=t,this.subInstructions=n,this._enterClassName=r,this._leaveClassName=s,this.errors=o,this.timelines=a,this.currentTimeline=l||new dt(this._driver,t,0),a.push(this.currentTimeline);}get params(){return this.options.params}updateOptions(e,t){if(!e)return;let n=e,r=this.options;n.duration!=null&&(r.duration=te(n.duration)),n.delay!=null&&(r.delay=te(n.delay));let s=n.params;if(s){let o=r.params;o||(o=this.options.params={}),Object.keys(s).forEach(a=>{(!t||!o.hasOwnProperty(a))&&(o[a]=Me(s[a],o,this.errors));});}}_copyOptions(){let e={};if(this.options){let t=this.options.params;if(t){let n=e.params={};Object.keys(t).forEach(r=>{n[r]=t[r];});}}return e}createSubContext(e=null,t,n){let r=t||this.element,s=new i(this._driver,r,this.subInstructions,this._enterClassName,this._leaveClassName,this.errors,this.timelines,this.currentTimeline.fork(r,n||0));return s.previousNode=this.previousNode,s.currentAnimateTimings=this.currentAnimateTimings,s.options=this._copyOptions(),s.updateOptions(e),s.currentQueryIndex=this.currentQueryIndex,s.currentQueryTotal=this.currentQueryTotal,s.parentContext=this,this.subContextCount++,s}transformIntoNewTimeline(e){return this.previousNode=mt,this.currentTimeline=this.currentTimeline.fork(this.element,e),this.timelines.push(this.currentTimeline),this.currentTimeline}appendInstructionToTimeline(e,t,n){let r={duration:t??e.duration,delay:this.currentTimeline.currentTime+(n??0)+e.delay,easing:""},s=new Jt(this._driver,e.element,e.keyframes,e.preStyleProps,e.postStyleProps,r,e.stretchStartingKeyframe);return this.timelines.push(s),r}incrementTime(e){this.currentTimeline.forwardTime(this.currentTimeline.duration+e);}delayNextStep(e){e>0&&this.currentTimeline.delayNextStep(e);}invokeQuery(e,t,n,r,s,o){let a=[];if(r&&a.push(this.element),e.length>0){e=e.replace(Lr,"."+this._enterClassName),e=e.replace(zr,"."+this._leaveClassName);let l=n!=1,c=this._driver.query(this.element,e,l);n!==0&&(c=n<0?c.slice(c.length+n,c.length):c.slice(0,n)),a.push(...c);}return !s&&a.length==0&&o.push(pi()),a}},dt=class i{_driver;element;startTime;_elementTimelineStylesLookup;duration=0;easing=null;_previousKeyframe=new Map;_currentKeyframe=new Map;_keyframes=new Map;_styleSummary=new Map;_localTimelineStyles=new Map;_globalTimelineStyles;_pendingStyles=new Map;_backFill=new Map;_currentEmptyStepKeyframe=null;constructor(e,t,n,r){this._driver=e,this.element=t,this.startTime=n,this._elementTimelineStylesLookup=r,this._elementTimelineStylesLookup||(this._elementTimelineStylesLookup=new Map),this._globalTimelineStyles=this._elementTimelineStylesLookup.get(t),this._globalTimelineStyles||(this._globalTimelineStyles=this._localTimelineStyles,this._elementTimelineStylesLookup.set(t,this._localTimelineStyles)),this._loadKeyframe();}containsAnimation(){switch(this._keyframes.size){case 0:return  false;case 1:return this.hasCurrentStyleProperties();default:return  true}}hasCurrentStyleProperties(){return this._currentKeyframe.size>0}get currentTime(){return this.startTime+this.duration}delayNextStep(e){let t=this._keyframes.size===1&&this._pendingStyles.size;this.duration||t?(this.forwardTime(this.currentTime+e),t&&this.snapshotCurrentStyles()):this.startTime+=e;}fork(e,t){return this.applyStylesToKeyframe(),new i(this._driver,e,t||this.currentTime,this._elementTimelineStylesLookup)}_loadKeyframe(){this._currentKeyframe&&(this._previousKeyframe=this._currentKeyframe),this._currentKeyframe=this._keyframes.get(this.duration),this._currentKeyframe||(this._currentKeyframe=new Map,this._keyframes.set(this.duration,this._currentKeyframe));}forwardFrame(){this.duration+=Ir,this._loadKeyframe();}forwardTime(e){this.applyStylesToKeyframe(),this.duration=e,this._loadKeyframe();}_updateStyle(e,t){this._localTimelineStyles.set(e,t),this._globalTimelineStyles.set(e,t),this._styleSummary.set(e,{time:this.currentTime,value:t});}allowOnlyTimelineStyles(){return this._currentEmptyStepKeyframe!==this._currentKeyframe}applyEmptyStep(e){e&&this._previousKeyframe.set("easing",e);for(let[t,n]of this._globalTimelineStyles)this._backFill.set(t,n||Y),this._currentKeyframe.set(t,Y);this._currentEmptyStepKeyframe=this._currentKeyframe;}setStyles(e,t,n,r){t&&this._previousKeyframe.set("easing",t);let s=r&&r.params||{},o=qr(e,this._globalTimelineStyles);for(let[a,l]of o){let c=Me(l,s,n);this._pendingStyles.set(a,c),this._localTimelineStyles.has(a)||this._backFill.set(a,this._globalTimelineStyles.get(a)??Y),this._updateStyle(a,c);}}applyStylesToKeyframe(){this._pendingStyles.size!=0&&(this._pendingStyles.forEach((e,t)=>{this._currentKeyframe.set(t,e);}),this._pendingStyles.clear(),this._localTimelineStyles.forEach((e,t)=>{this._currentKeyframe.has(t)||this._currentKeyframe.set(t,e);}));}snapshotCurrentStyles(){for(let[e,t]of this._localTimelineStyles)this._pendingStyles.set(e,t),this._updateStyle(e,t);}getFinalKeyframe(){return this._keyframes.get(this.duration)}get properties(){let e=[];for(let t in this._currentKeyframe)e.push(t);return e}mergeTimelineCollectedStyles(e){e._styleSummary.forEach((t,n)=>{let r=this._styleSummary.get(n);(!r||t.time>r.time)&&this._updateStyle(n,t.value);});}buildKeyframes(){this.applyStylesToKeyframe();let e=new Set,t=new Set,n=this._keyframes.size===1&&this.duration===0,r=[];this._keyframes.forEach((a,l)=>{let c=new Map([...this._backFill,...a]);c.forEach((h,u)=>{h===De?e.add(u):h===Y&&t.add(u);}),n||c.set("offset",l/this.duration),r.push(c);});let s=[...e.values()],o=[...t.values()];if(n){let a=r[0],l=new Map(a);a.set("offset",0),l.set("offset",1),r=[a,l];}return ln(this.element,r,s,o,this.duration,this.startTime,this.easing,false)}},Jt=class extends dt{keyframes;preStyleProps;postStyleProps;_stretchStartingKeyframe;timings;constructor(e,t,n,r,s,o,a=false){super(e,t,o.delay),this.keyframes=n,this.preStyleProps=r,this.postStyleProps=s,this._stretchStartingKeyframe=a,this.timings={duration:o.duration,delay:o.delay,easing:o.easing};}containsAnimation(){return this.keyframes.length>1}buildKeyframes(){let e=this.keyframes,{delay:t,duration:n,easing:r}=this.timings;if(this._stretchStartingKeyframe&&t){let s=[],o=n+t,a=t/o,l=new Map(e[0]);l.set("offset",0),s.push(l);let c=new Map(e[0]);c.set("offset",Li(a)),s.push(c);let h=e.length-1;for(let u=1;u<=h;u++){let v=new Map(e[u]),_=v.get("offset"),d=t+_*n;v.set("offset",Li(d/o)),s.push(v);}n=o,t=0,r="",e=s;}return ln(this.element,e,this.preStyleProps,this.postStyleProps,n,t,r,true)}};function Li(i,e=3){let t=Math.pow(10,e-1);return Math.round(i*t)/t}function qr(i,e){let t=new Map,n;return i.forEach(r=>{if(r==="*"){n??=e.keys();for(let s of n)t.set(s,Y);}else for(let[s,o]of r)t.set(s,o);}),t}function xi(i,e,t,n,r,s,o,a,l,c,h,u,v){return {type:0,element:i,triggerName:e,isRemovalTransition:r,fromState:t,fromStyles:s,toState:n,toStyles:o,timelines:a,queriedElements:l,preStyleProps:c,postStyleProps:h,totalTime:u,errors:v}}var Gt={},ft=class{_triggerName;ast;_stateStyles;constructor(e,t,n){this._triggerName=e,this.ast=t,this._stateStyles=n;}match(e,t,n,r){return Kr(this.ast.matchers,e,t,n,r)}buildStyles(e,t,n){let r=this._stateStyles.get("*");return e!==void 0&&(r=this._stateStyles.get(e?.toString())||r),r?r.buildStyles(t,n):new Map}build(e,t,n,r,s,o,a,l,c,h){let u=[],v=this.ast.options&&this.ast.options.params||Gt,_=a&&a.params||Gt,d=this.buildStyles(n,_,u),g=l&&l.params||Gt,P=this.buildStyles(r,g,u),A=new Set,N=new Map,F=new Map,D=r==="void",_e={params:Ui(g,v),delay:this.ast.options?.delay},J=h?[]:$i(e,t,this.ast.animation,s,o,d,P,_e,c,u),I=0;return J.forEach(R=>{I=Math.max(R.duration+R.delay,I);}),u.length?xi(t,this._triggerName,n,r,D,d,P,[],[],N,F,I,u):(J.forEach(R=>{let le=R.element,Se=x(N,le,new Set);R.preStyleProps.forEach(ce=>Se.add(ce));let hn=x(F,le,new Set);R.postStyleProps.forEach(ce=>hn.add(ce)),le!==t&&A.add(le);}),xi(t,this._triggerName,n,r,D,d,P,J,[...A.values()],N,F,I))}};function Kr(i,e,t,n,r){return i.some(s=>s(e,t,n,r))}function Ui(i,e){let t=g({},e);return Object.entries(i).forEach(([n,r])=>{r!=null&&(t[n]=r);}),t}var en=class{styles;defaultParams;normalizer;constructor(e,t,n){this.styles=e,this.defaultParams=t,this.normalizer=n;}buildStyles(e,t){let n=new Map,r=Ui(e,this.defaultParams);return this.styles.styles.forEach(s=>{typeof s!="string"&&s.forEach((o,a)=>{o&&(o=Me(o,r,t));let l=this.normalizer.normalizePropertyName(a,t);o=this.normalizer.normalizeStyleValue(a,l,o,t),n.set(a,o);});}),n}};function Br(i,e,t){return new tn(i,e,t)}var tn=class{name;ast;_normalizer;transitionFactories=[];fallbackTransition;states=new Map;constructor(e,t,n){this.name=e,this.ast=t,this._normalizer=n,t.states.forEach(r=>{let s=r.options&&r.options.params||{};this.states.set(r.name,new en(r.style,s,n));}),zi(this.states,"true","1"),zi(this.states,"false","0"),t.transitions.forEach(r=>{this.transitionFactories.push(new ft(e,r,this.states));}),this.fallbackTransition=jr(e,this.states);}get containsQueries(){return this.ast.queryCount>0}matchTransition(e,t,n,r){return this.transitionFactories.find(o=>o.match(e,t,n,r))||null}matchStyles(e,t,n){return this.fallbackTransition.buildStyles(e,t,n)}};function jr(i,e,t){let n=[(o,a)=>true],r={type:S.Sequence,steps:[],options:null},s={type:S.Transition,animation:r,matchers:n,options:null,queryCount:0,depCount:0};return new ft(i,s,e)}function zi(i,e,t){i.has(e)?i.has(t)||i.set(t,i.get(e)):i.has(t)&&i.set(e,i.get(t));}var Vr=new Le,nn=class{bodyNode;_driver;_normalizer;_animations=new Map;_playersById=new Map;players=[];constructor(e,t,n){this.bodyNode=e,this._driver=t,this._normalizer=n;}register(e,t){let n=[],r=[],s=Gi(this._driver,t,n,r);if(n.length)throw Si();this._animations.set(e,s);}_buildPlayer(e,t,n){let r=e.element,s=Lt(this._normalizer,e.keyframes,t,n);return this._driver.animate(r,s,e.duration,e.delay,e.easing,[],true)}create(e,t,n={}){let r=[],s=this._animations.get(e),o,a=new Map;if(s?(o=$i(this._driver,t,s,Bt,nt,new Map,new Map,n,Vr,r),o.forEach(h=>{let u=x(a,h.element,new Map);h.postStyleProps.forEach(v=>u.set(v,null));})):(r.push(Ei()),o=[]),r.length)throw vi();a.forEach((h,u)=>{h.forEach((v,_)=>{h.set(_,this._driver.computeStyle(u,_,Y));});});let l=o.map(h=>{let u=a.get(h.element);return this._buildPlayer(h,new Map,u)}),c=se(l);return this._playersById.set(e,c),c.onDestroy(()=>this.destroy(e)),this.players.push(c),c}destroy(e){let t=this._getPlayer(e);t.destroy(),this._playersById.delete(e);let n=this.players.indexOf(t);n>=0&&this.players.splice(n,1);}_getPlayer(e){let t=this._playersById.get(e);if(!t)throw Ti();return t}listen(e,t,n,r){let s=et(t,"","","");return Je(this._getPlayer(e),n,s,r),()=>{}}command(e,t,n,r){if(n=="register"){this.register(e,r[0]);return}if(n=="create"){let o=r[0]||{};this.create(e,t,o);return}let s=this._getPlayer(e);switch(n){case "play":s.play();break;case "pause":s.pause();break;case "reset":s.reset();break;case "restart":s.restart();break;case "finish":s.finish();break;case "init":s.init();break;case "setPosition":s.setPosition(parseFloat(r[0]));break;case "destroy":this.destroy(e);break}}},qi="ng-animate-queued",Qr=".ng-animate-queued",$t="ng-animate-disabled",Gr=".ng-animate-disabled",$r="ng-star-inserted",Ur=".ng-star-inserted",Wr=[],Wi={namespaceId:"",setForRemoval:false,setForMove:false,hasAnimation:false,removedBeforeQueried:false},Hr={namespaceId:"",setForMove:false,setForRemoval:false,hasAnimation:false,removedBeforeQueried:true},Z="__ng_removed",xe=class{namespaceId;value;options;get params(){return this.options.params}constructor(e,t=""){this.namespaceId=t;let n=e&&e.hasOwnProperty("value"),r=n?e.value:e;if(this.value=Xr(r),n){let s=e,{value:o}=s,a=Kv(s,["value"]);this.options=a;}else this.options={};this.options.params||(this.options.params={});}absorbOptions(e){let t=e.params;if(t){let n=this.options.params;Object.keys(t).forEach(r=>{n[r]==null&&(n[r]=t[r]);});}}},Re="void",Ut=new xe(Re),rn=class{id;hostElement;_engine;players=[];_triggers=new Map;_queue=[];_elementListeners=new Map;_hostClassName;constructor(e,t,n){this.id=e,this.hostElement=t,this._engine=n,this._hostClassName="ng-tns-"+e,W(t,this._hostClassName);}listen(e,t,n,r){if(!this._triggers.has(t))throw bi();if(n==null||n.length==0)throw wi();if(!Zr(n))throw Ci();let s=x(this._elementListeners,e,[]),o={name:t,phase:n,callback:r};s.push(o);let a=x(this._engine.statesByElement,e,new Map);return a.has(t)||(W(e,ke),W(e,ke+"-"+t),a.set(t,Ut)),()=>{this._engine.afterFlush(()=>{let l=s.indexOf(o);l>=0&&s.splice(l,1),this._triggers.has(t)||a.delete(t);});}}register(e,t){return this._triggers.has(e)?false:(this._triggers.set(e,t),true)}_getTrigger(e){let t=this._triggers.get(e);if(!t)throw Pi();return t}trigger(e,t,n,r=true){let s=this._getTrigger(t),o=new ze(this.id,t,e),a=this._engine.statesByElement.get(e);a||(W(e,ke),W(e,ke+"-"+t),this._engine.statesByElement.set(e,a=new Map));let l=a.get(t),c=new xe(n,this.id);if(!(n&&n.hasOwnProperty("value"))&&l&&c.absorbOptions(l.options),a.set(t,c),l||(l=Ut),!(c.value===Re)&&l.value===c.value){if(!ts(l.params,c.params)){let g=[],P=s.matchStyles(l.value,l.params,g),A=s.matchStyles(c.value,c.params,g);g.length?this._engine.reportError(g):this._engine.afterFlush(()=>{ae(e,P),X(e,A);});}return}let v=x(this._engine.playersByElement,e,[]);v.forEach(g=>{g.namespaceId==this.id&&g.triggerName==t&&g.queued&&g.destroy();});let _=s.matchTransition(l.value,c.value,e,c.params),d=false;if(!_){if(!r)return;_=s.fallbackTransition,d=true;}return this._engine.totalQueuedPlayers++,this._queue.push({element:e,triggerName:t,transition:_,fromState:l,toState:c,player:o,isFallbackTransition:d}),d||(W(e,qi),o.onStart(()=>{Ae(e,qi);})),o.onDone(()=>{let g=this.players.indexOf(o);g>=0&&this.players.splice(g,1);let P=this._engine.playersByElement.get(e);if(P){let A=P.indexOf(o);A>=0&&P.splice(A,1);}}),this.players.push(o),v.push(o),o}deregister(e){this._triggers.delete(e),this._engine.statesByElement.forEach(t=>t.delete(e)),this._elementListeners.forEach((t,n)=>{this._elementListeners.set(n,t.filter(r=>r.name!=e));});}clearElementCache(e){this._engine.statesByElement.delete(e),this._elementListeners.delete(e);let t=this._engine.playersByElement.get(e);t&&(t.forEach(n=>n.destroy()),this._engine.playersByElement.delete(e));}_signalRemovalForInnerTriggers(e,t){let n=this._engine.driver.query(e,Fe,true);n.forEach(r=>{if(r[Z])return;let s=this._engine.fetchNamespacesByElement(r);s.size?s.forEach(o=>o.triggerLeaveAnimation(r,t,false,true)):this.clearElementCache(r);}),this._engine.afterFlushAnimationsDone(()=>n.forEach(r=>this.clearElementCache(r)));}triggerLeaveAnimation(e,t,n,r){let s=this._engine.statesByElement.get(e),o=new Map;if(s){let a=[];if(s.forEach((l,c)=>{if(o.set(c,l.value),this._triggers.has(c)){let h=this.trigger(e,c,Re,r);h&&a.push(h);}}),a.length)return this._engine.markElementAsRemoved(this.id,e,true,t,o),n&&se(a).onDone(()=>this._engine.processLeaveNode(e)),true}return  false}prepareLeaveAnimationListeners(e){let t=this._elementListeners.get(e),n=this._engine.statesByElement.get(e);if(t&&n){let r=new Set;t.forEach(s=>{let o=s.name;if(r.has(o))return;r.add(o);let l=this._triggers.get(o).fallbackTransition,c=n.get(o)||Ut,h=new xe(Re),u=new ze(this.id,o,e);this._engine.totalQueuedPlayers++,this._queue.push({element:e,triggerName:o,transition:l,fromState:c,toState:h,player:u,isFallbackTransition:true});});}}removeNode(e,t){let n=this._engine;if(e.childElementCount&&this._signalRemovalForInnerTriggers(e,t),this.triggerLeaveAnimation(e,t,true))return;let r=false;if(n.totalAnimations){let s=n.players.length?n.playersByQueriedElement.get(e):[];if(s&&s.length)r=true;else {let o=e;for(;o=o.parentNode;)if(n.statesByElement.get(o)){r=true;break}}}if(this.prepareLeaveAnimationListeners(e),r)n.markElementAsRemoved(this.id,e,false,t);else {let s=e[Z];(!s||s===Wi)&&(n.afterFlush(()=>this.clearElementCache(e)),n.destroyInnerAnimations(e),n._onRemovalComplete(e,t));}}insertNode(e,t){W(e,this._hostClassName);}drainQueuedTransitions(e){let t=[];return this._queue.forEach(n=>{let r=n.player;if(r.destroyed)return;let s=n.element,o=this._elementListeners.get(s);o&&o.forEach(a=>{if(a.name==n.triggerName){let l=et(s,n.triggerName,n.fromState.value,n.toState.value);l._data=e,Je(n.player,a.phase,l,a.callback);}}),r.markedForDestroy?this._engine.afterFlush(()=>{r.destroy();}):t.push(n);}),this._queue=[],t.sort((n,r)=>{let s=n.transition.ast.depCount,o=r.transition.ast.depCount;return s==0||o==0?s-o:this._engine.driver.containsElement(n.element,r.element)?1:-1})}destroy(e){this.players.forEach(t=>t.destroy()),this._signalRemovalForInnerTriggers(this.hostElement,e);}},sn=class{bodyNode;driver;_normalizer;players=[];newHostElements=new Map;playersByElement=new Map;playersByQueriedElement=new Map;statesByElement=new Map;disabledNodes=new Set;totalAnimations=0;totalQueuedPlayers=0;_namespaceLookup={};_namespaceList=[];_flushFns=[];_whenQuietFns=[];namespacesByHostElement=new Map;collectedEnterElements=[];collectedLeaveElements=[];onRemovalComplete=(e,t)=>{};_onRemovalComplete(e,t){this.onRemovalComplete(e,t);}constructor(e,t,n){this.bodyNode=e,this.driver=t,this._normalizer=n;}get queuedPlayers(){let e=[];return this._namespaceList.forEach(t=>{t.players.forEach(n=>{n.queued&&e.push(n);});}),e}createNamespace(e,t){let n=new rn(e,t,this);return this.bodyNode&&this.driver.containsElement(this.bodyNode,t)?this._balanceNamespaceList(n,t):(this.newHostElements.set(t,n),this.collectEnterElement(t)),this._namespaceLookup[e]=n}_balanceNamespaceList(e,t){let n=this._namespaceList,r=this.namespacesByHostElement;if(n.length-1>=0){let o=false,a=this.driver.getParentElement(t);for(;a;){let l=r.get(a);if(l){let c=n.indexOf(l);n.splice(c+1,0,e),o=true;break}a=this.driver.getParentElement(a);}o||n.unshift(e);}else n.push(e);return r.set(t,e),e}register(e,t){let n=this._namespaceLookup[e];return n||(n=this.createNamespace(e,t)),n}registerTrigger(e,t,n){let r=this._namespaceLookup[e];r&&r.register(t,n)&&this.totalAnimations++;}destroy(e,t){e&&(this.afterFlush(()=>{}),this.afterFlushAnimationsDone(()=>{let n=this._fetchNamespace(e);this.namespacesByHostElement.delete(n.hostElement);let r=this._namespaceList.indexOf(n);r>=0&&this._namespaceList.splice(r,1),n.destroy(t),delete this._namespaceLookup[e];}));}_fetchNamespace(e){return this._namespaceLookup[e]}fetchNamespacesByElement(e){let t=new Set,n=this.statesByElement.get(e);if(n){for(let r of n.values())if(r.namespaceId){let s=this._fetchNamespace(r.namespaceId);s&&t.add(s);}}return t}trigger(e,t,n,r){if(lt(t)){let s=this._fetchNamespace(e);if(s)return s.trigger(t,n,r),true}return  false}insertNode(e,t,n,r){if(!lt(t))return;let s=t[Z];if(s&&s.setForRemoval){s.setForRemoval=false,s.setForMove=true;let o=this.collectedLeaveElements.indexOf(t);o>=0&&this.collectedLeaveElements.splice(o,1);}if(e){let o=this._fetchNamespace(e);o&&o.insertNode(t,n);}r&&this.collectEnterElement(t);}collectEnterElement(e){this.collectedEnterElements.push(e);}markElementAsDisabled(e,t){t?this.disabledNodes.has(e)||(this.disabledNodes.add(e),W(e,$t)):this.disabledNodes.has(e)&&(this.disabledNodes.delete(e),Ae(e,$t));}removeNode(e,t,n){if(lt(t)){let r=e?this._fetchNamespace(e):null;r?r.removeNode(t,n):this.markElementAsRemoved(e,t,false,n);let s=this.namespacesByHostElement.get(t);s&&s.id!==e&&s.removeNode(t,n);}else this._onRemovalComplete(t,n);}markElementAsRemoved(e,t,n,r,s){this.collectedLeaveElements.push(t),t[Z]={namespaceId:e,setForRemoval:r,hasAnimation:n,removedBeforeQueried:false,previousTriggersValues:s};}listen(e,t,n,r,s){return lt(t)?this._fetchNamespace(e).listen(t,n,r,s):()=>{}}_buildInstruction(e,t,n,r,s){return e.transition.build(this.driver,e.element,e.fromState.value,e.toState.value,n,r,e.fromState.options,e.toState.options,t,s)}destroyInnerAnimations(e){let t=this.driver.query(e,Fe,true);t.forEach(n=>this.destroyActiveAnimationsForElement(n)),this.playersByQueriedElement.size!=0&&(t=this.driver.query(e,it,true),t.forEach(n=>this.finishActiveQueriedAnimationOnElement(n)));}destroyActiveAnimationsForElement(e){let t=this.playersByElement.get(e);t&&t.forEach(n=>{n.queued?n.markedForDestroy=true:n.destroy();});}finishActiveQueriedAnimationOnElement(e){let t=this.playersByQueriedElement.get(e);t&&t.forEach(n=>n.finish());}whenRenderingDone(){return new Promise(e=>{if(this.players.length)return se(this.players).onDone(()=>e());e();})}processLeaveNode(e){let t=e[Z];if(t&&t.setForRemoval){if(e[Z]=Wi,t.namespaceId){this.destroyInnerAnimations(e);let n=this._fetchNamespace(t.namespaceId);n&&n.clearElementCache(e);}this._onRemovalComplete(e,t.setForRemoval);}e.classList?.contains($t)&&this.markElementAsDisabled(e,false),this.driver.query(e,Gr,true).forEach(n=>{this.markElementAsDisabled(n,false);});}flush(e=-1){let t=[];if(this.newHostElements.size&&(this.newHostElements.forEach((n,r)=>this._balanceNamespaceList(n,r)),this.newHostElements.clear()),this.totalAnimations&&this.collectedEnterElements.length)for(let n=0;n<this.collectedEnterElements.length;n++){let r=this.collectedEnterElements[n];W(r,$r);}if(this._namespaceList.length&&(this.totalQueuedPlayers||this.collectedLeaveElements.length)){let n=[];try{t=this._flushAnimations(n,e);}finally{for(let r=0;r<n.length;r++)n[r]();}}else for(let n=0;n<this.collectedLeaveElements.length;n++){let r=this.collectedLeaveElements[n];this.processLeaveNode(r);}if(this.totalQueuedPlayers=0,this.collectedEnterElements.length=0,this.collectedLeaveElements.length=0,this._flushFns.forEach(n=>n()),this._flushFns=[],this._whenQuietFns.length){let n=this._whenQuietFns;this._whenQuietFns=[],t.length?se(t).onDone(()=>{n.forEach(r=>r());}):n.forEach(r=>r());}}reportError(e){throw Mi()}_flushAnimations(e,t){let n=new Le,r=[],s=new Map,o=[],a=new Map,l=new Map,c=new Map,h=new Set;this.disabledNodes.forEach(m=>{h.add(m);let f=this.driver.query(m,Qr,true);for(let p=0;p<f.length;p++)h.add(f[p]);});let u=this.bodyNode,v=Array.from(this.statesByElement.keys()),_=ji(v,this.collectedEnterElements),d=new Map,g=0;_.forEach((m,f)=>{let p=Bt+g++;d.set(f,p),m.forEach(T=>W(T,p));});let P=[],A=new Set,N=new Set;for(let m=0;m<this.collectedLeaveElements.length;m++){let f=this.collectedLeaveElements[m],p=f[Z];p&&p.setForRemoval&&(P.push(f),A.add(f),p.hasAnimation?this.driver.query(f,Ur,true).forEach(T=>A.add(T)):N.add(f));}let F=new Map,D=ji(v,Array.from(A));D.forEach((m,f)=>{let p=nt+g++;F.set(f,p),m.forEach(T=>W(T,p));}),e.push(()=>{_.forEach((m,f)=>{let p=d.get(f);m.forEach(T=>Ae(T,p));}),D.forEach((m,f)=>{let p=F.get(f);m.forEach(T=>Ae(T,p));}),P.forEach(m=>{this.processLeaveNode(m);});});let _e=[],J=[];for(let m=this._namespaceList.length-1;m>=0;m--)this._namespaceList[m].drainQueuedTransitions(t).forEach(p=>{let T=p.player,O=p.element;if(_e.push(T),this.collectedEnterElements.length){let k=O[Z];if(k&&k.setForMove){if(k.previousTriggersValues&&k.previousTriggersValues.has(p.triggerName)){let ue=k.previousTriggersValues.get(p.triggerName),j=this.statesByElement.get(p.element);if(j&&j.has(p.triggerName)){let Ke=j.get(p.triggerName);Ke.value=ue,j.set(p.triggerName,Ke);}}T.destroy();return}}let ee=!u||!this.driver.containsElement(u,O),q=F.get(O),oe=d.get(O),M=this._buildInstruction(p,n,oe,q,ee);if(M.errors&&M.errors.length){J.push(M);return}if(ee){T.onStart(()=>ae(O,M.fromStyles)),T.onDestroy(()=>X(O,M.toStyles)),r.push(T);return}if(p.isFallbackTransition){T.onStart(()=>ae(O,M.fromStyles)),T.onDestroy(()=>X(O,M.toStyles)),r.push(T);return}let fn=[];M.timelines.forEach(k=>{k.stretchStartingKeyframe=true,this.disabledNodes.has(k.element)||fn.push(k);}),M.timelines=fn,n.append(O,M.timelines);let ur={instruction:M,player:T,element:O};o.push(ur),M.queriedElements.forEach(k=>x(a,k,[]).push(T)),M.preStyleProps.forEach((k,ue)=>{if(k.size){let j=l.get(ue);j||l.set(ue,j=new Set),k.forEach((Ke,vt)=>j.add(vt));}}),M.postStyleProps.forEach((k,ue)=>{let j=c.get(ue);j||c.set(ue,j=new Set),k.forEach((Ke,vt)=>j.add(vt));});});if(J.length){let m=[];J.forEach(f=>{m.push(Ai(f.triggerName,f.errors));}),_e.forEach(f=>f.destroy()),this.reportError(m);}let I=new Map,R=new Map;o.forEach(m=>{let f=m.element;n.has(f)&&(R.set(f,f),this._beforeAnimationBuild(m.player.namespaceId,m.instruction,I));}),r.forEach(m=>{let f=m.element;this._getPreviousPlayers(f,false,m.namespaceId,m.triggerName,null).forEach(T=>{x(I,f,[]).push(T),T.destroy();});});let le=P.filter(m=>Vi(m,l,c)),Se=new Map;Bi(Se,this.driver,N,c,Y).forEach(m=>{Vi(m,l,c)&&le.push(m);});let ce=new Map;_.forEach((m,f)=>{Bi(ce,this.driver,new Set(m),l,De);}),le.forEach(m=>{let f=Se.get(m),p=ce.get(m);Se.set(m,new Map([...f?.entries()??[],...p?.entries()??[]]));});let Et=[],mn=[],dn={};o.forEach(m=>{let{element:f,player:p,instruction:T}=m;if(n.has(f)){if(h.has(f)){p.onDestroy(()=>X(f,T.toStyles)),p.disabled=true,p.overrideTotalTime(T.totalTime),r.push(p);return}let O=dn;if(R.size>1){let q=f,oe=[];for(;q=q.parentNode;){let M=R.get(q);if(M){O=M;break}oe.push(q);}oe.forEach(M=>R.set(M,O));}let ee=this._buildAnimation(p.namespaceId,T,I,s,ce,Se);if(p.setRealPlayer(ee),O===dn)Et.push(p);else {let q=this.playersByElement.get(O);q&&q.length&&(p.parentPlayer=se(q)),r.push(p);}}else ae(f,T.fromStyles),p.onDestroy(()=>X(f,T.toStyles)),mn.push(p),h.has(f)&&r.push(p);}),mn.forEach(m=>{let f=s.get(m.element);if(f&&f.length){let p=se(f);m.setRealPlayer(p);}}),r.forEach(m=>{m.parentPlayer?m.syncPlayerEvents(m.parentPlayer):m.destroy();});for(let m=0;m<P.length;m++){let f=P[m],p=f[Z];if(Ae(f,nt),p&&p.hasAnimation)continue;let T=[];if(a.size){let ee=a.get(f);ee&&ee.length&&T.push(...ee);let q=this.driver.query(f,it,true);for(let oe=0;oe<q.length;oe++){let M=a.get(q[oe]);M&&M.length&&T.push(...M);}}let O=T.filter(ee=>!ee.destroyed);O.length?Jr(this,f,O):this.processLeaveNode(f);}return P.length=0,Et.forEach(m=>{this.players.push(m),m.onDone(()=>{m.destroy();let f=this.players.indexOf(m);this.players.splice(f,1);}),m.play();}),Et}afterFlush(e){this._flushFns.push(e);}afterFlushAnimationsDone(e){this._whenQuietFns.push(e);}_getPreviousPlayers(e,t,n,r,s){let o=[];if(t){let a=this.playersByQueriedElement.get(e);a&&(o=a);}else {let a=this.playersByElement.get(e);if(a){let l=!s||s==Re;a.forEach(c=>{c.queued||!l&&c.triggerName!=r||o.push(c);});}}return (n||r)&&(o=o.filter(a=>!(n&&n!=a.namespaceId||r&&r!=a.triggerName))),o}_beforeAnimationBuild(e,t,n){let r=t.triggerName,s=t.element,o=t.isRemovalTransition?void 0:e,a=t.isRemovalTransition?void 0:r;for(let l of t.timelines){let c=l.element,h=c!==s,u=x(n,c,[]);this._getPreviousPlayers(c,h,o,a,t.toState).forEach(_=>{let d=_.getRealPlayer();d.beforeDestroy&&d.beforeDestroy(),_.destroy(),u.push(_);});}ae(s,t.fromStyles);}_buildAnimation(e,t,n,r,s,o){let a=t.triggerName,l=t.element,c=[],h=new Set,u=new Set,v=t.timelines.map(d=>{let g=d.element;h.add(g);let P=g[Z];if(P&&P.removedBeforeQueried)return new re(d.duration,d.delay);let A=g!==l,N=es((n.get(g)||Wr).map(I=>I.getRealPlayer())).filter(I=>{let R=I;return R.element?R.element===g:false}),F=s.get(g),D=o.get(g),_e=Lt(this._normalizer,d.keyframes,F,D),J=this._buildPlayer(d,_e,N);if(d.subTimeline&&r&&u.add(g),A){let I=new ze(e,a,g);I.setRealPlayer(J),c.push(I);}return J});c.forEach(d=>{x(this.playersByQueriedElement,d.element,[]).push(d),d.onDone(()=>Yr(this.playersByQueriedElement,d.element,d));}),h.forEach(d=>W(d,jt));let _=se(v);return _.onDestroy(()=>{h.forEach(d=>Ae(d,jt)),X(l,t.toStyles);}),u.forEach(d=>{x(r,d,[]).push(_);}),_}_buildPlayer(e,t,n){return t.length>0?this.driver.animate(e.element,t,e.duration,e.delay,e.easing,n):new re(e.duration,e.delay)}},ze=class{namespaceId;triggerName;element;_player=new re;_containsRealPlayer=false;_queuedCallbacks=new Map;destroyed=false;parentPlayer=null;markedForDestroy=false;disabled=false;queued=true;totalTime=0;constructor(e,t,n){this.namespaceId=e,this.triggerName=t,this.element=n;}setRealPlayer(e){this._containsRealPlayer||(this._player=e,this._queuedCallbacks.forEach((t,n)=>{t.forEach(r=>Je(e,n,void 0,r));}),this._queuedCallbacks.clear(),this._containsRealPlayer=true,this.overrideTotalTime(e.totalTime),this.queued=false);}getRealPlayer(){return this._player}overrideTotalTime(e){this.totalTime=e;}syncPlayerEvents(e){let t=this._player;t.triggerCallback&&e.onStart(()=>t.triggerCallback("start")),e.onDone(()=>this.finish()),e.onDestroy(()=>this.destroy());}_queueEvent(e,t){x(this._queuedCallbacks,e,[]).push(t);}onDone(e){this.queued&&this._queueEvent("done",e),this._player.onDone(e);}onStart(e){this.queued&&this._queueEvent("start",e),this._player.onStart(e);}onDestroy(e){this.queued&&this._queueEvent("destroy",e),this._player.onDestroy(e);}init(){this._player.init();}hasStarted(){return this.queued?false:this._player.hasStarted()}play(){!this.queued&&this._player.play();}pause(){!this.queued&&this._player.pause();}restart(){!this.queued&&this._player.restart();}finish(){this._player.finish();}destroy(){this.destroyed=true,this._player.destroy();}reset(){!this.queued&&this._player.reset();}setPosition(e){this.queued||this._player.setPosition(e);}getPosition(){return this.queued?0:this._player.getPosition()}triggerCallback(e){let t=this._player;t.triggerCallback&&t.triggerCallback(e);}};function Yr(i,e,t){let n=i.get(e);if(n){if(n.length){let r=n.indexOf(t);n.splice(r,1);}n.length==0&&i.delete(e);}return n}function Xr(i){return i??null}function lt(i){return i&&i.nodeType===1}function Zr(i){return i=="start"||i=="done"}function Ki(i,e){let t=i.style.display;return i.style.display=e??"none",t}function Bi(i,e,t,n,r){let s=[];t.forEach(l=>s.push(Ki(l)));let o=[];n.forEach((l,c)=>{let h=new Map;l.forEach(u=>{let v=e.computeStyle(c,u,r);h.set(u,v),(!v||v.length==0)&&(c[Z]=Hr,o.push(c));}),i.set(c,h);});let a=0;return t.forEach(l=>Ki(l,s[a++])),o}function ji(i,e){let t=new Map;if(i.forEach(a=>t.set(a,[])),e.length==0)return t;let n=1,r=new Set(e),s=new Map;function o(a){if(!a)return n;let l=s.get(a);if(l)return l;let c=a.parentNode;return t.has(c)?l=c:r.has(c)?l=n:l=o(c),s.set(a,l),l}return e.forEach(a=>{let l=o(a);l!==n&&t.get(l).push(a);}),t}function W(i,e){i.classList?.add(e);}function Ae(i,e){i.classList?.remove(e);}function Jr(i,e,t){se(t).onDone(()=>i.processLeaveNode(e));}function es(i){let e=[];return Hi(i,e),e}function Hi(i,e){for(let t=0;t<i.length;t++){let n=i[t];n instanceof Ce?Hi(n.players,e):e.push(n);}}function ts(i,e){let t=Object.keys(i),n=Object.keys(e);if(t.length!=n.length)return  false;for(let r=0;r<t.length;r++){let s=t[r];if(!e.hasOwnProperty(s)||i[s]!==e[s])return  false}return  true}function Vi(i,e,t){let n=t.get(i);if(!n)return  false;let r=e.get(i);return r?n.forEach(s=>r.add(s)):e.set(i,n),t.delete(i),true}var Ne=class{_driver;_normalizer;_transitionEngine;_timelineEngine;_triggerCache={};onRemovalComplete=(e,t)=>{};constructor(e,t,n){this._driver=t,this._normalizer=n,this._transitionEngine=new sn(e.body,t,n),this._timelineEngine=new nn(e.body,t,n),this._transitionEngine.onRemovalComplete=(r,s)=>this.onRemovalComplete(r,s);}registerTrigger(e,t,n,r,s){let o=e+"-"+r,a=this._triggerCache[o];if(!a){let l=[],c=[],h=Gi(this._driver,s,l,c);if(l.length)throw _i();a=Br(r,h,this._normalizer),this._triggerCache[o]=a;}this._transitionEngine.registerTrigger(t,r,a);}register(e,t){this._transitionEngine.register(e,t);}destroy(e,t){this._transitionEngine.destroy(e,t);}onInsert(e,t,n,r){this._transitionEngine.insertNode(e,t,n,r);}onRemove(e,t,n){this._transitionEngine.removeNode(e,t,n);}disableAnimations(e,t){this._transitionEngine.markElementAsDisabled(e,t);}process(e,t,n,r){if(n.charAt(0)=="@"){let[s,o]=xt(n),a=r;this._timelineEngine.command(s,t,o,a);}else this._transitionEngine.trigger(e,t,n,r);}listen(e,t,n,r,s){if(n.charAt(0)=="@"){let[o,a]=xt(n);return this._timelineEngine.listen(o,t,a,s)}return this._transitionEngine.listen(e,t,n,r,s)}flush(e=-1){this._transitionEngine.flush(e);}get players(){return [...this._transitionEngine.players,...this._timelineEngine.players]}whenRenderingDone(){return this._transitionEngine.whenRenderingDone()}afterFlushAnimationsDone(e){this._transitionEngine.afterFlushAnimationsDone(e);}};function ns(i,e){let t=null,n=null;return Array.isArray(e)&&e.length?(t=Wt(e[0]),e.length>1&&(n=Wt(e[e.length-1]))):e instanceof Map&&(t=Wt(e)),t||n?new is(i,t,n):null}var is=(()=>{class i{_element;_startStyles;_endStyles;static initialStylesByElement=new WeakMap;_state=0;_initialStyles;constructor(t,n,r){this._element=t,this._startStyles=n,this._endStyles=r;let s=i.initialStylesByElement.get(t);s||i.initialStylesByElement.set(t,s=new Map),this._initialStyles=s;}start(){this._state<1&&(this._startStyles&&X(this._element,this._startStyles,this._initialStyles),this._state=1);}finish(){this.start(),this._state<2&&(X(this._element,this._initialStyles),this._endStyles&&(X(this._element,this._endStyles),this._endStyles=null),this._state=1);}destroy(){this.finish(),this._state<3&&(i.initialStylesByElement.delete(this._element),this._startStyles&&(ae(this._element,this._startStyles),this._endStyles=null),this._endStyles&&(ae(this._element,this._endStyles),this._endStyles=null),X(this._element,this._initialStyles),this._state=3);}}return i})();function Wt(i){let e=null;return i.forEach((t,n)=>{rs(n)&&(e=e||new Map,e.set(n,t));}),e}function rs(i){return i==="display"||i==="position"}var pt=class{element;keyframes;options;_specialStyles;_onDoneFns=[];_onStartFns=[];_onDestroyFns=[];_duration;_delay;_initialized=false;_finished=false;_started=false;_destroyed=false;_finalKeyframe;_originalOnDoneFns=[];_originalOnStartFns=[];domPlayer=null;time=0;parentPlayer=null;currentSnapshot=new Map;constructor(e,t,n,r){this.element=e,this.keyframes=t,this.options=n,this._specialStyles=r,this._duration=n.duration,this._delay=n.delay||0,this.time=this._duration+this._delay;}_onFinish(){this._finished||(this._finished=true,this._onDoneFns.forEach(e=>e()),this._onDoneFns=[]);}init(){this._buildPlayer()&&this._preparePlayerBeforeStart();}_buildPlayer(){if(this._initialized)return this.domPlayer;this._initialized=true;let e=this.keyframes,t=this._triggerWebAnimation(this.element,e,this.options);if(!t)return this._onFinish(),null;this.domPlayer=t,this._finalKeyframe=e.length?e[e.length-1]:new Map;let n=()=>this._onFinish();return t.addEventListener("finish",n),this.onDestroy(()=>{t.removeEventListener("finish",n);}),t}_preparePlayerBeforeStart(){this._delay?this._resetDomPlayerState():this.domPlayer?.pause();}_convertKeyframesToObject(e){let t=[];return e.forEach(n=>{t.push(Object.fromEntries(n));}),t}_triggerWebAnimation(e,t,n){let r=this._convertKeyframesToObject(t);try{return e.animate(r,n)}catch(s){return null}}onStart(e){this._originalOnStartFns.push(e),this._onStartFns.push(e);}onDone(e){this._originalOnDoneFns.push(e),this._onDoneFns.push(e);}onDestroy(e){this._onDestroyFns.push(e);}play(){let e=this._buildPlayer();e&&(this.hasStarted()||(this._onStartFns.forEach(t=>t()),this._onStartFns=[],this._started=true,this._specialStyles&&this._specialStyles.start()),e.play());}pause(){this.init(),this.domPlayer?.pause();}finish(){this.init(),this.domPlayer&&(this._specialStyles&&this._specialStyles.finish(),this._onFinish(),this.domPlayer.finish());}reset(){this._resetDomPlayerState(),this._destroyed=false,this._finished=false,this._started=false,this._onStartFns=this._originalOnStartFns,this._onDoneFns=this._originalOnDoneFns;}_resetDomPlayerState(){this.domPlayer?.cancel();}restart(){this.reset(),this.play();}hasStarted(){return this._started}destroy(){this._destroyed||(this._destroyed=true,this._resetDomPlayerState(),this._onFinish(),this._specialStyles&&this._specialStyles.destroy(),this._onDestroyFns.forEach(e=>e()),this._onDestroyFns=[]);}setPosition(e){this.domPlayer||this.init(),this.domPlayer&&(this.domPlayer.currentTime=e*this.time);}getPosition(){return this.domPlayer?+(this.domPlayer.currentTime??0)/this.time:this._initialized?1:0}get totalTime(){return this._delay+this._duration}beforeDestroy(){let e=new Map;this.hasStarted()&&this._finalKeyframe.forEach((n,r)=>{r!=="offset"&&e.set(r,this._finished?n:st(this.element,r));}),this.currentSnapshot=e;}triggerCallback(e){let t=e==="start"?this._onStartFns:this._onDoneFns;t.forEach(n=>n()),t.length=0;}},gt=class{validateStyleProperty(e){return  true}validateAnimatableStyleProperty(e){return  true}containsElement(e,t){return zt(e,t)}getParentElement(e){return tt(e)}query(e,t,n){return qt(e,t,n)}computeStyle(e,t,n){return st(e,t)}animate(e,t,n,r,s,o=[]){let a=r==0?"both":"forwards",l={duration:n,delay:r,fill:a};s&&(l.easing=s);let c=new Map,h=o.filter(_=>_ instanceof pt);ki(n,r)&&h.forEach(_=>{_.currentSnapshot.forEach((d,g)=>c.set(g,d));});let u=Oi(t).map(_=>new Map(_));u=Fi(e,u,c);let v=ns(e,u);return new pt(e,u,l,v)}};var ct="@",Yi="@.disabled",yt=class{namespaceId;delegate;engine;_onDestroy;\u0275type=0;constructor(e,t,n,r){this.namespaceId=e,this.delegate=t,this.engine=n,this._onDestroy=r;}get data(){return this.delegate.data}destroyNode(e){this.delegate.destroyNode?.(e);}destroy(){this.engine.destroy(this.namespaceId,this.delegate),this.engine.afterFlushAnimationsDone(()=>{queueMicrotask(()=>{this.delegate.destroy();});}),this._onDestroy?.();}createElement(e,t){return this.delegate.createElement(e,t)}createComment(e){return this.delegate.createComment(e)}createText(e){return this.delegate.createText(e)}appendChild(e,t){this.delegate.appendChild(e,t),this.engine.onInsert(this.namespaceId,t,e,false);}insertBefore(e,t,n,r=true){this.delegate.insertBefore(e,t,n),this.engine.onInsert(this.namespaceId,t,e,r);}removeChild(e,t,n,r){if(r){this.delegate.removeChild(e,t,n,r);return}this.parentNode(t)&&this.engine.onRemove(this.namespaceId,t,this.delegate);}selectRootElement(e,t){return this.delegate.selectRootElement(e,t)}parentNode(e){return this.delegate.parentNode(e)}nextSibling(e){return this.delegate.nextSibling(e)}setAttribute(e,t,n,r){this.delegate.setAttribute(e,t,n,r);}removeAttribute(e,t,n){this.delegate.removeAttribute(e,t,n);}addClass(e,t){this.delegate.addClass(e,t);}removeClass(e,t){this.delegate.removeClass(e,t);}setStyle(e,t,n,r){this.delegate.setStyle(e,t,n,r);}removeStyle(e,t,n){this.delegate.removeStyle(e,t,n);}setProperty(e,t,n){t.charAt(0)==ct&&t==Yi?this.disableAnimations(e,!!n):this.delegate.setProperty(e,t,n);}setValue(e,t){this.delegate.setValue(e,t);}listen(e,t,n,r){return this.delegate.listen(e,t,n,r)}disableAnimations(e,t){this.engine.disableAnimations(e,t);}},on=class extends yt{factory;constructor(e,t,n,r,s){super(t,n,r,s),this.factory=e,this.namespaceId=t;}setProperty(e,t,n){t.charAt(0)==ct?t.charAt(1)=="."&&t==Yi?(n=n===void 0?true:!!n,this.disableAnimations(e,n)):this.engine.process(this.namespaceId,e,t.slice(1),n):this.delegate.setProperty(e,t,n);}listen(e,t,n,r){if(t.charAt(0)==ct){let s=ss(e),o=t.slice(1),a="";return o.charAt(0)!=ct&&([o,a]=os(o)),this.engine.listen(this.namespaceId,s,o,a,l=>{let c=l._data||-1;this.factory.scheduleListenerCallback(c,n,l);})}return this.delegate.listen(e,t,n,r)}};function ss(i){switch(i){case "body":return document.body;case "document":return document;case "window":return window;default:return i}}function os(i){let e=i.indexOf("."),t=i.substring(0,e),n=i.slice(e+1);return [t,n]}var _t=class{delegate;engine;_zone;_currentId=0;_microtaskId=1;_animationCallbacksBuffer=[];_rendererCache=new Map;_cdRecurDepth=0;constructor(e,t,n){this.delegate=e,this.engine=t,this._zone=n,t.onRemovalComplete=(r,s)=>{s?.removeChild(null,r);};}createRenderer(e,t){let r=this.delegate.createRenderer(e,t);if(!e||!t?.data?.animation){let c=this._rendererCache,h=c.get(r);if(!h){let u=()=>c.delete(r);h=new yt("",r,this.engine,u),c.set(r,h);}return h}let s=t.id,o=t.id+"-"+this._currentId;this._currentId++,this.engine.register(o,e);let a=c=>{Array.isArray(c)?c.forEach(a):this.engine.registerTrigger(s,o,e,c.name,c);};return t.data.animation.forEach(a),new on(this,o,r,this.engine)}begin(){this._cdRecurDepth++,this.delegate.begin&&this.delegate.begin();}_scheduleCountTask(){queueMicrotask(()=>{this._microtaskId++;});}scheduleListenerCallback(e,t,n){if(e>=0&&e<this._microtaskId){this._zone.run(()=>t(n));return}let r=this._animationCallbacksBuffer;r.length==0&&queueMicrotask(()=>{this._zone.run(()=>{r.forEach(s=>{let[o,a]=s;o(a);}),this._animationCallbacksBuffer=[];});}),r.push([t,n]);}end(){this._cdRecurDepth--,this._cdRecurDepth==0&&this._zone.runOutsideAngular(()=>{this._scheduleCountTask(),this.engine.flush(this._microtaskId);}),this.delegate.end&&this.delegate.end();}whenRenderingDone(){return this.engine.whenRenderingDone()}componentReplaced(e){this.engine.flush(),this.delegate.componentReplaced?.(e);}};var ls=(()=>{class i extends Ne{constructor(t,n,r){super(t,n,r);}ngOnDestroy(){this.flush();}static \u0275fac=function(n){return new(n||i)(E(S$1),E(ge),E(ye))};static \u0275prov=N({token:i,factory:i.\u0275fac})}return i})();function cs(){return new ut}function us(){return new _t(d(og),d(Ne),d(w))}var Zi=[{provide:ye,useFactory:cs},{provide:Ne,useClass:ls},{provide:Je$1,useFactory:us}],hs=[{provide:ge,useClass:an},{provide:Us,useValue:"NoopAnimations"},...Zi],Xi=[{provide:ge,useFactory:()=>new gt},{provide:Us,useFactory:()=>"BrowserAnimations"},...Zi],Ji=(()=>{class i{static withConfig(t){return {ngModule:i,providers:t.disableAnimations?hs:Xi}}static \u0275fac=function(n){return new(n||i)};static \u0275mod=M({type:i});static \u0275inj=I({providers:Xi,imports:[mN]})}return i})();var un=(()=>{class i{constructor(t,n){this.tokenServ=t,this.router=n;}canActivate(t,n){return !!this.tokenServ.token}canLoad(t,n){return !!this.tokenServ.token}static{this.\u0275fac=function(n){return new(n||i)(E(p),E(In))};}static{this.\u0275prov=N({token:i,factory:i.\u0275fac,providedIn:"root"});}}return i})();function ys(i,e){i&1&&(L(0,"mat-error"),Un(1,"Le nom est requis"),G());}function _s(i,e){i&1&&(L(0,"mat-error"),Un(1,"L'email est requis"),G());}function Ss(i,e){i&1&&(L(0,"mat-error"),Un(1,"Email invalide"),G());}function Es(i,e){i&1&&(L(0,"mat-error"),Un(1,"Le mot de passe est requis"),G());}function vs(i,e){i&1&&(L(0,"mat-error"),Un(1,"Minimum 8 caract\xE8res"),G());}var St=(()=>{class i{constructor(t,n,r){this.notService=t,this.authService=n,this.dialogRef=r,this.userForm=new iu({nom:new XC("",[Uo.required]),email:new XC("",[Uo.required,Uo.email]),mdp:new XC("",[Uo.required,Uo.minLength(8)])});}ngOnInit(){}onNoClick(){this.dialogRef.close();}save(){this.userForm.valid?this.authService.authUser(this.userForm.value):this.notService.openSnackBar("formulaire non valide","inscription");}reset(){this.userForm=new iu({nom:new XC("",[Uo.required]),email:new XC("",[Uo.required,Uo.email]),mdp:new XC("",[Uo.required,Uo.minLength(8)])});}static{this.\u0275fac=function(n){return new(n||i)(O(m),O(U),O(Nu))};}static{this.\u0275cmp=Z$1({type:i,selectors:[["app-inscription"]],standalone:false,decls:26,vars:6,consts:[["mat-dialog-title",""],[1,"formulaire",3,"formGroup"],["appearance","outline"],["matInput","","formControlName","nom"],["matInput","","formControlName","email","type","email"],["matInput","","formControlName","mdp","type","password"],["align","end"],["mat-button","",3,"click"],["mat-raised-button","","color","primary",3,"click"]],template:function(n,r){n&1&&(L(0,"h2",0),Un(1,"Inscription"),G(),L(2,"mat-dialog-content")(3,"form",1)(4,"mat-form-field",2)(5,"mat-label"),Un(6,"Nom"),G(),Fe$1(7,"input",3),rk(),Ce$1(8,ys,2,0,"mat-error"),G(),L(9,"mat-form-field",2)(10,"mat-label"),Un(11,"Email"),G(),Fe$1(12,"input",4),rk(),Ce$1(13,_s,2,0,"mat-error"),Ce$1(14,Ss,2,0,"mat-error"),G(),L(15,"mat-form-field",2)(16,"mat-label"),Un(17,"Mot de passe"),G(),Fe$1(18,"input",5),rk(),Ce$1(19,Es,2,0,"mat-error"),Ce$1(20,vs,2,0,"mat-error"),G()()(),L(21,"mat-dialog-actions",6)(22,"button",7),pe$1("click",function(){return r.onNoClick()}),Un(23,"Annuler"),G(),L(24,"button",8),pe$1("click",function(){return r.save()}),Un(25,"S'inscrire"),G()()),n&2&&(V(3),He("formGroup",r.userForm),V(4),sk(),V(),Ee(r.userForm.get("nom")?.hasError("required")?8:-1),V(4),sk(),V(),Ee(r.userForm.get("email")?.hasError("required")?13:-1),V(),Ee(r.userForm.get("email")?.hasError("email")?14:-1),V(4),sk(),V(),Ee(r.userForm.get("mdp")?.hasError("required")?19:-1),V(),Ee(r.userForm.get("mdp")?.hasError("minlength")?20:-1));},dependencies:[AK,OK,NK,tie,nv,Hu,L0,v0,wY,kC,yY,bY,lu,xO],styles:["[_nghost-%COMP%]{display:block}section[_ngcontent-%COMP%]{padding:8px 0}.formulaire[_ngcontent-%COMP%]{display:flex;flex-direction:column;gap:4px;width:100%}.formulaire[_ngcontent-%COMP%]   mat-form-field[_ngcontent-%COMP%]{width:100%}"],changeDetection:1});}}return i})();function Ts(i,e){if(i&1&&(L(0,"mat-error"),Un(1),G()),i&2){let t=ht$1();V(),Xi$1(" ",t.l.t.ID_VALIDE," ");}}function bs(i,e){if(i&1&&(L(0,"mat-error"),Un(1),G()),i&2){let t=ht$1();V(),Xi$1(" ",t.l.t.PASSE_VALIDE," ");}}var qe=(()=>{class i{constructor(t,n,r){this.authService=t,this.l=n,this.dialog=r,this.con={};}ngOnInit(){this.l.getLangue(this.l.langage);}authentifier(){this.con.compte&&this.con.mdp&&this.authService.authLocalUser(this.con);}openDialog(t){t.preventDefault(),this.dialog.open(St,{width:"550px",data:{}}).afterClosed().subscribe(r=>{console.log("The dialog was closed");});}static{this.\u0275fac=function(n){return new(n||i)(O(U),O(m),O(QE))};}static{this.\u0275cmp=Z$1({type:i,selectors:[["app-connexion"]],standalone:false,decls:23,vars:12,consts:[["f","ngForm"],[1,"logo"],["href","","routerLink","/",3,"title"],["src","./assets/img/Logo_Nemateria_v.png",3,"alt"],["name","id","minlength","6",3,"ngModelChange","placeholder","ngModel"],["name","passe","matInput","","type","password",3,"ngModelChange","placeholder","ngModel"],[3,"click"]],template:function(n,r){if(n&1){let s=Sm();L(0,"aside")(1,"section")(2,"header",1)(3,"a",2),Fe$1(4,"img",3),G(),L(5,"h5"),Un(6),G()(),L(7,"h2"),Un(8),G(),L(9,"p"),Un(10),G(),L(11,"article")(12,"form",null,0)(14,"fieldset")(15,"input",4),gw("ngModelChange",function(a){return _l(s),WR(r.con.compte,a)||(r.con.compte=a),yl(a)}),G(),rk(),Ce$1(16,Ts,2,1,"mat-error"),G(),L(17,"fieldset")(18,"input",5),gw("ngModelChange",function(a){return _l(s),WR(r.con.mdp,a)||(r.con.mdp=a),yl(a)}),G(),rk(),Ce$1(19,bs,2,1,"mat-error"),G()(),L(20,"button",6),pe$1("click",function(){return r.authentifier()}),Un(21),G()(),Fe$1(22,"hr"),G()();}n&2&&(V(3),He("title",r.l.t.NEmA_SLOGAN),V(),He("alt",r.l.t.NEMA_SLOGAN),V(2),Fo(r.l.t.NEMA_SLOGAN),V(2),Xi$1(" ",r.l.t.CONNEXION," "),V(2),Xi$1(" ",r.l.t.CONNEXION_DESCR," "),V(5),He("placeholder",r.l.t.ID),mw("ngModel",r.con.compte),sk(),V(),Ee(16),V(2),He("placeholder",r.l.t.PASSE),mw("ngModel",r.con.mdp),sk(),V(),Ee(19),V(2),Fo(r.l.t.GO));},dependencies:[yf,tie,L0,wY,kC,yY,bY,aO,wO,cu],styles:['aside[_ngcontent-%COMP%], section[_ngcontent-%COMP%]{flex-flow:column wrap;color:#ffffffb3}aside[_ngcontent-%COMP%]:nth-child(1){width:300px;height:100vh;background-color:#304753;padding:20px;margin-left:20%}aside[_ngcontent-%COMP%]:nth-child(1)   section[_ngcontent-%COMP%]{width:100%;height:auto;margin:0;background:none}aside[_ngcontent-%COMP%] > section[_ngcontent-%COMP%]{color:#fff!important}aside[_ngcontent-%COMP%] > section[_ngcontent-%COMP%]   button[_ngcontent-%COMP%]{background:#ffd600}article[_ngcontent-%COMP%]{width:100%;box-sizing:border-box}.mat-raised-button[_ngcontent-%COMP%]{color:#304753!important}aside[_ngcontent-%COMP%] > section[_ngcontent-%COMP%]   form[_ngcontent-%COMP%]{display:flex;flex-direction:column}header.logo[_ngcontent-%COMP%]:hover{text-shadow:0 0px 5px rgba(0,0,0,1)}.logo[_ngcontent-%COMP%]{display:flex;width:100%;text-align:center;font-size:16px;font-family:Raleway,Arial,sans-serif;color:#ffd600;text-shadow:0 0px 3px rgba(0,0,0,.5);transition:text-shadow .3s ease;height:125px;margin-bottom:100px}.logo[_ngcontent-%COMP%]   *[_ngcontent-%COMP%]{-webkit-box-sizing:padding-box;box-sizing:padding-box}.logo[_ngcontent-%COMP%] > div[_ngcontent-%COMP%]:nth-child(2){margin:auto;line-height:120px}.logo[_ngcontent-%COMP%]   h1[_ngcontent-%COMP%], .logo[_ngcontent-%COMP%]   h5[_ngcontent-%COMP%]{margin:0;line-height:1.1em}.logo[_ngcontent-%COMP%]   h1[_ngcontent-%COMP%]{font-family:Lora,Arial,sans-serif;font-size:2.2em}.logo[_ngcontent-%COMP%]   h5[_ngcontent-%COMP%]{font-weight:400}.logo[_ngcontent-%COMP%]   .square[_ngcontent-%COMP%]{height:97.5px;width:97.5px;overflow:hidden;content:"";position:absolute;margin-left:100px;transform:rotate(45deg);transform-origin:0 0}.logo[_ngcontent-%COMP%]   .square[_ngcontent-%COMP%]:before, .logo[_ngcontent-%COMP%]   .square[_ngcontent-%COMP%]:after, .logo[_ngcontent-%COMP%]   .square[_ngcontent-%COMP%]   div[_ngcontent-%COMP%]:before, .logo[_ngcontent-%COMP%]   .square[_ngcontent-%COMP%]   div[_ngcontent-%COMP%]:after{background-color:#ffd600;position:absolute;content:"";display:block;-webkit-transition:all .4s ease-in-out;transition:all .4s ease-in-out}.logo[_ngcontent-%COMP%]   .square[_ngcontent-%COMP%]:before, .logo[_ngcontent-%COMP%]   .square[_ngcontent-%COMP%]:after{height:4px;width:40%}.logo[_ngcontent-%COMP%]   .square[_ngcontent-%COMP%]   div[_ngcontent-%COMP%]:before, .logo[_ngcontent-%COMP%]   .square[_ngcontent-%COMP%]   div[_ngcontent-%COMP%]:after{width:4px;height:40%}.logo[_ngcontent-%COMP%]   .square[_ngcontent-%COMP%]:before, .logo[_ngcontent-%COMP%]   .square[_ngcontent-%COMP%]   div[_ngcontent-%COMP%]:before{left:0;top:0}.logo[_ngcontent-%COMP%]   .square[_ngcontent-%COMP%]:after, .logo[_ngcontent-%COMP%]   .square[_ngcontent-%COMP%]   div[_ngcontent-%COMP%]:after{bottom:0;right:0}.logo[_ngcontent-%COMP%]   img[_ngcontent-%COMP%]{width:80%}input[_ngcontent-%COMP%]{max-width:250px}'],changeDetection:1});}}return i})();function Cs(i,e){if(i&1&&(L(0,"h3"),Un(1),G()),i&2){let t=ht$1().$implicit;V(),Xi$1(" ",t.soustitre," ");}}function Ps(i,e){if(i&1&&(L(0,"a",0),Un(1,"En savoir plus"),G()),i&2){let t=ht$1().$implicit;He("href",t.lien,nD);}}function Ms(i,e){if(i&1&&(L(0,"article"),Fe$1(1,"hr"),L(2,"h2"),Un(3),G(),Ce$1(4,Cs,2,1,"h3"),L(5,"p"),Un(6),G(),Ce$1(7,Ps,2,1,"a",0),Fe$1(8,"hr"),G()),i&2){let t=e.$implicit;V(3),Xi$1(" ",t.titre," "),V(),Ee(t.soustitre?4:-1),V(2),Xi$1(" ",t.description," "),V(),Ee(t.lien?7:-1);}}var tr=(()=>{class i{constructor(t){this.notifs=t;}ngOnInit(){}static{this.\u0275fac=function(n){return new(n||i)(O(m))};}static{this.\u0275cmp=Z$1({type:i,selectors:[["app-actualites"]],standalone:false,decls:8,vars:0,consts:[["target","_blank",3,"href"]],template:function(n,r){n&1&&(L(0,"section")(1,"header")(2,"h1"),Un(3,"Fonds de dotation G\xE9rard Perrier"),G(),L(4,"h2"),Un(5,"Gestion des collections et des notices"),G()(),hR(6,Ms,9,4,"article",null,fR),G()),n&2&&(V(6),pR(r.notifs.notifications));},styles:["section[_ngcontent-%COMP%]{height:100vh;padding-left:50px;flex-direction:row}section[_ngcontent-%COMP%]   a[_ngcontent-%COMP%]{color:#fff}section[_ngcontent-%COMP%] > *[_ngcontent-%COMP%]{color:#fff;width:50%}section[_ngcontent-%COMP%]   header[_ngcontent-%COMP%]{flex-direction:column;margin-top:20vh;margin-bottom:2rem;text-align:right;padding-right:8%}h1[_ngcontent-%COMP%]{font-size:3rem;font-weight:400;margin:5px 0}h2[_ngcontent-%COMP%]{margin:5px 0;font-weight:400}h3[_ngcontent-%COMP%]{margin-top:5px}p[_ngcontent-%COMP%]{font-size:1.4rem;font-weight:200}hr[_ngcontent-%COMP%]{display:block;clear:both;height:0;margin:10px 0;padding:0;border:1px dashed rgba(255,255,255,.5);line-height:1;width:50%}hr[_ngcontent-%COMP%]:nth-child(1){margin-left:50%}hr[_ngcontent-%COMP%]:nth-child(2){width:50%}"],changeDetection:1});}}return i})();var nr=(()=>{class i{constructor(){}ngOnInit(){}static{this.\u0275fac=function(n){return new(n||i)};}static{this.\u0275cmp=Z$1({type:i,selectors:[["app-extranet"]],standalone:false,decls:3,vars:0,template:function(n,r){n&1&&(L(0,"main"),Fe$1(1,"app-connexion")(2,"app-actualites"),G());},dependencies:[qe,tr],styles:["main[_ngcontent-%COMP%]{display:flex;flex-flow:row nowrap;background-color:#ffd600}a[_ngcontent-%COMP%]{color:#fff}a[_ngcontent-%COMP%]:hover{text-decoration-style:double;text-decoration-color:#ffd600}"],changeDetection:1});}}return i})();var ir=(()=>{class i{constructor(){}ngOnInit(){}static{this.\u0275fac=function(n){return new(n||i)};}static{this.\u0275cmp=Z$1({type:i,selectors:[["app-erreur404"]],standalone:false,decls:9,vars:0,consts:[["routerLink","/","routerLinkActive","active"]],template:function(n,r){n&1&&(L(0,"article")(1,"h1"),Un(2,"Oops!"),G(),L(3,"h2"),Un(4,"404 - Erreur de routage"),G(),L(5,"p"),Un(6,"Il semble que vous tentiez d'acc\xE9der \xE0 une page qui n'exister pas..."),G(),L(7,"a",0),Un(8,"Retourner \xE0 l'accueil"),G()());},dependencies:[yf,GL],styles:["[_nghost-%COMP%]{display:flex}article[_ngcontent-%COMP%]{margin:auto;max-width:250px;display:flex;flex-flow:column nowrap}"],changeDetection:1});}}return i})();var Ns=[{path:"",component:nr,children:[{path:"",component:qe},{path:"connexion",component:qe},{path:"inscription",component:St}]},{path:"intranet",loadChildren:()=>import('./chunk-B2g1HMQp.js').then(function(n){return n.c}).then(i=>i.IntranetModule),canLoad:[un],canActivate:[un]},{path:"**",component:ir},{path:"",redirectTo:"/",pathMatch:"full"}],rr=(()=>{class i{static{this.\u0275fac=function(n){return new(n||i)};}static{this.\u0275mod=M({type:i});}static{this.\u0275inj=I({imports:[QL.forRoot(Ns,{}),QL]});}}return i})();var sr=(()=>{class i{constructor(t){this.http=t;}setEnv(){this.http.get("assets/serveur/params.json").subscribe({next:t=>{},error:t=>{console.log("Erreur dans le chargement du fichier",t);},complete:()=>console.log("Param\xE8tres charg\xE9s")});}static{this.\u0275fac=function(n){return new(n||i)(E(Gd))};}static{this.\u0275prov=N({token:i,factory:i.\u0275fac,providedIn:"root"});}}return i})();var or=(()=>{class i{constructor(t){this.paramsServ=t,this.title="Nemateria",this.paramsServ.setEnv();}static{this.\u0275fac=function(n){return new(n||i)(O(sr))};}static{this.\u0275cmp=Z$1({type:i,selectors:[["app-root"]],standalone:false,decls:1,vars:0,template:function(n,r){n&1&&Fe$1(0,"router-outlet");},dependencies:[Vv],styles:["div[_ngcontent-%COMP%]{display:flex;position:absolute;background-color:#00000080;z-index:99;width:100vw;height:100vh;top:0;left:0}div[_ngcontent-%COMP%] > mat-spinner[_ngcontent-%COMP%]{margin:auto;width:150px}"],changeDetection:1});}}return i})();var ar=(()=>{class i{constructor(t){this.injector=t;}getAuth(){return this.auth||(this.auth=this.injector.get(U)),this.auth}intercept(t,n){let r=this.getAuth(),s=r.tokenServ.token?t.clone({setHeaders:{Authorization:`Bearer ${r.tokenServ.token}`}}):t;return n.handle(s).pipe(Fi$1(o=>(o instanceof Gn&&o.status==401&&(r.deconnexion(),console.log("Une erreur s'est produite"),console.log(o)),Ds(()=>o))))}static{this.\u0275fac=function(n){return new(n||i)(E(R))};}static{this.\u0275prov=N({token:i,factory:i.\u0275fac});}}return i})();var lr=(()=>{class i{constructor(t){this.tokenServ=t;}intercept(t,n){if(this.condition(t)){let r=t.clone();return n.handle(r).pipe(Fi$1(s=>(console.log("Une erreur s'est produite",s),s)))}else return console.log("Vos droits ne permettent pas de faire cette op\xE9ration"),new J}condition(t){let n=false;return (t.method=="GET"||this.tokenServ.statut>=2&&this.tokenServ.token||t.url.indexOf("notices/collection"))&&(n=true),n}static{this.\u0275fac=function(n){return new(n||i)(E(p))};}static{this.\u0275prov=N({token:i,factory:i.\u0275fac});}}return i})();var cr=(()=>{class i{static{this.\u0275fac=function(n){return new(n||i)};}static{this.\u0275mod=M({type:i,bootstrap:[or]});}static{this.\u0275inj=I({providers:[{provide:mC,useClass:lr,multi:true},{provide:mC,useClass:ar,multi:true},FN(LN(),PN())],imports:[mN,Ji,rr,vie,xY,IY]});}}return i})();s.production&&void 0;fN().bootstrapModule(cr,{applicationProviders:[Jq()]}).catch(i=>console.error(i));export{cu as $,CY as A,B,Ce$1 as C,EY as D,Ee as E,Fe$1 as F,Gd as G,He as H,I,kC as J,HN as K,L,M,N,O,tE as P,QL as Q,yY as R,Sa as S,bY as T,U$1 as U,V,GC as W,lO as X,Ym as Y,Z$1 as Z,wO as _,IY as a,rv as a0,qP as a1,$ee as a2,gw as a3,WR as a4,rk as a5,hR as a6,fR as a7,mw as a8,sk as a9,Ht$1 as aA,vn as aB,nA as aC,nD as aD,iD as aE,TM as aF,E as aG,nne as aH,pR as aa,WA as ab,Fo as ac,Sm as ad,_l as ae,yl as af,JR as ag,Ki$1 as ah,tA as ai,i1 as aj,r1 as ak,tne as al,ene as am,v0 as an,zA as ao,Xi$1 as ap,l1 as aq,GP as ar,tie as as,nv as at,Hu as au,VF as av,H as aw,ht$1 as ax,hw as ay,iA as az,U as b,In as c,d,me as e,ca as f,g,pi$1 as h,ie as i,GL as j,eX as k,cP as l,m,G as n,Un as o,p,pe$1 as q,Vv as r,s,tt$1 as t,uX as u,vie as v,GA as w,xY as x,yf as y,wY as z};