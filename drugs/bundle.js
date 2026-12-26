function Mw(t){return t&&t.__esModule&&Object.prototype.hasOwnProperty.call(t,"default")?t.default:t}var Om={exports:{}},el={},Dm={exports:{}},K={};/**
 * @license React
 * react.production.min.js
 *
 * Copyright (c) Facebook, Inc. and its affiliates.
 *
 * This source code is licensed under the MIT license found in the
 * LICENSE file in the root directory of this source tree.
 */var Ys=Symbol.for("react.element"),jw=Symbol.for("react.portal"),Fw=Symbol.for("react.fragment"),Uw=Symbol.for("react.strict_mode"),zw=Symbol.for("react.profiler"),Ww=Symbol.for("react.provider"),Vw=Symbol.for("react.context"),Bw=Symbol.for("react.forward_ref"),Hw=Symbol.for("react.suspense"),$w=Symbol.for("react.memo"),Gw=Symbol.for("react.lazy"),Xh=Symbol.iterator;function Kw(t){return t===null||typeof t!="object"?null:(t=Xh&&t[Xh]||t["@@iterator"],typeof t=="function"?t:null)}var Mm={isMounted:function(){return!1},enqueueForceUpdate:function(){},enqueueReplaceState:function(){},enqueueSetState:function(){}},jm=Object.assign,Fm={};function Si(t,e,n){this.props=t,this.context=e,this.refs=Fm,this.updater=n||Mm}Si.prototype.isReactComponent={};Si.prototype.setState=function(t,e){if(typeof t!="object"&&typeof t!="function"&&t!=null)throw Error("setState(...): takes an object of state variables to update or a function which returns an object of state variables.");this.updater.enqueueSetState(this,t,e,"setState")};Si.prototype.forceUpdate=function(t){this.updater.enqueueForceUpdate(this,t,"forceUpdate")};function Um(){}Um.prototype=Si.prototype;function Xu(t,e,n){this.props=t,this.context=e,this.refs=Fm,this.updater=n||Mm}var Ju=Xu.prototype=new Um;Ju.constructor=Xu;jm(Ju,Si.prototype);Ju.isPureReactComponent=!0;var Jh=Array.isArray,zm=Object.prototype.hasOwnProperty,Zu={current:null},Wm={key:!0,ref:!0,__self:!0,__source:!0};function Vm(t,e,n){var r,i={},s=null,o=null;if(e!=null)for(r in e.ref!==void 0&&(o=e.ref),e.key!==void 0&&(s=""+e.key),e)zm.call(e,r)&&!Wm.hasOwnProperty(r)&&(i[r]=e[r]);var a=arguments.length-2;if(a===1)i.children=n;else if(1<a){for(var l=Array(a),u=0;u<a;u++)l[u]=arguments[u+2];i.children=l}if(t&&t.defaultProps)for(r in a=t.defaultProps,a)i[r]===void 0&&(i[r]=a[r]);return{$$typeof:Ys,type:t,key:s,ref:o,props:i,_owner:Zu.current}}function qw(t,e){return{$$typeof:Ys,type:t.type,key:e,ref:t.ref,props:t.props,_owner:t._owner}}function ed(t){return typeof t=="object"&&t!==null&&t.$$typeof===Ys}function Yw(t){var e={"=":"=0",":":"=2"};return"$"+t.replace(/[=:]/g,function(n){return e[n]})}var Zh=/\/+/g;function Wl(t,e){return typeof t=="object"&&t!==null&&t.key!=null?Yw(""+t.key):e.toString(36)}function zo(t,e,n,r,i){var s=typeof t;(s==="undefined"||s==="boolean")&&(t=null);var o=!1;if(t===null)o=!0;else switch(s){case"string":case"number":o=!0;break;case"object":switch(t.$$typeof){case Ys:case jw:o=!0}}if(o)return o=t,i=i(o),t=r===""?"."+Wl(o,0):r,Jh(i)?(n="",t!=null&&(n=t.replace(Zh,"$&/")+"/"),zo(i,e,n,"",function(u){return u})):i!=null&&(ed(i)&&(i=qw(i,n+(!i.key||o&&o.key===i.key?"":(""+i.key).replace(Zh,"$&/")+"/")+t)),e.push(i)),1;if(o=0,r=r===""?".":r+":",Jh(t))for(var a=0;a<t.length;a++){s=t[a];var l=r+Wl(s,a);o+=zo(s,e,n,l,i)}else if(l=Kw(t),typeof l=="function")for(t=l.call(t),a=0;!(s=t.next()).done;)s=s.value,l=r+Wl(s,a++),o+=zo(s,e,n,l,i);else if(s==="object")throw e=String(t),Error("Objects are not valid as a React child (found: "+(e==="[object Object]"?"object with keys {"+Object.keys(t).join(", ")+"}":e)+"). If you meant to render a collection of children, use an array instead.");return o}function yo(t,e,n){if(t==null)return t;var r=[],i=0;return zo(t,r,"","",function(s){return e.call(n,s,i++)}),r}function Qw(t){if(t._status===-1){var e=t._result;e=e(),e.then(function(n){(t._status===0||t._status===-1)&&(t._status=1,t._result=n)},function(n){(t._status===0||t._status===-1)&&(t._status=2,t._result=n)}),t._status===-1&&(t._status=0,t._result=e)}if(t._status===1)return t._result.default;throw t._result}var qe={current:null},Wo={transition:null},Xw={ReactCurrentDispatcher:qe,ReactCurrentBatchConfig:Wo,ReactCurrentOwner:Zu};function Bm(){throw Error("act(...) is not supported in production builds of React.")}K.Children={map:yo,forEach:function(t,e,n){yo(t,function(){e.apply(this,arguments)},n)},count:function(t){var e=0;return yo(t,function(){e++}),e},toArray:function(t){return yo(t,function(e){return e})||[]},only:function(t){if(!ed(t))throw Error("React.Children.only expected to receive a single React element child.");return t}};K.Component=Si;K.Fragment=Fw;K.Profiler=zw;K.PureComponent=Xu;K.StrictMode=Uw;K.Suspense=Hw;K.__SECRET_INTERNALS_DO_NOT_USE_OR_YOU_WILL_BE_FIRED=Xw;K.act=Bm;K.cloneElement=function(t,e,n){if(t==null)throw Error("React.cloneElement(...): The argument must be a React element, but you passed "+t+".");var r=jm({},t.props),i=t.key,s=t.ref,o=t._owner;if(e!=null){if(e.ref!==void 0&&(s=e.ref,o=Zu.current),e.key!==void 0&&(i=""+e.key),t.type&&t.type.defaultProps)var a=t.type.defaultProps;for(l in e)zm.call(e,l)&&!Wm.hasOwnProperty(l)&&(r[l]=e[l]===void 0&&a!==void 0?a[l]:e[l])}var l=arguments.length-2;if(l===1)r.children=n;else if(1<l){a=Array(l);for(var u=0;u<l;u++)a[u]=arguments[u+2];r.children=a}return{$$typeof:Ys,type:t.type,key:i,ref:s,props:r,_owner:o}};K.createContext=function(t){return t={$$typeof:Vw,_currentValue:t,_currentValue2:t,_threadCount:0,Provider:null,Consumer:null,_defaultValue:null,_globalName:null},t.Provider={$$typeof:Ww,_context:t},t.Consumer=t};K.createElement=Vm;K.createFactory=function(t){var e=Vm.bind(null,t);return e.type=t,e};K.createRef=function(){return{current:null}};K.forwardRef=function(t){return{$$typeof:Bw,render:t}};K.isValidElement=ed;K.lazy=function(t){return{$$typeof:Gw,_payload:{_status:-1,_result:t},_init:Qw}};K.memo=function(t,e){return{$$typeof:$w,type:t,compare:e===void 0?null:e}};K.startTransition=function(t){var e=Wo.transition;Wo.transition={};try{t()}finally{Wo.transition=e}};K.unstable_act=Bm;K.useCallback=function(t,e){return qe.current.useCallback(t,e)};K.useContext=function(t){return qe.current.useContext(t)};K.useDebugValue=function(){};K.useDeferredValue=function(t){return qe.current.useDeferredValue(t)};K.useEffect=function(t,e){return qe.current.useEffect(t,e)};K.useId=function(){return qe.current.useId()};K.useImperativeHandle=function(t,e,n){return qe.current.useImperativeHandle(t,e,n)};K.useInsertionEffect=function(t,e){return qe.current.useInsertionEffect(t,e)};K.useLayoutEffect=function(t,e){return qe.current.useLayoutEffect(t,e)};K.useMemo=function(t,e){return qe.current.useMemo(t,e)};K.useReducer=function(t,e,n){return qe.current.useReducer(t,e,n)};K.useRef=function(t){return qe.current.useRef(t)};K.useState=function(t){return qe.current.useState(t)};K.useSyncExternalStore=function(t,e,n){return qe.current.useSyncExternalStore(t,e,n)};K.useTransition=function(){return qe.current.useTransition()};K.version="18.3.1";Dm.exports=K;var E=Dm.exports;const Hm=Mw(E);/**
 * @license React
 * react-jsx-runtime.production.min.js
 *
 * Copyright (c) Facebook, Inc. and its affiliates.
 *
 * This source code is licensed under the MIT license found in the
 * LICENSE file in the root directory of this source tree.
 */var Jw=E,Zw=Symbol.for("react.element"),eS=Symbol.for("react.fragment"),tS=Object.prototype.hasOwnProperty,nS=Jw.__SECRET_INTERNALS_DO_NOT_USE_OR_YOU_WILL_BE_FIRED.ReactCurrentOwner,rS={key:!0,ref:!0,__self:!0,__source:!0};function $m(t,e,n){var r,i={},s=null,o=null;n!==void 0&&(s=""+n),e.key!==void 0&&(s=""+e.key),e.ref!==void 0&&(o=e.ref);for(r in e)tS.call(e,r)&&!rS.hasOwnProperty(r)&&(i[r]=e[r]);if(t&&t.defaultProps)for(r in e=t.defaultProps,e)i[r]===void 0&&(i[r]=e[r]);return{$$typeof:Zw,type:t,key:s,ref:o,props:i,_owner:nS.current}}el.Fragment=eS;el.jsx=$m;el.jsxs=$m;Om.exports=el;var c=Om.exports,Gm={exports:{}},dt={},Km={exports:{}},qm={};/**
 * @license React
 * scheduler.production.min.js
 *
 * Copyright (c) Facebook, Inc. and its affiliates.
 *
 * This source code is licensed under the MIT license found in the
 * LICENSE file in the root directory of this source tree.
 */(function(t){function e(R,F){var U=R.length;R.push(F);e:for(;0<U;){var Y=U-1>>>1,C=R[Y];if(0<i(C,F))R[Y]=F,R[U]=C,U=Y;else break e}}function n(R){return R.length===0?null:R[0]}function r(R){if(R.length===0)return null;var F=R[0],U=R.pop();if(U!==F){R[0]=U;e:for(var Y=0,C=R.length,Qe=C>>>1;Y<Qe;){var Xe=2*(Y+1)-1,pt=R[Xe],Ve=Xe+1,_n=R[Ve];if(0>i(pt,U))Ve<C&&0>i(_n,pt)?(R[Y]=_n,R[Ve]=U,Y=Ve):(R[Y]=pt,R[Xe]=U,Y=Xe);else if(Ve<C&&0>i(_n,U))R[Y]=_n,R[Ve]=U,Y=Ve;else break e}}return F}function i(R,F){var U=R.sortIndex-F.sortIndex;return U!==0?U:R.id-F.id}if(typeof performance=="object"&&typeof performance.now=="function"){var s=performance;t.unstable_now=function(){return s.now()}}else{var o=Date,a=o.now();t.unstable_now=function(){return o.now()-a}}var l=[],u=[],d=1,h=null,f=3,y=!1,_=!1,v=!1,k=typeof setTimeout=="function"?setTimeout:null,m=typeof clearTimeout=="function"?clearTimeout:null,p=typeof setImmediate<"u"?setImmediate:null;typeof navigator<"u"&&navigator.scheduling!==void 0&&navigator.scheduling.isInputPending!==void 0&&navigator.scheduling.isInputPending.bind(navigator.scheduling);function g(R){for(var F=n(u);F!==null;){if(F.callback===null)r(u);else if(F.startTime<=R)r(u),F.sortIndex=F.expirationTime,e(l,F);else break;F=n(u)}}function S(R){if(v=!1,g(R),!_)if(n(l)!==null)_=!0,D(x);else{var F=n(u);F!==null&&ft(S,F.startTime-R)}}function x(R,F){_=!1,v&&(v=!1,m(N),N=-1),y=!0;var U=f;try{for(g(F),h=n(l);h!==null&&(!(h.expirationTime>F)||R&&!W());){var Y=h.callback;if(typeof Y=="function"){h.callback=null,f=h.priorityLevel;var C=Y(h.expirationTime<=F);F=t.unstable_now(),typeof C=="function"?h.callback=C:h===n(l)&&r(l),g(F)}else r(l);h=n(l)}if(h!==null)var Qe=!0;else{var Xe=n(u);Xe!==null&&ft(S,Xe.startTime-F),Qe=!1}return Qe}finally{h=null,f=U,y=!1}}var P=!1,b=null,N=-1,z=5,O=-1;function W(){return!(t.unstable_now()-O<z)}function ne(){if(b!==null){var R=t.unstable_now();O=R;var F=!0;try{F=b(!0,R)}finally{F?X():(P=!1,b=null)}}else P=!1}var X;if(typeof p=="function")X=function(){p(ne)};else if(typeof MessageChannel<"u"){var ve=new MessageChannel,V=ve.port2;ve.port1.onmessage=ne,X=function(){V.postMessage(null)}}else X=function(){k(ne,0)};function D(R){b=R,P||(P=!0,X())}function ft(R,F){N=k(function(){R(t.unstable_now())},F)}t.unstable_IdlePriority=5,t.unstable_ImmediatePriority=1,t.unstable_LowPriority=4,t.unstable_NormalPriority=3,t.unstable_Profiling=null,t.unstable_UserBlockingPriority=2,t.unstable_cancelCallback=function(R){R.callback=null},t.unstable_continueExecution=function(){_||y||(_=!0,D(x))},t.unstable_forceFrameRate=function(R){0>R||125<R?console.error("forceFrameRate takes a positive int between 0 and 125, forcing frame rates higher than 125 fps is not supported"):z=0<R?Math.floor(1e3/R):5},t.unstable_getCurrentPriorityLevel=function(){return f},t.unstable_getFirstCallbackNode=function(){return n(l)},t.unstable_next=function(R){switch(f){case 1:case 2:case 3:var F=3;break;default:F=f}var U=f;f=F;try{return R()}finally{f=U}},t.unstable_pauseExecution=function(){},t.unstable_requestPaint=function(){},t.unstable_runWithPriority=function(R,F){switch(R){case 1:case 2:case 3:case 4:case 5:break;default:R=3}var U=f;f=R;try{return F()}finally{f=U}},t.unstable_scheduleCallback=function(R,F,U){var Y=t.unstable_now();switch(typeof U=="object"&&U!==null?(U=U.delay,U=typeof U=="number"&&0<U?Y+U:Y):U=Y,R){case 1:var C=-1;break;case 2:C=250;break;case 5:C=1073741823;break;case 4:C=1e4;break;default:C=5e3}return C=U+C,R={id:d++,callback:F,priorityLevel:R,startTime:U,expirationTime:C,sortIndex:-1},U>Y?(R.sortIndex=U,e(u,R),n(l)===null&&R===n(u)&&(v?(m(N),N=-1):v=!0,ft(S,U-Y))):(R.sortIndex=C,e(l,R),_||y||(_=!0,D(x))),R},t.unstable_shouldYield=W,t.unstable_wrapCallback=function(R){var F=f;return function(){var U=f;f=F;try{return R.apply(this,arguments)}finally{f=U}}}})(qm);Km.exports=qm;var iS=Km.exports;/**
 * @license React
 * react-dom.production.min.js
 *
 * Copyright (c) Facebook, Inc. and its affiliates.
 *
 * This source code is licensed under the MIT license found in the
 * LICENSE file in the root directory of this source tree.
 */var sS=E,ut=iS;function I(t){for(var e="https://reactjs.org/docs/error-decoder.html?invariant="+t,n=1;n<arguments.length;n++)e+="&args[]="+encodeURIComponent(arguments[n]);return"Minified React error #"+t+"; visit "+e+" for the full message or use the non-minified dev environment for full errors and additional helpful warnings."}var Ym=new Set,ms={};function Tr(t,e){ai(t,e),ai(t+"Capture",e)}function ai(t,e){for(ms[t]=e,t=0;t<e.length;t++)Ym.add(e[t])}var an=!(typeof window>"u"||typeof window.document>"u"||typeof window.document.createElement>"u"),Pc=Object.prototype.hasOwnProperty,oS=/^[:A-Z_a-z\u00C0-\u00D6\u00D8-\u00F6\u00F8-\u02FF\u0370-\u037D\u037F-\u1FFF\u200C-\u200D\u2070-\u218F\u2C00-\u2FEF\u3001-\uD7FF\uF900-\uFDCF\uFDF0-\uFFFD][:A-Z_a-z\u00C0-\u00D6\u00D8-\u00F6\u00F8-\u02FF\u0370-\u037D\u037F-\u1FFF\u200C-\u200D\u2070-\u218F\u2C00-\u2FEF\u3001-\uD7FF\uF900-\uFDCF\uFDF0-\uFFFD\-.0-9\u00B7\u0300-\u036F\u203F-\u2040]*$/,ef={},tf={};function aS(t){return Pc.call(tf,t)?!0:Pc.call(ef,t)?!1:oS.test(t)?tf[t]=!0:(ef[t]=!0,!1)}function lS(t,e,n,r){if(n!==null&&n.type===0)return!1;switch(typeof e){case"function":case"symbol":return!0;case"boolean":return r?!1:n!==null?!n.acceptsBooleans:(t=t.toLowerCase().slice(0,5),t!=="data-"&&t!=="aria-");default:return!1}}function cS(t,e,n,r){if(e===null||typeof e>"u"||lS(t,e,n,r))return!0;if(r)return!1;if(n!==null)switch(n.type){case 3:return!e;case 4:return e===!1;case 5:return isNaN(e);case 6:return isNaN(e)||1>e}return!1}function Ye(t,e,n,r,i,s,o){this.acceptsBooleans=e===2||e===3||e===4,this.attributeName=r,this.attributeNamespace=i,this.mustUseProperty=n,this.propertyName=t,this.type=e,this.sanitizeURL=s,this.removeEmptyString=o}var De={};"children dangerouslySetInnerHTML defaultValue defaultChecked innerHTML suppressContentEditableWarning suppressHydrationWarning style".split(" ").forEach(function(t){De[t]=new Ye(t,0,!1,t,null,!1,!1)});[["acceptCharset","accept-charset"],["className","class"],["htmlFor","for"],["httpEquiv","http-equiv"]].forEach(function(t){var e=t[0];De[e]=new Ye(e,1,!1,t[1],null,!1,!1)});["contentEditable","draggable","spellCheck","value"].forEach(function(t){De[t]=new Ye(t,2,!1,t.toLowerCase(),null,!1,!1)});["autoReverse","externalResourcesRequired","focusable","preserveAlpha"].forEach(function(t){De[t]=new Ye(t,2,!1,t,null,!1,!1)});"allowFullScreen async autoFocus autoPlay controls default defer disabled disablePictureInPicture disableRemotePlayback formNoValidate hidden loop noModule noValidate open playsInline readOnly required reversed scoped seamless itemScope".split(" ").forEach(function(t){De[t]=new Ye(t,3,!1,t.toLowerCase(),null,!1,!1)});["checked","multiple","muted","selected"].forEach(function(t){De[t]=new Ye(t,3,!0,t,null,!1,!1)});["capture","download"].forEach(function(t){De[t]=new Ye(t,4,!1,t,null,!1,!1)});["cols","rows","size","span"].forEach(function(t){De[t]=new Ye(t,6,!1,t,null,!1,!1)});["rowSpan","start"].forEach(function(t){De[t]=new Ye(t,5,!1,t.toLowerCase(),null,!1,!1)});var td=/[\-:]([a-z])/g;function nd(t){return t[1].toUpperCase()}"accent-height alignment-baseline arabic-form baseline-shift cap-height clip-path clip-rule color-interpolation color-interpolation-filters color-profile color-rendering dominant-baseline enable-background fill-opacity fill-rule flood-color flood-opacity font-family font-size font-size-adjust font-stretch font-style font-variant font-weight glyph-name glyph-orientation-horizontal glyph-orientation-vertical horiz-adv-x horiz-origin-x image-rendering letter-spacing lighting-color marker-end marker-mid marker-start overline-position overline-thickness paint-order panose-1 pointer-events rendering-intent shape-rendering stop-color stop-opacity strikethrough-position strikethrough-thickness stroke-dasharray stroke-dashoffset stroke-linecap stroke-linejoin stroke-miterlimit stroke-opacity stroke-width text-anchor text-decoration text-rendering underline-position underline-thickness unicode-bidi unicode-range units-per-em v-alphabetic v-hanging v-ideographic v-mathematical vector-effect vert-adv-y vert-origin-x vert-origin-y word-spacing writing-mode xmlns:xlink x-height".split(" ").forEach(function(t){var e=t.replace(td,nd);De[e]=new Ye(e,1,!1,t,null,!1,!1)});"xlink:actuate xlink:arcrole xlink:role xlink:show xlink:title xlink:type".split(" ").forEach(function(t){var e=t.replace(td,nd);De[e]=new Ye(e,1,!1,t,"http://www.w3.org/1999/xlink",!1,!1)});["xml:base","xml:lang","xml:space"].forEach(function(t){var e=t.replace(td,nd);De[e]=new Ye(e,1,!1,t,"http://www.w3.org/XML/1998/namespace",!1,!1)});["tabIndex","crossOrigin"].forEach(function(t){De[t]=new Ye(t,1,!1,t.toLowerCase(),null,!1,!1)});De.xlinkHref=new Ye("xlinkHref",1,!1,"xlink:href","http://www.w3.org/1999/xlink",!0,!1);["src","href","action","formAction"].forEach(function(t){De[t]=new Ye(t,1,!1,t.toLowerCase(),null,!0,!0)});function rd(t,e,n,r){var i=De.hasOwnProperty(e)?De[e]:null;(i!==null?i.type!==0:r||!(2<e.length)||e[0]!=="o"&&e[0]!=="O"||e[1]!=="n"&&e[1]!=="N")&&(cS(e,n,i,r)&&(n=null),r||i===null?aS(e)&&(n===null?t.removeAttribute(e):t.setAttribute(e,""+n)):i.mustUseProperty?t[i.propertyName]=n===null?i.type===3?!1:"":n:(e=i.attributeName,r=i.attributeNamespace,n===null?t.removeAttribute(e):(i=i.type,n=i===3||i===4&&n===!0?"":""+n,r?t.setAttributeNS(r,e,n):t.setAttribute(e,n))))}var pn=sS.__SECRET_INTERNALS_DO_NOT_USE_OR_YOU_WILL_BE_FIRED,vo=Symbol.for("react.element"),Mr=Symbol.for("react.portal"),jr=Symbol.for("react.fragment"),id=Symbol.for("react.strict_mode"),Rc=Symbol.for("react.profiler"),Qm=Symbol.for("react.provider"),Xm=Symbol.for("react.context"),sd=Symbol.for("react.forward_ref"),Ac=Symbol.for("react.suspense"),Lc=Symbol.for("react.suspense_list"),od=Symbol.for("react.memo"),kn=Symbol.for("react.lazy"),Jm=Symbol.for("react.offscreen"),nf=Symbol.iterator;function Oi(t){return t===null||typeof t!="object"?null:(t=nf&&t[nf]||t["@@iterator"],typeof t=="function"?t:null)}var fe=Object.assign,Vl;function Gi(t){if(Vl===void 0)try{throw Error()}catch(n){var e=n.stack.trim().match(/\n( *(at )?)/);Vl=e&&e[1]||""}return`
`+Vl+t}var Bl=!1;function Hl(t,e){if(!t||Bl)return"";Bl=!0;var n=Error.prepareStackTrace;Error.prepareStackTrace=void 0;try{if(e)if(e=function(){throw Error()},Object.defineProperty(e.prototype,"props",{set:function(){throw Error()}}),typeof Reflect=="object"&&Reflect.construct){try{Reflect.construct(e,[])}catch(u){var r=u}Reflect.construct(t,[],e)}else{try{e.call()}catch(u){r=u}t.call(e.prototype)}else{try{throw Error()}catch(u){r=u}t()}}catch(u){if(u&&r&&typeof u.stack=="string"){for(var i=u.stack.split(`
`),s=r.stack.split(`
`),o=i.length-1,a=s.length-1;1<=o&&0<=a&&i[o]!==s[a];)a--;for(;1<=o&&0<=a;o--,a--)if(i[o]!==s[a]){if(o!==1||a!==1)do if(o--,a--,0>a||i[o]!==s[a]){var l=`
`+i[o].replace(" at new "," at ");return t.displayName&&l.includes("<anonymous>")&&(l=l.replace("<anonymous>",t.displayName)),l}while(1<=o&&0<=a);break}}}finally{Bl=!1,Error.prepareStackTrace=n}return(t=t?t.displayName||t.name:"")?Gi(t):""}function uS(t){switch(t.tag){case 5:return Gi(t.type);case 16:return Gi("Lazy");case 13:return Gi("Suspense");case 19:return Gi("SuspenseList");case 0:case 2:case 15:return t=Hl(t.type,!1),t;case 11:return t=Hl(t.type.render,!1),t;case 1:return t=Hl(t.type,!0),t;default:return""}}function Oc(t){if(t==null)return null;if(typeof t=="function")return t.displayName||t.name||null;if(typeof t=="string")return t;switch(t){case jr:return"Fragment";case Mr:return"Portal";case Rc:return"Profiler";case id:return"StrictMode";case Ac:return"Suspense";case Lc:return"SuspenseList"}if(typeof t=="object")switch(t.$$typeof){case Xm:return(t.displayName||"Context")+".Consumer";case Qm:return(t._context.displayName||"Context")+".Provider";case sd:var e=t.render;return t=t.displayName,t||(t=e.displayName||e.name||"",t=t!==""?"ForwardRef("+t+")":"ForwardRef"),t;case od:return e=t.displayName||null,e!==null?e:Oc(t.type)||"Memo";case kn:e=t._payload,t=t._init;try{return Oc(t(e))}catch{}}return null}function dS(t){var e=t.type;switch(t.tag){case 24:return"Cache";case 9:return(e.displayName||"Context")+".Consumer";case 10:return(e._context.displayName||"Context")+".Provider";case 18:return"DehydratedFragment";case 11:return t=e.render,t=t.displayName||t.name||"",e.displayName||(t!==""?"ForwardRef("+t+")":"ForwardRef");case 7:return"Fragment";case 5:return e;case 4:return"Portal";case 3:return"Root";case 6:return"Text";case 16:return Oc(e);case 8:return e===id?"StrictMode":"Mode";case 22:return"Offscreen";case 12:return"Profiler";case 21:return"Scope";case 13:return"Suspense";case 19:return"SuspenseList";case 25:return"TracingMarker";case 1:case 0:case 17:case 2:case 14:case 15:if(typeof e=="function")return e.displayName||e.name||null;if(typeof e=="string")return e}return null}function $n(t){switch(typeof t){case"boolean":case"number":case"string":case"undefined":return t;case"object":return t;default:return""}}function Zm(t){var e=t.type;return(t=t.nodeName)&&t.toLowerCase()==="input"&&(e==="checkbox"||e==="radio")}function hS(t){var e=Zm(t)?"checked":"value",n=Object.getOwnPropertyDescriptor(t.constructor.prototype,e),r=""+t[e];if(!t.hasOwnProperty(e)&&typeof n<"u"&&typeof n.get=="function"&&typeof n.set=="function"){var i=n.get,s=n.set;return Object.defineProperty(t,e,{configurable:!0,get:function(){return i.call(this)},set:function(o){r=""+o,s.call(this,o)}}),Object.defineProperty(t,e,{enumerable:n.enumerable}),{getValue:function(){return r},setValue:function(o){r=""+o},stopTracking:function(){t._valueTracker=null,delete t[e]}}}}function _o(t){t._valueTracker||(t._valueTracker=hS(t))}function eg(t){if(!t)return!1;var e=t._valueTracker;if(!e)return!0;var n=e.getValue(),r="";return t&&(r=Zm(t)?t.checked?"true":"false":t.value),t=r,t!==n?(e.setValue(t),!0):!1}function ia(t){if(t=t||(typeof document<"u"?document:void 0),typeof t>"u")return null;try{return t.activeElement||t.body}catch{return t.body}}function Dc(t,e){var n=e.checked;return fe({},e,{defaultChecked:void 0,defaultValue:void 0,value:void 0,checked:n??t._wrapperState.initialChecked})}function rf(t,e){var n=e.defaultValue==null?"":e.defaultValue,r=e.checked!=null?e.checked:e.defaultChecked;n=$n(e.value!=null?e.value:n),t._wrapperState={initialChecked:r,initialValue:n,controlled:e.type==="checkbox"||e.type==="radio"?e.checked!=null:e.value!=null}}function tg(t,e){e=e.checked,e!=null&&rd(t,"checked",e,!1)}function Mc(t,e){tg(t,e);var n=$n(e.value),r=e.type;if(n!=null)r==="number"?(n===0&&t.value===""||t.value!=n)&&(t.value=""+n):t.value!==""+n&&(t.value=""+n);else if(r==="submit"||r==="reset"){t.removeAttribute("value");return}e.hasOwnProperty("value")?jc(t,e.type,n):e.hasOwnProperty("defaultValue")&&jc(t,e.type,$n(e.defaultValue)),e.checked==null&&e.defaultChecked!=null&&(t.defaultChecked=!!e.defaultChecked)}function sf(t,e,n){if(e.hasOwnProperty("value")||e.hasOwnProperty("defaultValue")){var r=e.type;if(!(r!=="submit"&&r!=="reset"||e.value!==void 0&&e.value!==null))return;e=""+t._wrapperState.initialValue,n||e===t.value||(t.value=e),t.defaultValue=e}n=t.name,n!==""&&(t.name=""),t.defaultChecked=!!t._wrapperState.initialChecked,n!==""&&(t.name=n)}function jc(t,e,n){(e!=="number"||ia(t.ownerDocument)!==t)&&(n==null?t.defaultValue=""+t._wrapperState.initialValue:t.defaultValue!==""+n&&(t.defaultValue=""+n))}var Ki=Array.isArray;function Yr(t,e,n,r){if(t=t.options,e){e={};for(var i=0;i<n.length;i++)e["$"+n[i]]=!0;for(n=0;n<t.length;n++)i=e.hasOwnProperty("$"+t[n].value),t[n].selected!==i&&(t[n].selected=i),i&&r&&(t[n].defaultSelected=!0)}else{for(n=""+$n(n),e=null,i=0;i<t.length;i++){if(t[i].value===n){t[i].selected=!0,r&&(t[i].defaultSelected=!0);return}e!==null||t[i].disabled||(e=t[i])}e!==null&&(e.selected=!0)}}function Fc(t,e){if(e.dangerouslySetInnerHTML!=null)throw Error(I(91));return fe({},e,{value:void 0,defaultValue:void 0,children:""+t._wrapperState.initialValue})}function of(t,e){var n=e.value;if(n==null){if(n=e.children,e=e.defaultValue,n!=null){if(e!=null)throw Error(I(92));if(Ki(n)){if(1<n.length)throw Error(I(93));n=n[0]}e=n}e==null&&(e=""),n=e}t._wrapperState={initialValue:$n(n)}}function ng(t,e){var n=$n(e.value),r=$n(e.defaultValue);n!=null&&(n=""+n,n!==t.value&&(t.value=n),e.defaultValue==null&&t.defaultValue!==n&&(t.defaultValue=n)),r!=null&&(t.defaultValue=""+r)}function af(t){var e=t.textContent;e===t._wrapperState.initialValue&&e!==""&&e!==null&&(t.value=e)}function rg(t){switch(t){case"svg":return"http://www.w3.org/2000/svg";case"math":return"http://www.w3.org/1998/Math/MathML";default:return"http://www.w3.org/1999/xhtml"}}function Uc(t,e){return t==null||t==="http://www.w3.org/1999/xhtml"?rg(e):t==="http://www.w3.org/2000/svg"&&e==="foreignObject"?"http://www.w3.org/1999/xhtml":t}var wo,ig=function(t){return typeof MSApp<"u"&&MSApp.execUnsafeLocalFunction?function(e,n,r,i){MSApp.execUnsafeLocalFunction(function(){return t(e,n,r,i)})}:t}(function(t,e){if(t.namespaceURI!=="http://www.w3.org/2000/svg"||"innerHTML"in t)t.innerHTML=e;else{for(wo=wo||document.createElement("div"),wo.innerHTML="<svg>"+e.valueOf().toString()+"</svg>",e=wo.firstChild;t.firstChild;)t.removeChild(t.firstChild);for(;e.firstChild;)t.appendChild(e.firstChild)}});function gs(t,e){if(e){var n=t.firstChild;if(n&&n===t.lastChild&&n.nodeType===3){n.nodeValue=e;return}}t.textContent=e}var Ji={animationIterationCount:!0,aspectRatio:!0,borderImageOutset:!0,borderImageSlice:!0,borderImageWidth:!0,boxFlex:!0,boxFlexGroup:!0,boxOrdinalGroup:!0,columnCount:!0,columns:!0,flex:!0,flexGrow:!0,flexPositive:!0,flexShrink:!0,flexNegative:!0,flexOrder:!0,gridArea:!0,gridRow:!0,gridRowEnd:!0,gridRowSpan:!0,gridRowStart:!0,gridColumn:!0,gridColumnEnd:!0,gridColumnSpan:!0,gridColumnStart:!0,fontWeight:!0,lineClamp:!0,lineHeight:!0,opacity:!0,order:!0,orphans:!0,tabSize:!0,widows:!0,zIndex:!0,zoom:!0,fillOpacity:!0,floodOpacity:!0,stopOpacity:!0,strokeDasharray:!0,strokeDashoffset:!0,strokeMiterlimit:!0,strokeOpacity:!0,strokeWidth:!0},fS=["Webkit","ms","Moz","O"];Object.keys(Ji).forEach(function(t){fS.forEach(function(e){e=e+t.charAt(0).toUpperCase()+t.substring(1),Ji[e]=Ji[t]})});function sg(t,e,n){return e==null||typeof e=="boolean"||e===""?"":n||typeof e!="number"||e===0||Ji.hasOwnProperty(t)&&Ji[t]?(""+e).trim():e+"px"}function og(t,e){t=t.style;for(var n in e)if(e.hasOwnProperty(n)){var r=n.indexOf("--")===0,i=sg(n,e[n],r);n==="float"&&(n="cssFloat"),r?t.setProperty(n,i):t[n]=i}}var pS=fe({menuitem:!0},{area:!0,base:!0,br:!0,col:!0,embed:!0,hr:!0,img:!0,input:!0,keygen:!0,link:!0,meta:!0,param:!0,source:!0,track:!0,wbr:!0});function zc(t,e){if(e){if(pS[t]&&(e.children!=null||e.dangerouslySetInnerHTML!=null))throw Error(I(137,t));if(e.dangerouslySetInnerHTML!=null){if(e.children!=null)throw Error(I(60));if(typeof e.dangerouslySetInnerHTML!="object"||!("__html"in e.dangerouslySetInnerHTML))throw Error(I(61))}if(e.style!=null&&typeof e.style!="object")throw Error(I(62))}}function Wc(t,e){if(t.indexOf("-")===-1)return typeof e.is=="string";switch(t){case"annotation-xml":case"color-profile":case"font-face":case"font-face-src":case"font-face-uri":case"font-face-format":case"font-face-name":case"missing-glyph":return!1;default:return!0}}var Vc=null;function ad(t){return t=t.target||t.srcElement||window,t.correspondingUseElement&&(t=t.correspondingUseElement),t.nodeType===3?t.parentNode:t}var Bc=null,Qr=null,Xr=null;function lf(t){if(t=Js(t)){if(typeof Bc!="function")throw Error(I(280));var e=t.stateNode;e&&(e=sl(e),Bc(t.stateNode,t.type,e))}}function ag(t){Qr?Xr?Xr.push(t):Xr=[t]:Qr=t}function lg(){if(Qr){var t=Qr,e=Xr;if(Xr=Qr=null,lf(t),e)for(t=0;t<e.length;t++)lf(e[t])}}function cg(t,e){return t(e)}function ug(){}var $l=!1;function dg(t,e,n){if($l)return t(e,n);$l=!0;try{return cg(t,e,n)}finally{$l=!1,(Qr!==null||Xr!==null)&&(ug(),lg())}}function ys(t,e){var n=t.stateNode;if(n===null)return null;var r=sl(n);if(r===null)return null;n=r[e];e:switch(e){case"onClick":case"onClickCapture":case"onDoubleClick":case"onDoubleClickCapture":case"onMouseDown":case"onMouseDownCapture":case"onMouseMove":case"onMouseMoveCapture":case"onMouseUp":case"onMouseUpCapture":case"onMouseEnter":(r=!r.disabled)||(t=t.type,r=!(t==="button"||t==="input"||t==="select"||t==="textarea")),t=!r;break e;default:t=!1}if(t)return null;if(n&&typeof n!="function")throw Error(I(231,e,typeof n));return n}var Hc=!1;if(an)try{var Di={};Object.defineProperty(Di,"passive",{get:function(){Hc=!0}}),window.addEventListener("test",Di,Di),window.removeEventListener("test",Di,Di)}catch{Hc=!1}function mS(t,e,n,r,i,s,o,a,l){var u=Array.prototype.slice.call(arguments,3);try{e.apply(n,u)}catch(d){this.onError(d)}}var Zi=!1,sa=null,oa=!1,$c=null,gS={onError:function(t){Zi=!0,sa=t}};function yS(t,e,n,r,i,s,o,a,l){Zi=!1,sa=null,mS.apply(gS,arguments)}function vS(t,e,n,r,i,s,o,a,l){if(yS.apply(this,arguments),Zi){if(Zi){var u=sa;Zi=!1,sa=null}else throw Error(I(198));oa||(oa=!0,$c=u)}}function xr(t){var e=t,n=t;if(t.alternate)for(;e.return;)e=e.return;else{t=e;do e=t,e.flags&4098&&(n=e.return),t=e.return;while(t)}return e.tag===3?n:null}function hg(t){if(t.tag===13){var e=t.memoizedState;if(e===null&&(t=t.alternate,t!==null&&(e=t.memoizedState)),e!==null)return e.dehydrated}return null}function cf(t){if(xr(t)!==t)throw Error(I(188))}function _S(t){var e=t.alternate;if(!e){if(e=xr(t),e===null)throw Error(I(188));return e!==t?null:t}for(var n=t,r=e;;){var i=n.return;if(i===null)break;var s=i.alternate;if(s===null){if(r=i.return,r!==null){n=r;continue}break}if(i.child===s.child){for(s=i.child;s;){if(s===n)return cf(i),t;if(s===r)return cf(i),e;s=s.sibling}throw Error(I(188))}if(n.return!==r.return)n=i,r=s;else{for(var o=!1,a=i.child;a;){if(a===n){o=!0,n=i,r=s;break}if(a===r){o=!0,r=i,n=s;break}a=a.sibling}if(!o){for(a=s.child;a;){if(a===n){o=!0,n=s,r=i;break}if(a===r){o=!0,r=s,n=i;break}a=a.sibling}if(!o)throw Error(I(189))}}if(n.alternate!==r)throw Error(I(190))}if(n.tag!==3)throw Error(I(188));return n.stateNode.current===n?t:e}function fg(t){return t=_S(t),t!==null?pg(t):null}function pg(t){if(t.tag===5||t.tag===6)return t;for(t=t.child;t!==null;){var e=pg(t);if(e!==null)return e;t=t.sibling}return null}var mg=ut.unstable_scheduleCallback,uf=ut.unstable_cancelCallback,wS=ut.unstable_shouldYield,SS=ut.unstable_requestPaint,ye=ut.unstable_now,kS=ut.unstable_getCurrentPriorityLevel,ld=ut.unstable_ImmediatePriority,gg=ut.unstable_UserBlockingPriority,aa=ut.unstable_NormalPriority,ES=ut.unstable_LowPriority,yg=ut.unstable_IdlePriority,tl=null,Vt=null;function CS(t){if(Vt&&typeof Vt.onCommitFiberRoot=="function")try{Vt.onCommitFiberRoot(tl,t,void 0,(t.current.flags&128)===128)}catch{}}var Lt=Math.clz32?Math.clz32:xS,IS=Math.log,TS=Math.LN2;function xS(t){return t>>>=0,t===0?32:31-(IS(t)/TS|0)|0}var So=64,ko=4194304;function qi(t){switch(t&-t){case 1:return 1;case 2:return 2;case 4:return 4;case 8:return 8;case 16:return 16;case 32:return 32;case 64:case 128:case 256:case 512:case 1024:case 2048:case 4096:case 8192:case 16384:case 32768:case 65536:case 131072:case 262144:case 524288:case 1048576:case 2097152:return t&4194240;case 4194304:case 8388608:case 16777216:case 33554432:case 67108864:return t&130023424;case 134217728:return 134217728;case 268435456:return 268435456;case 536870912:return 536870912;case 1073741824:return 1073741824;default:return t}}function la(t,e){var n=t.pendingLanes;if(n===0)return 0;var r=0,i=t.suspendedLanes,s=t.pingedLanes,o=n&268435455;if(o!==0){var a=o&~i;a!==0?r=qi(a):(s&=o,s!==0&&(r=qi(s)))}else o=n&~i,o!==0?r=qi(o):s!==0&&(r=qi(s));if(r===0)return 0;if(e!==0&&e!==r&&!(e&i)&&(i=r&-r,s=e&-e,i>=s||i===16&&(s&4194240)!==0))return e;if(r&4&&(r|=n&16),e=t.entangledLanes,e!==0)for(t=t.entanglements,e&=r;0<e;)n=31-Lt(e),i=1<<n,r|=t[n],e&=~i;return r}function NS(t,e){switch(t){case 1:case 2:case 4:return e+250;case 8:case 16:case 32:case 64:case 128:case 256:case 512:case 1024:case 2048:case 4096:case 8192:case 16384:case 32768:case 65536:case 131072:case 262144:case 524288:case 1048576:case 2097152:return e+5e3;case 4194304:case 8388608:case 16777216:case 33554432:case 67108864:return-1;case 134217728:case 268435456:case 536870912:case 1073741824:return-1;default:return-1}}function bS(t,e){for(var n=t.suspendedLanes,r=t.pingedLanes,i=t.expirationTimes,s=t.pendingLanes;0<s;){var o=31-Lt(s),a=1<<o,l=i[o];l===-1?(!(a&n)||a&r)&&(i[o]=NS(a,e)):l<=e&&(t.expiredLanes|=a),s&=~a}}function Gc(t){return t=t.pendingLanes&-1073741825,t!==0?t:t&1073741824?1073741824:0}function vg(){var t=So;return So<<=1,!(So&4194240)&&(So=64),t}function Gl(t){for(var e=[],n=0;31>n;n++)e.push(t);return e}function Qs(t,e,n){t.pendingLanes|=e,e!==536870912&&(t.suspendedLanes=0,t.pingedLanes=0),t=t.eventTimes,e=31-Lt(e),t[e]=n}function PS(t,e){var n=t.pendingLanes&~e;t.pendingLanes=e,t.suspendedLanes=0,t.pingedLanes=0,t.expiredLanes&=e,t.mutableReadLanes&=e,t.entangledLanes&=e,e=t.entanglements;var r=t.eventTimes;for(t=t.expirationTimes;0<n;){var i=31-Lt(n),s=1<<i;e[i]=0,r[i]=-1,t[i]=-1,n&=~s}}function cd(t,e){var n=t.entangledLanes|=e;for(t=t.entanglements;n;){var r=31-Lt(n),i=1<<r;i&e|t[r]&e&&(t[r]|=e),n&=~i}}var Z=0;function _g(t){return t&=-t,1<t?4<t?t&268435455?16:536870912:4:1}var wg,ud,Sg,kg,Eg,Kc=!1,Eo=[],An=null,Ln=null,On=null,vs=new Map,_s=new Map,Cn=[],RS="mousedown mouseup touchcancel touchend touchstart auxclick dblclick pointercancel pointerdown pointerup dragend dragstart drop compositionend compositionstart keydown keypress keyup input textInput copy cut paste click change contextmenu reset submit".split(" ");function df(t,e){switch(t){case"focusin":case"focusout":An=null;break;case"dragenter":case"dragleave":Ln=null;break;case"mouseover":case"mouseout":On=null;break;case"pointerover":case"pointerout":vs.delete(e.pointerId);break;case"gotpointercapture":case"lostpointercapture":_s.delete(e.pointerId)}}function Mi(t,e,n,r,i,s){return t===null||t.nativeEvent!==s?(t={blockedOn:e,domEventName:n,eventSystemFlags:r,nativeEvent:s,targetContainers:[i]},e!==null&&(e=Js(e),e!==null&&ud(e)),t):(t.eventSystemFlags|=r,e=t.targetContainers,i!==null&&e.indexOf(i)===-1&&e.push(i),t)}function AS(t,e,n,r,i){switch(e){case"focusin":return An=Mi(An,t,e,n,r,i),!0;case"dragenter":return Ln=Mi(Ln,t,e,n,r,i),!0;case"mouseover":return On=Mi(On,t,e,n,r,i),!0;case"pointerover":var s=i.pointerId;return vs.set(s,Mi(vs.get(s)||null,t,e,n,r,i)),!0;case"gotpointercapture":return s=i.pointerId,_s.set(s,Mi(_s.get(s)||null,t,e,n,r,i)),!0}return!1}function Cg(t){var e=ir(t.target);if(e!==null){var n=xr(e);if(n!==null){if(e=n.tag,e===13){if(e=hg(n),e!==null){t.blockedOn=e,Eg(t.priority,function(){Sg(n)});return}}else if(e===3&&n.stateNode.current.memoizedState.isDehydrated){t.blockedOn=n.tag===3?n.stateNode.containerInfo:null;return}}}t.blockedOn=null}function Vo(t){if(t.blockedOn!==null)return!1;for(var e=t.targetContainers;0<e.length;){var n=qc(t.domEventName,t.eventSystemFlags,e[0],t.nativeEvent);if(n===null){n=t.nativeEvent;var r=new n.constructor(n.type,n);Vc=r,n.target.dispatchEvent(r),Vc=null}else return e=Js(n),e!==null&&ud(e),t.blockedOn=n,!1;e.shift()}return!0}function hf(t,e,n){Vo(t)&&n.delete(e)}function LS(){Kc=!1,An!==null&&Vo(An)&&(An=null),Ln!==null&&Vo(Ln)&&(Ln=null),On!==null&&Vo(On)&&(On=null),vs.forEach(hf),_s.forEach(hf)}function ji(t,e){t.blockedOn===e&&(t.blockedOn=null,Kc||(Kc=!0,ut.unstable_scheduleCallback(ut.unstable_NormalPriority,LS)))}function ws(t){function e(i){return ji(i,t)}if(0<Eo.length){ji(Eo[0],t);for(var n=1;n<Eo.length;n++){var r=Eo[n];r.blockedOn===t&&(r.blockedOn=null)}}for(An!==null&&ji(An,t),Ln!==null&&ji(Ln,t),On!==null&&ji(On,t),vs.forEach(e),_s.forEach(e),n=0;n<Cn.length;n++)r=Cn[n],r.blockedOn===t&&(r.blockedOn=null);for(;0<Cn.length&&(n=Cn[0],n.blockedOn===null);)Cg(n),n.blockedOn===null&&Cn.shift()}var Jr=pn.ReactCurrentBatchConfig,ca=!0;function OS(t,e,n,r){var i=Z,s=Jr.transition;Jr.transition=null;try{Z=1,dd(t,e,n,r)}finally{Z=i,Jr.transition=s}}function DS(t,e,n,r){var i=Z,s=Jr.transition;Jr.transition=null;try{Z=4,dd(t,e,n,r)}finally{Z=i,Jr.transition=s}}function dd(t,e,n,r){if(ca){var i=qc(t,e,n,r);if(i===null)nc(t,e,r,ua,n),df(t,r);else if(AS(i,t,e,n,r))r.stopPropagation();else if(df(t,r),e&4&&-1<RS.indexOf(t)){for(;i!==null;){var s=Js(i);if(s!==null&&wg(s),s=qc(t,e,n,r),s===null&&nc(t,e,r,ua,n),s===i)break;i=s}i!==null&&r.stopPropagation()}else nc(t,e,r,null,n)}}var ua=null;function qc(t,e,n,r){if(ua=null,t=ad(r),t=ir(t),t!==null)if(e=xr(t),e===null)t=null;else if(n=e.tag,n===13){if(t=hg(e),t!==null)return t;t=null}else if(n===3){if(e.stateNode.current.memoizedState.isDehydrated)return e.tag===3?e.stateNode.containerInfo:null;t=null}else e!==t&&(t=null);return ua=t,null}function Ig(t){switch(t){case"cancel":case"click":case"close":case"contextmenu":case"copy":case"cut":case"auxclick":case"dblclick":case"dragend":case"dragstart":case"drop":case"focusin":case"focusout":case"input":case"invalid":case"keydown":case"keypress":case"keyup":case"mousedown":case"mouseup":case"paste":case"pause":case"play":case"pointercancel":case"pointerdown":case"pointerup":case"ratechange":case"reset":case"resize":case"seeked":case"submit":case"touchcancel":case"touchend":case"touchstart":case"volumechange":case"change":case"selectionchange":case"textInput":case"compositionstart":case"compositionend":case"compositionupdate":case"beforeblur":case"afterblur":case"beforeinput":case"blur":case"fullscreenchange":case"focus":case"hashchange":case"popstate":case"select":case"selectstart":return 1;case"drag":case"dragenter":case"dragexit":case"dragleave":case"dragover":case"mousemove":case"mouseout":case"mouseover":case"pointermove":case"pointerout":case"pointerover":case"scroll":case"toggle":case"touchmove":case"wheel":case"mouseenter":case"mouseleave":case"pointerenter":case"pointerleave":return 4;case"message":switch(kS()){case ld:return 1;case gg:return 4;case aa:case ES:return 16;case yg:return 536870912;default:return 16}default:return 16}}var bn=null,hd=null,Bo=null;function Tg(){if(Bo)return Bo;var t,e=hd,n=e.length,r,i="value"in bn?bn.value:bn.textContent,s=i.length;for(t=0;t<n&&e[t]===i[t];t++);var o=n-t;for(r=1;r<=o&&e[n-r]===i[s-r];r++);return Bo=i.slice(t,1<r?1-r:void 0)}function Ho(t){var e=t.keyCode;return"charCode"in t?(t=t.charCode,t===0&&e===13&&(t=13)):t=e,t===10&&(t=13),32<=t||t===13?t:0}function Co(){return!0}function ff(){return!1}function ht(t){function e(n,r,i,s,o){this._reactName=n,this._targetInst=i,this.type=r,this.nativeEvent=s,this.target=o,this.currentTarget=null;for(var a in t)t.hasOwnProperty(a)&&(n=t[a],this[a]=n?n(s):s[a]);return this.isDefaultPrevented=(s.defaultPrevented!=null?s.defaultPrevented:s.returnValue===!1)?Co:ff,this.isPropagationStopped=ff,this}return fe(e.prototype,{preventDefault:function(){this.defaultPrevented=!0;var n=this.nativeEvent;n&&(n.preventDefault?n.preventDefault():typeof n.returnValue!="unknown"&&(n.returnValue=!1),this.isDefaultPrevented=Co)},stopPropagation:function(){var n=this.nativeEvent;n&&(n.stopPropagation?n.stopPropagation():typeof n.cancelBubble!="unknown"&&(n.cancelBubble=!0),this.isPropagationStopped=Co)},persist:function(){},isPersistent:Co}),e}var ki={eventPhase:0,bubbles:0,cancelable:0,timeStamp:function(t){return t.timeStamp||Date.now()},defaultPrevented:0,isTrusted:0},fd=ht(ki),Xs=fe({},ki,{view:0,detail:0}),MS=ht(Xs),Kl,ql,Fi,nl=fe({},Xs,{screenX:0,screenY:0,clientX:0,clientY:0,pageX:0,pageY:0,ctrlKey:0,shiftKey:0,altKey:0,metaKey:0,getModifierState:pd,button:0,buttons:0,relatedTarget:function(t){return t.relatedTarget===void 0?t.fromElement===t.srcElement?t.toElement:t.fromElement:t.relatedTarget},movementX:function(t){return"movementX"in t?t.movementX:(t!==Fi&&(Fi&&t.type==="mousemove"?(Kl=t.screenX-Fi.screenX,ql=t.screenY-Fi.screenY):ql=Kl=0,Fi=t),Kl)},movementY:function(t){return"movementY"in t?t.movementY:ql}}),pf=ht(nl),jS=fe({},nl,{dataTransfer:0}),FS=ht(jS),US=fe({},Xs,{relatedTarget:0}),Yl=ht(US),zS=fe({},ki,{animationName:0,elapsedTime:0,pseudoElement:0}),WS=ht(zS),VS=fe({},ki,{clipboardData:function(t){return"clipboardData"in t?t.clipboardData:window.clipboardData}}),BS=ht(VS),HS=fe({},ki,{data:0}),mf=ht(HS),$S={Esc:"Escape",Spacebar:" ",Left:"ArrowLeft",Up:"ArrowUp",Right:"ArrowRight",Down:"ArrowDown",Del:"Delete",Win:"OS",Menu:"ContextMenu",Apps:"ContextMenu",Scroll:"ScrollLock",MozPrintableKey:"Unidentified"},GS={8:"Backspace",9:"Tab",12:"Clear",13:"Enter",16:"Shift",17:"Control",18:"Alt",19:"Pause",20:"CapsLock",27:"Escape",32:" ",33:"PageUp",34:"PageDown",35:"End",36:"Home",37:"ArrowLeft",38:"ArrowUp",39:"ArrowRight",40:"ArrowDown",45:"Insert",46:"Delete",112:"F1",113:"F2",114:"F3",115:"F4",116:"F5",117:"F6",118:"F7",119:"F8",120:"F9",121:"F10",122:"F11",123:"F12",144:"NumLock",145:"ScrollLock",224:"Meta"},KS={Alt:"altKey",Control:"ctrlKey",Meta:"metaKey",Shift:"shiftKey"};function qS(t){var e=this.nativeEvent;return e.getModifierState?e.getModifierState(t):(t=KS[t])?!!e[t]:!1}function pd(){return qS}var YS=fe({},Xs,{key:function(t){if(t.key){var e=$S[t.key]||t.key;if(e!=="Unidentified")return e}return t.type==="keypress"?(t=Ho(t),t===13?"Enter":String.fromCharCode(t)):t.type==="keydown"||t.type==="keyup"?GS[t.keyCode]||"Unidentified":""},code:0,location:0,ctrlKey:0,shiftKey:0,altKey:0,metaKey:0,repeat:0,locale:0,getModifierState:pd,charCode:function(t){return t.type==="keypress"?Ho(t):0},keyCode:function(t){return t.type==="keydown"||t.type==="keyup"?t.keyCode:0},which:function(t){return t.type==="keypress"?Ho(t):t.type==="keydown"||t.type==="keyup"?t.keyCode:0}}),QS=ht(YS),XS=fe({},nl,{pointerId:0,width:0,height:0,pressure:0,tangentialPressure:0,tiltX:0,tiltY:0,twist:0,pointerType:0,isPrimary:0}),gf=ht(XS),JS=fe({},Xs,{touches:0,targetTouches:0,changedTouches:0,altKey:0,metaKey:0,ctrlKey:0,shiftKey:0,getModifierState:pd}),ZS=ht(JS),e0=fe({},ki,{propertyName:0,elapsedTime:0,pseudoElement:0}),t0=ht(e0),n0=fe({},nl,{deltaX:function(t){return"deltaX"in t?t.deltaX:"wheelDeltaX"in t?-t.wheelDeltaX:0},deltaY:function(t){return"deltaY"in t?t.deltaY:"wheelDeltaY"in t?-t.wheelDeltaY:"wheelDelta"in t?-t.wheelDelta:0},deltaZ:0,deltaMode:0}),r0=ht(n0),i0=[9,13,27,32],md=an&&"CompositionEvent"in window,es=null;an&&"documentMode"in document&&(es=document.documentMode);var s0=an&&"TextEvent"in window&&!es,xg=an&&(!md||es&&8<es&&11>=es),yf=" ",vf=!1;function Ng(t,e){switch(t){case"keyup":return i0.indexOf(e.keyCode)!==-1;case"keydown":return e.keyCode!==229;case"keypress":case"mousedown":case"focusout":return!0;default:return!1}}function bg(t){return t=t.detail,typeof t=="object"&&"data"in t?t.data:null}var Fr=!1;function o0(t,e){switch(t){case"compositionend":return bg(e);case"keypress":return e.which!==32?null:(vf=!0,yf);case"textInput":return t=e.data,t===yf&&vf?null:t;default:return null}}function a0(t,e){if(Fr)return t==="compositionend"||!md&&Ng(t,e)?(t=Tg(),Bo=hd=bn=null,Fr=!1,t):null;switch(t){case"paste":return null;case"keypress":if(!(e.ctrlKey||e.altKey||e.metaKey)||e.ctrlKey&&e.altKey){if(e.char&&1<e.char.length)return e.char;if(e.which)return String.fromCharCode(e.which)}return null;case"compositionend":return xg&&e.locale!=="ko"?null:e.data;default:return null}}var l0={color:!0,date:!0,datetime:!0,"datetime-local":!0,email:!0,month:!0,number:!0,password:!0,range:!0,search:!0,tel:!0,text:!0,time:!0,url:!0,week:!0};function _f(t){var e=t&&t.nodeName&&t.nodeName.toLowerCase();return e==="input"?!!l0[t.type]:e==="textarea"}function Pg(t,e,n,r){ag(r),e=da(e,"onChange"),0<e.length&&(n=new fd("onChange","change",null,n,r),t.push({event:n,listeners:e}))}var ts=null,Ss=null;function c0(t){Wg(t,0)}function rl(t){var e=Wr(t);if(eg(e))return t}function u0(t,e){if(t==="change")return e}var Rg=!1;if(an){var Ql;if(an){var Xl="oninput"in document;if(!Xl){var wf=document.createElement("div");wf.setAttribute("oninput","return;"),Xl=typeof wf.oninput=="function"}Ql=Xl}else Ql=!1;Rg=Ql&&(!document.documentMode||9<document.documentMode)}function Sf(){ts&&(ts.detachEvent("onpropertychange",Ag),Ss=ts=null)}function Ag(t){if(t.propertyName==="value"&&rl(Ss)){var e=[];Pg(e,Ss,t,ad(t)),dg(c0,e)}}function d0(t,e,n){t==="focusin"?(Sf(),ts=e,Ss=n,ts.attachEvent("onpropertychange",Ag)):t==="focusout"&&Sf()}function h0(t){if(t==="selectionchange"||t==="keyup"||t==="keydown")return rl(Ss)}function f0(t,e){if(t==="click")return rl(e)}function p0(t,e){if(t==="input"||t==="change")return rl(e)}function m0(t,e){return t===e&&(t!==0||1/t===1/e)||t!==t&&e!==e}var jt=typeof Object.is=="function"?Object.is:m0;function ks(t,e){if(jt(t,e))return!0;if(typeof t!="object"||t===null||typeof e!="object"||e===null)return!1;var n=Object.keys(t),r=Object.keys(e);if(n.length!==r.length)return!1;for(r=0;r<n.length;r++){var i=n[r];if(!Pc.call(e,i)||!jt(t[i],e[i]))return!1}return!0}function kf(t){for(;t&&t.firstChild;)t=t.firstChild;return t}function Ef(t,e){var n=kf(t);t=0;for(var r;n;){if(n.nodeType===3){if(r=t+n.textContent.length,t<=e&&r>=e)return{node:n,offset:e-t};t=r}e:{for(;n;){if(n.nextSibling){n=n.nextSibling;break e}n=n.parentNode}n=void 0}n=kf(n)}}function Lg(t,e){return t&&e?t===e?!0:t&&t.nodeType===3?!1:e&&e.nodeType===3?Lg(t,e.parentNode):"contains"in t?t.contains(e):t.compareDocumentPosition?!!(t.compareDocumentPosition(e)&16):!1:!1}function Og(){for(var t=window,e=ia();e instanceof t.HTMLIFrameElement;){try{var n=typeof e.contentWindow.location.href=="string"}catch{n=!1}if(n)t=e.contentWindow;else break;e=ia(t.document)}return e}function gd(t){var e=t&&t.nodeName&&t.nodeName.toLowerCase();return e&&(e==="input"&&(t.type==="text"||t.type==="search"||t.type==="tel"||t.type==="url"||t.type==="password")||e==="textarea"||t.contentEditable==="true")}function g0(t){var e=Og(),n=t.focusedElem,r=t.selectionRange;if(e!==n&&n&&n.ownerDocument&&Lg(n.ownerDocument.documentElement,n)){if(r!==null&&gd(n)){if(e=r.start,t=r.end,t===void 0&&(t=e),"selectionStart"in n)n.selectionStart=e,n.selectionEnd=Math.min(t,n.value.length);else if(t=(e=n.ownerDocument||document)&&e.defaultView||window,t.getSelection){t=t.getSelection();var i=n.textContent.length,s=Math.min(r.start,i);r=r.end===void 0?s:Math.min(r.end,i),!t.extend&&s>r&&(i=r,r=s,s=i),i=Ef(n,s);var o=Ef(n,r);i&&o&&(t.rangeCount!==1||t.anchorNode!==i.node||t.anchorOffset!==i.offset||t.focusNode!==o.node||t.focusOffset!==o.offset)&&(e=e.createRange(),e.setStart(i.node,i.offset),t.removeAllRanges(),s>r?(t.addRange(e),t.extend(o.node,o.offset)):(e.setEnd(o.node,o.offset),t.addRange(e)))}}for(e=[],t=n;t=t.parentNode;)t.nodeType===1&&e.push({element:t,left:t.scrollLeft,top:t.scrollTop});for(typeof n.focus=="function"&&n.focus(),n=0;n<e.length;n++)t=e[n],t.element.scrollLeft=t.left,t.element.scrollTop=t.top}}var y0=an&&"documentMode"in document&&11>=document.documentMode,Ur=null,Yc=null,ns=null,Qc=!1;function Cf(t,e,n){var r=n.window===n?n.document:n.nodeType===9?n:n.ownerDocument;Qc||Ur==null||Ur!==ia(r)||(r=Ur,"selectionStart"in r&&gd(r)?r={start:r.selectionStart,end:r.selectionEnd}:(r=(r.ownerDocument&&r.ownerDocument.defaultView||window).getSelection(),r={anchorNode:r.anchorNode,anchorOffset:r.anchorOffset,focusNode:r.focusNode,focusOffset:r.focusOffset}),ns&&ks(ns,r)||(ns=r,r=da(Yc,"onSelect"),0<r.length&&(e=new fd("onSelect","select",null,e,n),t.push({event:e,listeners:r}),e.target=Ur)))}function Io(t,e){var n={};return n[t.toLowerCase()]=e.toLowerCase(),n["Webkit"+t]="webkit"+e,n["Moz"+t]="moz"+e,n}var zr={animationend:Io("Animation","AnimationEnd"),animationiteration:Io("Animation","AnimationIteration"),animationstart:Io("Animation","AnimationStart"),transitionend:Io("Transition","TransitionEnd")},Jl={},Dg={};an&&(Dg=document.createElement("div").style,"AnimationEvent"in window||(delete zr.animationend.animation,delete zr.animationiteration.animation,delete zr.animationstart.animation),"TransitionEvent"in window||delete zr.transitionend.transition);function il(t){if(Jl[t])return Jl[t];if(!zr[t])return t;var e=zr[t],n;for(n in e)if(e.hasOwnProperty(n)&&n in Dg)return Jl[t]=e[n];return t}var Mg=il("animationend"),jg=il("animationiteration"),Fg=il("animationstart"),Ug=il("transitionend"),zg=new Map,If="abort auxClick cancel canPlay canPlayThrough click close contextMenu copy cut drag dragEnd dragEnter dragExit dragLeave dragOver dragStart drop durationChange emptied encrypted ended error gotPointerCapture input invalid keyDown keyPress keyUp load loadedData loadedMetadata loadStart lostPointerCapture mouseDown mouseMove mouseOut mouseOver mouseUp paste pause play playing pointerCancel pointerDown pointerMove pointerOut pointerOver pointerUp progress rateChange reset resize seeked seeking stalled submit suspend timeUpdate touchCancel touchEnd touchStart volumeChange scroll toggle touchMove waiting wheel".split(" ");function Xn(t,e){zg.set(t,e),Tr(e,[t])}for(var Zl=0;Zl<If.length;Zl++){var ec=If[Zl],v0=ec.toLowerCase(),_0=ec[0].toUpperCase()+ec.slice(1);Xn(v0,"on"+_0)}Xn(Mg,"onAnimationEnd");Xn(jg,"onAnimationIteration");Xn(Fg,"onAnimationStart");Xn("dblclick","onDoubleClick");Xn("focusin","onFocus");Xn("focusout","onBlur");Xn(Ug,"onTransitionEnd");ai("onMouseEnter",["mouseout","mouseover"]);ai("onMouseLeave",["mouseout","mouseover"]);ai("onPointerEnter",["pointerout","pointerover"]);ai("onPointerLeave",["pointerout","pointerover"]);Tr("onChange","change click focusin focusout input keydown keyup selectionchange".split(" "));Tr("onSelect","focusout contextmenu dragend focusin keydown keyup mousedown mouseup selectionchange".split(" "));Tr("onBeforeInput",["compositionend","keypress","textInput","paste"]);Tr("onCompositionEnd","compositionend focusout keydown keypress keyup mousedown".split(" "));Tr("onCompositionStart","compositionstart focusout keydown keypress keyup mousedown".split(" "));Tr("onCompositionUpdate","compositionupdate focusout keydown keypress keyup mousedown".split(" "));var Yi="abort canplay canplaythrough durationchange emptied encrypted ended error loadeddata loadedmetadata loadstart pause play playing progress ratechange resize seeked seeking stalled suspend timeupdate volumechange waiting".split(" "),w0=new Set("cancel close invalid load scroll toggle".split(" ").concat(Yi));function Tf(t,e,n){var r=t.type||"unknown-event";t.currentTarget=n,vS(r,e,void 0,t),t.currentTarget=null}function Wg(t,e){e=(e&4)!==0;for(var n=0;n<t.length;n++){var r=t[n],i=r.event;r=r.listeners;e:{var s=void 0;if(e)for(var o=r.length-1;0<=o;o--){var a=r[o],l=a.instance,u=a.currentTarget;if(a=a.listener,l!==s&&i.isPropagationStopped())break e;Tf(i,a,u),s=l}else for(o=0;o<r.length;o++){if(a=r[o],l=a.instance,u=a.currentTarget,a=a.listener,l!==s&&i.isPropagationStopped())break e;Tf(i,a,u),s=l}}}if(oa)throw t=$c,oa=!1,$c=null,t}function ae(t,e){var n=e[tu];n===void 0&&(n=e[tu]=new Set);var r=t+"__bubble";n.has(r)||(Vg(e,t,2,!1),n.add(r))}function tc(t,e,n){var r=0;e&&(r|=4),Vg(n,t,r,e)}var To="_reactListening"+Math.random().toString(36).slice(2);function Es(t){if(!t[To]){t[To]=!0,Ym.forEach(function(n){n!=="selectionchange"&&(w0.has(n)||tc(n,!1,t),tc(n,!0,t))});var e=t.nodeType===9?t:t.ownerDocument;e===null||e[To]||(e[To]=!0,tc("selectionchange",!1,e))}}function Vg(t,e,n,r){switch(Ig(e)){case 1:var i=OS;break;case 4:i=DS;break;default:i=dd}n=i.bind(null,e,n,t),i=void 0,!Hc||e!=="touchstart"&&e!=="touchmove"&&e!=="wheel"||(i=!0),r?i!==void 0?t.addEventListener(e,n,{capture:!0,passive:i}):t.addEventListener(e,n,!0):i!==void 0?t.addEventListener(e,n,{passive:i}):t.addEventListener(e,n,!1)}function nc(t,e,n,r,i){var s=r;if(!(e&1)&&!(e&2)&&r!==null)e:for(;;){if(r===null)return;var o=r.tag;if(o===3||o===4){var a=r.stateNode.containerInfo;if(a===i||a.nodeType===8&&a.parentNode===i)break;if(o===4)for(o=r.return;o!==null;){var l=o.tag;if((l===3||l===4)&&(l=o.stateNode.containerInfo,l===i||l.nodeType===8&&l.parentNode===i))return;o=o.return}for(;a!==null;){if(o=ir(a),o===null)return;if(l=o.tag,l===5||l===6){r=s=o;continue e}a=a.parentNode}}r=r.return}dg(function(){var u=s,d=ad(n),h=[];e:{var f=zg.get(t);if(f!==void 0){var y=fd,_=t;switch(t){case"keypress":if(Ho(n)===0)break e;case"keydown":case"keyup":y=QS;break;case"focusin":_="focus",y=Yl;break;case"focusout":_="blur",y=Yl;break;case"beforeblur":case"afterblur":y=Yl;break;case"click":if(n.button===2)break e;case"auxclick":case"dblclick":case"mousedown":case"mousemove":case"mouseup":case"mouseout":case"mouseover":case"contextmenu":y=pf;break;case"drag":case"dragend":case"dragenter":case"dragexit":case"dragleave":case"dragover":case"dragstart":case"drop":y=FS;break;case"touchcancel":case"touchend":case"touchmove":case"touchstart":y=ZS;break;case Mg:case jg:case Fg:y=WS;break;case Ug:y=t0;break;case"scroll":y=MS;break;case"wheel":y=r0;break;case"copy":case"cut":case"paste":y=BS;break;case"gotpointercapture":case"lostpointercapture":case"pointercancel":case"pointerdown":case"pointermove":case"pointerout":case"pointerover":case"pointerup":y=gf}var v=(e&4)!==0,k=!v&&t==="scroll",m=v?f!==null?f+"Capture":null:f;v=[];for(var p=u,g;p!==null;){g=p;var S=g.stateNode;if(g.tag===5&&S!==null&&(g=S,m!==null&&(S=ys(p,m),S!=null&&v.push(Cs(p,S,g)))),k)break;p=p.return}0<v.length&&(f=new y(f,_,null,n,d),h.push({event:f,listeners:v}))}}if(!(e&7)){e:{if(f=t==="mouseover"||t==="pointerover",y=t==="mouseout"||t==="pointerout",f&&n!==Vc&&(_=n.relatedTarget||n.fromElement)&&(ir(_)||_[ln]))break e;if((y||f)&&(f=d.window===d?d:(f=d.ownerDocument)?f.defaultView||f.parentWindow:window,y?(_=n.relatedTarget||n.toElement,y=u,_=_?ir(_):null,_!==null&&(k=xr(_),_!==k||_.tag!==5&&_.tag!==6)&&(_=null)):(y=null,_=u),y!==_)){if(v=pf,S="onMouseLeave",m="onMouseEnter",p="mouse",(t==="pointerout"||t==="pointerover")&&(v=gf,S="onPointerLeave",m="onPointerEnter",p="pointer"),k=y==null?f:Wr(y),g=_==null?f:Wr(_),f=new v(S,p+"leave",y,n,d),f.target=k,f.relatedTarget=g,S=null,ir(d)===u&&(v=new v(m,p+"enter",_,n,d),v.target=g,v.relatedTarget=k,S=v),k=S,y&&_)t:{for(v=y,m=_,p=0,g=v;g;g=Ar(g))p++;for(g=0,S=m;S;S=Ar(S))g++;for(;0<p-g;)v=Ar(v),p--;for(;0<g-p;)m=Ar(m),g--;for(;p--;){if(v===m||m!==null&&v===m.alternate)break t;v=Ar(v),m=Ar(m)}v=null}else v=null;y!==null&&xf(h,f,y,v,!1),_!==null&&k!==null&&xf(h,k,_,v,!0)}}e:{if(f=u?Wr(u):window,y=f.nodeName&&f.nodeName.toLowerCase(),y==="select"||y==="input"&&f.type==="file")var x=u0;else if(_f(f))if(Rg)x=p0;else{x=h0;var P=d0}else(y=f.nodeName)&&y.toLowerCase()==="input"&&(f.type==="checkbox"||f.type==="radio")&&(x=f0);if(x&&(x=x(t,u))){Pg(h,x,n,d);break e}P&&P(t,f,u),t==="focusout"&&(P=f._wrapperState)&&P.controlled&&f.type==="number"&&jc(f,"number",f.value)}switch(P=u?Wr(u):window,t){case"focusin":(_f(P)||P.contentEditable==="true")&&(Ur=P,Yc=u,ns=null);break;case"focusout":ns=Yc=Ur=null;break;case"mousedown":Qc=!0;break;case"contextmenu":case"mouseup":case"dragend":Qc=!1,Cf(h,n,d);break;case"selectionchange":if(y0)break;case"keydown":case"keyup":Cf(h,n,d)}var b;if(md)e:{switch(t){case"compositionstart":var N="onCompositionStart";break e;case"compositionend":N="onCompositionEnd";break e;case"compositionupdate":N="onCompositionUpdate";break e}N=void 0}else Fr?Ng(t,n)&&(N="onCompositionEnd"):t==="keydown"&&n.keyCode===229&&(N="onCompositionStart");N&&(xg&&n.locale!=="ko"&&(Fr||N!=="onCompositionStart"?N==="onCompositionEnd"&&Fr&&(b=Tg()):(bn=d,hd="value"in bn?bn.value:bn.textContent,Fr=!0)),P=da(u,N),0<P.length&&(N=new mf(N,t,null,n,d),h.push({event:N,listeners:P}),b?N.data=b:(b=bg(n),b!==null&&(N.data=b)))),(b=s0?o0(t,n):a0(t,n))&&(u=da(u,"onBeforeInput"),0<u.length&&(d=new mf("onBeforeInput","beforeinput",null,n,d),h.push({event:d,listeners:u}),d.data=b))}Wg(h,e)})}function Cs(t,e,n){return{instance:t,listener:e,currentTarget:n}}function da(t,e){for(var n=e+"Capture",r=[];t!==null;){var i=t,s=i.stateNode;i.tag===5&&s!==null&&(i=s,s=ys(t,n),s!=null&&r.unshift(Cs(t,s,i)),s=ys(t,e),s!=null&&r.push(Cs(t,s,i))),t=t.return}return r}function Ar(t){if(t===null)return null;do t=t.return;while(t&&t.tag!==5);return t||null}function xf(t,e,n,r,i){for(var s=e._reactName,o=[];n!==null&&n!==r;){var a=n,l=a.alternate,u=a.stateNode;if(l!==null&&l===r)break;a.tag===5&&u!==null&&(a=u,i?(l=ys(n,s),l!=null&&o.unshift(Cs(n,l,a))):i||(l=ys(n,s),l!=null&&o.push(Cs(n,l,a)))),n=n.return}o.length!==0&&t.push({event:e,listeners:o})}var S0=/\r\n?/g,k0=/\u0000|\uFFFD/g;function Nf(t){return(typeof t=="string"?t:""+t).replace(S0,`
`).replace(k0,"")}function xo(t,e,n){if(e=Nf(e),Nf(t)!==e&&n)throw Error(I(425))}function ha(){}var Xc=null,Jc=null;function Zc(t,e){return t==="textarea"||t==="noscript"||typeof e.children=="string"||typeof e.children=="number"||typeof e.dangerouslySetInnerHTML=="object"&&e.dangerouslySetInnerHTML!==null&&e.dangerouslySetInnerHTML.__html!=null}var eu=typeof setTimeout=="function"?setTimeout:void 0,E0=typeof clearTimeout=="function"?clearTimeout:void 0,bf=typeof Promise=="function"?Promise:void 0,C0=typeof queueMicrotask=="function"?queueMicrotask:typeof bf<"u"?function(t){return bf.resolve(null).then(t).catch(I0)}:eu;function I0(t){setTimeout(function(){throw t})}function rc(t,e){var n=e,r=0;do{var i=n.nextSibling;if(t.removeChild(n),i&&i.nodeType===8)if(n=i.data,n==="/$"){if(r===0){t.removeChild(i),ws(e);return}r--}else n!=="$"&&n!=="$?"&&n!=="$!"||r++;n=i}while(n);ws(e)}function Dn(t){for(;t!=null;t=t.nextSibling){var e=t.nodeType;if(e===1||e===3)break;if(e===8){if(e=t.data,e==="$"||e==="$!"||e==="$?")break;if(e==="/$")return null}}return t}function Pf(t){t=t.previousSibling;for(var e=0;t;){if(t.nodeType===8){var n=t.data;if(n==="$"||n==="$!"||n==="$?"){if(e===0)return t;e--}else n==="/$"&&e++}t=t.previousSibling}return null}var Ei=Math.random().toString(36).slice(2),Wt="__reactFiber$"+Ei,Is="__reactProps$"+Ei,ln="__reactContainer$"+Ei,tu="__reactEvents$"+Ei,T0="__reactListeners$"+Ei,x0="__reactHandles$"+Ei;function ir(t){var e=t[Wt];if(e)return e;for(var n=t.parentNode;n;){if(e=n[ln]||n[Wt]){if(n=e.alternate,e.child!==null||n!==null&&n.child!==null)for(t=Pf(t);t!==null;){if(n=t[Wt])return n;t=Pf(t)}return e}t=n,n=t.parentNode}return null}function Js(t){return t=t[Wt]||t[ln],!t||t.tag!==5&&t.tag!==6&&t.tag!==13&&t.tag!==3?null:t}function Wr(t){if(t.tag===5||t.tag===6)return t.stateNode;throw Error(I(33))}function sl(t){return t[Is]||null}var nu=[],Vr=-1;function Jn(t){return{current:t}}function le(t){0>Vr||(t.current=nu[Vr],nu[Vr]=null,Vr--)}function se(t,e){Vr++,nu[Vr]=t.current,t.current=e}var Gn={},We=Jn(Gn),nt=Jn(!1),hr=Gn;function li(t,e){var n=t.type.contextTypes;if(!n)return Gn;var r=t.stateNode;if(r&&r.__reactInternalMemoizedUnmaskedChildContext===e)return r.__reactInternalMemoizedMaskedChildContext;var i={},s;for(s in n)i[s]=e[s];return r&&(t=t.stateNode,t.__reactInternalMemoizedUnmaskedChildContext=e,t.__reactInternalMemoizedMaskedChildContext=i),i}function rt(t){return t=t.childContextTypes,t!=null}function fa(){le(nt),le(We)}function Rf(t,e,n){if(We.current!==Gn)throw Error(I(168));se(We,e),se(nt,n)}function Bg(t,e,n){var r=t.stateNode;if(e=e.childContextTypes,typeof r.getChildContext!="function")return n;r=r.getChildContext();for(var i in r)if(!(i in e))throw Error(I(108,dS(t)||"Unknown",i));return fe({},n,r)}function pa(t){return t=(t=t.stateNode)&&t.__reactInternalMemoizedMergedChildContext||Gn,hr=We.current,se(We,t),se(nt,nt.current),!0}function Af(t,e,n){var r=t.stateNode;if(!r)throw Error(I(169));n?(t=Bg(t,e,hr),r.__reactInternalMemoizedMergedChildContext=t,le(nt),le(We),se(We,t)):le(nt),se(nt,n)}var Yt=null,ol=!1,ic=!1;function Hg(t){Yt===null?Yt=[t]:Yt.push(t)}function N0(t){ol=!0,Hg(t)}function Zn(){if(!ic&&Yt!==null){ic=!0;var t=0,e=Z;try{var n=Yt;for(Z=1;t<n.length;t++){var r=n[t];do r=r(!0);while(r!==null)}Yt=null,ol=!1}catch(i){throw Yt!==null&&(Yt=Yt.slice(t+1)),mg(ld,Zn),i}finally{Z=e,ic=!1}}return null}var Br=[],Hr=0,ma=null,ga=0,mt=[],gt=0,fr=null,Xt=1,Jt="";function er(t,e){Br[Hr++]=ga,Br[Hr++]=ma,ma=t,ga=e}function $g(t,e,n){mt[gt++]=Xt,mt[gt++]=Jt,mt[gt++]=fr,fr=t;var r=Xt;t=Jt;var i=32-Lt(r)-1;r&=~(1<<i),n+=1;var s=32-Lt(e)+i;if(30<s){var o=i-i%5;s=(r&(1<<o)-1).toString(32),r>>=o,i-=o,Xt=1<<32-Lt(e)+i|n<<i|r,Jt=s+t}else Xt=1<<s|n<<i|r,Jt=t}function yd(t){t.return!==null&&(er(t,1),$g(t,1,0))}function vd(t){for(;t===ma;)ma=Br[--Hr],Br[Hr]=null,ga=Br[--Hr],Br[Hr]=null;for(;t===fr;)fr=mt[--gt],mt[gt]=null,Jt=mt[--gt],mt[gt]=null,Xt=mt[--gt],mt[gt]=null}var lt=null,at=null,ce=!1,bt=null;function Gg(t,e){var n=yt(5,null,null,0);n.elementType="DELETED",n.stateNode=e,n.return=t,e=t.deletions,e===null?(t.deletions=[n],t.flags|=16):e.push(n)}function Lf(t,e){switch(t.tag){case 5:var n=t.type;return e=e.nodeType!==1||n.toLowerCase()!==e.nodeName.toLowerCase()?null:e,e!==null?(t.stateNode=e,lt=t,at=Dn(e.firstChild),!0):!1;case 6:return e=t.pendingProps===""||e.nodeType!==3?null:e,e!==null?(t.stateNode=e,lt=t,at=null,!0):!1;case 13:return e=e.nodeType!==8?null:e,e!==null?(n=fr!==null?{id:Xt,overflow:Jt}:null,t.memoizedState={dehydrated:e,treeContext:n,retryLane:1073741824},n=yt(18,null,null,0),n.stateNode=e,n.return=t,t.child=n,lt=t,at=null,!0):!1;default:return!1}}function ru(t){return(t.mode&1)!==0&&(t.flags&128)===0}function iu(t){if(ce){var e=at;if(e){var n=e;if(!Lf(t,e)){if(ru(t))throw Error(I(418));e=Dn(n.nextSibling);var r=lt;e&&Lf(t,e)?Gg(r,n):(t.flags=t.flags&-4097|2,ce=!1,lt=t)}}else{if(ru(t))throw Error(I(418));t.flags=t.flags&-4097|2,ce=!1,lt=t}}}function Of(t){for(t=t.return;t!==null&&t.tag!==5&&t.tag!==3&&t.tag!==13;)t=t.return;lt=t}function No(t){if(t!==lt)return!1;if(!ce)return Of(t),ce=!0,!1;var e;if((e=t.tag!==3)&&!(e=t.tag!==5)&&(e=t.type,e=e!=="head"&&e!=="body"&&!Zc(t.type,t.memoizedProps)),e&&(e=at)){if(ru(t))throw Kg(),Error(I(418));for(;e;)Gg(t,e),e=Dn(e.nextSibling)}if(Of(t),t.tag===13){if(t=t.memoizedState,t=t!==null?t.dehydrated:null,!t)throw Error(I(317));e:{for(t=t.nextSibling,e=0;t;){if(t.nodeType===8){var n=t.data;if(n==="/$"){if(e===0){at=Dn(t.nextSibling);break e}e--}else n!=="$"&&n!=="$!"&&n!=="$?"||e++}t=t.nextSibling}at=null}}else at=lt?Dn(t.stateNode.nextSibling):null;return!0}function Kg(){for(var t=at;t;)t=Dn(t.nextSibling)}function ci(){at=lt=null,ce=!1}function _d(t){bt===null?bt=[t]:bt.push(t)}var b0=pn.ReactCurrentBatchConfig;function Ui(t,e,n){if(t=n.ref,t!==null&&typeof t!="function"&&typeof t!="object"){if(n._owner){if(n=n._owner,n){if(n.tag!==1)throw Error(I(309));var r=n.stateNode}if(!r)throw Error(I(147,t));var i=r,s=""+t;return e!==null&&e.ref!==null&&typeof e.ref=="function"&&e.ref._stringRef===s?e.ref:(e=function(o){var a=i.refs;o===null?delete a[s]:a[s]=o},e._stringRef=s,e)}if(typeof t!="string")throw Error(I(284));if(!n._owner)throw Error(I(290,t))}return t}function bo(t,e){throw t=Object.prototype.toString.call(e),Error(I(31,t==="[object Object]"?"object with keys {"+Object.keys(e).join(", ")+"}":t))}function Df(t){var e=t._init;return e(t._payload)}function qg(t){function e(m,p){if(t){var g=m.deletions;g===null?(m.deletions=[p],m.flags|=16):g.push(p)}}function n(m,p){if(!t)return null;for(;p!==null;)e(m,p),p=p.sibling;return null}function r(m,p){for(m=new Map;p!==null;)p.key!==null?m.set(p.key,p):m.set(p.index,p),p=p.sibling;return m}function i(m,p){return m=Un(m,p),m.index=0,m.sibling=null,m}function s(m,p,g){return m.index=g,t?(g=m.alternate,g!==null?(g=g.index,g<p?(m.flags|=2,p):g):(m.flags|=2,p)):(m.flags|=1048576,p)}function o(m){return t&&m.alternate===null&&(m.flags|=2),m}function a(m,p,g,S){return p===null||p.tag!==6?(p=dc(g,m.mode,S),p.return=m,p):(p=i(p,g),p.return=m,p)}function l(m,p,g,S){var x=g.type;return x===jr?d(m,p,g.props.children,S,g.key):p!==null&&(p.elementType===x||typeof x=="object"&&x!==null&&x.$$typeof===kn&&Df(x)===p.type)?(S=i(p,g.props),S.ref=Ui(m,p,g),S.return=m,S):(S=Xo(g.type,g.key,g.props,null,m.mode,S),S.ref=Ui(m,p,g),S.return=m,S)}function u(m,p,g,S){return p===null||p.tag!==4||p.stateNode.containerInfo!==g.containerInfo||p.stateNode.implementation!==g.implementation?(p=hc(g,m.mode,S),p.return=m,p):(p=i(p,g.children||[]),p.return=m,p)}function d(m,p,g,S,x){return p===null||p.tag!==7?(p=dr(g,m.mode,S,x),p.return=m,p):(p=i(p,g),p.return=m,p)}function h(m,p,g){if(typeof p=="string"&&p!==""||typeof p=="number")return p=dc(""+p,m.mode,g),p.return=m,p;if(typeof p=="object"&&p!==null){switch(p.$$typeof){case vo:return g=Xo(p.type,p.key,p.props,null,m.mode,g),g.ref=Ui(m,null,p),g.return=m,g;case Mr:return p=hc(p,m.mode,g),p.return=m,p;case kn:var S=p._init;return h(m,S(p._payload),g)}if(Ki(p)||Oi(p))return p=dr(p,m.mode,g,null),p.return=m,p;bo(m,p)}return null}function f(m,p,g,S){var x=p!==null?p.key:null;if(typeof g=="string"&&g!==""||typeof g=="number")return x!==null?null:a(m,p,""+g,S);if(typeof g=="object"&&g!==null){switch(g.$$typeof){case vo:return g.key===x?l(m,p,g,S):null;case Mr:return g.key===x?u(m,p,g,S):null;case kn:return x=g._init,f(m,p,x(g._payload),S)}if(Ki(g)||Oi(g))return x!==null?null:d(m,p,g,S,null);bo(m,g)}return null}function y(m,p,g,S,x){if(typeof S=="string"&&S!==""||typeof S=="number")return m=m.get(g)||null,a(p,m,""+S,x);if(typeof S=="object"&&S!==null){switch(S.$$typeof){case vo:return m=m.get(S.key===null?g:S.key)||null,l(p,m,S,x);case Mr:return m=m.get(S.key===null?g:S.key)||null,u(p,m,S,x);case kn:var P=S._init;return y(m,p,g,P(S._payload),x)}if(Ki(S)||Oi(S))return m=m.get(g)||null,d(p,m,S,x,null);bo(p,S)}return null}function _(m,p,g,S){for(var x=null,P=null,b=p,N=p=0,z=null;b!==null&&N<g.length;N++){b.index>N?(z=b,b=null):z=b.sibling;var O=f(m,b,g[N],S);if(O===null){b===null&&(b=z);break}t&&b&&O.alternate===null&&e(m,b),p=s(O,p,N),P===null?x=O:P.sibling=O,P=O,b=z}if(N===g.length)return n(m,b),ce&&er(m,N),x;if(b===null){for(;N<g.length;N++)b=h(m,g[N],S),b!==null&&(p=s(b,p,N),P===null?x=b:P.sibling=b,P=b);return ce&&er(m,N),x}for(b=r(m,b);N<g.length;N++)z=y(b,m,N,g[N],S),z!==null&&(t&&z.alternate!==null&&b.delete(z.key===null?N:z.key),p=s(z,p,N),P===null?x=z:P.sibling=z,P=z);return t&&b.forEach(function(W){return e(m,W)}),ce&&er(m,N),x}function v(m,p,g,S){var x=Oi(g);if(typeof x!="function")throw Error(I(150));if(g=x.call(g),g==null)throw Error(I(151));for(var P=x=null,b=p,N=p=0,z=null,O=g.next();b!==null&&!O.done;N++,O=g.next()){b.index>N?(z=b,b=null):z=b.sibling;var W=f(m,b,O.value,S);if(W===null){b===null&&(b=z);break}t&&b&&W.alternate===null&&e(m,b),p=s(W,p,N),P===null?x=W:P.sibling=W,P=W,b=z}if(O.done)return n(m,b),ce&&er(m,N),x;if(b===null){for(;!O.done;N++,O=g.next())O=h(m,O.value,S),O!==null&&(p=s(O,p,N),P===null?x=O:P.sibling=O,P=O);return ce&&er(m,N),x}for(b=r(m,b);!O.done;N++,O=g.next())O=y(b,m,N,O.value,S),O!==null&&(t&&O.alternate!==null&&b.delete(O.key===null?N:O.key),p=s(O,p,N),P===null?x=O:P.sibling=O,P=O);return t&&b.forEach(function(ne){return e(m,ne)}),ce&&er(m,N),x}function k(m,p,g,S){if(typeof g=="object"&&g!==null&&g.type===jr&&g.key===null&&(g=g.props.children),typeof g=="object"&&g!==null){switch(g.$$typeof){case vo:e:{for(var x=g.key,P=p;P!==null;){if(P.key===x){if(x=g.type,x===jr){if(P.tag===7){n(m,P.sibling),p=i(P,g.props.children),p.return=m,m=p;break e}}else if(P.elementType===x||typeof x=="object"&&x!==null&&x.$$typeof===kn&&Df(x)===P.type){n(m,P.sibling),p=i(P,g.props),p.ref=Ui(m,P,g),p.return=m,m=p;break e}n(m,P);break}else e(m,P);P=P.sibling}g.type===jr?(p=dr(g.props.children,m.mode,S,g.key),p.return=m,m=p):(S=Xo(g.type,g.key,g.props,null,m.mode,S),S.ref=Ui(m,p,g),S.return=m,m=S)}return o(m);case Mr:e:{for(P=g.key;p!==null;){if(p.key===P)if(p.tag===4&&p.stateNode.containerInfo===g.containerInfo&&p.stateNode.implementation===g.implementation){n(m,p.sibling),p=i(p,g.children||[]),p.return=m,m=p;break e}else{n(m,p);break}else e(m,p);p=p.sibling}p=hc(g,m.mode,S),p.return=m,m=p}return o(m);case kn:return P=g._init,k(m,p,P(g._payload),S)}if(Ki(g))return _(m,p,g,S);if(Oi(g))return v(m,p,g,S);bo(m,g)}return typeof g=="string"&&g!==""||typeof g=="number"?(g=""+g,p!==null&&p.tag===6?(n(m,p.sibling),p=i(p,g),p.return=m,m=p):(n(m,p),p=dc(g,m.mode,S),p.return=m,m=p),o(m)):n(m,p)}return k}var ui=qg(!0),Yg=qg(!1),ya=Jn(null),va=null,$r=null,wd=null;function Sd(){wd=$r=va=null}function kd(t){var e=ya.current;le(ya),t._currentValue=e}function su(t,e,n){for(;t!==null;){var r=t.alternate;if((t.childLanes&e)!==e?(t.childLanes|=e,r!==null&&(r.childLanes|=e)):r!==null&&(r.childLanes&e)!==e&&(r.childLanes|=e),t===n)break;t=t.return}}function Zr(t,e){va=t,wd=$r=null,t=t.dependencies,t!==null&&t.firstContext!==null&&(t.lanes&e&&(et=!0),t.firstContext=null)}function St(t){var e=t._currentValue;if(wd!==t)if(t={context:t,memoizedValue:e,next:null},$r===null){if(va===null)throw Error(I(308));$r=t,va.dependencies={lanes:0,firstContext:t}}else $r=$r.next=t;return e}var sr=null;function Ed(t){sr===null?sr=[t]:sr.push(t)}function Qg(t,e,n,r){var i=e.interleaved;return i===null?(n.next=n,Ed(e)):(n.next=i.next,i.next=n),e.interleaved=n,cn(t,r)}function cn(t,e){t.lanes|=e;var n=t.alternate;for(n!==null&&(n.lanes|=e),n=t,t=t.return;t!==null;)t.childLanes|=e,n=t.alternate,n!==null&&(n.childLanes|=e),n=t,t=t.return;return n.tag===3?n.stateNode:null}var En=!1;function Cd(t){t.updateQueue={baseState:t.memoizedState,firstBaseUpdate:null,lastBaseUpdate:null,shared:{pending:null,interleaved:null,lanes:0},effects:null}}function Xg(t,e){t=t.updateQueue,e.updateQueue===t&&(e.updateQueue={baseState:t.baseState,firstBaseUpdate:t.firstBaseUpdate,lastBaseUpdate:t.lastBaseUpdate,shared:t.shared,effects:t.effects})}function rn(t,e){return{eventTime:t,lane:e,tag:0,payload:null,callback:null,next:null}}function Mn(t,e,n){var r=t.updateQueue;if(r===null)return null;if(r=r.shared,Q&2){var i=r.pending;return i===null?e.next=e:(e.next=i.next,i.next=e),r.pending=e,cn(t,n)}return i=r.interleaved,i===null?(e.next=e,Ed(r)):(e.next=i.next,i.next=e),r.interleaved=e,cn(t,n)}function $o(t,e,n){if(e=e.updateQueue,e!==null&&(e=e.shared,(n&4194240)!==0)){var r=e.lanes;r&=t.pendingLanes,n|=r,e.lanes=n,cd(t,n)}}function Mf(t,e){var n=t.updateQueue,r=t.alternate;if(r!==null&&(r=r.updateQueue,n===r)){var i=null,s=null;if(n=n.firstBaseUpdate,n!==null){do{var o={eventTime:n.eventTime,lane:n.lane,tag:n.tag,payload:n.payload,callback:n.callback,next:null};s===null?i=s=o:s=s.next=o,n=n.next}while(n!==null);s===null?i=s=e:s=s.next=e}else i=s=e;n={baseState:r.baseState,firstBaseUpdate:i,lastBaseUpdate:s,shared:r.shared,effects:r.effects},t.updateQueue=n;return}t=n.lastBaseUpdate,t===null?n.firstBaseUpdate=e:t.next=e,n.lastBaseUpdate=e}function _a(t,e,n,r){var i=t.updateQueue;En=!1;var s=i.firstBaseUpdate,o=i.lastBaseUpdate,a=i.shared.pending;if(a!==null){i.shared.pending=null;var l=a,u=l.next;l.next=null,o===null?s=u:o.next=u,o=l;var d=t.alternate;d!==null&&(d=d.updateQueue,a=d.lastBaseUpdate,a!==o&&(a===null?d.firstBaseUpdate=u:a.next=u,d.lastBaseUpdate=l))}if(s!==null){var h=i.baseState;o=0,d=u=l=null,a=s;do{var f=a.lane,y=a.eventTime;if((r&f)===f){d!==null&&(d=d.next={eventTime:y,lane:0,tag:a.tag,payload:a.payload,callback:a.callback,next:null});e:{var _=t,v=a;switch(f=e,y=n,v.tag){case 1:if(_=v.payload,typeof _=="function"){h=_.call(y,h,f);break e}h=_;break e;case 3:_.flags=_.flags&-65537|128;case 0:if(_=v.payload,f=typeof _=="function"?_.call(y,h,f):_,f==null)break e;h=fe({},h,f);break e;case 2:En=!0}}a.callback!==null&&a.lane!==0&&(t.flags|=64,f=i.effects,f===null?i.effects=[a]:f.push(a))}else y={eventTime:y,lane:f,tag:a.tag,payload:a.payload,callback:a.callback,next:null},d===null?(u=d=y,l=h):d=d.next=y,o|=f;if(a=a.next,a===null){if(a=i.shared.pending,a===null)break;f=a,a=f.next,f.next=null,i.lastBaseUpdate=f,i.shared.pending=null}}while(!0);if(d===null&&(l=h),i.baseState=l,i.firstBaseUpdate=u,i.lastBaseUpdate=d,e=i.shared.interleaved,e!==null){i=e;do o|=i.lane,i=i.next;while(i!==e)}else s===null&&(i.shared.lanes=0);mr|=o,t.lanes=o,t.memoizedState=h}}function jf(t,e,n){if(t=e.effects,e.effects=null,t!==null)for(e=0;e<t.length;e++){var r=t[e],i=r.callback;if(i!==null){if(r.callback=null,r=n,typeof i!="function")throw Error(I(191,i));i.call(r)}}}var Zs={},Bt=Jn(Zs),Ts=Jn(Zs),xs=Jn(Zs);function or(t){if(t===Zs)throw Error(I(174));return t}function Id(t,e){switch(se(xs,e),se(Ts,t),se(Bt,Zs),t=e.nodeType,t){case 9:case 11:e=(e=e.documentElement)?e.namespaceURI:Uc(null,"");break;default:t=t===8?e.parentNode:e,e=t.namespaceURI||null,t=t.tagName,e=Uc(e,t)}le(Bt),se(Bt,e)}function di(){le(Bt),le(Ts),le(xs)}function Jg(t){or(xs.current);var e=or(Bt.current),n=Uc(e,t.type);e!==n&&(se(Ts,t),se(Bt,n))}function Td(t){Ts.current===t&&(le(Bt),le(Ts))}var de=Jn(0);function wa(t){for(var e=t;e!==null;){if(e.tag===13){var n=e.memoizedState;if(n!==null&&(n=n.dehydrated,n===null||n.data==="$?"||n.data==="$!"))return e}else if(e.tag===19&&e.memoizedProps.revealOrder!==void 0){if(e.flags&128)return e}else if(e.child!==null){e.child.return=e,e=e.child;continue}if(e===t)break;for(;e.sibling===null;){if(e.return===null||e.return===t)return null;e=e.return}e.sibling.return=e.return,e=e.sibling}return null}var sc=[];function xd(){for(var t=0;t<sc.length;t++)sc[t]._workInProgressVersionPrimary=null;sc.length=0}var Go=pn.ReactCurrentDispatcher,oc=pn.ReactCurrentBatchConfig,pr=0,he=null,Ee=null,Ne=null,Sa=!1,rs=!1,Ns=0,P0=0;function Fe(){throw Error(I(321))}function Nd(t,e){if(e===null)return!1;for(var n=0;n<e.length&&n<t.length;n++)if(!jt(t[n],e[n]))return!1;return!0}function bd(t,e,n,r,i,s){if(pr=s,he=e,e.memoizedState=null,e.updateQueue=null,e.lanes=0,Go.current=t===null||t.memoizedState===null?O0:D0,t=n(r,i),rs){s=0;do{if(rs=!1,Ns=0,25<=s)throw Error(I(301));s+=1,Ne=Ee=null,e.updateQueue=null,Go.current=M0,t=n(r,i)}while(rs)}if(Go.current=ka,e=Ee!==null&&Ee.next!==null,pr=0,Ne=Ee=he=null,Sa=!1,e)throw Error(I(300));return t}function Pd(){var t=Ns!==0;return Ns=0,t}function zt(){var t={memoizedState:null,baseState:null,baseQueue:null,queue:null,next:null};return Ne===null?he.memoizedState=Ne=t:Ne=Ne.next=t,Ne}function kt(){if(Ee===null){var t=he.alternate;t=t!==null?t.memoizedState:null}else t=Ee.next;var e=Ne===null?he.memoizedState:Ne.next;if(e!==null)Ne=e,Ee=t;else{if(t===null)throw Error(I(310));Ee=t,t={memoizedState:Ee.memoizedState,baseState:Ee.baseState,baseQueue:Ee.baseQueue,queue:Ee.queue,next:null},Ne===null?he.memoizedState=Ne=t:Ne=Ne.next=t}return Ne}function bs(t,e){return typeof e=="function"?e(t):e}function ac(t){var e=kt(),n=e.queue;if(n===null)throw Error(I(311));n.lastRenderedReducer=t;var r=Ee,i=r.baseQueue,s=n.pending;if(s!==null){if(i!==null){var o=i.next;i.next=s.next,s.next=o}r.baseQueue=i=s,n.pending=null}if(i!==null){s=i.next,r=r.baseState;var a=o=null,l=null,u=s;do{var d=u.lane;if((pr&d)===d)l!==null&&(l=l.next={lane:0,action:u.action,hasEagerState:u.hasEagerState,eagerState:u.eagerState,next:null}),r=u.hasEagerState?u.eagerState:t(r,u.action);else{var h={lane:d,action:u.action,hasEagerState:u.hasEagerState,eagerState:u.eagerState,next:null};l===null?(a=l=h,o=r):l=l.next=h,he.lanes|=d,mr|=d}u=u.next}while(u!==null&&u!==s);l===null?o=r:l.next=a,jt(r,e.memoizedState)||(et=!0),e.memoizedState=r,e.baseState=o,e.baseQueue=l,n.lastRenderedState=r}if(t=n.interleaved,t!==null){i=t;do s=i.lane,he.lanes|=s,mr|=s,i=i.next;while(i!==t)}else i===null&&(n.lanes=0);return[e.memoizedState,n.dispatch]}function lc(t){var e=kt(),n=e.queue;if(n===null)throw Error(I(311));n.lastRenderedReducer=t;var r=n.dispatch,i=n.pending,s=e.memoizedState;if(i!==null){n.pending=null;var o=i=i.next;do s=t(s,o.action),o=o.next;while(o!==i);jt(s,e.memoizedState)||(et=!0),e.memoizedState=s,e.baseQueue===null&&(e.baseState=s),n.lastRenderedState=s}return[s,r]}function Zg(){}function ey(t,e){var n=he,r=kt(),i=e(),s=!jt(r.memoizedState,i);if(s&&(r.memoizedState=i,et=!0),r=r.queue,Rd(ry.bind(null,n,r,t),[t]),r.getSnapshot!==e||s||Ne!==null&&Ne.memoizedState.tag&1){if(n.flags|=2048,Ps(9,ny.bind(null,n,r,i,e),void 0,null),Pe===null)throw Error(I(349));pr&30||ty(n,e,i)}return i}function ty(t,e,n){t.flags|=16384,t={getSnapshot:e,value:n},e=he.updateQueue,e===null?(e={lastEffect:null,stores:null},he.updateQueue=e,e.stores=[t]):(n=e.stores,n===null?e.stores=[t]:n.push(t))}function ny(t,e,n,r){e.value=n,e.getSnapshot=r,iy(e)&&sy(t)}function ry(t,e,n){return n(function(){iy(e)&&sy(t)})}function iy(t){var e=t.getSnapshot;t=t.value;try{var n=e();return!jt(t,n)}catch{return!0}}function sy(t){var e=cn(t,1);e!==null&&Ot(e,t,1,-1)}function Ff(t){var e=zt();return typeof t=="function"&&(t=t()),e.memoizedState=e.baseState=t,t={pending:null,interleaved:null,lanes:0,dispatch:null,lastRenderedReducer:bs,lastRenderedState:t},e.queue=t,t=t.dispatch=L0.bind(null,he,t),[e.memoizedState,t]}function Ps(t,e,n,r){return t={tag:t,create:e,destroy:n,deps:r,next:null},e=he.updateQueue,e===null?(e={lastEffect:null,stores:null},he.updateQueue=e,e.lastEffect=t.next=t):(n=e.lastEffect,n===null?e.lastEffect=t.next=t:(r=n.next,n.next=t,t.next=r,e.lastEffect=t)),t}function oy(){return kt().memoizedState}function Ko(t,e,n,r){var i=zt();he.flags|=t,i.memoizedState=Ps(1|e,n,void 0,r===void 0?null:r)}function al(t,e,n,r){var i=kt();r=r===void 0?null:r;var s=void 0;if(Ee!==null){var o=Ee.memoizedState;if(s=o.destroy,r!==null&&Nd(r,o.deps)){i.memoizedState=Ps(e,n,s,r);return}}he.flags|=t,i.memoizedState=Ps(1|e,n,s,r)}function Uf(t,e){return Ko(8390656,8,t,e)}function Rd(t,e){return al(2048,8,t,e)}function ay(t,e){return al(4,2,t,e)}function ly(t,e){return al(4,4,t,e)}function cy(t,e){if(typeof e=="function")return t=t(),e(t),function(){e(null)};if(e!=null)return t=t(),e.current=t,function(){e.current=null}}function uy(t,e,n){return n=n!=null?n.concat([t]):null,al(4,4,cy.bind(null,e,t),n)}function Ad(){}function dy(t,e){var n=kt();e=e===void 0?null:e;var r=n.memoizedState;return r!==null&&e!==null&&Nd(e,r[1])?r[0]:(n.memoizedState=[t,e],t)}function hy(t,e){var n=kt();e=e===void 0?null:e;var r=n.memoizedState;return r!==null&&e!==null&&Nd(e,r[1])?r[0]:(t=t(),n.memoizedState=[t,e],t)}function fy(t,e,n){return pr&21?(jt(n,e)||(n=vg(),he.lanes|=n,mr|=n,t.baseState=!0),e):(t.baseState&&(t.baseState=!1,et=!0),t.memoizedState=n)}function R0(t,e){var n=Z;Z=n!==0&&4>n?n:4,t(!0);var r=oc.transition;oc.transition={};try{t(!1),e()}finally{Z=n,oc.transition=r}}function py(){return kt().memoizedState}function A0(t,e,n){var r=Fn(t);if(n={lane:r,action:n,hasEagerState:!1,eagerState:null,next:null},my(t))gy(e,n);else if(n=Qg(t,e,n,r),n!==null){var i=$e();Ot(n,t,r,i),yy(n,e,r)}}function L0(t,e,n){var r=Fn(t),i={lane:r,action:n,hasEagerState:!1,eagerState:null,next:null};if(my(t))gy(e,i);else{var s=t.alternate;if(t.lanes===0&&(s===null||s.lanes===0)&&(s=e.lastRenderedReducer,s!==null))try{var o=e.lastRenderedState,a=s(o,n);if(i.hasEagerState=!0,i.eagerState=a,jt(a,o)){var l=e.interleaved;l===null?(i.next=i,Ed(e)):(i.next=l.next,l.next=i),e.interleaved=i;return}}catch{}finally{}n=Qg(t,e,i,r),n!==null&&(i=$e(),Ot(n,t,r,i),yy(n,e,r))}}function my(t){var e=t.alternate;return t===he||e!==null&&e===he}function gy(t,e){rs=Sa=!0;var n=t.pending;n===null?e.next=e:(e.next=n.next,n.next=e),t.pending=e}function yy(t,e,n){if(n&4194240){var r=e.lanes;r&=t.pendingLanes,n|=r,e.lanes=n,cd(t,n)}}var ka={readContext:St,useCallback:Fe,useContext:Fe,useEffect:Fe,useImperativeHandle:Fe,useInsertionEffect:Fe,useLayoutEffect:Fe,useMemo:Fe,useReducer:Fe,useRef:Fe,useState:Fe,useDebugValue:Fe,useDeferredValue:Fe,useTransition:Fe,useMutableSource:Fe,useSyncExternalStore:Fe,useId:Fe,unstable_isNewReconciler:!1},O0={readContext:St,useCallback:function(t,e){return zt().memoizedState=[t,e===void 0?null:e],t},useContext:St,useEffect:Uf,useImperativeHandle:function(t,e,n){return n=n!=null?n.concat([t]):null,Ko(4194308,4,cy.bind(null,e,t),n)},useLayoutEffect:function(t,e){return Ko(4194308,4,t,e)},useInsertionEffect:function(t,e){return Ko(4,2,t,e)},useMemo:function(t,e){var n=zt();return e=e===void 0?null:e,t=t(),n.memoizedState=[t,e],t},useReducer:function(t,e,n){var r=zt();return e=n!==void 0?n(e):e,r.memoizedState=r.baseState=e,t={pending:null,interleaved:null,lanes:0,dispatch:null,lastRenderedReducer:t,lastRenderedState:e},r.queue=t,t=t.dispatch=A0.bind(null,he,t),[r.memoizedState,t]},useRef:function(t){var e=zt();return t={current:t},e.memoizedState=t},useState:Ff,useDebugValue:Ad,useDeferredValue:function(t){return zt().memoizedState=t},useTransition:function(){var t=Ff(!1),e=t[0];return t=R0.bind(null,t[1]),zt().memoizedState=t,[e,t]},useMutableSource:function(){},useSyncExternalStore:function(t,e,n){var r=he,i=zt();if(ce){if(n===void 0)throw Error(I(407));n=n()}else{if(n=e(),Pe===null)throw Error(I(349));pr&30||ty(r,e,n)}i.memoizedState=n;var s={value:n,getSnapshot:e};return i.queue=s,Uf(ry.bind(null,r,s,t),[t]),r.flags|=2048,Ps(9,ny.bind(null,r,s,n,e),void 0,null),n},useId:function(){var t=zt(),e=Pe.identifierPrefix;if(ce){var n=Jt,r=Xt;n=(r&~(1<<32-Lt(r)-1)).toString(32)+n,e=":"+e+"R"+n,n=Ns++,0<n&&(e+="H"+n.toString(32)),e+=":"}else n=P0++,e=":"+e+"r"+n.toString(32)+":";return t.memoizedState=e},unstable_isNewReconciler:!1},D0={readContext:St,useCallback:dy,useContext:St,useEffect:Rd,useImperativeHandle:uy,useInsertionEffect:ay,useLayoutEffect:ly,useMemo:hy,useReducer:ac,useRef:oy,useState:function(){return ac(bs)},useDebugValue:Ad,useDeferredValue:function(t){var e=kt();return fy(e,Ee.memoizedState,t)},useTransition:function(){var t=ac(bs)[0],e=kt().memoizedState;return[t,e]},useMutableSource:Zg,useSyncExternalStore:ey,useId:py,unstable_isNewReconciler:!1},M0={readContext:St,useCallback:dy,useContext:St,useEffect:Rd,useImperativeHandle:uy,useInsertionEffect:ay,useLayoutEffect:ly,useMemo:hy,useReducer:lc,useRef:oy,useState:function(){return lc(bs)},useDebugValue:Ad,useDeferredValue:function(t){var e=kt();return Ee===null?e.memoizedState=t:fy(e,Ee.memoizedState,t)},useTransition:function(){var t=lc(bs)[0],e=kt().memoizedState;return[t,e]},useMutableSource:Zg,useSyncExternalStore:ey,useId:py,unstable_isNewReconciler:!1};function Tt(t,e){if(t&&t.defaultProps){e=fe({},e),t=t.defaultProps;for(var n in t)e[n]===void 0&&(e[n]=t[n]);return e}return e}function ou(t,e,n,r){e=t.memoizedState,n=n(r,e),n=n==null?e:fe({},e,n),t.memoizedState=n,t.lanes===0&&(t.updateQueue.baseState=n)}var ll={isMounted:function(t){return(t=t._reactInternals)?xr(t)===t:!1},enqueueSetState:function(t,e,n){t=t._reactInternals;var r=$e(),i=Fn(t),s=rn(r,i);s.payload=e,n!=null&&(s.callback=n),e=Mn(t,s,i),e!==null&&(Ot(e,t,i,r),$o(e,t,i))},enqueueReplaceState:function(t,e,n){t=t._reactInternals;var r=$e(),i=Fn(t),s=rn(r,i);s.tag=1,s.payload=e,n!=null&&(s.callback=n),e=Mn(t,s,i),e!==null&&(Ot(e,t,i,r),$o(e,t,i))},enqueueForceUpdate:function(t,e){t=t._reactInternals;var n=$e(),r=Fn(t),i=rn(n,r);i.tag=2,e!=null&&(i.callback=e),e=Mn(t,i,r),e!==null&&(Ot(e,t,r,n),$o(e,t,r))}};function zf(t,e,n,r,i,s,o){return t=t.stateNode,typeof t.shouldComponentUpdate=="function"?t.shouldComponentUpdate(r,s,o):e.prototype&&e.prototype.isPureReactComponent?!ks(n,r)||!ks(i,s):!0}function vy(t,e,n){var r=!1,i=Gn,s=e.contextType;return typeof s=="object"&&s!==null?s=St(s):(i=rt(e)?hr:We.current,r=e.contextTypes,s=(r=r!=null)?li(t,i):Gn),e=new e(n,s),t.memoizedState=e.state!==null&&e.state!==void 0?e.state:null,e.updater=ll,t.stateNode=e,e._reactInternals=t,r&&(t=t.stateNode,t.__reactInternalMemoizedUnmaskedChildContext=i,t.__reactInternalMemoizedMaskedChildContext=s),e}function Wf(t,e,n,r){t=e.state,typeof e.componentWillReceiveProps=="function"&&e.componentWillReceiveProps(n,r),typeof e.UNSAFE_componentWillReceiveProps=="function"&&e.UNSAFE_componentWillReceiveProps(n,r),e.state!==t&&ll.enqueueReplaceState(e,e.state,null)}function au(t,e,n,r){var i=t.stateNode;i.props=n,i.state=t.memoizedState,i.refs={},Cd(t);var s=e.contextType;typeof s=="object"&&s!==null?i.context=St(s):(s=rt(e)?hr:We.current,i.context=li(t,s)),i.state=t.memoizedState,s=e.getDerivedStateFromProps,typeof s=="function"&&(ou(t,e,s,n),i.state=t.memoizedState),typeof e.getDerivedStateFromProps=="function"||typeof i.getSnapshotBeforeUpdate=="function"||typeof i.UNSAFE_componentWillMount!="function"&&typeof i.componentWillMount!="function"||(e=i.state,typeof i.componentWillMount=="function"&&i.componentWillMount(),typeof i.UNSAFE_componentWillMount=="function"&&i.UNSAFE_componentWillMount(),e!==i.state&&ll.enqueueReplaceState(i,i.state,null),_a(t,n,i,r),i.state=t.memoizedState),typeof i.componentDidMount=="function"&&(t.flags|=4194308)}function hi(t,e){try{var n="",r=e;do n+=uS(r),r=r.return;while(r);var i=n}catch(s){i=`
Error generating stack: `+s.message+`
`+s.stack}return{value:t,source:e,stack:i,digest:null}}function cc(t,e,n){return{value:t,source:null,stack:n??null,digest:e??null}}function lu(t,e){try{console.error(e.value)}catch(n){setTimeout(function(){throw n})}}var j0=typeof WeakMap=="function"?WeakMap:Map;function _y(t,e,n){n=rn(-1,n),n.tag=3,n.payload={element:null};var r=e.value;return n.callback=function(){Ca||(Ca=!0,vu=r),lu(t,e)},n}function wy(t,e,n){n=rn(-1,n),n.tag=3;var r=t.type.getDerivedStateFromError;if(typeof r=="function"){var i=e.value;n.payload=function(){return r(i)},n.callback=function(){lu(t,e)}}var s=t.stateNode;return s!==null&&typeof s.componentDidCatch=="function"&&(n.callback=function(){lu(t,e),typeof r!="function"&&(jn===null?jn=new Set([this]):jn.add(this));var o=e.stack;this.componentDidCatch(e.value,{componentStack:o!==null?o:""})}),n}function Vf(t,e,n){var r=t.pingCache;if(r===null){r=t.pingCache=new j0;var i=new Set;r.set(e,i)}else i=r.get(e),i===void 0&&(i=new Set,r.set(e,i));i.has(n)||(i.add(n),t=X0.bind(null,t,e,n),e.then(t,t))}function Bf(t){do{var e;if((e=t.tag===13)&&(e=t.memoizedState,e=e!==null?e.dehydrated!==null:!0),e)return t;t=t.return}while(t!==null);return null}function Hf(t,e,n,r,i){return t.mode&1?(t.flags|=65536,t.lanes=i,t):(t===e?t.flags|=65536:(t.flags|=128,n.flags|=131072,n.flags&=-52805,n.tag===1&&(n.alternate===null?n.tag=17:(e=rn(-1,1),e.tag=2,Mn(n,e,1))),n.lanes|=1),t)}var F0=pn.ReactCurrentOwner,et=!1;function Be(t,e,n,r){e.child=t===null?Yg(e,null,n,r):ui(e,t.child,n,r)}function $f(t,e,n,r,i){n=n.render;var s=e.ref;return Zr(e,i),r=bd(t,e,n,r,s,i),n=Pd(),t!==null&&!et?(e.updateQueue=t.updateQueue,e.flags&=-2053,t.lanes&=~i,un(t,e,i)):(ce&&n&&yd(e),e.flags|=1,Be(t,e,r,i),e.child)}function Gf(t,e,n,r,i){if(t===null){var s=n.type;return typeof s=="function"&&!zd(s)&&s.defaultProps===void 0&&n.compare===null&&n.defaultProps===void 0?(e.tag=15,e.type=s,Sy(t,e,s,r,i)):(t=Xo(n.type,null,r,e,e.mode,i),t.ref=e.ref,t.return=e,e.child=t)}if(s=t.child,!(t.lanes&i)){var o=s.memoizedProps;if(n=n.compare,n=n!==null?n:ks,n(o,r)&&t.ref===e.ref)return un(t,e,i)}return e.flags|=1,t=Un(s,r),t.ref=e.ref,t.return=e,e.child=t}function Sy(t,e,n,r,i){if(t!==null){var s=t.memoizedProps;if(ks(s,r)&&t.ref===e.ref)if(et=!1,e.pendingProps=r=s,(t.lanes&i)!==0)t.flags&131072&&(et=!0);else return e.lanes=t.lanes,un(t,e,i)}return cu(t,e,n,r,i)}function ky(t,e,n){var r=e.pendingProps,i=r.children,s=t!==null?t.memoizedState:null;if(r.mode==="hidden")if(!(e.mode&1))e.memoizedState={baseLanes:0,cachePool:null,transitions:null},se(Kr,ot),ot|=n;else{if(!(n&1073741824))return t=s!==null?s.baseLanes|n:n,e.lanes=e.childLanes=1073741824,e.memoizedState={baseLanes:t,cachePool:null,transitions:null},e.updateQueue=null,se(Kr,ot),ot|=t,null;e.memoizedState={baseLanes:0,cachePool:null,transitions:null},r=s!==null?s.baseLanes:n,se(Kr,ot),ot|=r}else s!==null?(r=s.baseLanes|n,e.memoizedState=null):r=n,se(Kr,ot),ot|=r;return Be(t,e,i,n),e.child}function Ey(t,e){var n=e.ref;(t===null&&n!==null||t!==null&&t.ref!==n)&&(e.flags|=512,e.flags|=2097152)}function cu(t,e,n,r,i){var s=rt(n)?hr:We.current;return s=li(e,s),Zr(e,i),n=bd(t,e,n,r,s,i),r=Pd(),t!==null&&!et?(e.updateQueue=t.updateQueue,e.flags&=-2053,t.lanes&=~i,un(t,e,i)):(ce&&r&&yd(e),e.flags|=1,Be(t,e,n,i),e.child)}function Kf(t,e,n,r,i){if(rt(n)){var s=!0;pa(e)}else s=!1;if(Zr(e,i),e.stateNode===null)qo(t,e),vy(e,n,r),au(e,n,r,i),r=!0;else if(t===null){var o=e.stateNode,a=e.memoizedProps;o.props=a;var l=o.context,u=n.contextType;typeof u=="object"&&u!==null?u=St(u):(u=rt(n)?hr:We.current,u=li(e,u));var d=n.getDerivedStateFromProps,h=typeof d=="function"||typeof o.getSnapshotBeforeUpdate=="function";h||typeof o.UNSAFE_componentWillReceiveProps!="function"&&typeof o.componentWillReceiveProps!="function"||(a!==r||l!==u)&&Wf(e,o,r,u),En=!1;var f=e.memoizedState;o.state=f,_a(e,r,o,i),l=e.memoizedState,a!==r||f!==l||nt.current||En?(typeof d=="function"&&(ou(e,n,d,r),l=e.memoizedState),(a=En||zf(e,n,a,r,f,l,u))?(h||typeof o.UNSAFE_componentWillMount!="function"&&typeof o.componentWillMount!="function"||(typeof o.componentWillMount=="function"&&o.componentWillMount(),typeof o.UNSAFE_componentWillMount=="function"&&o.UNSAFE_componentWillMount()),typeof o.componentDidMount=="function"&&(e.flags|=4194308)):(typeof o.componentDidMount=="function"&&(e.flags|=4194308),e.memoizedProps=r,e.memoizedState=l),o.props=r,o.state=l,o.context=u,r=a):(typeof o.componentDidMount=="function"&&(e.flags|=4194308),r=!1)}else{o=e.stateNode,Xg(t,e),a=e.memoizedProps,u=e.type===e.elementType?a:Tt(e.type,a),o.props=u,h=e.pendingProps,f=o.context,l=n.contextType,typeof l=="object"&&l!==null?l=St(l):(l=rt(n)?hr:We.current,l=li(e,l));var y=n.getDerivedStateFromProps;(d=typeof y=="function"||typeof o.getSnapshotBeforeUpdate=="function")||typeof o.UNSAFE_componentWillReceiveProps!="function"&&typeof o.componentWillReceiveProps!="function"||(a!==h||f!==l)&&Wf(e,o,r,l),En=!1,f=e.memoizedState,o.state=f,_a(e,r,o,i);var _=e.memoizedState;a!==h||f!==_||nt.current||En?(typeof y=="function"&&(ou(e,n,y,r),_=e.memoizedState),(u=En||zf(e,n,u,r,f,_,l)||!1)?(d||typeof o.UNSAFE_componentWillUpdate!="function"&&typeof o.componentWillUpdate!="function"||(typeof o.componentWillUpdate=="function"&&o.componentWillUpdate(r,_,l),typeof o.UNSAFE_componentWillUpdate=="function"&&o.UNSAFE_componentWillUpdate(r,_,l)),typeof o.componentDidUpdate=="function"&&(e.flags|=4),typeof o.getSnapshotBeforeUpdate=="function"&&(e.flags|=1024)):(typeof o.componentDidUpdate!="function"||a===t.memoizedProps&&f===t.memoizedState||(e.flags|=4),typeof o.getSnapshotBeforeUpdate!="function"||a===t.memoizedProps&&f===t.memoizedState||(e.flags|=1024),e.memoizedProps=r,e.memoizedState=_),o.props=r,o.state=_,o.context=l,r=u):(typeof o.componentDidUpdate!="function"||a===t.memoizedProps&&f===t.memoizedState||(e.flags|=4),typeof o.getSnapshotBeforeUpdate!="function"||a===t.memoizedProps&&f===t.memoizedState||(e.flags|=1024),r=!1)}return uu(t,e,n,r,s,i)}function uu(t,e,n,r,i,s){Ey(t,e);var o=(e.flags&128)!==0;if(!r&&!o)return i&&Af(e,n,!1),un(t,e,s);r=e.stateNode,F0.current=e;var a=o&&typeof n.getDerivedStateFromError!="function"?null:r.render();return e.flags|=1,t!==null&&o?(e.child=ui(e,t.child,null,s),e.child=ui(e,null,a,s)):Be(t,e,a,s),e.memoizedState=r.state,i&&Af(e,n,!0),e.child}function Cy(t){var e=t.stateNode;e.pendingContext?Rf(t,e.pendingContext,e.pendingContext!==e.context):e.context&&Rf(t,e.context,!1),Id(t,e.containerInfo)}function qf(t,e,n,r,i){return ci(),_d(i),e.flags|=256,Be(t,e,n,r),e.child}var du={dehydrated:null,treeContext:null,retryLane:0};function hu(t){return{baseLanes:t,cachePool:null,transitions:null}}function Iy(t,e,n){var r=e.pendingProps,i=de.current,s=!1,o=(e.flags&128)!==0,a;if((a=o)||(a=t!==null&&t.memoizedState===null?!1:(i&2)!==0),a?(s=!0,e.flags&=-129):(t===null||t.memoizedState!==null)&&(i|=1),se(de,i&1),t===null)return iu(e),t=e.memoizedState,t!==null&&(t=t.dehydrated,t!==null)?(e.mode&1?t.data==="$!"?e.lanes=8:e.lanes=1073741824:e.lanes=1,null):(o=r.children,t=r.fallback,s?(r=e.mode,s=e.child,o={mode:"hidden",children:o},!(r&1)&&s!==null?(s.childLanes=0,s.pendingProps=o):s=dl(o,r,0,null),t=dr(t,r,n,null),s.return=e,t.return=e,s.sibling=t,e.child=s,e.child.memoizedState=hu(n),e.memoizedState=du,t):Ld(e,o));if(i=t.memoizedState,i!==null&&(a=i.dehydrated,a!==null))return U0(t,e,o,r,a,i,n);if(s){s=r.fallback,o=e.mode,i=t.child,a=i.sibling;var l={mode:"hidden",children:r.children};return!(o&1)&&e.child!==i?(r=e.child,r.childLanes=0,r.pendingProps=l,e.deletions=null):(r=Un(i,l),r.subtreeFlags=i.subtreeFlags&14680064),a!==null?s=Un(a,s):(s=dr(s,o,n,null),s.flags|=2),s.return=e,r.return=e,r.sibling=s,e.child=r,r=s,s=e.child,o=t.child.memoizedState,o=o===null?hu(n):{baseLanes:o.baseLanes|n,cachePool:null,transitions:o.transitions},s.memoizedState=o,s.childLanes=t.childLanes&~n,e.memoizedState=du,r}return s=t.child,t=s.sibling,r=Un(s,{mode:"visible",children:r.children}),!(e.mode&1)&&(r.lanes=n),r.return=e,r.sibling=null,t!==null&&(n=e.deletions,n===null?(e.deletions=[t],e.flags|=16):n.push(t)),e.child=r,e.memoizedState=null,r}function Ld(t,e){return e=dl({mode:"visible",children:e},t.mode,0,null),e.return=t,t.child=e}function Po(t,e,n,r){return r!==null&&_d(r),ui(e,t.child,null,n),t=Ld(e,e.pendingProps.children),t.flags|=2,e.memoizedState=null,t}function U0(t,e,n,r,i,s,o){if(n)return e.flags&256?(e.flags&=-257,r=cc(Error(I(422))),Po(t,e,o,r)):e.memoizedState!==null?(e.child=t.child,e.flags|=128,null):(s=r.fallback,i=e.mode,r=dl({mode:"visible",children:r.children},i,0,null),s=dr(s,i,o,null),s.flags|=2,r.return=e,s.return=e,r.sibling=s,e.child=r,e.mode&1&&ui(e,t.child,null,o),e.child.memoizedState=hu(o),e.memoizedState=du,s);if(!(e.mode&1))return Po(t,e,o,null);if(i.data==="$!"){if(r=i.nextSibling&&i.nextSibling.dataset,r)var a=r.dgst;return r=a,s=Error(I(419)),r=cc(s,r,void 0),Po(t,e,o,r)}if(a=(o&t.childLanes)!==0,et||a){if(r=Pe,r!==null){switch(o&-o){case 4:i=2;break;case 16:i=8;break;case 64:case 128:case 256:case 512:case 1024:case 2048:case 4096:case 8192:case 16384:case 32768:case 65536:case 131072:case 262144:case 524288:case 1048576:case 2097152:case 4194304:case 8388608:case 16777216:case 33554432:case 67108864:i=32;break;case 536870912:i=268435456;break;default:i=0}i=i&(r.suspendedLanes|o)?0:i,i!==0&&i!==s.retryLane&&(s.retryLane=i,cn(t,i),Ot(r,t,i,-1))}return Ud(),r=cc(Error(I(421))),Po(t,e,o,r)}return i.data==="$?"?(e.flags|=128,e.child=t.child,e=J0.bind(null,t),i._reactRetry=e,null):(t=s.treeContext,at=Dn(i.nextSibling),lt=e,ce=!0,bt=null,t!==null&&(mt[gt++]=Xt,mt[gt++]=Jt,mt[gt++]=fr,Xt=t.id,Jt=t.overflow,fr=e),e=Ld(e,r.children),e.flags|=4096,e)}function Yf(t,e,n){t.lanes|=e;var r=t.alternate;r!==null&&(r.lanes|=e),su(t.return,e,n)}function uc(t,e,n,r,i){var s=t.memoizedState;s===null?t.memoizedState={isBackwards:e,rendering:null,renderingStartTime:0,last:r,tail:n,tailMode:i}:(s.isBackwards=e,s.rendering=null,s.renderingStartTime=0,s.last=r,s.tail=n,s.tailMode=i)}function Ty(t,e,n){var r=e.pendingProps,i=r.revealOrder,s=r.tail;if(Be(t,e,r.children,n),r=de.current,r&2)r=r&1|2,e.flags|=128;else{if(t!==null&&t.flags&128)e:for(t=e.child;t!==null;){if(t.tag===13)t.memoizedState!==null&&Yf(t,n,e);else if(t.tag===19)Yf(t,n,e);else if(t.child!==null){t.child.return=t,t=t.child;continue}if(t===e)break e;for(;t.sibling===null;){if(t.return===null||t.return===e)break e;t=t.return}t.sibling.return=t.return,t=t.sibling}r&=1}if(se(de,r),!(e.mode&1))e.memoizedState=null;else switch(i){case"forwards":for(n=e.child,i=null;n!==null;)t=n.alternate,t!==null&&wa(t)===null&&(i=n),n=n.sibling;n=i,n===null?(i=e.child,e.child=null):(i=n.sibling,n.sibling=null),uc(e,!1,i,n,s);break;case"backwards":for(n=null,i=e.child,e.child=null;i!==null;){if(t=i.alternate,t!==null&&wa(t)===null){e.child=i;break}t=i.sibling,i.sibling=n,n=i,i=t}uc(e,!0,n,null,s);break;case"together":uc(e,!1,null,null,void 0);break;default:e.memoizedState=null}return e.child}function qo(t,e){!(e.mode&1)&&t!==null&&(t.alternate=null,e.alternate=null,e.flags|=2)}function un(t,e,n){if(t!==null&&(e.dependencies=t.dependencies),mr|=e.lanes,!(n&e.childLanes))return null;if(t!==null&&e.child!==t.child)throw Error(I(153));if(e.child!==null){for(t=e.child,n=Un(t,t.pendingProps),e.child=n,n.return=e;t.sibling!==null;)t=t.sibling,n=n.sibling=Un(t,t.pendingProps),n.return=e;n.sibling=null}return e.child}function z0(t,e,n){switch(e.tag){case 3:Cy(e),ci();break;case 5:Jg(e);break;case 1:rt(e.type)&&pa(e);break;case 4:Id(e,e.stateNode.containerInfo);break;case 10:var r=e.type._context,i=e.memoizedProps.value;se(ya,r._currentValue),r._currentValue=i;break;case 13:if(r=e.memoizedState,r!==null)return r.dehydrated!==null?(se(de,de.current&1),e.flags|=128,null):n&e.child.childLanes?Iy(t,e,n):(se(de,de.current&1),t=un(t,e,n),t!==null?t.sibling:null);se(de,de.current&1);break;case 19:if(r=(n&e.childLanes)!==0,t.flags&128){if(r)return Ty(t,e,n);e.flags|=128}if(i=e.memoizedState,i!==null&&(i.rendering=null,i.tail=null,i.lastEffect=null),se(de,de.current),r)break;return null;case 22:case 23:return e.lanes=0,ky(t,e,n)}return un(t,e,n)}var xy,fu,Ny,by;xy=function(t,e){for(var n=e.child;n!==null;){if(n.tag===5||n.tag===6)t.appendChild(n.stateNode);else if(n.tag!==4&&n.child!==null){n.child.return=n,n=n.child;continue}if(n===e)break;for(;n.sibling===null;){if(n.return===null||n.return===e)return;n=n.return}n.sibling.return=n.return,n=n.sibling}};fu=function(){};Ny=function(t,e,n,r){var i=t.memoizedProps;if(i!==r){t=e.stateNode,or(Bt.current);var s=null;switch(n){case"input":i=Dc(t,i),r=Dc(t,r),s=[];break;case"select":i=fe({},i,{value:void 0}),r=fe({},r,{value:void 0}),s=[];break;case"textarea":i=Fc(t,i),r=Fc(t,r),s=[];break;default:typeof i.onClick!="function"&&typeof r.onClick=="function"&&(t.onclick=ha)}zc(n,r);var o;n=null;for(u in i)if(!r.hasOwnProperty(u)&&i.hasOwnProperty(u)&&i[u]!=null)if(u==="style"){var a=i[u];for(o in a)a.hasOwnProperty(o)&&(n||(n={}),n[o]="")}else u!=="dangerouslySetInnerHTML"&&u!=="children"&&u!=="suppressContentEditableWarning"&&u!=="suppressHydrationWarning"&&u!=="autoFocus"&&(ms.hasOwnProperty(u)?s||(s=[]):(s=s||[]).push(u,null));for(u in r){var l=r[u];if(a=i!=null?i[u]:void 0,r.hasOwnProperty(u)&&l!==a&&(l!=null||a!=null))if(u==="style")if(a){for(o in a)!a.hasOwnProperty(o)||l&&l.hasOwnProperty(o)||(n||(n={}),n[o]="");for(o in l)l.hasOwnProperty(o)&&a[o]!==l[o]&&(n||(n={}),n[o]=l[o])}else n||(s||(s=[]),s.push(u,n)),n=l;else u==="dangerouslySetInnerHTML"?(l=l?l.__html:void 0,a=a?a.__html:void 0,l!=null&&a!==l&&(s=s||[]).push(u,l)):u==="children"?typeof l!="string"&&typeof l!="number"||(s=s||[]).push(u,""+l):u!=="suppressContentEditableWarning"&&u!=="suppressHydrationWarning"&&(ms.hasOwnProperty(u)?(l!=null&&u==="onScroll"&&ae("scroll",t),s||a===l||(s=[])):(s=s||[]).push(u,l))}n&&(s=s||[]).push("style",n);var u=s;(e.updateQueue=u)&&(e.flags|=4)}};by=function(t,e,n,r){n!==r&&(e.flags|=4)};function zi(t,e){if(!ce)switch(t.tailMode){case"hidden":e=t.tail;for(var n=null;e!==null;)e.alternate!==null&&(n=e),e=e.sibling;n===null?t.tail=null:n.sibling=null;break;case"collapsed":n=t.tail;for(var r=null;n!==null;)n.alternate!==null&&(r=n),n=n.sibling;r===null?e||t.tail===null?t.tail=null:t.tail.sibling=null:r.sibling=null}}function Ue(t){var e=t.alternate!==null&&t.alternate.child===t.child,n=0,r=0;if(e)for(var i=t.child;i!==null;)n|=i.lanes|i.childLanes,r|=i.subtreeFlags&14680064,r|=i.flags&14680064,i.return=t,i=i.sibling;else for(i=t.child;i!==null;)n|=i.lanes|i.childLanes,r|=i.subtreeFlags,r|=i.flags,i.return=t,i=i.sibling;return t.subtreeFlags|=r,t.childLanes=n,e}function W0(t,e,n){var r=e.pendingProps;switch(vd(e),e.tag){case 2:case 16:case 15:case 0:case 11:case 7:case 8:case 12:case 9:case 14:return Ue(e),null;case 1:return rt(e.type)&&fa(),Ue(e),null;case 3:return r=e.stateNode,di(),le(nt),le(We),xd(),r.pendingContext&&(r.context=r.pendingContext,r.pendingContext=null),(t===null||t.child===null)&&(No(e)?e.flags|=4:t===null||t.memoizedState.isDehydrated&&!(e.flags&256)||(e.flags|=1024,bt!==null&&(Su(bt),bt=null))),fu(t,e),Ue(e),null;case 5:Td(e);var i=or(xs.current);if(n=e.type,t!==null&&e.stateNode!=null)Ny(t,e,n,r,i),t.ref!==e.ref&&(e.flags|=512,e.flags|=2097152);else{if(!r){if(e.stateNode===null)throw Error(I(166));return Ue(e),null}if(t=or(Bt.current),No(e)){r=e.stateNode,n=e.type;var s=e.memoizedProps;switch(r[Wt]=e,r[Is]=s,t=(e.mode&1)!==0,n){case"dialog":ae("cancel",r),ae("close",r);break;case"iframe":case"object":case"embed":ae("load",r);break;case"video":case"audio":for(i=0;i<Yi.length;i++)ae(Yi[i],r);break;case"source":ae("error",r);break;case"img":case"image":case"link":ae("error",r),ae("load",r);break;case"details":ae("toggle",r);break;case"input":rf(r,s),ae("invalid",r);break;case"select":r._wrapperState={wasMultiple:!!s.multiple},ae("invalid",r);break;case"textarea":of(r,s),ae("invalid",r)}zc(n,s),i=null;for(var o in s)if(s.hasOwnProperty(o)){var a=s[o];o==="children"?typeof a=="string"?r.textContent!==a&&(s.suppressHydrationWarning!==!0&&xo(r.textContent,a,t),i=["children",a]):typeof a=="number"&&r.textContent!==""+a&&(s.suppressHydrationWarning!==!0&&xo(r.textContent,a,t),i=["children",""+a]):ms.hasOwnProperty(o)&&a!=null&&o==="onScroll"&&ae("scroll",r)}switch(n){case"input":_o(r),sf(r,s,!0);break;case"textarea":_o(r),af(r);break;case"select":case"option":break;default:typeof s.onClick=="function"&&(r.onclick=ha)}r=i,e.updateQueue=r,r!==null&&(e.flags|=4)}else{o=i.nodeType===9?i:i.ownerDocument,t==="http://www.w3.org/1999/xhtml"&&(t=rg(n)),t==="http://www.w3.org/1999/xhtml"?n==="script"?(t=o.createElement("div"),t.innerHTML="<script><\/script>",t=t.removeChild(t.firstChild)):typeof r.is=="string"?t=o.createElement(n,{is:r.is}):(t=o.createElement(n),n==="select"&&(o=t,r.multiple?o.multiple=!0:r.size&&(o.size=r.size))):t=o.createElementNS(t,n),t[Wt]=e,t[Is]=r,xy(t,e,!1,!1),e.stateNode=t;e:{switch(o=Wc(n,r),n){case"dialog":ae("cancel",t),ae("close",t),i=r;break;case"iframe":case"object":case"embed":ae("load",t),i=r;break;case"video":case"audio":for(i=0;i<Yi.length;i++)ae(Yi[i],t);i=r;break;case"source":ae("error",t),i=r;break;case"img":case"image":case"link":ae("error",t),ae("load",t),i=r;break;case"details":ae("toggle",t),i=r;break;case"input":rf(t,r),i=Dc(t,r),ae("invalid",t);break;case"option":i=r;break;case"select":t._wrapperState={wasMultiple:!!r.multiple},i=fe({},r,{value:void 0}),ae("invalid",t);break;case"textarea":of(t,r),i=Fc(t,r),ae("invalid",t);break;default:i=r}zc(n,i),a=i;for(s in a)if(a.hasOwnProperty(s)){var l=a[s];s==="style"?og(t,l):s==="dangerouslySetInnerHTML"?(l=l?l.__html:void 0,l!=null&&ig(t,l)):s==="children"?typeof l=="string"?(n!=="textarea"||l!=="")&&gs(t,l):typeof l=="number"&&gs(t,""+l):s!=="suppressContentEditableWarning"&&s!=="suppressHydrationWarning"&&s!=="autoFocus"&&(ms.hasOwnProperty(s)?l!=null&&s==="onScroll"&&ae("scroll",t):l!=null&&rd(t,s,l,o))}switch(n){case"input":_o(t),sf(t,r,!1);break;case"textarea":_o(t),af(t);break;case"option":r.value!=null&&t.setAttribute("value",""+$n(r.value));break;case"select":t.multiple=!!r.multiple,s=r.value,s!=null?Yr(t,!!r.multiple,s,!1):r.defaultValue!=null&&Yr(t,!!r.multiple,r.defaultValue,!0);break;default:typeof i.onClick=="function"&&(t.onclick=ha)}switch(n){case"button":case"input":case"select":case"textarea":r=!!r.autoFocus;break e;case"img":r=!0;break e;default:r=!1}}r&&(e.flags|=4)}e.ref!==null&&(e.flags|=512,e.flags|=2097152)}return Ue(e),null;case 6:if(t&&e.stateNode!=null)by(t,e,t.memoizedProps,r);else{if(typeof r!="string"&&e.stateNode===null)throw Error(I(166));if(n=or(xs.current),or(Bt.current),No(e)){if(r=e.stateNode,n=e.memoizedProps,r[Wt]=e,(s=r.nodeValue!==n)&&(t=lt,t!==null))switch(t.tag){case 3:xo(r.nodeValue,n,(t.mode&1)!==0);break;case 5:t.memoizedProps.suppressHydrationWarning!==!0&&xo(r.nodeValue,n,(t.mode&1)!==0)}s&&(e.flags|=4)}else r=(n.nodeType===9?n:n.ownerDocument).createTextNode(r),r[Wt]=e,e.stateNode=r}return Ue(e),null;case 13:if(le(de),r=e.memoizedState,t===null||t.memoizedState!==null&&t.memoizedState.dehydrated!==null){if(ce&&at!==null&&e.mode&1&&!(e.flags&128))Kg(),ci(),e.flags|=98560,s=!1;else if(s=No(e),r!==null&&r.dehydrated!==null){if(t===null){if(!s)throw Error(I(318));if(s=e.memoizedState,s=s!==null?s.dehydrated:null,!s)throw Error(I(317));s[Wt]=e}else ci(),!(e.flags&128)&&(e.memoizedState=null),e.flags|=4;Ue(e),s=!1}else bt!==null&&(Su(bt),bt=null),s=!0;if(!s)return e.flags&65536?e:null}return e.flags&128?(e.lanes=n,e):(r=r!==null,r!==(t!==null&&t.memoizedState!==null)&&r&&(e.child.flags|=8192,e.mode&1&&(t===null||de.current&1?Te===0&&(Te=3):Ud())),e.updateQueue!==null&&(e.flags|=4),Ue(e),null);case 4:return di(),fu(t,e),t===null&&Es(e.stateNode.containerInfo),Ue(e),null;case 10:return kd(e.type._context),Ue(e),null;case 17:return rt(e.type)&&fa(),Ue(e),null;case 19:if(le(de),s=e.memoizedState,s===null)return Ue(e),null;if(r=(e.flags&128)!==0,o=s.rendering,o===null)if(r)zi(s,!1);else{if(Te!==0||t!==null&&t.flags&128)for(t=e.child;t!==null;){if(o=wa(t),o!==null){for(e.flags|=128,zi(s,!1),r=o.updateQueue,r!==null&&(e.updateQueue=r,e.flags|=4),e.subtreeFlags=0,r=n,n=e.child;n!==null;)s=n,t=r,s.flags&=14680066,o=s.alternate,o===null?(s.childLanes=0,s.lanes=t,s.child=null,s.subtreeFlags=0,s.memoizedProps=null,s.memoizedState=null,s.updateQueue=null,s.dependencies=null,s.stateNode=null):(s.childLanes=o.childLanes,s.lanes=o.lanes,s.child=o.child,s.subtreeFlags=0,s.deletions=null,s.memoizedProps=o.memoizedProps,s.memoizedState=o.memoizedState,s.updateQueue=o.updateQueue,s.type=o.type,t=o.dependencies,s.dependencies=t===null?null:{lanes:t.lanes,firstContext:t.firstContext}),n=n.sibling;return se(de,de.current&1|2),e.child}t=t.sibling}s.tail!==null&&ye()>fi&&(e.flags|=128,r=!0,zi(s,!1),e.lanes=4194304)}else{if(!r)if(t=wa(o),t!==null){if(e.flags|=128,r=!0,n=t.updateQueue,n!==null&&(e.updateQueue=n,e.flags|=4),zi(s,!0),s.tail===null&&s.tailMode==="hidden"&&!o.alternate&&!ce)return Ue(e),null}else 2*ye()-s.renderingStartTime>fi&&n!==1073741824&&(e.flags|=128,r=!0,zi(s,!1),e.lanes=4194304);s.isBackwards?(o.sibling=e.child,e.child=o):(n=s.last,n!==null?n.sibling=o:e.child=o,s.last=o)}return s.tail!==null?(e=s.tail,s.rendering=e,s.tail=e.sibling,s.renderingStartTime=ye(),e.sibling=null,n=de.current,se(de,r?n&1|2:n&1),e):(Ue(e),null);case 22:case 23:return Fd(),r=e.memoizedState!==null,t!==null&&t.memoizedState!==null!==r&&(e.flags|=8192),r&&e.mode&1?ot&1073741824&&(Ue(e),e.subtreeFlags&6&&(e.flags|=8192)):Ue(e),null;case 24:return null;case 25:return null}throw Error(I(156,e.tag))}function V0(t,e){switch(vd(e),e.tag){case 1:return rt(e.type)&&fa(),t=e.flags,t&65536?(e.flags=t&-65537|128,e):null;case 3:return di(),le(nt),le(We),xd(),t=e.flags,t&65536&&!(t&128)?(e.flags=t&-65537|128,e):null;case 5:return Td(e),null;case 13:if(le(de),t=e.memoizedState,t!==null&&t.dehydrated!==null){if(e.alternate===null)throw Error(I(340));ci()}return t=e.flags,t&65536?(e.flags=t&-65537|128,e):null;case 19:return le(de),null;case 4:return di(),null;case 10:return kd(e.type._context),null;case 22:case 23:return Fd(),null;case 24:return null;default:return null}}var Ro=!1,ze=!1,B0=typeof WeakSet=="function"?WeakSet:Set,L=null;function Gr(t,e){var n=t.ref;if(n!==null)if(typeof n=="function")try{n(null)}catch(r){pe(t,e,r)}else n.current=null}function pu(t,e,n){try{n()}catch(r){pe(t,e,r)}}var Qf=!1;function H0(t,e){if(Xc=ca,t=Og(),gd(t)){if("selectionStart"in t)var n={start:t.selectionStart,end:t.selectionEnd};else e:{n=(n=t.ownerDocument)&&n.defaultView||window;var r=n.getSelection&&n.getSelection();if(r&&r.rangeCount!==0){n=r.anchorNode;var i=r.anchorOffset,s=r.focusNode;r=r.focusOffset;try{n.nodeType,s.nodeType}catch{n=null;break e}var o=0,a=-1,l=-1,u=0,d=0,h=t,f=null;t:for(;;){for(var y;h!==n||i!==0&&h.nodeType!==3||(a=o+i),h!==s||r!==0&&h.nodeType!==3||(l=o+r),h.nodeType===3&&(o+=h.nodeValue.length),(y=h.firstChild)!==null;)f=h,h=y;for(;;){if(h===t)break t;if(f===n&&++u===i&&(a=o),f===s&&++d===r&&(l=o),(y=h.nextSibling)!==null)break;h=f,f=h.parentNode}h=y}n=a===-1||l===-1?null:{start:a,end:l}}else n=null}n=n||{start:0,end:0}}else n=null;for(Jc={focusedElem:t,selectionRange:n},ca=!1,L=e;L!==null;)if(e=L,t=e.child,(e.subtreeFlags&1028)!==0&&t!==null)t.return=e,L=t;else for(;L!==null;){e=L;try{var _=e.alternate;if(e.flags&1024)switch(e.tag){case 0:case 11:case 15:break;case 1:if(_!==null){var v=_.memoizedProps,k=_.memoizedState,m=e.stateNode,p=m.getSnapshotBeforeUpdate(e.elementType===e.type?v:Tt(e.type,v),k);m.__reactInternalSnapshotBeforeUpdate=p}break;case 3:var g=e.stateNode.containerInfo;g.nodeType===1?g.textContent="":g.nodeType===9&&g.documentElement&&g.removeChild(g.documentElement);break;case 5:case 6:case 4:case 17:break;default:throw Error(I(163))}}catch(S){pe(e,e.return,S)}if(t=e.sibling,t!==null){t.return=e.return,L=t;break}L=e.return}return _=Qf,Qf=!1,_}function is(t,e,n){var r=e.updateQueue;if(r=r!==null?r.lastEffect:null,r!==null){var i=r=r.next;do{if((i.tag&t)===t){var s=i.destroy;i.destroy=void 0,s!==void 0&&pu(e,n,s)}i=i.next}while(i!==r)}}function cl(t,e){if(e=e.updateQueue,e=e!==null?e.lastEffect:null,e!==null){var n=e=e.next;do{if((n.tag&t)===t){var r=n.create;n.destroy=r()}n=n.next}while(n!==e)}}function mu(t){var e=t.ref;if(e!==null){var n=t.stateNode;switch(t.tag){case 5:t=n;break;default:t=n}typeof e=="function"?e(t):e.current=t}}function Py(t){var e=t.alternate;e!==null&&(t.alternate=null,Py(e)),t.child=null,t.deletions=null,t.sibling=null,t.tag===5&&(e=t.stateNode,e!==null&&(delete e[Wt],delete e[Is],delete e[tu],delete e[T0],delete e[x0])),t.stateNode=null,t.return=null,t.dependencies=null,t.memoizedProps=null,t.memoizedState=null,t.pendingProps=null,t.stateNode=null,t.updateQueue=null}function Ry(t){return t.tag===5||t.tag===3||t.tag===4}function Xf(t){e:for(;;){for(;t.sibling===null;){if(t.return===null||Ry(t.return))return null;t=t.return}for(t.sibling.return=t.return,t=t.sibling;t.tag!==5&&t.tag!==6&&t.tag!==18;){if(t.flags&2||t.child===null||t.tag===4)continue e;t.child.return=t,t=t.child}if(!(t.flags&2))return t.stateNode}}function gu(t,e,n){var r=t.tag;if(r===5||r===6)t=t.stateNode,e?n.nodeType===8?n.parentNode.insertBefore(t,e):n.insertBefore(t,e):(n.nodeType===8?(e=n.parentNode,e.insertBefore(t,n)):(e=n,e.appendChild(t)),n=n._reactRootContainer,n!=null||e.onclick!==null||(e.onclick=ha));else if(r!==4&&(t=t.child,t!==null))for(gu(t,e,n),t=t.sibling;t!==null;)gu(t,e,n),t=t.sibling}function yu(t,e,n){var r=t.tag;if(r===5||r===6)t=t.stateNode,e?n.insertBefore(t,e):n.appendChild(t);else if(r!==4&&(t=t.child,t!==null))for(yu(t,e,n),t=t.sibling;t!==null;)yu(t,e,n),t=t.sibling}var Re=null,Nt=!1;function wn(t,e,n){for(n=n.child;n!==null;)Ay(t,e,n),n=n.sibling}function Ay(t,e,n){if(Vt&&typeof Vt.onCommitFiberUnmount=="function")try{Vt.onCommitFiberUnmount(tl,n)}catch{}switch(n.tag){case 5:ze||Gr(n,e);case 6:var r=Re,i=Nt;Re=null,wn(t,e,n),Re=r,Nt=i,Re!==null&&(Nt?(t=Re,n=n.stateNode,t.nodeType===8?t.parentNode.removeChild(n):t.removeChild(n)):Re.removeChild(n.stateNode));break;case 18:Re!==null&&(Nt?(t=Re,n=n.stateNode,t.nodeType===8?rc(t.parentNode,n):t.nodeType===1&&rc(t,n),ws(t)):rc(Re,n.stateNode));break;case 4:r=Re,i=Nt,Re=n.stateNode.containerInfo,Nt=!0,wn(t,e,n),Re=r,Nt=i;break;case 0:case 11:case 14:case 15:if(!ze&&(r=n.updateQueue,r!==null&&(r=r.lastEffect,r!==null))){i=r=r.next;do{var s=i,o=s.destroy;s=s.tag,o!==void 0&&(s&2||s&4)&&pu(n,e,o),i=i.next}while(i!==r)}wn(t,e,n);break;case 1:if(!ze&&(Gr(n,e),r=n.stateNode,typeof r.componentWillUnmount=="function"))try{r.props=n.memoizedProps,r.state=n.memoizedState,r.componentWillUnmount()}catch(a){pe(n,e,a)}wn(t,e,n);break;case 21:wn(t,e,n);break;case 22:n.mode&1?(ze=(r=ze)||n.memoizedState!==null,wn(t,e,n),ze=r):wn(t,e,n);break;default:wn(t,e,n)}}function Jf(t){var e=t.updateQueue;if(e!==null){t.updateQueue=null;var n=t.stateNode;n===null&&(n=t.stateNode=new B0),e.forEach(function(r){var i=Z0.bind(null,t,r);n.has(r)||(n.add(r),r.then(i,i))})}}function It(t,e){var n=e.deletions;if(n!==null)for(var r=0;r<n.length;r++){var i=n[r];try{var s=t,o=e,a=o;e:for(;a!==null;){switch(a.tag){case 5:Re=a.stateNode,Nt=!1;break e;case 3:Re=a.stateNode.containerInfo,Nt=!0;break e;case 4:Re=a.stateNode.containerInfo,Nt=!0;break e}a=a.return}if(Re===null)throw Error(I(160));Ay(s,o,i),Re=null,Nt=!1;var l=i.alternate;l!==null&&(l.return=null),i.return=null}catch(u){pe(i,e,u)}}if(e.subtreeFlags&12854)for(e=e.child;e!==null;)Ly(e,t),e=e.sibling}function Ly(t,e){var n=t.alternate,r=t.flags;switch(t.tag){case 0:case 11:case 14:case 15:if(It(e,t),Ut(t),r&4){try{is(3,t,t.return),cl(3,t)}catch(v){pe(t,t.return,v)}try{is(5,t,t.return)}catch(v){pe(t,t.return,v)}}break;case 1:It(e,t),Ut(t),r&512&&n!==null&&Gr(n,n.return);break;case 5:if(It(e,t),Ut(t),r&512&&n!==null&&Gr(n,n.return),t.flags&32){var i=t.stateNode;try{gs(i,"")}catch(v){pe(t,t.return,v)}}if(r&4&&(i=t.stateNode,i!=null)){var s=t.memoizedProps,o=n!==null?n.memoizedProps:s,a=t.type,l=t.updateQueue;if(t.updateQueue=null,l!==null)try{a==="input"&&s.type==="radio"&&s.name!=null&&tg(i,s),Wc(a,o);var u=Wc(a,s);for(o=0;o<l.length;o+=2){var d=l[o],h=l[o+1];d==="style"?og(i,h):d==="dangerouslySetInnerHTML"?ig(i,h):d==="children"?gs(i,h):rd(i,d,h,u)}switch(a){case"input":Mc(i,s);break;case"textarea":ng(i,s);break;case"select":var f=i._wrapperState.wasMultiple;i._wrapperState.wasMultiple=!!s.multiple;var y=s.value;y!=null?Yr(i,!!s.multiple,y,!1):f!==!!s.multiple&&(s.defaultValue!=null?Yr(i,!!s.multiple,s.defaultValue,!0):Yr(i,!!s.multiple,s.multiple?[]:"",!1))}i[Is]=s}catch(v){pe(t,t.return,v)}}break;case 6:if(It(e,t),Ut(t),r&4){if(t.stateNode===null)throw Error(I(162));i=t.stateNode,s=t.memoizedProps;try{i.nodeValue=s}catch(v){pe(t,t.return,v)}}break;case 3:if(It(e,t),Ut(t),r&4&&n!==null&&n.memoizedState.isDehydrated)try{ws(e.containerInfo)}catch(v){pe(t,t.return,v)}break;case 4:It(e,t),Ut(t);break;case 13:It(e,t),Ut(t),i=t.child,i.flags&8192&&(s=i.memoizedState!==null,i.stateNode.isHidden=s,!s||i.alternate!==null&&i.alternate.memoizedState!==null||(Md=ye())),r&4&&Jf(t);break;case 22:if(d=n!==null&&n.memoizedState!==null,t.mode&1?(ze=(u=ze)||d,It(e,t),ze=u):It(e,t),Ut(t),r&8192){if(u=t.memoizedState!==null,(t.stateNode.isHidden=u)&&!d&&t.mode&1)for(L=t,d=t.child;d!==null;){for(h=L=d;L!==null;){switch(f=L,y=f.child,f.tag){case 0:case 11:case 14:case 15:is(4,f,f.return);break;case 1:Gr(f,f.return);var _=f.stateNode;if(typeof _.componentWillUnmount=="function"){r=f,n=f.return;try{e=r,_.props=e.memoizedProps,_.state=e.memoizedState,_.componentWillUnmount()}catch(v){pe(r,n,v)}}break;case 5:Gr(f,f.return);break;case 22:if(f.memoizedState!==null){ep(h);continue}}y!==null?(y.return=f,L=y):ep(h)}d=d.sibling}e:for(d=null,h=t;;){if(h.tag===5){if(d===null){d=h;try{i=h.stateNode,u?(s=i.style,typeof s.setProperty=="function"?s.setProperty("display","none","important"):s.display="none"):(a=h.stateNode,l=h.memoizedProps.style,o=l!=null&&l.hasOwnProperty("display")?l.display:null,a.style.display=sg("display",o))}catch(v){pe(t,t.return,v)}}}else if(h.tag===6){if(d===null)try{h.stateNode.nodeValue=u?"":h.memoizedProps}catch(v){pe(t,t.return,v)}}else if((h.tag!==22&&h.tag!==23||h.memoizedState===null||h===t)&&h.child!==null){h.child.return=h,h=h.child;continue}if(h===t)break e;for(;h.sibling===null;){if(h.return===null||h.return===t)break e;d===h&&(d=null),h=h.return}d===h&&(d=null),h.sibling.return=h.return,h=h.sibling}}break;case 19:It(e,t),Ut(t),r&4&&Jf(t);break;case 21:break;default:It(e,t),Ut(t)}}function Ut(t){var e=t.flags;if(e&2){try{e:{for(var n=t.return;n!==null;){if(Ry(n)){var r=n;break e}n=n.return}throw Error(I(160))}switch(r.tag){case 5:var i=r.stateNode;r.flags&32&&(gs(i,""),r.flags&=-33);var s=Xf(t);yu(t,s,i);break;case 3:case 4:var o=r.stateNode.containerInfo,a=Xf(t);gu(t,a,o);break;default:throw Error(I(161))}}catch(l){pe(t,t.return,l)}t.flags&=-3}e&4096&&(t.flags&=-4097)}function $0(t,e,n){L=t,Oy(t)}function Oy(t,e,n){for(var r=(t.mode&1)!==0;L!==null;){var i=L,s=i.child;if(i.tag===22&&r){var o=i.memoizedState!==null||Ro;if(!o){var a=i.alternate,l=a!==null&&a.memoizedState!==null||ze;a=Ro;var u=ze;if(Ro=o,(ze=l)&&!u)for(L=i;L!==null;)o=L,l=o.child,o.tag===22&&o.memoizedState!==null?tp(i):l!==null?(l.return=o,L=l):tp(i);for(;s!==null;)L=s,Oy(s),s=s.sibling;L=i,Ro=a,ze=u}Zf(t)}else i.subtreeFlags&8772&&s!==null?(s.return=i,L=s):Zf(t)}}function Zf(t){for(;L!==null;){var e=L;if(e.flags&8772){var n=e.alternate;try{if(e.flags&8772)switch(e.tag){case 0:case 11:case 15:ze||cl(5,e);break;case 1:var r=e.stateNode;if(e.flags&4&&!ze)if(n===null)r.componentDidMount();else{var i=e.elementType===e.type?n.memoizedProps:Tt(e.type,n.memoizedProps);r.componentDidUpdate(i,n.memoizedState,r.__reactInternalSnapshotBeforeUpdate)}var s=e.updateQueue;s!==null&&jf(e,s,r);break;case 3:var o=e.updateQueue;if(o!==null){if(n=null,e.child!==null)switch(e.child.tag){case 5:n=e.child.stateNode;break;case 1:n=e.child.stateNode}jf(e,o,n)}break;case 5:var a=e.stateNode;if(n===null&&e.flags&4){n=a;var l=e.memoizedProps;switch(e.type){case"button":case"input":case"select":case"textarea":l.autoFocus&&n.focus();break;case"img":l.src&&(n.src=l.src)}}break;case 6:break;case 4:break;case 12:break;case 13:if(e.memoizedState===null){var u=e.alternate;if(u!==null){var d=u.memoizedState;if(d!==null){var h=d.dehydrated;h!==null&&ws(h)}}}break;case 19:case 17:case 21:case 22:case 23:case 25:break;default:throw Error(I(163))}ze||e.flags&512&&mu(e)}catch(f){pe(e,e.return,f)}}if(e===t){L=null;break}if(n=e.sibling,n!==null){n.return=e.return,L=n;break}L=e.return}}function ep(t){for(;L!==null;){var e=L;if(e===t){L=null;break}var n=e.sibling;if(n!==null){n.return=e.return,L=n;break}L=e.return}}function tp(t){for(;L!==null;){var e=L;try{switch(e.tag){case 0:case 11:case 15:var n=e.return;try{cl(4,e)}catch(l){pe(e,n,l)}break;case 1:var r=e.stateNode;if(typeof r.componentDidMount=="function"){var i=e.return;try{r.componentDidMount()}catch(l){pe(e,i,l)}}var s=e.return;try{mu(e)}catch(l){pe(e,s,l)}break;case 5:var o=e.return;try{mu(e)}catch(l){pe(e,o,l)}}}catch(l){pe(e,e.return,l)}if(e===t){L=null;break}var a=e.sibling;if(a!==null){a.return=e.return,L=a;break}L=e.return}}var G0=Math.ceil,Ea=pn.ReactCurrentDispatcher,Od=pn.ReactCurrentOwner,_t=pn.ReactCurrentBatchConfig,Q=0,Pe=null,we=null,Oe=0,ot=0,Kr=Jn(0),Te=0,Rs=null,mr=0,ul=0,Dd=0,ss=null,Ze=null,Md=0,fi=1/0,qt=null,Ca=!1,vu=null,jn=null,Ao=!1,Pn=null,Ia=0,os=0,_u=null,Yo=-1,Qo=0;function $e(){return Q&6?ye():Yo!==-1?Yo:Yo=ye()}function Fn(t){return t.mode&1?Q&2&&Oe!==0?Oe&-Oe:b0.transition!==null?(Qo===0&&(Qo=vg()),Qo):(t=Z,t!==0||(t=window.event,t=t===void 0?16:Ig(t.type)),t):1}function Ot(t,e,n,r){if(50<os)throw os=0,_u=null,Error(I(185));Qs(t,n,r),(!(Q&2)||t!==Pe)&&(t===Pe&&(!(Q&2)&&(ul|=n),Te===4&&In(t,Oe)),it(t,r),n===1&&Q===0&&!(e.mode&1)&&(fi=ye()+500,ol&&Zn()))}function it(t,e){var n=t.callbackNode;bS(t,e);var r=la(t,t===Pe?Oe:0);if(r===0)n!==null&&uf(n),t.callbackNode=null,t.callbackPriority=0;else if(e=r&-r,t.callbackPriority!==e){if(n!=null&&uf(n),e===1)t.tag===0?N0(np.bind(null,t)):Hg(np.bind(null,t)),C0(function(){!(Q&6)&&Zn()}),n=null;else{switch(_g(r)){case 1:n=ld;break;case 4:n=gg;break;case 16:n=aa;break;case 536870912:n=yg;break;default:n=aa}n=Vy(n,Dy.bind(null,t))}t.callbackPriority=e,t.callbackNode=n}}function Dy(t,e){if(Yo=-1,Qo=0,Q&6)throw Error(I(327));var n=t.callbackNode;if(ei()&&t.callbackNode!==n)return null;var r=la(t,t===Pe?Oe:0);if(r===0)return null;if(r&30||r&t.expiredLanes||e)e=Ta(t,r);else{e=r;var i=Q;Q|=2;var s=jy();(Pe!==t||Oe!==e)&&(qt=null,fi=ye()+500,ur(t,e));do try{Y0();break}catch(a){My(t,a)}while(!0);Sd(),Ea.current=s,Q=i,we!==null?e=0:(Pe=null,Oe=0,e=Te)}if(e!==0){if(e===2&&(i=Gc(t),i!==0&&(r=i,e=wu(t,i))),e===1)throw n=Rs,ur(t,0),In(t,r),it(t,ye()),n;if(e===6)In(t,r);else{if(i=t.current.alternate,!(r&30)&&!K0(i)&&(e=Ta(t,r),e===2&&(s=Gc(t),s!==0&&(r=s,e=wu(t,s))),e===1))throw n=Rs,ur(t,0),In(t,r),it(t,ye()),n;switch(t.finishedWork=i,t.finishedLanes=r,e){case 0:case 1:throw Error(I(345));case 2:tr(t,Ze,qt);break;case 3:if(In(t,r),(r&130023424)===r&&(e=Md+500-ye(),10<e)){if(la(t,0)!==0)break;if(i=t.suspendedLanes,(i&r)!==r){$e(),t.pingedLanes|=t.suspendedLanes&i;break}t.timeoutHandle=eu(tr.bind(null,t,Ze,qt),e);break}tr(t,Ze,qt);break;case 4:if(In(t,r),(r&4194240)===r)break;for(e=t.eventTimes,i=-1;0<r;){var o=31-Lt(r);s=1<<o,o=e[o],o>i&&(i=o),r&=~s}if(r=i,r=ye()-r,r=(120>r?120:480>r?480:1080>r?1080:1920>r?1920:3e3>r?3e3:4320>r?4320:1960*G0(r/1960))-r,10<r){t.timeoutHandle=eu(tr.bind(null,t,Ze,qt),r);break}tr(t,Ze,qt);break;case 5:tr(t,Ze,qt);break;default:throw Error(I(329))}}}return it(t,ye()),t.callbackNode===n?Dy.bind(null,t):null}function wu(t,e){var n=ss;return t.current.memoizedState.isDehydrated&&(ur(t,e).flags|=256),t=Ta(t,e),t!==2&&(e=Ze,Ze=n,e!==null&&Su(e)),t}function Su(t){Ze===null?Ze=t:Ze.push.apply(Ze,t)}function K0(t){for(var e=t;;){if(e.flags&16384){var n=e.updateQueue;if(n!==null&&(n=n.stores,n!==null))for(var r=0;r<n.length;r++){var i=n[r],s=i.getSnapshot;i=i.value;try{if(!jt(s(),i))return!1}catch{return!1}}}if(n=e.child,e.subtreeFlags&16384&&n!==null)n.return=e,e=n;else{if(e===t)break;for(;e.sibling===null;){if(e.return===null||e.return===t)return!0;e=e.return}e.sibling.return=e.return,e=e.sibling}}return!0}function In(t,e){for(e&=~Dd,e&=~ul,t.suspendedLanes|=e,t.pingedLanes&=~e,t=t.expirationTimes;0<e;){var n=31-Lt(e),r=1<<n;t[n]=-1,e&=~r}}function np(t){if(Q&6)throw Error(I(327));ei();var e=la(t,0);if(!(e&1))return it(t,ye()),null;var n=Ta(t,e);if(t.tag!==0&&n===2){var r=Gc(t);r!==0&&(e=r,n=wu(t,r))}if(n===1)throw n=Rs,ur(t,0),In(t,e),it(t,ye()),n;if(n===6)throw Error(I(345));return t.finishedWork=t.current.alternate,t.finishedLanes=e,tr(t,Ze,qt),it(t,ye()),null}function jd(t,e){var n=Q;Q|=1;try{return t(e)}finally{Q=n,Q===0&&(fi=ye()+500,ol&&Zn())}}function gr(t){Pn!==null&&Pn.tag===0&&!(Q&6)&&ei();var e=Q;Q|=1;var n=_t.transition,r=Z;try{if(_t.transition=null,Z=1,t)return t()}finally{Z=r,_t.transition=n,Q=e,!(Q&6)&&Zn()}}function Fd(){ot=Kr.current,le(Kr)}function ur(t,e){t.finishedWork=null,t.finishedLanes=0;var n=t.timeoutHandle;if(n!==-1&&(t.timeoutHandle=-1,E0(n)),we!==null)for(n=we.return;n!==null;){var r=n;switch(vd(r),r.tag){case 1:r=r.type.childContextTypes,r!=null&&fa();break;case 3:di(),le(nt),le(We),xd();break;case 5:Td(r);break;case 4:di();break;case 13:le(de);break;case 19:le(de);break;case 10:kd(r.type._context);break;case 22:case 23:Fd()}n=n.return}if(Pe=t,we=t=Un(t.current,null),Oe=ot=e,Te=0,Rs=null,Dd=ul=mr=0,Ze=ss=null,sr!==null){for(e=0;e<sr.length;e++)if(n=sr[e],r=n.interleaved,r!==null){n.interleaved=null;var i=r.next,s=n.pending;if(s!==null){var o=s.next;s.next=i,r.next=o}n.pending=r}sr=null}return t}function My(t,e){do{var n=we;try{if(Sd(),Go.current=ka,Sa){for(var r=he.memoizedState;r!==null;){var i=r.queue;i!==null&&(i.pending=null),r=r.next}Sa=!1}if(pr=0,Ne=Ee=he=null,rs=!1,Ns=0,Od.current=null,n===null||n.return===null){Te=1,Rs=e,we=null;break}e:{var s=t,o=n.return,a=n,l=e;if(e=Oe,a.flags|=32768,l!==null&&typeof l=="object"&&typeof l.then=="function"){var u=l,d=a,h=d.tag;if(!(d.mode&1)&&(h===0||h===11||h===15)){var f=d.alternate;f?(d.updateQueue=f.updateQueue,d.memoizedState=f.memoizedState,d.lanes=f.lanes):(d.updateQueue=null,d.memoizedState=null)}var y=Bf(o);if(y!==null){y.flags&=-257,Hf(y,o,a,s,e),y.mode&1&&Vf(s,u,e),e=y,l=u;var _=e.updateQueue;if(_===null){var v=new Set;v.add(l),e.updateQueue=v}else _.add(l);break e}else{if(!(e&1)){Vf(s,u,e),Ud();break e}l=Error(I(426))}}else if(ce&&a.mode&1){var k=Bf(o);if(k!==null){!(k.flags&65536)&&(k.flags|=256),Hf(k,o,a,s,e),_d(hi(l,a));break e}}s=l=hi(l,a),Te!==4&&(Te=2),ss===null?ss=[s]:ss.push(s),s=o;do{switch(s.tag){case 3:s.flags|=65536,e&=-e,s.lanes|=e;var m=_y(s,l,e);Mf(s,m);break e;case 1:a=l;var p=s.type,g=s.stateNode;if(!(s.flags&128)&&(typeof p.getDerivedStateFromError=="function"||g!==null&&typeof g.componentDidCatch=="function"&&(jn===null||!jn.has(g)))){s.flags|=65536,e&=-e,s.lanes|=e;var S=wy(s,a,e);Mf(s,S);break e}}s=s.return}while(s!==null)}Uy(n)}catch(x){e=x,we===n&&n!==null&&(we=n=n.return);continue}break}while(!0)}function jy(){var t=Ea.current;return Ea.current=ka,t===null?ka:t}function Ud(){(Te===0||Te===3||Te===2)&&(Te=4),Pe===null||!(mr&268435455)&&!(ul&268435455)||In(Pe,Oe)}function Ta(t,e){var n=Q;Q|=2;var r=jy();(Pe!==t||Oe!==e)&&(qt=null,ur(t,e));do try{q0();break}catch(i){My(t,i)}while(!0);if(Sd(),Q=n,Ea.current=r,we!==null)throw Error(I(261));return Pe=null,Oe=0,Te}function q0(){for(;we!==null;)Fy(we)}function Y0(){for(;we!==null&&!wS();)Fy(we)}function Fy(t){var e=Wy(t.alternate,t,ot);t.memoizedProps=t.pendingProps,e===null?Uy(t):we=e,Od.current=null}function Uy(t){var e=t;do{var n=e.alternate;if(t=e.return,e.flags&32768){if(n=V0(n,e),n!==null){n.flags&=32767,we=n;return}if(t!==null)t.flags|=32768,t.subtreeFlags=0,t.deletions=null;else{Te=6,we=null;return}}else if(n=W0(n,e,ot),n!==null){we=n;return}if(e=e.sibling,e!==null){we=e;return}we=e=t}while(e!==null);Te===0&&(Te=5)}function tr(t,e,n){var r=Z,i=_t.transition;try{_t.transition=null,Z=1,Q0(t,e,n,r)}finally{_t.transition=i,Z=r}return null}function Q0(t,e,n,r){do ei();while(Pn!==null);if(Q&6)throw Error(I(327));n=t.finishedWork;var i=t.finishedLanes;if(n===null)return null;if(t.finishedWork=null,t.finishedLanes=0,n===t.current)throw Error(I(177));t.callbackNode=null,t.callbackPriority=0;var s=n.lanes|n.childLanes;if(PS(t,s),t===Pe&&(we=Pe=null,Oe=0),!(n.subtreeFlags&2064)&&!(n.flags&2064)||Ao||(Ao=!0,Vy(aa,function(){return ei(),null})),s=(n.flags&15990)!==0,n.subtreeFlags&15990||s){s=_t.transition,_t.transition=null;var o=Z;Z=1;var a=Q;Q|=4,Od.current=null,H0(t,n),Ly(n,t),g0(Jc),ca=!!Xc,Jc=Xc=null,t.current=n,$0(n),SS(),Q=a,Z=o,_t.transition=s}else t.current=n;if(Ao&&(Ao=!1,Pn=t,Ia=i),s=t.pendingLanes,s===0&&(jn=null),CS(n.stateNode),it(t,ye()),e!==null)for(r=t.onRecoverableError,n=0;n<e.length;n++)i=e[n],r(i.value,{componentStack:i.stack,digest:i.digest});if(Ca)throw Ca=!1,t=vu,vu=null,t;return Ia&1&&t.tag!==0&&ei(),s=t.pendingLanes,s&1?t===_u?os++:(os=0,_u=t):os=0,Zn(),null}function ei(){if(Pn!==null){var t=_g(Ia),e=_t.transition,n=Z;try{if(_t.transition=null,Z=16>t?16:t,Pn===null)var r=!1;else{if(t=Pn,Pn=null,Ia=0,Q&6)throw Error(I(331));var i=Q;for(Q|=4,L=t.current;L!==null;){var s=L,o=s.child;if(L.flags&16){var a=s.deletions;if(a!==null){for(var l=0;l<a.length;l++){var u=a[l];for(L=u;L!==null;){var d=L;switch(d.tag){case 0:case 11:case 15:is(8,d,s)}var h=d.child;if(h!==null)h.return=d,L=h;else for(;L!==null;){d=L;var f=d.sibling,y=d.return;if(Py(d),d===u){L=null;break}if(f!==null){f.return=y,L=f;break}L=y}}}var _=s.alternate;if(_!==null){var v=_.child;if(v!==null){_.child=null;do{var k=v.sibling;v.sibling=null,v=k}while(v!==null)}}L=s}}if(s.subtreeFlags&2064&&o!==null)o.return=s,L=o;else e:for(;L!==null;){if(s=L,s.flags&2048)switch(s.tag){case 0:case 11:case 15:is(9,s,s.return)}var m=s.sibling;if(m!==null){m.return=s.return,L=m;break e}L=s.return}}var p=t.current;for(L=p;L!==null;){o=L;var g=o.child;if(o.subtreeFlags&2064&&g!==null)g.return=o,L=g;else e:for(o=p;L!==null;){if(a=L,a.flags&2048)try{switch(a.tag){case 0:case 11:case 15:cl(9,a)}}catch(x){pe(a,a.return,x)}if(a===o){L=null;break e}var S=a.sibling;if(S!==null){S.return=a.return,L=S;break e}L=a.return}}if(Q=i,Zn(),Vt&&typeof Vt.onPostCommitFiberRoot=="function")try{Vt.onPostCommitFiberRoot(tl,t)}catch{}r=!0}return r}finally{Z=n,_t.transition=e}}return!1}function rp(t,e,n){e=hi(n,e),e=_y(t,e,1),t=Mn(t,e,1),e=$e(),t!==null&&(Qs(t,1,e),it(t,e))}function pe(t,e,n){if(t.tag===3)rp(t,t,n);else for(;e!==null;){if(e.tag===3){rp(e,t,n);break}else if(e.tag===1){var r=e.stateNode;if(typeof e.type.getDerivedStateFromError=="function"||typeof r.componentDidCatch=="function"&&(jn===null||!jn.has(r))){t=hi(n,t),t=wy(e,t,1),e=Mn(e,t,1),t=$e(),e!==null&&(Qs(e,1,t),it(e,t));break}}e=e.return}}function X0(t,e,n){var r=t.pingCache;r!==null&&r.delete(e),e=$e(),t.pingedLanes|=t.suspendedLanes&n,Pe===t&&(Oe&n)===n&&(Te===4||Te===3&&(Oe&130023424)===Oe&&500>ye()-Md?ur(t,0):Dd|=n),it(t,e)}function zy(t,e){e===0&&(t.mode&1?(e=ko,ko<<=1,!(ko&130023424)&&(ko=4194304)):e=1);var n=$e();t=cn(t,e),t!==null&&(Qs(t,e,n),it(t,n))}function J0(t){var e=t.memoizedState,n=0;e!==null&&(n=e.retryLane),zy(t,n)}function Z0(t,e){var n=0;switch(t.tag){case 13:var r=t.stateNode,i=t.memoizedState;i!==null&&(n=i.retryLane);break;case 19:r=t.stateNode;break;default:throw Error(I(314))}r!==null&&r.delete(e),zy(t,n)}var Wy;Wy=function(t,e,n){if(t!==null)if(t.memoizedProps!==e.pendingProps||nt.current)et=!0;else{if(!(t.lanes&n)&&!(e.flags&128))return et=!1,z0(t,e,n);et=!!(t.flags&131072)}else et=!1,ce&&e.flags&1048576&&$g(e,ga,e.index);switch(e.lanes=0,e.tag){case 2:var r=e.type;qo(t,e),t=e.pendingProps;var i=li(e,We.current);Zr(e,n),i=bd(null,e,r,t,i,n);var s=Pd();return e.flags|=1,typeof i=="object"&&i!==null&&typeof i.render=="function"&&i.$$typeof===void 0?(e.tag=1,e.memoizedState=null,e.updateQueue=null,rt(r)?(s=!0,pa(e)):s=!1,e.memoizedState=i.state!==null&&i.state!==void 0?i.state:null,Cd(e),i.updater=ll,e.stateNode=i,i._reactInternals=e,au(e,r,t,n),e=uu(null,e,r,!0,s,n)):(e.tag=0,ce&&s&&yd(e),Be(null,e,i,n),e=e.child),e;case 16:r=e.elementType;e:{switch(qo(t,e),t=e.pendingProps,i=r._init,r=i(r._payload),e.type=r,i=e.tag=tk(r),t=Tt(r,t),i){case 0:e=cu(null,e,r,t,n);break e;case 1:e=Kf(null,e,r,t,n);break e;case 11:e=$f(null,e,r,t,n);break e;case 14:e=Gf(null,e,r,Tt(r.type,t),n);break e}throw Error(I(306,r,""))}return e;case 0:return r=e.type,i=e.pendingProps,i=e.elementType===r?i:Tt(r,i),cu(t,e,r,i,n);case 1:return r=e.type,i=e.pendingProps,i=e.elementType===r?i:Tt(r,i),Kf(t,e,r,i,n);case 3:e:{if(Cy(e),t===null)throw Error(I(387));r=e.pendingProps,s=e.memoizedState,i=s.element,Xg(t,e),_a(e,r,null,n);var o=e.memoizedState;if(r=o.element,s.isDehydrated)if(s={element:r,isDehydrated:!1,cache:o.cache,pendingSuspenseBoundaries:o.pendingSuspenseBoundaries,transitions:o.transitions},e.updateQueue.baseState=s,e.memoizedState=s,e.flags&256){i=hi(Error(I(423)),e),e=qf(t,e,r,n,i);break e}else if(r!==i){i=hi(Error(I(424)),e),e=qf(t,e,r,n,i);break e}else for(at=Dn(e.stateNode.containerInfo.firstChild),lt=e,ce=!0,bt=null,n=Yg(e,null,r,n),e.child=n;n;)n.flags=n.flags&-3|4096,n=n.sibling;else{if(ci(),r===i){e=un(t,e,n);break e}Be(t,e,r,n)}e=e.child}return e;case 5:return Jg(e),t===null&&iu(e),r=e.type,i=e.pendingProps,s=t!==null?t.memoizedProps:null,o=i.children,Zc(r,i)?o=null:s!==null&&Zc(r,s)&&(e.flags|=32),Ey(t,e),Be(t,e,o,n),e.child;case 6:return t===null&&iu(e),null;case 13:return Iy(t,e,n);case 4:return Id(e,e.stateNode.containerInfo),r=e.pendingProps,t===null?e.child=ui(e,null,r,n):Be(t,e,r,n),e.child;case 11:return r=e.type,i=e.pendingProps,i=e.elementType===r?i:Tt(r,i),$f(t,e,r,i,n);case 7:return Be(t,e,e.pendingProps,n),e.child;case 8:return Be(t,e,e.pendingProps.children,n),e.child;case 12:return Be(t,e,e.pendingProps.children,n),e.child;case 10:e:{if(r=e.type._context,i=e.pendingProps,s=e.memoizedProps,o=i.value,se(ya,r._currentValue),r._currentValue=o,s!==null)if(jt(s.value,o)){if(s.children===i.children&&!nt.current){e=un(t,e,n);break e}}else for(s=e.child,s!==null&&(s.return=e);s!==null;){var a=s.dependencies;if(a!==null){o=s.child;for(var l=a.firstContext;l!==null;){if(l.context===r){if(s.tag===1){l=rn(-1,n&-n),l.tag=2;var u=s.updateQueue;if(u!==null){u=u.shared;var d=u.pending;d===null?l.next=l:(l.next=d.next,d.next=l),u.pending=l}}s.lanes|=n,l=s.alternate,l!==null&&(l.lanes|=n),su(s.return,n,e),a.lanes|=n;break}l=l.next}}else if(s.tag===10)o=s.type===e.type?null:s.child;else if(s.tag===18){if(o=s.return,o===null)throw Error(I(341));o.lanes|=n,a=o.alternate,a!==null&&(a.lanes|=n),su(o,n,e),o=s.sibling}else o=s.child;if(o!==null)o.return=s;else for(o=s;o!==null;){if(o===e){o=null;break}if(s=o.sibling,s!==null){s.return=o.return,o=s;break}o=o.return}s=o}Be(t,e,i.children,n),e=e.child}return e;case 9:return i=e.type,r=e.pendingProps.children,Zr(e,n),i=St(i),r=r(i),e.flags|=1,Be(t,e,r,n),e.child;case 14:return r=e.type,i=Tt(r,e.pendingProps),i=Tt(r.type,i),Gf(t,e,r,i,n);case 15:return Sy(t,e,e.type,e.pendingProps,n);case 17:return r=e.type,i=e.pendingProps,i=e.elementType===r?i:Tt(r,i),qo(t,e),e.tag=1,rt(r)?(t=!0,pa(e)):t=!1,Zr(e,n),vy(e,r,i),au(e,r,i,n),uu(null,e,r,!0,t,n);case 19:return Ty(t,e,n);case 22:return ky(t,e,n)}throw Error(I(156,e.tag))};function Vy(t,e){return mg(t,e)}function ek(t,e,n,r){this.tag=t,this.key=n,this.sibling=this.child=this.return=this.stateNode=this.type=this.elementType=null,this.index=0,this.ref=null,this.pendingProps=e,this.dependencies=this.memoizedState=this.updateQueue=this.memoizedProps=null,this.mode=r,this.subtreeFlags=this.flags=0,this.deletions=null,this.childLanes=this.lanes=0,this.alternate=null}function yt(t,e,n,r){return new ek(t,e,n,r)}function zd(t){return t=t.prototype,!(!t||!t.isReactComponent)}function tk(t){if(typeof t=="function")return zd(t)?1:0;if(t!=null){if(t=t.$$typeof,t===sd)return 11;if(t===od)return 14}return 2}function Un(t,e){var n=t.alternate;return n===null?(n=yt(t.tag,e,t.key,t.mode),n.elementType=t.elementType,n.type=t.type,n.stateNode=t.stateNode,n.alternate=t,t.alternate=n):(n.pendingProps=e,n.type=t.type,n.flags=0,n.subtreeFlags=0,n.deletions=null),n.flags=t.flags&14680064,n.childLanes=t.childLanes,n.lanes=t.lanes,n.child=t.child,n.memoizedProps=t.memoizedProps,n.memoizedState=t.memoizedState,n.updateQueue=t.updateQueue,e=t.dependencies,n.dependencies=e===null?null:{lanes:e.lanes,firstContext:e.firstContext},n.sibling=t.sibling,n.index=t.index,n.ref=t.ref,n}function Xo(t,e,n,r,i,s){var o=2;if(r=t,typeof t=="function")zd(t)&&(o=1);else if(typeof t=="string")o=5;else e:switch(t){case jr:return dr(n.children,i,s,e);case id:o=8,i|=8;break;case Rc:return t=yt(12,n,e,i|2),t.elementType=Rc,t.lanes=s,t;case Ac:return t=yt(13,n,e,i),t.elementType=Ac,t.lanes=s,t;case Lc:return t=yt(19,n,e,i),t.elementType=Lc,t.lanes=s,t;case Jm:return dl(n,i,s,e);default:if(typeof t=="object"&&t!==null)switch(t.$$typeof){case Qm:o=10;break e;case Xm:o=9;break e;case sd:o=11;break e;case od:o=14;break e;case kn:o=16,r=null;break e}throw Error(I(130,t==null?t:typeof t,""))}return e=yt(o,n,e,i),e.elementType=t,e.type=r,e.lanes=s,e}function dr(t,e,n,r){return t=yt(7,t,r,e),t.lanes=n,t}function dl(t,e,n,r){return t=yt(22,t,r,e),t.elementType=Jm,t.lanes=n,t.stateNode={isHidden:!1},t}function dc(t,e,n){return t=yt(6,t,null,e),t.lanes=n,t}function hc(t,e,n){return e=yt(4,t.children!==null?t.children:[],t.key,e),e.lanes=n,e.stateNode={containerInfo:t.containerInfo,pendingChildren:null,implementation:t.implementation},e}function nk(t,e,n,r,i){this.tag=e,this.containerInfo=t,this.finishedWork=this.pingCache=this.current=this.pendingChildren=null,this.timeoutHandle=-1,this.callbackNode=this.pendingContext=this.context=null,this.callbackPriority=0,this.eventTimes=Gl(0),this.expirationTimes=Gl(-1),this.entangledLanes=this.finishedLanes=this.mutableReadLanes=this.expiredLanes=this.pingedLanes=this.suspendedLanes=this.pendingLanes=0,this.entanglements=Gl(0),this.identifierPrefix=r,this.onRecoverableError=i,this.mutableSourceEagerHydrationData=null}function Wd(t,e,n,r,i,s,o,a,l){return t=new nk(t,e,n,a,l),e===1?(e=1,s===!0&&(e|=8)):e=0,s=yt(3,null,null,e),t.current=s,s.stateNode=t,s.memoizedState={element:r,isDehydrated:n,cache:null,transitions:null,pendingSuspenseBoundaries:null},Cd(s),t}function rk(t,e,n){var r=3<arguments.length&&arguments[3]!==void 0?arguments[3]:null;return{$$typeof:Mr,key:r==null?null:""+r,children:t,containerInfo:e,implementation:n}}function By(t){if(!t)return Gn;t=t._reactInternals;e:{if(xr(t)!==t||t.tag!==1)throw Error(I(170));var e=t;do{switch(e.tag){case 3:e=e.stateNode.context;break e;case 1:if(rt(e.type)){e=e.stateNode.__reactInternalMemoizedMergedChildContext;break e}}e=e.return}while(e!==null);throw Error(I(171))}if(t.tag===1){var n=t.type;if(rt(n))return Bg(t,n,e)}return e}function Hy(t,e,n,r,i,s,o,a,l){return t=Wd(n,r,!0,t,i,s,o,a,l),t.context=By(null),n=t.current,r=$e(),i=Fn(n),s=rn(r,i),s.callback=e??null,Mn(n,s,i),t.current.lanes=i,Qs(t,i,r),it(t,r),t}function hl(t,e,n,r){var i=e.current,s=$e(),o=Fn(i);return n=By(n),e.context===null?e.context=n:e.pendingContext=n,e=rn(s,o),e.payload={element:t},r=r===void 0?null:r,r!==null&&(e.callback=r),t=Mn(i,e,o),t!==null&&(Ot(t,i,o,s),$o(t,i,o)),o}function xa(t){if(t=t.current,!t.child)return null;switch(t.child.tag){case 5:return t.child.stateNode;default:return t.child.stateNode}}function ip(t,e){if(t=t.memoizedState,t!==null&&t.dehydrated!==null){var n=t.retryLane;t.retryLane=n!==0&&n<e?n:e}}function Vd(t,e){ip(t,e),(t=t.alternate)&&ip(t,e)}function ik(){return null}var $y=typeof reportError=="function"?reportError:function(t){console.error(t)};function Bd(t){this._internalRoot=t}fl.prototype.render=Bd.prototype.render=function(t){var e=this._internalRoot;if(e===null)throw Error(I(409));hl(t,e,null,null)};fl.prototype.unmount=Bd.prototype.unmount=function(){var t=this._internalRoot;if(t!==null){this._internalRoot=null;var e=t.containerInfo;gr(function(){hl(null,t,null,null)}),e[ln]=null}};function fl(t){this._internalRoot=t}fl.prototype.unstable_scheduleHydration=function(t){if(t){var e=kg();t={blockedOn:null,target:t,priority:e};for(var n=0;n<Cn.length&&e!==0&&e<Cn[n].priority;n++);Cn.splice(n,0,t),n===0&&Cg(t)}};function Hd(t){return!(!t||t.nodeType!==1&&t.nodeType!==9&&t.nodeType!==11)}function pl(t){return!(!t||t.nodeType!==1&&t.nodeType!==9&&t.nodeType!==11&&(t.nodeType!==8||t.nodeValue!==" react-mount-point-unstable "))}function sp(){}function sk(t,e,n,r,i){if(i){if(typeof r=="function"){var s=r;r=function(){var u=xa(o);s.call(u)}}var o=Hy(e,r,t,0,null,!1,!1,"",sp);return t._reactRootContainer=o,t[ln]=o.current,Es(t.nodeType===8?t.parentNode:t),gr(),o}for(;i=t.lastChild;)t.removeChild(i);if(typeof r=="function"){var a=r;r=function(){var u=xa(l);a.call(u)}}var l=Wd(t,0,!1,null,null,!1,!1,"",sp);return t._reactRootContainer=l,t[ln]=l.current,Es(t.nodeType===8?t.parentNode:t),gr(function(){hl(e,l,n,r)}),l}function ml(t,e,n,r,i){var s=n._reactRootContainer;if(s){var o=s;if(typeof i=="function"){var a=i;i=function(){var l=xa(o);a.call(l)}}hl(e,o,t,i)}else o=sk(n,e,t,i,r);return xa(o)}wg=function(t){switch(t.tag){case 3:var e=t.stateNode;if(e.current.memoizedState.isDehydrated){var n=qi(e.pendingLanes);n!==0&&(cd(e,n|1),it(e,ye()),!(Q&6)&&(fi=ye()+500,Zn()))}break;case 13:gr(function(){var r=cn(t,1);if(r!==null){var i=$e();Ot(r,t,1,i)}}),Vd(t,1)}};ud=function(t){if(t.tag===13){var e=cn(t,134217728);if(e!==null){var n=$e();Ot(e,t,134217728,n)}Vd(t,134217728)}};Sg=function(t){if(t.tag===13){var e=Fn(t),n=cn(t,e);if(n!==null){var r=$e();Ot(n,t,e,r)}Vd(t,e)}};kg=function(){return Z};Eg=function(t,e){var n=Z;try{return Z=t,e()}finally{Z=n}};Bc=function(t,e,n){switch(e){case"input":if(Mc(t,n),e=n.name,n.type==="radio"&&e!=null){for(n=t;n.parentNode;)n=n.parentNode;for(n=n.querySelectorAll("input[name="+JSON.stringify(""+e)+'][type="radio"]'),e=0;e<n.length;e++){var r=n[e];if(r!==t&&r.form===t.form){var i=sl(r);if(!i)throw Error(I(90));eg(r),Mc(r,i)}}}break;case"textarea":ng(t,n);break;case"select":e=n.value,e!=null&&Yr(t,!!n.multiple,e,!1)}};cg=jd;ug=gr;var ok={usingClientEntryPoint:!1,Events:[Js,Wr,sl,ag,lg,jd]},Wi={findFiberByHostInstance:ir,bundleType:0,version:"18.3.1",rendererPackageName:"react-dom"},ak={bundleType:Wi.bundleType,version:Wi.version,rendererPackageName:Wi.rendererPackageName,rendererConfig:Wi.rendererConfig,overrideHookState:null,overrideHookStateDeletePath:null,overrideHookStateRenamePath:null,overrideProps:null,overridePropsDeletePath:null,overridePropsRenamePath:null,setErrorHandler:null,setSuspenseHandler:null,scheduleUpdate:null,currentDispatcherRef:pn.ReactCurrentDispatcher,findHostInstanceByFiber:function(t){return t=fg(t),t===null?null:t.stateNode},findFiberByHostInstance:Wi.findFiberByHostInstance||ik,findHostInstancesForRefresh:null,scheduleRefresh:null,scheduleRoot:null,setRefreshHandler:null,getCurrentFiber:null,reconcilerVersion:"18.3.1-next-f1338f8080-20240426"};if(typeof __REACT_DEVTOOLS_GLOBAL_HOOK__<"u"){var Lo=__REACT_DEVTOOLS_GLOBAL_HOOK__;if(!Lo.isDisabled&&Lo.supportsFiber)try{tl=Lo.inject(ak),Vt=Lo}catch{}}dt.__SECRET_INTERNALS_DO_NOT_USE_OR_YOU_WILL_BE_FIRED=ok;dt.createPortal=function(t,e){var n=2<arguments.length&&arguments[2]!==void 0?arguments[2]:null;if(!Hd(e))throw Error(I(200));return rk(t,e,null,n)};dt.createRoot=function(t,e){if(!Hd(t))throw Error(I(299));var n=!1,r="",i=$y;return e!=null&&(e.unstable_strictMode===!0&&(n=!0),e.identifierPrefix!==void 0&&(r=e.identifierPrefix),e.onRecoverableError!==void 0&&(i=e.onRecoverableError)),e=Wd(t,1,!1,null,null,n,!1,r,i),t[ln]=e.current,Es(t.nodeType===8?t.parentNode:t),new Bd(e)};dt.findDOMNode=function(t){if(t==null)return null;if(t.nodeType===1)return t;var e=t._reactInternals;if(e===void 0)throw typeof t.render=="function"?Error(I(188)):(t=Object.keys(t).join(","),Error(I(268,t)));return t=fg(e),t=t===null?null:t.stateNode,t};dt.flushSync=function(t){return gr(t)};dt.hydrate=function(t,e,n){if(!pl(e))throw Error(I(200));return ml(null,t,e,!0,n)};dt.hydrateRoot=function(t,e,n){if(!Hd(t))throw Error(I(405));var r=n!=null&&n.hydratedSources||null,i=!1,s="",o=$y;if(n!=null&&(n.unstable_strictMode===!0&&(i=!0),n.identifierPrefix!==void 0&&(s=n.identifierPrefix),n.onRecoverableError!==void 0&&(o=n.onRecoverableError)),e=Hy(e,null,t,1,n??null,i,!1,s,o),t[ln]=e.current,Es(t),r)for(t=0;t<r.length;t++)n=r[t],i=n._getVersion,i=i(n._source),e.mutableSourceEagerHydrationData==null?e.mutableSourceEagerHydrationData=[n,i]:e.mutableSourceEagerHydrationData.push(n,i);return new fl(e)};dt.render=function(t,e,n){if(!pl(e))throw Error(I(200));return ml(null,t,e,!1,n)};dt.unmountComponentAtNode=function(t){if(!pl(t))throw Error(I(40));return t._reactRootContainer?(gr(function(){ml(null,null,t,!1,function(){t._reactRootContainer=null,t[ln]=null})}),!0):!1};dt.unstable_batchedUpdates=jd;dt.unstable_renderSubtreeIntoContainer=function(t,e,n,r){if(!pl(n))throw Error(I(200));if(t==null||t._reactInternals===void 0)throw Error(I(38));return ml(t,e,n,!1,r)};dt.version="18.3.1-next-f1338f8080-20240426";function Gy(){if(!(typeof __REACT_DEVTOOLS_GLOBAL_HOOK__>"u"||typeof __REACT_DEVTOOLS_GLOBAL_HOOK__.checkDCE!="function"))try{__REACT_DEVTOOLS_GLOBAL_HOOK__.checkDCE(Gy)}catch(t){console.error(t)}}Gy(),Gm.exports=dt;var lk=Gm.exports,Ky,op=lk;Ky=op.createRoot,op.hydrateRoot;/**
 * @license lucide-react v0.468.0 - ISC
 *
 * This source code is licensed under the ISC license.
 * See the LICENSE file in the root directory of this source tree.
 */const ck=t=>t.replace(/([a-z0-9])([A-Z])/g,"$1-$2").toLowerCase(),qy=(...t)=>t.filter((e,n,r)=>!!e&&e.trim()!==""&&r.indexOf(e)===n).join(" ").trim();/**
 * @license lucide-react v0.468.0 - ISC
 *
 * This source code is licensed under the ISC license.
 * See the LICENSE file in the root directory of this source tree.
 */var uk={xmlns:"http://www.w3.org/2000/svg",width:24,height:24,viewBox:"0 0 24 24",fill:"none",stroke:"currentColor",strokeWidth:2,strokeLinecap:"round",strokeLinejoin:"round"};/**
 * @license lucide-react v0.468.0 - ISC
 *
 * This source code is licensed under the ISC license.
 * See the LICENSE file in the root directory of this source tree.
 */const dk=E.forwardRef(({color:t="currentColor",size:e=24,strokeWidth:n=2,absoluteStrokeWidth:r,className:i="",children:s,iconNode:o,...a},l)=>E.createElement("svg",{ref:l,...uk,width:e,height:e,stroke:t,strokeWidth:r?Number(n)*24/Number(e):n,className:qy("lucide",i),...a},[...o.map(([u,d])=>E.createElement(u,d)),...Array.isArray(s)?s:[s]]));/**
 * @license lucide-react v0.468.0 - ISC
 *
 * This source code is licensed under the ISC license.
 * See the LICENSE file in the root directory of this source tree.
 */const oe=(t,e)=>{const n=E.forwardRef(({className:r,...i},s)=>E.createElement(dk,{ref:s,iconNode:e,className:qy(`lucide-${ck(t)}`,r),...i}));return n.displayName=`${t}`,n};/**
 * @license lucide-react v0.468.0 - ISC
 *
 * This source code is licensed under the ISC license.
 * See the LICENSE file in the root directory of this source tree.
 */const hk=oe("Activity",[["path",{d:"M22 12h-2.48a2 2 0 0 0-1.93 1.46l-2.35 8.36a.25.25 0 0 1-.48 0L9.24 2.18a.25.25 0 0 0-.48 0l-2.35 8.36A2 2 0 0 1 4.49 12H2",key:"169zse"}]]);/**
 * @license lucide-react v0.468.0 - ISC
 *
 * This source code is licensed under the ISC license.
 * See the LICENSE file in the root directory of this source tree.
 */const fk=oe("Ban",[["circle",{cx:"12",cy:"12",r:"10",key:"1mglay"}],["path",{d:"m4.9 4.9 14.2 14.2",key:"1m5liu"}]]);/**
 * @license lucide-react v0.468.0 - ISC
 *
 * This source code is licensed under the ISC license.
 * See the LICENSE file in the root directory of this source tree.
 */const pk=oe("CircleCheck",[["circle",{cx:"12",cy:"12",r:"10",key:"1mglay"}],["path",{d:"m9 12 2 2 4-4",key:"dzmm74"}]]);/**
 * @license lucide-react v0.468.0 - ISC
 *
 * This source code is licensed under the ISC license.
 * See the LICENSE file in the root directory of this source tree.
 */const Yy=oe("Download",[["path",{d:"M21 15v4a2 2 0 0 1-2 2H5a2 2 0 0 1-2-2v-4",key:"ih7n3h"}],["polyline",{points:"7 10 12 15 17 10",key:"2ggqvy"}],["line",{x1:"12",x2:"12",y1:"15",y2:"3",key:"1vk2je"}]]);/**
 * @license lucide-react v0.468.0 - ISC
 *
 * This source code is licensed under the ISC license.
 * See the LICENSE file in the root directory of this source tree.
 */const Na=oe("ExternalLink",[["path",{d:"M15 3h6v6",key:"1q9fwt"}],["path",{d:"M10 14 21 3",key:"gplh6r"}],["path",{d:"M18 13v6a2 2 0 0 1-2 2H5a2 2 0 0 1-2-2V8a2 2 0 0 1 2-2h6",key:"a6xqqp"}]]);/**
 * @license lucide-react v0.468.0 - ISC
 *
 * This source code is licensed under the ISC license.
 * See the LICENSE file in the root directory of this source tree.
 */const Qy=oe("EyeOff",[["path",{d:"M10.733 5.076a10.744 10.744 0 0 1 11.205 6.575 1 1 0 0 1 0 .696 10.747 10.747 0 0 1-1.444 2.49",key:"ct8e1f"}],["path",{d:"M14.084 14.158a3 3 0 0 1-4.242-4.242",key:"151rxh"}],["path",{d:"M17.479 17.499a10.75 10.75 0 0 1-15.417-5.151 1 1 0 0 1 0-.696 10.75 10.75 0 0 1 4.446-5.143",key:"13bj9a"}],["path",{d:"m2 2 20 20",key:"1ooewy"}]]);/**
 * @license lucide-react v0.468.0 - ISC
 *
 * This source code is licensed under the ISC license.
 * See the LICENSE file in the root directory of this source tree.
 */const Xy=oe("Eye",[["path",{d:"M2.062 12.348a1 1 0 0 1 0-.696 10.75 10.75 0 0 1 19.876 0 1 1 0 0 1 0 .696 10.75 10.75 0 0 1-19.876 0",key:"1nclc0"}],["circle",{cx:"12",cy:"12",r:"3",key:"1v7zrd"}]]);/**
 * @license lucide-react v0.468.0 - ISC
 *
 * This source code is licensed under the ISC license.
 * See the LICENSE file in the root directory of this source tree.
 */const mk=oe("House",[["path",{d:"M15 21v-8a1 1 0 0 0-1-1h-4a1 1 0 0 0-1 1v8",key:"5wwlr5"}],["path",{d:"M3 10a2 2 0 0 1 .709-1.528l7-5.999a2 2 0 0 1 2.582 0l7 5.999A2 2 0 0 1 21 10v9a2 2 0 0 1-2 2H5a2 2 0 0 1-2-2z",key:"1d0kgt"}]]);/**
 * @license lucide-react v0.468.0 - ISC
 *
 * This source code is licensed under the ISC license.
 * See the LICENSE file in the root directory of this source tree.
 */const gk=oe("LockOpen",[["rect",{width:"18",height:"11",x:"3",y:"11",rx:"2",ry:"2",key:"1w4ew1"}],["path",{d:"M7 11V7a5 5 0 0 1 9.9-1",key:"1mm8w8"}]]);/**
 * @license lucide-react v0.468.0 - ISC
 *
 * This source code is licensed under the ISC license.
 * See the LICENSE file in the root directory of this source tree.
 */const pi=oe("Lock",[["rect",{width:"18",height:"11",x:"3",y:"11",rx:"2",ry:"2",key:"1w4ew1"}],["path",{d:"M7 11V7a5 5 0 0 1 10 0v4",key:"fwvmzm"}]]);/**
 * @license lucide-react v0.468.0 - ISC
 *
 * This source code is licensed under the ISC license.
 * See the LICENSE file in the root directory of this source tree.
 */const As=oe("LogOut",[["path",{d:"M9 21H5a2 2 0 0 1-2-2V5a2 2 0 0 1 2-2h4",key:"1uf3rs"}],["polyline",{points:"16 17 21 12 16 7",key:"1gabdz"}],["line",{x1:"21",x2:"9",y1:"12",y2:"12",key:"1uyos4"}]]);/**
 * @license lucide-react v0.468.0 - ISC
 *
 * This source code is licensed under the ISC license.
 * See the LICENSE file in the root directory of this source tree.
 */const yk=oe("Maximize2",[["polyline",{points:"15 3 21 3 21 9",key:"mznyad"}],["polyline",{points:"9 21 3 21 3 15",key:"1avn1i"}],["line",{x1:"21",x2:"14",y1:"3",y2:"10",key:"ota7mn"}],["line",{x1:"3",x2:"10",y1:"21",y2:"14",key:"1atl0r"}]]);/**
 * @license lucide-react v0.468.0 - ISC
 *
 * This source code is licensed under the ISC license.
 * See the LICENSE file in the root directory of this source tree.
 */const ap=oe("Minimize2",[["polyline",{points:"4 14 10 14 10 20",key:"11kfnr"}],["polyline",{points:"20 10 14 10 14 4",key:"rlmsce"}],["line",{x1:"14",x2:"21",y1:"10",y2:"3",key:"o5lafz"}],["line",{x1:"3",x2:"10",y1:"21",y2:"14",key:"1atl0r"}]]);/**
 * @license lucide-react v0.468.0 - ISC
 *
 * This source code is licensed under the ISC license.
 * See the LICENSE file in the root directory of this source tree.
 */const Jy=oe("Moon",[["path",{d:"M12 3a6 6 0 0 0 9 9 9 9 0 1 1-9-9Z",key:"a7tn18"}]]);/**
 * @license lucide-react v0.468.0 - ISC
 *
 * This source code is licensed under the ISC license.
 * See the LICENSE file in the root directory of this source tree.
 */const vk=oe("PenLine",[["path",{d:"M12 20h9",key:"t2du7b"}],["path",{d:"M16.376 3.622a1 1 0 0 1 3.002 3.002L7.368 18.635a2 2 0 0 1-.855.506l-2.872.838a.5.5 0 0 1-.62-.62l.838-2.872a2 2 0 0 1 .506-.854z",key:"1ykcvy"}]]);/**
 * @license lucide-react v0.468.0 - ISC
 *
 * This source code is licensed under the ISC license.
 * See the LICENSE file in the root directory of this source tree.
 */const Zy=oe("Plus",[["path",{d:"M5 12h14",key:"1ays0h"}],["path",{d:"M12 5v14",key:"s699le"}]]);/**
 * @license lucide-react v0.468.0 - ISC
 *
 * This source code is licensed under the ISC license.
 * See the LICENSE file in the root directory of this source tree.
 */const _k=oe("RefreshCw",[["path",{d:"M3 12a9 9 0 0 1 9-9 9.75 9.75 0 0 1 6.74 2.74L21 8",key:"v9h5vc"}],["path",{d:"M21 3v5h-5",key:"1q7to0"}],["path",{d:"M21 12a9 9 0 0 1-9 9 9.75 9.75 0 0 1-6.74-2.74L3 16",key:"3uifl3"}],["path",{d:"M8 16H3v5",key:"1cv678"}]]);/**
 * @license lucide-react v0.468.0 - ISC
 *
 * This source code is licensed under the ISC license.
 * See the LICENSE file in the root directory of this source tree.
 */const wk=oe("RotateCcw",[["path",{d:"M3 12a9 9 0 1 0 9-9 9.75 9.75 0 0 0-6.74 2.74L3 8",key:"1357e3"}],["path",{d:"M3 3v5h5",key:"1xhq8a"}]]);/**
 * @license lucide-react v0.468.0 - ISC
 *
 * This source code is licensed under the ISC license.
 * See the LICENSE file in the root directory of this source tree.
 */const Sk=oe("Save",[["path",{d:"M15.2 3a2 2 0 0 1 1.4.6l3.8 3.8a2 2 0 0 1 .6 1.4V19a2 2 0 0 1-2 2H5a2 2 0 0 1-2-2V5a2 2 0 0 1 2-2z",key:"1c8476"}],["path",{d:"M17 21v-7a1 1 0 0 0-1-1H8a1 1 0 0 0-1 1v7",key:"1ydtos"}],["path",{d:"M7 3v4a1 1 0 0 0 1 1h7",key:"t51u73"}]]);/**
 * @license lucide-react v0.468.0 - ISC
 *
 * This source code is licensed under the ISC license.
 * See the LICENSE file in the root directory of this source tree.
 */const kk=oe("ShieldAlert",[["path",{d:"M20 13c0 5-3.5 7.5-7.66 8.95a1 1 0 0 1-.67-.01C7.5 20.5 4 18 4 13V6a1 1 0 0 1 1-1c2 0 4.5-1.2 6.24-2.72a1.17 1.17 0 0 1 1.52 0C14.51 3.81 17 5 19 5a1 1 0 0 1 1 1z",key:"oel41y"}],["path",{d:"M12 8v4",key:"1got3b"}],["path",{d:"M12 16h.01",key:"1drbdi"}]]);/**
 * @license lucide-react v0.468.0 - ISC
 *
 * This source code is licensed under the ISC license.
 * See the LICENSE file in the root directory of this source tree.
 */const lp=oe("ShieldCheck",[["path",{d:"M20 13c0 5-3.5 7.5-7.66 8.95a1 1 0 0 1-.67-.01C7.5 20.5 4 18 4 13V6a1 1 0 0 1 1-1c2 0 4.5-1.2 6.24-2.72a1.17 1.17 0 0 1 1.52 0C14.51 3.81 17 5 19 5a1 1 0 0 1 1 1z",key:"oel41y"}],["path",{d:"m9 12 2 2 4-4",key:"dzmm74"}]]);/**
 * @license lucide-react v0.468.0 - ISC
 *
 * This source code is licensed under the ISC license.
 * See the LICENSE file in the root directory of this source tree.
 */const ku=oe("Shield",[["path",{d:"M20 13c0 5-3.5 7.5-7.66 8.95a1 1 0 0 1-.67-.01C7.5 20.5 4 18 4 13V6a1 1 0 0 1 1-1c2 0 4.5-1.2 6.24-2.72a1.17 1.17 0 0 1 1.52 0C14.51 3.81 17 5 19 5a1 1 0 0 1 1 1z",key:"oel41y"}]]);/**
 * @license lucide-react v0.468.0 - ISC
 *
 * This source code is licensed under the ISC license.
 * See the LICENSE file in the root directory of this source tree.
 */const ev=oe("Sun",[["circle",{cx:"12",cy:"12",r:"4",key:"4exip2"}],["path",{d:"M12 2v2",key:"tus03m"}],["path",{d:"M12 20v2",key:"1lh1kg"}],["path",{d:"m4.93 4.93 1.41 1.41",key:"149t6j"}],["path",{d:"m17.66 17.66 1.41 1.41",key:"ptbguv"}],["path",{d:"M2 12h2",key:"1t8f8n"}],["path",{d:"M20 12h2",key:"1q8mjw"}],["path",{d:"m6.34 17.66-1.41 1.41",key:"1m8zz5"}],["path",{d:"m19.07 4.93-1.41 1.41",key:"1shlcs"}]]);/**
 * @license lucide-react v0.468.0 - ISC
 *
 * This source code is licensed under the ISC license.
 * See the LICENSE file in the root directory of this source tree.
 */const $d=oe("Trash2",[["path",{d:"M3 6h18",key:"d0wm0j"}],["path",{d:"M19 6v14c0 1-1 2-2 2H7c-1 0-2-1-2-2V6",key:"4alrt4"}],["path",{d:"M8 6V4c0-1 1-2 2-2h4c1 0 2 1 2 2v2",key:"v07s0e"}],["line",{x1:"10",x2:"10",y1:"11",y2:"17",key:"1uufr5"}],["line",{x1:"14",x2:"14",y1:"11",y2:"17",key:"xtxkd"}]]);/**
 * @license lucide-react v0.468.0 - ISC
 *
 * This source code is licensed under the ISC license.
 * See the LICENSE file in the root directory of this source tree.
 */const Ek=oe("Users",[["path",{d:"M16 21v-2a4 4 0 0 0-4-4H6a4 4 0 0 0-4 4v2",key:"1yyitq"}],["circle",{cx:"9",cy:"7",r:"4",key:"nufk8"}],["path",{d:"M22 21v-2a4 4 0 0 0-3-3.87",key:"kshegd"}],["path",{d:"M16 3.13a4 4 0 0 1 0 7.75",key:"1da9ce"}]]);/**
 * @license lucide-react v0.468.0 - ISC
 *
 * This source code is licensed under the ISC license.
 * See the LICENSE file in the root directory of this source tree.
 */const zn=oe("X",[["path",{d:"M18 6 6 18",key:"1bl5f8"}],["path",{d:"m6 6 12 12",key:"d8bk6v"}]]),Ck={brand:"درەگس",portalSubtitle:"درەگس",loginHeading:"چوونەژوورەوە",loginSub:"تەنها بەکارهێنەرە تۆمارکراوەکان دەتوانن بچنە ژوورەوە.",loginIdLabel:"ناوی بەکارهێنەر یان ئیمێڵ",loginIdPlaceholder:"username یان email",passwordLabel:"تێپەڕەوشە",passwordPlaceholder:"••••••••",signInBtn:"چوونەژوورەوە",signingIn:"پشکنین دەکرێت...",signInGoogle:"چوونەژوورەوە بە گووگڵ",forgotPassword:"تێپەڕەوشەت لەبیرچووە؟",resetSent:"لینکی گۆڕینی تێپەڕەوشە نێردرا بۆ ئیمێڵەکەت.",showPassword:"پیشاندان",hidePassword:"شاردنەوە",signOut:"دەرچوون",installApp:"دابەزاندنی ئەپ",iosInstallTitle:"دابەزاندن لەسەر ئایفۆن / ئایپاد",iosInstallStep1:"١. دوگمەی Share لە خوارەوەی Safari دابگرە.",iosInstallStep2:"٢. دواتر Add to Home Screen هەڵبژێرە.",close:"داخستن",cancel:"پاشگەزبوونەوە",save:"پاشەکەوتکردن",saving:"پاشەکەوت دەکرێت...",saved:"پاشەکەوتکرا",delete:"سڕینەوە",confirm:"پشتڕاستکردنەوە",searchPlaceholder:"گەڕان بە ناو، یوزەر، یان ڕۆڵ...",allFilter:"هەموویان",activeLabel:"چالاک",blockedLabel:"بلۆککراو",noData:"هیچ زانیارییەک نییە",loading:"چاوەڕێ بە...",lightMode:"دۆخی ڕووناک",darkMode:"دۆخی تاریک",errInvalidCreds:"ناوی بەکارهێنەر یان تێپەڕەوشە هەڵەیە.",errTooManyAttempts:"هەوڵی هەڵە زۆربوو. تکایە کەمێک چاوەڕێ بکە.",errBlockedAccount:"ئەم هەژمارە بلۆککراوە. پەیوەندی بە بەڕێوەبەرەوە بکە.",errNotAuthorized:"ئەم هەژمارە دەسەڵاتی چوونەژوورەوەی نییە.",errSystemLocked:"سیستەم بە شێوەیەکی کاتی داخراوە لەلایەن بەڕێوەبەرەوە.",errShiftClosed:"لە دەرەوەی کاتی دیاریکراوی دەوامیت.",errForcedLogout:"هەژمارەکەت لەلایەن بەڕێوەبەرەوە ڕاگیرا یان دانیشتنەکەت داخرا.",errIdleLocked:"بەهۆی ناچالاکی، دانیشتنەکە خۆکار داخرا.",errGeneric:"هەڵەیەک ڕوویدا، دووبارە هەوڵبدەرەوە.",cooldownWait:"چاوەڕێ بە",navPortal:"سەرەکی",navWorkspace:"سیستەمی کاشێری",navUsers:"بەکارهێنەران",navAudit:"تۆماری چاودێری",navVault:"قاسە و سکویرتی",welcomePrefix:"بەخێربێیت،",yourRole:"ڕۆڵەکەت",securityStatus:"دۆخی پاراستن",protectedLabel:"پارێزراو",lockedLabel:"داخراو",openSystemBtn:"کردنەوەی سیستەمی کاشێری",openSystemDesc:"دەروازەی پارێزراوی مەخزەنی دەرمان بەپێی دەسەڵاتی ڕۆڵەکەت.",noLaunchPerm:"ڕۆڵەکەت دەسەڵاتی کردنەوەی سیستەمی کاشێری نییە.",permissionsTitle:"دەسەڵاتەکانی تۆ",announcementsTitle:"ئاگادارییەکان",announcementsEmpty:"هیچ ئاگادارییەکی نوێ نییە.",addAnnouncement:"زیادکردنی ئاگاداری",announcementTitleLabel:"سەردێڕ",announcementBodyLabel:"ناوەڕۆک",quickStatsUsers:"کۆی بەکارهێنەران",quickStatsActive:"چالاک",quickStatsBlocked:"بلۆککراو",quickStatsSessions:"دانیشتنی چالاک",workspaceTitle:"سیستەمی کاشێری مەخزەن",workspaceProxyHint:"پەیوەندی لە ڕێگەی دەروازەی پارێزراوی شاردراوە دەکرێت — هیچ لینکێکی ناوخۆیی پیشان نادرێت.",workspaceNotConfigured:"هێشتا دەروازەی سیستەمەکە لەلایەن بەڕێوەبەرەوە چالاک نەکراوە.",workspaceNotConfiguredAdmin:"بڕۆ بۆ بەشی «قاسە و سکویرتی» بۆ دانانی لینکی پڕۆکسی پارێزراو یان ناونیشانی ناوخۆیی.",workspaceLanNotice:"دۆخی ناوخۆیی (تەنها لەسەر وایفای مەخزەن کاردەکات). ناونیشانی ناوخۆیی لە هیچ شوێنێکی گشتی و کۆدی ویبەکەدا نەنوسراوە.",workspaceLaunchNewTab:"کردنەوەی پارێزراو",workspaceReload:"نوێکردنەوە",workspaceFullscreen:"پڕشاشە",workspaceExitFullscreen:"دەرچوون لە پڕشاشە",workspaceHidePreview:"شاردنەوەی پەنجەرە",workspaceShowPreview:"کردنەوە لەناو ئەپ",workspaceSecurityNote:"هەموو چالاکی و کردنەوەیەک بە ناو و کاتەکەت لە تۆماری چاودێریدا پاشەکەوت دەبێت.",workspaceDirectOpenConfirm:"دڵنیایت لە کردنەوەی دەروازەی ناوخۆیی؟",workspaceDirectOpenWarning:"ئەم هەنگاوە تەنها لەناو تۆڕی وایفای مەخزەن کاردەکات و لە تۆماری چاودێریدا دەنوسرێت.",workspaceSessionActive:"دانیشتنی پارێزراو چالاکە",usersTitle:"بەڕێوەبردنی بەکارهێنەران و ١٠ ڕۆڵ",usersSubtitle:"زیادکردن، دەستکاری ڕۆڵ و دەسەڵات، بلۆککردنی یەکسەر، و ڕاگرتنی دانیشتن.",addUserBtn:"زیادکردنی بەکارهێنەر",editUserTitle:"دەستکاری بەکارهێنەر",createUserTitle:"دروستکردنی بەکارهێنەری نوێ",fullNameLabel:"ناوی تەواو",usernameLabel:"ناوی بەکارهێنەر (یوزەر)",usernameHint:"تەنها پیتی ئینگلیزی و ژمارە (بۆ نموونە: ahmed1)",phoneLabel:"ژمارە مۆبایل (ئارەزوومەندانە)",noteLabel:"تێبینی (ئارەزوومەندانە)",roleLabel:"ڕۆڵی کارمەند (١٠ ڕۆڵ)",shiftLabel:"کاتی دەوام (ئارەزوومەندانە)",shiftOptional:"بەتاڵی بهێڵەوە بۆ ٢٤ کاتژمێر",shiftFrom:"لە کاتژمێر",shiftTo:"تا کاتژمێر",blockUser:"بلۆککردن",unblockUser:"لابردنی بلۆک",blockReasonPrompt:"هۆکاری بلۆککردن (ئارەزوومەندانە):",kickSession:"دەرکردن لە سیستەم",deleteUser:"سڕینەوەی تۆمار",deleteUserConfirm:"ئەم بەکارهێنەرە لە لیستەکە و دەسەڵاتی چوونەژوورەوە لاببرێت؟",resetRolePerms:"گەڕاندنەوە بۆ بنەڕەتی ڕۆڵ",customPermsTitle:"دەسەڵاتە تایبەتەکان",lastLogin:"دوایین چوونەژوورەوە",neverLoggedIn:"هێشتا نەچووەتە ژوورەوە",onlineNow:"لەهێڵدایە",editBtn:"دەستکاری",filterRole:"فلتەری ڕۆڵ",totalStaff:"کارمەند",userCreatedOk:"بەکارهێنەر بە سەرکەوتوویی دروستکرا.",userUpdatedOk:"زانیارییەکانی بەکارهێنەر نوێکرانەوە.",permCanLaunchWorkspace:"کردنەوەی سیستەمی کاشێری",permCanEmbeddedView:"پیشاندان لەناو دەروازەی پڕۆکسی",permCanSales:"فرۆشتن و فاتورە (POS)",permCanInventory:"بەڕێوەبردنی مەخزەن و بڕ",permCanPurchasing:"کڕین و دابینکەران",permCanFinance:"ژمێریاری و دارایی",permCanReports:"بینینی ڕاپۆرتەکان",permCanExport:"چاپ و دەرکردنی داتا",permCanViewAudit:"بینینی تۆماری چاودێری",permCanManageSessions:"بەڕێوەبردنی دانیشتنەکان",roleRootAdmin:"سەرپەرشتیاری سەرەکی (ئەدمین)",roleSuperManager:"١. بەڕێوەبەری گشتی",roleSuperManagerDesc:"هەموو دەسەڵاتە کارگێڕی و چاودێرییەکان بێ گۆڕینی قاسەی ئەدمین.",roleBranchManager:"٢. بەڕێوەبەری لق",roleBranchManagerDesc:"فرۆشتن، مەخزەن، دارایی، ڕاپۆرت و بینینی تۆماری چاودێری.",roleSeniorCashier:"٣. کاشێری سەرەکی",roleSeniorCashierDesc:"کاشێری، فرۆشتن، مەخزەن، ڕاپۆرت و چاپکردن.",roleCashier:"٤. کاشێر",roleCashierDesc:"تەنها فرۆشتن و دروستکردنی فاتورە.",roleWarehouseKeeper:"٥. ئەمینداری مەخزەن",roleWarehouseKeeperDesc:"مەخزەن، کڕین، باچ و بەسەرچوون لەگەڵ ڕاپۆرت.",roleSalesRep:"٦. مەندوبی فرۆشتن",roleSalesRepDesc:"فرۆشتن و سەیرکردنی بەردەستبوونی کاڵاکان.",roleAccountant:"٧. ژمێریار",roleAccountantDesc:"دارایی، کڕین، قەرز، ڕاپۆرت و چاپکردن.",roleAuditor:"٨. پشکنەر (ئۆدیتەر)",roleAuditorDesc:"تەنها بینینی داتا، دارایی، ڕاپۆرت و تۆماری چاودێری.",roleDataEntry:"٩. داخڵکەری داتا",roleDataEntryDesc:"تۆمارکردنی کاڵا و وەسڵی کڕین بێ دارایی و دەرکردن.",roleViewer:"١٠. تەماشاکەر",roleViewerDesc:"تەنها بینینی ڕاپۆرتە سادەکان بێ دەسەڵاتی کردنەوەی کاشێری.",auditTitle:"تۆماری چاودێری و دانیشتنەکان",auditSubtitle:"هەموو چوونەژوورەوە، کردنەوەی کاشێری، بلۆککردن و گۆڕانکارییەکان.",clearOldLogs:"سڕینەوەی تۆمار",clearLogsConfirm:"تەواوی تۆمارەکانی چاودێری بسڕێنەوە؟",activeSessionsTitle:"ئامێرە چالاکەکان",activeSessionsEmpty:"هیچ دانیشتنێکی تر چالاک نییە.",revokeAllSessions:"دەرکردنی هەمووان",vaultTitle:"قاسە و ڕێکخستنی سکویرتی",vaultSubtitle:"لینکی ناوخۆیی و ڕێکخستنەکان لێرە پاشەکەوت دەبن و هەرگیز لە کۆدی وێبەکەدا نانووسرێن.",portalNameLabel:"ناوی دەروازە",orgNameLabel:"ناوی مەخزەن / کۆمپانیا",gatewayModeLabel:"شێوازی بەستنەوەی سیستەم",modeProxyTitle:"پڕۆکسی پارێزراو و شاردراوە (پێشنیارکراو)",modeProxyDesc:"لینکی ناوخۆیی ١٠٠٪ شاراوە دەبێت، لەسەر هەموو ئامێرێک و دەرەوەی وایفایش کاردەکات (HTTPS).",modeLanTitle:"دەروازەی ناوخۆیی (تەنها وایفای مەخزەن)",modeLanDesc:"ناونیشانەکە تەنها لە قاسەی فایربەیس دادەنرێت و لە دەرەوەی وایفای ناوخۆیی ناکرێتەوە.",proxyOriginLabel:"لینکی Cloudflare Worker (HTTPS)",proxyOriginHint:"نموونە: https://drugs-gateway.yourname.workers.dev",directEndpointLabel:"لینکی ناوخۆیی سیستەم (لە قاسەی پارێزراودا)",directEndpointHint:"ئەم لینکە هەرگیز لە کۆدی ماڵپەڕەکە یان وێبگەڕی گشتی پیشان نادرێت.",allowDirectLanLabel:"ڕێگەدان بە کردنەوەی دەروازەی ناوخۆیی بۆ کارمەندە ڕێگەپێدراوەکان",idleLockLabel:"قوفڵبوونی خۆکار لە کاتی ناچالاکی",idleOff:"ناچالاک",idleMinutes:"خولەک",watermarkLabel:"پیشاندانی ناوی کارمەند لەسەر پەنجەرەی کاشێری (دژی وێنەگرتن)",killSwitchTitle:"قوفڵی خێرای هەموو سیستەم",killSwitchDesc:"بە یەک کلیک هەموو بەکارهێنەران (جگە لە ئەدمین) یەکسەر دادەخرێن.",lockSystemBtn:"داخستنی خێرای سیستەم",unlockSystemBtn:"کردنەوەی سیستەم",lockMessageLabel:"پەیامی داخستن",lockMessagePlaceholder:"سیستەم بە شێوەیەکی کاتی لە ژێر چاکسازیدایە...",saveVaultBtn:"پاشەکەوتکردنی قاسە و سکویرتی",revealEndpoint:"پیشاندان",hideEndpoint:"شاردنەوە",proxyGuideTitle:"بۆ شاردنەوەی ١٠٠٪ و کارکردن لەسەر هەموو ئامێرەکان:",proxyGuideStep1:"١. فایلی cloudflare-worker/drugs-proxy-worker.js لەسەر Cloudflare دابنێ و UPSTREAM_ORIGIN وەک Secret تۆمار بکە.",proxyGuideStep2:"٢. لەسەر کۆمپیوتەری مەخزەن Cloudflare Tunnel (cloudflared) دابمەزرێنە بۆ بەستنەوەی سێرڤەرە ناوخۆییەکە بێ کردنەوەی پۆرت.",proxyGuideStep3:"٣. لینکی HTTPS ی Worker ەکە لە خانەی سەرەوە دابنێ — لەوە بەدوا هیچ کەس ناتوانێت لینکی ڕاستەقینە بدۆزێتەوە.",rulesHintTitle:"یاسای داتابەیس (زۆر گرنگ)",rulesHintBody:"فایلی drugs-database.rules.json بخەرە ناو Firebase Console → Realtime Database → Rules و Publish بکە.",actLogin:"چوونەژوورەوە",actLogout:"دەرچوون",actIdleLock:"قوفڵی ناچالاکی",actWorkspaceOpen:"کردنەوەی سیستەمی کاشێری",actWorkspaceBlocked:"هەوڵی ڕێگەپێنەدراو",actUserCreate:"دروستکردنی بەکارهێنەر",actUserUpdate:"دەستکاری بەکارهێنەر",actUserBlock:"بلۆککردنی بەکارهێنەر",actUserUnblock:"لابردنی بلۆک",actUserDelete:"سڕینەوەی بەکارهێنەر",actSessionKick:"دەرکردنی دانیشتن",actVaultUpdate:"نوێکردنەوەی قاسە",actSystemLock:"داخستنی خێرا",actSystemUnlock:"کردنەوەی سیستەم",actAnnouncementPost:"بڵاوکردنەوەی ئاگاداری",actAnnouncementDelete:"سڕینەوەی ئاگاداری",enabledText:"چالاکە",disabledText:"ناچالاکە"},Ik={brand:"درەگس",portalSubtitle:"درەگس",loginHeading:"تسجيل الدخول",loginSub:"الدخول مقتصر على الحسابات المصرّح لها فقط.",loginIdLabel:"اسم المستخدم أو البريد الإلكتروني",loginIdPlaceholder:"username أو email",passwordLabel:"كلمة المرور",passwordPlaceholder:"••••••••",signInBtn:"دخول",signingIn:"جاري التحقق...",signInGoogle:"الدخول عبر Google",forgotPassword:"نسيت كلمة المرور؟",resetSent:"تم إرسال رابط إعادة تعيين كلمة المرور.",showPassword:"إظهار",hidePassword:"إخفاء",signOut:"تسجيل الخروج",installApp:"تثبيت التطبيق",iosInstallTitle:"التثبيت على iPhone / iPad",iosInstallStep1:"١. اضغط زر المشاركة (Share) في Safari.",iosInstallStep2:"٢. اختر إضافة إلى الشاشة الرئيسية (Add to Home Screen).",close:"إغلاق",cancel:"إلغاء",save:"حفظ",saving:"جاري الحفظ...",saved:"تم الحفظ",delete:"حذف",confirm:"تأكيد",searchPlaceholder:"بحث بالاسم أو المستخدم أو الدور...",allFilter:"الكل",activeLabel:"نشط",blockedLabel:"محظور",noData:"لا توجد بيانات",loading:"يرجى الانتظار...",lightMode:"الوضع الفاتح",darkMode:"الوضع الداكن",errInvalidCreds:"اسم المستخدم أو كلمة المرور غير صحيحة.",errTooManyAttempts:"محاولات خاطئة كثيرة. يرجى الانتظار قليلاً.",errBlockedAccount:"هذا الحساب محظور. راجع مسؤول النظام.",errNotAuthorized:"هذا الحساب غير مصرّح له بالدخول.",errSystemLocked:"النظام مغلق مؤقتاً من قبل المسؤول.",errShiftClosed:"أنت خارج ساعات الدوام المحددة.",errForcedLogout:"تم إيقاف حسابك أو إنهاء الجلسة من قبل المسؤول.",errIdleLocked:"تم قفل الجلسة تلقائياً بسبب الخمول.",errGeneric:"حدث خطأ، يرجى المحاولة مرة أخرى.",cooldownWait:"انتظر",navPortal:"الرئيسية",navWorkspace:"نظام الكاشير",navUsers:"المستخدمون",navAudit:"سجل المراقبة",navVault:"الخزنة والأمان",welcomePrefix:"مرحباً،",yourRole:"صلاحيتك",securityStatus:"حالة الحماية",protectedLabel:"محمي",lockedLabel:"مقفل",openSystemBtn:"فتح نظام الكاشير",openSystemDesc:"الوصول الآمن إلى نظام المذخر وفق دورك المحدد.",noLaunchPerm:"دورك الحالي لا يملك صلاحية فتح نظام الكاشير.",permissionsTitle:"صلاحياتك",announcementsTitle:"التنبيهات",announcementsEmpty:"لا توجد تنبيهات جديدة.",addAnnouncement:"إضافة تنبيه",announcementTitleLabel:"العنوان",announcementBodyLabel:"المحتوى",quickStatsUsers:"إجمالي المستخدمين",quickStatsActive:"نشط",quickStatsBlocked:"محظور",quickStatsSessions:"جلسات نشطة",workspaceTitle:"نظام كاشير المذخر",workspaceProxyHint:"يتم الاتصال عبر بوابة محمية ومخفية — لا يتم كشف أي رابط داخلي.",workspaceNotConfigured:"لم يتم تفعيل بوابة النظام بعد من قبل المسؤول.",workspaceNotConfiguredAdmin:"انتقل إلى قسم «الخزنة والأمان» لإعداد رابط البروكسي أو العنوان الداخلي.",workspaceLanNotice:"وضع الشبكة الداخلية (يعمل داخل شبكة المذخر فقط). الرابط غير موجود في كود الموقع.",workspaceLaunchNewTab:"فتح آمن",workspaceReload:"تحديث",workspaceFullscreen:"ملء الشاشة",workspaceExitFullscreen:"إنهاء ملء الشاشة",workspaceHidePreview:"إخفاء النافذة",workspaceShowPreview:"فتح داخل التطبيق",workspaceSecurityNote:"يتم تسجيل كل دخول وفتح للنظام باسمك ووقتك في سجل المراقبة.",workspaceDirectOpenConfirm:"هل تريد فتح البوابة الداخلية؟",workspaceDirectOpenWarning:"هذا الوضع يعمل فقط داخل شبكة Wi-Fi الخاصة بالمذخر ويتم تسجيله في سجل المراقبة.",workspaceSessionActive:"الجلسة الآمنة نشطة",usersTitle:"إدارة المستخدمين و ١٠ أدوار",usersSubtitle:"إضافة، تعديل الدور والصلاحيات، الحظر الفوري، وطرد الجلسات.",addUserBtn:"إضافة مستخدم",editUserTitle:"تعديل مستخدم",createUserTitle:"إنشاء مستخدم جديد",fullNameLabel:"الاسم الكامل",usernameLabel:"اسم المستخدم",usernameHint:"أحرف إنجليزية وأرقام فقط (مثال: ahmed1)",phoneLabel:"رقم الهاتف (اختياري)",noteLabel:"ملاحظة (اختياري)",roleLabel:"دور الموظف (١٠ أدوار)",shiftLabel:"وقت الدوام (اختياري)",shiftOptional:"اتركه فارغاً للدخول ٢٤ ساعة",shiftFrom:"من الساعة",shiftTo:"إلى الساعة",blockUser:"حظر",unblockUser:"إلغاء الحظر",blockReasonPrompt:"سبب الحظر (اختياري):",kickSession:"إنهاء الجلسة",deleteUser:"حذف السجل",deleteUserConfirm:"هل تريد إزالة هذا المستخدم من القائمة؟",resetRolePerms:"إعادة لصلاحيات الدور الافتراضية",customPermsTitle:"الصلاحيات التفصيلية",lastLogin:"آخر دخول",neverLoggedIn:"لم يدخل بعد",onlineNow:"متصل الآن",editBtn:"تعديل",filterRole:"تصفية الدور",totalStaff:"مستخدم",userCreatedOk:"تم إنشاء المستخدم بنجاح.",userUpdatedOk:"تم تحديث بيانات المستخدم.",permCanLaunchWorkspace:"فتح نظام الكاشير",permCanEmbeddedView:"العرض داخل بوابة البروكسي",permCanSales:"المبيعات والفواتير",permCanInventory:"إدارة المخزن والكميات",permCanPurchasing:"المشتريات والموردون",permCanFinance:"المحاسبة والمالية",permCanReports:"عرض التقارير",permCanExport:"الطباعة والتصدير",permCanViewAudit:"عرض سجل المراقبة",permCanManageSessions:"إدارة الجلسات النشطة",roleRootAdmin:"المسؤول الرئيسي",roleSuperManager:"١. المدير العام",roleSuperManagerDesc:"جميع الصلاحيات الإدارية والرقابية دون تعديل خزنة المسؤول.",roleBranchManager:"٢. مدير الفرع",roleBranchManagerDesc:"المبيعات، المخزن، المالية، التقارير وسجل المراقبة.",roleSeniorCashier:"٣. الكاشير الرئيسي",roleSeniorCashierDesc:"الكاشير، المبيعات، المخزن، التقارير والتصدير.",roleCashier:"٤. كاشير",roleCashierDesc:"المبيعات وإصدار الفواتير فقط.",roleWarehouseKeeper:"٥. أمين المخزن",roleWarehouseKeeperDesc:"المخزن، المشتريات، الصلاحية والتقارير.",roleSalesRep:"٦. مندوب مبيعات",roleSalesRepDesc:"المبيعات ومعاينة توفر المواد.",roleAccountant:"٧. محاسب",roleAccountantDesc:"المالية، المشتريات، التقارير والطباعة.",roleAuditor:"٨. مدقق / مراقب",roleAuditorDesc:"عرض القراءة فقط للبيانات والمالية وسجل المراقبة.",roleDataEntry:"٩. مدخل بيانات",roleDataEntryDesc:"إدخال المواد والمشتريات بدون مالية أو تصدير.",roleViewer:"١٠. مشاهد",roleViewerDesc:"عرض التقارير الأساسية فقط بدون فتح الكاشير.",auditTitle:"سجل المراقبة والجلسات",auditSubtitle:"جميع عمليات الدخول، فتح الكاشير، الحظر والتغييرات.",clearOldLogs:"مسح السجل",clearLogsConfirm:"هل تريد مسح جميع سجلات المراقبة؟",activeSessionsTitle:"الأجهزة النشطة",activeSessionsEmpty:"لا توجد جلسات أخرى نشطة.",revokeAllSessions:"إنهاء جميع الجلسات",vaultTitle:"الخزنة وإعدادات الأمان",vaultSubtitle:"تُحفظ الإعدادات هنا فقط ولا تُكتب أبداً داخل كود الموقع.",portalNameLabel:"اسم البوابة",orgNameLabel:"اسم المذخر / الشركة",gatewayModeLabel:"طريقة ربط النظام",modeProxyTitle:"بروكسي آمن ومخفي (موصى به)",modeProxyDesc:"يخفي الرابط الداخلي بالكامل ويعمل على جميع الأجهزة ومن خارج الشبكة (HTTPS).",modeLanTitle:"دخول داخلي (شبكة المذخر فقط)",modeLanDesc:"يُحفظ العنوان في خزنة قاعدة البيانات ولا يعمل خارج الشبكة المحلية.",proxyOriginLabel:"رابط Cloudflare Worker (HTTPS)",proxyOriginHint:"مثال: https://drugs-gateway.yourname.workers.dev",directEndpointLabel:"العنوان الداخلي للنظام (محمي في الخزنة)",directEndpointHint:"هذا العنوان لا يظهر في الكود المصدري للموقع.",allowDirectLanLabel:"السماح بفتح البوابة الداخلية للمستخدمين المصرّح لهم",idleLockLabel:"قفل تلقائي عند الخمول",idleOff:"معطل",idleMinutes:"دقيقة",watermarkLabel:"إظهار علامة مائية باسم المستخدم فوق الكاشير",killSwitchTitle:"القفل الطارئ للنظام",killSwitchDesc:"إغلاق وصول جميع المستخدمين فوراً بنقرة واحدة (باستثناء المسؤول).",lockSystemBtn:"قفل النظام فوراً",unlockSystemBtn:"إلغاء القفل",lockMessageLabel:"رسالة الإغلاق",lockMessagePlaceholder:"النظام مغلق مؤقتاً للصيانة...",saveVaultBtn:"حفظ إعدادات الخزنة والأمان",revealEndpoint:"إظهار",hideEndpoint:"إخفاء",proxyGuideTitle:"لإخفاء الرابط ١٠٠٪ والعمل على جميع الأجهزة:",proxyGuideStep1:"١. انشر cloudflare-worker/drugs-proxy-worker.js وأضف UPSTREAM_ORIGIN كمتغير سري.",proxyGuideStep2:"٢. ثبّت Cloudflare Tunnel على جهاز المذخر لربط السيرفر الداخلي بأمان دون فتح منافذ.",proxyGuideStep3:"٣. ضع رابط HTTPS الخاص بـ Worker في الحقل أعلاه.",rulesHintTitle:"قواعد قاعدة البيانات",rulesHintBody:"ضع محتوى drugs-database.rules.json في Firebase Console → Realtime Database → Rules ثم اضغط Publish.",actLogin:"تسجيل دخول",actLogout:"تسجيل خروج",actIdleLock:"قفل الخمول",actWorkspaceOpen:"فتح نظام الكاشير",actWorkspaceBlocked:"محاولة غير مصرّح بها",actUserCreate:"إنشاء مستخدم",actUserUpdate:"تعديل مستخدم",actUserBlock:"حظر مستخدم",actUserUnblock:"إلغاء حظر",actUserDelete:"حذف مستخدم",actSessionKick:"إنهاء جلسة",actVaultUpdate:"تحديث الخزنة",actSystemLock:"قفل طارئ",actSystemUnlock:"فتح النظام",actAnnouncementPost:"نشر تنبيه",actAnnouncementDelete:"حذف تنبيه",enabledText:"مفعّل",disabledText:"معطّل"},Tk={brand:"Drugs",portalSubtitle:"Drugs",loginHeading:"Sign In",loginSub:"Access is restricted to authorized accounts only.",loginIdLabel:"Username or Email",loginIdPlaceholder:"username or email",passwordLabel:"Password",passwordPlaceholder:"••••••••",signInBtn:"Sign In",signingIn:"Verifying...",signInGoogle:"Continue with Google",forgotPassword:"Forgot password?",resetSent:"Password reset email sent.",showPassword:"Show",hidePassword:"Hide",signOut:"Sign Out",installApp:"Install App",iosInstallTitle:"Install on iPhone / iPad",iosInstallStep1:"1. Tap the Share button in Safari.",iosInstallStep2:"2. Scroll and tap Add to Home Screen.",close:"Close",cancel:"Cancel",save:"Save",saving:"Saving...",saved:"Saved",delete:"Delete",confirm:"Confirm",searchPlaceholder:"Search by name, username, or role...",allFilter:"All",activeLabel:"Active",blockedLabel:"Blocked",noData:"No records found",loading:"Loading...",lightMode:"Light Mode",darkMode:"Dark Mode",errInvalidCreds:"Invalid username or password.",errTooManyAttempts:"Too many failed attempts. Please wait briefly.",errBlockedAccount:"This account is blocked. Contact the administrator.",errNotAuthorized:"This account is not authorized to access this portal.",errSystemLocked:"The portal is temporarily locked by the administrator.",errShiftClosed:"You are outside your assigned shift hours.",errForcedLogout:"Your account was suspended or your session was revoked.",errIdleLocked:"Session locked automatically due to inactivity.",errGeneric:"Something went wrong. Please try again.",cooldownWait:"Wait",navPortal:"Overview",navWorkspace:"Cashier System",navUsers:"Users",navAudit:"Audit Log",navVault:"Vault & Security",welcomePrefix:"Welcome,",yourRole:"Your Role",securityStatus:"Security Status",protectedLabel:"Protected",lockedLabel:"Locked",openSystemBtn:"Open Cashier System",openSystemDesc:"Launch the protected pharmacy depot workspace according to your role.",noLaunchPerm:"Your role does not have permission to launch the cashier system.",permissionsTitle:"Your Permissions",announcementsTitle:"Announcements",announcementsEmpty:"No announcements yet.",addAnnouncement:"Post Notice",announcementTitleLabel:"Title",announcementBodyLabel:"Message",quickStatsUsers:"Total Users",quickStatsActive:"Active",quickStatsBlocked:"Blocked",quickStatsSessions:"Active Sessions",workspaceTitle:"Depot Cashier Workspace",workspaceProxyHint:"Traffic routes through a masked HTTPS gateway — internal addresses stay hidden.",workspaceNotConfigured:"The gateway has not been configured by the administrator yet.",workspaceNotConfiguredAdmin:"Open Vault & Security to configure your masked proxy Worker or internal endpoint.",workspaceLanNotice:"Internal network mode (pharmacy Wi-Fi only). The endpoint is never embedded in client source code.",workspaceLaunchNewTab:"Open Securely",workspaceReload:"Reload",workspaceFullscreen:"Fullscreen",workspaceExitFullscreen:"Exit Fullscreen",workspaceHidePreview:"Close Frame",workspaceShowPreview:"Open Inside App",workspaceSecurityNote:"Every workspace launch is recorded with your account and timestamp.",workspaceDirectOpenConfirm:"Open internal gateway?",workspaceDirectOpenWarning:"Only reachable on the pharmacy LAN and logged in the audit trail.",workspaceSessionActive:"Protected session active",usersTitle:"User Management & 10 Roles",usersSubtitle:"Create accounts, assign roles, fine-tune permissions, block instantly, or revoke sessions.",addUserBtn:"Add User",editUserTitle:"Edit User",createUserTitle:"Create New User",fullNameLabel:"Full Name",usernameLabel:"Username",usernameHint:"English letters and digits only (e.g. ahmed1)",phoneLabel:"Phone (optional)",noteLabel:"Note (optional)",roleLabel:"Role (10 Roles)",shiftLabel:"Shift Window (optional)",shiftOptional:"Leave blank for 24/7 access",shiftFrom:"From Hour",shiftTo:"To Hour",blockUser:"Block",unblockUser:"Unblock",blockReasonPrompt:"Reason for blocking (optional):",kickSession:"Revoke Session",deleteUser:"Delete Record",deleteUserConfirm:"Remove this user record and revoke access?",resetRolePerms:"Reset to Role Defaults",customPermsTitle:"Granular Permissions",lastLogin:"Last Sign In",neverLoggedIn:"Never signed in",onlineNow:"Online",editBtn:"Edit",filterRole:"Role Filter",totalStaff:"users",userCreatedOk:"User account created successfully.",userUpdatedOk:"User profile updated.",permCanLaunchWorkspace:"Launch Cashier System",permCanEmbeddedView:"Embedded Masked Proxy View",permCanSales:"Sales & Invoicing (POS)",permCanInventory:"Inventory & Stock",permCanPurchasing:"Purchasing & Suppliers",permCanFinance:"Accounting & Finance",permCanReports:"View Reports",permCanExport:"Print & Export Data",permCanViewAudit:"View Audit Trail",permCanManageSessions:"Manage Active Sessions",roleRootAdmin:"Root Administrator",roleSuperManager:"1. General Manager",roleSuperManagerDesc:"Full operational and audit control without changing Admin vault settings.",roleBranchManager:"2. Branch Manager",roleBranchManagerDesc:"Sales, inventory, finance, reports, and audit visibility.",roleSeniorCashier:"3. Senior Cashier",roleSeniorCashierDesc:"POS sales, inventory lookup, reports, and export.",roleCashier:"4. Cashier",roleCashierDesc:"Point-of-sale billing and invoices only.",roleWarehouseKeeper:"5. Warehouse Keeper",roleWarehouseKeeperDesc:"Inventory, purchasing, batches, expiry, and reports.",roleSalesRep:"6. Sales Representative",roleSalesRepDesc:"Orders and stock availability access.",roleAccountant:"7. Accountant",roleAccountantDesc:"Finance, purchasing, reports, and export.",roleAuditor:"8. Auditor",roleAuditorDesc:"Read-only access to finance, stock reports, and audit logs.",roleDataEntry:"9. Data Entry Clerk",roleDataEntryDesc:"Item and purchase entry without finance or export rights.",roleViewer:"10. Viewer",roleViewerDesc:"Read-only summary reports without launching cashier workspace.",auditTitle:"Audit Log & Active Sessions",auditSubtitle:"Track every login, launch, block, role update, and vault change.",clearOldLogs:"Clear Logs",clearLogsConfirm:"Delete all audit log entries?",activeSessionsTitle:"Active Devices",activeSessionsEmpty:"No other active sessions.",revokeAllSessions:"Revoke All",vaultTitle:"Vault & Security Settings",vaultSubtitle:"Connection endpoints are stored safely in the Vault — never hardcoded in frontend source.",portalNameLabel:"Portal Name",orgNameLabel:"Depot / Organization Name",gatewayModeLabel:"Connection Mode",modeProxyTitle:"Masked HTTPS Proxy (Recommended)",modeProxyDesc:"Fully hides internal address and works on every device outside the LAN.",modeLanTitle:"Internal LAN Handoff (Wi-Fi Only)",modeLanDesc:"Endpoint stays in protected database rules and only works inside the depot network.",proxyOriginLabel:"Cloudflare Worker Origin (HTTPS)",proxyOriginHint:"Example: https://drugs-gateway.yourname.workers.dev",directEndpointLabel:"Internal System Endpoint (Vault Protected)",directEndpointHint:"Never exposed in source code or public web pages.",allowDirectLanLabel:"Allow internal handoff for authorized staff",idleLockLabel:"Auto-lock on inactivity",idleOff:"Disabled",idleMinutes:"min",watermarkLabel:"Show user watermark over workspace",killSwitchTitle:"Emergency System Lock",killSwitchDesc:"Immediately lock out all non-admin users with one click.",lockSystemBtn:"Lock System Now",unlockSystemBtn:"Unlock System",lockMessageLabel:"Lock Message",lockMessagePlaceholder:"The system is temporarily paused for maintenance.",saveVaultBtn:"Save Vault Settings",revealEndpoint:"Reveal",hideEndpoint:"Hide",proxyGuideTitle:"To hide the endpoint 100% and access from all devices:",proxyGuideStep1:"1. Deploy cloudflare-worker/drugs-proxy-worker.js and store UPSTREAM_ORIGIN as a Worker secret.",proxyGuideStep2:"2. Run Cloudflare Tunnel (cloudflared) on the depot host so no router ports are opened.",proxyGuideStep3:"3. Paste the HTTPS Worker URL above — the internal address is never revealed.",rulesHintTitle:"Database Security Rules",rulesHintBody:"Publish drugs-database.rules.json inside Firebase Console → Realtime Database → Rules.",actLogin:"Sign In",actLogout:"Sign Out",actIdleLock:"Idle Lock",actWorkspaceOpen:"Workspace Opened",actWorkspaceBlocked:"Access Denied",actUserCreate:"User Created",actUserUpdate:"User Updated",actUserBlock:"User Blocked",actUserUnblock:"User Unblocked",actUserDelete:"User Deleted",actSessionKick:"Session Revoked",actVaultUpdate:"Vault Updated",actSystemLock:"System Locked",actSystemUnlock:"System Unlocked",actAnnouncementPost:"Notice Posted",actAnnouncementDelete:"Notice Deleted",enabledText:"Enabled",disabledText:"Disabled"},xk={ku:Ck,ar:Ik,en:Tk},Eu=["canLaunchWorkspace","canEmbeddedView","canSales","canInventory","canPurchasing","canFinance","canReports","canExport","canViewAudit","canManageSessions"],Jo=[{id:"super_manager",level:10,labelKey:"roleSuperManager",descKey:"roleSuperManagerDesc",accent:"#0f766e",defaultPermissions:{canLaunchWorkspace:!0,canEmbeddedView:!0,canSales:!0,canInventory:!0,canPurchasing:!0,canFinance:!0,canReports:!0,canExport:!0,canViewAudit:!0,canManageSessions:!0}},{id:"branch_manager",level:9,labelKey:"roleBranchManager",descKey:"roleBranchManagerDesc",accent:"#0d9488",defaultPermissions:{canLaunchWorkspace:!0,canEmbeddedView:!0,canSales:!0,canInventory:!0,canPurchasing:!0,canFinance:!0,canReports:!0,canExport:!0,canViewAudit:!0,canManageSessions:!1}},{id:"senior_cashier",level:8,labelKey:"roleSeniorCashier",descKey:"roleSeniorCashierDesc",accent:"#0369a1",defaultPermissions:{canLaunchWorkspace:!0,canEmbeddedView:!0,canSales:!0,canInventory:!0,canPurchasing:!1,canFinance:!1,canReports:!0,canExport:!0,canViewAudit:!1,canManageSessions:!1}},{id:"cashier",level:7,labelKey:"roleCashier",descKey:"roleCashierDesc",accent:"#0284c7",defaultPermissions:{canLaunchWorkspace:!0,canEmbeddedView:!0,canSales:!0,canInventory:!1,canPurchasing:!1,canFinance:!1,canReports:!1,canExport:!1,canViewAudit:!1,canManageSessions:!1}},{id:"warehouse_keeper",level:6,labelKey:"roleWarehouseKeeper",descKey:"roleWarehouseKeeperDesc",accent:"#15803d",defaultPermissions:{canLaunchWorkspace:!0,canEmbeddedView:!0,canSales:!1,canInventory:!0,canPurchasing:!0,canFinance:!1,canReports:!0,canExport:!1,canViewAudit:!1,canManageSessions:!1}},{id:"sales_rep",level:5,labelKey:"roleSalesRep",descKey:"roleSalesRepDesc",accent:"#4f46e5",defaultPermissions:{canLaunchWorkspace:!0,canEmbeddedView:!0,canSales:!0,canInventory:!0,canPurchasing:!1,canFinance:!1,canReports:!1,canExport:!1,canViewAudit:!1,canManageSessions:!1}},{id:"accountant",level:4,labelKey:"roleAccountant",descKey:"roleAccountantDesc",accent:"#b45309",defaultPermissions:{canLaunchWorkspace:!0,canEmbeddedView:!0,canSales:!1,canInventory:!1,canPurchasing:!0,canFinance:!0,canReports:!0,canExport:!0,canViewAudit:!1,canManageSessions:!1}},{id:"auditor",level:3,labelKey:"roleAuditor",descKey:"roleAuditorDesc",accent:"#6d28d9",defaultPermissions:{canLaunchWorkspace:!1,canEmbeddedView:!1,canSales:!1,canInventory:!0,canPurchasing:!1,canFinance:!0,canReports:!0,canExport:!0,canViewAudit:!0,canManageSessions:!1}},{id:"data_entry",level:2,labelKey:"roleDataEntry",descKey:"roleDataEntryDesc",accent:"#475569",defaultPermissions:{canLaunchWorkspace:!0,canEmbeddedView:!0,canSales:!1,canInventory:!0,canPurchasing:!0,canFinance:!1,canReports:!1,canExport:!1,canViewAudit:!1,canManageSessions:!1}},{id:"viewer",level:1,labelKey:"roleViewer",descKey:"roleViewerDesc",accent:"#64748b",defaultPermissions:{canLaunchWorkspace:!1,canEmbeddedView:!1,canSales:!1,canInventory:!1,canPurchasing:!1,canFinance:!1,canReports:!0,canExport:!1,canViewAudit:!1,canManageSessions:!1}}],ke=Jo.reduce((t,e)=>(t[e.id]=e,t),{}),Nk={canLaunchWorkspace:!0,canEmbeddedView:!0,canSales:!0,canInventory:!0,canPurchasing:!0,canFinance:!0,canReports:!0,canExport:!0,canViewAudit:!0,canManageSessions:!0},Ls={mode:"proxy",proxyOrigin:"",directEndpoint:"",allowDirectLan:!1,systemLocked:!1,lockMessage:"",idleLockMinutes:15,watermarkEnabled:!0},Os={portalName:"درەگس",organizationName:"درەگس"};var cp={};/**
 * @license
 * Copyright 2017 Google LLC
 *
 * Licensed under the Apache License, Version 2.0 (the "License");
 * you may not use this file except in compliance with the License.
 * You may obtain a copy of the License at
 *
 *   http://www.apache.org/licenses/LICENSE-2.0
 *
 * Unless required by applicable law or agreed to in writing, software
 * distributed under the License is distributed on an "AS IS" BASIS,
 * WITHOUT WARRANTIES OR CONDITIONS OF ANY KIND, either express or implied.
 * See the License for the specific language governing permissions and
 * limitations under the License.
 */const tv={NODE_ADMIN:!1,SDK_VERSION:"${JSCORE_VERSION}"};/**
 * @license
 * Copyright 2017 Google LLC
 *
 * Licensed under the Apache License, Version 2.0 (the "License");
 * you may not use this file except in compliance with the License.
 * You may obtain a copy of the License at
 *
 *   http://www.apache.org/licenses/LICENSE-2.0
 *
 * Unless required by applicable law or agreed to in writing, software
 * distributed under the License is distributed on an "AS IS" BASIS,
 * WITHOUT WARRANTIES OR CONDITIONS OF ANY KIND, either express or implied.
 * See the License for the specific language governing permissions and
 * limitations under the License.
 */const T=function(t,e){if(!t)throw Ci(e)},Ci=function(t){return new Error("Firebase Database ("+tv.SDK_VERSION+") INTERNAL ASSERT FAILED: "+t)};/**
 * @license
 * Copyright 2017 Google LLC
 *
 * Licensed under the Apache License, Version 2.0 (the "License");
 * you may not use this file except in compliance with the License.
 * You may obtain a copy of the License at
 *
 *   http://www.apache.org/licenses/LICENSE-2.0
 *
 * Unless required by applicable law or agreed to in writing, software
 * distributed under the License is distributed on an "AS IS" BASIS,
 * WITHOUT WARRANTIES OR CONDITIONS OF ANY KIND, either express or implied.
 * See the License for the specific language governing permissions and
 * limitations under the License.
 */const nv=function(t){const e=[];let n=0;for(let r=0;r<t.length;r++){let i=t.charCodeAt(r);i<128?e[n++]=i:i<2048?(e[n++]=i>>6|192,e[n++]=i&63|128):(i&64512)===55296&&r+1<t.length&&(t.charCodeAt(r+1)&64512)===56320?(i=65536+((i&1023)<<10)+(t.charCodeAt(++r)&1023),e[n++]=i>>18|240,e[n++]=i>>12&63|128,e[n++]=i>>6&63|128,e[n++]=i&63|128):(e[n++]=i>>12|224,e[n++]=i>>6&63|128,e[n++]=i&63|128)}return e},bk=function(t){const e=[];let n=0,r=0;for(;n<t.length;){const i=t[n++];if(i<128)e[r++]=String.fromCharCode(i);else if(i>191&&i<224){const s=t[n++];e[r++]=String.fromCharCode((i&31)<<6|s&63)}else if(i>239&&i<365){const s=t[n++],o=t[n++],a=t[n++],l=((i&7)<<18|(s&63)<<12|(o&63)<<6|a&63)-65536;e[r++]=String.fromCharCode(55296+(l>>10)),e[r++]=String.fromCharCode(56320+(l&1023))}else{const s=t[n++],o=t[n++];e[r++]=String.fromCharCode((i&15)<<12|(s&63)<<6|o&63)}}return e.join("")},Gd={byteToCharMap_:null,charToByteMap_:null,byteToCharMapWebSafe_:null,charToByteMapWebSafe_:null,ENCODED_VALS_BASE:"ABCDEFGHIJKLMNOPQRSTUVWXYZabcdefghijklmnopqrstuvwxyz0123456789",get ENCODED_VALS(){return this.ENCODED_VALS_BASE+"+/="},get ENCODED_VALS_WEBSAFE(){return this.ENCODED_VALS_BASE+"-_."},HAS_NATIVE_SUPPORT:typeof atob=="function",encodeByteArray(t,e){if(!Array.isArray(t))throw Error("encodeByteArray takes an array as a parameter");this.init_();const n=e?this.byteToCharMapWebSafe_:this.byteToCharMap_,r=[];for(let i=0;i<t.length;i+=3){const s=t[i],o=i+1<t.length,a=o?t[i+1]:0,l=i+2<t.length,u=l?t[i+2]:0,d=s>>2,h=(s&3)<<4|a>>4;let f=(a&15)<<2|u>>6,y=u&63;l||(y=64,o||(f=64)),r.push(n[d],n[h],n[f],n[y])}return r.join("")},encodeString(t,e){return this.HAS_NATIVE_SUPPORT&&!e?btoa(t):this.encodeByteArray(nv(t),e)},decodeString(t,e){return this.HAS_NATIVE_SUPPORT&&!e?atob(t):bk(this.decodeStringToByteArray(t,e))},decodeStringToByteArray(t,e){this.init_();const n=e?this.charToByteMapWebSafe_:this.charToByteMap_,r=[];for(let i=0;i<t.length;){const s=n[t.charAt(i++)],a=i<t.length?n[t.charAt(i)]:0;++i;const u=i<t.length?n[t.charAt(i)]:64;++i;const h=i<t.length?n[t.charAt(i)]:64;if(++i,s==null||a==null||u==null||h==null)throw new Pk;const f=s<<2|a>>4;if(r.push(f),u!==64){const y=a<<4&240|u>>2;if(r.push(y),h!==64){const _=u<<6&192|h;r.push(_)}}}return r},init_(){if(!this.byteToCharMap_){this.byteToCharMap_={},this.charToByteMap_={},this.byteToCharMapWebSafe_={},this.charToByteMapWebSafe_={};for(let t=0;t<this.ENCODED_VALS.length;t++)this.byteToCharMap_[t]=this.ENCODED_VALS.charAt(t),this.charToByteMap_[this.byteToCharMap_[t]]=t,this.byteToCharMapWebSafe_[t]=this.ENCODED_VALS_WEBSAFE.charAt(t),this.charToByteMapWebSafe_[this.byteToCharMapWebSafe_[t]]=t,t>=this.ENCODED_VALS_BASE.length&&(this.charToByteMap_[this.ENCODED_VALS_WEBSAFE.charAt(t)]=t,this.charToByteMapWebSafe_[this.ENCODED_VALS.charAt(t)]=t)}}};class Pk extends Error{constructor(){super(...arguments),this.name="DecodeBase64StringError"}}const rv=function(t){const e=nv(t);return Gd.encodeByteArray(e,!0)},ba=function(t){return rv(t).replace(/\./g,"")},Pa=function(t){try{return Gd.decodeString(t,!0)}catch(e){console.error("base64Decode failed: ",e)}return null};/**
 * @license
 * Copyright 2017 Google LLC
 *
 * Licensed under the Apache License, Version 2.0 (the "License");
 * you may not use this file except in compliance with the License.
 * You may obtain a copy of the License at
 *
 *   http://www.apache.org/licenses/LICENSE-2.0
 *
 * Unless required by applicable law or agreed to in writing, software
 * distributed under the License is distributed on an "AS IS" BASIS,
 * WITHOUT WARRANTIES OR CONDITIONS OF ANY KIND, either express or implied.
 * See the License for the specific language governing permissions and
 * limitations under the License.
 */function Rk(t){return iv(void 0,t)}function iv(t,e){if(!(e instanceof Object))return e;switch(e.constructor){case Date:const n=e;return new Date(n.getTime());case Object:t===void 0&&(t={});break;case Array:t=[];break;default:return e}for(const n in e)!e.hasOwnProperty(n)||!Ak(n)||(t[n]=iv(t[n],e[n]));return t}function Ak(t){return t!=="__proto__"}/**
 * @license
 * Copyright 2022 Google LLC
 *
 * Licensed under the Apache License, Version 2.0 (the "License");
 * you may not use this file except in compliance with the License.
 * You may obtain a copy of the License at
 *
 *   http://www.apache.org/licenses/LICENSE-2.0
 *
 * Unless required by applicable law or agreed to in writing, software
 * distributed under the License is distributed on an "AS IS" BASIS,
 * WITHOUT WARRANTIES OR CONDITIONS OF ANY KIND, either express or implied.
 * See the License for the specific language governing permissions and
 * limitations under the License.
 */function Lk(){if(typeof self<"u")return self;if(typeof window<"u")return window;if(typeof global<"u")return global;throw new Error("Unable to locate global object.")}/**
 * @license
 * Copyright 2022 Google LLC
 *
 * Licensed under the Apache License, Version 2.0 (the "License");
 * you may not use this file except in compliance with the License.
 * You may obtain a copy of the License at
 *
 *   http://www.apache.org/licenses/LICENSE-2.0
 *
 * Unless required by applicable law or agreed to in writing, software
 * distributed under the License is distributed on an "AS IS" BASIS,
 * WITHOUT WARRANTIES OR CONDITIONS OF ANY KIND, either express or implied.
 * See the License for the specific language governing permissions and
 * limitations under the License.
 */const Ok=()=>Lk().__FIREBASE_DEFAULTS__,Dk=()=>{if(typeof process>"u"||typeof cp>"u")return;const t=cp.__FIREBASE_DEFAULTS__;if(t)return JSON.parse(t)},Mk=()=>{if(typeof document>"u")return;let t;try{t=document.cookie.match(/__FIREBASE_DEFAULTS__=([^;]+)/)}catch{return}const e=t&&Pa(t[1]);return e&&JSON.parse(e)},Kd=()=>{try{return Ok()||Dk()||Mk()}catch(t){console.info(`Unable to get __FIREBASE_DEFAULTS__ due to: ${t}`);return}},sv=t=>{var e,n;return(n=(e=Kd())===null||e===void 0?void 0:e.emulatorHosts)===null||n===void 0?void 0:n[t]},jk=t=>{const e=sv(t);if(!e)return;const n=e.lastIndexOf(":");if(n<=0||n+1===e.length)throw new Error(`Invalid host ${e} with no separate hostname and port!`);const r=parseInt(e.substring(n+1),10);return e[0]==="["?[e.substring(1,n-1),r]:[e.substring(0,n),r]},ov=()=>{var t;return(t=Kd())===null||t===void 0?void 0:t.config},av=t=>{var e;return(e=Kd())===null||e===void 0?void 0:e[`_${t}`]};/**
 * @license
 * Copyright 2017 Google LLC
 *
 * Licensed under the Apache License, Version 2.0 (the "License");
 * you may not use this file except in compliance with the License.
 * You may obtain a copy of the License at
 *
 *   http://www.apache.org/licenses/LICENSE-2.0
 *
 * Unless required by applicable law or agreed to in writing, software
 * distributed under the License is distributed on an "AS IS" BASIS,
 * WITHOUT WARRANTIES OR CONDITIONS OF ANY KIND, either express or implied.
 * See the License for the specific language governing permissions and
 * limitations under the License.
 */class eo{constructor(){this.reject=()=>{},this.resolve=()=>{},this.promise=new Promise((e,n)=>{this.resolve=e,this.reject=n})}wrapCallback(e){return(n,r)=>{n?this.reject(n):this.resolve(r),typeof e=="function"&&(this.promise.catch(()=>{}),e.length===1?e(n):e(n,r))}}}/**
 * @license
 * Copyright 2021 Google LLC
 *
 * Licensed under the Apache License, Version 2.0 (the "License");
 * you may not use this file except in compliance with the License.
 * You may obtain a copy of the License at
 *
 *   http://www.apache.org/licenses/LICENSE-2.0
 *
 * Unless required by applicable law or agreed to in writing, software
 * distributed under the License is distributed on an "AS IS" BASIS,
 * WITHOUT WARRANTIES OR CONDITIONS OF ANY KIND, either express or implied.
 * See the License for the specific language governing permissions and
 * limitations under the License.
 */function Fk(t,e){if(t.uid)throw new Error('The "uid" field is no longer supported by mockUserToken. Please use "sub" instead for Firebase Auth User ID.');const n={alg:"none",type:"JWT"},r=e||"demo-project",i=t.iat||0,s=t.sub||t.user_id;if(!s)throw new Error("mockUserToken must contain 'sub' or 'user_id' field!");const o=Object.assign({iss:`https://securetoken.google.com/${r}`,aud:r,iat:i,exp:i+3600,auth_time:i,sub:s,user_id:s,firebase:{sign_in_provider:"custom",identities:{}}},t);return[ba(JSON.stringify(n)),ba(JSON.stringify(o)),""].join(".")}/**
 * @license
 * Copyright 2017 Google LLC
 *
 * Licensed under the Apache License, Version 2.0 (the "License");
 * you may not use this file except in compliance with the License.
 * You may obtain a copy of the License at
 *
 *   http://www.apache.org/licenses/LICENSE-2.0
 *
 * Unless required by applicable law or agreed to in writing, software
 * distributed under the License is distributed on an "AS IS" BASIS,
 * WITHOUT WARRANTIES OR CONDITIONS OF ANY KIND, either express or implied.
 * See the License for the specific language governing permissions and
 * limitations under the License.
 */function Ke(){return typeof navigator<"u"&&typeof navigator.userAgent=="string"?navigator.userAgent:""}function qd(){return typeof window<"u"&&!!(window.cordova||window.phonegap||window.PhoneGap)&&/ios|iphone|ipod|ipad|android|blackberry|iemobile/i.test(Ke())}function Uk(){return typeof navigator<"u"&&navigator.userAgent==="Cloudflare-Workers"}function Yd(){const t=typeof chrome=="object"?chrome.runtime:typeof browser=="object"?browser.runtime:void 0;return typeof t=="object"&&t.id!==void 0}function lv(){return typeof navigator=="object"&&navigator.product==="ReactNative"}function zk(){const t=Ke();return t.indexOf("MSIE ")>=0||t.indexOf("Trident/")>=0}function Wk(){return tv.NODE_ADMIN===!0}function Qd(){try{return typeof indexedDB=="object"}catch{return!1}}function Xd(){return new Promise((t,e)=>{try{let n=!0;const r="validate-browser-context-for-indexeddb-analytics-module",i=self.indexedDB.open(r);i.onsuccess=()=>{i.result.close(),n||self.indexedDB.deleteDatabase(r),t(!0)},i.onupgradeneeded=()=>{n=!1},i.onerror=()=>{var s;e(((s=i.error)===null||s===void 0?void 0:s.message)||"")}}catch(n){e(n)}})}function cv(){return!(typeof navigator>"u"||!navigator.cookieEnabled)}/**
 * @license
 * Copyright 2017 Google LLC
 *
 * Licensed under the Apache License, Version 2.0 (the "License");
 * you may not use this file except in compliance with the License.
 * You may obtain a copy of the License at
 *
 *   http://www.apache.org/licenses/LICENSE-2.0
 *
 * Unless required by applicable law or agreed to in writing, software
 * distributed under the License is distributed on an "AS IS" BASIS,
 * WITHOUT WARRANTIES OR CONDITIONS OF ANY KIND, either express or implied.
 * See the License for the specific language governing permissions and
 * limitations under the License.
 */const Vk="FirebaseError";class Gt extends Error{constructor(e,n,r){super(n),this.code=e,this.customData=r,this.name=Vk,Object.setPrototypeOf(this,Gt.prototype),Error.captureStackTrace&&Error.captureStackTrace(this,Nr.prototype.create)}}class Nr{constructor(e,n,r){this.service=e,this.serviceName=n,this.errors=r}create(e,...n){const r=n[0]||{},i=`${this.service}/${e}`,s=this.errors[e],o=s?Bk(s,r):"Error",a=`${this.serviceName}: ${o} (${i}).`;return new Gt(i,a,r)}}function Bk(t,e){return t.replace(Hk,(n,r)=>{const i=e[r];return i!=null?String(i):`<${r}?>`})}const Hk=/\{\$([^}]+)}/g;/**
 * @license
 * Copyright 2017 Google LLC
 *
 * Licensed under the Apache License, Version 2.0 (the "License");
 * you may not use this file except in compliance with the License.
 * You may obtain a copy of the License at
 *
 *   http://www.apache.org/licenses/LICENSE-2.0
 *
 * Unless required by applicable law or agreed to in writing, software
 * distributed under the License is distributed on an "AS IS" BASIS,
 * WITHOUT WARRANTIES OR CONDITIONS OF ANY KIND, either express or implied.
 * See the License for the specific language governing permissions and
 * limitations under the License.
 */function Ds(t){return JSON.parse(t)}function Ie(t){return JSON.stringify(t)}/**
 * @license
 * Copyright 2017 Google LLC
 *
 * Licensed under the Apache License, Version 2.0 (the "License");
 * you may not use this file except in compliance with the License.
 * You may obtain a copy of the License at
 *
 *   http://www.apache.org/licenses/LICENSE-2.0
 *
 * Unless required by applicable law or agreed to in writing, software
 * distributed under the License is distributed on an "AS IS" BASIS,
 * WITHOUT WARRANTIES OR CONDITIONS OF ANY KIND, either express or implied.
 * See the License for the specific language governing permissions and
 * limitations under the License.
 */const uv=function(t){let e={},n={},r={},i="";try{const s=t.split(".");e=Ds(Pa(s[0])||""),n=Ds(Pa(s[1])||""),i=s[2],r=n.d||{},delete n.d}catch{}return{header:e,claims:n,data:r,signature:i}},$k=function(t){const e=uv(t),n=e.claims;return!!n&&typeof n=="object"&&n.hasOwnProperty("iat")},Gk=function(t){const e=uv(t).claims;return typeof e=="object"&&e.admin===!0};/**
 * @license
 * Copyright 2017 Google LLC
 *
 * Licensed under the Apache License, Version 2.0 (the "License");
 * you may not use this file except in compliance with the License.
 * You may obtain a copy of the License at
 *
 *   http://www.apache.org/licenses/LICENSE-2.0
 *
 * Unless required by applicable law or agreed to in writing, software
 * distributed under the License is distributed on an "AS IS" BASIS,
 * WITHOUT WARRANTIES OR CONDITIONS OF ANY KIND, either express or implied.
 * See the License for the specific language governing permissions and
 * limitations under the License.
 */function Kt(t,e){return Object.prototype.hasOwnProperty.call(t,e)}function mi(t,e){if(Object.prototype.hasOwnProperty.call(t,e))return t[e]}function Cu(t){for(const e in t)if(Object.prototype.hasOwnProperty.call(t,e))return!1;return!0}function Ra(t,e,n){const r={};for(const i in t)Object.prototype.hasOwnProperty.call(t,i)&&(r[i]=e.call(n,t[i],i,t));return r}function Ms(t,e){if(t===e)return!0;const n=Object.keys(t),r=Object.keys(e);for(const i of n){if(!r.includes(i))return!1;const s=t[i],o=e[i];if(up(s)&&up(o)){if(!Ms(s,o))return!1}else if(s!==o)return!1}for(const i of r)if(!n.includes(i))return!1;return!0}function up(t){return t!==null&&typeof t=="object"}/**
 * @license
 * Copyright 2017 Google LLC
 *
 * Licensed under the Apache License, Version 2.0 (the "License");
 * you may not use this file except in compliance with the License.
 * You may obtain a copy of the License at
 *
 *   http://www.apache.org/licenses/LICENSE-2.0
 *
 * Unless required by applicable law or agreed to in writing, software
 * distributed under the License is distributed on an "AS IS" BASIS,
 * WITHOUT WARRANTIES OR CONDITIONS OF ANY KIND, either express or implied.
 * See the License for the specific language governing permissions and
 * limitations under the License.
 */function Ii(t){const e=[];for(const[n,r]of Object.entries(t))Array.isArray(r)?r.forEach(i=>{e.push(encodeURIComponent(n)+"="+encodeURIComponent(i))}):e.push(encodeURIComponent(n)+"="+encodeURIComponent(r));return e.length?"&"+e.join("&"):""}function Qi(t){const e={};return t.replace(/^\?/,"").split("&").forEach(r=>{if(r){const[i,s]=r.split("=");e[decodeURIComponent(i)]=decodeURIComponent(s)}}),e}function Xi(t){const e=t.indexOf("?");if(!e)return"";const n=t.indexOf("#",e);return t.substring(e,n>0?n:void 0)}/**
 * @license
 * Copyright 2017 Google LLC
 *
 * Licensed under the Apache License, Version 2.0 (the "License");
 * you may not use this file except in compliance with the License.
 * You may obtain a copy of the License at
 *
 *   http://www.apache.org/licenses/LICENSE-2.0
 *
 * Unless required by applicable law or agreed to in writing, software
 * distributed under the License is distributed on an "AS IS" BASIS,
 * WITHOUT WARRANTIES OR CONDITIONS OF ANY KIND, either express or implied.
 * See the License for the specific language governing permissions and
 * limitations under the License.
 */class Kk{constructor(){this.chain_=[],this.buf_=[],this.W_=[],this.pad_=[],this.inbuf_=0,this.total_=0,this.blockSize=512/8,this.pad_[0]=128;for(let e=1;e<this.blockSize;++e)this.pad_[e]=0;this.reset()}reset(){this.chain_[0]=1732584193,this.chain_[1]=4023233417,this.chain_[2]=2562383102,this.chain_[3]=271733878,this.chain_[4]=3285377520,this.inbuf_=0,this.total_=0}compress_(e,n){n||(n=0);const r=this.W_;if(typeof e=="string")for(let h=0;h<16;h++)r[h]=e.charCodeAt(n)<<24|e.charCodeAt(n+1)<<16|e.charCodeAt(n+2)<<8|e.charCodeAt(n+3),n+=4;else for(let h=0;h<16;h++)r[h]=e[n]<<24|e[n+1]<<16|e[n+2]<<8|e[n+3],n+=4;for(let h=16;h<80;h++){const f=r[h-3]^r[h-8]^r[h-14]^r[h-16];r[h]=(f<<1|f>>>31)&4294967295}let i=this.chain_[0],s=this.chain_[1],o=this.chain_[2],a=this.chain_[3],l=this.chain_[4],u,d;for(let h=0;h<80;h++){h<40?h<20?(u=a^s&(o^a),d=1518500249):(u=s^o^a,d=1859775393):h<60?(u=s&o|a&(s|o),d=2400959708):(u=s^o^a,d=3395469782);const f=(i<<5|i>>>27)+u+l+d+r[h]&4294967295;l=a,a=o,o=(s<<30|s>>>2)&4294967295,s=i,i=f}this.chain_[0]=this.chain_[0]+i&4294967295,this.chain_[1]=this.chain_[1]+s&4294967295,this.chain_[2]=this.chain_[2]+o&4294967295,this.chain_[3]=this.chain_[3]+a&4294967295,this.chain_[4]=this.chain_[4]+l&4294967295}update(e,n){if(e==null)return;n===void 0&&(n=e.length);const r=n-this.blockSize;let i=0;const s=this.buf_;let o=this.inbuf_;for(;i<n;){if(o===0)for(;i<=r;)this.compress_(e,i),i+=this.blockSize;if(typeof e=="string"){for(;i<n;)if(s[o]=e.charCodeAt(i),++o,++i,o===this.blockSize){this.compress_(s),o=0;break}}else for(;i<n;)if(s[o]=e[i],++o,++i,o===this.blockSize){this.compress_(s),o=0;break}}this.inbuf_=o,this.total_+=n}digest(){const e=[];let n=this.total_*8;this.inbuf_<56?this.update(this.pad_,56-this.inbuf_):this.update(this.pad_,this.blockSize-(this.inbuf_-56));for(let i=this.blockSize-1;i>=56;i--)this.buf_[i]=n&255,n/=256;this.compress_(this.buf_);let r=0;for(let i=0;i<5;i++)for(let s=24;s>=0;s-=8)e[r]=this.chain_[i]>>s&255,++r;return e}}function qk(t,e){const n=new Yk(t,e);return n.subscribe.bind(n)}class Yk{constructor(e,n){this.observers=[],this.unsubscribes=[],this.observerCount=0,this.task=Promise.resolve(),this.finalized=!1,this.onNoObservers=n,this.task.then(()=>{e(this)}).catch(r=>{this.error(r)})}next(e){this.forEachObserver(n=>{n.next(e)})}error(e){this.forEachObserver(n=>{n.error(e)}),this.close(e)}complete(){this.forEachObserver(e=>{e.complete()}),this.close()}subscribe(e,n,r){let i;if(e===void 0&&n===void 0&&r===void 0)throw new Error("Missing Observer.");Qk(e,["next","error","complete"])?i=e:i={next:e,error:n,complete:r},i.next===void 0&&(i.next=fc),i.error===void 0&&(i.error=fc),i.complete===void 0&&(i.complete=fc);const s=this.unsubscribeOne.bind(this,this.observers.length);return this.finalized&&this.task.then(()=>{try{this.finalError?i.error(this.finalError):i.complete()}catch{}}),this.observers.push(i),s}unsubscribeOne(e){this.observers===void 0||this.observers[e]===void 0||(delete this.observers[e],this.observerCount-=1,this.observerCount===0&&this.onNoObservers!==void 0&&this.onNoObservers(this))}forEachObserver(e){if(!this.finalized)for(let n=0;n<this.observers.length;n++)this.sendOne(n,e)}sendOne(e,n){this.task.then(()=>{if(this.observers!==void 0&&this.observers[e]!==void 0)try{n(this.observers[e])}catch(r){typeof console<"u"&&console.error&&console.error(r)}})}close(e){this.finalized||(this.finalized=!0,e!==void 0&&(this.finalError=e),this.task.then(()=>{this.observers=void 0,this.onNoObservers=void 0}))}}function Qk(t,e){if(typeof t!="object"||t===null)return!1;for(const n of e)if(n in t&&typeof t[n]=="function")return!0;return!1}function fc(){}function gl(t,e){return`${t} failed: ${e} argument `}/**
 * @license
 * Copyright 2017 Google LLC
 *
 * Licensed under the Apache License, Version 2.0 (the "License");
 * you may not use this file except in compliance with the License.
 * You may obtain a copy of the License at
 *
 *   http://www.apache.org/licenses/LICENSE-2.0
 *
 * Unless required by applicable law or agreed to in writing, software
 * distributed under the License is distributed on an "AS IS" BASIS,
 * WITHOUT WARRANTIES OR CONDITIONS OF ANY KIND, either express or implied.
 * See the License for the specific language governing permissions and
 * limitations under the License.
 */const Xk=function(t){const e=[];let n=0;for(let r=0;r<t.length;r++){let i=t.charCodeAt(r);if(i>=55296&&i<=56319){const s=i-55296;r++,T(r<t.length,"Surrogate pair missing trail surrogate.");const o=t.charCodeAt(r)-56320;i=65536+(s<<10)+o}i<128?e[n++]=i:i<2048?(e[n++]=i>>6|192,e[n++]=i&63|128):i<65536?(e[n++]=i>>12|224,e[n++]=i>>6&63|128,e[n++]=i&63|128):(e[n++]=i>>18|240,e[n++]=i>>12&63|128,e[n++]=i>>6&63|128,e[n++]=i&63|128)}return e},yl=function(t){let e=0;for(let n=0;n<t.length;n++){const r=t.charCodeAt(n);r<128?e++:r<2048?e+=2:r>=55296&&r<=56319?(e+=4,n++):e+=3}return e};/**
 * @license
 * Copyright 2019 Google LLC
 *
 * Licensed under the Apache License, Version 2.0 (the "License");
 * you may not use this file except in compliance with the License.
 * You may obtain a copy of the License at
 *
 *   http://www.apache.org/licenses/LICENSE-2.0
 *
 * Unless required by applicable law or agreed to in writing, software
 * distributed under the License is distributed on an "AS IS" BASIS,
 * WITHOUT WARRANTIES OR CONDITIONS OF ANY KIND, either express or implied.
 * See the License for the specific language governing permissions and
 * limitations under the License.
 */const Jk=1e3,Zk=2,eE=4*60*60*1e3,tE=.5;function dp(t,e=Jk,n=Zk){const r=e*Math.pow(n,t),i=Math.round(tE*r*(Math.random()-.5)*2);return Math.min(eE,r+i)}/**
 * @license
 * Copyright 2021 Google LLC
 *
 * Licensed under the Apache License, Version 2.0 (the "License");
 * you may not use this file except in compliance with the License.
 * You may obtain a copy of the License at
 *
 *   http://www.apache.org/licenses/LICENSE-2.0
 *
 * Unless required by applicable law or agreed to in writing, software
 * distributed under the License is distributed on an "AS IS" BASIS,
 * WITHOUT WARRANTIES OR CONDITIONS OF ANY KIND, either express or implied.
 * See the License for the specific language governing permissions and
 * limitations under the License.
 */function je(t){return t&&t._delegate?t._delegate:t}class Ft{constructor(e,n,r){this.name=e,this.instanceFactory=n,this.type=r,this.multipleInstances=!1,this.serviceProps={},this.instantiationMode="LAZY",this.onInstanceCreated=null}setInstantiationMode(e){return this.instantiationMode=e,this}setMultipleInstances(e){return this.multipleInstances=e,this}setServiceProps(e){return this.serviceProps=e,this}setInstanceCreatedCallback(e){return this.onInstanceCreated=e,this}}/**
 * @license
 * Copyright 2019 Google LLC
 *
 * Licensed under the Apache License, Version 2.0 (the "License");
 * you may not use this file except in compliance with the License.
 * You may obtain a copy of the License at
 *
 *   http://www.apache.org/licenses/LICENSE-2.0
 *
 * Unless required by applicable law or agreed to in writing, software
 * distributed under the License is distributed on an "AS IS" BASIS,
 * WITHOUT WARRANTIES OR CONDITIONS OF ANY KIND, either express or implied.
 * See the License for the specific language governing permissions and
 * limitations under the License.
 */const nr="[DEFAULT]";/**
 * @license
 * Copyright 2019 Google LLC
 *
 * Licensed under the Apache License, Version 2.0 (the "License");
 * you may not use this file except in compliance with the License.
 * You may obtain a copy of the License at
 *
 *   http://www.apache.org/licenses/LICENSE-2.0
 *
 * Unless required by applicable law or agreed to in writing, software
 * distributed under the License is distributed on an "AS IS" BASIS,
 * WITHOUT WARRANTIES OR CONDITIONS OF ANY KIND, either express or implied.
 * See the License for the specific language governing permissions and
 * limitations under the License.
 */class nE{constructor(e,n){this.name=e,this.container=n,this.component=null,this.instances=new Map,this.instancesDeferred=new Map,this.instancesOptions=new Map,this.onInitCallbacks=new Map}get(e){const n=this.normalizeInstanceIdentifier(e);if(!this.instancesDeferred.has(n)){const r=new eo;if(this.instancesDeferred.set(n,r),this.isInitialized(n)||this.shouldAutoInitialize())try{const i=this.getOrInitializeService({instanceIdentifier:n});i&&r.resolve(i)}catch{}}return this.instancesDeferred.get(n).promise}getImmediate(e){var n;const r=this.normalizeInstanceIdentifier(e==null?void 0:e.identifier),i=(n=e==null?void 0:e.optional)!==null&&n!==void 0?n:!1;if(this.isInitialized(r)||this.shouldAutoInitialize())try{return this.getOrInitializeService({instanceIdentifier:r})}catch(s){if(i)return null;throw s}else{if(i)return null;throw Error(`Service ${this.name} is not available`)}}getComponent(){return this.component}setComponent(e){if(e.name!==this.name)throw Error(`Mismatching Component ${e.name} for Provider ${this.name}.`);if(this.component)throw Error(`Component for ${this.name} has already been provided`);if(this.component=e,!!this.shouldAutoInitialize()){if(iE(e))try{this.getOrInitializeService({instanceIdentifier:nr})}catch{}for(const[n,r]of this.instancesDeferred.entries()){const i=this.normalizeInstanceIdentifier(n);try{const s=this.getOrInitializeService({instanceIdentifier:i});r.resolve(s)}catch{}}}}clearInstance(e=nr){this.instancesDeferred.delete(e),this.instancesOptions.delete(e),this.instances.delete(e)}async delete(){const e=Array.from(this.instances.values());await Promise.all([...e.filter(n=>"INTERNAL"in n).map(n=>n.INTERNAL.delete()),...e.filter(n=>"_delete"in n).map(n=>n._delete())])}isComponentSet(){return this.component!=null}isInitialized(e=nr){return this.instances.has(e)}getOptions(e=nr){return this.instancesOptions.get(e)||{}}initialize(e={}){const{options:n={}}=e,r=this.normalizeInstanceIdentifier(e.instanceIdentifier);if(this.isInitialized(r))throw Error(`${this.name}(${r}) has already been initialized`);if(!this.isComponentSet())throw Error(`Component ${this.name} has not been registered yet`);const i=this.getOrInitializeService({instanceIdentifier:r,options:n});for(const[s,o]of this.instancesDeferred.entries()){const a=this.normalizeInstanceIdentifier(s);r===a&&o.resolve(i)}return i}onInit(e,n){var r;const i=this.normalizeInstanceIdentifier(n),s=(r=this.onInitCallbacks.get(i))!==null&&r!==void 0?r:new Set;s.add(e),this.onInitCallbacks.set(i,s);const o=this.instances.get(i);return o&&e(o,i),()=>{s.delete(e)}}invokeOnInitCallbacks(e,n){const r=this.onInitCallbacks.get(n);if(r)for(const i of r)try{i(e,n)}catch{}}getOrInitializeService({instanceIdentifier:e,options:n={}}){let r=this.instances.get(e);if(!r&&this.component&&(r=this.component.instanceFactory(this.container,{instanceIdentifier:rE(e),options:n}),this.instances.set(e,r),this.instancesOptions.set(e,n),this.invokeOnInitCallbacks(r,e),this.component.onInstanceCreated))try{this.component.onInstanceCreated(this.container,e,r)}catch{}return r||null}normalizeInstanceIdentifier(e=nr){return this.component?this.component.multipleInstances?e:nr:e}shouldAutoInitialize(){return!!this.component&&this.component.instantiationMode!=="EXPLICIT"}}function rE(t){return t===nr?void 0:t}function iE(t){return t.instantiationMode==="EAGER"}/**
 * @license
 * Copyright 2019 Google LLC
 *
 * Licensed under the Apache License, Version 2.0 (the "License");
 * you may not use this file except in compliance with the License.
 * You may obtain a copy of the License at
 *
 *   http://www.apache.org/licenses/LICENSE-2.0
 *
 * Unless required by applicable law or agreed to in writing, software
 * distributed under the License is distributed on an "AS IS" BASIS,
 * WITHOUT WARRANTIES OR CONDITIONS OF ANY KIND, either express or implied.
 * See the License for the specific language governing permissions and
 * limitations under the License.
 */class sE{constructor(e){this.name=e,this.providers=new Map}addComponent(e){const n=this.getProvider(e.name);if(n.isComponentSet())throw new Error(`Component ${e.name} has already been registered with ${this.name}`);n.setComponent(e)}addOrOverwriteComponent(e){this.getProvider(e.name).isComponentSet()&&this.providers.delete(e.name),this.addComponent(e)}getProvider(e){if(this.providers.has(e))return this.providers.get(e);const n=new nE(e,this);return this.providers.set(e,n),n}getProviders(){return Array.from(this.providers.values())}}/**
 * @license
 * Copyright 2017 Google LLC
 *
 * Licensed under the Apache License, Version 2.0 (the "License");
 * you may not use this file except in compliance with the License.
 * You may obtain a copy of the License at
 *
 *   http://www.apache.org/licenses/LICENSE-2.0
 *
 * Unless required by applicable law or agreed to in writing, software
 * distributed under the License is distributed on an "AS IS" BASIS,
 * WITHOUT WARRANTIES OR CONDITIONS OF ANY KIND, either express or implied.
 * See the License for the specific language governing permissions and
 * limitations under the License.
 */var ee;(function(t){t[t.DEBUG=0]="DEBUG",t[t.VERBOSE=1]="VERBOSE",t[t.INFO=2]="INFO",t[t.WARN=3]="WARN",t[t.ERROR=4]="ERROR",t[t.SILENT=5]="SILENT"})(ee||(ee={}));const oE={debug:ee.DEBUG,verbose:ee.VERBOSE,info:ee.INFO,warn:ee.WARN,error:ee.ERROR,silent:ee.SILENT},aE=ee.INFO,lE={[ee.DEBUG]:"log",[ee.VERBOSE]:"log",[ee.INFO]:"info",[ee.WARN]:"warn",[ee.ERROR]:"error"},cE=(t,e,...n)=>{if(e<t.logLevel)return;const r=new Date().toISOString(),i=lE[e];if(i)console[i](`[${r}]  ${t.name}:`,...n);else throw new Error(`Attempted to log a message with an invalid logType (value: ${e})`)};class vl{constructor(e){this.name=e,this._logLevel=aE,this._logHandler=cE,this._userLogHandler=null}get logLevel(){return this._logLevel}set logLevel(e){if(!(e in ee))throw new TypeError(`Invalid value "${e}" assigned to \`logLevel\``);this._logLevel=e}setLogLevel(e){this._logLevel=typeof e=="string"?oE[e]:e}get logHandler(){return this._logHandler}set logHandler(e){if(typeof e!="function")throw new TypeError("Value assigned to `logHandler` must be a function");this._logHandler=e}get userLogHandler(){return this._userLogHandler}set userLogHandler(e){this._userLogHandler=e}debug(...e){this._userLogHandler&&this._userLogHandler(this,ee.DEBUG,...e),this._logHandler(this,ee.DEBUG,...e)}log(...e){this._userLogHandler&&this._userLogHandler(this,ee.VERBOSE,...e),this._logHandler(this,ee.VERBOSE,...e)}info(...e){this._userLogHandler&&this._userLogHandler(this,ee.INFO,...e),this._logHandler(this,ee.INFO,...e)}warn(...e){this._userLogHandler&&this._userLogHandler(this,ee.WARN,...e),this._logHandler(this,ee.WARN,...e)}error(...e){this._userLogHandler&&this._userLogHandler(this,ee.ERROR,...e),this._logHandler(this,ee.ERROR,...e)}}const uE=(t,e)=>e.some(n=>t instanceof n);let hp,fp;function dE(){return hp||(hp=[IDBDatabase,IDBObjectStore,IDBIndex,IDBCursor,IDBTransaction])}function hE(){return fp||(fp=[IDBCursor.prototype.advance,IDBCursor.prototype.continue,IDBCursor.prototype.continuePrimaryKey])}const dv=new WeakMap,Iu=new WeakMap,hv=new WeakMap,pc=new WeakMap,Jd=new WeakMap;function fE(t){const e=new Promise((n,r)=>{const i=()=>{t.removeEventListener("success",s),t.removeEventListener("error",o)},s=()=>{n(Wn(t.result)),i()},o=()=>{r(t.error),i()};t.addEventListener("success",s),t.addEventListener("error",o)});return e.then(n=>{n instanceof IDBCursor&&dv.set(n,t)}).catch(()=>{}),Jd.set(e,t),e}function pE(t){if(Iu.has(t))return;const e=new Promise((n,r)=>{const i=()=>{t.removeEventListener("complete",s),t.removeEventListener("error",o),t.removeEventListener("abort",o)},s=()=>{n(),i()},o=()=>{r(t.error||new DOMException("AbortError","AbortError")),i()};t.addEventListener("complete",s),t.addEventListener("error",o),t.addEventListener("abort",o)});Iu.set(t,e)}let Tu={get(t,e,n){if(t instanceof IDBTransaction){if(e==="done")return Iu.get(t);if(e==="objectStoreNames")return t.objectStoreNames||hv.get(t);if(e==="store")return n.objectStoreNames[1]?void 0:n.objectStore(n.objectStoreNames[0])}return Wn(t[e])},set(t,e,n){return t[e]=n,!0},has(t,e){return t instanceof IDBTransaction&&(e==="done"||e==="store")?!0:e in t}};function mE(t){Tu=t(Tu)}function gE(t){return t===IDBDatabase.prototype.transaction&&!("objectStoreNames"in IDBTransaction.prototype)?function(e,...n){const r=t.call(mc(this),e,...n);return hv.set(r,e.sort?e.sort():[e]),Wn(r)}:hE().includes(t)?function(...e){return t.apply(mc(this),e),Wn(dv.get(this))}:function(...e){return Wn(t.apply(mc(this),e))}}function yE(t){return typeof t=="function"?gE(t):(t instanceof IDBTransaction&&pE(t),uE(t,dE())?new Proxy(t,Tu):t)}function Wn(t){if(t instanceof IDBRequest)return fE(t);if(pc.has(t))return pc.get(t);const e=yE(t);return e!==t&&(pc.set(t,e),Jd.set(e,t)),e}const mc=t=>Jd.get(t);function fv(t,e,{blocked:n,upgrade:r,blocking:i,terminated:s}={}){const o=indexedDB.open(t,e),a=Wn(o);return r&&o.addEventListener("upgradeneeded",l=>{r(Wn(o.result),l.oldVersion,l.newVersion,Wn(o.transaction),l)}),n&&o.addEventListener("blocked",l=>n(l.oldVersion,l.newVersion,l)),a.then(l=>{s&&l.addEventListener("close",()=>s()),i&&l.addEventListener("versionchange",u=>i(u.oldVersion,u.newVersion,u))}).catch(()=>{}),a}const vE=["get","getKey","getAll","getAllKeys","count"],_E=["put","add","delete","clear"],gc=new Map;function pp(t,e){if(!(t instanceof IDBDatabase&&!(e in t)&&typeof e=="string"))return;if(gc.get(e))return gc.get(e);const n=e.replace(/FromIndex$/,""),r=e!==n,i=_E.includes(n);if(!(n in(r?IDBIndex:IDBObjectStore).prototype)||!(i||vE.includes(n)))return;const s=async function(o,...a){const l=this.transaction(o,i?"readwrite":"readonly");let u=l.store;return r&&(u=u.index(a.shift())),(await Promise.all([u[n](...a),i&&l.done]))[0]};return gc.set(e,s),s}mE(t=>({...t,get:(e,n,r)=>pp(e,n)||t.get(e,n,r),has:(e,n)=>!!pp(e,n)||t.has(e,n)}));/**
 * @license
 * Copyright 2019 Google LLC
 *
 * Licensed under the Apache License, Version 2.0 (the "License");
 * you may not use this file except in compliance with the License.
 * You may obtain a copy of the License at
 *
 *   http://www.apache.org/licenses/LICENSE-2.0
 *
 * Unless required by applicable law or agreed to in writing, software
 * distributed under the License is distributed on an "AS IS" BASIS,
 * WITHOUT WARRANTIES OR CONDITIONS OF ANY KIND, either express or implied.
 * See the License for the specific language governing permissions and
 * limitations under the License.
 */class wE{constructor(e){this.container=e}getPlatformInfoString(){return this.container.getProviders().map(n=>{if(SE(n)){const r=n.getImmediate();return`${r.library}/${r.version}`}else return null}).filter(n=>n).join(" ")}}function SE(t){const e=t.getComponent();return(e==null?void 0:e.type)==="VERSION"}const xu="@firebase/app",mp="0.10.13";/**
 * @license
 * Copyright 2019 Google LLC
 *
 * Licensed under the Apache License, Version 2.0 (the "License");
 * you may not use this file except in compliance with the License.
 * You may obtain a copy of the License at
 *
 *   http://www.apache.org/licenses/LICENSE-2.0
 *
 * Unless required by applicable law or agreed to in writing, software
 * distributed under the License is distributed on an "AS IS" BASIS,
 * WITHOUT WARRANTIES OR CONDITIONS OF ANY KIND, either express or implied.
 * See the License for the specific language governing permissions and
 * limitations under the License.
 */const dn=new vl("@firebase/app"),kE="@firebase/app-compat",EE="@firebase/analytics-compat",CE="@firebase/analytics",IE="@firebase/app-check-compat",TE="@firebase/app-check",xE="@firebase/auth",NE="@firebase/auth-compat",bE="@firebase/database",PE="@firebase/data-connect",RE="@firebase/database-compat",AE="@firebase/functions",LE="@firebase/functions-compat",OE="@firebase/installations",DE="@firebase/installations-compat",ME="@firebase/messaging",jE="@firebase/messaging-compat",FE="@firebase/performance",UE="@firebase/performance-compat",zE="@firebase/remote-config",WE="@firebase/remote-config-compat",VE="@firebase/storage",BE="@firebase/storage-compat",HE="@firebase/firestore",$E="@firebase/vertexai-preview",GE="@firebase/firestore-compat",KE="firebase",qE="10.14.1";/**
 * @license
 * Copyright 2019 Google LLC
 *
 * Licensed under the Apache License, Version 2.0 (the "License");
 * you may not use this file except in compliance with the License.
 * You may obtain a copy of the License at
 *
 *   http://www.apache.org/licenses/LICENSE-2.0
 *
 * Unless required by applicable law or agreed to in writing, software
 * distributed under the License is distributed on an "AS IS" BASIS,
 * WITHOUT WARRANTIES OR CONDITIONS OF ANY KIND, either express or implied.
 * See the License for the specific language governing permissions and
 * limitations under the License.
 */const Nu="[DEFAULT]",YE={[xu]:"fire-core",[kE]:"fire-core-compat",[CE]:"fire-analytics",[EE]:"fire-analytics-compat",[TE]:"fire-app-check",[IE]:"fire-app-check-compat",[xE]:"fire-auth",[NE]:"fire-auth-compat",[bE]:"fire-rtdb",[PE]:"fire-data-connect",[RE]:"fire-rtdb-compat",[AE]:"fire-fn",[LE]:"fire-fn-compat",[OE]:"fire-iid",[DE]:"fire-iid-compat",[ME]:"fire-fcm",[jE]:"fire-fcm-compat",[FE]:"fire-perf",[UE]:"fire-perf-compat",[zE]:"fire-rc",[WE]:"fire-rc-compat",[VE]:"fire-gcs",[BE]:"fire-gcs-compat",[HE]:"fire-fst",[GE]:"fire-fst-compat",[$E]:"fire-vertex","fire-js":"fire-js",[KE]:"fire-js-all"};/**
 * @license
 * Copyright 2019 Google LLC
 *
 * Licensed under the Apache License, Version 2.0 (the "License");
 * you may not use this file except in compliance with the License.
 * You may obtain a copy of the License at
 *
 *   http://www.apache.org/licenses/LICENSE-2.0
 *
 * Unless required by applicable law or agreed to in writing, software
 * distributed under the License is distributed on an "AS IS" BASIS,
 * WITHOUT WARRANTIES OR CONDITIONS OF ANY KIND, either express or implied.
 * See the License for the specific language governing permissions and
 * limitations under the License.
 */const yr=new Map,bu=new Map,Pu=new Map;function gp(t,e){try{t.container.addComponent(e)}catch(n){dn.debug(`Component ${e.name} failed to register with FirebaseApp ${t.name}`,n)}}function $t(t){const e=t.name;if(Pu.has(e))return dn.debug(`There were multiple attempts to register component ${e}.`),!1;Pu.set(e,t);for(const n of yr.values())gp(n,t);for(const n of bu.values())gp(n,t);return!0}function br(t,e){const n=t.container.getProvider("heartbeat").getImmediate({optional:!0});return n&&n.triggerHeartbeat(),t.container.getProvider(e)}function Rt(t){return t.settings!==void 0}/**
 * @license
 * Copyright 2019 Google LLC
 *
 * Licensed under the Apache License, Version 2.0 (the "License");
 * you may not use this file except in compliance with the License.
 * You may obtain a copy of the License at
 *
 *   http://www.apache.org/licenses/LICENSE-2.0
 *
 * Unless required by applicable law or agreed to in writing, software
 * distributed under the License is distributed on an "AS IS" BASIS,
 * WITHOUT WARRANTIES OR CONDITIONS OF ANY KIND, either express or implied.
 * See the License for the specific language governing permissions and
 * limitations under the License.
 */const QE={"no-app":"No Firebase App '{$appName}' has been created - call initializeApp() first","bad-app-name":"Illegal App name: '{$appName}'","duplicate-app":"Firebase App named '{$appName}' already exists with different options or config","app-deleted":"Firebase App named '{$appName}' already deleted","server-app-deleted":"Firebase Server App has been deleted","no-options":"Need to provide options, when not being deployed to hosting via source.","invalid-app-argument":"firebase.{$appName}() takes either no argument or a Firebase App instance.","invalid-log-argument":"First argument to `onLog` must be null or a function.","idb-open":"Error thrown when opening IndexedDB. Original error: {$originalErrorMessage}.","idb-get":"Error thrown when reading from IndexedDB. Original error: {$originalErrorMessage}.","idb-set":"Error thrown when writing to IndexedDB. Original error: {$originalErrorMessage}.","idb-delete":"Error thrown when deleting from IndexedDB. Original error: {$originalErrorMessage}.","finalization-registry-not-supported":"FirebaseServerApp deleteOnDeref field defined but the JS runtime does not support FinalizationRegistry.","invalid-server-app-environment":"FirebaseServerApp is not for use in browser environments."},Vn=new Nr("app","Firebase",QE);/**
 * @license
 * Copyright 2019 Google LLC
 *
 * Licensed under the Apache License, Version 2.0 (the "License");
 * you may not use this file except in compliance with the License.
 * You may obtain a copy of the License at
 *
 *   http://www.apache.org/licenses/LICENSE-2.0
 *
 * Unless required by applicable law or agreed to in writing, software
 * distributed under the License is distributed on an "AS IS" BASIS,
 * WITHOUT WARRANTIES OR CONDITIONS OF ANY KIND, either express or implied.
 * See the License for the specific language governing permissions and
 * limitations under the License.
 */class XE{constructor(e,n,r){this._isDeleted=!1,this._options=Object.assign({},e),this._config=Object.assign({},n),this._name=n.name,this._automaticDataCollectionEnabled=n.automaticDataCollectionEnabled,this._container=r,this.container.addComponent(new Ft("app",()=>this,"PUBLIC"))}get automaticDataCollectionEnabled(){return this.checkDestroyed(),this._automaticDataCollectionEnabled}set automaticDataCollectionEnabled(e){this.checkDestroyed(),this._automaticDataCollectionEnabled=e}get name(){return this.checkDestroyed(),this._name}get options(){return this.checkDestroyed(),this._options}get config(){return this.checkDestroyed(),this._config}get container(){return this._container}get isDeleted(){return this._isDeleted}set isDeleted(e){this._isDeleted=e}checkDestroyed(){if(this.isDeleted)throw Vn.create("app-deleted",{appName:this._name})}}/**
 * @license
 * Copyright 2019 Google LLC
 *
 * Licensed under the Apache License, Version 2.0 (the "License");
 * you may not use this file except in compliance with the License.
 * You may obtain a copy of the License at
 *
 *   http://www.apache.org/licenses/LICENSE-2.0
 *
 * Unless required by applicable law or agreed to in writing, software
 * distributed under the License is distributed on an "AS IS" BASIS,
 * WITHOUT WARRANTIES OR CONDITIONS OF ANY KIND, either express or implied.
 * See the License for the specific language governing permissions and
 * limitations under the License.
 */const Ti=qE;function _l(t,e={}){let n=t;typeof e!="object"&&(e={name:e});const r=Object.assign({name:Nu,automaticDataCollectionEnabled:!1},e),i=r.name;if(typeof i!="string"||!i)throw Vn.create("bad-app-name",{appName:String(i)});if(n||(n=ov()),!n)throw Vn.create("no-options");const s=yr.get(i);if(s){if(Ms(n,s.options)&&Ms(r,s.config))return s;throw Vn.create("duplicate-app",{appName:i})}const o=new sE(i);for(const l of Pu.values())o.addComponent(l);const a=new XE(n,r,o);return yr.set(i,a),a}function Zd(t=Nu){const e=yr.get(t);if(!e&&t===Nu&&ov())return _l();if(!e)throw Vn.create("no-app",{appName:t});return e}function Ru(){return Array.from(yr.values())}async function JE(t){let e=!1;const n=t.name;yr.has(n)?(e=!0,yr.delete(n)):bu.has(n)&&t.decRefCount()<=0&&(bu.delete(n),e=!0),e&&(await Promise.all(t.container.getProviders().map(r=>r.delete())),t.isDeleted=!0)}function wt(t,e,n){var r;let i=(r=YE[t])!==null&&r!==void 0?r:t;n&&(i+=`-${n}`);const s=i.match(/\s|\//),o=e.match(/\s|\//);if(s||o){const a=[`Unable to register library "${i}" with version "${e}":`];s&&a.push(`library name "${i}" contains illegal characters (whitespace or "/")`),s&&o&&a.push("and"),o&&a.push(`version name "${e}" contains illegal characters (whitespace or "/")`),dn.warn(a.join(" "));return}$t(new Ft(`${i}-version`,()=>({library:i,version:e}),"VERSION"))}/**
 * @license
 * Copyright 2021 Google LLC
 *
 * Licensed under the Apache License, Version 2.0 (the "License");
 * you may not use this file except in compliance with the License.
 * You may obtain a copy of the License at
 *
 *   http://www.apache.org/licenses/LICENSE-2.0
 *
 * Unless required by applicable law or agreed to in writing, software
 * distributed under the License is distributed on an "AS IS" BASIS,
 * WITHOUT WARRANTIES OR CONDITIONS OF ANY KIND, either express or implied.
 * See the License for the specific language governing permissions and
 * limitations under the License.
 */const ZE="firebase-heartbeat-database",eC=1,js="firebase-heartbeat-store";let yc=null;function pv(){return yc||(yc=fv(ZE,eC,{upgrade:(t,e)=>{switch(e){case 0:try{t.createObjectStore(js)}catch(n){console.warn(n)}}}}).catch(t=>{throw Vn.create("idb-open",{originalErrorMessage:t.message})})),yc}async function tC(t){try{const n=(await pv()).transaction(js),r=await n.objectStore(js).get(mv(t));return await n.done,r}catch(e){if(e instanceof Gt)dn.warn(e.message);else{const n=Vn.create("idb-get",{originalErrorMessage:e==null?void 0:e.message});dn.warn(n.message)}}}async function yp(t,e){try{const r=(await pv()).transaction(js,"readwrite");await r.objectStore(js).put(e,mv(t)),await r.done}catch(n){if(n instanceof Gt)dn.warn(n.message);else{const r=Vn.create("idb-set",{originalErrorMessage:n==null?void 0:n.message});dn.warn(r.message)}}}function mv(t){return`${t.name}!${t.options.appId}`}/**
 * @license
 * Copyright 2021 Google LLC
 *
 * Licensed under the Apache License, Version 2.0 (the "License");
 * you may not use this file except in compliance with the License.
 * You may obtain a copy of the License at
 *
 *   http://www.apache.org/licenses/LICENSE-2.0
 *
 * Unless required by applicable law or agreed to in writing, software
 * distributed under the License is distributed on an "AS IS" BASIS,
 * WITHOUT WARRANTIES OR CONDITIONS OF ANY KIND, either express or implied.
 * See the License for the specific language governing permissions and
 * limitations under the License.
 */const nC=1024,rC=30*24*60*60*1e3;class iC{constructor(e){this.container=e,this._heartbeatsCache=null;const n=this.container.getProvider("app").getImmediate();this._storage=new oC(n),this._heartbeatsCachePromise=this._storage.read().then(r=>(this._heartbeatsCache=r,r))}async triggerHeartbeat(){var e,n;try{const i=this.container.getProvider("platform-logger").getImmediate().getPlatformInfoString(),s=vp();return((e=this._heartbeatsCache)===null||e===void 0?void 0:e.heartbeats)==null&&(this._heartbeatsCache=await this._heartbeatsCachePromise,((n=this._heartbeatsCache)===null||n===void 0?void 0:n.heartbeats)==null)||this._heartbeatsCache.lastSentHeartbeatDate===s||this._heartbeatsCache.heartbeats.some(o=>o.date===s)?void 0:(this._heartbeatsCache.heartbeats.push({date:s,agent:i}),this._heartbeatsCache.heartbeats=this._heartbeatsCache.heartbeats.filter(o=>{const a=new Date(o.date).valueOf();return Date.now()-a<=rC}),this._storage.overwrite(this._heartbeatsCache))}catch(r){dn.warn(r)}}async getHeartbeatsHeader(){var e;try{if(this._heartbeatsCache===null&&await this._heartbeatsCachePromise,((e=this._heartbeatsCache)===null||e===void 0?void 0:e.heartbeats)==null||this._heartbeatsCache.heartbeats.length===0)return"";const n=vp(),{heartbeatsToSend:r,unsentEntries:i}=sC(this._heartbeatsCache.heartbeats),s=ba(JSON.stringify({version:2,heartbeats:r}));return this._heartbeatsCache.lastSentHeartbeatDate=n,i.length>0?(this._heartbeatsCache.heartbeats=i,await this._storage.overwrite(this._heartbeatsCache)):(this._heartbeatsCache.heartbeats=[],this._storage.overwrite(this._heartbeatsCache)),s}catch(n){return dn.warn(n),""}}}function vp(){return new Date().toISOString().substring(0,10)}function sC(t,e=nC){const n=[];let r=t.slice();for(const i of t){const s=n.find(o=>o.agent===i.agent);if(s){if(s.dates.push(i.date),_p(n)>e){s.dates.pop();break}}else if(n.push({agent:i.agent,dates:[i.date]}),_p(n)>e){n.pop();break}r=r.slice(1)}return{heartbeatsToSend:n,unsentEntries:r}}class oC{constructor(e){this.app=e,this._canUseIndexedDBPromise=this.runIndexedDBEnvironmentCheck()}async runIndexedDBEnvironmentCheck(){return Qd()?Xd().then(()=>!0).catch(()=>!1):!1}async read(){if(await this._canUseIndexedDBPromise){const n=await tC(this.app);return n!=null&&n.heartbeats?n:{heartbeats:[]}}else return{heartbeats:[]}}async overwrite(e){var n;if(await this._canUseIndexedDBPromise){const i=await this.read();return yp(this.app,{lastSentHeartbeatDate:(n=e.lastSentHeartbeatDate)!==null&&n!==void 0?n:i.lastSentHeartbeatDate,heartbeats:e.heartbeats})}else return}async add(e){var n;if(await this._canUseIndexedDBPromise){const i=await this.read();return yp(this.app,{lastSentHeartbeatDate:(n=e.lastSentHeartbeatDate)!==null&&n!==void 0?n:i.lastSentHeartbeatDate,heartbeats:[...i.heartbeats,...e.heartbeats]})}else return}}function _p(t){return ba(JSON.stringify({version:2,heartbeats:t})).length}/**
 * @license
 * Copyright 2019 Google LLC
 *
 * Licensed under the Apache License, Version 2.0 (the "License");
 * you may not use this file except in compliance with the License.
 * You may obtain a copy of the License at
 *
 *   http://www.apache.org/licenses/LICENSE-2.0
 *
 * Unless required by applicable law or agreed to in writing, software
 * distributed under the License is distributed on an "AS IS" BASIS,
 * WITHOUT WARRANTIES OR CONDITIONS OF ANY KIND, either express or implied.
 * See the License for the specific language governing permissions and
 * limitations under the License.
 */function aC(t){$t(new Ft("platform-logger",e=>new wE(e),"PRIVATE")),$t(new Ft("heartbeat",e=>new iC(e),"PRIVATE")),wt(xu,mp,t),wt(xu,mp,"esm2017"),wt("fire-js","")}aC("");var lC="firebase",cC="10.14.1";/**
 * @license
 * Copyright 2020 Google LLC
 *
 * Licensed under the Apache License, Version 2.0 (the "License");
 * you may not use this file except in compliance with the License.
 * You may obtain a copy of the License at
 *
 *   http://www.apache.org/licenses/LICENSE-2.0
 *
 * Unless required by applicable law or agreed to in writing, software
 * distributed under the License is distributed on an "AS IS" BASIS,
 * WITHOUT WARRANTIES OR CONDITIONS OF ANY KIND, either express or implied.
 * See the License for the specific language governing permissions and
 * limitations under the License.
 */wt(lC,cC,"app");function eh(t,e){var n={};for(var r in t)Object.prototype.hasOwnProperty.call(t,r)&&e.indexOf(r)<0&&(n[r]=t[r]);if(t!=null&&typeof Object.getOwnPropertySymbols=="function")for(var i=0,r=Object.getOwnPropertySymbols(t);i<r.length;i++)e.indexOf(r[i])<0&&Object.prototype.propertyIsEnumerable.call(t,r[i])&&(n[r[i]]=t[r[i]]);return n}function gv(){return{"dependent-sdk-initialized-before-auth":"Another Firebase SDK was initialized and is trying to use Auth before Auth is initialized. Please be sure to call `initializeAuth` or `getAuth` before starting any other Firebase SDK."}}const uC=gv,yv=new Nr("auth","Firebase",gv());/**
 * @license
 * Copyright 2020 Google LLC
 *
 * Licensed under the Apache License, Version 2.0 (the "License");
 * you may not use this file except in compliance with the License.
 * You may obtain a copy of the License at
 *
 *   http://www.apache.org/licenses/LICENSE-2.0
 *
 * Unless required by applicable law or agreed to in writing, software
 * distributed under the License is distributed on an "AS IS" BASIS,
 * WITHOUT WARRANTIES OR CONDITIONS OF ANY KIND, either express or implied.
 * See the License for the specific language governing permissions and
 * limitations under the License.
 */const Aa=new vl("@firebase/auth");function dC(t,...e){Aa.logLevel<=ee.WARN&&Aa.warn(`Auth (${Ti}): ${t}`,...e)}function Zo(t,...e){Aa.logLevel<=ee.ERROR&&Aa.error(`Auth (${Ti}): ${t}`,...e)}/**
 * @license
 * Copyright 2020 Google LLC
 *
 * Licensed under the Apache License, Version 2.0 (the "License");
 * you may not use this file except in compliance with the License.
 * You may obtain a copy of the License at
 *
 *   http://www.apache.org/licenses/LICENSE-2.0
 *
 * Unless required by applicable law or agreed to in writing, software
 * distributed under the License is distributed on an "AS IS" BASIS,
 * WITHOUT WARRANTIES OR CONDITIONS OF ANY KIND, either express or implied.
 * See the License for the specific language governing permissions and
 * limitations under the License.
 */function Et(t,...e){throw nh(t,...e)}function Dt(t,...e){return nh(t,...e)}function th(t,e,n){const r=Object.assign(Object.assign({},uC()),{[e]:n});return new Nr("auth","Firebase",r).create(e,{appName:t.name})}function sn(t){return th(t,"operation-not-supported-in-this-environment","Operations that alter the current user are not supported in conjunction with FirebaseServerApp")}function hC(t,e,n){const r=n;if(!(e instanceof r))throw r.name!==e.constructor.name&&Et(t,"argument-error"),th(t,"argument-error",`Type of ${e.constructor.name} does not match expected instance.Did you pass a reference from a different Auth SDK?`)}function nh(t,...e){if(typeof t!="string"){const n=e[0],r=[...e.slice(1)];return r[0]&&(r[0].appName=t.name),t._errorFactory.create(n,...r)}return yv.create(t,...e)}function j(t,e,...n){if(!t)throw nh(e,...n)}function Zt(t){const e="INTERNAL ASSERTION FAILED: "+t;throw Zo(e),new Error(e)}function hn(t,e){t||Zt(e)}/**
 * @license
 * Copyright 2020 Google LLC
 *
 * Licensed under the Apache License, Version 2.0 (the "License");
 * you may not use this file except in compliance with the License.
 * You may obtain a copy of the License at
 *
 *   http://www.apache.org/licenses/LICENSE-2.0
 *
 * Unless required by applicable law or agreed to in writing, software
 * distributed under the License is distributed on an "AS IS" BASIS,
 * WITHOUT WARRANTIES OR CONDITIONS OF ANY KIND, either express or implied.
 * See the License for the specific language governing permissions and
 * limitations under the License.
 */function Au(){var t;return typeof self<"u"&&((t=self.location)===null||t===void 0?void 0:t.href)||""}function fC(){return wp()==="http:"||wp()==="https:"}function wp(){var t;return typeof self<"u"&&((t=self.location)===null||t===void 0?void 0:t.protocol)||null}/**
 * @license
 * Copyright 2020 Google LLC
 *
 * Licensed under the Apache License, Version 2.0 (the "License");
 * you may not use this file except in compliance with the License.
 * You may obtain a copy of the License at
 *
 *   http://www.apache.org/licenses/LICENSE-2.0
 *
 * Unless required by applicable law or agreed to in writing, software
 * distributed under the License is distributed on an "AS IS" BASIS,
 * WITHOUT WARRANTIES OR CONDITIONS OF ANY KIND, either express or implied.
 * See the License for the specific language governing permissions and
 * limitations under the License.
 */function pC(){return typeof navigator<"u"&&navigator&&"onLine"in navigator&&typeof navigator.onLine=="boolean"&&(fC()||Yd()||"connection"in navigator)?navigator.onLine:!0}function mC(){if(typeof navigator>"u")return null;const t=navigator;return t.languages&&t.languages[0]||t.language||null}/**
 * @license
 * Copyright 2020 Google LLC
 *
 * Licensed under the Apache License, Version 2.0 (the "License");
 * you may not use this file except in compliance with the License.
 * You may obtain a copy of the License at
 *
 *   http://www.apache.org/licenses/LICENSE-2.0
 *
 * Unless required by applicable law or agreed to in writing, software
 * distributed under the License is distributed on an "AS IS" BASIS,
 * WITHOUT WARRANTIES OR CONDITIONS OF ANY KIND, either express or implied.
 * See the License for the specific language governing permissions and
 * limitations under the License.
 */class to{constructor(e,n){this.shortDelay=e,this.longDelay=n,hn(n>e,"Short delay should be less than long delay!"),this.isMobile=qd()||lv()}get(){return pC()?this.isMobile?this.longDelay:this.shortDelay:Math.min(5e3,this.shortDelay)}}/**
 * @license
 * Copyright 2020 Google LLC
 *
 * Licensed under the Apache License, Version 2.0 (the "License");
 * you may not use this file except in compliance with the License.
 * You may obtain a copy of the License at
 *
 *   http://www.apache.org/licenses/LICENSE-2.0
 *
 * Unless required by applicable law or agreed to in writing, software
 * distributed under the License is distributed on an "AS IS" BASIS,
 * WITHOUT WARRANTIES OR CONDITIONS OF ANY KIND, either express or implied.
 * See the License for the specific language governing permissions and
 * limitations under the License.
 */function rh(t,e){hn(t.emulator,"Emulator should always be set here");const{url:n}=t.emulator;return e?`${n}${e.startsWith("/")?e.slice(1):e}`:n}/**
 * @license
 * Copyright 2020 Google LLC
 *
 * Licensed under the Apache License, Version 2.0 (the "License");
 * you may not use this file except in compliance with the License.
 * You may obtain a copy of the License at
 *
 *   http://www.apache.org/licenses/LICENSE-2.0
 *
 * Unless required by applicable law or agreed to in writing, software
 * distributed under the License is distributed on an "AS IS" BASIS,
 * WITHOUT WARRANTIES OR CONDITIONS OF ANY KIND, either express or implied.
 * See the License for the specific language governing permissions and
 * limitations under the License.
 */class vv{static initialize(e,n,r){this.fetchImpl=e,n&&(this.headersImpl=n),r&&(this.responseImpl=r)}static fetch(){if(this.fetchImpl)return this.fetchImpl;if(typeof self<"u"&&"fetch"in self)return self.fetch;if(typeof globalThis<"u"&&globalThis.fetch)return globalThis.fetch;if(typeof fetch<"u")return fetch;Zt("Could not find fetch implementation, make sure you call FetchProvider.initialize() with an appropriate polyfill")}static headers(){if(this.headersImpl)return this.headersImpl;if(typeof self<"u"&&"Headers"in self)return self.Headers;if(typeof globalThis<"u"&&globalThis.Headers)return globalThis.Headers;if(typeof Headers<"u")return Headers;Zt("Could not find Headers implementation, make sure you call FetchProvider.initialize() with an appropriate polyfill")}static response(){if(this.responseImpl)return this.responseImpl;if(typeof self<"u"&&"Response"in self)return self.Response;if(typeof globalThis<"u"&&globalThis.Response)return globalThis.Response;if(typeof Response<"u")return Response;Zt("Could not find Response implementation, make sure you call FetchProvider.initialize() with an appropriate polyfill")}}/**
 * @license
 * Copyright 2020 Google LLC
 *
 * Licensed under the Apache License, Version 2.0 (the "License");
 * you may not use this file except in compliance with the License.
 * You may obtain a copy of the License at
 *
 *   http://www.apache.org/licenses/LICENSE-2.0
 *
 * Unless required by applicable law or agreed to in writing, software
 * distributed under the License is distributed on an "AS IS" BASIS,
 * WITHOUT WARRANTIES OR CONDITIONS OF ANY KIND, either express or implied.
 * See the License for the specific language governing permissions and
 * limitations under the License.
 */const gC={CREDENTIAL_MISMATCH:"custom-token-mismatch",MISSING_CUSTOM_TOKEN:"internal-error",INVALID_IDENTIFIER:"invalid-email",MISSING_CONTINUE_URI:"internal-error",INVALID_PASSWORD:"wrong-password",MISSING_PASSWORD:"missing-password",INVALID_LOGIN_CREDENTIALS:"invalid-credential",EMAIL_EXISTS:"email-already-in-use",PASSWORD_LOGIN_DISABLED:"operation-not-allowed",INVALID_IDP_RESPONSE:"invalid-credential",INVALID_PENDING_TOKEN:"invalid-credential",FEDERATED_USER_ID_ALREADY_LINKED:"credential-already-in-use",MISSING_REQ_TYPE:"internal-error",EMAIL_NOT_FOUND:"user-not-found",RESET_PASSWORD_EXCEED_LIMIT:"too-many-requests",EXPIRED_OOB_CODE:"expired-action-code",INVALID_OOB_CODE:"invalid-action-code",MISSING_OOB_CODE:"internal-error",CREDENTIAL_TOO_OLD_LOGIN_AGAIN:"requires-recent-login",INVALID_ID_TOKEN:"invalid-user-token",TOKEN_EXPIRED:"user-token-expired",USER_NOT_FOUND:"user-token-expired",TOO_MANY_ATTEMPTS_TRY_LATER:"too-many-requests",PASSWORD_DOES_NOT_MEET_REQUIREMENTS:"password-does-not-meet-requirements",INVALID_CODE:"invalid-verification-code",INVALID_SESSION_INFO:"invalid-verification-id",INVALID_TEMPORARY_PROOF:"invalid-credential",MISSING_SESSION_INFO:"missing-verification-id",SESSION_EXPIRED:"code-expired",MISSING_ANDROID_PACKAGE_NAME:"missing-android-pkg-name",UNAUTHORIZED_DOMAIN:"unauthorized-continue-uri",INVALID_OAUTH_CLIENT_ID:"invalid-oauth-client-id",ADMIN_ONLY_OPERATION:"admin-restricted-operation",INVALID_MFA_PENDING_CREDENTIAL:"invalid-multi-factor-session",MFA_ENROLLMENT_NOT_FOUND:"multi-factor-info-not-found",MISSING_MFA_ENROLLMENT_ID:"missing-multi-factor-info",MISSING_MFA_PENDING_CREDENTIAL:"missing-multi-factor-session",SECOND_FACTOR_EXISTS:"second-factor-already-in-use",SECOND_FACTOR_LIMIT_EXCEEDED:"maximum-second-factor-count-exceeded",BLOCKING_FUNCTION_ERROR_RESPONSE:"internal-error",RECAPTCHA_NOT_ENABLED:"recaptcha-not-enabled",MISSING_RECAPTCHA_TOKEN:"missing-recaptcha-token",INVALID_RECAPTCHA_TOKEN:"invalid-recaptcha-token",INVALID_RECAPTCHA_ACTION:"invalid-recaptcha-action",MISSING_CLIENT_TYPE:"missing-client-type",MISSING_RECAPTCHA_VERSION:"missing-recaptcha-version",INVALID_RECAPTCHA_VERSION:"invalid-recaptcha-version",INVALID_REQ_TYPE:"invalid-req-type"};/**
 * @license
 * Copyright 2020 Google LLC
 *
 * Licensed under the Apache License, Version 2.0 (the "License");
 * you may not use this file except in compliance with the License.
 * You may obtain a copy of the License at
 *
 *   http://www.apache.org/licenses/LICENSE-2.0
 *
 * Unless required by applicable law or agreed to in writing, software
 * distributed under the License is distributed on an "AS IS" BASIS,
 * WITHOUT WARRANTIES OR CONDITIONS OF ANY KIND, either express or implied.
 * See the License for the specific language governing permissions and
 * limitations under the License.
 */const yC=new to(3e4,6e4);function mn(t,e){return t.tenantId&&!e.tenantId?Object.assign(Object.assign({},e),{tenantId:t.tenantId}):e}async function gn(t,e,n,r,i={}){return _v(t,i,async()=>{let s={},o={};r&&(e==="GET"?o=r:s={body:JSON.stringify(r)});const a=Ii(Object.assign({key:t.config.apiKey},o)).slice(1),l=await t._getAdditionalHeaders();l["Content-Type"]="application/json",t.languageCode&&(l["X-Firebase-Locale"]=t.languageCode);const u=Object.assign({method:e,headers:l},s);return Uk()||(u.referrerPolicy="no-referrer"),vv.fetch()(wv(t,t.config.apiHost,n,a),u)})}async function _v(t,e,n){t._canInitEmulator=!1;const r=Object.assign(Object.assign({},gC),e);try{const i=new _C(t),s=await Promise.race([n(),i.promise]);i.clearNetworkTimeout();const o=await s.json();if("needConfirmation"in o)throw Oo(t,"account-exists-with-different-credential",o);if(s.ok&&!("errorMessage"in o))return o;{const a=s.ok?o.errorMessage:o.error.message,[l,u]=a.split(" : ");if(l==="FEDERATED_USER_ID_ALREADY_LINKED")throw Oo(t,"credential-already-in-use",o);if(l==="EMAIL_EXISTS")throw Oo(t,"email-already-in-use",o);if(l==="USER_DISABLED")throw Oo(t,"user-disabled",o);const d=r[l]||l.toLowerCase().replace(/[_\s]+/g,"-");if(u)throw th(t,d,u);Et(t,d)}}catch(i){if(i instanceof Gt)throw i;Et(t,"network-request-failed",{message:String(i)})}}async function no(t,e,n,r,i={}){const s=await gn(t,e,n,r,i);return"mfaPendingCredential"in s&&Et(t,"multi-factor-auth-required",{_serverResponse:s}),s}function wv(t,e,n,r){const i=`${e}${n}?${r}`;return t.config.emulator?rh(t.config,i):`${t.config.apiScheme}://${i}`}function vC(t){switch(t){case"ENFORCE":return"ENFORCE";case"AUDIT":return"AUDIT";case"OFF":return"OFF";default:return"ENFORCEMENT_STATE_UNSPECIFIED"}}class _C{constructor(e){this.auth=e,this.timer=null,this.promise=new Promise((n,r)=>{this.timer=setTimeout(()=>r(Dt(this.auth,"network-request-failed")),yC.get())})}clearNetworkTimeout(){clearTimeout(this.timer)}}function Oo(t,e,n){const r={appName:t.name};n.email&&(r.email=n.email),n.phoneNumber&&(r.phoneNumber=n.phoneNumber);const i=Dt(t,e,r);return i.customData._tokenResponse=n,i}function Sp(t){return t!==void 0&&t.enterprise!==void 0}class wC{constructor(e){if(this.siteKey="",this.recaptchaEnforcementState=[],e.recaptchaKey===void 0)throw new Error("recaptchaKey undefined");this.siteKey=e.recaptchaKey.split("/")[3],this.recaptchaEnforcementState=e.recaptchaEnforcementState}getProviderEnforcementState(e){if(!this.recaptchaEnforcementState||this.recaptchaEnforcementState.length===0)return null;for(const n of this.recaptchaEnforcementState)if(n.provider&&n.provider===e)return vC(n.enforcementState);return null}isProviderEnabled(e){return this.getProviderEnforcementState(e)==="ENFORCE"||this.getProviderEnforcementState(e)==="AUDIT"}}async function SC(t,e){return gn(t,"GET","/v2/recaptchaConfig",mn(t,e))}/**
 * @license
 * Copyright 2020 Google LLC
 *
 * Licensed under the Apache License, Version 2.0 (the "License");
 * you may not use this file except in compliance with the License.
 * You may obtain a copy of the License at
 *
 *   http://www.apache.org/licenses/LICENSE-2.0
 *
 * Unless required by applicable law or agreed to in writing, software
 * distributed under the License is distributed on an "AS IS" BASIS,
 * WITHOUT WARRANTIES OR CONDITIONS OF ANY KIND, either express or implied.
 * See the License for the specific language governing permissions and
 * limitations under the License.
 */async function kC(t,e){return gn(t,"POST","/v1/accounts:delete",e)}async function Sv(t,e){return gn(t,"POST","/v1/accounts:lookup",e)}/**
 * @license
 * Copyright 2020 Google LLC
 *
 * Licensed under the Apache License, Version 2.0 (the "License");
 * you may not use this file except in compliance with the License.
 * You may obtain a copy of the License at
 *
 *   http://www.apache.org/licenses/LICENSE-2.0
 *
 * Unless required by applicable law or agreed to in writing, software
 * distributed under the License is distributed on an "AS IS" BASIS,
 * WITHOUT WARRANTIES OR CONDITIONS OF ANY KIND, either express or implied.
 * See the License for the specific language governing permissions and
 * limitations under the License.
 */function as(t){if(t)try{const e=new Date(Number(t));if(!isNaN(e.getTime()))return e.toUTCString()}catch{}}async function EC(t,e=!1){const n=je(t),r=await n.getIdToken(e),i=ih(r);j(i&&i.exp&&i.auth_time&&i.iat,n.auth,"internal-error");const s=typeof i.firebase=="object"?i.firebase:void 0,o=s==null?void 0:s.sign_in_provider;return{claims:i,token:r,authTime:as(vc(i.auth_time)),issuedAtTime:as(vc(i.iat)),expirationTime:as(vc(i.exp)),signInProvider:o||null,signInSecondFactor:(s==null?void 0:s.sign_in_second_factor)||null}}function vc(t){return Number(t)*1e3}function ih(t){const[e,n,r]=t.split(".");if(e===void 0||n===void 0||r===void 0)return Zo("JWT malformed, contained fewer than 3 sections"),null;try{const i=Pa(n);return i?JSON.parse(i):(Zo("Failed to decode base64 JWT payload"),null)}catch(i){return Zo("Caught error parsing JWT payload as JSON",i==null?void 0:i.toString()),null}}function kp(t){const e=ih(t);return j(e,"internal-error"),j(typeof e.exp<"u","internal-error"),j(typeof e.iat<"u","internal-error"),Number(e.exp)-Number(e.iat)}/**
 * @license
 * Copyright 2020 Google LLC
 *
 * Licensed under the Apache License, Version 2.0 (the "License");
 * you may not use this file except in compliance with the License.
 * You may obtain a copy of the License at
 *
 *   http://www.apache.org/licenses/LICENSE-2.0
 *
 * Unless required by applicable law or agreed to in writing, software
 * distributed under the License is distributed on an "AS IS" BASIS,
 * WITHOUT WARRANTIES OR CONDITIONS OF ANY KIND, either express or implied.
 * See the License for the specific language governing permissions and
 * limitations under the License.
 */async function Fs(t,e,n=!1){if(n)return e;try{return await e}catch(r){throw r instanceof Gt&&CC(r)&&t.auth.currentUser===t&&await t.auth.signOut(),r}}function CC({code:t}){return t==="auth/user-disabled"||t==="auth/user-token-expired"}/**
 * @license
 * Copyright 2020 Google LLC
 *
 * Licensed under the Apache License, Version 2.0 (the "License");
 * you may not use this file except in compliance with the License.
 * You may obtain a copy of the License at
 *
 *   http://www.apache.org/licenses/LICENSE-2.0
 *
 * Unless required by applicable law or agreed to in writing, software
 * distributed under the License is distributed on an "AS IS" BASIS,
 * WITHOUT WARRANTIES OR CONDITIONS OF ANY KIND, either express or implied.
 * See the License for the specific language governing permissions and
 * limitations under the License.
 */class IC{constructor(e){this.user=e,this.isRunning=!1,this.timerId=null,this.errorBackoff=3e4}_start(){this.isRunning||(this.isRunning=!0,this.schedule())}_stop(){this.isRunning&&(this.isRunning=!1,this.timerId!==null&&clearTimeout(this.timerId))}getInterval(e){var n;if(e){const r=this.errorBackoff;return this.errorBackoff=Math.min(this.errorBackoff*2,96e4),r}else{this.errorBackoff=3e4;const i=((n=this.user.stsTokenManager.expirationTime)!==null&&n!==void 0?n:0)-Date.now()-3e5;return Math.max(0,i)}}schedule(e=!1){if(!this.isRunning)return;const n=this.getInterval(e);this.timerId=setTimeout(async()=>{await this.iteration()},n)}async iteration(){try{await this.user.getIdToken(!0)}catch(e){(e==null?void 0:e.code)==="auth/network-request-failed"&&this.schedule(!0);return}this.schedule()}}/**
 * @license
 * Copyright 2020 Google LLC
 *
 * Licensed under the Apache License, Version 2.0 (the "License");
 * you may not use this file except in compliance with the License.
 * You may obtain a copy of the License at
 *
 *   http://www.apache.org/licenses/LICENSE-2.0
 *
 * Unless required by applicable law or agreed to in writing, software
 * distributed under the License is distributed on an "AS IS" BASIS,
 * WITHOUT WARRANTIES OR CONDITIONS OF ANY KIND, either express or implied.
 * See the License for the specific language governing permissions and
 * limitations under the License.
 */class Lu{constructor(e,n){this.createdAt=e,this.lastLoginAt=n,this._initializeTime()}_initializeTime(){this.lastSignInTime=as(this.lastLoginAt),this.creationTime=as(this.createdAt)}_copy(e){this.createdAt=e.createdAt,this.lastLoginAt=e.lastLoginAt,this._initializeTime()}toJSON(){return{createdAt:this.createdAt,lastLoginAt:this.lastLoginAt}}}/**
 * @license
 * Copyright 2019 Google LLC
 *
 * Licensed under the Apache License, Version 2.0 (the "License");
 * you may not use this file except in compliance with the License.
 * You may obtain a copy of the License at
 *
 *   http://www.apache.org/licenses/LICENSE-2.0
 *
 * Unless required by applicable law or agreed to in writing, software
 * distributed under the License is distributed on an "AS IS" BASIS,
 * WITHOUT WARRANTIES OR CONDITIONS OF ANY KIND, either express or implied.
 * See the License for the specific language governing permissions and
 * limitations under the License.
 */async function La(t){var e;const n=t.auth,r=await t.getIdToken(),i=await Fs(t,Sv(n,{idToken:r}));j(i==null?void 0:i.users.length,n,"internal-error");const s=i.users[0];t._notifyReloadListener(s);const o=!((e=s.providerUserInfo)===null||e===void 0)&&e.length?kv(s.providerUserInfo):[],a=xC(t.providerData,o),l=t.isAnonymous,u=!(t.email&&s.passwordHash)&&!(a!=null&&a.length),d=l?u:!1,h={uid:s.localId,displayName:s.displayName||null,photoURL:s.photoUrl||null,email:s.email||null,emailVerified:s.emailVerified||!1,phoneNumber:s.phoneNumber||null,tenantId:s.tenantId||null,providerData:a,metadata:new Lu(s.createdAt,s.lastLoginAt),isAnonymous:d};Object.assign(t,h)}async function TC(t){const e=je(t);await La(e),await e.auth._persistUserIfCurrent(e),e.auth._notifyListenersIfCurrent(e)}function xC(t,e){return[...t.filter(r=>!e.some(i=>i.providerId===r.providerId)),...e]}function kv(t){return t.map(e=>{var{providerId:n}=e,r=eh(e,["providerId"]);return{providerId:n,uid:r.rawId||"",displayName:r.displayName||null,email:r.email||null,phoneNumber:r.phoneNumber||null,photoURL:r.photoUrl||null}})}/**
 * @license
 * Copyright 2020 Google LLC
 *
 * Licensed under the Apache License, Version 2.0 (the "License");
 * you may not use this file except in compliance with the License.
 * You may obtain a copy of the License at
 *
 *   http://www.apache.org/licenses/LICENSE-2.0
 *
 * Unless required by applicable law or agreed to in writing, software
 * distributed under the License is distributed on an "AS IS" BASIS,
 * WITHOUT WARRANTIES OR CONDITIONS OF ANY KIND, either express or implied.
 * See the License for the specific language governing permissions and
 * limitations under the License.
 */async function NC(t,e){const n=await _v(t,{},async()=>{const r=Ii({grant_type:"refresh_token",refresh_token:e}).slice(1),{tokenApiHost:i,apiKey:s}=t.config,o=wv(t,i,"/v1/token",`key=${s}`),a=await t._getAdditionalHeaders();return a["Content-Type"]="application/x-www-form-urlencoded",vv.fetch()(o,{method:"POST",headers:a,body:r})});return{accessToken:n.access_token,expiresIn:n.expires_in,refreshToken:n.refresh_token}}async function bC(t,e){return gn(t,"POST","/v2/accounts:revokeToken",mn(t,e))}/**
 * @license
 * Copyright 2020 Google LLC
 *
 * Licensed under the Apache License, Version 2.0 (the "License");
 * you may not use this file except in compliance with the License.
 * You may obtain a copy of the License at
 *
 *   http://www.apache.org/licenses/LICENSE-2.0
 *
 * Unless required by applicable law or agreed to in writing, software
 * distributed under the License is distributed on an "AS IS" BASIS,
 * WITHOUT WARRANTIES OR CONDITIONS OF ANY KIND, either express or implied.
 * See the License for the specific language governing permissions and
 * limitations under the License.
 */class ti{constructor(){this.refreshToken=null,this.accessToken=null,this.expirationTime=null}get isExpired(){return!this.expirationTime||Date.now()>this.expirationTime-3e4}updateFromServerResponse(e){j(e.idToken,"internal-error"),j(typeof e.idToken<"u","internal-error"),j(typeof e.refreshToken<"u","internal-error");const n="expiresIn"in e&&typeof e.expiresIn<"u"?Number(e.expiresIn):kp(e.idToken);this.updateTokensAndExpiration(e.idToken,e.refreshToken,n)}updateFromIdToken(e){j(e.length!==0,"internal-error");const n=kp(e);this.updateTokensAndExpiration(e,null,n)}async getToken(e,n=!1){return!n&&this.accessToken&&!this.isExpired?this.accessToken:(j(this.refreshToken,e,"user-token-expired"),this.refreshToken?(await this.refresh(e,this.refreshToken),this.accessToken):null)}clearRefreshToken(){this.refreshToken=null}async refresh(e,n){const{accessToken:r,refreshToken:i,expiresIn:s}=await NC(e,n);this.updateTokensAndExpiration(r,i,Number(s))}updateTokensAndExpiration(e,n,r){this.refreshToken=n||null,this.accessToken=e||null,this.expirationTime=Date.now()+r*1e3}static fromJSON(e,n){const{refreshToken:r,accessToken:i,expirationTime:s}=n,o=new ti;return r&&(j(typeof r=="string","internal-error",{appName:e}),o.refreshToken=r),i&&(j(typeof i=="string","internal-error",{appName:e}),o.accessToken=i),s&&(j(typeof s=="number","internal-error",{appName:e}),o.expirationTime=s),o}toJSON(){return{refreshToken:this.refreshToken,accessToken:this.accessToken,expirationTime:this.expirationTime}}_assign(e){this.accessToken=e.accessToken,this.refreshToken=e.refreshToken,this.expirationTime=e.expirationTime}_clone(){return Object.assign(new ti,this.toJSON())}_performRefresh(){return Zt("not implemented")}}/**
 * @license
 * Copyright 2020 Google LLC
 *
 * Licensed under the Apache License, Version 2.0 (the "License");
 * you may not use this file except in compliance with the License.
 * You may obtain a copy of the License at
 *
 *   http://www.apache.org/licenses/LICENSE-2.0
 *
 * Unless required by applicable law or agreed to in writing, software
 * distributed under the License is distributed on an "AS IS" BASIS,
 * WITHOUT WARRANTIES OR CONDITIONS OF ANY KIND, either express or implied.
 * See the License for the specific language governing permissions and
 * limitations under the License.
 */function Sn(t,e){j(typeof t=="string"||typeof t>"u","internal-error",{appName:e})}class en{constructor(e){var{uid:n,auth:r,stsTokenManager:i}=e,s=eh(e,["uid","auth","stsTokenManager"]);this.providerId="firebase",this.proactiveRefresh=new IC(this),this.reloadUserInfo=null,this.reloadListener=null,this.uid=n,this.auth=r,this.stsTokenManager=i,this.accessToken=i.accessToken,this.displayName=s.displayName||null,this.email=s.email||null,this.emailVerified=s.emailVerified||!1,this.phoneNumber=s.phoneNumber||null,this.photoURL=s.photoURL||null,this.isAnonymous=s.isAnonymous||!1,this.tenantId=s.tenantId||null,this.providerData=s.providerData?[...s.providerData]:[],this.metadata=new Lu(s.createdAt||void 0,s.lastLoginAt||void 0)}async getIdToken(e){const n=await Fs(this,this.stsTokenManager.getToken(this.auth,e));return j(n,this.auth,"internal-error"),this.accessToken!==n&&(this.accessToken=n,await this.auth._persistUserIfCurrent(this),this.auth._notifyListenersIfCurrent(this)),n}getIdTokenResult(e){return EC(this,e)}reload(){return TC(this)}_assign(e){this!==e&&(j(this.uid===e.uid,this.auth,"internal-error"),this.displayName=e.displayName,this.photoURL=e.photoURL,this.email=e.email,this.emailVerified=e.emailVerified,this.phoneNumber=e.phoneNumber,this.isAnonymous=e.isAnonymous,this.tenantId=e.tenantId,this.providerData=e.providerData.map(n=>Object.assign({},n)),this.metadata._copy(e.metadata),this.stsTokenManager._assign(e.stsTokenManager))}_clone(e){const n=new en(Object.assign(Object.assign({},this),{auth:e,stsTokenManager:this.stsTokenManager._clone()}));return n.metadata._copy(this.metadata),n}_onReload(e){j(!this.reloadListener,this.auth,"internal-error"),this.reloadListener=e,this.reloadUserInfo&&(this._notifyReloadListener(this.reloadUserInfo),this.reloadUserInfo=null)}_notifyReloadListener(e){this.reloadListener?this.reloadListener(e):this.reloadUserInfo=e}_startProactiveRefresh(){this.proactiveRefresh._start()}_stopProactiveRefresh(){this.proactiveRefresh._stop()}async _updateTokensIfNecessary(e,n=!1){let r=!1;e.idToken&&e.idToken!==this.stsTokenManager.accessToken&&(this.stsTokenManager.updateFromServerResponse(e),r=!0),n&&await La(this),await this.auth._persistUserIfCurrent(this),r&&this.auth._notifyListenersIfCurrent(this)}async delete(){if(Rt(this.auth.app))return Promise.reject(sn(this.auth));const e=await this.getIdToken();return await Fs(this,kC(this.auth,{idToken:e})),this.stsTokenManager.clearRefreshToken(),this.auth.signOut()}toJSON(){return Object.assign(Object.assign({uid:this.uid,email:this.email||void 0,emailVerified:this.emailVerified,displayName:this.displayName||void 0,isAnonymous:this.isAnonymous,photoURL:this.photoURL||void 0,phoneNumber:this.phoneNumber||void 0,tenantId:this.tenantId||void 0,providerData:this.providerData.map(e=>Object.assign({},e)),stsTokenManager:this.stsTokenManager.toJSON(),_redirectEventId:this._redirectEventId},this.metadata.toJSON()),{apiKey:this.auth.config.apiKey,appName:this.auth.name})}get refreshToken(){return this.stsTokenManager.refreshToken||""}static _fromJSON(e,n){var r,i,s,o,a,l,u,d;const h=(r=n.displayName)!==null&&r!==void 0?r:void 0,f=(i=n.email)!==null&&i!==void 0?i:void 0,y=(s=n.phoneNumber)!==null&&s!==void 0?s:void 0,_=(o=n.photoURL)!==null&&o!==void 0?o:void 0,v=(a=n.tenantId)!==null&&a!==void 0?a:void 0,k=(l=n._redirectEventId)!==null&&l!==void 0?l:void 0,m=(u=n.createdAt)!==null&&u!==void 0?u:void 0,p=(d=n.lastLoginAt)!==null&&d!==void 0?d:void 0,{uid:g,emailVerified:S,isAnonymous:x,providerData:P,stsTokenManager:b}=n;j(g&&b,e,"internal-error");const N=ti.fromJSON(this.name,b);j(typeof g=="string",e,"internal-error"),Sn(h,e.name),Sn(f,e.name),j(typeof S=="boolean",e,"internal-error"),j(typeof x=="boolean",e,"internal-error"),Sn(y,e.name),Sn(_,e.name),Sn(v,e.name),Sn(k,e.name),Sn(m,e.name),Sn(p,e.name);const z=new en({uid:g,auth:e,email:f,emailVerified:S,displayName:h,isAnonymous:x,photoURL:_,phoneNumber:y,tenantId:v,stsTokenManager:N,createdAt:m,lastLoginAt:p});return P&&Array.isArray(P)&&(z.providerData=P.map(O=>Object.assign({},O))),k&&(z._redirectEventId=k),z}static async _fromIdTokenResponse(e,n,r=!1){const i=new ti;i.updateFromServerResponse(n);const s=new en({uid:n.localId,auth:e,stsTokenManager:i,isAnonymous:r});return await La(s),s}static async _fromGetAccountInfoResponse(e,n,r){const i=n.users[0];j(i.localId!==void 0,"internal-error");const s=i.providerUserInfo!==void 0?kv(i.providerUserInfo):[],o=!(i.email&&i.passwordHash)&&!(s!=null&&s.length),a=new ti;a.updateFromIdToken(r);const l=new en({uid:i.localId,auth:e,stsTokenManager:a,isAnonymous:o}),u={uid:i.localId,displayName:i.displayName||null,photoURL:i.photoUrl||null,email:i.email||null,emailVerified:i.emailVerified||!1,phoneNumber:i.phoneNumber||null,tenantId:i.tenantId||null,providerData:s,metadata:new Lu(i.createdAt,i.lastLoginAt),isAnonymous:!(i.email&&i.passwordHash)&&!(s!=null&&s.length)};return Object.assign(l,u),l}}/**
 * @license
 * Copyright 2020 Google LLC
 *
 * Licensed under the Apache License, Version 2.0 (the "License");
 * you may not use this file except in compliance with the License.
 * You may obtain a copy of the License at
 *
 *   http://www.apache.org/licenses/LICENSE-2.0
 *
 * Unless required by applicable law or agreed to in writing, software
 * distributed under the License is distributed on an "AS IS" BASIS,
 * WITHOUT WARRANTIES OR CONDITIONS OF ANY KIND, either express or implied.
 * See the License for the specific language governing permissions and
 * limitations under the License.
 */const Ep=new Map;function tn(t){hn(t instanceof Function,"Expected a class definition");let e=Ep.get(t);return e?(hn(e instanceof t,"Instance stored in cache mismatched with class"),e):(e=new t,Ep.set(t,e),e)}/**
 * @license
 * Copyright 2019 Google LLC
 *
 * Licensed under the Apache License, Version 2.0 (the "License");
 * you may not use this file except in compliance with the License.
 * You may obtain a copy of the License at
 *
 *   http://www.apache.org/licenses/LICENSE-2.0
 *
 * Unless required by applicable law or agreed to in writing, software
 * distributed under the License is distributed on an "AS IS" BASIS,
 * WITHOUT WARRANTIES OR CONDITIONS OF ANY KIND, either express or implied.
 * See the License for the specific language governing permissions and
 * limitations under the License.
 */class Ev{constructor(){this.type="NONE",this.storage={}}async _isAvailable(){return!0}async _set(e,n){this.storage[e]=n}async _get(e){const n=this.storage[e];return n===void 0?null:n}async _remove(e){delete this.storage[e]}_addListener(e,n){}_removeListener(e,n){}}Ev.type="NONE";const Cp=Ev;/**
 * @license
 * Copyright 2019 Google LLC
 *
 * Licensed under the Apache License, Version 2.0 (the "License");
 * you may not use this file except in compliance with the License.
 * You may obtain a copy of the License at
 *
 *   http://www.apache.org/licenses/LICENSE-2.0
 *
 * Unless required by applicable law or agreed to in writing, software
 * distributed under the License is distributed on an "AS IS" BASIS,
 * WITHOUT WARRANTIES OR CONDITIONS OF ANY KIND, either express or implied.
 * See the License for the specific language governing permissions and
 * limitations under the License.
 */function ea(t,e,n){return`firebase:${t}:${e}:${n}`}class ni{constructor(e,n,r){this.persistence=e,this.auth=n,this.userKey=r;const{config:i,name:s}=this.auth;this.fullUserKey=ea(this.userKey,i.apiKey,s),this.fullPersistenceKey=ea("persistence",i.apiKey,s),this.boundEventHandler=n._onStorageEvent.bind(n),this.persistence._addListener(this.fullUserKey,this.boundEventHandler)}setCurrentUser(e){return this.persistence._set(this.fullUserKey,e.toJSON())}async getCurrentUser(){const e=await this.persistence._get(this.fullUserKey);return e?en._fromJSON(this.auth,e):null}removeCurrentUser(){return this.persistence._remove(this.fullUserKey)}savePersistenceForRedirect(){return this.persistence._set(this.fullPersistenceKey,this.persistence.type)}async setPersistence(e){if(this.persistence===e)return;const n=await this.getCurrentUser();if(await this.removeCurrentUser(),this.persistence=e,n)return this.setCurrentUser(n)}delete(){this.persistence._removeListener(this.fullUserKey,this.boundEventHandler)}static async create(e,n,r="authUser"){if(!n.length)return new ni(tn(Cp),e,r);const i=(await Promise.all(n.map(async u=>{if(await u._isAvailable())return u}))).filter(u=>u);let s=i[0]||tn(Cp);const o=ea(r,e.config.apiKey,e.name);let a=null;for(const u of n)try{const d=await u._get(o);if(d){const h=en._fromJSON(e,d);u!==s&&(a=h),s=u;break}}catch{}const l=i.filter(u=>u._shouldAllowMigration);return!s._shouldAllowMigration||!l.length?new ni(s,e,r):(s=l[0],a&&await s._set(o,a.toJSON()),await Promise.all(n.map(async u=>{if(u!==s)try{await u._remove(o)}catch{}})),new ni(s,e,r))}}/**
 * @license
 * Copyright 2020 Google LLC
 *
 * Licensed under the Apache License, Version 2.0 (the "License");
 * you may not use this file except in compliance with the License.
 * You may obtain a copy of the License at
 *
 *   http://www.apache.org/licenses/LICENSE-2.0
 *
 * Unless required by applicable law or agreed to in writing, software
 * distributed under the License is distributed on an "AS IS" BASIS,
 * WITHOUT WARRANTIES OR CONDITIONS OF ANY KIND, either express or implied.
 * See the License for the specific language governing permissions and
 * limitations under the License.
 */function Ip(t){const e=t.toLowerCase();if(e.includes("opera/")||e.includes("opr/")||e.includes("opios/"))return"Opera";if(xv(e))return"IEMobile";if(e.includes("msie")||e.includes("trident/"))return"IE";if(e.includes("edge/"))return"Edge";if(Cv(e))return"Firefox";if(e.includes("silk/"))return"Silk";if(bv(e))return"Blackberry";if(Pv(e))return"Webos";if(Iv(e))return"Safari";if((e.includes("chrome/")||Tv(e))&&!e.includes("edge/"))return"Chrome";if(Nv(e))return"Android";{const n=/([a-zA-Z\d\.]+)\/[a-zA-Z\d\.]*$/,r=t.match(n);if((r==null?void 0:r.length)===2)return r[1]}return"Other"}function Cv(t=Ke()){return/firefox\//i.test(t)}function Iv(t=Ke()){const e=t.toLowerCase();return e.includes("safari/")&&!e.includes("chrome/")&&!e.includes("crios/")&&!e.includes("android")}function Tv(t=Ke()){return/crios\//i.test(t)}function xv(t=Ke()){return/iemobile/i.test(t)}function Nv(t=Ke()){return/android/i.test(t)}function bv(t=Ke()){return/blackberry/i.test(t)}function Pv(t=Ke()){return/webos/i.test(t)}function sh(t=Ke()){return/iphone|ipad|ipod/i.test(t)||/macintosh/i.test(t)&&/mobile/i.test(t)}function PC(t=Ke()){var e;return sh(t)&&!!(!((e=window.navigator)===null||e===void 0)&&e.standalone)}function RC(){return zk()&&document.documentMode===10}function Rv(t=Ke()){return sh(t)||Nv(t)||Pv(t)||bv(t)||/windows phone/i.test(t)||xv(t)}/**
 * @license
 * Copyright 2020 Google LLC
 *
 * Licensed under the Apache License, Version 2.0 (the "License");
 * you may not use this file except in compliance with the License.
 * You may obtain a copy of the License at
 *
 *   http://www.apache.org/licenses/LICENSE-2.0
 *
 * Unless required by applicable law or agreed to in writing, software
 * distributed under the License is distributed on an "AS IS" BASIS,
 * WITHOUT WARRANTIES OR CONDITIONS OF ANY KIND, either express or implied.
 * See the License for the specific language governing permissions and
 * limitations under the License.
 */function Av(t,e=[]){let n;switch(t){case"Browser":n=Ip(Ke());break;case"Worker":n=`${Ip(Ke())}-${t}`;break;default:n=t}const r=e.length?e.join(","):"FirebaseCore-web";return`${n}/JsCore/${Ti}/${r}`}/**
 * @license
 * Copyright 2022 Google LLC
 *
 * Licensed under the Apache License, Version 2.0 (the "License");
 * you may not use this file except in compliance with the License.
 * You may obtain a copy of the License at
 *
 *   http://www.apache.org/licenses/LICENSE-2.0
 *
 * Unless required by applicable law or agreed to in writing, software
 * distributed under the License is distributed on an "AS IS" BASIS,
 * WITHOUT WARRANTIES OR CONDITIONS OF ANY KIND, either express or implied.
 * See the License for the specific language governing permissions and
 * limitations under the License.
 */class AC{constructor(e){this.auth=e,this.queue=[]}pushCallback(e,n){const r=s=>new Promise((o,a)=>{try{const l=e(s);o(l)}catch(l){a(l)}});r.onAbort=n,this.queue.push(r);const i=this.queue.length-1;return()=>{this.queue[i]=()=>Promise.resolve()}}async runMiddleware(e){if(this.auth.currentUser===e)return;const n=[];try{for(const r of this.queue)await r(e),r.onAbort&&n.push(r.onAbort)}catch(r){n.reverse();for(const i of n)try{i()}catch{}throw this.auth._errorFactory.create("login-blocked",{originalMessage:r==null?void 0:r.message})}}}/**
 * @license
 * Copyright 2023 Google LLC
 *
 * Licensed under the Apache License, Version 2.0 (the "License");
 * you may not use this file except in compliance with the License.
 * You may obtain a copy of the License at
 *
 *   http://www.apache.org/licenses/LICENSE-2.0
 *
 * Unless required by applicable law or agreed to in writing, software
 * distributed under the License is distributed on an "AS IS" BASIS,
 * WITHOUT WARRANTIES OR CONDITIONS OF ANY KIND, either express or implied.
 * See the License for the specific language governing permissions and
 * limitations under the License.
 */async function LC(t,e={}){return gn(t,"GET","/v2/passwordPolicy",mn(t,e))}/**
 * @license
 * Copyright 2023 Google LLC
 *
 * Licensed under the Apache License, Version 2.0 (the "License");
 * you may not use this file except in compliance with the License.
 * You may obtain a copy of the License at
 *
 *   http://www.apache.org/licenses/LICENSE-2.0
 *
 * Unless required by applicable law or agreed to in writing, software
 * distributed under the License is distributed on an "AS IS" BASIS,
 * WITHOUT WARRANTIES OR CONDITIONS OF ANY KIND, either express or implied.
 * See the License for the specific language governing permissions and
 * limitations under the License.
 */const OC=6;class DC{constructor(e){var n,r,i,s;const o=e.customStrengthOptions;this.customStrengthOptions={},this.customStrengthOptions.minPasswordLength=(n=o.minPasswordLength)!==null&&n!==void 0?n:OC,o.maxPasswordLength&&(this.customStrengthOptions.maxPasswordLength=o.maxPasswordLength),o.containsLowercaseCharacter!==void 0&&(this.customStrengthOptions.containsLowercaseLetter=o.containsLowercaseCharacter),o.containsUppercaseCharacter!==void 0&&(this.customStrengthOptions.containsUppercaseLetter=o.containsUppercaseCharacter),o.containsNumericCharacter!==void 0&&(this.customStrengthOptions.containsNumericCharacter=o.containsNumericCharacter),o.containsNonAlphanumericCharacter!==void 0&&(this.customStrengthOptions.containsNonAlphanumericCharacter=o.containsNonAlphanumericCharacter),this.enforcementState=e.enforcementState,this.enforcementState==="ENFORCEMENT_STATE_UNSPECIFIED"&&(this.enforcementState="OFF"),this.allowedNonAlphanumericCharacters=(i=(r=e.allowedNonAlphanumericCharacters)===null||r===void 0?void 0:r.join(""))!==null&&i!==void 0?i:"",this.forceUpgradeOnSignin=(s=e.forceUpgradeOnSignin)!==null&&s!==void 0?s:!1,this.schemaVersion=e.schemaVersion}validatePassword(e){var n,r,i,s,o,a;const l={isValid:!0,passwordPolicy:this};return this.validatePasswordLengthOptions(e,l),this.validatePasswordCharacterOptions(e,l),l.isValid&&(l.isValid=(n=l.meetsMinPasswordLength)!==null&&n!==void 0?n:!0),l.isValid&&(l.isValid=(r=l.meetsMaxPasswordLength)!==null&&r!==void 0?r:!0),l.isValid&&(l.isValid=(i=l.containsLowercaseLetter)!==null&&i!==void 0?i:!0),l.isValid&&(l.isValid=(s=l.containsUppercaseLetter)!==null&&s!==void 0?s:!0),l.isValid&&(l.isValid=(o=l.containsNumericCharacter)!==null&&o!==void 0?o:!0),l.isValid&&(l.isValid=(a=l.containsNonAlphanumericCharacter)!==null&&a!==void 0?a:!0),l}validatePasswordLengthOptions(e,n){const r=this.customStrengthOptions.minPasswordLength,i=this.customStrengthOptions.maxPasswordLength;r&&(n.meetsMinPasswordLength=e.length>=r),i&&(n.meetsMaxPasswordLength=e.length<=i)}validatePasswordCharacterOptions(e,n){this.updatePasswordCharacterOptionsStatuses(n,!1,!1,!1,!1);let r;for(let i=0;i<e.length;i++)r=e.charAt(i),this.updatePasswordCharacterOptionsStatuses(n,r>="a"&&r<="z",r>="A"&&r<="Z",r>="0"&&r<="9",this.allowedNonAlphanumericCharacters.includes(r))}updatePasswordCharacterOptionsStatuses(e,n,r,i,s){this.customStrengthOptions.containsLowercaseLetter&&(e.containsLowercaseLetter||(e.containsLowercaseLetter=n)),this.customStrengthOptions.containsUppercaseLetter&&(e.containsUppercaseLetter||(e.containsUppercaseLetter=r)),this.customStrengthOptions.containsNumericCharacter&&(e.containsNumericCharacter||(e.containsNumericCharacter=i)),this.customStrengthOptions.containsNonAlphanumericCharacter&&(e.containsNonAlphanumericCharacter||(e.containsNonAlphanumericCharacter=s))}}/**
 * @license
 * Copyright 2020 Google LLC
 *
 * Licensed under the Apache License, Version 2.0 (the "License");
 * you may not use this file except in compliance with the License.
 * You may obtain a copy of the License at
 *
 *   http://www.apache.org/licenses/LICENSE-2.0
 *
 * Unless required by applicable law or agreed to in writing, software
 * distributed under the License is distributed on an "AS IS" BASIS,
 * WITHOUT WARRANTIES OR CONDITIONS OF ANY KIND, either express or implied.
 * See the License for the specific language governing permissions and
 * limitations under the License.
 */class MC{constructor(e,n,r,i){this.app=e,this.heartbeatServiceProvider=n,this.appCheckServiceProvider=r,this.config=i,this.currentUser=null,this.emulatorConfig=null,this.operations=Promise.resolve(),this.authStateSubscription=new Tp(this),this.idTokenSubscription=new Tp(this),this.beforeStateQueue=new AC(this),this.redirectUser=null,this.isProactiveRefreshEnabled=!1,this.EXPECTED_PASSWORD_POLICY_SCHEMA_VERSION=1,this._canInitEmulator=!0,this._isInitialized=!1,this._deleted=!1,this._initializationPromise=null,this._popupRedirectResolver=null,this._errorFactory=yv,this._agentRecaptchaConfig=null,this._tenantRecaptchaConfigs={},this._projectPasswordPolicy=null,this._tenantPasswordPolicies={},this.lastNotifiedUid=void 0,this.languageCode=null,this.tenantId=null,this.settings={appVerificationDisabledForTesting:!1},this.frameworks=[],this.name=e.name,this.clientVersion=i.sdkClientVersion}_initializeWithPersistence(e,n){return n&&(this._popupRedirectResolver=tn(n)),this._initializationPromise=this.queue(async()=>{var r,i;if(!this._deleted&&(this.persistenceManager=await ni.create(this,e),!this._deleted)){if(!((r=this._popupRedirectResolver)===null||r===void 0)&&r._shouldInitProactively)try{await this._popupRedirectResolver._initialize(this)}catch{}await this.initializeCurrentUser(n),this.lastNotifiedUid=((i=this.currentUser)===null||i===void 0?void 0:i.uid)||null,!this._deleted&&(this._isInitialized=!0)}}),this._initializationPromise}async _onStorageEvent(){if(this._deleted)return;const e=await this.assertedPersistence.getCurrentUser();if(!(!this.currentUser&&!e)){if(this.currentUser&&e&&this.currentUser.uid===e.uid){this._currentUser._assign(e),await this.currentUser.getIdToken();return}await this._updateCurrentUser(e,!0)}}async initializeCurrentUserFromIdToken(e){try{const n=await Sv(this,{idToken:e}),r=await en._fromGetAccountInfoResponse(this,n,e);await this.directlySetCurrentUser(r)}catch(n){console.warn("FirebaseServerApp could not login user with provided authIdToken: ",n),await this.directlySetCurrentUser(null)}}async initializeCurrentUser(e){var n;if(Rt(this.app)){const o=this.app.settings.authIdToken;return o?new Promise(a=>{setTimeout(()=>this.initializeCurrentUserFromIdToken(o).then(a,a))}):this.directlySetCurrentUser(null)}const r=await this.assertedPersistence.getCurrentUser();let i=r,s=!1;if(e&&this.config.authDomain){await this.getOrInitRedirectPersistenceManager();const o=(n=this.redirectUser)===null||n===void 0?void 0:n._redirectEventId,a=i==null?void 0:i._redirectEventId,l=await this.tryRedirectSignIn(e);(!o||o===a)&&(l!=null&&l.user)&&(i=l.user,s=!0)}if(!i)return this.directlySetCurrentUser(null);if(!i._redirectEventId){if(s)try{await this.beforeStateQueue.runMiddleware(i)}catch(o){i=r,this._popupRedirectResolver._overrideRedirectResult(this,()=>Promise.reject(o))}return i?this.reloadAndSetCurrentUserOrClear(i):this.directlySetCurrentUser(null)}return j(this._popupRedirectResolver,this,"argument-error"),await this.getOrInitRedirectPersistenceManager(),this.redirectUser&&this.redirectUser._redirectEventId===i._redirectEventId?this.directlySetCurrentUser(i):this.reloadAndSetCurrentUserOrClear(i)}async tryRedirectSignIn(e){let n=null;try{n=await this._popupRedirectResolver._completeRedirectFn(this,e,!0)}catch{await this._setRedirectUser(null)}return n}async reloadAndSetCurrentUserOrClear(e){try{await La(e)}catch(n){if((n==null?void 0:n.code)!=="auth/network-request-failed")return this.directlySetCurrentUser(null)}return this.directlySetCurrentUser(e)}useDeviceLanguage(){this.languageCode=mC()}async _delete(){this._deleted=!0}async updateCurrentUser(e){if(Rt(this.app))return Promise.reject(sn(this));const n=e?je(e):null;return n&&j(n.auth.config.apiKey===this.config.apiKey,this,"invalid-user-token"),this._updateCurrentUser(n&&n._clone(this))}async _updateCurrentUser(e,n=!1){if(!this._deleted)return e&&j(this.tenantId===e.tenantId,this,"tenant-id-mismatch"),n||await this.beforeStateQueue.runMiddleware(e),this.queue(async()=>{await this.directlySetCurrentUser(e),this.notifyAuthListeners()})}async signOut(){return Rt(this.app)?Promise.reject(sn(this)):(await this.beforeStateQueue.runMiddleware(null),(this.redirectPersistenceManager||this._popupRedirectResolver)&&await this._setRedirectUser(null),this._updateCurrentUser(null,!0))}setPersistence(e){return Rt(this.app)?Promise.reject(sn(this)):this.queue(async()=>{await this.assertedPersistence.setPersistence(tn(e))})}_getRecaptchaConfig(){return this.tenantId==null?this._agentRecaptchaConfig:this._tenantRecaptchaConfigs[this.tenantId]}async validatePassword(e){this._getPasswordPolicyInternal()||await this._updatePasswordPolicy();const n=this._getPasswordPolicyInternal();return n.schemaVersion!==this.EXPECTED_PASSWORD_POLICY_SCHEMA_VERSION?Promise.reject(this._errorFactory.create("unsupported-password-policy-schema-version",{})):n.validatePassword(e)}_getPasswordPolicyInternal(){return this.tenantId===null?this._projectPasswordPolicy:this._tenantPasswordPolicies[this.tenantId]}async _updatePasswordPolicy(){const e=await LC(this),n=new DC(e);this.tenantId===null?this._projectPasswordPolicy=n:this._tenantPasswordPolicies[this.tenantId]=n}_getPersistence(){return this.assertedPersistence.persistence.type}_updateErrorMap(e){this._errorFactory=new Nr("auth","Firebase",e())}onAuthStateChanged(e,n,r){return this.registerStateListener(this.authStateSubscription,e,n,r)}beforeAuthStateChanged(e,n){return this.beforeStateQueue.pushCallback(e,n)}onIdTokenChanged(e,n,r){return this.registerStateListener(this.idTokenSubscription,e,n,r)}authStateReady(){return new Promise((e,n)=>{if(this.currentUser)e();else{const r=this.onAuthStateChanged(()=>{r(),e()},n)}})}async revokeAccessToken(e){if(this.currentUser){const n=await this.currentUser.getIdToken(),r={providerId:"apple.com",tokenType:"ACCESS_TOKEN",token:e,idToken:n};this.tenantId!=null&&(r.tenantId=this.tenantId),await bC(this,r)}}toJSON(){var e;return{apiKey:this.config.apiKey,authDomain:this.config.authDomain,appName:this.name,currentUser:(e=this._currentUser)===null||e===void 0?void 0:e.toJSON()}}async _setRedirectUser(e,n){const r=await this.getOrInitRedirectPersistenceManager(n);return e===null?r.removeCurrentUser():r.setCurrentUser(e)}async getOrInitRedirectPersistenceManager(e){if(!this.redirectPersistenceManager){const n=e&&tn(e)||this._popupRedirectResolver;j(n,this,"argument-error"),this.redirectPersistenceManager=await ni.create(this,[tn(n._redirectPersistence)],"redirectUser"),this.redirectUser=await this.redirectPersistenceManager.getCurrentUser()}return this.redirectPersistenceManager}async _redirectUserForId(e){var n,r;return this._isInitialized&&await this.queue(async()=>{}),((n=this._currentUser)===null||n===void 0?void 0:n._redirectEventId)===e?this._currentUser:((r=this.redirectUser)===null||r===void 0?void 0:r._redirectEventId)===e?this.redirectUser:null}async _persistUserIfCurrent(e){if(e===this.currentUser)return this.queue(async()=>this.directlySetCurrentUser(e))}_notifyListenersIfCurrent(e){e===this.currentUser&&this.notifyAuthListeners()}_key(){return`${this.config.authDomain}:${this.config.apiKey}:${this.name}`}_startProactiveRefresh(){this.isProactiveRefreshEnabled=!0,this.currentUser&&this._currentUser._startProactiveRefresh()}_stopProactiveRefresh(){this.isProactiveRefreshEnabled=!1,this.currentUser&&this._currentUser._stopProactiveRefresh()}get _currentUser(){return this.currentUser}notifyAuthListeners(){var e,n;if(!this._isInitialized)return;this.idTokenSubscription.next(this.currentUser);const r=(n=(e=this.currentUser)===null||e===void 0?void 0:e.uid)!==null&&n!==void 0?n:null;this.lastNotifiedUid!==r&&(this.lastNotifiedUid=r,this.authStateSubscription.next(this.currentUser))}registerStateListener(e,n,r,i){if(this._deleted)return()=>{};const s=typeof n=="function"?n:n.next.bind(n);let o=!1;const a=this._isInitialized?Promise.resolve():this._initializationPromise;if(j(a,this,"internal-error"),a.then(()=>{o||s(this.currentUser)}),typeof n=="function"){const l=e.addObserver(n,r,i);return()=>{o=!0,l()}}else{const l=e.addObserver(n);return()=>{o=!0,l()}}}async directlySetCurrentUser(e){this.currentUser&&this.currentUser!==e&&this._currentUser._stopProactiveRefresh(),e&&this.isProactiveRefreshEnabled&&e._startProactiveRefresh(),this.currentUser=e,e?await this.assertedPersistence.setCurrentUser(e):await this.assertedPersistence.removeCurrentUser()}queue(e){return this.operations=this.operations.then(e,e),this.operations}get assertedPersistence(){return j(this.persistenceManager,this,"internal-error"),this.persistenceManager}_logFramework(e){!e||this.frameworks.includes(e)||(this.frameworks.push(e),this.frameworks.sort(),this.clientVersion=Av(this.config.clientPlatform,this._getFrameworks()))}_getFrameworks(){return this.frameworks}async _getAdditionalHeaders(){var e;const n={"X-Client-Version":this.clientVersion};this.app.options.appId&&(n["X-Firebase-gmpid"]=this.app.options.appId);const r=await((e=this.heartbeatServiceProvider.getImmediate({optional:!0}))===null||e===void 0?void 0:e.getHeartbeatsHeader());r&&(n["X-Firebase-Client"]=r);const i=await this._getAppCheckToken();return i&&(n["X-Firebase-AppCheck"]=i),n}async _getAppCheckToken(){var e;const n=await((e=this.appCheckServiceProvider.getImmediate({optional:!0}))===null||e===void 0?void 0:e.getToken());return n!=null&&n.error&&dC(`Error while retrieving App Check token: ${n.error}`),n==null?void 0:n.token}}function yn(t){return je(t)}class Tp{constructor(e){this.auth=e,this.observer=null,this.addObserver=qk(n=>this.observer=n)}get next(){return j(this.observer,this.auth,"internal-error"),this.observer.next.bind(this.observer)}}/**
 * @license
 * Copyright 2020 Google LLC
 *
 * Licensed under the Apache License, Version 2.0 (the "License");
 * you may not use this file except in compliance with the License.
 * You may obtain a copy of the License at
 *
 *   http://www.apache.org/licenses/LICENSE-2.0
 *
 * Unless required by applicable law or agreed to in writing, software
 * distributed under the License is distributed on an "AS IS" BASIS,
 * WITHOUT WARRANTIES OR CONDITIONS OF ANY KIND, either express or implied.
 * See the License for the specific language governing permissions and
 * limitations under the License.
 */let wl={async loadJS(){throw new Error("Unable to load external scripts")},recaptchaV2Script:"",recaptchaEnterpriseScript:"",gapiScript:""};function jC(t){wl=t}function Lv(t){return wl.loadJS(t)}function FC(){return wl.recaptchaEnterpriseScript}function UC(){return wl.gapiScript}function zC(t){return`__${t}${Math.floor(Math.random()*1e6)}`}const WC="recaptcha-enterprise",VC="NO_RECAPTCHA";class BC{constructor(e){this.type=WC,this.auth=yn(e)}async verify(e="verify",n=!1){async function r(s){if(!n){if(s.tenantId==null&&s._agentRecaptchaConfig!=null)return s._agentRecaptchaConfig.siteKey;if(s.tenantId!=null&&s._tenantRecaptchaConfigs[s.tenantId]!==void 0)return s._tenantRecaptchaConfigs[s.tenantId].siteKey}return new Promise(async(o,a)=>{SC(s,{clientType:"CLIENT_TYPE_WEB",version:"RECAPTCHA_ENTERPRISE"}).then(l=>{if(l.recaptchaKey===void 0)a(new Error("recaptcha Enterprise site key undefined"));else{const u=new wC(l);return s.tenantId==null?s._agentRecaptchaConfig=u:s._tenantRecaptchaConfigs[s.tenantId]=u,o(u.siteKey)}}).catch(l=>{a(l)})})}function i(s,o,a){const l=window.grecaptcha;Sp(l)?l.enterprise.ready(()=>{l.enterprise.execute(s,{action:e}).then(u=>{o(u)}).catch(()=>{o(VC)})}):a(Error("No reCAPTCHA enterprise script loaded."))}return new Promise((s,o)=>{r(this.auth).then(a=>{if(!n&&Sp(window.grecaptcha))i(a,s,o);else{if(typeof window>"u"){o(new Error("RecaptchaVerifier is only supported in browser"));return}let l=FC();l.length!==0&&(l+=a),Lv(l).then(()=>{i(a,s,o)}).catch(u=>{o(u)})}}).catch(a=>{o(a)})})}}async function xp(t,e,n,r=!1){const i=new BC(t);let s;try{s=await i.verify(n)}catch{s=await i.verify(n,!0)}const o=Object.assign({},e);return r?Object.assign(o,{captchaResp:s}):Object.assign(o,{captchaResponse:s}),Object.assign(o,{clientType:"CLIENT_TYPE_WEB"}),Object.assign(o,{recaptchaVersion:"RECAPTCHA_ENTERPRISE"}),o}async function Oa(t,e,n,r){var i;if(!((i=t._getRecaptchaConfig())===null||i===void 0)&&i.isProviderEnabled("EMAIL_PASSWORD_PROVIDER")){const s=await xp(t,e,n,n==="getOobCode");return r(t,s)}else return r(t,e).catch(async s=>{if(s.code==="auth/missing-recaptcha-token"){console.log(`${n} is protected by reCAPTCHA Enterprise for this project. Automatically triggering the reCAPTCHA flow and restarting the flow.`);const o=await xp(t,e,n,n==="getOobCode");return r(t,o)}else return Promise.reject(s)})}/**
 * @license
 * Copyright 2020 Google LLC
 *
 * Licensed under the Apache License, Version 2.0 (the "License");
 * you may not use this file except in compliance with the License.
 * You may obtain a copy of the License at
 *
 *   http://www.apache.org/licenses/LICENSE-2.0
 *
 * Unless required by applicable law or agreed to in writing, software
 * distributed under the License is distributed on an "AS IS" BASIS,
 * WITHOUT WARRANTIES OR CONDITIONS OF ANY KIND, either express or implied.
 * See the License for the specific language governing permissions and
 * limitations under the License.
 */function HC(t,e){const n=br(t,"auth");if(n.isInitialized()){const i=n.getImmediate(),s=n.getOptions();if(Ms(s,e??{}))return i;Et(i,"already-initialized")}return n.initialize({options:e})}function $C(t,e){const n=(e==null?void 0:e.persistence)||[],r=(Array.isArray(n)?n:[n]).map(tn);e!=null&&e.errorMap&&t._updateErrorMap(e.errorMap),t._initializeWithPersistence(r,e==null?void 0:e.popupRedirectResolver)}function GC(t,e,n){const r=yn(t);j(r._canInitEmulator,r,"emulator-config-failed"),j(/^https?:\/\//.test(e),r,"invalid-emulator-scheme");const i=!1,s=Ov(e),{host:o,port:a}=KC(e),l=a===null?"":`:${a}`;r.config.emulator={url:`${s}//${o}${l}/`},r.settings.appVerificationDisabledForTesting=!0,r.emulatorConfig=Object.freeze({host:o,port:a,protocol:s.replace(":",""),options:Object.freeze({disableWarnings:i})}),qC()}function Ov(t){const e=t.indexOf(":");return e<0?"":t.substr(0,e+1)}function KC(t){const e=Ov(t),n=/(\/\/)?([^?#/]+)/.exec(t.substr(e.length));if(!n)return{host:"",port:null};const r=n[2].split("@").pop()||"",i=/^(\[[^\]]+\])(:|$)/.exec(r);if(i){const s=i[1];return{host:s,port:Np(r.substr(s.length+1))}}else{const[s,o]=r.split(":");return{host:s,port:Np(o)}}}function Np(t){if(!t)return null;const e=Number(t);return isNaN(e)?null:e}function qC(){function t(){const e=document.createElement("p"),n=e.style;e.innerText="Running in emulator mode. Do not use with production credentials.",n.position="fixed",n.width="100%",n.backgroundColor="#ffffff",n.border=".1em solid #000000",n.color="#b50000",n.bottom="0px",n.left="0px",n.margin="0px",n.zIndex="10000",n.textAlign="center",e.classList.add("firebase-emulator-warning"),document.body.appendChild(e)}typeof console<"u"&&typeof console.info=="function"&&console.info("WARNING: You are using the Auth Emulator, which is intended for local testing only.  Do not use with production credentials."),typeof window<"u"&&typeof document<"u"&&(document.readyState==="loading"?window.addEventListener("DOMContentLoaded",t):t())}/**
 * @license
 * Copyright 2020 Google LLC
 *
 * Licensed under the Apache License, Version 2.0 (the "License");
 * you may not use this file except in compliance with the License.
 * You may obtain a copy of the License at
 *
 *   http://www.apache.org/licenses/LICENSE-2.0
 *
 * Unless required by applicable law or agreed to in writing, software
 * distributed under the License is distributed on an "AS IS" BASIS,
 * WITHOUT WARRANTIES OR CONDITIONS OF ANY KIND, either express or implied.
 * See the License for the specific language governing permissions and
 * limitations under the License.
 */class oh{constructor(e,n){this.providerId=e,this.signInMethod=n}toJSON(){return Zt("not implemented")}_getIdTokenResponse(e){return Zt("not implemented")}_linkToIdToken(e,n){return Zt("not implemented")}_getReauthenticationResolver(e){return Zt("not implemented")}}async function YC(t,e){return gn(t,"POST","/v1/accounts:signUp",e)}/**
 * @license
 * Copyright 2020 Google LLC
 *
 * Licensed under the Apache License, Version 2.0 (the "License");
 * you may not use this file except in compliance with the License.
 * You may obtain a copy of the License at
 *
 *   http://www.apache.org/licenses/LICENSE-2.0
 *
 * Unless required by applicable law or agreed to in writing, software
 * distributed under the License is distributed on an "AS IS" BASIS,
 * WITHOUT WARRANTIES OR CONDITIONS OF ANY KIND, either express or implied.
 * See the License for the specific language governing permissions and
 * limitations under the License.
 */async function QC(t,e){return no(t,"POST","/v1/accounts:signInWithPassword",mn(t,e))}async function XC(t,e){return gn(t,"POST","/v1/accounts:sendOobCode",mn(t,e))}async function JC(t,e){return XC(t,e)}/**
 * @license
 * Copyright 2020 Google LLC
 *
 * Licensed under the Apache License, Version 2.0 (the "License");
 * you may not use this file except in compliance with the License.
 * You may obtain a copy of the License at
 *
 *   http://www.apache.org/licenses/LICENSE-2.0
 *
 * Unless required by applicable law or agreed to in writing, software
 * distributed under the License is distributed on an "AS IS" BASIS,
 * WITHOUT WARRANTIES OR CONDITIONS OF ANY KIND, either express or implied.
 * See the License for the specific language governing permissions and
 * limitations under the License.
 */async function ZC(t,e){return no(t,"POST","/v1/accounts:signInWithEmailLink",mn(t,e))}async function eI(t,e){return no(t,"POST","/v1/accounts:signInWithEmailLink",mn(t,e))}/**
 * @license
 * Copyright 2020 Google LLC
 *
 * Licensed under the Apache License, Version 2.0 (the "License");
 * you may not use this file except in compliance with the License.
 * You may obtain a copy of the License at
 *
 *   http://www.apache.org/licenses/LICENSE-2.0
 *
 * Unless required by applicable law or agreed to in writing, software
 * distributed under the License is distributed on an "AS IS" BASIS,
 * WITHOUT WARRANTIES OR CONDITIONS OF ANY KIND, either express or implied.
 * See the License for the specific language governing permissions and
 * limitations under the License.
 */class Us extends oh{constructor(e,n,r,i=null){super("password",r),this._email=e,this._password=n,this._tenantId=i}static _fromEmailAndPassword(e,n){return new Us(e,n,"password")}static _fromEmailAndCode(e,n,r=null){return new Us(e,n,"emailLink",r)}toJSON(){return{email:this._email,password:this._password,signInMethod:this.signInMethod,tenantId:this._tenantId}}static fromJSON(e){const n=typeof e=="string"?JSON.parse(e):e;if(n!=null&&n.email&&(n!=null&&n.password)){if(n.signInMethod==="password")return this._fromEmailAndPassword(n.email,n.password);if(n.signInMethod==="emailLink")return this._fromEmailAndCode(n.email,n.password,n.tenantId)}return null}async _getIdTokenResponse(e){switch(this.signInMethod){case"password":const n={returnSecureToken:!0,email:this._email,password:this._password,clientType:"CLIENT_TYPE_WEB"};return Oa(e,n,"signInWithPassword",QC);case"emailLink":return ZC(e,{email:this._email,oobCode:this._password});default:Et(e,"internal-error")}}async _linkToIdToken(e,n){switch(this.signInMethod){case"password":const r={idToken:n,returnSecureToken:!0,email:this._email,password:this._password,clientType:"CLIENT_TYPE_WEB"};return Oa(e,r,"signUpPassword",YC);case"emailLink":return eI(e,{idToken:n,email:this._email,oobCode:this._password});default:Et(e,"internal-error")}}_getReauthenticationResolver(e){return this._getIdTokenResponse(e)}}/**
 * @license
 * Copyright 2020 Google LLC
 *
 * Licensed under the Apache License, Version 2.0 (the "License");
 * you may not use this file except in compliance with the License.
 * You may obtain a copy of the License at
 *
 *   http://www.apache.org/licenses/LICENSE-2.0
 *
 * Unless required by applicable law or agreed to in writing, software
 * distributed under the License is distributed on an "AS IS" BASIS,
 * WITHOUT WARRANTIES OR CONDITIONS OF ANY KIND, either express or implied.
 * See the License for the specific language governing permissions and
 * limitations under the License.
 */async function ri(t,e){return no(t,"POST","/v1/accounts:signInWithIdp",mn(t,e))}/**
 * @license
 * Copyright 2020 Google LLC
 *
 * Licensed under the Apache License, Version 2.0 (the "License");
 * you may not use this file except in compliance with the License.
 * You may obtain a copy of the License at
 *
 *   http://www.apache.org/licenses/LICENSE-2.0
 *
 * Unless required by applicable law or agreed to in writing, software
 * distributed under the License is distributed on an "AS IS" BASIS,
 * WITHOUT WARRANTIES OR CONDITIONS OF ANY KIND, either express or implied.
 * See the License for the specific language governing permissions and
 * limitations under the License.
 */const tI="http://localhost";class vr extends oh{constructor(){super(...arguments),this.pendingToken=null}static _fromParams(e){const n=new vr(e.providerId,e.signInMethod);return e.idToken||e.accessToken?(e.idToken&&(n.idToken=e.idToken),e.accessToken&&(n.accessToken=e.accessToken),e.nonce&&!e.pendingToken&&(n.nonce=e.nonce),e.pendingToken&&(n.pendingToken=e.pendingToken)):e.oauthToken&&e.oauthTokenSecret?(n.accessToken=e.oauthToken,n.secret=e.oauthTokenSecret):Et("argument-error"),n}toJSON(){return{idToken:this.idToken,accessToken:this.accessToken,secret:this.secret,nonce:this.nonce,pendingToken:this.pendingToken,providerId:this.providerId,signInMethod:this.signInMethod}}static fromJSON(e){const n=typeof e=="string"?JSON.parse(e):e,{providerId:r,signInMethod:i}=n,s=eh(n,["providerId","signInMethod"]);if(!r||!i)return null;const o=new vr(r,i);return o.idToken=s.idToken||void 0,o.accessToken=s.accessToken||void 0,o.secret=s.secret,o.nonce=s.nonce,o.pendingToken=s.pendingToken||null,o}_getIdTokenResponse(e){const n=this.buildRequest();return ri(e,n)}_linkToIdToken(e,n){const r=this.buildRequest();return r.idToken=n,ri(e,r)}_getReauthenticationResolver(e){const n=this.buildRequest();return n.autoCreate=!1,ri(e,n)}buildRequest(){const e={requestUri:tI,returnSecureToken:!0};if(this.pendingToken)e.pendingToken=this.pendingToken;else{const n={};this.idToken&&(n.id_token=this.idToken),this.accessToken&&(n.access_token=this.accessToken),this.secret&&(n.oauth_token_secret=this.secret),n.providerId=this.providerId,this.nonce&&!this.pendingToken&&(n.nonce=this.nonce),e.postBody=Ii(n)}return e}}/**
 * @license
 * Copyright 2020 Google LLC
 *
 * Licensed under the Apache License, Version 2.0 (the "License");
 * you may not use this file except in compliance with the License.
 * You may obtain a copy of the License at
 *
 *   http://www.apache.org/licenses/LICENSE-2.0
 *
 * Unless required by applicable law or agreed to in writing, software
 * distributed under the License is distributed on an "AS IS" BASIS,
 * WITHOUT WARRANTIES OR CONDITIONS OF ANY KIND, either express or implied.
 * See the License for the specific language governing permissions and
 * limitations under the License.
 */function nI(t){switch(t){case"recoverEmail":return"RECOVER_EMAIL";case"resetPassword":return"PASSWORD_RESET";case"signIn":return"EMAIL_SIGNIN";case"verifyEmail":return"VERIFY_EMAIL";case"verifyAndChangeEmail":return"VERIFY_AND_CHANGE_EMAIL";case"revertSecondFactorAddition":return"REVERT_SECOND_FACTOR_ADDITION";default:return null}}function rI(t){const e=Qi(Xi(t)).link,n=e?Qi(Xi(e)).deep_link_id:null,r=Qi(Xi(t)).deep_link_id;return(r?Qi(Xi(r)).link:null)||r||n||e||t}class ah{constructor(e){var n,r,i,s,o,a;const l=Qi(Xi(e)),u=(n=l.apiKey)!==null&&n!==void 0?n:null,d=(r=l.oobCode)!==null&&r!==void 0?r:null,h=nI((i=l.mode)!==null&&i!==void 0?i:null);j(u&&d&&h,"argument-error"),this.apiKey=u,this.operation=h,this.code=d,this.continueUrl=(s=l.continueUrl)!==null&&s!==void 0?s:null,this.languageCode=(o=l.languageCode)!==null&&o!==void 0?o:null,this.tenantId=(a=l.tenantId)!==null&&a!==void 0?a:null}static parseLink(e){const n=rI(e);try{return new ah(n)}catch{return null}}}/**
 * @license
 * Copyright 2020 Google LLC
 *
 * Licensed under the Apache License, Version 2.0 (the "License");
 * you may not use this file except in compliance with the License.
 * You may obtain a copy of the License at
 *
 *   http://www.apache.org/licenses/LICENSE-2.0
 *
 * Unless required by applicable law or agreed to in writing, software
 * distributed under the License is distributed on an "AS IS" BASIS,
 * WITHOUT WARRANTIES OR CONDITIONS OF ANY KIND, either express or implied.
 * See the License for the specific language governing permissions and
 * limitations under the License.
 */class xi{constructor(){this.providerId=xi.PROVIDER_ID}static credential(e,n){return Us._fromEmailAndPassword(e,n)}static credentialWithLink(e,n){const r=ah.parseLink(n);return j(r,"argument-error"),Us._fromEmailAndCode(e,r.code,r.tenantId)}}xi.PROVIDER_ID="password";xi.EMAIL_PASSWORD_SIGN_IN_METHOD="password";xi.EMAIL_LINK_SIGN_IN_METHOD="emailLink";/**
 * @license
 * Copyright 2020 Google LLC
 *
 * Licensed under the Apache License, Version 2.0 (the "License");
 * you may not use this file except in compliance with the License.
 * You may obtain a copy of the License at
 *
 *   http://www.apache.org/licenses/LICENSE-2.0
 *
 * Unless required by applicable law or agreed to in writing, software
 * distributed under the License is distributed on an "AS IS" BASIS,
 * WITHOUT WARRANTIES OR CONDITIONS OF ANY KIND, either express or implied.
 * See the License for the specific language governing permissions and
 * limitations under the License.
 */class lh{constructor(e){this.providerId=e,this.defaultLanguageCode=null,this.customParameters={}}setDefaultLanguage(e){this.defaultLanguageCode=e}setCustomParameters(e){return this.customParameters=e,this}getCustomParameters(){return this.customParameters}}/**
 * @license
 * Copyright 2019 Google LLC
 *
 * Licensed under the Apache License, Version 2.0 (the "License");
 * you may not use this file except in compliance with the License.
 * You may obtain a copy of the License at
 *
 *   http://www.apache.org/licenses/LICENSE-2.0
 *
 * Unless required by applicable law or agreed to in writing, software
 * distributed under the License is distributed on an "AS IS" BASIS,
 * WITHOUT WARRANTIES OR CONDITIONS OF ANY KIND, either express or implied.
 * See the License for the specific language governing permissions and
 * limitations under the License.
 */class ro extends lh{constructor(){super(...arguments),this.scopes=[]}addScope(e){return this.scopes.includes(e)||this.scopes.push(e),this}getScopes(){return[...this.scopes]}}/**
 * @license
 * Copyright 2020 Google LLC
 *
 * Licensed under the Apache License, Version 2.0 (the "License");
 * you may not use this file except in compliance with the License.
 * You may obtain a copy of the License at
 *
 *   http://www.apache.org/licenses/LICENSE-2.0
 *
 * Unless required by applicable law or agreed to in writing, software
 * distributed under the License is distributed on an "AS IS" BASIS,
 * WITHOUT WARRANTIES OR CONDITIONS OF ANY KIND, either express or implied.
 * See the License for the specific language governing permissions and
 * limitations under the License.
 */class Tn extends ro{constructor(){super("facebook.com")}static credential(e){return vr._fromParams({providerId:Tn.PROVIDER_ID,signInMethod:Tn.FACEBOOK_SIGN_IN_METHOD,accessToken:e})}static credentialFromResult(e){return Tn.credentialFromTaggedObject(e)}static credentialFromError(e){return Tn.credentialFromTaggedObject(e.customData||{})}static credentialFromTaggedObject({_tokenResponse:e}){if(!e||!("oauthAccessToken"in e)||!e.oauthAccessToken)return null;try{return Tn.credential(e.oauthAccessToken)}catch{return null}}}Tn.FACEBOOK_SIGN_IN_METHOD="facebook.com";Tn.PROVIDER_ID="facebook.com";/**
 * @license
 * Copyright 2020 Google LLC
 *
 * Licensed under the Apache License, Version 2.0 (the "License");
 * you may not use this file except in compliance with the License.
 * You may obtain a copy of the License at
 *
 *   http://www.apache.org/licenses/LICENSE-2.0
 *
 * Unless required by applicable law or agreed to in writing, software
 * distributed under the License is distributed on an "AS IS" BASIS,
 * WITHOUT WARRANTIES OR CONDITIONS OF ANY KIND, either express or implied.
 * See the License for the specific language governing permissions and
 * limitations under the License.
 */class Qt extends ro{constructor(){super("google.com"),this.addScope("profile")}static credential(e,n){return vr._fromParams({providerId:Qt.PROVIDER_ID,signInMethod:Qt.GOOGLE_SIGN_IN_METHOD,idToken:e,accessToken:n})}static credentialFromResult(e){return Qt.credentialFromTaggedObject(e)}static credentialFromError(e){return Qt.credentialFromTaggedObject(e.customData||{})}static credentialFromTaggedObject({_tokenResponse:e}){if(!e)return null;const{oauthIdToken:n,oauthAccessToken:r}=e;if(!n&&!r)return null;try{return Qt.credential(n,r)}catch{return null}}}Qt.GOOGLE_SIGN_IN_METHOD="google.com";Qt.PROVIDER_ID="google.com";/**
 * @license
 * Copyright 2020 Google LLC
 *
 * Licensed under the Apache License, Version 2.0 (the "License");
 * you may not use this file except in compliance with the License.
 * You may obtain a copy of the License at
 *
 *   http://www.apache.org/licenses/LICENSE-2.0
 *
 * Unless required by applicable law or agreed to in writing, software
 * distributed under the License is distributed on an "AS IS" BASIS,
 * WITHOUT WARRANTIES OR CONDITIONS OF ANY KIND, either express or implied.
 * See the License for the specific language governing permissions and
 * limitations under the License.
 */class xn extends ro{constructor(){super("github.com")}static credential(e){return vr._fromParams({providerId:xn.PROVIDER_ID,signInMethod:xn.GITHUB_SIGN_IN_METHOD,accessToken:e})}static credentialFromResult(e){return xn.credentialFromTaggedObject(e)}static credentialFromError(e){return xn.credentialFromTaggedObject(e.customData||{})}static credentialFromTaggedObject({_tokenResponse:e}){if(!e||!("oauthAccessToken"in e)||!e.oauthAccessToken)return null;try{return xn.credential(e.oauthAccessToken)}catch{return null}}}xn.GITHUB_SIGN_IN_METHOD="github.com";xn.PROVIDER_ID="github.com";/**
 * @license
 * Copyright 2020 Google LLC
 *
 * Licensed under the Apache License, Version 2.0 (the "License");
 * you may not use this file except in compliance with the License.
 * You may obtain a copy of the License at
 *
 *   http://www.apache.org/licenses/LICENSE-2.0
 *
 * Unless required by applicable law or agreed to in writing, software
 * distributed under the License is distributed on an "AS IS" BASIS,
 * WITHOUT WARRANTIES OR CONDITIONS OF ANY KIND, either express or implied.
 * See the License for the specific language governing permissions and
 * limitations under the License.
 */class Nn extends ro{constructor(){super("twitter.com")}static credential(e,n){return vr._fromParams({providerId:Nn.PROVIDER_ID,signInMethod:Nn.TWITTER_SIGN_IN_METHOD,oauthToken:e,oauthTokenSecret:n})}static credentialFromResult(e){return Nn.credentialFromTaggedObject(e)}static credentialFromError(e){return Nn.credentialFromTaggedObject(e.customData||{})}static credentialFromTaggedObject({_tokenResponse:e}){if(!e)return null;const{oauthAccessToken:n,oauthTokenSecret:r}=e;if(!n||!r)return null;try{return Nn.credential(n,r)}catch{return null}}}Nn.TWITTER_SIGN_IN_METHOD="twitter.com";Nn.PROVIDER_ID="twitter.com";/**
 * @license
 * Copyright 2020 Google LLC
 *
 * Licensed under the Apache License, Version 2.0 (the "License");
 * you may not use this file except in compliance with the License.
 * You may obtain a copy of the License at
 *
 *   http://www.apache.org/licenses/LICENSE-2.0
 *
 * Unless required by applicable law or agreed to in writing, software
 * distributed under the License is distributed on an "AS IS" BASIS,
 * WITHOUT WARRANTIES OR CONDITIONS OF ANY KIND, either express or implied.
 * See the License for the specific language governing permissions and
 * limitations under the License.
 */async function iI(t,e){return no(t,"POST","/v1/accounts:signUp",mn(t,e))}/**
 * @license
 * Copyright 2020 Google LLC
 *
 * Licensed under the Apache License, Version 2.0 (the "License");
 * you may not use this file except in compliance with the License.
 * You may obtain a copy of the License at
 *
 *   http://www.apache.org/licenses/LICENSE-2.0
 *
 * Unless required by applicable law or agreed to in writing, software
 * distributed under the License is distributed on an "AS IS" BASIS,
 * WITHOUT WARRANTIES OR CONDITIONS OF ANY KIND, either express or implied.
 * See the License for the specific language governing permissions and
 * limitations under the License.
 */class _r{constructor(e){this.user=e.user,this.providerId=e.providerId,this._tokenResponse=e._tokenResponse,this.operationType=e.operationType}static async _fromIdTokenResponse(e,n,r,i=!1){const s=await en._fromIdTokenResponse(e,r,i),o=bp(r);return new _r({user:s,providerId:o,_tokenResponse:r,operationType:n})}static async _forOperation(e,n,r){await e._updateTokensIfNecessary(r,!0);const i=bp(r);return new _r({user:e,providerId:i,_tokenResponse:r,operationType:n})}}function bp(t){return t.providerId?t.providerId:"phoneNumber"in t?"phone":null}/**
 * @license
 * Copyright 2020 Google LLC
 *
 * Licensed under the Apache License, Version 2.0 (the "License");
 * you may not use this file except in compliance with the License.
 * You may obtain a copy of the License at
 *
 *   http://www.apache.org/licenses/LICENSE-2.0
 *
 * Unless required by applicable law or agreed to in writing, software
 * distributed under the License is distributed on an "AS IS" BASIS,
 * WITHOUT WARRANTIES OR CONDITIONS OF ANY KIND, either express or implied.
 * See the License for the specific language governing permissions and
 * limitations under the License.
 */class Da extends Gt{constructor(e,n,r,i){var s;super(n.code,n.message),this.operationType=r,this.user=i,Object.setPrototypeOf(this,Da.prototype),this.customData={appName:e.name,tenantId:(s=e.tenantId)!==null&&s!==void 0?s:void 0,_serverResponse:n.customData._serverResponse,operationType:r}}static _fromErrorAndOperation(e,n,r,i){return new Da(e,n,r,i)}}function Dv(t,e,n,r){return(e==="reauthenticate"?n._getReauthenticationResolver(t):n._getIdTokenResponse(t)).catch(s=>{throw s.code==="auth/multi-factor-auth-required"?Da._fromErrorAndOperation(t,s,e,r):s})}async function sI(t,e,n=!1){const r=await Fs(t,e._linkToIdToken(t.auth,await t.getIdToken()),n);return _r._forOperation(t,"link",r)}/**
 * @license
 * Copyright 2019 Google LLC
 *
 * Licensed under the Apache License, Version 2.0 (the "License");
 * you may not use this file except in compliance with the License.
 * You may obtain a copy of the License at
 *
 *   http://www.apache.org/licenses/LICENSE-2.0
 *
 * Unless required by applicable law or agreed to in writing, software
 * distributed under the License is distributed on an "AS IS" BASIS,
 * WITHOUT WARRANTIES OR CONDITIONS OF ANY KIND, either express or implied.
 * See the License for the specific language governing permissions and
 * limitations under the License.
 */async function oI(t,e,n=!1){const{auth:r}=t;if(Rt(r.app))return Promise.reject(sn(r));const i="reauthenticate";try{const s=await Fs(t,Dv(r,i,e,t),n);j(s.idToken,r,"internal-error");const o=ih(s.idToken);j(o,r,"internal-error");const{sub:a}=o;return j(t.uid===a,r,"user-mismatch"),_r._forOperation(t,i,s)}catch(s){throw(s==null?void 0:s.code)==="auth/user-not-found"&&Et(r,"user-mismatch"),s}}/**
 * @license
 * Copyright 2020 Google LLC
 *
 * Licensed under the Apache License, Version 2.0 (the "License");
 * you may not use this file except in compliance with the License.
 * You may obtain a copy of the License at
 *
 *   http://www.apache.org/licenses/LICENSE-2.0
 *
 * Unless required by applicable law or agreed to in writing, software
 * distributed under the License is distributed on an "AS IS" BASIS,
 * WITHOUT WARRANTIES OR CONDITIONS OF ANY KIND, either express or implied.
 * See the License for the specific language governing permissions and
 * limitations under the License.
 */async function Mv(t,e,n=!1){if(Rt(t.app))return Promise.reject(sn(t));const r="signIn",i=await Dv(t,r,e),s=await _r._fromIdTokenResponse(t,r,i);return n||await t._updateCurrentUser(s.user),s}async function aI(t,e){return Mv(yn(t),e)}/**
 * @license
 * Copyright 2020 Google LLC
 *
 * Licensed under the Apache License, Version 2.0 (the "License");
 * you may not use this file except in compliance with the License.
 * You may obtain a copy of the License at
 *
 *   http://www.apache.org/licenses/LICENSE-2.0
 *
 * Unless required by applicable law or agreed to in writing, software
 * distributed under the License is distributed on an "AS IS" BASIS,
 * WITHOUT WARRANTIES OR CONDITIONS OF ANY KIND, either express or implied.
 * See the License for the specific language governing permissions and
 * limitations under the License.
 */async function jv(t){const e=yn(t);e._getPasswordPolicyInternal()&&await e._updatePasswordPolicy()}async function lI(t,e,n){const r=yn(t);await Oa(r,{requestType:"PASSWORD_RESET",email:e,clientType:"CLIENT_TYPE_WEB"},"getOobCode",JC)}async function cI(t,e,n){if(Rt(t.app))return Promise.reject(sn(t));const r=yn(t),o=await Oa(r,{returnSecureToken:!0,email:e,password:n,clientType:"CLIENT_TYPE_WEB"},"signUpPassword",iI).catch(l=>{throw l.code==="auth/password-does-not-meet-requirements"&&jv(t),l}),a=await _r._fromIdTokenResponse(r,"signIn",o);return await r._updateCurrentUser(a.user),a}function uI(t,e,n){return Rt(t.app)?Promise.reject(sn(t)):aI(je(t),xi.credential(e,n)).catch(async r=>{throw r.code==="auth/password-does-not-meet-requirements"&&jv(t),r})}function dI(t,e,n,r){return je(t).onIdTokenChanged(e,n,r)}function hI(t,e,n){return je(t).beforeAuthStateChanged(e,n)}function fI(t,e,n,r){return je(t).onAuthStateChanged(e,n,r)}function Fv(t){return je(t).signOut()}const Ma="__sak";/**
 * @license
 * Copyright 2019 Google LLC
 *
 * Licensed under the Apache License, Version 2.0 (the "License");
 * you may not use this file except in compliance with the License.
 * You may obtain a copy of the License at
 *
 *   http://www.apache.org/licenses/LICENSE-2.0
 *
 * Unless required by applicable law or agreed to in writing, software
 * distributed under the License is distributed on an "AS IS" BASIS,
 * WITHOUT WARRANTIES OR CONDITIONS OF ANY KIND, either express or implied.
 * See the License for the specific language governing permissions and
 * limitations under the License.
 */class Uv{constructor(e,n){this.storageRetriever=e,this.type=n}_isAvailable(){try{return this.storage?(this.storage.setItem(Ma,"1"),this.storage.removeItem(Ma),Promise.resolve(!0)):Promise.resolve(!1)}catch{return Promise.resolve(!1)}}_set(e,n){return this.storage.setItem(e,JSON.stringify(n)),Promise.resolve()}_get(e){const n=this.storage.getItem(e);return Promise.resolve(n?JSON.parse(n):null)}_remove(e){return this.storage.removeItem(e),Promise.resolve()}get storage(){return this.storageRetriever()}}/**
 * @license
 * Copyright 2020 Google LLC
 *
 * Licensed under the Apache License, Version 2.0 (the "License");
 * you may not use this file except in compliance with the License.
 * You may obtain a copy of the License at
 *
 *   http://www.apache.org/licenses/LICENSE-2.0
 *
 * Unless required by applicable law or agreed to in writing, software
 * distributed under the License is distributed on an "AS IS" BASIS,
 * WITHOUT WARRANTIES OR CONDITIONS OF ANY KIND, either express or implied.
 * See the License for the specific language governing permissions and
 * limitations under the License.
 */const pI=1e3,mI=10;class zv extends Uv{constructor(){super(()=>window.localStorage,"LOCAL"),this.boundEventHandler=(e,n)=>this.onStorageEvent(e,n),this.listeners={},this.localCache={},this.pollTimer=null,this.fallbackToPolling=Rv(),this._shouldAllowMigration=!0}forAllChangedKeys(e){for(const n of Object.keys(this.listeners)){const r=this.storage.getItem(n),i=this.localCache[n];r!==i&&e(n,i,r)}}onStorageEvent(e,n=!1){if(!e.key){this.forAllChangedKeys((o,a,l)=>{this.notifyListeners(o,l)});return}const r=e.key;n?this.detachListener():this.stopPolling();const i=()=>{const o=this.storage.getItem(r);!n&&this.localCache[r]===o||this.notifyListeners(r,o)},s=this.storage.getItem(r);RC()&&s!==e.newValue&&e.newValue!==e.oldValue?setTimeout(i,mI):i()}notifyListeners(e,n){this.localCache[e]=n;const r=this.listeners[e];if(r)for(const i of Array.from(r))i(n&&JSON.parse(n))}startPolling(){this.stopPolling(),this.pollTimer=setInterval(()=>{this.forAllChangedKeys((e,n,r)=>{this.onStorageEvent(new StorageEvent("storage",{key:e,oldValue:n,newValue:r}),!0)})},pI)}stopPolling(){this.pollTimer&&(clearInterval(this.pollTimer),this.pollTimer=null)}attachListener(){window.addEventListener("storage",this.boundEventHandler)}detachListener(){window.removeEventListener("storage",this.boundEventHandler)}_addListener(e,n){Object.keys(this.listeners).length===0&&(this.fallbackToPolling?this.startPolling():this.attachListener()),this.listeners[e]||(this.listeners[e]=new Set,this.localCache[e]=this.storage.getItem(e)),this.listeners[e].add(n)}_removeListener(e,n){this.listeners[e]&&(this.listeners[e].delete(n),this.listeners[e].size===0&&delete this.listeners[e]),Object.keys(this.listeners).length===0&&(this.detachListener(),this.stopPolling())}async _set(e,n){await super._set(e,n),this.localCache[e]=JSON.stringify(n)}async _get(e){const n=await super._get(e);return this.localCache[e]=JSON.stringify(n),n}async _remove(e){await super._remove(e),delete this.localCache[e]}}zv.type="LOCAL";const gI=zv;/**
 * @license
 * Copyright 2020 Google LLC
 *
 * Licensed under the Apache License, Version 2.0 (the "License");
 * you may not use this file except in compliance with the License.
 * You may obtain a copy of the License at
 *
 *   http://www.apache.org/licenses/LICENSE-2.0
 *
 * Unless required by applicable law or agreed to in writing, software
 * distributed under the License is distributed on an "AS IS" BASIS,
 * WITHOUT WARRANTIES OR CONDITIONS OF ANY KIND, either express or implied.
 * See the License for the specific language governing permissions and
 * limitations under the License.
 */class Wv extends Uv{constructor(){super(()=>window.sessionStorage,"SESSION")}_addListener(e,n){}_removeListener(e,n){}}Wv.type="SESSION";const Vv=Wv;/**
 * @license
 * Copyright 2019 Google LLC
 *
 * Licensed under the Apache License, Version 2.0 (the "License");
 * you may not use this file except in compliance with the License.
 * You may obtain a copy of the License at
 *
 *   http://www.apache.org/licenses/LICENSE-2.0
 *
 * Unless required by applicable law or agreed to in writing, software
 * distributed under the License is distributed on an "AS IS" BASIS,
 * WITHOUT WARRANTIES OR CONDITIONS OF ANY KIND, either express or implied.
 * See the License for the specific language governing permissions and
 * limitations under the License.
 */function yI(t){return Promise.all(t.map(async e=>{try{return{fulfilled:!0,value:await e}}catch(n){return{fulfilled:!1,reason:n}}}))}/**
 * @license
 * Copyright 2019 Google LLC
 *
 * Licensed under the Apache License, Version 2.0 (the "License");
 * you may not use this file except in compliance with the License.
 * You may obtain a copy of the License at
 *
 *   http://www.apache.org/licenses/LICENSE-2.0
 *
 * Unless required by applicable law or agreed to in writing, software
 * distributed under the License is distributed on an "AS IS" BASIS,
 * WITHOUT WARRANTIES OR CONDITIONS OF ANY KIND, either express or implied.
 * See the License for the specific language governing permissions and
 * limitations under the License.
 */class Sl{constructor(e){this.eventTarget=e,this.handlersMap={},this.boundEventHandler=this.handleEvent.bind(this)}static _getInstance(e){const n=this.receivers.find(i=>i.isListeningto(e));if(n)return n;const r=new Sl(e);return this.receivers.push(r),r}isListeningto(e){return this.eventTarget===e}async handleEvent(e){const n=e,{eventId:r,eventType:i,data:s}=n.data,o=this.handlersMap[i];if(!(o!=null&&o.size))return;n.ports[0].postMessage({status:"ack",eventId:r,eventType:i});const a=Array.from(o).map(async u=>u(n.origin,s)),l=await yI(a);n.ports[0].postMessage({status:"done",eventId:r,eventType:i,response:l})}_subscribe(e,n){Object.keys(this.handlersMap).length===0&&this.eventTarget.addEventListener("message",this.boundEventHandler),this.handlersMap[e]||(this.handlersMap[e]=new Set),this.handlersMap[e].add(n)}_unsubscribe(e,n){this.handlersMap[e]&&n&&this.handlersMap[e].delete(n),(!n||this.handlersMap[e].size===0)&&delete this.handlersMap[e],Object.keys(this.handlersMap).length===0&&this.eventTarget.removeEventListener("message",this.boundEventHandler)}}Sl.receivers=[];/**
 * @license
 * Copyright 2020 Google LLC
 *
 * Licensed under the Apache License, Version 2.0 (the "License");
 * you may not use this file except in compliance with the License.
 * You may obtain a copy of the License at
 *
 *   http://www.apache.org/licenses/LICENSE-2.0
 *
 * Unless required by applicable law or agreed to in writing, software
 * distributed under the License is distributed on an "AS IS" BASIS,
 * WITHOUT WARRANTIES OR CONDITIONS OF ANY KIND, either express or implied.
 * See the License for the specific language governing permissions and
 * limitations under the License.
 */function ch(t="",e=10){let n="";for(let r=0;r<e;r++)n+=Math.floor(Math.random()*10);return t+n}/**
 * @license
 * Copyright 2019 Google LLC
 *
 * Licensed under the Apache License, Version 2.0 (the "License");
 * you may not use this file except in compliance with the License.
 * You may obtain a copy of the License at
 *
 *   http://www.apache.org/licenses/LICENSE-2.0
 *
 * Unless required by applicable law or agreed to in writing, software
 * distributed under the License is distributed on an "AS IS" BASIS,
 * WITHOUT WARRANTIES OR CONDITIONS OF ANY KIND, either express or implied.
 * See the License for the specific language governing permissions and
 * limitations under the License.
 */class vI{constructor(e){this.target=e,this.handlers=new Set}removeMessageHandler(e){e.messageChannel&&(e.messageChannel.port1.removeEventListener("message",e.onMessage),e.messageChannel.port1.close()),this.handlers.delete(e)}async _send(e,n,r=50){const i=typeof MessageChannel<"u"?new MessageChannel:null;if(!i)throw new Error("connection_unavailable");let s,o;return new Promise((a,l)=>{const u=ch("",20);i.port1.start();const d=setTimeout(()=>{l(new Error("unsupported_event"))},r);o={messageChannel:i,onMessage(h){const f=h;if(f.data.eventId===u)switch(f.data.status){case"ack":clearTimeout(d),s=setTimeout(()=>{l(new Error("timeout"))},3e3);break;case"done":clearTimeout(s),a(f.data.response);break;default:clearTimeout(d),clearTimeout(s),l(new Error("invalid_response"));break}}},this.handlers.add(o),i.port1.addEventListener("message",o.onMessage),this.target.postMessage({eventType:e,eventId:u,data:n},[i.port2])}).finally(()=>{o&&this.removeMessageHandler(o)})}}/**
 * @license
 * Copyright 2020 Google LLC
 *
 * Licensed under the Apache License, Version 2.0 (the "License");
 * you may not use this file except in compliance with the License.
 * You may obtain a copy of the License at
 *
 *   http://www.apache.org/licenses/LICENSE-2.0
 *
 * Unless required by applicable law or agreed to in writing, software
 * distributed under the License is distributed on an "AS IS" BASIS,
 * WITHOUT WARRANTIES OR CONDITIONS OF ANY KIND, either express or implied.
 * See the License for the specific language governing permissions and
 * limitations under the License.
 */function Ht(){return window}function _I(t){Ht().location.href=t}/**
 * @license
 * Copyright 2020 Google LLC.
 *
 * Licensed under the Apache License, Version 2.0 (the "License");
 * you may not use this file except in compliance with the License.
 * You may obtain a copy of the License at
 *
 *   http://www.apache.org/licenses/LICENSE-2.0
 *
 * Unless required by applicable law or agreed to in writing, software
 * distributed under the License is distributed on an "AS IS" BASIS,
 * WITHOUT WARRANTIES OR CONDITIONS OF ANY KIND, either express or implied.
 * See the License for the specific language governing permissions and
 * limitations under the License.
 */function Bv(){return typeof Ht().WorkerGlobalScope<"u"&&typeof Ht().importScripts=="function"}async function wI(){if(!(navigator!=null&&navigator.serviceWorker))return null;try{return(await navigator.serviceWorker.ready).active}catch{return null}}function SI(){var t;return((t=navigator==null?void 0:navigator.serviceWorker)===null||t===void 0?void 0:t.controller)||null}function kI(){return Bv()?self:null}/**
 * @license
 * Copyright 2019 Google LLC
 *
 * Licensed under the Apache License, Version 2.0 (the "License");
 * you may not use this file except in compliance with the License.
 * You may obtain a copy of the License at
 *
 *   http://www.apache.org/licenses/LICENSE-2.0
 *
 * Unless required by applicable law or agreed to in writing, software
 * distributed under the License is distributed on an "AS IS" BASIS,
 * WITHOUT WARRANTIES OR CONDITIONS OF ANY KIND, either express or implied.
 * See the License for the specific language governing permissions and
 * limitations under the License.
 */const Hv="firebaseLocalStorageDb",EI=1,ja="firebaseLocalStorage",$v="fbase_key";class io{constructor(e){this.request=e}toPromise(){return new Promise((e,n)=>{this.request.addEventListener("success",()=>{e(this.request.result)}),this.request.addEventListener("error",()=>{n(this.request.error)})})}}function kl(t,e){return t.transaction([ja],e?"readwrite":"readonly").objectStore(ja)}function CI(){const t=indexedDB.deleteDatabase(Hv);return new io(t).toPromise()}function Ou(){const t=indexedDB.open(Hv,EI);return new Promise((e,n)=>{t.addEventListener("error",()=>{n(t.error)}),t.addEventListener("upgradeneeded",()=>{const r=t.result;try{r.createObjectStore(ja,{keyPath:$v})}catch(i){n(i)}}),t.addEventListener("success",async()=>{const r=t.result;r.objectStoreNames.contains(ja)?e(r):(r.close(),await CI(),e(await Ou()))})})}async function Pp(t,e,n){const r=kl(t,!0).put({[$v]:e,value:n});return new io(r).toPromise()}async function II(t,e){const n=kl(t,!1).get(e),r=await new io(n).toPromise();return r===void 0?null:r.value}function Rp(t,e){const n=kl(t,!0).delete(e);return new io(n).toPromise()}const TI=800,xI=3;class Gv{constructor(){this.type="LOCAL",this._shouldAllowMigration=!0,this.listeners={},this.localCache={},this.pollTimer=null,this.pendingWrites=0,this.receiver=null,this.sender=null,this.serviceWorkerReceiverAvailable=!1,this.activeServiceWorker=null,this._workerInitializationPromise=this.initializeServiceWorkerMessaging().then(()=>{},()=>{})}async _openDb(){return this.db?this.db:(this.db=await Ou(),this.db)}async _withRetries(e){let n=0;for(;;)try{const r=await this._openDb();return await e(r)}catch(r){if(n++>xI)throw r;this.db&&(this.db.close(),this.db=void 0)}}async initializeServiceWorkerMessaging(){return Bv()?this.initializeReceiver():this.initializeSender()}async initializeReceiver(){this.receiver=Sl._getInstance(kI()),this.receiver._subscribe("keyChanged",async(e,n)=>({keyProcessed:(await this._poll()).includes(n.key)})),this.receiver._subscribe("ping",async(e,n)=>["keyChanged"])}async initializeSender(){var e,n;if(this.activeServiceWorker=await wI(),!this.activeServiceWorker)return;this.sender=new vI(this.activeServiceWorker);const r=await this.sender._send("ping",{},800);r&&!((e=r[0])===null||e===void 0)&&e.fulfilled&&!((n=r[0])===null||n===void 0)&&n.value.includes("keyChanged")&&(this.serviceWorkerReceiverAvailable=!0)}async notifyServiceWorker(e){if(!(!this.sender||!this.activeServiceWorker||SI()!==this.activeServiceWorker))try{await this.sender._send("keyChanged",{key:e},this.serviceWorkerReceiverAvailable?800:50)}catch{}}async _isAvailable(){try{if(!indexedDB)return!1;const e=await Ou();return await Pp(e,Ma,"1"),await Rp(e,Ma),!0}catch{}return!1}async _withPendingWrite(e){this.pendingWrites++;try{await e()}finally{this.pendingWrites--}}async _set(e,n){return this._withPendingWrite(async()=>(await this._withRetries(r=>Pp(r,e,n)),this.localCache[e]=n,this.notifyServiceWorker(e)))}async _get(e){const n=await this._withRetries(r=>II(r,e));return this.localCache[e]=n,n}async _remove(e){return this._withPendingWrite(async()=>(await this._withRetries(n=>Rp(n,e)),delete this.localCache[e],this.notifyServiceWorker(e)))}async _poll(){const e=await this._withRetries(i=>{const s=kl(i,!1).getAll();return new io(s).toPromise()});if(!e)return[];if(this.pendingWrites!==0)return[];const n=[],r=new Set;if(e.length!==0)for(const{fbase_key:i,value:s}of e)r.add(i),JSON.stringify(this.localCache[i])!==JSON.stringify(s)&&(this.notifyListeners(i,s),n.push(i));for(const i of Object.keys(this.localCache))this.localCache[i]&&!r.has(i)&&(this.notifyListeners(i,null),n.push(i));return n}notifyListeners(e,n){this.localCache[e]=n;const r=this.listeners[e];if(r)for(const i of Array.from(r))i(n)}startPolling(){this.stopPolling(),this.pollTimer=setInterval(async()=>this._poll(),TI)}stopPolling(){this.pollTimer&&(clearInterval(this.pollTimer),this.pollTimer=null)}_addListener(e,n){Object.keys(this.listeners).length===0&&this.startPolling(),this.listeners[e]||(this.listeners[e]=new Set,this._get(e)),this.listeners[e].add(n)}_removeListener(e,n){this.listeners[e]&&(this.listeners[e].delete(n),this.listeners[e].size===0&&delete this.listeners[e]),Object.keys(this.listeners).length===0&&this.stopPolling()}}Gv.type="LOCAL";const NI=Gv;new to(3e4,6e4);/**
 * @license
 * Copyright 2021 Google LLC
 *
 * Licensed under the Apache License, Version 2.0 (the "License");
 * you may not use this file except in compliance with the License.
 * You may obtain a copy of the License at
 *
 *   http://www.apache.org/licenses/LICENSE-2.0
 *
 * Unless required by applicable law or agreed to in writing, software
 * distributed under the License is distributed on an "AS IS" BASIS,
 * WITHOUT WARRANTIES OR CONDITIONS OF ANY KIND, either express or implied.
 * See the License for the specific language governing permissions and
 * limitations under the License.
 */function Kv(t,e){return e?tn(e):(j(t._popupRedirectResolver,t,"argument-error"),t._popupRedirectResolver)}/**
 * @license
 * Copyright 2019 Google LLC
 *
 * Licensed under the Apache License, Version 2.0 (the "License");
 * you may not use this file except in compliance with the License.
 * You may obtain a copy of the License at
 *
 *   http://www.apache.org/licenses/LICENSE-2.0
 *
 * Unless required by applicable law or agreed to in writing, software
 * distributed under the License is distributed on an "AS IS" BASIS,
 * WITHOUT WARRANTIES OR CONDITIONS OF ANY KIND, either express or implied.
 * See the License for the specific language governing permissions and
 * limitations under the License.
 */class uh extends oh{constructor(e){super("custom","custom"),this.params=e}_getIdTokenResponse(e){return ri(e,this._buildIdpRequest())}_linkToIdToken(e,n){return ri(e,this._buildIdpRequest(n))}_getReauthenticationResolver(e){return ri(e,this._buildIdpRequest())}_buildIdpRequest(e){const n={requestUri:this.params.requestUri,sessionId:this.params.sessionId,postBody:this.params.postBody,tenantId:this.params.tenantId,pendingToken:this.params.pendingToken,returnSecureToken:!0,returnIdpCredential:!0};return e&&(n.idToken=e),n}}function bI(t){return Mv(t.auth,new uh(t),t.bypassAuthState)}function PI(t){const{auth:e,user:n}=t;return j(n,e,"internal-error"),oI(n,new uh(t),t.bypassAuthState)}async function RI(t){const{auth:e,user:n}=t;return j(n,e,"internal-error"),sI(n,new uh(t),t.bypassAuthState)}/**
 * @license
 * Copyright 2020 Google LLC
 *
 * Licensed under the Apache License, Version 2.0 (the "License");
 * you may not use this file except in compliance with the License.
 * You may obtain a copy of the License at
 *
 *   http://www.apache.org/licenses/LICENSE-2.0
 *
 * Unless required by applicable law or agreed to in writing, software
 * distributed under the License is distributed on an "AS IS" BASIS,
 * WITHOUT WARRANTIES OR CONDITIONS OF ANY KIND, either express or implied.
 * See the License for the specific language governing permissions and
 * limitations under the License.
 */class qv{constructor(e,n,r,i,s=!1){this.auth=e,this.resolver=r,this.user=i,this.bypassAuthState=s,this.pendingPromise=null,this.eventManager=null,this.filter=Array.isArray(n)?n:[n]}execute(){return new Promise(async(e,n)=>{this.pendingPromise={resolve:e,reject:n};try{this.eventManager=await this.resolver._initialize(this.auth),await this.onExecution(),this.eventManager.registerConsumer(this)}catch(r){this.reject(r)}})}async onAuthEvent(e){const{urlResponse:n,sessionId:r,postBody:i,tenantId:s,error:o,type:a}=e;if(o){this.reject(o);return}const l={auth:this.auth,requestUri:n,sessionId:r,tenantId:s||void 0,postBody:i||void 0,user:this.user,bypassAuthState:this.bypassAuthState};try{this.resolve(await this.getIdpTask(a)(l))}catch(u){this.reject(u)}}onError(e){this.reject(e)}getIdpTask(e){switch(e){case"signInViaPopup":case"signInViaRedirect":return bI;case"linkViaPopup":case"linkViaRedirect":return RI;case"reauthViaPopup":case"reauthViaRedirect":return PI;default:Et(this.auth,"internal-error")}}resolve(e){hn(this.pendingPromise,"Pending promise was never set"),this.pendingPromise.resolve(e),this.unregisterAndCleanUp()}reject(e){hn(this.pendingPromise,"Pending promise was never set"),this.pendingPromise.reject(e),this.unregisterAndCleanUp()}unregisterAndCleanUp(){this.eventManager&&this.eventManager.unregisterConsumer(this),this.pendingPromise=null,this.cleanUp()}}/**
 * @license
 * Copyright 2020 Google LLC
 *
 * Licensed under the Apache License, Version 2.0 (the "License");
 * you may not use this file except in compliance with the License.
 * You may obtain a copy of the License at
 *
 *   http://www.apache.org/licenses/LICENSE-2.0
 *
 * Unless required by applicable law or agreed to in writing, software
 * distributed under the License is distributed on an "AS IS" BASIS,
 * WITHOUT WARRANTIES OR CONDITIONS OF ANY KIND, either express or implied.
 * See the License for the specific language governing permissions and
 * limitations under the License.
 */const AI=new to(2e3,1e4);async function LI(t,e,n){if(Rt(t.app))return Promise.reject(Dt(t,"operation-not-supported-in-this-environment"));const r=yn(t);hC(t,e,lh);const i=Kv(r,n);return new ar(r,"signInViaPopup",e,i).executeNotNull()}class ar extends qv{constructor(e,n,r,i,s){super(e,n,i,s),this.provider=r,this.authWindow=null,this.pollId=null,ar.currentPopupAction&&ar.currentPopupAction.cancel(),ar.currentPopupAction=this}async executeNotNull(){const e=await this.execute();return j(e,this.auth,"internal-error"),e}async onExecution(){hn(this.filter.length===1,"Popup operations only handle one event");const e=ch();this.authWindow=await this.resolver._openPopup(this.auth,this.provider,this.filter[0],e),this.authWindow.associatedEvent=e,this.resolver._originValidation(this.auth).catch(n=>{this.reject(n)}),this.resolver._isIframeWebStorageSupported(this.auth,n=>{n||this.reject(Dt(this.auth,"web-storage-unsupported"))}),this.pollUserCancellation()}get eventId(){var e;return((e=this.authWindow)===null||e===void 0?void 0:e.associatedEvent)||null}cancel(){this.reject(Dt(this.auth,"cancelled-popup-request"))}cleanUp(){this.authWindow&&this.authWindow.close(),this.pollId&&window.clearTimeout(this.pollId),this.authWindow=null,this.pollId=null,ar.currentPopupAction=null}pollUserCancellation(){const e=()=>{var n,r;if(!((r=(n=this.authWindow)===null||n===void 0?void 0:n.window)===null||r===void 0)&&r.closed){this.pollId=window.setTimeout(()=>{this.pollId=null,this.reject(Dt(this.auth,"popup-closed-by-user"))},8e3);return}this.pollId=window.setTimeout(e,AI.get())};e()}}ar.currentPopupAction=null;/**
 * @license
 * Copyright 2020 Google LLC
 *
 * Licensed under the Apache License, Version 2.0 (the "License");
 * you may not use this file except in compliance with the License.
 * You may obtain a copy of the License at
 *
 *   http://www.apache.org/licenses/LICENSE-2.0
 *
 * Unless required by applicable law or agreed to in writing, software
 * distributed under the License is distributed on an "AS IS" BASIS,
 * WITHOUT WARRANTIES OR CONDITIONS OF ANY KIND, either express or implied.
 * See the License for the specific language governing permissions and
 * limitations under the License.
 */const OI="pendingRedirect",ta=new Map;class DI extends qv{constructor(e,n,r=!1){super(e,["signInViaRedirect","linkViaRedirect","reauthViaRedirect","unknown"],n,void 0,r),this.eventId=null}async execute(){let e=ta.get(this.auth._key());if(!e){try{const r=await MI(this.resolver,this.auth)?await super.execute():null;e=()=>Promise.resolve(r)}catch(n){e=()=>Promise.reject(n)}ta.set(this.auth._key(),e)}return this.bypassAuthState||ta.set(this.auth._key(),()=>Promise.resolve(null)),e()}async onAuthEvent(e){if(e.type==="signInViaRedirect")return super.onAuthEvent(e);if(e.type==="unknown"){this.resolve(null);return}if(e.eventId){const n=await this.auth._redirectUserForId(e.eventId);if(n)return this.user=n,super.onAuthEvent(e);this.resolve(null)}}async onExecution(){}cleanUp(){}}async function MI(t,e){const n=UI(e),r=FI(t);if(!await r._isAvailable())return!1;const i=await r._get(n)==="true";return await r._remove(n),i}function jI(t,e){ta.set(t._key(),e)}function FI(t){return tn(t._redirectPersistence)}function UI(t){return ea(OI,t.config.apiKey,t.name)}async function zI(t,e,n=!1){if(Rt(t.app))return Promise.reject(sn(t));const r=yn(t),i=Kv(r,e),o=await new DI(r,i,n).execute();return o&&!n&&(delete o.user._redirectEventId,await r._persistUserIfCurrent(o.user),await r._setRedirectUser(null,e)),o}/**
 * @license
 * Copyright 2020 Google LLC
 *
 * Licensed under the Apache License, Version 2.0 (the "License");
 * you may not use this file except in compliance with the License.
 * You may obtain a copy of the License at
 *
 *   http://www.apache.org/licenses/LICENSE-2.0
 *
 * Unless required by applicable law or agreed to in writing, software
 * distributed under the License is distributed on an "AS IS" BASIS,
 * WITHOUT WARRANTIES OR CONDITIONS OF ANY KIND, either express or implied.
 * See the License for the specific language governing permissions and
 * limitations under the License.
 */const WI=10*60*1e3;class VI{constructor(e){this.auth=e,this.cachedEventUids=new Set,this.consumers=new Set,this.queuedRedirectEvent=null,this.hasHandledPotentialRedirect=!1,this.lastProcessedEventTime=Date.now()}registerConsumer(e){this.consumers.add(e),this.queuedRedirectEvent&&this.isEventForConsumer(this.queuedRedirectEvent,e)&&(this.sendToConsumer(this.queuedRedirectEvent,e),this.saveEventToCache(this.queuedRedirectEvent),this.queuedRedirectEvent=null)}unregisterConsumer(e){this.consumers.delete(e)}onEvent(e){if(this.hasEventBeenHandled(e))return!1;let n=!1;return this.consumers.forEach(r=>{this.isEventForConsumer(e,r)&&(n=!0,this.sendToConsumer(e,r),this.saveEventToCache(e))}),this.hasHandledPotentialRedirect||!BI(e)||(this.hasHandledPotentialRedirect=!0,n||(this.queuedRedirectEvent=e,n=!0)),n}sendToConsumer(e,n){var r;if(e.error&&!Yv(e)){const i=((r=e.error.code)===null||r===void 0?void 0:r.split("auth/")[1])||"internal-error";n.onError(Dt(this.auth,i))}else n.onAuthEvent(e)}isEventForConsumer(e,n){const r=n.eventId===null||!!e.eventId&&e.eventId===n.eventId;return n.filter.includes(e.type)&&r}hasEventBeenHandled(e){return Date.now()-this.lastProcessedEventTime>=WI&&this.cachedEventUids.clear(),this.cachedEventUids.has(Ap(e))}saveEventToCache(e){this.cachedEventUids.add(Ap(e)),this.lastProcessedEventTime=Date.now()}}function Ap(t){return[t.type,t.eventId,t.sessionId,t.tenantId].filter(e=>e).join("-")}function Yv({type:t,error:e}){return t==="unknown"&&(e==null?void 0:e.code)==="auth/no-auth-event"}function BI(t){switch(t.type){case"signInViaRedirect":case"linkViaRedirect":case"reauthViaRedirect":return!0;case"unknown":return Yv(t);default:return!1}}/**
 * @license
 * Copyright 2020 Google LLC
 *
 * Licensed under the Apache License, Version 2.0 (the "License");
 * you may not use this file except in compliance with the License.
 * You may obtain a copy of the License at
 *
 *   http://www.apache.org/licenses/LICENSE-2.0
 *
 * Unless required by applicable law or agreed to in writing, software
 * distributed under the License is distributed on an "AS IS" BASIS,
 * WITHOUT WARRANTIES OR CONDITIONS OF ANY KIND, either express or implied.
 * See the License for the specific language governing permissions and
 * limitations under the License.
 */async function HI(t,e={}){return gn(t,"GET","/v1/projects",e)}/**
 * @license
 * Copyright 2020 Google LLC
 *
 * Licensed under the Apache License, Version 2.0 (the "License");
 * you may not use this file except in compliance with the License.
 * You may obtain a copy of the License at
 *
 *   http://www.apache.org/licenses/LICENSE-2.0
 *
 * Unless required by applicable law or agreed to in writing, software
 * distributed under the License is distributed on an "AS IS" BASIS,
 * WITHOUT WARRANTIES OR CONDITIONS OF ANY KIND, either express or implied.
 * See the License for the specific language governing permissions and
 * limitations under the License.
 */const $I=/^\d{1,3}\.\d{1,3}\.\d{1,3}\.\d{1,3}$/,GI=/^https?/;async function KI(t){if(t.config.emulator)return;const{authorizedDomains:e}=await HI(t);for(const n of e)try{if(qI(n))return}catch{}Et(t,"unauthorized-domain")}function qI(t){const e=Au(),{protocol:n,hostname:r}=new URL(e);if(t.startsWith("chrome-extension://")){const o=new URL(t);return o.hostname===""&&r===""?n==="chrome-extension:"&&t.replace("chrome-extension://","")===e.replace("chrome-extension://",""):n==="chrome-extension:"&&o.hostname===r}if(!GI.test(n))return!1;if($I.test(t))return r===t;const i=t.replace(/\./g,"\\.");return new RegExp("^(.+\\."+i+"|"+i+")$","i").test(r)}/**
 * @license
 * Copyright 2020 Google LLC.
 *
 * Licensed under the Apache License, Version 2.0 (the "License");
 * you may not use this file except in compliance with the License.
 * You may obtain a copy of the License at
 *
 *   http://www.apache.org/licenses/LICENSE-2.0
 *
 * Unless required by applicable law or agreed to in writing, software
 * distributed under the License is distributed on an "AS IS" BASIS,
 * WITHOUT WARRANTIES OR CONDITIONS OF ANY KIND, either express or implied.
 * See the License for the specific language governing permissions and
 * limitations under the License.
 */const YI=new to(3e4,6e4);function Lp(){const t=Ht().___jsl;if(t!=null&&t.H){for(const e of Object.keys(t.H))if(t.H[e].r=t.H[e].r||[],t.H[e].L=t.H[e].L||[],t.H[e].r=[...t.H[e].L],t.CP)for(let n=0;n<t.CP.length;n++)t.CP[n]=null}}function QI(t){return new Promise((e,n)=>{var r,i,s;function o(){Lp(),gapi.load("gapi.iframes",{callback:()=>{e(gapi.iframes.getContext())},ontimeout:()=>{Lp(),n(Dt(t,"network-request-failed"))},timeout:YI.get()})}if(!((i=(r=Ht().gapi)===null||r===void 0?void 0:r.iframes)===null||i===void 0)&&i.Iframe)e(gapi.iframes.getContext());else if(!((s=Ht().gapi)===null||s===void 0)&&s.load)o();else{const a=zC("iframefcb");return Ht()[a]=()=>{gapi.load?o():n(Dt(t,"network-request-failed"))},Lv(`${UC()}?onload=${a}`).catch(l=>n(l))}}).catch(e=>{throw na=null,e})}let na=null;function XI(t){return na=na||QI(t),na}/**
 * @license
 * Copyright 2020 Google LLC.
 *
 * Licensed under the Apache License, Version 2.0 (the "License");
 * you may not use this file except in compliance with the License.
 * You may obtain a copy of the License at
 *
 *   http://www.apache.org/licenses/LICENSE-2.0
 *
 * Unless required by applicable law or agreed to in writing, software
 * distributed under the License is distributed on an "AS IS" BASIS,
 * WITHOUT WARRANTIES OR CONDITIONS OF ANY KIND, either express or implied.
 * See the License for the specific language governing permissions and
 * limitations under the License.
 */const JI=new to(5e3,15e3),ZI="__/auth/iframe",e1="emulator/auth/iframe",t1={style:{position:"absolute",top:"-100px",width:"1px",height:"1px"},"aria-hidden":"true",tabindex:"-1"},n1=new Map([["identitytoolkit.googleapis.com","p"],["staging-identitytoolkit.sandbox.googleapis.com","s"],["test-identitytoolkit.sandbox.googleapis.com","t"]]);function r1(t){const e=t.config;j(e.authDomain,t,"auth-domain-config-required");const n=e.emulator?rh(e,e1):`https://${t.config.authDomain}/${ZI}`,r={apiKey:e.apiKey,appName:t.name,v:Ti},i=n1.get(t.config.apiHost);i&&(r.eid=i);const s=t._getFrameworks();return s.length&&(r.fw=s.join(",")),`${n}?${Ii(r).slice(1)}`}async function i1(t){const e=await XI(t),n=Ht().gapi;return j(n,t,"internal-error"),e.open({where:document.body,url:r1(t),messageHandlersFilter:n.iframes.CROSS_ORIGIN_IFRAMES_FILTER,attributes:t1,dontclear:!0},r=>new Promise(async(i,s)=>{await r.restyle({setHideOnLeave:!1});const o=Dt(t,"network-request-failed"),a=Ht().setTimeout(()=>{s(o)},JI.get());function l(){Ht().clearTimeout(a),i(r)}r.ping(l).then(l,()=>{s(o)})}))}/**
 * @license
 * Copyright 2020 Google LLC.
 *
 * Licensed under the Apache License, Version 2.0 (the "License");
 * you may not use this file except in compliance with the License.
 * You may obtain a copy of the License at
 *
 *   http://www.apache.org/licenses/LICENSE-2.0
 *
 * Unless required by applicable law or agreed to in writing, software
 * distributed under the License is distributed on an "AS IS" BASIS,
 * WITHOUT WARRANTIES OR CONDITIONS OF ANY KIND, either express or implied.
 * See the License for the specific language governing permissions and
 * limitations under the License.
 */const s1={location:"yes",resizable:"yes",statusbar:"yes",toolbar:"no"},o1=500,a1=600,l1="_blank",c1="http://localhost";class Op{constructor(e){this.window=e,this.associatedEvent=null}close(){if(this.window)try{this.window.close()}catch{}}}function u1(t,e,n,r=o1,i=a1){const s=Math.max((window.screen.availHeight-i)/2,0).toString(),o=Math.max((window.screen.availWidth-r)/2,0).toString();let a="";const l=Object.assign(Object.assign({},s1),{width:r.toString(),height:i.toString(),top:s,left:o}),u=Ke().toLowerCase();n&&(a=Tv(u)?l1:n),Cv(u)&&(e=e||c1,l.scrollbars="yes");const d=Object.entries(l).reduce((f,[y,_])=>`${f}${y}=${_},`,"");if(PC(u)&&a!=="_self")return d1(e||"",a),new Op(null);const h=window.open(e||"",a,d);j(h,t,"popup-blocked");try{h.focus()}catch{}return new Op(h)}function d1(t,e){const n=document.createElement("a");n.href=t,n.target=e;const r=document.createEvent("MouseEvent");r.initMouseEvent("click",!0,!0,window,1,0,0,0,0,!1,!1,!1,!1,1,null),n.dispatchEvent(r)}/**
 * @license
 * Copyright 2021 Google LLC
 *
 * Licensed under the Apache License, Version 2.0 (the "License");
 * you may not use this file except in compliance with the License.
 * You may obtain a copy of the License at
 *
 *   http://www.apache.org/licenses/LICENSE-2.0
 *
 * Unless required by applicable law or agreed to in writing, software
 * distributed under the License is distributed on an "AS IS" BASIS,
 * WITHOUT WARRANTIES OR CONDITIONS OF ANY KIND, either express or implied.
 * See the License for the specific language governing permissions and
 * limitations under the License.
 */const h1="__/auth/handler",f1="emulator/auth/handler",p1=encodeURIComponent("fac");async function Dp(t,e,n,r,i,s){j(t.config.authDomain,t,"auth-domain-config-required"),j(t.config.apiKey,t,"invalid-api-key");const o={apiKey:t.config.apiKey,appName:t.name,authType:n,redirectUrl:r,v:Ti,eventId:i};if(e instanceof lh){e.setDefaultLanguage(t.languageCode),o.providerId=e.providerId||"",Cu(e.getCustomParameters())||(o.customParameters=JSON.stringify(e.getCustomParameters()));for(const[d,h]of Object.entries({}))o[d]=h}if(e instanceof ro){const d=e.getScopes().filter(h=>h!=="");d.length>0&&(o.scopes=d.join(","))}t.tenantId&&(o.tid=t.tenantId);const a=o;for(const d of Object.keys(a))a[d]===void 0&&delete a[d];const l=await t._getAppCheckToken(),u=l?`#${p1}=${encodeURIComponent(l)}`:"";return`${m1(t)}?${Ii(a).slice(1)}${u}`}function m1({config:t}){return t.emulator?rh(t,f1):`https://${t.authDomain}/${h1}`}/**
 * @license
 * Copyright 2020 Google LLC
 *
 * Licensed under the Apache License, Version 2.0 (the "License");
 * you may not use this file except in compliance with the License.
 * You may obtain a copy of the License at
 *
 *   http://www.apache.org/licenses/LICENSE-2.0
 *
 * Unless required by applicable law or agreed to in writing, software
 * distributed under the License is distributed on an "AS IS" BASIS,
 * WITHOUT WARRANTIES OR CONDITIONS OF ANY KIND, either express or implied.
 * See the License for the specific language governing permissions and
 * limitations under the License.
 */const _c="webStorageSupport";class g1{constructor(){this.eventManagers={},this.iframes={},this.originValidationPromises={},this._redirectPersistence=Vv,this._completeRedirectFn=zI,this._overrideRedirectResult=jI}async _openPopup(e,n,r,i){var s;hn((s=this.eventManagers[e._key()])===null||s===void 0?void 0:s.manager,"_initialize() not called before _openPopup()");const o=await Dp(e,n,r,Au(),i);return u1(e,o,ch())}async _openRedirect(e,n,r,i){await this._originValidation(e);const s=await Dp(e,n,r,Au(),i);return _I(s),new Promise(()=>{})}_initialize(e){const n=e._key();if(this.eventManagers[n]){const{manager:i,promise:s}=this.eventManagers[n];return i?Promise.resolve(i):(hn(s,"If manager is not set, promise should be"),s)}const r=this.initAndGetManager(e);return this.eventManagers[n]={promise:r},r.catch(()=>{delete this.eventManagers[n]}),r}async initAndGetManager(e){const n=await i1(e),r=new VI(e);return n.register("authEvent",i=>(j(i==null?void 0:i.authEvent,e,"invalid-auth-event"),{status:r.onEvent(i.authEvent)?"ACK":"ERROR"}),gapi.iframes.CROSS_ORIGIN_IFRAMES_FILTER),this.eventManagers[e._key()]={manager:r},this.iframes[e._key()]=n,r}_isIframeWebStorageSupported(e,n){this.iframes[e._key()].send(_c,{type:_c},i=>{var s;const o=(s=i==null?void 0:i[0])===null||s===void 0?void 0:s[_c];o!==void 0&&n(!!o),Et(e,"internal-error")},gapi.iframes.CROSS_ORIGIN_IFRAMES_FILTER)}_originValidation(e){const n=e._key();return this.originValidationPromises[n]||(this.originValidationPromises[n]=KI(e)),this.originValidationPromises[n]}get _shouldInitProactively(){return Rv()||Iv()||sh()}}const y1=g1;var Mp="@firebase/auth",jp="1.7.9";/**
 * @license
 * Copyright 2020 Google LLC
 *
 * Licensed under the Apache License, Version 2.0 (the "License");
 * you may not use this file except in compliance with the License.
 * You may obtain a copy of the License at
 *
 *   http://www.apache.org/licenses/LICENSE-2.0
 *
 * Unless required by applicable law or agreed to in writing, software
 * distributed under the License is distributed on an "AS IS" BASIS,
 * WITHOUT WARRANTIES OR CONDITIONS OF ANY KIND, either express or implied.
 * See the License for the specific language governing permissions and
 * limitations under the License.
 */class v1{constructor(e){this.auth=e,this.internalListeners=new Map}getUid(){var e;return this.assertAuthConfigured(),((e=this.auth.currentUser)===null||e===void 0?void 0:e.uid)||null}async getToken(e){return this.assertAuthConfigured(),await this.auth._initializationPromise,this.auth.currentUser?{accessToken:await this.auth.currentUser.getIdToken(e)}:null}addAuthTokenListener(e){if(this.assertAuthConfigured(),this.internalListeners.has(e))return;const n=this.auth.onIdTokenChanged(r=>{e((r==null?void 0:r.stsTokenManager.accessToken)||null)});this.internalListeners.set(e,n),this.updateProactiveRefresh()}removeAuthTokenListener(e){this.assertAuthConfigured();const n=this.internalListeners.get(e);n&&(this.internalListeners.delete(e),n(),this.updateProactiveRefresh())}assertAuthConfigured(){j(this.auth._initializationPromise,"dependent-sdk-initialized-before-auth")}updateProactiveRefresh(){this.internalListeners.size>0?this.auth._startProactiveRefresh():this.auth._stopProactiveRefresh()}}/**
 * @license
 * Copyright 2020 Google LLC
 *
 * Licensed under the Apache License, Version 2.0 (the "License");
 * you may not use this file except in compliance with the License.
 * You may obtain a copy of the License at
 *
 *   http://www.apache.org/licenses/LICENSE-2.0
 *
 * Unless required by applicable law or agreed to in writing, software
 * distributed under the License is distributed on an "AS IS" BASIS,
 * WITHOUT WARRANTIES OR CONDITIONS OF ANY KIND, either express or implied.
 * See the License for the specific language governing permissions and
 * limitations under the License.
 */function _1(t){switch(t){case"Node":return"node";case"ReactNative":return"rn";case"Worker":return"webworker";case"Cordova":return"cordova";case"WebExtension":return"web-extension";default:return}}function w1(t){$t(new Ft("auth",(e,{options:n})=>{const r=e.getProvider("app").getImmediate(),i=e.getProvider("heartbeat"),s=e.getProvider("app-check-internal"),{apiKey:o,authDomain:a}=r.options;j(o&&!o.includes(":"),"invalid-api-key",{appName:r.name});const l={apiKey:o,authDomain:a,clientPlatform:t,apiHost:"identitytoolkit.googleapis.com",tokenApiHost:"securetoken.googleapis.com",apiScheme:"https",sdkClientVersion:Av(t)},u=new MC(r,i,s,l);return $C(u,n),u},"PUBLIC").setInstantiationMode("EXPLICIT").setInstanceCreatedCallback((e,n,r)=>{e.getProvider("auth-internal").initialize()})),$t(new Ft("auth-internal",e=>{const n=yn(e.getProvider("auth").getImmediate());return(r=>new v1(r))(n)},"PRIVATE").setInstantiationMode("EXPLICIT")),wt(Mp,jp,_1(t)),wt(Mp,jp,"esm2017")}/**
 * @license
 * Copyright 2021 Google LLC
 *
 * Licensed under the Apache License, Version 2.0 (the "License");
 * you may not use this file except in compliance with the License.
 * You may obtain a copy of the License at
 *
 *   http://www.apache.org/licenses/LICENSE-2.0
 *
 * Unless required by applicable law or agreed to in writing, software
 * distributed under the License is distributed on an "AS IS" BASIS,
 * WITHOUT WARRANTIES OR CONDITIONS OF ANY KIND, either express or implied.
 * See the License for the specific language governing permissions and
 * limitations under the License.
 */const S1=5*60,k1=av("authIdTokenMaxAge")||S1;let Fp=null;const E1=t=>async e=>{const n=e&&await e.getIdTokenResult(),r=n&&(new Date().getTime()-Date.parse(n.issuedAtTime))/1e3;if(r&&r>k1)return;const i=n==null?void 0:n.token;Fp!==i&&(Fp=i,await fetch(t,{method:i?"POST":"DELETE",headers:i?{Authorization:`Bearer ${i}`}:{}}))};function dh(t=Zd()){const e=br(t,"auth");if(e.isInitialized())return e.getImmediate();const n=HC(t,{popupRedirectResolver:y1,persistence:[NI,gI,Vv]}),r=av("authTokenSyncURL");if(r&&typeof isSecureContext=="boolean"&&isSecureContext){const s=new URL(r,location.origin);if(location.origin===s.origin){const o=E1(s.toString());hI(n,o,()=>o(n.currentUser)),dI(n,a=>o(a))}}const i=sv("auth");return i&&GC(n,`http://${i}`),n}function C1(){var t,e;return(e=(t=document.getElementsByTagName("head"))===null||t===void 0?void 0:t[0])!==null&&e!==void 0?e:document}jC({loadJS(t){return new Promise((e,n)=>{const r=document.createElement("script");r.setAttribute("src",t),r.onload=e,r.onerror=i=>{const s=Dt("internal-error");s.customData=i,n(s)},r.type="text/javascript",r.charset="UTF-8",C1().appendChild(r)})},gapiScript:"https://apis.google.com/js/api.js",recaptchaV2Script:"https://www.google.com/recaptcha/api.js",recaptchaEnterpriseScript:"https://www.google.com/recaptcha/enterprise.js?render="});w1("Browser");var Up={};const zp="@firebase/database",Wp="1.0.8";/**
 * @license
 * Copyright 2019 Google LLC
 *
 * Licensed under the Apache License, Version 2.0 (the "License");
 * you may not use this file except in compliance with the License.
 * You may obtain a copy of the License at
 *
 *   http://www.apache.org/licenses/LICENSE-2.0
 *
 * Unless required by applicable law or agreed to in writing, software
 * distributed under the License is distributed on an "AS IS" BASIS,
 * WITHOUT WARRANTIES OR CONDITIONS OF ANY KIND, either express or implied.
 * See the License for the specific language governing permissions and
 * limitations under the License.
 */let Qv="";function I1(t){Qv=t}/**
 * @license
 * Copyright 2017 Google LLC
 *
 * Licensed under the Apache License, Version 2.0 (the "License");
 * you may not use this file except in compliance with the License.
 * You may obtain a copy of the License at
 *
 *   http://www.apache.org/licenses/LICENSE-2.0
 *
 * Unless required by applicable law or agreed to in writing, software
 * distributed under the License is distributed on an "AS IS" BASIS,
 * WITHOUT WARRANTIES OR CONDITIONS OF ANY KIND, either express or implied.
 * See the License for the specific language governing permissions and
 * limitations under the License.
 */class T1{constructor(e){this.domStorage_=e,this.prefix_="firebase:"}set(e,n){n==null?this.domStorage_.removeItem(this.prefixedName_(e)):this.domStorage_.setItem(this.prefixedName_(e),Ie(n))}get(e){const n=this.domStorage_.getItem(this.prefixedName_(e));return n==null?null:Ds(n)}remove(e){this.domStorage_.removeItem(this.prefixedName_(e))}prefixedName_(e){return this.prefix_+e}toString(){return this.domStorage_.toString()}}/**
 * @license
 * Copyright 2017 Google LLC
 *
 * Licensed under the Apache License, Version 2.0 (the "License");
 * you may not use this file except in compliance with the License.
 * You may obtain a copy of the License at
 *
 *   http://www.apache.org/licenses/LICENSE-2.0
 *
 * Unless required by applicable law or agreed to in writing, software
 * distributed under the License is distributed on an "AS IS" BASIS,
 * WITHOUT WARRANTIES OR CONDITIONS OF ANY KIND, either express or implied.
 * See the License for the specific language governing permissions and
 * limitations under the License.
 */class x1{constructor(){this.cache_={},this.isInMemoryStorage=!0}set(e,n){n==null?delete this.cache_[e]:this.cache_[e]=n}get(e){return Kt(this.cache_,e)?this.cache_[e]:null}remove(e){delete this.cache_[e]}}/**
 * @license
 * Copyright 2017 Google LLC
 *
 * Licensed under the Apache License, Version 2.0 (the "License");
 * you may not use this file except in compliance with the License.
 * You may obtain a copy of the License at
 *
 *   http://www.apache.org/licenses/LICENSE-2.0
 *
 * Unless required by applicable law or agreed to in writing, software
 * distributed under the License is distributed on an "AS IS" BASIS,
 * WITHOUT WARRANTIES OR CONDITIONS OF ANY KIND, either express or implied.
 * See the License for the specific language governing permissions and
 * limitations under the License.
 */const Xv=function(t){try{if(typeof window<"u"&&typeof window[t]<"u"){const e=window[t];return e.setItem("firebase:sentinel","cache"),e.removeItem("firebase:sentinel"),new T1(e)}}catch{}return new x1},lr=Xv("localStorage"),N1=Xv("sessionStorage");/**
 * @license
 * Copyright 2017 Google LLC
 *
 * Licensed under the Apache License, Version 2.0 (the "License");
 * you may not use this file except in compliance with the License.
 * You may obtain a copy of the License at
 *
 *   http://www.apache.org/licenses/LICENSE-2.0
 *
 * Unless required by applicable law or agreed to in writing, software
 * distributed under the License is distributed on an "AS IS" BASIS,
 * WITHOUT WARRANTIES OR CONDITIONS OF ANY KIND, either express or implied.
 * See the License for the specific language governing permissions and
 * limitations under the License.
 */const ii=new vl("@firebase/database"),b1=function(){let t=1;return function(){return t++}}(),Jv=function(t){const e=Xk(t),n=new Kk;n.update(e);const r=n.digest();return Gd.encodeByteArray(r)},so=function(...t){let e="";for(let n=0;n<t.length;n++){const r=t[n];Array.isArray(r)||r&&typeof r=="object"&&typeof r.length=="number"?e+=so.apply(null,r):typeof r=="object"?e+=Ie(r):e+=r,e+=" "}return e};let ls=null,Vp=!0;const P1=function(t,e){T(!0,"Can't turn on custom loggers persistently."),ii.logLevel=ee.VERBOSE,ls=ii.log.bind(ii)},Ae=function(...t){if(Vp===!0&&(Vp=!1,ls===null&&N1.get("logging_enabled")===!0&&P1()),ls){const e=so.apply(null,t);ls(e)}},oo=function(t){return function(...e){Ae(t,...e)}},Du=function(...t){const e="FIREBASE INTERNAL ERROR: "+so(...t);ii.error(e)},fn=function(...t){const e=`FIREBASE FATAL ERROR: ${so(...t)}`;throw ii.error(e),new Error(e)},Ge=function(...t){const e="FIREBASE WARNING: "+so(...t);ii.warn(e)},R1=function(){typeof window<"u"&&window.location&&window.location.protocol&&window.location.protocol.indexOf("https:")!==-1&&Ge("Insecure Firebase access from a secure page. Please use https in calls to new Firebase().")},hh=function(t){return typeof t=="number"&&(t!==t||t===Number.POSITIVE_INFINITY||t===Number.NEGATIVE_INFINITY)},A1=function(t){if(document.readyState==="complete")t();else{let e=!1;const n=function(){if(!document.body){setTimeout(n,Math.floor(10));return}e||(e=!0,t())};document.addEventListener?(document.addEventListener("DOMContentLoaded",n,!1),window.addEventListener("load",n,!1)):document.attachEvent&&(document.attachEvent("onreadystatechange",()=>{document.readyState==="complete"&&n()}),window.attachEvent("onload",n))}},gi="[MIN_NAME]",wr="[MAX_NAME]",Pr=function(t,e){if(t===e)return 0;if(t===gi||e===wr)return-1;if(e===gi||t===wr)return 1;{const n=Bp(t),r=Bp(e);return n!==null?r!==null?n-r===0?t.length-e.length:n-r:-1:r!==null?1:t<e?-1:1}},L1=function(t,e){return t===e?0:t<e?-1:1},Vi=function(t,e){if(e&&t in e)return e[t];throw new Error("Missing required key ("+t+") in object: "+Ie(e))},fh=function(t){if(typeof t!="object"||t===null)return Ie(t);const e=[];for(const r in t)e.push(r);e.sort();let n="{";for(let r=0;r<e.length;r++)r!==0&&(n+=","),n+=Ie(e[r]),n+=":",n+=fh(t[e[r]]);return n+="}",n},Zv=function(t,e){const n=t.length;if(n<=e)return[t];const r=[];for(let i=0;i<n;i+=e)i+e>n?r.push(t.substring(i,n)):r.push(t.substring(i,i+e));return r};function Me(t,e){for(const n in t)t.hasOwnProperty(n)&&e(n,t[n])}const e_=function(t){T(!hh(t),"Invalid JSON number");const e=11,n=52,r=(1<<e-1)-1;let i,s,o,a,l;t===0?(s=0,o=0,i=1/t===-1/0?1:0):(i=t<0,t=Math.abs(t),t>=Math.pow(2,1-r)?(a=Math.min(Math.floor(Math.log(t)/Math.LN2),r),s=a+r,o=Math.round(t*Math.pow(2,n-a)-Math.pow(2,n))):(s=0,o=Math.round(t/Math.pow(2,1-r-n))));const u=[];for(l=n;l;l-=1)u.push(o%2?1:0),o=Math.floor(o/2);for(l=e;l;l-=1)u.push(s%2?1:0),s=Math.floor(s/2);u.push(i?1:0),u.reverse();const d=u.join("");let h="";for(l=0;l<64;l+=8){let f=parseInt(d.substr(l,8),2).toString(16);f.length===1&&(f="0"+f),h=h+f}return h.toLowerCase()},O1=function(){return!!(typeof window=="object"&&window.chrome&&window.chrome.extension&&!/^chrome/.test(window.location.href))},D1=function(){return typeof Windows=="object"&&typeof Windows.UI=="object"};function M1(t,e){let n="Unknown Error";t==="too_big"?n="The data requested exceeds the maximum size that can be accessed with a single request.":t==="permission_denied"?n="Client doesn't have permission to access the desired data.":t==="unavailable"&&(n="The service is unavailable");const r=new Error(t+" at "+e._path.toString()+": "+n);return r.code=t.toUpperCase(),r}const j1=new RegExp("^-?(0*)\\d{1,10}$"),F1=-2147483648,U1=2147483647,Bp=function(t){if(j1.test(t)){const e=Number(t);if(e>=F1&&e<=U1)return e}return null},Ni=function(t){try{t()}catch(e){setTimeout(()=>{const n=e.stack||"";throw Ge("Exception was thrown by user callback.",n),e},Math.floor(0))}},z1=function(){return(typeof window=="object"&&window.navigator&&window.navigator.userAgent||"").search(/googlebot|google webmaster tools|bingbot|yahoo! slurp|baiduspider|yandexbot|duckduckbot/i)>=0},cs=function(t,e){const n=setTimeout(t,e);return typeof n=="number"&&typeof Deno<"u"&&Deno.unrefTimer?Deno.unrefTimer(n):typeof n=="object"&&n.unref&&n.unref(),n};/**
 * @license
 * Copyright 2021 Google LLC
 *
 * Licensed under the Apache License, Version 2.0 (the "License");
 * you may not use this file except in compliance with the License.
 * You may obtain a copy of the License at
 *
 *   http://www.apache.org/licenses/LICENSE-2.0
 *
 * Unless required by applicable law or agreed to in writing, software
 * distributed under the License is distributed on an "AS IS" BASIS,
 * WITHOUT WARRANTIES OR CONDITIONS OF ANY KIND, either express or implied.
 * See the License for the specific language governing permissions and
 * limitations under the License.
 */class W1{constructor(e,n){this.appName_=e,this.appCheckProvider=n,this.appCheck=n==null?void 0:n.getImmediate({optional:!0}),this.appCheck||n==null||n.get().then(r=>this.appCheck=r)}getToken(e){return this.appCheck?this.appCheck.getToken(e):new Promise((n,r)=>{setTimeout(()=>{this.appCheck?this.getToken(e).then(n,r):n(null)},0)})}addTokenChangeListener(e){var n;(n=this.appCheckProvider)===null||n===void 0||n.get().then(r=>r.addTokenListener(e))}notifyForInvalidToken(){Ge(`Provided AppCheck credentials for the app named "${this.appName_}" are invalid. This usually indicates your app was not initialized correctly.`)}}/**
 * @license
 * Copyright 2017 Google LLC
 *
 * Licensed under the Apache License, Version 2.0 (the "License");
 * you may not use this file except in compliance with the License.
 * You may obtain a copy of the License at
 *
 *   http://www.apache.org/licenses/LICENSE-2.0
 *
 * Unless required by applicable law or agreed to in writing, software
 * distributed under the License is distributed on an "AS IS" BASIS,
 * WITHOUT WARRANTIES OR CONDITIONS OF ANY KIND, either express or implied.
 * See the License for the specific language governing permissions and
 * limitations under the License.
 */class V1{constructor(e,n,r){this.appName_=e,this.firebaseOptions_=n,this.authProvider_=r,this.auth_=null,this.auth_=r.getImmediate({optional:!0}),this.auth_||r.onInit(i=>this.auth_=i)}getToken(e){return this.auth_?this.auth_.getToken(e).catch(n=>n&&n.code==="auth/token-not-initialized"?(Ae("Got auth/token-not-initialized error.  Treating as null token."),null):Promise.reject(n)):new Promise((n,r)=>{setTimeout(()=>{this.auth_?this.getToken(e).then(n,r):n(null)},0)})}addTokenChangeListener(e){this.auth_?this.auth_.addAuthTokenListener(e):this.authProvider_.get().then(n=>n.addAuthTokenListener(e))}removeTokenChangeListener(e){this.authProvider_.get().then(n=>n.removeAuthTokenListener(e))}notifyForInvalidToken(){let e='Provided authentication credentials for the app named "'+this.appName_+'" are invalid. This usually indicates your app was not initialized correctly. ';"credential"in this.firebaseOptions_?e+='Make sure the "credential" property provided to initializeApp() is authorized to access the specified "databaseURL" and is from the correct project.':"serviceAccount"in this.firebaseOptions_?e+='Make sure the "serviceAccount" property provided to initializeApp() is authorized to access the specified "databaseURL" and is from the correct project.':e+='Make sure the "apiKey" and "databaseURL" properties provided to initializeApp() match the values provided for your app at https://console.firebase.google.com/.',Ge(e)}}class ra{constructor(e){this.accessToken=e}getToken(e){return Promise.resolve({accessToken:this.accessToken})}addTokenChangeListener(e){e(this.accessToken)}removeTokenChangeListener(e){}notifyForInvalidToken(){}}ra.OWNER="owner";/**
 * @license
 * Copyright 2017 Google LLC
 *
 * Licensed under the Apache License, Version 2.0 (the "License");
 * you may not use this file except in compliance with the License.
 * You may obtain a copy of the License at
 *
 *   http://www.apache.org/licenses/LICENSE-2.0
 *
 * Unless required by applicable law or agreed to in writing, software
 * distributed under the License is distributed on an "AS IS" BASIS,
 * WITHOUT WARRANTIES OR CONDITIONS OF ANY KIND, either express or implied.
 * See the License for the specific language governing permissions and
 * limitations under the License.
 */const ph="5",t_="v",n_="s",r_="r",i_="f",s_=/(console\.firebase|firebase-console-\w+\.corp|firebase\.corp)\.google\.com/,o_="ls",a_="p",Mu="ac",l_="websocket",c_="long_polling";/**
 * @license
 * Copyright 2017 Google LLC
 *
 * Licensed under the Apache License, Version 2.0 (the "License");
 * you may not use this file except in compliance with the License.
 * You may obtain a copy of the License at
 *
 *   http://www.apache.org/licenses/LICENSE-2.0
 *
 * Unless required by applicable law or agreed to in writing, software
 * distributed under the License is distributed on an "AS IS" BASIS,
 * WITHOUT WARRANTIES OR CONDITIONS OF ANY KIND, either express or implied.
 * See the License for the specific language governing permissions and
 * limitations under the License.
 */class u_{constructor(e,n,r,i,s=!1,o="",a=!1,l=!1){this.secure=n,this.namespace=r,this.webSocketOnly=i,this.nodeAdmin=s,this.persistenceKey=o,this.includeNamespaceInQueryParams=a,this.isUsingEmulator=l,this._host=e.toLowerCase(),this._domain=this._host.substr(this._host.indexOf(".")+1),this.internalHost=lr.get("host:"+e)||this._host}isCacheableHost(){return this.internalHost.substr(0,2)==="s-"}isCustomHost(){return this._domain!=="firebaseio.com"&&this._domain!=="firebaseio-demo.com"}get host(){return this._host}set host(e){e!==this.internalHost&&(this.internalHost=e,this.isCacheableHost()&&lr.set("host:"+this._host,this.internalHost))}toString(){let e=this.toURLString();return this.persistenceKey&&(e+="<"+this.persistenceKey+">"),e}toURLString(){const e=this.secure?"https://":"http://",n=this.includeNamespaceInQueryParams?`?ns=${this.namespace}`:"";return`${e}${this.host}/${n}`}}function B1(t){return t.host!==t.internalHost||t.isCustomHost()||t.includeNamespaceInQueryParams}function d_(t,e,n){T(typeof e=="string","typeof type must == string"),T(typeof n=="object","typeof params must == object");let r;if(e===l_)r=(t.secure?"wss://":"ws://")+t.internalHost+"/.ws?";else if(e===c_)r=(t.secure?"https://":"http://")+t.internalHost+"/.lp?";else throw new Error("Unknown connection type: "+e);B1(t)&&(n.ns=t.namespace);const i=[];return Me(n,(s,o)=>{i.push(s+"="+o)}),r+i.join("&")}/**
 * @license
 * Copyright 2017 Google LLC
 *
 * Licensed under the Apache License, Version 2.0 (the "License");
 * you may not use this file except in compliance with the License.
 * You may obtain a copy of the License at
 *
 *   http://www.apache.org/licenses/LICENSE-2.0
 *
 * Unless required by applicable law or agreed to in writing, software
 * distributed under the License is distributed on an "AS IS" BASIS,
 * WITHOUT WARRANTIES OR CONDITIONS OF ANY KIND, either express or implied.
 * See the License for the specific language governing permissions and
 * limitations under the License.
 */class H1{constructor(){this.counters_={}}incrementCounter(e,n=1){Kt(this.counters_,e)||(this.counters_[e]=0),this.counters_[e]+=n}get(){return Rk(this.counters_)}}/**
 * @license
 * Copyright 2017 Google LLC
 *
 * Licensed under the Apache License, Version 2.0 (the "License");
 * you may not use this file except in compliance with the License.
 * You may obtain a copy of the License at
 *
 *   http://www.apache.org/licenses/LICENSE-2.0
 *
 * Unless required by applicable law or agreed to in writing, software
 * distributed under the License is distributed on an "AS IS" BASIS,
 * WITHOUT WARRANTIES OR CONDITIONS OF ANY KIND, either express or implied.
 * See the License for the specific language governing permissions and
 * limitations under the License.
 */const wc={},Sc={};function mh(t){const e=t.toString();return wc[e]||(wc[e]=new H1),wc[e]}function $1(t,e){const n=t.toString();return Sc[n]||(Sc[n]=e()),Sc[n]}/**
 * @license
 * Copyright 2017 Google LLC
 *
 * Licensed under the Apache License, Version 2.0 (the "License");
 * you may not use this file except in compliance with the License.
 * You may obtain a copy of the License at
 *
 *   http://www.apache.org/licenses/LICENSE-2.0
 *
 * Unless required by applicable law or agreed to in writing, software
 * distributed under the License is distributed on an "AS IS" BASIS,
 * WITHOUT WARRANTIES OR CONDITIONS OF ANY KIND, either express or implied.
 * See the License for the specific language governing permissions and
 * limitations under the License.
 */class G1{constructor(e){this.onMessage_=e,this.pendingResponses=[],this.currentResponseNum=0,this.closeAfterResponse=-1,this.onClose=null}closeAfter(e,n){this.closeAfterResponse=e,this.onClose=n,this.closeAfterResponse<this.currentResponseNum&&(this.onClose(),this.onClose=null)}handleResponse(e,n){for(this.pendingResponses[e]=n;this.pendingResponses[this.currentResponseNum];){const r=this.pendingResponses[this.currentResponseNum];delete this.pendingResponses[this.currentResponseNum];for(let i=0;i<r.length;++i)r[i]&&Ni(()=>{this.onMessage_(r[i])});if(this.currentResponseNum===this.closeAfterResponse){this.onClose&&(this.onClose(),this.onClose=null);break}this.currentResponseNum++}}}/**
 * @license
 * Copyright 2017 Google LLC
 *
 * Licensed under the Apache License, Version 2.0 (the "License");
 * you may not use this file except in compliance with the License.
 * You may obtain a copy of the License at
 *
 *   http://www.apache.org/licenses/LICENSE-2.0
 *
 * Unless required by applicable law or agreed to in writing, software
 * distributed under the License is distributed on an "AS IS" BASIS,
 * WITHOUT WARRANTIES OR CONDITIONS OF ANY KIND, either express or implied.
 * See the License for the specific language governing permissions and
 * limitations under the License.
 */const Hp="start",K1="close",q1="pLPCommand",Y1="pRTLPCB",h_="id",f_="pw",p_="ser",Q1="cb",X1="seg",J1="ts",Z1="d",eT="dframe",m_=1870,g_=30,tT=m_-g_,nT=25e3,rT=3e4;class qr{constructor(e,n,r,i,s,o,a){this.connId=e,this.repoInfo=n,this.applicationId=r,this.appCheckToken=i,this.authToken=s,this.transportSessionId=o,this.lastSessionId=a,this.bytesSent=0,this.bytesReceived=0,this.everConnected_=!1,this.log_=oo(e),this.stats_=mh(n),this.urlFn=l=>(this.appCheckToken&&(l[Mu]=this.appCheckToken),d_(n,c_,l))}open(e,n){this.curSegmentNum=0,this.onDisconnect_=n,this.myPacketOrderer=new G1(e),this.isClosed_=!1,this.connectTimeoutTimer_=setTimeout(()=>{this.log_("Timed out trying to connect."),this.onClosed_(),this.connectTimeoutTimer_=null},Math.floor(rT)),A1(()=>{if(this.isClosed_)return;this.scriptTagHolder=new gh((...s)=>{const[o,a,l,u,d]=s;if(this.incrementIncomingBytes_(s),!!this.scriptTagHolder)if(this.connectTimeoutTimer_&&(clearTimeout(this.connectTimeoutTimer_),this.connectTimeoutTimer_=null),this.everConnected_=!0,o===Hp)this.id=a,this.password=l;else if(o===K1)a?(this.scriptTagHolder.sendNewPolls=!1,this.myPacketOrderer.closeAfter(a,()=>{this.onClosed_()})):this.onClosed_();else throw new Error("Unrecognized command received: "+o)},(...s)=>{const[o,a]=s;this.incrementIncomingBytes_(s),this.myPacketOrderer.handleResponse(o,a)},()=>{this.onClosed_()},this.urlFn);const r={};r[Hp]="t",r[p_]=Math.floor(Math.random()*1e8),this.scriptTagHolder.uniqueCallbackIdentifier&&(r[Q1]=this.scriptTagHolder.uniqueCallbackIdentifier),r[t_]=ph,this.transportSessionId&&(r[n_]=this.transportSessionId),this.lastSessionId&&(r[o_]=this.lastSessionId),this.applicationId&&(r[a_]=this.applicationId),this.appCheckToken&&(r[Mu]=this.appCheckToken),typeof location<"u"&&location.hostname&&s_.test(location.hostname)&&(r[r_]=i_);const i=this.urlFn(r);this.log_("Connecting via long-poll to "+i),this.scriptTagHolder.addTag(i,()=>{})})}start(){this.scriptTagHolder.startLongPoll(this.id,this.password),this.addDisconnectPingFrame(this.id,this.password)}static forceAllow(){qr.forceAllow_=!0}static forceDisallow(){qr.forceDisallow_=!0}static isAvailable(){return qr.forceAllow_?!0:!qr.forceDisallow_&&typeof document<"u"&&document.createElement!=null&&!O1()&&!D1()}markConnectionHealthy(){}shutdown_(){this.isClosed_=!0,this.scriptTagHolder&&(this.scriptTagHolder.close(),this.scriptTagHolder=null),this.myDisconnFrame&&(document.body.removeChild(this.myDisconnFrame),this.myDisconnFrame=null),this.connectTimeoutTimer_&&(clearTimeout(this.connectTimeoutTimer_),this.connectTimeoutTimer_=null)}onClosed_(){this.isClosed_||(this.log_("Longpoll is closing itself"),this.shutdown_(),this.onDisconnect_&&(this.onDisconnect_(this.everConnected_),this.onDisconnect_=null))}close(){this.isClosed_||(this.log_("Longpoll is being closed."),this.shutdown_())}send(e){const n=Ie(e);this.bytesSent+=n.length,this.stats_.incrementCounter("bytes_sent",n.length);const r=rv(n),i=Zv(r,tT);for(let s=0;s<i.length;s++)this.scriptTagHolder.enqueueSegment(this.curSegmentNum,i.length,i[s]),this.curSegmentNum++}addDisconnectPingFrame(e,n){this.myDisconnFrame=document.createElement("iframe");const r={};r[eT]="t",r[h_]=e,r[f_]=n,this.myDisconnFrame.src=this.urlFn(r),this.myDisconnFrame.style.display="none",document.body.appendChild(this.myDisconnFrame)}incrementIncomingBytes_(e){const n=Ie(e).length;this.bytesReceived+=n,this.stats_.incrementCounter("bytes_received",n)}}class gh{constructor(e,n,r,i){this.onDisconnect=r,this.urlFn=i,this.outstandingRequests=new Set,this.pendingSegs=[],this.currentSerial=Math.floor(Math.random()*1e8),this.sendNewPolls=!0;{this.uniqueCallbackIdentifier=b1(),window[q1+this.uniqueCallbackIdentifier]=e,window[Y1+this.uniqueCallbackIdentifier]=n,this.myIFrame=gh.createIFrame_();let s="";this.myIFrame.src&&this.myIFrame.src.substr(0,11)==="javascript:"&&(s='<script>document.domain="'+document.domain+'";<\/script>');const o="<html><body>"+s+"</body></html>";try{this.myIFrame.doc.open(),this.myIFrame.doc.write(o),this.myIFrame.doc.close()}catch(a){Ae("frame writing exception"),a.stack&&Ae(a.stack),Ae(a)}}}static createIFrame_(){const e=document.createElement("iframe");if(e.style.display="none",document.body){document.body.appendChild(e);try{e.contentWindow.document||Ae("No IE domain setting required")}catch{const r=document.domain;e.src="javascript:void((function(){document.open();document.domain='"+r+"';document.close();})())"}}else throw"Document body has not initialized. Wait to initialize Firebase until after the document is ready.";return e.contentDocument?e.doc=e.contentDocument:e.contentWindow?e.doc=e.contentWindow.document:e.document&&(e.doc=e.document),e}close(){this.alive=!1,this.myIFrame&&(this.myIFrame.doc.body.textContent="",setTimeout(()=>{this.myIFrame!==null&&(document.body.removeChild(this.myIFrame),this.myIFrame=null)},Math.floor(0)));const e=this.onDisconnect;e&&(this.onDisconnect=null,e())}startLongPoll(e,n){for(this.myID=e,this.myPW=n,this.alive=!0;this.newRequest_(););}newRequest_(){if(this.alive&&this.sendNewPolls&&this.outstandingRequests.size<(this.pendingSegs.length>0?2:1)){this.currentSerial++;const e={};e[h_]=this.myID,e[f_]=this.myPW,e[p_]=this.currentSerial;let n=this.urlFn(e),r="",i=0;for(;this.pendingSegs.length>0&&this.pendingSegs[0].d.length+g_+r.length<=m_;){const o=this.pendingSegs.shift();r=r+"&"+X1+i+"="+o.seg+"&"+J1+i+"="+o.ts+"&"+Z1+i+"="+o.d,i++}return n=n+r,this.addLongPollTag_(n,this.currentSerial),!0}else return!1}enqueueSegment(e,n,r){this.pendingSegs.push({seg:e,ts:n,d:r}),this.alive&&this.newRequest_()}addLongPollTag_(e,n){this.outstandingRequests.add(n);const r=()=>{this.outstandingRequests.delete(n),this.newRequest_()},i=setTimeout(r,Math.floor(nT)),s=()=>{clearTimeout(i),r()};this.addTag(e,s)}addTag(e,n){setTimeout(()=>{try{if(!this.sendNewPolls)return;const r=this.myIFrame.doc.createElement("script");r.type="text/javascript",r.async=!0,r.src=e,r.onload=r.onreadystatechange=function(){const i=r.readyState;(!i||i==="loaded"||i==="complete")&&(r.onload=r.onreadystatechange=null,r.parentNode&&r.parentNode.removeChild(r),n())},r.onerror=()=>{Ae("Long-poll script failed to load: "+e),this.sendNewPolls=!1,this.close()},this.myIFrame.doc.body.appendChild(r)}catch{}},Math.floor(1))}}/**
 * @license
 * Copyright 2017 Google LLC
 *
 * Licensed under the Apache License, Version 2.0 (the "License");
 * you may not use this file except in compliance with the License.
 * You may obtain a copy of the License at
 *
 *   http://www.apache.org/licenses/LICENSE-2.0
 *
 * Unless required by applicable law or agreed to in writing, software
 * distributed under the License is distributed on an "AS IS" BASIS,
 * WITHOUT WARRANTIES OR CONDITIONS OF ANY KIND, either express or implied.
 * See the License for the specific language governing permissions and
 * limitations under the License.
 */const iT=16384,sT=45e3;let Fa=null;typeof MozWebSocket<"u"?Fa=MozWebSocket:typeof WebSocket<"u"&&(Fa=WebSocket);class Pt{constructor(e,n,r,i,s,o,a){this.connId=e,this.applicationId=r,this.appCheckToken=i,this.authToken=s,this.keepaliveTimer=null,this.frames=null,this.totalFrames=0,this.bytesSent=0,this.bytesReceived=0,this.log_=oo(this.connId),this.stats_=mh(n),this.connURL=Pt.connectionURL_(n,o,a,i,r),this.nodeAdmin=n.nodeAdmin}static connectionURL_(e,n,r,i,s){const o={};return o[t_]=ph,typeof location<"u"&&location.hostname&&s_.test(location.hostname)&&(o[r_]=i_),n&&(o[n_]=n),r&&(o[o_]=r),i&&(o[Mu]=i),s&&(o[a_]=s),d_(e,l_,o)}open(e,n){this.onDisconnect=n,this.onMessage=e,this.log_("Websocket connecting to "+this.connURL),this.everConnected_=!1,lr.set("previous_websocket_failure",!0);try{let r;Wk(),this.mySock=new Fa(this.connURL,[],r)}catch(r){this.log_("Error instantiating WebSocket.");const i=r.message||r.data;i&&this.log_(i),this.onClosed_();return}this.mySock.onopen=()=>{this.log_("Websocket connected."),this.everConnected_=!0},this.mySock.onclose=()=>{this.log_("Websocket connection was disconnected."),this.mySock=null,this.onClosed_()},this.mySock.onmessage=r=>{this.handleIncomingFrame(r)},this.mySock.onerror=r=>{this.log_("WebSocket error.  Closing connection.");const i=r.message||r.data;i&&this.log_(i),this.onClosed_()}}start(){}static forceDisallow(){Pt.forceDisallow_=!0}static isAvailable(){let e=!1;if(typeof navigator<"u"&&navigator.userAgent){const n=/Android ([0-9]{0,}\.[0-9]{0,})/,r=navigator.userAgent.match(n);r&&r.length>1&&parseFloat(r[1])<4.4&&(e=!0)}return!e&&Fa!==null&&!Pt.forceDisallow_}static previouslyFailed(){return lr.isInMemoryStorage||lr.get("previous_websocket_failure")===!0}markConnectionHealthy(){lr.remove("previous_websocket_failure")}appendFrame_(e){if(this.frames.push(e),this.frames.length===this.totalFrames){const n=this.frames.join("");this.frames=null;const r=Ds(n);this.onMessage(r)}}handleNewFrameCount_(e){this.totalFrames=e,this.frames=[]}extractFrameCount_(e){if(T(this.frames===null,"We already have a frame buffer"),e.length<=6){const n=Number(e);if(!isNaN(n))return this.handleNewFrameCount_(n),null}return this.handleNewFrameCount_(1),e}handleIncomingFrame(e){if(this.mySock===null)return;const n=e.data;if(this.bytesReceived+=n.length,this.stats_.incrementCounter("bytes_received",n.length),this.resetKeepAlive(),this.frames!==null)this.appendFrame_(n);else{const r=this.extractFrameCount_(n);r!==null&&this.appendFrame_(r)}}send(e){this.resetKeepAlive();const n=Ie(e);this.bytesSent+=n.length,this.stats_.incrementCounter("bytes_sent",n.length);const r=Zv(n,iT);r.length>1&&this.sendString_(String(r.length));for(let i=0;i<r.length;i++)this.sendString_(r[i])}shutdown_(){this.isClosed_=!0,this.keepaliveTimer&&(clearInterval(this.keepaliveTimer),this.keepaliveTimer=null),this.mySock&&(this.mySock.close(),this.mySock=null)}onClosed_(){this.isClosed_||(this.log_("WebSocket is closing itself"),this.shutdown_(),this.onDisconnect&&(this.onDisconnect(this.everConnected_),this.onDisconnect=null))}close(){this.isClosed_||(this.log_("WebSocket is being closed"),this.shutdown_())}resetKeepAlive(){clearInterval(this.keepaliveTimer),this.keepaliveTimer=setInterval(()=>{this.mySock&&this.sendString_("0"),this.resetKeepAlive()},Math.floor(sT))}sendString_(e){try{this.mySock.send(e)}catch(n){this.log_("Exception thrown from WebSocket.send():",n.message||n.data,"Closing connection."),setTimeout(this.onClosed_.bind(this),0)}}}Pt.responsesRequiredToBeHealthy=2;Pt.healthyTimeout=3e4;/**
 * @license
 * Copyright 2017 Google LLC
 *
 * Licensed under the Apache License, Version 2.0 (the "License");
 * you may not use this file except in compliance with the License.
 * You may obtain a copy of the License at
 *
 *   http://www.apache.org/licenses/LICENSE-2.0
 *
 * Unless required by applicable law or agreed to in writing, software
 * distributed under the License is distributed on an "AS IS" BASIS,
 * WITHOUT WARRANTIES OR CONDITIONS OF ANY KIND, either express or implied.
 * See the License for the specific language governing permissions and
 * limitations under the License.
 */class zs{constructor(e){this.initTransports_(e)}static get ALL_TRANSPORTS(){return[qr,Pt]}static get IS_TRANSPORT_INITIALIZED(){return this.globalTransportInitialized_}initTransports_(e){const n=Pt&&Pt.isAvailable();let r=n&&!Pt.previouslyFailed();if(e.webSocketOnly&&(n||Ge("wss:// URL used, but browser isn't known to support websockets.  Trying anyway."),r=!0),r)this.transports_=[Pt];else{const i=this.transports_=[];for(const s of zs.ALL_TRANSPORTS)s&&s.isAvailable()&&i.push(s);zs.globalTransportInitialized_=!0}}initialTransport(){if(this.transports_.length>0)return this.transports_[0];throw new Error("No transports available")}upgradeTransport(){return this.transports_.length>1?this.transports_[1]:null}}zs.globalTransportInitialized_=!1;/**
 * @license
 * Copyright 2017 Google LLC
 *
 * Licensed under the Apache License, Version 2.0 (the "License");
 * you may not use this file except in compliance with the License.
 * You may obtain a copy of the License at
 *
 *   http://www.apache.org/licenses/LICENSE-2.0
 *
 * Unless required by applicable law or agreed to in writing, software
 * distributed under the License is distributed on an "AS IS" BASIS,
 * WITHOUT WARRANTIES OR CONDITIONS OF ANY KIND, either express or implied.
 * See the License for the specific language governing permissions and
 * limitations under the License.
 */const oT=6e4,aT=5e3,lT=10*1024,cT=100*1024,kc="t",$p="d",uT="s",Gp="r",dT="e",Kp="o",qp="a",Yp="n",Qp="p",hT="h";class fT{constructor(e,n,r,i,s,o,a,l,u,d){this.id=e,this.repoInfo_=n,this.applicationId_=r,this.appCheckToken_=i,this.authToken_=s,this.onMessage_=o,this.onReady_=a,this.onDisconnect_=l,this.onKill_=u,this.lastSessionId=d,this.connectionCount=0,this.pendingDataMessages=[],this.state_=0,this.log_=oo("c:"+this.id+":"),this.transportManager_=new zs(n),this.log_("Connection created"),this.start_()}start_(){const e=this.transportManager_.initialTransport();this.conn_=new e(this.nextTransportId_(),this.repoInfo_,this.applicationId_,this.appCheckToken_,this.authToken_,null,this.lastSessionId),this.primaryResponsesRequired_=e.responsesRequiredToBeHealthy||0;const n=this.connReceiver_(this.conn_),r=this.disconnReceiver_(this.conn_);this.tx_=this.conn_,this.rx_=this.conn_,this.secondaryConn_=null,this.isHealthy_=!1,setTimeout(()=>{this.conn_&&this.conn_.open(n,r)},Math.floor(0));const i=e.healthyTimeout||0;i>0&&(this.healthyTimeout_=cs(()=>{this.healthyTimeout_=null,this.isHealthy_||(this.conn_&&this.conn_.bytesReceived>cT?(this.log_("Connection exceeded healthy timeout but has received "+this.conn_.bytesReceived+" bytes.  Marking connection healthy."),this.isHealthy_=!0,this.conn_.markConnectionHealthy()):this.conn_&&this.conn_.bytesSent>lT?this.log_("Connection exceeded healthy timeout but has sent "+this.conn_.bytesSent+" bytes.  Leaving connection alive."):(this.log_("Closing unhealthy connection after timeout."),this.close()))},Math.floor(i)))}nextTransportId_(){return"c:"+this.id+":"+this.connectionCount++}disconnReceiver_(e){return n=>{e===this.conn_?this.onConnectionLost_(n):e===this.secondaryConn_?(this.log_("Secondary connection lost."),this.onSecondaryConnectionLost_()):this.log_("closing an old connection")}}connReceiver_(e){return n=>{this.state_!==2&&(e===this.rx_?this.onPrimaryMessageReceived_(n):e===this.secondaryConn_?this.onSecondaryMessageReceived_(n):this.log_("message on old connection"))}}sendRequest(e){const n={t:"d",d:e};this.sendData_(n)}tryCleanupConnection(){this.tx_===this.secondaryConn_&&this.rx_===this.secondaryConn_&&(this.log_("cleaning up and promoting a connection: "+this.secondaryConn_.connId),this.conn_=this.secondaryConn_,this.secondaryConn_=null)}onSecondaryControl_(e){if(kc in e){const n=e[kc];n===qp?this.upgradeIfSecondaryHealthy_():n===Gp?(this.log_("Got a reset on secondary, closing it"),this.secondaryConn_.close(),(this.tx_===this.secondaryConn_||this.rx_===this.secondaryConn_)&&this.close()):n===Kp&&(this.log_("got pong on secondary."),this.secondaryResponsesRequired_--,this.upgradeIfSecondaryHealthy_())}}onSecondaryMessageReceived_(e){const n=Vi("t",e),r=Vi("d",e);if(n==="c")this.onSecondaryControl_(r);else if(n==="d")this.pendingDataMessages.push(r);else throw new Error("Unknown protocol layer: "+n)}upgradeIfSecondaryHealthy_(){this.secondaryResponsesRequired_<=0?(this.log_("Secondary connection is healthy."),this.isHealthy_=!0,this.secondaryConn_.markConnectionHealthy(),this.proceedWithUpgrade_()):(this.log_("sending ping on secondary."),this.secondaryConn_.send({t:"c",d:{t:Qp,d:{}}}))}proceedWithUpgrade_(){this.secondaryConn_.start(),this.log_("sending client ack on secondary"),this.secondaryConn_.send({t:"c",d:{t:qp,d:{}}}),this.log_("Ending transmission on primary"),this.conn_.send({t:"c",d:{t:Yp,d:{}}}),this.tx_=this.secondaryConn_,this.tryCleanupConnection()}onPrimaryMessageReceived_(e){const n=Vi("t",e),r=Vi("d",e);n==="c"?this.onControl_(r):n==="d"&&this.onDataMessage_(r)}onDataMessage_(e){this.onPrimaryResponse_(),this.onMessage_(e)}onPrimaryResponse_(){this.isHealthy_||(this.primaryResponsesRequired_--,this.primaryResponsesRequired_<=0&&(this.log_("Primary connection is healthy."),this.isHealthy_=!0,this.conn_.markConnectionHealthy()))}onControl_(e){const n=Vi(kc,e);if($p in e){const r=e[$p];if(n===hT){const i=Object.assign({},r);this.repoInfo_.isUsingEmulator&&(i.h=this.repoInfo_.host),this.onHandshake_(i)}else if(n===Yp){this.log_("recvd end transmission on primary"),this.rx_=this.secondaryConn_;for(let i=0;i<this.pendingDataMessages.length;++i)this.onDataMessage_(this.pendingDataMessages[i]);this.pendingDataMessages=[],this.tryCleanupConnection()}else n===uT?this.onConnectionShutdown_(r):n===Gp?this.onReset_(r):n===dT?Du("Server Error: "+r):n===Kp?(this.log_("got pong on primary."),this.onPrimaryResponse_(),this.sendPingOnPrimaryIfNecessary_()):Du("Unknown control packet command: "+n)}}onHandshake_(e){const n=e.ts,r=e.v,i=e.h;this.sessionId=e.s,this.repoInfo_.host=i,this.state_===0&&(this.conn_.start(),this.onConnectionEstablished_(this.conn_,n),ph!==r&&Ge("Protocol version mismatch detected"),this.tryStartUpgrade_())}tryStartUpgrade_(){const e=this.transportManager_.upgradeTransport();e&&this.startUpgrade_(e)}startUpgrade_(e){this.secondaryConn_=new e(this.nextTransportId_(),this.repoInfo_,this.applicationId_,this.appCheckToken_,this.authToken_,this.sessionId),this.secondaryResponsesRequired_=e.responsesRequiredToBeHealthy||0;const n=this.connReceiver_(this.secondaryConn_),r=this.disconnReceiver_(this.secondaryConn_);this.secondaryConn_.open(n,r),cs(()=>{this.secondaryConn_&&(this.log_("Timed out trying to upgrade."),this.secondaryConn_.close())},Math.floor(oT))}onReset_(e){this.log_("Reset packet received.  New host: "+e),this.repoInfo_.host=e,this.state_===1?this.close():(this.closeConnections_(),this.start_())}onConnectionEstablished_(e,n){this.log_("Realtime connection established."),this.conn_=e,this.state_=1,this.onReady_&&(this.onReady_(n,this.sessionId),this.onReady_=null),this.primaryResponsesRequired_===0?(this.log_("Primary connection is healthy."),this.isHealthy_=!0):cs(()=>{this.sendPingOnPrimaryIfNecessary_()},Math.floor(aT))}sendPingOnPrimaryIfNecessary_(){!this.isHealthy_&&this.state_===1&&(this.log_("sending ping on primary."),this.sendData_({t:"c",d:{t:Qp,d:{}}}))}onSecondaryConnectionLost_(){const e=this.secondaryConn_;this.secondaryConn_=null,(this.tx_===e||this.rx_===e)&&this.close()}onConnectionLost_(e){this.conn_=null,!e&&this.state_===0?(this.log_("Realtime connection failed."),this.repoInfo_.isCacheableHost()&&(lr.remove("host:"+this.repoInfo_.host),this.repoInfo_.internalHost=this.repoInfo_.host)):this.state_===1&&this.log_("Realtime connection lost."),this.close()}onConnectionShutdown_(e){this.log_("Connection shutdown command received. Shutting down..."),this.onKill_&&(this.onKill_(e),this.onKill_=null),this.onDisconnect_=null,this.close()}sendData_(e){if(this.state_!==1)throw"Connection is not connected";this.tx_.send(e)}close(){this.state_!==2&&(this.log_("Closing realtime connection."),this.state_=2,this.closeConnections_(),this.onDisconnect_&&(this.onDisconnect_(),this.onDisconnect_=null))}closeConnections_(){this.log_("Shutting down all connections"),this.conn_&&(this.conn_.close(),this.conn_=null),this.secondaryConn_&&(this.secondaryConn_.close(),this.secondaryConn_=null),this.healthyTimeout_&&(clearTimeout(this.healthyTimeout_),this.healthyTimeout_=null)}}/**
 * @license
 * Copyright 2017 Google LLC
 *
 * Licensed under the Apache License, Version 2.0 (the "License");
 * you may not use this file except in compliance with the License.
 * You may obtain a copy of the License at
 *
 *   http://www.apache.org/licenses/LICENSE-2.0
 *
 * Unless required by applicable law or agreed to in writing, software
 * distributed under the License is distributed on an "AS IS" BASIS,
 * WITHOUT WARRANTIES OR CONDITIONS OF ANY KIND, either express or implied.
 * See the License for the specific language governing permissions and
 * limitations under the License.
 */class y_{put(e,n,r,i){}merge(e,n,r,i){}refreshAuthToken(e){}refreshAppCheckToken(e){}onDisconnectPut(e,n,r){}onDisconnectMerge(e,n,r){}onDisconnectCancel(e,n){}reportStats(e){}}/**
 * @license
 * Copyright 2017 Google LLC
 *
 * Licensed under the Apache License, Version 2.0 (the "License");
 * you may not use this file except in compliance with the License.
 * You may obtain a copy of the License at
 *
 *   http://www.apache.org/licenses/LICENSE-2.0
 *
 * Unless required by applicable law or agreed to in writing, software
 * distributed under the License is distributed on an "AS IS" BASIS,
 * WITHOUT WARRANTIES OR CONDITIONS OF ANY KIND, either express or implied.
 * See the License for the specific language governing permissions and
 * limitations under the License.
 */class v_{constructor(e){this.allowedEvents_=e,this.listeners_={},T(Array.isArray(e)&&e.length>0,"Requires a non-empty array")}trigger(e,...n){if(Array.isArray(this.listeners_[e])){const r=[...this.listeners_[e]];for(let i=0;i<r.length;i++)r[i].callback.apply(r[i].context,n)}}on(e,n,r){this.validateEventType_(e),this.listeners_[e]=this.listeners_[e]||[],this.listeners_[e].push({callback:n,context:r});const i=this.getInitialEvent(e);i&&n.apply(r,i)}off(e,n,r){this.validateEventType_(e);const i=this.listeners_[e]||[];for(let s=0;s<i.length;s++)if(i[s].callback===n&&(!r||r===i[s].context)){i.splice(s,1);return}}validateEventType_(e){T(this.allowedEvents_.find(n=>n===e),"Unknown event: "+e)}}/**
 * @license
 * Copyright 2017 Google LLC
 *
 * Licensed under the Apache License, Version 2.0 (the "License");
 * you may not use this file except in compliance with the License.
 * You may obtain a copy of the License at
 *
 *   http://www.apache.org/licenses/LICENSE-2.0
 *
 * Unless required by applicable law or agreed to in writing, software
 * distributed under the License is distributed on an "AS IS" BASIS,
 * WITHOUT WARRANTIES OR CONDITIONS OF ANY KIND, either express or implied.
 * See the License for the specific language governing permissions and
 * limitations under the License.
 */class Ua extends v_{constructor(){super(["online"]),this.online_=!0,typeof window<"u"&&typeof window.addEventListener<"u"&&!qd()&&(window.addEventListener("online",()=>{this.online_||(this.online_=!0,this.trigger("online",!0))},!1),window.addEventListener("offline",()=>{this.online_&&(this.online_=!1,this.trigger("online",!1))},!1))}static getInstance(){return new Ua}getInitialEvent(e){return T(e==="online","Unknown event type: "+e),[this.online_]}currentlyOnline(){return this.online_}}/**
 * @license
 * Copyright 2017 Google LLC
 *
 * Licensed under the Apache License, Version 2.0 (the "License");
 * you may not use this file except in compliance with the License.
 * You may obtain a copy of the License at
 *
 *   http://www.apache.org/licenses/LICENSE-2.0
 *
 * Unless required by applicable law or agreed to in writing, software
 * distributed under the License is distributed on an "AS IS" BASIS,
 * WITHOUT WARRANTIES OR CONDITIONS OF ANY KIND, either express or implied.
 * See the License for the specific language governing permissions and
 * limitations under the License.
 */const Xp=32,Jp=768;class te{constructor(e,n){if(n===void 0){this.pieces_=e.split("/");let r=0;for(let i=0;i<this.pieces_.length;i++)this.pieces_[i].length>0&&(this.pieces_[r]=this.pieces_[i],r++);this.pieces_.length=r,this.pieceNum_=0}else this.pieces_=e,this.pieceNum_=n}toString(){let e="";for(let n=this.pieceNum_;n<this.pieces_.length;n++)this.pieces_[n]!==""&&(e+="/"+this.pieces_[n]);return e||"/"}}function J(){return new te("")}function B(t){return t.pieceNum_>=t.pieces_.length?null:t.pieces_[t.pieceNum_]}function Kn(t){return t.pieces_.length-t.pieceNum_}function ie(t){let e=t.pieceNum_;return e<t.pieces_.length&&e++,new te(t.pieces_,e)}function yh(t){return t.pieceNum_<t.pieces_.length?t.pieces_[t.pieces_.length-1]:null}function pT(t){let e="";for(let n=t.pieceNum_;n<t.pieces_.length;n++)t.pieces_[n]!==""&&(e+="/"+encodeURIComponent(String(t.pieces_[n])));return e||"/"}function Ws(t,e=0){return t.pieces_.slice(t.pieceNum_+e)}function __(t){if(t.pieceNum_>=t.pieces_.length)return null;const e=[];for(let n=t.pieceNum_;n<t.pieces_.length-1;n++)e.push(t.pieces_[n]);return new te(e,0)}function me(t,e){const n=[];for(let r=t.pieceNum_;r<t.pieces_.length;r++)n.push(t.pieces_[r]);if(e instanceof te)for(let r=e.pieceNum_;r<e.pieces_.length;r++)n.push(e.pieces_[r]);else{const r=e.split("/");for(let i=0;i<r.length;i++)r[i].length>0&&n.push(r[i])}return new te(n,0)}function G(t){return t.pieceNum_>=t.pieces_.length}function He(t,e){const n=B(t),r=B(e);if(n===null)return e;if(n===r)return He(ie(t),ie(e));throw new Error("INTERNAL ERROR: innerPath ("+e+") is not within outerPath ("+t+")")}function mT(t,e){const n=Ws(t,0),r=Ws(e,0);for(let i=0;i<n.length&&i<r.length;i++){const s=Pr(n[i],r[i]);if(s!==0)return s}return n.length===r.length?0:n.length<r.length?-1:1}function vh(t,e){if(Kn(t)!==Kn(e))return!1;for(let n=t.pieceNum_,r=e.pieceNum_;n<=t.pieces_.length;n++,r++)if(t.pieces_[n]!==e.pieces_[r])return!1;return!0}function vt(t,e){let n=t.pieceNum_,r=e.pieceNum_;if(Kn(t)>Kn(e))return!1;for(;n<t.pieces_.length;){if(t.pieces_[n]!==e.pieces_[r])return!1;++n,++r}return!0}class gT{constructor(e,n){this.errorPrefix_=n,this.parts_=Ws(e,0),this.byteLength_=Math.max(1,this.parts_.length);for(let r=0;r<this.parts_.length;r++)this.byteLength_+=yl(this.parts_[r]);w_(this)}}function yT(t,e){t.parts_.length>0&&(t.byteLength_+=1),t.parts_.push(e),t.byteLength_+=yl(e),w_(t)}function vT(t){const e=t.parts_.pop();t.byteLength_-=yl(e),t.parts_.length>0&&(t.byteLength_-=1)}function w_(t){if(t.byteLength_>Jp)throw new Error(t.errorPrefix_+"has a key path longer than "+Jp+" bytes ("+t.byteLength_+").");if(t.parts_.length>Xp)throw new Error(t.errorPrefix_+"path specified exceeds the maximum depth that can be written ("+Xp+") or object contains a cycle "+rr(t))}function rr(t){return t.parts_.length===0?"":"in property '"+t.parts_.join(".")+"'"}/**
 * @license
 * Copyright 2017 Google LLC
 *
 * Licensed under the Apache License, Version 2.0 (the "License");
 * you may not use this file except in compliance with the License.
 * You may obtain a copy of the License at
 *
 *   http://www.apache.org/licenses/LICENSE-2.0
 *
 * Unless required by applicable law or agreed to in writing, software
 * distributed under the License is distributed on an "AS IS" BASIS,
 * WITHOUT WARRANTIES OR CONDITIONS OF ANY KIND, either express or implied.
 * See the License for the specific language governing permissions and
 * limitations under the License.
 */class _h extends v_{constructor(){super(["visible"]);let e,n;typeof document<"u"&&typeof document.addEventListener<"u"&&(typeof document.hidden<"u"?(n="visibilitychange",e="hidden"):typeof document.mozHidden<"u"?(n="mozvisibilitychange",e="mozHidden"):typeof document.msHidden<"u"?(n="msvisibilitychange",e="msHidden"):typeof document.webkitHidden<"u"&&(n="webkitvisibilitychange",e="webkitHidden")),this.visible_=!0,n&&document.addEventListener(n,()=>{const r=!document[e];r!==this.visible_&&(this.visible_=r,this.trigger("visible",r))},!1)}static getInstance(){return new _h}getInitialEvent(e){return T(e==="visible","Unknown event type: "+e),[this.visible_]}}/**
 * @license
 * Copyright 2017 Google LLC
 *
 * Licensed under the Apache License, Version 2.0 (the "License");
 * you may not use this file except in compliance with the License.
 * You may obtain a copy of the License at
 *
 *   http://www.apache.org/licenses/LICENSE-2.0
 *
 * Unless required by applicable law or agreed to in writing, software
 * distributed under the License is distributed on an "AS IS" BASIS,
 * WITHOUT WARRANTIES OR CONDITIONS OF ANY KIND, either express or implied.
 * See the License for the specific language governing permissions and
 * limitations under the License.
 */const Bi=1e3,_T=60*5*1e3,Zp=30*1e3,wT=1.3,ST=3e4,kT="server_kill",em=3;class on extends y_{constructor(e,n,r,i,s,o,a,l){if(super(),this.repoInfo_=e,this.applicationId_=n,this.onDataUpdate_=r,this.onConnectStatus_=i,this.onServerInfoUpdate_=s,this.authTokenProvider_=o,this.appCheckTokenProvider_=a,this.authOverride_=l,this.id=on.nextPersistentConnectionId_++,this.log_=oo("p:"+this.id+":"),this.interruptReasons_={},this.listens=new Map,this.outstandingPuts_=[],this.outstandingGets_=[],this.outstandingPutCount_=0,this.outstandingGetCount_=0,this.onDisconnectRequestQueue_=[],this.connected_=!1,this.reconnectDelay_=Bi,this.maxReconnectDelay_=_T,this.securityDebugCallback_=null,this.lastSessionId=null,this.establishConnectionTimer_=null,this.visible_=!1,this.requestCBHash_={},this.requestNumber_=0,this.realtime_=null,this.authToken_=null,this.appCheckToken_=null,this.forceTokenRefresh_=!1,this.invalidAuthTokenCount_=0,this.invalidAppCheckTokenCount_=0,this.firstConnection_=!0,this.lastConnectionAttemptTime_=null,this.lastConnectionEstablishedTime_=null,l)throw new Error("Auth override specified in options, but not supported on non Node.js platforms");_h.getInstance().on("visible",this.onVisible_,this),e.host.indexOf("fblocal")===-1&&Ua.getInstance().on("online",this.onOnline_,this)}sendRequest(e,n,r){const i=++this.requestNumber_,s={r:i,a:e,b:n};this.log_(Ie(s)),T(this.connected_,"sendRequest call when we're not connected not allowed."),this.realtime_.sendRequest(s),r&&(this.requestCBHash_[i]=r)}get(e){this.initConnection_();const n=new eo,i={action:"g",request:{p:e._path.toString(),q:e._queryObject},onComplete:o=>{const a=o.d;o.s==="ok"?n.resolve(a):n.reject(a)}};this.outstandingGets_.push(i),this.outstandingGetCount_++;const s=this.outstandingGets_.length-1;return this.connected_&&this.sendGet_(s),n.promise}listen(e,n,r,i){this.initConnection_();const s=e._queryIdentifier,o=e._path.toString();this.log_("Listen called for "+o+" "+s),this.listens.has(o)||this.listens.set(o,new Map),T(e._queryParams.isDefault()||!e._queryParams.loadsAllData(),"listen() called for non-default but complete query"),T(!this.listens.get(o).has(s),"listen() called twice for same path/queryId.");const a={onComplete:i,hashFn:n,query:e,tag:r};this.listens.get(o).set(s,a),this.connected_&&this.sendListen_(a)}sendGet_(e){const n=this.outstandingGets_[e];this.sendRequest("g",n.request,r=>{delete this.outstandingGets_[e],this.outstandingGetCount_--,this.outstandingGetCount_===0&&(this.outstandingGets_=[]),n.onComplete&&n.onComplete(r)})}sendListen_(e){const n=e.query,r=n._path.toString(),i=n._queryIdentifier;this.log_("Listen on "+r+" for "+i);const s={p:r},o="q";e.tag&&(s.q=n._queryObject,s.t=e.tag),s.h=e.hashFn(),this.sendRequest(o,s,a=>{const l=a.d,u=a.s;on.warnOnListenWarnings_(l,n),(this.listens.get(r)&&this.listens.get(r).get(i))===e&&(this.log_("listen response",a),u!=="ok"&&this.removeListen_(r,i),e.onComplete&&e.onComplete(u,l))})}static warnOnListenWarnings_(e,n){if(e&&typeof e=="object"&&Kt(e,"w")){const r=mi(e,"w");if(Array.isArray(r)&&~r.indexOf("no_index")){const i='".indexOn": "'+n._queryParams.getIndex().toString()+'"',s=n._path.toString();Ge(`Using an unspecified index. Your data will be downloaded and filtered on the client. Consider adding ${i} at ${s} to your security rules for better performance.`)}}}refreshAuthToken(e){this.authToken_=e,this.log_("Auth token refreshed"),this.authToken_?this.tryAuth():this.connected_&&this.sendRequest("unauth",{},()=>{}),this.reduceReconnectDelayIfAdminCredential_(e)}reduceReconnectDelayIfAdminCredential_(e){(e&&e.length===40||Gk(e))&&(this.log_("Admin auth credential detected.  Reducing max reconnect time."),this.maxReconnectDelay_=Zp)}refreshAppCheckToken(e){this.appCheckToken_=e,this.log_("App check token refreshed"),this.appCheckToken_?this.tryAppCheck():this.connected_&&this.sendRequest("unappeck",{},()=>{})}tryAuth(){if(this.connected_&&this.authToken_){const e=this.authToken_,n=$k(e)?"auth":"gauth",r={cred:e};this.authOverride_===null?r.noauth=!0:typeof this.authOverride_=="object"&&(r.authvar=this.authOverride_),this.sendRequest(n,r,i=>{const s=i.s,o=i.d||"error";this.authToken_===e&&(s==="ok"?this.invalidAuthTokenCount_=0:this.onAuthRevoked_(s,o))})}}tryAppCheck(){this.connected_&&this.appCheckToken_&&this.sendRequest("appcheck",{token:this.appCheckToken_},e=>{const n=e.s,r=e.d||"error";n==="ok"?this.invalidAppCheckTokenCount_=0:this.onAppCheckRevoked_(n,r)})}unlisten(e,n){const r=e._path.toString(),i=e._queryIdentifier;this.log_("Unlisten called for "+r+" "+i),T(e._queryParams.isDefault()||!e._queryParams.loadsAllData(),"unlisten() called for non-default but complete query"),this.removeListen_(r,i)&&this.connected_&&this.sendUnlisten_(r,i,e._queryObject,n)}sendUnlisten_(e,n,r,i){this.log_("Unlisten on "+e+" for "+n);const s={p:e},o="n";i&&(s.q=r,s.t=i),this.sendRequest(o,s)}onDisconnectPut(e,n,r){this.initConnection_(),this.connected_?this.sendOnDisconnect_("o",e,n,r):this.onDisconnectRequestQueue_.push({pathString:e,action:"o",data:n,onComplete:r})}onDisconnectMerge(e,n,r){this.initConnection_(),this.connected_?this.sendOnDisconnect_("om",e,n,r):this.onDisconnectRequestQueue_.push({pathString:e,action:"om",data:n,onComplete:r})}onDisconnectCancel(e,n){this.initConnection_(),this.connected_?this.sendOnDisconnect_("oc",e,null,n):this.onDisconnectRequestQueue_.push({pathString:e,action:"oc",data:null,onComplete:n})}sendOnDisconnect_(e,n,r,i){const s={p:n,d:r};this.log_("onDisconnect "+e,s),this.sendRequest(e,s,o=>{i&&setTimeout(()=>{i(o.s,o.d)},Math.floor(0))})}put(e,n,r,i){this.putInternal("p",e,n,r,i)}merge(e,n,r,i){this.putInternal("m",e,n,r,i)}putInternal(e,n,r,i,s){this.initConnection_();const o={p:n,d:r};s!==void 0&&(o.h=s),this.outstandingPuts_.push({action:e,request:o,onComplete:i}),this.outstandingPutCount_++;const a=this.outstandingPuts_.length-1;this.connected_?this.sendPut_(a):this.log_("Buffering put: "+n)}sendPut_(e){const n=this.outstandingPuts_[e].action,r=this.outstandingPuts_[e].request,i=this.outstandingPuts_[e].onComplete;this.outstandingPuts_[e].queued=this.connected_,this.sendRequest(n,r,s=>{this.log_(n+" response",s),delete this.outstandingPuts_[e],this.outstandingPutCount_--,this.outstandingPutCount_===0&&(this.outstandingPuts_=[]),i&&i(s.s,s.d)})}reportStats(e){if(this.connected_){const n={c:e};this.log_("reportStats",n),this.sendRequest("s",n,r=>{if(r.s!=="ok"){const s=r.d;this.log_("reportStats","Error sending stats: "+s)}})}}onDataMessage_(e){if("r"in e){this.log_("from server: "+Ie(e));const n=e.r,r=this.requestCBHash_[n];r&&(delete this.requestCBHash_[n],r(e.b))}else{if("error"in e)throw"A server-side error has occurred: "+e.error;"a"in e&&this.onDataPush_(e.a,e.b)}}onDataPush_(e,n){this.log_("handleServerMessage",e,n),e==="d"?this.onDataUpdate_(n.p,n.d,!1,n.t):e==="m"?this.onDataUpdate_(n.p,n.d,!0,n.t):e==="c"?this.onListenRevoked_(n.p,n.q):e==="ac"?this.onAuthRevoked_(n.s,n.d):e==="apc"?this.onAppCheckRevoked_(n.s,n.d):e==="sd"?this.onSecurityDebugPacket_(n):Du("Unrecognized action received from server: "+Ie(e)+`
Are you using the latest client?`)}onReady_(e,n){this.log_("connection ready"),this.connected_=!0,this.lastConnectionEstablishedTime_=new Date().getTime(),this.handleTimestamp_(e),this.lastSessionId=n,this.firstConnection_&&this.sendConnectStats_(),this.restoreState_(),this.firstConnection_=!1,this.onConnectStatus_(!0)}scheduleConnect_(e){T(!this.realtime_,"Scheduling a connect when we're already connected/ing?"),this.establishConnectionTimer_&&clearTimeout(this.establishConnectionTimer_),this.establishConnectionTimer_=setTimeout(()=>{this.establishConnectionTimer_=null,this.establishConnection_()},Math.floor(e))}initConnection_(){!this.realtime_&&this.firstConnection_&&this.scheduleConnect_(0)}onVisible_(e){e&&!this.visible_&&this.reconnectDelay_===this.maxReconnectDelay_&&(this.log_("Window became visible.  Reducing delay."),this.reconnectDelay_=Bi,this.realtime_||this.scheduleConnect_(0)),this.visible_=e}onOnline_(e){e?(this.log_("Browser went online."),this.reconnectDelay_=Bi,this.realtime_||this.scheduleConnect_(0)):(this.log_("Browser went offline.  Killing connection."),this.realtime_&&this.realtime_.close())}onRealtimeDisconnect_(){if(this.log_("data client disconnected"),this.connected_=!1,this.realtime_=null,this.cancelSentTransactions_(),this.requestCBHash_={},this.shouldReconnect_()){this.visible_?this.lastConnectionEstablishedTime_&&(new Date().getTime()-this.lastConnectionEstablishedTime_>ST&&(this.reconnectDelay_=Bi),this.lastConnectionEstablishedTime_=null):(this.log_("Window isn't visible.  Delaying reconnect."),this.reconnectDelay_=this.maxReconnectDelay_,this.lastConnectionAttemptTime_=new Date().getTime());const e=new Date().getTime()-this.lastConnectionAttemptTime_;let n=Math.max(0,this.reconnectDelay_-e);n=Math.random()*n,this.log_("Trying to reconnect in "+n+"ms"),this.scheduleConnect_(n),this.reconnectDelay_=Math.min(this.maxReconnectDelay_,this.reconnectDelay_*wT)}this.onConnectStatus_(!1)}async establishConnection_(){if(this.shouldReconnect_()){this.log_("Making a connection attempt"),this.lastConnectionAttemptTime_=new Date().getTime(),this.lastConnectionEstablishedTime_=null;const e=this.onDataMessage_.bind(this),n=this.onReady_.bind(this),r=this.onRealtimeDisconnect_.bind(this),i=this.id+":"+on.nextConnectionId_++,s=this.lastSessionId;let o=!1,a=null;const l=function(){a?a.close():(o=!0,r())},u=function(h){T(a,"sendRequest call when we're not connected not allowed."),a.sendRequest(h)};this.realtime_={close:l,sendRequest:u};const d=this.forceTokenRefresh_;this.forceTokenRefresh_=!1;try{const[h,f]=await Promise.all([this.authTokenProvider_.getToken(d),this.appCheckTokenProvider_.getToken(d)]);o?Ae("getToken() completed but was canceled"):(Ae("getToken() completed. Creating connection."),this.authToken_=h&&h.accessToken,this.appCheckToken_=f&&f.token,a=new fT(i,this.repoInfo_,this.applicationId_,this.appCheckToken_,this.authToken_,e,n,r,y=>{Ge(y+" ("+this.repoInfo_.toString()+")"),this.interrupt(kT)},s))}catch(h){this.log_("Failed to get token: "+h),o||(this.repoInfo_.nodeAdmin&&Ge(h),l())}}}interrupt(e){Ae("Interrupting connection for reason: "+e),this.interruptReasons_[e]=!0,this.realtime_?this.realtime_.close():(this.establishConnectionTimer_&&(clearTimeout(this.establishConnectionTimer_),this.establishConnectionTimer_=null),this.connected_&&this.onRealtimeDisconnect_())}resume(e){Ae("Resuming connection for reason: "+e),delete this.interruptReasons_[e],Cu(this.interruptReasons_)&&(this.reconnectDelay_=Bi,this.realtime_||this.scheduleConnect_(0))}handleTimestamp_(e){const n=e-new Date().getTime();this.onServerInfoUpdate_({serverTimeOffset:n})}cancelSentTransactions_(){for(let e=0;e<this.outstandingPuts_.length;e++){const n=this.outstandingPuts_[e];n&&"h"in n.request&&n.queued&&(n.onComplete&&n.onComplete("disconnect"),delete this.outstandingPuts_[e],this.outstandingPutCount_--)}this.outstandingPutCount_===0&&(this.outstandingPuts_=[])}onListenRevoked_(e,n){let r;n?r=n.map(s=>fh(s)).join("$"):r="default";const i=this.removeListen_(e,r);i&&i.onComplete&&i.onComplete("permission_denied")}removeListen_(e,n){const r=new te(e).toString();let i;if(this.listens.has(r)){const s=this.listens.get(r);i=s.get(n),s.delete(n),s.size===0&&this.listens.delete(r)}else i=void 0;return i}onAuthRevoked_(e,n){Ae("Auth token revoked: "+e+"/"+n),this.authToken_=null,this.forceTokenRefresh_=!0,this.realtime_.close(),(e==="invalid_token"||e==="permission_denied")&&(this.invalidAuthTokenCount_++,this.invalidAuthTokenCount_>=em&&(this.reconnectDelay_=Zp,this.authTokenProvider_.notifyForInvalidToken()))}onAppCheckRevoked_(e,n){Ae("App check token revoked: "+e+"/"+n),this.appCheckToken_=null,this.forceTokenRefresh_=!0,(e==="invalid_token"||e==="permission_denied")&&(this.invalidAppCheckTokenCount_++,this.invalidAppCheckTokenCount_>=em&&this.appCheckTokenProvider_.notifyForInvalidToken())}onSecurityDebugPacket_(e){this.securityDebugCallback_?this.securityDebugCallback_(e):"msg"in e&&console.log("FIREBASE: "+e.msg.replace(`
`,`
FIREBASE: `))}restoreState_(){this.tryAuth(),this.tryAppCheck();for(const e of this.listens.values())for(const n of e.values())this.sendListen_(n);for(let e=0;e<this.outstandingPuts_.length;e++)this.outstandingPuts_[e]&&this.sendPut_(e);for(;this.onDisconnectRequestQueue_.length;){const e=this.onDisconnectRequestQueue_.shift();this.sendOnDisconnect_(e.action,e.pathString,e.data,e.onComplete)}for(let e=0;e<this.outstandingGets_.length;e++)this.outstandingGets_[e]&&this.sendGet_(e)}sendConnectStats_(){const e={};let n="js";e["sdk."+n+"."+Qv.replace(/\./g,"-")]=1,qd()?e["framework.cordova"]=1:lv()&&(e["framework.reactnative"]=1),this.reportStats(e)}shouldReconnect_(){const e=Ua.getInstance().currentlyOnline();return Cu(this.interruptReasons_)&&e}}on.nextPersistentConnectionId_=0;on.nextConnectionId_=0;/**
 * @license
 * Copyright 2017 Google LLC
 *
 * Licensed under the Apache License, Version 2.0 (the "License");
 * you may not use this file except in compliance with the License.
 * You may obtain a copy of the License at
 *
 *   http://www.apache.org/licenses/LICENSE-2.0
 *
 * Unless required by applicable law or agreed to in writing, software
 * distributed under the License is distributed on an "AS IS" BASIS,
 * WITHOUT WARRANTIES OR CONDITIONS OF ANY KIND, either express or implied.
 * See the License for the specific language governing permissions and
 * limitations under the License.
 */class H{constructor(e,n){this.name=e,this.node=n}static Wrap(e,n){return new H(e,n)}}/**
 * @license
 * Copyright 2017 Google LLC
 *
 * Licensed under the Apache License, Version 2.0 (the "License");
 * you may not use this file except in compliance with the License.
 * You may obtain a copy of the License at
 *
 *   http://www.apache.org/licenses/LICENSE-2.0
 *
 * Unless required by applicable law or agreed to in writing, software
 * distributed under the License is distributed on an "AS IS" BASIS,
 * WITHOUT WARRANTIES OR CONDITIONS OF ANY KIND, either express or implied.
 * See the License for the specific language governing permissions and
 * limitations under the License.
 */class El{getCompare(){return this.compare.bind(this)}indexedValueChanged(e,n){const r=new H(gi,e),i=new H(gi,n);return this.compare(r,i)!==0}minPost(){return H.MIN}}/**
 * @license
 * Copyright 2017 Google LLC
 *
 * Licensed under the Apache License, Version 2.0 (the "License");
 * you may not use this file except in compliance with the License.
 * You may obtain a copy of the License at
 *
 *   http://www.apache.org/licenses/LICENSE-2.0
 *
 * Unless required by applicable law or agreed to in writing, software
 * distributed under the License is distributed on an "AS IS" BASIS,
 * WITHOUT WARRANTIES OR CONDITIONS OF ANY KIND, either express or implied.
 * See the License for the specific language governing permissions and
 * limitations under the License.
 */let Do;class S_ extends El{static get __EMPTY_NODE(){return Do}static set __EMPTY_NODE(e){Do=e}compare(e,n){return Pr(e.name,n.name)}isDefinedOn(e){throw Ci("KeyIndex.isDefinedOn not expected to be called.")}indexedValueChanged(e,n){return!1}minPost(){return H.MIN}maxPost(){return new H(wr,Do)}makePost(e,n){return T(typeof e=="string","KeyIndex indexValue must always be a string."),new H(e,Do)}toString(){return".key"}}const si=new S_;/**
 * @license
 * Copyright 2017 Google LLC
 *
 * Licensed under the Apache License, Version 2.0 (the "License");
 * you may not use this file except in compliance with the License.
 * You may obtain a copy of the License at
 *
 *   http://www.apache.org/licenses/LICENSE-2.0
 *
 * Unless required by applicable law or agreed to in writing, software
 * distributed under the License is distributed on an "AS IS" BASIS,
 * WITHOUT WARRANTIES OR CONDITIONS OF ANY KIND, either express or implied.
 * See the License for the specific language governing permissions and
 * limitations under the License.
 */class Mo{constructor(e,n,r,i,s=null){this.isReverse_=i,this.resultGenerator_=s,this.nodeStack_=[];let o=1;for(;!e.isEmpty();)if(e=e,o=n?r(e.key,n):1,i&&(o*=-1),o<0)this.isReverse_?e=e.left:e=e.right;else if(o===0){this.nodeStack_.push(e);break}else this.nodeStack_.push(e),this.isReverse_?e=e.right:e=e.left}getNext(){if(this.nodeStack_.length===0)return null;let e=this.nodeStack_.pop(),n;if(this.resultGenerator_?n=this.resultGenerator_(e.key,e.value):n={key:e.key,value:e.value},this.isReverse_)for(e=e.left;!e.isEmpty();)this.nodeStack_.push(e),e=e.right;else for(e=e.right;!e.isEmpty();)this.nodeStack_.push(e),e=e.left;return n}hasNext(){return this.nodeStack_.length>0}peek(){if(this.nodeStack_.length===0)return null;const e=this.nodeStack_[this.nodeStack_.length-1];return this.resultGenerator_?this.resultGenerator_(e.key,e.value):{key:e.key,value:e.value}}}class be{constructor(e,n,r,i,s){this.key=e,this.value=n,this.color=r??be.RED,this.left=i??tt.EMPTY_NODE,this.right=s??tt.EMPTY_NODE}copy(e,n,r,i,s){return new be(e??this.key,n??this.value,r??this.color,i??this.left,s??this.right)}count(){return this.left.count()+1+this.right.count()}isEmpty(){return!1}inorderTraversal(e){return this.left.inorderTraversal(e)||!!e(this.key,this.value)||this.right.inorderTraversal(e)}reverseTraversal(e){return this.right.reverseTraversal(e)||e(this.key,this.value)||this.left.reverseTraversal(e)}min_(){return this.left.isEmpty()?this:this.left.min_()}minKey(){return this.min_().key}maxKey(){return this.right.isEmpty()?this.key:this.right.maxKey()}insert(e,n,r){let i=this;const s=r(e,i.key);return s<0?i=i.copy(null,null,null,i.left.insert(e,n,r),null):s===0?i=i.copy(null,n,null,null,null):i=i.copy(null,null,null,null,i.right.insert(e,n,r)),i.fixUp_()}removeMin_(){if(this.left.isEmpty())return tt.EMPTY_NODE;let e=this;return!e.left.isRed_()&&!e.left.left.isRed_()&&(e=e.moveRedLeft_()),e=e.copy(null,null,null,e.left.removeMin_(),null),e.fixUp_()}remove(e,n){let r,i;if(r=this,n(e,r.key)<0)!r.left.isEmpty()&&!r.left.isRed_()&&!r.left.left.isRed_()&&(r=r.moveRedLeft_()),r=r.copy(null,null,null,r.left.remove(e,n),null);else{if(r.left.isRed_()&&(r=r.rotateRight_()),!r.right.isEmpty()&&!r.right.isRed_()&&!r.right.left.isRed_()&&(r=r.moveRedRight_()),n(e,r.key)===0){if(r.right.isEmpty())return tt.EMPTY_NODE;i=r.right.min_(),r=r.copy(i.key,i.value,null,null,r.right.removeMin_())}r=r.copy(null,null,null,null,r.right.remove(e,n))}return r.fixUp_()}isRed_(){return this.color}fixUp_(){let e=this;return e.right.isRed_()&&!e.left.isRed_()&&(e=e.rotateLeft_()),e.left.isRed_()&&e.left.left.isRed_()&&(e=e.rotateRight_()),e.left.isRed_()&&e.right.isRed_()&&(e=e.colorFlip_()),e}moveRedLeft_(){let e=this.colorFlip_();return e.right.left.isRed_()&&(e=e.copy(null,null,null,null,e.right.rotateRight_()),e=e.rotateLeft_(),e=e.colorFlip_()),e}moveRedRight_(){let e=this.colorFlip_();return e.left.left.isRed_()&&(e=e.rotateRight_(),e=e.colorFlip_()),e}rotateLeft_(){const e=this.copy(null,null,be.RED,null,this.right.left);return this.right.copy(null,null,this.color,e,null)}rotateRight_(){const e=this.copy(null,null,be.RED,this.left.right,null);return this.left.copy(null,null,this.color,null,e)}colorFlip_(){const e=this.left.copy(null,null,!this.left.color,null,null),n=this.right.copy(null,null,!this.right.color,null,null);return this.copy(null,null,!this.color,e,n)}checkMaxDepth_(){const e=this.check_();return Math.pow(2,e)<=this.count()+1}check_(){if(this.isRed_()&&this.left.isRed_())throw new Error("Red node has red child("+this.key+","+this.value+")");if(this.right.isRed_())throw new Error("Right child of ("+this.key+","+this.value+") is red");const e=this.left.check_();if(e!==this.right.check_())throw new Error("Black depths differ");return e+(this.isRed_()?0:1)}}be.RED=!0;be.BLACK=!1;class ET{copy(e,n,r,i,s){return this}insert(e,n,r){return new be(e,n,null)}remove(e,n){return this}count(){return 0}isEmpty(){return!0}inorderTraversal(e){return!1}reverseTraversal(e){return!1}minKey(){return null}maxKey(){return null}check_(){return 0}isRed_(){return!1}}class tt{constructor(e,n=tt.EMPTY_NODE){this.comparator_=e,this.root_=n}insert(e,n){return new tt(this.comparator_,this.root_.insert(e,n,this.comparator_).copy(null,null,be.BLACK,null,null))}remove(e){return new tt(this.comparator_,this.root_.remove(e,this.comparator_).copy(null,null,be.BLACK,null,null))}get(e){let n,r=this.root_;for(;!r.isEmpty();){if(n=this.comparator_(e,r.key),n===0)return r.value;n<0?r=r.left:n>0&&(r=r.right)}return null}getPredecessorKey(e){let n,r=this.root_,i=null;for(;!r.isEmpty();)if(n=this.comparator_(e,r.key),n===0){if(r.left.isEmpty())return i?i.key:null;for(r=r.left;!r.right.isEmpty();)r=r.right;return r.key}else n<0?r=r.left:n>0&&(i=r,r=r.right);throw new Error("Attempted to find predecessor key for a nonexistent key.  What gives?")}isEmpty(){return this.root_.isEmpty()}count(){return this.root_.count()}minKey(){return this.root_.minKey()}maxKey(){return this.root_.maxKey()}inorderTraversal(e){return this.root_.inorderTraversal(e)}reverseTraversal(e){return this.root_.reverseTraversal(e)}getIterator(e){return new Mo(this.root_,null,this.comparator_,!1,e)}getIteratorFrom(e,n){return new Mo(this.root_,e,this.comparator_,!1,n)}getReverseIteratorFrom(e,n){return new Mo(this.root_,e,this.comparator_,!0,n)}getReverseIterator(e){return new Mo(this.root_,null,this.comparator_,!0,e)}}tt.EMPTY_NODE=new ET;/**
 * @license
 * Copyright 2017 Google LLC
 *
 * Licensed under the Apache License, Version 2.0 (the "License");
 * you may not use this file except in compliance with the License.
 * You may obtain a copy of the License at
 *
 *   http://www.apache.org/licenses/LICENSE-2.0
 *
 * Unless required by applicable law or agreed to in writing, software
 * distributed under the License is distributed on an "AS IS" BASIS,
 * WITHOUT WARRANTIES OR CONDITIONS OF ANY KIND, either express or implied.
 * See the License for the specific language governing permissions and
 * limitations under the License.
 */function CT(t,e){return Pr(t.name,e.name)}function wh(t,e){return Pr(t,e)}/**
 * @license
 * Copyright 2017 Google LLC
 *
 * Licensed under the Apache License, Version 2.0 (the "License");
 * you may not use this file except in compliance with the License.
 * You may obtain a copy of the License at
 *
 *   http://www.apache.org/licenses/LICENSE-2.0
 *
 * Unless required by applicable law or agreed to in writing, software
 * distributed under the License is distributed on an "AS IS" BASIS,
 * WITHOUT WARRANTIES OR CONDITIONS OF ANY KIND, either express or implied.
 * See the License for the specific language governing permissions and
 * limitations under the License.
 */let ju;function IT(t){ju=t}const k_=function(t){return typeof t=="number"?"number:"+e_(t):"string:"+t},E_=function(t){if(t.isLeafNode()){const e=t.val();T(typeof e=="string"||typeof e=="number"||typeof e=="object"&&Kt(e,".sv"),"Priority must be a string or number.")}else T(t===ju||t.isEmpty(),"priority of unexpected type.");T(t===ju||t.getPriority().isEmpty(),"Priority nodes can't have a priority of their own.")};/**
 * @license
 * Copyright 2017 Google LLC
 *
 * Licensed under the Apache License, Version 2.0 (the "License");
 * you may not use this file except in compliance with the License.
 * You may obtain a copy of the License at
 *
 *   http://www.apache.org/licenses/LICENSE-2.0
 *
 * Unless required by applicable law or agreed to in writing, software
 * distributed under the License is distributed on an "AS IS" BASIS,
 * WITHOUT WARRANTIES OR CONDITIONS OF ANY KIND, either express or implied.
 * See the License for the specific language governing permissions and
 * limitations under the License.
 */let tm;class xe{constructor(e,n=xe.__childrenNodeConstructor.EMPTY_NODE){this.value_=e,this.priorityNode_=n,this.lazyHash_=null,T(this.value_!==void 0&&this.value_!==null,"LeafNode shouldn't be created with null/undefined value."),E_(this.priorityNode_)}static set __childrenNodeConstructor(e){tm=e}static get __childrenNodeConstructor(){return tm}isLeafNode(){return!0}getPriority(){return this.priorityNode_}updatePriority(e){return new xe(this.value_,e)}getImmediateChild(e){return e===".priority"?this.priorityNode_:xe.__childrenNodeConstructor.EMPTY_NODE}getChild(e){return G(e)?this:B(e)===".priority"?this.priorityNode_:xe.__childrenNodeConstructor.EMPTY_NODE}hasChild(){return!1}getPredecessorChildName(e,n){return null}updateImmediateChild(e,n){return e===".priority"?this.updatePriority(n):n.isEmpty()&&e!==".priority"?this:xe.__childrenNodeConstructor.EMPTY_NODE.updateImmediateChild(e,n).updatePriority(this.priorityNode_)}updateChild(e,n){const r=B(e);return r===null?n:n.isEmpty()&&r!==".priority"?this:(T(r!==".priority"||Kn(e)===1,".priority must be the last token in a path"),this.updateImmediateChild(r,xe.__childrenNodeConstructor.EMPTY_NODE.updateChild(ie(e),n)))}isEmpty(){return!1}numChildren(){return 0}forEachChild(e,n){return!1}val(e){return e&&!this.getPriority().isEmpty()?{".value":this.getValue(),".priority":this.getPriority().val()}:this.getValue()}hash(){if(this.lazyHash_===null){let e="";this.priorityNode_.isEmpty()||(e+="priority:"+k_(this.priorityNode_.val())+":");const n=typeof this.value_;e+=n+":",n==="number"?e+=e_(this.value_):e+=this.value_,this.lazyHash_=Jv(e)}return this.lazyHash_}getValue(){return this.value_}compareTo(e){return e===xe.__childrenNodeConstructor.EMPTY_NODE?1:e instanceof xe.__childrenNodeConstructor?-1:(T(e.isLeafNode(),"Unknown node type"),this.compareToLeafNode_(e))}compareToLeafNode_(e){const n=typeof e.value_,r=typeof this.value_,i=xe.VALUE_TYPE_ORDER.indexOf(n),s=xe.VALUE_TYPE_ORDER.indexOf(r);return T(i>=0,"Unknown leaf type: "+n),T(s>=0,"Unknown leaf type: "+r),i===s?r==="object"?0:this.value_<e.value_?-1:this.value_===e.value_?0:1:s-i}withIndex(){return this}isIndexed(){return!0}equals(e){if(e===this)return!0;if(e.isLeafNode()){const n=e;return this.value_===n.value_&&this.priorityNode_.equals(n.priorityNode_)}else return!1}}xe.VALUE_TYPE_ORDER=["object","boolean","number","string"];/**
 * @license
 * Copyright 2017 Google LLC
 *
 * Licensed under the Apache License, Version 2.0 (the "License");
 * you may not use this file except in compliance with the License.
 * You may obtain a copy of the License at
 *
 *   http://www.apache.org/licenses/LICENSE-2.0
 *
 * Unless required by applicable law or agreed to in writing, software
 * distributed under the License is distributed on an "AS IS" BASIS,
 * WITHOUT WARRANTIES OR CONDITIONS OF ANY KIND, either express or implied.
 * See the License for the specific language governing permissions and
 * limitations under the License.
 */let C_,I_;function TT(t){C_=t}function xT(t){I_=t}class NT extends El{compare(e,n){const r=e.node.getPriority(),i=n.node.getPriority(),s=r.compareTo(i);return s===0?Pr(e.name,n.name):s}isDefinedOn(e){return!e.getPriority().isEmpty()}indexedValueChanged(e,n){return!e.getPriority().equals(n.getPriority())}minPost(){return H.MIN}maxPost(){return new H(wr,new xe("[PRIORITY-POST]",I_))}makePost(e,n){const r=C_(e);return new H(n,new xe("[PRIORITY-POST]",r))}toString(){return".priority"}}const ge=new NT;/**
 * @license
 * Copyright 2017 Google LLC
 *
 * Licensed under the Apache License, Version 2.0 (the "License");
 * you may not use this file except in compliance with the License.
 * You may obtain a copy of the License at
 *
 *   http://www.apache.org/licenses/LICENSE-2.0
 *
 * Unless required by applicable law or agreed to in writing, software
 * distributed under the License is distributed on an "AS IS" BASIS,
 * WITHOUT WARRANTIES OR CONDITIONS OF ANY KIND, either express or implied.
 * See the License for the specific language governing permissions and
 * limitations under the License.
 */const bT=Math.log(2);class PT{constructor(e){const n=s=>parseInt(Math.log(s)/bT,10),r=s=>parseInt(Array(s+1).join("1"),2);this.count=n(e+1),this.current_=this.count-1;const i=r(this.count);this.bits_=e+1&i}nextBitIsOne(){const e=!(this.bits_&1<<this.current_);return this.current_--,e}}const za=function(t,e,n,r){t.sort(e);const i=function(l,u){const d=u-l;let h,f;if(d===0)return null;if(d===1)return h=t[l],f=n?n(h):h,new be(f,h.node,be.BLACK,null,null);{const y=parseInt(d/2,10)+l,_=i(l,y),v=i(y+1,u);return h=t[y],f=n?n(h):h,new be(f,h.node,be.BLACK,_,v)}},s=function(l){let u=null,d=null,h=t.length;const f=function(_,v){const k=h-_,m=h;h-=_;const p=i(k+1,m),g=t[k],S=n?n(g):g;y(new be(S,g.node,v,null,p))},y=function(_){u?(u.left=_,u=_):(d=_,u=_)};for(let _=0;_<l.count;++_){const v=l.nextBitIsOne(),k=Math.pow(2,l.count-(_+1));v?f(k,be.BLACK):(f(k,be.BLACK),f(k,be.RED))}return d},o=new PT(t.length),a=s(o);return new tt(r||e,a)};/**
 * @license
 * Copyright 2017 Google LLC
 *
 * Licensed under the Apache License, Version 2.0 (the "License");
 * you may not use this file except in compliance with the License.
 * You may obtain a copy of the License at
 *
 *   http://www.apache.org/licenses/LICENSE-2.0
 *
 * Unless required by applicable law or agreed to in writing, software
 * distributed under the License is distributed on an "AS IS" BASIS,
 * WITHOUT WARRANTIES OR CONDITIONS OF ANY KIND, either express or implied.
 * See the License for the specific language governing permissions and
 * limitations under the License.
 */let Ec;const Lr={};class nn{constructor(e,n){this.indexes_=e,this.indexSet_=n}static get Default(){return T(Lr&&ge,"ChildrenNode.ts has not been loaded"),Ec=Ec||new nn({".priority":Lr},{".priority":ge}),Ec}get(e){const n=mi(this.indexes_,e);if(!n)throw new Error("No index defined for "+e);return n instanceof tt?n:null}hasIndex(e){return Kt(this.indexSet_,e.toString())}addIndex(e,n){T(e!==si,"KeyIndex always exists and isn't meant to be added to the IndexMap.");const r=[];let i=!1;const s=n.getIterator(H.Wrap);let o=s.getNext();for(;o;)i=i||e.isDefinedOn(o.node),r.push(o),o=s.getNext();let a;i?a=za(r,e.getCompare()):a=Lr;const l=e.toString(),u=Object.assign({},this.indexSet_);u[l]=e;const d=Object.assign({},this.indexes_);return d[l]=a,new nn(d,u)}addToIndexes(e,n){const r=Ra(this.indexes_,(i,s)=>{const o=mi(this.indexSet_,s);if(T(o,"Missing index implementation for "+s),i===Lr)if(o.isDefinedOn(e.node)){const a=[],l=n.getIterator(H.Wrap);let u=l.getNext();for(;u;)u.name!==e.name&&a.push(u),u=l.getNext();return a.push(e),za(a,o.getCompare())}else return Lr;else{const a=n.get(e.name);let l=i;return a&&(l=l.remove(new H(e.name,a))),l.insert(e,e.node)}});return new nn(r,this.indexSet_)}removeFromIndexes(e,n){const r=Ra(this.indexes_,i=>{if(i===Lr)return i;{const s=n.get(e.name);return s?i.remove(new H(e.name,s)):i}});return new nn(r,this.indexSet_)}}/**
 * @license
 * Copyright 2017 Google LLC
 *
 * Licensed under the Apache License, Version 2.0 (the "License");
 * you may not use this file except in compliance with the License.
 * You may obtain a copy of the License at
 *
 *   http://www.apache.org/licenses/LICENSE-2.0
 *
 * Unless required by applicable law or agreed to in writing, software
 * distributed under the License is distributed on an "AS IS" BASIS,
 * WITHOUT WARRANTIES OR CONDITIONS OF ANY KIND, either express or implied.
 * See the License for the specific language governing permissions and
 * limitations under the License.
 */let Hi;class M{constructor(e,n,r){this.children_=e,this.priorityNode_=n,this.indexMap_=r,this.lazyHash_=null,this.priorityNode_&&E_(this.priorityNode_),this.children_.isEmpty()&&T(!this.priorityNode_||this.priorityNode_.isEmpty(),"An empty node cannot have a priority")}static get EMPTY_NODE(){return Hi||(Hi=new M(new tt(wh),null,nn.Default))}isLeafNode(){return!1}getPriority(){return this.priorityNode_||Hi}updatePriority(e){return this.children_.isEmpty()?this:new M(this.children_,e,this.indexMap_)}getImmediateChild(e){if(e===".priority")return this.getPriority();{const n=this.children_.get(e);return n===null?Hi:n}}getChild(e){const n=B(e);return n===null?this:this.getImmediateChild(n).getChild(ie(e))}hasChild(e){return this.children_.get(e)!==null}updateImmediateChild(e,n){if(T(n,"We should always be passing snapshot nodes"),e===".priority")return this.updatePriority(n);{const r=new H(e,n);let i,s;n.isEmpty()?(i=this.children_.remove(e),s=this.indexMap_.removeFromIndexes(r,this.children_)):(i=this.children_.insert(e,n),s=this.indexMap_.addToIndexes(r,this.children_));const o=i.isEmpty()?Hi:this.priorityNode_;return new M(i,o,s)}}updateChild(e,n){const r=B(e);if(r===null)return n;{T(B(e)!==".priority"||Kn(e)===1,".priority must be the last token in a path");const i=this.getImmediateChild(r).updateChild(ie(e),n);return this.updateImmediateChild(r,i)}}isEmpty(){return this.children_.isEmpty()}numChildren(){return this.children_.count()}val(e){if(this.isEmpty())return null;const n={};let r=0,i=0,s=!0;if(this.forEachChild(ge,(o,a)=>{n[o]=a.val(e),r++,s&&M.INTEGER_REGEXP_.test(o)?i=Math.max(i,Number(o)):s=!1}),!e&&s&&i<2*r){const o=[];for(const a in n)o[a]=n[a];return o}else return e&&!this.getPriority().isEmpty()&&(n[".priority"]=this.getPriority().val()),n}hash(){if(this.lazyHash_===null){let e="";this.getPriority().isEmpty()||(e+="priority:"+k_(this.getPriority().val())+":"),this.forEachChild(ge,(n,r)=>{const i=r.hash();i!==""&&(e+=":"+n+":"+i)}),this.lazyHash_=e===""?"":Jv(e)}return this.lazyHash_}getPredecessorChildName(e,n,r){const i=this.resolveIndex_(r);if(i){const s=i.getPredecessorKey(new H(e,n));return s?s.name:null}else return this.children_.getPredecessorKey(e)}getFirstChildName(e){const n=this.resolveIndex_(e);if(n){const r=n.minKey();return r&&r.name}else return this.children_.minKey()}getFirstChild(e){const n=this.getFirstChildName(e);return n?new H(n,this.children_.get(n)):null}getLastChildName(e){const n=this.resolveIndex_(e);if(n){const r=n.maxKey();return r&&r.name}else return this.children_.maxKey()}getLastChild(e){const n=this.getLastChildName(e);return n?new H(n,this.children_.get(n)):null}forEachChild(e,n){const r=this.resolveIndex_(e);return r?r.inorderTraversal(i=>n(i.name,i.node)):this.children_.inorderTraversal(n)}getIterator(e){return this.getIteratorFrom(e.minPost(),e)}getIteratorFrom(e,n){const r=this.resolveIndex_(n);if(r)return r.getIteratorFrom(e,i=>i);{const i=this.children_.getIteratorFrom(e.name,H.Wrap);let s=i.peek();for(;s!=null&&n.compare(s,e)<0;)i.getNext(),s=i.peek();return i}}getReverseIterator(e){return this.getReverseIteratorFrom(e.maxPost(),e)}getReverseIteratorFrom(e,n){const r=this.resolveIndex_(n);if(r)return r.getReverseIteratorFrom(e,i=>i);{const i=this.children_.getReverseIteratorFrom(e.name,H.Wrap);let s=i.peek();for(;s!=null&&n.compare(s,e)>0;)i.getNext(),s=i.peek();return i}}compareTo(e){return this.isEmpty()?e.isEmpty()?0:-1:e.isLeafNode()||e.isEmpty()?1:e===ao?-1:0}withIndex(e){if(e===si||this.indexMap_.hasIndex(e))return this;{const n=this.indexMap_.addIndex(e,this.children_);return new M(this.children_,this.priorityNode_,n)}}isIndexed(e){return e===si||this.indexMap_.hasIndex(e)}equals(e){if(e===this)return!0;if(e.isLeafNode())return!1;{const n=e;if(this.getPriority().equals(n.getPriority()))if(this.children_.count()===n.children_.count()){const r=this.getIterator(ge),i=n.getIterator(ge);let s=r.getNext(),o=i.getNext();for(;s&&o;){if(s.name!==o.name||!s.node.equals(o.node))return!1;s=r.getNext(),o=i.getNext()}return s===null&&o===null}else return!1;else return!1}}resolveIndex_(e){return e===si?null:this.indexMap_.get(e.toString())}}M.INTEGER_REGEXP_=/^(0|[1-9]\d*)$/;class RT extends M{constructor(){super(new tt(wh),M.EMPTY_NODE,nn.Default)}compareTo(e){return e===this?0:1}equals(e){return e===this}getPriority(){return this}getImmediateChild(e){return M.EMPTY_NODE}isEmpty(){return!1}}const ao=new RT;Object.defineProperties(H,{MIN:{value:new H(gi,M.EMPTY_NODE)},MAX:{value:new H(wr,ao)}});S_.__EMPTY_NODE=M.EMPTY_NODE;xe.__childrenNodeConstructor=M;IT(ao);xT(ao);/**
 * @license
 * Copyright 2017 Google LLC
 *
 * Licensed under the Apache License, Version 2.0 (the "License");
 * you may not use this file except in compliance with the License.
 * You may obtain a copy of the License at
 *
 *   http://www.apache.org/licenses/LICENSE-2.0
 *
 * Unless required by applicable law or agreed to in writing, software
 * distributed under the License is distributed on an "AS IS" BASIS,
 * WITHOUT WARRANTIES OR CONDITIONS OF ANY KIND, either express or implied.
 * See the License for the specific language governing permissions and
 * limitations under the License.
 */const AT=!0;function Ce(t,e=null){if(t===null)return M.EMPTY_NODE;if(typeof t=="object"&&".priority"in t&&(e=t[".priority"]),T(e===null||typeof e=="string"||typeof e=="number"||typeof e=="object"&&".sv"in e,"Invalid priority type found: "+typeof e),typeof t=="object"&&".value"in t&&t[".value"]!==null&&(t=t[".value"]),typeof t!="object"||".sv"in t){const n=t;return new xe(n,Ce(e))}if(!(t instanceof Array)&&AT){const n=[];let r=!1;if(Me(t,(o,a)=>{if(o.substring(0,1)!=="."){const l=Ce(a);l.isEmpty()||(r=r||!l.getPriority().isEmpty(),n.push(new H(o,l)))}}),n.length===0)return M.EMPTY_NODE;const s=za(n,CT,o=>o.name,wh);if(r){const o=za(n,ge.getCompare());return new M(s,Ce(e),new nn({".priority":o},{".priority":ge}))}else return new M(s,Ce(e),nn.Default)}else{let n=M.EMPTY_NODE;return Me(t,(r,i)=>{if(Kt(t,r)&&r.substring(0,1)!=="."){const s=Ce(i);(s.isLeafNode()||!s.isEmpty())&&(n=n.updateImmediateChild(r,s))}}),n.updatePriority(Ce(e))}}TT(Ce);/**
 * @license
 * Copyright 2017 Google LLC
 *
 * Licensed under the Apache License, Version 2.0 (the "License");
 * you may not use this file except in compliance with the License.
 * You may obtain a copy of the License at
 *
 *   http://www.apache.org/licenses/LICENSE-2.0
 *
 * Unless required by applicable law or agreed to in writing, software
 * distributed under the License is distributed on an "AS IS" BASIS,
 * WITHOUT WARRANTIES OR CONDITIONS OF ANY KIND, either express or implied.
 * See the License for the specific language governing permissions and
 * limitations under the License.
 */class LT extends El{constructor(e){super(),this.indexPath_=e,T(!G(e)&&B(e)!==".priority","Can't create PathIndex with empty path or .priority key")}extractChild(e){return e.getChild(this.indexPath_)}isDefinedOn(e){return!e.getChild(this.indexPath_).isEmpty()}compare(e,n){const r=this.extractChild(e.node),i=this.extractChild(n.node),s=r.compareTo(i);return s===0?Pr(e.name,n.name):s}makePost(e,n){const r=Ce(e),i=M.EMPTY_NODE.updateChild(this.indexPath_,r);return new H(n,i)}maxPost(){const e=M.EMPTY_NODE.updateChild(this.indexPath_,ao);return new H(wr,e)}toString(){return Ws(this.indexPath_,0).join("/")}}/**
 * @license
 * Copyright 2017 Google LLC
 *
 * Licensed under the Apache License, Version 2.0 (the "License");
 * you may not use this file except in compliance with the License.
 * You may obtain a copy of the License at
 *
 *   http://www.apache.org/licenses/LICENSE-2.0
 *
 * Unless required by applicable law or agreed to in writing, software
 * distributed under the License is distributed on an "AS IS" BASIS,
 * WITHOUT WARRANTIES OR CONDITIONS OF ANY KIND, either express or implied.
 * See the License for the specific language governing permissions and
 * limitations under the License.
 */class OT extends El{compare(e,n){const r=e.node.compareTo(n.node);return r===0?Pr(e.name,n.name):r}isDefinedOn(e){return!0}indexedValueChanged(e,n){return!e.equals(n)}minPost(){return H.MIN}maxPost(){return H.MAX}makePost(e,n){const r=Ce(e);return new H(n,r)}toString(){return".value"}}const DT=new OT;/**
 * @license
 * Copyright 2017 Google LLC
 *
 * Licensed under the Apache License, Version 2.0 (the "License");
 * you may not use this file except in compliance with the License.
 * You may obtain a copy of the License at
 *
 *   http://www.apache.org/licenses/LICENSE-2.0
 *
 * Unless required by applicable law or agreed to in writing, software
 * distributed under the License is distributed on an "AS IS" BASIS,
 * WITHOUT WARRANTIES OR CONDITIONS OF ANY KIND, either express or implied.
 * See the License for the specific language governing permissions and
 * limitations under the License.
 */function T_(t){return{type:"value",snapshotNode:t}}function yi(t,e){return{type:"child_added",snapshotNode:e,childName:t}}function Vs(t,e){return{type:"child_removed",snapshotNode:e,childName:t}}function Bs(t,e,n){return{type:"child_changed",snapshotNode:e,childName:t,oldSnap:n}}function MT(t,e){return{type:"child_moved",snapshotNode:e,childName:t}}/**
 * @license
 * Copyright 2017 Google LLC
 *
 * Licensed under the Apache License, Version 2.0 (the "License");
 * you may not use this file except in compliance with the License.
 * You may obtain a copy of the License at
 *
 *   http://www.apache.org/licenses/LICENSE-2.0
 *
 * Unless required by applicable law or agreed to in writing, software
 * distributed under the License is distributed on an "AS IS" BASIS,
 * WITHOUT WARRANTIES OR CONDITIONS OF ANY KIND, either express or implied.
 * See the License for the specific language governing permissions and
 * limitations under the License.
 */class Sh{constructor(e){this.index_=e}updateChild(e,n,r,i,s,o){T(e.isIndexed(this.index_),"A node must be indexed if only a child is updated");const a=e.getImmediateChild(n);return a.getChild(i).equals(r.getChild(i))&&a.isEmpty()===r.isEmpty()||(o!=null&&(r.isEmpty()?e.hasChild(n)?o.trackChildChange(Vs(n,a)):T(e.isLeafNode(),"A child remove without an old child only makes sense on a leaf node"):a.isEmpty()?o.trackChildChange(yi(n,r)):o.trackChildChange(Bs(n,r,a))),e.isLeafNode()&&r.isEmpty())?e:e.updateImmediateChild(n,r).withIndex(this.index_)}updateFullNode(e,n,r){return r!=null&&(e.isLeafNode()||e.forEachChild(ge,(i,s)=>{n.hasChild(i)||r.trackChildChange(Vs(i,s))}),n.isLeafNode()||n.forEachChild(ge,(i,s)=>{if(e.hasChild(i)){const o=e.getImmediateChild(i);o.equals(s)||r.trackChildChange(Bs(i,s,o))}else r.trackChildChange(yi(i,s))})),n.withIndex(this.index_)}updatePriority(e,n){return e.isEmpty()?M.EMPTY_NODE:e.updatePriority(n)}filtersNodes(){return!1}getIndexedFilter(){return this}getIndex(){return this.index_}}/**
 * @license
 * Copyright 2017 Google LLC
 *
 * Licensed under the Apache License, Version 2.0 (the "License");
 * you may not use this file except in compliance with the License.
 * You may obtain a copy of the License at
 *
 *   http://www.apache.org/licenses/LICENSE-2.0
 *
 * Unless required by applicable law or agreed to in writing, software
 * distributed under the License is distributed on an "AS IS" BASIS,
 * WITHOUT WARRANTIES OR CONDITIONS OF ANY KIND, either express or implied.
 * See the License for the specific language governing permissions and
 * limitations under the License.
 */class Hs{constructor(e){this.indexedFilter_=new Sh(e.getIndex()),this.index_=e.getIndex(),this.startPost_=Hs.getStartPost_(e),this.endPost_=Hs.getEndPost_(e),this.startIsInclusive_=!e.startAfterSet_,this.endIsInclusive_=!e.endBeforeSet_}getStartPost(){return this.startPost_}getEndPost(){return this.endPost_}matches(e){const n=this.startIsInclusive_?this.index_.compare(this.getStartPost(),e)<=0:this.index_.compare(this.getStartPost(),e)<0,r=this.endIsInclusive_?this.index_.compare(e,this.getEndPost())<=0:this.index_.compare(e,this.getEndPost())<0;return n&&r}updateChild(e,n,r,i,s,o){return this.matches(new H(n,r))||(r=M.EMPTY_NODE),this.indexedFilter_.updateChild(e,n,r,i,s,o)}updateFullNode(e,n,r){n.isLeafNode()&&(n=M.EMPTY_NODE);let i=n.withIndex(this.index_);i=i.updatePriority(M.EMPTY_NODE);const s=this;return n.forEachChild(ge,(o,a)=>{s.matches(new H(o,a))||(i=i.updateImmediateChild(o,M.EMPTY_NODE))}),this.indexedFilter_.updateFullNode(e,i,r)}updatePriority(e,n){return e}filtersNodes(){return!0}getIndexedFilter(){return this.indexedFilter_}getIndex(){return this.index_}static getStartPost_(e){if(e.hasStart()){const n=e.getIndexStartName();return e.getIndex().makePost(e.getIndexStartValue(),n)}else return e.getIndex().minPost()}static getEndPost_(e){if(e.hasEnd()){const n=e.getIndexEndName();return e.getIndex().makePost(e.getIndexEndValue(),n)}else return e.getIndex().maxPost()}}/**
 * @license
 * Copyright 2017 Google LLC
 *
 * Licensed under the Apache License, Version 2.0 (the "License");
 * you may not use this file except in compliance with the License.
 * You may obtain a copy of the License at
 *
 *   http://www.apache.org/licenses/LICENSE-2.0
 *
 * Unless required by applicable law or agreed to in writing, software
 * distributed under the License is distributed on an "AS IS" BASIS,
 * WITHOUT WARRANTIES OR CONDITIONS OF ANY KIND, either express or implied.
 * See the License for the specific language governing permissions and
 * limitations under the License.
 */class jT{constructor(e){this.withinDirectionalStart=n=>this.reverse_?this.withinEndPost(n):this.withinStartPost(n),this.withinDirectionalEnd=n=>this.reverse_?this.withinStartPost(n):this.withinEndPost(n),this.withinStartPost=n=>{const r=this.index_.compare(this.rangedFilter_.getStartPost(),n);return this.startIsInclusive_?r<=0:r<0},this.withinEndPost=n=>{const r=this.index_.compare(n,this.rangedFilter_.getEndPost());return this.endIsInclusive_?r<=0:r<0},this.rangedFilter_=new Hs(e),this.index_=e.getIndex(),this.limit_=e.getLimit(),this.reverse_=!e.isViewFromLeft(),this.startIsInclusive_=!e.startAfterSet_,this.endIsInclusive_=!e.endBeforeSet_}updateChild(e,n,r,i,s,o){return this.rangedFilter_.matches(new H(n,r))||(r=M.EMPTY_NODE),e.getImmediateChild(n).equals(r)?e:e.numChildren()<this.limit_?this.rangedFilter_.getIndexedFilter().updateChild(e,n,r,i,s,o):this.fullLimitUpdateChild_(e,n,r,s,o)}updateFullNode(e,n,r){let i;if(n.isLeafNode()||n.isEmpty())i=M.EMPTY_NODE.withIndex(this.index_);else if(this.limit_*2<n.numChildren()&&n.isIndexed(this.index_)){i=M.EMPTY_NODE.withIndex(this.index_);let s;this.reverse_?s=n.getReverseIteratorFrom(this.rangedFilter_.getEndPost(),this.index_):s=n.getIteratorFrom(this.rangedFilter_.getStartPost(),this.index_);let o=0;for(;s.hasNext()&&o<this.limit_;){const a=s.getNext();if(this.withinDirectionalStart(a))if(this.withinDirectionalEnd(a))i=i.updateImmediateChild(a.name,a.node),o++;else break;else continue}}else{i=n.withIndex(this.index_),i=i.updatePriority(M.EMPTY_NODE);let s;this.reverse_?s=i.getReverseIterator(this.index_):s=i.getIterator(this.index_);let o=0;for(;s.hasNext();){const a=s.getNext();o<this.limit_&&this.withinDirectionalStart(a)&&this.withinDirectionalEnd(a)?o++:i=i.updateImmediateChild(a.name,M.EMPTY_NODE)}}return this.rangedFilter_.getIndexedFilter().updateFullNode(e,i,r)}updatePriority(e,n){return e}filtersNodes(){return!0}getIndexedFilter(){return this.rangedFilter_.getIndexedFilter()}getIndex(){return this.index_}fullLimitUpdateChild_(e,n,r,i,s){let o;if(this.reverse_){const h=this.index_.getCompare();o=(f,y)=>h(y,f)}else o=this.index_.getCompare();const a=e;T(a.numChildren()===this.limit_,"");const l=new H(n,r),u=this.reverse_?a.getFirstChild(this.index_):a.getLastChild(this.index_),d=this.rangedFilter_.matches(l);if(a.hasChild(n)){const h=a.getImmediateChild(n);let f=i.getChildAfterChild(this.index_,u,this.reverse_);for(;f!=null&&(f.name===n||a.hasChild(f.name));)f=i.getChildAfterChild(this.index_,f,this.reverse_);const y=f==null?1:o(f,l);if(d&&!r.isEmpty()&&y>=0)return s!=null&&s.trackChildChange(Bs(n,r,h)),a.updateImmediateChild(n,r);{s!=null&&s.trackChildChange(Vs(n,h));const v=a.updateImmediateChild(n,M.EMPTY_NODE);return f!=null&&this.rangedFilter_.matches(f)?(s!=null&&s.trackChildChange(yi(f.name,f.node)),v.updateImmediateChild(f.name,f.node)):v}}else return r.isEmpty()?e:d&&o(u,l)>=0?(s!=null&&(s.trackChildChange(Vs(u.name,u.node)),s.trackChildChange(yi(n,r))),a.updateImmediateChild(n,r).updateImmediateChild(u.name,M.EMPTY_NODE)):e}}/**
 * @license
 * Copyright 2017 Google LLC
 *
 * Licensed under the Apache License, Version 2.0 (the "License");
 * you may not use this file except in compliance with the License.
 * You may obtain a copy of the License at
 *
 *   http://www.apache.org/licenses/LICENSE-2.0
 *
 * Unless required by applicable law or agreed to in writing, software
 * distributed under the License is distributed on an "AS IS" BASIS,
 * WITHOUT WARRANTIES OR CONDITIONS OF ANY KIND, either express or implied.
 * See the License for the specific language governing permissions and
 * limitations under the License.
 */class kh{constructor(){this.limitSet_=!1,this.startSet_=!1,this.startNameSet_=!1,this.startAfterSet_=!1,this.endSet_=!1,this.endNameSet_=!1,this.endBeforeSet_=!1,this.limit_=0,this.viewFrom_="",this.indexStartValue_=null,this.indexStartName_="",this.indexEndValue_=null,this.indexEndName_="",this.index_=ge}hasStart(){return this.startSet_}isViewFromLeft(){return this.viewFrom_===""?this.startSet_:this.viewFrom_==="l"}getIndexStartValue(){return T(this.startSet_,"Only valid if start has been set"),this.indexStartValue_}getIndexStartName(){return T(this.startSet_,"Only valid if start has been set"),this.startNameSet_?this.indexStartName_:gi}hasEnd(){return this.endSet_}getIndexEndValue(){return T(this.endSet_,"Only valid if end has been set"),this.indexEndValue_}getIndexEndName(){return T(this.endSet_,"Only valid if end has been set"),this.endNameSet_?this.indexEndName_:wr}hasLimit(){return this.limitSet_}hasAnchoredLimit(){return this.limitSet_&&this.viewFrom_!==""}getLimit(){return T(this.limitSet_,"Only valid if limit has been set"),this.limit_}getIndex(){return this.index_}loadsAllData(){return!(this.startSet_||this.endSet_||this.limitSet_)}isDefault(){return this.loadsAllData()&&this.index_===ge}copy(){const e=new kh;return e.limitSet_=this.limitSet_,e.limit_=this.limit_,e.startSet_=this.startSet_,e.startAfterSet_=this.startAfterSet_,e.indexStartValue_=this.indexStartValue_,e.startNameSet_=this.startNameSet_,e.indexStartName_=this.indexStartName_,e.endSet_=this.endSet_,e.endBeforeSet_=this.endBeforeSet_,e.indexEndValue_=this.indexEndValue_,e.endNameSet_=this.endNameSet_,e.indexEndName_=this.indexEndName_,e.index_=this.index_,e.viewFrom_=this.viewFrom_,e}}function FT(t){return t.loadsAllData()?new Sh(t.getIndex()):t.hasLimit()?new jT(t):new Hs(t)}function nm(t){const e={};if(t.isDefault())return e;let n;if(t.index_===ge?n="$priority":t.index_===DT?n="$value":t.index_===si?n="$key":(T(t.index_ instanceof LT,"Unrecognized index type!"),n=t.index_.toString()),e.orderBy=Ie(n),t.startSet_){const r=t.startAfterSet_?"startAfter":"startAt";e[r]=Ie(t.indexStartValue_),t.startNameSet_&&(e[r]+=","+Ie(t.indexStartName_))}if(t.endSet_){const r=t.endBeforeSet_?"endBefore":"endAt";e[r]=Ie(t.indexEndValue_),t.endNameSet_&&(e[r]+=","+Ie(t.indexEndName_))}return t.limitSet_&&(t.isViewFromLeft()?e.limitToFirst=t.limit_:e.limitToLast=t.limit_),e}function rm(t){const e={};if(t.startSet_&&(e.sp=t.indexStartValue_,t.startNameSet_&&(e.sn=t.indexStartName_),e.sin=!t.startAfterSet_),t.endSet_&&(e.ep=t.indexEndValue_,t.endNameSet_&&(e.en=t.indexEndName_),e.ein=!t.endBeforeSet_),t.limitSet_){e.l=t.limit_;let n=t.viewFrom_;n===""&&(t.isViewFromLeft()?n="l":n="r"),e.vf=n}return t.index_!==ge&&(e.i=t.index_.toString()),e}/**
 * @license
 * Copyright 2017 Google LLC
 *
 * Licensed under the Apache License, Version 2.0 (the "License");
 * you may not use this file except in compliance with the License.
 * You may obtain a copy of the License at
 *
 *   http://www.apache.org/licenses/LICENSE-2.0
 *
 * Unless required by applicable law or agreed to in writing, software
 * distributed under the License is distributed on an "AS IS" BASIS,
 * WITHOUT WARRANTIES OR CONDITIONS OF ANY KIND, either express or implied.
 * See the License for the specific language governing permissions and
 * limitations under the License.
 */class Wa extends y_{constructor(e,n,r,i){super(),this.repoInfo_=e,this.onDataUpdate_=n,this.authTokenProvider_=r,this.appCheckTokenProvider_=i,this.log_=oo("p:rest:"),this.listens_={}}reportStats(e){throw new Error("Method not implemented.")}static getListenId_(e,n){return n!==void 0?"tag$"+n:(T(e._queryParams.isDefault(),"should have a tag if it's not a default query."),e._path.toString())}listen(e,n,r,i){const s=e._path.toString();this.log_("Listen called for "+s+" "+e._queryIdentifier);const o=Wa.getListenId_(e,r),a={};this.listens_[o]=a;const l=nm(e._queryParams);this.restRequest_(s+".json",l,(u,d)=>{let h=d;if(u===404&&(h=null,u=null),u===null&&this.onDataUpdate_(s,h,!1,r),mi(this.listens_,o)===a){let f;u?u===401?f="permission_denied":f="rest_error:"+u:f="ok",i(f,null)}})}unlisten(e,n){const r=Wa.getListenId_(e,n);delete this.listens_[r]}get(e){const n=nm(e._queryParams),r=e._path.toString(),i=new eo;return this.restRequest_(r+".json",n,(s,o)=>{let a=o;s===404&&(a=null,s=null),s===null?(this.onDataUpdate_(r,a,!1,null),i.resolve(a)):i.reject(new Error(a))}),i.promise}refreshAuthToken(e){}restRequest_(e,n={},r){return n.format="export",Promise.all([this.authTokenProvider_.getToken(!1),this.appCheckTokenProvider_.getToken(!1)]).then(([i,s])=>{i&&i.accessToken&&(n.auth=i.accessToken),s&&s.token&&(n.ac=s.token);const o=(this.repoInfo_.secure?"https://":"http://")+this.repoInfo_.host+e+"?ns="+this.repoInfo_.namespace+Ii(n);this.log_("Sending REST request for "+o);const a=new XMLHttpRequest;a.onreadystatechange=()=>{if(r&&a.readyState===4){this.log_("REST Response for "+o+" received. status:",a.status,"response:",a.responseText);let l=null;if(a.status>=200&&a.status<300){try{l=Ds(a.responseText)}catch{Ge("Failed to parse JSON response for "+o+": "+a.responseText)}r(null,l)}else a.status!==401&&a.status!==404&&Ge("Got unsuccessful REST response for "+o+" Status: "+a.status),r(a.status);r=null}},a.open("GET",o,!0),a.send()})}}/**
 * @license
 * Copyright 2017 Google LLC
 *
 * Licensed under the Apache License, Version 2.0 (the "License");
 * you may not use this file except in compliance with the License.
 * You may obtain a copy of the License at
 *
 *   http://www.apache.org/licenses/LICENSE-2.0
 *
 * Unless required by applicable law or agreed to in writing, software
 * distributed under the License is distributed on an "AS IS" BASIS,
 * WITHOUT WARRANTIES OR CONDITIONS OF ANY KIND, either express or implied.
 * See the License for the specific language governing permissions and
 * limitations under the License.
 */class UT{constructor(){this.rootNode_=M.EMPTY_NODE}getNode(e){return this.rootNode_.getChild(e)}updateSnapshot(e,n){this.rootNode_=this.rootNode_.updateChild(e,n)}}/**
 * @license
 * Copyright 2017 Google LLC
 *
 * Licensed under the Apache License, Version 2.0 (the "License");
 * you may not use this file except in compliance with the License.
 * You may obtain a copy of the License at
 *
 *   http://www.apache.org/licenses/LICENSE-2.0
 *
 * Unless required by applicable law or agreed to in writing, software
 * distributed under the License is distributed on an "AS IS" BASIS,
 * WITHOUT WARRANTIES OR CONDITIONS OF ANY KIND, either express or implied.
 * See the License for the specific language governing permissions and
 * limitations under the License.
 */function Va(){return{value:null,children:new Map}}function x_(t,e,n){if(G(e))t.value=n,t.children.clear();else if(t.value!==null)t.value=t.value.updateChild(e,n);else{const r=B(e);t.children.has(r)||t.children.set(r,Va());const i=t.children.get(r);e=ie(e),x_(i,e,n)}}function Fu(t,e,n){t.value!==null?n(e,t.value):zT(t,(r,i)=>{const s=new te(e.toString()+"/"+r);Fu(i,s,n)})}function zT(t,e){t.children.forEach((n,r)=>{e(r,n)})}/**
 * @license
 * Copyright 2017 Google LLC
 *
 * Licensed under the Apache License, Version 2.0 (the "License");
 * you may not use this file except in compliance with the License.
 * You may obtain a copy of the License at
 *
 *   http://www.apache.org/licenses/LICENSE-2.0
 *
 * Unless required by applicable law or agreed to in writing, software
 * distributed under the License is distributed on an "AS IS" BASIS,
 * WITHOUT WARRANTIES OR CONDITIONS OF ANY KIND, either express or implied.
 * See the License for the specific language governing permissions and
 * limitations under the License.
 */class WT{constructor(e){this.collection_=e,this.last_=null}get(){const e=this.collection_.get(),n=Object.assign({},e);return this.last_&&Me(this.last_,(r,i)=>{n[r]=n[r]-i}),this.last_=e,n}}/**
 * @license
 * Copyright 2017 Google LLC
 *
 * Licensed under the Apache License, Version 2.0 (the "License");
 * you may not use this file except in compliance with the License.
 * You may obtain a copy of the License at
 *
 *   http://www.apache.org/licenses/LICENSE-2.0
 *
 * Unless required by applicable law or agreed to in writing, software
 * distributed under the License is distributed on an "AS IS" BASIS,
 * WITHOUT WARRANTIES OR CONDITIONS OF ANY KIND, either express or implied.
 * See the License for the specific language governing permissions and
 * limitations under the License.
 */const im=10*1e3,VT=30*1e3,BT=5*60*1e3;class HT{constructor(e,n){this.server_=n,this.statsToReport_={},this.statsListener_=new WT(e);const r=im+(VT-im)*Math.random();cs(this.reportStats_.bind(this),Math.floor(r))}reportStats_(){const e=this.statsListener_.get(),n={};let r=!1;Me(e,(i,s)=>{s>0&&Kt(this.statsToReport_,i)&&(n[i]=s,r=!0)}),r&&this.server_.reportStats(n),cs(this.reportStats_.bind(this),Math.floor(Math.random()*2*BT))}}/**
 * @license
 * Copyright 2017 Google LLC
 *
 * Licensed under the Apache License, Version 2.0 (the "License");
 * you may not use this file except in compliance with the License.
 * You may obtain a copy of the License at
 *
 *   http://www.apache.org/licenses/LICENSE-2.0
 *
 * Unless required by applicable law or agreed to in writing, software
 * distributed under the License is distributed on an "AS IS" BASIS,
 * WITHOUT WARRANTIES OR CONDITIONS OF ANY KIND, either express or implied.
 * See the License for the specific language governing permissions and
 * limitations under the License.
 */var At;(function(t){t[t.OVERWRITE=0]="OVERWRITE",t[t.MERGE=1]="MERGE",t[t.ACK_USER_WRITE=2]="ACK_USER_WRITE",t[t.LISTEN_COMPLETE=3]="LISTEN_COMPLETE"})(At||(At={}));function Eh(){return{fromUser:!0,fromServer:!1,queryId:null,tagged:!1}}function Ch(){return{fromUser:!1,fromServer:!0,queryId:null,tagged:!1}}function Ih(t){return{fromUser:!1,fromServer:!0,queryId:t,tagged:!0}}/**
 * @license
 * Copyright 2017 Google LLC
 *
 * Licensed under the Apache License, Version 2.0 (the "License");
 * you may not use this file except in compliance with the License.
 * You may obtain a copy of the License at
 *
 *   http://www.apache.org/licenses/LICENSE-2.0
 *
 * Unless required by applicable law or agreed to in writing, software
 * distributed under the License is distributed on an "AS IS" BASIS,
 * WITHOUT WARRANTIES OR CONDITIONS OF ANY KIND, either express or implied.
 * See the License for the specific language governing permissions and
 * limitations under the License.
 */class Ba{constructor(e,n,r){this.path=e,this.affectedTree=n,this.revert=r,this.type=At.ACK_USER_WRITE,this.source=Eh()}operationForChild(e){if(G(this.path)){if(this.affectedTree.value!=null)return T(this.affectedTree.children.isEmpty(),"affectedTree should not have overlapping affected paths."),this;{const n=this.affectedTree.subtree(new te(e));return new Ba(J(),n,this.revert)}}else return T(B(this.path)===e,"operationForChild called for unrelated child."),new Ba(ie(this.path),this.affectedTree,this.revert)}}/**
 * @license
 * Copyright 2017 Google LLC
 *
 * Licensed under the Apache License, Version 2.0 (the "License");
 * you may not use this file except in compliance with the License.
 * You may obtain a copy of the License at
 *
 *   http://www.apache.org/licenses/LICENSE-2.0
 *
 * Unless required by applicable law or agreed to in writing, software
 * distributed under the License is distributed on an "AS IS" BASIS,
 * WITHOUT WARRANTIES OR CONDITIONS OF ANY KIND, either express or implied.
 * See the License for the specific language governing permissions and
 * limitations under the License.
 */class $s{constructor(e,n){this.source=e,this.path=n,this.type=At.LISTEN_COMPLETE}operationForChild(e){return G(this.path)?new $s(this.source,J()):new $s(this.source,ie(this.path))}}/**
 * @license
 * Copyright 2017 Google LLC
 *
 * Licensed under the Apache License, Version 2.0 (the "License");
 * you may not use this file except in compliance with the License.
 * You may obtain a copy of the License at
 *
 *   http://www.apache.org/licenses/LICENSE-2.0
 *
 * Unless required by applicable law or agreed to in writing, software
 * distributed under the License is distributed on an "AS IS" BASIS,
 * WITHOUT WARRANTIES OR CONDITIONS OF ANY KIND, either express or implied.
 * See the License for the specific language governing permissions and
 * limitations under the License.
 */class Sr{constructor(e,n,r){this.source=e,this.path=n,this.snap=r,this.type=At.OVERWRITE}operationForChild(e){return G(this.path)?new Sr(this.source,J(),this.snap.getImmediateChild(e)):new Sr(this.source,ie(this.path),this.snap)}}/**
 * @license
 * Copyright 2017 Google LLC
 *
 * Licensed under the Apache License, Version 2.0 (the "License");
 * you may not use this file except in compliance with the License.
 * You may obtain a copy of the License at
 *
 *   http://www.apache.org/licenses/LICENSE-2.0
 *
 * Unless required by applicable law or agreed to in writing, software
 * distributed under the License is distributed on an "AS IS" BASIS,
 * WITHOUT WARRANTIES OR CONDITIONS OF ANY KIND, either express or implied.
 * See the License for the specific language governing permissions and
 * limitations under the License.
 */class vi{constructor(e,n,r){this.source=e,this.path=n,this.children=r,this.type=At.MERGE}operationForChild(e){if(G(this.path)){const n=this.children.subtree(new te(e));return n.isEmpty()?null:n.value?new Sr(this.source,J(),n.value):new vi(this.source,J(),n)}else return T(B(this.path)===e,"Can't get a merge for a child not on the path of the operation"),new vi(this.source,ie(this.path),this.children)}toString(){return"Operation("+this.path+": "+this.source.toString()+" merge: "+this.children.toString()+")"}}/**
 * @license
 * Copyright 2017 Google LLC
 *
 * Licensed under the Apache License, Version 2.0 (the "License");
 * you may not use this file except in compliance with the License.
 * You may obtain a copy of the License at
 *
 *   http://www.apache.org/licenses/LICENSE-2.0
 *
 * Unless required by applicable law or agreed to in writing, software
 * distributed under the License is distributed on an "AS IS" BASIS,
 * WITHOUT WARRANTIES OR CONDITIONS OF ANY KIND, either express or implied.
 * See the License for the specific language governing permissions and
 * limitations under the License.
 */class qn{constructor(e,n,r){this.node_=e,this.fullyInitialized_=n,this.filtered_=r}isFullyInitialized(){return this.fullyInitialized_}isFiltered(){return this.filtered_}isCompleteForPath(e){if(G(e))return this.isFullyInitialized()&&!this.filtered_;const n=B(e);return this.isCompleteForChild(n)}isCompleteForChild(e){return this.isFullyInitialized()&&!this.filtered_||this.node_.hasChild(e)}getNode(){return this.node_}}/**
 * @license
 * Copyright 2017 Google LLC
 *
 * Licensed under the Apache License, Version 2.0 (the "License");
 * you may not use this file except in compliance with the License.
 * You may obtain a copy of the License at
 *
 *   http://www.apache.org/licenses/LICENSE-2.0
 *
 * Unless required by applicable law or agreed to in writing, software
 * distributed under the License is distributed on an "AS IS" BASIS,
 * WITHOUT WARRANTIES OR CONDITIONS OF ANY KIND, either express or implied.
 * See the License for the specific language governing permissions and
 * limitations under the License.
 */class $T{constructor(e){this.query_=e,this.index_=this.query_._queryParams.getIndex()}}function GT(t,e,n,r){const i=[],s=[];return e.forEach(o=>{o.type==="child_changed"&&t.index_.indexedValueChanged(o.oldSnap,o.snapshotNode)&&s.push(MT(o.childName,o.snapshotNode))}),$i(t,i,"child_removed",e,r,n),$i(t,i,"child_added",e,r,n),$i(t,i,"child_moved",s,r,n),$i(t,i,"child_changed",e,r,n),$i(t,i,"value",e,r,n),i}function $i(t,e,n,r,i,s){const o=r.filter(a=>a.type===n);o.sort((a,l)=>qT(t,a,l)),o.forEach(a=>{const l=KT(t,a,s);i.forEach(u=>{u.respondsTo(a.type)&&e.push(u.createEvent(l,t.query_))})})}function KT(t,e,n){return e.type==="value"||e.type==="child_removed"||(e.prevName=n.getPredecessorChildName(e.childName,e.snapshotNode,t.index_)),e}function qT(t,e,n){if(e.childName==null||n.childName==null)throw Ci("Should only compare child_ events.");const r=new H(e.childName,e.snapshotNode),i=new H(n.childName,n.snapshotNode);return t.index_.compare(r,i)}/**
 * @license
 * Copyright 2017 Google LLC
 *
 * Licensed under the Apache License, Version 2.0 (the "License");
 * you may not use this file except in compliance with the License.
 * You may obtain a copy of the License at
 *
 *   http://www.apache.org/licenses/LICENSE-2.0
 *
 * Unless required by applicable law or agreed to in writing, software
 * distributed under the License is distributed on an "AS IS" BASIS,
 * WITHOUT WARRANTIES OR CONDITIONS OF ANY KIND, either express or implied.
 * See the License for the specific language governing permissions and
 * limitations under the License.
 */function Cl(t,e){return{eventCache:t,serverCache:e}}function us(t,e,n,r){return Cl(new qn(e,n,r),t.serverCache)}function N_(t,e,n,r){return Cl(t.eventCache,new qn(e,n,r))}function Ha(t){return t.eventCache.isFullyInitialized()?t.eventCache.getNode():null}function kr(t){return t.serverCache.isFullyInitialized()?t.serverCache.getNode():null}/**
 * @license
 * Copyright 2017 Google LLC
 *
 * Licensed under the Apache License, Version 2.0 (the "License");
 * you may not use this file except in compliance with the License.
 * You may obtain a copy of the License at
 *
 *   http://www.apache.org/licenses/LICENSE-2.0
 *
 * Unless required by applicable law or agreed to in writing, software
 * distributed under the License is distributed on an "AS IS" BASIS,
 * WITHOUT WARRANTIES OR CONDITIONS OF ANY KIND, either express or implied.
 * See the License for the specific language governing permissions and
 * limitations under the License.
 */let Cc;const YT=()=>(Cc||(Cc=new tt(L1)),Cc);class re{constructor(e,n=YT()){this.value=e,this.children=n}static fromObject(e){let n=new re(null);return Me(e,(r,i)=>{n=n.set(new te(r),i)}),n}isEmpty(){return this.value===null&&this.children.isEmpty()}findRootMostMatchingPathAndValue(e,n){if(this.value!=null&&n(this.value))return{path:J(),value:this.value};if(G(e))return null;{const r=B(e),i=this.children.get(r);if(i!==null){const s=i.findRootMostMatchingPathAndValue(ie(e),n);return s!=null?{path:me(new te(r),s.path),value:s.value}:null}else return null}}findRootMostValueAndPath(e){return this.findRootMostMatchingPathAndValue(e,()=>!0)}subtree(e){if(G(e))return this;{const n=B(e),r=this.children.get(n);return r!==null?r.subtree(ie(e)):new re(null)}}set(e,n){if(G(e))return new re(n,this.children);{const r=B(e),s=(this.children.get(r)||new re(null)).set(ie(e),n),o=this.children.insert(r,s);return new re(this.value,o)}}remove(e){if(G(e))return this.children.isEmpty()?new re(null):new re(null,this.children);{const n=B(e),r=this.children.get(n);if(r){const i=r.remove(ie(e));let s;return i.isEmpty()?s=this.children.remove(n):s=this.children.insert(n,i),this.value===null&&s.isEmpty()?new re(null):new re(this.value,s)}else return this}}get(e){if(G(e))return this.value;{const n=B(e),r=this.children.get(n);return r?r.get(ie(e)):null}}setTree(e,n){if(G(e))return n;{const r=B(e),s=(this.children.get(r)||new re(null)).setTree(ie(e),n);let o;return s.isEmpty()?o=this.children.remove(r):o=this.children.insert(r,s),new re(this.value,o)}}fold(e){return this.fold_(J(),e)}fold_(e,n){const r={};return this.children.inorderTraversal((i,s)=>{r[i]=s.fold_(me(e,i),n)}),n(e,this.value,r)}findOnPath(e,n){return this.findOnPath_(e,J(),n)}findOnPath_(e,n,r){const i=this.value?r(n,this.value):!1;if(i)return i;if(G(e))return null;{const s=B(e),o=this.children.get(s);return o?o.findOnPath_(ie(e),me(n,s),r):null}}foreachOnPath(e,n){return this.foreachOnPath_(e,J(),n)}foreachOnPath_(e,n,r){if(G(e))return this;{this.value&&r(n,this.value);const i=B(e),s=this.children.get(i);return s?s.foreachOnPath_(ie(e),me(n,i),r):new re(null)}}foreach(e){this.foreach_(J(),e)}foreach_(e,n){this.children.inorderTraversal((r,i)=>{i.foreach_(me(e,r),n)}),this.value&&n(e,this.value)}foreachChild(e){this.children.inorderTraversal((n,r)=>{r.value&&e(n,r.value)})}}/**
 * @license
 * Copyright 2017 Google LLC
 *
 * Licensed under the Apache License, Version 2.0 (the "License");
 * you may not use this file except in compliance with the License.
 * You may obtain a copy of the License at
 *
 *   http://www.apache.org/licenses/LICENSE-2.0
 *
 * Unless required by applicable law or agreed to in writing, software
 * distributed under the License is distributed on an "AS IS" BASIS,
 * WITHOUT WARRANTIES OR CONDITIONS OF ANY KIND, either express or implied.
 * See the License for the specific language governing permissions and
 * limitations under the License.
 */class Mt{constructor(e){this.writeTree_=e}static empty(){return new Mt(new re(null))}}function ds(t,e,n){if(G(e))return new Mt(new re(n));{const r=t.writeTree_.findRootMostValueAndPath(e);if(r!=null){const i=r.path;let s=r.value;const o=He(i,e);return s=s.updateChild(o,n),new Mt(t.writeTree_.set(i,s))}else{const i=new re(n),s=t.writeTree_.setTree(e,i);return new Mt(s)}}}function Uu(t,e,n){let r=t;return Me(n,(i,s)=>{r=ds(r,me(e,i),s)}),r}function sm(t,e){if(G(e))return Mt.empty();{const n=t.writeTree_.setTree(e,new re(null));return new Mt(n)}}function zu(t,e){return Rr(t,e)!=null}function Rr(t,e){const n=t.writeTree_.findRootMostValueAndPath(e);return n!=null?t.writeTree_.get(n.path).getChild(He(n.path,e)):null}function om(t){const e=[],n=t.writeTree_.value;return n!=null?n.isLeafNode()||n.forEachChild(ge,(r,i)=>{e.push(new H(r,i))}):t.writeTree_.children.inorderTraversal((r,i)=>{i.value!=null&&e.push(new H(r,i.value))}),e}function Bn(t,e){if(G(e))return t;{const n=Rr(t,e);return n!=null?new Mt(new re(n)):new Mt(t.writeTree_.subtree(e))}}function Wu(t){return t.writeTree_.isEmpty()}function _i(t,e){return b_(J(),t.writeTree_,e)}function b_(t,e,n){if(e.value!=null)return n.updateChild(t,e.value);{let r=null;return e.children.inorderTraversal((i,s)=>{i===".priority"?(T(s.value!==null,"Priority writes must always be leaf nodes"),r=s.value):n=b_(me(t,i),s,n)}),!n.getChild(t).isEmpty()&&r!==null&&(n=n.updateChild(me(t,".priority"),r)),n}}/**
 * @license
 * Copyright 2017 Google LLC
 *
 * Licensed under the Apache License, Version 2.0 (the "License");
 * you may not use this file except in compliance with the License.
 * You may obtain a copy of the License at
 *
 *   http://www.apache.org/licenses/LICENSE-2.0
 *
 * Unless required by applicable law or agreed to in writing, software
 * distributed under the License is distributed on an "AS IS" BASIS,
 * WITHOUT WARRANTIES OR CONDITIONS OF ANY KIND, either express or implied.
 * See the License for the specific language governing permissions and
 * limitations under the License.
 */function Il(t,e){return L_(e,t)}function QT(t,e,n,r,i){T(r>t.lastWriteId,"Stacking an older write on top of newer ones"),i===void 0&&(i=!0),t.allWrites.push({path:e,snap:n,writeId:r,visible:i}),i&&(t.visibleWrites=ds(t.visibleWrites,e,n)),t.lastWriteId=r}function XT(t,e,n,r){T(r>t.lastWriteId,"Stacking an older merge on top of newer ones"),t.allWrites.push({path:e,children:n,writeId:r,visible:!0}),t.visibleWrites=Uu(t.visibleWrites,e,n),t.lastWriteId=r}function JT(t,e){for(let n=0;n<t.allWrites.length;n++){const r=t.allWrites[n];if(r.writeId===e)return r}return null}function ZT(t,e){const n=t.allWrites.findIndex(a=>a.writeId===e);T(n>=0,"removeWrite called with nonexistent writeId.");const r=t.allWrites[n];t.allWrites.splice(n,1);let i=r.visible,s=!1,o=t.allWrites.length-1;for(;i&&o>=0;){const a=t.allWrites[o];a.visible&&(o>=n&&ex(a,r.path)?i=!1:vt(r.path,a.path)&&(s=!0)),o--}if(i){if(s)return tx(t),!0;if(r.snap)t.visibleWrites=sm(t.visibleWrites,r.path);else{const a=r.children;Me(a,l=>{t.visibleWrites=sm(t.visibleWrites,me(r.path,l))})}return!0}else return!1}function ex(t,e){if(t.snap)return vt(t.path,e);for(const n in t.children)if(t.children.hasOwnProperty(n)&&vt(me(t.path,n),e))return!0;return!1}function tx(t){t.visibleWrites=P_(t.allWrites,nx,J()),t.allWrites.length>0?t.lastWriteId=t.allWrites[t.allWrites.length-1].writeId:t.lastWriteId=-1}function nx(t){return t.visible}function P_(t,e,n){let r=Mt.empty();for(let i=0;i<t.length;++i){const s=t[i];if(e(s)){const o=s.path;let a;if(s.snap)vt(n,o)?(a=He(n,o),r=ds(r,a,s.snap)):vt(o,n)&&(a=He(o,n),r=ds(r,J(),s.snap.getChild(a)));else if(s.children){if(vt(n,o))a=He(n,o),r=Uu(r,a,s.children);else if(vt(o,n))if(a=He(o,n),G(a))r=Uu(r,J(),s.children);else{const l=mi(s.children,B(a));if(l){const u=l.getChild(ie(a));r=ds(r,J(),u)}}}else throw Ci("WriteRecord should have .snap or .children")}}return r}function R_(t,e,n,r,i){if(!r&&!i){const s=Rr(t.visibleWrites,e);if(s!=null)return s;{const o=Bn(t.visibleWrites,e);if(Wu(o))return n;if(n==null&&!zu(o,J()))return null;{const a=n||M.EMPTY_NODE;return _i(o,a)}}}else{const s=Bn(t.visibleWrites,e);if(!i&&Wu(s))return n;if(!i&&n==null&&!zu(s,J()))return null;{const o=function(u){return(u.visible||i)&&(!r||!~r.indexOf(u.writeId))&&(vt(u.path,e)||vt(e,u.path))},a=P_(t.allWrites,o,e),l=n||M.EMPTY_NODE;return _i(a,l)}}}function rx(t,e,n){let r=M.EMPTY_NODE;const i=Rr(t.visibleWrites,e);if(i)return i.isLeafNode()||i.forEachChild(ge,(s,o)=>{r=r.updateImmediateChild(s,o)}),r;if(n){const s=Bn(t.visibleWrites,e);return n.forEachChild(ge,(o,a)=>{const l=_i(Bn(s,new te(o)),a);r=r.updateImmediateChild(o,l)}),om(s).forEach(o=>{r=r.updateImmediateChild(o.name,o.node)}),r}else{const s=Bn(t.visibleWrites,e);return om(s).forEach(o=>{r=r.updateImmediateChild(o.name,o.node)}),r}}function ix(t,e,n,r,i){T(r||i,"Either existingEventSnap or existingServerSnap must exist");const s=me(e,n);if(zu(t.visibleWrites,s))return null;{const o=Bn(t.visibleWrites,s);return Wu(o)?i.getChild(n):_i(o,i.getChild(n))}}function sx(t,e,n,r){const i=me(e,n),s=Rr(t.visibleWrites,i);if(s!=null)return s;if(r.isCompleteForChild(n)){const o=Bn(t.visibleWrites,i);return _i(o,r.getNode().getImmediateChild(n))}else return null}function ox(t,e){return Rr(t.visibleWrites,e)}function ax(t,e,n,r,i,s,o){let a;const l=Bn(t.visibleWrites,e),u=Rr(l,J());if(u!=null)a=u;else if(n!=null)a=_i(l,n);else return[];if(a=a.withIndex(o),!a.isEmpty()&&!a.isLeafNode()){const d=[],h=o.getCompare(),f=s?a.getReverseIteratorFrom(r,o):a.getIteratorFrom(r,o);let y=f.getNext();for(;y&&d.length<i;)h(y,r)!==0&&d.push(y),y=f.getNext();return d}else return[]}function lx(){return{visibleWrites:Mt.empty(),allWrites:[],lastWriteId:-1}}function $a(t,e,n,r){return R_(t.writeTree,t.treePath,e,n,r)}function Th(t,e){return rx(t.writeTree,t.treePath,e)}function am(t,e,n,r){return ix(t.writeTree,t.treePath,e,n,r)}function Ga(t,e){return ox(t.writeTree,me(t.treePath,e))}function cx(t,e,n,r,i,s){return ax(t.writeTree,t.treePath,e,n,r,i,s)}function xh(t,e,n){return sx(t.writeTree,t.treePath,e,n)}function A_(t,e){return L_(me(t.treePath,e),t.writeTree)}function L_(t,e){return{treePath:t,writeTree:e}}/**
 * @license
 * Copyright 2017 Google LLC
 *
 * Licensed under the Apache License, Version 2.0 (the "License");
 * you may not use this file except in compliance with the License.
 * You may obtain a copy of the License at
 *
 *   http://www.apache.org/licenses/LICENSE-2.0
 *
 * Unless required by applicable law or agreed to in writing, software
 * distributed under the License is distributed on an "AS IS" BASIS,
 * WITHOUT WARRANTIES OR CONDITIONS OF ANY KIND, either express or implied.
 * See the License for the specific language governing permissions and
 * limitations under the License.
 */class ux{constructor(){this.changeMap=new Map}trackChildChange(e){const n=e.type,r=e.childName;T(n==="child_added"||n==="child_changed"||n==="child_removed","Only child changes supported for tracking"),T(r!==".priority","Only non-priority child changes can be tracked.");const i=this.changeMap.get(r);if(i){const s=i.type;if(n==="child_added"&&s==="child_removed")this.changeMap.set(r,Bs(r,e.snapshotNode,i.snapshotNode));else if(n==="child_removed"&&s==="child_added")this.changeMap.delete(r);else if(n==="child_removed"&&s==="child_changed")this.changeMap.set(r,Vs(r,i.oldSnap));else if(n==="child_changed"&&s==="child_added")this.changeMap.set(r,yi(r,e.snapshotNode));else if(n==="child_changed"&&s==="child_changed")this.changeMap.set(r,Bs(r,e.snapshotNode,i.oldSnap));else throw Ci("Illegal combination of changes: "+e+" occurred after "+i)}else this.changeMap.set(r,e)}getChanges(){return Array.from(this.changeMap.values())}}/**
 * @license
 * Copyright 2017 Google LLC
 *
 * Licensed under the Apache License, Version 2.0 (the "License");
 * you may not use this file except in compliance with the License.
 * You may obtain a copy of the License at
 *
 *   http://www.apache.org/licenses/LICENSE-2.0
 *
 * Unless required by applicable law or agreed to in writing, software
 * distributed under the License is distributed on an "AS IS" BASIS,
 * WITHOUT WARRANTIES OR CONDITIONS OF ANY KIND, either express or implied.
 * See the License for the specific language governing permissions and
 * limitations under the License.
 */class dx{getCompleteChild(e){return null}getChildAfterChild(e,n,r){return null}}const O_=new dx;class Nh{constructor(e,n,r=null){this.writes_=e,this.viewCache_=n,this.optCompleteServerCache_=r}getCompleteChild(e){const n=this.viewCache_.eventCache;if(n.isCompleteForChild(e))return n.getNode().getImmediateChild(e);{const r=this.optCompleteServerCache_!=null?new qn(this.optCompleteServerCache_,!0,!1):this.viewCache_.serverCache;return xh(this.writes_,e,r)}}getChildAfterChild(e,n,r){const i=this.optCompleteServerCache_!=null?this.optCompleteServerCache_:kr(this.viewCache_),s=cx(this.writes_,i,n,1,r,e);return s.length===0?null:s[0]}}/**
 * @license
 * Copyright 2017 Google LLC
 *
 * Licensed under the Apache License, Version 2.0 (the "License");
 * you may not use this file except in compliance with the License.
 * You may obtain a copy of the License at
 *
 *   http://www.apache.org/licenses/LICENSE-2.0
 *
 * Unless required by applicable law or agreed to in writing, software
 * distributed under the License is distributed on an "AS IS" BASIS,
 * WITHOUT WARRANTIES OR CONDITIONS OF ANY KIND, either express or implied.
 * See the License for the specific language governing permissions and
 * limitations under the License.
 */function hx(t){return{filter:t}}function fx(t,e){T(e.eventCache.getNode().isIndexed(t.filter.getIndex()),"Event snap not indexed"),T(e.serverCache.getNode().isIndexed(t.filter.getIndex()),"Server snap not indexed")}function px(t,e,n,r,i){const s=new ux;let o,a;if(n.type===At.OVERWRITE){const u=n;u.source.fromUser?o=Vu(t,e,u.path,u.snap,r,i,s):(T(u.source.fromServer,"Unknown source."),a=u.source.tagged||e.serverCache.isFiltered()&&!G(u.path),o=Ka(t,e,u.path,u.snap,r,i,a,s))}else if(n.type===At.MERGE){const u=n;u.source.fromUser?o=gx(t,e,u.path,u.children,r,i,s):(T(u.source.fromServer,"Unknown source."),a=u.source.tagged||e.serverCache.isFiltered(),o=Bu(t,e,u.path,u.children,r,i,a,s))}else if(n.type===At.ACK_USER_WRITE){const u=n;u.revert?o=_x(t,e,u.path,r,i,s):o=yx(t,e,u.path,u.affectedTree,r,i,s)}else if(n.type===At.LISTEN_COMPLETE)o=vx(t,e,n.path,r,s);else throw Ci("Unknown operation type: "+n.type);const l=s.getChanges();return mx(e,o,l),{viewCache:o,changes:l}}function mx(t,e,n){const r=e.eventCache;if(r.isFullyInitialized()){const i=r.getNode().isLeafNode()||r.getNode().isEmpty(),s=Ha(t);(n.length>0||!t.eventCache.isFullyInitialized()||i&&!r.getNode().equals(s)||!r.getNode().getPriority().equals(s.getPriority()))&&n.push(T_(Ha(e)))}}function D_(t,e,n,r,i,s){const o=e.eventCache;if(Ga(r,n)!=null)return e;{let a,l;if(G(n))if(T(e.serverCache.isFullyInitialized(),"If change path is empty, we must have complete server data"),e.serverCache.isFiltered()){const u=kr(e),d=u instanceof M?u:M.EMPTY_NODE,h=Th(r,d);a=t.filter.updateFullNode(e.eventCache.getNode(),h,s)}else{const u=$a(r,kr(e));a=t.filter.updateFullNode(e.eventCache.getNode(),u,s)}else{const u=B(n);if(u===".priority"){T(Kn(n)===1,"Can't have a priority with additional path components");const d=o.getNode();l=e.serverCache.getNode();const h=am(r,n,d,l);h!=null?a=t.filter.updatePriority(d,h):a=o.getNode()}else{const d=ie(n);let h;if(o.isCompleteForChild(u)){l=e.serverCache.getNode();const f=am(r,n,o.getNode(),l);f!=null?h=o.getNode().getImmediateChild(u).updateChild(d,f):h=o.getNode().getImmediateChild(u)}else h=xh(r,u,e.serverCache);h!=null?a=t.filter.updateChild(o.getNode(),u,h,d,i,s):a=o.getNode()}}return us(e,a,o.isFullyInitialized()||G(n),t.filter.filtersNodes())}}function Ka(t,e,n,r,i,s,o,a){const l=e.serverCache;let u;const d=o?t.filter:t.filter.getIndexedFilter();if(G(n))u=d.updateFullNode(l.getNode(),r,null);else if(d.filtersNodes()&&!l.isFiltered()){const y=l.getNode().updateChild(n,r);u=d.updateFullNode(l.getNode(),y,null)}else{const y=B(n);if(!l.isCompleteForPath(n)&&Kn(n)>1)return e;const _=ie(n),k=l.getNode().getImmediateChild(y).updateChild(_,r);y===".priority"?u=d.updatePriority(l.getNode(),k):u=d.updateChild(l.getNode(),y,k,_,O_,null)}const h=N_(e,u,l.isFullyInitialized()||G(n),d.filtersNodes()),f=new Nh(i,h,s);return D_(t,h,n,i,f,a)}function Vu(t,e,n,r,i,s,o){const a=e.eventCache;let l,u;const d=new Nh(i,e,s);if(G(n))u=t.filter.updateFullNode(e.eventCache.getNode(),r,o),l=us(e,u,!0,t.filter.filtersNodes());else{const h=B(n);if(h===".priority")u=t.filter.updatePriority(e.eventCache.getNode(),r),l=us(e,u,a.isFullyInitialized(),a.isFiltered());else{const f=ie(n),y=a.getNode().getImmediateChild(h);let _;if(G(f))_=r;else{const v=d.getCompleteChild(h);v!=null?yh(f)===".priority"&&v.getChild(__(f)).isEmpty()?_=v:_=v.updateChild(f,r):_=M.EMPTY_NODE}if(y.equals(_))l=e;else{const v=t.filter.updateChild(a.getNode(),h,_,f,d,o);l=us(e,v,a.isFullyInitialized(),t.filter.filtersNodes())}}}return l}function lm(t,e){return t.eventCache.isCompleteForChild(e)}function gx(t,e,n,r,i,s,o){let a=e;return r.foreach((l,u)=>{const d=me(n,l);lm(e,B(d))&&(a=Vu(t,a,d,u,i,s,o))}),r.foreach((l,u)=>{const d=me(n,l);lm(e,B(d))||(a=Vu(t,a,d,u,i,s,o))}),a}function cm(t,e,n){return n.foreach((r,i)=>{e=e.updateChild(r,i)}),e}function Bu(t,e,n,r,i,s,o,a){if(e.serverCache.getNode().isEmpty()&&!e.serverCache.isFullyInitialized())return e;let l=e,u;G(n)?u=r:u=new re(null).setTree(n,r);const d=e.serverCache.getNode();return u.children.inorderTraversal((h,f)=>{if(d.hasChild(h)){const y=e.serverCache.getNode().getImmediateChild(h),_=cm(t,y,f);l=Ka(t,l,new te(h),_,i,s,o,a)}}),u.children.inorderTraversal((h,f)=>{const y=!e.serverCache.isCompleteForChild(h)&&f.value===null;if(!d.hasChild(h)&&!y){const _=e.serverCache.getNode().getImmediateChild(h),v=cm(t,_,f);l=Ka(t,l,new te(h),v,i,s,o,a)}}),l}function yx(t,e,n,r,i,s,o){if(Ga(i,n)!=null)return e;const a=e.serverCache.isFiltered(),l=e.serverCache;if(r.value!=null){if(G(n)&&l.isFullyInitialized()||l.isCompleteForPath(n))return Ka(t,e,n,l.getNode().getChild(n),i,s,a,o);if(G(n)){let u=new re(null);return l.getNode().forEachChild(si,(d,h)=>{u=u.set(new te(d),h)}),Bu(t,e,n,u,i,s,a,o)}else return e}else{let u=new re(null);return r.foreach((d,h)=>{const f=me(n,d);l.isCompleteForPath(f)&&(u=u.set(d,l.getNode().getChild(f)))}),Bu(t,e,n,u,i,s,a,o)}}function vx(t,e,n,r,i){const s=e.serverCache,o=N_(e,s.getNode(),s.isFullyInitialized()||G(n),s.isFiltered());return D_(t,o,n,r,O_,i)}function _x(t,e,n,r,i,s){let o;if(Ga(r,n)!=null)return e;{const a=new Nh(r,e,i),l=e.eventCache.getNode();let u;if(G(n)||B(n)===".priority"){let d;if(e.serverCache.isFullyInitialized())d=$a(r,kr(e));else{const h=e.serverCache.getNode();T(h instanceof M,"serverChildren would be complete if leaf node"),d=Th(r,h)}d=d,u=t.filter.updateFullNode(l,d,s)}else{const d=B(n);let h=xh(r,d,e.serverCache);h==null&&e.serverCache.isCompleteForChild(d)&&(h=l.getImmediateChild(d)),h!=null?u=t.filter.updateChild(l,d,h,ie(n),a,s):e.eventCache.getNode().hasChild(d)?u=t.filter.updateChild(l,d,M.EMPTY_NODE,ie(n),a,s):u=l,u.isEmpty()&&e.serverCache.isFullyInitialized()&&(o=$a(r,kr(e)),o.isLeafNode()&&(u=t.filter.updateFullNode(u,o,s)))}return o=e.serverCache.isFullyInitialized()||Ga(r,J())!=null,us(e,u,o,t.filter.filtersNodes())}}/**
 * @license
 * Copyright 2017 Google LLC
 *
 * Licensed under the Apache License, Version 2.0 (the "License");
 * you may not use this file except in compliance with the License.
 * You may obtain a copy of the License at
 *
 *   http://www.apache.org/licenses/LICENSE-2.0
 *
 * Unless required by applicable law or agreed to in writing, software
 * distributed under the License is distributed on an "AS IS" BASIS,
 * WITHOUT WARRANTIES OR CONDITIONS OF ANY KIND, either express or implied.
 * See the License for the specific language governing permissions and
 * limitations under the License.
 */class wx{constructor(e,n){this.query_=e,this.eventRegistrations_=[];const r=this.query_._queryParams,i=new Sh(r.getIndex()),s=FT(r);this.processor_=hx(s);const o=n.serverCache,a=n.eventCache,l=i.updateFullNode(M.EMPTY_NODE,o.getNode(),null),u=s.updateFullNode(M.EMPTY_NODE,a.getNode(),null),d=new qn(l,o.isFullyInitialized(),i.filtersNodes()),h=new qn(u,a.isFullyInitialized(),s.filtersNodes());this.viewCache_=Cl(h,d),this.eventGenerator_=new $T(this.query_)}get query(){return this.query_}}function Sx(t){return t.viewCache_.serverCache.getNode()}function kx(t){return Ha(t.viewCache_)}function Ex(t,e){const n=kr(t.viewCache_);return n&&(t.query._queryParams.loadsAllData()||!G(e)&&!n.getImmediateChild(B(e)).isEmpty())?n.getChild(e):null}function um(t){return t.eventRegistrations_.length===0}function Cx(t,e){t.eventRegistrations_.push(e)}function dm(t,e,n){const r=[];if(n){T(e==null,"A cancel should cancel all event registrations.");const i=t.query._path;t.eventRegistrations_.forEach(s=>{const o=s.createCancelEvent(n,i);o&&r.push(o)})}if(e){let i=[];for(let s=0;s<t.eventRegistrations_.length;++s){const o=t.eventRegistrations_[s];if(!o.matches(e))i.push(o);else if(e.hasAnyCallback()){i=i.concat(t.eventRegistrations_.slice(s+1));break}}t.eventRegistrations_=i}else t.eventRegistrations_=[];return r}function hm(t,e,n,r){e.type===At.MERGE&&e.source.queryId!==null&&(T(kr(t.viewCache_),"We should always have a full cache before handling merges"),T(Ha(t.viewCache_),"Missing event cache, even though we have a server cache"));const i=t.viewCache_,s=px(t.processor_,i,e,n,r);return fx(t.processor_,s.viewCache),T(s.viewCache.serverCache.isFullyInitialized()||!i.serverCache.isFullyInitialized(),"Once a server snap is complete, it should never go back"),t.viewCache_=s.viewCache,M_(t,s.changes,s.viewCache.eventCache.getNode(),null)}function Ix(t,e){const n=t.viewCache_.eventCache,r=[];return n.getNode().isLeafNode()||n.getNode().forEachChild(ge,(s,o)=>{r.push(yi(s,o))}),n.isFullyInitialized()&&r.push(T_(n.getNode())),M_(t,r,n.getNode(),e)}function M_(t,e,n,r){const i=r?[r]:t.eventRegistrations_;return GT(t.eventGenerator_,e,n,i)}/**
 * @license
 * Copyright 2017 Google LLC
 *
 * Licensed under the Apache License, Version 2.0 (the "License");
 * you may not use this file except in compliance with the License.
 * You may obtain a copy of the License at
 *
 *   http://www.apache.org/licenses/LICENSE-2.0
 *
 * Unless required by applicable law or agreed to in writing, software
 * distributed under the License is distributed on an "AS IS" BASIS,
 * WITHOUT WARRANTIES OR CONDITIONS OF ANY KIND, either express or implied.
 * See the License for the specific language governing permissions and
 * limitations under the License.
 */let qa;class j_{constructor(){this.views=new Map}}function Tx(t){T(!qa,"__referenceConstructor has already been defined"),qa=t}function xx(){return T(qa,"Reference.ts has not been loaded"),qa}function Nx(t){return t.views.size===0}function bh(t,e,n,r){const i=e.source.queryId;if(i!==null){const s=t.views.get(i);return T(s!=null,"SyncTree gave us an op for an invalid query."),hm(s,e,n,r)}else{let s=[];for(const o of t.views.values())s=s.concat(hm(o,e,n,r));return s}}function F_(t,e,n,r,i){const s=e._queryIdentifier,o=t.views.get(s);if(!o){let a=$a(n,i?r:null),l=!1;a?l=!0:r instanceof M?(a=Th(n,r),l=!1):(a=M.EMPTY_NODE,l=!1);const u=Cl(new qn(a,l,!1),new qn(r,i,!1));return new wx(e,u)}return o}function bx(t,e,n,r,i,s){const o=F_(t,e,r,i,s);return t.views.has(e._queryIdentifier)||t.views.set(e._queryIdentifier,o),Cx(o,n),Ix(o,n)}function Px(t,e,n,r){const i=e._queryIdentifier,s=[];let o=[];const a=Yn(t);if(i==="default")for(const[l,u]of t.views.entries())o=o.concat(dm(u,n,r)),um(u)&&(t.views.delete(l),u.query._queryParams.loadsAllData()||s.push(u.query));else{const l=t.views.get(i);l&&(o=o.concat(dm(l,n,r)),um(l)&&(t.views.delete(i),l.query._queryParams.loadsAllData()||s.push(l.query)))}return a&&!Yn(t)&&s.push(new(xx())(e._repo,e._path)),{removed:s,events:o}}function U_(t){const e=[];for(const n of t.views.values())n.query._queryParams.loadsAllData()||e.push(n);return e}function Hn(t,e){let n=null;for(const r of t.views.values())n=n||Ex(r,e);return n}function z_(t,e){if(e._queryParams.loadsAllData())return Tl(t);{const r=e._queryIdentifier;return t.views.get(r)}}function W_(t,e){return z_(t,e)!=null}function Yn(t){return Tl(t)!=null}function Tl(t){for(const e of t.views.values())if(e.query._queryParams.loadsAllData())return e;return null}/**
 * @license
 * Copyright 2017 Google LLC
 *
 * Licensed under the Apache License, Version 2.0 (the "License");
 * you may not use this file except in compliance with the License.
 * You may obtain a copy of the License at
 *
 *   http://www.apache.org/licenses/LICENSE-2.0
 *
 * Unless required by applicable law or agreed to in writing, software
 * distributed under the License is distributed on an "AS IS" BASIS,
 * WITHOUT WARRANTIES OR CONDITIONS OF ANY KIND, either express or implied.
 * See the License for the specific language governing permissions and
 * limitations under the License.
 */let Ya;function Rx(t){T(!Ya,"__referenceConstructor has already been defined"),Ya=t}function Ax(){return T(Ya,"Reference.ts has not been loaded"),Ya}let Lx=1;class fm{constructor(e){this.listenProvider_=e,this.syncPointTree_=new re(null),this.pendingWriteTree_=lx(),this.tagToQueryMap=new Map,this.queryToTagMap=new Map}}function V_(t,e,n,r,i){return QT(t.pendingWriteTree_,e,n,r,i),i?bi(t,new Sr(Eh(),e,n)):[]}function Ox(t,e,n,r){XT(t.pendingWriteTree_,e,n,r);const i=re.fromObject(n);return bi(t,new vi(Eh(),e,i))}function Rn(t,e,n=!1){const r=JT(t.pendingWriteTree_,e);if(ZT(t.pendingWriteTree_,e)){let s=new re(null);return r.snap!=null?s=s.set(J(),!0):Me(r.children,o=>{s=s.set(new te(o),!0)}),bi(t,new Ba(r.path,s,n))}else return[]}function lo(t,e,n){return bi(t,new Sr(Ch(),e,n))}function Dx(t,e,n){const r=re.fromObject(n);return bi(t,new vi(Ch(),e,r))}function Mx(t,e){return bi(t,new $s(Ch(),e))}function jx(t,e,n){const r=Rh(t,n);if(r){const i=Ah(r),s=i.path,o=i.queryId,a=He(s,e),l=new $s(Ih(o),a);return Lh(t,s,l)}else return[]}function Qa(t,e,n,r,i=!1){const s=e._path,o=t.syncPointTree_.get(s);let a=[];if(o&&(e._queryIdentifier==="default"||W_(o,e))){const l=Px(o,e,n,r);Nx(o)&&(t.syncPointTree_=t.syncPointTree_.remove(s));const u=l.removed;if(a=l.events,!i){const d=u.findIndex(f=>f._queryParams.loadsAllData())!==-1,h=t.syncPointTree_.findOnPath(s,(f,y)=>Yn(y));if(d&&!h){const f=t.syncPointTree_.subtree(s);if(!f.isEmpty()){const y=zx(f);for(let _=0;_<y.length;++_){const v=y[_],k=v.query,m=G_(t,v);t.listenProvider_.startListening(hs(k),Gs(t,k),m.hashFn,m.onComplete)}}}!h&&u.length>0&&!r&&(d?t.listenProvider_.stopListening(hs(e),null):u.forEach(f=>{const y=t.queryToTagMap.get(xl(f));t.listenProvider_.stopListening(hs(f),y)}))}Wx(t,u)}return a}function B_(t,e,n,r){const i=Rh(t,r);if(i!=null){const s=Ah(i),o=s.path,a=s.queryId,l=He(o,e),u=new Sr(Ih(a),l,n);return Lh(t,o,u)}else return[]}function Fx(t,e,n,r){const i=Rh(t,r);if(i){const s=Ah(i),o=s.path,a=s.queryId,l=He(o,e),u=re.fromObject(n),d=new vi(Ih(a),l,u);return Lh(t,o,d)}else return[]}function Hu(t,e,n,r=!1){const i=e._path;let s=null,o=!1;t.syncPointTree_.foreachOnPath(i,(f,y)=>{const _=He(f,i);s=s||Hn(y,_),o=o||Yn(y)});let a=t.syncPointTree_.get(i);a?(o=o||Yn(a),s=s||Hn(a,J())):(a=new j_,t.syncPointTree_=t.syncPointTree_.set(i,a));let l;s!=null?l=!0:(l=!1,s=M.EMPTY_NODE,t.syncPointTree_.subtree(i).foreachChild((y,_)=>{const v=Hn(_,J());v&&(s=s.updateImmediateChild(y,v))}));const u=W_(a,e);if(!u&&!e._queryParams.loadsAllData()){const f=xl(e);T(!t.queryToTagMap.has(f),"View does not exist, but we have a tag");const y=Vx();t.queryToTagMap.set(f,y),t.tagToQueryMap.set(y,f)}const d=Il(t.pendingWriteTree_,i);let h=bx(a,e,n,d,s,l);if(!u&&!o&&!r){const f=z_(a,e);h=h.concat(Bx(t,e,f))}return h}function Ph(t,e,n){const i=t.pendingWriteTree_,s=t.syncPointTree_.findOnPath(e,(o,a)=>{const l=He(o,e),u=Hn(a,l);if(u)return u});return R_(i,e,s,n,!0)}function Ux(t,e){const n=e._path;let r=null;t.syncPointTree_.foreachOnPath(n,(u,d)=>{const h=He(u,n);r=r||Hn(d,h)});let i=t.syncPointTree_.get(n);i?r=r||Hn(i,J()):(i=new j_,t.syncPointTree_=t.syncPointTree_.set(n,i));const s=r!=null,o=s?new qn(r,!0,!1):null,a=Il(t.pendingWriteTree_,e._path),l=F_(i,e,a,s?o.getNode():M.EMPTY_NODE,s);return kx(l)}function bi(t,e){return H_(e,t.syncPointTree_,null,Il(t.pendingWriteTree_,J()))}function H_(t,e,n,r){if(G(t.path))return $_(t,e,n,r);{const i=e.get(J());n==null&&i!=null&&(n=Hn(i,J()));let s=[];const o=B(t.path),a=t.operationForChild(o),l=e.children.get(o);if(l&&a){const u=n?n.getImmediateChild(o):null,d=A_(r,o);s=s.concat(H_(a,l,u,d))}return i&&(s=s.concat(bh(i,t,r,n))),s}}function $_(t,e,n,r){const i=e.get(J());n==null&&i!=null&&(n=Hn(i,J()));let s=[];return e.children.inorderTraversal((o,a)=>{const l=n?n.getImmediateChild(o):null,u=A_(r,o),d=t.operationForChild(o);d&&(s=s.concat($_(d,a,l,u)))}),i&&(s=s.concat(bh(i,t,r,n))),s}function G_(t,e){const n=e.query,r=Gs(t,n);return{hashFn:()=>(Sx(e)||M.EMPTY_NODE).hash(),onComplete:i=>{if(i==="ok")return r?jx(t,n._path,r):Mx(t,n._path);{const s=M1(i,n);return Qa(t,n,null,s)}}}}function Gs(t,e){const n=xl(e);return t.queryToTagMap.get(n)}function xl(t){return t._path.toString()+"$"+t._queryIdentifier}function Rh(t,e){return t.tagToQueryMap.get(e)}function Ah(t){const e=t.indexOf("$");return T(e!==-1&&e<t.length-1,"Bad queryKey."),{queryId:t.substr(e+1),path:new te(t.substr(0,e))}}function Lh(t,e,n){const r=t.syncPointTree_.get(e);T(r,"Missing sync point for query tag that we're tracking");const i=Il(t.pendingWriteTree_,e);return bh(r,n,i,null)}function zx(t){return t.fold((e,n,r)=>{if(n&&Yn(n))return[Tl(n)];{let i=[];return n&&(i=U_(n)),Me(r,(s,o)=>{i=i.concat(o)}),i}})}function hs(t){return t._queryParams.loadsAllData()&&!t._queryParams.isDefault()?new(Ax())(t._repo,t._path):t}function Wx(t,e){for(let n=0;n<e.length;++n){const r=e[n];if(!r._queryParams.loadsAllData()){const i=xl(r),s=t.queryToTagMap.get(i);t.queryToTagMap.delete(i),t.tagToQueryMap.delete(s)}}}function Vx(){return Lx++}function Bx(t,e,n){const r=e._path,i=Gs(t,e),s=G_(t,n),o=t.listenProvider_.startListening(hs(e),i,s.hashFn,s.onComplete),a=t.syncPointTree_.subtree(r);if(i)T(!Yn(a.value),"If we're adding a query, it shouldn't be shadowed");else{const l=a.fold((u,d,h)=>{if(!G(u)&&d&&Yn(d))return[Tl(d).query];{let f=[];return d&&(f=f.concat(U_(d).map(y=>y.query))),Me(h,(y,_)=>{f=f.concat(_)}),f}});for(let u=0;u<l.length;++u){const d=l[u];t.listenProvider_.stopListening(hs(d),Gs(t,d))}}return o}/**
 * @license
 * Copyright 2017 Google LLC
 *
 * Licensed under the Apache License, Version 2.0 (the "License");
 * you may not use this file except in compliance with the License.
 * You may obtain a copy of the License at
 *
 *   http://www.apache.org/licenses/LICENSE-2.0
 *
 * Unless required by applicable law or agreed to in writing, software
 * distributed under the License is distributed on an "AS IS" BASIS,
 * WITHOUT WARRANTIES OR CONDITIONS OF ANY KIND, either express or implied.
 * See the License for the specific language governing permissions and
 * limitations under the License.
 */class Oh{constructor(e){this.node_=e}getImmediateChild(e){const n=this.node_.getImmediateChild(e);return new Oh(n)}node(){return this.node_}}class Dh{constructor(e,n){this.syncTree_=e,this.path_=n}getImmediateChild(e){const n=me(this.path_,e);return new Dh(this.syncTree_,n)}node(){return Ph(this.syncTree_,this.path_)}}const Hx=function(t){return t=t||{},t.timestamp=t.timestamp||new Date().getTime(),t},pm=function(t,e,n){if(!t||typeof t!="object")return t;if(T(".sv"in t,"Unexpected leaf node or priority contents"),typeof t[".sv"]=="string")return $x(t[".sv"],e,n);if(typeof t[".sv"]=="object")return Gx(t[".sv"],e);T(!1,"Unexpected server value: "+JSON.stringify(t,null,2))},$x=function(t,e,n){switch(t){case"timestamp":return n.timestamp;default:T(!1,"Unexpected server value: "+t)}},Gx=function(t,e,n){t.hasOwnProperty("increment")||T(!1,"Unexpected server value: "+JSON.stringify(t,null,2));const r=t.increment;typeof r!="number"&&T(!1,"Unexpected increment value: "+r);const i=e.node();if(T(i!==null&&typeof i<"u","Expected ChildrenNode.EMPTY_NODE for nulls"),!i.isLeafNode())return r;const o=i.getValue();return typeof o!="number"?r:o+r},K_=function(t,e,n,r){return Mh(e,new Dh(n,t),r)},q_=function(t,e,n){return Mh(t,new Oh(e),n)};function Mh(t,e,n){const r=t.getPriority().val(),i=pm(r,e.getImmediateChild(".priority"),n);let s;if(t.isLeafNode()){const o=t,a=pm(o.getValue(),e,n);return a!==o.getValue()||i!==o.getPriority().val()?new xe(a,Ce(i)):t}else{const o=t;return s=o,i!==o.getPriority().val()&&(s=s.updatePriority(new xe(i))),o.forEachChild(ge,(a,l)=>{const u=Mh(l,e.getImmediateChild(a),n);u!==l&&(s=s.updateImmediateChild(a,u))}),s}}/**
 * @license
 * Copyright 2017 Google LLC
 *
 * Licensed under the Apache License, Version 2.0 (the "License");
 * you may not use this file except in compliance with the License.
 * You may obtain a copy of the License at
 *
 *   http://www.apache.org/licenses/LICENSE-2.0
 *
 * Unless required by applicable law or agreed to in writing, software
 * distributed under the License is distributed on an "AS IS" BASIS,
 * WITHOUT WARRANTIES OR CONDITIONS OF ANY KIND, either express or implied.
 * See the License for the specific language governing permissions and
 * limitations under the License.
 */class jh{constructor(e="",n=null,r={children:{},childCount:0}){this.name=e,this.parent=n,this.node=r}}function Fh(t,e){let n=e instanceof te?e:new te(e),r=t,i=B(n);for(;i!==null;){const s=mi(r.node.children,i)||{children:{},childCount:0};r=new jh(i,r,s),n=ie(n),i=B(n)}return r}function Pi(t){return t.node.value}function Y_(t,e){t.node.value=e,$u(t)}function Q_(t){return t.node.childCount>0}function Kx(t){return Pi(t)===void 0&&!Q_(t)}function Nl(t,e){Me(t.node.children,(n,r)=>{e(new jh(n,t,r))})}function X_(t,e,n,r){n&&e(t),Nl(t,i=>{X_(i,e,!0)})}function qx(t,e,n){let r=t.parent;for(;r!==null;){if(e(r))return!0;r=r.parent}return!1}function co(t){return new te(t.parent===null?t.name:co(t.parent)+"/"+t.name)}function $u(t){t.parent!==null&&Yx(t.parent,t.name,t)}function Yx(t,e,n){const r=Kx(n),i=Kt(t.node.children,e);r&&i?(delete t.node.children[e],t.node.childCount--,$u(t)):!r&&!i&&(t.node.children[e]=n.node,t.node.childCount++,$u(t))}/**
 * @license
 * Copyright 2017 Google LLC
 *
 * Licensed under the Apache License, Version 2.0 (the "License");
 * you may not use this file except in compliance with the License.
 * You may obtain a copy of the License at
 *
 *   http://www.apache.org/licenses/LICENSE-2.0
 *
 * Unless required by applicable law or agreed to in writing, software
 * distributed under the License is distributed on an "AS IS" BASIS,
 * WITHOUT WARRANTIES OR CONDITIONS OF ANY KIND, either express or implied.
 * See the License for the specific language governing permissions and
 * limitations under the License.
 */const Qx=/[\[\].#$\/\u0000-\u001F\u007F]/,Xx=/[\[\].#$\u0000-\u001F\u007F]/,Ic=10*1024*1024,Uh=function(t){return typeof t=="string"&&t.length!==0&&!Qx.test(t)},J_=function(t){return typeof t=="string"&&t.length!==0&&!Xx.test(t)},Jx=function(t){return t&&(t=t.replace(/^\/*\.info(\/|$)/,"/")),J_(t)},Zx=function(t){return t===null||typeof t=="string"||typeof t=="number"&&!hh(t)||t&&typeof t=="object"&&Kt(t,".sv")},eN=function(t,e,n,r){bl(gl(t,"value"),e,n)},bl=function(t,e,n){const r=n instanceof te?new gT(n,t):n;if(e===void 0)throw new Error(t+"contains undefined "+rr(r));if(typeof e=="function")throw new Error(t+"contains a function "+rr(r)+" with contents = "+e.toString());if(hh(e))throw new Error(t+"contains "+e.toString()+" "+rr(r));if(typeof e=="string"&&e.length>Ic/3&&yl(e)>Ic)throw new Error(t+"contains a string greater than "+Ic+" utf8 bytes "+rr(r)+" ('"+e.substring(0,50)+"...')");if(e&&typeof e=="object"){let i=!1,s=!1;if(Me(e,(o,a)=>{if(o===".value")i=!0;else if(o!==".priority"&&o!==".sv"&&(s=!0,!Uh(o)))throw new Error(t+" contains an invalid key ("+o+") "+rr(r)+`.  Keys must be non-empty strings and can't contain ".", "#", "$", "/", "[", or "]"`);yT(r,o),bl(t,a,r),vT(r)}),i&&s)throw new Error(t+' contains ".value" child '+rr(r)+" in addition to actual children.")}},tN=function(t,e){let n,r;for(n=0;n<e.length;n++){r=e[n];const s=Ws(r);for(let o=0;o<s.length;o++)if(!(s[o]===".priority"&&o===s.length-1)){if(!Uh(s[o]))throw new Error(t+"contains an invalid key ("+s[o]+") in path "+r.toString()+`. Keys must be non-empty strings and can't contain ".", "#", "$", "/", "[", or "]"`)}}e.sort(mT);let i=null;for(n=0;n<e.length;n++){if(r=e[n],i!==null&&vt(i,r))throw new Error(t+"contains a path "+i.toString()+" that is ancestor of another path "+r.toString());i=r}},nN=function(t,e,n,r){const i=gl(t,"values");if(!(e&&typeof e=="object")||Array.isArray(e))throw new Error(i+" must be an object containing the children to replace.");const s=[];Me(e,(o,a)=>{const l=new te(o);if(bl(i,a,me(n,l)),yh(l)===".priority"&&!Zx(a))throw new Error(i+"contains an invalid value for '"+l.toString()+"', which must be a valid Firebase priority (a string, finite number, server value, or null).");s.push(l)}),tN(i,s)},Z_=function(t,e,n,r){if(!J_(n))throw new Error(gl(t,e)+'was an invalid path = "'+n+`". Paths must be non-empty strings and can't contain ".", "#", "$", "[", or "]"`)},rN=function(t,e,n,r){n&&(n=n.replace(/^\/*\.info(\/|$)/,"/")),Z_(t,e,n)},ew=function(t,e){if(B(e)===".info")throw new Error(t+" failed = Can't modify data under /.info/")},iN=function(t,e){const n=e.path.toString();if(typeof e.repoInfo.host!="string"||e.repoInfo.host.length===0||!Uh(e.repoInfo.namespace)&&e.repoInfo.host.split(":")[0]!=="localhost"||n.length!==0&&!Jx(n))throw new Error(gl(t,"url")+`must be a valid firebase URL and the path can't contain ".", "#", "$", "[", or "]".`)};/**
 * @license
 * Copyright 2017 Google LLC
 *
 * Licensed under the Apache License, Version 2.0 (the "License");
 * you may not use this file except in compliance with the License.
 * You may obtain a copy of the License at
 *
 *   http://www.apache.org/licenses/LICENSE-2.0
 *
 * Unless required by applicable law or agreed to in writing, software
 * distributed under the License is distributed on an "AS IS" BASIS,
 * WITHOUT WARRANTIES OR CONDITIONS OF ANY KIND, either express or implied.
 * See the License for the specific language governing permissions and
 * limitations under the License.
 */class sN{constructor(){this.eventLists_=[],this.recursionDepth_=0}}function Pl(t,e){let n=null;for(let r=0;r<e.length;r++){const i=e[r],s=i.getPath();n!==null&&!vh(s,n.path)&&(t.eventLists_.push(n),n=null),n===null&&(n={events:[],path:s}),n.events.push(i)}n&&t.eventLists_.push(n)}function tw(t,e,n){Pl(t,n),nw(t,r=>vh(r,e))}function Ct(t,e,n){Pl(t,n),nw(t,r=>vt(r,e)||vt(e,r))}function nw(t,e){t.recursionDepth_++;let n=!0;for(let r=0;r<t.eventLists_.length;r++){const i=t.eventLists_[r];if(i){const s=i.path;e(s)?(oN(t.eventLists_[r]),t.eventLists_[r]=null):n=!1}}n&&(t.eventLists_=[]),t.recursionDepth_--}function oN(t){for(let e=0;e<t.events.length;e++){const n=t.events[e];if(n!==null){t.events[e]=null;const r=n.getEventRunner();ls&&Ae("event: "+n.toString()),Ni(r)}}}/**
 * @license
 * Copyright 2017 Google LLC
 *
 * Licensed under the Apache License, Version 2.0 (the "License");
 * you may not use this file except in compliance with the License.
 * You may obtain a copy of the License at
 *
 *   http://www.apache.org/licenses/LICENSE-2.0
 *
 * Unless required by applicable law or agreed to in writing, software
 * distributed under the License is distributed on an "AS IS" BASIS,
 * WITHOUT WARRANTIES OR CONDITIONS OF ANY KIND, either express or implied.
 * See the License for the specific language governing permissions and
 * limitations under the License.
 */const aN="repo_interrupt",lN=25;class cN{constructor(e,n,r,i){this.repoInfo_=e,this.forceRestClient_=n,this.authTokenProvider_=r,this.appCheckProvider_=i,this.dataUpdateCount=0,this.statsListener_=null,this.eventQueue_=new sN,this.nextWriteId_=1,this.interceptServerDataCallback_=null,this.onDisconnect_=Va(),this.transactionQueueTree_=new jh,this.persistentConnection_=null,this.key=this.repoInfo_.toURLString()}toString(){return(this.repoInfo_.secure?"https://":"http://")+this.repoInfo_.host}}function uN(t,e,n){if(t.stats_=mh(t.repoInfo_),t.forceRestClient_||z1())t.server_=new Wa(t.repoInfo_,(r,i,s,o)=>{mm(t,r,i,s,o)},t.authTokenProvider_,t.appCheckProvider_),setTimeout(()=>gm(t,!0),0);else{if(typeof n<"u"&&n!==null){if(typeof n!="object")throw new Error("Only objects are supported for option databaseAuthVariableOverride");try{Ie(n)}catch(r){throw new Error("Invalid authOverride provided: "+r)}}t.persistentConnection_=new on(t.repoInfo_,e,(r,i,s,o)=>{mm(t,r,i,s,o)},r=>{gm(t,r)},r=>{hN(t,r)},t.authTokenProvider_,t.appCheckProvider_,n),t.server_=t.persistentConnection_}t.authTokenProvider_.addTokenChangeListener(r=>{t.server_.refreshAuthToken(r)}),t.appCheckProvider_.addTokenChangeListener(r=>{t.server_.refreshAppCheckToken(r.token)}),t.statsReporter_=$1(t.repoInfo_,()=>new HT(t.stats_,t.server_)),t.infoData_=new UT,t.infoSyncTree_=new fm({startListening:(r,i,s,o)=>{let a=[];const l=t.infoData_.getNode(r._path);return l.isEmpty()||(a=lo(t.infoSyncTree_,r._path,l),setTimeout(()=>{o("ok")},0)),a},stopListening:()=>{}}),zh(t,"connected",!1),t.serverSyncTree_=new fm({startListening:(r,i,s,o)=>(t.server_.listen(r,s,i,(a,l)=>{const u=o(a,l);Ct(t.eventQueue_,r._path,u)}),[]),stopListening:(r,i)=>{t.server_.unlisten(r,i)}})}function dN(t){const n=t.infoData_.getNode(new te(".info/serverTimeOffset")).val()||0;return new Date().getTime()+n}function Rl(t){return Hx({timestamp:dN(t)})}function mm(t,e,n,r,i){t.dataUpdateCount++;const s=new te(e);n=t.interceptServerDataCallback_?t.interceptServerDataCallback_(e,n):n;let o=[];if(i)if(r){const l=Ra(n,u=>Ce(u));o=Fx(t.serverSyncTree_,s,l,i)}else{const l=Ce(n);o=B_(t.serverSyncTree_,s,l,i)}else if(r){const l=Ra(n,u=>Ce(u));o=Dx(t.serverSyncTree_,s,l)}else{const l=Ce(n);o=lo(t.serverSyncTree_,s,l)}let a=s;o.length>0&&(a=wi(t,s)),Ct(t.eventQueue_,a,o)}function gm(t,e){zh(t,"connected",e),e===!1&&gN(t)}function hN(t,e){Me(e,(n,r)=>{zh(t,n,r)})}function zh(t,e,n){const r=new te("/.info/"+e),i=Ce(n);t.infoData_.updateSnapshot(r,i);const s=lo(t.infoSyncTree_,r,i);Ct(t.eventQueue_,r,s)}function Wh(t){return t.nextWriteId_++}function fN(t,e,n){const r=Ux(t.serverSyncTree_,e);return r!=null?Promise.resolve(r):t.server_.get(e).then(i=>{const s=Ce(i).withIndex(e._queryParams.getIndex());Hu(t.serverSyncTree_,e,n,!0);let o;if(e._queryParams.loadsAllData())o=lo(t.serverSyncTree_,e._path,s);else{const a=Gs(t.serverSyncTree_,e);o=B_(t.serverSyncTree_,e._path,s,a)}return Ct(t.eventQueue_,e._path,o),Qa(t.serverSyncTree_,e,n,null,!0),s},i=>(uo(t,"get for query "+Ie(e)+" failed: "+i),Promise.reject(new Error(i))))}function pN(t,e,n,r,i){uo(t,"set",{path:e.toString(),value:n,priority:r});const s=Rl(t),o=Ce(n,r),a=Ph(t.serverSyncTree_,e),l=q_(o,a,s),u=Wh(t),d=V_(t.serverSyncTree_,e,l,u,!0);Pl(t.eventQueue_,d),t.server_.put(e.toString(),o.val(!0),(f,y)=>{const _=f==="ok";_||Ge("set at "+e+" failed: "+f);const v=Rn(t.serverSyncTree_,u,!_);Ct(t.eventQueue_,e,v),Gu(t,i,f,y)});const h=Bh(t,e);wi(t,h),Ct(t.eventQueue_,h,[])}function mN(t,e,n,r){uo(t,"update",{path:e.toString(),value:n});let i=!0;const s=Rl(t),o={};if(Me(n,(a,l)=>{i=!1,o[a]=K_(me(e,a),Ce(l),t.serverSyncTree_,s)}),i)Ae("update() called with empty data.  Don't do anything."),Gu(t,r,"ok",void 0);else{const a=Wh(t),l=Ox(t.serverSyncTree_,e,o,a);Pl(t.eventQueue_,l),t.server_.merge(e.toString(),n,(u,d)=>{const h=u==="ok";h||Ge("update at "+e+" failed: "+u);const f=Rn(t.serverSyncTree_,a,!h),y=f.length>0?wi(t,e):e;Ct(t.eventQueue_,y,f),Gu(t,r,u,d)}),Me(n,u=>{const d=Bh(t,me(e,u));wi(t,d)}),Ct(t.eventQueue_,e,[])}}function gN(t){uo(t,"onDisconnectEvents");const e=Rl(t),n=Va();Fu(t.onDisconnect_,J(),(i,s)=>{const o=K_(i,s,t.serverSyncTree_,e);x_(n,i,o)});let r=[];Fu(n,J(),(i,s)=>{r=r.concat(lo(t.serverSyncTree_,i,s));const o=Bh(t,i);wi(t,o)}),t.onDisconnect_=Va(),Ct(t.eventQueue_,J(),r)}function yN(t,e,n){let r;B(e._path)===".info"?r=Hu(t.infoSyncTree_,e,n):r=Hu(t.serverSyncTree_,e,n),tw(t.eventQueue_,e._path,r)}function ym(t,e,n){let r;B(e._path)===".info"?r=Qa(t.infoSyncTree_,e,n):r=Qa(t.serverSyncTree_,e,n),tw(t.eventQueue_,e._path,r)}function vN(t){t.persistentConnection_&&t.persistentConnection_.interrupt(aN)}function uo(t,...e){let n="";t.persistentConnection_&&(n=t.persistentConnection_.id+":"),Ae(n,...e)}function Gu(t,e,n,r){e&&Ni(()=>{if(n==="ok")e(null);else{const i=(n||"error").toUpperCase();let s=i;r&&(s+=": "+r);const o=new Error(s);o.code=i,e(o)}})}function rw(t,e,n){return Ph(t.serverSyncTree_,e,n)||M.EMPTY_NODE}function Vh(t,e=t.transactionQueueTree_){if(e||Al(t,e),Pi(e)){const n=sw(t,e);T(n.length>0,"Sending zero length transaction queue"),n.every(i=>i.status===0)&&_N(t,co(e),n)}else Q_(e)&&Nl(e,n=>{Vh(t,n)})}function _N(t,e,n){const r=n.map(u=>u.currentWriteId),i=rw(t,e,r);let s=i;const o=i.hash();for(let u=0;u<n.length;u++){const d=n[u];T(d.status===0,"tryToSendTransactionQueue_: items in queue should all be run."),d.status=1,d.retryCount++;const h=He(e,d.path);s=s.updateChild(h,d.currentOutputSnapshotRaw)}const a=s.val(!0),l=e;t.server_.put(l.toString(),a,u=>{uo(t,"transaction put response",{path:l.toString(),status:u});let d=[];if(u==="ok"){const h=[];for(let f=0;f<n.length;f++)n[f].status=2,d=d.concat(Rn(t.serverSyncTree_,n[f].currentWriteId)),n[f].onComplete&&h.push(()=>n[f].onComplete(null,!0,n[f].currentOutputSnapshotResolved)),n[f].unwatcher();Al(t,Fh(t.transactionQueueTree_,e)),Vh(t,t.transactionQueueTree_),Ct(t.eventQueue_,e,d);for(let f=0;f<h.length;f++)Ni(h[f])}else{if(u==="datastale")for(let h=0;h<n.length;h++)n[h].status===3?n[h].status=4:n[h].status=0;else{Ge("transaction at "+l.toString()+" failed: "+u);for(let h=0;h<n.length;h++)n[h].status=4,n[h].abortReason=u}wi(t,e)}},o)}function wi(t,e){const n=iw(t,e),r=co(n),i=sw(t,n);return wN(t,i,r),r}function wN(t,e,n){if(e.length===0)return;const r=[];let i=[];const o=e.filter(a=>a.status===0).map(a=>a.currentWriteId);for(let a=0;a<e.length;a++){const l=e[a],u=He(n,l.path);let d=!1,h;if(T(u!==null,"rerunTransactionsUnderNode_: relativePath should not be null."),l.status===4)d=!0,h=l.abortReason,i=i.concat(Rn(t.serverSyncTree_,l.currentWriteId,!0));else if(l.status===0)if(l.retryCount>=lN)d=!0,h="maxretry",i=i.concat(Rn(t.serverSyncTree_,l.currentWriteId,!0));else{const f=rw(t,l.path,o);l.currentInputSnapshot=f;const y=e[a].update(f.val());if(y!==void 0){bl("transaction failed: Data returned ",y,l.path);let _=Ce(y);typeof y=="object"&&y!=null&&Kt(y,".priority")||(_=_.updatePriority(f.getPriority()));const k=l.currentWriteId,m=Rl(t),p=q_(_,f,m);l.currentOutputSnapshotRaw=_,l.currentOutputSnapshotResolved=p,l.currentWriteId=Wh(t),o.splice(o.indexOf(k),1),i=i.concat(V_(t.serverSyncTree_,l.path,p,l.currentWriteId,l.applyLocally)),i=i.concat(Rn(t.serverSyncTree_,k,!0))}else d=!0,h="nodata",i=i.concat(Rn(t.serverSyncTree_,l.currentWriteId,!0))}Ct(t.eventQueue_,n,i),i=[],d&&(e[a].status=2,function(f){setTimeout(f,Math.floor(0))}(e[a].unwatcher),e[a].onComplete&&(h==="nodata"?r.push(()=>e[a].onComplete(null,!1,e[a].currentInputSnapshot)):r.push(()=>e[a].onComplete(new Error(h),!1,null))))}Al(t,t.transactionQueueTree_);for(let a=0;a<r.length;a++)Ni(r[a]);Vh(t,t.transactionQueueTree_)}function iw(t,e){let n,r=t.transactionQueueTree_;for(n=B(e);n!==null&&Pi(r)===void 0;)r=Fh(r,n),e=ie(e),n=B(e);return r}function sw(t,e){const n=[];return ow(t,e,n),n.sort((r,i)=>r.order-i.order),n}function ow(t,e,n){const r=Pi(e);if(r)for(let i=0;i<r.length;i++)n.push(r[i]);Nl(e,i=>{ow(t,i,n)})}function Al(t,e){const n=Pi(e);if(n){let r=0;for(let i=0;i<n.length;i++)n[i].status!==2&&(n[r]=n[i],r++);n.length=r,Y_(e,n.length>0?n:void 0)}Nl(e,r=>{Al(t,r)})}function Bh(t,e){const n=co(iw(t,e)),r=Fh(t.transactionQueueTree_,e);return qx(r,i=>{Tc(t,i)}),Tc(t,r),X_(r,i=>{Tc(t,i)}),n}function Tc(t,e){const n=Pi(e);if(n){const r=[];let i=[],s=-1;for(let o=0;o<n.length;o++)n[o].status===3||(n[o].status===1?(T(s===o-1,"All SENT items should be at beginning of queue."),s=o,n[o].status=3,n[o].abortReason="set"):(T(n[o].status===0,"Unexpected transaction status in abort"),n[o].unwatcher(),i=i.concat(Rn(t.serverSyncTree_,n[o].currentWriteId,!0)),n[o].onComplete&&r.push(n[o].onComplete.bind(null,new Error("set"),!1,null))));s===-1?Y_(e,void 0):n.length=s+1,Ct(t.eventQueue_,co(e),i);for(let o=0;o<r.length;o++)Ni(r[o])}}/**
 * @license
 * Copyright 2017 Google LLC
 *
 * Licensed under the Apache License, Version 2.0 (the "License");
 * you may not use this file except in compliance with the License.
 * You may obtain a copy of the License at
 *
 *   http://www.apache.org/licenses/LICENSE-2.0
 *
 * Unless required by applicable law or agreed to in writing, software
 * distributed under the License is distributed on an "AS IS" BASIS,
 * WITHOUT WARRANTIES OR CONDITIONS OF ANY KIND, either express or implied.
 * See the License for the specific language governing permissions and
 * limitations under the License.
 */function SN(t){let e="";const n=t.split("/");for(let r=0;r<n.length;r++)if(n[r].length>0){let i=n[r];try{i=decodeURIComponent(i.replace(/\+/g," "))}catch{}e+="/"+i}return e}function kN(t){const e={};t.charAt(0)==="?"&&(t=t.substring(1));for(const n of t.split("&")){if(n.length===0)continue;const r=n.split("=");r.length===2?e[decodeURIComponent(r[0])]=decodeURIComponent(r[1]):Ge(`Invalid query segment '${n}' in query '${t}'`)}return e}const vm=function(t,e){const n=EN(t),r=n.namespace;n.domain==="firebase.com"&&fn(n.host+" is no longer supported. Please use <YOUR FIREBASE>.firebaseio.com instead"),(!r||r==="undefined")&&n.domain!=="localhost"&&fn("Cannot parse Firebase url. Please use https://<YOUR FIREBASE>.firebaseio.com"),n.secure||R1();const i=n.scheme==="ws"||n.scheme==="wss";return{repoInfo:new u_(n.host,n.secure,r,i,e,"",r!==n.subdomain),path:new te(n.pathString)}},EN=function(t){let e="",n="",r="",i="",s="",o=!0,a="https",l=443;if(typeof t=="string"){let u=t.indexOf("//");u>=0&&(a=t.substring(0,u-1),t=t.substring(u+2));let d=t.indexOf("/");d===-1&&(d=t.length);let h=t.indexOf("?");h===-1&&(h=t.length),e=t.substring(0,Math.min(d,h)),d<h&&(i=SN(t.substring(d,h)));const f=kN(t.substring(Math.min(t.length,h)));u=e.indexOf(":"),u>=0?(o=a==="https"||a==="wss",l=parseInt(e.substring(u+1),10)):u=e.length;const y=e.slice(0,u);if(y.toLowerCase()==="localhost")n="localhost";else if(y.split(".").length<=2)n=y;else{const _=e.indexOf(".");r=e.substring(0,_).toLowerCase(),n=e.substring(_+1),s=r}"ns"in f&&(s=f.ns)}return{host:e,port:l,domain:n,subdomain:r,secure:o,scheme:a,pathString:i,namespace:s}};/**
 * @license
 * Copyright 2017 Google LLC
 *
 * Licensed under the Apache License, Version 2.0 (the "License");
 * you may not use this file except in compliance with the License.
 * You may obtain a copy of the License at
 *
 *   http://www.apache.org/licenses/LICENSE-2.0
 *
 * Unless required by applicable law or agreed to in writing, software
 * distributed under the License is distributed on an "AS IS" BASIS,
 * WITHOUT WARRANTIES OR CONDITIONS OF ANY KIND, either express or implied.
 * See the License for the specific language governing permissions and
 * limitations under the License.
 */class CN{constructor(e,n,r,i){this.eventType=e,this.eventRegistration=n,this.snapshot=r,this.prevName=i}getPath(){const e=this.snapshot.ref;return this.eventType==="value"?e._path:e.parent._path}getEventType(){return this.eventType}getEventRunner(){return this.eventRegistration.getEventRunner(this)}toString(){return this.getPath().toString()+":"+this.eventType+":"+Ie(this.snapshot.exportVal())}}class IN{constructor(e,n,r){this.eventRegistration=e,this.error=n,this.path=r}getPath(){return this.path}getEventType(){return"cancel"}getEventRunner(){return this.eventRegistration.getEventRunner(this)}toString(){return this.path.toString()+":cancel"}}/**
 * @license
 * Copyright 2017 Google LLC
 *
 * Licensed under the Apache License, Version 2.0 (the "License");
 * you may not use this file except in compliance with the License.
 * You may obtain a copy of the License at
 *
 *   http://www.apache.org/licenses/LICENSE-2.0
 *
 * Unless required by applicable law or agreed to in writing, software
 * distributed under the License is distributed on an "AS IS" BASIS,
 * WITHOUT WARRANTIES OR CONDITIONS OF ANY KIND, either express or implied.
 * See the License for the specific language governing permissions and
 * limitations under the License.
 */class aw{constructor(e,n){this.snapshotCallback=e,this.cancelCallback=n}onValue(e,n){this.snapshotCallback.call(null,e,n)}onCancel(e){return T(this.hasCancelCallback,"Raising a cancel event on a listener with no cancel callback"),this.cancelCallback.call(null,e)}get hasCancelCallback(){return!!this.cancelCallback}matches(e){return this.snapshotCallback===e.snapshotCallback||this.snapshotCallback.userCallback!==void 0&&this.snapshotCallback.userCallback===e.snapshotCallback.userCallback&&this.snapshotCallback.context===e.snapshotCallback.context}}/**
 * @license
 * Copyright 2020 Google LLC
 *
 * Licensed under the Apache License, Version 2.0 (the "License");
 * you may not use this file except in compliance with the License.
 * You may obtain a copy of the License at
 *
 *   http://www.apache.org/licenses/LICENSE-2.0
 *
 * Unless required by applicable law or agreed to in writing, software
 * distributed under the License is distributed on an "AS IS" BASIS,
 * WITHOUT WARRANTIES OR CONDITIONS OF ANY KIND, either express or implied.
 * See the License for the specific language governing permissions and
 * limitations under the License.
 */class Hh{constructor(e,n,r,i){this._repo=e,this._path=n,this._queryParams=r,this._orderByCalled=i}get key(){return G(this._path)?null:yh(this._path)}get ref(){return new vn(this._repo,this._path)}get _queryIdentifier(){const e=rm(this._queryParams),n=fh(e);return n==="{}"?"default":n}get _queryObject(){return rm(this._queryParams)}isEqual(e){if(e=je(e),!(e instanceof Hh))return!1;const n=this._repo===e._repo,r=vh(this._path,e._path),i=this._queryIdentifier===e._queryIdentifier;return n&&r&&i}toJSON(){return this.toString()}toString(){return this._repo.toString()+pT(this._path)}}class vn extends Hh{constructor(e,n){super(e,n,new kh,!1)}get parent(){const e=__(this._path);return e===null?null:new vn(this._repo,e)}get root(){let e=this;for(;e.parent!==null;)e=e.parent;return e}}class Ks{constructor(e,n,r){this._node=e,this.ref=n,this._index=r}get priority(){return this._node.getPriority().val()}get key(){return this.ref.key}get size(){return this._node.numChildren()}child(e){const n=new te(e),r=Ku(this.ref,e);return new Ks(this._node.getChild(n),r,ge)}exists(){return!this._node.isEmpty()}exportVal(){return this._node.val(!0)}forEach(e){return this._node.isLeafNode()?!1:!!this._node.forEachChild(this._index,(r,i)=>e(new Ks(i,Ku(this.ref,r),ge)))}hasChild(e){const n=new te(e);return!this._node.getChild(n).isEmpty()}hasChildren(){return this._node.isLeafNode()?!1:!this._node.isEmpty()}toJSON(){return this.exportVal()}val(){return this._node.val()}}function q(t,e){return t=je(t),t._checkNotDeleted("ref"),e!==void 0?Ku(t._root,e):t._root}function Ku(t,e){return t=je(t),B(t._path)===null?rN("child","path",e):Z_("child","path",e),new vn(t._repo,me(t._path,e))}function qs(t){return ew("remove",t._path),Qn(t,null)}function Qn(t,e){t=je(t),ew("set",t._path),eN("set",e,t._path);const n=new eo;return pN(t._repo,t._path,e,null,n.wrapCallback(()=>{})),n.promise}function Er(t,e){nN("update",e,t._path);const n=new eo;return mN(t._repo,t._path,e,n.wrapCallback(()=>{})),n.promise}function oi(t){t=je(t);const e=new aw(()=>{}),n=new Ll(e);return fN(t._repo,t,n).then(r=>new Ks(r,new vn(t._repo,t._path),t._queryParams.getIndex()))}class Ll{constructor(e){this.callbackContext=e}respondsTo(e){return e==="value"}createEvent(e,n){const r=n._queryParams.getIndex();return new CN("value",this,new Ks(e.snapshotNode,new vn(n._repo,n._path),r))}getEventRunner(e){return e.getEventType()==="cancel"?()=>this.callbackContext.onCancel(e.error):()=>this.callbackContext.onValue(e.snapshot,null)}createCancelEvent(e,n){return this.callbackContext.hasCancelCallback?new IN(this,e,n):null}matches(e){return e instanceof Ll?!e.callbackContext||!this.callbackContext?!0:e.callbackContext.matches(this.callbackContext):!1}hasAnyCallback(){return this.callbackContext!==null}}function TN(t,e,n,r,i){let s;if(typeof r=="object"&&(s=void 0,i=r),typeof r=="function"&&(s=r),i&&i.onlyOnce){const l=n,u=(d,h)=>{ym(t._repo,t,a),l(d,h)};u.userCallback=n.userCallback,u.context=n.context,n=u}const o=new aw(n,s||void 0),a=new Ll(o);return yN(t._repo,t,a),()=>ym(t._repo,t,a)}function xt(t,e,n,r){return TN(t,"value",e,n,r)}Tx(vn);Rx(vn);/**
 * @license
 * Copyright 2020 Google LLC
 *
 * Licensed under the Apache License, Version 2.0 (the "License");
 * you may not use this file except in compliance with the License.
 * You may obtain a copy of the License at
 *
 *   http://www.apache.org/licenses/LICENSE-2.0
 *
 * Unless required by applicable law or agreed to in writing, software
 * distributed under the License is distributed on an "AS IS" BASIS,
 * WITHOUT WARRANTIES OR CONDITIONS OF ANY KIND, either express or implied.
 * See the License for the specific language governing permissions and
 * limitations under the License.
 */const xN="FIREBASE_DATABASE_EMULATOR_HOST",qu={};let NN=!1;function bN(t,e,n,r){t.repoInfo_=new u_(`${e}:${n}`,!1,t.repoInfo_.namespace,t.repoInfo_.webSocketOnly,t.repoInfo_.nodeAdmin,t.repoInfo_.persistenceKey,t.repoInfo_.includeNamespaceInQueryParams,!0),r&&(t.authTokenProvider_=r)}function PN(t,e,n,r,i){let s=r||t.options.databaseURL;s===void 0&&(t.options.projectId||fn("Can't determine Firebase Database URL. Be sure to include  a Project ID when calling firebase.initializeApp()."),Ae("Using default host for project ",t.options.projectId),s=`${t.options.projectId}-default-rtdb.firebaseio.com`);let o=vm(s,i),a=o.repoInfo,l;typeof process<"u"&&Up&&(l=Up[xN]),l?(s=`http://${l}?ns=${a.namespace}`,o=vm(s,i),a=o.repoInfo):o.repoInfo.secure;const u=new V1(t.name,t.options,e);iN("Invalid Firebase Database URL",o),G(o.path)||fn("Database URL must point to the root of a Firebase Database (not including a child path).");const d=AN(a,t,u,new W1(t.name,n));return new LN(d,t)}function RN(t,e){const n=qu[e];(!n||n[t.key]!==t)&&fn(`Database ${e}(${t.repoInfo_}) has already been deleted.`),vN(t),delete n[t.key]}function AN(t,e,n,r){let i=qu[e.name];i||(i={},qu[e.name]=i);let s=i[t.toURLString()];return s&&fn("Database initialized multiple times. Please make sure the format of the database URL matches with each database() call."),s=new cN(t,NN,n,r),i[t.toURLString()]=s,s}class LN{constructor(e,n){this._repoInternal=e,this.app=n,this.type="database",this._instanceStarted=!1}get _repo(){return this._instanceStarted||(uN(this._repoInternal,this.app.options.appId,this.app.options.databaseAuthVariableOverride),this._instanceStarted=!0),this._repoInternal}get _root(){return this._rootInternal||(this._rootInternal=new vn(this._repo,J())),this._rootInternal}_delete(){return this._rootInternal!==null&&(RN(this._repo,this.app.name),this._repoInternal=null,this._rootInternal=null),Promise.resolve()}_checkNotDeleted(e){this._rootInternal===null&&fn("Cannot call "+e+" on a deleted database.")}}function lw(t=Zd(),e){const n=br(t,"database").getImmediate({identifier:e});if(!n._instanceStarted){const r=jk("database");r&&ON(n,...r)}return n}function ON(t,e,n,r={}){t=je(t),t._checkNotDeleted("useEmulator"),t._instanceStarted&&fn("Cannot call useEmulator() after instance has already been initialized.");const i=t._repoInternal;let s;if(i.repoInfo_.nodeAdmin)r.mockUserToken&&fn('mockUserToken is not supported by the Admin SDK. For client access with mock users, please use the "firebase" package instead of "firebase-admin".'),s=new ra(ra.OWNER);else if(r.mockUserToken){const o=typeof r.mockUserToken=="string"?r.mockUserToken:Fk(r.mockUserToken,t.app.options.projectId);s=new ra(o)}bN(i,e,n,s)}/**
 * @license
 * Copyright 2021 Google LLC
 *
 * Licensed under the Apache License, Version 2.0 (the "License");
 * you may not use this file except in compliance with the License.
 * You may obtain a copy of the License at
 *
 *   http://www.apache.org/licenses/LICENSE-2.0
 *
 * Unless required by applicable law or agreed to in writing, software
 * distributed under the License is distributed on an "AS IS" BASIS,
 * WITHOUT WARRANTIES OR CONDITIONS OF ANY KIND, either express or implied.
 * See the License for the specific language governing permissions and
 * limitations under the License.
 */function DN(t){I1(Ti),$t(new Ft("database",(e,{instanceIdentifier:n})=>{const r=e.getProvider("app").getImmediate(),i=e.getProvider("auth-internal"),s=e.getProvider("app-check-internal");return PN(r,i,s,n)},"PUBLIC").setMultipleInstances(!0)),wt(zp,Wp,t),wt(zp,Wp,"esm2017")}on.prototype.simpleListen=function(t,e){this.sendRequest("q",{p:t},e)};on.prototype.echo=function(t,e){this.sendRequest("echo",{d:t},e)};DN();const cw="@firebase/installations",$h="0.6.9";/**
 * @license
 * Copyright 2019 Google LLC
 *
 * Licensed under the Apache License, Version 2.0 (the "License");
 * you may not use this file except in compliance with the License.
 * You may obtain a copy of the License at
 *
 *   http://www.apache.org/licenses/LICENSE-2.0
 *
 * Unless required by applicable law or agreed to in writing, software
 * distributed under the License is distributed on an "AS IS" BASIS,
 * WITHOUT WARRANTIES OR CONDITIONS OF ANY KIND, either express or implied.
 * See the License for the specific language governing permissions and
 * limitations under the License.
 */const uw=1e4,dw=`w:${$h}`,hw="FIS_v2",MN="https://firebaseinstallations.googleapis.com/v1",jN=60*60*1e3,FN="installations",UN="Installations";/**
 * @license
 * Copyright 2019 Google LLC
 *
 * Licensed under the Apache License, Version 2.0 (the "License");
 * you may not use this file except in compliance with the License.
 * You may obtain a copy of the License at
 *
 *   http://www.apache.org/licenses/LICENSE-2.0
 *
 * Unless required by applicable law or agreed to in writing, software
 * distributed under the License is distributed on an "AS IS" BASIS,
 * WITHOUT WARRANTIES OR CONDITIONS OF ANY KIND, either express or implied.
 * See the License for the specific language governing permissions and
 * limitations under the License.
 */const zN={"missing-app-config-values":'Missing App configuration value: "{$valueName}"',"not-registered":"Firebase Installation is not registered.","installation-not-found":"Firebase Installation not found.","request-failed":'{$requestName} request failed with error "{$serverCode} {$serverStatus}: {$serverMessage}"',"app-offline":"Could not process request. Application offline.","delete-pending-registration":"Can't delete installation while there is a pending registration request."},Cr=new Nr(FN,UN,zN);function fw(t){return t instanceof Gt&&t.code.includes("request-failed")}/**
 * @license
 * Copyright 2019 Google LLC
 *
 * Licensed under the Apache License, Version 2.0 (the "License");
 * you may not use this file except in compliance with the License.
 * You may obtain a copy of the License at
 *
 *   http://www.apache.org/licenses/LICENSE-2.0
 *
 * Unless required by applicable law or agreed to in writing, software
 * distributed under the License is distributed on an "AS IS" BASIS,
 * WITHOUT WARRANTIES OR CONDITIONS OF ANY KIND, either express or implied.
 * See the License for the specific language governing permissions and
 * limitations under the License.
 */function pw({projectId:t}){return`${MN}/projects/${t}/installations`}function mw(t){return{token:t.token,requestStatus:2,expiresIn:VN(t.expiresIn),creationTime:Date.now()}}async function gw(t,e){const r=(await e.json()).error;return Cr.create("request-failed",{requestName:t,serverCode:r.code,serverMessage:r.message,serverStatus:r.status})}function yw({apiKey:t}){return new Headers({"Content-Type":"application/json",Accept:"application/json","x-goog-api-key":t})}function WN(t,{refreshToken:e}){const n=yw(t);return n.append("Authorization",BN(e)),n}async function vw(t){const e=await t();return e.status>=500&&e.status<600?t():e}function VN(t){return Number(t.replace("s","000"))}function BN(t){return`${hw} ${t}`}/**
 * @license
 * Copyright 2019 Google LLC
 *
 * Licensed under the Apache License, Version 2.0 (the "License");
 * you may not use this file except in compliance with the License.
 * You may obtain a copy of the License at
 *
 *   http://www.apache.org/licenses/LICENSE-2.0
 *
 * Unless required by applicable law or agreed to in writing, software
 * distributed under the License is distributed on an "AS IS" BASIS,
 * WITHOUT WARRANTIES OR CONDITIONS OF ANY KIND, either express or implied.
 * See the License for the specific language governing permissions and
 * limitations under the License.
 */async function HN({appConfig:t,heartbeatServiceProvider:e},{fid:n}){const r=pw(t),i=yw(t),s=e.getImmediate({optional:!0});if(s){const u=await s.getHeartbeatsHeader();u&&i.append("x-firebase-client",u)}const o={fid:n,authVersion:hw,appId:t.appId,sdkVersion:dw},a={method:"POST",headers:i,body:JSON.stringify(o)},l=await vw(()=>fetch(r,a));if(l.ok){const u=await l.json();return{fid:u.fid||n,registrationStatus:2,refreshToken:u.refreshToken,authToken:mw(u.authToken)}}else throw await gw("Create Installation",l)}/**
 * @license
 * Copyright 2019 Google LLC
 *
 * Licensed under the Apache License, Version 2.0 (the "License");
 * you may not use this file except in compliance with the License.
 * You may obtain a copy of the License at
 *
 *   http://www.apache.org/licenses/LICENSE-2.0
 *
 * Unless required by applicable law or agreed to in writing, software
 * distributed under the License is distributed on an "AS IS" BASIS,
 * WITHOUT WARRANTIES OR CONDITIONS OF ANY KIND, either express or implied.
 * See the License for the specific language governing permissions and
 * limitations under the License.
 */function _w(t){return new Promise(e=>{setTimeout(e,t)})}/**
 * @license
 * Copyright 2019 Google LLC
 *
 * Licensed under the Apache License, Version 2.0 (the "License");
 * you may not use this file except in compliance with the License.
 * You may obtain a copy of the License at
 *
 *   http://www.apache.org/licenses/LICENSE-2.0
 *
 * Unless required by applicable law or agreed to in writing, software
 * distributed under the License is distributed on an "AS IS" BASIS,
 * WITHOUT WARRANTIES OR CONDITIONS OF ANY KIND, either express or implied.
 * See the License for the specific language governing permissions and
 * limitations under the License.
 */function $N(t){return btoa(String.fromCharCode(...t)).replace(/\+/g,"-").replace(/\//g,"_")}/**
 * @license
 * Copyright 2019 Google LLC
 *
 * Licensed under the Apache License, Version 2.0 (the "License");
 * you may not use this file except in compliance with the License.
 * You may obtain a copy of the License at
 *
 *   http://www.apache.org/licenses/LICENSE-2.0
 *
 * Unless required by applicable law or agreed to in writing, software
 * distributed under the License is distributed on an "AS IS" BASIS,
 * WITHOUT WARRANTIES OR CONDITIONS OF ANY KIND, either express or implied.
 * See the License for the specific language governing permissions and
 * limitations under the License.
 */const GN=/^[cdef][\w-]{21}$/,Yu="";function KN(){try{const t=new Uint8Array(17);(self.crypto||self.msCrypto).getRandomValues(t),t[0]=112+t[0]%16;const n=qN(t);return GN.test(n)?n:Yu}catch{return Yu}}function qN(t){return $N(t).substr(0,22)}/**
 * @license
 * Copyright 2019 Google LLC
 *
 * Licensed under the Apache License, Version 2.0 (the "License");
 * you may not use this file except in compliance with the License.
 * You may obtain a copy of the License at
 *
 *   http://www.apache.org/licenses/LICENSE-2.0
 *
 * Unless required by applicable law or agreed to in writing, software
 * distributed under the License is distributed on an "AS IS" BASIS,
 * WITHOUT WARRANTIES OR CONDITIONS OF ANY KIND, either express or implied.
 * See the License for the specific language governing permissions and
 * limitations under the License.
 */function Ol(t){return`${t.appName}!${t.appId}`}/**
 * @license
 * Copyright 2019 Google LLC
 *
 * Licensed under the Apache License, Version 2.0 (the "License");
 * you may not use this file except in compliance with the License.
 * You may obtain a copy of the License at
 *
 *   http://www.apache.org/licenses/LICENSE-2.0
 *
 * Unless required by applicable law or agreed to in writing, software
 * distributed under the License is distributed on an "AS IS" BASIS,
 * WITHOUT WARRANTIES OR CONDITIONS OF ANY KIND, either express or implied.
 * See the License for the specific language governing permissions and
 * limitations under the License.
 */const ww=new Map;function Sw(t,e){const n=Ol(t);kw(n,e),YN(n,e)}function kw(t,e){const n=ww.get(t);if(n)for(const r of n)r(e)}function YN(t,e){const n=QN();n&&n.postMessage({key:t,fid:e}),XN()}let cr=null;function QN(){return!cr&&"BroadcastChannel"in self&&(cr=new BroadcastChannel("[Firebase] FID Change"),cr.onmessage=t=>{kw(t.data.key,t.data.fid)}),cr}function XN(){ww.size===0&&cr&&(cr.close(),cr=null)}/**
 * @license
 * Copyright 2019 Google LLC
 *
 * Licensed under the Apache License, Version 2.0 (the "License");
 * you may not use this file except in compliance with the License.
 * You may obtain a copy of the License at
 *
 *   http://www.apache.org/licenses/LICENSE-2.0
 *
 * Unless required by applicable law or agreed to in writing, software
 * distributed under the License is distributed on an "AS IS" BASIS,
 * WITHOUT WARRANTIES OR CONDITIONS OF ANY KIND, either express or implied.
 * See the License for the specific language governing permissions and
 * limitations under the License.
 */const JN="firebase-installations-database",ZN=1,Ir="firebase-installations-store";let xc=null;function Gh(){return xc||(xc=fv(JN,ZN,{upgrade:(t,e)=>{switch(e){case 0:t.createObjectStore(Ir)}}})),xc}async function Xa(t,e){const n=Ol(t),i=(await Gh()).transaction(Ir,"readwrite"),s=i.objectStore(Ir),o=await s.get(n);return await s.put(e,n),await i.done,(!o||o.fid!==e.fid)&&Sw(t,e.fid),e}async function Ew(t){const e=Ol(t),r=(await Gh()).transaction(Ir,"readwrite");await r.objectStore(Ir).delete(e),await r.done}async function Dl(t,e){const n=Ol(t),i=(await Gh()).transaction(Ir,"readwrite"),s=i.objectStore(Ir),o=await s.get(n),a=e(o);return a===void 0?await s.delete(n):await s.put(a,n),await i.done,a&&(!o||o.fid!==a.fid)&&Sw(t,a.fid),a}/**
 * @license
 * Copyright 2019 Google LLC
 *
 * Licensed under the Apache License, Version 2.0 (the "License");
 * you may not use this file except in compliance with the License.
 * You may obtain a copy of the License at
 *
 *   http://www.apache.org/licenses/LICENSE-2.0
 *
 * Unless required by applicable law or agreed to in writing, software
 * distributed under the License is distributed on an "AS IS" BASIS,
 * WITHOUT WARRANTIES OR CONDITIONS OF ANY KIND, either express or implied.
 * See the License for the specific language governing permissions and
 * limitations under the License.
 */async function Kh(t){let e;const n=await Dl(t.appConfig,r=>{const i=eb(r),s=tb(t,i);return e=s.registrationPromise,s.installationEntry});return n.fid===Yu?{installationEntry:await e}:{installationEntry:n,registrationPromise:e}}function eb(t){const e=t||{fid:KN(),registrationStatus:0};return Cw(e)}function tb(t,e){if(e.registrationStatus===0){if(!navigator.onLine){const i=Promise.reject(Cr.create("app-offline"));return{installationEntry:e,registrationPromise:i}}const n={fid:e.fid,registrationStatus:1,registrationTime:Date.now()},r=nb(t,n);return{installationEntry:n,registrationPromise:r}}else return e.registrationStatus===1?{installationEntry:e,registrationPromise:rb(t)}:{installationEntry:e}}async function nb(t,e){try{const n=await HN(t,e);return Xa(t.appConfig,n)}catch(n){throw fw(n)&&n.customData.serverCode===409?await Ew(t.appConfig):await Xa(t.appConfig,{fid:e.fid,registrationStatus:0}),n}}async function rb(t){let e=await _m(t.appConfig);for(;e.registrationStatus===1;)await _w(100),e=await _m(t.appConfig);if(e.registrationStatus===0){const{installationEntry:n,registrationPromise:r}=await Kh(t);return r||n}return e}function _m(t){return Dl(t,e=>{if(!e)throw Cr.create("installation-not-found");return Cw(e)})}function Cw(t){return ib(t)?{fid:t.fid,registrationStatus:0}:t}function ib(t){return t.registrationStatus===1&&t.registrationTime+uw<Date.now()}/**
 * @license
 * Copyright 2019 Google LLC
 *
 * Licensed under the Apache License, Version 2.0 (the "License");
 * you may not use this file except in compliance with the License.
 * You may obtain a copy of the License at
 *
 *   http://www.apache.org/licenses/LICENSE-2.0
 *
 * Unless required by applicable law or agreed to in writing, software
 * distributed under the License is distributed on an "AS IS" BASIS,
 * WITHOUT WARRANTIES OR CONDITIONS OF ANY KIND, either express or implied.
 * See the License for the specific language governing permissions and
 * limitations under the License.
 */async function sb({appConfig:t,heartbeatServiceProvider:e},n){const r=ob(t,n),i=WN(t,n),s=e.getImmediate({optional:!0});if(s){const u=await s.getHeartbeatsHeader();u&&i.append("x-firebase-client",u)}const o={installation:{sdkVersion:dw,appId:t.appId}},a={method:"POST",headers:i,body:JSON.stringify(o)},l=await vw(()=>fetch(r,a));if(l.ok){const u=await l.json();return mw(u)}else throw await gw("Generate Auth Token",l)}function ob(t,{fid:e}){return`${pw(t)}/${e}/authTokens:generate`}/**
 * @license
 * Copyright 2019 Google LLC
 *
 * Licensed under the Apache License, Version 2.0 (the "License");
 * you may not use this file except in compliance with the License.
 * You may obtain a copy of the License at
 *
 *   http://www.apache.org/licenses/LICENSE-2.0
 *
 * Unless required by applicable law or agreed to in writing, software
 * distributed under the License is distributed on an "AS IS" BASIS,
 * WITHOUT WARRANTIES OR CONDITIONS OF ANY KIND, either express or implied.
 * See the License for the specific language governing permissions and
 * limitations under the License.
 */async function qh(t,e=!1){let n;const r=await Dl(t.appConfig,s=>{if(!Iw(s))throw Cr.create("not-registered");const o=s.authToken;if(!e&&cb(o))return s;if(o.requestStatus===1)return n=ab(t,e),s;{if(!navigator.onLine)throw Cr.create("app-offline");const a=db(s);return n=lb(t,a),a}});return n?await n:r.authToken}async function ab(t,e){let n=await wm(t.appConfig);for(;n.authToken.requestStatus===1;)await _w(100),n=await wm(t.appConfig);const r=n.authToken;return r.requestStatus===0?qh(t,e):r}function wm(t){return Dl(t,e=>{if(!Iw(e))throw Cr.create("not-registered");const n=e.authToken;return hb(n)?Object.assign(Object.assign({},e),{authToken:{requestStatus:0}}):e})}async function lb(t,e){try{const n=await sb(t,e),r=Object.assign(Object.assign({},e),{authToken:n});return await Xa(t.appConfig,r),n}catch(n){if(fw(n)&&(n.customData.serverCode===401||n.customData.serverCode===404))await Ew(t.appConfig);else{const r=Object.assign(Object.assign({},e),{authToken:{requestStatus:0}});await Xa(t.appConfig,r)}throw n}}function Iw(t){return t!==void 0&&t.registrationStatus===2}function cb(t){return t.requestStatus===2&&!ub(t)}function ub(t){const e=Date.now();return e<t.creationTime||t.creationTime+t.expiresIn<e+jN}function db(t){const e={requestStatus:1,requestTime:Date.now()};return Object.assign(Object.assign({},t),{authToken:e})}function hb(t){return t.requestStatus===1&&t.requestTime+uw<Date.now()}/**
 * @license
 * Copyright 2019 Google LLC
 *
 * Licensed under the Apache License, Version 2.0 (the "License");
 * you may not use this file except in compliance with the License.
 * You may obtain a copy of the License at
 *
 *   http://www.apache.org/licenses/LICENSE-2.0
 *
 * Unless required by applicable law or agreed to in writing, software
 * distributed under the License is distributed on an "AS IS" BASIS,
 * WITHOUT WARRANTIES OR CONDITIONS OF ANY KIND, either express or implied.
 * See the License for the specific language governing permissions and
 * limitations under the License.
 */async function fb(t){const e=t,{installationEntry:n,registrationPromise:r}=await Kh(e);return r?r.catch(console.error):qh(e).catch(console.error),n.fid}/**
 * @license
 * Copyright 2019 Google LLC
 *
 * Licensed under the Apache License, Version 2.0 (the "License");
 * you may not use this file except in compliance with the License.
 * You may obtain a copy of the License at
 *
 *   http://www.apache.org/licenses/LICENSE-2.0
 *
 * Unless required by applicable law or agreed to in writing, software
 * distributed under the License is distributed on an "AS IS" BASIS,
 * WITHOUT WARRANTIES OR CONDITIONS OF ANY KIND, either express or implied.
 * See the License for the specific language governing permissions and
 * limitations under the License.
 */async function pb(t,e=!1){const n=t;return await mb(n),(await qh(n,e)).token}async function mb(t){const{registrationPromise:e}=await Kh(t);e&&await e}/**
 * @license
 * Copyright 2019 Google LLC
 *
 * Licensed under the Apache License, Version 2.0 (the "License");
 * you may not use this file except in compliance with the License.
 * You may obtain a copy of the License at
 *
 *   http://www.apache.org/licenses/LICENSE-2.0
 *
 * Unless required by applicable law or agreed to in writing, software
 * distributed under the License is distributed on an "AS IS" BASIS,
 * WITHOUT WARRANTIES OR CONDITIONS OF ANY KIND, either express or implied.
 * See the License for the specific language governing permissions and
 * limitations under the License.
 */function gb(t){if(!t||!t.options)throw Nc("App Configuration");if(!t.name)throw Nc("App Name");const e=["projectId","apiKey","appId"];for(const n of e)if(!t.options[n])throw Nc(n);return{appName:t.name,projectId:t.options.projectId,apiKey:t.options.apiKey,appId:t.options.appId}}function Nc(t){return Cr.create("missing-app-config-values",{valueName:t})}/**
 * @license
 * Copyright 2020 Google LLC
 *
 * Licensed under the Apache License, Version 2.0 (the "License");
 * you may not use this file except in compliance with the License.
 * You may obtain a copy of the License at
 *
 *   http://www.apache.org/licenses/LICENSE-2.0
 *
 * Unless required by applicable law or agreed to in writing, software
 * distributed under the License is distributed on an "AS IS" BASIS,
 * WITHOUT WARRANTIES OR CONDITIONS OF ANY KIND, either express or implied.
 * See the License for the specific language governing permissions and
 * limitations under the License.
 */const Tw="installations",yb="installations-internal",vb=t=>{const e=t.getProvider("app").getImmediate(),n=gb(e),r=br(e,"heartbeat");return{app:e,appConfig:n,heartbeatServiceProvider:r,_delete:()=>Promise.resolve()}},_b=t=>{const e=t.getProvider("app").getImmediate(),n=br(e,Tw).getImmediate();return{getId:()=>fb(n),getToken:i=>pb(n,i)}};function wb(){$t(new Ft(Tw,vb,"PUBLIC")),$t(new Ft(yb,_b,"PRIVATE"))}wb();wt(cw,$h);wt(cw,$h,"esm2017");/**
 * @license
 * Copyright 2019 Google LLC
 *
 * Licensed under the Apache License, Version 2.0 (the "License");
 * you may not use this file except in compliance with the License.
 * You may obtain a copy of the License at
 *
 *   http://www.apache.org/licenses/LICENSE-2.0
 *
 * Unless required by applicable law or agreed to in writing, software
 * distributed under the License is distributed on an "AS IS" BASIS,
 * WITHOUT WARRANTIES OR CONDITIONS OF ANY KIND, either express or implied.
 * See the License for the specific language governing permissions and
 * limitations under the License.
 */const Ja="analytics",Sb="firebase_id",kb="origin",Eb=60*1e3,Cb="https://firebase.googleapis.com/v1alpha/projects/-/apps/{app-id}/webConfig",Yh="https://www.googletagmanager.com/gtag/js";/**
 * @license
 * Copyright 2019 Google LLC
 *
 * Licensed under the Apache License, Version 2.0 (the "License");
 * you may not use this file except in compliance with the License.
 * You may obtain a copy of the License at
 *
 *   http://www.apache.org/licenses/LICENSE-2.0
 *
 * Unless required by applicable law or agreed to in writing, software
 * distributed under the License is distributed on an "AS IS" BASIS,
 * WITHOUT WARRANTIES OR CONDITIONS OF ANY KIND, either express or implied.
 * See the License for the specific language governing permissions and
 * limitations under the License.
 */const st=new vl("@firebase/analytics");/**
 * @license
 * Copyright 2019 Google LLC
 *
 * Licensed under the Apache License, Version 2.0 (the "License");
 * you may not use this file except in compliance with the License.
 * You may obtain a copy of the License at
 *
 *   http://www.apache.org/licenses/LICENSE-2.0
 *
 * Unless required by applicable law or agreed to in writing, software
 * distributed under the License is distributed on an "AS IS" BASIS,
 * WITHOUT WARRANTIES OR CONDITIONS OF ANY KIND, either express or implied.
 * See the License for the specific language governing permissions and
 * limitations under the License.
 */const Ib={"already-exists":"A Firebase Analytics instance with the appId {$id}  already exists. Only one Firebase Analytics instance can be created for each appId.","already-initialized":"initializeAnalytics() cannot be called again with different options than those it was initially called with. It can be called again with the same options to return the existing instance, or getAnalytics() can be used to get a reference to the already-initialized instance.","already-initialized-settings":"Firebase Analytics has already been initialized.settings() must be called before initializing any Analytics instanceor it will have no effect.","interop-component-reg-failed":"Firebase Analytics Interop Component failed to instantiate: {$reason}","invalid-analytics-context":"Firebase Analytics is not supported in this environment. Wrap initialization of analytics in analytics.isSupported() to prevent initialization in unsupported environments. Details: {$errorInfo}","indexeddb-unavailable":"IndexedDB unavailable or restricted in this environment. Wrap initialization of analytics in analytics.isSupported() to prevent initialization in unsupported environments. Details: {$errorInfo}","fetch-throttle":"The config fetch request timed out while in an exponential backoff state. Unix timestamp in milliseconds when fetch request throttling ends: {$throttleEndTimeMillis}.","config-fetch-failed":"Dynamic config fetch failed: [{$httpStatus}] {$responseMessage}","no-api-key":'The "apiKey" field is empty in the local Firebase config. Firebase Analytics requires this field tocontain a valid API key.',"no-app-id":'The "appId" field is empty in the local Firebase config. Firebase Analytics requires this field tocontain a valid app ID.',"no-client-id":'The "client_id" field is empty.',"invalid-gtag-resource":"Trusted Types detected an invalid gtag resource: {$gtagURL}."},ct=new Nr("analytics","Analytics",Ib);/**
 * @license
 * Copyright 2019 Google LLC
 *
 * Licensed under the Apache License, Version 2.0 (the "License");
 * you may not use this file except in compliance with the License.
 * You may obtain a copy of the License at
 *
 *   http://www.apache.org/licenses/LICENSE-2.0
 *
 * Unless required by applicable law or agreed to in writing, software
 * distributed under the License is distributed on an "AS IS" BASIS,
 * WITHOUT WARRANTIES OR CONDITIONS OF ANY KIND, either express or implied.
 * See the License for the specific language governing permissions and
 * limitations under the License.
 */function Tb(t){if(!t.startsWith(Yh)){const e=ct.create("invalid-gtag-resource",{gtagURL:t});return st.warn(e.message),""}return t}function xw(t){return Promise.all(t.map(e=>e.catch(n=>n)))}function xb(t,e){let n;return window.trustedTypes&&(n=window.trustedTypes.createPolicy(t,e)),n}function Nb(t,e){const n=xb("firebase-js-sdk-policy",{createScriptURL:Tb}),r=document.createElement("script"),i=`${Yh}?l=${t}&id=${e}`;r.src=n?n==null?void 0:n.createScriptURL(i):i,r.async=!0,document.head.appendChild(r)}function bb(t){let e=[];return Array.isArray(window[t])?e=window[t]:window[t]=e,e}async function Pb(t,e,n,r,i,s){const o=r[i];try{if(o)await e[o];else{const l=(await xw(n)).find(u=>u.measurementId===i);l&&await e[l.appId]}}catch(a){st.error(a)}t("config",i,s)}async function Rb(t,e,n,r,i){try{let s=[];if(i&&i.send_to){let o=i.send_to;Array.isArray(o)||(o=[o]);const a=await xw(n);for(const l of o){const u=a.find(h=>h.measurementId===l),d=u&&e[u.appId];if(d)s.push(d);else{s=[];break}}}s.length===0&&(s=Object.values(e)),await Promise.all(s),t("event",r,i||{})}catch(s){st.error(s)}}function Ab(t,e,n,r){async function i(s,...o){try{if(s==="event"){const[a,l]=o;await Rb(t,e,n,a,l)}else if(s==="config"){const[a,l]=o;await Pb(t,e,n,r,a,l)}else if(s==="consent"){const[a,l]=o;t("consent",a,l)}else if(s==="get"){const[a,l,u]=o;t("get",a,l,u)}else if(s==="set"){const[a]=o;t("set",a)}else t(s,...o)}catch(a){st.error(a)}}return i}function Lb(t,e,n,r,i){let s=function(...o){window[r].push(arguments)};return window[i]&&typeof window[i]=="function"&&(s=window[i]),window[i]=Ab(s,t,e,n),{gtagCore:s,wrappedGtag:window[i]}}function Ob(t){const e=window.document.getElementsByTagName("script");for(const n of Object.values(e))if(n.src&&n.src.includes(Yh)&&n.src.includes(t))return n;return null}/**
 * @license
 * Copyright 2020 Google LLC
 *
 * Licensed under the Apache License, Version 2.0 (the "License");
 * you may not use this file except in compliance with the License.
 * You may obtain a copy of the License at
 *
 *   http://www.apache.org/licenses/LICENSE-2.0
 *
 * Unless required by applicable law or agreed to in writing, software
 * distributed under the License is distributed on an "AS IS" BASIS,
 * WITHOUT WARRANTIES OR CONDITIONS OF ANY KIND, either express or implied.
 * See the License for the specific language governing permissions and
 * limitations under the License.
 */const Db=30,Mb=1e3;class jb{constructor(e={},n=Mb){this.throttleMetadata=e,this.intervalMillis=n}getThrottleMetadata(e){return this.throttleMetadata[e]}setThrottleMetadata(e,n){this.throttleMetadata[e]=n}deleteThrottleMetadata(e){delete this.throttleMetadata[e]}}const Nw=new jb;function Fb(t){return new Headers({Accept:"application/json","x-goog-api-key":t})}async function Ub(t){var e;const{appId:n,apiKey:r}=t,i={method:"GET",headers:Fb(r)},s=Cb.replace("{app-id}",n),o=await fetch(s,i);if(o.status!==200&&o.status!==304){let a="";try{const l=await o.json();!((e=l.error)===null||e===void 0)&&e.message&&(a=l.error.message)}catch{}throw ct.create("config-fetch-failed",{httpStatus:o.status,responseMessage:a})}return o.json()}async function zb(t,e=Nw,n){const{appId:r,apiKey:i,measurementId:s}=t.options;if(!r)throw ct.create("no-app-id");if(!i){if(s)return{measurementId:s,appId:r};throw ct.create("no-api-key")}const o=e.getThrottleMetadata(r)||{backoffCount:0,throttleEndTimeMillis:Date.now()},a=new Bb;return setTimeout(async()=>{a.abort()},Eb),bw({appId:r,apiKey:i,measurementId:s},o,a,e)}async function bw(t,{throttleEndTimeMillis:e,backoffCount:n},r,i=Nw){var s;const{appId:o,measurementId:a}=t;try{await Wb(r,e)}catch(l){if(a)return st.warn(`Timed out fetching this Firebase app's measurement ID from the server. Falling back to the measurement ID ${a} provided in the "measurementId" field in the local Firebase config. [${l==null?void 0:l.message}]`),{appId:o,measurementId:a};throw l}try{const l=await Ub(t);return i.deleteThrottleMetadata(o),l}catch(l){const u=l;if(!Vb(u)){if(i.deleteThrottleMetadata(o),a)return st.warn(`Failed to fetch this Firebase app's measurement ID from the server. Falling back to the measurement ID ${a} provided in the "measurementId" field in the local Firebase config. [${u==null?void 0:u.message}]`),{appId:o,measurementId:a};throw l}const d=Number((s=u==null?void 0:u.customData)===null||s===void 0?void 0:s.httpStatus)===503?dp(n,i.intervalMillis,Db):dp(n,i.intervalMillis),h={throttleEndTimeMillis:Date.now()+d,backoffCount:n+1};return i.setThrottleMetadata(o,h),st.debug(`Calling attemptFetch again in ${d} millis`),bw(t,h,r,i)}}function Wb(t,e){return new Promise((n,r)=>{const i=Math.max(e-Date.now(),0),s=setTimeout(n,i);t.addEventListener(()=>{clearTimeout(s),r(ct.create("fetch-throttle",{throttleEndTimeMillis:e}))})})}function Vb(t){if(!(t instanceof Gt)||!t.customData)return!1;const e=Number(t.customData.httpStatus);return e===429||e===500||e===503||e===504}class Bb{constructor(){this.listeners=[]}addEventListener(e){this.listeners.push(e)}abort(){this.listeners.forEach(e=>e())}}async function Hb(t,e,n,r,i){if(i&&i.global){t("event",n,r);return}else{const s=await e,o=Object.assign(Object.assign({},r),{send_to:s});t("event",n,o)}}/**
 * @license
 * Copyright 2020 Google LLC
 *
 * Licensed under the Apache License, Version 2.0 (the "License");
 * you may not use this file except in compliance with the License.
 * You may obtain a copy of the License at
 *
 *   http://www.apache.org/licenses/LICENSE-2.0
 *
 * Unless required by applicable law or agreed to in writing, software
 * distributed under the License is distributed on an "AS IS" BASIS,
 * WITHOUT WARRANTIES OR CONDITIONS OF ANY KIND, either express or implied.
 * See the License for the specific language governing permissions and
 * limitations under the License.
 */async function $b(){if(Qd())try{await Xd()}catch(t){return st.warn(ct.create("indexeddb-unavailable",{errorInfo:t==null?void 0:t.toString()}).message),!1}else return st.warn(ct.create("indexeddb-unavailable",{errorInfo:"IndexedDB is not available in this environment."}).message),!1;return!0}async function Gb(t,e,n,r,i,s,o){var a;const l=zb(t);l.then(y=>{n[y.measurementId]=y.appId,t.options.measurementId&&y.measurementId!==t.options.measurementId&&st.warn(`The measurement ID in the local Firebase config (${t.options.measurementId}) does not match the measurement ID fetched from the server (${y.measurementId}). To ensure analytics events are always sent to the correct Analytics property, update the measurement ID field in the local config or remove it from the local config.`)}).catch(y=>st.error(y)),e.push(l);const u=$b().then(y=>{if(y)return r.getId()}),[d,h]=await Promise.all([l,u]);Ob(s)||Nb(s,d.measurementId),i("js",new Date);const f=(a=o==null?void 0:o.config)!==null&&a!==void 0?a:{};return f[kb]="firebase",f.update=!0,h!=null&&(f[Sb]=h),i("config",d.measurementId,f),d.measurementId}/**
 * @license
 * Copyright 2019 Google LLC
 *
 * Licensed under the Apache License, Version 2.0 (the "License");
 * you may not use this file except in compliance with the License.
 * You may obtain a copy of the License at
 *
 *   http://www.apache.org/licenses/LICENSE-2.0
 *
 * Unless required by applicable law or agreed to in writing, software
 * distributed under the License is distributed on an "AS IS" BASIS,
 * WITHOUT WARRANTIES OR CONDITIONS OF ANY KIND, either express or implied.
 * See the License for the specific language governing permissions and
 * limitations under the License.
 */class Kb{constructor(e){this.app=e}_delete(){return delete fs[this.app.options.appId],Promise.resolve()}}let fs={},Sm=[];const km={};let bc="dataLayer",qb="gtag",Em,Pw,Cm=!1;function Yb(){const t=[];if(Yd()&&t.push("This is a browser extension environment."),cv()||t.push("Cookies are not available."),t.length>0){const e=t.map((r,i)=>`(${i+1}) ${r}`).join(" "),n=ct.create("invalid-analytics-context",{errorInfo:e});st.warn(n.message)}}function Qb(t,e,n){Yb();const r=t.options.appId;if(!r)throw ct.create("no-app-id");if(!t.options.apiKey)if(t.options.measurementId)st.warn(`The "apiKey" field is empty in the local Firebase config. This is needed to fetch the latest measurement ID for this Firebase app. Falling back to the measurement ID ${t.options.measurementId} provided in the "measurementId" field in the local Firebase config.`);else throw ct.create("no-api-key");if(fs[r]!=null)throw ct.create("already-exists",{id:r});if(!Cm){bb(bc);const{wrappedGtag:s,gtagCore:o}=Lb(fs,Sm,km,bc,qb);Pw=s,Em=o,Cm=!0}return fs[r]=Gb(t,Sm,km,e,Em,bc,n),new Kb(t)}function Xb(t=Zd()){t=je(t);const e=br(t,Ja);return e.isInitialized()?e.getImmediate():Jb(t)}function Jb(t,e={}){const n=br(t,Ja);if(n.isInitialized()){const i=n.getImmediate();if(Ms(e,n.getOptions()))return i;throw ct.create("already-initialized")}return n.initialize({options:e})}async function Zb(){if(Yd()||!cv()||!Qd())return!1;try{return await Xd()}catch{return!1}}function eP(t,e,n,r){t=je(t),Hb(Pw,fs[t.app.options.appId],e,n,r).catch(i=>st.error(i))}const Im="@firebase/analytics",Tm="0.10.8";function tP(){$t(new Ft(Ja,(e,{options:n})=>{const r=e.getProvider("app").getImmediate(),i=e.getProvider("installations-internal").getImmediate();return Qb(r,i,n)},"PUBLIC")),$t(new Ft("analytics-internal",t,"PRIVATE")),wt(Im,Tm),wt(Im,Tm,"esm2017");function t(e){try{const n=e.getProvider(Ja).getImmediate();return{logEvent:(r,i,s)=>eP(n,r,i,s)}}catch(n){throw ct.create("interop-component-reg-failed",{reason:n})}}}tP();const Qh={apiKey:"AIzaSyAfL6z1wyRAmI07-cDb11cLf1s-6hCSIvM",authDomain:"myapp-59c7a.firebaseapp.com",databaseURL:"https://myapp-59c7a-default-rtdb.firebaseio.com",projectId:"myapp-59c7a",storageBucket:"myapp-59c7a.firebasestorage.app",messagingSenderId:"367383957201",appId:"1:367383957201:web:3d87ce87ffe814dcfffff0",measurementId:"G-06Z7472FD7"},nP="YWJkdWxsYS5yZW5nYXIzQGdtYWlsLmNvbQ==",rP=t=>{try{return atob(t)}catch{return""}};rP(nP);let Or=null,iP=null,sP=null,oP=null,xm=null;try{Or=Ru().length>0?Ru()[0]:_l(Qh),iP=dh(Or),sP=lw(Or),typeof window<"u"&&Or&&Zb().then(t=>{t&&Or&&(oP=Xb(Or))}).catch(()=>{})}catch(t){xm=t instanceof Error?t.message:String(t),console.warn("Firebase initialization note:",xm)}const aP="tafteshok@gmail.com",Nm="ayoubi_drugs",Rw="drugs.ayoubi.site";let Dr=null,jo=null,Fo=null;function ue(){if(Dr&&jo&&Fo)return{app:Dr,auth:jo,db:Fo};try{return Dr=Ru().find(t=>t.name===Nm)||_l(Qh,Nm),jo=dh(Dr),Fo=lw(Dr),{app:Dr,auth:jo,db:Fo}}catch(t){return console.warn("Drugs Firebase init failed:",t),null}}function lP(t){return!!t&&t.trim().toLowerCase()===aP}function Ml(t){return t.trim().toLowerCase().replace(/\s+/g,"").replace(/[^a-z0-9._-]/g,"")}function Aw(t){const e=t.trim().toLowerCase();return e.includes("@")?e:`${Ml(e)||e}@${Rw}`}function Lw(t,e){return e.length>=6?e:`adp:${t}:${e}`}function Za(t){const e=typeof crypto<"u"&&typeof crypto.randomUUID=="function"?crypto.randomUUID().slice(0,12):Math.random().toString(36).slice(2,12);return`${t}_${Date.now()}_${e}`}function Ow(){if(typeof navigator>"u")return"Unknown Device";const t=navigator.userAgent,e=/Android/i.test(t)?"Android":/iPhone|iPad|iPod/i.test(t)?"iOS":/Windows/i.test(t)?"Windows":/Mac OS X/i.test(t)?"macOS":/Linux/i.test(t)?"Linux":"Device",n=/Edg\//i.test(t)?"Edge":/Chrome\//i.test(t)&&!/Edg\//i.test(t)?"Chrome":/Firefox\//i.test(t)?"Firefox":/Safari\//i.test(t)&&!/Chrome\//i.test(t)?"Safari":"Browser";return`${e} · ${n}`}function ps(t,e=!1){const n=t.trim();if(!n)return"";try{const r=new URL(n);if(e){if(r.protocol!=="https:")return""}else if(r.protocol!=="http:"&&r.protocol!=="https:")return"";return r.toString().replace(/\/+$/,"")}catch{return""}}function cP(t,e){if(t==null||e===null||e===void 0)return!0;const n=new Date().getHours();return t===e?!0:t<e?n>=t&&n<e:n>=t||n<e}function uP(t){const e=ue();return e?fI(e.auth,t):(t(null),()=>{})}async function dP(){const t=ue();if(!(t!=null&&t.auth.currentUser))return null;try{return await t.auth.currentUser.getIdToken(!1)}catch{return null}}async function hP(t,e){const n=ue();if(!n)throw new Error("unavailable");const r=t.trim().toLowerCase(),i=r.includes("@"),s=Aw(r),o=i?e:Lw(Ml(r),e);return(await uI(n.auth,s,o)).user}async function fP(){const t=ue();if(!t)throw new Error("unavailable");const e=new Qt;return e.setCustomParameters({prompt:"select_account"}),(await LI(t.auth,e)).user}async function pP(t){const e=ue();if(!e)throw new Error("unavailable");await lI(e.auth,t.trim().toLowerCase())}async function Uo(){const t=ue();t&&await Fv(t.auth)}function mP(t,e){var r;const n=((r=ke[t])==null?void 0:r.defaultPermissions)||ke.viewer.defaultPermissions;return{canLaunchWorkspace:(e==null?void 0:e.canLaunchWorkspace)??n.canLaunchWorkspace,canEmbeddedView:(e==null?void 0:e.canEmbeddedView)??n.canEmbeddedView,canSales:(e==null?void 0:e.canSales)??n.canSales,canInventory:(e==null?void 0:e.canInventory)??n.canInventory,canPurchasing:(e==null?void 0:e.canPurchasing)??n.canPurchasing,canFinance:(e==null?void 0:e.canFinance)??n.canFinance,canReports:(e==null?void 0:e.canReports)??n.canReports,canExport:(e==null?void 0:e.canExport)??n.canExport,canViewAudit:(e==null?void 0:e.canViewAudit)??n.canViewAudit,canManageSessions:(e==null?void 0:e.canManageSessions)??n.canManageSessions}}async function gP(t){const e=(t.email||"").trim().toLowerCase();if(lP(e))return{ok:!0,profile:{uid:t.uid,username:e.split("@")[0]||"admin",email:e,name:t.displayName||"Administrator",isRootAdmin:!0,role:"root_admin",active:!0,sessionVersion:1,permissions:{...Nk}}};const n=ue();if(!n)return{ok:!1,reason:"unauthorized"};try{const[r,i,s]=await Promise.all([oi(q(n.db,`drugs/staff_by_uid/${t.uid}`)),oi(q(n.db,"drugs/vault/systemLocked")).catch(()=>null),oi(q(n.db,"drugs/vault/lockMessage")).catch(()=>null)]);if(!r.exists())return{ok:!1,reason:"unauthorized"};const o=r.val();if(o.active!==!0)return{ok:!1,reason:"blocked",message:o.blockedReason||void 0};if(i&&i.exists()&&i.val()===!0)return{ok:!1,reason:"locked",message:String((s==null?void 0:s.val())||"")};if(!cP(o.shiftStartHour,o.shiftEndHour))return{ok:!1,reason:"shift"};const a=ke[o.role]?o.role:"viewer",l=mP(a,o.permissions);return{ok:!0,profile:{uid:t.uid,username:o.username||e.replace(`@${Rw}`,""),email:o.email||e,name:o.name||o.username||"User",isRootAdmin:!1,role:a,active:!0,sessionVersion:Number(o.sessionVersion||1),permissions:l,shiftStartHour:o.shiftStartHour??null,shiftEndHour:o.shiftEndHour??null}}}catch{return{ok:!1,reason:"unauthorized"}}}async function Le(t,e,n){const r=ue();if(!r)return;const i=Za("log"),s={id:i,action:e,actorUid:t.uid,actorName:t.name,actorUsername:t.username,actorRole:t.role,targetName:(n==null?void 0:n.targetName)||"",detail:(n==null?void 0:n.detail)||"",deviceLabel:Ow(),timestamp:Date.now()};try{await Qn(q(r.db,`drugs/audit_logs/${i}`),s)}catch{}}async function yP(t,e){const n=ue();if(!n)return;const r={uid:t.uid,sessionId:e,name:t.name,username:t.username,role:t.role,deviceLabel:Ow(),startedAt:Date.now(),lastSeenAt:Date.now(),revoked:!1};try{await Qn(q(n.db,`drugs/sessions/${t.uid}`),r),t.isRootAdmin||await Er(q(n.db,`drugs/staff_by_uid/${t.uid}`),{lastLoginAt:Date.now()}).catch(()=>{})}catch{}}async function vP(t,e){const n=ue();if(n)try{await Er(q(n.db,`drugs/sessions/${t}`),{sessionId:e,lastSeenAt:Date.now()})}catch{}}async function bm(t){const e=ue();if(e)try{await qs(q(e.db,`drugs/sessions/${t}`))}catch{}}function _P(t,e,n){const r=ue();if(!r)return()=>{};const i=[];return t.isRootAdmin||(i.push(xt(q(r.db,`drugs/staff_by_uid/${t.uid}`),s=>{if(!s.exists()){n("blocked");return}const o=s.val();if(o.active!==!0){n("blocked");return}Number(o.sessionVersion||1)!==t.sessionVersion&&n("revoked")})),i.push(xt(q(r.db,"drugs/vault/systemLocked"),s=>{s.exists()&&s.val()===!0&&n("locked")}))),i.push(xt(q(r.db,`drugs/sessions/${t.uid}`),s=>{if(!s.exists())return;const o=s.val();(o.revoked===!0||o.sessionId&&o.sessionId!==e&&!t.isRootAdmin)&&n("revoked")})),()=>i.forEach(s=>s())}function wP(t,e){const n=ue();if(!n)return()=>{};const r=[];if(r.push(xt(q(n.db,"drugs/settings"),i=>{i.exists()?e.onSettings({...Os,...i.val()}):e.onSettings(Os)},()=>{})),t.isRootAdmin)r.push(xt(q(n.db,"drugs/vault"),i=>{e.onVaultMeta(i.exists()?i.val():Ls)},()=>{}));else{const i=["systemLocked","lockMessage","idleLockMinutes","watermarkEnabled","mode","allowDirectLan"];let s={...Ls};i.forEach(o=>{r.push(xt(q(n.db,`drugs/vault/${o}`),a=>{s={...s,[o]:a.val()},e.onVaultMeta(s)},()=>{}))}),t.permissions.canLaunchWorkspace&&r.push(xt(q(n.db,"drugs/vault/proxyOrigin"),o=>{s={...s,proxyOrigin:String(o.val()||"")},e.onVaultMeta(s)},()=>{}))}return r.push(xt(q(n.db,"drugs/announcements"),i=>{const s=i.val();if(!s||typeof s!="object"){e.onAnnouncements([]);return}const o=Object.values(s).filter(a=>!!a&&typeof a=="object"&&!!a.id).sort((a,l)=>(l.createdAt||0)-(a.createdAt||0));e.onAnnouncements(o)},()=>{})),e.onStaff&&(t.isRootAdmin||t.permissions.canManageSessions)&&r.push(xt(q(n.db,"drugs/staff_by_uid"),i=>{var a,l;const s=i.val();if(!s||typeof s!="object"){(a=e.onStaff)==null||a.call(e,[]);return}const o=Object.values(s).filter(u=>!!u&&typeof u=="object"&&!!u.uid).sort((u,d)=>(d.createdAt||0)-(u.createdAt||0));(l=e.onStaff)==null||l.call(e,o)},()=>{})),e.onSessions&&(t.isRootAdmin||t.permissions.canManageSessions)&&r.push(xt(q(n.db,"drugs/sessions"),i=>{var a,l;const s=i.val();if(!s||typeof s!="object"){(a=e.onSessions)==null||a.call(e,[]);return}const o=Object.values(s).filter(u=>!!u&&typeof u=="object"&&!!u.uid&&u.revoked!==!0).sort((u,d)=>(d.lastSeenAt||0)-(u.lastSeenAt||0));(l=e.onSessions)==null||l.call(e,o)},()=>{})),e.onAudit&&(t.isRootAdmin||t.permissions.canViewAudit)&&r.push(xt(q(n.db,"drugs/audit_logs"),i=>{var a,l;const s=i.val();if(!s||typeof s!="object"){(a=e.onAudit)==null||a.call(e,[]);return}const o=Object.values(s).filter(u=>!!u&&typeof u=="object"&&!!u.id).sort((u,d)=>(d.timestamp||0)-(u.timestamp||0)).slice(0,400);(l=e.onAudit)==null||l.call(e,o)},()=>{})),()=>r.forEach(i=>i())}async function SP(t,e){if(!t.isRootAdmin&&!t.permissions.canLaunchWorkspace)return null;const n=ue();if(!n)return null;if((e.mode==="lan_handoff"?"lan_handoff":"proxy")==="proxy"){const o=await oi(q(n.db,"drugs/vault/proxyOrigin")).catch(()=>null),a=ps(String((o==null?void 0:o.val())||e.proxyOrigin||""),!0);if(a)return{url:a,mode:"proxy"};if(t.isRootAdmin||e.allowDirectLan===!0){const l=await oi(q(n.db,"drugs/vault/directEndpoint")).catch(()=>null),u=ps(String((l==null?void 0:l.val())||""),!1);if(u)return{url:u,mode:"lan_handoff"}}return null}if(!t.isRootAdmin&&e.allowDirectLan!==!0)return null;const i=await oi(q(n.db,"drugs/vault/directEndpoint")).catch(()=>null),s=ps(String((i==null?void 0:i.val())||""),!1);return s?{url:s,mode:"lan_handoff"}:null}async function kP(t){const e=Ml(t.username);if(!e||e.length<2)throw new Error("Username must be at least 2 characters (a-z, 0-9).");if(!t.password||t.password.length<3)throw new Error("Password must be at least 3 characters.");const n=ue();if(!n)throw new Error("Firebase unavailable");const r=Aw(e),i=Lw(e,t.password),s=_l(Qh,`drugs_creator_${Date.now()}`);try{const o=dh(s),l={uid:(await cI(o,r,i)).user.uid,username:e,email:r,name:t.name.trim()||e,phone:(t.phone||"").trim(),note:(t.note||"").trim(),role:t.role,active:!0,sessionVersion:1,permissions:{...t.permissions},shiftStartHour:t.shiftStartHour??null,shiftEndHour:t.shiftEndHour??null,createdAt:Date.now(),updatedAt:Date.now()};return await Fv(o).catch(()=>{}),await Qn(q(n.db,`drugs/staff_by_uid/${l.uid}`),l),l}finally{await JE(s).catch(()=>{})}}async function EP(t){const e=ue();if(!e)throw new Error("Firebase unavailable");await Qn(q(e.db,`drugs/staff_by_uid/${t.uid}`),{...t,updatedAt:Date.now()})}async function Pm(t,e,n){const r=ue();if(!r)throw new Error("Firebase unavailable");const i=(Number(t.sessionVersion)||1)+1;await Er(q(r.db,`drugs/staff_by_uid/${t.uid}`),{active:!e,sessionVersion:i,blockedReason:e?(n||"").trim():"",blockedAt:e?Date.now():null,updatedAt:Date.now()}),e&&await Er(q(r.db,`drugs/sessions/${t.uid}`),{revoked:!0}).catch(()=>{})}async function Qu(t,e=1){const n=ue();if(!n)throw new Error("Firebase unavailable");await Er(q(n.db,`drugs/sessions/${t}`),{revoked:!0}).catch(()=>{}),await Er(q(n.db,`drugs/staff_by_uid/${t}`),{sessionVersion:e+1,updatedAt:Date.now()}).catch(()=>{})}async function CP(t){const e=ue();if(!e)throw new Error("Firebase unavailable");await qs(q(e.db,`drugs/sessions/${t}`)).catch(()=>{}),await qs(q(e.db,`drugs/staff_by_uid/${t}`))}async function IP(t,e,n){const r=ue();if(!r)throw new Error("Firebase unavailable");const i={mode:t.mode==="lan_handoff"?"lan_handoff":"proxy",proxyOrigin:ps(t.proxyOrigin||"",!0),directEndpoint:ps(t.directEndpoint||"",!1),allowDirectLan:t.allowDirectLan===!0,systemLocked:t.systemLocked===!0,lockMessage:(t.lockMessage||"").trim(),idleLockMinutes:Math.max(0,Math.min(120,Number(t.idleLockMinutes)||0)),watermarkEnabled:t.watermarkEnabled!==!1,updatedAt:Date.now(),updatedBy:n};await Qn(q(r.db,"drugs/vault"),i),await Qn(q(r.db,"drugs/settings"),{portalName:e.portalName.trim()||Os.portalName,organizationName:e.organizationName.trim()||Os.organizationName})}async function TP(t,e){const n=ue();if(!n)throw new Error("Firebase unavailable");await Er(q(n.db,"drugs/vault"),{systemLocked:t,lockMessage:e.trim(),updatedAt:Date.now()})}async function xP(t,e,n){const r=ue();if(!r)throw new Error("Firebase unavailable");const i={id:Za("ann"),title:t.trim(),body:e.trim(),createdAt:Date.now(),createdByName:n};return await Qn(q(r.db,`drugs/announcements/${i.id}`),i),i}async function NP(t){const e=ue();if(!e)throw new Error("Firebase unavailable");await qs(q(e.db,`drugs/announcements/${t}`))}async function bP(){const t=ue();if(!t)throw new Error("Firebase unavailable");await qs(q(t.db,"drugs/audit_logs"))}const PP=5,RP=30,AP=({t,lang:e,setLang:n,theme:r,toggleTheme:i,portalName:s,externalError:o,onClearExternalError:a,installButtonVisible:l,onInstallClick:u})=>{const[d,h]=E.useState(""),[f,y]=E.useState(""),[_,v]=E.useState(!1),[k,m]=E.useState(!1),[p,g]=E.useState(null),[S,x]=E.useState(null),[P,b]=E.useState(0),[N,z]=E.useState(0);E.useEffect(()=>{if(N<=0)return;const V=window.setInterval(()=>{z(D=>D>1?D-1:0)},1e3);return()=>window.clearInterval(V)},[N]);const O=p||o,W=V=>{const D=(V==null?void 0:V.code)||"";return D==="auth/too-many-requests"?t.errTooManyAttempts:D==="auth/invalid-credential"||D==="auth/wrong-password"||D==="auth/user-not-found"||D==="auth/invalid-email"?t.errInvalidCreds:D==="auth/user-disabled"?t.errBlockedAccount:t.errGeneric},ne=async V=>{if(V.preventDefault(),!(k||N>0)){if(g(null),x(null),a(),!d.trim()||!f){g(t.errInvalidCreds);return}m(!0);try{await hP(d,f),b(0)}catch(D){const ft=P+1;b(ft),ft>=PP?(z(RP),b(0),g(t.errTooManyAttempts)):g(W(D))}finally{m(!1)}}},X=async()=>{if(!(k||N>0)){g(null),x(null),a(),m(!0);try{await fP()}catch(V){const D=(V==null?void 0:V.code)||"";D!=="auth/popup-closed-by-user"&&D!=="auth/cancelled-popup-request"&&g(W(V))}finally{m(!1)}}},ve=async()=>{const V=d.trim().toLowerCase();if(!V.includes("@")){g(t.loginIdPlaceholder);return}m(!0),g(null);try{await pP(V),x(t.resetSent)}catch{g(t.errGeneric)}finally{m(!1)}};return c.jsxs("div",{className:"dg-auth-page",children:[c.jsxs("div",{className:"dg-auth-topbar",children:[c.jsx("div",{className:"dg-seg",role:"group","aria-label":"Language",children:["ku","ar","en"].map(V=>c.jsx("button",{type:"button",className:e===V?"active":"",onClick:()=>n(V),children:V==="ku"?"کوردی":V==="ar"?"عربي":"EN"},V))}),c.jsxs("div",{style:{display:"flex",alignItems:"center",gap:8},children:[l&&c.jsxs("button",{type:"button",className:"dg-btn dg-btn-secondary dg-btn-sm",onClick:u,children:[c.jsx(Yy,{size:15}),c.jsx("span",{children:t.installApp})]}),c.jsx("button",{type:"button",className:"dg-icon-btn",onClick:i,"aria-label":r==="dark"?t.lightMode:t.darkMode,title:r==="dark"?t.lightMode:t.darkMode,children:r==="dark"?c.jsx(ev,{size:18}):c.jsx(Jy,{size:18})})]})]}),c.jsxs("main",{className:"dg-auth-card",children:[c.jsxs("div",{style:{display:"flex",alignItems:"center",gap:12},children:[c.jsx("div",{className:"dg-brand-mark","aria-hidden":"true",children:c.jsx(ku,{size:22})}),c.jsxs("div",{style:{minWidth:0},children:[c.jsx("div",{style:{fontWeight:700,fontSize:"1.1rem",lineHeight:1.2},children:s}),t.portalSubtitle&&t.portalSubtitle!==s&&c.jsx("div",{style:{fontSize:"0.8rem",color:"var(--dg-text-soft)"},children:t.portalSubtitle})]})]}),c.jsx("h1",{className:"dg-auth-title",children:t.loginHeading}),c.jsx("p",{className:"dg-auth-sub",children:t.loginSub}),O&&c.jsxs("div",{className:"dg-alert dg-alert-danger",style:{marginBottom:16},role:"alert",children:[c.jsx(pi,{size:16,style:{flexShrink:0,marginTop:2}}),c.jsxs("span",{children:[O,N>0?` (${t.cooldownWait}: ${N}s)`:""]})]}),S&&c.jsx("div",{className:"dg-alert dg-alert-ok",style:{marginBottom:16},children:c.jsx("span",{children:S})}),c.jsxs("form",{onSubmit:ne,autoComplete:"off",children:[c.jsxs("div",{className:"dg-field",children:[c.jsx("label",{className:"dg-label",htmlFor:"dg-login-id",children:t.loginIdLabel}),c.jsx("input",{id:"dg-login-id",className:"dg-input",type:"text",dir:"ltr",autoComplete:"username",placeholder:t.loginIdPlaceholder,value:d,onChange:V=>h(V.target.value),disabled:k||N>0,required:!0})]}),c.jsxs("div",{className:"dg-field",children:[c.jsx("label",{className:"dg-label",htmlFor:"dg-login-pw",children:t.passwordLabel}),c.jsxs("div",{className:"dg-input-wrap",children:[c.jsx("input",{id:"dg-login-pw",className:"dg-input",type:_?"text":"password",dir:"ltr",autoComplete:"current-password",placeholder:t.passwordPlaceholder,value:f,onChange:V=>y(V.target.value),disabled:k||N>0,required:!0}),c.jsx("button",{type:"button",className:"dg-input-eye",onClick:()=>v(V=>!V),"aria-label":_?t.hidePassword:t.showPassword,children:_?c.jsx(Qy,{size:17}):c.jsx(Xy,{size:17})})]})]}),c.jsx("button",{type:"submit",className:"dg-btn dg-btn-primary dg-btn-block",disabled:k||N>0,children:k?t.signingIn:N>0?`${t.cooldownWait} (${N}s)`:t.signInBtn})]}),c.jsxs("div",{style:{display:"flex",alignItems:"center",gap:10,margin:"18px 0"},children:[c.jsx("div",{style:{flex:1,height:1,background:"var(--dg-border)"}}),c.jsx("span",{style:{fontSize:"0.78rem",color:"var(--dg-text-soft)"},children:"•"}),c.jsx("div",{style:{flex:1,height:1,background:"var(--dg-border)"}})]}),c.jsxs("button",{type:"button",className:"dg-btn dg-btn-secondary dg-btn-block",onClick:X,disabled:k||N>0,children:[c.jsxs("svg",{width:"17",height:"17",viewBox:"0 0 24 24","aria-hidden":"true",children:[c.jsx("path",{fill:"#4285F4",d:"M23.5 12.27c0-.79-.07-1.54-.2-2.27H12v4.3h6.45a5.52 5.52 0 0 1-2.39 3.62v3h3.87c2.26-2.08 3.57-5.15 3.57-8.65Z"}),c.jsx("path",{fill:"#34A853",d:"M12 24c3.24 0 5.95-1.07 7.93-2.9l-3.87-3c-1.07.72-2.44 1.15-4.06 1.15-3.13 0-5.78-2.11-6.72-4.95H1.28v3.1A12 12 0 0 0 12 24Z"}),c.jsx("path",{fill:"#FBBC05",d:"M5.28 14.3a7.2 7.2 0 0 1 0-4.6V6.6H1.28a12 12 0 0 0 0 10.8l4-3.1Z"}),c.jsx("path",{fill:"#EA4335",d:"M12 4.75c1.76 0 3.34.61 4.58 1.8l3.43-3.43C17.95 1.19 15.24 0 12 0A12 12 0 0 0 1.28 6.6l4 3.1C6.22 6.86 8.87 4.75 12 4.75Z"})]}),c.jsx("span",{children:t.signInGoogle})]}),d.includes("@")&&c.jsx("div",{style:{marginTop:14,textAlign:"center"},children:c.jsx("button",{type:"button",className:"dg-btn dg-btn-ghost dg-btn-sm",onClick:ve,disabled:k,children:t.forgotPassword})})]})]})},LP=({t,profile:e,vaultMeta:n,onGoVault:r,showToast:i})=>{const[s,o]=E.useState(!1),[a,l]=E.useState(null),[u,d]=E.useState(!1),[h,f]=E.useState(!1),[y,_]=E.useState(0),[v,k]=E.useState(!1),[m,p]=E.useState(()=>new Date().toLocaleTimeString([],{hour:"2-digit",minute:"2-digit"})),g=e.isRootAdmin||e.permissions.canLaunchWorkspace,S=e.isRootAdmin||e.permissions.canEmbeddedView,x=n.watermarkEnabled!==!1;E.useEffect(()=>()=>{l(null),d(!1)},[]),E.useEffect(()=>{if(!u)return;const W=window.setInterval(()=>{p(new Date().toLocaleTimeString([],{hour:"2-digit",minute:"2-digit"}))},3e4);return()=>window.clearInterval(W)},[u]);const P=async W=>{if(!g){await Le(e,"workspace_blocked",{detail:"No launch permission"}),i(t.noLaunchPerm);return}o(!0);try{const ne=await SP(e,n);if(!ne){l(null),d(!1),i(t.workspaceNotConfigured);return}if(ne.mode==="proxy"){const X=await dP();if(X){const ve=await fetch(`${ne.url}/__gw/session`,{method:"POST",headers:{Authorization:`Bearer ${X}`},credentials:"include"}).catch(()=>null);if(ve&&ve.status===403){l(null),d(!1),i(t.errBlockedAccount);return}if(ve&&ve.status===401){l(null),d(!1),i(t.errNotAuthorized);return}}}if(l(ne),await Le(e,"workspace_open",{detail:ne.mode==="proxy"?"Masked proxy gateway":"LAN handoff"}),ne.mode==="proxy"&&W==="embed"&&S)d(!0);else if(ne.mode==="lan_handoff")k(!0);else{const X=document.createElement("a");X.href=ne.url,X.target="_blank",X.rel="noopener noreferrer",document.body.appendChild(X),X.click(),X.remove()}}finally{o(!1)}},b=()=>{if(!a)return;const W=document.createElement("a");W.href=a.url,W.target="_blank",W.rel="noopener noreferrer",document.body.appendChild(W),W.click(),W.remove(),k(!1),l(null)};if(!g)return c.jsx("section",{className:"dg-panel",children:c.jsxs("div",{className:"dg-alert dg-alert-warn",children:[c.jsx(pi,{size:18,style:{flexShrink:0,marginTop:2}}),c.jsx("span",{children:t.noLaunchPerm})]})});const N=!!n.proxyOrigin,z=(n.mode||"proxy")==="proxy",O=`${e.name} · @${e.username} · ${m}`;return c.jsxs("div",{style:{display:"flex",flexDirection:"column",gap:16},children:[c.jsxs("section",{className:"dg-panel",children:[c.jsxs("div",{className:"dg-panel-header",children:[c.jsxs("div",{children:[c.jsx("h2",{className:"dg-panel-title",children:t.workspaceTitle}),c.jsx("p",{className:"dg-panel-sub",children:z?t.workspaceProxyHint:t.workspaceLanNotice})]}),c.jsxs("div",{style:{display:"flex",flexWrap:"wrap",gap:8},children:[z&&N&&S&&c.jsxs("button",{type:"button",className:"dg-btn dg-btn-primary",onClick:()=>u?d(!1):P("embed"),disabled:s,children:[c.jsx(lp,{size:16}),c.jsx("span",{children:u?t.workspaceHidePreview:t.workspaceShowPreview})]}),c.jsxs("button",{type:"button",className:z&&N&&S?"dg-btn dg-btn-secondary":"dg-btn dg-btn-primary",onClick:()=>P("external"),disabled:s,children:[c.jsx(Na,{size:16}),c.jsx("span",{children:t.workspaceLaunchNewTab})]}),u&&c.jsxs(c.Fragment,{children:[c.jsx("button",{type:"button",className:"dg-icon-btn",onClick:()=>_(W=>W+1),title:t.workspaceReload,"aria-label":t.workspaceReload,children:c.jsx(_k,{size:16})}),c.jsx("button",{type:"button",className:"dg-icon-btn",onClick:()=>f(W=>!W),title:h?t.workspaceExitFullscreen:t.workspaceFullscreen,"aria-label":h?t.workspaceExitFullscreen:t.workspaceFullscreen,children:h?c.jsx(ap,{size:16}):c.jsx(yk,{size:16})})]})]})]}),c.jsxs("div",{className:"dg-alert",style:{fontSize:"0.84rem"},children:[c.jsx(lp,{size:16,style:{color:"var(--dg-accent)",flexShrink:0,marginTop:2}}),c.jsxs("div",{children:[c.jsx("div",{children:t.workspaceSecurityNote}),!N&&z&&c.jsxs("div",{style:{marginTop:6,color:"var(--dg-warn)"},children:[t.workspaceNotConfigured," ",e.isRootAdmin&&c.jsx("button",{type:"button",className:"dg-btn dg-btn-ghost dg-btn-sm",style:{padding:"0 6px",minHeight:"auto",color:"var(--dg-accent-text)",textDecoration:"underline"},onClick:r,children:t.navVault})]})]})]})]}),u&&(a==null?void 0:a.mode)==="proxy"&&c.jsxs("div",{className:`dg-frame-shell ${h?"fullscreen":""}`,children:[h&&c.jsxs("button",{type:"button",className:"dg-btn dg-btn-secondary dg-btn-sm",style:{position:"absolute",top:12,insetInlineEnd:12,zIndex:10},onClick:()=>f(!1),children:[c.jsx(ap,{size:14}),c.jsx("span",{children:t.workspaceExitFullscreen})]}),x&&c.jsx("div",{className:"dg-watermark-layer","aria-hidden":"true",children:Array.from({length:9}).map((W,ne)=>c.jsx("span",{children:O},ne))}),c.jsx("iframe",{src:a.url,title:t.workspaceTitle,referrerPolicy:"no-referrer",allow:"fullscreen; clipboard-read; clipboard-write",sandbox:"allow-forms allow-scripts allow-same-origin allow-popups allow-downloads allow-modals"},y)]}),v&&c.jsx("div",{className:"dg-modal-backdrop",role:"dialog","aria-modal":"true",children:c.jsxs("div",{className:"dg-modal dg-modal-sm",children:[c.jsxs("div",{className:"dg-modal-header",children:[c.jsx("h3",{className:"dg-modal-title",children:t.workspaceDirectOpenConfirm}),c.jsx("button",{type:"button",className:"dg-icon-btn",onClick:()=>{k(!1),l(null)},"aria-label":t.close,children:c.jsx(zn,{size:16})})]}),c.jsx("p",{className:"dg-panel-sub",style:{marginBottom:0},children:t.workspaceDirectOpenWarning}),c.jsxs("div",{className:"dg-modal-footer",children:[c.jsx("button",{type:"button",className:"dg-btn dg-btn-secondary",onClick:()=>{k(!1),l(null)},children:t.cancel}),c.jsxs("button",{type:"button",className:"dg-btn dg-btn-primary",onClick:b,children:[c.jsx(Na,{size:16}),c.jsx("span",{children:t.confirm})]})]})]})})]})},OP={canLaunchWorkspace:"permCanLaunchWorkspace",canEmbeddedView:"permCanEmbeddedView",canSales:"permCanSales",canInventory:"permCanInventory",canPurchasing:"permCanPurchasing",canFinance:"permCanFinance",canReports:"permCanReports",canExport:"permCanExport",canViewAudit:"permCanViewAudit",canManageSessions:"permCanManageSessions"};function DP(t){if(!t)return"";try{return new Date(t).toLocaleString(void 0,{year:"numeric",month:"short",day:"numeric",hour:"2-digit",minute:"2-digit"})}catch{return""}}const MP=({t,profile:e,staff:n,sessions:r,showToast:i})=>{const[s,o]=E.useState(""),[a,l]=E.useState("all"),[u,d]=E.useState("all"),[h,f]=E.useState(!1),[y,_]=E.useState(null),[v,k]=E.useState(!1),[m,p]=E.useState(null),[g,S]=E.useState(""),[x,P]=E.useState(""),[b,N]=E.useState(""),[z,O]=E.useState(""),[W,ne]=E.useState(""),[X,ve]=E.useState("cashier"),[V,D]=E.useState({...ke.cashier.defaultPermissions}),[ft,R]=E.useState(""),[F,U]=E.useState(""),[Y,C]=E.useState(null),[Qe,Xe]=E.useState(""),[pt,Ve]=E.useState(null),_n=E.useMemo(()=>{const w=Date.now()-3e5,$=new Set;return r.forEach(Se=>{!Se.revoked&&Se.lastSeenAt>=w&&$.add(Se.uid)}),$},[r]),ho=E.useMemo(()=>{const w=s.trim().toLowerCase();return n.filter($=>{if(a!=="all"&&$.role!==a||u==="active"&&$.active!==!0||u==="blocked"&&$.active===!0)return!1;if(!w)return!0;const Se=ke[$.role]?String(t[ke[$.role].labelKey]):$.role;return($.name||"").toLowerCase().includes(w)||($.username||"").toLowerCase().includes(w)||($.phone||"").toLowerCase().includes(w)||Se.toLowerCase().includes(w)})},[n,s,a,u,t]),Ri=()=>{_(null),S(""),P(""),N(""),O(""),ne(""),ve("cashier"),D({...ke.cashier.defaultPermissions}),R(""),U(""),p(null),f(!0)},fo=w=>{_(w),S(w.name||""),P(w.username||""),N(""),O(w.phone||""),ne(w.note||"");const $=ke[w.role]?w.role:"viewer";ve($),D({...ke[$].defaultPermissions,...w.permissions||{}}),R(w.shiftStartHour===null||w.shiftStartHour===void 0?"":String(w.shiftStartHour)),U(w.shiftEndHour===null||w.shiftEndHour===void 0?"":String(w.shiftEndHour)),p(null),f(!0)},po=w=>{ve(w),D({...ke[w].defaultPermissions})},Ai=w=>{D($=>({...$,[w]:!$[w]}))},Li=w=>{if(w.trim()==="")return null;const $=Number(w);return!Number.isFinite($)||$<0||$>23?null:Math.floor($)},jl=async w=>{if(w.preventDefault(),!!e.isRootAdmin){p(null),k(!0);try{const $=Li(ft),Se=Li(F);if(y)await EP({...y,name:g.trim()||y.username,phone:z.trim(),note:W.trim(),role:X,permissions:V,shiftStartHour:$,shiftEndHour:Se}),await Le(e,"user_update",{targetName:g.trim()||y.username,detail:String(t[ke[X].labelKey])}),i(t.userUpdatedOk);else{const _e=Ml(x);if(!_e||_e.length<2){p(t.usernameHint),k(!1);return}if(n.some(Dw=>Dw.username===_e)){p("Username already exists."),k(!1);return}if(b.length<3){p(t.passwordPlaceholder),k(!1);return}const go=await kP({name:g.trim()||_e,username:_e,password:b,phone:z,note:W,role:X,permissions:V,shiftStartHour:$,shiftEndHour:Se});await Le(e,"user_create",{targetName:go.name,detail:`@${go.username} · ${String(t[ke[X].labelKey])}`}),i(t.userCreatedOk)}f(!1)}catch($){p($ instanceof Error?$.message:t.errGeneric)}finally{k(!1)}}},Fl=async()=>{if(!(!Y||!e.isRootAdmin)){k(!0);try{await Pm(Y,!0,Qe),await Le(e,"user_block",{targetName:Y.name,detail:Qe.trim()||t.blockedLabel}),i(t.blockedLabel),C(null),Xe("")}finally{k(!1)}}},Ul=async w=>{e.isRootAdmin&&(await Pm(w,!1),await Le(e,"user_unblock",{targetName:w.name}),i(t.activeLabel))},mo=async w=>{await Qu(w.uid,w.sessionVersion),await Le(e,"session_kick",{targetName:w.name}),i(t.kickSession)},A=async()=>{if(!(!pt||!e.isRootAdmin)){k(!0);try{await CP(pt.uid),await Le(e,"user_delete",{targetName:pt.name}),i(t.delete),Ve(null)}finally{k(!1)}}},Je=ke[X];return c.jsxs("div",{style:{display:"flex",flexDirection:"column",gap:16},children:[c.jsxs("section",{className:"dg-panel",children:[c.jsxs("div",{className:"dg-panel-header",children:[c.jsxs("div",{children:[c.jsx("h2",{className:"dg-panel-title",children:t.usersTitle}),c.jsx("p",{className:"dg-panel-sub",children:t.usersSubtitle})]}),e.isRootAdmin&&c.jsxs("button",{type:"button",className:"dg-btn dg-btn-primary",onClick:Ri,children:[c.jsx(Zy,{size:16}),c.jsx("span",{children:t.addUserBtn})]})]}),c.jsxs("div",{className:"dg-toolbar",style:{marginBottom:16},children:[c.jsx("input",{type:"search",className:"dg-input",placeholder:t.searchPlaceholder,value:s,onChange:w=>o(w.target.value)}),c.jsxs("select",{className:"dg-select",value:a,onChange:w=>l(w.target.value),"aria-label":t.filterRole,children:[c.jsxs("option",{value:"all",children:[t.allFilter," (",n.length,")"]}),Jo.map(w=>c.jsx("option",{value:w.id,children:t[w.labelKey]},w.id))]}),c.jsx("div",{className:"dg-seg",role:"group",children:["all","active","blocked"].map(w=>c.jsx("button",{type:"button",className:u===w?"active":"",onClick:()=>d(w),children:w==="all"?t.allFilter:w==="active"?t.activeLabel:t.blockedLabel},w))})]}),ho.length===0?c.jsx("div",{className:"dg-alert",style:{justifyContent:"center",padding:28},children:c.jsx("span",{children:t.noData})}):c.jsx("div",{className:"dg-table-wrap",children:c.jsxs("table",{className:"dg-table",children:[c.jsx("thead",{children:c.jsxs("tr",{children:[c.jsx("th",{children:t.fullNameLabel}),c.jsx("th",{children:t.roleLabel}),c.jsx("th",{children:t.securityStatus}),c.jsx("th",{children:t.lastLogin}),c.jsx("th",{style:{textAlign:"end"}})]})}),c.jsx("tbody",{children:ho.map(w=>{const $=ke[w.role]||ke.viewer,Se=_n.has(w.uid);return c.jsxs("tr",{children:[c.jsxs("td",{children:[c.jsx("div",{style:{fontWeight:700},children:w.name}),c.jsxs("div",{className:"dg-meta-line",children:[c.jsxs("span",{className:"dg-mono",children:["@",w.username]}),w.phone&&c.jsxs(c.Fragment,{children:[c.jsx("span",{className:"dg-sep",children:"·"}),c.jsx("span",{className:"dg-mono",children:w.phone})]}),Se&&c.jsxs(c.Fragment,{children:[c.jsx("span",{className:"dg-sep",children:"·"}),c.jsx("span",{className:"dg-status-text-ok",children:t.onlineNow})]})]})]}),c.jsxs("td",{children:[c.jsx("div",{style:{fontWeight:600},children:t[$.labelKey]}),w.shiftStartHour!==null&&w.shiftStartHour!==void 0&&w.shiftEndHour!==null&&w.shiftEndHour!==void 0&&c.jsxs("div",{className:"dg-meta-line dg-mono",children:[String(w.shiftStartHour).padStart(2,"0"),":00 – ",String(w.shiftEndHour).padStart(2,"0"),":00"]})]}),c.jsxs("td",{children:[c.jsx("span",{className:w.active?"dg-status-text-ok":"dg-status-text-danger",children:w.active?t.activeLabel:t.blockedLabel}),!w.active&&w.blockedReason&&c.jsx("div",{className:"dg-meta-line",children:w.blockedReason})]}),c.jsx("td",{className:"dg-num",style:{color:"var(--dg-text-soft)",fontSize:"0.82rem"},children:w.lastLoginAt?DP(w.lastLoginAt):t.neverLoggedIn}),c.jsx("td",{children:c.jsxs("div",{style:{display:"flex",justifyContent:"flex-end",gap:6,flexWrap:"wrap"},children:[e.isRootAdmin&&c.jsxs("button",{type:"button",className:"dg-btn dg-btn-secondary dg-btn-sm",onClick:()=>fo(w),children:[c.jsx(vk,{size:14}),c.jsx("span",{children:t.editBtn})]}),c.jsx("button",{type:"button",className:"dg-btn dg-btn-secondary dg-btn-sm",onClick:()=>mo(w),title:t.kickSession,children:c.jsx(As,{size:14})}),e.isRootAdmin&&(w.active?c.jsxs("button",{type:"button",className:"dg-btn dg-btn-danger-outline dg-btn-sm",onClick:()=>{C(w),Xe("")},children:[c.jsx(fk,{size:14}),c.jsx("span",{children:t.blockUser})]}):c.jsxs("button",{type:"button",className:"dg-btn dg-btn-secondary dg-btn-sm",onClick:()=>Ul(w),children:[c.jsx(pk,{size:14}),c.jsx("span",{children:t.unblockUser})]})),e.isRootAdmin&&c.jsx("button",{type:"button",className:"dg-btn dg-btn-ghost dg-btn-sm",style:{color:"var(--dg-danger)"},onClick:()=>Ve(w),"aria-label":t.deleteUser,children:c.jsx($d,{size:15})})]})})]},w.uid)})})]})})]}),c.jsxs("section",{className:"dg-panel",children:[c.jsx("h3",{className:"dg-panel-title",style:{marginBottom:10},children:t.roleLabel}),c.jsx("div",{className:"dg-list",children:Jo.map(w=>{const $=n.filter(_e=>_e.role===w.id).length,Se=Eu.filter(_e=>w.defaultPermissions[_e]).length;return c.jsxs("div",{className:"dg-list-row",children:[c.jsxs("div",{style:{minWidth:0},children:[c.jsx("div",{style:{fontWeight:700,fontSize:"0.92rem"},children:t[w.labelKey]}),c.jsx("div",{className:"dg-hint",children:t[w.descKey]})]}),c.jsxs("div",{className:"dg-meta-line dg-num",style:{flexShrink:0},children:[c.jsxs("span",{children:[$," ",t.totalStaff]}),c.jsx("span",{className:"dg-sep",children:"·"}),c.jsxs("span",{children:[Se,"/10"]})]})]},w.id)})})]}),h&&c.jsx("div",{className:"dg-modal-backdrop",role:"dialog","aria-modal":"true",children:c.jsxs("div",{className:"dg-modal",children:[c.jsxs("div",{className:"dg-modal-header",children:[c.jsx("h3",{className:"dg-modal-title",children:y?t.editUserTitle:t.createUserTitle}),c.jsx("button",{type:"button",className:"dg-icon-btn",onClick:()=>f(!1),"aria-label":t.close,children:c.jsx(zn,{size:16})})]}),m&&c.jsx("div",{className:"dg-alert dg-alert-danger",style:{marginBottom:14},children:c.jsx("span",{children:m})}),c.jsxs("form",{onSubmit:jl,children:[c.jsxs("div",{className:"dg-grid-2",children:[c.jsxs("div",{className:"dg-field",children:[c.jsx("label",{className:"dg-label",children:t.fullNameLabel}),c.jsx("input",{className:"dg-input",value:g,onChange:w=>S(w.target.value),required:!0})]}),c.jsxs("div",{className:"dg-field",children:[c.jsx("label",{className:"dg-label",children:t.usernameLabel}),c.jsx("input",{className:"dg-input",dir:"ltr",value:x,onChange:w=>P(w.target.value),disabled:!!y,required:!y}),!y&&c.jsx("span",{className:"dg-hint",children:t.usernameHint})]})]}),!y&&c.jsxs("div",{className:"dg-field",children:[c.jsx("label",{className:"dg-label",children:t.passwordLabel}),c.jsx("input",{className:"dg-input",dir:"ltr",type:"text",value:b,onChange:w=>N(w.target.value),required:!0})]}),c.jsxs("div",{className:"dg-grid-2",children:[c.jsxs("div",{className:"dg-field",children:[c.jsx("label",{className:"dg-label",children:t.phoneLabel}),c.jsx("input",{className:"dg-input",dir:"ltr",value:z,onChange:w=>O(w.target.value)})]}),c.jsxs("div",{className:"dg-field",children:[c.jsx("label",{className:"dg-label",children:t.noteLabel}),c.jsx("input",{className:"dg-input",value:W,onChange:w=>ne(w.target.value)})]})]}),c.jsxs("div",{className:"dg-field",children:[c.jsx("label",{className:"dg-label",children:t.roleLabel}),c.jsx("select",{className:"dg-select",value:X,onChange:w=>po(w.target.value),children:Jo.map(w=>c.jsx("option",{value:w.id,children:t[w.labelKey]},w.id))}),c.jsx("div",{className:"dg-role-summary",children:t[Je.descKey]})]}),c.jsxs("div",{className:"dg-grid-2",children:[c.jsxs("div",{className:"dg-field",children:[c.jsxs("label",{className:"dg-label",children:[t.shiftFrom," (0-23)"]}),c.jsx("input",{className:"dg-input",type:"number",min:0,max:23,placeholder:t.shiftOptional,value:ft,onChange:w=>R(w.target.value)})]}),c.jsxs("div",{className:"dg-field",children:[c.jsxs("label",{className:"dg-label",children:[t.shiftTo," (0-23)"]}),c.jsx("input",{className:"dg-input",type:"number",min:0,max:23,placeholder:t.shiftOptional,value:F,onChange:w=>U(w.target.value)})]})]}),c.jsxs("div",{className:"dg-field",children:[c.jsxs("div",{style:{display:"flex",alignItems:"center",justifyContent:"space-between",marginBottom:6},children:[c.jsx("span",{className:"dg-label",children:t.customPermsTitle}),c.jsxs("button",{type:"button",className:"dg-btn dg-btn-ghost dg-btn-sm",onClick:()=>D({...ke[X].defaultPermissions}),children:[c.jsx(wk,{size:13}),c.jsx("span",{children:t.resetRolePerms})]})]}),c.jsx("div",{className:"dg-perm-grid",children:Eu.map(w=>c.jsxs("label",{className:"dg-check-row",children:[c.jsx("input",{type:"checkbox",checked:V[w],onChange:()=>Ai(w)}),c.jsx("span",{children:t[OP[w]]})]},w))})]}),c.jsxs("div",{className:"dg-modal-footer",children:[c.jsx("button",{type:"button",className:"dg-btn dg-btn-secondary",onClick:()=>f(!1),children:t.cancel}),c.jsx("button",{type:"submit",className:"dg-btn dg-btn-primary",disabled:v,children:v?t.saving:t.save})]})]})]})}),Y&&c.jsx("div",{className:"dg-modal-backdrop",role:"dialog","aria-modal":"true",children:c.jsxs("div",{className:"dg-modal dg-modal-sm",children:[c.jsxs("div",{className:"dg-modal-header",children:[c.jsxs("h3",{className:"dg-modal-title",children:[t.blockUser,": ",Y.name]}),c.jsx("button",{type:"button",className:"dg-icon-btn",onClick:()=>C(null),"aria-label":t.close,children:c.jsx(zn,{size:16})})]}),c.jsxs("div",{className:"dg-field",children:[c.jsx("label",{className:"dg-label",children:t.blockReasonPrompt}),c.jsx("input",{className:"dg-input",value:Qe,onChange:w=>Xe(w.target.value)})]}),c.jsxs("div",{className:"dg-modal-footer",children:[c.jsx("button",{type:"button",className:"dg-btn dg-btn-secondary",onClick:()=>C(null),children:t.cancel}),c.jsx("button",{type:"button",className:"dg-btn dg-btn-danger",onClick:Fl,disabled:v,children:t.blockUser})]})]})}),pt&&c.jsx("div",{className:"dg-modal-backdrop",role:"dialog","aria-modal":"true",children:c.jsxs("div",{className:"dg-modal dg-modal-sm",children:[c.jsxs("div",{className:"dg-modal-header",children:[c.jsxs("h3",{className:"dg-modal-title",children:[t.deleteUser,": ",pt.name]}),c.jsx("button",{type:"button",className:"dg-icon-btn",onClick:()=>Ve(null),"aria-label":t.close,children:c.jsx(zn,{size:16})})]}),c.jsx("p",{className:"dg-panel-sub",style:{marginBottom:0},children:t.deleteUserConfirm}),c.jsxs("div",{className:"dg-modal-footer",children:[c.jsx("button",{type:"button",className:"dg-btn dg-btn-secondary",onClick:()=>Ve(null),children:t.cancel}),c.jsx("button",{type:"button",className:"dg-btn dg-btn-danger",onClick:A,disabled:v,children:t.delete})]})]})})]})},Rm={login:"actLogin",logout:"actLogout",idle_lock:"actIdleLock",workspace_open:"actWorkspaceOpen",workspace_blocked:"actWorkspaceBlocked",user_create:"actUserCreate",user_update:"actUserUpdate",user_block:"actUserBlock",user_unblock:"actUserUnblock",user_delete:"actUserDelete",session_kick:"actSessionKick",vault_update:"actVaultUpdate",system_lock:"actSystemLock",system_unlock:"actSystemUnlock",announcement_post:"actAnnouncementPost",announcement_delete:"actAnnouncementDelete"};function Am(t){try{return new Date(t).toLocaleString(void 0,{year:"numeric",month:"short",day:"numeric",hour:"2-digit",minute:"2-digit"})}catch{return""}}const jP=({t,profile:e,logs:n,sessions:r,staff:i,showToast:s})=>{const[o,a]=E.useState(""),[l,u]=E.useState(!1),d=E.useMemo(()=>{const v=o.trim().toLowerCase();return v?n.filter(k=>String(t[Rm[k.action]||"actLogin"]).toLowerCase().includes(v)||(k.actorName||"").toLowerCase().includes(v)||(k.actorUsername||"").toLowerCase().includes(v)||(k.targetName||"").toLowerCase().includes(v)||(k.detail||"").toLowerCase().includes(v)||(k.deviceLabel||"").toLowerCase().includes(v)):n},[n,o,t]),h=v=>{if(v==="root_admin")return t.roleRootAdmin;const k=ke[v];return k?t[k.labelKey]:v},f=async v=>{const k=i.find(m=>m.uid===v.uid);await Qu(v.uid,(k==null?void 0:k.sessionVersion)||1),await Le(e,"session_kick",{targetName:v.name}),s(t.kickSession)},y=async()=>{const v=r.filter(k=>k.uid!==e.uid);for(const k of v){const m=i.find(p=>p.uid===k.uid);await Qu(k.uid,(m==null?void 0:m.sessionVersion)||1)}await Le(e,"session_kick",{targetName:t.revokeAllSessions}),s(t.revokeAllSessions)},_=async()=>{e.isRootAdmin&&(await bP(),u(!1),s(t.clearOldLogs))};return c.jsxs("div",{style:{display:"flex",flexDirection:"column",gap:16},children:[(e.isRootAdmin||e.permissions.canManageSessions)&&c.jsxs("section",{className:"dg-panel",children:[c.jsxs("div",{className:"dg-panel-header",children:[c.jsxs("div",{children:[c.jsx("h2",{className:"dg-panel-title",children:t.activeSessionsTitle}),c.jsx("p",{className:"dg-panel-sub dg-num",children:r.length})]}),e.isRootAdmin&&r.some(v=>v.uid!==e.uid)&&c.jsxs("button",{type:"button",className:"dg-btn dg-btn-danger-outline dg-btn-sm",onClick:y,children:[c.jsx(As,{size:14}),c.jsx("span",{children:t.revokeAllSessions})]})]}),r.length===0?c.jsx("p",{className:"dg-hint",style:{margin:0},children:t.activeSessionsEmpty}):c.jsx("div",{className:"dg-list",children:r.map(v=>c.jsxs("div",{className:"dg-list-row",children:[c.jsxs("div",{style:{minWidth:0},children:[c.jsx("div",{style:{fontWeight:700,fontSize:"0.92rem"},children:v.name}),c.jsxs("div",{className:"dg-meta-line",children:[c.jsxs("span",{className:"dg-mono",children:["@",v.username]}),c.jsx("span",{className:"dg-sep",children:"·"}),c.jsx("span",{children:h(v.role)}),c.jsx("span",{className:"dg-sep",children:"·"}),c.jsx("span",{children:v.deviceLabel}),c.jsx("span",{className:"dg-sep",children:"·"}),c.jsx("span",{className:"dg-num",children:Am(v.lastSeenAt)})]})]}),v.uid!==e.uid&&c.jsxs("button",{type:"button",className:"dg-btn dg-btn-danger-outline dg-btn-sm",onClick:()=>f(v),children:[c.jsx(As,{size:14}),c.jsx("span",{children:t.kickSession})]})]},v.uid))})]}),c.jsxs("section",{className:"dg-panel",children:[c.jsxs("div",{className:"dg-panel-header",children:[c.jsxs("div",{children:[c.jsx("h2",{className:"dg-panel-title",children:t.auditTitle}),c.jsx("p",{className:"dg-panel-sub",children:t.auditSubtitle})]}),e.isRootAdmin&&n.length>0&&c.jsxs("button",{type:"button",className:"dg-btn dg-btn-danger-outline dg-btn-sm",onClick:()=>u(!0),children:[c.jsx($d,{size:14}),c.jsx("span",{children:t.clearOldLogs})]})]}),c.jsx("div",{className:"dg-toolbar",style:{marginBottom:14},children:c.jsx("input",{type:"search",className:"dg-input",placeholder:t.searchPlaceholder,value:o,onChange:v=>a(v.target.value)})}),d.length===0?c.jsx("div",{className:"dg-alert",style:{justifyContent:"center",padding:24},children:c.jsx("span",{children:t.noData})}):c.jsx("div",{className:"dg-list",children:d.map(v=>{const k=v.action==="user_block"||v.action==="system_lock"||v.action==="workspace_blocked"||v.action==="user_delete";return c.jsxs("div",{className:"dg-list-row",style:{alignItems:"flex-start"},children:[c.jsxs("div",{style:{minWidth:0},children:[c.jsxs("div",{style:{fontWeight:700,fontSize:"0.9rem"},className:k?"dg-status-text-danger":"",children:[t[Rm[v.action]||"actLogin"],v.targetName?` — ${v.targetName}`:""]}),c.jsxs("div",{className:"dg-meta-line",style:{marginTop:3},children:[c.jsx("span",{children:v.actorName}),c.jsx("span",{className:"dg-sep",children:"·"}),c.jsx("span",{children:h(v.actorRole)}),v.detail&&c.jsxs(c.Fragment,{children:[c.jsx("span",{className:"dg-sep",children:"·"}),c.jsx("span",{children:v.detail})]}),v.deviceLabel&&c.jsxs(c.Fragment,{children:[c.jsx("span",{className:"dg-sep",children:"·"}),c.jsx("span",{children:v.deviceLabel})]})]})]}),c.jsx("div",{className:"dg-num",style:{fontSize:"0.78rem",color:"var(--dg-text-soft)",whiteSpace:"nowrap",flexShrink:0},children:Am(v.timestamp)})]},v.id)})})]}),l&&c.jsx("div",{className:"dg-modal-backdrop",role:"dialog","aria-modal":"true",children:c.jsxs("div",{className:"dg-modal dg-modal-sm",children:[c.jsxs("div",{className:"dg-modal-header",children:[c.jsx("h3",{className:"dg-modal-title",children:t.clearOldLogs}),c.jsx("button",{type:"button",className:"dg-icon-btn",onClick:()=>u(!1),"aria-label":t.close,children:c.jsx(zn,{size:16})})]}),c.jsx("p",{className:"dg-panel-sub",style:{marginBottom:0},children:t.clearLogsConfirm}),c.jsxs("div",{className:"dg-modal-footer",children:[c.jsx("button",{type:"button",className:"dg-btn dg-btn-secondary",onClick:()=>u(!1),children:t.cancel}),c.jsx("button",{type:"button",className:"dg-btn dg-btn-danger",onClick:_,children:t.delete})]})]})})]})},FP=({t,profile:e,vault:n,settings:r,showToast:i})=>{const[s,o]=E.useState(r.portalName),[a,l]=E.useState(r.organizationName),[u,d]=E.useState(n.mode==="lan_handoff"?"lan_handoff":"proxy"),[h,f]=E.useState(n.proxyOrigin||""),[y,_]=E.useState(n.directEndpoint||""),[v,k]=E.useState(n.allowDirectLan===!0),[m,p]=E.useState(n.idleLockMinutes===void 0?Ls.idleLockMinutes:Number(n.idleLockMinutes)),[g,S]=E.useState(n.watermarkEnabled!==!1),[x,P]=E.useState(n.lockMessage||""),[b,N]=E.useState(!1),[z,O]=E.useState(!1),[W,ne]=E.useState(!1);if(E.useEffect(()=>{o(r.portalName),l(r.organizationName)},[r.portalName,r.organizationName]),E.useEffect(()=>{d(n.mode==="lan_handoff"?"lan_handoff":"proxy"),f(n.proxyOrigin||""),_(n.directEndpoint||""),k(n.allowDirectLan===!0),n.idleLockMinutes!==void 0&&p(Number(n.idleLockMinutes)),S(n.watermarkEnabled!==!1),P(n.lockMessage||"")},[n.mode,n.proxyOrigin,n.directEndpoint,n.allowDirectLan,n.idleLockMinutes,n.watermarkEnabled,n.lockMessage]),!e.isRootAdmin)return c.jsx("section",{className:"dg-panel",children:c.jsxs("div",{className:"dg-alert dg-alert-danger",children:[c.jsx(pi,{size:16}),c.jsx("span",{children:t.errNotAuthorized})]})});const X=async D=>{D.preventDefault(),O(!0);try{await IP({mode:u,proxyOrigin:h,directEndpoint:y,allowDirectLan:v,systemLocked:n.systemLocked===!0,lockMessage:x,idleLockMinutes:m,watermarkEnabled:g},{portalName:s,organizationName:a},e.email),await Le(e,"vault_update",{detail:u}),i(t.saved)}catch{i(t.errGeneric)}finally{O(!1)}},ve=async()=>{ne(!0);try{const D=n.systemLocked!==!0;await TP(D,x),await Le(e,D?"system_lock":"system_unlock",{detail:x.trim()||void 0}),i(D?t.lockedLabel:t.protectedLabel)}finally{ne(!1)}},V=n.systemLocked===!0;return c.jsxs("div",{style:{display:"flex",flexDirection:"column",gap:16},children:[c.jsxs("section",{className:"dg-panel",children:[c.jsxs("div",{className:"dg-panel-header",style:{marginBottom:12},children:[c.jsxs("div",{children:[c.jsxs("h2",{className:"dg-panel-title",style:{display:"flex",alignItems:"center",gap:8},children:[c.jsx(kk,{size:18,style:{color:V?"var(--dg-danger)":"var(--dg-accent)"}}),c.jsx("span",{children:t.killSwitchTitle})]}),c.jsx("p",{className:"dg-panel-sub",children:t.killSwitchDesc})]}),c.jsxs("button",{type:"button",className:V?"dg-btn dg-btn-primary":"dg-btn dg-btn-danger",onClick:ve,disabled:W,children:[V?c.jsx(gk,{size:16}):c.jsx(pi,{size:16}),c.jsx("span",{children:V?t.unlockSystemBtn:t.lockSystemBtn})]})]}),c.jsxs("div",{className:"dg-field",style:{marginBottom:0},children:[c.jsx("label",{className:"dg-label",children:t.lockMessageLabel}),c.jsx("input",{className:"dg-input",placeholder:t.lockMessagePlaceholder,value:x,onChange:D=>P(D.target.value)})]})]}),c.jsxs("section",{className:"dg-panel",children:[c.jsx("div",{className:"dg-panel-header",children:c.jsxs("div",{children:[c.jsx("h2",{className:"dg-panel-title",children:t.vaultTitle}),c.jsx("p",{className:"dg-panel-sub",children:t.vaultSubtitle})]})}),c.jsxs("form",{onSubmit:X,children:[c.jsxs("div",{className:"dg-grid-2",children:[c.jsxs("div",{className:"dg-field",children:[c.jsx("label",{className:"dg-label",children:t.portalNameLabel}),c.jsx("input",{className:"dg-input",value:s,onChange:D=>o(D.target.value)})]}),c.jsxs("div",{className:"dg-field",children:[c.jsx("label",{className:"dg-label",children:t.orgNameLabel}),c.jsx("input",{className:"dg-input",value:a,onChange:D=>l(D.target.value)})]})]}),c.jsx("hr",{className:"dg-divider"}),c.jsxs("div",{className:"dg-field",children:[c.jsx("label",{className:"dg-label",children:t.gatewayModeLabel}),c.jsxs("div",{className:"dg-grid-2",style:{marginTop:4},children:[c.jsxs("button",{type:"button",className:"dg-check-row",style:{flexDirection:"column",alignItems:"flex-start",textAlign:"start",borderColor:u==="proxy"?"var(--dg-accent)":"var(--dg-border)",background:u==="proxy"?"var(--dg-accent-soft)":"var(--dg-surface)"},onClick:()=>d("proxy"),children:[c.jsx("span",{style:{fontWeight:700},children:t.modeProxyTitle}),c.jsx("span",{className:"dg-hint",children:t.modeProxyDesc})]}),c.jsxs("button",{type:"button",className:"dg-check-row",style:{flexDirection:"column",alignItems:"flex-start",textAlign:"start",borderColor:u==="lan_handoff"?"var(--dg-accent)":"var(--dg-border)",background:u==="lan_handoff"?"var(--dg-accent-soft)":"var(--dg-surface)"},onClick:()=>d("lan_handoff"),children:[c.jsx("span",{style:{fontWeight:700},children:t.modeLanTitle}),c.jsx("span",{className:"dg-hint",children:t.modeLanDesc})]})]})]}),c.jsxs("div",{className:"dg-field",children:[c.jsx("label",{className:"dg-label",children:t.proxyOriginLabel}),c.jsx("input",{className:"dg-input dg-mono",dir:"ltr",placeholder:"https://...",value:h,onChange:D=>f(D.target.value)}),c.jsx("span",{className:"dg-hint",children:t.proxyOriginHint})]}),c.jsxs("div",{className:"dg-field",children:[c.jsx("label",{className:"dg-label",children:t.directEndpointLabel}),c.jsxs("div",{className:"dg-input-wrap",children:[c.jsx("input",{className:"dg-input dg-mono",dir:"ltr",type:b?"text":"password",placeholder:"http://...",value:y,onChange:D=>_(D.target.value)}),c.jsx("button",{type:"button",className:"dg-input-eye",onClick:()=>N(D=>!D),"aria-label":b?t.hideEndpoint:t.revealEndpoint,children:b?c.jsx(Qy,{size:17}):c.jsx(Xy,{size:17})})]}),c.jsx("span",{className:"dg-hint",children:t.directEndpointHint})]}),c.jsxs("div",{className:"dg-perm-grid",style:{marginBottom:16},children:[c.jsxs("label",{className:"dg-check-row",children:[c.jsx("input",{type:"checkbox",checked:v,onChange:D=>k(D.target.checked)}),c.jsx("span",{children:t.allowDirectLanLabel})]}),c.jsxs("label",{className:"dg-check-row",children:[c.jsx("input",{type:"checkbox",checked:g,onChange:D=>S(D.target.checked)}),c.jsx("span",{children:t.watermarkLabel})]})]}),c.jsxs("div",{className:"dg-field",style:{maxWidth:260},children:[c.jsx("label",{className:"dg-label",children:t.idleLockLabel}),c.jsxs("select",{className:"dg-select",value:m,onChange:D=>p(Number(D.target.value)),children:[c.jsx("option",{value:0,children:t.idleOff}),c.jsxs("option",{value:5,children:["5 ",t.idleMinutes]}),c.jsxs("option",{value:15,children:["15 ",t.idleMinutes]}),c.jsxs("option",{value:30,children:["30 ",t.idleMinutes]}),c.jsxs("option",{value:60,children:["60 ",t.idleMinutes]})]})]}),c.jsx("div",{style:{display:"flex",justifyContent:"flex-end",marginTop:12},children:c.jsxs("button",{type:"submit",className:"dg-btn dg-btn-primary",disabled:z,children:[c.jsx(Sk,{size:16}),c.jsx("span",{children:z?t.saving:t.saveVaultBtn})]})})]})]}),c.jsxs("section",{className:"dg-panel",children:[c.jsx("h3",{className:"dg-panel-title",style:{marginBottom:8},children:t.proxyGuideTitle}),c.jsxs("div",{className:"dg-list",children:[c.jsx("div",{className:"dg-list-row",style:{fontSize:"0.86rem",color:"var(--dg-text-muted)"},children:t.proxyGuideStep1}),c.jsx("div",{className:"dg-list-row",style:{fontSize:"0.86rem",color:"var(--dg-text-muted)"},children:t.proxyGuideStep2}),c.jsx("div",{className:"dg-list-row",style:{fontSize:"0.86rem",color:"var(--dg-text-muted)"},children:t.proxyGuideStep3})]}),c.jsx("hr",{className:"dg-divider"}),c.jsx("div",{style:{fontWeight:700,fontSize:"0.9rem",marginBottom:4},children:t.rulesHintTitle}),c.jsx("p",{className:"dg-hint",style:{margin:0},children:t.rulesHintBody})]})]})};function UP(){const[t,e]=E.useState(()=>typeof window<"u"&&window.__drugsDeferredInstallPrompt||null),[n,r]=E.useState(!1),[i,s]=E.useState(!1);E.useEffect(()=>{var f;const a=window.matchMedia("(display-mode: standalone)"),l=()=>{const y=window.navigator.standalone===!0;r(a.matches||y)};l(),s(/iphone|ipad|ipod/i.test(window.navigator.userAgent));const u=()=>e(window.__drugsDeferredInstallPrompt||null),d=y=>{y.preventDefault(),window.__drugsDeferredInstallPrompt=y,e(y)},h=()=>{r(!0),window.__drugsDeferredInstallPrompt=null,e(null)};return window.addEventListener("drugs-install-ready",u),window.addEventListener("beforeinstallprompt",d),window.addEventListener("appinstalled",h),(f=a.addEventListener)==null||f.call(a,"change",l),()=>{var y;window.removeEventListener("drugs-install-ready",u),window.removeEventListener("beforeinstallprompt",d),window.removeEventListener("appinstalled",h),(y=a.removeEventListener)==null||y.call(a,"change",l)}},[]);const o=E.useCallback(async()=>{if(!t)return!1;await t.prompt();const{outcome:a}=await t.userChoice;return a==="accepted"?(r(!0),window.__drugsDeferredInstallPrompt=null,e(null),!0):!1},[t]);return{isInstallable:!!t,isInstalled:n,isIOS:i,install:o}}const zP={canLaunchWorkspace:"permCanLaunchWorkspace",canEmbeddedView:"permCanEmbeddedView",canSales:"permCanSales",canInventory:"permCanInventory",canPurchasing:"permCanPurchasing",canFinance:"permCanFinance",canReports:"permCanReports",canExport:"permCanExport",canViewAudit:"permCanViewAudit",canManageSessions:"permCanManageSessions"},WP=()=>{var mo;const[t,e]=E.useState(()=>{try{const A=window.localStorage.getItem("drugs_lang");return A==="ar"||A==="en"?A:"ku"}catch{return"ku"}}),[n,r]=E.useState(()=>{try{return window.localStorage.getItem("drugs_theme")==="dark"?"dark":"light"}catch{return"light"}}),[i,s]=E.useState(!1),[o,a]=E.useState(null),[l,u]=E.useState(null),[d,h]=E.useState("portal"),[f,y]=E.useState(Os),[_,v]=E.useState(Ls),[k,m]=E.useState([]),[p,g]=E.useState([]),[S,x]=E.useState([]),[P,b]=E.useState([]),[N,z]=E.useState(null),[O,W]=E.useState(!1),[ne,X]=E.useState(!1),[ve,V]=E.useState(""),[D,ft]=E.useState(""),R=E.useRef(Za("sess")),F=E.useRef(Date.now()),U=E.useRef(null),Y=UP(),C=xk[t],Qe=E.useCallback(A=>{z(A),U.current&&window.clearTimeout(U.current),U.current=window.setTimeout(()=>z(null),3200)},[]);E.useEffect(()=>{document.documentElement.lang=t,document.documentElement.dir=t==="en"?"ltr":"rtl";try{window.localStorage.setItem("drugs_lang",t)}catch{}},[t]),E.useEffect(()=>{document.documentElement.classList.toggle("dark",n==="dark");try{window.localStorage.setItem("drugs_theme",n)}catch{}},[n]),E.useEffect(()=>{let A=!0,Je=!1;const w=window.setTimeout(()=>{A&&!Je&&s(!0)},4e3),$=uP(async Se=>{if(!A)return;if(Je=!0,window.clearTimeout(w),!Se){a(null),s(!0);return}const _e=await gP(Se);if(!A)return;if(!_e.ok){const go=_e.reason==="blocked"?C.errBlockedAccount+(_e.message?` (${_e.message})`:""):_e.reason==="locked"?_e.message||C.errSystemLocked:_e.reason==="shift"?C.errShiftClosed:C.errNotAuthorized;u(go),a(null),s(!0),await Uo().catch(()=>{});return}const zl=Za("sess");R.current=zl,u(null),a(_e.profile),s(!0),yP(_e.profile,zl).catch(()=>{}),Le(_e.profile,"login").catch(()=>{})});return()=>{A=!1,window.clearTimeout(w),$()}},[C.errBlockedAccount,C.errNotAuthorized,C.errShiftClosed,C.errSystemLocked]),E.useEffect(()=>{if(!o)return;const A=_P(o,R.current,async w=>{u(w==="blocked"?C.errBlockedAccount:w==="locked"?C.errSystemLocked:C.errForcedLogout),a(null),await Uo().catch(()=>{})}),Je=window.setInterval(()=>{vP(o.uid,R.current).catch(()=>{})},6e4);return()=>{A(),window.clearInterval(Je)}},[o,C.errBlockedAccount,C.errForcedLogout,C.errSystemLocked]),E.useEffect(()=>{if(!o)return;const A=Number(_.idleLockMinutes??Ls.idleLockMinutes);if(!A||A<=0)return;const Je=()=>{F.current=Date.now()},w=["pointerdown","keydown","scroll","touchstart"];w.forEach(Se=>window.addEventListener(Se,Je,{passive:!0}));const $=window.setInterval(async()=>{Date.now()-F.current>=A*6e4&&(await Le(o,"idle_lock").catch(()=>{}),await bm(o.uid).catch(()=>{}),u(C.errIdleLocked),a(null),await Uo().catch(()=>{}))},15e3);return()=>{w.forEach(Se=>window.removeEventListener(Se,Je)),window.clearInterval($)}},[o,_.idleLockMinutes,C.errIdleLocked]),E.useEffect(()=>{if(o)return wP(o,{onSettings:y,onVaultMeta:v,onAnnouncements:m,onStaff:g,onSessions:x,onAudit:b})},[o]);const Xe=async()=>{o&&(await Le(o,"logout").catch(()=>{}),await bm(o.uid).catch(()=>{})),a(null),h("portal"),await Uo().catch(()=>{})},pt=()=>{Y.isInstallable?Y.install().catch(()=>{}):Y.isIOS&&W(!0)},Ve=!Y.isInstalled&&(Y.isInstallable||Y.isIOS),_n=async A=>{A.preventDefault(),!(!(o!=null&&o.isRootAdmin)||!ve.trim())&&(await xP(ve,D,o.name),await Le(o,"announcement_post",{targetName:ve.trim()}),V(""),ft(""),X(!1),Qe(C.saved))},ho=async(A,Je)=>{o!=null&&o.isRootAdmin&&(await NP(A),await Le(o,"announcement_delete",{targetName:Je}))};if(!i)return c.jsx("div",{className:"dg-auth-page",children:c.jsxs("div",{style:{display:"flex",flexDirection:"column",alignItems:"center",gap:12},children:[c.jsx("div",{className:"dg-brand-mark",children:c.jsx(ku,{size:22})}),c.jsx("div",{style:{fontSize:"0.9rem",color:"var(--dg-text-muted)"},children:C.loading})]})});if(!o)return c.jsxs(c.Fragment,{children:[c.jsx(AP,{t:C,lang:t,setLang:e,theme:n,toggleTheme:()=>r(A=>A==="dark"?"light":"dark"),portalName:f.portalName,externalError:l,onClearExternalError:()=>u(null),installButtonVisible:Ve,onInstallClick:pt}),O&&c.jsx("div",{className:"dg-modal-backdrop",role:"dialog","aria-modal":"true",children:c.jsxs("div",{className:"dg-modal dg-modal-sm",children:[c.jsxs("div",{className:"dg-modal-header",children:[c.jsx("h3",{className:"dg-modal-title",children:C.iosInstallTitle}),c.jsx("button",{type:"button",className:"dg-icon-btn",onClick:()=>W(!1),"aria-label":C.close,children:c.jsx(zn,{size:16})})]}),c.jsx("p",{className:"dg-panel-sub",style:{marginBottom:8},children:C.iosInstallStep1}),c.jsx("p",{className:"dg-panel-sub",style:{marginBottom:0},children:C.iosInstallStep2}),c.jsx("div",{className:"dg-modal-footer",children:c.jsx("button",{type:"button",className:"dg-btn dg-btn-primary",onClick:()=>W(!1),children:C.close})})]})})]});const Ri=o.isRootAdmin||o.permissions.canManageSessions,fo=o.isRootAdmin||o.permissions.canViewAudit||o.permissions.canManageSessions,po=o.isRootAdmin,Ai=[{id:"portal",label:C.navPortal,icon:c.jsx(mk,{size:18})},{id:"workspace",label:C.navWorkspace,icon:c.jsx(Na,{size:18})},...Ri?[{id:"users",label:C.navUsers,icon:c.jsx(Ek,{size:18})}]:[],...fo?[{id:"audit",label:C.navAudit,icon:c.jsx(hk,{size:18})}]:[],...po?[{id:"vault",label:C.navVault,icon:c.jsx(pi,{size:18})}]:[]],Li=o.role==="root_admin"?C.roleRootAdmin:ke[o.role]?C[ke[o.role].labelKey]:o.role,jl=p.filter(A=>A.active===!0).length,Fl=p.filter(A=>A.active!==!0).length,Ul=((mo=Ai.find(A=>A.id===d))==null?void 0:mo.label)||C.navPortal;return c.jsxs("div",{className:"dg-shell",children:[c.jsxs("aside",{className:"dg-sidebar",children:[c.jsxs("div",{className:"dg-sidebar-brand",children:[c.jsx("div",{className:"dg-brand-mark","aria-hidden":"true",children:c.jsx(ku,{size:20})}),c.jsxs("div",{style:{minWidth:0},children:[c.jsx("div",{className:"dg-sidebar-brand-name",children:f.portalName}),f.organizationName&&f.organizationName!==f.portalName&&c.jsx("div",{className:"dg-sidebar-brand-sub",children:f.organizationName})]})]}),c.jsx("nav",{className:"dg-nav-list","aria-label":"Main navigation",children:Ai.map(A=>c.jsxs("button",{type:"button",className:`dg-nav-item ${d===A.id?"active":""}`,onClick:()=>h(A.id),children:[A.icon,c.jsx("span",{children:A.label})]},A.id))}),c.jsxs("div",{className:"dg-sidebar-foot",children:[Ve&&c.jsxs("button",{type:"button",className:"dg-btn dg-btn-secondary dg-btn-block dg-btn-sm",onClick:pt,children:[c.jsx(Yy,{size:15}),c.jsx("span",{children:C.installApp})]}),c.jsxs("div",{className:"dg-profile-line",children:[c.jsx("div",{className:"dg-profile-name",children:o.name}),c.jsx("div",{className:"dg-profile-meta",children:Li})]}),c.jsxs("button",{type:"button",className:"dg-btn dg-btn-ghost dg-btn-block dg-btn-sm",onClick:Xe,children:[c.jsx(As,{size:15}),c.jsx("span",{children:C.signOut})]})]})]}),c.jsxs("div",{className:"dg-main-col",children:[c.jsxs("header",{className:"dg-topbar",children:[c.jsx("div",{className:"dg-topbar-title",children:Ul}),c.jsxs("div",{className:"dg-topbar-actions",children:[c.jsx("div",{className:"dg-seg",role:"group","aria-label":"Language",children:["ku","ar","en"].map(A=>c.jsx("button",{type:"button",className:t===A?"active":"",onClick:()=>e(A),children:A==="ku"?"ک":A==="ar"?"ع":"EN"},A))}),c.jsx("button",{type:"button",className:"dg-icon-btn",onClick:()=>r(A=>A==="dark"?"light":"dark"),"aria-label":n==="dark"?C.lightMode:C.darkMode,children:n==="dark"?c.jsx(ev,{size:17}):c.jsx(Jy,{size:17})}),c.jsx("button",{type:"button",className:"dg-icon-btn",onClick:Xe,"aria-label":C.signOut,title:C.signOut,children:c.jsx(As,{size:17})})]})]}),c.jsxs("main",{className:"dg-content",children:[_.systemLocked&&c.jsxs("div",{className:"dg-alert dg-alert-danger",children:[c.jsx(pi,{size:16,style:{flexShrink:0,marginTop:2}}),c.jsx("span",{children:_.lockMessage||C.errSystemLocked})]}),d==="portal"&&c.jsxs(c.Fragment,{children:[c.jsx("section",{className:"dg-panel",children:c.jsxs("div",{className:"dg-panel-header",style:{marginBottom:0},children:[c.jsxs("div",{children:[c.jsxs("h1",{className:"dg-panel-title",style:{fontSize:"1.3rem"},children:[C.welcomePrefix," ",o.name]}),c.jsxs("div",{className:"dg-meta-line",style:{marginTop:6},children:[c.jsxs("span",{children:[C.yourRole,": ",Li]}),c.jsx("span",{className:"dg-sep",children:"·"}),c.jsx("span",{className:_.systemLocked?"dg-status-text-danger":"dg-status-text-ok",children:_.systemLocked?C.lockedLabel:C.protectedLabel})]})]}),(o.isRootAdmin||o.permissions.canLaunchWorkspace)&&c.jsxs("button",{type:"button",className:"dg-btn dg-btn-primary",onClick:()=>h("workspace"),children:[c.jsx(Na,{size:16}),c.jsx("span",{children:C.openSystemBtn})]})]})}),Ri&&c.jsxs("div",{className:"dg-stats-row",children:[c.jsxs("div",{className:"dg-stat-cell",children:[c.jsx("div",{className:"dg-stat-label",children:C.quickStatsUsers}),c.jsx("div",{className:"dg-stat-value",children:p.length})]}),c.jsxs("div",{className:"dg-stat-cell",children:[c.jsx("div",{className:"dg-stat-label",children:C.quickStatsActive}),c.jsx("div",{className:"dg-stat-value",children:jl})]}),c.jsxs("div",{className:"dg-stat-cell",children:[c.jsx("div",{className:"dg-stat-label",children:C.quickStatsBlocked}),c.jsx("div",{className:"dg-stat-value",children:Fl})]}),c.jsxs("div",{className:"dg-stat-cell",children:[c.jsx("div",{className:"dg-stat-label",children:C.quickStatsSessions}),c.jsx("div",{className:"dg-stat-value",children:S.length})]})]}),c.jsxs("div",{className:"dg-grid-2",children:[c.jsxs("section",{className:"dg-panel",children:[c.jsx("h2",{className:"dg-panel-title",style:{marginBottom:10},children:C.permissionsTitle}),c.jsx("div",{className:"dg-list",children:Eu.map(A=>{const Je=o.isRootAdmin||o.permissions[A];return c.jsxs("div",{className:"dg-list-row",style:{padding:"9px 0"},children:[c.jsx("span",{style:{fontSize:"0.88rem"},children:C[zP[A]]}),c.jsx("span",{className:Je?"dg-status-text-ok":"dg-hint",style:{fontSize:"0.8rem"},children:Je?C.enabledText:C.disabledText})]},A)})})]}),c.jsxs("section",{className:"dg-panel",children:[c.jsxs("div",{className:"dg-panel-header",children:[c.jsx("h2",{className:"dg-panel-title",children:C.announcementsTitle}),o.isRootAdmin&&c.jsxs("button",{type:"button",className:"dg-btn dg-btn-secondary dg-btn-sm",onClick:()=>X(!0),children:[c.jsx(Zy,{size:14}),c.jsx("span",{children:C.addAnnouncement})]})]}),k.length===0?c.jsx("p",{className:"dg-hint",style:{margin:0},children:C.announcementsEmpty}):c.jsx("div",{className:"dg-list",children:k.map(A=>c.jsxs("div",{className:"dg-list-row",style:{alignItems:"flex-start"},children:[c.jsxs("div",{style:{minWidth:0},children:[c.jsx("div",{style:{fontWeight:700,fontSize:"0.92rem"},children:A.title}),A.body&&c.jsx("p",{className:"dg-panel-sub",style:{marginTop:4},children:A.body}),c.jsxs("div",{className:"dg-meta-line",style:{marginTop:4},children:[c.jsx("span",{children:A.createdByName}),c.jsx("span",{className:"dg-sep",children:"·"}),c.jsx("span",{className:"dg-num",children:new Date(A.createdAt).toLocaleDateString()})]})]}),o.isRootAdmin&&c.jsx("button",{type:"button",className:"dg-btn dg-btn-ghost dg-btn-sm",style:{color:"var(--dg-danger)"},onClick:()=>ho(A.id,A.title),"aria-label":C.delete,children:c.jsx($d,{size:14})})]},A.id))})]})]})]}),d==="workspace"&&c.jsx(LP,{t:C,profile:o,vaultMeta:_,onGoVault:()=>h("vault"),showToast:Qe}),d==="users"&&Ri&&c.jsx(MP,{t:C,profile:o,staff:p,sessions:S,showToast:Qe}),d==="audit"&&fo&&c.jsx(jP,{t:C,profile:o,logs:P,sessions:S,staff:p,showToast:Qe}),d==="vault"&&po&&c.jsx(FP,{t:C,profile:o,vault:_,settings:f,showToast:Qe})]})]}),c.jsx("nav",{className:"dg-bottom-nav","aria-label":"Mobile navigation",children:Ai.map(A=>c.jsxs("button",{type:"button",className:`dg-bottom-btn ${d===A.id?"active":""}`,onClick:()=>h(A.id),children:[A.icon,c.jsx("span",{children:A.label})]},A.id))}),ne&&c.jsx("div",{className:"dg-modal-backdrop",role:"dialog","aria-modal":"true",children:c.jsxs("div",{className:"dg-modal dg-modal-sm",children:[c.jsxs("div",{className:"dg-modal-header",children:[c.jsx("h3",{className:"dg-modal-title",children:C.addAnnouncement}),c.jsx("button",{type:"button",className:"dg-icon-btn",onClick:()=>X(!1),"aria-label":C.close,children:c.jsx(zn,{size:16})})]}),c.jsxs("form",{onSubmit:_n,children:[c.jsxs("div",{className:"dg-field",children:[c.jsx("label",{className:"dg-label",children:C.announcementTitleLabel}),c.jsx("input",{className:"dg-input",value:ve,onChange:A=>V(A.target.value),required:!0})]}),c.jsxs("div",{className:"dg-field",children:[c.jsx("label",{className:"dg-label",children:C.announcementBodyLabel}),c.jsx("textarea",{className:"dg-textarea",value:D,onChange:A=>ft(A.target.value)})]}),c.jsxs("div",{className:"dg-modal-footer",children:[c.jsx("button",{type:"button",className:"dg-btn dg-btn-secondary",onClick:()=>X(!1),children:C.cancel}),c.jsx("button",{type:"submit",className:"dg-btn dg-btn-primary",children:C.save})]})]})]})}),O&&c.jsx("div",{className:"dg-modal-backdrop",role:"dialog","aria-modal":"true",children:c.jsxs("div",{className:"dg-modal dg-modal-sm",children:[c.jsxs("div",{className:"dg-modal-header",children:[c.jsx("h3",{className:"dg-modal-title",children:C.iosInstallTitle}),c.jsx("button",{type:"button",className:"dg-icon-btn",onClick:()=>W(!1),"aria-label":C.close,children:c.jsx(zn,{size:16})})]}),c.jsx("p",{className:"dg-panel-sub",style:{marginBottom:8},children:C.iosInstallStep1}),c.jsx("p",{className:"dg-panel-sub",style:{marginBottom:0},children:C.iosInstallStep2}),c.jsx("div",{className:"dg-modal-footer",children:c.jsx("button",{type:"button",className:"dg-btn dg-btn-primary",onClick:()=>W(!1),children:C.close})})]})}),N&&c.jsx("div",{className:"dg-toast",role:"status","aria-live":"polite",children:N})]})};class VP extends Hm.Component{constructor(e){super(e),this.state={error:null}}static getDerivedStateFromError(e){return{error:(e==null?void 0:e.message)||"Unexpected error"}}render(){return this.state.error?c.jsx("div",{className:"dg-auth-page",children:c.jsxs("div",{className:"dg-auth-card",style:{textAlign:"center"},children:[c.jsx("h1",{className:"dg-auth-title",style:{marginTop:0},children:"درەگس"}),c.jsx("p",{className:"dg-auth-sub",children:this.state.error}),c.jsx("button",{type:"button",className:"dg-btn dg-btn-primary dg-btn-block",onClick:()=>window.location.reload(),children:"دووبارەکردنەوە"})]})}):this.props.children}}typeof window<"u"&&"serviceWorker"in navigator&&window.addEventListener("load",()=>{navigator.serviceWorker.register("/drugs/sw.js",{scope:"/drugs/"}).then(t=>t.update().catch(()=>{})).catch(()=>{})});const Lm=document.getElementById("drugs-root");Lm&&Ky(Lm).render(c.jsx(Hm.StrictMode,{children:c.jsx(VP,{children:c.jsx(WP,{})})}));
