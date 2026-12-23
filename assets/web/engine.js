(()=>{var Em=Object.create;var fd=Object.defineProperty;var Tm=Object.getOwnPropertyDescriptor;var Om=Object.getOwnPropertyNames;var Mm=Object.getPrototypeOf,Cm=Object.prototype.hasOwnProperty;var de=(n,t)=>()=>{try{return t||n((t={exports:{}}).exports,t),t.exports}catch(e){throw t=0,e}};var Hm=(n,t,e,l)=>{if(t&&typeof t=="object"||typeof t=="function")for(let a of Om(t))!Cm.call(n,a)&&a!==e&&fd(n,a,{get:()=>t[a],enumerable:!(l=Tm(t,a))||l.enumerable});return n};var dd=(n,t,e)=>(e=n!=null?Em(Mm(n)):{},Hm(t||!n||!n.__esModule?fd(e,"default",{value:n,enumerable:!0}):e,n));var Nd=de(M=>{"use strict";var qc=Symbol.for("react.transitional.element"),Um=Symbol.for("react.portal"),Rm=Symbol.for("react.fragment"),Dm=Symbol.for("react.strict_mode"),Bm=Symbol.for("react.profiler"),Ym=Symbol.for("react.consumer"),jm=Symbol.for("react.context"),Vm=Symbol.for("react.forward_ref"),Xm=Symbol.for("react.suspense"),qm=Symbol.for("react.memo"),gd=Symbol.for("react.lazy"),Gm=Symbol.for("react.activity"),km=Symbol.for("react.view_transition"),sd=Symbol.iterator;function Lm(n){return n===null||typeof n!="object"?null:(n=sd&&n[sd]||n["@@iterator"],typeof n=="function"?n:null)}var pd={isMounted:function(){return!1},enqueueForceUpdate:function(){},enqueueReplaceState:function(){},enqueueSetState:function(){}},yd=Object.assign,wd={};function xl(n,t,e){this.props=n,this.context=t,this.refs=wd,this.updater=e||pd}xl.prototype.isReactComponent={};xl.prototype.setState=function(n,t){if(typeof n!="object"&&typeof n!="function"&&n!=null)throw Error("takes an object of state variables to update or a function which returns an object of state variables.");this.updater.enqueueSetState(this,n,t,"setState")};xl.prototype.forceUpdate=function(n){this.updater.enqueueForceUpdate(this,n,"forceUpdate")};function vd(){}vd.prototype=xl.prototype;function Gc(n,t,e){this.props=n,this.context=t,this.refs=wd,this.updater=e||pd}var kc=Gc.prototype=new vd;kc.constructor=Gc;yd(kc,xl.prototype);kc.isPureReactComponent=!0;var bd=Array.isArray;function Xc(){}var P={H:null,A:null,T:null,S:null},xd=Object.prototype.hasOwnProperty;function Lc(n,t,e){var l=e.ref;return{$$typeof:qc,type:n,key:t,ref:l!==void 0?l:null,props:e}}function Qm(n,t){return Lc(n.type,t,n.props)}function Qc(n){return typeof n=="object"&&n!==null&&n.$$typeof===qc}function Zm(n){var t={"=":"=0",":":"=2"};return"$"+n.replace(/[=:]/g,function(e){return t[e]})}var hd=/\/+/g;function Vc(n,t){return typeof n=="object"&&n!==null&&n.key!=null?Zm(""+n.key):t.toString(36)}function Jm(n){switch(n.status){case"fulfilled":return n.value;case"rejected":throw n.reason;default:switch(typeof n.status=="string"?n.then(Xc,Xc):(n.status="pending",n.then(function(t){n.status==="pending"&&(n.status="fulfilled",n.value=t)},function(t){n.status==="pending"&&(n.status="rejected",n.reason=t)})),n.status){case"fulfilled":return n.value;case"rejected":throw n.reason}}throw n}function vl(n,t,e,l,a){var u=typeof n;(u==="undefined"||u==="boolean")&&(n=null);var i=!1;if(n===null)i=!0;else switch(u){case"bigint":case"string":case"number":i=!0;break;case"object":switch(n.$$typeof){case qc:case Um:i=!0;break;case gd:return i=n._init,vl(i(n._payload),t,e,l,a)}}if(i)return a=a(n),i=l===""?"."+Vc(n,0):l,bd(a)?(e="",i!=null&&(e=i.replace(hd,"$&/")+"/"),vl(a,t,e,"",function(f){return f})):a!=null&&(Qc(a)&&(a=Qm(a,e+(a.key==null||n&&n.key===a.key?"":(""+a.key).replace(hd,"$&/")+"/")+i)),t.push(a)),1;i=0;var c=l===""?".":l+":";if(bd(n))for(var o=0;o<n.length;o++)l=n[o],u=c+Vc(l,o),i+=vl(l,t,e,u,a);else if(o=Lm(n),typeof o=="function")for(n=o.call(n),o=0;!(l=n.next()).done;)l=l.value,u=c+Vc(l,o++),i+=vl(l,t,e,u,a);else if(u==="object"){if(typeof n.then=="function")return vl(Jm(n),t,e,l,a);throw t=String(n),Error("Objects are not valid as a React child (found: "+(t==="[object Object]"?"object with keys {"+Object.keys(n).join(", ")+"}":t)+"). If you meant to render a collection of children, use an array instead.")}return i}function qu(n,t,e){if(n==null)return n;var l=[],a=0;return vl(n,l,"","",function(u){return t.call(e,u,a++)}),l}function Km(n){if(n._status===-1){var t=n._result,e=t();e.then(function(l){(n._status===0||n._status===-1)&&(n._status=1,n._result=l,e.status===void 0&&(e.status="fulfilled",e.value=l))},function(l){(n._status===0||n._status===-1)&&(n._status=2,n._result=l,e.status===void 0&&(e.status="rejected",e.reason=l))}),n._status===-1&&(n._status=0,n._result=e)}if(n._status===1)return n._result.default;throw n._result}var md=typeof reportError=="function"?reportError:function(n){if(typeof window=="object"&&typeof window.ErrorEvent=="function"){var t=new window.ErrorEvent("error",{bubbles:!0,cancelable:!0,message:typeof n=="object"&&n!==null&&typeof n.message=="string"?String(n.message):String(n),error:n});if(!window.dispatchEvent(t))return}else if(typeof process=="object"&&typeof process.emit=="function"){process.emit("uncaughtException",n);return}console.error(n)};function Sd(n){var t=P.T,e={};e.types=t!==null?t.types:null,P.T=e;try{var l=n(),a=P.S;a!==null&&a(e,l),typeof l=="object"&&l!==null&&typeof l.then=="function"&&l.then(Xc,md)}catch(u){md(u)}finally{t!==null&&e.types!==null&&(t.types=e.types),P.T=t}}function zd(n){var t=P.T;if(t!==null){var e=t.types;e===null?t.types=[n]:e.indexOf(n)===-1&&e.push(n)}else Sd(zd.bind(null,n))}var Wm={map:qu,forEach:function(n,t,e){qu(n,function(){t.apply(this,arguments)},e)},count:function(n){var t=0;return qu(n,function(){t++}),t},toArray:function(n){return qu(n,function(t){return t})||[]},only:function(n){if(!Qc(n))throw Error("React.Children.only expected to receive a single React element child.");return n}};M.Activity=Gm;M.Children=Wm;M.Component=xl;M.Fragment=Rm;M.Profiler=Bm;M.PureComponent=Gc;M.StrictMode=Dm;M.Suspense=Xm;M.ViewTransition=km;M.__CLIENT_INTERNALS_DO_NOT_USE_OR_WARN_USERS_THEY_CANNOT_UPGRADE=P;M.__COMPILER_RUNTIME={__proto__:null,c:function(n){return P.H.useMemoCache(n)}};M.addTransitionType=zd;M.cache=function(n){return function(){return n.apply(null,arguments)}};M.cacheSignal=function(){return null};M.cloneElement=function(n,t,e){if(n==null)throw Error("The argument must be a React element, but you passed "+n+".");var l=yd({},n.props),a=n.key;if(t!=null)for(u in t.key!==void 0&&(a=""+t.key),t)!xd.call(t,u)||u==="key"||u==="__self"||u==="__source"||u==="ref"&&t.ref===void 0||(l[u]=t[u]);var u=arguments.length-2;if(u===1)l.children=e;else if(1<u){for(var i=Array(u),c=0;c<u;c++)i[c]=arguments[c+2];l.children=i}return Lc(n.type,a,l)};M.createContext=function(n){return n={$$typeof:jm,_currentValue:n,_currentValue2:n,_threadCount:0,Provider:null,Consumer:null},n.Provider=n,n.Consumer={$$typeof:Ym,_context:n},n};M.createElement=function(n,t,e){var l,a={},u=null;if(t!=null)for(l in t.key!==void 0&&(u=""+t.key),t)xd.call(t,l)&&l!=="key"&&l!=="__self"&&l!=="__source"&&(a[l]=t[l]);var i=arguments.length-2;if(i===1)a.children=e;else if(1<i){for(var c=Array(i),o=0;o<i;o++)c[o]=arguments[o+2];a.children=c}if(n&&n.defaultProps)for(l in i=n.defaultProps,i)a[l]===void 0&&(a[l]=i[l]);return Lc(n,u,a)};M.createRef=function(){return{current:null}};M.forwardRef=function(n){return{$$typeof:Vm,render:n}};M.isValidElement=Qc;M.lazy=function(n){return{$$typeof:gd,_payload:{_status:-1,_result:n},_init:Km}};M.memo=function(n,t){return{$$typeof:qm,type:n,compare:t===void 0?null:t}};M.startTransition=Sd;M.unstable_useCacheRefresh=function(){return P.H.useCacheRefresh()};M.use=function(n){return P.H.use(n)};M.useActionState=function(n,t,e){return P.H.useActionState(n,t,e)};M.useCallback=function(n,t){return P.H.useCallback(n,t)};M.useContext=function(n){return P.H.useContext(n)};M.useDebugValue=function(){};M.useDeferredValue=function(n,t){return P.H.useDeferredValue(n,t)};M.useEffect=function(n,t){return P.H.useEffect(n,t)};M.useEffectEvent=function(n){return P.H.useEffectEvent(n)};M.useId=function(){return P.H.useId()};M.useImperativeHandle=function(n,t,e){return P.H.useImperativeHandle(n,t,e)};M.useInsertionEffect=function(n,t){return P.H.useInsertionEffect(n,t)};M.useLayoutEffect=function(n,t){return P.H.useLayoutEffect(n,t)};M.useMemo=function(n,t){return P.H.useMemo(n,t)};M.useOptimistic=function(n,t){return P.H.useOptimistic(n,t)};M.useReducer=function(n,t,e){return P.H.useReducer(n,t,e)};M.useRef=function(n){return P.H.useRef(n)};M.useState=function(n){return P.H.useState(n)};M.useSyncExternalStore=function(n,t,e){return P.H.useSyncExternalStore(n,t,e)};M.useTransition=function(){return P.H.useTransition()};M.version="19.3.1"});var Gu=de((H2,Ad)=>{"use strict";Ad.exports=Nd()});var Bd=de(en=>{"use strict";function Wc(n,t){var e=n.length;n.push(t);n:for(;0<e;){var l=e-1>>>1,a=n[l];if(0<ku(a,t))n[l]=t,n[e]=a,e=l;else break n}}function Mt(n){return n.length===0?null:n[0]}function Qu(n){if(n.length===0)return null;var t=n[0],e=n.pop();if(e!==t){n[0]=e;n:for(var l=0,a=n.length,u=a>>>1;l<u;){var i=2*(l+1)-1,c=n[i],o=i+1,f=n[o];if(0>ku(c,e))o<a&&0>ku(f,c)?(n[l]=f,n[o]=e,l=o):(n[l]=c,n[i]=e,l=i);else if(o<a&&0>ku(f,e))n[l]=f,n[o]=e,l=o;else break n}}return t}function ku(n,t){var e=n.sortIndex-t.sortIndex;return e!==0?e:n.id-t.id}en.unstable_now=void 0;typeof performance=="object"&&typeof performance.now=="function"?(Ed=performance,en.unstable_now=function(){return Ed.now()}):(Zc=Date,Td=Zc.now(),en.unstable_now=function(){return Zc.now()-Td});var Ed,Zc,Td,Zt=[],se=[],Fm=1,ft=null,Cn=3,Fc=!1,Oa=!1,Ma=!1,Ic=!1,Cd=typeof setTimeout=="function"?setTimeout:null,Hd=typeof clearTimeout=="function"?clearTimeout:null,Od=typeof setImmediate<"u"?setImmediate:null;function Lu(n){for(var t=Mt(se);t!==null;){if(t.callback===null)Qu(se);else if(t.startTime<=n)Qu(se),t.sortIndex=t.expirationTime,Wc(Zt,t);else break;t=Mt(se)}}function Pc(n){if(Ma=!1,Lu(n),!Oa)if(Mt(Zt)!==null)Oa=!0,zl||(zl=!0,Sl());else{var t=Mt(se);t!==null&&_c(Pc,t.startTime-n)}}var zl=!1,Ca=-1,Ud=5,Rd=-1;function Dd(){return Ic?!0:!(en.unstable_now()-Rd<Ud)}function Jc(){if(Ic=!1,zl){var n=en.unstable_now();Rd=n;var t=!0;try{n:{Oa=!1,Ma&&(Ma=!1,Hd(Ca),Ca=-1),Fc=!0;var e=Cn;try{t:{for(Lu(n),ft=Mt(Zt);ft!==null&&!(ft.expirationTime>n&&Dd());){var l=ft.callback;if(typeof l=="function"){ft.callback=null,Cn=ft.priorityLevel;var a=l(ft.expirationTime<=n);if(n=en.unstable_now(),typeof a=="function"){ft.callback=a,Lu(n),t=!0;break t}ft===Mt(Zt)&&Qu(Zt),Lu(n)}else Qu(Zt);ft=Mt(Zt)}if(ft!==null)t=!0;else{var u=Mt(se);u!==null&&_c(Pc,u.startTime-n),t=!1}}break n}finally{ft=null,Cn=e,Fc=!1}t=void 0}}finally{t?Sl():zl=!1}}}var Sl;typeof Od=="function"?Sl=function(){Od(Jc)}:typeof MessageChannel<"u"?(Kc=new MessageChannel,Md=Kc.port2,Kc.port1.onmessage=Jc,Sl=function(){Md.postMessage(null)}):Sl=function(){Cd(Jc,0)};var Kc,Md;function _c(n,t){Ca=Cd(function(){n(en.unstable_now())},t)}en.unstable_IdlePriority=5;en.unstable_ImmediatePriority=1;en.unstable_LowPriority=4;en.unstable_NormalPriority=3;en.unstable_Profiling=null;en.unstable_UserBlockingPriority=2;en.unstable_cancelCallback=function(n){n.callback=null};en.unstable_forceFrameRate=function(n){0>n||125<n?console.error("forceFrameRate takes a positive int between 0 and 125, forcing frame rates higher than 125 fps is not supported"):Ud=0<n?Math.floor(1e3/n):5};en.unstable_getCurrentPriorityLevel=function(){return Cn};en.unstable_next=function(n){switch(Cn){case 1:case 2:case 3:var t=3;break;default:t=Cn}var e=Cn;Cn=t;try{return n()}finally{Cn=e}};en.unstable_requestPaint=function(){Ic=!0};en.unstable_runWithPriority=function(n,t){switch(n){case 1:case 2:case 3:case 4:case 5:break;default:n=3}var e=Cn;Cn=n;try{return t()}finally{Cn=e}};en.unstable_scheduleCallback=function(n,t,e){var l=en.unstable_now();switch(typeof e=="object"&&e!==null?(e=e.delay,e=typeof e=="number"&&0<e?l+e:l):e=l,n){case 1:var a=-1;break;case 2:a=250;break;case 5:a=1073741823;break;case 4:a=1e4;break;default:a=5e3}return a=e+a,n={id:Fm++,callback:t,priorityLevel:n,startTime:e,expirationTime:a,sortIndex:-1},e>l?(n.sortIndex=e,Wc(se,n),Mt(Zt)===null&&n===Mt(se)&&(Ma?(Hd(Ca),Ca=-1):Ma=!0,_c(Pc,e-l))):(n.sortIndex=a,Wc(Zt,n),Oa||Fc||(Oa=!0,zl||(zl=!0,Sl()))),n};en.unstable_shouldYield=Dd;en.unstable_wrapCallback=function(n){var t=Cn;return function(){var e=Cn;Cn=t;try{return n.apply(this,arguments)}finally{Cn=e}}}});var jd=de((R2,Yd)=>{"use strict";Yd.exports=Bd()});var qd=de(Hn=>{"use strict";var Im=Gu();function Xd(n){var t="https://react.dev/errors/"+n;if(1<arguments.length){t+="?args[]="+encodeURIComponent(arguments[1]);for(var e=2;e<arguments.length;e++)t+="&args[]="+encodeURIComponent(arguments[e])}return"Minified React error #"+n+"; visit "+t+" for the full message or use the non-minified dev environment for full errors and additional helpful warnings."}function be(){}var Dn={d:{f:be,r:function(){throw Error(Xd(522))},D:be,C:be,L:be,m:be,X:be,S:be,M:be},p:0,findDOMNode:null},Pm=Symbol.for("react.portal"),_m=Symbol.for("react.recoverable"),Vd=Symbol.for("react.optimistic_key");function $m(n,t,e){var l=3<arguments.length&&arguments[3]!==void 0?arguments[3]:null;return{$$typeof:Pm,key:l==null?null:l===Vd?Vd:""+l,children:n,containerInfo:t,implementation:e}}var Ha=Im.__CLIENT_INTERNALS_DO_NOT_USE_OR_WARN_USERS_THEY_CANNOT_UPGRADE;function Zu(n,t){if(n==="font")return"";if(typeof t=="string")return t==="use-credentials"?t:""}Hn.__DOM_INTERNALS_DO_NOT_USE_OR_WARN_USERS_THEY_CANNOT_UPGRADE=Dn;Hn.browser=function(n){return{$$typeof:_m,_reason:n}};Hn.createPortal=function(n,t){var e=2<arguments.length&&arguments[2]!==void 0?arguments[2]:null;if(!t||t.nodeType!==1&&t.nodeType!==9&&t.nodeType!==11)throw Error(Xd(299));return $m(n,t,null,e)};Hn.flushSync=function(n){var t=Ha.T,e=Dn.p;try{if(Ha.T=null,Dn.p=2,n)return n()}finally{Ha.T=t,Dn.p=e,Dn.d.f()}};Hn.preconnect=function(n,t){typeof n=="string"&&(t?(t=t.crossOrigin,t=typeof t=="string"?t==="use-credentials"?t:"":void 0):t=null,Dn.d.C(n,t))};Hn.prefetchDNS=function(n){typeof n=="string"&&Dn.d.D(n)};Hn.preinit=function(n,t){if(typeof n=="string"&&t&&typeof t.as=="string"){var e=t.as,l=Zu(e,t.crossOrigin),a=typeof t.integrity=="string"?t.integrity:void 0,u=typeof t.fetchPriority=="string"?t.fetchPriority:void 0;e==="style"?Dn.d.S(n,typeof t.precedence=="string"?t.precedence:void 0,{crossOrigin:l,integrity:a,fetchPriority:u}):e==="script"&&Dn.d.X(n,{crossOrigin:l,integrity:a,fetchPriority:u,nonce:typeof t.nonce=="string"?t.nonce:void 0})}};Hn.preinitModule=function(n,t){if(typeof n=="string")if(typeof t=="object"&&t!==null){if(t.as==null||t.as==="script"){var e=Zu(t.as,t.crossOrigin);Dn.d.M(n,{crossOrigin:e,integrity:typeof t.integrity=="string"?t.integrity:void 0,nonce:typeof t.nonce=="string"?t.nonce:void 0,fetchPriority:typeof t.fetchPriority=="string"?t.fetchPriority:void 0})}}else t==null&&Dn.d.M(n)};Hn.preload=function(n,t){if(typeof n=="string"&&typeof t=="object"&&t!==null&&typeof t.as=="string"){var e=t.as,l=Zu(e,t.crossOrigin);Dn.d.L(n,e,{crossOrigin:l,integrity:typeof t.integrity=="string"?t.integrity:void 0,nonce:typeof t.nonce=="string"?t.nonce:void 0,type:typeof t.type=="string"?t.type:void 0,fetchPriority:typeof t.fetchPriority=="string"?t.fetchPriority:void 0,referrerPolicy:typeof t.referrerPolicy=="string"?t.referrerPolicy:void 0,imageSrcSet:typeof t.imageSrcSet=="string"?t.imageSrcSet:void 0,imageSizes:typeof t.imageSizes=="string"?t.imageSizes:void 0,media:typeof t.media=="string"?t.media:void 0})}};Hn.preloadModule=function(n,t){if(typeof n=="string")if(t){var e=Zu(t.as,t.crossOrigin);Dn.d.m(n,{as:typeof t.as=="string"&&t.as!=="script"?t.as:void 0,crossOrigin:e,integrity:typeof t.integrity=="string"?t.integrity:void 0,nonce:typeof t.nonce=="string"?t.nonce:void 0,fetchPriority:typeof t.fetchPriority=="string"?t.fetchPriority:void 0})}else Dn.d.m(n)};Hn.requestFormReset=function(n){Dn.d.r(n)};Hn.unstable_batchedUpdates=function(n,t){return n(t)};Hn.useFormState=function(n,t,e){return Ha.H.useFormState(n,t,e)};Hn.useFormStatus=function(){return Ha.H.useHostTransitionStatus()};Hn.version="19.3.1"});var Ld=de((B2,kd)=>{"use strict";function Gd(){if(!(typeof __REACT_DEVTOOLS_GLOBAL_HOOK__>"u"||typeof __REACT_DEVTOOLS_GLOBAL_HOOK__.checkDCE!="function"))try{__REACT_DEVTOOLS_GLOBAL_HOOK__.checkDCE(Gd)}catch(n){console.error(n)}}Gd(),kd.exports=qd()});var Mh=de(Ec=>{"use strict";var mn=jd(),O0=Gu(),ng=Ld();function v(n){var t="https://react.dev/errors/"+n;if(1<arguments.length){t+="?args[]="+encodeURIComponent(arguments[1]);for(var e=2;e<arguments.length;e++)t+="&args[]="+encodeURIComponent(arguments[e])}return"Minified React error #"+n+"; visit "+t+" for the full message or use the non-minified dev environment for full errors and additional helpful warnings."}function M0(n){return!(!n||n.nodeType!==1&&n.nodeType!==9&&n.nodeType!==11)}function yu(n){for(var t=n,e=t;e&&!e.alternate;)t=e,(t.flags&4098)!==0&&(n=t.return),e=t.return;for(;t.return;)t=t.return;return t.tag===3?n:null}function C0(n){if(n.tag===13){var t=n.memoizedState;if(t===null&&(n=n.alternate,n!==null&&(t=n.memoizedState)),t!==null)return t.dehydrated}return null}function H0(n){if(n.tag===31){var t=n.memoizedState;if(t===null&&(n=n.alternate,n!==null&&(t=n.memoizedState)),t!==null)return t.dehydrated}return null}function Qd(n){if(yu(n)!==n)throw Error(v(188))}function tg(n){var t=n.alternate;if(!t){if(t=yu(n),t===null)throw Error(v(188));return t!==n?null:n}for(var e=n,l=t;;){var a=e.return;if(a===null)break;var u=a.alternate;if(u===null){if(l=a.return,l!==null){e=l;continue}break}if(a.child===u.child){for(u=a.child;u;){if(u===e)return Qd(a),n;if(u===l)return Qd(a),t;u=u.sibling}throw Error(v(188))}if(e.return!==l.return)e=a,l=u;else{for(var i=!1,c=a.child;c;){if(c===e){i=!0,e=a,l=u;break}if(c===l){i=!0,l=a,e=u;break}c=c.sibling}if(!i){for(c=u.child;c;){if(c===e){i=!0,e=u,l=a;break}if(c===l){i=!0,l=u,e=a;break}c=c.sibling}if(!i)throw Error(v(189))}}if(e.alternate!==l)throw Error(v(190))}if(e.tag!==3)throw Error(v(188));return e.stateNode.current===e?n:t}function U0(n){var t=n.tag;if(t===5||t===26||t===27||t===6)return n;for(n=n.child;n!==null;){if(t=U0(n),t!==null)return t;n=n.sibling}return null}function Jn(n,t,e,l,a,u){for(;n!==null;){if((n.tag===5||n.tag===27||n.tag===6)&&e(n,l,a,u)||(n.tag!==22||n.memoizedState===null)&&(t||n.tag!==5&&n.tag!==27)&&Jn(n.child,t,e,l,a,u))return!0;n=n.sibling}return!1}function dl(n){for(n=n.return;n!==null;){if(n.tag===3||n.tag===5||n.tag===27)return n;n=n.return}return null}function Zd(n){var t=!1;for(n=n.return;n!==null&&(n.tag===4&&(t=!0),!(n.tag===3||n.tag===5||n.tag===27));)n=n.return;return t}function R0(n){var t=[null,null],e=dl(n);return e===null||D0(t,n,e.child,{foundSelf:!1}),t}function D0(n,t,e,l){for(;e!==null;){if(e===t)l.foundSelf=!0;else if(e.tag===5||e.tag===27||e.tag===6){if(l.foundSelf)return n[1]=e,!0;n[0]=e}else if((e.tag!==22||e.memoizedState===null)&&D0(n,t,e.child,l))return!0;e=e.sibling}return!1}function hn(n){switch(n.tag){case 5:case 27:case 6:return n.stateNode;case 3:return n.stateNode.containerInfo;default:throw Error(v(559))}}var Cl=null,Ho=null;function eg(n,t,e){return n===e?!0:n===t?(Cl=n,!0):!1}function lg(n,t,e){return n===e?(Ho=n,!1):n===t?(Ho!==null&&(Cl=n),!0):!1}function Jd(n){if(n===null)return null;do n=n===null?null:n.return;while(n&&n.tag!==5&&n.tag!==27&&n.tag!==3);return n||null}function Uo(n,t,e){for(var l=0,a=n;a;a=e(a))l++;a=0;for(var u=t;u;u=e(u))a++;for(;0<l-a;)n=e(n),l--;for(;0<a-l;)t=e(t),a--;for(;l--;){if(n===t||t!==null&&n===t.alternate)return n;n=e(n),t=e(t)}return null}var F=Object.assign,ag=Symbol.for("react.element"),Ju=Symbol.for("react.transitional.element"),Va=Symbol.for("react.portal"),Hl=Symbol.for("react.fragment"),B0=Symbol.for("react.strict_mode"),Ro=Symbol.for("react.profiler"),Y0=Symbol.for("react.consumer"),Bt=Symbol.for("react.context"),kr=Symbol.for("react.forward_ref"),Do=Symbol.for("react.suspense"),Bo=Symbol.for("react.suspense_list"),Lr=Symbol.for("react.memo"),pe=Symbol.for("react.lazy"),Yo=Symbol.for("react.activity"),ug=Symbol.for("react.legacy_hidden"),ig=Symbol.for("react.memo_cache_sentinel"),jo=Symbol.for("react.view_transition"),cg=Symbol.for("react.recoverable"),Kd=Symbol.iterator;function Ua(n){return n===null||typeof n!="object"?null:(n=Kd&&n[Kd]||n["@@iterator"],typeof n=="function"?n:null)}var og=Symbol.for("react.client.reference");function Vo(n){if(n==null)return null;if(typeof n=="function")return n.$$typeof===og?null:n.displayName||n.name||null;if(typeof n=="string")return n;switch(n){case Hl:return"Fragment";case Ro:return"Profiler";case B0:return"StrictMode";case Do:return"Suspense";case Bo:return"SuspenseList";case Yo:return"Activity";case jo:return"ViewTransition"}if(typeof n=="object")switch(n.$$typeof){case Va:return"Portal";case Bt:return n.displayName||"Context";case Y0:return(n._context.displayName||"Context")+".Consumer";case kr:var t=n.render;return n=n.displayName,n||(n=t.displayName||t.name||"",n=n!==""?"ForwardRef("+n+")":"ForwardRef"),n;case Lr:return t=n.displayName||null,t!==null?t:Vo(n.type)||"Memo";case pe:t=n._payload,n=n._init;try{return Vo(n(t))}catch{}}return null}var Xa=Array.isArray,T=O0.__CLIENT_INTERNALS_DO_NOT_USE_OR_WARN_USERS_THEY_CANNOT_UPGRADE,G=ng.__DOM_INTERNALS_DO_NOT_USE_OR_WARN_USERS_THEY_CANNOT_UPGRADE,_e={pending:!1,data:null,method:null,action:null},Xo=[],Ul=-1;function kt(n){return{current:n}}function zn(n){0>Ul||(n.current=Xo[Ul],Xo[Ul]=null,Ul--)}function nn(n,t){Ul++,Xo[Ul]=n.current,n.current=t}var Xt=kt(null),eu=kt(null),Ee=kt(null),Ui=kt(null);function Ri(n,t){switch(nn(Ee,t),nn(eu,n),nn(Xt,null),t.nodeType){case 9:case 11:n=(n=t.documentElement)&&(n=n.namespaceURI)?c0(n):0;break;default:if(n=t.tagName,t=t.namespaceURI)t=c0(t),n=ah(t,n);else switch(n){case"svg":n=1;break;case"math":n=2;break;default:n=0}}zn(Xt),nn(Xt,n)}function _l(){zn(Xt),zn(eu),zn(Ee)}function qo(n){var t=n.memoizedState;t!==null&&(oa._currentValue=t.memoizedState,nn(Ui,n)),t=Xt.current;var e=ah(t,n.type);t!==e&&(nn(eu,n),nn(Xt,e))}function Di(n){eu.current===n&&(zn(Xt),zn(eu)),Ui.current===n&&(zn(Ui),oa._currentValue=_e)}var $c,Wd;function me(n){if($c===void 0)try{throw Error()}catch(e){var t=e.stack.trim().match(/\n( *(at )?)/);$c=t&&t[1]||"",Wd=-1<e.stack.indexOf(`
    at`)?" (<anonymous>)":-1<e.stack.indexOf("@")?"@unknown:0:0":""}return`
`+$c+n+Wd}var no=!1;function to(n,t){if(!n||no)return"";no=!0;var e=Error.prepareStackTrace;Error.prepareStackTrace=void 0;try{var l={DetermineComponentFrameRoot:function(){try{if(t){var g=function(){throw Error()};if(Object.defineProperty(g.prototype,"props",{set:function(){throw Error()}}),typeof Reflect=="object"&&Reflect.construct){try{Reflect.construct(g,[])}catch(w){var b=w}Reflect.construct(n,[],g)}else{try{g.call()}catch(w){b=w}g=!1;try{var m=Object.getOwnPropertyDescriptor(n.prototype,"props");Object.defineProperty(n.prototype,"props",{configurable:!0,set:function(){throw Error()}}),g=!0,new n}finally{g&&(m!==void 0?Object.defineProperty(n.prototype,"props",m):delete n.prototype.props)}}}else{try{throw Error()}catch(w){b=w}(g=n())&&typeof g.catch=="function"&&g.catch(function(){})}}catch(w){if(w&&b&&typeof w.stack=="string")return[w.stack,b.stack]}return[null,null]}};l.DetermineComponentFrameRoot.displayName="DetermineComponentFrameRoot";var a=Object.getOwnPropertyDescriptor(l.DetermineComponentFrameRoot,"name");a&&a.configurable&&Object.defineProperty(l.DetermineComponentFrameRoot,"name",{value:"DetermineComponentFrameRoot"});var u=l.DetermineComponentFrameRoot(),i=u[0],c=u[1];if(i&&c){var o=i.split(`
`),f=c.split(`
`);for(a=l=0;l<o.length&&!o[l].includes("DetermineComponentFrameRoot");)l++;for(;a<f.length&&!f[a].includes("DetermineComponentFrameRoot");)a++;if(l===o.length||a===f.length)for(l=o.length-1,a=f.length-1;1<=l&&0<=a&&o[l]!==f[a];)a--;for(;1<=l&&0<=a;l--,a--)if(o[l]!==f[a]){if(l!==1||a!==1)do if(l--,a--,0>a||o[l]!==f[a]){var s=`
`+o[l].replace(" at new "," at ");return n.displayName&&s.includes("<anonymous>")&&(s=s.replace("<anonymous>",n.displayName)),s}while(1<=l&&0<=a);break}}}finally{no=!1,Error.prepareStackTrace=e}return(e=n?n.displayName||n.name:"")?me(e):""}function rg(n,t){switch(n.tag){case 26:case 27:case 5:return me(n.type);case 16:return me("Lazy");case 13:return n.child!==t&&t!==null?me("Suspense Fallback"):me("Suspense");case 19:return me("SuspenseList");case 0:case 15:return to(n.type,!1);case 11:return to(n.type.render,!1);case 1:return to(n.type,!0);case 31:return me("Activity");case 30:return me("ViewTransition");default:return""}}function Fd(n){try{var t="",e=null;do t+=rg(n,e),e=n,n=n.return;while(n);return t}catch(l){return`
Error generating stack: `+l.message+`
`+l.stack}}var Go=Object.prototype.hasOwnProperty,Qr=mn.unstable_scheduleCallback,eo=mn.unstable_cancelCallback,fg=mn.unstable_shouldYield,dg=mn.unstable_requestPaint,nt=mn.unstable_now,sg=mn.unstable_getCurrentPriorityLevel,j0=mn.unstable_ImmediatePriority,V0=mn.unstable_UserBlockingPriority,Bi=mn.unstable_NormalPriority,bg=mn.unstable_LowPriority,X0=mn.unstable_IdlePriority,hg=mn.log,mg=mn.unstable_setDisableYieldValue,wu=null,tt=null;function ve(n){if(typeof hg=="function"&&mg(n),tt&&typeof tt.setStrictMode=="function")try{tt.setStrictMode(wu,n)}catch{}}var et=Math.clz32?Math.clz32:yg,gg=Math.log,pg=Math.LN2;function yg(n){return n>>>=0,n===0?32:31-(gg(n)/pg|0)|0}var Ku=256,Wu=262144,Fu=4194304;function Ke(n){var t=n&42;if(t!==0)return t;switch(n&-n){case 1:return 1;case 2:return 2;case 4:return 4;case 8:return 8;case 16:return 16;case 32:return 32;case 64:return 64;case 128:return 128;case 256:case 512:case 1024:case 2048:case 4096:case 8192:case 16384:case 32768:case 65536:case 131072:return n&-n;case 262144:case 524288:case 1048576:case 2097152:return n&3932160;case 4194304:case 8388608:case 16777216:case 33554432:return n&62914560;case 67108864:return 67108864;case 134217728:return 134217728;case 268435456:return 268435456;case 536870912:return 536870912;case 1073741824:return 0;default:return n}}function cc(n,t,e){var l=n.pendingLanes;if(l===0)return 0;var a=0,u=n.suspendedLanes,i=n.pingedLanes;n=n.warmLanes;var c=l&134217727;return c!==0?(l=c&~u,l!==0?a=Ke(l):(i&=c,i!==0?a=Ke(i):e||(e=c&~n,e!==0&&(a=Ke(e))))):(c=l&~u,c!==0?a=Ke(c):i!==0?a=Ke(i):e||(e=l&~n,e!==0&&(a=Ke(e)))),a===0?0:t!==0&&t!==a&&(t&u)===0&&(u=a&-a,e=t&-t,u>=e||u===32&&(e&4194048)!==0)?t:a}function vu(n,t){return(n.pendingLanes&~(n.suspendedLanes&~n.pingedLanes)&t)===0}function q0(n,t){(t&8)!==0&&(t|=t&32);var e=n.entangledLanes;if(e!==0)for(n=n.entanglements,e&=t;0<e;){var l=31-et(e),a=1<<l;t|=n[l],e&=~a}return t}function wg(n,t){switch(n){case 1:case 2:case 4:case 8:case 64:return t+250;case 16:case 32:case 128:case 256:case 512:case 1024:case 2048:case 4096:case 8192:case 16384:case 32768:case 65536:case 131072:case 262144:case 524288:case 1048576:case 2097152:return t+5e3;case 4194304:case 8388608:case 16777216:case 33554432:return-1;case 67108864:case 134217728:case 268435456:case 536870912:case 1073741824:return-1;default:return-1}}function G0(){var n=Fu;return Fu<<=1,(Fu&62914560)===0&&(Fu=4194304),n}function lo(n){for(var t=[],e=0;31>e;e++)t.push(n);return t}function xu(n,t){n.pendingLanes|=t,t!==268435456&&(n.suspendedLanes=0,n.pingedLanes=0,n.warmLanes=0)}function vg(n,t,e,l,a,u){var i=n.pendingLanes;n.pendingLanes=e,n.suspendedLanes=0,n.pingedLanes=0,n.warmLanes=0,n.expiredLanes&=e,n.entangledLanes&=e,n.errorRecoveryDisabledLanes&=e,n.shellSuspendCounter=0;var c=n.entanglements,o=n.expirationTimes,f=n.hiddenUpdates;for(e=i&~e;0<e;){var s=31-et(e),g=1<<s;c[s]=0,o[s]=-1;var b=f[s];if(b!==null)for(f[s]=null,s=0;s<b.length;s++){var m=b[s];m!==null&&(m.lane&=-536870913)}e&=~g}l!==0&&k0(n,l,0),u!==0&&a===0&&n.tag!==0&&(n.suspendedLanes|=u&~(i&~t))}function k0(n,t,e){n.pendingLanes|=t,n.suspendedLanes&=~t;var l=31-et(t);n.entangledLanes|=t,n.entanglements[l]=n.entanglements[l]|1073741824|e&261930}function L0(n,t){var e=n.entangledLanes|=t;for(n=n.entanglements;e;){var l=31-et(e),a=1<<l;a&t|n[l]&t&&(n[l]|=t),e&=~a}}function Q0(n,t){var e=t&-t;return e=(e&42)!==0?1:Zr(e),(e&(n.suspendedLanes|t))!==0?0:e}function Zr(n){switch(n){case 2:n=1;break;case 8:n=4;break;case 32:n=16;break;case 256:case 512:case 1024:case 2048:case 4096:case 8192:case 16384:case 32768:case 65536:case 131072:case 262144:case 524288:case 1048576:case 2097152:case 4194304:case 8388608:case 16777216:case 33554432:n=128;break;case 268435456:n=134217728;break;default:n=0}return n}function Jr(n){return n&=-n,2<n?8<n?(n&134217727)!==0?32:268435456:8:2}function Z0(){var n=G.p;return n!==0?n:(n=window.event,n===void 0?32:Eh(n.type))}function Id(n,t){var e=G.p;try{return G.p=n,t()}finally{G.p=e}}var ae=Math.random().toString(36).slice(2),xn="__reactFiber$"+ae,Kn="__reactProps$"+ae,da="__reactContainer$"+ae,Pd="__reactEvents$"+ae,xg="__reactListeners$"+ae,Sg="__reactHandles$"+ae,_d="__reactResources$"+ae,Su="__reactMarker$"+ae,Yi="__reactLoad$"+ae;function oc(n){delete n[xn],delete n[Kn],delete n[xg],delete n[Sg]}function Ie(n){var t;if(t=n[xn])return t;for(var e=n.parentNode;e;){if(t=e[da]||e[xn]){if(e=t.alternate,t.child!==null||e!==null&&e.child!==null)for(n=m0(n);n!==null;){if(e=n[xn])return e;n=m0(n)}return t}n=e,e=n.parentNode}return null}function sa(n){if(n=n[xn]||n[da]){var t=n.tag;if(t===5||t===6||t===13||t===31||t===26||t===27||t===3)return n}return null}function qa(n){var t=n.tag;if(t===5||t===26||t===27||t===6)return n.stateNode;throw Error(v(33))}function kl(n){var t=n[_d];return t||(t=n[_d]={hoistableStyles:new Map,hoistableScripts:new Map}),t}function yn(n){n[Su]=!0}function J0(n){n[Yi]=void 0}var K0=new Set,W0={};function sl(n,t){$l(n,t),$l(n+"Capture",t)}function $l(n,t){for(W0[n]=t,n=0;n<t.length;n++)K0.add(t[n])}var zg=RegExp("^[:A-Z_a-z\\u00C0-\\u00D6\\u00D8-\\u00F6\\u00F8-\\u02FF\\u0370-\\u037D\\u037F-\\u1FFF\\u200C-\\u200D\\u2070-\\u218F\\u2C00-\\u2FEF\\u3001-\\uD7FF\\uF900-\\uFDCF\\uFDF0-\\uFFFD][:A-Z_a-z\\u00C0-\\u00D6\\u00D8-\\u00F6\\u00F8-\\u02FF\\u0370-\\u037D\\u037F-\\u1FFF\\u200C-\\u200D\\u2070-\\u218F\\u2C00-\\u2FEF\\u3001-\\uD7FF\\uF900-\\uFDCF\\uFDF0-\\uFFFD\\-.0-9\\u00B7\\u0300-\\u036F\\u203F-\\u2040]*$"),$d={},ns={};function Ng(n){return Go.call(ns,n)?!0:Go.call($d,n)?!1:zg.test(n)?ns[n]=!0:($d[n]=!0,!1)}var V=!1;function ts(){var n=V;return V=!1,n}function bi(n,t,e){if(Ng(t))if(e===null)n.removeAttribute(t);else{switch(typeof e){case"undefined":case"function":case"symbol":n.removeAttribute(t);return;case"boolean":var l=t.toLowerCase().slice(0,5);if(l!=="data-"&&l!=="aria-"){n.removeAttribute(t);return}}n.setAttribute(t,e)}}function Iu(n,t,e){if(e===null)n.removeAttribute(t);else{switch(typeof e){case"undefined":case"function":case"symbol":case"boolean":n.removeAttribute(t);return}n.setAttribute(t,e)}}function Jt(n,t,e,l){if(l===null)n.removeAttribute(e);else{switch(typeof l){case"undefined":case"function":case"symbol":case"boolean":n.removeAttribute(e);return}n.setAttributeNS(t,e,l)}}function In(n){switch(typeof n){case"bigint":case"boolean":case"number":case"string":case"undefined":return n;case"object":return n;default:return""}}function F0(n){var t=n.type;return(n=n.nodeName)&&n.toLowerCase()==="input"&&(t==="checkbox"||t==="radio")}function Ag(n,t,e){var l=Object.getOwnPropertyDescriptor(n.constructor.prototype,t);if(!n.hasOwnProperty(t)&&typeof l<"u"&&typeof l.get=="function"&&typeof l.set=="function"){var a=l.get,u=l.set;return Object.defineProperty(n,t,{configurable:!0,get:function(){return a.call(this)},set:function(i){e=""+i,u.call(this,i)}}),Object.defineProperty(n,t,{enumerable:l.enumerable}),{getValue:function(){return e},setValue:function(i){e=""+i},stopTracking:function(){n._valueTracker=null,delete n[t]}}}}function ko(n){if(!n._valueTracker){var t=F0(n)?"checked":"value";n._valueTracker=Ag(n,t,""+n[t])}}function I0(n){if(!n)return!1;var t=n._valueTracker;if(!t)return!0;var e=t.getValue(),l="";return n&&(l=F0(n)?n.checked?"true":"false":n.value),n=l,n!==e?(t.setValue(n),!0):!1}var Eg=/[\n"\\]/g;function mt(n){return n.replace(Eg,function(t){return"\\"+t.charCodeAt(0).toString(16)+" "})}function Lo(n,t,e,l,a,u,i,c){n.name="",i!=null&&typeof i!="function"&&typeof i!="symbol"&&typeof i!="boolean"?n.type=i:n.removeAttribute("type"),t!=null?i==="number"?(t===0&&n.value===""||n.value!=t)&&(n.value=""+In(t)):n.value!==""+In(t)&&(n.value=""+In(t)):i!=="submit"&&i!=="reset"||n.removeAttribute("value"),t!=null?i==="number"&&n.value==t?ao(n,In(n.value)):ao(n,In(t)):e!=null?ao(n,In(e)):l!=null&&n.removeAttribute("value"),a==null&&u!=null&&(n.defaultChecked=!!u),a!=null&&(n.checked=a&&typeof a!="function"&&typeof a!="symbol"),c!=null&&typeof c!="function"&&typeof c!="symbol"&&typeof c!="boolean"?n.name=""+In(c):n.removeAttribute("name")}function P0(n,t,e,l,a,u,i,c){if(u!=null&&typeof u!="function"&&typeof u!="symbol"&&typeof u!="boolean"&&(n.type=u),t!=null||e!=null){if(!(u!=="submit"&&u!=="reset"||t!=null)){ko(n);return}e=e!=null?""+In(e):"",t=t!=null?""+In(t):e,c||t===n.value||(n.value=t),n.defaultValue=t}l=l??a,l=typeof l!="function"&&typeof l!="symbol"&&!!l,n.checked=c?n.checked:!!l,n.defaultChecked=!!l,i!=null&&typeof i!="function"&&typeof i!="symbol"&&typeof i!="boolean"&&(n.name=i),ko(n)}function ao(n,t){n.defaultValue!==""+t&&(n.defaultValue=""+t)}function Ll(n,t,e,l){if(n=n.options,t){t={};for(var a=0;a<e.length;a++)t["$"+e[a]]=!0;for(e=0;e<n.length;e++)a=t.hasOwnProperty("$"+n[e].value),n[e].selected!==a&&(n[e].selected=a),a&&l&&(n[e].defaultSelected=!0)}else{for(e=""+In(e),t=null,a=0;a<n.length;a++){if(n[a].value===e){n[a].selected=!0,l&&(n[a].defaultSelected=!0);return}t!==null||n[a].disabled||(t=n[a])}t!==null&&(t.selected=!0)}}function _0(n,t,e){if(t!=null&&(t=""+In(t),t!==n.value&&(n.value=t),e==null)){n.defaultValue!==t&&(n.defaultValue=t);return}n.defaultValue=e!=null?""+In(e):""}function $0(n,t,e,l){if(t==null){if(l!=null){if(e!=null)throw Error(v(92));if(Xa(l)){if(1<l.length)throw Error(v(93));l=l[0]}e=l}e==null&&(e=""),t=e}e=In(t),n.defaultValue=e,l=n.textContent,l===e&&l!==""&&l!==null&&(n.value=l),ko(n)}function na(n,t){if(t){var e=n.firstChild;if(e&&e===n.lastChild&&e.nodeType===3){e.nodeValue=t;return}}n.textContent=t}var Tg=new Set("animationIterationCount aspectRatio borderImageOutset borderImageSlice borderImageWidth boxFlex boxFlexGroup boxOrdinalGroup columnCount columns flex flexGrow flexPositive flexShrink flexNegative flexOrder gridArea gridRow gridRowEnd gridRowSpan gridRowStart gridColumn gridColumnEnd gridColumnSpan gridColumnStart fontWeight lineClamp lineHeight opacity order orphans scale tabSize widows zIndex zoom fillOpacity floodOpacity stopOpacity strokeDasharray strokeDashoffset strokeMiterlimit strokeOpacity strokeWidth MozAnimationIterationCount MozBoxFlex MozBoxFlexGroup MozLineClamp msAnimationIterationCount msFlex msZoom msFlexGrow msFlexNegative msFlexOrder msFlexPositive msFlexShrink msGridColumn msGridColumnSpan msGridRow msGridRowSpan WebkitAnimationIterationCount WebkitBoxFlex WebKitBoxFlexGroup WebkitBoxOrdinalGroup WebkitColumnCount WebkitColumns WebkitFlex WebkitFlexGrow WebkitFlexPositive WebkitFlexShrink WebkitLineClamp".split(" "));function es(n,t,e){var l=t.indexOf("--")===0;e==null||typeof e=="boolean"||e===""?l?n.setProperty(t,""):t==="float"?n.cssFloat="":n[t]="":l?n.setProperty(t,e):typeof e!="number"||e===0||Tg.has(t)?t==="float"?n.cssFloat=e:n[t]=(""+e).trim():n[t]=e+"px"}function n1(n,t,e){if(t!=null&&typeof t!="object")throw Error(v(62));if(n=n.style,e!=null){for(var l in e)!e.hasOwnProperty(l)||t!=null&&t.hasOwnProperty(l)||(l.indexOf("--")===0?n.setProperty(l,""):l==="float"?n.cssFloat="":n[l]="",V=!0);for(var a in t)l=t[a],t.hasOwnProperty(a)&&e[a]!==l&&(es(n,a,l),V=!0)}else for(var u in t)t.hasOwnProperty(u)&&es(n,u,t[u])}function Kr(n){if(n.indexOf("-")===-1)return!1;switch(n){case"annotation-xml":case"color-profile":case"font-face":case"font-face-src":case"font-face-uri":case"font-face-format":case"font-face-name":case"missing-glyph":return!1;default:return!0}}var Og=new Map([["acceptCharset","accept-charset"],["htmlFor","for"],["httpEquiv","http-equiv"],["crossOrigin","crossorigin"],["accentHeight","accent-height"],["alignmentBaseline","alignment-baseline"],["arabicForm","arabic-form"],["baselineShift","baseline-shift"],["capHeight","cap-height"],["clipPath","clip-path"],["clipRule","clip-rule"],["colorInterpolation","color-interpolation"],["colorInterpolationFilters","color-interpolation-filters"],["colorProfile","color-profile"],["colorRendering","color-rendering"],["dominantBaseline","dominant-baseline"],["enableBackground","enable-background"],["fillOpacity","fill-opacity"],["fillRule","fill-rule"],["floodColor","flood-color"],["floodOpacity","flood-opacity"],["fontFamily","font-family"],["fontSize","font-size"],["fontSizeAdjust","font-size-adjust"],["fontStretch","font-stretch"],["fontStyle","font-style"],["fontVariant","font-variant"],["fontWeight","font-weight"],["glyphName","glyph-name"],["glyphOrientationHorizontal","glyph-orientation-horizontal"],["glyphOrientationVertical","glyph-orientation-vertical"],["horizAdvX","horiz-adv-x"],["horizOriginX","horiz-origin-x"],["imageRendering","image-rendering"],["letterSpacing","letter-spacing"],["lightingColor","lighting-color"],["markerEnd","marker-end"],["markerMid","marker-mid"],["markerStart","marker-start"],["maskType","mask-type"],["overlinePosition","overline-position"],["overlineThickness","overline-thickness"],["paintOrder","paint-order"],["panose-1","panose-1"],["pointerEvents","pointer-events"],["renderingIntent","rendering-intent"],["shapeRendering","shape-rendering"],["stopColor","stop-color"],["stopOpacity","stop-opacity"],["strikethroughPosition","strikethrough-position"],["strikethroughThickness","strikethrough-thickness"],["strokeDasharray","stroke-dasharray"],["strokeDashoffset","stroke-dashoffset"],["strokeLinecap","stroke-linecap"],["strokeLinejoin","stroke-linejoin"],["strokeMiterlimit","stroke-miterlimit"],["strokeOpacity","stroke-opacity"],["strokeWidth","stroke-width"],["textAnchor","text-anchor"],["textDecoration","text-decoration"],["textRendering","text-rendering"],["transformOrigin","transform-origin"],["underlinePosition","underline-position"],["underlineThickness","underline-thickness"],["unicodeBidi","unicode-bidi"],["unicodeRange","unicode-range"],["unitsPerEm","units-per-em"],["vAlphabetic","v-alphabetic"],["vHanging","v-hanging"],["vIdeographic","v-ideographic"],["vMathematical","v-mathematical"],["vectorEffect","vector-effect"],["vertAdvY","vert-adv-y"],["vertOriginX","vert-origin-x"],["vertOriginY","vert-origin-y"],["wordSpacing","word-spacing"],["writingMode","writing-mode"],["xmlnsXlink","xmlns:xlink"],["xHeight","x-height"]]),Mg=/^[\u0000-\u001F ]*j[\r\n\t]*a[\r\n\t]*v[\r\n\t]*a[\r\n\t]*s[\r\n\t]*c[\r\n\t]*r[\r\n\t]*i[\r\n\t]*p[\r\n\t]*t[\r\n\t]*:/i;function hi(n){return Mg.test(""+n)?"javascript:throw new Error('React has blocked a javascript: URL as a security precaution.')":n}function Yt(){}var Qo=null;function Wr(n){return n=n.target||n.srcElement||window,n.correspondingUseElement&&(n=n.correspondingUseElement),n.nodeType===3?n.parentNode:n}var Rl=null,Ql=null;function ls(n){var t=sa(n);if(t&&(n=t.stateNode)){var e=n[Kn]||null;n:switch(n=t.stateNode,t.type){case"input":if(Lo(n,e.value,e.defaultValue,e.defaultValue,e.checked,e.defaultChecked,e.type,e.name),t=e.name,e.type==="radio"&&t!=null){for(e=n;e.parentNode;)e=e.parentNode;for(e=e.querySelectorAll('input[name="'+mt(""+t)+'"][type="radio"]'),t=0;t<e.length;t++){var l=e[t];if(l!==n&&l.form===n.form){var a=l[Kn]||null;if(!a)throw Error(v(90));Lo(l,a.value,a.defaultValue,a.defaultValue,a.checked,a.defaultChecked,a.type,a.name)}}for(t=0;t<e.length;t++)l=e[t],l.form===n.form&&I0(l)}break n;case"textarea":_0(n,e.value,e.defaultValue);break n;case"select":t=e.value,t!=null&&Ll(n,!!e.multiple,t,!1)}}}var uo=!1;function t1(n,t,e){if(uo)return n(t,e);uo=!0;try{var l=n(t);return l}finally{if(uo=!1,(Rl!==null||Ql!==null)&&(Sc(),Rl&&(t=Rl,n=Ql,Ql=Rl=null,ls(t),n)))for(t=0;t<n.length;t++)ls(n[t])}}function lu(n,t){var e=n.stateNode;if(e===null)return null;var l=e[Kn]||null;if(l===null)return null;e=l[t];n:switch(t){case"onClick":case"onClickCapture":case"onDoubleClick":case"onDoubleClickCapture":case"onMouseDown":case"onMouseDownCapture":case"onMouseMove":case"onMouseMoveCapture":case"onMouseUp":case"onMouseUpCapture":case"onMouseEnter":(l=!l.disabled)||(n=n.type,l=!(n==="button"||n==="input"||n==="select"||n==="textarea")),n=!l;break n;default:n=!1}if(n)return null;if(e&&typeof e!="function")throw Error(v(231,t,typeof e));return e}var _t=!(typeof window>"u"||typeof window.document>"u"||typeof window.document.createElement>"u"),Zo=!1;if(_t)try{Nl={},Object.defineProperty(Nl,"passive",{get:function(){Zo=!0}}),window.addEventListener("test",Nl,Nl),window.removeEventListener("test",Nl,Nl)}catch{Zo=!1}var Nl,xe=null,Fr=null,mi=null;function e1(){if(mi)return mi;var n,t=Fr,e=t.length,l,a="value"in xe?xe.value:xe.textContent,u=a.length;for(n=0;n<e&&t[n]===a[n];n++);var i=e-n;for(l=1;l<=i&&t[e-l]===a[u-l];l++);return mi=a.slice(n,1<l?1-l:void 0)}function gi(n){var t=n.keyCode;return"charCode"in n?(n=n.charCode,n===0&&t===13&&(n=13)):n=t,n===10&&(n=13),32<=n||n===13?n:0}function Pu(){return!0}function as(){return!1}function Vn(n){function t(e,l,a,u,i){this._reactName=e,this._targetInst=a,this.type=l,this.nativeEvent=u,this.target=i,this.currentTarget=null;for(var c in n)n.hasOwnProperty(c)&&(e=n[c],this[c]=e?e(u):u[c]);return this.isDefaultPrevented=(u.defaultPrevented!=null?u.defaultPrevented:u.returnValue===!1)?Pu:as,this.isPropagationStopped=as,this}return F(t.prototype,{preventDefault:function(){this.defaultPrevented=!0;var e=this.nativeEvent;e&&(e.preventDefault?e.preventDefault():typeof e.returnValue!="unknown"&&(e.returnValue=!1),this.isDefaultPrevented=Pu)},stopPropagation:function(){var e=this.nativeEvent;e&&(e.stopPropagation?e.stopPropagation():typeof e.cancelBubble!="unknown"&&(e.cancelBubble=!0),this.isPropagationStopped=Pu)},persist:function(){},isPersistent:Pu}),t}var Ge={eventPhase:0,bubbles:0,cancelable:0,timeStamp:function(n){return n.timeStamp||Date.now()},defaultPrevented:0,isTrusted:0},rc=Vn(Ge),zu=F({},Ge,{view:0,detail:0}),Cg=Vn(zu),io,co,Ra,fc=F({},zu,{screenX:0,screenY:0,clientX:0,clientY:0,pageX:0,pageY:0,ctrlKey:0,shiftKey:0,altKey:0,metaKey:0,getModifierState:Ir,button:0,buttons:0,relatedTarget:function(n){return n.relatedTarget===void 0?n.fromElement===n.srcElement?n.toElement:n.fromElement:n.relatedTarget},movementX:function(n){return"movementX"in n?n.movementX:(n!==Ra&&(Ra&&n.type==="mousemove"?(io=n.screenX-Ra.screenX,co=n.screenY-Ra.screenY):co=io=0,Ra=n),io)},movementY:function(n){return"movementY"in n?n.movementY:co}}),us=Vn(fc),Hg=F({},fc,{dataTransfer:0}),Ug=Vn(Hg),Rg=F({},zu,{relatedTarget:0}),oo=Vn(Rg),Dg=F({},Ge,{animationName:0,elapsedTime:0,pseudoElement:0}),Bg=Vn(Dg),Yg=F({},Ge,{clipboardData:function(n){return"clipboardData"in n?n.clipboardData:window.clipboardData}}),jg=Vn(Yg),Vg=F({},Ge,{data:0}),is=Vn(Vg),Xg={Esc:"Escape",Spacebar:" ",Left:"ArrowLeft",Up:"ArrowUp",Right:"ArrowRight",Down:"ArrowDown",Del:"Delete",Win:"OS",Menu:"ContextMenu",Apps:"ContextMenu",Scroll:"ScrollLock",MozPrintableKey:"Unidentified"},qg={8:"Backspace",9:"Tab",12:"Clear",13:"Enter",16:"Shift",17:"Control",18:"Alt",19:"Pause",20:"CapsLock",27:"Escape",32:" ",33:"PageUp",34:"PageDown",35:"End",36:"Home",37:"ArrowLeft",38:"ArrowUp",39:"ArrowRight",40:"ArrowDown",45:"Insert",46:"Delete",112:"F1",113:"F2",114:"F3",115:"F4",116:"F5",117:"F6",118:"F7",119:"F8",120:"F9",121:"F10",122:"F11",123:"F12",144:"NumLock",145:"ScrollLock",224:"Meta"},Gg={Alt:"altKey",Control:"ctrlKey",Meta:"metaKey",Shift:"shiftKey"};function kg(n){var t=this.nativeEvent;return t.getModifierState?t.getModifierState(n):(n=Gg[n])?!!t[n]:!1}function Ir(){return kg}var Lg=F({},zu,{key:function(n){if(n.key){var t=Xg[n.key]||n.key;if(t!=="Unidentified")return t}return n.type==="keypress"?(n=gi(n),n===13?"Enter":String.fromCharCode(n)):n.type==="keydown"||n.type==="keyup"?qg[n.keyCode]||"Unidentified":""},code:0,location:0,ctrlKey:0,shiftKey:0,altKey:0,metaKey:0,repeat:0,locale:0,getModifierState:Ir,charCode:function(n){return n.type==="keypress"?gi(n):0},keyCode:function(n){return n.type==="keydown"||n.type==="keyup"?n.keyCode:0},which:function(n){return n.type==="keypress"?gi(n):n.type==="keydown"||n.type==="keyup"?n.keyCode:0}}),Qg=Vn(Lg),Zg=F({},fc,{pointerId:0,width:0,height:0,pressure:0,tangentialPressure:0,tiltX:0,tiltY:0,twist:0,pointerType:0,isPrimary:0}),cs=Vn(Zg),Jg=F({},Ge,{submitter:0}),Kg=Vn(Jg),Wg=F({},zu,{touches:0,targetTouches:0,changedTouches:0,altKey:0,metaKey:0,ctrlKey:0,shiftKey:0,getModifierState:Ir}),Fg=Vn(Wg),Ig=F({},Ge,{propertyName:0,elapsedTime:0,pseudoElement:0}),Pg=Vn(Ig),_g=F({},fc,{deltaX:function(n){return"deltaX"in n?n.deltaX:"wheelDeltaX"in n?-n.wheelDeltaX:0},deltaY:function(n){return"deltaY"in n?n.deltaY:"wheelDeltaY"in n?-n.wheelDeltaY:"wheelDelta"in n?-n.wheelDelta:0},deltaZ:0,deltaMode:0}),$g=Vn(_g),np=F({},Ge,{newState:0,oldState:0,source:0}),tp=Vn(np),ep=[9,13,27,32],Pr=_t&&"CompositionEvent"in window,La=null;_t&&"documentMode"in document&&(La=document.documentMode);var lp=_t&&"TextEvent"in window&&!La,l1=_t&&(!Pr||La&&8<La&&11>=La),os=" ",rs=!1;function a1(n,t){switch(n){case"keyup":return ep.indexOf(t.keyCode)!==-1;case"keydown":return t.keyCode!==229;case"keypress":case"mousedown":case"focusout":return!0;default:return!1}}function u1(n){return n=n.detail,typeof n=="object"&&"data"in n?n.data:null}var Dl=!1;function ap(n,t){switch(n){case"compositionend":return u1(t);case"keypress":return t.which!==32?null:(rs=!0,os);case"textInput":return n=t.data,n===os&&rs?null:n;default:return null}}function up(n,t){if(Dl)return n==="compositionend"||!Pr&&a1(n,t)?(n=e1(),mi=Fr=xe=null,Dl=!1,n):null;switch(n){case"paste":return null;case"keypress":if(!(t.ctrlKey||t.altKey||t.metaKey)||t.ctrlKey&&t.altKey){if(t.char&&1<t.char.length)return t.char;if(t.which)return String.fromCharCode(t.which)}return null;case"compositionend":return l1&&t.locale!=="ko"?null:t.data;default:return null}}var ip={color:!0,date:!0,datetime:!0,"datetime-local":!0,email:!0,month:!0,number:!0,password:!0,range:!0,search:!0,tel:!0,text:!0,time:!0,url:!0,week:!0};function fs(n){var t=n&&n.nodeName&&n.nodeName.toLowerCase();return t==="input"?!!ip[n.type]:t==="textarea"}function i1(n,t,e,l){Rl?Ql?Ql.push(l):Ql=[l]:Rl=l,t=ac(t,"onChange"),0<t.length&&(e=new rc("onChange","change",null,e,l),n.push({event:e,listeners:t}))}var Qa=null,au=null;function cp(n){th(n,0)}function dc(n){var t=qa(n);if(I0(t))return n}function ds(n,t){if(n==="change")return t}var c1=!1;_t&&(_t?($u="oninput"in document,$u||(ro=document.createElement("div"),ro.setAttribute("oninput","return;"),$u=typeof ro.oninput=="function"),_u=$u):_u=!1,c1=_u&&(!document.documentMode||9<document.documentMode));var _u,$u,ro;function ss(){Qa&&(Qa.detachEvent("onpropertychange",o1),au=Qa=null)}function o1(n){if(n.propertyName==="value"&&dc(au)){var t=[];i1(t,au,n,Wr(n)),t1(cp,t)}}function op(n,t,e){n==="focusin"?(ss(),Qa=t,au=e,Qa.attachEvent("onpropertychange",o1)):n==="focusout"&&ss()}function rp(n){if(n==="selectionchange"||n==="keyup"||n==="keydown")return dc(au)}function fp(n,t){if(n==="click")return dc(t)}function dp(n,t){if(n==="input"||n==="change")return dc(t)}function sp(n,t){return n===t&&(n!==0||1/n===1/t)||n!==n&&t!==t}var at=typeof Object.is=="function"?Object.is:sp;function uu(n,t){if(at(n,t))return!0;if(typeof n!="object"||n===null||typeof t!="object"||t===null)return!1;var e=Object.keys(n),l=Object.keys(t);if(e.length!==l.length)return!1;for(l=0;l<e.length;l++){var a=e[l];if(!Go.call(t,a)||!at(n[a],t[a]))return!1}return!0}function Jo(n){if(n=n||(typeof document<"u"?document:void 0),typeof n>"u")return null;try{return n.activeElement||n.body}catch{return n.body}}function bs(n){for(;n&&n.firstChild;)n=n.firstChild;return n}function hs(n,t){var e=bs(n);n=0;for(var l;e;){if(e.nodeType===3){if(l=n+e.textContent.length,n<=t&&l>=t)return{node:e,offset:t-n};n=l}n:{for(;e;){if(e.nextSibling){e=e.nextSibling;break n}e=e.parentNode}e=void 0}e=bs(e)}}function r1(n,t){return n&&t?n===t?!0:n&&n.nodeType===3?!1:t&&t.nodeType===3?r1(n,t.parentNode):"contains"in n?n.contains(t):n.compareDocumentPosition?!!(n.compareDocumentPosition(t)&16):!1:!1}function f1(n){n=n!=null&&n.ownerDocument!=null&&n.ownerDocument.defaultView!=null?n.ownerDocument.defaultView:window;for(var t=Jo(n.document);t instanceof n.HTMLIFrameElement;){try{var e=typeof t.contentWindow.location.href=="string"}catch{e=!1}if(e)n=t.contentWindow;else break;t=Jo(n.document)}return t}function _r(n){var t=n&&n.nodeName&&n.nodeName.toLowerCase();return t&&(t==="input"&&(n.type==="text"||n.type==="search"||n.type==="tel"||n.type==="url"||n.type==="password")||t==="textarea"||n.contentEditable==="true")}var bp=_t&&"documentMode"in document&&11>=document.documentMode,Bl=null,Ko=null,Za=null,Wo=!1;function ms(n,t,e){var l=e.window===e?e.document:e.nodeType===9?e:e.ownerDocument;Wo||Bl==null||Bl!==Jo(l)||(l=Bl,"selectionStart"in l&&_r(l)?l={start:l.selectionStart,end:l.selectionEnd}:(l=(l.ownerDocument&&l.ownerDocument.defaultView||window).getSelection(),l={anchorNode:l.anchorNode,anchorOffset:l.anchorOffset,focusNode:l.focusNode,focusOffset:l.focusOffset}),Za&&uu(Za,l)||(Za=l,l=ac(Ko,"onSelect"),0<l.length&&(t=new rc("onSelect","select",null,t,e),n.push({event:t,listeners:l}),t.target=Bl)))}function Ze(n,t){var e={};return e[n.toLowerCase()]=t.toLowerCase(),e["Webkit"+n]="webkit"+t,e["Moz"+n]="moz"+t,e}var Yl={animationend:Ze("Animation","AnimationEnd"),animationiteration:Ze("Animation","AnimationIteration"),animationstart:Ze("Animation","AnimationStart"),transitionrun:Ze("Transition","TransitionRun"),transitionstart:Ze("Transition","TransitionStart"),transitioncancel:Ze("Transition","TransitionCancel"),transitionend:Ze("Transition","TransitionEnd")},fo={},d1={};_t&&(d1=document.createElement("div").style,"AnimationEvent"in window||(delete Yl.animationend.animation,delete Yl.animationiteration.animation,delete Yl.animationstart.animation),"TransitionEvent"in window||delete Yl.transitionend.transition);function bl(n){if(fo[n])return fo[n];if(!Yl[n])return n;var t=Yl[n],e;for(e in t)if(t.hasOwnProperty(e)&&e in d1)return fo[n]=t[e];return n}var s1=bl("animationend"),b1=bl("animationiteration"),h1=bl("animationstart"),hp=bl("transitionrun"),mp=bl("transitionstart"),gp=bl("transitioncancel"),m1=bl("transitionend"),g1=new Map,Fo="abort auxClick beforeToggle cancel canPlay canPlayThrough click close contextMenu copy cut drag dragEnd dragEnter dragExit dragLeave dragOver dragStart drop durationChange emptied encrypted ended error fullscreenChange fullscreenError gotPointerCapture input invalid keyDown keyPress keyUp load loadedData loadedMetadata loadStart lostPointerCapture mouseDown mouseMove mouseOut mouseOver mouseUp paste pause play playing pointerCancel pointerDown pointerMove pointerOut pointerOver pointerUp progress rateChange reset resize seeked seeking stalled submit suspend timeUpdate touchCancel touchEnd touchStart volumeChange scroll toggle touchMove waiting wheel".split(" ");Fo.push("scrollEnd");function Et(n,t){g1.set(n,t),sl(t,[n])}var pp=0;function $t(n,t){if(n.name!=null&&n.name!=="auto")return n.name;if(t.autoName!==null)return t.autoName;n=At.identifierPrefix;var e=pp++;return n="_"+n+"t_"+e.toString(32)+"_",t.autoName=n}function gs(n){if(n==null||typeof n=="string")return n;var t=null,e=Pl;if(e!==null)for(var l=0;l<e.length;l++){var a=n[e[l]];if(a!=null){if(a==="none")return"none";t=t==null?a:t+(" "+a)}}return t??n.default}function ue(n,t){return n=gs(n),t=gs(t),t==null?n==="auto"?null:n:t==="auto"?null:t}var ji=typeof reportError=="function"?reportError:function(n){if(typeof window=="object"&&typeof window.ErrorEvent=="function"){var t=new window.ErrorEvent("error",{bubbles:!0,cancelable:!0,message:typeof n=="object"&&n!==null&&typeof n.message=="string"?String(n.message):String(n),error:n});if(!window.dispatchEvent(t))return}else if(typeof process=="object"&&typeof process.emit=="function"){process.emit("uncaughtException",n);return}console.error(n)},st=[],jl=0,$r=0;function sc(){for(var n=jl,t=$r=jl=0;t<n;){var e=st[t];st[t++]=null;var l=st[t];st[t++]=null;var a=st[t];st[t++]=null;var u=st[t];if(st[t++]=null,l!==null&&a!==null){var i=l.pending;i===null?a.next=a:(a.next=i.next,i.next=a),l.pending=a}u!==0&&p1(e,a,u)}}function bc(n,t,e,l){st[jl++]=n,st[jl++]=t,st[jl++]=e,st[jl++]=l,$r|=l,n.lanes|=l,n=n.alternate,n!==null&&(n.lanes|=l)}function nf(n,t,e,l){return bc(n,t,e,l),Vi(n)}function hl(n,t){return bc(n,null,null,t),Vi(n)}function p1(n,t,e){n.lanes|=e;var l=n.alternate;l!==null&&(l.lanes|=e);for(var a=!1,u=n.return;u!==null;)u.childLanes|=e,l=u.alternate,l!==null&&(l.childLanes|=e),u.tag===22&&(n=u.stateNode,n===null||n._visibility&1||(a=!0)),n=u,u=u.return;return n.tag===3?(u=n.stateNode,a&&t!==null&&(a=31-et(e),n=u.hiddenUpdates,l=n[a],l===null?n[a]=[t]:l.push(t),t.lane=e|536870912),u):null}function Vi(n){if(50<tu)throw tu=0,Ei=null,Error(v(185));for(var t=n.return;t!==null;)n=t,t=n.return;return n.tag===3?n.stateNode:null}var Vl={};function yp(n,t,e,l){this.tag=n,this.key=e,this.sibling=this.child=this.return=this.stateNode=this.type=this.elementType=null,this.index=0,this.refCleanup=this.ref=null,this.pendingProps=t,this.dependencies=this.memoizedState=this.updateQueue=this.memoizedProps=null,this.mode=l,this.subtreeFlags=this.flags=0,this.deletions=null,this.childLanes=this.lanes=0,this.alternate=null}function Qn(n,t,e,l){return new yp(n,t,e,l)}function tf(n){return n=n.prototype,!(!n||!n.isReactComponent)}function It(n,t){var e=n.alternate;return e===null?(e=Qn(n.tag,t,n.key,n.mode),e.elementType=n.elementType,e.type=n.type,e.stateNode=n.stateNode,e.alternate=n,n.alternate=e):(e.pendingProps=t,e.type=n.type,e.flags=0,e.subtreeFlags=0,e.deletions=null),e.flags=n.flags&1206910976,e.childLanes=n.childLanes,e.lanes=n.lanes,e.child=n.child,e.memoizedProps=n.memoizedProps,e.memoizedState=n.memoizedState,e.updateQueue=n.updateQueue,t=n.dependencies,e.dependencies=t===null?null:{lanes:t.lanes,firstContext:t.firstContext},e.sibling=n.sibling,e.index=n.index,e.ref=n.ref,e.refCleanup=n.refCleanup,e}function y1(n,t){n.flags&=1206910978;var e=n.alternate;return e===null?(n.childLanes=0,n.lanes=t,n.child=null,n.subtreeFlags=0,n.memoizedProps=null,n.memoizedState=null,n.updateQueue=null,n.dependencies=null,n.stateNode=null):(n.childLanes=e.childLanes,n.lanes=e.lanes,n.child=e.child,n.subtreeFlags=0,n.deletions=null,n.memoizedProps=e.memoizedProps,n.memoizedState=e.memoizedState,n.updateQueue=e.updateQueue,n.type=e.type,t=e.dependencies,n.dependencies=t===null?null:{lanes:t.lanes,firstContext:t.firstContext}),n}function pi(n,t,e,l,a,u){var i=0;if(l=n,typeof l=="function")tf(l)&&(i=1);else if(typeof l=="string")i=Qy(n,e,Xt.current)?26:n==="html"||n==="head"||n==="body"?27:5;else n:switch(l){case Yo:return n=Qn(31,e,t,a),n.elementType=Yo,n.lanes=u,n;case Hl:return $e(e.children,a,u,t);case B0:i=8,a|=24;break;case Ro:return n=Qn(12,e,t,a|2),n.elementType=Ro,n.lanes=u,n;case Do:return n=Qn(13,e,t,a),n.elementType=Do,n.lanes=u,n;case Bo:return n=Qn(19,e,t,a),n.elementType=Bo,n.lanes=u,n;case ug:case jo:return n=a|32,n=Qn(30,e,t,n),n.elementType=jo,n.lanes=u,n.stateNode={autoName:null,paired:null,clones:null,ref:null},n;default:if(typeof l=="object"&&l!==null)switch(l.$$typeof){case Bt:i=10;break n;case Y0:i=9;break n;case kr:i=11;break n;case Lr:i=14;break n;case pe:i=16,l=null;break n}i=29,e=Error(v(130,n===null?"null":typeof n,"")),l=null}return t=Qn(i,e,t,a),t.elementType=n,t.type=l,t.lanes=u,t}function $e(n,t,e,l){return n=Qn(7,n,l,t),n.lanes=e,n}function so(n,t,e){return n=Qn(6,n,null,t),n.lanes=e,n}function w1(n){var t=Qn(18,null,null,0);return t.stateNode=n,t}function bo(n,t,e){return t=Qn(4,n.children!==null?n.children:[],n.key,t),t.lanes=e,t.stateNode={containerInfo:n.containerInfo,pendingChildren:null,implementation:n.implementation},t}var ps=new WeakMap;function gt(n,t){if(typeof n=="object"&&n!==null){var e=ps.get(n);return e!==void 0?e:(t={value:n,source:t,stack:Fd(t)},ps.set(n,t),t)}return{value:n,source:t,stack:Fd(t)}}var Xl=[],ql=0,Xi=null,iu=0,bt=[],ht=0,Ye=null,jt=1,Vt="";function Wt(n,t){Xl[ql++]=iu,Xl[ql++]=Xi,Xi=n,iu=t}function v1(n,t,e){bt[ht++]=jt,bt[ht++]=Vt,bt[ht++]=Ye,Ye=n;var l=jt;n=Vt;var a=32-et(l)-1;l&=~(1<<a),e+=1;var u=32-et(t)+a;if(30<u){var i=a-a%5;u=(l&(1<<i)-1).toString(32),l>>=i,a-=i,jt=1<<32-et(t)+a|e<<a|l,Vt=u+n}else jt=1<<u|e<<a|l,Vt=n}function hc(n){n.return!==null&&(Wt(n,1),v1(n,1,0))}function ef(n){for(;n===Xi;)Xi=Xl[--ql],Xl[ql]=null,iu=Xl[--ql],Xl[ql]=null;for(;n===Ye;)Ye=bt[--ht],bt[ht]=null,Vt=bt[--ht],bt[ht]=null,jt=bt[--ht],bt[ht]=null}function x1(n,t){bt[ht++]=jt,bt[ht++]=Vt,bt[ht++]=Ye,jt=t.id,Vt=t.overflow,Ye=n}var wn=null,$=null,R=!1,Te=null,pt=!1,Io=Error(v(519));function je(n){var t=Error(v(418,1<arguments.length&&arguments[1]!==void 0&&arguments[1]?"text":"HTML",""));throw cu(gt(t,n)),Io}function ys(n){var t=n.stateNode,e=n.type,l=n.memoizedProps;switch(t[xn]=n,t[Kn]=l,e){case"dialog":D("cancel",t),D("close",t);break;case"iframe":case"object":case"embed":D("load",t);break;case"video":case"audio":for(e=0;e<du.length;e++)D(du[e],t);break;case"source":D("error",t);break;case"img":case"image":case"link":D("error",t),D("load",t);break;case"details":D("toggle",t);break;case"input":D("invalid",t),P0(t,l.value,l.defaultValue,l.checked,l.defaultChecked,l.type,l.name,!0);break;case"select":D("invalid",t);break;case"textarea":D("invalid",t),$0(t,l.value,l.defaultValue,l.children)}e=l.children,typeof e!="string"&&typeof e!="number"&&typeof e!="bigint"||t.textContent===""+e||l.suppressHydrationWarning===!0||lh(t.textContent,e)?(l.popover!=null&&(D("beforetoggle",t),D("toggle",t)),l.onScroll!=null&&D("scroll",t),l.onScrollEnd!=null&&D("scrollend",t),l.onClick!=null&&(t.onclick=Yt),t=!0):t=!1,t||je(n,!0)}function qi(n){for(wn=n.return;wn;)switch(wn.tag){case 5:case 31:case 13:pt=!1;return;case 27:case 3:pt=!0;return;default:wn=wn.return}}function Al(n){if(n!==wn)return!1;if(!R)return qi(n),R=!0,!1;var t=n.tag,e;if((e=t!==3&&t!==27)&&((e=t===5)&&(e=n.type,e=!(e!=="form"&&e!=="button")||Dr(n.type,n.memoizedProps)),e=!e),e&&$&&je(n),qi(n),t===13){if(n=n.memoizedState,n=n!==null?n.dehydrated:null,!n)throw Error(v(317));$=h0(n)}else if(t===31){if(n=n.memoizedState,n=n!==null?n.dehydrated:null,!n)throw Error(v(317));$=h0(n)}else t===27?(t=$,ke(n.type)?(n=Vr,Vr=null,$=n):$=t):$=wn?yt(n.stateNode.nextSibling):null;return!0}function ll(){$=wn=null,R=!1}function ho(){var n=Te;return n!==null&&(kn===null?kn=n:kn.push.apply(kn,n),Te=null),n}function cu(n){Te===null?Te=[n]:Te.push(n)}var Po=kt(null),ml=null,Ft=null;function Se(n,t,e){nn(Po,t._currentValue),t._currentValue=e}function Pt(n){n._currentValue=Po.current,zn(Po)}function yi(n,t,e){for(;n!==null;){var l=n.alternate;if((n.childLanes&t)!==t?(n.childLanes|=t,l!==null&&(l.childLanes|=t)):l!==null&&(l.childLanes&t)!==t&&(l.childLanes|=t),n===e)break;n=n.return}}function _o(n,t,e,l){var a=n.child;for(a!==null&&(a.return=n);a!==null;){var u=a.dependencies;if(u!==null){var i=a.child;u=u.firstContext;n:for(;u!==null;){var c=u;u=a;for(var o=0;o<t.length;o++)if(c.context===t[o]){u.lanes|=e,c=u.alternate,c!==null&&(c.lanes|=e),yi(u.return,e,n),l||(i=null);break n}u=c.next}}else if(a.tag===18){if(i=a.return,i===null)throw Error(v(341));i.lanes|=e,u=i.alternate,u!==null&&(u.lanes|=e),yi(i,e,n),i=null}else a.tag===13&&a.memoizedState!==null&&a.memoizedState.dehydrated===null?(a.lanes|=e,i=a.alternate,i!==null&&(i.lanes|=e),yi(a.return,e,n),i=a.child,i=i!==null?i.sibling:null):i=a.child;if(i!==null)i.return=a;else for(i=a;i!==null;){if(i===n){i=null;break}if(a=i.sibling,a!==null){a.return=i.return,i=a;break}i=i.return}a=i}}function al(n,t,e,l){n=null;for(var a=t,u=!1;a!==null;){if(!u){if((a.flags&524288)!==0)u=!0;else if((a.flags&262144)!==0)break}if(a.tag===10){var i=a.alternate;if(i===null)throw Error(v(387));if(i=i.memoizedProps,i!==null){var c=a.type;at(a.pendingProps.value,i.value)||(n!==null?n.push(c):n=[c])}}else if(a===Ui.current){if(i=a.alternate,i===null)throw Error(v(387));i.memoizedState.memoizedState!==a.memoizedState.memoizedState&&(n!==null?n.push(oa):n=[oa])}a=a.return}return n!==null&&_o(t,n,e,l),t.flags|=262144,n!==null}function Gi(n){for(n=n.firstContext;n!==null;){if(!at(n.context._currentValue,n.memoizedValue))return!0;n=n.next}return!1}function ul(n){ml=n,Ft=null,n=n.dependencies,n!==null&&(n.firstContext=null)}function Sn(n){return S1(ml,n)}function ni(n,t){return ml===null&&ul(n),S1(n,t)}function S1(n,t){var e=t._currentValue;if(t={context:t,memoizedValue:e,next:null},Ft===null){if(n===null)throw Error(v(308));Ft=t,n.dependencies={lanes:0,firstContext:t},n.flags|=524288}else Ft=Ft.next=t;return e}var wp=typeof AbortController<"u"?AbortController:function(){var n=[],t=this.signal={aborted:!1,addEventListener:function(e,l){n.push(l)}};this.abort=function(){t.aborted=!0,n.forEach(function(e){return e()})}},vp=mn.unstable_scheduleCallback,xp=mn.unstable_NormalPriority,dn={$$typeof:Bt,Consumer:null,Provider:null,_currentValue:null,_currentValue2:null,_threadCount:0};function lf(){return{controller:new wp,data:new Map,refCount:0}}function Nu(n){n.refCount--,n.refCount===0&&vp(xp,function(){n.controller.abort()})}function ws(n,t){if((n.pendingLanes&4194048)!==0){var e=n.transitionTypes;for(e===null&&(e=n.transitionTypes=[]),n=0;n<t.length;n++){var l=t[n];e.indexOf(l)===-1&&e.push(l)}}}var Ga=null;function Sp(n){var t=n.transitionTypes;return n.transitionTypes=null,t}var Ja=null,$o=0,il=0,Zl=null;function zp(n,t){if(Ja===null){var e=Ja=[];$o=0,il=Uf(),Zl={status:"pending",value:void 0,then:function(l){e.push(l)}}}return $o++,t.then(vs,vs),t}function vs(){if(--$o===0&&(Ga=null,Ja!==null)){Zl!==null&&(Zl.status="fulfilled");var n=Ja;Ja=null,il=0,Zl=null;for(var t=0;t<n.length;t++)(0,n[t])()}}function Np(n,t){var e=[],l={status:"pending",value:null,reason:null,then:function(a){e.push(a)}};return n.then(function(){l.status="fulfilled",l.value=t;for(var a=0;a<e.length;a++)(0,e[a])(t)},function(a){for(l.status="rejected",l.reason=a,a=0;a<e.length;a++)(0,e[a])(void 0)}),l}var xs=T.S;T.S=function(n,t){if(qb=nt(),typeof t=="object"&&t!==null&&typeof t.then=="function"&&zp(n,t),Ga!==null)for(var e=ua;e!==null;)ws(e,Ga),e=e.next;if(e=n.types,e!==null){for(var l=ua;l!==null;)ws(l,e),l=l.next;if(il!==0){l=Ga,l===null&&(l=Ga=[]);for(var a=0;a<e.length;a++){var u=e[a];l.indexOf(u)===-1&&l.push(u)}}}xs!==null&&xs(n,t)};var nl=kt(null);function af(){var n=nl.current;return n!==null?n:W.pooledCache}function wi(n,t){t===null?nn(nl,nl.current):nn(nl,t.pool)}function z1(){var n=af();return n===null?null:{parent:dn._currentValue,pool:n}}var ba=Error(v(460)),uf=Error(v(474)),mc=Error(v(542)),ki={then:function(){}};function Ss(n){return n=n.status,n==="fulfilled"||n==="rejected"}function N1(n,t,e){switch(e=n[e],e===void 0?n.push(t):e!==t&&(t.then(Yt,Yt),t=e),t.status){case"fulfilled":return t.value;case"rejected":throw n=t.reason,Ns(n),n===void 0&&!("reason"in t)?Error(v(600)):n;default:if(typeof t.status=="string")t.then(Yt,Yt);else{if(n=W,n!==null&&100<n.shellSuspendCounter)throw Error(v(482));n=t,n.status="pending",n.then(function(l){if(t.status==="pending"){var a=t;a.status="fulfilled",a.value=l}},function(l){if(t.status==="pending"){var a=t;a.status="rejected",a.reason=l}})}switch(t.status){case"fulfilled":return t.value;case"rejected":throw n=t.reason,Ns(n),n}throw tl=t,ba}}function We(n){try{var t=n._init;return t(n._payload)}catch(e){throw e!==null&&typeof e=="object"&&typeof e.then=="function"?(tl=e,ba):e}}var tl=null;function zs(){if(tl===null)throw Error(v(459));var n=tl;return tl=null,n}function Ns(n){if(n===ba||n===mc)throw Error(v(483))}var Jl=null,ou=0;function ti(n){var t=ou;return ou+=1,Jl===null&&(Jl=[]),N1(Jl,n,t)}function he(n,t){t=t.props.ref,n.ref=t!==void 0?t:null}function ei(n,t){throw t.$$typeof===ag?Error(v(525)):(n=Object.prototype.toString.call(t),Error(v(31,n==="[object Object]"?"object with keys {"+Object.keys(t).join(", ")+"}":n)))}function A1(n){function t(h,d){if(n){var p=h.deletions;p===null?(h.deletions=[d],h.flags|=16):p.push(d)}}function e(h,d){if(!n)return null;for(;d!==null;)t(h,d),d=d.sibling;return null}function l(h){for(var d=new Map;h!==null;)h.key===null?d.set(h.index,h):d.set(h.key,h),h=h.sibling;return d}function a(h,d){return h=It(h,d),h.index=0,h.sibling=null,h}function u(h,d,p){return h.index=p,n?(p=h.alternate,p!==null?(p=p.index,p<d?(h.flags|=2,d):p):(h.flags|=134217730,d)):(h.flags|=1048576,d)}function i(h){return n&&h.alternate===null&&(h.flags|=134217730),h}function c(h,d,p,y){return d===null||d.tag!==6?(d=so(p,h.mode,y),d.return=h,d):(d=a(d,p),d.return=h,d)}function o(h,d,p,y){var z=p.type;return z===Hl?(h=s(h,d,p.props.children,y,p.key),he(h,p),h):d!==null&&(d.elementType===z||typeof z=="object"&&z!==null&&z.$$typeof===pe&&We(z)===d.type)?(d=a(d,p.props),he(d,p),d.return=h,d):(d=pi(p.type,p.key,p.props,null,h.mode,y),he(d,p),d.return=h,d)}function f(h,d,p,y){return d===null||d.tag!==4||d.stateNode.containerInfo!==p.containerInfo||d.stateNode.implementation!==p.implementation?(d=bo(p,h.mode,y),d.return=h,d):(d=a(d,p.children||[]),d.return=h,d)}function s(h,d,p,y,z){return d===null||d.tag!==7?(d=$e(p,h.mode,y,z),d.return=h,d):(d=a(d,p),d.return=h,d)}function g(h,d,p){if(typeof d=="string"&&d!==""||typeof d=="number"||typeof d=="bigint")return d=so(""+d,h.mode,p),d.return=h,d;if(typeof d=="object"&&d!==null){switch(d.$$typeof){case Ju:return p=pi(d.type,d.key,d.props,null,h.mode,p),he(p,d),p.return=h,p;case Va:return d=bo(d,h.mode,p),d.return=h,d;case pe:return d=We(d),g(h,d,p)}if(Xa(d)||Ua(d))return d=$e(d,h.mode,p,null),d.return=h,d;if(typeof d.then=="function")return g(h,ti(d),p);if(d.$$typeof===Bt)return g(h,ni(h,d),p);ei(h,d)}return null}function b(h,d,p,y){var z=d!==null?d.key:null;if(typeof p=="string"&&p!==""||typeof p=="number"||typeof p=="bigint")return z!==null?null:c(h,d,""+p,y);if(typeof p=="object"&&p!==null){switch(p.$$typeof){case Ju:return p.key===z?o(h,d,p,y):null;case Va:return p.key===z?f(h,d,p,y):null;case pe:return p=We(p),b(h,d,p,y)}if(Xa(p)||Ua(p))return z!==null?null:s(h,d,p,y,null);if(typeof p.then=="function")return b(h,d,ti(p),y);if(p.$$typeof===Bt)return b(h,d,ni(h,p),y);ei(h,p)}return null}function m(h,d,p,y,z){if(typeof y=="string"&&y!==""||typeof y=="number"||typeof y=="bigint")return h=h.get(p)||null,c(d,h,""+y,z);if(typeof y=="object"&&y!==null){switch(y.$$typeof){case Ju:return h=h.get(y.key===null?p:y.key)||null,o(d,h,y,z);case Va:return h=h.get(y.key===null?p:y.key)||null,f(d,h,y,z);case pe:return y=We(y),m(h,d,p,y,z)}if(Xa(y)||Ua(y))return h=h.get(p)||null,s(d,h,y,z,null);if(typeof y.then=="function")return m(h,d,p,ti(y),z);if(y.$$typeof===Bt)return m(h,d,p,ni(d,y),z);ei(d,y)}return null}function w(h,d,p,y){for(var z=null,O=null,A=d,E=d=0,X=null;A!==null&&E<p.length;E++){A.index>E?(X=A,A=null):X=A.sibling;var C=b(h,A,p[E],y);if(C===null){A===null&&(A=X);break}n&&A&&C.alternate===null&&t(h,A),d=u(C,d,E),O===null?z=C:O.sibling=C,O=C,A=X}if(E===p.length)return e(h,A),R&&Wt(h,E),z;if(A===null){for(;E<p.length;E++)A=g(h,p[E],y),A!==null&&(d=u(A,d,E),O===null?z=A:O.sibling=A,O=A);return R&&Wt(h,E),z}for(A=l(A);E<p.length;E++)X=m(A,h,E,p[E],y),X!==null&&(n&&(C=X.alternate,C!==null&&A.delete(C.key===null?E:C.key)),d=u(X,d,E),O===null?z=X:O.sibling=X,O=X);return n&&A.forEach(function(On){return t(h,On)}),R&&Wt(h,E),z}function x(h,d,p,y){if(p==null)throw Error(v(151));for(var z=null,O=null,A=d,E=d=0,X=null,C=p.next();A!==null&&!C.done;E++,C=p.next()){A.index>E?(X=A,A=null):X=A.sibling;var On=b(h,A,C.value,y);if(On===null){A===null&&(A=X);break}n&&A&&On.alternate===null&&t(h,A),d=u(On,d,E),O===null?z=On:O.sibling=On,O=On,A=X}if(C.done)return e(h,A),R&&Wt(h,E),z;if(A===null){for(;!C.done;E++,C=p.next())C=g(h,C.value,y),C!==null&&(d=u(C,d,E),O===null?z=C:O.sibling=C,O=C);return R&&Wt(h,E),z}for(A=l(A);!C.done;E++,C=p.next())C=m(A,h,E,C.value,y),C!==null&&(n&&(X=C.alternate,X!==null&&A.delete(X.key===null?E:X.key)),d=u(C,d,E),O===null?z=C:O.sibling=C,O=C);return n&&A.forEach(function(vt){return t(h,vt)}),R&&Wt(h,E),z}function N(h,d,p,y){if(typeof p=="object"&&p!==null&&p.type===Hl&&p.key===null&&p.props.ref===void 0&&(p=p.props.children),typeof p=="object"&&p!==null){switch(p.$$typeof){case Ju:n:{for(var z=p.key;d!==null;){if(d.key===z){if(z=p.type,z===Hl){if(d.tag===7){e(h,d.sibling),y=a(d,p.props.children),he(y,p),y.return=h,h=y;break n}}else if(d.elementType===z||typeof z=="object"&&z!==null&&z.$$typeof===pe&&We(z)===d.type){e(h,d.sibling),y=a(d,p.props),he(y,p),y.return=h,h=y;break n}e(h,d);break}else t(h,d);d=d.sibling}p.type===Hl?(y=$e(p.props.children,h.mode,y,p.key),he(y,p),y.return=h,h=y):(y=pi(p.type,p.key,p.props,null,h.mode,y),he(y,p),y.return=h,h=y)}return i(h);case Va:n:{for(z=p.key;d!==null;){if(d.key===z)if(d.tag===4&&d.stateNode.containerInfo===p.containerInfo&&d.stateNode.implementation===p.implementation){e(h,d.sibling),y=a(d,p.children||[]),y.return=h,h=y;break n}else{e(h,d);break}else t(h,d);d=d.sibling}y=bo(p,h.mode,y),y.return=h,h=y}return i(h);case pe:return p=We(p),N(h,d,p,y)}if(Xa(p))return w(h,d,p,y);if(Ua(p)){if(z=Ua(p),typeof z!="function")throw Error(v(150));return p=z.call(p),x(h,d,p,y)}if(typeof p.then=="function")return N(h,d,ti(p),y);if(p.$$typeof===Bt)return N(h,d,ni(h,p),y);ei(h,p)}return typeof p=="string"&&p!==""||typeof p=="number"||typeof p=="bigint"?(p=""+p,d!==null&&d.tag===6?(e(h,d.sibling),y=a(d,p),y.return=h,h=y):(e(h,d),y=so(p,h.mode,y),y.return=h,h=y),i(h)):e(h,d)}return function(h,d,p,y){try{ou=0;var z=N(h,d,p,y);return Jl=null,z}catch(A){if(A===ba||A===mc)throw A;var O=Qn(29,A,null,h.mode);return O.lanes=y,O.return=h,O}}}var cl=A1(!0),E1=A1(!1),ye=!1;function cf(n){n.updateQueue={baseState:n.memoizedState,firstBaseUpdate:null,lastBaseUpdate:null,shared:{pending:null,lanes:0,hiddenCallbacks:null},callbacks:null}}function nr(n,t){n=n.updateQueue,t.updateQueue===n&&(t.updateQueue={baseState:n.baseState,firstBaseUpdate:n.firstBaseUpdate,lastBaseUpdate:n.lastBaseUpdate,shared:n.shared,callbacks:null})}function Oe(n){return{lane:n,tag:0,payload:null,callback:null,next:null}}function Me(n,t,e){var l=n.updateQueue;if(l===null)return null;if(l=l.shared,(q&2)!==0){var a=l.pending;return a===null?t.next=t:(t.next=a.next,a.next=t),l.pending=t,t=Vi(n),p1(n,null,e),t}return bc(n,l,t,e),Vi(n)}function Ka(n,t,e){if(t=t.updateQueue,t!==null&&(t=t.shared,(e&4194048)!==0)){var l=t.lanes;l&=n.pendingLanes,e|=l,t.lanes=e,L0(n,e)}}function mo(n,t){var e=n.updateQueue,l=n.alternate;if(l!==null&&(l=l.updateQueue,e===l)){var a=null,u=null;if(e=e.firstBaseUpdate,e!==null){do{var i={lane:e.lane,tag:e.tag,payload:e.payload,callback:null,next:null};u===null?a=u=i:u=u.next=i,e=e.next}while(e!==null);u===null?a=u=t:u=u.next=t}else a=u=t;e={baseState:l.baseState,firstBaseUpdate:a,lastBaseUpdate:u,shared:l.shared,callbacks:l.callbacks},n.updateQueue=e;return}n=e.lastBaseUpdate,n===null?e.firstBaseUpdate=t:n.next=t,e.lastBaseUpdate=t}var tr=!1;function Wa(){if(tr){var n=Zl;if(n!==null)throw n}}function Fa(n,t,e,l){tr=!1;var a=n.updateQueue;ye=!1;var u=a.firstBaseUpdate,i=a.lastBaseUpdate,c=a.shared.pending;if(c!==null){a.shared.pending=null;var o=c,f=o.next;o.next=null,i===null?u=f:i.next=f,i=o;var s=n.alternate;s!==null&&(s=s.updateQueue,c=s.lastBaseUpdate,c!==i&&(c===null?s.firstBaseUpdate=f:c.next=f,s.lastBaseUpdate=o))}if(u!==null){var g=a.baseState;i=0,s=f=o=null,c=u;do{var b=c.lane&-536870913,m=b!==c.lane;if(m?(Y&b)===b:(l&b)===b){b!==0&&b===il&&(tr=!0),s!==null&&(s=s.next={lane:0,tag:c.tag,payload:c.payload,callback:null,next:null});n:{var w=n,x=c;b=t;var N=e;switch(x.tag){case 1:if(w=x.payload,typeof w=="function"){g=w.call(N,g,b);break n}g=w;break n;case 3:w.flags=w.flags&-65537|128;case 0:if(w=x.payload,b=typeof w=="function"?w.call(N,g,b):w,b==null)break n;g=F({},g,b);break n;case 2:ye=!0}}b=c.callback,b!==null&&(n.flags|=64,m&&(n.flags|=8192),m=a.callbacks,m===null?a.callbacks=[b]:m.push(b))}else m={lane:b,tag:c.tag,payload:c.payload,callback:c.callback,next:null},s===null?(f=s=m,o=g):s=s.next=m,i|=b;if(c=c.next,c===null){if(c=a.shared.pending,c===null)break;m=c,c=m.next,m.next=null,a.lastBaseUpdate=m,a.shared.pending=null}}while(!0);s===null&&(o=g),a.baseState=o,a.firstBaseUpdate=f,a.lastBaseUpdate=s,u===null&&(a.shared.lanes=0),qe|=i,n.lanes=i,n.memoizedState=g}}function T1(n,t){if(typeof n!="function")throw Error(v(191,n));n.call(t)}function O1(n,t){var e=n.callbacks;if(e!==null)for(n.callbacks=null,n=0;n<e.length;n++)T1(e[n],t)}var Ve=kt(null),Li=kt(0);function As(n,t){n=le,nn(Li,n),nn(Ve,t),le=n|t.baseLanes}function er(){nn(Li,le),nn(Ve,Ve.current)}function of(){le=Li.current,zn(Ve),zn(Li)}var En=kt(null),Un=null;function Ce(n){var t=n.alternate;nn(Nn,Nn.current&1),nn(En,n),Un===null&&(t===null||Ve.current!==null||t.memoizedState!==null)&&(Un=n)}function lr(n){nn(Nn,Nn.current),nn(En,n),Un===null&&(Un=n)}function M1(n){n.tag===22?(nn(Nn,Nn.current),nn(En,n),Un===null&&(Un=n)):He()}function He(){nn(Nn,Nn.current),nn(En,En.current)}function Pn(n){zn(En),Un===n&&(Un=null),zn(Nn)}var Nn=kt(0);function ru(n,t){nn(En,En.current),nn(Nn,t)}function rf(n){zn(Nn),zn(En),Un===n&&(Un=null)}function Qi(n){for(var t=n;t!==null;){if(t.tag===13){var e=t.memoizedState;if(e!==null&&(e=e.dehydrated,e===null||jr(e)||Yf(e)))return t}else if(t.tag===19&&t.memoizedProps.revealOrder!=="independent"){if((t.flags&128)!==0)return t}else if(t.child!==null){t.child.return=t,t=t.child;continue}if(t===n)break;for(;t.sibling===null;){if(t.return===null||t.return===n)return null;t=t.return}t.sibling.return=t.return,t=t.sibling}return null}var ne=0,H=null,K=null,fn=null,Zi=!1,Kl=!1,ol=!1,Ji=0,fu=0,Wl=null,Ap=0;function un(){throw Error(v(321))}function ff(n,t){if(t===null)return!1;for(var e=0;e<t.length&&e<n.length;e++)if(!at(n[e],t[e]))return!1;return!0}function df(n,t,e,l,a,u){return ne=u,H=t,t.memoizedState=null,t.updateQueue=null,t.lanes=0,T.H=n===null||n.memoizedState===null?ib:cb,ol=!1,u=e(l,a),ol=!1,Kl&&(u=H1(t,e,l,a)),C1(n),u}function C1(n){T.H=Ki;var t=K!==null&&K.next!==null;if(ne=0,fn=K=H=null,Zi=!1,fu=0,Wl=null,t)throw Error(v(300));n===null||sn||(n=n.dependencies,n!==null&&Gi(n)&&(sn=!0))}function H1(n,t,e,l){H=n;var a=0;do{if(Kl&&(Wl=null),fu=0,Kl=!1,25<=a)throw Error(v(301));if(a+=1,fn=K=null,n.updateQueue!=null){var u=n.updateQueue;u.lastEffect=null,u.events=null,u.stores=null,u.memoCache!=null&&(u.memoCache.index=0)}T.H=Rp,u=t(e,l)}while(Kl);return u}function Ep(){var n=T.H,t=n.useState()[0];return t=typeof t.then=="function"?Au(t):t,n=n.useState()[0],(K!==null?K.memoizedState:null)!==n&&(H.flags|=1024),t}function sf(){var n=Ji!==0;return Ji=0,n}function bf(n,t,e){t.updateQueue=n.updateQueue,t.flags&=-2053,n.lanes&=~e}function hf(n){if(Zi){for(n=n.memoizedState;n!==null;){var t=n.queue;t!==null&&(t.pending=null),n=n.next}Zi=!1}ne=0,fn=K=H=null,Kl=!1,fu=Ji=0,Wl=null}function jn(){var n={memoizedState:null,baseState:null,baseQueue:null,queue:null,next:null};return fn===null?H.memoizedState=fn=n:fn=fn.next=n,fn}function on(){if(K===null){var n=H.alternate;n=n!==null?n.memoizedState:null}else n=K.next;var t=fn===null?H.memoizedState:fn.next;if(t!==null)fn=t,K=n;else{if(n===null)throw H.alternate===null?Error(v(467)):Error(v(310));K=n,n={memoizedState:K.memoizedState,baseState:K.baseState,baseQueue:K.baseQueue,queue:K.queue,next:null},fn===null?H.memoizedState=fn=n:fn=fn.next=n}return fn}function gc(){return{lastEffect:null,events:null,stores:null,memoCache:null}}function Au(n){var t=fu;return fu+=1,Wl===null&&(Wl=[]),n=N1(Wl,n,t),t=H,(fn===null?t.memoizedState:fn.next)===null&&(t=t.alternate,T.H=t===null||t.memoizedState===null?ib:cb),n}function pc(n){if(n!==null&&typeof n=="object"){if(typeof n.then=="function")return Au(n);if(n.$$typeof===cg)return;if(n.$$typeof===Bt)return Sn(n)}throw Error(v(438,String(n)))}function mf(n){var t=null,e=H.updateQueue;if(e!==null&&(t=e.memoCache),t==null){var l=H.alternate;l!==null&&(l=l.updateQueue,l!==null&&(l=l.memoCache,l!=null&&(t={data:l.data.map(function(a){return a.slice()}),index:0})))}if(t==null&&(t={data:[],index:0}),e===null&&(e=gc(),H.updateQueue=e),e.memoCache=t,e=t.data[t.index],e===void 0)for(e=t.data[t.index]=Array(n),l=0;l<n;l++)e[l]=ig;return t.index++,e}function te(n,t){return typeof t=="function"?t(n):t}function vi(n){var t=on();return gf(t,K,n)}function gf(n,t,e){var l=n.queue;if(l===null)throw Error(v(311));l.lastRenderedReducer=e;var a=n.baseQueue,u=l.pending;if(u!==null){if(a!==null){var i=a.next;a.next=u.next,u.next=i}t.baseQueue=a=u,l.pending=null}if(u=n.baseState,a===null)n.memoizedState=u;else{t=a.next;var c=i=null,o=null,f=t,s=!1;do{var g=f.lane&-536870913;if(g!==f.lane?(Y&g)===g:(ne&g)===g){var b=f.revertLane;if(b===0)o!==null&&(o=o.next={lane:0,revertLane:0,gesture:null,action:f.action,hasEagerState:f.hasEagerState,eagerState:f.eagerState,next:null}),g===il&&(s=!0);else if((ne&b)===b){f=f.next,b===il&&(s=!0);continue}else g={lane:0,revertLane:f.revertLane,gesture:null,action:f.action,hasEagerState:f.hasEagerState,eagerState:f.eagerState,next:null},o===null?(c=o=g,i=u):o=o.next=g,H.lanes|=b,qe|=b;g=f.action,ol&&e(u,g),u=f.hasEagerState?f.eagerState:e(u,g)}else b={lane:g,revertLane:f.revertLane,gesture:f.gesture,action:f.action,hasEagerState:f.hasEagerState,eagerState:f.eagerState,next:null},o===null?(c=o=b,i=u):o=o.next=b,H.lanes|=g,qe|=g;f=f.next}while(f!==null&&f!==t);if(o===null?i=u:o.next=c,!at(u,n.memoizedState)&&(sn=!0,s&&(e=Zl,e!==null)))throw e;n.memoizedState=u,n.baseState=i,n.baseQueue=o,l.lastRenderedState=u}return a===null&&(l.lanes=0),[n.memoizedState,l.dispatch]}function go(n){var t=on(),e=t.queue;if(e===null)throw Error(v(311));e.lastRenderedReducer=n;var l=e.dispatch,a=e.pending,u=t.memoizedState;if(a!==null){e.pending=null;var i=a=a.next;do u=n(u,i.action),i=i.next;while(i!==a);at(u,t.memoizedState)||(sn=!0),t.memoizedState=u,t.baseQueue===null&&(t.baseState=u),e.lastRenderedState=u}return[u,l]}function U1(n,t,e){var l=H,a=on(),u=R;if(u){if(e===void 0)throw Error(v(407));e=e()}else e=t();var i=!at((K||a).memoizedState,e);if(i&&(a.memoizedState=e,sn=!0),a=a.queue,pf(B1.bind(null,l,a,n),[n]),n=a.getSnapshot!==t||i||fn!==null&&(fn.memoizedState.tag&1)!==0,ta(n?9:8,{destroy:void 0},D1.bind(null,l,a,e,t),null),n){if(l.flags|=2048,W===null)throw Error(v(349));u||(ne&127)!==0||R1(l,t,e)}return e}function R1(n,t,e){n.flags|=16384,n={getSnapshot:t,value:e},t=H.updateQueue,t===null?(t=gc(),H.updateQueue=t,t.stores=[n]):(e=t.stores,e===null?t.stores=[n]:e.push(n))}function D1(n,t,e,l){t.value=e,t.getSnapshot=l,Y1(t)&&j1(n)}function B1(n,t,e){return e(function(){Y1(t)&&j1(n)})}function Y1(n){var t=n.getSnapshot;n=n.value;try{var e=t();return!at(n,e)}catch{return!0}}function j1(n){var t=hl(n,2);t!==null&&Zn(t,n,2)}function ar(n){var t=jn();if(typeof n=="function"){var e=n;if(n=e(),ol){ve(!0);try{e()}finally{ve(!1)}}}return t.memoizedState=t.baseState=n,t.queue={pending:null,lanes:0,dispatch:null,lastRenderedReducer:te,lastRenderedState:n},t}function V1(n,t,e,l){return n.baseState=e,gf(n,K,typeof l=="function"?l:te)}function Tp(n,t,e,l,a){if(wc(n))throw Error(v(485));if(n=t.action,n!==null){var u={payload:a,action:n,next:null,isTransition:!0,status:"pending",value:null,reason:null,listeners:[],then:function(i){u.listeners.push(i)}};T.T!==null?e(!0):u.isTransition=!1,l(u),e=t.pending,e===null?(u.next=t.pending=u,X1(t,u)):(u.next=e.next,t.pending=e.next=u)}}function X1(n,t){var e=t.action,l=t.payload,a=n.state;if(t.isTransition){var u=T.T,i={};i.types=u!==null?u.types:null,T.T=i;try{var c=e(a,l),o=T.S;o!==null&&o(i,c),Es(n,t,c)}catch(f){ur(n,t,f)}finally{u!==null&&i.types!==null&&(u.types=i.types),T.T=u}}else try{u=e(a,l),Es(n,t,u)}catch(f){ur(n,t,f)}}function Es(n,t,e){e!==null&&typeof e=="object"&&typeof e.then=="function"?e.then(function(l){Ts(n,t,l)},function(l){return ur(n,t,l)}):Ts(n,t,e)}function Ts(n,t,e){t.status="fulfilled",t.value=e,q1(t),n.state=e,t=n.pending,t!==null&&(e=t.next,e===t?n.pending=null:(e=e.next,t.next=e,X1(n,e)))}function ur(n,t,e){var l=n.pending;if(n.pending=null,l!==null){l=l.next;do t.status="rejected",t.reason=e,q1(t),t=t.next;while(t!==l)}n.action=null}function q1(n){n=n.listeners;for(var t=0;t<n.length;t++)(0,n[t])()}function G1(n,t){return t}function Os(n,t){if(R){var e=W.formState;if(e!==null){n:{var l=H;if(R){if($){t:{for(var a=$,u=pt;a.nodeType!==8;){if(!u){a=null;break t}if(a=yt(a.nextSibling),a===null){a=null;break t}}u=a.data,a=u==="F!"||u==="F"?a:null}if(a){$=yt(a.nextSibling),l=a.data==="F!";break n}}je(l)}l=!1}l&&(t=e[0])}}return e=jn(),e.memoizedState=e.baseState=t,l={pending:null,lanes:0,dispatch:null,lastRenderedReducer:G1,lastRenderedState:t},e.queue=l,e=lb.bind(null,H,l),l.dispatch=e,l=ar(!1),u=xf.bind(null,H,!1,l.queue),l=jn(),a={state:t,dispatch:null,action:n,pending:null},l.queue=a,e=Tp.bind(null,H,a,u,e),a.dispatch=e,l.memoizedState=n,[t,e,!1]}function Ms(n){var t=on();return k1(t,K,n)}function k1(n,t,e){if(t=gf(n,t,G1)[0],n=vi(te)[0],typeof t=="object"&&t!==null&&typeof t.then=="function")try{var l=Au(t)}catch(i){throw i===ba?mc:i}else l=t;t=on();var a=t.queue,u=a.dispatch;return e!==t.memoizedState&&(H.flags|=2048,ta(9,{destroy:void 0},Op.bind(null,a,e),null)),[l,u,n]}function Op(n,t){n.action=t}function Cs(n){var t=on(),e=K;if(e!==null)return k1(t,e,n);on(),t=t.memoizedState,e=on();var l=e.queue.dispatch;return e.memoizedState=n,[t,l,!1]}function ta(n,t,e,l){return n={tag:n,create:e,deps:l,inst:t,next:null},t=H.updateQueue,t===null&&(t=gc(),H.updateQueue=t),e=t.lastEffect,e===null?t.lastEffect=n.next=n:(l=e.next,e.next=n,n.next=l,t.lastEffect=n),n}function L1(){return on().memoizedState}function xi(n,t,e,l){var a=jn();H.flags|=n,a.memoizedState=ta(1|t,{destroy:void 0},e,l===void 0?null:l)}function yc(n,t,e,l){var a=on();l=l===void 0?null:l;var u=a.memoizedState.inst;K!==null&&l!==null&&ff(l,K.memoizedState.deps)?a.memoizedState=ta(t,u,e,l):(H.flags|=n,a.memoizedState=ta(1|t,u,e,l))}function Hs(n,t){xi(8390656,8,n,t)}function pf(n,t){yc(2048,8,n,t)}function Mp(n){H.flags|=4;var t=H.updateQueue;if(t===null)t=gc(),H.updateQueue=t,t.events=[n];else{var e=t.events;e===null?t.events=[n]:e.push(n)}}function Q1(n){var t=on().memoizedState;return Mp({ref:t,nextImpl:n}),function(){if((q&2)!==0)throw Error(v(440));return t.impl.apply(void 0,arguments)}}function Z1(n,t){return yc(4,2,n,t)}function J1(n,t){return yc(4,4,n,t)}function K1(n,t){if(typeof t=="function"){n=n();var e=t(n);return function(){typeof e=="function"?e():t(null)}}if(t!=null)return n=n(),t.current=n,function(){t.current=null}}function W1(n,t,e){e=e!=null?e.concat([n]):null,yc(4,4,K1.bind(null,t,n),e)}function yf(){}function F1(n,t){var e=on();t=t===void 0?null:t;var l=e.memoizedState;return t!==null&&ff(t,l[1])?l[0]:(e.memoizedState=[n,t],n)}function I1(n,t){var e=on();t=t===void 0?null:t;var l=e.memoizedState;if(t!==null&&ff(t,l[1]))return l[0];if(l=n(),ol){ve(!0);try{n()}finally{ve(!1)}}return e.memoizedState=[l,t],l}function wf(n,t,e){return e===void 0||(ne&1073741824)!==0&&(Y&261930)===0?n.memoizedState=t:(n.memoizedState=e,n=kb(),H.lanes|=n,qe|=n,e)}function P1(n,t,e,l){return at(e,t)?e:Ve.current!==null?(n=wf(n,e,l),at(n,t)||(sn=!0),n):(ne&106)===0||(ne&1073741824)!==0&&(Y&261930)===0?(sn=!0,n.memoizedState=e):(n=kb(),H.lanes|=n,qe|=n,t)}function _1(n,t,e,l,a){var u=G.p;G.p=u!==0&&8>u?u:8;var i=T.T,c={};c.types=i!==null?i.types:null,T.T=c,xf(n,!1,t,e);try{var o=a(),f=T.S;if(f!==null&&f(c,o),o!==null&&typeof o=="object"&&typeof o.then=="function"){var s=Np(o,l);Ia(n,t,s,lt(n))}else Ia(n,t,l,lt(n))}catch(g){Ia(n,t,{then:function(){},status:"rejected",reason:g},lt())}finally{G.p=u,i!==null&&c.types!==null&&(i.types=c.types),T.T=i}}function Cp(){}function ir(n,t,e,l){if(n.tag!==5)throw Error(v(476));var a=$1(n).queue;_1(n,a,t,_e,e===null?Cp:function(){return nb(n),e(l)})}function $1(n){var t=n.memoizedState;if(t!==null)return t;t={memoizedState:_e,baseState:_e,baseQueue:null,queue:{pending:null,lanes:0,dispatch:null,lastRenderedReducer:te,lastRenderedState:_e},next:null};var e={};return t.next={memoizedState:e,baseState:e,baseQueue:null,queue:{pending:null,lanes:0,dispatch:null,lastRenderedReducer:te,lastRenderedState:e},next:null},n.memoizedState=t,n=n.alternate,n!==null&&(n.memoizedState=t),t}function nb(n){var t=$1(n);t.next===null&&(t=n.alternate.memoizedState),Ia(n,t.next.queue,{},lt())}function vf(){return Sn(oa)}function tb(){return on().memoizedState}function eb(){return on().memoizedState}function Hp(n){for(var t=n.return;t!==null;){switch(t.tag){case 24:case 3:var e=lt();n=Oe(e);var l=Me(t,n,e);l!==null&&(Zn(l,t,e),Ka(l,t,e)),t={cache:lf()},n.payload=t;return}t=t.return}}function Up(n,t,e){var l=lt();e={lane:l,revertLane:0,gesture:null,action:e,hasEagerState:!1,eagerState:null,next:null},wc(n)?ab(t,e):(e=nf(n,t,e,l),e!==null&&(Zn(e,n,l),ub(e,t,l)))}function lb(n,t,e){var l=lt();Ia(n,t,e,l)}function Ia(n,t,e,l){var a={lane:l,revertLane:0,gesture:null,action:e,hasEagerState:!1,eagerState:null,next:null};if(wc(n))ab(t,a);else{var u=n.alternate;if(n.lanes===0&&(u===null||u.lanes===0)&&(u=t.lastRenderedReducer,u!==null))try{var i=t.lastRenderedState,c=u(i,e);if(a.hasEagerState=!0,a.eagerState=c,at(c,i))return bc(n,t,a,0),W===null&&sc(),!1}catch{}if(e=nf(n,t,a,l),e!==null)return Zn(e,n,l),ub(e,t,l),!0}return!1}function xf(n,t,e,l){if(l={lane:2,revertLane:Uf(),gesture:null,action:l,hasEagerState:!1,eagerState:null,next:null},wc(n)){if(t)throw Error(v(479))}else t=nf(n,e,l,2),t!==null&&Zn(t,n,2)}function wc(n){var t=n.alternate;return n===H||t!==null&&t===H}function ab(n,t){Kl=Zi=!0;var e=n.pending;e===null?t.next=t:(t.next=e.next,e.next=t),n.pending=t}function ub(n,t,e){if((e&4194048)!==0){var l=t.lanes;l&=n.pendingLanes,e|=l,t.lanes=e,L0(n,e)}}var Ki={readContext:Sn,use:pc,useCallback:un,useContext:un,useEffect:un,useImperativeHandle:un,useLayoutEffect:un,useInsertionEffect:un,useMemo:un,useReducer:un,useRef:un,useState:un,useDebugValue:un,useDeferredValue:un,useTransition:un,useSyncExternalStore:un,useId:un,useHostTransitionStatus:un,useFormState:un,useActionState:un,useOptimistic:un,useMemoCache:un,useCacheRefresh:un,useEffectEvent:un},ib={readContext:Sn,use:pc,useCallback:function(n,t){return jn().memoizedState=[n,t===void 0?null:t],n},useContext:Sn,useEffect:Hs,useImperativeHandle:function(n,t,e){e=e!=null?e.concat([n]):null,xi(4194308,4,K1.bind(null,t,n),e)},useLayoutEffect:function(n,t){return xi(4194308,4,n,t)},useInsertionEffect:function(n,t){xi(4,2,n,t)},useMemo:function(n,t){var e=jn();t=t===void 0?null:t;var l=n();if(ol){ve(!0);try{n()}finally{ve(!1)}}return e.memoizedState=[l,t],l},useReducer:function(n,t,e){var l=jn();if(e!==void 0){var a=e(t);if(ol){ve(!0);try{e(t)}finally{ve(!1)}}}else a=t;return l.memoizedState=l.baseState=a,n={pending:null,lanes:0,dispatch:null,lastRenderedReducer:n,lastRenderedState:a},l.queue=n,n=n.dispatch=Up.bind(null,H,n),[l.memoizedState,n]},useRef:function(n){var t=jn();return n={current:n},t.memoizedState=n},useState:function(n){n=ar(n);var t=n.queue,e=lb.bind(null,H,t);return t.dispatch=e,[n.memoizedState,e]},useDebugValue:yf,useDeferredValue:function(n,t){var e=jn();return wf(e,n,t)},useTransition:function(){var n=ar(!1);return n=_1.bind(null,H,n.queue,!0,!1),jn().memoizedState=n,[!1,n]},useSyncExternalStore:function(n,t,e){var l=H,a=jn();if(R){if(e===void 0)throw Error(v(407));e=e()}else{if(e=t(),W===null)throw Error(v(349));(Y&127)!==0||R1(l,t,e)}a.memoizedState=e;var u={value:e,getSnapshot:t};return a.queue=u,Hs(B1.bind(null,l,u,n),[n]),l.flags|=2048,ta(9,{destroy:void 0},D1.bind(null,l,u,e,t),null),e},useId:function(){var n=jn(),t=W.identifierPrefix;if(R){var e=Vt,l=jt;e=(l&~(1<<32-et(l)-1)).toString(32)+e,t="_"+t+"R_"+e,e=Ji++,0<e&&(t+="H"+e.toString(32)),t+="_"}else e=Ap++,t="_"+t+"r_"+e.toString(32)+"_";return n.memoizedState=t},useHostTransitionStatus:vf,useFormState:Os,useActionState:Os,useOptimistic:function(n){var t=jn();t.memoizedState=t.baseState=n;var e={pending:null,lanes:0,dispatch:null,lastRenderedReducer:null,lastRenderedState:null};return t.queue=e,t=xf.bind(null,H,!0,e),e.dispatch=t,[n,t]},useMemoCache:mf,useCacheRefresh:function(){return jn().memoizedState=Hp.bind(null,H)},useEffectEvent:function(n){var t=jn(),e={impl:n};return t.memoizedState=e,function(){if((q&2)!==0)throw Error(v(440));return e.impl.apply(void 0,arguments)}}},cb={readContext:Sn,use:pc,useCallback:F1,useContext:Sn,useEffect:pf,useImperativeHandle:W1,useInsertionEffect:Z1,useLayoutEffect:J1,useMemo:I1,useReducer:vi,useRef:L1,useState:function(){return vi(te)},useDebugValue:yf,useDeferredValue:function(n,t){var e=on();return P1(e,K.memoizedState,n,t)},useTransition:function(){var n=vi(te)[0],t=on().memoizedState;return[typeof n=="boolean"?n:Au(n),t]},useSyncExternalStore:U1,useId:tb,useHostTransitionStatus:vf,useFormState:Ms,useActionState:Ms,useOptimistic:function(n,t){var e=on();return V1(e,K,n,t)},useMemoCache:mf,useCacheRefresh:eb,useEffectEvent:Q1},Rp={readContext:Sn,use:pc,useCallback:F1,useContext:Sn,useEffect:pf,useImperativeHandle:W1,useInsertionEffect:Z1,useLayoutEffect:J1,useMemo:I1,useReducer:go,useRef:L1,useState:function(){return go(te)},useDebugValue:yf,useDeferredValue:function(n,t){var e=on();return K===null?wf(e,n,t):P1(e,K.memoizedState,n,t)},useTransition:function(){var n=go(te)[0],t=on().memoizedState;return[typeof n=="boolean"?n:Au(n),t]},useSyncExternalStore:U1,useId:tb,useHostTransitionStatus:vf,useFormState:Cs,useActionState:Cs,useOptimistic:function(n,t){var e=on();return K!==null?V1(e,K,n,t):(e.baseState=n,[n,e.queue.dispatch])},useMemoCache:mf,useCacheRefresh:eb,useEffectEvent:Q1};function po(n,t,e,l){t=n.memoizedState,e=e(l,t),e=e==null?t:F({},t,e),n.memoizedState=e,n.lanes===0&&(n.updateQueue.baseState=e)}var cr={enqueueSetState:function(n,t,e){n=n._reactInternals;var l=lt(),a=Oe(l);a.payload=t,e!=null&&(a.callback=e),t=Me(n,a,l),t!==null&&(Zn(t,n,l),Ka(t,n,l))},enqueueReplaceState:function(n,t,e){n=n._reactInternals;var l=lt(),a=Oe(l);a.tag=1,a.payload=t,e!=null&&(a.callback=e),t=Me(n,a,l),t!==null&&(Zn(t,n,l),Ka(t,n,l))},enqueueForceUpdate:function(n,t){n=n._reactInternals;var e=lt(),l=Oe(e);l.tag=2,t!=null&&(l.callback=t),t=Me(n,l,e),t!==null&&(Zn(t,n,e),Ka(t,n,e))}};function Us(n,t,e,l,a,u,i){return n=n.stateNode,typeof n.shouldComponentUpdate=="function"?n.shouldComponentUpdate(l,u,i):t.prototype&&t.prototype.isPureReactComponent?!uu(e,l)||!uu(a,u):!0}function Rs(n,t,e,l){n=t.state,typeof t.componentWillReceiveProps=="function"&&t.componentWillReceiveProps(e,l),typeof t.UNSAFE_componentWillReceiveProps=="function"&&t.UNSAFE_componentWillReceiveProps(e,l),t.state!==n&&cr.enqueueReplaceState(t,t.state,null)}function rl(n,t){var e=t;if("ref"in t){e={};for(var l in t)l!=="ref"&&(e[l]=t[l])}if(n=n.defaultProps){e===t&&(e=F({},e));for(var a in n)e[a]===void 0&&(e[a]=n[a])}return e}function ob(n){ji(n)}function rb(n){console.error(n)}function fb(n){ji(n)}function Wi(n,t){try{var e=n.onUncaughtError;e(t.value,{componentStack:t.stack})}catch(l){setTimeout(function(){throw l})}}function Ds(n,t,e){try{var l=n.onCaughtError;l(e.value,{componentStack:e.stack,errorBoundary:t.tag===1?t.stateNode:null})}catch(a){setTimeout(function(){throw a})}}function or(n,t,e){return e=Oe(e),e.tag=3,e.payload={element:null},e.callback=function(){Wi(n,t)},e}function db(n){return n=Oe(n),n.tag=3,n}function sb(n,t,e,l){var a=e.type.getDerivedStateFromError;if(typeof a=="function"){var u=l.value;n.payload=function(){return a(u)},n.callback=function(){Ds(t,e,l)}}var i=e.stateNode;i!==null&&typeof i.componentDidCatch=="function"&&(n.callback=function(){Ds(t,e,l),typeof a!="function"&&(Ue===null?Ue=new Set([this]):Ue.add(this));var c=l.stack;this.componentDidCatch(l.value,{componentStack:c!==null?c:""})})}function Dp(n,t,e,l,a){if(e.flags|=32768,l!==null&&typeof l=="object"&&typeof l.then=="function"){if(t=e.alternate,t!==null&&al(t,e,a,!0),e=En.current,e!==null){switch(e.tag){case 31:case 13:case 19:return Un===null?ec():e.alternate===null&&cn===0&&(cn=3),e.flags&=-257,e.flags|=65536,e.lanes=a,l===ki?e.flags|=16384:(t=e.updateQueue,t===null?e.updateQueue=new Set([l]):t.add(l),No(n,l,a)),!1;case 22:return e.flags|=65536,l===ki?e.flags|=16384:(t=e.updateQueue,t===null?(t={transitions:null,markerInstances:null,retryQueue:new Set([l])},e.updateQueue=t):(e=t.retryQueue,e===null?t.retryQueue=new Set([l]):e.add(l)),No(n,l,a)),!1}throw Error(v(435,e.tag))}return No(n,l,a),ec(),!1}if(R)return t=En.current,t!==null?((t.flags&65536)===0&&(t.flags|=256),t.flags|=65536,t.lanes=a,l!==Io&&(n=Error(v(422),{cause:l}),cu(gt(n,e)))):(l!==Io&&(t=Error(v(423),{cause:l}),cu(gt(t,e))),n=n.current.alternate,n.flags|=65536,a&=-a,n.lanes|=a,l=gt(l,e),a=or(n.stateNode,l,a),mo(n,a),cn!==4&&(cn=2)),!1;var u=Error(v(520),{cause:l});if(u=gt(u,e),nu===null?nu=[u]:nu.push(u),cn!==4&&(cn=2),t===null)return!0;l=gt(l,e),e=t;do{switch(e.tag){case 3:return e.flags|=65536,n=a&-a,e.lanes|=n,n=or(e.stateNode,l,n),mo(e,n),!1;case 1:if(t=e.type,u=e.stateNode,(e.flags&128)===0&&(typeof t.getDerivedStateFromError=="function"||u!==null&&typeof u.componentDidCatch=="function"&&(Ue===null||!Ue.has(u))))return e.flags|=65536,a&=-a,e.lanes|=a,a=db(a),sb(a,n,e,l),mo(e,a),!1;break;case 22:if(e.memoizedState!==null)return e.flags|=65536,!1}e=e.return}while(e!==null);return!1}var Sf=Error(v(461)),sn=!1;function bn(n,t,e,l){t.child=n===null?E1(t,null,e,l):cl(t,n.child,e,l)}function Bs(n,t,e,l,a){e=e.render;var u=t.ref;if("ref"in l){var i={};for(var c in l)c!=="ref"&&(i[c]=l[c])}else i=l;return ul(t),l=df(n,t,e,i,u,a),c=sf(),n!==null&&!sn?(bf(n,t,a),ee(n,t,a)):(R&&c&&hc(t),t.flags|=1,bn(n,t,l,a),t.child)}function Ys(n,t,e,l,a){if(n===null){var u=e.type;return typeof u=="function"&&!tf(u)&&u.defaultProps===void 0&&e.compare===null?(t.tag=15,t.type=u,bb(n,t,u,l,a)):(n=pi(e.type,null,l,t,t.mode,a),n.ref=t.ref,n.return=t,t.child=n)}if(u=n.child,!Nf(n,a)){var i=u.memoizedProps;if(e=e.compare,e=e!==null?e:uu,e(i,l)&&n.ref===t.ref)return ee(n,t,a)}return t.flags|=1,n=It(u,l),n.ref=t.ref,n.return=t,t.child=n}function bb(n,t,e,l,a){if(n!==null){var u=n.memoizedProps;if(uu(u,l)&&n.ref===t.ref)if(sn=!1,t.pendingProps=l=u,Nf(n,a))(n.flags&131072)!==0&&(sn=!0);else return t.lanes=n.lanes,ee(n,t,a)}return rr(n,t,e,l,a)}function hb(n,t,e,l){var a=l.children,u=n!==null?n.memoizedState:null;if(n===null&&t.stateNode===null&&(t.stateNode={_visibility:1,_pendingMarkers:null,_retryCache:null,_transitions:null}),l.mode==="hidden"){if((t.flags&128)!==0){if(u=u!==null?u.baseLanes|e:e,n!==null){for(l=t.child=n.child,a=0;l!==null;)a=a|l.lanes|l.childLanes,l=l.sibling;l=a&~u}else l=0,t.child=null;return js(n,t,u,e,l)}if((e&536870912)!==0)t.memoizedState={baseLanes:0,cachePool:null},n!==null&&wi(t,u!==null?u.cachePool:null),u!==null?As(t,u):er(),M1(t);else return l=t.lanes=536870912,js(n,t,u!==null?u.baseLanes|e:e,e,l)}else u!==null?(wi(t,u.cachePool),As(t,u),He(),t.memoizedState=null):(n!==null&&wi(t,null),er(),He());return bn(n,t,a,e),t.child}function Pa(n,t){return n!==null&&n.tag===22||t.stateNode!==null||(t.stateNode={_visibility:1,_pendingMarkers:null,_retryCache:null,_transitions:null}),t.sibling}function js(n,t,e,l,a){var u=af();return u=u===null?null:{parent:dn._currentValue,pool:u},t.memoizedState={baseLanes:e,cachePool:u},n!==null&&wi(t,null),er(),M1(t),n!==null&&al(n,t,l,!0),t.childLanes=a,null}function Si(n,t){return t=vc({mode:t.mode,children:t.children},n.mode),t.ref=n.ref,n.child=t,t.return=n,t}function Vs(n,t,e){return cl(t,n.child,null,e),n=Si(t,t.pendingProps),n.flags|=2,Pn(t),t.memoizedState=null,n}function Bp(n,t,e){var l=t.pendingProps,a=(t.flags&128)!==0;if(t.flags&=-129,n===null){if(R){if(l.mode==="hidden")return n=Si(t,l),t.lanes=536870912,n.memoizedState={baseLanes:0,cachePool:null},Pa(null,n);if(lr(t),(n=$)?(n=hh(n,pt),n=n!==null&&n.data==="&"?n:null,n!==null&&(t.memoizedState={dehydrated:n,treeContext:Ye!==null?{id:jt,overflow:Vt}:null,retryLane:536870912,hydrationErrors:null},e=w1(n),e.return=t,t.child=e,wn=t,$=null)):n=null,n===null)throw je(t);return t.lanes=536870912,null}return Si(t,l)}var u=n.memoizedState;if(u!==null){var i=u.dehydrated;if(lr(t),a)if(t.flags&256)t.flags&=-257,t=Vs(n,t,e);else if(t.memoizedState!==null)t.child=n.child,t.flags|=128,t=null;else throw Error(v(558));else if(sn||al(n,t,e,!1),a=(e&n.childLanes)!==0,sn||a){if(Ve.current===null){if(l=W,l!==null&&(i=Q0(l,e),i!==0&&i!==u.retryLane))throw u.retryLane=i,hl(n,i),Zn(l,n,i),Sf;ec()}t=Vs(n,t,e)}else n=u.treeContext,$=yt(i.nextSibling),wn=t,R=!0,Te=null,pt=!1,n!==null&&x1(t,n),t=Si(t,l),t.flags|=134221824;return t}return n=It(n.child,{mode:l.mode,children:l.children}),n.ref=t.ref,t.child=n,n.return=t,n}function Tl(n,t){var e=t.ref;if(e===null)n!==null&&n.ref!==null&&(t.flags|=4194816);else{if(typeof e!="function"&&typeof e!="object")throw Error(v(284));(n===null||n.ref!==e)&&(t.flags|=4194816)}}function rr(n,t,e,l,a){return ul(t),e=df(n,t,e,l,void 0,a),l=sf(),n!==null&&!sn?(bf(n,t,a),ee(n,t,a)):(R&&l&&hc(t),t.flags|=1,bn(n,t,e,a),t.child)}function Xs(n,t,e,l,a,u){return ul(t),t.updateQueue=null,e=H1(t,l,e,a),C1(n),l=sf(),n!==null&&!sn?(bf(n,t,u),ee(n,t,u)):(R&&l&&hc(t),t.flags|=1,bn(n,t,e,u),t.child)}function qs(n,t,e,l,a){if(ul(t),t.stateNode===null){var u=Vl,i=e.contextType;typeof i=="object"&&i!==null&&(u=Sn(i)),u=new e(l,u),t.memoizedState=u.state!==null&&u.state!==void 0?u.state:null,u.updater=cr,t.stateNode=u,u._reactInternals=t,u=t.stateNode,u.props=l,u.state=t.memoizedState,u.refs={},cf(t),i=e.contextType,u.context=typeof i=="object"&&i!==null?Sn(i):Vl,u.state=t.memoizedState,i=e.getDerivedStateFromProps,typeof i=="function"&&(po(t,e,i,l),u.state=t.memoizedState),typeof e.getDerivedStateFromProps=="function"||typeof u.getSnapshotBeforeUpdate=="function"||typeof u.UNSAFE_componentWillMount!="function"&&typeof u.componentWillMount!="function"||(i=u.state,typeof u.componentWillMount=="function"&&u.componentWillMount(),typeof u.UNSAFE_componentWillMount=="function"&&u.UNSAFE_componentWillMount(),i!==u.state&&cr.enqueueReplaceState(u,u.state,null),Fa(t,l,u,a),Wa(),u.state=t.memoizedState),typeof u.componentDidMount=="function"&&(t.flags|=4194308),l=!0}else if(n===null){u=t.stateNode;var c=t.memoizedProps,o=rl(e,c);u.props=o;var f=u.context,s=e.contextType;i=Vl,typeof s=="object"&&s!==null&&(i=Sn(s));var g=e.getDerivedStateFromProps;s=typeof g=="function"||typeof u.getSnapshotBeforeUpdate=="function",c=t.pendingProps!==c,s||typeof u.UNSAFE_componentWillReceiveProps!="function"&&typeof u.componentWillReceiveProps!="function"||(c||f!==i)&&Rs(t,u,l,i),ye=!1;var b=t.memoizedState;u.state=b,Fa(t,l,u,a),Wa(),f=t.memoizedState,c||b!==f||ye?(typeof g=="function"&&(po(t,e,g,l),f=t.memoizedState),(o=ye||Us(t,e,o,l,b,f,i))?(s||typeof u.UNSAFE_componentWillMount!="function"&&typeof u.componentWillMount!="function"||(typeof u.componentWillMount=="function"&&u.componentWillMount(),typeof u.UNSAFE_componentWillMount=="function"&&u.UNSAFE_componentWillMount()),typeof u.componentDidMount=="function"&&(t.flags|=4194308)):(typeof u.componentDidMount=="function"&&(t.flags|=4194308),t.memoizedProps=l,t.memoizedState=f),u.props=l,u.state=f,u.context=i,l=o):(typeof u.componentDidMount=="function"&&(t.flags|=4194308),l=!1)}else{u=t.stateNode,nr(n,t),i=t.memoizedProps,s=rl(e,i),u.props=s,g=t.pendingProps,b=u.context,f=e.contextType,o=Vl,typeof f=="object"&&f!==null&&(o=Sn(f)),c=e.getDerivedStateFromProps,(f=typeof c=="function"||typeof u.getSnapshotBeforeUpdate=="function")||typeof u.UNSAFE_componentWillReceiveProps!="function"&&typeof u.componentWillReceiveProps!="function"||(i!==g||b!==o)&&Rs(t,u,l,o),ye=!1,b=t.memoizedState,u.state=b,Fa(t,l,u,a),Wa();var m=t.memoizedState;i!==g||b!==m||ye||n!==null&&n.dependencies!==null&&Gi(n.dependencies)?(typeof c=="function"&&(po(t,e,c,l),m=t.memoizedState),(s=ye||Us(t,e,s,l,b,m,o)||n!==null&&n.dependencies!==null&&Gi(n.dependencies))?(f||typeof u.UNSAFE_componentWillUpdate!="function"&&typeof u.componentWillUpdate!="function"||(typeof u.componentWillUpdate=="function"&&u.componentWillUpdate(l,m,o),typeof u.UNSAFE_componentWillUpdate=="function"&&u.UNSAFE_componentWillUpdate(l,m,o)),typeof u.componentDidUpdate=="function"&&(t.flags|=4),typeof u.getSnapshotBeforeUpdate=="function"&&(t.flags|=1024)):(typeof u.componentDidUpdate!="function"||i===n.memoizedProps&&b===n.memoizedState||(t.flags|=4),typeof u.getSnapshotBeforeUpdate!="function"||i===n.memoizedProps&&b===n.memoizedState||(t.flags|=1024),t.memoizedProps=l,t.memoizedState=m),u.props=l,u.state=m,u.context=o,l=s):(typeof u.componentDidUpdate!="function"||i===n.memoizedProps&&b===n.memoizedState||(t.flags|=4),typeof u.getSnapshotBeforeUpdate!="function"||i===n.memoizedProps&&b===n.memoizedState||(t.flags|=1024),l=!1)}return u=l,Tl(n,t),l=(t.flags&128)!==0,u||l?(u=t.stateNode,e=l&&typeof e.getDerivedStateFromError!="function"?null:u.render(),t.flags|=1,n!==null&&l?(t.child=cl(t,n.child,null,a),t.child=cl(t,null,e,a)):bn(n,t,e,a),t.memoizedState=u.state,n=t.child):n=ee(n,t,a),n}function Gs(n,t,e,l){return ll(),t.flags|=256,bn(n,t,e,l),t.child}var fr={dehydrated:null,treeContext:null,retryLane:0,hydrationErrors:null};function dr(n){return{baseLanes:n,cachePool:z1()}}function sr(n,t,e){return n=n!==null?n.childLanes&~e:0,t&&(n|=$n),n}function mb(n,t,e){var l=t.pendingProps,a=!1,u=(t.flags&128)!==0,i;if((i=u)||(i=n!==null&&n.memoizedState===null?!1:(Nn.current&2)!==0),i&&(a=!0,t.flags&=-129),i=(t.flags&32)!==0,t.flags&=-33,n===null){if(R){if(a?Ce(t):He(),(n=$)?(n=hh(n,pt),n=n!==null&&n.data!=="&"?n:null,n!==null&&(t.memoizedState={dehydrated:n,treeContext:Ye!==null?{id:jt,overflow:Vt}:null,retryLane:536870912,hydrationErrors:null},e=w1(n),e.return=t,t.child=e,wn=t,$=null)):n=null,n===null)throw je(t);return Yf(n)?t.lanes=32:t.lanes=536870912,null}return u=l.children,l=l.fallback,a?(He(),a=t.mode,u=vc({mode:"hidden",children:u},a),l=$e(l,a,e,null),u.return=t,l.return=t,u.sibling=l,t.child=u,l=t.child,l.memoizedState=dr(e),l.childLanes=sr(n,i,e),t.memoizedState=fr,Pa(null,l)):(Ce(t),zf(t,u))}var c=n.memoizedState;if(c!==null){var o=c.dehydrated;if(o!==null)return Yp(n,t,u,i,l,o,c,e)}return a?(He(),a=l.fallback,u=t.mode,c=n.child,o=c.sibling,l=It(c,{mode:"hidden",children:l.children}),l.subtreeFlags=c.subtreeFlags&1206910976,o!==null?a=It(o,a):(a=$e(a,u,e,null),a.flags|=2),a.return=t,l.return=t,l.sibling=a,t.child=l,Pa(null,l),l=t.child,a=n.child.memoizedState,a===null?a=dr(e):(u=a.cachePool,u!==null?(c=dn._currentValue,u=u.parent!==c?{parent:c,pool:c}:u):u=z1(),a={baseLanes:a.baseLanes|e,cachePool:u}),l.memoizedState=a,l.childLanes=sr(n,i,e),t.memoizedState=fr,Pa(n.child,l)):(Ce(t),e=n.child,n=e.sibling,e=It(e,{mode:"visible",children:l.children}),e.return=t,e.sibling=null,n!==null&&(i=t.deletions,i===null?(t.deletions=[n],t.flags|=16):i.push(n)),t.child=e,t.memoizedState=null,e)}function zf(n,t){return t=vc({mode:"visible",children:t},n.mode),t.return=n,n.child=t}function vc(n,t){return n=Qn(22,n,null,t),n.lanes=0,n}function li(n,t,e){return cl(t,n.child,null,e),n=zf(t,t.pendingProps.children),n.flags|=2,t.memoizedState=null,n}function Yp(n,t,e,l,a,u,i,c){if(e)return t.flags&256?(Ce(t),t.flags&=-257,li(n,t,c)):t.memoizedState!==null?(He(),t.child=n.child,t.flags|=128,null):(He(),u=a.fallback,i=t.mode,a=vc({mode:"visible",children:a.children},i),u=$e(u,i,c,null),u.flags|=2,a.return=t,u.return=t,a.sibling=u,t.child=a,cl(t,n.child,null,c),a=t.child,a.memoizedState=dr(c),a.childLanes=sr(n,l,c),t.memoizedState=fr,Pa(null,a));if(Ce(t),Yf(u)){if(l=u.nextSibling&&u.nextSibling.dataset,l)var o=l.dgst;return l=o,l!==""&&(a=Error(v(419)),a.stack="",a.digest=l,cu({value:a,source:null,stack:null})),li(n,t,c)}if(sn||al(n,t,c,!1),l=(c&n.childLanes)!==0,sn||l){if(Ve.current!==null)return li(n,t,c);if(l=W,l!==null&&(a=Q0(l,c),a!==0&&a!==i.retryLane))throw i.retryLane=a,hl(n,a),Zn(l,n,a),Sf;return jr(u)||ec(),li(n,t,c)}return jr(u)?(t.flags|=192,t.child=n.child,null):(n=i.treeContext,$=yt(u.nextSibling),wn=t,R=!0,Te=null,pt=!1,n!==null&&x1(t,n),t=zf(t,a.children),t.flags|=134221824,t)}function ks(n,t,e){n.lanes|=t;var l=n.alternate;l!==null&&(l.lanes|=t),yi(n.return,t,e)}function Ls(n){for(var t=null;n!==null;){var e=n.alternate;e!==null&&Qi(e)===null&&(t=n),n=n.sibling}return t}function ai(n,t,e,l,a,u){var i=n.memoizedState;i===null?n.memoizedState={isBackwards:t,rendering:null,renderingStartTime:0,last:l,tail:e,tailMode:a,treeForkCount:u}:(i.isBackwards=t,i.rendering=null,i.renderingStartTime=0,i.last=l,i.tail=e,i.tailMode=a,i.treeForkCount=u)}function yo(n){var t=n.child;for(n.child=null;t!==null;){var e=t.sibling;t.sibling=n.child,n.child=t,t=e}}function br(n,t,e){var l=t.pendingProps,a=l.revealOrder,u=l.tail;l=l.children;var i=Nn.current;if(t.flags&128)return ru(t,i),null;var c=(i&2)!==0;if(c?(i=i&1|2,t.flags|=128):i&=1,ru(t,i),a==="backwards"&&n!==null?(yo(n),bn(n,t,l,e),yo(n)):bn(n,t,l,e),l=R?iu:0,!c&&n!==null&&(n.flags&128)!==0)n:for(n=t.child;n!==null;){if(n.tag===13)n.memoizedState!==null&&ks(n,e,t);else if(n.tag===19)ks(n,e,t);else if(n.child!==null){n.child.return=n,n=n.child;continue}if(n===t)break n;for(;n.sibling===null;){if(n.return===null||n.return===t)break n;n=n.return}n.sibling.return=n.return,n=n.sibling}switch(a){case"backwards":e=Ls(t.child),e===null?(a=t.child,t.child=null):(a=e.sibling,e.sibling=null,yo(t)),ai(t,!0,a,null,u,l);break;case"unstable_legacy-backwards":for(e=null,a=t.child,t.child=null;a!==null;){if(n=a.alternate,n!==null&&Qi(n)===null){t.child=a;break}n=a.sibling,a.sibling=e,e=a,a=n}ai(t,!0,e,null,u,l);break;case"together":ai(t,!1,null,null,void 0,l);break;case"independent":t.memoizedState=null;break;default:e=Ls(t.child),e===null?(a=t.child,t.child=null):(a=e.sibling,e.sibling=null),ai(t,!1,a,e,u,l)}return t.child}function Qs(n,t,e){var l=t.pendingProps;return Se(t,t.type,l.value),bn(n,t,l.children,e),t.child}function ee(n,t,e){if(n!==null&&(t.dependencies=n.dependencies),qe|=t.lanes,(e&t.childLanes)===0)if(n!==null){if(al(n,t,e,!1),(e&t.childLanes)===0)return null}else return null;if(n!==null&&t.child!==n.child)throw Error(v(153));if(t.child!==null){for(n=t.child,e=It(n,n.pendingProps),t.child=e,e.return=t;n.sibling!==null;)n=n.sibling,e=e.sibling=It(n,n.pendingProps),e.return=t;e.sibling=null}return t.child}function Nf(n,t){return(n.lanes&t)!==0?!0:(n=n.dependencies,!!(n!==null&&Gi(n)))}function jp(n,t,e){switch(t.tag){case 3:Ri(t,t.stateNode.containerInfo),Se(t,dn,n.memoizedState.cache),ll();break;case 27:case 5:qo(t);break;case 4:Ri(t,t.stateNode.containerInfo);break;case 10:Se(t,t.type,t.memoizedProps.value);break;case 31:if(t.memoizedState!==null)return t.flags|=128,lr(t),null;break;case 13:var l=t.memoizedState;if(l!==null){if(l.dehydrated!==null)return Ce(t),t.flags|=128,null;l=al(n,t,e,!1);var a=t.child.childLanes;return l||(e&a)!==0?mb(n,t,e):(Ce(t),n=ee(n,t,e),n!==null?n.sibling:null)}Ce(t);break;case 19:if(t.flags&128)return br(n,t,e);if(a=(n.flags&128)!==0,l=(e&t.childLanes)!==0,l||(al(n,t,e,!1),l=(e&t.childLanes)!==0),a){if(l)return br(n,t,e);t.flags|=128}if(a=t.memoizedState,a!==null&&(a.rendering=null,a.tail=null,a.lastEffect=null),ru(t,Nn.current),l)break;return null;case 22:return t.lanes=0,hb(n,t,e,t.pendingProps);case 24:Se(t,dn,n.memoizedState.cache)}return ee(n,t,e)}function gb(n,t,e){if(n!==null)if(n.memoizedProps!==t.pendingProps)sn=!0;else{if(!Nf(n,e)&&(t.flags&128)===0)return sn=!1,jp(n,t,e);sn=(n.flags&131072)!==0}else sn=!1,R&&(t.flags&1048576)!==0&&v1(t,iu,t.index);switch(t.lanes=0,t.tag){case 16:n:{var l=t.pendingProps;if(n=We(t.elementType),t.type=n,typeof n=="function")tf(n)?(l=rl(n,l),t.tag=1,t=qs(null,t,n,l,e)):(t.tag=0,t=rr(null,t,n,l,e));else{if(n!=null){var a=n.$$typeof;if(a===kr){t.tag=11,t=Bs(null,t,n,l,e);break n}else if(a===Lr){t.tag=14,t=Ys(null,t,n,l,e);break n}else if(a===Bt){t.tag=10,t.type=n,t=Qs(null,t,e);break n}}throw t=Vo(n)||n,Error(v(306,t,""))}}return t;case 0:return rr(n,t,t.type,t.pendingProps,e);case 1:return l=t.type,a=rl(l,t.pendingProps),qs(n,t,l,a,e);case 3:n:{if(Ri(t,t.stateNode.containerInfo),n===null)throw Error(v(387));l=t.pendingProps;var u=t.memoizedState;a=u.element,nr(n,t),Fa(t,l,null,e);var i=t.memoizedState;if(l=i.cache,Se(t,dn,l),l!==u.cache&&_o(t,[dn],e,!0),Wa(),l=i.element,u.isDehydrated)if(u={element:l,isDehydrated:!1,cache:i.cache},t.updateQueue.baseState=u,t.memoizedState=u,t.flags&256){t=Gs(n,t,l,e);break n}else if(l!==a){a=gt(Error(v(424)),t),cu(a),t=Gs(n,t,l,e);break n}else for(n=t.stateNode.containerInfo,n.nodeType===9?n=n.body:n=n.nodeName==="HTML"?n.ownerDocument.body:n,$=yt(n.firstChild),wn=t,R=!0,Te=null,pt=!0,e=E1(t,null,l,e),t.child=e;e;)e.flags=e.flags&-3|134221824,e=e.sibling;else{if(ll(),l===a){t=ee(n,t,e);break n}bn(n,t,l,e)}t=t.child}return t;case 26:return Tl(n,t),n===null?(e=p0(t.type,null,t.pendingProps,null))?t.memoizedState=e:R||(t.stateNode=uh(t.type,t.pendingProps,Ee.current,t)):t.memoizedState=p0(t.type,n.memoizedProps,t.pendingProps,n.memoizedState),null;case 27:return qo(t),n===null&&R&&(l=t.stateNode=mh(t.type,t.pendingProps,Ee.current),wn=t,pt=!0,a=$,ke(t.type)?(Vr=a,$=yt(l.firstChild)):$=a),bn(n,t,t.pendingProps.children,e),Tl(n,t),n===null&&(t.flags|=4194304),t.child;case 5:return n===null&&R&&((a=l=$)&&(l=My(l,t.type,t.pendingProps,pt),l!==null?(t.stateNode=l,wn=t,$=yt(l.firstChild),pt=!1,a=!0):a=!1),a||je(t)),qo(t),a=t.type,u=t.pendingProps,i=n!==null?n.memoizedProps:null,l=u.children,Dr(a,u)?l=null:i!==null&&Dr(a,i)&&(t.flags|=32),t.memoizedState!==null&&(a=df(n,t,Ep,null,null,e),oa._currentValue=a),Tl(n,t),bn(n,t,l,e),t.child;case 6:return n===null&&R&&((n=e=$)&&(e=Cy(e,t.pendingProps,pt),e!==null?(t.stateNode=e,wn=t,$=null,n=!0):n=!1),n||je(t)),null;case 13:return mb(n,t,e);case 4:return Ri(t,t.stateNode.containerInfo),l=t.pendingProps,n===null?t.child=cl(t,null,l,e):bn(n,t,l,e),t.child;case 11:return Bs(n,t,t.type,t.pendingProps,e);case 7:return l=t.pendingProps,Tl(n,t),bn(n,t,l,e),t.child;case 8:return bn(n,t,t.pendingProps.children,e),t.child;case 12:return bn(n,t,t.pendingProps.children,e),t.child;case 10:return Qs(n,t,e);case 9:return a=t.type._context,l=t.pendingProps.children,ul(t),a=Sn(a),l=l(a),t.flags|=1,bn(n,t,l,e),t.child;case 14:return Ys(n,t,t.type,t.pendingProps,e);case 15:return bb(n,t,t.type,t.pendingProps,e);case 19:return br(n,t,e);case 31:return Bp(n,t,e);case 22:return hb(n,t,e,t.pendingProps);case 24:return ul(t),l=Sn(dn),n===null?(a=af(),a===null&&(a=W,u=lf(),a.pooledCache=u,u.refCount++,u!==null&&(a.pooledCacheLanes|=e),a=u),t.memoizedState={parent:l,cache:a},cf(t),Se(t,dn,a)):((n.lanes&e)!==0&&(nr(n,t),Fa(t,null,null,e),Wa()),a=n.memoizedState,u=t.memoizedState,a.parent!==l?(a={parent:l,cache:l},t.memoizedState=a,t.lanes===0&&(t.memoizedState=t.updateQueue.baseState=a),Se(t,dn,l)):(l=u.cache,Se(t,dn,l),l!==a.cache&&_o(t,[dn],e,!0))),bn(n,t,t.pendingProps.children,e),t.child;case 30:return t.stateNode===null&&(t.stateNode={autoName:null,paired:null,clones:null,ref:null}),l=t.pendingProps,l.name!=null&&l.name!=="auto"?t.flags|=n===null?18882560:18874368:R&&hc(t),n!==null&&n.memoizedProps.name!==l.name?t.flags|=4194816:Tl(n,t),bn(n,t,l.children,e),t.child;case 29:throw t.pendingProps}throw Error(v(156,t.tag))}function Kt(n){n.flags|=4}function wo(n,t,e,l,a){var u;if((u=(n.mode&32)!==0)&&(u=e===null?v0(t,l):v0(t,l)&&(l.src!==e.src||l.srcSet!==e.srcSet)),u){if(n.flags|=16777216,(a&335544128)===a)if(n.stateNode.complete)n.flags|=8192;else if(Zb())n.flags|=8192;else throw tl=ki,uf}else n.flags&=-16777217}function Zs(n,t){if(t.type!=="stylesheet"||(t.state.loading&4)!==0)n.flags&=-16777217;else if(n.flags|=16777216,!wh(t))if(Zb())n.flags|=8192;else throw tl=ki,uf}function ui(n,t){t!==null&&(n.flags|=4),n.flags&16384&&(t=n.tag!==22?G0():536870912,n.lanes|=t,ea|=t)}function Da(n,t){if(!R)switch(n.tailMode){case"visible":break;case"collapsed":for(var e=n.tail,l=null;e!==null;)e.alternate!==null&&(l=e),e=e.sibling;l===null?t||n.tail===null?n.tail=null:n.tail.sibling=null:l.sibling=null;break;default:for(t=n.tail,e=null;t!==null;)t.alternate!==null&&(e=t),t=t.sibling;e===null?n.tail=null:e.sibling=null}}function _(n){var t=n.alternate!==null&&n.alternate.child===n.child,e=0,l=0;if(t)for(var a=n.child;a!==null;)e|=a.lanes|a.childLanes,l|=a.subtreeFlags&1206910976,l|=a.flags&1206910976,a.return=n,a=a.sibling;else for(a=n.child;a!==null;)e|=a.lanes|a.childLanes,l|=a.subtreeFlags,l|=a.flags,a.return=n,a=a.sibling;return n.subtreeFlags|=l,n.childLanes=e,t}function Vp(n,t,e){var l=t.pendingProps;switch(ef(t),t.tag){case 16:case 15:case 0:case 11:case 7:case 8:case 12:case 9:case 14:return _(t),null;case 1:return _(t),null;case 3:return e=t.stateNode,l=null,n!==null&&(l=n.memoizedState.cache),t.memoizedState.cache!==l&&(t.flags|=2048),Pt(dn),_l(),e.pendingContext&&(e.context=e.pendingContext,e.pendingContext=null),(n===null||n.child===null)&&(Al(t)?Kt(t):n===null||n.memoizedState.isDehydrated&&(t.flags&256)===0||(t.flags|=1024,ho())),_(t),null;case 26:var a=t.type,u=t.memoizedState;return n===null?(Kt(t),u!==null?(_(t),Zs(t,u)):(_(t),wo(t,a,null,l,e))):u?u!==n.memoizedState?(Kt(t),_(t),Zs(t,u)):(_(t),t.flags&=-16777217):(n=n.memoizedProps,n!==l&&Kt(t),_(t),wo(t,a,n,l,e)),null;case 27:if(Di(t),e=Ee.current,a=t.type,n!==null&&t.stateNode!=null)n.memoizedProps!==l&&Kt(t);else{if(!l){if(t.stateNode===null)throw Error(v(166));return _(t),t.subtreeFlags&=-33554433,null}n=Xt.current,Al(t)?ys(t,n):(n=mh(a,l,e),t.stateNode=n,Kt(t))}return _(t),t.subtreeFlags&=-33554433,null;case 5:if(Di(t),a=t.type,n!==null&&t.stateNode!=null)n.memoizedProps!==l&&Kt(t);else{if(!l){if(t.stateNode===null)throw Error(v(166));return _(t),t.subtreeFlags&=-33554433,null}if(u=Xt.current,Al(t))ys(t,u);else{var i=bu(Ee.current);switch(u){case 1:u=i.createElementNS("http://www.w3.org/2000/svg",a);break;case 2:u=i.createElementNS("http://www.w3.org/1998/Math/MathML",a);break;default:switch(a){case"svg":u=i.createElementNS("http://www.w3.org/2000/svg",a);break;case"math":u=i.createElementNS("http://www.w3.org/1998/Math/MathML",a);break;case"script":u=i.createElement("div"),u.innerHTML="<script><\/script>",u=u.removeChild(u.firstChild);break;case"select":u=typeof l.is=="string"?i.createElement("select",{is:l.is}):i.createElement("select"),l.multiple?u.multiple=!0:l.size&&(u.size=l.size);break;default:u=typeof l.is=="string"?i.createElement(a,{is:l.is}):i.createElement(a)}}u[xn]=t,u[Kn]=l;n:for(i=t.child;i!==null;){if(i.tag===5||i.tag===6)u.appendChild(i.stateNode);else if(i.tag!==4&&i.tag!==27&&i.child!==null){i.child.return=i,i=i.child;continue}if(i===t)break n;for(;i.sibling===null;){if(i.return===null||i.return===t)break n;i=i.return}i.sibling.return=i.return,i=i.sibling}t.stateNode=u;n:switch(An(u,a,l),a){case"button":case"input":case"select":case"textarea":l=!!l.autoFocus;break n;case"img":l=!0;break n;default:l=!1}l&&Kt(t)}}return _(t),t.subtreeFlags&=-33554433,wo(t,t.type,n===null?null:n.memoizedProps,t.pendingProps,e),null;case 6:if(n&&t.stateNode!=null)n.memoizedProps!==l&&Kt(t);else{if(typeof l!="string"&&t.stateNode===null)throw Error(v(166));if(n=Ee.current,Al(t)){if(n=t.stateNode,e=t.memoizedProps,l=null,a=wn,a!==null)switch(a.tag){case 27:case 5:l=a.memoizedProps}n[xn]=t,n=!!(n.nodeValue===e||l!==null&&l.suppressHydrationWarning===!0||lh(n.nodeValue,e)),n||je(t,!0)}else n=bu(n).createTextNode(l),n[xn]=t,t.stateNode=n}return _(t),null;case 31:if(e=t.memoizedState,n===null||n.memoizedState!==null){if(l=Al(t),e!==null){if(n===null){if(!l)throw Error(v(318));if(n=t.memoizedState,n=n!==null?n.dehydrated:null,!n)throw Error(v(557));n[xn]=t}else ll(),(t.flags&128)===0&&(t.memoizedState=null),t.flags|=4;_(t),n=!1}else e=ho(),n!==null&&n.memoizedState!==null&&(n.memoizedState.hydrationErrors=e),n=!0;if(!n)return t.flags&256?(Pn(t),t):(Pn(t),null);if((t.flags&128)!==0)throw Error(v(558))}return _(t),null;case 13:if(l=t.memoizedState,n===null||n.memoizedState!==null&&n.memoizedState.dehydrated!==null){if(a=Al(t),l!==null&&l.dehydrated!==null){if(n===null){if(!a)throw Error(v(318));if(a=t.memoizedState,a=a!==null?a.dehydrated:null,!a)throw Error(v(317));a[xn]=t}else ll(),(t.flags&128)===0&&(t.memoizedState=null),t.flags|=4;_(t),a=!1}else a=ho(),n!==null&&n.memoizedState!==null&&(n.memoizedState.hydrationErrors=a),a=!0;if(!a)return t.flags&256?(Pn(t),t):(Pn(t),null)}return Pn(t),(t.flags&128)!==0?(t.lanes=e,t):(e=l!==null,n=n!==null&&n.memoizedState!==null,e&&(l=t.child,a=null,l.alternate!==null&&l.alternate.memoizedState!==null&&l.alternate.memoizedState.cachePool!==null&&(a=l.alternate.memoizedState.cachePool.pool),u=null,l.memoizedState!==null&&l.memoizedState.cachePool!==null&&(u=l.memoizedState.cachePool.pool),u!==a&&(l.flags|=2048)),e!==n&&e&&(t.child.flags|=8192),ui(t,t.updateQueue),_(t),null);case 4:return _l(),n===null&&Rf(t.stateNode.containerInfo),t.flags|=67108864,_(t),null;case 10:return Pt(t.type),_(t),null;case 19:if(rf(t),l=t.memoizedState,l===null)return _(t),null;if(a=(t.flags&128)!==0,u=l.rendering,u===null)if(a)Da(l,!1);else{if(cn!==0||n!==null&&(n.flags&128)!==0)for(n=t.child;n!==null;){if(u=Qi(n),u!==null){for(t.flags|=128,Da(l,!1),n=u.updateQueue,t.updateQueue=n,ui(t,n),t.subtreeFlags=0,n=e,e=t.child;e!==null;)y1(e,n),e=e.sibling;return ru(t,Nn.current&1|2),R&&Wt(t,l.treeForkCount),t.child}n=n.sibling}l.tail!==null&&nt()>nc&&(t.flags|=128,a=!0,Da(l,!1),t.lanes=4194304)}else{if(!a)if(n=Qi(u),n!==null){if(t.flags|=128,a=!0,n=n.updateQueue,t.updateQueue=n,ui(t,n),Da(l,!0),l.tail===null&&l.tailMode!=="collapsed"&&l.tailMode!=="visible"&&!u.alternate&&!R)return _(t),null}else 2*nt()-l.renderingStartTime>nc&&e!==536870912&&(t.flags|=128,a=!0,Da(l,!1),t.lanes=4194304);l.isBackwards?(u.sibling=t.child,t.child=u):(n=l.last,n!==null?n.sibling=u:t.child=u,l.last=u)}if(l.tail!==null){n=l.tail;n:{for(e=n;e!==null;){if(e.alternate!==null){e=!1;break n}e=e.sibling}e=!0}return l.rendering=n,l.tail=n.sibling,l.renderingStartTime=nt(),n.sibling=null,u=Nn.current,u=a?u&1|2:u&1,l.tailMode==="visible"||l.tailMode==="collapsed"||!e||R?ru(t,u):(e=u,nn(En,t),nn(Nn,e),Un===null&&(Un=t)),R&&Wt(t,l.treeForkCount),n}return _(t),null;case 22:case 23:return Pn(t),of(),l=t.memoizedState!==null,n!==null?n.memoizedState!==null!==l&&(t.flags|=8192):l&&(t.flags|=8192),l?(e&536870912)!==0&&(t.flags&128)===0&&(_(t),t.subtreeFlags&6&&(t.flags|=8192)):_(t),e=t.updateQueue,e!==null&&ui(t,e.retryQueue),e=null,n!==null&&n.memoizedState!==null&&n.memoizedState.cachePool!==null&&(e=n.memoizedState.cachePool.pool),l=null,t.memoizedState!==null&&t.memoizedState.cachePool!==null&&(l=t.memoizedState.cachePool.pool),l!==e&&(t.flags|=2048),n!==null&&zn(nl),null;case 24:return e=null,n!==null&&(e=n.memoizedState.cache),t.memoizedState.cache!==e&&(t.flags|=2048),Pt(dn),_(t),null;case 25:return null;case 30:return t.flags|=33554432,_(t),null}throw Error(v(156,t.tag))}function Xp(n,t){switch(ef(t),t.tag){case 1:return n=t.flags,n&65536?(t.flags=n&-65537|128,t):null;case 3:return Pt(dn),_l(),n=t.flags,(n&65536)!==0&&(n&128)===0?(t.flags=n&-65537|128,t):null;case 26:case 27:case 5:return Di(t),null;case 31:if(t.memoizedState!==null){if(Pn(t),t.alternate===null)throw Error(v(340));ll()}return n=t.flags,n&65536?(t.flags=n&-65537|128,t):null;case 13:if(Pn(t),n=t.memoizedState,n!==null&&n.dehydrated!==null){if(t.alternate===null)throw Error(v(340));ll()}return n=t.flags,n&65536?(t.flags=n&-65537|128,t):null;case 19:return rf(t),n=t.flags,n&65536?(t.flags=n&-65537|128,n=t.memoizedState,n!==null&&(n.rendering=null,n.tail=null),t.flags|=4,t):null;case 4:return _l(),null;case 10:return Pt(t.type),null;case 22:case 23:return Pn(t),of(),n!==null&&zn(nl),n=t.flags,n&65536?(t.flags=n&-65537|128,t):null;case 24:return Pt(dn),null;case 25:return null;default:return null}}function pb(n,t){switch(ef(t),t.tag){case 3:Pt(dn),_l();break;case 26:case 27:case 5:Di(t);break;case 4:_l();break;case 31:t.memoizedState!==null&&Pn(t);break;case 13:Pn(t);break;case 19:rf(t);break;case 10:Pt(t.type);break;case 22:case 23:Pn(t),of(),n!==null&&zn(nl);break;case 24:Pt(dn)}}function Eu(n,t){try{var e=t.updateQueue,l=e!==null?e.lastEffect:null;if(l!==null){var a=l.next;e=a;do{if((e.tag&n)===n){l=void 0;var u=e.create,i=e.inst;l=u(),i.destroy=l}e=e.next}while(e!==a)}}catch(c){Z(t,t.return,c)}}function Xe(n,t,e){try{var l=t.updateQueue,a=l!==null?l.lastEffect:null;if(a!==null){var u=a.next;l=u;do{if((l.tag&n)===n){var i=l.inst,c=i.destroy;if(c!==void 0){i.destroy=void 0,a=t;var o=e,f=c;try{f()}catch(s){Z(a,o,s)}}}l=l.next}while(l!==u)}}catch(s){Z(t,t.return,s)}}function yb(n){var t=n.updateQueue;if(t!==null){var e=n.stateNode;try{O1(t,e)}catch(l){Z(n,n.return,l)}}}function wb(n,t,e){e.props=rl(n.type,n.memoizedProps),e.state=n.memoizedState;try{e.componentWillUnmount()}catch(l){Z(n,t,l)}}function Rt(n,t){try{var e=n.ref;if(e!==null){switch(n.tag){case 26:case 27:case 5:var l=n.stateNode;break;case 30:var a=n.stateNode,u=$t(n.memoizedProps,a);(a.ref===null||a.ref.name!==u)&&(a.ref=rh(u)),l=a.ref;break;case 7:if(n.stateNode===null){var i=new ut(n);Jn(n.child,!1,Ty,i,void 0,void 0),n.stateNode=i}l=n.stateNode;break;default:l=n.stateNode}typeof e=="function"?n.refCleanup=e(l):e.current=l}}catch(c){Z(n,t,c)}}function vn(n,t){var e=n.ref,l=n.refCleanup;if(e!==null)if(typeof l=="function")try{l()}catch(a){Z(n,t,a)}finally{n.refCleanup=null,n=n.alternate,n!=null&&(n.refCleanup=null)}else if(typeof e=="function")try{e(null)}catch(a){Z(n,t,a)}else e.current=null}function Fi(n,t){if((n.tag===5||n.tag===27||n.tag===6)&&n.alternate===null&&t!==null)for(var e=0;e<t.length;e++)bh(n.stateNode,t[e])}function Js(n){for(var t=n.return;t!==null&&(Ef(t)&&bh(n.stateNode,t.stateNode),!Af(t));)t=t.return}function _a(n){for(var t=n.return;t!==null&&(Ef(t)&&Oy(n.stateNode,t.stateNode),!Af(t));)t=t.return}function Af(n){return n.tag===5||n.tag===3||n.tag===27}function Ef(n){return n&&n.tag===7&&n.stateNode!==null}function hr(n){var t=n.type,e=n.memoizedProps,l=n.stateNode;try{n:switch(t){case"button":case"input":case"select":case"textarea":e.autoFocus&&l.focus();break n;case"img":e.src?l.src=e.src:e.srcSet&&(l.srcset=e.srcSet)}}catch(a){Z(n,n.return,a)}}function vo(n,t,e){try{var l=n.stateNode;ry(l,n.type,e,t),l[Kn]=t}catch(a){Z(n,n.return,a)}}function vb(n){return n.tag===5||n.tag===3||n.tag===26||n.tag===27&&ke(n.type)||n.tag===4}function xo(n){n:for(;;){for(;n.sibling===null;){if(n.return===null||vb(n.return))return null;n=n.return}for(n.sibling.return=n.return,n=n.sibling;n.tag!==5&&n.tag!==6&&n.tag!==18;){if(n.tag===27&&ke(n.type)||n.flags&2||n.child===null||n.tag===4)continue n;n.child.return=n,n=n.child}if(!(n.flags&2))return n.stateNode}}function mr(n,t,e,l){var a=n.tag;if(a===5||a===6)a=n.stateNode,t?(e.nodeType===9?e.body:e.nodeName==="HTML"?e.ownerDocument.body:e).insertBefore(a,t):(t=e.nodeType===9?e.body:e.nodeName==="HTML"?e.ownerDocument.body:e,t.appendChild(a),e=e._reactRootContainer,e!=null||t.onclick!==null||(t.onclick=Yt)),Fi(n,l),V=!0;else if(a!==4&&(a===27&&(Fi(n,l),l=null,ke(n.type)&&(e=n.stateNode,t=null)),n=n.child,n!==null))for(mr(n,t,e,l),n=n.sibling;n!==null;)mr(n,t,e,l),n=n.sibling}function Ii(n,t,e,l){var a=n.tag;if(a===5||a===6)a=n.stateNode,t?e.insertBefore(a,t):e.appendChild(a),Fi(n,l),V=!0;else if(a!==4&&(a===27&&(Fi(n,l),l=null,ke(n.type)&&(e=n.stateNode)),n=n.child,n!==null))for(Ii(n,t,e,l),n=n.sibling;n!==null;)Ii(n,t,e,l),n=n.sibling}function xb(n){var t=n.stateNode,e=n.memoizedProps;try{for(var l=n.type,a=t.attributes;a.length;)t.removeAttributeNode(a[0]);An(t,l,e),t[xn]=n,t[Kn]=e}catch(u){Z(n,n.return,u)}}var Pi=!1,_n=null;function Ks(n){(n.tag===30||(n.subtreeFlags&33554432)!==0)&&(Pi=!0)}var Dt=null;function Ws(){var n=Dt;return Dt=null,n}var Ln=0;function ha(n,t,e,l,a){return Ln=0,Sb(n.child,t,e,l,a)}function Sb(n,t,e,l,a){for(var u=!1;n!==null;){if(n.tag===5){var i=n.stateNode;if(l!==null){var c=Br(i);l.push(c),c.view&&(u=!0)}else u||Br(i).view&&(u=!0);Pi=!0,ih(i,Ln===0?t:t+"_"+Ln,e),Ln++}else(n.tag!==22||n.memoizedState===null)&&(n.tag===30&&a||Sb(n.child,t,e,l,a)&&(u=!0));n=n.sibling}return u}function Gt(n,t){for(;n!==null;)n.tag===5?ch(n.stateNode,n.memoizedProps):(n.tag!==22||n.memoizedState===null)&&(n.tag===30&&t||Gt(n.child,t)),n=n.sibling}function zi(n){if((n.subtreeFlags&18874368)!==0)for(n=n.child;n!==null;){if((n.tag!==22||n.memoizedState===null)&&(zi(n),n.tag===30&&(n.flags&18874368)!==0&&n.stateNode.paired)){var t=n.memoizedProps;if(t.name==null||t.name==="auto")throw Error(v(544));var e=t.name;t=ue(t.default,t.share),t!=="none"&&(ha(n,e,t,null,!1)||Gt(n.child,!1))}n=n.sibling}}function gr(n,t){if(n.tag===30){var e=n.stateNode,l=n.memoizedProps,a=$t(l,e),u=ue(l.default,e.paired?l.share:l.enter);u!=="none"?ha(n,a,u,null,!1)?(zi(n),e.paired||t||la(n,l.onEnter)):Gt(n.child,!1):zi(n)}else if((n.subtreeFlags&33554432)!==0)for(n=n.child;n!==null;)gr(n,t),n=n.sibling;else zi(n)}function pr(n){if(_n!==null&&_n.size!==0){var t=_n;if((n.subtreeFlags&18874368)!==0)for(n=n.child;n!==null;){if(n.tag!==22||n.memoizedState===null){if(n.tag===30&&(n.flags&18874368)!==0){var e=n.memoizedProps,l=e.name;if(l!=null&&l!=="auto"){var a=t.get(l);if(a!==void 0){var u=ue(e.default,e.share);if(u!=="none"&&(ha(n,l,u,null,!1)?(u=n.stateNode,a.paired=u,u.paired=a,la(n,e.onShare)):Gt(n.child,!1)),t.delete(l),t.size===0)break}}}pr(n)}n=n.sibling}}}function yr(n){if(n.tag===30){var t=n.memoizedProps,e=$t(t,n.stateNode),l=_n!==null?_n.get(e):void 0,a=ue(t.default,l!==void 0?t.share:t.exit);a!=="none"&&(ha(n,e,a,null,!1)?l!==void 0?(a=n.stateNode,l.paired=a,a.paired=l,_n.delete(e),la(n,t.onShare)):la(n,t.onExit):Gt(n.child,!1)),_n!==null&&pr(n)}else if((n.subtreeFlags&33554432)!==0)for(n=n.child;n!==null;)yr(n),n=n.sibling;else _n!==null&&pr(n)}function zb(n){for(n=n.child;n!==null;){if(n.tag===30){var t=n.memoizedProps,e=$t(t,n.stateNode);t=ue(t.default,t.update),n.flags&=-5,t!=="none"&&ha(n,e,t,n.memoizedState=[],!1)}else(n.subtreeFlags&33554432)!==0&&zb(n);n=n.sibling}}function wr(n){if((n.subtreeFlags&18874368)!==0)for(n=n.child;n!==null;){if(n.tag!==22||n.memoizedState===null){if(n.tag===30&&(n.flags&18874368)!==0){var t=n.stateNode;t.paired!==null&&(t.paired=null,Gt(n.child,!1))}wr(n)}n=n.sibling}}function Ni(n){if(n.tag===30)n.stateNode.paired=null,Gt(n.child,!1),wr(n);else if((n.subtreeFlags&33554432)!==0)for(n=n.child;n!==null;)Ni(n),n=n.sibling;else wr(n)}function Nb(n){for(n=n.child;n!==null;)n.tag===30?Gt(n.child,!1):(n.subtreeFlags&33554432)!==0&&Nb(n),n=n.sibling}function Tf(n,t,e,l,a,u,i){for(var c=!1;t!==null;){if(t.tag===5){var o=t.stateNode;if(u!==null&&Ln<u.length){var f=u[Ln],s=Br(o);(f.view||s.view)&&(c=!0);var g;if(g=(n.flags&4)===0)if(s.clip)g=!0;else{g=f.rect;var b=s.rect;g=g.y!==b.y||g.x!==b.x||g.height!==b.height||g.width!==b.width}g&&(n.flags|=4),s.abs?s=!f.abs:(f=f.rect,s=s.rect,s=f.height!==s.height||f.width!==s.width),s&&(n.flags|=32)}else n.flags|=32;(n.flags&4)!==0&&ih(o,Ln===0?e:e+"_"+Ln,a),c&&(n.flags&4)!==0||(Dt===null&&(Dt=[]),Dt.push(o,Ln===0?l:l+"_"+Ln,t.memoizedProps)),Ln++}else(t.tag!==22||t.memoizedState===null)&&(t.tag===30&&i?n.flags|=t.flags&32:Tf(n,t.child,e,l,a,u,i)&&(c=!0));t=t.sibling}return c}function Ab(n,t){for(n=n.child;n!==null;){if(n.tag===30){var e=n.memoizedProps,l=n.stateNode,a=$t(e,l),u=ue(e.default,e.update);if(t){l=l.clones;var i=l===null?null:l.map(my)}else i=n.memoizedState,n.memoizedState=null;l=n;var c=n.child;Ln=0,a=Tf(l,c,a,a,u,i,!1),(n.flags&4)!==0&&a&&(t||la(n,e.onUpdate))}else(n.subtreeFlags&33554432)!==0&&Ab(n,t);n=n.sibling}}var gn=!1,k=!1,Ct=!1,So=!1,Fs=typeof WeakSet=="function"?WeakSet:Set,pn=null,Ht=!1,ka=!1,_i=!1,vr=!1;function qp(n,t,e){if(n=n.containerInfo,Ur=ra,n=f1(n),_r(n)){if("selectionStart"in n)var l={start:n.selectionStart,end:n.selectionEnd};else n:{l=(l=n.ownerDocument)&&l.defaultView||window;var a=l.getSelection&&l.getSelection();if(a&&a.rangeCount!==0){l=a.anchorNode;var u=a.anchorOffset,i=a.focusNode;a=a.focusOffset;try{l.nodeType,i.nodeType}catch{l=null;break n}var c=0,o=-1,f=-1,s=0,g=0,b=n,m=null;t:for(;;){for(var w;b!==l||u!==0&&b.nodeType!==3||(o=c+u),b!==i||a!==0&&b.nodeType!==3||(f=c+a),b.nodeType===3&&(c+=b.nodeValue.length),(w=b.firstChild)!==null;)m=b,b=w;for(;;){if(b===n)break t;if(m===l&&++s===u&&(o=c),m===i&&++g===a&&(f=c),(w=b.nextSibling)!==null)break;b=m,m=b.parentNode}b=w}l=o===-1||f===-1?null:{start:o,end:f}}else l=null}l=l||{start:0,end:0}}else l=null;for(Rr={focusedElem:n,selectionRange:l},ra=!1,e=(e&335544064)===e,pn=t,t=e?9270:1024;pn!==null;){if(n=pn,e&&(l=n.deletions,l!==null))for(u=0;u<l.length;u++)e&&yr(l[u]);if(n.alternate===null&&(n.flags&2)!==0)e&&Ks(n),ii(e);else{if(n.tag===22){if(l=n.alternate,n.memoizedState!==null){l!==null&&l.memoizedState===null&&e&&yr(l),ii(e);continue}else if(l!==null&&l.memoizedState!==null){e&&Ks(n),ii(e);continue}}l=n.child,(n.subtreeFlags&t)!==0&&l!==null?(l.return=n,pn=l):(e&&zb(n),ii(e))}}_n=null}function ii(n){for(;pn!==null;){var t=pn,e=n,l=t.alternate,a=t.flags;switch(t.tag){case 0:case 11:case 15:break;case 1:if((a&1024)!==0&&l!==null){e=void 0,a=l.memoizedProps,l=l.memoizedState;var u=t.stateNode;try{var i=rl(t.type,a);e=u.getSnapshotBeforeUpdate(i,l),u.__reactInternalSnapshotBeforeUpdate=e}catch(c){Z(t,t.return,c)}}break;case 3:if((a&1024)!==0){if(l=t.stateNode.containerInfo,e=l.nodeType,e===9)Yr(l);else if(e===1)switch(l.nodeName){case"HEAD":case"HTML":case"BODY":Yr(l);break;default:l.textContent=""}}break;case 5:case 26:case 27:case 6:case 4:case 17:break;case 30:e&&l!==null&&(e=$t(l.memoizedProps,l.stateNode),a=t.memoizedProps,a=ue(a.default,a.update),a!=="none"&&ha(l,e,a,l.memoizedState=[],!0));break;default:if((a&1024)!==0)throw Error(v(163))}if(l=t.sibling,l!==null){l.return=t.return,pn=l;break}pn=t.return}}function Eb(n,t,e){var l=e.flags;switch(e.tag){case 0:case 11:case 15:Ut(n,e),l&4&&Eu(5,e);break;case 1:if(Ut(n,e),l&4)if(n=e.stateNode,t===null)try{n.componentDidMount()}catch(i){Z(e,e.return,i)}else{var a=rl(e.type,t.memoizedProps);t=t.memoizedState;try{n.componentDidUpdate(a,t,n.__reactInternalSnapshotBeforeUpdate)}catch(i){Z(e,e.return,i)}}l&64&&yb(e),l&512&&Rt(e,e.return);break;case 3:if(Ut(n,e),l&64&&(n=e.updateQueue,n!==null)){if(t=null,e.child!==null)switch(e.child.tag){case 27:case 5:t=e.child.stateNode;break;case 1:t=e.child.stateNode}try{O1(n,t)}catch(i){Z(e,e.return,i)}}break;case 27:t===null&&l&4&&xb(e);case 26:case 5:Ut(n,e),t===null&&l&4&&hr(e),l&512&&Rt(e,e.return);break;case 12:Ut(n,e);break;case 31:Ut(n,e),l&4&&Cb(n,e);break;case 13:Ut(n,e),l&4&&Hb(n,e),l&64&&(n=e.memoizedState,n!==null&&(n=n.dehydrated,n!==null&&(e=_p.bind(null,e),Hy(n,e))));break;case 22:if(l=e.memoizedState!==null||gn,!l){var u=t!==null&&t.memoizedState!==null||k;t=gn,a=k,gn=l,(k=u)&&!a?(l=2,(e.subtreeFlags&8772)!==0&&(l|=1),St(n,e,l)):Ut(n,e),gn=t,k=a}break;case 30:Ut(n,e),l&512&&Rt(e,e.return);break;case 7:l&512&&Rt(e,e.return);default:Ut(n,e)}}function xr(n,t){for(n=n.child;n!==null;)Tb(n,t),n=n.sibling}function Tb(n,t){switch(n.tag){case 5:case 26:try{var e=n.stateNode;if(t){var l=e.style;typeof l.setProperty=="function"?l.setProperty("display","none","important"):l.display="none"}else{var a=n.stateNode,u=n.memoizedProps.style,i=u!=null&&u.hasOwnProperty("display")?u.display:null;a.style.display=i==null||typeof i=="boolean"?"":(""+i).trim()}}catch(o){Z(n,n.return,o)}Sr(n,t);break;case 6:try{n.stateNode.nodeValue=t?"":n.memoizedProps,V=!0}catch(o){Z(n,n.return,o)}break;case 18:try{var c=n.stateNode;t?d0(c,!0):d0(n.stateNode,!1)}catch(o){Z(n,n.return,o)}break;case 22:case 23:n.memoizedState===null&&xr(n,t);break;default:xr(n,t)}}function Sr(n,t){if(n.subtreeFlags&67108864)for(n=n.child;n!==null;){n:{var e=n,l=t;switch(e.tag){case 4:Tb(e,l);break n;case 22:e.memoizedState===null&&Sr(e,l);break n;default:Sr(e,l)}}n=n.sibling}}function Ob(n){var t=n.alternate;t!==null&&(n.alternate=null,Ob(t)),n.child=null,n.deletions=null,n.sibling=null,n.tag===5&&(t=n.stateNode,t!==null&&oc(t)),n.stateNode=null,n.return=null,n.dependencies=null,n.memoizedProps=null,n.memoizedState=null,n.pendingProps=null,n.stateNode=null,n.updateQueue=null}var ln=null,Gn=!1;function xt(n,t,e){for(e=e.child;e!==null;)Mb(n,t,e),e=e.sibling}function Mb(n,t,e){if(tt&&typeof tt.onCommitFiberUnmount=="function")try{tt.onCommitFiberUnmount(wu,e)}catch{}switch(e.tag){case 26:k||vn(e,t),xt(n,t,e),e.memoizedState?e.memoizedState.count--:e.stateNode&&!k&&(e=e.stateNode,e.parentNode.removeChild(e));break;case 27:k||vn(e,t),_a(e);var l=ln,a=Gn;ke(e.type)&&(ln=e.stateNode,Gn=!1),xt(n,t,e),gh(e.stateNode,e.type,e.memoizedProps),ln=l,Gn=a;break;case 5:k||vn(e,t),_a(e);case 6:if(e.tag===6&&_a(e),l=ln,a=Gn,ln=null,xt(n,t,e),ln=l,Gn=a,ln!==null)if(Gn)try{(ln.nodeType===9?ln.body:ln.nodeName==="HTML"?ln.ownerDocument.body:ln).removeChild(e.stateNode),V=!0}catch(u){Z(e,t,u)}else try{ln.removeChild(e.stateNode),V=!0}catch(u){Z(e,t,u)}break;case 18:ln!==null&&(Gn?(n=ln,f0(n.nodeType===9?n.body:n.nodeName==="HTML"?n.ownerDocument.body:n,e.stateNode),fa(n)):f0(ln,e.stateNode));break;case 4:l=ln,a=Gn,ln=e.stateNode.containerInfo,Gn=!0,xt(n,t,e),ln=l,Gn=a;break;case 0:case 11:case 14:case 15:Xe(2,e,t),k||Xe(4,e,t),xt(n,t,e);break;case 1:k||(vn(e,t),l=e.stateNode,typeof l.componentWillUnmount=="function"&&wb(e,t,l)),xt(n,t,e);break;case 21:xt(n,t,e);break;case 22:k=(l=k)||e.memoizedState!==null,xt(n,t,e),k=l;break;case 30:vn(e,t),xt(n,t,e);break;case 7:k||vn(e,t),xt(n,t,e);break;default:xt(n,t,e)}}function Cb(n,t){if(t.memoizedState===null&&(n=t.alternate,n!==null&&(n=n.memoizedState,n!==null))){n=n.dehydrated;try{fa(n)}catch(e){Z(t,t.return,e)}}}function Hb(n,t){if(t.memoizedState===null&&(n=t.alternate,n!==null&&(n=n.memoizedState,n!==null&&(n=n.dehydrated,n!==null))))try{fa(n)}catch(e){Z(t,t.return,e)}}function Gp(n){switch(n.tag){case 31:case 13:case 19:var t=n.stateNode;return t===null&&(t=n.stateNode=new Fs),t;case 22:return n=n.stateNode,t=n._retryCache,t===null&&(t=n._retryCache=new Fs),t;default:throw Error(v(435,n.tag))}}function ci(n,t){var e=Gp(n);t.forEach(function(l){if(!e.has(l)){e.add(l);var a=$p.bind(null,n,l);l.then(a,a)}})}function Bn(n,t,e){var l=t.deletions;if(l!==null)for(var a=0;a<l.length;a++){var u=l[a],i=n,c=t,o=c;n:for(;o!==null;){switch(o.tag){case 27:if(ke(o.type)){ln=o.stateNode,Gn=!1;break n}break;case 5:ln=o.stateNode,Gn=!1;break n;case 3:case 4:ln=o.stateNode.containerInfo,Gn=!0;break n}o=o.return}if(ln===null)throw Error(v(160));Mb(i,c,u),ln=null,Gn=!1,i=u.alternate,i!==null&&(i.return=null),u.return=null}if(t.subtreeFlags&13886)for(t=t.child;t!==null;)Ub(t,n,e),t=t.sibling}var zt=null;function Ub(n,t,e){var l=n.alternate,a=n.flags;switch(n.tag){case 0:case 11:case 14:case 15:if(a&4&&(l=n.updateQueue,l=l!==null?l.events:null,l!==null))for(var u=0;u<l.length;u++){var i=l[u];i.ref.impl=i.nextImpl}Bn(t,n,e),Yn(n),a&4&&(Xe(3,n,n.return),Eu(3,n),Xe(5,n,n.return));break;case 1:Bn(t,n,e),Yn(n),a&512&&(k||l===null||vn(l,l.return)),a&64&&gn&&(n=n.updateQueue,n!==null&&(t=n.callbacks,t!==null&&(e=n.shared.hiddenCallbacks,n.shared.hiddenCallbacks=e===null?t:e.concat(t))));break;case 26:if(u=zt,Bn(t,n,e),Yn(n),a&512&&(k||l===null||vn(l,l.return)),a&4)if(a=l!==null?l.memoizedState:null,e=n.memoizedState,l===null)if(e===null)if(n.stateNode===null)if(gn)n.stateNode=uh(n.type,n.memoizedProps,t.containerInfo,n);else{n:{t=n.type,e=n.memoizedProps,a=u.ownerDocument||u;t:switch(t){case"title":l=a.getElementsByTagName("title")[0],(!l||l[Su]||l[xn]||l.namespaceURI==="http://www.w3.org/2000/svg"||l.hasAttribute("itemprop"))&&(l=a.createElement(t),a.head.insertBefore(l,a.querySelector("head > title"))),An(l,t,e),l[xn]=n,yn(l),t=l;break n;case"link":if(u=w0("link","href",a).get(t+(e.href||""))){for(i=0;i<u.length;i++)if(l=u[i],l.getAttribute("href")===(e.href==null||e.href===""?null:e.href)&&l.getAttribute("rel")===(e.rel==null?null:e.rel)&&l.getAttribute("title")===(e.title==null?null:e.title)&&l.getAttribute("crossorigin")===(e.crossOrigin==null?null:e.crossOrigin)){u.splice(i,1);break t}}l=a.createElement(t),An(l,t,e),a.head.appendChild(l);break;case"meta":if(u=w0("meta","content",a).get(t+(e.content||""))){for(i=0;i<u.length;i++)if(l=u[i],l.getAttribute("content")===(e.content==null?null:""+e.content)&&l.getAttribute("name")===(e.name==null?null:e.name)&&l.getAttribute("property")===(e.property==null?null:e.property)&&l.getAttribute("http-equiv")===(e.httpEquiv==null?null:e.httpEquiv)&&l.getAttribute("charset")===(e.charSet==null?null:e.charSet)){u.splice(i,1);break t}}l=a.createElement(t),An(l,t,e),a.head.appendChild(l);break;default:throw Error(v(468,t))}l[xn]=n,yn(l),t=l}n.stateNode=t}else gn||Xr(u,n.type,n.stateNode);else n.stateNode=y0(u,e,n.memoizedProps);else a!==e?(a===null?(t=l.stateNode,t===null||k||t.parentNode.removeChild(t)):a.count--,e===null?gn||Xr(u,n.type,n.stateNode):y0(u,e,n.memoizedProps)):e===null&&n.stateNode!==null&&vo(n,n.memoizedProps,l.memoizedProps);break;case 27:Bn(t,n,e),Yn(n),a&512&&(k||l===null||vn(l,l.return)),l!==null&&a&4&&vo(n,n.memoizedProps,l.memoizedProps);break;case 5:if(u=Ct,Ct=!1,Bn(t,n,e),Ct=u,Yn(n),a&512&&(k||l===null||vn(l,l.return)),n.flags&32){t=n.stateNode;try{na(t,""),V=!0}catch(s){Z(n,n.return,s)}}a&4&&n.stateNode!=null&&(t=n.memoizedProps,vo(n,t,l!==null?l.memoizedProps:t)),a&1024&&(So=!0);break;case 6:if(Bn(t,n,e),Yn(n),a&4){if(n.stateNode===null)throw Error(v(162));t=n.memoizedProps,e=n.stateNode;try{e.nodeValue=t,V=!0}catch(s){Z(n,n.return,s)}}break;case 3:if(V=!1,Oi=null,u=zt,zt=hu(t.containerInfo),Bn(t,n,e),zt=u,Yn(n),a&4&&l!==null&&l.memoizedState.isDehydrated)try{fa(t.containerInfo)}catch(s){Z(n,n.return,s)}So&&(So=!1,Rb(n)),V=!1;break;case 4:a=Ct,Ct=gn,l=ts(),u=zt,zt=hu(n.stateNode.containerInfo),Bn(t,n,e),Yn(n),zt=u,V&&ka&&(_i=!0),V=l,Ct=a;break;case 12:Bn(t,n,e),Yn(n);break;case 31:Bn(t,n,e),Yn(n),a&4&&(t=n.updateQueue,t!==null&&(n.updateQueue=null,ci(n,t)));break;case 13:Bn(t,n,e),Yn(n),n.child.flags&8192&&n.memoizedState!==null!=(l!==null&&l.memoizedState!==null)&&(xc=nt()),a&4&&(t=n.updateQueue,t!==null&&(n.updateQueue=null,ci(n,t)));break;case 22:u=n.memoizedState!==null,i=l!==null&&l.memoizedState!==null;var c=gn,o=k,f=Ct;gn=c||u,Ct=f||u,k=o||i,Bn(t,n,e),k=o,Ct=f,gn=c,Yn(n),a&8192&&(t=n.stateNode,t._visibility=u?t._visibility&-2:t._visibility|1,!u||l===null||i||gn||k||(t=i||k,e=gn,l=k,gn=u||gn,k=t,ge(n,2),gn=e,k=l),!u&&Ct||xr(n,u)),a&4&&(t=n.updateQueue,t!==null&&(e=t.retryQueue,e!==null&&(t.retryQueue=null,ci(n,e))));break;case 19:Bn(t,n,e),Yn(n),a&4&&(t=n.updateQueue,t!==null&&(n.updateQueue=null,ci(n,t)));break;case 30:a&512&&(k||l===null||vn(l,l.return)),a=ts(),u=ka,i=(e&335544064)===e,c=n.memoizedProps,ka=i&&ue(c.default,c.update)!=="none",Bn(t,n,e),Yn(n),i&&l!==null&&V&&(n.flags|=4),ka=u,V=a;break;case 21:break;case 7:a&512&&(k||l===null||vn(l,l.return)),l&&l.stateNode!==null&&(l.stateNode._fragmentFiber=n);default:Bn(t,n,e),Yn(n)}}function Yn(n){var t=n.flags;if(t&2){try{for(var e,l=n.return;l!==null;){if(vb(l)){e=l;break}l=l.return}l=null;for(var a=n.return;a!==null;){if(Ef(a)){var u=a.stateNode;l===null?l=[u]:l.push(u)}if(Af(a))break;a=a.return}var i=l;if(e==null)throw Error(v(160));switch(e.tag){case 27:var c=e.stateNode,o=xo(n);Ii(n,o,c,i);break;case 5:var f=e.stateNode;e.flags&32&&(na(f,""),e.flags&=-33);var s=xo(n);Ii(n,s,f,i);break;case 3:case 4:var g=e.stateNode.containerInfo,b=xo(n);mr(n,b,g,i);break;default:throw Error(v(161))}}catch(m){Z(n,n.return,m)}n.flags&=-3}t&4096&&(n.flags&=-4097)}function Rb(n){if(n.subtreeFlags&1024)for(n=n.child;n!==null;){var t=n;Rb(t),t.tag===5&&t.flags&1024&&(t=t.stateNode,ra=!0,t.reset(),ra=!1),n=n.sibling}}function El(n,t){if(t.subtreeFlags&9270)for(t=t.child;t!==null;)Db(t,n),t=t.sibling;else Ab(t,!1)}function Db(n,t){var e=n.alternate;if(e===null)gr(n,!1);else switch(n.tag){case 3:if(vr=Ht=!1,Ws(),El(t,n),!Ht&&!_i){if(n=Dt,n!==null)for(var l=0;l<n.length;l+=3){e=n[l];var a=n[l+1];ch(e,n[l+2]),e=e.ownerDocument.documentElement,e!==null&&e.animate({opacity:[0,0],pointerEvents:["none","none"]},{duration:0,fill:"forwards",pseudoElement:"::view-transition-group("+a+")"})}n=t.containerInfo,n=n.nodeType===9?n.documentElement:n.ownerDocument.documentElement,n!==null&&n.style.viewTransitionName===""&&(n.style.viewTransitionName="none",n.animate({opacity:[0,0],pointerEvents:["none","none"]},{duration:0,fill:"forwards",pseudoElement:"::view-transition-group(root)"}),n.animate({width:[0,0],height:[0,0]},{duration:0,fill:"forwards",pseudoElement:"::view-transition"})),vr=!0}Dt=null;break;case 5:El(t,n);break;case 4:l=Ht,Ht=!1,El(t,n),Ht&&(_i=!0),Ht=l;break;case 22:n.memoizedState===null&&(e.memoizedState!==null?gr(n,!1):El(t,n));break;case 30:l=Ht,a=Ws(),Ht=!1,El(t,n),Ht&&(n.flags|=4);var u=n.memoizedProps,i=n.stateNode;t=$t(u,i),i=$t(e.memoizedProps,i);var c=ue(u.default,u.update);c==="none"?t=!1:(u=e.memoizedState,e.memoizedState=null,e=n.child,Ln=0,t=Tf(n,e,t,i,c,u,!0),Ln!==(u===null?0:u.length)&&(n.flags|=32)),(n.flags&4)!==0&&t?(la(n,n.memoizedProps.onUpdate),Dt=a):a!==null&&(a.push.apply(a,Dt),Dt=a),Ht=(n.flags&32)!==0?!0:l;break;default:El(t,n)}}function Ut(n,t){if(t.subtreeFlags&8772)for(t=t.child;t!==null;)Eb(n,t.alternate,t),t=t.sibling}function ge(n,t){for(n=n.child;n!==null;){var e=n,l=t;switch(e.tag){case 0:case 11:case 14:case 15:Xe(4,e,e.return),ge(e,l);break;case 1:vn(e,e.return);var a=e.stateNode;typeof a.componentWillUnmount=="function"&&wb(e,e.return,a),ge(e,l);break;case 27:(l&2)!==0&&gh(e.stateNode,e.type,e.memoizedProps);case 5:vn(e,e.return),e.tag!==5&&e.tag!==27||_a(e),ge(e,l);break;case 6:_a(e);break;case 26:vn(e,e.return),a=e.stateNode,e.memoizedState!==null||a===null||k||a.parentNode.removeChild(a),ge(e,l);break;case 22:e.memoizedState===null&&ge(e,l);break;case 30:vn(e,e.return),ge(e,l);break;case 7:vn(e,e.return);default:ge(e,l)}n=n.sibling}}function St(n,t,e){for(e=(t.subtreeFlags&8772)!==0?e:e&-2,t=t.child;t!==null;){var l=t.alternate,a=n,u=t,i=u.flags,c=(e&1)!==0;switch(u.tag){case 0:case 11:case 15:St(a,u,e),Eu(4,u);break;case 1:if(St(a,u,e),l=u,a=l.stateNode,typeof a.componentDidMount=="function")try{a.componentDidMount()}catch(s){Z(l,l.return,s)}if(l=u,a=l.updateQueue,a!==null){var o=l.stateNode;try{var f=a.shared.hiddenCallbacks;if(f!==null)for(a.shared.hiddenCallbacks=null,a=0;a<f.length;a++)T1(f[a],o)}catch(s){Z(l,l.return,s)}}c&&i&64&&yb(u),Rt(u,u.return);break;case 27:(e&2)!==0&&xb(u);case 5:u.tag!==5&&u.tag!==27||Js(u),St(a,u,e),c&&l===null&&i&4&&hr(u),Rt(u,u.return);break;case 6:Js(u);break;case 26:o=u.stateNode,u.memoizedState!==null||o===null||gn||Xr(hu(o.ownerDocument),u.type,o),St(a,u,e),c&&l===null&&i&4&&hr(u),Rt(u,u.return);break;case 12:St(a,u,e);break;case 31:St(a,u,e),c&&i&4&&Cb(a,u);break;case 13:St(a,u,e),c&&i&4&&Hb(a,u);break;case 22:u.memoizedState===null&&St(a,u,e),Rt(u,u.return);break;case 30:St(a,u,e),Rt(u,u.return);break;case 7:Rt(u,u.return);default:St(a,u,e)}t=t.sibling}}function Of(n,t){var e=null;n!==null&&n.memoizedState!==null&&n.memoizedState.cachePool!==null&&(e=n.memoizedState.cachePool.pool),n=null,t.memoizedState!==null&&t.memoizedState.cachePool!==null&&(n=t.memoizedState.cachePool.pool),n!==e&&(n!=null&&n.refCount++,e!=null&&Nu(e))}function Mf(n,t){n=null,t.alternate!==null&&(n=t.alternate.memoizedState.cache),t=t.memoizedState.cache,t!==n&&(t.refCount++,n!=null&&Nu(n))}function dt(n,t,e,l){var a=(e&335544064)===e;if(t.subtreeFlags&(a?10262:10256))for(t=t.child;t!==null;)Bb(n,t,e,l),t=t.sibling;else a&&Nb(t)}function Bb(n,t,e,l){var a=(e&335544064)===e;a&&t.alternate===null&&t.return!==null&&t.return.alternate!==null&&Ni(t);var u=t.flags;switch(t.tag){case 0:case 11:case 15:dt(n,t,e,l),u&2048&&Eu(9,t);break;case 1:dt(n,t,e,l);break;case 3:dt(n,t,e,l),a&&vr&&(n=n.containerInfo,n=n.nodeType===9?n.body:n.nodeName==="HTML"?n.ownerDocument.body:n,n.style.viewTransitionName==="root"&&(n.style.viewTransitionName=""),n=n.ownerDocument.documentElement,n!==null&&n.style.viewTransitionName==="none"&&(n.style.viewTransitionName="")),u&2048&&(u=null,t.alternate!==null&&(u=t.alternate.memoizedState.cache),t=t.memoizedState.cache,t!==u&&(t.refCount++,u!=null&&Nu(u)));break;case 12:if(u&2048){dt(n,t,e,l),u=t.stateNode;try{var i=t.memoizedProps,c=i.id,o=i.onPostCommit;typeof o=="function"&&o(c,t.alternate===null?"mount":"update",u.passiveEffectDuration,-0)}catch(f){Z(t,t.return,f)}}else dt(n,t,e,l);break;case 31:dt(n,t,e,l);break;case 13:dt(n,t,e,l);break;case 23:break;case 22:i=t.stateNode,c=t.alternate,t.memoizedState!==null?(a&&c!==null&&c.memoizedState===null&&Ni(c),i._visibility&2?dt(n,t,e,l):$a(n,t)):(a&&c!==null&&c.memoizedState!==null&&Ni(t),i._visibility&2?dt(n,t,e,l):(i._visibility|=2,Ol(n,t,e,l,(t.subtreeFlags&10256)!==0||!1))),u&2048&&Of(c,t);break;case 24:dt(n,t,e,l),u&2048&&Mf(t.alternate,t);break;case 30:a&&(u=t.alternate,u!==null&&(Gt(u.child,!0),Gt(t.child,!0))),dt(n,t,e,l);break;default:dt(n,t,e,l)}}function Ol(n,t,e,l,a){for(a=a&&((t.subtreeFlags&10256)!==0||!1),t=t.child;t!==null;){var u=n,i=t,c=e,o=l,f=i.flags;switch(i.tag){case 0:case 11:case 15:Ol(u,i,c,o,a),Eu(8,i);break;case 23:break;case 22:var s=i.stateNode;i.memoizedState!==null?s._visibility&2?Ol(u,i,c,o,a):$a(u,i):(s._visibility|=2,Ol(u,i,c,o,a)),a&&f&2048&&Of(i.alternate,i);break;case 24:Ol(u,i,c,o,a),a&&f&2048&&Mf(i.alternate,i);break;default:Ol(u,i,c,o,a)}t=t.sibling}}function $a(n,t){if(t.subtreeFlags&10256)for(t=t.child;t!==null;){var e=n,l=t,a=l.flags;switch(l.tag){case 22:$a(e,l),a&2048&&Of(l.alternate,l);break;case 24:$a(e,l),a&2048&&Mf(l.alternate,l);break;default:$a(e,l)}t=t.sibling}}var Fe=8192;function Je(n,t,e){if(n.subtreeFlags&Fe)for(n=n.child;n!==null;)Yb(n,t,e),n=n.sibling}function Yb(n,t,e){switch(n.tag){case 26:Je(n,t,e),n.flags&Fe&&(n.memoizedState!==null?Zy(e,zt,n.memoizedState,n.memoizedProps):(n=n.stateNode,(t&335544128)===t&&x0(e,n)));break;case 5:Je(n,t,e),n.flags&Fe&&(n=n.stateNode,(t&335544128)===t&&x0(e,n));break;case 3:case 4:var l=zt;zt=hu(n.stateNode.containerInfo),Je(n,t,e),zt=l;break;case 22:n.memoizedState===null&&(l=n.alternate,l!==null&&l.memoizedState!==null?(l=Fe,Fe=16777216,Je(n,t,e),Fe=l):Je(n,t,e));break;case 30:if((n.flags&Fe)!==0&&(l=n.memoizedProps.name,l!=null&&l!=="auto")){var a=n.stateNode;a.paired=null,_n===null&&(_n=new Map),_n.set(l,a)}Je(n,t,e);break;default:Je(n,t,e)}}function jb(n){var t=n.alternate;if(t!==null&&(n=t.child,n!==null)){t.child=null;do t=n.sibling,n.sibling=null,n=t;while(n!==null)}}function Ba(n){var t=n.deletions;if((n.flags&16)!==0){if(t!==null)for(var e=0;e<t.length;e++){var l=t[e];pn=l,Xb(l,n)}jb(n)}if(n.subtreeFlags&10256)for(n=n.child;n!==null;)Vb(n),n=n.sibling}function Vb(n){switch(n.tag){case 0:case 11:case 15:Ba(n),n.flags&2048&&Xe(9,n,n.return);break;case 3:Ba(n);break;case 12:Ba(n);break;case 22:var t=n.stateNode;n.memoizedState!==null&&t._visibility&2&&(n.return===null||n.return.tag!==13)?(t._visibility&=-3,Ai(n)):Ba(n);break;default:Ba(n)}}function Ai(n){var t=n.deletions;if((n.flags&16)!==0){if(t!==null)for(var e=0;e<t.length;e++){var l=t[e];pn=l,Xb(l,n)}jb(n)}for(n=n.child;n!==null;){switch(t=n,t.tag){case 0:case 11:case 15:Xe(8,t,t.return),Ai(t);break;case 22:e=t.stateNode,e._visibility&2&&(e._visibility&=-3,Ai(t));break;default:Ai(t)}n=n.sibling}}function Xb(n,t){for(;pn!==null;){var e=pn;switch(e.tag){case 0:case 11:case 15:Xe(8,e,t);break;case 23:case 22:if(e.memoizedState!==null&&e.memoizedState.cachePool!==null){var l=e.memoizedState.cachePool.pool;l!=null&&l.refCount++}break;case 24:Nu(e.memoizedState.cache)}if(l=e.child,l!==null)l.return=e,pn=l;else n:for(e=n;pn!==null;){l=pn;var a=l.sibling,u=l.return;if(Ob(l),l===e){pn=null;break n}if(a!==null){a.return=u,pn=a;break n}pn=u}}}var kp={getCacheForType:function(n){var t=Sn(dn),e=t.data.get(n);return e===void 0&&(e=n(),t.data.set(n,e)),e},cacheSignal:function(){return Sn(dn).controller.signal}},Lp=typeof WeakMap=="function"?WeakMap:Map,q=0,W=null,B=null,Y=0,L=0,Fn=null,ze=!1,ma=!1,Cf=!1,le=0,cn=0,qe=0,el=0,$i=0,$n=0,ea=0,nu=null,kn=null,zr=!1,xc=0,qb=0,nc=1/0,tc=null,Ue=null,an=0,At=null,fl=null,qt=0,Nr=0,Ar=null,Gb=null,Fl=null,Il=null,Pl=null,tu=0,Ei=null;function lt(){return(q&2)!==0&&Y!==0?Y&-Y:T.T!==null?Uf():Z0()}function kb(){if($n===0)if((Y&536870912)===0||R){var n=Wu;Wu<<=1,(Wu&3932160)===0&&(Wu=262144),$n=n}else $n=536870912;return n=En.current,n!==null&&(n.flags|=32),$n}function la(n,t){if(t!=null){var e=n.stateNode,l=e.ref;l===null&&(l=e.ref=rh($t(n.memoizedProps,e))),Il===null&&(Il=[]),Il.push(t.bind(null,l))}}function Zn(n,t,e){(n===W&&(L===2||L===9)||n.cancelPendingCommit!==null)&&(aa(n,0),Ne(n,Y,$n,!1)),xu(n,e),((q&2)===0||n!==W)&&(n===W&&((q&2)===0&&(el|=e),cn===4&&Ne(n,Y,$n,!1)),Lt(n))}function Lb(n,t,e){if((q&6)!==0)throw Error(v(327));var l=!e&&(t&127)===0&&(t&n.expiredLanes)===0||vu(n,t),a=l?Jp(n,t):zo(n,t,!0),u=l;do{if(a===0){ma&&!l&&Ne(n,t,0,!1);break}else{if(e=n.current.alternate,u&&!Qp(e)){a=zo(n,t,!1),u=!1;continue}if(a===2){if(u=t,n.errorRecoveryDisabledLanes&u)var i=0;else i=n.pendingLanes&-536870913,i=i!==0?i:i&536870912?536870912:0;if(i!==0){t=i;n:{var c=n;a=nu;var o=c.current.memoizedState.isDehydrated;if(o&&(aa(c,i).flags|=256),i=zo(c,i,!1),i!==2&&i!==6){if(Cf&&!o){c.errorRecoveryDisabledLanes|=u,el|=u,a=4;break n}u=kn,kn=a,u!==null&&(kn===null?kn=u:kn.push.apply(kn,u))}a=i}if(u=!1,a!==2)continue}}if(a===1){aa(n,0),Ne(n,t,0,!0);break}n:{switch(l=n,u=a,u){case 0:case 1:throw Error(v(345));case 4:if((t&4194048)!==t&&(t&62914560)!==t)break;case 6:Ne(l,t,$n,!ze);break n;case 2:kn=null;break;case 3:case 5:break;default:throw Error(v(329))}if((t&62914560)===t&&(a=xc+300-nt(),10<a)){if(Ne(l,t,$n,!ze),cc(l,0,!0)!==0)break n;qt=t,l.timeoutHandle=Df(Is.bind(null,l,e,kn,tc,zr,t,$n,el,ea,ze,u,"Throttled",-0,0),a);break n}Is(l,e,kn,tc,zr,t,$n,el,ea,ze,u,null,-0,0)}}break}while(!0);Lt(n)}function Is(n,t,e,l,a,u,i,c,o,f,s,g,b,m){n.timeoutHandle=-1;var w=t.subtreeFlags,x=(u&335544064)===u;if(g=null,(x||w&8192||(w&16785408)===16785408)&&(g={stylesheets:null,count:0,imgCount:0,imgBytes:0,suspenseyImages:[],waitingForImages:!0,waitingForViewTransition:!1,unsuspend:Yt},_n=null,Yb(t,u,g),x&&(w=g,x=n.containerInfo,x=(x.nodeType===9?x:x.ownerDocument).__reactViewTransition,x!=null&&(w.count++,w.waitingForViewTransition=!0,w=mu.bind(w),x.finished.then(w,w))),w=(u&62914560)===u?xc-nt():(u&4194048)===u?qb-nt():0,w=Jy(g,w),w!==null)){qt=u,n.cancelPendingCommit=w(_s.bind(null,n,t,u,e,l,a,i,c,o,f,s,g,null,b,m)),Ne(n,u,i,!f);return}_s(n,t,u,e,l,a,i,c,o,f,s,g)}function Qp(n){for(var t=n;;){var e=t.tag;if((e===0||e===11||e===15)&&t.flags&16384&&(e=t.updateQueue,e!==null&&(e=e.stores,e!==null)))for(var l=0;l<e.length;l++){var a=e[l],u=a.getSnapshot;a=a.value;try{if(!at(u(),a))return!1}catch{return!1}}if(e=t.child,t.subtreeFlags&16384&&e!==null)e.return=t,t=e;else{if(t===n)break;for(;t.sibling===null;){if(t.return===null||t.return===n)return!0;t=t.return}t.sibling.return=t.return,t=t.sibling}}return!0}function Ne(n,t,e,l){t=q0(n,t),t&=~$i,t&=~el,n.suspendedLanes|=t,n.pingedLanes&=~t,l&&(n.warmLanes|=t),l=n.expirationTimes;for(var a=t;0<a;){var u=31-et(a),i=1<<u;l[u]=-1,a&=~i}e!==0&&k0(n,e,t)}function Sc(){return(q&6)===0?(Tu(0,!1),!1):!0}function Hf(){if(B!==null){if(L===0)var n=B.return;else n=B,Ft=ml=null,hf(n),Jl=null,ou=0,n=B;for(;n!==null;)pb(n.alternate,n),n=n.return;B=null}}function aa(n,t){var e=n.timeoutHandle;return e!==-1&&(n.timeoutHandle=-1,sy(e)),e=n.cancelPendingCommit,e!==null&&(n.cancelPendingCommit=null,e()),qt=0,Hf(),W=n,B=e=It(n.current,null),Y=t,L=0,Fn=null,ze=!1,ma=vu(n,t),Cf=!1,ea=$n=$i=el=qe=cn=0,kn=nu=null,zr=!1,le=q0(n,t),sc(),e}function Qb(n,t){H=null,T.H=Ki,t===ba||t===mc?(t=zs(),L=3):t===uf?(t=zs(),L=4):L=t===Sf?8:t!==null&&typeof t=="object"&&typeof t.then=="function"?6:1,Fn=t,B===null&&(cn=1,Wi(n,gt(t,n.current)))}function Zb(){var n=En.current;return n===null?!0:(Y&4194048)===Y?Un===null:(Y&62914560)===Y||(Y&536870912)!==0?n===Un:!1}function Jb(){var n=T.H;return T.H=Ki,n===null?Ki:n}function Kb(){var n=T.A;return T.A=kp,n}function ec(){cn=4,ze||(Y&4194048)!==Y&&En.current!==null||(ma=!0),(qe&134217727)===0&&(el&134217727)===0||W===null||Ne(W,Y,$n,!1)}function zo(n,t,e){var l=q;q|=2;var a=Jb(),u=Kb();(W!==n||Y!==t)&&(tc=null,aa(n,t)),t=!1;var i=cn;n:do try{if(L!==0&&B!==null){var c=B,o=Fn;switch(L){case 8:Hf(),i=6;break n;case 3:case 2:case 9:case 6:En.current===null&&(t=!0);var f=L;if(L=0,Fn=null,Gl(n,c,o,f),e&&ma){i=0;break n}break;default:f=L,L=0,Fn=null,Gl(n,c,o,f)}}Zp(),i=cn;break}catch(s){Qb(n,s)}while(!0);return t&&n.shellSuspendCounter++,Ft=ml=null,q=l,T.H=a,T.A=u,B===null&&(W=null,Y=0,sc()),i}function Zp(){for(;B!==null;)Wb(B)}function Jp(n,t){var e=q;q|=2;var l=Jb(),a=Kb();W!==n||Y!==t?(tc=null,nc=nt()+500,aa(n,t)):ma=vu(n,t);n:do try{if(L!==0&&B!==null){t=B;var u=Fn;t:switch(L){case 1:L=0,Fn=null,Gl(n,t,u,1);break;case 2:case 9:if(Ss(u)){L=0,Fn=null,Ps(t);break}t=function(){L!==2&&L!==9||W!==n||(L=7),Lt(n)},u.then(t,t);break n;case 3:L=7;break n;case 4:L=5;break n;case 7:Ss(u)?(L=0,Fn=null,Ps(t)):(L=0,Fn=null,Gl(n,t,u,7));break;case 5:var i=null;switch(B.tag){case 26:i=B.memoizedState;case 5:case 27:var c=B;if(i?wh(i):c.stateNode.complete){L=0,Fn=null;var o=c.sibling;if(o!==null)B=o;else{var f=c.return;f!==null?(B=f,zc(f)):B=null}break t}}L=0,Fn=null,Gl(n,t,u,5);break;case 6:L=0,Fn=null,Gl(n,t,u,6);break;case 8:Hf(),cn=6;break n;default:throw Error(v(462))}}Kp();break}catch(s){Qb(n,s)}while(!0);return Ft=ml=null,T.H=l,T.A=a,q=e,B!==null?0:(W=null,Y=0,sc(),cn)}function Kp(){for(;B!==null&&!fg();)Wb(B)}function Wb(n){var t=gb(n.alternate,n,le);n.memoizedProps=n.pendingProps,t===null?zc(n):B=t}function Ps(n){var t=n,e=t.alternate;switch(t.tag){case 15:case 0:t=Xs(e,t,t.pendingProps,t.type,void 0,Y);break;case 11:t=Xs(e,t,t.pendingProps,t.type.render,t.ref,Y);break;case 5:hf(t);var l=t;l===wn&&(R?(qi(l),l.tag===5&&l.stateNode!=null&&($=l.stateNode)):(qi(l),R=!0));default:pb(e,t),t=B=y1(t,le),t=gb(e,t,le)}n.memoizedProps=n.pendingProps,t===null?zc(n):B=t}function Gl(n,t,e,l){Ft=ml=null,hf(t),Jl=null,ou=0;var a=t.return;try{if(Dp(n,a,t,e,Y)){cn=1,Wi(n,gt(e,n.current)),B=null;return}}catch(u){if(a!==null)throw B=a,u;cn=1,Wi(n,gt(e,n.current)),B=null;return}t.flags&32768?(R||l===1?n=!0:ma||(Y&536870912)!==0?n=!1:(ze=n=!0,(l===2||l===9||l===3||l===6)&&(l=En.current,l!==null&&l.tag===13&&(l.flags|=16384))),Fb(t,n)):zc(t)}function zc(n){var t=n;do{if((t.flags&32768)!==0){Fb(t,ze);return}n=t.return;var e=Vp(t.alternate,t,le);if(e!==null){B=e;return}if(t=t.sibling,t!==null){B=t;return}B=t=n}while(t!==null);cn===0&&(cn=5)}function Fb(n,t){do{var e=Xp(n.alternate,n);if(e!==null){e.flags&=32767,B=e;return}if(e=n.return,e!==null&&(e.flags|=32768,e.subtreeFlags=0,e.deletions=null),!t&&(n=n.sibling,n!==null)){B=n;return}B=n=e}while(n!==null);cn=6,B=null}function _s(n,t,e,l,a,u,i,c,o,f,s,g){n.cancelPendingCommit=null;do Nc();while(an!==0);if((q&6)!==0)throw Error(v(327));if(t!==null){if(t===n.current)throw Error(v(177));n===W&&(B=W=null,Y=0),fl=t,At=n,qt=e,Ar=a,Gb=l,Wp(n,t,e,i,c,o,g)}}function Wp(n,t,e,l,a,u,i){var c=t.lanes|t.childLanes;if(Nr=c,c|=$r,vg(n,e,c,l,a,u),Il=null,(e&335544064)===e?(Pl=Sp(n),l=10262):(Pl=null,l=10256),(t.subtreeFlags&l)!==0||(t.flags&l)!==0?(n.callbackNode=null,n.callbackPriority=0,ny(Bi,function(){return Mr(),null})):(n.callbackNode=null,n.callbackPriority=0),Pi=!1,l=(t.flags&13878)!==0,(t.subtreeFlags&13878)!==0||l){l=T.T,T.T=null,a=G.p,G.p=2,u=q,q|=4;try{qp(n,t,e)}finally{q=u,G.p=a,T.T=l}}an=1,Pi?Fl=yy(i,n.containerInfo,Pl,Er,Tr,Ip,Or,Mr,Fp,null,null):(Er(),Tr(),Or())}function Fp(n){if(an!==0){var t=At.onRecoverableError;t(n,{componentStack:null})}}function Ip(){an===3&&(an=0,Db(fl,At),an=4)}function Er(){if(an===1){an=0;var n=At,t=fl,e=qt,l=(t.flags&13878)!==0;if((t.subtreeFlags&13878)!==0||l){l=T.T,T.T=null;var a=G.p;G.p=2;var u=q;q|=4;try{ka=_i=!1,Ub(t,n,e),e=Rr;var i=f1(n.containerInfo),c=e.focusedElem,o=e.selectionRange;if(i!==c&&c&&c.ownerDocument&&r1(c.ownerDocument.documentElement,c)){if(o!==null&&_r(c)){var f=o.start,s=o.end;if(s===void 0&&(s=f),"selectionStart"in c)c.selectionStart=f,c.selectionEnd=Math.min(s,c.value.length);else{var g=c.ownerDocument||document,b=g&&g.defaultView||window;if(b.getSelection){var m=b.getSelection(),w=c.textContent.length,x=Math.min(o.start,w),N=o.end===void 0?x:Math.min(o.end,w);!m.extend&&x>N&&(i=N,N=x,x=i);var h=hs(c,x),d=hs(c,N);if(h&&d&&(m.rangeCount!==1||m.anchorNode!==h.node||m.anchorOffset!==h.offset||m.focusNode!==d.node||m.focusOffset!==d.offset)){var p=g.createRange();p.setStart(h.node,h.offset),m.removeAllRanges(),x>N?(m.addRange(p),m.extend(d.node,d.offset)):(p.setEnd(d.node,d.offset),m.addRange(p))}}}}for(g=[],m=c;m=m.parentNode;)m.nodeType===1&&g.push({element:m,left:m.scrollLeft,top:m.scrollTop});for(typeof c.focus=="function"&&c.focus(),c=0;c<g.length;c++){var y=g[c];y.element.scrollLeft=y.left,y.element.scrollTop=y.top}}ra=!!Ur,Rr=Ur=null}finally{q=u,G.p=a,T.T=l}}n.current=t,an=2}}function Tr(){if(an===2){an=0;var n=At,t=fl,e=(t.flags&8772)!==0;if((t.subtreeFlags&8772)!==0||e){e=T.T,T.T=null;var l=G.p;G.p=2;var a=q;q|=4;try{Eb(n,t.alternate,t)}finally{q=a,G.p=l,T.T=e}}an=3}}function Or(){if(an===4||an===3){an=0;var n=Fl;Fl=null,dg();var t=At,e=fl,l=qt,a=Gb,u=(l&335544064)===l?10262:10256;if((e.subtreeFlags&u)!==0||(e.flags&u)!==0?an=5:(an=0,fl=At=null,Ib(t,t.pendingLanes)),u=t.pendingLanes,u===0&&(Ue=null),Jr(l),e=e.stateNode,tt&&typeof tt.onCommitFiberRoot=="function")try{tt.onCommitFiberRoot(wu,e,void 0,(e.current.flags&128)===128)}catch{}if(a!==null){e=T.T,u=G.p,G.p=2,T.T=null;try{for(var i=t.onRecoverableError,c=0;c<a.length;c++){var o=a[c];i(o.value,{componentStack:o.stack})}}finally{T.T=e,G.p=u}}if(a=Il,i=Pl,Pl=null,a!==null&&(Il=null,i===null&&(i=[]),n!==null))for(o=0;o<a.length;o++)e=(0,a[o])(i),e!==void 0&&n.finished.finally(e);(qt&3)!==0&&Nc(),Lt(t),u=t.pendingLanes,(l&261930)!==0&&(u&42)!==0?t===Ei?tu++:(tu=0,Ei=t):(tu=0,Ei=null),Tu(0,!1)}}function Ib(n,t){(n.pooledCacheLanes&=t)===0&&(t=n.pooledCache,t!=null&&(n.pooledCache=null,Nu(t)))}function Nc(){return Fl!==null&&(Fl.skipTransition(),Fl=null),Er(),Tr(),Or(),Mr()}function Mr(){if(an!==5)return!1;var n=At,t=Nr;Nr=0;var e=Jr(qt),l=T.T,a=G.p;try{G.p=32>e?32:e,T.T=null,e=Ar,Ar=null;var u=At,i=qt;if(an=0,fl=At=null,qt=0,(q&6)!==0)throw Error(v(331));var c=q;if(q|=4,Vb(u.current),Bb(u,u.current,i,e),q=c,Tu(0,!1),tt&&typeof tt.onPostCommitFiberRoot=="function")try{tt.onPostCommitFiberRoot(wu,u)}catch{}return!0}finally{G.p=a,T.T=l,Ib(n,t)}}function $s(n,t,e){t=gt(e,t),t=or(n.stateNode,t,2),n=Me(n,t,2),n!==null&&(xu(n,2),Lt(n))}function Z(n,t,e){if(n.tag===3)$s(n,n,e);else for(;t!==null;){if(t.tag===3){$s(t,n,e);break}else if(t.tag===1){var l=t.stateNode;if(typeof t.type.getDerivedStateFromError=="function"||typeof l.componentDidCatch=="function"&&(Ue===null||!Ue.has(l))){n=gt(e,n),e=db(2),l=Me(t,e,2),l!==null&&(sb(e,l,t,n),xu(l,2),Lt(l));break}}t=t.return}}function No(n,t,e){var l=n.pingCache;if(l===null){l=n.pingCache=new Lp;var a=new Set;l.set(t,a)}else a=l.get(t),a===void 0&&(a=new Set,l.set(t,a));a.has(e)||(Cf=!0,a.add(e),n=Pp.bind(null,n,t,e),t.then(n,n))}function Pp(n,t,e){var l=n.pingCache;l!==null&&l.delete(t),n.pingedLanes|=n.suspendedLanes&e,n.warmLanes&=~e,W===n&&(Y&e)===e&&((cn===4||cn===3&&(Y&62914560)===Y&&300>nt()-xc)&&(q&2)===0?aa(n,0):$i|=e,ea===Y&&(ea=0)),Lt(n)}function Pb(n,t){t===0&&(t=G0()),n=hl(n,t),n!==null&&(xu(n,t),Lt(n))}function _p(n){var t=n.memoizedState,e=0;t!==null&&(e=t.retryLane),Pb(n,e)}function $p(n,t){var e=0;switch(n.tag){case 31:case 13:var l=n.stateNode,a=n.memoizedState;a!==null&&(e=a.retryLane);break;case 19:l=n.stateNode;break;case 22:l=n.stateNode._retryCache;break;default:throw Error(v(314))}l!==null&&l.delete(t),Pb(n,e)}function ny(n,t){return Qr(n,t)}var ua=null,Ml=null,Cr=!1,lc=!1,Ao=!1,Ae=0;function Lt(n){n!==Ml&&n.next===null&&(Ml===null?ua=Ml=n:Ml=Ml.next=n),lc=!0,Cr||(Cr=!0,ey())}function Tu(n,t){if(!Ao&&lc){Ao=!0;do for(var e=!1,l=ua;l!==null;){if(!t)if(n!==0){var a=l.pendingLanes;if(a===0)var u=0;else{var i=l.suspendedLanes,c=l.pingedLanes;u=(1<<31-et(42|n)+1)-1,u&=a&~(i&~c),u=u&201326741?u&201326741|1:u?u|2:0}u!==0&&(e=!0,n0(l,u))}else u=Y,u=cc(l,l===W?u:0,l.cancelPendingCommit!==null||l.timeoutHandle!==-1),(u&3)===0||vu(l,u)||(e=!0,n0(l,u));l=l.next}while(e);Ao=!1}}function ty(){_b()}function _b(){lc=Cr=!1;var n=0;Ae!==0&&dy()&&(n=Ae);for(var t=nt(),e=null,l=ua;l!==null;){var a=l.next,u=$b(l,t);u===0?(l.next=null,e===null?ua=a:e.next=a,a===null&&(Ml=e)):(e=l,(n!==0||(u&3)!==0)&&(lc=!0)),l=a}an!==0&&an!==5||Tu(n,!1),Ae!==0&&(Ae=0)}function $b(n,t){for(var e=n.suspendedLanes,l=n.pingedLanes,a=n.expirationTimes,u=n.pendingLanes&-62914561;0<u;){var i=31-et(u),c=1<<i,o=a[i];o===-1?((c&e)===0||(c&l)!==0)&&(a[i]=wg(c,t)):o<=t&&(n.expiredLanes|=c),u&=~c}if(t=W,e=Y,e=cc(n,n===t?e:0,n.cancelPendingCommit!==null||n.timeoutHandle!==-1),l=n.callbackNode,e===0||n===t&&(L===2||L===9)||n.cancelPendingCommit!==null)return l!==null&&l!==null&&eo(l),n.callbackNode=null,n.callbackPriority=0;if((e&3)===0||vu(n,e)){if(t=e&-e,t===n.callbackPriority)return t;switch(l!==null&&eo(l),Jr(e)){case 2:case 8:e=V0;break;case 32:e=Bi;break;case 268435456:e=X0;break;default:e=Bi}return l=nh.bind(null,n),e=Qr(e,l),n.callbackPriority=t,n.callbackNode=e,t}return l!==null&&l!==null&&eo(l),n.callbackPriority=2,n.callbackNode=null,2}function nh(n,t){if(an!==0&&an!==5)return n.callbackNode=null,n.callbackPriority=0,null;var e=n.callbackNode;if(Nc()&&n.callbackNode!==e)return null;var l=Y;return l=cc(n,n===W?l:0,n.cancelPendingCommit!==null||n.timeoutHandle!==-1),l===0?null:(Lb(n,l,t),$b(n,nt()),n.callbackNode!=null&&n.callbackNode===e?nh.bind(null,n):null)}function n0(n,t){if(Nc())return null;Lb(n,t,!0)}function ey(){by(function(){(q&6)!==0?Qr(j0,ty):_b()})}function Uf(){if(Ae===0){var n=il;n===0&&(n=Ku,Ku<<=1,(Ku&261888)===0&&(Ku=256)),Ae=n}return Ae}function t0(n){return n==null||typeof n=="symbol"||typeof n=="boolean"?null:typeof n=="function"?n:hi(n)}function ly(n,t,e,l,a){if(t==="submit"&&e&&e.stateNode===a){var u=t0((a[Kn]||null).action),i=l.submitter;i&&(t=(t=i[Kn]||null)?t0(t.formAction):i.getAttribute("formAction"),t!==null&&(u=t,i=null));var c=new rc("action","action",null,l,a);n.push({event:c,listeners:[{instance:null,listener:function(){if(l.defaultPrevented){if(Ae!==0){var o=new FormData(a,i);ir(e,{pending:!0,data:o,method:a.method,action:u},null,o)}}else typeof u=="function"&&(c.preventDefault(),o=new FormData(a,i),ir(e,{pending:!0,data:o,method:a.method,action:u},u,o))},currentTarget:a}]})}}for(oi=0;oi<Fo.length;oi++)ri=Fo[oi],e0=ri.toLowerCase(),l0=ri[0].toUpperCase()+ri.slice(1),Et(e0,"on"+l0);var ri,e0,l0,oi;Et(s1,"onAnimationEnd");Et(b1,"onAnimationIteration");Et(h1,"onAnimationStart");Et("dblclick","onDoubleClick");Et("focusin","onFocus");Et("focusout","onBlur");Et(hp,"onTransitionRun");Et(mp,"onTransitionStart");Et(gp,"onTransitionCancel");Et(m1,"onTransitionEnd");$l("onMouseEnter",["mouseout","mouseover"]);$l("onMouseLeave",["mouseout","mouseover"]);$l("onPointerEnter",["pointerout","pointerover"]);$l("onPointerLeave",["pointerout","pointerover"]);sl("onChange","change click focusin focusout input keydown keyup selectionchange".split(" "));sl("onSelect","focusout contextmenu dragend focusin keydown keyup mousedown mouseup selectionchange".split(" "));sl("onBeforeInput",["compositionend","keypress","textInput","paste"]);sl("onCompositionEnd","compositionend focusout keydown keypress keyup mousedown".split(" "));sl("onCompositionStart","compositionstart focusout keydown keypress keyup mousedown".split(" "));sl("onCompositionUpdate","compositionupdate focusout keydown keypress keyup mousedown".split(" "));var du="abort canplay canplaythrough durationchange emptied encrypted ended error loadeddata loadedmetadata loadstart pause play playing progress ratechange resize seeked seeking stalled suspend timeupdate volumechange waiting".split(" "),ay=new Set("beforetoggle cancel close invalid load scroll scrollend toggle".split(" ").concat(du));function th(n,t){t=(t&4)!==0;for(var e=0;e<n.length;e++){var l=n[e],a=l.event;l=l.listeners;n:{var u=void 0;if(t)for(var i=l.length-1;0<=i;i--){var c=l[i],o=c.instance,f=c.currentTarget;if(c=c.listener,o!==u&&a.isPropagationStopped())break n;u=c,a.currentTarget=f;try{u(a)}catch(s){ji(s)}a.currentTarget=null,u=o}else for(i=0;i<l.length;i++){if(c=l[i],o=c.instance,f=c.currentTarget,c=c.listener,o!==u&&a.isPropagationStopped())break n;u=c,a.currentTarget=f;try{u(a)}catch(s){ji(s)}a.currentTarget=null,u=o}}}}function D(n,t){var e=t[Pd];e===void 0&&(e=t[Pd]=new Set);var l=n+"__bubble";e.has(l)||(eh(t,n,2,!1),e.add(l))}function Eo(n,t,e){var l=0;t&&(l|=4),eh(e,n,l,t)}var fi="_reactListening"+Math.random().toString(36).slice(2);function Rf(n){if(!n[fi]){n[fi]=!0,K0.forEach(function(e){e!=="selectionchange"&&(ay.has(e)||Eo(e,!1,n),Eo(e,!0,n))});var t=n.nodeType===9?n:n.ownerDocument;t===null||t[fi]||(t[fi]=!0,Eo("selectionchange",!1,t))}}function eh(n,t,e,l){switch(Eh(t)){case 2:var a=Iy;break;case 8:a=Py;break;default:a=qf}e=a.bind(null,t,e,n),a=void 0,!Zo||t!=="touchstart"&&t!=="touchmove"&&t!=="wheel"||(a=!0),l?a!==void 0?n.addEventListener(t,e,{capture:!0,passive:a}):n.addEventListener(t,e,!0):a!==void 0?n.addEventListener(t,e,{passive:a}):n.addEventListener(t,e,!1)}function To(n,t,e,l,a){var u=l;if((t&1)===0&&(t&2)===0&&l!==null)n:for(;;){if(l===null)return;var i=l.tag;if(i===3||i===4){var c=l.stateNode.containerInfo;if(c===a)break;if(i===4)for(i=l.return;i!==null;){var o=i.tag;if((o===3||o===4)&&i.stateNode.containerInfo===a)return;i=i.return}for(;c!==null;){if(i=Ie(c),i===null)return;if(o=i.tag,o===5||o===6||o===26||o===27){l=u=i;continue n}c=c.parentNode}}l=l.return}t1(function(){var f=u,s=Wr(e),g=[];n:{var b=g1.get(n);if(b!==void 0){var m=rc,w=n;switch(n){case"keypress":if(gi(e)===0)break n;case"keydown":case"keyup":m=Qg;break;case"focusin":w="focus",m=oo;break;case"focusout":w="blur",m=oo;break;case"beforeblur":case"afterblur":m=oo;break;case"click":if(e.button===2)break n;case"auxclick":case"dblclick":case"mousedown":case"mousemove":case"mouseup":case"mouseout":case"mouseover":case"contextmenu":m=us;break;case"drag":case"dragend":case"dragenter":case"dragexit":case"dragleave":case"dragover":case"dragstart":case"drop":m=Ug;break;case"touchcancel":case"touchend":case"touchmove":case"touchstart":m=Fg;break;case s1:case b1:case h1:m=Bg;break;case m1:m=Pg;break;case"scroll":case"scrollend":m=Cg;break;case"wheel":m=$g;break;case"copy":case"cut":case"paste":m=jg;break;case"gotpointercapture":case"lostpointercapture":case"pointercancel":case"pointerdown":case"pointermove":case"pointerout":case"pointerover":case"pointerup":m=cs;break;case"submit":m=Kg;break;case"toggle":case"beforetoggle":m=tp}var x=(t&4)!==0,N=!x&&(n==="scroll"||n==="scrollend"),h=x?b!==null?b+"Capture":null:b;x=[];for(var d=f,p;d!==null;){var y=d;if(p=y.stateNode,y=y.tag,y!==5&&y!==26&&y!==27||p===null||h===null||(y=lu(d,h),y!=null&&x.push(su(d,y,p))),N)break;d=d.return}0<x.length&&(b=new m(b,w,null,e,s),g.push({event:b,listeners:x}))}}if((t&7)===0){n:{if(m=n==="mouseover"||n==="pointerover",b=n==="mouseout"||n==="pointerout",m&&e!==Qo&&(w=e.relatedTarget||e.fromElement)&&(Ie(w)||w[da]))break n;(b||m)&&(w=s.window===s?s:(m=s.ownerDocument)?m.defaultView||m.parentWindow:window,b?(m=e.relatedTarget||e.toElement,b=f,m=m?Ie(m):null,m!==null&&(N=yu(m),x=m.tag,m!==N||x!==5&&x!==27&&x!==6)&&(m=null)):(b=null,m=f),b!==m&&(x=us,y="onMouseLeave",h="onMouseEnter",d="mouse",(n==="pointerout"||n==="pointerover")&&(x=cs,y="onPointerLeave",h="onPointerEnter",d="pointer"),N=b==null?w:qa(b),p=m==null?w:qa(m),w=new x(y,d+"leave",b,e,s),w.target=N,w.relatedTarget=p,y=null,Ie(s)===f&&(x=new x(h,d+"enter",m,e,s),x.target=p,x.relatedTarget=N,y=x),N=y,x=b&&m?Uo(b,m,uy):null,b!==null&&a0(g,w,b,x,!1),m!==null&&N!==null&&a0(g,N,m,x,!0)))}n:{if(b=f?qa(f):window,m=b.nodeName&&b.nodeName.toLowerCase(),m==="select"||m==="input"&&b.type==="file")var z=ds;else if(fs(b))if(c1)z=dp;else{z=rp;var O=op}else m=b.nodeName,!m||m.toLowerCase()!=="input"||b.type!=="checkbox"&&b.type!=="radio"?f&&Kr(f.elementType)&&(z=ds):z=fp;if(z&&(z=z(n,f))){i1(g,z,e,s);break n}O&&O(n,b,f)}switch(O=f?qa(f):window,n){case"focusin":(fs(O)||O.contentEditable==="true")&&(Bl=O,Ko=f,Za=null);break;case"focusout":Za=Ko=Bl=null;break;case"mousedown":Wo=!0;break;case"contextmenu":case"mouseup":case"dragend":Wo=!1,ms(g,e,s);break;case"selectionchange":if(bp)break;case"keydown":case"keyup":ms(g,e,s)}var A;if(Pr)n:{switch(n){case"compositionstart":var E="onCompositionStart";break n;case"compositionend":E="onCompositionEnd";break n;case"compositionupdate":E="onCompositionUpdate";break n}E=void 0}else Dl?a1(n,e)&&(E="onCompositionEnd"):n==="keydown"&&e.keyCode===229&&(E="onCompositionStart");E&&(l1&&e.locale!=="ko"&&(Dl||E!=="onCompositionStart"?E==="onCompositionEnd"&&Dl&&(A=e1()):(xe=s,Fr="value"in xe?xe.value:xe.textContent,Dl=!0)),O=ac(f,E),0<O.length&&(E=new is(E,n,null,e,s),g.push({event:E,listeners:O}),A?E.data=A:(A=u1(e),A!==null&&(E.data=A)))),(A=lp?ap(n,e):up(n,e))&&(E=ac(f,"onBeforeInput"),0<E.length&&(O=new is("onBeforeInput","beforeinput",null,e,s),g.push({event:O,listeners:E}),O.data=A)),ly(g,n,f,e,s)}th(g,t)})}function su(n,t,e){return{instance:n,listener:t,currentTarget:e}}function ac(n,t){for(var e=t+"Capture",l=[];n!==null;){var a=n,u=a.stateNode;if(a=a.tag,a!==5&&a!==26&&a!==27||u===null||(a=lu(n,e),a!=null&&l.unshift(su(n,a,u)),a=lu(n,t),a!=null&&l.push(su(n,a,u))),n.tag===3)return l;n=n.return}return[]}function uy(n){if(n===null)return null;do n=n.return;while(n&&n.tag!==5&&n.tag!==27);return n||null}function a0(n,t,e,l,a){for(var u=t._reactName,i=[];e!==null&&e!==l;){var c=e,o=c.alternate,f=c.stateNode;if(c=c.tag,o!==null&&o===l)break;c!==5&&c!==26&&c!==27||f===null||(o=f,a?(f=lu(e,u),f!=null&&i.unshift(su(e,f,o))):a||(f=lu(e,u),f!=null&&i.push(su(e,f,o)))),e=e.return}i.length!==0&&n.push({event:t,listeners:i})}var iy=/\r\n?/g,cy=/\u0000|\uFFFD/g;function u0(n){return(typeof n=="string"?n:""+n).replace(iy,`
`).replace(cy,"")}function lh(n,t){return t=u0(t),u0(n)===t}function Q(n,t,e,l,a,u){switch(e){case"children":if(typeof l=="string")t==="body"||t==="textarea"&&l===""||na(n,l);else if(typeof l=="number"||typeof l=="bigint")t!=="body"&&na(n,""+l);else return;break;case"className":Iu(n,"class",l);break;case"tabIndex":Iu(n,"tabindex",l);break;case"dir":case"role":case"viewBox":case"width":case"height":Iu(n,e,l);break;case"style":n1(n,l,u);return;case"data":if(t!=="object"){Iu(n,"data",l);break}case"src":case"href":if(l===""&&(t!=="a"||e!=="href")){n.removeAttribute(e);break}if(l==null||typeof l=="function"||typeof l=="symbol"||typeof l=="boolean"){n.removeAttribute(e);break}l=hi(l),n.setAttribute(e,l);break;case"action":case"formAction":if(typeof l=="function"){n.setAttribute(e,"javascript:throw new Error('A React form was unexpectedly submitted. If you called form.submit() manually, consider using form.requestSubmit() instead. If you\\'re trying to use event.stopPropagation() in a submit event handler, consider also calling event.preventDefault().')");break}else typeof u=="function"&&(e==="formAction"?(t!=="input"&&Q(n,t,"name",a.name,a,null),Q(n,t,"formEncType",a.formEncType,a,null),Q(n,t,"formMethod",a.formMethod,a,null),Q(n,t,"formTarget",a.formTarget,a,null)):(Q(n,t,"encType",a.encType,a,null),Q(n,t,"method",a.method,a,null),Q(n,t,"target",a.target,a,null)));if(l==null||typeof l=="symbol"||typeof l=="boolean"){n.removeAttribute(e);break}l=hi(l),n.setAttribute(e,l);break;case"onClick":l!=null&&(n.onclick=Yt);return;case"onScroll":l!=null&&D("scroll",n);return;case"onScrollEnd":l!=null&&D("scrollend",n);return;case"dangerouslySetInnerHTML":if(l!=null){if(typeof l!="object"||!("__html"in l))throw Error(v(61));if(e=l.__html,e!=null){if(a.children!=null)throw Error(v(60));u?.__html!==e&&(n.innerHTML=e)}}break;case"multiple":n.multiple=l&&typeof l!="function"&&typeof l!="symbol";break;case"muted":n.muted=l&&typeof l!="function"&&typeof l!="symbol";break;case"suppressContentEditableWarning":case"suppressHydrationWarning":case"defaultValue":case"defaultChecked":case"innerHTML":case"ref":break;case"autoFocus":break;case"xlinkHref":if(l==null||typeof l=="function"||typeof l=="boolean"||typeof l=="symbol"){n.removeAttribute("xlink:href");break}e=hi(l),n.setAttributeNS("http://www.w3.org/1999/xlink","xlink:href",e);break;case"contentEditable":case"spellCheck":case"draggable":case"value":case"autoReverse":case"externalResourcesRequired":case"focusable":case"preserveAlpha":l!=null&&typeof l!="function"&&typeof l!="symbol"?n.setAttribute(e,l):n.removeAttribute(e);break;case"inert":case"allowFullScreen":case"async":case"autoPlay":case"controls":case"credentialless":case"default":case"defer":case"disabled":case"disablePictureInPicture":case"disableRemotePlayback":case"formNoValidate":case"hidden":case"loop":case"noModule":case"noValidate":case"open":case"playsInline":case"readOnly":case"required":case"reversed":case"scoped":case"seamless":case"itemScope":l&&typeof l!="function"&&typeof l!="symbol"?n.setAttribute(e,""):n.removeAttribute(e);break;case"capture":case"download":l===!0?n.setAttribute(e,""):l!==!1&&l!=null&&typeof l!="function"&&typeof l!="symbol"?n.setAttribute(e,l):n.removeAttribute(e);break;case"cols":case"rows":case"size":case"span":l!=null&&typeof l!="function"&&typeof l!="symbol"&&!isNaN(l)&&1<=l?n.setAttribute(e,l):n.removeAttribute(e);break;case"rowSpan":case"start":l==null||typeof l=="function"||typeof l=="symbol"||isNaN(l)?n.removeAttribute(e):n.setAttribute(e,l);break;case"popover":D("beforetoggle",n),D("toggle",n),bi(n,"popover",l);break;case"xlinkActuate":Jt(n,"http://www.w3.org/1999/xlink","xlink:actuate",l);break;case"xlinkArcrole":Jt(n,"http://www.w3.org/1999/xlink","xlink:arcrole",l);break;case"xlinkRole":Jt(n,"http://www.w3.org/1999/xlink","xlink:role",l);break;case"xlinkShow":Jt(n,"http://www.w3.org/1999/xlink","xlink:show",l);break;case"xlinkTitle":Jt(n,"http://www.w3.org/1999/xlink","xlink:title",l);break;case"xlinkType":Jt(n,"http://www.w3.org/1999/xlink","xlink:type",l);break;case"xmlBase":Jt(n,"http://www.w3.org/XML/1998/namespace","xml:base",l);break;case"xmlLang":Jt(n,"http://www.w3.org/XML/1998/namespace","xml:lang",l);break;case"xmlSpace":Jt(n,"http://www.w3.org/XML/1998/namespace","xml:space",l);break;case"is":bi(n,"is",l);break;case"innerText":case"textContent":return;default:if(!(2<e.length)||e[0]!=="o"&&e[0]!=="O"||e[1]!=="n"&&e[1]!=="N")e=Og.get(e)||e,bi(n,e,l);else return}V=!0}function Hr(n,t,e,l,a,u){switch(e){case"style":n1(n,l,u);return;case"dangerouslySetInnerHTML":if(l!=null){if(typeof l!="object"||!("__html"in l))throw Error(v(61));if(e=l.__html,e!=null){if(a.children!=null)throw Error(v(60));u?.__html!==e&&(n.innerHTML=e)}}break;case"children":if(typeof l=="string")na(n,l);else if(typeof l=="number"||typeof l=="bigint")na(n,""+l);else return;break;case"onScroll":l!=null&&D("scroll",n);return;case"onScrollEnd":l!=null&&D("scrollend",n);return;case"onClick":l!=null&&(n.onclick=Yt);return;case"suppressContentEditableWarning":case"suppressHydrationWarning":case"innerHTML":case"ref":return;case"innerText":case"textContent":return;default:if(!W0.hasOwnProperty(e))n:{if(e[0]==="o"&&e[1]==="n"&&(a=e.endsWith("Capture"),u=e.slice(2,a?e.length-7:void 0),t=n[Kn]||null,t=t!=null?t[e]:null,typeof t=="function"&&n.removeEventListener(u,t,a),typeof l=="function")){typeof t!="function"&&t!==null&&(e in n?n[e]=null:n.hasAttribute(e)&&n.removeAttribute(e)),n.addEventListener(u,l,a);break n}V=!0,e in n?n[e]=l:l===!0?n.setAttribute(e,""):bi(n,e,l)}return}V=!0}function An(n,t,e){switch(t){case"div":case"span":case"svg":case"path":case"a":case"g":case"p":case"li":break;case"img":D("error",n),D("load",n);var l=!1,a=!1,u;for(u in e)if(e.hasOwnProperty(u)){var i=e[u];if(i!=null)switch(u){case"src":l=!0;break;case"srcSet":a=!0;break;case"children":case"dangerouslySetInnerHTML":throw Error(v(137,t));default:Q(n,t,u,i,e,null)}}a&&Q(n,t,"srcSet",e.srcSet,e,null),l&&Q(n,t,"src",e.src,e,null);return;case"input":D("invalid",n);var c=u=i=a=null,o=null,f=null;for(l in e)if(e.hasOwnProperty(l)){var s=e[l];if(s!=null)switch(l){case"name":a=s;break;case"type":i=s;break;case"checked":o=s;break;case"defaultChecked":f=s;break;case"value":u=s;break;case"defaultValue":c=s;break;case"children":case"dangerouslySetInnerHTML":if(s!=null)throw Error(v(137,t));break;default:Q(n,t,l,s,e,null)}}P0(n,u,c,o,f,i,a,!1);return;case"select":D("invalid",n),l=i=u=null;for(a in e)if(e.hasOwnProperty(a)&&(c=e[a],c!=null))switch(a){case"value":u=c;break;case"defaultValue":i=c;break;case"multiple":l=c;default:Q(n,t,a,c,e,null)}t=u,e=i,n.multiple=!!l,t!=null?Ll(n,!!l,t,!1):e!=null&&Ll(n,!!l,e,!0);return;case"textarea":D("invalid",n),u=a=l=null;for(i in e)if(e.hasOwnProperty(i)&&(c=e[i],c!=null))switch(i){case"value":l=c;break;case"defaultValue":a=c;break;case"children":u=c;break;case"dangerouslySetInnerHTML":if(c!=null)throw Error(v(91));break;default:Q(n,t,i,c,e,null)}$0(n,l,a,u);return;case"option":for(o in e)e.hasOwnProperty(o)&&(l=e[o],l!=null)&&(o==="selected"?n.selected=l&&typeof l!="function"&&typeof l!="symbol":Q(n,t,o,l,e,null));return;case"dialog":D("beforetoggle",n),D("toggle",n),D("cancel",n),D("close",n);break;case"iframe":case"object":D("load",n);break;case"video":case"audio":for(l=0;l<du.length;l++)D(du[l],n);break;case"image":D("error",n),D("load",n);break;case"details":D("toggle",n);break;case"embed":case"source":case"link":D("error",n),D("load",n);case"area":case"base":case"br":case"col":case"hr":case"keygen":case"meta":case"param":case"track":case"wbr":case"menuitem":for(f in e)if(e.hasOwnProperty(f)&&(l=e[f],l!=null))switch(f){case"children":case"dangerouslySetInnerHTML":throw Error(v(137,t));default:Q(n,t,f,l,e,null)}return;default:if(Kr(t)){for(s in e)e.hasOwnProperty(s)&&(l=e[s],l!==void 0&&Hr(n,t,s,l,e,void 0));return}}for(c in e)e.hasOwnProperty(c)&&(l=e[c],l!=null&&Q(n,t,c,l,e,null))}var oy={};function ry(n,t,e,l){switch(t){case"div":case"span":case"svg":case"path":case"a":case"g":case"p":case"li":break;case"input":var a=null,u=null,i=null,c=null,o=null,f=null,s=null;for(m in e){var g=e[m];if(e.hasOwnProperty(m)&&g!=null)switch(m){case"checked":break;case"value":break;case"defaultValue":o=g;default:l.hasOwnProperty(m)||Q(n,t,m,null,l,g)}}for(var b in l){var m=l[b];if(g=e[b],l.hasOwnProperty(b)&&(m!=null||g!=null))switch(b){case"type":m!==g&&(V=!0),u=m;break;case"name":m!==g&&(V=!0),a=m;break;case"checked":m!==g&&(V=!0),f=m;break;case"defaultChecked":m!==g&&(V=!0),s=m;break;case"value":m!==g&&(V=!0),i=m;break;case"defaultValue":m!==g&&(V=!0),c=m;break;case"children":case"dangerouslySetInnerHTML":if(m!=null)throw Error(v(137,t));break;default:m!==g&&Q(n,t,b,m,l,g)}}Lo(n,i,c,o,f,s,u,a);return;case"select":m=i=c=b=null;for(u in e)if(o=e[u],e.hasOwnProperty(u)&&o!=null)switch(u){case"value":break;case"multiple":m=o;default:l.hasOwnProperty(u)||Q(n,t,u,null,l,o)}for(a in l)if(u=l[a],o=e[a],l.hasOwnProperty(a)&&(u!=null||o!=null))switch(a){case"value":u!==o&&(V=!0),b=u;break;case"defaultValue":u!==o&&(V=!0),c=u;break;case"multiple":u!==o&&(V=!0),i=u;default:u!==o&&Q(n,t,a,u,l,o)}t=c,e=i,l=m,b!=null?Ll(n,!!e,b,!1):!!l!=!!e&&(t!=null?Ll(n,!!e,t,!0):Ll(n,!!e,e?[]:"",!1));return;case"textarea":m=b=null;for(c in e)if(a=e[c],e.hasOwnProperty(c)&&a!=null&&!l.hasOwnProperty(c))switch(c){case"value":break;case"children":break;default:Q(n,t,c,null,l,a)}for(i in l)if(a=l[i],u=e[i],l.hasOwnProperty(i)&&(a!=null||u!=null))switch(i){case"value":a!==u&&(V=!0),b=a;break;case"defaultValue":a!==u&&(V=!0),m=a;break;case"children":break;case"dangerouslySetInnerHTML":if(a!=null)throw Error(v(91));break;default:a!==u&&Q(n,t,i,a,l,u)}_0(n,b,m);return;case"option":for(var w in e)b=e[w],e.hasOwnProperty(w)&&b!=null&&!l.hasOwnProperty(w)&&(w==="selected"?n.selected=!1:Q(n,t,w,null,l,b));for(o in l)b=l[o],m=e[o],l.hasOwnProperty(o)&&b!==m&&(b!=null||m!=null)&&(o==="selected"?(b!==m&&(V=!0),n.selected=b&&typeof b!="function"&&typeof b!="symbol"):Q(n,t,o,b,l,m));return;case"img":case"link":case"area":case"base":case"br":case"col":case"embed":case"hr":case"keygen":case"meta":case"param":case"source":case"track":case"wbr":case"menuitem":for(var x in e)b=e[x],e.hasOwnProperty(x)&&b!=null&&!l.hasOwnProperty(x)&&Q(n,t,x,null,l,b);for(f in l)if(b=l[f],m=e[f],l.hasOwnProperty(f)&&b!==m&&(b!=null||m!=null))switch(f){case"children":case"dangerouslySetInnerHTML":if(b!=null)throw Error(v(137,t));break;default:Q(n,t,f,b,l,m)}return;default:if(Kr(t)){for(var N in e)b=e[N],e.hasOwnProperty(N)&&b!==void 0&&!l.hasOwnProperty(N)&&Hr(n,t,N,void 0,l,b);for(s in l)b=l[s],m=e[s],!l.hasOwnProperty(s)||b===m||b===void 0&&m===void 0||Hr(n,t,s,b,l,m);return}}for(var h in e)b=e[h],e.hasOwnProperty(h)&&b!=null&&!l.hasOwnProperty(h)&&Q(n,t,h,null,l,b);for(g in l)b=l[g],m=e[g],!l.hasOwnProperty(g)||b===m||b==null&&m==null||Q(n,t,g,b,l,m)}function i0(n){switch(n){case"css":case"script":case"font":case"img":case"image":case"input":case"link":return!0;default:return!1}}function fy(){if(typeof performance.getEntriesByType=="function"){for(var n=0,t=0,e=performance.getEntriesByType("resource"),l=0;l<e.length;l++){var a=e[l],u=a.transferSize,i=a.initiatorType,c=a.duration;if(u&&c&&i0(i)){for(i=0,c=a.responseEnd,l+=1;l<e.length;l++){var o=e[l],f=o.startTime;if(f>c)break;var s=o.transferSize,g=o.initiatorType;s&&i0(g)&&(o=o.responseEnd,i+=s*(o<c?1:(c-f)/(o-f)))}if(--l,t+=8*(u+i)/(a.duration/1e3),n++,10<n)break}}if(0<n)return t/n/1e6}return navigator.connection&&(n=navigator.connection.downlink,typeof n=="number")?n:5}var Ur=null,Rr=null;function bu(n){return n.nodeType===9?n:n.ownerDocument}function c0(n){switch(n){case"http://www.w3.org/2000/svg":return 1;case"http://www.w3.org/1998/Math/MathML":return 2;default:return 0}}function ah(n,t){if(n===0)switch(t){case"svg":return 1;case"math":return 2;default:return 0}return n===1&&t==="foreignObject"?0:n}function uh(n,t,e,l){return e=bu(e).createElement(n),e[xn]=l,e[Kn]=t,An(e,n,t),yn(e),e}function Dr(n,t){return n==="textarea"||n==="noscript"||typeof t.children=="string"||typeof t.children=="number"||typeof t.children=="bigint"||typeof t.dangerouslySetInnerHTML=="object"&&t.dangerouslySetInnerHTML!==null&&t.dangerouslySetInnerHTML.__html!=null}var Oo=null;function dy(){var n=window.event;return n&&n.type==="popstate"?n===Oo?!1:(Oo=n,!0):(Oo=null,!1)}var Df=typeof setTimeout=="function"?setTimeout:void 0,sy=typeof clearTimeout=="function"?clearTimeout:void 0,o0=typeof Promise=="function"?Promise:void 0,r0=typeof requestAnimationFrame=="function"?requestAnimationFrame:Df,by=typeof queueMicrotask=="function"?queueMicrotask:typeof o0<"u"?function(n){return o0.resolve(null).then(n).catch(hy)}:Df;function hy(n){setTimeout(function(){throw n})}function ke(n){return n==="head"}function f0(n,t){var e=t,l=0;do{var a=e.nextSibling;if(n.removeChild(e),a&&a.nodeType===8)if(e=a.data,e==="/$"||e==="/&"){if(l===0){n.removeChild(a),fa(t);return}l--}else if(e==="$"||e==="$?"||e==="$~"||e==="$!"||e==="&")l++;else if(e==="html")Co(n.ownerDocument.documentElement);else if(e==="head"){e=n.ownerDocument.head,Co(e);for(var u=e.firstChild;u;){var i=u.nextSibling,c=u.nodeName;u[Su]||c==="SCRIPT"||c==="STYLE"||c==="LINK"&&u.rel.toLowerCase()==="stylesheet"||e.removeChild(u),u=i}}else e==="body"&&Co(n.ownerDocument.body);e=a}while(e);fa(t)}function d0(n,t){var e=n;n=0;do{var l=e.nextSibling;if(e.nodeType===1?t?(e._stashedDisplay=e.style.display,e.style.display="none"):(e.style.display=e._stashedDisplay||"",e.getAttribute("style")===""&&e.removeAttribute("style")):e.nodeType===3&&(t?(e._stashedText=e.nodeValue,e.nodeValue=""):e.nodeValue=e._stashedText||""),l&&l.nodeType===8)if(e=l.data,e==="/$"){if(n===0)break;n--}else e!=="$"&&e!=="$?"&&e!=="$~"&&e!=="$!"||n++;e=l}while(e)}function ih(n,t,e){if(t=CSS.escape(t)!==t?"r-"+btoa(t).replace(/=/g,""):t,n.style.viewTransitionName=t,e!=null&&(n.style.viewTransitionClass=e),e=getComputedStyle(n),e.display==="inline"){if(t=n.getClientRects(),t.length===1)var l=1;else for(var a=l=0;a<t.length;a++){var u=t[a];0<u.width&&0<u.height&&l++}l===1&&(n=n.style,n.display=t.length===1?"inline-block":"block",n.marginTop="-"+e.paddingTop,n.marginBottom="-"+e.paddingBottom)}}function ch(n,t){n=n.style,t=t.style;var e=t!=null?t.hasOwnProperty("viewTransitionName")?t.viewTransitionName:t.hasOwnProperty("view-transition-name")?t["view-transition-name"]:null:null;n.viewTransitionName=e==null||typeof e=="boolean"?"":(""+e).trim(),e=t!=null?t.hasOwnProperty("viewTransitionClass")?t.viewTransitionClass:t.hasOwnProperty("view-transition-class")?t["view-transition-class"]:null:null,n.viewTransitionClass=e==null||typeof e=="boolean"?"":(""+e).trim(),n.display==="inline-block"&&(t==null?n.display=n.margin="":(e=t.display,n.display=e==null||typeof e=="boolean"?"":e,e=t.margin,e!=null?n.margin=e:(e=t.hasOwnProperty("marginTop")?t.marginTop:t["margin-top"],n.marginTop=e==null||typeof e=="boolean"?"":e,t=t.hasOwnProperty("marginBottom")?t.marginBottom:t["margin-bottom"],n.marginBottom=t==null||typeof t=="boolean"?"":t)))}function oh(n,t,e){return e=e.ownerDocument.defaultView,{rect:n,abs:t.position==="absolute"||t.position==="fixed",clip:t.clipPath!=="none"||t.overflow!=="visible"||t.filter!=="none"||t.mask!=="none"||t.mask!=="none"||t.borderRadius!=="0px",view:0<=n.bottom&&0<=n.right&&n.top<=e.innerHeight&&n.left<=e.innerWidth}}function Br(n){var t=n.getBoundingClientRect(),e=getComputedStyle(n);return oh(t,e,n)}function my(n){var t=n.getBoundingClientRect();t=new DOMRect(t.x+2e4,t.y+2e4,t.width,t.height);var e=getComputedStyle(n);return oh(t,e,n)}function gy(n){return n.documentElement.clientHeight}function py(n){this.addEventListener("load",n),this.addEventListener("error",n)}function yy(n,t,e,l,a,u,i,c,o){var f=t.nodeType===9?t:t.ownerDocument;try{var s=f.startViewTransition({update:function(){var b=f.defaultView,m=b.navigation&&b.navigation.transition,w=f.fonts.status;l();var x=[];if(w==="loaded"&&(gy(f),f.fonts.status==="loading"&&x.push(f.fonts.ready)),w=x.length,n!==null)for(var N=n.suspenseyImages,h=0,d=0;d<N.length;d++){var p=N[d];if(!p.complete){var y=p.getBoundingClientRect();if(0<y.bottom&&0<y.right&&y.top<b.innerHeight&&y.left<b.innerWidth){if(h+=vh(p),h>Mi){x.length=w;break}p=new Promise(py.bind(p)),x.push(p)}}}if(0<x.length)return b=Promise.race([Promise.all(x),new Promise(function(z){return setTimeout(z,500)})]).then(a,a),(m?Promise.allSettled([m.finished,b]):b).then(u,u);if(a(),m)return m.finished.then(u,u);u()},types:e});f.__reactViewTransition=s;var g=[];return s.ready.then(function(){for(var b=f.documentElement.getAnimations({subtree:!0}),m=0;m<b.length;m++){var w=b[m],x=w.effect,N=x.pseudoElement;if(N!=null&&N.startsWith("::view-transition")){g.push(w),w=x.getKeyframes();for(var h=N=void 0,d=!0,p=0;p<w.length;p++){var y=w[p],z=y.width;if(N===void 0)N=z;else if(N!==z){d=!1;break}if(z=y.height,h===void 0)h=z;else if(h!==z){d=!1;break}delete y.width,delete y.height,y.transform==="none"&&delete y.transform}d&&N!==void 0&&h!==void 0&&(x.setKeyframes(w),d=getComputedStyle(x.target,x.pseudoElement),d.width!==N||d.height!==h)&&(d=w[0],d.width=N,d.height=h,d=w[w.length-1],d.width=N,d.height=h,x.setKeyframes(w))}}i()},function(b){f.__reactViewTransition===s&&(f.__reactViewTransition=null);try{typeof b=="object"&&b!==null&&b.name==="InvalidStateError"&&(b.message==="View transition was skipped because document visibility state is hidden."||b.message==="Skipping view transition because document visibility state has become hidden."||b.message==="Skipping view transition because viewport size changed."||b.message==="Transition was aborted because of invalid state")&&(b=null),b!==null&&o(b)}finally{l(),a(),i()}}),s.finished.finally(function(){for(var b=0;b<g.length;b++)g[b].cancel();f.__reactViewTransition===s&&(f.__reactViewTransition=null),c()}),s}catch{return l(),a(),i(),null}}function Pe(n,t){this._scope=document.documentElement,this._selector="::view-transition-"+n+"("+t+")"}Pe.prototype.animate=function(n,t){return t=typeof t=="number"?{duration:t}:F({},t),t.pseudoElement=this._selector,this._scope.animate(n,t)};Pe.prototype.getAnimations=function(){for(var n=this._scope,t=this._selector,e=n.getAnimations({subtree:!0}),l=[],a=0;a<e.length;a++){var u=e[a].effect;u!==null&&u.target===n&&u.pseudoElement===t&&l.push(e[a])}return l};Pe.prototype.getComputedStyle=function(){return getComputedStyle(this._scope,this._selector)};function rh(n){return{name:n,group:new Pe("group",n),imagePair:new Pe("image-pair",n),old:new Pe("old",n),new:new Pe("new",n)}}function ut(n){this._fragmentFiber=n,this._observers=this._eventListeners=null}ut.prototype.addEventListener=function(n,t,e){var l=null,a=null;if(!(e!=null&&typeof e!="boolean"&&(l=e.signal||null,l!==null&&l.aborted))){this._eventListeners===null&&(this._eventListeners=[]);var u=this._eventListeners;if(fh(u,n,t,e)===-1){var i=this,c=t;e!=null&&typeof e!="boolean"&&e.once===!0&&(c=function(o){i.removeEventListener(n,t,e),typeof t=="function"?t.call(this,o):t.handleEvent(o)}),l!==null&&(a=i.removeEventListener.bind(i,n,t,e),l.addEventListener("abort",a,{once:!0}),a=l.removeEventListener.bind(l,"abort",a)),l=ia(e),u.push({type:n,listener:t,optionsOrUseCapture:e,attachedListener:c,cleanup:a}),Jn(this._fragmentFiber.child,!1,wy,n,c,l)}this._eventListeners=u}};function wy(n,t,e,l){return hn(n).addEventListener(t,e,l),!1}ut.prototype.removeEventListener=function(n,t,e){var l=this._eventListeners;if(l!==null&&(t=fh(l,n,t,e),t!==-1)){var a=l[t];e=a.attachedListener;var u=a.cleanup;a=ia(a.optionsOrUseCapture),Jn(this._fragmentFiber.child,!1,vy,n,e,a),l.splice(t,1),u!==null&&u()}};function vy(n,t,e,l){return hn(n).removeEventListener(t,e,l),!1}function ia(n){return n!=null&&typeof n!="boolean"&&(n.once===!0||n.signal instanceof AbortSignal)?{capture:n.capture,passive:n.passive}:n}function s0(n){return n==null?"c=0":typeof n=="boolean"?"c="+(n?"1":"0"):"c="+(n.capture?"1":"0")}function fh(n,t,e,l){if(n.length===0)return-1;l=s0(l);for(var a=0;a<n.length;a++){var u=n[a];if(u.type===t&&u.listener===e&&s0(u.optionsOrUseCapture)===l)return a}return-1}ut.prototype.dispatchEvent=function(n){var t=dl(this._fragmentFiber);if(t===null)return!0;t=hn(t);var e=this._eventListeners;if(e!==null&&0<e.length||!n.bubbles){var l=t.nodeType===9?t.createComment(""):document.createTextNode("");if(e)for(var a=0;a<e.length;a++){var u=e[a];l.addEventListener(u.type,u.attachedListener,ia(u.optionsOrUseCapture))}if(t.appendChild(l),n=l.dispatchEvent(n),e)for(a=0;a<e.length;a++)u=e[a],l.removeEventListener(u.type,u.attachedListener,ia(u.optionsOrUseCapture));return t.removeChild(l),n}return t.dispatchEvent(n)};ut.prototype.focus=function(n){Jn(this._fragmentFiber.child,!0,dh,n,void 0,void 0)};function dh(n,t){return n.tag===6?!1:(n=hn(n),Uy(n,t))}ut.prototype.focusLast=function(n){var t=[];Jn(this._fragmentFiber.child,!0,Bf,t,void 0,void 0);for(var e=t.length-1;0<=e&&!dh(t[e],n);e--);};function Bf(n,t){return t.push(n),!1}ut.prototype.blur=function(){var n=dl(this._fragmentFiber);n!==null&&(n=hn(n),n=bu(n).activeElement,n!==null&&Jn(this._fragmentFiber.child,!1,xy,n,void 0,void 0))};function xy(n,t){return n.tag===6?!1:(n=hn(n),n===t||n.contains(t)?(t.blur(),!0):!1)}ut.prototype.observeUsing=function(n){this._observers===null&&(this._observers=new Set),this._observers.add(n),Jn(this._fragmentFiber.child,!1,Sy,n,void 0,void 0)};function Sy(n,t){return n.tag===6||(n=hn(n),t.observe(n)),!1}ut.prototype.unobserveUsing=function(n){var t=this._observers;if(t!==null&&t.has(n)){t.delete(n),Jn(this._fragmentFiber.child,!1,zy,n,void 0,void 0);for(var e=t=0;e<Nt.length;e++){var l=Nt[e];l.fragmentInstance===this&&l.observer===n?n.unobserve(l.instance):Nt[t++]=l}Nt.length=t}};function zy(n,t){return n.tag===6||(n=hn(n),t.unobserve(n)),!1}var Nt=[],Mo=!1;function Ny(n,t,e){Nt.push({fragmentInstance:n,observer:t,instance:e}),Mo||(Mo=!0,Ry(function(){Mo=!1;var l=Nt;Nt=[];for(var a=0;a<l.length;a++){var u=l[a];u.observer.unobserve(u.instance)}}))}ut.prototype.getClientRects=function(){var n=[];return Jn(this._fragmentFiber.child,!1,Ay,n,void 0,void 0),n};function Ay(n,t){if(n.tag===6){n=n.stateNode;var e=n.ownerDocument.createRange();e.selectNodeContents(n),t.push.apply(t,e.getClientRects())}else n=hn(n),t.push.apply(t,n.getClientRects());return!1}ut.prototype.getRootNode=function(n){var t=dl(this._fragmentFiber);return t===null?this:hn(t).getRootNode(n)};ut.prototype.compareDocumentPosition=function(n){var t=dl(this._fragmentFiber);if(t===null)return Node.DOCUMENT_POSITION_DISCONNECTED;var e=[];Jn(this._fragmentFiber.child,!1,Bf,e,void 0,void 0);var l=hn(t);if(e.length===0){if(e=l,Zd(this._fragmentFiber)){n:{for(t=this._fragmentFiber.return;t!==null;){if(t.tag===4){t=t.stateNode.containerInfo;break n}if(t.tag===3||t.tag===5||t.tag===27)break;t=t.return}t=null}t!=null&&(e=t)}t=this._fragmentFiber;var a=l=e.compareDocumentPosition(n);return e===n?a=Node.DOCUMENT_POSITION_CONTAINS:l&Node.DOCUMENT_POSITION_CONTAINED_BY&&(e=R0(t)[1],e===null?a=Node.DOCUMENT_POSITION_PRECEDING:(n=hn(e).compareDocumentPosition(n),a=n===0||n&Node.DOCUMENT_POSITION_FOLLOWING?Node.DOCUMENT_POSITION_FOLLOWING:Node.DOCUMENT_POSITION_PRECEDING)),a|=Node.DOCUMENT_POSITION_IMPLEMENTATION_SPECIFIC}t=hn(e[0]),a=hn(e[e.length-1]);var u=Zd(this._fragmentFiber)?t.parentElement:l;if(u==null)return Node.DOCUMENT_POSITION_DISCONNECTED;l=u.compareDocumentPosition(t)&Node.DOCUMENT_POSITION_CONTAINED_BY,u=u.compareDocumentPosition(a)&Node.DOCUMENT_POSITION_CONTAINED_BY;var i=t.compareDocumentPosition(n),c=a.compareDocumentPosition(n),o=i&Node.DOCUMENT_POSITION_CONTAINED_BY||c&Node.DOCUMENT_POSITION_CONTAINED_BY;return c=l&&u&&i&Node.DOCUMENT_POSITION_FOLLOWING&&c&Node.DOCUMENT_POSITION_PRECEDING,t=l&&t===n||u&&a===n||o||c?Node.DOCUMENT_POSITION_CONTAINED_BY:!l&&t===n||!u&&a===n?Node.DOCUMENT_POSITION_IMPLEMENTATION_SPECIFIC:i,t&Node.DOCUMENT_POSITION_DISCONNECTED||t&Node.DOCUMENT_POSITION_IMPLEMENTATION_SPECIFIC||Ey(t,this._fragmentFiber,e[0],e[e.length-1],n)?t:Node.DOCUMENT_POSITION_IMPLEMENTATION_SPECIFIC};function Ey(n,t,e,l,a){var u=Ie(a);if(n&Node.DOCUMENT_POSITION_CONTAINED_BY){if(e=!!u)n:{for(;u!==null;){if(u.tag===7&&(u===t||u.alternate===t)){e=!0;break n}u=u.return}e=!1}return e}if(n&Node.DOCUMENT_POSITION_CONTAINS){if(u===null)return u=a.ownerDocument,a===u||a===u.documentElement||a===u.body;n:{for(u=t,t=dl(t);u!==null;){if(!(u.tag!==5&&u.tag!==3&&u.tag!==27||u!==t&&u.alternate!==t)){u=!0;break n}u=u.return}u=!1}return u}return n&Node.DOCUMENT_POSITION_PRECEDING?((t=!!u)&&!(t=u===e)&&(t=Uo(e,u,Jd),t===null?t=!1:(Jn(t,!0,eg,u,e),u=Cl,Cl=null,t=u!==null)),t):n&Node.DOCUMENT_POSITION_FOLLOWING?((t=!!u)&&!(t=u===l)&&(t=Uo(l,u,Jd),t===null?t=!1:(Jn(t,!0,lg,u,l),u=Cl,Ho=Cl=null,t=u!==null)),t):!1}function b0(n,t){var e=n.ownerDocument.createRange();e.selectNodeContents(n),n=e.getBoundingClientRect(),window.scrollTo(window.scrollX+n.left,t?window.scrollY+n.top:window.scrollY+n.bottom-window.innerHeight)}ut.prototype.scrollIntoView=function(n){if(typeof n=="object")throw Error(v(566));var t=[];Jn(this._fragmentFiber.child,!1,Bf,t,void 0,void 0);var e=n!==!1;if(t.length===0){var l=R0(this._fragmentFiber);if(l=e?l[1]||l[0]||dl(this._fragmentFiber):l[0]||l[1],l===null)return;if(l.tag===6){n=hn(l),b0(n,e);return}if(l=hn(l),l.nodeType!==9){if(l.nodeType===11){e="host"in l?l.host:null,e!==null&&e.scrollIntoView(n);return}l.scrollIntoView(n)}}for(l=e?t.length-1:0;l!==(e?-1:t.length);){var a=t[l];a.tag===6?(a=hn(a),b0(a,e)):hn(a).scrollIntoView(n),l+=e?-1:1}};function Ty(n,t){return n=hn(n),sh(n,t),!1}function sh(n,t){n.reactFragments==null&&(n.reactFragments=new Set),n.reactFragments.add(t)}function bh(n,t){var e=t._eventListeners;if(e!==null)for(var l=0;l<e.length;l++){var a=e[l];n.addEventListener(a.type,a.attachedListener,ia(a.optionsOrUseCapture))}n.nodeType!==3&&(e=t._observers,e!==null&&e.forEach(function(u){for(var i=0,c=0;c<Nt.length;c++){var o=Nt[c];(o.fragmentInstance!==t||o.observer!==u||o.instance!==n)&&(Nt[i++]=o)}Nt.length=i,u.observe(n)}),sh(n,t))}function Oy(n,t){var e=t._eventListeners;if(e!==null)for(var l=0;l<e.length;l++){var a=e[l];n.removeEventListener(a.type,a.attachedListener,ia(a.optionsOrUseCapture))}n.nodeType!==3&&(e=t._observers,e!==null&&e.forEach(function(u){typeof u.rootMargin=="string"?Ny(t,u,n):u.unobserve(n)}),n.reactFragments!=null&&n.reactFragments.delete(t))}function Yr(n){var t=n.firstChild;for(t&&t.nodeType===10&&(t=t.nextSibling);t;){var e=t;switch(t=t.nextSibling,e.nodeName){case"HTML":case"HEAD":case"BODY":Yr(e),oc(e);continue;case"SCRIPT":case"STYLE":continue;case"LINK":if(e.rel.toLowerCase()==="stylesheet")continue}n.removeChild(e)}}function My(n,t,e,l){for(;n.nodeType===1;){var a=e;if(n.nodeName.toLowerCase()!==t.toLowerCase()){if(!l&&(n.nodeName!=="INPUT"||n.type!=="hidden"))break}else if(l){if(!n[Su])switch(t){case"meta":if(!n.hasAttribute("itemprop"))break;return n;case"link":if(u=n.getAttribute("rel"),u==="stylesheet"&&n.hasAttribute("data-precedence"))break;if(u!==a.rel||n.getAttribute("href")!==(a.href==null||a.href===""?null:a.href)||n.getAttribute("crossorigin")!==(a.crossOrigin==null?null:a.crossOrigin)||n.getAttribute("title")!==(a.title==null?null:a.title))break;return n;case"style":if(n.hasAttribute("data-precedence"))break;return n;case"script":if(u=n.getAttribute("src"),(u!==(a.src==null?null:a.src)||n.getAttribute("type")!==(a.type==null?null:a.type)||n.getAttribute("crossorigin")!==(a.crossOrigin==null?null:a.crossOrigin))&&u&&n.hasAttribute("async")&&!n.hasAttribute("itemprop"))break;return n;default:return n}}else if(t==="input"&&n.type==="hidden"){var u=a.name==null?null:""+a.name;if(a.type==="hidden"&&n.getAttribute("name")===u)return n}else return n;if(n=yt(n.nextSibling),n===null)break}return null}function Cy(n,t,e){if(t==="")return null;for(;n.nodeType!==3;)if((n.nodeType!==1||n.nodeName!=="INPUT"||n.type!=="hidden")&&!e||(n=yt(n.nextSibling),n===null))return null;return n}function hh(n,t){for(;n.nodeType!==8;)if((n.nodeType!==1||n.nodeName!=="INPUT"||n.type!=="hidden")&&!t||(n=yt(n.nextSibling),n===null))return null;return n}function jr(n){return n.data==="$?"||n.data==="$~"}function Yf(n){return n.data==="$!"||n.data==="$?"&&n.ownerDocument.readyState!=="loading"}function Hy(n,t){var e=n.ownerDocument;if(n.data==="$~")n._reactRetry=t;else if(n.data!=="$?"||e.readyState!=="loading")t();else{var l=function(){t(),e.removeEventListener("DOMContentLoaded",l)};e.addEventListener("DOMContentLoaded",l),n._reactRetry=l}}function yt(n){for(;n!=null;n=n.nextSibling){var t=n.nodeType;if(t===1||t===3)break;if(t===8){if(t=n.data,t==="$"||t==="$!"||t==="$?"||t==="$~"||t==="&"||t==="F!"||t==="F")break;if(t==="/$"||t==="/&")return null}}return n}var Vr=null;function h0(n){n=n.nextSibling;for(var t=0;n;){if(n.nodeType===8){var e=n.data;if(e==="/$"||e==="/&"){if(t===0)return yt(n.nextSibling);t--}else e!=="$"&&e!=="$!"&&e!=="$?"&&e!=="$~"&&e!=="&"||t++}n=n.nextSibling}return null}function m0(n){n=n.previousSibling;for(var t=0;n;){if(n.nodeType===8){var e=n.data;if(e==="$"||e==="$!"||e==="$?"||e==="$~"||e==="&"){if(t===0)return n;t--}else e!=="/$"&&e!=="/&"||t++}n=n.previousSibling}return null}function Uy(n,t){function e(){l=!0}if(n.ownerDocument.activeElement===n)return!0;var l=!1;try{n.ownerDocument.addEventListener("focus",e,!0),(n.focus||HTMLElement.prototype.focus).call(n,t)}finally{n.ownerDocument.removeEventListener("focus",e,!0)}return l}function Ry(n){r0(function(){r0(function(t){return n(t)})})}function mh(n,t,e){switch(t=bu(e),n){case"html":if(n=t.documentElement,!n)throw Error(v(452));return n;case"head":if(n=t.head,!n)throw Error(v(453));return n;case"body":if(n=t.body,!n)throw Error(v(454));return n;default:throw Error(v(451))}}function gh(n,t,e){for(var l in e){var a=e[l];e.hasOwnProperty(l)&&a!=null&&Q(n,t,l,null,oy,a)}e.dangerouslySetInnerHTML!=null&&(n.textContent=""),n.onclick===Yt&&(n.onclick=null),oc(n)}function Co(n){for(var t=n.attributes;t.length;)n.removeAttributeNode(t[0]);oc(n)}var wt=new Map,g0=new Set;function hu(n){if(typeof n.getRootNode=="function"){var t=n.getRootNode();if(t.nodeType===9||t.nodeType===11)return t}return n.nodeType===9?n:n.ownerDocument}var ie=G.d;G.d={f:Dy,r:By,D:Yy,C:jy,L:Vy,m:Xy,X:Gy,S:qy,M:ky};function Dy(){var n=ie.f(),t=Sc();return n||t}function By(n){var t=sa(n);t!==null&&t.tag===5&&t.type==="form"?nb(t):ie.r(n)}var ga=typeof document>"u"?null:document;function ph(n,t,e){var l=ga;if(l&&typeof t=="string"&&t){var a=mt(t);a='link[rel="'+n+'"][href="'+a+'"]',typeof e=="string"&&(a+='[crossorigin="'+e+'"]'),g0.has(a)||(g0.add(a),n={rel:n,crossOrigin:e,href:t},l.querySelector(a)===null&&(t=l.createElement("link"),An(t,"link",n),yn(t),l.head.appendChild(t)))}}function Yy(n){ie.D(n),ph("dns-prefetch",n,null)}function jy(n,t){ie.C(n,t),ph("preconnect",n,t)}function Vy(n,t,e){ie.L(n,t,e);var l=ga;if(l&&n&&t){var a='link[rel="preload"][as="'+mt(t)+'"]';t==="image"&&e&&e.imageSrcSet?(a+='[imagesrcset="'+mt(e.imageSrcSet)+'"]',typeof e.imageSizes=="string"&&(a+='[imagesizes="'+mt(e.imageSizes)+'"]')):a+='[href="'+mt(n)+'"]';var u=a;switch(t){case"style":u=ca(n);break;case"script":u=pa(n)}if(!(wt.has(u)||(n=F({rel:"preload",href:t==="image"&&e&&e.imageSrcSet?void 0:n,as:t},e),wt.set(u,n),l.querySelector(a)!==null||t==="style"&&l.querySelector(Ou(u))||t==="script"&&l.querySelector(Mu(u))))){var i=l.createElement("link");An(i,"link",n),t==="style"&&(i[Yi]=!0,i.onload=i.onerror=function(){J0(i)}),yn(i),l.head.appendChild(i)}}}function Xy(n,t){ie.m(n,t);var e=ga;if(e&&n){var l=t&&typeof t.as=="string"?t.as:"script",a='link[rel="modulepreload"][as="'+mt(l)+'"][href="'+mt(n)+'"]',u=a;switch(l){case"audioworklet":case"paintworklet":case"serviceworker":case"sharedworker":case"worker":case"script":u=pa(n)}if(!wt.has(u)&&(n=F({rel:"modulepreload",href:n},t),wt.set(u,n),e.querySelector(a)===null)){switch(l){case"audioworklet":case"paintworklet":case"serviceworker":case"sharedworker":case"worker":case"script":if(e.querySelector(Mu(u)))return}l=e.createElement("link"),An(l,"link",n),yn(l),e.head.appendChild(l)}}}function qy(n,t,e){ie.S(n,t,e);var l=ga;if(l&&n){var a=kl(l).hoistableStyles,u=ca(n);t=t||"default";var i=a.get(u);if(!i){var c={loading:0,preload:null};if(i=l.querySelector(Ou(u)))c.loading=5;else{n=F({rel:"stylesheet",href:n,"data-precedence":t},e),(e=wt.get(u))&&jf(n,e);var o=i=l.createElement("link");yn(o),An(o,"link",n),o._p=new Promise(function(f,s){o.onload=f,o.onerror=s}),o.addEventListener("load",function(){c.loading|=1}),o.addEventListener("error",function(){c.loading|=2}),c.loading|=4,Ti(i,t,l)}i={type:"stylesheet",instance:i,count:1,state:c},a.set(u,i)}}}function Gy(n,t){ie.X(n,t);var e=ga;if(e&&n){var l=kl(e).hoistableScripts,a=pa(n),u=l.get(a);u||(u=e.querySelector(Mu(a)),u||(n=F({src:n,async:!0},t),(t=wt.get(a))&&Vf(n,t),u=e.createElement("script"),yn(u),An(u,"link",n),e.head.appendChild(u)),u={type:"script",instance:u,count:1,state:null},l.set(a,u))}}function ky(n,t){ie.M(n,t);var e=ga;if(e&&n){var l=kl(e).hoistableScripts,a=pa(n),u=l.get(a);u||(u=e.querySelector(Mu(a)),u||(n=F({src:n,async:!0,type:"module"},t),(t=wt.get(a))&&Vf(n,t),u=e.createElement("script"),yn(u),An(u,"link",n),e.head.appendChild(u)),u={type:"script",instance:u,count:1,state:null},l.set(a,u))}}function p0(n,t,e,l){var a=(a=Ee.current)?hu(a):null;if(!a)throw Error(v(446));switch(n){case"meta":case"title":return null;case"style":return typeof e.precedence=="string"&&typeof e.href=="string"?(e=ca(e.href),t=kl(a).hoistableStyles,l=t.get(e),l||(l={type:"style",instance:null,count:0,state:null},t.set(e,l)),l):{type:"void",instance:null,count:0,state:null};case"link":if(e.rel==="stylesheet"&&typeof e.href=="string"&&typeof e.precedence=="string"){n=ca(e.href);var u=kl(a).hoistableStyles,i=u.get(n);if(i||(a=a.ownerDocument||a,i={type:"stylesheet",instance:null,count:0,state:{loading:0,preload:null}},u.set(n,i),(u=a.querySelector(Ou(n)))?u._p||(i.instance=u,i.state.loading=5):(u=wt.get(n),u||(u={rel:"preload",as:"style",href:e.href,crossOrigin:e.crossOrigin,integrity:e.integrity,media:e.media,hrefLang:e.hrefLang,referrerPolicy:e.referrerPolicy},wt.set(n,u)),Ly(a,n,u,i.state))),t&&l===null)throw Error(v(528,""));return i}if(t&&l!==null)throw Error(v(529,""));return null;case"script":return t=e.async,e=e.src,typeof e=="string"&&t&&typeof t!="function"&&typeof t!="symbol"?(e=pa(e),t=kl(a).hoistableScripts,l=t.get(e),l||(l={type:"script",instance:null,count:0,state:null},t.set(e,l)),l):{type:"void",instance:null,count:0,state:null};default:throw Error(v(444,n))}}function ca(n){return'href="'+mt(n)+'"'}function Ou(n){return'link[rel="stylesheet"]['+n+"]"}function yh(n){return F({},n,{"data-precedence":n.precedence,precedence:null})}function Ly(n,t,e,l){if(t=n.querySelector('link[rel="preload"][as="style"]['+t+"]")){if(t[Yi]!==!0){l.loading=1;return}}else t=n.createElement("link"),t[Yi]=!0,t.onload=t.onerror=J0.bind(null,t),An(t,"link",e),yn(t),n.head.appendChild(t);l.preload=t,t.addEventListener("load",function(){return l.loading|=1}),t.addEventListener("error",function(){return l.loading|=2})}function pa(n){return'[src="'+mt(n)+'"]'}function Mu(n){return"script[async]"+n}function y0(n,t,e){if(t.count++,t.instance===null)switch(t.type){case"style":var l=n.querySelector('style[data-href~="'+mt(e.href)+'"]');if(l)return t.instance=l,yn(l),l;var a=F({},e,{"data-href":e.href,"data-precedence":e.precedence,href:null,precedence:null});return l=(n.ownerDocument||n).createElement("style"),yn(l),An(l,"style",a),Ti(l,e.precedence,n),t.instance=l;case"stylesheet":a=ca(e.href);var u=n.querySelector(Ou(a));if(u)return t.state.loading|=4,t.instance=u,yn(u),u;l=yh(e),(a=wt.get(a))&&jf(l,a),u=(n.ownerDocument||n).createElement("link"),yn(u);var i=u;return i._p=new Promise(function(c,o){i.onload=c,i.onerror=o}),An(u,"link",l),t.state.loading|=4,Ti(u,e.precedence,n),t.instance=u;case"script":return u=pa(e.src),(a=n.querySelector(Mu(u)))?(t.instance=a,yn(a),a):(l=e,(a=wt.get(u))&&(l=F({},e),Vf(l,a)),n=n.ownerDocument||n,a=n.createElement("script"),yn(a),An(a,"link",l),n.head.appendChild(a),t.instance=a);case"void":return null;default:throw Error(v(443,t.type))}else t.type==="stylesheet"&&(t.state.loading&4)===0&&(l=t.instance,t.state.loading|=4,Ti(l,e.precedence,n));return t.instance}function Ti(n,t,e){for(var l=e.querySelectorAll('link[rel="stylesheet"][data-precedence],style[data-precedence]'),a=l.length?l[l.length-1]:null,u=a,i=0;i<l.length;i++){var c=l[i];if(c.dataset.precedence===t)u=c;else if(u!==a)break}u?u.parentNode.insertBefore(n,u.nextSibling):(t=e.nodeType===9?e.head:e,t.insertBefore(n,t.firstChild))}function jf(n,t){n.crossOrigin==null&&(n.crossOrigin=t.crossOrigin),n.referrerPolicy==null&&(n.referrerPolicy=t.referrerPolicy),n.title==null&&(n.title=t.title)}function Vf(n,t){n.crossOrigin==null&&(n.crossOrigin=t.crossOrigin),n.referrerPolicy==null&&(n.referrerPolicy=t.referrerPolicy),n.integrity==null&&(n.integrity=t.integrity)}var Oi=null;function w0(n,t,e){if(Oi===null){var l=new Map,a=Oi=new Map;a.set(e,l)}else a=Oi,l=a.get(e),l||(l=new Map,a.set(e,l));if(l.has(n))return l;for(l.set(n,null),e=e.getElementsByTagName(n),a=0;a<e.length;a++){var u=e[a];if(!(u[Su]||u[xn]||n==="link"&&u.getAttribute("rel")==="stylesheet")&&u.namespaceURI!=="http://www.w3.org/2000/svg"){var i=u.getAttribute(t)||"";i=n+i;var c=l.get(i);c?c.push(u):l.set(i,[u])}}return l}function Xr(n,t,e){n=n.ownerDocument||n,n.head.insertBefore(e,t==="title"?n.querySelector("head > title"):null)}function Qy(n,t,e){if(e===1||t.itemProp!=null)return!1;switch(n){case"meta":case"title":return!0;case"style":if(typeof t.precedence!="string"||typeof t.href!="string"||t.href==="")break;return!0;case"link":if(typeof t.rel!="string"||typeof t.href!="string"||t.href===""||t.onLoad||t.onError)break;return t.rel==="stylesheet"?(n=t.disabled,typeof t.precedence=="string"&&n==null):!0;case"script":if(t.async&&typeof t.async!="function"&&typeof t.async!="symbol"&&!t.onLoad&&!t.onError&&t.src&&typeof t.src=="string")return!0}return!1}function v0(n,t){return n==="img"&&t.src!=null&&t.src!==""&&t.onLoad==null&&t.loading!=="lazy"}function wh(n){return!(n.type==="stylesheet"&&(n.state.loading&3)===0)}function vh(n){return(n.width||100)*(n.height||100)*(typeof devicePixelRatio=="number"?devicePixelRatio:1)*.25}function x0(n,t){typeof t.decode=="function"&&(n.imgCount++,t.complete||(n.imgBytes+=vh(t),n.suspenseyImages.push(t)),n=Ky.bind(n),t.decode().then(n,n))}function Zy(n,t,e,l){if(e.type==="stylesheet"&&(typeof l.media!="string"||matchMedia(l.media).matches!==!1)&&(e.state.loading&4)===0){if(e.instance===null){var a=ca(l.href),u=t.querySelector(Ou(a));if(u){t=u._p,t!==null&&typeof t=="object"&&typeof t.then=="function"&&(n.count++,n=mu.bind(n),t.then(n,n)),e.state.loading|=4,e.instance=u,yn(u);return}u=t.ownerDocument||t,l=yh(l),(a=wt.get(a))&&jf(l,a),u=u.createElement("link"),yn(u);var i=u;i._p=new Promise(function(c,o){i.onload=c,i.onerror=o}),An(u,"link",l),e.instance=u}n.stylesheets===null&&(n.stylesheets=new Map),n.stylesheets.set(e,t),(t=e.state.preload)&&(e.state.loading&3)===0&&(n.count++,e=mu.bind(n),t.addEventListener("load",e),t.addEventListener("error",e))}}var Mi=0;function Jy(n,t){return n.stylesheets&&n.count===0&&Ci(n,n.stylesheets),0<n.count||0<n.imgCount?function(e){var l=setTimeout(function(){if(n.stylesheets&&Ci(n,n.stylesheets),n.unsuspend){var u=n.unsuspend;n.unsuspend=null,u()}},6e4+t);0<n.imgBytes&&Mi===0&&(Mi=62500*fy());var a=setTimeout(function(){if(n.waitingForImages=!1,n.count===0&&(n.stylesheets&&Ci(n,n.stylesheets),n.unsuspend)){var u=n.unsuspend;n.unsuspend=null,u()}},(n.imgBytes>Mi?50:800)+t);return n.unsuspend=e,function(){n.unsuspend=null,clearTimeout(l),clearTimeout(a)}}:null}function xh(n){if(n.count===0&&(n.imgCount===0||!n.waitingForImages)){if(n.stylesheets)Ci(n,n.stylesheets);else if(n.unsuspend){var t=n.unsuspend;n.unsuspend=null,t()}}}function mu(){this.count--,xh(this)}function Ky(){this.imgCount--,xh(this)}var uc=null;function Ci(n,t){n.stylesheets=null,n.unsuspend!==null&&(n.count++,uc=new Map,t.forEach(Wy,n),uc=null,mu.call(n))}function Wy(n,t){if(!(t.state.loading&4)){var e=uc.get(n);if(e)var l=e.get(null);else{e=new Map,uc.set(n,e);for(var a=n.querySelectorAll("link[data-precedence],style[data-precedence]"),u=0;u<a.length;u++){var i=a[u];(i.nodeName==="LINK"||i.getAttribute("media")!=="not all")&&(e.set(i.dataset.precedence,i),l=i)}l&&e.set(null,l)}a=t.instance,i=a.getAttribute("data-precedence"),u=e.get(i)||l,u===l&&e.set(null,a),e.set(i,a),this.count++,l=mu.bind(this),a.addEventListener("load",l),a.addEventListener("error",l),u?u.parentNode.insertBefore(a,u.nextSibling):(n=n.nodeType===9?n.head:n,n.insertBefore(a,n.firstChild)),t.state.loading|=4}}var oa={$$typeof:Bt,Provider:null,Consumer:null,_currentValue:_e,_currentValue2:_e,_threadCount:0};function Fy(n,t,e,l,a,u,i,c,o){this.tag=1,this.containerInfo=n,this.pingCache=this.current=this.pendingChildren=null,this.timeoutHandle=-1,this.callbackNode=this.next=this.pendingContext=this.context=this.cancelPendingCommit=null,this.callbackPriority=0,this.expirationTimes=lo(-1),this.entangledLanes=this.shellSuspendCounter=this.errorRecoveryDisabledLanes=this.expiredLanes=this.warmLanes=this.pingedLanes=this.suspendedLanes=this.pendingLanes=0,this.entanglements=lo(0),this.hiddenUpdates=lo(null),this.identifierPrefix=l,this.onUncaughtError=a,this.onCaughtError=u,this.onRecoverableError=i,this.pooledCache=null,this.pooledCacheLanes=0,this.formState=o,this.transitionTypes=null,this.incompleteTransitions=new Map}function Sh(n,t,e,l,a,u,i,c,o,f,s,g){return n=new Fy(n,t,e,i,o,f,s,g,c),t=1,u===!0&&(t|=24),u=Qn(3,null,null,t),n.current=u,u.stateNode=n,t=lf(),t.refCount++,n.pooledCache=t,t.refCount++,u.memoizedState={element:l,isDehydrated:e,cache:t},cf(u),n}function zh(n){return n?(n=Vl,n):Vl}function Nh(n,t,e,l,a,u){a=zh(a),l.context===null?l.context=a:l.pendingContext=a,l=Oe(t),l.payload={element:e},u=u===void 0?null:u,u!==null&&(l.callback=u),e=Me(n,l,t),e!==null&&(Zn(e,n,t),Ka(e,n,t))}function S0(n,t){if(n=n.memoizedState,n!==null&&n.dehydrated!==null){var e=n.retryLane;n.retryLane=e!==0&&e<t?e:t}}function Xf(n,t){S0(n,t),(n=n.alternate)&&S0(n,t)}function Ah(n){if(n.tag===13||n.tag===31){var t=hl(n,67108864);t!==null&&Zn(t,n,67108864),Xf(n,67108864)}}function z0(n){if(n.tag===13||n.tag===31){var t=lt();t=Zr(t);var e=hl(n,t);e!==null&&Zn(e,n,t),Xf(n,t)}}var ra=!0;function Iy(n,t,e,l){var a=T.T;T.T=null;var u=G.p;try{G.p=2,qf(n,t,e,l)}finally{G.p=u,T.T=a}}function Py(n,t,e,l){var a=T.T;T.T=null;var u=G.p;try{G.p=8,qf(n,t,e,l)}finally{G.p=u,T.T=a}}function qf(n,t,e,l){if(ra){var a=qr(l);if(a===null)To(n,t,l,ic,e),N0(n,l);else if($y(a,n,t,e,l))l.stopPropagation();else if(N0(n,l),t&4&&-1<_y.indexOf(n)){for(;a!==null;){var u=sa(a);if(u!==null)switch(u.tag){case 3:if(u=u.stateNode,u.current.memoizedState.isDehydrated){var i=Ke(u.pendingLanes);if(i!==0){var c=u;for(c.pendingLanes|=2,c.entangledLanes|=2;i;){var o=1<<31-et(i);c.entanglements[1]|=o,i&=~o}Lt(u),(q&6)===0&&(nc=nt()+500,Tu(0,!1))}}break;case 31:case 13:c=hl(u,2),c!==null&&Zn(c,u,2),Sc(),Xf(u,2)}if(u=qr(l),u===null&&To(n,t,l,ic,e),u===a)break;a=u}a!==null&&l.stopPropagation()}else To(n,t,l,null,e)}}function qr(n){return n=Wr(n),Gf(n)}var ic=null;function Gf(n){if(ic=null,n=Ie(n),n!==null){var t=yu(n);if(t===null)n=null;else{var e=t.tag;if(e===13){if(n=C0(t),n!==null)return n;n=null}else if(e===31){if(n=H0(t),n!==null)return n;n=null}else if(e===3){if(t.stateNode.current.memoizedState.isDehydrated)return t.tag===3?t.stateNode.containerInfo:null;n=null}else t!==n&&(n=null)}}return ic=n,null}function Eh(n){switch(n){case"beforetoggle":case"cancel":case"click":case"close":case"contextmenu":case"copy":case"cut":case"auxclick":case"dblclick":case"dragend":case"dragstart":case"drop":case"focusin":case"focusout":case"input":case"invalid":case"keydown":case"keypress":case"keyup":case"mousedown":case"mouseup":case"paste":case"pause":case"play":case"pointercancel":case"pointerdown":case"pointerup":case"ratechange":case"reset":case"seeked":case"submit":case"toggle":case"touchcancel":case"touchend":case"touchstart":case"volumechange":case"change":case"selectionchange":case"textInput":case"compositionstart":case"compositionend":case"compositionupdate":case"beforeblur":case"afterblur":case"beforeinput":case"blur":case"fullscreenchange":case"fullscreenerror":case"focus":case"hashchange":case"popstate":case"select":case"selectstart":return 2;case"drag":case"dragenter":case"dragexit":case"dragleave":case"dragover":case"mousemove":case"mouseout":case"mouseover":case"pointermove":case"pointerout":case"pointerover":case"resize":case"scroll":case"touchmove":case"wheel":case"mouseenter":case"mouseleave":case"pointerenter":case"pointerleave":return 8;case"message":switch(sg()){case j0:return 2;case V0:return 8;case Bi:case bg:return 32;case X0:return 268435456;default:return 32}default:return 32}}var Gr=!1,Re=null,De=null,Be=null,gu=new Map,pu=new Map,we=[],_y="mousedown mouseup touchcancel touchend touchstart auxclick dblclick pointercancel pointerdown pointerup dragend dragstart drop compositionend compositionstart keydown keypress keyup input textInput copy cut paste click change contextmenu reset".split(" ");function N0(n,t){switch(n){case"focusin":case"focusout":Re=null;break;case"dragenter":case"dragleave":De=null;break;case"mouseover":case"mouseout":Be=null;break;case"pointerover":case"pointerout":gu.delete(t.pointerId);break;case"gotpointercapture":case"lostpointercapture":pu.delete(t.pointerId)}}function Ya(n,t,e,l,a,u){return n===null||n.nativeEvent!==u?(n={blockedOn:t,domEventName:e,eventSystemFlags:l,nativeEvent:u,targetContainers:[a]},t!==null&&(t=sa(t),t!==null&&Ah(t)),n):(n.eventSystemFlags|=l,t=n.targetContainers,a!==null&&t.indexOf(a)===-1&&t.push(a),n)}function $y(n,t,e,l,a){switch(t){case"focusin":return Re=Ya(Re,n,t,e,l,a),!0;case"dragenter":return De=Ya(De,n,t,e,l,a),!0;case"mouseover":return Be=Ya(Be,n,t,e,l,a),!0;case"pointerover":var u=a.pointerId;return gu.set(u,Ya(gu.get(u)||null,n,t,e,l,a)),!0;case"gotpointercapture":return u=a.pointerId,pu.set(u,Ya(pu.get(u)||null,n,t,e,l,a)),!0}return!1}function Th(n){var t=Ie(n.target);if(t!==null){var e=yu(t);if(e!==null){if(t=e.tag,t===13){if(t=C0(e),t!==null){n.blockedOn=t,Id(n.priority,function(){z0(e)});return}}else if(t===31){if(t=H0(e),t!==null){n.blockedOn=t,Id(n.priority,function(){z0(e)});return}}else if(t===3&&e.stateNode.current.memoizedState.isDehydrated){n.blockedOn=e.tag===3?e.stateNode.containerInfo:null;return}}}n.blockedOn=null}function Hi(n){if(n.blockedOn!==null)return!1;for(var t=n.targetContainers;0<t.length;){var e=qr(n.nativeEvent);if(e===null){e=n.nativeEvent;var l=new e.constructor(e.type,e);Qo=l,e.target.dispatchEvent(l),Qo=null}else return t=sa(e),t!==null&&Ah(t),n.blockedOn=e,!1;t.shift()}return!0}function A0(n,t,e){Hi(n)&&e.delete(t)}function n2(){Gr=!1,Re!==null&&Hi(Re)&&(Re=null),De!==null&&Hi(De)&&(De=null),Be!==null&&Hi(Be)&&(Be=null),gu.forEach(A0),pu.forEach(A0)}function di(n,t){n.blockedOn===t&&(n.blockedOn=null,Gr||(Gr=!0,mn.unstable_scheduleCallback(mn.unstable_NormalPriority,n2)))}var si=null;function E0(n){si!==n&&(si=n,mn.unstable_scheduleCallback(mn.unstable_NormalPriority,function(){si===n&&(si=null);for(var t=0;t<n.length;t+=3){var e=n[t],l=n[t+1],a=n[t+2];if(typeof l!="function"){if(Gf(l||e)===null)continue;break}var u=sa(e);u!==null&&(n.splice(t,3),t-=3,ir(u,{pending:!0,data:a,method:e.method,action:l},l,a))}}))}function fa(n){function t(o){return di(o,n)}Re!==null&&di(Re,n),De!==null&&di(De,n),Be!==null&&di(Be,n),gu.forEach(t),pu.forEach(t);for(var e=0;e<we.length;e++){var l=we[e];l.blockedOn===n&&(l.blockedOn=null)}for(;0<we.length&&(e=we[0],e.blockedOn===null);)Th(e),e.blockedOn===null&&we.shift();if(e=(n.ownerDocument||n).$$reactFormReplay,e!=null)for(l=0;l<e.length;l+=3){var a=e[l],u=e[l+1],i=a[Kn]||null;if(typeof u=="function")i||E0(e);else if(i){var c=null;if(u&&u.hasAttribute("formAction")){if(a=u,i=u[Kn]||null)c=i.formAction;else if(Gf(a)!==null)continue}else c=i.action;typeof c=="function"?e[l+1]=c:(e.splice(l,3),l-=3),E0(e)}}}function Oh(){function n(u){u.canIntercept&&u.info==="react-transition"&&u.intercept({handler:function(){return new Promise(function(i){return a=i})},focusReset:"manual",scroll:"manual"})}function t(){a!==null&&(a(),a=null),l||setTimeout(e,20)}function e(){if(!l&&!navigation.transition){var u=navigation.currentEntry;u&&u.url!=null&&navigation.navigate(u.url,{state:u.getState(),info:"react-transition",history:"replace"})}}if(typeof navigation=="object"){var l=!1,a=null;return navigation.addEventListener("navigate",n),navigation.addEventListener("navigatesuccess",t),navigation.addEventListener("navigateerror",t),setTimeout(e,100),function(){l=!0,navigation.removeEventListener("navigate",n),navigation.removeEventListener("navigatesuccess",t),navigation.removeEventListener("navigateerror",t),a!==null&&(a(),a=null)}}}function kf(n){this._internalRoot=n}Ac.prototype.render=kf.prototype.render=function(n){var t=this._internalRoot;if(t===null)throw Error(v(409));var e=t.current,l=lt();Nh(e,l,n,t,null,null)};Ac.prototype.unmount=kf.prototype.unmount=function(){var n=this._internalRoot;if(n!==null){this._internalRoot=null;var t=n.containerInfo;Nh(n.current,2,null,n,null,null),Sc(),t[da]=null}};function Ac(n){this._internalRoot=n}Ac.prototype.unstable_scheduleHydration=function(n){if(n){var t=Z0();n={blockedOn:null,target:n,priority:t};for(var e=0;e<we.length&&t!==0&&t<we[e].priority;e++);we.splice(e,0,n),e===0&&Th(n)}};var T0=O0.version;if(T0!=="19.3.1")throw Error(v(527,T0,"19.3.1"));G.findDOMNode=function(n){var t=n._reactInternals;if(t===void 0)throw typeof n.render=="function"?Error(v(188)):(n=Object.keys(n).join(","),Error(v(268,n)));return n=tg(t),n=n!==null?U0(n):null,n=n===null?null:n.stateNode,n};var t2={bundleType:0,version:"19.3.1",rendererPackageName:"react-dom",currentDispatcherRef:T,reconcilerVersion:"19.3.1"};if(typeof __REACT_DEVTOOLS_GLOBAL_HOOK__<"u"&&(ja=__REACT_DEVTOOLS_GLOBAL_HOOK__,!ja.isDisabled&&ja.supportsFiber))try{wu=ja.inject(t2),tt=ja}catch{}var ja;Ec.createRoot=function(n,t){if(!M0(n))throw Error(v(299));var e=!1,l="",a=ob,u=rb,i=fb;return t!=null&&(t.unstable_strictMode===!0&&(e=!0),t.identifierPrefix!==void 0&&(l=t.identifierPrefix),t.onUncaughtError!==void 0&&(a=t.onUncaughtError),t.onCaughtError!==void 0&&(u=t.onCaughtError),t.onRecoverableError!==void 0&&(i=t.onRecoverableError)),t=Sh(n,1,!1,null,null,e,l,null,a,u,i,Oh),n[da]=t.current,Rf(n),new kf(t)};Ec.hydrateRoot=function(n,t,e){if(!M0(n))throw Error(v(299));var l=!1,a="",u=ob,i=rb,c=fb,o=null;return e!=null&&(e.unstable_strictMode===!0&&(l=!0),e.identifierPrefix!==void 0&&(a=e.identifierPrefix),e.onUncaughtError!==void 0&&(u=e.onUncaughtError),e.onCaughtError!==void 0&&(i=e.onCaughtError),e.onRecoverableError!==void 0&&(c=e.onRecoverableError),e.formState!==void 0&&(o=e.formState)),t=Sh(n,1,!0,t,e??null,l,a,o,u,i,c,Oh),t.context=zh(null),e=t.current,l=lt(),l=Zr(l),a=Oe(l),a.callback=null,Me(e,a,l),e=l,t.current.lanes=e,xu(t,e),Lt(t),n[da]=t.current,Rf(n),new Ac(t)};Ec.version="19.3.1"});var Uh=de((j2,Hh)=>{"use strict";function Ch(){if(!(typeof __REACT_DEVTOOLS_GLOBAL_HOOK__>"u"||typeof __REACT_DEVTOOLS_GLOBAL_HOOK__.checkDCE!="function"))try{__REACT_DEVTOOLS_GLOBAL_HOOK__.checkDCE(Ch)}catch(n){console.error(n)}}Ch(),Hh.exports=Mh()});var U=dd(Gu()),Vh=dd(Uh()),r=U.default.createElement,e2=`/* 上班打气器 · 所有类名均带 wdb- 前缀，避免与宿主或其他插件冲突。 */

:where(.wdb-layer, .wdb-modal-layer) {
  --wdb-text: var(--dsw-alias-label-primary, #20332b);
  --wdb-muted: var(--dsw-alias-label-secondary, #78857f);
  --wdb-surface: var(--dsw-alias-bg-overlay, var(--dsw-alias-bg-layer-1, #fffdf9));
  --wdb-surface-2: var(--dsw-alias-bg-layer-2, #f4f4ee);
  --wdb-border: var(--dsw-alias-border-l1, #e3e6df);
  --wdb-border-2: var(--dsw-alias-border-l2, #ccd4cc);
  --wdb-brand: var(--dsw-alias-brand-primary, #168568);
  --wdb-error: var(--dsw-alias-state-error-primary, #c4583b);
  --wdb-font: "Microsoft YaHei UI", "Microsoft YaHei", "PingFang SC", "Noto Sans SC", "Segoe UI", system-ui, sans-serif;
  --wdb-num: "Bahnschrift", "DIN Alternate", "Segoe UI Variable Display", "Segoe UI", "Microsoft YaHei UI", sans-serif;
  font-family: var(--wdb-font);
  -webkit-font-smoothing: antialiased;
  text-rendering: optimizeLegibility;
}

.wdb-layer,
.wdb-layer *,
.wdb-layer *::before,
.wdb-layer *::after,
.wdb-modal-layer,
.wdb-modal-layer *,
.wdb-modal-layer *::before,
.wdb-modal-layer *::after {
  box-sizing: border-box;
}

.wdb-layer {
  position: fixed;
  top: 10px;
  right: 14px;
  z-index: 2147479000;
  display: flex;
  flex-direction: column;
  align-items: flex-end;
  gap: 9px;
  width: max-content;
  max-width: calc(100vw - 16px);
  pointer-events: none;
  color: var(--wdb-text);
  line-height: 1.4;
}

.wdb-layer > * {
  pointer-events: auto;
}

.wdb-layer button,
.wdb-layer input,
.wdb-modal-layer button {
  font-family: inherit;
}

.wdb-layer button,
.wdb-modal-layer button {
  -webkit-tap-highlight-color: transparent;
}

.wdb-layer button:focus-visible,
.wdb-layer input:focus-visible,
.wdb-modal-layer button:focus-visible,
.wdb-modal-layer [tabindex]:focus-visible {
  outline: 2px solid var(--wdb-brand);
  outline-offset: 2px;
}

.wdb-icon {
  display: block;
  flex: 0 0 auto;
}

.wdb-app-badge {
  display: inline-grid;
  place-items: center;
  flex: 0 0 auto;
  width: 31px;
  height: 31px;
  border-radius: 11px;
  color: #fffef4;
  background: linear-gradient(145deg, #ffe36a 0%, #ffb644 56%, #ff913d 100%);
  box-shadow: inset 0 1px 0 rgba(255, 255, 255, 0.62), 0 5px 12px -6px rgba(220, 126, 25, 0.7);
  text-shadow: 0 1px 1px rgba(120, 58, 4, 0.28);
}

.wdb-app-badge--large {
  width: 41px;
  height: 41px;
  border-radius: 14px;
  box-shadow: inset 0 1px 0 rgba(255, 255, 255, 0.65), 0 8px 16px -8px rgba(220, 126, 25, 0.78);
}

/* ── 右上角胶囊 ─────────────────────────────────────────────────────────── */

.wdb-launcher {
  display: flex;
  align-items: center;
  gap: 9px;
  height: 44px;
  padding: 0 12px 0 8px;
  margin: 0;
  border: 1px solid var(--wdb-border);
  border-radius: 16px;
  background: var(--wdb-surface);
  color: var(--wdb-text);
  cursor: pointer;
  box-shadow: 0 9px 24px -12px rgba(8, 36, 28, 0.38), 0 2px 6px rgba(8, 36, 28, 0.07);
  transition: transform 0.18s ease, border-color 0.18s ease, box-shadow 0.18s ease;
}

.wdb-launcher:hover {
  transform: translateY(-1px);
  border-color: var(--wdb-border-2);
  box-shadow: 0 13px 28px -13px rgba(8, 65, 49, 0.45), 0 3px 8px rgba(8, 36, 28, 0.08);
}

.wdb-launcher.is-expanded {
  border-color: var(--wdb-brand);
  box-shadow: 0 0 0 3px rgba(35, 151, 115, 0.1), 0 10px 26px -13px rgba(8, 73, 55, 0.45);
}

.wdb-launcher-copy {
  display: flex;
  flex-direction: column;
  align-items: flex-start;
  gap: 3px;
  line-height: 1;
}

.wdb-launcher-kicker {
  display: flex;
  align-items: center;
  gap: 5px;
  color: var(--wdb-muted);
  font-size: 10px;
  font-weight: 600;
  line-height: 1;
  letter-spacing: 0.01em;
  white-space: nowrap;
}

.wdb-tiny-dot {
  width: 5px;
  height: 5px;
  border-radius: 50%;
  background: #9ba6a1;
  box-shadow: 0 0 0 2.5px rgba(130, 143, 137, 0.11);
}

.wdb-tiny-dot--working,
.wdb-tiny-dot--afternoon { background: #1ca375; box-shadow: 0 0 0 2.5px rgba(28, 163, 117, 0.13); }
.wdb-tiny-dot--lunch { background: #e68a1d; box-shadow: 0 0 0 2.5px rgba(230, 138, 29, 0.14); }
.wdb-tiny-dot--done { background: #5a6ed0; box-shadow: 0 0 0 2.5px rgba(90, 110, 208, 0.13); }
.wdb-tiny-dot--holiday { background: #9b65cf; box-shadow: 0 0 0 2.5px rgba(155, 101, 207, 0.14); }
.wdb-tiny-dot--rest { background: #5a99ba; box-shadow: 0 0 0 2.5px rgba(90, 153, 186, 0.13); }
.wdb-tiny-dot--before { background: #1f9b9b; box-shadow: 0 0 0 2.5px rgba(31, 155, 155, 0.13); }

.wdb-launcher-amount {
  display: inline-block;
  color: var(--wdb-text);
  font-family: var(--wdb-num);
  font-size: 15.5px;
  font-weight: 760;
  line-height: 1;
  letter-spacing: 0.005em;
  font-variant-numeric: tabular-nums;
  white-space: nowrap;
  transform-origin: left center;
}

.wdb-launcher-amount--cta {
  color: var(--wdb-brand);
  font-family: var(--wdb-font);
  font-size: 13px;
  font-weight: 700;
}

.wdb-launcher-chevron {
  display: grid;
  place-items: center;
  width: 17px;
  height: 17px;
  color: var(--wdb-muted);
  transition: transform 0.2s ease;
}

.wdb-launcher.is-expanded .wdb-launcher-chevron { transform: rotate(180deg); }

.wdb-tick {
  animation: wdb-tick 100ms linear infinite;
}

/* ── 主面板与通用件 ─────────────────────────────────────────────────────── */

.wdb-panel {
  display: flex;
  flex-direction: column;
  width: 392px;
  max-width: calc(100vw - 16px);
  max-height: calc(100vh - 76px);
  max-height: calc(100dvh - 76px);
  overflow: hidden;
  color: var(--wdb-text);
  background: var(--wdb-surface);
  border: 1px solid var(--wdb-border);
  border-radius: 24px;
  box-shadow: 0 32px 74px -30px rgba(6, 31, 23, 0.5), 0 14px 34px -18px rgba(6, 31, 23, 0.28), inset 0 1px 0 rgba(255, 255, 255, 0.07);
  animation: wdb-panel-in 0.24s cubic-bezier(0.2, 0.8, 0.2, 1) both;
  transform-origin: top right;
}

.wdb-head {
  display: flex;
  align-items: center;
  flex: 0 0 auto;
  gap: 10px;
}

.wdb-head--main { padding: 15px 16px 11px; }
.wdb-head--settings { padding: 14px 16px 10px; }

.wdb-head-id {
  display: flex;
  align-items: center;
  gap: 10px;
  flex: 1;
  min-width: 0;
}

.wdb-head-actions {
  display: flex;
  align-items: center;
  flex: 0 0 auto;
  gap: 6px;
}

.wdb-head-copy {
  flex: 1;
  min-width: 0;
}

.wdb-title-row {
  display: flex;
  align-items: center;
  flex-wrap: wrap;
  gap: 6px;
}

.wdb-title {
  margin: 0;
  color: var(--wdb-text);
  font-size: 19px;
  font-weight: 760;
  line-height: 1.15;
  letter-spacing: -0.015em;
}

.wdb-date {
  margin: 5px 0 0;
  color: var(--wdb-muted);
  font-size: 12px;
  line-height: 1.25;
  letter-spacing: 0.015em;
}

.wdb-status-pill {
  display: inline-flex;
  align-items: center;
  gap: 4px;
  padding: 4px 7px;
  border: 1px solid var(--wdb-border);
  border-radius: 999px;
  background: var(--wdb-surface-2);
  color: var(--wdb-muted);
  font-size: 10.5px;
  font-weight: 650;
  line-height: 1;
  white-space: nowrap;
}

.wdb-status-dot {
  width: 5px;
  height: 5px;
  border-radius: 50%;
  background: var(--wdb-status-color, #1ca375);
}

.wdb-status-pill[data-status="working"],
.wdb-status-pill[data-status="afternoon"] { --wdb-status-color: #1ca375; }
.wdb-status-pill[data-status="lunch"] { --wdb-status-color: #e68a1d; }
.wdb-status-pill[data-status="done"] { --wdb-status-color: #5a6ed0; }
.wdb-status-pill[data-status="holiday"] { --wdb-status-color: #9b65cf; }
.wdb-status-pill[data-status="rest"] { --wdb-status-color: #5a99ba; }
.wdb-status-pill[data-status="before"] { --wdb-status-color: #1f9b9b; }

.wdb-icon-btn {
  display: grid;
  place-items: center;
  flex: 0 0 auto;
  width: 34px;
  height: 34px;
  padding: 0;
  border: 1px solid var(--wdb-border);
  border-radius: 12px;
  background: transparent;
  color: var(--wdb-muted);
  cursor: pointer;
  transition: background 0.18s ease, color 0.18s ease, border-color 0.18s ease, transform 0.18s ease;
}

.wdb-icon-btn:hover {
  color: var(--wdb-text);
  background: var(--wdb-surface-2);
  border-color: var(--wdb-border-2);
  transform: rotate(8deg);
}

.wdb-icon-btn--soft {
  background: var(--wdb-surface-2);
  color: var(--wdb-text);
}

.wdb-icon-btn--soft:hover { transform: none; }

.wdb-icon-btn--minimize:hover {
  transform: translateY(-1px);
}

.wdb-main-scroll {
  padding: 0 16px 14px;
  overflow-y: auto;
  overscroll-behavior: contain;
  scrollbar-width: thin;
  scrollbar-color: var(--wdb-border-2) transparent;
}

.wdb-main-scroll::-webkit-scrollbar,
.wdb-settings-scroll::-webkit-scrollbar { width: 6px; }
.wdb-main-scroll::-webkit-scrollbar-thumb,
.wdb-settings-scroll::-webkit-scrollbar-thumb { background: var(--wdb-border-2); border-radius: 99px; }

/* ── 收益大卡片 ─────────────────────────────────────────────────────────── */

.wdb-amount-card {
  position: relative;
  isolation: isolate;
  overflow: hidden;
  padding: 14px 16px 13px;
  border-radius: 24px;
  color: #f8fff9;
  background: linear-gradient(132deg, #0b5646 0%, #0e7c5f 40%, #1c9a6d 70%, #75aa3e 100%);
  box-shadow: 0 17px 30px -17px rgba(6, 80, 59, 0.72), inset 0 1px 0 rgba(255, 255, 255, 0.2);
}

.wdb-amount-card::before {
  content: "";
  position: absolute;
  z-index: -1;
  top: -113px;
  right: -73px;
  width: 236px;
  height: 236px;
  border-radius: 50%;
  background: radial-gradient(circle, rgba(255, 229, 116, 0.44) 0%, rgba(255, 229, 116, 0) 68%);
  pointer-events: none;
}

.wdb-amount-card::after {
  content: "";
  position: absolute;
  z-index: -1;
  bottom: -134px;
  left: -88px;
  width: 248px;
  height: 248px;
  border-radius: 50%;
  border: 30px solid rgba(108, 226, 168, 0.12);
  pointer-events: none;
}

.wdb-amount-card--before { background: linear-gradient(132deg, #0b5361 0%, #0e737a 40%, #1d9989 70%, #7dbc6a 100%); box-shadow: 0 17px 30px -17px rgba(7, 74, 82, 0.7), inset 0 1px 0 rgba(255, 255, 255, 0.2); }
.wdb-amount-card--lunch { background: linear-gradient(132deg, #6f3510 0%, #9a4c18 40%, #cc721e 70%, #edab43 100%); box-shadow: 0 17px 30px -17px rgba(124, 64, 8, 0.7), inset 0 1px 0 rgba(255, 255, 255, 0.2); }
.wdb-amount-card--done { background: linear-gradient(132deg, #263c7a 0%, #3e56a9 42%, #686fd1 72%, #a48fee 100%); box-shadow: 0 17px 30px -17px rgba(42, 56, 128, 0.7), inset 0 1px 0 rgba(255, 255, 255, 0.2); }
.wdb-amount-card--holiday { background: linear-gradient(132deg, #4a3375 0%, #784ca6 42%, #ba66a1 72%, #f4b56e 100%); box-shadow: 0 17px 30px -17px rgba(85, 47, 124, 0.7), inset 0 1px 0 rgba(255, 255, 255, 0.2); }
.wdb-amount-card--rest { background: linear-gradient(132deg, #294c72 0%, #3b6f9f 42%, #619fc0 72%, #a0d1c6 100%); box-shadow: 0 17px 30px -17px rgba(34, 70, 102, 0.68), inset 0 1px 0 rgba(255, 255, 255, 0.2); }

.wdb-amount-top {
  position: relative;
  display: flex;
  align-items: center;
  justify-content: space-between;
  gap: 8px;
}

.wdb-glass-chip {
  display: inline-flex;
  align-items: center;
  gap: 5px;
  height: 24px;
  padding: 0 9px;
  border: 1px solid rgba(255, 255, 255, 0.18);
  border-radius: 999px;
  background: rgba(255, 255, 255, 0.14);
  color: rgba(255, 255, 255, 0.94);
  font-size: 10.5px;
  font-weight: 600;
  line-height: 1;
  white-space: nowrap;
  backdrop-filter: blur(8px);
  -webkit-backdrop-filter: blur(8px);
}

.wdb-glass-chip--right { padding: 0 10px; }

.wdb-live-dot {
  width: 5px;
  height: 5px;
  border-radius: 50%;
  background: #ffe17b;
  box-shadow: 0 0 0 3px rgba(255, 225, 123, 0.17);
}

.wdb-live-dot.is-live { animation: wdb-live-pulse 1.5s ease-in-out infinite; }

.wdb-money {
  display: flex;
  align-items: baseline;
  gap: 6px;
  position: relative;
  z-index: 1;
  container-type: inline-size;
}

.wdb-money--hero {
  margin: 8px 0 11px;
  transform-origin: left center;
  will-change: transform;
  text-shadow: 0 10px 28px rgba(2, 38, 26, 0.3);
}

.wdb-yen {
  align-self: center;
  margin-top: 11px;
  color: #ffe289;
  font-family: var(--wdb-num);
  font-size: 24px;
  font-weight: 700;
  line-height: 1;
}

.wdb-money-num {
  color: #fffef5;
  font-family: var(--wdb-num);
  font-size: 46px;
  font-size: clamp(30px, 15.1cqw, 57px);
  font-weight: 800;
  line-height: 0.95;
  letter-spacing: -0.025em;
  font-variant-numeric: tabular-nums;
  white-space: nowrap;
}

.wdb-money-dec {
  color: #fff1a9;
  font-size: 0.84em;
  letter-spacing: -0.02em;
}

.wdb-money--long .wdb-money-num {
  font-size: 38px;
  font-size: clamp(26px, 10.8cqw, 46px);
}

.wdb-money--long .wdb-yen { font-size: 20px; margin-top: 8px; }

.wdb-money--xlong .wdb-money-num {
  font-size: 30px;
  font-size: clamp(20px, 8.4cqw, 36px);
}

.wdb-money--xlong .wdb-yen { font-size: 16px; margin-top: 6px; }

.wdb-progress-row {
  display: flex;
  align-items: center;
  justify-content: space-between;
  gap: 6px;
  color: rgba(255, 255, 255, 0.8);
  font-size: 10.5px;
  line-height: 1.3;
  white-space: nowrap;
}

.wdb-progress-row b {
  color: #fffdf2;
  font-family: var(--wdb-num);
  font-size: 11.5px;
  font-weight: 700;
  font-variant-numeric: tabular-nums;
}

.wdb-progress {
  height: 5px;
  margin: 6px 0 9px;
  overflow: hidden;
  border-radius: 999px;
  background: rgba(255, 255, 255, 0.18);
}

.wdb-progress i {
  display: block;
  height: 100%;
  min-width: 2px;
  border-radius: inherit;
  background: linear-gradient(90deg, #ffe37c 0%, #ffb648 100%);
  box-shadow: 0 0 9px rgba(255, 219, 109, 0.68);
  transition: width 0.1s linear;
}

.wdb-amount-foot {
  display: flex;
  align-items: baseline;
  justify-content: space-between;
  gap: 6px;
  color: rgba(255, 255, 255, 0.8);
  font-size: 10.5px;
  line-height: 1.3;
  white-space: nowrap;
}

.wdb-amount-foot > span:first-child {
  overflow: hidden;
  text-overflow: ellipsis;
}

.wdb-rate {
  display: inline-flex;
  align-items: baseline;
  gap: 4px;
  flex: 0 0 auto;
}

.wdb-rate b {
  color: #ffe686;
  font-family: var(--wdb-num);
  font-size: 12px;
  font-weight: 700;
  letter-spacing: 0.01em;
  font-variant-numeric: tabular-nums;
}

/* ── 倒计时与节假日 ─────────────────────────────────────────────────────── */

.wdb-count-grid {
  display: grid;
  grid-template-columns: minmax(0, 1fr) minmax(0, 1fr);
  gap: 9px;
  margin-top: 10px;
}

.wdb-count-card {
  position: relative;
  min-width: 0;
  padding: 10px 11px 9px;
  overflow: hidden;
  border-radius: 19px;
  box-shadow: inset 0 1px 0 rgba(255, 255, 255, 0.68), 0 6px 14px -11px rgba(94, 57, 13, 0.4);
}

.wdb-count-card--lunch {
  color: #6c3d0e;
  background: linear-gradient(145deg, #fff6e3 0%, #ffebc9 56%, #ffdfab 100%);
}

.wdb-count-card--off {
  color: #223e73;
  background: linear-gradient(145deg, #f0f5ff 0%, #e5edff 56%, #d6e1ff 100%);
}

.wdb-count-card::after {
  content: "";
  position: absolute;
  right: -27px;
  bottom: -38px;
  width: 92px;
  height: 92px;
  border: 16px solid rgba(255, 255, 255, 0.25);
  border-radius: 50%;
  pointer-events: none;
}

.wdb-count-head {
  position: relative;
  z-index: 1;
  display: flex;
  align-items: center;
  gap: 6px;
}

.wdb-count-icon {
  display: inline-grid;
  place-items: center;
  width: 24px;
  height: 24px;
  border-radius: 9px;
  background: rgba(255, 255, 255, 0.58);
  flex: 0 0 auto;
}

.wdb-count-card--lunch .wdb-count-icon { color: #bd6b12; }
.wdb-count-card--off .wdb-count-icon { color: #345eb8; }

.wdb-count-title {
  overflow: hidden;
  text-overflow: ellipsis;
  font-size: 12px;
  font-weight: 720;
  line-height: 1.2;
  letter-spacing: 0.005em;
  white-space: nowrap;
}

.wdb-duration {
  position: relative;
  z-index: 1;
  display: flex;
  align-items: baseline;
  gap: 2px;
  margin-top: 7px;
  font-family: var(--wdb-num);
  line-height: 1;
  white-space: nowrap;
  font-variant-numeric: tabular-nums;
}

.wdb-duration b {
  font-size: 21px;
  font-weight: 800;
  letter-spacing: -0.02em;
}

.wdb-duration small {
  margin-right: 2px;
  font-family: var(--wdb-font);
  font-size: 10px;
  font-weight: 600;
  opacity: 0.72;
}

.wdb-count-rest {
  position: relative;
  z-index: 1;
  margin-top: 8px;
  font-size: 21px;
  font-weight: 800;
  line-height: 1.15;
  letter-spacing: -0.02em;
}

.wdb-count-hint {
  position: relative;
  z-index: 1;
  margin-top: 5px;
  overflow: hidden;
  text-overflow: ellipsis;
  font-size: 10.5px;
  font-weight: 500;
  line-height: 1.3;
  white-space: nowrap;
  opacity: 0.7;
}

.wdb-holiday-strip {
  position: relative;
  display: flex;
  align-items: center;
  gap: 10px;
  margin-top: 10px;
  padding: 10px 12px 10px 11px;
  overflow: hidden;
  border-radius: 19px;
  background: linear-gradient(120deg, #f5efff 0%, #f0e6ff 48%, #ffeef5 100%);
  color: #473477;
  box-shadow: inset 0 1px 0 rgba(255, 255, 255, 0.68), 0 6px 14px -11px rgba(105, 73, 163, 0.42);
}

.wdb-holiday-strip::after {
  content: "";
  position: absolute;
  top: -38px;
  right: 67px;
  width: 98px;
  height: 98px;
  border-radius: 50%;
  background: radial-gradient(circle, rgba(255, 159, 200, 0.25), rgba(255, 159, 200, 0) 70%);
  pointer-events: none;
}

.wdb-holiday-icon {
  position: relative;
  z-index: 1;
  display: grid;
  place-items: center;
  flex: 0 0 auto;
  width: 36px;
  height: 36px;
  border-radius: 13px;
  color: #fffdf6;
  background: linear-gradient(145deg, #b996ff 0%, #8565e1 100%);
  box-shadow: inset 0 1px 0 rgba(255, 255, 255, 0.4), 0 6px 12px -7px rgba(93, 64, 172, 0.72);
}

.wdb-holiday-copy {
  position: relative;
  z-index: 1;
  display: flex;
  flex: 1;
  flex-direction: column;
  gap: 3px;
  min-width: 0;
}

.wdb-holiday-kicker {
  overflow: hidden;
  text-overflow: ellipsis;
  color: #8870b0;
  font-size: 10.5px;
  font-weight: 600;
  line-height: 1.25;
  letter-spacing: 0.022em;
  white-space: nowrap;
}

.wdb-holiday-copy strong {
  overflow: hidden;
  text-overflow: ellipsis;
  color: #433272;
  font-size: 12.5px;
  font-weight: 750;
  line-height: 1.3;
  letter-spacing: -0.006em;
  white-space: nowrap;
}

.wdb-holiday-days {
  position: relative;
  z-index: 1;
  display: flex;
  align-items: baseline;
  flex: 0 0 auto;
  gap: 4px;
  color: #6140af;
}

.wdb-holiday-days b {
  font-family: var(--wdb-num);
  font-size: 31px;
  font-weight: 800;
  line-height: 1;
  letter-spacing: -0.035em;
  font-variant-numeric: tabular-nums;
}

.wdb-holiday-days span {
  color: #7f6aac;
  font-size: 10.5px;
  font-weight: 650;
  white-space: nowrap;
}

/* ── 日薪公式与页脚 ─────────────────────────────────────────────────────── */

.wdb-formula {
  margin-top: 10px;
  padding: 10px 12px 10px;
  border: 1px solid var(--wdb-border);
  border-radius: 17px;
  background: var(--wdb-surface-2);
}

.wdb-formula-head {
  display: flex;
  align-items: center;
  justify-content: space-between;
  gap: 8px;
}

.wdb-kicker {
  display: block;
  color: var(--wdb-muted);
  font-size: 10.5px;
  font-weight: 650;
  line-height: 1.3;
  letter-spacing: 0.015em;
}

.wdb-formula-sub {
  display: block;
  margin-top: 1px;
  color: var(--wdb-muted);
  font-size: 10.5px;
  line-height: 1.3;
  opacity: 0.82;
}

.wdb-text-btn {
  display: inline-flex;
  align-items: center;
  flex: 0 0 auto;
  gap: 1px;
  padding: 5px 3px 5px 8px;
  border: 0;
  border-radius: 8px;
  background: transparent;
  color: var(--wdb-brand);
  font-size: 11.5px;
  font-weight: 650;
  line-height: 1;
  cursor: pointer;
  transition: background 0.16s ease;
}

.wdb-text-btn:hover { background: rgba(39, 154, 119, 0.1); }

.wdb-formula-main {
  margin-top: 5px;
  color: var(--wdb-muted);
  font-size: 11.5px;
  line-height: 1.6;
}

.wdb-formula-main b {
  color: var(--wdb-text);
  font-weight: 700;
  font-variant-numeric: tabular-nums;
}

.wdb-formula-main strong {
  color: var(--wdb-brand);
  font-family: var(--wdb-num);
  font-size: 13px;
  font-weight: 760;
  letter-spacing: 0.005em;
  font-variant-numeric: tabular-nums;
  white-space: nowrap;
}

.wdb-footnote {
  display: flex;
  align-items: center;
  justify-content: center;
  gap: 5px;
  margin: 10px 2px 0;
  color: var(--wdb-muted);
  font-size: 10px;
  line-height: 1.35;
  letter-spacing: 0.01em;
  text-align: center;
  opacity: 0.88;
}

.wdb-footnote .wdb-icon { color: #eaa331; }

/* ── 设置面板 ───────────────────────────────────────────────────────────── */

.wdb-panel--settings {
  background-image: radial-gradient(ellipse 280px 150px at 100% 0%, rgba(255, 195, 92, 0.08), transparent 72%);
}

.wdb-live-badge {
  display: inline-flex;
  align-items: center;
  flex: 0 0 auto;
  gap: 4px;
  margin-left: auto;
  padding: 4px 8px;
  border: 1px solid var(--wdb-border);
  border-radius: 999px;
  background: var(--wdb-surface-2);
  color: var(--wdb-brand);
  font-size: 10px;
  font-weight: 650;
  line-height: 1.15;
  white-space: nowrap;
}

.wdb-live-badge i {
  width: 5px;
  height: 5px;
  border-radius: 50%;
  background: currentColor;
}

.wdb-settings-form {
  display: flex;
  flex: 1;
  flex-direction: column;
  min-height: 0;
}

.wdb-settings-scroll {
  padding: 0 16px 9px;
  overflow-y: auto;
  overscroll-behavior: contain;
  scrollbar-width: thin;
  scrollbar-color: var(--wdb-border-2) transparent;
}

.wdb-form-block {
  padding: 12px 0 13px;
  border-top: 1px solid var(--wdb-border);
}

.wdb-form-block:first-child { border-top: 0; padding-top: 4px; }

.wdb-block-head {
  display: flex;
  align-items: baseline;
  justify-content: space-between;
  gap: 8px;
  margin-bottom: 8px;
}

.wdb-block-title {
  margin: 0;
  color: var(--wdb-text);
  font-size: 13px;
  font-weight: 760;
  line-height: 1.25;
  letter-spacing: -0.005em;
  white-space: nowrap;
}

.wdb-block-note {
  color: var(--wdb-muted);
  font-size: 10.5px;
  line-height: 1.3;
  text-align: right;
}

.wdb-block-note--accent {
  color: var(--wdb-brand);
  font-weight: 600;
  white-space: nowrap;
}

.wdb-help {
  margin: 7px 2px 0;
  color: var(--wdb-muted);
  font-size: 10.5px;
  line-height: 1.55;
}

.wdb-help--top { margin-top: 0; margin-bottom: 8px; }

.wdb-field-label {
  display: block;
  margin-left: 2px;
  color: var(--wdb-muted);
  font-size: 10.5px;
  font-weight: 600;
  line-height: 1.3;
}

.wdb-salary-input {
  display: flex;
  align-items: center;
  height: 48px;
  padding: 0 12px;
  border: 1px solid var(--wdb-border);
  border-radius: 15px;
  background: var(--wdb-surface-2);
  transition: border-color 0.16s ease, box-shadow 0.16s ease;
}

.wdb-salary-input:focus-within,
.wdb-time-control:focus-within {
  border-color: var(--wdb-brand);
  box-shadow: 0 0 0 3px rgba(37, 153, 118, 0.11);
}

.wdb-salary-input.is-invalid { border-color: var(--wdb-error); }

.wdb-salary-yen {
  margin-right: 8px;
  color: var(--wdb-brand);
  font-family: var(--wdb-num);
  font-size: 17px;
  font-weight: 700;
  line-height: 1;
}

.wdb-salary-field {
  flex: 1;
  min-width: 0;
  height: 100%;
  padding: 0;
  border: 0;
  outline: 0;
  appearance: textfield;
  background: transparent;
  color: var(--wdb-text);
  font-family: var(--wdb-num);
  font-size: 26px;
  font-weight: 760;
  line-height: 1;
  letter-spacing: -0.015em;
  font-variant-numeric: tabular-nums;
}

.wdb-salary-field::-webkit-inner-spin-button,
.wdb-salary-field::-webkit-outer-spin-button { margin: 0; appearance: none; }

.wdb-salary-field::placeholder {
  color: var(--wdb-muted);
  opacity: 0.62;
  font-family: var(--wdb-font);
  font-size: 15px;
  font-weight: 500;
  letter-spacing: 0;
}

.wdb-salary-unit {
  flex: 0 0 auto;
  margin-left: 8px;
  color: var(--wdb-muted);
  font-size: 10.5px;
  line-height: 1;
  white-space: nowrap;
}

.wdb-field-error {
  margin: 6px 2px 0;
  color: var(--wdb-error);
  font-size: 11px;
  line-height: 1.45;
}

.wdb-segmented {
  display: grid;
  grid-template-columns: repeat(3, minmax(0, 1fr));
  gap: 2px;
  padding: 3px;
  border: 1px solid var(--wdb-border);
  border-radius: 13px;
  background: var(--wdb-surface-2);
}

.wdb-segment {
  height: 32px;
  padding: 0 4px;
  border: 0;
  border-radius: 10px;
  background: transparent;
  color: var(--wdb-muted);
  font-size: 11.5px;
  font-weight: 640;
  line-height: 1;
  cursor: pointer;
  transition: background 0.16s ease, color 0.16s ease, box-shadow 0.16s ease;
}

.wdb-segment:hover { color: var(--wdb-text); }

.wdb-segment.is-active {
  color: var(--wdb-text);
  font-weight: 730;
  background: var(--wdb-surface);
  box-shadow: 0 2px 7px -4px rgba(10, 35, 26, 0.28), 0 0 0 1px var(--wdb-border);
}

.wdb-alt-row {
  display: flex;
  align-items: center;
  flex-wrap: wrap;
  gap: 6px;
  margin-top: 8px;
  color: var(--wdb-muted);
  font-size: 10.5px;
  line-height: 1.3;
}

.wdb-alt-toggle {
  display: inline-flex;
  gap: 2px;
  padding: 2px;
  border: 1px solid var(--wdb-border);
  border-radius: 9px;
  background: var(--wdb-surface-2);
}

.wdb-alt-btn {
  height: 25px;
  padding: 0 10px;
  border: 0;
  border-radius: 7px;
  background: transparent;
  color: var(--wdb-muted);
  font-size: 10.5px;
  font-weight: 650;
  line-height: 1;
  cursor: pointer;
}

.wdb-alt-btn.is-active {
  color: var(--wdb-text);
  background: var(--wdb-surface);
  box-shadow: 0 1px 4px rgba(0, 0, 0, 0.12);
}

.wdb-alt-tail { margin-left: auto; font-size: 9.5px; }

.wdb-time-grid {
  display: grid;
  grid-template-columns: repeat(2, minmax(0, 1fr));
  gap: 9px 10px;
}

.wdb-time-field {
  display: flex;
  flex-direction: column;
  gap: 5px;
  min-width: 0;
}

.wdb-time-control {
  display: flex;
  align-items: center;
  height: 36px;
  padding: 0 8px 0 10px;
  border: 1px solid var(--wdb-border);
  border-radius: 11px;
  background: var(--wdb-surface-2);
  color: var(--wdb-muted);
  transition: border-color 0.16s ease, box-shadow 0.16s ease;
}

.wdb-time-field.is-invalid .wdb-time-control { border-color: var(--wdb-error); }

.wdb-time-control input {
  flex: 1;
  min-width: 0;
  height: 100%;
  padding: 0;
  border: 0;
  outline: 0;
  background: transparent;
  color: var(--wdb-text);
  font-family: var(--wdb-num);
  font-size: 12.5px;
  font-weight: 650;
  letter-spacing: 0.01em;
  line-height: 1;
}

.wdb-time-control input::-webkit-calendar-picker-indicator {
  cursor: pointer;
  opacity: 0.48;
}

.wdb-holiday-chips {
  display: flex;
  flex-wrap: wrap;
  gap: 5px;
  margin-bottom: 7px;
}

.wdb-holiday-chip {
  display: inline-flex;
  align-items: center;
  gap: 4px;
  max-width: 100%;
  padding: 4px 4px 4px 8px;
  border: 1px solid rgba(125, 96, 186, 0.18);
  border-radius: 9px;
  background: #f1eafe;
  color: #4e3a84;
  font-size: 10px;
  font-weight: 600;
  line-height: 1.3;
}

.wdb-holiday-chip > span {
  overflow: hidden;
  text-overflow: ellipsis;
  white-space: nowrap;
}

.wdb-holiday-chip button {
  display: grid;
  place-items: center;
  flex: 0 0 auto;
  width: 16px;
  height: 16px;
  padding: 0;
  border: 0;
  border-radius: 5px;
  background: rgba(111, 83, 169, 0.14);
  color: #5b468f;
  cursor: pointer;
}

.wdb-holiday-chip button:hover { background: rgba(111, 83, 169, 0.25); }

.wdb-add-holiday {
  display: inline-flex;
  align-items: center;
  gap: 4px;
  height: 27px;
  padding: 0 9px;
  border: 1px dashed var(--wdb-border-2);
  border-radius: 9px;
  background: transparent;
  color: var(--wdb-brand);
  font-size: 10.5px;
  font-weight: 650;
  line-height: 1;
  cursor: pointer;
  transition: background 0.16s ease, border-color 0.16s ease;
}

.wdb-add-holiday:hover {
  background: var(--wdb-surface-2);
  border-color: var(--wdb-brand);
}

.wdb-holiday-adder {
  display: flex;
  flex-direction: column;
  gap: 7px;
  margin-top: 8px;
  padding: 9px;
  border: 1px solid var(--wdb-border);
  border-radius: 12px;
  background: var(--wdb-surface-2);
}

.wdb-input {
  width: 100%;
  height: 32px;
  padding: 0 9px;
  border: 1px solid var(--wdb-border);
  border-radius: 9px;
  outline: 0;
  background: var(--wdb-surface);
  color: var(--wdb-text);
  font-size: 11px;
  line-height: 1.2;
  transition: border-color 0.16s ease, box-shadow 0.16s ease;
}

.wdb-input::placeholder { color: var(--wdb-muted); opacity: 0.75; }

.wdb-input:focus {
  border-color: var(--wdb-brand);
  box-shadow: 0 0 0 3px rgba(37, 153, 118, 0.1);
}

.wdb-input.is-invalid { border-color: var(--wdb-error); }

.wdb-holiday-date-row {
  display: grid;
  grid-template-columns: repeat(2, minmax(0, 1fr));
  gap: 7px;
}

.wdb-holiday-date-field {
  display: flex;
  align-items: center;
  gap: 5px;
  min-width: 0;
  color: var(--wdb-muted);
  font-size: 10px;
  white-space: nowrap;
}

.wdb-holiday-date-field input {
  flex: 1;
  min-width: 0;
  height: 30px;
  padding: 0 4px;
  border: 1px solid var(--wdb-border);
  border-radius: 8px;
  outline: 0;
  background: var(--wdb-surface);
  color: var(--wdb-text);
  font-family: var(--wdb-num);
  font-size: 10.5px;
}

.wdb-holiday-date-field input:focus { border-color: var(--wdb-brand); }

.wdb-holiday-adder-actions { display: flex; gap: 6px; }

.wdb-small-primary {
  height: 29px;
  padding: 0 13px;
  border: 0;
  border-radius: 8px;
  background: linear-gradient(135deg, #1d9976, #0e7c60);
  color: #f9fffb;
  font-size: 10.5px;
  font-weight: 650;
  cursor: pointer;
}

.wdb-small-ghost {
  height: 29px;
  padding: 0 10px;
  border: 0;
  border-radius: 8px;
  background: transparent;
  color: var(--wdb-muted);
  font-size: 10.5px;
  font-weight: 600;
  cursor: pointer;
}

.wdb-small-ghost:hover { background: rgba(0, 0, 0, 0.05); }

.wdb-reminder-card {
  padding: 10px 11px;
  border: 1px solid var(--wdb-border);
  border-radius: 14px;
  background: var(--wdb-surface-2);
}

.wdb-reminder-card + .wdb-reminder-card { margin-top: 8px; }

.wdb-reminder-head {
  display: flex;
  align-items: center;
  gap: 8px;
}

.wdb-reminder-icon {
  display: inline-grid;
  place-items: center;
  flex: 0 0 auto;
  width: 32px;
  height: 32px;
  border-radius: 11px;
}

.wdb-reminder-icon--lunch {
  color: #7c4803;
  background: linear-gradient(145deg, #ffe399 0%, #ffb75c 100%);
  box-shadow: 0 5px 11px -7px rgba(205, 127, 27, 0.55);
}

.wdb-reminder-icon--off {
  color: #fff7da;
  background: linear-gradient(145deg, #6675df 0%, #344595 100%);
  box-shadow: 0 5px 11px -7px rgba(53, 67, 152, 0.6);
}

.wdb-reminder-copy {
  display: flex;
  flex: 1;
  flex-direction: column;
  gap: 3px;
  min-width: 0;
}

.wdb-reminder-copy strong {
  color: var(--wdb-text);
  font-size: 12px;
  font-weight: 700;
  line-height: 1.25;
}

.wdb-reminder-copy span {
  overflow: hidden;
  text-overflow: ellipsis;
  color: var(--wdb-muted);
  font-size: 10.3px;
  line-height: 1.35;
}

.wdb-reminder-copy .wdb-off-copy {
  color: var(--dsw-alias-state-warn-primary, #b36c10);
  font-weight: 650;
  font-size: 11px;
  white-space: nowrap;
}

.wdb-switch {
  display: flex;
  align-items: center;
  flex: 0 0 auto;
  width: 38px;
  height: 22px;
  padding: 2px;
  border: 0;
  border-radius: 999px;
  background: var(--wdb-border-2);
  cursor: pointer;
  transition: background 0.18s ease;
}

.wdb-switch i {
  display: block;
  width: 18px;
  height: 18px;
  border-radius: 50%;
  background: #ffffff;
  box-shadow: 0 1px 3px rgba(0, 0, 0, 0.25);
  transition: transform 0.18s cubic-bezier(0.2, 0.9, 0.2, 1);
}

.wdb-switch.is-on { background: linear-gradient(135deg, #1a9b75, #0b765a); }
.wdb-switch.is-on i { transform: translateX(16px); }

.wdb-lunch-fields {
  display: grid;
  grid-template-columns: auto minmax(0, 1fr);
  align-items: end;
  gap: 7px 8px;
  margin-top: 9px;
}

.wdb-lunch-field {
  display: flex;
  flex-direction: column;
  gap: 4px;
  min-width: 0;
}

.wdb-lunch-field .wdb-field-label { margin-bottom: 0; }

.wdb-lunch-field .wdb-input { height: 32px; }

.wdb-inline-input {
  display: flex;
  align-items: center;
  gap: 4px;
  height: 32px;
  padding: 0 7px;
  border: 1px solid var(--wdb-border);
  border-radius: 9px;
  background: var(--wdb-surface);
  color: var(--wdb-muted);
  font-size: 10px;
  white-space: nowrap;
}

.wdb-inline-input input {
  width: 34px;
  height: 100%;
  padding: 0;
  border: 0;
  outline: 0;
  background: transparent;
  color: var(--wdb-text);
  font-family: var(--wdb-num);
  font-size: 12px;
  font-weight: 650;
  text-align: center;
}

.wdb-lunch-fields > .wdb-field-error,
.wdb-lunch-fields > .wdb-reminder-actions { grid-column: 1 / -1; }

.wdb-reminder-actions {
  display: flex;
  align-items: center;
  justify-content: space-between;
  gap: 7px;
  margin-top: 1px;
}

.wdb-reminder-example {
  color: var(--wdb-muted);
  font-size: 10px;
  line-height: 1.35;
}

.wdb-soft-btn {
  display: inline-flex;
  align-items: center;
  justify-content: center;
  flex: 0 0 auto;
  height: 28px;
  padding: 0 9px;
  border: 1px solid var(--wdb-border-2);
  border-radius: 9px;
  background: var(--wdb-surface);
  color: var(--wdb-text);
  font-size: 10.5px;
  font-weight: 650;
  line-height: 1;
  white-space: nowrap;
  cursor: pointer;
  transition: background 0.16s ease, transform 0.16s ease, border-color 0.16s ease;
}

.wdb-soft-btn:hover:not(:disabled) {
  background: var(--wdb-surface-2);
  border-color: var(--wdb-border-2);
  transform: translateY(-1px);
}

.wdb-soft-btn:disabled { opacity: 0.44; cursor: not-allowed; }

.wdb-soft-btn--gold {
  border-color: transparent;
  color: #563200;
  background: linear-gradient(135deg, #ffe38b 0%, #ffbf55 100%);
  box-shadow: 0 4px 10px -6px rgba(190, 116, 16, 0.55);
}

.wdb-soft-btn--gold:hover:not(:disabled) {
  background: linear-gradient(135deg, #ffe99c 0%, #ffc868 100%);
  border-color: transparent;
}

.wdb-reminder-off-note { margin: 9px 0 0 40px; }
.wdb-off-note { margin: 8px 0 0 40px; }

.wdb-preview-strip {
  display: grid;
  grid-template-columns: repeat(3, minmax(0, 1fr));
  margin-top: 5px;
  overflow: visible;
  border: 1px solid var(--wdb-border);
  border-radius: 13px;
  background: linear-gradient(120deg, rgba(44, 158, 122, 0.1), rgba(255, 199, 86, 0.11));
}

.wdb-preview-cell {
  display: flex;
  flex-direction: column;
  align-items: center;
  gap: 3px;
  min-width: 0;
  padding: 9px 6px 8px;
  border-right: 1px solid var(--wdb-border);
  text-align: center;
}

.wdb-preview-cell:last-child { border-right: 0; }

.wdb-preview-cell span {
  color: var(--wdb-muted);
  font-size: 10px;
  line-height: 1.25;
  white-space: nowrap;
}

.wdb-preview-cell b {
  max-width: 100%;
  color: var(--wdb-text);
  font-family: var(--wdb-num);
  font-size: 10px;
  font-size: clamp(9px, 2.9vw, 11px);
  font-weight: 750;
  line-height: 1.3;
  letter-spacing: -0.015em;
  font-variant-numeric: tabular-nums;
  white-space: nowrap;
}

.wdb-settings-foot {
  flex: 0 0 auto;
  padding: 10px 16px 12px;
  border-top: 1px solid var(--wdb-border);
  background: var(--wdb-surface);
}

.wdb-form-summary {
  display: flex;
  align-items: flex-start;
  gap: 5px;
  margin: 0 0 7px;
  color: var(--wdb-error);
  font-size: 11px;
  line-height: 1.45;
}

.wdb-form-summary .wdb-icon { margin-top: 1px; }

.wdb-save-btn {
  display: flex;
  align-items: center;
  justify-content: center;
  gap: 6px;
  width: 100%;
  height: 43px;
  padding: 0 12px;
  border: 0;
  border-radius: 14px;
  color: #f9fffb;
  background: linear-gradient(135deg, #0f8f6a 0%, #169f78 48%, #3ba65d 100%);
  box-shadow: 0 12px 24px -12px rgba(10, 123, 88, 0.72), inset 0 1px 0 rgba(255, 255, 255, 0.22);
  font-size: 12.5px;
  font-weight: 750;
  line-height: 1;
  letter-spacing: 0.01em;
  cursor: pointer;
  transition: transform 0.16s ease, filter 0.16s ease, box-shadow 0.16s ease;
}

.wdb-save-btn:hover {
  transform: translateY(-1px);
  filter: brightness(1.04);
  box-shadow: 0 15px 26px -12px rgba(10, 123, 88, 0.8), inset 0 1px 0 rgba(255, 255, 255, 0.22);
}

.wdb-save-btn:active { transform: translateY(0); }

.wdb-privacy {
  display: flex;
  align-items: center;
  justify-content: center;
  gap: 4px;
  margin: 7px 0 0;
  color: var(--wdb-muted);
  font-size: 10px;
  line-height: 1.35;
  text-align: center;
  opacity: 0.88;
}

.wdb-toast {
  position: fixed;
  left: 50%;
  bottom: 26px;
  z-index: 2147480000;
  display: flex;
  align-items: center;
  gap: 6px;
  max-width: calc(100vw - 28px);
  padding: 9px 14px;
  border-radius: 999px;
  background: var(--dsw-alias-label-primary, #1c2c25);
  color: var(--dsw-alias-bg-base, #fffdf8);
  box-shadow: 0 12px 30px -10px rgba(0, 0, 0, 0.45);
  font-size: 11.5px;
  font-weight: 600;
  line-height: 1.35;
  letter-spacing: 0.01em;
  white-space: nowrap;
  transform: translateX(-50%);
  animation: wdb-toast-in 0.22s ease both;
  pointer-events: none;
}

/* ── 弹窗：共用 ─────────────────────────────────────────────────────────── */

.wdb-modal-layer {
  position: fixed;
  inset: 0;
  z-index: 2147480000;
  display: grid;
  place-items: center;
  padding: 24px;
  overflow-y: auto;
  background: rgba(4, 12, 10, 0.74);
  backdrop-filter: blur(5px) saturate(0.9);
  -webkit-backdrop-filter: blur(5px) saturate(0.9);
  color: var(--wdb-text);
  animation: wdb-backdrop-in 0.22s ease both;
  pointer-events: auto;
}

.wdb-modal-layer--lunch {
  background: rgba(37, 22, 6, 0.5);
  backdrop-filter: blur(4px);
  -webkit-backdrop-filter: blur(4px);
}

.wdb-preview-flag {
  position: absolute;
  top: 16px;
  right: 58px;
  z-index: 8;
  padding: 5px 9px;
  border: 1px solid rgba(255, 255, 255, 0.6);
  border-radius: 999px;
  background: rgba(255, 255, 255, 0.85);
  color: #78400b;
  box-shadow: 0 4px 14px rgba(0, 0, 0, 0.18);
  font-size: 10px;
  font-weight: 700;
  line-height: 1.15;
  letter-spacing: 0.04em;
  white-space: nowrap;
  backdrop-filter: blur(8px);
  -webkit-backdrop-filter: blur(8px);
}

.wdb-preview-flag--gold {
  border-color: rgba(255, 225, 138, 0.35);
  background: rgba(20, 18, 8, 0.68);
  color: #ffe18a;
}

.wdb-pop-close {
  position: absolute;
  top: 13px;
  right: 13px;
  z-index: 9;
  display: grid;
  place-items: center;
  width: 34px;
  height: 34px;
  padding: 0;
  border-radius: 50%;
  cursor: pointer;
  transition: transform 0.16s ease, background 0.16s ease;
}

.wdb-pop-close:hover { transform: rotate(6deg); }

.wdb-pop-close--warm {
  border: 1px solid rgba(190, 132, 58, 0.2);
  background: rgba(255, 255, 255, 0.58);
  color: #9a6b34;
}

.wdb-pop-close--warm:hover { background: rgba(255, 255, 255, 0.9); }

.wdb-pop-close--gold {
  border: 1px solid rgba(255, 255, 255, 0.22);
  background: rgba(4, 18, 15, 0.6);
  color: #fff4d1;
  backdrop-filter: blur(8px);
  -webkit-backdrop-filter: blur(8px);
}

.wdb-pop-close--gold:hover { background: rgba(0, 0, 0, 0.74); }

/* ── 午休弹窗 ───────────────────────────────────────────────────────────── */

.wdb-lunch-pop {
  position: relative;
  isolation: isolate;
  width: min(470px, calc(100vw - 32px));
  max-height: calc(100vh - 32px);
  max-height: calc(100dvh - 32px);
  padding: 27px 30px 26px;
  overflow-x: hidden;
  overflow-y: auto;
  border: 1px solid rgba(255, 215, 150, 0.92);
  border-radius: 28px;
  outline: none;
  background: linear-gradient(148deg, #fffcf3 0%, #fff6e2 55%, #ffebc9 100%);
  color: #4d2b0d;
  box-shadow: 0 32px 82px -24px rgba(45, 19, 0, 0.58), inset 0 1px 0 rgba(255, 255, 255, 0.86);
  text-align: center;
  animation: wdb-pop-in 0.42s cubic-bezier(0.2, 1.12, 0.3, 1) both;
}

.wdb-lunch-sun {
  position: absolute;
  z-index: -1;
  border-radius: 50%;
  pointer-events: none;
}

.wdb-lunch-sun--a {
  top: -64px;
  right: -50px;
  width: 188px;
  height: 188px;
  background: radial-gradient(circle, rgba(255, 180, 69, 0.36), rgba(255, 180, 69, 0) 68%);
}

.wdb-lunch-sun--b {
  bottom: -72px;
  left: -57px;
  width: 190px;
  height: 190px;
  background: radial-gradient(circle, rgba(255, 130, 91, 0.2), rgba(255, 130, 91, 0) 70%);
}

.wdb-lunch-art {
  position: relative;
  display: grid;
  place-items: center;
  width: 100px;
  height: 96px;
  margin: 0 auto 3px;
}

.wdb-lunch-art-bowl {
  position: relative;
  z-index: 2;
  display: grid;
  place-items: center;
  width: 66px;
  height: 66px;
  border-radius: 24px;
  color: #6d3806;
  background: linear-gradient(145deg, #ffd879 0%, #ffb45a 55%, #ff9947 100%);
  box-shadow: inset 0 2px 0 rgba(255, 255, 255, 0.58), 0 14px 25px -12px rgba(187, 100, 14, 0.68);
  animation: wdb-bowl-bob 2.8s ease-in-out infinite;
}

.wdb-lunch-art-ring {
  position: absolute;
  border-radius: 50%;
  pointer-events: none;
}

.wdb-lunch-art-ring--one {
  width: 91px;
  height: 91px;
  border: 1px dashed rgba(218, 143, 42, 0.38);
  animation: wdb-slow-spin 26s linear infinite;
}

.wdb-lunch-art-ring--two {
  width: 106px;
  height: 106px;
  border: 1px dotted rgba(218, 143, 42, 0.23);
  animation: wdb-slow-spin 36s linear infinite reverse;
}

.wdb-lunch-art-spark {
  position: absolute;
  z-index: 3;
  color: #e69b2c;
  animation: wdb-sparkle-pop 2.4s ease-in-out infinite;
}

.wdb-lunch-art-spark--a { top: 6px; right: 3px; }
.wdb-lunch-art-spark--b { bottom: 10px; left: 2px; color: #f08c4c; animation-delay: -1.1s; }

.wdb-lunch-kicker {
  position: relative;
  z-index: 1;
  display: inline-block;
  margin-bottom: 8px;
  padding: 5px 11px;
  border: 1px solid rgba(209, 155, 78, 0.28);
  border-radius: 999px;
  background: rgba(255, 255, 255, 0.56);
  color: #a36622;
  font-size: 11px;
  font-weight: 700;
  line-height: 1.25;
  letter-spacing: 0.055em;
}

.wdb-lunch-title {
  position: relative;
  z-index: 1;
  margin: 0 0 8px;
  overflow-wrap: anywhere;
  color: #4c2b0c;
  font-size: clamp(34px, 7.5vw, 50px);
  font-weight: 900;
  line-height: 1.14;
  letter-spacing: -0.03em;
  text-shadow: 0 2px 0 rgba(255, 255, 255, 0.66);
}

.wdb-lunch-desc {
  position: relative;
  z-index: 1;
  max-width: 352px;
  margin: 0 auto 13px;
  color: #7e5a37;
  font-size: 12.5px;
  line-height: 1.7;
}

.wdb-lunch-meta {
  position: relative;
  z-index: 1;
  display: flex;
  flex-wrap: wrap;
  justify-content: center;
  gap: 7px;
  margin-bottom: 17px;
}

.wdb-lunch-meta span {
  display: inline-flex;
  align-items: center;
  gap: 4px;
  padding: 5px 9px;
  border: 1px solid rgba(201, 146, 70, 0.2);
  border-radius: 999px;
  background: rgba(255, 255, 255, 0.56);
  color: #8a5a21;
  font-size: 10.5px;
  font-weight: 500;
  line-height: 1.25;
  white-space: nowrap;
}

.wdb-lunch-btn {
  position: relative;
  z-index: 1;
  min-width: 210px;
  height: 46px;
  padding: 0 24px;
  border: 0;
  border-radius: 14px;
  background: linear-gradient(135deg, #ffbf56 0%, #ff9a3e 55%, #ff7f32 100%);
  color: #4d2600;
  box-shadow: 0 12px 24px -12px rgba(224, 115, 33, 0.72), inset 0 1px 0 rgba(255, 255, 255, 0.55);
  font-size: 13.5px;
  font-weight: 800;
  line-height: 1;
  letter-spacing: 0.02em;
  cursor: pointer;
  transition: transform 0.15s ease, filter 0.15s ease;
}

.wdb-lunch-btn:hover { transform: translateY(-1px); filter: brightness(1.03); }

.wdb-lunch-pop .wdb-preview-flag {
  top: 16px;
  right: auto;
  left: 16px;
  border-color: rgba(175, 111, 35, 0.18);
  background: #fff8e5;
  color: #8c5719;
  box-shadow: none;
  backdrop-filter: none;
}

/* ── 下班弹窗：Agnes 主视觉 + 动效 ─────────────────────────────────────── */

.wdb-money-pop {
  position: relative;
  isolation: isolate;
  width: min(900px, calc(100vw - 36px));
  aspect-ratio: 16 / 9;
  max-height: calc(100vh - 36px);
  max-height: calc(100dvh - 36px);
  overflow: hidden;
  border: 1px solid rgba(255, 218, 118, 0.58);
  border-radius: 28px;
  outline: none;
  background: #081612;
  box-shadow: 0 42px 105px -30px rgba(0, 0, 0, 0.88), 0 0 0 1px rgba(255, 225, 138, 0.1), 0 0 88px -22px rgba(255, 187, 54, 0.5);
  animation: wdb-pop-in 0.5s cubic-bezier(0.18, 0.9, 0.28, 1.16) both;
}

.wdb-money-pop::after {
  content: "";
  position: absolute;
  z-index: 2;
  inset: -34%;
  background: linear-gradient(112deg, transparent 38%, rgba(255, 232, 165, 0.12) 45%, rgba(255, 250, 220, 0.31) 50%, rgba(255, 232, 165, 0.12) 55%, transparent 62%);
  mix-blend-mode: screen;
  transform: translateX(-76%);
  animation: wdb-light-sweep 5.6s ease-in-out infinite;
  pointer-events: none;
}

.wdb-money-bg {
  position: absolute;
  inset: 0;
  z-index: 0;
  background-image: url("data:image/webp;base64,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");
  background-repeat: no-repeat;
  background-position: center 44%;
  background-size: cover;
  transform: scale(1.045);
  animation: wdb-hero-drift 16s ease-in-out infinite alternate;
  will-change: transform;
}

.wdb-money-shade {
  position: absolute;
  inset: 0;
  z-index: 1;
  background:
    linear-gradient(90deg, rgba(4, 17, 14, 0.98) 0%, rgba(4, 17, 14, 0.94) 27%, rgba(4, 17, 14, 0.66) 44%, rgba(4, 17, 14, 0.09) 64%, rgba(4, 17, 14, 0) 82%),
    linear-gradient(0deg, rgba(4, 14, 11, 0.86) 0%, rgba(4, 14, 11, 0) 41%),
    linear-gradient(180deg, rgba(4, 14, 11, 0.3) 0%, rgba(4, 14, 11, 0) 26%);
  pointer-events: none;
}

.wdb-money-sparkles {
  position: absolute;
  inset: 0;
  z-index: 2;
  opacity: 0.55;
  background-image:
    radial-gradient(circle at 23% 18%, rgba(255, 233, 153, 0.9) 0 1.3px, transparent 2.3px),
    radial-gradient(circle at 49% 72%, rgba(255, 238, 169, 0.8) 0 1.1px, transparent 2.1px),
    radial-gradient(circle at 77% 37%, rgba(255, 240, 183, 0.75) 0 1px, transparent 2px);
  background-size: 113px 91px, 167px 131px, 221px 179px;
  mix-blend-mode: screen;
  animation: wdb-sparkle 3.8s ease-in-out infinite alternate;
  pointer-events: none;
}

.wdb-rain {
  position: absolute;
  inset: 0;
  z-index: 3;
  overflow: hidden;
  pointer-events: none;
}

.wdb-rain-bill {
  position: absolute;
  top: -42px;
  display: grid;
  place-items: center;
  width: 38px;
  height: 22px;
  border: 1px solid rgba(246, 238, 176, 0.76);
  border-radius: 3px;
  background: linear-gradient(135deg, #d7f0b5 0%, #8ac679 45%, #559c61 100%);
  color: #2c6d3e;
  box-shadow: 0 3px 10px rgba(0, 0, 0, 0.25);
  font-family: Georgia, "Times New Roman", serif;
  font-weight: 700;
  font-size: 12px;
  opacity: 0.9;
  animation-name: wdb-bill-fall;
  animation-timing-function: linear;
  animation-iteration-count: infinite;
  transform: rotate(var(--wdb-rot)) scale(var(--wdb-scale));
  will-change: transform, opacity;
}

.wdb-rain-bill--tone1 {
  background: linear-gradient(135deg, #f7f0b0 0%, #c7d47c 45%, #73aa68 100%);
  color: #346d3f;
}

.wdb-rain-bill i {
  display: grid;
  place-items: center;
  width: 17px;
  height: 17px;
  border: 1px solid currentColor;
  border-radius: 50%;
  font-size: 11px;
  font-style: normal;
  line-height: 1;
  opacity: 0.8;
}

.wdb-money-content {
  position: relative;
  z-index: 4;
  display: flex;
  flex-direction: column;
  align-items: flex-start;
  justify-content: center;
  width: 58%;
  height: 100%;
  padding: 30px 10px 24px 40px;
}

.wdb-off-kicker {
  display: inline-flex;
  align-items: center;
  gap: 7px;
  margin-bottom: 11px;
  padding: 6px 12px;
  border: 1px solid rgba(255, 222, 129, 0.35);
  border-radius: 999px;
  background: rgba(255, 211, 105, 0.12);
  color: #ffe9ab;
  font-size: 11px;
  font-weight: 700;
  line-height: 1.2;
  letter-spacing: 0.065em;
  white-space: nowrap;
  backdrop-filter: blur(10px);
  -webkit-backdrop-filter: blur(10px);
}

.wdb-off-kicker-dot {
  width: 6px;
  height: 6px;
  border-radius: 50%;
  background: #ffd762;
  box-shadow: 0 0 0 4px rgba(255, 209, 94, 0.15);
  animation: wdb-live-pulse 1.5s ease-in-out infinite;
}

.wdb-off-title {
  margin: 0 0 11px;
  color: #fff9ea;
  font-family: var(--wdb-font);
  font-weight: 900;
  line-height: 0.98;
  letter-spacing: -0.04em;
  white-space: nowrap;
  text-shadow: 0 3px 0 rgba(34, 20, 4, 0.55), 0 10px 28px rgba(0, 0, 0, 0.56);
}

.wdb-off-title-line1 {
  display: block;
  color: #fffaf0;
  font-size: 60px;
  line-height: 0.98;
  animation: wdb-title-in 0.52s 0.12s cubic-bezier(0.18, 0.9, 0.28, 1.18) both;
}

.wdb-off-title-line2 {
  display: block;
  padding-right: 8px;
  color: #ffd563;
  background: linear-gradient(180deg, #fffad5 0%, #ffe389 34%, #ffc13e 65%, #ff9f22 100%);
  -webkit-background-clip: text;
  background-clip: text;
  -webkit-text-fill-color: transparent;
  font-size: 92px;
  line-height: 1.02;
  letter-spacing: -0.035em;
  filter: drop-shadow(0 4px 0 rgba(73, 35, 0, 0.72)) drop-shadow(0 10px 22px rgba(0, 0, 0, 0.4));
  animation: wdb-title-in-gold 0.56s 0.2s cubic-bezier(0.18, 0.9, 0.28, 1.18) both;
  transform-origin: left center;
}

.wdb-off-desc {
  max-width: 380px;
  margin: 0 0 13px;
  color: rgba(255, 247, 225, 0.92);
  font-size: 13.5px;
  font-weight: 500;
  line-height: 1.65;
  letter-spacing: 0.015em;
  text-shadow: 0 2px 8px rgba(0, 0, 0, 0.66);
}

.wdb-off-meta {
  display: inline-flex;
  align-items: baseline;
  flex-wrap: wrap;
  gap: 8px;
  row-gap: 4px;
  max-width: 100%;
  margin-bottom: 16px;
  padding: 7px 12px;
  border: 1px solid rgba(255, 255, 255, 0.14);
  border-radius: 12px;
  background: rgba(6, 23, 18, 0.56);
  color: rgba(255, 248, 230, 0.72);
  font-size: 11px;
  line-height: 1.25;
  white-space: normal;
  backdrop-filter: blur(10px);
  -webkit-backdrop-filter: blur(10px);
}

.wdb-off-meta b {
  color: #ffe58c;
  font-family: var(--wdb-num);
  font-size: 18px;
  font-weight: 760;
  line-height: 1;
  letter-spacing: 0.01em;
  font-variant-numeric: tabular-nums;
  white-space: nowrap;
}

.wdb-off-meta em {
  margin-left: 2px;
  padding-left: 9px;
  border-left: 1px solid rgba(255, 255, 255, 0.16);
  color: rgba(255, 248, 230, 0.58);
  font-size: 10.5px;
  font-style: normal;
}

.wdb-off-actions {
  display: flex;
  flex-wrap: wrap;
  gap: 9px;
}

.wdb-gold-btn {
  position: relative;
  height: 46px;
  padding: 0 21px;
  overflow: hidden;
  border: 0;
  border-radius: 14px;
  background: linear-gradient(135deg, #fff2a8 0%, #ffd35a 40%, #ffae28 100%);
  color: #4a2b00;
  box-shadow: 0 10px 24px -8px rgba(255, 178, 39, 0.61), inset 0 1px 0 rgba(255, 255, 255, 0.72);
  font-size: 13px;
  font-weight: 800;
  line-height: 1;
  letter-spacing: 0.02em;
  white-space: nowrap;
  cursor: pointer;
  transition: transform 0.16s ease, filter 0.16s ease;
}

.wdb-gold-btn::after {
  content: "";
  position: absolute;
  inset: 0;
  background: linear-gradient(110deg, transparent 28%, rgba(255, 255, 255, 0.52) 46%, transparent 64%);
  transform: translateX(-110%);
  animation: wdb-button-sheen 4.4s 1.2s ease-in-out infinite;
  pointer-events: none;
}

.wdb-gold-btn:hover { transform: translateY(-1px); filter: brightness(1.04); }

.wdb-glass-btn {
  height: 46px;
  padding: 0 16px;
  border: 1px solid rgba(255, 255, 255, 0.26);
  border-radius: 14px;
  background: rgba(7, 22, 18, 0.42);
  color: rgba(255, 250, 235, 0.9);
  font-size: 11.5px;
  font-weight: 600;
  line-height: 1;
  white-space: nowrap;
  cursor: pointer;
  backdrop-filter: blur(10px);
  -webkit-backdrop-filter: blur(10px);
  transition: background 0.16s ease, transform 0.16s ease;
}

.wdb-glass-btn:hover { background: rgba(7, 22, 18, 0.68); transform: translateY(-1px); }

.wdb-credit {
  max-width: 390px;
  margin-top: 10px;
  color: rgba(255, 244, 220, 0.58);
  font-size: 10px;
  line-height: 1.45;
  letter-spacing: 0.015em;
}

/* ── 动画 ───────────────────────────────────────────────────────────────── */

@keyframes wdb-tick {
  0%, 100% { transform: translateY(0) scale(1); filter: brightness(1); }
  46% { transform: translateY(-0.7px) scale(1.009); filter: brightness(1.1); }
}

@keyframes wdb-live-pulse {
  0%, 100% { opacity: 1; transform: scale(1); }
  50% { opacity: 0.52; transform: scale(0.78); }
}

@keyframes wdb-panel-in {
  from { opacity: 0; transform: translateY(-7px) scale(0.97); }
  to { opacity: 1; transform: translateY(0) scale(1); }
}

@keyframes wdb-toast-in {
  from { opacity: 0; transform: translate(-50%, 8px); }
  to { opacity: 1; transform: translate(-50%, 0); }
}

@keyframes wdb-backdrop-in {
  from { opacity: 0; }
  to { opacity: 1; }
}

@keyframes wdb-pop-in {
  from { opacity: 0; transform: translateY(18px) scale(0.93); }
  to { opacity: 1; transform: translateY(0) scale(1); }
}

@keyframes wdb-bowl-bob {
  0%, 100% { transform: translateY(0) rotate(-4deg); }
  50% { transform: translateY(-6px) rotate(4deg); }
}

@keyframes wdb-slow-spin {
  to { transform: rotate(360deg); }
}

@keyframes wdb-sparkle-pop {
  0%, 100% { opacity: 0.42; transform: scale(0.84) rotate(0deg); }
  50% { opacity: 1; transform: scale(1.16) rotate(18deg); }
}

@keyframes wdb-hero-drift {
  from { transform: translate3d(0, 0, 0) scale(1.045); }
  to { transform: translate3d(-0.9%, -0.6%, 0) scale(1.105); }
}

@keyframes wdb-light-sweep {
  0%, 20% { transform: translateX(-76%); opacity: 0; }
  30% { opacity: 1; }
  57% { transform: translateX(76%); opacity: 0; }
  100% { transform: translateX(76%); opacity: 0; }
}

@keyframes wdb-sparkle {
  from { opacity: 0.28; transform: translateY(0) scale(0.98); }
  to { opacity: 0.68; transform: translateY(-7px) scale(1.03); }
}

@keyframes wdb-bill-fall {
  0% { transform: translate3d(0, -40px, 0) rotate(var(--wdb-rot)) scale(var(--wdb-scale)); opacity: 0; }
  8% { opacity: 0.94; }
  50% { transform: translate3d(28px, 270px, 0) rotate(calc(var(--wdb-rot) + 140deg)) scale(var(--wdb-scale)); }
  100% { transform: translate3d(-12px, 575px, 0) rotate(calc(var(--wdb-rot) + 320deg)) scale(var(--wdb-scale)); opacity: 0; }
}

@keyframes wdb-title-in {
  from { opacity: 0; transform: translateY(20px) scale(0.95); }
  to { opacity: 1; transform: translateY(0) scale(1); }
}

@keyframes wdb-title-in-gold {
  from { opacity: 0; transform: translateY(24px) scale(0.9) rotate(-2deg); }
  60% { opacity: 1; transform: translateY(-3px) scale(1.035) rotate(1deg); }
  to { opacity: 1; transform: translateY(0) scale(1) rotate(0deg); }
}

@keyframes wdb-button-sheen {
  0%, 55% { transform: translateX(-110%); }
  82%, 100% { transform: translateX(110%); }
}

/* ── 响应式 ─────────────────────────────────────────────────────────────── */

@media (max-width: 620px) {
  .wdb-layer {
    top: 8px;
    right: 8px;
    left: 8px;
    align-items: flex-end;
    width: auto;
    max-width: none;
  }

  .wdb-panel {
    width: 100%;
    max-width: none;
    max-height: calc(100vh - 68px);
    max-height: calc(100dvh - 68px);
    border-radius: 22px;
  }

  .wdb-head--main { padding: 13px 13px 10px; }
  .wdb-main-scroll { padding: 0 12px 12px; }
  .wdb-head--settings { padding: 12px 13px 9px; }
  .wdb-settings-scroll { padding-left: 13px; padding-right: 13px; }
  .wdb-settings-foot { padding-left: 13px; padding-right: 13px; }
  .wdb-title { font-size: 18px; }

  .wdb-modal-layer {
    align-items: center;
    padding: 12px;
  }

  .wdb-lunch-pop {
    width: min(470px, calc(100vw - 24px));
    padding: 24px 20px 22px;
    border-radius: 24px;
  }

  .wdb-lunch-art { height: 88px; margin-bottom: 2px; }
  .wdb-lunch-desc { font-size: 12px; line-height: 1.65; }

  .wdb-money-pop {
    width: 100%;
    min-height: 540px;
    aspect-ratio: auto;
    max-height: calc(100vh - 24px);
    max-height: calc(100dvh - 24px);
    overflow-y: auto;
    border-radius: 24px;
  }

  .wdb-money-bg { background-position: 56% 43%; }

  .wdb-money-shade {
    background:
      linear-gradient(0deg, rgba(4, 17, 14, 0.98) 0%, rgba(4, 17, 14, 0.93) 44%, rgba(4, 17, 14, 0.46) 72%, rgba(4, 17, 14, 0.06) 100%),
      linear-gradient(180deg, rgba(4, 17, 14, 0.2) 0%, rgba(4, 17, 14, 0) 22%);
  }

  .wdb-money-content {
    justify-content: flex-end;
    width: 100%;
    min-height: 540px;
    padding: 34px 21px 20px;
  }

  .wdb-off-title-line1 { font-size: 46px; }
  .wdb-off-title-line2 { font-size: 72px; }
  .wdb-off-desc { max-width: 340px; font-size: 12.5px; line-height: 1.6; }
  .wdb-off-actions { gap: 8px; }
  .wdb-gold-btn { height: 44px; padding: 0 17px; font-size: 12.5px; }
  .wdb-glass-btn { height: 44px; padding: 0 13px; font-size: 11px; }
  .wdb-credit { max-width: 310px; font-size: 9.5px; }
}

@media (max-width: 370px) {
  .wdb-block-head { flex-wrap: wrap; gap: 2px 8px; }
  .wdb-block-note { text-align: left; }
  .wdb-off-title-line1 { font-size: 42px; }
  .wdb-off-title-line2 { font-size: 66px; }
  .wdb-count-card { padding-left: 9px; padding-right: 9px; }
  .wdb-duration { gap: 1px; }
  .wdb-duration b { font-size: 19px; }
  .wdb-duration small { font-size: 9px; margin-right: 1px; }
}

@media (max-height: 560px) and (min-width: 621px) {
  .wdb-modal-layer { padding: 10px; }

  .wdb-money-pop {
    width: min(820px, calc(100vw - 20px));
    min-height: 450px;
    max-height: calc(100vh - 20px);
    max-height: calc(100dvh - 20px);
    overflow-y: auto;
    aspect-ratio: auto;
  }

  .wdb-money-bg { background-position: center 42%; }

  .wdb-money-shade {
    background:
      linear-gradient(90deg, rgba(4, 17, 14, 0.98) 0%, rgba(4, 17, 14, 0.94) 30%, rgba(4, 17, 14, 0.68) 48%, rgba(4, 17, 14, 0.09) 69%, rgba(4, 17, 14, 0) 84%),
      linear-gradient(0deg, rgba(4, 14, 11, 0.86) 0%, rgba(4, 14, 11, 0) 44%);
  }

  .wdb-money-content {
    width: 60%;
    min-height: 450px;
    justify-content: flex-end;
    padding: 20px 8px 16px 30px;
  }

  .wdb-off-kicker { margin-bottom: 6px; padding: 5px 9px; font-size: 10px; }
  .wdb-off-title-line1 { font-size: 43px; }
  .wdb-off-title-line2 { font-size: 67px; }
  .wdb-off-desc { margin-bottom: 8px; font-size: 11.5px; line-height: 1.5; }
  .wdb-off-meta { margin-bottom: 9px; padding: 5px 9px; }
  .wdb-off-meta b { font-size: 15px; }
  .wdb-gold-btn, .wdb-glass-btn { height: 40px; }
  .wdb-gold-btn { padding: 0 15px; font-size: 12px; }
  .wdb-glass-btn { padding: 0 12px; font-size: 10.5px; }
  .wdb-credit { margin-top: 6px; font-size: 9px; }
  .wdb-lunch-pop { padding-top: 18px; padding-bottom: 18px; }
  .wdb-lunch-art { height: 72px; width: 82px; }
  .wdb-lunch-art-bowl { width: 54px; height: 54px; border-radius: 19px; }
  .wdb-lunch-art-ring--one { width: 76px; height: 76px; }
  .wdb-lunch-art-ring--two { width: 90px; height: 90px; }
  .wdb-lunch-title { font-size: 38px; }
  .wdb-lunch-desc { line-height: 1.5; margin-bottom: 8px; }
  .wdb-lunch-meta { margin-bottom: 10px; }
}

@media (prefers-reduced-motion: reduce) {
  .wdb-layer *,
  .wdb-modal-layer *,
  .wdb-money-pop::after {
    animation-duration: 0.001ms !important;
    animation-iteration-count: 1 !important;
    transition-duration: 0.001ms !important;
  }

  .wdb-rain { display: none; }
  .wdb-money-bg { transform: scale(1.045); }
  .wdb-off-title-line2 { filter: none; }
  .wdb-panel, .wdb-lunch-pop, .wdb-money-pop { opacity: 1; }
}

/* ── 独立 Windows 桌面版壳样式（追加在插件样式之后） ───────────────────── */

html,
body {
  width: 100%;
  height: 100%;
  margin: 0;
  padding: 0;
  overflow: hidden;
  color-scheme: light;
  background:
    radial-gradient(520px 320px at 92% 0%, rgba(255, 225, 173, 0.32), transparent 70%),
    linear-gradient(140deg, #f3f6f0 0%, #edf2eb 54%, #f5f2e8 100%);
  user-select: none;
}

#wb-root {
  width: 100%;
  height: 100%;
}

input,
textarea {
  user-select: text;
}

/* The standalone window follows the natural widget size at every width. */
.wdb-layer {
  top: 8px !important;
  right: 8px !important;
  left: auto !important;
  align-items: flex-end !important;
  width: max-content !important;
  max-width: none !important;
}

.wdb-panel {
  width: 392px !important;
  max-width: none !important;
  max-height: calc(100vh - 72px) !important;
  max-height: calc(100dvh - 72px) !important;
  box-shadow: 0 30px 70px -28px rgba(6, 31, 23, 0.46), 0 14px 32px -18px rgba(6, 31, 23, 0.25), 0 0 0 1px rgba(255, 255, 255, 0.55) inset;
}

/* ── 联网更新节假日卡片 ───────────────────────────────────────────────── */

.wdb-holiday-sync {
  margin: 0 0 10px;
  padding: 10px 10px 8px;
  border: 1px solid rgba(28, 142, 109, 0.22);
  border-radius: 14px;
  background:
    radial-gradient(200px 90px at 100% 0%, rgba(255, 221, 131, 0.26), transparent 70%),
    linear-gradient(125deg, rgba(228, 247, 237, 0.96) 0%, rgba(238, 247, 250, 0.94) 100%);
  box-shadow: inset 0 1px 0 rgba(255, 255, 255, 0.7), 0 6px 14px -12px rgba(16, 102, 80, 0.35);
}

.wdb-holiday-sync-main {
  display: flex;
  align-items: center;
  gap: 8px;
}

.wdb-holiday-sync-icon {
  display: inline-grid;
  place-items: center;
  flex: 0 0 auto;
  width: 33px;
  height: 33px;
  border-radius: 11px;
  color: #f4fffa;
  background: linear-gradient(145deg, #38b28d 0%, #15806a 100%);
  box-shadow: inset 0 1px 0 rgba(255, 255, 255, 0.38), 0 6px 12px -7px rgba(16, 112, 86, 0.65);
}

.wdb-holiday-sync-copy {
  display: flex;
  flex: 1;
  flex-direction: column;
  gap: 2px;
  min-width: 0;
}

.wdb-holiday-sync-copy strong {
  color: #1d4738;
  font-size: 12px;
  font-weight: 750;
  line-height: 1.3;
  letter-spacing: -0.005em;
}

.wdb-holiday-sync-copy span {
  color: #5a7a6e;
  font-size: 10.5px;
  line-height: 1.45;
}

.wdb-sync-btn {
  display: inline-flex;
  align-items: center;
  justify-content: center;
  flex: 0 0 auto;
  gap: 4px;
  height: 32px;
  padding: 0 10px;
  border: 0;
  border-radius: 10px;
  background: linear-gradient(135deg, #1a9d78 0%, #0e7b61 100%);
  color: #f8fffb;
  box-shadow: 0 7px 14px -9px rgba(8, 108, 81, 0.78), inset 0 1px 0 rgba(255, 255, 255, 0.22);
  font-size: 11px;
  font-weight: 750;
  line-height: 1;
  white-space: nowrap;
  cursor: pointer;
  transition: transform 0.16s ease, filter 0.16s ease;
}

.wdb-sync-btn:hover:not(:disabled) {
  transform: translateY(-1px);
  filter: brightness(1.05);
}

.wdb-sync-btn:disabled {
  opacity: 0.64;
  cursor: wait;
}

.wdb-sync-btn:disabled .wdb-icon {
  animation: wdb-slow-spin 1.05s linear infinite;
}

.wdb-sync-status {
  display: flex;
  flex-direction: column;
  gap: 3px;
  margin-top: 8px;
  padding: 8px 9px;
  border: 1px solid rgba(24, 116, 87, 0.16);
  border-radius: 10px;
  background: rgba(255, 255, 255, 0.7);
  color: #385d50;
  font-size: 11.5px;
  line-height: 1.5;
}

.wdb-sync-status strong {
  font-size: 12px;
  font-weight: 720;
  line-height: 1.5;
}

.wdb-sync-status span {
  color: #5b746b;
  font-size: 11px;
  line-height: 1.5;
}

.wdb-sync-status--success {
  border-color: rgba(32, 145, 105, 0.24);
  background: rgba(227, 248, 237, 0.94);
  color: #1e5d46;
}

.wdb-sync-status--info {
  border-color: rgba(73, 113, 166, 0.2);
  background: rgba(237, 244, 255, 0.92);
  color: #35577f;
}

.wdb-sync-status--info span { color: #5e7490; }

.wdb-sync-status--error {
  border-color: rgba(206, 86, 65, 0.26);
  background: #fff1ed;
  color: #943f30;
}

.wdb-sync-status--error span { color: #9a6158; }

.wdb-sync-status--loading {
  border-color: rgba(182, 128, 42, 0.22);
  background: #fff8e8;
  color: #81550f;
}

.wdb-sync-source {
  margin: 6px 2px 0;
  color: #748a82;
  font-size: 10.5px;
  line-height: 1.5;
}

/* ── 窄窗口里的下班弹窗：完整展示 Agnes 五人横幅，文字放在下方 ───────── */

.wdb-money-pop {
  width: 100%;
  min-height: 640px;
  max-height: calc(100vh - 24px);
  max-height: calc(100dvh - 24px);
  aspect-ratio: auto;
  overflow-x: hidden;
  overflow-y: auto;
  border-radius: 24px;
}

.wdb-money-content {
  justify-content: flex-end;
  width: 100%;
  height: auto;
  min-height: 640px;
  padding: 32px 21px 20px;
}

.wdb-money-bg {
  background-color: #071713;
  background-position: center top;
  background-repeat: no-repeat;
  background-size: 100% auto;
  transform: none;
  animation: wdb-narrow-breathe 6s ease-in-out infinite alternate;
}

.wdb-money-shade {
  background: linear-gradient(180deg,
    rgba(4, 17, 14, 0) 0%,
    rgba(4, 17, 14, 0.02) 22%,
    rgba(4, 17, 14, 0.5) 29%,
    rgba(4, 17, 14, 0.93) 37%,
    #04110e 47%,
    #04110e 100%);
}

/* The sweep pseudo-element deliberately extends beyond the card. In the
   scrollable narrow-window variant that overflow would show a misleading
   scrollbar, so keep the other three live animation layers and drop the sweep. */
.wdb-money-pop::after {
  display: none;
}

@keyframes wdb-narrow-breathe {
  from { filter: brightness(0.97) saturate(1); }
  to { filter: brightness(1.055) saturate(1.06); }
}
`;var Jf="dsh.workday-booster.settings.v1",Kf="dsh.workday-booster.ui.v1",Wf="dsh.workday-booster.fired.v1",Xh=100,l2=6e4,Ff=5,a2=864e5,Uu=1e8,wa=180,xa=36,Ru=40,Sa=null,u2=/^(\d{4})-(\d{2})-(\d{2})$/,Cu=/^([01]\d|2[0-3]):([0-5]\d)$/,i2=["星期日","星期一","星期二","星期三","星期四","星期五","星期六"];var Du={single:{label:"单休",caption:"周日休息 · 周六上班"},alternate:{label:"单双休",caption:"单休、双休按周交替"},double:{label:"双休",caption:"周六、周日休息"}},it=Object.freeze({configured:!1,salary:15e3,restMode:"double",altCurrentWeek:"single",altAnchorIso:null,workStart:"09:00",lunchStart:"12:00",lunchEnd:"13:00",workEnd:"18:00",lunchPromptEnabled:!0,lunchLeadMin:40,lunchText:"要叫外卖了",customHolidays:[]});function pl(n){return String(n).padStart(2,"0")}function gl(n,t,e){return Math.max(t,Math.min(e,n))}function c2(n,t){let e=Math.pow(10,t);return Math.round((n+Number.EPSILON)*e)/e}function If(n,t,e){return`${String(n).padStart(4,"0")}-${pl(t)}-${pl(e)}`}function Bu(n){return If(n.getFullYear(),n.getMonth()+1,n.getDate())}function Na(n){let t=u2.exec(String(n||""));if(!t)return null;let e=Number(t[1]),l=Number(t[2]),a=Number(t[3]);if(l<1||l>12||a<1||a>31)return null;let u=new Date(Date.UTC(e,l-1,a));return u.getUTCFullYear()!==e||u.getUTCMonth()!==l-1||u.getUTCDate()!==a?null:{year:e,month:l,day:a}}function Qt(n){return Na(n)!==null}function Rh(n){let t=Na(n);return t?Date.UTC(t.year,t.month-1,t.day):NaN}function va(n,t){return Math.round((Rh(t)-Rh(n))/a2)}function Hc(n,t){let e=Na(n);if(!e)return n;let l=new Date(Date.UTC(e.year,e.month-1,e.day+t));return If(l.getUTCFullYear(),l.getUTCMonth()+1,l.getUTCDate())}function qh(n){let t=Na(n);return t?new Date(t.year,t.month-1,t.day).getDay():NaN}function Oc(n){let t=qh(n);return Number.isFinite(t)?Hc(n,-((t+6)%7)):n}function o2(n,t){return`${String(n).padStart(4,"0")}-${pl(t)}`}function r2(n,t){return new Date(n,t,0).getDate()}function Tn(n){let t=Cu.exec(String(n||"").trim());return t?Number(t[1])*60+Number(t[2]):null}function Pf(n){return n.getHours()*60+n.getMinutes()+n.getSeconds()/60+n.getMilliseconds()/l2}function Hu(n){let t=(Math.round(n)%1440+1440)%1440;return`${pl(Math.floor(t/60))}:${pl(t%60)}`}function Wn(n,t){return String(n??"").replace(/\s+/g," ").trim().slice(0,t)}function f2(n){if(!Array.isArray(n))return[];let t=[],e=new Set;for(let l=0;l<n.length&&t.length<Ru;l++){let a=n[l];if(!a||typeof a!="object")continue;let u=Wn(a.name,20),i=String(a.start||""),c=String(a.end||i);if(!u||!Qt(i)||!Qt(c)||c<i)continue;let o=`${u}|${i}|${c}`;e.has(o)||(e.add(o),t.push({id:Wn(a.id,48)||`custom-${l+1}-${i}`,name:u,start:i,end:c}))}return t}function Uc(n){let t=n&&typeof n=="object"?n:{},e=Number(t.salary),l=Number(t.lunchLeadMin),a=Object.prototype.hasOwnProperty.call(Du,t.restMode)?t.restMode:"double",u={configured:t.configured===!0,salary:Number.isFinite(e)?gl(e,0,Uu):it.salary,restMode:a,altCurrentWeek:t.altCurrentWeek==="double"?"double":"single",altAnchorIso:Qt(t.altAnchorIso)?t.altAnchorIso:null,workStart:Cu.test(String(t.workStart||""))?t.workStart:it.workStart,lunchStart:Cu.test(String(t.lunchStart||""))?t.lunchStart:it.lunchStart,lunchEnd:Cu.test(String(t.lunchEnd||""))?t.lunchEnd:it.lunchEnd,workEnd:Cu.test(String(t.workEnd||""))?t.workEnd:it.workEnd,lunchPromptEnabled:t.lunchPromptEnabled!==!1,lunchLeadMin:Number.isFinite(l)?gl(Math.round(l),1,wa):it.lunchLeadMin,lunchText:Wn(t.lunchText==null?it.lunchText:t.lunchText,xa)||it.lunchText,customHolidays:f2(t.customHolidays)};return(!(Number.isFinite(e)&&e>0&&e<=Uu)||!_f(u).ok)&&(u.configured=!1),u}function _f(n){let t={},e=Number(n&&n.salary);!Number.isFinite(e)||e<=0?t.salary="月薪需要是大于 0 的数字":e>Uu&&(t.salary="月薪数值太大了，请检查一下"),(!n||!Object.prototype.hasOwnProperty.call(Du,n.restMode))&&(t.restMode="请选择一种周末休息方式");let l=Tn(n&&n.workStart),a=Tn(n&&n.lunchStart),u=Tn(n&&n.lunchEnd),i=Tn(n&&n.workEnd);if(l==null&&(t.workStart="请填写有效的上班时间"),a==null&&(t.lunchStart="请填写有效的午休开始时间"),u==null&&(t.lunchEnd="请填写有效的午休结束时间"),i==null&&(t.workEnd="请填写有效的下班时间"),l!=null&&a!=null&&l>=a&&(t.lunchStart="午休开始时间必须晚于上班时间"),a!=null&&u!=null&&a>=u&&(t.lunchEnd="午休结束时间必须晚于午休开始时间"),u!=null&&i!=null&&u>=i&&(t.workEnd="下班时间必须晚于午休结束时间"),n&&n.lunchPromptEnabled){let o=Number(n.lunchLeadMin);(!Number.isInteger(o)||o<1||o>wa)&&(t.lunchLeadMin=`提前分钟数需为 1–${wa} 的整数`);let f=Wn(n.lunchText,200);f?Array.from(f).length>xa&&(t.lunchText=`弹窗提示最多 ${xa} 个字`):t.lunchText="弹窗提示内容不能为空"}let c=n&&Array.isArray(n.customHolidays)?n.customHolidays:[];if(c.length>Ru)t.customHolidays=`最多添加 ${Ru} 条自定义假日`;else for(let o of c){if(!o||!Wn(o.name,50)){t.customHolidays="自定义假日需要填写名称";break}if(!Qt(o.start)||!Qt(o.end)||o.end<o.start){t.customHolidays="自定义假日的起止日期不正确";break}}return{ok:Object.keys(t).length===0,errors:t}}function d2(n){let t=Object.keys(n||{});return t.length?n[t[0]]:""}function Yu(n){try{let t=window.localStorage.getItem(n);return t?JSON.parse(t):null}catch{return null}}function ju(n,t){try{return window.localStorage.setItem(n,JSON.stringify(t)),!0}catch{return!1}}function Gh(){return Uc(Yu(Jf))}function kh(n){return ju(Jf,n)}function Lh(n){let t=Yu(Kf);return!t||typeof t!="object"?{expanded:!n,view:n?"main":"settings"}:{expanded:t.expanded!==!1,view:t.view==="settings"?"settings":"main"}}function Qf(n){return ju(Kf,n)}function s2(){let n=Yu(Wf);return n&&typeof n=="object"?n:{day:"",lunchSig:"",offSig:""}}function b2(n){return ju(Wf,n)}function h2(n,t){let e=t&&Array.isArray(t.customHolidays)?t.customHolidays:[];for(let l of e)if(l.start<=n&&n<=l.end)return l;return null}function $f(n,t){if(!t||t.restMode!=="alternate")return t&&t.restMode==="double";let e=Oc(t.altAnchorIso||"2025-01-06"),l=Math.round(va(e,Oc(n))/7),a=t.altCurrentWeek==="double";return l%2===0?a:!a}function nd(n,t){let e=h2(n,t);if(e)return{isWorkday:!1,kind:"customHoliday",name:e.name,label:`自定义假日 · ${e.name}`};let l=Sa.holidays.get(n);if(l)return{isWorkday:!1,kind:"holiday",name:l.name,label:`法定假日 · ${l.name}`};if(Sa.workdays.has(n))return{isWorkday:!0,kind:"adjusted",name:"调休补班",label:"调休补班"};let a=qh(n);return a===0?{isWorkday:!1,kind:"weekend",name:"周日",label:"周末休息"}:a===6?t.restMode==="double"||t.restMode==="alternate"&&$f(n,t)?{isWorkday:!1,kind:"weekend",name:"周六",label:"周末休息"}:{isWorkday:!0,kind:"workday",name:"工作日",label:"工作日"}:{isWorkday:!0,kind:"workday",name:"工作日",label:"工作日"}}function Qh(n,t,e){let l=r2(n,t),a=0;for(let u=1;u<=l;u++)nd(If(n,t,u),e).isWorkday&&a++;return a}function Zh(n){let t=Tn(n.workStart),e=Tn(n.lunchStart),l=Tn(n.lunchEnd),a=Tn(n.workEnd),u=e-t,i=a-l;return{start:t,lunchStart:e,lunchEnd:l,end:a,morning:u,afternoon:i,lunch:l-e,total:Math.max(0,u+i)}}function td(n){let t=Na(n);return t?`${t.year}年${t.month}月${t.day}日`:n}function Lf(n){let t=Na(n);return t?`${t.year}/${t.month}/${t.day}`:n}function za(n,t){let a=(Number.isFinite(Number(n))?Math.max(0,Number(n)):0).toFixed(3).split("."),u=a[0].replace(/\B(?=(\d{3})+(?!\d))/g,",");return`${t===!1?"":"¥"}${u}.${a[1]}`}function Jh(n){let t=(Number.isFinite(Number(n))?Math.max(0,Number(n)):0).toFixed(3),[e,l]=t.split(".");return{whole:e.replace(/\B(?=(\d{3})+(?!\d))/g,","),decimal:l}}function Kh(n){let t=Math.max(0,Math.floor(n));return{hours:Math.floor(t/3600),minutes:Math.floor(t%3600/60),seconds:t%60}}function m2(n){let t=Kh(n);return`${t.hours}小时${t.minutes}分${t.seconds}秒`}function Mc(n){let t=n/60;return Number.isInteger(t)?String(t):String(c2(t,1))}function Wh(n,t){let e=[],l=t;for(let c=0;c<800;c++){let o=Sa.holidays.get(l);if(o){e.push({name:o.name,date:l,days:va(t,l),source:"builtin"});break}l=Hc(l,1)}let a=n&&Array.isArray(n.customHolidays)?n.customHolidays.slice().sort((c,o)=>c.start.localeCompare(o.start)):[];for(let c of a){let o=c.start>=t?c.start:t<=c.end?t:null;if(o){e.push({name:c.name,date:o,days:va(t,o),source:"custom"});break}}let u=Number(t.slice(0,4)),i=[];for(let c=u;c<=u+1;c++)i.push({name:"元旦",date:`${c}-01-01`},{name:"劳动节",date:`${c}-05-01`},{name:"国庆节",date:`${c}-10-01`});for(let c of i)if(c.date>=t){e.push({name:c.name,date:c.date,days:va(t,c.date),source:"fallback"});break}return e.sort((c,o)=>c.days-o.days||(c.source==="custom"?-1:1)),e[0]||null}function Cc(n,t){let e=t instanceof Date?t:new Date,l=Bu(e),a=e.getFullYear(),u=e.getMonth()+1,i=nd(l,n),c=Qh(a,u,n),o=Math.max(0,Number(n.salary)||0),f=c>0?o/c:0,s=Zh(n),g=Pf(e),b=i.isWorkday,m=s.start!=null&&s.lunchStart!=null&&s.lunchEnd!=null&&s.end!=null&&s.total>0,w="rest",x="今天休息",N=0,h=0;b?m?g<s.start?(w="before",x="蓄力中"):g<s.lunchStart?(w="working",x="正在进账",h=g-s.start):g<s.lunchEnd?(w="lunch",x="午休中",h=s.morning):g<s.end?(w="afternoon",x="下午冲刺",h=s.morning+(g-s.lunchEnd)):(w="done",x="已下班",h=s.total):(w="rest",x="作息待调整"):(w=i.kind==="holiday"||i.kind==="customHoliday"?"holiday":"rest",x=w==="holiday"?"今天放假":"今天休息"),h=gl(h,0,s.total),N=m&&b&&s.total>0?f*(h/s.total):0,b&&m&&g>=s.end&&(N=f),N=gl(N,0,f);let d=f>0?gl(N/f,0,1):0,y=(m&&s.total>0?f/s.total:0)/60,z=y*(Xh/1e3),O="午休",A=null,E="",X="";!b||!m?(O=w==="holiday"?"假期愉快":"好好休息",E=w==="holiday"?"今天放假":"今天休息",X="午休提醒已暂停"):g<s.lunchStart?(O="距离午休",A=Math.max(0,(s.lunchStart-g)*60),X=`饭点 ${Hu(s.lunchStart)}`):g<s.lunchEnd?(O="午休中",A=Math.max(0,(s.lunchEnd-g)*60),X=`${Hu(s.lunchEnd)} 恢复进账`):(O="午休已过",E="已休完",X=g<s.end?"下午继续进账":"今天辛苦啦");let C="距离下班",On=null,vt="",Xn="";!b||!m?(C=w==="holiday"?"假期愉快":"好好休息",vt=w==="holiday"?"今天放假":"今天休息",Xn="下班提醒已暂停"):g<s.end?(C="距离下班",On=Math.max(0,(s.end-g)*60),Xn=`下班 ${Hu(s.end)}`):(C="下班啦",vt="已下班",Xn="今天辛苦啦");let j=Wh(n,l);return{now:e,todayIso:l,dateText:td(l),weekdayText:i2[e.getDay()],monthKey:o2(a,u),year:a,month:u,workdays:c,dailyPay:f,salary:o,dayInfo:i,isWorkday:b,status:w,statusText:x,hasValidTimes:m,morningMinutes:s.morning,afternoonMinutes:s.afternoon,lunchMinutes:s.lunch,totalWorkMinutes:s.total,workedMinutes:h,earned:N,progress:d,perSecond:y,perTick:z,lunchTitle:O,lunchSec:A,lunchMain:E,lunchHint:X,offTitle:C,offSec:On,offMain:vt,offHint:Xn,nextHoliday:j,lunchLeadMin:n.lunchLeadMin,lunchText:n.lunchText}}function g2(n){return`lunch|${Tn(n.lunchStart)}|${n.lunchLeadMin}|${n.lunchText}`}function p2(n){return`off|${Tn(n.workEnd)}|${Ff}`}function Fh(n,t){return!n||n.day!==t?{day:t,lunchSig:"",offSig:""}:{day:t,lunchSig:String(n.lunchSig||""),offSig:String(n.offSig||"")}}function Ih(n,t,e){if(!t.isWorkday||!t.hasValidTimes||!t.isWorkday)return[];let l=Pf(t.now),a=Zh(n),u=Fh(e,t.todayIso),i=[],c=p2(n);if(l>=a.end-Ff&&l<a.end&&u.offSig!==c&&i.push({kind:"off",sig:c}),n.lunchPromptEnabled){let o=g2(n);l>=a.lunchStart-n.lunchLeadMin&&l<a.lunchStart&&u.lunchSig!==o&&i.push({kind:"lunch",sig:o})}return i}function Ph(n,t,e){let l=Fh(n,t);for(let a of e)a.kind==="off"&&(l.offSig=a.sig),a.kind==="lunch"&&(l.lunchSig=a.sig);return l}function _h(n,t,e,l,a){if(l)return n==="off"?Ff:Math.max(1,Math.round(Number(a)||it.lunchLeadMin));let u=Tn(n==="off"?t.workEnd:t.lunchStart);return u==null?1:Math.max(1,Math.ceil(u-Pf(e.now)))}function $h(n,t){let e=Qt(t)?t:Bu(new Date);return{salary:String(n.salary||""),restMode:n.restMode,altCurrentWeek:$f(e,n)?"double":"single",workStart:n.workStart,lunchStart:n.lunchStart,lunchEnd:n.lunchEnd,workEnd:n.workEnd,lunchPromptEnabled:n.lunchPromptEnabled,lunchLeadMin:String(n.lunchLeadMin),lunchText:n.lunchText,customHolidays:(n.customHolidays||[]).map(l=>({...l})),_asOfIso:e}}function nm(n,t,e){let l=Bu(e instanceof Date?e:new Date),a=Qt(n._asOfIso)?n._asOfIso:l;return Uc({configured:!0,salary:Number(n.salary),restMode:n.restMode,altCurrentWeek:n.altCurrentWeek,altAnchorIso:n.restMode==="alternate"?Oc(a):t.altAnchorIso,workStart:n.workStart,lunchStart:n.lunchStart,lunchEnd:n.lunchEnd,workEnd:n.workEnd,lunchPromptEnabled:n.lunchPromptEnabled,lunchLeadMin:Number(n.lunchLeadMin),lunchText:Wn(n.lunchText,xa+1),customHolidays:n.customHolidays})}var tm=[{year:2025,document:"国办发明电〔2024〕12号",url:"https://www.gov.cn/zhengce/zhengceku/202411/content_6986383.htm",holidays:[["元旦","2025-01-01","2025-01-01"],["春节","2025-01-28","2025-02-04"],["清明节","2025-04-04","2025-04-06"],["劳动节","2025-05-01","2025-05-05"],["端午节","2025-05-31","2025-06-02"],["国庆节 · 中秋节","2025-10-01","2025-10-08"]],workdays:["2025-01-26","2025-02-08","2025-04-27","2025-09-28","2025-10-11"]},{year:2026,document:"国办发明电〔2025〕7号",url:"https://www.gov.cn/zhengce/content/202511/content_7047090.htm",holidays:[["元旦","2026-01-01","2026-01-03"],["春节","2026-02-15","2026-02-23"],["清明节","2026-04-04","2026-04-06"],["劳动节","2026-05-01","2026-05-05"],["端午节","2026-06-19","2026-06-21"],["中秋节","2026-09-25","2026-09-27"],["国庆节","2026-10-01","2026-10-07"]],workdays:["2026-01-04","2026-02-14","2026-02-28","2026-05-09","2026-09-20","2026-10-10"]},{year:2027,document:"国办发明电〔2026〕10号",url:"https://www.gov.cn/zhengce/content/202611/content_7085101.htm",holidays:[["元旦","2027-01-01","2027-01-03"],["春节","2027-02-05","2027-02-13"],["清明节","2027-04-03","2027-04-05"],["劳动节","2027-05-01","2027-05-05"],["端午节","2027-06-09","2027-06-09"],["中秋节","2027-09-15","2027-09-15"],["国庆节","2027-10-01","2027-10-07"]],workdays:["2027-01-31","2027-02-14","2027-05-08","2027-09-26","2027-10-09"]}];function em(n){let t=new Map,e=new Set,l=[];for(let a of n){for(let[u,i,c]of a.holidays){let o=i,f=0;for(;o<=c&&f<40;)t.has(o)||(t.set(o,{name:u,year:a.year,source:a.url}),l.push(o)),o=Hc(o,1),f++}for(let u of a.workdays)e.add(u)}return{holidays:t,workdays:e,holidayDays:l,plans:n,coverageStart:"2025-01-01",coverageEnd:"2027-12-31"}}var lm=em(tm),ed="dsh.workday-booster.holiday-cache.v1",am="https://github.com/NateScarlet/holiday-cn",um=[{id:"jsdelivr",label:"jsDelivr · holiday-cn",url:n=>`https://cdn.jsdelivr.net/gh/NateScarlet/holiday-cn@master/${n}.json`},{id:"fastly-jsdelivr",label:"Fastly jsDelivr · holiday-cn",url:n=>`https://fastly.jsdelivr.net/gh/NateScarlet/holiday-cn@master/${n}.json`},{id:"gcore-jsdelivr",label:"Gcore jsDelivr · holiday-cn",url:n=>`https://gcore.jsdelivr.net/gh/NateScarlet/holiday-cn@master/${n}.json`},{id:"raw-github",label:"GitHub Raw · holiday-cn",url:n=>`https://raw.githubusercontent.com/NateScarlet/holiday-cn/master/${n}.json`}];Sa=lm;var Dh=[],Le=[];function im(n){if(!Array.isArray(n))return[];let t=[];for(let e of n){let l=String(e||"").trim();!/^https?:\/\//i.test(l)||t.length>=5||t.indexOf(l)===-1&&t.push(l)}return t}function y2(n,t){let e=new Map;for(let l of n)e.set(Number(l.year),l);for(let l of t)e.set(Number(l.year),l);return em(Array.from(e.values()).sort((l,a)=>Number(l.year)-Number(a.year)))}function Rc(n,t){if(!n||typeof n!="object")throw new Error("节假日数据不是 JSON 对象");let e=Number(n.year);if(!Number.isInteger(e)||e!==Number(t))throw new Error(`返回的年份（${n.year}）与请求的年份（${t}）不一致`);if(!Array.isArray(n.days)||n.days.length===0)throw new Error("节假日数据缺少 days 列表");let l=new Map;for(let f of n.days){if(!f||typeof f!="object")throw new Error("节假日列表里有无效条目");let s=Wn(f.name,24),g=String(f.date||"");if(!s)throw new Error("节假日条目缺少名称");if(!Qt(g))throw new Error(`节假日日期无效：${g}`);if(typeof f.isOffDay!="boolean")throw new Error(`节假日条目缺少 isOffDay 布尔值：${g}`);let b={name:s,date:g,isOffDay:f.isOffDay};if(l.has(g)&&l.get(g).isOffDay!==b.isOffDay)throw new Error(`同一天被标为放假和补班：${g}`);l.set(g,b)}let a=Array.from(l.values()).sort((f,s)=>f.date.localeCompare(s.date)),u=a.filter(f=>f.isOffDay);if(!u.length)throw new Error("节假日数据里没有任何放假日");let i=[];for(let f of u){let s=i.length?i[i.length-1]:null;s&&s[0]===f.name&&Hc(s[2],1)===f.date?s[2]=f.date:i.push([f.name,f.date,f.date])}let c=a.filter(f=>!f.isOffDay).map(f=>f.date),o=im(n.papers);return{year:e,document:"联网获取 · holiday-cn",url:o[0]||am,papers:o,holidays:i,workdays:c}}function ld(n,t,e,l){let a=Number(n),u=Rc(t,a),i=t.days.map(c=>({name:Wn(c.name,24),date:String(c.date),isOffDay:c.isOffDay===!0}));return{year:a,payload:{year:a,papers:im(t.papers),days:i},fetchedAt:w2(l)?l:new Date().toISOString(),fetchedFrom:Wn(e&&e.id,32)||"network",fetchedFromLabel:Wn(e&&e.label,80)||am,offDays:u.holidays.reduce((c,o)=>c+va(o[1],o[2])+1,0),workdaysCount:u.workdays.length,papers:u.papers}}function w2(n){return typeof n=="string"&&!Number.isNaN(Date.parse(n))}function v2(n){let t=Rc(n.payload,n.year);return t.source="online",t.fetchedAt=n.fetchedAt,t.fetchedFrom=n.fetchedFrom,t.fetchedFromLabel=n.fetchedFromLabel,t}function x2(n){let t=n&&Array.isArray(n.entries)?n.entries:[],e=new Map;for(let l of t)try{if(!l||!Number.isInteger(Number(l.year)))continue;let a=Number(l.year);if(a<2024||a>2100)continue;let u=ld(a,l.payload,{id:l.fetchedFrom,label:l.fetchedFromLabel},l.fetchedAt);e.set(a,u)}catch{}return Array.from(e.values()).sort((l,a)=>l.year-a.year)}function ad(n){return Le=x2({entries:n}),Dh=Le.map(t=>v2(t)),Sa=y2(tm,Dh),Le}function cm(){let n=Yu(ed);return ad(n&&Array.isArray(n.entries)?n.entries:[])}function S2(n){return ju(ed,{version:1,savedAt:new Date().toISOString(),entries:n})}function Bh(n){let t=Number(n.year),e=Le.filter(u=>u.year!==t).concat([n]).sort((u,i)=>u.year-i.year),l=ad(e),a=S2(l);return{entry:n,entries:l,saved:a}}function z2(){return Le.slice()}function Dc(){let n=Sa.plans.map(l=>Number(l.year)).sort((l,a)=>l-a),t=Le.map(l=>l.year).sort((l,a)=>l-a),e=Le.map(l=>l.fetchedAt).filter(Boolean).sort();return{years:n,startYear:n.length?n[0]:null,endYear:n.length?n[n.length-1]:null,builtinStartYear:2025,builtinEndYear:2027,onlineYears:t,lastFetchedAt:e.length?e[e.length-1]:null}}function Tc(n){let t=Rc(n.payload,n.year);return{year:n.year,offDays:t.holidays.reduce((e,l)=>e+va(l[1],l[2])+1,0),workdays:t.workdays.length,holidayRanges:t.holidays.length,papers:t.papers,fetchedAt:n.fetchedAt,sourceLabel:n.fetchedFromLabel}}function ud(n){let t=n instanceof Date?n:new Date,e=Dc();return Math.max(t.getFullYear(),(e.endYear||2027)+1)}function Zf(n,t){let e=Number(n),l=Math.max(1200,Number(t&&t.timeoutMs)||8e3),a=Array.isArray(t&&t.sources)?t.sources:um,u=a.map(()=>new AbortController);return new Promise(i=>{let c=a.length,o=!1,f=[];if(!c){i({status:"error",requestedYear:e,tried:f});return}a.forEach((s,g)=>{(async()=>{let b,m=setTimeout(()=>u[g].abort(),l);try{let w=await fetch(s.url(e),{method:"GET",cache:"no-store",signal:u[g].signal,headers:{Accept:"application/json"}});if(w.status===404)b={status:"notfound",source:s.id,sourceLabel:s.label};else if(!w.ok)b={status:"error",source:s.id,sourceLabel:s.label,reason:`HTTP ${w.status}`};else{let x=await w.json();b={status:"ok",source:s.id,sourceLabel:s.label,entry:ld(e,x,s)}}}catch(w){b={status:"error",source:s.id,sourceLabel:s.label,reason:String(w&&w.message||w)}}finally{clearTimeout(m)}if(!o){if(f.push(b),c--,b.status==="ok"){o=!0,u.forEach((w,x)=>{if(x!==g)try{w.abort()}catch{}}),i({status:"ok",requestedYear:e,entry:b.entry,source:s,tried:f.slice()});return}if(c===0){o=!0;let w=f.some(x=>x.status==="notfound");i({status:w?"notfound":"error",requestedYear:e,tried:f.slice()})}}})()})})}async function om(n,t){let e=ud(n),l=await Zf(e,t);if(l.status==="ok"){let i=Bh(l.entry);return{kind:"updated",requestedYear:e,year:e,entry:l.entry,stats:Tc(l.entry),saved:i.saved,tried:l.tried}}if(l.status==="error")return{kind:"error",requestedYear:e,tried:l.tried};let a=Dc().endYear;if(a){let i=await Zf(a,t);if(i.status==="ok"){let c=Bh(i.entry);return{kind:"not-announced",requestedYear:e,refreshedYear:a,entry:i.entry,stats:Tc(i.entry),saved:c.saved,tried:l.tried.concat(i.tried)}}}let u=Le.find(i=>i.year===a)||null;return{kind:"not-announced",requestedYear:e,refreshedYear:a,entry:null,cachedEntry:u,stats:u?Tc(u):null,tried:l.tried}}var Yh={gear:[["circle",{cx:12,cy:12,r:3}],["path",{d:"M19.4 15a1.7 1.7 0 0 0 .34 1.87l.06.06a2 2 0 1 1-2.83 2.83l-.06-.06a1.7 1.7 0 0 0-1.87-.34 1.7 1.7 0 0 0-1.03 1.55V21a2 2 0 1 1-4 0v-.09a1.7 1.7 0 0 0-1.1-1.55 1.7 1.7 0 0 0-1.88.34l-.06.06a2 2 0 1 1-2.83-2.83l.06-.06a1.7 1.7 0 0 0 .34-1.87 1.7 1.7 0 0 0-1.55-1.03H3a2 2 0 1 1 0-4h.09a1.7 1.7 0 0 0 1.55-1.1 1.7 1.7 0 0 0-.34-1.88l-.06-.06a2 2 0 1 1 2.83-2.83l.06.06a1.7 1.7 0 0 0 1.87.34h.01a1.7 1.7 0 0 0 1.03-1.55V3a2 2 0 1 1 4 0v.09a1.7 1.7 0 0 0 1.03 1.55 1.7 1.7 0 0 0 1.87-.34l.06-.06a2 2 0 1 1 2.83 2.83l-.06.06a1.7 1.7 0 0 0-.34 1.87v.01a1.7 1.7 0 0 0 1.55 1.03H21a2 2 0 1 1 0 4h-.09a1.7 1.7 0 0 0-1.55 1.03Z"}]],chevron:[["path",{d:"m6 9 6 6 6-6"}]],"chevron-right":[["path",{d:"m9 6 6 6-6 6"}]],"arrow-left":[["path",{d:"m12 19-7-7 7-7M19 12H5"}]],x:[["path",{d:"M18 6 6 18M6 6l12 12"}]],plus:[["path",{d:"M12 5v14M5 12h14"}]],minus:[["path",{d:"M5 12h14"}]],zap:[["path",{d:"M13.1 2.2 4.7 13.1h5.7L8.2 21.8 19.3 9.7h-5.8l-.4-7.5Z",fill:"currentColor",stroke:"none"}]],sparkles:[["path",{d:"m11.5 3 1.8 4.9 4.9 1.8-4.9 1.8-1.8 4.9-1.8-4.9-4.9-1.8 4.9-1.8L11.5 3Z",fill:"currentColor",stroke:"none"}],["path",{d:"m19 15 .7 1.9 1.9.7-1.9.7L19 20.2l-.7-1.9-1.9-.7 1.9-.7L19 15Z",fill:"currentColor",stroke:"none"}]],calendar:[["rect",{x:3,y:5,width:18,height:16,rx:3.2}],["path",{d:"M16 3v4M8 3v4M3 10.5h18"}],["path",{d:"M8 14.5h.01M12 14.5h.01M16 14.5h.01M8 17.8h.01M12 17.8h.01"}]],bowl:[["path",{d:"M4 12.2h16a8 8 0 0 1-16 0ZM8.5 20h7"}],["path",{d:"M8 5c0 1 1.2 1.3 1.2 2.6M12 4c0 1 1.2 1.3 1.2 2.6M16 5c0 1 1.2 1.3 1.2 2.6"}]],door:[["path",{d:"M10 17l5-5-5-5M15 12H3"}],["path",{d:"M15 3h4a2 2 0 0 1 2 2v14a2 2 0 0 1-2 2h-4"}]],wallet:[["path",{d:"M20 8V6a2 2 0 0 0-2-2H5a2 2 0 0 0 0 4h15a1 1 0 0 1 1 1v3"}],["path",{d:"M3 6v12a2 2 0 0 0 2 2h15a1 1 0 0 0 1-1v-3"}],["path",{d:"M21 12h-5a2.5 2.5 0 0 0 0 5h5v-5Z"}]],bell:[["path",{d:"M18 8a6 6 0 0 0-12 0c0 7-3 7-3 9h18c0-2-3-2-3-9M10 21h4"}]],clock:[["circle",{cx:12,cy:12,r:9}],["path",{d:"M12 7v5l3.2 2"}]],check:[["path",{d:"m5 12 4.2 4.2L19 6.5"}]],trash:[["path",{d:"M4 7h16M9 7V4h6v3M6.5 7l.8 13h9.4l.8-13M10 11v5M14 11v5"}]],info:[["circle",{cx:12,cy:12,r:9}],["path",{d:"M12 11v5M12 8h.01"}]],coin:[["circle",{cx:12,cy:12,r:9}],["path",{d:"M12 7v10M9 9.5 12 13l3-3.5M9 14h6"}]],shield:[["path",{d:"M12 3 5 6v5c0 4.6 3 8 7 10 4-2 7-5.4 7-10V6l-7-3Z"}],["path",{d:"m9 12 2 2 4-4"}]],refresh:[["path",{d:"M20 11a8 8 0 0 0-14.7-4.4L3 9"}],["path",{d:"M3 4v5h5"}],["path",{d:"M4 13a8 8 0 0 0 14.7 4.4L21 15"}],["path",{d:"M21 20v-5h-5"}]]};function I({name:n,size:t=18,strokeWidth:e=1.8}){let l=Yh[n]||Yh.info;return r("svg",{className:"wdb-icon",viewBox:"0 0 24 24",width:t,height:t,fill:"none",stroke:"currentColor",strokeWidth:e,strokeLinecap:"round",strokeLinejoin:"round","aria-hidden":"true",focusable:"false"},l.map(([a,u],i)=>r(a,{key:i,...u})))}function rm({large:n=!1}){return r("span",{className:`wdb-app-badge${n?" wdb-app-badge--large":""}`,"aria-hidden":"true"},r(I,{name:"zap",size:n?23:17}))}function N2(n){return n==="working"||n==="afternoon"?"working":n==="lunch"?"lunch":n==="done"?"done":n==="holiday"?"holiday":n==="rest"?"rest":"before"}function A2(n){let t=Math.max(0,Number(n)||0);return Number.isInteger(t)?`¥${String(t).replace(/\B(?=(\d{3})+(?!\d))/g,",")}`:`¥${t.toFixed(2).replace(/\.?0+$/,"").replace(/\B(?=(\d{3})+(?!\d))/g,",")}`}function E2({configured:n,metrics:t,expanded:e,onToggle:l}){let a=t.status==="working"||t.status==="afternoon",u=n?`上班打气器 · ${t.statusText}`:"上班打气器 · 待设置",i=n?za(t.earned):"填写月薪";return r("button",{type:"button",className:`wdb-launcher${e?" is-expanded":""}`,"aria-expanded":e,"aria-controls":"wdb-panel","aria-label":n?`上班打气器，${t.statusText}，今日已赚 ${i}，点击${e?"最小化":"展开"}`:"上班打气器，待设置，点击填写月薪",title:e?"最小化到右上角胶囊":"展开上班打气器",onClick:l},r(rm,null),r("span",{className:"wdb-launcher-copy"},r("span",{className:"wdb-launcher-kicker"},r("i",{className:`wdb-tiny-dot wdb-tiny-dot--${n?t.status:"idle"}`}),r("span",null,u)),r("span",{className:`wdb-launcher-amount${n&&a?" wdb-tick":""}${n?"":" wdb-launcher-amount--cta"}`},i)),r("span",{className:"wdb-launcher-chevron"},r(I,{name:"chevron",size:14,strokeWidth:2.1})))}function jh({tone:n,icon:t,title:e,sec:l,main:a,hint:u}){let i=l==null?null:Kh(l),c=i?`${e}，还有 ${m2(l)}，${u}`:`${e}，${a}，${u}`;return r("div",{className:`wdb-count-card wdb-count-card--${n}`,role:"group","aria-label":c},r("div",{className:"wdb-count-head"},r("span",{className:"wdb-count-icon"},r(I,{name:t,size:17,strokeWidth:1.9})),r("span",{className:"wdb-count-title"},e)),i?r("div",{className:"wdb-duration","aria-hidden":"true"},r("b",null,i.hours),r("small",null,"小时"),r("b",null,pl(i.minutes)),r("small",null,"分"),r("b",null,pl(i.seconds)),r("small",null,"秒")):r("div",{className:"wdb-count-rest","aria-hidden":"true"},a),r("div",{className:"wdb-count-hint","aria-hidden":"true"},u))}function T2({holiday:n}){if(!n)return r("div",{className:"wdb-holiday-strip"},r("span",{className:"wdb-holiday-icon"},r(I,{name:"calendar",size:21})),r("div",{className:"wdb-holiday-copy"},r("span",{className:"wdb-holiday-kicker"},"下一个法定节假日"),r("strong",null,"暂无安排，可在设置里添加")),r("div",{className:"wdb-holiday-days"},r("b",null,"—"),r("span",null,"天")));let t=`距离下一个法定节假日「${n.name}」还有 ${n.days} 天`;return r("div",{className:`wdb-holiday-strip${n.source==="fallback"?" is-fallback":""}`,role:"group","aria-label":t,title:n.source==="fallback"?"内置日历覆盖 2025–2027 年；之后按元旦、劳动节、国庆节的固定日期提供参考，可在设置中补充。":void 0},r("span",{className:"wdb-holiday-icon"},r(I,{name:"calendar",size:21})),r("div",{className:"wdb-holiday-copy"},r("span",{className:"wdb-holiday-kicker"},n.source==="custom"?"下一个自定义假日":"下一个法定节假日",n.days===0?" · 今天":"",n.source==="fallback"?" · 固定日期参考":""),r("strong",null,`${n.name} · ${td(n.date)}`)),r("div",{className:"wdb-holiday-days","aria-hidden":"true"},r("b",null,String(n.days)),r("span",null,"天")))}function fm({config:n,metrics:t,onSettings:e,onMinimize:l}){let a=N2(t.status),u=t.status==="working"||t.status==="afternoon",i=Jh(t.earned),c=i.whole.replace(/,/g,"").length,o=c>=6,f=c>=8,s=t.status==="rest"||t.status==="holiday"?"休息":t.statusText,g=Mc(t.totalWorkMinutes),b=Mc(t.lunchMinutes),m=(t.progress*100).toFixed(1);return r(U.default.Fragment,null,r("header",{className:"wdb-head wdb-head--main"},r("div",{className:"wdb-head-id"},r(rm,{large:!0}),r("div",{className:"wdb-head-copy"},r("div",{className:"wdb-title-row"},r("h2",{className:"wdb-title"},"上班打气器"),r("span",{className:"wdb-status-pill","data-status":t.status},r("i",{className:"wdb-status-dot"}),t.statusText)),r("p",{className:"wdb-date"},`${t.dateText} · ${t.weekdayText}`))),r("div",{className:"wdb-head-actions"},r("button",{type:"button",className:"wdb-icon-btn",onClick:e,"aria-label":"打开设置（收入 · 提醒）",title:"收入、作息与提醒设置"},r(I,{name:"gear",size:18})),r("button",{type:"button",className:"wdb-icon-btn wdb-icon-btn--minimize",onClick:l,"aria-label":"最小化上班打气器",title:"最小化到右上角胶囊（保留实时收入）"},r(I,{name:"minus",size:18,strokeWidth:2.2})))),r("div",{className:"wdb-main-scroll"},r("div",{className:`wdb-amount-card wdb-amount-card--${a}`,role:"group","aria-label":`今日已赚 ${i.whole}.${i.decimal} 元`},r("div",{className:"wdb-amount-top"},r("span",{className:"wdb-glass-chip"},r(I,{name:"wallet",size:13}),"今日已赚"),r("span",{className:"wdb-glass-chip wdb-glass-chip--right"},r("i",{className:`wdb-live-dot${u?" is-live":""}`}),s)),r("div",{className:`wdb-money wdb-money--hero${u?" wdb-tick":""}${o?" wdb-money--long":""}${f?" wdb-money--xlong":""}`,"aria-hidden":"true"},r("span",{className:"wdb-yen"},"¥"),r("span",{className:"wdb-money-num"},r("span",{className:"wdb-money-int"},i.whole),r("span",{className:"wdb-money-dot"},"."),r("span",{className:"wdb-money-dec"},i.decimal))),r("div",{className:"wdb-progress-row"},r("span",null,"今日进度 ",r("b",null,`${m}%`)),r("span",null,"今日满额 ",r("b",null,za(t.dailyPay)))),r("div",{className:"wdb-progress",role:"progressbar","aria-valuemin":0,"aria-valuemax":100,"aria-valuenow":Math.round(t.progress*100),"aria-label":"今日收入进度"},r("i",{style:{width:`${(t.progress*100).toFixed(2)}%`}})),r("div",{className:"wdb-amount-foot"},r("span",null,`工作 ${g} 小时 · 午休 ${b} 小时`),r("span",{className:"wdb-rate"},r("span",null,"每 0.1 秒约"),r("b",null,`+¥${t.perTick.toFixed(4)}`)))),r("div",{className:"wdb-count-grid"},r(jh,{tone:"lunch",icon:"bowl",title:t.lunchTitle,sec:t.lunchSec,main:t.lunchMain,hint:t.lunchHint}),r(jh,{tone:"off",icon:"door",title:t.offTitle,sec:t.offSec,main:t.offMain,hint:t.offHint})),r(T2,{holiday:t.nextHoliday}),r("div",{className:"wdb-formula"},r("div",{className:"wdb-formula-head"},r("div",null,r("span",{className:"wdb-kicker"},"日薪公式"),r("span",{className:"wdb-formula-sub"},"本月计薪工作日")),r("button",{type:"button",className:"wdb-text-btn",onClick:e,title:"收入和提醒都在这调"},"设置",r(I,{name:"chevron-right",size:12,strokeWidth:2.2}))),r("div",{className:"wdb-formula-main"},r("span",null,"日薪 = "),r("span",null,A2(n.salary)),r("span",null," ÷ "),r("b",null,`${t.workdays} 天`),r("span",null," = "),r("strong",null,za(t.dailyPay)))),r("p",{className:"wdb-footnote"},r(I,{name:"sparkles",size:12}),r("span",null,"每一秒都在进账，今天也在慢慢变富。"))))}function ya({id:n,children:t}){return t?r("p",{id:n,className:"wdb-field-error",role:"alert"},t):null}function dm({config:n,onSave:t,onBack:e,onPreview:l,onHolidaysUpdated:a}){let[u,i]=U.default.useState(()=>{let S=$h(n,Bu(new Date));return n.configured||(S.salary=""),S}),[c,o]=U.default.useState({}),[f,s]=U.default.useState(""),[g,b]=U.default.useState(!1),[m,w]=U.default.useState({name:"",start:"",end:""}),[x,N]=U.default.useState(""),[h,d]=U.default.useState({phase:"idle"}),p=U.default.useRef(null),y=U.default.useRef(null),z=U.default.useRef(null),O=U.default.useRef(null),A=U.default.useRef(null),E=U.default.useRef(null),X=U.default.useRef(null),C=U.default.useRef(null),On=U.default.useRef(null),vt=new Date,Xn=Bu(vt),j=Number(u.salary),Rn=Number(u.lunchLeadMin),Tt=Number.isFinite(Rn)?gl(Math.round(Rn),1,wa):it.lunchLeadMin,ce={workStart:y,lunchStart:z,lunchEnd:O,workEnd:A},ct=Tn(u.workStart),Mn=Tn(u.lunchStart),ot=Tn(u.lunchEnd),Ot=Tn(u.workEnd),rt=ct!=null&&Mn!=null&&ot!=null&&Ot!=null&&ct<Mn&&Mn<ot&&ot<Ot,Aa={configured:!0,salary:Number.isFinite(j)?j:0,restMode:u.restMode,altCurrentWeek:u.altCurrentWeek,altAnchorIso:Oc(u._asOfIso||Xn),workStart:u.workStart,lunchStart:u.lunchStart,lunchEnd:u.lunchEnd,workEnd:u.workEnd,lunchPromptEnabled:u.lunchPromptEnabled,lunchLeadMin:Number.isFinite(Rn)?Rn:40,lunchText:Wn(u.lunchText,200)||" ",customHolidays:u.customHolidays},Vu=Uc(Aa),oe=Cc(Vu,vt),re=c.workStart||c.lunchStart||c.lunchEnd||c.workEnd,Ea=Number.isFinite(j)&&j>0&&j<=Uu,yl=rt?`每日 ${Mc(Mn-ct+(Ot-ot))} 小时 · 午休 ${Mc(ot-Mn)} 小时`:"请完整填写时间",qn=Dc(),Qe=qn.years.indexOf(oe.year)!==-1,wl=ud(vt),gm=qn.onlineYears.length?`覆盖 ${qn.startYear}–${qn.endYear} 年 · 联网核对：${qn.onlineYears.join("、")} 年`:`已内置 ${qn.startYear}–${qn.builtinEndYear} 年国务院安排`,id=qn.lastFetchedAt?new Date(qn.lastFetchedAt).toLocaleString("zh-CN",{year:"numeric",month:"2-digit",day:"2-digit",hour:"2-digit",minute:"2-digit",hour12:!1}):"";function Bc(S){o(J=>{let tn=!1,rn={...J};for(let Xu of S)rn[Xu]&&(delete rn[Xu],tn=!0);return tn?rn:J}),s("")}function fe(S,J,tn){i(rn=>({...rn,[S]:J})),Bc(tn||[S])}function cd(S){Object.prototype.hasOwnProperty.call(Du,S)&&fe("restMode",S,["restMode"])}function pm(S){if(S.key!=="ArrowLeft"&&S.key!=="ArrowRight")return;let J=["single","alternate","double"],tn=J.indexOf(u.restMode),rn=J[(tn+(S.key==="ArrowRight"?1:J.length-1))%J.length];S.preventDefault(),cd(rn)}function Yc(S,J){N(""),w(tn=>{let rn={...tn,[S]:J};return S==="start"&&(!tn.end||tn.end<J)&&(rn.end=J),rn})}function ym(){N(""),w(S=>({name:S.name,start:S.start||Xn,end:S.end||S.start||Xn})),b(!0)}function wm(){let S=Wn(m.name,20),J=m.start,tn=m.end||J;if(!S){N("给这个假日起个名字吧。");return}if(!Qt(J)||!Qt(tn)){N("请选择开始和结束日期。");return}if(tn<J){N("结束日期不能早于开始日期。");return}if(u.customHolidays.length>=Ru){N(`最多添加 ${Ru} 条。`);return}if(u.customHolidays.some(rn=>rn.name===S&&rn.start===J&&rn.end===tn)){N("这条假日已经添加过了。");return}i(rn=>({...rn,customHolidays:[...rn.customHolidays,{id:`custom-${Date.now()}-${rn.customHolidays.length}`,name:S,start:J,end:tn}]})),Bc(["customHolidays"]),w({name:"",start:Xn,end:Xn}),N(""),b(!1)}function vm(S){i(J=>({...J,customHolidays:J.customHolidays.filter(tn=>tn.id!==S)})),Bc(["customHolidays"])}function xm(S){S.preventDefault();let J={...Aa,salary:Number(u.salary),lunchLeadMin:Number(u.lunchLeadMin),lunchText:Wn(u.lunchText,200)},tn=_f(J);if(!tn.ok){o(tn.errors);let Xu=d2(tn.errors);s(Xu||"请检查标红的设置项。");let jc=Object.keys(tn.errors)[0],rd={salary:p,workStart:y,lunchStart:z,lunchEnd:O,workEnd:A,lunchLeadMin:E,lunchText:X},Ta=rd[jc]?rd[jc].current:jc==="customHolidays"?g?C.current:On.current:null;window.setTimeout(()=>{if(Ta){try{Ta.focus({preventScroll:!0})}catch{try{Ta.focus()}catch{}}if(typeof Ta.scrollIntoView=="function")try{Ta.scrollIntoView({block:"center",behavior:"smooth"})}catch{}}},0);return}o({}),s("");let rn=nm(u,n,new Date);t(rn)}function Sm(){let S=Wn(u.lunchText,xa)||it.lunchText,J=gl(Math.round(Number(u.lunchLeadMin)||it.lunchLeadMin),1,wa);l({kind:"lunch",preview:!0,text:S,lead:J,lunchStart:u.lunchStart})}async function zm(){if(h.phase!=="loading"){d({phase:"loading",message:`正在联网查询 ${wl} 年放假与调休安排…`});try{let S=await om(new Date);if(S.kind==="updated"){a&&a(),d({phase:"success",message:`已联网更新 ${S.year} 年：放假 ${S.stats.offDays} 天，调休补班 ${S.stats.workdays} 天。`,detail:`${S.saved?"已保存到本机":"已载入本次运行，但本机存储不可用"} · 来源 holiday-cn · 工作日和日薪已立即按新日历重算。`});return}if(S.kind==="not-announced"){S.entry?(a&&a(),d({phase:"info",message:`暂未从 holiday-cn 获取到 ${S.requestedYear} 年安排（可能尚未公布，或数据源尚未更新）；已刷新最新的 ${S.refreshedYear} 年数据：放假 ${S.stats.offDays} 天，调休补班 ${S.stats.workdays} 天。`,detail:`如通知已发布，可能数据源仍在更新，稍后再点一次“联网获取”即可。${S.saved?"最新年份数据已保存。":""}`})):S.cachedEntry&&S.stats?d({phase:"info",message:`暂未从 holiday-cn 获取到 ${S.requestedYear} 年安排，也未能联网刷新；已保留本地 ${S.cachedEntry.year} 年数据。`,detail:`本地数据：放假 ${S.stats.offDays} 天，调休补班 ${S.stats.workdays} 天。可能是尚未公布，或数据源暂时不可用，可以稍后重试。`}):d({phase:"info",message:`暂未从 holiday-cn 获取到 ${S.requestedYear} 年安排（可能尚未公布，或数据源尚未更新）。`,detail:`等数据源有该年份后再点一次“联网获取”；当前内置日历覆盖至 ${qn.builtinEndYear} 年。`});return}d({phase:"error",message:"未取得可用的节假日数据，原有日历未改动，可以稍后重试。",detail:`可能是网络、镜像服务或数据格式问题（请求 ${S.requestedYear} 年）。`})}catch(S){d({phase:"error",message:"未取得可用的节假日数据，原有日历未改动，可以稍后重试。",detail:String(S&&S.message||S)})}}}let Nm=!u.lunchPromptEnabled,od=n.configured?"返回主面板":"收起并稍后设置";return r(U.default.Fragment,null,r("header",{className:"wdb-head wdb-head--settings"},r("button",{type:"button",className:"wdb-icon-btn wdb-icon-btn--soft",onClick:e,"aria-label":od,title:od},r(I,{name:"arrow-left",size:18})),r("div",{className:"wdb-head-copy wdb-head-copy--settings"},r("h2",{className:"wdb-title"},"打气设置"),r("p",{className:"wdb-date"},"收入、作息与提醒，按你的节奏来")),r("span",{className:"wdb-live-badge"},r("i",null),"实时预览")),r("form",{className:"wdb-settings-form",onSubmit:xm,noValidate:!0},r("div",{className:"wdb-settings-scroll"},r("section",{className:"wdb-form-block"},r("div",{className:"wdb-block-head"},r("h3",{className:"wdb-block-title"},"月薪"),r("span",{className:"wdb-block-note"},"建议填写税后月薪")),r("div",{className:`wdb-salary-input${c.salary?" is-invalid":""}`},r("span",{className:"wdb-salary-yen"},"¥"),r("input",{ref:p,id:"wdb-salary",className:"wdb-salary-field",type:"number",inputMode:"decimal",min:"1",max:String(Uu),step:"0.01",placeholder:"例如 15000",value:u.salary,onChange:S=>fe("salary",S.target.value,["salary"]),"aria-label":"月薪","aria-invalid":!!c.salary,"aria-describedby":c.salary?"wdb-salary-error":void 0,autoComplete:"off"}),r("span",{className:"wdb-salary-unit"},"元 / 月")),c.salary?r(ya,{id:"wdb-salary-error"},c.salary):null),r("section",{className:"wdb-form-block"},r("div",{className:"wdb-block-head"},r("h3",{className:"wdb-block-title"},"每周休息日"),r("span",{className:"wdb-block-note"},"决定每月工作日天数")),r("div",{className:"wdb-segmented",role:"radiogroup","aria-label":"每周休息方式",onKeyDown:pm},["single","alternate","double"].map(S=>r("button",{key:S,type:"button",role:"radio","aria-checked":u.restMode===S,tabIndex:u.restMode===S?0:-1,className:`wdb-segment${u.restMode===S?" is-active":""}`,onClick:()=>cd(S)},Du[S].label))),u.restMode==="alternate"?r("div",{className:"wdb-alt-row"},r("span",{className:"wdb-alt-label"},"本周是"),r("div",{className:"wdb-alt-toggle",role:"group","aria-label":"本周休息方式"},r("button",{type:"button",className:`wdb-alt-btn${u.altCurrentWeek==="single"?" is-active":""}`,"aria-pressed":u.altCurrentWeek==="single",onClick:()=>fe("altCurrentWeek","single",[])},"单休"),r("button",{type:"button",className:`wdb-alt-btn${u.altCurrentWeek==="double"?" is-active":""}`,"aria-pressed":u.altCurrentWeek==="double",onClick:()=>fe("altCurrentWeek","double",[])},"双休")),r("span",{className:"wdb-alt-tail"},"之后自动交替")):null,r("p",{className:"wdb-help"},u.restMode==="single"?"单休：每周日休息，周六上班。":u.restMode==="double"?"双休：每周六、周日休息。":`单双休：本周${u.altCurrentWeek==="single"?"单休（周日休息）":"双休（周六、周日休息）"}，下周自动切换；法定调休补班日照常计入工作日。`)),r("section",{className:"wdb-form-block"},r("div",{className:"wdb-block-head"},r("h3",{className:"wdb-block-title"},"每天的作息"),r("span",{className:"wdb-block-note wdb-block-note--accent"},yl)),r("div",{className:"wdb-time-grid"},[["workStart","上午上班"],["lunchStart","午休开始"],["lunchEnd","午休结束"],["workEnd","下班时间"]].map(([S,J])=>r("label",{key:S,className:`wdb-time-field${c[S]?" is-invalid":""}`,htmlFor:`wdb-time-${S}`},r("span",{className:"wdb-field-label"},J),r("span",{className:"wdb-time-control"},r("input",{ref:ce[S],id:`wdb-time-${S}`,type:"time",value:u[S],onChange:tn=>fe(S,tn.target.value,["workStart","lunchStart","lunchEnd","workEnd"]),"aria-invalid":!!c[S],"aria-describedby":re?"wdb-time-error":void 0,step:60}))))),re?r(ya,{id:"wdb-time-error"},re):null,r("p",{className:"wdb-help"},"午休期间不计算收入；其余上班时间按秒匀速累计。")),r("section",{className:"wdb-form-block"},r("div",{className:"wdb-block-head"},r("h3",{className:"wdb-block-title"},"法定节假日"),r("span",{className:"wdb-block-note"},gm)),r("p",{className:"wdb-help wdb-help--top"},Qe?"自动扣除放假日期，并把调休补班的周末计为工作日。公司额外放假，可在下面补充。":`当前日历还没有覆盖 ${oe.year} 年。点下方“联网获取”拉取新一年安排，或添加自定义假日。`),r("div",{className:"wdb-holiday-sync"},r("div",{className:"wdb-holiday-sync-main"},r("span",{className:"wdb-holiday-sync-icon"},r(I,{name:"refresh",size:18})),r("div",{className:"wdb-holiday-sync-copy"},r("strong",null,"联网更新新一年的节假日"),r("span",null,`点按钮联网查询 ${wl} 年放假与调休；暂无数据时刷新当前最新已覆盖年份。`)),r("button",{type:"button",className:"wdb-sync-btn",disabled:h.phase==="loading",onClick:zm,"aria-label":`联网获取 ${wl} 年法定节假日与调休安排`},r(I,{name:"refresh",size:14}),h.phase==="loading"?"获取中…":"联网获取")),h.phase!=="idle"?r("div",{className:`wdb-sync-status wdb-sync-status--${h.phase}`,role:"status","aria-live":"polite"},r("strong",null,h.message),h.detail?r("span",null,h.detail):null):null,r("p",{className:"wdb-sync-source"},`数据来源：holiday-cn（自动抓取国务院公告）${id?` · 上次联网：${id}`:""}`)),u.customHolidays.length?r("div",{className:"wdb-holiday-chips"},u.customHolidays.map(S=>r("span",{key:S.id,className:"wdb-holiday-chip"},r("span",null,`${S.name} · ${S.start===S.end?Lf(S.start):`${Lf(S.start)}–${Lf(S.end)}`}`),r("button",{type:"button",onClick:()=>vm(S.id),"aria-label":`删除自定义假日 ${S.name}`,title:"删除"},r(I,{name:"x",size:11,strokeWidth:2.2}))))):null,r("button",{ref:On,type:"button",className:"wdb-add-holiday",onClick:()=>g?b(!1):ym(),"aria-expanded":g},r(I,{name:g?"minus":"plus",size:13,strokeWidth:2}),g?"收起":"添加自定义假日"),g?r("div",{className:"wdb-holiday-adder"},r("input",{ref:C,type:"text",className:"wdb-input",placeholder:"假日名称，如：公司福利假",maxLength:20,value:m.name,onChange:S=>Yc("name",S.target.value),"aria-label":"自定义假日名称",autoComplete:"off"}),r("div",{className:"wdb-holiday-date-row"},r("label",{className:"wdb-holiday-date-field"},r("span",null,"开始"),r("input",{type:"date",value:m.start,onChange:S=>Yc("start",S.target.value),"aria-label":"自定义假日开始日期"})),r("label",{className:"wdb-holiday-date-field"},r("span",null,"结束"),r("input",{type:"date",value:m.end,min:m.start||void 0,onChange:S=>Yc("end",S.target.value),"aria-label":"自定义假日结束日期"}))),r("div",{className:"wdb-holiday-adder-actions"},r("button",{type:"button",className:"wdb-small-primary",onClick:wm},"添加"),r("button",{type:"button",className:"wdb-small-ghost",onClick:()=>{b(!1),N("")}},"取消")),x?r(ya,null,x):null):null,c.customHolidays?r(ya,{id:"wdb-custom-error"},c.customHolidays):null),r("section",{className:"wdb-form-block"},r("div",{className:"wdb-block-head"},r("h3",{className:"wdb-block-title"},"提醒弹窗"),r("span",{className:"wdb-block-note"},"仅工作日自动触发")),r("div",{className:"wdb-reminder-card"},r("div",{className:"wdb-reminder-head"},r("span",{className:"wdb-reminder-icon wdb-reminder-icon--lunch"},r(I,{name:"bowl",size:18})),r("div",{className:"wdb-reminder-copy"},r("strong",null,"午休提醒"),r("span",null,"自带饭？可以关掉，清静一整天。")),r("button",{type:"button",role:"switch","aria-checked":u.lunchPromptEnabled,"aria-label":"午休弹窗提醒",className:`wdb-switch${u.lunchPromptEnabled?" is-on":""}`,onClick:()=>fe("lunchPromptEnabled",!u.lunchPromptEnabled,["lunchLeadMin","lunchText"])},r("i",null))),u.lunchPromptEnabled?r("div",{className:"wdb-lunch-fields"},r("label",{className:"wdb-lunch-field wdb-lunch-field--lead"},r("span",{className:"wdb-field-label"},"提前"),r("span",{className:"wdb-inline-input"},r("input",{ref:E,type:"number",min:1,max:wa,step:1,value:u.lunchLeadMin,onChange:S=>fe("lunchLeadMin",S.target.value,["lunchLeadMin"]),"aria-label":"午休前提前分钟数","aria-invalid":!!c.lunchLeadMin,"aria-describedby":c.lunchLeadMin?"wdb-lead-error":void 0}),r("span",null,"分钟"))),r("label",{className:"wdb-lunch-field wdb-lunch-field--text"},r("span",{className:"wdb-field-label"},"弹窗内容"),r("input",{ref:X,type:"text",className:`wdb-input${c.lunchText?" is-invalid":""}`,value:u.lunchText,maxLength:xa,placeholder:"要叫外卖了",onChange:S=>fe("lunchText",S.target.value,["lunchText"]),"aria-label":"午休弹窗提示内容","aria-invalid":!!c.lunchText,autoComplete:"off","aria-describedby":c.lunchText?"wdb-text-error":void 0})),c.lunchLeadMin?r(ya,{id:"wdb-lead-error"},c.lunchLeadMin):null,c.lunchText?r(ya,{id:"wdb-text-error"},c.lunchText):null,r("div",{className:"wdb-reminder-actions"},r("span",{className:"wdb-reminder-example"},`午休前 ${Tt} 分钟提示`),r("button",{type:"button",className:"wdb-soft-btn",disabled:Nm,onClick:Sm},"预览午休弹窗"))):r("p",{className:"wdb-help wdb-reminder-off-note"},"午休提醒已关闭，自带饭也很香。")),r("div",{className:"wdb-reminder-card wdb-reminder-card--off"},r("div",{className:"wdb-reminder-head"},r("span",{className:"wdb-reminder-icon wdb-reminder-icon--off"},r(I,{name:"door",size:18})),r("div",{className:"wdb-reminder-copy"},r("strong",null,"下班提醒 · 固定提前 5 分钟"),r("span",{className:"wdb-off-copy"},"准备关电脑下班了")),r("button",{type:"button",className:"wdb-soft-btn wdb-soft-btn--gold",onClick:()=>l({kind:"off",preview:!0})},"预览")),r("p",{className:"wdb-help wdb-off-note"},"下班前 5 分钟弹出金色暴富大弹窗，配 Agnes 手绘的亿万富豪递美金名场面。"))),r("div",{className:"wdb-preview-strip","aria-label":"当前草稿的实时计算预览"},r("div",{className:"wdb-preview-cell"},r("span",null,"本月工作日"),r("b",null,`${oe.workdays} 天`)),r("div",{className:"wdb-preview-cell"},r("span",null,"预计日薪"),r("b",null,Ea?za(oe.dailyPay):"—")),r("div",{className:"wdb-preview-cell"},r("span",null,"每 0.1 秒约"),r("b",null,Ea?`+¥${oe.perTick.toFixed(4)}`:"—")))),r("div",{className:"wdb-settings-foot"},f?r("p",{className:"wdb-form-summary",role:"alert"},r(I,{name:"info",size:14}),f):null,r("button",{type:"submit",className:"wdb-save-btn"},r(I,{name:"zap",size:16}),"保存设置，继续打气"),r("p",{className:"wdb-privacy"},r(I,{name:"shield",size:12}),"设置与日历只保存在这台电脑，不会上传。"))))}var sm=[{x:9,delay:.1,dur:5.8,rot:-18,scale:.95,tone:0},{x:19,delay:2.1,dur:6.8,rot:24,scale:1.15,tone:1},{x:29,delay:4,dur:5.2,rot:-30,scale:.8,tone:0},{x:38,delay:1.3,dur:7.4,rot:14,scale:1.1,tone:1},{x:46,delay:3.2,dur:6,rot:-22,scale:.88,tone:0},{x:54,delay:.7,dur:6.6,rot:34,scale:1,tone:0},{x:62,delay:2.7,dur:5.4,rot:-12,scale:1.2,tone:1},{x:70,delay:5.1,dur:7,rot:28,scale:.85,tone:0},{x:78,delay:1.9,dur:6.2,rot:-36,scale:1.12,tone:1},{x:86,delay:3.8,dur:5.6,rot:20,scale:.92,tone:0},{x:93,delay:.3,dur:6.9,rot:-24,scale:1.08,tone:0},{x:64,delay:4.5,dur:7.8,rot:10,scale:.75,tone:0},{x:24,delay:5.8,dur:6.4,rot:40,scale:.8,tone:1},{x:42,delay:3.5,dur:8.2,rot:-8,scale:.7,tone:1}];function bm({popup:n,config:t,metrics:e,onClose:l}){let a=n.kind==="off",u=_h(n.kind,t,e,n.preview,n.preview?n.lead:void 0),i=U.default.useRef(null),c=U.default.useRef(l);if(c.current=l,U.default.useEffect(()=>{let g=i.current,b=document.activeElement,m='button:not([disabled]),[href],input:not([disabled]),select:not([disabled]),textarea:not([disabled]),[tabindex]:not([tabindex="-1"])',w=g?g.querySelector('[data-wdb-autofocus="true"]'):null,x=g?g.querySelector(m):null;if(w||x)try{(w||x).focus({preventScroll:!0})}catch{}function N(h){if(h.key==="Escape"){h.preventDefault(),h.stopPropagation(),c.current();return}if(h.key!=="Tab"||!g)return;let d=Array.from(g.querySelectorAll(m)).filter(z=>!z.disabled&&!z.hidden&&z.getAttribute("aria-hidden")!=="true");if(!d.length){h.preventDefault();return}let p=d[0],y=d[d.length-1];h.shiftKey&&document.activeElement===p?(h.preventDefault(),y.focus()):!h.shiftKey&&document.activeElement===y&&(h.preventDefault(),p.focus())}return document.addEventListener("keydown",N,!0),()=>{if(document.removeEventListener("keydown",N,!0),b&&typeof b.focus=="function")try{b.focus({preventScroll:!0})}catch{}}},[n.kind,n.preview]),a)return r("div",{className:"wdb-modal-layer wdb-modal-layer--off",onMouseDown:g=>{g.target===g.currentTarget&&g.stopPropagation()}},r("div",{ref:i,className:"wdb-money-pop",role:"dialog","aria-modal":"true","aria-labelledby":"wdb-off-title","aria-describedby":"wdb-off-desc",tabIndex:-1},r("div",{className:"wdb-money-bg","aria-hidden":"true"}),r("div",{className:"wdb-money-shade","aria-hidden":"true"}),r("div",{className:"wdb-money-sparkles","aria-hidden":"true"}),r("div",{className:"wdb-rain","aria-hidden":"true"},sm.map((g,b)=>r("span",{key:b,className:`wdb-rain-bill wdb-rain-bill--tone${g.tone}`,style:{left:`${g.x}%`,animationDelay:`-${g.delay}s`,animationDuration:`${g.dur}s`,"--wdb-rot":`${g.rot}deg`,"--wdb-scale":g.scale}},r("i",null,"$")))),r("div",{className:"wdb-money-content"},r("span",{className:"wdb-off-kicker"},r("i",{className:"wdb-off-kicker-dot"}),`下班预警 · 还有 ${u} 分钟`),r("h2",{id:"wdb-off-title",className:"wdb-off-title","aria-label":"准备关电脑下班了"},r("span",{className:"wdb-off-title-line1"},"准备关电脑"),r("span",{className:"wdb-off-title-line2"},"下班了")),r("p",{id:"wdb-off-desc",className:"wdb-off-desc"},"今天的辛苦已经到账。收下这沓“精神奖金”，关上电脑，去过你自己的生活。"),r("div",{className:"wdb-off-meta"},r("span",null,"今日已赚"),r("b",null,za(e.earned)),r("em",null,"每一分都算数")),r("div",{className:"wdb-off-actions"},r("button",{type:"button",className:"wdb-gold-btn","data-wdb-autofocus":"true",onClick:l},"收下财运 · 准备下班"),r("button",{type:"button",className:"wdb-glass-btn",onClick:l},"再待一会儿")),r("div",{className:"wdb-credit"},"Agnes 绘制 · 画面为趣味演绎，不代表真实人物或实际馈赠")),r("button",{type:"button",className:"wdb-pop-close wdb-pop-close--gold",onClick:l,"aria-label":"关闭下班提醒"},r(I,{name:"x",size:18,strokeWidth:2.2})),n.preview?r("span",{className:"wdb-preview-flag wdb-preview-flag--gold"},"弹窗预览"):null));let o=n.preview?n.lead:t.lunchLeadMin,f=n.preview?n.text:t.lunchText,s=n.preview&&n.lunchStart?n.lunchStart:t.lunchStart;return r("div",{className:"wdb-modal-layer wdb-modal-layer--lunch",onMouseDown:g=>{g.target===g.currentTarget&&l()}},r("div",{ref:i,className:"wdb-lunch-pop",role:"dialog","aria-modal":"true","aria-labelledby":"wdb-lunch-title","aria-describedby":"wdb-lunch-desc",tabIndex:-1},r("div",{className:"wdb-lunch-sun wdb-lunch-sun--a","aria-hidden":"true"}),r("div",{className:"wdb-lunch-sun wdb-lunch-sun--b","aria-hidden":"true"}),r("div",{className:"wdb-lunch-art","aria-hidden":"true"},r("span",{className:"wdb-lunch-art-ring wdb-lunch-art-ring--one"}),r("span",{className:"wdb-lunch-art-ring wdb-lunch-art-ring--two"}),r("span",{className:"wdb-lunch-art-bowl"},r(I,{name:"bowl",size:34,strokeWidth:1.7})),r("span",{className:"wdb-lunch-art-spark wdb-lunch-art-spark--a"},r(I,{name:"sparkles",size:18})),r("span",{className:"wdb-lunch-art-spark wdb-lunch-art-spark--b"},r(I,{name:"sparkles",size:13}))),r("span",{className:"wdb-lunch-kicker"},`午休小提醒 · 还有 ${u} 分钟`),r("h2",{id:"wdb-lunch-title",className:"wdb-lunch-title"},f),r("p",{id:"wdb-lunch-desc",className:"wdb-lunch-desc"},`距离午休还有 ${u} 分钟。想好吃什么了吗？自带饭的同事可以在设置里关闭这段提醒。`),r("div",{className:"wdb-lunch-meta"},r("span",null,r(I,{name:"clock",size:13}),`午休 ${Hu(Tn(s)||720)} 开始`),r("span",null,"外卖可以下单啦")),r("button",{type:"button",className:"wdb-lunch-btn","data-wdb-autofocus":"true",onClick:l},n.preview?"关闭预览":"知道啦，等开饭"),r("button",{type:"button",className:"wdb-pop-close wdb-pop-close--warm",onClick:l,"aria-label":"关闭午休提醒"},r(I,{name:"x",size:17,strokeWidth:2.2})),n.preview?r("span",{className:"wdb-preview-flag"},"弹窗预览"):null))}function hm(){let[n]=U.default.useState(()=>{let j=Gh();return{config:j,ui:Lh(j.configured)}}),[t,e]=U.default.useState(n.config),[l,a]=U.default.useState(n.ui),[u,i]=U.default.useState(()=>Date.now()),[c,o]=U.default.useState(null),[f,s]=U.default.useState(null),[g,b]=U.default.useState(0),m=U.default.useRef(null),w=U.default.useRef(t),x=U.default.useRef(l),N=U.default.useRef(c),h=U.default.useRef(null),d=U.default.useRef(null);w.current=t,x.current=l,N.current=c,h.current===null&&(h.current=s2()),U.default.useEffect(()=>{let j=!0;function Rn(){let ce=Date.now();j&&i(ce);let ct=w.current,Mn=N.current;if(!ct.configured||Mn&&Mn.preview)return;let ot=Cc(ct,new Date(ce)),Ot=Ih(ct,ot,h.current);if(!Ot.length)return;h.current=Ph(h.current,ot.todayIso,Ot),b2(h.current);let rt=Ot[0];(!Mn||!Mn.preview&&Mn.kind!==rt.kind)&&o({kind:rt.kind,preview:!1})}Rn();let Tt=window.setInterval(Rn,Xh);return()=>{j=!1,window.clearInterval(Tt)}},[]),U.default.useEffect(()=>()=>{d.current&&window.clearTimeout(d.current)},[]),U.default.useEffect(()=>{if(!window.wbDesktop||typeof window.wbDesktop.resize!="function")return;let j=m.current;if(!j)return;let Rn=0,Tt="";function ce(){let ot=j.querySelector(".wdb-launcher");if(!ot)return;let Ot=ot.offsetHeight||44,rt=j.querySelector(".wdb-panel"),Aa=Ot;if(rt){let yl=rt.querySelector(".wdb-head"),qn=0;if(rt.classList.contains("wdb-panel--settings")){let Qe=rt.querySelector(".wdb-settings-scroll"),wl=rt.querySelector(".wdb-settings-foot");qn=(yl?yl.offsetHeight:0)+(Qe?Qe.scrollHeight:0)+(wl?wl.offsetHeight:0)+2}else{let Qe=rt.querySelector(".wdb-main-scroll");qn=(yl?yl.offsetHeight:0)+(Qe?Qe.scrollHeight:0)+2}Aa=Ot+9+qn}let Vu=Math.max(320,Math.floor((window.screen&&window.screen.availHeight||900)-44)),oe=x.current.expanded||N.current?408:Math.ceil(ot.getBoundingClientRect().width)+16,re=Math.min(Vu,Math.ceil(Aa+(rt?24:16)));N.current&&(re=Math.max(re,Math.min(Vu,680)));let Ea=`${oe}x${re}`;Ea!==Tt&&(Tt=Ea,window.wbDesktop.resize(oe,re,!!(N.current&&!N.current.preview)))}function ct(){Rn||(Rn=window.requestAnimationFrame(function(){Rn=0,ce()}))}ct();let Mn=null;return typeof ResizeObserver<"u"&&(Mn=new ResizeObserver(ct),Mn.observe(j)),window.addEventListener("resize",ct),function(){Rn&&window.cancelAnimationFrame&&window.cancelAnimationFrame(Rn),Mn&&Mn.disconnect(),window.removeEventListener("resize",ct)}},[l.expanded,l.view,t.configured,g,c]);let p=U.default.useMemo(()=>Cc(t,new Date(u)),[t,u,g]);function y(j){s(j),d.current&&window.clearTimeout(d.current),d.current=window.setTimeout(()=>s(null),3e3)}function z(j){x.current=j,a(j),Qf(j)}function O(){z({...x.current,expanded:!x.current.expanded}),i(Date.now())}function A(){d.current&&window.clearTimeout(d.current),d.current=null,s(null),z({...x.current,expanded:!1}),i(Date.now())}function E(){z({...x.current,expanded:!0,view:"settings"})}function X(){w.current.configured?z({...x.current,expanded:!0,view:"main"}):z({...x.current,expanded:!1,view:"settings"})}function C(j){let Rn=kh(j),Tt={expanded:!0,view:"main"},ce=Qf(Tt);w.current=j,x.current=Tt,e(j),a(Tt),o(null),N.current=null,i(Date.now()),y(Rn&&ce?"已保存，开始今天的打气！":"已应用设置，但本机存储不可用，刷新后会丢失")}function On(j){o({...j,preview:!0})}function vt(){N.current=null,o(null)}let Xn=!t.configured||l.view==="settings";return r(U.default.Fragment,null,r("style",{"data-workday-booster-style":""},e2),r("div",{ref:m,className:"wdb-layer","data-workday-booster":"","data-configured":t.configured?"true":"false",inert:c?!0:void 0},r(E2,{configured:t.configured,metrics:p,expanded:l.expanded,onToggle:O}),f?r("div",{className:"wdb-toast",role:"status"},r(I,{name:"check",size:14,strokeWidth:2.3}),f):null,l.expanded?r("section",{id:"wdb-panel",className:`wdb-panel${Xn?" wdb-panel--settings":" wdb-panel--main"}`,"aria-label":Xn?"上班打气器 · 设置":"上班打气器"},Xn?r(dm,{config:t,onSave:C,onBack:X,onPreview:On,onHolidaysUpdated:()=>b(j=>j+1)}):r(fm,{config:t,metrics:p,onSettings:E,onMinimize:A})):null),c?r(bm,{key:`${c.kind}-${c.preview?"preview":"live"}`,popup:c,config:t,metrics:p,onClose:vt}):null)}typeof location<"u"&&/[?&]test=1/.test(location.search)&&(globalThis.__WORKDAY_BOOSTER_TEST__=!0);window.wbDesktop={resize:function(n,t,e){window.chrome&&window.chrome.webview&&window.chrome.webview.postMessage(JSON.stringify({type:"resize",width:n,height:t,scale:window.devicePixelRatio||1,alert:!!e}))}};cm();window.WBEngine=({WbBooster:hm,WbPopup:bm,WbMainPanel:fm,WbSettingsPanel:dm,wbComputeMetrics:Cc,wbCountWorkdays:Qh,wbLoadConfig:Gh,wbNormalizeConfig:Uc,wbValidateConfig:_f,wbDraftFromConfig:$h,wbConfigFromDraft:nm,wbDuePopups:Ih,wbMarkFired:Ph,wbGetDayInfo:nd,wbNextHoliday:Wh,wbPopupRemainingMinutes:_h,wbLoadUi:Lh,wbSaveConfig:kh,wbSaveUi:Qf,wbReadJson:Yu,wbWriteJson:ju,wbFormatMoney:za,wbMoneyParts:Jh,wbFormatDateCN:td,wbClockText:Hu,wbIsDoubleWeek:$f,BUILTIN_CALENDAR:lm,WB_MONEY_RAIN:sm,WB_REST_MODES:Du,WB_DEFAULT_CONFIG:it,WB_STORAGE_KEY:Jf,WB_UI_KEY:Kf,WB_FIRED_KEY:Wf,WB_HOLIDAY_CACHE_KEY:ed,wbOnlinePlanFromPayload:Rc,wbBuildHolidayCacheEntry:ld,wbFetchHolidayYear:Zf,wbSyncNextYearHolidays:om,wbGetCoverage:Dc,wbGetHolidayCacheEntries:z2,wbLoadHolidayCache:cm,wbApplyHolidayEntries:ad,wbHolidaySyncTargetYear:ud,wbHolidayEntryStats:Tc,WB_HOLIDAY_SOURCES:um});})();
