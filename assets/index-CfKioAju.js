var e=Object.create,t=Object.defineProperty,n=Object.getOwnPropertyDescriptor,r=Object.getOwnPropertyNames,i=Object.getPrototypeOf,a=Object.prototype.hasOwnProperty,o=(e,t)=>()=>(t||(e((t={exports:{}}).exports,t),e=null),t.exports),s=(e,i,o,s)=>{if(i&&typeof i==`object`||typeof i==`function`)for(var c=r(i),l=0,u=c.length,d;l<u;l++)d=c[l],!a.call(e,d)&&d!==o&&t(e,d,{get:(e=>i[e]).bind(null,d),enumerable:!(s=n(i,d))||s.enumerable});return e},c=(n,r,a)=>(a=n==null?{}:e(i(n)),s(r||!n||!n.__esModule?t(a,`default`,{value:n,enumerable:!0}):a,n));(function(){let e=document.createElement(`link`).relList;if(e&&e.supports&&e.supports(`modulepreload`))return;for(let e of document.querySelectorAll(`link[rel="modulepreload"]`))n(e);new MutationObserver(e=>{for(let t of e)if(t.type===`childList`)for(let e of t.addedNodes)e.tagName===`LINK`&&e.rel===`modulepreload`&&n(e)}).observe(document,{childList:!0,subtree:!0});function t(e){let t={};return e.integrity&&(t.integrity=e.integrity),e.referrerPolicy&&(t.referrerPolicy=e.referrerPolicy),e.crossOrigin===`use-credentials`?t.credentials=`include`:e.crossOrigin===`anonymous`?t.credentials=`omit`:t.credentials=`same-origin`,t}function n(e){if(e.ep)return;e.ep=!0;let n=t(e);fetch(e.href,n)}})();var l=o((e=>{var t=Symbol.for(`react.transitional.element`),n=Symbol.for(`react.portal`),r=Symbol.for(`react.fragment`),i=Symbol.for(`react.strict_mode`),a=Symbol.for(`react.profiler`),o=Symbol.for(`react.consumer`),s=Symbol.for(`react.context`),c=Symbol.for(`react.forward_ref`),l=Symbol.for(`react.suspense`),u=Symbol.for(`react.memo`),d=Symbol.for(`react.lazy`),f=Symbol.for(`react.activity`),p=Symbol.iterator;function m(e){return typeof e!=`object`||!e?null:(e=p&&e[p]||e[`@@iterator`],typeof e==`function`?e:null)}var h={isMounted:function(){return!1},enqueueForceUpdate:function(){},enqueueReplaceState:function(){},enqueueSetState:function(){}},g=Object.assign,_={};function v(e,t,n){this.props=e,this.context=t,this.refs=_,this.updater=n||h}v.prototype.isReactComponent={},v.prototype.setState=function(e,t){if(typeof e!=`object`&&typeof e!=`function`&&e!=null)throw Error(`takes an object of state variables to update or a function which returns an object of state variables.`);this.updater.enqueueSetState(this,e,t,`setState`)},v.prototype.forceUpdate=function(e){this.updater.enqueueForceUpdate(this,e,`forceUpdate`)};function y(){}y.prototype=v.prototype;function b(e,t,n){this.props=e,this.context=t,this.refs=_,this.updater=n||h}var x=b.prototype=new y;x.constructor=b,g(x,v.prototype),x.isPureReactComponent=!0;var S=Array.isArray;function C(){}var w={H:null,A:null,T:null,S:null},ee=Object.prototype.hasOwnProperty;function te(e,n,r){var i=r.ref;return{$$typeof:t,type:e,key:n,ref:i===void 0?null:i,props:r}}function ne(e,t){return te(e.type,t,e.props)}function T(e){return typeof e==`object`&&!!e&&e.$$typeof===t}function re(e){var t={"=":`=0`,":":`=2`};return`$`+e.replace(/[=:]/g,function(e){return t[e]})}var ie=/\/+/g;function ae(e,t){return typeof e==`object`&&e&&e.key!=null?re(``+e.key):t.toString(36)}function oe(e){switch(e.status){case`fulfilled`:return e.value;case`rejected`:throw e.reason;default:switch(typeof e.status==`string`?e.then(C,C):(e.status=`pending`,e.then(function(t){e.status===`pending`&&(e.status=`fulfilled`,e.value=t)},function(t){e.status===`pending`&&(e.status=`rejected`,e.reason=t)})),e.status){case`fulfilled`:return e.value;case`rejected`:throw e.reason}}throw e}function se(e,r,i,a,o){var s=typeof e;(s===`undefined`||s===`boolean`)&&(e=null);var c=!1;if(e===null)c=!0;else switch(s){case`bigint`:case`string`:case`number`:c=!0;break;case`object`:switch(e.$$typeof){case t:case n:c=!0;break;case d:return c=e._init,se(c(e._payload),r,i,a,o)}}if(c)return o=o(e),c=a===``?`.`+ae(e,0):a,S(o)?(i=``,c!=null&&(i=c.replace(ie,`$&/`)+`/`),se(o,r,i,``,function(e){return e})):o!=null&&(T(o)&&(o=ne(o,i+(o.key==null||e&&e.key===o.key?``:(``+o.key).replace(ie,`$&/`)+`/`)+c)),r.push(o)),1;c=0;var l=a===``?`.`:a+`:`;if(S(e))for(var u=0;u<e.length;u++)a=e[u],s=l+ae(a,u),c+=se(a,r,i,s,o);else if(u=m(e),typeof u==`function`)for(e=u.call(e),u=0;!(a=e.next()).done;)a=a.value,s=l+ae(a,u++),c+=se(a,r,i,s,o);else if(s===`object`){if(typeof e.then==`function`)return se(oe(e),r,i,a,o);throw r=String(e),Error(`Objects are not valid as a React child (found: `+(r===`[object Object]`?`object with keys {`+Object.keys(e).join(`, `)+`}`:r)+`). If you meant to render a collection of children, use an array instead.`)}return c}function ce(e,t,n){if(e==null)return e;var r=[],i=0;return se(e,r,``,``,function(e){return t.call(n,e,i++)}),r}function le(e){if(e._status===-1){var t=e._result;t=t(),t.then(function(t){(e._status===0||e._status===-1)&&(e._status=1,e._result=t)},function(t){(e._status===0||e._status===-1)&&(e._status=2,e._result=t)}),e._status===-1&&(e._status=0,e._result=t)}if(e._status===1)return e._result.default;throw e._result}var E=typeof reportError==`function`?reportError:function(e){if(typeof window==`object`&&typeof window.ErrorEvent==`function`){var t=new window.ErrorEvent(`error`,{bubbles:!0,cancelable:!0,message:typeof e==`object`&&e&&typeof e.message==`string`?String(e.message):String(e),error:e});if(!window.dispatchEvent(t))return}else if(typeof process==`object`&&typeof process.emit==`function`){process.emit(`uncaughtException`,e);return}console.error(e)},D={map:ce,forEach:function(e,t,n){ce(e,function(){t.apply(this,arguments)},n)},count:function(e){var t=0;return ce(e,function(){t++}),t},toArray:function(e){return ce(e,function(e){return e})||[]},only:function(e){if(!T(e))throw Error(`React.Children.only expected to receive a single React element child.`);return e}};e.Activity=f,e.Children=D,e.Component=v,e.Fragment=r,e.Profiler=a,e.PureComponent=b,e.StrictMode=i,e.Suspense=l,e.__CLIENT_INTERNALS_DO_NOT_USE_OR_WARN_USERS_THEY_CANNOT_UPGRADE=w,e.__COMPILER_RUNTIME={__proto__:null,c:function(e){return w.H.useMemoCache(e)}},e.cache=function(e){return function(){return e.apply(null,arguments)}},e.cacheSignal=function(){return null},e.cloneElement=function(e,t,n){if(e==null)throw Error(`The argument must be a React element, but you passed `+e+`.`);var r=g({},e.props),i=e.key;if(t!=null)for(a in t.key!==void 0&&(i=``+t.key),t)!ee.call(t,a)||a===`key`||a===`__self`||a===`__source`||a===`ref`&&t.ref===void 0||(r[a]=t[a]);var a=arguments.length-2;if(a===1)r.children=n;else if(1<a){for(var o=Array(a),s=0;s<a;s++)o[s]=arguments[s+2];r.children=o}return te(e.type,i,r)},e.createContext=function(e){return e={$$typeof:s,_currentValue:e,_currentValue2:e,_threadCount:0,Provider:null,Consumer:null},e.Provider=e,e.Consumer={$$typeof:o,_context:e},e},e.createElement=function(e,t,n){var r,i={},a=null;if(t!=null)for(r in t.key!==void 0&&(a=``+t.key),t)ee.call(t,r)&&r!==`key`&&r!==`__self`&&r!==`__source`&&(i[r]=t[r]);var o=arguments.length-2;if(o===1)i.children=n;else if(1<o){for(var s=Array(o),c=0;c<o;c++)s[c]=arguments[c+2];i.children=s}if(e&&e.defaultProps)for(r in o=e.defaultProps,o)i[r]===void 0&&(i[r]=o[r]);return te(e,a,i)},e.createRef=function(){return{current:null}},e.forwardRef=function(e){return{$$typeof:c,render:e}},e.isValidElement=T,e.lazy=function(e){return{$$typeof:d,_payload:{_status:-1,_result:e},_init:le}},e.memo=function(e,t){return{$$typeof:u,type:e,compare:t===void 0?null:t}},e.startTransition=function(e){var t=w.T,n={};w.T=n;try{var r=e(),i=w.S;i!==null&&i(n,r),typeof r==`object`&&r&&typeof r.then==`function`&&r.then(C,E)}catch(e){E(e)}finally{t!==null&&n.types!==null&&(t.types=n.types),w.T=t}},e.unstable_useCacheRefresh=function(){return w.H.useCacheRefresh()},e.use=function(e){return w.H.use(e)},e.useActionState=function(e,t,n){return w.H.useActionState(e,t,n)},e.useCallback=function(e,t){return w.H.useCallback(e,t)},e.useContext=function(e){return w.H.useContext(e)},e.useDebugValue=function(){},e.useDeferredValue=function(e,t){return w.H.useDeferredValue(e,t)},e.useEffect=function(e,t){return w.H.useEffect(e,t)},e.useEffectEvent=function(e){return w.H.useEffectEvent(e)},e.useId=function(){return w.H.useId()},e.useImperativeHandle=function(e,t,n){return w.H.useImperativeHandle(e,t,n)},e.useInsertionEffect=function(e,t){return w.H.useInsertionEffect(e,t)},e.useLayoutEffect=function(e,t){return w.H.useLayoutEffect(e,t)},e.useMemo=function(e,t){return w.H.useMemo(e,t)},e.useOptimistic=function(e,t){return w.H.useOptimistic(e,t)},e.useReducer=function(e,t,n){return w.H.useReducer(e,t,n)},e.useRef=function(e){return w.H.useRef(e)},e.useState=function(e){return w.H.useState(e)},e.useSyncExternalStore=function(e,t,n){return w.H.useSyncExternalStore(e,t,n)},e.useTransition=function(){return w.H.useTransition()},e.version=`19.2.7`})),u=o(((e,t)=>{t.exports=l()})),d=o((e=>{function t(e,t){var n=e.length;e.push(t);a:for(;0<n;){var r=n-1>>>1,a=e[r];if(0<i(a,t))e[r]=t,e[n]=a,n=r;else break a}}function n(e){return e.length===0?null:e[0]}function r(e){if(e.length===0)return null;var t=e[0],n=e.pop();if(n!==t){e[0]=n;a:for(var r=0,a=e.length,o=a>>>1;r<o;){var s=2*(r+1)-1,c=e[s],l=s+1,u=e[l];if(0>i(c,n))l<a&&0>i(u,c)?(e[r]=u,e[l]=n,r=l):(e[r]=c,e[s]=n,r=s);else if(l<a&&0>i(u,n))e[r]=u,e[l]=n,r=l;else break a}}return t}function i(e,t){var n=e.sortIndex-t.sortIndex;return n===0?e.id-t.id:n}if(e.unstable_now=void 0,typeof performance==`object`&&typeof performance.now==`function`){var a=performance;e.unstable_now=function(){return a.now()}}else{var o=Date,s=o.now();e.unstable_now=function(){return o.now()-s}}var c=[],l=[],u=1,d=null,f=3,p=!1,m=!1,h=!1,g=!1,_=typeof setTimeout==`function`?setTimeout:null,v=typeof clearTimeout==`function`?clearTimeout:null,y=typeof setImmediate<`u`?setImmediate:null;function b(e){for(var i=n(l);i!==null;){if(i.callback===null)r(l);else if(i.startTime<=e)r(l),i.sortIndex=i.expirationTime,t(c,i);else break;i=n(l)}}function x(e){if(h=!1,b(e),!m)if(n(c)!==null)m=!0,S||(S=!0,T());else{var t=n(l);t!==null&&ae(x,t.startTime-e)}}var S=!1,C=-1,w=5,ee=-1;function te(){return g?!0:!(e.unstable_now()-ee<w)}function ne(){if(g=!1,S){var t=e.unstable_now();ee=t;var i=!0;try{a:{m=!1,h&&(h=!1,v(C),C=-1),p=!0;var a=f;try{b:{for(b(t),d=n(c);d!==null&&!(d.expirationTime>t&&te());){var o=d.callback;if(typeof o==`function`){d.callback=null,f=d.priorityLevel;var s=o(d.expirationTime<=t);if(t=e.unstable_now(),typeof s==`function`){d.callback=s,b(t),i=!0;break b}d===n(c)&&r(c),b(t)}else r(c);d=n(c)}if(d!==null)i=!0;else{var u=n(l);u!==null&&ae(x,u.startTime-t),i=!1}}break a}finally{d=null,f=a,p=!1}i=void 0}}finally{i?T():S=!1}}}var T;if(typeof y==`function`)T=function(){y(ne)};else if(typeof MessageChannel<`u`){var re=new MessageChannel,ie=re.port2;re.port1.onmessage=ne,T=function(){ie.postMessage(null)}}else T=function(){_(ne,0)};function ae(t,n){C=_(function(){t(e.unstable_now())},n)}e.unstable_IdlePriority=5,e.unstable_ImmediatePriority=1,e.unstable_LowPriority=4,e.unstable_NormalPriority=3,e.unstable_Profiling=null,e.unstable_UserBlockingPriority=2,e.unstable_cancelCallback=function(e){e.callback=null},e.unstable_forceFrameRate=function(e){0>e||125<e?console.error(`forceFrameRate takes a positive int between 0 and 125, forcing frame rates higher than 125 fps is not supported`):w=0<e?Math.floor(1e3/e):5},e.unstable_getCurrentPriorityLevel=function(){return f},e.unstable_next=function(e){switch(f){case 1:case 2:case 3:var t=3;break;default:t=f}var n=f;f=t;try{return e()}finally{f=n}},e.unstable_requestPaint=function(){g=!0},e.unstable_runWithPriority=function(e,t){switch(e){case 1:case 2:case 3:case 4:case 5:break;default:e=3}var n=f;f=e;try{return t()}finally{f=n}},e.unstable_scheduleCallback=function(r,i,a){var o=e.unstable_now();switch(typeof a==`object`&&a?(a=a.delay,a=typeof a==`number`&&0<a?o+a:o):a=o,r){case 1:var s=-1;break;case 2:s=250;break;case 5:s=1073741823;break;case 4:s=1e4;break;default:s=5e3}return s=a+s,r={id:u++,callback:i,priorityLevel:r,startTime:a,expirationTime:s,sortIndex:-1},a>o?(r.sortIndex=a,t(l,r),n(c)===null&&r===n(l)&&(h?(v(C),C=-1):h=!0,ae(x,a-o))):(r.sortIndex=s,t(c,r),m||p||(m=!0,S||(S=!0,T()))),r},e.unstable_shouldYield=te,e.unstable_wrapCallback=function(e){var t=f;return function(){var n=f;f=t;try{return e.apply(this,arguments)}finally{f=n}}}})),f=o(((e,t)=>{t.exports=d()})),p=o((e=>{var t=u();function n(e){var t=`https://react.dev/errors/`+e;if(1<arguments.length){t+=`?args[]=`+encodeURIComponent(arguments[1]);for(var n=2;n<arguments.length;n++)t+=`&args[]=`+encodeURIComponent(arguments[n])}return`Minified React error #`+e+`; visit `+t+` for the full message or use the non-minified dev environment for full errors and additional helpful warnings.`}function r(){}var i={d:{f:r,r:function(){throw Error(n(522))},D:r,C:r,L:r,m:r,X:r,S:r,M:r},p:0,findDOMNode:null},a=Symbol.for(`react.portal`);function o(e,t,n){var r=3<arguments.length&&arguments[3]!==void 0?arguments[3]:null;return{$$typeof:a,key:r==null?null:``+r,children:e,containerInfo:t,implementation:n}}var s=t.__CLIENT_INTERNALS_DO_NOT_USE_OR_WARN_USERS_THEY_CANNOT_UPGRADE;function c(e,t){if(e===`font`)return``;if(typeof t==`string`)return t===`use-credentials`?t:``}e.__DOM_INTERNALS_DO_NOT_USE_OR_WARN_USERS_THEY_CANNOT_UPGRADE=i,e.createPortal=function(e,t){var r=2<arguments.length&&arguments[2]!==void 0?arguments[2]:null;if(!t||t.nodeType!==1&&t.nodeType!==9&&t.nodeType!==11)throw Error(n(299));return o(e,t,null,r)},e.flushSync=function(e){var t=s.T,n=i.p;try{if(s.T=null,i.p=2,e)return e()}finally{s.T=t,i.p=n,i.d.f()}},e.preconnect=function(e,t){typeof e==`string`&&(t?(t=t.crossOrigin,t=typeof t==`string`?t===`use-credentials`?t:``:void 0):t=null,i.d.C(e,t))},e.prefetchDNS=function(e){typeof e==`string`&&i.d.D(e)},e.preinit=function(e,t){if(typeof e==`string`&&t&&typeof t.as==`string`){var n=t.as,r=c(n,t.crossOrigin),a=typeof t.integrity==`string`?t.integrity:void 0,o=typeof t.fetchPriority==`string`?t.fetchPriority:void 0;n===`style`?i.d.S(e,typeof t.precedence==`string`?t.precedence:void 0,{crossOrigin:r,integrity:a,fetchPriority:o}):n===`script`&&i.d.X(e,{crossOrigin:r,integrity:a,fetchPriority:o,nonce:typeof t.nonce==`string`?t.nonce:void 0})}},e.preinitModule=function(e,t){if(typeof e==`string`)if(typeof t==`object`&&t){if(t.as==null||t.as===`script`){var n=c(t.as,t.crossOrigin);i.d.M(e,{crossOrigin:n,integrity:typeof t.integrity==`string`?t.integrity:void 0,nonce:typeof t.nonce==`string`?t.nonce:void 0})}}else t??i.d.M(e)},e.preload=function(e,t){if(typeof e==`string`&&typeof t==`object`&&t&&typeof t.as==`string`){var n=t.as,r=c(n,t.crossOrigin);i.d.L(e,n,{crossOrigin:r,integrity:typeof t.integrity==`string`?t.integrity:void 0,nonce:typeof t.nonce==`string`?t.nonce:void 0,type:typeof t.type==`string`?t.type:void 0,fetchPriority:typeof t.fetchPriority==`string`?t.fetchPriority:void 0,referrerPolicy:typeof t.referrerPolicy==`string`?t.referrerPolicy:void 0,imageSrcSet:typeof t.imageSrcSet==`string`?t.imageSrcSet:void 0,imageSizes:typeof t.imageSizes==`string`?t.imageSizes:void 0,media:typeof t.media==`string`?t.media:void 0})}},e.preloadModule=function(e,t){if(typeof e==`string`)if(t){var n=c(t.as,t.crossOrigin);i.d.m(e,{as:typeof t.as==`string`&&t.as!==`script`?t.as:void 0,crossOrigin:n,integrity:typeof t.integrity==`string`?t.integrity:void 0})}else i.d.m(e)},e.requestFormReset=function(e){i.d.r(e)},e.unstable_batchedUpdates=function(e,t){return e(t)},e.useFormState=function(e,t,n){return s.H.useFormState(e,t,n)},e.useFormStatus=function(){return s.H.useHostTransitionStatus()},e.version=`19.2.7`})),m=o(((e,t)=>{function n(){if(!(typeof __REACT_DEVTOOLS_GLOBAL_HOOK__>`u`||typeof __REACT_DEVTOOLS_GLOBAL_HOOK__.checkDCE!=`function`))try{__REACT_DEVTOOLS_GLOBAL_HOOK__.checkDCE(n)}catch(e){console.error(e)}}n(),t.exports=p()})),h=o((e=>{var t=f(),n=u(),r=m();function i(e){var t=`https://react.dev/errors/`+e;if(1<arguments.length){t+=`?args[]=`+encodeURIComponent(arguments[1]);for(var n=2;n<arguments.length;n++)t+=`&args[]=`+encodeURIComponent(arguments[n])}return`Minified React error #`+e+`; visit `+t+` for the full message or use the non-minified dev environment for full errors and additional helpful warnings.`}function a(e){return!(!e||e.nodeType!==1&&e.nodeType!==9&&e.nodeType!==11)}function o(e){var t=e,n=e;if(e.alternate)for(;t.return;)t=t.return;else{e=t;do t=e,t.flags&4098&&(n=t.return),e=t.return;while(e)}return t.tag===3?n:null}function s(e){if(e.tag===13){var t=e.memoizedState;if(t===null&&(e=e.alternate,e!==null&&(t=e.memoizedState)),t!==null)return t.dehydrated}return null}function c(e){if(e.tag===31){var t=e.memoizedState;if(t===null&&(e=e.alternate,e!==null&&(t=e.memoizedState)),t!==null)return t.dehydrated}return null}function l(e){if(o(e)!==e)throw Error(i(188))}function d(e){var t=e.alternate;if(!t){if(t=o(e),t===null)throw Error(i(188));return t===e?e:null}for(var n=e,r=t;;){var a=n.return;if(a===null)break;var s=a.alternate;if(s===null){if(r=a.return,r!==null){n=r;continue}break}if(a.child===s.child){for(s=a.child;s;){if(s===n)return l(a),e;if(s===r)return l(a),t;s=s.sibling}throw Error(i(188))}if(n.return!==r.return)n=a,r=s;else{for(var c=!1,u=a.child;u;){if(u===n){c=!0,n=a,r=s;break}if(u===r){c=!0,r=a,n=s;break}u=u.sibling}if(!c){for(u=s.child;u;){if(u===n){c=!0,n=s,r=a;break}if(u===r){c=!0,r=s,n=a;break}u=u.sibling}if(!c)throw Error(i(189))}}if(n.alternate!==r)throw Error(i(190))}if(n.tag!==3)throw Error(i(188));return n.stateNode.current===n?e:t}function p(e){var t=e.tag;if(t===5||t===26||t===27||t===6)return e;for(e=e.child;e!==null;){if(t=p(e),t!==null)return t;e=e.sibling}return null}var h=Object.assign,g=Symbol.for(`react.element`),_=Symbol.for(`react.transitional.element`),v=Symbol.for(`react.portal`),y=Symbol.for(`react.fragment`),b=Symbol.for(`react.strict_mode`),x=Symbol.for(`react.profiler`),S=Symbol.for(`react.consumer`),C=Symbol.for(`react.context`),w=Symbol.for(`react.forward_ref`),ee=Symbol.for(`react.suspense`),te=Symbol.for(`react.suspense_list`),ne=Symbol.for(`react.memo`),T=Symbol.for(`react.lazy`),re=Symbol.for(`react.activity`),ie=Symbol.for(`react.memo_cache_sentinel`),ae=Symbol.iterator;function oe(e){return typeof e!=`object`||!e?null:(e=ae&&e[ae]||e[`@@iterator`],typeof e==`function`?e:null)}var se=Symbol.for(`react.client.reference`);function ce(e){if(e==null)return null;if(typeof e==`function`)return e.$$typeof===se?null:e.displayName||e.name||null;if(typeof e==`string`)return e;switch(e){case y:return`Fragment`;case x:return`Profiler`;case b:return`StrictMode`;case ee:return`Suspense`;case te:return`SuspenseList`;case re:return`Activity`}if(typeof e==`object`)switch(e.$$typeof){case v:return`Portal`;case C:return e.displayName||`Context`;case S:return(e._context.displayName||`Context`)+`.Consumer`;case w:var t=e.render;return e=e.displayName,e||=(e=t.displayName||t.name||``,e===``?`ForwardRef`:`ForwardRef(`+e+`)`),e;case ne:return t=e.displayName||null,t===null?ce(e.type)||`Memo`:t;case T:t=e._payload,e=e._init;try{return ce(e(t))}catch{}}return null}var le=Array.isArray,E=n.__CLIENT_INTERNALS_DO_NOT_USE_OR_WARN_USERS_THEY_CANNOT_UPGRADE,D=r.__DOM_INTERNALS_DO_NOT_USE_OR_WARN_USERS_THEY_CANNOT_UPGRADE,ue={pending:!1,data:null,method:null,action:null},de=[],fe=-1;function pe(e){return{current:e}}function me(e){0>fe||(e.current=de[fe],de[fe]=null,fe--)}function O(e,t){fe++,de[fe]=e.current,e.current=t}var he=pe(null),ge=pe(null),_e=pe(null),ve=pe(null);function ye(e,t){switch(O(_e,t),O(ge,e),O(he,null),t.nodeType){case 9:case 11:e=(e=t.documentElement)&&(e=e.namespaceURI)?Vd(e):0;break;default:if(e=t.tagName,t=t.namespaceURI)t=Vd(t),e=Hd(t,e);else switch(e){case`svg`:e=1;break;case`math`:e=2;break;default:e=0}}me(he),O(he,e)}function be(){me(he),me(ge),me(_e)}function xe(e){e.memoizedState!==null&&O(ve,e);var t=he.current,n=Hd(t,e.type);t!==n&&(O(ge,e),O(he,n))}function Se(e){ge.current===e&&(me(he),me(ge)),ve.current===e&&(me(ve),Qf._currentValue=ue)}var Ce,we;function Te(e){if(Ce===void 0)try{throw Error()}catch(e){var t=e.stack.trim().match(/\n( *(at )?)/);Ce=t&&t[1]||``,we=-1<e.stack.indexOf(`
    at`)?` (<anonymous>)`:-1<e.stack.indexOf(`@`)?`@unknown:0:0`:``}return`
`+Ce+e+we}var Ee=!1;function De(e,t){if(!e||Ee)return``;Ee=!0;var n=Error.prepareStackTrace;Error.prepareStackTrace=void 0;try{var r={DetermineComponentFrameRoot:function(){try{if(t){var n=function(){throw Error()};if(Object.defineProperty(n.prototype,"props",{set:function(){throw Error()}}),typeof Reflect==`object`&&Reflect.construct){try{Reflect.construct(n,[])}catch(e){var r=e}Reflect.construct(e,[],n)}else{try{n.call()}catch(e){r=e}e.call(n.prototype)}}else{try{throw Error()}catch(e){r=e}(n=e())&&typeof n.catch==`function`&&n.catch(function(){})}}catch(e){if(e&&r&&typeof e.stack==`string`)return[e.stack,r.stack]}return[null,null]}};r.DetermineComponentFrameRoot.displayName=`DetermineComponentFrameRoot`;var i=Object.getOwnPropertyDescriptor(r.DetermineComponentFrameRoot,`name`);i&&i.configurable&&Object.defineProperty(r.DetermineComponentFrameRoot,"name",{value:`DetermineComponentFrameRoot`});var a=r.DetermineComponentFrameRoot(),o=a[0],s=a[1];if(o&&s){var c=o.split(`
`),l=s.split(`
`);for(i=r=0;r<c.length&&!c[r].includes(`DetermineComponentFrameRoot`);)r++;for(;i<l.length&&!l[i].includes(`DetermineComponentFrameRoot`);)i++;if(r===c.length||i===l.length)for(r=c.length-1,i=l.length-1;1<=r&&0<=i&&c[r]!==l[i];)i--;for(;1<=r&&0<=i;r--,i--)if(c[r]!==l[i]){if(r!==1||i!==1)do if(r--,i--,0>i||c[r]!==l[i]){var u=`
`+c[r].replace(` at new `,` at `);return e.displayName&&u.includes(`<anonymous>`)&&(u=u.replace(`<anonymous>`,e.displayName)),u}while(1<=r&&0<=i);break}}}finally{Ee=!1,Error.prepareStackTrace=n}return(n=e?e.displayName||e.name:``)?Te(n):``}function Oe(e,t){switch(e.tag){case 26:case 27:case 5:return Te(e.type);case 16:return Te(`Lazy`);case 13:return e.child!==t&&t!==null?Te(`Suspense Fallback`):Te(`Suspense`);case 19:return Te(`SuspenseList`);case 0:case 15:return De(e.type,!1);case 11:return De(e.type.render,!1);case 1:return De(e.type,!0);case 31:return Te(`Activity`);default:return``}}function ke(e){try{var t=``,n=null;do t+=Oe(e,n),n=e,e=e.return;while(e);return t}catch(e){return`
Error generating stack: `+e.message+`
`+e.stack}}var Ae=Object.prototype.hasOwnProperty,je=t.unstable_scheduleCallback,Me=t.unstable_cancelCallback,Ne=t.unstable_shouldYield,Pe=t.unstable_requestPaint,Fe=t.unstable_now,Ie=t.unstable_getCurrentPriorityLevel,Le=t.unstable_ImmediatePriority,Re=t.unstable_UserBlockingPriority,ze=t.unstable_NormalPriority,Be=t.unstable_LowPriority,Ve=t.unstable_IdlePriority,He=t.log,Ue=t.unstable_setDisableYieldValue,We=null,Ge=null;function Ke(e){if(typeof He==`function`&&Ue(e),Ge&&typeof Ge.setStrictMode==`function`)try{Ge.setStrictMode(We,e)}catch{}}var qe=Math.clz32?Math.clz32:Xe,Je=Math.log,Ye=Math.LN2;function Xe(e){return e>>>=0,e===0?32:31-(Je(e)/Ye|0)|0}var Ze=256,Qe=262144,$e=4194304;function et(e){var t=e&42;if(t!==0)return t;switch(e&-e){case 1:return 1;case 2:return 2;case 4:return 4;case 8:return 8;case 16:return 16;case 32:return 32;case 64:return 64;case 128:return 128;case 256:case 512:case 1024:case 2048:case 4096:case 8192:case 16384:case 32768:case 65536:case 131072:return e&261888;case 262144:case 524288:case 1048576:case 2097152:return e&3932160;case 4194304:case 8388608:case 16777216:case 33554432:return e&62914560;case 67108864:return 67108864;case 134217728:return 134217728;case 268435456:return 268435456;case 536870912:return 536870912;case 1073741824:return 0;default:return e}}function tt(e,t,n){var r=e.pendingLanes;if(r===0)return 0;var i=0,a=e.suspendedLanes,o=e.pingedLanes;e=e.warmLanes;var s=r&134217727;return s===0?(s=r&~a,s===0?o===0?n||(n=r&~e,n!==0&&(i=et(n))):i=et(o):i=et(s)):(r=s&~a,r===0?(o&=s,o===0?n||(n=s&~e,n!==0&&(i=et(n))):i=et(o)):i=et(r)),i===0?0:t!==0&&t!==i&&(t&a)===0&&(a=i&-i,n=t&-t,a>=n||a===32&&n&4194048)?t:i}function nt(e,t){return(e.pendingLanes&~(e.suspendedLanes&~e.pingedLanes)&t)===0}function rt(e,t){switch(e){case 1:case 2:case 4:case 8:case 64:return t+250;case 16:case 32:case 128:case 256:case 512:case 1024:case 2048:case 4096:case 8192:case 16384:case 32768:case 65536:case 131072:case 262144:case 524288:case 1048576:case 2097152:return t+5e3;case 4194304:case 8388608:case 16777216:case 33554432:return-1;case 67108864:case 134217728:case 268435456:case 536870912:case 1073741824:return-1;default:return-1}}function it(){var e=$e;return $e<<=1,!($e&62914560)&&($e=4194304),e}function at(e){for(var t=[],n=0;31>n;n++)t.push(e);return t}function ot(e,t){e.pendingLanes|=t,t!==268435456&&(e.suspendedLanes=0,e.pingedLanes=0,e.warmLanes=0)}function st(e,t,n,r,i,a){var o=e.pendingLanes;e.pendingLanes=n,e.suspendedLanes=0,e.pingedLanes=0,e.warmLanes=0,e.expiredLanes&=n,e.entangledLanes&=n,e.errorRecoveryDisabledLanes&=n,e.shellSuspendCounter=0;var s=e.entanglements,c=e.expirationTimes,l=e.hiddenUpdates;for(n=o&~n;0<n;){var u=31-qe(n),d=1<<u;s[u]=0,c[u]=-1;var f=l[u];if(f!==null)for(l[u]=null,u=0;u<f.length;u++){var p=f[u];p!==null&&(p.lane&=-536870913)}n&=~d}r!==0&&ct(e,r,0),a!==0&&i===0&&e.tag!==0&&(e.suspendedLanes|=a&~(o&~t))}function ct(e,t,n){e.pendingLanes|=t,e.suspendedLanes&=~t;var r=31-qe(t);e.entangledLanes|=t,e.entanglements[r]=e.entanglements[r]|1073741824|n&261930}function lt(e,t){var n=e.entangledLanes|=t;for(e=e.entanglements;n;){var r=31-qe(n),i=1<<r;i&t|e[r]&t&&(e[r]|=t),n&=~i}}function ut(e,t){var n=t&-t;return n=n&42?1:dt(n),(n&(e.suspendedLanes|t))===0?n:0}function dt(e){switch(e){case 2:e=1;break;case 8:e=4;break;case 32:e=16;break;case 256:case 512:case 1024:case 2048:case 4096:case 8192:case 16384:case 32768:case 65536:case 131072:case 262144:case 524288:case 1048576:case 2097152:case 4194304:case 8388608:case 16777216:case 33554432:e=128;break;case 268435456:e=134217728;break;default:e=0}return e}function ft(e){return e&=-e,2<e?8<e?e&134217727?32:268435456:8:2}function pt(){var e=D.p;return e===0?(e=window.event,e===void 0?32:mp(e.type)):e}function mt(e,t){var n=D.p;try{return D.p=e,t()}finally{D.p=n}}var ht=Math.random().toString(36).slice(2),gt=`__reactFiber$`+ht,_t=`__reactProps$`+ht,vt=`__reactContainer$`+ht,yt=`__reactEvents$`+ht,bt=`__reactListeners$`+ht,xt=`__reactHandles$`+ht,St=`__reactResources$`+ht,Ct=`__reactMarker$`+ht;function wt(e){delete e[gt],delete e[_t],delete e[yt],delete e[bt],delete e[xt]}function Tt(e){var t=e[gt];if(t)return t;for(var n=e.parentNode;n;){if(t=n[vt]||n[gt]){if(n=t.alternate,t.child!==null||n!==null&&n.child!==null)for(e=df(e);e!==null;){if(n=e[gt])return n;e=df(e)}return t}e=n,n=e.parentNode}return null}function Et(e){if(e=e[gt]||e[vt]){var t=e.tag;if(t===5||t===6||t===13||t===31||t===26||t===27||t===3)return e}return null}function Dt(e){var t=e.tag;if(t===5||t===26||t===27||t===6)return e.stateNode;throw Error(i(33))}function Ot(e){var t=e[St];return t||=e[St]={hoistableStyles:new Map,hoistableScripts:new Map},t}function kt(e){e[Ct]=!0}var At=new Set,jt={};function Mt(e,t){Nt(e,t),Nt(e+`Capture`,t)}function Nt(e,t){for(jt[e]=t,e=0;e<t.length;e++)At.add(t[e])}var Pt=RegExp(`^[:A-Z_a-z\\u00C0-\\u00D6\\u00D8-\\u00F6\\u00F8-\\u02FF\\u0370-\\u037D\\u037F-\\u1FFF\\u200C-\\u200D\\u2070-\\u218F\\u2C00-\\u2FEF\\u3001-\\uD7FF\\uF900-\\uFDCF\\uFDF0-\\uFFFD][:A-Z_a-z\\u00C0-\\u00D6\\u00D8-\\u00F6\\u00F8-\\u02FF\\u0370-\\u037D\\u037F-\\u1FFF\\u200C-\\u200D\\u2070-\\u218F\\u2C00-\\u2FEF\\u3001-\\uD7FF\\uF900-\\uFDCF\\uFDF0-\\uFFFD\\-.0-9\\u00B7\\u0300-\\u036F\\u203F-\\u2040]*$`),Ft={},It={};function Lt(e){return Ae.call(It,e)?!0:Ae.call(Ft,e)?!1:Pt.test(e)?It[e]=!0:(Ft[e]=!0,!1)}function Rt(e,t,n){if(Lt(t))if(n===null)e.removeAttribute(t);else{switch(typeof n){case`undefined`:case`function`:case`symbol`:e.removeAttribute(t);return;case`boolean`:var r=t.toLowerCase().slice(0,5);if(r!==`data-`&&r!==`aria-`){e.removeAttribute(t);return}}e.setAttribute(t,``+n)}}function zt(e,t,n){if(n===null)e.removeAttribute(t);else{switch(typeof n){case`undefined`:case`function`:case`symbol`:case`boolean`:e.removeAttribute(t);return}e.setAttribute(t,``+n)}}function Bt(e,t,n,r){if(r===null)e.removeAttribute(n);else{switch(typeof r){case`undefined`:case`function`:case`symbol`:case`boolean`:e.removeAttribute(n);return}e.setAttributeNS(t,n,``+r)}}function Vt(e){switch(typeof e){case`bigint`:case`boolean`:case`number`:case`string`:case`undefined`:return e;case`object`:return e;default:return``}}function Ht(e){var t=e.type;return(e=e.nodeName)&&e.toLowerCase()===`input`&&(t===`checkbox`||t===`radio`)}function Ut(e,t,n){var r=Object.getOwnPropertyDescriptor(e.constructor.prototype,t);if(!e.hasOwnProperty(t)&&r!==void 0&&typeof r.get==`function`&&typeof r.set==`function`){var i=r.get,a=r.set;return Object.defineProperty(e,t,{configurable:!0,get:function(){return i.call(this)},set:function(e){n=``+e,a.call(this,e)}}),Object.defineProperty(e,t,{enumerable:r.enumerable}),{getValue:function(){return n},setValue:function(e){n=``+e},stopTracking:function(){e._valueTracker=null,delete e[t]}}}}function Wt(e){if(!e._valueTracker){var t=Ht(e)?`checked`:`value`;e._valueTracker=Ut(e,t,``+e[t])}}function Gt(e){if(!e)return!1;var t=e._valueTracker;if(!t)return!0;var n=t.getValue(),r=``;return e&&(r=Ht(e)?e.checked?`true`:`false`:e.value),e=r,e===n?!1:(t.setValue(e),!0)}function Kt(e){if(e||=typeof document<`u`?document:void 0,e===void 0)return null;try{return e.activeElement||e.body}catch{return e.body}}var qt=/[\n"\\]/g;function Jt(e){return e.replace(qt,function(e){return`\\`+e.charCodeAt(0).toString(16)+` `})}function Yt(e,t,n,r,i,a,o,s){e.name=``,o!=null&&typeof o!=`function`&&typeof o!=`symbol`&&typeof o!=`boolean`?e.type=o:e.removeAttribute(`type`),t==null?o!==`submit`&&o!==`reset`||e.removeAttribute(`value`):o===`number`?(t===0&&e.value===``||e.value!=t)&&(e.value=``+Vt(t)):e.value!==``+Vt(t)&&(e.value=``+Vt(t)),t==null?n==null?r!=null&&e.removeAttribute(`value`):Zt(e,o,Vt(n)):Zt(e,o,Vt(t)),i==null&&a!=null&&(e.defaultChecked=!!a),i!=null&&(e.checked=i&&typeof i!=`function`&&typeof i!=`symbol`),s!=null&&typeof s!=`function`&&typeof s!=`symbol`&&typeof s!=`boolean`?e.name=``+Vt(s):e.removeAttribute(`name`)}function Xt(e,t,n,r,i,a,o,s){if(a!=null&&typeof a!=`function`&&typeof a!=`symbol`&&typeof a!=`boolean`&&(e.type=a),t!=null||n!=null){if(!(a!==`submit`&&a!==`reset`||t!=null)){Wt(e);return}n=n==null?``:``+Vt(n),t=t==null?n:``+Vt(t),s||t===e.value||(e.value=t),e.defaultValue=t}r??=i,r=typeof r!=`function`&&typeof r!=`symbol`&&!!r,e.checked=s?e.checked:!!r,e.defaultChecked=!!r,o!=null&&typeof o!=`function`&&typeof o!=`symbol`&&typeof o!=`boolean`&&(e.name=o),Wt(e)}function Zt(e,t,n){t===`number`&&Kt(e.ownerDocument)===e||e.defaultValue===``+n||(e.defaultValue=``+n)}function Qt(e,t,n,r){if(e=e.options,t){t={};for(var i=0;i<n.length;i++)t[`$`+n[i]]=!0;for(n=0;n<e.length;n++)i=t.hasOwnProperty(`$`+e[n].value),e[n].selected!==i&&(e[n].selected=i),i&&r&&(e[n].defaultSelected=!0)}else{for(n=``+Vt(n),t=null,i=0;i<e.length;i++){if(e[i].value===n){e[i].selected=!0,r&&(e[i].defaultSelected=!0);return}t!==null||e[i].disabled||(t=e[i])}t!==null&&(t.selected=!0)}}function $t(e,t,n){if(t!=null&&(t=``+Vt(t),t!==e.value&&(e.value=t),n==null)){e.defaultValue!==t&&(e.defaultValue=t);return}e.defaultValue=n==null?``:``+Vt(n)}function en(e,t,n,r){if(t==null){if(r!=null){if(n!=null)throw Error(i(92));if(le(r)){if(1<r.length)throw Error(i(93));r=r[0]}n=r}n??=``,t=n}n=Vt(t),e.defaultValue=n,r=e.textContent,r===n&&r!==``&&r!==null&&(e.value=r),Wt(e)}function tn(e,t){if(t){var n=e.firstChild;if(n&&n===e.lastChild&&n.nodeType===3){n.nodeValue=t;return}}e.textContent=t}var nn=new Set(`animationIterationCount aspectRatio borderImageOutset borderImageSlice borderImageWidth boxFlex boxFlexGroup boxOrdinalGroup columnCount columns flex flexGrow flexPositive flexShrink flexNegative flexOrder gridArea gridRow gridRowEnd gridRowSpan gridRowStart gridColumn gridColumnEnd gridColumnSpan gridColumnStart fontWeight lineClamp lineHeight opacity order orphans scale tabSize widows zIndex zoom fillOpacity floodOpacity stopOpacity strokeDasharray strokeDashoffset strokeMiterlimit strokeOpacity strokeWidth MozAnimationIterationCount MozBoxFlex MozBoxFlexGroup MozLineClamp msAnimationIterationCount msFlex msZoom msFlexGrow msFlexNegative msFlexOrder msFlexPositive msFlexShrink msGridColumn msGridColumnSpan msGridRow msGridRowSpan WebkitAnimationIterationCount WebkitBoxFlex WebKitBoxFlexGroup WebkitBoxOrdinalGroup WebkitColumnCount WebkitColumns WebkitFlex WebkitFlexGrow WebkitFlexPositive WebkitFlexShrink WebkitLineClamp`.split(` `));function rn(e,t,n){var r=t.indexOf(`--`)===0;n==null||typeof n==`boolean`||n===``?r?e.setProperty(t,``):t===`float`?e.cssFloat=``:e[t]=``:r?e.setProperty(t,n):typeof n!=`number`||n===0||nn.has(t)?t===`float`?e.cssFloat=n:e[t]=(``+n).trim():e[t]=n+`px`}function an(e,t,n){if(t!=null&&typeof t!=`object`)throw Error(i(62));if(e=e.style,n!=null){for(var r in n)!n.hasOwnProperty(r)||t!=null&&t.hasOwnProperty(r)||(r.indexOf(`--`)===0?e.setProperty(r,``):r===`float`?e.cssFloat=``:e[r]=``);for(var a in t)r=t[a],t.hasOwnProperty(a)&&n[a]!==r&&rn(e,a,r)}else for(var o in t)t.hasOwnProperty(o)&&rn(e,o,t[o])}function on(e){if(e.indexOf(`-`)===-1)return!1;switch(e){case`annotation-xml`:case`color-profile`:case`font-face`:case`font-face-src`:case`font-face-uri`:case`font-face-format`:case`font-face-name`:case`missing-glyph`:return!1;default:return!0}}var sn=new Map([[`acceptCharset`,`accept-charset`],[`htmlFor`,`for`],[`httpEquiv`,`http-equiv`],[`crossOrigin`,`crossorigin`],[`accentHeight`,`accent-height`],[`alignmentBaseline`,`alignment-baseline`],[`arabicForm`,`arabic-form`],[`baselineShift`,`baseline-shift`],[`capHeight`,`cap-height`],[`clipPath`,`clip-path`],[`clipRule`,`clip-rule`],[`colorInterpolation`,`color-interpolation`],[`colorInterpolationFilters`,`color-interpolation-filters`],[`colorProfile`,`color-profile`],[`colorRendering`,`color-rendering`],[`dominantBaseline`,`dominant-baseline`],[`enableBackground`,`enable-background`],[`fillOpacity`,`fill-opacity`],[`fillRule`,`fill-rule`],[`floodColor`,`flood-color`],[`floodOpacity`,`flood-opacity`],[`fontFamily`,`font-family`],[`fontSize`,`font-size`],[`fontSizeAdjust`,`font-size-adjust`],[`fontStretch`,`font-stretch`],[`fontStyle`,`font-style`],[`fontVariant`,`font-variant`],[`fontWeight`,`font-weight`],[`glyphName`,`glyph-name`],[`glyphOrientationHorizontal`,`glyph-orientation-horizontal`],[`glyphOrientationVertical`,`glyph-orientation-vertical`],[`horizAdvX`,`horiz-adv-x`],[`horizOriginX`,`horiz-origin-x`],[`imageRendering`,`image-rendering`],[`letterSpacing`,`letter-spacing`],[`lightingColor`,`lighting-color`],[`markerEnd`,`marker-end`],[`markerMid`,`marker-mid`],[`markerStart`,`marker-start`],[`overlinePosition`,`overline-position`],[`overlineThickness`,`overline-thickness`],[`paintOrder`,`paint-order`],[`panose-1`,`panose-1`],[`pointerEvents`,`pointer-events`],[`renderingIntent`,`rendering-intent`],[`shapeRendering`,`shape-rendering`],[`stopColor`,`stop-color`],[`stopOpacity`,`stop-opacity`],[`strikethroughPosition`,`strikethrough-position`],[`strikethroughThickness`,`strikethrough-thickness`],[`strokeDasharray`,`stroke-dasharray`],[`strokeDashoffset`,`stroke-dashoffset`],[`strokeLinecap`,`stroke-linecap`],[`strokeLinejoin`,`stroke-linejoin`],[`strokeMiterlimit`,`stroke-miterlimit`],[`strokeOpacity`,`stroke-opacity`],[`strokeWidth`,`stroke-width`],[`textAnchor`,`text-anchor`],[`textDecoration`,`text-decoration`],[`textRendering`,`text-rendering`],[`transformOrigin`,`transform-origin`],[`underlinePosition`,`underline-position`],[`underlineThickness`,`underline-thickness`],[`unicodeBidi`,`unicode-bidi`],[`unicodeRange`,`unicode-range`],[`unitsPerEm`,`units-per-em`],[`vAlphabetic`,`v-alphabetic`],[`vHanging`,`v-hanging`],[`vIdeographic`,`v-ideographic`],[`vMathematical`,`v-mathematical`],[`vectorEffect`,`vector-effect`],[`vertAdvY`,`vert-adv-y`],[`vertOriginX`,`vert-origin-x`],[`vertOriginY`,`vert-origin-y`],[`wordSpacing`,`word-spacing`],[`writingMode`,`writing-mode`],[`xmlnsXlink`,`xmlns:xlink`],[`xHeight`,`x-height`]]),cn=/^[\u0000-\u001F ]*j[\r\n\t]*a[\r\n\t]*v[\r\n\t]*a[\r\n\t]*s[\r\n\t]*c[\r\n\t]*r[\r\n\t]*i[\r\n\t]*p[\r\n\t]*t[\r\n\t]*:/i;function ln(e){return cn.test(``+e)?`javascript:throw new Error('React has blocked a javascript: URL as a security precaution.')`:e}function un(){}var dn=null;function fn(e){return e=e.target||e.srcElement||window,e.correspondingUseElement&&(e=e.correspondingUseElement),e.nodeType===3?e.parentNode:e}var pn=null,mn=null;function hn(e){var t=Et(e);if(t&&(e=t.stateNode)){var n=e[_t]||null;a:switch(e=t.stateNode,t.type){case`input`:if(Yt(e,n.value,n.defaultValue,n.defaultValue,n.checked,n.defaultChecked,n.type,n.name),t=n.name,n.type===`radio`&&t!=null){for(n=e;n.parentNode;)n=n.parentNode;for(n=n.querySelectorAll(`input[name="`+Jt(``+t)+`"][type="radio"]`),t=0;t<n.length;t++){var r=n[t];if(r!==e&&r.form===e.form){var a=r[_t]||null;if(!a)throw Error(i(90));Yt(r,a.value,a.defaultValue,a.defaultValue,a.checked,a.defaultChecked,a.type,a.name)}}for(t=0;t<n.length;t++)r=n[t],r.form===e.form&&Gt(r)}break a;case`textarea`:$t(e,n.value,n.defaultValue);break a;case`select`:t=n.value,t!=null&&Qt(e,!!n.multiple,t,!1)}}}var gn=!1;function _n(e,t,n){if(gn)return e(t,n);gn=!0;try{return e(t)}finally{if(gn=!1,(pn!==null||mn!==null)&&(bu(),pn&&(t=pn,e=mn,mn=pn=null,hn(t),e)))for(t=0;t<e.length;t++)hn(e[t])}}function vn(e,t){var n=e.stateNode;if(n===null)return null;var r=n[_t]||null;if(r===null)return null;n=r[t];a:switch(t){case`onClick`:case`onClickCapture`:case`onDoubleClick`:case`onDoubleClickCapture`:case`onMouseDown`:case`onMouseDownCapture`:case`onMouseMove`:case`onMouseMoveCapture`:case`onMouseUp`:case`onMouseUpCapture`:case`onMouseEnter`:(r=!r.disabled)||(e=e.type,r=!(e===`button`||e===`input`||e===`select`||e===`textarea`)),e=!r;break a;default:e=!1}if(e)return null;if(n&&typeof n!=`function`)throw Error(i(231,t,typeof n));return n}var yn=!(typeof window>`u`||window.document===void 0||window.document.createElement===void 0),bn=!1;if(yn)try{var xn={};Object.defineProperty(xn,"passive",{get:function(){bn=!0}}),window.addEventListener(`test`,xn,xn),window.removeEventListener(`test`,xn,xn)}catch{bn=!1}var Sn=null,Cn=null,wn=null;function Tn(){if(wn)return wn;var e,t=Cn,n=t.length,r,i=`value`in Sn?Sn.value:Sn.textContent,a=i.length;for(e=0;e<n&&t[e]===i[e];e++);var o=n-e;for(r=1;r<=o&&t[n-r]===i[a-r];r++);return wn=i.slice(e,1<r?1-r:void 0)}function En(e){var t=e.keyCode;return`charCode`in e?(e=e.charCode,e===0&&t===13&&(e=13)):e=t,e===10&&(e=13),32<=e||e===13?e:0}function Dn(){return!0}function On(){return!1}function kn(e){function t(t,n,r,i,a){for(var o in this._reactName=t,this._targetInst=r,this.type=n,this.nativeEvent=i,this.target=a,this.currentTarget=null,e)e.hasOwnProperty(o)&&(t=e[o],this[o]=t?t(i):i[o]);return this.isDefaultPrevented=(i.defaultPrevented==null?!1===i.returnValue:i.defaultPrevented)?Dn:On,this.isPropagationStopped=On,this}return h(t.prototype,{preventDefault:function(){this.defaultPrevented=!0;var e=this.nativeEvent;e&&(e.preventDefault?e.preventDefault():typeof e.returnValue!=`unknown`&&(e.returnValue=!1),this.isDefaultPrevented=Dn)},stopPropagation:function(){var e=this.nativeEvent;e&&(e.stopPropagation?e.stopPropagation():typeof e.cancelBubble!=`unknown`&&(e.cancelBubble=!0),this.isPropagationStopped=Dn)},persist:function(){},isPersistent:Dn}),t}var An={eventPhase:0,bubbles:0,cancelable:0,timeStamp:function(e){return e.timeStamp||Date.now()},defaultPrevented:0,isTrusted:0},jn=kn(An),Mn=h({},An,{view:0,detail:0}),Nn=kn(Mn),Pn,Fn,In,Ln=h({},Mn,{screenX:0,screenY:0,clientX:0,clientY:0,pageX:0,pageY:0,ctrlKey:0,shiftKey:0,altKey:0,metaKey:0,getModifierState:Jn,button:0,buttons:0,relatedTarget:function(e){return e.relatedTarget===void 0?e.fromElement===e.srcElement?e.toElement:e.fromElement:e.relatedTarget},movementX:function(e){return`movementX`in e?e.movementX:(e!==In&&(In&&e.type===`mousemove`?(Pn=e.screenX-In.screenX,Fn=e.screenY-In.screenY):Fn=Pn=0,In=e),Pn)},movementY:function(e){return`movementY`in e?e.movementY:Fn}}),Rn=kn(Ln),zn=kn(h({},Ln,{dataTransfer:0})),Bn=kn(h({},Mn,{relatedTarget:0})),Vn=kn(h({},An,{animationName:0,elapsedTime:0,pseudoElement:0})),Hn=kn(h({},An,{clipboardData:function(e){return`clipboardData`in e?e.clipboardData:window.clipboardData}})),Un=kn(h({},An,{data:0})),Wn={Esc:`Escape`,Spacebar:` `,Left:`ArrowLeft`,Up:`ArrowUp`,Right:`ArrowRight`,Down:`ArrowDown`,Del:`Delete`,Win:`OS`,Menu:`ContextMenu`,Apps:`ContextMenu`,Scroll:`ScrollLock`,MozPrintableKey:`Unidentified`},Gn={8:`Backspace`,9:`Tab`,12:`Clear`,13:`Enter`,16:`Shift`,17:`Control`,18:`Alt`,19:`Pause`,20:`CapsLock`,27:`Escape`,32:` `,33:`PageUp`,34:`PageDown`,35:`End`,36:`Home`,37:`ArrowLeft`,38:`ArrowUp`,39:`ArrowRight`,40:`ArrowDown`,45:`Insert`,46:`Delete`,112:`F1`,113:`F2`,114:`F3`,115:`F4`,116:`F5`,117:`F6`,118:`F7`,119:`F8`,120:`F9`,121:`F10`,122:`F11`,123:`F12`,144:`NumLock`,145:`ScrollLock`,224:`Meta`},Kn={Alt:`altKey`,Control:`ctrlKey`,Meta:`metaKey`,Shift:`shiftKey`};function qn(e){var t=this.nativeEvent;return t.getModifierState?t.getModifierState(e):(e=Kn[e])?!!t[e]:!1}function Jn(){return qn}var Yn=kn(h({},Mn,{key:function(e){if(e.key){var t=Wn[e.key]||e.key;if(t!==`Unidentified`)return t}return e.type===`keypress`?(e=En(e),e===13?`Enter`:String.fromCharCode(e)):e.type===`keydown`||e.type===`keyup`?Gn[e.keyCode]||`Unidentified`:``},code:0,location:0,ctrlKey:0,shiftKey:0,altKey:0,metaKey:0,repeat:0,locale:0,getModifierState:Jn,charCode:function(e){return e.type===`keypress`?En(e):0},keyCode:function(e){return e.type===`keydown`||e.type===`keyup`?e.keyCode:0},which:function(e){return e.type===`keypress`?En(e):e.type===`keydown`||e.type===`keyup`?e.keyCode:0}})),Xn=kn(h({},Ln,{pointerId:0,width:0,height:0,pressure:0,tangentialPressure:0,tiltX:0,tiltY:0,twist:0,pointerType:0,isPrimary:0})),Zn=kn(h({},Mn,{touches:0,targetTouches:0,changedTouches:0,altKey:0,metaKey:0,ctrlKey:0,shiftKey:0,getModifierState:Jn})),Qn=kn(h({},An,{propertyName:0,elapsedTime:0,pseudoElement:0})),$n=kn(h({},Ln,{deltaX:function(e){return`deltaX`in e?e.deltaX:`wheelDeltaX`in e?-e.wheelDeltaX:0},deltaY:function(e){return`deltaY`in e?e.deltaY:`wheelDeltaY`in e?-e.wheelDeltaY:`wheelDelta`in e?-e.wheelDelta:0},deltaZ:0,deltaMode:0})),k=kn(h({},An,{newState:0,oldState:0})),er=[9,13,27,32],A=yn&&`CompositionEvent`in window,tr=null;yn&&`documentMode`in document&&(tr=document.documentMode);var nr=yn&&`TextEvent`in window&&!tr,rr=yn&&(!A||tr&&8<tr&&11>=tr),ir=` `,ar=!1;function or(e,t){switch(e){case`keyup`:return er.indexOf(t.keyCode)!==-1;case`keydown`:return t.keyCode!==229;case`keypress`:case`mousedown`:case`focusout`:return!0;default:return!1}}function sr(e){return e=e.detail,typeof e==`object`&&`data`in e?e.data:null}var cr=!1;function lr(e,t){switch(e){case`compositionend`:return sr(t);case`keypress`:return t.which===32?(ar=!0,ir):null;case`textInput`:return e=t.data,e===ir&&ar?null:e;default:return null}}function ur(e,t){if(cr)return e===`compositionend`||!A&&or(e,t)?(e=Tn(),wn=Cn=Sn=null,cr=!1,e):null;switch(e){case`paste`:return null;case`keypress`:if(!(t.ctrlKey||t.altKey||t.metaKey)||t.ctrlKey&&t.altKey){if(t.char&&1<t.char.length)return t.char;if(t.which)return String.fromCharCode(t.which)}return null;case`compositionend`:return rr&&t.locale!==`ko`?null:t.data;default:return null}}var dr={color:!0,date:!0,datetime:!0,"datetime-local":!0,email:!0,month:!0,number:!0,password:!0,range:!0,search:!0,tel:!0,text:!0,time:!0,url:!0,week:!0};function fr(e){var t=e&&e.nodeName&&e.nodeName.toLowerCase();return t===`input`?!!dr[e.type]:t===`textarea`}function pr(e,t,n,r){pn?mn?mn.push(r):mn=[r]:pn=r,t=Ed(t,`onChange`),0<t.length&&(n=new jn(`onChange`,`change`,null,n,r),e.push({event:n,listeners:t}))}var j=null,mr=null;function hr(e){yd(e,0)}function gr(e){if(Gt(Dt(e)))return e}function _r(e,t){if(e===`change`)return t}var vr=!1;if(yn){var yr;if(yn){var br=`oninput`in document;if(!br){var xr=document.createElement(`div`);xr.setAttribute(`oninput`,`return;`),br=typeof xr.oninput==`function`}yr=br}else yr=!1;vr=yr&&(!document.documentMode||9<document.documentMode)}function Sr(){j&&(j.detachEvent(`onpropertychange`,Cr),mr=j=null)}function Cr(e){if(e.propertyName===`value`&&gr(mr)){var t=[];pr(t,mr,e,fn(e)),_n(hr,t)}}function wr(e,t,n){e===`focusin`?(Sr(),j=t,mr=n,j.attachEvent(`onpropertychange`,Cr)):e===`focusout`&&Sr()}function Tr(e){if(e===`selectionchange`||e===`keyup`||e===`keydown`)return gr(mr)}function M(e,t){if(e===`click`)return gr(t)}function Er(e,t){if(e===`input`||e===`change`)return gr(t)}function Dr(e,t){return e===t&&(e!==0||1/e==1/t)||e!==e&&t!==t}var Or=typeof Object.is==`function`?Object.is:Dr;function kr(e,t){if(Or(e,t))return!0;if(typeof e!=`object`||!e||typeof t!=`object`||!t)return!1;var n=Object.keys(e),r=Object.keys(t);if(n.length!==r.length)return!1;for(r=0;r<n.length;r++){var i=n[r];if(!Ae.call(t,i)||!Or(e[i],t[i]))return!1}return!0}function Ar(e){for(;e&&e.firstChild;)e=e.firstChild;return e}function jr(e,t){var n=Ar(e);e=0;for(var r;n;){if(n.nodeType===3){if(r=e+n.textContent.length,e<=t&&r>=t)return{node:n,offset:t-e};e=r}a:{for(;n;){if(n.nextSibling){n=n.nextSibling;break a}n=n.parentNode}n=void 0}n=Ar(n)}}function Mr(e,t){return e&&t?e===t?!0:e&&e.nodeType===3?!1:t&&t.nodeType===3?Mr(e,t.parentNode):`contains`in e?e.contains(t):e.compareDocumentPosition?!!(e.compareDocumentPosition(t)&16):!1:!1}function Nr(e){e=e!=null&&e.ownerDocument!=null&&e.ownerDocument.defaultView!=null?e.ownerDocument.defaultView:window;for(var t=Kt(e.document);t instanceof e.HTMLIFrameElement;){try{var n=typeof t.contentWindow.location.href==`string`}catch{n=!1}if(n)e=t.contentWindow;else break;t=Kt(e.document)}return t}function Pr(e){var t=e&&e.nodeName&&e.nodeName.toLowerCase();return t&&(t===`input`&&(e.type===`text`||e.type===`search`||e.type===`tel`||e.type===`url`||e.type===`password`)||t===`textarea`||e.contentEditable===`true`)}var Fr=yn&&`documentMode`in document&&11>=document.documentMode,Ir=null,Lr=null,Rr=null,zr=!1;function Br(e,t,n){var r=n.window===n?n.document:n.nodeType===9?n:n.ownerDocument;zr||Ir==null||Ir!==Kt(r)||(r=Ir,`selectionStart`in r&&Pr(r)?r={start:r.selectionStart,end:r.selectionEnd}:(r=(r.ownerDocument&&r.ownerDocument.defaultView||window).getSelection(),r={anchorNode:r.anchorNode,anchorOffset:r.anchorOffset,focusNode:r.focusNode,focusOffset:r.focusOffset}),Rr&&kr(Rr,r)||(Rr=r,r=Ed(Lr,`onSelect`),0<r.length&&(t=new jn(`onSelect`,`select`,null,t,n),e.push({event:t,listeners:r}),t.target=Ir)))}function Vr(e,t){var n={};return n[e.toLowerCase()]=t.toLowerCase(),n[`Webkit`+e]=`webkit`+t,n[`Moz`+e]=`moz`+t,n}var Hr={animationend:Vr(`Animation`,`AnimationEnd`),animationiteration:Vr(`Animation`,`AnimationIteration`),animationstart:Vr(`Animation`,`AnimationStart`),transitionrun:Vr(`Transition`,`TransitionRun`),transitionstart:Vr(`Transition`,`TransitionStart`),transitioncancel:Vr(`Transition`,`TransitionCancel`),transitionend:Vr(`Transition`,`TransitionEnd`)},Ur={},Wr={};yn&&(Wr=document.createElement(`div`).style,`AnimationEvent`in window||(delete Hr.animationend.animation,delete Hr.animationiteration.animation,delete Hr.animationstart.animation),`TransitionEvent`in window||delete Hr.transitionend.transition);function Gr(e){if(Ur[e])return Ur[e];if(!Hr[e])return e;var t=Hr[e],n;for(n in t)if(t.hasOwnProperty(n)&&n in Wr)return Ur[e]=t[n];return e}var Kr=Gr(`animationend`),qr=Gr(`animationiteration`),Jr=Gr(`animationstart`),Yr=Gr(`transitionrun`),Xr=Gr(`transitionstart`),Zr=Gr(`transitioncancel`),Qr=Gr(`transitionend`),$r=new Map,ei=`abort auxClick beforeToggle cancel canPlay canPlayThrough click close contextMenu copy cut drag dragEnd dragEnter dragExit dragLeave dragOver dragStart drop durationChange emptied encrypted ended error gotPointerCapture input invalid keyDown keyPress keyUp load loadedData loadedMetadata loadStart lostPointerCapture mouseDown mouseMove mouseOut mouseOver mouseUp paste pause play playing pointerCancel pointerDown pointerMove pointerOut pointerOver pointerUp progress rateChange reset resize seeked seeking stalled submit suspend timeUpdate touchCancel touchEnd touchStart volumeChange scroll toggle touchMove waiting wheel`.split(` `);ei.push(`scrollEnd`);function ti(e,t){$r.set(e,t),Mt(t,[e])}var ni=typeof reportError==`function`?reportError:function(e){if(typeof window==`object`&&typeof window.ErrorEvent==`function`){var t=new window.ErrorEvent(`error`,{bubbles:!0,cancelable:!0,message:typeof e==`object`&&e&&typeof e.message==`string`?String(e.message):String(e),error:e});if(!window.dispatchEvent(t))return}else if(typeof process==`object`&&typeof process.emit==`function`){process.emit(`uncaughtException`,e);return}console.error(e)},ri=[],ii=0,ai=0;function oi(){for(var e=ii,t=ai=ii=0;t<e;){var n=ri[t];ri[t++]=null;var r=ri[t];ri[t++]=null;var i=ri[t];ri[t++]=null;var a=ri[t];if(ri[t++]=null,r!==null&&i!==null){var o=r.pending;o===null?i.next=i:(i.next=o.next,o.next=i),r.pending=i}a!==0&&ui(n,i,a)}}function si(e,t,n,r){ri[ii++]=e,ri[ii++]=t,ri[ii++]=n,ri[ii++]=r,ai|=r,e.lanes|=r,e=e.alternate,e!==null&&(e.lanes|=r)}function ci(e,t,n,r){return si(e,t,n,r),di(e)}function li(e,t){return si(e,null,null,t),di(e)}function ui(e,t,n){e.lanes|=n;var r=e.alternate;r!==null&&(r.lanes|=n);for(var i=!1,a=e.return;a!==null;)a.childLanes|=n,r=a.alternate,r!==null&&(r.childLanes|=n),a.tag===22&&(e=a.stateNode,e===null||e._visibility&1||(i=!0)),e=a,a=a.return;return e.tag===3?(a=e.stateNode,i&&t!==null&&(i=31-qe(n),e=a.hiddenUpdates,r=e[i],r===null?e[i]=[t]:r.push(t),t.lane=n|536870912),a):null}function di(e){if(50<du)throw du=0,fu=null,Error(i(185));for(var t=e.return;t!==null;)e=t,t=e.return;return e.tag===3?e.stateNode:null}var fi={};function pi(e,t,n,r){this.tag=e,this.key=n,this.sibling=this.child=this.return=this.stateNode=this.type=this.elementType=null,this.index=0,this.refCleanup=this.ref=null,this.pendingProps=t,this.dependencies=this.memoizedState=this.updateQueue=this.memoizedProps=null,this.mode=r,this.subtreeFlags=this.flags=0,this.deletions=null,this.childLanes=this.lanes=0,this.alternate=null}function mi(e,t,n,r){return new pi(e,t,n,r)}function hi(e){return e=e.prototype,!(!e||!e.isReactComponent)}function gi(e,t){var n=e.alternate;return n===null?(n=mi(e.tag,t,e.key,e.mode),n.elementType=e.elementType,n.type=e.type,n.stateNode=e.stateNode,n.alternate=e,e.alternate=n):(n.pendingProps=t,n.type=e.type,n.flags=0,n.subtreeFlags=0,n.deletions=null),n.flags=e.flags&65011712,n.childLanes=e.childLanes,n.lanes=e.lanes,n.child=e.child,n.memoizedProps=e.memoizedProps,n.memoizedState=e.memoizedState,n.updateQueue=e.updateQueue,t=e.dependencies,n.dependencies=t===null?null:{lanes:t.lanes,firstContext:t.firstContext},n.sibling=e.sibling,n.index=e.index,n.ref=e.ref,n.refCleanup=e.refCleanup,n}function _i(e,t){e.flags&=65011714;var n=e.alternate;return n===null?(e.childLanes=0,e.lanes=t,e.child=null,e.subtreeFlags=0,e.memoizedProps=null,e.memoizedState=null,e.updateQueue=null,e.dependencies=null,e.stateNode=null):(e.childLanes=n.childLanes,e.lanes=n.lanes,e.child=n.child,e.subtreeFlags=0,e.deletions=null,e.memoizedProps=n.memoizedProps,e.memoizedState=n.memoizedState,e.updateQueue=n.updateQueue,e.type=n.type,t=n.dependencies,e.dependencies=t===null?null:{lanes:t.lanes,firstContext:t.firstContext}),e}function vi(e,t,n,r,a,o){var s=0;if(r=e,typeof e==`function`)hi(e)&&(s=1);else if(typeof e==`string`)s=Uf(e,n,he.current)?26:e===`html`||e===`head`||e===`body`?27:5;else a:switch(e){case re:return e=mi(31,n,t,a),e.elementType=re,e.lanes=o,e;case y:return yi(n.children,a,o,t);case b:s=8,a|=24;break;case x:return e=mi(12,n,t,a|2),e.elementType=x,e.lanes=o,e;case ee:return e=mi(13,n,t,a),e.elementType=ee,e.lanes=o,e;case te:return e=mi(19,n,t,a),e.elementType=te,e.lanes=o,e;default:if(typeof e==`object`&&e)switch(e.$$typeof){case C:s=10;break a;case S:s=9;break a;case w:s=11;break a;case ne:s=14;break a;case T:s=16,r=null;break a}s=29,n=Error(i(130,e===null?`null`:typeof e,``)),r=null}return t=mi(s,n,t,a),t.elementType=e,t.type=r,t.lanes=o,t}function yi(e,t,n,r){return e=mi(7,e,r,t),e.lanes=n,e}function bi(e,t,n){return e=mi(6,e,null,t),e.lanes=n,e}function xi(e){var t=mi(18,null,null,0);return t.stateNode=e,t}function Si(e,t,n){return t=mi(4,e.children===null?[]:e.children,e.key,t),t.lanes=n,t.stateNode={containerInfo:e.containerInfo,pendingChildren:null,implementation:e.implementation},t}var Ci=new WeakMap;function wi(e,t){if(typeof e==`object`&&e){var n=Ci.get(e);return n===void 0?(t={value:e,source:t,stack:ke(t)},Ci.set(e,t),t):n}return{value:e,source:t,stack:ke(t)}}var Ti=[],Ei=0,Di=null,Oi=0,ki=[],Ai=0,ji=null,Mi=1,Ni=``;function Pi(e,t){Ti[Ei++]=Oi,Ti[Ei++]=Di,Di=e,Oi=t}function Fi(e,t,n){ki[Ai++]=Mi,ki[Ai++]=Ni,ki[Ai++]=ji,ji=e;var r=Mi;e=Ni;var i=32-qe(r)-1;r&=~(1<<i),n+=1;var a=32-qe(t)+i;if(30<a){var o=i-i%5;a=(r&(1<<o)-1).toString(32),r>>=o,i-=o,Mi=1<<32-qe(t)+i|n<<i|r,Ni=a+e}else Mi=1<<a|n<<i|r,Ni=e}function Ii(e){e.return!==null&&(Pi(e,1),Fi(e,1,0))}function Li(e){for(;e===Di;)Di=Ti[--Ei],Ti[Ei]=null,Oi=Ti[--Ei],Ti[Ei]=null;for(;e===ji;)ji=ki[--Ai],ki[Ai]=null,Ni=ki[--Ai],ki[Ai]=null,Mi=ki[--Ai],ki[Ai]=null}function Ri(e,t){ki[Ai++]=Mi,ki[Ai++]=Ni,ki[Ai++]=ji,Mi=t.id,Ni=t.overflow,ji=e}var zi=null,N=null,P=!1,Bi=null,Vi=!1,Hi=Error(i(519));function Ui(e){throw Yi(wi(Error(i(418,1<arguments.length&&arguments[1]!==void 0&&arguments[1]?`text`:`HTML`,``)),e)),Hi}function Wi(e){var t=e.stateNode,n=e.type,r=e.memoizedProps;switch(t[gt]=e,t[_t]=r,n){case`dialog`:Q(`cancel`,t),Q(`close`,t);break;case`iframe`:case`object`:case`embed`:Q(`load`,t);break;case`video`:case`audio`:for(n=0;n<_d.length;n++)Q(_d[n],t);break;case`source`:Q(`error`,t);break;case`img`:case`image`:case`link`:Q(`error`,t),Q(`load`,t);break;case`details`:Q(`toggle`,t);break;case`input`:Q(`invalid`,t),Xt(t,r.value,r.defaultValue,r.checked,r.defaultChecked,r.type,r.name,!0);break;case`select`:Q(`invalid`,t);break;case`textarea`:Q(`invalid`,t),en(t,r.value,r.defaultValue,r.children)}n=r.children,typeof n!=`string`&&typeof n!=`number`&&typeof n!=`bigint`||t.textContent===``+n||!0===r.suppressHydrationWarning||Md(t.textContent,n)?(r.popover!=null&&(Q(`beforetoggle`,t),Q(`toggle`,t)),r.onScroll!=null&&Q(`scroll`,t),r.onScrollEnd!=null&&Q(`scrollend`,t),r.onClick!=null&&(t.onclick=un),t=!0):t=!1,t||Ui(e,!0)}function Gi(e){for(zi=e.return;zi;)switch(zi.tag){case 5:case 31:case 13:Vi=!1;return;case 27:case 3:Vi=!0;return;default:zi=zi.return}}function Ki(e){if(e!==zi)return!1;if(!P)return Gi(e),P=!0,!1;var t=e.tag,n;if((n=t!==3&&t!==27)&&((n=t===5)&&(n=e.type,n=!(n!==`form`&&n!==`button`)||Ud(e.type,e.memoizedProps)),n=!n),n&&N&&Ui(e),Gi(e),t===13){if(e=e.memoizedState,e=e===null?null:e.dehydrated,!e)throw Error(i(317));N=uf(e)}else if(t===31){if(e=e.memoizedState,e=e===null?null:e.dehydrated,!e)throw Error(i(317));N=uf(e)}else t===27?(t=N,Zd(e.type)?(e=lf,lf=null,N=e):N=t):N=zi?cf(e.stateNode.nextSibling):null;return!0}function qi(){N=zi=null,P=!1}function Ji(){var e=Bi;return e!==null&&(Zl===null?Zl=e:Zl.push.apply(Zl,e),Bi=null),e}function Yi(e){Bi===null?Bi=[e]:Bi.push(e)}var Xi=pe(null),Zi=null,Qi=null;function $i(e,t,n){O(Xi,t._currentValue),t._currentValue=n}function ea(e){e._currentValue=Xi.current,me(Xi)}function ta(e,t,n){for(;e!==null;){var r=e.alternate;if((e.childLanes&t)===t?r!==null&&(r.childLanes&t)!==t&&(r.childLanes|=t):(e.childLanes|=t,r!==null&&(r.childLanes|=t)),e===n)break;e=e.return}}function na(e,t,n,r){var a=e.child;for(a!==null&&(a.return=e);a!==null;){var o=a.dependencies;if(o!==null){var s=a.child;o=o.firstContext;a:for(;o!==null;){var c=o;o=a;for(var l=0;l<t.length;l++)if(c.context===t[l]){o.lanes|=n,c=o.alternate,c!==null&&(c.lanes|=n),ta(o.return,n,e),r||(s=null);break a}o=c.next}}else if(a.tag===18){if(s=a.return,s===null)throw Error(i(341));s.lanes|=n,o=s.alternate,o!==null&&(o.lanes|=n),ta(s,n,e),s=null}else s=a.child;if(s!==null)s.return=a;else for(s=a;s!==null;){if(s===e){s=null;break}if(a=s.sibling,a!==null){a.return=s.return,s=a;break}s=s.return}a=s}}function ra(e,t,n,r){e=null;for(var a=t,o=!1;a!==null;){if(!o){if(a.flags&524288)o=!0;else if(a.flags&262144)break}if(a.tag===10){var s=a.alternate;if(s===null)throw Error(i(387));if(s=s.memoizedProps,s!==null){var c=a.type;Or(a.pendingProps.value,s.value)||(e===null?e=[c]:e.push(c))}}else if(a===ve.current){if(s=a.alternate,s===null)throw Error(i(387));s.memoizedState.memoizedState!==a.memoizedState.memoizedState&&(e===null?e=[Qf]:e.push(Qf))}a=a.return}e!==null&&na(t,e,n,r),t.flags|=262144}function ia(e){for(e=e.firstContext;e!==null;){if(!Or(e.context._currentValue,e.memoizedValue))return!0;e=e.next}return!1}function aa(e){Zi=e,Qi=null,e=e.dependencies,e!==null&&(e.firstContext=null)}function oa(e){return ca(Zi,e)}function sa(e,t){return Zi===null&&aa(e),ca(e,t)}function ca(e,t){var n=t._currentValue;if(t={context:t,memoizedValue:n,next:null},Qi===null){if(e===null)throw Error(i(308));Qi=t,e.dependencies={lanes:0,firstContext:t},e.flags|=524288}else Qi=Qi.next=t;return n}var la=typeof AbortController<`u`?AbortController:function(){var e=[],t=this.signal={aborted:!1,addEventListener:function(t,n){e.push(n)}};this.abort=function(){t.aborted=!0,e.forEach(function(e){return e()})}},ua=t.unstable_scheduleCallback,da=t.unstable_NormalPriority,F={$$typeof:C,Consumer:null,Provider:null,_currentValue:null,_currentValue2:null,_threadCount:0};function fa(){return{controller:new la,data:new Map,refCount:0}}function pa(e){e.refCount--,e.refCount===0&&ua(da,function(){e.controller.abort()})}var ma=null,ha=0,ga=0,_a=null;function va(e,t){if(ma===null){var n=ma=[];ha=0,ga=dd(),_a={status:`pending`,value:void 0,then:function(e){n.push(e)}}}return ha++,t.then(ya,ya),t}function ya(){if(--ha===0&&ma!==null){_a!==null&&(_a.status=`fulfilled`);var e=ma;ma=null,ga=0,_a=null;for(var t=0;t<e.length;t++)(0,e[t])()}}function ba(e,t){var n=[],r={status:`pending`,value:null,reason:null,then:function(e){n.push(e)}};return e.then(function(){r.status=`fulfilled`,r.value=t;for(var e=0;e<n.length;e++)(0,n[e])(t)},function(e){for(r.status=`rejected`,r.reason=e,e=0;e<n.length;e++)(0,n[e])(void 0)}),r}var xa=E.S;E.S=function(e,t){eu=Fe(),typeof t==`object`&&t&&typeof t.then==`function`&&va(e,t),xa!==null&&xa(e,t)};var Sa=pe(null);function Ca(){var e=Sa.current;return e===null?K.pooledCache:e}function wa(e,t){t===null?O(Sa,Sa.current):O(Sa,t.pool)}function Ta(){var e=Ca();return e===null?null:{parent:F._currentValue,pool:e}}var Ea=Error(i(460)),Da=Error(i(474)),Oa=Error(i(542)),ka={then:function(){}};function Aa(e){return e=e.status,e===`fulfilled`||e===`rejected`}function ja(e,t,n){switch(n=e[n],n===void 0?e.push(t):n!==t&&(t.then(un,un),t=n),t.status){case`fulfilled`:return t.value;case`rejected`:throw e=t.reason,Fa(e),e;default:if(typeof t.status==`string`)t.then(un,un);else{if(e=K,e!==null&&100<e.shellSuspendCounter)throw Error(i(482));e=t,e.status=`pending`,e.then(function(e){if(t.status===`pending`){var n=t;n.status=`fulfilled`,n.value=e}},function(e){if(t.status===`pending`){var n=t;n.status=`rejected`,n.reason=e}})}switch(t.status){case`fulfilled`:return t.value;case`rejected`:throw e=t.reason,Fa(e),e}throw Na=t,Ea}}function Ma(e){try{var t=e._init;return t(e._payload)}catch(e){throw typeof e==`object`&&e&&typeof e.then==`function`?(Na=e,Ea):e}}var Na=null;function Pa(){if(Na===null)throw Error(i(459));var e=Na;return Na=null,e}function Fa(e){if(e===Ea||e===Oa)throw Error(i(483))}var Ia=null,La=0;function Ra(e){var t=La;return La+=1,Ia===null&&(Ia=[]),ja(Ia,e,t)}function za(e,t){t=t.props.ref,e.ref=t===void 0?null:t}function Ba(e,t){throw t.$$typeof===g?Error(i(525)):(e=Object.prototype.toString.call(t),Error(i(31,e===`[object Object]`?`object with keys {`+Object.keys(t).join(`, `)+`}`:e)))}function Va(e){function t(t,n){if(e){var r=t.deletions;r===null?(t.deletions=[n],t.flags|=16):r.push(n)}}function n(n,r){if(!e)return null;for(;r!==null;)t(n,r),r=r.sibling;return null}function r(e){for(var t=new Map;e!==null;)e.key===null?t.set(e.index,e):t.set(e.key,e),e=e.sibling;return t}function a(e,t){return e=gi(e,t),e.index=0,e.sibling=null,e}function o(t,n,r){return t.index=r,e?(r=t.alternate,r===null?(t.flags|=67108866,n):(r=r.index,r<n?(t.flags|=67108866,n):r)):(t.flags|=1048576,n)}function s(t){return e&&t.alternate===null&&(t.flags|=67108866),t}function c(e,t,n,r){return t===null||t.tag!==6?(t=bi(n,e.mode,r),t.return=e,t):(t=a(t,n),t.return=e,t)}function l(e,t,n,r){var i=n.type;return i===y?d(e,t,n.props.children,r,n.key):t!==null&&(t.elementType===i||typeof i==`object`&&i&&i.$$typeof===T&&Ma(i)===t.type)?(t=a(t,n.props),za(t,n),t.return=e,t):(t=vi(n.type,n.key,n.props,null,e.mode,r),za(t,n),t.return=e,t)}function u(e,t,n,r){return t===null||t.tag!==4||t.stateNode.containerInfo!==n.containerInfo||t.stateNode.implementation!==n.implementation?(t=Si(n,e.mode,r),t.return=e,t):(t=a(t,n.children||[]),t.return=e,t)}function d(e,t,n,r,i){return t===null||t.tag!==7?(t=yi(n,e.mode,r,i),t.return=e,t):(t=a(t,n),t.return=e,t)}function f(e,t,n){if(typeof t==`string`&&t!==``||typeof t==`number`||typeof t==`bigint`)return t=bi(``+t,e.mode,n),t.return=e,t;if(typeof t==`object`&&t){switch(t.$$typeof){case _:return n=vi(t.type,t.key,t.props,null,e.mode,n),za(n,t),n.return=e,n;case v:return t=Si(t,e.mode,n),t.return=e,t;case T:return t=Ma(t),f(e,t,n)}if(le(t)||oe(t))return t=yi(t,e.mode,n,null),t.return=e,t;if(typeof t.then==`function`)return f(e,Ra(t),n);if(t.$$typeof===C)return f(e,sa(e,t),n);Ba(e,t)}return null}function p(e,t,n,r){var i=t===null?null:t.key;if(typeof n==`string`&&n!==``||typeof n==`number`||typeof n==`bigint`)return i===null?c(e,t,``+n,r):null;if(typeof n==`object`&&n){switch(n.$$typeof){case _:return n.key===i?l(e,t,n,r):null;case v:return n.key===i?u(e,t,n,r):null;case T:return n=Ma(n),p(e,t,n,r)}if(le(n)||oe(n))return i===null?d(e,t,n,r,null):null;if(typeof n.then==`function`)return p(e,t,Ra(n),r);if(n.$$typeof===C)return p(e,t,sa(e,n),r);Ba(e,n)}return null}function m(e,t,n,r,i){if(typeof r==`string`&&r!==``||typeof r==`number`||typeof r==`bigint`)return e=e.get(n)||null,c(t,e,``+r,i);if(typeof r==`object`&&r){switch(r.$$typeof){case _:return e=e.get(r.key===null?n:r.key)||null,l(t,e,r,i);case v:return e=e.get(r.key===null?n:r.key)||null,u(t,e,r,i);case T:return r=Ma(r),m(e,t,n,r,i)}if(le(r)||oe(r))return e=e.get(n)||null,d(t,e,r,i,null);if(typeof r.then==`function`)return m(e,t,n,Ra(r),i);if(r.$$typeof===C)return m(e,t,n,sa(t,r),i);Ba(t,r)}return null}function h(i,a,s,c){for(var l=null,u=null,d=a,h=a=0,g=null;d!==null&&h<s.length;h++){d.index>h?(g=d,d=null):g=d.sibling;var _=p(i,d,s[h],c);if(_===null){d===null&&(d=g);break}e&&d&&_.alternate===null&&t(i,d),a=o(_,a,h),u===null?l=_:u.sibling=_,u=_,d=g}if(h===s.length)return n(i,d),P&&Pi(i,h),l;if(d===null){for(;h<s.length;h++)d=f(i,s[h],c),d!==null&&(a=o(d,a,h),u===null?l=d:u.sibling=d,u=d);return P&&Pi(i,h),l}for(d=r(d);h<s.length;h++)g=m(d,i,h,s[h],c),g!==null&&(e&&g.alternate!==null&&d.delete(g.key===null?h:g.key),a=o(g,a,h),u===null?l=g:u.sibling=g,u=g);return e&&d.forEach(function(e){return t(i,e)}),P&&Pi(i,h),l}function g(a,s,c,l){if(c==null)throw Error(i(151));for(var u=null,d=null,h=s,g=s=0,_=null,v=c.next();h!==null&&!v.done;g++,v=c.next()){h.index>g?(_=h,h=null):_=h.sibling;var y=p(a,h,v.value,l);if(y===null){h===null&&(h=_);break}e&&h&&y.alternate===null&&t(a,h),s=o(y,s,g),d===null?u=y:d.sibling=y,d=y,h=_}if(v.done)return n(a,h),P&&Pi(a,g),u;if(h===null){for(;!v.done;g++,v=c.next())v=f(a,v.value,l),v!==null&&(s=o(v,s,g),d===null?u=v:d.sibling=v,d=v);return P&&Pi(a,g),u}for(h=r(h);!v.done;g++,v=c.next())v=m(h,a,g,v.value,l),v!==null&&(e&&v.alternate!==null&&h.delete(v.key===null?g:v.key),s=o(v,s,g),d===null?u=v:d.sibling=v,d=v);return e&&h.forEach(function(e){return t(a,e)}),P&&Pi(a,g),u}function b(e,r,o,c){if(typeof o==`object`&&o&&o.type===y&&o.key===null&&(o=o.props.children),typeof o==`object`&&o){switch(o.$$typeof){case _:a:{for(var l=o.key;r!==null;){if(r.key===l){if(l=o.type,l===y){if(r.tag===7){n(e,r.sibling),c=a(r,o.props.children),c.return=e,e=c;break a}}else if(r.elementType===l||typeof l==`object`&&l&&l.$$typeof===T&&Ma(l)===r.type){n(e,r.sibling),c=a(r,o.props),za(c,o),c.return=e,e=c;break a}n(e,r);break}else t(e,r);r=r.sibling}o.type===y?(c=yi(o.props.children,e.mode,c,o.key),c.return=e,e=c):(c=vi(o.type,o.key,o.props,null,e.mode,c),za(c,o),c.return=e,e=c)}return s(e);case v:a:{for(l=o.key;r!==null;){if(r.key===l)if(r.tag===4&&r.stateNode.containerInfo===o.containerInfo&&r.stateNode.implementation===o.implementation){n(e,r.sibling),c=a(r,o.children||[]),c.return=e,e=c;break a}else{n(e,r);break}else t(e,r);r=r.sibling}c=Si(o,e.mode,c),c.return=e,e=c}return s(e);case T:return o=Ma(o),b(e,r,o,c)}if(le(o))return h(e,r,o,c);if(oe(o)){if(l=oe(o),typeof l!=`function`)throw Error(i(150));return o=l.call(o),g(e,r,o,c)}if(typeof o.then==`function`)return b(e,r,Ra(o),c);if(o.$$typeof===C)return b(e,r,sa(e,o),c);Ba(e,o)}return typeof o==`string`&&o!==``||typeof o==`number`||typeof o==`bigint`?(o=``+o,r!==null&&r.tag===6?(n(e,r.sibling),c=a(r,o),c.return=e,e=c):(n(e,r),c=bi(o,e.mode,c),c.return=e,e=c),s(e)):n(e,r)}return function(e,t,n,r){try{La=0;var i=b(e,t,n,r);return Ia=null,i}catch(t){if(t===Ea||t===Oa)throw t;var a=mi(29,t,null,e.mode);return a.lanes=r,a.return=e,a}}}var Ha=Va(!0),Ua=Va(!1),Wa=!1;function Ga(e){e.updateQueue={baseState:e.memoizedState,firstBaseUpdate:null,lastBaseUpdate:null,shared:{pending:null,lanes:0,hiddenCallbacks:null},callbacks:null}}function Ka(e,t){e=e.updateQueue,t.updateQueue===e&&(t.updateQueue={baseState:e.baseState,firstBaseUpdate:e.firstBaseUpdate,lastBaseUpdate:e.lastBaseUpdate,shared:e.shared,callbacks:null})}function qa(e){return{lane:e,tag:0,payload:null,callback:null,next:null}}function Ja(e,t,n){var r=e.updateQueue;if(r===null)return null;if(r=r.shared,G&2){var i=r.pending;return i===null?t.next=t:(t.next=i.next,i.next=t),r.pending=t,t=di(e),ui(e,null,n),t}return si(e,r,t,n),di(e)}function Ya(e,t,n){if(t=t.updateQueue,t!==null&&(t=t.shared,n&4194048)){var r=t.lanes;r&=e.pendingLanes,n|=r,t.lanes=n,lt(e,n)}}function Xa(e,t){var n=e.updateQueue,r=e.alternate;if(r!==null&&(r=r.updateQueue,n===r)){var i=null,a=null;if(n=n.firstBaseUpdate,n!==null){do{var o={lane:n.lane,tag:n.tag,payload:n.payload,callback:null,next:null};a===null?i=a=o:a=a.next=o,n=n.next}while(n!==null);a===null?i=a=t:a=a.next=t}else i=a=t;n={baseState:r.baseState,firstBaseUpdate:i,lastBaseUpdate:a,shared:r.shared,callbacks:r.callbacks},e.updateQueue=n;return}e=n.lastBaseUpdate,e===null?n.firstBaseUpdate=t:e.next=t,n.lastBaseUpdate=t}var Za=!1;function I(){if(Za){var e=_a;if(e!==null)throw e}}function Qa(e,t,n,r){Za=!1;var i=e.updateQueue;Wa=!1;var a=i.firstBaseUpdate,o=i.lastBaseUpdate,s=i.shared.pending;if(s!==null){i.shared.pending=null;var c=s,l=c.next;c.next=null,o===null?a=l:o.next=l,o=c;var u=e.alternate;u!==null&&(u=u.updateQueue,s=u.lastBaseUpdate,s!==o&&(s===null?u.firstBaseUpdate=l:s.next=l,u.lastBaseUpdate=c))}if(a!==null){var d=i.baseState;o=0,u=l=c=null,s=a;do{var f=s.lane&-536870913,p=f!==s.lane;if(p?(J&f)===f:(r&f)===f){f!==0&&f===ga&&(Za=!0),u!==null&&(u=u.next={lane:0,tag:s.tag,payload:s.payload,callback:null,next:null});a:{var m=e,g=s;f=t;var _=n;switch(g.tag){case 1:if(m=g.payload,typeof m==`function`){d=m.call(_,d,f);break a}d=m;break a;case 3:m.flags=m.flags&-65537|128;case 0:if(m=g.payload,f=typeof m==`function`?m.call(_,d,f):m,f==null)break a;d=h({},d,f);break a;case 2:Wa=!0}}f=s.callback,f!==null&&(e.flags|=64,p&&(e.flags|=8192),p=i.callbacks,p===null?i.callbacks=[f]:p.push(f))}else p={lane:f,tag:s.tag,payload:s.payload,callback:s.callback,next:null},u===null?(l=u=p,c=d):u=u.next=p,o|=f;if(s=s.next,s===null){if(s=i.shared.pending,s===null)break;p=s,s=p.next,p.next=null,i.lastBaseUpdate=p,i.shared.pending=null}}while(1);u===null&&(c=d),i.baseState=c,i.firstBaseUpdate=l,i.lastBaseUpdate=u,a===null&&(i.shared.lanes=0),Gl|=o,e.lanes=o,e.memoizedState=d}}function $a(e,t){if(typeof e!=`function`)throw Error(i(191,e));e.call(t)}function eo(e,t){var n=e.callbacks;if(n!==null)for(e.callbacks=null,e=0;e<n.length;e++)$a(n[e],t)}var L=pe(null),to=pe(0);function no(e,t){e=Wl,O(to,e),O(L,t),Wl=e|t.baseLanes}function ro(){O(to,Wl),O(L,L.current)}function io(){Wl=to.current,me(L),me(to)}var ao=pe(null),oo=null;function so(e){var t=e.alternate;O(R,R.current&1),O(ao,e),oo===null&&(t===null||L.current!==null||t.memoizedState!==null)&&(oo=e)}function co(e){O(R,R.current),O(ao,e),oo===null&&(oo=e)}function lo(e){e.tag===22?(O(R,R.current),O(ao,e),oo===null&&(oo=e)):uo(e)}function uo(){O(R,R.current),O(ao,ao.current)}function fo(e){me(ao),oo===e&&(oo=null),me(R)}var R=pe(0);function po(e){for(var t=e;t!==null;){if(t.tag===13){var n=t.memoizedState;if(n!==null&&(n=n.dehydrated,n===null||af(n)||of(n)))return t}else if(t.tag===19&&(t.memoizedProps.revealOrder===`forwards`||t.memoizedProps.revealOrder===`backwards`||t.memoizedProps.revealOrder===`unstable_legacy-backwards`||t.memoizedProps.revealOrder===`together`)){if(t.flags&128)return t}else if(t.child!==null){t.child.return=t,t=t.child;continue}if(t===e)break;for(;t.sibling===null;){if(t.return===null||t.return===e)return null;t=t.return}t.sibling.return=t.return,t=t.sibling}return null}var mo=0,z=null,B=null,ho=null,go=!1,_o=!1,vo=!1,yo=0,bo=0,xo=null,So=0;function V(){throw Error(i(321))}function Co(e,t){if(t===null)return!1;for(var n=0;n<t.length&&n<e.length;n++)if(!Or(e[n],t[n]))return!1;return!0}function wo(e,t,n,r,i,a){return mo=a,z=t,t.memoizedState=null,t.updateQueue=null,t.lanes=0,E.H=e===null||e.memoizedState===null?Bs:Vs,vo=!1,a=n(r,i),vo=!1,_o&&(a=Eo(t,n,r,i)),To(e),a}function To(e){E.H=zs;var t=B!==null&&B.next!==null;if(mo=0,ho=B=z=null,go=!1,bo=0,xo=null,t)throw Error(i(300));e===null||ic||(e=e.dependencies,e!==null&&ia(e)&&(ic=!0))}function Eo(e,t,n,r){z=e;var a=0;do{if(_o&&(xo=null),bo=0,_o=!1,25<=a)throw Error(i(301));if(a+=1,ho=B=null,e.updateQueue!=null){var o=e.updateQueue;o.lastEffect=null,o.events=null,o.stores=null,o.memoCache!=null&&(o.memoCache.index=0)}E.H=Hs,o=t(n,r)}while(_o);return o}function Do(){var e=E.H,t=e.useState()[0];return t=typeof t.then==`function`?No(t):t,e=e.useState()[0],(B===null?null:B.memoizedState)!==e&&(z.flags|=1024),t}function Oo(){var e=yo!==0;return yo=0,e}function ko(e,t,n){t.updateQueue=e.updateQueue,t.flags&=-2053,e.lanes&=~n}function Ao(e){if(go){for(e=e.memoizedState;e!==null;){var t=e.queue;t!==null&&(t.pending=null),e=e.next}go=!1}mo=0,ho=B=z=null,_o=!1,bo=yo=0,xo=null}function jo(){var e={memoizedState:null,baseState:null,baseQueue:null,queue:null,next:null};return ho===null?z.memoizedState=ho=e:ho=ho.next=e,ho}function H(){if(B===null){var e=z.alternate;e=e===null?null:e.memoizedState}else e=B.next;var t=ho===null?z.memoizedState:ho.next;if(t!==null)ho=t,B=e;else{if(e===null)throw z.alternate===null?Error(i(467)):Error(i(310));B=e,e={memoizedState:B.memoizedState,baseState:B.baseState,baseQueue:B.baseQueue,queue:B.queue,next:null},ho===null?z.memoizedState=ho=e:ho=ho.next=e}return ho}function Mo(){return{lastEffect:null,events:null,stores:null,memoCache:null}}function No(e){var t=bo;return bo+=1,xo===null&&(xo=[]),e=ja(xo,e,t),t=z,(ho===null?t.memoizedState:ho.next)===null&&(t=t.alternate,E.H=t===null||t.memoizedState===null?Bs:Vs),e}function Po(e){if(typeof e==`object`&&e){if(typeof e.then==`function`)return No(e);if(e.$$typeof===C)return oa(e)}throw Error(i(438,String(e)))}function Fo(e){var t=null,n=z.updateQueue;if(n!==null&&(t=n.memoCache),t==null){var r=z.alternate;r!==null&&(r=r.updateQueue,r!==null&&(r=r.memoCache,r!=null&&(t={data:r.data.map(function(e){return e.slice()}),index:0})))}if(t??={data:[],index:0},n===null&&(n=Mo(),z.updateQueue=n),n.memoCache=t,n=t.data[t.index],n===void 0)for(n=t.data[t.index]=Array(e),r=0;r<e;r++)n[r]=ie;return t.index++,n}function Io(e,t){return typeof t==`function`?t(e):t}function Lo(e){return Ro(H(),B,e)}function Ro(e,t,n){var r=e.queue;if(r===null)throw Error(i(311));r.lastRenderedReducer=n;var a=e.baseQueue,o=r.pending;if(o!==null){if(a!==null){var s=a.next;a.next=o.next,o.next=s}t.baseQueue=a=o,r.pending=null}if(o=e.baseState,a===null)e.memoizedState=o;else{t=a.next;var c=s=null,l=null,u=t,d=!1;do{var f=u.lane&-536870913;if(f===u.lane?(mo&f)===f:(J&f)===f){var p=u.revertLane;if(p===0)l!==null&&(l=l.next={lane:0,revertLane:0,gesture:null,action:u.action,hasEagerState:u.hasEagerState,eagerState:u.eagerState,next:null}),f===ga&&(d=!0);else if((mo&p)===p){u=u.next,p===ga&&(d=!0);continue}else f={lane:0,revertLane:u.revertLane,gesture:null,action:u.action,hasEagerState:u.hasEagerState,eagerState:u.eagerState,next:null},l===null?(c=l=f,s=o):l=l.next=f,z.lanes|=p,Gl|=p;f=u.action,vo&&n(o,f),o=u.hasEagerState?u.eagerState:n(o,f)}else p={lane:f,revertLane:u.revertLane,gesture:u.gesture,action:u.action,hasEagerState:u.hasEagerState,eagerState:u.eagerState,next:null},l===null?(c=l=p,s=o):l=l.next=p,z.lanes|=f,Gl|=f;u=u.next}while(u!==null&&u!==t);if(l===null?s=o:l.next=c,!Or(o,e.memoizedState)&&(ic=!0,d&&(n=_a,n!==null)))throw n;e.memoizedState=o,e.baseState=s,e.baseQueue=l,r.lastRenderedState=o}return a===null&&(r.lanes=0),[e.memoizedState,r.dispatch]}function zo(e){var t=H(),n=t.queue;if(n===null)throw Error(i(311));n.lastRenderedReducer=e;var r=n.dispatch,a=n.pending,o=t.memoizedState;if(a!==null){n.pending=null;var s=a=a.next;do o=e(o,s.action),s=s.next;while(s!==a);Or(o,t.memoizedState)||(ic=!0),t.memoizedState=o,t.baseQueue===null&&(t.baseState=o),n.lastRenderedState=o}return[o,r]}function Bo(e,t,n){var r=z,a=H(),o=P;if(o){if(n===void 0)throw Error(i(407));n=n()}else n=t();var s=!Or((B||a).memoizedState,n);if(s&&(a.memoizedState=n,ic=!0),a=a.queue,ds(Uo.bind(null,r,a,e),[e]),a.getSnapshot!==t||s||ho!==null&&ho.memoizedState.tag&1){if(r.flags|=2048,os(9,{destroy:void 0},Ho.bind(null,r,a,n,t),null),K===null)throw Error(i(349));o||mo&127||Vo(r,t,n)}return n}function Vo(e,t,n){e.flags|=16384,e={getSnapshot:t,value:n},t=z.updateQueue,t===null?(t=Mo(),z.updateQueue=t,t.stores=[e]):(n=t.stores,n===null?t.stores=[e]:n.push(e))}function Ho(e,t,n,r){t.value=n,t.getSnapshot=r,Wo(t)&&Go(e)}function Uo(e,t,n){return n(function(){Wo(t)&&Go(e)})}function Wo(e){var t=e.getSnapshot;e=e.value;try{var n=t();return!Or(e,n)}catch{return!0}}function Go(e){var t=li(e,2);t!==null&&hu(t,e,2)}function Ko(e){var t=jo();if(typeof e==`function`){var n=e;if(e=n(),vo){Ke(!0);try{n()}finally{Ke(!1)}}}return t.memoizedState=t.baseState=e,t.queue={pending:null,lanes:0,dispatch:null,lastRenderedReducer:Io,lastRenderedState:e},t}function qo(e,t,n,r){return e.baseState=n,Ro(e,B,typeof r==`function`?r:Io)}function Jo(e,t,n,r,a){if(Is(e))throw Error(i(485));if(e=t.action,e!==null){var o={payload:a,action:e,next:null,isTransition:!0,status:`pending`,value:null,reason:null,listeners:[],then:function(e){o.listeners.push(e)}};E.T===null?o.isTransition=!1:n(!0),r(o),n=t.pending,n===null?(o.next=t.pending=o,Yo(t,o)):(o.next=n.next,t.pending=n.next=o)}}function Yo(e,t){var n=t.action,r=t.payload,i=e.state;if(t.isTransition){var a=E.T,o={};E.T=o;try{var s=n(i,r),c=E.S;c!==null&&c(o,s),Xo(e,t,s)}catch(n){Qo(e,t,n)}finally{a!==null&&o.types!==null&&(a.types=o.types),E.T=a}}else try{a=n(i,r),Xo(e,t,a)}catch(n){Qo(e,t,n)}}function Xo(e,t,n){typeof n==`object`&&n&&typeof n.then==`function`?n.then(function(n){Zo(e,t,n)},function(n){return Qo(e,t,n)}):Zo(e,t,n)}function Zo(e,t,n){t.status=`fulfilled`,t.value=n,$o(t),e.state=n,t=e.pending,t!==null&&(n=t.next,n===t?e.pending=null:(n=n.next,t.next=n,Yo(e,n)))}function Qo(e,t,n){var r=e.pending;if(e.pending=null,r!==null){r=r.next;do t.status=`rejected`,t.reason=n,$o(t),t=t.next;while(t!==r)}e.action=null}function $o(e){e=e.listeners;for(var t=0;t<e.length;t++)(0,e[t])()}function es(e,t){return t}function ts(e,t){if(P){var n=K.formState;if(n!==null){a:{var r=z;if(P){if(N){b:{for(var i=N,a=Vi;i.nodeType!==8;){if(!a){i=null;break b}if(i=cf(i.nextSibling),i===null){i=null;break b}}a=i.data,i=a===`F!`||a===`F`?i:null}if(i){N=cf(i.nextSibling),r=i.data===`F!`;break a}}Ui(r)}r=!1}r&&(t=n[0])}}return n=jo(),n.memoizedState=n.baseState=t,r={pending:null,lanes:0,dispatch:null,lastRenderedReducer:es,lastRenderedState:t},n.queue=r,n=Ns.bind(null,z,r),r.dispatch=n,r=Ko(!1),a=Fs.bind(null,z,!1,r.queue),r=jo(),i={state:t,dispatch:null,action:e,pending:null},r.queue=i,n=Jo.bind(null,z,i,a,n),i.dispatch=n,r.memoizedState=e,[t,n,!1]}function ns(e){return rs(H(),B,e)}function rs(e,t,n){if(t=Ro(e,t,es)[0],e=Lo(Io)[0],typeof t==`object`&&t&&typeof t.then==`function`)try{var r=No(t)}catch(e){throw e===Ea?Oa:e}else r=t;t=H();var i=t.queue,a=i.dispatch;return n!==t.memoizedState&&(z.flags|=2048,os(9,{destroy:void 0},is.bind(null,i,n),null)),[r,a,e]}function is(e,t){e.action=t}function as(e){var t=H(),n=B;if(n!==null)return rs(t,n,e);H(),t=t.memoizedState,n=H();var r=n.queue.dispatch;return n.memoizedState=e,[t,r,!1]}function os(e,t,n,r){return e={tag:e,create:n,deps:r,inst:t,next:null},t=z.updateQueue,t===null&&(t=Mo(),z.updateQueue=t),n=t.lastEffect,n===null?t.lastEffect=e.next=e:(r=n.next,n.next=e,e.next=r,t.lastEffect=e),e}function ss(){return H().memoizedState}function cs(e,t,n,r){var i=jo();z.flags|=e,i.memoizedState=os(1|t,{destroy:void 0},n,r===void 0?null:r)}function ls(e,t,n,r){var i=H();r=r===void 0?null:r;var a=i.memoizedState.inst;B!==null&&r!==null&&Co(r,B.memoizedState.deps)?i.memoizedState=os(t,a,n,r):(z.flags|=e,i.memoizedState=os(1|t,a,n,r))}function us(e,t){cs(8390656,8,e,t)}function ds(e,t){ls(2048,8,e,t)}function fs(e){z.flags|=4;var t=z.updateQueue;if(t===null)t=Mo(),z.updateQueue=t,t.events=[e];else{var n=t.events;n===null?t.events=[e]:n.push(e)}}function ps(e){var t=H().memoizedState;return fs({ref:t,nextImpl:e}),function(){if(G&2)throw Error(i(440));return t.impl.apply(void 0,arguments)}}function ms(e,t){return ls(4,2,e,t)}function hs(e,t){return ls(4,4,e,t)}function gs(e,t){if(typeof t==`function`){e=e();var n=t(e);return function(){typeof n==`function`?n():t(null)}}if(t!=null)return e=e(),t.current=e,function(){t.current=null}}function _s(e,t,n){n=n==null?null:n.concat([e]),ls(4,4,gs.bind(null,t,e),n)}function vs(){}function ys(e,t){var n=H();t=t===void 0?null:t;var r=n.memoizedState;return t!==null&&Co(t,r[1])?r[0]:(n.memoizedState=[e,t],e)}function bs(e,t){var n=H();t=t===void 0?null:t;var r=n.memoizedState;if(t!==null&&Co(t,r[1]))return r[0];if(r=e(),vo){Ke(!0);try{e()}finally{Ke(!1)}}return n.memoizedState=[r,t],r}function xs(e,t,n){return n===void 0||mo&1073741824&&!(J&261930)?e.memoizedState=t:(e.memoizedState=n,e=mu(),z.lanes|=e,Gl|=e,n)}function Ss(e,t,n,r){return Or(n,t)?n:L.current===null?!(mo&42)||mo&1073741824&&!(J&261930)?(ic=!0,e.memoizedState=n):(e=mu(),z.lanes|=e,Gl|=e,t):(e=xs(e,n,r),Or(e,t)||(ic=!0),e)}function Cs(e,t,n,r,i){var a=D.p;D.p=a!==0&&8>a?a:8;var o=E.T,s={};E.T=s,Fs(e,!1,t,n);try{var c=i(),l=E.S;l!==null&&l(s,c),typeof c==`object`&&c&&typeof c.then==`function`?Ps(e,t,ba(c,r),pu(e)):Ps(e,t,r,pu(e))}catch(n){Ps(e,t,{then:function(){},status:`rejected`,reason:n},pu())}finally{D.p=a,o!==null&&s.types!==null&&(o.types=s.types),E.T=o}}function ws(){}function Ts(e,t,n,r){if(e.tag!==5)throw Error(i(476));var a=Es(e).queue;Cs(e,a,t,ue,n===null?ws:function(){return Ds(e),n(r)})}function Es(e){var t=e.memoizedState;if(t!==null)return t;t={memoizedState:ue,baseState:ue,baseQueue:null,queue:{pending:null,lanes:0,dispatch:null,lastRenderedReducer:Io,lastRenderedState:ue},next:null};var n={};return t.next={memoizedState:n,baseState:n,baseQueue:null,queue:{pending:null,lanes:0,dispatch:null,lastRenderedReducer:Io,lastRenderedState:n},next:null},e.memoizedState=t,e=e.alternate,e!==null&&(e.memoizedState=t),t}function Ds(e){var t=Es(e);t.next===null&&(t=e.alternate.memoizedState),Ps(e,t.next.queue,{},pu())}function Os(){return oa(Qf)}function ks(){return H().memoizedState}function As(){return H().memoizedState}function js(e){for(var t=e.return;t!==null;){switch(t.tag){case 24:case 3:var n=pu();e=qa(n);var r=Ja(t,e,n);r!==null&&(hu(r,t,n),Ya(r,t,n)),t={cache:fa()},e.payload=t;return}t=t.return}}function Ms(e,t,n){var r=pu();n={lane:r,revertLane:0,gesture:null,action:n,hasEagerState:!1,eagerState:null,next:null},Is(e)?Ls(t,n):(n=ci(e,t,n,r),n!==null&&(hu(n,e,r),Rs(n,t,r)))}function Ns(e,t,n){Ps(e,t,n,pu())}function Ps(e,t,n,r){var i={lane:r,revertLane:0,gesture:null,action:n,hasEagerState:!1,eagerState:null,next:null};if(Is(e))Ls(t,i);else{var a=e.alternate;if(e.lanes===0&&(a===null||a.lanes===0)&&(a=t.lastRenderedReducer,a!==null))try{var o=t.lastRenderedState,s=a(o,n);if(i.hasEagerState=!0,i.eagerState=s,Or(s,o))return si(e,t,i,0),K===null&&oi(),!1}catch{}if(n=ci(e,t,i,r),n!==null)return hu(n,e,r),Rs(n,t,r),!0}return!1}function Fs(e,t,n,r){if(r={lane:2,revertLane:dd(),gesture:null,action:r,hasEagerState:!1,eagerState:null,next:null},Is(e)){if(t)throw Error(i(479))}else t=ci(e,n,r,2),t!==null&&hu(t,e,2)}function Is(e){var t=e.alternate;return e===z||t!==null&&t===z}function Ls(e,t){_o=go=!0;var n=e.pending;n===null?t.next=t:(t.next=n.next,n.next=t),e.pending=t}function Rs(e,t,n){if(n&4194048){var r=t.lanes;r&=e.pendingLanes,n|=r,t.lanes=n,lt(e,n)}}var zs={readContext:oa,use:Po,useCallback:V,useContext:V,useEffect:V,useImperativeHandle:V,useLayoutEffect:V,useInsertionEffect:V,useMemo:V,useReducer:V,useRef:V,useState:V,useDebugValue:V,useDeferredValue:V,useTransition:V,useSyncExternalStore:V,useId:V,useHostTransitionStatus:V,useFormState:V,useActionState:V,useOptimistic:V,useMemoCache:V,useCacheRefresh:V};zs.useEffectEvent=V;var Bs={readContext:oa,use:Po,useCallback:function(e,t){return jo().memoizedState=[e,t===void 0?null:t],e},useContext:oa,useEffect:us,useImperativeHandle:function(e,t,n){n=n==null?null:n.concat([e]),cs(4194308,4,gs.bind(null,t,e),n)},useLayoutEffect:function(e,t){return cs(4194308,4,e,t)},useInsertionEffect:function(e,t){cs(4,2,e,t)},useMemo:function(e,t){var n=jo();t=t===void 0?null:t;var r=e();if(vo){Ke(!0);try{e()}finally{Ke(!1)}}return n.memoizedState=[r,t],r},useReducer:function(e,t,n){var r=jo();if(n!==void 0){var i=n(t);if(vo){Ke(!0);try{n(t)}finally{Ke(!1)}}}else i=t;return r.memoizedState=r.baseState=i,e={pending:null,lanes:0,dispatch:null,lastRenderedReducer:e,lastRenderedState:i},r.queue=e,e=e.dispatch=Ms.bind(null,z,e),[r.memoizedState,e]},useRef:function(e){var t=jo();return e={current:e},t.memoizedState=e},useState:function(e){e=Ko(e);var t=e.queue,n=Ns.bind(null,z,t);return t.dispatch=n,[e.memoizedState,n]},useDebugValue:vs,useDeferredValue:function(e,t){return xs(jo(),e,t)},useTransition:function(){var e=Ko(!1);return e=Cs.bind(null,z,e.queue,!0,!1),jo().memoizedState=e,[!1,e]},useSyncExternalStore:function(e,t,n){var r=z,a=jo();if(P){if(n===void 0)throw Error(i(407));n=n()}else{if(n=t(),K===null)throw Error(i(349));J&127||Vo(r,t,n)}a.memoizedState=n;var o={value:n,getSnapshot:t};return a.queue=o,us(Uo.bind(null,r,o,e),[e]),r.flags|=2048,os(9,{destroy:void 0},Ho.bind(null,r,o,n,t),null),n},useId:function(){var e=jo(),t=K.identifierPrefix;if(P){var n=Ni,r=Mi;n=(r&~(1<<32-qe(r)-1)).toString(32)+n,t=`_`+t+`R_`+n,n=yo++,0<n&&(t+=`H`+n.toString(32)),t+=`_`}else n=So++,t=`_`+t+`r_`+n.toString(32)+`_`;return e.memoizedState=t},useHostTransitionStatus:Os,useFormState:ts,useActionState:ts,useOptimistic:function(e){var t=jo();t.memoizedState=t.baseState=e;var n={pending:null,lanes:0,dispatch:null,lastRenderedReducer:null,lastRenderedState:null};return t.queue=n,t=Fs.bind(null,z,!0,n),n.dispatch=t,[e,t]},useMemoCache:Fo,useCacheRefresh:function(){return jo().memoizedState=js.bind(null,z)},useEffectEvent:function(e){var t=jo(),n={impl:e};return t.memoizedState=n,function(){if(G&2)throw Error(i(440));return n.impl.apply(void 0,arguments)}}},Vs={readContext:oa,use:Po,useCallback:ys,useContext:oa,useEffect:ds,useImperativeHandle:_s,useInsertionEffect:ms,useLayoutEffect:hs,useMemo:bs,useReducer:Lo,useRef:ss,useState:function(){return Lo(Io)},useDebugValue:vs,useDeferredValue:function(e,t){return Ss(H(),B.memoizedState,e,t)},useTransition:function(){var e=Lo(Io)[0],t=H().memoizedState;return[typeof e==`boolean`?e:No(e),t]},useSyncExternalStore:Bo,useId:ks,useHostTransitionStatus:Os,useFormState:ns,useActionState:ns,useOptimistic:function(e,t){return qo(H(),B,e,t)},useMemoCache:Fo,useCacheRefresh:As};Vs.useEffectEvent=ps;var Hs={readContext:oa,use:Po,useCallback:ys,useContext:oa,useEffect:ds,useImperativeHandle:_s,useInsertionEffect:ms,useLayoutEffect:hs,useMemo:bs,useReducer:zo,useRef:ss,useState:function(){return zo(Io)},useDebugValue:vs,useDeferredValue:function(e,t){var n=H();return B===null?xs(n,e,t):Ss(n,B.memoizedState,e,t)},useTransition:function(){var e=zo(Io)[0],t=H().memoizedState;return[typeof e==`boolean`?e:No(e),t]},useSyncExternalStore:Bo,useId:ks,useHostTransitionStatus:Os,useFormState:as,useActionState:as,useOptimistic:function(e,t){var n=H();return B===null?(n.baseState=e,[e,n.queue.dispatch]):qo(n,B,e,t)},useMemoCache:Fo,useCacheRefresh:As};Hs.useEffectEvent=ps;function Us(e,t,n,r){t=e.memoizedState,n=n(r,t),n=n==null?t:h({},t,n),e.memoizedState=n,e.lanes===0&&(e.updateQueue.baseState=n)}var Ws={enqueueSetState:function(e,t,n){e=e._reactInternals;var r=pu(),i=qa(r);i.payload=t,n!=null&&(i.callback=n),t=Ja(e,i,r),t!==null&&(hu(t,e,r),Ya(t,e,r))},enqueueReplaceState:function(e,t,n){e=e._reactInternals;var r=pu(),i=qa(r);i.tag=1,i.payload=t,n!=null&&(i.callback=n),t=Ja(e,i,r),t!==null&&(hu(t,e,r),Ya(t,e,r))},enqueueForceUpdate:function(e,t){e=e._reactInternals;var n=pu(),r=qa(n);r.tag=2,t!=null&&(r.callback=t),t=Ja(e,r,n),t!==null&&(hu(t,e,n),Ya(t,e,n))}};function Gs(e,t,n,r,i,a,o){return e=e.stateNode,typeof e.shouldComponentUpdate==`function`?e.shouldComponentUpdate(r,a,o):t.prototype&&t.prototype.isPureReactComponent?!kr(n,r)||!kr(i,a):!0}function Ks(e,t,n,r){e=t.state,typeof t.componentWillReceiveProps==`function`&&t.componentWillReceiveProps(n,r),typeof t.UNSAFE_componentWillReceiveProps==`function`&&t.UNSAFE_componentWillReceiveProps(n,r),t.state!==e&&Ws.enqueueReplaceState(t,t.state,null)}function qs(e,t){var n=t;if(`ref`in t)for(var r in n={},t)r!==`ref`&&(n[r]=t[r]);if(e=e.defaultProps)for(var i in n===t&&(n=h({},n)),e)n[i]===void 0&&(n[i]=e[i]);return n}function Js(e){ni(e)}function Ys(e){console.error(e)}function Xs(e){ni(e)}function Zs(e,t){try{var n=e.onUncaughtError;n(t.value,{componentStack:t.stack})}catch(e){setTimeout(function(){throw e})}}function Qs(e,t,n){try{var r=e.onCaughtError;r(n.value,{componentStack:n.stack,errorBoundary:t.tag===1?t.stateNode:null})}catch(e){setTimeout(function(){throw e})}}function $s(e,t,n){return n=qa(n),n.tag=3,n.payload={element:null},n.callback=function(){Zs(e,t)},n}function ec(e){return e=qa(e),e.tag=3,e}function tc(e,t,n,r){var i=n.type.getDerivedStateFromError;if(typeof i==`function`){var a=r.value;e.payload=function(){return i(a)},e.callback=function(){Qs(t,n,r)}}var o=n.stateNode;o!==null&&typeof o.componentDidCatch==`function`&&(e.callback=function(){Qs(t,n,r),typeof i!=`function`&&(ru===null?ru=new Set([this]):ru.add(this));var e=r.stack;this.componentDidCatch(r.value,{componentStack:e===null?``:e})})}function nc(e,t,n,r,a){if(n.flags|=32768,typeof r==`object`&&r&&typeof r.then==`function`){if(t=n.alternate,t!==null&&ra(t,n,a,!0),n=ao.current,n!==null){switch(n.tag){case 31:case 13:return oo===null?Du():n.alternate===null&&X===0&&(X=3),n.flags&=-257,n.flags|=65536,n.lanes=a,r===ka?n.flags|=16384:(t=n.updateQueue,t===null?n.updateQueue=new Set([r]):t.add(r),Gu(e,r,a)),!1;case 22:return n.flags|=65536,r===ka?n.flags|=16384:(t=n.updateQueue,t===null?(t={transitions:null,markerInstances:null,retryQueue:new Set([r])},n.updateQueue=t):(n=t.retryQueue,n===null?t.retryQueue=new Set([r]):n.add(r)),Gu(e,r,a)),!1}throw Error(i(435,n.tag))}return Gu(e,r,a),Du(),!1}if(P)return t=ao.current,t===null?(r!==Hi&&(t=Error(i(423),{cause:r}),Yi(wi(t,n))),e=e.current.alternate,e.flags|=65536,a&=-a,e.lanes|=a,r=wi(r,n),a=$s(e.stateNode,r,a),Xa(e,a),X!==4&&(X=2)):(!(t.flags&65536)&&(t.flags|=256),t.flags|=65536,t.lanes=a,r!==Hi&&(e=Error(i(422),{cause:r}),Yi(wi(e,n)))),!1;var o=Error(i(520),{cause:r});if(o=wi(o,n),Xl===null?Xl=[o]:Xl.push(o),X!==4&&(X=2),t===null)return!0;r=wi(r,n),n=t;do{switch(n.tag){case 3:return n.flags|=65536,e=a&-a,n.lanes|=e,e=$s(n.stateNode,r,e),Xa(n,e),!1;case 1:if(t=n.type,o=n.stateNode,!(n.flags&128)&&(typeof t.getDerivedStateFromError==`function`||o!==null&&typeof o.componentDidCatch==`function`&&(ru===null||!ru.has(o))))return n.flags|=65536,a&=-a,n.lanes|=a,a=ec(a),tc(a,e,n,r),Xa(n,a),!1}n=n.return}while(n!==null);return!1}var rc=Error(i(461)),ic=!1;function ac(e,t,n,r){t.child=e===null?Ua(t,null,n,r):Ha(t,e.child,n,r)}function oc(e,t,n,r,i){n=n.render;var a=t.ref;if(`ref`in r){var o={};for(var s in r)s!==`ref`&&(o[s]=r[s])}else o=r;return aa(t),r=wo(e,t,n,o,a,i),s=Oo(),e!==null&&!ic?(ko(e,t,i),Ac(e,t,i)):(P&&s&&Ii(t),t.flags|=1,ac(e,t,r,i),t.child)}function sc(e,t,n,r,i){if(e===null){var a=n.type;return typeof a==`function`&&!hi(a)&&a.defaultProps===void 0&&n.compare===null?(t.tag=15,t.type=a,cc(e,t,a,r,i)):(e=vi(n.type,null,r,t,t.mode,i),e.ref=t.ref,e.return=t,t.child=e)}if(a=e.child,!jc(e,i)){var o=a.memoizedProps;if(n=n.compare,n=n===null?kr:n,n(o,r)&&e.ref===t.ref)return Ac(e,t,i)}return t.flags|=1,e=gi(a,r),e.ref=t.ref,e.return=t,t.child=e}function cc(e,t,n,r,i){if(e!==null){var a=e.memoizedProps;if(kr(a,r)&&e.ref===t.ref)if(ic=!1,t.pendingProps=r=a,jc(e,i))e.flags&131072&&(ic=!0);else return t.lanes=e.lanes,Ac(e,t,i)}return gc(e,t,n,r,i)}function lc(e,t,n,r){var i=r.children,a=e===null?null:e.memoizedState;if(e===null&&t.stateNode===null&&(t.stateNode={_visibility:1,_pendingMarkers:null,_retryCache:null,_transitions:null}),r.mode===`hidden`){if(t.flags&128){if(a=a===null?n:a.baseLanes|n,e!==null){for(r=t.child=e.child,i=0;r!==null;)i=i|r.lanes|r.childLanes,r=r.sibling;r=i&~a}else r=0,t.child=null;return dc(e,t,a,n,r)}if(n&536870912)t.memoizedState={baseLanes:0,cachePool:null},e!==null&&wa(t,a===null?null:a.cachePool),a===null?ro():no(t,a),lo(t);else return r=t.lanes=536870912,dc(e,t,a===null?n:a.baseLanes|n,n,r)}else a===null?(e!==null&&wa(t,null),ro(),uo(t)):(wa(t,a.cachePool),no(t,a),uo(t),t.memoizedState=null);return ac(e,t,i,n),t.child}function uc(e,t){return e!==null&&e.tag===22||t.stateNode!==null||(t.stateNode={_visibility:1,_pendingMarkers:null,_retryCache:null,_transitions:null}),t.sibling}function dc(e,t,n,r,i){var a=Ca();return a=a===null?null:{parent:F._currentValue,pool:a},t.memoizedState={baseLanes:n,cachePool:a},e!==null&&wa(t,null),ro(),lo(t),e!==null&&ra(e,t,r,!0),t.childLanes=i,null}function fc(e,t){return t=Tc({mode:t.mode,children:t.children},e.mode),t.ref=e.ref,e.child=t,t.return=e,t}function pc(e,t,n){return Ha(t,e.child,null,n),e=fc(t,t.pendingProps),e.flags|=2,fo(t),t.memoizedState=null,e}function mc(e,t,n){var r=t.pendingProps,a=(t.flags&128)!=0;if(t.flags&=-129,e===null){if(P){if(r.mode===`hidden`)return e=fc(t,r),t.lanes=536870912,uc(null,e);if(co(t),(e=N)?(e=rf(e,Vi),e=e!==null&&e.data===`&`?e:null,e!==null&&(t.memoizedState={dehydrated:e,treeContext:ji===null?null:{id:Mi,overflow:Ni},retryLane:536870912,hydrationErrors:null},n=xi(e),n.return=t,t.child=n,zi=t,N=null)):e=null,e===null)throw Ui(t);return t.lanes=536870912,null}return fc(t,r)}var o=e.memoizedState;if(o!==null){var s=o.dehydrated;if(co(t),a)if(t.flags&256)t.flags&=-257,t=pc(e,t,n);else if(t.memoizedState!==null)t.child=e.child,t.flags|=128,t=null;else throw Error(i(558));else if(ic||ra(e,t,n,!1),a=(n&e.childLanes)!==0,ic||a){if(r=K,r!==null&&(s=ut(r,n),s!==0&&s!==o.retryLane))throw o.retryLane=s,li(e,s),hu(r,e,s),rc;Du(),t=pc(e,t,n)}else e=o.treeContext,N=cf(s.nextSibling),zi=t,P=!0,Bi=null,Vi=!1,e!==null&&Ri(t,e),t=fc(t,r),t.flags|=4096;return t}return e=gi(e.child,{mode:r.mode,children:r.children}),e.ref=t.ref,t.child=e,e.return=t,e}function hc(e,t){var n=t.ref;if(n===null)e!==null&&e.ref!==null&&(t.flags|=4194816);else{if(typeof n!=`function`&&typeof n!=`object`)throw Error(i(284));(e===null||e.ref!==n)&&(t.flags|=4194816)}}function gc(e,t,n,r,i){return aa(t),n=wo(e,t,n,r,void 0,i),r=Oo(),e!==null&&!ic?(ko(e,t,i),Ac(e,t,i)):(P&&r&&Ii(t),t.flags|=1,ac(e,t,n,i),t.child)}function _c(e,t,n,r,i,a){return aa(t),t.updateQueue=null,n=Eo(t,r,n,i),To(e),r=Oo(),e!==null&&!ic?(ko(e,t,a),Ac(e,t,a)):(P&&r&&Ii(t),t.flags|=1,ac(e,t,n,a),t.child)}function vc(e,t,n,r,i){if(aa(t),t.stateNode===null){var a=fi,o=n.contextType;typeof o==`object`&&o&&(a=oa(o)),a=new n(r,a),t.memoizedState=a.state!==null&&a.state!==void 0?a.state:null,a.updater=Ws,t.stateNode=a,a._reactInternals=t,a=t.stateNode,a.props=r,a.state=t.memoizedState,a.refs={},Ga(t),o=n.contextType,a.context=typeof o==`object`&&o?oa(o):fi,a.state=t.memoizedState,o=n.getDerivedStateFromProps,typeof o==`function`&&(Us(t,n,o,r),a.state=t.memoizedState),typeof n.getDerivedStateFromProps==`function`||typeof a.getSnapshotBeforeUpdate==`function`||typeof a.UNSAFE_componentWillMount!=`function`&&typeof a.componentWillMount!=`function`||(o=a.state,typeof a.componentWillMount==`function`&&a.componentWillMount(),typeof a.UNSAFE_componentWillMount==`function`&&a.UNSAFE_componentWillMount(),o!==a.state&&Ws.enqueueReplaceState(a,a.state,null),Qa(t,r,a,i),I(),a.state=t.memoizedState),typeof a.componentDidMount==`function`&&(t.flags|=4194308),r=!0}else if(e===null){a=t.stateNode;var s=t.memoizedProps,c=qs(n,s);a.props=c;var l=a.context,u=n.contextType;o=fi,typeof u==`object`&&u&&(o=oa(u));var d=n.getDerivedStateFromProps;u=typeof d==`function`||typeof a.getSnapshotBeforeUpdate==`function`,s=t.pendingProps!==s,u||typeof a.UNSAFE_componentWillReceiveProps!=`function`&&typeof a.componentWillReceiveProps!=`function`||(s||l!==o)&&Ks(t,a,r,o),Wa=!1;var f=t.memoizedState;a.state=f,Qa(t,r,a,i),I(),l=t.memoizedState,s||f!==l||Wa?(typeof d==`function`&&(Us(t,n,d,r),l=t.memoizedState),(c=Wa||Gs(t,n,c,r,f,l,o))?(u||typeof a.UNSAFE_componentWillMount!=`function`&&typeof a.componentWillMount!=`function`||(typeof a.componentWillMount==`function`&&a.componentWillMount(),typeof a.UNSAFE_componentWillMount==`function`&&a.UNSAFE_componentWillMount()),typeof a.componentDidMount==`function`&&(t.flags|=4194308)):(typeof a.componentDidMount==`function`&&(t.flags|=4194308),t.memoizedProps=r,t.memoizedState=l),a.props=r,a.state=l,a.context=o,r=c):(typeof a.componentDidMount==`function`&&(t.flags|=4194308),r=!1)}else{a=t.stateNode,Ka(e,t),o=t.memoizedProps,u=qs(n,o),a.props=u,d=t.pendingProps,f=a.context,l=n.contextType,c=fi,typeof l==`object`&&l&&(c=oa(l)),s=n.getDerivedStateFromProps,(l=typeof s==`function`||typeof a.getSnapshotBeforeUpdate==`function`)||typeof a.UNSAFE_componentWillReceiveProps!=`function`&&typeof a.componentWillReceiveProps!=`function`||(o!==d||f!==c)&&Ks(t,a,r,c),Wa=!1,f=t.memoizedState,a.state=f,Qa(t,r,a,i),I();var p=t.memoizedState;o!==d||f!==p||Wa||e!==null&&e.dependencies!==null&&ia(e.dependencies)?(typeof s==`function`&&(Us(t,n,s,r),p=t.memoizedState),(u=Wa||Gs(t,n,u,r,f,p,c)||e!==null&&e.dependencies!==null&&ia(e.dependencies))?(l||typeof a.UNSAFE_componentWillUpdate!=`function`&&typeof a.componentWillUpdate!=`function`||(typeof a.componentWillUpdate==`function`&&a.componentWillUpdate(r,p,c),typeof a.UNSAFE_componentWillUpdate==`function`&&a.UNSAFE_componentWillUpdate(r,p,c)),typeof a.componentDidUpdate==`function`&&(t.flags|=4),typeof a.getSnapshotBeforeUpdate==`function`&&(t.flags|=1024)):(typeof a.componentDidUpdate!=`function`||o===e.memoizedProps&&f===e.memoizedState||(t.flags|=4),typeof a.getSnapshotBeforeUpdate!=`function`||o===e.memoizedProps&&f===e.memoizedState||(t.flags|=1024),t.memoizedProps=r,t.memoizedState=p),a.props=r,a.state=p,a.context=c,r=u):(typeof a.componentDidUpdate!=`function`||o===e.memoizedProps&&f===e.memoizedState||(t.flags|=4),typeof a.getSnapshotBeforeUpdate!=`function`||o===e.memoizedProps&&f===e.memoizedState||(t.flags|=1024),r=!1)}return a=r,hc(e,t),r=(t.flags&128)!=0,a||r?(a=t.stateNode,n=r&&typeof n.getDerivedStateFromError!=`function`?null:a.render(),t.flags|=1,e!==null&&r?(t.child=Ha(t,e.child,null,i),t.child=Ha(t,null,n,i)):ac(e,t,n,i),t.memoizedState=a.state,e=t.child):e=Ac(e,t,i),e}function yc(e,t,n,r){return qi(),t.flags|=256,ac(e,t,n,r),t.child}var bc={dehydrated:null,treeContext:null,retryLane:0,hydrationErrors:null};function xc(e){return{baseLanes:e,cachePool:Ta()}}function Sc(e,t,n){return e=e===null?0:e.childLanes&~n,t&&(e|=Jl),e}function Cc(e,t,n){var r=t.pendingProps,a=!1,o=(t.flags&128)!=0,s;if((s=o)||(s=e!==null&&e.memoizedState===null?!1:(R.current&2)!=0),s&&(a=!0,t.flags&=-129),s=(t.flags&32)!=0,t.flags&=-33,e===null){if(P){if(a?so(t):uo(t),(e=N)?(e=rf(e,Vi),e=e!==null&&e.data!==`&`?e:null,e!==null&&(t.memoizedState={dehydrated:e,treeContext:ji===null?null:{id:Mi,overflow:Ni},retryLane:536870912,hydrationErrors:null},n=xi(e),n.return=t,t.child=n,zi=t,N=null)):e=null,e===null)throw Ui(t);return of(e)?t.lanes=32:t.lanes=536870912,null}var c=r.children;return r=r.fallback,a?(uo(t),a=t.mode,c=Tc({mode:`hidden`,children:c},a),r=yi(r,a,n,null),c.return=t,r.return=t,c.sibling=r,t.child=c,r=t.child,r.memoizedState=xc(n),r.childLanes=Sc(e,s,n),t.memoizedState=bc,uc(null,r)):(so(t),wc(t,c))}var l=e.memoizedState;if(l!==null&&(c=l.dehydrated,c!==null)){if(o)t.flags&256?(so(t),t.flags&=-257,t=Ec(e,t,n)):t.memoizedState===null?(uo(t),c=r.fallback,a=t.mode,r=Tc({mode:`visible`,children:r.children},a),c=yi(c,a,n,null),c.flags|=2,r.return=t,c.return=t,r.sibling=c,t.child=r,Ha(t,e.child,null,n),r=t.child,r.memoizedState=xc(n),r.childLanes=Sc(e,s,n),t.memoizedState=bc,t=uc(null,r)):(uo(t),t.child=e.child,t.flags|=128,t=null);else if(so(t),of(c)){if(s=c.nextSibling&&c.nextSibling.dataset,s)var u=s.dgst;s=u,r=Error(i(419)),r.stack=``,r.digest=s,Yi({value:r,source:null,stack:null}),t=Ec(e,t,n)}else if(ic||ra(e,t,n,!1),s=(n&e.childLanes)!==0,ic||s){if(s=K,s!==null&&(r=ut(s,n),r!==0&&r!==l.retryLane))throw l.retryLane=r,li(e,r),hu(s,e,r),rc;af(c)||Du(),t=Ec(e,t,n)}else af(c)?(t.flags|=192,t.child=e.child,t=null):(e=l.treeContext,N=cf(c.nextSibling),zi=t,P=!0,Bi=null,Vi=!1,e!==null&&Ri(t,e),t=wc(t,r.children),t.flags|=4096);return t}return a?(uo(t),c=r.fallback,a=t.mode,l=e.child,u=l.sibling,r=gi(l,{mode:`hidden`,children:r.children}),r.subtreeFlags=l.subtreeFlags&65011712,u===null?(c=yi(c,a,n,null),c.flags|=2):c=gi(u,c),c.return=t,r.return=t,r.sibling=c,t.child=r,uc(null,r),r=t.child,c=e.child.memoizedState,c===null?c=xc(n):(a=c.cachePool,a===null?a=Ta():(l=F._currentValue,a=a.parent===l?a:{parent:l,pool:l}),c={baseLanes:c.baseLanes|n,cachePool:a}),r.memoizedState=c,r.childLanes=Sc(e,s,n),t.memoizedState=bc,uc(e.child,r)):(so(t),n=e.child,e=n.sibling,n=gi(n,{mode:`visible`,children:r.children}),n.return=t,n.sibling=null,e!==null&&(s=t.deletions,s===null?(t.deletions=[e],t.flags|=16):s.push(e)),t.child=n,t.memoizedState=null,n)}function wc(e,t){return t=Tc({mode:`visible`,children:t},e.mode),t.return=e,e.child=t}function Tc(e,t){return e=mi(22,e,null,t),e.lanes=0,e}function Ec(e,t,n){return Ha(t,e.child,null,n),e=wc(t,t.pendingProps.children),e.flags|=2,t.memoizedState=null,e}function Dc(e,t,n){e.lanes|=t;var r=e.alternate;r!==null&&(r.lanes|=t),ta(e.return,t,n)}function Oc(e,t,n,r,i,a){var o=e.memoizedState;o===null?e.memoizedState={isBackwards:t,rendering:null,renderingStartTime:0,last:r,tail:n,tailMode:i,treeForkCount:a}:(o.isBackwards=t,o.rendering=null,o.renderingStartTime=0,o.last=r,o.tail=n,o.tailMode=i,o.treeForkCount=a)}function kc(e,t,n){var r=t.pendingProps,i=r.revealOrder,a=r.tail;r=r.children;var o=R.current,s=(o&2)!=0;if(s?(o=o&1|2,t.flags|=128):o&=1,O(R,o),ac(e,t,r,n),r=P?Oi:0,!s&&e!==null&&e.flags&128)a:for(e=t.child;e!==null;){if(e.tag===13)e.memoizedState!==null&&Dc(e,n,t);else if(e.tag===19)Dc(e,n,t);else if(e.child!==null){e.child.return=e,e=e.child;continue}if(e===t)break a;for(;e.sibling===null;){if(e.return===null||e.return===t)break a;e=e.return}e.sibling.return=e.return,e=e.sibling}switch(i){case`forwards`:for(n=t.child,i=null;n!==null;)e=n.alternate,e!==null&&po(e)===null&&(i=n),n=n.sibling;n=i,n===null?(i=t.child,t.child=null):(i=n.sibling,n.sibling=null),Oc(t,!1,i,n,a,r);break;case`backwards`:case`unstable_legacy-backwards`:for(n=null,i=t.child,t.child=null;i!==null;){if(e=i.alternate,e!==null&&po(e)===null){t.child=i;break}e=i.sibling,i.sibling=n,n=i,i=e}Oc(t,!0,n,null,a,r);break;case`together`:Oc(t,!1,null,null,void 0,r);break;default:t.memoizedState=null}return t.child}function Ac(e,t,n){if(e!==null&&(t.dependencies=e.dependencies),Gl|=t.lanes,(n&t.childLanes)===0)if(e!==null){if(ra(e,t,n,!1),(n&t.childLanes)===0)return null}else return null;if(e!==null&&t.child!==e.child)throw Error(i(153));if(t.child!==null){for(e=t.child,n=gi(e,e.pendingProps),t.child=n,n.return=t;e.sibling!==null;)e=e.sibling,n=n.sibling=gi(e,e.pendingProps),n.return=t;n.sibling=null}return t.child}function jc(e,t){return(e.lanes&t)===0?(e=e.dependencies,!!(e!==null&&ia(e))):!0}function Mc(e,t,n){switch(t.tag){case 3:ye(t,t.stateNode.containerInfo),$i(t,F,e.memoizedState.cache),qi();break;case 27:case 5:xe(t);break;case 4:ye(t,t.stateNode.containerInfo);break;case 10:$i(t,t.type,t.memoizedProps.value);break;case 31:if(t.memoizedState!==null)return t.flags|=128,co(t),null;break;case 13:var r=t.memoizedState;if(r!==null)return r.dehydrated===null?(n&t.child.childLanes)===0?(so(t),e=Ac(e,t,n),e===null?null:e.sibling):Cc(e,t,n):(so(t),t.flags|=128,null);so(t);break;case 19:var i=(e.flags&128)!=0;if(r=(n&t.childLanes)!==0,r||=(ra(e,t,n,!1),(n&t.childLanes)!==0),i){if(r)return kc(e,t,n);t.flags|=128}if(i=t.memoizedState,i!==null&&(i.rendering=null,i.tail=null,i.lastEffect=null),O(R,R.current),r)break;return null;case 22:return t.lanes=0,lc(e,t,n,t.pendingProps);case 24:$i(t,F,e.memoizedState.cache)}return Ac(e,t,n)}function Nc(e,t,n){if(e!==null)if(e.memoizedProps!==t.pendingProps)ic=!0;else{if(!jc(e,n)&&!(t.flags&128))return ic=!1,Mc(e,t,n);ic=!!(e.flags&131072)}else ic=!1,P&&t.flags&1048576&&Fi(t,Oi,t.index);switch(t.lanes=0,t.tag){case 16:a:{var r=t.pendingProps;if(e=Ma(t.elementType),t.type=e,typeof e==`function`)hi(e)?(r=qs(e,r),t.tag=1,t=vc(null,t,e,r,n)):(t.tag=0,t=gc(null,t,e,r,n));else{if(e!=null){var a=e.$$typeof;if(a===w){t.tag=11,t=oc(null,t,e,r,n);break a}else if(a===ne){t.tag=14,t=sc(null,t,e,r,n);break a}}throw t=ce(e)||e,Error(i(306,t,``))}}return t;case 0:return gc(e,t,t.type,t.pendingProps,n);case 1:return r=t.type,a=qs(r,t.pendingProps),vc(e,t,r,a,n);case 3:a:{if(ye(t,t.stateNode.containerInfo),e===null)throw Error(i(387));r=t.pendingProps;var o=t.memoizedState;a=o.element,Ka(e,t),Qa(t,r,null,n);var s=t.memoizedState;if(r=s.cache,$i(t,F,r),r!==o.cache&&na(t,[F],n,!0),I(),r=s.element,o.isDehydrated)if(o={element:r,isDehydrated:!1,cache:s.cache},t.updateQueue.baseState=o,t.memoizedState=o,t.flags&256){t=yc(e,t,r,n);break a}else if(r!==a){a=wi(Error(i(424)),t),Yi(a),t=yc(e,t,r,n);break a}else{switch(e=t.stateNode.containerInfo,e.nodeType){case 9:e=e.body;break;default:e=e.nodeName===`HTML`?e.ownerDocument.body:e}for(N=cf(e.firstChild),zi=t,P=!0,Bi=null,Vi=!0,n=Ua(t,null,r,n),t.child=n;n;)n.flags=n.flags&-3|4096,n=n.sibling}else{if(qi(),r===a){t=Ac(e,t,n);break a}ac(e,t,r,n)}t=t.child}return t;case 26:return hc(e,t),e===null?(n=kf(t.type,null,t.pendingProps,null))?t.memoizedState=n:P||(n=t.type,e=t.pendingProps,r=Bd(_e.current).createElement(n),r[gt]=t,r[_t]=e,Pd(r,n,e),kt(r),t.stateNode=r):t.memoizedState=kf(t.type,e.memoizedProps,t.pendingProps,e.memoizedState),null;case 27:return xe(t),e===null&&P&&(r=t.stateNode=ff(t.type,t.pendingProps,_e.current),zi=t,Vi=!0,a=N,Zd(t.type)?(lf=a,N=cf(r.firstChild)):N=a),ac(e,t,t.pendingProps.children,n),hc(e,t),e===null&&(t.flags|=4194304),t.child;case 5:return e===null&&P&&((a=r=N)&&(r=tf(r,t.type,t.pendingProps,Vi),r===null?a=!1:(t.stateNode=r,zi=t,N=cf(r.firstChild),Vi=!1,a=!0)),a||Ui(t)),xe(t),a=t.type,o=t.pendingProps,s=e===null?null:e.memoizedProps,r=o.children,Ud(a,o)?r=null:s!==null&&Ud(a,s)&&(t.flags|=32),t.memoizedState!==null&&(a=wo(e,t,Do,null,null,n),Qf._currentValue=a),hc(e,t),ac(e,t,r,n),t.child;case 6:return e===null&&P&&((e=n=N)&&(n=nf(n,t.pendingProps,Vi),n===null?e=!1:(t.stateNode=n,zi=t,N=null,e=!0)),e||Ui(t)),null;case 13:return Cc(e,t,n);case 4:return ye(t,t.stateNode.containerInfo),r=t.pendingProps,e===null?t.child=Ha(t,null,r,n):ac(e,t,r,n),t.child;case 11:return oc(e,t,t.type,t.pendingProps,n);case 7:return ac(e,t,t.pendingProps,n),t.child;case 8:return ac(e,t,t.pendingProps.children,n),t.child;case 12:return ac(e,t,t.pendingProps.children,n),t.child;case 10:return r=t.pendingProps,$i(t,t.type,r.value),ac(e,t,r.children,n),t.child;case 9:return a=t.type._context,r=t.pendingProps.children,aa(t),a=oa(a),r=r(a),t.flags|=1,ac(e,t,r,n),t.child;case 14:return sc(e,t,t.type,t.pendingProps,n);case 15:return cc(e,t,t.type,t.pendingProps,n);case 19:return kc(e,t,n);case 31:return mc(e,t,n);case 22:return lc(e,t,n,t.pendingProps);case 24:return aa(t),r=oa(F),e===null?(a=Ca(),a===null&&(a=K,o=fa(),a.pooledCache=o,o.refCount++,o!==null&&(a.pooledCacheLanes|=n),a=o),t.memoizedState={parent:r,cache:a},Ga(t),$i(t,F,a)):((e.lanes&n)!==0&&(Ka(e,t),Qa(t,null,null,n),I()),a=e.memoizedState,o=t.memoizedState,a.parent===r?(r=o.cache,$i(t,F,r),r!==a.cache&&na(t,[F],n,!0)):(a={parent:r,cache:r},t.memoizedState=a,t.lanes===0&&(t.memoizedState=t.updateQueue.baseState=a),$i(t,F,r))),ac(e,t,t.pendingProps.children,n),t.child;case 29:throw t.pendingProps}throw Error(i(156,t.tag))}function Pc(e){e.flags|=4}function Fc(e,t,n,r,i){if((t=(e.mode&32)!=0)&&(t=!1),t){if(e.flags|=16777216,(i&335544128)===i)if(e.stateNode.complete)e.flags|=8192;else if(wu())e.flags|=8192;else throw Na=ka,Da}else e.flags&=-16777217}function Ic(e,t){if(t.type!==`stylesheet`||t.state.loading&4)e.flags&=-16777217;else if(e.flags|=16777216,!Wf(t))if(wu())e.flags|=8192;else throw Na=ka,Da}function Lc(e,t){t!==null&&(e.flags|=4),e.flags&16384&&(t=e.tag===22?536870912:it(),e.lanes|=t,Yl|=t)}function Rc(e,t){if(!P)switch(e.tailMode){case`hidden`:t=e.tail;for(var n=null;t!==null;)t.alternate!==null&&(n=t),t=t.sibling;n===null?e.tail=null:n.sibling=null;break;case`collapsed`:n=e.tail;for(var r=null;n!==null;)n.alternate!==null&&(r=n),n=n.sibling;r===null?t||e.tail===null?e.tail=null:e.tail.sibling=null:r.sibling=null}}function U(e){var t=e.alternate!==null&&e.alternate.child===e.child,n=0,r=0;if(t)for(var i=e.child;i!==null;)n|=i.lanes|i.childLanes,r|=i.subtreeFlags&65011712,r|=i.flags&65011712,i.return=e,i=i.sibling;else for(i=e.child;i!==null;)n|=i.lanes|i.childLanes,r|=i.subtreeFlags,r|=i.flags,i.return=e,i=i.sibling;return e.subtreeFlags|=r,e.childLanes=n,t}function zc(e,t,n){var r=t.pendingProps;switch(Li(t),t.tag){case 16:case 15:case 0:case 11:case 7:case 8:case 12:case 9:case 14:return U(t),null;case 1:return U(t),null;case 3:return n=t.stateNode,r=null,e!==null&&(r=e.memoizedState.cache),t.memoizedState.cache!==r&&(t.flags|=2048),ea(F),be(),n.pendingContext&&(n.context=n.pendingContext,n.pendingContext=null),(e===null||e.child===null)&&(Ki(t)?Pc(t):e===null||e.memoizedState.isDehydrated&&!(t.flags&256)||(t.flags|=1024,Ji())),U(t),null;case 26:var a=t.type,o=t.memoizedState;return e===null?(Pc(t),o===null?(U(t),Fc(t,a,null,r,n)):(U(t),Ic(t,o))):o?o===e.memoizedState?(U(t),t.flags&=-16777217):(Pc(t),U(t),Ic(t,o)):(e=e.memoizedProps,e!==r&&Pc(t),U(t),Fc(t,a,e,r,n)),null;case 27:if(Se(t),n=_e.current,a=t.type,e!==null&&t.stateNode!=null)e.memoizedProps!==r&&Pc(t);else{if(!r){if(t.stateNode===null)throw Error(i(166));return U(t),null}e=he.current,Ki(t)?Wi(t,e):(e=ff(a,r,n),t.stateNode=e,Pc(t))}return U(t),null;case 5:if(Se(t),a=t.type,e!==null&&t.stateNode!=null)e.memoizedProps!==r&&Pc(t);else{if(!r){if(t.stateNode===null)throw Error(i(166));return U(t),null}if(o=he.current,Ki(t))Wi(t,o);else{var s=Bd(_e.current);switch(o){case 1:o=s.createElementNS(`http://www.w3.org/2000/svg`,a);break;case 2:o=s.createElementNS(`http://www.w3.org/1998/Math/MathML`,a);break;default:switch(a){case`svg`:o=s.createElementNS(`http://www.w3.org/2000/svg`,a);break;case`math`:o=s.createElementNS(`http://www.w3.org/1998/Math/MathML`,a);break;case`script`:o=s.createElement(`div`),o.innerHTML=`<script><\/script>`,o=o.removeChild(o.firstChild);break;case`select`:o=typeof r.is==`string`?s.createElement(`select`,{is:r.is}):s.createElement(`select`),r.multiple?o.multiple=!0:r.size&&(o.size=r.size);break;default:o=typeof r.is==`string`?s.createElement(a,{is:r.is}):s.createElement(a)}}o[gt]=t,o[_t]=r;a:for(s=t.child;s!==null;){if(s.tag===5||s.tag===6)o.appendChild(s.stateNode);else if(s.tag!==4&&s.tag!==27&&s.child!==null){s.child.return=s,s=s.child;continue}if(s===t)break a;for(;s.sibling===null;){if(s.return===null||s.return===t)break a;s=s.return}s.sibling.return=s.return,s=s.sibling}t.stateNode=o;a:switch(Pd(o,a,r),a){case`button`:case`input`:case`select`:case`textarea`:r=!!r.autoFocus;break a;case`img`:r=!0;break a;default:r=!1}r&&Pc(t)}}return U(t),Fc(t,t.type,e===null?null:e.memoizedProps,t.pendingProps,n),null;case 6:if(e&&t.stateNode!=null)e.memoizedProps!==r&&Pc(t);else{if(typeof r!=`string`&&t.stateNode===null)throw Error(i(166));if(e=_e.current,Ki(t)){if(e=t.stateNode,n=t.memoizedProps,r=null,a=zi,a!==null)switch(a.tag){case 27:case 5:r=a.memoizedProps}e[gt]=t,e=!!(e.nodeValue===n||r!==null&&!0===r.suppressHydrationWarning||Md(e.nodeValue,n)),e||Ui(t,!0)}else e=Bd(e).createTextNode(r),e[gt]=t,t.stateNode=e}return U(t),null;case 31:if(n=t.memoizedState,e===null||e.memoizedState!==null){if(r=Ki(t),n!==null){if(e===null){if(!r)throw Error(i(318));if(e=t.memoizedState,e=e===null?null:e.dehydrated,!e)throw Error(i(557));e[gt]=t}else qi(),!(t.flags&128)&&(t.memoizedState=null),t.flags|=4;U(t),e=!1}else n=Ji(),e!==null&&e.memoizedState!==null&&(e.memoizedState.hydrationErrors=n),e=!0;if(!e)return t.flags&256?(fo(t),t):(fo(t),null);if(t.flags&128)throw Error(i(558))}return U(t),null;case 13:if(r=t.memoizedState,e===null||e.memoizedState!==null&&e.memoizedState.dehydrated!==null){if(a=Ki(t),r!==null&&r.dehydrated!==null){if(e===null){if(!a)throw Error(i(318));if(a=t.memoizedState,a=a===null?null:a.dehydrated,!a)throw Error(i(317));a[gt]=t}else qi(),!(t.flags&128)&&(t.memoizedState=null),t.flags|=4;U(t),a=!1}else a=Ji(),e!==null&&e.memoizedState!==null&&(e.memoizedState.hydrationErrors=a),a=!0;if(!a)return t.flags&256?(fo(t),t):(fo(t),null)}return fo(t),t.flags&128?(t.lanes=n,t):(n=r!==null,e=e!==null&&e.memoizedState!==null,n&&(r=t.child,a=null,r.alternate!==null&&r.alternate.memoizedState!==null&&r.alternate.memoizedState.cachePool!==null&&(a=r.alternate.memoizedState.cachePool.pool),o=null,r.memoizedState!==null&&r.memoizedState.cachePool!==null&&(o=r.memoizedState.cachePool.pool),o!==a&&(r.flags|=2048)),n!==e&&n&&(t.child.flags|=8192),Lc(t,t.updateQueue),U(t),null);case 4:return be(),e===null&&Sd(t.stateNode.containerInfo),U(t),null;case 10:return ea(t.type),U(t),null;case 19:if(me(R),r=t.memoizedState,r===null)return U(t),null;if(a=(t.flags&128)!=0,o=r.rendering,o===null)if(a)Rc(r,!1);else{if(X!==0||e!==null&&e.flags&128)for(e=t.child;e!==null;){if(o=po(e),o!==null){for(t.flags|=128,Rc(r,!1),e=o.updateQueue,t.updateQueue=e,Lc(t,e),t.subtreeFlags=0,e=n,n=t.child;n!==null;)_i(n,e),n=n.sibling;return O(R,R.current&1|2),P&&Pi(t,r.treeForkCount),t.child}e=e.sibling}r.tail!==null&&Fe()>tu&&(t.flags|=128,a=!0,Rc(r,!1),t.lanes=4194304)}else{if(!a)if(e=po(o),e!==null){if(t.flags|=128,a=!0,e=e.updateQueue,t.updateQueue=e,Lc(t,e),Rc(r,!0),r.tail===null&&r.tailMode===`hidden`&&!o.alternate&&!P)return U(t),null}else 2*Fe()-r.renderingStartTime>tu&&n!==536870912&&(t.flags|=128,a=!0,Rc(r,!1),t.lanes=4194304);r.isBackwards?(o.sibling=t.child,t.child=o):(e=r.last,e===null?t.child=o:e.sibling=o,r.last=o)}return r.tail===null?(U(t),null):(e=r.tail,r.rendering=e,r.tail=e.sibling,r.renderingStartTime=Fe(),e.sibling=null,n=R.current,O(R,a?n&1|2:n&1),P&&Pi(t,r.treeForkCount),e);case 22:case 23:return fo(t),io(),r=t.memoizedState!==null,e===null?r&&(t.flags|=8192):e.memoizedState!==null!==r&&(t.flags|=8192),r?n&536870912&&!(t.flags&128)&&(U(t),t.subtreeFlags&6&&(t.flags|=8192)):U(t),n=t.updateQueue,n!==null&&Lc(t,n.retryQueue),n=null,e!==null&&e.memoizedState!==null&&e.memoizedState.cachePool!==null&&(n=e.memoizedState.cachePool.pool),r=null,t.memoizedState!==null&&t.memoizedState.cachePool!==null&&(r=t.memoizedState.cachePool.pool),r!==n&&(t.flags|=2048),e!==null&&me(Sa),null;case 24:return n=null,e!==null&&(n=e.memoizedState.cache),t.memoizedState.cache!==n&&(t.flags|=2048),ea(F),U(t),null;case 25:return null;case 30:return null}throw Error(i(156,t.tag))}function Bc(e,t){switch(Li(t),t.tag){case 1:return e=t.flags,e&65536?(t.flags=e&-65537|128,t):null;case 3:return ea(F),be(),e=t.flags,e&65536&&!(e&128)?(t.flags=e&-65537|128,t):null;case 26:case 27:case 5:return Se(t),null;case 31:if(t.memoizedState!==null){if(fo(t),t.alternate===null)throw Error(i(340));qi()}return e=t.flags,e&65536?(t.flags=e&-65537|128,t):null;case 13:if(fo(t),e=t.memoizedState,e!==null&&e.dehydrated!==null){if(t.alternate===null)throw Error(i(340));qi()}return e=t.flags,e&65536?(t.flags=e&-65537|128,t):null;case 19:return me(R),null;case 4:return be(),null;case 10:return ea(t.type),null;case 22:case 23:return fo(t),io(),e!==null&&me(Sa),e=t.flags,e&65536?(t.flags=e&-65537|128,t):null;case 24:return ea(F),null;case 25:return null;default:return null}}function Vc(e,t){switch(Li(t),t.tag){case 3:ea(F),be();break;case 26:case 27:case 5:Se(t);break;case 4:be();break;case 31:t.memoizedState!==null&&fo(t);break;case 13:fo(t);break;case 19:me(R);break;case 10:ea(t.type);break;case 22:case 23:fo(t),io(),e!==null&&me(Sa);break;case 24:ea(F)}}function Hc(e,t){try{var n=t.updateQueue,r=n===null?null:n.lastEffect;if(r!==null){var i=r.next;n=i;do{if((n.tag&e)===e){r=void 0;var a=n.create,o=n.inst;r=a(),o.destroy=r}n=n.next}while(n!==i)}}catch(e){Z(t,t.return,e)}}function Uc(e,t,n){try{var r=t.updateQueue,i=r===null?null:r.lastEffect;if(i!==null){var a=i.next;r=a;do{if((r.tag&e)===e){var o=r.inst,s=o.destroy;if(s!==void 0){o.destroy=void 0,i=t;var c=n,l=s;try{l()}catch(e){Z(i,c,e)}}}r=r.next}while(r!==a)}}catch(e){Z(t,t.return,e)}}function Wc(e){var t=e.updateQueue;if(t!==null){var n=e.stateNode;try{eo(t,n)}catch(t){Z(e,e.return,t)}}}function Gc(e,t,n){n.props=qs(e.type,e.memoizedProps),n.state=e.memoizedState;try{n.componentWillUnmount()}catch(n){Z(e,t,n)}}function Kc(e,t){try{var n=e.ref;if(n!==null){switch(e.tag){case 26:case 27:case 5:var r=e.stateNode;break;case 30:r=e.stateNode;break;default:r=e.stateNode}typeof n==`function`?e.refCleanup=n(r):n.current=r}}catch(n){Z(e,t,n)}}function qc(e,t){var n=e.ref,r=e.refCleanup;if(n!==null)if(typeof r==`function`)try{r()}catch(n){Z(e,t,n)}finally{e.refCleanup=null,e=e.alternate,e!=null&&(e.refCleanup=null)}else if(typeof n==`function`)try{n(null)}catch(n){Z(e,t,n)}else n.current=null}function Jc(e){var t=e.type,n=e.memoizedProps,r=e.stateNode;try{a:switch(t){case`button`:case`input`:case`select`:case`textarea`:n.autoFocus&&r.focus();break a;case`img`:n.src?r.src=n.src:n.srcSet&&(r.srcset=n.srcSet)}}catch(t){Z(e,e.return,t)}}function Yc(e,t,n){try{var r=e.stateNode;Fd(r,e.type,n,t),r[_t]=t}catch(t){Z(e,e.return,t)}}function Xc(e){return e.tag===5||e.tag===3||e.tag===26||e.tag===27&&Zd(e.type)||e.tag===4}function Zc(e){a:for(;;){for(;e.sibling===null;){if(e.return===null||Xc(e.return))return null;e=e.return}for(e.sibling.return=e.return,e=e.sibling;e.tag!==5&&e.tag!==6&&e.tag!==18;){if(e.tag===27&&Zd(e.type)||e.flags&2||e.child===null||e.tag===4)continue a;e.child.return=e,e=e.child}if(!(e.flags&2))return e.stateNode}}function Qc(e,t,n){var r=e.tag;if(r===5||r===6)e=e.stateNode,t?(n.nodeType===9?n.body:n.nodeName===`HTML`?n.ownerDocument.body:n).insertBefore(e,t):(t=n.nodeType===9?n.body:n.nodeName===`HTML`?n.ownerDocument.body:n,t.appendChild(e),n=n._reactRootContainer,n!=null||t.onclick!==null||(t.onclick=un));else if(r!==4&&(r===27&&Zd(e.type)&&(n=e.stateNode,t=null),e=e.child,e!==null))for(Qc(e,t,n),e=e.sibling;e!==null;)Qc(e,t,n),e=e.sibling}function $c(e,t,n){var r=e.tag;if(r===5||r===6)e=e.stateNode,t?n.insertBefore(e,t):n.appendChild(e);else if(r!==4&&(r===27&&Zd(e.type)&&(n=e.stateNode),e=e.child,e!==null))for($c(e,t,n),e=e.sibling;e!==null;)$c(e,t,n),e=e.sibling}function el(e){var t=e.stateNode,n=e.memoizedProps;try{for(var r=e.type,i=t.attributes;i.length;)t.removeAttributeNode(i[0]);Pd(t,r,n),t[gt]=e,t[_t]=n}catch(t){Z(e,e.return,t)}}var tl=!1,nl=!1,rl=!1,il=typeof WeakSet==`function`?WeakSet:Set,al=null;function ol(e,t){if(e=e.containerInfo,Rd=sp,e=Nr(e),Pr(e)){if(`selectionStart`in e)var n={start:e.selectionStart,end:e.selectionEnd};else a:{n=(n=e.ownerDocument)&&n.defaultView||window;var r=n.getSelection&&n.getSelection();if(r&&r.rangeCount!==0){n=r.anchorNode;var a=r.anchorOffset,o=r.focusNode;r=r.focusOffset;try{n.nodeType,o.nodeType}catch{n=null;break a}var s=0,c=-1,l=-1,u=0,d=0,f=e,p=null;b:for(;;){for(var m;f!==n||a!==0&&f.nodeType!==3||(c=s+a),f!==o||r!==0&&f.nodeType!==3||(l=s+r),f.nodeType===3&&(s+=f.nodeValue.length),(m=f.firstChild)!==null;)p=f,f=m;for(;;){if(f===e)break b;if(p===n&&++u===a&&(c=s),p===o&&++d===r&&(l=s),(m=f.nextSibling)!==null)break;f=p,p=f.parentNode}f=m}n=c===-1||l===-1?null:{start:c,end:l}}else n=null}n||={start:0,end:0}}else n=null;for(zd={focusedElem:e,selectionRange:n},sp=!1,al=t;al!==null;)if(t=al,e=t.child,t.subtreeFlags&1028&&e!==null)e.return=t,al=e;else for(;al!==null;){switch(t=al,o=t.alternate,e=t.flags,t.tag){case 0:if(e&4&&(e=t.updateQueue,e=e===null?null:e.events,e!==null))for(n=0;n<e.length;n++)a=e[n],a.ref.impl=a.nextImpl;break;case 11:case 15:break;case 1:if(e&1024&&o!==null){e=void 0,n=t,a=o.memoizedProps,o=o.memoizedState,r=n.stateNode;try{var h=qs(n.type,a);e=r.getSnapshotBeforeUpdate(h,o),r.__reactInternalSnapshotBeforeUpdate=e}catch(e){Z(n,n.return,e)}}break;case 3:if(e&1024){if(e=t.stateNode.containerInfo,n=e.nodeType,n===9)ef(e);else if(n===1)switch(e.nodeName){case`HEAD`:case`HTML`:case`BODY`:ef(e);break;default:e.textContent=``}}break;case 5:case 26:case 27:case 6:case 4:case 17:break;default:if(e&1024)throw Error(i(163))}if(e=t.sibling,e!==null){e.return=t.return,al=e;break}al=t.return}}function sl(e,t,n){var r=n.flags;switch(n.tag){case 0:case 11:case 15:xl(e,n),r&4&&Hc(5,n);break;case 1:if(xl(e,n),r&4)if(e=n.stateNode,t===null)try{e.componentDidMount()}catch(e){Z(n,n.return,e)}else{var i=qs(n.type,t.memoizedProps);t=t.memoizedState;try{e.componentDidUpdate(i,t,e.__reactInternalSnapshotBeforeUpdate)}catch(e){Z(n,n.return,e)}}r&64&&Wc(n),r&512&&Kc(n,n.return);break;case 3:if(xl(e,n),r&64&&(e=n.updateQueue,e!==null)){if(t=null,n.child!==null)switch(n.child.tag){case 27:case 5:t=n.child.stateNode;break;case 1:t=n.child.stateNode}try{eo(e,t)}catch(e){Z(n,n.return,e)}}break;case 27:t===null&&r&4&&el(n);case 26:case 5:xl(e,n),t===null&&r&4&&Jc(n),r&512&&Kc(n,n.return);break;case 12:xl(e,n);break;case 31:xl(e,n),r&4&&fl(e,n);break;case 13:xl(e,n),r&4&&pl(e,n),r&64&&(e=n.memoizedState,e!==null&&(e=e.dehydrated,e!==null&&(n=Ju.bind(null,n),sf(e,n))));break;case 22:if(r=n.memoizedState!==null||tl,!r){t=t!==null&&t.memoizedState!==null||nl,i=tl;var a=nl;tl=r,(nl=t)&&!a?Cl(e,n,(n.subtreeFlags&8772)!=0):xl(e,n),tl=i,nl=a}break;case 30:break;default:xl(e,n)}}function cl(e){var t=e.alternate;t!==null&&(e.alternate=null,cl(t)),e.child=null,e.deletions=null,e.sibling=null,e.tag===5&&(t=e.stateNode,t!==null&&wt(t)),e.stateNode=null,e.return=null,e.dependencies=null,e.memoizedProps=null,e.memoizedState=null,e.pendingProps=null,e.stateNode=null,e.updateQueue=null}var W=null,ll=!1;function ul(e,t,n){for(n=n.child;n!==null;)dl(e,t,n),n=n.sibling}function dl(e,t,n){if(Ge&&typeof Ge.onCommitFiberUnmount==`function`)try{Ge.onCommitFiberUnmount(We,n)}catch{}switch(n.tag){case 26:nl||qc(n,t),ul(e,t,n),n.memoizedState?n.memoizedState.count--:n.stateNode&&(n=n.stateNode,n.parentNode.removeChild(n));break;case 27:nl||qc(n,t);var r=W,i=ll;Zd(n.type)&&(W=n.stateNode,ll=!1),ul(e,t,n),pf(n.stateNode),W=r,ll=i;break;case 5:nl||qc(n,t);case 6:if(r=W,i=ll,W=null,ul(e,t,n),W=r,ll=i,W!==null)if(ll)try{(W.nodeType===9?W.body:W.nodeName===`HTML`?W.ownerDocument.body:W).removeChild(n.stateNode)}catch(e){Z(n,t,e)}else try{W.removeChild(n.stateNode)}catch(e){Z(n,t,e)}break;case 18:W!==null&&(ll?(e=W,Qd(e.nodeType===9?e.body:e.nodeName===`HTML`?e.ownerDocument.body:e,n.stateNode),Np(e)):Qd(W,n.stateNode));break;case 4:r=W,i=ll,W=n.stateNode.containerInfo,ll=!0,ul(e,t,n),W=r,ll=i;break;case 0:case 11:case 14:case 15:Uc(2,n,t),nl||Uc(4,n,t),ul(e,t,n);break;case 1:nl||(qc(n,t),r=n.stateNode,typeof r.componentWillUnmount==`function`&&Gc(n,t,r)),ul(e,t,n);break;case 21:ul(e,t,n);break;case 22:nl=(r=nl)||n.memoizedState!==null,ul(e,t,n),nl=r;break;default:ul(e,t,n)}}function fl(e,t){if(t.memoizedState===null&&(e=t.alternate,e!==null&&(e=e.memoizedState,e!==null))){e=e.dehydrated;try{Np(e)}catch(e){Z(t,t.return,e)}}}function pl(e,t){if(t.memoizedState===null&&(e=t.alternate,e!==null&&(e=e.memoizedState,e!==null&&(e=e.dehydrated,e!==null))))try{Np(e)}catch(e){Z(t,t.return,e)}}function ml(e){switch(e.tag){case 31:case 13:case 19:var t=e.stateNode;return t===null&&(t=e.stateNode=new il),t;case 22:return e=e.stateNode,t=e._retryCache,t===null&&(t=e._retryCache=new il),t;default:throw Error(i(435,e.tag))}}function hl(e,t){var n=ml(e);t.forEach(function(t){if(!n.has(t)){n.add(t);var r=Yu.bind(null,e,t);t.then(r,r)}})}function gl(e,t){var n=t.deletions;if(n!==null)for(var r=0;r<n.length;r++){var a=n[r],o=e,s=t,c=s;a:for(;c!==null;){switch(c.tag){case 27:if(Zd(c.type)){W=c.stateNode,ll=!1;break a}break;case 5:W=c.stateNode,ll=!1;break a;case 3:case 4:W=c.stateNode.containerInfo,ll=!0;break a}c=c.return}if(W===null)throw Error(i(160));dl(o,s,a),W=null,ll=!1,o=a.alternate,o!==null&&(o.return=null),a.return=null}if(t.subtreeFlags&13886)for(t=t.child;t!==null;)vl(t,e),t=t.sibling}var _l=null;function vl(e,t){var n=e.alternate,r=e.flags;switch(e.tag){case 0:case 11:case 14:case 15:gl(t,e),yl(e),r&4&&(Uc(3,e,e.return),Hc(3,e),Uc(5,e,e.return));break;case 1:gl(t,e),yl(e),r&512&&(nl||n===null||qc(n,n.return)),r&64&&tl&&(e=e.updateQueue,e!==null&&(r=e.callbacks,r!==null&&(n=e.shared.hiddenCallbacks,e.shared.hiddenCallbacks=n===null?r:n.concat(r))));break;case 26:var a=_l;if(gl(t,e),yl(e),r&512&&(nl||n===null||qc(n,n.return)),r&4){var o=n===null?null:n.memoizedState;if(r=e.memoizedState,n===null)if(r===null)if(e.stateNode===null){a:{r=e.type,n=e.memoizedProps,a=a.ownerDocument||a;b:switch(r){case`title`:o=a.getElementsByTagName(`title`)[0],(!o||o[Ct]||o[gt]||o.namespaceURI===`http://www.w3.org/2000/svg`||o.hasAttribute(`itemprop`))&&(o=a.createElement(r),a.head.insertBefore(o,a.querySelector(`head > title`))),Pd(o,r,n),o[gt]=e,kt(o),r=o;break a;case`link`:var s=Vf(`link`,`href`,a).get(r+(n.href||``));if(s){for(var c=0;c<s.length;c++)if(o=s[c],o.getAttribute(`href`)===(n.href==null||n.href===``?null:n.href)&&o.getAttribute(`rel`)===(n.rel==null?null:n.rel)&&o.getAttribute(`title`)===(n.title==null?null:n.title)&&o.getAttribute(`crossorigin`)===(n.crossOrigin==null?null:n.crossOrigin)){s.splice(c,1);break b}}o=a.createElement(r),Pd(o,r,n),a.head.appendChild(o);break;case`meta`:if(s=Vf(`meta`,`content`,a).get(r+(n.content||``))){for(c=0;c<s.length;c++)if(o=s[c],o.getAttribute(`content`)===(n.content==null?null:``+n.content)&&o.getAttribute(`name`)===(n.name==null?null:n.name)&&o.getAttribute(`property`)===(n.property==null?null:n.property)&&o.getAttribute(`http-equiv`)===(n.httpEquiv==null?null:n.httpEquiv)&&o.getAttribute(`charset`)===(n.charSet==null?null:n.charSet)){s.splice(c,1);break b}}o=a.createElement(r),Pd(o,r,n),a.head.appendChild(o);break;default:throw Error(i(468,r))}o[gt]=e,kt(o),r=o}e.stateNode=r}else Hf(a,e.type,e.stateNode);else e.stateNode=If(a,r,e.memoizedProps);else o===r?r===null&&e.stateNode!==null&&Yc(e,e.memoizedProps,n.memoizedProps):(o===null?n.stateNode!==null&&(n=n.stateNode,n.parentNode.removeChild(n)):o.count--,r===null?Hf(a,e.type,e.stateNode):If(a,r,e.memoizedProps))}break;case 27:gl(t,e),yl(e),r&512&&(nl||n===null||qc(n,n.return)),n!==null&&r&4&&Yc(e,e.memoizedProps,n.memoizedProps);break;case 5:if(gl(t,e),yl(e),r&512&&(nl||n===null||qc(n,n.return)),e.flags&32){a=e.stateNode;try{tn(a,``)}catch(t){Z(e,e.return,t)}}r&4&&e.stateNode!=null&&(a=e.memoizedProps,Yc(e,a,n===null?a:n.memoizedProps)),r&1024&&(rl=!0);break;case 6:if(gl(t,e),yl(e),r&4){if(e.stateNode===null)throw Error(i(162));r=e.memoizedProps,n=e.stateNode;try{n.nodeValue=r}catch(t){Z(e,e.return,t)}}break;case 3:if(Bf=null,a=_l,_l=gf(t.containerInfo),gl(t,e),_l=a,yl(e),r&4&&n!==null&&n.memoizedState.isDehydrated)try{Np(t.containerInfo)}catch(t){Z(e,e.return,t)}rl&&(rl=!1,bl(e));break;case 4:r=_l,_l=gf(e.stateNode.containerInfo),gl(t,e),yl(e),_l=r;break;case 12:gl(t,e),yl(e);break;case 31:gl(t,e),yl(e),r&4&&(r=e.updateQueue,r!==null&&(e.updateQueue=null,hl(e,r)));break;case 13:gl(t,e),yl(e),e.child.flags&8192&&e.memoizedState!==null!=(n!==null&&n.memoizedState!==null)&&($l=Fe()),r&4&&(r=e.updateQueue,r!==null&&(e.updateQueue=null,hl(e,r)));break;case 22:a=e.memoizedState!==null;var l=n!==null&&n.memoizedState!==null,u=tl,d=nl;if(tl=u||a,nl=d||l,gl(t,e),nl=d,tl=u,yl(e),r&8192)a:for(t=e.stateNode,t._visibility=a?t._visibility&-2:t._visibility|1,a&&(n===null||l||tl||nl||Sl(e)),n=null,t=e;;){if(t.tag===5||t.tag===26){if(n===null){l=n=t;try{if(o=l.stateNode,a)s=o.style,typeof s.setProperty==`function`?s.setProperty(`display`,`none`,`important`):s.display=`none`;else{c=l.stateNode;var f=l.memoizedProps.style,p=f!=null&&f.hasOwnProperty(`display`)?f.display:null;c.style.display=p==null||typeof p==`boolean`?``:(``+p).trim()}}catch(e){Z(l,l.return,e)}}}else if(t.tag===6){if(n===null){l=t;try{l.stateNode.nodeValue=a?``:l.memoizedProps}catch(e){Z(l,l.return,e)}}}else if(t.tag===18){if(n===null){l=t;try{var m=l.stateNode;a?$d(m,!0):$d(l.stateNode,!1)}catch(e){Z(l,l.return,e)}}}else if((t.tag!==22&&t.tag!==23||t.memoizedState===null||t===e)&&t.child!==null){t.child.return=t,t=t.child;continue}if(t===e)break a;for(;t.sibling===null;){if(t.return===null||t.return===e)break a;n===t&&(n=null),t=t.return}n===t&&(n=null),t.sibling.return=t.return,t=t.sibling}r&4&&(r=e.updateQueue,r!==null&&(n=r.retryQueue,n!==null&&(r.retryQueue=null,hl(e,n))));break;case 19:gl(t,e),yl(e),r&4&&(r=e.updateQueue,r!==null&&(e.updateQueue=null,hl(e,r)));break;case 30:break;case 21:break;default:gl(t,e),yl(e)}}function yl(e){var t=e.flags;if(t&2){try{for(var n,r=e.return;r!==null;){if(Xc(r)){n=r;break}r=r.return}if(n==null)throw Error(i(160));switch(n.tag){case 27:var a=n.stateNode;$c(e,Zc(e),a);break;case 5:var o=n.stateNode;n.flags&32&&(tn(o,``),n.flags&=-33),$c(e,Zc(e),o);break;case 3:case 4:var s=n.stateNode.containerInfo;Qc(e,Zc(e),s);break;default:throw Error(i(161))}}catch(t){Z(e,e.return,t)}e.flags&=-3}t&4096&&(e.flags&=-4097)}function bl(e){if(e.subtreeFlags&1024)for(e=e.child;e!==null;){var t=e;bl(t),t.tag===5&&t.flags&1024&&t.stateNode.reset(),e=e.sibling}}function xl(e,t){if(t.subtreeFlags&8772)for(t=t.child;t!==null;)sl(e,t.alternate,t),t=t.sibling}function Sl(e){for(e=e.child;e!==null;){var t=e;switch(t.tag){case 0:case 11:case 14:case 15:Uc(4,t,t.return),Sl(t);break;case 1:qc(t,t.return);var n=t.stateNode;typeof n.componentWillUnmount==`function`&&Gc(t,t.return,n),Sl(t);break;case 27:pf(t.stateNode);case 26:case 5:qc(t,t.return),Sl(t);break;case 22:t.memoizedState===null&&Sl(t);break;case 30:Sl(t);break;default:Sl(t)}e=e.sibling}}function Cl(e,t,n){for(n&&=(t.subtreeFlags&8772)!=0,t=t.child;t!==null;){var r=t.alternate,i=e,a=t,o=a.flags;switch(a.tag){case 0:case 11:case 15:Cl(i,a,n),Hc(4,a);break;case 1:if(Cl(i,a,n),r=a,i=r.stateNode,typeof i.componentDidMount==`function`)try{i.componentDidMount()}catch(e){Z(r,r.return,e)}if(r=a,i=r.updateQueue,i!==null){var s=r.stateNode;try{var c=i.shared.hiddenCallbacks;if(c!==null)for(i.shared.hiddenCallbacks=null,i=0;i<c.length;i++)$a(c[i],s)}catch(e){Z(r,r.return,e)}}n&&o&64&&Wc(a),Kc(a,a.return);break;case 27:el(a);case 26:case 5:Cl(i,a,n),n&&r===null&&o&4&&Jc(a),Kc(a,a.return);break;case 12:Cl(i,a,n);break;case 31:Cl(i,a,n),n&&o&4&&fl(i,a);break;case 13:Cl(i,a,n),n&&o&4&&pl(i,a);break;case 22:a.memoizedState===null&&Cl(i,a,n),Kc(a,a.return);break;case 30:break;default:Cl(i,a,n)}t=t.sibling}}function wl(e,t){var n=null;e!==null&&e.memoizedState!==null&&e.memoizedState.cachePool!==null&&(n=e.memoizedState.cachePool.pool),e=null,t.memoizedState!==null&&t.memoizedState.cachePool!==null&&(e=t.memoizedState.cachePool.pool),e!==n&&(e!=null&&e.refCount++,n!=null&&pa(n))}function Tl(e,t){e=null,t.alternate!==null&&(e=t.alternate.memoizedState.cache),t=t.memoizedState.cache,t!==e&&(t.refCount++,e!=null&&pa(e))}function El(e,t,n,r){if(t.subtreeFlags&10256)for(t=t.child;t!==null;)Dl(e,t,n,r),t=t.sibling}function Dl(e,t,n,r){var i=t.flags;switch(t.tag){case 0:case 11:case 15:El(e,t,n,r),i&2048&&Hc(9,t);break;case 1:El(e,t,n,r);break;case 3:El(e,t,n,r),i&2048&&(e=null,t.alternate!==null&&(e=t.alternate.memoizedState.cache),t=t.memoizedState.cache,t!==e&&(t.refCount++,e!=null&&pa(e)));break;case 12:if(i&2048){El(e,t,n,r),e=t.stateNode;try{var a=t.memoizedProps,o=a.id,s=a.onPostCommit;typeof s==`function`&&s(o,t.alternate===null?`mount`:`update`,e.passiveEffectDuration,-0)}catch(e){Z(t,t.return,e)}}else El(e,t,n,r);break;case 31:El(e,t,n,r);break;case 13:El(e,t,n,r);break;case 23:break;case 22:a=t.stateNode,o=t.alternate,t.memoizedState===null?a._visibility&2?El(e,t,n,r):(a._visibility|=2,Ol(e,t,n,r,(t.subtreeFlags&10256)!=0||!1)):a._visibility&2?El(e,t,n,r):kl(e,t),i&2048&&wl(o,t);break;case 24:El(e,t,n,r),i&2048&&Tl(t.alternate,t);break;default:El(e,t,n,r)}}function Ol(e,t,n,r,i){for(i&&=(t.subtreeFlags&10256)!=0||!1,t=t.child;t!==null;){var a=e,o=t,s=n,c=r,l=o.flags;switch(o.tag){case 0:case 11:case 15:Ol(a,o,s,c,i),Hc(8,o);break;case 23:break;case 22:var u=o.stateNode;o.memoizedState===null?(u._visibility|=2,Ol(a,o,s,c,i)):u._visibility&2?Ol(a,o,s,c,i):kl(a,o),i&&l&2048&&wl(o.alternate,o);break;case 24:Ol(a,o,s,c,i),i&&l&2048&&Tl(o.alternate,o);break;default:Ol(a,o,s,c,i)}t=t.sibling}}function kl(e,t){if(t.subtreeFlags&10256)for(t=t.child;t!==null;){var n=e,r=t,i=r.flags;switch(r.tag){case 22:kl(n,r),i&2048&&wl(r.alternate,r);break;case 24:kl(n,r),i&2048&&Tl(r.alternate,r);break;default:kl(n,r)}t=t.sibling}}var Al=8192;function jl(e,t,n){if(e.subtreeFlags&Al)for(e=e.child;e!==null;)Ml(e,t,n),e=e.sibling}function Ml(e,t,n){switch(e.tag){case 26:jl(e,t,n),e.flags&Al&&e.memoizedState!==null&&Gf(n,_l,e.memoizedState,e.memoizedProps);break;case 5:jl(e,t,n);break;case 3:case 4:var r=_l;_l=gf(e.stateNode.containerInfo),jl(e,t,n),_l=r;break;case 22:e.memoizedState===null&&(r=e.alternate,r!==null&&r.memoizedState!==null?(r=Al,Al=16777216,jl(e,t,n),Al=r):jl(e,t,n));break;default:jl(e,t,n)}}function Nl(e){var t=e.alternate;if(t!==null&&(e=t.child,e!==null)){t.child=null;do t=e.sibling,e.sibling=null,e=t;while(e!==null)}}function Pl(e){var t=e.deletions;if(e.flags&16){if(t!==null)for(var n=0;n<t.length;n++){var r=t[n];al=r,Ll(r,e)}Nl(e)}if(e.subtreeFlags&10256)for(e=e.child;e!==null;)Fl(e),e=e.sibling}function Fl(e){switch(e.tag){case 0:case 11:case 15:Pl(e),e.flags&2048&&Uc(9,e,e.return);break;case 3:Pl(e);break;case 12:Pl(e);break;case 22:var t=e.stateNode;e.memoizedState!==null&&t._visibility&2&&(e.return===null||e.return.tag!==13)?(t._visibility&=-3,Il(e)):Pl(e);break;default:Pl(e)}}function Il(e){var t=e.deletions;if(e.flags&16){if(t!==null)for(var n=0;n<t.length;n++){var r=t[n];al=r,Ll(r,e)}Nl(e)}for(e=e.child;e!==null;){switch(t=e,t.tag){case 0:case 11:case 15:Uc(8,t,t.return),Il(t);break;case 22:n=t.stateNode,n._visibility&2&&(n._visibility&=-3,Il(t));break;default:Il(t)}e=e.sibling}}function Ll(e,t){for(;al!==null;){var n=al;switch(n.tag){case 0:case 11:case 15:Uc(8,n,t);break;case 23:case 22:if(n.memoizedState!==null&&n.memoizedState.cachePool!==null){var r=n.memoizedState.cachePool.pool;r!=null&&r.refCount++}break;case 24:pa(n.memoizedState.cache)}if(r=n.child,r!==null)r.return=n,al=r;else a:for(n=e;al!==null;){r=al;var i=r.sibling,a=r.return;if(cl(r),r===n){al=null;break a}if(i!==null){i.return=a,al=i;break a}al=a}}}var Rl={getCacheForType:function(e){var t=oa(F),n=t.data.get(e);return n===void 0&&(n=e(),t.data.set(e,n)),n},cacheSignal:function(){return oa(F).controller.signal}},zl=typeof WeakMap==`function`?WeakMap:Map,G=0,K=null,q=null,J=0,Y=0,Bl=null,Vl=!1,Hl=!1,Ul=!1,Wl=0,X=0,Gl=0,Kl=0,ql=0,Jl=0,Yl=0,Xl=null,Zl=null,Ql=!1,$l=0,eu=0,tu=1/0,nu=null,ru=null,iu=0,au=null,ou=null,su=0,cu=0,lu=null,uu=null,du=0,fu=null;function pu(){return G&2&&J!==0?J&-J:E.T===null?pt():dd()}function mu(){if(Jl===0)if(!(J&536870912)||P){var e=Qe;Qe<<=1,!(Qe&3932160)&&(Qe=262144),Jl=e}else Jl=536870912;return e=ao.current,e!==null&&(e.flags|=32),Jl}function hu(e,t,n){(e===K&&(Y===2||Y===9)||e.cancelPendingCommit!==null)&&(Su(e,0),yu(e,J,Jl,!1)),ot(e,n),(!(G&2)||e!==K)&&(e===K&&(!(G&2)&&(Kl|=n),X===4&&yu(e,J,Jl,!1)),rd(e))}function gu(e,t,n){if(G&6)throw Error(i(327));var r=!n&&(t&127)==0&&(t&e.expiredLanes)===0||nt(e,t),a=r?Au(e,t):Ou(e,t,!0),o=r;do{if(a===0){Hl&&!r&&yu(e,t,0,!1);break}else{if(n=e.current.alternate,o&&!vu(n)){a=Ou(e,t,!1),o=!1;continue}if(a===2){if(o=t,e.errorRecoveryDisabledLanes&o)var s=0;else s=e.pendingLanes&-536870913,s=s===0?s&536870912?536870912:0:s;if(s!==0){t=s;a:{var c=e;a=Xl;var l=c.current.memoizedState.isDehydrated;if(l&&(Su(c,s).flags|=256),s=Ou(c,s,!1),s!==2){if(Ul&&!l){c.errorRecoveryDisabledLanes|=o,Kl|=o,a=4;break a}o=Zl,Zl=a,o!==null&&(Zl===null?Zl=o:Zl.push.apply(Zl,o))}a=s}if(o=!1,a!==2)continue}}if(a===1){Su(e,0),yu(e,t,0,!0);break}a:{switch(r=e,o=a,o){case 0:case 1:throw Error(i(345));case 4:if((t&4194048)!==t)break;case 6:yu(r,t,Jl,!Vl);break a;case 2:Zl=null;break;case 3:case 5:break;default:throw Error(i(329))}if((t&62914560)===t&&(a=$l+300-Fe(),10<a)){if(yu(r,t,Jl,!Vl),tt(r,0,!0)!==0)break a;su=t,r.timeoutHandle=Kd(_u.bind(null,r,n,Zl,nu,Ql,t,Jl,Kl,Yl,Vl,o,`Throttled`,-0,0),a);break a}_u(r,n,Zl,nu,Ql,t,Jl,Kl,Yl,Vl,o,null,-0,0)}}break}while(1);rd(e)}function _u(e,t,n,r,i,a,o,s,c,l,u,d,f,p){if(e.timeoutHandle=-1,d=t.subtreeFlags,d&8192||(d&16785408)==16785408){d={stylesheets:null,count:0,imgCount:0,imgBytes:0,suspenseyImages:[],waitingForImages:!0,waitingForViewTransition:!1,unsuspend:un},Ml(t,a,d);var m=(a&62914560)===a?$l-Fe():(a&4194048)===a?eu-Fe():0;if(m=qf(d,m),m!==null){su=a,e.cancelPendingCommit=m(Lu.bind(null,e,t,a,n,r,i,o,s,c,u,d,null,f,p)),yu(e,a,o,!l);return}}Lu(e,t,a,n,r,i,o,s,c)}function vu(e){for(var t=e;;){var n=t.tag;if((n===0||n===11||n===15)&&t.flags&16384&&(n=t.updateQueue,n!==null&&(n=n.stores,n!==null)))for(var r=0;r<n.length;r++){var i=n[r],a=i.getSnapshot;i=i.value;try{if(!Or(a(),i))return!1}catch{return!1}}if(n=t.child,t.subtreeFlags&16384&&n!==null)n.return=t,t=n;else{if(t===e)break;for(;t.sibling===null;){if(t.return===null||t.return===e)return!0;t=t.return}t.sibling.return=t.return,t=t.sibling}}return!0}function yu(e,t,n,r){t&=~ql,t&=~Kl,e.suspendedLanes|=t,e.pingedLanes&=~t,r&&(e.warmLanes|=t),r=e.expirationTimes;for(var i=t;0<i;){var a=31-qe(i),o=1<<a;r[a]=-1,i&=~o}n!==0&&ct(e,n,t)}function bu(){return G&6?!0:(id(0,!1),!1)}function xu(){if(q!==null){if(Y===0)var e=q.return;else e=q,Qi=Zi=null,Ao(e),Ia=null,La=0,e=q;for(;e!==null;)Vc(e.alternate,e),e=e.return;q=null}}function Su(e,t){var n=e.timeoutHandle;n!==-1&&(e.timeoutHandle=-1,qd(n)),n=e.cancelPendingCommit,n!==null&&(e.cancelPendingCommit=null,n()),su=0,xu(),K=e,q=n=gi(e.current,null),J=t,Y=0,Bl=null,Vl=!1,Hl=nt(e,t),Ul=!1,Yl=Jl=ql=Kl=Gl=X=0,Zl=Xl=null,Ql=!1,t&8&&(t|=t&32);var r=e.entangledLanes;if(r!==0)for(e=e.entanglements,r&=t;0<r;){var i=31-qe(r),a=1<<i;t|=e[i],r&=~a}return Wl=t,oi(),n}function Cu(e,t){z=null,E.H=zs,t===Ea||t===Oa?(t=Pa(),Y=3):t===Da?(t=Pa(),Y=4):Y=t===rc?8:typeof t==`object`&&t&&typeof t.then==`function`?6:1,Bl=t,q===null&&(X=1,Zs(e,wi(t,e.current)))}function wu(){var e=ao.current;return e===null?!0:(J&4194048)===J?oo===null:(J&62914560)===J||J&536870912?e===oo:!1}function Tu(){var e=E.H;return E.H=zs,e===null?zs:e}function Eu(){var e=E.A;return E.A=Rl,e}function Du(){X=4,Vl||(J&4194048)!==J&&ao.current!==null||(Hl=!0),!(Gl&134217727)&&!(Kl&134217727)||K===null||yu(K,J,Jl,!1)}function Ou(e,t,n){var r=G;G|=2;var i=Tu(),a=Eu();(K!==e||J!==t)&&(nu=null,Su(e,t)),t=!1;var o=X;a:do try{if(Y!==0&&q!==null){var s=q,c=Bl;switch(Y){case 8:xu(),o=6;break a;case 3:case 2:case 9:case 6:ao.current===null&&(t=!0);var l=Y;if(Y=0,Bl=null,Pu(e,s,c,l),n&&Hl){o=0;break a}break;default:l=Y,Y=0,Bl=null,Pu(e,s,c,l)}}ku(),o=X;break}catch(t){Cu(e,t)}while(1);return t&&e.shellSuspendCounter++,Qi=Zi=null,G=r,E.H=i,E.A=a,q===null&&(K=null,J=0,oi()),o}function ku(){for(;q!==null;)Mu(q)}function Au(e,t){var n=G;G|=2;var r=Tu(),a=Eu();K!==e||J!==t?(nu=null,tu=Fe()+500,Su(e,t)):Hl=nt(e,t);a:do try{if(Y!==0&&q!==null){t=q;var o=Bl;b:switch(Y){case 1:Y=0,Bl=null,Pu(e,t,o,1);break;case 2:case 9:if(Aa(o)){Y=0,Bl=null,Nu(t);break}t=function(){Y!==2&&Y!==9||K!==e||(Y=7),rd(e)},o.then(t,t);break a;case 3:Y=7;break a;case 4:Y=5;break a;case 7:Aa(o)?(Y=0,Bl=null,Nu(t)):(Y=0,Bl=null,Pu(e,t,o,7));break;case 5:var s=null;switch(q.tag){case 26:s=q.memoizedState;case 5:case 27:var c=q;if(s?Wf(s):c.stateNode.complete){Y=0,Bl=null;var l=c.sibling;if(l!==null)q=l;else{var u=c.return;u===null?q=null:(q=u,Fu(u))}break b}}Y=0,Bl=null,Pu(e,t,o,5);break;case 6:Y=0,Bl=null,Pu(e,t,o,6);break;case 8:xu(),X=6;break a;default:throw Error(i(462))}}ju();break}catch(t){Cu(e,t)}while(1);return Qi=Zi=null,E.H=r,E.A=a,G=n,q===null?(K=null,J=0,oi(),X):0}function ju(){for(;q!==null&&!Ne();)Mu(q)}function Mu(e){var t=Nc(e.alternate,e,Wl);e.memoizedProps=e.pendingProps,t===null?Fu(e):q=t}function Nu(e){var t=e,n=t.alternate;switch(t.tag){case 15:case 0:t=_c(n,t,t.pendingProps,t.type,void 0,J);break;case 11:t=_c(n,t,t.pendingProps,t.type.render,t.ref,J);break;case 5:Ao(t);default:Vc(n,t),t=q=_i(t,Wl),t=Nc(n,t,Wl)}e.memoizedProps=e.pendingProps,t===null?Fu(e):q=t}function Pu(e,t,n,r){Qi=Zi=null,Ao(t),Ia=null,La=0;var i=t.return;try{if(nc(e,i,t,n,J)){X=1,Zs(e,wi(n,e.current)),q=null;return}}catch(t){if(i!==null)throw q=i,t;X=1,Zs(e,wi(n,e.current)),q=null;return}t.flags&32768?(P||r===1?e=!0:Hl||J&536870912?e=!1:(Vl=e=!0,(r===2||r===9||r===3||r===6)&&(r=ao.current,r!==null&&r.tag===13&&(r.flags|=16384))),Iu(t,e)):Fu(t)}function Fu(e){var t=e;do{if(t.flags&32768){Iu(t,Vl);return}e=t.return;var n=zc(t.alternate,t,Wl);if(n!==null){q=n;return}if(t=t.sibling,t!==null){q=t;return}q=t=e}while(t!==null);X===0&&(X=5)}function Iu(e,t){do{var n=Bc(e.alternate,e);if(n!==null){n.flags&=32767,q=n;return}if(n=e.return,n!==null&&(n.flags|=32768,n.subtreeFlags=0,n.deletions=null),!t&&(e=e.sibling,e!==null)){q=e;return}q=e=n}while(e!==null);X=6,q=null}function Lu(e,t,n,r,a,o,s,c,l){e.cancelPendingCommit=null;do Hu();while(iu!==0);if(G&6)throw Error(i(327));if(t!==null){if(t===e.current)throw Error(i(177));if(o=t.lanes|t.childLanes,o|=ai,st(e,n,o,s,c,l),e===K&&(q=K=null,J=0),ou=t,au=e,su=n,cu=o,lu=a,uu=r,t.subtreeFlags&10256||t.flags&10256?(e.callbackNode=null,e.callbackPriority=0,Xu(ze,function(){return Uu(),null})):(e.callbackNode=null,e.callbackPriority=0),r=(t.flags&13878)!=0,t.subtreeFlags&13878||r){r=E.T,E.T=null,a=D.p,D.p=2,s=G,G|=4;try{ol(e,t,n)}finally{G=s,D.p=a,E.T=r}}iu=1,Ru(),zu(),Bu()}}function Ru(){if(iu===1){iu=0;var e=au,t=ou,n=(t.flags&13878)!=0;if(t.subtreeFlags&13878||n){n=E.T,E.T=null;var r=D.p;D.p=2;var i=G;G|=4;try{vl(t,e);var a=zd,o=Nr(e.containerInfo),s=a.focusedElem,c=a.selectionRange;if(o!==s&&s&&s.ownerDocument&&Mr(s.ownerDocument.documentElement,s)){if(c!==null&&Pr(s)){var l=c.start,u=c.end;if(u===void 0&&(u=l),`selectionStart`in s)s.selectionStart=l,s.selectionEnd=Math.min(u,s.value.length);else{var d=s.ownerDocument||document,f=d&&d.defaultView||window;if(f.getSelection){var p=f.getSelection(),m=s.textContent.length,h=Math.min(c.start,m),g=c.end===void 0?h:Math.min(c.end,m);!p.extend&&h>g&&(o=g,g=h,h=o);var _=jr(s,h),v=jr(s,g);if(_&&v&&(p.rangeCount!==1||p.anchorNode!==_.node||p.anchorOffset!==_.offset||p.focusNode!==v.node||p.focusOffset!==v.offset)){var y=d.createRange();y.setStart(_.node,_.offset),p.removeAllRanges(),h>g?(p.addRange(y),p.extend(v.node,v.offset)):(y.setEnd(v.node,v.offset),p.addRange(y))}}}}for(d=[],p=s;p=p.parentNode;)p.nodeType===1&&d.push({element:p,left:p.scrollLeft,top:p.scrollTop});for(typeof s.focus==`function`&&s.focus(),s=0;s<d.length;s++){var b=d[s];b.element.scrollLeft=b.left,b.element.scrollTop=b.top}}sp=!!Rd,zd=Rd=null}finally{G=i,D.p=r,E.T=n}}e.current=t,iu=2}}function zu(){if(iu===2){iu=0;var e=au,t=ou,n=(t.flags&8772)!=0;if(t.subtreeFlags&8772||n){n=E.T,E.T=null;var r=D.p;D.p=2;var i=G;G|=4;try{sl(e,t.alternate,t)}finally{G=i,D.p=r,E.T=n}}iu=3}}function Bu(){if(iu===4||iu===3){iu=0,Pe();var e=au,t=ou,n=su,r=uu;t.subtreeFlags&10256||t.flags&10256?iu=5:(iu=0,ou=au=null,Vu(e,e.pendingLanes));var i=e.pendingLanes;if(i===0&&(ru=null),ft(n),t=t.stateNode,Ge&&typeof Ge.onCommitFiberRoot==`function`)try{Ge.onCommitFiberRoot(We,t,void 0,(t.current.flags&128)==128)}catch{}if(r!==null){t=E.T,i=D.p,D.p=2,E.T=null;try{for(var a=e.onRecoverableError,o=0;o<r.length;o++){var s=r[o];a(s.value,{componentStack:s.stack})}}finally{E.T=t,D.p=i}}su&3&&Hu(),rd(e),i=e.pendingLanes,n&261930&&i&42?e===fu?du++:(du=0,fu=e):du=0,id(0,!1)}}function Vu(e,t){(e.pooledCacheLanes&=t)===0&&(t=e.pooledCache,t!=null&&(e.pooledCache=null,pa(t)))}function Hu(){return Ru(),zu(),Bu(),Uu()}function Uu(){if(iu!==5)return!1;var e=au,t=cu;cu=0;var n=ft(su),r=E.T,a=D.p;try{D.p=32>n?32:n,E.T=null,n=lu,lu=null;var o=au,s=su;if(iu=0,ou=au=null,su=0,G&6)throw Error(i(331));var c=G;if(G|=4,Fl(o.current),Dl(o,o.current,s,n),G=c,id(0,!1),Ge&&typeof Ge.onPostCommitFiberRoot==`function`)try{Ge.onPostCommitFiberRoot(We,o)}catch{}return!0}finally{D.p=a,E.T=r,Vu(e,t)}}function Wu(e,t,n){t=wi(n,t),t=$s(e.stateNode,t,2),e=Ja(e,t,2),e!==null&&(ot(e,2),rd(e))}function Z(e,t,n){if(e.tag===3)Wu(e,e,n);else for(;t!==null;){if(t.tag===3){Wu(t,e,n);break}else if(t.tag===1){var r=t.stateNode;if(typeof t.type.getDerivedStateFromError==`function`||typeof r.componentDidCatch==`function`&&(ru===null||!ru.has(r))){e=wi(n,e),n=ec(2),r=Ja(t,n,2),r!==null&&(tc(n,r,t,e),ot(r,2),rd(r));break}}t=t.return}}function Gu(e,t,n){var r=e.pingCache;if(r===null){r=e.pingCache=new zl;var i=new Set;r.set(t,i)}else i=r.get(t),i===void 0&&(i=new Set,r.set(t,i));i.has(n)||(Ul=!0,i.add(n),e=Ku.bind(null,e,t,n),t.then(e,e))}function Ku(e,t,n){var r=e.pingCache;r!==null&&r.delete(t),e.pingedLanes|=e.suspendedLanes&n,e.warmLanes&=~n,K===e&&(J&n)===n&&(X===4||X===3&&(J&62914560)===J&&300>Fe()-$l?!(G&2)&&Su(e,0):ql|=n,Yl===J&&(Yl=0)),rd(e)}function qu(e,t){t===0&&(t=it()),e=li(e,t),e!==null&&(ot(e,t),rd(e))}function Ju(e){var t=e.memoizedState,n=0;t!==null&&(n=t.retryLane),qu(e,n)}function Yu(e,t){var n=0;switch(e.tag){case 31:case 13:var r=e.stateNode,a=e.memoizedState;a!==null&&(n=a.retryLane);break;case 19:r=e.stateNode;break;case 22:r=e.stateNode._retryCache;break;default:throw Error(i(314))}r!==null&&r.delete(t),qu(e,n)}function Xu(e,t){return je(e,t)}var Zu=null,Qu=null,$u=!1,ed=!1,td=!1,nd=0;function rd(e){e!==Qu&&e.next===null&&(Qu===null?Zu=Qu=e:Qu=Qu.next=e),ed=!0,$u||($u=!0,ud())}function id(e,t){if(!td&&ed){td=!0;do for(var n=!1,r=Zu;r!==null;){if(!t)if(e!==0){var i=r.pendingLanes;if(i===0)var a=0;else{var o=r.suspendedLanes,s=r.pingedLanes;a=(1<<31-qe(42|e)+1)-1,a&=i&~(o&~s),a=a&201326741?a&201326741|1:a?a|2:0}a!==0&&(n=!0,ld(r,a))}else a=J,a=tt(r,r===K?a:0,r.cancelPendingCommit!==null||r.timeoutHandle!==-1),!(a&3)||nt(r,a)||(n=!0,ld(r,a));r=r.next}while(n);td=!1}}function ad(){od()}function od(){ed=$u=!1;var e=0;nd!==0&&Gd()&&(e=nd);for(var t=Fe(),n=null,r=Zu;r!==null;){var i=r.next,a=sd(r,t);a===0?(r.next=null,n===null?Zu=i:n.next=i,i===null&&(Qu=n)):(n=r,(e!==0||a&3)&&(ed=!0)),r=i}iu!==0&&iu!==5||id(e,!1),nd!==0&&(nd=0)}function sd(e,t){for(var n=e.suspendedLanes,r=e.pingedLanes,i=e.expirationTimes,a=e.pendingLanes&-62914561;0<a;){var o=31-qe(a),s=1<<o,c=i[o];c===-1?((s&n)===0||(s&r)!==0)&&(i[o]=rt(s,t)):c<=t&&(e.expiredLanes|=s),a&=~s}if(t=K,n=J,n=tt(e,e===t?n:0,e.cancelPendingCommit!==null||e.timeoutHandle!==-1),r=e.callbackNode,n===0||e===t&&(Y===2||Y===9)||e.cancelPendingCommit!==null)return r!==null&&r!==null&&Me(r),e.callbackNode=null,e.callbackPriority=0;if(!(n&3)||nt(e,n)){if(t=n&-n,t===e.callbackPriority)return t;switch(r!==null&&Me(r),ft(n)){case 2:case 8:n=Re;break;case 32:n=ze;break;case 268435456:n=Ve;break;default:n=ze}return r=cd.bind(null,e),n=je(n,r),e.callbackPriority=t,e.callbackNode=n,t}return r!==null&&r!==null&&Me(r),e.callbackPriority=2,e.callbackNode=null,2}function cd(e,t){if(iu!==0&&iu!==5)return e.callbackNode=null,e.callbackPriority=0,null;var n=e.callbackNode;if(Hu()&&e.callbackNode!==n)return null;var r=J;return r=tt(e,e===K?r:0,e.cancelPendingCommit!==null||e.timeoutHandle!==-1),r===0?null:(gu(e,r,t),sd(e,Fe()),e.callbackNode!=null&&e.callbackNode===n?cd.bind(null,e):null)}function ld(e,t){if(Hu())return null;gu(e,t,!0)}function ud(){Yd(function(){G&6?je(Le,ad):od()})}function dd(){if(nd===0){var e=ga;e===0&&(e=Ze,Ze<<=1,!(Ze&261888)&&(Ze=256)),nd=e}return nd}function fd(e){return e==null||typeof e==`symbol`||typeof e==`boolean`?null:typeof e==`function`?e:ln(``+e)}function pd(e,t){var n=t.ownerDocument.createElement(`input`);return n.name=t.name,n.value=t.value,e.id&&n.setAttribute(`form`,e.id),t.parentNode.insertBefore(n,t),e=new FormData(e),n.parentNode.removeChild(n),e}function md(e,t,n,r,i){if(t===`submit`&&n&&n.stateNode===i){var a=fd((i[_t]||null).action),o=r.submitter;o&&(t=(t=o[_t]||null)?fd(t.formAction):o.getAttribute(`formAction`),t!==null&&(a=t,o=null));var s=new jn(`action`,`action`,null,r,i);e.push({event:s,listeners:[{instance:null,listener:function(){if(r.defaultPrevented){if(nd!==0){var e=o?pd(i,o):new FormData(i);Ts(n,{pending:!0,data:e,method:i.method,action:a},null,e)}}else typeof a==`function`&&(s.preventDefault(),e=o?pd(i,o):new FormData(i),Ts(n,{pending:!0,data:e,method:i.method,action:a},a,e))},currentTarget:i}]})}}for(var hd=0;hd<ei.length;hd++){var gd=ei[hd];ti(gd.toLowerCase(),`on`+(gd[0].toUpperCase()+gd.slice(1)))}ti(Kr,`onAnimationEnd`),ti(qr,`onAnimationIteration`),ti(Jr,`onAnimationStart`),ti(`dblclick`,`onDoubleClick`),ti(`focusin`,`onFocus`),ti(`focusout`,`onBlur`),ti(Yr,`onTransitionRun`),ti(Xr,`onTransitionStart`),ti(Zr,`onTransitionCancel`),ti(Qr,`onTransitionEnd`),Nt(`onMouseEnter`,[`mouseout`,`mouseover`]),Nt(`onMouseLeave`,[`mouseout`,`mouseover`]),Nt(`onPointerEnter`,[`pointerout`,`pointerover`]),Nt(`onPointerLeave`,[`pointerout`,`pointerover`]),Mt(`onChange`,`change click focusin focusout input keydown keyup selectionchange`.split(` `)),Mt(`onSelect`,`focusout contextmenu dragend focusin keydown keyup mousedown mouseup selectionchange`.split(` `)),Mt(`onBeforeInput`,[`compositionend`,`keypress`,`textInput`,`paste`]),Mt(`onCompositionEnd`,`compositionend focusout keydown keypress keyup mousedown`.split(` `)),Mt(`onCompositionStart`,`compositionstart focusout keydown keypress keyup mousedown`.split(` `)),Mt(`onCompositionUpdate`,`compositionupdate focusout keydown keypress keyup mousedown`.split(` `));var _d=`abort canplay canplaythrough durationchange emptied encrypted ended error loadeddata loadedmetadata loadstart pause play playing progress ratechange resize seeked seeking stalled suspend timeupdate volumechange waiting`.split(` `),vd=new Set(`beforetoggle cancel close invalid load scroll scrollend toggle`.split(` `).concat(_d));function yd(e,t){t=(t&4)!=0;for(var n=0;n<e.length;n++){var r=e[n],i=r.event;r=r.listeners;a:{var a=void 0;if(t)for(var o=r.length-1;0<=o;o--){var s=r[o],c=s.instance,l=s.currentTarget;if(s=s.listener,c!==a&&i.isPropagationStopped())break a;a=s,i.currentTarget=l;try{a(i)}catch(e){ni(e)}i.currentTarget=null,a=c}else for(o=0;o<r.length;o++){if(s=r[o],c=s.instance,l=s.currentTarget,s=s.listener,c!==a&&i.isPropagationStopped())break a;a=s,i.currentTarget=l;try{a(i)}catch(e){ni(e)}i.currentTarget=null,a=c}}}}function Q(e,t){var n=t[yt];n===void 0&&(n=t[yt]=new Set);var r=e+`__bubble`;n.has(r)||(Cd(t,e,2,!1),n.add(r))}function bd(e,t,n){var r=0;t&&(r|=4),Cd(n,e,r,t)}var xd=`_reactListening`+Math.random().toString(36).slice(2);function Sd(e){if(!e[xd]){e[xd]=!0,At.forEach(function(t){t!==`selectionchange`&&(vd.has(t)||bd(t,!1,e),bd(t,!0,e))});var t=e.nodeType===9?e:e.ownerDocument;t===null||t[xd]||(t[xd]=!0,bd(`selectionchange`,!1,t))}}function Cd(e,t,n,r){switch(mp(t)){case 2:var i=cp;break;case 8:i=lp;break;default:i=up}n=i.bind(null,t,n,e),i=void 0,!bn||t!==`touchstart`&&t!==`touchmove`&&t!==`wheel`||(i=!0),r?i===void 0?e.addEventListener(t,n,!0):e.addEventListener(t,n,{capture:!0,passive:i}):i===void 0?e.addEventListener(t,n,!1):e.addEventListener(t,n,{passive:i})}function wd(e,t,n,r,i){var a=r;if(!(t&1)&&!(t&2)&&r!==null)a:for(;;){if(r===null)return;var s=r.tag;if(s===3||s===4){var c=r.stateNode.containerInfo;if(c===i)break;if(s===4)for(s=r.return;s!==null;){var l=s.tag;if((l===3||l===4)&&s.stateNode.containerInfo===i)return;s=s.return}for(;c!==null;){if(s=Tt(c),s===null)return;if(l=s.tag,l===5||l===6||l===26||l===27){r=a=s;continue a}c=c.parentNode}}r=r.return}_n(function(){var r=a,i=fn(n),s=[];a:{var c=$r.get(e);if(c!==void 0){var l=jn,u=e;switch(e){case`keypress`:if(En(n)===0)break a;case`keydown`:case`keyup`:l=Yn;break;case`focusin`:u=`focus`,l=Bn;break;case`focusout`:u=`blur`,l=Bn;break;case`beforeblur`:case`afterblur`:l=Bn;break;case`click`:if(n.button===2)break a;case`auxclick`:case`dblclick`:case`mousedown`:case`mousemove`:case`mouseup`:case`mouseout`:case`mouseover`:case`contextmenu`:l=Rn;break;case`drag`:case`dragend`:case`dragenter`:case`dragexit`:case`dragleave`:case`dragover`:case`dragstart`:case`drop`:l=zn;break;case`touchcancel`:case`touchend`:case`touchmove`:case`touchstart`:l=Zn;break;case Kr:case qr:case Jr:l=Vn;break;case Qr:l=Qn;break;case`scroll`:case`scrollend`:l=Nn;break;case`wheel`:l=$n;break;case`copy`:case`cut`:case`paste`:l=Hn;break;case`gotpointercapture`:case`lostpointercapture`:case`pointercancel`:case`pointerdown`:case`pointermove`:case`pointerout`:case`pointerover`:case`pointerup`:l=Xn;break;case`toggle`:case`beforetoggle`:l=k}var d=(t&4)!=0,f=!d&&(e===`scroll`||e===`scrollend`),p=d?c===null?null:c+`Capture`:c;d=[];for(var m=r,h;m!==null;){var g=m;if(h=g.stateNode,g=g.tag,g!==5&&g!==26&&g!==27||h===null||p===null||(g=vn(m,p),g!=null&&d.push(Td(m,g,h))),f)break;m=m.return}0<d.length&&(c=new l(c,u,null,n,i),s.push({event:c,listeners:d}))}}if(!(t&7)){a:{if(c=e===`mouseover`||e===`pointerover`,l=e===`mouseout`||e===`pointerout`,c&&n!==dn&&(u=n.relatedTarget||n.fromElement)&&(Tt(u)||u[vt]))break a;if((l||c)&&(c=i.window===i?i:(c=i.ownerDocument)?c.defaultView||c.parentWindow:window,l?(u=n.relatedTarget||n.toElement,l=r,u=u?Tt(u):null,u!==null&&(f=o(u),d=u.tag,u!==f||d!==5&&d!==27&&d!==6)&&(u=null)):(l=null,u=r),l!==u)){if(d=Rn,g=`onMouseLeave`,p=`onMouseEnter`,m=`mouse`,(e===`pointerout`||e===`pointerover`)&&(d=Xn,g=`onPointerLeave`,p=`onPointerEnter`,m=`pointer`),f=l==null?c:Dt(l),h=u==null?c:Dt(u),c=new d(g,m+`leave`,l,n,i),c.target=f,c.relatedTarget=h,g=null,Tt(i)===r&&(d=new d(p,m+`enter`,u,n,i),d.target=h,d.relatedTarget=f,g=d),f=g,l&&u)b:{for(d=Dd,p=l,m=u,h=0,g=p;g;g=d(g))h++;g=0;for(var _=m;_;_=d(_))g++;for(;0<h-g;)p=d(p),h--;for(;0<g-h;)m=d(m),g--;for(;h--;){if(p===m||m!==null&&p===m.alternate){d=p;break b}p=d(p),m=d(m)}d=null}else d=null;l!==null&&Od(s,c,l,d,!1),u!==null&&f!==null&&Od(s,f,u,d,!0)}}a:{if(c=r?Dt(r):window,l=c.nodeName&&c.nodeName.toLowerCase(),l===`select`||l===`input`&&c.type===`file`)var v=_r;else if(fr(c))if(vr)v=Er;else{v=Tr;var y=wr}else l=c.nodeName,!l||l.toLowerCase()!==`input`||c.type!==`checkbox`&&c.type!==`radio`?r&&on(r.elementType)&&(v=_r):v=M;if(v&&=v(e,r)){pr(s,v,n,i);break a}y&&y(e,c,r),e===`focusout`&&r&&c.type===`number`&&r.memoizedProps.value!=null&&Zt(c,`number`,c.value)}switch(y=r?Dt(r):window,e){case`focusin`:(fr(y)||y.contentEditable===`true`)&&(Ir=y,Lr=r,Rr=null);break;case`focusout`:Rr=Lr=Ir=null;break;case`mousedown`:zr=!0;break;case`contextmenu`:case`mouseup`:case`dragend`:zr=!1,Br(s,n,i);break;case`selectionchange`:if(Fr)break;case`keydown`:case`keyup`:Br(s,n,i)}var b;if(A)b:{switch(e){case`compositionstart`:var x=`onCompositionStart`;break b;case`compositionend`:x=`onCompositionEnd`;break b;case`compositionupdate`:x=`onCompositionUpdate`;break b}x=void 0}else cr?or(e,n)&&(x=`onCompositionEnd`):e===`keydown`&&n.keyCode===229&&(x=`onCompositionStart`);x&&(rr&&n.locale!==`ko`&&(cr||x!==`onCompositionStart`?x===`onCompositionEnd`&&cr&&(b=Tn()):(Sn=i,Cn=`value`in Sn?Sn.value:Sn.textContent,cr=!0)),y=Ed(r,x),0<y.length&&(x=new Un(x,e,null,n,i),s.push({event:x,listeners:y}),b?x.data=b:(b=sr(n),b!==null&&(x.data=b)))),(b=nr?lr(e,n):ur(e,n))&&(x=Ed(r,`onBeforeInput`),0<x.length&&(y=new Un(`onBeforeInput`,`beforeinput`,null,n,i),s.push({event:y,listeners:x}),y.data=b)),md(s,e,r,n,i)}yd(s,t)})}function Td(e,t,n){return{instance:e,listener:t,currentTarget:n}}function Ed(e,t){for(var n=t+`Capture`,r=[];e!==null;){var i=e,a=i.stateNode;if(i=i.tag,i!==5&&i!==26&&i!==27||a===null||(i=vn(e,n),i!=null&&r.unshift(Td(e,i,a)),i=vn(e,t),i!=null&&r.push(Td(e,i,a))),e.tag===3)return r;e=e.return}return[]}function Dd(e){if(e===null)return null;do e=e.return;while(e&&e.tag!==5&&e.tag!==27);return e||null}function Od(e,t,n,r,i){for(var a=t._reactName,o=[];n!==null&&n!==r;){var s=n,c=s.alternate,l=s.stateNode;if(s=s.tag,c!==null&&c===r)break;s!==5&&s!==26&&s!==27||l===null||(c=l,i?(l=vn(n,a),l!=null&&o.unshift(Td(n,l,c))):i||(l=vn(n,a),l!=null&&o.push(Td(n,l,c)))),n=n.return}o.length!==0&&e.push({event:t,listeners:o})}var kd=/\r\n?/g,Ad=/\u0000|\uFFFD/g;function jd(e){return(typeof e==`string`?e:``+e).replace(kd,`
`).replace(Ad,``)}function Md(e,t){return t=jd(t),jd(e)===t}function $(e,t,n,r,a,o){switch(n){case`children`:typeof r==`string`?t===`body`||t===`textarea`&&r===``||tn(e,r):(typeof r==`number`||typeof r==`bigint`)&&t!==`body`&&tn(e,``+r);break;case`className`:zt(e,`class`,r);break;case`tabIndex`:zt(e,`tabindex`,r);break;case`dir`:case`role`:case`viewBox`:case`width`:case`height`:zt(e,n,r);break;case`style`:an(e,r,o);break;case`data`:if(t!==`object`){zt(e,`data`,r);break}case`src`:case`href`:if(r===``&&(t!==`a`||n!==`href`)){e.removeAttribute(n);break}if(r==null||typeof r==`function`||typeof r==`symbol`||typeof r==`boolean`){e.removeAttribute(n);break}r=ln(``+r),e.setAttribute(n,r);break;case`action`:case`formAction`:if(typeof r==`function`){e.setAttribute(n,`javascript:throw new Error('A React form was unexpectedly submitted. If you called form.submit() manually, consider using form.requestSubmit() instead. If you\\'re trying to use event.stopPropagation() in a submit event handler, consider also calling event.preventDefault().')`);break}else typeof o==`function`&&(n===`formAction`?(t!==`input`&&$(e,t,`name`,a.name,a,null),$(e,t,`formEncType`,a.formEncType,a,null),$(e,t,`formMethod`,a.formMethod,a,null),$(e,t,`formTarget`,a.formTarget,a,null)):($(e,t,`encType`,a.encType,a,null),$(e,t,`method`,a.method,a,null),$(e,t,`target`,a.target,a,null)));if(r==null||typeof r==`symbol`||typeof r==`boolean`){e.removeAttribute(n);break}r=ln(``+r),e.setAttribute(n,r);break;case`onClick`:r!=null&&(e.onclick=un);break;case`onScroll`:r!=null&&Q(`scroll`,e);break;case`onScrollEnd`:r!=null&&Q(`scrollend`,e);break;case`dangerouslySetInnerHTML`:if(r!=null){if(typeof r!=`object`||!(`__html`in r))throw Error(i(61));if(n=r.__html,n!=null){if(a.children!=null)throw Error(i(60));e.innerHTML=n}}break;case`multiple`:e.multiple=r&&typeof r!=`function`&&typeof r!=`symbol`;break;case`muted`:e.muted=r&&typeof r!=`function`&&typeof r!=`symbol`;break;case`suppressContentEditableWarning`:case`suppressHydrationWarning`:case`defaultValue`:case`defaultChecked`:case`innerHTML`:case`ref`:break;case`autoFocus`:break;case`xlinkHref`:if(r==null||typeof r==`function`||typeof r==`boolean`||typeof r==`symbol`){e.removeAttribute(`xlink:href`);break}n=ln(``+r),e.setAttributeNS(`http://www.w3.org/1999/xlink`,`xlink:href`,n);break;case`contentEditable`:case`spellCheck`:case`draggable`:case`value`:case`autoReverse`:case`externalResourcesRequired`:case`focusable`:case`preserveAlpha`:r!=null&&typeof r!=`function`&&typeof r!=`symbol`?e.setAttribute(n,``+r):e.removeAttribute(n);break;case`inert`:case`allowFullScreen`:case`async`:case`autoPlay`:case`controls`:case`default`:case`defer`:case`disabled`:case`disablePictureInPicture`:case`disableRemotePlayback`:case`formNoValidate`:case`hidden`:case`loop`:case`noModule`:case`noValidate`:case`open`:case`playsInline`:case`readOnly`:case`required`:case`reversed`:case`scoped`:case`seamless`:case`itemScope`:r&&typeof r!=`function`&&typeof r!=`symbol`?e.setAttribute(n,``):e.removeAttribute(n);break;case`capture`:case`download`:!0===r?e.setAttribute(n,``):!1!==r&&r!=null&&typeof r!=`function`&&typeof r!=`symbol`?e.setAttribute(n,r):e.removeAttribute(n);break;case`cols`:case`rows`:case`size`:case`span`:r!=null&&typeof r!=`function`&&typeof r!=`symbol`&&!isNaN(r)&&1<=r?e.setAttribute(n,r):e.removeAttribute(n);break;case`rowSpan`:case`start`:r==null||typeof r==`function`||typeof r==`symbol`||isNaN(r)?e.removeAttribute(n):e.setAttribute(n,r);break;case`popover`:Q(`beforetoggle`,e),Q(`toggle`,e),Rt(e,`popover`,r);break;case`xlinkActuate`:Bt(e,`http://www.w3.org/1999/xlink`,`xlink:actuate`,r);break;case`xlinkArcrole`:Bt(e,`http://www.w3.org/1999/xlink`,`xlink:arcrole`,r);break;case`xlinkRole`:Bt(e,`http://www.w3.org/1999/xlink`,`xlink:role`,r);break;case`xlinkShow`:Bt(e,`http://www.w3.org/1999/xlink`,`xlink:show`,r);break;case`xlinkTitle`:Bt(e,`http://www.w3.org/1999/xlink`,`xlink:title`,r);break;case`xlinkType`:Bt(e,`http://www.w3.org/1999/xlink`,`xlink:type`,r);break;case`xmlBase`:Bt(e,`http://www.w3.org/XML/1998/namespace`,`xml:base`,r);break;case`xmlLang`:Bt(e,`http://www.w3.org/XML/1998/namespace`,`xml:lang`,r);break;case`xmlSpace`:Bt(e,`http://www.w3.org/XML/1998/namespace`,`xml:space`,r);break;case`is`:Rt(e,`is`,r);break;case`innerText`:case`textContent`:break;default:(!(2<n.length)||n[0]!==`o`&&n[0]!==`O`||n[1]!==`n`&&n[1]!==`N`)&&(n=sn.get(n)||n,Rt(e,n,r))}}function Nd(e,t,n,r,a,o){switch(n){case`style`:an(e,r,o);break;case`dangerouslySetInnerHTML`:if(r!=null){if(typeof r!=`object`||!(`__html`in r))throw Error(i(61));if(n=r.__html,n!=null){if(a.children!=null)throw Error(i(60));e.innerHTML=n}}break;case`children`:typeof r==`string`?tn(e,r):(typeof r==`number`||typeof r==`bigint`)&&tn(e,``+r);break;case`onScroll`:r!=null&&Q(`scroll`,e);break;case`onScrollEnd`:r!=null&&Q(`scrollend`,e);break;case`onClick`:r!=null&&(e.onclick=un);break;case`suppressContentEditableWarning`:case`suppressHydrationWarning`:case`innerHTML`:case`ref`:break;case`innerText`:case`textContent`:break;default:if(!jt.hasOwnProperty(n))a:{if(n[0]===`o`&&n[1]===`n`&&(a=n.endsWith(`Capture`),t=n.slice(2,a?n.length-7:void 0),o=e[_t]||null,o=o==null?null:o[n],typeof o==`function`&&e.removeEventListener(t,o,a),typeof r==`function`)){typeof o!=`function`&&o!==null&&(n in e?e[n]=null:e.hasAttribute(n)&&e.removeAttribute(n)),e.addEventListener(t,r,a);break a}n in e?e[n]=r:!0===r?e.setAttribute(n,``):Rt(e,n,r)}}}function Pd(e,t,n){switch(t){case`div`:case`span`:case`svg`:case`path`:case`a`:case`g`:case`p`:case`li`:break;case`img`:Q(`error`,e),Q(`load`,e);var r=!1,a=!1,o;for(o in n)if(n.hasOwnProperty(o)){var s=n[o];if(s!=null)switch(o){case`src`:r=!0;break;case`srcSet`:a=!0;break;case`children`:case`dangerouslySetInnerHTML`:throw Error(i(137,t));default:$(e,t,o,s,n,null)}}a&&$(e,t,`srcSet`,n.srcSet,n,null),r&&$(e,t,`src`,n.src,n,null);return;case`input`:Q(`invalid`,e);var c=o=s=a=null,l=null,u=null;for(r in n)if(n.hasOwnProperty(r)){var d=n[r];if(d!=null)switch(r){case`name`:a=d;break;case`type`:s=d;break;case`checked`:l=d;break;case`defaultChecked`:u=d;break;case`value`:o=d;break;case`defaultValue`:c=d;break;case`children`:case`dangerouslySetInnerHTML`:if(d!=null)throw Error(i(137,t));break;default:$(e,t,r,d,n,null)}}Xt(e,o,c,l,u,s,a,!1);return;case`select`:for(a in Q(`invalid`,e),r=s=o=null,n)if(n.hasOwnProperty(a)&&(c=n[a],c!=null))switch(a){case`value`:o=c;break;case`defaultValue`:s=c;break;case`multiple`:r=c;default:$(e,t,a,c,n,null)}t=o,n=s,e.multiple=!!r,t==null?n!=null&&Qt(e,!!r,n,!0):Qt(e,!!r,t,!1);return;case`textarea`:for(s in Q(`invalid`,e),o=a=r=null,n)if(n.hasOwnProperty(s)&&(c=n[s],c!=null))switch(s){case`value`:r=c;break;case`defaultValue`:a=c;break;case`children`:o=c;break;case`dangerouslySetInnerHTML`:if(c!=null)throw Error(i(91));break;default:$(e,t,s,c,n,null)}en(e,r,a,o);return;case`option`:for(l in n)if(n.hasOwnProperty(l)&&(r=n[l],r!=null))switch(l){case`selected`:e.selected=r&&typeof r!=`function`&&typeof r!=`symbol`;break;default:$(e,t,l,r,n,null)}return;case`dialog`:Q(`beforetoggle`,e),Q(`toggle`,e),Q(`cancel`,e),Q(`close`,e);break;case`iframe`:case`object`:Q(`load`,e);break;case`video`:case`audio`:for(r=0;r<_d.length;r++)Q(_d[r],e);break;case`image`:Q(`error`,e),Q(`load`,e);break;case`details`:Q(`toggle`,e);break;case`embed`:case`source`:case`link`:Q(`error`,e),Q(`load`,e);case`area`:case`base`:case`br`:case`col`:case`hr`:case`keygen`:case`meta`:case`param`:case`track`:case`wbr`:case`menuitem`:for(u in n)if(n.hasOwnProperty(u)&&(r=n[u],r!=null))switch(u){case`children`:case`dangerouslySetInnerHTML`:throw Error(i(137,t));default:$(e,t,u,r,n,null)}return;default:if(on(t)){for(d in n)n.hasOwnProperty(d)&&(r=n[d],r!==void 0&&Nd(e,t,d,r,n,void 0));return}}for(c in n)n.hasOwnProperty(c)&&(r=n[c],r!=null&&$(e,t,c,r,n,null))}function Fd(e,t,n,r){switch(t){case`div`:case`span`:case`svg`:case`path`:case`a`:case`g`:case`p`:case`li`:break;case`input`:var a=null,o=null,s=null,c=null,l=null,u=null,d=null;for(m in n){var f=n[m];if(n.hasOwnProperty(m)&&f!=null)switch(m){case`checked`:break;case`value`:break;case`defaultValue`:l=f;default:r.hasOwnProperty(m)||$(e,t,m,null,r,f)}}for(var p in r){var m=r[p];if(f=n[p],r.hasOwnProperty(p)&&(m!=null||f!=null))switch(p){case`type`:o=m;break;case`name`:a=m;break;case`checked`:u=m;break;case`defaultChecked`:d=m;break;case`value`:s=m;break;case`defaultValue`:c=m;break;case`children`:case`dangerouslySetInnerHTML`:if(m!=null)throw Error(i(137,t));break;default:m!==f&&$(e,t,p,m,r,f)}}Yt(e,s,c,l,u,d,o,a);return;case`select`:for(o in m=s=c=p=null,n)if(l=n[o],n.hasOwnProperty(o)&&l!=null)switch(o){case`value`:break;case`multiple`:m=l;default:r.hasOwnProperty(o)||$(e,t,o,null,r,l)}for(a in r)if(o=r[a],l=n[a],r.hasOwnProperty(a)&&(o!=null||l!=null))switch(a){case`value`:p=o;break;case`defaultValue`:c=o;break;case`multiple`:s=o;default:o!==l&&$(e,t,a,o,r,l)}t=c,n=s,r=m,p==null?!!r!=!!n&&(t==null?Qt(e,!!n,n?[]:``,!1):Qt(e,!!n,t,!0)):Qt(e,!!n,p,!1);return;case`textarea`:for(c in m=p=null,n)if(a=n[c],n.hasOwnProperty(c)&&a!=null&&!r.hasOwnProperty(c))switch(c){case`value`:break;case`children`:break;default:$(e,t,c,null,r,a)}for(s in r)if(a=r[s],o=n[s],r.hasOwnProperty(s)&&(a!=null||o!=null))switch(s){case`value`:p=a;break;case`defaultValue`:m=a;break;case`children`:break;case`dangerouslySetInnerHTML`:if(a!=null)throw Error(i(91));break;default:a!==o&&$(e,t,s,a,r,o)}$t(e,p,m);return;case`option`:for(var h in n)if(p=n[h],n.hasOwnProperty(h)&&p!=null&&!r.hasOwnProperty(h))switch(h){case`selected`:e.selected=!1;break;default:$(e,t,h,null,r,p)}for(l in r)if(p=r[l],m=n[l],r.hasOwnProperty(l)&&p!==m&&(p!=null||m!=null))switch(l){case`selected`:e.selected=p&&typeof p!=`function`&&typeof p!=`symbol`;break;default:$(e,t,l,p,r,m)}return;case`img`:case`link`:case`area`:case`base`:case`br`:case`col`:case`embed`:case`hr`:case`keygen`:case`meta`:case`param`:case`source`:case`track`:case`wbr`:case`menuitem`:for(var g in n)p=n[g],n.hasOwnProperty(g)&&p!=null&&!r.hasOwnProperty(g)&&$(e,t,g,null,r,p);for(u in r)if(p=r[u],m=n[u],r.hasOwnProperty(u)&&p!==m&&(p!=null||m!=null))switch(u){case`children`:case`dangerouslySetInnerHTML`:if(p!=null)throw Error(i(137,t));break;default:$(e,t,u,p,r,m)}return;default:if(on(t)){for(var _ in n)p=n[_],n.hasOwnProperty(_)&&p!==void 0&&!r.hasOwnProperty(_)&&Nd(e,t,_,void 0,r,p);for(d in r)p=r[d],m=n[d],!r.hasOwnProperty(d)||p===m||p===void 0&&m===void 0||Nd(e,t,d,p,r,m);return}}for(var v in n)p=n[v],n.hasOwnProperty(v)&&p!=null&&!r.hasOwnProperty(v)&&$(e,t,v,null,r,p);for(f in r)p=r[f],m=n[f],!r.hasOwnProperty(f)||p===m||p==null&&m==null||$(e,t,f,p,r,m)}function Id(e){switch(e){case`css`:case`script`:case`font`:case`img`:case`image`:case`input`:case`link`:return!0;default:return!1}}function Ld(){if(typeof performance.getEntriesByType==`function`){for(var e=0,t=0,n=performance.getEntriesByType(`resource`),r=0;r<n.length;r++){var i=n[r],a=i.transferSize,o=i.initiatorType,s=i.duration;if(a&&s&&Id(o)){for(o=0,s=i.responseEnd,r+=1;r<n.length;r++){var c=n[r],l=c.startTime;if(l>s)break;var u=c.transferSize,d=c.initiatorType;u&&Id(d)&&(c=c.responseEnd,o+=u*(c<s?1:(s-l)/(c-l)))}if(--r,t+=8*(a+o)/(i.duration/1e3),e++,10<e)break}}if(0<e)return t/e/1e6}return navigator.connection&&(e=navigator.connection.downlink,typeof e==`number`)?e:5}var Rd=null,zd=null;function Bd(e){return e.nodeType===9?e:e.ownerDocument}function Vd(e){switch(e){case`http://www.w3.org/2000/svg`:return 1;case`http://www.w3.org/1998/Math/MathML`:return 2;default:return 0}}function Hd(e,t){if(e===0)switch(t){case`svg`:return 1;case`math`:return 2;default:return 0}return e===1&&t===`foreignObject`?0:e}function Ud(e,t){return e===`textarea`||e===`noscript`||typeof t.children==`string`||typeof t.children==`number`||typeof t.children==`bigint`||typeof t.dangerouslySetInnerHTML==`object`&&t.dangerouslySetInnerHTML!==null&&t.dangerouslySetInnerHTML.__html!=null}var Wd=null;function Gd(){var e=window.event;return e&&e.type===`popstate`?e===Wd?!1:(Wd=e,!0):(Wd=null,!1)}var Kd=typeof setTimeout==`function`?setTimeout:void 0,qd=typeof clearTimeout==`function`?clearTimeout:void 0,Jd=typeof Promise==`function`?Promise:void 0,Yd=typeof queueMicrotask==`function`?queueMicrotask:Jd===void 0?Kd:function(e){return Jd.resolve(null).then(e).catch(Xd)};function Xd(e){setTimeout(function(){throw e})}function Zd(e){return e===`head`}function Qd(e,t){var n=t,r=0;do{var i=n.nextSibling;if(e.removeChild(n),i&&i.nodeType===8)if(n=i.data,n===`/$`||n===`/&`){if(r===0){e.removeChild(i),Np(t);return}r--}else if(n===`$`||n===`$?`||n===`$~`||n===`$!`||n===`&`)r++;else if(n===`html`)pf(e.ownerDocument.documentElement);else if(n===`head`){n=e.ownerDocument.head,pf(n);for(var a=n.firstChild;a;){var o=a.nextSibling,s=a.nodeName;a[Ct]||s===`SCRIPT`||s===`STYLE`||s===`LINK`&&a.rel.toLowerCase()===`stylesheet`||n.removeChild(a),a=o}}else n===`body`&&pf(e.ownerDocument.body);n=i}while(n);Np(t)}function $d(e,t){var n=e;e=0;do{var r=n.nextSibling;if(n.nodeType===1?t?(n._stashedDisplay=n.style.display,n.style.display=`none`):(n.style.display=n._stashedDisplay||``,n.getAttribute(`style`)===``&&n.removeAttribute(`style`)):n.nodeType===3&&(t?(n._stashedText=n.nodeValue,n.nodeValue=``):n.nodeValue=n._stashedText||``),r&&r.nodeType===8)if(n=r.data,n===`/$`){if(e===0)break;e--}else n!==`$`&&n!==`$?`&&n!==`$~`&&n!==`$!`||e++;n=r}while(n)}function ef(e){var t=e.firstChild;for(t&&t.nodeType===10&&(t=t.nextSibling);t;){var n=t;switch(t=t.nextSibling,n.nodeName){case`HTML`:case`HEAD`:case`BODY`:ef(n),wt(n);continue;case`SCRIPT`:case`STYLE`:continue;case`LINK`:if(n.rel.toLowerCase()===`stylesheet`)continue}e.removeChild(n)}}function tf(e,t,n,r){for(;e.nodeType===1;){var i=n;if(e.nodeName.toLowerCase()!==t.toLowerCase()){if(!r&&(e.nodeName!==`INPUT`||e.type!==`hidden`))break}else if(!r)if(t===`input`&&e.type===`hidden`){var a=i.name==null?null:``+i.name;if(i.type===`hidden`&&e.getAttribute(`name`)===a)return e}else return e;else if(!e[Ct])switch(t){case`meta`:if(!e.hasAttribute(`itemprop`))break;return e;case`link`:if(a=e.getAttribute(`rel`),a===`stylesheet`&&e.hasAttribute(`data-precedence`)||a!==i.rel||e.getAttribute(`href`)!==(i.href==null||i.href===``?null:i.href)||e.getAttribute(`crossorigin`)!==(i.crossOrigin==null?null:i.crossOrigin)||e.getAttribute(`title`)!==(i.title==null?null:i.title))break;return e;case`style`:if(e.hasAttribute(`data-precedence`))break;return e;case`script`:if(a=e.getAttribute(`src`),(a!==(i.src==null?null:i.src)||e.getAttribute(`type`)!==(i.type==null?null:i.type)||e.getAttribute(`crossorigin`)!==(i.crossOrigin==null?null:i.crossOrigin))&&a&&e.hasAttribute(`async`)&&!e.hasAttribute(`itemprop`))break;return e;default:return e}if(e=cf(e.nextSibling),e===null)break}return null}function nf(e,t,n){if(t===``)return null;for(;e.nodeType!==3;)if((e.nodeType!==1||e.nodeName!==`INPUT`||e.type!==`hidden`)&&!n||(e=cf(e.nextSibling),e===null))return null;return e}function rf(e,t){for(;e.nodeType!==8;)if((e.nodeType!==1||e.nodeName!==`INPUT`||e.type!==`hidden`)&&!t||(e=cf(e.nextSibling),e===null))return null;return e}function af(e){return e.data===`$?`||e.data===`$~`}function of(e){return e.data===`$!`||e.data===`$?`&&e.ownerDocument.readyState!==`loading`}function sf(e,t){var n=e.ownerDocument;if(e.data===`$~`)e._reactRetry=t;else if(e.data!==`$?`||n.readyState!==`loading`)t();else{var r=function(){t(),n.removeEventListener(`DOMContentLoaded`,r)};n.addEventListener(`DOMContentLoaded`,r),e._reactRetry=r}}function cf(e){for(;e!=null;e=e.nextSibling){var t=e.nodeType;if(t===1||t===3)break;if(t===8){if(t=e.data,t===`$`||t===`$!`||t===`$?`||t===`$~`||t===`&`||t===`F!`||t===`F`)break;if(t===`/$`||t===`/&`)return null}}return e}var lf=null;function uf(e){e=e.nextSibling;for(var t=0;e;){if(e.nodeType===8){var n=e.data;if(n===`/$`||n===`/&`){if(t===0)return cf(e.nextSibling);t--}else n!==`$`&&n!==`$!`&&n!==`$?`&&n!==`$~`&&n!==`&`||t++}e=e.nextSibling}return null}function df(e){e=e.previousSibling;for(var t=0;e;){if(e.nodeType===8){var n=e.data;if(n===`$`||n===`$!`||n===`$?`||n===`$~`||n===`&`){if(t===0)return e;t--}else n!==`/$`&&n!==`/&`||t++}e=e.previousSibling}return null}function ff(e,t,n){switch(t=Bd(n),e){case`html`:if(e=t.documentElement,!e)throw Error(i(452));return e;case`head`:if(e=t.head,!e)throw Error(i(453));return e;case`body`:if(e=t.body,!e)throw Error(i(454));return e;default:throw Error(i(451))}}function pf(e){for(var t=e.attributes;t.length;)e.removeAttributeNode(t[0]);wt(e)}var mf=new Map,hf=new Set;function gf(e){return typeof e.getRootNode==`function`?e.getRootNode():e.nodeType===9?e:e.ownerDocument}var _f=D.d;D.d={f:vf,r:yf,D:Sf,C:Cf,L:wf,m:Tf,X:Df,S:Ef,M:Of};function vf(){var e=_f.f(),t=bu();return e||t}function yf(e){var t=Et(e);t!==null&&t.tag===5&&t.type===`form`?Ds(t):_f.r(e)}var bf=typeof document>`u`?null:document;function xf(e,t,n){var r=bf;if(r&&typeof t==`string`&&t){var i=Jt(t);i=`link[rel="`+e+`"][href="`+i+`"]`,typeof n==`string`&&(i+=`[crossorigin="`+n+`"]`),hf.has(i)||(hf.add(i),e={rel:e,crossOrigin:n,href:t},r.querySelector(i)===null&&(t=r.createElement(`link`),Pd(t,`link`,e),kt(t),r.head.appendChild(t)))}}function Sf(e){_f.D(e),xf(`dns-prefetch`,e,null)}function Cf(e,t){_f.C(e,t),xf(`preconnect`,e,t)}function wf(e,t,n){_f.L(e,t,n);var r=bf;if(r&&e&&t){var i=`link[rel="preload"][as="`+Jt(t)+`"]`;t===`image`&&n&&n.imageSrcSet?(i+=`[imagesrcset="`+Jt(n.imageSrcSet)+`"]`,typeof n.imageSizes==`string`&&(i+=`[imagesizes="`+Jt(n.imageSizes)+`"]`)):i+=`[href="`+Jt(e)+`"]`;var a=i;switch(t){case`style`:a=Af(e);break;case`script`:a=Pf(e)}mf.has(a)||(e=h({rel:`preload`,href:t===`image`&&n&&n.imageSrcSet?void 0:e,as:t},n),mf.set(a,e),r.querySelector(i)!==null||t===`style`&&r.querySelector(jf(a))||t===`script`&&r.querySelector(Ff(a))||(t=r.createElement(`link`),Pd(t,`link`,e),kt(t),r.head.appendChild(t)))}}function Tf(e,t){_f.m(e,t);var n=bf;if(n&&e){var r=t&&typeof t.as==`string`?t.as:`script`,i=`link[rel="modulepreload"][as="`+Jt(r)+`"][href="`+Jt(e)+`"]`,a=i;switch(r){case`audioworklet`:case`paintworklet`:case`serviceworker`:case`sharedworker`:case`worker`:case`script`:a=Pf(e)}if(!mf.has(a)&&(e=h({rel:`modulepreload`,href:e},t),mf.set(a,e),n.querySelector(i)===null)){switch(r){case`audioworklet`:case`paintworklet`:case`serviceworker`:case`sharedworker`:case`worker`:case`script`:if(n.querySelector(Ff(a)))return}r=n.createElement(`link`),Pd(r,`link`,e),kt(r),n.head.appendChild(r)}}}function Ef(e,t,n){_f.S(e,t,n);var r=bf;if(r&&e){var i=Ot(r).hoistableStyles,a=Af(e);t||=`default`;var o=i.get(a);if(!o){var s={loading:0,preload:null};if(o=r.querySelector(jf(a)))s.loading=5;else{e=h({rel:`stylesheet`,href:e,"data-precedence":t},n),(n=mf.get(a))&&Rf(e,n);var c=o=r.createElement(`link`);kt(c),Pd(c,`link`,e),c._p=new Promise(function(e,t){c.onload=e,c.onerror=t}),c.addEventListener(`load`,function(){s.loading|=1}),c.addEventListener(`error`,function(){s.loading|=2}),s.loading|=4,Lf(o,t,r)}o={type:`stylesheet`,instance:o,count:1,state:s},i.set(a,o)}}}function Df(e,t){_f.X(e,t);var n=bf;if(n&&e){var r=Ot(n).hoistableScripts,i=Pf(e),a=r.get(i);a||(a=n.querySelector(Ff(i)),a||(e=h({src:e,async:!0},t),(t=mf.get(i))&&zf(e,t),a=n.createElement(`script`),kt(a),Pd(a,`link`,e),n.head.appendChild(a)),a={type:`script`,instance:a,count:1,state:null},r.set(i,a))}}function Of(e,t){_f.M(e,t);var n=bf;if(n&&e){var r=Ot(n).hoistableScripts,i=Pf(e),a=r.get(i);a||(a=n.querySelector(Ff(i)),a||(e=h({src:e,async:!0,type:`module`},t),(t=mf.get(i))&&zf(e,t),a=n.createElement(`script`),kt(a),Pd(a,`link`,e),n.head.appendChild(a)),a={type:`script`,instance:a,count:1,state:null},r.set(i,a))}}function kf(e,t,n,r){var a=(a=_e.current)?gf(a):null;if(!a)throw Error(i(446));switch(e){case`meta`:case`title`:return null;case`style`:return typeof n.precedence==`string`&&typeof n.href==`string`?(t=Af(n.href),n=Ot(a).hoistableStyles,r=n.get(t),r||(r={type:`style`,instance:null,count:0,state:null},n.set(t,r)),r):{type:`void`,instance:null,count:0,state:null};case`link`:if(n.rel===`stylesheet`&&typeof n.href==`string`&&typeof n.precedence==`string`){e=Af(n.href);var o=Ot(a).hoistableStyles,s=o.get(e);if(s||(a=a.ownerDocument||a,s={type:`stylesheet`,instance:null,count:0,state:{loading:0,preload:null}},o.set(e,s),(o=a.querySelector(jf(e)))&&!o._p&&(s.instance=o,s.state.loading=5),mf.has(e)||(n={rel:`preload`,as:`style`,href:n.href,crossOrigin:n.crossOrigin,integrity:n.integrity,media:n.media,hrefLang:n.hrefLang,referrerPolicy:n.referrerPolicy},mf.set(e,n),o||Nf(a,e,n,s.state))),t&&r===null)throw Error(i(528,``));return s}if(t&&r!==null)throw Error(i(529,``));return null;case`script`:return t=n.async,n=n.src,typeof n==`string`&&t&&typeof t!=`function`&&typeof t!=`symbol`?(t=Pf(n),n=Ot(a).hoistableScripts,r=n.get(t),r||(r={type:`script`,instance:null,count:0,state:null},n.set(t,r)),r):{type:`void`,instance:null,count:0,state:null};default:throw Error(i(444,e))}}function Af(e){return`href="`+Jt(e)+`"`}function jf(e){return`link[rel="stylesheet"][`+e+`]`}function Mf(e){return h({},e,{"data-precedence":e.precedence,precedence:null})}function Nf(e,t,n,r){e.querySelector(`link[rel="preload"][as="style"][`+t+`]`)?r.loading=1:(t=e.createElement(`link`),r.preload=t,t.addEventListener(`load`,function(){return r.loading|=1}),t.addEventListener(`error`,function(){return r.loading|=2}),Pd(t,`link`,n),kt(t),e.head.appendChild(t))}function Pf(e){return`[src="`+Jt(e)+`"]`}function Ff(e){return`script[async]`+e}function If(e,t,n){if(t.count++,t.instance===null)switch(t.type){case`style`:var r=e.querySelector(`style[data-href~="`+Jt(n.href)+`"]`);if(r)return t.instance=r,kt(r),r;var a=h({},n,{"data-href":n.href,"data-precedence":n.precedence,href:null,precedence:null});return r=(e.ownerDocument||e).createElement(`style`),kt(r),Pd(r,`style`,a),Lf(r,n.precedence,e),t.instance=r;case`stylesheet`:a=Af(n.href);var o=e.querySelector(jf(a));if(o)return t.state.loading|=4,t.instance=o,kt(o),o;r=Mf(n),(a=mf.get(a))&&Rf(r,a),o=(e.ownerDocument||e).createElement(`link`),kt(o);var s=o;return s._p=new Promise(function(e,t){s.onload=e,s.onerror=t}),Pd(o,`link`,r),t.state.loading|=4,Lf(o,n.precedence,e),t.instance=o;case`script`:return o=Pf(n.src),(a=e.querySelector(Ff(o)))?(t.instance=a,kt(a),a):(r=n,(a=mf.get(o))&&(r=h({},n),zf(r,a)),e=e.ownerDocument||e,a=e.createElement(`script`),kt(a),Pd(a,`link`,r),e.head.appendChild(a),t.instance=a);case`void`:return null;default:throw Error(i(443,t.type))}else t.type===`stylesheet`&&!(t.state.loading&4)&&(r=t.instance,t.state.loading|=4,Lf(r,n.precedence,e));return t.instance}function Lf(e,t,n){for(var r=n.querySelectorAll(`link[rel="stylesheet"][data-precedence],style[data-precedence]`),i=r.length?r[r.length-1]:null,a=i,o=0;o<r.length;o++){var s=r[o];if(s.dataset.precedence===t)a=s;else if(a!==i)break}a?a.parentNode.insertBefore(e,a.nextSibling):(t=n.nodeType===9?n.head:n,t.insertBefore(e,t.firstChild))}function Rf(e,t){e.crossOrigin??=t.crossOrigin,e.referrerPolicy??=t.referrerPolicy,e.title??=t.title}function zf(e,t){e.crossOrigin??=t.crossOrigin,e.referrerPolicy??=t.referrerPolicy,e.integrity??=t.integrity}var Bf=null;function Vf(e,t,n){if(Bf===null){var r=new Map,i=Bf=new Map;i.set(n,r)}else i=Bf,r=i.get(n),r||(r=new Map,i.set(n,r));if(r.has(e))return r;for(r.set(e,null),n=n.getElementsByTagName(e),i=0;i<n.length;i++){var a=n[i];if(!(a[Ct]||a[gt]||e===`link`&&a.getAttribute(`rel`)===`stylesheet`)&&a.namespaceURI!==`http://www.w3.org/2000/svg`){var o=a.getAttribute(t)||``;o=e+o;var s=r.get(o);s?s.push(a):r.set(o,[a])}}return r}function Hf(e,t,n){e=e.ownerDocument||e,e.head.insertBefore(n,t===`title`?e.querySelector(`head > title`):null)}function Uf(e,t,n){if(n===1||t.itemProp!=null)return!1;switch(e){case`meta`:case`title`:return!0;case`style`:if(typeof t.precedence!=`string`||typeof t.href!=`string`||t.href===``)break;return!0;case`link`:if(typeof t.rel!=`string`||typeof t.href!=`string`||t.href===``||t.onLoad||t.onError)break;switch(t.rel){case`stylesheet`:return e=t.disabled,typeof t.precedence==`string`&&e==null;default:return!0}case`script`:if(t.async&&typeof t.async!=`function`&&typeof t.async!=`symbol`&&!t.onLoad&&!t.onError&&t.src&&typeof t.src==`string`)return!0}return!1}function Wf(e){return!(e.type===`stylesheet`&&!(e.state.loading&3))}function Gf(e,t,n,r){if(n.type===`stylesheet`&&(typeof r.media!=`string`||!1!==matchMedia(r.media).matches)&&!(n.state.loading&4)){if(n.instance===null){var i=Af(r.href),a=t.querySelector(jf(i));if(a){t=a._p,typeof t==`object`&&t&&typeof t.then==`function`&&(e.count++,e=Jf.bind(e),t.then(e,e)),n.state.loading|=4,n.instance=a,kt(a);return}a=t.ownerDocument||t,r=Mf(r),(i=mf.get(i))&&Rf(r,i),a=a.createElement(`link`),kt(a);var o=a;o._p=new Promise(function(e,t){o.onload=e,o.onerror=t}),Pd(a,`link`,r),n.instance=a}e.stylesheets===null&&(e.stylesheets=new Map),e.stylesheets.set(n,t),(t=n.state.preload)&&!(n.state.loading&3)&&(e.count++,n=Jf.bind(e),t.addEventListener(`load`,n),t.addEventListener(`error`,n))}}var Kf=0;function qf(e,t){return e.stylesheets&&e.count===0&&Xf(e,e.stylesheets),0<e.count||0<e.imgCount?function(n){var r=setTimeout(function(){if(e.stylesheets&&Xf(e,e.stylesheets),e.unsuspend){var t=e.unsuspend;e.unsuspend=null,t()}},6e4+t);0<e.imgBytes&&Kf===0&&(Kf=62500*Ld());var i=setTimeout(function(){if(e.waitingForImages=!1,e.count===0&&(e.stylesheets&&Xf(e,e.stylesheets),e.unsuspend)){var t=e.unsuspend;e.unsuspend=null,t()}},(e.imgBytes>Kf?50:800)+t);return e.unsuspend=n,function(){e.unsuspend=null,clearTimeout(r),clearTimeout(i)}}:null}function Jf(){if(this.count--,this.count===0&&(this.imgCount===0||!this.waitingForImages)){if(this.stylesheets)Xf(this,this.stylesheets);else if(this.unsuspend){var e=this.unsuspend;this.unsuspend=null,e()}}}var Yf=null;function Xf(e,t){e.stylesheets=null,e.unsuspend!==null&&(e.count++,Yf=new Map,t.forEach(Zf,e),Yf=null,Jf.call(e))}function Zf(e,t){if(!(t.state.loading&4)){var n=Yf.get(e);if(n)var r=n.get(null);else{n=new Map,Yf.set(e,n);for(var i=e.querySelectorAll(`link[data-precedence],style[data-precedence]`),a=0;a<i.length;a++){var o=i[a];(o.nodeName===`LINK`||o.getAttribute(`media`)!==`not all`)&&(n.set(o.dataset.precedence,o),r=o)}r&&n.set(null,r)}i=t.instance,o=i.getAttribute(`data-precedence`),a=n.get(o)||r,a===r&&n.set(null,i),n.set(o,i),this.count++,r=Jf.bind(this),i.addEventListener(`load`,r),i.addEventListener(`error`,r),a?a.parentNode.insertBefore(i,a.nextSibling):(e=e.nodeType===9?e.head:e,e.insertBefore(i,e.firstChild)),t.state.loading|=4}}var Qf={$$typeof:C,Provider:null,Consumer:null,_currentValue:ue,_currentValue2:ue,_threadCount:0};function $f(e,t,n,r,i,a,o,s,c){this.tag=1,this.containerInfo=e,this.pingCache=this.current=this.pendingChildren=null,this.timeoutHandle=-1,this.callbackNode=this.next=this.pendingContext=this.context=this.cancelPendingCommit=null,this.callbackPriority=0,this.expirationTimes=at(-1),this.entangledLanes=this.shellSuspendCounter=this.errorRecoveryDisabledLanes=this.expiredLanes=this.warmLanes=this.pingedLanes=this.suspendedLanes=this.pendingLanes=0,this.entanglements=at(0),this.hiddenUpdates=at(null),this.identifierPrefix=r,this.onUncaughtError=i,this.onCaughtError=a,this.onRecoverableError=o,this.pooledCache=null,this.pooledCacheLanes=0,this.formState=c,this.incompleteTransitions=new Map}function ep(e,t,n,r,i,a,o,s,c,l,u,d){return e=new $f(e,t,n,o,c,l,u,d,s),t=1,!0===a&&(t|=24),a=mi(3,null,null,t),e.current=a,a.stateNode=e,t=fa(),t.refCount++,e.pooledCache=t,t.refCount++,a.memoizedState={element:r,isDehydrated:n,cache:t},Ga(a),e}function tp(e){return e?(e=fi,e):fi}function np(e,t,n,r,i,a){i=tp(i),r.context===null?r.context=i:r.pendingContext=i,r=qa(t),r.payload={element:n},a=a===void 0?null:a,a!==null&&(r.callback=a),n=Ja(e,r,t),n!==null&&(hu(n,e,t),Ya(n,e,t))}function rp(e,t){if(e=e.memoizedState,e!==null&&e.dehydrated!==null){var n=e.retryLane;e.retryLane=n!==0&&n<t?n:t}}function ip(e,t){rp(e,t),(e=e.alternate)&&rp(e,t)}function ap(e){if(e.tag===13||e.tag===31){var t=li(e,67108864);t!==null&&hu(t,e,67108864),ip(e,67108864)}}function op(e){if(e.tag===13||e.tag===31){var t=pu();t=dt(t);var n=li(e,t);n!==null&&hu(n,e,t),ip(e,t)}}var sp=!0;function cp(e,t,n,r){var i=E.T;E.T=null;var a=D.p;try{D.p=2,up(e,t,n,r)}finally{D.p=a,E.T=i}}function lp(e,t,n,r){var i=E.T;E.T=null;var a=D.p;try{D.p=8,up(e,t,n,r)}finally{D.p=a,E.T=i}}function up(e,t,n,r){if(sp){var i=dp(r);if(i===null)wd(e,t,r,fp,n),Cp(e,r);else if(Tp(i,e,t,n,r))r.stopPropagation();else if(Cp(e,r),t&4&&-1<Sp.indexOf(e)){for(;i!==null;){var a=Et(i);if(a!==null)switch(a.tag){case 3:if(a=a.stateNode,a.current.memoizedState.isDehydrated){var o=et(a.pendingLanes);if(o!==0){var s=a;for(s.pendingLanes|=2,s.entangledLanes|=2;o;){var c=1<<31-qe(o);s.entanglements[1]|=c,o&=~c}rd(a),!(G&6)&&(tu=Fe()+500,id(0,!1))}}break;case 31:case 13:s=li(a,2),s!==null&&hu(s,a,2),bu(),ip(a,2)}if(a=dp(r),a===null&&wd(e,t,r,fp,n),a===i)break;i=a}i!==null&&r.stopPropagation()}else wd(e,t,r,null,n)}}function dp(e){return e=fn(e),pp(e)}var fp=null;function pp(e){if(fp=null,e=Tt(e),e!==null){var t=o(e);if(t===null)e=null;else{var n=t.tag;if(n===13){if(e=s(t),e!==null)return e;e=null}else if(n===31){if(e=c(t),e!==null)return e;e=null}else if(n===3){if(t.stateNode.current.memoizedState.isDehydrated)return t.tag===3?t.stateNode.containerInfo:null;e=null}else t!==e&&(e=null)}}return fp=e,null}function mp(e){switch(e){case`beforetoggle`:case`cancel`:case`click`:case`close`:case`contextmenu`:case`copy`:case`cut`:case`auxclick`:case`dblclick`:case`dragend`:case`dragstart`:case`drop`:case`focusin`:case`focusout`:case`input`:case`invalid`:case`keydown`:case`keypress`:case`keyup`:case`mousedown`:case`mouseup`:case`paste`:case`pause`:case`play`:case`pointercancel`:case`pointerdown`:case`pointerup`:case`ratechange`:case`reset`:case`resize`:case`seeked`:case`submit`:case`toggle`:case`touchcancel`:case`touchend`:case`touchstart`:case`volumechange`:case`change`:case`selectionchange`:case`textInput`:case`compositionstart`:case`compositionend`:case`compositionupdate`:case`beforeblur`:case`afterblur`:case`beforeinput`:case`blur`:case`fullscreenchange`:case`focus`:case`hashchange`:case`popstate`:case`select`:case`selectstart`:return 2;case`drag`:case`dragenter`:case`dragexit`:case`dragleave`:case`dragover`:case`mousemove`:case`mouseout`:case`mouseover`:case`pointermove`:case`pointerout`:case`pointerover`:case`scroll`:case`touchmove`:case`wheel`:case`mouseenter`:case`mouseleave`:case`pointerenter`:case`pointerleave`:return 8;case`message`:switch(Ie()){case Le:return 2;case Re:return 8;case ze:case Be:return 32;case Ve:return 268435456;default:return 32}default:return 32}}var hp=!1,gp=null,_p=null,vp=null,yp=new Map,bp=new Map,xp=[],Sp=`mousedown mouseup touchcancel touchend touchstart auxclick dblclick pointercancel pointerdown pointerup dragend dragstart drop compositionend compositionstart keydown keypress keyup input textInput copy cut paste click change contextmenu reset`.split(` `);function Cp(e,t){switch(e){case`focusin`:case`focusout`:gp=null;break;case`dragenter`:case`dragleave`:_p=null;break;case`mouseover`:case`mouseout`:vp=null;break;case`pointerover`:case`pointerout`:yp.delete(t.pointerId);break;case`gotpointercapture`:case`lostpointercapture`:bp.delete(t.pointerId)}}function wp(e,t,n,r,i,a){return e===null||e.nativeEvent!==a?(e={blockedOn:t,domEventName:n,eventSystemFlags:r,nativeEvent:a,targetContainers:[i]},t!==null&&(t=Et(t),t!==null&&ap(t)),e):(e.eventSystemFlags|=r,t=e.targetContainers,i!==null&&t.indexOf(i)===-1&&t.push(i),e)}function Tp(e,t,n,r,i){switch(t){case`focusin`:return gp=wp(gp,e,t,n,r,i),!0;case`dragenter`:return _p=wp(_p,e,t,n,r,i),!0;case`mouseover`:return vp=wp(vp,e,t,n,r,i),!0;case`pointerover`:var a=i.pointerId;return yp.set(a,wp(yp.get(a)||null,e,t,n,r,i)),!0;case`gotpointercapture`:return a=i.pointerId,bp.set(a,wp(bp.get(a)||null,e,t,n,r,i)),!0}return!1}function Ep(e){var t=Tt(e.target);if(t!==null){var n=o(t);if(n!==null){if(t=n.tag,t===13){if(t=s(n),t!==null){e.blockedOn=t,mt(e.priority,function(){op(n)});return}}else if(t===31){if(t=c(n),t!==null){e.blockedOn=t,mt(e.priority,function(){op(n)});return}}else if(t===3&&n.stateNode.current.memoizedState.isDehydrated){e.blockedOn=n.tag===3?n.stateNode.containerInfo:null;return}}}e.blockedOn=null}function Dp(e){if(e.blockedOn!==null)return!1;for(var t=e.targetContainers;0<t.length;){var n=dp(e.nativeEvent);if(n===null){n=e.nativeEvent;var r=new n.constructor(n.type,n);dn=r,n.target.dispatchEvent(r),dn=null}else return t=Et(n),t!==null&&ap(t),e.blockedOn=n,!1;t.shift()}return!0}function Op(e,t,n){Dp(e)&&n.delete(t)}function kp(){hp=!1,gp!==null&&Dp(gp)&&(gp=null),_p!==null&&Dp(_p)&&(_p=null),vp!==null&&Dp(vp)&&(vp=null),yp.forEach(Op),bp.forEach(Op)}function Ap(e,n){e.blockedOn===n&&(e.blockedOn=null,hp||(hp=!0,t.unstable_scheduleCallback(t.unstable_NormalPriority,kp)))}var jp=null;function Mp(e){jp!==e&&(jp=e,t.unstable_scheduleCallback(t.unstable_NormalPriority,function(){jp===e&&(jp=null);for(var t=0;t<e.length;t+=3){var n=e[t],r=e[t+1],i=e[t+2];if(typeof r!=`function`){if(pp(r||n)===null)continue;break}var a=Et(n);a!==null&&(e.splice(t,3),t-=3,Ts(a,{pending:!0,data:i,method:n.method,action:r},r,i))}}))}function Np(e){function t(t){return Ap(t,e)}gp!==null&&Ap(gp,e),_p!==null&&Ap(_p,e),vp!==null&&Ap(vp,e),yp.forEach(t),bp.forEach(t);for(var n=0;n<xp.length;n++){var r=xp[n];r.blockedOn===e&&(r.blockedOn=null)}for(;0<xp.length&&(n=xp[0],n.blockedOn===null);)Ep(n),n.blockedOn===null&&xp.shift();if(n=(e.ownerDocument||e).$$reactFormReplay,n!=null)for(r=0;r<n.length;r+=3){var i=n[r],a=n[r+1],o=i[_t]||null;if(typeof a==`function`)o||Mp(n);else if(o){var s=null;if(a&&a.hasAttribute(`formAction`)){if(i=a,o=a[_t]||null)s=o.formAction;else if(pp(i)!==null)continue}else s=o.action;typeof s==`function`?n[r+1]=s:(n.splice(r,3),r-=3),Mp(n)}}}function Pp(){function e(e){e.canIntercept&&e.info===`react-transition`&&e.intercept({handler:function(){return new Promise(function(e){return i=e})},focusReset:`manual`,scroll:`manual`})}function t(){i!==null&&(i(),i=null),r||setTimeout(n,20)}function n(){if(!r&&!navigation.transition){var e=navigation.currentEntry;e&&e.url!=null&&navigation.navigate(e.url,{state:e.getState(),info:`react-transition`,history:`replace`})}}if(typeof navigation==`object`){var r=!1,i=null;return navigation.addEventListener(`navigate`,e),navigation.addEventListener(`navigatesuccess`,t),navigation.addEventListener(`navigateerror`,t),setTimeout(n,100),function(){r=!0,navigation.removeEventListener(`navigate`,e),navigation.removeEventListener(`navigatesuccess`,t),navigation.removeEventListener(`navigateerror`,t),i!==null&&(i(),i=null)}}}function Fp(e){this._internalRoot=e}Ip.prototype.render=Fp.prototype.render=function(e){var t=this._internalRoot;if(t===null)throw Error(i(409));var n=t.current;np(n,pu(),e,t,null,null)},Ip.prototype.unmount=Fp.prototype.unmount=function(){var e=this._internalRoot;if(e!==null){this._internalRoot=null;var t=e.containerInfo;np(e.current,2,null,e,null,null),bu(),t[vt]=null}};function Ip(e){this._internalRoot=e}Ip.prototype.unstable_scheduleHydration=function(e){if(e){var t=pt();e={blockedOn:null,target:e,priority:t};for(var n=0;n<xp.length&&t!==0&&t<xp[n].priority;n++);xp.splice(n,0,e),n===0&&Ep(e)}};var Lp=n.version;if(Lp!==`19.2.7`)throw Error(i(527,Lp,`19.2.7`));D.findDOMNode=function(e){var t=e._reactInternals;if(t===void 0)throw typeof e.render==`function`?Error(i(188)):(e=Object.keys(e).join(`,`),Error(i(268,e)));return e=d(t),e=e===null?null:p(e),e=e===null?null:e.stateNode,e};var Rp={bundleType:0,version:`19.2.7`,rendererPackageName:`react-dom`,currentDispatcherRef:E,reconcilerVersion:`19.2.7`};if(typeof __REACT_DEVTOOLS_GLOBAL_HOOK__<`u`){var zp=__REACT_DEVTOOLS_GLOBAL_HOOK__;if(!zp.isDisabled&&zp.supportsFiber)try{We=zp.inject(Rp),Ge=zp}catch{}}e.createRoot=function(e,t){if(!a(e))throw Error(i(299));var n=!1,r=``,o=Js,s=Ys,c=Xs;return t!=null&&(!0===t.unstable_strictMode&&(n=!0),t.identifierPrefix!==void 0&&(r=t.identifierPrefix),t.onUncaughtError!==void 0&&(o=t.onUncaughtError),t.onCaughtError!==void 0&&(s=t.onCaughtError),t.onRecoverableError!==void 0&&(c=t.onRecoverableError)),t=ep(e,1,!1,null,null,n,r,null,o,s,c,Pp),e[vt]=t.current,Sd(e),new Fp(t)}})),g=o(((e,t)=>{function n(){if(!(typeof __REACT_DEVTOOLS_GLOBAL_HOOK__>`u`||typeof __REACT_DEVTOOLS_GLOBAL_HOOK__.checkDCE!=`function`))try{__REACT_DEVTOOLS_GLOBAL_HOOK__.checkDCE(n)}catch(e){console.error(e)}}n(),t.exports=h()})),_=`modulepreload`,v=function(e){return`/`+e},y={},b=function(e,t,n){let r=Promise.resolve();if(t&&t.length>0){let e=document.getElementsByTagName(`link`),i=document.querySelector(`meta[property=csp-nonce]`),a=i?.nonce||i?.getAttribute(`nonce`);function o(e){return Promise.all(e.map(e=>Promise.resolve(e).then(e=>({status:`fulfilled`,value:e}),e=>({status:`rejected`,reason:e}))))}function s(e){return import.meta.resolve?import.meta.resolve(e):new URL(e,import.meta.url).href}r=o(t.map(t=>{if(t=v(t,n),t=s(t),t in y)return;y[t]=!0;let r=t.endsWith(`.css`);for(let n=e.length-1;n>=0;n--){let i=e[n];if(i.href===t&&(!r||i.rel===`stylesheet`))return}let i=document.createElement(`link`);if(i.rel=r?`stylesheet`:_,r||(i.as=`script`),i.crossOrigin=``,i.href=t,a&&i.setAttribute(`nonce`,a),document.head.appendChild(i),r)return new Promise((e,n)=>{i.addEventListener(`load`,e),i.addEventListener(`error`,()=>n(Error(`Unable to preload CSS for ${t}`)))})}))}function i(e){let t=new Event(`vite:preloadError`,{cancelable:!0});if(t.payload=e,window.dispatchEvent(t),!t.defaultPrevented)throw e}return r.then(t=>{for(let e of t||[])e.status===`rejected`&&i(e.reason);return e().catch(i)})},x=c(u(),1),S=/^(?:[a-z][a-z0-9+.-]*:|[\\/]{2})/i,C=/^[\\/]{2}/;function w(e,t){return t+e.replace(/\\/g,`/`)}var ee=`popstate`;function te(e){return typeof e==`object`&&!!e&&`pathname`in e&&`search`in e&&`hash`in e&&`state`in e&&`key`in e}function ne(e={}){function t(e,t){let{pathname:n=`/`,search:r=``,hash:i=``}=ce(e.location.hash.substring(1));return!n.startsWith(`/`)&&!n.startsWith(`.`)&&(n=`/`+n),oe(``,{pathname:n,search:r,hash:i},t.state&&t.state.usr||null,t.state&&t.state.key||`default`)}function n(e,t){let n=e.document.querySelector(`base`),r=``;if(n&&n.getAttribute(`href`)){let t=e.location.href,n=t.indexOf(`#`);r=n===-1?t:t.slice(0,n)}return r+`#`+(typeof t==`string`?t:se(t))}function r(e,t){re(e.pathname.charAt(0)===`/`,`relative pathnames are not supported in hash history.push(${JSON.stringify(t)})`)}return le(t,n,r,e)}function T(e,t){if(e===!1||e==null)throw Error(t)}function re(e,t){if(!e){typeof console<`u`&&console.warn(t);try{throw Error(t)}catch{}}}function ie(){return Math.random().toString(36).substring(2,10)}function ae(e,t){return{usr:e.state,key:e.key,idx:t,masked:e.mask?{pathname:e.pathname,search:e.search,hash:e.hash}:void 0}}function oe(e,t,n=null,r,i){return{pathname:typeof e==`string`?e:e.pathname,search:``,hash:``,...typeof t==`string`?ce(t):t,state:n,key:t&&t.key||r||ie(),mask:i}}function se({pathname:e=`/`,search:t=``,hash:n=``}){return t&&t!==`?`&&(e+=t.charAt(0)===`?`?t:`?`+t),n&&n!==`#`&&(e+=n.charAt(0)===`#`?n:`#`+n),e}function ce(e){let t={};if(e){let n=e.indexOf(`#`);n>=0&&(t.hash=e.substring(n),e=e.substring(0,n));let r=e.indexOf(`?`);r>=0&&(t.search=e.substring(r),e=e.substring(0,r)),e&&(t.pathname=e)}return t}function le(e,t,n,r={}){let{window:i=document.defaultView,v5Compat:a=!1}=r,o=i.history,s=`POP`,c=null,l=u();l??(l=0,o.replaceState({...o.state,idx:l},``));function u(){return(o.state||{idx:null}).idx}function d(){s=`POP`;let e=u(),t=e==null?null:e-l;l=e,c&&c({action:s,location:h.location,delta:t})}function f(e,t){s=`PUSH`;let r=te(e)?e:oe(h.location,e,t);n&&n(r,e),l=u()+1;let d=ae(r,l),f=h.createHref(r.mask||r);try{o.pushState(d,``,f)}catch(e){if(e instanceof DOMException&&e.name===`DataCloneError`)throw e;i.location.assign(f)}a&&c&&c({action:s,location:h.location,delta:1})}function p(e,t){s=`REPLACE`;let r=te(e)?e:oe(h.location,e,t);n&&n(r,e),l=u();let i=ae(r,l),d=h.createHref(r.mask||r);o.replaceState(i,``,d),a&&c&&c({action:s,location:h.location,delta:0})}function m(e){return E(i,e)}let h={get action(){return s},get location(){return e(i,o)},listen(e){if(c)throw Error(`A history only accepts one active listener`);return i.addEventListener(ee,d),c=e,()=>{i.removeEventListener(ee,d),c=null}},createHref(e){return t(i,e)},createURL:m,encodeLocation(e){let t=m(e);return{pathname:t.pathname,search:t.search,hash:t.hash}},push:f,replace:p,go(e){return o.go(e)}};return h}function E(e,t,n=!1){let r=`http://localhost`;e&&(r=e.location.origin===`null`?e.location.href:e.location.origin),T(r,`No window.location.(origin|href) available to create URL`);let i=typeof t==`string`?t:se(t);return i=i.replace(/ $/,`%20`),!n&&C.test(i)&&(i=r+i),new URL(i,r)}function D(e,t,n=`/`){return ue(e,t,n,!1)}function ue(e,t,n,r,i){let a=ke((typeof t==`string`?ce(t):t).pathname||`/`,n);if(a==null)return null;let o=i??fe(e),s=null,c=Oe(a);for(let e=0;s==null&&e<o.length;++e)s=we(o[e],c,r);return s}function de(e,t){let{route:n,pathname:r,params:i}=e;return{id:n.id,pathname:r,params:i,data:t[n.id],loaderData:t[n.id],handle:n.handle}}function fe(e){let t=pe(e);return O(t),t}function pe(e,t=[],n=[],r=``,i=!1){let a=(e,a,o=i,s)=>{let c={relativePath:s===void 0?e.path||``:s,caseSensitive:e.caseSensitive===!0,childrenIndex:a,route:e};if(c.relativePath.startsWith(`/`)){if(!c.relativePath.startsWith(r)&&o)return;T(c.relativePath.startsWith(r),`Absolute route path "${c.relativePath}" nested under path "${r}" is not valid. An absolute child route path must start with the combined path of all its parent routes.`),c.relativePath=c.relativePath.slice(r.length)}let l=Le([r,c.relativePath]),u=n.concat(c);e.children&&e.children.length>0&&(T(e.index!==!0,`Index routes must not have child routes. Please remove all child routes from route path "${l}".`),pe(e.children,t,u,l,o)),!(e.path==null&&!e.index)&&t.push({path:l,score:Se(l,e.index),routesMeta:u.map((e,t)=>{let[n,r]=De(e.relativePath,e.caseSensitive,t===u.length-1);return{...e,matcher:n,compiledParams:r}})})};return e.forEach((e,t)=>{if(e.path===``||!e.path?.includes(`?`))a(e,t);else for(let n of me(e.path))a(e,t,!0,n)}),t}function me(e){let t=e.split(`/`);if(t.length===0)return[];let[n,...r]=t,i=n.endsWith(`?`),a=n.replace(/\?$/,``);if(r.length===0)return i?[a,``]:[a];let o=me(r.join(`/`)),s=[];return s.push(...o.map(e=>e===``?a:[a,e].join(`/`))),i&&s.push(...o),s.map(t=>e.startsWith(`/`)&&t===``?`/`:t)}function O(e){e.sort((e,t)=>e.score===t.score?Ce(e.routesMeta.map(e=>e.childrenIndex),t.routesMeta.map(e=>e.childrenIndex)):t.score-e.score)}var he=/^:[\w-]+$/,ge=3,_e=2,ve=1,ye=10,be=-2,xe=e=>e===`*`;function Se(e,t){let n=e.split(`/`),r=n.length;return n.some(xe)&&(r+=be),t&&(r+=_e),n.filter(e=>!xe(e)).reduce((e,t)=>e+(he.test(t)?ge:t===``?ve:ye),r)}function Ce(e,t){return e.length===t.length&&e.slice(0,-1).every((e,n)=>e===t[n])?e[e.length-1]-t[t.length-1]:0}function we(e,t,n=!1){let{routesMeta:r}=e,i={},a=`/`,o=[];for(let e=0;e<r.length;++e){let s=r[e],c=e===r.length-1,l=a===`/`?t:t.slice(a.length)||`/`,u={path:s.relativePath,caseSensitive:s.caseSensitive,end:c},d=s.matcher&&s.compiledParams?Ee(u,l,s.matcher,s.compiledParams):Te(u,l),f=s.route;if(!d&&c&&n&&!r[r.length-1].route.index&&(d=Te({path:s.relativePath,caseSensitive:s.caseSensitive,end:!1},l)),!d)return null;Object.assign(i,d.params),o.push({params:i,pathname:Le([a,d.pathname]),pathnameBase:ze(Le([a,d.pathnameBase])),route:f}),d.pathnameBase!==`/`&&(a=Le([a,d.pathnameBase]))}return o}function Te(e,t){typeof e==`string`&&(e={path:e,caseSensitive:!1,end:!0});let[n,r]=De(e.path,e.caseSensitive,e.end);return Ee(e,t,n,r)}function Ee(e,t,n,r){let i=t.match(n);if(!i)return null;let a=i[0],o=a.replace(/(.)\/+$/,`$1`),s=i.slice(1);return{params:r.reduce((e,{paramName:t,isOptional:n},r)=>{if(t===`*`){let e=s[r]||``;o=a.slice(0,a.length-e.length).replace(/(.)\/+$/,`$1`)}let i=s[r];return n&&!i?e[t]=void 0:e[t]=(i||``).replace(/%2F/g,`/`),e},{}),pathname:a,pathnameBase:o,pattern:e}}function De(e,t=!1,n=!0){re(e===`*`||!e.endsWith(`*`)||e.endsWith(`/*`),`Route path "${e}" will be treated as if it were "${e.replace(/\*$/,`/*`)}" because the \`*\` character must always follow a \`/\` in the pattern. To get rid of this warning, please change the route path to "${e.replace(/\*$/,`/*`)}".`);let r=[],i=`^`+e.replace(/\/*\*?$/,``).replace(/^\/*/,`/`).replace(/[\\.*+^${}|()[\]]/g,`\\$&`).replace(/\/:([\w-]+)(\?)?/g,(e,t,n,i,a)=>{if(r.push({paramName:t,isOptional:n!=null}),n){let t=a.charAt(i+e.length);return t&&t!==`/`?`/([^\\/]*)`:`(?:/([^\\/]*))?`}return`/([^\\/]+)`}).replace(/\/([\w-]+)\?(\/|$)/g,`(/$1)?$2`);return e.endsWith(`*`)?(r.push({paramName:`*`}),i+=e===`*`||e===`/*`?`(.*)$`:`(?:\\/(.+)|\\/*)$`):n?i+=`\\/*$`:e!==``&&e!==`/`&&(i+=`(?:(?=\\/|$))`),[new RegExp(i,t?void 0:`i`),r]}function Oe(e){try{return e.split(`/`).map(e=>decodeURIComponent(e).replace(/\//g,`%2F`)).join(`/`)}catch(t){return re(!1,`The URL path "${e}" could not be decoded because it is a malformed URL segment. This is probably due to a bad percent encoding (${t}).`),e}}function ke(e,t){if(t===`/`)return e;if(!e.toLowerCase().startsWith(t.toLowerCase()))return null;let n=t.endsWith(`/`)?t.length-1:t.length,r=e.charAt(n);return r&&r!==`/`?null:e.slice(n)||`/`}function Ae(e,t=`/`){let{pathname:n,search:r=``,hash:i=``}=typeof e==`string`?ce(e):e,a;return n?(n=Ie(n),a=n.startsWith(`/`)?je(n.substring(1),`/`):je(n,t)):a=t,{pathname:a,search:Be(r),hash:Ve(i)}}function je(e,t){let n=Re(t).split(`/`);return e.split(`/`).forEach(e=>{e===`..`?n.length>1&&n.pop():e!==`.`&&n.push(e)}),n.length>1?n.join(`/`):`/`}function Me(e,t,n,r){return`Cannot include a '${e}' character in a manually specified \`to.${t}\` field [${JSON.stringify(r)}].  Please separate it out to the \`to.${n}\` field. Alternatively you may provide the full path as a string in <Link to="..."> and the router will parse it for you.`}function Ne(e){return e.filter((e,t)=>t===0||e.route.path&&e.route.path.length>0)}function Pe(e){let t=Ne(e);return t.map((e,n)=>n===t.length-1?e.pathname:e.pathnameBase)}function Fe(e,t,n,r=!1){let i;typeof e==`string`?i=ce(e):(i={...e},T(!i.pathname||!i.pathname.includes(`?`),Me(`?`,`pathname`,`search`,i)),T(!i.pathname||!i.pathname.includes(`#`),Me(`#`,`pathname`,`hash`,i)),T(!i.search||!i.search.includes(`#`),Me(`#`,`search`,`hash`,i)));let a=e===``||i.pathname===``,o=a?`/`:i.pathname,s;if(o==null)s=n;else{let e=t.length-1;if(!r&&o.startsWith(`..`)){let t=o.split(`/`);for(;t[0]===`..`;)t.shift(),--e;i.pathname=t.join(`/`)}s=e>=0?t[e]:`/`}let c=Ae(i,s),l=o&&o!==`/`&&o.endsWith(`/`),u=(a||o===`.`)&&n.endsWith(`/`);return!c.pathname.endsWith(`/`)&&(l||u)&&(c.pathname+=`/`),c}var Ie=e=>e.replace(/[\\/]{2,}/g,`/`),Le=e=>Ie(e.join(`/`)),Re=e=>e.replace(/\/+$/,``),ze=e=>Re(e).replace(/^\/*/,`/`),Be=e=>!e||e===`?`?``:e.startsWith(`?`)?e:`?`+e,Ve=e=>!e||e===`#`?``:e.startsWith(`#`)?e:`#`+e,He=class{constructor(e,t,n,r=!1){this.status=e,this.statusText=t||``,this.internal=r,n instanceof Error?(this.data=n.toString(),this.error=n):this.data=n}};function Ue(e){return e!=null&&typeof e.status==`number`&&typeof e.statusText==`string`&&typeof e.internal==`boolean`&&`data`in e}function We(e){return Le(e.map(e=>e.route.path).filter(Boolean))||`/`}var Ge=typeof window<`u`&&window.document!==void 0&&window.document.createElement!==void 0;function Ke(e,t){let n=e;if(typeof n!=`string`||!S.test(n))return{absoluteURL:void 0,isExternal:!1,to:n};let r=n,i=!1;if(Ge)try{let e=new URL(window.location.href),r=C.test(n)?new URL(w(n,e.protocol)):new URL(n),a=ke(r.pathname,t);r.origin===e.origin&&a!=null?n=a+r.search+r.hash:i=!0}catch{re(!1,`<Link to="${n}"> contains an invalid URL which will probably break when clicked - please update to a valid URL path.`)}return{absoluteURL:r,isExternal:i,to:n}}Object.getOwnPropertyNames(Object.prototype).sort().join(`\0`);var qe=[`POST`,`PUT`,`PATCH`,`DELETE`];new Set(qe);var Je=[`GET`,...qe];new Set(Je);var Ye=[`about:`,`blob:`,`chrome:`,`chrome-untrusted:`,`content:`,`data:`,`devtools:`,`file:`,`filesystem:`,`javascript:`];function Xe(e){try{return Ye.includes(new URL(e).protocol)}catch{return!1}}var Ze=x.createContext(null);Ze.displayName=`DataRouter`;var Qe=x.createContext(null);Qe.displayName=`DataRouterState`;var $e=x.createContext(!1);function et(){return x.useContext($e)}var tt=x.createContext({isTransitioning:!1});tt.displayName=`ViewTransition`;var nt=x.createContext(new Map);nt.displayName=`Fetchers`;var rt=x.createContext(null);rt.displayName=`Await`;var it=x.createContext(null);it.displayName=`Navigation`;var at=x.createContext(null);at.displayName=`Location`;var ot=x.createContext({outlet:null,matches:[],isDataRoute:!1});ot.displayName=`Route`;var st=x.createContext(null);st.displayName=`RouteError`;var ct=`REACT_ROUTER_ERROR`,lt=`REDIRECT`,ut=`ROUTE_ERROR_RESPONSE`;function dt(e){if(e.startsWith(`${ct}:${lt}:{`))try{let t=JSON.parse(e.slice(28));if(typeof t==`object`&&t&&typeof t.status==`number`&&typeof t.statusText==`string`&&typeof t.location==`string`&&typeof t.reloadDocument==`boolean`&&typeof t.replace==`boolean`)return t}catch{}}function ft(e){if(e.startsWith(`${ct}:${ut}:{`))try{let t=JSON.parse(e.slice(40));if(typeof t==`object`&&t&&typeof t.status==`number`&&typeof t.statusText==`string`)return new He(t.status,t.statusText,t.data)}catch{}}function pt(e,{relative:t}={}){T(mt(),`useHref() may be used only in the context of a <Router> component.`);let{basename:n,navigator:r}=x.useContext(it),{hash:i,pathname:a,search:o}=bt(e,{relative:t}),s=a;return n!==`/`&&(s=a===`/`?n:Le([n,a])),r.createHref({pathname:s,search:o,hash:i})}function mt(){return x.useContext(at)!=null}function ht(){return T(mt(),`useLocation() may be used only in the context of a <Router> component.`),x.useContext(at).location}var gt=`You should call navigate() in a React.useEffect(), not when your component is first rendered.`;function _t(e){x.useContext(it).static||x.useLayoutEffect(e)}function vt(){let{isDataRoute:e}=x.useContext(ot);return e?zt():yt()}function yt(){T(mt(),`useNavigate() may be used only in the context of a <Router> component.`);let e=x.useContext(Ze),{basename:t,navigator:n}=x.useContext(it),{matches:r}=x.useContext(ot),{pathname:i}=ht(),a=JSON.stringify(Pe(r)),o=x.useRef(!1);return _t(()=>{o.current=!0}),x.useCallback((r,s={})=>{if(re(o.current,gt),!o.current)return;if(typeof r==`number`){n.go(r);return}let c=Fe(r,JSON.parse(a),i,s.relative===`path`);e==null&&t!==`/`&&(c.pathname=c.pathname===`/`?t:Le([t,c.pathname])),(s.replace?n.replace:n.push)(c,s.state,s)},[t,n,a,i,e])}x.createContext(null);function bt(e,{relative:t}={}){let{matches:n}=x.useContext(ot),{pathname:r}=ht(),i=JSON.stringify(Pe(n));return x.useMemo(()=>Fe(e,JSON.parse(i),r,t===`path`),[e,i,r,t])}function xt(e,t){return St(e,t)}function St(e,t,n){T(mt(),`useRoutes() may be used only in the context of a <Router> component.`);let{navigator:r}=x.useContext(it),{matches:i}=x.useContext(ot),a=i[i.length-1],o=a?a.params:{},s=a?a.pathname:`/`,c=a?a.pathnameBase:`/`,l=a&&a.route;{let e=l&&l.path||``;Vt(s,!l||e.endsWith(`*`)||e.endsWith(`*?`),`You rendered descendant <Routes> (or called \`useRoutes()\`) at "${s}" (under <Route path="${e}">) but the parent route path has no trailing "*". This means if you navigate deeper, the parent won't match anymore and therefore the child routes will never render.

Please change the parent <Route path="${e}"> to <Route path="${e===`/`?`*`:`${e}/*`}">.`)}let u=ht(),d;if(t){let e=typeof t==`string`?ce(t):t;T(c===`/`||e.pathname?.startsWith(c),`When overriding the location using \`<Routes location>\` or \`useRoutes(routes, location)\`, the location pathname must begin with the portion of the URL pathname that was matched by all parent routes. The current pathname base is "${c}" but pathname "${e.pathname}" was given in the \`location\` prop.`),d=e}else d=u;let f=d.pathname||`/`,p=f;if(c!==`/`){let e=c.replace(/^\//,``).split(`/`);p=`/`+f.replace(/^\//,``).split(`/`).slice(e.length).join(`/`)}let m=n&&n.state.matches.length?n.state.matches.map(e=>Object.assign(e,{route:n.manifest[e.route.id]||e.route})):D(e,{pathname:p});re(l||m!=null,`No routes matched location "${d.pathname}${d.search}${d.hash}" `),re(m==null||m[m.length-1].route.element!==void 0||m[m.length-1].route.Component!==void 0||m[m.length-1].route.lazy!==void 0,`Matched leaf route at location "${d.pathname}${d.search}${d.hash}" does not have an element or Component. This means it will render an <Outlet /> with a null value by default resulting in an "empty" page.`);let h=kt(m&&m.map(e=>Object.assign({},e,{params:Object.assign({},o,e.params),pathname:Le([c,r.encodeLocation?r.encodeLocation(e.pathname.replace(/%/g,`%25`).replace(/\?/g,`%3F`).replace(/#/g,`%23`)).pathname:e.pathname]),pathnameBase:e.pathnameBase===`/`?c:Le([c,r.encodeLocation?r.encodeLocation(e.pathnameBase.replace(/%/g,`%25`).replace(/\?/g,`%3F`).replace(/#/g,`%23`)).pathname:e.pathnameBase])})),i,n);return t&&h?x.createElement(at.Provider,{value:{location:{pathname:`/`,search:``,hash:``,state:null,key:`default`,mask:void 0,...d},navigationType:`POP`}},h):h}function Ct(){let e=Rt(),t=Ue(e)?`${e.status} ${e.statusText}`:e instanceof Error?e.message:JSON.stringify(e),n=e instanceof Error?e.stack:null,r=`rgba(200,200,200, 0.5)`,i={padding:`0.5rem`,backgroundColor:r},a={padding:`2px 4px`,backgroundColor:r},o=null;return console.error(`Error handled by React Router default ErrorBoundary:`,e),o=x.createElement(x.Fragment,null,x.createElement(`p`,null,`💿 Hey developer 👋`),x.createElement(`p`,null,`You can provide a way better UX than this when your app throws errors by providing your own `,x.createElement(`code`,{style:a},`ErrorBoundary`),` or`,` `,x.createElement(`code`,{style:a},`errorElement`),` prop on your route.`)),x.createElement(x.Fragment,null,x.createElement(`h2`,null,`Unexpected Application Error!`),x.createElement(`h3`,{style:{fontStyle:`italic`}},t),n?x.createElement(`pre`,{style:i},n):null,o)}var wt=x.createElement(Ct,null),Tt=class extends x.Component{constructor(e){super(e),this.state={location:e.location,revalidation:e.revalidation,error:e.error}}static getDerivedStateFromError(e){return{error:e}}static getDerivedStateFromProps(e,t){return t.location!==e.location||t.revalidation!==`idle`&&e.revalidation===`idle`?{error:e.error,location:e.location,revalidation:e.revalidation}:{error:e.error===void 0?t.error:e.error,location:t.location,revalidation:e.revalidation||t.revalidation}}componentDidCatch(e,t){this.props.onError?this.props.onError(e,t):console.error(`React Router caught the following error during render`,e)}render(){let e=this.state.error;if(this.context&&typeof e==`object`&&e&&`digest`in e&&typeof e.digest==`string`){let t=ft(e.digest);t&&(e=t)}let t=e===void 0?this.props.children:x.createElement(ot.Provider,{value:this.props.routeContext},x.createElement(st.Provider,{value:e,children:this.props.component}));return this.context?x.createElement(Dt,{error:e},t):t}};Tt.contextType=$e;var Et=new WeakMap;function Dt({children:e,error:t}){let{basename:n}=x.useContext(it);if(typeof t==`object`&&t&&`digest`in t&&typeof t.digest==`string`){let e=dt(t.digest);if(e){let r=Et.get(t);if(r)throw r;let i=Ke(e.location,n),a=i.absoluteURL||i.to;if(Xe(a))throw Error(`Invalid redirect location`);if(Ge&&!Et.get(t))if(i.isExternal||e.reloadDocument)window.location.href=a;else{let n=Promise.resolve().then(()=>window.__reactRouterDataRouter.navigate(i.to,{replace:e.replace}));throw Et.set(t,n),n}return x.createElement(`meta`,{httpEquiv:`refresh`,content:`0;url=${a}`})}}return e}function Ot({routeContext:e,match:t,children:n}){let r=x.useContext(Ze);return r&&r.static&&r.staticContext&&(t.route.errorElement||t.route.ErrorBoundary)&&(r.staticContext._deepestRenderedBoundaryId=t.route.id),x.createElement(ot.Provider,{value:e},n)}function kt(e,t=[],n){let r=n?.state;if(e==null){if(!r)return null;if(r.errors)e=r.matches;else if(t.length===0&&!r.initialized&&r.matches.length>0)e=r.matches;else return null}let i=e,a=r?.errors;if(a!=null){let e=i.findIndex(e=>e.route.id&&a?.[e.route.id]!==void 0);T(e>=0,`Could not find a matching route for errors on route IDs: ${Object.keys(a).join(`,`)}`),i=i.slice(0,Math.min(i.length,e+1))}let o=!1,s=-1;if(n&&r){o=r.renderFallback;for(let e=0;e<i.length;e++){let t=i[e];if((t.route.HydrateFallback||t.route.hydrateFallbackElement)&&(s=e),t.route.id){let{loaderData:e,errors:a}=r,c=t.route.loader&&!e.hasOwnProperty(t.route.id)&&(!a||a[t.route.id]===void 0);if(t.route.lazy||c){n.isStatic&&(o=!0),i=s>=0?i.slice(0,s+1):[i[0]];break}}}}let c=n?.onError,l=r&&c?(e,t)=>{c(e,{location:r.location,params:r.matches?.[0]?.params??{},pattern:We(r.matches),errorInfo:t})}:void 0;return i.reduceRight((e,n,c)=>{let u,d=!1,f=null,p=null;r&&(u=a&&n.route.id?a[n.route.id]:void 0,f=n.route.errorElement||wt,o&&(s<0&&c===0?(Vt(`route-fallback`,!1,"No `HydrateFallback` element provided to render during initial hydration"),d=!0,p=null):s===c&&(d=!0,p=n.route.hydrateFallbackElement||null)));let m=t.concat(i.slice(0,c+1)),h=()=>{let t;return t=u?f:d?p:n.route.Component?x.createElement(n.route.Component,null):n.route.element?n.route.element:e,x.createElement(Ot,{match:n,routeContext:{outlet:e,matches:m,isDataRoute:r!=null},children:t})};return r&&(n.route.ErrorBoundary||n.route.errorElement||c===0)?x.createElement(Tt,{location:r.location,revalidation:r.revalidation,component:f,error:u,children:h(),routeContext:{outlet:null,matches:m,isDataRoute:!0},onError:l}):h()},null)}function At(e){return`${e} must be used within a data router.  See https://reactrouter.com/en/main/routers/picking-a-router.`}function jt(e){let t=x.useContext(Ze);return T(t,At(e)),t}function Mt(e){let t=x.useContext(Qe);return T(t,At(e)),t}function Nt(e){let t=x.useContext(ot);return T(t,At(e)),t}function Pt(e){let t=Nt(e),n=t.matches[t.matches.length-1];return T(n.route.id,`${e} can only be used on routes that contain a unique "id"`),n.route.id}function Ft(){return Pt(`useRouteId`)}function It(){let e=Mt(`useNavigation`);return x.useMemo(()=>{let{matches:t,historyAction:n,...r}=e.navigation;return r},[e.navigation])}function Lt(){let{matches:e,loaderData:t}=Mt(`useMatches`);return x.useMemo(()=>e.map(e=>de(e,t)),[e,t])}function Rt(){let e=x.useContext(st),t=Mt(`useRouteError`),n=Pt(`useRouteError`);return e===void 0?t.errors?.[n]:e}function zt(){let{router:e}=jt(`useNavigate`),t=Pt(`useNavigate`),n=x.useRef(!1);return _t(()=>{n.current=!0}),x.useCallback(async(r,i={})=>{re(n.current,gt),n.current&&(typeof r==`number`?await e.navigate(r):await e.navigate(r,{fromRouteId:t,...i}))},[e,t])}var Bt={};function Vt(e,t,n){!t&&!Bt[e]&&(Bt[e]=!0,re(!1,n))}x.memo(Ht);function Ht({routes:e,manifest:t,future:n,state:r,isStatic:i,onError:a}){return St(e,void 0,{manifest:t,state:r,isStatic:i,onError:a,future:n})}function Ut({to:e,replace:t,state:n,relative:r}){T(mt(),`<Navigate> may be used only in the context of a <Router> component.`);let{static:i}=x.useContext(it);re(!i,`<Navigate> must not be used on the initial render in a <StaticRouter>. This is a no-op, but you should modify your code so the <Navigate> is only ever rendered in response to some user interaction or state change.`);let{matches:a}=x.useContext(ot),{pathname:o}=ht(),s=vt(),c=Fe(e,Pe(a),o,r===`path`),l=JSON.stringify(c);return x.useEffect(()=>{s(JSON.parse(l),{replace:t,state:n,relative:r})},[s,l,r,t,n]),null}function Wt(e){T(!1,`A <Route> is only ever to be used as the child of <Routes> element, never rendered directly. Please wrap your <Route> in a <Routes>.`)}function Gt({basename:e=`/`,children:t=null,location:n,navigationType:r=`POP`,navigator:i,static:a=!1,useTransitions:o}){T(!mt(),`You cannot render a <Router> inside another <Router>. You should never have more than one in your app.`);let s=e.replace(/^\/*/,`/`),c=x.useMemo(()=>({basename:s,navigator:i,static:a,useTransitions:o,future:{}}),[s,i,a,o]);typeof n==`string`&&(n=ce(n));let{pathname:l=`/`,search:u=``,hash:d=``,state:f=null,key:p=`default`,mask:m}=n,h=x.useMemo(()=>{let e=ke(l,s);return e==null?null:{location:{pathname:e,search:u,hash:d,state:f,key:p,mask:m},navigationType:r}},[s,l,u,d,f,p,r,m]);return re(h!=null,`<Router basename="${s}"> is not able to match the URL "${l}${u}${d}" because it does not start with the basename, so the <Router> won't render anything.`),h==null?null:x.createElement(it.Provider,{value:c},x.createElement(at.Provider,{children:t,value:h}))}function Kt({children:e,location:t}){return xt(qt(e),t)}x.Component;function qt(e,t=[]){let n=[];return x.Children.forEach(e,(e,r)=>{if(!x.isValidElement(e))return;let i=[...t,r];if(e.type===x.Fragment){n.push.apply(n,qt(e.props.children,i));return}T(e.type===Wt,`[${typeof e.type==`string`?e.type:e.type.name}] is not a <Route> component. All component children of <Routes> must be a <Route> or <React.Fragment>`),T(!e.props.index||!e.props.children,`An index route cannot have child routes.`);let a={id:e.props.id||i.join(`-`),caseSensitive:e.props.caseSensitive,element:e.props.element,Component:e.props.Component,index:e.props.index,path:e.props.path,middleware:e.props.middleware,loader:e.props.loader,action:e.props.action,hydrateFallbackElement:e.props.hydrateFallbackElement,HydrateFallback:e.props.HydrateFallback,errorElement:e.props.errorElement,ErrorBoundary:e.props.ErrorBoundary,hasErrorBoundary:e.props.hasErrorBoundary===!0||e.props.ErrorBoundary!=null||e.props.errorElement!=null,shouldRevalidate:e.props.shouldRevalidate,handle:e.props.handle,lazy:e.props.lazy};e.props.children&&(a.children=qt(e.props.children,i)),n.push(a)}),n}var Jt=`get`,Yt=`application/x-www-form-urlencoded`;function Xt(e){return typeof HTMLElement<`u`&&e instanceof HTMLElement}function Zt(e){return Xt(e)&&e.tagName.toLowerCase()===`button`}function Qt(e){return Xt(e)&&e.tagName.toLowerCase()===`form`}function $t(e){return Xt(e)&&e.tagName.toLowerCase()===`input`}function en(e){return!!(e.metaKey||e.altKey||e.ctrlKey||e.shiftKey)}function tn(e,t){return e.button===0&&(!t||t===`_self`)&&!en(e)}var nn=null;function rn(){if(nn===null)try{new FormData(document.createElement(`form`),0),nn=!1}catch{nn=!0}return nn}var an=new Set([`application/x-www-form-urlencoded`,`multipart/form-data`,`text/plain`]);function on(e){return e!=null&&!an.has(e)?(re(!1,`"${e}" is not a valid \`encType\` for \`<Form>\`/\`<fetcher.Form>\` and will default to "${Yt}"`),null):e}function sn(e,t){let n,r,i,a,o;if(Qt(e)){let o=e.getAttribute(`action`);r=o?ke(o,t):null,n=e.getAttribute(`method`)||Jt,i=on(e.getAttribute(`enctype`))||Yt,a=new FormData(e)}else if(Zt(e)||$t(e)&&(e.type===`submit`||e.type===`image`)){let o=e.form;if(o==null)throw Error(`Cannot submit a <button> or <input type="submit"> without a <form>`);let s=e.getAttribute(`formaction`)||o.getAttribute(`action`);if(r=s?ke(s,t):null,n=e.getAttribute(`formmethod`)||o.getAttribute(`method`)||Jt,i=on(e.getAttribute(`formenctype`))||on(o.getAttribute(`enctype`))||Yt,a=new FormData(o,e),!rn()){let{name:t,type:n,value:r}=e;if(n===`image`){let e=t?`${t}.`:``;a.append(`${e}x`,`0`),a.append(`${e}y`,`0`)}else t&&a.append(t,r)}}else if(Xt(e))throw Error(`Cannot submit element that is not <form>, <button>, or <input type="submit|image">`);else n=Jt,r=null,i=Yt,o=e;return a&&i===`text/plain`&&(o=a,a=void 0),{action:r,method:n.toLowerCase(),encType:i,formData:a,body:o}}Object.getOwnPropertyNames(Object.prototype).sort().join(`\0`);var cn={"&":`\\u0026`,">":`\\u003e`,"<":`\\u003c`,"\u2028":`\\u2028`,"\u2029":`\\u2029`},ln=/[&><\u2028\u2029]/g;function un(e){return e.replace(ln,e=>cn[e])}function dn(e,t){if(e===!1||e==null)throw Error(t)}function fn(e,t,n,r){let i=typeof e==`string`?new URL(e,typeof window>`u`?`server://singlefetch/`:window.location.origin):e;return n?i.pathname.endsWith(`/`)?i.pathname=`${i.pathname}_.${r}`:i.pathname=`${i.pathname}.${r}`:i.pathname===`/`?i.pathname=`_root.${r}`:t&&ke(i.pathname,t)===`/`?i.pathname=`${Re(t)}/_root.${r}`:i.pathname=`${Re(i.pathname)}.${r}`,i}async function pn(e,t){if(e.id in t)return t[e.id];try{let n=await b(()=>import(e.module),[]);return t[e.id]=n,n}catch(t){return console.error(`Error loading route module \`${e.module}\`, reloading page...`),console.error(t),window.__reactRouterContext&&window.__reactRouterContext.isSpaMode,window.location.reload(),new Promise(()=>{})}}function mn(e){return e!=null&&typeof e.page==`string`}function hn(e){return e==null?!1:e.href==null?e.rel===`preload`&&typeof e.imageSrcSet==`string`&&typeof e.imageSizes==`string`:typeof e.rel==`string`&&typeof e.href==`string`}async function gn(e,t,n){return xn((await Promise.all(e.map(async e=>{let r=t.routes[e.route.id];if(r){let e=await pn(r,n);return e.links?e.links():[]}return[]}))).flat(1).filter(hn).filter(e=>e.rel===`stylesheet`||e.rel===`preload`).map(e=>e.rel===`stylesheet`?{...e,rel:`prefetch`,as:`style`}:{...e,rel:`prefetch`}))}function _n(e,t,n,r,i,a){let o=(e,t)=>!n[t]||e.route.id!==n[t].route.id,s=(e,t)=>n[t].pathname!==e.pathname||n[t].route.path?.endsWith(`*`)&&n[t].params[`*`]!==e.params[`*`];return a===`assets`?t.filter((e,t)=>o(e,t)||s(e,t)):a===`data`?t.filter((t,a)=>{let c=r.routes[t.route.id];if(!c||!c.hasLoader)return!1;if(o(t,a)||s(t,a))return!0;if(t.route.shouldRevalidate){let r=t.route.shouldRevalidate({currentUrl:new URL(i.pathname+i.search+i.hash,window.origin),currentParams:n[0]?.params||{},nextUrl:new URL(e,window.origin),nextParams:t.params,defaultShouldRevalidate:!0});if(typeof r==`boolean`)return r}return!0}):[]}function vn(e,t,{includeHydrateFallback:n}={}){return yn(e.map(e=>{let r=t.routes[e.route.id];if(!r)return[];let i=[r.module];return r.clientActionModule&&(i=i.concat(r.clientActionModule)),r.clientLoaderModule&&(i=i.concat(r.clientLoaderModule)),n&&r.hydrateFallbackModule&&(i=i.concat(r.hydrateFallbackModule)),r.imports&&(i=i.concat(r.imports)),i}).flat(1))}function yn(e){return[...new Set(e)]}function bn(e){let t={},n=Object.keys(e).sort();for(let r of n)t[r]=e[r];return t}function xn(e,t){let n=new Set,r=new Set(t);return e.reduce((e,i)=>{if(t&&!mn(i)&&i.as===`script`&&i.href&&r.has(i.href))return e;let a=JSON.stringify(bn(i));return n.has(a)||(n.add(a),e.push({key:a,link:i})),e},[])}function Sn(){let e=x.useContext(Ze);return dn(e,`You must render this element inside a <DataRouterContext.Provider> element`),e}function Cn(){let e=x.useContext(Qe);return dn(e,`You must render this element inside a <DataRouterStateContext.Provider> element`),e}var wn=x.createContext(void 0);wn.displayName=`FrameworkContext`;function Tn(){let e=x.useContext(wn);return dn(e,`You must render this element inside a <HydratedRouter> element`),e}function En(e,t){let n=x.useContext(wn),[r,i]=x.useState(!1),[a,o]=x.useState(!1),{onFocus:s,onBlur:c,onMouseEnter:l,onMouseLeave:u,onTouchStart:d}=t,f=x.useRef(null);x.useEffect(()=>{if(e===`render`&&o(!0),e===`viewport`){let e=new IntersectionObserver(e=>{e.forEach(e=>{o(e.isIntersecting)})},{threshold:.5});return f.current&&e.observe(f.current),()=>{e.disconnect()}}},[e]),x.useEffect(()=>{if(r){let e=setTimeout(()=>{o(!0)},100);return()=>{clearTimeout(e)}}},[r]);let p=()=>{i(!0)},m=()=>{i(!1),o(!1)};return n?e===`intent`?[a,f,{onFocus:Dn(s,p),onBlur:Dn(c,m),onMouseEnter:Dn(l,p),onMouseLeave:Dn(u,m),onTouchStart:Dn(d,p)}]:[a,f,{}]:[!1,f,{}]}function Dn(e,t){return n=>{e&&e(n),n.defaultPrevented||t(n)}}function On({page:e,...t}){let n=et(),{nonce:r}=Tn(),{router:i}=Sn(),a=x.useMemo(()=>D(i.routes,e,i.basename),[i.routes,e,i.basename]);return a?(t.nonce==null&&r&&(t={...t,nonce:r}),n?x.createElement(An,{page:e,matches:a,...t}):x.createElement(jn,{page:e,matches:a,...t})):null}function kn(e){let{manifest:t,routeModules:n}=Tn(),[r,i]=x.useState([]);return x.useEffect(()=>{let r=!1;return gn(e,t,n).then(e=>{r||i(e)}),()=>{r=!0}},[e,t,n]),r}function An({page:e,matches:t,...n}){let r=ht(),{future:i}=Tn(),{basename:a}=Sn(),o=x.useMemo(()=>{if(e===r.pathname+r.search+r.hash)return[];let n=fn(e,a,i.v8_trailingSlashAwareDataRequests,`rsc`),o=!1,s=[];for(let e of t)typeof e.route.shouldRevalidate==`function`?o=!0:s.push(e.route.id);return o&&s.length>0&&n.searchParams.set(`_routes`,s.join(`,`)),[n.pathname+n.search]},[a,i.v8_trailingSlashAwareDataRequests,e,r,t]);return x.createElement(x.Fragment,null,o.map(e=>x.createElement(`link`,{key:e,rel:`prefetch`,as:`fetch`,href:e,...n})))}function jn({page:e,matches:t,...n}){let r=ht(),{future:i,manifest:a,routeModules:o}=Tn(),{basename:s}=Sn(),{loaderData:c,matches:l}=Cn(),u=x.useMemo(()=>_n(e,t,l,a,r,`data`),[e,t,l,a,r]),d=x.useMemo(()=>_n(e,t,l,a,r,`assets`),[e,t,l,a,r]),f=x.useMemo(()=>{if(e===r.pathname+r.search+r.hash)return[];let n=new Set,l=!1;if(t.forEach(e=>{let t=a.routes[e.route.id];!t||!t.hasLoader||(!u.some(t=>t.route.id===e.route.id)&&e.route.id in c&&o[e.route.id]?.shouldRevalidate||t.hasClientLoader?l=!0:n.add(e.route.id))}),n.size===0)return[];let d=fn(e,s,i.v8_trailingSlashAwareDataRequests,`data`);return l&&n.size>0&&d.searchParams.set(`_routes`,t.filter(e=>n.has(e.route.id)).map(e=>e.route.id).join(`,`)),[d.pathname+d.search]},[s,i.v8_trailingSlashAwareDataRequests,c,r,a,u,t,e,o]),p=x.useMemo(()=>vn(d,a),[d,a]),m=kn(d);return x.createElement(x.Fragment,null,f.map(e=>x.createElement(`link`,{key:e,rel:`prefetch`,as:`fetch`,href:e,...n})),p.map(e=>x.createElement(`link`,{key:e,rel:`modulepreload`,href:e,...n})),m.map(({key:e,link:t})=>x.createElement(`link`,{key:e,nonce:n.nonce,...t,crossOrigin:t.crossOrigin??n.crossOrigin})))}function Mn(...e){return t=>{e.forEach(e=>{typeof e==`function`?e(t):e!=null&&(e.current=t)})}}x.Component;var Nn=typeof window<`u`&&window.document!==void 0&&window.document.createElement!==void 0;try{Nn&&(window.__reactRouterVersion=`7.18.1`)}catch{}function Pn({basename:e,children:t,useTransitions:n,window:r}){let i=x.useRef();i.current??=ne({window:r,v5Compat:!0});let a=i.current,[o,s]=x.useState({action:a.action,location:a.location}),c=x.useCallback(e=>{n===!1?s(e):x.startTransition(()=>s(e))},[n]);return x.useLayoutEffect(()=>a.listen(c),[a,c]),x.createElement(Gt,{basename:e,children:t,location:o.location,navigationType:o.action,navigator:a,useTransitions:n})}function Fn({basename:e,children:t,history:n,useTransitions:r}){let[i,a]=x.useState({action:n.action,location:n.location}),o=x.useCallback(e=>{r===!1?a(e):x.startTransition(()=>a(e))},[r]);return x.useLayoutEffect(()=>n.listen(o),[n,o]),x.createElement(Gt,{basename:e,children:t,location:i.location,navigationType:i.action,navigator:n,useTransitions:r})}Fn.displayName=`unstable_HistoryRouter`;var In=x.forwardRef(function({onClick:e,discover:t=`render`,prefetch:n=`none`,relative:r,reloadDocument:i,replace:a,mask:o,state:s,target:c,to:l,preventScrollReset:u,viewTransition:d,defaultShouldRevalidate:f,...p},m){let{basename:h,navigator:g,useTransitions:_}=x.useContext(it),v=typeof l==`string`&&S.test(l),y=Ke(l,h);l=y.to;let b=pt(l,{relative:r}),C=ht(),w=null;if(o){let e=Fe(o,[],C.mask?C.mask.pathname:`/`,!0);h!==`/`&&(e.pathname=e.pathname===`/`?h:Le([h,e.pathname])),w=g.createHref(e)}let[ee,te,ne]=En(n,p),T=Un(l,{replace:a,mask:o,state:s,target:c,preventScrollReset:u,relative:r,viewTransition:d,defaultShouldRevalidate:f,useTransitions:_});function re(t){e&&e(t),t.defaultPrevented||T(t)}let ie=!(y.isExternal||i),ae=x.createElement(`a`,{...p,...ne,href:(ie?w:void 0)||y.absoluteURL||b,onClick:ie?re:e,ref:Mn(m,te),target:c,"data-discover":!v&&t===`render`?`true`:void 0});return ee&&!v?x.createElement(x.Fragment,null,ae,x.createElement(On,{page:b})):ae});In.displayName=`Link`;var Ln=x.forwardRef(function({"aria-current":e=`page`,caseSensitive:t=!1,className:n=``,end:r=!1,style:i,to:a,viewTransition:o,children:s,...c},l){let u=bt(a,{relative:c.relative}),d=ht(),f=x.useContext(Qe),{navigator:p,basename:m}=x.useContext(it),h=f!=null&&$n(u)&&o===!0,g=p.encodeLocation?p.encodeLocation(u).pathname:u.pathname,_=d.pathname,v=f&&f.navigation&&f.navigation.location?f.navigation.location.pathname:null;t||(_=_.toLowerCase(),v=v?v.toLowerCase():null,g=g.toLowerCase()),v&&m&&(v=ke(v,m)||v);let y=g!==`/`&&g.endsWith(`/`)?g.length-1:g.length,b=_===g||!r&&_.startsWith(g)&&_.charAt(y)===`/`,S=v!=null&&(v===g||!r&&v.startsWith(g)&&v.charAt(g.length)===`/`),C={isActive:b,isPending:S,isTransitioning:h},w=b?e:void 0,ee;ee=typeof n==`function`?n(C):[n,b?`active`:null,S?`pending`:null,h?`transitioning`:null].filter(Boolean).join(` `);let te=typeof i==`function`?i(C):i;return x.createElement(In,{...c,"aria-current":w,className:ee,ref:l,style:te,to:a,viewTransition:o},typeof s==`function`?s(C):s)});Ln.displayName=`NavLink`;var Rn=x.forwardRef(({discover:e=`render`,fetcherKey:t,navigate:n,reloadDocument:r,replace:i,state:a,method:o=Jt,action:s,onSubmit:c,relative:l,preventScrollReset:u,viewTransition:d,defaultShouldRevalidate:f,...p},m)=>{let{useTransitions:h}=x.useContext(it),g=Kn(),_=qn(s,{relative:l}),v=o.toLowerCase()===`get`?`get`:`post`,y=typeof s==`string`&&S.test(s);return x.createElement(`form`,{ref:m,method:v,action:_,onSubmit:r?c:e=>{if(c&&c(e),e.defaultPrevented)return;e.preventDefault();let r=e.nativeEvent.submitter,s=r?.getAttribute(`formmethod`)||o,p=()=>g(r||e.currentTarget,{fetcherKey:t,method:s,navigate:n,replace:i,state:a,relative:l,preventScrollReset:u,viewTransition:d,defaultShouldRevalidate:f});h&&n!==!1?x.startTransition(()=>p()):p()},...p,"data-discover":!y&&e===`render`?`true`:void 0})});Rn.displayName=`Form`;function zn({getKey:e,storageKey:t,...n}){let r=x.useContext(wn),{basename:i}=x.useContext(it),a=ht(),o=Lt();Zn({getKey:e,storageKey:t});let s=x.useMemo(()=>{if(!r||!e)return null;let t=Xn(a,o,i,e);return t===a.key?null:t},[]);if(!r||r.isSpaMode)return null;let c=((e,t)=>{if(!window.history.state||!window.history.state.key){let e=Math.random().toString(32).slice(2);window.history.replaceState({key:e},``)}try{let n=JSON.parse(sessionStorage.getItem(e)||`{}`)[t||window.history.state.key];typeof n==`number`&&window.scrollTo(0,n)}catch(t){console.error(t),sessionStorage.removeItem(e)}}).toString();return n.nonce==null&&r?.nonce&&(n.nonce=r.nonce),x.createElement(`script`,{...n,suppressHydrationWarning:!0,dangerouslySetInnerHTML:{__html:`(${c})(${un(JSON.stringify(t||Jn))}, ${un(JSON.stringify(s))})`}})}zn.displayName=`ScrollRestoration`;function Bn(e){return`${e} must be used within a data router.  See https://reactrouter.com/en/main/routers/picking-a-router.`}function Vn(e){let t=x.useContext(Ze);return T(t,Bn(e)),t}function Hn(e){let t=x.useContext(Qe);return T(t,Bn(e)),t}function Un(e,{target:t,replace:n,mask:r,state:i,preventScrollReset:a,relative:o,viewTransition:s,defaultShouldRevalidate:c,useTransitions:l}={}){let u=vt(),d=ht(),f=bt(e,{relative:o});return x.useCallback(p=>{if(tn(p,t)){p.preventDefault();let t=n===void 0?se(d)===se(f):n,m=()=>u(e,{replace:t,mask:r,state:i,preventScrollReset:a,relative:o,viewTransition:s,defaultShouldRevalidate:c});l?x.startTransition(()=>m()):m()}},[d,u,f,n,r,i,t,e,a,o,s,c,l])}var Wn=0,Gn=()=>`__${String(++Wn)}__`;function Kn(){let{router:e}=Vn(`useSubmit`),{basename:t}=x.useContext(it),n=Ft(),r=e.fetch,i=e.navigate;return x.useCallback(async(e,a={})=>{let{action:o,method:s,encType:c,formData:l,body:u}=sn(e,t);if(a.navigate===!1){let e=a.fetcherKey||Gn();await r(e,n,a.action||o,{defaultShouldRevalidate:a.defaultShouldRevalidate,preventScrollReset:a.preventScrollReset,formData:l,body:u,formMethod:a.method||s,formEncType:a.encType||c,flushSync:a.flushSync})}else await i(a.action||o,{defaultShouldRevalidate:a.defaultShouldRevalidate,preventScrollReset:a.preventScrollReset,formData:l,body:u,formMethod:a.method||s,formEncType:a.encType||c,replace:a.replace,state:a.state,fromRouteId:n,flushSync:a.flushSync,viewTransition:a.viewTransition})},[r,i,t,n])}function qn(e,{relative:t}={}){let{basename:n}=x.useContext(it),r=x.useContext(ot);T(r,`useFormAction must be used inside a RouteContext`);let[i]=r.matches.slice(-1),a={...bt(e||`.`,{relative:t})},o=ht();if(e==null){a.search=o.search;let e=new URLSearchParams(a.search),t=e.getAll(`index`);if(t.some(e=>e===``)){e.delete(`index`),t.filter(e=>e).forEach(t=>e.append(`index`,t));let n=e.toString();a.search=n?`?${n}`:``}}return(!e||e===`.`)&&i.route.index&&(a.search=a.search?a.search.replace(/^\?/,`?index&`):`?index`),n!==`/`&&(a.pathname=a.pathname===`/`?n:Le([n,a.pathname])),se(a)}var Jn=`react-router-scroll-positions`,Yn={};function Xn(e,t,n,r){let i=null;return r&&(i=r(n===`/`?e:{...e,pathname:ke(e.pathname,n)||e.pathname},t)),i??=e.key,i}function Zn({getKey:e,storageKey:t}={}){let{router:n}=Vn(`useScrollRestoration`),{restoreScrollPosition:r,preventScrollReset:i}=Hn(`useScrollRestoration`),{basename:a}=x.useContext(it),o=ht(),s=Lt(),c=It();x.useEffect(()=>(window.history.scrollRestoration=`manual`,()=>{window.history.scrollRestoration=`auto`}),[]),Qn(x.useCallback(()=>{if(c.state===`idle`){let t=Xn(o,s,a,e);Yn[t]=window.scrollY}try{sessionStorage.setItem(t||Jn,JSON.stringify(Yn))}catch(e){re(!1,`Failed to save scroll positions in sessionStorage, <ScrollRestoration /> will not work properly (${e}).`)}window.history.scrollRestoration=`auto`},[c.state,e,a,o,s,t])),typeof document<`u`&&(x.useLayoutEffect(()=>{try{let e=sessionStorage.getItem(t||Jn);e&&(Yn=JSON.parse(e))}catch{}},[t]),x.useLayoutEffect(()=>{let t=n?.enableScrollRestoration(Yn,()=>window.scrollY,e?(t,n)=>Xn(t,n,a,e):void 0);return()=>t&&t()},[n,a,e]),x.useLayoutEffect(()=>{if(r!==!1){if(typeof r==`number`){window.scrollTo(0,r);return}try{if(o.hash){let e=document.getElementById(decodeURIComponent(o.hash.slice(1)));if(e){e.scrollIntoView();return}}}catch{re(!1,`"${o.hash.slice(1)}" is not a decodable element ID. The view will not scroll to it.`)}i!==!0&&window.scrollTo(0,0)}},[o,r,i]))}function Qn(e,t){let{capture:n}=t||{};x.useEffect(()=>{let t=n==null?void 0:{capture:n};return window.addEventListener(`pagehide`,e,t),()=>{window.removeEventListener(`pagehide`,e,t)}},[e,n])}function $n(e,{relative:t}={}){let n=x.useContext(tt);T(n!=null,"`useViewTransitionState` must be used within `react-router-dom`'s `RouterProvider`.  Did you accidentally import `RouterProvider` from `react-router`?");let{basename:r}=Vn(`useViewTransitionState`),i=bt(e,{relative:t});if(!n.isTransitioning)return!1;let a=ke(n.currentLocation.pathname,r)||n.currentLocation.pathname,o=ke(n.nextLocation.pathname,r)||n.nextLocation.pathname;return Te(i.pathname,o)!=null||Te(i.pathname,a)!=null}var k=`-ms-`,er=`-moz-`,A=`-webkit-`,tr=`comm`,nr=`rule`,rr=`decl`,ir=`@import`,ar=`@namespace`,or=`@keyframes`,sr=`@layer`,cr=Math.abs,lr=String.fromCharCode,ur=Object.assign;function dr(e,t){return hr(e,0)^45?(((t<<2^hr(e,0))<<2^hr(e,1))<<2^hr(e,2))<<2^hr(e,3):0}function fr(e){return e.trim()}function pr(e,t){return(e=t.exec(e))?e[0]:e}function j(e,t,n){return e.replace(t,n)}function mr(e,t,n){return e.indexOf(t,n)}function hr(e,t){return e.charCodeAt(t)|0}function gr(e,t,n){return e.slice(t,n)}function _r(e){return e.length}function vr(e){return e.length}function yr(e,t){return t.push(e),e}function br(e,t){return e.map(t).join(``)}function xr(e,t){return e.filter(function(e){return!pr(e,t)})}var Sr=1,Cr=1,wr=0,Tr=0,M=0,Er=``;function Dr(e,t,n,r,i,a,o,s){return{value:e,root:t,parent:n,type:r,props:i,children:a,line:Sr,column:Cr,length:o,return:``,siblings:s}}function Or(e,t){return ur(Dr(``,null,null,``,null,null,0,e.siblings),e,{length:-e.length},t)}function kr(e){for(;e.root;)e=Or(e.root,{children:[e]});yr(e,e.siblings)}function Ar(){return M}function jr(){return M=Tr>0?hr(Er,--Tr):0,Cr--,M===10&&(Cr=1,Sr--),M}function Mr(){return M=Tr<wr?hr(Er,Tr++):0,Cr++,M===10&&(Cr=1,Sr++),M}function Nr(){return hr(Er,Tr)}function Pr(){return Tr}function Fr(e,t){return gr(Er,e,t)}function Ir(e){switch(e){case 0:case 9:case 10:case 13:case 32:return 5;case 33:case 43:case 44:case 47:case 62:case 64:case 126:case 59:case 123:case 125:return 4;case 58:return 3;case 34:case 39:case 40:case 91:return 2;case 41:case 93:return 1}return 0}function Lr(e){return Sr=Cr=1,wr=_r(Er=e),Tr=0,[]}function Rr(e){return Er=``,e}function zr(e){return fr(Fr(Tr-1,Hr(e===91?e+2:e===40?e+1:e)))}function Br(e){for(;(M=Nr())&&M<33;)Mr();return Ir(e)>2||Ir(M)>3?``:` `}function Vr(e,t){for(;--t&&Mr()&&!(M<48||M>102||M>57&&M<65||M>70&&M<97););return Fr(e,Pr()+(t<6&&Nr()==32&&Mr()==32))}function Hr(e){for(;Mr();)switch(M){case e:return Tr;case 34:case 39:e!==34&&e!==39&&Hr(M);break;case 40:e===41&&Hr(e);break;case 92:Mr();break}return Tr}function Ur(e,t){for(;Mr()&&e+M!==57&&!(e+M===84&&Nr()===47););return`/*`+Fr(t,Tr-1)+`*`+lr(e===47?e:Mr())}function Wr(e){for(;!Ir(Nr());)Mr();return Fr(e,Tr)}function Gr(e){return Rr(Kr(``,null,null,null,[``],e=Lr(e),0,[0],e))}function Kr(e,t,n,r,i,a,o,s,c){for(var l=0,u=0,d=o,f=0,p=0,m=0,h=1,g=1,_=1,v=0,y=``,b=i,x=a,S=r,C=y;g;)switch(m=v,v=Mr()){case 40:if(m!=108&&hr(C,d-1)==58){mr(C+=j(zr(v),`&`,`&\f`),`&\f`,cr(l?s[l-1]:0))!=-1&&(_=-1);break}case 34:case 39:case 91:C+=zr(v);break;case 9:case 10:case 13:case 32:C+=Br(m);break;case 92:C+=Vr(Pr()-1,7);continue;case 47:switch(Nr()){case 42:case 47:yr(Jr(Ur(Mr(),Pr()),t,n,c),c),(Ir(m||1)==5||Ir(Nr()||1)==5)&&_r(C)&&gr(C,-1,void 0)!==` `&&(C+=` `);break;default:C+=`/`}break;case 123*h:s[l++]=_r(C)*_;case 125*h:case 59:case 0:switch(v){case 0:case 125:g=0;case 59+u:_==-1&&(C=j(C,/\f/g,``)),p>0&&(_r(C)-d||h===0&&m===47)&&yr(p>32?Yr(C+`;`,r,n,d-1,c):Yr(j(C,` `,``)+`;`,r,n,d-2,c),c);break;case 59:C+=`;`;default:if(yr(S=qr(C,t,n,l,u,i,s,y,b=[],x=[],d,a),a),v===123)if(u===0)Kr(C,t,S,S,b,a,d,s,x);else{switch(f){case 99:if(hr(C,3)===110)break;case 108:if(hr(C,2)===97)break;default:u=0;case 100:case 109:case 115:}u?Kr(e,S,S,r&&yr(qr(e,S,S,0,0,i,s,y,i,b=[],d,x),x),i,x,d,s,r?b:x):Kr(C,S,S,S,[``],x,0,s,x)}}l=u=p=0,h=_=1,y=C=``,d=o;break;case 58:d=1+_r(C),p=m;default:if(h<1){if(v==123)--h;else if(v==125&&h++==0&&jr()==125)continue}switch(C+=lr(v),v*h){case 38:_=u>0?1:(C+=`\f`,-1);break;case 44:s[l++]=(_r(C)-1)*_,_=1;break;case 64:Nr()===45&&(C+=zr(Mr())),f=Nr(),u=d=_r(y=C+=Wr(Pr())),v++;break;case 45:m===45&&_r(C)==2&&(h=0)}}return a}function qr(e,t,n,r,i,a,o,s,c,l,u,d){for(var f=i-1,p=i===0?a:[``],m=vr(p),h=0,g=0,_=0;h<r;++h)for(var v=0,y=gr(e,f+1,f=cr(g=o[h])),b=e;v<m;++v)(b=fr(g>0?p[v]+` `+y:j(y,/&\f/g,p[v])))&&(c[_++]=b);return Dr(e,t,n,i===0?nr:s,c,l,u,d)}function Jr(e,t,n,r){return Dr(e,t,n,tr,lr(Ar()),gr(e,2,-2),0,r)}function Yr(e,t,n,r,i){return Dr(e,t,n,rr,gr(e,0,r),gr(e,r+1,-1),r,i)}function Xr(e,t,n){switch(dr(e,t)){case 5103:return A+`print-`+e+e;case 5737:case 4201:case 3177:case 3433:case 1641:case 4457:case 2921:case 5572:case 6356:case 5844:case 3191:case 6645:case 3005:case 4215:case 6389:case 5109:case 5365:case 5621:case 3829:case 6391:case 5879:case 5623:case 6135:case 4599:return A+e+e;case 4855:return A+e.replace(`add`,`source-over`).replace(`substract`,`source-out`).replace(`intersect`,`source-in`).replace(`exclude`,`xor`)+e;case 4789:return er+e+e;case 5349:case 4246:case 4810:case 6968:case 2756:return A+e+er+e+k+e+e;case 5936:switch(hr(e,t+11)){case 114:return A+e+k+j(e,/[svh]\w+-[tblr]{2}/,`tb`)+e;case 108:return A+e+k+j(e,/[svh]\w+-[tblr]{2}/,`tb-rl`)+e;case 45:return A+e+k+j(e,/[svh]\w+-[tblr]{2}/,`lr`)+e}case 6828:case 4268:case 2903:return A+e+k+e+e;case 6165:return A+e+k+`flex-`+e+e;case 5187:return A+e+j(e,/(\w+).+(:[^]+)/,A+`box-$1$2`+k+`flex-$1$2`)+e;case 5443:return A+e+k+`flex-item-`+j(e,/flex-|-self/g,``)+(pr(e,/flex-|baseline/)?``:k+`grid-row-`+j(e,/flex-|-self/g,``))+e;case 4675:return A+e+k+`flex-line-pack`+j(e,/align-content|flex-|-self/g,``)+e;case 5548:return A+e+k+j(e,`shrink`,`negative`)+e;case 5292:return A+e+k+j(e,`basis`,`preferred-size`)+e;case 6060:return A+`box-`+j(e,`-grow`,``)+A+e+k+j(e,`grow`,`positive`)+e;case 4554:return A+j(e,/([^-])(transform)/g,`$1`+A+`$2`)+e;case 6187:return j(j(j(e,/(zoom-|grab)/,A+`$1`),/(image-set)/,A+`$1`),e,``)+e;case 5495:case 3959:return j(e,/(image-set\([^]*)/,A+"$1$`$1");case 4968:return j(j(e,/(.+:)(flex-)?(.*)/,A+`box-pack:$3`+k+`flex-pack:$3`),/space-between/,`justify`)+A+e+e;case 4200:if(!pr(e,/flex-|baseline/))return k+`grid-column-align`+gr(e,t)+e;break;case 2592:case 3360:return k+j(e,`template-`,``)+e;case 4384:case 3616:return n&&n.some(function(e,n){return t=n,pr(e.props,/grid-\w+-end/)})?~mr(e+(n=n[t].value),`span`,0)?e:k+j(e,`-start`,``)+e+k+`grid-row-span:`+(~mr(n,`span`,0)?pr(n,/\d+/):pr(n,/\d+/)-+pr(e,/\d+/))+`;`:k+j(e,`-start`,``)+e;case 4896:case 4128:return n&&n.some(function(e){return pr(e.props,/grid-\w+-start/)})?e:k+j(j(e,`-end`,`-span`),`span `,``)+e;case 4095:case 3583:case 4068:case 2532:return j(e,/(.+)-inline(.+)/,A+`$1$2`)+e;case 8116:case 7059:case 5753:case 5535:case 5445:case 5701:case 4933:case 4677:case 5533:case 5789:case 5021:case 4765:if(_r(e)-1-t>6)switch(hr(e,t+1)){case 109:if(hr(e,t+4)!==45)break;case 102:return j(e,/(.+:)(.+)-([^]+)/,`$1`+A+`$2-$3$1`+er+(hr(e,t+3)==108?`$3`:`$2-$3`))+e;case 115:return~mr(e,`stretch`,0)?Xr(j(e,`stretch`,`fill-available`),t,n)+e:e}break;case 5152:case 5920:return j(e,/(.+?):(\d+)(\s*\/\s*(span)?\s*(\d+))?(.*)/,function(t,n,r,i,a,o,s){return k+n+`:`+r+s+(i?k+n+`-span:`+(a?o:o-+r)+s:``)+e});case 4949:if(hr(e,t+6)===121)return j(e,`:`,`:`+A)+e;break;case 6444:switch(hr(e,hr(e,14)===45?18:11)){case 120:return j(e,/(.+:)([^;\s!]+)(;|(\s+)?!.+)?/,`$1`+A+(hr(e,14)===45?`inline-`:``)+`box$3$1`+A+`$2$3$1`+k+`$2box$3`)+e;case 100:return j(e,`:`,`:`+k)+e}break;case 5719:case 2647:case 2135:case 3927:case 2391:return j(e,`scroll-`,`scroll-snap-`)+e}return e}function Zr(e,t){for(var n=``,r=0;r<e.length;r++)n+=t(e[r],r,e,t)||``;return n}function Qr(e,t,n,r){switch(e.type){case sr:if(e.children.length)break;case ir:case ar:case rr:return e.return=e.return||e.value;case tr:return``;case or:return e.return=e.value+`{`+Zr(e.children,r)+`}`;case nr:if(!_r(e.value=e.props.join(`,`)))return``}return _r(n=Zr(e.children,r))?e.return=e.value+`{`+n+`}`:``}function $r(e){var t=vr(e);return function(n,r,i,a){for(var o=``,s=0;s<t;s++)o+=e[s](n,r,i,a)||``;return o}}function ei(e){return function(t){t.root||(t=t.return)&&e(t)}}function ti(e,t,n,r){if(e.length>-1&&!e.return)switch(e.type){case rr:e.return=Xr(e.value,e.length,n);return;case or:return Zr([Or(e,{value:j(e.value,`@`,`@`+A)})],r);case nr:if(e.length)return br(n=e.props,function(t){switch(pr(t,r=/(::plac\w+|:read-\w+)/)){case`:read-only`:case`:read-write`:kr(Or(e,{props:[j(t,/:(read-\w+)/,`:`+er+`$1`)]})),kr(Or(e,{props:[t]})),ur(e,{props:xr(n,r)});break;case`::placeholder`:kr(Or(e,{props:[j(t,/:(plac\w+)/,`:`+A+`input-$1`)]})),kr(Or(e,{props:[j(t,/:(plac\w+)/,`:`+er+`$1`)]})),kr(Or(e,{props:[j(t,/:(plac\w+)/,k+`input-$1`)]})),kr(Or(e,{props:[t]})),ur(e,{props:xr(n,r)});break}return``})}}var ni=g(),ri=typeof process<`u`&&({}.REACT_APP_SC_ATTR||{}.SC_ATTR)||`data-styled`,ii=`active`,ai=`data-styled-version`,oi=`6.4.3`,si=`/*!sc*/
`,ci=typeof window<`u`&&typeof document<`u`;function li(e){if(typeof process<`u`){let t={}[e];if(t!==void 0&&t!==``)return t!==`false`}}var ui=!!(typeof SC_DISABLE_SPEEDY==`boolean`?SC_DISABLE_SPEEDY:li(`REACT_APP_SC_DISABLE_SPEEDY`)??li(`SC_DISABLE_SPEEDY`)??(typeof process<`u`&&!1)),di=`sc-keyframes-`,fi={};function pi(e,...t){return Error(`An error occurred. See https://github.com/styled-components/styled-components/blob/main/packages/styled-components/src/utils/errors.md#${e} for more information.${t.length>0?` Args: ${t.join(`, `)}`:``}`)}var mi=new Map,hi=new Map,gi=1,_i=e=>{if(mi.has(e))return mi.get(e);for(;hi.has(gi);)gi++;let t=gi++;return mi.set(e,t),hi.set(t,e),t},vi=e=>hi.get(e),yi=(e,t)=>{gi=t+1,mi.set(e,t),hi.set(t,e)},bi=Object.freeze([]),xi=Object.freeze({});function Si(e,t,n=xi){return e.theme!==n.theme&&e.theme||t||n.theme}var Ci=/[!"#$%&'()*+,./:;<=>?@[\\\]^`{|}~-]+/g,wi=/(^-|-$)/g;function Ti(e){return e.replace(Ci,`-`).replace(wi,``)}var Ei=/(a)(d)/gi,Di=e=>String.fromCharCode(e+(e>25?39:97));function Oi(e){let t,n=``;for(t=Math.abs(e);t>52;t=t/52|0)n=Di(t%52)+n;return(Di(t%52)+n).replace(Ei,`$1-$2`)}var ki=5381,Ai=(e,t)=>{let n=t.length;for(;n;)e=33*e^t.charCodeAt(--n);return e},ji=e=>Ai(ki,e);function Mi(e){return Oi(ji(e)>>>0)}function Ni(e){return e.displayName||e.name||`Component`}function Pi(e){return typeof e==`string`&&!0}function Fi(e){return Pi(e)?`styled.${e}`:`Styled(${Ni(e)})`}var Ii=Symbol.for(`react.memo`),Li=Symbol.for(`react.forward_ref`),Ri={contextType:!0,defaultProps:!0,displayName:!0,getDerivedStateFromError:!0,getDerivedStateFromProps:!0,propTypes:!0,type:!0},zi={name:!0,length:!0,prototype:!0,caller:!0,callee:!0,arguments:!0,arity:!0},N={$$typeof:!0,compare:!0,defaultProps:!0,displayName:!0,propTypes:!0,type:!0},P={[Li]:{$$typeof:!0,render:!0,defaultProps:!0,displayName:!0,propTypes:!0},[Ii]:N};function Bi(e){return(`type`in(t=e)&&t.type.$$typeof)===Ii?N:`$$typeof`in e?P[e.$$typeof]:Ri;var t}var Vi=Object.defineProperty,Hi=Object.getOwnPropertyNames,Ui=Object.getOwnPropertySymbols,Wi=Object.getOwnPropertyDescriptor,Gi=Object.getPrototypeOf,Ki=Object.prototype;function qi(e,t,n){if(typeof t!=`string`){let r=Gi(t);r&&r!==Ki&&qi(e,r,n);let i=Hi(t).concat(Ui(t)),a=Bi(e),o=Bi(t);for(let r=0;r<i.length;++r){let s=i[r];if(!(s in zi||n&&n[s]||o&&s in o||a&&s in a)){let n=Wi(t,s);try{Vi(e,s,n)}catch{}}}}return e}function Ji(e){return typeof e==`function`}var Yi=Symbol.for(`react.forward_ref`);function Xi(e){return e!=null&&(typeof e==`object`||typeof e==`function`)&&e.$$typeof===Yi&&`styledComponentId`in e}function Zi(e,t){return e&&t?e+` `+t:e||t||``}function Qi(e,t){return e.join(t||``)}function $i(e){return typeof e==`object`&&!!e&&e.constructor.name===Object.name&&!(`props`in e&&e.$$typeof)}function ea(e,t,n=!1){if(!n&&!$i(e)&&!Array.isArray(e))return t;if(Array.isArray(t))for(let n=0;n<t.length;n++)e[n]=ea(e[n],t[n]);else if($i(t))for(let n in t)e[n]=ea(e[n],t[n]);return e}function ta(e,t){Object.defineProperty(e,"toString",{value:t})}var na=class{constructor(e){this.groupSizes=new Uint32Array(512),this.length=512,this.tag=e,this._cGroup=0,this._cIndex=0}indexOfGroup(e){if(e===this._cGroup)return this._cIndex;let t=this._cIndex;if(e>this._cGroup)for(let n=this._cGroup;n<e;n++)t+=this.groupSizes[n];else for(let n=this._cGroup-1;n>=e;n--)t-=this.groupSizes[n];return this._cGroup=e,this._cIndex=t,t}insertRules(e,t){if(e>=this.groupSizes.length){let t=this.groupSizes,n=t.length,r=n;for(;e>=r;)if(r<<=1,r<0)throw pi(16,`${e}`);this.groupSizes=new Uint32Array(r),this.groupSizes.set(t),this.length=r;for(let e=n;e<r;e++)this.groupSizes[e]=0}let n=this.indexOfGroup(e+1),r=0;for(let i=0,a=t.length;i<a;i++)this.tag.insertRule(n,t[i])&&(this.groupSizes[e]++,n++,r++);r>0&&this._cGroup>e&&(this._cIndex+=r)}clearGroup(e){if(e<this.length){let t=this.groupSizes[e],n=this.indexOfGroup(e),r=n+t;this.groupSizes[e]=0;for(let e=n;e<r;e++)this.tag.deleteRule(n);t>0&&this._cGroup>e&&(this._cIndex-=t)}}getGroup(e){let t=``;if(e>=this.length||this.groupSizes[e]===0)return t;let n=this.groupSizes[e],r=this.indexOfGroup(e),i=r+n;for(let e=r;e<i;e++)t+=this.tag.getRule(e)+si;return t}},ra=`style[${ri}][${ai}="${oi}"]`,ia=RegExp(`^${ri}\\.g(\\d+)\\[id="([\\w\\d-]+)"\\].*?"([^"]*)`),aa=e=>typeof ShadowRoot<`u`&&e instanceof ShadowRoot||`host`in e&&e.nodeType===11,oa=e=>{if(!e)return document;if(aa(e))return e;if(`getRootNode`in e){let t=e.getRootNode();if(aa(t))return t}return document},sa=(e,t,n)=>{let r=n.split(`,`),i;for(let n=0,a=r.length;n<a;n++)(i=r[n])&&e.registerName(t,i)},ca=(e,t)=>{let n=(t.textContent??``).split(si),r=[];for(let t=0,i=n.length;t<i;t++){let i=n[t].trim();if(!i)continue;let a=i.match(ia);if(a){let t=0|parseInt(a[1],10),n=a[2];t!==0&&(yi(n,t),sa(e,n,a[3]),e.getTag().insertRules(t,r)),r.length=0}else r.push(i)}},la=e=>{let t=oa(e.options.target).querySelectorAll(ra);for(let n=0,r=t.length;n<r;n++){let r=t[n];r&&r.getAttribute(ri)!==ii&&(ca(e,r),r.parentNode&&r.parentNode.removeChild(r))}},ua=!1;function da(){if(!1!==ua)return ua;if(typeof document<`u`){let e=document.head.querySelector(`meta[property="csp-nonce"]`);if(e)return ua=e.nonce||e.getAttribute(`content`)||void 0;let t=document.head.querySelector(`meta[name="sc-nonce"]`);if(t)return ua=t.getAttribute(`content`)||void 0}return ua=typeof __webpack_nonce__<`u`?__webpack_nonce__:void 0}var F=(e,t)=>{let n=document.head,r=e||n,i=document.createElement(`style`),a=(e=>{let t=Array.from(e.querySelectorAll(`style[${ri}]`));return t[t.length-1]})(r),o=a===void 0?null:a.nextSibling;i.setAttribute(ri,ii),i.setAttribute(ai,oi);let s=t||da();return s&&i.setAttribute(`nonce`,s),r.insertBefore(i,o),i},fa=class{constructor(e,t){this.element=F(e,t),this.element.appendChild(document.createTextNode(``)),this.sheet=(e=>{if(e.sheet)return e.sheet;let t=e.getRootNode().styleSheets??document.styleSheets;for(let n=0,r=t.length;n<r;n++){let r=t[n];if(r.ownerNode===e)return r}throw pi(17)})(this.element),this.length=0}insertRule(e,t){try{return this.sheet.insertRule(t,e),this.length++,!0}catch{return!1}}deleteRule(e){this.sheet.deleteRule(e),this.length--}getRule(e){let t=this.sheet.cssRules[e];return t&&t.cssText?t.cssText:``}},pa=class{constructor(e,t){this.element=F(e,t),this.nodes=this.element.childNodes,this.length=0}insertRule(e,t){if(e<=this.length&&e>=0){let n=document.createTextNode(t);return this.element.insertBefore(n,this.nodes[e]||null),this.length++,!0}return!1}deleteRule(e){this.element.removeChild(this.nodes[e]),this.length--}getRule(e){return e<this.length?this.nodes[e].textContent:``}},ma=ci,ha={isServer:!ci,useCSSOMInjection:!ui},ga=class e{static registerId(e){return _i(e)}constructor(e=xi,t={},n){this.options=Object.assign(Object.assign({},ha),e),this.gs=t,this.keyframeIds=new Set,this.names=new Map(n),this.server=!!e.isServer,!this.server&&ci&&ma&&(ma=!1,la(this)),ta(this,()=>(e=>{let t=e.getTag(),{length:n}=t,r=``;for(let i=0;i<n;i++){let n=vi(i);if(n===void 0)continue;let a=e.names.get(n);if(a===void 0||!a.size)continue;let o=t.getGroup(i);if(o.length===0)continue;let s=ri+`.g`+i+`[id="`+n+`"]`,c=``;for(let e of a)e.length>0&&(c+=e+`,`);r+=o+s+`{content:"`+c+`"}/*!sc*/
`}return r})(this))}rehydrate(){!this.server&&ci&&la(this)}reconstructWithOptions(t,n=!0){let r=new e(Object.assign(Object.assign({},this.options),t),this.gs,n&&this.names||void 0);return r.keyframeIds=new Set(this.keyframeIds),!this.server&&ci&&t.target!==this.options.target&&oa(this.options.target)!==oa(t.target)&&la(r),r}allocateGSInstance(e){return this.gs[e]=(this.gs[e]||0)+1}getTag(){return this.tag||=(e=(({useCSSOMInjection:e,target:t,nonce:n})=>e?new fa(t,n):new pa(t,n))(this.options),new na(e));var e}hasNameForId(e,t){var n;return(n=this.names.get(e)?.has(t))!=null&&n}registerName(e,t){_i(e),e.startsWith(di)&&this.keyframeIds.add(e);let n=this.names.get(e);n?n.add(t):this.names.set(e,new Set([t]))}insertRules(e,t,n){this.registerName(e,t),this.getTag().insertRules(_i(e),n)}clearNames(e){this.names.has(e)&&this.names.get(e).clear()}clearRules(e){this.getTag().clearGroup(_i(e)),this.clearNames(e)}clearTag(){this.tag=void 0}},_a=new WeakSet,va={animationIterationCount:1,aspectRatio:1,borderImageOutset:1,borderImageSlice:1,borderImageWidth:1,columnCount:1,columns:1,flex:1,flexGrow:1,flexShrink:1,gridRow:1,gridRowEnd:1,gridRowSpan:1,gridRowStart:1,gridColumn:1,gridColumnEnd:1,gridColumnSpan:1,gridColumnStart:1,fontWeight:1,lineHeight:1,opacity:1,order:1,orphans:1,scale:1,tabSize:1,widows:1,zIndex:1,zoom:1,WebkitLineClamp:1,fillOpacity:1,floodOpacity:1,stopOpacity:1,strokeDasharray:1,strokeDashoffset:1,strokeMiterlimit:1,strokeOpacity:1,strokeWidth:1};function ya(e,t){return t==null||typeof t==`boolean`||t===``?``:typeof t!=`number`||t===0||e in va||e.startsWith(`--`)?String(t).trim():t+`px`}var ba=47;function xa(e){if(e.charCodeAt(0)===45&&e.charCodeAt(1)===45)return e;let t=``;for(let n=0;n<e.length;n++){let r=e.charCodeAt(n);t+=r>=65&&r<=90?`-`+String.fromCharCode(r+32):e[n]}return t.startsWith(`ms-`)?`-`+t:t}var Sa=Symbol.for(`sc-keyframes`);function Ca(e){return typeof e==`object`&&!!e&&Sa in e}function wa(e){return Ji(e)&&!(e.prototype&&e.prototype.isReactComponent)}var Ta=e=>e==null||!1===e||e===``,Ea=Symbol.for(`react.client.reference`);function Da(e){return e.$$typeof===Ea}function Oa(e,t){for(let n in e){let r=e[n];e.hasOwnProperty(n)&&!Ta(r)&&(Array.isArray(r)&&_a.has(r)||Ji(r)?t.push(xa(n)+`:`,r,`;`):$i(r)?(t.push(n+` {`),Oa(r,t),t.push(`}`)):t.push(xa(n)+`: `+ya(n,r)+`;`))}}function ka(e,t,n,r,i=[]){if(Ta(e))return i;let a=typeof e;if(a===`string`)return i.push(e),i;if(a===`function`)return Da(e)?i:wa(e)&&t?ka(e(t),t,n,r,i):(i.push(e),i);if(Array.isArray(e)){for(let a=0;a<e.length;a++)ka(e[a],t,n,r,i);return i}return Xi(e)?(i.push(`.${e.styledComponentId}`),i):Ca(e)?(n?(e.inject(n,r),i.push(e.getName(r))):i.push(e),i):Da(e)?i:$i(e)&&e.toString===Object.prototype.toString?(Oa(e,i),i):(i.push(e.toString()),i)}var Aa=ji(oi),ja=class{constructor(e,t,n){this.rules=e,this.componentId=t,this.baseHash=Ai(Aa,t),this.baseStyle=n,ga.registerId(t)}generateAndInjectStyles(e,t,n){let r=this.baseStyle?this.baseStyle.generateAndInjectStyles(e,t,n):``;{let i=``;for(let r=0;r<this.rules.length;r++){let a=this.rules[r];if(typeof a==`string`)i+=a;else if(a)if(wa(a)){let r=a(e);typeof r==`string`?i+=r:r!=null&&!1!==r&&(i+=Qi(ka(r,e,t,n)))}else i+=Qi(ka(a,e,t,n))}if(i){this.dynamicNameCache||=new Map;let e=n.hash?n.hash+i:i,a=this.dynamicNameCache.get(e);if(!a){if(a=Oi(Ai(Ai(this.baseHash,n.hash),i)>>>0),this.dynamicNameCache.size>=200){let e=this.dynamicNameCache.keys().next().value;e!==void 0&&this.dynamicNameCache.delete(e)}this.dynamicNameCache.set(e,a)}if(!t.hasNameForId(this.componentId,a)){let e=n(i,`.`+a,void 0,this.componentId);t.insertRules(this.componentId,a,e)}r=Zi(r,a)}}return r}},Ma=/&/g;function Na(e,t){let n=0;for(;--t>=0&&e.charCodeAt(t)===92;)n++;return!(1&~n)}function Pa(e){let t=e.length,n=``,r=0,i=0,a=0,o=!1,s=!1;for(let c=0;c<t;c++){let l=e.charCodeAt(c);if(a!==0||o||l!==ba||e.charCodeAt(c+1)!==42)if(o)l===42&&e.charCodeAt(c+1)===ba&&(o=!1,c++);else if(l!==34&&l!==39||Na(e,c)){if(a===0)if(l===123)i++;else if(l===125){if(i--,i<0){s=!0;let n=c+1;for(;n<t;){let t=e.charCodeAt(n);if(t===59||t===10)break;n++}n<t&&e.charCodeAt(n)===59&&n++,i=0,c=n-1,r=n;continue}i===0&&(n+=e.substring(r,c+1),r=c+1)}else l===59&&i===0&&(n+=e.substring(r,c+1),r=c+1)}else a===0?a=l:a===l&&(a=0);else o=!0,c++}return s||i!==0||a!==0?(r<t&&i===0&&a===0&&(n+=e.substring(r)),n):e}function Fa(e,t){let n=t+` `,r=`,`+n;for(let i=0;i<e.length;i++){let a=e[i];if(a.type===`rule`){a.value=(n+a.value).replaceAll(`,`,r);let e=a.props,t=[];for(let r=0;r<e.length;r++)t[r]=n+e[r];a.props=t}Array.isArray(a.children)&&a.type!==`@keyframes`&&Fa(a.children,t)}return e}function Ia({options:e=xi,plugins:t=bi}=xi){let n,r,i,a=(e,t,i)=>i.startsWith(r)&&i.endsWith(r)&&i.replaceAll(r,``).length>0?`.${n}`:e,o=t.slice();o.push(e=>{e.type===`rule`&&e.value.includes(`&`)&&(i||=RegExp(`\\${r}\\b`,`g`),e.props[0]=e.props[0].replace(Ma,r).replace(i,a))}),e.prefix&&o.push(ti),o.push(Qr);let s=[],c=$r(o.concat(ei(e=>s.push(e)))),l=(t,a=``,o=``,l=`&`)=>{n=l,r=a,i=void 0;let u=function(e){let t=e.indexOf(`//`)!==-1,n=e.indexOf(`}`)!==-1;if(!t&&!n)return e;if(!t)return Pa(e);let r=e.length,i=``,a=0,o=0,s=0,c=0,l=0,u=!1;for(;o<r;){let t=e.charCodeAt(o);if(t!==34&&t!==39||Na(e,o))if(s===0)if(t===ba&&o+1<r&&e.charCodeAt(o+1)===42){for(o+=2;o+1<r&&(e.charCodeAt(o)!==42||e.charCodeAt(o+1)!==ba);)o++;o+=2}else if(t!==40)if(t!==41)if(c>0)o++;else if(t===42&&o+1<r&&e.charCodeAt(o+1)===ba)i+=e.substring(a,o),o+=2,a=o,u=!0;else if(t===ba&&o+1<r&&e.charCodeAt(o+1)===ba){for(i+=e.substring(a,o);o<r&&e.charCodeAt(o)!==10;)o++;a=o,u=!0}else t===123?l++:t===125&&l--,o++;else c>0&&c--,o++;else c++,o++;else o++;else s===0?s=t:s===t&&(s=0),o++}return u?(a<r&&(i+=e.substring(a)),l===0?i:Pa(i)):l===0?e:Pa(e)}(t),d=Gr(o||a?o+` `+a+` { `+u+` }`:u);return e.namespace&&(d=Fa(d,e.namespace)),s=[],Zr(d,c),s},u=e,d=ki;for(let e=0;e<t.length;e++)t[e].name||pi(15),d=Ai(d,t[e].name);return u!=null&&u.namespace&&(d=Ai(d,u.namespace)),u!=null&&u.prefix&&(d=Ai(d,`p`)),l.hash=d===ki?``:d.toString(),l}var La=new ga,Ra=Ia(),za=x.createContext({shouldForwardProp:void 0,styleSheet:La,stylis:Ra,stylisPlugins:void 0});za.Consumer;function Ba(){return x.useContext(za)}var Va=x.createContext(void 0);Va.Consumer;var Ha=Object.prototype.hasOwnProperty,Ua={};function Wa(e,t){let n=typeof e==`string`?Ti(e):`sc`;Ua[n]=(Ua[n]||0)+1;let r=n+`-`+Mi(oi+n+Ua[n]);return t?t+`-`+r:r}function Ga(e,t,n){let r=Xi(e),i=e,a=!Pi(e),{attrs:o=bi,componentId:s=Wa(t.displayName,t.parentComponentId),displayName:c=Fi(e)}=t,l=t.displayName&&t.componentId?Ti(t.displayName)+`-`+t.componentId:t.componentId||s,u=r&&i.attrs?i.attrs.concat(o).filter(Boolean):o,{shouldForwardProp:d}=t;if(r&&i.shouldForwardProp){let e=i.shouldForwardProp;if(t.shouldForwardProp){let n=t.shouldForwardProp;d=(t,r)=>e(t,r)&&n(t,r)}else d=e}let f=new ja(n,l,r?i.componentStyle:void 0);function p(e,t){return function(e,t,n){let{attrs:r,componentStyle:i,defaultProps:a,foldedComponentIds:o,styledComponentId:s,target:c}=e,l=x.useContext(Va),u=Ba(),d=e.shouldForwardProp||u.shouldForwardProp,f=Si(t,l,a)||xi,p,m;{let e=x.useRef(null),n=e.current;if(n!==null&&n[1]===f&&n[2]===u.styleSheet&&n[3]===u.stylis&&n[7]===i&&function(e,t,n){let r=e,i=t,a=0;for(let e in i)if(Ha.call(i,e)&&(a++,r[e]!==i[e]))return!1;return a===n}(n[0],t,n[4]))p=n[5],m=n[6];else{p=function(e,t,n){let r=Object.assign(Object.assign({},t),{className:void 0,theme:n}),i=e.length>1;for(let n=0;n<e.length;n++){let a=e[n],o=Ji(a)?a(i?Object.assign({},r):r):a;for(let e in o)e===`className`?r.className=Zi(r.className,o[e]):e===`style`?r.style=Object.assign(Object.assign({},r.style),o[e]):e in t&&t[e]===void 0||(r[e]=o[e])}return`className`in t&&typeof t.className==`string`&&(r.className=Zi(r.className,t.className)),r}(r,t,f),m=function(e,t,n,r){return e.generateAndInjectStyles(t,n,r)}(i,p,u.styleSheet,u.stylis);let n=0;for(let e in t)Ha.call(t,e)&&n++;e.current=[t,f,u.styleSheet,u.stylis,n,p,m,i]}}let h=p.as||c,g=function(e,t,n,r){let i={};for(let a in e)e[a]===void 0||a[0]===`$`||a===`as`||a===`theme`&&e.theme===n||(a===`forwardedAs`?i.as=e.forwardedAs:r&&!r(a,t)||(i[a]=e[a]));return i}(p,h,f,d),_=Zi(o,s);return m&&(_+=` `+m),p.className&&(_+=` `+p.className),g[Pi(h)&&h.includes(`-`)?`class`:`className`]=_,n&&(g.ref=n),(0,x.createElement)(h,g)}(m,e,t)}p.displayName=c;let m=x.forwardRef(p);return m.attrs=u,m.componentStyle=f,m.displayName=c,m.shouldForwardProp=d,m.foldedComponentIds=r?Zi(i.foldedComponentIds,i.styledComponentId):``,m.styledComponentId=l,m.target=r?i.target:e,Object.defineProperty(m,"defaultProps",{get(){return this._foldedDefaultProps},set(e){this._foldedDefaultProps=r?function(e,...t){for(let n of t)ea(e,n,!0);return e}({},i.defaultProps,e):e}}),ta(m,()=>`.${m.styledComponentId}`),a&&qi(m,e,{attrs:!0,componentStyle:!0,displayName:!0,foldedComponentIds:!0,shouldForwardProp:!0,styledComponentId:!0,target:!0}),m}var Ka=new Set(`a.abbr.address.area.article.aside.audio.b.bdi.bdo.blockquote.body.button.br.canvas.caption.cite.code.col.colgroup.data.datalist.dd.del.details.dfn.dialog.div.dl.dt.em.embed.fieldset.figcaption.figure.footer.form.h1.h2.h3.h4.h5.h6.header.hgroup.hr.html.i.iframe.img.input.ins.kbd.label.legend.li.main.map.mark.menu.meter.nav.object.ol.optgroup.option.output.p.picture.pre.progress.q.rp.rt.ruby.s.samp.search.section.select.slot.small.span.strong.sub.summary.sup.table.tbody.td.template.textarea.tfoot.th.thead.time.tr.u.ul.var.video.wbr.circle.clipPath.defs.ellipse.feBlend.feColorMatrix.feComponentTransfer.feComposite.feConvolveMatrix.feDiffuseLighting.feDisplacementMap.feDistantLight.feDropShadow.feFlood.feFuncA.feFuncB.feFuncG.feFuncR.feGaussianBlur.feImage.feMerge.feMergeNode.feMorphology.feOffset.fePointLight.feSpecularLighting.feSpotLight.feTile.feTurbulence.filter.foreignObject.g.image.line.linearGradient.marker.mask.path.pattern.polygon.polyline.radialGradient.rect.stop.svg.switch.symbol.text.textPath.tspan.use`.split(`.`));function qa(e,t){let n=[e[0]];for(let r=0,i=t.length;r<i;r+=1)n.push(t[r],e[r+1]);return n}var Ja=e=>(_a.add(e),e);function Ya(e,...t){if(Ji(e)||$i(e))return Ja(ka(qa(bi,[e,...t])));let n=e;return t.length===0&&n.length===1&&typeof n[0]==`string`?ka(n):Ja(ka(qa(n,t)))}function Xa(e,t,n=xi){if(!t)throw pi(1,t);let r=(r,...i)=>e(t,n,Ya(r,...i));return r.attrs=r=>Xa(e,t,Object.assign(Object.assign({},n),{attrs:Array.prototype.concat(n.attrs,r).filter(Boolean)})),r.withConfig=r=>Xa(e,t,Object.assign(Object.assign({},n),r)),r}var Za=e=>Xa(Ga,e),I=Za;Ka.forEach(e=>{I[e]=Za(e)});var Qa=class{constructor(e,t){this.instanceRules=new Map,this.rules=e,this.componentId=t,this.isStatic=function(e){for(let t=0;t<e.length;t+=1){let n=e[t];if(Ji(n)&&!Xi(n))return!1}return!0}(e),ga.registerId(this.componentId)}removeStyles(e,t){this.instanceRules.delete(e),this.rebuildGroup(t)}renderStyles(e,t,n,r){let i=this.componentId;if(this.isStatic){if(n.hasNameForId(i,i+e))this.instanceRules.has(e)||this.computeRules(e,t,n,r);else{let a=this.computeRules(e,t,n,r);n.insertRules(i,a.name,a.rules)}return}let a=this.instanceRules.get(e);if(this.computeRules(e,t,n,r),!n.server&&a){let t=a.rules,n=this.instanceRules.get(e).rules;if(t.length===n.length){let e=!0;for(let r=0;r<t.length;r++)if(t[r]!==n[r]){e=!1;break}if(e)return}}this.rebuildGroup(n)}computeRules(e,t,n,r){let i=Qi(ka(this.rules,t,n,r)),a={name:this.componentId+e,rules:r(i,``)};return this.instanceRules.set(e,a),a}rebuildGroup(e){let t=this.componentId;e.clearRules(t);for(let n of this.instanceRules.values())e.insertRules(t,n.name,n.rules)}};function $a(e,...t){let n=Ya(e,...t),r=`sc-global-${Mi(JSON.stringify(n))}`,i=new Qa(n,r),a=e=>{let t=Ba(),n=x.useContext(Va),a;{let e=x.useRef(null);e.current===null&&(e.current=t.styleSheet.allocateGSInstance(r)),a=e.current}t.styleSheet.server&&o(a,e,t.styleSheet,n,t.stylis);{let s=i.isStatic?[a,t.styleSheet,i]:[a,e,t.styleSheet,n,t.stylis,i],c=x.useRef(i);x.useLayoutEffect(()=>{t.styleSheet.server||(c.current!==i&&(t.styleSheet.clearRules(r),c.current=i),o(a,e,t.styleSheet,n,t.stylis))},s),x.useLayoutEffect(()=>()=>{t.styleSheet.server||i.removeStyles(a,t.styleSheet)},[a,t.styleSheet,i])}return t.styleSheet.server&&i.instanceRules.delete(a),null};function o(e,t,n,r,o){if(i.isStatic)i.renderStyles(e,fi,n,o);else{let s=Object.assign(Object.assign({},t),{theme:Si(t,r,a.defaultProps)});i.renderStyles(e,s,n,o)}}return x.memo(a)}`${ri}`,`${ri}`,`${ri}`;var eo=o((e=>{var t=Symbol.for(`react.transitional.element`),n=Symbol.for(`react.fragment`);function r(e,n,r){var i=null;if(r!==void 0&&(i=``+r),n.key!==void 0&&(i=``+n.key),`key`in n)for(var a in r={},n)a!==`key`&&(r[a]=n[a]);else r=n;return n=r.ref,{$$typeof:t,type:e,key:i,ref:n===void 0?null:n,props:r}}e.Fragment=n,e.jsx=r,e.jsxs=r})),L=o(((e,t)=>{t.exports=eo()}))(),to=I.div`
  display: flex;
  justify-content: center;
  width: 100vw;
`,no=I.div`
  display: flex;
  flex-direction: column;
  width: 100%;
  max-width: 600px;
  justify-content: flex-start;
  align-items: center;
  position: relative;
  /* @media screen and (max-width: 800px) {
    width: 100vw;
  } */
`,ro=({children:e})=>(0,L.jsx)(to,{className:`hide-scrollbar dD`,children:(0,L.jsx)(no,{children:e})}),io=[`/assets/happy-BwlvqP-u.png`,`/assets/anger-BedlEzIv.png`,`/assets/calm-B-02YFYf.png`,`/assets/excited-BtiRfmAd.png`,`/assets/fluttered-Bl4eixi1.png`,`/assets/frustrated-B_3e0z5N.png`,`/assets/panic-DEbtWB5-.png`,`/assets/proud-CHKHMoNU.png`,`/assets/sad-C7JY2ZeU.png`,`/assets/tired-Bs9vkTPn.png`,`/assets/worried-BRGaEKTJ.png`],ao=`(pointer: coarse)`,oo=()=>{let[e,t]=(0,x.useState)(()=>typeof window<`u`&&window.matchMedia(ao).matches);return(0,x.useEffect)(()=>{let e=window.matchMedia(ao),n=e=>t(e.matches);return e.addEventListener(`change`,n),t(e.matches),()=>e.removeEventListener(`change`,n)},[]),e},so=I.div`
  position: fixed;
  top: 0;
  left: 0;
  width: 26px;
  height: 26px;
  border-radius: 50%;
  display: flex;
  justify-content: center;
  pointer-events: none;
  align-items: center;
  z-index: 2000;
  border: 2px solid;
  border-color: rgba(30, 30, 30, 1);
  overflow: hidden;
  /* 첫 mousemove 전에 좌상단에 잠깐 보이는 것 방지 */
  opacity: 0;
`,co=I.img`
  width: 110%;
  height: 110%;
`,lo=()=>{let e=(0,x.useRef)(null);return(0,x.useEffect)(()=>{let t=t=>{let n=e.current;n&&(n.style.opacity=`1`,n.style.transform=`translate(${t.clientX-n.offsetWidth/2}px, ${t.clientY-n.offsetHeight/2}px)`)};return window.addEventListener(`mousemove`,t),()=>window.removeEventListener(`mousemove`,t)},[]),e},uo=()=>{let e=lo(),t=oo(),n=(0,x.useMemo)(()=>io[Math.floor(Math.random()*io.length)],[]);return t?null:(0,L.jsx)(so,{ref:e,children:(0,L.jsx)(co,{src:n,alt:``})})},fo=`/assets/logo-Cntbe1dH.png`,R=I.div`
  width: 100%;
  height: 70px;
  display: flex;
  justify-content: center;
  align-items: center;
`,po=I.img`
  height: 20px;
`,mo=()=>{let e=vt();return(0,L.jsx)(R,{className:`dD`,children:(0,L.jsx)(po,{src:fo,onClick:()=>{e(`/`,{replace:!0})}})})},z=`/assets/mojitto2-CxbYwtmp.png`,B=I.div`
  width: 100%;
  display: flex;
  flex-direction: column;
  margin-bottom: 20px;
`,ho=I.div`
  width: 100%;
  margin-top: 100px;
  height: 100px;
  display: flex;
  justify-content: center;
  align-items: center;
  margin-bottom: 40px;
`,go=I.img`
  height: 200px;
`,_o=()=>(0,L.jsx)(B,{className:`dD`,children:(0,L.jsx)(ho,{children:(0,L.jsx)(go,{src:z})})}),vo=I.div`
  text-align: center;
  line-height: 1.7;
  font-weight: 500;
  font-family: "GmarketSans";
  margin-bottom: 10px;
  font-size: 12px;
`,yo=({children:e})=>(0,L.jsx)(vo,{className:`dD`,children:e}),bo=I.div`
  width: 100%;
  height: 10px;
`,xo=()=>(0,L.jsx)(bo,{}),So=I.div`
  width: 100%;
  display: flex;
  flex-direction: column;
  align-items: center;
  padding: 0px 15px;
  margin-bottom: 20px;
`,V=I.div`
  width: 100%;
  max-width: 250px;
  height: 50px;
  display: flex;
  color: rgba(255, 255, 255, 0.5);
  background-color: rgba(42, 41, 41, 1);
  margin-bottom: 15px;
  border-radius: 10px;
  transition: 0.5s ease-in-out;
  border: 2px solid;
  border-color: rgba(42, 41, 41, 1);
  font-weight: 500;
  &:hover {
    border-color: ${e=>e.$isTouch?`rgba(42, 41, 41, 1)`:`rgba(255, 255, 255, 1)`};
    color: ${e=>e.$isTouch?`rgba(255, 255, 255, 0.5)`:`rgba(255, 255, 255, 1)`};
  }
`,Co=I.a`
  width: 100%;
  height: 100%;
  display: flex;
  justify-content: center;
  align-items: center;
`,wo=({title:e,dataArray:t})=>{let n=oo();return(0,L.jsxs)(So,{children:[(0,L.jsx)(yo,{children:e}),t.map(e=>(0,L.jsx)(V,{$isTouch:n,children:(0,L.jsx)(Co,{href:e.url,target:`_blank`,rel:`noreferrer`,children:e.label})},e.url+e.label))]})},To={download:[{url:`https://apps.apple.com/app/id1631717082`,label:`Apple Appstore`},{url:`https://play.google.com/store/apps/details?id=co.teamblender.mojitto`,label:`Google Playstore`}],channel:[{url:`https://www.instagram.com/mojitto_official/`,label:`Instagram`}]},Eo=I.div`
  width: 100%;
  display: flex;
  justify-content: center;
  text-align: center;
  line-height: 1.5;
  font-size: 12px;
  color: rgba(185, 185, 185, 0.5);
  margin-top: 20px;
  margin-bottom: 30px;
`,Do=()=>(0,L.jsx)(Eo,{className:`dD`,children:`©MOJITTO ALL RIGHTS RESERVED.`}),Oo=I.div`
  width: 100%;
  display: flex;
  flex-direction: column;
  align-items: center;
  padding: 0px 15px;
  margin-bottom: 40px;
`,ko=I.div`
  line-height: 1.7;
  text-align: center;
  color: rgba(255, 255, 255, 0.5);
`,Ao=()=>(0,L.jsxs)(Oo,{children:[(0,L.jsx)(yo,{children:`About Mojitto`}),(0,L.jsxs)(ko,{children:[`Mojitto is a fairy who creates`,(0,L.jsx)(`p`,{}),`cocktails out of emotions.`,(0,L.jsx)(xo,{}),`Adorable and full of fun,`,(0,L.jsx)(`p`,{}),`Mojitto is also an outstanding mixologist.`,(0,L.jsx)(xo,{}),`If you share your emotions,`,(0,L.jsx)(`p`,{}),`Mojitto will make the perfect cocktail`,(0,L.jsx)(`p`,{}),`to help you reflect on your day! `,(0,L.jsx)(xo,{}),`So, instead of bottling up your emotions,`,(0,L.jsx)(`p`,{}),`Why not share them with Mojtto?`]})]}),jo=I.nav`
  width: 100%;
  display: flex;
  justify-content: center;
  flex-wrap: wrap;
  gap: 4px 0;
  text-align: center;
  line-height: 1.6;
  font-size: 13px;
  color: rgba(185, 185, 185, 0.5);
  margin-top: 30px;
  padding: 0 16px;
`,H=I.span`
  white-space: nowrap;
  a {
    color: rgba(255, 255, 255, 0.6);
    transition: color 0.3s ease-in-out;
  }
  a:hover {
    color: rgba(255, 255, 255, 1);
  }
  & + &::before {
    content: "·";
    margin: 0 8px;
  }
`,Mo=()=>(0,L.jsxs)(jo,{"aria-label":`약관과 방침`,children:[(0,L.jsx)(H,{children:(0,L.jsx)(In,{to:`/privacy`,children:`개인정보처리방침`})}),(0,L.jsx)(H,{children:(0,L.jsx)(`a`,{href:`/terms/`,children:`이용약관`})}),(0,L.jsx)(H,{children:(0,L.jsx)(`a`,{href:`/delete-account/`,children:`라운지 계정 삭제`})})]}),No=()=>(0,L.jsxs)(ro,{children:[(0,L.jsx)(uo,{}),(0,L.jsx)(mo,{}),(0,L.jsx)(_o,{}),(0,L.jsx)(Ao,{}),(0,L.jsx)(wo,{title:`App Download`,dataArray:To.download}),(0,L.jsx)(wo,{title:`Channel`,dataArray:To.channel}),(0,L.jsx)(Mo,{}),(0,L.jsx)(Do,{})]}),Po=Date.parse(`2027-01-08T00:00:00+09:00`),Fo=Date.parse(`2027-01-17T00:00:00+09:00`);function Io(e,t=Date.now()){return t>=e}var Lo=2147483647;function Ro(e){let[t,n]=(0,x.useState)(()=>Io(e));return(0,x.useEffect)(()=>{if(t)return;let r,i=()=>{if(window.clearTimeout(r),Io(e)){n(!0);return}let t=Math.min(e-Date.now()+50,Lo);r=window.setTimeout(i,t)};return i(),document.addEventListener(`visibilitychange`,i),window.addEventListener(`focus`,i),()=>{window.clearTimeout(r),document.removeEventListener(`visibilitychange`,i),window.removeEventListener(`focus`,i)}},[e,t]),t}var zo={ko:`모지또 개인정보처리방침이 2027년 1월 8일부터 바뀝니다. 칵테일 주문에 주문서 링크가 생기기 때문입니다. 주문서 링크를 만들어 보내면, 그 링크를 가진 사람은 누구나 로그인하지 않아도 내 라운지 이름과 고른 감정, 적은 글을 볼 수 있습니다(주문한 때부터 24시간까지). 주문서 링크로 칵테일을 만들어 주는 사람은 로그인하지 않습니다. 직접 적은 이름과 고른 칵테일, 한마디를 저장하고, 주문한 사람에게만 보여 줍니다. 주문한 사람이 지우거나 탈퇴할 때까지 남으며, 신고되면 운영자가 이름과 한마디를 확인합니다. 주문서 링크를 만들거나 링크로 칵테일을 만들어 주지 않으면 달라지는 것은 없습니다. 그 밖의 내용은 바뀌지 않습니다. 궁금한 점은 mojitto.bar@gmail.com 으로 보내 주세요.`,en:`Mojitto's Privacy Policy will change on January 8, 2027, because order links are coming to Cocktail Order. If you make an order link and send it, anyone who has the link can see your Lounge name, the emotions you picked and the text you wrote without signing in (until 24 hours after the order was placed). People who make a cocktail through an order link don't sign in. We store the name they type, the cocktail they pick and their short message, and show them only to the person who ordered. They are kept until the person who ordered deletes them or their account, and if one is reported, our operator checks the name and the short message. If you don't make an order link or make a cocktail through one, nothing changes for you. Nothing else changes. Questions: mojitto.bar@gmail.com.`},Bo={ko:`모지또 개인정보처리방침이 2027년 1월 17일부터 바뀝니다. 회사는 메타(인스타그램·페이스북)에 모지또 광고를 냅니다. 그래서 광고를 보고 앱을 설치했는지, 첫 칵테일을 받았는지, 골드를 결제했는지 재기 위해, 앱(Android 2.5·iPhone 2.6부터)이 앱을 설치하거나 열 때와 이런 일이 있을 때 그 신호와 기기 정보를 메타에 보낸다는 내용을 더합니다. 일기 내용·사진·감정과 광고식별자는 보내지 않습니다. (12월 17일 처음 알린 내용에 iPhone 앱 2.6을 더했습니다.) 원하지 않으면 더보기 › 앱 정보 › 이용 통계·오류 정보에서 이용 통계를 끌 수 있고, 끄면 메타로 보내는 것도 멈춥니다. 그 밖의 내용은 바뀌지 않습니다. 이번 개정은 이용자가 따로 켜지 않아도 새로 모으는 항목이 생기는 변경이라, 방침 제19항에 따라 시행 30일 전부터 알립니다. 궁금한 점은 mojitto.bar@gmail.com 으로 보내 주세요.`,en:`Mojitto's Privacy Policy will change on January 17, 2027. We run Mojitto ads on Meta (Instagram and Facebook). So we are adding that, to measure whether people who saw an ad installed the app, got their first cocktail or paid for Gold, the app (Android 2.5 and iPhone 2.6 and later) sends those signals and device information to Meta when the app is installed or opened and when these things happen. It never sends your diary entries, photos, emotions or advertising IDs. (We added iPhone app version 2.6 to what we first announced on December 17.) If you don't want this, you can turn off usage statistics in More › App Information › Usage Stats · Crash Info, and sending to Meta stops too. Nothing else changes. Because this revision adds information collected without you turning anything on, we are announcing it at least 30 days in advance, as Section 19 of the Privacy Policy requires. Questions: mojitto.bar@gmail.com.`},Vo=`<h1>모지또 개인정보처리방침</h1>
<p>타파스(이하 '회사')는 「개인정보 보호법」에 따라 이용자의 개인정보를 보호하고, 이와 관련한 고충을 빠르게 처리할 수 있도록 다음과 같이 개인정보처리방침을 둡니다.</p>
<p>이 방침은 모지또 앱(Android·iOS)과 웹사이트 mojitto.bar 에 적용됩니다. 스토어에는 Google Play 에서 'Tapas Maker', App Store 에서 'Junwoo Lee'(대표자 이준우)라는 이름으로 표시됩니다.</p>
<p>○ 이 방침은 2027년 1월 17일부터 시행됩니다. (공고일 2026년 12월 17일)</p>
<h2>한눈에 보기</h2>
<ul>
<li><strong>일기는 폰에만 있습니다.</strong> 라운지에서 친구에게 보여 주기로 고른 경우가 아니면 일기 제목·본문·사진은 회사 서버로 보내지 않습니다. 감정을 누른 시각과 지난 기록은 보내지 않습니다.</li>
<li><strong>칵테일 라운지를 쓰면 일부가 서버에 갑니다.</strong> 라운지는 카카오·구글·애플로 로그인해 쓰는 기능입니다. 라운지에 들고 간 그날의 칵테일과 감정, 그리고 이용자가 직접 고른 친구에게 보여 주기로 한 라벨·스토리·사진이 서버(대한민국 서울)에 갑니다. 이 내용은 <strong>처음 들어간 때부터 24시간이 지나면 지웁니다.</strong> 다만 신고된 내용은 신고 확인을 위해 최대 90일 남습니다. 친구와 Cheers 한 기록(서로의 칵테일과 날짜, 서로 남긴 댓글)은 친구 관계가 끝날 때까지 남습니다. 라운지 계정(이름·친구 목록)은 탈퇴할 때까지 남습니다.</li>
<li><strong>칵테일 선물은 30일 뒤 지웁니다.</strong> 친구에게 링크로 칵테일 한 잔을 선물하면 선물에 담은 이름·모지또 옷·칵테일·한 마디가 서버(대한민국 서울)에 30일 보관된 뒤 지워집니다. 누가 보냈는지는 저장하지 않습니다. 링크를 가진 사람은 누구나 그 선물을 볼 수 있습니다.</li>
<li><strong>칵테일 주문은 친구가 아닌 라운지 이용자도 봅니다.</strong> 라운지에서 칵테일을 주문하면 라운지 이름과 고른 감정, 적은 글이 라운지에 로그인한 모든 이용자에게 보입니다. 칵테일을 만들어 주면 라운지 이름과 칵테일, 한마디가 보입니다. 주문서 링크를 만들어 보내면, 그 링크를 가진 사람은 누구나 로그인하지 않아도 내 라운지 이름과 고른 감정, 적은 글을 볼 수 있습니다(주문한 때부터 24시간까지). <strong>주문한 때부터 24시간이 지나면 다른 사람에게는 보이지 않습니다.</strong> 그 뒤에는 주문한 사람만 '내 주문'에서 받은 칵테일·한마디와 함께 볼 수 있고, 주문을 지우거나 탈퇴할 때까지 보관합니다. 주문은 언제든 직접 지울 수 있습니다. 일기의 글과 감정은 가져오지 않습니다.</li>
<li><strong>라운지 계정은 앱 안에서 언제든 지울 수 있습니다.</strong> 앱을 쓸 수 없을 때는 <a href="https://mojitto.bar/delete-account/">https://mojitto.bar/delete-account/</a> 의 안내대로 메일로 요청할 수 있습니다.</li>
<li><strong>이용 통계와 오류 정보는 Google Firebase로 갑니다. 앱 2.0부터는 더보기 › 앱 정보 › 이용 통계·오류 정보에서 각각 끌 수 있습니다</strong>(2.0 전의 판에는 끄는 설정이 없습니다). 일기 내용과 사진은 들어가지 않습니다. 다만 그날 받은 칵테일 종류, 감정 개수 같은 요약 값은 통계에 들어갑니다. 앱 안에는 광고가 없으며 광고식별자를 모으지 않습니다.</li>
<li><strong>메타(인스타그램·페이스북) 광고의 효과를 잽니다.</strong> 회사는 메타에 모지또 광고를 냅니다. 광고를 보고 앱을 설치했는지, 첫 칵테일을 받았는지, 골드를 결제했는지 재기 위해, 앱(Android 2.5·iPhone 2.6부터)은 앱을 설치하거나 열 때와 이런 일이 있을 때 그 신호와 기기 정보를 메타에 보냅니다. 일기 내용·사진·감정은 보내지 않습니다. 이용 통계를 끄면 메타로 보내는 것도 멈춥니다.</li>
<li>라운지는 <strong>만 14세 이상</strong>만 쓸 수 있습니다.</li>
</ul>
<p>이 요약은 이해를 돕기 위한 것이며, 자세한 내용은 아래 본문을 따릅니다.</p>
<hr />
<h2>1. 개인정보의 처리 목적</h2>
<p>회사는 다음 목적을 위해서만 개인정보를 처리합니다. 목적이 바뀌면 법에 따라 미리 알리고 필요한 절차를 밟습니다.</p>
<p>① <strong>앱 오류 진단과 문의 대응</strong><br />
앱에서 오류가 나면 원인을 찾고, 이용자의 문의(결제 문제 등)에 답하기 위해 처리합니다.</p>
<p>② <strong>골드(구독·평생 회원권) 결제 확인과 복원</strong><br />
결제가 유효한지 확인하고, 폰을 바꾸거나 앱을 다시 설치했을 때 골드를 되살리기 위해 처리합니다.</p>
<p>③ <strong>서비스 이용 통계</strong><br />
어떤 기능을 얼마나 쓰는지, 앱이 얼마나 안정적인지, 골드 결제가 어디서 막히는지 알아 서비스를 고치고 개선하기 위해 처리합니다. 일기 내용과 사진은 통계에 들어가지 않습니다. 광고나 다른 회사의 목적에는 쓰지 않습니다. 광고 성과 측정은 아래 ⑨에 따로 적었습니다.</p>
<p>④ <strong>백업 (이용자가 직접 켠 경우만)</strong><br />
기록을 이용자 본인의 클라우드 저장소에 보관하기 위해 처리합니다.</p>
<p>⑤ <strong>칵테일 라운지 제공</strong><br />
라운지 계정을 만들고 로그인을 확인합니다. 친구를 맺고, 이용자가 고른 친구에게 그날의 잔·감정·라벨·스토리를 전합니다. Cheers(짠)를 판정하고 기록하며, Cheers 한 친구에게 댓글을 전하고, 칵테일 주문과 만들어 준 칵테일을 라운지 이용자에게 보여 주고(주문 글은 앱 언어로 번역합니다), 지난 주문을 주문한 사람에게 다시 보여 주고, 라운지 알림을 보냅니다.</p>
<p>⑥ <strong>라운지를 안전하게 운영</strong><br />
신고와 차단을 처리하고, 올라온 칵테일 주문을 운영자가 확인해 부적절하면 지우고, 부정 이용을 막고(칵테일 선물을 만드는 요청이 모지또 앱에서 왔는지 확인하는 일 포함), 필요하면 라운지 이용을 멈춥니다. 서버 장애를 고치고 보안을 지킵니다.</p>
<p>⑦ <strong>만 14세 이상 확인</strong><br />
라운지는 만 14세 이상만 쓸 수 있어 그 여부를 확인합니다.</p>
<p>⑧ <strong>칵테일 선물 전달</strong><br />
이용자가 만든 칵테일 선물을 링크를 받은 사람에게 보여 주기 위해 처리합니다.</p>
<p>⑨ <strong>광고 성과 측정</strong><br />
회사가 메타(인스타그램·페이스북)에 낸 모지또 광고가 설치·첫 이용·결제로 얼마나 이어졌는지 재고, 그 광고가 모지또를 좋아할 만한 사람에게 보이도록 맞추기 위해 처리합니다.</p>
<p>회사는 위 목적에 필요한 최소한의 정보만 처리합니다.</p>
<hr />
<h2>2. 처리하는 개인정보 항목</h2>
<h3>가. 폰 안에 저장하는 정보</h3>
<p>일기 제목·본문·첨부 사진, 감정 기록과 감정을 누른 시각, 칵테일 결과, 라벨, 닉네임, 알림 시각 설정(몇 시인지는 이용 통계로 전송 — 제2항 라), 화면 잠금 비밀번호, 생체 인증 사용 설정, 쓰다 만 스토리(임시 저장), 앱 환경설정</p>
<ul>
<li>위 정보는 폰 안 저장소에만 있습니다. <strong>아래 나~바에 적은 경우를 빼고는</strong> 회사 서버로 보내지 않습니다.</li>
<li>라운지에 들고 가지 않은 날의 스토리·사진·라벨 이름, 지난 기록, 리포트, 검색어는 회사 서버로 보내지 않습니다. 다만 쉐-킷할 때마다 아래 값이 이용 통계(제2항 라)로 Google Firebase에 전송됩니다(Android·iOS 모두 · 앱 2.0부터는 이용 통계를 끄면 보내지 않습니다).
<ul>
<li>그날의 칵테일 종류</li>
<li>감정 개수와 긍정 감정 비율의 구간(정확한 수가 아니라 구간이며, 어떤 감정이었는지는 보내지 않습니다)</li>
<li>라벨을 붙였는지, 라벨 개수(그날 합계와 한 번에 붙인 최대 수), 가진 라벨 수의 구간</li>
<li>사진을 붙였는지</li>
<li>그 기록이 오늘 것인지와 며칠 전 것인지</li>
<li>쉐-킷한 시간대(몇 시인지만)</li>
<li>기록 알림이 켜졌는지와 알림 시각(몇 시인지만)</li>
<li>(Android) Google Drive 백업을 쓰는지</li>
</ul></li>
<li>생체 인증(얼굴·지문)으로 잠금을 풀 때는 폰의 시스템이 확인합니다. 앱은 성공했는지만 받고, 얼굴·지문 정보는 받지 않습니다.</li>
<li>홈·잠금 화면 위젯은 폰 안의 기록만 읽어 그림을 그립니다. 통신하지 않습니다.</li>
</ul>
<h3>나. 오류 진단과 문의 대응을 위해 회사 서버로 보내는 정보 (Android)</h3>
<p>닉네임, 기기 식별자, 오류 메시지와 오류가 난 위치, 앱 버전, 운영체제 버전, 결제 관련 오류인 경우 주문번호</p>
<ul>
<li>백업 복원이 거부된 경우에는 거부 이유와 해당 날짜만 보내고, 일기 내용은 보내지 않습니다. (예전 판 앱이 보낸 기록에 일기 내용이 섞여 있으면 서버가 저장하기 전에 날짜만 남기고 지웁니다.)</li>
<li>Android 앱은 기록 알림이 울리거나 자동 백업이 돌다가 생긴 오류도 앱을 열지 않은 때에 보냅니다.</li>
<li>※ 기기 식별자는 Android 기기 고유값(ANDROID_ID)을 되돌릴 수 없게 바꾼 값입니다. 앱을 지우면 폰에 저장된 값은 사라지지만, <strong>앱을 다시 설치하면 같은 값이 다시 만들어집니다.</strong> 폰을 초기화하면 바뀝니다. 이 값은 아래 라의 오류 정보에도 쓰일 수 있습니다.</li>
<li>※ iOS 앱은 이 항목의 정보를 보내지 않습니다. 다만 아래 라의 오류 정보(비정상 종료 기록 등)는 iOS 앱도 Google Firebase로 보냅니다.</li>
</ul>
<h3>다. 골드 결제 확인을 위해 회사 서버로 보내는 정보 (Android)</h3>
<p>닉네임, 결제 확인용 구매 토큰, 상품 종류(구독 또는 평생 회원권)</p>
<ul>
<li>※ iOS 앱은 폰 안에서 결제를 확인합니다. 결제 정보를 회사 서버로 보내지 않습니다.</li>
</ul>
<h3>라. 서비스 이용 통계와 오류 정보 (자동 수집, Android·iOS — 앱 2.0부터는 끌 수 있습니다)</h3>
<p>회사는 Google Firebase의 분석 도구(Google Analytics for Firebase)와 오류 수집 도구(Firebase Crashlytics)를 씁니다. 앱 2.0부터 끌 수 있는 것은 이용 통계와 오류 정보입니다. 아래 원격 설정의 기본 전달은 끌 수 없습니다(제7항).</p>
<ul>
<li><strong>앱 이용 기록</strong>: 기능을 썼는지, 기록한 시간대, 알림·백업 설정 여부와 알림 시각(몇 시인지만), 받은 칵테일 종류, 감정 개수와 긍정 감정 비율의 구간(감정의 종류는 넣지 않습니다), 라벨 개수와 가진 라벨 수의 구간, 사진을 붙였는지, 라운지 이용 단계와 결과(칵테일 주문을 보고, 남기고, 만들어 준 것 포함 — 이름·글·라벨 이름·검색어는 넣지 않습니다), 칵테일 선물을 열고 만들고 보낸 횟수와 고른 마음·칵테일을 직접 골랐는지·한 마디를 썼는지·보낸 앱 종류(이름·한 마디·링크는 넣지 않습니다), 화면 이동 기록(Android), 백업·복원 결과(성공·실패 종류, 걸린 시간·파일 크기·기록 수의 구간), 기록 알림이 울렸는지와 늦은 정도, 라운지 알림을 받았는지. Android 앱은 앱을 열지 않은 때에도 이용 통계를 보냅니다. 기록 알림이 울릴 때, 자동 백업이 돌 때, 라운지 알림을 받을 때 그 결과를 보냅니다. 기록 알림이 울릴 때는 그때의 정확한 알람 권한과 앱 절전 상태도 함께 보냅니다. 폰을 다시 켜거나, 앱이 업데이트되거나, 시간 설정이 바뀌는 등으로 앱이 화면 없이 켜질 때에도 앱 설정 상태와 정확한 알람 권한을 다시 적습니다. 이 값도 앱을 열지 않은 때 보내질 수 있습니다.</li>
<li><strong>앱 설정 상태</strong>: 골드 회원 여부, 칵테일 색 설정, 자동 백업 사용 여부, 라벨 사용 여부, 쉐-킷을 얼마나 자주 하는지(단계로만), 가니시 보유·착용 등</li>
<li><strong>기기 정보</strong>: 기기 모델, 운영체제 버전, 언어, 시간대, 앱 설치 식별값(앱 인스턴스 ID), Android의 경우 정확한 알람 권한과 앱 절전 상태(대기 버킷·백그라운드 제한), 2.0 전의 iOS 앱의 경우 앱 공급자용 기기 식별값(IDFV — iOS 앱 2.0부터는 보내지 않습니다)</li>
<li><strong>대략적인 위치</strong>: 접속 IP 주소로 추정한 나라·도시 (정확한 위치는 모으지 않습니다)</li>
<li><strong>오류(비정상 종료) 정보</strong>: 기기 모델, 운영체제, 메모리·저장 공간 상태, 설치 식별값, 오류 직전의 앱 이용 기록, Android의 경우 일부 기록에는 나 항목의 기기 식별자. 오류 수집 도구는 앱이 꺼지지 않았을 때에도 아래를 보냅니다.
<ul>
<li>앱을 켤 때마다 남는 세션 기록(시작 시각·설치 식별값·앱·기기 정보 — 오류 없이 쓴 비율을 셉니다, Android·iOS)</li>
<li>iOS 앱 2.0부터: 백업·복원이 실패했을 때 그 실패 종류 코드(일기 내용과 파일 이름은 보내지 않습니다)</li>
</ul></li>
<li><strong>원격 설정</strong>: 앱이 켜질 때 기능 켜짐·꺼짐과 최소 버전 값을 Google Firebase에서 받아 옵니다. 이때 설치 ID와 그 인증 정보, 앱 정보(앱 판·빌드 번호·패키지 이름), 기기 정보(운영체제 판, 언어, 기기에 설정한 나라, 시간대)가 전달됩니다. 인터넷으로 받아 오기 때문에 접속 IP 주소도 Google에 전달됩니다. 이 가운데 설치 ID와 그 인증 정보, 앱·기기 정보, 접속 IP 주소 전달은 앱이 작동하는 데 필요해 끌 수 없습니다(제7항). 이용 통계를 보내는 경우(이용 통계를 끄지 않은 경우)에는 앱을 처음 연 시각과 위 '앱 설정 상태'(골드 회원 여부 등)도 함께 전달됩니다.</li>
</ul>
<p>※ 앱 안에는 광고가 없으며 회사는 광고식별자를 모으지 않습니다. 회사는 이용자를 다른 회사 앱·웹사이트와 이어 추적하지 않습니다. 다만 앱은 메타 광고의 효과를 재기 위해 일부 신호를 메타에 보내고, 메타는 이 신호를 메타의 앱에서 광고를 보거나 누른 기록과 맞춰 봅니다(아래 타).</p>
<h3>마. 백업을 켠 경우</h3>
<ul>
<li><strong>Android — Google Drive 백업</strong>: 일기 전문과 첨부 사진이 담긴 백업 파일이 <strong>이용자 본인의 Google Drive</strong> 안 앱 전용 공간에 저장됩니다. 이 공간은 모지또 앱만 쓸 수 있고, <strong>회사도 볼 수 없습니다.</strong> 연결한 구글 메일 주소는 폰 안에만 저장합니다.</li>
<li><strong>iOS — iCloud 자동 백업</strong>: 기본은 꺼져 있습니다. 켜면 일기 전문과 사진이 담긴 백업 파일이 <strong>이용자 본인의 iCloud Drive</strong> 안 앱 전용 공간에 가장 최근 것 하나만 남습니다. 파일 앱에는 보이지 않으며, <strong>회사도 볼 수 없습니다.</strong></li>
<li><strong>파일로 백업</strong>: 이용자가 직접 고른 곳(다른 앱, 파일 등)에 백업 파일을 저장합니다. 회사 서버는 거치지 않습니다.</li>
<li>※ iPhone의 iCloud 기기 백업에는 모지또의 일기도 포함될 수 있습니다. 이는 Apple이 처리하며 앱이 보내는 것이 아닙니다.</li>
</ul>
<h3>바. 칵테일 라운지를 쓰는 경우 (로그인한 이용자만)</h3>
<p>라운지는 로그인한 이용자에게만 열립니다. 로그인하지 않으면 라운지는 아무 정보도 서버로 보내지 않습니다(로그인 없이 쓰는 칵테일 선물은 아래 카를, 로그인 없이 주문서 링크로 칵테일을 만들어 주는 경우는 아래 8)을 보세요). 라운지 정보는 <strong>대한민국(서울)</strong> 의 서버에 저장합니다(로그인 기록과 알림은 제7항을 보세요).</p>
<p><strong>1) 라운지 계정</strong></p>
<ul>
<li>로그인 수단의 식별자: 카카오 회원번호, 구글 사용자 번호, 애플 사용자 번호 중 로그인한 것 (자세한 내용은 아래 아)</li>
<li>구글로 로그인한 경우: 구글 계정의 메일 주소·이름·프로필 사진 주소 (Google Firebase 인증 기록에 저장됩니다. 라운지 서버의 데이터베이스에는 옮기지 않습니다)</li>
<li>라운지 내부 번호, 라운지 이름(앱 닉네임과 같습니다), 초대 코드, 초대장 링크(앱 2.4부터 — 링크를 만든 시각, 그때 입고 있던 가니시와 들고 있던 칵테일, 앱 언어)</li>
<li>가입 시각, 마지막으로 이용한 날(로그인한 채 앱을 연 날 하루 한 번 기록)</li>
<li>만 14세 이상임을 확인한 시각(생년월일은 받지 않습니다)</li>
<li>이용약관에 동의하고 개인정보처리방침을 확인한 시각과 그 판(版, 이번 판은 2027-01-17)</li>
<li>라운지 알림 설정</li>
</ul>
<p>※ 로그인한 채로 앱 닉네임을 바꾸면 라운지 이름도 함께 바뀝니다. 친구들이 가진 이름도 함께 바뀝니다(차단 목록·신고 기록에 남은 이름은 그때 이름 그대로입니다).</p>
<p><strong>2) 라운지에 들고 간 날의 잔</strong></p>
<ul>
<li>그날의 칵테일, 쉐-킷한 시각, 일기의 날짜, 잔 모양·색, 입고 있는 가니시</li>
<li>그날 감정의 종류와 횟수</li>
<li>친구마다 고른 공유 범위</li>
<li><strong>감정을 누른 시각은 보내지 않습니다.</strong></li>
</ul>
<p>※ 라운지에 들어가면 그날 감정의 종류와 횟수가 서버에 저장됩니다. 친구에게는 Cheers를 하고, 그 친구에게 '감정' 이상을 보여 주기로 한 경우에만 보입니다.</p>
<p><strong>3) 고른 친구가 있을 때만 올라가는 라벨·스토리·사진</strong></p>
<ul>
<li>라벨 이름과 개수, 그 라벨을 붙인 감정: '라벨' 이상을 보여 줄 친구를 1명 이상 골랐을 때만</li>
<li>스토리 제목·본문·사진: '스토리'를 보여 줄 친구를 1명 이상 골랐을 때만</li>
<li>그 잔을 들고 들어간 폰에서 쓴 그날 기록만 올라갑니다. 볼 친구가 0명이 되면 그 자리에서 지웁니다.</li>
<li><strong>사진</strong>: 서버가 저장하기 전에 새로 다시 만들고(긴 변이 1280픽셀보다 크면 줄입니다), <strong>위치 정보 등 사진에 붙은 부가 정보(EXIF)를 지운 사본만</strong> 저장합니다. 원본은 저장하지 않습니다.</li>
</ul>
<p><strong>4) 친구·Cheers·차단</strong></p>
<ul>
<li>친구 목록: 친구의 라운지 이름, 친구가 된 날, 친구에게 고른 공유 범위, Cheers 횟수</li>
<li>친구 요청: 보낸 사람의 라운지 이름, 보낸 시각, 그때 입고 있던 가니시</li>
<li>Cheers 기록: 두 잔이 처음 부딪힌 시각, 두 사람의 칵테일과 일기 날짜, 잔 모양·색. <strong>감정은 담지 않습니다.</strong> 다만 칵테일 종류는 그날 감정에서 정해집니다.</li>
<li>Cheers 댓글(앱 2.1부터): Cheers 한 친구에게 남긴 글(최대 200자)과 선물한 칵테일, 남긴 시각과 고친 시각. 쓴 사람과 받은 친구의 Cheers 기록에 함께 저장됩니다.</li>
<li>Cheers 판정 기록: Cheers가 된 시각, 두 잔의 쉐-킷 시각 (Cheers를 판정하는 데만 씁니다. 마지막 Cheers부터 24시간 뒤 지웁니다)</li>
<li>차단 목록: 차단한 상대의 라운지 이름(차단할 때 이름), 차단한 때, 친구였는지, 신고로 차단했는지, 차단 직전에 그 상대에게 고른 공유 범위</li>
</ul>
<p><strong>5) 신고와 이용 정지</strong></p>
<ul>
<li>신고 기록: 신고한 사람과 신고된 사람의 라운지 내부 번호, 신고된 사람의 그때 이름, 신고 사유(정해진 항목 중 선택 — 직접 쓰는 칸은 없습니다), 신고 시각</li>
<li>신고 증거: 신고한 순간 신고한 사람이 볼 수 있던(공유 범위와 Cheers 기준, 스토리 본문은 전체) 상대의 라벨 이름·스토리 제목·본문·사진 사본, 칵테일, 일기 날짜, 상대가 신고한 사람에게 남긴 Cheers 댓글(최근 50개까지), 칵테일 주문에서 신고한 경우 신고한 그 주문의 글이나 만들어 준 칵테일과 한마디 (감정은 신고 증거에 담지 않습니다)</li>
<li>이용 정지 기록: 신고 누계, 라운지 이용 정지 여부와 시각, 운영자 메모</li>
</ul>
<p><strong>6) 알림</strong></p>
<ul>
<li>알림을 받을 폰의 주소(푸시 알림 토큰), 폰 종류(Android·iOS), 등록 시각 — 한 사람당 폰 10대까지</li>
<li>알림 발송 기록: 누가 누구에게 어떤 종류의 알림을 언제 보냈는지 (하루 알림 횟수 제한용)</li>
</ul>
<p>※ 알림 토큰은 라운지에 로그인한 뒤에만 만들고 등록합니다.</p>
<p><strong>7) 부정 이용 방지</strong></p>
<ul>
<li>기능별 요청 횟수 (하루 단위, 너무 잦은 요청을 막기 위해)</li>
</ul>
<p><strong>8) 칵테일 주문</strong></p>
<ul>
<li>주문: 주문하면서 고른 감정의 종류와 횟수, 적은 글(20~200자)과 그 번역(앱 언어 5개), 주문한 시각</li>
<li>만들어 준 칵테일: 고른 칵테일, 한마디(최대 200자 — 쓰지 않으면 담지 않습니다), 그때 입고 있던 가니시, 만든 시각</li>
<li>누가 주문하고 만들었는지는 라운지 내부 번호로 저장합니다. 화면에는 라운지 이름만 보입니다.</li>
<li><strong>주문서 링크</strong>: 주문서 링크를 만들면 링크(무작위 문자열)와 링크를 만들 때 입고 있던 모지또 옷(가니시), 앱 언어를 주문과 함께 저장합니다. 링크는 주문한 때부터 24시간이 지나면 열리지 않습니다.</li>
<li><strong>주문서 링크로 만들어 준 칵테일</strong>: 주문서 링크로 칵테일을 만들어 주는 사람은 로그인하지 않습니다. 직접 적은 이름과 고른 칵테일, 한마디를 저장하고, 주문한 사람에게만 보여 줍니다. 주문한 사람이 지우거나 탈퇴할 때까지 남으며, 신고되면 운영자가 이름과 한마디를 확인합니다. 이름은 최대 20자, 한마디는 최대 200자입니다. 너무 잦은 요청을 막기 위해 접속 IP 주소를 알아볼 수 없게 바꾼 값별로 요청 횟수를 셉니다(한 시간·하루 단위). 주문서 페이지는 쿠키와 분석 도구를 쓰지 않으며, 같은 브라우저에서 한 잔만 만들 수 있게 브라우저 안에 무작위 값과 만든 칵테일을 저장합니다.</li>
<li><strong>번역</strong>: 다른 언어를 쓰는 이용자도 읽을 수 있게 주문 글을 Google의 번역 서비스로 옮깁니다. 글만 보내고 이름은 보내지 않습니다. 한마디는 번역하지 않습니다.</li>
<li><strong>운영자 확인</strong>: 주문이 올라오거나 글이 바뀌면 운영자가 확인할 수 있게 그 글과 한국어 번역, 주문 번호를 운영자의 텔레그램으로 보냅니다. 신고된 주문이나 한마디도 같습니다. 라운지 이름과 감정은 보내지 않습니다. 다만 주문서 링크로 받은 칵테일이 신고되면 만든 사람이 직접 적은 이름을 한마디와 함께 보냅니다.</li>
</ul>
<p>※ 주문할 때 고르는 감정과 글은 그 자리에서 새로 고르고 적은 것입니다. 일기의 감정과 글은 가져오지 않습니다.</p>
<h3>사. 서버 접속 기록 (자동 생성)</h3>
<p>앱이 회사 서버(라운지, 위 나·다의 서버)와 통신할 때, 그리고 칵테일 선물·초대장·주문서 링크를 웹 브라우저로 열 때 다음이 자동으로 기록됩니다.</p>
<p>접속 IP 주소, 앱·기기 정보(사용자 에이전트 — iOS는 앱 빌드 번호와 운영체제 판이 들어 있습니다), 요청 시각, 호출한 기능 이름, 앱 종류·판(오류 진단 기록), 라운지 내부 번호(라운지의 경우)</p>
<ul>
<li>라운지 서버 기록에는 이름·감정·글·알림 토큰·카카오 회원번호를 남기지 않습니다. 오류 진단과 결제 확인 기록(위 나·다)에는 닉네임이 함께 남으며 30일 뒤 지워집니다. 라운지 서버 접속 기록은 법에 따라 3개월 보관한 뒤 지웁니다(제3항).</li>
</ul>
<h3>아. 다른 곳에서 받는 정보 (간편 로그인)</h3>
<p>라운지에 로그인할 때 이용자가 고른 로그인 서비스에서 다음을 받습니다.</p>
<div class="table-wrap"><table class="cols-3">
<thead><tr><th>로그인 서비스</th><th>회사가 받는 정보</th><th>받지 않는 정보</th></tr></thead>
<tbody>
<tr><td>카카오 (주식회사 카카오)</td><td>카카오 회원번호</td><td>닉네임·프로필 사진·메일 주소 (회사 서버는 회원번호만 꺼내 쓰고 나머지는 저장하지 않습니다)</td></tr>
<tr><td>구글 (Google LLC)</td><td>구글 사용자 번호, 메일 주소, 이름, 프로필 사진 주소</td><td>—</td></tr>
<tr><td>애플 (Apple Inc.)</td><td>애플 사용자 번호</td><td>이름·메일 주소 (요청하지 않습니다)</td></tr>
</tbody>
</table></div>
<ul>
<li>카카오 회원번호는 그대로 쓰지 않고 바꾼 값으로 저장하지만, 회원번호를 처리하는 것으로 봅니다.</li>
<li>카카오로 로그인할 때 카카오 앱·SDK가 로그인에 필요한 기기 정보(앱·운영체제 판, 기기 모델 등)를 카카오에 보낼 수 있습니다. 이는 카카오의 개인정보처리방침을 따릅니다.</li>
</ul>
<h3>자. 처리 근거</h3>
<p>「개인정보 보호법」 제22조제3항에 따라, 동의 없이 처리하는 정보와 그 근거를 아래처럼 나누어 밝힙니다.</p>
<div class="table-wrap"><table class="cols-3">
<thead><tr><th>무엇을 위해</th><th>근거</th><th>항목</th></tr></thead>
<tbody>
<tr><td>라운지 계정·로그인, 친구 맺기, 고른 친구에게 잔·감정·라벨·스토리·사진 전달, Cheers, 칵테일 주문, 라운지 알림</td><td>제15조제1항제4호(계약 이행 — 로그인 화면에서 이용약관에 동의하고 맺은 라운지 이용계약)</td><td>2-바 1)~4)·6)·8), 2-아</td></tr>
<tr><td>신고·차단 처리, 이용 정지, 칵테일 주문의 운영자 확인, 부정 이용 방지</td><td>제15조제1항제4호(계약 이행). 계정을 지운 뒤에도 남기는 신고 기록·신고 증거(최대 90일)는 제15조제1항제6호(정당한 이익 — 신고 확인과 같은 사람의 악용 방지)</td><td>2-바 5)·7)·8)</td></tr>
<tr><td>서버 보안</td><td>제15조제1항제6호(정당한 이익 — 서버를 공격과 부정 이용에서 지키는 데 필요한 범위에서만)</td><td>2-사</td></tr>
<tr><td>법령에 따른 보존(골드 결제·분쟁 기록, 라운지 서버 접속 기록)</td><td>제15조제1항제2호(법령상 의무 — 「전자상거래 등에서의 소비자보호에 관한 법률」 제6조, 「통신비밀보호법」 제15조의2)</td><td>제3항 끝 '법령에 따라 따로 보존하는 정보'</td></tr>
<tr><td>오류 진단과 문의 대응</td><td>제15조제1항제4호</td><td>2-나</td></tr>
<tr><td>골드 결제 확인과 복원</td><td>제15조제1항제4호</td><td>2-다</td></tr>
<tr><td>오류 정보, 원격 설정</td><td>제15조제1항제4호(계약 이행 — 앱이 제대로 작동하도록 오류를 찾아 고치고, 기능 켜짐·꺼짐과 최소 버전 값을 받는 데 필요)</td><td>2-라 오류(비정상 종료) 정보, 원격 설정(처음 연 시각과 앱 설정 상태는 빼고)</td></tr>
<tr><td>서비스 이용 통계(제1항 ③)</td><td>제15조제1항제6호(정당한 이익 — 서비스를 고치고 개선하는 데 필요한 범위에서만 처리합니다. 일기 글·사진·이름은 넣지 않고, 개수·비율은 구간으로 묶으며, 광고에 쓰지 않습니다. 원하지 않으면 제11항 ⑤의 방법으로 거부할 수 있습니다)</td><td>2-라 앱 이용 기록·앱 설정 상태·기기 정보·대략적인 위치, 원격 설정을 받을 때 함께 가는 처음 연 시각과 앱 설정 상태</td></tr>
<tr><td>백업</td><td>이용자가 직접 켠 경우 이용자 본인 저장소에 보관 — 제15조제1항제4호</td><td>2-마</td></tr>
<tr><td>메일로 받은 문의·신고·요청 처리</td><td>제15조제1항제4호(이용자의 요청에 따른 조치). 이용자가 아닌 사람이 권리 침해를 알려 온 경우는 제15조제1항제6호</td><td>2-차</td></tr>
<tr><td>칵테일 선물 만들기와 전달</td><td>제15조제1항제4호(이용자의 요청에 따른 조치 — '선물하기'를 눌러 요청한 선물을 만들어 링크를 받은 사람에게 보여 주는 데 필요)</td><td>2-카</td></tr>
<tr><td>주문서 링크로 칵테일 만들어 주기</td><td>제15조제1항제4호(이용자의 요청에 따른 조치 — '칵테일 만들어 주기'를 눌러 요청한 칵테일과 이름, 한마디를 주문한 사람에게 보여 주는 데 필요)</td><td>2-바 8)</td></tr>
<tr><td>칵테일 선물의 앱 확인과 부정 이용 방지</td><td>제15조제1항제6호(정당한 이익 — 서버를 도배와 부정 이용에서 지키는 데 필요한 범위에서만)</td><td>2-카</td></tr>
<tr><td>메타 광고 성과 측정(제1항 ⑨)</td><td>제15조제1항제6호(정당한 이익 — 회사가 낸 광고의 효과를 재고 맞추는 데 필요한 범위에서만 처리합니다. 일기 글·사진·감정·이름·광고식별자는 넣지 않습니다. 원하지 않으면 제11항 ⑤의 방법으로 거부할 수 있습니다)</td><td>2-타</td></tr>
</tbody>
</table></div>
<ul>
<li><strong>이용 통계 끄기</strong>: 앱 2.0부터는 더보기 › 앱 정보 › 이용 통계·오류 정보에서 이용 통계를 끌 수 있습니다. 끄면 통계 수집을 멈추고, 이 폰의 통계 식별값과 사용자 속성을 지워 새 식별값으로 바꿉니다. 그래서 이미 보낸 정보와 더는 이어지지 않습니다. 이미 보낸 정보는 그 자리에서 지워지지 않고, 제3항의 기간이 지나면 지워집니다. 꺼도 앱의 기능은 모두 그대로 쓸 수 있습니다. 2.0 전의 모든 판에는 앱 안에서 끄는 설정이 없습니다. 자세한 방법은 제11항 ⑤에 적었습니다. Android 앱 2.5·iPhone 앱 2.6부터는 이용 통계를 끄면 메타 광고 성과 측정(제2항 타)도 함께 멈춥니다.</li>
</ul>
<h3>차. 메일로 문의·신고·요청을 보낸 경우</h3>
<p>보낸 메일 주소, 메일에 적은 내용(라운지 이름, 로그인한 방법, 구글 메일 주소, 신고·이의 내용, 법정대리인의 삭제 요청이면 법정대리인임을 확인하는 데 필요한 최소한의 자료(주민등록번호는 받지 않습니다) 등)</p>
<ul>
<li>이 정보는 그 문의·신고·요청을 처리하고 답하는 데만 씁니다.</li>
<li>보관 기간은 제3항에 적었습니다. 골드 결제·환불·이용에 관한 불만·분쟁 메일은 법에 따라 3년 보관합니다.</li>
</ul>
<h3>카. 칵테일 선물을 보내거나 받는 경우 (앱 2.4부터 · 로그인 없이 씁니다)</h3>
<p>칵테일 선물은 친구에게 링크로 칵테일 한 잔을 보내는 기능입니다. 라운지에 로그인하지 않아도 쓸 수 있습니다. '선물하기'를 누를 때만 아래 정보를 서버(<strong>대한민국 서울</strong>)로 보냅니다.</p>
<ul>
<li><strong>선물에 담는 것</strong>: 고른 마음(여섯 가지 중 하나), 칵테일, 보내는 사람 이름(앱 닉네임 — 없으면 담지 않습니다), 그때 입고 있던 모지또 옷(가니시), 한 마디(최대 200자 — 쓰지 않으면 담지 않습니다), 앱 언어, 만든 시각</li>
<li><strong>누가 보냈는지는 저장하지 않습니다.</strong> 선물을 라운지 계정이나 폰과 잇지 않습니다. 그래서 보낸 선물은 앱에서 거두거나 고칠 수 없고, 만든 때부터 30일 뒤 지워집니다. 그 전에 지우고 싶으면 선물 링크를 적어 <a href="mailto:mojitto.bar@gmail.com">mojitto.bar@gmail.com</a> 으로 요청해 주세요.</li>
<li><strong>앱 확인</strong>: 선물을 만드는 요청이 모지또 앱에서 왔는지 확인합니다. 이때 Android는 Google Play, iPhone은 Apple의 확인 기능이 앱과 기기가 정상인지 살피고, 그 결과로 Google Firebase(App Check)가 내준 확인표를 요청에 실어 보냅니다. 확인표에는 이용자가 누구인지 담기지 않습니다. 회사 서버는 확인표가 맞는지만 보고 저장하지 않습니다.</li>
<li><strong>부정 이용 방지</strong>: 너무 잦은 요청을 막기 위해 접속 IP 주소와 확인표를 알아볼 수 없게 바꾼 값별로 요청 횟수를 셉니다(한 시간 단위).</li>
<li><strong>받는 사람</strong>: 선물 링크를 웹 브라우저로 열면 선물을 보여 주려고 회사 서버에 요청하며, 이때 서버 접속 기록(위 사)이 남습니다. 선물 페이지는 쿠키와 분석 도구를 쓰지 않습니다.</li>
</ul>
<h3>타. 메타 광고 성과 측정 (자동 수집, Android 앱 2.5·iPhone 앱 2.6부터 — 이용 통계를 끄면 보내지 않습니다)</h3>
<p>회사는 메타(인스타그램·페이스북)에 모지또 광고를 냅니다. 광고가 실제로 설치와 이용으로 이어졌는지 재기 위해, 앱에 넣은 메타의 도구(Meta SDK)가 아래 정보를 메타로 보냅니다. 이용 통계(제2항 라)를 끄지 않은 경우에만 보냅니다.</p>
<ul>
<li><strong>보내는 때</strong>: 메타 도구가 이 폰에서 처음 켜질 때 한 번(설치 신호 — 이미 앱이 깔려 있던 폰도 이때 한 번 갑니다), 앱을 열고 닫을 때(사용 시간), 처음으로 쉐-킷을 마쳐 칵테일을 받았을 때(한 번만), 골드 무료 체험을 시작하거나 구독·평생 회원권을 결제했을 때(결제 금액과 통화), 메타 도구와 관련된 오류가 났을 때(앱이 꺼지지 않은 오류도 포함 — 그 오류의 종류와 위치를 대개 다음에 앱이 켜질 때 보냅니다)</li>
<li><strong>함께 가는 정보</strong>: 메타 도구가 만든 무작위 설치 식별값, 앱 판, 앱을 내려받은 스토어, 기기 정보(기기 모델, 운영체제 판, 언어·나라, 시간대, 화면 크기, 통신사, 저장 공간 등), 접속 IP 주소. 메타 광고나 페이스북·인스타그램의 링크를 거쳐 설치하거나 앱을 연 경우에는 그 광고·클릭 표식도 함께 갑니다(Google Play 가 알려 주는 설치 경로 포함). Android 10 이하 폰에 Facebook 앱이 깔려 있으면, 메타 도구가 그 앱에서 광고 연결용 값을 읽어 함께 보낼 수 있습니다.</li>
<li><strong>iPhone 앱</strong>: '앱 추적 허용'을 묻지 않습니다. 그래서 메타에 '추적 허용 안 함' 상태로 보내며, 광고식별자(IDFA)는 읽지 않습니다. 메타 광고를 거쳐 설치한 경우, Apple 의 광고 측정 방식(SKAdNetwork)에 따라 Apple 이 설치와 첫 이용 여부를 한 사람을 알아볼 수 없는 형태로 메타에 알릴 수 있습니다.</li>
<li><strong>앱을 열지 않은 때</strong>: Android 앱은 폰을 다시 켜거나, 앱이 업데이트되거나, 알림·자동 백업 등으로 앱이 화면 없이 켜질 때도 메타 도구가 켜집니다. 그래서 설치 신호, 메타에서 설정 값을 받아 오는 요청, 폰에 두었다가 못 보낸 신호·오류 기록은 앱을 열지 않은 때 갈 수 있습니다. iPhone 앱은 앱 화면이 열릴 때만 메타 도구를 켭니다.</li>
<li><strong>보내지 않는 것</strong>: 일기 제목·본문·사진, 감정의 종류, 라벨, 이름, 광고식별자</li>
<li>회사는 메타 광고 관리자에서 묶은 숫자(설치 수, 결제 수 등)만 봅니다. 한 사람 단위의 기록은 받지 않습니다.</li>
<li>※ iPhone 앱 2.6 전의 판은 이 항목의 정보를 보내지 않습니다.</li>
</ul>
<hr />
<h2>3. 개인정보의 처리 및 보유 기간</h2>
<p>회사는 아래 기간이 지나면 지체 없이 지웁니다. 라운지 정보는 10분마다 도는 정리 작업이 지우고, 일부는 만료 표시(TTL)로 한 번 더 지웁니다. 만료 표시로만 지우는 정보는 정해진 기간보다 <strong>최대 하루</strong> 늦게 지워질 수 있습니다.</p>
<div class="table-wrap"><table class="cols-2">
<thead><tr><th>정보</th><th>보유 기간</th></tr></thead>
<tbody>
<tr><td>폰에 저장된 정보</td><td>앱을 지울 때까지 (iOS는 아래 ※ 참고)</td></tr>
<tr><td>백업 파일 (Google Drive·iCloud·파일)</td><td>이용자 본인 저장소에 있으며, 이용자가 지울 때까지. 앱을 지워도 남습니다</td></tr>
<tr><td>오류 진단·문의 대응 기록 (2-나)</td><td>수집한 날부터 30일</td></tr>
<tr><td>골드 결제 확인 기록 (2-다)</td><td>수집한 날부터 30일</td></tr>
<tr><td>서버 접속 기록 (2-사) — 오류 진단·결제 확인 서버</td><td>수집한 날부터 30일</td></tr>
<tr><td>〃 — 라운지 서버</td><td>수집한 날부터 3개월(정리 작업 때문에 며칠 더 남을 수 있습니다 · 아래 ※ 법령에 따라 따로 보존하는 정보)</td></tr>
<tr><td>메일 문의·신고·요청 (2-차)</td><td>마지막으로 메일을 주고받은 날부터 1년</td></tr>
<tr><td>〃 — 라운지 계정 삭제 요청 메일</td><td>삭제를 마치고 답장한 날부터 30일 (그 뒤에는 처리한 날짜와 결과만 남기며, 누구의 요청인지는 남기지 않습니다)</td></tr>
<tr><td>〃 — 골드 결제·환불·이용에 관한 불만·분쟁 메일</td><td>처리를 마친 날부터 3년 (아래 ※ 법령에 따라 따로 보존하는 정보)</td></tr>
<tr><td>〃 — 법정대리인임을 확인하려고 받은 자료</td><td>확인을 마치면 바로 지웁니다</td></tr>
<tr><td>서비스 이용 통계 (2-라)</td><td>통계 도구 안: 이벤트 2개월, 사용자 단위 정보 14개월(모두 수집한 날부터 · 기간이 끝난 자료는 Google이 한 달에 한 번 지워 최대 한 달 더 남을 수 있습니다) · 분석용 사본: 수집한 날부터 60일</td></tr>
<tr><td>오류(비정상 종료) 정보 (2-라)</td><td>오류 수집 도구 안: 수집한 날부터 90일이 지나면 지우기 시작합니다 · 분석용 사본: 수집한 날부터 60일</td></tr>
<tr><td>설치 식별자(Firebase 설치 ID, 2-라)</td><td>삭제를 요청할 때까지. 요청한 날부터 180일 안에 지웁니다</td></tr>
<tr><td><strong>라운지</strong> — 그날의 잔·감정·라벨·스토리·사진 (내 기록과 친구에게 간 사본)</td><td>그 잔으로 <strong>처음 들어간 때부터 24시간</strong></td></tr>
<tr><td>〃 — 위 정보를 그 자리에서 지우는 경우</td><td>라운지 나가기, 그날 기록 삭제, 공유 범위를 미공개로 바꾸기, 친구 끊기, 차단, 볼 친구가 0명이 될 때 <strong>즉시</strong></td></tr>
<tr><td>〃 — 처음 들어간 시각 기록</td><td>25시간</td></tr>
<tr><td>〃 — 친구 요청</td><td>보낸 날부터 14일 (수락·거절하면 즉시, 탈퇴하면 탈퇴 정리 때 함께)</td></tr>
<tr><td>〃 — Cheers 판정 기록</td><td>마지막 Cheers부터 24시간</td></tr>
<tr><td>〃 — 친구 목록, Cheers 기록, Cheers 댓글, 차단 목록</td><td>친구를 끊거나, 차단을 풀거나, 탈퇴할 때까지 (댓글은 쓴 사람이 지우면 그때 지웁니다. 받은 사람이 지우면 받은 사람 쪽에서만 지웁니다)</td></tr>
<tr><td>〃 — 칵테일 주문(감정·글·번역)과 그 주문에 만들어 준 칵테일·한마디</td><td><strong>주문한 사람이 주문을 지우거나 탈퇴할 때까지</strong> (다른 이용자에게는 주문한 때부터 24시간 동안만 보입니다. 고쳐도 늘어나지 않습니다. 운영자가 지우면 즉시 지우고, 쓴 사람의 이용이 정지되면 아직 24시간이 지나지 않은 것을 즉시 지웁니다. 주문을 지우면 받은 칵테일도 함께 지웁니다. 만들어 준 칵테일은 만든 사람이 지우거나 탈퇴해도 지웁니다. 주문서 링크로 받은 칵테일과 그 이름·한마디는 주문한 사람이 그 칵테일을 지우거나 신고·차단하면 지웁니다)</td></tr>
<tr><td>〃 — 운영자의 텔레그램으로 보낸 주문 글·한마디</td><td>최대 한 달</td></tr>
<tr><td>〃 — 라운지 계정(로그인 식별자, 라운지 이름, 초대 코드, 확인 기록, 알림 설정, 마지막 이용일)</td><td>탈퇴할 때까지</td></tr>
<tr><td>〃 — 초대장 링크</td><td>만든 때부터 7일 (초대 코드를 새로 받거나 탈퇴하는 등으로 그 전에 쓸 수 없게 될 수 있습니다)</td></tr>
<tr><td>〃 — 신고 기록</td><td>마지막 신고부터 <strong>90일</strong></td></tr>
<tr><td>〃 — 신고 증거</td><td>그 신고부터 <strong>90일</strong></td></tr>
<tr><td>〃 — 이용 정지 기록</td><td>탈퇴할 때까지</td></tr>
<tr><td>〃 — 알림 토큰</td><td>로그아웃·탈퇴할 때, 또는 그 토큰이 더는 쓰이지 않을 때까지</td></tr>
<tr><td>〃 — 알림 발송 기록</td><td>24시간</td></tr>
<tr><td>〃 — 요청 횟수 기록</td><td>하루</td></tr>
<tr><td>〃 — Google Firebase 인증 기록</td><td>탈퇴하면 즉시 지웁니다. Google의 백업에서는 180일 안에 지워집니다. 로그인할 때의 IP 주소는 Google이 몇 주 보관합니다</td></tr>
<tr><td><strong>칵테일 선물</strong> (2-카) — 선물에 담은 마음·칵테일·이름·모지또 옷·한 마디</td><td>만든 때부터 <strong>30일</strong></td></tr>
<tr><td>〃 — 요청 횟수 기록</td><td>하루</td></tr>
<tr><td><strong>메타 광고 성과 측정</strong> (2-타)</td><td>회사는 따로 보관하지 않습니다(메타 광고 관리자의 묶은 숫자만 봅니다). 메타에 간 정보는 메타의 개인정보처리방침에 따릅니다</td></tr>
</tbody>
</table></div>
<ul>
<li>※ <strong>통계·오류 정보</strong>: 위 기간이 지나면 자동으로 지워집니다. 다만 누구인지 알 수 없게 합계만 낸 숫자(통계 도구의 기본 보고서, 회사가 따로 남기는 날짜별 이용자 수 등)는 개인정보가 아니어서 기간 뒤에도 남을 수 있습니다.</li>
<li>※ <strong>오래 쓰지 않은 라운지 계정</strong>: 지금은 따로 정리하지 않고 이용자가 탈퇴할 때까지 보관합니다. 정리 기준을 새로 정하면 시행하기 전에 앱과 이 방침으로 미리 알립니다.</li>
<li>※ <strong>iOS에서 앱을 지운 경우</strong>: 라운지 로그인 정보 일부가 폰의 키체인(iOS 보안 저장소)에 남을 수 있습니다. 앱을 다시 설치해도 로그인하지 않은 것으로 봅니다.</li>
<li>※ <strong>앱을 지워도 라운지 계정은 지워지지 않습니다.</strong> 계정을 지우려면 제12항의 방법으로 탈퇴해 주세요.</li>
<li>※ <strong>법령에 따라 따로 보존하는 정보</strong> — 아래 정보는 다른 정보와 나누어 보관하고, 기간이 지나면 지웁니다.
<ul>
<li>골드 결제·환불·이용에 관한 불만·분쟁 처리 기록(보낸 메일 주소, 메일 내용, 처리 결과): 3년 — 「전자상거래 등에서의 소비자보호에 관한 법률 시행령」 제6조제1항제4호</li>
<li>골드 계약·해지·환불과 결제 기록 — Google Play·App Store 가 회사에 주는 판매 보고서(상품, 결제·환불 날짜, 금액, 구매한 나라, 그리고 보고서에 있는 경우 주문 번호): 5년 — 같은 시행령 제6조제1항제2호·제3호. 이름·메일 주소·결제 수단 정보는 들어 있지 않습니다.</li>
<li>라운지 서버 접속 기록(접속 IP 주소, 접속 시각, 호출한 기능, 앱·기기 정보, 라운지 내부 번호): 3개월 — 「통신비밀보호법」 제15조의2, 같은 법 시행령 제41조제2항제2호</li>
</ul></li>
</ul>
<hr />
<h2>4. 라운지에서 다른 사람에게 보이는 정보</h2>
<p>라운지는 이용자가 고른 친구에게 그날의 잔을 보여 주는 기능입니다. 무엇을 누구에게 보일지는 이용자가 정합니다. 다만 칵테일 주문은 친구가 아닌 라운지 이용자에게도 보입니다. 아래 표의 사람들(초대장·칵테일 선물·주문서 링크를 로그인 없이 여는 사람과, 칵테일 주문으로 나를 보는 사람은 빼고)에게는 앱이 나를 알아보는 데 쓰는 라운지 내부 번호(무작위 문자열)도 함께 전달됩니다.</p>
<div class="table-wrap"><table class="cols-2">
<thead><tr><th>누구에게</th><th>무엇이</th></tr></thead>
<tbody>
<tr><td>내 잔을 보여 주기로 고른 친구</td><td>라운지 이름, 그날의 칵테일·잔, 가니시, 일기 날짜, 잔이 사라지기까지 남은 시간(이 값으로 내가 그 잔으로 라운지에 처음 들어온 시각을 알 수 있습니다)</td></tr>
<tr><td>〃 서로 잔을 보낸 그 친구와 Cheers 한 뒤, '감정' 이상을 고른 경우</td><td>그날 감정의 종류와 횟수</td></tr>
<tr><td>〃 '라벨' 이상을 고른 경우</td><td>라벨 이름과 개수 (라벨을 붙인 감정 포함)</td></tr>
<tr><td>〃 '스토리'를 고른 경우</td><td>스토리 제목·본문·사진</td></tr>
<tr><td>친구</td><td>라운지 이름, 그 친구와 나의 Cheers 횟수와 Cheers 기록(처음 부딪힌 날·각자의 칵테일)</td></tr>
<tr><td>〃 그 친구와 Cheers 한 경우</td><td>그날 칵테일을 만든(쉐-킷) 시각 — 앱 화면에는 나오지 않지만 친구 계정의 기록에 담깁니다 (Cheers 판정에만 씁니다. 마지막 Cheers부터 24시간이 지나면 자동으로 지워집니다. 실제로 지워지기까지 하루 더 걸릴 수 있습니다)</td></tr>
<tr><td>〃 그 친구에게 Cheers 댓글을 남긴 경우</td><td>내가 남긴 글과 선물한 칵테일, 남긴 시각</td></tr>
<tr><td>내가 친구 요청을 보낸 사람</td><td>라운지 이름, 그때 입고 있던 가니시 (최대 14일)</td></tr>
<tr><td>내 초대 코드를 입력한 사람 (로그인한 누구나)</td><td>라운지 이름</td></tr>
<tr><td>내 초대장 링크를 가진 사람 (로그인하지 않은 사람 포함)</td><td>라운지 이름, 링크를 만들 때 입고 있던 가니시와 들고 있던 칵테일의 잔 모양·색 (최대 7일)</td></tr>
<tr><td>내 칵테일 선물 링크를 가진 사람 (로그인하지 않은 사람 포함)</td><td>선물에 담은 이름, 모지또 옷(가니시), 고른 마음, 칵테일, 한 마디 (최대 30일). 메신저의 링크 미리보기에는 이름과 모지또 옷만 나옵니다</td></tr>
<tr><td>라운지에 로그인한 모든 이용자(친구가 아닌 사람 포함 · 서로 차단한 사이는 빼고) — 내가 칵테일을 주문한 경우</td><td>라운지 이름, 주문하면서 고른 감정의 종류와 횟수, 적은 글과 그 번역, 주문한 때 (최대 24시간)</td></tr>
<tr><td>〃 내가 칵테일을 만들어 준 경우</td><td>라운지 이름, 만들어 준 칵테일과 잔, 가니시, 한마디, 만든 때 (주문한 때부터 24시간까지. 그 뒤에는 주문한 사람에게만, 그 사람이 주문을 지우거나 탈퇴할 때까지)</td></tr>
<tr><td>내 주문서 링크를 가진 사람 (로그인하지 않은 사람 포함) — 내가 주문서 링크를 만들어 보낸 경우</td><td>라운지 이름, 링크를 만들 때 입고 있던 모지또 옷(가니시), 주문하면서 고른 감정의 종류와 횟수, 적은 글과 그 번역, 주문한 때 (주문한 때부터 24시간까지). 메신저의 링크 미리보기에는 라운지 이름과 모지또 옷, 감정의 종류 세 가지까지만 나옵니다</td></tr>
<tr><td>주문한 사람 — 내가 주문서 링크로 칵테일을 만들어 준 경우</td><td>직접 적은 이름, 만들어 준 칵테일, 한마디, 만든 때 (주문한 사람이 지우거나 탈퇴할 때까지)</td></tr>
<tr><td>내가 칵테일을 만들어 준 사람의 폰 알림</td><td>내 라운지 이름, 주문 번호, 알림 종류 (라운지 내부 번호·칵테일·한마디는 넣지 않습니다)</td></tr>
<tr><td>나를 차단한 사람</td><td>차단할 때의 내 라운지 이름</td></tr>
<tr><td>친구, 그리고 내가 친구 요청을 보낸 사람의 폰 알림</td><td>내 라운지 이름, 라운지 내부 번호, 알림 종류 (칵테일·감정·스토리는 넣지 않습니다)</td></tr>
</tbody>
</table></div>
<ul>
<li>친구에게 보인 내용은 그 친구의 폰 화면에 나타납니다. 친구가 화면을 캡처하는 등의 방법으로 남기는 것은 회사가 막거나 거둘 수 없습니다. 보여 줄 친구와 범위를 신중하게 골라 주세요.</li>
<li>공유 범위는 라운지 안에서 친구마다 언제든 바꿀 수 있습니다. 미공개로 바꾸면 그 친구에게서 그 자리에서 내려갑니다.</li>
<li>초대 코드는 친구를 맺기 위한 것입니다. 코드를 받은 사람은 내 라운지 이름을 볼 수 있으니, 필요하면 앱에서 새 코드로 바꿀 수 있습니다.</li>
<li>초대장 링크와 칵테일 선물 링크, 주문서 링크는 받은 사람이 다른 사람에게 다시 보낼 수 있고, 그러면 그 사람도 볼 수 있습니다. 칵테일 선물의 한 마디에는 남이 봐도 괜찮은 말만 써 주세요.</li>
<li>칵테일 주문의 글과 한마디는 모르는 사람도 봅니다. 이름·연락처처럼 누구인지 알 수 있는 내용은 쓰지 말아 주세요. 내 주문은 앱에서 언제든 지울 수 있고, 주문한 때부터 24시간 안에는 고칠 수도 있습니다. 내가 만들어 준 칵테일은 그 24시간 안에 앱에서 고치거나 지울 수 있고, 그 뒤에는 <a href="mailto:mojitto.bar@gmail.com">mojitto.bar@gmail.com</a> 으로 요청하면 지웁니다.</li>
</ul>
<p><strong>공유 카드 (Cheers 카드·오늘의 코스터)</strong><br />
이용자가 공유 단추를 누르면, 카드 그림·영상을 폰에서 만들어 이용자가 고른 앱(인스타그램 스토리 등)으로 바로 넘깁니다. 회사 서버는 거치지 않습니다. Cheers 카드에는 두 사람의 라운지 이름, 몇 번째 Cheers인지, 두 칵테일의 이름과 잔, 두 사람의 모지또(가니시), 날짜, 감정에서 나온 색(친구의 색은 친구가 감정을 보여 준 경우에만)이 담깁니다. 스토리·라벨·사진은 담기지 않습니다. 감정의 이름과 횟수는 글자로 적지 않지만, 잔 무늬와 바탕 색이 그날 감정과 횟수를 반영합니다. 공유한 카드는 이용자가 보낸 곳에 남으며 회사가 거둘 수 없습니다.</p>
<hr />
<h2>5. 개인정보의 제3자 제공</h2>
<p>회사는 이용자의 개인정보를 제3자에게 제공하지 않습니다. 다만 「개인정보 보호법」 제18조제2항 각 호에 해당하는 경우(법률에 특별한 규정이 있는 경우, 급박한 생명·신체의 이익을 위해 필요한 경우 등)는 예외입니다. 아동·청소년 성착취물처럼 법에 따라 신고해야 하는 내용은 관계 기관에 신고합니다.</p>
<p>제4항처럼 라운지에서 이용자가 고른 친구에게, 또는 이용자가 남긴 칵테일 주문이 라운지 이용자에게 보이는 것은, 이용자의 요청에 따라 서비스를 제공하는 것입니다. 회사가 따로 정보를 넘기는 것이 아닙니다.</p>
<hr />
<h2>6. 개인정보 처리의 위탁</h2>
<p>회사는 서비스를 위해 다음과 같이 개인정보 처리 업무를 맡깁니다.</p>
<div class="table-wrap"><table class="cols-2">
<thead><tr><th>맡는 곳</th><th>맡기는 일</th></tr></thead>
<tbody>
<tr><td><strong>Google LLC</strong></td><td>앱 오류 수집·서비스 이용 통계(Firebase Analytics·Crashlytics, 분석용 사본 보관), 라운지 로그인 인증과 계정 기록 보관(Firebase Authentication), 라운지 데이터·칵테일 선물·사진 저장과 서버 운영(Cloud Firestore·Cloud Storage·Cloud Run — 서울), 칵테일 주문 글 번역(Cloud Translation), 칵테일 주문 알림을 운영자에게 넘기기(Cloud Pub/Sub), 서버 기록 보관(Cloud Logging), 푸시 알림 발송(Firebase Cloud Messaging), 원격 설정 전달(Firebase Remote Config), 칵테일 선물 요청이 모지또 앱에서 왔는지 확인(Firebase App Check · Android는 Google Play의 앱·기기 확인), 골드 결제 확인(Google Play), 문의 메일 받기·보관(Gmail)</td></tr>
<tr><td><strong>Apple Inc.</strong></td><td>iPhone 푸시 알림 전달(Apple 푸시 알림 서비스 — 알림에 보낸 사람의 라운지 이름이 실립니다), iPhone에서 칵테일 선물 요청이 모지또 앱에서 왔는지 확인(App Attest)</td></tr>
<tr><td><strong>Apple Services Pte. Ltd.</strong></td><td>골드 결제 처리(iOS)</td></tr>
<tr><td><strong>Meta Platforms, Inc.</strong></td><td>모지또 광고의 성과 측정과 광고 노출 맞춤(Meta SDK — Android·iPhone 앱)</td></tr>
<tr><td><strong>Telegram Messenger Inc.</strong></td><td>새 칵테일 주문과 신고된 주문·한마디를 운영자에게 알리기(텔레그램 봇 — 글과 한국어 번역, 주문 번호만. 주문서 링크로 받은 칵테일이 신고되면 만든 사람이 적은 이름도)</td></tr>
</tbody>
</table></div>
<ul>
<li>회사가 개인정보 처리를 맡긴 곳(통계 도구·SDK 포함)은 이 방침에서 약속한 것과 같거나 그 이상의 수준으로 개인정보를 보호합니다. 회사는 이를 계약으로 정하고 관리·감독합니다. 다만 문의 메일함(Gmail)은 지금 개인용 계정이라, 이런 처리 약관 대신 Google 의 일반 서비스 약관과 개인정보처리방침을 따릅니다. 메타(Meta Platforms, Inc.)도 이런 처리 약관 대신 메타 비즈니스 도구 약관과 메타의 개인정보처리방침을 따릅니다. 텔레그램(Telegram Messenger Inc.)도 이런 처리 약관 대신 텔레그램의 약관과 개인정보처리방침을 따릅니다.</li>
<li>맡는 곳이나 맡기는 일이 바뀌면 이 방침으로 알립니다.</li>
<li><strong>카카오·구글·애플 로그인</strong>은 위탁이 아니라, 이용자가 고른 로그인 서비스에서 정보를 받는 것입니다(제2항 아). 각 회사의 로그인 처리는 그 회사의 개인정보처리방침을 따릅니다. 다만 Google은 위 표처럼 로그인 기록 보관(Firebase Authentication)을 맡는 수탁자이기도 합니다.</li>
<li>백업을 켜면 기록이 이용자 본인의 Google Drive(Android) 또는 iCloud(iOS) 계정에 저장됩니다. 이 저장은 회사 서버를 거치지 않으며, 이용자가 Google·Apple 과 맺은 약관에 따라 관리됩니다.</li>
</ul>
<hr />
<h2>7. 개인정보의 국외 이전</h2>
<p>라운지의 데이터베이스·사진 저장소·서버는 <strong>대한민국(서울)</strong> 에 있습니다. 다만 아래 정보는 위탁에 따라 국외에서 처리·보관됩니다.</p>
<ul>
<li><strong>근거</strong>: 「개인정보 보호법」 제28조의8제1항제3호가목 — 서비스를 제공(계약 이행)하는 데 필요한 처리를 국외에 맡기거나 국외에 보관하는 경우로서, 같은 조 제2항의 사항을 이 방침에 공개합니다. 이용 통계도 같은 근거로 이 방침에 공개합니다. 메타 광고 성과 측정(제2항 타)도 같은 근거로 이 방침에 공개하며, 앱에서 이용 통계를 끄면 이전되지 않습니다. 앱 2.0부터는 이용 통계와 오류 정보의 이전을 앱에서 끌 수 있습니다(아래 '국외 이전을 거부하는 방법과 그 결과'). Firebase·Google Cloud를 맡은 Google LLC는 회사가 맡긴 일에만 정보를 씁니다. 회사는 Google이 통계 정보를 자기 제품 개선이나 업계 비교에 쓰게 하는 데이터 공유 설정을 모두 꺼 두었습니다.</li>
<li><strong>이전 시기와 방법</strong>: 앱을 쓸 때 정보통신망으로, 암호화된 통신으로 보냅니다. Android 앱은 앱을 열지 않은 때에도 같은 방법으로 보냅니다. 기록 알림·자동 백업·라운지 알림의 결과, 기록 알림이 울릴 때의 정확한 알람 권한·앱 절전 상태, 앱이 화면 없이 켜질 때 다시 적는 앱 설정 상태(제2항 라)가 그렇습니다. 그때 생긴 오류 진단 기록(제2항 나)과 오류 정보도 앱을 열지 않은 때 보내질 수 있습니다. 메타 광고 성과 측정 정보(제2항 타)는 모아 두었다가 보통 15초 안에 묶어 보냅니다. 인터넷이 끊겼거나 그 전에 앱이 닫혀 못 보낸 것은 폰에 두었다가 다음에 보내며, Android 앱은 알림·자동 백업 등으로 화면 없이 켜질 때 보내질 수도 있습니다. 메타 도구 오류 기록은 대개 다음에 앱이 켜질 때 보냅니다. 오류 진단 기록·결제 확인 기록·서버 접속 기록(제2항 나·다·사)은 회사 서버가 받아 기록할 때 전달됩니다. 라운지 알림은 회사 서버가 알림을 보낼 때 전달됩니다. 메일은 이용자가 회사에 보낼 때 전달되며, 전달 구간의 암호화 여부는 보내는 메일 서비스에 따라 다릅니다.</li>
</ul>
<div class="table-wrap"><table class="cols-5">
<thead><tr><th>이전받는 자 (연락처)</th><th>나라</th><th>이전하는 항목</th><th>이용 목적</th><th>보유 기간</th></tr></thead>
<tbody>
<tr><td>Google LLC (<a href="mailto:googlekrsupport@google.com">googlekrsupport@google.com</a>) — Firebase Authentication</td><td>미국</td><td>라운지 로그인 식별자(카카오 로그인은 라운지 내부 번호만), 구글 로그인의 메일 주소·이름·프로필 사진 주소, 로그인할 때의 IP 주소·기기 정보</td><td>라운지 로그인 인증</td><td>탈퇴까지 (백업에서는 180일 안에 삭제, IP는 몇 주)</td></tr>
<tr><td>Google LLC — Firebase Cloud Messaging</td><td>미국 등 Google 데이터센터나 Google Cloud 리전이 있는 나라(목록: <a href="https://www.google.com/about/datacenters/locations/">https://www.google.com/about/datacenters/locations/</a> · <a href="https://cloud.google.com/about/locations">https://cloud.google.com/about/locations</a>)</td><td>알림 토큰, 알림 내용(보낸 사람의 라운지 이름과 라운지 내부 번호, 받는 사람의 내부 번호, 알림 종류 — 칵테일 주문 알림에는 보낸 사람의 내부 번호 대신 주문 번호)</td><td>라운지 알림 발송</td><td>알림 토큰: Google은 삭제를 요청받을 때까지 보관하고, 요청받은 뒤 180일 안에 운영·백업 시스템에서 지웁니다(라운지에서 로그아웃하거나 탈퇴하면 앱이 삭제를 요청합니다) · 알림 내용: 폰에 전달될 때까지 보관합니다(전달하지 못하면 최대 4주)</td></tr>
<tr><td>Google LLC — Cloud Logging</td><td>미국 등 Google 데이터센터가 있는 나라(저장 위치를 정하지 않음 · 목록: <a href="https://www.google.com/about/datacenters/locations/">https://www.google.com/about/datacenters/locations/</a>)</td><td>서버 접속 기록(2-사), 오류 진단 기록(2-나), 결제 확인 기록(2-다), 라운지 내부 번호</td><td>서버 운영·오류 진단·보안</td><td>30일 (라운지 서버 접속 기록의 3개월 보관분은 서울 보관함에 따로 둡니다)</td></tr>
<tr><td>Google LLC — Firebase Crashlytics·Analytics·Remote Config</td><td>미국 등 Google 데이터센터나 Google Cloud 리전이 있는 나라(목록: <a href="https://www.google.com/about/datacenters/locations/">https://www.google.com/about/datacenters/locations/</a> · <a href="https://cloud.google.com/about/locations">https://cloud.google.com/about/locations</a>)</td><td>서비스 이용 통계와 오류 정보(세션 기록 포함), 원격 설정 요청(설치 ID와 그 인증 정보, 앱·기기 정보, 접속 IP 주소 — 이용 통계를 끄지 않은 경우 처음 연 시각과 앱 설정 상태도)(2-라)</td><td>서비스 개선·오류 수정·앱 설정 전달</td><td>제3항과 같음(원격 설정 요청은 제3항의 설치 식별자 줄과 같음)</td></tr>
<tr><td>Google LLC — 분석용 사본(BigQuery)</td><td>미국</td><td>서비스 이용 통계와 오류 정보(2-라)</td><td>서비스 개선·오류 수정</td><td>제3항과 같음</td></tr>
<tr><td>Google LLC — Google Play 결제 확인</td><td>미국 등 Google 데이터센터가 있는 나라(목록: <a href="https://www.google.com/about/datacenters/locations/">https://www.google.com/about/datacenters/locations/</a>)</td><td>구매 토큰, 상품 종류</td><td>골드 결제 확인</td><td>제3항과 같음</td></tr>
<tr><td>Apple Inc. (<a href="https://www.apple.com/kr/legal/privacy/contact/">https://www.apple.com/kr/legal/privacy/contact/</a>) — Apple 푸시 알림 서비스</td><td>미국 등 Apple 서버가 있는 나라(Apple은 미국·EU·영국과 글로벌 CBPR 참여국에 서버를 둔다고 밝힙니다)</td><td>알림 토큰, 알림 내용(보낸 사람의 라운지 이름과 라운지 내부 번호, 받는 사람의 내부 번호, 알림 종류 — 칵테일 주문 알림에는 보낸 사람의 내부 번호 대신 주문 번호)</td><td>iPhone 라운지 알림 전달</td><td>바로 전달하지 못하면(폰이 꺼져 있거나 인터넷에 연결되지 않은 때) 최대 30일 동안 맡아 두었다가 전달합니다. 앱마다 한 건만 맡아 둡니다. 그 밖의 보관은 Apple 방침에 따릅니다.</td></tr>
<tr><td>Apple Services Pte. Ltd.(대한민국 지사 개인정보 보호 팀: <a href="mailto:privacyoffice_korea@apple.com">privacyoffice_korea@apple.com</a> · 02-737-0448) — App Store 결제</td><td>싱가포르(운영 법인) · 미국·EU·영국 또는 글로벌 CBPR 참여국에 있는 Apple 서버</td><td>결제 정보(이용자가 App Store에서 Apple에 직접 입력하며 회사는 받지 않습니다)</td><td>골드 결제(iOS)</td><td>Apple 방침에 따름</td></tr>
<tr><td>Google LLC — Gmail (문의 메일함)</td><td>미국 등 Google 데이터센터가 있는 나라(목록: <a href="https://www.google.com/about/datacenters/locations/">https://www.google.com/about/datacenters/locations/</a>)</td><td>보낸 메일 주소, 메일에 적은 내용(2-차)</td><td>문의·신고·요청을 받고 답하기, 보관</td><td>제3항과 같음</td></tr>
<tr><td>Google LLC — Firebase App Check·Google Play (앱·기기 확인)</td><td>미국 등 Google 데이터센터가 있는 나라(목록: <a href="https://www.google.com/about/datacenters/locations/">https://www.google.com/about/datacenters/locations/</a>)</td><td>앱 식별값, 앱과 기기가 정상인지 살피는 데 쓰는 앱·기기 정보, 접속 IP 주소</td><td>칵테일 선물 요청이 모지또 앱에서 왔는지 확인</td><td>확인표는 발급 뒤 5분 동안만 쓸 수 있습니다. 그 밖은 Google 방침에 따름</td></tr>
<tr><td>Apple Inc. — App Attest (iPhone 앱·기기 확인)</td><td>미국 등 Apple 서버가 있는 나라(Apple은 미국·EU·영국과 글로벌 CBPR 참여국에 서버를 둔다고 밝힙니다)</td><td>앱 식별값, 폰이 만든 확인용 키와 그 확인 결과</td><td>iPhone에서 칵테일 선물 요청이 모지또 앱에서 왔는지 확인</td><td>Apple 방침에 따름</td></tr>
<tr><td>Meta Platforms, Inc. (문의: <a href="https://www.facebook.com/privacy/policy/">https://www.facebook.com/privacy/policy/</a> 의 연락 안내)</td><td>미국 등 Meta 데이터센터가 있는 나라(목록: <a href="https://datacenters.atmeta.com/all-locations/">https://datacenters.atmeta.com/all-locations/</a>)</td><td>2-타의 정보(설치·열기·닫기·첫 쉐-킷·체험·결제 신호와 결제 금액·통화, 메타 도구 오류 기록, 무작위 설치 식별값, 앱·기기 정보, 접속 IP 주소, 메타 광고·링크를 거친 경우의 광고·클릭 표식, Android 10 이하에서 Facebook 앱의 광고 연결용 값)</td><td>모지또 광고의 성과 측정과 노출 맞춤</td><td>Meta 방침에 따름</td></tr>
<tr><td>Google LLC — Cloud Translation·Cloud Pub/Sub</td><td>미국 등 Google 데이터센터가 있는 나라(처리 위치를 정할 수 없음 · 목록: <a href="https://www.google.com/about/datacenters/locations/">https://www.google.com/about/datacenters/locations/</a>)</td><td>칵테일 주문 글과 그 번역, 신고된 한마디(주문서 링크로 받은 칵테일이면 만든 사람이 적은 이름 포함), 주문 번호</td><td>주문 글 번역, 운영자에게 알리기</td><td>번역: 번역하는 동안만 메모리에 잠깐 둡니다 · 알리기: 전달하면 지웁니다(전달하지 못하면 최대 1일)</td></tr>
<tr><td>Telegram Messenger Inc. (문의: <a href="https://telegram.org/privacy">https://telegram.org/privacy</a>)</td><td>네덜란드 등 Telegram 데이터센터가 있는 나라(Telegram은 전체 목록을 밝히지 않습니다)</td><td>칵테일 주문 글과 그 한국어 번역, 신고된 한마디(주문서 링크로 받은 칵테일이면 만든 사람이 적은 이름 포함), 주문 번호</td><td>운영자가 칵테일 주문을 확인하기</td><td>최대 한 달</td></tr>
</tbody>
</table></div>
<p><strong>국외 이전을 거부하는 방법과 그 결과</strong></p>
<ul>
<li>라운지: 라운지에 로그인하지 않거나 라운지 계정을 탈퇴하면 위 라운지 항목은 더 이전되지 않습니다. 그 경우 라운지를 쓸 수 없습니다. 일기는 계속 쓸 수 있습니다.</li>
<li>라운지 알림만 원하지 않으면 앱 안 라운지 알림 설정에서 끌 수 있습니다.</li>
<li>통계·오류 정보: 앱 2.0부터는 더보기 › 앱 정보 › 이용 통계·오류 정보에서 이용 통계와 오류 정보를 각각 끌 수 있습니다. 이용 통계를 끄면 그때부터 이전되지 않습니다. 이때 앱은 이 폰의 통계 식별값과 사용자 속성을 지워 새 식별값으로 바꿉니다. 그래서 이미 보낸 정보와 이어지지 않습니다. 오류 정보는 같은 곳에서 끄면 늦어도 앱을 다시 열 때부터 이전되지 않습니다. 다만 끄기 전에 이미 보낼 준비를 마친 오류 보고·세션 기록(인터넷이 연결되지 않아 아직 나가지 못한 것)은 인터넷이 연결되면 전송될 수 있습니다. 어느 쪽이든 이미 보낸 정보는 그 자리에서 지워지지 않고, 제3항의 기간이 지나면 지워집니다. 어느 쪽을 꺼도 앱의 기능은 그대로 쓸 수 있습니다. 다만 오류 정보를 끄면 그 폰에서 오류가 나도 회사가 알 수 없어 원인을 찾아 고치기 어려울 수 있습니다. 2.0 전의 모든 판에는 앱 안에서 끄는 설정이 없습니다. 그 판에서 원하지 않으면 2.0이 나온 뒤 업데이트해서 끄거나, 앱을 지우면 그 뒤로는 이전되지 않습니다. 일기는 폰에만 있으니 지우기 전에 꼭 백업해 주세요.</li>
<li>메타 광고 성과 측정: 앱에서 더보기 › 앱 정보 › 이용 통계·오류 정보의 이용 통계를 끄면 그때부터 이전되지 않고, 그 뒤 앱이 켜질 때(Android 앱이 화면 없이 켜질 때 포함)는 메타 도구를 아예 켜지 않습니다. 다만 끄기 전에 이미 보낼 준비를 마친 것(인터넷이 연결되지 않아 아직 나가지 못한 것 포함)과 꺼졌다는 설정 기록 한 건은 끈 뒤 전송될 수 있습니다. 끈 직후 보내는 것에는 메타가 광고 맞춤에 쓰지 않도록 '사용 제한' 표시를 붙입니다. 꺼도 앱의 기능은 모두 그대로 쓸 수 있습니다.</li>
<li>원격 설정: 앱이 켜질 때 받아 오는 원격 설정(제2항 라) 가운데 설치 ID와 앱·기기 정보, 접속 IP 주소 전달은 앱이 작동하는 데 필요해 끌 수 없습니다(처음 연 시각과 앱 설정 상태는 이용 통계를 끄면 함께 빠집니다).</li>
<li>오류 진단 기록(제2항 나 — 회사 서버 원격 로그): 앱이 작동하는 데 필요해 끌 수 없습니다(Android).</li>
<li>결제: 골드를 결제하지 않으면 결제 정보는 이전되지 않습니다.</li>
<li>칵테일 선물의 앱 확인: 칵테일 선물을 만들지 않으면 이전되지 않습니다. 그 밖의 기능은 그대로 쓸 수 있습니다.</li>
<li>칵테일 주문의 번역과 운영자 확인: 칵테일을 주문하지 않고, 만들어 주는 칵테일에 한마디를 쓰지 않으면 이전되지 않습니다. 라운지의 다른 기능은 그대로 쓸 수 있습니다.</li>
<li>문의 메일: 메일을 보내지 않으면 이전되지 않습니다. 신고·차단·계정 삭제는 앱 안에서 할 수 있고, 이의 제기·열람 요구·앱을 쓸 수 없을 때의 계정 삭제 요청은 제16항의 전화로도 할 수 있습니다.</li>
</ul>
<hr />
<h2>8. 만 14세 미만 아동의 개인정보</h2>
<ul>
<li><strong>칵테일 라운지는 만 14세 이상만 쓸 수 있습니다.</strong> 라운지에 로그인할 때 만 14세 이상인지 확인하고, 확인하지 않으면 로그인할 수 없습니다. 회사는 확인한 시각만 기록하고 생년월일은 받지 않습니다.</li>
<li>회사는 만 14세 미만 아동의 라운지 정보를 알면서 처리하지 않습니다. 만 14세 미만이 라운지 계정을 만든 사실을 알게 되면(법정대리인이 알려 온 경우 포함) 그 계정을 지웁니다.</li>
<li>일기 등 라운지가 아닌 기능은 나이를 묻지 않습니다. 이 기능들은 제2항 가~마·타의 정보와, 나·다를 보낼 때 생기는 서버 접속 기록(제2항 사)만 처리합니다. 라운지 정보(제2항 바·아)는 처리하지 않습니다. 메일로 문의하면 제2항 차의 정보도, 칵테일 선물을 보내면 제2항 카의 정보도 처리합니다.</li>
<li>이용 통계와 오류 정보(제2항 라)는 앱 2.0부터 더보기 › 앱 정보 › 이용 통계·오류 정보에서 끌 수 있습니다. 법정대리인이 아동의 폰에서 꺼도 됩니다. 이용 통계를 끄면 메타 광고 성과 측정(제2항 타)도 함께 멈춥니다. 꺼도 앱의 기능은 모두 그대로 쓸 수 있습니다. 다만 원격 설정을 받을 때의 설치 ID·앱·기기 정보·접속 IP 주소 전달과 Android 앱의 오류 진단 기록(제2항 나)은 끌 수 없습니다(제7항).</li>
<li>만 14세 미만 아동의 법정대리인은 아동의 개인정보에 대해 제11항의 권리를 행사할 수 있습니다.</li>
</ul>
<hr />
<h2>9. 민감한 내용이 공개될 수 있는 경우와 공개하지 않는 방법</h2>
<p>① 회사는 건강 등 민감정보를 따로 묻거나 모으지 않습니다. 다만 모지또는 감정을 기록하는 앱이라, 이용자가 라벨 이름이나 스토리의 글·사진에 건강 등 민감한 내용을 직접 적었다면 '라벨' 이상(라벨 이름)이나 '스토리'(글·사진)를 고른 친구에게 그 내용이 보일 수 있습니다. 칵테일 주문의 글이나 한마디에 적었다면 친구가 아닌 라운지 이용자에게도, 주문서 링크를 보냈다면 그 링크를 가진 사람에게도 보입니다.</p>
<p>② <strong>공개하지 않는 방법</strong></p>
<ul>
<li>공유 범위는 라운지에 들어갈 때, 그리고 그 뒤 언제든 친구마다 고를 수 있습니다(미공개·감정·라벨·스토리). 낮추거나 미공개로 바꾸면 그 친구에게서 그 자리에서 내려갑니다.</li>
<li>'라벨' 이상을 고른 친구가 없으면 라벨 이름이, '스토리'를 고른 친구가 없으면 스토리가 서버에 올라가지 않습니다.</li>
<li>라운지에서 나가면 그날 잔(감정·라벨·스토리·사진)을 바로 지웁니다.</li>
<li>칵테일 주문은 직접 남길 때만 올라갑니다. 앱에서 지우면 바로 내려갑니다.</li>
</ul>
<hr />
<h2>10. 자동화된 결정 — 라운지 이용 자동 정지</h2>
<ul>
<li>서로 다른 이용자 5명 이상이 한 계정을 신고하면, 그 계정의 라운지 이용이 사람의 확인 없이 자동으로 멈춥니다. 이는 신고가 쌓인 계정이 다른 이용자에게 닿지 않게 하기 위한 것입니다.</li>
<li>이 판단에는 신고 누계(서로 다른 신고자 수)만 씁니다. 신고 내용(라벨·스토리 등)은 자동 판단에 쓰지 않습니다.</li>
<li>칵테일 주문에서 들어온 신고는 이 수에 넣지 않습니다. 운영자가 직접 확인합니다.</li>
<li>정지되면 그 계정의 라운지에 있는 잔과 친구에게 간 사본, 보낸 친구 요청, 칵테일 주문과 만들어 준 칵테일을 내립니다. 일기와 폰의 기록은 건드리지 않습니다.</li>
<li>정지된 이용자는 <a href="mailto:mojitto.bar@gmail.com">mojitto.bar@gmail.com</a> 으로 설명을 요구하거나 이의를 제기할 수 있습니다(제16항의 전화로도 할 수 있습니다). 이때 의견을 함께 낼 수 있습니다. 회사는 요구를 받은 날부터 30일 안에 사람이 다시 검토하고 결과를 알립니다.</li>
<li>운영자도 신고 내용을 확인한 뒤 이용을 정지하거나 풀 수 있습니다.</li>
</ul>
<hr />
<h2>11. 정보주체와 법정대리인의 권리·의무 및 행사 방법</h2>
<p>① <strong>폰의 기록</strong>: 앱 안에서 언제든 직접 보고, 고치고, 지울 수 있습니다.</p>
<p>② <strong>백업 파일</strong></p>
<ul>
<li>Google Drive: 앱의 백업 해제 기능이나 Google 계정 설정에서 지울 수 있습니다.</li>
<li>iCloud: 앱에서 자동 백업을 끄거나, iPhone 설정 › Apple 계정 › iCloud › 저장 공간 관리에서 지울 수 있습니다.</li>
</ul>
<p>③ <strong>라운지 정보는 앱 안에서 직접 관리할 수 있습니다.</strong></p>
<ul>
<li>친구마다 공유 범위 바꾸기(미공개 포함)</li>
<li>라운지에서 나가기(서버에서 그날 잔을 지움, 폰의 일기는 그대로)</li>
<li>그날 기록 삭제(폰의 일기와 서버의 잔을 함께 지움)</li>
<li>내 칵테일 주문과 내가 만들어 준 칵테일 고치기·지우기(주문한 때부터 24시간 안에. 내 주문 지우기는 언제든)</li>
<li>친구 끊기, 차단·신고, 라운지 알림 끄기, 로그아웃</li>
<li>라운지 계정 탈퇴(제12항)</li>
</ul>
<p>④ <strong>회사 서버의 정보</strong>(제2항 나·다·바·사)와 <strong>메일로 보내 주신 정보</strong>(제2항 차)에 대해 열람·정정·삭제·처리정지를 제16항의 연락처로 요구할 수 있습니다. 회사는 지체 없이 조치합니다.</p>
<ul>
<li>법정대리인이나 위임을 받은 대리인도 요구할 수 있습니다. 이 경우 위임 사실을 확인할 수 있는 자료를 요청할 수 있습니다.</li>
<li>다른 사람의 계정을 지우는 일이 없도록 본인 확인을 위한 질문을 할 수 있습니다.</li>
<li>법령에 따라 요구를 거절하거나 일부만 들어줄 때는 그 이유와 이의를 제기하는 방법을 함께 알립니다. 이의는 같은 연락처로 제기할 수 있으며, 회사는 다시 검토해 결과를 알립니다.</li>
<li>요구하는 방법은 정보를 모을 때보다 어렵지 않게 합니다.</li>
</ul>
<p>⑤ <strong>통계 수집을 원하지 않는 경우</strong>: 앱 2.0부터는 더보기 › 앱 정보 › 이용 통계·오류 정보에서 이용 통계를 끌 수 있고, 오류 정보도 같은 곳에서 끌 수 있습니다(오류 정보를 끄면 그 폰의 오류를 회사가 알 수 없어 고치기 어려울 수 있습니다). 이용 통계를 끄면 앱이 통계 수집을 멈추고, 그 폰의 통계 식별값과 사용자 속성을 지워 새 식별값으로 바꿉니다. 그래서 이미 보낸 정보와 더는 이어지지 않습니다. 이미 보낸 정보는 그 자리에서 지워지지 않고, 제3항의 기간이 지나면 지워집니다. Android 앱 2.5·iPhone 앱 2.6부터는 이용 통계를 끄면 메타 광고 성과 측정(제2항 타)도 함께 멈추고, 그 뒤 앱이 켜질 때는 메타 도구를 켜지 않습니다(다시 켜면 메타 도구는 전과 같은 설치 식별값을 씁니다). 2.0 전의 모든 판에는 앱 안에서 끄는 설정이 없습니다. 그 판에서는 2.0이 나온 뒤 업데이트해서 끄거나, 앱을 지우면 그 뒤로는 보내지 않습니다(일기는 폰에만 있으니 지우기 전에 꼭 백업해 주세요). 처리정지는 제16항의 연락처로도 요구할 수 있습니다. 다만 회사는 어느 판이든 특정 폰의 전송을 멀리서 멈출 수 없습니다. 그래서 요구를 받은 날부터 10일 안에, 앱 2.0 이상이면 위 설정에서 끄는 방법을, 2.0 전의 판이면 업데이트해서 끄거나 앱을 지우는 방법을 그 이유와 함께 알립니다. 이미 보낸 정보는 회사가 그 폰의 정보를 찾을 수 있으면 요구를 받은 날부터 10일 안에 지우고, 찾을 수 없으면 그 이유를 알립니다. 찾지 못한 정보도 제3항의 기간이 지나면 지워집니다.</p>
<p>⑥ <strong>이용자의 의무</strong>: 이용자는 스토리 등에 다른 사람의 개인정보를 그 사람의 뜻에 반해 올리지 않아야 합니다. 라운지에서 본 친구의 정보를 친구의 뜻에 반해 퍼뜨리지 않아야 합니다(앱의 공유 기능으로 만든 Cheers 카드는 이용약관 제8조를 따릅니다).</p>
<hr />
<h2>12. 라운지 계정 삭제(탈퇴)</h2>
<p><strong>앱에서 바로 지우기</strong><br />
라운지 탭(이 탭이 없는 앱은 칵테일 탭 › 라운지) › 오른쪽 위 사람 모양 단추(내 라운지) › 아래쪽 계정 칸 › <strong>라운지 계정 탈퇴</strong> › 지우기 (더보기 › 칵테일 라운지로도 갈 수 있어요)<br />
누르는 즉시 로그아웃되고 친구들 화면에서도 내 잔이 내려갑니다. 애플로 로그인했다면 마지막에 애플 확인 창이 한 번 더 뜹니다. 그 창을 닫으면 탈퇴가 취소됩니다.</p>
<p><strong>앱 없이 요청하기</strong><br />
폰을 잃어버렸거나, 앱을 지웠거나, 로그인이 되지 않으면 <a href="https://mojitto.bar/delete-account/">https://mojitto.bar/delete-account/</a> 의 안내대로 <a href="mailto:mojitto.bar@gmail.com">mojitto.bar@gmail.com</a> 으로 요청할 수 있습니다(제16항의 전화로도 할 수 있습니다). 회사는 본인임을 확인한 뒤 지우고 답장합니다.</p>
<p><strong>지워지는 순서</strong></p>
<ul>
<li><strong>바로</strong>: 로그인 정보(Google Firebase 인증 기록과 로그인 상태), 초대 코드와 초대장 링크, 카카오 회원번호로 계정을 찾는 기록, 알림을 받을 주소(알림 토큰), 라운지에 있던 잔과 거기 올린 라벨·스토리·사진(친구 화면에서도 내려감), 칵테일 주문과 만들어 준 칵테일</li>
<li><strong>몇 분 뒤부터 차례로, 24시간 안에</strong>: 라운지 이름, 친구 관계, Cheers 기록과 댓글, 주고받은 친구 요청, 내 차단 목록, 공유 범위 설정, 내가 한 신고와 그 증거, 이용 정지 기록</li>
<li>지운 계정은 되돌릴 수 없습니다. 같은 방법으로 다시 로그인하면 아무것도 없는 새 계정이 만들어집니다.</li>
</ul>
<p><strong>탈퇴 뒤에도 남는 것</strong></p>
<ul>
<li>다른 사람이 나를 신고한 기록과 증거: 신고부터 최대 90일. 내 이름은 지웁니다. 신고를 처리하고 악용을 막기 위해서입니다.</li>
<li>다른 사람이 나를 차단한 기록: 그 사람의 차단 목록에 이름 없이 내부 번호로만 남습니다. 그 사람이 차단을 풀거나 탈퇴하면 사라집니다.</li>
<li>옛 친구 쪽 Cheers 판정 기록, 알림 발송 기록, 요청 횟수 기록: 최대 이틀 안에 자동으로 지워집니다.</li>
<li>라운지 서버 접속 기록: 3개월(「통신비밀보호법」에 따라 보관 · 정리 작업 때문에 며칠 더 남을 수 있습니다) · 그 밖의 서버 기록: 30일</li>
<li>메일로 탈퇴를 요청했다면 그 메일: 답장한 날부터 30일</li>
<li>보낸 칵테일 선물: 선물은 계정과 이어져 있지 않아 탈퇴와 상관없이 만든 때부터 30일 뒤 지워집니다. 먼저 지우려면 선물 링크를 적어 메일로 요청해 주세요.</li>
<li>Google Firebase 인증 기록의 Google 쪽 백업: 최대 180일</li>
</ul>
<p><strong>로그인 연결</strong></p>
<ul>
<li>애플로 로그인했다면, 탈퇴할 때 앱이 애플 로그인 연결 해제를 함께 요청합니다.</li>
<li>카카오로 로그인했다면, 탈퇴할 때 앱이 카카오 연결 끊기를 함께 요청합니다.</li>
<li>구글 연결은 앱이 끊지 않습니다. Google 계정 › 보안 › 타사 앱 및 서비스와의 연결에서 직접 끊을 수 있습니다.</li>
<li>연결 해제가 실패했을 때도 직접 끊을 수 있습니다(카카오: 카카오톡 설정 › 카카오계정 › 계정 이용 › 외부 서비스 · 애플: iPhone 설정 › Apple 계정(내 이름) › 로그인 및 보안 › Apple로 로그인).</li>
</ul>
<p><strong>골드와 일기</strong><br />
골드 회원권과 구독은 라운지 계정과 따로입니다. 탈퇴해도 지워지거나 해지되지 않습니다. 구독 해지는 Google Play·App Store의 구독 관리에서 해 주세요. 폰의 일기는 라운지 계정과 상관없이 그대로입니다.</p>
<hr />
<h2>13. 개인정보의 파기 절차 및 방법</h2>
<p>① 폰에 저장된 정보는 앱을 지우면 폰에서 지워집니다. 회사는 이에 관여하지 않습니다.</p>
<p>② 회사 서버의 정보는 제3항의 보유 기간이 지나거나 목적을 다하면 지체 없이 지웁니다.</p>
<ul>
<li>라운지 정보는 10분마다 도는 정리 작업이 보유 기간이 지난 것을 지웁니다. 만료 표시(TTL)와 저장소 수명 규칙이 한 번 더 지웁니다.</li>
<li>사진은 그 자리 삭제, 정리 작업, 저장소 수명 규칙으로 세 번 확인해 지웁니다.</li>
<li>문의 메일은 제3항의 기간이 지나면 5일 안에 메일함과 휴지통에서 지웁니다.</li>
</ul>
<p>③ 전자 파일 형태의 정보는 되살릴 수 없는 방법으로 지웁니다. 라운지 사진 저장소는 지운 파일을 따로 보관하는 기능(소프트 삭제)을 쓰지 않습니다.</p>
<p>④ 라운지 서버는 따로 백업을 만들지 않습니다. 다만 데이터베이스 기능상, 지운 정보가 최대 1시간 동안 시스템 안에 이전 상태로 남을 수 있습니다.</p>
<p>⑤ 탈퇴할 때의 파기는 제12항을 따릅니다.</p>
<p>⑥ 법령에 따라 보존해야 하는 정보는 다른 정보와 분리해 저장하고, 그 기간이 지나면 지웁니다. 지금 법령에 따라 따로 보존하는 정보와 그 근거·기간은 제3항 끝의 「법령에 따라 따로 보존하는 정보」에 적었습니다.</p>
<hr />
<h2>14. 개인정보의 안전성 확보 조치</h2>
<p>① <strong>필요한 것만 서버에 둡니다.</strong> 일기는 폰 안에만 있습니다. 라운지에는 이용자가 들고 간 그날의 잔 하나만 올라가고, 라벨·스토리·사진은 그것을 볼 친구를 고른 경우에만 올라갑니다. 칵테일 주문은 직접 남긴 경우에만 올라갑니다. 감정을 누른 시각은 보내지 않습니다. 라운지 서버 기록·라운지 알림·이용 통계에는 감정의 종류를 넣지 않습니다.</p>
<p>② <strong>짧게 보관합니다.</strong> 라운지의 잔과 내용은 처음 들어간 때부터 24시간이 지나면 지웁니다. 칵테일 주문은 주문한 때부터 24시간이 지나면 다른 사람에게 보이지 않습니다. 신고된 내용과 Cheers 기록, 칵테일 주문은 제3항의 기간만큼 남습니다.</p>
<p>③ <strong>사진의 위치 정보를 지웁니다.</strong> 서버가 사진을 다시 만들어 위치 정보 등 부가 정보 없이 저장하고, 원본은 저장하지 않습니다. 사진은 공개 주소 없이, 볼 자격이 있는지 매번 확인한 뒤에만 전달합니다.</p>
<p>④ <strong>본인 것만 읽게 합니다.</strong> 데이터베이스는 이용자가 자기 정보만 읽을 수 있게 하고, 쓰기는 서버만 합니다. 신고·이용 정지 기록은 이용자 앱이 읽을 수 없습니다.</p>
<p>⑤ <strong>친구의 내용을 폰에 남기지 않습니다.</strong> 친구에게서 받은 스토리·사진은 화면에 띄울 때만 메모리에서 쓰고, 폰 저장소나 캐시에 남기지 않습니다. Android에서는 사진 크게 보기 화면의 캡처를 막습니다.</p>
<p>⑥ <strong>암호화 통신을 씁니다.</strong> 앱과 서버가 주고받는 모든 정보는 암호화된 통신(HTTPS)으로 보냅니다.</p>
<p>⑦ <strong>기록을 최소로 남깁니다.</strong> 라운지 서버 기록에는 이름·감정·글·알림 토큰·카카오 회원번호를 남기지 않습니다. 오류 진단과 결제 확인 기록(제2항 나·다)에는 닉네임이 함께 남으며 30일 뒤 지워집니다. 로그인 서비스의 토큰은 서버에 저장하지 않습니다.</p>
<p>⑧ <strong>열람을 제한합니다.</strong> 회사는 라운지에 올라온 스토리와 사진을 서비스 운영 목적으로 열람하지 않으며, 신고 처리에 필요한 경우에 한해 신고된 내용만 확인합니다. 칵테일 주문은 모든 라운지 이용자가 보는 글이라, 올라오면 운영자가 글을 확인합니다.</p>
<p>⑨ <strong>접근 권한을 관리합니다.</strong> 개인정보를 처리하는 시스템의 접근 권한을 업무에 꼭 필요한 최소 인원에게만 줍니다.</p>
<p>⑩ <strong>관리 계획을 세워 지킵니다.</strong> 개인정보 보호를 위한 내부 관리계획을 세워 시행하고, 해마다 한 번 이상 지키고 있는지 점검합니다. 개인정보를 다루는 컴퓨터와 휴대폰은 저장 공간 전체를 암호화하고, 보안 업데이트를 바로 적용합니다.</p>
<hr />
<h2>15. 자동 수집 장치의 설치·운영 및 거부</h2>
<p>① 모지또 앱은 쿠키를 쓰지 않습니다. 앱 안에는 광고가 없으며, 광고식별자를 모으지 않습니다. (Android 앱은 통계 도구와 메타 도구의 광고식별자 수집을 꺼 두었고, iOS 앱은 광고식별자를 쓰지 않는 통계 도구를 쓰고, 메타 도구의 광고식별자 수집도 꺼 두었으며 '앱 추적 허용'을 묻지 않습니다.) 웹사이트 mojitto.bar 도 쿠키와 분석 도구를 쓰지 않으며, 회사는 웹사이트 방문 기록을 따로 모으지 않습니다(칵테일 선물·초대장·주문서 링크를 열 때는 그 내용을 보여 주려고 회사 서버에 요청하며, 이때 서버 접속 기록(제2항 사)이 남습니다). 다만 웹사이트는 GitHub Pages(GitHub)가 띄우고 글꼴은 jsDelivr 에서 불러옵니다. 그래서 웹사이트를 열면 브라우저가 보내는 IP 주소 등 접속 정보가 두 서비스에 전달됩니다. 이 정보는 각 서비스가 보안이나 통계를 위해 자기 개인정보처리방침에 따라 처리하며, 회사는 이 정보를 받거나 보지 않습니다.</p>
<p>② 회사는 서비스 이용 통계와 오류 수집을 위해 Google Firebase의 도구를 앱에 넣어 둡니다. 모으는 항목은 제2항 라와 같습니다. 또 앱(Android 2.5·iPhone 2.6부터)에는 광고 성과 측정을 위해 메타의 도구(Meta SDK)를 넣어 둡니다. 모으는 항목은 제2항 타와 같습니다.</p>
<p>③ 앱이 회사 서버와 통신하면(칵테일 선물·초대장·주문서 링크를 웹으로 여는 것 포함) 서버 접속 기록(제2항 사)이 자동으로 남습니다. 서버를 운영하는 데 꼭 필요해 거부할 수 없습니다. Android 앱은 라운지를 쓰지 않아도 오류 진단 기록을 보내거나 골드 결제를 확인할 때 이 기록이 남습니다.</p>
<p>④ 통계 수집을 원하지 않는 경우: 제11항 ⑤를 보세요.</p>
<p>⑤ 회사는 메타에 낸 모지또 광고의 효과를 재고, 그 광고가 모지또를 좋아할 만한 사람에게 보이도록 맞추기 위해 앱에서 제2항 타의 정보를 메타에 보냅니다. 메타는 이 정보를 메타의 개인정보처리방침에 따라 처리합니다. 원하지 않으면 이용 통계를 끄면 됩니다(제11항 ⑤). 이 밖에 회사는 이용자의 행태 정보를 맞춤형 광고에 쓰지 않으며, 다른 회사가 맞춤형 광고 목적으로 모으게 하지 않습니다. (통계 도구의 Google 신호 기능과, Google이 통계 정보를 자기 제품 개선이나 업계 비교에 쓰게 하는 데이터 공유 설정을 모두 꺼 두었습니다.)</p>
<hr />
<h2>16. 개인정보 보호책임자 및 열람 청구 접수·처리 부서</h2>
<p>① 회사는 개인정보 처리 업무를 총괄하고, 개인정보와 관련한 불만 처리와 피해 구제를 위해 아래와 같이 개인정보 보호책임자를 둡니다.</p>
<p>▶ 개인정보 보호책임자</p>
<ul>
<li>성명: 이준우(대표자)</li>
<li>연락처: <a href="mailto:mojitto.bar@gmail.com">mojitto.bar@gmail.com</a> · 010-5663-1891</li>
</ul>
<p>▶ 열람 청구를 받고 처리하는 곳</p>
<ul>
<li>개인정보 보호책임자 · <a href="mailto:mojitto.bar@gmail.com">mojitto.bar@gmail.com</a></li>
</ul>
<p>② 이용자는 개인정보 보호와 관련한 문의, 불만, 피해 구제, 라운지 계정 삭제를 위 연락처로 요청할 수 있습니다. 회사는 지체 없이 답하고 처리합니다.</p>
<hr />
<h2>17. 권익침해 구제 방법</h2>
<p>이용자는 개인정보 침해에 대한 구제를 받기 위해 아래 기관에 분쟁 해결이나 상담을 신청할 수 있습니다.</p>
<ul>
<li>개인정보 침해신고센터: (국번 없이) 118 / privacy.kisa.or.kr</li>
<li>개인정보 분쟁조정위원회: 1833-6972 / kopico.go.kr</li>
<li>대검찰청 사이버수사과: (국번 없이) 1301 / spo.go.kr</li>
<li>경찰청 사이버수사국: (국번 없이) 182 / ecrm.police.go.kr</li>
</ul>
<hr />
<h2>18. 그 밖의 사항</h2>
<ul>
<li>회사는 가명정보를 처리하지 않습니다.</li>
<li>회사는 수집 목적과 합리적으로 관련된 범위의 추가 이용·제공을 하지 않습니다.</li>
<li>회사는 국내대리인 지정 대상(국내에 주소나 영업소가 없는 사업자)에 해당하지 않습니다.</li>
</ul>
<hr />
<h2>19. 개인정보처리방침의 변경</h2>
<p>① 이 방침은 시행일부터 적용됩니다. 내용을 더하거나 빼거나 고칠 때는 시행 7일 전부터 앱이나 웹사이트로 알립니다. 다음 변경은 시행 30일 전부터 알립니다.</p>
<ol>
<li value="1">이미 모은 개인정보를 새 목적에 쓰거나, 다른 사람(제3자)에게 새로 주거나, 새로 국외로 옮기는 변경</li>
<li value="2">개인정보를 더 오래 보관하는 변경</li>
<li value="3">이용자가 새 기능을 따로 켜지 않아도 새로 모으게 되는 항목이 생기는 변경</li>
<li value="4">이용자의 권리를 줄이는 변경</li>
</ol>
<p>날수는 알린 날과 시행일을 빼고 셉니다. 라운지 계정이 있는 이용자에게는 앱 안 안내 등으로 따로 알립니다.</p>
<p>② 바뀐 내용은 바뀌기 전과 후를 비교해 공개합니다. → <a href="https://mojitto.bar/privacy/changes-2027-01-17/">https://mojitto.bar/privacy/changes-2027-01-17/</a> (2027년 1월 8일 개정의 비교 → <a href="https://mojitto.bar/privacy/changes-2027-01-08/">https://mojitto.bar/privacy/changes-2027-01-08/</a> · 2026년 12월 29일 개정의 비교 → <a href="https://mojitto.bar/privacy/changes-2026-12-29/">https://mojitto.bar/privacy/changes-2026-12-29/</a> · 2026년 12월 17일 개정의 비교 → <a href="https://mojitto.bar/privacy/changes-2026-12-17/">https://mojitto.bar/privacy/changes-2026-12-17/</a> · 2026년 11월 22일 개정의 비교 → <a href="https://mojitto.bar/privacy/changes-2026-11-22/">https://mojitto.bar/privacy/changes-2026-11-22/</a> · 2026년 11월 14일 개정의 비교 → <a href="https://mojitto.bar/privacy/changes-2026-11-14/">https://mojitto.bar/privacy/changes-2026-11-14/</a>)</p>
<p>③ 이전의 개인정보처리방침</p>
<ul>
<li>2027년 1월 8일 ~ 2027년 1월 16일 → <a href="https://mojitto.bar/privacy/2027-01-08/">https://mojitto.bar/privacy/2027-01-08/</a></li>
<li>2026년 12월 29일 ~ 2027년 1월 7일 → <a href="https://mojitto.bar/privacy/2026-12-29/">https://mojitto.bar/privacy/2026-12-29/</a></li>
<li>2026년 12월 17일 ~ 2026년 12월 28일 → <a href="https://mojitto.bar/privacy/2026-12-17/">https://mojitto.bar/privacy/2026-12-17/</a></li>
<li>2026년 11월 22일 ~ 2026년 12월 16일 → <a href="https://mojitto.bar/privacy/2026-11-22/">https://mojitto.bar/privacy/2026-11-22/</a></li>
<li>2026년 11월 14일 ~ 2026년 11월 21일 → <a href="https://mojitto.bar/privacy/2026-11-14/">https://mojitto.bar/privacy/2026-11-14/</a></li>
<li>2026년 7월 16일 ~ 2026년 11월 13일 → <a href="https://mojitto.bar/privacy/2026-07-16/">https://mojitto.bar/privacy/2026-07-16/</a></li>
<li>2020년 12월 8일 ~ 2026년 7월 15일 → <a href="https://mojitto.bar/privacy/2020-12-08/">https://mojitto.bar/privacy/2020-12-08/</a></li>
</ul>
<p>④ 이번 개정(2027년 1월 17일 시행)은 메타 광고 성과 측정 항목을 더한 것으로, ①에 따라 2026년 12월 17일에 알렸습니다.</p>
`,Ho=`<h1>Mojitto Privacy Policy</h1>
<p>Tapas (타파스) ("we", "us", or the "Company") sets out this Privacy Policy under the Personal Information Protection Act of the Republic of Korea, to protect your personal information and to handle any concerns about it quickly.</p>
<p>This policy applies to the Mojitto app (Android and iOS) and to the website mojitto.bar. On the stores we appear as "Tapas Maker" (Google Play) and "Junwoo Lee" (App Store, our representative).</p>
<p>This policy takes effect on January 17, 2027. (Announced on December 17, 2026)</p>
<p>If there is any difference between this English version and the Korean version, the Korean version prevails.</p>
<h2>At a glance</h2>
<ul>
<li><strong>Your diary stays on your phone.</strong> Unless you choose to show it to friends in the Lounge, your diary titles, entries and photos are not sent to our servers. The times you tapped emotions and your past records are not sent either.</li>
<li><strong>If you use the Cocktail Lounge, some things go to our servers.</strong> The Lounge is a feature you use by signing in with Kakao, Google or Apple. The cocktail and emotions of the day you bring into the Lounge, plus any labels, story and photos you choose to show to friends you pick, go to our servers in Seoul, Republic of Korea. <strong>We delete them 24 hours after you first enter the Lounge with that drink.</strong> However, reported content is kept for up to 90 days so we can review the report. Your Cheers history with a friend (both cocktails and the dates, and the comments you left each other) is kept until you are no longer friends. Your Lounge account (name and friend list) is kept until you delete it.</li>
<li><strong>Cocktail gifts are deleted after 30 days.</strong> When you send a friend a cocktail by link, the name, Mojitto outfit, cocktail and short message in the gift are kept on our servers in Seoul, Republic of Korea for 30 days and then deleted. We don't store who sent it. Anyone who has the link can see the gift.</li>
<li><strong>Cocktail orders can be seen by Lounge users who aren't your friends.</strong> When you order a cocktail in the Lounge, your Lounge name, the emotions you picked and the text you wrote are shown to everyone signed in to the Lounge. When you make a cocktail for someone, your Lounge name, the cocktail and your short message are shown. If you make an order link and send it, anyone who has the link can see your Lounge name, the emotions you picked and the text you wrote without signing in (until 24 hours after the order was placed). <strong>Other people stop seeing them 24 hours after the order was placed.</strong> After that, only the person who ordered can see the order under 'My orders', together with the cocktails and short messages they received, and we keep it until they delete the order or their account. You can delete your order at any time. Nothing is taken from your diary entries or emotions.</li>
<li><strong>You can delete your Lounge account in the app at any time.</strong> If you can't use the app, you can ask us by email by following <a href="https://mojitto.bar/delete-account/">https://mojitto.bar/delete-account/</a>.</li>
<li><strong>Usage statistics and crash information go to Google Firebase. From app version 2.0, you can turn each of them off in More › App Information › Usage Stats · Crash Info</strong> (versions before 2.0 have no setting to turn them off). They never include your diary entries or photos, but the statistics do include summary values such as the type of cocktail you got that day and how many emotions you tapped. The app has no ads, and we don't collect advertising IDs.</li>
<li><strong>We measure our ads on Meta (Instagram and Facebook).</strong> We run Mojitto ads on Meta. To measure whether people who saw an ad installed the app, got their first cocktail or paid for Gold, the app (Android 2.5 and iPhone 2.6 and later) sends those signals and device information to Meta when the app is installed or opened and when these things happen. It never sends your diary entries, photos or emotions. If you turn off usage statistics, sending to Meta stops too.</li>
<li>The Lounge is only for people <strong>aged 14 or older</strong>.</li>
</ul>
<p>This summary is here to help you understand the policy. The full text below is what applies.</p>
<hr />
<h2>1. Why we process personal information</h2>
<p>We process personal information only for the purposes below. If a purpose changes, we will tell you in advance and follow the steps the law requires.</p>
<ol>
<li value="1"><strong>Diagnosing app errors and answering your questions</strong><br />
To find the cause when the app has an error, and to answer your questions (for example about payments).</li>
<li value="2"><strong>Checking and restoring Gold (subscription and lifetime membership)</strong><br />
To check that a payment is valid, and to restore Gold when you change phones or reinstall the app.</li>
<li value="3"><strong>Usage statistics</strong><br />
To learn which features are used and how often, how stable the app is, and where Gold purchases get stuck, so we can fix and improve the service. Your diary entries and photos are never part of these statistics. We don't use this for ads or for other companies' purposes. Measuring our ads is covered separately in 9 below.</li>
<li value="4"><strong>Backup (only if you turn it on)</strong><br />
To keep your records in your own cloud storage.</li>
<li value="5"><strong>Providing the Cocktail Lounge</strong><br />
To create your Lounge account and confirm your sign-in; to connect you with friends; to deliver the day's drink, emotions, labels and story to the friends you choose; to detect and record Cheers; to deliver comments to a friend you had Cheers with; to show cocktail orders and the cocktails made for them to Lounge users (order text is translated into the app's languages); to show past orders again to the person who placed them; and to send Lounge notifications.</li>
<li value="6"><strong>Keeping the Lounge safe</strong><br />
To handle reports and blocks, have an operator check cocktail orders and delete inappropriate ones, prevent misuse (including checking that a request to create a cocktail gift comes from the Mojitto app), and suspend Lounge use when necessary; and to fix server problems and keep our servers secure.</li>
<li value="7"><strong>Confirming you are 14 or older</strong><br />
The Lounge is only for people aged 14 or older, so we confirm this.</li>
<li value="8"><strong>Delivering cocktail gifts</strong><br />
To show a cocktail gift you created to the people who receive its link.</li>
<li value="9"><strong>Measuring our ads</strong><br />
To measure how well the Mojitto ads we run on Meta (Instagram and Facebook) lead to installs, first use and payments, and to tune those ads so they are shown to people likely to enjoy Mojitto.</li>
</ol>
<p>We process only the minimum information needed for these purposes.</p>
<hr />
<h2>2. What personal information we process</h2>
<h3>A. Information stored on your phone</h3>
<p>Diary titles, entries and attached photos; emotion records and the times you tapped them; cocktail results; labels; your nickname; reminder times (the hour is sent as usage statistics — Section 2-D); your screen-lock passcode; your biometric-unlock setting; unfinished stories (drafts); app settings.</p>
<ul>
<li>This information stays in your phone's storage. <strong>Except for the cases described in B to F below</strong>, it is never sent to our servers.</li>
<li>Stories, photos and label names from days you did not bring into the Lounge, past records, reports and search terms are not sent to our servers. However, each time you SHAKE-IT, the values below are sent to Google Firebase as usage statistics (Section 2-D), on both Android and iOS (from app version 2.0, they are not sent if you turn off usage statistics).
<ul>
<li>the type of cocktail you got</li>
<li>your emotion count and share of positive emotions (as ranges, not exact numbers; which emotions you tapped is never sent)</li>
<li>whether labels are attached, the number of labels (that day's total and the most attached at once), and the range of how many labels you own</li>
<li>whether a photo is attached</li>
<li>whether the record is for today, or how many days back it is</li>
<li>the hour you shook it (hour only)</li>
<li>whether reminders are on, and the reminder hour (hour only)</li>
<li>(Android) whether you use Google Drive backup</li>
</ul></li>
<li>When you unlock the app with Face ID, Touch ID or fingerprint, your phone's system does the check. The app only learns whether it succeeded. It never receives your face or fingerprint data.</li>
<li>Home-screen and lock-screen widgets only read records on your phone to draw their pictures. They don't connect to the internet.</li>
</ul>
<h3>B. Sent to our servers to diagnose errors and answer questions (Android)</h3>
<p>Nickname, device identifier, error messages and where the error happened, app version, OS version, and the order number if the error is about a payment.</p>
<ul>
<li>If restoring a backup is rejected, we send only the reason and the date. We don't send diary content. (If a record sent by an old version of the app contains diary content, our server removes it and keeps only the date before saving.)</li>
<li>The Android app also sends errors that happen while a reminder goes off or auto-backup runs, even when you haven't opened the app.</li>
<li>The device identifier is an irreversibly transformed version of your Android device's ID (ANDROID_ID). When you delete the app, the value saved on your phone is removed, but <strong>the same value is created again if you reinstall the app</strong>. It changes if you factory-reset your phone. This value may also be used for the crash information in D.</li>
<li>The iOS app does not send this information. However, the iOS app also sends the crash information in D (such as records of the app closing unexpectedly) to Google Firebase.</li>
</ul>
<h3>C. Sent to our servers to check Gold payments (Android)</h3>
<p>Nickname, a purchase token used to confirm the payment, and the product type (subscription or lifetime membership).</p>
<ul>
<li>The iOS app checks payments on your phone. It does not send payment information to our servers.</li>
</ul>
<h3>D. Usage statistics and crash information (collected automatically, Android and iOS — from app version 2.0 you can turn them off)</h3>
<p>We use Google Firebase's analytics tool (Google Analytics for Firebase) and crash-reporting tool (Firebase Crashlytics). What you can turn off from app version 2.0 is usage statistics and crash information. The basic sending for remote settings below can't be turned off (Section 7).</p>
<ul>
<li><strong>App usage</strong>: which features you use; the time of day you write records; whether reminders and backup are on, and the reminder hour (hour only); which cocktail you got; the ranges of your emotion count and share of positive emotions (never the types of emotions); the number of labels and the range of how many labels you own; whether a photo is attached; Lounge steps and their results, including viewing, placing and fulfilling cocktail orders (never names, text, label names or search terms); how often you open, create and send cocktail gifts, the mood you picked, whether you picked the cocktail yourself, whether you wrote a message, and the kind of app you sent it with (never names, messages or links); screens you visit (Android); backup and restore results (success or failure type, and ranges of duration, file size and record count); whether reminders went off and how late they were; and whether you received Lounge notifications. The Android app sends usage statistics even when you haven't opened the app. It sends the results when a reminder goes off, when auto-backup runs, and when a Lounge notification arrives. When a reminder goes off, it also sends the exact-alarm permission and battery-saving status at that moment. When the app starts without a screen, for example after your phone restarts, the app is updated or the time settings change, it records your app settings and the exact-alarm permission again. These values may also be sent when you haven't opened the app.</li>
<li><strong>App settings</strong>: whether you are a Gold member, your cocktail color setting, whether auto-backup is on, whether you use labels, how often you SHAKE-IT (in levels only), garnishes you own and wear, and similar settings.</li>
<li><strong>Device information</strong>: device model, OS version, language, time zone, an app installation ID (app instance ID); on Android, the exact-alarm permission and the app's battery-saving status (standby bucket and background restriction); and on iOS app versions before 2.0, the identifier for vendor (IDFV — the iOS app doesn't send it from version 2.0).</li>
<li><strong>Approximate location</strong>: country and city estimated from your IP address. We don't collect precise location.</li>
<li><strong>Crash information</strong>: device model, OS, memory and storage status, an installation ID, app activity just before the crash, and, in some Android reports, the device identifier in B. The crash-reporting tool also sends the following even when the app hasn't crashed:
<ul>
<li>a session record each time you open the app (start time, installation ID, app and device information — used to count the share of use without crashes; Android and iOS)</li>
<li>from iOS app version 2.0: when a backup or restore fails, a code for the type of failure (never diary content or file names)</li>
</ul></li>
<li><strong>Remote settings</strong>: When the app starts, it fetches feature on/off values and the minimum supported version from Google Firebase. When it does, your installation ID and its authentication token, app information (app version, build number and package name), and device information (OS version, language, the country set on your device, and time zone) are sent. Because the values are fetched over the internet, your IP address is also sent to Google. Sending the installation ID and its authentication token, app and device information, and IP address is needed for the app to work and can't be turned off (Section 7). While usage statistics are being sent (that is, if you haven't turned off usage statistics), the time you first opened the app and the "App settings" above (such as whether you are a Gold member) are also sent.</li>
</ul>
<p>The app has no ads, and we don't collect advertising IDs. We don't track you across other companies' apps or websites. However, to measure our ads on Meta, the app sends some signals to Meta, and Meta matches them with records of people seeing or tapping ads in Meta's apps (see L below).</p>
<h3>E. If you turn on backup</h3>
<ul>
<li><strong>Android — Google Drive backup</strong>: A backup file containing your full diary and attached photos is saved to an app-only area of <strong>your own Google Drive</strong>. Only the Mojitto app can use that area, and <strong>we can't see it either</strong>. The Google account address you connect is stored only on your phone.</li>
<li><strong>iOS — iCloud auto-backup</strong>: Off by default. If you turn it on, a backup file containing your full diary and photos is kept in an app-only area of <strong>your own iCloud Drive</strong>, and only the most recent one is kept. It doesn't appear in the Files app, and <strong>we can't see it either</strong>.</li>
<li><strong>Backup to a file</strong>: You save a backup file to a place you choose (another app, Files and so on). It doesn't go through our servers.</li>
<li>Your iPhone's iCloud device backup may also include your Mojitto diary. Apple handles that backup; the app does not send it.</li>
</ul>
<h3>F. If you use the Cocktail Lounge (signed-in users only)</h3>
<p>The Lounge is only available after you sign in. If you don't sign in, the Lounge sends nothing to our servers (for cocktail gifts, which work without signing in, see K below; for making a cocktail through an order link without signing in, see 8) below). Lounge information is stored on servers in <strong>Seoul, Republic of Korea</strong> (for sign-in records and notifications, see Section 7).</p>
<p><strong>1) Lounge account</strong></p>
<ul>
<li>The identifier of your sign-in service: your Kakao member number, Google user ID or Apple user ID, whichever you used (see H below)</li>
<li>If you sign in with Google: your Google account's email address, name and profile photo URL (stored in Google Firebase's sign-in records; not copied to the Lounge database)</li>
<li>Your internal Lounge ID, your Lounge name (the same as your app nickname), your invite code, and your invitation links (from app version 2.4 — when the link was made, the garnish you were wearing, the cocktail you were holding, and the app language)</li>
<li>When you signed up, and the last day you used the app (recorded once a day when you open the app while signed in)</li>
<li>When you confirmed you are 14 or older (we don't ask for your date of birth)</li>
<li>When you agreed to the Terms of Use and confirmed you had read this Privacy Policy, and which version (for this version, 2027-01-17)</li>
<li>Your Lounge notification settings</li>
</ul>
<p>If you change your app nickname while signed in, your Lounge name changes too, including the copies your friends have. (Names already saved in block lists and reports stay as they were at that time.)</p>
<p><strong>2) The drink you bring into the Lounge for the day</strong></p>
<ul>
<li>The day's cocktail, the time you shook it, the diary date, the glass shape and color, and the garnish you're wearing</li>
<li>The types and counts of the day's emotions</li>
<li>The sharing range you chose for each friend</li>
<li><strong>We never send the times you tapped emotions.</strong></li>
</ul>
<p>When you enter the Lounge, the types and counts of the day's emotions are stored on our servers. A friend sees them only after you Cheers with that friend, and only if you chose to show "Emotions" or more to that friend.</p>
<p><strong>3) Labels, story and photos — only if you choose a friend to see them</strong></p>
<ul>
<li>Label names and counts, and the emotions you attached the labels to: only if you choose at least one friend to see "Labels" or more</li>
<li>Story title, text and photos: only if you choose at least one friend to see "Story"</li>
<li>Only the record for that day, written on the phone you entered the Lounge with, is sent. If no friend is left to see it, we delete it right away.</li>
<li><strong>Photos</strong>: before saving, our server makes a new copy (shrinking it if its long side is over 1280 pixels) and <strong>saves only a copy with location and other embedded data (EXIF) removed</strong>. We don't keep the original.</li>
</ul>
<p><strong>4) Friends, Cheers and blocks</strong></p>
<ul>
<li>Friend list: your friend's Lounge name, the date you became friends, the sharing range you chose for that friend, and your Cheers count</li>
<li>Friend requests: the sender's Lounge name, when it was sent, and the garnish the sender was wearing</li>
<li>Cheers history: when two drinks first clinked, both people's cocktails and diary dates, and the glass shapes and colors. <strong>It contains no emotions.</strong> Note that the cocktail itself is chosen from that day's emotions.</li>
<li>Cheers comments (from app 2.1): the words (up to 200 characters) and the cocktail you send to a friend you had Cheers with, and the times the comment was left and edited. They are stored in the Cheers history of both the writer and the friend who receives them.</li>
<li>Cheers check record: when the Cheers happened and when each drink was shaken (used only to check Cheers; deleted 24 hours after the last Cheers)</li>
<li>Block list: the blocked person's Lounge name (at the time of blocking), when you blocked them, whether they were a friend, whether you blocked them through a report, and the sharing range you had chosen for them just before</li>
</ul>
<p><strong>5) Reports and suspensions</strong></p>
<ul>
<li>Report record: the internal Lounge IDs of the reporter and the reported person, the reported person's name at the time, the reason (chosen from a fixed list — there is no free-text box), and when it was reported</li>
<li>Report evidence: a copy of what the reporter could see of the other person at the moment of the report, based on the sharing range and Cheers (label names, the full story title and text, and photos), plus the cocktail and diary date, and the Cheers comments the reported person left for the reporter (up to the latest 50) and, for a report made in cocktail orders, the text of the reported order or the reported cocktail and short message. Emotions are not included in report evidence.</li>
<li>Suspension record: the number of reports, whether Lounge use is suspended and when, and an operator's note</li>
</ul>
<p><strong>6) Notifications</strong></p>
<ul>
<li>Your phone's push notification token, phone type (Android or iOS), and when it was registered — up to 10 phones per person</li>
<li>Notification log: who sent which kind of notification to whom and when (to limit how many notifications are sent per day)</li>
</ul>
<p>The push token is created and registered only after you sign in to the Lounge.</p>
<p><strong>7) Preventing misuse</strong></p>
<ul>
<li>The number of requests per feature, per day (to block excessive requests)</li>
</ul>
<p><strong>8) Cocktail orders</strong></p>
<ul>
<li>Orders: the types and counts of the emotions you picked for the order, the text you wrote (20–200 characters) and its translations (the app's five languages), and when you ordered</li>
<li>Cocktails made for an order: the cocktail, a short message (up to 200 characters — left out if you write none), the garnish you were wearing, and when it was made</li>
<li>Who ordered and who made the cocktail is stored by internal Lounge ID. Only the Lounge name is shown on screen.</li>
<li><strong>Order links</strong>: When you make an order link, the link (a random string), the Mojitto outfit (garnish) you were wearing when you made it and the app language are stored with the order. The link stops opening 24 hours after the order was placed.</li>
<li><strong>Cocktails made through an order link</strong>: People who make a cocktail through an order link don't sign in. We store the name they type, the cocktail they pick and their short message, and show them only to the person who ordered. They are kept until the person who ordered deletes them or their account, and if one is reported, our operator checks the name and the short message. The name is up to 20 characters and the short message up to 200. To prevent too many requests, we count requests per scrambled value of the connecting IP address (per hour and per day). The order page doesn't use cookies or analytics tools; so that one browser can make only one cocktail, it stores a random value and the cocktail made in the browser.</li>
<li><strong>Translation</strong>: So that people who use other languages can read it, order text is translated with Google's translation service. We send only the text, never your name. Short messages are not translated.</li>
<li><strong>Operator check</strong>: When an order is placed or its text is changed, the text, its Korean translation and the order number are sent to our operator's Telegram so the operator can check it. The same goes for reported orders and reported short messages. Lounge names and emotions are not sent. However, when a cocktail made through an order link is reported, the name its maker typed is sent together with the short message.</li>
</ul>
<p>The emotions and text of an order are ones you pick and write on the spot. Nothing is taken from the emotions or text in your diary.</p>
<h3>G. Server access logs (created automatically)</h3>
<p>When the app communicates with our servers (the Lounge, and the servers in B and C), and when a cocktail gift link, invitation link or order link is opened in a web browser, the following is recorded automatically:</p>
<p>IP address, app and device information (user agent — on iOS this includes the app build number and OS version), time of the request, the name of the function called, app type and version (in error-diagnosis logs), and your internal Lounge ID (for the Lounge).</p>
<ul>
<li>Lounge server logs don't record names, emotions, text, push tokens or Kakao member numbers. Error-diagnosis and payment-check logs (B and C above) include your nickname and are deleted after 30 days. Lounge server access logs are kept for 3 months as required by law, then deleted (Section 3).</li>
</ul>
<h3>H. Information we receive from others (sign-in services)</h3>
<p>When you sign in to the Lounge, we receive the following from the sign-in service you choose:</p>
<div class="table-wrap"><table class="cols-3">
<thead><tr><th>Sign-in service</th><th>What we receive</th><th>What we don't receive</th></tr></thead>
<tbody>
<tr><td>Kakao (Kakao Corp.)</td><td>Kakao member number</td><td>Nickname, profile photo, email address (our server uses only the member number and does not save anything else)</td></tr>
<tr><td>Google (Google LLC)</td><td>Google user ID, email address, name, profile photo URL</td><td>—</td></tr>
<tr><td>Apple (Apple Inc.)</td><td>Apple user ID</td><td>Name, email address (we don't request them)</td></tr>
</tbody>
</table></div>
<ul>
<li>We store the Kakao member number in a transformed form rather than as is, but we treat this as processing the member number.</li>
<li>When you sign in with Kakao, the Kakao app or SDK may send device information needed for sign-in (app and OS versions, device model and so on) to Kakao. Kakao's privacy policy applies to that.</li>
</ul>
<h3>I. Legal basis</h3>
<p>Under Article 22(3) of the Personal Information Protection Act, we list separately the information we process without consent and the legal basis for it.</p>
<div class="table-wrap"><table class="cols-3">
<thead><tr><th>Purpose</th><th>Legal basis</th><th>Items</th></tr></thead>
<tbody>
<tr><td>Lounge account and sign-in, friends, delivering drinks, emotions, labels, stories and photos to the friends you choose, Cheers, cocktail orders, Lounge notifications</td><td>Article 15(1)(4) (performing a contract — the Lounge contract formed when you agree to the Terms of Use on the sign-in screen)</td><td>2-F 1)–4), 6), 8); 2-H</td></tr>
<tr><td>Handling reports and blocks, suspensions, operator checks of cocktail orders, preventing misuse</td><td>Article 15(1)(4) (performing a contract). Report records and report evidence kept after an account is deleted (up to 90 days) are processed under Article 15(1)(6) (legitimate interest — reviewing reports and preventing misuse by the same person)</td><td>2-F 5), 7), 8)</td></tr>
<tr><td>Server security</td><td>Article 15(1)(6) (legitimate interest — only to the extent needed to protect our servers from attacks and misuse)</td><td>2-G</td></tr>
<tr><td>Keeping records as required by law (Gold payment and dispute records, Lounge server access logs)</td><td>Article 15(1)(2) (legal obligation — Article 6 of the Act on the Consumer Protection in Electronic Commerce, Etc., and Article 15-2 of the Protection of Communications Secrets Act)</td><td>"Information kept separately because the law requires it" at the end of Section 3</td></tr>
<tr><td>Diagnosing errors and answering questions</td><td>Article 15(1)(4)</td><td>2-B</td></tr>
<tr><td>Checking and restoring Gold payments</td><td>Article 15(1)(4)</td><td>2-C</td></tr>
<tr><td>Crash information, remote settings</td><td>Article 15(1)(4) (performing a contract — needed to find and fix errors so the app works properly, and to receive feature on/off values and the minimum supported version)</td><td>2-D crash information; remote settings (except the time you first opened the app and your app settings)</td></tr>
<tr><td>Usage statistics (Section 1-3)</td><td>Article 15(1)(6) (legitimate interest — processed only to the extent needed to fix and improve the service. We never include diary text, photos or names; counts and shares are grouped into ranges; and we don't use them for ads. If you don't want this, you can refuse as described in Section 11-5)</td><td>2-D app usage, app settings, device information and approximate location; and the time you first opened the app and your app settings, sent along when remote settings are fetched</td></tr>
<tr><td>Backup</td><td>Kept in your own storage when you turn it on — Article 15(1)(4)</td><td>2-E</td></tr>
<tr><td>Handling questions, reports and requests you email us</td><td>Article 15(1)(4) (acting on your request). If someone who is not a user tells us about an infringement of their rights, Article 15(1)(6)</td><td>2-J</td></tr>
<tr><td>Creating and delivering cocktail gifts</td><td>Article 15(1)(4) (acting on your request — needed to create the gift you asked for by tapping "Send gift" and show it to the people who receive its link)</td><td>2-K</td></tr>
<tr><td>Making a cocktail through an order link</td><td>Article 15(1)(4) (acting on your request — needed to show the cocktail, name and short message you asked us to send by tapping "Make a cocktail" to the person who ordered)</td><td>2-F 8)</td></tr>
<tr><td>App check and misuse prevention for cocktail gifts</td><td>Article 15(1)(6) (legitimate interest — only to the extent needed to protect our servers from flooding and misuse)</td><td>2-K</td></tr>
<tr><td>Measuring our ads on Meta (Section 1-9)</td><td>Article 15(1)(6) (legitimate interest — processed only to the extent needed to measure and tune the ads we run. We never include diary text, photos, emotions, names or advertising IDs. If you don't want this, you can refuse as described in Section 11-5)</td><td>2-L</td></tr>
</tbody>
</table></div>
<ul>
<li><strong>Turning off usage statistics</strong>: From app version 2.0, you can turn off usage statistics in More › App Information › Usage Stats · Crash Info. When you turn them off, the app stops collecting statistics and deletes this phone's statistics ID and user properties, replacing the ID with a new one. As a result, information already sent is no longer linked to this phone. Information already sent isn't deleted right away; it is deleted when the periods in Section 3 end. You can still use every feature of the app when they are off. All versions before 2.0 have no setting in the app to turn them off. Section 11-5 explains the options in more detail. From Android app version 2.5 and iPhone app version 2.6, turning off usage statistics also stops measuring our ads on Meta (Section 2-L).</li>
</ul>
<h3>J. If you email us</h3>
<p>Your email address and what you write (such as your Lounge name, how you signed in, your Google email address, details of a report or objection, and, if a legal guardian asks for deletion, the minimum material needed to confirm guardianship — we don't accept resident registration numbers)</p>
<ul>
<li>We use this only to handle and answer your question, report or request.</li>
<li>How long we keep it is set out in Section 3. Complaints and disputes about Gold payments, refunds or use are kept for 3 years as required by law.</li>
</ul>
<h3>K. If you send or receive a cocktail gift (from app version 2.4 · works without signing in)</h3>
<p>A cocktail gift lets you send a friend a cocktail by link. You can use it without signing in to the Lounge. The information below is sent to our servers in <strong>Seoul, Republic of Korea</strong> only when you tap "Send gift".</p>
<ul>
<li><strong>What a gift contains</strong>: the mood you picked (one of six), the cocktail, the sender's name (your app nickname — left out if you have none), the Mojitto outfit (garnish) you were wearing, a short message (up to 200 characters — left out if you write none), the app language, and the time it was created</li>
<li><strong>We don't store who sent it.</strong> A gift is not linked to a Lounge account or to your phone. So a gift you sent can't be taken back or edited in the app, and it is deleted 30 days after it was created. If you want it deleted sooner, email <a href="mailto:mojitto.bar@gmail.com">mojitto.bar@gmail.com</a> with the gift link.</li>
<li><strong>App check</strong>: We check that the request to create a gift comes from the Mojitto app. On Android, Google Play — and on iPhone, Apple — checks that the app and the device are genuine, and Google Firebase (App Check) issues a token that is sent with the request. The token doesn't say who you are. Our servers only check that the token is valid and don't store it.</li>
<li><strong>Preventing misuse</strong>: To block requests that come too often, we count requests per scrambled value of the connecting IP address and of the token (per hour).</li>
<li><strong>The receiver</strong>: When a gift link is opened in a web browser, the page asks our servers for the gift, and a server access log (G above) is recorded. The gift page doesn't use cookies or analytics tools.</li>
</ul>
<h3>L. Measuring our ads on Meta (collected automatically, Android app version 2.5 and iPhone app version 2.6 and later — not sent if you turn off usage statistics)</h3>
<p>We run Mojitto ads on Meta (Instagram and Facebook). To measure whether those ads actually lead to installs and use, a Meta tool in the app (the Meta SDK) sends the information below to Meta. It is sent only if you haven't turned off usage statistics (Section 2-D).</p>
<ul>
<li><strong>When it is sent</strong>: once, when the Meta tool first starts on this phone (an install signal — it is sent once at that point even on phones that already had the app); when you open and close the app (how long you used it); the first time you SHAKE-IT and get a cocktail (only once); when you start a free Gold trial or pay for a subscription or lifetime membership (the amount and currency paid); and when an error involving the Meta tool occurs, including errors that don't crash the app (the type and location of the error — usually sent the next time the app starts)</li>
<li><strong>What goes with it</strong>: a random installation ID created by the Meta tool, the app version, the store you got the app from, device information (device model, OS version, language and country, time zone, screen size, carrier, storage space and so on), and your connecting IP address. If you installed or opened the app through a Meta ad or a Facebook or Instagram link, that ad or click marker goes with it too (including the install source that Google Play reports). On phones with Android 10 or earlier that have the Facebook app installed, the Meta tool may read an ad-attribution value from that app and send it as well.</li>
<li><strong>iPhone app</strong>: The app doesn't ask for permission to track (App Tracking Transparency). So it tells Meta that tracking isn't allowed when it sends, and it never reads the advertising ID (IDFA). If you installed the app through a Meta ad, Apple may tell Meta whether the app was installed and first used, in a form that can't identify you, through Apple's ad measurement system (SKAdNetwork).</li>
<li><strong>When you haven't opened the app</strong>: In the Android app, the Meta tool also starts when the app starts without a screen, for example after your phone restarts, after the app updates, or for a notification or auto-backup. So the install signal, the request that fetches settings from Meta, and signals and error records kept on the phone because they couldn't be sent earlier may go out when you haven't opened the app. The iPhone app starts the Meta tool only when the app's screen opens.</li>
<li><strong>What is never sent</strong>: diary titles, text and photos, the kinds of emotions, labels, names and advertising IDs</li>
<li>We see only grouped numbers (such as the number of installs and payments) in Meta Ads Manager. We don't receive records about individual people.</li>
<li>iPhone app versions before 2.6 don't send this information.</li>
</ul>
<hr />
<h2>3. How long we keep personal information</h2>
<p>We delete information without delay once the periods below end. Lounge information is deleted by a cleanup job that runs every 10 minutes, and some of it is deleted again by an expiry setting (TTL). Information deleted only by the expiry setting may be deleted <strong>up to one day later</strong> than the stated period.</p>
<div class="table-wrap"><table class="cols-2">
<thead><tr><th>Information</th><th>Retention period</th></tr></thead>
<tbody>
<tr><td>Information stored on your phone</td><td>Until you delete the app (for iOS, see the note below)</td></tr>
<tr><td>Backup files (Google Drive, iCloud, files)</td><td>In your own storage until you delete them. They remain even if you delete the app</td></tr>
<tr><td>Error diagnosis and support records (2-B)</td><td>30 days from collection</td></tr>
<tr><td>Gold payment check records (2-C)</td><td>30 days from collection</td></tr>
<tr><td>Server access logs (2-G) — error-diagnosis and payment-check servers</td><td>30 days from collection</td></tr>
<tr><td>″ — Lounge servers</td><td>3 months from collection (they may remain a few days longer because of how the cleanup job runs · see "Information kept separately because the law requires it" below)</td></tr>
<tr><td>Emails, reports and requests (2-J)</td><td>1 year from the last email exchanged</td></tr>
<tr><td>″ — emails asking us to delete a Lounge account</td><td>30 days after we finish the deletion and reply (after that we keep only the date and result of handling, not who asked)</td></tr>
<tr><td>″ — complaints and disputes about Gold payments, refunds or use</td><td>3 years after we finish handling them (see "Information kept separately because the law requires it" below)</td></tr>
<tr><td>″ — material received to confirm a legal guardian</td><td>Deleted as soon as the check is done</td></tr>
<tr><td>Usage statistics (2-D)</td><td>In the analytics tool: events 2 months, user-level data 14 months (both from collection · Google deletes expired data once a month, so it may remain for up to one more month) · Analysis copies: 60 days from collection</td></tr>
<tr><td>Crash information (2-D)</td><td>In the crash-reporting tool: deletion begins 90 days after collection · Analysis copies: 60 days from collection</td></tr>
<tr><td>Installation ID (Firebase installation ID, 2-D)</td><td>Until you ask us to delete it. Deleted within 180 days of your request</td></tr>
<tr><td><strong>Lounge</strong> — the day's drink, emotions, labels, story and photos (your record and copies sent to friends)</td><td><strong>24 hours from when you first enter</strong> the Lounge with that drink</td></tr>
<tr><td>″ — when the above is deleted immediately</td><td><strong>Right away</strong> when you leave the Lounge, delete that day's record, set a friend to Hidden, unfriend, block, or when no friend is left to see it</td></tr>
<tr><td>″ — record of when you first entered</td><td>25 hours</td></tr>
<tr><td>″ — friend requests</td><td>14 days from sending (right away if accepted or declined; removed during account-deletion cleanup if either account is deleted)</td></tr>
<tr><td>″ — Cheers check record</td><td>24 hours from the last Cheers</td></tr>
<tr><td>″ — friend list, Cheers history, Cheers comments, block list</td><td>Until you unfriend, unblock, or delete your account (a comment is deleted when its writer deletes it; if the receiver deletes it, it is removed only on the receiver's side)</td></tr>
<tr><td>″ — cocktail orders (emotions, text and translations) and the cocktails and short messages made for them</td><td><strong>Until the person who ordered deletes the order or their account</strong> (other users can see it only for 24 hours from when the order was placed; editing doesn't extend it. Deleted right away if an operator deletes it; if the writer is suspended, anything still within the 24 hours is deleted right away. Deleting an order also deletes the cocktails made for it. A cocktail made for an order is also deleted if its maker deletes it or their account. A cocktail made through an order link, with its name and short message, is deleted when the person who ordered deletes, reports or blocks that cocktail)</td></tr>
<tr><td>″ — order text and short messages sent to our operator's Telegram</td><td>Up to one month</td></tr>
<tr><td>″ — Lounge account (sign-in identifier, Lounge name, invite code, confirmation records, notification settings, last-use date)</td><td>Until you delete your account</td></tr>
<tr><td>″ — Invitation links</td><td>7 days from creation (they may stop working sooner, for example if you get a new invite code or delete your account)</td></tr>
<tr><td>″ — report records</td><td><strong>90 days</strong> from the last report</td></tr>
<tr><td>″ — report evidence</td><td><strong>90 days</strong> from that report</td></tr>
<tr><td>″ — suspension records</td><td>Until you delete your account</td></tr>
<tr><td>″ — push tokens</td><td>Until you sign out, delete your account, or the token is no longer valid</td></tr>
<tr><td>″ — notification log</td><td>24 hours</td></tr>
<tr><td>″ — request counts</td><td>One day</td></tr>
<tr><td>″ — Google Firebase sign-in records</td><td>Deleted right away when you delete your account. Removed from Google's backups within 180 days. Google keeps the IP address used at sign-in for a few weeks</td></tr>
<tr><td><strong>Cocktail gifts</strong> (2-K) — the mood, cocktail, name, Mojitto outfit and message in a gift</td><td><strong>30 days</strong> from creation</td></tr>
<tr><td>″ — request counts</td><td>One day</td></tr>
<tr><td><strong>Measuring our ads on Meta</strong> (2-L)</td><td>We don't keep it ourselves (we see only grouped numbers in Meta Ads Manager). Information sent to Meta is handled under Meta's Privacy Policy</td></tr>
</tbody>
</table></div>
<ul>
<li><strong>Statistics and crash information</strong>: These are deleted automatically when the periods above end. However, totals that can't identify anyone (such as the analytics tool's standard reports, or daily user counts we keep) are not personal information and may remain after these periods.</li>
<li><strong>Lounge accounts not used for a long time</strong>: For now we don't remove them separately; we keep them until you delete your account. If we set a rule for removing inactive accounts, we will tell you in the app and in this policy before it takes effect.</li>
<li><strong>If you delete the app on iOS</strong>: Some Lounge sign-in information may remain in your phone's Keychain (iOS secure storage). If you reinstall the app, you are treated as signed out.</li>
<li><strong>Deleting the app does not delete your Lounge account.</strong> To delete your account, follow Section 12.</li>
<li><strong>Information kept separately because the law requires it</strong> — The information below is stored separately from other information and deleted when its period ends.
<ul>
<li>Records of handling complaints and disputes about Gold payments, refunds or use (your email address, what you wrote, and the outcome): 3 years — Article 6(1)(4) of the Enforcement Decree of the Act on the Consumer Protection in Electronic Commerce, Etc.</li>
<li>Records of Gold contracts, cancellations, refunds and payments — the sales reports Google Play and the App Store give us (product, payment and refund dates, amount, country of purchase, and the order number where the report includes it): 5 years — Article 6(1)(2) and (3) of the same Decree. They don't contain names, email addresses or payment-method details.</li>
<li>Lounge server access logs (IP address, time of access, function called, app and device information, internal Lounge ID): 3 months — Article 15-2 of the Protection of Communications Secrets Act and Article 41(2)(2) of its Enforcement Decree</li>
</ul></li>
</ul>
<hr />
<h2>4. What other people can see in the Lounge</h2>
<p>The Lounge lets you show the day's drink to friends you choose. You decide what to show and to whom. However, cocktail orders are also shown to Lounge users who aren't your friends. Everyone in the table below (except people who open an invitation link, a cocktail gift link or an order link without signing in, and people who see you through a cocktail order) also receives the internal Lounge ID (a random string) the app uses to recognize you.</p>
<div class="table-wrap"><table class="cols-2">
<thead><tr><th>Who</th><th>What they can see</th></tr></thead>
<tbody>
<tr><td>Friends you choose to show your drink to</td><td>Your Lounge name, the day's cocktail and glass, your garnish, the diary date, and the time left until the drink disappears (which reveals when you first entered the Lounge with that drink)</td></tr>
<tr><td>″ after you and that friend have sent each other drinks and Cheers, if you chose "Emotions" or more</td><td>The types and counts of the day's emotions</td></tr>
<tr><td>″ if you chose "Labels" or more</td><td>Label names and counts (including the emotions the labels are attached to)</td></tr>
<tr><td>″ if you chose "Story"</td><td>Story title, text and photos</td></tr>
<tr><td>Friends</td><td>Your Lounge name, and your Cheers count and Cheers history with that friend (the date your drinks first clinked and each person's cocktail)</td></tr>
<tr><td>″ if you Cheers with that friend</td><td>The time you made (shook) that day's cocktail — not shown in the app, but stored in your friend's account records (used only to check Cheers. It is deleted automatically once 24 hours have passed since the last Cheers; actual removal can take up to one more day)</td></tr>
<tr><td>″ if you left a Cheers comment for that friend</td><td>The words you wrote and the cocktail you sent, and when you left them</td></tr>
<tr><td>People you send a friend request to</td><td>Your Lounge name and the garnish you were wearing (up to 14 days)</td></tr>
<tr><td>Anyone signed in who enters your invite code</td><td>Your Lounge name</td></tr>
<tr><td>Anyone who has your invitation link (including people who aren't signed in)</td><td>Your Lounge name, the garnish you were wearing and the glass shape and color of the cocktail you were holding when you made the link (up to 7 days)</td></tr>
<tr><td>Anyone who has your cocktail gift link (including people who aren't signed in)</td><td>The name, Mojitto outfit (garnish), mood, cocktail and message in the gift (up to 30 days). A messenger's link preview shows only the name and the Mojitto outfit</td></tr>
<tr><td>Everyone signed in to the Lounge (including people who aren't your friends; except when either of you has blocked the other) — if you order a cocktail</td><td>Your Lounge name, the types and counts of the emotions you picked for the order, the text you wrote and its translations, and when you ordered (up to 24 hours)</td></tr>
<tr><td>″ if you make a cocktail for someone</td><td>Your Lounge name, the cocktail and glass you made, your garnish, your short message, and when you made it (until 24 hours after the order was placed; after that, only to the person who ordered, until they delete the order or their account)</td></tr>
<tr><td>Anyone who has your order link (including people who aren't signed in) — if you make an order link and send it</td><td>Your Lounge name, the Mojitto outfit (garnish) you were wearing when you made the link, the types and counts of the emotions you picked for the order, the text you wrote and its translations, and when you ordered (until 24 hours after the order was placed). A messenger's link preview shows only your Lounge name, the Mojitto outfit and up to three types of emotions</td></tr>
<tr><td>The person who ordered — if you make a cocktail through an order link</td><td>The name you typed, the cocktail you made, your short message, and when you made it (until the person who ordered deletes it or their account)</td></tr>
<tr><td>Phone notifications of the person you made a cocktail for</td><td>Your Lounge name, the order number and the type of notification (never your internal Lounge ID, the cocktail or your short message)</td></tr>
<tr><td>People who blocked you</td><td>Your Lounge name at the time they blocked you</td></tr>
<tr><td>Phone notifications of your friends and of people you send a friend request to</td><td>Your Lounge name, your internal Lounge ID and the type of notification (never your cocktail, emotions or story)</td></tr>
</tbody>
</table></div>
<ul>
<li>What a friend sees appears on that friend's phone screen. We can't stop or take back copies a friend makes, such as screenshots. Please choose carefully which friends see what.</li>
<li>You can change the sharing range for each friend in the Lounge at any time. When you set a friend to Hidden, your drink is removed from that friend right away.</li>
<li>Your invite code is for adding friends. Anyone who has it can see your Lounge name, so you can change it to a new code in the app if needed.</li>
<li>An invitation link, a cocktail gift link or an order link can be passed on by the person who receives it, and then that person can see it too. Please write only words you're comfortable with others seeing in a gift message.</li>
<li>People you don't know can see the text of cocktail orders and short messages. Please don't write anything that shows who you are, such as your name or contact details. You can delete your order in the app at any time, and edit it within 24 hours of placing it. You can edit or delete a cocktail you made for someone in the app within those 24 hours; after that, email <a href="mailto:mojitto.bar@gmail.com">mojitto.bar@gmail.com</a> and we will delete it.</li>
</ul>
<p><strong>Share cards (Cheers card and Today's Coaster)</strong><br />
When you tap Share, the card image or video is created on your phone and passed directly to the app you choose (such as Instagram Stories). It doesn't go through our servers. A Cheers card contains both people's Lounge names, which Cheers it is, the names and glasses of both cocktails, both people's Mojitto (garnish), the date, and colors that come from emotions (your friend's color only if your friend chose to show you their emotions). It does not contain stories, labels or photos. The names and counts of emotions are not written on it, but the pattern in the glasses and the background colors reflect that day's emotions and how many times they were tapped. A shared card stays wherever you send it, and we can't take it back.</p>
<hr />
<h2>5. Providing personal information to third parties</h2>
<p>We don't provide your personal information to third parties. The exceptions are the cases listed in Article 18(2) of the Personal Information Protection Act (for example, where a law specifically provides for it, or where it is urgently needed to protect someone's life or physical safety). We report content that the law requires to be reported, such as child sexual abuse material, to the relevant authorities.</p>
<p>When friends you choose can see your information in the Lounge, or Lounge users can see a cocktail order you placed, as described in Section 4, we are providing the service at your request. We are not separately handing over your information.</p>
<hr />
<h2>6. Entrusting processing to service providers</h2>
<p>We entrust the following processing to service providers:</p>
<div class="table-wrap"><table class="cols-2">
<thead><tr><th>Provider</th><th>Work entrusted</th></tr></thead>
<tbody>
<tr><td><strong>Google LLC</strong></td><td>Crash reporting and usage statistics (Firebase Analytics and Crashlytics, and storage of analysis copies); Lounge sign-in and storage of sign-in records (Firebase Authentication); storing Lounge data, cocktail gifts and photos and running our servers (Cloud Firestore, Cloud Storage, Cloud Run — Seoul); translating the text of cocktail orders (Cloud Translation); passing cocktail order alerts to our operator (Cloud Pub/Sub); storing server logs (Cloud Logging); sending push notifications (Firebase Cloud Messaging); delivering remote settings (Firebase Remote Config); checking that cocktail gift requests come from the Mojitto app (Firebase App Check; on Android, Google Play's app and device check); checking Gold payments (Google Play); receiving and storing support emails (Gmail)</td></tr>
<tr><td><strong>Apple Inc.</strong></td><td>Delivering iPhone push notifications (Apple Push Notification service — notifications include the sender's Lounge name); checking on iPhone that cocktail gift requests come from the Mojitto app (App Attest)</td></tr>
<tr><td><strong>Apple Services Pte. Ltd.</strong></td><td>Processing Gold payments (iOS)</td></tr>
<tr><td><strong>Meta Platforms, Inc.</strong></td><td>Measuring Mojitto ads and tuning who sees them (Meta SDK — Android and iPhone apps)</td></tr>
<tr><td><strong>Telegram Messenger Inc.</strong></td><td>Alerting our operator to new cocktail orders and to reported orders and short messages (Telegram bot — only the text, its Korean translation and the order number; when a cocktail made through an order link is reported, also the name its maker typed)</td></tr>
</tbody>
</table></div>
<ul>
<li>Each service provider we use, including analytics tools and SDKs, protects your information to at least the standard promised in this policy. We set this out in our contracts with them and oversee them. Our support mailbox (Gmail), however, is currently a personal account, so it is governed by Google's general Terms of Service and Privacy Policy rather than such processing terms. Meta (Meta Platforms, Inc.) is likewise governed by the Meta Business Tools Terms and Meta's Privacy Policy rather than such processing terms. Telegram (Telegram Messenger Inc.) is likewise governed by Telegram's terms and Privacy Policy rather than such processing terms.</li>
<li>If a provider or the work entrusted changes, we will announce it through this policy.</li>
<li><strong>Signing in with Kakao, Google or Apple</strong> is not entrustment. It means we receive information from the sign-in service you choose (Section 2-H). Each company's own privacy policy applies to how it handles sign-in. Google, however, is also our service provider for storing sign-in records (Firebase Authentication), as shown above.</li>
<li>If you turn on backup, your records are saved to your own Google Drive (Android) or iCloud (iOS) account. This doesn't go through our servers, and it is governed by the terms you have with Google or Apple.</li>
</ul>
<hr />
<h2>7. Transfers of personal information outside Korea</h2>
<p>The Lounge's database, photo storage and servers are in <strong>Seoul, Republic of Korea</strong>. However, the information below is processed and stored outside Korea under the arrangements in Section 6.</p>
<ul>
<li><strong>Legal basis</strong>: Article 28-8(1)(3)(a) of the Personal Information Protection Act — entrusting processing to service providers abroad, or storing information abroad, as needed to provide the service (perform our contract), with the items in Article 28-8(2) disclosed in this policy. Usage statistics are also disclosed in this policy on the same basis. Measuring our ads on Meta (Section 2-L) is also disclosed in this policy on the same basis, and the information isn't transferred if you turn off usage statistics in the app. From app version 2.0, you can turn off the transfer of usage statistics and crash information in the app (see "How to refuse a transfer, and what happens if you do" below). Google LLC, which runs Firebase and Google Cloud for us, uses the information only for the work we give it. We have turned off all data-sharing settings that would let Google use the statistics for its own products or for industry benchmarks.</li>
<li><strong>When and how</strong>: When you use the app, over the internet, through encrypted connections. The Android app also sends information the same way even when you haven't opened the app. This covers the results of reminders, auto-backup and Lounge notifications, the exact-alarm permission and battery-saving status when a reminder goes off, and the app settings the app records again when it starts without a screen (Section 2-D). Error-diagnosis records (Section 2-B) and crash information created at those times may also be sent when you haven't opened the app. Information for measuring our ads on Meta (Section 2-L) is collected and usually sent in a batch within 15 seconds. Anything that couldn't be sent because the phone was offline or the app closed first is kept on the phone and sent later, and in the Android app it may also be sent when the app starts without a screen, such as for a notification or auto-backup. Meta tool error records are usually sent the next time the app starts. Error-diagnosis records, payment-check records and server access logs (Sections 2-B, 2-C and 2-G) are transferred when our servers receive and record them. Lounge notifications are transferred when our server sends them. Emails are transferred when you send them to us; whether they are encrypted in transit depends on your email service.</li>
</ul>
<div class="table-wrap"><table class="cols-5">
<thead><tr><th>Recipient (contact)</th><th>Country</th><th>Information transferred</th><th>Purpose</th><th>Retention</th></tr></thead>
<tbody>
<tr><td>Google LLC (<a href="mailto:googlekrsupport@google.com">googlekrsupport@google.com</a>) — Firebase Authentication</td><td>United States</td><td>Lounge sign-in identifier (for Kakao sign-in, only the internal Lounge ID); for Google sign-in, email address, name and profile photo URL; IP address and device information at sign-in</td><td>Lounge sign-in</td><td>Until account deletion (removed from backups within 180 days; IP for a few weeks)</td></tr>
<tr><td>Google LLC — Firebase Cloud Messaging</td><td>The United States and other countries where Google has data centers or Google Cloud regions (lists: <a href="https://www.google.com/about/datacenters/locations/">https://www.google.com/about/datacenters/locations/</a> · <a href="https://cloud.google.com/about/locations">https://cloud.google.com/about/locations</a>)</td><td>Push token; notification content (the sender's Lounge name and internal Lounge ID, the recipient's internal ID, notification type — cocktail order notifications carry the order number instead of the sender's internal ID)</td><td>Sending Lounge notifications</td><td>Push token: Google keeps it until asked to delete it, and deletes it from its production and backup systems within 180 days of the request (the app makes this request when you sign out of the Lounge or delete your account) · Notification content: kept until it is delivered to the phone (up to 4 weeks if it can't be delivered)</td></tr>
<tr><td>Google LLC — Cloud Logging</td><td>The United States and other countries where Google has data centers (no storage location set · list: <a href="https://www.google.com/about/datacenters/locations/">https://www.google.com/about/datacenters/locations/</a>)</td><td>Server access logs (2-G), error diagnosis records (2-B), payment check records (2-C), internal Lounge ID</td><td>Running servers, diagnosing errors, security</td><td>30 days (the 3-month copy of Lounge server access logs is kept separately in Seoul)</td></tr>
<tr><td>Google LLC — Firebase Crashlytics, Analytics and Remote Config</td><td>The United States and other countries where Google has data centers or Google Cloud regions (lists: <a href="https://www.google.com/about/datacenters/locations/">https://www.google.com/about/datacenters/locations/</a> · <a href="https://cloud.google.com/about/locations">https://cloud.google.com/about/locations</a>)</td><td>Usage statistics and crash information (including session records); remote-settings requests (installation ID and its authentication token, app and device information, IP address — and, if you haven't turned off usage statistics, the time you first opened the app and your app settings) (2-D)</td><td>Improving the service, fixing errors, delivering app settings</td><td>As in Section 3 (remote-settings requests: as for the installation ID in Section 3)</td></tr>
<tr><td>Google LLC — analysis copies (BigQuery)</td><td>United States</td><td>Usage statistics and crash information (2-D)</td><td>Improving the service, fixing errors</td><td>As in Section 3</td></tr>
<tr><td>Google LLC — Google Play payment checks</td><td>The United States and other countries where Google has data centers (list: <a href="https://www.google.com/about/datacenters/locations/">https://www.google.com/about/datacenters/locations/</a>)</td><td>Purchase token, product type</td><td>Checking Gold payments</td><td>As in Section 3</td></tr>
<tr><td>Apple Inc. (<a href="https://www.apple.com/kr/legal/privacy/contact/">https://www.apple.com/kr/legal/privacy/contact/</a>) — Apple Push Notification service</td><td>The United States and other countries where Apple has servers (Apple states that it has servers in the United States, the EU, the UK and Global CBPR participating countries)</td><td>Push token; notification content (the sender's Lounge name and internal Lounge ID, the recipient's internal ID, notification type — cocktail order notifications carry the order number instead of the sender's internal ID)</td><td>Delivering Lounge notifications on iPhone</td><td>If a notification can't be delivered right away (when the phone is off or not connected to the internet), Apple holds it for up to 30 days and then delivers it. Only one notification is held per app. Any other retention follows Apple's policy.</td></tr>
<tr><td>Apple Services Pte. Ltd. (Korea branch privacy team: <a href="mailto:privacyoffice_korea@apple.com">privacyoffice_korea@apple.com</a> · +82-2-737-0448) — App Store payments</td><td>Singapore (operating entity) · Apple servers in the United States, the EU, the UK or Global CBPR participating countries</td><td>Payment information (you enter it directly with Apple in the App Store; we don't receive it)</td><td>Gold payments (iOS)</td><td>Under Apple's policy</td></tr>
<tr><td>Google LLC — Gmail (support mailbox)</td><td>The United States and other countries where Google has data centers (list: <a href="https://www.google.com/about/datacenters/locations/">https://www.google.com/about/datacenters/locations/</a>)</td><td>Your email address and what you write (2-J)</td><td>Receiving, answering and storing questions, reports and requests</td><td>As in Section 3</td></tr>
<tr><td>Google LLC — Firebase App Check and Google Play (app and device check)</td><td>The United States and other countries where Google has data centers (list: <a href="https://www.google.com/about/datacenters/locations/">https://www.google.com/about/datacenters/locations/</a>)</td><td>App identifier, app and device information used to check that the app and the device are genuine, connecting IP address</td><td>Checking that cocktail gift requests come from the Mojitto app</td><td>A token can be used only for 5 minutes after it is issued. Any other retention follows Google's policy.</td></tr>
<tr><td>Apple Inc. — App Attest (iPhone app and device check)</td><td>The United States and other countries where Apple has servers (Apple states that it has servers in the United States, the EU, the UK and Global CBPR participating countries)</td><td>App identifier, a verification key created by the phone and the result of checking it</td><td>Checking on iPhone that cocktail gift requests come from the Mojitto app</td><td>Follows Apple's policy</td></tr>
<tr><td>Meta Platforms, Inc. (contact: see the contact details at <a href="https://www.facebook.com/privacy/policy/">https://www.facebook.com/privacy/policy/</a>)</td><td>The United States and other countries where Meta has data centers (list: <a href="https://datacenters.atmeta.com/all-locations/">https://datacenters.atmeta.com/all-locations/</a>)</td><td>The information in 2-L (install, open, close, first SHAKE-IT, trial and payment signals with the amount and currency paid; Meta tool error records; a random installation ID; app and device information; connecting IP address; ad or click markers if you came through a Meta ad or link; and, on Android 10 or earlier, the Facebook app's ad-attribution value)</td><td>Measuring Mojitto ads and tuning who sees them</td><td>Follows Meta's policy</td></tr>
<tr><td>Google LLC — Cloud Translation and Cloud Pub/Sub</td><td>The United States and other countries where Google has data centers (the processing location can't be set · list: <a href="https://www.google.com/about/datacenters/locations/">https://www.google.com/about/datacenters/locations/</a>)</td><td>Cocktail order text and its translations, reported short messages (with the name its maker typed, for a cocktail made through an order link), order number</td><td>Translating order text, alerting our operator</td><td>Translation: held briefly in memory while translating · Alerts: deleted once delivered (up to 1 day if they can't be delivered)</td></tr>
<tr><td>Telegram Messenger Inc. (contact: <a href="https://telegram.org/privacy">https://telegram.org/privacy</a>)</td><td>The Netherlands and other countries where Telegram has data centers (Telegram doesn't publish a full list)</td><td>Cocktail order text and its Korean translation, reported short messages (with the name its maker typed, for a cocktail made through an order link), order number</td><td>Our operator checking cocktail orders</td><td>Up to one month</td></tr>
</tbody>
</table></div>
<p><strong>How to refuse a transfer, and what happens if you do</strong></p>
<ul>
<li>Lounge: If you don't sign in to the Lounge, or you delete your Lounge account, the Lounge items above are no longer transferred. In that case you can't use the Lounge. You can keep using your diary.</li>
<li>If you only don't want Lounge notifications, you can turn them off in the app's Lounge notification settings.</li>
<li>Statistics and crash information: From app version 2.0, you can turn off usage statistics and crash information separately in More › App Information › Usage Stats · Crash Info. When you turn off usage statistics, they are no longer transferred from then on. The app then deletes this phone's statistics ID and user properties and replaces the ID with a new one, so it is no longer linked to information already sent. When you turn off crash information in the same place, it is no longer transferred, starting the next time you open the app at the latest. However, crash reports and session records that were already queued for sending before you turned it off (because the phone was offline) may still be sent once the phone is back online. Either way, information already sent isn't deleted right away; it is deleted when the periods in Section 3 end. You can still use every feature of the app whichever you turn off. However, if you turn off crash information, we won't know when an error happens on your phone, so it may be harder to find and fix. All versions before 2.0 have no setting in the app to turn this off. On those versions, if you don't want this, update to 2.0 once it is out and turn it off, or delete the app, and nothing more will be transferred. Your diary is stored only on your phone, so please back it up before deleting the app.</li>
<li>Measuring our ads on Meta: In the app, if you turn off usage statistics in More › App Information › Usage Stats · Crash Info, the information is no longer transferred from then on, and after that the Meta tool isn't started at all when the app starts (including when the Android app starts without a screen). However, information that was already ready to send before you turned it off (including information not yet sent because the phone was offline) and one settings record saying it was turned off may still be sent after you turn it off. What is sent right after you turn it off carries a "limited data use" flag so that Meta doesn't use it to tune ads. You can still use every feature of the app when it is off.</li>
<li>Remote settings: Of the remote settings fetched when the app starts (Section 2-D), sending the installation ID, app and device information, and IP address is needed for the app to work and can't be turned off. (The time you first opened the app and your app settings are left out when you turn off usage statistics.)</li>
<li>Error-diagnosis records (Section 2-B — remote logs sent to our servers): These are needed for the app to work and can't be turned off (Android).</li>
<li>Payments: If you don't buy Gold, no payment information is transferred.</li>
<li>Translation and operator check of cocktail orders: Nothing is transferred if you don't order a cocktail and don't write a short message on a cocktail you make. You can keep using the rest of the Lounge.</li>
<li>App check for cocktail gifts: Nothing is transferred unless you create a cocktail gift. You can keep using everything else.</li>
<li>Support email: If you don't email us, nothing is transferred. You can report, block and delete your account in the app, and you can also make objections, access requests or account-deletion requests (when you can't use the app) by phone as in Section 16.</li>
</ul>
<hr />
<h2>8. Children under 14</h2>
<ul>
<li><strong>The Cocktail Lounge is only for people aged 14 or older.</strong> When you sign in to the Lounge, we check that you are 14 or older, and you can't sign in without confirming it. We record only when you confirmed it; we don't ask for your date of birth.</li>
<li>We don't knowingly process Lounge information of children under 14. If we learn that a child under 14 has created a Lounge account (including when a legal guardian tells us), we delete that account.</li>
<li>Features other than the Lounge, such as the diary, don't ask your age. They process only the information in Section 2-A to 2-E and 2-L, and the server access logs (Section 2-G) created when B or C is sent. They never process the Lounge information in Sections 2-F and 2-H. If you email us, we also process the information in Section 2-J, and if you send a cocktail gift, the information in Section 2-K.</li>
<li>From app version 2.0, usage statistics and crash information (Section 2-D) can be turned off in More › App Information › Usage Stats · Crash Info. A legal guardian may turn them off on the child's phone. Turning off usage statistics also stops measuring our ads on Meta (Section 2-L). Every feature of the app still works when they are off. However, sending the installation ID, app and device information, and IP address when remote settings are fetched, and the Android app's error-diagnosis records (Section 2-B), can't be turned off (Section 7).</li>
<li>A legal guardian of a child under 14 can exercise the rights in Section 11 on the child's behalf.</li>
</ul>
<hr />
<h2>9. Sensitive content that may be shown, and how to keep it private</h2>
<ol>
<li value="1">We don't ask for or collect sensitive information, such as information about your health. However, Mojitto is an app for recording emotions, so if label names or the text and photos of a story include sensitive matters such as your health, friends you chose "Labels" or more (label names) or "Story" (text and photos) for may see them. If you write such matters in a cocktail order or a short message, Lounge users who aren't your friends can see them too, and so can anyone who has the link if you send an order link.</li>
<li value="2"><strong>How to keep it private</strong>
<ul>
<li>You can choose a sharing range for each friend when you enter the Lounge and at any time after that (Hidden, Emotions, Labels, Story). Lowering it or choosing Hidden takes it down from that friend right away.</li>
<li>If no friend is set to "Labels" or more, label names are not sent to our servers; if no friend is set to "Story", your story is not sent.</li>
<li>Leaving the Lounge deletes the day's drink (emotions, labels, story and photos) right away.</li>
<li>Cocktail orders are posted only when you place one yourself. If you delete one in the app, it is taken down right away.</li>
</ul></li>
</ol>
<hr />
<h2>10. Automated decisions — automatic Lounge suspension</h2>
<ul>
<li>If 5 or more different users report the same account, that account's Lounge use is suspended automatically, without a person reviewing it. This keeps accounts with many reports from reaching other users.</li>
<li>This decision uses only the number of reports (the number of different reporters). It does not use the reported content (labels, stories and so on).</li>
<li>Reports made in cocktail orders are not counted in this number. Our operator reviews them directly.</li>
<li>When an account is suspended, its drinks in the Lounge, copies sent to friends, pending friend requests it sent, its cocktail orders and the cocktails it made are removed. The diary and records on the phone are not touched.</li>
<li>A suspended user can ask for an explanation or object by emailing <a href="mailto:mojitto.bar@gmail.com">mojitto.bar@gmail.com</a> (they can also call the number in Section 16). They can send their own comments with it. A person will review the case again and tell you the result within 30 days of receiving the request.</li>
<li>Our operator can also suspend or lift a suspension after reviewing reports.</li>
</ul>
<hr />
<h2>11. Your rights and responsibilities, and how to use them</h2>
<ol>
<li value="1"><strong>Records on your phone</strong>: You can view, edit and delete them yourself in the app at any time.</li>
<li value="2"><strong>Backup files</strong>
<ul>
<li>Google Drive: delete them with the app's backup turn-off option or in your Google account settings.</li>
<li>iCloud: turn off auto-backup in the app, or delete them in iPhone Settings › Apple Account › iCloud › Manage Storage.</li>
</ul></li>
<li value="3"><strong>You can manage your Lounge information yourself in the app.</strong>
<ul>
<li>Change the sharing range for each friend (including Hidden)</li>
<li>Leave the Lounge (deletes the day's drink from our servers; your diary on the phone stays)</li>
<li>Delete that day's record (deletes both the diary entry on your phone and the drink on our servers)</li>
<li>Edit or delete your cocktail order and the cocktails you made for others (within 24 hours of the order; you can delete your own order at any time)</li>
<li>Unfriend, block or report; turn off Lounge notifications; sign out</li>
<li>Delete your Lounge account (Section 12)</li>
</ul></li>
<li value="4"><strong>Information on our servers</strong> (Section 2-B, C, F and G) <strong>and information you emailed us</strong> (Section 2-J): You can ask to view, correct, delete or stop processing it by contacting us as in Section 16. We will act without delay.
<ul>
<li>A legal guardian or an authorized representative can also make requests. We may ask for proof of authorization.</li>
<li>To avoid deleting someone else's account, we may ask some questions to confirm your identity.</li>
<li>If we refuse a request in whole or in part as the law allows, we will tell you why and how to object. You can object using the same contact, and we will review it again and tell you the result.</li>
<li>Making a request will be no harder than it was to give us the information.</li>
</ul></li>
<li value="5"><strong>If you don't want usage statistics collected</strong>: From app version 2.0, you can turn off usage statistics in More › App Information › Usage Stats · Crash Info, and you can turn off crash information in the same place (if you do, we won't know about errors on your phone, so they may be harder to fix). When you turn off usage statistics, the app stops collecting statistics and deletes the statistics ID and user properties on your phone, replacing the ID with a new one. As a result, information already sent is no longer linked to it. Information already sent isn't deleted right away; it is deleted when the periods in Section 3 end. From Android app version 2.5 and iPhone app version 2.6, turning off usage statistics also stops measuring our ads on Meta (Section 2-L), and after that the Meta tool isn't started when the app starts (if you turn it back on, the Meta tool uses the same installation ID as before). All versions before 2.0 have no setting in the app to turn this off. On those versions, update to 2.0 once it is out and turn it off, or delete the app, and nothing more will be sent (your diary is stored only on your phone, so please back it up first). You can also ask us to stop processing using the contact in Section 16. However, on any version, we can't stop a particular phone from sending remotely. So within 10 days of your request, we will explain why and tell you how to stop it: on app version 2.0 or later, turn it off in the setting above; on versions before 2.0, update and turn it off, or delete the app. For information already sent, if we can find the information from your phone, we will delete it within 10 days of your request; if we can't, we will tell you why. Information we can't find is still deleted when the periods in Section 3 end.</li>
<li value="6"><strong>Your responsibilities</strong>: Please don't post other people's personal information in stories against their wishes, and don't spread information you saw about friends in the Lounge against their wishes. (Cheers cards made with the app's sharing feature follow Article 8 of the Terms of Use.)</li>
</ol>
<hr />
<h2>12. Deleting your Lounge account</h2>
<p><strong>Delete it in the app</strong><br />
Lounge tab (in apps without this tab, Cocktail tab › Lounge) › person button at the top right (My Lounge) › account row near the bottom › <strong>Delete Lounge account</strong> › Delete (you can also get there from More › Cocktail Lounge)<br />
You are signed out right away, and your drink disappears from your friends' screens. If you signed in with Apple, an Apple confirmation appears at the end. Closing it cancels the deletion.</p>
<p><strong>Request it without the app</strong><br />
If you lost your phone, removed the app, or can't sign in, you can email <a href="mailto:mojitto.bar@gmail.com">mojitto.bar@gmail.com</a> by following <a href="https://mojitto.bar/delete-account/">https://mojitto.bar/delete-account/</a> (you can also call the number in Section 16). We will confirm it's you, delete the account and reply.</p>
<p><strong>What is deleted, and when</strong></p>
<ul>
<li><strong>Right away</strong>: sign-in information (Google Firebase sign-in records and your signed-in state), your invite code and invitation links, the record used to find your account by Kakao member number, the address for your notifications (push tokens), and drinks you brought into the Lounge together with the labels, stories and photos you shared with them (they also disappear from friends' screens), and your cocktail orders and the cocktails you made</li>
<li><strong>Starting a few minutes later, step by step, within 24 hours</strong>: your Lounge name, friendships, Cheers history and comments, friend requests you sent and received, your block list, sharing range settings, reports you made and their evidence, and suspension records</li>
<li>Deletion can't be undone. If you sign in again the same way, a new empty account is created.</li>
</ul>
<p><strong>What remains after deletion</strong></p>
<ul>
<li>Reports other people made about you, and their evidence: up to 90 days from each report. Your name is removed. This is to handle reports and prevent abuse.</li>
<li>Blocks other people made against you: they remain in that person's block list as an internal number only, without your name, and disappear when that person unblocks you or deletes their account.</li>
<li>Cheers check records on your former friends' side, notification logs and request-rate records: deleted automatically within two days at most.</li>
<li>Lounge server access logs: 3 months (kept as required by the Protection of Communications Secrets Act; they may remain a few days longer because of how the cleanup job runs) · other server logs: 30 days</li>
<li>If you asked by email: that email, for 30 days after our reply</li>
<li>Cocktail gifts you sent: a gift isn't linked to your account, so it is deleted 30 days after it was created whether or not you delete your account. To delete it sooner, email us with the gift link.</li>
<li>Google's backups of Google Firebase sign-in records: up to 180 days</li>
</ul>
<p><strong>Sign-in connections</strong></p>
<ul>
<li>If you signed in with Apple, the app also asks Apple to disconnect Sign in with Apple when you delete your account.</li>
<li>If you signed in with Kakao, the app also asks Kakao to disconnect when you delete your account.</li>
<li>The app does not disconnect Google. You can do it yourself in Google Account › Security › Your connections to third-party apps &amp; services.</li>
<li>If disconnecting fails, you can also do it yourself (Kakao: KakaoTalk Settings › Kakao Account › Account Use › External Service · Apple: iPhone Settings › Apple Account (your name) › Sign-In &amp; Security › Sign in with Apple).</li>
</ul>
<p><strong>Gold and your diary</strong><br />
Gold memberships and subscriptions are separate from your Lounge account, so deleting your account neither deletes nor cancels them. To cancel a subscription, use subscription management in Google Play or the App Store. The diary on your phone stays as it is, whatever happens to your Lounge account.</p>
<hr />
<h2>13. How we destroy personal information</h2>
<ol>
<li value="1">Information stored on your phone is deleted from the phone when you delete the app. We are not involved in this.</li>
<li value="2">Information on our servers is deleted without delay once its retention period in Section 3 ends or its purpose is fulfilled.
<ul>
<li>A cleanup job that runs every 10 minutes deletes Lounge information whose retention period has ended. An expiry setting (TTL) and storage lifecycle rules delete it again as a safety net.</li>
<li>Photos are checked and deleted three ways: deleted on the spot, by the cleanup job, and by storage lifecycle rules.</li>
<li>Support emails are deleted from the mailbox and its trash within 5 days after the period in Section 3 ends.</li>
</ul></li>
<li value="3">Electronic files are deleted so that they can't be recovered. Our Lounge photo storage does not keep deleted files (soft delete is off).</li>
<li value="4">We don't make separate backups of the Lounge servers. However, because of how the database works, deleted information may remain in the system in its earlier state for up to 1 hour.</li>
<li value="5">Deletion when you delete your account follows Section 12.</li>
<li value="6">Information that must be kept by law is stored separately from other information and deleted when that period ends. The information we currently keep by law, with its legal basis and period, is listed at the end of Section 3.</li>
</ol>
<hr />
<h2>14. How we keep personal information safe</h2>
<ol>
<li value="1"><strong>Only what's needed goes to our servers.</strong> Your diary stays on your phone. Only the one drink you bring into the Lounge for the day is sent, and labels, stories and photos are sent only if you choose friends to see them. Cocktail orders are sent only when you place one yourself. We never send the times you tapped emotions. We never put the types of emotions into Lounge server logs, Lounge notifications or usage statistics.</li>
<li value="2"><strong>We keep it briefly.</strong> Lounge drinks and their content are deleted 24 hours after you first enter. Other people stop seeing cocktail orders 24 hours after they are placed. Reported content, Cheers history and cocktail orders are kept for the periods in Section 3.</li>
<li value="3"><strong>We remove photo location data.</strong> Our server re-creates each photo and saves it without location or other embedded data, and doesn't keep the original. Photos are delivered without public links, only after checking every time that the viewer is allowed to see them.</li>
<li value="4"><strong>You can read only your own data.</strong> The database lets each user read only their own information, and only our server can write to it. Report and suspension records can't be read by the app.</li>
<li value="5"><strong>Friends' content is not kept on your phone.</strong> Stories and photos received from friends are held only in memory while shown on screen, and are not saved to the phone's storage or cache. On Android, screenshots are blocked on the full-screen photo view.</li>
<li value="6"><strong>Encrypted connections.</strong> All information between the app and our servers is sent over encrypted connections (HTTPS).</li>
<li value="7"><strong>Minimal logs.</strong> Lounge server logs don't record names, emotions, text, push tokens or Kakao member numbers. Error-diagnosis and payment-check logs (Section 2-B and 2-C) include your nickname and are deleted after 30 days. We don't store sign-in service tokens on our servers.</li>
<li value="8"><strong>Limited viewing.</strong> We don't view stories and photos posted in the Lounge for operating the service. We check only reported content, and only when needed to handle a report. Cocktail orders are seen by all Lounge users, so our operator checks the text when one is placed.</li>
<li value="9"><strong>Access control.</strong> Access to systems that process personal information is given only to the minimum number of people who need it for their work.</li>
<li value="10"><strong>We follow a written plan.</strong> We have an internal management plan for protecting personal information and check at least once a year that we follow it. Computers and phones used to handle personal information are fully encrypted and kept up to date with security updates.</li>
</ol>
<hr />
<h2>15. Automatic collection tools, and how to refuse them</h2>
<ol>
<li value="1">The Mojitto app doesn't use cookies. The app has no ads, and we don't collect advertising IDs. (The Android app has advertising ID collection turned off in our analytics tool and the Meta tool, and the iOS app uses an analytics tool that doesn't use advertising IDs, has advertising ID collection turned off in the Meta tool, and doesn't ask for permission to track.) The website mojitto.bar doesn't use cookies or analytics tools either, and we don't separately collect records of visits to the website (when a cocktail gift link, invitation link or order link is opened, the page asks our servers for its content, and a server access log (Section 2-G) is recorded). However, the website is served by GitHub Pages (GitHub), and its fonts are loaded from jsDelivr. So when you open the website, connection information your browser sends, such as your IP address, is passed to these two services. Each service processes this information for security or statistics under its own privacy policy, and we don't receive or see it.</li>
<li value="2">We include Google Firebase tools in the app for usage statistics and crash reporting. What they collect is listed in Section 2-D. The app (Android 2.5 and iPhone 2.6 and later) also includes a Meta tool (the Meta SDK) for measuring our ads. What it collects is listed in Section 2-L.</li>
<li value="3">When the app communicates with our servers (including when a cocktail gift link, invitation link or order link is opened on the web), server access logs (Section 2-G) are created automatically. They are essential to run the servers and can't be refused. Even if you don't use the Lounge, the Android app creates these logs when it sends error-diagnosis records or checks a Gold payment.</li>
<li value="4">If you don't want usage statistics collected: see Section 11-5.</li>
<li value="5">To measure the Mojitto ads we run on Meta and tune them so they are shown to people likely to enjoy Mojitto, the app sends the information in Section 2-L to Meta. Meta handles this information under Meta's Privacy Policy. If you don't want this, turn off usage statistics (Section 11-5). Other than this, we don't use your behavioral information for personalized ads, and we don't let other companies collect it for personalized ads. (We have turned off the Google signals feature of our analytics tool and all data-sharing settings that would let Google use the statistics for its own products or for industry benchmarks.)</li>
</ol>
<hr />
<h2>16. Privacy Officer and where to request access</h2>
<ol>
<li value="1"><p>We have a Privacy Officer who oversees personal information processing and handles complaints and remedies.</p>
<p>▶ Privacy Officer</p>
<ul>
<li>Name: Junwoo Lee (이준우), Representative</li>
<li>Contact: <a href="mailto:mojitto.bar@gmail.com">mojitto.bar@gmail.com</a> · +82-10-5663-1891</li>
</ul>
<p>▶ Where to request access to your information</p>
<ul>
<li>Privacy Officer · <a href="mailto:mojitto.bar@gmail.com">mojitto.bar@gmail.com</a></li>
</ul></li>
<li value="2">You can contact us using the contact details above (email or phone) about any privacy question, complaint, remedy, or Lounge account deletion. We will reply and act without delay.</li>
</ol>
<hr />
<h2>17. Remedies for privacy infringement</h2>
<p>To seek remedies for a privacy infringement, you can apply for dispute resolution or counseling at the following Korean agencies:</p>
<ul>
<li>Personal Information Infringement Report Center: 118 (no area code) / privacy.kisa.or.kr</li>
<li>Personal Information Dispute Mediation Committee: 1833-6972 / kopico.go.kr</li>
<li>Supreme Prosecutors' Office, Cyber Investigation Division: 1301 (no area code) / spo.go.kr</li>
<li>Korean National Police Agency, Cyber Bureau: 182 (no area code) / ecrm.police.go.kr</li>
</ul>
<hr />
<h2>18. Other matters</h2>
<ul>
<li>We don't process pseudonymized information.</li>
<li>We don't carry out additional use or provision of information within the range reasonably related to the original purpose.</li>
<li>We are not required to appoint a domestic representative (that requirement applies to businesses with no address or office in Korea).</li>
</ul>
<hr />
<h2>19. Changes to this policy</h2>
<ol>
<li value="1">This policy applies from its effective date. When we add, remove or change anything, we will announce it in the app or on our website at least 7 days before the change takes effect. We will announce the following changes at least 30 days before they take effect: (a) using personal information we already hold for a new purpose, newly giving it to a third party, or newly transferring it abroad; (b) keeping personal information for longer; (c) starting to collect a new kind of information that would be collected even if you do not choose to turn on a new feature; and (d) reducing your rights. These periods are counted in full days, not counting the day of the announcement or the effective date. We will also notify users who have a Lounge account separately, for example through an in-app notice.</li>
<li value="2">We publish changes as a before-and-after comparison (in Korean): <a href="https://mojitto.bar/privacy/changes-2027-01-17/">https://mojitto.bar/privacy/changes-2027-01-17/</a> (for the January 8, 2027 revision: <a href="https://mojitto.bar/privacy/changes-2027-01-08/">https://mojitto.bar/privacy/changes-2027-01-08/</a> · for the December 29, 2026 revision: <a href="https://mojitto.bar/privacy/changes-2026-12-29/">https://mojitto.bar/privacy/changes-2026-12-29/</a> · for the December 17, 2026 revision: <a href="https://mojitto.bar/privacy/changes-2026-12-17/">https://mojitto.bar/privacy/changes-2026-12-17/</a> · for the November 22, 2026 revision: <a href="https://mojitto.bar/privacy/changes-2026-11-22/">https://mojitto.bar/privacy/changes-2026-11-22/</a> · for the November 14, 2026 revision: <a href="https://mojitto.bar/privacy/changes-2026-11-14/">https://mojitto.bar/privacy/changes-2026-11-14/</a>)</li>
<li value="3">Previous privacy policies
<ul>
<li>January 8, 2027 – January 16, 2027: <a href="https://mojitto.bar/privacy/2027-01-08/">https://mojitto.bar/privacy/2027-01-08/</a></li>
<li>December 29, 2026 – January 7, 2027: <a href="https://mojitto.bar/privacy/2026-12-29/">https://mojitto.bar/privacy/2026-12-29/</a></li>
<li>December 17, 2026 – December 28, 2026: <a href="https://mojitto.bar/privacy/2026-12-17/">https://mojitto.bar/privacy/2026-12-17/</a></li>
<li>November 22, 2026 – December 16, 2026: <a href="https://mojitto.bar/privacy/2026-11-22/">https://mojitto.bar/privacy/2026-11-22/</a></li>
<li>November 14, 2026 – November 21, 2026: <a href="https://mojitto.bar/privacy/2026-11-14/">https://mojitto.bar/privacy/2026-11-14/</a></li>
<li>July 16, 2026 – November 13, 2026 (in Korean): <a href="https://mojitto.bar/privacy/2026-07-16/">https://mojitto.bar/privacy/2026-07-16/</a></li>
<li>December 8, 2020 – July 15, 2026 (in Korean): <a href="https://mojitto.bar/privacy/2020-12-08/">https://mojitto.bar/privacy/2020-12-08/</a></li>
</ul></li>
<li value="4">This revision (effective January 17, 2027) adds a section on measuring our ads on Meta, and was announced on December 17, 2026, under paragraph 1.</li>
</ol>
`,Uo=`<h1>모지또 개인정보처리방침</h1>
<p>타파스(이하 '회사')는 「개인정보 보호법」에 따라 이용자의 개인정보를 보호하고, 이와 관련한 고충을 빠르게 처리할 수 있도록 다음과 같이 개인정보처리방침을 둡니다.</p>
<p>이 방침은 모지또 앱(Android·iOS)과 웹사이트 mojitto.bar 에 적용됩니다. 스토어에는 Google Play 에서 'Tapas Maker', App Store 에서 'Junwoo Lee'(대표자 이준우)라는 이름으로 표시됩니다.</p>
<p>○ 이 방침은 2027년 1월 8일부터 시행됩니다. (공고일 2026년 12월 31일)</p>
<h2>한눈에 보기</h2>
<ul>
<li><strong>일기는 폰에만 있습니다.</strong> 라운지에서 친구에게 보여 주기로 고른 경우가 아니면 일기 제목·본문·사진은 회사 서버로 보내지 않습니다. 감정을 누른 시각과 지난 기록은 보내지 않습니다.</li>
<li><strong>칵테일 라운지를 쓰면 일부가 서버에 갑니다.</strong> 라운지는 카카오·구글·애플로 로그인해 쓰는 기능입니다. 라운지에 들고 간 그날의 칵테일과 감정, 그리고 이용자가 직접 고른 친구에게 보여 주기로 한 라벨·스토리·사진이 서버(대한민국 서울)에 갑니다. 이 내용은 <strong>처음 들어간 때부터 24시간이 지나면 지웁니다.</strong> 다만 신고된 내용은 신고 확인을 위해 최대 90일 남습니다. 친구와 Cheers 한 기록(서로의 칵테일과 날짜, 서로 남긴 댓글)은 친구 관계가 끝날 때까지 남습니다. 라운지 계정(이름·친구 목록)은 탈퇴할 때까지 남습니다.</li>
<li><strong>칵테일 선물은 30일 뒤 지웁니다.</strong> 친구에게 링크로 칵테일 한 잔을 선물하면 선물에 담은 이름·모지또 옷·칵테일·한 마디가 서버(대한민국 서울)에 30일 보관된 뒤 지워집니다. 누가 보냈는지는 저장하지 않습니다. 링크를 가진 사람은 누구나 그 선물을 볼 수 있습니다.</li>
<li><strong>칵테일 주문은 친구가 아닌 라운지 이용자도 봅니다.</strong> 라운지에서 칵테일을 주문하면 라운지 이름과 고른 감정, 적은 글이 라운지에 로그인한 모든 이용자에게 보입니다. 칵테일을 만들어 주면 라운지 이름과 칵테일, 한마디가 보입니다. 주문서 링크를 만들어 보내면, 그 링크를 가진 사람은 누구나 로그인하지 않아도 내 라운지 이름과 고른 감정, 적은 글을 볼 수 있습니다(주문한 때부터 24시간까지). <strong>주문한 때부터 24시간이 지나면 다른 사람에게는 보이지 않습니다.</strong> 그 뒤에는 주문한 사람만 '내 주문'에서 받은 칵테일·한마디와 함께 볼 수 있고, 주문을 지우거나 탈퇴할 때까지 보관합니다. 주문은 언제든 직접 지울 수 있습니다. 일기의 글과 감정은 가져오지 않습니다.</li>
<li><strong>라운지 계정은 앱 안에서 언제든 지울 수 있습니다.</strong> 앱을 쓸 수 없을 때는 <a href="https://mojitto.bar/delete-account/">https://mojitto.bar/delete-account/</a> 의 안내대로 메일로 요청할 수 있습니다.</li>
<li><strong>이용 통계와 오류 정보는 Google Firebase로 갑니다. 앱 2.0부터는 더보기 › 앱 정보 › 이용 통계·오류 정보에서 각각 끌 수 있습니다</strong>(2.0 전의 판에는 끄는 설정이 없습니다). 일기 내용과 사진은 들어가지 않습니다. 다만 그날 받은 칵테일 종류, 감정 개수 같은 요약 값은 통계에 들어갑니다. 광고를 하지 않으며 광고식별자를 모으지 않습니다.</li>
<li>라운지는 <strong>만 14세 이상</strong>만 쓸 수 있습니다.</li>
</ul>
<p>이 요약은 이해를 돕기 위한 것이며, 자세한 내용은 아래 본문을 따릅니다.</p>
<hr />
<h2>1. 개인정보의 처리 목적</h2>
<p>회사는 다음 목적을 위해서만 개인정보를 처리합니다. 목적이 바뀌면 법에 따라 미리 알리고 필요한 절차를 밟습니다.</p>
<p>① <strong>앱 오류 진단과 문의 대응</strong><br />
앱에서 오류가 나면 원인을 찾고, 이용자의 문의(결제 문제 등)에 답하기 위해 처리합니다.</p>
<p>② <strong>골드(구독·평생 회원권) 결제 확인과 복원</strong><br />
결제가 유효한지 확인하고, 폰을 바꾸거나 앱을 다시 설치했을 때 골드를 되살리기 위해 처리합니다.</p>
<p>③ <strong>서비스 이용 통계</strong><br />
어떤 기능을 얼마나 쓰는지, 앱이 얼마나 안정적인지, 골드 결제가 어디서 막히는지 알아 서비스를 고치고 개선하기 위해 처리합니다. 일기 내용과 사진은 통계에 들어가지 않습니다. 광고나 다른 회사의 목적에는 쓰지 않습니다.</p>
<p>④ <strong>백업 (이용자가 직접 켠 경우만)</strong><br />
기록을 이용자 본인의 클라우드 저장소에 보관하기 위해 처리합니다.</p>
<p>⑤ <strong>칵테일 라운지 제공</strong><br />
라운지 계정을 만들고 로그인을 확인합니다. 친구를 맺고, 이용자가 고른 친구에게 그날의 잔·감정·라벨·스토리를 전합니다. Cheers(짠)를 판정하고 기록하며, Cheers 한 친구에게 댓글을 전하고, 칵테일 주문과 만들어 준 칵테일을 라운지 이용자에게 보여 주고(주문 글은 앱 언어로 번역합니다), 지난 주문을 주문한 사람에게 다시 보여 주고, 라운지 알림을 보냅니다.</p>
<p>⑥ <strong>라운지를 안전하게 운영</strong><br />
신고와 차단을 처리하고, 올라온 칵테일 주문을 운영자가 확인해 부적절하면 지우고, 부정 이용을 막고(칵테일 선물을 만드는 요청이 모지또 앱에서 왔는지 확인하는 일 포함), 필요하면 라운지 이용을 멈춥니다. 서버 장애를 고치고 보안을 지킵니다.</p>
<p>⑦ <strong>만 14세 이상 확인</strong><br />
라운지는 만 14세 이상만 쓸 수 있어 그 여부를 확인합니다.</p>
<p>⑧ <strong>칵테일 선물 전달</strong><br />
이용자가 만든 칵테일 선물을 링크를 받은 사람에게 보여 주기 위해 처리합니다.</p>
<p>회사는 위 목적에 필요한 최소한의 정보만 처리합니다.</p>
<hr />
<h2>2. 처리하는 개인정보 항목</h2>
<h3>가. 폰 안에 저장하는 정보</h3>
<p>일기 제목·본문·첨부 사진, 감정 기록과 감정을 누른 시각, 칵테일 결과, 라벨, 닉네임, 알림 시각 설정(몇 시인지는 이용 통계로 전송 — 제2항 라), 화면 잠금 비밀번호, 생체 인증 사용 설정, 쓰다 만 스토리(임시 저장), 앱 환경설정</p>
<ul>
<li>위 정보는 폰 안 저장소에만 있습니다. <strong>아래 나~바에 적은 경우를 빼고는</strong> 회사 서버로 보내지 않습니다.</li>
<li>라운지에 들고 가지 않은 날의 스토리·사진·라벨 이름, 지난 기록, 리포트, 검색어는 회사 서버로 보내지 않습니다. 다만 쉐-킷할 때마다 아래 값이 이용 통계(제2항 라)로 Google Firebase에 전송됩니다(Android·iOS 모두 · 앱 2.0부터는 이용 통계를 끄면 보내지 않습니다).
<ul>
<li>그날의 칵테일 종류</li>
<li>감정 개수와 긍정 감정 비율의 구간(정확한 수가 아니라 구간이며, 어떤 감정이었는지는 보내지 않습니다)</li>
<li>라벨을 붙였는지, 라벨 개수(그날 합계와 한 번에 붙인 최대 수), 가진 라벨 수의 구간</li>
<li>사진을 붙였는지</li>
<li>그 기록이 오늘 것인지와 며칠 전 것인지</li>
<li>쉐-킷한 시간대(몇 시인지만)</li>
<li>기록 알림이 켜졌는지와 알림 시각(몇 시인지만)</li>
<li>(Android) Google Drive 백업을 쓰는지</li>
</ul></li>
<li>생체 인증(얼굴·지문)으로 잠금을 풀 때는 폰의 시스템이 확인합니다. 앱은 성공했는지만 받고, 얼굴·지문 정보는 받지 않습니다.</li>
<li>홈·잠금 화면 위젯은 폰 안의 기록만 읽어 그림을 그립니다. 통신하지 않습니다.</li>
</ul>
<h3>나. 오류 진단과 문의 대응을 위해 회사 서버로 보내는 정보 (Android)</h3>
<p>닉네임, 기기 식별자, 오류 메시지와 오류가 난 위치, 앱 버전, 운영체제 버전, 결제 관련 오류인 경우 주문번호</p>
<ul>
<li>백업 복원이 거부된 경우에는 거부 이유와 해당 날짜만 보내고, 일기 내용은 보내지 않습니다. (예전 판 앱이 보낸 기록에 일기 내용이 섞여 있으면 서버가 저장하기 전에 날짜만 남기고 지웁니다.)</li>
<li>Android 앱은 기록 알림이 울리거나 자동 백업이 돌다가 생긴 오류도 앱을 열지 않은 때에 보냅니다.</li>
<li>※ 기기 식별자는 Android 기기 고유값(ANDROID_ID)을 되돌릴 수 없게 바꾼 값입니다. 앱을 지우면 폰에 저장된 값은 사라지지만, <strong>앱을 다시 설치하면 같은 값이 다시 만들어집니다.</strong> 폰을 초기화하면 바뀝니다. 이 값은 아래 라의 오류 정보에도 쓰일 수 있습니다.</li>
<li>※ iOS 앱은 이 항목의 정보를 보내지 않습니다. 다만 아래 라의 오류 정보(비정상 종료 기록 등)는 iOS 앱도 Google Firebase로 보냅니다.</li>
</ul>
<h3>다. 골드 결제 확인을 위해 회사 서버로 보내는 정보 (Android)</h3>
<p>닉네임, 결제 확인용 구매 토큰, 상품 종류(구독 또는 평생 회원권)</p>
<ul>
<li>※ iOS 앱은 폰 안에서 결제를 확인합니다. 결제 정보를 회사 서버로 보내지 않습니다.</li>
</ul>
<h3>라. 서비스 이용 통계와 오류 정보 (자동 수집, Android·iOS — 앱 2.0부터는 끌 수 있습니다)</h3>
<p>회사는 Google Firebase의 분석 도구(Google Analytics for Firebase)와 오류 수집 도구(Firebase Crashlytics)를 씁니다. 앱 2.0부터 끌 수 있는 것은 이용 통계와 오류 정보입니다. 아래 원격 설정의 기본 전달은 끌 수 없습니다(제7항).</p>
<ul>
<li><strong>앱 이용 기록</strong>: 기능을 썼는지, 기록한 시간대, 알림·백업 설정 여부와 알림 시각(몇 시인지만), 받은 칵테일 종류, 감정 개수와 긍정 감정 비율의 구간(감정의 종류는 넣지 않습니다), 라벨 개수와 가진 라벨 수의 구간, 사진을 붙였는지, 라운지 이용 단계와 결과(칵테일 주문을 보고, 남기고, 만들어 준 것 포함 — 이름·글·라벨 이름·검색어는 넣지 않습니다), 칵테일 선물을 열고 만들고 보낸 횟수와 고른 마음·칵테일을 직접 골랐는지·한 마디를 썼는지·보낸 앱 종류(이름·한 마디·링크는 넣지 않습니다), 화면 이동 기록(Android), 백업·복원 결과(성공·실패 종류, 걸린 시간·파일 크기·기록 수의 구간), 기록 알림이 울렸는지와 늦은 정도, 라운지 알림을 받았는지. Android 앱은 앱을 열지 않은 때에도 이용 통계를 보냅니다. 기록 알림이 울릴 때, 자동 백업이 돌 때, 라운지 알림을 받을 때 그 결과를 보냅니다. 기록 알림이 울릴 때는 그때의 정확한 알람 권한과 앱 절전 상태도 함께 보냅니다. 폰을 다시 켜거나, 앱이 업데이트되거나, 시간 설정이 바뀌는 등으로 앱이 화면 없이 켜질 때에도 앱 설정 상태와 정확한 알람 권한을 다시 적습니다. 이 값도 앱을 열지 않은 때 보내질 수 있습니다.</li>
<li><strong>앱 설정 상태</strong>: 골드 회원 여부, 칵테일 색 설정, 자동 백업 사용 여부, 라벨 사용 여부, 쉐-킷을 얼마나 자주 하는지(단계로만), 가니시 보유·착용 등</li>
<li><strong>기기 정보</strong>: 기기 모델, 운영체제 버전, 언어, 시간대, 앱 설치 식별값(앱 인스턴스 ID), Android의 경우 정확한 알람 권한과 앱 절전 상태(대기 버킷·백그라운드 제한), 2.0 전의 iOS 앱의 경우 앱 공급자용 기기 식별값(IDFV — iOS 앱 2.0부터는 보내지 않습니다)</li>
<li><strong>대략적인 위치</strong>: 접속 IP 주소로 추정한 나라·도시 (정확한 위치는 모으지 않습니다)</li>
<li><strong>오류(비정상 종료) 정보</strong>: 기기 모델, 운영체제, 메모리·저장 공간 상태, 설치 식별값, 오류 직전의 앱 이용 기록, Android의 경우 일부 기록에는 나 항목의 기기 식별자. 오류 수집 도구는 앱이 꺼지지 않았을 때에도 아래를 보냅니다.
<ul>
<li>앱을 켤 때마다 남는 세션 기록(시작 시각·설치 식별값·앱·기기 정보 — 오류 없이 쓴 비율을 셉니다, Android·iOS)</li>
<li>iOS 앱 2.0부터: 백업·복원이 실패했을 때 그 실패 종류 코드(일기 내용과 파일 이름은 보내지 않습니다)</li>
</ul></li>
<li><strong>원격 설정</strong>: 앱이 켜질 때 기능 켜짐·꺼짐과 최소 버전 값을 Google Firebase에서 받아 옵니다. 이때 설치 ID와 그 인증 정보, 앱 정보(앱 판·빌드 번호·패키지 이름), 기기 정보(운영체제 판, 언어, 기기에 설정한 나라, 시간대)가 전달됩니다. 인터넷으로 받아 오기 때문에 접속 IP 주소도 Google에 전달됩니다. 이 가운데 설치 ID와 그 인증 정보, 앱·기기 정보, 접속 IP 주소 전달은 앱이 작동하는 데 필요해 끌 수 없습니다(제7항). 이용 통계를 보내는 경우(이용 통계를 끄지 않은 경우)에는 앱을 처음 연 시각과 위 '앱 설정 상태'(골드 회원 여부 등)도 함께 전달됩니다.</li>
</ul>
<p>※ 회사는 광고를 하지 않으며 광고식별자를 모으지 않습니다. 이용자를 다른 회사 앱·웹사이트와 이어 추적하지 않습니다.</p>
<h3>마. 백업을 켠 경우</h3>
<ul>
<li><strong>Android — Google Drive 백업</strong>: 일기 전문과 첨부 사진이 담긴 백업 파일이 <strong>이용자 본인의 Google Drive</strong> 안 앱 전용 공간에 저장됩니다. 이 공간은 모지또 앱만 쓸 수 있고, <strong>회사도 볼 수 없습니다.</strong> 연결한 구글 메일 주소는 폰 안에만 저장합니다.</li>
<li><strong>iOS — iCloud 자동 백업</strong>: 기본은 꺼져 있습니다. 켜면 일기 전문과 사진이 담긴 백업 파일이 <strong>이용자 본인의 iCloud Drive</strong> 안 앱 전용 공간에 가장 최근 것 하나만 남습니다. 파일 앱에는 보이지 않으며, <strong>회사도 볼 수 없습니다.</strong></li>
<li><strong>파일로 백업</strong>: 이용자가 직접 고른 곳(다른 앱, 파일 등)에 백업 파일을 저장합니다. 회사 서버는 거치지 않습니다.</li>
<li>※ iPhone의 iCloud 기기 백업에는 모지또의 일기도 포함될 수 있습니다. 이는 Apple이 처리하며 앱이 보내는 것이 아닙니다.</li>
</ul>
<h3>바. 칵테일 라운지를 쓰는 경우 (로그인한 이용자만)</h3>
<p>라운지는 로그인한 이용자에게만 열립니다. 로그인하지 않으면 라운지는 아무 정보도 서버로 보내지 않습니다(로그인 없이 쓰는 칵테일 선물은 아래 카를, 로그인 없이 주문서 링크로 칵테일을 만들어 주는 경우는 아래 8)을 보세요). 라운지 정보는 <strong>대한민국(서울)</strong> 의 서버에 저장합니다(로그인 기록과 알림은 제7항을 보세요).</p>
<p><strong>1) 라운지 계정</strong></p>
<ul>
<li>로그인 수단의 식별자: 카카오 회원번호, 구글 사용자 번호, 애플 사용자 번호 중 로그인한 것 (자세한 내용은 아래 아)</li>
<li>구글로 로그인한 경우: 구글 계정의 메일 주소·이름·프로필 사진 주소 (Google Firebase 인증 기록에 저장됩니다. 라운지 서버의 데이터베이스에는 옮기지 않습니다)</li>
<li>라운지 내부 번호, 라운지 이름(앱 닉네임과 같습니다), 초대 코드, 초대장 링크(앱 2.4부터 — 링크를 만든 시각, 그때 입고 있던 가니시와 들고 있던 칵테일, 앱 언어)</li>
<li>가입 시각, 마지막으로 이용한 날(로그인한 채 앱을 연 날 하루 한 번 기록)</li>
<li>만 14세 이상임을 확인한 시각(생년월일은 받지 않습니다)</li>
<li>이용약관에 동의하고 개인정보처리방침을 확인한 시각과 그 판(版, 이번 판은 2027-01-08)</li>
<li>라운지 알림 설정</li>
</ul>
<p>※ 로그인한 채로 앱 닉네임을 바꾸면 라운지 이름도 함께 바뀝니다. 친구들이 가진 이름도 함께 바뀝니다(차단 목록·신고 기록에 남은 이름은 그때 이름 그대로입니다).</p>
<p><strong>2) 라운지에 들고 간 날의 잔</strong></p>
<ul>
<li>그날의 칵테일, 쉐-킷한 시각, 일기의 날짜, 잔 모양·색, 입고 있는 가니시</li>
<li>그날 감정의 종류와 횟수</li>
<li>친구마다 고른 공유 범위</li>
<li><strong>감정을 누른 시각은 보내지 않습니다.</strong></li>
</ul>
<p>※ 라운지에 들어가면 그날 감정의 종류와 횟수가 서버에 저장됩니다. 친구에게는 Cheers를 하고, 그 친구에게 '감정' 이상을 보여 주기로 한 경우에만 보입니다.</p>
<p><strong>3) 고른 친구가 있을 때만 올라가는 라벨·스토리·사진</strong></p>
<ul>
<li>라벨 이름과 개수, 그 라벨을 붙인 감정: '라벨' 이상을 보여 줄 친구를 1명 이상 골랐을 때만</li>
<li>스토리 제목·본문·사진: '스토리'를 보여 줄 친구를 1명 이상 골랐을 때만</li>
<li>그 잔을 들고 들어간 폰에서 쓴 그날 기록만 올라갑니다. 볼 친구가 0명이 되면 그 자리에서 지웁니다.</li>
<li><strong>사진</strong>: 서버가 저장하기 전에 새로 다시 만들고(긴 변이 1280픽셀보다 크면 줄입니다), <strong>위치 정보 등 사진에 붙은 부가 정보(EXIF)를 지운 사본만</strong> 저장합니다. 원본은 저장하지 않습니다.</li>
</ul>
<p><strong>4) 친구·Cheers·차단</strong></p>
<ul>
<li>친구 목록: 친구의 라운지 이름, 친구가 된 날, 친구에게 고른 공유 범위, Cheers 횟수</li>
<li>친구 요청: 보낸 사람의 라운지 이름, 보낸 시각, 그때 입고 있던 가니시</li>
<li>Cheers 기록: 두 잔이 처음 부딪힌 시각, 두 사람의 칵테일과 일기 날짜, 잔 모양·색. <strong>감정은 담지 않습니다.</strong> 다만 칵테일 종류는 그날 감정에서 정해집니다.</li>
<li>Cheers 댓글(앱 2.1부터): Cheers 한 친구에게 남긴 글(최대 200자)과 선물한 칵테일, 남긴 시각과 고친 시각. 쓴 사람과 받은 친구의 Cheers 기록에 함께 저장됩니다.</li>
<li>Cheers 판정 기록: Cheers가 된 시각, 두 잔의 쉐-킷 시각 (Cheers를 판정하는 데만 씁니다. 마지막 Cheers부터 24시간 뒤 지웁니다)</li>
<li>차단 목록: 차단한 상대의 라운지 이름(차단할 때 이름), 차단한 때, 친구였는지, 신고로 차단했는지, 차단 직전에 그 상대에게 고른 공유 범위</li>
</ul>
<p><strong>5) 신고와 이용 정지</strong></p>
<ul>
<li>신고 기록: 신고한 사람과 신고된 사람의 라운지 내부 번호, 신고된 사람의 그때 이름, 신고 사유(정해진 항목 중 선택 — 직접 쓰는 칸은 없습니다), 신고 시각</li>
<li>신고 증거: 신고한 순간 신고한 사람이 볼 수 있던(공유 범위와 Cheers 기준, 스토리 본문은 전체) 상대의 라벨 이름·스토리 제목·본문·사진 사본, 칵테일, 일기 날짜, 상대가 신고한 사람에게 남긴 Cheers 댓글(최근 50개까지), 칵테일 주문에서 신고한 경우 신고한 그 주문의 글이나 만들어 준 칵테일과 한마디 (감정은 신고 증거에 담지 않습니다)</li>
<li>이용 정지 기록: 신고 누계, 라운지 이용 정지 여부와 시각, 운영자 메모</li>
</ul>
<p><strong>6) 알림</strong></p>
<ul>
<li>알림을 받을 폰의 주소(푸시 알림 토큰), 폰 종류(Android·iOS), 등록 시각 — 한 사람당 폰 10대까지</li>
<li>알림 발송 기록: 누가 누구에게 어떤 종류의 알림을 언제 보냈는지 (하루 알림 횟수 제한용)</li>
</ul>
<p>※ 알림 토큰은 라운지에 로그인한 뒤에만 만들고 등록합니다.</p>
<p><strong>7) 부정 이용 방지</strong></p>
<ul>
<li>기능별 요청 횟수 (하루 단위, 너무 잦은 요청을 막기 위해)</li>
</ul>
<p><strong>8) 칵테일 주문</strong></p>
<ul>
<li>주문: 주문하면서 고른 감정의 종류와 횟수, 적은 글(20~200자)과 그 번역(앱 언어 5개), 주문한 시각</li>
<li>만들어 준 칵테일: 고른 칵테일, 한마디(최대 200자 — 쓰지 않으면 담지 않습니다), 그때 입고 있던 가니시, 만든 시각</li>
<li>누가 주문하고 만들었는지는 라운지 내부 번호로 저장합니다. 화면에는 라운지 이름만 보입니다.</li>
<li><strong>주문서 링크</strong>: 주문서 링크를 만들면 링크(무작위 문자열)와 링크를 만들 때 입고 있던 모지또 옷(가니시), 앱 언어를 주문과 함께 저장합니다. 링크는 주문한 때부터 24시간이 지나면 열리지 않습니다.</li>
<li><strong>주문서 링크로 만들어 준 칵테일</strong>: 주문서 링크로 칵테일을 만들어 주는 사람은 로그인하지 않습니다. 직접 적은 이름과 고른 칵테일, 한마디를 저장하고, 주문한 사람에게만 보여 줍니다. 주문한 사람이 지우거나 탈퇴할 때까지 남으며, 신고되면 운영자가 이름과 한마디를 확인합니다. 이름은 최대 20자, 한마디는 최대 200자입니다. 너무 잦은 요청을 막기 위해 접속 IP 주소를 알아볼 수 없게 바꾼 값별로 요청 횟수를 셉니다(한 시간·하루 단위). 주문서 페이지는 쿠키와 분석 도구를 쓰지 않으며, 같은 브라우저에서 한 잔만 만들 수 있게 브라우저 안에 무작위 값과 만든 칵테일을 저장합니다.</li>
<li><strong>번역</strong>: 다른 언어를 쓰는 이용자도 읽을 수 있게 주문 글을 Google의 번역 서비스로 옮깁니다. 글만 보내고 이름은 보내지 않습니다. 한마디는 번역하지 않습니다.</li>
<li><strong>운영자 확인</strong>: 주문이 올라오거나 글이 바뀌면 운영자가 확인할 수 있게 그 글과 한국어 번역, 주문 번호를 운영자의 텔레그램으로 보냅니다. 신고된 주문이나 한마디도 같습니다. 라운지 이름과 감정은 보내지 않습니다. 다만 주문서 링크로 받은 칵테일이 신고되면 만든 사람이 직접 적은 이름을 한마디와 함께 보냅니다.</li>
</ul>
<p>※ 주문할 때 고르는 감정과 글은 그 자리에서 새로 고르고 적은 것입니다. 일기의 감정과 글은 가져오지 않습니다.</p>
<h3>사. 서버 접속 기록 (자동 생성)</h3>
<p>앱이 회사 서버(라운지, 위 나·다의 서버)와 통신할 때, 그리고 칵테일 선물·초대장·주문서 링크를 웹 브라우저로 열 때 다음이 자동으로 기록됩니다.</p>
<p>접속 IP 주소, 앱·기기 정보(사용자 에이전트 — iOS는 앱 빌드 번호와 운영체제 판이 들어 있습니다), 요청 시각, 호출한 기능 이름, 앱 종류·판(오류 진단 기록), 라운지 내부 번호(라운지의 경우)</p>
<ul>
<li>라운지 서버 기록에는 이름·감정·글·알림 토큰·카카오 회원번호를 남기지 않습니다. 오류 진단과 결제 확인 기록(위 나·다)에는 닉네임이 함께 남으며 30일 뒤 지워집니다. 라운지 서버 접속 기록은 법에 따라 3개월 보관한 뒤 지웁니다(제3항).</li>
</ul>
<h3>아. 다른 곳에서 받는 정보 (간편 로그인)</h3>
<p>라운지에 로그인할 때 이용자가 고른 로그인 서비스에서 다음을 받습니다.</p>
<div class="table-wrap"><table class="cols-3">
<thead><tr><th>로그인 서비스</th><th>회사가 받는 정보</th><th>받지 않는 정보</th></tr></thead>
<tbody>
<tr><td>카카오 (주식회사 카카오)</td><td>카카오 회원번호</td><td>닉네임·프로필 사진·메일 주소 (회사 서버는 회원번호만 꺼내 쓰고 나머지는 저장하지 않습니다)</td></tr>
<tr><td>구글 (Google LLC)</td><td>구글 사용자 번호, 메일 주소, 이름, 프로필 사진 주소</td><td>—</td></tr>
<tr><td>애플 (Apple Inc.)</td><td>애플 사용자 번호</td><td>이름·메일 주소 (요청하지 않습니다)</td></tr>
</tbody>
</table></div>
<ul>
<li>카카오 회원번호는 그대로 쓰지 않고 바꾼 값으로 저장하지만, 회원번호를 처리하는 것으로 봅니다.</li>
<li>카카오로 로그인할 때 카카오 앱·SDK가 로그인에 필요한 기기 정보(앱·운영체제 판, 기기 모델 등)를 카카오에 보낼 수 있습니다. 이는 카카오의 개인정보처리방침을 따릅니다.</li>
</ul>
<h3>자. 처리 근거</h3>
<p>「개인정보 보호법」 제22조제3항에 따라, 동의 없이 처리하는 정보와 그 근거를 아래처럼 나누어 밝힙니다.</p>
<div class="table-wrap"><table class="cols-3">
<thead><tr><th>무엇을 위해</th><th>근거</th><th>항목</th></tr></thead>
<tbody>
<tr><td>라운지 계정·로그인, 친구 맺기, 고른 친구에게 잔·감정·라벨·스토리·사진 전달, Cheers, 칵테일 주문, 라운지 알림</td><td>제15조제1항제4호(계약 이행 — 로그인 화면에서 이용약관에 동의하고 맺은 라운지 이용계약)</td><td>2-바 1)~4)·6)·8), 2-아</td></tr>
<tr><td>신고·차단 처리, 이용 정지, 칵테일 주문의 운영자 확인, 부정 이용 방지</td><td>제15조제1항제4호(계약 이행). 계정을 지운 뒤에도 남기는 신고 기록·신고 증거(최대 90일)는 제15조제1항제6호(정당한 이익 — 신고 확인과 같은 사람의 악용 방지)</td><td>2-바 5)·7)·8)</td></tr>
<tr><td>서버 보안</td><td>제15조제1항제6호(정당한 이익 — 서버를 공격과 부정 이용에서 지키는 데 필요한 범위에서만)</td><td>2-사</td></tr>
<tr><td>법령에 따른 보존(골드 결제·분쟁 기록, 라운지 서버 접속 기록)</td><td>제15조제1항제2호(법령상 의무 — 「전자상거래 등에서의 소비자보호에 관한 법률」 제6조, 「통신비밀보호법」 제15조의2)</td><td>제3항 끝 '법령에 따라 따로 보존하는 정보'</td></tr>
<tr><td>오류 진단과 문의 대응</td><td>제15조제1항제4호</td><td>2-나</td></tr>
<tr><td>골드 결제 확인과 복원</td><td>제15조제1항제4호</td><td>2-다</td></tr>
<tr><td>오류 정보, 원격 설정</td><td>제15조제1항제4호(계약 이행 — 앱이 제대로 작동하도록 오류를 찾아 고치고, 기능 켜짐·꺼짐과 최소 버전 값을 받는 데 필요)</td><td>2-라 오류(비정상 종료) 정보, 원격 설정(처음 연 시각과 앱 설정 상태는 빼고)</td></tr>
<tr><td>서비스 이용 통계(제1항 ③)</td><td>제15조제1항제6호(정당한 이익 — 서비스를 고치고 개선하는 데 필요한 범위에서만 처리합니다. 일기 글·사진·이름은 넣지 않고, 개수·비율은 구간으로 묶으며, 광고에 쓰지 않습니다. 원하지 않으면 제11항 ⑤의 방법으로 거부할 수 있습니다)</td><td>2-라 앱 이용 기록·앱 설정 상태·기기 정보·대략적인 위치, 원격 설정을 받을 때 함께 가는 처음 연 시각과 앱 설정 상태</td></tr>
<tr><td>백업</td><td>이용자가 직접 켠 경우 이용자 본인 저장소에 보관 — 제15조제1항제4호</td><td>2-마</td></tr>
<tr><td>메일로 받은 문의·신고·요청 처리</td><td>제15조제1항제4호(이용자의 요청에 따른 조치). 이용자가 아닌 사람이 권리 침해를 알려 온 경우는 제15조제1항제6호</td><td>2-차</td></tr>
<tr><td>칵테일 선물 만들기와 전달</td><td>제15조제1항제4호(이용자의 요청에 따른 조치 — '선물하기'를 눌러 요청한 선물을 만들어 링크를 받은 사람에게 보여 주는 데 필요)</td><td>2-카</td></tr>
<tr><td>주문서 링크로 칵테일 만들어 주기</td><td>제15조제1항제4호(이용자의 요청에 따른 조치 — '칵테일 만들어 주기'를 눌러 요청한 칵테일과 이름, 한마디를 주문한 사람에게 보여 주는 데 필요)</td><td>2-바 8)</td></tr>
<tr><td>칵테일 선물의 앱 확인과 부정 이용 방지</td><td>제15조제1항제6호(정당한 이익 — 서버를 도배와 부정 이용에서 지키는 데 필요한 범위에서만)</td><td>2-카</td></tr>
</tbody>
</table></div>
<ul>
<li><strong>이용 통계 끄기</strong>: 앱 2.0부터는 더보기 › 앱 정보 › 이용 통계·오류 정보에서 이용 통계를 끌 수 있습니다. 끄면 통계 수집을 멈추고, 이 폰의 통계 식별값과 사용자 속성을 지워 새 식별값으로 바꿉니다. 그래서 이미 보낸 정보와 더는 이어지지 않습니다. 이미 보낸 정보는 그 자리에서 지워지지 않고, 제3항의 기간이 지나면 지워집니다. 꺼도 앱의 기능은 모두 그대로 쓸 수 있습니다. 2.0 전의 모든 판에는 앱 안에서 끄는 설정이 없습니다. 자세한 방법은 제11항 ⑤에 적었습니다.</li>
</ul>
<h3>차. 메일로 문의·신고·요청을 보낸 경우</h3>
<p>보낸 메일 주소, 메일에 적은 내용(라운지 이름, 로그인한 방법, 구글 메일 주소, 신고·이의 내용, 법정대리인의 삭제 요청이면 법정대리인임을 확인하는 데 필요한 최소한의 자료(주민등록번호는 받지 않습니다) 등)</p>
<ul>
<li>이 정보는 그 문의·신고·요청을 처리하고 답하는 데만 씁니다.</li>
<li>보관 기간은 제3항에 적었습니다. 골드 결제·환불·이용에 관한 불만·분쟁 메일은 법에 따라 3년 보관합니다.</li>
</ul>
<h3>카. 칵테일 선물을 보내거나 받는 경우 (앱 2.4부터 · 로그인 없이 씁니다)</h3>
<p>칵테일 선물은 친구에게 링크로 칵테일 한 잔을 보내는 기능입니다. 라운지에 로그인하지 않아도 쓸 수 있습니다. '선물하기'를 누를 때만 아래 정보를 서버(<strong>대한민국 서울</strong>)로 보냅니다.</p>
<ul>
<li><strong>선물에 담는 것</strong>: 고른 마음(여섯 가지 중 하나), 칵테일, 보내는 사람 이름(앱 닉네임 — 없으면 담지 않습니다), 그때 입고 있던 모지또 옷(가니시), 한 마디(최대 200자 — 쓰지 않으면 담지 않습니다), 앱 언어, 만든 시각</li>
<li><strong>누가 보냈는지는 저장하지 않습니다.</strong> 선물을 라운지 계정이나 폰과 잇지 않습니다. 그래서 보낸 선물은 앱에서 거두거나 고칠 수 없고, 만든 때부터 30일 뒤 지워집니다. 그 전에 지우고 싶으면 선물 링크를 적어 <a href="mailto:mojitto.bar@gmail.com">mojitto.bar@gmail.com</a> 으로 요청해 주세요.</li>
<li><strong>앱 확인</strong>: 선물을 만드는 요청이 모지또 앱에서 왔는지 확인합니다. 이때 Android는 Google Play, iPhone은 Apple의 확인 기능이 앱과 기기가 정상인지 살피고, 그 결과로 Google Firebase(App Check)가 내준 확인표를 요청에 실어 보냅니다. 확인표에는 이용자가 누구인지 담기지 않습니다. 회사 서버는 확인표가 맞는지만 보고 저장하지 않습니다.</li>
<li><strong>부정 이용 방지</strong>: 너무 잦은 요청을 막기 위해 접속 IP 주소와 확인표를 알아볼 수 없게 바꾼 값별로 요청 횟수를 셉니다(한 시간 단위).</li>
<li><strong>받는 사람</strong>: 선물 링크를 웹 브라우저로 열면 선물을 보여 주려고 회사 서버에 요청하며, 이때 서버 접속 기록(위 사)이 남습니다. 선물 페이지는 쿠키와 분석 도구를 쓰지 않습니다.</li>
</ul>
<hr />
<h2>3. 개인정보의 처리 및 보유 기간</h2>
<p>회사는 아래 기간이 지나면 지체 없이 지웁니다. 라운지 정보는 10분마다 도는 정리 작업이 지우고, 일부는 만료 표시(TTL)로 한 번 더 지웁니다. 만료 표시로만 지우는 정보는 정해진 기간보다 <strong>최대 하루</strong> 늦게 지워질 수 있습니다.</p>
<div class="table-wrap"><table class="cols-2">
<thead><tr><th>정보</th><th>보유 기간</th></tr></thead>
<tbody>
<tr><td>폰에 저장된 정보</td><td>앱을 지울 때까지 (iOS는 아래 ※ 참고)</td></tr>
<tr><td>백업 파일 (Google Drive·iCloud·파일)</td><td>이용자 본인 저장소에 있으며, 이용자가 지울 때까지. 앱을 지워도 남습니다</td></tr>
<tr><td>오류 진단·문의 대응 기록 (2-나)</td><td>수집한 날부터 30일</td></tr>
<tr><td>골드 결제 확인 기록 (2-다)</td><td>수집한 날부터 30일</td></tr>
<tr><td>서버 접속 기록 (2-사) — 오류 진단·결제 확인 서버</td><td>수집한 날부터 30일</td></tr>
<tr><td>〃 — 라운지 서버</td><td>수집한 날부터 3개월(정리 작업 때문에 며칠 더 남을 수 있습니다 · 아래 ※ 법령에 따라 따로 보존하는 정보)</td></tr>
<tr><td>메일 문의·신고·요청 (2-차)</td><td>마지막으로 메일을 주고받은 날부터 1년</td></tr>
<tr><td>〃 — 라운지 계정 삭제 요청 메일</td><td>삭제를 마치고 답장한 날부터 30일 (그 뒤에는 처리한 날짜와 결과만 남기며, 누구의 요청인지는 남기지 않습니다)</td></tr>
<tr><td>〃 — 골드 결제·환불·이용에 관한 불만·분쟁 메일</td><td>처리를 마친 날부터 3년 (아래 ※ 법령에 따라 따로 보존하는 정보)</td></tr>
<tr><td>〃 — 법정대리인임을 확인하려고 받은 자료</td><td>확인을 마치면 바로 지웁니다</td></tr>
<tr><td>서비스 이용 통계 (2-라)</td><td>통계 도구 안: 이벤트 2개월, 사용자 단위 정보 14개월(모두 수집한 날부터 · 기간이 끝난 자료는 Google이 한 달에 한 번 지워 최대 한 달 더 남을 수 있습니다) · 분석용 사본: 수집한 날부터 60일</td></tr>
<tr><td>오류(비정상 종료) 정보 (2-라)</td><td>오류 수집 도구 안: 수집한 날부터 90일이 지나면 지우기 시작합니다 · 분석용 사본: 수집한 날부터 60일</td></tr>
<tr><td>설치 식별자(Firebase 설치 ID, 2-라)</td><td>삭제를 요청할 때까지. 요청한 날부터 180일 안에 지웁니다</td></tr>
<tr><td><strong>라운지</strong> — 그날의 잔·감정·라벨·스토리·사진 (내 기록과 친구에게 간 사본)</td><td>그 잔으로 <strong>처음 들어간 때부터 24시간</strong></td></tr>
<tr><td>〃 — 위 정보를 그 자리에서 지우는 경우</td><td>라운지 나가기, 그날 기록 삭제, 공유 범위를 미공개로 바꾸기, 친구 끊기, 차단, 볼 친구가 0명이 될 때 <strong>즉시</strong></td></tr>
<tr><td>〃 — 처음 들어간 시각 기록</td><td>25시간</td></tr>
<tr><td>〃 — 친구 요청</td><td>보낸 날부터 14일 (수락·거절하면 즉시, 탈퇴하면 탈퇴 정리 때 함께)</td></tr>
<tr><td>〃 — Cheers 판정 기록</td><td>마지막 Cheers부터 24시간</td></tr>
<tr><td>〃 — 친구 목록, Cheers 기록, Cheers 댓글, 차단 목록</td><td>친구를 끊거나, 차단을 풀거나, 탈퇴할 때까지 (댓글은 쓴 사람이 지우면 그때 지웁니다. 받은 사람이 지우면 받은 사람 쪽에서만 지웁니다)</td></tr>
<tr><td>〃 — 칵테일 주문(감정·글·번역)과 그 주문에 만들어 준 칵테일·한마디</td><td><strong>주문한 사람이 주문을 지우거나 탈퇴할 때까지</strong> (다른 이용자에게는 주문한 때부터 24시간 동안만 보입니다. 고쳐도 늘어나지 않습니다. 운영자가 지우면 즉시 지우고, 쓴 사람의 이용이 정지되면 아직 24시간이 지나지 않은 것을 즉시 지웁니다. 주문을 지우면 받은 칵테일도 함께 지웁니다. 만들어 준 칵테일은 만든 사람이 지우거나 탈퇴해도 지웁니다. 주문서 링크로 받은 칵테일과 그 이름·한마디는 주문한 사람이 그 칵테일을 지우거나 신고·차단하면 지웁니다)</td></tr>
<tr><td>〃 — 운영자의 텔레그램으로 보낸 주문 글·한마디</td><td>최대 한 달</td></tr>
<tr><td>〃 — 라운지 계정(로그인 식별자, 라운지 이름, 초대 코드, 확인 기록, 알림 설정, 마지막 이용일)</td><td>탈퇴할 때까지</td></tr>
<tr><td>〃 — 초대장 링크</td><td>만든 때부터 7일 (초대 코드를 새로 받거나 탈퇴하는 등으로 그 전에 쓸 수 없게 될 수 있습니다)</td></tr>
<tr><td>〃 — 신고 기록</td><td>마지막 신고부터 <strong>90일</strong></td></tr>
<tr><td>〃 — 신고 증거</td><td>그 신고부터 <strong>90일</strong></td></tr>
<tr><td>〃 — 이용 정지 기록</td><td>탈퇴할 때까지</td></tr>
<tr><td>〃 — 알림 토큰</td><td>로그아웃·탈퇴할 때, 또는 그 토큰이 더는 쓰이지 않을 때까지</td></tr>
<tr><td>〃 — 알림 발송 기록</td><td>24시간</td></tr>
<tr><td>〃 — 요청 횟수 기록</td><td>하루</td></tr>
<tr><td>〃 — Google Firebase 인증 기록</td><td>탈퇴하면 즉시 지웁니다. Google의 백업에서는 180일 안에 지워집니다. 로그인할 때의 IP 주소는 Google이 몇 주 보관합니다</td></tr>
<tr><td><strong>칵테일 선물</strong> (2-카) — 선물에 담은 마음·칵테일·이름·모지또 옷·한 마디</td><td>만든 때부터 <strong>30일</strong></td></tr>
<tr><td>〃 — 요청 횟수 기록</td><td>하루</td></tr>
</tbody>
</table></div>
<ul>
<li>※ <strong>통계·오류 정보</strong>: 위 기간이 지나면 자동으로 지워집니다. 다만 누구인지 알 수 없게 합계만 낸 숫자(통계 도구의 기본 보고서, 회사가 따로 남기는 날짜별 이용자 수 등)는 개인정보가 아니어서 기간 뒤에도 남을 수 있습니다.</li>
<li>※ <strong>오래 쓰지 않은 라운지 계정</strong>: 지금은 따로 정리하지 않고 이용자가 탈퇴할 때까지 보관합니다. 정리 기준을 새로 정하면 시행하기 전에 앱과 이 방침으로 미리 알립니다.</li>
<li>※ <strong>iOS에서 앱을 지운 경우</strong>: 라운지 로그인 정보 일부가 폰의 키체인(iOS 보안 저장소)에 남을 수 있습니다. 앱을 다시 설치해도 로그인하지 않은 것으로 봅니다.</li>
<li>※ <strong>앱을 지워도 라운지 계정은 지워지지 않습니다.</strong> 계정을 지우려면 제12항의 방법으로 탈퇴해 주세요.</li>
<li>※ <strong>법령에 따라 따로 보존하는 정보</strong> — 아래 정보는 다른 정보와 나누어 보관하고, 기간이 지나면 지웁니다.
<ul>
<li>골드 결제·환불·이용에 관한 불만·분쟁 처리 기록(보낸 메일 주소, 메일 내용, 처리 결과): 3년 — 「전자상거래 등에서의 소비자보호에 관한 법률 시행령」 제6조제1항제4호</li>
<li>골드 계약·해지·환불과 결제 기록 — Google Play·App Store 가 회사에 주는 판매 보고서(상품, 결제·환불 날짜, 금액, 구매한 나라, 그리고 보고서에 있는 경우 주문 번호): 5년 — 같은 시행령 제6조제1항제2호·제3호. 이름·메일 주소·결제 수단 정보는 들어 있지 않습니다.</li>
<li>라운지 서버 접속 기록(접속 IP 주소, 접속 시각, 호출한 기능, 앱·기기 정보, 라운지 내부 번호): 3개월 — 「통신비밀보호법」 제15조의2, 같은 법 시행령 제41조제2항제2호</li>
</ul></li>
</ul>
<hr />
<h2>4. 라운지에서 다른 사람에게 보이는 정보</h2>
<p>라운지는 이용자가 고른 친구에게 그날의 잔을 보여 주는 기능입니다. 무엇을 누구에게 보일지는 이용자가 정합니다. 다만 칵테일 주문은 친구가 아닌 라운지 이용자에게도 보입니다. 아래 표의 사람들(초대장·칵테일 선물·주문서 링크를 로그인 없이 여는 사람과, 칵테일 주문으로 나를 보는 사람은 빼고)에게는 앱이 나를 알아보는 데 쓰는 라운지 내부 번호(무작위 문자열)도 함께 전달됩니다.</p>
<div class="table-wrap"><table class="cols-2">
<thead><tr><th>누구에게</th><th>무엇이</th></tr></thead>
<tbody>
<tr><td>내 잔을 보여 주기로 고른 친구</td><td>라운지 이름, 그날의 칵테일·잔, 가니시, 일기 날짜, 잔이 사라지기까지 남은 시간(이 값으로 내가 그 잔으로 라운지에 처음 들어온 시각을 알 수 있습니다)</td></tr>
<tr><td>〃 서로 잔을 보낸 그 친구와 Cheers 한 뒤, '감정' 이상을 고른 경우</td><td>그날 감정의 종류와 횟수</td></tr>
<tr><td>〃 '라벨' 이상을 고른 경우</td><td>라벨 이름과 개수 (라벨을 붙인 감정 포함)</td></tr>
<tr><td>〃 '스토리'를 고른 경우</td><td>스토리 제목·본문·사진</td></tr>
<tr><td>친구</td><td>라운지 이름, 그 친구와 나의 Cheers 횟수와 Cheers 기록(처음 부딪힌 날·각자의 칵테일)</td></tr>
<tr><td>〃 그 친구와 Cheers 한 경우</td><td>그날 칵테일을 만든(쉐-킷) 시각 — 앱 화면에는 나오지 않지만 친구 계정의 기록에 담깁니다 (Cheers 판정에만 씁니다. 마지막 Cheers부터 24시간이 지나면 자동으로 지워집니다. 실제로 지워지기까지 하루 더 걸릴 수 있습니다)</td></tr>
<tr><td>〃 그 친구에게 Cheers 댓글을 남긴 경우</td><td>내가 남긴 글과 선물한 칵테일, 남긴 시각</td></tr>
<tr><td>내가 친구 요청을 보낸 사람</td><td>라운지 이름, 그때 입고 있던 가니시 (최대 14일)</td></tr>
<tr><td>내 초대 코드를 입력한 사람 (로그인한 누구나)</td><td>라운지 이름</td></tr>
<tr><td>내 초대장 링크를 가진 사람 (로그인하지 않은 사람 포함)</td><td>라운지 이름, 링크를 만들 때 입고 있던 가니시와 들고 있던 칵테일의 잔 모양·색 (최대 7일)</td></tr>
<tr><td>내 칵테일 선물 링크를 가진 사람 (로그인하지 않은 사람 포함)</td><td>선물에 담은 이름, 모지또 옷(가니시), 고른 마음, 칵테일, 한 마디 (최대 30일). 메신저의 링크 미리보기에는 이름과 모지또 옷만 나옵니다</td></tr>
<tr><td>라운지에 로그인한 모든 이용자(친구가 아닌 사람 포함 · 서로 차단한 사이는 빼고) — 내가 칵테일을 주문한 경우</td><td>라운지 이름, 주문하면서 고른 감정의 종류와 횟수, 적은 글과 그 번역, 주문한 때 (최대 24시간)</td></tr>
<tr><td>〃 내가 칵테일을 만들어 준 경우</td><td>라운지 이름, 만들어 준 칵테일과 잔, 가니시, 한마디, 만든 때 (주문한 때부터 24시간까지. 그 뒤에는 주문한 사람에게만, 그 사람이 주문을 지우거나 탈퇴할 때까지)</td></tr>
<tr><td>내 주문서 링크를 가진 사람 (로그인하지 않은 사람 포함) — 내가 주문서 링크를 만들어 보낸 경우</td><td>라운지 이름, 링크를 만들 때 입고 있던 모지또 옷(가니시), 주문하면서 고른 감정의 종류와 횟수, 적은 글과 그 번역, 주문한 때 (주문한 때부터 24시간까지). 메신저의 링크 미리보기에는 라운지 이름과 모지또 옷, 감정의 종류 세 가지까지만 나옵니다</td></tr>
<tr><td>주문한 사람 — 내가 주문서 링크로 칵테일을 만들어 준 경우</td><td>직접 적은 이름, 만들어 준 칵테일, 한마디, 만든 때 (주문한 사람이 지우거나 탈퇴할 때까지)</td></tr>
<tr><td>내가 칵테일을 만들어 준 사람의 폰 알림</td><td>내 라운지 이름, 주문 번호, 알림 종류 (라운지 내부 번호·칵테일·한마디는 넣지 않습니다)</td></tr>
<tr><td>나를 차단한 사람</td><td>차단할 때의 내 라운지 이름</td></tr>
<tr><td>친구, 그리고 내가 친구 요청을 보낸 사람의 폰 알림</td><td>내 라운지 이름, 라운지 내부 번호, 알림 종류 (칵테일·감정·스토리는 넣지 않습니다)</td></tr>
</tbody>
</table></div>
<ul>
<li>친구에게 보인 내용은 그 친구의 폰 화면에 나타납니다. 친구가 화면을 캡처하는 등의 방법으로 남기는 것은 회사가 막거나 거둘 수 없습니다. 보여 줄 친구와 범위를 신중하게 골라 주세요.</li>
<li>공유 범위는 라운지 안에서 친구마다 언제든 바꿀 수 있습니다. 미공개로 바꾸면 그 친구에게서 그 자리에서 내려갑니다.</li>
<li>초대 코드는 친구를 맺기 위한 것입니다. 코드를 받은 사람은 내 라운지 이름을 볼 수 있으니, 필요하면 앱에서 새 코드로 바꿀 수 있습니다.</li>
<li>초대장 링크와 칵테일 선물 링크, 주문서 링크는 받은 사람이 다른 사람에게 다시 보낼 수 있고, 그러면 그 사람도 볼 수 있습니다. 칵테일 선물의 한 마디에는 남이 봐도 괜찮은 말만 써 주세요.</li>
<li>칵테일 주문의 글과 한마디는 모르는 사람도 봅니다. 이름·연락처처럼 누구인지 알 수 있는 내용은 쓰지 말아 주세요. 내 주문은 앱에서 언제든 지울 수 있고, 주문한 때부터 24시간 안에는 고칠 수도 있습니다. 내가 만들어 준 칵테일은 그 24시간 안에 앱에서 고치거나 지울 수 있고, 그 뒤에는 <a href="mailto:mojitto.bar@gmail.com">mojitto.bar@gmail.com</a> 으로 요청하면 지웁니다.</li>
</ul>
<p><strong>공유 카드 (Cheers 카드·오늘의 코스터)</strong><br />
이용자가 공유 단추를 누르면, 카드 그림·영상을 폰에서 만들어 이용자가 고른 앱(인스타그램 스토리 등)으로 바로 넘깁니다. 회사 서버는 거치지 않습니다. Cheers 카드에는 두 사람의 라운지 이름, 몇 번째 Cheers인지, 두 칵테일의 이름과 잔, 두 사람의 모지또(가니시), 날짜, 감정에서 나온 색(친구의 색은 친구가 감정을 보여 준 경우에만)이 담깁니다. 스토리·라벨·사진은 담기지 않습니다. 감정의 이름과 횟수는 글자로 적지 않지만, 잔 무늬와 바탕 색이 그날 감정과 횟수를 반영합니다. 공유한 카드는 이용자가 보낸 곳에 남으며 회사가 거둘 수 없습니다.</p>
<hr />
<h2>5. 개인정보의 제3자 제공</h2>
<p>회사는 이용자의 개인정보를 제3자에게 제공하지 않습니다. 다만 「개인정보 보호법」 제18조제2항 각 호에 해당하는 경우(법률에 특별한 규정이 있는 경우, 급박한 생명·신체의 이익을 위해 필요한 경우 등)는 예외입니다. 아동·청소년 성착취물처럼 법에 따라 신고해야 하는 내용은 관계 기관에 신고합니다.</p>
<p>제4항처럼 라운지에서 이용자가 고른 친구에게, 또는 이용자가 남긴 칵테일 주문이 라운지 이용자에게 보이는 것은, 이용자의 요청에 따라 서비스를 제공하는 것입니다. 회사가 따로 정보를 넘기는 것이 아닙니다.</p>
<hr />
<h2>6. 개인정보 처리의 위탁</h2>
<p>회사는 서비스를 위해 다음과 같이 개인정보 처리 업무를 맡깁니다.</p>
<div class="table-wrap"><table class="cols-2">
<thead><tr><th>맡는 곳</th><th>맡기는 일</th></tr></thead>
<tbody>
<tr><td><strong>Google LLC</strong></td><td>앱 오류 수집·서비스 이용 통계(Firebase Analytics·Crashlytics, 분석용 사본 보관), 라운지 로그인 인증과 계정 기록 보관(Firebase Authentication), 라운지 데이터·칵테일 선물·사진 저장과 서버 운영(Cloud Firestore·Cloud Storage·Cloud Run — 서울), 칵테일 주문 글 번역(Cloud Translation), 칵테일 주문 알림을 운영자에게 넘기기(Cloud Pub/Sub), 서버 기록 보관(Cloud Logging), 푸시 알림 발송(Firebase Cloud Messaging), 원격 설정 전달(Firebase Remote Config), 칵테일 선물 요청이 모지또 앱에서 왔는지 확인(Firebase App Check · Android는 Google Play의 앱·기기 확인), 골드 결제 확인(Google Play), 문의 메일 받기·보관(Gmail)</td></tr>
<tr><td><strong>Apple Inc.</strong></td><td>iPhone 푸시 알림 전달(Apple 푸시 알림 서비스 — 알림에 보낸 사람의 라운지 이름이 실립니다), iPhone에서 칵테일 선물 요청이 모지또 앱에서 왔는지 확인(App Attest)</td></tr>
<tr><td><strong>Apple Services Pte. Ltd.</strong></td><td>골드 결제 처리(iOS)</td></tr>
<tr><td><strong>Telegram Messenger Inc.</strong></td><td>새 칵테일 주문과 신고된 주문·한마디를 운영자에게 알리기(텔레그램 봇 — 글과 한국어 번역, 주문 번호만. 주문서 링크로 받은 칵테일이 신고되면 만든 사람이 적은 이름도)</td></tr>
</tbody>
</table></div>
<ul>
<li>회사가 개인정보 처리를 맡긴 곳(통계 도구·SDK 포함)은 이 방침에서 약속한 것과 같거나 그 이상의 수준으로 개인정보를 보호합니다. 회사는 이를 계약으로 정하고 관리·감독합니다. 다만 문의 메일함(Gmail)은 지금 개인용 계정이라, 이런 처리 약관 대신 Google 의 일반 서비스 약관과 개인정보처리방침을 따릅니다. 텔레그램(Telegram Messenger Inc.)도 이런 처리 약관 대신 텔레그램의 약관과 개인정보처리방침을 따릅니다.</li>
<li>맡는 곳이나 맡기는 일이 바뀌면 이 방침으로 알립니다.</li>
<li><strong>카카오·구글·애플 로그인</strong>은 위탁이 아니라, 이용자가 고른 로그인 서비스에서 정보를 받는 것입니다(제2항 아). 각 회사의 로그인 처리는 그 회사의 개인정보처리방침을 따릅니다. 다만 Google은 위 표처럼 로그인 기록 보관(Firebase Authentication)을 맡는 수탁자이기도 합니다.</li>
<li>백업을 켜면 기록이 이용자 본인의 Google Drive(Android) 또는 iCloud(iOS) 계정에 저장됩니다. 이 저장은 회사 서버를 거치지 않으며, 이용자가 Google·Apple 과 맺은 약관에 따라 관리됩니다.</li>
</ul>
<hr />
<h2>7. 개인정보의 국외 이전</h2>
<p>라운지의 데이터베이스·사진 저장소·서버는 <strong>대한민국(서울)</strong> 에 있습니다. 다만 아래 정보는 위탁에 따라 국외에서 처리·보관됩니다.</p>
<ul>
<li><strong>근거</strong>: 「개인정보 보호법」 제28조의8제1항제3호가목 — 서비스를 제공(계약 이행)하는 데 필요한 처리를 국외에 맡기거나 국외에 보관하는 경우로서, 같은 조 제2항의 사항을 이 방침에 공개합니다. 이용 통계도 같은 근거로 이 방침에 공개합니다. 앱 2.0부터는 이용 통계와 오류 정보의 이전을 앱에서 끌 수 있습니다(아래 '국외 이전을 거부하는 방법과 그 결과'). Firebase·Google Cloud를 맡은 Google LLC는 회사가 맡긴 일에만 정보를 씁니다. 회사는 Google이 통계 정보를 자기 제품 개선이나 업계 비교에 쓰게 하는 데이터 공유 설정을 모두 꺼 두었습니다.</li>
<li><strong>이전 시기와 방법</strong>: 앱을 쓸 때 정보통신망으로, 암호화된 통신으로 보냅니다. Android 앱은 앱을 열지 않은 때에도 같은 방법으로 보냅니다. 기록 알림·자동 백업·라운지 알림의 결과, 기록 알림이 울릴 때의 정확한 알람 권한·앱 절전 상태, 앱이 화면 없이 켜질 때 다시 적는 앱 설정 상태(제2항 라)가 그렇습니다. 그때 생긴 오류 진단 기록(제2항 나)과 오류 정보도 앱을 열지 않은 때 보내질 수 있습니다. 오류 진단 기록·결제 확인 기록·서버 접속 기록(제2항 나·다·사)은 회사 서버가 받아 기록할 때 전달됩니다. 라운지 알림은 회사 서버가 알림을 보낼 때 전달됩니다. 메일은 이용자가 회사에 보낼 때 전달되며, 전달 구간의 암호화 여부는 보내는 메일 서비스에 따라 다릅니다.</li>
</ul>
<div class="table-wrap"><table class="cols-5">
<thead><tr><th>이전받는 자 (연락처)</th><th>나라</th><th>이전하는 항목</th><th>이용 목적</th><th>보유 기간</th></tr></thead>
<tbody>
<tr><td>Google LLC (<a href="mailto:googlekrsupport@google.com">googlekrsupport@google.com</a>) — Firebase Authentication</td><td>미국</td><td>라운지 로그인 식별자(카카오 로그인은 라운지 내부 번호만), 구글 로그인의 메일 주소·이름·프로필 사진 주소, 로그인할 때의 IP 주소·기기 정보</td><td>라운지 로그인 인증</td><td>탈퇴까지 (백업에서는 180일 안에 삭제, IP는 몇 주)</td></tr>
<tr><td>Google LLC — Firebase Cloud Messaging</td><td>미국 등 Google 데이터센터나 Google Cloud 리전이 있는 나라(목록: <a href="https://www.google.com/about/datacenters/locations/">https://www.google.com/about/datacenters/locations/</a> · <a href="https://cloud.google.com/about/locations">https://cloud.google.com/about/locations</a>)</td><td>알림 토큰, 알림 내용(보낸 사람의 라운지 이름과 라운지 내부 번호, 받는 사람의 내부 번호, 알림 종류 — 칵테일 주문 알림에는 보낸 사람의 내부 번호 대신 주문 번호)</td><td>라운지 알림 발송</td><td>알림 토큰: Google은 삭제를 요청받을 때까지 보관하고, 요청받은 뒤 180일 안에 운영·백업 시스템에서 지웁니다(라운지에서 로그아웃하거나 탈퇴하면 앱이 삭제를 요청합니다) · 알림 내용: 폰에 전달될 때까지 보관합니다(전달하지 못하면 최대 4주)</td></tr>
<tr><td>Google LLC — Cloud Logging</td><td>미국 등 Google 데이터센터가 있는 나라(저장 위치를 정하지 않음 · 목록: <a href="https://www.google.com/about/datacenters/locations/">https://www.google.com/about/datacenters/locations/</a>)</td><td>서버 접속 기록(2-사), 오류 진단 기록(2-나), 결제 확인 기록(2-다), 라운지 내부 번호</td><td>서버 운영·오류 진단·보안</td><td>30일 (라운지 서버 접속 기록의 3개월 보관분은 서울 보관함에 따로 둡니다)</td></tr>
<tr><td>Google LLC — Firebase Crashlytics·Analytics·Remote Config</td><td>미국 등 Google 데이터센터나 Google Cloud 리전이 있는 나라(목록: <a href="https://www.google.com/about/datacenters/locations/">https://www.google.com/about/datacenters/locations/</a> · <a href="https://cloud.google.com/about/locations">https://cloud.google.com/about/locations</a>)</td><td>서비스 이용 통계와 오류 정보(세션 기록 포함), 원격 설정 요청(설치 ID와 그 인증 정보, 앱·기기 정보, 접속 IP 주소 — 이용 통계를 끄지 않은 경우 처음 연 시각과 앱 설정 상태도)(2-라)</td><td>서비스 개선·오류 수정·앱 설정 전달</td><td>제3항과 같음(원격 설정 요청은 제3항의 설치 식별자 줄과 같음)</td></tr>
<tr><td>Google LLC — 분석용 사본(BigQuery)</td><td>미국</td><td>서비스 이용 통계와 오류 정보(2-라)</td><td>서비스 개선·오류 수정</td><td>제3항과 같음</td></tr>
<tr><td>Google LLC — Google Play 결제 확인</td><td>미국 등 Google 데이터센터가 있는 나라(목록: <a href="https://www.google.com/about/datacenters/locations/">https://www.google.com/about/datacenters/locations/</a>)</td><td>구매 토큰, 상품 종류</td><td>골드 결제 확인</td><td>제3항과 같음</td></tr>
<tr><td>Apple Inc. (<a href="https://www.apple.com/kr/legal/privacy/contact/">https://www.apple.com/kr/legal/privacy/contact/</a>) — Apple 푸시 알림 서비스</td><td>미국 등 Apple 서버가 있는 나라(Apple은 미국·EU·영국과 글로벌 CBPR 참여국에 서버를 둔다고 밝힙니다)</td><td>알림 토큰, 알림 내용(보낸 사람의 라운지 이름과 라운지 내부 번호, 받는 사람의 내부 번호, 알림 종류 — 칵테일 주문 알림에는 보낸 사람의 내부 번호 대신 주문 번호)</td><td>iPhone 라운지 알림 전달</td><td>바로 전달하지 못하면(폰이 꺼져 있거나 인터넷에 연결되지 않은 때) 최대 30일 동안 맡아 두었다가 전달합니다. 앱마다 한 건만 맡아 둡니다. 그 밖의 보관은 Apple 방침에 따릅니다.</td></tr>
<tr><td>Apple Services Pte. Ltd.(대한민국 지사 개인정보 보호 팀: <a href="mailto:privacyoffice_korea@apple.com">privacyoffice_korea@apple.com</a> · 02-737-0448) — App Store 결제</td><td>싱가포르(운영 법인) · 미국·EU·영국 또는 글로벌 CBPR 참여국에 있는 Apple 서버</td><td>결제 정보(이용자가 App Store에서 Apple에 직접 입력하며 회사는 받지 않습니다)</td><td>골드 결제(iOS)</td><td>Apple 방침에 따름</td></tr>
<tr><td>Google LLC — Gmail (문의 메일함)</td><td>미국 등 Google 데이터센터가 있는 나라(목록: <a href="https://www.google.com/about/datacenters/locations/">https://www.google.com/about/datacenters/locations/</a>)</td><td>보낸 메일 주소, 메일에 적은 내용(2-차)</td><td>문의·신고·요청을 받고 답하기, 보관</td><td>제3항과 같음</td></tr>
<tr><td>Google LLC — Firebase App Check·Google Play (앱·기기 확인)</td><td>미국 등 Google 데이터센터가 있는 나라(목록: <a href="https://www.google.com/about/datacenters/locations/">https://www.google.com/about/datacenters/locations/</a>)</td><td>앱 식별값, 앱과 기기가 정상인지 살피는 데 쓰는 앱·기기 정보, 접속 IP 주소</td><td>칵테일 선물 요청이 모지또 앱에서 왔는지 확인</td><td>확인표는 발급 뒤 5분 동안만 쓸 수 있습니다. 그 밖은 Google 방침에 따름</td></tr>
<tr><td>Apple Inc. — App Attest (iPhone 앱·기기 확인)</td><td>미국 등 Apple 서버가 있는 나라(Apple은 미국·EU·영국과 글로벌 CBPR 참여국에 서버를 둔다고 밝힙니다)</td><td>앱 식별값, 폰이 만든 확인용 키와 그 확인 결과</td><td>iPhone에서 칵테일 선물 요청이 모지또 앱에서 왔는지 확인</td><td>Apple 방침에 따름</td></tr>
<tr><td>Google LLC — Cloud Translation·Cloud Pub/Sub</td><td>미국 등 Google 데이터센터가 있는 나라(처리 위치를 정할 수 없음 · 목록: <a href="https://www.google.com/about/datacenters/locations/">https://www.google.com/about/datacenters/locations/</a>)</td><td>칵테일 주문 글과 그 번역, 신고된 한마디(주문서 링크로 받은 칵테일이면 만든 사람이 적은 이름 포함), 주문 번호</td><td>주문 글 번역, 운영자에게 알리기</td><td>번역: 번역하는 동안만 메모리에 잠깐 둡니다 · 알리기: 전달하면 지웁니다(전달하지 못하면 최대 1일)</td></tr>
<tr><td>Telegram Messenger Inc. (문의: <a href="https://telegram.org/privacy">https://telegram.org/privacy</a>)</td><td>네덜란드 등 Telegram 데이터센터가 있는 나라(Telegram은 전체 목록을 밝히지 않습니다)</td><td>칵테일 주문 글과 그 한국어 번역, 신고된 한마디(주문서 링크로 받은 칵테일이면 만든 사람이 적은 이름 포함), 주문 번호</td><td>운영자가 칵테일 주문을 확인하기</td><td>최대 한 달</td></tr>
</tbody>
</table></div>
<p><strong>국외 이전을 거부하는 방법과 그 결과</strong></p>
<ul>
<li>라운지: 라운지에 로그인하지 않거나 라운지 계정을 탈퇴하면 위 라운지 항목은 더 이전되지 않습니다. 그 경우 라운지를 쓸 수 없습니다. 일기는 계속 쓸 수 있습니다.</li>
<li>라운지 알림만 원하지 않으면 앱 안 라운지 알림 설정에서 끌 수 있습니다.</li>
<li>통계·오류 정보: 앱 2.0부터는 더보기 › 앱 정보 › 이용 통계·오류 정보에서 이용 통계와 오류 정보를 각각 끌 수 있습니다. 이용 통계를 끄면 그때부터 이전되지 않습니다. 이때 앱은 이 폰의 통계 식별값과 사용자 속성을 지워 새 식별값으로 바꿉니다. 그래서 이미 보낸 정보와 이어지지 않습니다. 오류 정보는 같은 곳에서 끄면 늦어도 앱을 다시 열 때부터 이전되지 않습니다. 다만 끄기 전에 이미 보낼 준비를 마친 오류 보고·세션 기록(인터넷이 연결되지 않아 아직 나가지 못한 것)은 인터넷이 연결되면 전송될 수 있습니다. 어느 쪽이든 이미 보낸 정보는 그 자리에서 지워지지 않고, 제3항의 기간이 지나면 지워집니다. 어느 쪽을 꺼도 앱의 기능은 그대로 쓸 수 있습니다. 다만 오류 정보를 끄면 그 폰에서 오류가 나도 회사가 알 수 없어 원인을 찾아 고치기 어려울 수 있습니다. 2.0 전의 모든 판에는 앱 안에서 끄는 설정이 없습니다. 그 판에서 원하지 않으면 2.0이 나온 뒤 업데이트해서 끄거나, 앱을 지우면 그 뒤로는 이전되지 않습니다. 일기는 폰에만 있으니 지우기 전에 꼭 백업해 주세요.</li>
<li>원격 설정: 앱이 켜질 때 받아 오는 원격 설정(제2항 라) 가운데 설치 ID와 앱·기기 정보, 접속 IP 주소 전달은 앱이 작동하는 데 필요해 끌 수 없습니다(처음 연 시각과 앱 설정 상태는 이용 통계를 끄면 함께 빠집니다).</li>
<li>오류 진단 기록(제2항 나 — 회사 서버 원격 로그): 앱이 작동하는 데 필요해 끌 수 없습니다(Android).</li>
<li>결제: 골드를 결제하지 않으면 결제 정보는 이전되지 않습니다.</li>
<li>칵테일 선물의 앱 확인: 칵테일 선물을 만들지 않으면 이전되지 않습니다. 그 밖의 기능은 그대로 쓸 수 있습니다.</li>
<li>칵테일 주문의 번역과 운영자 확인: 칵테일을 주문하지 않고, 만들어 주는 칵테일에 한마디를 쓰지 않으면 이전되지 않습니다. 라운지의 다른 기능은 그대로 쓸 수 있습니다.</li>
<li>문의 메일: 메일을 보내지 않으면 이전되지 않습니다. 신고·차단·계정 삭제는 앱 안에서 할 수 있고, 이의 제기·열람 요구·앱을 쓸 수 없을 때의 계정 삭제 요청은 제16항의 전화로도 할 수 있습니다.</li>
</ul>
<hr />
<h2>8. 만 14세 미만 아동의 개인정보</h2>
<ul>
<li><strong>칵테일 라운지는 만 14세 이상만 쓸 수 있습니다.</strong> 라운지에 로그인할 때 만 14세 이상인지 확인하고, 확인하지 않으면 로그인할 수 없습니다. 회사는 확인한 시각만 기록하고 생년월일은 받지 않습니다.</li>
<li>회사는 만 14세 미만 아동의 라운지 정보를 알면서 처리하지 않습니다. 만 14세 미만이 라운지 계정을 만든 사실을 알게 되면(법정대리인이 알려 온 경우 포함) 그 계정을 지웁니다.</li>
<li>일기 등 라운지가 아닌 기능은 나이를 묻지 않습니다. 이 기능들은 제2항 가~마의 정보와, 나·다를 보낼 때 생기는 서버 접속 기록(제2항 사)만 처리합니다. 라운지 정보(제2항 바·아)는 처리하지 않습니다. 메일로 문의하면 제2항 차의 정보도, 칵테일 선물을 보내면 제2항 카의 정보도 처리합니다.</li>
<li>이용 통계와 오류 정보(제2항 라)는 앱 2.0부터 더보기 › 앱 정보 › 이용 통계·오류 정보에서 끌 수 있습니다. 법정대리인이 아동의 폰에서 꺼도 됩니다. 꺼도 앱의 기능은 모두 그대로 쓸 수 있습니다. 다만 원격 설정을 받을 때의 설치 ID·앱·기기 정보·접속 IP 주소 전달과 Android 앱의 오류 진단 기록(제2항 나)은 끌 수 없습니다(제7항).</li>
<li>만 14세 미만 아동의 법정대리인은 아동의 개인정보에 대해 제11항의 권리를 행사할 수 있습니다.</li>
</ul>
<hr />
<h2>9. 민감한 내용이 공개될 수 있는 경우와 공개하지 않는 방법</h2>
<p>① 회사는 건강 등 민감정보를 따로 묻거나 모으지 않습니다. 다만 모지또는 감정을 기록하는 앱이라, 이용자가 라벨 이름이나 스토리의 글·사진에 건강 등 민감한 내용을 직접 적었다면 '라벨' 이상(라벨 이름)이나 '스토리'(글·사진)를 고른 친구에게 그 내용이 보일 수 있습니다. 칵테일 주문의 글이나 한마디에 적었다면 친구가 아닌 라운지 이용자에게도, 주문서 링크를 보냈다면 그 링크를 가진 사람에게도 보입니다.</p>
<p>② <strong>공개하지 않는 방법</strong></p>
<ul>
<li>공유 범위는 라운지에 들어갈 때, 그리고 그 뒤 언제든 친구마다 고를 수 있습니다(미공개·감정·라벨·스토리). 낮추거나 미공개로 바꾸면 그 친구에게서 그 자리에서 내려갑니다.</li>
<li>'라벨' 이상을 고른 친구가 없으면 라벨 이름이, '스토리'를 고른 친구가 없으면 스토리가 서버에 올라가지 않습니다.</li>
<li>라운지에서 나가면 그날 잔(감정·라벨·스토리·사진)을 바로 지웁니다.</li>
<li>칵테일 주문은 직접 남길 때만 올라갑니다. 앱에서 지우면 바로 내려갑니다.</li>
</ul>
<hr />
<h2>10. 자동화된 결정 — 라운지 이용 자동 정지</h2>
<ul>
<li>서로 다른 이용자 5명 이상이 한 계정을 신고하면, 그 계정의 라운지 이용이 사람의 확인 없이 자동으로 멈춥니다. 이는 신고가 쌓인 계정이 다른 이용자에게 닿지 않게 하기 위한 것입니다.</li>
<li>이 판단에는 신고 누계(서로 다른 신고자 수)만 씁니다. 신고 내용(라벨·스토리 등)은 자동 판단에 쓰지 않습니다.</li>
<li>칵테일 주문에서 들어온 신고는 이 수에 넣지 않습니다. 운영자가 직접 확인합니다.</li>
<li>정지되면 그 계정의 라운지에 있는 잔과 친구에게 간 사본, 보낸 친구 요청, 칵테일 주문과 만들어 준 칵테일을 내립니다. 일기와 폰의 기록은 건드리지 않습니다.</li>
<li>정지된 이용자는 <a href="mailto:mojitto.bar@gmail.com">mojitto.bar@gmail.com</a> 으로 설명을 요구하거나 이의를 제기할 수 있습니다(제16항의 전화로도 할 수 있습니다). 이때 의견을 함께 낼 수 있습니다. 회사는 요구를 받은 날부터 30일 안에 사람이 다시 검토하고 결과를 알립니다.</li>
<li>운영자도 신고 내용을 확인한 뒤 이용을 정지하거나 풀 수 있습니다.</li>
</ul>
<hr />
<h2>11. 정보주체와 법정대리인의 권리·의무 및 행사 방법</h2>
<p>① <strong>폰의 기록</strong>: 앱 안에서 언제든 직접 보고, 고치고, 지울 수 있습니다.</p>
<p>② <strong>백업 파일</strong></p>
<ul>
<li>Google Drive: 앱의 백업 해제 기능이나 Google 계정 설정에서 지울 수 있습니다.</li>
<li>iCloud: 앱에서 자동 백업을 끄거나, iPhone 설정 › Apple 계정 › iCloud › 저장 공간 관리에서 지울 수 있습니다.</li>
</ul>
<p>③ <strong>라운지 정보는 앱 안에서 직접 관리할 수 있습니다.</strong></p>
<ul>
<li>친구마다 공유 범위 바꾸기(미공개 포함)</li>
<li>라운지에서 나가기(서버에서 그날 잔을 지움, 폰의 일기는 그대로)</li>
<li>그날 기록 삭제(폰의 일기와 서버의 잔을 함께 지움)</li>
<li>내 칵테일 주문과 내가 만들어 준 칵테일 고치기·지우기(주문한 때부터 24시간 안에. 내 주문 지우기는 언제든)</li>
<li>친구 끊기, 차단·신고, 라운지 알림 끄기, 로그아웃</li>
<li>라운지 계정 탈퇴(제12항)</li>
</ul>
<p>④ <strong>회사 서버의 정보</strong>(제2항 나·다·바·사)와 <strong>메일로 보내 주신 정보</strong>(제2항 차)에 대해 열람·정정·삭제·처리정지를 제16항의 연락처로 요구할 수 있습니다. 회사는 지체 없이 조치합니다.</p>
<ul>
<li>법정대리인이나 위임을 받은 대리인도 요구할 수 있습니다. 이 경우 위임 사실을 확인할 수 있는 자료를 요청할 수 있습니다.</li>
<li>다른 사람의 계정을 지우는 일이 없도록 본인 확인을 위한 질문을 할 수 있습니다.</li>
<li>법령에 따라 요구를 거절하거나 일부만 들어줄 때는 그 이유와 이의를 제기하는 방법을 함께 알립니다. 이의는 같은 연락처로 제기할 수 있으며, 회사는 다시 검토해 결과를 알립니다.</li>
<li>요구하는 방법은 정보를 모을 때보다 어렵지 않게 합니다.</li>
</ul>
<p>⑤ <strong>통계 수집을 원하지 않는 경우</strong>: 앱 2.0부터는 더보기 › 앱 정보 › 이용 통계·오류 정보에서 이용 통계를 끌 수 있고, 오류 정보도 같은 곳에서 끌 수 있습니다(오류 정보를 끄면 그 폰의 오류를 회사가 알 수 없어 고치기 어려울 수 있습니다). 이용 통계를 끄면 앱이 통계 수집을 멈추고, 그 폰의 통계 식별값과 사용자 속성을 지워 새 식별값으로 바꿉니다. 그래서 이미 보낸 정보와 더는 이어지지 않습니다. 이미 보낸 정보는 그 자리에서 지워지지 않고, 제3항의 기간이 지나면 지워집니다. 2.0 전의 모든 판에는 앱 안에서 끄는 설정이 없습니다. 그 판에서는 2.0이 나온 뒤 업데이트해서 끄거나, 앱을 지우면 그 뒤로는 보내지 않습니다(일기는 폰에만 있으니 지우기 전에 꼭 백업해 주세요). 처리정지는 제16항의 연락처로도 요구할 수 있습니다. 다만 회사는 어느 판이든 특정 폰의 전송을 멀리서 멈출 수 없습니다. 그래서 요구를 받은 날부터 10일 안에, 앱 2.0 이상이면 위 설정에서 끄는 방법을, 2.0 전의 판이면 업데이트해서 끄거나 앱을 지우는 방법을 그 이유와 함께 알립니다. 이미 보낸 정보는 회사가 그 폰의 정보를 찾을 수 있으면 요구를 받은 날부터 10일 안에 지우고, 찾을 수 없으면 그 이유를 알립니다. 찾지 못한 정보도 제3항의 기간이 지나면 지워집니다.</p>
<p>⑥ <strong>이용자의 의무</strong>: 이용자는 스토리 등에 다른 사람의 개인정보를 그 사람의 뜻에 반해 올리지 않아야 합니다. 라운지에서 본 친구의 정보를 친구의 뜻에 반해 퍼뜨리지 않아야 합니다(앱의 공유 기능으로 만든 Cheers 카드는 이용약관 제8조를 따릅니다).</p>
<hr />
<h2>12. 라운지 계정 삭제(탈퇴)</h2>
<p><strong>앱에서 바로 지우기</strong><br />
라운지 탭(이 탭이 없는 앱은 칵테일 탭 › 라운지) › 오른쪽 위 사람 모양 단추(내 라운지) › 아래쪽 계정 칸 › <strong>라운지 계정 탈퇴</strong> › 지우기 (더보기 › 칵테일 라운지로도 갈 수 있어요)<br />
누르는 즉시 로그아웃되고 친구들 화면에서도 내 잔이 내려갑니다. 애플로 로그인했다면 마지막에 애플 확인 창이 한 번 더 뜹니다. 그 창을 닫으면 탈퇴가 취소됩니다.</p>
<p><strong>앱 없이 요청하기</strong><br />
폰을 잃어버렸거나, 앱을 지웠거나, 로그인이 되지 않으면 <a href="https://mojitto.bar/delete-account/">https://mojitto.bar/delete-account/</a> 의 안내대로 <a href="mailto:mojitto.bar@gmail.com">mojitto.bar@gmail.com</a> 으로 요청할 수 있습니다(제16항의 전화로도 할 수 있습니다). 회사는 본인임을 확인한 뒤 지우고 답장합니다.</p>
<p><strong>지워지는 순서</strong></p>
<ul>
<li><strong>바로</strong>: 로그인 정보(Google Firebase 인증 기록과 로그인 상태), 초대 코드와 초대장 링크, 카카오 회원번호로 계정을 찾는 기록, 알림을 받을 주소(알림 토큰), 라운지에 있던 잔과 거기 올린 라벨·스토리·사진(친구 화면에서도 내려감), 칵테일 주문과 만들어 준 칵테일</li>
<li><strong>몇 분 뒤부터 차례로, 24시간 안에</strong>: 라운지 이름, 친구 관계, Cheers 기록과 댓글, 주고받은 친구 요청, 내 차단 목록, 공유 범위 설정, 내가 한 신고와 그 증거, 이용 정지 기록</li>
<li>지운 계정은 되돌릴 수 없습니다. 같은 방법으로 다시 로그인하면 아무것도 없는 새 계정이 만들어집니다.</li>
</ul>
<p><strong>탈퇴 뒤에도 남는 것</strong></p>
<ul>
<li>다른 사람이 나를 신고한 기록과 증거: 신고부터 최대 90일. 내 이름은 지웁니다. 신고를 처리하고 악용을 막기 위해서입니다.</li>
<li>다른 사람이 나를 차단한 기록: 그 사람의 차단 목록에 이름 없이 내부 번호로만 남습니다. 그 사람이 차단을 풀거나 탈퇴하면 사라집니다.</li>
<li>옛 친구 쪽 Cheers 판정 기록, 알림 발송 기록, 요청 횟수 기록: 최대 이틀 안에 자동으로 지워집니다.</li>
<li>라운지 서버 접속 기록: 3개월(「통신비밀보호법」에 따라 보관 · 정리 작업 때문에 며칠 더 남을 수 있습니다) · 그 밖의 서버 기록: 30일</li>
<li>메일로 탈퇴를 요청했다면 그 메일: 답장한 날부터 30일</li>
<li>보낸 칵테일 선물: 선물은 계정과 이어져 있지 않아 탈퇴와 상관없이 만든 때부터 30일 뒤 지워집니다. 먼저 지우려면 선물 링크를 적어 메일로 요청해 주세요.</li>
<li>Google Firebase 인증 기록의 Google 쪽 백업: 최대 180일</li>
</ul>
<p><strong>로그인 연결</strong></p>
<ul>
<li>애플로 로그인했다면, 탈퇴할 때 앱이 애플 로그인 연결 해제를 함께 요청합니다.</li>
<li>카카오로 로그인했다면, 탈퇴할 때 앱이 카카오 연결 끊기를 함께 요청합니다.</li>
<li>구글 연결은 앱이 끊지 않습니다. Google 계정 › 보안 › 타사 앱 및 서비스와의 연결에서 직접 끊을 수 있습니다.</li>
<li>연결 해제가 실패했을 때도 직접 끊을 수 있습니다(카카오: 카카오톡 설정 › 카카오계정 › 계정 이용 › 외부 서비스 · 애플: iPhone 설정 › Apple 계정(내 이름) › 로그인 및 보안 › Apple로 로그인).</li>
</ul>
<p><strong>골드와 일기</strong><br />
골드 회원권과 구독은 라운지 계정과 따로입니다. 탈퇴해도 지워지거나 해지되지 않습니다. 구독 해지는 Google Play·App Store의 구독 관리에서 해 주세요. 폰의 일기는 라운지 계정과 상관없이 그대로입니다.</p>
<hr />
<h2>13. 개인정보의 파기 절차 및 방법</h2>
<p>① 폰에 저장된 정보는 앱을 지우면 폰에서 지워집니다. 회사는 이에 관여하지 않습니다.</p>
<p>② 회사 서버의 정보는 제3항의 보유 기간이 지나거나 목적을 다하면 지체 없이 지웁니다.</p>
<ul>
<li>라운지 정보는 10분마다 도는 정리 작업이 보유 기간이 지난 것을 지웁니다. 만료 표시(TTL)와 저장소 수명 규칙이 한 번 더 지웁니다.</li>
<li>사진은 그 자리 삭제, 정리 작업, 저장소 수명 규칙으로 세 번 확인해 지웁니다.</li>
<li>문의 메일은 제3항의 기간이 지나면 5일 안에 메일함과 휴지통에서 지웁니다.</li>
</ul>
<p>③ 전자 파일 형태의 정보는 되살릴 수 없는 방법으로 지웁니다. 라운지 사진 저장소는 지운 파일을 따로 보관하는 기능(소프트 삭제)을 쓰지 않습니다.</p>
<p>④ 라운지 서버는 따로 백업을 만들지 않습니다. 다만 데이터베이스 기능상, 지운 정보가 최대 1시간 동안 시스템 안에 이전 상태로 남을 수 있습니다.</p>
<p>⑤ 탈퇴할 때의 파기는 제12항을 따릅니다.</p>
<p>⑥ 법령에 따라 보존해야 하는 정보는 다른 정보와 분리해 저장하고, 그 기간이 지나면 지웁니다. 지금 법령에 따라 따로 보존하는 정보와 그 근거·기간은 제3항 끝의 「법령에 따라 따로 보존하는 정보」에 적었습니다.</p>
<hr />
<h2>14. 개인정보의 안전성 확보 조치</h2>
<p>① <strong>필요한 것만 서버에 둡니다.</strong> 일기는 폰 안에만 있습니다. 라운지에는 이용자가 들고 간 그날의 잔 하나만 올라가고, 라벨·스토리·사진은 그것을 볼 친구를 고른 경우에만 올라갑니다. 칵테일 주문은 직접 남긴 경우에만 올라갑니다. 감정을 누른 시각은 보내지 않습니다. 라운지 서버 기록·라운지 알림·이용 통계에는 감정의 종류를 넣지 않습니다.</p>
<p>② <strong>짧게 보관합니다.</strong> 라운지의 잔과 내용은 처음 들어간 때부터 24시간이 지나면 지웁니다. 칵테일 주문은 주문한 때부터 24시간이 지나면 다른 사람에게 보이지 않습니다. 신고된 내용과 Cheers 기록, 칵테일 주문은 제3항의 기간만큼 남습니다.</p>
<p>③ <strong>사진의 위치 정보를 지웁니다.</strong> 서버가 사진을 다시 만들어 위치 정보 등 부가 정보 없이 저장하고, 원본은 저장하지 않습니다. 사진은 공개 주소 없이, 볼 자격이 있는지 매번 확인한 뒤에만 전달합니다.</p>
<p>④ <strong>본인 것만 읽게 합니다.</strong> 데이터베이스는 이용자가 자기 정보만 읽을 수 있게 하고, 쓰기는 서버만 합니다. 신고·이용 정지 기록은 이용자 앱이 읽을 수 없습니다.</p>
<p>⑤ <strong>친구의 내용을 폰에 남기지 않습니다.</strong> 친구에게서 받은 스토리·사진은 화면에 띄울 때만 메모리에서 쓰고, 폰 저장소나 캐시에 남기지 않습니다. Android에서는 사진 크게 보기 화면의 캡처를 막습니다.</p>
<p>⑥ <strong>암호화 통신을 씁니다.</strong> 앱과 서버가 주고받는 모든 정보는 암호화된 통신(HTTPS)으로 보냅니다.</p>
<p>⑦ <strong>기록을 최소로 남깁니다.</strong> 라운지 서버 기록에는 이름·감정·글·알림 토큰·카카오 회원번호를 남기지 않습니다. 오류 진단과 결제 확인 기록(제2항 나·다)에는 닉네임이 함께 남으며 30일 뒤 지워집니다. 로그인 서비스의 토큰은 서버에 저장하지 않습니다.</p>
<p>⑧ <strong>열람을 제한합니다.</strong> 회사는 라운지에 올라온 스토리와 사진을 서비스 운영 목적으로 열람하지 않으며, 신고 처리에 필요한 경우에 한해 신고된 내용만 확인합니다. 칵테일 주문은 모든 라운지 이용자가 보는 글이라, 올라오면 운영자가 글을 확인합니다.</p>
<p>⑨ <strong>접근 권한을 관리합니다.</strong> 개인정보를 처리하는 시스템의 접근 권한을 업무에 꼭 필요한 최소 인원에게만 줍니다.</p>
<p>⑩ <strong>관리 계획을 세워 지킵니다.</strong> 개인정보 보호를 위한 내부 관리계획을 세워 시행하고, 해마다 한 번 이상 지키고 있는지 점검합니다. 개인정보를 다루는 컴퓨터와 휴대폰은 저장 공간 전체를 암호화하고, 보안 업데이트를 바로 적용합니다.</p>
<hr />
<h2>15. 자동 수집 장치의 설치·운영 및 거부</h2>
<p>① 모지또 앱은 쿠키를 쓰지 않습니다. 광고를 하지 않으며, 광고식별자를 모으지 않습니다. (Android 앱은 통계 도구의 광고식별자 수집을 꺼 두었고, iOS 앱은 광고식별자를 쓰지 않는 통계 도구를 씁니다.) 웹사이트 mojitto.bar 도 쿠키와 분석 도구를 쓰지 않으며, 회사는 웹사이트 방문 기록을 따로 모으지 않습니다(칵테일 선물·초대장·주문서 링크를 열 때는 그 내용을 보여 주려고 회사 서버에 요청하며, 이때 서버 접속 기록(제2항 사)이 남습니다). 다만 웹사이트는 GitHub Pages(GitHub)가 띄우고 글꼴은 jsDelivr 에서 불러옵니다. 그래서 웹사이트를 열면 브라우저가 보내는 IP 주소 등 접속 정보가 두 서비스에 전달됩니다. 이 정보는 각 서비스가 보안이나 통계를 위해 자기 개인정보처리방침에 따라 처리하며, 회사는 이 정보를 받거나 보지 않습니다.</p>
<p>② 회사는 서비스 이용 통계와 오류 수집을 위해 Google Firebase의 도구를 앱에 넣어 둡니다. 모으는 항목은 제2항 라와 같습니다.</p>
<p>③ 앱이 회사 서버와 통신하면(칵테일 선물·초대장·주문서 링크를 웹으로 여는 것 포함) 서버 접속 기록(제2항 사)이 자동으로 남습니다. 서버를 운영하는 데 꼭 필요해 거부할 수 없습니다. Android 앱은 라운지를 쓰지 않아도 오류 진단 기록을 보내거나 골드 결제를 확인할 때 이 기록이 남습니다.</p>
<p>④ 통계 수집을 원하지 않는 경우: 제11항 ⑤를 보세요.</p>
<p>⑤ 회사는 이용자의 행태 정보를 맞춤형 광고에 쓰지 않으며, 다른 회사가 맞춤형 광고 목적으로 모으게 하지 않습니다. (통계 도구의 Google 신호 기능과, Google이 통계 정보를 자기 제품 개선이나 업계 비교에 쓰게 하는 데이터 공유 설정을 모두 꺼 두었습니다.)</p>
<hr />
<h2>16. 개인정보 보호책임자 및 열람 청구 접수·처리 부서</h2>
<p>① 회사는 개인정보 처리 업무를 총괄하고, 개인정보와 관련한 불만 처리와 피해 구제를 위해 아래와 같이 개인정보 보호책임자를 둡니다.</p>
<p>▶ 개인정보 보호책임자</p>
<ul>
<li>성명: 이준우(대표자)</li>
<li>연락처: <a href="mailto:mojitto.bar@gmail.com">mojitto.bar@gmail.com</a> · 010-5663-1891</li>
</ul>
<p>▶ 열람 청구를 받고 처리하는 곳</p>
<ul>
<li>개인정보 보호책임자 · <a href="mailto:mojitto.bar@gmail.com">mojitto.bar@gmail.com</a></li>
</ul>
<p>② 이용자는 개인정보 보호와 관련한 문의, 불만, 피해 구제, 라운지 계정 삭제를 위 연락처로 요청할 수 있습니다. 회사는 지체 없이 답하고 처리합니다.</p>
<hr />
<h2>17. 권익침해 구제 방법</h2>
<p>이용자는 개인정보 침해에 대한 구제를 받기 위해 아래 기관에 분쟁 해결이나 상담을 신청할 수 있습니다.</p>
<ul>
<li>개인정보 침해신고센터: (국번 없이) 118 / privacy.kisa.or.kr</li>
<li>개인정보 분쟁조정위원회: 1833-6972 / kopico.go.kr</li>
<li>대검찰청 사이버수사과: (국번 없이) 1301 / spo.go.kr</li>
<li>경찰청 사이버수사국: (국번 없이) 182 / ecrm.police.go.kr</li>
</ul>
<hr />
<h2>18. 그 밖의 사항</h2>
<ul>
<li>회사는 가명정보를 처리하지 않습니다.</li>
<li>회사는 수집 목적과 합리적으로 관련된 범위의 추가 이용·제공을 하지 않습니다.</li>
<li>회사는 국내대리인 지정 대상(국내에 주소나 영업소가 없는 사업자)에 해당하지 않습니다.</li>
</ul>
<hr />
<h2>19. 개인정보처리방침의 변경</h2>
<p>① 이 방침은 시행일부터 적용됩니다. 내용을 더하거나 빼거나 고칠 때는 시행 7일 전부터 앱이나 웹사이트로 알립니다. 다음 변경은 시행 30일 전부터 알립니다.</p>
<ol>
<li value="1">이미 모은 개인정보를 새 목적에 쓰거나, 다른 사람(제3자)에게 새로 주거나, 새로 국외로 옮기는 변경</li>
<li value="2">개인정보를 더 오래 보관하는 변경</li>
<li value="3">이용자가 새 기능을 따로 켜지 않아도 새로 모으게 되는 항목이 생기는 변경</li>
<li value="4">이용자의 권리를 줄이는 변경</li>
</ol>
<p>날수는 알린 날과 시행일을 빼고 셉니다. 라운지 계정이 있는 이용자에게는 앱 안 안내 등으로 따로 알립니다.</p>
<p>② 바뀐 내용은 바뀌기 전과 후를 비교해 공개합니다. → <a href="https://mojitto.bar/privacy/changes-2027-01-08/">https://mojitto.bar/privacy/changes-2027-01-08/</a> (2026년 12월 29일 개정의 비교 → <a href="https://mojitto.bar/privacy/changes-2026-12-29/">https://mojitto.bar/privacy/changes-2026-12-29/</a> · 2026년 12월 17일 개정의 비교 → <a href="https://mojitto.bar/privacy/changes-2026-12-17/">https://mojitto.bar/privacy/changes-2026-12-17/</a> · 2026년 11월 22일 개정의 비교 → <a href="https://mojitto.bar/privacy/changes-2026-11-22/">https://mojitto.bar/privacy/changes-2026-11-22/</a> · 2026년 11월 14일 개정의 비교 → <a href="https://mojitto.bar/privacy/changes-2026-11-14/">https://mojitto.bar/privacy/changes-2026-11-14/</a>)</p>
<p>③ 이전의 개인정보처리방침</p>
<ul>
<li>2026년 12월 29일 ~ 2027년 1월 7일 → <a href="https://mojitto.bar/privacy/2026-12-29/">https://mojitto.bar/privacy/2026-12-29/</a></li>
<li>2026년 12월 17일 ~ 2026년 12월 28일 → <a href="https://mojitto.bar/privacy/2026-12-17/">https://mojitto.bar/privacy/2026-12-17/</a></li>
<li>2026년 11월 22일 ~ 2026년 12월 16일 → <a href="https://mojitto.bar/privacy/2026-11-22/">https://mojitto.bar/privacy/2026-11-22/</a></li>
<li>2026년 11월 14일 ~ 2026년 11월 21일 → <a href="https://mojitto.bar/privacy/2026-11-14/">https://mojitto.bar/privacy/2026-11-14/</a></li>
<li>2026년 7월 16일 ~ 2026년 11월 13일 → <a href="https://mojitto.bar/privacy/2026-07-16/">https://mojitto.bar/privacy/2026-07-16/</a></li>
<li>2020년 12월 8일 ~ 2026년 7월 15일 → <a href="https://mojitto.bar/privacy/2020-12-08/">https://mojitto.bar/privacy/2020-12-08/</a></li>
</ul>
<p>④ 이번 개정(2027년 1월 8일 시행)은 주문서 링크 항목을 더한 것으로, ①에 따라 2026년 12월 31일에 알렸습니다.</p>
`,Wo=`<h1>Mojitto Privacy Policy</h1>
<p>Tapas (타파스) ("we", "us", or the "Company") sets out this Privacy Policy under the Personal Information Protection Act of the Republic of Korea, to protect your personal information and to handle any concerns about it quickly.</p>
<p>This policy applies to the Mojitto app (Android and iOS) and to the website mojitto.bar. On the stores we appear as "Tapas Maker" (Google Play) and "Junwoo Lee" (App Store, our representative).</p>
<p>This policy takes effect on January 8, 2027. (Announced on December 31, 2026)</p>
<p>If there is any difference between this English version and the Korean version, the Korean version prevails.</p>
<h2>At a glance</h2>
<ul>
<li><strong>Your diary stays on your phone.</strong> Unless you choose to show it to friends in the Lounge, your diary titles, entries and photos are not sent to our servers. The times you tapped emotions and your past records are not sent either.</li>
<li><strong>If you use the Cocktail Lounge, some things go to our servers.</strong> The Lounge is a feature you use by signing in with Kakao, Google or Apple. The cocktail and emotions of the day you bring into the Lounge, plus any labels, story and photos you choose to show to friends you pick, go to our servers in Seoul, Republic of Korea. <strong>We delete them 24 hours after you first enter the Lounge with that drink.</strong> However, reported content is kept for up to 90 days so we can review the report. Your Cheers history with a friend (both cocktails and the dates, and the comments you left each other) is kept until you are no longer friends. Your Lounge account (name and friend list) is kept until you delete it.</li>
<li><strong>Cocktail gifts are deleted after 30 days.</strong> When you send a friend a cocktail by link, the name, Mojitto outfit, cocktail and short message in the gift are kept on our servers in Seoul, Republic of Korea for 30 days and then deleted. We don't store who sent it. Anyone who has the link can see the gift.</li>
<li><strong>Cocktail orders can be seen by Lounge users who aren't your friends.</strong> When you order a cocktail in the Lounge, your Lounge name, the emotions you picked and the text you wrote are shown to everyone signed in to the Lounge. When you make a cocktail for someone, your Lounge name, the cocktail and your short message are shown. If you make an order link and send it, anyone who has the link can see your Lounge name, the emotions you picked and the text you wrote without signing in (until 24 hours after the order was placed). <strong>Other people stop seeing them 24 hours after the order was placed.</strong> After that, only the person who ordered can see the order under 'My orders', together with the cocktails and short messages they received, and we keep it until they delete the order or their account. You can delete your order at any time. Nothing is taken from your diary entries or emotions.</li>
<li><strong>You can delete your Lounge account in the app at any time.</strong> If you can't use the app, you can ask us by email by following <a href="https://mojitto.bar/delete-account/">https://mojitto.bar/delete-account/</a>.</li>
<li><strong>Usage statistics and crash information go to Google Firebase. From app version 2.0, you can turn each of them off in More › App Information › Usage Stats · Crash Info</strong> (versions before 2.0 have no setting to turn them off). They never include your diary entries or photos, but the statistics do include summary values such as the type of cocktail you got that day and how many emotions you tapped. We don't show ads and we don't collect advertising IDs.</li>
<li>The Lounge is only for people <strong>aged 14 or older</strong>.</li>
</ul>
<p>This summary is here to help you understand the policy. The full text below is what applies.</p>
<hr />
<h2>1. Why we process personal information</h2>
<p>We process personal information only for the purposes below. If a purpose changes, we will tell you in advance and follow the steps the law requires.</p>
<ol>
<li value="1"><strong>Diagnosing app errors and answering your questions</strong><br />
To find the cause when the app has an error, and to answer your questions (for example about payments).</li>
<li value="2"><strong>Checking and restoring Gold (subscription and lifetime membership)</strong><br />
To check that a payment is valid, and to restore Gold when you change phones or reinstall the app.</li>
<li value="3"><strong>Usage statistics</strong><br />
To learn which features are used and how often, how stable the app is, and where Gold purchases get stuck, so we can fix and improve the service. Your diary entries and photos are never part of these statistics. We don't use this for ads or for other companies' purposes.</li>
<li value="4"><strong>Backup (only if you turn it on)</strong><br />
To keep your records in your own cloud storage.</li>
<li value="5"><strong>Providing the Cocktail Lounge</strong><br />
To create your Lounge account and confirm your sign-in; to connect you with friends; to deliver the day's drink, emotions, labels and story to the friends you choose; to detect and record Cheers; to deliver comments to a friend you had Cheers with; to show cocktail orders and the cocktails made for them to Lounge users (order text is translated into the app's languages); to show past orders again to the person who placed them; and to send Lounge notifications.</li>
<li value="6"><strong>Keeping the Lounge safe</strong><br />
To handle reports and blocks, have an operator check cocktail orders and delete inappropriate ones, prevent misuse (including checking that a request to create a cocktail gift comes from the Mojitto app), and suspend Lounge use when necessary; and to fix server problems and keep our servers secure.</li>
<li value="7"><strong>Confirming you are 14 or older</strong><br />
The Lounge is only for people aged 14 or older, so we confirm this.</li>
<li value="8"><strong>Delivering cocktail gifts</strong><br />
To show a cocktail gift you created to the people who receive its link.</li>
</ol>
<p>We process only the minimum information needed for these purposes.</p>
<hr />
<h2>2. What personal information we process</h2>
<h3>A. Information stored on your phone</h3>
<p>Diary titles, entries and attached photos; emotion records and the times you tapped them; cocktail results; labels; your nickname; reminder times (the hour is sent as usage statistics — Section 2-D); your screen-lock passcode; your biometric-unlock setting; unfinished stories (drafts); app settings.</p>
<ul>
<li>This information stays in your phone's storage. <strong>Except for the cases described in B to F below</strong>, it is never sent to our servers.</li>
<li>Stories, photos and label names from days you did not bring into the Lounge, past records, reports and search terms are not sent to our servers. However, each time you SHAKE-IT, the values below are sent to Google Firebase as usage statistics (Section 2-D), on both Android and iOS (from app version 2.0, they are not sent if you turn off usage statistics).
<ul>
<li>the type of cocktail you got</li>
<li>your emotion count and share of positive emotions (as ranges, not exact numbers; which emotions you tapped is never sent)</li>
<li>whether labels are attached, the number of labels (that day's total and the most attached at once), and the range of how many labels you own</li>
<li>whether a photo is attached</li>
<li>whether the record is for today, or how many days back it is</li>
<li>the hour you shook it (hour only)</li>
<li>whether reminders are on, and the reminder hour (hour only)</li>
<li>(Android) whether you use Google Drive backup</li>
</ul></li>
<li>When you unlock the app with Face ID, Touch ID or fingerprint, your phone's system does the check. The app only learns whether it succeeded. It never receives your face or fingerprint data.</li>
<li>Home-screen and lock-screen widgets only read records on your phone to draw their pictures. They don't connect to the internet.</li>
</ul>
<h3>B. Sent to our servers to diagnose errors and answer questions (Android)</h3>
<p>Nickname, device identifier, error messages and where the error happened, app version, OS version, and the order number if the error is about a payment.</p>
<ul>
<li>If restoring a backup is rejected, we send only the reason and the date. We don't send diary content. (If a record sent by an old version of the app contains diary content, our server removes it and keeps only the date before saving.)</li>
<li>The Android app also sends errors that happen while a reminder goes off or auto-backup runs, even when you haven't opened the app.</li>
<li>The device identifier is an irreversibly transformed version of your Android device's ID (ANDROID_ID). When you delete the app, the value saved on your phone is removed, but <strong>the same value is created again if you reinstall the app</strong>. It changes if you factory-reset your phone. This value may also be used for the crash information in D.</li>
<li>The iOS app does not send this information. However, the iOS app also sends the crash information in D (such as records of the app closing unexpectedly) to Google Firebase.</li>
</ul>
<h3>C. Sent to our servers to check Gold payments (Android)</h3>
<p>Nickname, a purchase token used to confirm the payment, and the product type (subscription or lifetime membership).</p>
<ul>
<li>The iOS app checks payments on your phone. It does not send payment information to our servers.</li>
</ul>
<h3>D. Usage statistics and crash information (collected automatically, Android and iOS — from app version 2.0 you can turn them off)</h3>
<p>We use Google Firebase's analytics tool (Google Analytics for Firebase) and crash-reporting tool (Firebase Crashlytics). What you can turn off from app version 2.0 is usage statistics and crash information. The basic sending for remote settings below can't be turned off (Section 7).</p>
<ul>
<li><strong>App usage</strong>: which features you use; the time of day you write records; whether reminders and backup are on, and the reminder hour (hour only); which cocktail you got; the ranges of your emotion count and share of positive emotions (never the types of emotions); the number of labels and the range of how many labels you own; whether a photo is attached; Lounge steps and their results, including viewing, placing and fulfilling cocktail orders (never names, text, label names or search terms); how often you open, create and send cocktail gifts, the mood you picked, whether you picked the cocktail yourself, whether you wrote a message, and the kind of app you sent it with (never names, messages or links); screens you visit (Android); backup and restore results (success or failure type, and ranges of duration, file size and record count); whether reminders went off and how late they were; and whether you received Lounge notifications. The Android app sends usage statistics even when you haven't opened the app. It sends the results when a reminder goes off, when auto-backup runs, and when a Lounge notification arrives. When a reminder goes off, it also sends the exact-alarm permission and battery-saving status at that moment. When the app starts without a screen, for example after your phone restarts, the app is updated or the time settings change, it records your app settings and the exact-alarm permission again. These values may also be sent when you haven't opened the app.</li>
<li><strong>App settings</strong>: whether you are a Gold member, your cocktail color setting, whether auto-backup is on, whether you use labels, how often you SHAKE-IT (in levels only), garnishes you own and wear, and similar settings.</li>
<li><strong>Device information</strong>: device model, OS version, language, time zone, an app installation ID (app instance ID); on Android, the exact-alarm permission and the app's battery-saving status (standby bucket and background restriction); and on iOS app versions before 2.0, the identifier for vendor (IDFV — the iOS app doesn't send it from version 2.0).</li>
<li><strong>Approximate location</strong>: country and city estimated from your IP address. We don't collect precise location.</li>
<li><strong>Crash information</strong>: device model, OS, memory and storage status, an installation ID, app activity just before the crash, and, in some Android reports, the device identifier in B. The crash-reporting tool also sends the following even when the app hasn't crashed:
<ul>
<li>a session record each time you open the app (start time, installation ID, app and device information — used to count the share of use without crashes; Android and iOS)</li>
<li>from iOS app version 2.0: when a backup or restore fails, a code for the type of failure (never diary content or file names)</li>
</ul></li>
<li><strong>Remote settings</strong>: When the app starts, it fetches feature on/off values and the minimum supported version from Google Firebase. When it does, your installation ID and its authentication token, app information (app version, build number and package name), and device information (OS version, language, the country set on your device, and time zone) are sent. Because the values are fetched over the internet, your IP address is also sent to Google. Sending the installation ID and its authentication token, app and device information, and IP address is needed for the app to work and can't be turned off (Section 7). While usage statistics are being sent (that is, if you haven't turned off usage statistics), the time you first opened the app and the "App settings" above (such as whether you are a Gold member) are also sent.</li>
</ul>
<p>We don't show ads and we don't collect advertising IDs. We don't track you across other companies' apps or websites.</p>
<h3>E. If you turn on backup</h3>
<ul>
<li><strong>Android — Google Drive backup</strong>: A backup file containing your full diary and attached photos is saved to an app-only area of <strong>your own Google Drive</strong>. Only the Mojitto app can use that area, and <strong>we can't see it either</strong>. The Google account address you connect is stored only on your phone.</li>
<li><strong>iOS — iCloud auto-backup</strong>: Off by default. If you turn it on, a backup file containing your full diary and photos is kept in an app-only area of <strong>your own iCloud Drive</strong>, and only the most recent one is kept. It doesn't appear in the Files app, and <strong>we can't see it either</strong>.</li>
<li><strong>Backup to a file</strong>: You save a backup file to a place you choose (another app, Files and so on). It doesn't go through our servers.</li>
<li>Your iPhone's iCloud device backup may also include your Mojitto diary. Apple handles that backup; the app does not send it.</li>
</ul>
<h3>F. If you use the Cocktail Lounge (signed-in users only)</h3>
<p>The Lounge is only available after you sign in. If you don't sign in, the Lounge sends nothing to our servers (for cocktail gifts, which work without signing in, see K below; for making a cocktail through an order link without signing in, see 8) below). Lounge information is stored on servers in <strong>Seoul, Republic of Korea</strong> (for sign-in records and notifications, see Section 7).</p>
<p><strong>1) Lounge account</strong></p>
<ul>
<li>The identifier of your sign-in service: your Kakao member number, Google user ID or Apple user ID, whichever you used (see H below)</li>
<li>If you sign in with Google: your Google account's email address, name and profile photo URL (stored in Google Firebase's sign-in records; not copied to the Lounge database)</li>
<li>Your internal Lounge ID, your Lounge name (the same as your app nickname), your invite code, and your invitation links (from app version 2.4 — when the link was made, the garnish you were wearing, the cocktail you were holding, and the app language)</li>
<li>When you signed up, and the last day you used the app (recorded once a day when you open the app while signed in)</li>
<li>When you confirmed you are 14 or older (we don't ask for your date of birth)</li>
<li>When you agreed to the Terms of Use and confirmed you had read this Privacy Policy, and which version (for this version, 2027-01-08)</li>
<li>Your Lounge notification settings</li>
</ul>
<p>If you change your app nickname while signed in, your Lounge name changes too, including the copies your friends have. (Names already saved in block lists and reports stay as they were at that time.)</p>
<p><strong>2) The drink you bring into the Lounge for the day</strong></p>
<ul>
<li>The day's cocktail, the time you shook it, the diary date, the glass shape and color, and the garnish you're wearing</li>
<li>The types and counts of the day's emotions</li>
<li>The sharing range you chose for each friend</li>
<li><strong>We never send the times you tapped emotions.</strong></li>
</ul>
<p>When you enter the Lounge, the types and counts of the day's emotions are stored on our servers. A friend sees them only after you Cheers with that friend, and only if you chose to show "Emotions" or more to that friend.</p>
<p><strong>3) Labels, story and photos — only if you choose a friend to see them</strong></p>
<ul>
<li>Label names and counts, and the emotions you attached the labels to: only if you choose at least one friend to see "Labels" or more</li>
<li>Story title, text and photos: only if you choose at least one friend to see "Story"</li>
<li>Only the record for that day, written on the phone you entered the Lounge with, is sent. If no friend is left to see it, we delete it right away.</li>
<li><strong>Photos</strong>: before saving, our server makes a new copy (shrinking it if its long side is over 1280 pixels) and <strong>saves only a copy with location and other embedded data (EXIF) removed</strong>. We don't keep the original.</li>
</ul>
<p><strong>4) Friends, Cheers and blocks</strong></p>
<ul>
<li>Friend list: your friend's Lounge name, the date you became friends, the sharing range you chose for that friend, and your Cheers count</li>
<li>Friend requests: the sender's Lounge name, when it was sent, and the garnish the sender was wearing</li>
<li>Cheers history: when two drinks first clinked, both people's cocktails and diary dates, and the glass shapes and colors. <strong>It contains no emotions.</strong> Note that the cocktail itself is chosen from that day's emotions.</li>
<li>Cheers comments (from app 2.1): the words (up to 200 characters) and the cocktail you send to a friend you had Cheers with, and the times the comment was left and edited. They are stored in the Cheers history of both the writer and the friend who receives them.</li>
<li>Cheers check record: when the Cheers happened and when each drink was shaken (used only to check Cheers; deleted 24 hours after the last Cheers)</li>
<li>Block list: the blocked person's Lounge name (at the time of blocking), when you blocked them, whether they were a friend, whether you blocked them through a report, and the sharing range you had chosen for them just before</li>
</ul>
<p><strong>5) Reports and suspensions</strong></p>
<ul>
<li>Report record: the internal Lounge IDs of the reporter and the reported person, the reported person's name at the time, the reason (chosen from a fixed list — there is no free-text box), and when it was reported</li>
<li>Report evidence: a copy of what the reporter could see of the other person at the moment of the report, based on the sharing range and Cheers (label names, the full story title and text, and photos), plus the cocktail and diary date, and the Cheers comments the reported person left for the reporter (up to the latest 50) and, for a report made in cocktail orders, the text of the reported order or the reported cocktail and short message. Emotions are not included in report evidence.</li>
<li>Suspension record: the number of reports, whether Lounge use is suspended and when, and an operator's note</li>
</ul>
<p><strong>6) Notifications</strong></p>
<ul>
<li>Your phone's push notification token, phone type (Android or iOS), and when it was registered — up to 10 phones per person</li>
<li>Notification log: who sent which kind of notification to whom and when (to limit how many notifications are sent per day)</li>
</ul>
<p>The push token is created and registered only after you sign in to the Lounge.</p>
<p><strong>7) Preventing misuse</strong></p>
<ul>
<li>The number of requests per feature, per day (to block excessive requests)</li>
</ul>
<p><strong>8) Cocktail orders</strong></p>
<ul>
<li>Orders: the types and counts of the emotions you picked for the order, the text you wrote (20–200 characters) and its translations (the app's five languages), and when you ordered</li>
<li>Cocktails made for an order: the cocktail, a short message (up to 200 characters — left out if you write none), the garnish you were wearing, and when it was made</li>
<li>Who ordered and who made the cocktail is stored by internal Lounge ID. Only the Lounge name is shown on screen.</li>
<li><strong>Order links</strong>: When you make an order link, the link (a random string), the Mojitto outfit (garnish) you were wearing when you made it and the app language are stored with the order. The link stops opening 24 hours after the order was placed.</li>
<li><strong>Cocktails made through an order link</strong>: People who make a cocktail through an order link don't sign in. We store the name they type, the cocktail they pick and their short message, and show them only to the person who ordered. They are kept until the person who ordered deletes them or their account, and if one is reported, our operator checks the name and the short message. The name is up to 20 characters and the short message up to 200. To prevent too many requests, we count requests per scrambled value of the connecting IP address (per hour and per day). The order page doesn't use cookies or analytics tools; so that one browser can make only one cocktail, it stores a random value and the cocktail made in the browser.</li>
<li><strong>Translation</strong>: So that people who use other languages can read it, order text is translated with Google's translation service. We send only the text, never your name. Short messages are not translated.</li>
<li><strong>Operator check</strong>: When an order is placed or its text is changed, the text, its Korean translation and the order number are sent to our operator's Telegram so the operator can check it. The same goes for reported orders and reported short messages. Lounge names and emotions are not sent. However, when a cocktail made through an order link is reported, the name its maker typed is sent together with the short message.</li>
</ul>
<p>The emotions and text of an order are ones you pick and write on the spot. Nothing is taken from the emotions or text in your diary.</p>
<h3>G. Server access logs (created automatically)</h3>
<p>When the app communicates with our servers (the Lounge, and the servers in B and C), and when a cocktail gift link, invitation link or order link is opened in a web browser, the following is recorded automatically:</p>
<p>IP address, app and device information (user agent — on iOS this includes the app build number and OS version), time of the request, the name of the function called, app type and version (in error-diagnosis logs), and your internal Lounge ID (for the Lounge).</p>
<ul>
<li>Lounge server logs don't record names, emotions, text, push tokens or Kakao member numbers. Error-diagnosis and payment-check logs (B and C above) include your nickname and are deleted after 30 days. Lounge server access logs are kept for 3 months as required by law, then deleted (Section 3).</li>
</ul>
<h3>H. Information we receive from others (sign-in services)</h3>
<p>When you sign in to the Lounge, we receive the following from the sign-in service you choose:</p>
<div class="table-wrap"><table class="cols-3">
<thead><tr><th>Sign-in service</th><th>What we receive</th><th>What we don't receive</th></tr></thead>
<tbody>
<tr><td>Kakao (Kakao Corp.)</td><td>Kakao member number</td><td>Nickname, profile photo, email address (our server uses only the member number and does not save anything else)</td></tr>
<tr><td>Google (Google LLC)</td><td>Google user ID, email address, name, profile photo URL</td><td>—</td></tr>
<tr><td>Apple (Apple Inc.)</td><td>Apple user ID</td><td>Name, email address (we don't request them)</td></tr>
</tbody>
</table></div>
<ul>
<li>We store the Kakao member number in a transformed form rather than as is, but we treat this as processing the member number.</li>
<li>When you sign in with Kakao, the Kakao app or SDK may send device information needed for sign-in (app and OS versions, device model and so on) to Kakao. Kakao's privacy policy applies to that.</li>
</ul>
<h3>I. Legal basis</h3>
<p>Under Article 22(3) of the Personal Information Protection Act, we list separately the information we process without consent and the legal basis for it.</p>
<div class="table-wrap"><table class="cols-3">
<thead><tr><th>Purpose</th><th>Legal basis</th><th>Items</th></tr></thead>
<tbody>
<tr><td>Lounge account and sign-in, friends, delivering drinks, emotions, labels, stories and photos to the friends you choose, Cheers, cocktail orders, Lounge notifications</td><td>Article 15(1)(4) (performing a contract — the Lounge contract formed when you agree to the Terms of Use on the sign-in screen)</td><td>2-F 1)–4), 6), 8); 2-H</td></tr>
<tr><td>Handling reports and blocks, suspensions, operator checks of cocktail orders, preventing misuse</td><td>Article 15(1)(4) (performing a contract). Report records and report evidence kept after an account is deleted (up to 90 days) are processed under Article 15(1)(6) (legitimate interest — reviewing reports and preventing misuse by the same person)</td><td>2-F 5), 7), 8)</td></tr>
<tr><td>Server security</td><td>Article 15(1)(6) (legitimate interest — only to the extent needed to protect our servers from attacks and misuse)</td><td>2-G</td></tr>
<tr><td>Keeping records as required by law (Gold payment and dispute records, Lounge server access logs)</td><td>Article 15(1)(2) (legal obligation — Article 6 of the Act on the Consumer Protection in Electronic Commerce, Etc., and Article 15-2 of the Protection of Communications Secrets Act)</td><td>"Information kept separately because the law requires it" at the end of Section 3</td></tr>
<tr><td>Diagnosing errors and answering questions</td><td>Article 15(1)(4)</td><td>2-B</td></tr>
<tr><td>Checking and restoring Gold payments</td><td>Article 15(1)(4)</td><td>2-C</td></tr>
<tr><td>Crash information, remote settings</td><td>Article 15(1)(4) (performing a contract — needed to find and fix errors so the app works properly, and to receive feature on/off values and the minimum supported version)</td><td>2-D crash information; remote settings (except the time you first opened the app and your app settings)</td></tr>
<tr><td>Usage statistics (Section 1-3)</td><td>Article 15(1)(6) (legitimate interest — processed only to the extent needed to fix and improve the service. We never include diary text, photos or names; counts and shares are grouped into ranges; and we don't use them for ads. If you don't want this, you can refuse as described in Section 11-5)</td><td>2-D app usage, app settings, device information and approximate location; and the time you first opened the app and your app settings, sent along when remote settings are fetched</td></tr>
<tr><td>Backup</td><td>Kept in your own storage when you turn it on — Article 15(1)(4)</td><td>2-E</td></tr>
<tr><td>Handling questions, reports and requests you email us</td><td>Article 15(1)(4) (acting on your request). If someone who is not a user tells us about an infringement of their rights, Article 15(1)(6)</td><td>2-J</td></tr>
<tr><td>Creating and delivering cocktail gifts</td><td>Article 15(1)(4) (acting on your request — needed to create the gift you asked for by tapping "Send gift" and show it to the people who receive its link)</td><td>2-K</td></tr>
<tr><td>Making a cocktail through an order link</td><td>Article 15(1)(4) (acting on your request — needed to show the cocktail, name and short message you asked us to send by tapping "Make a cocktail" to the person who ordered)</td><td>2-F 8)</td></tr>
<tr><td>App check and misuse prevention for cocktail gifts</td><td>Article 15(1)(6) (legitimate interest — only to the extent needed to protect our servers from flooding and misuse)</td><td>2-K</td></tr>
</tbody>
</table></div>
<ul>
<li><strong>Turning off usage statistics</strong>: From app version 2.0, you can turn off usage statistics in More › App Information › Usage Stats · Crash Info. When you turn them off, the app stops collecting statistics and deletes this phone's statistics ID and user properties, replacing the ID with a new one. As a result, information already sent is no longer linked to this phone. Information already sent isn't deleted right away; it is deleted when the periods in Section 3 end. You can still use every feature of the app when they are off. All versions before 2.0 have no setting in the app to turn them off. Section 11-5 explains the options in more detail.</li>
</ul>
<h3>J. If you email us</h3>
<p>Your email address and what you write (such as your Lounge name, how you signed in, your Google email address, details of a report or objection, and, if a legal guardian asks for deletion, the minimum material needed to confirm guardianship — we don't accept resident registration numbers)</p>
<ul>
<li>We use this only to handle and answer your question, report or request.</li>
<li>How long we keep it is set out in Section 3. Complaints and disputes about Gold payments, refunds or use are kept for 3 years as required by law.</li>
</ul>
<h3>K. If you send or receive a cocktail gift (from app version 2.4 · works without signing in)</h3>
<p>A cocktail gift lets you send a friend a cocktail by link. You can use it without signing in to the Lounge. The information below is sent to our servers in <strong>Seoul, Republic of Korea</strong> only when you tap "Send gift".</p>
<ul>
<li><strong>What a gift contains</strong>: the mood you picked (one of six), the cocktail, the sender's name (your app nickname — left out if you have none), the Mojitto outfit (garnish) you were wearing, a short message (up to 200 characters — left out if you write none), the app language, and the time it was created</li>
<li><strong>We don't store who sent it.</strong> A gift is not linked to a Lounge account or to your phone. So a gift you sent can't be taken back or edited in the app, and it is deleted 30 days after it was created. If you want it deleted sooner, email <a href="mailto:mojitto.bar@gmail.com">mojitto.bar@gmail.com</a> with the gift link.</li>
<li><strong>App check</strong>: We check that the request to create a gift comes from the Mojitto app. On Android, Google Play — and on iPhone, Apple — checks that the app and the device are genuine, and Google Firebase (App Check) issues a token that is sent with the request. The token doesn't say who you are. Our servers only check that the token is valid and don't store it.</li>
<li><strong>Preventing misuse</strong>: To block requests that come too often, we count requests per scrambled value of the connecting IP address and of the token (per hour).</li>
<li><strong>The receiver</strong>: When a gift link is opened in a web browser, the page asks our servers for the gift, and a server access log (G above) is recorded. The gift page doesn't use cookies or analytics tools.</li>
</ul>
<hr />
<h2>3. How long we keep personal information</h2>
<p>We delete information without delay once the periods below end. Lounge information is deleted by a cleanup job that runs every 10 minutes, and some of it is deleted again by an expiry setting (TTL). Information deleted only by the expiry setting may be deleted <strong>up to one day later</strong> than the stated period.</p>
<div class="table-wrap"><table class="cols-2">
<thead><tr><th>Information</th><th>Retention period</th></tr></thead>
<tbody>
<tr><td>Information stored on your phone</td><td>Until you delete the app (for iOS, see the note below)</td></tr>
<tr><td>Backup files (Google Drive, iCloud, files)</td><td>In your own storage until you delete them. They remain even if you delete the app</td></tr>
<tr><td>Error diagnosis and support records (2-B)</td><td>30 days from collection</td></tr>
<tr><td>Gold payment check records (2-C)</td><td>30 days from collection</td></tr>
<tr><td>Server access logs (2-G) — error-diagnosis and payment-check servers</td><td>30 days from collection</td></tr>
<tr><td>″ — Lounge servers</td><td>3 months from collection (they may remain a few days longer because of how the cleanup job runs · see "Information kept separately because the law requires it" below)</td></tr>
<tr><td>Emails, reports and requests (2-J)</td><td>1 year from the last email exchanged</td></tr>
<tr><td>″ — emails asking us to delete a Lounge account</td><td>30 days after we finish the deletion and reply (after that we keep only the date and result of handling, not who asked)</td></tr>
<tr><td>″ — complaints and disputes about Gold payments, refunds or use</td><td>3 years after we finish handling them (see "Information kept separately because the law requires it" below)</td></tr>
<tr><td>″ — material received to confirm a legal guardian</td><td>Deleted as soon as the check is done</td></tr>
<tr><td>Usage statistics (2-D)</td><td>In the analytics tool: events 2 months, user-level data 14 months (both from collection · Google deletes expired data once a month, so it may remain for up to one more month) · Analysis copies: 60 days from collection</td></tr>
<tr><td>Crash information (2-D)</td><td>In the crash-reporting tool: deletion begins 90 days after collection · Analysis copies: 60 days from collection</td></tr>
<tr><td>Installation ID (Firebase installation ID, 2-D)</td><td>Until you ask us to delete it. Deleted within 180 days of your request</td></tr>
<tr><td><strong>Lounge</strong> — the day's drink, emotions, labels, story and photos (your record and copies sent to friends)</td><td><strong>24 hours from when you first enter</strong> the Lounge with that drink</td></tr>
<tr><td>″ — when the above is deleted immediately</td><td><strong>Right away</strong> when you leave the Lounge, delete that day's record, set a friend to Hidden, unfriend, block, or when no friend is left to see it</td></tr>
<tr><td>″ — record of when you first entered</td><td>25 hours</td></tr>
<tr><td>″ — friend requests</td><td>14 days from sending (right away if accepted or declined; removed during account-deletion cleanup if either account is deleted)</td></tr>
<tr><td>″ — Cheers check record</td><td>24 hours from the last Cheers</td></tr>
<tr><td>″ — friend list, Cheers history, Cheers comments, block list</td><td>Until you unfriend, unblock, or delete your account (a comment is deleted when its writer deletes it; if the receiver deletes it, it is removed only on the receiver's side)</td></tr>
<tr><td>″ — cocktail orders (emotions, text and translations) and the cocktails and short messages made for them</td><td><strong>Until the person who ordered deletes the order or their account</strong> (other users can see it only for 24 hours from when the order was placed; editing doesn't extend it. Deleted right away if an operator deletes it; if the writer is suspended, anything still within the 24 hours is deleted right away. Deleting an order also deletes the cocktails made for it. A cocktail made for an order is also deleted if its maker deletes it or their account. A cocktail made through an order link, with its name and short message, is deleted when the person who ordered deletes, reports or blocks that cocktail)</td></tr>
<tr><td>″ — order text and short messages sent to our operator's Telegram</td><td>Up to one month</td></tr>
<tr><td>″ — Lounge account (sign-in identifier, Lounge name, invite code, confirmation records, notification settings, last-use date)</td><td>Until you delete your account</td></tr>
<tr><td>″ — Invitation links</td><td>7 days from creation (they may stop working sooner, for example if you get a new invite code or delete your account)</td></tr>
<tr><td>″ — report records</td><td><strong>90 days</strong> from the last report</td></tr>
<tr><td>″ — report evidence</td><td><strong>90 days</strong> from that report</td></tr>
<tr><td>″ — suspension records</td><td>Until you delete your account</td></tr>
<tr><td>″ — push tokens</td><td>Until you sign out, delete your account, or the token is no longer valid</td></tr>
<tr><td>″ — notification log</td><td>24 hours</td></tr>
<tr><td>″ — request counts</td><td>One day</td></tr>
<tr><td>″ — Google Firebase sign-in records</td><td>Deleted right away when you delete your account. Removed from Google's backups within 180 days. Google keeps the IP address used at sign-in for a few weeks</td></tr>
<tr><td><strong>Cocktail gifts</strong> (2-K) — the mood, cocktail, name, Mojitto outfit and message in a gift</td><td><strong>30 days</strong> from creation</td></tr>
<tr><td>″ — request counts</td><td>One day</td></tr>
</tbody>
</table></div>
<ul>
<li><strong>Statistics and crash information</strong>: These are deleted automatically when the periods above end. However, totals that can't identify anyone (such as the analytics tool's standard reports, or daily user counts we keep) are not personal information and may remain after these periods.</li>
<li><strong>Lounge accounts not used for a long time</strong>: For now we don't remove them separately; we keep them until you delete your account. If we set a rule for removing inactive accounts, we will tell you in the app and in this policy before it takes effect.</li>
<li><strong>If you delete the app on iOS</strong>: Some Lounge sign-in information may remain in your phone's Keychain (iOS secure storage). If you reinstall the app, you are treated as signed out.</li>
<li><strong>Deleting the app does not delete your Lounge account.</strong> To delete your account, follow Section 12.</li>
<li><strong>Information kept separately because the law requires it</strong> — The information below is stored separately from other information and deleted when its period ends.
<ul>
<li>Records of handling complaints and disputes about Gold payments, refunds or use (your email address, what you wrote, and the outcome): 3 years — Article 6(1)(4) of the Enforcement Decree of the Act on the Consumer Protection in Electronic Commerce, Etc.</li>
<li>Records of Gold contracts, cancellations, refunds and payments — the sales reports Google Play and the App Store give us (product, payment and refund dates, amount, country of purchase, and the order number where the report includes it): 5 years — Article 6(1)(2) and (3) of the same Decree. They don't contain names, email addresses or payment-method details.</li>
<li>Lounge server access logs (IP address, time of access, function called, app and device information, internal Lounge ID): 3 months — Article 15-2 of the Protection of Communications Secrets Act and Article 41(2)(2) of its Enforcement Decree</li>
</ul></li>
</ul>
<hr />
<h2>4. What other people can see in the Lounge</h2>
<p>The Lounge lets you show the day's drink to friends you choose. You decide what to show and to whom. However, cocktail orders are also shown to Lounge users who aren't your friends. Everyone in the table below (except people who open an invitation link, a cocktail gift link or an order link without signing in, and people who see you through a cocktail order) also receives the internal Lounge ID (a random string) the app uses to recognize you.</p>
<div class="table-wrap"><table class="cols-2">
<thead><tr><th>Who</th><th>What they can see</th></tr></thead>
<tbody>
<tr><td>Friends you choose to show your drink to</td><td>Your Lounge name, the day's cocktail and glass, your garnish, the diary date, and the time left until the drink disappears (which reveals when you first entered the Lounge with that drink)</td></tr>
<tr><td>″ after you and that friend have sent each other drinks and Cheers, if you chose "Emotions" or more</td><td>The types and counts of the day's emotions</td></tr>
<tr><td>″ if you chose "Labels" or more</td><td>Label names and counts (including the emotions the labels are attached to)</td></tr>
<tr><td>″ if you chose "Story"</td><td>Story title, text and photos</td></tr>
<tr><td>Friends</td><td>Your Lounge name, and your Cheers count and Cheers history with that friend (the date your drinks first clinked and each person's cocktail)</td></tr>
<tr><td>″ if you Cheers with that friend</td><td>The time you made (shook) that day's cocktail — not shown in the app, but stored in your friend's account records (used only to check Cheers. It is deleted automatically once 24 hours have passed since the last Cheers; actual removal can take up to one more day)</td></tr>
<tr><td>″ if you left a Cheers comment for that friend</td><td>The words you wrote and the cocktail you sent, and when you left them</td></tr>
<tr><td>People you send a friend request to</td><td>Your Lounge name and the garnish you were wearing (up to 14 days)</td></tr>
<tr><td>Anyone signed in who enters your invite code</td><td>Your Lounge name</td></tr>
<tr><td>Anyone who has your invitation link (including people who aren't signed in)</td><td>Your Lounge name, the garnish you were wearing and the glass shape and color of the cocktail you were holding when you made the link (up to 7 days)</td></tr>
<tr><td>Anyone who has your cocktail gift link (including people who aren't signed in)</td><td>The name, Mojitto outfit (garnish), mood, cocktail and message in the gift (up to 30 days). A messenger's link preview shows only the name and the Mojitto outfit</td></tr>
<tr><td>Everyone signed in to the Lounge (including people who aren't your friends; except when either of you has blocked the other) — if you order a cocktail</td><td>Your Lounge name, the types and counts of the emotions you picked for the order, the text you wrote and its translations, and when you ordered (up to 24 hours)</td></tr>
<tr><td>″ if you make a cocktail for someone</td><td>Your Lounge name, the cocktail and glass you made, your garnish, your short message, and when you made it (until 24 hours after the order was placed; after that, only to the person who ordered, until they delete the order or their account)</td></tr>
<tr><td>Anyone who has your order link (including people who aren't signed in) — if you make an order link and send it</td><td>Your Lounge name, the Mojitto outfit (garnish) you were wearing when you made the link, the types and counts of the emotions you picked for the order, the text you wrote and its translations, and when you ordered (until 24 hours after the order was placed). A messenger's link preview shows only your Lounge name, the Mojitto outfit and up to three types of emotions</td></tr>
<tr><td>The person who ordered — if you make a cocktail through an order link</td><td>The name you typed, the cocktail you made, your short message, and when you made it (until the person who ordered deletes it or their account)</td></tr>
<tr><td>Phone notifications of the person you made a cocktail for</td><td>Your Lounge name, the order number and the type of notification (never your internal Lounge ID, the cocktail or your short message)</td></tr>
<tr><td>People who blocked you</td><td>Your Lounge name at the time they blocked you</td></tr>
<tr><td>Phone notifications of your friends and of people you send a friend request to</td><td>Your Lounge name, your internal Lounge ID and the type of notification (never your cocktail, emotions or story)</td></tr>
</tbody>
</table></div>
<ul>
<li>What a friend sees appears on that friend's phone screen. We can't stop or take back copies a friend makes, such as screenshots. Please choose carefully which friends see what.</li>
<li>You can change the sharing range for each friend in the Lounge at any time. When you set a friend to Hidden, your drink is removed from that friend right away.</li>
<li>Your invite code is for adding friends. Anyone who has it can see your Lounge name, so you can change it to a new code in the app if needed.</li>
<li>An invitation link, a cocktail gift link or an order link can be passed on by the person who receives it, and then that person can see it too. Please write only words you're comfortable with others seeing in a gift message.</li>
<li>People you don't know can see the text of cocktail orders and short messages. Please don't write anything that shows who you are, such as your name or contact details. You can delete your order in the app at any time, and edit it within 24 hours of placing it. You can edit or delete a cocktail you made for someone in the app within those 24 hours; after that, email <a href="mailto:mojitto.bar@gmail.com">mojitto.bar@gmail.com</a> and we will delete it.</li>
</ul>
<p><strong>Share cards (Cheers card and Today's Coaster)</strong><br />
When you tap Share, the card image or video is created on your phone and passed directly to the app you choose (such as Instagram Stories). It doesn't go through our servers. A Cheers card contains both people's Lounge names, which Cheers it is, the names and glasses of both cocktails, both people's Mojitto (garnish), the date, and colors that come from emotions (your friend's color only if your friend chose to show you their emotions). It does not contain stories, labels or photos. The names and counts of emotions are not written on it, but the pattern in the glasses and the background colors reflect that day's emotions and how many times they were tapped. A shared card stays wherever you send it, and we can't take it back.</p>
<hr />
<h2>5. Providing personal information to third parties</h2>
<p>We don't provide your personal information to third parties. The exceptions are the cases listed in Article 18(2) of the Personal Information Protection Act (for example, where a law specifically provides for it, or where it is urgently needed to protect someone's life or physical safety). We report content that the law requires to be reported, such as child sexual abuse material, to the relevant authorities.</p>
<p>When friends you choose can see your information in the Lounge, or Lounge users can see a cocktail order you placed, as described in Section 4, we are providing the service at your request. We are not separately handing over your information.</p>
<hr />
<h2>6. Entrusting processing to service providers</h2>
<p>We entrust the following processing to service providers:</p>
<div class="table-wrap"><table class="cols-2">
<thead><tr><th>Provider</th><th>Work entrusted</th></tr></thead>
<tbody>
<tr><td><strong>Google LLC</strong></td><td>Crash reporting and usage statistics (Firebase Analytics and Crashlytics, and storage of analysis copies); Lounge sign-in and storage of sign-in records (Firebase Authentication); storing Lounge data, cocktail gifts and photos and running our servers (Cloud Firestore, Cloud Storage, Cloud Run — Seoul); translating the text of cocktail orders (Cloud Translation); passing cocktail order alerts to our operator (Cloud Pub/Sub); storing server logs (Cloud Logging); sending push notifications (Firebase Cloud Messaging); delivering remote settings (Firebase Remote Config); checking that cocktail gift requests come from the Mojitto app (Firebase App Check; on Android, Google Play's app and device check); checking Gold payments (Google Play); receiving and storing support emails (Gmail)</td></tr>
<tr><td><strong>Apple Inc.</strong></td><td>Delivering iPhone push notifications (Apple Push Notification service — notifications include the sender's Lounge name); checking on iPhone that cocktail gift requests come from the Mojitto app (App Attest)</td></tr>
<tr><td><strong>Apple Services Pte. Ltd.</strong></td><td>Processing Gold payments (iOS)</td></tr>
<tr><td><strong>Telegram Messenger Inc.</strong></td><td>Alerting our operator to new cocktail orders and to reported orders and short messages (Telegram bot — only the text, its Korean translation and the order number; when a cocktail made through an order link is reported, also the name its maker typed)</td></tr>
</tbody>
</table></div>
<ul>
<li>Each service provider we use, including analytics tools and SDKs, protects your information to at least the standard promised in this policy. We set this out in our contracts with them and oversee them. Our support mailbox (Gmail), however, is currently a personal account, so it is governed by Google's general Terms of Service and Privacy Policy rather than such processing terms. Telegram (Telegram Messenger Inc.) is likewise governed by Telegram's terms and Privacy Policy rather than such processing terms.</li>
<li>If a provider or the work entrusted changes, we will announce it through this policy.</li>
<li><strong>Signing in with Kakao, Google or Apple</strong> is not entrustment. It means we receive information from the sign-in service you choose (Section 2-H). Each company's own privacy policy applies to how it handles sign-in. Google, however, is also our service provider for storing sign-in records (Firebase Authentication), as shown above.</li>
<li>If you turn on backup, your records are saved to your own Google Drive (Android) or iCloud (iOS) account. This doesn't go through our servers, and it is governed by the terms you have with Google or Apple.</li>
</ul>
<hr />
<h2>7. Transfers of personal information outside Korea</h2>
<p>The Lounge's database, photo storage and servers are in <strong>Seoul, Republic of Korea</strong>. However, the information below is processed and stored outside Korea under the arrangements in Section 6.</p>
<ul>
<li><strong>Legal basis</strong>: Article 28-8(1)(3)(a) of the Personal Information Protection Act — entrusting processing to service providers abroad, or storing information abroad, as needed to provide the service (perform our contract), with the items in Article 28-8(2) disclosed in this policy. Usage statistics are also disclosed in this policy on the same basis. From app version 2.0, you can turn off the transfer of usage statistics and crash information in the app (see "How to refuse a transfer, and what happens if you do" below). Google LLC, which runs Firebase and Google Cloud for us, uses the information only for the work we give it. We have turned off all data-sharing settings that would let Google use the statistics for its own products or for industry benchmarks.</li>
<li><strong>When and how</strong>: When you use the app, over the internet, through encrypted connections. The Android app also sends information the same way even when you haven't opened the app. This covers the results of reminders, auto-backup and Lounge notifications, the exact-alarm permission and battery-saving status when a reminder goes off, and the app settings the app records again when it starts without a screen (Section 2-D). Error-diagnosis records (Section 2-B) and crash information created at those times may also be sent when you haven't opened the app. Error-diagnosis records, payment-check records and server access logs (Sections 2-B, 2-C and 2-G) are transferred when our servers receive and record them. Lounge notifications are transferred when our server sends them. Emails are transferred when you send them to us; whether they are encrypted in transit depends on your email service.</li>
</ul>
<div class="table-wrap"><table class="cols-5">
<thead><tr><th>Recipient (contact)</th><th>Country</th><th>Information transferred</th><th>Purpose</th><th>Retention</th></tr></thead>
<tbody>
<tr><td>Google LLC (<a href="mailto:googlekrsupport@google.com">googlekrsupport@google.com</a>) — Firebase Authentication</td><td>United States</td><td>Lounge sign-in identifier (for Kakao sign-in, only the internal Lounge ID); for Google sign-in, email address, name and profile photo URL; IP address and device information at sign-in</td><td>Lounge sign-in</td><td>Until account deletion (removed from backups within 180 days; IP for a few weeks)</td></tr>
<tr><td>Google LLC — Firebase Cloud Messaging</td><td>The United States and other countries where Google has data centers or Google Cloud regions (lists: <a href="https://www.google.com/about/datacenters/locations/">https://www.google.com/about/datacenters/locations/</a> · <a href="https://cloud.google.com/about/locations">https://cloud.google.com/about/locations</a>)</td><td>Push token; notification content (the sender's Lounge name and internal Lounge ID, the recipient's internal ID, notification type — cocktail order notifications carry the order number instead of the sender's internal ID)</td><td>Sending Lounge notifications</td><td>Push token: Google keeps it until asked to delete it, and deletes it from its production and backup systems within 180 days of the request (the app makes this request when you sign out of the Lounge or delete your account) · Notification content: kept until it is delivered to the phone (up to 4 weeks if it can't be delivered)</td></tr>
<tr><td>Google LLC — Cloud Logging</td><td>The United States and other countries where Google has data centers (no storage location set · list: <a href="https://www.google.com/about/datacenters/locations/">https://www.google.com/about/datacenters/locations/</a>)</td><td>Server access logs (2-G), error diagnosis records (2-B), payment check records (2-C), internal Lounge ID</td><td>Running servers, diagnosing errors, security</td><td>30 days (the 3-month copy of Lounge server access logs is kept separately in Seoul)</td></tr>
<tr><td>Google LLC — Firebase Crashlytics, Analytics and Remote Config</td><td>The United States and other countries where Google has data centers or Google Cloud regions (lists: <a href="https://www.google.com/about/datacenters/locations/">https://www.google.com/about/datacenters/locations/</a> · <a href="https://cloud.google.com/about/locations">https://cloud.google.com/about/locations</a>)</td><td>Usage statistics and crash information (including session records); remote-settings requests (installation ID and its authentication token, app and device information, IP address — and, if you haven't turned off usage statistics, the time you first opened the app and your app settings) (2-D)</td><td>Improving the service, fixing errors, delivering app settings</td><td>As in Section 3 (remote-settings requests: as for the installation ID in Section 3)</td></tr>
<tr><td>Google LLC — analysis copies (BigQuery)</td><td>United States</td><td>Usage statistics and crash information (2-D)</td><td>Improving the service, fixing errors</td><td>As in Section 3</td></tr>
<tr><td>Google LLC — Google Play payment checks</td><td>The United States and other countries where Google has data centers (list: <a href="https://www.google.com/about/datacenters/locations/">https://www.google.com/about/datacenters/locations/</a>)</td><td>Purchase token, product type</td><td>Checking Gold payments</td><td>As in Section 3</td></tr>
<tr><td>Apple Inc. (<a href="https://www.apple.com/kr/legal/privacy/contact/">https://www.apple.com/kr/legal/privacy/contact/</a>) — Apple Push Notification service</td><td>The United States and other countries where Apple has servers (Apple states that it has servers in the United States, the EU, the UK and Global CBPR participating countries)</td><td>Push token; notification content (the sender's Lounge name and internal Lounge ID, the recipient's internal ID, notification type — cocktail order notifications carry the order number instead of the sender's internal ID)</td><td>Delivering Lounge notifications on iPhone</td><td>If a notification can't be delivered right away (when the phone is off or not connected to the internet), Apple holds it for up to 30 days and then delivers it. Only one notification is held per app. Any other retention follows Apple's policy.</td></tr>
<tr><td>Apple Services Pte. Ltd. (Korea branch privacy team: <a href="mailto:privacyoffice_korea@apple.com">privacyoffice_korea@apple.com</a> · +82-2-737-0448) — App Store payments</td><td>Singapore (operating entity) · Apple servers in the United States, the EU, the UK or Global CBPR participating countries</td><td>Payment information (you enter it directly with Apple in the App Store; we don't receive it)</td><td>Gold payments (iOS)</td><td>Under Apple's policy</td></tr>
<tr><td>Google LLC — Gmail (support mailbox)</td><td>The United States and other countries where Google has data centers (list: <a href="https://www.google.com/about/datacenters/locations/">https://www.google.com/about/datacenters/locations/</a>)</td><td>Your email address and what you write (2-J)</td><td>Receiving, answering and storing questions, reports and requests</td><td>As in Section 3</td></tr>
<tr><td>Google LLC — Firebase App Check and Google Play (app and device check)</td><td>The United States and other countries where Google has data centers (list: <a href="https://www.google.com/about/datacenters/locations/">https://www.google.com/about/datacenters/locations/</a>)</td><td>App identifier, app and device information used to check that the app and the device are genuine, connecting IP address</td><td>Checking that cocktail gift requests come from the Mojitto app</td><td>A token can be used only for 5 minutes after it is issued. Any other retention follows Google's policy.</td></tr>
<tr><td>Apple Inc. — App Attest (iPhone app and device check)</td><td>The United States and other countries where Apple has servers (Apple states that it has servers in the United States, the EU, the UK and Global CBPR participating countries)</td><td>App identifier, a verification key created by the phone and the result of checking it</td><td>Checking on iPhone that cocktail gift requests come from the Mojitto app</td><td>Follows Apple's policy</td></tr>
<tr><td>Google LLC — Cloud Translation and Cloud Pub/Sub</td><td>The United States and other countries where Google has data centers (the processing location can't be set · list: <a href="https://www.google.com/about/datacenters/locations/">https://www.google.com/about/datacenters/locations/</a>)</td><td>Cocktail order text and its translations, reported short messages (with the name its maker typed, for a cocktail made through an order link), order number</td><td>Translating order text, alerting our operator</td><td>Translation: held briefly in memory while translating · Alerts: deleted once delivered (up to 1 day if they can't be delivered)</td></tr>
<tr><td>Telegram Messenger Inc. (contact: <a href="https://telegram.org/privacy">https://telegram.org/privacy</a>)</td><td>The Netherlands and other countries where Telegram has data centers (Telegram doesn't publish a full list)</td><td>Cocktail order text and its Korean translation, reported short messages (with the name its maker typed, for a cocktail made through an order link), order number</td><td>Our operator checking cocktail orders</td><td>Up to one month</td></tr>
</tbody>
</table></div>
<p><strong>How to refuse a transfer, and what happens if you do</strong></p>
<ul>
<li>Lounge: If you don't sign in to the Lounge, or you delete your Lounge account, the Lounge items above are no longer transferred. In that case you can't use the Lounge. You can keep using your diary.</li>
<li>If you only don't want Lounge notifications, you can turn them off in the app's Lounge notification settings.</li>
<li>Statistics and crash information: From app version 2.0, you can turn off usage statistics and crash information separately in More › App Information › Usage Stats · Crash Info. When you turn off usage statistics, they are no longer transferred from then on. The app then deletes this phone's statistics ID and user properties and replaces the ID with a new one, so it is no longer linked to information already sent. When you turn off crash information in the same place, it is no longer transferred, starting the next time you open the app at the latest. However, crash reports and session records that were already queued for sending before you turned it off (because the phone was offline) may still be sent once the phone is back online. Either way, information already sent isn't deleted right away; it is deleted when the periods in Section 3 end. You can still use every feature of the app whichever you turn off. However, if you turn off crash information, we won't know when an error happens on your phone, so it may be harder to find and fix. All versions before 2.0 have no setting in the app to turn this off. On those versions, if you don't want this, update to 2.0 once it is out and turn it off, or delete the app, and nothing more will be transferred. Your diary is stored only on your phone, so please back it up before deleting the app.</li>
<li>Remote settings: Of the remote settings fetched when the app starts (Section 2-D), sending the installation ID, app and device information, and IP address is needed for the app to work and can't be turned off. (The time you first opened the app and your app settings are left out when you turn off usage statistics.)</li>
<li>Error-diagnosis records (Section 2-B — remote logs sent to our servers): These are needed for the app to work and can't be turned off (Android).</li>
<li>Payments: If you don't buy Gold, no payment information is transferred.</li>
<li>Translation and operator check of cocktail orders: Nothing is transferred if you don't order a cocktail and don't write a short message on a cocktail you make. You can keep using the rest of the Lounge.</li>
<li>App check for cocktail gifts: Nothing is transferred unless you create a cocktail gift. You can keep using everything else.</li>
<li>Support email: If you don't email us, nothing is transferred. You can report, block and delete your account in the app, and you can also make objections, access requests or account-deletion requests (when you can't use the app) by phone as in Section 16.</li>
</ul>
<hr />
<h2>8. Children under 14</h2>
<ul>
<li><strong>The Cocktail Lounge is only for people aged 14 or older.</strong> When you sign in to the Lounge, we check that you are 14 or older, and you can't sign in without confirming it. We record only when you confirmed it; we don't ask for your date of birth.</li>
<li>We don't knowingly process Lounge information of children under 14. If we learn that a child under 14 has created a Lounge account (including when a legal guardian tells us), we delete that account.</li>
<li>Features other than the Lounge, such as the diary, don't ask your age. They process only the information in Section 2-A to 2-E and the server access logs (Section 2-G) created when B or C is sent. They never process the Lounge information in Sections 2-F and 2-H. If you email us, we also process the information in Section 2-J, and if you send a cocktail gift, the information in Section 2-K.</li>
<li>From app version 2.0, usage statistics and crash information (Section 2-D) can be turned off in More › App Information › Usage Stats · Crash Info. A legal guardian may turn them off on the child's phone. Every feature of the app still works when they are off. However, sending the installation ID, app and device information, and IP address when remote settings are fetched, and the Android app's error-diagnosis records (Section 2-B), can't be turned off (Section 7).</li>
<li>A legal guardian of a child under 14 can exercise the rights in Section 11 on the child's behalf.</li>
</ul>
<hr />
<h2>9. Sensitive content that may be shown, and how to keep it private</h2>
<ol>
<li value="1">We don't ask for or collect sensitive information, such as information about your health. However, Mojitto is an app for recording emotions, so if label names or the text and photos of a story include sensitive matters such as your health, friends you chose "Labels" or more (label names) or "Story" (text and photos) for may see them. If you write such matters in a cocktail order or a short message, Lounge users who aren't your friends can see them too, and so can anyone who has the link if you send an order link.</li>
<li value="2"><strong>How to keep it private</strong>
<ul>
<li>You can choose a sharing range for each friend when you enter the Lounge and at any time after that (Hidden, Emotions, Labels, Story). Lowering it or choosing Hidden takes it down from that friend right away.</li>
<li>If no friend is set to "Labels" or more, label names are not sent to our servers; if no friend is set to "Story", your story is not sent.</li>
<li>Leaving the Lounge deletes the day's drink (emotions, labels, story and photos) right away.</li>
<li>Cocktail orders are posted only when you place one yourself. If you delete one in the app, it is taken down right away.</li>
</ul></li>
</ol>
<hr />
<h2>10. Automated decisions — automatic Lounge suspension</h2>
<ul>
<li>If 5 or more different users report the same account, that account's Lounge use is suspended automatically, without a person reviewing it. This keeps accounts with many reports from reaching other users.</li>
<li>This decision uses only the number of reports (the number of different reporters). It does not use the reported content (labels, stories and so on).</li>
<li>Reports made in cocktail orders are not counted in this number. Our operator reviews them directly.</li>
<li>When an account is suspended, its drinks in the Lounge, copies sent to friends, pending friend requests it sent, its cocktail orders and the cocktails it made are removed. The diary and records on the phone are not touched.</li>
<li>A suspended user can ask for an explanation or object by emailing <a href="mailto:mojitto.bar@gmail.com">mojitto.bar@gmail.com</a> (they can also call the number in Section 16). They can send their own comments with it. A person will review the case again and tell you the result within 30 days of receiving the request.</li>
<li>Our operator can also suspend or lift a suspension after reviewing reports.</li>
</ul>
<hr />
<h2>11. Your rights and responsibilities, and how to use them</h2>
<ol>
<li value="1"><strong>Records on your phone</strong>: You can view, edit and delete them yourself in the app at any time.</li>
<li value="2"><strong>Backup files</strong>
<ul>
<li>Google Drive: delete them with the app's backup turn-off option or in your Google account settings.</li>
<li>iCloud: turn off auto-backup in the app, or delete them in iPhone Settings › Apple Account › iCloud › Manage Storage.</li>
</ul></li>
<li value="3"><strong>You can manage your Lounge information yourself in the app.</strong>
<ul>
<li>Change the sharing range for each friend (including Hidden)</li>
<li>Leave the Lounge (deletes the day's drink from our servers; your diary on the phone stays)</li>
<li>Delete that day's record (deletes both the diary entry on your phone and the drink on our servers)</li>
<li>Edit or delete your cocktail order and the cocktails you made for others (within 24 hours of the order; you can delete your own order at any time)</li>
<li>Unfriend, block or report; turn off Lounge notifications; sign out</li>
<li>Delete your Lounge account (Section 12)</li>
</ul></li>
<li value="4"><strong>Information on our servers</strong> (Section 2-B, C, F and G) <strong>and information you emailed us</strong> (Section 2-J): You can ask to view, correct, delete or stop processing it by contacting us as in Section 16. We will act without delay.
<ul>
<li>A legal guardian or an authorized representative can also make requests. We may ask for proof of authorization.</li>
<li>To avoid deleting someone else's account, we may ask some questions to confirm your identity.</li>
<li>If we refuse a request in whole or in part as the law allows, we will tell you why and how to object. You can object using the same contact, and we will review it again and tell you the result.</li>
<li>Making a request will be no harder than it was to give us the information.</li>
</ul></li>
<li value="5"><strong>If you don't want usage statistics collected</strong>: From app version 2.0, you can turn off usage statistics in More › App Information › Usage Stats · Crash Info, and you can turn off crash information in the same place (if you do, we won't know about errors on your phone, so they may be harder to fix). When you turn off usage statistics, the app stops collecting statistics and deletes the statistics ID and user properties on your phone, replacing the ID with a new one. As a result, information already sent is no longer linked to it. Information already sent isn't deleted right away; it is deleted when the periods in Section 3 end. All versions before 2.0 have no setting in the app to turn this off. On those versions, update to 2.0 once it is out and turn it off, or delete the app, and nothing more will be sent (your diary is stored only on your phone, so please back it up first). You can also ask us to stop processing using the contact in Section 16. However, on any version, we can't stop a particular phone from sending remotely. So within 10 days of your request, we will explain why and tell you how to stop it: on app version 2.0 or later, turn it off in the setting above; on versions before 2.0, update and turn it off, or delete the app. For information already sent, if we can find the information from your phone, we will delete it within 10 days of your request; if we can't, we will tell you why. Information we can't find is still deleted when the periods in Section 3 end.</li>
<li value="6"><strong>Your responsibilities</strong>: Please don't post other people's personal information in stories against their wishes, and don't spread information you saw about friends in the Lounge against their wishes. (Cheers cards made with the app's sharing feature follow Article 8 of the Terms of Use.)</li>
</ol>
<hr />
<h2>12. Deleting your Lounge account</h2>
<p><strong>Delete it in the app</strong><br />
Lounge tab (in apps without this tab, Cocktail tab › Lounge) › person button at the top right (My Lounge) › account row near the bottom › <strong>Delete Lounge account</strong> › Delete (you can also get there from More › Cocktail Lounge)<br />
You are signed out right away, and your drink disappears from your friends' screens. If you signed in with Apple, an Apple confirmation appears at the end. Closing it cancels the deletion.</p>
<p><strong>Request it without the app</strong><br />
If you lost your phone, removed the app, or can't sign in, you can email <a href="mailto:mojitto.bar@gmail.com">mojitto.bar@gmail.com</a> by following <a href="https://mojitto.bar/delete-account/">https://mojitto.bar/delete-account/</a> (you can also call the number in Section 16). We will confirm it's you, delete the account and reply.</p>
<p><strong>What is deleted, and when</strong></p>
<ul>
<li><strong>Right away</strong>: sign-in information (Google Firebase sign-in records and your signed-in state), your invite code and invitation links, the record used to find your account by Kakao member number, the address for your notifications (push tokens), and drinks you brought into the Lounge together with the labels, stories and photos you shared with them (they also disappear from friends' screens), and your cocktail orders and the cocktails you made</li>
<li><strong>Starting a few minutes later, step by step, within 24 hours</strong>: your Lounge name, friendships, Cheers history and comments, friend requests you sent and received, your block list, sharing range settings, reports you made and their evidence, and suspension records</li>
<li>Deletion can't be undone. If you sign in again the same way, a new empty account is created.</li>
</ul>
<p><strong>What remains after deletion</strong></p>
<ul>
<li>Reports other people made about you, and their evidence: up to 90 days from each report. Your name is removed. This is to handle reports and prevent abuse.</li>
<li>Blocks other people made against you: they remain in that person's block list as an internal number only, without your name, and disappear when that person unblocks you or deletes their account.</li>
<li>Cheers check records on your former friends' side, notification logs and request-rate records: deleted automatically within two days at most.</li>
<li>Lounge server access logs: 3 months (kept as required by the Protection of Communications Secrets Act; they may remain a few days longer because of how the cleanup job runs) · other server logs: 30 days</li>
<li>If you asked by email: that email, for 30 days after our reply</li>
<li>Cocktail gifts you sent: a gift isn't linked to your account, so it is deleted 30 days after it was created whether or not you delete your account. To delete it sooner, email us with the gift link.</li>
<li>Google's backups of Google Firebase sign-in records: up to 180 days</li>
</ul>
<p><strong>Sign-in connections</strong></p>
<ul>
<li>If you signed in with Apple, the app also asks Apple to disconnect Sign in with Apple when you delete your account.</li>
<li>If you signed in with Kakao, the app also asks Kakao to disconnect when you delete your account.</li>
<li>The app does not disconnect Google. You can do it yourself in Google Account › Security › Your connections to third-party apps &amp; services.</li>
<li>If disconnecting fails, you can also do it yourself (Kakao: KakaoTalk Settings › Kakao Account › Account Use › External Service · Apple: iPhone Settings › Apple Account (your name) › Sign-In &amp; Security › Sign in with Apple).</li>
</ul>
<p><strong>Gold and your diary</strong><br />
Gold memberships and subscriptions are separate from your Lounge account, so deleting your account neither deletes nor cancels them. To cancel a subscription, use subscription management in Google Play or the App Store. The diary on your phone stays as it is, whatever happens to your Lounge account.</p>
<hr />
<h2>13. How we destroy personal information</h2>
<ol>
<li value="1">Information stored on your phone is deleted from the phone when you delete the app. We are not involved in this.</li>
<li value="2">Information on our servers is deleted without delay once its retention period in Section 3 ends or its purpose is fulfilled.
<ul>
<li>A cleanup job that runs every 10 minutes deletes Lounge information whose retention period has ended. An expiry setting (TTL) and storage lifecycle rules delete it again as a safety net.</li>
<li>Photos are checked and deleted three ways: deleted on the spot, by the cleanup job, and by storage lifecycle rules.</li>
<li>Support emails are deleted from the mailbox and its trash within 5 days after the period in Section 3 ends.</li>
</ul></li>
<li value="3">Electronic files are deleted so that they can't be recovered. Our Lounge photo storage does not keep deleted files (soft delete is off).</li>
<li value="4">We don't make separate backups of the Lounge servers. However, because of how the database works, deleted information may remain in the system in its earlier state for up to 1 hour.</li>
<li value="5">Deletion when you delete your account follows Section 12.</li>
<li value="6">Information that must be kept by law is stored separately from other information and deleted when that period ends. The information we currently keep by law, with its legal basis and period, is listed at the end of Section 3.</li>
</ol>
<hr />
<h2>14. How we keep personal information safe</h2>
<ol>
<li value="1"><strong>Only what's needed goes to our servers.</strong> Your diary stays on your phone. Only the one drink you bring into the Lounge for the day is sent, and labels, stories and photos are sent only if you choose friends to see them. Cocktail orders are sent only when you place one yourself. We never send the times you tapped emotions. We never put the types of emotions into Lounge server logs, Lounge notifications or usage statistics.</li>
<li value="2"><strong>We keep it briefly.</strong> Lounge drinks and their content are deleted 24 hours after you first enter. Other people stop seeing cocktail orders 24 hours after they are placed. Reported content, Cheers history and cocktail orders are kept for the periods in Section 3.</li>
<li value="3"><strong>We remove photo location data.</strong> Our server re-creates each photo and saves it without location or other embedded data, and doesn't keep the original. Photos are delivered without public links, only after checking every time that the viewer is allowed to see them.</li>
<li value="4"><strong>You can read only your own data.</strong> The database lets each user read only their own information, and only our server can write to it. Report and suspension records can't be read by the app.</li>
<li value="5"><strong>Friends' content is not kept on your phone.</strong> Stories and photos received from friends are held only in memory while shown on screen, and are not saved to the phone's storage or cache. On Android, screenshots are blocked on the full-screen photo view.</li>
<li value="6"><strong>Encrypted connections.</strong> All information between the app and our servers is sent over encrypted connections (HTTPS).</li>
<li value="7"><strong>Minimal logs.</strong> Lounge server logs don't record names, emotions, text, push tokens or Kakao member numbers. Error-diagnosis and payment-check logs (Section 2-B and 2-C) include your nickname and are deleted after 30 days. We don't store sign-in service tokens on our servers.</li>
<li value="8"><strong>Limited viewing.</strong> We don't view stories and photos posted in the Lounge for operating the service. We check only reported content, and only when needed to handle a report. Cocktail orders are seen by all Lounge users, so our operator checks the text when one is placed.</li>
<li value="9"><strong>Access control.</strong> Access to systems that process personal information is given only to the minimum number of people who need it for their work.</li>
<li value="10"><strong>We follow a written plan.</strong> We have an internal management plan for protecting personal information and check at least once a year that we follow it. Computers and phones used to handle personal information are fully encrypted and kept up to date with security updates.</li>
</ol>
<hr />
<h2>15. Automatic collection tools, and how to refuse them</h2>
<ol>
<li value="1">The Mojitto app doesn't use cookies. We don't show ads and we don't collect advertising IDs. (The Android app has advertising ID collection turned off in our analytics tool, and the iOS app uses an analytics tool that doesn't use advertising IDs.) The website mojitto.bar doesn't use cookies or analytics tools either, and we don't separately collect records of visits to the website (when a cocktail gift link, invitation link or order link is opened, the page asks our servers for its content, and a server access log (Section 2-G) is recorded). However, the website is served by GitHub Pages (GitHub), and its fonts are loaded from jsDelivr. So when you open the website, connection information your browser sends, such as your IP address, is passed to these two services. Each service processes this information for security or statistics under its own privacy policy, and we don't receive or see it.</li>
<li value="2">We include Google Firebase tools in the app for usage statistics and crash reporting. What they collect is listed in Section 2-D.</li>
<li value="3">When the app communicates with our servers (including when a cocktail gift link, invitation link or order link is opened on the web), server access logs (Section 2-G) are created automatically. They are essential to run the servers and can't be refused. Even if you don't use the Lounge, the Android app creates these logs when it sends error-diagnosis records or checks a Gold payment.</li>
<li value="4">If you don't want usage statistics collected: see Section 11-5.</li>
<li value="5">We don't use your behavioral information for personalized ads, and we don't let other companies collect it for personalized ads. (We have turned off the Google signals feature of our analytics tool and all data-sharing settings that would let Google use the statistics for its own products or for industry benchmarks.)</li>
</ol>
<hr />
<h2>16. Privacy Officer and where to request access</h2>
<ol>
<li value="1"><p>We have a Privacy Officer who oversees personal information processing and handles complaints and remedies.</p>
<p>▶ Privacy Officer</p>
<ul>
<li>Name: Junwoo Lee (이준우), Representative</li>
<li>Contact: <a href="mailto:mojitto.bar@gmail.com">mojitto.bar@gmail.com</a> · +82-10-5663-1891</li>
</ul>
<p>▶ Where to request access to your information</p>
<ul>
<li>Privacy Officer · <a href="mailto:mojitto.bar@gmail.com">mojitto.bar@gmail.com</a></li>
</ul></li>
<li value="2">You can contact us using the contact details above (email or phone) about any privacy question, complaint, remedy, or Lounge account deletion. We will reply and act without delay.</li>
</ol>
<hr />
<h2>17. Remedies for privacy infringement</h2>
<p>To seek remedies for a privacy infringement, you can apply for dispute resolution or counseling at the following Korean agencies:</p>
<ul>
<li>Personal Information Infringement Report Center: 118 (no area code) / privacy.kisa.or.kr</li>
<li>Personal Information Dispute Mediation Committee: 1833-6972 / kopico.go.kr</li>
<li>Supreme Prosecutors' Office, Cyber Investigation Division: 1301 (no area code) / spo.go.kr</li>
<li>Korean National Police Agency, Cyber Bureau: 182 (no area code) / ecrm.police.go.kr</li>
</ul>
<hr />
<h2>18. Other matters</h2>
<ul>
<li>We don't process pseudonymized information.</li>
<li>We don't carry out additional use or provision of information within the range reasonably related to the original purpose.</li>
<li>We are not required to appoint a domestic representative (that requirement applies to businesses with no address or office in Korea).</li>
</ul>
<hr />
<h2>19. Changes to this policy</h2>
<ol>
<li value="1">This policy applies from its effective date. When we add, remove or change anything, we will announce it in the app or on our website at least 7 days before the change takes effect. We will announce the following changes at least 30 days before they take effect: (a) using personal information we already hold for a new purpose, newly giving it to a third party, or newly transferring it abroad; (b) keeping personal information for longer; (c) starting to collect a new kind of information that would be collected even if you do not choose to turn on a new feature; and (d) reducing your rights. These periods are counted in full days, not counting the day of the announcement or the effective date. We will also notify users who have a Lounge account separately, for example through an in-app notice.</li>
<li value="2">We publish changes as a before-and-after comparison (in Korean): <a href="https://mojitto.bar/privacy/changes-2027-01-08/">https://mojitto.bar/privacy/changes-2027-01-08/</a> (for the December 29, 2026 revision: <a href="https://mojitto.bar/privacy/changes-2026-12-29/">https://mojitto.bar/privacy/changes-2026-12-29/</a> · for the December 17, 2026 revision: <a href="https://mojitto.bar/privacy/changes-2026-12-17/">https://mojitto.bar/privacy/changes-2026-12-17/</a> · for the November 22, 2026 revision: <a href="https://mojitto.bar/privacy/changes-2026-11-22/">https://mojitto.bar/privacy/changes-2026-11-22/</a> · for the November 14, 2026 revision: <a href="https://mojitto.bar/privacy/changes-2026-11-14/">https://mojitto.bar/privacy/changes-2026-11-14/</a>)</li>
<li value="3">Previous privacy policies
<ul>
<li>December 29, 2026 – January 7, 2027: <a href="https://mojitto.bar/privacy/2026-12-29/">https://mojitto.bar/privacy/2026-12-29/</a></li>
<li>December 17, 2026 – December 28, 2026: <a href="https://mojitto.bar/privacy/2026-12-17/">https://mojitto.bar/privacy/2026-12-17/</a></li>
<li>November 22, 2026 – December 16, 2026: <a href="https://mojitto.bar/privacy/2026-11-22/">https://mojitto.bar/privacy/2026-11-22/</a></li>
<li>November 14, 2026 – November 21, 2026: <a href="https://mojitto.bar/privacy/2026-11-14/">https://mojitto.bar/privacy/2026-11-14/</a></li>
<li>July 16, 2026 – November 13, 2026 (in Korean): <a href="https://mojitto.bar/privacy/2026-07-16/">https://mojitto.bar/privacy/2026-07-16/</a></li>
<li>December 8, 2020 – July 15, 2026 (in Korean): <a href="https://mojitto.bar/privacy/2020-12-08/">https://mojitto.bar/privacy/2020-12-08/</a></li>
</ul></li>
<li value="4">This revision (effective January 8, 2027) adds order links, and was announced on December 31, 2026, under paragraph 1.</li>
</ol>
`,Go=`<h1>모지또 개인정보처리방침</h1>
<p>타파스(이하 '회사')는 「개인정보 보호법」에 따라 이용자의 개인정보를 보호하고, 이와 관련한 고충을 빠르게 처리할 수 있도록 다음과 같이 개인정보처리방침을 둡니다.</p>
<p>이 방침은 모지또 앱(Android·iOS)과 웹사이트 mojitto.bar 에 적용됩니다. 스토어에는 Google Play 에서 'Tapas Maker', App Store 에서 'Junwoo Lee'(대표자 이준우)라는 이름으로 표시됩니다.</p>
<p>○ 이 방침은 2026년 12월 29일부터 시행됩니다. (공고일 2026년 12월 21일)</p>
<h2>한눈에 보기</h2>
<ul>
<li><strong>일기는 폰에만 있습니다.</strong> 라운지에서 친구에게 보여 주기로 고른 경우가 아니면 일기 제목·본문·사진은 회사 서버로 보내지 않습니다. 감정을 누른 시각과 지난 기록은 보내지 않습니다.</li>
<li><strong>칵테일 라운지를 쓰면 일부가 서버에 갑니다.</strong> 라운지는 카카오·구글·애플로 로그인해 쓰는 기능입니다. 라운지에 들고 간 그날의 칵테일과 감정, 그리고 이용자가 직접 고른 친구에게 보여 주기로 한 라벨·스토리·사진이 서버(대한민국 서울)에 갑니다. 이 내용은 <strong>처음 들어간 때부터 24시간이 지나면 지웁니다.</strong> 다만 신고된 내용은 신고 확인을 위해 최대 90일 남습니다. 친구와 Cheers 한 기록(서로의 칵테일과 날짜, 서로 남긴 댓글)은 친구 관계가 끝날 때까지 남습니다. 라운지 계정(이름·친구 목록)은 탈퇴할 때까지 남습니다.</li>
<li><strong>칵테일 선물은 30일 뒤 지웁니다.</strong> 친구에게 링크로 칵테일 한 잔을 선물하면 선물에 담은 이름·모지또 옷·칵테일·한 마디가 서버(대한민국 서울)에 30일 보관된 뒤 지워집니다. 누가 보냈는지는 저장하지 않습니다. 링크를 가진 사람은 누구나 그 선물을 볼 수 있습니다.</li>
<li><strong>칵테일 주문은 친구가 아닌 라운지 이용자도 봅니다.</strong> 라운지에서 칵테일을 주문하면 라운지 이름과 고른 감정, 적은 글이 라운지에 로그인한 모든 이용자에게 보입니다. 칵테일을 만들어 주면 라운지 이름과 칵테일, 한마디가 보입니다. <strong>주문한 때부터 24시간이 지나면 다른 사람에게는 보이지 않습니다.</strong> 그 뒤에는 주문한 사람만 '내 주문'에서 받은 칵테일·한마디와 함께 볼 수 있고, 주문을 지우거나 탈퇴할 때까지 보관합니다. 주문은 언제든 직접 지울 수 있습니다. 일기의 글과 감정은 가져오지 않습니다.</li>
<li><strong>라운지 계정은 앱 안에서 언제든 지울 수 있습니다.</strong> 앱을 쓸 수 없을 때는 <a href="https://mojitto.bar/delete-account/">https://mojitto.bar/delete-account/</a> 의 안내대로 메일로 요청할 수 있습니다.</li>
<li><strong>이용 통계와 오류 정보는 Google Firebase로 갑니다. 앱 2.0부터는 더보기 › 앱 정보 › 이용 통계·오류 정보에서 각각 끌 수 있습니다</strong>(2.0 전의 판에는 끄는 설정이 없습니다). 일기 내용과 사진은 들어가지 않습니다. 다만 그날 받은 칵테일 종류, 감정 개수 같은 요약 값은 통계에 들어갑니다. 광고를 하지 않으며 광고식별자를 모으지 않습니다.</li>
<li>라운지는 <strong>만 14세 이상</strong>만 쓸 수 있습니다.</li>
</ul>
<p>이 요약은 이해를 돕기 위한 것이며, 자세한 내용은 아래 본문을 따릅니다.</p>
<hr />
<h2>1. 개인정보의 처리 목적</h2>
<p>회사는 다음 목적을 위해서만 개인정보를 처리합니다. 목적이 바뀌면 법에 따라 미리 알리고 필요한 절차를 밟습니다.</p>
<p>① <strong>앱 오류 진단과 문의 대응</strong><br />
앱에서 오류가 나면 원인을 찾고, 이용자의 문의(결제 문제 등)에 답하기 위해 처리합니다.</p>
<p>② <strong>골드(구독·평생 회원권) 결제 확인과 복원</strong><br />
결제가 유효한지 확인하고, 폰을 바꾸거나 앱을 다시 설치했을 때 골드를 되살리기 위해 처리합니다.</p>
<p>③ <strong>서비스 이용 통계</strong><br />
어떤 기능을 얼마나 쓰는지, 앱이 얼마나 안정적인지, 골드 결제가 어디서 막히는지 알아 서비스를 고치고 개선하기 위해 처리합니다. 일기 내용과 사진은 통계에 들어가지 않습니다. 광고나 다른 회사의 목적에는 쓰지 않습니다.</p>
<p>④ <strong>백업 (이용자가 직접 켠 경우만)</strong><br />
기록을 이용자 본인의 클라우드 저장소에 보관하기 위해 처리합니다.</p>
<p>⑤ <strong>칵테일 라운지 제공</strong><br />
라운지 계정을 만들고 로그인을 확인합니다. 친구를 맺고, 이용자가 고른 친구에게 그날의 잔·감정·라벨·스토리를 전합니다. Cheers(짠)를 판정하고 기록하며, Cheers 한 친구에게 댓글을 전하고, 칵테일 주문과 만들어 준 칵테일을 라운지 이용자에게 보여 주고(주문 글은 앱 언어로 번역합니다), 지난 주문을 주문한 사람에게 다시 보여 주고, 라운지 알림을 보냅니다.</p>
<p>⑥ <strong>라운지를 안전하게 운영</strong><br />
신고와 차단을 처리하고, 올라온 칵테일 주문을 운영자가 확인해 부적절하면 지우고, 부정 이용을 막고(칵테일 선물을 만드는 요청이 모지또 앱에서 왔는지 확인하는 일 포함), 필요하면 라운지 이용을 멈춥니다. 서버 장애를 고치고 보안을 지킵니다.</p>
<p>⑦ <strong>만 14세 이상 확인</strong><br />
라운지는 만 14세 이상만 쓸 수 있어 그 여부를 확인합니다.</p>
<p>⑧ <strong>칵테일 선물 전달</strong><br />
이용자가 만든 칵테일 선물을 링크를 받은 사람에게 보여 주기 위해 처리합니다.</p>
<p>회사는 위 목적에 필요한 최소한의 정보만 처리합니다.</p>
<hr />
<h2>2. 처리하는 개인정보 항목</h2>
<h3>가. 폰 안에 저장하는 정보</h3>
<p>일기 제목·본문·첨부 사진, 감정 기록과 감정을 누른 시각, 칵테일 결과, 라벨, 닉네임, 알림 시각 설정(몇 시인지는 이용 통계로 전송 — 제2항 라), 화면 잠금 비밀번호, 생체 인증 사용 설정, 쓰다 만 스토리(임시 저장), 앱 환경설정</p>
<ul>
<li>위 정보는 폰 안 저장소에만 있습니다. <strong>아래 나~바에 적은 경우를 빼고는</strong> 회사 서버로 보내지 않습니다.</li>
<li>라운지에 들고 가지 않은 날의 스토리·사진·라벨 이름, 지난 기록, 리포트, 검색어는 회사 서버로 보내지 않습니다. 다만 쉐-킷할 때마다 아래 값이 이용 통계(제2항 라)로 Google Firebase에 전송됩니다(Android·iOS 모두 · 앱 2.0부터는 이용 통계를 끄면 보내지 않습니다).
<ul>
<li>그날의 칵테일 종류</li>
<li>감정 개수와 긍정 감정 비율의 구간(정확한 수가 아니라 구간이며, 어떤 감정이었는지는 보내지 않습니다)</li>
<li>라벨을 붙였는지, 라벨 개수(그날 합계와 한 번에 붙인 최대 수), 가진 라벨 수의 구간</li>
<li>사진을 붙였는지</li>
<li>그 기록이 오늘 것인지와 며칠 전 것인지</li>
<li>쉐-킷한 시간대(몇 시인지만)</li>
<li>기록 알림이 켜졌는지와 알림 시각(몇 시인지만)</li>
<li>(Android) Google Drive 백업을 쓰는지</li>
</ul></li>
<li>생체 인증(얼굴·지문)으로 잠금을 풀 때는 폰의 시스템이 확인합니다. 앱은 성공했는지만 받고, 얼굴·지문 정보는 받지 않습니다.</li>
<li>홈·잠금 화면 위젯은 폰 안의 기록만 읽어 그림을 그립니다. 통신하지 않습니다.</li>
</ul>
<h3>나. 오류 진단과 문의 대응을 위해 회사 서버로 보내는 정보 (Android)</h3>
<p>닉네임, 기기 식별자, 오류 메시지와 오류가 난 위치, 앱 버전, 운영체제 버전, 결제 관련 오류인 경우 주문번호</p>
<ul>
<li>백업 복원이 거부된 경우에는 거부 이유와 해당 날짜만 보내고, 일기 내용은 보내지 않습니다. (예전 판 앱이 보낸 기록에 일기 내용이 섞여 있으면 서버가 저장하기 전에 날짜만 남기고 지웁니다.)</li>
<li>Android 앱은 기록 알림이 울리거나 자동 백업이 돌다가 생긴 오류도 앱을 열지 않은 때에 보냅니다.</li>
<li>※ 기기 식별자는 Android 기기 고유값(ANDROID_ID)을 되돌릴 수 없게 바꾼 값입니다. 앱을 지우면 폰에 저장된 값은 사라지지만, <strong>앱을 다시 설치하면 같은 값이 다시 만들어집니다.</strong> 폰을 초기화하면 바뀝니다. 이 값은 아래 라의 오류 정보에도 쓰일 수 있습니다.</li>
<li>※ iOS 앱은 이 항목의 정보를 보내지 않습니다. 다만 아래 라의 오류 정보(비정상 종료 기록 등)는 iOS 앱도 Google Firebase로 보냅니다.</li>
</ul>
<h3>다. 골드 결제 확인을 위해 회사 서버로 보내는 정보 (Android)</h3>
<p>닉네임, 결제 확인용 구매 토큰, 상품 종류(구독 또는 평생 회원권)</p>
<ul>
<li>※ iOS 앱은 폰 안에서 결제를 확인합니다. 결제 정보를 회사 서버로 보내지 않습니다.</li>
</ul>
<h3>라. 서비스 이용 통계와 오류 정보 (자동 수집, Android·iOS — 앱 2.0부터는 끌 수 있습니다)</h3>
<p>회사는 Google Firebase의 분석 도구(Google Analytics for Firebase)와 오류 수집 도구(Firebase Crashlytics)를 씁니다. 앱 2.0부터 끌 수 있는 것은 이용 통계와 오류 정보입니다. 아래 원격 설정의 기본 전달은 끌 수 없습니다(제7항).</p>
<ul>
<li><strong>앱 이용 기록</strong>: 기능을 썼는지, 기록한 시간대, 알림·백업 설정 여부와 알림 시각(몇 시인지만), 받은 칵테일 종류, 감정 개수와 긍정 감정 비율의 구간(감정의 종류는 넣지 않습니다), 라벨 개수와 가진 라벨 수의 구간, 사진을 붙였는지, 라운지 이용 단계와 결과(칵테일 주문을 보고, 남기고, 만들어 준 것 포함 — 이름·글·라벨 이름·검색어는 넣지 않습니다), 칵테일 선물을 열고 만들고 보낸 횟수와 고른 마음·칵테일을 직접 골랐는지·한 마디를 썼는지·보낸 앱 종류(이름·한 마디·링크는 넣지 않습니다), 화면 이동 기록(Android), 백업·복원 결과(성공·실패 종류, 걸린 시간·파일 크기·기록 수의 구간), 기록 알림이 울렸는지와 늦은 정도, 라운지 알림을 받았는지. Android 앱은 앱을 열지 않은 때에도 이용 통계를 보냅니다. 기록 알림이 울릴 때, 자동 백업이 돌 때, 라운지 알림을 받을 때 그 결과를 보냅니다. 기록 알림이 울릴 때는 그때의 정확한 알람 권한과 앱 절전 상태도 함께 보냅니다. 폰을 다시 켜거나, 앱이 업데이트되거나, 시간 설정이 바뀌는 등으로 앱이 화면 없이 켜질 때에도 앱 설정 상태와 정확한 알람 권한을 다시 적습니다. 이 값도 앱을 열지 않은 때 보내질 수 있습니다.</li>
<li><strong>앱 설정 상태</strong>: 골드 회원 여부, 칵테일 색 설정, 자동 백업 사용 여부, 라벨 사용 여부, 쉐-킷을 얼마나 자주 하는지(단계로만), 가니시 보유·착용 등</li>
<li><strong>기기 정보</strong>: 기기 모델, 운영체제 버전, 언어, 시간대, 앱 설치 식별값(앱 인스턴스 ID), Android의 경우 정확한 알람 권한과 앱 절전 상태(대기 버킷·백그라운드 제한), 2.0 전의 iOS 앱의 경우 앱 공급자용 기기 식별값(IDFV — iOS 앱 2.0부터는 보내지 않습니다)</li>
<li><strong>대략적인 위치</strong>: 접속 IP 주소로 추정한 나라·도시 (정확한 위치는 모으지 않습니다)</li>
<li><strong>오류(비정상 종료) 정보</strong>: 기기 모델, 운영체제, 메모리·저장 공간 상태, 설치 식별값, 오류 직전의 앱 이용 기록, Android의 경우 일부 기록에는 나 항목의 기기 식별자. 오류 수집 도구는 앱이 꺼지지 않았을 때에도 아래를 보냅니다.
<ul>
<li>앱을 켤 때마다 남는 세션 기록(시작 시각·설치 식별값·앱·기기 정보 — 오류 없이 쓴 비율을 셉니다, Android·iOS)</li>
<li>iOS 앱 2.0부터: 백업·복원이 실패했을 때 그 실패 종류 코드(일기 내용과 파일 이름은 보내지 않습니다)</li>
</ul></li>
<li><strong>원격 설정</strong>: 앱이 켜질 때 기능 켜짐·꺼짐과 최소 버전 값을 Google Firebase에서 받아 옵니다. 이때 설치 ID와 그 인증 정보, 앱 정보(앱 판·빌드 번호·패키지 이름), 기기 정보(운영체제 판, 언어, 기기에 설정한 나라, 시간대)가 전달됩니다. 인터넷으로 받아 오기 때문에 접속 IP 주소도 Google에 전달됩니다. 이 가운데 설치 ID와 그 인증 정보, 앱·기기 정보, 접속 IP 주소 전달은 앱이 작동하는 데 필요해 끌 수 없습니다(제7항). 이용 통계를 보내는 경우(이용 통계를 끄지 않은 경우)에는 앱을 처음 연 시각과 위 '앱 설정 상태'(골드 회원 여부 등)도 함께 전달됩니다.</li>
</ul>
<p>※ 회사는 광고를 하지 않으며 광고식별자를 모으지 않습니다. 이용자를 다른 회사 앱·웹사이트와 이어 추적하지 않습니다.</p>
<h3>마. 백업을 켠 경우</h3>
<ul>
<li><strong>Android — Google Drive 백업</strong>: 일기 전문과 첨부 사진이 담긴 백업 파일이 <strong>이용자 본인의 Google Drive</strong> 안 앱 전용 공간에 저장됩니다. 이 공간은 모지또 앱만 쓸 수 있고, <strong>회사도 볼 수 없습니다.</strong> 연결한 구글 메일 주소는 폰 안에만 저장합니다.</li>
<li><strong>iOS — iCloud 자동 백업</strong>: 기본은 꺼져 있습니다. 켜면 일기 전문과 사진이 담긴 백업 파일이 <strong>이용자 본인의 iCloud Drive</strong> 안 앱 전용 공간에 가장 최근 것 하나만 남습니다. 파일 앱에는 보이지 않으며, <strong>회사도 볼 수 없습니다.</strong></li>
<li><strong>파일로 백업</strong>: 이용자가 직접 고른 곳(다른 앱, 파일 등)에 백업 파일을 저장합니다. 회사 서버는 거치지 않습니다.</li>
<li>※ iPhone의 iCloud 기기 백업에는 모지또의 일기도 포함될 수 있습니다. 이는 Apple이 처리하며 앱이 보내는 것이 아닙니다.</li>
</ul>
<h3>바. 칵테일 라운지를 쓰는 경우 (로그인한 이용자만)</h3>
<p>라운지는 로그인한 이용자에게만 열립니다. 로그인하지 않으면 라운지는 아무 정보도 서버로 보내지 않습니다(로그인 없이 쓰는 칵테일 선물은 아래 카를 보세요). 라운지 정보는 <strong>대한민국(서울)</strong> 의 서버에 저장합니다(로그인 기록과 알림은 제7항을 보세요).</p>
<p><strong>1) 라운지 계정</strong></p>
<ul>
<li>로그인 수단의 식별자: 카카오 회원번호, 구글 사용자 번호, 애플 사용자 번호 중 로그인한 것 (자세한 내용은 아래 아)</li>
<li>구글로 로그인한 경우: 구글 계정의 메일 주소·이름·프로필 사진 주소 (Google Firebase 인증 기록에 저장됩니다. 라운지 서버의 데이터베이스에는 옮기지 않습니다)</li>
<li>라운지 내부 번호, 라운지 이름(앱 닉네임과 같습니다), 초대 코드, 초대장 링크(앱 2.4부터 — 링크를 만든 시각, 그때 입고 있던 가니시와 들고 있던 칵테일, 앱 언어)</li>
<li>가입 시각, 마지막으로 이용한 날(로그인한 채 앱을 연 날 하루 한 번 기록)</li>
<li>만 14세 이상임을 확인한 시각(생년월일은 받지 않습니다)</li>
<li>이용약관에 동의하고 개인정보처리방침을 확인한 시각과 그 판(版, 이번 판은 2026-12-29)</li>
<li>라운지 알림 설정</li>
</ul>
<p>※ 로그인한 채로 앱 닉네임을 바꾸면 라운지 이름도 함께 바뀝니다. 친구들이 가진 이름도 함께 바뀝니다(차단 목록·신고 기록에 남은 이름은 그때 이름 그대로입니다).</p>
<p><strong>2) 라운지에 들고 간 날의 잔</strong></p>
<ul>
<li>그날의 칵테일, 쉐-킷한 시각, 일기의 날짜, 잔 모양·색, 입고 있는 가니시</li>
<li>그날 감정의 종류와 횟수</li>
<li>친구마다 고른 공유 범위</li>
<li><strong>감정을 누른 시각은 보내지 않습니다.</strong></li>
</ul>
<p>※ 라운지에 들어가면 그날 감정의 종류와 횟수가 서버에 저장됩니다. 친구에게는 Cheers를 하고, 그 친구에게 '감정' 이상을 보여 주기로 한 경우에만 보입니다.</p>
<p><strong>3) 고른 친구가 있을 때만 올라가는 라벨·스토리·사진</strong></p>
<ul>
<li>라벨 이름과 개수, 그 라벨을 붙인 감정: '라벨' 이상을 보여 줄 친구를 1명 이상 골랐을 때만</li>
<li>스토리 제목·본문·사진: '스토리'를 보여 줄 친구를 1명 이상 골랐을 때만</li>
<li>그 잔을 들고 들어간 폰에서 쓴 그날 기록만 올라갑니다. 볼 친구가 0명이 되면 그 자리에서 지웁니다.</li>
<li><strong>사진</strong>: 서버가 저장하기 전에 새로 다시 만들고(긴 변이 1280픽셀보다 크면 줄입니다), <strong>위치 정보 등 사진에 붙은 부가 정보(EXIF)를 지운 사본만</strong> 저장합니다. 원본은 저장하지 않습니다.</li>
</ul>
<p><strong>4) 친구·Cheers·차단</strong></p>
<ul>
<li>친구 목록: 친구의 라운지 이름, 친구가 된 날, 친구에게 고른 공유 범위, Cheers 횟수</li>
<li>친구 요청: 보낸 사람의 라운지 이름, 보낸 시각, 그때 입고 있던 가니시</li>
<li>Cheers 기록: 두 잔이 처음 부딪힌 시각, 두 사람의 칵테일과 일기 날짜, 잔 모양·색. <strong>감정은 담지 않습니다.</strong> 다만 칵테일 종류는 그날 감정에서 정해집니다.</li>
<li>Cheers 댓글(앱 2.1부터): Cheers 한 친구에게 남긴 글(최대 200자)과 선물한 칵테일, 남긴 시각과 고친 시각. 쓴 사람과 받은 친구의 Cheers 기록에 함께 저장됩니다.</li>
<li>Cheers 판정 기록: Cheers가 된 시각, 두 잔의 쉐-킷 시각 (Cheers를 판정하는 데만 씁니다. 마지막 Cheers부터 24시간 뒤 지웁니다)</li>
<li>차단 목록: 차단한 상대의 라운지 이름(차단할 때 이름), 차단한 때, 친구였는지, 신고로 차단했는지, 차단 직전에 그 상대에게 고른 공유 범위</li>
</ul>
<p><strong>5) 신고와 이용 정지</strong></p>
<ul>
<li>신고 기록: 신고한 사람과 신고된 사람의 라운지 내부 번호, 신고된 사람의 그때 이름, 신고 사유(정해진 항목 중 선택 — 직접 쓰는 칸은 없습니다), 신고 시각</li>
<li>신고 증거: 신고한 순간 신고한 사람이 볼 수 있던(공유 범위와 Cheers 기준, 스토리 본문은 전체) 상대의 라벨 이름·스토리 제목·본문·사진 사본, 칵테일, 일기 날짜, 상대가 신고한 사람에게 남긴 Cheers 댓글(최근 50개까지), 칵테일 주문에서 신고한 경우 신고한 그 주문의 글이나 만들어 준 칵테일과 한마디 (감정은 신고 증거에 담지 않습니다)</li>
<li>이용 정지 기록: 신고 누계, 라운지 이용 정지 여부와 시각, 운영자 메모</li>
</ul>
<p><strong>6) 알림</strong></p>
<ul>
<li>알림을 받을 폰의 주소(푸시 알림 토큰), 폰 종류(Android·iOS), 등록 시각 — 한 사람당 폰 10대까지</li>
<li>알림 발송 기록: 누가 누구에게 어떤 종류의 알림을 언제 보냈는지 (하루 알림 횟수 제한용)</li>
</ul>
<p>※ 알림 토큰은 라운지에 로그인한 뒤에만 만들고 등록합니다.</p>
<p><strong>7) 부정 이용 방지</strong></p>
<ul>
<li>기능별 요청 횟수 (하루 단위, 너무 잦은 요청을 막기 위해)</li>
</ul>
<p><strong>8) 칵테일 주문</strong></p>
<ul>
<li>주문: 주문하면서 고른 감정의 종류와 횟수, 적은 글(20~200자)과 그 번역(앱 언어 5개), 주문한 시각</li>
<li>만들어 준 칵테일: 고른 칵테일, 한마디(최대 200자 — 쓰지 않으면 담지 않습니다), 그때 입고 있던 가니시, 만든 시각</li>
<li>누가 주문하고 만들었는지는 라운지 내부 번호로 저장합니다. 화면에는 라운지 이름만 보입니다.</li>
<li><strong>번역</strong>: 다른 언어를 쓰는 이용자도 읽을 수 있게 주문 글을 Google의 번역 서비스로 옮깁니다. 글만 보내고 이름은 보내지 않습니다. 한마디는 번역하지 않습니다.</li>
<li><strong>운영자 확인</strong>: 주문이 올라오거나 글이 바뀌면 운영자가 확인할 수 있게 그 글과 한국어 번역, 주문 번호를 운영자의 텔레그램으로 보냅니다. 신고된 주문이나 한마디도 같습니다. 라운지 이름과 감정은 보내지 않습니다.</li>
</ul>
<p>※ 주문할 때 고르는 감정과 글은 그 자리에서 새로 고르고 적은 것입니다. 일기의 감정과 글은 가져오지 않습니다.</p>
<h3>사. 서버 접속 기록 (자동 생성)</h3>
<p>앱이 회사 서버(라운지, 위 나·다의 서버)와 통신할 때, 그리고 칵테일 선물·초대장 링크를 웹 브라우저로 열 때 다음이 자동으로 기록됩니다.</p>
<p>접속 IP 주소, 앱·기기 정보(사용자 에이전트 — iOS는 앱 빌드 번호와 운영체제 판이 들어 있습니다), 요청 시각, 호출한 기능 이름, 앱 종류·판(오류 진단 기록), 라운지 내부 번호(라운지의 경우)</p>
<ul>
<li>라운지 서버 기록에는 이름·감정·글·알림 토큰·카카오 회원번호를 남기지 않습니다. 오류 진단과 결제 확인 기록(위 나·다)에는 닉네임이 함께 남으며 30일 뒤 지워집니다. 라운지 서버 접속 기록은 법에 따라 3개월 보관한 뒤 지웁니다(제3항).</li>
</ul>
<h3>아. 다른 곳에서 받는 정보 (간편 로그인)</h3>
<p>라운지에 로그인할 때 이용자가 고른 로그인 서비스에서 다음을 받습니다.</p>
<div class="table-wrap"><table class="cols-3">
<thead><tr><th>로그인 서비스</th><th>회사가 받는 정보</th><th>받지 않는 정보</th></tr></thead>
<tbody>
<tr><td>카카오 (주식회사 카카오)</td><td>카카오 회원번호</td><td>닉네임·프로필 사진·메일 주소 (회사 서버는 회원번호만 꺼내 쓰고 나머지는 저장하지 않습니다)</td></tr>
<tr><td>구글 (Google LLC)</td><td>구글 사용자 번호, 메일 주소, 이름, 프로필 사진 주소</td><td>—</td></tr>
<tr><td>애플 (Apple Inc.)</td><td>애플 사용자 번호</td><td>이름·메일 주소 (요청하지 않습니다)</td></tr>
</tbody>
</table></div>
<ul>
<li>카카오 회원번호는 그대로 쓰지 않고 바꾼 값으로 저장하지만, 회원번호를 처리하는 것으로 봅니다.</li>
<li>카카오로 로그인할 때 카카오 앱·SDK가 로그인에 필요한 기기 정보(앱·운영체제 판, 기기 모델 등)를 카카오에 보낼 수 있습니다. 이는 카카오의 개인정보처리방침을 따릅니다.</li>
</ul>
<h3>자. 처리 근거</h3>
<p>「개인정보 보호법」 제22조제3항에 따라, 동의 없이 처리하는 정보와 그 근거를 아래처럼 나누어 밝힙니다.</p>
<div class="table-wrap"><table class="cols-3">
<thead><tr><th>무엇을 위해</th><th>근거</th><th>항목</th></tr></thead>
<tbody>
<tr><td>라운지 계정·로그인, 친구 맺기, 고른 친구에게 잔·감정·라벨·스토리·사진 전달, Cheers, 칵테일 주문, 라운지 알림</td><td>제15조제1항제4호(계약 이행 — 로그인 화면에서 이용약관에 동의하고 맺은 라운지 이용계약)</td><td>2-바 1)~4)·6)·8), 2-아</td></tr>
<tr><td>신고·차단 처리, 이용 정지, 칵테일 주문의 운영자 확인, 부정 이용 방지</td><td>제15조제1항제4호(계약 이행). 계정을 지운 뒤에도 남기는 신고 기록·신고 증거(최대 90일)는 제15조제1항제6호(정당한 이익 — 신고 확인과 같은 사람의 악용 방지)</td><td>2-바 5)·7)·8)</td></tr>
<tr><td>서버 보안</td><td>제15조제1항제6호(정당한 이익 — 서버를 공격과 부정 이용에서 지키는 데 필요한 범위에서만)</td><td>2-사</td></tr>
<tr><td>법령에 따른 보존(골드 결제·분쟁 기록, 라운지 서버 접속 기록)</td><td>제15조제1항제2호(법령상 의무 — 「전자상거래 등에서의 소비자보호에 관한 법률」 제6조, 「통신비밀보호법」 제15조의2)</td><td>제3항 끝 '법령에 따라 따로 보존하는 정보'</td></tr>
<tr><td>오류 진단과 문의 대응</td><td>제15조제1항제4호</td><td>2-나</td></tr>
<tr><td>골드 결제 확인과 복원</td><td>제15조제1항제4호</td><td>2-다</td></tr>
<tr><td>오류 정보, 원격 설정</td><td>제15조제1항제4호(계약 이행 — 앱이 제대로 작동하도록 오류를 찾아 고치고, 기능 켜짐·꺼짐과 최소 버전 값을 받는 데 필요)</td><td>2-라 오류(비정상 종료) 정보, 원격 설정(처음 연 시각과 앱 설정 상태는 빼고)</td></tr>
<tr><td>서비스 이용 통계(제1항 ③)</td><td>제15조제1항제6호(정당한 이익 — 서비스를 고치고 개선하는 데 필요한 범위에서만 처리합니다. 일기 글·사진·이름은 넣지 않고, 개수·비율은 구간으로 묶으며, 광고에 쓰지 않습니다. 원하지 않으면 제11항 ⑤의 방법으로 거부할 수 있습니다)</td><td>2-라 앱 이용 기록·앱 설정 상태·기기 정보·대략적인 위치, 원격 설정을 받을 때 함께 가는 처음 연 시각과 앱 설정 상태</td></tr>
<tr><td>백업</td><td>이용자가 직접 켠 경우 이용자 본인 저장소에 보관 — 제15조제1항제4호</td><td>2-마</td></tr>
<tr><td>메일로 받은 문의·신고·요청 처리</td><td>제15조제1항제4호(이용자의 요청에 따른 조치). 이용자가 아닌 사람이 권리 침해를 알려 온 경우는 제15조제1항제6호</td><td>2-차</td></tr>
<tr><td>칵테일 선물 만들기와 전달</td><td>제15조제1항제4호(이용자의 요청에 따른 조치 — '선물하기'를 눌러 요청한 선물을 만들어 링크를 받은 사람에게 보여 주는 데 필요)</td><td>2-카</td></tr>
<tr><td>칵테일 선물의 앱 확인과 부정 이용 방지</td><td>제15조제1항제6호(정당한 이익 — 서버를 도배와 부정 이용에서 지키는 데 필요한 범위에서만)</td><td>2-카</td></tr>
</tbody>
</table></div>
<ul>
<li><strong>이용 통계 끄기</strong>: 앱 2.0부터는 더보기 › 앱 정보 › 이용 통계·오류 정보에서 이용 통계를 끌 수 있습니다. 끄면 통계 수집을 멈추고, 이 폰의 통계 식별값과 사용자 속성을 지워 새 식별값으로 바꿉니다. 그래서 이미 보낸 정보와 더는 이어지지 않습니다. 이미 보낸 정보는 그 자리에서 지워지지 않고, 제3항의 기간이 지나면 지워집니다. 꺼도 앱의 기능은 모두 그대로 쓸 수 있습니다. 2.0 전의 모든 판에는 앱 안에서 끄는 설정이 없습니다. 자세한 방법은 제11항 ⑤에 적었습니다.</li>
</ul>
<h3>차. 메일로 문의·신고·요청을 보낸 경우</h3>
<p>보낸 메일 주소, 메일에 적은 내용(라운지 이름, 로그인한 방법, 구글 메일 주소, 신고·이의 내용, 법정대리인의 삭제 요청이면 법정대리인임을 확인하는 데 필요한 최소한의 자료(주민등록번호는 받지 않습니다) 등)</p>
<ul>
<li>이 정보는 그 문의·신고·요청을 처리하고 답하는 데만 씁니다.</li>
<li>보관 기간은 제3항에 적었습니다. 골드 결제·환불·이용에 관한 불만·분쟁 메일은 법에 따라 3년 보관합니다.</li>
</ul>
<h3>카. 칵테일 선물을 보내거나 받는 경우 (앱 2.4부터 · 로그인 없이 씁니다)</h3>
<p>칵테일 선물은 친구에게 링크로 칵테일 한 잔을 보내는 기능입니다. 라운지에 로그인하지 않아도 쓸 수 있습니다. '선물하기'를 누를 때만 아래 정보를 서버(<strong>대한민국 서울</strong>)로 보냅니다.</p>
<ul>
<li><strong>선물에 담는 것</strong>: 고른 마음(여섯 가지 중 하나), 칵테일, 보내는 사람 이름(앱 닉네임 — 없으면 담지 않습니다), 그때 입고 있던 모지또 옷(가니시), 한 마디(최대 200자 — 쓰지 않으면 담지 않습니다), 앱 언어, 만든 시각</li>
<li><strong>누가 보냈는지는 저장하지 않습니다.</strong> 선물을 라운지 계정이나 폰과 잇지 않습니다. 그래서 보낸 선물은 앱에서 거두거나 고칠 수 없고, 만든 때부터 30일 뒤 지워집니다. 그 전에 지우고 싶으면 선물 링크를 적어 <a href="mailto:mojitto.bar@gmail.com">mojitto.bar@gmail.com</a> 으로 요청해 주세요.</li>
<li><strong>앱 확인</strong>: 선물을 만드는 요청이 모지또 앱에서 왔는지 확인합니다. 이때 Android는 Google Play, iPhone은 Apple의 확인 기능이 앱과 기기가 정상인지 살피고, 그 결과로 Google Firebase(App Check)가 내준 확인표를 요청에 실어 보냅니다. 확인표에는 이용자가 누구인지 담기지 않습니다. 회사 서버는 확인표가 맞는지만 보고 저장하지 않습니다.</li>
<li><strong>부정 이용 방지</strong>: 너무 잦은 요청을 막기 위해 접속 IP 주소와 확인표를 알아볼 수 없게 바꾼 값별로 요청 횟수를 셉니다(한 시간 단위).</li>
<li><strong>받는 사람</strong>: 선물 링크를 웹 브라우저로 열면 선물을 보여 주려고 회사 서버에 요청하며, 이때 서버 접속 기록(위 사)이 남습니다. 선물 페이지는 쿠키와 분석 도구를 쓰지 않습니다.</li>
</ul>
<hr />
<h2>3. 개인정보의 처리 및 보유 기간</h2>
<p>회사는 아래 기간이 지나면 지체 없이 지웁니다. 라운지 정보는 10분마다 도는 정리 작업이 지우고, 일부는 만료 표시(TTL)로 한 번 더 지웁니다. 만료 표시로만 지우는 정보는 정해진 기간보다 <strong>최대 하루</strong> 늦게 지워질 수 있습니다.</p>
<div class="table-wrap"><table class="cols-2">
<thead><tr><th>정보</th><th>보유 기간</th></tr></thead>
<tbody>
<tr><td>폰에 저장된 정보</td><td>앱을 지울 때까지 (iOS는 아래 ※ 참고)</td></tr>
<tr><td>백업 파일 (Google Drive·iCloud·파일)</td><td>이용자 본인 저장소에 있으며, 이용자가 지울 때까지. 앱을 지워도 남습니다</td></tr>
<tr><td>오류 진단·문의 대응 기록 (2-나)</td><td>수집한 날부터 30일</td></tr>
<tr><td>골드 결제 확인 기록 (2-다)</td><td>수집한 날부터 30일</td></tr>
<tr><td>서버 접속 기록 (2-사) — 오류 진단·결제 확인 서버</td><td>수집한 날부터 30일</td></tr>
<tr><td>〃 — 라운지 서버</td><td>수집한 날부터 3개월(정리 작업 때문에 며칠 더 남을 수 있습니다 · 아래 ※ 법령에 따라 따로 보존하는 정보)</td></tr>
<tr><td>메일 문의·신고·요청 (2-차)</td><td>마지막으로 메일을 주고받은 날부터 1년</td></tr>
<tr><td>〃 — 라운지 계정 삭제 요청 메일</td><td>삭제를 마치고 답장한 날부터 30일 (그 뒤에는 처리한 날짜와 결과만 남기며, 누구의 요청인지는 남기지 않습니다)</td></tr>
<tr><td>〃 — 골드 결제·환불·이용에 관한 불만·분쟁 메일</td><td>처리를 마친 날부터 3년 (아래 ※ 법령에 따라 따로 보존하는 정보)</td></tr>
<tr><td>〃 — 법정대리인임을 확인하려고 받은 자료</td><td>확인을 마치면 바로 지웁니다</td></tr>
<tr><td>서비스 이용 통계 (2-라)</td><td>통계 도구 안: 이벤트 2개월, 사용자 단위 정보 14개월(모두 수집한 날부터 · 기간이 끝난 자료는 Google이 한 달에 한 번 지워 최대 한 달 더 남을 수 있습니다) · 분석용 사본: 수집한 날부터 60일</td></tr>
<tr><td>오류(비정상 종료) 정보 (2-라)</td><td>오류 수집 도구 안: 수집한 날부터 90일이 지나면 지우기 시작합니다 · 분석용 사본: 수집한 날부터 60일</td></tr>
<tr><td>설치 식별자(Firebase 설치 ID, 2-라)</td><td>삭제를 요청할 때까지. 요청한 날부터 180일 안에 지웁니다</td></tr>
<tr><td><strong>라운지</strong> — 그날의 잔·감정·라벨·스토리·사진 (내 기록과 친구에게 간 사본)</td><td>그 잔으로 <strong>처음 들어간 때부터 24시간</strong></td></tr>
<tr><td>〃 — 위 정보를 그 자리에서 지우는 경우</td><td>라운지 나가기, 그날 기록 삭제, 공유 범위를 미공개로 바꾸기, 친구 끊기, 차단, 볼 친구가 0명이 될 때 <strong>즉시</strong></td></tr>
<tr><td>〃 — 처음 들어간 시각 기록</td><td>25시간</td></tr>
<tr><td>〃 — 친구 요청</td><td>보낸 날부터 14일 (수락·거절하면 즉시, 탈퇴하면 탈퇴 정리 때 함께)</td></tr>
<tr><td>〃 — Cheers 판정 기록</td><td>마지막 Cheers부터 24시간</td></tr>
<tr><td>〃 — 친구 목록, Cheers 기록, Cheers 댓글, 차단 목록</td><td>친구를 끊거나, 차단을 풀거나, 탈퇴할 때까지 (댓글은 쓴 사람이 지우면 그때 지웁니다. 받은 사람이 지우면 받은 사람 쪽에서만 지웁니다)</td></tr>
<tr><td>〃 — 칵테일 주문(감정·글·번역)과 그 주문에 만들어 준 칵테일·한마디</td><td><strong>주문한 사람이 주문을 지우거나 탈퇴할 때까지</strong> (다른 이용자에게는 주문한 때부터 24시간 동안만 보입니다. 고쳐도 늘어나지 않습니다. 운영자가 지우면 즉시 지우고, 쓴 사람의 이용이 정지되면 아직 24시간이 지나지 않은 것을 즉시 지웁니다. 주문을 지우면 받은 칵테일도 함께 지웁니다. 만들어 준 칵테일은 만든 사람이 지우거나 탈퇴해도 지웁니다)</td></tr>
<tr><td>〃 — 운영자의 텔레그램으로 보낸 주문 글·한마디</td><td>최대 한 달</td></tr>
<tr><td>〃 — 라운지 계정(로그인 식별자, 라운지 이름, 초대 코드, 확인 기록, 알림 설정, 마지막 이용일)</td><td>탈퇴할 때까지</td></tr>
<tr><td>〃 — 초대장 링크</td><td>만든 때부터 7일 (초대 코드를 새로 받거나 탈퇴하는 등으로 그 전에 쓸 수 없게 될 수 있습니다)</td></tr>
<tr><td>〃 — 신고 기록</td><td>마지막 신고부터 <strong>90일</strong></td></tr>
<tr><td>〃 — 신고 증거</td><td>그 신고부터 <strong>90일</strong></td></tr>
<tr><td>〃 — 이용 정지 기록</td><td>탈퇴할 때까지</td></tr>
<tr><td>〃 — 알림 토큰</td><td>로그아웃·탈퇴할 때, 또는 그 토큰이 더는 쓰이지 않을 때까지</td></tr>
<tr><td>〃 — 알림 발송 기록</td><td>24시간</td></tr>
<tr><td>〃 — 요청 횟수 기록</td><td>하루</td></tr>
<tr><td>〃 — Google Firebase 인증 기록</td><td>탈퇴하면 즉시 지웁니다. Google의 백업에서는 180일 안에 지워집니다. 로그인할 때의 IP 주소는 Google이 몇 주 보관합니다</td></tr>
<tr><td><strong>칵테일 선물</strong> (2-카) — 선물에 담은 마음·칵테일·이름·모지또 옷·한 마디</td><td>만든 때부터 <strong>30일</strong></td></tr>
<tr><td>〃 — 요청 횟수 기록</td><td>하루</td></tr>
</tbody>
</table></div>
<ul>
<li>※ <strong>통계·오류 정보</strong>: 위 기간이 지나면 자동으로 지워집니다. 다만 누구인지 알 수 없게 합계만 낸 숫자(통계 도구의 기본 보고서, 회사가 따로 남기는 날짜별 이용자 수 등)는 개인정보가 아니어서 기간 뒤에도 남을 수 있습니다.</li>
<li>※ <strong>오래 쓰지 않은 라운지 계정</strong>: 지금은 따로 정리하지 않고 이용자가 탈퇴할 때까지 보관합니다. 정리 기준을 새로 정하면 시행하기 전에 앱과 이 방침으로 미리 알립니다.</li>
<li>※ <strong>iOS에서 앱을 지운 경우</strong>: 라운지 로그인 정보 일부가 폰의 키체인(iOS 보안 저장소)에 남을 수 있습니다. 앱을 다시 설치해도 로그인하지 않은 것으로 봅니다.</li>
<li>※ <strong>앱을 지워도 라운지 계정은 지워지지 않습니다.</strong> 계정을 지우려면 제12항의 방법으로 탈퇴해 주세요.</li>
<li>※ <strong>법령에 따라 따로 보존하는 정보</strong> — 아래 정보는 다른 정보와 나누어 보관하고, 기간이 지나면 지웁니다.
<ul>
<li>골드 결제·환불·이용에 관한 불만·분쟁 처리 기록(보낸 메일 주소, 메일 내용, 처리 결과): 3년 — 「전자상거래 등에서의 소비자보호에 관한 법률 시행령」 제6조제1항제4호</li>
<li>골드 계약·해지·환불과 결제 기록 — Google Play·App Store 가 회사에 주는 판매 보고서(상품, 결제·환불 날짜, 금액, 구매한 나라, 그리고 보고서에 있는 경우 주문 번호): 5년 — 같은 시행령 제6조제1항제2호·제3호. 이름·메일 주소·결제 수단 정보는 들어 있지 않습니다.</li>
<li>라운지 서버 접속 기록(접속 IP 주소, 접속 시각, 호출한 기능, 앱·기기 정보, 라운지 내부 번호): 3개월 — 「통신비밀보호법」 제15조의2, 같은 법 시행령 제41조제2항제2호</li>
</ul></li>
</ul>
<hr />
<h2>4. 라운지에서 다른 사람에게 보이는 정보</h2>
<p>라운지는 이용자가 고른 친구에게 그날의 잔을 보여 주는 기능입니다. 무엇을 누구에게 보일지는 이용자가 정합니다. 다만 칵테일 주문은 친구가 아닌 라운지 이용자에게도 보입니다. 아래 표의 사람들(초대장·칵테일 선물 링크를 로그인 없이 여는 사람과, 칵테일 주문으로 나를 보는 사람은 빼고)에게는 앱이 나를 알아보는 데 쓰는 라운지 내부 번호(무작위 문자열)도 함께 전달됩니다.</p>
<div class="table-wrap"><table class="cols-2">
<thead><tr><th>누구에게</th><th>무엇이</th></tr></thead>
<tbody>
<tr><td>내 잔을 보여 주기로 고른 친구</td><td>라운지 이름, 그날의 칵테일·잔, 가니시, 일기 날짜, 잔이 사라지기까지 남은 시간(이 값으로 내가 그 잔으로 라운지에 처음 들어온 시각을 알 수 있습니다)</td></tr>
<tr><td>〃 서로 잔을 보낸 그 친구와 Cheers 한 뒤, '감정' 이상을 고른 경우</td><td>그날 감정의 종류와 횟수</td></tr>
<tr><td>〃 '라벨' 이상을 고른 경우</td><td>라벨 이름과 개수 (라벨을 붙인 감정 포함)</td></tr>
<tr><td>〃 '스토리'를 고른 경우</td><td>스토리 제목·본문·사진</td></tr>
<tr><td>친구</td><td>라운지 이름, 그 친구와 나의 Cheers 횟수와 Cheers 기록(처음 부딪힌 날·각자의 칵테일)</td></tr>
<tr><td>〃 그 친구와 Cheers 한 경우</td><td>그날 칵테일을 만든(쉐-킷) 시각 — 앱 화면에는 나오지 않지만 친구 계정의 기록에 담깁니다 (Cheers 판정에만 씁니다. 마지막 Cheers부터 24시간이 지나면 자동으로 지워집니다. 실제로 지워지기까지 하루 더 걸릴 수 있습니다)</td></tr>
<tr><td>〃 그 친구에게 Cheers 댓글을 남긴 경우</td><td>내가 남긴 글과 선물한 칵테일, 남긴 시각</td></tr>
<tr><td>내가 친구 요청을 보낸 사람</td><td>라운지 이름, 그때 입고 있던 가니시 (최대 14일)</td></tr>
<tr><td>내 초대 코드를 입력한 사람 (로그인한 누구나)</td><td>라운지 이름</td></tr>
<tr><td>내 초대장 링크를 가진 사람 (로그인하지 않은 사람 포함)</td><td>라운지 이름, 링크를 만들 때 입고 있던 가니시와 들고 있던 칵테일의 잔 모양·색 (최대 7일)</td></tr>
<tr><td>내 칵테일 선물 링크를 가진 사람 (로그인하지 않은 사람 포함)</td><td>선물에 담은 이름, 모지또 옷(가니시), 고른 마음, 칵테일, 한 마디 (최대 30일). 메신저의 링크 미리보기에는 이름과 모지또 옷만 나옵니다</td></tr>
<tr><td>라운지에 로그인한 모든 이용자(친구가 아닌 사람 포함 · 서로 차단한 사이는 빼고) — 내가 칵테일을 주문한 경우</td><td>라운지 이름, 주문하면서 고른 감정의 종류와 횟수, 적은 글과 그 번역, 주문한 때 (최대 24시간)</td></tr>
<tr><td>〃 내가 칵테일을 만들어 준 경우</td><td>라운지 이름, 만들어 준 칵테일과 잔, 가니시, 한마디, 만든 때 (주문한 때부터 24시간까지. 그 뒤에는 주문한 사람에게만, 그 사람이 주문을 지우거나 탈퇴할 때까지)</td></tr>
<tr><td>내가 칵테일을 만들어 준 사람의 폰 알림</td><td>내 라운지 이름, 주문 번호, 알림 종류 (라운지 내부 번호·칵테일·한마디는 넣지 않습니다)</td></tr>
<tr><td>나를 차단한 사람</td><td>차단할 때의 내 라운지 이름</td></tr>
<tr><td>친구, 그리고 내가 친구 요청을 보낸 사람의 폰 알림</td><td>내 라운지 이름, 라운지 내부 번호, 알림 종류 (칵테일·감정·스토리는 넣지 않습니다)</td></tr>
</tbody>
</table></div>
<ul>
<li>친구에게 보인 내용은 그 친구의 폰 화면에 나타납니다. 친구가 화면을 캡처하는 등의 방법으로 남기는 것은 회사가 막거나 거둘 수 없습니다. 보여 줄 친구와 범위를 신중하게 골라 주세요.</li>
<li>공유 범위는 라운지 안에서 친구마다 언제든 바꿀 수 있습니다. 미공개로 바꾸면 그 친구에게서 그 자리에서 내려갑니다.</li>
<li>초대 코드는 친구를 맺기 위한 것입니다. 코드를 받은 사람은 내 라운지 이름을 볼 수 있으니, 필요하면 앱에서 새 코드로 바꿀 수 있습니다.</li>
<li>초대장 링크와 칵테일 선물 링크는 받은 사람이 다른 사람에게 다시 보낼 수 있고, 그러면 그 사람도 볼 수 있습니다. 칵테일 선물의 한 마디에는 남이 봐도 괜찮은 말만 써 주세요.</li>
<li>칵테일 주문의 글과 한마디는 모르는 사람도 봅니다. 이름·연락처처럼 누구인지 알 수 있는 내용은 쓰지 말아 주세요. 내 주문은 앱에서 언제든 지울 수 있고, 주문한 때부터 24시간 안에는 고칠 수도 있습니다. 내가 만들어 준 칵테일은 그 24시간 안에 앱에서 고치거나 지울 수 있고, 그 뒤에는 <a href="mailto:mojitto.bar@gmail.com">mojitto.bar@gmail.com</a> 으로 요청하면 지웁니다.</li>
</ul>
<p><strong>공유 카드 (Cheers 카드·오늘의 코스터)</strong><br />
이용자가 공유 단추를 누르면, 카드 그림·영상을 폰에서 만들어 이용자가 고른 앱(인스타그램 스토리 등)으로 바로 넘깁니다. 회사 서버는 거치지 않습니다. Cheers 카드에는 두 사람의 라운지 이름, 몇 번째 Cheers인지, 두 칵테일의 이름과 잔, 두 사람의 모지또(가니시), 날짜, 감정에서 나온 색(친구의 색은 친구가 감정을 보여 준 경우에만)이 담깁니다. 스토리·라벨·사진은 담기지 않습니다. 감정의 이름과 횟수는 글자로 적지 않지만, 잔 무늬와 바탕 색이 그날 감정과 횟수를 반영합니다. 공유한 카드는 이용자가 보낸 곳에 남으며 회사가 거둘 수 없습니다.</p>
<hr />
<h2>5. 개인정보의 제3자 제공</h2>
<p>회사는 이용자의 개인정보를 제3자에게 제공하지 않습니다. 다만 「개인정보 보호법」 제18조제2항 각 호에 해당하는 경우(법률에 특별한 규정이 있는 경우, 급박한 생명·신체의 이익을 위해 필요한 경우 등)는 예외입니다. 아동·청소년 성착취물처럼 법에 따라 신고해야 하는 내용은 관계 기관에 신고합니다.</p>
<p>제4항처럼 라운지에서 이용자가 고른 친구에게, 또는 이용자가 남긴 칵테일 주문이 라운지 이용자에게 보이는 것은, 이용자의 요청에 따라 서비스를 제공하는 것입니다. 회사가 따로 정보를 넘기는 것이 아닙니다.</p>
<hr />
<h2>6. 개인정보 처리의 위탁</h2>
<p>회사는 서비스를 위해 다음과 같이 개인정보 처리 업무를 맡깁니다.</p>
<div class="table-wrap"><table class="cols-2">
<thead><tr><th>맡는 곳</th><th>맡기는 일</th></tr></thead>
<tbody>
<tr><td><strong>Google LLC</strong></td><td>앱 오류 수집·서비스 이용 통계(Firebase Analytics·Crashlytics, 분석용 사본 보관), 라운지 로그인 인증과 계정 기록 보관(Firebase Authentication), 라운지 데이터·칵테일 선물·사진 저장과 서버 운영(Cloud Firestore·Cloud Storage·Cloud Run — 서울), 칵테일 주문 글 번역(Cloud Translation), 칵테일 주문 알림을 운영자에게 넘기기(Cloud Pub/Sub), 서버 기록 보관(Cloud Logging), 푸시 알림 발송(Firebase Cloud Messaging), 원격 설정 전달(Firebase Remote Config), 칵테일 선물 요청이 모지또 앱에서 왔는지 확인(Firebase App Check · Android는 Google Play의 앱·기기 확인), 골드 결제 확인(Google Play), 문의 메일 받기·보관(Gmail)</td></tr>
<tr><td><strong>Apple Inc.</strong></td><td>iPhone 푸시 알림 전달(Apple 푸시 알림 서비스 — 알림에 보낸 사람의 라운지 이름이 실립니다), iPhone에서 칵테일 선물 요청이 모지또 앱에서 왔는지 확인(App Attest)</td></tr>
<tr><td><strong>Apple Services Pte. Ltd.</strong></td><td>골드 결제 처리(iOS)</td></tr>
<tr><td><strong>Telegram Messenger Inc.</strong></td><td>새 칵테일 주문과 신고된 주문·한마디를 운영자에게 알리기(텔레그램 봇 — 글과 한국어 번역, 주문 번호만)</td></tr>
</tbody>
</table></div>
<ul>
<li>회사가 개인정보 처리를 맡긴 곳(통계 도구·SDK 포함)은 이 방침에서 약속한 것과 같거나 그 이상의 수준으로 개인정보를 보호합니다. 회사는 이를 계약으로 정하고 관리·감독합니다. 다만 문의 메일함(Gmail)은 지금 개인용 계정이라, 이런 처리 약관 대신 Google 의 일반 서비스 약관과 개인정보처리방침을 따릅니다. 텔레그램(Telegram Messenger Inc.)도 이런 처리 약관 대신 텔레그램의 약관과 개인정보처리방침을 따릅니다.</li>
<li>맡는 곳이나 맡기는 일이 바뀌면 이 방침으로 알립니다.</li>
<li><strong>카카오·구글·애플 로그인</strong>은 위탁이 아니라, 이용자가 고른 로그인 서비스에서 정보를 받는 것입니다(제2항 아). 각 회사의 로그인 처리는 그 회사의 개인정보처리방침을 따릅니다. 다만 Google은 위 표처럼 로그인 기록 보관(Firebase Authentication)을 맡는 수탁자이기도 합니다.</li>
<li>백업을 켜면 기록이 이용자 본인의 Google Drive(Android) 또는 iCloud(iOS) 계정에 저장됩니다. 이 저장은 회사 서버를 거치지 않으며, 이용자가 Google·Apple 과 맺은 약관에 따라 관리됩니다.</li>
</ul>
<hr />
<h2>7. 개인정보의 국외 이전</h2>
<p>라운지의 데이터베이스·사진 저장소·서버는 <strong>대한민국(서울)</strong> 에 있습니다. 다만 아래 정보는 위탁에 따라 국외에서 처리·보관됩니다.</p>
<ul>
<li><strong>근거</strong>: 「개인정보 보호법」 제28조의8제1항제3호가목 — 서비스를 제공(계약 이행)하는 데 필요한 처리를 국외에 맡기거나 국외에 보관하는 경우로서, 같은 조 제2항의 사항을 이 방침에 공개합니다. 이용 통계도 같은 근거로 이 방침에 공개합니다. 앱 2.0부터는 이용 통계와 오류 정보의 이전을 앱에서 끌 수 있습니다(아래 '국외 이전을 거부하는 방법과 그 결과'). Firebase·Google Cloud를 맡은 Google LLC는 회사가 맡긴 일에만 정보를 씁니다. 회사는 Google이 통계 정보를 자기 제품 개선이나 업계 비교에 쓰게 하는 데이터 공유 설정을 모두 꺼 두었습니다.</li>
<li><strong>이전 시기와 방법</strong>: 앱을 쓸 때 정보통신망으로, 암호화된 통신으로 보냅니다. Android 앱은 앱을 열지 않은 때에도 같은 방법으로 보냅니다. 기록 알림·자동 백업·라운지 알림의 결과, 기록 알림이 울릴 때의 정확한 알람 권한·앱 절전 상태, 앱이 화면 없이 켜질 때 다시 적는 앱 설정 상태(제2항 라)가 그렇습니다. 그때 생긴 오류 진단 기록(제2항 나)과 오류 정보도 앱을 열지 않은 때 보내질 수 있습니다. 오류 진단 기록·결제 확인 기록·서버 접속 기록(제2항 나·다·사)은 회사 서버가 받아 기록할 때 전달됩니다. 라운지 알림은 회사 서버가 알림을 보낼 때 전달됩니다. 메일은 이용자가 회사에 보낼 때 전달되며, 전달 구간의 암호화 여부는 보내는 메일 서비스에 따라 다릅니다.</li>
</ul>
<div class="table-wrap"><table class="cols-5">
<thead><tr><th>이전받는 자 (연락처)</th><th>나라</th><th>이전하는 항목</th><th>이용 목적</th><th>보유 기간</th></tr></thead>
<tbody>
<tr><td>Google LLC (<a href="mailto:googlekrsupport@google.com">googlekrsupport@google.com</a>) — Firebase Authentication</td><td>미국</td><td>라운지 로그인 식별자(카카오 로그인은 라운지 내부 번호만), 구글 로그인의 메일 주소·이름·프로필 사진 주소, 로그인할 때의 IP 주소·기기 정보</td><td>라운지 로그인 인증</td><td>탈퇴까지 (백업에서는 180일 안에 삭제, IP는 몇 주)</td></tr>
<tr><td>Google LLC — Firebase Cloud Messaging</td><td>미국 등 Google 데이터센터나 Google Cloud 리전이 있는 나라(목록: <a href="https://www.google.com/about/datacenters/locations/">https://www.google.com/about/datacenters/locations/</a> · <a href="https://cloud.google.com/about/locations">https://cloud.google.com/about/locations</a>)</td><td>알림 토큰, 알림 내용(보낸 사람의 라운지 이름과 라운지 내부 번호, 받는 사람의 내부 번호, 알림 종류 — 칵테일 주문 알림에는 보낸 사람의 내부 번호 대신 주문 번호)</td><td>라운지 알림 발송</td><td>알림 토큰: Google은 삭제를 요청받을 때까지 보관하고, 요청받은 뒤 180일 안에 운영·백업 시스템에서 지웁니다(라운지에서 로그아웃하거나 탈퇴하면 앱이 삭제를 요청합니다) · 알림 내용: 폰에 전달될 때까지 보관합니다(전달하지 못하면 최대 4주)</td></tr>
<tr><td>Google LLC — Cloud Logging</td><td>미국 등 Google 데이터센터가 있는 나라(저장 위치를 정하지 않음 · 목록: <a href="https://www.google.com/about/datacenters/locations/">https://www.google.com/about/datacenters/locations/</a>)</td><td>서버 접속 기록(2-사), 오류 진단 기록(2-나), 결제 확인 기록(2-다), 라운지 내부 번호</td><td>서버 운영·오류 진단·보안</td><td>30일 (라운지 서버 접속 기록의 3개월 보관분은 서울 보관함에 따로 둡니다)</td></tr>
<tr><td>Google LLC — Firebase Crashlytics·Analytics·Remote Config</td><td>미국 등 Google 데이터센터나 Google Cloud 리전이 있는 나라(목록: <a href="https://www.google.com/about/datacenters/locations/">https://www.google.com/about/datacenters/locations/</a> · <a href="https://cloud.google.com/about/locations">https://cloud.google.com/about/locations</a>)</td><td>서비스 이용 통계와 오류 정보(세션 기록 포함), 원격 설정 요청(설치 ID와 그 인증 정보, 앱·기기 정보, 접속 IP 주소 — 이용 통계를 끄지 않은 경우 처음 연 시각과 앱 설정 상태도)(2-라)</td><td>서비스 개선·오류 수정·앱 설정 전달</td><td>제3항과 같음(원격 설정 요청은 제3항의 설치 식별자 줄과 같음)</td></tr>
<tr><td>Google LLC — 분석용 사본(BigQuery)</td><td>미국</td><td>서비스 이용 통계와 오류 정보(2-라)</td><td>서비스 개선·오류 수정</td><td>제3항과 같음</td></tr>
<tr><td>Google LLC — Google Play 결제 확인</td><td>미국 등 Google 데이터센터가 있는 나라(목록: <a href="https://www.google.com/about/datacenters/locations/">https://www.google.com/about/datacenters/locations/</a>)</td><td>구매 토큰, 상품 종류</td><td>골드 결제 확인</td><td>제3항과 같음</td></tr>
<tr><td>Apple Inc. (<a href="https://www.apple.com/kr/legal/privacy/contact/">https://www.apple.com/kr/legal/privacy/contact/</a>) — Apple 푸시 알림 서비스</td><td>미국 등 Apple 서버가 있는 나라(Apple은 미국·EU·영국과 글로벌 CBPR 참여국에 서버를 둔다고 밝힙니다)</td><td>알림 토큰, 알림 내용(보낸 사람의 라운지 이름과 라운지 내부 번호, 받는 사람의 내부 번호, 알림 종류 — 칵테일 주문 알림에는 보낸 사람의 내부 번호 대신 주문 번호)</td><td>iPhone 라운지 알림 전달</td><td>바로 전달하지 못하면(폰이 꺼져 있거나 인터넷에 연결되지 않은 때) 최대 30일 동안 맡아 두었다가 전달합니다. 앱마다 한 건만 맡아 둡니다. 그 밖의 보관은 Apple 방침에 따릅니다.</td></tr>
<tr><td>Apple Services Pte. Ltd.(대한민국 지사 개인정보 보호 팀: <a href="mailto:privacyoffice_korea@apple.com">privacyoffice_korea@apple.com</a> · 02-737-0448) — App Store 결제</td><td>싱가포르(운영 법인) · 미국·EU·영국 또는 글로벌 CBPR 참여국에 있는 Apple 서버</td><td>결제 정보(이용자가 App Store에서 Apple에 직접 입력하며 회사는 받지 않습니다)</td><td>골드 결제(iOS)</td><td>Apple 방침에 따름</td></tr>
<tr><td>Google LLC — Gmail (문의 메일함)</td><td>미국 등 Google 데이터센터가 있는 나라(목록: <a href="https://www.google.com/about/datacenters/locations/">https://www.google.com/about/datacenters/locations/</a>)</td><td>보낸 메일 주소, 메일에 적은 내용(2-차)</td><td>문의·신고·요청을 받고 답하기, 보관</td><td>제3항과 같음</td></tr>
<tr><td>Google LLC — Firebase App Check·Google Play (앱·기기 확인)</td><td>미국 등 Google 데이터센터가 있는 나라(목록: <a href="https://www.google.com/about/datacenters/locations/">https://www.google.com/about/datacenters/locations/</a>)</td><td>앱 식별값, 앱과 기기가 정상인지 살피는 데 쓰는 앱·기기 정보, 접속 IP 주소</td><td>칵테일 선물 요청이 모지또 앱에서 왔는지 확인</td><td>확인표는 발급 뒤 5분 동안만 쓸 수 있습니다. 그 밖은 Google 방침에 따름</td></tr>
<tr><td>Apple Inc. — App Attest (iPhone 앱·기기 확인)</td><td>미국 등 Apple 서버가 있는 나라(Apple은 미국·EU·영국과 글로벌 CBPR 참여국에 서버를 둔다고 밝힙니다)</td><td>앱 식별값, 폰이 만든 확인용 키와 그 확인 결과</td><td>iPhone에서 칵테일 선물 요청이 모지또 앱에서 왔는지 확인</td><td>Apple 방침에 따름</td></tr>
<tr><td>Google LLC — Cloud Translation·Cloud Pub/Sub</td><td>미국 등 Google 데이터센터가 있는 나라(처리 위치를 정할 수 없음 · 목록: <a href="https://www.google.com/about/datacenters/locations/">https://www.google.com/about/datacenters/locations/</a>)</td><td>칵테일 주문 글과 그 번역, 신고된 한마디, 주문 번호</td><td>주문 글 번역, 운영자에게 알리기</td><td>번역: 번역하는 동안만 메모리에 잠깐 둡니다 · 알리기: 전달하면 지웁니다(전달하지 못하면 최대 1일)</td></tr>
<tr><td>Telegram Messenger Inc. (문의: <a href="https://telegram.org/privacy">https://telegram.org/privacy</a>)</td><td>네덜란드 등 Telegram 데이터센터가 있는 나라(Telegram은 전체 목록을 밝히지 않습니다)</td><td>칵테일 주문 글과 그 한국어 번역, 신고된 한마디, 주문 번호</td><td>운영자가 칵테일 주문을 확인하기</td><td>최대 한 달</td></tr>
</tbody>
</table></div>
<p><strong>국외 이전을 거부하는 방법과 그 결과</strong></p>
<ul>
<li>라운지: 라운지에 로그인하지 않거나 라운지 계정을 탈퇴하면 위 라운지 항목은 더 이전되지 않습니다. 그 경우 라운지를 쓸 수 없습니다. 일기는 계속 쓸 수 있습니다.</li>
<li>라운지 알림만 원하지 않으면 앱 안 라운지 알림 설정에서 끌 수 있습니다.</li>
<li>통계·오류 정보: 앱 2.0부터는 더보기 › 앱 정보 › 이용 통계·오류 정보에서 이용 통계와 오류 정보를 각각 끌 수 있습니다. 이용 통계를 끄면 그때부터 이전되지 않습니다. 이때 앱은 이 폰의 통계 식별값과 사용자 속성을 지워 새 식별값으로 바꿉니다. 그래서 이미 보낸 정보와 이어지지 않습니다. 오류 정보는 같은 곳에서 끄면 늦어도 앱을 다시 열 때부터 이전되지 않습니다. 다만 끄기 전에 이미 보낼 준비를 마친 오류 보고·세션 기록(인터넷이 연결되지 않아 아직 나가지 못한 것)은 인터넷이 연결되면 전송될 수 있습니다. 어느 쪽이든 이미 보낸 정보는 그 자리에서 지워지지 않고, 제3항의 기간이 지나면 지워집니다. 어느 쪽을 꺼도 앱의 기능은 그대로 쓸 수 있습니다. 다만 오류 정보를 끄면 그 폰에서 오류가 나도 회사가 알 수 없어 원인을 찾아 고치기 어려울 수 있습니다. 2.0 전의 모든 판에는 앱 안에서 끄는 설정이 없습니다. 그 판에서 원하지 않으면 2.0이 나온 뒤 업데이트해서 끄거나, 앱을 지우면 그 뒤로는 이전되지 않습니다. 일기는 폰에만 있으니 지우기 전에 꼭 백업해 주세요.</li>
<li>원격 설정: 앱이 켜질 때 받아 오는 원격 설정(제2항 라) 가운데 설치 ID와 앱·기기 정보, 접속 IP 주소 전달은 앱이 작동하는 데 필요해 끌 수 없습니다(처음 연 시각과 앱 설정 상태는 이용 통계를 끄면 함께 빠집니다).</li>
<li>오류 진단 기록(제2항 나 — 회사 서버 원격 로그): 앱이 작동하는 데 필요해 끌 수 없습니다(Android).</li>
<li>결제: 골드를 결제하지 않으면 결제 정보는 이전되지 않습니다.</li>
<li>칵테일 선물의 앱 확인: 칵테일 선물을 만들지 않으면 이전되지 않습니다. 그 밖의 기능은 그대로 쓸 수 있습니다.</li>
<li>칵테일 주문의 번역과 운영자 확인: 칵테일을 주문하지 않고, 만들어 주는 칵테일에 한마디를 쓰지 않으면 이전되지 않습니다. 라운지의 다른 기능은 그대로 쓸 수 있습니다.</li>
<li>문의 메일: 메일을 보내지 않으면 이전되지 않습니다. 신고·차단·계정 삭제는 앱 안에서 할 수 있고, 이의 제기·열람 요구·앱을 쓸 수 없을 때의 계정 삭제 요청은 제16항의 전화로도 할 수 있습니다.</li>
</ul>
<hr />
<h2>8. 만 14세 미만 아동의 개인정보</h2>
<ul>
<li><strong>칵테일 라운지는 만 14세 이상만 쓸 수 있습니다.</strong> 라운지에 로그인할 때 만 14세 이상인지 확인하고, 확인하지 않으면 로그인할 수 없습니다. 회사는 확인한 시각만 기록하고 생년월일은 받지 않습니다.</li>
<li>회사는 만 14세 미만 아동의 라운지 정보를 알면서 처리하지 않습니다. 만 14세 미만이 라운지 계정을 만든 사실을 알게 되면(법정대리인이 알려 온 경우 포함) 그 계정을 지웁니다.</li>
<li>일기 등 라운지가 아닌 기능은 나이를 묻지 않습니다. 이 기능들은 제2항 가~마의 정보와, 나·다를 보낼 때 생기는 서버 접속 기록(제2항 사)만 처리합니다. 라운지 정보(제2항 바·아)는 처리하지 않습니다. 메일로 문의하면 제2항 차의 정보도, 칵테일 선물을 보내면 제2항 카의 정보도 처리합니다.</li>
<li>이용 통계와 오류 정보(제2항 라)는 앱 2.0부터 더보기 › 앱 정보 › 이용 통계·오류 정보에서 끌 수 있습니다. 법정대리인이 아동의 폰에서 꺼도 됩니다. 꺼도 앱의 기능은 모두 그대로 쓸 수 있습니다. 다만 원격 설정을 받을 때의 설치 ID·앱·기기 정보·접속 IP 주소 전달과 Android 앱의 오류 진단 기록(제2항 나)은 끌 수 없습니다(제7항).</li>
<li>만 14세 미만 아동의 법정대리인은 아동의 개인정보에 대해 제11항의 권리를 행사할 수 있습니다.</li>
</ul>
<hr />
<h2>9. 민감한 내용이 공개될 수 있는 경우와 공개하지 않는 방법</h2>
<p>① 회사는 건강 등 민감정보를 따로 묻거나 모으지 않습니다. 다만 모지또는 감정을 기록하는 앱이라, 이용자가 라벨 이름이나 스토리의 글·사진에 건강 등 민감한 내용을 직접 적었다면 '라벨' 이상(라벨 이름)이나 '스토리'(글·사진)를 고른 친구에게 그 내용이 보일 수 있습니다. 칵테일 주문의 글이나 한마디에 적었다면 친구가 아닌 라운지 이용자에게도 보입니다.</p>
<p>② <strong>공개하지 않는 방법</strong></p>
<ul>
<li>공유 범위는 라운지에 들어갈 때, 그리고 그 뒤 언제든 친구마다 고를 수 있습니다(미공개·감정·라벨·스토리). 낮추거나 미공개로 바꾸면 그 친구에게서 그 자리에서 내려갑니다.</li>
<li>'라벨' 이상을 고른 친구가 없으면 라벨 이름이, '스토리'를 고른 친구가 없으면 스토리가 서버에 올라가지 않습니다.</li>
<li>라운지에서 나가면 그날 잔(감정·라벨·스토리·사진)을 바로 지웁니다.</li>
<li>칵테일 주문은 직접 남길 때만 올라갑니다. 앱에서 지우면 바로 내려갑니다.</li>
</ul>
<hr />
<h2>10. 자동화된 결정 — 라운지 이용 자동 정지</h2>
<ul>
<li>서로 다른 이용자 5명 이상이 한 계정을 신고하면, 그 계정의 라운지 이용이 사람의 확인 없이 자동으로 멈춥니다. 이는 신고가 쌓인 계정이 다른 이용자에게 닿지 않게 하기 위한 것입니다.</li>
<li>이 판단에는 신고 누계(서로 다른 신고자 수)만 씁니다. 신고 내용(라벨·스토리 등)은 자동 판단에 쓰지 않습니다.</li>
<li>칵테일 주문에서 들어온 신고는 이 수에 넣지 않습니다. 운영자가 직접 확인합니다.</li>
<li>정지되면 그 계정의 라운지에 있는 잔과 친구에게 간 사본, 보낸 친구 요청, 칵테일 주문과 만들어 준 칵테일을 내립니다. 일기와 폰의 기록은 건드리지 않습니다.</li>
<li>정지된 이용자는 <a href="mailto:mojitto.bar@gmail.com">mojitto.bar@gmail.com</a> 으로 설명을 요구하거나 이의를 제기할 수 있습니다(제16항의 전화로도 할 수 있습니다). 이때 의견을 함께 낼 수 있습니다. 회사는 요구를 받은 날부터 30일 안에 사람이 다시 검토하고 결과를 알립니다.</li>
<li>운영자도 신고 내용을 확인한 뒤 이용을 정지하거나 풀 수 있습니다.</li>
</ul>
<hr />
<h2>11. 정보주체와 법정대리인의 권리·의무 및 행사 방법</h2>
<p>① <strong>폰의 기록</strong>: 앱 안에서 언제든 직접 보고, 고치고, 지울 수 있습니다.</p>
<p>② <strong>백업 파일</strong></p>
<ul>
<li>Google Drive: 앱의 백업 해제 기능이나 Google 계정 설정에서 지울 수 있습니다.</li>
<li>iCloud: 앱에서 자동 백업을 끄거나, iPhone 설정 › Apple 계정 › iCloud › 저장 공간 관리에서 지울 수 있습니다.</li>
</ul>
<p>③ <strong>라운지 정보는 앱 안에서 직접 관리할 수 있습니다.</strong></p>
<ul>
<li>친구마다 공유 범위 바꾸기(미공개 포함)</li>
<li>라운지에서 나가기(서버에서 그날 잔을 지움, 폰의 일기는 그대로)</li>
<li>그날 기록 삭제(폰의 일기와 서버의 잔을 함께 지움)</li>
<li>내 칵테일 주문과 내가 만들어 준 칵테일 고치기·지우기(주문한 때부터 24시간 안에. 내 주문 지우기는 언제든)</li>
<li>친구 끊기, 차단·신고, 라운지 알림 끄기, 로그아웃</li>
<li>라운지 계정 탈퇴(제12항)</li>
</ul>
<p>④ <strong>회사 서버의 정보</strong>(제2항 나·다·바·사)와 <strong>메일로 보내 주신 정보</strong>(제2항 차)에 대해 열람·정정·삭제·처리정지를 제16항의 연락처로 요구할 수 있습니다. 회사는 지체 없이 조치합니다.</p>
<ul>
<li>법정대리인이나 위임을 받은 대리인도 요구할 수 있습니다. 이 경우 위임 사실을 확인할 수 있는 자료를 요청할 수 있습니다.</li>
<li>다른 사람의 계정을 지우는 일이 없도록 본인 확인을 위한 질문을 할 수 있습니다.</li>
<li>법령에 따라 요구를 거절하거나 일부만 들어줄 때는 그 이유와 이의를 제기하는 방법을 함께 알립니다. 이의는 같은 연락처로 제기할 수 있으며, 회사는 다시 검토해 결과를 알립니다.</li>
<li>요구하는 방법은 정보를 모을 때보다 어렵지 않게 합니다.</li>
</ul>
<p>⑤ <strong>통계 수집을 원하지 않는 경우</strong>: 앱 2.0부터는 더보기 › 앱 정보 › 이용 통계·오류 정보에서 이용 통계를 끌 수 있고, 오류 정보도 같은 곳에서 끌 수 있습니다(오류 정보를 끄면 그 폰의 오류를 회사가 알 수 없어 고치기 어려울 수 있습니다). 이용 통계를 끄면 앱이 통계 수집을 멈추고, 그 폰의 통계 식별값과 사용자 속성을 지워 새 식별값으로 바꿉니다. 그래서 이미 보낸 정보와 더는 이어지지 않습니다. 이미 보낸 정보는 그 자리에서 지워지지 않고, 제3항의 기간이 지나면 지워집니다. 2.0 전의 모든 판에는 앱 안에서 끄는 설정이 없습니다. 그 판에서는 2.0이 나온 뒤 업데이트해서 끄거나, 앱을 지우면 그 뒤로는 보내지 않습니다(일기는 폰에만 있으니 지우기 전에 꼭 백업해 주세요). 처리정지는 제16항의 연락처로도 요구할 수 있습니다. 다만 회사는 어느 판이든 특정 폰의 전송을 멀리서 멈출 수 없습니다. 그래서 요구를 받은 날부터 10일 안에, 앱 2.0 이상이면 위 설정에서 끄는 방법을, 2.0 전의 판이면 업데이트해서 끄거나 앱을 지우는 방법을 그 이유와 함께 알립니다. 이미 보낸 정보는 회사가 그 폰의 정보를 찾을 수 있으면 요구를 받은 날부터 10일 안에 지우고, 찾을 수 없으면 그 이유를 알립니다. 찾지 못한 정보도 제3항의 기간이 지나면 지워집니다.</p>
<p>⑥ <strong>이용자의 의무</strong>: 이용자는 스토리 등에 다른 사람의 개인정보를 그 사람의 뜻에 반해 올리지 않아야 합니다. 라운지에서 본 친구의 정보를 친구의 뜻에 반해 퍼뜨리지 않아야 합니다(앱의 공유 기능으로 만든 Cheers 카드는 이용약관 제8조를 따릅니다).</p>
<hr />
<h2>12. 라운지 계정 삭제(탈퇴)</h2>
<p><strong>앱에서 바로 지우기</strong><br />
라운지 탭(이 탭이 없는 앱은 칵테일 탭 › 라운지) › 오른쪽 위 사람 모양 단추(내 라운지) › 아래쪽 계정 칸 › <strong>라운지 계정 탈퇴</strong> › 지우기 (더보기 › 칵테일 라운지로도 갈 수 있어요)<br />
누르는 즉시 로그아웃되고 친구들 화면에서도 내 잔이 내려갑니다. 애플로 로그인했다면 마지막에 애플 확인 창이 한 번 더 뜹니다. 그 창을 닫으면 탈퇴가 취소됩니다.</p>
<p><strong>앱 없이 요청하기</strong><br />
폰을 잃어버렸거나, 앱을 지웠거나, 로그인이 되지 않으면 <a href="https://mojitto.bar/delete-account/">https://mojitto.bar/delete-account/</a> 의 안내대로 <a href="mailto:mojitto.bar@gmail.com">mojitto.bar@gmail.com</a> 으로 요청할 수 있습니다(제16항의 전화로도 할 수 있습니다). 회사는 본인임을 확인한 뒤 지우고 답장합니다.</p>
<p><strong>지워지는 순서</strong></p>
<ul>
<li><strong>바로</strong>: 로그인 정보(Google Firebase 인증 기록과 로그인 상태), 초대 코드와 초대장 링크, 카카오 회원번호로 계정을 찾는 기록, 알림을 받을 주소(알림 토큰), 라운지에 있던 잔과 거기 올린 라벨·스토리·사진(친구 화면에서도 내려감), 칵테일 주문과 만들어 준 칵테일</li>
<li><strong>몇 분 뒤부터 차례로, 24시간 안에</strong>: 라운지 이름, 친구 관계, Cheers 기록과 댓글, 주고받은 친구 요청, 내 차단 목록, 공유 범위 설정, 내가 한 신고와 그 증거, 이용 정지 기록</li>
<li>지운 계정은 되돌릴 수 없습니다. 같은 방법으로 다시 로그인하면 아무것도 없는 새 계정이 만들어집니다.</li>
</ul>
<p><strong>탈퇴 뒤에도 남는 것</strong></p>
<ul>
<li>다른 사람이 나를 신고한 기록과 증거: 신고부터 최대 90일. 내 이름은 지웁니다. 신고를 처리하고 악용을 막기 위해서입니다.</li>
<li>다른 사람이 나를 차단한 기록: 그 사람의 차단 목록에 이름 없이 내부 번호로만 남습니다. 그 사람이 차단을 풀거나 탈퇴하면 사라집니다.</li>
<li>옛 친구 쪽 Cheers 판정 기록, 알림 발송 기록, 요청 횟수 기록: 최대 이틀 안에 자동으로 지워집니다.</li>
<li>라운지 서버 접속 기록: 3개월(「통신비밀보호법」에 따라 보관 · 정리 작업 때문에 며칠 더 남을 수 있습니다) · 그 밖의 서버 기록: 30일</li>
<li>메일로 탈퇴를 요청했다면 그 메일: 답장한 날부터 30일</li>
<li>보낸 칵테일 선물: 선물은 계정과 이어져 있지 않아 탈퇴와 상관없이 만든 때부터 30일 뒤 지워집니다. 먼저 지우려면 선물 링크를 적어 메일로 요청해 주세요.</li>
<li>Google Firebase 인증 기록의 Google 쪽 백업: 최대 180일</li>
</ul>
<p><strong>로그인 연결</strong></p>
<ul>
<li>애플로 로그인했다면, 탈퇴할 때 앱이 애플 로그인 연결 해제를 함께 요청합니다.</li>
<li>카카오로 로그인했다면, 탈퇴할 때 앱이 카카오 연결 끊기를 함께 요청합니다.</li>
<li>구글 연결은 앱이 끊지 않습니다. Google 계정 › 보안 › 타사 앱 및 서비스와의 연결에서 직접 끊을 수 있습니다.</li>
<li>연결 해제가 실패했을 때도 직접 끊을 수 있습니다(카카오: 카카오톡 설정 › 카카오계정 › 계정 이용 › 외부 서비스 · 애플: iPhone 설정 › Apple 계정(내 이름) › 로그인 및 보안 › Apple로 로그인).</li>
</ul>
<p><strong>골드와 일기</strong><br />
골드 회원권과 구독은 라운지 계정과 따로입니다. 탈퇴해도 지워지거나 해지되지 않습니다. 구독 해지는 Google Play·App Store의 구독 관리에서 해 주세요. 폰의 일기는 라운지 계정과 상관없이 그대로입니다.</p>
<hr />
<h2>13. 개인정보의 파기 절차 및 방법</h2>
<p>① 폰에 저장된 정보는 앱을 지우면 폰에서 지워집니다. 회사는 이에 관여하지 않습니다.</p>
<p>② 회사 서버의 정보는 제3항의 보유 기간이 지나거나 목적을 다하면 지체 없이 지웁니다.</p>
<ul>
<li>라운지 정보는 10분마다 도는 정리 작업이 보유 기간이 지난 것을 지웁니다. 만료 표시(TTL)와 저장소 수명 규칙이 한 번 더 지웁니다.</li>
<li>사진은 그 자리 삭제, 정리 작업, 저장소 수명 규칙으로 세 번 확인해 지웁니다.</li>
<li>문의 메일은 제3항의 기간이 지나면 5일 안에 메일함과 휴지통에서 지웁니다.</li>
</ul>
<p>③ 전자 파일 형태의 정보는 되살릴 수 없는 방법으로 지웁니다. 라운지 사진 저장소는 지운 파일을 따로 보관하는 기능(소프트 삭제)을 쓰지 않습니다.</p>
<p>④ 라운지 서버는 따로 백업을 만들지 않습니다. 다만 데이터베이스 기능상, 지운 정보가 최대 1시간 동안 시스템 안에 이전 상태로 남을 수 있습니다.</p>
<p>⑤ 탈퇴할 때의 파기는 제12항을 따릅니다.</p>
<p>⑥ 법령에 따라 보존해야 하는 정보는 다른 정보와 분리해 저장하고, 그 기간이 지나면 지웁니다. 지금 법령에 따라 따로 보존하는 정보와 그 근거·기간은 제3항 끝의 「법령에 따라 따로 보존하는 정보」에 적었습니다.</p>
<hr />
<h2>14. 개인정보의 안전성 확보 조치</h2>
<p>① <strong>필요한 것만 서버에 둡니다.</strong> 일기는 폰 안에만 있습니다. 라운지에는 이용자가 들고 간 그날의 잔 하나만 올라가고, 라벨·스토리·사진은 그것을 볼 친구를 고른 경우에만 올라갑니다. 칵테일 주문은 직접 남긴 경우에만 올라갑니다. 감정을 누른 시각은 보내지 않습니다. 라운지 서버 기록·라운지 알림·이용 통계에는 감정의 종류를 넣지 않습니다.</p>
<p>② <strong>짧게 보관합니다.</strong> 라운지의 잔과 내용은 처음 들어간 때부터 24시간이 지나면 지웁니다. 칵테일 주문은 주문한 때부터 24시간이 지나면 다른 사람에게 보이지 않습니다. 신고된 내용과 Cheers 기록, 칵테일 주문은 제3항의 기간만큼 남습니다.</p>
<p>③ <strong>사진의 위치 정보를 지웁니다.</strong> 서버가 사진을 다시 만들어 위치 정보 등 부가 정보 없이 저장하고, 원본은 저장하지 않습니다. 사진은 공개 주소 없이, 볼 자격이 있는지 매번 확인한 뒤에만 전달합니다.</p>
<p>④ <strong>본인 것만 읽게 합니다.</strong> 데이터베이스는 이용자가 자기 정보만 읽을 수 있게 하고, 쓰기는 서버만 합니다. 신고·이용 정지 기록은 이용자 앱이 읽을 수 없습니다.</p>
<p>⑤ <strong>친구의 내용을 폰에 남기지 않습니다.</strong> 친구에게서 받은 스토리·사진은 화면에 띄울 때만 메모리에서 쓰고, 폰 저장소나 캐시에 남기지 않습니다. Android에서는 사진 크게 보기 화면의 캡처를 막습니다.</p>
<p>⑥ <strong>암호화 통신을 씁니다.</strong> 앱과 서버가 주고받는 모든 정보는 암호화된 통신(HTTPS)으로 보냅니다.</p>
<p>⑦ <strong>기록을 최소로 남깁니다.</strong> 라운지 서버 기록에는 이름·감정·글·알림 토큰·카카오 회원번호를 남기지 않습니다. 오류 진단과 결제 확인 기록(제2항 나·다)에는 닉네임이 함께 남으며 30일 뒤 지워집니다. 로그인 서비스의 토큰은 서버에 저장하지 않습니다.</p>
<p>⑧ <strong>열람을 제한합니다.</strong> 회사는 라운지에 올라온 스토리와 사진을 서비스 운영 목적으로 열람하지 않으며, 신고 처리에 필요한 경우에 한해 신고된 내용만 확인합니다. 칵테일 주문은 모든 라운지 이용자가 보는 글이라, 올라오면 운영자가 글을 확인합니다.</p>
<p>⑨ <strong>접근 권한을 관리합니다.</strong> 개인정보를 처리하는 시스템의 접근 권한을 업무에 꼭 필요한 최소 인원에게만 줍니다.</p>
<p>⑩ <strong>관리 계획을 세워 지킵니다.</strong> 개인정보 보호를 위한 내부 관리계획을 세워 시행하고, 해마다 한 번 이상 지키고 있는지 점검합니다. 개인정보를 다루는 컴퓨터와 휴대폰은 저장 공간 전체를 암호화하고, 보안 업데이트를 바로 적용합니다.</p>
<hr />
<h2>15. 자동 수집 장치의 설치·운영 및 거부</h2>
<p>① 모지또 앱은 쿠키를 쓰지 않습니다. 광고를 하지 않으며, 광고식별자를 모으지 않습니다. (Android 앱은 통계 도구의 광고식별자 수집을 꺼 두었고, iOS 앱은 광고식별자를 쓰지 않는 통계 도구를 씁니다.) 웹사이트 mojitto.bar 도 쿠키와 분석 도구를 쓰지 않으며, 회사는 웹사이트 방문 기록을 따로 모으지 않습니다(칵테일 선물·초대장 링크를 열 때는 그 내용을 보여 주려고 회사 서버에 요청하며, 이때 서버 접속 기록(제2항 사)이 남습니다). 다만 웹사이트는 GitHub Pages(GitHub)가 띄우고 글꼴은 jsDelivr 에서 불러옵니다. 그래서 웹사이트를 열면 브라우저가 보내는 IP 주소 등 접속 정보가 두 서비스에 전달됩니다. 이 정보는 각 서비스가 보안이나 통계를 위해 자기 개인정보처리방침에 따라 처리하며, 회사는 이 정보를 받거나 보지 않습니다.</p>
<p>② 회사는 서비스 이용 통계와 오류 수집을 위해 Google Firebase의 도구를 앱에 넣어 둡니다. 모으는 항목은 제2항 라와 같습니다.</p>
<p>③ 앱이 회사 서버와 통신하면(칵테일 선물·초대장 링크를 웹으로 여는 것 포함) 서버 접속 기록(제2항 사)이 자동으로 남습니다. 서버를 운영하는 데 꼭 필요해 거부할 수 없습니다. Android 앱은 라운지를 쓰지 않아도 오류 진단 기록을 보내거나 골드 결제를 확인할 때 이 기록이 남습니다.</p>
<p>④ 통계 수집을 원하지 않는 경우: 제11항 ⑤를 보세요.</p>
<p>⑤ 회사는 이용자의 행태 정보를 맞춤형 광고에 쓰지 않으며, 다른 회사가 맞춤형 광고 목적으로 모으게 하지 않습니다. (통계 도구의 Google 신호 기능과, Google이 통계 정보를 자기 제품 개선이나 업계 비교에 쓰게 하는 데이터 공유 설정을 모두 꺼 두었습니다.)</p>
<hr />
<h2>16. 개인정보 보호책임자 및 열람 청구 접수·처리 부서</h2>
<p>① 회사는 개인정보 처리 업무를 총괄하고, 개인정보와 관련한 불만 처리와 피해 구제를 위해 아래와 같이 개인정보 보호책임자를 둡니다.</p>
<p>▶ 개인정보 보호책임자</p>
<ul>
<li>성명: 이준우(대표자)</li>
<li>연락처: <a href="mailto:mojitto.bar@gmail.com">mojitto.bar@gmail.com</a> · 010-5663-1891</li>
</ul>
<p>▶ 열람 청구를 받고 처리하는 곳</p>
<ul>
<li>개인정보 보호책임자 · <a href="mailto:mojitto.bar@gmail.com">mojitto.bar@gmail.com</a></li>
</ul>
<p>② 이용자는 개인정보 보호와 관련한 문의, 불만, 피해 구제, 라운지 계정 삭제를 위 연락처로 요청할 수 있습니다. 회사는 지체 없이 답하고 처리합니다.</p>
<hr />
<h2>17. 권익침해 구제 방법</h2>
<p>이용자는 개인정보 침해에 대한 구제를 받기 위해 아래 기관에 분쟁 해결이나 상담을 신청할 수 있습니다.</p>
<ul>
<li>개인정보 침해신고센터: (국번 없이) 118 / privacy.kisa.or.kr</li>
<li>개인정보 분쟁조정위원회: 1833-6972 / kopico.go.kr</li>
<li>대검찰청 사이버수사과: (국번 없이) 1301 / spo.go.kr</li>
<li>경찰청 사이버수사국: (국번 없이) 182 / ecrm.police.go.kr</li>
</ul>
<hr />
<h2>18. 그 밖의 사항</h2>
<ul>
<li>회사는 가명정보를 처리하지 않습니다.</li>
<li>회사는 수집 목적과 합리적으로 관련된 범위의 추가 이용·제공을 하지 않습니다.</li>
<li>회사는 국내대리인 지정 대상(국내에 주소나 영업소가 없는 사업자)에 해당하지 않습니다.</li>
</ul>
<hr />
<h2>19. 개인정보처리방침의 변경</h2>
<p>① 이 방침은 시행일부터 적용됩니다. 내용을 더하거나 빼거나 고칠 때는 시행 7일 전부터 앱이나 웹사이트로 알립니다. 다음 변경은 시행 30일 전부터 알립니다.</p>
<ol>
<li value="1">이미 모은 개인정보를 새 목적에 쓰거나, 다른 사람(제3자)에게 새로 주거나, 새로 국외로 옮기는 변경</li>
<li value="2">개인정보를 더 오래 보관하는 변경</li>
<li value="3">이용자가 새 기능을 따로 켜지 않아도 새로 모으게 되는 항목이 생기는 변경</li>
<li value="4">이용자의 권리를 줄이는 변경</li>
</ol>
<p>날수는 알린 날과 시행일을 빼고 셉니다. 라운지 계정이 있는 이용자에게는 앱 안 안내 등으로 따로 알립니다.</p>
<p>② 바뀐 내용은 바뀌기 전과 후를 비교해 공개합니다. → <a href="https://mojitto.bar/privacy/changes-2026-12-29/">https://mojitto.bar/privacy/changes-2026-12-29/</a> (2026년 12월 17일 개정의 비교 → <a href="https://mojitto.bar/privacy/changes-2026-12-17/">https://mojitto.bar/privacy/changes-2026-12-17/</a> · 2026년 11월 22일 개정의 비교 → <a href="https://mojitto.bar/privacy/changes-2026-11-22/">https://mojitto.bar/privacy/changes-2026-11-22/</a> · 2026년 11월 14일 개정의 비교 → <a href="https://mojitto.bar/privacy/changes-2026-11-14/">https://mojitto.bar/privacy/changes-2026-11-14/</a>)</p>
<p>③ 이전의 개인정보처리방침</p>
<ul>
<li>2026년 12월 17일 ~ 2026년 12월 28일 → <a href="https://mojitto.bar/privacy/2026-12-17/">https://mojitto.bar/privacy/2026-12-17/</a></li>
<li>2026년 11월 22일 ~ 2026년 12월 16일 → <a href="https://mojitto.bar/privacy/2026-11-22/">https://mojitto.bar/privacy/2026-11-22/</a></li>
<li>2026년 11월 14일 ~ 2026년 11월 21일 → <a href="https://mojitto.bar/privacy/2026-11-14/">https://mojitto.bar/privacy/2026-11-14/</a></li>
<li>2026년 7월 16일 ~ 2026년 11월 13일 → <a href="https://mojitto.bar/privacy/2026-07-16/">https://mojitto.bar/privacy/2026-07-16/</a></li>
<li>2020년 12월 8일 ~ 2026년 7월 15일 → <a href="https://mojitto.bar/privacy/2020-12-08/">https://mojitto.bar/privacy/2020-12-08/</a></li>
</ul>
<p>④ 이번 개정(2026년 12월 29일 시행)은 칵테일 주문 항목을 더한 것으로, ①에 따라 2026년 12월 21일에 알렸습니다.</p>
`,Ko=`<h1>Mojitto Privacy Policy</h1>
<p>Tapas (타파스) ("we", "us", or the "Company") sets out this Privacy Policy under the Personal Information Protection Act of the Republic of Korea, to protect your personal information and to handle any concerns about it quickly.</p>
<p>This policy applies to the Mojitto app (Android and iOS) and to the website mojitto.bar. On the stores we appear as "Tapas Maker" (Google Play) and "Junwoo Lee" (App Store, our representative).</p>
<p>This policy takes effect on December 29, 2026. (Announced on December 21, 2026)</p>
<p>If there is any difference between this English version and the Korean version, the Korean version prevails.</p>
<h2>At a glance</h2>
<ul>
<li><strong>Your diary stays on your phone.</strong> Unless you choose to show it to friends in the Lounge, your diary titles, entries and photos are not sent to our servers. The times you tapped emotions and your past records are not sent either.</li>
<li><strong>If you use the Cocktail Lounge, some things go to our servers.</strong> The Lounge is a feature you use by signing in with Kakao, Google or Apple. The cocktail and emotions of the day you bring into the Lounge, plus any labels, story and photos you choose to show to friends you pick, go to our servers in Seoul, Republic of Korea. <strong>We delete them 24 hours after you first enter the Lounge with that drink.</strong> However, reported content is kept for up to 90 days so we can review the report. Your Cheers history with a friend (both cocktails and the dates, and the comments you left each other) is kept until you are no longer friends. Your Lounge account (name and friend list) is kept until you delete it.</li>
<li><strong>Cocktail gifts are deleted after 30 days.</strong> When you send a friend a cocktail by link, the name, Mojitto outfit, cocktail and short message in the gift are kept on our servers in Seoul, Republic of Korea for 30 days and then deleted. We don't store who sent it. Anyone who has the link can see the gift.</li>
<li><strong>Cocktail orders can be seen by Lounge users who aren't your friends.</strong> When you order a cocktail in the Lounge, your Lounge name, the emotions you picked and the text you wrote are shown to everyone signed in to the Lounge. When you make a cocktail for someone, your Lounge name, the cocktail and your short message are shown. <strong>Other people stop seeing them 24 hours after the order was placed.</strong> After that, only the person who ordered can see the order under 'My orders', together with the cocktails and short messages they received, and we keep it until they delete the order or their account. You can delete your order at any time. Nothing is taken from your diary entries or emotions.</li>
<li><strong>You can delete your Lounge account in the app at any time.</strong> If you can't use the app, you can ask us by email by following <a href="https://mojitto.bar/delete-account/">https://mojitto.bar/delete-account/</a>.</li>
<li><strong>Usage statistics and crash information go to Google Firebase. From app version 2.0, you can turn each of them off in More › App Information › Usage Stats · Crash Info</strong> (versions before 2.0 have no setting to turn them off). They never include your diary entries or photos, but the statistics do include summary values such as the type of cocktail you got that day and how many emotions you tapped. We don't show ads and we don't collect advertising IDs.</li>
<li>The Lounge is only for people <strong>aged 14 or older</strong>.</li>
</ul>
<p>This summary is here to help you understand the policy. The full text below is what applies.</p>
<hr />
<h2>1. Why we process personal information</h2>
<p>We process personal information only for the purposes below. If a purpose changes, we will tell you in advance and follow the steps the law requires.</p>
<ol>
<li value="1"><strong>Diagnosing app errors and answering your questions</strong><br />
To find the cause when the app has an error, and to answer your questions (for example about payments).</li>
<li value="2"><strong>Checking and restoring Gold (subscription and lifetime membership)</strong><br />
To check that a payment is valid, and to restore Gold when you change phones or reinstall the app.</li>
<li value="3"><strong>Usage statistics</strong><br />
To learn which features are used and how often, how stable the app is, and where Gold purchases get stuck, so we can fix and improve the service. Your diary entries and photos are never part of these statistics. We don't use this for ads or for other companies' purposes.</li>
<li value="4"><strong>Backup (only if you turn it on)</strong><br />
To keep your records in your own cloud storage.</li>
<li value="5"><strong>Providing the Cocktail Lounge</strong><br />
To create your Lounge account and confirm your sign-in; to connect you with friends; to deliver the day's drink, emotions, labels and story to the friends you choose; to detect and record Cheers; to deliver comments to a friend you had Cheers with; to show cocktail orders and the cocktails made for them to Lounge users (order text is translated into the app's languages); to show past orders again to the person who placed them; and to send Lounge notifications.</li>
<li value="6"><strong>Keeping the Lounge safe</strong><br />
To handle reports and blocks, have an operator check cocktail orders and delete inappropriate ones, prevent misuse (including checking that a request to create a cocktail gift comes from the Mojitto app), and suspend Lounge use when necessary; and to fix server problems and keep our servers secure.</li>
<li value="7"><strong>Confirming you are 14 or older</strong><br />
The Lounge is only for people aged 14 or older, so we confirm this.</li>
<li value="8"><strong>Delivering cocktail gifts</strong><br />
To show a cocktail gift you created to the people who receive its link.</li>
</ol>
<p>We process only the minimum information needed for these purposes.</p>
<hr />
<h2>2. What personal information we process</h2>
<h3>A. Information stored on your phone</h3>
<p>Diary titles, entries and attached photos; emotion records and the times you tapped them; cocktail results; labels; your nickname; reminder times (the hour is sent as usage statistics — Section 2-D); your screen-lock passcode; your biometric-unlock setting; unfinished stories (drafts); app settings.</p>
<ul>
<li>This information stays in your phone's storage. <strong>Except for the cases described in B to F below</strong>, it is never sent to our servers.</li>
<li>Stories, photos and label names from days you did not bring into the Lounge, past records, reports and search terms are not sent to our servers. However, each time you SHAKE-IT, the values below are sent to Google Firebase as usage statistics (Section 2-D), on both Android and iOS (from app version 2.0, they are not sent if you turn off usage statistics).
<ul>
<li>the type of cocktail you got</li>
<li>your emotion count and share of positive emotions (as ranges, not exact numbers; which emotions you tapped is never sent)</li>
<li>whether labels are attached, the number of labels (that day's total and the most attached at once), and the range of how many labels you own</li>
<li>whether a photo is attached</li>
<li>whether the record is for today, or how many days back it is</li>
<li>the hour you shook it (hour only)</li>
<li>whether reminders are on, and the reminder hour (hour only)</li>
<li>(Android) whether you use Google Drive backup</li>
</ul></li>
<li>When you unlock the app with Face ID, Touch ID or fingerprint, your phone's system does the check. The app only learns whether it succeeded. It never receives your face or fingerprint data.</li>
<li>Home-screen and lock-screen widgets only read records on your phone to draw their pictures. They don't connect to the internet.</li>
</ul>
<h3>B. Sent to our servers to diagnose errors and answer questions (Android)</h3>
<p>Nickname, device identifier, error messages and where the error happened, app version, OS version, and the order number if the error is about a payment.</p>
<ul>
<li>If restoring a backup is rejected, we send only the reason and the date. We don't send diary content. (If a record sent by an old version of the app contains diary content, our server removes it and keeps only the date before saving.)</li>
<li>The Android app also sends errors that happen while a reminder goes off or auto-backup runs, even when you haven't opened the app.</li>
<li>The device identifier is an irreversibly transformed version of your Android device's ID (ANDROID_ID). When you delete the app, the value saved on your phone is removed, but <strong>the same value is created again if you reinstall the app</strong>. It changes if you factory-reset your phone. This value may also be used for the crash information in D.</li>
<li>The iOS app does not send this information. However, the iOS app also sends the crash information in D (such as records of the app closing unexpectedly) to Google Firebase.</li>
</ul>
<h3>C. Sent to our servers to check Gold payments (Android)</h3>
<p>Nickname, a purchase token used to confirm the payment, and the product type (subscription or lifetime membership).</p>
<ul>
<li>The iOS app checks payments on your phone. It does not send payment information to our servers.</li>
</ul>
<h3>D. Usage statistics and crash information (collected automatically, Android and iOS — from app version 2.0 you can turn them off)</h3>
<p>We use Google Firebase's analytics tool (Google Analytics for Firebase) and crash-reporting tool (Firebase Crashlytics). What you can turn off from app version 2.0 is usage statistics and crash information. The basic sending for remote settings below can't be turned off (Section 7).</p>
<ul>
<li><strong>App usage</strong>: which features you use; the time of day you write records; whether reminders and backup are on, and the reminder hour (hour only); which cocktail you got; the ranges of your emotion count and share of positive emotions (never the types of emotions); the number of labels and the range of how many labels you own; whether a photo is attached; Lounge steps and their results, including viewing, placing and fulfilling cocktail orders (never names, text, label names or search terms); how often you open, create and send cocktail gifts, the mood you picked, whether you picked the cocktail yourself, whether you wrote a message, and the kind of app you sent it with (never names, messages or links); screens you visit (Android); backup and restore results (success or failure type, and ranges of duration, file size and record count); whether reminders went off and how late they were; and whether you received Lounge notifications. The Android app sends usage statistics even when you haven't opened the app. It sends the results when a reminder goes off, when auto-backup runs, and when a Lounge notification arrives. When a reminder goes off, it also sends the exact-alarm permission and battery-saving status at that moment. When the app starts without a screen, for example after your phone restarts, the app is updated or the time settings change, it records your app settings and the exact-alarm permission again. These values may also be sent when you haven't opened the app.</li>
<li><strong>App settings</strong>: whether you are a Gold member, your cocktail color setting, whether auto-backup is on, whether you use labels, how often you SHAKE-IT (in levels only), garnishes you own and wear, and similar settings.</li>
<li><strong>Device information</strong>: device model, OS version, language, time zone, an app installation ID (app instance ID); on Android, the exact-alarm permission and the app's battery-saving status (standby bucket and background restriction); and on iOS app versions before 2.0, the identifier for vendor (IDFV — the iOS app doesn't send it from version 2.0).</li>
<li><strong>Approximate location</strong>: country and city estimated from your IP address. We don't collect precise location.</li>
<li><strong>Crash information</strong>: device model, OS, memory and storage status, an installation ID, app activity just before the crash, and, in some Android reports, the device identifier in B. The crash-reporting tool also sends the following even when the app hasn't crashed:
<ul>
<li>a session record each time you open the app (start time, installation ID, app and device information — used to count the share of use without crashes; Android and iOS)</li>
<li>from iOS app version 2.0: when a backup or restore fails, a code for the type of failure (never diary content or file names)</li>
</ul></li>
<li><strong>Remote settings</strong>: When the app starts, it fetches feature on/off values and the minimum supported version from Google Firebase. When it does, your installation ID and its authentication token, app information (app version, build number and package name), and device information (OS version, language, the country set on your device, and time zone) are sent. Because the values are fetched over the internet, your IP address is also sent to Google. Sending the installation ID and its authentication token, app and device information, and IP address is needed for the app to work and can't be turned off (Section 7). While usage statistics are being sent (that is, if you haven't turned off usage statistics), the time you first opened the app and the "App settings" above (such as whether you are a Gold member) are also sent.</li>
</ul>
<p>We don't show ads and we don't collect advertising IDs. We don't track you across other companies' apps or websites.</p>
<h3>E. If you turn on backup</h3>
<ul>
<li><strong>Android — Google Drive backup</strong>: A backup file containing your full diary and attached photos is saved to an app-only area of <strong>your own Google Drive</strong>. Only the Mojitto app can use that area, and <strong>we can't see it either</strong>. The Google account address you connect is stored only on your phone.</li>
<li><strong>iOS — iCloud auto-backup</strong>: Off by default. If you turn it on, a backup file containing your full diary and photos is kept in an app-only area of <strong>your own iCloud Drive</strong>, and only the most recent one is kept. It doesn't appear in the Files app, and <strong>we can't see it either</strong>.</li>
<li><strong>Backup to a file</strong>: You save a backup file to a place you choose (another app, Files and so on). It doesn't go through our servers.</li>
<li>Your iPhone's iCloud device backup may also include your Mojitto diary. Apple handles that backup; the app does not send it.</li>
</ul>
<h3>F. If you use the Cocktail Lounge (signed-in users only)</h3>
<p>The Lounge is only available after you sign in. If you don't sign in, the Lounge sends nothing to our servers (for cocktail gifts, which work without signing in, see K below). Lounge information is stored on servers in <strong>Seoul, Republic of Korea</strong> (for sign-in records and notifications, see Section 7).</p>
<p><strong>1) Lounge account</strong></p>
<ul>
<li>The identifier of your sign-in service: your Kakao member number, Google user ID or Apple user ID, whichever you used (see H below)</li>
<li>If you sign in with Google: your Google account's email address, name and profile photo URL (stored in Google Firebase's sign-in records; not copied to the Lounge database)</li>
<li>Your internal Lounge ID, your Lounge name (the same as your app nickname), your invite code, and your invitation links (from app version 2.4 — when the link was made, the garnish you were wearing, the cocktail you were holding, and the app language)</li>
<li>When you signed up, and the last day you used the app (recorded once a day when you open the app while signed in)</li>
<li>When you confirmed you are 14 or older (we don't ask for your date of birth)</li>
<li>When you agreed to the Terms of Use and confirmed you had read this Privacy Policy, and which version (for this version, 2026-12-29)</li>
<li>Your Lounge notification settings</li>
</ul>
<p>If you change your app nickname while signed in, your Lounge name changes too, including the copies your friends have. (Names already saved in block lists and reports stay as they were at that time.)</p>
<p><strong>2) The drink you bring into the Lounge for the day</strong></p>
<ul>
<li>The day's cocktail, the time you shook it, the diary date, the glass shape and color, and the garnish you're wearing</li>
<li>The types and counts of the day's emotions</li>
<li>The sharing range you chose for each friend</li>
<li><strong>We never send the times you tapped emotions.</strong></li>
</ul>
<p>When you enter the Lounge, the types and counts of the day's emotions are stored on our servers. A friend sees them only after you Cheers with that friend, and only if you chose to show "Emotions" or more to that friend.</p>
<p><strong>3) Labels, story and photos — only if you choose a friend to see them</strong></p>
<ul>
<li>Label names and counts, and the emotions you attached the labels to: only if you choose at least one friend to see "Labels" or more</li>
<li>Story title, text and photos: only if you choose at least one friend to see "Story"</li>
<li>Only the record for that day, written on the phone you entered the Lounge with, is sent. If no friend is left to see it, we delete it right away.</li>
<li><strong>Photos</strong>: before saving, our server makes a new copy (shrinking it if its long side is over 1280 pixels) and <strong>saves only a copy with location and other embedded data (EXIF) removed</strong>. We don't keep the original.</li>
</ul>
<p><strong>4) Friends, Cheers and blocks</strong></p>
<ul>
<li>Friend list: your friend's Lounge name, the date you became friends, the sharing range you chose for that friend, and your Cheers count</li>
<li>Friend requests: the sender's Lounge name, when it was sent, and the garnish the sender was wearing</li>
<li>Cheers history: when two drinks first clinked, both people's cocktails and diary dates, and the glass shapes and colors. <strong>It contains no emotions.</strong> Note that the cocktail itself is chosen from that day's emotions.</li>
<li>Cheers comments (from app 2.1): the words (up to 200 characters) and the cocktail you send to a friend you had Cheers with, and the times the comment was left and edited. They are stored in the Cheers history of both the writer and the friend who receives them.</li>
<li>Cheers check record: when the Cheers happened and when each drink was shaken (used only to check Cheers; deleted 24 hours after the last Cheers)</li>
<li>Block list: the blocked person's Lounge name (at the time of blocking), when you blocked them, whether they were a friend, whether you blocked them through a report, and the sharing range you had chosen for them just before</li>
</ul>
<p><strong>5) Reports and suspensions</strong></p>
<ul>
<li>Report record: the internal Lounge IDs of the reporter and the reported person, the reported person's name at the time, the reason (chosen from a fixed list — there is no free-text box), and when it was reported</li>
<li>Report evidence: a copy of what the reporter could see of the other person at the moment of the report, based on the sharing range and Cheers (label names, the full story title and text, and photos), plus the cocktail and diary date, and the Cheers comments the reported person left for the reporter (up to the latest 50) and, for a report made in cocktail orders, the text of the reported order or the reported cocktail and short message. Emotions are not included in report evidence.</li>
<li>Suspension record: the number of reports, whether Lounge use is suspended and when, and an operator's note</li>
</ul>
<p><strong>6) Notifications</strong></p>
<ul>
<li>Your phone's push notification token, phone type (Android or iOS), and when it was registered — up to 10 phones per person</li>
<li>Notification log: who sent which kind of notification to whom and when (to limit how many notifications are sent per day)</li>
</ul>
<p>The push token is created and registered only after you sign in to the Lounge.</p>
<p><strong>7) Preventing misuse</strong></p>
<ul>
<li>The number of requests per feature, per day (to block excessive requests)</li>
</ul>
<p><strong>8) Cocktail orders</strong></p>
<ul>
<li>Orders: the types and counts of the emotions you picked for the order, the text you wrote (20–200 characters) and its translations (the app's five languages), and when you ordered</li>
<li>Cocktails made for an order: the cocktail, a short message (up to 200 characters — left out if you write none), the garnish you were wearing, and when it was made</li>
<li>Who ordered and who made the cocktail is stored by internal Lounge ID. Only the Lounge name is shown on screen.</li>
<li><strong>Translation</strong>: So that people who use other languages can read it, order text is translated with Google's translation service. We send only the text, never your name. Short messages are not translated.</li>
<li><strong>Operator check</strong>: When an order is placed or its text is changed, the text, its Korean translation and the order number are sent to our operator's Telegram so the operator can check it. The same goes for reported orders and reported short messages. Lounge names and emotions are not sent.</li>
</ul>
<p>The emotions and text of an order are ones you pick and write on the spot. Nothing is taken from the emotions or text in your diary.</p>
<h3>G. Server access logs (created automatically)</h3>
<p>When the app communicates with our servers (the Lounge, and the servers in B and C), and when a cocktail gift link or invitation link is opened in a web browser, the following is recorded automatically:</p>
<p>IP address, app and device information (user agent — on iOS this includes the app build number and OS version), time of the request, the name of the function called, app type and version (in error-diagnosis logs), and your internal Lounge ID (for the Lounge).</p>
<ul>
<li>Lounge server logs don't record names, emotions, text, push tokens or Kakao member numbers. Error-diagnosis and payment-check logs (B and C above) include your nickname and are deleted after 30 days. Lounge server access logs are kept for 3 months as required by law, then deleted (Section 3).</li>
</ul>
<h3>H. Information we receive from others (sign-in services)</h3>
<p>When you sign in to the Lounge, we receive the following from the sign-in service you choose:</p>
<div class="table-wrap"><table class="cols-3">
<thead><tr><th>Sign-in service</th><th>What we receive</th><th>What we don't receive</th></tr></thead>
<tbody>
<tr><td>Kakao (Kakao Corp.)</td><td>Kakao member number</td><td>Nickname, profile photo, email address (our server uses only the member number and does not save anything else)</td></tr>
<tr><td>Google (Google LLC)</td><td>Google user ID, email address, name, profile photo URL</td><td>—</td></tr>
<tr><td>Apple (Apple Inc.)</td><td>Apple user ID</td><td>Name, email address (we don't request them)</td></tr>
</tbody>
</table></div>
<ul>
<li>We store the Kakao member number in a transformed form rather than as is, but we treat this as processing the member number.</li>
<li>When you sign in with Kakao, the Kakao app or SDK may send device information needed for sign-in (app and OS versions, device model and so on) to Kakao. Kakao's privacy policy applies to that.</li>
</ul>
<h3>I. Legal basis</h3>
<p>Under Article 22(3) of the Personal Information Protection Act, we list separately the information we process without consent and the legal basis for it.</p>
<div class="table-wrap"><table class="cols-3">
<thead><tr><th>Purpose</th><th>Legal basis</th><th>Items</th></tr></thead>
<tbody>
<tr><td>Lounge account and sign-in, friends, delivering drinks, emotions, labels, stories and photos to the friends you choose, Cheers, cocktail orders, Lounge notifications</td><td>Article 15(1)(4) (performing a contract — the Lounge contract formed when you agree to the Terms of Use on the sign-in screen)</td><td>2-F 1)–4), 6), 8); 2-H</td></tr>
<tr><td>Handling reports and blocks, suspensions, operator checks of cocktail orders, preventing misuse</td><td>Article 15(1)(4) (performing a contract). Report records and report evidence kept after an account is deleted (up to 90 days) are processed under Article 15(1)(6) (legitimate interest — reviewing reports and preventing misuse by the same person)</td><td>2-F 5), 7), 8)</td></tr>
<tr><td>Server security</td><td>Article 15(1)(6) (legitimate interest — only to the extent needed to protect our servers from attacks and misuse)</td><td>2-G</td></tr>
<tr><td>Keeping records as required by law (Gold payment and dispute records, Lounge server access logs)</td><td>Article 15(1)(2) (legal obligation — Article 6 of the Act on the Consumer Protection in Electronic Commerce, Etc., and Article 15-2 of the Protection of Communications Secrets Act)</td><td>"Information kept separately because the law requires it" at the end of Section 3</td></tr>
<tr><td>Diagnosing errors and answering questions</td><td>Article 15(1)(4)</td><td>2-B</td></tr>
<tr><td>Checking and restoring Gold payments</td><td>Article 15(1)(4)</td><td>2-C</td></tr>
<tr><td>Crash information, remote settings</td><td>Article 15(1)(4) (performing a contract — needed to find and fix errors so the app works properly, and to receive feature on/off values and the minimum supported version)</td><td>2-D crash information; remote settings (except the time you first opened the app and your app settings)</td></tr>
<tr><td>Usage statistics (Section 1-3)</td><td>Article 15(1)(6) (legitimate interest — processed only to the extent needed to fix and improve the service. We never include diary text, photos or names; counts and shares are grouped into ranges; and we don't use them for ads. If you don't want this, you can refuse as described in Section 11-5)</td><td>2-D app usage, app settings, device information and approximate location; and the time you first opened the app and your app settings, sent along when remote settings are fetched</td></tr>
<tr><td>Backup</td><td>Kept in your own storage when you turn it on — Article 15(1)(4)</td><td>2-E</td></tr>
<tr><td>Handling questions, reports and requests you email us</td><td>Article 15(1)(4) (acting on your request). If someone who is not a user tells us about an infringement of their rights, Article 15(1)(6)</td><td>2-J</td></tr>
<tr><td>Creating and delivering cocktail gifts</td><td>Article 15(1)(4) (acting on your request — needed to create the gift you asked for by tapping "Send gift" and show it to the people who receive its link)</td><td>2-K</td></tr>
<tr><td>App check and misuse prevention for cocktail gifts</td><td>Article 15(1)(6) (legitimate interest — only to the extent needed to protect our servers from flooding and misuse)</td><td>2-K</td></tr>
</tbody>
</table></div>
<ul>
<li><strong>Turning off usage statistics</strong>: From app version 2.0, you can turn off usage statistics in More › App Information › Usage Stats · Crash Info. When you turn them off, the app stops collecting statistics and deletes this phone's statistics ID and user properties, replacing the ID with a new one. As a result, information already sent is no longer linked to this phone. Information already sent isn't deleted right away; it is deleted when the periods in Section 3 end. You can still use every feature of the app when they are off. All versions before 2.0 have no setting in the app to turn them off. Section 11-5 explains the options in more detail.</li>
</ul>
<h3>J. If you email us</h3>
<p>Your email address and what you write (such as your Lounge name, how you signed in, your Google email address, details of a report or objection, and, if a legal guardian asks for deletion, the minimum material needed to confirm guardianship — we don't accept resident registration numbers)</p>
<ul>
<li>We use this only to handle and answer your question, report or request.</li>
<li>How long we keep it is set out in Section 3. Complaints and disputes about Gold payments, refunds or use are kept for 3 years as required by law.</li>
</ul>
<h3>K. If you send or receive a cocktail gift (from app version 2.4 · works without signing in)</h3>
<p>A cocktail gift lets you send a friend a cocktail by link. You can use it without signing in to the Lounge. The information below is sent to our servers in <strong>Seoul, Republic of Korea</strong> only when you tap "Send gift".</p>
<ul>
<li><strong>What a gift contains</strong>: the mood you picked (one of six), the cocktail, the sender's name (your app nickname — left out if you have none), the Mojitto outfit (garnish) you were wearing, a short message (up to 200 characters — left out if you write none), the app language, and the time it was created</li>
<li><strong>We don't store who sent it.</strong> A gift is not linked to a Lounge account or to your phone. So a gift you sent can't be taken back or edited in the app, and it is deleted 30 days after it was created. If you want it deleted sooner, email <a href="mailto:mojitto.bar@gmail.com">mojitto.bar@gmail.com</a> with the gift link.</li>
<li><strong>App check</strong>: We check that the request to create a gift comes from the Mojitto app. On Android, Google Play — and on iPhone, Apple — checks that the app and the device are genuine, and Google Firebase (App Check) issues a token that is sent with the request. The token doesn't say who you are. Our servers only check that the token is valid and don't store it.</li>
<li><strong>Preventing misuse</strong>: To block requests that come too often, we count requests per scrambled value of the connecting IP address and of the token (per hour).</li>
<li><strong>The receiver</strong>: When a gift link is opened in a web browser, the page asks our servers for the gift, and a server access log (G above) is recorded. The gift page doesn't use cookies or analytics tools.</li>
</ul>
<hr />
<h2>3. How long we keep personal information</h2>
<p>We delete information without delay once the periods below end. Lounge information is deleted by a cleanup job that runs every 10 minutes, and some of it is deleted again by an expiry setting (TTL). Information deleted only by the expiry setting may be deleted <strong>up to one day later</strong> than the stated period.</p>
<div class="table-wrap"><table class="cols-2">
<thead><tr><th>Information</th><th>Retention period</th></tr></thead>
<tbody>
<tr><td>Information stored on your phone</td><td>Until you delete the app (for iOS, see the note below)</td></tr>
<tr><td>Backup files (Google Drive, iCloud, files)</td><td>In your own storage until you delete them. They remain even if you delete the app</td></tr>
<tr><td>Error diagnosis and support records (2-B)</td><td>30 days from collection</td></tr>
<tr><td>Gold payment check records (2-C)</td><td>30 days from collection</td></tr>
<tr><td>Server access logs (2-G) — error-diagnosis and payment-check servers</td><td>30 days from collection</td></tr>
<tr><td>″ — Lounge servers</td><td>3 months from collection (they may remain a few days longer because of how the cleanup job runs · see "Information kept separately because the law requires it" below)</td></tr>
<tr><td>Emails, reports and requests (2-J)</td><td>1 year from the last email exchanged</td></tr>
<tr><td>″ — emails asking us to delete a Lounge account</td><td>30 days after we finish the deletion and reply (after that we keep only the date and result of handling, not who asked)</td></tr>
<tr><td>″ — complaints and disputes about Gold payments, refunds or use</td><td>3 years after we finish handling them (see "Information kept separately because the law requires it" below)</td></tr>
<tr><td>″ — material received to confirm a legal guardian</td><td>Deleted as soon as the check is done</td></tr>
<tr><td>Usage statistics (2-D)</td><td>In the analytics tool: events 2 months, user-level data 14 months (both from collection · Google deletes expired data once a month, so it may remain for up to one more month) · Analysis copies: 60 days from collection</td></tr>
<tr><td>Crash information (2-D)</td><td>In the crash-reporting tool: deletion begins 90 days after collection · Analysis copies: 60 days from collection</td></tr>
<tr><td>Installation ID (Firebase installation ID, 2-D)</td><td>Until you ask us to delete it. Deleted within 180 days of your request</td></tr>
<tr><td><strong>Lounge</strong> — the day's drink, emotions, labels, story and photos (your record and copies sent to friends)</td><td><strong>24 hours from when you first enter</strong> the Lounge with that drink</td></tr>
<tr><td>″ — when the above is deleted immediately</td><td><strong>Right away</strong> when you leave the Lounge, delete that day's record, set a friend to Hidden, unfriend, block, or when no friend is left to see it</td></tr>
<tr><td>″ — record of when you first entered</td><td>25 hours</td></tr>
<tr><td>″ — friend requests</td><td>14 days from sending (right away if accepted or declined; removed during account-deletion cleanup if either account is deleted)</td></tr>
<tr><td>″ — Cheers check record</td><td>24 hours from the last Cheers</td></tr>
<tr><td>″ — friend list, Cheers history, Cheers comments, block list</td><td>Until you unfriend, unblock, or delete your account (a comment is deleted when its writer deletes it; if the receiver deletes it, it is removed only on the receiver's side)</td></tr>
<tr><td>″ — cocktail orders (emotions, text and translations) and the cocktails and short messages made for them</td><td><strong>Until the person who ordered deletes the order or their account</strong> (other users can see it only for 24 hours from when the order was placed; editing doesn't extend it. Deleted right away if an operator deletes it; if the writer is suspended, anything still within the 24 hours is deleted right away. Deleting an order also deletes the cocktails made for it. A cocktail made for an order is also deleted if its maker deletes it or their account)</td></tr>
<tr><td>″ — order text and short messages sent to our operator's Telegram</td><td>Up to one month</td></tr>
<tr><td>″ — Lounge account (sign-in identifier, Lounge name, invite code, confirmation records, notification settings, last-use date)</td><td>Until you delete your account</td></tr>
<tr><td>″ — Invitation links</td><td>7 days from creation (they may stop working sooner, for example if you get a new invite code or delete your account)</td></tr>
<tr><td>″ — report records</td><td><strong>90 days</strong> from the last report</td></tr>
<tr><td>″ — report evidence</td><td><strong>90 days</strong> from that report</td></tr>
<tr><td>″ — suspension records</td><td>Until you delete your account</td></tr>
<tr><td>″ — push tokens</td><td>Until you sign out, delete your account, or the token is no longer valid</td></tr>
<tr><td>″ — notification log</td><td>24 hours</td></tr>
<tr><td>″ — request counts</td><td>One day</td></tr>
<tr><td>″ — Google Firebase sign-in records</td><td>Deleted right away when you delete your account. Removed from Google's backups within 180 days. Google keeps the IP address used at sign-in for a few weeks</td></tr>
<tr><td><strong>Cocktail gifts</strong> (2-K) — the mood, cocktail, name, Mojitto outfit and message in a gift</td><td><strong>30 days</strong> from creation</td></tr>
<tr><td>″ — request counts</td><td>One day</td></tr>
</tbody>
</table></div>
<ul>
<li><strong>Statistics and crash information</strong>: These are deleted automatically when the periods above end. However, totals that can't identify anyone (such as the analytics tool's standard reports, or daily user counts we keep) are not personal information and may remain after these periods.</li>
<li><strong>Lounge accounts not used for a long time</strong>: For now we don't remove them separately; we keep them until you delete your account. If we set a rule for removing inactive accounts, we will tell you in the app and in this policy before it takes effect.</li>
<li><strong>If you delete the app on iOS</strong>: Some Lounge sign-in information may remain in your phone's Keychain (iOS secure storage). If you reinstall the app, you are treated as signed out.</li>
<li><strong>Deleting the app does not delete your Lounge account.</strong> To delete your account, follow Section 12.</li>
<li><strong>Information kept separately because the law requires it</strong> — The information below is stored separately from other information and deleted when its period ends.
<ul>
<li>Records of handling complaints and disputes about Gold payments, refunds or use (your email address, what you wrote, and the outcome): 3 years — Article 6(1)(4) of the Enforcement Decree of the Act on the Consumer Protection in Electronic Commerce, Etc.</li>
<li>Records of Gold contracts, cancellations, refunds and payments — the sales reports Google Play and the App Store give us (product, payment and refund dates, amount, country of purchase, and the order number where the report includes it): 5 years — Article 6(1)(2) and (3) of the same Decree. They don't contain names, email addresses or payment-method details.</li>
<li>Lounge server access logs (IP address, time of access, function called, app and device information, internal Lounge ID): 3 months — Article 15-2 of the Protection of Communications Secrets Act and Article 41(2)(2) of its Enforcement Decree</li>
</ul></li>
</ul>
<hr />
<h2>4. What other people can see in the Lounge</h2>
<p>The Lounge lets you show the day's drink to friends you choose. You decide what to show and to whom. However, cocktail orders are also shown to Lounge users who aren't your friends. Everyone in the table below (except people who open an invitation link or a cocktail gift link without signing in, and people who see you through a cocktail order) also receives the internal Lounge ID (a random string) the app uses to recognize you.</p>
<div class="table-wrap"><table class="cols-2">
<thead><tr><th>Who</th><th>What they can see</th></tr></thead>
<tbody>
<tr><td>Friends you choose to show your drink to</td><td>Your Lounge name, the day's cocktail and glass, your garnish, the diary date, and the time left until the drink disappears (which reveals when you first entered the Lounge with that drink)</td></tr>
<tr><td>″ after you and that friend have sent each other drinks and Cheers, if you chose "Emotions" or more</td><td>The types and counts of the day's emotions</td></tr>
<tr><td>″ if you chose "Labels" or more</td><td>Label names and counts (including the emotions the labels are attached to)</td></tr>
<tr><td>″ if you chose "Story"</td><td>Story title, text and photos</td></tr>
<tr><td>Friends</td><td>Your Lounge name, and your Cheers count and Cheers history with that friend (the date your drinks first clinked and each person's cocktail)</td></tr>
<tr><td>″ if you Cheers with that friend</td><td>The time you made (shook) that day's cocktail — not shown in the app, but stored in your friend's account records (used only to check Cheers. It is deleted automatically once 24 hours have passed since the last Cheers; actual removal can take up to one more day)</td></tr>
<tr><td>″ if you left a Cheers comment for that friend</td><td>The words you wrote and the cocktail you sent, and when you left them</td></tr>
<tr><td>People you send a friend request to</td><td>Your Lounge name and the garnish you were wearing (up to 14 days)</td></tr>
<tr><td>Anyone signed in who enters your invite code</td><td>Your Lounge name</td></tr>
<tr><td>Anyone who has your invitation link (including people who aren't signed in)</td><td>Your Lounge name, the garnish you were wearing and the glass shape and color of the cocktail you were holding when you made the link (up to 7 days)</td></tr>
<tr><td>Anyone who has your cocktail gift link (including people who aren't signed in)</td><td>The name, Mojitto outfit (garnish), mood, cocktail and message in the gift (up to 30 days). A messenger's link preview shows only the name and the Mojitto outfit</td></tr>
<tr><td>Everyone signed in to the Lounge (including people who aren't your friends; except when either of you has blocked the other) — if you order a cocktail</td><td>Your Lounge name, the types and counts of the emotions you picked for the order, the text you wrote and its translations, and when you ordered (up to 24 hours)</td></tr>
<tr><td>″ if you make a cocktail for someone</td><td>Your Lounge name, the cocktail and glass you made, your garnish, your short message, and when you made it (until 24 hours after the order was placed; after that, only to the person who ordered, until they delete the order or their account)</td></tr>
<tr><td>Phone notifications of the person you made a cocktail for</td><td>Your Lounge name, the order number and the type of notification (never your internal Lounge ID, the cocktail or your short message)</td></tr>
<tr><td>People who blocked you</td><td>Your Lounge name at the time they blocked you</td></tr>
<tr><td>Phone notifications of your friends and of people you send a friend request to</td><td>Your Lounge name, your internal Lounge ID and the type of notification (never your cocktail, emotions or story)</td></tr>
</tbody>
</table></div>
<ul>
<li>What a friend sees appears on that friend's phone screen. We can't stop or take back copies a friend makes, such as screenshots. Please choose carefully which friends see what.</li>
<li>You can change the sharing range for each friend in the Lounge at any time. When you set a friend to Hidden, your drink is removed from that friend right away.</li>
<li>Your invite code is for adding friends. Anyone who has it can see your Lounge name, so you can change it to a new code in the app if needed.</li>
<li>An invitation link or a cocktail gift link can be passed on by the person who receives it, and then that person can see it too. Please write only words you're comfortable with others seeing in a gift message.</li>
<li>People you don't know can see the text of cocktail orders and short messages. Please don't write anything that shows who you are, such as your name or contact details. You can delete your order in the app at any time, and edit it within 24 hours of placing it. You can edit or delete a cocktail you made for someone in the app within those 24 hours; after that, email <a href="mailto:mojitto.bar@gmail.com">mojitto.bar@gmail.com</a> and we will delete it.</li>
</ul>
<p><strong>Share cards (Cheers card and Today's Coaster)</strong><br />
When you tap Share, the card image or video is created on your phone and passed directly to the app you choose (such as Instagram Stories). It doesn't go through our servers. A Cheers card contains both people's Lounge names, which Cheers it is, the names and glasses of both cocktails, both people's Mojitto (garnish), the date, and colors that come from emotions (your friend's color only if your friend chose to show you their emotions). It does not contain stories, labels or photos. The names and counts of emotions are not written on it, but the pattern in the glasses and the background colors reflect that day's emotions and how many times they were tapped. A shared card stays wherever you send it, and we can't take it back.</p>
<hr />
<h2>5. Providing personal information to third parties</h2>
<p>We don't provide your personal information to third parties. The exceptions are the cases listed in Article 18(2) of the Personal Information Protection Act (for example, where a law specifically provides for it, or where it is urgently needed to protect someone's life or physical safety). We report content that the law requires to be reported, such as child sexual abuse material, to the relevant authorities.</p>
<p>When friends you choose can see your information in the Lounge, or Lounge users can see a cocktail order you placed, as described in Section 4, we are providing the service at your request. We are not separately handing over your information.</p>
<hr />
<h2>6. Entrusting processing to service providers</h2>
<p>We entrust the following processing to service providers:</p>
<div class="table-wrap"><table class="cols-2">
<thead><tr><th>Provider</th><th>Work entrusted</th></tr></thead>
<tbody>
<tr><td><strong>Google LLC</strong></td><td>Crash reporting and usage statistics (Firebase Analytics and Crashlytics, and storage of analysis copies); Lounge sign-in and storage of sign-in records (Firebase Authentication); storing Lounge data, cocktail gifts and photos and running our servers (Cloud Firestore, Cloud Storage, Cloud Run — Seoul); translating the text of cocktail orders (Cloud Translation); passing cocktail order alerts to our operator (Cloud Pub/Sub); storing server logs (Cloud Logging); sending push notifications (Firebase Cloud Messaging); delivering remote settings (Firebase Remote Config); checking that cocktail gift requests come from the Mojitto app (Firebase App Check; on Android, Google Play's app and device check); checking Gold payments (Google Play); receiving and storing support emails (Gmail)</td></tr>
<tr><td><strong>Apple Inc.</strong></td><td>Delivering iPhone push notifications (Apple Push Notification service — notifications include the sender's Lounge name); checking on iPhone that cocktail gift requests come from the Mojitto app (App Attest)</td></tr>
<tr><td><strong>Apple Services Pte. Ltd.</strong></td><td>Processing Gold payments (iOS)</td></tr>
<tr><td><strong>Telegram Messenger Inc.</strong></td><td>Alerting our operator to new cocktail orders and to reported orders and short messages (Telegram bot — only the text, its Korean translation and the order number)</td></tr>
</tbody>
</table></div>
<ul>
<li>Each service provider we use, including analytics tools and SDKs, protects your information to at least the standard promised in this policy. We set this out in our contracts with them and oversee them. Our support mailbox (Gmail), however, is currently a personal account, so it is governed by Google's general Terms of Service and Privacy Policy rather than such processing terms. Telegram (Telegram Messenger Inc.) is likewise governed by Telegram's terms and Privacy Policy rather than such processing terms.</li>
<li>If a provider or the work entrusted changes, we will announce it through this policy.</li>
<li><strong>Signing in with Kakao, Google or Apple</strong> is not entrustment. It means we receive information from the sign-in service you choose (Section 2-H). Each company's own privacy policy applies to how it handles sign-in. Google, however, is also our service provider for storing sign-in records (Firebase Authentication), as shown above.</li>
<li>If you turn on backup, your records are saved to your own Google Drive (Android) or iCloud (iOS) account. This doesn't go through our servers, and it is governed by the terms you have with Google or Apple.</li>
</ul>
<hr />
<h2>7. Transfers of personal information outside Korea</h2>
<p>The Lounge's database, photo storage and servers are in <strong>Seoul, Republic of Korea</strong>. However, the information below is processed and stored outside Korea under the arrangements in Section 6.</p>
<ul>
<li><strong>Legal basis</strong>: Article 28-8(1)(3)(a) of the Personal Information Protection Act — entrusting processing to service providers abroad, or storing information abroad, as needed to provide the service (perform our contract), with the items in Article 28-8(2) disclosed in this policy. Usage statistics are also disclosed in this policy on the same basis. From app version 2.0, you can turn off the transfer of usage statistics and crash information in the app (see "How to refuse a transfer, and what happens if you do" below). Google LLC, which runs Firebase and Google Cloud for us, uses the information only for the work we give it. We have turned off all data-sharing settings that would let Google use the statistics for its own products or for industry benchmarks.</li>
<li><strong>When and how</strong>: When you use the app, over the internet, through encrypted connections. The Android app also sends information the same way even when you haven't opened the app. This covers the results of reminders, auto-backup and Lounge notifications, the exact-alarm permission and battery-saving status when a reminder goes off, and the app settings the app records again when it starts without a screen (Section 2-D). Error-diagnosis records (Section 2-B) and crash information created at those times may also be sent when you haven't opened the app. Error-diagnosis records, payment-check records and server access logs (Sections 2-B, 2-C and 2-G) are transferred when our servers receive and record them. Lounge notifications are transferred when our server sends them. Emails are transferred when you send them to us; whether they are encrypted in transit depends on your email service.</li>
</ul>
<div class="table-wrap"><table class="cols-5">
<thead><tr><th>Recipient (contact)</th><th>Country</th><th>Information transferred</th><th>Purpose</th><th>Retention</th></tr></thead>
<tbody>
<tr><td>Google LLC (<a href="mailto:googlekrsupport@google.com">googlekrsupport@google.com</a>) — Firebase Authentication</td><td>United States</td><td>Lounge sign-in identifier (for Kakao sign-in, only the internal Lounge ID); for Google sign-in, email address, name and profile photo URL; IP address and device information at sign-in</td><td>Lounge sign-in</td><td>Until account deletion (removed from backups within 180 days; IP for a few weeks)</td></tr>
<tr><td>Google LLC — Firebase Cloud Messaging</td><td>The United States and other countries where Google has data centers or Google Cloud regions (lists: <a href="https://www.google.com/about/datacenters/locations/">https://www.google.com/about/datacenters/locations/</a> · <a href="https://cloud.google.com/about/locations">https://cloud.google.com/about/locations</a>)</td><td>Push token; notification content (the sender's Lounge name and internal Lounge ID, the recipient's internal ID, notification type — cocktail order notifications carry the order number instead of the sender's internal ID)</td><td>Sending Lounge notifications</td><td>Push token: Google keeps it until asked to delete it, and deletes it from its production and backup systems within 180 days of the request (the app makes this request when you sign out of the Lounge or delete your account) · Notification content: kept until it is delivered to the phone (up to 4 weeks if it can't be delivered)</td></tr>
<tr><td>Google LLC — Cloud Logging</td><td>The United States and other countries where Google has data centers (no storage location set · list: <a href="https://www.google.com/about/datacenters/locations/">https://www.google.com/about/datacenters/locations/</a>)</td><td>Server access logs (2-G), error diagnosis records (2-B), payment check records (2-C), internal Lounge ID</td><td>Running servers, diagnosing errors, security</td><td>30 days (the 3-month copy of Lounge server access logs is kept separately in Seoul)</td></tr>
<tr><td>Google LLC — Firebase Crashlytics, Analytics and Remote Config</td><td>The United States and other countries where Google has data centers or Google Cloud regions (lists: <a href="https://www.google.com/about/datacenters/locations/">https://www.google.com/about/datacenters/locations/</a> · <a href="https://cloud.google.com/about/locations">https://cloud.google.com/about/locations</a>)</td><td>Usage statistics and crash information (including session records); remote-settings requests (installation ID and its authentication token, app and device information, IP address — and, if you haven't turned off usage statistics, the time you first opened the app and your app settings) (2-D)</td><td>Improving the service, fixing errors, delivering app settings</td><td>As in Section 3 (remote-settings requests: as for the installation ID in Section 3)</td></tr>
<tr><td>Google LLC — analysis copies (BigQuery)</td><td>United States</td><td>Usage statistics and crash information (2-D)</td><td>Improving the service, fixing errors</td><td>As in Section 3</td></tr>
<tr><td>Google LLC — Google Play payment checks</td><td>The United States and other countries where Google has data centers (list: <a href="https://www.google.com/about/datacenters/locations/">https://www.google.com/about/datacenters/locations/</a>)</td><td>Purchase token, product type</td><td>Checking Gold payments</td><td>As in Section 3</td></tr>
<tr><td>Apple Inc. (<a href="https://www.apple.com/kr/legal/privacy/contact/">https://www.apple.com/kr/legal/privacy/contact/</a>) — Apple Push Notification service</td><td>The United States and other countries where Apple has servers (Apple states that it has servers in the United States, the EU, the UK and Global CBPR participating countries)</td><td>Push token; notification content (the sender's Lounge name and internal Lounge ID, the recipient's internal ID, notification type — cocktail order notifications carry the order number instead of the sender's internal ID)</td><td>Delivering Lounge notifications on iPhone</td><td>If a notification can't be delivered right away (when the phone is off or not connected to the internet), Apple holds it for up to 30 days and then delivers it. Only one notification is held per app. Any other retention follows Apple's policy.</td></tr>
<tr><td>Apple Services Pte. Ltd. (Korea branch privacy team: <a href="mailto:privacyoffice_korea@apple.com">privacyoffice_korea@apple.com</a> · +82-2-737-0448) — App Store payments</td><td>Singapore (operating entity) · Apple servers in the United States, the EU, the UK or Global CBPR participating countries</td><td>Payment information (you enter it directly with Apple in the App Store; we don't receive it)</td><td>Gold payments (iOS)</td><td>Under Apple's policy</td></tr>
<tr><td>Google LLC — Gmail (support mailbox)</td><td>The United States and other countries where Google has data centers (list: <a href="https://www.google.com/about/datacenters/locations/">https://www.google.com/about/datacenters/locations/</a>)</td><td>Your email address and what you write (2-J)</td><td>Receiving, answering and storing questions, reports and requests</td><td>As in Section 3</td></tr>
<tr><td>Google LLC — Firebase App Check and Google Play (app and device check)</td><td>The United States and other countries where Google has data centers (list: <a href="https://www.google.com/about/datacenters/locations/">https://www.google.com/about/datacenters/locations/</a>)</td><td>App identifier, app and device information used to check that the app and the device are genuine, connecting IP address</td><td>Checking that cocktail gift requests come from the Mojitto app</td><td>A token can be used only for 5 minutes after it is issued. Any other retention follows Google's policy.</td></tr>
<tr><td>Apple Inc. — App Attest (iPhone app and device check)</td><td>The United States and other countries where Apple has servers (Apple states that it has servers in the United States, the EU, the UK and Global CBPR participating countries)</td><td>App identifier, a verification key created by the phone and the result of checking it</td><td>Checking on iPhone that cocktail gift requests come from the Mojitto app</td><td>Follows Apple's policy</td></tr>
<tr><td>Google LLC — Cloud Translation and Cloud Pub/Sub</td><td>The United States and other countries where Google has data centers (the processing location can't be set · list: <a href="https://www.google.com/about/datacenters/locations/">https://www.google.com/about/datacenters/locations/</a>)</td><td>Cocktail order text and its translations, reported short messages, order number</td><td>Translating order text, alerting our operator</td><td>Translation: held briefly in memory while translating · Alerts: deleted once delivered (up to 1 day if they can't be delivered)</td></tr>
<tr><td>Telegram Messenger Inc. (contact: <a href="https://telegram.org/privacy">https://telegram.org/privacy</a>)</td><td>The Netherlands and other countries where Telegram has data centers (Telegram doesn't publish a full list)</td><td>Cocktail order text and its Korean translation, reported short messages, order number</td><td>Our operator checking cocktail orders</td><td>Up to one month</td></tr>
</tbody>
</table></div>
<p><strong>How to refuse a transfer, and what happens if you do</strong></p>
<ul>
<li>Lounge: If you don't sign in to the Lounge, or you delete your Lounge account, the Lounge items above are no longer transferred. In that case you can't use the Lounge. You can keep using your diary.</li>
<li>If you only don't want Lounge notifications, you can turn them off in the app's Lounge notification settings.</li>
<li>Statistics and crash information: From app version 2.0, you can turn off usage statistics and crash information separately in More › App Information › Usage Stats · Crash Info. When you turn off usage statistics, they are no longer transferred from then on. The app then deletes this phone's statistics ID and user properties and replaces the ID with a new one, so it is no longer linked to information already sent. When you turn off crash information in the same place, it is no longer transferred, starting the next time you open the app at the latest. However, crash reports and session records that were already queued for sending before you turned it off (because the phone was offline) may still be sent once the phone is back online. Either way, information already sent isn't deleted right away; it is deleted when the periods in Section 3 end. You can still use every feature of the app whichever you turn off. However, if you turn off crash information, we won't know when an error happens on your phone, so it may be harder to find and fix. All versions before 2.0 have no setting in the app to turn this off. On those versions, if you don't want this, update to 2.0 once it is out and turn it off, or delete the app, and nothing more will be transferred. Your diary is stored only on your phone, so please back it up before deleting the app.</li>
<li>Remote settings: Of the remote settings fetched when the app starts (Section 2-D), sending the installation ID, app and device information, and IP address is needed for the app to work and can't be turned off. (The time you first opened the app and your app settings are left out when you turn off usage statistics.)</li>
<li>Error-diagnosis records (Section 2-B — remote logs sent to our servers): These are needed for the app to work and can't be turned off (Android).</li>
<li>Payments: If you don't buy Gold, no payment information is transferred.</li>
<li>Translation and operator check of cocktail orders: Nothing is transferred if you don't order a cocktail and don't write a short message on a cocktail you make. You can keep using the rest of the Lounge.</li>
<li>App check for cocktail gifts: Nothing is transferred unless you create a cocktail gift. You can keep using everything else.</li>
<li>Support email: If you don't email us, nothing is transferred. You can report, block and delete your account in the app, and you can also make objections, access requests or account-deletion requests (when you can't use the app) by phone as in Section 16.</li>
</ul>
<hr />
<h2>8. Children under 14</h2>
<ul>
<li><strong>The Cocktail Lounge is only for people aged 14 or older.</strong> When you sign in to the Lounge, we check that you are 14 or older, and you can't sign in without confirming it. We record only when you confirmed it; we don't ask for your date of birth.</li>
<li>We don't knowingly process Lounge information of children under 14. If we learn that a child under 14 has created a Lounge account (including when a legal guardian tells us), we delete that account.</li>
<li>Features other than the Lounge, such as the diary, don't ask your age. They process only the information in Section 2-A to 2-E and the server access logs (Section 2-G) created when B or C is sent. They never process the Lounge information in Sections 2-F and 2-H. If you email us, we also process the information in Section 2-J, and if you send a cocktail gift, the information in Section 2-K.</li>
<li>From app version 2.0, usage statistics and crash information (Section 2-D) can be turned off in More › App Information › Usage Stats · Crash Info. A legal guardian may turn them off on the child's phone. Every feature of the app still works when they are off. However, sending the installation ID, app and device information, and IP address when remote settings are fetched, and the Android app's error-diagnosis records (Section 2-B), can't be turned off (Section 7).</li>
<li>A legal guardian of a child under 14 can exercise the rights in Section 11 on the child's behalf.</li>
</ul>
<hr />
<h2>9. Sensitive content that may be shown, and how to keep it private</h2>
<ol>
<li value="1">We don't ask for or collect sensitive information, such as information about your health. However, Mojitto is an app for recording emotions, so if label names or the text and photos of a story include sensitive matters such as your health, friends you chose "Labels" or more (label names) or "Story" (text and photos) for may see them. If you write such matters in a cocktail order or a short message, Lounge users who aren't your friends can see them too.</li>
<li value="2"><strong>How to keep it private</strong>
<ul>
<li>You can choose a sharing range for each friend when you enter the Lounge and at any time after that (Hidden, Emotions, Labels, Story). Lowering it or choosing Hidden takes it down from that friend right away.</li>
<li>If no friend is set to "Labels" or more, label names are not sent to our servers; if no friend is set to "Story", your story is not sent.</li>
<li>Leaving the Lounge deletes the day's drink (emotions, labels, story and photos) right away.</li>
<li>Cocktail orders are posted only when you place one yourself. If you delete one in the app, it is taken down right away.</li>
</ul></li>
</ol>
<hr />
<h2>10. Automated decisions — automatic Lounge suspension</h2>
<ul>
<li>If 5 or more different users report the same account, that account's Lounge use is suspended automatically, without a person reviewing it. This keeps accounts with many reports from reaching other users.</li>
<li>This decision uses only the number of reports (the number of different reporters). It does not use the reported content (labels, stories and so on).</li>
<li>Reports made in cocktail orders are not counted in this number. Our operator reviews them directly.</li>
<li>When an account is suspended, its drinks in the Lounge, copies sent to friends, pending friend requests it sent, its cocktail orders and the cocktails it made are removed. The diary and records on the phone are not touched.</li>
<li>A suspended user can ask for an explanation or object by emailing <a href="mailto:mojitto.bar@gmail.com">mojitto.bar@gmail.com</a> (they can also call the number in Section 16). They can send their own comments with it. A person will review the case again and tell you the result within 30 days of receiving the request.</li>
<li>Our operator can also suspend or lift a suspension after reviewing reports.</li>
</ul>
<hr />
<h2>11. Your rights and responsibilities, and how to use them</h2>
<ol>
<li value="1"><strong>Records on your phone</strong>: You can view, edit and delete them yourself in the app at any time.</li>
<li value="2"><strong>Backup files</strong>
<ul>
<li>Google Drive: delete them with the app's backup turn-off option or in your Google account settings.</li>
<li>iCloud: turn off auto-backup in the app, or delete them in iPhone Settings › Apple Account › iCloud › Manage Storage.</li>
</ul></li>
<li value="3"><strong>You can manage your Lounge information yourself in the app.</strong>
<ul>
<li>Change the sharing range for each friend (including Hidden)</li>
<li>Leave the Lounge (deletes the day's drink from our servers; your diary on the phone stays)</li>
<li>Delete that day's record (deletes both the diary entry on your phone and the drink on our servers)</li>
<li>Edit or delete your cocktail order and the cocktails you made for others (within 24 hours of the order; you can delete your own order at any time)</li>
<li>Unfriend, block or report; turn off Lounge notifications; sign out</li>
<li>Delete your Lounge account (Section 12)</li>
</ul></li>
<li value="4"><strong>Information on our servers</strong> (Section 2-B, C, F and G) <strong>and information you emailed us</strong> (Section 2-J): You can ask to view, correct, delete or stop processing it by contacting us as in Section 16. We will act without delay.
<ul>
<li>A legal guardian or an authorized representative can also make requests. We may ask for proof of authorization.</li>
<li>To avoid deleting someone else's account, we may ask some questions to confirm your identity.</li>
<li>If we refuse a request in whole or in part as the law allows, we will tell you why and how to object. You can object using the same contact, and we will review it again and tell you the result.</li>
<li>Making a request will be no harder than it was to give us the information.</li>
</ul></li>
<li value="5"><strong>If you don't want usage statistics collected</strong>: From app version 2.0, you can turn off usage statistics in More › App Information › Usage Stats · Crash Info, and you can turn off crash information in the same place (if you do, we won't know about errors on your phone, so they may be harder to fix). When you turn off usage statistics, the app stops collecting statistics and deletes the statistics ID and user properties on your phone, replacing the ID with a new one. As a result, information already sent is no longer linked to it. Information already sent isn't deleted right away; it is deleted when the periods in Section 3 end. All versions before 2.0 have no setting in the app to turn this off. On those versions, update to 2.0 once it is out and turn it off, or delete the app, and nothing more will be sent (your diary is stored only on your phone, so please back it up first). You can also ask us to stop processing using the contact in Section 16. However, on any version, we can't stop a particular phone from sending remotely. So within 10 days of your request, we will explain why and tell you how to stop it: on app version 2.0 or later, turn it off in the setting above; on versions before 2.0, update and turn it off, or delete the app. For information already sent, if we can find the information from your phone, we will delete it within 10 days of your request; if we can't, we will tell you why. Information we can't find is still deleted when the periods in Section 3 end.</li>
<li value="6"><strong>Your responsibilities</strong>: Please don't post other people's personal information in stories against their wishes, and don't spread information you saw about friends in the Lounge against their wishes. (Cheers cards made with the app's sharing feature follow Article 8 of the Terms of Use.)</li>
</ol>
<hr />
<h2>12. Deleting your Lounge account</h2>
<p><strong>Delete it in the app</strong><br />
Lounge tab (in apps without this tab, Cocktail tab › Lounge) › person button at the top right (My Lounge) › account row near the bottom › <strong>Delete Lounge account</strong> › Delete (you can also get there from More › Cocktail Lounge)<br />
You are signed out right away, and your drink disappears from your friends' screens. If you signed in with Apple, an Apple confirmation appears at the end. Closing it cancels the deletion.</p>
<p><strong>Request it without the app</strong><br />
If you lost your phone, removed the app, or can't sign in, you can email <a href="mailto:mojitto.bar@gmail.com">mojitto.bar@gmail.com</a> by following <a href="https://mojitto.bar/delete-account/">https://mojitto.bar/delete-account/</a> (you can also call the number in Section 16). We will confirm it's you, delete the account and reply.</p>
<p><strong>What is deleted, and when</strong></p>
<ul>
<li><strong>Right away</strong>: sign-in information (Google Firebase sign-in records and your signed-in state), your invite code and invitation links, the record used to find your account by Kakao member number, the address for your notifications (push tokens), and drinks you brought into the Lounge together with the labels, stories and photos you shared with them (they also disappear from friends' screens), and your cocktail orders and the cocktails you made</li>
<li><strong>Starting a few minutes later, step by step, within 24 hours</strong>: your Lounge name, friendships, Cheers history and comments, friend requests you sent and received, your block list, sharing range settings, reports you made and their evidence, and suspension records</li>
<li>Deletion can't be undone. If you sign in again the same way, a new empty account is created.</li>
</ul>
<p><strong>What remains after deletion</strong></p>
<ul>
<li>Reports other people made about you, and their evidence: up to 90 days from each report. Your name is removed. This is to handle reports and prevent abuse.</li>
<li>Blocks other people made against you: they remain in that person's block list as an internal number only, without your name, and disappear when that person unblocks you or deletes their account.</li>
<li>Cheers check records on your former friends' side, notification logs and request-rate records: deleted automatically within two days at most.</li>
<li>Lounge server access logs: 3 months (kept as required by the Protection of Communications Secrets Act; they may remain a few days longer because of how the cleanup job runs) · other server logs: 30 days</li>
<li>If you asked by email: that email, for 30 days after our reply</li>
<li>Cocktail gifts you sent: a gift isn't linked to your account, so it is deleted 30 days after it was created whether or not you delete your account. To delete it sooner, email us with the gift link.</li>
<li>Google's backups of Google Firebase sign-in records: up to 180 days</li>
</ul>
<p><strong>Sign-in connections</strong></p>
<ul>
<li>If you signed in with Apple, the app also asks Apple to disconnect Sign in with Apple when you delete your account.</li>
<li>If you signed in with Kakao, the app also asks Kakao to disconnect when you delete your account.</li>
<li>The app does not disconnect Google. You can do it yourself in Google Account › Security › Your connections to third-party apps &amp; services.</li>
<li>If disconnecting fails, you can also do it yourself (Kakao: KakaoTalk Settings › Kakao Account › Account Use › External Service · Apple: iPhone Settings › Apple Account (your name) › Sign-In &amp; Security › Sign in with Apple).</li>
</ul>
<p><strong>Gold and your diary</strong><br />
Gold memberships and subscriptions are separate from your Lounge account, so deleting your account neither deletes nor cancels them. To cancel a subscription, use subscription management in Google Play or the App Store. The diary on your phone stays as it is, whatever happens to your Lounge account.</p>
<hr />
<h2>13. How we destroy personal information</h2>
<ol>
<li value="1">Information stored on your phone is deleted from the phone when you delete the app. We are not involved in this.</li>
<li value="2">Information on our servers is deleted without delay once its retention period in Section 3 ends or its purpose is fulfilled.
<ul>
<li>A cleanup job that runs every 10 minutes deletes Lounge information whose retention period has ended. An expiry setting (TTL) and storage lifecycle rules delete it again as a safety net.</li>
<li>Photos are checked and deleted three ways: deleted on the spot, by the cleanup job, and by storage lifecycle rules.</li>
<li>Support emails are deleted from the mailbox and its trash within 5 days after the period in Section 3 ends.</li>
</ul></li>
<li value="3">Electronic files are deleted so that they can't be recovered. Our Lounge photo storage does not keep deleted files (soft delete is off).</li>
<li value="4">We don't make separate backups of the Lounge servers. However, because of how the database works, deleted information may remain in the system in its earlier state for up to 1 hour.</li>
<li value="5">Deletion when you delete your account follows Section 12.</li>
<li value="6">Information that must be kept by law is stored separately from other information and deleted when that period ends. The information we currently keep by law, with its legal basis and period, is listed at the end of Section 3.</li>
</ol>
<hr />
<h2>14. How we keep personal information safe</h2>
<ol>
<li value="1"><strong>Only what's needed goes to our servers.</strong> Your diary stays on your phone. Only the one drink you bring into the Lounge for the day is sent, and labels, stories and photos are sent only if you choose friends to see them. Cocktail orders are sent only when you place one yourself. We never send the times you tapped emotions. We never put the types of emotions into Lounge server logs, Lounge notifications or usage statistics.</li>
<li value="2"><strong>We keep it briefly.</strong> Lounge drinks and their content are deleted 24 hours after you first enter. Other people stop seeing cocktail orders 24 hours after they are placed. Reported content, Cheers history and cocktail orders are kept for the periods in Section 3.</li>
<li value="3"><strong>We remove photo location data.</strong> Our server re-creates each photo and saves it without location or other embedded data, and doesn't keep the original. Photos are delivered without public links, only after checking every time that the viewer is allowed to see them.</li>
<li value="4"><strong>You can read only your own data.</strong> The database lets each user read only their own information, and only our server can write to it. Report and suspension records can't be read by the app.</li>
<li value="5"><strong>Friends' content is not kept on your phone.</strong> Stories and photos received from friends are held only in memory while shown on screen, and are not saved to the phone's storage or cache. On Android, screenshots are blocked on the full-screen photo view.</li>
<li value="6"><strong>Encrypted connections.</strong> All information between the app and our servers is sent over encrypted connections (HTTPS).</li>
<li value="7"><strong>Minimal logs.</strong> Lounge server logs don't record names, emotions, text, push tokens or Kakao member numbers. Error-diagnosis and payment-check logs (Section 2-B and 2-C) include your nickname and are deleted after 30 days. We don't store sign-in service tokens on our servers.</li>
<li value="8"><strong>Limited viewing.</strong> We don't view stories and photos posted in the Lounge for operating the service. We check only reported content, and only when needed to handle a report. Cocktail orders are seen by all Lounge users, so our operator checks the text when one is placed.</li>
<li value="9"><strong>Access control.</strong> Access to systems that process personal information is given only to the minimum number of people who need it for their work.</li>
<li value="10"><strong>We follow a written plan.</strong> We have an internal management plan for protecting personal information and check at least once a year that we follow it. Computers and phones used to handle personal information are fully encrypted and kept up to date with security updates.</li>
</ol>
<hr />
<h2>15. Automatic collection tools, and how to refuse them</h2>
<ol>
<li value="1">The Mojitto app doesn't use cookies. We don't show ads and we don't collect advertising IDs. (The Android app has advertising ID collection turned off in our analytics tool, and the iOS app uses an analytics tool that doesn't use advertising IDs.) The website mojitto.bar doesn't use cookies or analytics tools either, and we don't separately collect records of visits to the website (when a cocktail gift link or invitation link is opened, the page asks our servers for its content, and a server access log (Section 2-G) is recorded). However, the website is served by GitHub Pages (GitHub), and its fonts are loaded from jsDelivr. So when you open the website, connection information your browser sends, such as your IP address, is passed to these two services. Each service processes this information for security or statistics under its own privacy policy, and we don't receive or see it.</li>
<li value="2">We include Google Firebase tools in the app for usage statistics and crash reporting. What they collect is listed in Section 2-D.</li>
<li value="3">When the app communicates with our servers (including when a cocktail gift link or invitation link is opened on the web), server access logs (Section 2-G) are created automatically. They are essential to run the servers and can't be refused. Even if you don't use the Lounge, the Android app creates these logs when it sends error-diagnosis records or checks a Gold payment.</li>
<li value="4">If you don't want usage statistics collected: see Section 11-5.</li>
<li value="5">We don't use your behavioral information for personalized ads, and we don't let other companies collect it for personalized ads. (We have turned off the Google signals feature of our analytics tool and all data-sharing settings that would let Google use the statistics for its own products or for industry benchmarks.)</li>
</ol>
<hr />
<h2>16. Privacy Officer and where to request access</h2>
<ol>
<li value="1"><p>We have a Privacy Officer who oversees personal information processing and handles complaints and remedies.</p>
<p>▶ Privacy Officer</p>
<ul>
<li>Name: Junwoo Lee (이준우), Representative</li>
<li>Contact: <a href="mailto:mojitto.bar@gmail.com">mojitto.bar@gmail.com</a> · +82-10-5663-1891</li>
</ul>
<p>▶ Where to request access to your information</p>
<ul>
<li>Privacy Officer · <a href="mailto:mojitto.bar@gmail.com">mojitto.bar@gmail.com</a></li>
</ul></li>
<li value="2">You can contact us using the contact details above (email or phone) about any privacy question, complaint, remedy, or Lounge account deletion. We will reply and act without delay.</li>
</ol>
<hr />
<h2>17. Remedies for privacy infringement</h2>
<p>To seek remedies for a privacy infringement, you can apply for dispute resolution or counseling at the following Korean agencies:</p>
<ul>
<li>Personal Information Infringement Report Center: 118 (no area code) / privacy.kisa.or.kr</li>
<li>Personal Information Dispute Mediation Committee: 1833-6972 / kopico.go.kr</li>
<li>Supreme Prosecutors' Office, Cyber Investigation Division: 1301 (no area code) / spo.go.kr</li>
<li>Korean National Police Agency, Cyber Bureau: 182 (no area code) / ecrm.police.go.kr</li>
</ul>
<hr />
<h2>18. Other matters</h2>
<ul>
<li>We don't process pseudonymized information.</li>
<li>We don't carry out additional use or provision of information within the range reasonably related to the original purpose.</li>
<li>We are not required to appoint a domestic representative (that requirement applies to businesses with no address or office in Korea).</li>
</ul>
<hr />
<h2>19. Changes to this policy</h2>
<ol>
<li value="1">This policy applies from its effective date. When we add, remove or change anything, we will announce it in the app or on our website at least 7 days before the change takes effect. We will announce the following changes at least 30 days before they take effect: (a) using personal information we already hold for a new purpose, newly giving it to a third party, or newly transferring it abroad; (b) keeping personal information for longer; (c) starting to collect a new kind of information that would be collected even if you do not choose to turn on a new feature; and (d) reducing your rights. These periods are counted in full days, not counting the day of the announcement or the effective date. We will also notify users who have a Lounge account separately, for example through an in-app notice.</li>
<li value="2">We publish changes as a before-and-after comparison (in Korean): <a href="https://mojitto.bar/privacy/changes-2026-12-29/">https://mojitto.bar/privacy/changes-2026-12-29/</a> (for the December 17, 2026 revision: <a href="https://mojitto.bar/privacy/changes-2026-12-17/">https://mojitto.bar/privacy/changes-2026-12-17/</a> · for the November 22, 2026 revision: <a href="https://mojitto.bar/privacy/changes-2026-11-22/">https://mojitto.bar/privacy/changes-2026-11-22/</a> · for the November 14, 2026 revision: <a href="https://mojitto.bar/privacy/changes-2026-11-14/">https://mojitto.bar/privacy/changes-2026-11-14/</a>)</li>
<li value="3">Previous privacy policies
<ul>
<li>December 17, 2026 – December 28, 2026: <a href="https://mojitto.bar/privacy/2026-12-17/">https://mojitto.bar/privacy/2026-12-17/</a></li>
<li>November 22, 2026 – December 16, 2026: <a href="https://mojitto.bar/privacy/2026-11-22/">https://mojitto.bar/privacy/2026-11-22/</a></li>
<li>November 14, 2026 – November 21, 2026: <a href="https://mojitto.bar/privacy/2026-11-14/">https://mojitto.bar/privacy/2026-11-14/</a></li>
<li>July 16, 2026 – November 13, 2026 (in Korean): <a href="https://mojitto.bar/privacy/2026-07-16/">https://mojitto.bar/privacy/2026-07-16/</a></li>
<li>December 8, 2020 – July 15, 2026 (in Korean): <a href="https://mojitto.bar/privacy/2020-12-08/">https://mojitto.bar/privacy/2020-12-08/</a></li>
</ul></li>
<li value="4">This revision (effective December 29, 2026) adds cocktail orders, and was announced on December 21, 2026, under paragraph 1.</li>
</ol>
`,qo={key:`2027-01-17`,ko:{__html:Vo},en:{__html:Ho},notice:Bo,dateKo:`2027년 1월 17일`,dateEn:`January 17, 2027`,titleKo:`1월 17일부터 방침에 메타 광고 성과 측정 항목이 더해져요`,titleEn:`Measuring our ads on Meta is added to the Privacy Policy from January 17`},Jo={key:`2027-01-08`,ko:{__html:Uo},en:{__html:Wo},notice:zo,dateKo:`2027년 1월 8일`,dateEn:`January 8, 2027`,untilKo:`2027년 1월 16일`,spanEn:`January 8 – 16, 2027`,titleKo:`1월 8일부터 방침에 주문서 링크 항목이 더해져요`,titleEn:`Order links are added to the Privacy Policy from January 8`},Yo={key:`2026-12-29`,ko:{__html:Go},en:{__html:Ko},dateKo:`2026년 12월 29일`,untilKo:`2027년 1월 7일`,spanEn:`December 29, 2026 – January 7, 2027`},Xo=`mojitto.bar@gmail.com`,Zo=I.div`
  width: 100%;
  min-width: 0;
  padding: 0 20px 20px;
  display: flex;
  flex-direction: column;
`,Qo=I.div`
  display: flex;
  justify-content: flex-end;
  margin-bottom: 6px;
`,$o=I.button`
  background: none;
  border: 0;
  padding: 0;
  font: inherit;
  color: inherit;
  cursor: inherit;
  text-align: left;
  text-decoration: underline;
  text-underline-offset: 3px;
`,es=I($o)`
  font-size: 14px;
  color: rgba(255, 255, 255, 0.45);
  text-decoration: none;
  &:hover {
    color: rgba(255, 255, 255, 1);
  }
`,ts=I.aside`
  margin: 4px 0 32px;
  padding: 18px 20px;
  border-radius: 14px;
  background: rgba(255, 255, 255, 0.06);
  border: 1px solid rgba(255, 255, 255, 0.14);
  line-height: 1.65;
  word-break: keep-all;
  overflow-wrap: anywhere;
  -webkit-user-select: text;
  user-select: text;
`,ns=I.h2`
  font-size: 17px;
  font-weight: 700;
  line-height: 1.4;
  margin-bottom: 8px;
`,rs=I.p`
  font-size: 16px;
  color: rgba(255, 255, 255, 0.74);
  a {
    text-decoration: underline;
    text-underline-offset: 3px;
  }
`,is=I.div`
  margin-top: 10px;
  font-size: 15px;
  display: flex;
  flex-wrap: wrap;
  gap: 6px 16px;
  a {
    text-decoration: underline;
    text-underline-offset: 3px;
  }
`,as=I.div`
  margin-top: 18px;
  padding-top: 16px;
  border-top: 1px solid rgba(255, 255, 255, 0.14);
`,os=I.div`
  font-size: 13px;
  font-weight: 600;
  color: #8ee6c4;
  margin: 0 0 4px;
`,ss=I.hr`
  width: 100%;
  border: 0;
  border-top: 1px solid rgba(255, 255, 255, 0.14);
  margin: 44px 0 24px;
`,cs=I.article`
  width: 100%;
  min-width: 0;
  font-size: 16px;
  line-height: 1.65;
  color: rgba(255, 255, 255, 0.74);
  word-break: keep-all;
  overflow-wrap: anywhere;
  -webkit-user-select: text;
  user-select: text;

  h1 {
    font-size: 26px;
    font-weight: 700;
    line-height: 1.3;
    color: #fff;
    margin: 8px 0 18px;
  }
  h2 {
    font-size: 20px;
    font-weight: 700;
    line-height: 1.4;
    color: #fff;
    margin: 34px 0 12px;
  }
  h3 {
    font-size: 17px;
    font-weight: 700;
    line-height: 1.45;
    color: #fff;
    margin: 26px 0 10px;
  }
  p {
    margin: 10px 0;
  }
  ul,
  ol {
    margin: 10px 0;
    padding-left: 24px;
  }
  ul {
    list-style: disc;
  }
  ul ul {
    list-style: circle;
  }
  ol {
    list-style: decimal;
  }
  li + li {
    margin-top: 6px;
  }
  li > ul,
  li > ol,
  li > p {
    margin-top: 6px;
    margin-bottom: 0;
  }
  strong {
    font-weight: 700;
    color: #fff;
  }
  a {
    text-decoration: underline;
    text-underline-offset: 3px;
  }
  hr {
    border: 0;
    border-top: 1px solid rgba(255, 255, 255, 0.14);
    margin: 32px 0;
  }
  .table-wrap {
    overflow-x: auto;
    margin: 12px 0;
    -webkit-overflow-scrolling: touch;
  }
  table {
    border-collapse: collapse;
    width: 100%;
    font-size: 14px;
    line-height: 1.55;
  }
  th,
  td {
    border: 1px solid rgba(255, 255, 255, 0.14);
    padding: 8px 10px;
    text-align: left;
    vertical-align: top;
    min-width: 3em;
  }
  table.cols-3 {
    min-width: 30em;
  }
  table.cols-4,
  table.cols-5,
  table.cols-6 {
    min-width: 42em;
  }
  th {
    color: #fff;
    font-weight: 700;
    background: rgba(255, 255, 255, 0.06);
  }
`,ls=e=>{let t=document.getElementById(e);t&&t.scrollIntoView({behavior:`smooth`,block:`start`})},us=e=>e.split(Xo).flatMap((e,t)=>t===0?[e]:[(0,L.jsx)(`a`,{href:`mailto:${Xo}`,children:Xo},t),e]),ds=({rev:e,current:t})=>(0,L.jsxs)(ts,{"aria-labelledby":`policy-notice-${e.key}`,"data-policy-notice":e.key,children:[(0,L.jsx)(ns,{id:`policy-notice-${e.key}`,children:e.titleKo}),(0,L.jsx)(rs,{children:us(e.notice.ko)}),(0,L.jsxs)(is,{children:[(0,L.jsx)(`a`,{href:`/privacy/changes-${e.key}/`,children:`바뀌는 점 — 변경 전·후 비교표`}),(0,L.jsx)($o,{type:`button`,onClick:()=>ls(`privacy-${e.key}`),children:`새 방침 전문`}),(0,L.jsxs)($o,{type:`button`,onClick:()=>ls(`privacy-${t.key}`),children:[`지금 방침 전문(`,t.dateKo,` 시행)`]})]}),(0,L.jsxs)(as,{lang:`en`,children:[(0,L.jsx)(ns,{children:e.titleEn}),(0,L.jsx)(rs,{children:us(e.notice.en)}),(0,L.jsxs)(is,{children:[(0,L.jsx)(`a`,{href:`/privacy/changes-${e.key}/`,children:`Comparison table (in Korean)`}),(0,L.jsx)($o,{type:`button`,onClick:()=>ls(`privacy-${e.key}-en`),children:`New Privacy Policy in English`}),(0,L.jsx)($o,{type:`button`,onClick:()=>ls(`privacy-${t.key}-en`),children:`Current Privacy Policy in English`})]})]})]}),fs=({rev:e})=>(0,L.jsxs)(L.Fragment,{children:[(0,L.jsxs)(os,{children:[`새 방침 · `,e.dateKo,`부터 시행`]}),(0,L.jsx)(cs,{id:`privacy-${e.key}`,lang:`ko`,dangerouslySetInnerHTML:e.ko}),(0,L.jsx)(ss,{}),(0,L.jsxs)(os,{lang:`en`,children:[`New policy · effective `,e.dateEn]}),(0,L.jsx)(cs,{id:`privacy-${e.key}-en`,lang:`en`,dangerouslySetInnerHTML:e.en}),(0,L.jsx)(ss,{})]}),ps=({rev:e})=>(0,L.jsxs)(`section`,{id:`privacy-${e.key}`,"data-policy-current":e.key,children:[(0,L.jsxs)(os,{children:[`지금 시행 중인 방침 · `,e.dateKo,` ~ `,e.untilKo]}),(0,L.jsx)(cs,{lang:`ko`,dangerouslySetInnerHTML:e.ko}),(0,L.jsx)(ss,{}),(0,L.jsxs)(os,{lang:`en`,children:[`Current policy · `,e.spanEn]}),(0,L.jsx)(cs,{id:`privacy-${e.key}-en`,lang:`en`,dangerouslySetInnerHTML:e.en})]}),ms=()=>{let e=Ro(Po),t=Ro(Fo),n=t?[]:e?[qo]:[Jo,qo],r=t?qo:e?Jo:Yo;return(0,x.useEffect)(()=>(document.title=`개인정보처리방침 | 모지또`,()=>{document.title=`모지또 | Mojitto`}),[]),(0,L.jsxs)(L.Fragment,{children:[(0,L.jsx)(uo,{}),(0,L.jsxs)(ro,{children:[(0,L.jsx)(mo,{}),(0,L.jsxs)(Zo,{children:[(0,L.jsx)(Qo,{children:(0,L.jsx)(es,{type:`button`,onClick:()=>ls(`privacy-${(n[0]??r).key}-en`),children:`English`})}),n.map(e=>(0,L.jsx)(ds,{rev:e,current:r},e.key)),n.map(e=>(0,L.jsx)(fs,{rev:e},e.key)),n.length>0?(0,L.jsx)(ps,{rev:r}):(0,L.jsxs)(L.Fragment,{children:[(0,L.jsx)(cs,{id:`privacy-${r.key}`,lang:`ko`,dangerouslySetInnerHTML:r.ko}),(0,L.jsx)(ss,{}),(0,L.jsx)(cs,{id:`privacy-${r.key}-en`,lang:`en`,dangerouslySetInnerHTML:r.en})]})]})]})]})},hs=()=>{let{pathname:e}=ht(),t=(0,x.useRef)(!0);return(0,x.useLayoutEffect)(()=>{if(t.current){t.current=!1;return}window.scrollTo({top:0,left:0,behavior:`instant`})},[e]),null},gs=()=>(0,L.jsxs)(Pn,{children:[(0,L.jsx)(hs,{}),(0,L.jsxs)(Kt,{children:[(0,L.jsx)(Wt,{path:`/`,element:(0,L.jsx)(No,{})}),(0,L.jsx)(Wt,{path:`/privacy`,element:(0,L.jsx)(ms,{})}),(0,L.jsx)(Wt,{path:`*`,element:(0,L.jsx)(Ut,{to:`/`,replace:!0})})]})]}),_s=function(e,t){return Object.defineProperty?Object.defineProperty(e,"raw",{value:t}):e.raw=t,e},vs=Ya(ys||=_s([`
/* http://meyerweb.com/eric/tools/css/reset/
   v5.0.1 | 20191019
   License: none (public domain)
*/

html, body, div, span, applet, object, iframe,
h1, h2, h3, h4, h5, h6, p, blockquote, pre,
a, abbr, acronym, address, big, cite, code,
del, dfn, em, img, ins, kbd, q, s, samp,
small, strike, strong, sub, sup, tt, var,
b, u, i, center,
dl, dt, dd, menu, ol, ul, li,
fieldset, form, label, legend,
table, caption, tbody, tfoot, thead, tr, th, td,
article, aside, canvas, details, embed,
figure, figcaption, footer, header, hgroup,
main, menu, nav, output, ruby, section, summary,
time, mark, audio, video {
  margin: 0;
  padding: 0;
  border: 0;
  font-size: 100%;
  font: inherit;
  vertical-align: baseline;
}
/* HTML5 display-role reset for older browsers */
article, aside, details, figcaption, figure,
footer, header, hgroup, main, menu, nav, section {
  display: block;
}
/* HTML5 hidden-attribute fix for newer browsers */
*[hidden] {
    display: none;
}
body {
  line-height: 1;
}
menu, ol, ul {
  list-style: none;
}
blockquote, q {
  quotes: none;
}
blockquote:before, blockquote:after,
q:before, q:after {
  content: '';
  content: none;
}
table {
  border-collapse: collapse;
  border-spacing: 0;
}
`],[`
/* http://meyerweb.com/eric/tools/css/reset/
   v5.0.1 | 20191019
   License: none (public domain)
*/

html, body, div, span, applet, object, iframe,
h1, h2, h3, h4, h5, h6, p, blockquote, pre,
a, abbr, acronym, address, big, cite, code,
del, dfn, em, img, ins, kbd, q, s, samp,
small, strike, strong, sub, sup, tt, var,
b, u, i, center,
dl, dt, dd, menu, ol, ul, li,
fieldset, form, label, legend,
table, caption, tbody, tfoot, thead, tr, th, td,
article, aside, canvas, details, embed,
figure, figcaption, footer, header, hgroup,
main, menu, nav, output, ruby, section, summary,
time, mark, audio, video {
  margin: 0;
  padding: 0;
  border: 0;
  font-size: 100%;
  font: inherit;
  vertical-align: baseline;
}
/* HTML5 display-role reset for older browsers */
article, aside, details, figcaption, figure,
footer, header, hgroup, main, menu, nav, section {
  display: block;
}
/* HTML5 hidden-attribute fix for newer browsers */
*[hidden] {
    display: none;
}
body {
  line-height: 1;
}
menu, ol, ul {
  list-style: none;
}
blockquote, q {
  quotes: none;
}
blockquote:before, blockquote:after,
q:before, q:after {
  content: '';
  content: none;
}
table {
  border-collapse: collapse;
  border-spacing: 0;
}
`]));$a(bs||=_s([``,``],[``,``]),vs);var ys,bs,xs=$a`
${vs};

@font-face {
  font-family: "GmarketSans";
  font-weight: 300;
  src: url(${`/assets/GmarketSansMedium-BlunDzY-.ttf`}) format('truetype');
  font-display: swap;
}

::selection {
  background: rgba(255, 255, 255, 1);
}

a {
  text-decoration: none;
  color: inherit;
  cursor: none;
}

* {
  box-sizing: border-box;
}

html {
  margin: 0;
  scroll-behavior: smooth;
  /* 커스텀 이모지 커서(Components/Cursor)가 기본 커서를 대신한다 */
  cursor: none;
}

body {
  font-family: Pretendard, -apple-system, BlinkMacSystemFont, system-ui, Roboto, 'Helvetica Neue', 'Segoe UI', 'Apple SD Gothic Neo', 'Noto Sans KR', 'Malgun Gothic', sans-serif;
  font-size: 14px;
  overflow-x: hidden;
  display: flex;
  justify-content: center;
  background-color: rgba(12, 12, 12, 1.0);
  color: rgba(255, 255, 255, 1);
}

/* 터치 기기에선 Cursor가 렌더되지 않으므로 기본 커서를 되살린다.
   (원본은 이 해제가 없어, 마우스를 붙인 태블릿 등에서 커서가 사라지는 사각이 있었다) */
@media (pointer: coarse) {
  html, a { cursor: auto; }
}

.dD {
  -webkit-touch-callout: none;
  -webkit-user-select: none;
  user-select: none;
}

::-webkit-scrollbar { width: 0px; }
::-webkit-scrollbar-track { background: transparent; }
::-webkit-scrollbar-thumb { background: transparent; }

.hide-scrollbar {
  scrollbar-width: none;
  -ms-overflow-style: -ms-autohiding-scrollbar;
}
.hide-scrollbar::-webkit-scrollbar {
  display: none;
}
`;function Ss(){return(0,L.jsxs)(L.Fragment,{children:[(0,L.jsx)(xs,{}),(0,L.jsx)(gs,{})]})}(0,ni.createRoot)(document.getElementById(`root`)).render((0,L.jsx)(x.StrictMode,{children:(0,L.jsx)(Ss,{})}));