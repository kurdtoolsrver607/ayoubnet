var fE=Object.defineProperty;var pE=(t,e,n)=>e in t?fE(t,e,{enumerable:!0,configurable:!0,writable:!0,value:n}):t[e]=n;var Nm=(t,e,n)=>pE(t,typeof e!="symbol"?e+"":e,n);function mE(t){return t&&t.__esModule&&Object.prototype.hasOwnProperty.call(t,"default")?t.default:t}var Sv={exports:{}},bu={},kv={exports:{}},oe={};/**
 * @license React
 * react.production.min.js
 *
 * Copyright (c) Facebook, Inc. and its affiliates.
 *
 * This source code is licensed under the MIT license found in the
 * LICENSE file in the root directory of this source tree.
 */var ha=Symbol.for("react.element"),gE=Symbol.for("react.portal"),yE=Symbol.for("react.fragment"),vE=Symbol.for("react.strict_mode"),_E=Symbol.for("react.profiler"),wE=Symbol.for("react.provider"),xE=Symbol.for("react.context"),EE=Symbol.for("react.forward_ref"),IE=Symbol.for("react.suspense"),TE=Symbol.for("react.memo"),SE=Symbol.for("react.lazy"),Dm=Symbol.iterator;function kE(t){return t===null||typeof t!="object"?null:(t=Dm&&t[Dm]||t["@@iterator"],typeof t=="function"?t:null)}var Av={isMounted:function(){return!1},enqueueForceUpdate:function(){},enqueueReplaceState:function(){},enqueueSetState:function(){}},bv=Object.assign,Cv={};function Ss(t,e,n){this.props=t,this.context=e,this.refs=Cv,this.updater=n||Av}Ss.prototype.isReactComponent={};Ss.prototype.setState=function(t,e){if(typeof t!="object"&&typeof t!="function"&&t!=null)throw Error("setState(...): takes an object of state variables to update or a function which returns an object of state variables.");this.updater.enqueueSetState(this,t,e,"setState")};Ss.prototype.forceUpdate=function(t){this.updater.enqueueForceUpdate(this,t,"forceUpdate")};function Rv(){}Rv.prototype=Ss.prototype;function Yh(t,e,n){this.props=t,this.context=e,this.refs=Cv,this.updater=n||Av}var Xh=Yh.prototype=new Rv;Xh.constructor=Yh;bv(Xh,Ss.prototype);Xh.isPureReactComponent=!0;var jm=Array.isArray,Pv=Object.prototype.hasOwnProperty,Jh={current:null},Nv={key:!0,ref:!0,__self:!0,__source:!0};function Dv(t,e,n){var r,i={},s=null,o=null;if(e!=null)for(r in e.ref!==void 0&&(o=e.ref),e.key!==void 0&&(s=""+e.key),e)Pv.call(e,r)&&!Nv.hasOwnProperty(r)&&(i[r]=e[r]);var l=arguments.length-2;if(l===1)i.children=n;else if(1<l){for(var u=Array(l),d=0;d<l;d++)u[d]=arguments[d+2];i.children=u}if(t&&t.defaultProps)for(r in l=t.defaultProps,l)i[r]===void 0&&(i[r]=l[r]);return{$$typeof:ha,type:t,key:s,ref:o,props:i,_owner:Jh.current}}function AE(t,e){return{$$typeof:ha,type:t.type,key:e,ref:t.ref,props:t.props,_owner:t._owner}}function Zh(t){return typeof t=="object"&&t!==null&&t.$$typeof===ha}function bE(t){var e={"=":"=0",":":"=2"};return"$"+t.replace(/[=:]/g,function(n){return e[n]})}var Mm=/\/+/g;function Rc(t,e){return typeof t=="object"&&t!==null&&t.key!=null?bE(""+t.key):e.toString(36)}function wl(t,e,n,r,i){var s=typeof t;(s==="undefined"||s==="boolean")&&(t=null);var o=!1;if(t===null)o=!0;else switch(s){case"string":case"number":o=!0;break;case"object":switch(t.$$typeof){case ha:case gE:o=!0}}if(o)return o=t,i=i(o),t=r===""?"."+Rc(o,0):r,jm(i)?(n="",t!=null&&(n=t.replace(Mm,"$&/")+"/"),wl(i,e,n,"",function(d){return d})):i!=null&&(Zh(i)&&(i=AE(i,n+(!i.key||o&&o.key===i.key?"":(""+i.key).replace(Mm,"$&/")+"/")+t)),e.push(i)),1;if(o=0,r=r===""?".":r+":",jm(t))for(var l=0;l<t.length;l++){s=t[l];var u=r+Rc(s,l);o+=wl(s,e,n,u,i)}else if(u=kE(t),typeof u=="function")for(t=u.call(t),l=0;!(s=t.next()).done;)s=s.value,u=r+Rc(s,l++),o+=wl(s,e,n,u,i);else if(s==="object")throw e=String(t),Error("Objects are not valid as a React child (found: "+(e==="[object Object]"?"object with keys {"+Object.keys(t).join(", ")+"}":e)+"). If you meant to render a collection of children, use an array instead.");return o}function Xa(t,e,n){if(t==null)return t;var r=[],i=0;return wl(t,r,"","",function(s){return e.call(n,s,i++)}),r}function CE(t){if(t._status===-1){var e=t._result;e=e(),e.then(function(n){(t._status===0||t._status===-1)&&(t._status=1,t._result=n)},function(n){(t._status===0||t._status===-1)&&(t._status=2,t._result=n)}),t._status===-1&&(t._status=0,t._result=e)}if(t._status===1)return t._result.default;throw t._result}var It={current:null},xl={transition:null},RE={ReactCurrentDispatcher:It,ReactCurrentBatchConfig:xl,ReactCurrentOwner:Jh};function jv(){throw Error("act(...) is not supported in production builds of React.")}oe.Children={map:Xa,forEach:function(t,e,n){Xa(t,function(){e.apply(this,arguments)},n)},count:function(t){var e=0;return Xa(t,function(){e++}),e},toArray:function(t){return Xa(t,function(e){return e})||[]},only:function(t){if(!Zh(t))throw Error("React.Children.only expected to receive a single React element child.");return t}};oe.Component=Ss;oe.Fragment=yE;oe.Profiler=_E;oe.PureComponent=Yh;oe.StrictMode=vE;oe.Suspense=IE;oe.__SECRET_INTERNALS_DO_NOT_USE_OR_YOU_WILL_BE_FIRED=RE;oe.act=jv;oe.cloneElement=function(t,e,n){if(t==null)throw Error("React.cloneElement(...): The argument must be a React element, but you passed "+t+".");var r=bv({},t.props),i=t.key,s=t.ref,o=t._owner;if(e!=null){if(e.ref!==void 0&&(s=e.ref,o=Jh.current),e.key!==void 0&&(i=""+e.key),t.type&&t.type.defaultProps)var l=t.type.defaultProps;for(u in e)Pv.call(e,u)&&!Nv.hasOwnProperty(u)&&(r[u]=e[u]===void 0&&l!==void 0?l[u]:e[u])}var u=arguments.length-2;if(u===1)r.children=n;else if(1<u){l=Array(u);for(var d=0;d<u;d++)l[d]=arguments[d+2];r.children=l}return{$$typeof:ha,type:t.type,key:i,ref:s,props:r,_owner:o}};oe.createContext=function(t){return t={$$typeof:xE,_currentValue:t,_currentValue2:t,_threadCount:0,Provider:null,Consumer:null,_defaultValue:null,_globalName:null},t.Provider={$$typeof:wE,_context:t},t.Consumer=t};oe.createElement=Dv;oe.createFactory=function(t){var e=Dv.bind(null,t);return e.type=t,e};oe.createRef=function(){return{current:null}};oe.forwardRef=function(t){return{$$typeof:EE,render:t}};oe.isValidElement=Zh;oe.lazy=function(t){return{$$typeof:SE,_payload:{_status:-1,_result:t},_init:CE}};oe.memo=function(t,e){return{$$typeof:TE,type:t,compare:e===void 0?null:e}};oe.startTransition=function(t){var e=xl.transition;xl.transition={};try{t()}finally{xl.transition=e}};oe.unstable_act=jv;oe.useCallback=function(t,e){return It.current.useCallback(t,e)};oe.useContext=function(t){return It.current.useContext(t)};oe.useDebugValue=function(){};oe.useDeferredValue=function(t){return It.current.useDeferredValue(t)};oe.useEffect=function(t,e){return It.current.useEffect(t,e)};oe.useId=function(){return It.current.useId()};oe.useImperativeHandle=function(t,e,n){return It.current.useImperativeHandle(t,e,n)};oe.useInsertionEffect=function(t,e){return It.current.useInsertionEffect(t,e)};oe.useLayoutEffect=function(t,e){return It.current.useLayoutEffect(t,e)};oe.useMemo=function(t,e){return It.current.useMemo(t,e)};oe.useReducer=function(t,e,n){return It.current.useReducer(t,e,n)};oe.useRef=function(t){return It.current.useRef(t)};oe.useState=function(t){return It.current.useState(t)};oe.useSyncExternalStore=function(t,e,n){return It.current.useSyncExternalStore(t,e,n)};oe.useTransition=function(){return It.current.useTransition()};oe.version="18.3.1";kv.exports=oe;var M=kv.exports;const Mv=mE(M);/**
 * @license React
 * react-jsx-runtime.production.min.js
 *
 * Copyright (c) Facebook, Inc. and its affiliates.
 *
 * This source code is licensed under the MIT license found in the
 * LICENSE file in the root directory of this source tree.
 */var PE=M,NE=Symbol.for("react.element"),DE=Symbol.for("react.fragment"),jE=Object.prototype.hasOwnProperty,ME=PE.__SECRET_INTERNALS_DO_NOT_USE_OR_YOU_WILL_BE_FIRED.ReactCurrentOwner,LE={key:!0,ref:!0,__self:!0,__source:!0};function Lv(t,e,n){var r,i={},s=null,o=null;n!==void 0&&(s=""+n),e.key!==void 0&&(s=""+e.key),e.ref!==void 0&&(o=e.ref);for(r in e)jE.call(e,r)&&!LE.hasOwnProperty(r)&&(i[r]=e[r]);if(t&&t.defaultProps)for(r in e=t.defaultProps,e)i[r]===void 0&&(i[r]=e[r]);return{$$typeof:NE,type:t,key:s,ref:o,props:i,_owner:ME.current}}bu.Fragment=DE;bu.jsx=Lv;bu.jsxs=Lv;Sv.exports=bu;var c=Sv.exports,vd={},Vv={exports:{}},Ut={},Ov={exports:{}},Fv={};/**
 * @license React
 * scheduler.production.min.js
 *
 * Copyright (c) Facebook, Inc. and its affiliates.
 *
 * This source code is licensed under the MIT license found in the
 * LICENSE file in the root directory of this source tree.
 */(function(t){function e(F,W){var K=F.length;F.push(W);e:for(;0<K;){var ce=K-1>>>1,se=F[ce];if(0<i(se,W))F[ce]=W,F[K]=se,K=ce;else break e}}function n(F){return F.length===0?null:F[0]}function r(F){if(F.length===0)return null;var W=F[0],K=F.pop();if(K!==W){F[0]=K;e:for(var ce=0,se=F.length,ye=se>>>1;ce<ye;){var de=2*(ce+1)-1,Le=F[de],ze=de+1,Ze=F[ze];if(0>i(Le,K))ze<se&&0>i(Ze,Le)?(F[ce]=Ze,F[ze]=K,ce=ze):(F[ce]=Le,F[de]=K,ce=de);else if(ze<se&&0>i(Ze,K))F[ce]=Ze,F[ze]=K,ce=ze;else break e}}return W}function i(F,W){var K=F.sortIndex-W.sortIndex;return K!==0?K:F.id-W.id}if(typeof performance=="object"&&typeof performance.now=="function"){var s=performance;t.unstable_now=function(){return s.now()}}else{var o=Date,l=o.now();t.unstable_now=function(){return o.now()-l}}var u=[],d=[],p=1,m=null,v=3,T=!1,b=!1,C=!1,N=typeof setTimeout=="function"?setTimeout:null,x=typeof clearTimeout=="function"?clearTimeout:null,I=typeof setImmediate<"u"?setImmediate:null;typeof navigator<"u"&&navigator.scheduling!==void 0&&navigator.scheduling.isInputPending!==void 0&&navigator.scheduling.isInputPending.bind(navigator.scheduling);function k(F){for(var W=n(d);W!==null;){if(W.callback===null)r(d);else if(W.startTime<=F)r(d),W.sortIndex=W.expirationTime,e(u,W);else break;W=n(d)}}function D(F){if(C=!1,k(F),!b)if(n(u)!==null)b=!0,fn(V);else{var W=n(d);W!==null&&ee(D,W.startTime-F)}}function V(F,W){b=!1,C&&(C=!1,x(g),g=-1),T=!0;var K=v;try{for(k(W),m=n(u);m!==null&&(!(m.expirationTime>W)||F&&!A());){var ce=m.callback;if(typeof ce=="function"){m.callback=null,v=m.priorityLevel;var se=ce(m.expirationTime<=W);W=t.unstable_now(),typeof se=="function"?m.callback=se:m===n(u)&&r(u),k(W)}else r(u);m=n(u)}if(m!==null)var ye=!0;else{var de=n(d);de!==null&&ee(D,de.startTime-W),ye=!1}return ye}finally{m=null,v=K,T=!1}}var O=!1,w=null,g=-1,_=5,E=-1;function A(){return!(t.unstable_now()-E<_)}function R(){if(w!==null){var F=t.unstable_now();E=F;var W=!0;try{W=w(!0,F)}finally{W?S():(O=!1,w=null)}}else O=!1}var S;if(typeof I=="function")S=function(){I(R)};else if(typeof MessageChannel<"u"){var Je=new MessageChannel,_t=Je.port2;Je.port1.onmessage=R,S=function(){_t.postMessage(null)}}else S=function(){N(R,0)};function fn(F){w=F,O||(O=!0,S())}function ee(F,W){g=N(function(){F(t.unstable_now())},W)}t.unstable_IdlePriority=5,t.unstable_ImmediatePriority=1,t.unstable_LowPriority=4,t.unstable_NormalPriority=3,t.unstable_Profiling=null,t.unstable_UserBlockingPriority=2,t.unstable_cancelCallback=function(F){F.callback=null},t.unstable_continueExecution=function(){b||T||(b=!0,fn(V))},t.unstable_forceFrameRate=function(F){0>F||125<F?console.error("forceFrameRate takes a positive int between 0 and 125, forcing frame rates higher than 125 fps is not supported"):_=0<F?Math.floor(1e3/F):5},t.unstable_getCurrentPriorityLevel=function(){return v},t.unstable_getFirstCallbackNode=function(){return n(u)},t.unstable_next=function(F){switch(v){case 1:case 2:case 3:var W=3;break;default:W=v}var K=v;v=W;try{return F()}finally{v=K}},t.unstable_pauseExecution=function(){},t.unstable_requestPaint=function(){},t.unstable_runWithPriority=function(F,W){switch(F){case 1:case 2:case 3:case 4:case 5:break;default:F=3}var K=v;v=F;try{return W()}finally{v=K}},t.unstable_scheduleCallback=function(F,W,K){var ce=t.unstable_now();switch(typeof K=="object"&&K!==null?(K=K.delay,K=typeof K=="number"&&0<K?ce+K:ce):K=ce,F){case 1:var se=-1;break;case 2:se=250;break;case 5:se=1073741823;break;case 4:se=1e4;break;default:se=5e3}return se=K+se,F={id:p++,callback:W,priorityLevel:F,startTime:K,expirationTime:se,sortIndex:-1},K>ce?(F.sortIndex=K,e(d,F),n(u)===null&&F===n(d)&&(C?(x(g),g=-1):C=!0,ee(D,K-ce))):(F.sortIndex=se,e(u,F),b||T||(b=!0,fn(V))),F},t.unstable_shouldYield=A,t.unstable_wrapCallback=function(F){var W=v;return function(){var K=v;v=W;try{return F.apply(this,arguments)}finally{v=K}}}})(Fv);Ov.exports=Fv;var VE=Ov.exports;/**
 * @license React
 * react-dom.production.min.js
 *
 * Copyright (c) Facebook, Inc. and its affiliates.
 *
 * This source code is licensed under the MIT license found in the
 * LICENSE file in the root directory of this source tree.
 */var OE=M,zt=VE;function B(t){for(var e="https://reactjs.org/docs/error-decoder.html?invariant="+t,n=1;n<arguments.length;n++)e+="&args[]="+encodeURIComponent(arguments[n]);return"Minified React error #"+t+"; visit "+e+" for the full message or use the non-minified dev environment for full errors and additional helpful warnings."}var zv=new Set,jo={};function wi(t,e){ds(t,e),ds(t+"Capture",e)}function ds(t,e){for(jo[t]=e,t=0;t<e.length;t++)zv.add(e[t])}var Un=!(typeof window>"u"||typeof window.document>"u"||typeof window.document.createElement>"u"),_d=Object.prototype.hasOwnProperty,FE=/^[:A-Z_a-z\u00C0-\u00D6\u00D8-\u00F6\u00F8-\u02FF\u0370-\u037D\u037F-\u1FFF\u200C-\u200D\u2070-\u218F\u2C00-\u2FEF\u3001-\uD7FF\uF900-\uFDCF\uFDF0-\uFFFD][:A-Z_a-z\u00C0-\u00D6\u00D8-\u00F6\u00F8-\u02FF\u0370-\u037D\u037F-\u1FFF\u200C-\u200D\u2070-\u218F\u2C00-\u2FEF\u3001-\uD7FF\uF900-\uFDCF\uFDF0-\uFFFD\-.0-9\u00B7\u0300-\u036F\u203F-\u2040]*$/,Lm={},Vm={};function zE(t){return _d.call(Vm,t)?!0:_d.call(Lm,t)?!1:FE.test(t)?Vm[t]=!0:(Lm[t]=!0,!1)}function UE(t,e,n,r){if(n!==null&&n.type===0)return!1;switch(typeof e){case"function":case"symbol":return!0;case"boolean":return r?!1:n!==null?!n.acceptsBooleans:(t=t.toLowerCase().slice(0,5),t!=="data-"&&t!=="aria-");default:return!1}}function BE(t,e,n,r){if(e===null||typeof e>"u"||UE(t,e,n,r))return!0;if(r)return!1;if(n!==null)switch(n.type){case 3:return!e;case 4:return e===!1;case 5:return isNaN(e);case 6:return isNaN(e)||1>e}return!1}function Tt(t,e,n,r,i,s,o){this.acceptsBooleans=e===2||e===3||e===4,this.attributeName=r,this.attributeNamespace=i,this.mustUseProperty=n,this.propertyName=t,this.type=e,this.sanitizeURL=s,this.removeEmptyString=o}var at={};"children dangerouslySetInnerHTML defaultValue defaultChecked innerHTML suppressContentEditableWarning suppressHydrationWarning style".split(" ").forEach(function(t){at[t]=new Tt(t,0,!1,t,null,!1,!1)});[["acceptCharset","accept-charset"],["className","class"],["htmlFor","for"],["httpEquiv","http-equiv"]].forEach(function(t){var e=t[0];at[e]=new Tt(e,1,!1,t[1],null,!1,!1)});["contentEditable","draggable","spellCheck","value"].forEach(function(t){at[t]=new Tt(t,2,!1,t.toLowerCase(),null,!1,!1)});["autoReverse","externalResourcesRequired","focusable","preserveAlpha"].forEach(function(t){at[t]=new Tt(t,2,!1,t,null,!1,!1)});"allowFullScreen async autoFocus autoPlay controls default defer disabled disablePictureInPicture disableRemotePlayback formNoValidate hidden loop noModule noValidate open playsInline readOnly required reversed scoped seamless itemScope".split(" ").forEach(function(t){at[t]=new Tt(t,3,!1,t.toLowerCase(),null,!1,!1)});["checked","multiple","muted","selected"].forEach(function(t){at[t]=new Tt(t,3,!0,t,null,!1,!1)});["capture","download"].forEach(function(t){at[t]=new Tt(t,4,!1,t,null,!1,!1)});["cols","rows","size","span"].forEach(function(t){at[t]=new Tt(t,6,!1,t,null,!1,!1)});["rowSpan","start"].forEach(function(t){at[t]=new Tt(t,5,!1,t.toLowerCase(),null,!1,!1)});var ef=/[\-:]([a-z])/g;function tf(t){return t[1].toUpperCase()}"accent-height alignment-baseline arabic-form baseline-shift cap-height clip-path clip-rule color-interpolation color-interpolation-filters color-profile color-rendering dominant-baseline enable-background fill-opacity fill-rule flood-color flood-opacity font-family font-size font-size-adjust font-stretch font-style font-variant font-weight glyph-name glyph-orientation-horizontal glyph-orientation-vertical horiz-adv-x horiz-origin-x image-rendering letter-spacing lighting-color marker-end marker-mid marker-start overline-position overline-thickness paint-order panose-1 pointer-events rendering-intent shape-rendering stop-color stop-opacity strikethrough-position strikethrough-thickness stroke-dasharray stroke-dashoffset stroke-linecap stroke-linejoin stroke-miterlimit stroke-opacity stroke-width text-anchor text-decoration text-rendering underline-position underline-thickness unicode-bidi unicode-range units-per-em v-alphabetic v-hanging v-ideographic v-mathematical vector-effect vert-adv-y vert-origin-x vert-origin-y word-spacing writing-mode xmlns:xlink x-height".split(" ").forEach(function(t){var e=t.replace(ef,tf);at[e]=new Tt(e,1,!1,t,null,!1,!1)});"xlink:actuate xlink:arcrole xlink:role xlink:show xlink:title xlink:type".split(" ").forEach(function(t){var e=t.replace(ef,tf);at[e]=new Tt(e,1,!1,t,"http://www.w3.org/1999/xlink",!1,!1)});["xml:base","xml:lang","xml:space"].forEach(function(t){var e=t.replace(ef,tf);at[e]=new Tt(e,1,!1,t,"http://www.w3.org/XML/1998/namespace",!1,!1)});["tabIndex","crossOrigin"].forEach(function(t){at[t]=new Tt(t,1,!1,t.toLowerCase(),null,!1,!1)});at.xlinkHref=new Tt("xlinkHref",1,!1,"xlink:href","http://www.w3.org/1999/xlink",!0,!1);["src","href","action","formAction"].forEach(function(t){at[t]=new Tt(t,1,!1,t.toLowerCase(),null,!0,!0)});function nf(t,e,n,r){var i=at.hasOwnProperty(e)?at[e]:null;(i!==null?i.type!==0:r||!(2<e.length)||e[0]!=="o"&&e[0]!=="O"||e[1]!=="n"&&e[1]!=="N")&&(BE(e,n,i,r)&&(n=null),r||i===null?zE(e)&&(n===null?t.removeAttribute(e):t.setAttribute(e,""+n)):i.mustUseProperty?t[i.propertyName]=n===null?i.type===3?!1:"":n:(e=i.attributeName,r=i.attributeNamespace,n===null?t.removeAttribute(e):(i=i.type,n=i===3||i===4&&n===!0?"":""+n,r?t.setAttributeNS(r,e,n):t.setAttribute(e,n))))}var Qn=OE.__SECRET_INTERNALS_DO_NOT_USE_OR_YOU_WILL_BE_FIRED,Ja=Symbol.for("react.element"),Ui=Symbol.for("react.portal"),Bi=Symbol.for("react.fragment"),rf=Symbol.for("react.strict_mode"),wd=Symbol.for("react.profiler"),Uv=Symbol.for("react.provider"),Bv=Symbol.for("react.context"),sf=Symbol.for("react.forward_ref"),xd=Symbol.for("react.suspense"),Ed=Symbol.for("react.suspense_list"),of=Symbol.for("react.memo"),ar=Symbol.for("react.lazy"),$v=Symbol.for("react.offscreen"),Om=Symbol.iterator;function Xs(t){return t===null||typeof t!="object"?null:(t=Om&&t[Om]||t["@@iterator"],typeof t=="function"?t:null)}var Ce=Object.assign,Pc;function oo(t){if(Pc===void 0)try{throw Error()}catch(n){var e=n.stack.trim().match(/\n( *(at )?)/);Pc=e&&e[1]||""}return`
`+Pc+t}var Nc=!1;function Dc(t,e){if(!t||Nc)return"";Nc=!0;var n=Error.prepareStackTrace;Error.prepareStackTrace=void 0;try{if(e)if(e=function(){throw Error()},Object.defineProperty(e.prototype,"props",{set:function(){throw Error()}}),typeof Reflect=="object"&&Reflect.construct){try{Reflect.construct(e,[])}catch(d){var r=d}Reflect.construct(t,[],e)}else{try{e.call()}catch(d){r=d}t.call(e.prototype)}else{try{throw Error()}catch(d){r=d}t()}}catch(d){if(d&&r&&typeof d.stack=="string"){for(var i=d.stack.split(`
`),s=r.stack.split(`
`),o=i.length-1,l=s.length-1;1<=o&&0<=l&&i[o]!==s[l];)l--;for(;1<=o&&0<=l;o--,l--)if(i[o]!==s[l]){if(o!==1||l!==1)do if(o--,l--,0>l||i[o]!==s[l]){var u=`
`+i[o].replace(" at new "," at ");return t.displayName&&u.includes("<anonymous>")&&(u=u.replace("<anonymous>",t.displayName)),u}while(1<=o&&0<=l);break}}}finally{Nc=!1,Error.prepareStackTrace=n}return(t=t?t.displayName||t.name:"")?oo(t):""}function $E(t){switch(t.tag){case 5:return oo(t.type);case 16:return oo("Lazy");case 13:return oo("Suspense");case 19:return oo("SuspenseList");case 0:case 2:case 15:return t=Dc(t.type,!1),t;case 11:return t=Dc(t.type.render,!1),t;case 1:return t=Dc(t.type,!0),t;default:return""}}function Id(t){if(t==null)return null;if(typeof t=="function")return t.displayName||t.name||null;if(typeof t=="string")return t;switch(t){case Bi:return"Fragment";case Ui:return"Portal";case wd:return"Profiler";case rf:return"StrictMode";case xd:return"Suspense";case Ed:return"SuspenseList"}if(typeof t=="object")switch(t.$$typeof){case Bv:return(t.displayName||"Context")+".Consumer";case Uv:return(t._context.displayName||"Context")+".Provider";case sf:var e=t.render;return t=t.displayName,t||(t=e.displayName||e.name||"",t=t!==""?"ForwardRef("+t+")":"ForwardRef"),t;case of:return e=t.displayName||null,e!==null?e:Id(t.type)||"Memo";case ar:e=t._payload,t=t._init;try{return Id(t(e))}catch{}}return null}function WE(t){var e=t.type;switch(t.tag){case 24:return"Cache";case 9:return(e.displayName||"Context")+".Consumer";case 10:return(e._context.displayName||"Context")+".Provider";case 18:return"DehydratedFragment";case 11:return t=e.render,t=t.displayName||t.name||"",e.displayName||(t!==""?"ForwardRef("+t+")":"ForwardRef");case 7:return"Fragment";case 5:return e;case 4:return"Portal";case 3:return"Root";case 6:return"Text";case 16:return Id(e);case 8:return e===rf?"StrictMode":"Mode";case 22:return"Offscreen";case 12:return"Profiler";case 21:return"Scope";case 13:return"Suspense";case 19:return"SuspenseList";case 25:return"TracingMarker";case 1:case 0:case 17:case 2:case 14:case 15:if(typeof e=="function")return e.displayName||e.name||null;if(typeof e=="string")return e}return null}function Rr(t){switch(typeof t){case"boolean":case"number":case"string":case"undefined":return t;case"object":return t;default:return""}}function Wv(t){var e=t.type;return(t=t.nodeName)&&t.toLowerCase()==="input"&&(e==="checkbox"||e==="radio")}function HE(t){var e=Wv(t)?"checked":"value",n=Object.getOwnPropertyDescriptor(t.constructor.prototype,e),r=""+t[e];if(!t.hasOwnProperty(e)&&typeof n<"u"&&typeof n.get=="function"&&typeof n.set=="function"){var i=n.get,s=n.set;return Object.defineProperty(t,e,{configurable:!0,get:function(){return i.call(this)},set:function(o){r=""+o,s.call(this,o)}}),Object.defineProperty(t,e,{enumerable:n.enumerable}),{getValue:function(){return r},setValue:function(o){r=""+o},stopTracking:function(){t._valueTracker=null,delete t[e]}}}}function Za(t){t._valueTracker||(t._valueTracker=HE(t))}function Hv(t){if(!t)return!1;var e=t._valueTracker;if(!e)return!0;var n=e.getValue(),r="";return t&&(r=Wv(t)?t.checked?"true":"false":t.value),t=r,t!==n?(e.setValue(t),!0):!1}function Ul(t){if(t=t||(typeof document<"u"?document:void 0),typeof t>"u")return null;try{return t.activeElement||t.body}catch{return t.body}}function Td(t,e){var n=e.checked;return Ce({},e,{defaultChecked:void 0,defaultValue:void 0,value:void 0,checked:n??t._wrapperState.initialChecked})}function Fm(t,e){var n=e.defaultValue==null?"":e.defaultValue,r=e.checked!=null?e.checked:e.defaultChecked;n=Rr(e.value!=null?e.value:n),t._wrapperState={initialChecked:r,initialValue:n,controlled:e.type==="checkbox"||e.type==="radio"?e.checked!=null:e.value!=null}}function qv(t,e){e=e.checked,e!=null&&nf(t,"checked",e,!1)}function Sd(t,e){qv(t,e);var n=Rr(e.value),r=e.type;if(n!=null)r==="number"?(n===0&&t.value===""||t.value!=n)&&(t.value=""+n):t.value!==""+n&&(t.value=""+n);else if(r==="submit"||r==="reset"){t.removeAttribute("value");return}e.hasOwnProperty("value")?kd(t,e.type,n):e.hasOwnProperty("defaultValue")&&kd(t,e.type,Rr(e.defaultValue)),e.checked==null&&e.defaultChecked!=null&&(t.defaultChecked=!!e.defaultChecked)}function zm(t,e,n){if(e.hasOwnProperty("value")||e.hasOwnProperty("defaultValue")){var r=e.type;if(!(r!=="submit"&&r!=="reset"||e.value!==void 0&&e.value!==null))return;e=""+t._wrapperState.initialValue,n||e===t.value||(t.value=e),t.defaultValue=e}n=t.name,n!==""&&(t.name=""),t.defaultChecked=!!t._wrapperState.initialChecked,n!==""&&(t.name=n)}function kd(t,e,n){(e!=="number"||Ul(t.ownerDocument)!==t)&&(n==null?t.defaultValue=""+t._wrapperState.initialValue:t.defaultValue!==""+n&&(t.defaultValue=""+n))}var ao=Array.isArray;function ts(t,e,n,r){if(t=t.options,e){e={};for(var i=0;i<n.length;i++)e["$"+n[i]]=!0;for(n=0;n<t.length;n++)i=e.hasOwnProperty("$"+t[n].value),t[n].selected!==i&&(t[n].selected=i),i&&r&&(t[n].defaultSelected=!0)}else{for(n=""+Rr(n),e=null,i=0;i<t.length;i++){if(t[i].value===n){t[i].selected=!0,r&&(t[i].defaultSelected=!0);return}e!==null||t[i].disabled||(e=t[i])}e!==null&&(e.selected=!0)}}function Ad(t,e){if(e.dangerouslySetInnerHTML!=null)throw Error(B(91));return Ce({},e,{value:void 0,defaultValue:void 0,children:""+t._wrapperState.initialValue})}function Um(t,e){var n=e.value;if(n==null){if(n=e.children,e=e.defaultValue,n!=null){if(e!=null)throw Error(B(92));if(ao(n)){if(1<n.length)throw Error(B(93));n=n[0]}e=n}e==null&&(e=""),n=e}t._wrapperState={initialValue:Rr(n)}}function Kv(t,e){var n=Rr(e.value),r=Rr(e.defaultValue);n!=null&&(n=""+n,n!==t.value&&(t.value=n),e.defaultValue==null&&t.defaultValue!==n&&(t.defaultValue=n)),r!=null&&(t.defaultValue=""+r)}function Bm(t){var e=t.textContent;e===t._wrapperState.initialValue&&e!==""&&e!==null&&(t.value=e)}function Gv(t){switch(t){case"svg":return"http://www.w3.org/2000/svg";case"math":return"http://www.w3.org/1998/Math/MathML";default:return"http://www.w3.org/1999/xhtml"}}function bd(t,e){return t==null||t==="http://www.w3.org/1999/xhtml"?Gv(e):t==="http://www.w3.org/2000/svg"&&e==="foreignObject"?"http://www.w3.org/1999/xhtml":t}var el,Qv=function(t){return typeof MSApp<"u"&&MSApp.execUnsafeLocalFunction?function(e,n,r,i){MSApp.execUnsafeLocalFunction(function(){return t(e,n,r,i)})}:t}(function(t,e){if(t.namespaceURI!=="http://www.w3.org/2000/svg"||"innerHTML"in t)t.innerHTML=e;else{for(el=el||document.createElement("div"),el.innerHTML="<svg>"+e.valueOf().toString()+"</svg>",e=el.firstChild;t.firstChild;)t.removeChild(t.firstChild);for(;e.firstChild;)t.appendChild(e.firstChild)}});function Mo(t,e){if(e){var n=t.firstChild;if(n&&n===t.lastChild&&n.nodeType===3){n.nodeValue=e;return}}t.textContent=e}var vo={animationIterationCount:!0,aspectRatio:!0,borderImageOutset:!0,borderImageSlice:!0,borderImageWidth:!0,boxFlex:!0,boxFlexGroup:!0,boxOrdinalGroup:!0,columnCount:!0,columns:!0,flex:!0,flexGrow:!0,flexPositive:!0,flexShrink:!0,flexNegative:!0,flexOrder:!0,gridArea:!0,gridRow:!0,gridRowEnd:!0,gridRowSpan:!0,gridRowStart:!0,gridColumn:!0,gridColumnEnd:!0,gridColumnSpan:!0,gridColumnStart:!0,fontWeight:!0,lineClamp:!0,lineHeight:!0,opacity:!0,order:!0,orphans:!0,tabSize:!0,widows:!0,zIndex:!0,zoom:!0,fillOpacity:!0,floodOpacity:!0,stopOpacity:!0,strokeDasharray:!0,strokeDashoffset:!0,strokeMiterlimit:!0,strokeOpacity:!0,strokeWidth:!0},qE=["Webkit","ms","Moz","O"];Object.keys(vo).forEach(function(t){qE.forEach(function(e){e=e+t.charAt(0).toUpperCase()+t.substring(1),vo[e]=vo[t]})});function Yv(t,e,n){return e==null||typeof e=="boolean"||e===""?"":n||typeof e!="number"||e===0||vo.hasOwnProperty(t)&&vo[t]?(""+e).trim():e+"px"}function Xv(t,e){t=t.style;for(var n in e)if(e.hasOwnProperty(n)){var r=n.indexOf("--")===0,i=Yv(n,e[n],r);n==="float"&&(n="cssFloat"),r?t.setProperty(n,i):t[n]=i}}var KE=Ce({menuitem:!0},{area:!0,base:!0,br:!0,col:!0,embed:!0,hr:!0,img:!0,input:!0,keygen:!0,link:!0,meta:!0,param:!0,source:!0,track:!0,wbr:!0});function Cd(t,e){if(e){if(KE[t]&&(e.children!=null||e.dangerouslySetInnerHTML!=null))throw Error(B(137,t));if(e.dangerouslySetInnerHTML!=null){if(e.children!=null)throw Error(B(60));if(typeof e.dangerouslySetInnerHTML!="object"||!("__html"in e.dangerouslySetInnerHTML))throw Error(B(61))}if(e.style!=null&&typeof e.style!="object")throw Error(B(62))}}function Rd(t,e){if(t.indexOf("-")===-1)return typeof e.is=="string";switch(t){case"annotation-xml":case"color-profile":case"font-face":case"font-face-src":case"font-face-uri":case"font-face-format":case"font-face-name":case"missing-glyph":return!1;default:return!0}}var Pd=null;function af(t){return t=t.target||t.srcElement||window,t.correspondingUseElement&&(t=t.correspondingUseElement),t.nodeType===3?t.parentNode:t}var Nd=null,ns=null,rs=null;function $m(t){if(t=ma(t)){if(typeof Nd!="function")throw Error(B(280));var e=t.stateNode;e&&(e=Du(e),Nd(t.stateNode,t.type,e))}}function Jv(t){ns?rs?rs.push(t):rs=[t]:ns=t}function Zv(){if(ns){var t=ns,e=rs;if(rs=ns=null,$m(t),e)for(t=0;t<e.length;t++)$m(e[t])}}function e_(t,e){return t(e)}function t_(){}var jc=!1;function n_(t,e,n){if(jc)return t(e,n);jc=!0;try{return e_(t,e,n)}finally{jc=!1,(ns!==null||rs!==null)&&(t_(),Zv())}}function Lo(t,e){var n=t.stateNode;if(n===null)return null;var r=Du(n);if(r===null)return null;n=r[e];e:switch(e){case"onClick":case"onClickCapture":case"onDoubleClick":case"onDoubleClickCapture":case"onMouseDown":case"onMouseDownCapture":case"onMouseMove":case"onMouseMoveCapture":case"onMouseUp":case"onMouseUpCapture":case"onMouseEnter":(r=!r.disabled)||(t=t.type,r=!(t==="button"||t==="input"||t==="select"||t==="textarea")),t=!r;break e;default:t=!1}if(t)return null;if(n&&typeof n!="function")throw Error(B(231,e,typeof n));return n}var Dd=!1;if(Un)try{var Js={};Object.defineProperty(Js,"passive",{get:function(){Dd=!0}}),window.addEventListener("test",Js,Js),window.removeEventListener("test",Js,Js)}catch{Dd=!1}function GE(t,e,n,r,i,s,o,l,u){var d=Array.prototype.slice.call(arguments,3);try{e.apply(n,d)}catch(p){this.onError(p)}}var _o=!1,Bl=null,$l=!1,jd=null,QE={onError:function(t){_o=!0,Bl=t}};function YE(t,e,n,r,i,s,o,l,u){_o=!1,Bl=null,GE.apply(QE,arguments)}function XE(t,e,n,r,i,s,o,l,u){if(YE.apply(this,arguments),_o){if(_o){var d=Bl;_o=!1,Bl=null}else throw Error(B(198));$l||($l=!0,jd=d)}}function xi(t){var e=t,n=t;if(t.alternate)for(;e.return;)e=e.return;else{t=e;do e=t,e.flags&4098&&(n=e.return),t=e.return;while(t)}return e.tag===3?n:null}function r_(t){if(t.tag===13){var e=t.memoizedState;if(e===null&&(t=t.alternate,t!==null&&(e=t.memoizedState)),e!==null)return e.dehydrated}return null}function Wm(t){if(xi(t)!==t)throw Error(B(188))}function JE(t){var e=t.alternate;if(!e){if(e=xi(t),e===null)throw Error(B(188));return e!==t?null:t}for(var n=t,r=e;;){var i=n.return;if(i===null)break;var s=i.alternate;if(s===null){if(r=i.return,r!==null){n=r;continue}break}if(i.child===s.child){for(s=i.child;s;){if(s===n)return Wm(i),t;if(s===r)return Wm(i),e;s=s.sibling}throw Error(B(188))}if(n.return!==r.return)n=i,r=s;else{for(var o=!1,l=i.child;l;){if(l===n){o=!0,n=i,r=s;break}if(l===r){o=!0,r=i,n=s;break}l=l.sibling}if(!o){for(l=s.child;l;){if(l===n){o=!0,n=s,r=i;break}if(l===r){o=!0,r=s,n=i;break}l=l.sibling}if(!o)throw Error(B(189))}}if(n.alternate!==r)throw Error(B(190))}if(n.tag!==3)throw Error(B(188));return n.stateNode.current===n?t:e}function i_(t){return t=JE(t),t!==null?s_(t):null}function s_(t){if(t.tag===5||t.tag===6)return t;for(t=t.child;t!==null;){var e=s_(t);if(e!==null)return e;t=t.sibling}return null}var o_=zt.unstable_scheduleCallback,Hm=zt.unstable_cancelCallback,ZE=zt.unstable_shouldYield,eI=zt.unstable_requestPaint,Fe=zt.unstable_now,tI=zt.unstable_getCurrentPriorityLevel,lf=zt.unstable_ImmediatePriority,a_=zt.unstable_UserBlockingPriority,Wl=zt.unstable_NormalPriority,nI=zt.unstable_LowPriority,l_=zt.unstable_IdlePriority,Cu=null,wn=null;function rI(t){if(wn&&typeof wn.onCommitFiberRoot=="function")try{wn.onCommitFiberRoot(Cu,t,void 0,(t.current.flags&128)===128)}catch{}}var rn=Math.clz32?Math.clz32:oI,iI=Math.log,sI=Math.LN2;function oI(t){return t>>>=0,t===0?32:31-(iI(t)/sI|0)|0}var tl=64,nl=4194304;function lo(t){switch(t&-t){case 1:return 1;case 2:return 2;case 4:return 4;case 8:return 8;case 16:return 16;case 32:return 32;case 64:case 128:case 256:case 512:case 1024:case 2048:case 4096:case 8192:case 16384:case 32768:case 65536:case 131072:case 262144:case 524288:case 1048576:case 2097152:return t&4194240;case 4194304:case 8388608:case 16777216:case 33554432:case 67108864:return t&130023424;case 134217728:return 134217728;case 268435456:return 268435456;case 536870912:return 536870912;case 1073741824:return 1073741824;default:return t}}function Hl(t,e){var n=t.pendingLanes;if(n===0)return 0;var r=0,i=t.suspendedLanes,s=t.pingedLanes,o=n&268435455;if(o!==0){var l=o&~i;l!==0?r=lo(l):(s&=o,s!==0&&(r=lo(s)))}else o=n&~i,o!==0?r=lo(o):s!==0&&(r=lo(s));if(r===0)return 0;if(e!==0&&e!==r&&!(e&i)&&(i=r&-r,s=e&-e,i>=s||i===16&&(s&4194240)!==0))return e;if(r&4&&(r|=n&16),e=t.entangledLanes,e!==0)for(t=t.entanglements,e&=r;0<e;)n=31-rn(e),i=1<<n,r|=t[n],e&=~i;return r}function aI(t,e){switch(t){case 1:case 2:case 4:return e+250;case 8:case 16:case 32:case 64:case 128:case 256:case 512:case 1024:case 2048:case 4096:case 8192:case 16384:case 32768:case 65536:case 131072:case 262144:case 524288:case 1048576:case 2097152:return e+5e3;case 4194304:case 8388608:case 16777216:case 33554432:case 67108864:return-1;case 134217728:case 268435456:case 536870912:case 1073741824:return-1;default:return-1}}function lI(t,e){for(var n=t.suspendedLanes,r=t.pingedLanes,i=t.expirationTimes,s=t.pendingLanes;0<s;){var o=31-rn(s),l=1<<o,u=i[o];u===-1?(!(l&n)||l&r)&&(i[o]=aI(l,e)):u<=e&&(t.expiredLanes|=l),s&=~l}}function Md(t){return t=t.pendingLanes&-1073741825,t!==0?t:t&1073741824?1073741824:0}function u_(){var t=tl;return tl<<=1,!(tl&4194240)&&(tl=64),t}function Mc(t){for(var e=[],n=0;31>n;n++)e.push(t);return e}function fa(t,e,n){t.pendingLanes|=e,e!==536870912&&(t.suspendedLanes=0,t.pingedLanes=0),t=t.eventTimes,e=31-rn(e),t[e]=n}function uI(t,e){var n=t.pendingLanes&~e;t.pendingLanes=e,t.suspendedLanes=0,t.pingedLanes=0,t.expiredLanes&=e,t.mutableReadLanes&=e,t.entangledLanes&=e,e=t.entanglements;var r=t.eventTimes;for(t=t.expirationTimes;0<n;){var i=31-rn(n),s=1<<i;e[i]=0,r[i]=-1,t[i]=-1,n&=~s}}function uf(t,e){var n=t.entangledLanes|=e;for(t=t.entanglements;n;){var r=31-rn(n),i=1<<r;i&e|t[r]&e&&(t[r]|=e),n&=~i}}var me=0;function c_(t){return t&=-t,1<t?4<t?t&268435455?16:536870912:4:1}var d_,cf,h_,f_,p_,Ld=!1,rl=[],vr=null,_r=null,wr=null,Vo=new Map,Oo=new Map,ur=[],cI="mousedown mouseup touchcancel touchend touchstart auxclick dblclick pointercancel pointerdown pointerup dragend dragstart drop compositionend compositionstart keydown keypress keyup input textInput copy cut paste click change contextmenu reset submit".split(" ");function qm(t,e){switch(t){case"focusin":case"focusout":vr=null;break;case"dragenter":case"dragleave":_r=null;break;case"mouseover":case"mouseout":wr=null;break;case"pointerover":case"pointerout":Vo.delete(e.pointerId);break;case"gotpointercapture":case"lostpointercapture":Oo.delete(e.pointerId)}}function Zs(t,e,n,r,i,s){return t===null||t.nativeEvent!==s?(t={blockedOn:e,domEventName:n,eventSystemFlags:r,nativeEvent:s,targetContainers:[i]},e!==null&&(e=ma(e),e!==null&&cf(e)),t):(t.eventSystemFlags|=r,e=t.targetContainers,i!==null&&e.indexOf(i)===-1&&e.push(i),t)}function dI(t,e,n,r,i){switch(e){case"focusin":return vr=Zs(vr,t,e,n,r,i),!0;case"dragenter":return _r=Zs(_r,t,e,n,r,i),!0;case"mouseover":return wr=Zs(wr,t,e,n,r,i),!0;case"pointerover":var s=i.pointerId;return Vo.set(s,Zs(Vo.get(s)||null,t,e,n,r,i)),!0;case"gotpointercapture":return s=i.pointerId,Oo.set(s,Zs(Oo.get(s)||null,t,e,n,r,i)),!0}return!1}function m_(t){var e=ti(t.target);if(e!==null){var n=xi(e);if(n!==null){if(e=n.tag,e===13){if(e=r_(n),e!==null){t.blockedOn=e,p_(t.priority,function(){h_(n)});return}}else if(e===3&&n.stateNode.current.memoizedState.isDehydrated){t.blockedOn=n.tag===3?n.stateNode.containerInfo:null;return}}}t.blockedOn=null}function El(t){if(t.blockedOn!==null)return!1;for(var e=t.targetContainers;0<e.length;){var n=Vd(t.domEventName,t.eventSystemFlags,e[0],t.nativeEvent);if(n===null){n=t.nativeEvent;var r=new n.constructor(n.type,n);Pd=r,n.target.dispatchEvent(r),Pd=null}else return e=ma(n),e!==null&&cf(e),t.blockedOn=n,!1;e.shift()}return!0}function Km(t,e,n){El(t)&&n.delete(e)}function hI(){Ld=!1,vr!==null&&El(vr)&&(vr=null),_r!==null&&El(_r)&&(_r=null),wr!==null&&El(wr)&&(wr=null),Vo.forEach(Km),Oo.forEach(Km)}function eo(t,e){t.blockedOn===e&&(t.blockedOn=null,Ld||(Ld=!0,zt.unstable_scheduleCallback(zt.unstable_NormalPriority,hI)))}function Fo(t){function e(i){return eo(i,t)}if(0<rl.length){eo(rl[0],t);for(var n=1;n<rl.length;n++){var r=rl[n];r.blockedOn===t&&(r.blockedOn=null)}}for(vr!==null&&eo(vr,t),_r!==null&&eo(_r,t),wr!==null&&eo(wr,t),Vo.forEach(e),Oo.forEach(e),n=0;n<ur.length;n++)r=ur[n],r.blockedOn===t&&(r.blockedOn=null);for(;0<ur.length&&(n=ur[0],n.blockedOn===null);)m_(n),n.blockedOn===null&&ur.shift()}var is=Qn.ReactCurrentBatchConfig,ql=!0;function fI(t,e,n,r){var i=me,s=is.transition;is.transition=null;try{me=1,df(t,e,n,r)}finally{me=i,is.transition=s}}function pI(t,e,n,r){var i=me,s=is.transition;is.transition=null;try{me=4,df(t,e,n,r)}finally{me=i,is.transition=s}}function df(t,e,n,r){if(ql){var i=Vd(t,e,n,r);if(i===null)Hc(t,e,r,Kl,n),qm(t,r);else if(dI(i,t,e,n,r))r.stopPropagation();else if(qm(t,r),e&4&&-1<cI.indexOf(t)){for(;i!==null;){var s=ma(i);if(s!==null&&d_(s),s=Vd(t,e,n,r),s===null&&Hc(t,e,r,Kl,n),s===i)break;i=s}i!==null&&r.stopPropagation()}else Hc(t,e,r,null,n)}}var Kl=null;function Vd(t,e,n,r){if(Kl=null,t=af(r),t=ti(t),t!==null)if(e=xi(t),e===null)t=null;else if(n=e.tag,n===13){if(t=r_(e),t!==null)return t;t=null}else if(n===3){if(e.stateNode.current.memoizedState.isDehydrated)return e.tag===3?e.stateNode.containerInfo:null;t=null}else e!==t&&(t=null);return Kl=t,null}function g_(t){switch(t){case"cancel":case"click":case"close":case"contextmenu":case"copy":case"cut":case"auxclick":case"dblclick":case"dragend":case"dragstart":case"drop":case"focusin":case"focusout":case"input":case"invalid":case"keydown":case"keypress":case"keyup":case"mousedown":case"mouseup":case"paste":case"pause":case"play":case"pointercancel":case"pointerdown":case"pointerup":case"ratechange":case"reset":case"resize":case"seeked":case"submit":case"touchcancel":case"touchend":case"touchstart":case"volumechange":case"change":case"selectionchange":case"textInput":case"compositionstart":case"compositionend":case"compositionupdate":case"beforeblur":case"afterblur":case"beforeinput":case"blur":case"fullscreenchange":case"focus":case"hashchange":case"popstate":case"select":case"selectstart":return 1;case"drag":case"dragenter":case"dragexit":case"dragleave":case"dragover":case"mousemove":case"mouseout":case"mouseover":case"pointermove":case"pointerout":case"pointerover":case"scroll":case"toggle":case"touchmove":case"wheel":case"mouseenter":case"mouseleave":case"pointerenter":case"pointerleave":return 4;case"message":switch(tI()){case lf:return 1;case a_:return 4;case Wl:case nI:return 16;case l_:return 536870912;default:return 16}default:return 16}}var mr=null,hf=null,Il=null;function y_(){if(Il)return Il;var t,e=hf,n=e.length,r,i="value"in mr?mr.value:mr.textContent,s=i.length;for(t=0;t<n&&e[t]===i[t];t++);var o=n-t;for(r=1;r<=o&&e[n-r]===i[s-r];r++);return Il=i.slice(t,1<r?1-r:void 0)}function Tl(t){var e=t.keyCode;return"charCode"in t?(t=t.charCode,t===0&&e===13&&(t=13)):t=e,t===10&&(t=13),32<=t||t===13?t:0}function il(){return!0}function Gm(){return!1}function Bt(t){function e(n,r,i,s,o){this._reactName=n,this._targetInst=i,this.type=r,this.nativeEvent=s,this.target=o,this.currentTarget=null;for(var l in t)t.hasOwnProperty(l)&&(n=t[l],this[l]=n?n(s):s[l]);return this.isDefaultPrevented=(s.defaultPrevented!=null?s.defaultPrevented:s.returnValue===!1)?il:Gm,this.isPropagationStopped=Gm,this}return Ce(e.prototype,{preventDefault:function(){this.defaultPrevented=!0;var n=this.nativeEvent;n&&(n.preventDefault?n.preventDefault():typeof n.returnValue!="unknown"&&(n.returnValue=!1),this.isDefaultPrevented=il)},stopPropagation:function(){var n=this.nativeEvent;n&&(n.stopPropagation?n.stopPropagation():typeof n.cancelBubble!="unknown"&&(n.cancelBubble=!0),this.isPropagationStopped=il)},persist:function(){},isPersistent:il}),e}var ks={eventPhase:0,bubbles:0,cancelable:0,timeStamp:function(t){return t.timeStamp||Date.now()},defaultPrevented:0,isTrusted:0},ff=Bt(ks),pa=Ce({},ks,{view:0,detail:0}),mI=Bt(pa),Lc,Vc,to,Ru=Ce({},pa,{screenX:0,screenY:0,clientX:0,clientY:0,pageX:0,pageY:0,ctrlKey:0,shiftKey:0,altKey:0,metaKey:0,getModifierState:pf,button:0,buttons:0,relatedTarget:function(t){return t.relatedTarget===void 0?t.fromElement===t.srcElement?t.toElement:t.fromElement:t.relatedTarget},movementX:function(t){return"movementX"in t?t.movementX:(t!==to&&(to&&t.type==="mousemove"?(Lc=t.screenX-to.screenX,Vc=t.screenY-to.screenY):Vc=Lc=0,to=t),Lc)},movementY:function(t){return"movementY"in t?t.movementY:Vc}}),Qm=Bt(Ru),gI=Ce({},Ru,{dataTransfer:0}),yI=Bt(gI),vI=Ce({},pa,{relatedTarget:0}),Oc=Bt(vI),_I=Ce({},ks,{animationName:0,elapsedTime:0,pseudoElement:0}),wI=Bt(_I),xI=Ce({},ks,{clipboardData:function(t){return"clipboardData"in t?t.clipboardData:window.clipboardData}}),EI=Bt(xI),II=Ce({},ks,{data:0}),Ym=Bt(II),TI={Esc:"Escape",Spacebar:" ",Left:"ArrowLeft",Up:"ArrowUp",Right:"ArrowRight",Down:"ArrowDown",Del:"Delete",Win:"OS",Menu:"ContextMenu",Apps:"ContextMenu",Scroll:"ScrollLock",MozPrintableKey:"Unidentified"},SI={8:"Backspace",9:"Tab",12:"Clear",13:"Enter",16:"Shift",17:"Control",18:"Alt",19:"Pause",20:"CapsLock",27:"Escape",32:" ",33:"PageUp",34:"PageDown",35:"End",36:"Home",37:"ArrowLeft",38:"ArrowUp",39:"ArrowRight",40:"ArrowDown",45:"Insert",46:"Delete",112:"F1",113:"F2",114:"F3",115:"F4",116:"F5",117:"F6",118:"F7",119:"F8",120:"F9",121:"F10",122:"F11",123:"F12",144:"NumLock",145:"ScrollLock",224:"Meta"},kI={Alt:"altKey",Control:"ctrlKey",Meta:"metaKey",Shift:"shiftKey"};function AI(t){var e=this.nativeEvent;return e.getModifierState?e.getModifierState(t):(t=kI[t])?!!e[t]:!1}function pf(){return AI}var bI=Ce({},pa,{key:function(t){if(t.key){var e=TI[t.key]||t.key;if(e!=="Unidentified")return e}return t.type==="keypress"?(t=Tl(t),t===13?"Enter":String.fromCharCode(t)):t.type==="keydown"||t.type==="keyup"?SI[t.keyCode]||"Unidentified":""},code:0,location:0,ctrlKey:0,shiftKey:0,altKey:0,metaKey:0,repeat:0,locale:0,getModifierState:pf,charCode:function(t){return t.type==="keypress"?Tl(t):0},keyCode:function(t){return t.type==="keydown"||t.type==="keyup"?t.keyCode:0},which:function(t){return t.type==="keypress"?Tl(t):t.type==="keydown"||t.type==="keyup"?t.keyCode:0}}),CI=Bt(bI),RI=Ce({},Ru,{pointerId:0,width:0,height:0,pressure:0,tangentialPressure:0,tiltX:0,tiltY:0,twist:0,pointerType:0,isPrimary:0}),Xm=Bt(RI),PI=Ce({},pa,{touches:0,targetTouches:0,changedTouches:0,altKey:0,metaKey:0,ctrlKey:0,shiftKey:0,getModifierState:pf}),NI=Bt(PI),DI=Ce({},ks,{propertyName:0,elapsedTime:0,pseudoElement:0}),jI=Bt(DI),MI=Ce({},Ru,{deltaX:function(t){return"deltaX"in t?t.deltaX:"wheelDeltaX"in t?-t.wheelDeltaX:0},deltaY:function(t){return"deltaY"in t?t.deltaY:"wheelDeltaY"in t?-t.wheelDeltaY:"wheelDelta"in t?-t.wheelDelta:0},deltaZ:0,deltaMode:0}),LI=Bt(MI),VI=[9,13,27,32],mf=Un&&"CompositionEvent"in window,wo=null;Un&&"documentMode"in document&&(wo=document.documentMode);var OI=Un&&"TextEvent"in window&&!wo,v_=Un&&(!mf||wo&&8<wo&&11>=wo),Jm=" ",Zm=!1;function __(t,e){switch(t){case"keyup":return VI.indexOf(e.keyCode)!==-1;case"keydown":return e.keyCode!==229;case"keypress":case"mousedown":case"focusout":return!0;default:return!1}}function w_(t){return t=t.detail,typeof t=="object"&&"data"in t?t.data:null}var $i=!1;function FI(t,e){switch(t){case"compositionend":return w_(e);case"keypress":return e.which!==32?null:(Zm=!0,Jm);case"textInput":return t=e.data,t===Jm&&Zm?null:t;default:return null}}function zI(t,e){if($i)return t==="compositionend"||!mf&&__(t,e)?(t=y_(),Il=hf=mr=null,$i=!1,t):null;switch(t){case"paste":return null;case"keypress":if(!(e.ctrlKey||e.altKey||e.metaKey)||e.ctrlKey&&e.altKey){if(e.char&&1<e.char.length)return e.char;if(e.which)return String.fromCharCode(e.which)}return null;case"compositionend":return v_&&e.locale!=="ko"?null:e.data;default:return null}}var UI={color:!0,date:!0,datetime:!0,"datetime-local":!0,email:!0,month:!0,number:!0,password:!0,range:!0,search:!0,tel:!0,text:!0,time:!0,url:!0,week:!0};function eg(t){var e=t&&t.nodeName&&t.nodeName.toLowerCase();return e==="input"?!!UI[t.type]:e==="textarea"}function x_(t,e,n,r){Jv(r),e=Gl(e,"onChange"),0<e.length&&(n=new ff("onChange","change",null,n,r),t.push({event:n,listeners:e}))}var xo=null,zo=null;function BI(t){N_(t,0)}function Pu(t){var e=qi(t);if(Hv(e))return t}function $I(t,e){if(t==="change")return e}var E_=!1;if(Un){var Fc;if(Un){var zc="oninput"in document;if(!zc){var tg=document.createElement("div");tg.setAttribute("oninput","return;"),zc=typeof tg.oninput=="function"}Fc=zc}else Fc=!1;E_=Fc&&(!document.documentMode||9<document.documentMode)}function ng(){xo&&(xo.detachEvent("onpropertychange",I_),zo=xo=null)}function I_(t){if(t.propertyName==="value"&&Pu(zo)){var e=[];x_(e,zo,t,af(t)),n_(BI,e)}}function WI(t,e,n){t==="focusin"?(ng(),xo=e,zo=n,xo.attachEvent("onpropertychange",I_)):t==="focusout"&&ng()}function HI(t){if(t==="selectionchange"||t==="keyup"||t==="keydown")return Pu(zo)}function qI(t,e){if(t==="click")return Pu(e)}function KI(t,e){if(t==="input"||t==="change")return Pu(e)}function GI(t,e){return t===e&&(t!==0||1/t===1/e)||t!==t&&e!==e}var an=typeof Object.is=="function"?Object.is:GI;function Uo(t,e){if(an(t,e))return!0;if(typeof t!="object"||t===null||typeof e!="object"||e===null)return!1;var n=Object.keys(t),r=Object.keys(e);if(n.length!==r.length)return!1;for(r=0;r<n.length;r++){var i=n[r];if(!_d.call(e,i)||!an(t[i],e[i]))return!1}return!0}function rg(t){for(;t&&t.firstChild;)t=t.firstChild;return t}function ig(t,e){var n=rg(t);t=0;for(var r;n;){if(n.nodeType===3){if(r=t+n.textContent.length,t<=e&&r>=e)return{node:n,offset:e-t};t=r}e:{for(;n;){if(n.nextSibling){n=n.nextSibling;break e}n=n.parentNode}n=void 0}n=rg(n)}}function T_(t,e){return t&&e?t===e?!0:t&&t.nodeType===3?!1:e&&e.nodeType===3?T_(t,e.parentNode):"contains"in t?t.contains(e):t.compareDocumentPosition?!!(t.compareDocumentPosition(e)&16):!1:!1}function S_(){for(var t=window,e=Ul();e instanceof t.HTMLIFrameElement;){try{var n=typeof e.contentWindow.location.href=="string"}catch{n=!1}if(n)t=e.contentWindow;else break;e=Ul(t.document)}return e}function gf(t){var e=t&&t.nodeName&&t.nodeName.toLowerCase();return e&&(e==="input"&&(t.type==="text"||t.type==="search"||t.type==="tel"||t.type==="url"||t.type==="password")||e==="textarea"||t.contentEditable==="true")}function QI(t){var e=S_(),n=t.focusedElem,r=t.selectionRange;if(e!==n&&n&&n.ownerDocument&&T_(n.ownerDocument.documentElement,n)){if(r!==null&&gf(n)){if(e=r.start,t=r.end,t===void 0&&(t=e),"selectionStart"in n)n.selectionStart=e,n.selectionEnd=Math.min(t,n.value.length);else if(t=(e=n.ownerDocument||document)&&e.defaultView||window,t.getSelection){t=t.getSelection();var i=n.textContent.length,s=Math.min(r.start,i);r=r.end===void 0?s:Math.min(r.end,i),!t.extend&&s>r&&(i=r,r=s,s=i),i=ig(n,s);var o=ig(n,r);i&&o&&(t.rangeCount!==1||t.anchorNode!==i.node||t.anchorOffset!==i.offset||t.focusNode!==o.node||t.focusOffset!==o.offset)&&(e=e.createRange(),e.setStart(i.node,i.offset),t.removeAllRanges(),s>r?(t.addRange(e),t.extend(o.node,o.offset)):(e.setEnd(o.node,o.offset),t.addRange(e)))}}for(e=[],t=n;t=t.parentNode;)t.nodeType===1&&e.push({element:t,left:t.scrollLeft,top:t.scrollTop});for(typeof n.focus=="function"&&n.focus(),n=0;n<e.length;n++)t=e[n],t.element.scrollLeft=t.left,t.element.scrollTop=t.top}}var YI=Un&&"documentMode"in document&&11>=document.documentMode,Wi=null,Od=null,Eo=null,Fd=!1;function sg(t,e,n){var r=n.window===n?n.document:n.nodeType===9?n:n.ownerDocument;Fd||Wi==null||Wi!==Ul(r)||(r=Wi,"selectionStart"in r&&gf(r)?r={start:r.selectionStart,end:r.selectionEnd}:(r=(r.ownerDocument&&r.ownerDocument.defaultView||window).getSelection(),r={anchorNode:r.anchorNode,anchorOffset:r.anchorOffset,focusNode:r.focusNode,focusOffset:r.focusOffset}),Eo&&Uo(Eo,r)||(Eo=r,r=Gl(Od,"onSelect"),0<r.length&&(e=new ff("onSelect","select",null,e,n),t.push({event:e,listeners:r}),e.target=Wi)))}function sl(t,e){var n={};return n[t.toLowerCase()]=e.toLowerCase(),n["Webkit"+t]="webkit"+e,n["Moz"+t]="moz"+e,n}var Hi={animationend:sl("Animation","AnimationEnd"),animationiteration:sl("Animation","AnimationIteration"),animationstart:sl("Animation","AnimationStart"),transitionend:sl("Transition","TransitionEnd")},Uc={},k_={};Un&&(k_=document.createElement("div").style,"AnimationEvent"in window||(delete Hi.animationend.animation,delete Hi.animationiteration.animation,delete Hi.animationstart.animation),"TransitionEvent"in window||delete Hi.transitionend.transition);function Nu(t){if(Uc[t])return Uc[t];if(!Hi[t])return t;var e=Hi[t],n;for(n in e)if(e.hasOwnProperty(n)&&n in k_)return Uc[t]=e[n];return t}var A_=Nu("animationend"),b_=Nu("animationiteration"),C_=Nu("animationstart"),R_=Nu("transitionend"),P_=new Map,og="abort auxClick cancel canPlay canPlayThrough click close contextMenu copy cut drag dragEnd dragEnter dragExit dragLeave dragOver dragStart drop durationChange emptied encrypted ended error gotPointerCapture input invalid keyDown keyPress keyUp load loadedData loadedMetadata loadStart lostPointerCapture mouseDown mouseMove mouseOut mouseOver mouseUp paste pause play playing pointerCancel pointerDown pointerMove pointerOut pointerOver pointerUp progress rateChange reset resize seeked seeking stalled submit suspend timeUpdate touchCancel touchEnd touchStart volumeChange scroll toggle touchMove waiting wheel".split(" ");function Vr(t,e){P_.set(t,e),wi(e,[t])}for(var Bc=0;Bc<og.length;Bc++){var $c=og[Bc],XI=$c.toLowerCase(),JI=$c[0].toUpperCase()+$c.slice(1);Vr(XI,"on"+JI)}Vr(A_,"onAnimationEnd");Vr(b_,"onAnimationIteration");Vr(C_,"onAnimationStart");Vr("dblclick","onDoubleClick");Vr("focusin","onFocus");Vr("focusout","onBlur");Vr(R_,"onTransitionEnd");ds("onMouseEnter",["mouseout","mouseover"]);ds("onMouseLeave",["mouseout","mouseover"]);ds("onPointerEnter",["pointerout","pointerover"]);ds("onPointerLeave",["pointerout","pointerover"]);wi("onChange","change click focusin focusout input keydown keyup selectionchange".split(" "));wi("onSelect","focusout contextmenu dragend focusin keydown keyup mousedown mouseup selectionchange".split(" "));wi("onBeforeInput",["compositionend","keypress","textInput","paste"]);wi("onCompositionEnd","compositionend focusout keydown keypress keyup mousedown".split(" "));wi("onCompositionStart","compositionstart focusout keydown keypress keyup mousedown".split(" "));wi("onCompositionUpdate","compositionupdate focusout keydown keypress keyup mousedown".split(" "));var uo="abort canplay canplaythrough durationchange emptied encrypted ended error loadeddata loadedmetadata loadstart pause play playing progress ratechange resize seeked seeking stalled suspend timeupdate volumechange waiting".split(" "),ZI=new Set("cancel close invalid load scroll toggle".split(" ").concat(uo));function ag(t,e,n){var r=t.type||"unknown-event";t.currentTarget=n,XE(r,e,void 0,t),t.currentTarget=null}function N_(t,e){e=(e&4)!==0;for(var n=0;n<t.length;n++){var r=t[n],i=r.event;r=r.listeners;e:{var s=void 0;if(e)for(var o=r.length-1;0<=o;o--){var l=r[o],u=l.instance,d=l.currentTarget;if(l=l.listener,u!==s&&i.isPropagationStopped())break e;ag(i,l,d),s=u}else for(o=0;o<r.length;o++){if(l=r[o],u=l.instance,d=l.currentTarget,l=l.listener,u!==s&&i.isPropagationStopped())break e;ag(i,l,d),s=u}}}if($l)throw t=jd,$l=!1,jd=null,t}function xe(t,e){var n=e[Wd];n===void 0&&(n=e[Wd]=new Set);var r=t+"__bubble";n.has(r)||(D_(e,t,2,!1),n.add(r))}function Wc(t,e,n){var r=0;e&&(r|=4),D_(n,t,r,e)}var ol="_reactListening"+Math.random().toString(36).slice(2);function Bo(t){if(!t[ol]){t[ol]=!0,zv.forEach(function(n){n!=="selectionchange"&&(ZI.has(n)||Wc(n,!1,t),Wc(n,!0,t))});var e=t.nodeType===9?t:t.ownerDocument;e===null||e[ol]||(e[ol]=!0,Wc("selectionchange",!1,e))}}function D_(t,e,n,r){switch(g_(e)){case 1:var i=fI;break;case 4:i=pI;break;default:i=df}n=i.bind(null,e,n,t),i=void 0,!Dd||e!=="touchstart"&&e!=="touchmove"&&e!=="wheel"||(i=!0),r?i!==void 0?t.addEventListener(e,n,{capture:!0,passive:i}):t.addEventListener(e,n,!0):i!==void 0?t.addEventListener(e,n,{passive:i}):t.addEventListener(e,n,!1)}function Hc(t,e,n,r,i){var s=r;if(!(e&1)&&!(e&2)&&r!==null)e:for(;;){if(r===null)return;var o=r.tag;if(o===3||o===4){var l=r.stateNode.containerInfo;if(l===i||l.nodeType===8&&l.parentNode===i)break;if(o===4)for(o=r.return;o!==null;){var u=o.tag;if((u===3||u===4)&&(u=o.stateNode.containerInfo,u===i||u.nodeType===8&&u.parentNode===i))return;o=o.return}for(;l!==null;){if(o=ti(l),o===null)return;if(u=o.tag,u===5||u===6){r=s=o;continue e}l=l.parentNode}}r=r.return}n_(function(){var d=s,p=af(n),m=[];e:{var v=P_.get(t);if(v!==void 0){var T=ff,b=t;switch(t){case"keypress":if(Tl(n)===0)break e;case"keydown":case"keyup":T=CI;break;case"focusin":b="focus",T=Oc;break;case"focusout":b="blur",T=Oc;break;case"beforeblur":case"afterblur":T=Oc;break;case"click":if(n.button===2)break e;case"auxclick":case"dblclick":case"mousedown":case"mousemove":case"mouseup":case"mouseout":case"mouseover":case"contextmenu":T=Qm;break;case"drag":case"dragend":case"dragenter":case"dragexit":case"dragleave":case"dragover":case"dragstart":case"drop":T=yI;break;case"touchcancel":case"touchend":case"touchmove":case"touchstart":T=NI;break;case A_:case b_:case C_:T=wI;break;case R_:T=jI;break;case"scroll":T=mI;break;case"wheel":T=LI;break;case"copy":case"cut":case"paste":T=EI;break;case"gotpointercapture":case"lostpointercapture":case"pointercancel":case"pointerdown":case"pointermove":case"pointerout":case"pointerover":case"pointerup":T=Xm}var C=(e&4)!==0,N=!C&&t==="scroll",x=C?v!==null?v+"Capture":null:v;C=[];for(var I=d,k;I!==null;){k=I;var D=k.stateNode;if(k.tag===5&&D!==null&&(k=D,x!==null&&(D=Lo(I,x),D!=null&&C.push($o(I,D,k)))),N)break;I=I.return}0<C.length&&(v=new T(v,b,null,n,p),m.push({event:v,listeners:C}))}}if(!(e&7)){e:{if(v=t==="mouseover"||t==="pointerover",T=t==="mouseout"||t==="pointerout",v&&n!==Pd&&(b=n.relatedTarget||n.fromElement)&&(ti(b)||b[Bn]))break e;if((T||v)&&(v=p.window===p?p:(v=p.ownerDocument)?v.defaultView||v.parentWindow:window,T?(b=n.relatedTarget||n.toElement,T=d,b=b?ti(b):null,b!==null&&(N=xi(b),b!==N||b.tag!==5&&b.tag!==6)&&(b=null)):(T=null,b=d),T!==b)){if(C=Qm,D="onMouseLeave",x="onMouseEnter",I="mouse",(t==="pointerout"||t==="pointerover")&&(C=Xm,D="onPointerLeave",x="onPointerEnter",I="pointer"),N=T==null?v:qi(T),k=b==null?v:qi(b),v=new C(D,I+"leave",T,n,p),v.target=N,v.relatedTarget=k,D=null,ti(p)===d&&(C=new C(x,I+"enter",b,n,p),C.target=k,C.relatedTarget=N,D=C),N=D,T&&b)t:{for(C=T,x=b,I=0,k=C;k;k=Li(k))I++;for(k=0,D=x;D;D=Li(D))k++;for(;0<I-k;)C=Li(C),I--;for(;0<k-I;)x=Li(x),k--;for(;I--;){if(C===x||x!==null&&C===x.alternate)break t;C=Li(C),x=Li(x)}C=null}else C=null;T!==null&&lg(m,v,T,C,!1),b!==null&&N!==null&&lg(m,N,b,C,!0)}}e:{if(v=d?qi(d):window,T=v.nodeName&&v.nodeName.toLowerCase(),T==="select"||T==="input"&&v.type==="file")var V=$I;else if(eg(v))if(E_)V=KI;else{V=HI;var O=WI}else(T=v.nodeName)&&T.toLowerCase()==="input"&&(v.type==="checkbox"||v.type==="radio")&&(V=qI);if(V&&(V=V(t,d))){x_(m,V,n,p);break e}O&&O(t,v,d),t==="focusout"&&(O=v._wrapperState)&&O.controlled&&v.type==="number"&&kd(v,"number",v.value)}switch(O=d?qi(d):window,t){case"focusin":(eg(O)||O.contentEditable==="true")&&(Wi=O,Od=d,Eo=null);break;case"focusout":Eo=Od=Wi=null;break;case"mousedown":Fd=!0;break;case"contextmenu":case"mouseup":case"dragend":Fd=!1,sg(m,n,p);break;case"selectionchange":if(YI)break;case"keydown":case"keyup":sg(m,n,p)}var w;if(mf)e:{switch(t){case"compositionstart":var g="onCompositionStart";break e;case"compositionend":g="onCompositionEnd";break e;case"compositionupdate":g="onCompositionUpdate";break e}g=void 0}else $i?__(t,n)&&(g="onCompositionEnd"):t==="keydown"&&n.keyCode===229&&(g="onCompositionStart");g&&(v_&&n.locale!=="ko"&&($i||g!=="onCompositionStart"?g==="onCompositionEnd"&&$i&&(w=y_()):(mr=p,hf="value"in mr?mr.value:mr.textContent,$i=!0)),O=Gl(d,g),0<O.length&&(g=new Ym(g,t,null,n,p),m.push({event:g,listeners:O}),w?g.data=w:(w=w_(n),w!==null&&(g.data=w)))),(w=OI?FI(t,n):zI(t,n))&&(d=Gl(d,"onBeforeInput"),0<d.length&&(p=new Ym("onBeforeInput","beforeinput",null,n,p),m.push({event:p,listeners:d}),p.data=w))}N_(m,e)})}function $o(t,e,n){return{instance:t,listener:e,currentTarget:n}}function Gl(t,e){for(var n=e+"Capture",r=[];t!==null;){var i=t,s=i.stateNode;i.tag===5&&s!==null&&(i=s,s=Lo(t,n),s!=null&&r.unshift($o(t,s,i)),s=Lo(t,e),s!=null&&r.push($o(t,s,i))),t=t.return}return r}function Li(t){if(t===null)return null;do t=t.return;while(t&&t.tag!==5);return t||null}function lg(t,e,n,r,i){for(var s=e._reactName,o=[];n!==null&&n!==r;){var l=n,u=l.alternate,d=l.stateNode;if(u!==null&&u===r)break;l.tag===5&&d!==null&&(l=d,i?(u=Lo(n,s),u!=null&&o.unshift($o(n,u,l))):i||(u=Lo(n,s),u!=null&&o.push($o(n,u,l)))),n=n.return}o.length!==0&&t.push({event:e,listeners:o})}var eT=/\r\n?/g,tT=/\u0000|\uFFFD/g;function ug(t){return(typeof t=="string"?t:""+t).replace(eT,`
`).replace(tT,"")}function al(t,e,n){if(e=ug(e),ug(t)!==e&&n)throw Error(B(425))}function Ql(){}var zd=null,Ud=null;function Bd(t,e){return t==="textarea"||t==="noscript"||typeof e.children=="string"||typeof e.children=="number"||typeof e.dangerouslySetInnerHTML=="object"&&e.dangerouslySetInnerHTML!==null&&e.dangerouslySetInnerHTML.__html!=null}var $d=typeof setTimeout=="function"?setTimeout:void 0,nT=typeof clearTimeout=="function"?clearTimeout:void 0,cg=typeof Promise=="function"?Promise:void 0,rT=typeof queueMicrotask=="function"?queueMicrotask:typeof cg<"u"?function(t){return cg.resolve(null).then(t).catch(iT)}:$d;function iT(t){setTimeout(function(){throw t})}function qc(t,e){var n=e,r=0;do{var i=n.nextSibling;if(t.removeChild(n),i&&i.nodeType===8)if(n=i.data,n==="/$"){if(r===0){t.removeChild(i),Fo(e);return}r--}else n!=="$"&&n!=="$?"&&n!=="$!"||r++;n=i}while(n);Fo(e)}function xr(t){for(;t!=null;t=t.nextSibling){var e=t.nodeType;if(e===1||e===3)break;if(e===8){if(e=t.data,e==="$"||e==="$!"||e==="$?")break;if(e==="/$")return null}}return t}function dg(t){t=t.previousSibling;for(var e=0;t;){if(t.nodeType===8){var n=t.data;if(n==="$"||n==="$!"||n==="$?"){if(e===0)return t;e--}else n==="/$"&&e++}t=t.previousSibling}return null}var As=Math.random().toString(36).slice(2),vn="__reactFiber$"+As,Wo="__reactProps$"+As,Bn="__reactContainer$"+As,Wd="__reactEvents$"+As,sT="__reactListeners$"+As,oT="__reactHandles$"+As;function ti(t){var e=t[vn];if(e)return e;for(var n=t.parentNode;n;){if(e=n[Bn]||n[vn]){if(n=e.alternate,e.child!==null||n!==null&&n.child!==null)for(t=dg(t);t!==null;){if(n=t[vn])return n;t=dg(t)}return e}t=n,n=t.parentNode}return null}function ma(t){return t=t[vn]||t[Bn],!t||t.tag!==5&&t.tag!==6&&t.tag!==13&&t.tag!==3?null:t}function qi(t){if(t.tag===5||t.tag===6)return t.stateNode;throw Error(B(33))}function Du(t){return t[Wo]||null}var Hd=[],Ki=-1;function Or(t){return{current:t}}function Ie(t){0>Ki||(t.current=Hd[Ki],Hd[Ki]=null,Ki--)}function _e(t,e){Ki++,Hd[Ki]=t.current,t.current=e}var Pr={},yt=Or(Pr),Ct=Or(!1),ui=Pr;function hs(t,e){var n=t.type.contextTypes;if(!n)return Pr;var r=t.stateNode;if(r&&r.__reactInternalMemoizedUnmaskedChildContext===e)return r.__reactInternalMemoizedMaskedChildContext;var i={},s;for(s in n)i[s]=e[s];return r&&(t=t.stateNode,t.__reactInternalMemoizedUnmaskedChildContext=e,t.__reactInternalMemoizedMaskedChildContext=i),i}function Rt(t){return t=t.childContextTypes,t!=null}function Yl(){Ie(Ct),Ie(yt)}function hg(t,e,n){if(yt.current!==Pr)throw Error(B(168));_e(yt,e),_e(Ct,n)}function j_(t,e,n){var r=t.stateNode;if(e=e.childContextTypes,typeof r.getChildContext!="function")return n;r=r.getChildContext();for(var i in r)if(!(i in e))throw Error(B(108,WE(t)||"Unknown",i));return Ce({},n,r)}function Xl(t){return t=(t=t.stateNode)&&t.__reactInternalMemoizedMergedChildContext||Pr,ui=yt.current,_e(yt,t),_e(Ct,Ct.current),!0}function fg(t,e,n){var r=t.stateNode;if(!r)throw Error(B(169));n?(t=j_(t,e,ui),r.__reactInternalMemoizedMergedChildContext=t,Ie(Ct),Ie(yt),_e(yt,t)):Ie(Ct),_e(Ct,n)}var Dn=null,ju=!1,Kc=!1;function M_(t){Dn===null?Dn=[t]:Dn.push(t)}function aT(t){ju=!0,M_(t)}function Fr(){if(!Kc&&Dn!==null){Kc=!0;var t=0,e=me;try{var n=Dn;for(me=1;t<n.length;t++){var r=n[t];do r=r(!0);while(r!==null)}Dn=null,ju=!1}catch(i){throw Dn!==null&&(Dn=Dn.slice(t+1)),o_(lf,Fr),i}finally{me=e,Kc=!1}}return null}var Gi=[],Qi=0,Jl=null,Zl=0,$t=[],Wt=0,ci=null,jn=1,Mn="";function Jr(t,e){Gi[Qi++]=Zl,Gi[Qi++]=Jl,Jl=t,Zl=e}function L_(t,e,n){$t[Wt++]=jn,$t[Wt++]=Mn,$t[Wt++]=ci,ci=t;var r=jn;t=Mn;var i=32-rn(r)-1;r&=~(1<<i),n+=1;var s=32-rn(e)+i;if(30<s){var o=i-i%5;s=(r&(1<<o)-1).toString(32),r>>=o,i-=o,jn=1<<32-rn(e)+i|n<<i|r,Mn=s+t}else jn=1<<s|n<<i|r,Mn=t}function yf(t){t.return!==null&&(Jr(t,1),L_(t,1,0))}function vf(t){for(;t===Jl;)Jl=Gi[--Qi],Gi[Qi]=null,Zl=Gi[--Qi],Gi[Qi]=null;for(;t===ci;)ci=$t[--Wt],$t[Wt]=null,Mn=$t[--Wt],$t[Wt]=null,jn=$t[--Wt],$t[Wt]=null}var Ot=null,Lt=null,Se=!1,nn=null;function V_(t,e){var n=Ht(5,null,null,0);n.elementType="DELETED",n.stateNode=e,n.return=t,e=t.deletions,e===null?(t.deletions=[n],t.flags|=16):e.push(n)}function pg(t,e){switch(t.tag){case 5:var n=t.type;return e=e.nodeType!==1||n.toLowerCase()!==e.nodeName.toLowerCase()?null:e,e!==null?(t.stateNode=e,Ot=t,Lt=xr(e.firstChild),!0):!1;case 6:return e=t.pendingProps===""||e.nodeType!==3?null:e,e!==null?(t.stateNode=e,Ot=t,Lt=null,!0):!1;case 13:return e=e.nodeType!==8?null:e,e!==null?(n=ci!==null?{id:jn,overflow:Mn}:null,t.memoizedState={dehydrated:e,treeContext:n,retryLane:1073741824},n=Ht(18,null,null,0),n.stateNode=e,n.return=t,t.child=n,Ot=t,Lt=null,!0):!1;default:return!1}}function qd(t){return(t.mode&1)!==0&&(t.flags&128)===0}function Kd(t){if(Se){var e=Lt;if(e){var n=e;if(!pg(t,e)){if(qd(t))throw Error(B(418));e=xr(n.nextSibling);var r=Ot;e&&pg(t,e)?V_(r,n):(t.flags=t.flags&-4097|2,Se=!1,Ot=t)}}else{if(qd(t))throw Error(B(418));t.flags=t.flags&-4097|2,Se=!1,Ot=t}}}function mg(t){for(t=t.return;t!==null&&t.tag!==5&&t.tag!==3&&t.tag!==13;)t=t.return;Ot=t}function ll(t){if(t!==Ot)return!1;if(!Se)return mg(t),Se=!0,!1;var e;if((e=t.tag!==3)&&!(e=t.tag!==5)&&(e=t.type,e=e!=="head"&&e!=="body"&&!Bd(t.type,t.memoizedProps)),e&&(e=Lt)){if(qd(t))throw O_(),Error(B(418));for(;e;)V_(t,e),e=xr(e.nextSibling)}if(mg(t),t.tag===13){if(t=t.memoizedState,t=t!==null?t.dehydrated:null,!t)throw Error(B(317));e:{for(t=t.nextSibling,e=0;t;){if(t.nodeType===8){var n=t.data;if(n==="/$"){if(e===0){Lt=xr(t.nextSibling);break e}e--}else n!=="$"&&n!=="$!"&&n!=="$?"||e++}t=t.nextSibling}Lt=null}}else Lt=Ot?xr(t.stateNode.nextSibling):null;return!0}function O_(){for(var t=Lt;t;)t=xr(t.nextSibling)}function fs(){Lt=Ot=null,Se=!1}function _f(t){nn===null?nn=[t]:nn.push(t)}var lT=Qn.ReactCurrentBatchConfig;function no(t,e,n){if(t=n.ref,t!==null&&typeof t!="function"&&typeof t!="object"){if(n._owner){if(n=n._owner,n){if(n.tag!==1)throw Error(B(309));var r=n.stateNode}if(!r)throw Error(B(147,t));var i=r,s=""+t;return e!==null&&e.ref!==null&&typeof e.ref=="function"&&e.ref._stringRef===s?e.ref:(e=function(o){var l=i.refs;o===null?delete l[s]:l[s]=o},e._stringRef=s,e)}if(typeof t!="string")throw Error(B(284));if(!n._owner)throw Error(B(290,t))}return t}function ul(t,e){throw t=Object.prototype.toString.call(e),Error(B(31,t==="[object Object]"?"object with keys {"+Object.keys(e).join(", ")+"}":t))}function gg(t){var e=t._init;return e(t._payload)}function F_(t){function e(x,I){if(t){var k=x.deletions;k===null?(x.deletions=[I],x.flags|=16):k.push(I)}}function n(x,I){if(!t)return null;for(;I!==null;)e(x,I),I=I.sibling;return null}function r(x,I){for(x=new Map;I!==null;)I.key!==null?x.set(I.key,I):x.set(I.index,I),I=I.sibling;return x}function i(x,I){return x=Sr(x,I),x.index=0,x.sibling=null,x}function s(x,I,k){return x.index=k,t?(k=x.alternate,k!==null?(k=k.index,k<I?(x.flags|=2,I):k):(x.flags|=2,I)):(x.flags|=1048576,I)}function o(x){return t&&x.alternate===null&&(x.flags|=2),x}function l(x,I,k,D){return I===null||I.tag!==6?(I=ed(k,x.mode,D),I.return=x,I):(I=i(I,k),I.return=x,I)}function u(x,I,k,D){var V=k.type;return V===Bi?p(x,I,k.props.children,D,k.key):I!==null&&(I.elementType===V||typeof V=="object"&&V!==null&&V.$$typeof===ar&&gg(V)===I.type)?(D=i(I,k.props),D.ref=no(x,I,k),D.return=x,D):(D=Pl(k.type,k.key,k.props,null,x.mode,D),D.ref=no(x,I,k),D.return=x,D)}function d(x,I,k,D){return I===null||I.tag!==4||I.stateNode.containerInfo!==k.containerInfo||I.stateNode.implementation!==k.implementation?(I=td(k,x.mode,D),I.return=x,I):(I=i(I,k.children||[]),I.return=x,I)}function p(x,I,k,D,V){return I===null||I.tag!==7?(I=ai(k,x.mode,D,V),I.return=x,I):(I=i(I,k),I.return=x,I)}function m(x,I,k){if(typeof I=="string"&&I!==""||typeof I=="number")return I=ed(""+I,x.mode,k),I.return=x,I;if(typeof I=="object"&&I!==null){switch(I.$$typeof){case Ja:return k=Pl(I.type,I.key,I.props,null,x.mode,k),k.ref=no(x,null,I),k.return=x,k;case Ui:return I=td(I,x.mode,k),I.return=x,I;case ar:var D=I._init;return m(x,D(I._payload),k)}if(ao(I)||Xs(I))return I=ai(I,x.mode,k,null),I.return=x,I;ul(x,I)}return null}function v(x,I,k,D){var V=I!==null?I.key:null;if(typeof k=="string"&&k!==""||typeof k=="number")return V!==null?null:l(x,I,""+k,D);if(typeof k=="object"&&k!==null){switch(k.$$typeof){case Ja:return k.key===V?u(x,I,k,D):null;case Ui:return k.key===V?d(x,I,k,D):null;case ar:return V=k._init,v(x,I,V(k._payload),D)}if(ao(k)||Xs(k))return V!==null?null:p(x,I,k,D,null);ul(x,k)}return null}function T(x,I,k,D,V){if(typeof D=="string"&&D!==""||typeof D=="number")return x=x.get(k)||null,l(I,x,""+D,V);if(typeof D=="object"&&D!==null){switch(D.$$typeof){case Ja:return x=x.get(D.key===null?k:D.key)||null,u(I,x,D,V);case Ui:return x=x.get(D.key===null?k:D.key)||null,d(I,x,D,V);case ar:var O=D._init;return T(x,I,k,O(D._payload),V)}if(ao(D)||Xs(D))return x=x.get(k)||null,p(I,x,D,V,null);ul(I,D)}return null}function b(x,I,k,D){for(var V=null,O=null,w=I,g=I=0,_=null;w!==null&&g<k.length;g++){w.index>g?(_=w,w=null):_=w.sibling;var E=v(x,w,k[g],D);if(E===null){w===null&&(w=_);break}t&&w&&E.alternate===null&&e(x,w),I=s(E,I,g),O===null?V=E:O.sibling=E,O=E,w=_}if(g===k.length)return n(x,w),Se&&Jr(x,g),V;if(w===null){for(;g<k.length;g++)w=m(x,k[g],D),w!==null&&(I=s(w,I,g),O===null?V=w:O.sibling=w,O=w);return Se&&Jr(x,g),V}for(w=r(x,w);g<k.length;g++)_=T(w,x,g,k[g],D),_!==null&&(t&&_.alternate!==null&&w.delete(_.key===null?g:_.key),I=s(_,I,g),O===null?V=_:O.sibling=_,O=_);return t&&w.forEach(function(A){return e(x,A)}),Se&&Jr(x,g),V}function C(x,I,k,D){var V=Xs(k);if(typeof V!="function")throw Error(B(150));if(k=V.call(k),k==null)throw Error(B(151));for(var O=V=null,w=I,g=I=0,_=null,E=k.next();w!==null&&!E.done;g++,E=k.next()){w.index>g?(_=w,w=null):_=w.sibling;var A=v(x,w,E.value,D);if(A===null){w===null&&(w=_);break}t&&w&&A.alternate===null&&e(x,w),I=s(A,I,g),O===null?V=A:O.sibling=A,O=A,w=_}if(E.done)return n(x,w),Se&&Jr(x,g),V;if(w===null){for(;!E.done;g++,E=k.next())E=m(x,E.value,D),E!==null&&(I=s(E,I,g),O===null?V=E:O.sibling=E,O=E);return Se&&Jr(x,g),V}for(w=r(x,w);!E.done;g++,E=k.next())E=T(w,x,g,E.value,D),E!==null&&(t&&E.alternate!==null&&w.delete(E.key===null?g:E.key),I=s(E,I,g),O===null?V=E:O.sibling=E,O=E);return t&&w.forEach(function(R){return e(x,R)}),Se&&Jr(x,g),V}function N(x,I,k,D){if(typeof k=="object"&&k!==null&&k.type===Bi&&k.key===null&&(k=k.props.children),typeof k=="object"&&k!==null){switch(k.$$typeof){case Ja:e:{for(var V=k.key,O=I;O!==null;){if(O.key===V){if(V=k.type,V===Bi){if(O.tag===7){n(x,O.sibling),I=i(O,k.props.children),I.return=x,x=I;break e}}else if(O.elementType===V||typeof V=="object"&&V!==null&&V.$$typeof===ar&&gg(V)===O.type){n(x,O.sibling),I=i(O,k.props),I.ref=no(x,O,k),I.return=x,x=I;break e}n(x,O);break}else e(x,O);O=O.sibling}k.type===Bi?(I=ai(k.props.children,x.mode,D,k.key),I.return=x,x=I):(D=Pl(k.type,k.key,k.props,null,x.mode,D),D.ref=no(x,I,k),D.return=x,x=D)}return o(x);case Ui:e:{for(O=k.key;I!==null;){if(I.key===O)if(I.tag===4&&I.stateNode.containerInfo===k.containerInfo&&I.stateNode.implementation===k.implementation){n(x,I.sibling),I=i(I,k.children||[]),I.return=x,x=I;break e}else{n(x,I);break}else e(x,I);I=I.sibling}I=td(k,x.mode,D),I.return=x,x=I}return o(x);case ar:return O=k._init,N(x,I,O(k._payload),D)}if(ao(k))return b(x,I,k,D);if(Xs(k))return C(x,I,k,D);ul(x,k)}return typeof k=="string"&&k!==""||typeof k=="number"?(k=""+k,I!==null&&I.tag===6?(n(x,I.sibling),I=i(I,k),I.return=x,x=I):(n(x,I),I=ed(k,x.mode,D),I.return=x,x=I),o(x)):n(x,I)}return N}var ps=F_(!0),z_=F_(!1),eu=Or(null),tu=null,Yi=null,wf=null;function xf(){wf=Yi=tu=null}function Ef(t){var e=eu.current;Ie(eu),t._currentValue=e}function Gd(t,e,n){for(;t!==null;){var r=t.alternate;if((t.childLanes&e)!==e?(t.childLanes|=e,r!==null&&(r.childLanes|=e)):r!==null&&(r.childLanes&e)!==e&&(r.childLanes|=e),t===n)break;t=t.return}}function ss(t,e){tu=t,wf=Yi=null,t=t.dependencies,t!==null&&t.firstContext!==null&&(t.lanes&e&&(bt=!0),t.firstContext=null)}function Gt(t){var e=t._currentValue;if(wf!==t)if(t={context:t,memoizedValue:e,next:null},Yi===null){if(tu===null)throw Error(B(308));Yi=t,tu.dependencies={lanes:0,firstContext:t}}else Yi=Yi.next=t;return e}var ni=null;function If(t){ni===null?ni=[t]:ni.push(t)}function U_(t,e,n,r){var i=e.interleaved;return i===null?(n.next=n,If(e)):(n.next=i.next,i.next=n),e.interleaved=n,$n(t,r)}function $n(t,e){t.lanes|=e;var n=t.alternate;for(n!==null&&(n.lanes|=e),n=t,t=t.return;t!==null;)t.childLanes|=e,n=t.alternate,n!==null&&(n.childLanes|=e),n=t,t=t.return;return n.tag===3?n.stateNode:null}var lr=!1;function Tf(t){t.updateQueue={baseState:t.memoizedState,firstBaseUpdate:null,lastBaseUpdate:null,shared:{pending:null,interleaved:null,lanes:0},effects:null}}function B_(t,e){t=t.updateQueue,e.updateQueue===t&&(e.updateQueue={baseState:t.baseState,firstBaseUpdate:t.firstBaseUpdate,lastBaseUpdate:t.lastBaseUpdate,shared:t.shared,effects:t.effects})}function Fn(t,e){return{eventTime:t,lane:e,tag:0,payload:null,callback:null,next:null}}function Er(t,e,n){var r=t.updateQueue;if(r===null)return null;if(r=r.shared,he&2){var i=r.pending;return i===null?e.next=e:(e.next=i.next,i.next=e),r.pending=e,$n(t,n)}return i=r.interleaved,i===null?(e.next=e,If(r)):(e.next=i.next,i.next=e),r.interleaved=e,$n(t,n)}function Sl(t,e,n){if(e=e.updateQueue,e!==null&&(e=e.shared,(n&4194240)!==0)){var r=e.lanes;r&=t.pendingLanes,n|=r,e.lanes=n,uf(t,n)}}function yg(t,e){var n=t.updateQueue,r=t.alternate;if(r!==null&&(r=r.updateQueue,n===r)){var i=null,s=null;if(n=n.firstBaseUpdate,n!==null){do{var o={eventTime:n.eventTime,lane:n.lane,tag:n.tag,payload:n.payload,callback:n.callback,next:null};s===null?i=s=o:s=s.next=o,n=n.next}while(n!==null);s===null?i=s=e:s=s.next=e}else i=s=e;n={baseState:r.baseState,firstBaseUpdate:i,lastBaseUpdate:s,shared:r.shared,effects:r.effects},t.updateQueue=n;return}t=n.lastBaseUpdate,t===null?n.firstBaseUpdate=e:t.next=e,n.lastBaseUpdate=e}function nu(t,e,n,r){var i=t.updateQueue;lr=!1;var s=i.firstBaseUpdate,o=i.lastBaseUpdate,l=i.shared.pending;if(l!==null){i.shared.pending=null;var u=l,d=u.next;u.next=null,o===null?s=d:o.next=d,o=u;var p=t.alternate;p!==null&&(p=p.updateQueue,l=p.lastBaseUpdate,l!==o&&(l===null?p.firstBaseUpdate=d:l.next=d,p.lastBaseUpdate=u))}if(s!==null){var m=i.baseState;o=0,p=d=u=null,l=s;do{var v=l.lane,T=l.eventTime;if((r&v)===v){p!==null&&(p=p.next={eventTime:T,lane:0,tag:l.tag,payload:l.payload,callback:l.callback,next:null});e:{var b=t,C=l;switch(v=e,T=n,C.tag){case 1:if(b=C.payload,typeof b=="function"){m=b.call(T,m,v);break e}m=b;break e;case 3:b.flags=b.flags&-65537|128;case 0:if(b=C.payload,v=typeof b=="function"?b.call(T,m,v):b,v==null)break e;m=Ce({},m,v);break e;case 2:lr=!0}}l.callback!==null&&l.lane!==0&&(t.flags|=64,v=i.effects,v===null?i.effects=[l]:v.push(l))}else T={eventTime:T,lane:v,tag:l.tag,payload:l.payload,callback:l.callback,next:null},p===null?(d=p=T,u=m):p=p.next=T,o|=v;if(l=l.next,l===null){if(l=i.shared.pending,l===null)break;v=l,l=v.next,v.next=null,i.lastBaseUpdate=v,i.shared.pending=null}}while(!0);if(p===null&&(u=m),i.baseState=u,i.firstBaseUpdate=d,i.lastBaseUpdate=p,e=i.shared.interleaved,e!==null){i=e;do o|=i.lane,i=i.next;while(i!==e)}else s===null&&(i.shared.lanes=0);hi|=o,t.lanes=o,t.memoizedState=m}}function vg(t,e,n){if(t=e.effects,e.effects=null,t!==null)for(e=0;e<t.length;e++){var r=t[e],i=r.callback;if(i!==null){if(r.callback=null,r=n,typeof i!="function")throw Error(B(191,i));i.call(r)}}}var ga={},xn=Or(ga),Ho=Or(ga),qo=Or(ga);function ri(t){if(t===ga)throw Error(B(174));return t}function Sf(t,e){switch(_e(qo,e),_e(Ho,t),_e(xn,ga),t=e.nodeType,t){case 9:case 11:e=(e=e.documentElement)?e.namespaceURI:bd(null,"");break;default:t=t===8?e.parentNode:e,e=t.namespaceURI||null,t=t.tagName,e=bd(e,t)}Ie(xn),_e(xn,e)}function ms(){Ie(xn),Ie(Ho),Ie(qo)}function $_(t){ri(qo.current);var e=ri(xn.current),n=bd(e,t.type);e!==n&&(_e(Ho,t),_e(xn,n))}function kf(t){Ho.current===t&&(Ie(xn),Ie(Ho))}var Ae=Or(0);function ru(t){for(var e=t;e!==null;){if(e.tag===13){var n=e.memoizedState;if(n!==null&&(n=n.dehydrated,n===null||n.data==="$?"||n.data==="$!"))return e}else if(e.tag===19&&e.memoizedProps.revealOrder!==void 0){if(e.flags&128)return e}else if(e.child!==null){e.child.return=e,e=e.child;continue}if(e===t)break;for(;e.sibling===null;){if(e.return===null||e.return===t)return null;e=e.return}e.sibling.return=e.return,e=e.sibling}return null}var Gc=[];function Af(){for(var t=0;t<Gc.length;t++)Gc[t]._workInProgressVersionPrimary=null;Gc.length=0}var kl=Qn.ReactCurrentDispatcher,Qc=Qn.ReactCurrentBatchConfig,di=0,be=null,We=null,Ye=null,iu=!1,Io=!1,Ko=0,uT=0;function dt(){throw Error(B(321))}function bf(t,e){if(e===null)return!1;for(var n=0;n<e.length&&n<t.length;n++)if(!an(t[n],e[n]))return!1;return!0}function Cf(t,e,n,r,i,s){if(di=s,be=e,e.memoizedState=null,e.updateQueue=null,e.lanes=0,kl.current=t===null||t.memoizedState===null?fT:pT,t=n(r,i),Io){s=0;do{if(Io=!1,Ko=0,25<=s)throw Error(B(301));s+=1,Ye=We=null,e.updateQueue=null,kl.current=mT,t=n(r,i)}while(Io)}if(kl.current=su,e=We!==null&&We.next!==null,di=0,Ye=We=be=null,iu=!1,e)throw Error(B(300));return t}function Rf(){var t=Ko!==0;return Ko=0,t}function yn(){var t={memoizedState:null,baseState:null,baseQueue:null,queue:null,next:null};return Ye===null?be.memoizedState=Ye=t:Ye=Ye.next=t,Ye}function Qt(){if(We===null){var t=be.alternate;t=t!==null?t.memoizedState:null}else t=We.next;var e=Ye===null?be.memoizedState:Ye.next;if(e!==null)Ye=e,We=t;else{if(t===null)throw Error(B(310));We=t,t={memoizedState:We.memoizedState,baseState:We.baseState,baseQueue:We.baseQueue,queue:We.queue,next:null},Ye===null?be.memoizedState=Ye=t:Ye=Ye.next=t}return Ye}function Go(t,e){return typeof e=="function"?e(t):e}function Yc(t){var e=Qt(),n=e.queue;if(n===null)throw Error(B(311));n.lastRenderedReducer=t;var r=We,i=r.baseQueue,s=n.pending;if(s!==null){if(i!==null){var o=i.next;i.next=s.next,s.next=o}r.baseQueue=i=s,n.pending=null}if(i!==null){s=i.next,r=r.baseState;var l=o=null,u=null,d=s;do{var p=d.lane;if((di&p)===p)u!==null&&(u=u.next={lane:0,action:d.action,hasEagerState:d.hasEagerState,eagerState:d.eagerState,next:null}),r=d.hasEagerState?d.eagerState:t(r,d.action);else{var m={lane:p,action:d.action,hasEagerState:d.hasEagerState,eagerState:d.eagerState,next:null};u===null?(l=u=m,o=r):u=u.next=m,be.lanes|=p,hi|=p}d=d.next}while(d!==null&&d!==s);u===null?o=r:u.next=l,an(r,e.memoizedState)||(bt=!0),e.memoizedState=r,e.baseState=o,e.baseQueue=u,n.lastRenderedState=r}if(t=n.interleaved,t!==null){i=t;do s=i.lane,be.lanes|=s,hi|=s,i=i.next;while(i!==t)}else i===null&&(n.lanes=0);return[e.memoizedState,n.dispatch]}function Xc(t){var e=Qt(),n=e.queue;if(n===null)throw Error(B(311));n.lastRenderedReducer=t;var r=n.dispatch,i=n.pending,s=e.memoizedState;if(i!==null){n.pending=null;var o=i=i.next;do s=t(s,o.action),o=o.next;while(o!==i);an(s,e.memoizedState)||(bt=!0),e.memoizedState=s,e.baseQueue===null&&(e.baseState=s),n.lastRenderedState=s}return[s,r]}function W_(){}function H_(t,e){var n=be,r=Qt(),i=e(),s=!an(r.memoizedState,i);if(s&&(r.memoizedState=i,bt=!0),r=r.queue,Pf(G_.bind(null,n,r,t),[t]),r.getSnapshot!==e||s||Ye!==null&&Ye.memoizedState.tag&1){if(n.flags|=2048,Qo(9,K_.bind(null,n,r,i,e),void 0,null),Xe===null)throw Error(B(349));di&30||q_(n,e,i)}return i}function q_(t,e,n){t.flags|=16384,t={getSnapshot:e,value:n},e=be.updateQueue,e===null?(e={lastEffect:null,stores:null},be.updateQueue=e,e.stores=[t]):(n=e.stores,n===null?e.stores=[t]:n.push(t))}function K_(t,e,n,r){e.value=n,e.getSnapshot=r,Q_(e)&&Y_(t)}function G_(t,e,n){return n(function(){Q_(e)&&Y_(t)})}function Q_(t){var e=t.getSnapshot;t=t.value;try{var n=e();return!an(t,n)}catch{return!0}}function Y_(t){var e=$n(t,1);e!==null&&sn(e,t,1,-1)}function _g(t){var e=yn();return typeof t=="function"&&(t=t()),e.memoizedState=e.baseState=t,t={pending:null,interleaved:null,lanes:0,dispatch:null,lastRenderedReducer:Go,lastRenderedState:t},e.queue=t,t=t.dispatch=hT.bind(null,be,t),[e.memoizedState,t]}function Qo(t,e,n,r){return t={tag:t,create:e,destroy:n,deps:r,next:null},e=be.updateQueue,e===null?(e={lastEffect:null,stores:null},be.updateQueue=e,e.lastEffect=t.next=t):(n=e.lastEffect,n===null?e.lastEffect=t.next=t:(r=n.next,n.next=t,t.next=r,e.lastEffect=t)),t}function X_(){return Qt().memoizedState}function Al(t,e,n,r){var i=yn();be.flags|=t,i.memoizedState=Qo(1|e,n,void 0,r===void 0?null:r)}function Mu(t,e,n,r){var i=Qt();r=r===void 0?null:r;var s=void 0;if(We!==null){var o=We.memoizedState;if(s=o.destroy,r!==null&&bf(r,o.deps)){i.memoizedState=Qo(e,n,s,r);return}}be.flags|=t,i.memoizedState=Qo(1|e,n,s,r)}function wg(t,e){return Al(8390656,8,t,e)}function Pf(t,e){return Mu(2048,8,t,e)}function J_(t,e){return Mu(4,2,t,e)}function Z_(t,e){return Mu(4,4,t,e)}function e0(t,e){if(typeof e=="function")return t=t(),e(t),function(){e(null)};if(e!=null)return t=t(),e.current=t,function(){e.current=null}}function t0(t,e,n){return n=n!=null?n.concat([t]):null,Mu(4,4,e0.bind(null,e,t),n)}function Nf(){}function n0(t,e){var n=Qt();e=e===void 0?null:e;var r=n.memoizedState;return r!==null&&e!==null&&bf(e,r[1])?r[0]:(n.memoizedState=[t,e],t)}function r0(t,e){var n=Qt();e=e===void 0?null:e;var r=n.memoizedState;return r!==null&&e!==null&&bf(e,r[1])?r[0]:(t=t(),n.memoizedState=[t,e],t)}function i0(t,e,n){return di&21?(an(n,e)||(n=u_(),be.lanes|=n,hi|=n,t.baseState=!0),e):(t.baseState&&(t.baseState=!1,bt=!0),t.memoizedState=n)}function cT(t,e){var n=me;me=n!==0&&4>n?n:4,t(!0);var r=Qc.transition;Qc.transition={};try{t(!1),e()}finally{me=n,Qc.transition=r}}function s0(){return Qt().memoizedState}function dT(t,e,n){var r=Tr(t);if(n={lane:r,action:n,hasEagerState:!1,eagerState:null,next:null},o0(t))a0(e,n);else if(n=U_(t,e,n,r),n!==null){var i=xt();sn(n,t,r,i),l0(n,e,r)}}function hT(t,e,n){var r=Tr(t),i={lane:r,action:n,hasEagerState:!1,eagerState:null,next:null};if(o0(t))a0(e,i);else{var s=t.alternate;if(t.lanes===0&&(s===null||s.lanes===0)&&(s=e.lastRenderedReducer,s!==null))try{var o=e.lastRenderedState,l=s(o,n);if(i.hasEagerState=!0,i.eagerState=l,an(l,o)){var u=e.interleaved;u===null?(i.next=i,If(e)):(i.next=u.next,u.next=i),e.interleaved=i;return}}catch{}finally{}n=U_(t,e,i,r),n!==null&&(i=xt(),sn(n,t,r,i),l0(n,e,r))}}function o0(t){var e=t.alternate;return t===be||e!==null&&e===be}function a0(t,e){Io=iu=!0;var n=t.pending;n===null?e.next=e:(e.next=n.next,n.next=e),t.pending=e}function l0(t,e,n){if(n&4194240){var r=e.lanes;r&=t.pendingLanes,n|=r,e.lanes=n,uf(t,n)}}var su={readContext:Gt,useCallback:dt,useContext:dt,useEffect:dt,useImperativeHandle:dt,useInsertionEffect:dt,useLayoutEffect:dt,useMemo:dt,useReducer:dt,useRef:dt,useState:dt,useDebugValue:dt,useDeferredValue:dt,useTransition:dt,useMutableSource:dt,useSyncExternalStore:dt,useId:dt,unstable_isNewReconciler:!1},fT={readContext:Gt,useCallback:function(t,e){return yn().memoizedState=[t,e===void 0?null:e],t},useContext:Gt,useEffect:wg,useImperativeHandle:function(t,e,n){return n=n!=null?n.concat([t]):null,Al(4194308,4,e0.bind(null,e,t),n)},useLayoutEffect:function(t,e){return Al(4194308,4,t,e)},useInsertionEffect:function(t,e){return Al(4,2,t,e)},useMemo:function(t,e){var n=yn();return e=e===void 0?null:e,t=t(),n.memoizedState=[t,e],t},useReducer:function(t,e,n){var r=yn();return e=n!==void 0?n(e):e,r.memoizedState=r.baseState=e,t={pending:null,interleaved:null,lanes:0,dispatch:null,lastRenderedReducer:t,lastRenderedState:e},r.queue=t,t=t.dispatch=dT.bind(null,be,t),[r.memoizedState,t]},useRef:function(t){var e=yn();return t={current:t},e.memoizedState=t},useState:_g,useDebugValue:Nf,useDeferredValue:function(t){return yn().memoizedState=t},useTransition:function(){var t=_g(!1),e=t[0];return t=cT.bind(null,t[1]),yn().memoizedState=t,[e,t]},useMutableSource:function(){},useSyncExternalStore:function(t,e,n){var r=be,i=yn();if(Se){if(n===void 0)throw Error(B(407));n=n()}else{if(n=e(),Xe===null)throw Error(B(349));di&30||q_(r,e,n)}i.memoizedState=n;var s={value:n,getSnapshot:e};return i.queue=s,wg(G_.bind(null,r,s,t),[t]),r.flags|=2048,Qo(9,K_.bind(null,r,s,n,e),void 0,null),n},useId:function(){var t=yn(),e=Xe.identifierPrefix;if(Se){var n=Mn,r=jn;n=(r&~(1<<32-rn(r)-1)).toString(32)+n,e=":"+e+"R"+n,n=Ko++,0<n&&(e+="H"+n.toString(32)),e+=":"}else n=uT++,e=":"+e+"r"+n.toString(32)+":";return t.memoizedState=e},unstable_isNewReconciler:!1},pT={readContext:Gt,useCallback:n0,useContext:Gt,useEffect:Pf,useImperativeHandle:t0,useInsertionEffect:J_,useLayoutEffect:Z_,useMemo:r0,useReducer:Yc,useRef:X_,useState:function(){return Yc(Go)},useDebugValue:Nf,useDeferredValue:function(t){var e=Qt();return i0(e,We.memoizedState,t)},useTransition:function(){var t=Yc(Go)[0],e=Qt().memoizedState;return[t,e]},useMutableSource:W_,useSyncExternalStore:H_,useId:s0,unstable_isNewReconciler:!1},mT={readContext:Gt,useCallback:n0,useContext:Gt,useEffect:Pf,useImperativeHandle:t0,useInsertionEffect:J_,useLayoutEffect:Z_,useMemo:r0,useReducer:Xc,useRef:X_,useState:function(){return Xc(Go)},useDebugValue:Nf,useDeferredValue:function(t){var e=Qt();return We===null?e.memoizedState=t:i0(e,We.memoizedState,t)},useTransition:function(){var t=Xc(Go)[0],e=Qt().memoizedState;return[t,e]},useMutableSource:W_,useSyncExternalStore:H_,useId:s0,unstable_isNewReconciler:!1};function en(t,e){if(t&&t.defaultProps){e=Ce({},e),t=t.defaultProps;for(var n in t)e[n]===void 0&&(e[n]=t[n]);return e}return e}function Qd(t,e,n,r){e=t.memoizedState,n=n(r,e),n=n==null?e:Ce({},e,n),t.memoizedState=n,t.lanes===0&&(t.updateQueue.baseState=n)}var Lu={isMounted:function(t){return(t=t._reactInternals)?xi(t)===t:!1},enqueueSetState:function(t,e,n){t=t._reactInternals;var r=xt(),i=Tr(t),s=Fn(r,i);s.payload=e,n!=null&&(s.callback=n),e=Er(t,s,i),e!==null&&(sn(e,t,i,r),Sl(e,t,i))},enqueueReplaceState:function(t,e,n){t=t._reactInternals;var r=xt(),i=Tr(t),s=Fn(r,i);s.tag=1,s.payload=e,n!=null&&(s.callback=n),e=Er(t,s,i),e!==null&&(sn(e,t,i,r),Sl(e,t,i))},enqueueForceUpdate:function(t,e){t=t._reactInternals;var n=xt(),r=Tr(t),i=Fn(n,r);i.tag=2,e!=null&&(i.callback=e),e=Er(t,i,r),e!==null&&(sn(e,t,r,n),Sl(e,t,r))}};function xg(t,e,n,r,i,s,o){return t=t.stateNode,typeof t.shouldComponentUpdate=="function"?t.shouldComponentUpdate(r,s,o):e.prototype&&e.prototype.isPureReactComponent?!Uo(n,r)||!Uo(i,s):!0}function u0(t,e,n){var r=!1,i=Pr,s=e.contextType;return typeof s=="object"&&s!==null?s=Gt(s):(i=Rt(e)?ui:yt.current,r=e.contextTypes,s=(r=r!=null)?hs(t,i):Pr),e=new e(n,s),t.memoizedState=e.state!==null&&e.state!==void 0?e.state:null,e.updater=Lu,t.stateNode=e,e._reactInternals=t,r&&(t=t.stateNode,t.__reactInternalMemoizedUnmaskedChildContext=i,t.__reactInternalMemoizedMaskedChildContext=s),e}function Eg(t,e,n,r){t=e.state,typeof e.componentWillReceiveProps=="function"&&e.componentWillReceiveProps(n,r),typeof e.UNSAFE_componentWillReceiveProps=="function"&&e.UNSAFE_componentWillReceiveProps(n,r),e.state!==t&&Lu.enqueueReplaceState(e,e.state,null)}function Yd(t,e,n,r){var i=t.stateNode;i.props=n,i.state=t.memoizedState,i.refs={},Tf(t);var s=e.contextType;typeof s=="object"&&s!==null?i.context=Gt(s):(s=Rt(e)?ui:yt.current,i.context=hs(t,s)),i.state=t.memoizedState,s=e.getDerivedStateFromProps,typeof s=="function"&&(Qd(t,e,s,n),i.state=t.memoizedState),typeof e.getDerivedStateFromProps=="function"||typeof i.getSnapshotBeforeUpdate=="function"||typeof i.UNSAFE_componentWillMount!="function"&&typeof i.componentWillMount!="function"||(e=i.state,typeof i.componentWillMount=="function"&&i.componentWillMount(),typeof i.UNSAFE_componentWillMount=="function"&&i.UNSAFE_componentWillMount(),e!==i.state&&Lu.enqueueReplaceState(i,i.state,null),nu(t,n,i,r),i.state=t.memoizedState),typeof i.componentDidMount=="function"&&(t.flags|=4194308)}function gs(t,e){try{var n="",r=e;do n+=$E(r),r=r.return;while(r);var i=n}catch(s){i=`
Error generating stack: `+s.message+`
`+s.stack}return{value:t,source:e,stack:i,digest:null}}function Jc(t,e,n){return{value:t,source:null,stack:n??null,digest:e??null}}function Xd(t,e){try{console.error(e.value)}catch(n){setTimeout(function(){throw n})}}var gT=typeof WeakMap=="function"?WeakMap:Map;function c0(t,e,n){n=Fn(-1,n),n.tag=3,n.payload={element:null};var r=e.value;return n.callback=function(){au||(au=!0,ah=r),Xd(t,e)},n}function d0(t,e,n){n=Fn(-1,n),n.tag=3;var r=t.type.getDerivedStateFromError;if(typeof r=="function"){var i=e.value;n.payload=function(){return r(i)},n.callback=function(){Xd(t,e)}}var s=t.stateNode;return s!==null&&typeof s.componentDidCatch=="function"&&(n.callback=function(){Xd(t,e),typeof r!="function"&&(Ir===null?Ir=new Set([this]):Ir.add(this));var o=e.stack;this.componentDidCatch(e.value,{componentStack:o!==null?o:""})}),n}function Ig(t,e,n){var r=t.pingCache;if(r===null){r=t.pingCache=new gT;var i=new Set;r.set(e,i)}else i=r.get(e),i===void 0&&(i=new Set,r.set(e,i));i.has(n)||(i.add(n),t=RT.bind(null,t,e,n),e.then(t,t))}function Tg(t){do{var e;if((e=t.tag===13)&&(e=t.memoizedState,e=e!==null?e.dehydrated!==null:!0),e)return t;t=t.return}while(t!==null);return null}function Sg(t,e,n,r,i){return t.mode&1?(t.flags|=65536,t.lanes=i,t):(t===e?t.flags|=65536:(t.flags|=128,n.flags|=131072,n.flags&=-52805,n.tag===1&&(n.alternate===null?n.tag=17:(e=Fn(-1,1),e.tag=2,Er(n,e,1))),n.lanes|=1),t)}var yT=Qn.ReactCurrentOwner,bt=!1;function wt(t,e,n,r){e.child=t===null?z_(e,null,n,r):ps(e,t.child,n,r)}function kg(t,e,n,r,i){n=n.render;var s=e.ref;return ss(e,i),r=Cf(t,e,n,r,s,i),n=Rf(),t!==null&&!bt?(e.updateQueue=t.updateQueue,e.flags&=-2053,t.lanes&=~i,Wn(t,e,i)):(Se&&n&&yf(e),e.flags|=1,wt(t,e,r,i),e.child)}function Ag(t,e,n,r,i){if(t===null){var s=n.type;return typeof s=="function"&&!zf(s)&&s.defaultProps===void 0&&n.compare===null&&n.defaultProps===void 0?(e.tag=15,e.type=s,h0(t,e,s,r,i)):(t=Pl(n.type,null,r,e,e.mode,i),t.ref=e.ref,t.return=e,e.child=t)}if(s=t.child,!(t.lanes&i)){var o=s.memoizedProps;if(n=n.compare,n=n!==null?n:Uo,n(o,r)&&t.ref===e.ref)return Wn(t,e,i)}return e.flags|=1,t=Sr(s,r),t.ref=e.ref,t.return=e,e.child=t}function h0(t,e,n,r,i){if(t!==null){var s=t.memoizedProps;if(Uo(s,r)&&t.ref===e.ref)if(bt=!1,e.pendingProps=r=s,(t.lanes&i)!==0)t.flags&131072&&(bt=!0);else return e.lanes=t.lanes,Wn(t,e,i)}return Jd(t,e,n,r,i)}function f0(t,e,n){var r=e.pendingProps,i=r.children,s=t!==null?t.memoizedState:null;if(r.mode==="hidden")if(!(e.mode&1))e.memoizedState={baseLanes:0,cachePool:null,transitions:null},_e(Ji,Mt),Mt|=n;else{if(!(n&1073741824))return t=s!==null?s.baseLanes|n:n,e.lanes=e.childLanes=1073741824,e.memoizedState={baseLanes:t,cachePool:null,transitions:null},e.updateQueue=null,_e(Ji,Mt),Mt|=t,null;e.memoizedState={baseLanes:0,cachePool:null,transitions:null},r=s!==null?s.baseLanes:n,_e(Ji,Mt),Mt|=r}else s!==null?(r=s.baseLanes|n,e.memoizedState=null):r=n,_e(Ji,Mt),Mt|=r;return wt(t,e,i,n),e.child}function p0(t,e){var n=e.ref;(t===null&&n!==null||t!==null&&t.ref!==n)&&(e.flags|=512,e.flags|=2097152)}function Jd(t,e,n,r,i){var s=Rt(n)?ui:yt.current;return s=hs(e,s),ss(e,i),n=Cf(t,e,n,r,s,i),r=Rf(),t!==null&&!bt?(e.updateQueue=t.updateQueue,e.flags&=-2053,t.lanes&=~i,Wn(t,e,i)):(Se&&r&&yf(e),e.flags|=1,wt(t,e,n,i),e.child)}function bg(t,e,n,r,i){if(Rt(n)){var s=!0;Xl(e)}else s=!1;if(ss(e,i),e.stateNode===null)bl(t,e),u0(e,n,r),Yd(e,n,r,i),r=!0;else if(t===null){var o=e.stateNode,l=e.memoizedProps;o.props=l;var u=o.context,d=n.contextType;typeof d=="object"&&d!==null?d=Gt(d):(d=Rt(n)?ui:yt.current,d=hs(e,d));var p=n.getDerivedStateFromProps,m=typeof p=="function"||typeof o.getSnapshotBeforeUpdate=="function";m||typeof o.UNSAFE_componentWillReceiveProps!="function"&&typeof o.componentWillReceiveProps!="function"||(l!==r||u!==d)&&Eg(e,o,r,d),lr=!1;var v=e.memoizedState;o.state=v,nu(e,r,o,i),u=e.memoizedState,l!==r||v!==u||Ct.current||lr?(typeof p=="function"&&(Qd(e,n,p,r),u=e.memoizedState),(l=lr||xg(e,n,l,r,v,u,d))?(m||typeof o.UNSAFE_componentWillMount!="function"&&typeof o.componentWillMount!="function"||(typeof o.componentWillMount=="function"&&o.componentWillMount(),typeof o.UNSAFE_componentWillMount=="function"&&o.UNSAFE_componentWillMount()),typeof o.componentDidMount=="function"&&(e.flags|=4194308)):(typeof o.componentDidMount=="function"&&(e.flags|=4194308),e.memoizedProps=r,e.memoizedState=u),o.props=r,o.state=u,o.context=d,r=l):(typeof o.componentDidMount=="function"&&(e.flags|=4194308),r=!1)}else{o=e.stateNode,B_(t,e),l=e.memoizedProps,d=e.type===e.elementType?l:en(e.type,l),o.props=d,m=e.pendingProps,v=o.context,u=n.contextType,typeof u=="object"&&u!==null?u=Gt(u):(u=Rt(n)?ui:yt.current,u=hs(e,u));var T=n.getDerivedStateFromProps;(p=typeof T=="function"||typeof o.getSnapshotBeforeUpdate=="function")||typeof o.UNSAFE_componentWillReceiveProps!="function"&&typeof o.componentWillReceiveProps!="function"||(l!==m||v!==u)&&Eg(e,o,r,u),lr=!1,v=e.memoizedState,o.state=v,nu(e,r,o,i);var b=e.memoizedState;l!==m||v!==b||Ct.current||lr?(typeof T=="function"&&(Qd(e,n,T,r),b=e.memoizedState),(d=lr||xg(e,n,d,r,v,b,u)||!1)?(p||typeof o.UNSAFE_componentWillUpdate!="function"&&typeof o.componentWillUpdate!="function"||(typeof o.componentWillUpdate=="function"&&o.componentWillUpdate(r,b,u),typeof o.UNSAFE_componentWillUpdate=="function"&&o.UNSAFE_componentWillUpdate(r,b,u)),typeof o.componentDidUpdate=="function"&&(e.flags|=4),typeof o.getSnapshotBeforeUpdate=="function"&&(e.flags|=1024)):(typeof o.componentDidUpdate!="function"||l===t.memoizedProps&&v===t.memoizedState||(e.flags|=4),typeof o.getSnapshotBeforeUpdate!="function"||l===t.memoizedProps&&v===t.memoizedState||(e.flags|=1024),e.memoizedProps=r,e.memoizedState=b),o.props=r,o.state=b,o.context=u,r=d):(typeof o.componentDidUpdate!="function"||l===t.memoizedProps&&v===t.memoizedState||(e.flags|=4),typeof o.getSnapshotBeforeUpdate!="function"||l===t.memoizedProps&&v===t.memoizedState||(e.flags|=1024),r=!1)}return Zd(t,e,n,r,s,i)}function Zd(t,e,n,r,i,s){p0(t,e);var o=(e.flags&128)!==0;if(!r&&!o)return i&&fg(e,n,!1),Wn(t,e,s);r=e.stateNode,yT.current=e;var l=o&&typeof n.getDerivedStateFromError!="function"?null:r.render();return e.flags|=1,t!==null&&o?(e.child=ps(e,t.child,null,s),e.child=ps(e,null,l,s)):wt(t,e,l,s),e.memoizedState=r.state,i&&fg(e,n,!0),e.child}function m0(t){var e=t.stateNode;e.pendingContext?hg(t,e.pendingContext,e.pendingContext!==e.context):e.context&&hg(t,e.context,!1),Sf(t,e.containerInfo)}function Cg(t,e,n,r,i){return fs(),_f(i),e.flags|=256,wt(t,e,n,r),e.child}var eh={dehydrated:null,treeContext:null,retryLane:0};function th(t){return{baseLanes:t,cachePool:null,transitions:null}}function g0(t,e,n){var r=e.pendingProps,i=Ae.current,s=!1,o=(e.flags&128)!==0,l;if((l=o)||(l=t!==null&&t.memoizedState===null?!1:(i&2)!==0),l?(s=!0,e.flags&=-129):(t===null||t.memoizedState!==null)&&(i|=1),_e(Ae,i&1),t===null)return Kd(e),t=e.memoizedState,t!==null&&(t=t.dehydrated,t!==null)?(e.mode&1?t.data==="$!"?e.lanes=8:e.lanes=1073741824:e.lanes=1,null):(o=r.children,t=r.fallback,s?(r=e.mode,s=e.child,o={mode:"hidden",children:o},!(r&1)&&s!==null?(s.childLanes=0,s.pendingProps=o):s=Fu(o,r,0,null),t=ai(t,r,n,null),s.return=e,t.return=e,s.sibling=t,e.child=s,e.child.memoizedState=th(n),e.memoizedState=eh,t):Df(e,o));if(i=t.memoizedState,i!==null&&(l=i.dehydrated,l!==null))return vT(t,e,o,r,l,i,n);if(s){s=r.fallback,o=e.mode,i=t.child,l=i.sibling;var u={mode:"hidden",children:r.children};return!(o&1)&&e.child!==i?(r=e.child,r.childLanes=0,r.pendingProps=u,e.deletions=null):(r=Sr(i,u),r.subtreeFlags=i.subtreeFlags&14680064),l!==null?s=Sr(l,s):(s=ai(s,o,n,null),s.flags|=2),s.return=e,r.return=e,r.sibling=s,e.child=r,r=s,s=e.child,o=t.child.memoizedState,o=o===null?th(n):{baseLanes:o.baseLanes|n,cachePool:null,transitions:o.transitions},s.memoizedState=o,s.childLanes=t.childLanes&~n,e.memoizedState=eh,r}return s=t.child,t=s.sibling,r=Sr(s,{mode:"visible",children:r.children}),!(e.mode&1)&&(r.lanes=n),r.return=e,r.sibling=null,t!==null&&(n=e.deletions,n===null?(e.deletions=[t],e.flags|=16):n.push(t)),e.child=r,e.memoizedState=null,r}function Df(t,e){return e=Fu({mode:"visible",children:e},t.mode,0,null),e.return=t,t.child=e}function cl(t,e,n,r){return r!==null&&_f(r),ps(e,t.child,null,n),t=Df(e,e.pendingProps.children),t.flags|=2,e.memoizedState=null,t}function vT(t,e,n,r,i,s,o){if(n)return e.flags&256?(e.flags&=-257,r=Jc(Error(B(422))),cl(t,e,o,r)):e.memoizedState!==null?(e.child=t.child,e.flags|=128,null):(s=r.fallback,i=e.mode,r=Fu({mode:"visible",children:r.children},i,0,null),s=ai(s,i,o,null),s.flags|=2,r.return=e,s.return=e,r.sibling=s,e.child=r,e.mode&1&&ps(e,t.child,null,o),e.child.memoizedState=th(o),e.memoizedState=eh,s);if(!(e.mode&1))return cl(t,e,o,null);if(i.data==="$!"){if(r=i.nextSibling&&i.nextSibling.dataset,r)var l=r.dgst;return r=l,s=Error(B(419)),r=Jc(s,r,void 0),cl(t,e,o,r)}if(l=(o&t.childLanes)!==0,bt||l){if(r=Xe,r!==null){switch(o&-o){case 4:i=2;break;case 16:i=8;break;case 64:case 128:case 256:case 512:case 1024:case 2048:case 4096:case 8192:case 16384:case 32768:case 65536:case 131072:case 262144:case 524288:case 1048576:case 2097152:case 4194304:case 8388608:case 16777216:case 33554432:case 67108864:i=32;break;case 536870912:i=268435456;break;default:i=0}i=i&(r.suspendedLanes|o)?0:i,i!==0&&i!==s.retryLane&&(s.retryLane=i,$n(t,i),sn(r,t,i,-1))}return Ff(),r=Jc(Error(B(421))),cl(t,e,o,r)}return i.data==="$?"?(e.flags|=128,e.child=t.child,e=PT.bind(null,t),i._reactRetry=e,null):(t=s.treeContext,Lt=xr(i.nextSibling),Ot=e,Se=!0,nn=null,t!==null&&($t[Wt++]=jn,$t[Wt++]=Mn,$t[Wt++]=ci,jn=t.id,Mn=t.overflow,ci=e),e=Df(e,r.children),e.flags|=4096,e)}function Rg(t,e,n){t.lanes|=e;var r=t.alternate;r!==null&&(r.lanes|=e),Gd(t.return,e,n)}function Zc(t,e,n,r,i){var s=t.memoizedState;s===null?t.memoizedState={isBackwards:e,rendering:null,renderingStartTime:0,last:r,tail:n,tailMode:i}:(s.isBackwards=e,s.rendering=null,s.renderingStartTime=0,s.last=r,s.tail=n,s.tailMode=i)}function y0(t,e,n){var r=e.pendingProps,i=r.revealOrder,s=r.tail;if(wt(t,e,r.children,n),r=Ae.current,r&2)r=r&1|2,e.flags|=128;else{if(t!==null&&t.flags&128)e:for(t=e.child;t!==null;){if(t.tag===13)t.memoizedState!==null&&Rg(t,n,e);else if(t.tag===19)Rg(t,n,e);else if(t.child!==null){t.child.return=t,t=t.child;continue}if(t===e)break e;for(;t.sibling===null;){if(t.return===null||t.return===e)break e;t=t.return}t.sibling.return=t.return,t=t.sibling}r&=1}if(_e(Ae,r),!(e.mode&1))e.memoizedState=null;else switch(i){case"forwards":for(n=e.child,i=null;n!==null;)t=n.alternate,t!==null&&ru(t)===null&&(i=n),n=n.sibling;n=i,n===null?(i=e.child,e.child=null):(i=n.sibling,n.sibling=null),Zc(e,!1,i,n,s);break;case"backwards":for(n=null,i=e.child,e.child=null;i!==null;){if(t=i.alternate,t!==null&&ru(t)===null){e.child=i;break}t=i.sibling,i.sibling=n,n=i,i=t}Zc(e,!0,n,null,s);break;case"together":Zc(e,!1,null,null,void 0);break;default:e.memoizedState=null}return e.child}function bl(t,e){!(e.mode&1)&&t!==null&&(t.alternate=null,e.alternate=null,e.flags|=2)}function Wn(t,e,n){if(t!==null&&(e.dependencies=t.dependencies),hi|=e.lanes,!(n&e.childLanes))return null;if(t!==null&&e.child!==t.child)throw Error(B(153));if(e.child!==null){for(t=e.child,n=Sr(t,t.pendingProps),e.child=n,n.return=e;t.sibling!==null;)t=t.sibling,n=n.sibling=Sr(t,t.pendingProps),n.return=e;n.sibling=null}return e.child}function _T(t,e,n){switch(e.tag){case 3:m0(e),fs();break;case 5:$_(e);break;case 1:Rt(e.type)&&Xl(e);break;case 4:Sf(e,e.stateNode.containerInfo);break;case 10:var r=e.type._context,i=e.memoizedProps.value;_e(eu,r._currentValue),r._currentValue=i;break;case 13:if(r=e.memoizedState,r!==null)return r.dehydrated!==null?(_e(Ae,Ae.current&1),e.flags|=128,null):n&e.child.childLanes?g0(t,e,n):(_e(Ae,Ae.current&1),t=Wn(t,e,n),t!==null?t.sibling:null);_e(Ae,Ae.current&1);break;case 19:if(r=(n&e.childLanes)!==0,t.flags&128){if(r)return y0(t,e,n);e.flags|=128}if(i=e.memoizedState,i!==null&&(i.rendering=null,i.tail=null,i.lastEffect=null),_e(Ae,Ae.current),r)break;return null;case 22:case 23:return e.lanes=0,f0(t,e,n)}return Wn(t,e,n)}var v0,nh,_0,w0;v0=function(t,e){for(var n=e.child;n!==null;){if(n.tag===5||n.tag===6)t.appendChild(n.stateNode);else if(n.tag!==4&&n.child!==null){n.child.return=n,n=n.child;continue}if(n===e)break;for(;n.sibling===null;){if(n.return===null||n.return===e)return;n=n.return}n.sibling.return=n.return,n=n.sibling}};nh=function(){};_0=function(t,e,n,r){var i=t.memoizedProps;if(i!==r){t=e.stateNode,ri(xn.current);var s=null;switch(n){case"input":i=Td(t,i),r=Td(t,r),s=[];break;case"select":i=Ce({},i,{value:void 0}),r=Ce({},r,{value:void 0}),s=[];break;case"textarea":i=Ad(t,i),r=Ad(t,r),s=[];break;default:typeof i.onClick!="function"&&typeof r.onClick=="function"&&(t.onclick=Ql)}Cd(n,r);var o;n=null;for(d in i)if(!r.hasOwnProperty(d)&&i.hasOwnProperty(d)&&i[d]!=null)if(d==="style"){var l=i[d];for(o in l)l.hasOwnProperty(o)&&(n||(n={}),n[o]="")}else d!=="dangerouslySetInnerHTML"&&d!=="children"&&d!=="suppressContentEditableWarning"&&d!=="suppressHydrationWarning"&&d!=="autoFocus"&&(jo.hasOwnProperty(d)?s||(s=[]):(s=s||[]).push(d,null));for(d in r){var u=r[d];if(l=i!=null?i[d]:void 0,r.hasOwnProperty(d)&&u!==l&&(u!=null||l!=null))if(d==="style")if(l){for(o in l)!l.hasOwnProperty(o)||u&&u.hasOwnProperty(o)||(n||(n={}),n[o]="");for(o in u)u.hasOwnProperty(o)&&l[o]!==u[o]&&(n||(n={}),n[o]=u[o])}else n||(s||(s=[]),s.push(d,n)),n=u;else d==="dangerouslySetInnerHTML"?(u=u?u.__html:void 0,l=l?l.__html:void 0,u!=null&&l!==u&&(s=s||[]).push(d,u)):d==="children"?typeof u!="string"&&typeof u!="number"||(s=s||[]).push(d,""+u):d!=="suppressContentEditableWarning"&&d!=="suppressHydrationWarning"&&(jo.hasOwnProperty(d)?(u!=null&&d==="onScroll"&&xe("scroll",t),s||l===u||(s=[])):(s=s||[]).push(d,u))}n&&(s=s||[]).push("style",n);var d=s;(e.updateQueue=d)&&(e.flags|=4)}};w0=function(t,e,n,r){n!==r&&(e.flags|=4)};function ro(t,e){if(!Se)switch(t.tailMode){case"hidden":e=t.tail;for(var n=null;e!==null;)e.alternate!==null&&(n=e),e=e.sibling;n===null?t.tail=null:n.sibling=null;break;case"collapsed":n=t.tail;for(var r=null;n!==null;)n.alternate!==null&&(r=n),n=n.sibling;r===null?e||t.tail===null?t.tail=null:t.tail.sibling=null:r.sibling=null}}function ht(t){var e=t.alternate!==null&&t.alternate.child===t.child,n=0,r=0;if(e)for(var i=t.child;i!==null;)n|=i.lanes|i.childLanes,r|=i.subtreeFlags&14680064,r|=i.flags&14680064,i.return=t,i=i.sibling;else for(i=t.child;i!==null;)n|=i.lanes|i.childLanes,r|=i.subtreeFlags,r|=i.flags,i.return=t,i=i.sibling;return t.subtreeFlags|=r,t.childLanes=n,e}function wT(t,e,n){var r=e.pendingProps;switch(vf(e),e.tag){case 2:case 16:case 15:case 0:case 11:case 7:case 8:case 12:case 9:case 14:return ht(e),null;case 1:return Rt(e.type)&&Yl(),ht(e),null;case 3:return r=e.stateNode,ms(),Ie(Ct),Ie(yt),Af(),r.pendingContext&&(r.context=r.pendingContext,r.pendingContext=null),(t===null||t.child===null)&&(ll(e)?e.flags|=4:t===null||t.memoizedState.isDehydrated&&!(e.flags&256)||(e.flags|=1024,nn!==null&&(ch(nn),nn=null))),nh(t,e),ht(e),null;case 5:kf(e);var i=ri(qo.current);if(n=e.type,t!==null&&e.stateNode!=null)_0(t,e,n,r,i),t.ref!==e.ref&&(e.flags|=512,e.flags|=2097152);else{if(!r){if(e.stateNode===null)throw Error(B(166));return ht(e),null}if(t=ri(xn.current),ll(e)){r=e.stateNode,n=e.type;var s=e.memoizedProps;switch(r[vn]=e,r[Wo]=s,t=(e.mode&1)!==0,n){case"dialog":xe("cancel",r),xe("close",r);break;case"iframe":case"object":case"embed":xe("load",r);break;case"video":case"audio":for(i=0;i<uo.length;i++)xe(uo[i],r);break;case"source":xe("error",r);break;case"img":case"image":case"link":xe("error",r),xe("load",r);break;case"details":xe("toggle",r);break;case"input":Fm(r,s),xe("invalid",r);break;case"select":r._wrapperState={wasMultiple:!!s.multiple},xe("invalid",r);break;case"textarea":Um(r,s),xe("invalid",r)}Cd(n,s),i=null;for(var o in s)if(s.hasOwnProperty(o)){var l=s[o];o==="children"?typeof l=="string"?r.textContent!==l&&(s.suppressHydrationWarning!==!0&&al(r.textContent,l,t),i=["children",l]):typeof l=="number"&&r.textContent!==""+l&&(s.suppressHydrationWarning!==!0&&al(r.textContent,l,t),i=["children",""+l]):jo.hasOwnProperty(o)&&l!=null&&o==="onScroll"&&xe("scroll",r)}switch(n){case"input":Za(r),zm(r,s,!0);break;case"textarea":Za(r),Bm(r);break;case"select":case"option":break;default:typeof s.onClick=="function"&&(r.onclick=Ql)}r=i,e.updateQueue=r,r!==null&&(e.flags|=4)}else{o=i.nodeType===9?i:i.ownerDocument,t==="http://www.w3.org/1999/xhtml"&&(t=Gv(n)),t==="http://www.w3.org/1999/xhtml"?n==="script"?(t=o.createElement("div"),t.innerHTML="<script><\/script>",t=t.removeChild(t.firstChild)):typeof r.is=="string"?t=o.createElement(n,{is:r.is}):(t=o.createElement(n),n==="select"&&(o=t,r.multiple?o.multiple=!0:r.size&&(o.size=r.size))):t=o.createElementNS(t,n),t[vn]=e,t[Wo]=r,v0(t,e,!1,!1),e.stateNode=t;e:{switch(o=Rd(n,r),n){case"dialog":xe("cancel",t),xe("close",t),i=r;break;case"iframe":case"object":case"embed":xe("load",t),i=r;break;case"video":case"audio":for(i=0;i<uo.length;i++)xe(uo[i],t);i=r;break;case"source":xe("error",t),i=r;break;case"img":case"image":case"link":xe("error",t),xe("load",t),i=r;break;case"details":xe("toggle",t),i=r;break;case"input":Fm(t,r),i=Td(t,r),xe("invalid",t);break;case"option":i=r;break;case"select":t._wrapperState={wasMultiple:!!r.multiple},i=Ce({},r,{value:void 0}),xe("invalid",t);break;case"textarea":Um(t,r),i=Ad(t,r),xe("invalid",t);break;default:i=r}Cd(n,i),l=i;for(s in l)if(l.hasOwnProperty(s)){var u=l[s];s==="style"?Xv(t,u):s==="dangerouslySetInnerHTML"?(u=u?u.__html:void 0,u!=null&&Qv(t,u)):s==="children"?typeof u=="string"?(n!=="textarea"||u!=="")&&Mo(t,u):typeof u=="number"&&Mo(t,""+u):s!=="suppressContentEditableWarning"&&s!=="suppressHydrationWarning"&&s!=="autoFocus"&&(jo.hasOwnProperty(s)?u!=null&&s==="onScroll"&&xe("scroll",t):u!=null&&nf(t,s,u,o))}switch(n){case"input":Za(t),zm(t,r,!1);break;case"textarea":Za(t),Bm(t);break;case"option":r.value!=null&&t.setAttribute("value",""+Rr(r.value));break;case"select":t.multiple=!!r.multiple,s=r.value,s!=null?ts(t,!!r.multiple,s,!1):r.defaultValue!=null&&ts(t,!!r.multiple,r.defaultValue,!0);break;default:typeof i.onClick=="function"&&(t.onclick=Ql)}switch(n){case"button":case"input":case"select":case"textarea":r=!!r.autoFocus;break e;case"img":r=!0;break e;default:r=!1}}r&&(e.flags|=4)}e.ref!==null&&(e.flags|=512,e.flags|=2097152)}return ht(e),null;case 6:if(t&&e.stateNode!=null)w0(t,e,t.memoizedProps,r);else{if(typeof r!="string"&&e.stateNode===null)throw Error(B(166));if(n=ri(qo.current),ri(xn.current),ll(e)){if(r=e.stateNode,n=e.memoizedProps,r[vn]=e,(s=r.nodeValue!==n)&&(t=Ot,t!==null))switch(t.tag){case 3:al(r.nodeValue,n,(t.mode&1)!==0);break;case 5:t.memoizedProps.suppressHydrationWarning!==!0&&al(r.nodeValue,n,(t.mode&1)!==0)}s&&(e.flags|=4)}else r=(n.nodeType===9?n:n.ownerDocument).createTextNode(r),r[vn]=e,e.stateNode=r}return ht(e),null;case 13:if(Ie(Ae),r=e.memoizedState,t===null||t.memoizedState!==null&&t.memoizedState.dehydrated!==null){if(Se&&Lt!==null&&e.mode&1&&!(e.flags&128))O_(),fs(),e.flags|=98560,s=!1;else if(s=ll(e),r!==null&&r.dehydrated!==null){if(t===null){if(!s)throw Error(B(318));if(s=e.memoizedState,s=s!==null?s.dehydrated:null,!s)throw Error(B(317));s[vn]=e}else fs(),!(e.flags&128)&&(e.memoizedState=null),e.flags|=4;ht(e),s=!1}else nn!==null&&(ch(nn),nn=null),s=!0;if(!s)return e.flags&65536?e:null}return e.flags&128?(e.lanes=n,e):(r=r!==null,r!==(t!==null&&t.memoizedState!==null)&&r&&(e.child.flags|=8192,e.mode&1&&(t===null||Ae.current&1?He===0&&(He=3):Ff())),e.updateQueue!==null&&(e.flags|=4),ht(e),null);case 4:return ms(),nh(t,e),t===null&&Bo(e.stateNode.containerInfo),ht(e),null;case 10:return Ef(e.type._context),ht(e),null;case 17:return Rt(e.type)&&Yl(),ht(e),null;case 19:if(Ie(Ae),s=e.memoizedState,s===null)return ht(e),null;if(r=(e.flags&128)!==0,o=s.rendering,o===null)if(r)ro(s,!1);else{if(He!==0||t!==null&&t.flags&128)for(t=e.child;t!==null;){if(o=ru(t),o!==null){for(e.flags|=128,ro(s,!1),r=o.updateQueue,r!==null&&(e.updateQueue=r,e.flags|=4),e.subtreeFlags=0,r=n,n=e.child;n!==null;)s=n,t=r,s.flags&=14680066,o=s.alternate,o===null?(s.childLanes=0,s.lanes=t,s.child=null,s.subtreeFlags=0,s.memoizedProps=null,s.memoizedState=null,s.updateQueue=null,s.dependencies=null,s.stateNode=null):(s.childLanes=o.childLanes,s.lanes=o.lanes,s.child=o.child,s.subtreeFlags=0,s.deletions=null,s.memoizedProps=o.memoizedProps,s.memoizedState=o.memoizedState,s.updateQueue=o.updateQueue,s.type=o.type,t=o.dependencies,s.dependencies=t===null?null:{lanes:t.lanes,firstContext:t.firstContext}),n=n.sibling;return _e(Ae,Ae.current&1|2),e.child}t=t.sibling}s.tail!==null&&Fe()>ys&&(e.flags|=128,r=!0,ro(s,!1),e.lanes=4194304)}else{if(!r)if(t=ru(o),t!==null){if(e.flags|=128,r=!0,n=t.updateQueue,n!==null&&(e.updateQueue=n,e.flags|=4),ro(s,!0),s.tail===null&&s.tailMode==="hidden"&&!o.alternate&&!Se)return ht(e),null}else 2*Fe()-s.renderingStartTime>ys&&n!==1073741824&&(e.flags|=128,r=!0,ro(s,!1),e.lanes=4194304);s.isBackwards?(o.sibling=e.child,e.child=o):(n=s.last,n!==null?n.sibling=o:e.child=o,s.last=o)}return s.tail!==null?(e=s.tail,s.rendering=e,s.tail=e.sibling,s.renderingStartTime=Fe(),e.sibling=null,n=Ae.current,_e(Ae,r?n&1|2:n&1),e):(ht(e),null);case 22:case 23:return Of(),r=e.memoizedState!==null,t!==null&&t.memoizedState!==null!==r&&(e.flags|=8192),r&&e.mode&1?Mt&1073741824&&(ht(e),e.subtreeFlags&6&&(e.flags|=8192)):ht(e),null;case 24:return null;case 25:return null}throw Error(B(156,e.tag))}function xT(t,e){switch(vf(e),e.tag){case 1:return Rt(e.type)&&Yl(),t=e.flags,t&65536?(e.flags=t&-65537|128,e):null;case 3:return ms(),Ie(Ct),Ie(yt),Af(),t=e.flags,t&65536&&!(t&128)?(e.flags=t&-65537|128,e):null;case 5:return kf(e),null;case 13:if(Ie(Ae),t=e.memoizedState,t!==null&&t.dehydrated!==null){if(e.alternate===null)throw Error(B(340));fs()}return t=e.flags,t&65536?(e.flags=t&-65537|128,e):null;case 19:return Ie(Ae),null;case 4:return ms(),null;case 10:return Ef(e.type._context),null;case 22:case 23:return Of(),null;case 24:return null;default:return null}}var dl=!1,mt=!1,ET=typeof WeakSet=="function"?WeakSet:Set,q=null;function Xi(t,e){var n=t.ref;if(n!==null)if(typeof n=="function")try{n(null)}catch(r){Me(t,e,r)}else n.current=null}function rh(t,e,n){try{n()}catch(r){Me(t,e,r)}}var Pg=!1;function IT(t,e){if(zd=ql,t=S_(),gf(t)){if("selectionStart"in t)var n={start:t.selectionStart,end:t.selectionEnd};else e:{n=(n=t.ownerDocument)&&n.defaultView||window;var r=n.getSelection&&n.getSelection();if(r&&r.rangeCount!==0){n=r.anchorNode;var i=r.anchorOffset,s=r.focusNode;r=r.focusOffset;try{n.nodeType,s.nodeType}catch{n=null;break e}var o=0,l=-1,u=-1,d=0,p=0,m=t,v=null;t:for(;;){for(var T;m!==n||i!==0&&m.nodeType!==3||(l=o+i),m!==s||r!==0&&m.nodeType!==3||(u=o+r),m.nodeType===3&&(o+=m.nodeValue.length),(T=m.firstChild)!==null;)v=m,m=T;for(;;){if(m===t)break t;if(v===n&&++d===i&&(l=o),v===s&&++p===r&&(u=o),(T=m.nextSibling)!==null)break;m=v,v=m.parentNode}m=T}n=l===-1||u===-1?null:{start:l,end:u}}else n=null}n=n||{start:0,end:0}}else n=null;for(Ud={focusedElem:t,selectionRange:n},ql=!1,q=e;q!==null;)if(e=q,t=e.child,(e.subtreeFlags&1028)!==0&&t!==null)t.return=e,q=t;else for(;q!==null;){e=q;try{var b=e.alternate;if(e.flags&1024)switch(e.tag){case 0:case 11:case 15:break;case 1:if(b!==null){var C=b.memoizedProps,N=b.memoizedState,x=e.stateNode,I=x.getSnapshotBeforeUpdate(e.elementType===e.type?C:en(e.type,C),N);x.__reactInternalSnapshotBeforeUpdate=I}break;case 3:var k=e.stateNode.containerInfo;k.nodeType===1?k.textContent="":k.nodeType===9&&k.documentElement&&k.removeChild(k.documentElement);break;case 5:case 6:case 4:case 17:break;default:throw Error(B(163))}}catch(D){Me(e,e.return,D)}if(t=e.sibling,t!==null){t.return=e.return,q=t;break}q=e.return}return b=Pg,Pg=!1,b}function To(t,e,n){var r=e.updateQueue;if(r=r!==null?r.lastEffect:null,r!==null){var i=r=r.next;do{if((i.tag&t)===t){var s=i.destroy;i.destroy=void 0,s!==void 0&&rh(e,n,s)}i=i.next}while(i!==r)}}function Vu(t,e){if(e=e.updateQueue,e=e!==null?e.lastEffect:null,e!==null){var n=e=e.next;do{if((n.tag&t)===t){var r=n.create;n.destroy=r()}n=n.next}while(n!==e)}}function ih(t){var e=t.ref;if(e!==null){var n=t.stateNode;switch(t.tag){case 5:t=n;break;default:t=n}typeof e=="function"?e(t):e.current=t}}function x0(t){var e=t.alternate;e!==null&&(t.alternate=null,x0(e)),t.child=null,t.deletions=null,t.sibling=null,t.tag===5&&(e=t.stateNode,e!==null&&(delete e[vn],delete e[Wo],delete e[Wd],delete e[sT],delete e[oT])),t.stateNode=null,t.return=null,t.dependencies=null,t.memoizedProps=null,t.memoizedState=null,t.pendingProps=null,t.stateNode=null,t.updateQueue=null}function E0(t){return t.tag===5||t.tag===3||t.tag===4}function Ng(t){e:for(;;){for(;t.sibling===null;){if(t.return===null||E0(t.return))return null;t=t.return}for(t.sibling.return=t.return,t=t.sibling;t.tag!==5&&t.tag!==6&&t.tag!==18;){if(t.flags&2||t.child===null||t.tag===4)continue e;t.child.return=t,t=t.child}if(!(t.flags&2))return t.stateNode}}function sh(t,e,n){var r=t.tag;if(r===5||r===6)t=t.stateNode,e?n.nodeType===8?n.parentNode.insertBefore(t,e):n.insertBefore(t,e):(n.nodeType===8?(e=n.parentNode,e.insertBefore(t,n)):(e=n,e.appendChild(t)),n=n._reactRootContainer,n!=null||e.onclick!==null||(e.onclick=Ql));else if(r!==4&&(t=t.child,t!==null))for(sh(t,e,n),t=t.sibling;t!==null;)sh(t,e,n),t=t.sibling}function oh(t,e,n){var r=t.tag;if(r===5||r===6)t=t.stateNode,e?n.insertBefore(t,e):n.appendChild(t);else if(r!==4&&(t=t.child,t!==null))for(oh(t,e,n),t=t.sibling;t!==null;)oh(t,e,n),t=t.sibling}var nt=null,tn=!1;function sr(t,e,n){for(n=n.child;n!==null;)I0(t,e,n),n=n.sibling}function I0(t,e,n){if(wn&&typeof wn.onCommitFiberUnmount=="function")try{wn.onCommitFiberUnmount(Cu,n)}catch{}switch(n.tag){case 5:mt||Xi(n,e);case 6:var r=nt,i=tn;nt=null,sr(t,e,n),nt=r,tn=i,nt!==null&&(tn?(t=nt,n=n.stateNode,t.nodeType===8?t.parentNode.removeChild(n):t.removeChild(n)):nt.removeChild(n.stateNode));break;case 18:nt!==null&&(tn?(t=nt,n=n.stateNode,t.nodeType===8?qc(t.parentNode,n):t.nodeType===1&&qc(t,n),Fo(t)):qc(nt,n.stateNode));break;case 4:r=nt,i=tn,nt=n.stateNode.containerInfo,tn=!0,sr(t,e,n),nt=r,tn=i;break;case 0:case 11:case 14:case 15:if(!mt&&(r=n.updateQueue,r!==null&&(r=r.lastEffect,r!==null))){i=r=r.next;do{var s=i,o=s.destroy;s=s.tag,o!==void 0&&(s&2||s&4)&&rh(n,e,o),i=i.next}while(i!==r)}sr(t,e,n);break;case 1:if(!mt&&(Xi(n,e),r=n.stateNode,typeof r.componentWillUnmount=="function"))try{r.props=n.memoizedProps,r.state=n.memoizedState,r.componentWillUnmount()}catch(l){Me(n,e,l)}sr(t,e,n);break;case 21:sr(t,e,n);break;case 22:n.mode&1?(mt=(r=mt)||n.memoizedState!==null,sr(t,e,n),mt=r):sr(t,e,n);break;default:sr(t,e,n)}}function Dg(t){var e=t.updateQueue;if(e!==null){t.updateQueue=null;var n=t.stateNode;n===null&&(n=t.stateNode=new ET),e.forEach(function(r){var i=NT.bind(null,t,r);n.has(r)||(n.add(r),r.then(i,i))})}}function Zt(t,e){var n=e.deletions;if(n!==null)for(var r=0;r<n.length;r++){var i=n[r];try{var s=t,o=e,l=o;e:for(;l!==null;){switch(l.tag){case 5:nt=l.stateNode,tn=!1;break e;case 3:nt=l.stateNode.containerInfo,tn=!0;break e;case 4:nt=l.stateNode.containerInfo,tn=!0;break e}l=l.return}if(nt===null)throw Error(B(160));I0(s,o,i),nt=null,tn=!1;var u=i.alternate;u!==null&&(u.return=null),i.return=null}catch(d){Me(i,e,d)}}if(e.subtreeFlags&12854)for(e=e.child;e!==null;)T0(e,t),e=e.sibling}function T0(t,e){var n=t.alternate,r=t.flags;switch(t.tag){case 0:case 11:case 14:case 15:if(Zt(e,t),gn(t),r&4){try{To(3,t,t.return),Vu(3,t)}catch(C){Me(t,t.return,C)}try{To(5,t,t.return)}catch(C){Me(t,t.return,C)}}break;case 1:Zt(e,t),gn(t),r&512&&n!==null&&Xi(n,n.return);break;case 5:if(Zt(e,t),gn(t),r&512&&n!==null&&Xi(n,n.return),t.flags&32){var i=t.stateNode;try{Mo(i,"")}catch(C){Me(t,t.return,C)}}if(r&4&&(i=t.stateNode,i!=null)){var s=t.memoizedProps,o=n!==null?n.memoizedProps:s,l=t.type,u=t.updateQueue;if(t.updateQueue=null,u!==null)try{l==="input"&&s.type==="radio"&&s.name!=null&&qv(i,s),Rd(l,o);var d=Rd(l,s);for(o=0;o<u.length;o+=2){var p=u[o],m=u[o+1];p==="style"?Xv(i,m):p==="dangerouslySetInnerHTML"?Qv(i,m):p==="children"?Mo(i,m):nf(i,p,m,d)}switch(l){case"input":Sd(i,s);break;case"textarea":Kv(i,s);break;case"select":var v=i._wrapperState.wasMultiple;i._wrapperState.wasMultiple=!!s.multiple;var T=s.value;T!=null?ts(i,!!s.multiple,T,!1):v!==!!s.multiple&&(s.defaultValue!=null?ts(i,!!s.multiple,s.defaultValue,!0):ts(i,!!s.multiple,s.multiple?[]:"",!1))}i[Wo]=s}catch(C){Me(t,t.return,C)}}break;case 6:if(Zt(e,t),gn(t),r&4){if(t.stateNode===null)throw Error(B(162));i=t.stateNode,s=t.memoizedProps;try{i.nodeValue=s}catch(C){Me(t,t.return,C)}}break;case 3:if(Zt(e,t),gn(t),r&4&&n!==null&&n.memoizedState.isDehydrated)try{Fo(e.containerInfo)}catch(C){Me(t,t.return,C)}break;case 4:Zt(e,t),gn(t);break;case 13:Zt(e,t),gn(t),i=t.child,i.flags&8192&&(s=i.memoizedState!==null,i.stateNode.isHidden=s,!s||i.alternate!==null&&i.alternate.memoizedState!==null||(Lf=Fe())),r&4&&Dg(t);break;case 22:if(p=n!==null&&n.memoizedState!==null,t.mode&1?(mt=(d=mt)||p,Zt(e,t),mt=d):Zt(e,t),gn(t),r&8192){if(d=t.memoizedState!==null,(t.stateNode.isHidden=d)&&!p&&t.mode&1)for(q=t,p=t.child;p!==null;){for(m=q=p;q!==null;){switch(v=q,T=v.child,v.tag){case 0:case 11:case 14:case 15:To(4,v,v.return);break;case 1:Xi(v,v.return);var b=v.stateNode;if(typeof b.componentWillUnmount=="function"){r=v,n=v.return;try{e=r,b.props=e.memoizedProps,b.state=e.memoizedState,b.componentWillUnmount()}catch(C){Me(r,n,C)}}break;case 5:Xi(v,v.return);break;case 22:if(v.memoizedState!==null){Mg(m);continue}}T!==null?(T.return=v,q=T):Mg(m)}p=p.sibling}e:for(p=null,m=t;;){if(m.tag===5){if(p===null){p=m;try{i=m.stateNode,d?(s=i.style,typeof s.setProperty=="function"?s.setProperty("display","none","important"):s.display="none"):(l=m.stateNode,u=m.memoizedProps.style,o=u!=null&&u.hasOwnProperty("display")?u.display:null,l.style.display=Yv("display",o))}catch(C){Me(t,t.return,C)}}}else if(m.tag===6){if(p===null)try{m.stateNode.nodeValue=d?"":m.memoizedProps}catch(C){Me(t,t.return,C)}}else if((m.tag!==22&&m.tag!==23||m.memoizedState===null||m===t)&&m.child!==null){m.child.return=m,m=m.child;continue}if(m===t)break e;for(;m.sibling===null;){if(m.return===null||m.return===t)break e;p===m&&(p=null),m=m.return}p===m&&(p=null),m.sibling.return=m.return,m=m.sibling}}break;case 19:Zt(e,t),gn(t),r&4&&Dg(t);break;case 21:break;default:Zt(e,t),gn(t)}}function gn(t){var e=t.flags;if(e&2){try{e:{for(var n=t.return;n!==null;){if(E0(n)){var r=n;break e}n=n.return}throw Error(B(160))}switch(r.tag){case 5:var i=r.stateNode;r.flags&32&&(Mo(i,""),r.flags&=-33);var s=Ng(t);oh(t,s,i);break;case 3:case 4:var o=r.stateNode.containerInfo,l=Ng(t);sh(t,l,o);break;default:throw Error(B(161))}}catch(u){Me(t,t.return,u)}t.flags&=-3}e&4096&&(t.flags&=-4097)}function TT(t,e,n){q=t,S0(t)}function S0(t,e,n){for(var r=(t.mode&1)!==0;q!==null;){var i=q,s=i.child;if(i.tag===22&&r){var o=i.memoizedState!==null||dl;if(!o){var l=i.alternate,u=l!==null&&l.memoizedState!==null||mt;l=dl;var d=mt;if(dl=o,(mt=u)&&!d)for(q=i;q!==null;)o=q,u=o.child,o.tag===22&&o.memoizedState!==null?Lg(i):u!==null?(u.return=o,q=u):Lg(i);for(;s!==null;)q=s,S0(s),s=s.sibling;q=i,dl=l,mt=d}jg(t)}else i.subtreeFlags&8772&&s!==null?(s.return=i,q=s):jg(t)}}function jg(t){for(;q!==null;){var e=q;if(e.flags&8772){var n=e.alternate;try{if(e.flags&8772)switch(e.tag){case 0:case 11:case 15:mt||Vu(5,e);break;case 1:var r=e.stateNode;if(e.flags&4&&!mt)if(n===null)r.componentDidMount();else{var i=e.elementType===e.type?n.memoizedProps:en(e.type,n.memoizedProps);r.componentDidUpdate(i,n.memoizedState,r.__reactInternalSnapshotBeforeUpdate)}var s=e.updateQueue;s!==null&&vg(e,s,r);break;case 3:var o=e.updateQueue;if(o!==null){if(n=null,e.child!==null)switch(e.child.tag){case 5:n=e.child.stateNode;break;case 1:n=e.child.stateNode}vg(e,o,n)}break;case 5:var l=e.stateNode;if(n===null&&e.flags&4){n=l;var u=e.memoizedProps;switch(e.type){case"button":case"input":case"select":case"textarea":u.autoFocus&&n.focus();break;case"img":u.src&&(n.src=u.src)}}break;case 6:break;case 4:break;case 12:break;case 13:if(e.memoizedState===null){var d=e.alternate;if(d!==null){var p=d.memoizedState;if(p!==null){var m=p.dehydrated;m!==null&&Fo(m)}}}break;case 19:case 17:case 21:case 22:case 23:case 25:break;default:throw Error(B(163))}mt||e.flags&512&&ih(e)}catch(v){Me(e,e.return,v)}}if(e===t){q=null;break}if(n=e.sibling,n!==null){n.return=e.return,q=n;break}q=e.return}}function Mg(t){for(;q!==null;){var e=q;if(e===t){q=null;break}var n=e.sibling;if(n!==null){n.return=e.return,q=n;break}q=e.return}}function Lg(t){for(;q!==null;){var e=q;try{switch(e.tag){case 0:case 11:case 15:var n=e.return;try{Vu(4,e)}catch(u){Me(e,n,u)}break;case 1:var r=e.stateNode;if(typeof r.componentDidMount=="function"){var i=e.return;try{r.componentDidMount()}catch(u){Me(e,i,u)}}var s=e.return;try{ih(e)}catch(u){Me(e,s,u)}break;case 5:var o=e.return;try{ih(e)}catch(u){Me(e,o,u)}}}catch(u){Me(e,e.return,u)}if(e===t){q=null;break}var l=e.sibling;if(l!==null){l.return=e.return,q=l;break}q=e.return}}var ST=Math.ceil,ou=Qn.ReactCurrentDispatcher,jf=Qn.ReactCurrentOwner,qt=Qn.ReactCurrentBatchConfig,he=0,Xe=null,Be=null,st=0,Mt=0,Ji=Or(0),He=0,Yo=null,hi=0,Ou=0,Mf=0,So=null,kt=null,Lf=0,ys=1/0,Nn=null,au=!1,ah=null,Ir=null,hl=!1,gr=null,lu=0,ko=0,lh=null,Cl=-1,Rl=0;function xt(){return he&6?Fe():Cl!==-1?Cl:Cl=Fe()}function Tr(t){return t.mode&1?he&2&&st!==0?st&-st:lT.transition!==null?(Rl===0&&(Rl=u_()),Rl):(t=me,t!==0||(t=window.event,t=t===void 0?16:g_(t.type)),t):1}function sn(t,e,n,r){if(50<ko)throw ko=0,lh=null,Error(B(185));fa(t,n,r),(!(he&2)||t!==Xe)&&(t===Xe&&(!(he&2)&&(Ou|=n),He===4&&cr(t,st)),Pt(t,r),n===1&&he===0&&!(e.mode&1)&&(ys=Fe()+500,ju&&Fr()))}function Pt(t,e){var n=t.callbackNode;lI(t,e);var r=Hl(t,t===Xe?st:0);if(r===0)n!==null&&Hm(n),t.callbackNode=null,t.callbackPriority=0;else if(e=r&-r,t.callbackPriority!==e){if(n!=null&&Hm(n),e===1)t.tag===0?aT(Vg.bind(null,t)):M_(Vg.bind(null,t)),rT(function(){!(he&6)&&Fr()}),n=null;else{switch(c_(r)){case 1:n=lf;break;case 4:n=a_;break;case 16:n=Wl;break;case 536870912:n=l_;break;default:n=Wl}n=D0(n,k0.bind(null,t))}t.callbackPriority=e,t.callbackNode=n}}function k0(t,e){if(Cl=-1,Rl=0,he&6)throw Error(B(327));var n=t.callbackNode;if(os()&&t.callbackNode!==n)return null;var r=Hl(t,t===Xe?st:0);if(r===0)return null;if(r&30||r&t.expiredLanes||e)e=uu(t,r);else{e=r;var i=he;he|=2;var s=b0();(Xe!==t||st!==e)&&(Nn=null,ys=Fe()+500,oi(t,e));do try{bT();break}catch(l){A0(t,l)}while(!0);xf(),ou.current=s,he=i,Be!==null?e=0:(Xe=null,st=0,e=He)}if(e!==0){if(e===2&&(i=Md(t),i!==0&&(r=i,e=uh(t,i))),e===1)throw n=Yo,oi(t,0),cr(t,r),Pt(t,Fe()),n;if(e===6)cr(t,r);else{if(i=t.current.alternate,!(r&30)&&!kT(i)&&(e=uu(t,r),e===2&&(s=Md(t),s!==0&&(r=s,e=uh(t,s))),e===1))throw n=Yo,oi(t,0),cr(t,r),Pt(t,Fe()),n;switch(t.finishedWork=i,t.finishedLanes=r,e){case 0:case 1:throw Error(B(345));case 2:Zr(t,kt,Nn);break;case 3:if(cr(t,r),(r&130023424)===r&&(e=Lf+500-Fe(),10<e)){if(Hl(t,0)!==0)break;if(i=t.suspendedLanes,(i&r)!==r){xt(),t.pingedLanes|=t.suspendedLanes&i;break}t.timeoutHandle=$d(Zr.bind(null,t,kt,Nn),e);break}Zr(t,kt,Nn);break;case 4:if(cr(t,r),(r&4194240)===r)break;for(e=t.eventTimes,i=-1;0<r;){var o=31-rn(r);s=1<<o,o=e[o],o>i&&(i=o),r&=~s}if(r=i,r=Fe()-r,r=(120>r?120:480>r?480:1080>r?1080:1920>r?1920:3e3>r?3e3:4320>r?4320:1960*ST(r/1960))-r,10<r){t.timeoutHandle=$d(Zr.bind(null,t,kt,Nn),r);break}Zr(t,kt,Nn);break;case 5:Zr(t,kt,Nn);break;default:throw Error(B(329))}}}return Pt(t,Fe()),t.callbackNode===n?k0.bind(null,t):null}function uh(t,e){var n=So;return t.current.memoizedState.isDehydrated&&(oi(t,e).flags|=256),t=uu(t,e),t!==2&&(e=kt,kt=n,e!==null&&ch(e)),t}function ch(t){kt===null?kt=t:kt.push.apply(kt,t)}function kT(t){for(var e=t;;){if(e.flags&16384){var n=e.updateQueue;if(n!==null&&(n=n.stores,n!==null))for(var r=0;r<n.length;r++){var i=n[r],s=i.getSnapshot;i=i.value;try{if(!an(s(),i))return!1}catch{return!1}}}if(n=e.child,e.subtreeFlags&16384&&n!==null)n.return=e,e=n;else{if(e===t)break;for(;e.sibling===null;){if(e.return===null||e.return===t)return!0;e=e.return}e.sibling.return=e.return,e=e.sibling}}return!0}function cr(t,e){for(e&=~Mf,e&=~Ou,t.suspendedLanes|=e,t.pingedLanes&=~e,t=t.expirationTimes;0<e;){var n=31-rn(e),r=1<<n;t[n]=-1,e&=~r}}function Vg(t){if(he&6)throw Error(B(327));os();var e=Hl(t,0);if(!(e&1))return Pt(t,Fe()),null;var n=uu(t,e);if(t.tag!==0&&n===2){var r=Md(t);r!==0&&(e=r,n=uh(t,r))}if(n===1)throw n=Yo,oi(t,0),cr(t,e),Pt(t,Fe()),n;if(n===6)throw Error(B(345));return t.finishedWork=t.current.alternate,t.finishedLanes=e,Zr(t,kt,Nn),Pt(t,Fe()),null}function Vf(t,e){var n=he;he|=1;try{return t(e)}finally{he=n,he===0&&(ys=Fe()+500,ju&&Fr())}}function fi(t){gr!==null&&gr.tag===0&&!(he&6)&&os();var e=he;he|=1;var n=qt.transition,r=me;try{if(qt.transition=null,me=1,t)return t()}finally{me=r,qt.transition=n,he=e,!(he&6)&&Fr()}}function Of(){Mt=Ji.current,Ie(Ji)}function oi(t,e){t.finishedWork=null,t.finishedLanes=0;var n=t.timeoutHandle;if(n!==-1&&(t.timeoutHandle=-1,nT(n)),Be!==null)for(n=Be.return;n!==null;){var r=n;switch(vf(r),r.tag){case 1:r=r.type.childContextTypes,r!=null&&Yl();break;case 3:ms(),Ie(Ct),Ie(yt),Af();break;case 5:kf(r);break;case 4:ms();break;case 13:Ie(Ae);break;case 19:Ie(Ae);break;case 10:Ef(r.type._context);break;case 22:case 23:Of()}n=n.return}if(Xe=t,Be=t=Sr(t.current,null),st=Mt=e,He=0,Yo=null,Mf=Ou=hi=0,kt=So=null,ni!==null){for(e=0;e<ni.length;e++)if(n=ni[e],r=n.interleaved,r!==null){n.interleaved=null;var i=r.next,s=n.pending;if(s!==null){var o=s.next;s.next=i,r.next=o}n.pending=r}ni=null}return t}function A0(t,e){do{var n=Be;try{if(xf(),kl.current=su,iu){for(var r=be.memoizedState;r!==null;){var i=r.queue;i!==null&&(i.pending=null),r=r.next}iu=!1}if(di=0,Ye=We=be=null,Io=!1,Ko=0,jf.current=null,n===null||n.return===null){He=1,Yo=e,Be=null;break}e:{var s=t,o=n.return,l=n,u=e;if(e=st,l.flags|=32768,u!==null&&typeof u=="object"&&typeof u.then=="function"){var d=u,p=l,m=p.tag;if(!(p.mode&1)&&(m===0||m===11||m===15)){var v=p.alternate;v?(p.updateQueue=v.updateQueue,p.memoizedState=v.memoizedState,p.lanes=v.lanes):(p.updateQueue=null,p.memoizedState=null)}var T=Tg(o);if(T!==null){T.flags&=-257,Sg(T,o,l,s,e),T.mode&1&&Ig(s,d,e),e=T,u=d;var b=e.updateQueue;if(b===null){var C=new Set;C.add(u),e.updateQueue=C}else b.add(u);break e}else{if(!(e&1)){Ig(s,d,e),Ff();break e}u=Error(B(426))}}else if(Se&&l.mode&1){var N=Tg(o);if(N!==null){!(N.flags&65536)&&(N.flags|=256),Sg(N,o,l,s,e),_f(gs(u,l));break e}}s=u=gs(u,l),He!==4&&(He=2),So===null?So=[s]:So.push(s),s=o;do{switch(s.tag){case 3:s.flags|=65536,e&=-e,s.lanes|=e;var x=c0(s,u,e);yg(s,x);break e;case 1:l=u;var I=s.type,k=s.stateNode;if(!(s.flags&128)&&(typeof I.getDerivedStateFromError=="function"||k!==null&&typeof k.componentDidCatch=="function"&&(Ir===null||!Ir.has(k)))){s.flags|=65536,e&=-e,s.lanes|=e;var D=d0(s,l,e);yg(s,D);break e}}s=s.return}while(s!==null)}R0(n)}catch(V){e=V,Be===n&&n!==null&&(Be=n=n.return);continue}break}while(!0)}function b0(){var t=ou.current;return ou.current=su,t===null?su:t}function Ff(){(He===0||He===3||He===2)&&(He=4),Xe===null||!(hi&268435455)&&!(Ou&268435455)||cr(Xe,st)}function uu(t,e){var n=he;he|=2;var r=b0();(Xe!==t||st!==e)&&(Nn=null,oi(t,e));do try{AT();break}catch(i){A0(t,i)}while(!0);if(xf(),he=n,ou.current=r,Be!==null)throw Error(B(261));return Xe=null,st=0,He}function AT(){for(;Be!==null;)C0(Be)}function bT(){for(;Be!==null&&!ZE();)C0(Be)}function C0(t){var e=N0(t.alternate,t,Mt);t.memoizedProps=t.pendingProps,e===null?R0(t):Be=e,jf.current=null}function R0(t){var e=t;do{var n=e.alternate;if(t=e.return,e.flags&32768){if(n=xT(n,e),n!==null){n.flags&=32767,Be=n;return}if(t!==null)t.flags|=32768,t.subtreeFlags=0,t.deletions=null;else{He=6,Be=null;return}}else if(n=wT(n,e,Mt),n!==null){Be=n;return}if(e=e.sibling,e!==null){Be=e;return}Be=e=t}while(e!==null);He===0&&(He=5)}function Zr(t,e,n){var r=me,i=qt.transition;try{qt.transition=null,me=1,CT(t,e,n,r)}finally{qt.transition=i,me=r}return null}function CT(t,e,n,r){do os();while(gr!==null);if(he&6)throw Error(B(327));n=t.finishedWork;var i=t.finishedLanes;if(n===null)return null;if(t.finishedWork=null,t.finishedLanes=0,n===t.current)throw Error(B(177));t.callbackNode=null,t.callbackPriority=0;var s=n.lanes|n.childLanes;if(uI(t,s),t===Xe&&(Be=Xe=null,st=0),!(n.subtreeFlags&2064)&&!(n.flags&2064)||hl||(hl=!0,D0(Wl,function(){return os(),null})),s=(n.flags&15990)!==0,n.subtreeFlags&15990||s){s=qt.transition,qt.transition=null;var o=me;me=1;var l=he;he|=4,jf.current=null,IT(t,n),T0(n,t),QI(Ud),ql=!!zd,Ud=zd=null,t.current=n,TT(n),eI(),he=l,me=o,qt.transition=s}else t.current=n;if(hl&&(hl=!1,gr=t,lu=i),s=t.pendingLanes,s===0&&(Ir=null),rI(n.stateNode),Pt(t,Fe()),e!==null)for(r=t.onRecoverableError,n=0;n<e.length;n++)i=e[n],r(i.value,{componentStack:i.stack,digest:i.digest});if(au)throw au=!1,t=ah,ah=null,t;return lu&1&&t.tag!==0&&os(),s=t.pendingLanes,s&1?t===lh?ko++:(ko=0,lh=t):ko=0,Fr(),null}function os(){if(gr!==null){var t=c_(lu),e=qt.transition,n=me;try{if(qt.transition=null,me=16>t?16:t,gr===null)var r=!1;else{if(t=gr,gr=null,lu=0,he&6)throw Error(B(331));var i=he;for(he|=4,q=t.current;q!==null;){var s=q,o=s.child;if(q.flags&16){var l=s.deletions;if(l!==null){for(var u=0;u<l.length;u++){var d=l[u];for(q=d;q!==null;){var p=q;switch(p.tag){case 0:case 11:case 15:To(8,p,s)}var m=p.child;if(m!==null)m.return=p,q=m;else for(;q!==null;){p=q;var v=p.sibling,T=p.return;if(x0(p),p===d){q=null;break}if(v!==null){v.return=T,q=v;break}q=T}}}var b=s.alternate;if(b!==null){var C=b.child;if(C!==null){b.child=null;do{var N=C.sibling;C.sibling=null,C=N}while(C!==null)}}q=s}}if(s.subtreeFlags&2064&&o!==null)o.return=s,q=o;else e:for(;q!==null;){if(s=q,s.flags&2048)switch(s.tag){case 0:case 11:case 15:To(9,s,s.return)}var x=s.sibling;if(x!==null){x.return=s.return,q=x;break e}q=s.return}}var I=t.current;for(q=I;q!==null;){o=q;var k=o.child;if(o.subtreeFlags&2064&&k!==null)k.return=o,q=k;else e:for(o=I;q!==null;){if(l=q,l.flags&2048)try{switch(l.tag){case 0:case 11:case 15:Vu(9,l)}}catch(V){Me(l,l.return,V)}if(l===o){q=null;break e}var D=l.sibling;if(D!==null){D.return=l.return,q=D;break e}q=l.return}}if(he=i,Fr(),wn&&typeof wn.onPostCommitFiberRoot=="function")try{wn.onPostCommitFiberRoot(Cu,t)}catch{}r=!0}return r}finally{me=n,qt.transition=e}}return!1}function Og(t,e,n){e=gs(n,e),e=c0(t,e,1),t=Er(t,e,1),e=xt(),t!==null&&(fa(t,1,e),Pt(t,e))}function Me(t,e,n){if(t.tag===3)Og(t,t,n);else for(;e!==null;){if(e.tag===3){Og(e,t,n);break}else if(e.tag===1){var r=e.stateNode;if(typeof e.type.getDerivedStateFromError=="function"||typeof r.componentDidCatch=="function"&&(Ir===null||!Ir.has(r))){t=gs(n,t),t=d0(e,t,1),e=Er(e,t,1),t=xt(),e!==null&&(fa(e,1,t),Pt(e,t));break}}e=e.return}}function RT(t,e,n){var r=t.pingCache;r!==null&&r.delete(e),e=xt(),t.pingedLanes|=t.suspendedLanes&n,Xe===t&&(st&n)===n&&(He===4||He===3&&(st&130023424)===st&&500>Fe()-Lf?oi(t,0):Mf|=n),Pt(t,e)}function P0(t,e){e===0&&(t.mode&1?(e=nl,nl<<=1,!(nl&130023424)&&(nl=4194304)):e=1);var n=xt();t=$n(t,e),t!==null&&(fa(t,e,n),Pt(t,n))}function PT(t){var e=t.memoizedState,n=0;e!==null&&(n=e.retryLane),P0(t,n)}function NT(t,e){var n=0;switch(t.tag){case 13:var r=t.stateNode,i=t.memoizedState;i!==null&&(n=i.retryLane);break;case 19:r=t.stateNode;break;default:throw Error(B(314))}r!==null&&r.delete(e),P0(t,n)}var N0;N0=function(t,e,n){if(t!==null)if(t.memoizedProps!==e.pendingProps||Ct.current)bt=!0;else{if(!(t.lanes&n)&&!(e.flags&128))return bt=!1,_T(t,e,n);bt=!!(t.flags&131072)}else bt=!1,Se&&e.flags&1048576&&L_(e,Zl,e.index);switch(e.lanes=0,e.tag){case 2:var r=e.type;bl(t,e),t=e.pendingProps;var i=hs(e,yt.current);ss(e,n),i=Cf(null,e,r,t,i,n);var s=Rf();return e.flags|=1,typeof i=="object"&&i!==null&&typeof i.render=="function"&&i.$$typeof===void 0?(e.tag=1,e.memoizedState=null,e.updateQueue=null,Rt(r)?(s=!0,Xl(e)):s=!1,e.memoizedState=i.state!==null&&i.state!==void 0?i.state:null,Tf(e),i.updater=Lu,e.stateNode=i,i._reactInternals=e,Yd(e,r,t,n),e=Zd(null,e,r,!0,s,n)):(e.tag=0,Se&&s&&yf(e),wt(null,e,i,n),e=e.child),e;case 16:r=e.elementType;e:{switch(bl(t,e),t=e.pendingProps,i=r._init,r=i(r._payload),e.type=r,i=e.tag=jT(r),t=en(r,t),i){case 0:e=Jd(null,e,r,t,n);break e;case 1:e=bg(null,e,r,t,n);break e;case 11:e=kg(null,e,r,t,n);break e;case 14:e=Ag(null,e,r,en(r.type,t),n);break e}throw Error(B(306,r,""))}return e;case 0:return r=e.type,i=e.pendingProps,i=e.elementType===r?i:en(r,i),Jd(t,e,r,i,n);case 1:return r=e.type,i=e.pendingProps,i=e.elementType===r?i:en(r,i),bg(t,e,r,i,n);case 3:e:{if(m0(e),t===null)throw Error(B(387));r=e.pendingProps,s=e.memoizedState,i=s.element,B_(t,e),nu(e,r,null,n);var o=e.memoizedState;if(r=o.element,s.isDehydrated)if(s={element:r,isDehydrated:!1,cache:o.cache,pendingSuspenseBoundaries:o.pendingSuspenseBoundaries,transitions:o.transitions},e.updateQueue.baseState=s,e.memoizedState=s,e.flags&256){i=gs(Error(B(423)),e),e=Cg(t,e,r,n,i);break e}else if(r!==i){i=gs(Error(B(424)),e),e=Cg(t,e,r,n,i);break e}else for(Lt=xr(e.stateNode.containerInfo.firstChild),Ot=e,Se=!0,nn=null,n=z_(e,null,r,n),e.child=n;n;)n.flags=n.flags&-3|4096,n=n.sibling;else{if(fs(),r===i){e=Wn(t,e,n);break e}wt(t,e,r,n)}e=e.child}return e;case 5:return $_(e),t===null&&Kd(e),r=e.type,i=e.pendingProps,s=t!==null?t.memoizedProps:null,o=i.children,Bd(r,i)?o=null:s!==null&&Bd(r,s)&&(e.flags|=32),p0(t,e),wt(t,e,o,n),e.child;case 6:return t===null&&Kd(e),null;case 13:return g0(t,e,n);case 4:return Sf(e,e.stateNode.containerInfo),r=e.pendingProps,t===null?e.child=ps(e,null,r,n):wt(t,e,r,n),e.child;case 11:return r=e.type,i=e.pendingProps,i=e.elementType===r?i:en(r,i),kg(t,e,r,i,n);case 7:return wt(t,e,e.pendingProps,n),e.child;case 8:return wt(t,e,e.pendingProps.children,n),e.child;case 12:return wt(t,e,e.pendingProps.children,n),e.child;case 10:e:{if(r=e.type._context,i=e.pendingProps,s=e.memoizedProps,o=i.value,_e(eu,r._currentValue),r._currentValue=o,s!==null)if(an(s.value,o)){if(s.children===i.children&&!Ct.current){e=Wn(t,e,n);break e}}else for(s=e.child,s!==null&&(s.return=e);s!==null;){var l=s.dependencies;if(l!==null){o=s.child;for(var u=l.firstContext;u!==null;){if(u.context===r){if(s.tag===1){u=Fn(-1,n&-n),u.tag=2;var d=s.updateQueue;if(d!==null){d=d.shared;var p=d.pending;p===null?u.next=u:(u.next=p.next,p.next=u),d.pending=u}}s.lanes|=n,u=s.alternate,u!==null&&(u.lanes|=n),Gd(s.return,n,e),l.lanes|=n;break}u=u.next}}else if(s.tag===10)o=s.type===e.type?null:s.child;else if(s.tag===18){if(o=s.return,o===null)throw Error(B(341));o.lanes|=n,l=o.alternate,l!==null&&(l.lanes|=n),Gd(o,n,e),o=s.sibling}else o=s.child;if(o!==null)o.return=s;else for(o=s;o!==null;){if(o===e){o=null;break}if(s=o.sibling,s!==null){s.return=o.return,o=s;break}o=o.return}s=o}wt(t,e,i.children,n),e=e.child}return e;case 9:return i=e.type,r=e.pendingProps.children,ss(e,n),i=Gt(i),r=r(i),e.flags|=1,wt(t,e,r,n),e.child;case 14:return r=e.type,i=en(r,e.pendingProps),i=en(r.type,i),Ag(t,e,r,i,n);case 15:return h0(t,e,e.type,e.pendingProps,n);case 17:return r=e.type,i=e.pendingProps,i=e.elementType===r?i:en(r,i),bl(t,e),e.tag=1,Rt(r)?(t=!0,Xl(e)):t=!1,ss(e,n),u0(e,r,i),Yd(e,r,i,n),Zd(null,e,r,!0,t,n);case 19:return y0(t,e,n);case 22:return f0(t,e,n)}throw Error(B(156,e.tag))};function D0(t,e){return o_(t,e)}function DT(t,e,n,r){this.tag=t,this.key=n,this.sibling=this.child=this.return=this.stateNode=this.type=this.elementType=null,this.index=0,this.ref=null,this.pendingProps=e,this.dependencies=this.memoizedState=this.updateQueue=this.memoizedProps=null,this.mode=r,this.subtreeFlags=this.flags=0,this.deletions=null,this.childLanes=this.lanes=0,this.alternate=null}function Ht(t,e,n,r){return new DT(t,e,n,r)}function zf(t){return t=t.prototype,!(!t||!t.isReactComponent)}function jT(t){if(typeof t=="function")return zf(t)?1:0;if(t!=null){if(t=t.$$typeof,t===sf)return 11;if(t===of)return 14}return 2}function Sr(t,e){var n=t.alternate;return n===null?(n=Ht(t.tag,e,t.key,t.mode),n.elementType=t.elementType,n.type=t.type,n.stateNode=t.stateNode,n.alternate=t,t.alternate=n):(n.pendingProps=e,n.type=t.type,n.flags=0,n.subtreeFlags=0,n.deletions=null),n.flags=t.flags&14680064,n.childLanes=t.childLanes,n.lanes=t.lanes,n.child=t.child,n.memoizedProps=t.memoizedProps,n.memoizedState=t.memoizedState,n.updateQueue=t.updateQueue,e=t.dependencies,n.dependencies=e===null?null:{lanes:e.lanes,firstContext:e.firstContext},n.sibling=t.sibling,n.index=t.index,n.ref=t.ref,n}function Pl(t,e,n,r,i,s){var o=2;if(r=t,typeof t=="function")zf(t)&&(o=1);else if(typeof t=="string")o=5;else e:switch(t){case Bi:return ai(n.children,i,s,e);case rf:o=8,i|=8;break;case wd:return t=Ht(12,n,e,i|2),t.elementType=wd,t.lanes=s,t;case xd:return t=Ht(13,n,e,i),t.elementType=xd,t.lanes=s,t;case Ed:return t=Ht(19,n,e,i),t.elementType=Ed,t.lanes=s,t;case $v:return Fu(n,i,s,e);default:if(typeof t=="object"&&t!==null)switch(t.$$typeof){case Uv:o=10;break e;case Bv:o=9;break e;case sf:o=11;break e;case of:o=14;break e;case ar:o=16,r=null;break e}throw Error(B(130,t==null?t:typeof t,""))}return e=Ht(o,n,e,i),e.elementType=t,e.type=r,e.lanes=s,e}function ai(t,e,n,r){return t=Ht(7,t,r,e),t.lanes=n,t}function Fu(t,e,n,r){return t=Ht(22,t,r,e),t.elementType=$v,t.lanes=n,t.stateNode={isHidden:!1},t}function ed(t,e,n){return t=Ht(6,t,null,e),t.lanes=n,t}function td(t,e,n){return e=Ht(4,t.children!==null?t.children:[],t.key,e),e.lanes=n,e.stateNode={containerInfo:t.containerInfo,pendingChildren:null,implementation:t.implementation},e}function MT(t,e,n,r,i){this.tag=e,this.containerInfo=t,this.finishedWork=this.pingCache=this.current=this.pendingChildren=null,this.timeoutHandle=-1,this.callbackNode=this.pendingContext=this.context=null,this.callbackPriority=0,this.eventTimes=Mc(0),this.expirationTimes=Mc(-1),this.entangledLanes=this.finishedLanes=this.mutableReadLanes=this.expiredLanes=this.pingedLanes=this.suspendedLanes=this.pendingLanes=0,this.entanglements=Mc(0),this.identifierPrefix=r,this.onRecoverableError=i,this.mutableSourceEagerHydrationData=null}function Uf(t,e,n,r,i,s,o,l,u){return t=new MT(t,e,n,l,u),e===1?(e=1,s===!0&&(e|=8)):e=0,s=Ht(3,null,null,e),t.current=s,s.stateNode=t,s.memoizedState={element:r,isDehydrated:n,cache:null,transitions:null,pendingSuspenseBoundaries:null},Tf(s),t}function LT(t,e,n){var r=3<arguments.length&&arguments[3]!==void 0?arguments[3]:null;return{$$typeof:Ui,key:r==null?null:""+r,children:t,containerInfo:e,implementation:n}}function j0(t){if(!t)return Pr;t=t._reactInternals;e:{if(xi(t)!==t||t.tag!==1)throw Error(B(170));var e=t;do{switch(e.tag){case 3:e=e.stateNode.context;break e;case 1:if(Rt(e.type)){e=e.stateNode.__reactInternalMemoizedMergedChildContext;break e}}e=e.return}while(e!==null);throw Error(B(171))}if(t.tag===1){var n=t.type;if(Rt(n))return j_(t,n,e)}return e}function M0(t,e,n,r,i,s,o,l,u){return t=Uf(n,r,!0,t,i,s,o,l,u),t.context=j0(null),n=t.current,r=xt(),i=Tr(n),s=Fn(r,i),s.callback=e??null,Er(n,s,i),t.current.lanes=i,fa(t,i,r),Pt(t,r),t}function zu(t,e,n,r){var i=e.current,s=xt(),o=Tr(i);return n=j0(n),e.context===null?e.context=n:e.pendingContext=n,e=Fn(s,o),e.payload={element:t},r=r===void 0?null:r,r!==null&&(e.callback=r),t=Er(i,e,o),t!==null&&(sn(t,i,o,s),Sl(t,i,o)),o}function cu(t){if(t=t.current,!t.child)return null;switch(t.child.tag){case 5:return t.child.stateNode;default:return t.child.stateNode}}function Fg(t,e){if(t=t.memoizedState,t!==null&&t.dehydrated!==null){var n=t.retryLane;t.retryLane=n!==0&&n<e?n:e}}function Bf(t,e){Fg(t,e),(t=t.alternate)&&Fg(t,e)}function VT(){return null}var L0=typeof reportError=="function"?reportError:function(t){console.error(t)};function $f(t){this._internalRoot=t}Uu.prototype.render=$f.prototype.render=function(t){var e=this._internalRoot;if(e===null)throw Error(B(409));zu(t,e,null,null)};Uu.prototype.unmount=$f.prototype.unmount=function(){var t=this._internalRoot;if(t!==null){this._internalRoot=null;var e=t.containerInfo;fi(function(){zu(null,t,null,null)}),e[Bn]=null}};function Uu(t){this._internalRoot=t}Uu.prototype.unstable_scheduleHydration=function(t){if(t){var e=f_();t={blockedOn:null,target:t,priority:e};for(var n=0;n<ur.length&&e!==0&&e<ur[n].priority;n++);ur.splice(n,0,t),n===0&&m_(t)}};function Wf(t){return!(!t||t.nodeType!==1&&t.nodeType!==9&&t.nodeType!==11)}function Bu(t){return!(!t||t.nodeType!==1&&t.nodeType!==9&&t.nodeType!==11&&(t.nodeType!==8||t.nodeValue!==" react-mount-point-unstable "))}function zg(){}function OT(t,e,n,r,i){if(i){if(typeof r=="function"){var s=r;r=function(){var d=cu(o);s.call(d)}}var o=M0(e,r,t,0,null,!1,!1,"",zg);return t._reactRootContainer=o,t[Bn]=o.current,Bo(t.nodeType===8?t.parentNode:t),fi(),o}for(;i=t.lastChild;)t.removeChild(i);if(typeof r=="function"){var l=r;r=function(){var d=cu(u);l.call(d)}}var u=Uf(t,0,!1,null,null,!1,!1,"",zg);return t._reactRootContainer=u,t[Bn]=u.current,Bo(t.nodeType===8?t.parentNode:t),fi(function(){zu(e,u,n,r)}),u}function $u(t,e,n,r,i){var s=n._reactRootContainer;if(s){var o=s;if(typeof i=="function"){var l=i;i=function(){var u=cu(o);l.call(u)}}zu(e,o,t,i)}else o=OT(n,e,t,i,r);return cu(o)}d_=function(t){switch(t.tag){case 3:var e=t.stateNode;if(e.current.memoizedState.isDehydrated){var n=lo(e.pendingLanes);n!==0&&(uf(e,n|1),Pt(e,Fe()),!(he&6)&&(ys=Fe()+500,Fr()))}break;case 13:fi(function(){var r=$n(t,1);if(r!==null){var i=xt();sn(r,t,1,i)}}),Bf(t,1)}};cf=function(t){if(t.tag===13){var e=$n(t,134217728);if(e!==null){var n=xt();sn(e,t,134217728,n)}Bf(t,134217728)}};h_=function(t){if(t.tag===13){var e=Tr(t),n=$n(t,e);if(n!==null){var r=xt();sn(n,t,e,r)}Bf(t,e)}};f_=function(){return me};p_=function(t,e){var n=me;try{return me=t,e()}finally{me=n}};Nd=function(t,e,n){switch(e){case"input":if(Sd(t,n),e=n.name,n.type==="radio"&&e!=null){for(n=t;n.parentNode;)n=n.parentNode;for(n=n.querySelectorAll("input[name="+JSON.stringify(""+e)+'][type="radio"]'),e=0;e<n.length;e++){var r=n[e];if(r!==t&&r.form===t.form){var i=Du(r);if(!i)throw Error(B(90));Hv(r),Sd(r,i)}}}break;case"textarea":Kv(t,n);break;case"select":e=n.value,e!=null&&ts(t,!!n.multiple,e,!1)}};e_=Vf;t_=fi;var FT={usingClientEntryPoint:!1,Events:[ma,qi,Du,Jv,Zv,Vf]},io={findFiberByHostInstance:ti,bundleType:0,version:"18.3.1",rendererPackageName:"react-dom"},zT={bundleType:io.bundleType,version:io.version,rendererPackageName:io.rendererPackageName,rendererConfig:io.rendererConfig,overrideHookState:null,overrideHookStateDeletePath:null,overrideHookStateRenamePath:null,overrideProps:null,overridePropsDeletePath:null,overridePropsRenamePath:null,setErrorHandler:null,setSuspenseHandler:null,scheduleUpdate:null,currentDispatcherRef:Qn.ReactCurrentDispatcher,findHostInstanceByFiber:function(t){return t=i_(t),t===null?null:t.stateNode},findFiberByHostInstance:io.findFiberByHostInstance||VT,findHostInstancesForRefresh:null,scheduleRefresh:null,scheduleRoot:null,setRefreshHandler:null,getCurrentFiber:null,reconcilerVersion:"18.3.1-next-f1338f8080-20240426"};if(typeof __REACT_DEVTOOLS_GLOBAL_HOOK__<"u"){var fl=__REACT_DEVTOOLS_GLOBAL_HOOK__;if(!fl.isDisabled&&fl.supportsFiber)try{Cu=fl.inject(zT),wn=fl}catch{}}Ut.__SECRET_INTERNALS_DO_NOT_USE_OR_YOU_WILL_BE_FIRED=FT;Ut.createPortal=function(t,e){var n=2<arguments.length&&arguments[2]!==void 0?arguments[2]:null;if(!Wf(e))throw Error(B(200));return LT(t,e,null,n)};Ut.createRoot=function(t,e){if(!Wf(t))throw Error(B(299));var n=!1,r="",i=L0;return e!=null&&(e.unstable_strictMode===!0&&(n=!0),e.identifierPrefix!==void 0&&(r=e.identifierPrefix),e.onRecoverableError!==void 0&&(i=e.onRecoverableError)),e=Uf(t,1,!1,null,null,n,!1,r,i),t[Bn]=e.current,Bo(t.nodeType===8?t.parentNode:t),new $f(e)};Ut.findDOMNode=function(t){if(t==null)return null;if(t.nodeType===1)return t;var e=t._reactInternals;if(e===void 0)throw typeof t.render=="function"?Error(B(188)):(t=Object.keys(t).join(","),Error(B(268,t)));return t=i_(e),t=t===null?null:t.stateNode,t};Ut.flushSync=function(t){return fi(t)};Ut.hydrate=function(t,e,n){if(!Bu(e))throw Error(B(200));return $u(null,t,e,!0,n)};Ut.hydrateRoot=function(t,e,n){if(!Wf(t))throw Error(B(405));var r=n!=null&&n.hydratedSources||null,i=!1,s="",o=L0;if(n!=null&&(n.unstable_strictMode===!0&&(i=!0),n.identifierPrefix!==void 0&&(s=n.identifierPrefix),n.onRecoverableError!==void 0&&(o=n.onRecoverableError)),e=M0(e,null,t,1,n??null,i,!1,s,o),t[Bn]=e.current,Bo(t),r)for(t=0;t<r.length;t++)n=r[t],i=n._getVersion,i=i(n._source),e.mutableSourceEagerHydrationData==null?e.mutableSourceEagerHydrationData=[n,i]:e.mutableSourceEagerHydrationData.push(n,i);return new Uu(e)};Ut.render=function(t,e,n){if(!Bu(e))throw Error(B(200));return $u(null,t,e,!1,n)};Ut.unmountComponentAtNode=function(t){if(!Bu(t))throw Error(B(40));return t._reactRootContainer?(fi(function(){$u(null,null,t,!1,function(){t._reactRootContainer=null,t[Bn]=null})}),!0):!1};Ut.unstable_batchedUpdates=Vf;Ut.unstable_renderSubtreeIntoContainer=function(t,e,n,r){if(!Bu(n))throw Error(B(200));if(t==null||t._reactInternals===void 0)throw Error(B(38));return $u(t,e,n,!1,r)};Ut.version="18.3.1-next-f1338f8080-20240426";function V0(){if(!(typeof __REACT_DEVTOOLS_GLOBAL_HOOK__>"u"||typeof __REACT_DEVTOOLS_GLOBAL_HOOK__.checkDCE!="function"))try{__REACT_DEVTOOLS_GLOBAL_HOOK__.checkDCE(V0)}catch(t){console.error(t)}}V0(),Vv.exports=Ut;var UT=Vv.exports,Ug=UT;vd.createRoot=Ug.createRoot,vd.hydrateRoot=Ug.hydrateRoot;var Bg={};/**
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
 */const O0=function(t){const e=[];let n=0;for(let r=0;r<t.length;r++){let i=t.charCodeAt(r);i<128?e[n++]=i:i<2048?(e[n++]=i>>6|192,e[n++]=i&63|128):(i&64512)===55296&&r+1<t.length&&(t.charCodeAt(r+1)&64512)===56320?(i=65536+((i&1023)<<10)+(t.charCodeAt(++r)&1023),e[n++]=i>>18|240,e[n++]=i>>12&63|128,e[n++]=i>>6&63|128,e[n++]=i&63|128):(e[n++]=i>>12|224,e[n++]=i>>6&63|128,e[n++]=i&63|128)}return e},BT=function(t){const e=[];let n=0,r=0;for(;n<t.length;){const i=t[n++];if(i<128)e[r++]=String.fromCharCode(i);else if(i>191&&i<224){const s=t[n++];e[r++]=String.fromCharCode((i&31)<<6|s&63)}else if(i>239&&i<365){const s=t[n++],o=t[n++],l=t[n++],u=((i&7)<<18|(s&63)<<12|(o&63)<<6|l&63)-65536;e[r++]=String.fromCharCode(55296+(u>>10)),e[r++]=String.fromCharCode(56320+(u&1023))}else{const s=t[n++],o=t[n++];e[r++]=String.fromCharCode((i&15)<<12|(s&63)<<6|o&63)}}return e.join("")},F0={byteToCharMap_:null,charToByteMap_:null,byteToCharMapWebSafe_:null,charToByteMapWebSafe_:null,ENCODED_VALS_BASE:"ABCDEFGHIJKLMNOPQRSTUVWXYZabcdefghijklmnopqrstuvwxyz0123456789",get ENCODED_VALS(){return this.ENCODED_VALS_BASE+"+/="},get ENCODED_VALS_WEBSAFE(){return this.ENCODED_VALS_BASE+"-_."},HAS_NATIVE_SUPPORT:typeof atob=="function",encodeByteArray(t,e){if(!Array.isArray(t))throw Error("encodeByteArray takes an array as a parameter");this.init_();const n=e?this.byteToCharMapWebSafe_:this.byteToCharMap_,r=[];for(let i=0;i<t.length;i+=3){const s=t[i],o=i+1<t.length,l=o?t[i+1]:0,u=i+2<t.length,d=u?t[i+2]:0,p=s>>2,m=(s&3)<<4|l>>4;let v=(l&15)<<2|d>>6,T=d&63;u||(T=64,o||(v=64)),r.push(n[p],n[m],n[v],n[T])}return r.join("")},encodeString(t,e){return this.HAS_NATIVE_SUPPORT&&!e?btoa(t):this.encodeByteArray(O0(t),e)},decodeString(t,e){return this.HAS_NATIVE_SUPPORT&&!e?atob(t):BT(this.decodeStringToByteArray(t,e))},decodeStringToByteArray(t,e){this.init_();const n=e?this.charToByteMapWebSafe_:this.charToByteMap_,r=[];for(let i=0;i<t.length;){const s=n[t.charAt(i++)],l=i<t.length?n[t.charAt(i)]:0;++i;const d=i<t.length?n[t.charAt(i)]:64;++i;const m=i<t.length?n[t.charAt(i)]:64;if(++i,s==null||l==null||d==null||m==null)throw new $T;const v=s<<2|l>>4;if(r.push(v),d!==64){const T=l<<4&240|d>>2;if(r.push(T),m!==64){const b=d<<6&192|m;r.push(b)}}}return r},init_(){if(!this.byteToCharMap_){this.byteToCharMap_={},this.charToByteMap_={},this.byteToCharMapWebSafe_={},this.charToByteMapWebSafe_={};for(let t=0;t<this.ENCODED_VALS.length;t++)this.byteToCharMap_[t]=this.ENCODED_VALS.charAt(t),this.charToByteMap_[this.byteToCharMap_[t]]=t,this.byteToCharMapWebSafe_[t]=this.ENCODED_VALS_WEBSAFE.charAt(t),this.charToByteMapWebSafe_[this.byteToCharMapWebSafe_[t]]=t,t>=this.ENCODED_VALS_BASE.length&&(this.charToByteMap_[this.ENCODED_VALS_WEBSAFE.charAt(t)]=t,this.charToByteMapWebSafe_[this.ENCODED_VALS.charAt(t)]=t)}}};class $T extends Error{constructor(){super(...arguments),this.name="DecodeBase64StringError"}}const WT=function(t){const e=O0(t);return F0.encodeByteArray(e,!0)},du=function(t){return WT(t).replace(/\./g,"")},z0=function(t){try{return F0.decodeString(t,!0)}catch(e){console.error("base64Decode failed: ",e)}return null};/**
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
 */function HT(){if(typeof self<"u")return self;if(typeof window<"u")return window;if(typeof global<"u")return global;throw new Error("Unable to locate global object.")}/**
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
 */const qT=()=>HT().__FIREBASE_DEFAULTS__,KT=()=>{if(typeof process>"u"||typeof Bg>"u")return;const t=Bg.__FIREBASE_DEFAULTS__;if(t)return JSON.parse(t)},GT=()=>{if(typeof document>"u")return;let t;try{t=document.cookie.match(/__FIREBASE_DEFAULTS__=([^;]+)/)}catch{return}const e=t&&z0(t[1]);return e&&JSON.parse(e)},Wu=()=>{try{return qT()||KT()||GT()}catch(t){console.info(`Unable to get __FIREBASE_DEFAULTS__ due to: ${t}`);return}},U0=t=>{var e,n;return(n=(e=Wu())===null||e===void 0?void 0:e.emulatorHosts)===null||n===void 0?void 0:n[t]},QT=t=>{const e=U0(t);if(!e)return;const n=e.lastIndexOf(":");if(n<=0||n+1===e.length)throw new Error(`Invalid host ${e} with no separate hostname and port!`);const r=parseInt(e.substring(n+1),10);return e[0]==="["?[e.substring(1,n-1),r]:[e.substring(0,n),r]},B0=()=>{var t;return(t=Wu())===null||t===void 0?void 0:t.config},$0=t=>{var e;return(e=Wu())===null||e===void 0?void 0:e[`_${t}`]};/**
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
 */class YT{constructor(){this.reject=()=>{},this.resolve=()=>{},this.promise=new Promise((e,n)=>{this.resolve=e,this.reject=n})}wrapCallback(e){return(n,r)=>{n?this.reject(n):this.resolve(r),typeof e=="function"&&(this.promise.catch(()=>{}),e.length===1?e(n):e(n,r))}}}/**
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
 */function XT(t,e){if(t.uid)throw new Error('The "uid" field is no longer supported by mockUserToken. Please use "sub" instead for Firebase Auth User ID.');const n={alg:"none",type:"JWT"},r=e||"demo-project",i=t.iat||0,s=t.sub||t.user_id;if(!s)throw new Error("mockUserToken must contain 'sub' or 'user_id' field!");const o=Object.assign({iss:`https://securetoken.google.com/${r}`,aud:r,iat:i,exp:i+3600,auth_time:i,sub:s,user_id:s,firebase:{sign_in_provider:"custom",identities:{}}},t);return[du(JSON.stringify(n)),du(JSON.stringify(o)),""].join(".")}/**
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
 */function vt(){return typeof navigator<"u"&&typeof navigator.userAgent=="string"?navigator.userAgent:""}function JT(){return typeof window<"u"&&!!(window.cordova||window.phonegap||window.PhoneGap)&&/ios|iphone|ipod|ipad|android|blackberry|iemobile/i.test(vt())}function ZT(){var t;const e=(t=Wu())===null||t===void 0?void 0:t.forceEnvironment;if(e==="node")return!0;if(e==="browser")return!1;try{return Object.prototype.toString.call(global.process)==="[object process]"}catch{return!1}}function eS(){return typeof navigator<"u"&&navigator.userAgent==="Cloudflare-Workers"}function Hf(){const t=typeof chrome=="object"?chrome.runtime:typeof browser=="object"?browser.runtime:void 0;return typeof t=="object"&&t.id!==void 0}function tS(){return typeof navigator=="object"&&navigator.product==="ReactNative"}function nS(){const t=vt();return t.indexOf("MSIE ")>=0||t.indexOf("Trident/")>=0}function rS(){return!ZT()&&!!navigator.userAgent&&navigator.userAgent.includes("Safari")&&!navigator.userAgent.includes("Chrome")}function qf(){try{return typeof indexedDB=="object"}catch{return!1}}function Kf(){return new Promise((t,e)=>{try{let n=!0;const r="validate-browser-context-for-indexeddb-analytics-module",i=self.indexedDB.open(r);i.onsuccess=()=>{i.result.close(),n||self.indexedDB.deleteDatabase(r),t(!0)},i.onupgradeneeded=()=>{n=!1},i.onerror=()=>{var s;e(((s=i.error)===null||s===void 0?void 0:s.message)||"")}}catch(n){e(n)}})}function W0(){return!(typeof navigator>"u"||!navigator.cookieEnabled)}/**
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
 */const iS="FirebaseError";class hn extends Error{constructor(e,n,r){super(n),this.code=e,this.customData=r,this.name=iS,Object.setPrototypeOf(this,hn.prototype),Error.captureStackTrace&&Error.captureStackTrace(this,Ei.prototype.create)}}class Ei{constructor(e,n,r){this.service=e,this.serviceName=n,this.errors=r}create(e,...n){const r=n[0]||{},i=`${this.service}/${e}`,s=this.errors[e],o=s?sS(s,r):"Error",l=`${this.serviceName}: ${o} (${i}).`;return new hn(i,l,r)}}function sS(t,e){return t.replace(oS,(n,r)=>{const i=e[r];return i!=null?String(i):`<${r}?>`})}const oS=/\{\$([^}]+)}/g;function aS(t){for(const e in t)if(Object.prototype.hasOwnProperty.call(t,e))return!1;return!0}function Xo(t,e){if(t===e)return!0;const n=Object.keys(t),r=Object.keys(e);for(const i of n){if(!r.includes(i))return!1;const s=t[i],o=e[i];if($g(s)&&$g(o)){if(!Xo(s,o))return!1}else if(s!==o)return!1}for(const i of r)if(!n.includes(i))return!1;return!0}function $g(t){return t!==null&&typeof t=="object"}/**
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
 */function ya(t){const e=[];for(const[n,r]of Object.entries(t))Array.isArray(r)?r.forEach(i=>{e.push(encodeURIComponent(n)+"="+encodeURIComponent(i))}):e.push(encodeURIComponent(n)+"="+encodeURIComponent(r));return e.length?"&"+e.join("&"):""}function co(t){const e={};return t.replace(/^\?/,"").split("&").forEach(r=>{if(r){const[i,s]=r.split("=");e[decodeURIComponent(i)]=decodeURIComponent(s)}}),e}function ho(t){const e=t.indexOf("?");if(!e)return"";const n=t.indexOf("#",e);return t.substring(e,n>0?n:void 0)}function lS(t,e){const n=new uS(t,e);return n.subscribe.bind(n)}class uS{constructor(e,n){this.observers=[],this.unsubscribes=[],this.observerCount=0,this.task=Promise.resolve(),this.finalized=!1,this.onNoObservers=n,this.task.then(()=>{e(this)}).catch(r=>{this.error(r)})}next(e){this.forEachObserver(n=>{n.next(e)})}error(e){this.forEachObserver(n=>{n.error(e)}),this.close(e)}complete(){this.forEachObserver(e=>{e.complete()}),this.close()}subscribe(e,n,r){let i;if(e===void 0&&n===void 0&&r===void 0)throw new Error("Missing Observer.");cS(e,["next","error","complete"])?i=e:i={next:e,error:n,complete:r},i.next===void 0&&(i.next=nd),i.error===void 0&&(i.error=nd),i.complete===void 0&&(i.complete=nd);const s=this.unsubscribeOne.bind(this,this.observers.length);return this.finalized&&this.task.then(()=>{try{this.finalError?i.error(this.finalError):i.complete()}catch{}}),this.observers.push(i),s}unsubscribeOne(e){this.observers===void 0||this.observers[e]===void 0||(delete this.observers[e],this.observerCount-=1,this.observerCount===0&&this.onNoObservers!==void 0&&this.onNoObservers(this))}forEachObserver(e){if(!this.finalized)for(let n=0;n<this.observers.length;n++)this.sendOne(n,e)}sendOne(e,n){this.task.then(()=>{if(this.observers!==void 0&&this.observers[e]!==void 0)try{n(this.observers[e])}catch(r){typeof console<"u"&&console.error&&console.error(r)}})}close(e){this.finalized||(this.finalized=!0,e!==void 0&&(this.finalError=e),this.task.then(()=>{this.observers=void 0,this.onNoObservers=void 0}))}}function cS(t,e){if(typeof t!="object"||t===null)return!1;for(const n of e)if(n in t&&typeof t[n]=="function")return!0;return!1}function nd(){}/**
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
 */const dS=1e3,hS=2,fS=4*60*60*1e3,pS=.5;function Wg(t,e=dS,n=hS){const r=e*Math.pow(n,t),i=Math.round(pS*r*(Math.random()-.5)*2);return Math.min(fS,r+i)}/**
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
 */function Re(t){return t&&t._delegate?t._delegate:t}class ln{constructor(e,n,r){this.name=e,this.instanceFactory=n,this.type=r,this.multipleInstances=!1,this.serviceProps={},this.instantiationMode="LAZY",this.onInstanceCreated=null}setInstantiationMode(e){return this.instantiationMode=e,this}setMultipleInstances(e){return this.multipleInstances=e,this}setServiceProps(e){return this.serviceProps=e,this}setInstanceCreatedCallback(e){return this.onInstanceCreated=e,this}}/**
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
 */const ei="[DEFAULT]";/**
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
 */class mS{constructor(e,n){this.name=e,this.container=n,this.component=null,this.instances=new Map,this.instancesDeferred=new Map,this.instancesOptions=new Map,this.onInitCallbacks=new Map}get(e){const n=this.normalizeInstanceIdentifier(e);if(!this.instancesDeferred.has(n)){const r=new YT;if(this.instancesDeferred.set(n,r),this.isInitialized(n)||this.shouldAutoInitialize())try{const i=this.getOrInitializeService({instanceIdentifier:n});i&&r.resolve(i)}catch{}}return this.instancesDeferred.get(n).promise}getImmediate(e){var n;const r=this.normalizeInstanceIdentifier(e==null?void 0:e.identifier),i=(n=e==null?void 0:e.optional)!==null&&n!==void 0?n:!1;if(this.isInitialized(r)||this.shouldAutoInitialize())try{return this.getOrInitializeService({instanceIdentifier:r})}catch(s){if(i)return null;throw s}else{if(i)return null;throw Error(`Service ${this.name} is not available`)}}getComponent(){return this.component}setComponent(e){if(e.name!==this.name)throw Error(`Mismatching Component ${e.name} for Provider ${this.name}.`);if(this.component)throw Error(`Component for ${this.name} has already been provided`);if(this.component=e,!!this.shouldAutoInitialize()){if(yS(e))try{this.getOrInitializeService({instanceIdentifier:ei})}catch{}for(const[n,r]of this.instancesDeferred.entries()){const i=this.normalizeInstanceIdentifier(n);try{const s=this.getOrInitializeService({instanceIdentifier:i});r.resolve(s)}catch{}}}}clearInstance(e=ei){this.instancesDeferred.delete(e),this.instancesOptions.delete(e),this.instances.delete(e)}async delete(){const e=Array.from(this.instances.values());await Promise.all([...e.filter(n=>"INTERNAL"in n).map(n=>n.INTERNAL.delete()),...e.filter(n=>"_delete"in n).map(n=>n._delete())])}isComponentSet(){return this.component!=null}isInitialized(e=ei){return this.instances.has(e)}getOptions(e=ei){return this.instancesOptions.get(e)||{}}initialize(e={}){const{options:n={}}=e,r=this.normalizeInstanceIdentifier(e.instanceIdentifier);if(this.isInitialized(r))throw Error(`${this.name}(${r}) has already been initialized`);if(!this.isComponentSet())throw Error(`Component ${this.name} has not been registered yet`);const i=this.getOrInitializeService({instanceIdentifier:r,options:n});for(const[s,o]of this.instancesDeferred.entries()){const l=this.normalizeInstanceIdentifier(s);r===l&&o.resolve(i)}return i}onInit(e,n){var r;const i=this.normalizeInstanceIdentifier(n),s=(r=this.onInitCallbacks.get(i))!==null&&r!==void 0?r:new Set;s.add(e),this.onInitCallbacks.set(i,s);const o=this.instances.get(i);return o&&e(o,i),()=>{s.delete(e)}}invokeOnInitCallbacks(e,n){const r=this.onInitCallbacks.get(n);if(r)for(const i of r)try{i(e,n)}catch{}}getOrInitializeService({instanceIdentifier:e,options:n={}}){let r=this.instances.get(e);if(!r&&this.component&&(r=this.component.instanceFactory(this.container,{instanceIdentifier:gS(e),options:n}),this.instances.set(e,r),this.instancesOptions.set(e,n),this.invokeOnInitCallbacks(r,e),this.component.onInstanceCreated))try{this.component.onInstanceCreated(this.container,e,r)}catch{}return r||null}normalizeInstanceIdentifier(e=ei){return this.component?this.component.multipleInstances?e:ei:e}shouldAutoInitialize(){return!!this.component&&this.component.instantiationMode!=="EXPLICIT"}}function gS(t){return t===ei?void 0:t}function yS(t){return t.instantiationMode==="EAGER"}/**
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
 */class vS{constructor(e){this.name=e,this.providers=new Map}addComponent(e){const n=this.getProvider(e.name);if(n.isComponentSet())throw new Error(`Component ${e.name} has already been registered with ${this.name}`);n.setComponent(e)}addOrOverwriteComponent(e){this.getProvider(e.name).isComponentSet()&&this.providers.delete(e.name),this.addComponent(e)}getProvider(e){if(this.providers.has(e))return this.providers.get(e);const n=new mS(e,this);return this.providers.set(e,n),n}getProviders(){return Array.from(this.providers.values())}}/**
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
 */var le;(function(t){t[t.DEBUG=0]="DEBUG",t[t.VERBOSE=1]="VERBOSE",t[t.INFO=2]="INFO",t[t.WARN=3]="WARN",t[t.ERROR=4]="ERROR",t[t.SILENT=5]="SILENT"})(le||(le={}));const _S={debug:le.DEBUG,verbose:le.VERBOSE,info:le.INFO,warn:le.WARN,error:le.ERROR,silent:le.SILENT},wS=le.INFO,xS={[le.DEBUG]:"log",[le.VERBOSE]:"log",[le.INFO]:"info",[le.WARN]:"warn",[le.ERROR]:"error"},ES=(t,e,...n)=>{if(e<t.logLevel)return;const r=new Date().toISOString(),i=xS[e];if(i)console[i](`[${r}]  ${t.name}:`,...n);else throw new Error(`Attempted to log a message with an invalid logType (value: ${e})`)};class Hu{constructor(e){this.name=e,this._logLevel=wS,this._logHandler=ES,this._userLogHandler=null}get logLevel(){return this._logLevel}set logLevel(e){if(!(e in le))throw new TypeError(`Invalid value "${e}" assigned to \`logLevel\``);this._logLevel=e}setLogLevel(e){this._logLevel=typeof e=="string"?_S[e]:e}get logHandler(){return this._logHandler}set logHandler(e){if(typeof e!="function")throw new TypeError("Value assigned to `logHandler` must be a function");this._logHandler=e}get userLogHandler(){return this._userLogHandler}set userLogHandler(e){this._userLogHandler=e}debug(...e){this._userLogHandler&&this._userLogHandler(this,le.DEBUG,...e),this._logHandler(this,le.DEBUG,...e)}log(...e){this._userLogHandler&&this._userLogHandler(this,le.VERBOSE,...e),this._logHandler(this,le.VERBOSE,...e)}info(...e){this._userLogHandler&&this._userLogHandler(this,le.INFO,...e),this._logHandler(this,le.INFO,...e)}warn(...e){this._userLogHandler&&this._userLogHandler(this,le.WARN,...e),this._logHandler(this,le.WARN,...e)}error(...e){this._userLogHandler&&this._userLogHandler(this,le.ERROR,...e),this._logHandler(this,le.ERROR,...e)}}const IS=(t,e)=>e.some(n=>t instanceof n);let Hg,qg;function TS(){return Hg||(Hg=[IDBDatabase,IDBObjectStore,IDBIndex,IDBCursor,IDBTransaction])}function SS(){return qg||(qg=[IDBCursor.prototype.advance,IDBCursor.prototype.continue,IDBCursor.prototype.continuePrimaryKey])}const H0=new WeakMap,dh=new WeakMap,q0=new WeakMap,rd=new WeakMap,Gf=new WeakMap;function kS(t){const e=new Promise((n,r)=>{const i=()=>{t.removeEventListener("success",s),t.removeEventListener("error",o)},s=()=>{n(kr(t.result)),i()},o=()=>{r(t.error),i()};t.addEventListener("success",s),t.addEventListener("error",o)});return e.then(n=>{n instanceof IDBCursor&&H0.set(n,t)}).catch(()=>{}),Gf.set(e,t),e}function AS(t){if(dh.has(t))return;const e=new Promise((n,r)=>{const i=()=>{t.removeEventListener("complete",s),t.removeEventListener("error",o),t.removeEventListener("abort",o)},s=()=>{n(),i()},o=()=>{r(t.error||new DOMException("AbortError","AbortError")),i()};t.addEventListener("complete",s),t.addEventListener("error",o),t.addEventListener("abort",o)});dh.set(t,e)}let hh={get(t,e,n){if(t instanceof IDBTransaction){if(e==="done")return dh.get(t);if(e==="objectStoreNames")return t.objectStoreNames||q0.get(t);if(e==="store")return n.objectStoreNames[1]?void 0:n.objectStore(n.objectStoreNames[0])}return kr(t[e])},set(t,e,n){return t[e]=n,!0},has(t,e){return t instanceof IDBTransaction&&(e==="done"||e==="store")?!0:e in t}};function bS(t){hh=t(hh)}function CS(t){return t===IDBDatabase.prototype.transaction&&!("objectStoreNames"in IDBTransaction.prototype)?function(e,...n){const r=t.call(id(this),e,...n);return q0.set(r,e.sort?e.sort():[e]),kr(r)}:SS().includes(t)?function(...e){return t.apply(id(this),e),kr(H0.get(this))}:function(...e){return kr(t.apply(id(this),e))}}function RS(t){return typeof t=="function"?CS(t):(t instanceof IDBTransaction&&AS(t),IS(t,TS())?new Proxy(t,hh):t)}function kr(t){if(t instanceof IDBRequest)return kS(t);if(rd.has(t))return rd.get(t);const e=RS(t);return e!==t&&(rd.set(t,e),Gf.set(e,t)),e}const id=t=>Gf.get(t);function K0(t,e,{blocked:n,upgrade:r,blocking:i,terminated:s}={}){const o=indexedDB.open(t,e),l=kr(o);return r&&o.addEventListener("upgradeneeded",u=>{r(kr(o.result),u.oldVersion,u.newVersion,kr(o.transaction),u)}),n&&o.addEventListener("blocked",u=>n(u.oldVersion,u.newVersion,u)),l.then(u=>{s&&u.addEventListener("close",()=>s()),i&&u.addEventListener("versionchange",d=>i(d.oldVersion,d.newVersion,d))}).catch(()=>{}),l}const PS=["get","getKey","getAll","getAllKeys","count"],NS=["put","add","delete","clear"],sd=new Map;function Kg(t,e){if(!(t instanceof IDBDatabase&&!(e in t)&&typeof e=="string"))return;if(sd.get(e))return sd.get(e);const n=e.replace(/FromIndex$/,""),r=e!==n,i=NS.includes(n);if(!(n in(r?IDBIndex:IDBObjectStore).prototype)||!(i||PS.includes(n)))return;const s=async function(o,...l){const u=this.transaction(o,i?"readwrite":"readonly");let d=u.store;return r&&(d=d.index(l.shift())),(await Promise.all([d[n](...l),i&&u.done]))[0]};return sd.set(e,s),s}bS(t=>({...t,get:(e,n,r)=>Kg(e,n)||t.get(e,n,r),has:(e,n)=>!!Kg(e,n)||t.has(e,n)}));/**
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
 */class DS{constructor(e){this.container=e}getPlatformInfoString(){return this.container.getProviders().map(n=>{if(jS(n)){const r=n.getImmediate();return`${r.library}/${r.version}`}else return null}).filter(n=>n).join(" ")}}function jS(t){const e=t.getComponent();return(e==null?void 0:e.type)==="VERSION"}const fh="@firebase/app",Gg="0.10.13";/**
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
 */const Hn=new Hu("@firebase/app"),MS="@firebase/app-compat",LS="@firebase/analytics-compat",VS="@firebase/analytics",OS="@firebase/app-check-compat",FS="@firebase/app-check",zS="@firebase/auth",US="@firebase/auth-compat",BS="@firebase/database",$S="@firebase/data-connect",WS="@firebase/database-compat",HS="@firebase/functions",qS="@firebase/functions-compat",KS="@firebase/installations",GS="@firebase/installations-compat",QS="@firebase/messaging",YS="@firebase/messaging-compat",XS="@firebase/performance",JS="@firebase/performance-compat",ZS="@firebase/remote-config",e2="@firebase/remote-config-compat",t2="@firebase/storage",n2="@firebase/storage-compat",r2="@firebase/firestore",i2="@firebase/vertexai-preview",s2="@firebase/firestore-compat",o2="firebase",a2="10.14.1";/**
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
 */const ph="[DEFAULT]",l2={[fh]:"fire-core",[MS]:"fire-core-compat",[VS]:"fire-analytics",[LS]:"fire-analytics-compat",[FS]:"fire-app-check",[OS]:"fire-app-check-compat",[zS]:"fire-auth",[US]:"fire-auth-compat",[BS]:"fire-rtdb",[$S]:"fire-data-connect",[WS]:"fire-rtdb-compat",[HS]:"fire-fn",[qS]:"fire-fn-compat",[KS]:"fire-iid",[GS]:"fire-iid-compat",[QS]:"fire-fcm",[YS]:"fire-fcm-compat",[XS]:"fire-perf",[JS]:"fire-perf-compat",[ZS]:"fire-rc",[e2]:"fire-rc-compat",[t2]:"fire-gcs",[n2]:"fire-gcs-compat",[r2]:"fire-fst",[s2]:"fire-fst-compat",[i2]:"fire-vertex","fire-js":"fire-js",[o2]:"fire-js-all"};/**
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
 */const Jo=new Map,u2=new Map,mh=new Map;function Qg(t,e){try{t.container.addComponent(e)}catch(n){Hn.debug(`Component ${e.name} failed to register with FirebaseApp ${t.name}`,n)}}function kn(t){const e=t.name;if(mh.has(e))return Hn.debug(`There were multiple attempts to register component ${e}.`),!1;mh.set(e,t);for(const n of Jo.values())Qg(n,t);for(const n of u2.values())Qg(n,t);return!0}function Ii(t,e){const n=t.container.getProvider("heartbeat").getImmediate({optional:!0});return n&&n.triggerHeartbeat(),t.container.getProvider(e)}function _n(t){return t.settings!==void 0}/**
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
 */const c2={"no-app":"No Firebase App '{$appName}' has been created - call initializeApp() first","bad-app-name":"Illegal App name: '{$appName}'","duplicate-app":"Firebase App named '{$appName}' already exists with different options or config","app-deleted":"Firebase App named '{$appName}' already deleted","server-app-deleted":"Firebase Server App has been deleted","no-options":"Need to provide options, when not being deployed to hosting via source.","invalid-app-argument":"firebase.{$appName}() takes either no argument or a Firebase App instance.","invalid-log-argument":"First argument to `onLog` must be null or a function.","idb-open":"Error thrown when opening IndexedDB. Original error: {$originalErrorMessage}.","idb-get":"Error thrown when reading from IndexedDB. Original error: {$originalErrorMessage}.","idb-set":"Error thrown when writing to IndexedDB. Original error: {$originalErrorMessage}.","idb-delete":"Error thrown when deleting from IndexedDB. Original error: {$originalErrorMessage}.","finalization-registry-not-supported":"FirebaseServerApp deleteOnDeref field defined but the JS runtime does not support FinalizationRegistry.","invalid-server-app-environment":"FirebaseServerApp is not for use in browser environments."},Ar=new Ei("app","Firebase",c2);/**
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
 */class d2{constructor(e,n,r){this._isDeleted=!1,this._options=Object.assign({},e),this._config=Object.assign({},n),this._name=n.name,this._automaticDataCollectionEnabled=n.automaticDataCollectionEnabled,this._container=r,this.container.addComponent(new ln("app",()=>this,"PUBLIC"))}get automaticDataCollectionEnabled(){return this.checkDestroyed(),this._automaticDataCollectionEnabled}set automaticDataCollectionEnabled(e){this.checkDestroyed(),this._automaticDataCollectionEnabled=e}get name(){return this.checkDestroyed(),this._name}get options(){return this.checkDestroyed(),this._options}get config(){return this.checkDestroyed(),this._config}get container(){return this._container}get isDeleted(){return this._isDeleted}set isDeleted(e){this._isDeleted=e}checkDestroyed(){if(this.isDeleted)throw Ar.create("app-deleted",{appName:this._name})}}/**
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
 */const bs=a2;function G0(t,e={}){let n=t;typeof e!="object"&&(e={name:e});const r=Object.assign({name:ph,automaticDataCollectionEnabled:!1},e),i=r.name;if(typeof i!="string"||!i)throw Ar.create("bad-app-name",{appName:String(i)});if(n||(n=B0()),!n)throw Ar.create("no-options");const s=Jo.get(i);if(s){if(Xo(n,s.options)&&Xo(r,s.config))return s;throw Ar.create("duplicate-app",{appName:i})}const o=new vS(i);for(const u of mh.values())o.addComponent(u);const l=new d2(n,r,o);return Jo.set(i,l),l}function Qf(t=ph){const e=Jo.get(t);if(!e&&t===ph&&B0())return G0();if(!e)throw Ar.create("no-app",{appName:t});return e}function Yg(){return Array.from(Jo.values())}function Kt(t,e,n){var r;let i=(r=l2[t])!==null&&r!==void 0?r:t;n&&(i+=`-${n}`);const s=i.match(/\s|\//),o=e.match(/\s|\//);if(s||o){const l=[`Unable to register library "${i}" with version "${e}":`];s&&l.push(`library name "${i}" contains illegal characters (whitespace or "/")`),s&&o&&l.push("and"),o&&l.push(`version name "${e}" contains illegal characters (whitespace or "/")`),Hn.warn(l.join(" "));return}kn(new ln(`${i}-version`,()=>({library:i,version:e}),"VERSION"))}/**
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
 */const h2="firebase-heartbeat-database",f2=1,Zo="firebase-heartbeat-store";let od=null;function Q0(){return od||(od=K0(h2,f2,{upgrade:(t,e)=>{switch(e){case 0:try{t.createObjectStore(Zo)}catch(n){console.warn(n)}}}}).catch(t=>{throw Ar.create("idb-open",{originalErrorMessage:t.message})})),od}async function p2(t){try{const n=(await Q0()).transaction(Zo),r=await n.objectStore(Zo).get(Y0(t));return await n.done,r}catch(e){if(e instanceof hn)Hn.warn(e.message);else{const n=Ar.create("idb-get",{originalErrorMessage:e==null?void 0:e.message});Hn.warn(n.message)}}}async function Xg(t,e){try{const r=(await Q0()).transaction(Zo,"readwrite");await r.objectStore(Zo).put(e,Y0(t)),await r.done}catch(n){if(n instanceof hn)Hn.warn(n.message);else{const r=Ar.create("idb-set",{originalErrorMessage:n==null?void 0:n.message});Hn.warn(r.message)}}}function Y0(t){return`${t.name}!${t.options.appId}`}/**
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
 */const m2=1024,g2=30*24*60*60*1e3;class y2{constructor(e){this.container=e,this._heartbeatsCache=null;const n=this.container.getProvider("app").getImmediate();this._storage=new _2(n),this._heartbeatsCachePromise=this._storage.read().then(r=>(this._heartbeatsCache=r,r))}async triggerHeartbeat(){var e,n;try{const i=this.container.getProvider("platform-logger").getImmediate().getPlatformInfoString(),s=Jg();return((e=this._heartbeatsCache)===null||e===void 0?void 0:e.heartbeats)==null&&(this._heartbeatsCache=await this._heartbeatsCachePromise,((n=this._heartbeatsCache)===null||n===void 0?void 0:n.heartbeats)==null)||this._heartbeatsCache.lastSentHeartbeatDate===s||this._heartbeatsCache.heartbeats.some(o=>o.date===s)?void 0:(this._heartbeatsCache.heartbeats.push({date:s,agent:i}),this._heartbeatsCache.heartbeats=this._heartbeatsCache.heartbeats.filter(o=>{const l=new Date(o.date).valueOf();return Date.now()-l<=g2}),this._storage.overwrite(this._heartbeatsCache))}catch(r){Hn.warn(r)}}async getHeartbeatsHeader(){var e;try{if(this._heartbeatsCache===null&&await this._heartbeatsCachePromise,((e=this._heartbeatsCache)===null||e===void 0?void 0:e.heartbeats)==null||this._heartbeatsCache.heartbeats.length===0)return"";const n=Jg(),{heartbeatsToSend:r,unsentEntries:i}=v2(this._heartbeatsCache.heartbeats),s=du(JSON.stringify({version:2,heartbeats:r}));return this._heartbeatsCache.lastSentHeartbeatDate=n,i.length>0?(this._heartbeatsCache.heartbeats=i,await this._storage.overwrite(this._heartbeatsCache)):(this._heartbeatsCache.heartbeats=[],this._storage.overwrite(this._heartbeatsCache)),s}catch(n){return Hn.warn(n),""}}}function Jg(){return new Date().toISOString().substring(0,10)}function v2(t,e=m2){const n=[];let r=t.slice();for(const i of t){const s=n.find(o=>o.agent===i.agent);if(s){if(s.dates.push(i.date),Zg(n)>e){s.dates.pop();break}}else if(n.push({agent:i.agent,dates:[i.date]}),Zg(n)>e){n.pop();break}r=r.slice(1)}return{heartbeatsToSend:n,unsentEntries:r}}class _2{constructor(e){this.app=e,this._canUseIndexedDBPromise=this.runIndexedDBEnvironmentCheck()}async runIndexedDBEnvironmentCheck(){return qf()?Kf().then(()=>!0).catch(()=>!1):!1}async read(){if(await this._canUseIndexedDBPromise){const n=await p2(this.app);return n!=null&&n.heartbeats?n:{heartbeats:[]}}else return{heartbeats:[]}}async overwrite(e){var n;if(await this._canUseIndexedDBPromise){const i=await this.read();return Xg(this.app,{lastSentHeartbeatDate:(n=e.lastSentHeartbeatDate)!==null&&n!==void 0?n:i.lastSentHeartbeatDate,heartbeats:e.heartbeats})}else return}async add(e){var n;if(await this._canUseIndexedDBPromise){const i=await this.read();return Xg(this.app,{lastSentHeartbeatDate:(n=e.lastSentHeartbeatDate)!==null&&n!==void 0?n:i.lastSentHeartbeatDate,heartbeats:[...i.heartbeats,...e.heartbeats]})}else return}}function Zg(t){return du(JSON.stringify({version:2,heartbeats:t})).length}/**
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
 */function w2(t){kn(new ln("platform-logger",e=>new DS(e),"PRIVATE")),kn(new ln("heartbeat",e=>new y2(e),"PRIVATE")),Kt(fh,Gg,t),Kt(fh,Gg,"esm2017"),Kt("fire-js","")}w2("");var x2="firebase",E2="10.14.1";/**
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
 */Kt(x2,E2,"app");function Yf(t,e){var n={};for(var r in t)Object.prototype.hasOwnProperty.call(t,r)&&e.indexOf(r)<0&&(n[r]=t[r]);if(t!=null&&typeof Object.getOwnPropertySymbols=="function")for(var i=0,r=Object.getOwnPropertySymbols(t);i<r.length;i++)e.indexOf(r[i])<0&&Object.prototype.propertyIsEnumerable.call(t,r[i])&&(n[r[i]]=t[r[i]]);return n}function X0(){return{"dependent-sdk-initialized-before-auth":"Another Firebase SDK was initialized and is trying to use Auth before Auth is initialized. Please be sure to call `initializeAuth` or `getAuth` before starting any other Firebase SDK."}}const I2=X0,J0=new Ei("auth","Firebase",X0());/**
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
 */const hu=new Hu("@firebase/auth");function T2(t,...e){hu.logLevel<=le.WARN&&hu.warn(`Auth (${bs}): ${t}`,...e)}function Nl(t,...e){hu.logLevel<=le.ERROR&&hu.error(`Auth (${bs}): ${t}`,...e)}/**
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
 */function un(t,...e){throw Xf(t,...e)}function En(t,...e){return Xf(t,...e)}function Z0(t,e,n){const r=Object.assign(Object.assign({},I2()),{[e]:n});return new Ei("auth","Firebase",r).create(e,{appName:t.name})}function zn(t){return Z0(t,"operation-not-supported-in-this-environment","Operations that alter the current user are not supported in conjunction with FirebaseServerApp")}function Xf(t,...e){if(typeof t!="string"){const n=e[0],r=[...e.slice(1)];return r[0]&&(r[0].appName=t.name),t._errorFactory.create(n,...r)}return J0.create(t,...e)}function X(t,e,...n){if(!t)throw Xf(e,...n)}function Ln(t){const e="INTERNAL ASSERTION FAILED: "+t;throw Nl(e),new Error(e)}function qn(t,e){t||Ln(e)}/**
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
 */function gh(){var t;return typeof self<"u"&&((t=self.location)===null||t===void 0?void 0:t.href)||""}function S2(){return ey()==="http:"||ey()==="https:"}function ey(){var t;return typeof self<"u"&&((t=self.location)===null||t===void 0?void 0:t.protocol)||null}/**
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
 */function k2(){return typeof navigator<"u"&&navigator&&"onLine"in navigator&&typeof navigator.onLine=="boolean"&&(S2()||Hf()||"connection"in navigator)?navigator.onLine:!0}function A2(){if(typeof navigator>"u")return null;const t=navigator;return t.languages&&t.languages[0]||t.language||null}/**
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
 */class va{constructor(e,n){this.shortDelay=e,this.longDelay=n,qn(n>e,"Short delay should be less than long delay!"),this.isMobile=JT()||tS()}get(){return k2()?this.isMobile?this.longDelay:this.shortDelay:Math.min(5e3,this.shortDelay)}}/**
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
 */function Jf(t,e){qn(t.emulator,"Emulator should always be set here");const{url:n}=t.emulator;return e?`${n}${e.startsWith("/")?e.slice(1):e}`:n}/**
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
 */class ew{static initialize(e,n,r){this.fetchImpl=e,n&&(this.headersImpl=n),r&&(this.responseImpl=r)}static fetch(){if(this.fetchImpl)return this.fetchImpl;if(typeof self<"u"&&"fetch"in self)return self.fetch;if(typeof globalThis<"u"&&globalThis.fetch)return globalThis.fetch;if(typeof fetch<"u")return fetch;Ln("Could not find fetch implementation, make sure you call FetchProvider.initialize() with an appropriate polyfill")}static headers(){if(this.headersImpl)return this.headersImpl;if(typeof self<"u"&&"Headers"in self)return self.Headers;if(typeof globalThis<"u"&&globalThis.Headers)return globalThis.Headers;if(typeof Headers<"u")return Headers;Ln("Could not find Headers implementation, make sure you call FetchProvider.initialize() with an appropriate polyfill")}static response(){if(this.responseImpl)return this.responseImpl;if(typeof self<"u"&&"Response"in self)return self.Response;if(typeof globalThis<"u"&&globalThis.Response)return globalThis.Response;if(typeof Response<"u")return Response;Ln("Could not find Response implementation, make sure you call FetchProvider.initialize() with an appropriate polyfill")}}/**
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
 */const b2={CREDENTIAL_MISMATCH:"custom-token-mismatch",MISSING_CUSTOM_TOKEN:"internal-error",INVALID_IDENTIFIER:"invalid-email",MISSING_CONTINUE_URI:"internal-error",INVALID_PASSWORD:"wrong-password",MISSING_PASSWORD:"missing-password",INVALID_LOGIN_CREDENTIALS:"invalid-credential",EMAIL_EXISTS:"email-already-in-use",PASSWORD_LOGIN_DISABLED:"operation-not-allowed",INVALID_IDP_RESPONSE:"invalid-credential",INVALID_PENDING_TOKEN:"invalid-credential",FEDERATED_USER_ID_ALREADY_LINKED:"credential-already-in-use",MISSING_REQ_TYPE:"internal-error",EMAIL_NOT_FOUND:"user-not-found",RESET_PASSWORD_EXCEED_LIMIT:"too-many-requests",EXPIRED_OOB_CODE:"expired-action-code",INVALID_OOB_CODE:"invalid-action-code",MISSING_OOB_CODE:"internal-error",CREDENTIAL_TOO_OLD_LOGIN_AGAIN:"requires-recent-login",INVALID_ID_TOKEN:"invalid-user-token",TOKEN_EXPIRED:"user-token-expired",USER_NOT_FOUND:"user-token-expired",TOO_MANY_ATTEMPTS_TRY_LATER:"too-many-requests",PASSWORD_DOES_NOT_MEET_REQUIREMENTS:"password-does-not-meet-requirements",INVALID_CODE:"invalid-verification-code",INVALID_SESSION_INFO:"invalid-verification-id",INVALID_TEMPORARY_PROOF:"invalid-credential",MISSING_SESSION_INFO:"missing-verification-id",SESSION_EXPIRED:"code-expired",MISSING_ANDROID_PACKAGE_NAME:"missing-android-pkg-name",UNAUTHORIZED_DOMAIN:"unauthorized-continue-uri",INVALID_OAUTH_CLIENT_ID:"invalid-oauth-client-id",ADMIN_ONLY_OPERATION:"admin-restricted-operation",INVALID_MFA_PENDING_CREDENTIAL:"invalid-multi-factor-session",MFA_ENROLLMENT_NOT_FOUND:"multi-factor-info-not-found",MISSING_MFA_ENROLLMENT_ID:"missing-multi-factor-info",MISSING_MFA_PENDING_CREDENTIAL:"missing-multi-factor-session",SECOND_FACTOR_EXISTS:"second-factor-already-in-use",SECOND_FACTOR_LIMIT_EXCEEDED:"maximum-second-factor-count-exceeded",BLOCKING_FUNCTION_ERROR_RESPONSE:"internal-error",RECAPTCHA_NOT_ENABLED:"recaptcha-not-enabled",MISSING_RECAPTCHA_TOKEN:"missing-recaptcha-token",INVALID_RECAPTCHA_TOKEN:"invalid-recaptcha-token",INVALID_RECAPTCHA_ACTION:"invalid-recaptcha-action",MISSING_CLIENT_TYPE:"missing-client-type",MISSING_RECAPTCHA_VERSION:"missing-recaptcha-version",INVALID_RECAPTCHA_VERSION:"invalid-recaptcha-version",INVALID_REQ_TYPE:"invalid-req-type"};/**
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
 */const C2=new va(3e4,6e4);function Yn(t,e){return t.tenantId&&!e.tenantId?Object.assign(Object.assign({},e),{tenantId:t.tenantId}):e}async function Xn(t,e,n,r,i={}){return tw(t,i,async()=>{let s={},o={};r&&(e==="GET"?o=r:s={body:JSON.stringify(r)});const l=ya(Object.assign({key:t.config.apiKey},o)).slice(1),u=await t._getAdditionalHeaders();u["Content-Type"]="application/json",t.languageCode&&(u["X-Firebase-Locale"]=t.languageCode);const d=Object.assign({method:e,headers:u},s);return eS()||(d.referrerPolicy="no-referrer"),ew.fetch()(nw(t,t.config.apiHost,n,l),d)})}async function tw(t,e,n){t._canInitEmulator=!1;const r=Object.assign(Object.assign({},b2),e);try{const i=new P2(t),s=await Promise.race([n(),i.promise]);i.clearNetworkTimeout();const o=await s.json();if("needConfirmation"in o)throw pl(t,"account-exists-with-different-credential",o);if(s.ok&&!("errorMessage"in o))return o;{const l=s.ok?o.errorMessage:o.error.message,[u,d]=l.split(" : ");if(u==="FEDERATED_USER_ID_ALREADY_LINKED")throw pl(t,"credential-already-in-use",o);if(u==="EMAIL_EXISTS")throw pl(t,"email-already-in-use",o);if(u==="USER_DISABLED")throw pl(t,"user-disabled",o);const p=r[u]||u.toLowerCase().replace(/[_\s]+/g,"-");if(d)throw Z0(t,p,d);un(t,p)}}catch(i){if(i instanceof hn)throw i;un(t,"network-request-failed",{message:String(i)})}}async function _a(t,e,n,r,i={}){const s=await Xn(t,e,n,r,i);return"mfaPendingCredential"in s&&un(t,"multi-factor-auth-required",{_serverResponse:s}),s}function nw(t,e,n,r){const i=`${e}${n}?${r}`;return t.config.emulator?Jf(t.config,i):`${t.config.apiScheme}://${i}`}function R2(t){switch(t){case"ENFORCE":return"ENFORCE";case"AUDIT":return"AUDIT";case"OFF":return"OFF";default:return"ENFORCEMENT_STATE_UNSPECIFIED"}}class P2{constructor(e){this.auth=e,this.timer=null,this.promise=new Promise((n,r)=>{this.timer=setTimeout(()=>r(En(this.auth,"network-request-failed")),C2.get())})}clearNetworkTimeout(){clearTimeout(this.timer)}}function pl(t,e,n){const r={appName:t.name};n.email&&(r.email=n.email),n.phoneNumber&&(r.phoneNumber=n.phoneNumber);const i=En(t,e,r);return i.customData._tokenResponse=n,i}function ty(t){return t!==void 0&&t.enterprise!==void 0}class N2{constructor(e){if(this.siteKey="",this.recaptchaEnforcementState=[],e.recaptchaKey===void 0)throw new Error("recaptchaKey undefined");this.siteKey=e.recaptchaKey.split("/")[3],this.recaptchaEnforcementState=e.recaptchaEnforcementState}getProviderEnforcementState(e){if(!this.recaptchaEnforcementState||this.recaptchaEnforcementState.length===0)return null;for(const n of this.recaptchaEnforcementState)if(n.provider&&n.provider===e)return R2(n.enforcementState);return null}isProviderEnabled(e){return this.getProviderEnforcementState(e)==="ENFORCE"||this.getProviderEnforcementState(e)==="AUDIT"}}async function D2(t,e){return Xn(t,"GET","/v2/recaptchaConfig",Yn(t,e))}/**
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
 */async function j2(t,e){return Xn(t,"POST","/v1/accounts:delete",e)}async function rw(t,e){return Xn(t,"POST","/v1/accounts:lookup",e)}/**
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
 */function Ao(t){if(t)try{const e=new Date(Number(t));if(!isNaN(e.getTime()))return e.toUTCString()}catch{}}async function M2(t,e=!1){const n=Re(t),r=await n.getIdToken(e),i=Zf(r);X(i&&i.exp&&i.auth_time&&i.iat,n.auth,"internal-error");const s=typeof i.firebase=="object"?i.firebase:void 0,o=s==null?void 0:s.sign_in_provider;return{claims:i,token:r,authTime:Ao(ad(i.auth_time)),issuedAtTime:Ao(ad(i.iat)),expirationTime:Ao(ad(i.exp)),signInProvider:o||null,signInSecondFactor:(s==null?void 0:s.sign_in_second_factor)||null}}function ad(t){return Number(t)*1e3}function Zf(t){const[e,n,r]=t.split(".");if(e===void 0||n===void 0||r===void 0)return Nl("JWT malformed, contained fewer than 3 sections"),null;try{const i=z0(n);return i?JSON.parse(i):(Nl("Failed to decode base64 JWT payload"),null)}catch(i){return Nl("Caught error parsing JWT payload as JSON",i==null?void 0:i.toString()),null}}function ny(t){const e=Zf(t);return X(e,"internal-error"),X(typeof e.exp<"u","internal-error"),X(typeof e.iat<"u","internal-error"),Number(e.exp)-Number(e.iat)}/**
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
 */async function ea(t,e,n=!1){if(n)return e;try{return await e}catch(r){throw r instanceof hn&&L2(r)&&t.auth.currentUser===t&&await t.auth.signOut(),r}}function L2({code:t}){return t==="auth/user-disabled"||t==="auth/user-token-expired"}/**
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
 */class V2{constructor(e){this.user=e,this.isRunning=!1,this.timerId=null,this.errorBackoff=3e4}_start(){this.isRunning||(this.isRunning=!0,this.schedule())}_stop(){this.isRunning&&(this.isRunning=!1,this.timerId!==null&&clearTimeout(this.timerId))}getInterval(e){var n;if(e){const r=this.errorBackoff;return this.errorBackoff=Math.min(this.errorBackoff*2,96e4),r}else{this.errorBackoff=3e4;const i=((n=this.user.stsTokenManager.expirationTime)!==null&&n!==void 0?n:0)-Date.now()-3e5;return Math.max(0,i)}}schedule(e=!1){if(!this.isRunning)return;const n=this.getInterval(e);this.timerId=setTimeout(async()=>{await this.iteration()},n)}async iteration(){try{await this.user.getIdToken(!0)}catch(e){(e==null?void 0:e.code)==="auth/network-request-failed"&&this.schedule(!0);return}this.schedule()}}/**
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
 */class yh{constructor(e,n){this.createdAt=e,this.lastLoginAt=n,this._initializeTime()}_initializeTime(){this.lastSignInTime=Ao(this.lastLoginAt),this.creationTime=Ao(this.createdAt)}_copy(e){this.createdAt=e.createdAt,this.lastLoginAt=e.lastLoginAt,this._initializeTime()}toJSON(){return{createdAt:this.createdAt,lastLoginAt:this.lastLoginAt}}}/**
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
 */async function fu(t){var e;const n=t.auth,r=await t.getIdToken(),i=await ea(t,rw(n,{idToken:r}));X(i==null?void 0:i.users.length,n,"internal-error");const s=i.users[0];t._notifyReloadListener(s);const o=!((e=s.providerUserInfo)===null||e===void 0)&&e.length?iw(s.providerUserInfo):[],l=F2(t.providerData,o),u=t.isAnonymous,d=!(t.email&&s.passwordHash)&&!(l!=null&&l.length),p=u?d:!1,m={uid:s.localId,displayName:s.displayName||null,photoURL:s.photoUrl||null,email:s.email||null,emailVerified:s.emailVerified||!1,phoneNumber:s.phoneNumber||null,tenantId:s.tenantId||null,providerData:l,metadata:new yh(s.createdAt,s.lastLoginAt),isAnonymous:p};Object.assign(t,m)}async function O2(t){const e=Re(t);await fu(e),await e.auth._persistUserIfCurrent(e),e.auth._notifyListenersIfCurrent(e)}function F2(t,e){return[...t.filter(r=>!e.some(i=>i.providerId===r.providerId)),...e]}function iw(t){return t.map(e=>{var{providerId:n}=e,r=Yf(e,["providerId"]);return{providerId:n,uid:r.rawId||"",displayName:r.displayName||null,email:r.email||null,phoneNumber:r.phoneNumber||null,photoURL:r.photoUrl||null}})}/**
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
 */async function z2(t,e){const n=await tw(t,{},async()=>{const r=ya({grant_type:"refresh_token",refresh_token:e}).slice(1),{tokenApiHost:i,apiKey:s}=t.config,o=nw(t,i,"/v1/token",`key=${s}`),l=await t._getAdditionalHeaders();return l["Content-Type"]="application/x-www-form-urlencoded",ew.fetch()(o,{method:"POST",headers:l,body:r})});return{accessToken:n.access_token,expiresIn:n.expires_in,refreshToken:n.refresh_token}}async function U2(t,e){return Xn(t,"POST","/v2/accounts:revokeToken",Yn(t,e))}/**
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
 */class as{constructor(){this.refreshToken=null,this.accessToken=null,this.expirationTime=null}get isExpired(){return!this.expirationTime||Date.now()>this.expirationTime-3e4}updateFromServerResponse(e){X(e.idToken,"internal-error"),X(typeof e.idToken<"u","internal-error"),X(typeof e.refreshToken<"u","internal-error");const n="expiresIn"in e&&typeof e.expiresIn<"u"?Number(e.expiresIn):ny(e.idToken);this.updateTokensAndExpiration(e.idToken,e.refreshToken,n)}updateFromIdToken(e){X(e.length!==0,"internal-error");const n=ny(e);this.updateTokensAndExpiration(e,null,n)}async getToken(e,n=!1){return!n&&this.accessToken&&!this.isExpired?this.accessToken:(X(this.refreshToken,e,"user-token-expired"),this.refreshToken?(await this.refresh(e,this.refreshToken),this.accessToken):null)}clearRefreshToken(){this.refreshToken=null}async refresh(e,n){const{accessToken:r,refreshToken:i,expiresIn:s}=await z2(e,n);this.updateTokensAndExpiration(r,i,Number(s))}updateTokensAndExpiration(e,n,r){this.refreshToken=n||null,this.accessToken=e||null,this.expirationTime=Date.now()+r*1e3}static fromJSON(e,n){const{refreshToken:r,accessToken:i,expirationTime:s}=n,o=new as;return r&&(X(typeof r=="string","internal-error",{appName:e}),o.refreshToken=r),i&&(X(typeof i=="string","internal-error",{appName:e}),o.accessToken=i),s&&(X(typeof s=="number","internal-error",{appName:e}),o.expirationTime=s),o}toJSON(){return{refreshToken:this.refreshToken,accessToken:this.accessToken,expirationTime:this.expirationTime}}_assign(e){this.accessToken=e.accessToken,this.refreshToken=e.refreshToken,this.expirationTime=e.expirationTime}_clone(){return Object.assign(new as,this.toJSON())}_performRefresh(){return Ln("not implemented")}}/**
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
 */function or(t,e){X(typeof t=="string"||typeof t>"u","internal-error",{appName:e})}class Vn{constructor(e){var{uid:n,auth:r,stsTokenManager:i}=e,s=Yf(e,["uid","auth","stsTokenManager"]);this.providerId="firebase",this.proactiveRefresh=new V2(this),this.reloadUserInfo=null,this.reloadListener=null,this.uid=n,this.auth=r,this.stsTokenManager=i,this.accessToken=i.accessToken,this.displayName=s.displayName||null,this.email=s.email||null,this.emailVerified=s.emailVerified||!1,this.phoneNumber=s.phoneNumber||null,this.photoURL=s.photoURL||null,this.isAnonymous=s.isAnonymous||!1,this.tenantId=s.tenantId||null,this.providerData=s.providerData?[...s.providerData]:[],this.metadata=new yh(s.createdAt||void 0,s.lastLoginAt||void 0)}async getIdToken(e){const n=await ea(this,this.stsTokenManager.getToken(this.auth,e));return X(n,this.auth,"internal-error"),this.accessToken!==n&&(this.accessToken=n,await this.auth._persistUserIfCurrent(this),this.auth._notifyListenersIfCurrent(this)),n}getIdTokenResult(e){return M2(this,e)}reload(){return O2(this)}_assign(e){this!==e&&(X(this.uid===e.uid,this.auth,"internal-error"),this.displayName=e.displayName,this.photoURL=e.photoURL,this.email=e.email,this.emailVerified=e.emailVerified,this.phoneNumber=e.phoneNumber,this.isAnonymous=e.isAnonymous,this.tenantId=e.tenantId,this.providerData=e.providerData.map(n=>Object.assign({},n)),this.metadata._copy(e.metadata),this.stsTokenManager._assign(e.stsTokenManager))}_clone(e){const n=new Vn(Object.assign(Object.assign({},this),{auth:e,stsTokenManager:this.stsTokenManager._clone()}));return n.metadata._copy(this.metadata),n}_onReload(e){X(!this.reloadListener,this.auth,"internal-error"),this.reloadListener=e,this.reloadUserInfo&&(this._notifyReloadListener(this.reloadUserInfo),this.reloadUserInfo=null)}_notifyReloadListener(e){this.reloadListener?this.reloadListener(e):this.reloadUserInfo=e}_startProactiveRefresh(){this.proactiveRefresh._start()}_stopProactiveRefresh(){this.proactiveRefresh._stop()}async _updateTokensIfNecessary(e,n=!1){let r=!1;e.idToken&&e.idToken!==this.stsTokenManager.accessToken&&(this.stsTokenManager.updateFromServerResponse(e),r=!0),n&&await fu(this),await this.auth._persistUserIfCurrent(this),r&&this.auth._notifyListenersIfCurrent(this)}async delete(){if(_n(this.auth.app))return Promise.reject(zn(this.auth));const e=await this.getIdToken();return await ea(this,j2(this.auth,{idToken:e})),this.stsTokenManager.clearRefreshToken(),this.auth.signOut()}toJSON(){return Object.assign(Object.assign({uid:this.uid,email:this.email||void 0,emailVerified:this.emailVerified,displayName:this.displayName||void 0,isAnonymous:this.isAnonymous,photoURL:this.photoURL||void 0,phoneNumber:this.phoneNumber||void 0,tenantId:this.tenantId||void 0,providerData:this.providerData.map(e=>Object.assign({},e)),stsTokenManager:this.stsTokenManager.toJSON(),_redirectEventId:this._redirectEventId},this.metadata.toJSON()),{apiKey:this.auth.config.apiKey,appName:this.auth.name})}get refreshToken(){return this.stsTokenManager.refreshToken||""}static _fromJSON(e,n){var r,i,s,o,l,u,d,p;const m=(r=n.displayName)!==null&&r!==void 0?r:void 0,v=(i=n.email)!==null&&i!==void 0?i:void 0,T=(s=n.phoneNumber)!==null&&s!==void 0?s:void 0,b=(o=n.photoURL)!==null&&o!==void 0?o:void 0,C=(l=n.tenantId)!==null&&l!==void 0?l:void 0,N=(u=n._redirectEventId)!==null&&u!==void 0?u:void 0,x=(d=n.createdAt)!==null&&d!==void 0?d:void 0,I=(p=n.lastLoginAt)!==null&&p!==void 0?p:void 0,{uid:k,emailVerified:D,isAnonymous:V,providerData:O,stsTokenManager:w}=n;X(k&&w,e,"internal-error");const g=as.fromJSON(this.name,w);X(typeof k=="string",e,"internal-error"),or(m,e.name),or(v,e.name),X(typeof D=="boolean",e,"internal-error"),X(typeof V=="boolean",e,"internal-error"),or(T,e.name),or(b,e.name),or(C,e.name),or(N,e.name),or(x,e.name),or(I,e.name);const _=new Vn({uid:k,auth:e,email:v,emailVerified:D,displayName:m,isAnonymous:V,photoURL:b,phoneNumber:T,tenantId:C,stsTokenManager:g,createdAt:x,lastLoginAt:I});return O&&Array.isArray(O)&&(_.providerData=O.map(E=>Object.assign({},E))),N&&(_._redirectEventId=N),_}static async _fromIdTokenResponse(e,n,r=!1){const i=new as;i.updateFromServerResponse(n);const s=new Vn({uid:n.localId,auth:e,stsTokenManager:i,isAnonymous:r});return await fu(s),s}static async _fromGetAccountInfoResponse(e,n,r){const i=n.users[0];X(i.localId!==void 0,"internal-error");const s=i.providerUserInfo!==void 0?iw(i.providerUserInfo):[],o=!(i.email&&i.passwordHash)&&!(s!=null&&s.length),l=new as;l.updateFromIdToken(r);const u=new Vn({uid:i.localId,auth:e,stsTokenManager:l,isAnonymous:o}),d={uid:i.localId,displayName:i.displayName||null,photoURL:i.photoUrl||null,email:i.email||null,emailVerified:i.emailVerified||!1,phoneNumber:i.phoneNumber||null,tenantId:i.tenantId||null,providerData:s,metadata:new yh(i.createdAt,i.lastLoginAt),isAnonymous:!(i.email&&i.passwordHash)&&!(s!=null&&s.length)};return Object.assign(u,d),u}}/**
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
 */const ry=new Map;function On(t){qn(t instanceof Function,"Expected a class definition");let e=ry.get(t);return e?(qn(e instanceof t,"Instance stored in cache mismatched with class"),e):(e=new t,ry.set(t,e),e)}/**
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
 */class sw{constructor(){this.type="NONE",this.storage={}}async _isAvailable(){return!0}async _set(e,n){this.storage[e]=n}async _get(e){const n=this.storage[e];return n===void 0?null:n}async _remove(e){delete this.storage[e]}_addListener(e,n){}_removeListener(e,n){}}sw.type="NONE";const iy=sw;/**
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
 */function Dl(t,e,n){return`firebase:${t}:${e}:${n}`}class ls{constructor(e,n,r){this.persistence=e,this.auth=n,this.userKey=r;const{config:i,name:s}=this.auth;this.fullUserKey=Dl(this.userKey,i.apiKey,s),this.fullPersistenceKey=Dl("persistence",i.apiKey,s),this.boundEventHandler=n._onStorageEvent.bind(n),this.persistence._addListener(this.fullUserKey,this.boundEventHandler)}setCurrentUser(e){return this.persistence._set(this.fullUserKey,e.toJSON())}async getCurrentUser(){const e=await this.persistence._get(this.fullUserKey);return e?Vn._fromJSON(this.auth,e):null}removeCurrentUser(){return this.persistence._remove(this.fullUserKey)}savePersistenceForRedirect(){return this.persistence._set(this.fullPersistenceKey,this.persistence.type)}async setPersistence(e){if(this.persistence===e)return;const n=await this.getCurrentUser();if(await this.removeCurrentUser(),this.persistence=e,n)return this.setCurrentUser(n)}delete(){this.persistence._removeListener(this.fullUserKey,this.boundEventHandler)}static async create(e,n,r="authUser"){if(!n.length)return new ls(On(iy),e,r);const i=(await Promise.all(n.map(async d=>{if(await d._isAvailable())return d}))).filter(d=>d);let s=i[0]||On(iy);const o=Dl(r,e.config.apiKey,e.name);let l=null;for(const d of n)try{const p=await d._get(o);if(p){const m=Vn._fromJSON(e,p);d!==s&&(l=m),s=d;break}}catch{}const u=i.filter(d=>d._shouldAllowMigration);return!s._shouldAllowMigration||!u.length?new ls(s,e,r):(s=u[0],l&&await s._set(o,l.toJSON()),await Promise.all(n.map(async d=>{if(d!==s)try{await d._remove(o)}catch{}})),new ls(s,e,r))}}/**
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
 */function sy(t){const e=t.toLowerCase();if(e.includes("opera/")||e.includes("opr/")||e.includes("opios/"))return"Opera";if(uw(e))return"IEMobile";if(e.includes("msie")||e.includes("trident/"))return"IE";if(e.includes("edge/"))return"Edge";if(ow(e))return"Firefox";if(e.includes("silk/"))return"Silk";if(dw(e))return"Blackberry";if(hw(e))return"Webos";if(aw(e))return"Safari";if((e.includes("chrome/")||lw(e))&&!e.includes("edge/"))return"Chrome";if(cw(e))return"Android";{const n=/([a-zA-Z\d\.]+)\/[a-zA-Z\d\.]*$/,r=t.match(n);if((r==null?void 0:r.length)===2)return r[1]}return"Other"}function ow(t=vt()){return/firefox\//i.test(t)}function aw(t=vt()){const e=t.toLowerCase();return e.includes("safari/")&&!e.includes("chrome/")&&!e.includes("crios/")&&!e.includes("android")}function lw(t=vt()){return/crios\//i.test(t)}function uw(t=vt()){return/iemobile/i.test(t)}function cw(t=vt()){return/android/i.test(t)}function dw(t=vt()){return/blackberry/i.test(t)}function hw(t=vt()){return/webos/i.test(t)}function ep(t=vt()){return/iphone|ipad|ipod/i.test(t)||/macintosh/i.test(t)&&/mobile/i.test(t)}function B2(t=vt()){var e;return ep(t)&&!!(!((e=window.navigator)===null||e===void 0)&&e.standalone)}function $2(){return nS()&&document.documentMode===10}function fw(t=vt()){return ep(t)||cw(t)||hw(t)||dw(t)||/windows phone/i.test(t)||uw(t)}/**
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
 */function pw(t,e=[]){let n;switch(t){case"Browser":n=sy(vt());break;case"Worker":n=`${sy(vt())}-${t}`;break;default:n=t}const r=e.length?e.join(","):"FirebaseCore-web";return`${n}/JsCore/${bs}/${r}`}/**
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
 */class W2{constructor(e){this.auth=e,this.queue=[]}pushCallback(e,n){const r=s=>new Promise((o,l)=>{try{const u=e(s);o(u)}catch(u){l(u)}});r.onAbort=n,this.queue.push(r);const i=this.queue.length-1;return()=>{this.queue[i]=()=>Promise.resolve()}}async runMiddleware(e){if(this.auth.currentUser===e)return;const n=[];try{for(const r of this.queue)await r(e),r.onAbort&&n.push(r.onAbort)}catch(r){n.reverse();for(const i of n)try{i()}catch{}throw this.auth._errorFactory.create("login-blocked",{originalMessage:r==null?void 0:r.message})}}}/**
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
 */async function H2(t,e={}){return Xn(t,"GET","/v2/passwordPolicy",Yn(t,e))}/**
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
 */const q2=6;class K2{constructor(e){var n,r,i,s;const o=e.customStrengthOptions;this.customStrengthOptions={},this.customStrengthOptions.minPasswordLength=(n=o.minPasswordLength)!==null&&n!==void 0?n:q2,o.maxPasswordLength&&(this.customStrengthOptions.maxPasswordLength=o.maxPasswordLength),o.containsLowercaseCharacter!==void 0&&(this.customStrengthOptions.containsLowercaseLetter=o.containsLowercaseCharacter),o.containsUppercaseCharacter!==void 0&&(this.customStrengthOptions.containsUppercaseLetter=o.containsUppercaseCharacter),o.containsNumericCharacter!==void 0&&(this.customStrengthOptions.containsNumericCharacter=o.containsNumericCharacter),o.containsNonAlphanumericCharacter!==void 0&&(this.customStrengthOptions.containsNonAlphanumericCharacter=o.containsNonAlphanumericCharacter),this.enforcementState=e.enforcementState,this.enforcementState==="ENFORCEMENT_STATE_UNSPECIFIED"&&(this.enforcementState="OFF"),this.allowedNonAlphanumericCharacters=(i=(r=e.allowedNonAlphanumericCharacters)===null||r===void 0?void 0:r.join(""))!==null&&i!==void 0?i:"",this.forceUpgradeOnSignin=(s=e.forceUpgradeOnSignin)!==null&&s!==void 0?s:!1,this.schemaVersion=e.schemaVersion}validatePassword(e){var n,r,i,s,o,l;const u={isValid:!0,passwordPolicy:this};return this.validatePasswordLengthOptions(e,u),this.validatePasswordCharacterOptions(e,u),u.isValid&&(u.isValid=(n=u.meetsMinPasswordLength)!==null&&n!==void 0?n:!0),u.isValid&&(u.isValid=(r=u.meetsMaxPasswordLength)!==null&&r!==void 0?r:!0),u.isValid&&(u.isValid=(i=u.containsLowercaseLetter)!==null&&i!==void 0?i:!0),u.isValid&&(u.isValid=(s=u.containsUppercaseLetter)!==null&&s!==void 0?s:!0),u.isValid&&(u.isValid=(o=u.containsNumericCharacter)!==null&&o!==void 0?o:!0),u.isValid&&(u.isValid=(l=u.containsNonAlphanumericCharacter)!==null&&l!==void 0?l:!0),u}validatePasswordLengthOptions(e,n){const r=this.customStrengthOptions.minPasswordLength,i=this.customStrengthOptions.maxPasswordLength;r&&(n.meetsMinPasswordLength=e.length>=r),i&&(n.meetsMaxPasswordLength=e.length<=i)}validatePasswordCharacterOptions(e,n){this.updatePasswordCharacterOptionsStatuses(n,!1,!1,!1,!1);let r;for(let i=0;i<e.length;i++)r=e.charAt(i),this.updatePasswordCharacterOptionsStatuses(n,r>="a"&&r<="z",r>="A"&&r<="Z",r>="0"&&r<="9",this.allowedNonAlphanumericCharacters.includes(r))}updatePasswordCharacterOptionsStatuses(e,n,r,i,s){this.customStrengthOptions.containsLowercaseLetter&&(e.containsLowercaseLetter||(e.containsLowercaseLetter=n)),this.customStrengthOptions.containsUppercaseLetter&&(e.containsUppercaseLetter||(e.containsUppercaseLetter=r)),this.customStrengthOptions.containsNumericCharacter&&(e.containsNumericCharacter||(e.containsNumericCharacter=i)),this.customStrengthOptions.containsNonAlphanumericCharacter&&(e.containsNonAlphanumericCharacter||(e.containsNonAlphanumericCharacter=s))}}/**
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
 */class G2{constructor(e,n,r,i){this.app=e,this.heartbeatServiceProvider=n,this.appCheckServiceProvider=r,this.config=i,this.currentUser=null,this.emulatorConfig=null,this.operations=Promise.resolve(),this.authStateSubscription=new oy(this),this.idTokenSubscription=new oy(this),this.beforeStateQueue=new W2(this),this.redirectUser=null,this.isProactiveRefreshEnabled=!1,this.EXPECTED_PASSWORD_POLICY_SCHEMA_VERSION=1,this._canInitEmulator=!0,this._isInitialized=!1,this._deleted=!1,this._initializationPromise=null,this._popupRedirectResolver=null,this._errorFactory=J0,this._agentRecaptchaConfig=null,this._tenantRecaptchaConfigs={},this._projectPasswordPolicy=null,this._tenantPasswordPolicies={},this.lastNotifiedUid=void 0,this.languageCode=null,this.tenantId=null,this.settings={appVerificationDisabledForTesting:!1},this.frameworks=[],this.name=e.name,this.clientVersion=i.sdkClientVersion}_initializeWithPersistence(e,n){return n&&(this._popupRedirectResolver=On(n)),this._initializationPromise=this.queue(async()=>{var r,i;if(!this._deleted&&(this.persistenceManager=await ls.create(this,e),!this._deleted)){if(!((r=this._popupRedirectResolver)===null||r===void 0)&&r._shouldInitProactively)try{await this._popupRedirectResolver._initialize(this)}catch{}await this.initializeCurrentUser(n),this.lastNotifiedUid=((i=this.currentUser)===null||i===void 0?void 0:i.uid)||null,!this._deleted&&(this._isInitialized=!0)}}),this._initializationPromise}async _onStorageEvent(){if(this._deleted)return;const e=await this.assertedPersistence.getCurrentUser();if(!(!this.currentUser&&!e)){if(this.currentUser&&e&&this.currentUser.uid===e.uid){this._currentUser._assign(e),await this.currentUser.getIdToken();return}await this._updateCurrentUser(e,!0)}}async initializeCurrentUserFromIdToken(e){try{const n=await rw(this,{idToken:e}),r=await Vn._fromGetAccountInfoResponse(this,n,e);await this.directlySetCurrentUser(r)}catch(n){console.warn("FirebaseServerApp could not login user with provided authIdToken: ",n),await this.directlySetCurrentUser(null)}}async initializeCurrentUser(e){var n;if(_n(this.app)){const o=this.app.settings.authIdToken;return o?new Promise(l=>{setTimeout(()=>this.initializeCurrentUserFromIdToken(o).then(l,l))}):this.directlySetCurrentUser(null)}const r=await this.assertedPersistence.getCurrentUser();let i=r,s=!1;if(e&&this.config.authDomain){await this.getOrInitRedirectPersistenceManager();const o=(n=this.redirectUser)===null||n===void 0?void 0:n._redirectEventId,l=i==null?void 0:i._redirectEventId,u=await this.tryRedirectSignIn(e);(!o||o===l)&&(u!=null&&u.user)&&(i=u.user,s=!0)}if(!i)return this.directlySetCurrentUser(null);if(!i._redirectEventId){if(s)try{await this.beforeStateQueue.runMiddleware(i)}catch(o){i=r,this._popupRedirectResolver._overrideRedirectResult(this,()=>Promise.reject(o))}return i?this.reloadAndSetCurrentUserOrClear(i):this.directlySetCurrentUser(null)}return X(this._popupRedirectResolver,this,"argument-error"),await this.getOrInitRedirectPersistenceManager(),this.redirectUser&&this.redirectUser._redirectEventId===i._redirectEventId?this.directlySetCurrentUser(i):this.reloadAndSetCurrentUserOrClear(i)}async tryRedirectSignIn(e){let n=null;try{n=await this._popupRedirectResolver._completeRedirectFn(this,e,!0)}catch{await this._setRedirectUser(null)}return n}async reloadAndSetCurrentUserOrClear(e){try{await fu(e)}catch(n){if((n==null?void 0:n.code)!=="auth/network-request-failed")return this.directlySetCurrentUser(null)}return this.directlySetCurrentUser(e)}useDeviceLanguage(){this.languageCode=A2()}async _delete(){this._deleted=!0}async updateCurrentUser(e){if(_n(this.app))return Promise.reject(zn(this));const n=e?Re(e):null;return n&&X(n.auth.config.apiKey===this.config.apiKey,this,"invalid-user-token"),this._updateCurrentUser(n&&n._clone(this))}async _updateCurrentUser(e,n=!1){if(!this._deleted)return e&&X(this.tenantId===e.tenantId,this,"tenant-id-mismatch"),n||await this.beforeStateQueue.runMiddleware(e),this.queue(async()=>{await this.directlySetCurrentUser(e),this.notifyAuthListeners()})}async signOut(){return _n(this.app)?Promise.reject(zn(this)):(await this.beforeStateQueue.runMiddleware(null),(this.redirectPersistenceManager||this._popupRedirectResolver)&&await this._setRedirectUser(null),this._updateCurrentUser(null,!0))}setPersistence(e){return _n(this.app)?Promise.reject(zn(this)):this.queue(async()=>{await this.assertedPersistence.setPersistence(On(e))})}_getRecaptchaConfig(){return this.tenantId==null?this._agentRecaptchaConfig:this._tenantRecaptchaConfigs[this.tenantId]}async validatePassword(e){this._getPasswordPolicyInternal()||await this._updatePasswordPolicy();const n=this._getPasswordPolicyInternal();return n.schemaVersion!==this.EXPECTED_PASSWORD_POLICY_SCHEMA_VERSION?Promise.reject(this._errorFactory.create("unsupported-password-policy-schema-version",{})):n.validatePassword(e)}_getPasswordPolicyInternal(){return this.tenantId===null?this._projectPasswordPolicy:this._tenantPasswordPolicies[this.tenantId]}async _updatePasswordPolicy(){const e=await H2(this),n=new K2(e);this.tenantId===null?this._projectPasswordPolicy=n:this._tenantPasswordPolicies[this.tenantId]=n}_getPersistence(){return this.assertedPersistence.persistence.type}_updateErrorMap(e){this._errorFactory=new Ei("auth","Firebase",e())}onAuthStateChanged(e,n,r){return this.registerStateListener(this.authStateSubscription,e,n,r)}beforeAuthStateChanged(e,n){return this.beforeStateQueue.pushCallback(e,n)}onIdTokenChanged(e,n,r){return this.registerStateListener(this.idTokenSubscription,e,n,r)}authStateReady(){return new Promise((e,n)=>{if(this.currentUser)e();else{const r=this.onAuthStateChanged(()=>{r(),e()},n)}})}async revokeAccessToken(e){if(this.currentUser){const n=await this.currentUser.getIdToken(),r={providerId:"apple.com",tokenType:"ACCESS_TOKEN",token:e,idToken:n};this.tenantId!=null&&(r.tenantId=this.tenantId),await U2(this,r)}}toJSON(){var e;return{apiKey:this.config.apiKey,authDomain:this.config.authDomain,appName:this.name,currentUser:(e=this._currentUser)===null||e===void 0?void 0:e.toJSON()}}async _setRedirectUser(e,n){const r=await this.getOrInitRedirectPersistenceManager(n);return e===null?r.removeCurrentUser():r.setCurrentUser(e)}async getOrInitRedirectPersistenceManager(e){if(!this.redirectPersistenceManager){const n=e&&On(e)||this._popupRedirectResolver;X(n,this,"argument-error"),this.redirectPersistenceManager=await ls.create(this,[On(n._redirectPersistence)],"redirectUser"),this.redirectUser=await this.redirectPersistenceManager.getCurrentUser()}return this.redirectPersistenceManager}async _redirectUserForId(e){var n,r;return this._isInitialized&&await this.queue(async()=>{}),((n=this._currentUser)===null||n===void 0?void 0:n._redirectEventId)===e?this._currentUser:((r=this.redirectUser)===null||r===void 0?void 0:r._redirectEventId)===e?this.redirectUser:null}async _persistUserIfCurrent(e){if(e===this.currentUser)return this.queue(async()=>this.directlySetCurrentUser(e))}_notifyListenersIfCurrent(e){e===this.currentUser&&this.notifyAuthListeners()}_key(){return`${this.config.authDomain}:${this.config.apiKey}:${this.name}`}_startProactiveRefresh(){this.isProactiveRefreshEnabled=!0,this.currentUser&&this._currentUser._startProactiveRefresh()}_stopProactiveRefresh(){this.isProactiveRefreshEnabled=!1,this.currentUser&&this._currentUser._stopProactiveRefresh()}get _currentUser(){return this.currentUser}notifyAuthListeners(){var e,n;if(!this._isInitialized)return;this.idTokenSubscription.next(this.currentUser);const r=(n=(e=this.currentUser)===null||e===void 0?void 0:e.uid)!==null&&n!==void 0?n:null;this.lastNotifiedUid!==r&&(this.lastNotifiedUid=r,this.authStateSubscription.next(this.currentUser))}registerStateListener(e,n,r,i){if(this._deleted)return()=>{};const s=typeof n=="function"?n:n.next.bind(n);let o=!1;const l=this._isInitialized?Promise.resolve():this._initializationPromise;if(X(l,this,"internal-error"),l.then(()=>{o||s(this.currentUser)}),typeof n=="function"){const u=e.addObserver(n,r,i);return()=>{o=!0,u()}}else{const u=e.addObserver(n);return()=>{o=!0,u()}}}async directlySetCurrentUser(e){this.currentUser&&this.currentUser!==e&&this._currentUser._stopProactiveRefresh(),e&&this.isProactiveRefreshEnabled&&e._startProactiveRefresh(),this.currentUser=e,e?await this.assertedPersistence.setCurrentUser(e):await this.assertedPersistence.removeCurrentUser()}queue(e){return this.operations=this.operations.then(e,e),this.operations}get assertedPersistence(){return X(this.persistenceManager,this,"internal-error"),this.persistenceManager}_logFramework(e){!e||this.frameworks.includes(e)||(this.frameworks.push(e),this.frameworks.sort(),this.clientVersion=pw(this.config.clientPlatform,this._getFrameworks()))}_getFrameworks(){return this.frameworks}async _getAdditionalHeaders(){var e;const n={"X-Client-Version":this.clientVersion};this.app.options.appId&&(n["X-Firebase-gmpid"]=this.app.options.appId);const r=await((e=this.heartbeatServiceProvider.getImmediate({optional:!0}))===null||e===void 0?void 0:e.getHeartbeatsHeader());r&&(n["X-Firebase-Client"]=r);const i=await this._getAppCheckToken();return i&&(n["X-Firebase-AppCheck"]=i),n}async _getAppCheckToken(){var e;const n=await((e=this.appCheckServiceProvider.getImmediate({optional:!0}))===null||e===void 0?void 0:e.getToken());return n!=null&&n.error&&T2(`Error while retrieving App Check token: ${n.error}`),n==null?void 0:n.token}}function zr(t){return Re(t)}class oy{constructor(e){this.auth=e,this.observer=null,this.addObserver=lS(n=>this.observer=n)}get next(){return X(this.observer,this.auth,"internal-error"),this.observer.next.bind(this.observer)}}/**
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
 */let qu={async loadJS(){throw new Error("Unable to load external scripts")},recaptchaV2Script:"",recaptchaEnterpriseScript:"",gapiScript:""};function Q2(t){qu=t}function mw(t){return qu.loadJS(t)}function Y2(){return qu.recaptchaEnterpriseScript}function X2(){return qu.gapiScript}function J2(t){return`__${t}${Math.floor(Math.random()*1e6)}`}const Z2="recaptcha-enterprise",ek="NO_RECAPTCHA";class tk{constructor(e){this.type=Z2,this.auth=zr(e)}async verify(e="verify",n=!1){async function r(s){if(!n){if(s.tenantId==null&&s._agentRecaptchaConfig!=null)return s._agentRecaptchaConfig.siteKey;if(s.tenantId!=null&&s._tenantRecaptchaConfigs[s.tenantId]!==void 0)return s._tenantRecaptchaConfigs[s.tenantId].siteKey}return new Promise(async(o,l)=>{D2(s,{clientType:"CLIENT_TYPE_WEB",version:"RECAPTCHA_ENTERPRISE"}).then(u=>{if(u.recaptchaKey===void 0)l(new Error("recaptcha Enterprise site key undefined"));else{const d=new N2(u);return s.tenantId==null?s._agentRecaptchaConfig=d:s._tenantRecaptchaConfigs[s.tenantId]=d,o(d.siteKey)}}).catch(u=>{l(u)})})}function i(s,o,l){const u=window.grecaptcha;ty(u)?u.enterprise.ready(()=>{u.enterprise.execute(s,{action:e}).then(d=>{o(d)}).catch(()=>{o(ek)})}):l(Error("No reCAPTCHA enterprise script loaded."))}return new Promise((s,o)=>{r(this.auth).then(l=>{if(!n&&ty(window.grecaptcha))i(l,s,o);else{if(typeof window>"u"){o(new Error("RecaptchaVerifier is only supported in browser"));return}let u=Y2();u.length!==0&&(u+=l),mw(u).then(()=>{i(l,s,o)}).catch(d=>{o(d)})}}).catch(l=>{o(l)})})}}async function ay(t,e,n,r=!1){const i=new tk(t);let s;try{s=await i.verify(n)}catch{s=await i.verify(n,!0)}const o=Object.assign({},e);return r?Object.assign(o,{captchaResp:s}):Object.assign(o,{captchaResponse:s}),Object.assign(o,{clientType:"CLIENT_TYPE_WEB"}),Object.assign(o,{recaptchaVersion:"RECAPTCHA_ENTERPRISE"}),o}async function vh(t,e,n,r){var i;if(!((i=t._getRecaptchaConfig())===null||i===void 0)&&i.isProviderEnabled("EMAIL_PASSWORD_PROVIDER")){const s=await ay(t,e,n,n==="getOobCode");return r(t,s)}else return r(t,e).catch(async s=>{if(s.code==="auth/missing-recaptcha-token"){console.log(`${n} is protected by reCAPTCHA Enterprise for this project. Automatically triggering the reCAPTCHA flow and restarting the flow.`);const o=await ay(t,e,n,n==="getOobCode");return r(t,o)}else return Promise.reject(s)})}/**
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
 */function nk(t,e){const n=Ii(t,"auth");if(n.isInitialized()){const i=n.getImmediate(),s=n.getOptions();if(Xo(s,e??{}))return i;un(i,"already-initialized")}return n.initialize({options:e})}function rk(t,e){const n=(e==null?void 0:e.persistence)||[],r=(Array.isArray(n)?n:[n]).map(On);e!=null&&e.errorMap&&t._updateErrorMap(e.errorMap),t._initializeWithPersistence(r,e==null?void 0:e.popupRedirectResolver)}function ik(t,e,n){const r=zr(t);X(r._canInitEmulator,r,"emulator-config-failed"),X(/^https?:\/\//.test(e),r,"invalid-emulator-scheme");const i=!1,s=gw(e),{host:o,port:l}=sk(e),u=l===null?"":`:${l}`;r.config.emulator={url:`${s}//${o}${u}/`},r.settings.appVerificationDisabledForTesting=!0,r.emulatorConfig=Object.freeze({host:o,port:l,protocol:s.replace(":",""),options:Object.freeze({disableWarnings:i})}),ok()}function gw(t){const e=t.indexOf(":");return e<0?"":t.substr(0,e+1)}function sk(t){const e=gw(t),n=/(\/\/)?([^?#/]+)/.exec(t.substr(e.length));if(!n)return{host:"",port:null};const r=n[2].split("@").pop()||"",i=/^(\[[^\]]+\])(:|$)/.exec(r);if(i){const s=i[1];return{host:s,port:ly(r.substr(s.length+1))}}else{const[s,o]=r.split(":");return{host:s,port:ly(o)}}}function ly(t){if(!t)return null;const e=Number(t);return isNaN(e)?null:e}function ok(){function t(){const e=document.createElement("p"),n=e.style;e.innerText="Running in emulator mode. Do not use with production credentials.",n.position="fixed",n.width="100%",n.backgroundColor="#ffffff",n.border=".1em solid #000000",n.color="#b50000",n.bottom="0px",n.left="0px",n.margin="0px",n.zIndex="10000",n.textAlign="center",e.classList.add("firebase-emulator-warning"),document.body.appendChild(e)}typeof console<"u"&&typeof console.info=="function"&&console.info("WARNING: You are using the Auth Emulator, which is intended for local testing only.  Do not use with production credentials."),typeof window<"u"&&typeof document<"u"&&(document.readyState==="loading"?window.addEventListener("DOMContentLoaded",t):t())}/**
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
 */class tp{constructor(e,n){this.providerId=e,this.signInMethod=n}toJSON(){return Ln("not implemented")}_getIdTokenResponse(e){return Ln("not implemented")}_linkToIdToken(e,n){return Ln("not implemented")}_getReauthenticationResolver(e){return Ln("not implemented")}}async function ak(t,e){return Xn(t,"POST","/v1/accounts:signUp",e)}/**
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
 */async function lk(t,e){return _a(t,"POST","/v1/accounts:signInWithPassword",Yn(t,e))}async function uk(t,e){return Xn(t,"POST","/v1/accounts:sendOobCode",Yn(t,e))}async function ck(t,e){return uk(t,e)}/**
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
 */async function dk(t,e){return _a(t,"POST","/v1/accounts:signInWithEmailLink",Yn(t,e))}async function hk(t,e){return _a(t,"POST","/v1/accounts:signInWithEmailLink",Yn(t,e))}/**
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
 */class ta extends tp{constructor(e,n,r,i=null){super("password",r),this._email=e,this._password=n,this._tenantId=i}static _fromEmailAndPassword(e,n){return new ta(e,n,"password")}static _fromEmailAndCode(e,n,r=null){return new ta(e,n,"emailLink",r)}toJSON(){return{email:this._email,password:this._password,signInMethod:this.signInMethod,tenantId:this._tenantId}}static fromJSON(e){const n=typeof e=="string"?JSON.parse(e):e;if(n!=null&&n.email&&(n!=null&&n.password)){if(n.signInMethod==="password")return this._fromEmailAndPassword(n.email,n.password);if(n.signInMethod==="emailLink")return this._fromEmailAndCode(n.email,n.password,n.tenantId)}return null}async _getIdTokenResponse(e){switch(this.signInMethod){case"password":const n={returnSecureToken:!0,email:this._email,password:this._password,clientType:"CLIENT_TYPE_WEB"};return vh(e,n,"signInWithPassword",lk);case"emailLink":return dk(e,{email:this._email,oobCode:this._password});default:un(e,"internal-error")}}async _linkToIdToken(e,n){switch(this.signInMethod){case"password":const r={idToken:n,returnSecureToken:!0,email:this._email,password:this._password,clientType:"CLIENT_TYPE_WEB"};return vh(e,r,"signUpPassword",ak);case"emailLink":return hk(e,{idToken:n,email:this._email,oobCode:this._password});default:un(e,"internal-error")}}_getReauthenticationResolver(e){return this._getIdTokenResponse(e)}}/**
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
 */async function us(t,e){return _a(t,"POST","/v1/accounts:signInWithIdp",Yn(t,e))}/**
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
 */const fk="http://localhost";class pi extends tp{constructor(){super(...arguments),this.pendingToken=null}static _fromParams(e){const n=new pi(e.providerId,e.signInMethod);return e.idToken||e.accessToken?(e.idToken&&(n.idToken=e.idToken),e.accessToken&&(n.accessToken=e.accessToken),e.nonce&&!e.pendingToken&&(n.nonce=e.nonce),e.pendingToken&&(n.pendingToken=e.pendingToken)):e.oauthToken&&e.oauthTokenSecret?(n.accessToken=e.oauthToken,n.secret=e.oauthTokenSecret):un("argument-error"),n}toJSON(){return{idToken:this.idToken,accessToken:this.accessToken,secret:this.secret,nonce:this.nonce,pendingToken:this.pendingToken,providerId:this.providerId,signInMethod:this.signInMethod}}static fromJSON(e){const n=typeof e=="string"?JSON.parse(e):e,{providerId:r,signInMethod:i}=n,s=Yf(n,["providerId","signInMethod"]);if(!r||!i)return null;const o=new pi(r,i);return o.idToken=s.idToken||void 0,o.accessToken=s.accessToken||void 0,o.secret=s.secret,o.nonce=s.nonce,o.pendingToken=s.pendingToken||null,o}_getIdTokenResponse(e){const n=this.buildRequest();return us(e,n)}_linkToIdToken(e,n){const r=this.buildRequest();return r.idToken=n,us(e,r)}_getReauthenticationResolver(e){const n=this.buildRequest();return n.autoCreate=!1,us(e,n)}buildRequest(){const e={requestUri:fk,returnSecureToken:!0};if(this.pendingToken)e.pendingToken=this.pendingToken;else{const n={};this.idToken&&(n.id_token=this.idToken),this.accessToken&&(n.access_token=this.accessToken),this.secret&&(n.oauth_token_secret=this.secret),n.providerId=this.providerId,this.nonce&&!this.pendingToken&&(n.nonce=this.nonce),e.postBody=ya(n)}return e}}/**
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
 */function pk(t){switch(t){case"recoverEmail":return"RECOVER_EMAIL";case"resetPassword":return"PASSWORD_RESET";case"signIn":return"EMAIL_SIGNIN";case"verifyEmail":return"VERIFY_EMAIL";case"verifyAndChangeEmail":return"VERIFY_AND_CHANGE_EMAIL";case"revertSecondFactorAddition":return"REVERT_SECOND_FACTOR_ADDITION";default:return null}}function mk(t){const e=co(ho(t)).link,n=e?co(ho(e)).deep_link_id:null,r=co(ho(t)).deep_link_id;return(r?co(ho(r)).link:null)||r||n||e||t}class np{constructor(e){var n,r,i,s,o,l;const u=co(ho(e)),d=(n=u.apiKey)!==null&&n!==void 0?n:null,p=(r=u.oobCode)!==null&&r!==void 0?r:null,m=pk((i=u.mode)!==null&&i!==void 0?i:null);X(d&&p&&m,"argument-error"),this.apiKey=d,this.operation=m,this.code=p,this.continueUrl=(s=u.continueUrl)!==null&&s!==void 0?s:null,this.languageCode=(o=u.languageCode)!==null&&o!==void 0?o:null,this.tenantId=(l=u.tenantId)!==null&&l!==void 0?l:null}static parseLink(e){const n=mk(e);try{return new np(n)}catch{return null}}}/**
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
 */class Cs{constructor(){this.providerId=Cs.PROVIDER_ID}static credential(e,n){return ta._fromEmailAndPassword(e,n)}static credentialWithLink(e,n){const r=np.parseLink(n);return X(r,"argument-error"),ta._fromEmailAndCode(e,r.code,r.tenantId)}}Cs.PROVIDER_ID="password";Cs.EMAIL_PASSWORD_SIGN_IN_METHOD="password";Cs.EMAIL_LINK_SIGN_IN_METHOD="emailLink";/**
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
 */class yw{constructor(e){this.providerId=e,this.defaultLanguageCode=null,this.customParameters={}}setDefaultLanguage(e){this.defaultLanguageCode=e}setCustomParameters(e){return this.customParameters=e,this}getCustomParameters(){return this.customParameters}}/**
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
 */class wa extends yw{constructor(){super(...arguments),this.scopes=[]}addScope(e){return this.scopes.includes(e)||this.scopes.push(e),this}getScopes(){return[...this.scopes]}}/**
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
 */class dr extends wa{constructor(){super("facebook.com")}static credential(e){return pi._fromParams({providerId:dr.PROVIDER_ID,signInMethod:dr.FACEBOOK_SIGN_IN_METHOD,accessToken:e})}static credentialFromResult(e){return dr.credentialFromTaggedObject(e)}static credentialFromError(e){return dr.credentialFromTaggedObject(e.customData||{})}static credentialFromTaggedObject({_tokenResponse:e}){if(!e||!("oauthAccessToken"in e)||!e.oauthAccessToken)return null;try{return dr.credential(e.oauthAccessToken)}catch{return null}}}dr.FACEBOOK_SIGN_IN_METHOD="facebook.com";dr.PROVIDER_ID="facebook.com";/**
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
 */class hr extends wa{constructor(){super("google.com"),this.addScope("profile")}static credential(e,n){return pi._fromParams({providerId:hr.PROVIDER_ID,signInMethod:hr.GOOGLE_SIGN_IN_METHOD,idToken:e,accessToken:n})}static credentialFromResult(e){return hr.credentialFromTaggedObject(e)}static credentialFromError(e){return hr.credentialFromTaggedObject(e.customData||{})}static credentialFromTaggedObject({_tokenResponse:e}){if(!e)return null;const{oauthIdToken:n,oauthAccessToken:r}=e;if(!n&&!r)return null;try{return hr.credential(n,r)}catch{return null}}}hr.GOOGLE_SIGN_IN_METHOD="google.com";hr.PROVIDER_ID="google.com";/**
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
 */class fr extends wa{constructor(){super("github.com")}static credential(e){return pi._fromParams({providerId:fr.PROVIDER_ID,signInMethod:fr.GITHUB_SIGN_IN_METHOD,accessToken:e})}static credentialFromResult(e){return fr.credentialFromTaggedObject(e)}static credentialFromError(e){return fr.credentialFromTaggedObject(e.customData||{})}static credentialFromTaggedObject({_tokenResponse:e}){if(!e||!("oauthAccessToken"in e)||!e.oauthAccessToken)return null;try{return fr.credential(e.oauthAccessToken)}catch{return null}}}fr.GITHUB_SIGN_IN_METHOD="github.com";fr.PROVIDER_ID="github.com";/**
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
 */class pr extends wa{constructor(){super("twitter.com")}static credential(e,n){return pi._fromParams({providerId:pr.PROVIDER_ID,signInMethod:pr.TWITTER_SIGN_IN_METHOD,oauthToken:e,oauthTokenSecret:n})}static credentialFromResult(e){return pr.credentialFromTaggedObject(e)}static credentialFromError(e){return pr.credentialFromTaggedObject(e.customData||{})}static credentialFromTaggedObject({_tokenResponse:e}){if(!e)return null;const{oauthAccessToken:n,oauthTokenSecret:r}=e;if(!n||!r)return null;try{return pr.credential(n,r)}catch{return null}}}pr.TWITTER_SIGN_IN_METHOD="twitter.com";pr.PROVIDER_ID="twitter.com";/**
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
 */async function gk(t,e){return _a(t,"POST","/v1/accounts:signUp",Yn(t,e))}/**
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
 */class Nr{constructor(e){this.user=e.user,this.providerId=e.providerId,this._tokenResponse=e._tokenResponse,this.operationType=e.operationType}static async _fromIdTokenResponse(e,n,r,i=!1){const s=await Vn._fromIdTokenResponse(e,r,i),o=uy(r);return new Nr({user:s,providerId:o,_tokenResponse:r,operationType:n})}static async _forOperation(e,n,r){await e._updateTokensIfNecessary(r,!0);const i=uy(r);return new Nr({user:e,providerId:i,_tokenResponse:r,operationType:n})}}function uy(t){return t.providerId?t.providerId:"phoneNumber"in t?"phone":null}/**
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
 */async function Ku(t){var e;if(_n(t.app))return Promise.reject(zn(t));const n=zr(t);if(await n._initializationPromise,!((e=n.currentUser)===null||e===void 0)&&e.isAnonymous)return new Nr({user:n.currentUser,providerId:null,operationType:"signIn"});const r=await gk(n,{returnSecureToken:!0}),i=await Nr._fromIdTokenResponse(n,"signIn",r,!0);return await n._updateCurrentUser(i.user),i}/**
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
 */class pu extends hn{constructor(e,n,r,i){var s;super(n.code,n.message),this.operationType=r,this.user=i,Object.setPrototypeOf(this,pu.prototype),this.customData={appName:e.name,tenantId:(s=e.tenantId)!==null&&s!==void 0?s:void 0,_serverResponse:n.customData._serverResponse,operationType:r}}static _fromErrorAndOperation(e,n,r,i){return new pu(e,n,r,i)}}function vw(t,e,n,r){return(e==="reauthenticate"?n._getReauthenticationResolver(t):n._getIdTokenResponse(t)).catch(s=>{throw s.code==="auth/multi-factor-auth-required"?pu._fromErrorAndOperation(t,s,e,r):s})}async function yk(t,e,n=!1){const r=await ea(t,e._linkToIdToken(t.auth,await t.getIdToken()),n);return Nr._forOperation(t,"link",r)}/**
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
 */async function vk(t,e,n=!1){const{auth:r}=t;if(_n(r.app))return Promise.reject(zn(r));const i="reauthenticate";try{const s=await ea(t,vw(r,i,e,t),n);X(s.idToken,r,"internal-error");const o=Zf(s.idToken);X(o,r,"internal-error");const{sub:l}=o;return X(t.uid===l,r,"user-mismatch"),Nr._forOperation(t,i,s)}catch(s){throw(s==null?void 0:s.code)==="auth/user-not-found"&&un(r,"user-mismatch"),s}}/**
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
 */async function _w(t,e,n=!1){if(_n(t.app))return Promise.reject(zn(t));const r="signIn",i=await vw(t,r,e),s=await Nr._fromIdTokenResponse(t,r,i);return n||await t._updateCurrentUser(s.user),s}async function _k(t,e){return _w(zr(t),e)}/**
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
 */async function wk(t){const e=zr(t);e._getPasswordPolicyInternal()&&await e._updatePasswordPolicy()}async function xk(t,e,n){const r=zr(t);await vh(r,{requestType:"PASSWORD_RESET",email:e,clientType:"CLIENT_TYPE_WEB"},"getOobCode",ck)}function ww(t,e,n){return _n(t.app)?Promise.reject(zn(t)):_k(Re(t),Cs.credential(e,n)).catch(async r=>{throw r.code==="auth/password-does-not-meet-requirements"&&wk(t),r})}function Ek(t,e,n,r){return Re(t).onIdTokenChanged(e,n,r)}function Ik(t,e,n){return Re(t).beforeAuthStateChanged(e,n)}function Tk(t,e,n,r){return Re(t).onAuthStateChanged(e,n,r)}function Sk(t){return Re(t).signOut()}const mu="__sak";/**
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
 */class xw{constructor(e,n){this.storageRetriever=e,this.type=n}_isAvailable(){try{return this.storage?(this.storage.setItem(mu,"1"),this.storage.removeItem(mu),Promise.resolve(!0)):Promise.resolve(!1)}catch{return Promise.resolve(!1)}}_set(e,n){return this.storage.setItem(e,JSON.stringify(n)),Promise.resolve()}_get(e){const n=this.storage.getItem(e);return Promise.resolve(n?JSON.parse(n):null)}_remove(e){return this.storage.removeItem(e),Promise.resolve()}get storage(){return this.storageRetriever()}}/**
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
 */const kk=1e3,Ak=10;class Ew extends xw{constructor(){super(()=>window.localStorage,"LOCAL"),this.boundEventHandler=(e,n)=>this.onStorageEvent(e,n),this.listeners={},this.localCache={},this.pollTimer=null,this.fallbackToPolling=fw(),this._shouldAllowMigration=!0}forAllChangedKeys(e){for(const n of Object.keys(this.listeners)){const r=this.storage.getItem(n),i=this.localCache[n];r!==i&&e(n,i,r)}}onStorageEvent(e,n=!1){if(!e.key){this.forAllChangedKeys((o,l,u)=>{this.notifyListeners(o,u)});return}const r=e.key;n?this.detachListener():this.stopPolling();const i=()=>{const o=this.storage.getItem(r);!n&&this.localCache[r]===o||this.notifyListeners(r,o)},s=this.storage.getItem(r);$2()&&s!==e.newValue&&e.newValue!==e.oldValue?setTimeout(i,Ak):i()}notifyListeners(e,n){this.localCache[e]=n;const r=this.listeners[e];if(r)for(const i of Array.from(r))i(n&&JSON.parse(n))}startPolling(){this.stopPolling(),this.pollTimer=setInterval(()=>{this.forAllChangedKeys((e,n,r)=>{this.onStorageEvent(new StorageEvent("storage",{key:e,oldValue:n,newValue:r}),!0)})},kk)}stopPolling(){this.pollTimer&&(clearInterval(this.pollTimer),this.pollTimer=null)}attachListener(){window.addEventListener("storage",this.boundEventHandler)}detachListener(){window.removeEventListener("storage",this.boundEventHandler)}_addListener(e,n){Object.keys(this.listeners).length===0&&(this.fallbackToPolling?this.startPolling():this.attachListener()),this.listeners[e]||(this.listeners[e]=new Set,this.localCache[e]=this.storage.getItem(e)),this.listeners[e].add(n)}_removeListener(e,n){this.listeners[e]&&(this.listeners[e].delete(n),this.listeners[e].size===0&&delete this.listeners[e]),Object.keys(this.listeners).length===0&&(this.detachListener(),this.stopPolling())}async _set(e,n){await super._set(e,n),this.localCache[e]=JSON.stringify(n)}async _get(e){const n=await super._get(e);return this.localCache[e]=JSON.stringify(n),n}async _remove(e){await super._remove(e),delete this.localCache[e]}}Ew.type="LOCAL";const bk=Ew;/**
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
 */class Iw extends xw{constructor(){super(()=>window.sessionStorage,"SESSION")}_addListener(e,n){}_removeListener(e,n){}}Iw.type="SESSION";const Tw=Iw;/**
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
 */function Ck(t){return Promise.all(t.map(async e=>{try{return{fulfilled:!0,value:await e}}catch(n){return{fulfilled:!1,reason:n}}}))}/**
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
 */class Gu{constructor(e){this.eventTarget=e,this.handlersMap={},this.boundEventHandler=this.handleEvent.bind(this)}static _getInstance(e){const n=this.receivers.find(i=>i.isListeningto(e));if(n)return n;const r=new Gu(e);return this.receivers.push(r),r}isListeningto(e){return this.eventTarget===e}async handleEvent(e){const n=e,{eventId:r,eventType:i,data:s}=n.data,o=this.handlersMap[i];if(!(o!=null&&o.size))return;n.ports[0].postMessage({status:"ack",eventId:r,eventType:i});const l=Array.from(o).map(async d=>d(n.origin,s)),u=await Ck(l);n.ports[0].postMessage({status:"done",eventId:r,eventType:i,response:u})}_subscribe(e,n){Object.keys(this.handlersMap).length===0&&this.eventTarget.addEventListener("message",this.boundEventHandler),this.handlersMap[e]||(this.handlersMap[e]=new Set),this.handlersMap[e].add(n)}_unsubscribe(e,n){this.handlersMap[e]&&n&&this.handlersMap[e].delete(n),(!n||this.handlersMap[e].size===0)&&delete this.handlersMap[e],Object.keys(this.handlersMap).length===0&&this.eventTarget.removeEventListener("message",this.boundEventHandler)}}Gu.receivers=[];/**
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
 */function rp(t="",e=10){let n="";for(let r=0;r<e;r++)n+=Math.floor(Math.random()*10);return t+n}/**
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
 */class Rk{constructor(e){this.target=e,this.handlers=new Set}removeMessageHandler(e){e.messageChannel&&(e.messageChannel.port1.removeEventListener("message",e.onMessage),e.messageChannel.port1.close()),this.handlers.delete(e)}async _send(e,n,r=50){const i=typeof MessageChannel<"u"?new MessageChannel:null;if(!i)throw new Error("connection_unavailable");let s,o;return new Promise((l,u)=>{const d=rp("",20);i.port1.start();const p=setTimeout(()=>{u(new Error("unsupported_event"))},r);o={messageChannel:i,onMessage(m){const v=m;if(v.data.eventId===d)switch(v.data.status){case"ack":clearTimeout(p),s=setTimeout(()=>{u(new Error("timeout"))},3e3);break;case"done":clearTimeout(s),l(v.data.response);break;default:clearTimeout(p),clearTimeout(s),u(new Error("invalid_response"));break}}},this.handlers.add(o),i.port1.addEventListener("message",o.onMessage),this.target.postMessage({eventType:e,eventId:d,data:n},[i.port2])}).finally(()=>{o&&this.removeMessageHandler(o)})}}/**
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
 */function In(){return window}function Pk(t){In().location.href=t}/**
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
 */function Sw(){return typeof In().WorkerGlobalScope<"u"&&typeof In().importScripts=="function"}async function Nk(){if(!(navigator!=null&&navigator.serviceWorker))return null;try{return(await navigator.serviceWorker.ready).active}catch{return null}}function Dk(){var t;return((t=navigator==null?void 0:navigator.serviceWorker)===null||t===void 0?void 0:t.controller)||null}function jk(){return Sw()?self:null}/**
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
 */const kw="firebaseLocalStorageDb",Mk=1,gu="firebaseLocalStorage",Aw="fbase_key";class xa{constructor(e){this.request=e}toPromise(){return new Promise((e,n)=>{this.request.addEventListener("success",()=>{e(this.request.result)}),this.request.addEventListener("error",()=>{n(this.request.error)})})}}function Qu(t,e){return t.transaction([gu],e?"readwrite":"readonly").objectStore(gu)}function Lk(){const t=indexedDB.deleteDatabase(kw);return new xa(t).toPromise()}function _h(){const t=indexedDB.open(kw,Mk);return new Promise((e,n)=>{t.addEventListener("error",()=>{n(t.error)}),t.addEventListener("upgradeneeded",()=>{const r=t.result;try{r.createObjectStore(gu,{keyPath:Aw})}catch(i){n(i)}}),t.addEventListener("success",async()=>{const r=t.result;r.objectStoreNames.contains(gu)?e(r):(r.close(),await Lk(),e(await _h()))})})}async function cy(t,e,n){const r=Qu(t,!0).put({[Aw]:e,value:n});return new xa(r).toPromise()}async function Vk(t,e){const n=Qu(t,!1).get(e),r=await new xa(n).toPromise();return r===void 0?null:r.value}function dy(t,e){const n=Qu(t,!0).delete(e);return new xa(n).toPromise()}const Ok=800,Fk=3;class bw{constructor(){this.type="LOCAL",this._shouldAllowMigration=!0,this.listeners={},this.localCache={},this.pollTimer=null,this.pendingWrites=0,this.receiver=null,this.sender=null,this.serviceWorkerReceiverAvailable=!1,this.activeServiceWorker=null,this._workerInitializationPromise=this.initializeServiceWorkerMessaging().then(()=>{},()=>{})}async _openDb(){return this.db?this.db:(this.db=await _h(),this.db)}async _withRetries(e){let n=0;for(;;)try{const r=await this._openDb();return await e(r)}catch(r){if(n++>Fk)throw r;this.db&&(this.db.close(),this.db=void 0)}}async initializeServiceWorkerMessaging(){return Sw()?this.initializeReceiver():this.initializeSender()}async initializeReceiver(){this.receiver=Gu._getInstance(jk()),this.receiver._subscribe("keyChanged",async(e,n)=>({keyProcessed:(await this._poll()).includes(n.key)})),this.receiver._subscribe("ping",async(e,n)=>["keyChanged"])}async initializeSender(){var e,n;if(this.activeServiceWorker=await Nk(),!this.activeServiceWorker)return;this.sender=new Rk(this.activeServiceWorker);const r=await this.sender._send("ping",{},800);r&&!((e=r[0])===null||e===void 0)&&e.fulfilled&&!((n=r[0])===null||n===void 0)&&n.value.includes("keyChanged")&&(this.serviceWorkerReceiverAvailable=!0)}async notifyServiceWorker(e){if(!(!this.sender||!this.activeServiceWorker||Dk()!==this.activeServiceWorker))try{await this.sender._send("keyChanged",{key:e},this.serviceWorkerReceiverAvailable?800:50)}catch{}}async _isAvailable(){try{if(!indexedDB)return!1;const e=await _h();return await cy(e,mu,"1"),await dy(e,mu),!0}catch{}return!1}async _withPendingWrite(e){this.pendingWrites++;try{await e()}finally{this.pendingWrites--}}async _set(e,n){return this._withPendingWrite(async()=>(await this._withRetries(r=>cy(r,e,n)),this.localCache[e]=n,this.notifyServiceWorker(e)))}async _get(e){const n=await this._withRetries(r=>Vk(r,e));return this.localCache[e]=n,n}async _remove(e){return this._withPendingWrite(async()=>(await this._withRetries(n=>dy(n,e)),delete this.localCache[e],this.notifyServiceWorker(e)))}async _poll(){const e=await this._withRetries(i=>{const s=Qu(i,!1).getAll();return new xa(s).toPromise()});if(!e)return[];if(this.pendingWrites!==0)return[];const n=[],r=new Set;if(e.length!==0)for(const{fbase_key:i,value:s}of e)r.add(i),JSON.stringify(this.localCache[i])!==JSON.stringify(s)&&(this.notifyListeners(i,s),n.push(i));for(const i of Object.keys(this.localCache))this.localCache[i]&&!r.has(i)&&(this.notifyListeners(i,null),n.push(i));return n}notifyListeners(e,n){this.localCache[e]=n;const r=this.listeners[e];if(r)for(const i of Array.from(r))i(n)}startPolling(){this.stopPolling(),this.pollTimer=setInterval(async()=>this._poll(),Ok)}stopPolling(){this.pollTimer&&(clearInterval(this.pollTimer),this.pollTimer=null)}_addListener(e,n){Object.keys(this.listeners).length===0&&this.startPolling(),this.listeners[e]||(this.listeners[e]=new Set,this._get(e)),this.listeners[e].add(n)}_removeListener(e,n){this.listeners[e]&&(this.listeners[e].delete(n),this.listeners[e].size===0&&delete this.listeners[e]),Object.keys(this.listeners).length===0&&this.stopPolling()}}bw.type="LOCAL";const zk=bw;new va(3e4,6e4);/**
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
 */function Uk(t,e){return e?On(e):(X(t._popupRedirectResolver,t,"argument-error"),t._popupRedirectResolver)}/**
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
 */class ip extends tp{constructor(e){super("custom","custom"),this.params=e}_getIdTokenResponse(e){return us(e,this._buildIdpRequest())}_linkToIdToken(e,n){return us(e,this._buildIdpRequest(n))}_getReauthenticationResolver(e){return us(e,this._buildIdpRequest())}_buildIdpRequest(e){const n={requestUri:this.params.requestUri,sessionId:this.params.sessionId,postBody:this.params.postBody,tenantId:this.params.tenantId,pendingToken:this.params.pendingToken,returnSecureToken:!0,returnIdpCredential:!0};return e&&(n.idToken=e),n}}function Bk(t){return _w(t.auth,new ip(t),t.bypassAuthState)}function $k(t){const{auth:e,user:n}=t;return X(n,e,"internal-error"),vk(n,new ip(t),t.bypassAuthState)}async function Wk(t){const{auth:e,user:n}=t;return X(n,e,"internal-error"),yk(n,new ip(t),t.bypassAuthState)}/**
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
 */class Cw{constructor(e,n,r,i,s=!1){this.auth=e,this.resolver=r,this.user=i,this.bypassAuthState=s,this.pendingPromise=null,this.eventManager=null,this.filter=Array.isArray(n)?n:[n]}execute(){return new Promise(async(e,n)=>{this.pendingPromise={resolve:e,reject:n};try{this.eventManager=await this.resolver._initialize(this.auth),await this.onExecution(),this.eventManager.registerConsumer(this)}catch(r){this.reject(r)}})}async onAuthEvent(e){const{urlResponse:n,sessionId:r,postBody:i,tenantId:s,error:o,type:l}=e;if(o){this.reject(o);return}const u={auth:this.auth,requestUri:n,sessionId:r,tenantId:s||void 0,postBody:i||void 0,user:this.user,bypassAuthState:this.bypassAuthState};try{this.resolve(await this.getIdpTask(l)(u))}catch(d){this.reject(d)}}onError(e){this.reject(e)}getIdpTask(e){switch(e){case"signInViaPopup":case"signInViaRedirect":return Bk;case"linkViaPopup":case"linkViaRedirect":return Wk;case"reauthViaPopup":case"reauthViaRedirect":return $k;default:un(this.auth,"internal-error")}}resolve(e){qn(this.pendingPromise,"Pending promise was never set"),this.pendingPromise.resolve(e),this.unregisterAndCleanUp()}reject(e){qn(this.pendingPromise,"Pending promise was never set"),this.pendingPromise.reject(e),this.unregisterAndCleanUp()}unregisterAndCleanUp(){this.eventManager&&this.eventManager.unregisterConsumer(this),this.pendingPromise=null,this.cleanUp()}}/**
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
 */const Hk=new va(2e3,1e4);class Zi extends Cw{constructor(e,n,r,i,s){super(e,n,i,s),this.provider=r,this.authWindow=null,this.pollId=null,Zi.currentPopupAction&&Zi.currentPopupAction.cancel(),Zi.currentPopupAction=this}async executeNotNull(){const e=await this.execute();return X(e,this.auth,"internal-error"),e}async onExecution(){qn(this.filter.length===1,"Popup operations only handle one event");const e=rp();this.authWindow=await this.resolver._openPopup(this.auth,this.provider,this.filter[0],e),this.authWindow.associatedEvent=e,this.resolver._originValidation(this.auth).catch(n=>{this.reject(n)}),this.resolver._isIframeWebStorageSupported(this.auth,n=>{n||this.reject(En(this.auth,"web-storage-unsupported"))}),this.pollUserCancellation()}get eventId(){var e;return((e=this.authWindow)===null||e===void 0?void 0:e.associatedEvent)||null}cancel(){this.reject(En(this.auth,"cancelled-popup-request"))}cleanUp(){this.authWindow&&this.authWindow.close(),this.pollId&&window.clearTimeout(this.pollId),this.authWindow=null,this.pollId=null,Zi.currentPopupAction=null}pollUserCancellation(){const e=()=>{var n,r;if(!((r=(n=this.authWindow)===null||n===void 0?void 0:n.window)===null||r===void 0)&&r.closed){this.pollId=window.setTimeout(()=>{this.pollId=null,this.reject(En(this.auth,"popup-closed-by-user"))},8e3);return}this.pollId=window.setTimeout(e,Hk.get())};e()}}Zi.currentPopupAction=null;/**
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
 */const qk="pendingRedirect",jl=new Map;class Kk extends Cw{constructor(e,n,r=!1){super(e,["signInViaRedirect","linkViaRedirect","reauthViaRedirect","unknown"],n,void 0,r),this.eventId=null}async execute(){let e=jl.get(this.auth._key());if(!e){try{const r=await Gk(this.resolver,this.auth)?await super.execute():null;e=()=>Promise.resolve(r)}catch(n){e=()=>Promise.reject(n)}jl.set(this.auth._key(),e)}return this.bypassAuthState||jl.set(this.auth._key(),()=>Promise.resolve(null)),e()}async onAuthEvent(e){if(e.type==="signInViaRedirect")return super.onAuthEvent(e);if(e.type==="unknown"){this.resolve(null);return}if(e.eventId){const n=await this.auth._redirectUserForId(e.eventId);if(n)return this.user=n,super.onAuthEvent(e);this.resolve(null)}}async onExecution(){}cleanUp(){}}async function Gk(t,e){const n=Xk(e),r=Yk(t);if(!await r._isAvailable())return!1;const i=await r._get(n)==="true";return await r._remove(n),i}function Qk(t,e){jl.set(t._key(),e)}function Yk(t){return On(t._redirectPersistence)}function Xk(t){return Dl(qk,t.config.apiKey,t.name)}async function Jk(t,e,n=!1){if(_n(t.app))return Promise.reject(zn(t));const r=zr(t),i=Uk(r,e),o=await new Kk(r,i,n).execute();return o&&!n&&(delete o.user._redirectEventId,await r._persistUserIfCurrent(o.user),await r._setRedirectUser(null,e)),o}/**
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
 */const Zk=10*60*1e3;class eA{constructor(e){this.auth=e,this.cachedEventUids=new Set,this.consumers=new Set,this.queuedRedirectEvent=null,this.hasHandledPotentialRedirect=!1,this.lastProcessedEventTime=Date.now()}registerConsumer(e){this.consumers.add(e),this.queuedRedirectEvent&&this.isEventForConsumer(this.queuedRedirectEvent,e)&&(this.sendToConsumer(this.queuedRedirectEvent,e),this.saveEventToCache(this.queuedRedirectEvent),this.queuedRedirectEvent=null)}unregisterConsumer(e){this.consumers.delete(e)}onEvent(e){if(this.hasEventBeenHandled(e))return!1;let n=!1;return this.consumers.forEach(r=>{this.isEventForConsumer(e,r)&&(n=!0,this.sendToConsumer(e,r),this.saveEventToCache(e))}),this.hasHandledPotentialRedirect||!tA(e)||(this.hasHandledPotentialRedirect=!0,n||(this.queuedRedirectEvent=e,n=!0)),n}sendToConsumer(e,n){var r;if(e.error&&!Rw(e)){const i=((r=e.error.code)===null||r===void 0?void 0:r.split("auth/")[1])||"internal-error";n.onError(En(this.auth,i))}else n.onAuthEvent(e)}isEventForConsumer(e,n){const r=n.eventId===null||!!e.eventId&&e.eventId===n.eventId;return n.filter.includes(e.type)&&r}hasEventBeenHandled(e){return Date.now()-this.lastProcessedEventTime>=Zk&&this.cachedEventUids.clear(),this.cachedEventUids.has(hy(e))}saveEventToCache(e){this.cachedEventUids.add(hy(e)),this.lastProcessedEventTime=Date.now()}}function hy(t){return[t.type,t.eventId,t.sessionId,t.tenantId].filter(e=>e).join("-")}function Rw({type:t,error:e}){return t==="unknown"&&(e==null?void 0:e.code)==="auth/no-auth-event"}function tA(t){switch(t.type){case"signInViaRedirect":case"linkViaRedirect":case"reauthViaRedirect":return!0;case"unknown":return Rw(t);default:return!1}}/**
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
 */async function nA(t,e={}){return Xn(t,"GET","/v1/projects",e)}/**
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
 */const rA=/^\d{1,3}\.\d{1,3}\.\d{1,3}\.\d{1,3}$/,iA=/^https?/;async function sA(t){if(t.config.emulator)return;const{authorizedDomains:e}=await nA(t);for(const n of e)try{if(oA(n))return}catch{}un(t,"unauthorized-domain")}function oA(t){const e=gh(),{protocol:n,hostname:r}=new URL(e);if(t.startsWith("chrome-extension://")){const o=new URL(t);return o.hostname===""&&r===""?n==="chrome-extension:"&&t.replace("chrome-extension://","")===e.replace("chrome-extension://",""):n==="chrome-extension:"&&o.hostname===r}if(!iA.test(n))return!1;if(rA.test(t))return r===t;const i=t.replace(/\./g,"\\.");return new RegExp("^(.+\\."+i+"|"+i+")$","i").test(r)}/**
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
 */const aA=new va(3e4,6e4);function fy(){const t=In().___jsl;if(t!=null&&t.H){for(const e of Object.keys(t.H))if(t.H[e].r=t.H[e].r||[],t.H[e].L=t.H[e].L||[],t.H[e].r=[...t.H[e].L],t.CP)for(let n=0;n<t.CP.length;n++)t.CP[n]=null}}function lA(t){return new Promise((e,n)=>{var r,i,s;function o(){fy(),gapi.load("gapi.iframes",{callback:()=>{e(gapi.iframes.getContext())},ontimeout:()=>{fy(),n(En(t,"network-request-failed"))},timeout:aA.get()})}if(!((i=(r=In().gapi)===null||r===void 0?void 0:r.iframes)===null||i===void 0)&&i.Iframe)e(gapi.iframes.getContext());else if(!((s=In().gapi)===null||s===void 0)&&s.load)o();else{const l=J2("iframefcb");return In()[l]=()=>{gapi.load?o():n(En(t,"network-request-failed"))},mw(`${X2()}?onload=${l}`).catch(u=>n(u))}}).catch(e=>{throw Ml=null,e})}let Ml=null;function uA(t){return Ml=Ml||lA(t),Ml}/**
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
 */const cA=new va(5e3,15e3),dA="__/auth/iframe",hA="emulator/auth/iframe",fA={style:{position:"absolute",top:"-100px",width:"1px",height:"1px"},"aria-hidden":"true",tabindex:"-1"},pA=new Map([["identitytoolkit.googleapis.com","p"],["staging-identitytoolkit.sandbox.googleapis.com","s"],["test-identitytoolkit.sandbox.googleapis.com","t"]]);function mA(t){const e=t.config;X(e.authDomain,t,"auth-domain-config-required");const n=e.emulator?Jf(e,hA):`https://${t.config.authDomain}/${dA}`,r={apiKey:e.apiKey,appName:t.name,v:bs},i=pA.get(t.config.apiHost);i&&(r.eid=i);const s=t._getFrameworks();return s.length&&(r.fw=s.join(",")),`${n}?${ya(r).slice(1)}`}async function gA(t){const e=await uA(t),n=In().gapi;return X(n,t,"internal-error"),e.open({where:document.body,url:mA(t),messageHandlersFilter:n.iframes.CROSS_ORIGIN_IFRAMES_FILTER,attributes:fA,dontclear:!0},r=>new Promise(async(i,s)=>{await r.restyle({setHideOnLeave:!1});const o=En(t,"network-request-failed"),l=In().setTimeout(()=>{s(o)},cA.get());function u(){In().clearTimeout(l),i(r)}r.ping(u).then(u,()=>{s(o)})}))}/**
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
 */const yA={location:"yes",resizable:"yes",statusbar:"yes",toolbar:"no"},vA=500,_A=600,wA="_blank",xA="http://localhost";class py{constructor(e){this.window=e,this.associatedEvent=null}close(){if(this.window)try{this.window.close()}catch{}}}function EA(t,e,n,r=vA,i=_A){const s=Math.max((window.screen.availHeight-i)/2,0).toString(),o=Math.max((window.screen.availWidth-r)/2,0).toString();let l="";const u=Object.assign(Object.assign({},yA),{width:r.toString(),height:i.toString(),top:s,left:o}),d=vt().toLowerCase();n&&(l=lw(d)?wA:n),ow(d)&&(e=e||xA,u.scrollbars="yes");const p=Object.entries(u).reduce((v,[T,b])=>`${v}${T}=${b},`,"");if(B2(d)&&l!=="_self")return IA(e||"",l),new py(null);const m=window.open(e||"",l,p);X(m,t,"popup-blocked");try{m.focus()}catch{}return new py(m)}function IA(t,e){const n=document.createElement("a");n.href=t,n.target=e;const r=document.createEvent("MouseEvent");r.initMouseEvent("click",!0,!0,window,1,0,0,0,0,!1,!1,!1,!1,1,null),n.dispatchEvent(r)}/**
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
 */const TA="__/auth/handler",SA="emulator/auth/handler",kA=encodeURIComponent("fac");async function my(t,e,n,r,i,s){X(t.config.authDomain,t,"auth-domain-config-required"),X(t.config.apiKey,t,"invalid-api-key");const o={apiKey:t.config.apiKey,appName:t.name,authType:n,redirectUrl:r,v:bs,eventId:i};if(e instanceof yw){e.setDefaultLanguage(t.languageCode),o.providerId=e.providerId||"",aS(e.getCustomParameters())||(o.customParameters=JSON.stringify(e.getCustomParameters()));for(const[p,m]of Object.entries({}))o[p]=m}if(e instanceof wa){const p=e.getScopes().filter(m=>m!=="");p.length>0&&(o.scopes=p.join(","))}t.tenantId&&(o.tid=t.tenantId);const l=o;for(const p of Object.keys(l))l[p]===void 0&&delete l[p];const u=await t._getAppCheckToken(),d=u?`#${kA}=${encodeURIComponent(u)}`:"";return`${AA(t)}?${ya(l).slice(1)}${d}`}function AA({config:t}){return t.emulator?Jf(t,SA):`https://${t.authDomain}/${TA}`}/**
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
 */const ld="webStorageSupport";class bA{constructor(){this.eventManagers={},this.iframes={},this.originValidationPromises={},this._redirectPersistence=Tw,this._completeRedirectFn=Jk,this._overrideRedirectResult=Qk}async _openPopup(e,n,r,i){var s;qn((s=this.eventManagers[e._key()])===null||s===void 0?void 0:s.manager,"_initialize() not called before _openPopup()");const o=await my(e,n,r,gh(),i);return EA(e,o,rp())}async _openRedirect(e,n,r,i){await this._originValidation(e);const s=await my(e,n,r,gh(),i);return Pk(s),new Promise(()=>{})}_initialize(e){const n=e._key();if(this.eventManagers[n]){const{manager:i,promise:s}=this.eventManagers[n];return i?Promise.resolve(i):(qn(s,"If manager is not set, promise should be"),s)}const r=this.initAndGetManager(e);return this.eventManagers[n]={promise:r},r.catch(()=>{delete this.eventManagers[n]}),r}async initAndGetManager(e){const n=await gA(e),r=new eA(e);return n.register("authEvent",i=>(X(i==null?void 0:i.authEvent,e,"invalid-auth-event"),{status:r.onEvent(i.authEvent)?"ACK":"ERROR"}),gapi.iframes.CROSS_ORIGIN_IFRAMES_FILTER),this.eventManagers[e._key()]={manager:r},this.iframes[e._key()]=n,r}_isIframeWebStorageSupported(e,n){this.iframes[e._key()].send(ld,{type:ld},i=>{var s;const o=(s=i==null?void 0:i[0])===null||s===void 0?void 0:s[ld];o!==void 0&&n(!!o),un(e,"internal-error")},gapi.iframes.CROSS_ORIGIN_IFRAMES_FILTER)}_originValidation(e){const n=e._key();return this.originValidationPromises[n]||(this.originValidationPromises[n]=sA(e)),this.originValidationPromises[n]}get _shouldInitProactively(){return fw()||aw()||ep()}}const CA=bA;var gy="@firebase/auth",yy="1.7.9";/**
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
 */class RA{constructor(e){this.auth=e,this.internalListeners=new Map}getUid(){var e;return this.assertAuthConfigured(),((e=this.auth.currentUser)===null||e===void 0?void 0:e.uid)||null}async getToken(e){return this.assertAuthConfigured(),await this.auth._initializationPromise,this.auth.currentUser?{accessToken:await this.auth.currentUser.getIdToken(e)}:null}addAuthTokenListener(e){if(this.assertAuthConfigured(),this.internalListeners.has(e))return;const n=this.auth.onIdTokenChanged(r=>{e((r==null?void 0:r.stsTokenManager.accessToken)||null)});this.internalListeners.set(e,n),this.updateProactiveRefresh()}removeAuthTokenListener(e){this.assertAuthConfigured();const n=this.internalListeners.get(e);n&&(this.internalListeners.delete(e),n(),this.updateProactiveRefresh())}assertAuthConfigured(){X(this.auth._initializationPromise,"dependent-sdk-initialized-before-auth")}updateProactiveRefresh(){this.internalListeners.size>0?this.auth._startProactiveRefresh():this.auth._stopProactiveRefresh()}}/**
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
 */function PA(t){switch(t){case"Node":return"node";case"ReactNative":return"rn";case"Worker":return"webworker";case"Cordova":return"cordova";case"WebExtension":return"web-extension";default:return}}function NA(t){kn(new ln("auth",(e,{options:n})=>{const r=e.getProvider("app").getImmediate(),i=e.getProvider("heartbeat"),s=e.getProvider("app-check-internal"),{apiKey:o,authDomain:l}=r.options;X(o&&!o.includes(":"),"invalid-api-key",{appName:r.name});const u={apiKey:o,authDomain:l,clientPlatform:t,apiHost:"identitytoolkit.googleapis.com",tokenApiHost:"securetoken.googleapis.com",apiScheme:"https",sdkClientVersion:pw(t)},d=new G2(r,i,s,u);return rk(d,n),d},"PUBLIC").setInstantiationMode("EXPLICIT").setInstanceCreatedCallback((e,n,r)=>{e.getProvider("auth-internal").initialize()})),kn(new ln("auth-internal",e=>{const n=zr(e.getProvider("auth").getImmediate());return(r=>new RA(r))(n)},"PRIVATE").setInstantiationMode("EXPLICIT")),Kt(gy,yy,PA(t)),Kt(gy,yy,"esm2017")}/**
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
 */const DA=5*60,jA=$0("authIdTokenMaxAge")||DA;let vy=null;const MA=t=>async e=>{const n=e&&await e.getIdTokenResult(),r=n&&(new Date().getTime()-Date.parse(n.issuedAtTime))/1e3;if(r&&r>jA)return;const i=n==null?void 0:n.token;vy!==i&&(vy=i,await fetch(t,{method:i?"POST":"DELETE",headers:i?{Authorization:`Bearer ${i}`}:{}}))};function LA(t=Qf()){const e=Ii(t,"auth");if(e.isInitialized())return e.getImmediate();const n=nk(t,{popupRedirectResolver:CA,persistence:[zk,bk,Tw]}),r=$0("authTokenSyncURL");if(r&&typeof isSecureContext=="boolean"&&isSecureContext){const s=new URL(r,location.origin);if(location.origin===s.origin){const o=MA(s.toString());Ik(n,o,()=>o(n.currentUser)),Ek(n,l=>o(l))}}const i=U0("auth");return i&&ik(n,`http://${i}`),n}function VA(){var t,e;return(e=(t=document.getElementsByTagName("head"))===null||t===void 0?void 0:t[0])!==null&&e!==void 0?e:document}Q2({loadJS(t){return new Promise((e,n)=>{const r=document.createElement("script");r.setAttribute("src",t),r.onload=e,r.onerror=i=>{const s=En("internal-error");s.customData=i,n(s)},r.type="text/javascript",r.charset="UTF-8",VA().appendChild(r)})},gapiScript:"https://apis.google.com/js/api.js",recaptchaV2Script:"https://www.google.com/recaptcha/api.js",recaptchaEnterpriseScript:"https://www.google.com/recaptcha/enterprise.js?render="});NA("Browser");var _y=typeof globalThis<"u"?globalThis:typeof window<"u"?window:typeof global<"u"?global:typeof self<"u"?self:{};/** @license
Copyright The Closure Library Authors.
SPDX-License-Identifier: Apache-2.0
*/var li,Pw;(function(){var t;/** @license

 Copyright The Closure Library Authors.
 SPDX-License-Identifier: Apache-2.0
*/function e(w,g){function _(){}_.prototype=g.prototype,w.D=g.prototype,w.prototype=new _,w.prototype.constructor=w,w.C=function(E,A,R){for(var S=Array(arguments.length-2),Je=2;Je<arguments.length;Je++)S[Je-2]=arguments[Je];return g.prototype[A].apply(E,S)}}function n(){this.blockSize=-1}function r(){this.blockSize=-1,this.blockSize=64,this.g=Array(4),this.B=Array(this.blockSize),this.o=this.h=0,this.s()}e(r,n),r.prototype.s=function(){this.g[0]=1732584193,this.g[1]=4023233417,this.g[2]=2562383102,this.g[3]=271733878,this.o=this.h=0};function i(w,g,_){_||(_=0);var E=Array(16);if(typeof g=="string")for(var A=0;16>A;++A)E[A]=g.charCodeAt(_++)|g.charCodeAt(_++)<<8|g.charCodeAt(_++)<<16|g.charCodeAt(_++)<<24;else for(A=0;16>A;++A)E[A]=g[_++]|g[_++]<<8|g[_++]<<16|g[_++]<<24;g=w.g[0],_=w.g[1],A=w.g[2];var R=w.g[3],S=g+(R^_&(A^R))+E[0]+3614090360&4294967295;g=_+(S<<7&4294967295|S>>>25),S=R+(A^g&(_^A))+E[1]+3905402710&4294967295,R=g+(S<<12&4294967295|S>>>20),S=A+(_^R&(g^_))+E[2]+606105819&4294967295,A=R+(S<<17&4294967295|S>>>15),S=_+(g^A&(R^g))+E[3]+3250441966&4294967295,_=A+(S<<22&4294967295|S>>>10),S=g+(R^_&(A^R))+E[4]+4118548399&4294967295,g=_+(S<<7&4294967295|S>>>25),S=R+(A^g&(_^A))+E[5]+1200080426&4294967295,R=g+(S<<12&4294967295|S>>>20),S=A+(_^R&(g^_))+E[6]+2821735955&4294967295,A=R+(S<<17&4294967295|S>>>15),S=_+(g^A&(R^g))+E[7]+4249261313&4294967295,_=A+(S<<22&4294967295|S>>>10),S=g+(R^_&(A^R))+E[8]+1770035416&4294967295,g=_+(S<<7&4294967295|S>>>25),S=R+(A^g&(_^A))+E[9]+2336552879&4294967295,R=g+(S<<12&4294967295|S>>>20),S=A+(_^R&(g^_))+E[10]+4294925233&4294967295,A=R+(S<<17&4294967295|S>>>15),S=_+(g^A&(R^g))+E[11]+2304563134&4294967295,_=A+(S<<22&4294967295|S>>>10),S=g+(R^_&(A^R))+E[12]+1804603682&4294967295,g=_+(S<<7&4294967295|S>>>25),S=R+(A^g&(_^A))+E[13]+4254626195&4294967295,R=g+(S<<12&4294967295|S>>>20),S=A+(_^R&(g^_))+E[14]+2792965006&4294967295,A=R+(S<<17&4294967295|S>>>15),S=_+(g^A&(R^g))+E[15]+1236535329&4294967295,_=A+(S<<22&4294967295|S>>>10),S=g+(A^R&(_^A))+E[1]+4129170786&4294967295,g=_+(S<<5&4294967295|S>>>27),S=R+(_^A&(g^_))+E[6]+3225465664&4294967295,R=g+(S<<9&4294967295|S>>>23),S=A+(g^_&(R^g))+E[11]+643717713&4294967295,A=R+(S<<14&4294967295|S>>>18),S=_+(R^g&(A^R))+E[0]+3921069994&4294967295,_=A+(S<<20&4294967295|S>>>12),S=g+(A^R&(_^A))+E[5]+3593408605&4294967295,g=_+(S<<5&4294967295|S>>>27),S=R+(_^A&(g^_))+E[10]+38016083&4294967295,R=g+(S<<9&4294967295|S>>>23),S=A+(g^_&(R^g))+E[15]+3634488961&4294967295,A=R+(S<<14&4294967295|S>>>18),S=_+(R^g&(A^R))+E[4]+3889429448&4294967295,_=A+(S<<20&4294967295|S>>>12),S=g+(A^R&(_^A))+E[9]+568446438&4294967295,g=_+(S<<5&4294967295|S>>>27),S=R+(_^A&(g^_))+E[14]+3275163606&4294967295,R=g+(S<<9&4294967295|S>>>23),S=A+(g^_&(R^g))+E[3]+4107603335&4294967295,A=R+(S<<14&4294967295|S>>>18),S=_+(R^g&(A^R))+E[8]+1163531501&4294967295,_=A+(S<<20&4294967295|S>>>12),S=g+(A^R&(_^A))+E[13]+2850285829&4294967295,g=_+(S<<5&4294967295|S>>>27),S=R+(_^A&(g^_))+E[2]+4243563512&4294967295,R=g+(S<<9&4294967295|S>>>23),S=A+(g^_&(R^g))+E[7]+1735328473&4294967295,A=R+(S<<14&4294967295|S>>>18),S=_+(R^g&(A^R))+E[12]+2368359562&4294967295,_=A+(S<<20&4294967295|S>>>12),S=g+(_^A^R)+E[5]+4294588738&4294967295,g=_+(S<<4&4294967295|S>>>28),S=R+(g^_^A)+E[8]+2272392833&4294967295,R=g+(S<<11&4294967295|S>>>21),S=A+(R^g^_)+E[11]+1839030562&4294967295,A=R+(S<<16&4294967295|S>>>16),S=_+(A^R^g)+E[14]+4259657740&4294967295,_=A+(S<<23&4294967295|S>>>9),S=g+(_^A^R)+E[1]+2763975236&4294967295,g=_+(S<<4&4294967295|S>>>28),S=R+(g^_^A)+E[4]+1272893353&4294967295,R=g+(S<<11&4294967295|S>>>21),S=A+(R^g^_)+E[7]+4139469664&4294967295,A=R+(S<<16&4294967295|S>>>16),S=_+(A^R^g)+E[10]+3200236656&4294967295,_=A+(S<<23&4294967295|S>>>9),S=g+(_^A^R)+E[13]+681279174&4294967295,g=_+(S<<4&4294967295|S>>>28),S=R+(g^_^A)+E[0]+3936430074&4294967295,R=g+(S<<11&4294967295|S>>>21),S=A+(R^g^_)+E[3]+3572445317&4294967295,A=R+(S<<16&4294967295|S>>>16),S=_+(A^R^g)+E[6]+76029189&4294967295,_=A+(S<<23&4294967295|S>>>9),S=g+(_^A^R)+E[9]+3654602809&4294967295,g=_+(S<<4&4294967295|S>>>28),S=R+(g^_^A)+E[12]+3873151461&4294967295,R=g+(S<<11&4294967295|S>>>21),S=A+(R^g^_)+E[15]+530742520&4294967295,A=R+(S<<16&4294967295|S>>>16),S=_+(A^R^g)+E[2]+3299628645&4294967295,_=A+(S<<23&4294967295|S>>>9),S=g+(A^(_|~R))+E[0]+4096336452&4294967295,g=_+(S<<6&4294967295|S>>>26),S=R+(_^(g|~A))+E[7]+1126891415&4294967295,R=g+(S<<10&4294967295|S>>>22),S=A+(g^(R|~_))+E[14]+2878612391&4294967295,A=R+(S<<15&4294967295|S>>>17),S=_+(R^(A|~g))+E[5]+4237533241&4294967295,_=A+(S<<21&4294967295|S>>>11),S=g+(A^(_|~R))+E[12]+1700485571&4294967295,g=_+(S<<6&4294967295|S>>>26),S=R+(_^(g|~A))+E[3]+2399980690&4294967295,R=g+(S<<10&4294967295|S>>>22),S=A+(g^(R|~_))+E[10]+4293915773&4294967295,A=R+(S<<15&4294967295|S>>>17),S=_+(R^(A|~g))+E[1]+2240044497&4294967295,_=A+(S<<21&4294967295|S>>>11),S=g+(A^(_|~R))+E[8]+1873313359&4294967295,g=_+(S<<6&4294967295|S>>>26),S=R+(_^(g|~A))+E[15]+4264355552&4294967295,R=g+(S<<10&4294967295|S>>>22),S=A+(g^(R|~_))+E[6]+2734768916&4294967295,A=R+(S<<15&4294967295|S>>>17),S=_+(R^(A|~g))+E[13]+1309151649&4294967295,_=A+(S<<21&4294967295|S>>>11),S=g+(A^(_|~R))+E[4]+4149444226&4294967295,g=_+(S<<6&4294967295|S>>>26),S=R+(_^(g|~A))+E[11]+3174756917&4294967295,R=g+(S<<10&4294967295|S>>>22),S=A+(g^(R|~_))+E[2]+718787259&4294967295,A=R+(S<<15&4294967295|S>>>17),S=_+(R^(A|~g))+E[9]+3951481745&4294967295,w.g[0]=w.g[0]+g&4294967295,w.g[1]=w.g[1]+(A+(S<<21&4294967295|S>>>11))&4294967295,w.g[2]=w.g[2]+A&4294967295,w.g[3]=w.g[3]+R&4294967295}r.prototype.u=function(w,g){g===void 0&&(g=w.length);for(var _=g-this.blockSize,E=this.B,A=this.h,R=0;R<g;){if(A==0)for(;R<=_;)i(this,w,R),R+=this.blockSize;if(typeof w=="string"){for(;R<g;)if(E[A++]=w.charCodeAt(R++),A==this.blockSize){i(this,E),A=0;break}}else for(;R<g;)if(E[A++]=w[R++],A==this.blockSize){i(this,E),A=0;break}}this.h=A,this.o+=g},r.prototype.v=function(){var w=Array((56>this.h?this.blockSize:2*this.blockSize)-this.h);w[0]=128;for(var g=1;g<w.length-8;++g)w[g]=0;var _=8*this.o;for(g=w.length-8;g<w.length;++g)w[g]=_&255,_/=256;for(this.u(w),w=Array(16),g=_=0;4>g;++g)for(var E=0;32>E;E+=8)w[_++]=this.g[g]>>>E&255;return w};function s(w,g){var _=l;return Object.prototype.hasOwnProperty.call(_,w)?_[w]:_[w]=g(w)}function o(w,g){this.h=g;for(var _=[],E=!0,A=w.length-1;0<=A;A--){var R=w[A]|0;E&&R==g||(_[A]=R,E=!1)}this.g=_}var l={};function u(w){return-128<=w&&128>w?s(w,function(g){return new o([g|0],0>g?-1:0)}):new o([w|0],0>w?-1:0)}function d(w){if(isNaN(w)||!isFinite(w))return m;if(0>w)return N(d(-w));for(var g=[],_=1,E=0;w>=_;E++)g[E]=w/_|0,_*=4294967296;return new o(g,0)}function p(w,g){if(w.length==0)throw Error("number format error: empty string");if(g=g||10,2>g||36<g)throw Error("radix out of range: "+g);if(w.charAt(0)=="-")return N(p(w.substring(1),g));if(0<=w.indexOf("-"))throw Error('number format error: interior "-" character');for(var _=d(Math.pow(g,8)),E=m,A=0;A<w.length;A+=8){var R=Math.min(8,w.length-A),S=parseInt(w.substring(A,A+R),g);8>R?(R=d(Math.pow(g,R)),E=E.j(R).add(d(S))):(E=E.j(_),E=E.add(d(S)))}return E}var m=u(0),v=u(1),T=u(16777216);t=o.prototype,t.m=function(){if(C(this))return-N(this).m();for(var w=0,g=1,_=0;_<this.g.length;_++){var E=this.i(_);w+=(0<=E?E:4294967296+E)*g,g*=4294967296}return w},t.toString=function(w){if(w=w||10,2>w||36<w)throw Error("radix out of range: "+w);if(b(this))return"0";if(C(this))return"-"+N(this).toString(w);for(var g=d(Math.pow(w,6)),_=this,E="";;){var A=D(_,g).g;_=x(_,A.j(g));var R=((0<_.g.length?_.g[0]:_.h)>>>0).toString(w);if(_=A,b(_))return R+E;for(;6>R.length;)R="0"+R;E=R+E}},t.i=function(w){return 0>w?0:w<this.g.length?this.g[w]:this.h};function b(w){if(w.h!=0)return!1;for(var g=0;g<w.g.length;g++)if(w.g[g]!=0)return!1;return!0}function C(w){return w.h==-1}t.l=function(w){return w=x(this,w),C(w)?-1:b(w)?0:1};function N(w){for(var g=w.g.length,_=[],E=0;E<g;E++)_[E]=~w.g[E];return new o(_,~w.h).add(v)}t.abs=function(){return C(this)?N(this):this},t.add=function(w){for(var g=Math.max(this.g.length,w.g.length),_=[],E=0,A=0;A<=g;A++){var R=E+(this.i(A)&65535)+(w.i(A)&65535),S=(R>>>16)+(this.i(A)>>>16)+(w.i(A)>>>16);E=S>>>16,R&=65535,S&=65535,_[A]=S<<16|R}return new o(_,_[_.length-1]&-2147483648?-1:0)};function x(w,g){return w.add(N(g))}t.j=function(w){if(b(this)||b(w))return m;if(C(this))return C(w)?N(this).j(N(w)):N(N(this).j(w));if(C(w))return N(this.j(N(w)));if(0>this.l(T)&&0>w.l(T))return d(this.m()*w.m());for(var g=this.g.length+w.g.length,_=[],E=0;E<2*g;E++)_[E]=0;for(E=0;E<this.g.length;E++)for(var A=0;A<w.g.length;A++){var R=this.i(E)>>>16,S=this.i(E)&65535,Je=w.i(A)>>>16,_t=w.i(A)&65535;_[2*E+2*A]+=S*_t,I(_,2*E+2*A),_[2*E+2*A+1]+=R*_t,I(_,2*E+2*A+1),_[2*E+2*A+1]+=S*Je,I(_,2*E+2*A+1),_[2*E+2*A+2]+=R*Je,I(_,2*E+2*A+2)}for(E=0;E<g;E++)_[E]=_[2*E+1]<<16|_[2*E];for(E=g;E<2*g;E++)_[E]=0;return new o(_,0)};function I(w,g){for(;(w[g]&65535)!=w[g];)w[g+1]+=w[g]>>>16,w[g]&=65535,g++}function k(w,g){this.g=w,this.h=g}function D(w,g){if(b(g))throw Error("division by zero");if(b(w))return new k(m,m);if(C(w))return g=D(N(w),g),new k(N(g.g),N(g.h));if(C(g))return g=D(w,N(g)),new k(N(g.g),g.h);if(30<w.g.length){if(C(w)||C(g))throw Error("slowDivide_ only works with positive integers.");for(var _=v,E=g;0>=E.l(w);)_=V(_),E=V(E);var A=O(_,1),R=O(E,1);for(E=O(E,2),_=O(_,2);!b(E);){var S=R.add(E);0>=S.l(w)&&(A=A.add(_),R=S),E=O(E,1),_=O(_,1)}return g=x(w,A.j(g)),new k(A,g)}for(A=m;0<=w.l(g);){for(_=Math.max(1,Math.floor(w.m()/g.m())),E=Math.ceil(Math.log(_)/Math.LN2),E=48>=E?1:Math.pow(2,E-48),R=d(_),S=R.j(g);C(S)||0<S.l(w);)_-=E,R=d(_),S=R.j(g);b(R)&&(R=v),A=A.add(R),w=x(w,S)}return new k(A,w)}t.A=function(w){return D(this,w).h},t.and=function(w){for(var g=Math.max(this.g.length,w.g.length),_=[],E=0;E<g;E++)_[E]=this.i(E)&w.i(E);return new o(_,this.h&w.h)},t.or=function(w){for(var g=Math.max(this.g.length,w.g.length),_=[],E=0;E<g;E++)_[E]=this.i(E)|w.i(E);return new o(_,this.h|w.h)},t.xor=function(w){for(var g=Math.max(this.g.length,w.g.length),_=[],E=0;E<g;E++)_[E]=this.i(E)^w.i(E);return new o(_,this.h^w.h)};function V(w){for(var g=w.g.length+1,_=[],E=0;E<g;E++)_[E]=w.i(E)<<1|w.i(E-1)>>>31;return new o(_,w.h)}function O(w,g){var _=g>>5;g%=32;for(var E=w.g.length-_,A=[],R=0;R<E;R++)A[R]=0<g?w.i(R+_)>>>g|w.i(R+_+1)<<32-g:w.i(R+_);return new o(A,w.h)}r.prototype.digest=r.prototype.v,r.prototype.reset=r.prototype.s,r.prototype.update=r.prototype.u,Pw=r,o.prototype.add=o.prototype.add,o.prototype.multiply=o.prototype.j,o.prototype.modulo=o.prototype.A,o.prototype.compare=o.prototype.l,o.prototype.toNumber=o.prototype.m,o.prototype.toString=o.prototype.toString,o.prototype.getBits=o.prototype.i,o.fromNumber=d,o.fromString=p,li=o}).apply(typeof _y<"u"?_y:typeof self<"u"?self:typeof window<"u"?window:{});var ml=typeof globalThis<"u"?globalThis:typeof window<"u"?window:typeof global<"u"?global:typeof self<"u"?self:{};/** @license
Copyright The Closure Library Authors.
SPDX-License-Identifier: Apache-2.0
*/var Nw,fo,Dw,Ll,wh,jw,Mw,Lw;(function(){var t,e=typeof Object.defineProperties=="function"?Object.defineProperty:function(a,h,f){return a==Array.prototype||a==Object.prototype||(a[h]=f.value),a};function n(a){a=[typeof globalThis=="object"&&globalThis,a,typeof window=="object"&&window,typeof self=="object"&&self,typeof ml=="object"&&ml];for(var h=0;h<a.length;++h){var f=a[h];if(f&&f.Math==Math)return f}throw Error("Cannot find global object")}var r=n(this);function i(a,h){if(h)e:{var f=r;a=a.split(".");for(var y=0;y<a.length-1;y++){var P=a[y];if(!(P in f))break e;f=f[P]}a=a[a.length-1],y=f[a],h=h(y),h!=y&&h!=null&&e(f,a,{configurable:!0,writable:!0,value:h})}}function s(a,h){a instanceof String&&(a+="");var f=0,y=!1,P={next:function(){if(!y&&f<a.length){var j=f++;return{value:h(j,a[j]),done:!1}}return y=!0,{done:!0,value:void 0}}};return P[Symbol.iterator]=function(){return P},P}i("Array.prototype.values",function(a){return a||function(){return s(this,function(h,f){return f})}});/** @license

 Copyright The Closure Library Authors.
 SPDX-License-Identifier: Apache-2.0
*/var o=o||{},l=this||self;function u(a){var h=typeof a;return h=h!="object"?h:a?Array.isArray(a)?"array":h:"null",h=="array"||h=="object"&&typeof a.length=="number"}function d(a){var h=typeof a;return h=="object"&&a!=null||h=="function"}function p(a,h,f){return a.call.apply(a.bind,arguments)}function m(a,h,f){if(!a)throw Error();if(2<arguments.length){var y=Array.prototype.slice.call(arguments,2);return function(){var P=Array.prototype.slice.call(arguments);return Array.prototype.unshift.apply(P,y),a.apply(h,P)}}return function(){return a.apply(h,arguments)}}function v(a,h,f){return v=Function.prototype.bind&&Function.prototype.bind.toString().indexOf("native code")!=-1?p:m,v.apply(null,arguments)}function T(a,h){var f=Array.prototype.slice.call(arguments,1);return function(){var y=f.slice();return y.push.apply(y,arguments),a.apply(this,y)}}function b(a,h){function f(){}f.prototype=h.prototype,a.aa=h.prototype,a.prototype=new f,a.prototype.constructor=a,a.Qb=function(y,P,j){for(var $=Array(arguments.length-2),ve=2;ve<arguments.length;ve++)$[ve-2]=arguments[ve];return h.prototype[P].apply(y,$)}}function C(a){const h=a.length;if(0<h){const f=Array(h);for(let y=0;y<h;y++)f[y]=a[y];return f}return[]}function N(a,h){for(let f=1;f<arguments.length;f++){const y=arguments[f];if(u(y)){const P=a.length||0,j=y.length||0;a.length=P+j;for(let $=0;$<j;$++)a[P+$]=y[$]}else a.push(y)}}class x{constructor(h,f){this.i=h,this.j=f,this.h=0,this.g=null}get(){let h;return 0<this.h?(this.h--,h=this.g,this.g=h.next,h.next=null):h=this.i(),h}}function I(a){return/^[\s\xa0]*$/.test(a)}function k(){var a=l.navigator;return a&&(a=a.userAgent)?a:""}function D(a){return D[" "](a),a}D[" "]=function(){};var V=k().indexOf("Gecko")!=-1&&!(k().toLowerCase().indexOf("webkit")!=-1&&k().indexOf("Edge")==-1)&&!(k().indexOf("Trident")!=-1||k().indexOf("MSIE")!=-1)&&k().indexOf("Edge")==-1;function O(a,h,f){for(const y in a)h.call(f,a[y],y,a)}function w(a,h){for(const f in a)h.call(void 0,a[f],f,a)}function g(a){const h={};for(const f in a)h[f]=a[f];return h}const _="constructor hasOwnProperty isPrototypeOf propertyIsEnumerable toLocaleString toString valueOf".split(" ");function E(a,h){let f,y;for(let P=1;P<arguments.length;P++){y=arguments[P];for(f in y)a[f]=y[f];for(let j=0;j<_.length;j++)f=_[j],Object.prototype.hasOwnProperty.call(y,f)&&(a[f]=y[f])}}function A(a){var h=1;a=a.split(":");const f=[];for(;0<h&&a.length;)f.push(a.shift()),h--;return a.length&&f.push(a.join(":")),f}function R(a){l.setTimeout(()=>{throw a},0)}function S(){var a=W;let h=null;return a.g&&(h=a.g,a.g=a.g.next,a.g||(a.h=null),h.next=null),h}class Je{constructor(){this.h=this.g=null}add(h,f){const y=_t.get();y.set(h,f),this.h?this.h.next=y:this.g=y,this.h=y}}var _t=new x(()=>new fn,a=>a.reset());class fn{constructor(){this.next=this.g=this.h=null}set(h,f){this.h=h,this.g=f,this.next=null}reset(){this.next=this.g=this.h=null}}let ee,F=!1,W=new Je,K=()=>{const a=l.Promise.resolve(void 0);ee=()=>{a.then(ce)}};var ce=()=>{for(var a;a=S();){try{a.h.call(a.g)}catch(f){R(f)}var h=_t;h.j(a),100>h.h&&(h.h++,a.next=h.g,h.g=a)}F=!1};function se(){this.s=this.s,this.C=this.C}se.prototype.s=!1,se.prototype.ma=function(){this.s||(this.s=!0,this.N())},se.prototype.N=function(){if(this.C)for(;this.C.length;)this.C.shift()()};function ye(a,h){this.type=a,this.g=this.target=h,this.defaultPrevented=!1}ye.prototype.h=function(){this.defaultPrevented=!0};var de=function(){if(!l.addEventListener||!Object.defineProperty)return!1;var a=!1,h=Object.defineProperty({},"passive",{get:function(){a=!0}});try{const f=()=>{};l.addEventListener("test",f,h),l.removeEventListener("test",f,h)}catch{}return a}();function Le(a,h){if(ye.call(this,a?a.type:""),this.relatedTarget=this.g=this.target=null,this.button=this.screenY=this.screenX=this.clientY=this.clientX=0,this.key="",this.metaKey=this.shiftKey=this.altKey=this.ctrlKey=!1,this.state=null,this.pointerId=0,this.pointerType="",this.i=null,a){var f=this.type=a.type,y=a.changedTouches&&a.changedTouches.length?a.changedTouches[0]:null;if(this.target=a.target||a.srcElement,this.g=h,h=a.relatedTarget){if(V){e:{try{D(h.nodeName);var P=!0;break e}catch{}P=!1}P||(h=null)}}else f=="mouseover"?h=a.fromElement:f=="mouseout"&&(h=a.toElement);this.relatedTarget=h,y?(this.clientX=y.clientX!==void 0?y.clientX:y.pageX,this.clientY=y.clientY!==void 0?y.clientY:y.pageY,this.screenX=y.screenX||0,this.screenY=y.screenY||0):(this.clientX=a.clientX!==void 0?a.clientX:a.pageX,this.clientY=a.clientY!==void 0?a.clientY:a.pageY,this.screenX=a.screenX||0,this.screenY=a.screenY||0),this.button=a.button,this.key=a.key||"",this.ctrlKey=a.ctrlKey,this.altKey=a.altKey,this.shiftKey=a.shiftKey,this.metaKey=a.metaKey,this.pointerId=a.pointerId||0,this.pointerType=typeof a.pointerType=="string"?a.pointerType:ze[a.pointerType]||"",this.state=a.state,this.i=a,a.defaultPrevented&&Le.aa.h.call(this)}}b(Le,ye);var ze={2:"touch",3:"pen",4:"mouse"};Le.prototype.h=function(){Le.aa.h.call(this);var a=this.i;a.preventDefault?a.preventDefault():a.returnValue=!1};var Ze="closure_listenable_"+(1e6*Math.random()|0),pn=0;function js(a,h,f,y,P){this.listener=a,this.proxy=null,this.src=h,this.type=f,this.capture=!!y,this.ha=P,this.key=++pn,this.da=this.fa=!1}function Ke(a){a.da=!0,a.listener=null,a.proxy=null,a.src=null,a.ha=null}function $r(a){this.src=a,this.g={},this.h=0}$r.prototype.add=function(a,h,f,y,P){var j=a.toString();a=this.g[j],a||(a=this.g[j]=[],this.h++);var $=Wr(a,h,y,P);return-1<$?(h=a[$],f||(h.fa=!1)):(h=new js(h,this.src,j,!!y,P),h.fa=f,a.push(h)),h};function ki(a,h){var f=h.type;if(f in a.g){var y=a.g[f],P=Array.prototype.indexOf.call(y,h,void 0),j;(j=0<=P)&&Array.prototype.splice.call(y,P,1),j&&(Ke(h),a.g[f].length==0&&(delete a.g[f],a.h--))}}function Wr(a,h,f,y){for(var P=0;P<a.length;++P){var j=a[P];if(!j.da&&j.listener==h&&j.capture==!!f&&j.ha==y)return P}return-1}var Jn="closure_lm_"+(1e6*Math.random()|0),Ai={};function bn(a,h,f,y,P){if(Array.isArray(h)){for(var j=0;j<h.length;j++)bn(a,h[j],f,y,P);return null}return f=Fs(f),a&&a[Ze]?a.K(h,f,d(y)?!!y.capture:!1,P):Ms(a,h,f,!1,y,P)}function Ms(a,h,f,y,P,j){if(!h)throw Error("Invalid event type");var $=d(P)?!!P.capture:!!P,ve=Ci(a);if(ve||(a[Jn]=ve=new $r(a)),f=ve.add(h,f,y,$,j),f.proxy)return f;if(y=Ls(),f.proxy=y,y.src=a,y.listener=f,a.addEventListener)de||(P=$),P===void 0&&(P=!1),a.addEventListener(h.toString(),y,P);else if(a.attachEvent)a.attachEvent(Os(h.toString()),y);else if(a.addListener&&a.removeListener)a.addListener(y);else throw Error("addEventListener and attachEvent are unavailable.");return f}function Ls(){function a(f){return h.call(a.src,a.listener,f)}const h=mc;return a}function bi(a,h,f,y,P){if(Array.isArray(h))for(var j=0;j<h.length;j++)bi(a,h[j],f,y,P);else y=d(y)?!!y.capture:!!y,f=Fs(f),a&&a[Ze]?(a=a.i,h=String(h).toString(),h in a.g&&(j=a.g[h],f=Wr(j,f,y,P),-1<f&&(Ke(j[f]),Array.prototype.splice.call(j,f,1),j.length==0&&(delete a.g[h],a.h--)))):a&&(a=Ci(a))&&(h=a.g[h.toString()],a=-1,h&&(a=Wr(h,f,y,P)),(f=-1<a?h[a]:null)&&Vs(f))}function Vs(a){if(typeof a!="number"&&a&&!a.da){var h=a.src;if(h&&h[Ze])ki(h.i,a);else{var f=a.type,y=a.proxy;h.removeEventListener?h.removeEventListener(f,y,a.capture):h.detachEvent?h.detachEvent(Os(f),y):h.addListener&&h.removeListener&&h.removeListener(y),(f=Ci(h))?(ki(f,a),f.h==0&&(f.src=null,h[Jn]=null)):Ke(a)}}}function Os(a){return a in Ai?Ai[a]:Ai[a]="on"+a}function mc(a,h){if(a.da)a=!0;else{h=new Le(h,this);var f=a.listener,y=a.ha||a.src;a.fa&&Vs(a),a=f.call(y,h)}return a}function Ci(a){return a=a[Jn],a instanceof $r?a:null}var Ri="__closure_events_fn_"+(1e9*Math.random()>>>0);function Fs(a){return typeof a=="function"?a:(a[Ri]||(a[Ri]=function(h){return a.handleEvent(h)}),a[Ri])}function Ne(){se.call(this),this.i=new $r(this),this.M=this,this.F=null}b(Ne,se),Ne.prototype[Ze]=!0,Ne.prototype.removeEventListener=function(a,h,f,y){bi(this,a,h,f,y)};function et(a,h){var f,y=a.F;if(y)for(f=[];y;y=y.F)f.push(y);if(a=a.M,y=h.type||h,typeof h=="string")h=new ye(h,a);else if(h instanceof ye)h.target=h.target||a;else{var P=h;h=new ye(y,a),E(h,P)}if(P=!0,f)for(var j=f.length-1;0<=j;j--){var $=h.g=f[j];P=Hr($,y,!0,h)&&P}if($=h.g=a,P=Hr($,y,!0,h)&&P,P=Hr($,y,!1,h)&&P,f)for(j=0;j<f.length;j++)$=h.g=f[j],P=Hr($,y,!1,h)&&P}Ne.prototype.N=function(){if(Ne.aa.N.call(this),this.i){var a=this.i,h;for(h in a.g){for(var f=a.g[h],y=0;y<f.length;y++)Ke(f[y]);delete a.g[h],a.h--}}this.F=null},Ne.prototype.K=function(a,h,f,y){return this.i.add(String(a),h,!1,f,y)},Ne.prototype.L=function(a,h,f,y){return this.i.add(String(a),h,!0,f,y)};function Hr(a,h,f,y){if(h=a.i.g[String(h)],!h)return!0;h=h.concat();for(var P=!0,j=0;j<h.length;++j){var $=h[j];if($&&!$.da&&$.capture==f){var ve=$.listener,tt=$.ha||$.src;$.fa&&ki(a.i,$),P=ve.call(tt,y)!==!1&&P}}return P&&!y.defaultPrevented}function mn(a,h,f){if(typeof a=="function")f&&(a=v(a,f));else if(a&&typeof a.handleEvent=="function")a=v(a.handleEvent,a);else throw Error("Invalid listener argument");return 2147483647<Number(h)?-1:l.setTimeout(a,h||0)}function Pa(a){a.g=mn(()=>{a.g=null,a.i&&(a.i=!1,Pa(a))},a.l);const h=a.h;a.h=null,a.m.apply(null,h)}class zs extends se{constructor(h,f){super(),this.m=h,this.l=f,this.h=null,this.i=!1,this.g=null}j(h){this.h=arguments,this.g?this.i=!0:Pa(this)}N(){super.N(),this.g&&(l.clearTimeout(this.g),this.g=null,this.i=!1,this.h=null)}}function qr(a){se.call(this),this.h=a,this.g={}}b(qr,se);var Na=[];function Kr(a){O(a.g,function(h,f){this.g.hasOwnProperty(f)&&Vs(h)},a),a.g={}}qr.prototype.N=function(){qr.aa.N.call(this),Kr(this)},qr.prototype.handleEvent=function(){throw Error("EventHandler.handleEvent not implemented")};var Us=l.JSON.stringify,Da=l.JSON.parse,gc=class{stringify(a){return l.JSON.stringify(a,void 0)}parse(a){return l.JSON.parse(a,void 0)}};function Pi(){}Pi.prototype.h=null;function Zn(a){return a.h||(a.h=a.i())}function er(){}var Xt={OPEN:"a",kb:"b",Ja:"c",wb:"d"};function tr(){ye.call(this,"d")}b(tr,ye);function Bs(){ye.call(this,"c")}b(Bs,ye);var Cn={},ja=null;function Ni(){return ja=ja||new Ne}Cn.La="serverreachability";function Ma(a){ye.call(this,Cn.La,a)}b(Ma,ye);function Gr(a){const h=Ni();et(h,new Ma(h))}Cn.STAT_EVENT="statevent";function La(a,h){ye.call(this,Cn.STAT_EVENT,a),this.stat=h}b(La,ye);function Ge(a){const h=Ni();et(h,new La(h,a))}Cn.Ma="timingevent";function U(a,h){ye.call(this,Cn.Ma,a),this.size=h}b(U,ye);function re(a,h){if(typeof a!="function")throw Error("Fn must not be null and must be a function");return l.setTimeout(function(){a()},h)}function De(){this.g=!0}De.prototype.xa=function(){this.g=!1};function ke(a,h,f,y,P,j){a.info(function(){if(a.g)if(j)for(var $="",ve=j.split("&"),tt=0;tt<ve.length;tt++){var fe=ve[tt].split("=");if(1<fe.length){var ut=fe[0];fe=fe[1];var ct=ut.split("_");$=2<=ct.length&&ct[1]=="type"?$+(ut+"="+fe+"&"):$+(ut+"=redacted&")}}else $=null;else $=j;return"XMLHTTP REQ ("+y+") [attempt "+P+"]: "+h+`
`+f+`
`+$})}function Ve(a,h,f,y,P,j,$){a.info(function(){return"XMLHTTP RESP ("+y+") [ attempt "+P+"]: "+h+`
`+f+`
`+j+" "+$})}function St(a,h,f,y){a.info(function(){return"XMLHTTP TEXT ("+h+"): "+Kx(a,f)+(y?" "+y:"")})}function yc(a,h){a.info(function(){return"TIMEOUT: "+h})}De.prototype.info=function(){};function Kx(a,h){if(!a.g)return h;if(!h)return null;try{var f=JSON.parse(h);if(f){for(a=0;a<f.length;a++)if(Array.isArray(f[a])){var y=f[a];if(!(2>y.length)){var P=y[1];if(Array.isArray(P)&&!(1>P.length)){var j=P[0];if(j!="noop"&&j!="stop"&&j!="close")for(var $=1;$<P.length;$++)P[$]=""}}}}return Us(f)}catch{return h}}var Va={NO_ERROR:0,gb:1,tb:2,sb:3,nb:4,rb:5,ub:6,Ia:7,TIMEOUT:8,xb:9},Kp={lb:"complete",Hb:"success",Ja:"error",Ia:"abort",zb:"ready",Ab:"readystatechange",TIMEOUT:"timeout",vb:"incrementaldata",yb:"progress",ob:"downloadprogress",Pb:"uploadprogress"},vc;function Oa(){}b(Oa,Pi),Oa.prototype.g=function(){return new XMLHttpRequest},Oa.prototype.i=function(){return{}},vc=new Oa;function nr(a,h,f,y){this.j=a,this.i=h,this.l=f,this.R=y||1,this.U=new qr(this),this.I=45e3,this.H=null,this.o=!1,this.m=this.A=this.v=this.L=this.F=this.S=this.B=null,this.D=[],this.g=null,this.C=0,this.s=this.u=null,this.X=-1,this.J=!1,this.O=0,this.M=null,this.W=this.K=this.T=this.P=!1,this.h=new Gp}function Gp(){this.i=null,this.g="",this.h=!1}var Qp={},_c={};function wc(a,h,f){a.L=1,a.v=Ba(Rn(h)),a.m=f,a.P=!0,Yp(a,null)}function Yp(a,h){a.F=Date.now(),Fa(a),a.A=Rn(a.v);var f=a.A,y=a.R;Array.isArray(y)||(y=[String(y)]),cm(f.i,"t",y),a.C=0,f=a.j.J,a.h=new Gp,a.g=bm(a.j,f?h:null,!a.m),0<a.O&&(a.M=new zs(v(a.Y,a,a.g),a.O)),h=a.U,f=a.g,y=a.ca;var P="readystatechange";Array.isArray(P)||(P&&(Na[0]=P.toString()),P=Na);for(var j=0;j<P.length;j++){var $=bn(f,P[j],y||h.handleEvent,!1,h.h||h);if(!$)break;h.g[$.key]=$}h=a.H?g(a.H):{},a.m?(a.u||(a.u="POST"),h["Content-Type"]="application/x-www-form-urlencoded",a.g.ea(a.A,a.u,a.m,h)):(a.u="GET",a.g.ea(a.A,a.u,null,h)),Gr(),ke(a.i,a.u,a.A,a.l,a.R,a.m)}nr.prototype.ca=function(a){a=a.target;const h=this.M;h&&Pn(a)==3?h.j():this.Y(a)},nr.prototype.Y=function(a){try{if(a==this.g)e:{const ct=Pn(this.g);var h=this.g.Ba();const Mi=this.g.Z();if(!(3>ct)&&(ct!=3||this.g&&(this.h.h||this.g.oa()||ym(this.g)))){this.J||ct!=4||h==7||(h==8||0>=Mi?Gr(3):Gr(2)),xc(this);var f=this.g.Z();this.X=f;t:if(Xp(this)){var y=ym(this.g);a="";var P=y.length,j=Pn(this.g)==4;if(!this.h.i){if(typeof TextDecoder>"u"){Qr(this),$s(this);var $="";break t}this.h.i=new l.TextDecoder}for(h=0;h<P;h++)this.h.h=!0,a+=this.h.i.decode(y[h],{stream:!(j&&h==P-1)});y.length=0,this.h.g+=a,this.C=0,$=this.h.g}else $=this.g.oa();if(this.o=f==200,Ve(this.i,this.u,this.A,this.l,this.R,ct,f),this.o){if(this.T&&!this.K){t:{if(this.g){var ve,tt=this.g;if((ve=tt.g?tt.g.getResponseHeader("X-HTTP-Initial-Response"):null)&&!I(ve)){var fe=ve;break t}}fe=null}if(f=fe)St(this.i,this.l,f,"Initial handshake response via X-HTTP-Initial-Response"),this.K=!0,Ec(this,f);else{this.o=!1,this.s=3,Ge(12),Qr(this),$s(this);break e}}if(this.P){f=!0;let Jt;for(;!this.J&&this.C<$.length;)if(Jt=Gx(this,$),Jt==_c){ct==4&&(this.s=4,Ge(14),f=!1),St(this.i,this.l,null,"[Incomplete Response]");break}else if(Jt==Qp){this.s=4,Ge(15),St(this.i,this.l,$,"[Invalid Chunk]"),f=!1;break}else St(this.i,this.l,Jt,null),Ec(this,Jt);if(Xp(this)&&this.C!=0&&(this.h.g=this.h.g.slice(this.C),this.C=0),ct!=4||$.length!=0||this.h.h||(this.s=1,Ge(16),f=!1),this.o=this.o&&f,!f)St(this.i,this.l,$,"[Invalid Chunked Response]"),Qr(this),$s(this);else if(0<$.length&&!this.W){this.W=!0;var ut=this.j;ut.g==this&&ut.ba&&!ut.M&&(ut.j.info("Great, no buffering proxy detected. Bytes received: "+$.length),bc(ut),ut.M=!0,Ge(11))}}else St(this.i,this.l,$,null),Ec(this,$);ct==4&&Qr(this),this.o&&!this.J&&(ct==4?Tm(this.j,this):(this.o=!1,Fa(this)))}else dE(this.g),f==400&&0<$.indexOf("Unknown SID")?(this.s=3,Ge(12)):(this.s=0,Ge(13)),Qr(this),$s(this)}}}catch{}finally{}};function Xp(a){return a.g?a.u=="GET"&&a.L!=2&&a.j.Ca:!1}function Gx(a,h){var f=a.C,y=h.indexOf(`
`,f);return y==-1?_c:(f=Number(h.substring(f,y)),isNaN(f)?Qp:(y+=1,y+f>h.length?_c:(h=h.slice(y,y+f),a.C=y+f,h)))}nr.prototype.cancel=function(){this.J=!0,Qr(this)};function Fa(a){a.S=Date.now()+a.I,Jp(a,a.I)}function Jp(a,h){if(a.B!=null)throw Error("WatchDog timer not null");a.B=re(v(a.ba,a),h)}function xc(a){a.B&&(l.clearTimeout(a.B),a.B=null)}nr.prototype.ba=function(){this.B=null;const a=Date.now();0<=a-this.S?(yc(this.i,this.A),this.L!=2&&(Gr(),Ge(17)),Qr(this),this.s=2,$s(this)):Jp(this,this.S-a)};function $s(a){a.j.G==0||a.J||Tm(a.j,a)}function Qr(a){xc(a);var h=a.M;h&&typeof h.ma=="function"&&h.ma(),a.M=null,Kr(a.U),a.g&&(h=a.g,a.g=null,h.abort(),h.ma())}function Ec(a,h){try{var f=a.j;if(f.G!=0&&(f.g==a||Ic(f.h,a))){if(!a.K&&Ic(f.h,a)&&f.G==3){try{var y=f.Da.g.parse(h)}catch{y=null}if(Array.isArray(y)&&y.length==3){var P=y;if(P[0]==0){e:if(!f.u){if(f.g)if(f.g.F+3e3<a.F)Ga(f),qa(f);else break e;Ac(f),Ge(18)}}else f.za=P[1],0<f.za-f.T&&37500>P[2]&&f.F&&f.v==0&&!f.C&&(f.C=re(v(f.Za,f),6e3));if(1>=tm(f.h)&&f.ca){try{f.ca()}catch{}f.ca=void 0}}else Xr(f,11)}else if((a.K||f.g==a)&&Ga(f),!I(h))for(P=f.Da.g.parse(h),h=0;h<P.length;h++){let fe=P[h];if(f.T=fe[0],fe=fe[1],f.G==2)if(fe[0]=="c"){f.K=fe[1],f.ia=fe[2];const ut=fe[3];ut!=null&&(f.la=ut,f.j.info("VER="+f.la));const ct=fe[4];ct!=null&&(f.Aa=ct,f.j.info("SVER="+f.Aa));const Mi=fe[5];Mi!=null&&typeof Mi=="number"&&0<Mi&&(y=1.5*Mi,f.L=y,f.j.info("backChannelRequestTimeoutMs_="+y)),y=f;const Jt=a.g;if(Jt){const Ya=Jt.g?Jt.g.getResponseHeader("X-Client-Wire-Protocol"):null;if(Ya){var j=y.h;j.g||Ya.indexOf("spdy")==-1&&Ya.indexOf("quic")==-1&&Ya.indexOf("h2")==-1||(j.j=j.l,j.g=new Set,j.h&&(Tc(j,j.h),j.h=null))}if(y.D){const Cc=Jt.g?Jt.g.getResponseHeader("X-HTTP-Session-Id"):null;Cc&&(y.ya=Cc,we(y.I,y.D,Cc))}}f.G=3,f.l&&f.l.ua(),f.ba&&(f.R=Date.now()-a.F,f.j.info("Handshake RTT: "+f.R+"ms")),y=f;var $=a;if(y.qa=Am(y,y.J?y.ia:null,y.W),$.K){nm(y.h,$);var ve=$,tt=y.L;tt&&(ve.I=tt),ve.B&&(xc(ve),Fa(ve)),y.g=$}else Em(y);0<f.i.length&&Ka(f)}else fe[0]!="stop"&&fe[0]!="close"||Xr(f,7);else f.G==3&&(fe[0]=="stop"||fe[0]=="close"?fe[0]=="stop"?Xr(f,7):kc(f):fe[0]!="noop"&&f.l&&f.l.ta(fe),f.v=0)}}Gr(4)}catch{}}var Qx=class{constructor(a,h){this.g=a,this.map=h}};function Zp(a){this.l=a||10,l.PerformanceNavigationTiming?(a=l.performance.getEntriesByType("navigation"),a=0<a.length&&(a[0].nextHopProtocol=="hq"||a[0].nextHopProtocol=="h2")):a=!!(l.chrome&&l.chrome.loadTimes&&l.chrome.loadTimes()&&l.chrome.loadTimes().wasFetchedViaSpdy),this.j=a?this.l:1,this.g=null,1<this.j&&(this.g=new Set),this.h=null,this.i=[]}function em(a){return a.h?!0:a.g?a.g.size>=a.j:!1}function tm(a){return a.h?1:a.g?a.g.size:0}function Ic(a,h){return a.h?a.h==h:a.g?a.g.has(h):!1}function Tc(a,h){a.g?a.g.add(h):a.h=h}function nm(a,h){a.h&&a.h==h?a.h=null:a.g&&a.g.has(h)&&a.g.delete(h)}Zp.prototype.cancel=function(){if(this.i=rm(this),this.h)this.h.cancel(),this.h=null;else if(this.g&&this.g.size!==0){for(const a of this.g.values())a.cancel();this.g.clear()}};function rm(a){if(a.h!=null)return a.i.concat(a.h.D);if(a.g!=null&&a.g.size!==0){let h=a.i;for(const f of a.g.values())h=h.concat(f.D);return h}return C(a.i)}function Yx(a){if(a.V&&typeof a.V=="function")return a.V();if(typeof Map<"u"&&a instanceof Map||typeof Set<"u"&&a instanceof Set)return Array.from(a.values());if(typeof a=="string")return a.split("");if(u(a)){for(var h=[],f=a.length,y=0;y<f;y++)h.push(a[y]);return h}h=[],f=0;for(y in a)h[f++]=a[y];return h}function Xx(a){if(a.na&&typeof a.na=="function")return a.na();if(!a.V||typeof a.V!="function"){if(typeof Map<"u"&&a instanceof Map)return Array.from(a.keys());if(!(typeof Set<"u"&&a instanceof Set)){if(u(a)||typeof a=="string"){var h=[];a=a.length;for(var f=0;f<a;f++)h.push(f);return h}h=[],f=0;for(const y in a)h[f++]=y;return h}}}function im(a,h){if(a.forEach&&typeof a.forEach=="function")a.forEach(h,void 0);else if(u(a)||typeof a=="string")Array.prototype.forEach.call(a,h,void 0);else for(var f=Xx(a),y=Yx(a),P=y.length,j=0;j<P;j++)h.call(void 0,y[j],f&&f[j],a)}var sm=RegExp("^(?:([^:/?#.]+):)?(?://(?:([^\\\\/?#]*)@)?([^\\\\/?#]*?)(?::([0-9]+))?(?=[\\\\/?#]|$))?([^?#]+)?(?:\\?([^#]*))?(?:#([\\s\\S]*))?$");function Jx(a,h){if(a){a=a.split("&");for(var f=0;f<a.length;f++){var y=a[f].indexOf("="),P=null;if(0<=y){var j=a[f].substring(0,y);P=a[f].substring(y+1)}else j=a[f];h(j,P?decodeURIComponent(P.replace(/\+/g," ")):"")}}}function Yr(a){if(this.g=this.o=this.j="",this.s=null,this.m=this.l="",this.h=!1,a instanceof Yr){this.h=a.h,za(this,a.j),this.o=a.o,this.g=a.g,Ua(this,a.s),this.l=a.l;var h=a.i,f=new qs;f.i=h.i,h.g&&(f.g=new Map(h.g),f.h=h.h),om(this,f),this.m=a.m}else a&&(h=String(a).match(sm))?(this.h=!1,za(this,h[1]||"",!0),this.o=Ws(h[2]||""),this.g=Ws(h[3]||"",!0),Ua(this,h[4]),this.l=Ws(h[5]||"",!0),om(this,h[6]||"",!0),this.m=Ws(h[7]||"")):(this.h=!1,this.i=new qs(null,this.h))}Yr.prototype.toString=function(){var a=[],h=this.j;h&&a.push(Hs(h,am,!0),":");var f=this.g;return(f||h=="file")&&(a.push("//"),(h=this.o)&&a.push(Hs(h,am,!0),"@"),a.push(encodeURIComponent(String(f)).replace(/%25([0-9a-fA-F]{2})/g,"%$1")),f=this.s,f!=null&&a.push(":",String(f))),(f=this.l)&&(this.g&&f.charAt(0)!="/"&&a.push("/"),a.push(Hs(f,f.charAt(0)=="/"?tE:eE,!0))),(f=this.i.toString())&&a.push("?",f),(f=this.m)&&a.push("#",Hs(f,rE)),a.join("")};function Rn(a){return new Yr(a)}function za(a,h,f){a.j=f?Ws(h,!0):h,a.j&&(a.j=a.j.replace(/:$/,""))}function Ua(a,h){if(h){if(h=Number(h),isNaN(h)||0>h)throw Error("Bad port number "+h);a.s=h}else a.s=null}function om(a,h,f){h instanceof qs?(a.i=h,iE(a.i,a.h)):(f||(h=Hs(h,nE)),a.i=new qs(h,a.h))}function we(a,h,f){a.i.set(h,f)}function Ba(a){return we(a,"zx",Math.floor(2147483648*Math.random()).toString(36)+Math.abs(Math.floor(2147483648*Math.random())^Date.now()).toString(36)),a}function Ws(a,h){return a?h?decodeURI(a.replace(/%25/g,"%2525")):decodeURIComponent(a):""}function Hs(a,h,f){return typeof a=="string"?(a=encodeURI(a).replace(h,Zx),f&&(a=a.replace(/%25([0-9a-fA-F]{2})/g,"%$1")),a):null}function Zx(a){return a=a.charCodeAt(0),"%"+(a>>4&15).toString(16)+(a&15).toString(16)}var am=/[#\/\?@]/g,eE=/[#\?:]/g,tE=/[#\?]/g,nE=/[#\?@]/g,rE=/#/g;function qs(a,h){this.h=this.g=null,this.i=a||null,this.j=!!h}function rr(a){a.g||(a.g=new Map,a.h=0,a.i&&Jx(a.i,function(h,f){a.add(decodeURIComponent(h.replace(/\+/g," ")),f)}))}t=qs.prototype,t.add=function(a,h){rr(this),this.i=null,a=Di(this,a);var f=this.g.get(a);return f||this.g.set(a,f=[]),f.push(h),this.h+=1,this};function lm(a,h){rr(a),h=Di(a,h),a.g.has(h)&&(a.i=null,a.h-=a.g.get(h).length,a.g.delete(h))}function um(a,h){return rr(a),h=Di(a,h),a.g.has(h)}t.forEach=function(a,h){rr(this),this.g.forEach(function(f,y){f.forEach(function(P){a.call(h,P,y,this)},this)},this)},t.na=function(){rr(this);const a=Array.from(this.g.values()),h=Array.from(this.g.keys()),f=[];for(let y=0;y<h.length;y++){const P=a[y];for(let j=0;j<P.length;j++)f.push(h[y])}return f},t.V=function(a){rr(this);let h=[];if(typeof a=="string")um(this,a)&&(h=h.concat(this.g.get(Di(this,a))));else{a=Array.from(this.g.values());for(let f=0;f<a.length;f++)h=h.concat(a[f])}return h},t.set=function(a,h){return rr(this),this.i=null,a=Di(this,a),um(this,a)&&(this.h-=this.g.get(a).length),this.g.set(a,[h]),this.h+=1,this},t.get=function(a,h){return a?(a=this.V(a),0<a.length?String(a[0]):h):h};function cm(a,h,f){lm(a,h),0<f.length&&(a.i=null,a.g.set(Di(a,h),C(f)),a.h+=f.length)}t.toString=function(){if(this.i)return this.i;if(!this.g)return"";const a=[],h=Array.from(this.g.keys());for(var f=0;f<h.length;f++){var y=h[f];const j=encodeURIComponent(String(y)),$=this.V(y);for(y=0;y<$.length;y++){var P=j;$[y]!==""&&(P+="="+encodeURIComponent(String($[y]))),a.push(P)}}return this.i=a.join("&")};function Di(a,h){return h=String(h),a.j&&(h=h.toLowerCase()),h}function iE(a,h){h&&!a.j&&(rr(a),a.i=null,a.g.forEach(function(f,y){var P=y.toLowerCase();y!=P&&(lm(this,y),cm(this,P,f))},a)),a.j=h}function sE(a,h){const f=new De;if(l.Image){const y=new Image;y.onload=T(ir,f,"TestLoadImage: loaded",!0,h,y),y.onerror=T(ir,f,"TestLoadImage: error",!1,h,y),y.onabort=T(ir,f,"TestLoadImage: abort",!1,h,y),y.ontimeout=T(ir,f,"TestLoadImage: timeout",!1,h,y),l.setTimeout(function(){y.ontimeout&&y.ontimeout()},1e4),y.src=a}else h(!1)}function oE(a,h){const f=new De,y=new AbortController,P=setTimeout(()=>{y.abort(),ir(f,"TestPingServer: timeout",!1,h)},1e4);fetch(a,{signal:y.signal}).then(j=>{clearTimeout(P),j.ok?ir(f,"TestPingServer: ok",!0,h):ir(f,"TestPingServer: server error",!1,h)}).catch(()=>{clearTimeout(P),ir(f,"TestPingServer: error",!1,h)})}function ir(a,h,f,y,P){try{P&&(P.onload=null,P.onerror=null,P.onabort=null,P.ontimeout=null),y(f)}catch{}}function aE(){this.g=new gc}function lE(a,h,f){const y=f||"";try{im(a,function(P,j){let $=P;d(P)&&($=Us(P)),h.push(y+j+"="+encodeURIComponent($))})}catch(P){throw h.push(y+"type="+encodeURIComponent("_badmap")),P}}function $a(a){this.l=a.Ub||null,this.j=a.eb||!1}b($a,Pi),$a.prototype.g=function(){return new Wa(this.l,this.j)},$a.prototype.i=function(a){return function(){return a}}({});function Wa(a,h){Ne.call(this),this.D=a,this.o=h,this.m=void 0,this.status=this.readyState=0,this.responseType=this.responseText=this.response=this.statusText="",this.onreadystatechange=null,this.u=new Headers,this.h=null,this.B="GET",this.A="",this.g=!1,this.v=this.j=this.l=null}b(Wa,Ne),t=Wa.prototype,t.open=function(a,h){if(this.readyState!=0)throw this.abort(),Error("Error reopening a connection");this.B=a,this.A=h,this.readyState=1,Gs(this)},t.send=function(a){if(this.readyState!=1)throw this.abort(),Error("need to call open() first. ");this.g=!0;const h={headers:this.u,method:this.B,credentials:this.m,cache:void 0};a&&(h.body=a),(this.D||l).fetch(new Request(this.A,h)).then(this.Sa.bind(this),this.ga.bind(this))},t.abort=function(){this.response=this.responseText="",this.u=new Headers,this.status=0,this.j&&this.j.cancel("Request was aborted.").catch(()=>{}),1<=this.readyState&&this.g&&this.readyState!=4&&(this.g=!1,Ks(this)),this.readyState=0},t.Sa=function(a){if(this.g&&(this.l=a,this.h||(this.status=this.l.status,this.statusText=this.l.statusText,this.h=a.headers,this.readyState=2,Gs(this)),this.g&&(this.readyState=3,Gs(this),this.g)))if(this.responseType==="arraybuffer")a.arrayBuffer().then(this.Qa.bind(this),this.ga.bind(this));else if(typeof l.ReadableStream<"u"&&"body"in a){if(this.j=a.body.getReader(),this.o){if(this.responseType)throw Error('responseType must be empty for "streamBinaryChunks" mode responses.');this.response=[]}else this.response=this.responseText="",this.v=new TextDecoder;dm(this)}else a.text().then(this.Ra.bind(this),this.ga.bind(this))};function dm(a){a.j.read().then(a.Pa.bind(a)).catch(a.ga.bind(a))}t.Pa=function(a){if(this.g){if(this.o&&a.value)this.response.push(a.value);else if(!this.o){var h=a.value?a.value:new Uint8Array(0);(h=this.v.decode(h,{stream:!a.done}))&&(this.response=this.responseText+=h)}a.done?Ks(this):Gs(this),this.readyState==3&&dm(this)}},t.Ra=function(a){this.g&&(this.response=this.responseText=a,Ks(this))},t.Qa=function(a){this.g&&(this.response=a,Ks(this))},t.ga=function(){this.g&&Ks(this)};function Ks(a){a.readyState=4,a.l=null,a.j=null,a.v=null,Gs(a)}t.setRequestHeader=function(a,h){this.u.append(a,h)},t.getResponseHeader=function(a){return this.h&&this.h.get(a.toLowerCase())||""},t.getAllResponseHeaders=function(){if(!this.h)return"";const a=[],h=this.h.entries();for(var f=h.next();!f.done;)f=f.value,a.push(f[0]+": "+f[1]),f=h.next();return a.join(`\r
`)};function Gs(a){a.onreadystatechange&&a.onreadystatechange.call(a)}Object.defineProperty(Wa.prototype,"withCredentials",{get:function(){return this.m==="include"},set:function(a){this.m=a?"include":"same-origin"}});function hm(a){let h="";return O(a,function(f,y){h+=y,h+=":",h+=f,h+=`\r
`}),h}function Sc(a,h,f){e:{for(y in f){var y=!1;break e}y=!0}y||(f=hm(f),typeof a=="string"?f!=null&&encodeURIComponent(String(f)):we(a,h,f))}function je(a){Ne.call(this),this.headers=new Map,this.o=a||null,this.h=!1,this.v=this.g=null,this.D="",this.m=0,this.l="",this.j=this.B=this.u=this.A=!1,this.I=null,this.H="",this.J=!1}b(je,Ne);var uE=/^https?$/i,cE=["POST","PUT"];t=je.prototype,t.Ha=function(a){this.J=a},t.ea=function(a,h,f,y){if(this.g)throw Error("[goog.net.XhrIo] Object is active with another request="+this.D+"; newUri="+a);h=h?h.toUpperCase():"GET",this.D=a,this.l="",this.m=0,this.A=!1,this.h=!0,this.g=this.o?this.o.g():vc.g(),this.v=this.o?Zn(this.o):Zn(vc),this.g.onreadystatechange=v(this.Ea,this);try{this.B=!0,this.g.open(h,String(a),!0),this.B=!1}catch(j){fm(this,j);return}if(a=f||"",f=new Map(this.headers),y)if(Object.getPrototypeOf(y)===Object.prototype)for(var P in y)f.set(P,y[P]);else if(typeof y.keys=="function"&&typeof y.get=="function")for(const j of y.keys())f.set(j,y.get(j));else throw Error("Unknown input type for opt_headers: "+String(y));y=Array.from(f.keys()).find(j=>j.toLowerCase()=="content-type"),P=l.FormData&&a instanceof l.FormData,!(0<=Array.prototype.indexOf.call(cE,h,void 0))||y||P||f.set("Content-Type","application/x-www-form-urlencoded;charset=utf-8");for(const[j,$]of f)this.g.setRequestHeader(j,$);this.H&&(this.g.responseType=this.H),"withCredentials"in this.g&&this.g.withCredentials!==this.J&&(this.g.withCredentials=this.J);try{gm(this),this.u=!0,this.g.send(a),this.u=!1}catch(j){fm(this,j)}};function fm(a,h){a.h=!1,a.g&&(a.j=!0,a.g.abort(),a.j=!1),a.l=h,a.m=5,pm(a),Ha(a)}function pm(a){a.A||(a.A=!0,et(a,"complete"),et(a,"error"))}t.abort=function(a){this.g&&this.h&&(this.h=!1,this.j=!0,this.g.abort(),this.j=!1,this.m=a||7,et(this,"complete"),et(this,"abort"),Ha(this))},t.N=function(){this.g&&(this.h&&(this.h=!1,this.j=!0,this.g.abort(),this.j=!1),Ha(this,!0)),je.aa.N.call(this)},t.Ea=function(){this.s||(this.B||this.u||this.j?mm(this):this.bb())},t.bb=function(){mm(this)};function mm(a){if(a.h&&typeof o<"u"&&(!a.v[1]||Pn(a)!=4||a.Z()!=2)){if(a.u&&Pn(a)==4)mn(a.Ea,0,a);else if(et(a,"readystatechange"),Pn(a)==4){a.h=!1;try{const $=a.Z();e:switch($){case 200:case 201:case 202:case 204:case 206:case 304:case 1223:var h=!0;break e;default:h=!1}var f;if(!(f=h)){var y;if(y=$===0){var P=String(a.D).match(sm)[1]||null;!P&&l.self&&l.self.location&&(P=l.self.location.protocol.slice(0,-1)),y=!uE.test(P?P.toLowerCase():"")}f=y}if(f)et(a,"complete"),et(a,"success");else{a.m=6;try{var j=2<Pn(a)?a.g.statusText:""}catch{j=""}a.l=j+" ["+a.Z()+"]",pm(a)}}finally{Ha(a)}}}}function Ha(a,h){if(a.g){gm(a);const f=a.g,y=a.v[0]?()=>{}:null;a.g=null,a.v=null,h||et(a,"ready");try{f.onreadystatechange=y}catch{}}}function gm(a){a.I&&(l.clearTimeout(a.I),a.I=null)}t.isActive=function(){return!!this.g};function Pn(a){return a.g?a.g.readyState:0}t.Z=function(){try{return 2<Pn(this)?this.g.status:-1}catch{return-1}},t.oa=function(){try{return this.g?this.g.responseText:""}catch{return""}},t.Oa=function(a){if(this.g){var h=this.g.responseText;return a&&h.indexOf(a)==0&&(h=h.substring(a.length)),Da(h)}};function ym(a){try{if(!a.g)return null;if("response"in a.g)return a.g.response;switch(a.H){case"":case"text":return a.g.responseText;case"arraybuffer":if("mozResponseArrayBuffer"in a.g)return a.g.mozResponseArrayBuffer}return null}catch{return null}}function dE(a){const h={};a=(a.g&&2<=Pn(a)&&a.g.getAllResponseHeaders()||"").split(`\r
`);for(let y=0;y<a.length;y++){if(I(a[y]))continue;var f=A(a[y]);const P=f[0];if(f=f[1],typeof f!="string")continue;f=f.trim();const j=h[P]||[];h[P]=j,j.push(f)}w(h,function(y){return y.join(", ")})}t.Ba=function(){return this.m},t.Ka=function(){return typeof this.l=="string"?this.l:String(this.l)};function Qs(a,h,f){return f&&f.internalChannelParams&&f.internalChannelParams[a]||h}function vm(a){this.Aa=0,this.i=[],this.j=new De,this.ia=this.qa=this.I=this.W=this.g=this.ya=this.D=this.H=this.m=this.S=this.o=null,this.Ya=this.U=0,this.Va=Qs("failFast",!1,a),this.F=this.C=this.u=this.s=this.l=null,this.X=!0,this.za=this.T=-1,this.Y=this.v=this.B=0,this.Ta=Qs("baseRetryDelayMs",5e3,a),this.cb=Qs("retryDelaySeedMs",1e4,a),this.Wa=Qs("forwardChannelMaxRetries",2,a),this.wa=Qs("forwardChannelRequestTimeoutMs",2e4,a),this.pa=a&&a.xmlHttpFactory||void 0,this.Xa=a&&a.Tb||void 0,this.Ca=a&&a.useFetchStreams||!1,this.L=void 0,this.J=a&&a.supportsCrossDomainXhr||!1,this.K="",this.h=new Zp(a&&a.concurrentRequestLimit),this.Da=new aE,this.P=a&&a.fastHandshake||!1,this.O=a&&a.encodeInitMessageHeaders||!1,this.P&&this.O&&(this.O=!1),this.Ua=a&&a.Rb||!1,a&&a.xa&&this.j.xa(),a&&a.forceLongPolling&&(this.X=!1),this.ba=!this.P&&this.X&&a&&a.detectBufferingProxy||!1,this.ja=void 0,a&&a.longPollingTimeout&&0<a.longPollingTimeout&&(this.ja=a.longPollingTimeout),this.ca=void 0,this.R=0,this.M=!1,this.ka=this.A=null}t=vm.prototype,t.la=8,t.G=1,t.connect=function(a,h,f,y){Ge(0),this.W=a,this.H=h||{},f&&y!==void 0&&(this.H.OSID=f,this.H.OAID=y),this.F=this.X,this.I=Am(this,null,this.W),Ka(this)};function kc(a){if(_m(a),a.G==3){var h=a.U++,f=Rn(a.I);if(we(f,"SID",a.K),we(f,"RID",h),we(f,"TYPE","terminate"),Ys(a,f),h=new nr(a,a.j,h),h.L=2,h.v=Ba(Rn(f)),f=!1,l.navigator&&l.navigator.sendBeacon)try{f=l.navigator.sendBeacon(h.v.toString(),"")}catch{}!f&&l.Image&&(new Image().src=h.v,f=!0),f||(h.g=bm(h.j,null),h.g.ea(h.v)),h.F=Date.now(),Fa(h)}km(a)}function qa(a){a.g&&(bc(a),a.g.cancel(),a.g=null)}function _m(a){qa(a),a.u&&(l.clearTimeout(a.u),a.u=null),Ga(a),a.h.cancel(),a.s&&(typeof a.s=="number"&&l.clearTimeout(a.s),a.s=null)}function Ka(a){if(!em(a.h)&&!a.s){a.s=!0;var h=a.Ga;ee||K(),F||(ee(),F=!0),W.add(h,a),a.B=0}}function hE(a,h){return tm(a.h)>=a.h.j-(a.s?1:0)?!1:a.s?(a.i=h.D.concat(a.i),!0):a.G==1||a.G==2||a.B>=(a.Va?0:a.Wa)?!1:(a.s=re(v(a.Ga,a,h),Sm(a,a.B)),a.B++,!0)}t.Ga=function(a){if(this.s)if(this.s=null,this.G==1){if(!a){this.U=Math.floor(1e5*Math.random()),a=this.U++;const P=new nr(this,this.j,a);let j=this.o;if(this.S&&(j?(j=g(j),E(j,this.S)):j=this.S),this.m!==null||this.O||(P.H=j,j=null),this.P)e:{for(var h=0,f=0;f<this.i.length;f++){t:{var y=this.i[f];if("__data__"in y.map&&(y=y.map.__data__,typeof y=="string")){y=y.length;break t}y=void 0}if(y===void 0)break;if(h+=y,4096<h){h=f;break e}if(h===4096||f===this.i.length-1){h=f+1;break e}}h=1e3}else h=1e3;h=xm(this,P,h),f=Rn(this.I),we(f,"RID",a),we(f,"CVER",22),this.D&&we(f,"X-HTTP-Session-Id",this.D),Ys(this,f),j&&(this.O?h="headers="+encodeURIComponent(String(hm(j)))+"&"+h:this.m&&Sc(f,this.m,j)),Tc(this.h,P),this.Ua&&we(f,"TYPE","init"),this.P?(we(f,"$req",h),we(f,"SID","null"),P.T=!0,wc(P,f,null)):wc(P,f,h),this.G=2}}else this.G==3&&(a?wm(this,a):this.i.length==0||em(this.h)||wm(this))};function wm(a,h){var f;h?f=h.l:f=a.U++;const y=Rn(a.I);we(y,"SID",a.K),we(y,"RID",f),we(y,"AID",a.T),Ys(a,y),a.m&&a.o&&Sc(y,a.m,a.o),f=new nr(a,a.j,f,a.B+1),a.m===null&&(f.H=a.o),h&&(a.i=h.D.concat(a.i)),h=xm(a,f,1e3),f.I=Math.round(.5*a.wa)+Math.round(.5*a.wa*Math.random()),Tc(a.h,f),wc(f,y,h)}function Ys(a,h){a.H&&O(a.H,function(f,y){we(h,y,f)}),a.l&&im({},function(f,y){we(h,y,f)})}function xm(a,h,f){f=Math.min(a.i.length,f);var y=a.l?v(a.l.Na,a.l,a):null;e:{var P=a.i;let j=-1;for(;;){const $=["count="+f];j==-1?0<f?(j=P[0].g,$.push("ofs="+j)):j=0:$.push("ofs="+j);let ve=!0;for(let tt=0;tt<f;tt++){let fe=P[tt].g;const ut=P[tt].map;if(fe-=j,0>fe)j=Math.max(0,P[tt].g-100),ve=!1;else try{lE(ut,$,"req"+fe+"_")}catch{y&&y(ut)}}if(ve){y=$.join("&");break e}}}return a=a.i.splice(0,f),h.D=a,y}function Em(a){if(!a.g&&!a.u){a.Y=1;var h=a.Fa;ee||K(),F||(ee(),F=!0),W.add(h,a),a.v=0}}function Ac(a){return a.g||a.u||3<=a.v?!1:(a.Y++,a.u=re(v(a.Fa,a),Sm(a,a.v)),a.v++,!0)}t.Fa=function(){if(this.u=null,Im(this),this.ba&&!(this.M||this.g==null||0>=this.R)){var a=2*this.R;this.j.info("BP detection timer enabled: "+a),this.A=re(v(this.ab,this),a)}},t.ab=function(){this.A&&(this.A=null,this.j.info("BP detection timeout reached."),this.j.info("Buffering proxy detected and switch to long-polling!"),this.F=!1,this.M=!0,Ge(10),qa(this),Im(this))};function bc(a){a.A!=null&&(l.clearTimeout(a.A),a.A=null)}function Im(a){a.g=new nr(a,a.j,"rpc",a.Y),a.m===null&&(a.g.H=a.o),a.g.O=0;var h=Rn(a.qa);we(h,"RID","rpc"),we(h,"SID",a.K),we(h,"AID",a.T),we(h,"CI",a.F?"0":"1"),!a.F&&a.ja&&we(h,"TO",a.ja),we(h,"TYPE","xmlhttp"),Ys(a,h),a.m&&a.o&&Sc(h,a.m,a.o),a.L&&(a.g.I=a.L);var f=a.g;a=a.ia,f.L=1,f.v=Ba(Rn(h)),f.m=null,f.P=!0,Yp(f,a)}t.Za=function(){this.C!=null&&(this.C=null,qa(this),Ac(this),Ge(19))};function Ga(a){a.C!=null&&(l.clearTimeout(a.C),a.C=null)}function Tm(a,h){var f=null;if(a.g==h){Ga(a),bc(a),a.g=null;var y=2}else if(Ic(a.h,h))f=h.D,nm(a.h,h),y=1;else return;if(a.G!=0){if(h.o)if(y==1){f=h.m?h.m.length:0,h=Date.now()-h.F;var P=a.B;y=Ni(),et(y,new U(y,f)),Ka(a)}else Em(a);else if(P=h.s,P==3||P==0&&0<h.X||!(y==1&&hE(a,h)||y==2&&Ac(a)))switch(f&&0<f.length&&(h=a.h,h.i=h.i.concat(f)),P){case 1:Xr(a,5);break;case 4:Xr(a,10);break;case 3:Xr(a,6);break;default:Xr(a,2)}}}function Sm(a,h){let f=a.Ta+Math.floor(Math.random()*a.cb);return a.isActive()||(f*=2),f*h}function Xr(a,h){if(a.j.info("Error code "+h),h==2){var f=v(a.fb,a),y=a.Xa;const P=!y;y=new Yr(y||"//www.google.com/images/cleardot.gif"),l.location&&l.location.protocol=="http"||za(y,"https"),Ba(y),P?sE(y.toString(),f):oE(y.toString(),f)}else Ge(2);a.G=0,a.l&&a.l.sa(h),km(a),_m(a)}t.fb=function(a){a?(this.j.info("Successfully pinged google.com"),Ge(2)):(this.j.info("Failed to ping google.com"),Ge(1))};function km(a){if(a.G=0,a.ka=[],a.l){const h=rm(a.h);(h.length!=0||a.i.length!=0)&&(N(a.ka,h),N(a.ka,a.i),a.h.i.length=0,C(a.i),a.i.length=0),a.l.ra()}}function Am(a,h,f){var y=f instanceof Yr?Rn(f):new Yr(f);if(y.g!="")h&&(y.g=h+"."+y.g),Ua(y,y.s);else{var P=l.location;y=P.protocol,h=h?h+"."+P.hostname:P.hostname,P=+P.port;var j=new Yr(null);y&&za(j,y),h&&(j.g=h),P&&Ua(j,P),f&&(j.l=f),y=j}return f=a.D,h=a.ya,f&&h&&we(y,f,h),we(y,"VER",a.la),Ys(a,y),y}function bm(a,h,f){if(h&&!a.J)throw Error("Can't create secondary domain capable XhrIo object.");return h=a.Ca&&!a.pa?new je(new $a({eb:f})):new je(a.pa),h.Ha(a.J),h}t.isActive=function(){return!!this.l&&this.l.isActive(this)};function Cm(){}t=Cm.prototype,t.ua=function(){},t.ta=function(){},t.sa=function(){},t.ra=function(){},t.isActive=function(){return!0},t.Na=function(){};function Qa(){}Qa.prototype.g=function(a,h){return new jt(a,h)};function jt(a,h){Ne.call(this),this.g=new vm(h),this.l=a,this.h=h&&h.messageUrlParams||null,a=h&&h.messageHeaders||null,h&&h.clientProtocolHeaderRequired&&(a?a["X-Client-Protocol"]="webchannel":a={"X-Client-Protocol":"webchannel"}),this.g.o=a,a=h&&h.initMessageHeaders||null,h&&h.messageContentType&&(a?a["X-WebChannel-Content-Type"]=h.messageContentType:a={"X-WebChannel-Content-Type":h.messageContentType}),h&&h.va&&(a?a["X-WebChannel-Client-Profile"]=h.va:a={"X-WebChannel-Client-Profile":h.va}),this.g.S=a,(a=h&&h.Sb)&&!I(a)&&(this.g.m=a),this.v=h&&h.supportsCrossDomainXhr||!1,this.u=h&&h.sendRawJson||!1,(h=h&&h.httpSessionIdParam)&&!I(h)&&(this.g.D=h,a=this.h,a!==null&&h in a&&(a=this.h,h in a&&delete a[h])),this.j=new ji(this)}b(jt,Ne),jt.prototype.m=function(){this.g.l=this.j,this.v&&(this.g.J=!0),this.g.connect(this.l,this.h||void 0)},jt.prototype.close=function(){kc(this.g)},jt.prototype.o=function(a){var h=this.g;if(typeof a=="string"){var f={};f.__data__=a,a=f}else this.u&&(f={},f.__data__=Us(a),a=f);h.i.push(new Qx(h.Ya++,a)),h.G==3&&Ka(h)},jt.prototype.N=function(){this.g.l=null,delete this.j,kc(this.g),delete this.g,jt.aa.N.call(this)};function Rm(a){tr.call(this),a.__headers__&&(this.headers=a.__headers__,this.statusCode=a.__status__,delete a.__headers__,delete a.__status__);var h=a.__sm__;if(h){e:{for(const f in h){a=f;break e}a=void 0}(this.i=a)&&(a=this.i,h=h!==null&&a in h?h[a]:void 0),this.data=h}else this.data=a}b(Rm,tr);function Pm(){Bs.call(this),this.status=1}b(Pm,Bs);function ji(a){this.g=a}b(ji,Cm),ji.prototype.ua=function(){et(this.g,"a")},ji.prototype.ta=function(a){et(this.g,new Rm(a))},ji.prototype.sa=function(a){et(this.g,new Pm)},ji.prototype.ra=function(){et(this.g,"b")},Qa.prototype.createWebChannel=Qa.prototype.g,jt.prototype.send=jt.prototype.o,jt.prototype.open=jt.prototype.m,jt.prototype.close=jt.prototype.close,Lw=function(){return new Qa},Mw=function(){return Ni()},jw=Cn,wh={mb:0,pb:1,qb:2,Jb:3,Ob:4,Lb:5,Mb:6,Kb:7,Ib:8,Nb:9,PROXY:10,NOPROXY:11,Gb:12,Cb:13,Db:14,Bb:15,Eb:16,Fb:17,ib:18,hb:19,jb:20},Va.NO_ERROR=0,Va.TIMEOUT=8,Va.HTTP_ERROR=6,Ll=Va,Kp.COMPLETE="complete",Dw=Kp,er.EventType=Xt,Xt.OPEN="a",Xt.CLOSE="b",Xt.ERROR="c",Xt.MESSAGE="d",Ne.prototype.listen=Ne.prototype.K,fo=er,je.prototype.listenOnce=je.prototype.L,je.prototype.getLastError=je.prototype.Ka,je.prototype.getLastErrorCode=je.prototype.Ba,je.prototype.getStatus=je.prototype.Z,je.prototype.getResponseJson=je.prototype.Oa,je.prototype.getResponseText=je.prototype.oa,je.prototype.send=je.prototype.ea,je.prototype.setWithCredentials=je.prototype.Ha,Nw=je}).apply(typeof ml<"u"?ml:typeof self<"u"?self:typeof window<"u"?window:{});const wy="@firebase/firestore";/**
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
 */class pt{constructor(e){this.uid=e}isAuthenticated(){return this.uid!=null}toKey(){return this.isAuthenticated()?"uid:"+this.uid:"anonymous-user"}isEqual(e){return e.uid===this.uid}}pt.UNAUTHENTICATED=new pt(null),pt.GOOGLE_CREDENTIALS=new pt("google-credentials-uid"),pt.FIRST_PARTY=new pt("first-party-uid"),pt.MOCK_USER=new pt("mock-user");/**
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
 */let Rs="10.14.0";/**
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
 */const mi=new Hu("@firebase/firestore");function so(){return mi.logLevel}function G(t,...e){if(mi.logLevel<=le.DEBUG){const n=e.map(sp);mi.debug(`Firestore (${Rs}): ${t}`,...n)}}function Kn(t,...e){if(mi.logLevel<=le.ERROR){const n=e.map(sp);mi.error(`Firestore (${Rs}): ${t}`,...n)}}function vs(t,...e){if(mi.logLevel<=le.WARN){const n=e.map(sp);mi.warn(`Firestore (${Rs}): ${t}`,...n)}}function sp(t){if(typeof t=="string")return t;try{/**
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
*/return function(n){return JSON.stringify(n)}(t)}catch{return t}}/**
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
 */function Z(t="Unexpected state"){const e=`FIRESTORE (${Rs}) INTERNAL ASSERTION FAILED: `+t;throw Kn(e),new Error(e)}function ge(t,e){t||Z()}function ne(t,e){return t}/**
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
 */const L={OK:"ok",CANCELLED:"cancelled",UNKNOWN:"unknown",INVALID_ARGUMENT:"invalid-argument",DEADLINE_EXCEEDED:"deadline-exceeded",NOT_FOUND:"not-found",ALREADY_EXISTS:"already-exists",PERMISSION_DENIED:"permission-denied",UNAUTHENTICATED:"unauthenticated",RESOURCE_EXHAUSTED:"resource-exhausted",FAILED_PRECONDITION:"failed-precondition",ABORTED:"aborted",OUT_OF_RANGE:"out-of-range",UNIMPLEMENTED:"unimplemented",INTERNAL:"internal",UNAVAILABLE:"unavailable",DATA_LOSS:"data-loss"};class H extends hn{constructor(e,n){super(e,n),this.code=e,this.message=n,this.toString=()=>`${this.name}: [code=${this.code}]: ${this.message}`}}/**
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
 */class br{constructor(){this.promise=new Promise((e,n)=>{this.resolve=e,this.reject=n})}}/**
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
 */class Vw{constructor(e,n){this.user=n,this.type="OAuth",this.headers=new Map,this.headers.set("Authorization",`Bearer ${e}`)}}class OA{getToken(){return Promise.resolve(null)}invalidateToken(){}start(e,n){e.enqueueRetryable(()=>n(pt.UNAUTHENTICATED))}shutdown(){}}class FA{constructor(e){this.token=e,this.changeListener=null}getToken(){return Promise.resolve(this.token)}invalidateToken(){}start(e,n){this.changeListener=n,e.enqueueRetryable(()=>n(this.token.user))}shutdown(){this.changeListener=null}}class zA{constructor(e){this.t=e,this.currentUser=pt.UNAUTHENTICATED,this.i=0,this.forceRefresh=!1,this.auth=null}start(e,n){ge(this.o===void 0);let r=this.i;const i=u=>this.i!==r?(r=this.i,n(u)):Promise.resolve();let s=new br;this.o=()=>{this.i++,this.currentUser=this.u(),s.resolve(),s=new br,e.enqueueRetryable(()=>i(this.currentUser))};const o=()=>{const u=s;e.enqueueRetryable(async()=>{await u.promise,await i(this.currentUser)})},l=u=>{G("FirebaseAuthCredentialsProvider","Auth detected"),this.auth=u,this.o&&(this.auth.addAuthTokenListener(this.o),o())};this.t.onInit(u=>l(u)),setTimeout(()=>{if(!this.auth){const u=this.t.getImmediate({optional:!0});u?l(u):(G("FirebaseAuthCredentialsProvider","Auth not yet detected"),s.resolve(),s=new br)}},0),o()}getToken(){const e=this.i,n=this.forceRefresh;return this.forceRefresh=!1,this.auth?this.auth.getToken(n).then(r=>this.i!==e?(G("FirebaseAuthCredentialsProvider","getToken aborted due to token change."),this.getToken()):r?(ge(typeof r.accessToken=="string"),new Vw(r.accessToken,this.currentUser)):null):Promise.resolve(null)}invalidateToken(){this.forceRefresh=!0}shutdown(){this.auth&&this.o&&this.auth.removeAuthTokenListener(this.o),this.o=void 0}u(){const e=this.auth&&this.auth.getUid();return ge(e===null||typeof e=="string"),new pt(e)}}class UA{constructor(e,n,r){this.l=e,this.h=n,this.P=r,this.type="FirstParty",this.user=pt.FIRST_PARTY,this.I=new Map}T(){return this.P?this.P():null}get headers(){this.I.set("X-Goog-AuthUser",this.l);const e=this.T();return e&&this.I.set("Authorization",e),this.h&&this.I.set("X-Goog-Iam-Authorization-Token",this.h),this.I}}class BA{constructor(e,n,r){this.l=e,this.h=n,this.P=r}getToken(){return Promise.resolve(new UA(this.l,this.h,this.P))}start(e,n){e.enqueueRetryable(()=>n(pt.FIRST_PARTY))}shutdown(){}invalidateToken(){}}class $A{constructor(e){this.value=e,this.type="AppCheck",this.headers=new Map,e&&e.length>0&&this.headers.set("x-firebase-appcheck",this.value)}}class WA{constructor(e){this.A=e,this.forceRefresh=!1,this.appCheck=null,this.R=null}start(e,n){ge(this.o===void 0);const r=s=>{s.error!=null&&G("FirebaseAppCheckTokenProvider",`Error getting App Check token; using placeholder token instead. Error: ${s.error.message}`);const o=s.token!==this.R;return this.R=s.token,G("FirebaseAppCheckTokenProvider",`Received ${o?"new":"existing"} token.`),o?n(s.token):Promise.resolve()};this.o=s=>{e.enqueueRetryable(()=>r(s))};const i=s=>{G("FirebaseAppCheckTokenProvider","AppCheck detected"),this.appCheck=s,this.o&&this.appCheck.addTokenListener(this.o)};this.A.onInit(s=>i(s)),setTimeout(()=>{if(!this.appCheck){const s=this.A.getImmediate({optional:!0});s?i(s):G("FirebaseAppCheckTokenProvider","AppCheck not yet detected")}},0)}getToken(){const e=this.forceRefresh;return this.forceRefresh=!1,this.appCheck?this.appCheck.getToken(e).then(n=>n?(ge(typeof n.token=="string"),this.R=n.token,new $A(n.token)):null):Promise.resolve(null)}invalidateToken(){this.forceRefresh=!0}shutdown(){this.appCheck&&this.o&&this.appCheck.removeTokenListener(this.o),this.o=void 0}}/**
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
 */function HA(t){const e=typeof self<"u"&&(self.crypto||self.msCrypto),n=new Uint8Array(t);if(e&&typeof e.getRandomValues=="function")e.getRandomValues(n);else for(let r=0;r<t;r++)n[r]=Math.floor(256*Math.random());return n}/**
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
 */class Ow{static newId(){const e="ABCDEFGHIJKLMNOPQRSTUVWXYZabcdefghijklmnopqrstuvwxyz0123456789",n=Math.floor(256/e.length)*e.length;let r="";for(;r.length<20;){const i=HA(40);for(let s=0;s<i.length;++s)r.length<20&&i[s]<n&&(r+=e.charAt(i[s]%e.length))}return r}}function pe(t,e){return t<e?-1:t>e?1:0}function _s(t,e,n){return t.length===e.length&&t.every((r,i)=>n(r,e[i]))}/**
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
 */class qe{constructor(e,n){if(this.seconds=e,this.nanoseconds=n,n<0)throw new H(L.INVALID_ARGUMENT,"Timestamp nanoseconds out of range: "+n);if(n>=1e9)throw new H(L.INVALID_ARGUMENT,"Timestamp nanoseconds out of range: "+n);if(e<-62135596800)throw new H(L.INVALID_ARGUMENT,"Timestamp seconds out of range: "+e);if(e>=253402300800)throw new H(L.INVALID_ARGUMENT,"Timestamp seconds out of range: "+e)}static now(){return qe.fromMillis(Date.now())}static fromDate(e){return qe.fromMillis(e.getTime())}static fromMillis(e){const n=Math.floor(e/1e3),r=Math.floor(1e6*(e-1e3*n));return new qe(n,r)}toDate(){return new Date(this.toMillis())}toMillis(){return 1e3*this.seconds+this.nanoseconds/1e6}_compareTo(e){return this.seconds===e.seconds?pe(this.nanoseconds,e.nanoseconds):pe(this.seconds,e.seconds)}isEqual(e){return e.seconds===this.seconds&&e.nanoseconds===this.nanoseconds}toString(){return"Timestamp(seconds="+this.seconds+", nanoseconds="+this.nanoseconds+")"}toJSON(){return{seconds:this.seconds,nanoseconds:this.nanoseconds}}valueOf(){const e=this.seconds- -62135596800;return String(e).padStart(12,"0")+"."+String(this.nanoseconds).padStart(9,"0")}}/**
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
 */class te{constructor(e){this.timestamp=e}static fromTimestamp(e){return new te(e)}static min(){return new te(new qe(0,0))}static max(){return new te(new qe(253402300799,999999999))}compareTo(e){return this.timestamp._compareTo(e.timestamp)}isEqual(e){return this.timestamp.isEqual(e.timestamp)}toMicroseconds(){return 1e6*this.timestamp.seconds+this.timestamp.nanoseconds/1e3}toString(){return"SnapshotVersion("+this.timestamp.toString()+")"}toTimestamp(){return this.timestamp}}/**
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
 */class na{constructor(e,n,r){n===void 0?n=0:n>e.length&&Z(),r===void 0?r=e.length-n:r>e.length-n&&Z(),this.segments=e,this.offset=n,this.len=r}get length(){return this.len}isEqual(e){return na.comparator(this,e)===0}child(e){const n=this.segments.slice(this.offset,this.limit());return e instanceof na?e.forEach(r=>{n.push(r)}):n.push(e),this.construct(n)}limit(){return this.offset+this.length}popFirst(e){return e=e===void 0?1:e,this.construct(this.segments,this.offset+e,this.length-e)}popLast(){return this.construct(this.segments,this.offset,this.length-1)}firstSegment(){return this.segments[this.offset]}lastSegment(){return this.get(this.length-1)}get(e){return this.segments[this.offset+e]}isEmpty(){return this.length===0}isPrefixOf(e){if(e.length<this.length)return!1;for(let n=0;n<this.length;n++)if(this.get(n)!==e.get(n))return!1;return!0}isImmediateParentOf(e){if(this.length+1!==e.length)return!1;for(let n=0;n<this.length;n++)if(this.get(n)!==e.get(n))return!1;return!0}forEach(e){for(let n=this.offset,r=this.limit();n<r;n++)e(this.segments[n])}toArray(){return this.segments.slice(this.offset,this.limit())}static comparator(e,n){const r=Math.min(e.length,n.length);for(let i=0;i<r;i++){const s=e.get(i),o=n.get(i);if(s<o)return-1;if(s>o)return 1}return e.length<n.length?-1:e.length>n.length?1:0}}class Ee extends na{construct(e,n,r){return new Ee(e,n,r)}canonicalString(){return this.toArray().join("/")}toString(){return this.canonicalString()}toUriEncodedString(){return this.toArray().map(encodeURIComponent).join("/")}static fromString(...e){const n=[];for(const r of e){if(r.indexOf("//")>=0)throw new H(L.INVALID_ARGUMENT,`Invalid segment (${r}). Paths must not contain // in them.`);n.push(...r.split("/").filter(i=>i.length>0))}return new Ee(n)}static emptyPath(){return new Ee([])}}const qA=/^[_a-zA-Z][_a-zA-Z0-9]*$/;class it extends na{construct(e,n,r){return new it(e,n,r)}static isValidIdentifier(e){return qA.test(e)}canonicalString(){return this.toArray().map(e=>(e=e.replace(/\\/g,"\\\\").replace(/`/g,"\\`"),it.isValidIdentifier(e)||(e="`"+e+"`"),e)).join(".")}toString(){return this.canonicalString()}isKeyField(){return this.length===1&&this.get(0)==="__name__"}static keyField(){return new it(["__name__"])}static fromServerFormat(e){const n=[];let r="",i=0;const s=()=>{if(r.length===0)throw new H(L.INVALID_ARGUMENT,`Invalid field path (${e}). Paths must not be empty, begin with '.', end with '.', or contain '..'`);n.push(r),r=""};let o=!1;for(;i<e.length;){const l=e[i];if(l==="\\"){if(i+1===e.length)throw new H(L.INVALID_ARGUMENT,"Path has trailing escape character: "+e);const u=e[i+1];if(u!=="\\"&&u!=="."&&u!=="`")throw new H(L.INVALID_ARGUMENT,"Path has invalid escape sequence: "+e);r+=u,i+=2}else l==="`"?(o=!o,i++):l!=="."||o?(r+=l,i++):(s(),i++)}if(s(),o)throw new H(L.INVALID_ARGUMENT,"Unterminated ` in path: "+e);return new it(n)}static emptyPath(){return new it([])}}/**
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
 */class Q{constructor(e){this.path=e}static fromPath(e){return new Q(Ee.fromString(e))}static fromName(e){return new Q(Ee.fromString(e).popFirst(5))}static empty(){return new Q(Ee.emptyPath())}get collectionGroup(){return this.path.popLast().lastSegment()}hasCollectionId(e){return this.path.length>=2&&this.path.get(this.path.length-2)===e}getCollectionGroup(){return this.path.get(this.path.length-2)}getCollectionPath(){return this.path.popLast()}isEqual(e){return e!==null&&Ee.comparator(this.path,e.path)===0}toString(){return this.path.toString()}static comparator(e,n){return Ee.comparator(e.path,n.path)}static isDocumentKey(e){return e.length%2==0}static fromSegments(e){return new Q(new Ee(e.slice()))}}function KA(t,e){const n=t.toTimestamp().seconds,r=t.toTimestamp().nanoseconds+1,i=te.fromTimestamp(r===1e9?new qe(n+1,0):new qe(n,r));return new Dr(i,Q.empty(),e)}function GA(t){return new Dr(t.readTime,t.key,-1)}class Dr{constructor(e,n,r){this.readTime=e,this.documentKey=n,this.largestBatchId=r}static min(){return new Dr(te.min(),Q.empty(),-1)}static max(){return new Dr(te.max(),Q.empty(),-1)}}function QA(t,e){let n=t.readTime.compareTo(e.readTime);return n!==0?n:(n=Q.comparator(t.documentKey,e.documentKey),n!==0?n:pe(t.largestBatchId,e.largestBatchId))}/**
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
 */const YA="The current tab is not in the required state to perform this operation. It might be necessary to refresh the browser tab.";class XA{constructor(){this.onCommittedListeners=[]}addOnCommittedListener(e){this.onCommittedListeners.push(e)}raiseOnCommittedEvent(){this.onCommittedListeners.forEach(e=>e())}}/**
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
 */async function Ea(t){if(t.code!==L.FAILED_PRECONDITION||t.message!==YA)throw t;G("LocalStore","Unexpectedly lost primary lease")}/**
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
 */class z{constructor(e){this.nextCallback=null,this.catchCallback=null,this.result=void 0,this.error=void 0,this.isDone=!1,this.callbackAttached=!1,e(n=>{this.isDone=!0,this.result=n,this.nextCallback&&this.nextCallback(n)},n=>{this.isDone=!0,this.error=n,this.catchCallback&&this.catchCallback(n)})}catch(e){return this.next(void 0,e)}next(e,n){return this.callbackAttached&&Z(),this.callbackAttached=!0,this.isDone?this.error?this.wrapFailure(n,this.error):this.wrapSuccess(e,this.result):new z((r,i)=>{this.nextCallback=s=>{this.wrapSuccess(e,s).next(r,i)},this.catchCallback=s=>{this.wrapFailure(n,s).next(r,i)}})}toPromise(){return new Promise((e,n)=>{this.next(e,n)})}wrapUserFunction(e){try{const n=e();return n instanceof z?n:z.resolve(n)}catch(n){return z.reject(n)}}wrapSuccess(e,n){return e?this.wrapUserFunction(()=>e(n)):z.resolve(n)}wrapFailure(e,n){return e?this.wrapUserFunction(()=>e(n)):z.reject(n)}static resolve(e){return new z((n,r)=>{n(e)})}static reject(e){return new z((n,r)=>{r(e)})}static waitFor(e){return new z((n,r)=>{let i=0,s=0,o=!1;e.forEach(l=>{++i,l.next(()=>{++s,o&&s===i&&n()},u=>r(u))}),o=!0,s===i&&n()})}static or(e){let n=z.resolve(!1);for(const r of e)n=n.next(i=>i?z.resolve(i):r());return n}static forEach(e,n){const r=[];return e.forEach((i,s)=>{r.push(n.call(this,i,s))}),this.waitFor(r)}static mapArray(e,n){return new z((r,i)=>{const s=e.length,o=new Array(s);let l=0;for(let u=0;u<s;u++){const d=u;n(e[d]).next(p=>{o[d]=p,++l,l===s&&r(o)},p=>i(p))}})}static doWhile(e,n){return new z((r,i)=>{const s=()=>{e()===!0?n().next(()=>{s()},i):r()};s()})}}function JA(t){const e=t.match(/Android ([\d.]+)/i),n=e?e[1].split(".").slice(0,2).join("."):"-1";return Number(n)}function Ia(t){return t.name==="IndexedDbTransactionError"}/**
 * @license
 * Copyright 2018 Google LLC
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
 */class op{constructor(e,n){this.previousValue=e,n&&(n.sequenceNumberHandler=r=>this.ie(r),this.se=r=>n.writeSequenceNumber(r))}ie(e){return this.previousValue=Math.max(e,this.previousValue),this.previousValue}next(){const e=++this.previousValue;return this.se&&this.se(e),e}}op.oe=-1;function Yu(t){return t==null}function yu(t){return t===0&&1/t==-1/0}function ZA(t){return typeof t=="number"&&Number.isInteger(t)&&!yu(t)&&t<=Number.MAX_SAFE_INTEGER&&t>=Number.MIN_SAFE_INTEGER}/**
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
 */function xy(t){let e=0;for(const n in t)Object.prototype.hasOwnProperty.call(t,n)&&e++;return e}function Ti(t,e){for(const n in t)Object.prototype.hasOwnProperty.call(t,n)&&e(n,t[n])}function Fw(t){for(const e in t)if(Object.prototype.hasOwnProperty.call(t,e))return!1;return!0}/**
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
 */class Pe{constructor(e,n){this.comparator=e,this.root=n||rt.EMPTY}insert(e,n){return new Pe(this.comparator,this.root.insert(e,n,this.comparator).copy(null,null,rt.BLACK,null,null))}remove(e){return new Pe(this.comparator,this.root.remove(e,this.comparator).copy(null,null,rt.BLACK,null,null))}get(e){let n=this.root;for(;!n.isEmpty();){const r=this.comparator(e,n.key);if(r===0)return n.value;r<0?n=n.left:r>0&&(n=n.right)}return null}indexOf(e){let n=0,r=this.root;for(;!r.isEmpty();){const i=this.comparator(e,r.key);if(i===0)return n+r.left.size;i<0?r=r.left:(n+=r.left.size+1,r=r.right)}return-1}isEmpty(){return this.root.isEmpty()}get size(){return this.root.size}minKey(){return this.root.minKey()}maxKey(){return this.root.maxKey()}inorderTraversal(e){return this.root.inorderTraversal(e)}forEach(e){this.inorderTraversal((n,r)=>(e(n,r),!1))}toString(){const e=[];return this.inorderTraversal((n,r)=>(e.push(`${n}:${r}`),!1)),`{${e.join(", ")}}`}reverseTraversal(e){return this.root.reverseTraversal(e)}getIterator(){return new gl(this.root,null,this.comparator,!1)}getIteratorFrom(e){return new gl(this.root,e,this.comparator,!1)}getReverseIterator(){return new gl(this.root,null,this.comparator,!0)}getReverseIteratorFrom(e){return new gl(this.root,e,this.comparator,!0)}}class gl{constructor(e,n,r,i){this.isReverse=i,this.nodeStack=[];let s=1;for(;!e.isEmpty();)if(s=n?r(e.key,n):1,n&&i&&(s*=-1),s<0)e=this.isReverse?e.left:e.right;else{if(s===0){this.nodeStack.push(e);break}this.nodeStack.push(e),e=this.isReverse?e.right:e.left}}getNext(){let e=this.nodeStack.pop();const n={key:e.key,value:e.value};if(this.isReverse)for(e=e.left;!e.isEmpty();)this.nodeStack.push(e),e=e.right;else for(e=e.right;!e.isEmpty();)this.nodeStack.push(e),e=e.left;return n}hasNext(){return this.nodeStack.length>0}peek(){if(this.nodeStack.length===0)return null;const e=this.nodeStack[this.nodeStack.length-1];return{key:e.key,value:e.value}}}class rt{constructor(e,n,r,i,s){this.key=e,this.value=n,this.color=r??rt.RED,this.left=i??rt.EMPTY,this.right=s??rt.EMPTY,this.size=this.left.size+1+this.right.size}copy(e,n,r,i,s){return new rt(e??this.key,n??this.value,r??this.color,i??this.left,s??this.right)}isEmpty(){return!1}inorderTraversal(e){return this.left.inorderTraversal(e)||e(this.key,this.value)||this.right.inorderTraversal(e)}reverseTraversal(e){return this.right.reverseTraversal(e)||e(this.key,this.value)||this.left.reverseTraversal(e)}min(){return this.left.isEmpty()?this:this.left.min()}minKey(){return this.min().key}maxKey(){return this.right.isEmpty()?this.key:this.right.maxKey()}insert(e,n,r){let i=this;const s=r(e,i.key);return i=s<0?i.copy(null,null,null,i.left.insert(e,n,r),null):s===0?i.copy(null,n,null,null,null):i.copy(null,null,null,null,i.right.insert(e,n,r)),i.fixUp()}removeMin(){if(this.left.isEmpty())return rt.EMPTY;let e=this;return e.left.isRed()||e.left.left.isRed()||(e=e.moveRedLeft()),e=e.copy(null,null,null,e.left.removeMin(),null),e.fixUp()}remove(e,n){let r,i=this;if(n(e,i.key)<0)i.left.isEmpty()||i.left.isRed()||i.left.left.isRed()||(i=i.moveRedLeft()),i=i.copy(null,null,null,i.left.remove(e,n),null);else{if(i.left.isRed()&&(i=i.rotateRight()),i.right.isEmpty()||i.right.isRed()||i.right.left.isRed()||(i=i.moveRedRight()),n(e,i.key)===0){if(i.right.isEmpty())return rt.EMPTY;r=i.right.min(),i=i.copy(r.key,r.value,null,null,i.right.removeMin())}i=i.copy(null,null,null,null,i.right.remove(e,n))}return i.fixUp()}isRed(){return this.color}fixUp(){let e=this;return e.right.isRed()&&!e.left.isRed()&&(e=e.rotateLeft()),e.left.isRed()&&e.left.left.isRed()&&(e=e.rotateRight()),e.left.isRed()&&e.right.isRed()&&(e=e.colorFlip()),e}moveRedLeft(){let e=this.colorFlip();return e.right.left.isRed()&&(e=e.copy(null,null,null,null,e.right.rotateRight()),e=e.rotateLeft(),e=e.colorFlip()),e}moveRedRight(){let e=this.colorFlip();return e.left.left.isRed()&&(e=e.rotateRight(),e=e.colorFlip()),e}rotateLeft(){const e=this.copy(null,null,rt.RED,null,this.right.left);return this.right.copy(null,null,this.color,e,null)}rotateRight(){const e=this.copy(null,null,rt.RED,this.left.right,null);return this.left.copy(null,null,this.color,null,e)}colorFlip(){const e=this.left.copy(null,null,!this.left.color,null,null),n=this.right.copy(null,null,!this.right.color,null,null);return this.copy(null,null,!this.color,e,n)}checkMaxDepth(){const e=this.check();return Math.pow(2,e)<=this.size+1}check(){if(this.isRed()&&this.left.isRed()||this.right.isRed())throw Z();const e=this.left.check();if(e!==this.right.check())throw Z();return e+(this.isRed()?0:1)}}rt.EMPTY=null,rt.RED=!0,rt.BLACK=!1;rt.EMPTY=new class{constructor(){this.size=0}get key(){throw Z()}get value(){throw Z()}get color(){throw Z()}get left(){throw Z()}get right(){throw Z()}copy(e,n,r,i,s){return this}insert(e,n,r){return new rt(e,n)}remove(e,n){return this}isEmpty(){return!0}inorderTraversal(e){return!1}reverseTraversal(e){return!1}minKey(){return null}maxKey(){return null}isRed(){return!1}checkMaxDepth(){return!0}check(){return 0}};/**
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
 */class ot{constructor(e){this.comparator=e,this.data=new Pe(this.comparator)}has(e){return this.data.get(e)!==null}first(){return this.data.minKey()}last(){return this.data.maxKey()}get size(){return this.data.size}indexOf(e){return this.data.indexOf(e)}forEach(e){this.data.inorderTraversal((n,r)=>(e(n),!1))}forEachInRange(e,n){const r=this.data.getIteratorFrom(e[0]);for(;r.hasNext();){const i=r.getNext();if(this.comparator(i.key,e[1])>=0)return;n(i.key)}}forEachWhile(e,n){let r;for(r=n!==void 0?this.data.getIteratorFrom(n):this.data.getIterator();r.hasNext();)if(!e(r.getNext().key))return}firstAfterOrEqual(e){const n=this.data.getIteratorFrom(e);return n.hasNext()?n.getNext().key:null}getIterator(){return new Ey(this.data.getIterator())}getIteratorFrom(e){return new Ey(this.data.getIteratorFrom(e))}add(e){return this.copy(this.data.remove(e).insert(e,!0))}delete(e){return this.has(e)?this.copy(this.data.remove(e)):this}isEmpty(){return this.data.isEmpty()}unionWith(e){let n=this;return n.size<e.size&&(n=e,e=this),e.forEach(r=>{n=n.add(r)}),n}isEqual(e){if(!(e instanceof ot)||this.size!==e.size)return!1;const n=this.data.getIterator(),r=e.data.getIterator();for(;n.hasNext();){const i=n.getNext().key,s=r.getNext().key;if(this.comparator(i,s)!==0)return!1}return!0}toArray(){const e=[];return this.forEach(n=>{e.push(n)}),e}toString(){const e=[];return this.forEach(n=>e.push(n)),"SortedSet("+e.toString()+")"}copy(e){const n=new ot(this.comparator);return n.data=e,n}}class Ey{constructor(e){this.iter=e}getNext(){return this.iter.getNext().key}hasNext(){return this.iter.hasNext()}}/**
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
 */class Vt{constructor(e){this.fields=e,e.sort(it.comparator)}static empty(){return new Vt([])}unionWith(e){let n=new ot(it.comparator);for(const r of this.fields)n=n.add(r);for(const r of e)n=n.add(r);return new Vt(n.toArray())}covers(e){for(const n of this.fields)if(n.isPrefixOf(e))return!0;return!1}isEqual(e){return _s(this.fields,e.fields,(n,r)=>n.isEqual(r))}}/**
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
 */class zw extends Error{constructor(){super(...arguments),this.name="Base64DecodeError"}}/**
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
 */class lt{constructor(e){this.binaryString=e}static fromBase64String(e){const n=function(i){try{return atob(i)}catch(s){throw typeof DOMException<"u"&&s instanceof DOMException?new zw("Invalid base64 string: "+s):s}}(e);return new lt(n)}static fromUint8Array(e){const n=function(i){let s="";for(let o=0;o<i.length;++o)s+=String.fromCharCode(i[o]);return s}(e);return new lt(n)}[Symbol.iterator](){let e=0;return{next:()=>e<this.binaryString.length?{value:this.binaryString.charCodeAt(e++),done:!1}:{value:void 0,done:!0}}}toBase64(){return function(n){return btoa(n)}(this.binaryString)}toUint8Array(){return function(n){const r=new Uint8Array(n.length);for(let i=0;i<n.length;i++)r[i]=n.charCodeAt(i);return r}(this.binaryString)}approximateByteSize(){return 2*this.binaryString.length}compareTo(e){return pe(this.binaryString,e.binaryString)}isEqual(e){return this.binaryString===e.binaryString}}lt.EMPTY_BYTE_STRING=new lt("");const eb=new RegExp(/^\d{4}-\d\d-\d\dT\d\d:\d\d:\d\d(?:\.(\d+))?Z$/);function jr(t){if(ge(!!t),typeof t=="string"){let e=0;const n=eb.exec(t);if(ge(!!n),n[1]){let i=n[1];i=(i+"000000000").substr(0,9),e=Number(i)}const r=new Date(t);return{seconds:Math.floor(r.getTime()/1e3),nanos:e}}return{seconds:Oe(t.seconds),nanos:Oe(t.nanos)}}function Oe(t){return typeof t=="number"?t:typeof t=="string"?Number(t):0}function gi(t){return typeof t=="string"?lt.fromBase64String(t):lt.fromUint8Array(t)}/**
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
 */function ap(t){var e,n;return((n=(((e=t==null?void 0:t.mapValue)===null||e===void 0?void 0:e.fields)||{}).__type__)===null||n===void 0?void 0:n.stringValue)==="server_timestamp"}function lp(t){const e=t.mapValue.fields.__previous_value__;return ap(e)?lp(e):e}function ra(t){const e=jr(t.mapValue.fields.__local_write_time__.timestampValue);return new qe(e.seconds,e.nanos)}/**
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
 */class tb{constructor(e,n,r,i,s,o,l,u,d){this.databaseId=e,this.appId=n,this.persistenceKey=r,this.host=i,this.ssl=s,this.forceLongPolling=o,this.autoDetectLongPolling=l,this.longPollingOptions=u,this.useFetchStreams=d}}class ia{constructor(e,n){this.projectId=e,this.database=n||"(default)"}static empty(){return new ia("","")}get isDefaultDatabase(){return this.database==="(default)"}isEqual(e){return e instanceof ia&&e.projectId===this.projectId&&e.database===this.database}}/**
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
 */const yl={mapValue:{}};function yi(t){return"nullValue"in t?0:"booleanValue"in t?1:"integerValue"in t||"doubleValue"in t?2:"timestampValue"in t?3:"stringValue"in t?5:"bytesValue"in t?6:"referenceValue"in t?7:"geoPointValue"in t?8:"arrayValue"in t?9:"mapValue"in t?ap(t)?4:rb(t)?9007199254740991:nb(t)?10:11:Z()}function An(t,e){if(t===e)return!0;const n=yi(t);if(n!==yi(e))return!1;switch(n){case 0:case 9007199254740991:return!0;case 1:return t.booleanValue===e.booleanValue;case 4:return ra(t).isEqual(ra(e));case 3:return function(i,s){if(typeof i.timestampValue=="string"&&typeof s.timestampValue=="string"&&i.timestampValue.length===s.timestampValue.length)return i.timestampValue===s.timestampValue;const o=jr(i.timestampValue),l=jr(s.timestampValue);return o.seconds===l.seconds&&o.nanos===l.nanos}(t,e);case 5:return t.stringValue===e.stringValue;case 6:return function(i,s){return gi(i.bytesValue).isEqual(gi(s.bytesValue))}(t,e);case 7:return t.referenceValue===e.referenceValue;case 8:return function(i,s){return Oe(i.geoPointValue.latitude)===Oe(s.geoPointValue.latitude)&&Oe(i.geoPointValue.longitude)===Oe(s.geoPointValue.longitude)}(t,e);case 2:return function(i,s){if("integerValue"in i&&"integerValue"in s)return Oe(i.integerValue)===Oe(s.integerValue);if("doubleValue"in i&&"doubleValue"in s){const o=Oe(i.doubleValue),l=Oe(s.doubleValue);return o===l?yu(o)===yu(l):isNaN(o)&&isNaN(l)}return!1}(t,e);case 9:return _s(t.arrayValue.values||[],e.arrayValue.values||[],An);case 10:case 11:return function(i,s){const o=i.mapValue.fields||{},l=s.mapValue.fields||{};if(xy(o)!==xy(l))return!1;for(const u in o)if(o.hasOwnProperty(u)&&(l[u]===void 0||!An(o[u],l[u])))return!1;return!0}(t,e);default:return Z()}}function sa(t,e){return(t.values||[]).find(n=>An(n,e))!==void 0}function ws(t,e){if(t===e)return 0;const n=yi(t),r=yi(e);if(n!==r)return pe(n,r);switch(n){case 0:case 9007199254740991:return 0;case 1:return pe(t.booleanValue,e.booleanValue);case 2:return function(s,o){const l=Oe(s.integerValue||s.doubleValue),u=Oe(o.integerValue||o.doubleValue);return l<u?-1:l>u?1:l===u?0:isNaN(l)?isNaN(u)?0:-1:1}(t,e);case 3:return Iy(t.timestampValue,e.timestampValue);case 4:return Iy(ra(t),ra(e));case 5:return pe(t.stringValue,e.stringValue);case 6:return function(s,o){const l=gi(s),u=gi(o);return l.compareTo(u)}(t.bytesValue,e.bytesValue);case 7:return function(s,o){const l=s.split("/"),u=o.split("/");for(let d=0;d<l.length&&d<u.length;d++){const p=pe(l[d],u[d]);if(p!==0)return p}return pe(l.length,u.length)}(t.referenceValue,e.referenceValue);case 8:return function(s,o){const l=pe(Oe(s.latitude),Oe(o.latitude));return l!==0?l:pe(Oe(s.longitude),Oe(o.longitude))}(t.geoPointValue,e.geoPointValue);case 9:return Ty(t.arrayValue,e.arrayValue);case 10:return function(s,o){var l,u,d,p;const m=s.fields||{},v=o.fields||{},T=(l=m.value)===null||l===void 0?void 0:l.arrayValue,b=(u=v.value)===null||u===void 0?void 0:u.arrayValue,C=pe(((d=T==null?void 0:T.values)===null||d===void 0?void 0:d.length)||0,((p=b==null?void 0:b.values)===null||p===void 0?void 0:p.length)||0);return C!==0?C:Ty(T,b)}(t.mapValue,e.mapValue);case 11:return function(s,o){if(s===yl.mapValue&&o===yl.mapValue)return 0;if(s===yl.mapValue)return 1;if(o===yl.mapValue)return-1;const l=s.fields||{},u=Object.keys(l),d=o.fields||{},p=Object.keys(d);u.sort(),p.sort();for(let m=0;m<u.length&&m<p.length;++m){const v=pe(u[m],p[m]);if(v!==0)return v;const T=ws(l[u[m]],d[p[m]]);if(T!==0)return T}return pe(u.length,p.length)}(t.mapValue,e.mapValue);default:throw Z()}}function Iy(t,e){if(typeof t=="string"&&typeof e=="string"&&t.length===e.length)return pe(t,e);const n=jr(t),r=jr(e),i=pe(n.seconds,r.seconds);return i!==0?i:pe(n.nanos,r.nanos)}function Ty(t,e){const n=t.values||[],r=e.values||[];for(let i=0;i<n.length&&i<r.length;++i){const s=ws(n[i],r[i]);if(s)return s}return pe(n.length,r.length)}function xs(t){return xh(t)}function xh(t){return"nullValue"in t?"null":"booleanValue"in t?""+t.booleanValue:"integerValue"in t?""+t.integerValue:"doubleValue"in t?""+t.doubleValue:"timestampValue"in t?function(n){const r=jr(n);return`time(${r.seconds},${r.nanos})`}(t.timestampValue):"stringValue"in t?t.stringValue:"bytesValue"in t?function(n){return gi(n).toBase64()}(t.bytesValue):"referenceValue"in t?function(n){return Q.fromName(n).toString()}(t.referenceValue):"geoPointValue"in t?function(n){return`geo(${n.latitude},${n.longitude})`}(t.geoPointValue):"arrayValue"in t?function(n){let r="[",i=!0;for(const s of n.values||[])i?i=!1:r+=",",r+=xh(s);return r+"]"}(t.arrayValue):"mapValue"in t?function(n){const r=Object.keys(n.fields||{}).sort();let i="{",s=!0;for(const o of r)s?s=!1:i+=",",i+=`${o}:${xh(n.fields[o])}`;return i+"}"}(t.mapValue):Z()}function Sy(t,e){return{referenceValue:`projects/${t.projectId}/databases/${t.database}/documents/${e.path.canonicalString()}`}}function Eh(t){return!!t&&"integerValue"in t}function up(t){return!!t&&"arrayValue"in t}function ky(t){return!!t&&"nullValue"in t}function Ay(t){return!!t&&"doubleValue"in t&&isNaN(Number(t.doubleValue))}function Vl(t){return!!t&&"mapValue"in t}function nb(t){var e,n;return((n=(((e=t==null?void 0:t.mapValue)===null||e===void 0?void 0:e.fields)||{}).__type__)===null||n===void 0?void 0:n.stringValue)==="__vector__"}function bo(t){if(t.geoPointValue)return{geoPointValue:Object.assign({},t.geoPointValue)};if(t.timestampValue&&typeof t.timestampValue=="object")return{timestampValue:Object.assign({},t.timestampValue)};if(t.mapValue){const e={mapValue:{fields:{}}};return Ti(t.mapValue.fields,(n,r)=>e.mapValue.fields[n]=bo(r)),e}if(t.arrayValue){const e={arrayValue:{values:[]}};for(let n=0;n<(t.arrayValue.values||[]).length;++n)e.arrayValue.values[n]=bo(t.arrayValue.values[n]);return e}return Object.assign({},t)}function rb(t){return(((t.mapValue||{}).fields||{}).__type__||{}).stringValue==="__max__"}/**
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
 */class At{constructor(e){this.value=e}static empty(){return new At({mapValue:{}})}field(e){if(e.isEmpty())return this.value;{let n=this.value;for(let r=0;r<e.length-1;++r)if(n=(n.mapValue.fields||{})[e.get(r)],!Vl(n))return null;return n=(n.mapValue.fields||{})[e.lastSegment()],n||null}}set(e,n){this.getFieldsMap(e.popLast())[e.lastSegment()]=bo(n)}setAll(e){let n=it.emptyPath(),r={},i=[];e.forEach((o,l)=>{if(!n.isImmediateParentOf(l)){const u=this.getFieldsMap(n);this.applyChanges(u,r,i),r={},i=[],n=l.popLast()}o?r[l.lastSegment()]=bo(o):i.push(l.lastSegment())});const s=this.getFieldsMap(n);this.applyChanges(s,r,i)}delete(e){const n=this.field(e.popLast());Vl(n)&&n.mapValue.fields&&delete n.mapValue.fields[e.lastSegment()]}isEqual(e){return An(this.value,e.value)}getFieldsMap(e){let n=this.value;n.mapValue.fields||(n.mapValue={fields:{}});for(let r=0;r<e.length;++r){let i=n.mapValue.fields[e.get(r)];Vl(i)&&i.mapValue.fields||(i={mapValue:{fields:{}}},n.mapValue.fields[e.get(r)]=i),n=i}return n.mapValue.fields}applyChanges(e,n,r){Ti(n,(i,s)=>e[i]=s);for(const i of r)delete e[i]}clone(){return new At(bo(this.value))}}function Uw(t){const e=[];return Ti(t.fields,(n,r)=>{const i=new it([n]);if(Vl(r)){const s=Uw(r.mapValue).fields;if(s.length===0)e.push(i);else for(const o of s)e.push(i.child(o))}else e.push(i)}),new Vt(e)}/**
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
 */class gt{constructor(e,n,r,i,s,o,l){this.key=e,this.documentType=n,this.version=r,this.readTime=i,this.createTime=s,this.data=o,this.documentState=l}static newInvalidDocument(e){return new gt(e,0,te.min(),te.min(),te.min(),At.empty(),0)}static newFoundDocument(e,n,r,i){return new gt(e,1,n,te.min(),r,i,0)}static newNoDocument(e,n){return new gt(e,2,n,te.min(),te.min(),At.empty(),0)}static newUnknownDocument(e,n){return new gt(e,3,n,te.min(),te.min(),At.empty(),2)}convertToFoundDocument(e,n){return!this.createTime.isEqual(te.min())||this.documentType!==2&&this.documentType!==0||(this.createTime=e),this.version=e,this.documentType=1,this.data=n,this.documentState=0,this}convertToNoDocument(e){return this.version=e,this.documentType=2,this.data=At.empty(),this.documentState=0,this}convertToUnknownDocument(e){return this.version=e,this.documentType=3,this.data=At.empty(),this.documentState=2,this}setHasCommittedMutations(){return this.documentState=2,this}setHasLocalMutations(){return this.documentState=1,this.version=te.min(),this}setReadTime(e){return this.readTime=e,this}get hasLocalMutations(){return this.documentState===1}get hasCommittedMutations(){return this.documentState===2}get hasPendingWrites(){return this.hasLocalMutations||this.hasCommittedMutations}isValidDocument(){return this.documentType!==0}isFoundDocument(){return this.documentType===1}isNoDocument(){return this.documentType===2}isUnknownDocument(){return this.documentType===3}isEqual(e){return e instanceof gt&&this.key.isEqual(e.key)&&this.version.isEqual(e.version)&&this.documentType===e.documentType&&this.documentState===e.documentState&&this.data.isEqual(e.data)}mutableCopy(){return new gt(this.key,this.documentType,this.version,this.readTime,this.createTime,this.data.clone(),this.documentState)}toString(){return`Document(${this.key}, ${this.version}, ${JSON.stringify(this.data.value)}, {createTime: ${this.createTime}}), {documentType: ${this.documentType}}), {documentState: ${this.documentState}})`}}/**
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
 */class vu{constructor(e,n){this.position=e,this.inclusive=n}}function by(t,e,n){let r=0;for(let i=0;i<t.position.length;i++){const s=e[i],o=t.position[i];if(s.field.isKeyField()?r=Q.comparator(Q.fromName(o.referenceValue),n.key):r=ws(o,n.data.field(s.field)),s.dir==="desc"&&(r*=-1),r!==0)break}return r}function Cy(t,e){if(t===null)return e===null;if(e===null||t.inclusive!==e.inclusive||t.position.length!==e.position.length)return!1;for(let n=0;n<t.position.length;n++)if(!An(t.position[n],e.position[n]))return!1;return!0}/**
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
 */class oa{constructor(e,n="asc"){this.field=e,this.dir=n}}function ib(t,e){return t.dir===e.dir&&t.field.isEqual(e.field)}/**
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
 */class Bw{}class $e extends Bw{constructor(e,n,r){super(),this.field=e,this.op=n,this.value=r}static create(e,n,r){return e.isKeyField()?n==="in"||n==="not-in"?this.createKeyFieldInFilter(e,n,r):new ob(e,n,r):n==="array-contains"?new ub(e,r):n==="in"?new cb(e,r):n==="not-in"?new db(e,r):n==="array-contains-any"?new hb(e,r):new $e(e,n,r)}static createKeyFieldInFilter(e,n,r){return n==="in"?new ab(e,r):new lb(e,r)}matches(e){const n=e.data.field(this.field);return this.op==="!="?n!==null&&this.matchesComparison(ws(n,this.value)):n!==null&&yi(this.value)===yi(n)&&this.matchesComparison(ws(n,this.value))}matchesComparison(e){switch(this.op){case"<":return e<0;case"<=":return e<=0;case"==":return e===0;case"!=":return e!==0;case">":return e>0;case">=":return e>=0;default:return Z()}}isInequality(){return["<","<=",">",">=","!=","not-in"].indexOf(this.op)>=0}getFlattenedFilters(){return[this]}getFilters(){return[this]}}class cn extends Bw{constructor(e,n){super(),this.filters=e,this.op=n,this.ae=null}static create(e,n){return new cn(e,n)}matches(e){return $w(this)?this.filters.find(n=>!n.matches(e))===void 0:this.filters.find(n=>n.matches(e))!==void 0}getFlattenedFilters(){return this.ae!==null||(this.ae=this.filters.reduce((e,n)=>e.concat(n.getFlattenedFilters()),[])),this.ae}getFilters(){return Object.assign([],this.filters)}}function $w(t){return t.op==="and"}function Ww(t){return sb(t)&&$w(t)}function sb(t){for(const e of t.filters)if(e instanceof cn)return!1;return!0}function Ih(t){if(t instanceof $e)return t.field.canonicalString()+t.op.toString()+xs(t.value);if(Ww(t))return t.filters.map(e=>Ih(e)).join(",");{const e=t.filters.map(n=>Ih(n)).join(",");return`${t.op}(${e})`}}function Hw(t,e){return t instanceof $e?function(r,i){return i instanceof $e&&r.op===i.op&&r.field.isEqual(i.field)&&An(r.value,i.value)}(t,e):t instanceof cn?function(r,i){return i instanceof cn&&r.op===i.op&&r.filters.length===i.filters.length?r.filters.reduce((s,o,l)=>s&&Hw(o,i.filters[l]),!0):!1}(t,e):void Z()}function qw(t){return t instanceof $e?function(n){return`${n.field.canonicalString()} ${n.op} ${xs(n.value)}`}(t):t instanceof cn?function(n){return n.op.toString()+" {"+n.getFilters().map(qw).join(" ,")+"}"}(t):"Filter"}class ob extends $e{constructor(e,n,r){super(e,n,r),this.key=Q.fromName(r.referenceValue)}matches(e){const n=Q.comparator(e.key,this.key);return this.matchesComparison(n)}}class ab extends $e{constructor(e,n){super(e,"in",n),this.keys=Kw("in",n)}matches(e){return this.keys.some(n=>n.isEqual(e.key))}}class lb extends $e{constructor(e,n){super(e,"not-in",n),this.keys=Kw("not-in",n)}matches(e){return!this.keys.some(n=>n.isEqual(e.key))}}function Kw(t,e){var n;return(((n=e.arrayValue)===null||n===void 0?void 0:n.values)||[]).map(r=>Q.fromName(r.referenceValue))}class ub extends $e{constructor(e,n){super(e,"array-contains",n)}matches(e){const n=e.data.field(this.field);return up(n)&&sa(n.arrayValue,this.value)}}class cb extends $e{constructor(e,n){super(e,"in",n)}matches(e){const n=e.data.field(this.field);return n!==null&&sa(this.value.arrayValue,n)}}class db extends $e{constructor(e,n){super(e,"not-in",n)}matches(e){if(sa(this.value.arrayValue,{nullValue:"NULL_VALUE"}))return!1;const n=e.data.field(this.field);return n!==null&&!sa(this.value.arrayValue,n)}}class hb extends $e{constructor(e,n){super(e,"array-contains-any",n)}matches(e){const n=e.data.field(this.field);return!(!up(n)||!n.arrayValue.values)&&n.arrayValue.values.some(r=>sa(this.value.arrayValue,r))}}/**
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
 */class fb{constructor(e,n=null,r=[],i=[],s=null,o=null,l=null){this.path=e,this.collectionGroup=n,this.orderBy=r,this.filters=i,this.limit=s,this.startAt=o,this.endAt=l,this.ue=null}}function Ry(t,e=null,n=[],r=[],i=null,s=null,o=null){return new fb(t,e,n,r,i,s,o)}function cp(t){const e=ne(t);if(e.ue===null){let n=e.path.canonicalString();e.collectionGroup!==null&&(n+="|cg:"+e.collectionGroup),n+="|f:",n+=e.filters.map(r=>Ih(r)).join(","),n+="|ob:",n+=e.orderBy.map(r=>function(s){return s.field.canonicalString()+s.dir}(r)).join(","),Yu(e.limit)||(n+="|l:",n+=e.limit),e.startAt&&(n+="|lb:",n+=e.startAt.inclusive?"b:":"a:",n+=e.startAt.position.map(r=>xs(r)).join(",")),e.endAt&&(n+="|ub:",n+=e.endAt.inclusive?"a:":"b:",n+=e.endAt.position.map(r=>xs(r)).join(",")),e.ue=n}return e.ue}function dp(t,e){if(t.limit!==e.limit||t.orderBy.length!==e.orderBy.length)return!1;for(let n=0;n<t.orderBy.length;n++)if(!ib(t.orderBy[n],e.orderBy[n]))return!1;if(t.filters.length!==e.filters.length)return!1;for(let n=0;n<t.filters.length;n++)if(!Hw(t.filters[n],e.filters[n]))return!1;return t.collectionGroup===e.collectionGroup&&!!t.path.isEqual(e.path)&&!!Cy(t.startAt,e.startAt)&&Cy(t.endAt,e.endAt)}function Th(t){return Q.isDocumentKey(t.path)&&t.collectionGroup===null&&t.filters.length===0}/**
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
 */class Ps{constructor(e,n=null,r=[],i=[],s=null,o="F",l=null,u=null){this.path=e,this.collectionGroup=n,this.explicitOrderBy=r,this.filters=i,this.limit=s,this.limitType=o,this.startAt=l,this.endAt=u,this.ce=null,this.le=null,this.he=null,this.startAt,this.endAt}}function pb(t,e,n,r,i,s,o,l){return new Ps(t,e,n,r,i,s,o,l)}function Xu(t){return new Ps(t)}function Py(t){return t.filters.length===0&&t.limit===null&&t.startAt==null&&t.endAt==null&&(t.explicitOrderBy.length===0||t.explicitOrderBy.length===1&&t.explicitOrderBy[0].field.isKeyField())}function Gw(t){return t.collectionGroup!==null}function Co(t){const e=ne(t);if(e.ce===null){e.ce=[];const n=new Set;for(const s of e.explicitOrderBy)e.ce.push(s),n.add(s.field.canonicalString());const r=e.explicitOrderBy.length>0?e.explicitOrderBy[e.explicitOrderBy.length-1].dir:"asc";(function(o){let l=new ot(it.comparator);return o.filters.forEach(u=>{u.getFlattenedFilters().forEach(d=>{d.isInequality()&&(l=l.add(d.field))})}),l})(e).forEach(s=>{n.has(s.canonicalString())||s.isKeyField()||e.ce.push(new oa(s,r))}),n.has(it.keyField().canonicalString())||e.ce.push(new oa(it.keyField(),r))}return e.ce}function Tn(t){const e=ne(t);return e.le||(e.le=mb(e,Co(t))),e.le}function mb(t,e){if(t.limitType==="F")return Ry(t.path,t.collectionGroup,e,t.filters,t.limit,t.startAt,t.endAt);{e=e.map(i=>{const s=i.dir==="desc"?"asc":"desc";return new oa(i.field,s)});const n=t.endAt?new vu(t.endAt.position,t.endAt.inclusive):null,r=t.startAt?new vu(t.startAt.position,t.startAt.inclusive):null;return Ry(t.path,t.collectionGroup,e,t.filters,t.limit,n,r)}}function Sh(t,e){const n=t.filters.concat([e]);return new Ps(t.path,t.collectionGroup,t.explicitOrderBy.slice(),n,t.limit,t.limitType,t.startAt,t.endAt)}function _u(t,e,n){return new Ps(t.path,t.collectionGroup,t.explicitOrderBy.slice(),t.filters.slice(),e,n,t.startAt,t.endAt)}function Ju(t,e){return dp(Tn(t),Tn(e))&&t.limitType===e.limitType}function Qw(t){return`${cp(Tn(t))}|lt:${t.limitType}`}function Oi(t){return`Query(target=${function(n){let r=n.path.canonicalString();return n.collectionGroup!==null&&(r+=" collectionGroup="+n.collectionGroup),n.filters.length>0&&(r+=`, filters: [${n.filters.map(i=>qw(i)).join(", ")}]`),Yu(n.limit)||(r+=", limit: "+n.limit),n.orderBy.length>0&&(r+=`, orderBy: [${n.orderBy.map(i=>function(o){return`${o.field.canonicalString()} (${o.dir})`}(i)).join(", ")}]`),n.startAt&&(r+=", startAt: ",r+=n.startAt.inclusive?"b:":"a:",r+=n.startAt.position.map(i=>xs(i)).join(",")),n.endAt&&(r+=", endAt: ",r+=n.endAt.inclusive?"a:":"b:",r+=n.endAt.position.map(i=>xs(i)).join(",")),`Target(${r})`}(Tn(t))}; limitType=${t.limitType})`}function Zu(t,e){return e.isFoundDocument()&&function(r,i){const s=i.key.path;return r.collectionGroup!==null?i.key.hasCollectionId(r.collectionGroup)&&r.path.isPrefixOf(s):Q.isDocumentKey(r.path)?r.path.isEqual(s):r.path.isImmediateParentOf(s)}(t,e)&&function(r,i){for(const s of Co(r))if(!s.field.isKeyField()&&i.data.field(s.field)===null)return!1;return!0}(t,e)&&function(r,i){for(const s of r.filters)if(!s.matches(i))return!1;return!0}(t,e)&&function(r,i){return!(r.startAt&&!function(o,l,u){const d=by(o,l,u);return o.inclusive?d<=0:d<0}(r.startAt,Co(r),i)||r.endAt&&!function(o,l,u){const d=by(o,l,u);return o.inclusive?d>=0:d>0}(r.endAt,Co(r),i))}(t,e)}function gb(t){return t.collectionGroup||(t.path.length%2==1?t.path.lastSegment():t.path.get(t.path.length-2))}function Yw(t){return(e,n)=>{let r=!1;for(const i of Co(t)){const s=yb(i,e,n);if(s!==0)return s;r=r||i.field.isKeyField()}return 0}}function yb(t,e,n){const r=t.field.isKeyField()?Q.comparator(e.key,n.key):function(s,o,l){const u=o.data.field(s),d=l.data.field(s);return u!==null&&d!==null?ws(u,d):Z()}(t.field,e,n);switch(t.dir){case"asc":return r;case"desc":return-1*r;default:return Z()}}/**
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
 */class Ns{constructor(e,n){this.mapKeyFn=e,this.equalsFn=n,this.inner={},this.innerSize=0}get(e){const n=this.mapKeyFn(e),r=this.inner[n];if(r!==void 0){for(const[i,s]of r)if(this.equalsFn(i,e))return s}}has(e){return this.get(e)!==void 0}set(e,n){const r=this.mapKeyFn(e),i=this.inner[r];if(i===void 0)return this.inner[r]=[[e,n]],void this.innerSize++;for(let s=0;s<i.length;s++)if(this.equalsFn(i[s][0],e))return void(i[s]=[e,n]);i.push([e,n]),this.innerSize++}delete(e){const n=this.mapKeyFn(e),r=this.inner[n];if(r===void 0)return!1;for(let i=0;i<r.length;i++)if(this.equalsFn(r[i][0],e))return r.length===1?delete this.inner[n]:r.splice(i,1),this.innerSize--,!0;return!1}forEach(e){Ti(this.inner,(n,r)=>{for(const[i,s]of r)e(i,s)})}isEmpty(){return Fw(this.inner)}size(){return this.innerSize}}/**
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
 */const vb=new Pe(Q.comparator);function Gn(){return vb}const Xw=new Pe(Q.comparator);function po(...t){let e=Xw;for(const n of t)e=e.insert(n.key,n);return e}function Jw(t){let e=Xw;return t.forEach((n,r)=>e=e.insert(n,r.overlayedDocument)),e}function ii(){return Ro()}function Zw(){return Ro()}function Ro(){return new Ns(t=>t.toString(),(t,e)=>t.isEqual(e))}const _b=new Pe(Q.comparator),wb=new ot(Q.comparator);function ae(...t){let e=wb;for(const n of t)e=e.add(n);return e}const xb=new ot(pe);function Eb(){return xb}/**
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
 */function hp(t,e){if(t.useProto3Json){if(isNaN(e))return{doubleValue:"NaN"};if(e===1/0)return{doubleValue:"Infinity"};if(e===-1/0)return{doubleValue:"-Infinity"}}return{doubleValue:yu(e)?"-0":e}}function e1(t){return{integerValue:""+t}}function t1(t,e){return ZA(e)?e1(e):hp(t,e)}/**
 * @license
 * Copyright 2018 Google LLC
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
 */class ec{constructor(){this._=void 0}}function Ib(t,e,n){return t instanceof aa?function(i,s){const o={fields:{__type__:{stringValue:"server_timestamp"},__local_write_time__:{timestampValue:{seconds:i.seconds,nanos:i.nanoseconds}}}};return s&&ap(s)&&(s=lp(s)),s&&(o.fields.__previous_value__=s),{mapValue:o}}(n,e):t instanceof la?r1(t,e):t instanceof ua?i1(t,e):function(i,s){const o=n1(i,s),l=Ny(o)+Ny(i.Pe);return Eh(o)&&Eh(i.Pe)?e1(l):hp(i.serializer,l)}(t,e)}function Tb(t,e,n){return t instanceof la?r1(t,e):t instanceof ua?i1(t,e):n}function n1(t,e){return t instanceof ca?function(r){return Eh(r)||function(s){return!!s&&"doubleValue"in s}(r)}(e)?e:{integerValue:0}:null}class aa extends ec{}class la extends ec{constructor(e){super(),this.elements=e}}function r1(t,e){const n=s1(e);for(const r of t.elements)n.some(i=>An(i,r))||n.push(r);return{arrayValue:{values:n}}}class ua extends ec{constructor(e){super(),this.elements=e}}function i1(t,e){let n=s1(e);for(const r of t.elements)n=n.filter(i=>!An(i,r));return{arrayValue:{values:n}}}class ca extends ec{constructor(e,n){super(),this.serializer=e,this.Pe=n}}function Ny(t){return Oe(t.integerValue||t.doubleValue)}function s1(t){return up(t)&&t.arrayValue.values?t.arrayValue.values.slice():[]}/**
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
 */class o1{constructor(e,n){this.field=e,this.transform=n}}function Sb(t,e){return t.field.isEqual(e.field)&&function(r,i){return r instanceof la&&i instanceof la||r instanceof ua&&i instanceof ua?_s(r.elements,i.elements,An):r instanceof ca&&i instanceof ca?An(r.Pe,i.Pe):r instanceof aa&&i instanceof aa}(t.transform,e.transform)}class kb{constructor(e,n){this.version=e,this.transformResults=n}}class Nt{constructor(e,n){this.updateTime=e,this.exists=n}static none(){return new Nt}static exists(e){return new Nt(void 0,e)}static updateTime(e){return new Nt(e)}get isNone(){return this.updateTime===void 0&&this.exists===void 0}isEqual(e){return this.exists===e.exists&&(this.updateTime?!!e.updateTime&&this.updateTime.isEqual(e.updateTime):!e.updateTime)}}function Ol(t,e){return t.updateTime!==void 0?e.isFoundDocument()&&e.version.isEqual(t.updateTime):t.exists===void 0||t.exists===e.isFoundDocument()}class tc{}function a1(t,e){if(!t.hasLocalMutations||e&&e.fields.length===0)return null;if(e===null)return t.isNoDocument()?new nc(t.key,Nt.none()):new Ta(t.key,t.data,Nt.none());{const n=t.data,r=At.empty();let i=new ot(it.comparator);for(let s of e.fields)if(!i.has(s)){let o=n.field(s);o===null&&s.length>1&&(s=s.popLast(),o=n.field(s)),o===null?r.delete(s):r.set(s,o),i=i.add(s)}return new Ur(t.key,r,new Vt(i.toArray()),Nt.none())}}function Ab(t,e,n){t instanceof Ta?function(i,s,o){const l=i.value.clone(),u=jy(i.fieldTransforms,s,o.transformResults);l.setAll(u),s.convertToFoundDocument(o.version,l).setHasCommittedMutations()}(t,e,n):t instanceof Ur?function(i,s,o){if(!Ol(i.precondition,s))return void s.convertToUnknownDocument(o.version);const l=jy(i.fieldTransforms,s,o.transformResults),u=s.data;u.setAll(l1(i)),u.setAll(l),s.convertToFoundDocument(o.version,u).setHasCommittedMutations()}(t,e,n):function(i,s,o){s.convertToNoDocument(o.version).setHasCommittedMutations()}(0,e,n)}function Po(t,e,n,r){return t instanceof Ta?function(s,o,l,u){if(!Ol(s.precondition,o))return l;const d=s.value.clone(),p=My(s.fieldTransforms,u,o);return d.setAll(p),o.convertToFoundDocument(o.version,d).setHasLocalMutations(),null}(t,e,n,r):t instanceof Ur?function(s,o,l,u){if(!Ol(s.precondition,o))return l;const d=My(s.fieldTransforms,u,o),p=o.data;return p.setAll(l1(s)),p.setAll(d),o.convertToFoundDocument(o.version,p).setHasLocalMutations(),l===null?null:l.unionWith(s.fieldMask.fields).unionWith(s.fieldTransforms.map(m=>m.field))}(t,e,n,r):function(s,o,l){return Ol(s.precondition,o)?(o.convertToNoDocument(o.version).setHasLocalMutations(),null):l}(t,e,n)}function bb(t,e){let n=null;for(const r of t.fieldTransforms){const i=e.data.field(r.field),s=n1(r.transform,i||null);s!=null&&(n===null&&(n=At.empty()),n.set(r.field,s))}return n||null}function Dy(t,e){return t.type===e.type&&!!t.key.isEqual(e.key)&&!!t.precondition.isEqual(e.precondition)&&!!function(r,i){return r===void 0&&i===void 0||!(!r||!i)&&_s(r,i,(s,o)=>Sb(s,o))}(t.fieldTransforms,e.fieldTransforms)&&(t.type===0?t.value.isEqual(e.value):t.type!==1||t.data.isEqual(e.data)&&t.fieldMask.isEqual(e.fieldMask))}class Ta extends tc{constructor(e,n,r,i=[]){super(),this.key=e,this.value=n,this.precondition=r,this.fieldTransforms=i,this.type=0}getFieldMask(){return null}}class Ur extends tc{constructor(e,n,r,i,s=[]){super(),this.key=e,this.data=n,this.fieldMask=r,this.precondition=i,this.fieldTransforms=s,this.type=1}getFieldMask(){return this.fieldMask}}function l1(t){const e=new Map;return t.fieldMask.fields.forEach(n=>{if(!n.isEmpty()){const r=t.data.field(n);e.set(n,r)}}),e}function jy(t,e,n){const r=new Map;ge(t.length===n.length);for(let i=0;i<n.length;i++){const s=t[i],o=s.transform,l=e.data.field(s.field);r.set(s.field,Tb(o,l,n[i]))}return r}function My(t,e,n){const r=new Map;for(const i of t){const s=i.transform,o=n.data.field(i.field);r.set(i.field,Ib(s,o,e))}return r}class nc extends tc{constructor(e,n){super(),this.key=e,this.precondition=n,this.type=2,this.fieldTransforms=[]}getFieldMask(){return null}}class Cb extends tc{constructor(e,n){super(),this.key=e,this.precondition=n,this.type=3,this.fieldTransforms=[]}getFieldMask(){return null}}/**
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
 */class Rb{constructor(e,n,r,i){this.batchId=e,this.localWriteTime=n,this.baseMutations=r,this.mutations=i}applyToRemoteDocument(e,n){const r=n.mutationResults;for(let i=0;i<this.mutations.length;i++){const s=this.mutations[i];s.key.isEqual(e.key)&&Ab(s,e,r[i])}}applyToLocalView(e,n){for(const r of this.baseMutations)r.key.isEqual(e.key)&&(n=Po(r,e,n,this.localWriteTime));for(const r of this.mutations)r.key.isEqual(e.key)&&(n=Po(r,e,n,this.localWriteTime));return n}applyToLocalDocumentSet(e,n){const r=Zw();return this.mutations.forEach(i=>{const s=e.get(i.key),o=s.overlayedDocument;let l=this.applyToLocalView(o,s.mutatedFields);l=n.has(i.key)?null:l;const u=a1(o,l);u!==null&&r.set(i.key,u),o.isValidDocument()||o.convertToNoDocument(te.min())}),r}keys(){return this.mutations.reduce((e,n)=>e.add(n.key),ae())}isEqual(e){return this.batchId===e.batchId&&_s(this.mutations,e.mutations,(n,r)=>Dy(n,r))&&_s(this.baseMutations,e.baseMutations,(n,r)=>Dy(n,r))}}class fp{constructor(e,n,r,i){this.batch=e,this.commitVersion=n,this.mutationResults=r,this.docVersions=i}static from(e,n,r){ge(e.mutations.length===r.length);let i=function(){return _b}();const s=e.mutations;for(let o=0;o<s.length;o++)i=i.insert(s[o].key,r[o].version);return new fp(e,n,r,i)}}/**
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
 */class Pb{constructor(e,n){this.largestBatchId=e,this.mutation=n}getKey(){return this.mutation.key}isEqual(e){return e!==null&&this.mutation===e.mutation}toString(){return`Overlay{
      largestBatchId: ${this.largestBatchId},
      mutation: ${this.mutation.toString()}
    }`}}/**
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
 */class Nb{constructor(e,n){this.count=e,this.unchangedNames=n}}/**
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
 */var Ue,ue;function Db(t){switch(t){default:return Z();case L.CANCELLED:case L.UNKNOWN:case L.DEADLINE_EXCEEDED:case L.RESOURCE_EXHAUSTED:case L.INTERNAL:case L.UNAVAILABLE:case L.UNAUTHENTICATED:return!1;case L.INVALID_ARGUMENT:case L.NOT_FOUND:case L.ALREADY_EXISTS:case L.PERMISSION_DENIED:case L.FAILED_PRECONDITION:case L.ABORTED:case L.OUT_OF_RANGE:case L.UNIMPLEMENTED:case L.DATA_LOSS:return!0}}function u1(t){if(t===void 0)return Kn("GRPC error has no .code"),L.UNKNOWN;switch(t){case Ue.OK:return L.OK;case Ue.CANCELLED:return L.CANCELLED;case Ue.UNKNOWN:return L.UNKNOWN;case Ue.DEADLINE_EXCEEDED:return L.DEADLINE_EXCEEDED;case Ue.RESOURCE_EXHAUSTED:return L.RESOURCE_EXHAUSTED;case Ue.INTERNAL:return L.INTERNAL;case Ue.UNAVAILABLE:return L.UNAVAILABLE;case Ue.UNAUTHENTICATED:return L.UNAUTHENTICATED;case Ue.INVALID_ARGUMENT:return L.INVALID_ARGUMENT;case Ue.NOT_FOUND:return L.NOT_FOUND;case Ue.ALREADY_EXISTS:return L.ALREADY_EXISTS;case Ue.PERMISSION_DENIED:return L.PERMISSION_DENIED;case Ue.FAILED_PRECONDITION:return L.FAILED_PRECONDITION;case Ue.ABORTED:return L.ABORTED;case Ue.OUT_OF_RANGE:return L.OUT_OF_RANGE;case Ue.UNIMPLEMENTED:return L.UNIMPLEMENTED;case Ue.DATA_LOSS:return L.DATA_LOSS;default:return Z()}}(ue=Ue||(Ue={}))[ue.OK=0]="OK",ue[ue.CANCELLED=1]="CANCELLED",ue[ue.UNKNOWN=2]="UNKNOWN",ue[ue.INVALID_ARGUMENT=3]="INVALID_ARGUMENT",ue[ue.DEADLINE_EXCEEDED=4]="DEADLINE_EXCEEDED",ue[ue.NOT_FOUND=5]="NOT_FOUND",ue[ue.ALREADY_EXISTS=6]="ALREADY_EXISTS",ue[ue.PERMISSION_DENIED=7]="PERMISSION_DENIED",ue[ue.UNAUTHENTICATED=16]="UNAUTHENTICATED",ue[ue.RESOURCE_EXHAUSTED=8]="RESOURCE_EXHAUSTED",ue[ue.FAILED_PRECONDITION=9]="FAILED_PRECONDITION",ue[ue.ABORTED=10]="ABORTED",ue[ue.OUT_OF_RANGE=11]="OUT_OF_RANGE",ue[ue.UNIMPLEMENTED=12]="UNIMPLEMENTED",ue[ue.INTERNAL=13]="INTERNAL",ue[ue.UNAVAILABLE=14]="UNAVAILABLE",ue[ue.DATA_LOSS=15]="DATA_LOSS";/**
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
 */function jb(){return new TextEncoder}/**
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
 */const Mb=new li([4294967295,4294967295],0);function Ly(t){const e=jb().encode(t),n=new Pw;return n.update(e),new Uint8Array(n.digest())}function Vy(t){const e=new DataView(t.buffer),n=e.getUint32(0,!0),r=e.getUint32(4,!0),i=e.getUint32(8,!0),s=e.getUint32(12,!0);return[new li([n,r],0),new li([i,s],0)]}class pp{constructor(e,n,r){if(this.bitmap=e,this.padding=n,this.hashCount=r,n<0||n>=8)throw new mo(`Invalid padding: ${n}`);if(r<0)throw new mo(`Invalid hash count: ${r}`);if(e.length>0&&this.hashCount===0)throw new mo(`Invalid hash count: ${r}`);if(e.length===0&&n!==0)throw new mo(`Invalid padding when bitmap length is 0: ${n}`);this.Ie=8*e.length-n,this.Te=li.fromNumber(this.Ie)}Ee(e,n,r){let i=e.add(n.multiply(li.fromNumber(r)));return i.compare(Mb)===1&&(i=new li([i.getBits(0),i.getBits(1)],0)),i.modulo(this.Te).toNumber()}de(e){return(this.bitmap[Math.floor(e/8)]&1<<e%8)!=0}mightContain(e){if(this.Ie===0)return!1;const n=Ly(e),[r,i]=Vy(n);for(let s=0;s<this.hashCount;s++){const o=this.Ee(r,i,s);if(!this.de(o))return!1}return!0}static create(e,n,r){const i=e%8==0?0:8-e%8,s=new Uint8Array(Math.ceil(e/8)),o=new pp(s,i,n);return r.forEach(l=>o.insert(l)),o}insert(e){if(this.Ie===0)return;const n=Ly(e),[r,i]=Vy(n);for(let s=0;s<this.hashCount;s++){const o=this.Ee(r,i,s);this.Ae(o)}}Ae(e){const n=Math.floor(e/8),r=e%8;this.bitmap[n]|=1<<r}}class mo extends Error{constructor(){super(...arguments),this.name="BloomFilterError"}}/**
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
 */class rc{constructor(e,n,r,i,s){this.snapshotVersion=e,this.targetChanges=n,this.targetMismatches=r,this.documentUpdates=i,this.resolvedLimboDocuments=s}static createSynthesizedRemoteEventForCurrentChange(e,n,r){const i=new Map;return i.set(e,Sa.createSynthesizedTargetChangeForCurrentChange(e,n,r)),new rc(te.min(),i,new Pe(pe),Gn(),ae())}}class Sa{constructor(e,n,r,i,s){this.resumeToken=e,this.current=n,this.addedDocuments=r,this.modifiedDocuments=i,this.removedDocuments=s}static createSynthesizedTargetChangeForCurrentChange(e,n,r){return new Sa(r,n,ae(),ae(),ae())}}/**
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
 */class Fl{constructor(e,n,r,i){this.Re=e,this.removedTargetIds=n,this.key=r,this.Ve=i}}class c1{constructor(e,n){this.targetId=e,this.me=n}}class d1{constructor(e,n,r=lt.EMPTY_BYTE_STRING,i=null){this.state=e,this.targetIds=n,this.resumeToken=r,this.cause=i}}class Oy{constructor(){this.fe=0,this.ge=zy(),this.pe=lt.EMPTY_BYTE_STRING,this.ye=!1,this.we=!0}get current(){return this.ye}get resumeToken(){return this.pe}get Se(){return this.fe!==0}get be(){return this.we}De(e){e.approximateByteSize()>0&&(this.we=!0,this.pe=e)}ve(){let e=ae(),n=ae(),r=ae();return this.ge.forEach((i,s)=>{switch(s){case 0:e=e.add(i);break;case 2:n=n.add(i);break;case 1:r=r.add(i);break;default:Z()}}),new Sa(this.pe,this.ye,e,n,r)}Ce(){this.we=!1,this.ge=zy()}Fe(e,n){this.we=!0,this.ge=this.ge.insert(e,n)}Me(e){this.we=!0,this.ge=this.ge.remove(e)}xe(){this.fe+=1}Oe(){this.fe-=1,ge(this.fe>=0)}Ne(){this.we=!0,this.ye=!0}}class Lb{constructor(e){this.Le=e,this.Be=new Map,this.ke=Gn(),this.qe=Fy(),this.Qe=new Pe(pe)}Ke(e){for(const n of e.Re)e.Ve&&e.Ve.isFoundDocument()?this.$e(n,e.Ve):this.Ue(n,e.key,e.Ve);for(const n of e.removedTargetIds)this.Ue(n,e.key,e.Ve)}We(e){this.forEachTarget(e,n=>{const r=this.Ge(n);switch(e.state){case 0:this.ze(n)&&r.De(e.resumeToken);break;case 1:r.Oe(),r.Se||r.Ce(),r.De(e.resumeToken);break;case 2:r.Oe(),r.Se||this.removeTarget(n);break;case 3:this.ze(n)&&(r.Ne(),r.De(e.resumeToken));break;case 4:this.ze(n)&&(this.je(n),r.De(e.resumeToken));break;default:Z()}})}forEachTarget(e,n){e.targetIds.length>0?e.targetIds.forEach(n):this.Be.forEach((r,i)=>{this.ze(i)&&n(i)})}He(e){const n=e.targetId,r=e.me.count,i=this.Je(n);if(i){const s=i.target;if(Th(s))if(r===0){const o=new Q(s.path);this.Ue(n,o,gt.newNoDocument(o,te.min()))}else ge(r===1);else{const o=this.Ye(n);if(o!==r){const l=this.Ze(e),u=l?this.Xe(l,e,o):1;if(u!==0){this.je(n);const d=u===2?"TargetPurposeExistenceFilterMismatchBloom":"TargetPurposeExistenceFilterMismatch";this.Qe=this.Qe.insert(n,d)}}}}}Ze(e){const n=e.me.unchangedNames;if(!n||!n.bits)return null;const{bits:{bitmap:r="",padding:i=0},hashCount:s=0}=n;let o,l;try{o=gi(r).toUint8Array()}catch(u){if(u instanceof zw)return vs("Decoding the base64 bloom filter in existence filter failed ("+u.message+"); ignoring the bloom filter and falling back to full re-query."),null;throw u}try{l=new pp(o,i,s)}catch(u){return vs(u instanceof mo?"BloomFilter error: ":"Applying bloom filter failed: ",u),null}return l.Ie===0?null:l}Xe(e,n,r){return n.me.count===r-this.nt(e,n.targetId)?0:2}nt(e,n){const r=this.Le.getRemoteKeysForTarget(n);let i=0;return r.forEach(s=>{const o=this.Le.tt(),l=`projects/${o.projectId}/databases/${o.database}/documents/${s.path.canonicalString()}`;e.mightContain(l)||(this.Ue(n,s,null),i++)}),i}rt(e){const n=new Map;this.Be.forEach((s,o)=>{const l=this.Je(o);if(l){if(s.current&&Th(l.target)){const u=new Q(l.target.path);this.ke.get(u)!==null||this.it(o,u)||this.Ue(o,u,gt.newNoDocument(u,e))}s.be&&(n.set(o,s.ve()),s.Ce())}});let r=ae();this.qe.forEach((s,o)=>{let l=!0;o.forEachWhile(u=>{const d=this.Je(u);return!d||d.purpose==="TargetPurposeLimboResolution"||(l=!1,!1)}),l&&(r=r.add(s))}),this.ke.forEach((s,o)=>o.setReadTime(e));const i=new rc(e,n,this.Qe,this.ke,r);return this.ke=Gn(),this.qe=Fy(),this.Qe=new Pe(pe),i}$e(e,n){if(!this.ze(e))return;const r=this.it(e,n.key)?2:0;this.Ge(e).Fe(n.key,r),this.ke=this.ke.insert(n.key,n),this.qe=this.qe.insert(n.key,this.st(n.key).add(e))}Ue(e,n,r){if(!this.ze(e))return;const i=this.Ge(e);this.it(e,n)?i.Fe(n,1):i.Me(n),this.qe=this.qe.insert(n,this.st(n).delete(e)),r&&(this.ke=this.ke.insert(n,r))}removeTarget(e){this.Be.delete(e)}Ye(e){const n=this.Ge(e).ve();return this.Le.getRemoteKeysForTarget(e).size+n.addedDocuments.size-n.removedDocuments.size}xe(e){this.Ge(e).xe()}Ge(e){let n=this.Be.get(e);return n||(n=new Oy,this.Be.set(e,n)),n}st(e){let n=this.qe.get(e);return n||(n=new ot(pe),this.qe=this.qe.insert(e,n)),n}ze(e){const n=this.Je(e)!==null;return n||G("WatchChangeAggregator","Detected inactive target",e),n}Je(e){const n=this.Be.get(e);return n&&n.Se?null:this.Le.ot(e)}je(e){this.Be.set(e,new Oy),this.Le.getRemoteKeysForTarget(e).forEach(n=>{this.Ue(e,n,null)})}it(e,n){return this.Le.getRemoteKeysForTarget(e).has(n)}}function Fy(){return new Pe(Q.comparator)}function zy(){return new Pe(Q.comparator)}const Vb={asc:"ASCENDING",desc:"DESCENDING"},Ob={"<":"LESS_THAN","<=":"LESS_THAN_OR_EQUAL",">":"GREATER_THAN",">=":"GREATER_THAN_OR_EQUAL","==":"EQUAL","!=":"NOT_EQUAL","array-contains":"ARRAY_CONTAINS",in:"IN","not-in":"NOT_IN","array-contains-any":"ARRAY_CONTAINS_ANY"},Fb={and:"AND",or:"OR"};class zb{constructor(e,n){this.databaseId=e,this.useProto3Json=n}}function kh(t,e){return t.useProto3Json||Yu(e)?e:{value:e}}function wu(t,e){return t.useProto3Json?`${new Date(1e3*e.seconds).toISOString().replace(/\.\d*/,"").replace("Z","")}.${("000000000"+e.nanoseconds).slice(-9)}Z`:{seconds:""+e.seconds,nanos:e.nanoseconds}}function h1(t,e){return t.useProto3Json?e.toBase64():e.toUint8Array()}function Ub(t,e){return wu(t,e.toTimestamp())}function Sn(t){return ge(!!t),te.fromTimestamp(function(n){const r=jr(n);return new qe(r.seconds,r.nanos)}(t))}function mp(t,e){return Ah(t,e).canonicalString()}function Ah(t,e){const n=function(i){return new Ee(["projects",i.projectId,"databases",i.database])}(t).child("documents");return e===void 0?n:n.child(e)}function f1(t){const e=Ee.fromString(t);return ge(v1(e)),e}function bh(t,e){return mp(t.databaseId,e.path)}function ud(t,e){const n=f1(e);if(n.get(1)!==t.databaseId.projectId)throw new H(L.INVALID_ARGUMENT,"Tried to deserialize key from different project: "+n.get(1)+" vs "+t.databaseId.projectId);if(n.get(3)!==t.databaseId.database)throw new H(L.INVALID_ARGUMENT,"Tried to deserialize key from different database: "+n.get(3)+" vs "+t.databaseId.database);return new Q(m1(n))}function p1(t,e){return mp(t.databaseId,e)}function Bb(t){const e=f1(t);return e.length===4?Ee.emptyPath():m1(e)}function Ch(t){return new Ee(["projects",t.databaseId.projectId,"databases",t.databaseId.database]).canonicalString()}function m1(t){return ge(t.length>4&&t.get(4)==="documents"),t.popFirst(5)}function Uy(t,e,n){return{name:bh(t,e),fields:n.value.mapValue.fields}}function $b(t,e){let n;if("targetChange"in e){e.targetChange;const r=function(d){return d==="NO_CHANGE"?0:d==="ADD"?1:d==="REMOVE"?2:d==="CURRENT"?3:d==="RESET"?4:Z()}(e.targetChange.targetChangeType||"NO_CHANGE"),i=e.targetChange.targetIds||[],s=function(d,p){return d.useProto3Json?(ge(p===void 0||typeof p=="string"),lt.fromBase64String(p||"")):(ge(p===void 0||p instanceof Buffer||p instanceof Uint8Array),lt.fromUint8Array(p||new Uint8Array))}(t,e.targetChange.resumeToken),o=e.targetChange.cause,l=o&&function(d){const p=d.code===void 0?L.UNKNOWN:u1(d.code);return new H(p,d.message||"")}(o);n=new d1(r,i,s,l||null)}else if("documentChange"in e){e.documentChange;const r=e.documentChange;r.document,r.document.name,r.document.updateTime;const i=ud(t,r.document.name),s=Sn(r.document.updateTime),o=r.document.createTime?Sn(r.document.createTime):te.min(),l=new At({mapValue:{fields:r.document.fields}}),u=gt.newFoundDocument(i,s,o,l),d=r.targetIds||[],p=r.removedTargetIds||[];n=new Fl(d,p,u.key,u)}else if("documentDelete"in e){e.documentDelete;const r=e.documentDelete;r.document;const i=ud(t,r.document),s=r.readTime?Sn(r.readTime):te.min(),o=gt.newNoDocument(i,s),l=r.removedTargetIds||[];n=new Fl([],l,o.key,o)}else if("documentRemove"in e){e.documentRemove;const r=e.documentRemove;r.document;const i=ud(t,r.document),s=r.removedTargetIds||[];n=new Fl([],s,i,null)}else{if(!("filter"in e))return Z();{e.filter;const r=e.filter;r.targetId;const{count:i=0,unchangedNames:s}=r,o=new Nb(i,s),l=r.targetId;n=new c1(l,o)}}return n}function Wb(t,e){let n;if(e instanceof Ta)n={update:Uy(t,e.key,e.value)};else if(e instanceof nc)n={delete:bh(t,e.key)};else if(e instanceof Ur)n={update:Uy(t,e.key,e.data),updateMask:Zb(e.fieldMask)};else{if(!(e instanceof Cb))return Z();n={verify:bh(t,e.key)}}return e.fieldTransforms.length>0&&(n.updateTransforms=e.fieldTransforms.map(r=>function(s,o){const l=o.transform;if(l instanceof aa)return{fieldPath:o.field.canonicalString(),setToServerValue:"REQUEST_TIME"};if(l instanceof la)return{fieldPath:o.field.canonicalString(),appendMissingElements:{values:l.elements}};if(l instanceof ua)return{fieldPath:o.field.canonicalString(),removeAllFromArray:{values:l.elements}};if(l instanceof ca)return{fieldPath:o.field.canonicalString(),increment:l.Pe};throw Z()}(0,r))),e.precondition.isNone||(n.currentDocument=function(i,s){return s.updateTime!==void 0?{updateTime:Ub(i,s.updateTime)}:s.exists!==void 0?{exists:s.exists}:Z()}(t,e.precondition)),n}function Hb(t,e){return t&&t.length>0?(ge(e!==void 0),t.map(n=>function(i,s){let o=i.updateTime?Sn(i.updateTime):Sn(s);return o.isEqual(te.min())&&(o=Sn(s)),new kb(o,i.transformResults||[])}(n,e))):[]}function qb(t,e){return{documents:[p1(t,e.path)]}}function Kb(t,e){const n={structuredQuery:{}},r=e.path;let i;e.collectionGroup!==null?(i=r,n.structuredQuery.from=[{collectionId:e.collectionGroup,allDescendants:!0}]):(i=r.popLast(),n.structuredQuery.from=[{collectionId:r.lastSegment()}]),n.parent=p1(t,i);const s=function(d){if(d.length!==0)return y1(cn.create(d,"and"))}(e.filters);s&&(n.structuredQuery.where=s);const o=function(d){if(d.length!==0)return d.map(p=>function(v){return{field:Fi(v.field),direction:Yb(v.dir)}}(p))}(e.orderBy);o&&(n.structuredQuery.orderBy=o);const l=kh(t,e.limit);return l!==null&&(n.structuredQuery.limit=l),e.startAt&&(n.structuredQuery.startAt=function(d){return{before:d.inclusive,values:d.position}}(e.startAt)),e.endAt&&(n.structuredQuery.endAt=function(d){return{before:!d.inclusive,values:d.position}}(e.endAt)),{_t:n,parent:i}}function Gb(t){let e=Bb(t.parent);const n=t.structuredQuery,r=n.from?n.from.length:0;let i=null;if(r>0){ge(r===1);const p=n.from[0];p.allDescendants?i=p.collectionId:e=e.child(p.collectionId)}let s=[];n.where&&(s=function(m){const v=g1(m);return v instanceof cn&&Ww(v)?v.getFilters():[v]}(n.where));let o=[];n.orderBy&&(o=function(m){return m.map(v=>function(b){return new oa(zi(b.field),function(N){switch(N){case"ASCENDING":return"asc";case"DESCENDING":return"desc";default:return}}(b.direction))}(v))}(n.orderBy));let l=null;n.limit&&(l=function(m){let v;return v=typeof m=="object"?m.value:m,Yu(v)?null:v}(n.limit));let u=null;n.startAt&&(u=function(m){const v=!!m.before,T=m.values||[];return new vu(T,v)}(n.startAt));let d=null;return n.endAt&&(d=function(m){const v=!m.before,T=m.values||[];return new vu(T,v)}(n.endAt)),pb(e,i,o,s,l,"F",u,d)}function Qb(t,e){const n=function(i){switch(i){case"TargetPurposeListen":return null;case"TargetPurposeExistenceFilterMismatch":return"existence-filter-mismatch";case"TargetPurposeExistenceFilterMismatchBloom":return"existence-filter-mismatch-bloom";case"TargetPurposeLimboResolution":return"limbo-document";default:return Z()}}(e.purpose);return n==null?null:{"goog-listen-tags":n}}function g1(t){return t.unaryFilter!==void 0?function(n){switch(n.unaryFilter.op){case"IS_NAN":const r=zi(n.unaryFilter.field);return $e.create(r,"==",{doubleValue:NaN});case"IS_NULL":const i=zi(n.unaryFilter.field);return $e.create(i,"==",{nullValue:"NULL_VALUE"});case"IS_NOT_NAN":const s=zi(n.unaryFilter.field);return $e.create(s,"!=",{doubleValue:NaN});case"IS_NOT_NULL":const o=zi(n.unaryFilter.field);return $e.create(o,"!=",{nullValue:"NULL_VALUE"});default:return Z()}}(t):t.fieldFilter!==void 0?function(n){return $e.create(zi(n.fieldFilter.field),function(i){switch(i){case"EQUAL":return"==";case"NOT_EQUAL":return"!=";case"GREATER_THAN":return">";case"GREATER_THAN_OR_EQUAL":return">=";case"LESS_THAN":return"<";case"LESS_THAN_OR_EQUAL":return"<=";case"ARRAY_CONTAINS":return"array-contains";case"IN":return"in";case"NOT_IN":return"not-in";case"ARRAY_CONTAINS_ANY":return"array-contains-any";default:return Z()}}(n.fieldFilter.op),n.fieldFilter.value)}(t):t.compositeFilter!==void 0?function(n){return cn.create(n.compositeFilter.filters.map(r=>g1(r)),function(i){switch(i){case"AND":return"and";case"OR":return"or";default:return Z()}}(n.compositeFilter.op))}(t):Z()}function Yb(t){return Vb[t]}function Xb(t){return Ob[t]}function Jb(t){return Fb[t]}function Fi(t){return{fieldPath:t.canonicalString()}}function zi(t){return it.fromServerFormat(t.fieldPath)}function y1(t){return t instanceof $e?function(n){if(n.op==="=="){if(Ay(n.value))return{unaryFilter:{field:Fi(n.field),op:"IS_NAN"}};if(ky(n.value))return{unaryFilter:{field:Fi(n.field),op:"IS_NULL"}}}else if(n.op==="!="){if(Ay(n.value))return{unaryFilter:{field:Fi(n.field),op:"IS_NOT_NAN"}};if(ky(n.value))return{unaryFilter:{field:Fi(n.field),op:"IS_NOT_NULL"}}}return{fieldFilter:{field:Fi(n.field),op:Xb(n.op),value:n.value}}}(t):t instanceof cn?function(n){const r=n.getFilters().map(i=>y1(i));return r.length===1?r[0]:{compositeFilter:{op:Jb(n.op),filters:r}}}(t):Z()}function Zb(t){const e=[];return t.fields.forEach(n=>e.push(n.canonicalString())),{fieldPaths:e}}function v1(t){return t.length>=4&&t.get(0)==="projects"&&t.get(2)==="databases"}/**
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
 */class yr{constructor(e,n,r,i,s=te.min(),o=te.min(),l=lt.EMPTY_BYTE_STRING,u=null){this.target=e,this.targetId=n,this.purpose=r,this.sequenceNumber=i,this.snapshotVersion=s,this.lastLimboFreeSnapshotVersion=o,this.resumeToken=l,this.expectedCount=u}withSequenceNumber(e){return new yr(this.target,this.targetId,this.purpose,e,this.snapshotVersion,this.lastLimboFreeSnapshotVersion,this.resumeToken,this.expectedCount)}withResumeToken(e,n){return new yr(this.target,this.targetId,this.purpose,this.sequenceNumber,n,this.lastLimboFreeSnapshotVersion,e,null)}withExpectedCount(e){return new yr(this.target,this.targetId,this.purpose,this.sequenceNumber,this.snapshotVersion,this.lastLimboFreeSnapshotVersion,this.resumeToken,e)}withLastLimboFreeSnapshotVersion(e){return new yr(this.target,this.targetId,this.purpose,this.sequenceNumber,this.snapshotVersion,e,this.resumeToken,this.expectedCount)}}/**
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
 */class eC{constructor(e){this.ct=e}}function tC(t){const e=Gb({parent:t.parent,structuredQuery:t.structuredQuery});return t.limitType==="LAST"?_u(e,e.limit,"L"):e}/**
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
 */class nC{constructor(){this.un=new rC}addToCollectionParentIndex(e,n){return this.un.add(n),z.resolve()}getCollectionParents(e,n){return z.resolve(this.un.getEntries(n))}addFieldIndex(e,n){return z.resolve()}deleteFieldIndex(e,n){return z.resolve()}deleteAllFieldIndexes(e){return z.resolve()}createTargetIndexes(e,n){return z.resolve()}getDocumentsMatchingTarget(e,n){return z.resolve(null)}getIndexType(e,n){return z.resolve(0)}getFieldIndexes(e,n){return z.resolve([])}getNextCollectionGroupToUpdate(e){return z.resolve(null)}getMinOffset(e,n){return z.resolve(Dr.min())}getMinOffsetFromCollectionGroup(e,n){return z.resolve(Dr.min())}updateCollectionGroup(e,n,r){return z.resolve()}updateIndexEntries(e,n){return z.resolve()}}class rC{constructor(){this.index={}}add(e){const n=e.lastSegment(),r=e.popLast(),i=this.index[n]||new ot(Ee.comparator),s=!i.has(r);return this.index[n]=i.add(r),s}has(e){const n=e.lastSegment(),r=e.popLast(),i=this.index[n];return i&&i.has(r)}getEntries(e){return(this.index[e]||new ot(Ee.comparator)).toArray()}}/**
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
 */class Es{constructor(e){this.Ln=e}next(){return this.Ln+=2,this.Ln}static Bn(){return new Es(0)}static kn(){return new Es(-1)}}/**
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
 */class iC{constructor(){this.changes=new Ns(e=>e.toString(),(e,n)=>e.isEqual(n)),this.changesApplied=!1}addEntry(e){this.assertNotApplied(),this.changes.set(e.key,e)}removeEntry(e,n){this.assertNotApplied(),this.changes.set(e,gt.newInvalidDocument(e).setReadTime(n))}getEntry(e,n){this.assertNotApplied();const r=this.changes.get(n);return r!==void 0?z.resolve(r):this.getFromCache(e,n)}getEntries(e,n){return this.getAllFromCache(e,n)}apply(e){return this.assertNotApplied(),this.changesApplied=!0,this.applyChanges(e)}assertNotApplied(){}}/**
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
 *//**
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
 */class sC{constructor(e,n){this.overlayedDocument=e,this.mutatedFields=n}}/**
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
 */class oC{constructor(e,n,r,i){this.remoteDocumentCache=e,this.mutationQueue=n,this.documentOverlayCache=r,this.indexManager=i}getDocument(e,n){let r=null;return this.documentOverlayCache.getOverlay(e,n).next(i=>(r=i,this.remoteDocumentCache.getEntry(e,n))).next(i=>(r!==null&&Po(r.mutation,i,Vt.empty(),qe.now()),i))}getDocuments(e,n){return this.remoteDocumentCache.getEntries(e,n).next(r=>this.getLocalViewOfDocuments(e,r,ae()).next(()=>r))}getLocalViewOfDocuments(e,n,r=ae()){const i=ii();return this.populateOverlays(e,i,n).next(()=>this.computeViews(e,n,i,r).next(s=>{let o=po();return s.forEach((l,u)=>{o=o.insert(l,u.overlayedDocument)}),o}))}getOverlayedDocuments(e,n){const r=ii();return this.populateOverlays(e,r,n).next(()=>this.computeViews(e,n,r,ae()))}populateOverlays(e,n,r){const i=[];return r.forEach(s=>{n.has(s)||i.push(s)}),this.documentOverlayCache.getOverlays(e,i).next(s=>{s.forEach((o,l)=>{n.set(o,l)})})}computeViews(e,n,r,i){let s=Gn();const o=Ro(),l=function(){return Ro()}();return n.forEach((u,d)=>{const p=r.get(d.key);i.has(d.key)&&(p===void 0||p.mutation instanceof Ur)?s=s.insert(d.key,d):p!==void 0?(o.set(d.key,p.mutation.getFieldMask()),Po(p.mutation,d,p.mutation.getFieldMask(),qe.now())):o.set(d.key,Vt.empty())}),this.recalculateAndSaveOverlays(e,s).next(u=>(u.forEach((d,p)=>o.set(d,p)),n.forEach((d,p)=>{var m;return l.set(d,new sC(p,(m=o.get(d))!==null&&m!==void 0?m:null))}),l))}recalculateAndSaveOverlays(e,n){const r=Ro();let i=new Pe((o,l)=>o-l),s=ae();return this.mutationQueue.getAllMutationBatchesAffectingDocumentKeys(e,n).next(o=>{for(const l of o)l.keys().forEach(u=>{const d=n.get(u);if(d===null)return;let p=r.get(u)||Vt.empty();p=l.applyToLocalView(d,p),r.set(u,p);const m=(i.get(l.batchId)||ae()).add(u);i=i.insert(l.batchId,m)})}).next(()=>{const o=[],l=i.getReverseIterator();for(;l.hasNext();){const u=l.getNext(),d=u.key,p=u.value,m=Zw();p.forEach(v=>{if(!s.has(v)){const T=a1(n.get(v),r.get(v));T!==null&&m.set(v,T),s=s.add(v)}}),o.push(this.documentOverlayCache.saveOverlays(e,d,m))}return z.waitFor(o)}).next(()=>r)}recalculateAndSaveOverlaysForDocumentKeys(e,n){return this.remoteDocumentCache.getEntries(e,n).next(r=>this.recalculateAndSaveOverlays(e,r))}getDocumentsMatchingQuery(e,n,r,i){return function(o){return Q.isDocumentKey(o.path)&&o.collectionGroup===null&&o.filters.length===0}(n)?this.getDocumentsMatchingDocumentQuery(e,n.path):Gw(n)?this.getDocumentsMatchingCollectionGroupQuery(e,n,r,i):this.getDocumentsMatchingCollectionQuery(e,n,r,i)}getNextDocuments(e,n,r,i){return this.remoteDocumentCache.getAllFromCollectionGroup(e,n,r,i).next(s=>{const o=i-s.size>0?this.documentOverlayCache.getOverlaysForCollectionGroup(e,n,r.largestBatchId,i-s.size):z.resolve(ii());let l=-1,u=s;return o.next(d=>z.forEach(d,(p,m)=>(l<m.largestBatchId&&(l=m.largestBatchId),s.get(p)?z.resolve():this.remoteDocumentCache.getEntry(e,p).next(v=>{u=u.insert(p,v)}))).next(()=>this.populateOverlays(e,d,s)).next(()=>this.computeViews(e,u,d,ae())).next(p=>({batchId:l,changes:Jw(p)})))})}getDocumentsMatchingDocumentQuery(e,n){return this.getDocument(e,new Q(n)).next(r=>{let i=po();return r.isFoundDocument()&&(i=i.insert(r.key,r)),i})}getDocumentsMatchingCollectionGroupQuery(e,n,r,i){const s=n.collectionGroup;let o=po();return this.indexManager.getCollectionParents(e,s).next(l=>z.forEach(l,u=>{const d=function(m,v){return new Ps(v,null,m.explicitOrderBy.slice(),m.filters.slice(),m.limit,m.limitType,m.startAt,m.endAt)}(n,u.child(s));return this.getDocumentsMatchingCollectionQuery(e,d,r,i).next(p=>{p.forEach((m,v)=>{o=o.insert(m,v)})})}).next(()=>o))}getDocumentsMatchingCollectionQuery(e,n,r,i){let s;return this.documentOverlayCache.getOverlaysForCollection(e,n.path,r.largestBatchId).next(o=>(s=o,this.remoteDocumentCache.getDocumentsMatchingQuery(e,n,r,s,i))).next(o=>{s.forEach((u,d)=>{const p=d.getKey();o.get(p)===null&&(o=o.insert(p,gt.newInvalidDocument(p)))});let l=po();return o.forEach((u,d)=>{const p=s.get(u);p!==void 0&&Po(p.mutation,d,Vt.empty(),qe.now()),Zu(n,d)&&(l=l.insert(u,d))}),l})}}/**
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
 */class aC{constructor(e){this.serializer=e,this.hr=new Map,this.Pr=new Map}getBundleMetadata(e,n){return z.resolve(this.hr.get(n))}saveBundleMetadata(e,n){return this.hr.set(n.id,function(i){return{id:i.id,version:i.version,createTime:Sn(i.createTime)}}(n)),z.resolve()}getNamedQuery(e,n){return z.resolve(this.Pr.get(n))}saveNamedQuery(e,n){return this.Pr.set(n.name,function(i){return{name:i.name,query:tC(i.bundledQuery),readTime:Sn(i.readTime)}}(n)),z.resolve()}}/**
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
 */class lC{constructor(){this.overlays=new Pe(Q.comparator),this.Ir=new Map}getOverlay(e,n){return z.resolve(this.overlays.get(n))}getOverlays(e,n){const r=ii();return z.forEach(n,i=>this.getOverlay(e,i).next(s=>{s!==null&&r.set(i,s)})).next(()=>r)}saveOverlays(e,n,r){return r.forEach((i,s)=>{this.ht(e,n,s)}),z.resolve()}removeOverlaysForBatchId(e,n,r){const i=this.Ir.get(r);return i!==void 0&&(i.forEach(s=>this.overlays=this.overlays.remove(s)),this.Ir.delete(r)),z.resolve()}getOverlaysForCollection(e,n,r){const i=ii(),s=n.length+1,o=new Q(n.child("")),l=this.overlays.getIteratorFrom(o);for(;l.hasNext();){const u=l.getNext().value,d=u.getKey();if(!n.isPrefixOf(d.path))break;d.path.length===s&&u.largestBatchId>r&&i.set(u.getKey(),u)}return z.resolve(i)}getOverlaysForCollectionGroup(e,n,r,i){let s=new Pe((d,p)=>d-p);const o=this.overlays.getIterator();for(;o.hasNext();){const d=o.getNext().value;if(d.getKey().getCollectionGroup()===n&&d.largestBatchId>r){let p=s.get(d.largestBatchId);p===null&&(p=ii(),s=s.insert(d.largestBatchId,p)),p.set(d.getKey(),d)}}const l=ii(),u=s.getIterator();for(;u.hasNext()&&(u.getNext().value.forEach((d,p)=>l.set(d,p)),!(l.size()>=i)););return z.resolve(l)}ht(e,n,r){const i=this.overlays.get(r.key);if(i!==null){const o=this.Ir.get(i.largestBatchId).delete(r.key);this.Ir.set(i.largestBatchId,o)}this.overlays=this.overlays.insert(r.key,new Pb(n,r));let s=this.Ir.get(n);s===void 0&&(s=ae(),this.Ir.set(n,s)),this.Ir.set(n,s.add(r.key))}}/**
 * @license
 * Copyright 2024 Google LLC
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
 */class uC{constructor(){this.sessionToken=lt.EMPTY_BYTE_STRING}getSessionToken(e){return z.resolve(this.sessionToken)}setSessionToken(e,n){return this.sessionToken=n,z.resolve()}}/**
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
 */class gp{constructor(){this.Tr=new ot(Qe.Er),this.dr=new ot(Qe.Ar)}isEmpty(){return this.Tr.isEmpty()}addReference(e,n){const r=new Qe(e,n);this.Tr=this.Tr.add(r),this.dr=this.dr.add(r)}Rr(e,n){e.forEach(r=>this.addReference(r,n))}removeReference(e,n){this.Vr(new Qe(e,n))}mr(e,n){e.forEach(r=>this.removeReference(r,n))}gr(e){const n=new Q(new Ee([])),r=new Qe(n,e),i=new Qe(n,e+1),s=[];return this.dr.forEachInRange([r,i],o=>{this.Vr(o),s.push(o.key)}),s}pr(){this.Tr.forEach(e=>this.Vr(e))}Vr(e){this.Tr=this.Tr.delete(e),this.dr=this.dr.delete(e)}yr(e){const n=new Q(new Ee([])),r=new Qe(n,e),i=new Qe(n,e+1);let s=ae();return this.dr.forEachInRange([r,i],o=>{s=s.add(o.key)}),s}containsKey(e){const n=new Qe(e,0),r=this.Tr.firstAfterOrEqual(n);return r!==null&&e.isEqual(r.key)}}class Qe{constructor(e,n){this.key=e,this.wr=n}static Er(e,n){return Q.comparator(e.key,n.key)||pe(e.wr,n.wr)}static Ar(e,n){return pe(e.wr,n.wr)||Q.comparator(e.key,n.key)}}/**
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
 */class cC{constructor(e,n){this.indexManager=e,this.referenceDelegate=n,this.mutationQueue=[],this.Sr=1,this.br=new ot(Qe.Er)}checkEmpty(e){return z.resolve(this.mutationQueue.length===0)}addMutationBatch(e,n,r,i){const s=this.Sr;this.Sr++,this.mutationQueue.length>0&&this.mutationQueue[this.mutationQueue.length-1];const o=new Rb(s,n,r,i);this.mutationQueue.push(o);for(const l of i)this.br=this.br.add(new Qe(l.key,s)),this.indexManager.addToCollectionParentIndex(e,l.key.path.popLast());return z.resolve(o)}lookupMutationBatch(e,n){return z.resolve(this.Dr(n))}getNextMutationBatchAfterBatchId(e,n){const r=n+1,i=this.vr(r),s=i<0?0:i;return z.resolve(this.mutationQueue.length>s?this.mutationQueue[s]:null)}getHighestUnacknowledgedBatchId(){return z.resolve(this.mutationQueue.length===0?-1:this.Sr-1)}getAllMutationBatches(e){return z.resolve(this.mutationQueue.slice())}getAllMutationBatchesAffectingDocumentKey(e,n){const r=new Qe(n,0),i=new Qe(n,Number.POSITIVE_INFINITY),s=[];return this.br.forEachInRange([r,i],o=>{const l=this.Dr(o.wr);s.push(l)}),z.resolve(s)}getAllMutationBatchesAffectingDocumentKeys(e,n){let r=new ot(pe);return n.forEach(i=>{const s=new Qe(i,0),o=new Qe(i,Number.POSITIVE_INFINITY);this.br.forEachInRange([s,o],l=>{r=r.add(l.wr)})}),z.resolve(this.Cr(r))}getAllMutationBatchesAffectingQuery(e,n){const r=n.path,i=r.length+1;let s=r;Q.isDocumentKey(s)||(s=s.child(""));const o=new Qe(new Q(s),0);let l=new ot(pe);return this.br.forEachWhile(u=>{const d=u.key.path;return!!r.isPrefixOf(d)&&(d.length===i&&(l=l.add(u.wr)),!0)},o),z.resolve(this.Cr(l))}Cr(e){const n=[];return e.forEach(r=>{const i=this.Dr(r);i!==null&&n.push(i)}),n}removeMutationBatch(e,n){ge(this.Fr(n.batchId,"removed")===0),this.mutationQueue.shift();let r=this.br;return z.forEach(n.mutations,i=>{const s=new Qe(i.key,n.batchId);return r=r.delete(s),this.referenceDelegate.markPotentiallyOrphaned(e,i.key)}).next(()=>{this.br=r})}On(e){}containsKey(e,n){const r=new Qe(n,0),i=this.br.firstAfterOrEqual(r);return z.resolve(n.isEqual(i&&i.key))}performConsistencyCheck(e){return this.mutationQueue.length,z.resolve()}Fr(e,n){return this.vr(e)}vr(e){return this.mutationQueue.length===0?0:e-this.mutationQueue[0].batchId}Dr(e){const n=this.vr(e);return n<0||n>=this.mutationQueue.length?null:this.mutationQueue[n]}}/**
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
 */class dC{constructor(e){this.Mr=e,this.docs=function(){return new Pe(Q.comparator)}(),this.size=0}setIndexManager(e){this.indexManager=e}addEntry(e,n){const r=n.key,i=this.docs.get(r),s=i?i.size:0,o=this.Mr(n);return this.docs=this.docs.insert(r,{document:n.mutableCopy(),size:o}),this.size+=o-s,this.indexManager.addToCollectionParentIndex(e,r.path.popLast())}removeEntry(e){const n=this.docs.get(e);n&&(this.docs=this.docs.remove(e),this.size-=n.size)}getEntry(e,n){const r=this.docs.get(n);return z.resolve(r?r.document.mutableCopy():gt.newInvalidDocument(n))}getEntries(e,n){let r=Gn();return n.forEach(i=>{const s=this.docs.get(i);r=r.insert(i,s?s.document.mutableCopy():gt.newInvalidDocument(i))}),z.resolve(r)}getDocumentsMatchingQuery(e,n,r,i){let s=Gn();const o=n.path,l=new Q(o.child("")),u=this.docs.getIteratorFrom(l);for(;u.hasNext();){const{key:d,value:{document:p}}=u.getNext();if(!o.isPrefixOf(d.path))break;d.path.length>o.length+1||QA(GA(p),r)<=0||(i.has(p.key)||Zu(n,p))&&(s=s.insert(p.key,p.mutableCopy()))}return z.resolve(s)}getAllFromCollectionGroup(e,n,r,i){Z()}Or(e,n){return z.forEach(this.docs,r=>n(r))}newChangeBuffer(e){return new hC(this)}getSize(e){return z.resolve(this.size)}}class hC extends iC{constructor(e){super(),this.cr=e}applyChanges(e){const n=[];return this.changes.forEach((r,i)=>{i.isValidDocument()?n.push(this.cr.addEntry(e,i)):this.cr.removeEntry(r)}),z.waitFor(n)}getFromCache(e,n){return this.cr.getEntry(e,n)}getAllFromCache(e,n){return this.cr.getEntries(e,n)}}/**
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
 */class fC{constructor(e){this.persistence=e,this.Nr=new Ns(n=>cp(n),dp),this.lastRemoteSnapshotVersion=te.min(),this.highestTargetId=0,this.Lr=0,this.Br=new gp,this.targetCount=0,this.kr=Es.Bn()}forEachTarget(e,n){return this.Nr.forEach((r,i)=>n(i)),z.resolve()}getLastRemoteSnapshotVersion(e){return z.resolve(this.lastRemoteSnapshotVersion)}getHighestSequenceNumber(e){return z.resolve(this.Lr)}allocateTargetId(e){return this.highestTargetId=this.kr.next(),z.resolve(this.highestTargetId)}setTargetsMetadata(e,n,r){return r&&(this.lastRemoteSnapshotVersion=r),n>this.Lr&&(this.Lr=n),z.resolve()}Kn(e){this.Nr.set(e.target,e);const n=e.targetId;n>this.highestTargetId&&(this.kr=new Es(n),this.highestTargetId=n),e.sequenceNumber>this.Lr&&(this.Lr=e.sequenceNumber)}addTargetData(e,n){return this.Kn(n),this.targetCount+=1,z.resolve()}updateTargetData(e,n){return this.Kn(n),z.resolve()}removeTargetData(e,n){return this.Nr.delete(n.target),this.Br.gr(n.targetId),this.targetCount-=1,z.resolve()}removeTargets(e,n,r){let i=0;const s=[];return this.Nr.forEach((o,l)=>{l.sequenceNumber<=n&&r.get(l.targetId)===null&&(this.Nr.delete(o),s.push(this.removeMatchingKeysForTargetId(e,l.targetId)),i++)}),z.waitFor(s).next(()=>i)}getTargetCount(e){return z.resolve(this.targetCount)}getTargetData(e,n){const r=this.Nr.get(n)||null;return z.resolve(r)}addMatchingKeys(e,n,r){return this.Br.Rr(n,r),z.resolve()}removeMatchingKeys(e,n,r){this.Br.mr(n,r);const i=this.persistence.referenceDelegate,s=[];return i&&n.forEach(o=>{s.push(i.markPotentiallyOrphaned(e,o))}),z.waitFor(s)}removeMatchingKeysForTargetId(e,n){return this.Br.gr(n),z.resolve()}getMatchingKeysForTargetId(e,n){const r=this.Br.yr(n);return z.resolve(r)}containsKey(e,n){return z.resolve(this.Br.containsKey(n))}}/**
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
 */class pC{constructor(e,n){this.qr={},this.overlays={},this.Qr=new op(0),this.Kr=!1,this.Kr=!0,this.$r=new uC,this.referenceDelegate=e(this),this.Ur=new fC(this),this.indexManager=new nC,this.remoteDocumentCache=function(i){return new dC(i)}(r=>this.referenceDelegate.Wr(r)),this.serializer=new eC(n),this.Gr=new aC(this.serializer)}start(){return Promise.resolve()}shutdown(){return this.Kr=!1,Promise.resolve()}get started(){return this.Kr}setDatabaseDeletedListener(){}setNetworkEnabled(){}getIndexManager(e){return this.indexManager}getDocumentOverlayCache(e){let n=this.overlays[e.toKey()];return n||(n=new lC,this.overlays[e.toKey()]=n),n}getMutationQueue(e,n){let r=this.qr[e.toKey()];return r||(r=new cC(n,this.referenceDelegate),this.qr[e.toKey()]=r),r}getGlobalsCache(){return this.$r}getTargetCache(){return this.Ur}getRemoteDocumentCache(){return this.remoteDocumentCache}getBundleCache(){return this.Gr}runTransaction(e,n,r){G("MemoryPersistence","Starting transaction:",e);const i=new mC(this.Qr.next());return this.referenceDelegate.zr(),r(i).next(s=>this.referenceDelegate.jr(i).next(()=>s)).toPromise().then(s=>(i.raiseOnCommittedEvent(),s))}Hr(e,n){return z.or(Object.values(this.qr).map(r=>()=>r.containsKey(e,n)))}}class mC extends XA{constructor(e){super(),this.currentSequenceNumber=e}}class yp{constructor(e){this.persistence=e,this.Jr=new gp,this.Yr=null}static Zr(e){return new yp(e)}get Xr(){if(this.Yr)return this.Yr;throw Z()}addReference(e,n,r){return this.Jr.addReference(r,n),this.Xr.delete(r.toString()),z.resolve()}removeReference(e,n,r){return this.Jr.removeReference(r,n),this.Xr.add(r.toString()),z.resolve()}markPotentiallyOrphaned(e,n){return this.Xr.add(n.toString()),z.resolve()}removeTarget(e,n){this.Jr.gr(n.targetId).forEach(i=>this.Xr.add(i.toString()));const r=this.persistence.getTargetCache();return r.getMatchingKeysForTargetId(e,n.targetId).next(i=>{i.forEach(s=>this.Xr.add(s.toString()))}).next(()=>r.removeTargetData(e,n))}zr(){this.Yr=new Set}jr(e){const n=this.persistence.getRemoteDocumentCache().newChangeBuffer();return z.forEach(this.Xr,r=>{const i=Q.fromPath(r);return this.ei(e,i).next(s=>{s||n.removeEntry(i,te.min())})}).next(()=>(this.Yr=null,n.apply(e)))}updateLimboDocument(e,n){return this.ei(e,n).next(r=>{r?this.Xr.delete(n.toString()):this.Xr.add(n.toString())})}Wr(e){return 0}ei(e,n){return z.or([()=>z.resolve(this.Jr.containsKey(n)),()=>this.persistence.getTargetCache().containsKey(e,n),()=>this.persistence.Hr(e,n)])}}/**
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
 */class vp{constructor(e,n,r,i){this.targetId=e,this.fromCache=n,this.$i=r,this.Ui=i}static Wi(e,n){let r=ae(),i=ae();for(const s of n.docChanges)switch(s.type){case 0:r=r.add(s.doc.key);break;case 1:i=i.add(s.doc.key)}return new vp(e,n.fromCache,r,i)}}/**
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
 */class gC{constructor(){this._documentReadCount=0}get documentReadCount(){return this._documentReadCount}incrementDocumentReadCount(e){this._documentReadCount+=e}}/**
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
 */class yC{constructor(){this.Gi=!1,this.zi=!1,this.ji=100,this.Hi=function(){return rS()?8:JA(vt())>0?6:4}()}initialize(e,n){this.Ji=e,this.indexManager=n,this.Gi=!0}getDocumentsMatchingQuery(e,n,r,i){const s={result:null};return this.Yi(e,n).next(o=>{s.result=o}).next(()=>{if(!s.result)return this.Zi(e,n,i,r).next(o=>{s.result=o})}).next(()=>{if(s.result)return;const o=new gC;return this.Xi(e,n,o).next(l=>{if(s.result=l,this.zi)return this.es(e,n,o,l.size)})}).next(()=>s.result)}es(e,n,r,i){return r.documentReadCount<this.ji?(so()<=le.DEBUG&&G("QueryEngine","SDK will not create cache indexes for query:",Oi(n),"since it only creates cache indexes for collection contains","more than or equal to",this.ji,"documents"),z.resolve()):(so()<=le.DEBUG&&G("QueryEngine","Query:",Oi(n),"scans",r.documentReadCount,"local documents and returns",i,"documents as results."),r.documentReadCount>this.Hi*i?(so()<=le.DEBUG&&G("QueryEngine","The SDK decides to create cache indexes for query:",Oi(n),"as using cache indexes may help improve performance."),this.indexManager.createTargetIndexes(e,Tn(n))):z.resolve())}Yi(e,n){if(Py(n))return z.resolve(null);let r=Tn(n);return this.indexManager.getIndexType(e,r).next(i=>i===0?null:(n.limit!==null&&i===1&&(n=_u(n,null,"F"),r=Tn(n)),this.indexManager.getDocumentsMatchingTarget(e,r).next(s=>{const o=ae(...s);return this.Ji.getDocuments(e,o).next(l=>this.indexManager.getMinOffset(e,r).next(u=>{const d=this.ts(n,l);return this.ns(n,d,o,u.readTime)?this.Yi(e,_u(n,null,"F")):this.rs(e,d,n,u)}))})))}Zi(e,n,r,i){return Py(n)||i.isEqual(te.min())?z.resolve(null):this.Ji.getDocuments(e,r).next(s=>{const o=this.ts(n,s);return this.ns(n,o,r,i)?z.resolve(null):(so()<=le.DEBUG&&G("QueryEngine","Re-using previous result from %s to execute query: %s",i.toString(),Oi(n)),this.rs(e,o,n,KA(i,-1)).next(l=>l))})}ts(e,n){let r=new ot(Yw(e));return n.forEach((i,s)=>{Zu(e,s)&&(r=r.add(s))}),r}ns(e,n,r,i){if(e.limit===null)return!1;if(r.size!==n.size)return!0;const s=e.limitType==="F"?n.last():n.first();return!!s&&(s.hasPendingWrites||s.version.compareTo(i)>0)}Xi(e,n,r){return so()<=le.DEBUG&&G("QueryEngine","Using full collection scan to execute query:",Oi(n)),this.Ji.getDocumentsMatchingQuery(e,n,Dr.min(),r)}rs(e,n,r,i){return this.Ji.getDocumentsMatchingQuery(e,r,i).next(s=>(n.forEach(o=>{s=s.insert(o.key,o)}),s))}}/**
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
 */class vC{constructor(e,n,r,i){this.persistence=e,this.ss=n,this.serializer=i,this.os=new Pe(pe),this._s=new Ns(s=>cp(s),dp),this.us=new Map,this.cs=e.getRemoteDocumentCache(),this.Ur=e.getTargetCache(),this.Gr=e.getBundleCache(),this.ls(r)}ls(e){this.documentOverlayCache=this.persistence.getDocumentOverlayCache(e),this.indexManager=this.persistence.getIndexManager(e),this.mutationQueue=this.persistence.getMutationQueue(e,this.indexManager),this.localDocuments=new oC(this.cs,this.mutationQueue,this.documentOverlayCache,this.indexManager),this.cs.setIndexManager(this.indexManager),this.ss.initialize(this.localDocuments,this.indexManager)}collectGarbage(e){return this.persistence.runTransaction("Collect garbage","readwrite-primary",n=>e.collect(n,this.os))}}function _C(t,e,n,r){return new vC(t,e,n,r)}async function _1(t,e){const n=ne(t);return await n.persistence.runTransaction("Handle user change","readonly",r=>{let i;return n.mutationQueue.getAllMutationBatches(r).next(s=>(i=s,n.ls(e),n.mutationQueue.getAllMutationBatches(r))).next(s=>{const o=[],l=[];let u=ae();for(const d of i){o.push(d.batchId);for(const p of d.mutations)u=u.add(p.key)}for(const d of s){l.push(d.batchId);for(const p of d.mutations)u=u.add(p.key)}return n.localDocuments.getDocuments(r,u).next(d=>({hs:d,removedBatchIds:o,addedBatchIds:l}))})})}function wC(t,e){const n=ne(t);return n.persistence.runTransaction("Acknowledge batch","readwrite-primary",r=>{const i=e.batch.keys(),s=n.cs.newChangeBuffer({trackRemovals:!0});return function(l,u,d,p){const m=d.batch,v=m.keys();let T=z.resolve();return v.forEach(b=>{T=T.next(()=>p.getEntry(u,b)).next(C=>{const N=d.docVersions.get(b);ge(N!==null),C.version.compareTo(N)<0&&(m.applyToRemoteDocument(C,d),C.isValidDocument()&&(C.setReadTime(d.commitVersion),p.addEntry(C)))})}),T.next(()=>l.mutationQueue.removeMutationBatch(u,m))}(n,r,e,s).next(()=>s.apply(r)).next(()=>n.mutationQueue.performConsistencyCheck(r)).next(()=>n.documentOverlayCache.removeOverlaysForBatchId(r,i,e.batch.batchId)).next(()=>n.localDocuments.recalculateAndSaveOverlaysForDocumentKeys(r,function(l){let u=ae();for(let d=0;d<l.mutationResults.length;++d)l.mutationResults[d].transformResults.length>0&&(u=u.add(l.batch.mutations[d].key));return u}(e))).next(()=>n.localDocuments.getDocuments(r,i))})}function w1(t){const e=ne(t);return e.persistence.runTransaction("Get last remote snapshot version","readonly",n=>e.Ur.getLastRemoteSnapshotVersion(n))}function xC(t,e){const n=ne(t),r=e.snapshotVersion;let i=n.os;return n.persistence.runTransaction("Apply remote event","readwrite-primary",s=>{const o=n.cs.newChangeBuffer({trackRemovals:!0});i=n.os;const l=[];e.targetChanges.forEach((p,m)=>{const v=i.get(m);if(!v)return;l.push(n.Ur.removeMatchingKeys(s,p.removedDocuments,m).next(()=>n.Ur.addMatchingKeys(s,p.addedDocuments,m)));let T=v.withSequenceNumber(s.currentSequenceNumber);e.targetMismatches.get(m)!==null?T=T.withResumeToken(lt.EMPTY_BYTE_STRING,te.min()).withLastLimboFreeSnapshotVersion(te.min()):p.resumeToken.approximateByteSize()>0&&(T=T.withResumeToken(p.resumeToken,r)),i=i.insert(m,T),function(C,N,x){return C.resumeToken.approximateByteSize()===0||N.snapshotVersion.toMicroseconds()-C.snapshotVersion.toMicroseconds()>=3e8?!0:x.addedDocuments.size+x.modifiedDocuments.size+x.removedDocuments.size>0}(v,T,p)&&l.push(n.Ur.updateTargetData(s,T))});let u=Gn(),d=ae();if(e.documentUpdates.forEach(p=>{e.resolvedLimboDocuments.has(p)&&l.push(n.persistence.referenceDelegate.updateLimboDocument(s,p))}),l.push(EC(s,o,e.documentUpdates).next(p=>{u=p.Ps,d=p.Is})),!r.isEqual(te.min())){const p=n.Ur.getLastRemoteSnapshotVersion(s).next(m=>n.Ur.setTargetsMetadata(s,s.currentSequenceNumber,r));l.push(p)}return z.waitFor(l).next(()=>o.apply(s)).next(()=>n.localDocuments.getLocalViewOfDocuments(s,u,d)).next(()=>u)}).then(s=>(n.os=i,s))}function EC(t,e,n){let r=ae(),i=ae();return n.forEach(s=>r=r.add(s)),e.getEntries(t,r).next(s=>{let o=Gn();return n.forEach((l,u)=>{const d=s.get(l);u.isFoundDocument()!==d.isFoundDocument()&&(i=i.add(l)),u.isNoDocument()&&u.version.isEqual(te.min())?(e.removeEntry(l,u.readTime),o=o.insert(l,u)):!d.isValidDocument()||u.version.compareTo(d.version)>0||u.version.compareTo(d.version)===0&&d.hasPendingWrites?(e.addEntry(u),o=o.insert(l,u)):G("LocalStore","Ignoring outdated watch update for ",l,". Current version:",d.version," Watch version:",u.version)}),{Ps:o,Is:i}})}function IC(t,e){const n=ne(t);return n.persistence.runTransaction("Get next mutation batch","readonly",r=>(e===void 0&&(e=-1),n.mutationQueue.getNextMutationBatchAfterBatchId(r,e)))}function TC(t,e){const n=ne(t);return n.persistence.runTransaction("Allocate target","readwrite",r=>{let i;return n.Ur.getTargetData(r,e).next(s=>s?(i=s,z.resolve(i)):n.Ur.allocateTargetId(r).next(o=>(i=new yr(e,o,"TargetPurposeListen",r.currentSequenceNumber),n.Ur.addTargetData(r,i).next(()=>i))))}).then(r=>{const i=n.os.get(r.targetId);return(i===null||r.snapshotVersion.compareTo(i.snapshotVersion)>0)&&(n.os=n.os.insert(r.targetId,r),n._s.set(e,r.targetId)),r})}async function Rh(t,e,n){const r=ne(t),i=r.os.get(e),s=n?"readwrite":"readwrite-primary";try{n||await r.persistence.runTransaction("Release target",s,o=>r.persistence.referenceDelegate.removeTarget(o,i))}catch(o){if(!Ia(o))throw o;G("LocalStore",`Failed to update sequence numbers for target ${e}: ${o}`)}r.os=r.os.remove(e),r._s.delete(i.target)}function By(t,e,n){const r=ne(t);let i=te.min(),s=ae();return r.persistence.runTransaction("Execute query","readwrite",o=>function(u,d,p){const m=ne(u),v=m._s.get(p);return v!==void 0?z.resolve(m.os.get(v)):m.Ur.getTargetData(d,p)}(r,o,Tn(e)).next(l=>{if(l)return i=l.lastLimboFreeSnapshotVersion,r.Ur.getMatchingKeysForTargetId(o,l.targetId).next(u=>{s=u})}).next(()=>r.ss.getDocumentsMatchingQuery(o,e,n?i:te.min(),n?s:ae())).next(l=>(SC(r,gb(e),l),{documents:l,Ts:s})))}function SC(t,e,n){let r=t.us.get(e)||te.min();n.forEach((i,s)=>{s.readTime.compareTo(r)>0&&(r=s.readTime)}),t.us.set(e,r)}class $y{constructor(){this.activeTargetIds=Eb()}fs(e){this.activeTargetIds=this.activeTargetIds.add(e)}gs(e){this.activeTargetIds=this.activeTargetIds.delete(e)}Vs(){const e={activeTargetIds:this.activeTargetIds.toArray(),updateTimeMs:Date.now()};return JSON.stringify(e)}}class kC{constructor(){this.so=new $y,this.oo={},this.onlineStateHandler=null,this.sequenceNumberHandler=null}addPendingMutation(e){}updateMutationState(e,n,r){}addLocalQueryTarget(e,n=!0){return n&&this.so.fs(e),this.oo[e]||"not-current"}updateQueryState(e,n,r){this.oo[e]=n}removeLocalQueryTarget(e){this.so.gs(e)}isLocalQueryTarget(e){return this.so.activeTargetIds.has(e)}clearQueryState(e){delete this.oo[e]}getAllActiveQueryTargets(){return this.so.activeTargetIds}isActiveQueryTarget(e){return this.so.activeTargetIds.has(e)}start(){return this.so=new $y,Promise.resolve()}handleUserChange(e,n,r){}setOnlineState(e){}shutdown(){}writeSequenceNumber(e){}notifyBundleLoaded(e){}}/**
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
 */class AC{_o(e){}shutdown(){}}/**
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
 */class Wy{constructor(){this.ao=()=>this.uo(),this.co=()=>this.lo(),this.ho=[],this.Po()}_o(e){this.ho.push(e)}shutdown(){window.removeEventListener("online",this.ao),window.removeEventListener("offline",this.co)}Po(){window.addEventListener("online",this.ao),window.addEventListener("offline",this.co)}uo(){G("ConnectivityMonitor","Network connectivity changed: AVAILABLE");for(const e of this.ho)e(0)}lo(){G("ConnectivityMonitor","Network connectivity changed: UNAVAILABLE");for(const e of this.ho)e(1)}static D(){return typeof window<"u"&&window.addEventListener!==void 0&&window.removeEventListener!==void 0}}/**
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
 */let vl=null;function cd(){return vl===null?vl=function(){return 268435456+Math.round(2147483648*Math.random())}():vl++,"0x"+vl.toString(16)}/**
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
 */const bC={BatchGetDocuments:"batchGet",Commit:"commit",RunQuery:"runQuery",RunAggregationQuery:"runAggregationQuery"};/**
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
 */class CC{constructor(e){this.Io=e.Io,this.To=e.To}Eo(e){this.Ao=e}Ro(e){this.Vo=e}mo(e){this.fo=e}onMessage(e){this.po=e}close(){this.To()}send(e){this.Io(e)}yo(){this.Ao()}wo(){this.Vo()}So(e){this.fo(e)}bo(e){this.po(e)}}/**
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
 */const ft="WebChannelConnection";class RC extends class{constructor(n){this.databaseInfo=n,this.databaseId=n.databaseId;const r=n.ssl?"https":"http",i=encodeURIComponent(this.databaseId.projectId),s=encodeURIComponent(this.databaseId.database);this.Do=r+"://"+n.host,this.vo=`projects/${i}/databases/${s}`,this.Co=this.databaseId.database==="(default)"?`project_id=${i}`:`project_id=${i}&database_id=${s}`}get Fo(){return!1}Mo(n,r,i,s,o){const l=cd(),u=this.xo(n,r.toUriEncodedString());G("RestConnection",`Sending RPC '${n}' ${l}:`,u,i);const d={"google-cloud-resource-prefix":this.vo,"x-goog-request-params":this.Co};return this.Oo(d,s,o),this.No(n,u,d,i).then(p=>(G("RestConnection",`Received RPC '${n}' ${l}: `,p),p),p=>{throw vs("RestConnection",`RPC '${n}' ${l} failed with error: `,p,"url: ",u,"request:",i),p})}Lo(n,r,i,s,o,l){return this.Mo(n,r,i,s,o)}Oo(n,r,i){n["X-Goog-Api-Client"]=function(){return"gl-js/ fire/"+Rs}(),n["Content-Type"]="text/plain",this.databaseInfo.appId&&(n["X-Firebase-GMPID"]=this.databaseInfo.appId),r&&r.headers.forEach((s,o)=>n[o]=s),i&&i.headers.forEach((s,o)=>n[o]=s)}xo(n,r){const i=bC[n];return`${this.Do}/v1/${r}:${i}`}terminate(){}}{constructor(e){super(e),this.forceLongPolling=e.forceLongPolling,this.autoDetectLongPolling=e.autoDetectLongPolling,this.useFetchStreams=e.useFetchStreams,this.longPollingOptions=e.longPollingOptions}No(e,n,r,i){const s=cd();return new Promise((o,l)=>{const u=new Nw;u.setWithCredentials(!0),u.listenOnce(Dw.COMPLETE,()=>{try{switch(u.getLastErrorCode()){case Ll.NO_ERROR:const p=u.getResponseJson();G(ft,`XHR for RPC '${e}' ${s} received:`,JSON.stringify(p)),o(p);break;case Ll.TIMEOUT:G(ft,`RPC '${e}' ${s} timed out`),l(new H(L.DEADLINE_EXCEEDED,"Request time out"));break;case Ll.HTTP_ERROR:const m=u.getStatus();if(G(ft,`RPC '${e}' ${s} failed with status:`,m,"response text:",u.getResponseText()),m>0){let v=u.getResponseJson();Array.isArray(v)&&(v=v[0]);const T=v==null?void 0:v.error;if(T&&T.status&&T.message){const b=function(N){const x=N.toLowerCase().replace(/_/g,"-");return Object.values(L).indexOf(x)>=0?x:L.UNKNOWN}(T.status);l(new H(b,T.message))}else l(new H(L.UNKNOWN,"Server responded with status "+u.getStatus()))}else l(new H(L.UNAVAILABLE,"Connection failed."));break;default:Z()}}finally{G(ft,`RPC '${e}' ${s} completed.`)}});const d=JSON.stringify(i);G(ft,`RPC '${e}' ${s} sending request:`,i),u.send(n,"POST",d,r,15)})}Bo(e,n,r){const i=cd(),s=[this.Do,"/","google.firestore.v1.Firestore","/",e,"/channel"],o=Lw(),l=Mw(),u={httpSessionIdParam:"gsessionid",initMessageHeaders:{},messageUrlParams:{database:`projects/${this.databaseId.projectId}/databases/${this.databaseId.database}`},sendRawJson:!0,supportsCrossDomainXhr:!0,internalChannelParams:{forwardChannelRequestTimeoutMs:6e5},forceLongPolling:this.forceLongPolling,detectBufferingProxy:this.autoDetectLongPolling},d=this.longPollingOptions.timeoutSeconds;d!==void 0&&(u.longPollingTimeout=Math.round(1e3*d)),this.useFetchStreams&&(u.useFetchStreams=!0),this.Oo(u.initMessageHeaders,n,r),u.encodeInitMessageHeaders=!0;const p=s.join("");G(ft,`Creating RPC '${e}' stream ${i}: ${p}`,u);const m=o.createWebChannel(p,u);let v=!1,T=!1;const b=new CC({Io:N=>{T?G(ft,`Not sending because RPC '${e}' stream ${i} is closed:`,N):(v||(G(ft,`Opening RPC '${e}' stream ${i} transport.`),m.open(),v=!0),G(ft,`RPC '${e}' stream ${i} sending:`,N),m.send(N))},To:()=>m.close()}),C=(N,x,I)=>{N.listen(x,k=>{try{I(k)}catch(D){setTimeout(()=>{throw D},0)}})};return C(m,fo.EventType.OPEN,()=>{T||(G(ft,`RPC '${e}' stream ${i} transport opened.`),b.yo())}),C(m,fo.EventType.CLOSE,()=>{T||(T=!0,G(ft,`RPC '${e}' stream ${i} transport closed`),b.So())}),C(m,fo.EventType.ERROR,N=>{T||(T=!0,vs(ft,`RPC '${e}' stream ${i} transport errored:`,N),b.So(new H(L.UNAVAILABLE,"The operation could not be completed")))}),C(m,fo.EventType.MESSAGE,N=>{var x;if(!T){const I=N.data[0];ge(!!I);const k=I,D=k.error||((x=k[0])===null||x===void 0?void 0:x.error);if(D){G(ft,`RPC '${e}' stream ${i} received error:`,D);const V=D.status;let O=function(_){const E=Ue[_];if(E!==void 0)return u1(E)}(V),w=D.message;O===void 0&&(O=L.INTERNAL,w="Unknown error status: "+V+" with message "+D.message),T=!0,b.So(new H(O,w)),m.close()}else G(ft,`RPC '${e}' stream ${i} received:`,I),b.bo(I)}}),C(l,jw.STAT_EVENT,N=>{N.stat===wh.PROXY?G(ft,`RPC '${e}' stream ${i} detected buffering proxy`):N.stat===wh.NOPROXY&&G(ft,`RPC '${e}' stream ${i} detected no buffering proxy`)}),setTimeout(()=>{b.wo()},0),b}}function dd(){return typeof document<"u"?document:null}/**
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
 */function ic(t){return new zb(t,!0)}/**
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
 */class x1{constructor(e,n,r=1e3,i=1.5,s=6e4){this.ui=e,this.timerId=n,this.ko=r,this.qo=i,this.Qo=s,this.Ko=0,this.$o=null,this.Uo=Date.now(),this.reset()}reset(){this.Ko=0}Wo(){this.Ko=this.Qo}Go(e){this.cancel();const n=Math.floor(this.Ko+this.zo()),r=Math.max(0,Date.now()-this.Uo),i=Math.max(0,n-r);i>0&&G("ExponentialBackoff",`Backing off for ${i} ms (base delay: ${this.Ko} ms, delay with jitter: ${n} ms, last attempt: ${r} ms ago)`),this.$o=this.ui.enqueueAfterDelay(this.timerId,i,()=>(this.Uo=Date.now(),e())),this.Ko*=this.qo,this.Ko<this.ko&&(this.Ko=this.ko),this.Ko>this.Qo&&(this.Ko=this.Qo)}jo(){this.$o!==null&&(this.$o.skipDelay(),this.$o=null)}cancel(){this.$o!==null&&(this.$o.cancel(),this.$o=null)}zo(){return(Math.random()-.5)*this.Ko}}/**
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
 */class E1{constructor(e,n,r,i,s,o,l,u){this.ui=e,this.Ho=r,this.Jo=i,this.connection=s,this.authCredentialsProvider=o,this.appCheckCredentialsProvider=l,this.listener=u,this.state=0,this.Yo=0,this.Zo=null,this.Xo=null,this.stream=null,this.e_=0,this.t_=new x1(e,n)}n_(){return this.state===1||this.state===5||this.r_()}r_(){return this.state===2||this.state===3}start(){this.e_=0,this.state!==4?this.auth():this.i_()}async stop(){this.n_()&&await this.close(0)}s_(){this.state=0,this.t_.reset()}o_(){this.r_()&&this.Zo===null&&(this.Zo=this.ui.enqueueAfterDelay(this.Ho,6e4,()=>this.__()))}a_(e){this.u_(),this.stream.send(e)}async __(){if(this.r_())return this.close(0)}u_(){this.Zo&&(this.Zo.cancel(),this.Zo=null)}c_(){this.Xo&&(this.Xo.cancel(),this.Xo=null)}async close(e,n){this.u_(),this.c_(),this.t_.cancel(),this.Yo++,e!==4?this.t_.reset():n&&n.code===L.RESOURCE_EXHAUSTED?(Kn(n.toString()),Kn("Using maximum backoff delay to prevent overloading the backend."),this.t_.Wo()):n&&n.code===L.UNAUTHENTICATED&&this.state!==3&&(this.authCredentialsProvider.invalidateToken(),this.appCheckCredentialsProvider.invalidateToken()),this.stream!==null&&(this.l_(),this.stream.close(),this.stream=null),this.state=e,await this.listener.mo(n)}l_(){}auth(){this.state=1;const e=this.h_(this.Yo),n=this.Yo;Promise.all([this.authCredentialsProvider.getToken(),this.appCheckCredentialsProvider.getToken()]).then(([r,i])=>{this.Yo===n&&this.P_(r,i)},r=>{e(()=>{const i=new H(L.UNKNOWN,"Fetching auth token failed: "+r.message);return this.I_(i)})})}P_(e,n){const r=this.h_(this.Yo);this.stream=this.T_(e,n),this.stream.Eo(()=>{r(()=>this.listener.Eo())}),this.stream.Ro(()=>{r(()=>(this.state=2,this.Xo=this.ui.enqueueAfterDelay(this.Jo,1e4,()=>(this.r_()&&(this.state=3),Promise.resolve())),this.listener.Ro()))}),this.stream.mo(i=>{r(()=>this.I_(i))}),this.stream.onMessage(i=>{r(()=>++this.e_==1?this.E_(i):this.onNext(i))})}i_(){this.state=5,this.t_.Go(async()=>{this.state=0,this.start()})}I_(e){return G("PersistentStream",`close with error: ${e}`),this.stream=null,this.close(4,e)}h_(e){return n=>{this.ui.enqueueAndForget(()=>this.Yo===e?n():(G("PersistentStream","stream callback skipped by getCloseGuardedDispatcher."),Promise.resolve()))}}}class PC extends E1{constructor(e,n,r,i,s,o){super(e,"listen_stream_connection_backoff","listen_stream_idle","health_check_timeout",n,r,i,o),this.serializer=s}T_(e,n){return this.connection.Bo("Listen",e,n)}E_(e){return this.onNext(e)}onNext(e){this.t_.reset();const n=$b(this.serializer,e),r=function(s){if(!("targetChange"in s))return te.min();const o=s.targetChange;return o.targetIds&&o.targetIds.length?te.min():o.readTime?Sn(o.readTime):te.min()}(e);return this.listener.d_(n,r)}A_(e){const n={};n.database=Ch(this.serializer),n.addTarget=function(s,o){let l;const u=o.target;if(l=Th(u)?{documents:qb(s,u)}:{query:Kb(s,u)._t},l.targetId=o.targetId,o.resumeToken.approximateByteSize()>0){l.resumeToken=h1(s,o.resumeToken);const d=kh(s,o.expectedCount);d!==null&&(l.expectedCount=d)}else if(o.snapshotVersion.compareTo(te.min())>0){l.readTime=wu(s,o.snapshotVersion.toTimestamp());const d=kh(s,o.expectedCount);d!==null&&(l.expectedCount=d)}return l}(this.serializer,e);const r=Qb(this.serializer,e);r&&(n.labels=r),this.a_(n)}R_(e){const n={};n.database=Ch(this.serializer),n.removeTarget=e,this.a_(n)}}class NC extends E1{constructor(e,n,r,i,s,o){super(e,"write_stream_connection_backoff","write_stream_idle","health_check_timeout",n,r,i,o),this.serializer=s}get V_(){return this.e_>0}start(){this.lastStreamToken=void 0,super.start()}l_(){this.V_&&this.m_([])}T_(e,n){return this.connection.Bo("Write",e,n)}E_(e){return ge(!!e.streamToken),this.lastStreamToken=e.streamToken,ge(!e.writeResults||e.writeResults.length===0),this.listener.f_()}onNext(e){ge(!!e.streamToken),this.lastStreamToken=e.streamToken,this.t_.reset();const n=Hb(e.writeResults,e.commitTime),r=Sn(e.commitTime);return this.listener.g_(r,n)}p_(){const e={};e.database=Ch(this.serializer),this.a_(e)}m_(e){const n={streamToken:this.lastStreamToken,writes:e.map(r=>Wb(this.serializer,r))};this.a_(n)}}/**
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
 */class DC extends class{}{constructor(e,n,r,i){super(),this.authCredentials=e,this.appCheckCredentials=n,this.connection=r,this.serializer=i,this.y_=!1}w_(){if(this.y_)throw new H(L.FAILED_PRECONDITION,"The client has already been terminated.")}Mo(e,n,r,i){return this.w_(),Promise.all([this.authCredentials.getToken(),this.appCheckCredentials.getToken()]).then(([s,o])=>this.connection.Mo(e,Ah(n,r),i,s,o)).catch(s=>{throw s.name==="FirebaseError"?(s.code===L.UNAUTHENTICATED&&(this.authCredentials.invalidateToken(),this.appCheckCredentials.invalidateToken()),s):new H(L.UNKNOWN,s.toString())})}Lo(e,n,r,i,s){return this.w_(),Promise.all([this.authCredentials.getToken(),this.appCheckCredentials.getToken()]).then(([o,l])=>this.connection.Lo(e,Ah(n,r),i,o,l,s)).catch(o=>{throw o.name==="FirebaseError"?(o.code===L.UNAUTHENTICATED&&(this.authCredentials.invalidateToken(),this.appCheckCredentials.invalidateToken()),o):new H(L.UNKNOWN,o.toString())})}terminate(){this.y_=!0,this.connection.terminate()}}class jC{constructor(e,n){this.asyncQueue=e,this.onlineStateHandler=n,this.state="Unknown",this.S_=0,this.b_=null,this.D_=!0}v_(){this.S_===0&&(this.C_("Unknown"),this.b_=this.asyncQueue.enqueueAfterDelay("online_state_timeout",1e4,()=>(this.b_=null,this.F_("Backend didn't respond within 10 seconds."),this.C_("Offline"),Promise.resolve())))}M_(e){this.state==="Online"?this.C_("Unknown"):(this.S_++,this.S_>=1&&(this.x_(),this.F_(`Connection failed 1 times. Most recent error: ${e.toString()}`),this.C_("Offline")))}set(e){this.x_(),this.S_=0,e==="Online"&&(this.D_=!1),this.C_(e)}C_(e){e!==this.state&&(this.state=e,this.onlineStateHandler(e))}F_(e){const n=`Could not reach Cloud Firestore backend. ${e}
This typically indicates that your device does not have a healthy Internet connection at the moment. The client will operate in offline mode until it is able to successfully connect to the backend.`;this.D_?(Kn(n),this.D_=!1):G("OnlineStateTracker",n)}x_(){this.b_!==null&&(this.b_.cancel(),this.b_=null)}}/**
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
 */class MC{constructor(e,n,r,i,s){this.localStore=e,this.datastore=n,this.asyncQueue=r,this.remoteSyncer={},this.O_=[],this.N_=new Map,this.L_=new Set,this.B_=[],this.k_=s,this.k_._o(o=>{r.enqueueAndForget(async()=>{Si(this)&&(G("RemoteStore","Restarting streams for network reachability change."),await async function(u){const d=ne(u);d.L_.add(4),await ka(d),d.q_.set("Unknown"),d.L_.delete(4),await sc(d)}(this))})}),this.q_=new jC(r,i)}}async function sc(t){if(Si(t))for(const e of t.B_)await e(!0)}async function ka(t){for(const e of t.B_)await e(!1)}function I1(t,e){const n=ne(t);n.N_.has(e.targetId)||(n.N_.set(e.targetId,e),Ep(n)?xp(n):Ds(n).r_()&&wp(n,e))}function _p(t,e){const n=ne(t),r=Ds(n);n.N_.delete(e),r.r_()&&T1(n,e),n.N_.size===0&&(r.r_()?r.o_():Si(n)&&n.q_.set("Unknown"))}function wp(t,e){if(t.Q_.xe(e.targetId),e.resumeToken.approximateByteSize()>0||e.snapshotVersion.compareTo(te.min())>0){const n=t.remoteSyncer.getRemoteKeysForTarget(e.targetId).size;e=e.withExpectedCount(n)}Ds(t).A_(e)}function T1(t,e){t.Q_.xe(e),Ds(t).R_(e)}function xp(t){t.Q_=new Lb({getRemoteKeysForTarget:e=>t.remoteSyncer.getRemoteKeysForTarget(e),ot:e=>t.N_.get(e)||null,tt:()=>t.datastore.serializer.databaseId}),Ds(t).start(),t.q_.v_()}function Ep(t){return Si(t)&&!Ds(t).n_()&&t.N_.size>0}function Si(t){return ne(t).L_.size===0}function S1(t){t.Q_=void 0}async function LC(t){t.q_.set("Online")}async function VC(t){t.N_.forEach((e,n)=>{wp(t,e)})}async function OC(t,e){S1(t),Ep(t)?(t.q_.M_(e),xp(t)):t.q_.set("Unknown")}async function FC(t,e,n){if(t.q_.set("Online"),e instanceof d1&&e.state===2&&e.cause)try{await async function(i,s){const o=s.cause;for(const l of s.targetIds)i.N_.has(l)&&(await i.remoteSyncer.rejectListen(l,o),i.N_.delete(l),i.Q_.removeTarget(l))}(t,e)}catch(r){G("RemoteStore","Failed to remove targets %s: %s ",e.targetIds.join(","),r),await xu(t,r)}else if(e instanceof Fl?t.Q_.Ke(e):e instanceof c1?t.Q_.He(e):t.Q_.We(e),!n.isEqual(te.min()))try{const r=await w1(t.localStore);n.compareTo(r)>=0&&await function(s,o){const l=s.Q_.rt(o);return l.targetChanges.forEach((u,d)=>{if(u.resumeToken.approximateByteSize()>0){const p=s.N_.get(d);p&&s.N_.set(d,p.withResumeToken(u.resumeToken,o))}}),l.targetMismatches.forEach((u,d)=>{const p=s.N_.get(u);if(!p)return;s.N_.set(u,p.withResumeToken(lt.EMPTY_BYTE_STRING,p.snapshotVersion)),T1(s,u);const m=new yr(p.target,u,d,p.sequenceNumber);wp(s,m)}),s.remoteSyncer.applyRemoteEvent(l)}(t,n)}catch(r){G("RemoteStore","Failed to raise snapshot:",r),await xu(t,r)}}async function xu(t,e,n){if(!Ia(e))throw e;t.L_.add(1),await ka(t),t.q_.set("Offline"),n||(n=()=>w1(t.localStore)),t.asyncQueue.enqueueRetryable(async()=>{G("RemoteStore","Retrying IndexedDB access"),await n(),t.L_.delete(1),await sc(t)})}function k1(t,e){return e().catch(n=>xu(t,n,e))}async function oc(t){const e=ne(t),n=Mr(e);let r=e.O_.length>0?e.O_[e.O_.length-1].batchId:-1;for(;zC(e);)try{const i=await IC(e.localStore,r);if(i===null){e.O_.length===0&&n.o_();break}r=i.batchId,UC(e,i)}catch(i){await xu(e,i)}A1(e)&&b1(e)}function zC(t){return Si(t)&&t.O_.length<10}function UC(t,e){t.O_.push(e);const n=Mr(t);n.r_()&&n.V_&&n.m_(e.mutations)}function A1(t){return Si(t)&&!Mr(t).n_()&&t.O_.length>0}function b1(t){Mr(t).start()}async function BC(t){Mr(t).p_()}async function $C(t){const e=Mr(t);for(const n of t.O_)e.m_(n.mutations)}async function WC(t,e,n){const r=t.O_.shift(),i=fp.from(r,e,n);await k1(t,()=>t.remoteSyncer.applySuccessfulWrite(i)),await oc(t)}async function HC(t,e){e&&Mr(t).V_&&await async function(r,i){if(function(o){return Db(o)&&o!==L.ABORTED}(i.code)){const s=r.O_.shift();Mr(r).s_(),await k1(r,()=>r.remoteSyncer.rejectFailedWrite(s.batchId,i)),await oc(r)}}(t,e),A1(t)&&b1(t)}async function Hy(t,e){const n=ne(t);n.asyncQueue.verifyOperationInProgress(),G("RemoteStore","RemoteStore received new credentials");const r=Si(n);n.L_.add(3),await ka(n),r&&n.q_.set("Unknown"),await n.remoteSyncer.handleCredentialChange(e),n.L_.delete(3),await sc(n)}async function qC(t,e){const n=ne(t);e?(n.L_.delete(2),await sc(n)):e||(n.L_.add(2),await ka(n),n.q_.set("Unknown"))}function Ds(t){return t.K_||(t.K_=function(n,r,i){const s=ne(n);return s.w_(),new PC(r,s.connection,s.authCredentials,s.appCheckCredentials,s.serializer,i)}(t.datastore,t.asyncQueue,{Eo:LC.bind(null,t),Ro:VC.bind(null,t),mo:OC.bind(null,t),d_:FC.bind(null,t)}),t.B_.push(async e=>{e?(t.K_.s_(),Ep(t)?xp(t):t.q_.set("Unknown")):(await t.K_.stop(),S1(t))})),t.K_}function Mr(t){return t.U_||(t.U_=function(n,r,i){const s=ne(n);return s.w_(),new NC(r,s.connection,s.authCredentials,s.appCheckCredentials,s.serializer,i)}(t.datastore,t.asyncQueue,{Eo:()=>Promise.resolve(),Ro:BC.bind(null,t),mo:HC.bind(null,t),f_:$C.bind(null,t),g_:WC.bind(null,t)}),t.B_.push(async e=>{e?(t.U_.s_(),await oc(t)):(await t.U_.stop(),t.O_.length>0&&(G("RemoteStore",`Stopping write stream with ${t.O_.length} pending writes`),t.O_=[]))})),t.U_}/**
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
 */class Ip{constructor(e,n,r,i,s){this.asyncQueue=e,this.timerId=n,this.targetTimeMs=r,this.op=i,this.removalCallback=s,this.deferred=new br,this.then=this.deferred.promise.then.bind(this.deferred.promise),this.deferred.promise.catch(o=>{})}get promise(){return this.deferred.promise}static createAndSchedule(e,n,r,i,s){const o=Date.now()+r,l=new Ip(e,n,o,i,s);return l.start(r),l}start(e){this.timerHandle=setTimeout(()=>this.handleDelayElapsed(),e)}skipDelay(){return this.handleDelayElapsed()}cancel(e){this.timerHandle!==null&&(this.clearTimeout(),this.deferred.reject(new H(L.CANCELLED,"Operation cancelled"+(e?": "+e:""))))}handleDelayElapsed(){this.asyncQueue.enqueueAndForget(()=>this.timerHandle!==null?(this.clearTimeout(),this.op().then(e=>this.deferred.resolve(e))):Promise.resolve())}clearTimeout(){this.timerHandle!==null&&(this.removalCallback(this),clearTimeout(this.timerHandle),this.timerHandle=null)}}function Tp(t,e){if(Kn("AsyncQueue",`${e}: ${t}`),Ia(t))return new H(L.UNAVAILABLE,`${e}: ${t}`);throw t}/**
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
 */class cs{constructor(e){this.comparator=e?(n,r)=>e(n,r)||Q.comparator(n.key,r.key):(n,r)=>Q.comparator(n.key,r.key),this.keyedMap=po(),this.sortedSet=new Pe(this.comparator)}static emptySet(e){return new cs(e.comparator)}has(e){return this.keyedMap.get(e)!=null}get(e){return this.keyedMap.get(e)}first(){return this.sortedSet.minKey()}last(){return this.sortedSet.maxKey()}isEmpty(){return this.sortedSet.isEmpty()}indexOf(e){const n=this.keyedMap.get(e);return n?this.sortedSet.indexOf(n):-1}get size(){return this.sortedSet.size}forEach(e){this.sortedSet.inorderTraversal((n,r)=>(e(n),!1))}add(e){const n=this.delete(e.key);return n.copy(n.keyedMap.insert(e.key,e),n.sortedSet.insert(e,null))}delete(e){const n=this.get(e);return n?this.copy(this.keyedMap.remove(e),this.sortedSet.remove(n)):this}isEqual(e){if(!(e instanceof cs)||this.size!==e.size)return!1;const n=this.sortedSet.getIterator(),r=e.sortedSet.getIterator();for(;n.hasNext();){const i=n.getNext().key,s=r.getNext().key;if(!i.isEqual(s))return!1}return!0}toString(){const e=[];return this.forEach(n=>{e.push(n.toString())}),e.length===0?"DocumentSet ()":`DocumentSet (
  `+e.join(`  
`)+`
)`}copy(e,n){const r=new cs;return r.comparator=this.comparator,r.keyedMap=e,r.sortedSet=n,r}}/**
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
 */class qy{constructor(){this.W_=new Pe(Q.comparator)}track(e){const n=e.doc.key,r=this.W_.get(n);r?e.type!==0&&r.type===3?this.W_=this.W_.insert(n,e):e.type===3&&r.type!==1?this.W_=this.W_.insert(n,{type:r.type,doc:e.doc}):e.type===2&&r.type===2?this.W_=this.W_.insert(n,{type:2,doc:e.doc}):e.type===2&&r.type===0?this.W_=this.W_.insert(n,{type:0,doc:e.doc}):e.type===1&&r.type===0?this.W_=this.W_.remove(n):e.type===1&&r.type===2?this.W_=this.W_.insert(n,{type:1,doc:r.doc}):e.type===0&&r.type===1?this.W_=this.W_.insert(n,{type:2,doc:e.doc}):Z():this.W_=this.W_.insert(n,e)}G_(){const e=[];return this.W_.inorderTraversal((n,r)=>{e.push(r)}),e}}class Is{constructor(e,n,r,i,s,o,l,u,d){this.query=e,this.docs=n,this.oldDocs=r,this.docChanges=i,this.mutatedKeys=s,this.fromCache=o,this.syncStateChanged=l,this.excludesMetadataChanges=u,this.hasCachedResults=d}static fromInitialDocuments(e,n,r,i,s){const o=[];return n.forEach(l=>{o.push({type:0,doc:l})}),new Is(e,n,cs.emptySet(n),o,r,i,!0,!1,s)}get hasPendingWrites(){return!this.mutatedKeys.isEmpty()}isEqual(e){if(!(this.fromCache===e.fromCache&&this.hasCachedResults===e.hasCachedResults&&this.syncStateChanged===e.syncStateChanged&&this.mutatedKeys.isEqual(e.mutatedKeys)&&Ju(this.query,e.query)&&this.docs.isEqual(e.docs)&&this.oldDocs.isEqual(e.oldDocs)))return!1;const n=this.docChanges,r=e.docChanges;if(n.length!==r.length)return!1;for(let i=0;i<n.length;i++)if(n[i].type!==r[i].type||!n[i].doc.isEqual(r[i].doc))return!1;return!0}}/**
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
 */class KC{constructor(){this.z_=void 0,this.j_=[]}H_(){return this.j_.some(e=>e.J_())}}class GC{constructor(){this.queries=Ky(),this.onlineState="Unknown",this.Y_=new Set}terminate(){(function(n,r){const i=ne(n),s=i.queries;i.queries=Ky(),s.forEach((o,l)=>{for(const u of l.j_)u.onError(r)})})(this,new H(L.ABORTED,"Firestore shutting down"))}}function Ky(){return new Ns(t=>Qw(t),Ju)}async function C1(t,e){const n=ne(t);let r=3;const i=e.query;let s=n.queries.get(i);s?!s.H_()&&e.J_()&&(r=2):(s=new KC,r=e.J_()?0:1);try{switch(r){case 0:s.z_=await n.onListen(i,!0);break;case 1:s.z_=await n.onListen(i,!1);break;case 2:await n.onFirstRemoteStoreListen(i)}}catch(o){const l=Tp(o,`Initialization of query '${Oi(e.query)}' failed`);return void e.onError(l)}n.queries.set(i,s),s.j_.push(e),e.Z_(n.onlineState),s.z_&&e.X_(s.z_)&&Sp(n)}async function R1(t,e){const n=ne(t),r=e.query;let i=3;const s=n.queries.get(r);if(s){const o=s.j_.indexOf(e);o>=0&&(s.j_.splice(o,1),s.j_.length===0?i=e.J_()?0:1:!s.H_()&&e.J_()&&(i=2))}switch(i){case 0:return n.queries.delete(r),n.onUnlisten(r,!0);case 1:return n.queries.delete(r),n.onUnlisten(r,!1);case 2:return n.onLastRemoteStoreUnlisten(r);default:return}}function QC(t,e){const n=ne(t);let r=!1;for(const i of e){const s=i.query,o=n.queries.get(s);if(o){for(const l of o.j_)l.X_(i)&&(r=!0);o.z_=i}}r&&Sp(n)}function YC(t,e,n){const r=ne(t),i=r.queries.get(e);if(i)for(const s of i.j_)s.onError(n);r.queries.delete(e)}function Sp(t){t.Y_.forEach(e=>{e.next()})}var Ph,Gy;(Gy=Ph||(Ph={})).ea="default",Gy.Cache="cache";class P1{constructor(e,n,r){this.query=e,this.ta=n,this.na=!1,this.ra=null,this.onlineState="Unknown",this.options=r||{}}X_(e){if(!this.options.includeMetadataChanges){const r=[];for(const i of e.docChanges)i.type!==3&&r.push(i);e=new Is(e.query,e.docs,e.oldDocs,r,e.mutatedKeys,e.fromCache,e.syncStateChanged,!0,e.hasCachedResults)}let n=!1;return this.na?this.ia(e)&&(this.ta.next(e),n=!0):this.sa(e,this.onlineState)&&(this.oa(e),n=!0),this.ra=e,n}onError(e){this.ta.error(e)}Z_(e){this.onlineState=e;let n=!1;return this.ra&&!this.na&&this.sa(this.ra,e)&&(this.oa(this.ra),n=!0),n}sa(e,n){if(!e.fromCache||!this.J_())return!0;const r=n!=="Offline";return(!this.options._a||!r)&&(!e.docs.isEmpty()||e.hasCachedResults||n==="Offline")}ia(e){if(e.docChanges.length>0)return!0;const n=this.ra&&this.ra.hasPendingWrites!==e.hasPendingWrites;return!(!e.syncStateChanged&&!n)&&this.options.includeMetadataChanges===!0}oa(e){e=Is.fromInitialDocuments(e.query,e.docs,e.mutatedKeys,e.fromCache,e.hasCachedResults),this.na=!0,this.ta.next(e)}J_(){return this.options.source!==Ph.Cache}}/**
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
 */class N1{constructor(e){this.key=e}}class D1{constructor(e){this.key=e}}class XC{constructor(e,n){this.query=e,this.Ta=n,this.Ea=null,this.hasCachedResults=!1,this.current=!1,this.da=ae(),this.mutatedKeys=ae(),this.Aa=Yw(e),this.Ra=new cs(this.Aa)}get Va(){return this.Ta}ma(e,n){const r=n?n.fa:new qy,i=n?n.Ra:this.Ra;let s=n?n.mutatedKeys:this.mutatedKeys,o=i,l=!1;const u=this.query.limitType==="F"&&i.size===this.query.limit?i.last():null,d=this.query.limitType==="L"&&i.size===this.query.limit?i.first():null;if(e.inorderTraversal((p,m)=>{const v=i.get(p),T=Zu(this.query,m)?m:null,b=!!v&&this.mutatedKeys.has(v.key),C=!!T&&(T.hasLocalMutations||this.mutatedKeys.has(T.key)&&T.hasCommittedMutations);let N=!1;v&&T?v.data.isEqual(T.data)?b!==C&&(r.track({type:3,doc:T}),N=!0):this.ga(v,T)||(r.track({type:2,doc:T}),N=!0,(u&&this.Aa(T,u)>0||d&&this.Aa(T,d)<0)&&(l=!0)):!v&&T?(r.track({type:0,doc:T}),N=!0):v&&!T&&(r.track({type:1,doc:v}),N=!0,(u||d)&&(l=!0)),N&&(T?(o=o.add(T),s=C?s.add(p):s.delete(p)):(o=o.delete(p),s=s.delete(p)))}),this.query.limit!==null)for(;o.size>this.query.limit;){const p=this.query.limitType==="F"?o.last():o.first();o=o.delete(p.key),s=s.delete(p.key),r.track({type:1,doc:p})}return{Ra:o,fa:r,ns:l,mutatedKeys:s}}ga(e,n){return e.hasLocalMutations&&n.hasCommittedMutations&&!n.hasLocalMutations}applyChanges(e,n,r,i){const s=this.Ra;this.Ra=e.Ra,this.mutatedKeys=e.mutatedKeys;const o=e.fa.G_();o.sort((p,m)=>function(T,b){const C=N=>{switch(N){case 0:return 1;case 2:case 3:return 2;case 1:return 0;default:return Z()}};return C(T)-C(b)}(p.type,m.type)||this.Aa(p.doc,m.doc)),this.pa(r),i=i!=null&&i;const l=n&&!i?this.ya():[],u=this.da.size===0&&this.current&&!i?1:0,d=u!==this.Ea;return this.Ea=u,o.length!==0||d?{snapshot:new Is(this.query,e.Ra,s,o,e.mutatedKeys,u===0,d,!1,!!r&&r.resumeToken.approximateByteSize()>0),wa:l}:{wa:l}}Z_(e){return this.current&&e==="Offline"?(this.current=!1,this.applyChanges({Ra:this.Ra,fa:new qy,mutatedKeys:this.mutatedKeys,ns:!1},!1)):{wa:[]}}Sa(e){return!this.Ta.has(e)&&!!this.Ra.has(e)&&!this.Ra.get(e).hasLocalMutations}pa(e){e&&(e.addedDocuments.forEach(n=>this.Ta=this.Ta.add(n)),e.modifiedDocuments.forEach(n=>{}),e.removedDocuments.forEach(n=>this.Ta=this.Ta.delete(n)),this.current=e.current)}ya(){if(!this.current)return[];const e=this.da;this.da=ae(),this.Ra.forEach(r=>{this.Sa(r.key)&&(this.da=this.da.add(r.key))});const n=[];return e.forEach(r=>{this.da.has(r)||n.push(new D1(r))}),this.da.forEach(r=>{e.has(r)||n.push(new N1(r))}),n}ba(e){this.Ta=e.Ts,this.da=ae();const n=this.ma(e.documents);return this.applyChanges(n,!0)}Da(){return Is.fromInitialDocuments(this.query,this.Ra,this.mutatedKeys,this.Ea===0,this.hasCachedResults)}}class JC{constructor(e,n,r){this.query=e,this.targetId=n,this.view=r}}class ZC{constructor(e){this.key=e,this.va=!1}}class eR{constructor(e,n,r,i,s,o){this.localStore=e,this.remoteStore=n,this.eventManager=r,this.sharedClientState=i,this.currentUser=s,this.maxConcurrentLimboResolutions=o,this.Ca={},this.Fa=new Ns(l=>Qw(l),Ju),this.Ma=new Map,this.xa=new Set,this.Oa=new Pe(Q.comparator),this.Na=new Map,this.La=new gp,this.Ba={},this.ka=new Map,this.qa=Es.kn(),this.onlineState="Unknown",this.Qa=void 0}get isPrimaryClient(){return this.Qa===!0}}async function tR(t,e,n=!0){const r=F1(t);let i;const s=r.Fa.get(e);return s?(r.sharedClientState.addLocalQueryTarget(s.targetId),i=s.view.Da()):i=await j1(r,e,n,!0),i}async function nR(t,e){const n=F1(t);await j1(n,e,!0,!1)}async function j1(t,e,n,r){const i=await TC(t.localStore,Tn(e)),s=i.targetId,o=t.sharedClientState.addLocalQueryTarget(s,n);let l;return r&&(l=await rR(t,e,s,o==="current",i.resumeToken)),t.isPrimaryClient&&n&&I1(t.remoteStore,i),l}async function rR(t,e,n,r,i){t.Ka=(m,v,T)=>async function(C,N,x,I){let k=N.view.ma(x);k.ns&&(k=await By(C.localStore,N.query,!1).then(({documents:w})=>N.view.ma(w,k)));const D=I&&I.targetChanges.get(N.targetId),V=I&&I.targetMismatches.get(N.targetId)!=null,O=N.view.applyChanges(k,C.isPrimaryClient,D,V);return Yy(C,N.targetId,O.wa),O.snapshot}(t,m,v,T);const s=await By(t.localStore,e,!0),o=new XC(e,s.Ts),l=o.ma(s.documents),u=Sa.createSynthesizedTargetChangeForCurrentChange(n,r&&t.onlineState!=="Offline",i),d=o.applyChanges(l,t.isPrimaryClient,u);Yy(t,n,d.wa);const p=new JC(e,n,o);return t.Fa.set(e,p),t.Ma.has(n)?t.Ma.get(n).push(e):t.Ma.set(n,[e]),d.snapshot}async function iR(t,e,n){const r=ne(t),i=r.Fa.get(e),s=r.Ma.get(i.targetId);if(s.length>1)return r.Ma.set(i.targetId,s.filter(o=>!Ju(o,e))),void r.Fa.delete(e);r.isPrimaryClient?(r.sharedClientState.removeLocalQueryTarget(i.targetId),r.sharedClientState.isActiveQueryTarget(i.targetId)||await Rh(r.localStore,i.targetId,!1).then(()=>{r.sharedClientState.clearQueryState(i.targetId),n&&_p(r.remoteStore,i.targetId),Nh(r,i.targetId)}).catch(Ea)):(Nh(r,i.targetId),await Rh(r.localStore,i.targetId,!0))}async function sR(t,e){const n=ne(t),r=n.Fa.get(e),i=n.Ma.get(r.targetId);n.isPrimaryClient&&i.length===1&&(n.sharedClientState.removeLocalQueryTarget(r.targetId),_p(n.remoteStore,r.targetId))}async function oR(t,e,n){const r=fR(t);try{const i=await function(o,l){const u=ne(o),d=qe.now(),p=l.reduce((T,b)=>T.add(b.key),ae());let m,v;return u.persistence.runTransaction("Locally write mutations","readwrite",T=>{let b=Gn(),C=ae();return u.cs.getEntries(T,p).next(N=>{b=N,b.forEach((x,I)=>{I.isValidDocument()||(C=C.add(x))})}).next(()=>u.localDocuments.getOverlayedDocuments(T,b)).next(N=>{m=N;const x=[];for(const I of l){const k=bb(I,m.get(I.key).overlayedDocument);k!=null&&x.push(new Ur(I.key,k,Uw(k.value.mapValue),Nt.exists(!0)))}return u.mutationQueue.addMutationBatch(T,d,x,l)}).next(N=>{v=N;const x=N.applyToLocalDocumentSet(m,C);return u.documentOverlayCache.saveOverlays(T,N.batchId,x)})}).then(()=>({batchId:v.batchId,changes:Jw(m)}))}(r.localStore,e);r.sharedClientState.addPendingMutation(i.batchId),function(o,l,u){let d=o.Ba[o.currentUser.toKey()];d||(d=new Pe(pe)),d=d.insert(l,u),o.Ba[o.currentUser.toKey()]=d}(r,i.batchId,n),await Aa(r,i.changes),await oc(r.remoteStore)}catch(i){const s=Tp(i,"Failed to persist write");n.reject(s)}}async function M1(t,e){const n=ne(t);try{const r=await xC(n.localStore,e);e.targetChanges.forEach((i,s)=>{const o=n.Na.get(s);o&&(ge(i.addedDocuments.size+i.modifiedDocuments.size+i.removedDocuments.size<=1),i.addedDocuments.size>0?o.va=!0:i.modifiedDocuments.size>0?ge(o.va):i.removedDocuments.size>0&&(ge(o.va),o.va=!1))}),await Aa(n,r,e)}catch(r){await Ea(r)}}function Qy(t,e,n){const r=ne(t);if(r.isPrimaryClient&&n===0||!r.isPrimaryClient&&n===1){const i=[];r.Fa.forEach((s,o)=>{const l=o.view.Z_(e);l.snapshot&&i.push(l.snapshot)}),function(o,l){const u=ne(o);u.onlineState=l;let d=!1;u.queries.forEach((p,m)=>{for(const v of m.j_)v.Z_(l)&&(d=!0)}),d&&Sp(u)}(r.eventManager,e),i.length&&r.Ca.d_(i),r.onlineState=e,r.isPrimaryClient&&r.sharedClientState.setOnlineState(e)}}async function aR(t,e,n){const r=ne(t);r.sharedClientState.updateQueryState(e,"rejected",n);const i=r.Na.get(e),s=i&&i.key;if(s){let o=new Pe(Q.comparator);o=o.insert(s,gt.newNoDocument(s,te.min()));const l=ae().add(s),u=new rc(te.min(),new Map,new Pe(pe),o,l);await M1(r,u),r.Oa=r.Oa.remove(s),r.Na.delete(e),kp(r)}else await Rh(r.localStore,e,!1).then(()=>Nh(r,e,n)).catch(Ea)}async function lR(t,e){const n=ne(t),r=e.batch.batchId;try{const i=await wC(n.localStore,e);V1(n,r,null),L1(n,r),n.sharedClientState.updateMutationState(r,"acknowledged"),await Aa(n,i)}catch(i){await Ea(i)}}async function uR(t,e,n){const r=ne(t);try{const i=await function(o,l){const u=ne(o);return u.persistence.runTransaction("Reject batch","readwrite-primary",d=>{let p;return u.mutationQueue.lookupMutationBatch(d,l).next(m=>(ge(m!==null),p=m.keys(),u.mutationQueue.removeMutationBatch(d,m))).next(()=>u.mutationQueue.performConsistencyCheck(d)).next(()=>u.documentOverlayCache.removeOverlaysForBatchId(d,p,l)).next(()=>u.localDocuments.recalculateAndSaveOverlaysForDocumentKeys(d,p)).next(()=>u.localDocuments.getDocuments(d,p))})}(r.localStore,e);V1(r,e,n),L1(r,e),r.sharedClientState.updateMutationState(e,"rejected",n),await Aa(r,i)}catch(i){await Ea(i)}}function L1(t,e){(t.ka.get(e)||[]).forEach(n=>{n.resolve()}),t.ka.delete(e)}function V1(t,e,n){const r=ne(t);let i=r.Ba[r.currentUser.toKey()];if(i){const s=i.get(e);s&&(n?s.reject(n):s.resolve(),i=i.remove(e)),r.Ba[r.currentUser.toKey()]=i}}function Nh(t,e,n=null){t.sharedClientState.removeLocalQueryTarget(e);for(const r of t.Ma.get(e))t.Fa.delete(r),n&&t.Ca.$a(r,n);t.Ma.delete(e),t.isPrimaryClient&&t.La.gr(e).forEach(r=>{t.La.containsKey(r)||O1(t,r)})}function O1(t,e){t.xa.delete(e.path.canonicalString());const n=t.Oa.get(e);n!==null&&(_p(t.remoteStore,n),t.Oa=t.Oa.remove(e),t.Na.delete(n),kp(t))}function Yy(t,e,n){for(const r of n)r instanceof N1?(t.La.addReference(r.key,e),cR(t,r)):r instanceof D1?(G("SyncEngine","Document no longer in limbo: "+r.key),t.La.removeReference(r.key,e),t.La.containsKey(r.key)||O1(t,r.key)):Z()}function cR(t,e){const n=e.key,r=n.path.canonicalString();t.Oa.get(n)||t.xa.has(r)||(G("SyncEngine","New document in limbo: "+n),t.xa.add(r),kp(t))}function kp(t){for(;t.xa.size>0&&t.Oa.size<t.maxConcurrentLimboResolutions;){const e=t.xa.values().next().value;t.xa.delete(e);const n=new Q(Ee.fromString(e)),r=t.qa.next();t.Na.set(r,new ZC(n)),t.Oa=t.Oa.insert(n,r),I1(t.remoteStore,new yr(Tn(Xu(n.path)),r,"TargetPurposeLimboResolution",op.oe))}}async function Aa(t,e,n){const r=ne(t),i=[],s=[],o=[];r.Fa.isEmpty()||(r.Fa.forEach((l,u)=>{o.push(r.Ka(u,e,n).then(d=>{var p;if((d||n)&&r.isPrimaryClient){const m=d?!d.fromCache:(p=n==null?void 0:n.targetChanges.get(u.targetId))===null||p===void 0?void 0:p.current;r.sharedClientState.updateQueryState(u.targetId,m?"current":"not-current")}if(d){i.push(d);const m=vp.Wi(u.targetId,d);s.push(m)}}))}),await Promise.all(o),r.Ca.d_(i),await async function(u,d){const p=ne(u);try{await p.persistence.runTransaction("notifyLocalViewChanges","readwrite",m=>z.forEach(d,v=>z.forEach(v.$i,T=>p.persistence.referenceDelegate.addReference(m,v.targetId,T)).next(()=>z.forEach(v.Ui,T=>p.persistence.referenceDelegate.removeReference(m,v.targetId,T)))))}catch(m){if(!Ia(m))throw m;G("LocalStore","Failed to update sequence numbers: "+m)}for(const m of d){const v=m.targetId;if(!m.fromCache){const T=p.os.get(v),b=T.snapshotVersion,C=T.withLastLimboFreeSnapshotVersion(b);p.os=p.os.insert(v,C)}}}(r.localStore,s))}async function dR(t,e){const n=ne(t);if(!n.currentUser.isEqual(e)){G("SyncEngine","User change. New user:",e.toKey());const r=await _1(n.localStore,e);n.currentUser=e,function(s,o){s.ka.forEach(l=>{l.forEach(u=>{u.reject(new H(L.CANCELLED,o))})}),s.ka.clear()}(n,"'waitForPendingWrites' promise is rejected due to a user change."),n.sharedClientState.handleUserChange(e,r.removedBatchIds,r.addedBatchIds),await Aa(n,r.hs)}}function hR(t,e){const n=ne(t),r=n.Na.get(e);if(r&&r.va)return ae().add(r.key);{let i=ae();const s=n.Ma.get(e);if(!s)return i;for(const o of s){const l=n.Fa.get(o);i=i.unionWith(l.view.Va)}return i}}function F1(t){const e=ne(t);return e.remoteStore.remoteSyncer.applyRemoteEvent=M1.bind(null,e),e.remoteStore.remoteSyncer.getRemoteKeysForTarget=hR.bind(null,e),e.remoteStore.remoteSyncer.rejectListen=aR.bind(null,e),e.Ca.d_=QC.bind(null,e.eventManager),e.Ca.$a=YC.bind(null,e.eventManager),e}function fR(t){const e=ne(t);return e.remoteStore.remoteSyncer.applySuccessfulWrite=lR.bind(null,e),e.remoteStore.remoteSyncer.rejectFailedWrite=uR.bind(null,e),e}class Eu{constructor(){this.kind="memory",this.synchronizeTabs=!1}async initialize(e){this.serializer=ic(e.databaseInfo.databaseId),this.sharedClientState=this.Wa(e),this.persistence=this.Ga(e),await this.persistence.start(),this.localStore=this.za(e),this.gcScheduler=this.ja(e,this.localStore),this.indexBackfillerScheduler=this.Ha(e,this.localStore)}ja(e,n){return null}Ha(e,n){return null}za(e){return _C(this.persistence,new yC,e.initialUser,this.serializer)}Ga(e){return new pC(yp.Zr,this.serializer)}Wa(e){return new kC}async terminate(){var e,n;(e=this.gcScheduler)===null||e===void 0||e.stop(),(n=this.indexBackfillerScheduler)===null||n===void 0||n.stop(),this.sharedClientState.shutdown(),await this.persistence.shutdown()}}Eu.provider={build:()=>new Eu};class Dh{async initialize(e,n){this.localStore||(this.localStore=e.localStore,this.sharedClientState=e.sharedClientState,this.datastore=this.createDatastore(n),this.remoteStore=this.createRemoteStore(n),this.eventManager=this.createEventManager(n),this.syncEngine=this.createSyncEngine(n,!e.synchronizeTabs),this.sharedClientState.onlineStateHandler=r=>Qy(this.syncEngine,r,1),this.remoteStore.remoteSyncer.handleCredentialChange=dR.bind(null,this.syncEngine),await qC(this.remoteStore,this.syncEngine.isPrimaryClient))}createEventManager(e){return function(){return new GC}()}createDatastore(e){const n=ic(e.databaseInfo.databaseId),r=function(s){return new RC(s)}(e.databaseInfo);return function(s,o,l,u){return new DC(s,o,l,u)}(e.authCredentials,e.appCheckCredentials,r,n)}createRemoteStore(e){return function(r,i,s,o,l){return new MC(r,i,s,o,l)}(this.localStore,this.datastore,e.asyncQueue,n=>Qy(this.syncEngine,n,0),function(){return Wy.D()?new Wy:new AC}())}createSyncEngine(e,n){return function(i,s,o,l,u,d,p){const m=new eR(i,s,o,l,u,d);return p&&(m.Qa=!0),m}(this.localStore,this.remoteStore,this.eventManager,this.sharedClientState,e.initialUser,e.maxConcurrentLimboResolutions,n)}async terminate(){var e,n;await async function(i){const s=ne(i);G("RemoteStore","RemoteStore shutting down."),s.L_.add(5),await ka(s),s.k_.shutdown(),s.q_.set("Unknown")}(this.remoteStore),(e=this.datastore)===null||e===void 0||e.terminate(),(n=this.eventManager)===null||n===void 0||n.terminate()}}Dh.provider={build:()=>new Dh};/**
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
 *//**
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
 */class z1{constructor(e){this.observer=e,this.muted=!1}next(e){this.muted||this.observer.next&&this.Ya(this.observer.next,e)}error(e){this.muted||(this.observer.error?this.Ya(this.observer.error,e):Kn("Uncaught Error in snapshot listener:",e.toString()))}Za(){this.muted=!0}Ya(e,n){setTimeout(()=>{this.muted||e(n)},0)}}/**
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
 */class pR{constructor(e,n,r,i,s){this.authCredentials=e,this.appCheckCredentials=n,this.asyncQueue=r,this.databaseInfo=i,this.user=pt.UNAUTHENTICATED,this.clientId=Ow.newId(),this.authCredentialListener=()=>Promise.resolve(),this.appCheckCredentialListener=()=>Promise.resolve(),this._uninitializedComponentsProvider=s,this.authCredentials.start(r,async o=>{G("FirestoreClient","Received user=",o.uid),await this.authCredentialListener(o),this.user=o}),this.appCheckCredentials.start(r,o=>(G("FirestoreClient","Received new app check token=",o),this.appCheckCredentialListener(o,this.user)))}get configuration(){return{asyncQueue:this.asyncQueue,databaseInfo:this.databaseInfo,clientId:this.clientId,authCredentials:this.authCredentials,appCheckCredentials:this.appCheckCredentials,initialUser:this.user,maxConcurrentLimboResolutions:100}}setCredentialChangeListener(e){this.authCredentialListener=e}setAppCheckTokenChangeListener(e){this.appCheckCredentialListener=e}terminate(){this.asyncQueue.enterRestrictedMode();const e=new br;return this.asyncQueue.enqueueAndForgetEvenWhileRestricted(async()=>{try{this._onlineComponents&&await this._onlineComponents.terminate(),this._offlineComponents&&await this._offlineComponents.terminate(),this.authCredentials.shutdown(),this.appCheckCredentials.shutdown(),e.resolve()}catch(n){const r=Tp(n,"Failed to shutdown persistence");e.reject(r)}}),e.promise}}async function hd(t,e){t.asyncQueue.verifyOperationInProgress(),G("FirestoreClient","Initializing OfflineComponentProvider");const n=t.configuration;await e.initialize(n);let r=n.initialUser;t.setCredentialChangeListener(async i=>{r.isEqual(i)||(await _1(e.localStore,i),r=i)}),e.persistence.setDatabaseDeletedListener(()=>t.terminate()),t._offlineComponents=e}async function Xy(t,e){t.asyncQueue.verifyOperationInProgress();const n=await mR(t);G("FirestoreClient","Initializing OnlineComponentProvider"),await e.initialize(n,t.configuration),t.setCredentialChangeListener(r=>Hy(e.remoteStore,r)),t.setAppCheckTokenChangeListener((r,i)=>Hy(e.remoteStore,i)),t._onlineComponents=e}async function mR(t){if(!t._offlineComponents)if(t._uninitializedComponentsProvider){G("FirestoreClient","Using user provided OfflineComponentProvider");try{await hd(t,t._uninitializedComponentsProvider._offline)}catch(e){const n=e;if(!function(i){return i.name==="FirebaseError"?i.code===L.FAILED_PRECONDITION||i.code===L.UNIMPLEMENTED:!(typeof DOMException<"u"&&i instanceof DOMException)||i.code===22||i.code===20||i.code===11}(n))throw n;vs("Error using user provided cache. Falling back to memory cache: "+n),await hd(t,new Eu)}}else G("FirestoreClient","Using default OfflineComponentProvider"),await hd(t,new Eu);return t._offlineComponents}async function U1(t){return t._onlineComponents||(t._uninitializedComponentsProvider?(G("FirestoreClient","Using user provided OnlineComponentProvider"),await Xy(t,t._uninitializedComponentsProvider._online)):(G("FirestoreClient","Using default OnlineComponentProvider"),await Xy(t,new Dh))),t._onlineComponents}function gR(t){return U1(t).then(e=>e.syncEngine)}async function jh(t){const e=await U1(t),n=e.eventManager;return n.onListen=tR.bind(null,e.syncEngine),n.onUnlisten=iR.bind(null,e.syncEngine),n.onFirstRemoteStoreListen=nR.bind(null,e.syncEngine),n.onLastRemoteStoreUnlisten=sR.bind(null,e.syncEngine),n}function yR(t,e,n={}){const r=new br;return t.asyncQueue.enqueueAndForget(async()=>function(s,o,l,u,d){const p=new z1({next:v=>{p.Za(),o.enqueueAndForget(()=>R1(s,m));const T=v.docs.has(l);!T&&v.fromCache?d.reject(new H(L.UNAVAILABLE,"Failed to get document because the client is offline.")):T&&v.fromCache&&u&&u.source==="server"?d.reject(new H(L.UNAVAILABLE,'Failed to get document from server. (However, this document does exist in the local cache. Run again without setting source to "server" to retrieve the cached document.)')):d.resolve(v)},error:v=>d.reject(v)}),m=new P1(Xu(l.path),p,{includeMetadataChanges:!0,_a:!0});return C1(s,m)}(await jh(t),t.asyncQueue,e,n,r)),r.promise}/**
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
 */function B1(t){const e={};return t.timeoutSeconds!==void 0&&(e.timeoutSeconds=t.timeoutSeconds),e}/**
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
 */const Jy=new Map;/**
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
 */function $1(t,e,n){if(!n)throw new H(L.INVALID_ARGUMENT,`Function ${t}() cannot be called with an empty ${e}.`)}function vR(t,e,n,r){if(e===!0&&r===!0)throw new H(L.INVALID_ARGUMENT,`${t} and ${n} cannot be used together.`)}function Zy(t){if(!Q.isDocumentKey(t))throw new H(L.INVALID_ARGUMENT,`Invalid document reference. Document references must have an even number of segments, but ${t} has ${t.length}.`)}function ev(t){if(Q.isDocumentKey(t))throw new H(L.INVALID_ARGUMENT,`Invalid collection reference. Collection references must have an odd number of segments, but ${t} has ${t.length}.`)}function ac(t){if(t===void 0)return"undefined";if(t===null)return"null";if(typeof t=="string")return t.length>20&&(t=`${t.substring(0,20)}...`),JSON.stringify(t);if(typeof t=="number"||typeof t=="boolean")return""+t;if(typeof t=="object"){if(t instanceof Array)return"an array";{const e=function(r){return r.constructor?r.constructor.name:null}(t);return e?`a custom ${e} object`:"an object"}}return typeof t=="function"?"a function":Z()}function on(t,e){if("_delegate"in t&&(t=t._delegate),!(t instanceof e)){if(e.name===t.constructor.name)throw new H(L.INVALID_ARGUMENT,"Type does not match the expected instance. Did you pass a reference from a different Firestore SDK?");{const n=ac(t);throw new H(L.INVALID_ARGUMENT,`Expected type '${e.name}', but it was: ${n}`)}}return t}/**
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
 */class tv{constructor(e){var n,r;if(e.host===void 0){if(e.ssl!==void 0)throw new H(L.INVALID_ARGUMENT,"Can't provide ssl option if host option is not set");this.host="firestore.googleapis.com",this.ssl=!0}else this.host=e.host,this.ssl=(n=e.ssl)===null||n===void 0||n;if(this.credentials=e.credentials,this.ignoreUndefinedProperties=!!e.ignoreUndefinedProperties,this.localCache=e.localCache,e.cacheSizeBytes===void 0)this.cacheSizeBytes=41943040;else{if(e.cacheSizeBytes!==-1&&e.cacheSizeBytes<1048576)throw new H(L.INVALID_ARGUMENT,"cacheSizeBytes must be at least 1048576");this.cacheSizeBytes=e.cacheSizeBytes}vR("experimentalForceLongPolling",e.experimentalForceLongPolling,"experimentalAutoDetectLongPolling",e.experimentalAutoDetectLongPolling),this.experimentalForceLongPolling=!!e.experimentalForceLongPolling,this.experimentalForceLongPolling?this.experimentalAutoDetectLongPolling=!1:e.experimentalAutoDetectLongPolling===void 0?this.experimentalAutoDetectLongPolling=!0:this.experimentalAutoDetectLongPolling=!!e.experimentalAutoDetectLongPolling,this.experimentalLongPollingOptions=B1((r=e.experimentalLongPollingOptions)!==null&&r!==void 0?r:{}),function(s){if(s.timeoutSeconds!==void 0){if(isNaN(s.timeoutSeconds))throw new H(L.INVALID_ARGUMENT,`invalid long polling timeout: ${s.timeoutSeconds} (must not be NaN)`);if(s.timeoutSeconds<5)throw new H(L.INVALID_ARGUMENT,`invalid long polling timeout: ${s.timeoutSeconds} (minimum allowed value is 5)`);if(s.timeoutSeconds>30)throw new H(L.INVALID_ARGUMENT,`invalid long polling timeout: ${s.timeoutSeconds} (maximum allowed value is 30)`)}}(this.experimentalLongPollingOptions),this.useFetchStreams=!!e.useFetchStreams}isEqual(e){return this.host===e.host&&this.ssl===e.ssl&&this.credentials===e.credentials&&this.cacheSizeBytes===e.cacheSizeBytes&&this.experimentalForceLongPolling===e.experimentalForceLongPolling&&this.experimentalAutoDetectLongPolling===e.experimentalAutoDetectLongPolling&&function(r,i){return r.timeoutSeconds===i.timeoutSeconds}(this.experimentalLongPollingOptions,e.experimentalLongPollingOptions)&&this.ignoreUndefinedProperties===e.ignoreUndefinedProperties&&this.useFetchStreams===e.useFetchStreams}}class lc{constructor(e,n,r,i){this._authCredentials=e,this._appCheckCredentials=n,this._databaseId=r,this._app=i,this.type="firestore-lite",this._persistenceKey="(lite)",this._settings=new tv({}),this._settingsFrozen=!1,this._terminateTask="notTerminated"}get app(){if(!this._app)throw new H(L.FAILED_PRECONDITION,"Firestore was not initialized using the Firebase SDK. 'app' is not available");return this._app}get _initialized(){return this._settingsFrozen}get _terminated(){return this._terminateTask!=="notTerminated"}_setSettings(e){if(this._settingsFrozen)throw new H(L.FAILED_PRECONDITION,"Firestore has already been started and its settings can no longer be changed. You can only modify settings before calling any other methods on a Firestore object.");this._settings=new tv(e),e.credentials!==void 0&&(this._authCredentials=function(r){if(!r)return new OA;switch(r.type){case"firstParty":return new BA(r.sessionIndex||"0",r.iamToken||null,r.authTokenFactory||null);case"provider":return r.client;default:throw new H(L.INVALID_ARGUMENT,"makeAuthCredentialsProvider failed due to invalid credential type")}}(e.credentials))}_getSettings(){return this._settings}_freezeSettings(){return this._settingsFrozen=!0,this._settings}_delete(){return this._terminateTask==="notTerminated"&&(this._terminateTask=this._terminate()),this._terminateTask}async _restart(){this._terminateTask==="notTerminated"?await this._terminate():this._terminateTask="notTerminated"}toJSON(){return{app:this._app,databaseId:this._databaseId,settings:this._settings}}_terminate(){return function(n){const r=Jy.get(n);r&&(G("ComponentProvider","Removing Datastore"),Jy.delete(n),r.terminate())}(this),Promise.resolve()}}function _R(t,e,n,r={}){var i;const s=(t=on(t,lc))._getSettings(),o=`${e}:${n}`;if(s.host!=="firestore.googleapis.com"&&s.host!==o&&vs("Host has been set in both settings() and connectFirestoreEmulator(), emulator host will be used."),t._setSettings(Object.assign(Object.assign({},s),{host:o,ssl:!1})),r.mockUserToken){let l,u;if(typeof r.mockUserToken=="string")l=r.mockUserToken,u=pt.MOCK_USER;else{l=XT(r.mockUserToken,(i=t._app)===null||i===void 0?void 0:i.options.projectId);const d=r.mockUserToken.sub||r.mockUserToken.user_id;if(!d)throw new H(L.INVALID_ARGUMENT,"mockUserToken must contain 'sub' or 'user_id' field!");u=new pt(d)}t._authCredentials=new FA(new Vw(l,u))}}/**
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
 */class Br{constructor(e,n,r){this.converter=n,this._query=r,this.type="query",this.firestore=e}withConverter(e){return new Br(this.firestore,e,this._query)}}class Et{constructor(e,n,r){this.converter=n,this._key=r,this.type="document",this.firestore=e}get _path(){return this._key.path}get id(){return this._key.path.lastSegment()}get path(){return this._key.path.canonicalString()}get parent(){return new Cr(this.firestore,this.converter,this._key.path.popLast())}withConverter(e){return new Et(this.firestore,e,this._key)}}class Cr extends Br{constructor(e,n,r){super(e,n,Xu(r)),this._path=r,this.type="collection"}get id(){return this._query.path.lastSegment()}get path(){return this._query.path.canonicalString()}get parent(){const e=this._path.popLast();return e.isEmpty()?null:new Et(this.firestore,null,new Q(e))}withConverter(e){return new Cr(this.firestore,e,this._path)}}function W1(t,e,...n){if(t=Re(t),$1("collection","path",e),t instanceof lc){const r=Ee.fromString(e,...n);return ev(r),new Cr(t,null,r)}{if(!(t instanceof Et||t instanceof Cr))throw new H(L.INVALID_ARGUMENT,"Expected first argument to collection() to be a CollectionReference, a DocumentReference or FirebaseFirestore");const r=t._path.child(Ee.fromString(e,...n));return ev(r),new Cr(t.firestore,null,r)}}function dn(t,e,...n){if(t=Re(t),arguments.length===1&&(e=Ow.newId()),$1("doc","path",e),t instanceof lc){const r=Ee.fromString(e,...n);return Zy(r),new Et(t,null,new Q(r))}{if(!(t instanceof Et||t instanceof Cr))throw new H(L.INVALID_ARGUMENT,"Expected first argument to collection() to be a CollectionReference, a DocumentReference or FirebaseFirestore");const r=t._path.child(Ee.fromString(e,...n));return Zy(r),new Et(t.firestore,t instanceof Cr?t.converter:null,new Q(r))}}/**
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
 */class nv{constructor(e=Promise.resolve()){this.Pu=[],this.Iu=!1,this.Tu=[],this.Eu=null,this.du=!1,this.Au=!1,this.Ru=[],this.t_=new x1(this,"async_queue_retry"),this.Vu=()=>{const r=dd();r&&G("AsyncQueue","Visibility state changed to "+r.visibilityState),this.t_.jo()},this.mu=e;const n=dd();n&&typeof n.addEventListener=="function"&&n.addEventListener("visibilitychange",this.Vu)}get isShuttingDown(){return this.Iu}enqueueAndForget(e){this.enqueue(e)}enqueueAndForgetEvenWhileRestricted(e){this.fu(),this.gu(e)}enterRestrictedMode(e){if(!this.Iu){this.Iu=!0,this.Au=e||!1;const n=dd();n&&typeof n.removeEventListener=="function"&&n.removeEventListener("visibilitychange",this.Vu)}}enqueue(e){if(this.fu(),this.Iu)return new Promise(()=>{});const n=new br;return this.gu(()=>this.Iu&&this.Au?Promise.resolve():(e().then(n.resolve,n.reject),n.promise)).then(()=>n.promise)}enqueueRetryable(e){this.enqueueAndForget(()=>(this.Pu.push(e),this.pu()))}async pu(){if(this.Pu.length!==0){try{await this.Pu[0](),this.Pu.shift(),this.t_.reset()}catch(e){if(!Ia(e))throw e;G("AsyncQueue","Operation failed with retryable error: "+e)}this.Pu.length>0&&this.t_.Go(()=>this.pu())}}gu(e){const n=this.mu.then(()=>(this.du=!0,e().catch(r=>{this.Eu=r,this.du=!1;const i=function(o){let l=o.message||"";return o.stack&&(l=o.stack.includes(o.message)?o.stack:o.message+`
`+o.stack),l}(r);throw Kn("INTERNAL UNHANDLED ERROR: ",i),r}).then(r=>(this.du=!1,r))));return this.mu=n,n}enqueueAfterDelay(e,n,r){this.fu(),this.Ru.indexOf(e)>-1&&(n=0);const i=Ip.createAndSchedule(this,e,n,r,s=>this.yu(s));return this.Tu.push(i),i}fu(){this.Eu&&Z()}verifyOperationInProgress(){}async wu(){let e;do e=this.mu,await e;while(e!==this.mu)}Su(e){for(const n of this.Tu)if(n.timerId===e)return!0;return!1}bu(e){return this.wu().then(()=>{this.Tu.sort((n,r)=>n.targetTimeMs-r.targetTimeMs);for(const n of this.Tu)if(n.skipDelay(),e!=="all"&&n.timerId===e)break;return this.wu()})}Du(e){this.Ru.push(e)}yu(e){const n=this.Tu.indexOf(e);this.Tu.splice(n,1)}}function rv(t){return function(n,r){if(typeof n!="object"||n===null)return!1;const i=n;for(const s of r)if(s in i&&typeof i[s]=="function")return!0;return!1}(t,["next","error","complete"])}class Lr extends lc{constructor(e,n,r,i){super(e,n,r,i),this.type="firestore",this._queue=new nv,this._persistenceKey=(i==null?void 0:i.name)||"[DEFAULT]"}async _terminate(){if(this._firestoreClient){const e=this._firestoreClient.terminate();this._queue=new nv(e),this._firestoreClient=void 0,await e}}}function wR(t,e){const n=typeof t=="object"?t:Qf(),r=typeof t=="string"?t:"(default)",i=Ii(n,"firestore").getImmediate({identifier:r});if(!i._initialized){const s=QT("firestore");s&&_R(i,...s)}return i}function uc(t){if(t._terminated)throw new H(L.FAILED_PRECONDITION,"The client has already been terminated.");return t._firestoreClient||xR(t),t._firestoreClient}function xR(t){var e,n,r;const i=t._freezeSettings(),s=function(l,u,d,p){return new tb(l,u,d,p.host,p.ssl,p.experimentalForceLongPolling,p.experimentalAutoDetectLongPolling,B1(p.experimentalLongPollingOptions),p.useFetchStreams)}(t._databaseId,((e=t._app)===null||e===void 0?void 0:e.options.appId)||"",t._persistenceKey,i);t._componentsProvider||!((n=i.localCache)===null||n===void 0)&&n._offlineComponentProvider&&(!((r=i.localCache)===null||r===void 0)&&r._onlineComponentProvider)&&(t._componentsProvider={_offline:i.localCache._offlineComponentProvider,_online:i.localCache._onlineComponentProvider}),t._firestoreClient=new pR(t._authCredentials,t._appCheckCredentials,t._queue,s,t._componentsProvider&&function(l){const u=l==null?void 0:l._online.build();return{_offline:l==null?void 0:l._offline.build(u),_online:u}}(t._componentsProvider))}/**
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
 */class Ts{constructor(e){this._byteString=e}static fromBase64String(e){try{return new Ts(lt.fromBase64String(e))}catch(n){throw new H(L.INVALID_ARGUMENT,"Failed to construct data from Base64 string: "+n)}}static fromUint8Array(e){return new Ts(lt.fromUint8Array(e))}toBase64(){return this._byteString.toBase64()}toUint8Array(){return this._byteString.toUint8Array()}toString(){return"Bytes(base64: "+this.toBase64()+")"}isEqual(e){return this._byteString.isEqual(e._byteString)}}/**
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
 */class ba{constructor(...e){for(let n=0;n<e.length;++n)if(e[n].length===0)throw new H(L.INVALID_ARGUMENT,"Invalid field name at argument $(i + 1). Field names must not be empty.");this._internalPath=new it(e)}isEqual(e){return this._internalPath.isEqual(e._internalPath)}}/**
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
 */class Ca{constructor(e){this._methodName=e}}/**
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
 */class Ap{constructor(e,n){if(!isFinite(e)||e<-90||e>90)throw new H(L.INVALID_ARGUMENT,"Latitude must be a number between -90 and 90, but was: "+e);if(!isFinite(n)||n<-180||n>180)throw new H(L.INVALID_ARGUMENT,"Longitude must be a number between -180 and 180, but was: "+n);this._lat=e,this._long=n}get latitude(){return this._lat}get longitude(){return this._long}isEqual(e){return this._lat===e._lat&&this._long===e._long}toJSON(){return{latitude:this._lat,longitude:this._long}}_compareTo(e){return pe(this._lat,e._lat)||pe(this._long,e._long)}}/**
 * @license
 * Copyright 2024 Google LLC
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
 */class bp{constructor(e){this._values=(e||[]).map(n=>n)}toArray(){return this._values.map(e=>e)}isEqual(e){return function(r,i){if(r.length!==i.length)return!1;for(let s=0;s<r.length;++s)if(r[s]!==i[s])return!1;return!0}(this._values,e._values)}}/**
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
 */const ER=/^__.*__$/;class IR{constructor(e,n,r){this.data=e,this.fieldMask=n,this.fieldTransforms=r}toMutation(e,n){return this.fieldMask!==null?new Ur(e,this.data,this.fieldMask,n,this.fieldTransforms):new Ta(e,this.data,n,this.fieldTransforms)}}class H1{constructor(e,n,r){this.data=e,this.fieldMask=n,this.fieldTransforms=r}toMutation(e,n){return new Ur(e,this.data,this.fieldMask,n,this.fieldTransforms)}}function q1(t){switch(t){case 0:case 2:case 1:return!0;case 3:case 4:return!1;default:throw Z()}}class Cp{constructor(e,n,r,i,s,o){this.settings=e,this.databaseId=n,this.serializer=r,this.ignoreUndefinedProperties=i,s===void 0&&this.vu(),this.fieldTransforms=s||[],this.fieldMask=o||[]}get path(){return this.settings.path}get Cu(){return this.settings.Cu}Fu(e){return new Cp(Object.assign(Object.assign({},this.settings),e),this.databaseId,this.serializer,this.ignoreUndefinedProperties,this.fieldTransforms,this.fieldMask)}Mu(e){var n;const r=(n=this.path)===null||n===void 0?void 0:n.child(e),i=this.Fu({path:r,xu:!1});return i.Ou(e),i}Nu(e){var n;const r=(n=this.path)===null||n===void 0?void 0:n.child(e),i=this.Fu({path:r,xu:!1});return i.vu(),i}Lu(e){return this.Fu({path:void 0,xu:!0})}Bu(e){return Iu(e,this.settings.methodName,this.settings.ku||!1,this.path,this.settings.qu)}contains(e){return this.fieldMask.find(n=>e.isPrefixOf(n))!==void 0||this.fieldTransforms.find(n=>e.isPrefixOf(n.field))!==void 0}vu(){if(this.path)for(let e=0;e<this.path.length;e++)this.Ou(this.path.get(e))}Ou(e){if(e.length===0)throw this.Bu("Document fields must not be empty");if(q1(this.Cu)&&ER.test(e))throw this.Bu('Document fields cannot begin and end with "__"')}}class TR{constructor(e,n,r){this.databaseId=e,this.ignoreUndefinedProperties=n,this.serializer=r||ic(e)}Qu(e,n,r,i=!1){return new Cp({Cu:e,methodName:n,qu:r,path:it.emptyPath(),xu:!1,ku:i},this.databaseId,this.serializer,this.ignoreUndefinedProperties)}}function cc(t){const e=t._freezeSettings(),n=ic(t._databaseId);return new TR(t._databaseId,!!e.ignoreUndefinedProperties,n)}function K1(t,e,n,r,i,s={}){const o=t.Qu(s.merge||s.mergeFields?2:0,e,n,i);Np("Data must be an object, but it was:",o,r);const l=Y1(r,o);let u,d;if(s.merge)u=new Vt(o.fieldMask),d=o.fieldTransforms;else if(s.mergeFields){const p=[];for(const m of s.mergeFields){const v=Mh(e,m,n);if(!o.contains(v))throw new H(L.INVALID_ARGUMENT,`Field '${v}' is specified in your field mask but missing from your input data.`);J1(p,v)||p.push(v)}u=new Vt(p),d=o.fieldTransforms.filter(m=>u.covers(m.field))}else u=null,d=o.fieldTransforms;return new IR(new At(l),u,d)}class dc extends Ca{_toFieldTransform(e){if(e.Cu!==2)throw e.Cu===1?e.Bu(`${this._methodName}() can only appear at the top level of your update data`):e.Bu(`${this._methodName}() cannot be used with set() unless you pass {merge:true}`);return e.fieldMask.push(e.path),null}isEqual(e){return e instanceof dc}}class Rp extends Ca{_toFieldTransform(e){return new o1(e.path,new aa)}isEqual(e){return e instanceof Rp}}class Pp extends Ca{constructor(e,n){super(e),this.$u=n}_toFieldTransform(e){const n=new ca(e.serializer,t1(e.serializer,this.$u));return new o1(e.path,n)}isEqual(e){return e instanceof Pp&&this.$u===e.$u}}function G1(t,e,n,r){const i=t.Qu(1,e,n);Np("Data must be an object, but it was:",i,r);const s=[],o=At.empty();Ti(r,(u,d)=>{const p=Dp(e,u,n);d=Re(d);const m=i.Nu(p);if(d instanceof dc)s.push(p);else{const v=Ra(d,m);v!=null&&(s.push(p),o.set(p,v))}});const l=new Vt(s);return new H1(o,l,i.fieldTransforms)}function Q1(t,e,n,r,i,s){const o=t.Qu(1,e,n),l=[Mh(e,r,n)],u=[i];if(s.length%2!=0)throw new H(L.INVALID_ARGUMENT,`Function ${e}() needs to be called with an even number of arguments that alternate between field names and values.`);for(let v=0;v<s.length;v+=2)l.push(Mh(e,s[v])),u.push(s[v+1]);const d=[],p=At.empty();for(let v=l.length-1;v>=0;--v)if(!J1(d,l[v])){const T=l[v];let b=u[v];b=Re(b);const C=o.Nu(T);if(b instanceof dc)d.push(T);else{const N=Ra(b,C);N!=null&&(d.push(T),p.set(T,N))}}const m=new Vt(d);return new H1(p,m,o.fieldTransforms)}function SR(t,e,n,r=!1){return Ra(n,t.Qu(r?4:3,e))}function Ra(t,e){if(X1(t=Re(t)))return Np("Unsupported field value:",e,t),Y1(t,e);if(t instanceof Ca)return function(r,i){if(!q1(i.Cu))throw i.Bu(`${r._methodName}() can only be used with update() and set()`);if(!i.path)throw i.Bu(`${r._methodName}() is not currently supported inside arrays`);const s=r._toFieldTransform(i);s&&i.fieldTransforms.push(s)}(t,e),null;if(t===void 0&&e.ignoreUndefinedProperties)return null;if(e.path&&e.fieldMask.push(e.path),t instanceof Array){if(e.settings.xu&&e.Cu!==4)throw e.Bu("Nested arrays are not supported");return function(r,i){const s=[];let o=0;for(const l of r){let u=Ra(l,i.Lu(o));u==null&&(u={nullValue:"NULL_VALUE"}),s.push(u),o++}return{arrayValue:{values:s}}}(t,e)}return function(r,i){if((r=Re(r))===null)return{nullValue:"NULL_VALUE"};if(typeof r=="number")return t1(i.serializer,r);if(typeof r=="boolean")return{booleanValue:r};if(typeof r=="string")return{stringValue:r};if(r instanceof Date){const s=qe.fromDate(r);return{timestampValue:wu(i.serializer,s)}}if(r instanceof qe){const s=new qe(r.seconds,1e3*Math.floor(r.nanoseconds/1e3));return{timestampValue:wu(i.serializer,s)}}if(r instanceof Ap)return{geoPointValue:{latitude:r.latitude,longitude:r.longitude}};if(r instanceof Ts)return{bytesValue:h1(i.serializer,r._byteString)};if(r instanceof Et){const s=i.databaseId,o=r.firestore._databaseId;if(!o.isEqual(s))throw i.Bu(`Document reference is for database ${o.projectId}/${o.database} but should be for database ${s.projectId}/${s.database}`);return{referenceValue:mp(r.firestore._databaseId||i.databaseId,r._key.path)}}if(r instanceof bp)return function(o,l){return{mapValue:{fields:{__type__:{stringValue:"__vector__"},value:{arrayValue:{values:o.toArray().map(u=>{if(typeof u!="number")throw l.Bu("VectorValues must only contain numeric values.");return hp(l.serializer,u)})}}}}}}(r,i);throw i.Bu(`Unsupported field value: ${ac(r)}`)}(t,e)}function Y1(t,e){const n={};return Fw(t)?e.path&&e.path.length>0&&e.fieldMask.push(e.path):Ti(t,(r,i)=>{const s=Ra(i,e.Mu(r));s!=null&&(n[r]=s)}),{mapValue:{fields:n}}}function X1(t){return!(typeof t!="object"||t===null||t instanceof Array||t instanceof Date||t instanceof qe||t instanceof Ap||t instanceof Ts||t instanceof Et||t instanceof Ca||t instanceof bp)}function Np(t,e,n){if(!X1(n)||!function(i){return typeof i=="object"&&i!==null&&(Object.getPrototypeOf(i)===Object.prototype||Object.getPrototypeOf(i)===null)}(n)){const r=ac(n);throw r==="an object"?e.Bu(t+" a custom object"):e.Bu(t+" "+r)}}function Mh(t,e,n){if((e=Re(e))instanceof ba)return e._internalPath;if(typeof e=="string")return Dp(t,e);throw Iu("Field path arguments must be of type string or ",t,!1,void 0,n)}const kR=new RegExp("[~\\*/\\[\\]]");function Dp(t,e,n){if(e.search(kR)>=0)throw Iu(`Invalid field path (${e}). Paths must not contain '~', '*', '/', '[', or ']'`,t,!1,void 0,n);try{return new ba(...e.split("."))._internalPath}catch{throw Iu(`Invalid field path (${e}). Paths must not be empty, begin with '.', end with '.', or contain '..'`,t,!1,void 0,n)}}function Iu(t,e,n,r,i){const s=r&&!r.isEmpty(),o=i!==void 0;let l=`Function ${e}() called with invalid data`;n&&(l+=" (via `toFirestore()`)"),l+=". ";let u="";return(s||o)&&(u+=" (found",s&&(u+=` in field ${r}`),o&&(u+=` in document ${i}`),u+=")"),new H(L.INVALID_ARGUMENT,l+t+u)}function J1(t,e){return t.some(n=>n.isEqual(e))}/**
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
 */class Z1{constructor(e,n,r,i,s){this._firestore=e,this._userDataWriter=n,this._key=r,this._document=i,this._converter=s}get id(){return this._key.path.lastSegment()}get ref(){return new Et(this._firestore,this._converter,this._key)}exists(){return this._document!==null}data(){if(this._document){if(this._converter){const e=new AR(this._firestore,this._userDataWriter,this._key,this._document,null);return this._converter.fromFirestore(e)}return this._userDataWriter.convertValue(this._document.data.value)}}get(e){if(this._document){const n=this._document.data.field(jp("DocumentSnapshot.get",e));if(n!==null)return this._userDataWriter.convertValue(n)}}}class AR extends Z1{data(){return super.data()}}function jp(t,e){return typeof e=="string"?Dp(t,e):e instanceof ba?e._internalPath:e._delegate._internalPath}/**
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
 */function bR(t){if(t.limitType==="L"&&t.explicitOrderBy.length===0)throw new H(L.UNIMPLEMENTED,"limitToLast() queries require specifying at least one orderBy() clause")}class Mp{}class Lp extends Mp{}function iv(t,e,...n){let r=[];e instanceof Mp&&r.push(e),r=r.concat(n),function(s){const o=s.filter(u=>u instanceof Op).length,l=s.filter(u=>u instanceof Vp).length;if(o>1||o>0&&l>0)throw new H(L.INVALID_ARGUMENT,"InvalidQuery. When using composite filters, you cannot use more than one filter at the top level. Consider nesting the multiple filters within an `and(...)` statement. For example: change `query(query, where(...), or(...))` to `query(query, and(where(...), or(...)))`.")}(r);for(const i of r)t=i._apply(t);return t}class Vp extends Lp{constructor(e,n,r){super(),this._field=e,this._op=n,this._value=r,this.type="where"}static _create(e,n,r){return new Vp(e,n,r)}_apply(e){const n=this._parse(e);return ex(e._query,n),new Br(e.firestore,e.converter,Sh(e._query,n))}_parse(e){const n=cc(e.firestore);return function(s,o,l,u,d,p,m){let v;if(d.isKeyField()){if(p==="array-contains"||p==="array-contains-any")throw new H(L.INVALID_ARGUMENT,`Invalid Query. You can't perform '${p}' queries on documentId().`);if(p==="in"||p==="not-in"){av(m,p);const T=[];for(const b of m)T.push(ov(u,s,b));v={arrayValue:{values:T}}}else v=ov(u,s,m)}else p!=="in"&&p!=="not-in"&&p!=="array-contains-any"||av(m,p),v=SR(l,o,m,p==="in"||p==="not-in");return $e.create(d,p,v)}(e._query,"where",n,e.firestore._databaseId,this._field,this._op,this._value)}}class Op extends Mp{constructor(e,n){super(),this.type=e,this._queryConstraints=n}static _create(e,n){return new Op(e,n)}_parse(e){const n=this._queryConstraints.map(r=>r._parse(e)).filter(r=>r.getFilters().length>0);return n.length===1?n[0]:cn.create(n,this._getOperator())}_apply(e){const n=this._parse(e);return n.getFilters().length===0?e:(function(i,s){let o=i;const l=s.getFlattenedFilters();for(const u of l)ex(o,u),o=Sh(o,u)}(e._query,n),new Br(e.firestore,e.converter,Sh(e._query,n)))}_getQueryConstraints(){return this._queryConstraints}_getOperator(){return this.type==="and"?"and":"or"}}class Fp extends Lp{constructor(e,n){super(),this._field=e,this._direction=n,this.type="orderBy"}static _create(e,n){return new Fp(e,n)}_apply(e){const n=function(i,s,o){if(i.startAt!==null)throw new H(L.INVALID_ARGUMENT,"Invalid query. You must not call startAt() or startAfter() before calling orderBy().");if(i.endAt!==null)throw new H(L.INVALID_ARGUMENT,"Invalid query. You must not call endAt() or endBefore() before calling orderBy().");return new oa(s,o)}(e._query,this._field,this._direction);return new Br(e.firestore,e.converter,function(i,s){const o=i.explicitOrderBy.concat([s]);return new Ps(i.path,i.collectionGroup,o,i.filters.slice(),i.limit,i.limitType,i.startAt,i.endAt)}(e._query,n))}}function CR(t,e="asc"){const n=e,r=jp("orderBy",t);return Fp._create(r,n)}class zp extends Lp{constructor(e,n,r){super(),this.type=e,this._limit=n,this._limitType=r}static _create(e,n,r){return new zp(e,n,r)}_apply(e){return new Br(e.firestore,e.converter,_u(e._query,this._limit,this._limitType))}}function sv(t){return zp._create("limit",t,"F")}function ov(t,e,n){if(typeof(n=Re(n))=="string"){if(n==="")throw new H(L.INVALID_ARGUMENT,"Invalid query. When querying with documentId(), you must provide a valid document ID, but it was an empty string.");if(!Gw(e)&&n.indexOf("/")!==-1)throw new H(L.INVALID_ARGUMENT,`Invalid query. When querying a collection by documentId(), you must provide a plain document ID, but '${n}' contains a '/' character.`);const r=e.path.child(Ee.fromString(n));if(!Q.isDocumentKey(r))throw new H(L.INVALID_ARGUMENT,`Invalid query. When querying a collection group by documentId(), the value provided must result in a valid document path, but '${r}' is not because it has an odd number of segments (${r.length}).`);return Sy(t,new Q(r))}if(n instanceof Et)return Sy(t,n._key);throw new H(L.INVALID_ARGUMENT,`Invalid query. When querying with documentId(), you must provide a valid string or a DocumentReference, but it was: ${ac(n)}.`)}function av(t,e){if(!Array.isArray(t)||t.length===0)throw new H(L.INVALID_ARGUMENT,`Invalid Query. A non-empty array is required for '${e.toString()}' filters.`)}function ex(t,e){const n=function(i,s){for(const o of i)for(const l of o.getFlattenedFilters())if(s.indexOf(l.op)>=0)return l.op;return null}(t.filters,function(i){switch(i){case"!=":return["!=","not-in"];case"array-contains-any":case"in":return["not-in"];case"not-in":return["array-contains-any","in","not-in","!="];default:return[]}}(e.op));if(n!==null)throw n===e.op?new H(L.INVALID_ARGUMENT,`Invalid query. You cannot use more than one '${e.op.toString()}' filter.`):new H(L.INVALID_ARGUMENT,`Invalid query. You cannot use '${e.op.toString()}' filters with '${n.toString()}' filters.`)}class RR{convertValue(e,n="none"){switch(yi(e)){case 0:return null;case 1:return e.booleanValue;case 2:return Oe(e.integerValue||e.doubleValue);case 3:return this.convertTimestamp(e.timestampValue);case 4:return this.convertServerTimestamp(e,n);case 5:return e.stringValue;case 6:return this.convertBytes(gi(e.bytesValue));case 7:return this.convertReference(e.referenceValue);case 8:return this.convertGeoPoint(e.geoPointValue);case 9:return this.convertArray(e.arrayValue,n);case 11:return this.convertObject(e.mapValue,n);case 10:return this.convertVectorValue(e.mapValue);default:throw Z()}}convertObject(e,n){return this.convertObjectMap(e.fields,n)}convertObjectMap(e,n="none"){const r={};return Ti(e,(i,s)=>{r[i]=this.convertValue(s,n)}),r}convertVectorValue(e){var n,r,i;const s=(i=(r=(n=e.fields)===null||n===void 0?void 0:n.value.arrayValue)===null||r===void 0?void 0:r.values)===null||i===void 0?void 0:i.map(o=>Oe(o.doubleValue));return new bp(s)}convertGeoPoint(e){return new Ap(Oe(e.latitude),Oe(e.longitude))}convertArray(e,n){return(e.values||[]).map(r=>this.convertValue(r,n))}convertServerTimestamp(e,n){switch(n){case"previous":const r=lp(e);return r==null?null:this.convertValue(r,n);case"estimate":return this.convertTimestamp(ra(e));default:return null}}convertTimestamp(e){const n=jr(e);return new qe(n.seconds,n.nanos)}convertDocumentKey(e,n){const r=Ee.fromString(e);ge(v1(r));const i=new ia(r.get(1),r.get(3)),s=new Q(r.popFirst(5));return i.isEqual(n)||Kn(`Document ${s} contains a document reference within a different database (${i.projectId}/${i.database}) which is not supported. It will be treated as a reference in the current database (${n.projectId}/${n.database}) instead.`),s}}/**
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
 */function tx(t,e,n){let r;return r=t?n&&(n.merge||n.mergeFields)?t.toFirestore(e,n):t.toFirestore(e):e,r}/**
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
 */class go{constructor(e,n){this.hasPendingWrites=e,this.fromCache=n}isEqual(e){return this.hasPendingWrites===e.hasPendingWrites&&this.fromCache===e.fromCache}}class nx extends Z1{constructor(e,n,r,i,s,o){super(e,n,r,i,o),this._firestore=e,this._firestoreImpl=e,this.metadata=s}exists(){return super.exists()}data(e={}){if(this._document){if(this._converter){const n=new zl(this._firestore,this._userDataWriter,this._key,this._document,this.metadata,null);return this._converter.fromFirestore(n,e)}return this._userDataWriter.convertValue(this._document.data.value,e.serverTimestamps)}}get(e,n={}){if(this._document){const r=this._document.data.field(jp("DocumentSnapshot.get",e));if(r!==null)return this._userDataWriter.convertValue(r,n.serverTimestamps)}}}class zl extends nx{data(e={}){return super.data(e)}}class PR{constructor(e,n,r,i){this._firestore=e,this._userDataWriter=n,this._snapshot=i,this.metadata=new go(i.hasPendingWrites,i.fromCache),this.query=r}get docs(){const e=[];return this.forEach(n=>e.push(n)),e}get size(){return this._snapshot.docs.size}get empty(){return this.size===0}forEach(e,n){this._snapshot.docs.forEach(r=>{e.call(n,new zl(this._firestore,this._userDataWriter,r.key,r,new go(this._snapshot.mutatedKeys.has(r.key),this._snapshot.fromCache),this.query.converter))})}docChanges(e={}){const n=!!e.includeMetadataChanges;if(n&&this._snapshot.excludesMetadataChanges)throw new H(L.INVALID_ARGUMENT,"To include metadata changes with your document changes, you must also pass { includeMetadataChanges:true } to onSnapshot().");return this._cachedChanges&&this._cachedChangesIncludeMetadataChanges===n||(this._cachedChanges=function(i,s){if(i._snapshot.oldDocs.isEmpty()){let o=0;return i._snapshot.docChanges.map(l=>{const u=new zl(i._firestore,i._userDataWriter,l.doc.key,l.doc,new go(i._snapshot.mutatedKeys.has(l.doc.key),i._snapshot.fromCache),i.query.converter);return l.doc,{type:"added",doc:u,oldIndex:-1,newIndex:o++}})}{let o=i._snapshot.oldDocs;return i._snapshot.docChanges.filter(l=>s||l.type!==3).map(l=>{const u=new zl(i._firestore,i._userDataWriter,l.doc.key,l.doc,new go(i._snapshot.mutatedKeys.has(l.doc.key),i._snapshot.fromCache),i.query.converter);let d=-1,p=-1;return l.type!==0&&(d=o.indexOf(l.doc.key),o=o.delete(l.doc.key)),l.type!==1&&(o=o.add(l.doc),p=o.indexOf(l.doc.key)),{type:NR(l.type),doc:u,oldIndex:d,newIndex:p}})}}(this,n),this._cachedChangesIncludeMetadataChanges=n),this._cachedChanges}}function NR(t){switch(t){case 0:return"added";case 2:case 3:return"modified";case 1:return"removed";default:return Z()}}/**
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
 */function DR(t){t=on(t,Et);const e=on(t.firestore,Lr);return yR(uc(e),t._key).then(n=>sx(e,t,n))}class rx extends RR{constructor(e){super(),this.firestore=e}convertBytes(e){return new Ts(e)}convertReference(e){const n=this.convertDocumentKey(e,this.firestore._databaseId);return new Et(this.firestore,null,n)}}function ix(t,e,n,...r){t=on(t,Et);const i=on(t.firestore,Lr),s=cc(i);let o;return o=typeof(e=Re(e))=="string"||e instanceof ba?Q1(s,"updateDoc",t._key,e,n,r):G1(s,"updateDoc",t._key,e),hc(i,[o.toMutation(t._key,Nt.exists(!0))])}function jR(t){return hc(on(t.firestore,Lr),[new nc(t._key,Nt.none())])}function MR(t,e){const n=on(t.firestore,Lr),r=dn(t),i=tx(t.converter,e);return hc(n,[K1(cc(t.firestore),"addDoc",r._key,i,t.converter!==null,{}).toMutation(r._key,Nt.exists(!1))]).then(()=>r)}function da(t,...e){var n,r,i;t=Re(t);let s={includeMetadataChanges:!1,source:"default"},o=0;typeof e[o]!="object"||rv(e[o])||(s=e[o],o++);const l={includeMetadataChanges:s.includeMetadataChanges,source:s.source};if(rv(e[o])){const m=e[o];e[o]=(n=m.next)===null||n===void 0?void 0:n.bind(m),e[o+1]=(r=m.error)===null||r===void 0?void 0:r.bind(m),e[o+2]=(i=m.complete)===null||i===void 0?void 0:i.bind(m)}let u,d,p;if(t instanceof Et)d=on(t.firestore,Lr),p=Xu(t._key.path),u={next:m=>{e[o]&&e[o](sx(d,t,m))},error:e[o+1],complete:e[o+2]};else{const m=on(t,Br);d=on(m.firestore,Lr),p=m._query;const v=new rx(d);u={next:T=>{e[o]&&e[o](new PR(d,v,m,T))},error:e[o+1],complete:e[o+2]},bR(t._query)}return function(v,T,b,C){const N=new z1(C),x=new P1(T,N,b);return v.asyncQueue.enqueueAndForget(async()=>C1(await jh(v),x)),()=>{N.Za(),v.asyncQueue.enqueueAndForget(async()=>R1(await jh(v),x))}}(uc(d),p,l,u)}function hc(t,e){return function(r,i){const s=new br;return r.asyncQueue.enqueueAndForget(async()=>oR(await gR(r),i,s)),s.promise}(uc(t),e)}function sx(t,e,n){const r=n.docs.get(e._key),i=new rx(t);return new nx(t,i,e._key,r,new go(n.hasPendingWrites,n.fromCache),e.converter)}/**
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
 */class LR{constructor(e,n){this._firestore=e,this._commitHandler=n,this._mutations=[],this._committed=!1,this._dataReader=cc(e)}set(e,n,r){this._verifyNotCommitted();const i=fd(e,this._firestore),s=tx(i.converter,n,r),o=K1(this._dataReader,"WriteBatch.set",i._key,s,i.converter!==null,r);return this._mutations.push(o.toMutation(i._key,Nt.none())),this}update(e,n,r,...i){this._verifyNotCommitted();const s=fd(e,this._firestore);let o;return o=typeof(n=Re(n))=="string"||n instanceof ba?Q1(this._dataReader,"WriteBatch.update",s._key,n,r,i):G1(this._dataReader,"WriteBatch.update",s._key,n),this._mutations.push(o.toMutation(s._key,Nt.exists(!0))),this}delete(e){this._verifyNotCommitted();const n=fd(e,this._firestore);return this._mutations=this._mutations.concat(new nc(n._key,Nt.none())),this}commit(){return this._verifyNotCommitted(),this._committed=!0,this._mutations.length>0?this._commitHandler(this._mutations):Promise.resolve()}_verifyNotCommitted(){if(this._committed)throw new H(L.FAILED_PRECONDITION,"A write batch can no longer be used after commit() has been called.")}}function fd(t,e){if((t=Re(t)).firestore!==e)throw new H(L.INVALID_ARGUMENT,"Provided document reference is from a different Firestore instance.");return t}function VR(){return new Rp("serverTimestamp")}function es(t){return new Pp("increment",t)}/**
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
 */function ox(t){return uc(t=on(t,Lr)),new LR(t,e=>hc(t,e))}(function(e,n=!0){(function(i){Rs=i})(bs),kn(new ln("firestore",(r,{instanceIdentifier:i,options:s})=>{const o=r.getProvider("app").getImmediate(),l=new Lr(new zA(r.getProvider("auth-internal")),new WA(r.getProvider("app-check-internal")),function(d,p){if(!Object.prototype.hasOwnProperty.apply(d.options,["projectId"]))throw new H(L.INVALID_ARGUMENT,'"projectId" not provided in firebase.initializeApp.');return new ia(d.options.projectId,p)}(o,i),o);return s=Object.assign({useFetchStreams:n},s),l._setSettings(s),l},"PUBLIC").setMultipleInstances(!0)),Kt(wy,"4.7.3",e),Kt(wy,"4.7.3","esm2017")})();const ax="@firebase/installations",Up="0.6.9";/**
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
 */const lx=1e4,ux=`w:${Up}`,cx="FIS_v2",OR="https://firebaseinstallations.googleapis.com/v1",FR=60*60*1e3,zR="installations",UR="Installations";/**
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
 */const BR={"missing-app-config-values":'Missing App configuration value: "{$valueName}"',"not-registered":"Firebase Installation is not registered.","installation-not-found":"Firebase Installation not found.","request-failed":'{$requestName} request failed with error "{$serverCode} {$serverStatus}: {$serverMessage}"',"app-offline":"Could not process request. Application offline.","delete-pending-registration":"Can't delete installation while there is a pending registration request."},vi=new Ei(zR,UR,BR);function dx(t){return t instanceof hn&&t.code.includes("request-failed")}/**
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
 */function hx({projectId:t}){return`${OR}/projects/${t}/installations`}function fx(t){return{token:t.token,requestStatus:2,expiresIn:WR(t.expiresIn),creationTime:Date.now()}}async function px(t,e){const r=(await e.json()).error;return vi.create("request-failed",{requestName:t,serverCode:r.code,serverMessage:r.message,serverStatus:r.status})}function mx({apiKey:t}){return new Headers({"Content-Type":"application/json",Accept:"application/json","x-goog-api-key":t})}function $R(t,{refreshToken:e}){const n=mx(t);return n.append("Authorization",HR(e)),n}async function gx(t){const e=await t();return e.status>=500&&e.status<600?t():e}function WR(t){return Number(t.replace("s","000"))}function HR(t){return`${cx} ${t}`}/**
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
 */async function qR({appConfig:t,heartbeatServiceProvider:e},{fid:n}){const r=hx(t),i=mx(t),s=e.getImmediate({optional:!0});if(s){const d=await s.getHeartbeatsHeader();d&&i.append("x-firebase-client",d)}const o={fid:n,authVersion:cx,appId:t.appId,sdkVersion:ux},l={method:"POST",headers:i,body:JSON.stringify(o)},u=await gx(()=>fetch(r,l));if(u.ok){const d=await u.json();return{fid:d.fid||n,registrationStatus:2,refreshToken:d.refreshToken,authToken:fx(d.authToken)}}else throw await px("Create Installation",u)}/**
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
 */function yx(t){return new Promise(e=>{setTimeout(e,t)})}/**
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
 */function KR(t){return btoa(String.fromCharCode(...t)).replace(/\+/g,"-").replace(/\//g,"_")}/**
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
 */const GR=/^[cdef][\w-]{21}$/,Lh="";function QR(){try{const t=new Uint8Array(17);(self.crypto||self.msCrypto).getRandomValues(t),t[0]=112+t[0]%16;const n=YR(t);return GR.test(n)?n:Lh}catch{return Lh}}function YR(t){return KR(t).substr(0,22)}/**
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
 */function fc(t){return`${t.appName}!${t.appId}`}/**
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
 */const vx=new Map;function _x(t,e){const n=fc(t);wx(n,e),XR(n,e)}function wx(t,e){const n=vx.get(t);if(n)for(const r of n)r(e)}function XR(t,e){const n=JR();n&&n.postMessage({key:t,fid:e}),ZR()}let si=null;function JR(){return!si&&"BroadcastChannel"in self&&(si=new BroadcastChannel("[Firebase] FID Change"),si.onmessage=t=>{wx(t.data.key,t.data.fid)}),si}function ZR(){vx.size===0&&si&&(si.close(),si=null)}/**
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
 */const eP="firebase-installations-database",tP=1,_i="firebase-installations-store";let pd=null;function Bp(){return pd||(pd=K0(eP,tP,{upgrade:(t,e)=>{switch(e){case 0:t.createObjectStore(_i)}}})),pd}async function Tu(t,e){const n=fc(t),i=(await Bp()).transaction(_i,"readwrite"),s=i.objectStore(_i),o=await s.get(n);return await s.put(e,n),await i.done,(!o||o.fid!==e.fid)&&_x(t,e.fid),e}async function xx(t){const e=fc(t),r=(await Bp()).transaction(_i,"readwrite");await r.objectStore(_i).delete(e),await r.done}async function pc(t,e){const n=fc(t),i=(await Bp()).transaction(_i,"readwrite"),s=i.objectStore(_i),o=await s.get(n),l=e(o);return l===void 0?await s.delete(n):await s.put(l,n),await i.done,l&&(!o||o.fid!==l.fid)&&_x(t,l.fid),l}/**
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
 */async function $p(t){let e;const n=await pc(t.appConfig,r=>{const i=nP(r),s=rP(t,i);return e=s.registrationPromise,s.installationEntry});return n.fid===Lh?{installationEntry:await e}:{installationEntry:n,registrationPromise:e}}function nP(t){const e=t||{fid:QR(),registrationStatus:0};return Ex(e)}function rP(t,e){if(e.registrationStatus===0){if(!navigator.onLine){const i=Promise.reject(vi.create("app-offline"));return{installationEntry:e,registrationPromise:i}}const n={fid:e.fid,registrationStatus:1,registrationTime:Date.now()},r=iP(t,n);return{installationEntry:n,registrationPromise:r}}else return e.registrationStatus===1?{installationEntry:e,registrationPromise:sP(t)}:{installationEntry:e}}async function iP(t,e){try{const n=await qR(t,e);return Tu(t.appConfig,n)}catch(n){throw dx(n)&&n.customData.serverCode===409?await xx(t.appConfig):await Tu(t.appConfig,{fid:e.fid,registrationStatus:0}),n}}async function sP(t){let e=await lv(t.appConfig);for(;e.registrationStatus===1;)await yx(100),e=await lv(t.appConfig);if(e.registrationStatus===0){const{installationEntry:n,registrationPromise:r}=await $p(t);return r||n}return e}function lv(t){return pc(t,e=>{if(!e)throw vi.create("installation-not-found");return Ex(e)})}function Ex(t){return oP(t)?{fid:t.fid,registrationStatus:0}:t}function oP(t){return t.registrationStatus===1&&t.registrationTime+lx<Date.now()}/**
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
 */async function aP({appConfig:t,heartbeatServiceProvider:e},n){const r=lP(t,n),i=$R(t,n),s=e.getImmediate({optional:!0});if(s){const d=await s.getHeartbeatsHeader();d&&i.append("x-firebase-client",d)}const o={installation:{sdkVersion:ux,appId:t.appId}},l={method:"POST",headers:i,body:JSON.stringify(o)},u=await gx(()=>fetch(r,l));if(u.ok){const d=await u.json();return fx(d)}else throw await px("Generate Auth Token",u)}function lP(t,{fid:e}){return`${hx(t)}/${e}/authTokens:generate`}/**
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
 */async function Wp(t,e=!1){let n;const r=await pc(t.appConfig,s=>{if(!Ix(s))throw vi.create("not-registered");const o=s.authToken;if(!e&&dP(o))return s;if(o.requestStatus===1)return n=uP(t,e),s;{if(!navigator.onLine)throw vi.create("app-offline");const l=fP(s);return n=cP(t,l),l}});return n?await n:r.authToken}async function uP(t,e){let n=await uv(t.appConfig);for(;n.authToken.requestStatus===1;)await yx(100),n=await uv(t.appConfig);const r=n.authToken;return r.requestStatus===0?Wp(t,e):r}function uv(t){return pc(t,e=>{if(!Ix(e))throw vi.create("not-registered");const n=e.authToken;return pP(n)?Object.assign(Object.assign({},e),{authToken:{requestStatus:0}}):e})}async function cP(t,e){try{const n=await aP(t,e),r=Object.assign(Object.assign({},e),{authToken:n});return await Tu(t.appConfig,r),n}catch(n){if(dx(n)&&(n.customData.serverCode===401||n.customData.serverCode===404))await xx(t.appConfig);else{const r=Object.assign(Object.assign({},e),{authToken:{requestStatus:0}});await Tu(t.appConfig,r)}throw n}}function Ix(t){return t!==void 0&&t.registrationStatus===2}function dP(t){return t.requestStatus===2&&!hP(t)}function hP(t){const e=Date.now();return e<t.creationTime||t.creationTime+t.expiresIn<e+FR}function fP(t){const e={requestStatus:1,requestTime:Date.now()};return Object.assign(Object.assign({},t),{authToken:e})}function pP(t){return t.requestStatus===1&&t.requestTime+lx<Date.now()}/**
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
 */async function mP(t){const e=t,{installationEntry:n,registrationPromise:r}=await $p(e);return r?r.catch(console.error):Wp(e).catch(console.error),n.fid}/**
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
 */async function gP(t,e=!1){const n=t;return await yP(n),(await Wp(n,e)).token}async function yP(t){const{registrationPromise:e}=await $p(t);e&&await e}/**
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
 */function vP(t){if(!t||!t.options)throw md("App Configuration");if(!t.name)throw md("App Name");const e=["projectId","apiKey","appId"];for(const n of e)if(!t.options[n])throw md(n);return{appName:t.name,projectId:t.options.projectId,apiKey:t.options.apiKey,appId:t.options.appId}}function md(t){return vi.create("missing-app-config-values",{valueName:t})}/**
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
 */const Tx="installations",_P="installations-internal",wP=t=>{const e=t.getProvider("app").getImmediate(),n=vP(e),r=Ii(e,"heartbeat");return{app:e,appConfig:n,heartbeatServiceProvider:r,_delete:()=>Promise.resolve()}},xP=t=>{const e=t.getProvider("app").getImmediate(),n=Ii(e,Tx).getImmediate();return{getId:()=>mP(n),getToken:i=>gP(n,i)}};function EP(){kn(new ln(Tx,wP,"PUBLIC")),kn(new ln(_P,xP,"PRIVATE"))}EP();Kt(ax,Up);Kt(ax,Up,"esm2017");/**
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
 */const Su="analytics",IP="firebase_id",TP="origin",SP=60*1e3,kP="https://firebase.googleapis.com/v1alpha/projects/-/apps/{app-id}/webConfig",Hp="https://www.googletagmanager.com/gtag/js";/**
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
 */const Dt=new Hu("@firebase/analytics");/**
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
 */const AP={"already-exists":"A Firebase Analytics instance with the appId {$id}  already exists. Only one Firebase Analytics instance can be created for each appId.","already-initialized":"initializeAnalytics() cannot be called again with different options than those it was initially called with. It can be called again with the same options to return the existing instance, or getAnalytics() can be used to get a reference to the already-initialized instance.","already-initialized-settings":"Firebase Analytics has already been initialized.settings() must be called before initializing any Analytics instanceor it will have no effect.","interop-component-reg-failed":"Firebase Analytics Interop Component failed to instantiate: {$reason}","invalid-analytics-context":"Firebase Analytics is not supported in this environment. Wrap initialization of analytics in analytics.isSupported() to prevent initialization in unsupported environments. Details: {$errorInfo}","indexeddb-unavailable":"IndexedDB unavailable or restricted in this environment. Wrap initialization of analytics in analytics.isSupported() to prevent initialization in unsupported environments. Details: {$errorInfo}","fetch-throttle":"The config fetch request timed out while in an exponential backoff state. Unix timestamp in milliseconds when fetch request throttling ends: {$throttleEndTimeMillis}.","config-fetch-failed":"Dynamic config fetch failed: [{$httpStatus}] {$responseMessage}","no-api-key":'The "apiKey" field is empty in the local Firebase config. Firebase Analytics requires this field tocontain a valid API key.',"no-app-id":'The "appId" field is empty in the local Firebase config. Firebase Analytics requires this field tocontain a valid app ID.',"no-client-id":'The "client_id" field is empty.',"invalid-gtag-resource":"Trusted Types detected an invalid gtag resource: {$gtagURL}."},Ft=new Ei("analytics","Analytics",AP);/**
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
 */function bP(t){if(!t.startsWith(Hp)){const e=Ft.create("invalid-gtag-resource",{gtagURL:t});return Dt.warn(e.message),""}return t}function Sx(t){return Promise.all(t.map(e=>e.catch(n=>n)))}function CP(t,e){let n;return window.trustedTypes&&(n=window.trustedTypes.createPolicy(t,e)),n}function RP(t,e){const n=CP("firebase-js-sdk-policy",{createScriptURL:bP}),r=document.createElement("script"),i=`${Hp}?l=${t}&id=${e}`;r.src=n?n==null?void 0:n.createScriptURL(i):i,r.async=!0,document.head.appendChild(r)}function PP(t){let e=[];return Array.isArray(window[t])?e=window[t]:window[t]=e,e}async function NP(t,e,n,r,i,s){const o=r[i];try{if(o)await e[o];else{const u=(await Sx(n)).find(d=>d.measurementId===i);u&&await e[u.appId]}}catch(l){Dt.error(l)}t("config",i,s)}async function DP(t,e,n,r,i){try{let s=[];if(i&&i.send_to){let o=i.send_to;Array.isArray(o)||(o=[o]);const l=await Sx(n);for(const u of o){const d=l.find(m=>m.measurementId===u),p=d&&e[d.appId];if(p)s.push(p);else{s=[];break}}}s.length===0&&(s=Object.values(e)),await Promise.all(s),t("event",r,i||{})}catch(s){Dt.error(s)}}function jP(t,e,n,r){async function i(s,...o){try{if(s==="event"){const[l,u]=o;await DP(t,e,n,l,u)}else if(s==="config"){const[l,u]=o;await NP(t,e,n,r,l,u)}else if(s==="consent"){const[l,u]=o;t("consent",l,u)}else if(s==="get"){const[l,u,d]=o;t("get",l,u,d)}else if(s==="set"){const[l]=o;t("set",l)}else t(s,...o)}catch(l){Dt.error(l)}}return i}function MP(t,e,n,r,i){let s=function(...o){window[r].push(arguments)};return window[i]&&typeof window[i]=="function"&&(s=window[i]),window[i]=jP(s,t,e,n),{gtagCore:s,wrappedGtag:window[i]}}function LP(t){const e=window.document.getElementsByTagName("script");for(const n of Object.values(e))if(n.src&&n.src.includes(Hp)&&n.src.includes(t))return n;return null}/**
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
 */const VP=30,OP=1e3;class FP{constructor(e={},n=OP){this.throttleMetadata=e,this.intervalMillis=n}getThrottleMetadata(e){return this.throttleMetadata[e]}setThrottleMetadata(e,n){this.throttleMetadata[e]=n}deleteThrottleMetadata(e){delete this.throttleMetadata[e]}}const kx=new FP;function zP(t){return new Headers({Accept:"application/json","x-goog-api-key":t})}async function UP(t){var e;const{appId:n,apiKey:r}=t,i={method:"GET",headers:zP(r)},s=kP.replace("{app-id}",n),o=await fetch(s,i);if(o.status!==200&&o.status!==304){let l="";try{const u=await o.json();!((e=u.error)===null||e===void 0)&&e.message&&(l=u.error.message)}catch{}throw Ft.create("config-fetch-failed",{httpStatus:o.status,responseMessage:l})}return o.json()}async function BP(t,e=kx,n){const{appId:r,apiKey:i,measurementId:s}=t.options;if(!r)throw Ft.create("no-app-id");if(!i){if(s)return{measurementId:s,appId:r};throw Ft.create("no-api-key")}const o=e.getThrottleMetadata(r)||{backoffCount:0,throttleEndTimeMillis:Date.now()},l=new HP;return setTimeout(async()=>{l.abort()},SP),Ax({appId:r,apiKey:i,measurementId:s},o,l,e)}async function Ax(t,{throttleEndTimeMillis:e,backoffCount:n},r,i=kx){var s;const{appId:o,measurementId:l}=t;try{await $P(r,e)}catch(u){if(l)return Dt.warn(`Timed out fetching this Firebase app's measurement ID from the server. Falling back to the measurement ID ${l} provided in the "measurementId" field in the local Firebase config. [${u==null?void 0:u.message}]`),{appId:o,measurementId:l};throw u}try{const u=await UP(t);return i.deleteThrottleMetadata(o),u}catch(u){const d=u;if(!WP(d)){if(i.deleteThrottleMetadata(o),l)return Dt.warn(`Failed to fetch this Firebase app's measurement ID from the server. Falling back to the measurement ID ${l} provided in the "measurementId" field in the local Firebase config. [${d==null?void 0:d.message}]`),{appId:o,measurementId:l};throw u}const p=Number((s=d==null?void 0:d.customData)===null||s===void 0?void 0:s.httpStatus)===503?Wg(n,i.intervalMillis,VP):Wg(n,i.intervalMillis),m={throttleEndTimeMillis:Date.now()+p,backoffCount:n+1};return i.setThrottleMetadata(o,m),Dt.debug(`Calling attemptFetch again in ${p} millis`),Ax(t,m,r,i)}}function $P(t,e){return new Promise((n,r)=>{const i=Math.max(e-Date.now(),0),s=setTimeout(n,i);t.addEventListener(()=>{clearTimeout(s),r(Ft.create("fetch-throttle",{throttleEndTimeMillis:e}))})})}function WP(t){if(!(t instanceof hn)||!t.customData)return!1;const e=Number(t.customData.httpStatus);return e===429||e===500||e===503||e===504}class HP{constructor(){this.listeners=[]}addEventListener(e){this.listeners.push(e)}abort(){this.listeners.forEach(e=>e())}}async function qP(t,e,n,r,i){if(i&&i.global){t("event",n,r);return}else{const s=await e,o=Object.assign(Object.assign({},r),{send_to:s});t("event",n,o)}}/**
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
 */async function KP(){if(qf())try{await Kf()}catch(t){return Dt.warn(Ft.create("indexeddb-unavailable",{errorInfo:t==null?void 0:t.toString()}).message),!1}else return Dt.warn(Ft.create("indexeddb-unavailable",{errorInfo:"IndexedDB is not available in this environment."}).message),!1;return!0}async function GP(t,e,n,r,i,s,o){var l;const u=BP(t);u.then(T=>{n[T.measurementId]=T.appId,t.options.measurementId&&T.measurementId!==t.options.measurementId&&Dt.warn(`The measurement ID in the local Firebase config (${t.options.measurementId}) does not match the measurement ID fetched from the server (${T.measurementId}). To ensure analytics events are always sent to the correct Analytics property, update the measurement ID field in the local config or remove it from the local config.`)}).catch(T=>Dt.error(T)),e.push(u);const d=KP().then(T=>{if(T)return r.getId()}),[p,m]=await Promise.all([u,d]);LP(s)||RP(s,p.measurementId),i("js",new Date);const v=(l=o==null?void 0:o.config)!==null&&l!==void 0?l:{};return v[TP]="firebase",v.update=!0,m!=null&&(v[IP]=m),i("config",p.measurementId,v),p.measurementId}/**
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
 */class QP{constructor(e){this.app=e}_delete(){return delete No[this.app.options.appId],Promise.resolve()}}let No={},cv=[];const dv={};let gd="dataLayer",YP="gtag",hv,bx,fv=!1;function XP(){const t=[];if(Hf()&&t.push("This is a browser extension environment."),W0()||t.push("Cookies are not available."),t.length>0){const e=t.map((r,i)=>`(${i+1}) ${r}`).join(" "),n=Ft.create("invalid-analytics-context",{errorInfo:e});Dt.warn(n.message)}}function JP(t,e,n){XP();const r=t.options.appId;if(!r)throw Ft.create("no-app-id");if(!t.options.apiKey)if(t.options.measurementId)Dt.warn(`The "apiKey" field is empty in the local Firebase config. This is needed to fetch the latest measurement ID for this Firebase app. Falling back to the measurement ID ${t.options.measurementId} provided in the "measurementId" field in the local Firebase config.`);else throw Ft.create("no-api-key");if(No[r]!=null)throw Ft.create("already-exists",{id:r});if(!fv){PP(gd);const{wrappedGtag:s,gtagCore:o}=MP(No,cv,dv,gd,YP);bx=s,hv=o,fv=!0}return No[r]=GP(t,cv,dv,e,hv,gd,n),new QP(t)}function ZP(t=Qf()){t=Re(t);const e=Ii(t,Su);return e.isInitialized()?e.getImmediate():eN(t)}function eN(t,e={}){const n=Ii(t,Su);if(n.isInitialized()){const i=n.getImmediate();if(Xo(e,n.getOptions()))return i;throw Ft.create("already-initialized")}return n.initialize({options:e})}async function tN(){if(Hf()||!W0()||!qf())return!1;try{return await Kf()}catch{return!1}}function nN(t,e,n,r){t=Re(t),qP(bx,No[t.app.options.appId],e,n,r).catch(i=>Dt.error(i))}const pv="@firebase/analytics",mv="0.10.8";function rN(){kn(new ln(Su,(e,{options:n})=>{const r=e.getProvider("app").getImmediate(),i=e.getProvider("installations-internal").getImmediate();return JP(r,i,n)},"PUBLIC")),kn(new ln("analytics-internal",t,"PRIVATE")),Kt(pv,mv),Kt(pv,mv,"esm2017");function t(e){try{const n=e.getProvider(Su).getImmediate();return{logEvent:(r,i,s)=>nN(n,r,i,s)}}catch(n){throw Ft.create("interop-component-reg-failed",{reason:n})}}}rN();const iN={apiKey:"AIzaSyAfL6z1wyRAmI07-cDb11cLf1s-6hCSIvM",authDomain:"myapp-59c7a.firebaseapp.com",databaseURL:"https://myapp-59c7a-default-rtdb.firebaseio.com",projectId:"myapp-59c7a",storageBucket:"myapp-59c7a.firebasestorage.app",messagingSenderId:"367383957201",appId:"1:367383957201:web:3d87ce87ffe814dcfffff0",measurementId:"G-06Z7472FD7"},sN="YWJkdWxsYS5yZW5nYXIzQGdtYWlsLmNvbQ==",oN=t=>{try{return atob(t)}catch{return""}},ku=oN(sN),aN="https://script.google.com/macros/s/AKfycbyZemTXs24vWzkQRmZY3VDLCFBPiHVHIqlNfWBQ-YrjvWAQxwykjfV6621v8Vy7PqFBzw/exec";function Cx(t){if(!t)return null;const e=t.match(/\/file\/d\/([a-zA-Z0-9_-]+)/)||t.match(/[?&]id=([a-zA-Z0-9_-]+)/)||t.match(/\/d\/([a-zA-Z0-9_-]+)/);return e?e[1]:null}async function lN(t,e=1200,n=.82){return new Promise((r,i)=>{if(!t.type.startsWith("image/")){const o=new FileReader;o.onload=()=>r(o.result),o.onerror=i,o.readAsDataURL(t);return}const s=new FileReader;s.onload=o=>{var u;const l=new Image;l.onload=()=>{var b;let d=l.width,p=l.height;(d>e||p>e)&&(d>p?(p=Math.round(p*e/d),d=e):(d=Math.round(d*e/p),p=e));const m=document.createElement("canvas");m.width=d,m.height=p;const v=m.getContext("2d");if(!v){r((b=o.target)==null?void 0:b.result);return}v.drawImage(l,0,0,d,p);const T=m.toDataURL("image/jpeg",n);r(T)},l.onerror=()=>{var d;return r((d=o.target)==null?void 0:d.result)},l.src=(u=o.target)==null?void 0:u.result},s.onerror=i,s.readAsDataURL(t)})}async function Vh(t,e){if(e&&e(15),t.type.startsWith("image/")){let n=null;const r=[[1280,.8],[1100,.72],[900,.65],[720,.55],[560,.5]];for(const[i,s]of r){try{n=await lN(t,i,s)}catch(o){console.debug("Compression notice:",o)}if(n&&n.length<=64e4)break}if(n&&n.startsWith("data:image/jpeg")&&n.length<=9e5)return e&&e(100),{url:n};throw e&&e(100),new Error("وێنەکەت زۆر گەورەیە یان جۆرەکەی پشتگیری ناکرێت، تکایە وێنەیەکی تر (JPG یان PNG) هەڵبژێرە")}try{const n=await new Promise((v,T)=>{const b=new FileReader;b.onload=()=>{const C=b.result;v(C.includes(",")?C.split(",")[1]:C)},b.onerror=()=>T(new Error("نەتوانرا فایلەکە بخوێندرێتەوە")),b.readAsDataURL(t)});e&&e(50);const r=t.name.replace(/[^\w.-]/g,"_"),i={file:n,base64:n,name:r,filename:r,type:t.type||"application/octet-stream",mimeType:t.type||"application/octet-stream"},s=new AbortController,o=setTimeout(()=>s.abort(),35e3);e&&e(70);const l=await fetch(aN,{method:"POST",headers:{"Content-Type":"text/plain;charset=utf-8"},body:JSON.stringify(i),signal:s.signal}).finally(()=>clearTimeout(o));e&&e(88);const u=await l.text();let d={};try{d=JSON.parse(u)}catch{u.startsWith("http")&&(d={url:u.trim()})}const p=d.fileId||d.id||d.file_id||"";let m=d.url||d.fileUrl||d.downloadUrl||d.viewUrl||"";if(!m&&p&&(m=`https://drive.google.com/uc?export=view&id=${p}`),m)return e&&e(100),{url:m,fileId:p||void 0}}catch(n){console.warn("Google Drive Apps Script upload warning:",n)}throw e&&e(100),new Error("نەتوانرا فایلەکە باربکرێت بۆ گووگڵ درایڤ. تکایە دووبارە هەوڵبدەرەوە.")}let Vi=null,ie=null,Te=null,uN=null,gv=null;try{Vi=Yg().length>0?Yg()[0]:G0(iN),ie=LA(Vi),Te=wR(Vi),typeof window<"u"&&Vi&&tN().then(t=>{t&&Vi&&(uN=ZP(Vi))}).catch(()=>{})}catch(t){gv=t instanceof Error?t.message:String(t),console.warn("Firebase initialization note:",gv)}const Rx={name:"Ayoubi",subtitle:"پلاتفۆرمی فەرمی ئەیوبی بۆ بازرگانی، دروستکردنی وێبسایت و ئەپ، دیزاینی وێنە و ڤیدیۆ، و سیستمە دەستکردەکان."},J={get:t=>{try{return typeof window<"u"&&window.localStorage?window.localStorage.getItem(t):null}catch{return null}},set:(t,e)=>{try{typeof window<"u"&&window.localStorage&&window.localStorage.setItem(t,e)}catch{}},remove:t=>{try{typeof window<"u"&&window.localStorage&&window.localStorage.removeItem(t)}catch{}},getSession:t=>{try{return typeof window<"u"&&window.sessionStorage?window.sessionStorage.getItem(t):null}catch{return null}},setSession:(t,e)=>{try{typeof window<"u"&&window.sessionStorage&&window.sessionStorage.setItem(t,e)}catch{}},removeSession:t=>{try{typeof window<"u"&&window.sessionStorage&&window.sessionStorage.removeItem(t)}catch{}}};function Px(t,e="ku"){if(!t)return{date:"",time:"",full:""};try{let n=null;if(typeof t=="object"&&t!==null?"toDate"in t&&typeof t.toDate=="function"?n=t.toDate():"seconds"in t&&typeof t.seconds=="number"&&(n=new Date(t.seconds*1e3)):typeof t=="number"?n=new Date(t):typeof t=="string"&&(n=new Date(t)),!n||isNaN(n.getTime()))return{date:"",time:"",full:""};const r=e==="en"?"en-US":e==="ar"?"ar-IQ":"ckb-IQ";let i="",s="";try{i=n.toLocaleDateString(r,{year:"numeric",month:"short",day:"numeric"})}catch{i=`${n.getFullYear()}/${n.getMonth()+1}/${n.getDate()}`}try{s=n.toLocaleTimeString(r,{hour:"2-digit",minute:"2-digit",hour12:!0})}catch{const o=n.getHours().toString().padStart(2,"0"),l=n.getMinutes().toString().padStart(2,"0");s=`${o}:${l}`}return{date:i,time:s,full:`${i} • ${s}`}}catch{return{date:"",time:"",full:""}}}async function cN(t){if(!Te||!t)return{isLiked:!1,delta:0};const e=`liked_${t}`,r=!(J.get(e)==="1"),i=r?1:-1;r?J.set(e,"1"):J.remove(e);try{ie&&!ie.currentUser&&(ie.authStateReady&&await ie.authStateReady(),ie.currentUser||await Ku(ie));const s=dn(Te,"posts",t);await ix(s,{likes:es(i)})}catch(s){console.debug("togglePostLike note:",s)}return{isLiked:r,delta:i}}async function dN(t){if(!Te||!t)return;const e=`viewed_${t}`;if(J.get(e)!=="1"){J.set(e,"1");try{ie&&!ie.currentUser&&(ie.authStateReady&&await ie.authStateReady(),ie.currentUser||await Ku(ie));const n=dn(Te,"posts",t);await ix(n,{views:es(1)})}catch(n){console.debug("recordPostView note:",n)}}}const yv="https://ayoubi.site";function Oh(t){if(!t)return yv;if(typeof window<"u"){const e=window.location.hostname;if(e==="ayoubi.site"||e.endsWith("ayoubi.site")){const n=window.location.port?`:${window.location.port}`:"";return`${window.location.protocol}//${e}${n}/?post=${encodeURIComponent(t)}`}}return`${yv}/?post=${encodeURIComponent(t)}`}async function hN(t){if(!Te||!t)return null;try{const e=await DR(dn(Te,"posts",t));if(e.exists())return{id:e.id,...e.data()}}catch(e){console.debug("getPostById note:",e)}return null}function fN(t){const e=J.get("ayoubi_site_settings");if(e)try{t(JSON.parse(e))}catch{}else t(Rx);return Te?da(dn(Te,"settings","site"),n=>{if(n.exists()){const r=n.data();J.set("ayoubi_site_settings",JSON.stringify(r)),t(r)}},()=>{}):()=>{}}async function pN(t){if(J.set("ayoubi_site_settings",JSON.stringify(t)),!!Te)try{const e=ox(Te);e.set(dn(Te,"settings","site"),t,{merge:!0}),await e.commit()}catch(e){console.debug("Save settings to firebase error:",e)}}async function mN(){if(!(!ie||!Te))try{const t=new Date().toLocaleDateString("en-CA"),e=!J.get("v"),n=J.get("d")!==t,r=!J.getSession("o");if(!e&&!n&&!r)return;ie.authStateReady&&await ie.authStateReady(),ie.currentUser||await Ku(ie);const i=ox(Te);i.set(dn(Te,"stats","total"),{unique:es(e?1:0),opens:es(r?1:0)},{merge:!0}),i.set(dn(Te,"stats","d"+t),{unique:es(n?1:0),opens:es(r?1:0)},{merge:!0}),await i.commit(),J.set("v","1"),J.set("d",t),J.setSession("o","1")}catch(t){console.debug("Visitor count skipped or restricted:",t)}}function gN(t){if(!Te)return t({total:{unique:0,opens:0},today:{unique:0,opens:0}}),()=>{};const e=new Date().toLocaleDateString("en-CA");let n={unique:0,opens:0},r={unique:0,opens:0};const i=da(dn(Te,"stats","total"),o=>{n=o.data()||{unique:0,opens:0},t({total:n,today:r})},()=>{}),s=da(dn(Te,"stats","d"+e),o=>{r=o.data()||{unique:0,opens:0},t({total:n,today:r})},()=>{});return()=>{i(),s()}}function yN(t){if(!Te)return t([]),()=>{};const e=W1(Te,"posts");let n=null;const r=o=>{const l=o.map(u=>({id:u.id,...u.data()}));l.sort((u,d)=>{const p=m=>{if(!m||!m.t)return 0;if(typeof m.t=="object"){if("toDate"in m.t&&typeof m.t.toDate=="function")return m.t.toDate().getTime();if("seconds"in m.t)return Number(m.t.seconds)*1e3}return typeof m.t=="number"?m.t:typeof m.t=="string"&&new Date(m.t).getTime()||0};return p(d)-p(u)}),t(l)},i=iv(e,CR("t","desc"),sv(50)),s=da(i,o=>{r(o.docs)},o=>{console.warn("Primary orderBy query note, switching to unordered listener:",o),n=da(iv(e,sv(50)),l=>{r(l.docs)},l=>{console.error("Posts query error:",l),t([])})});return()=>{s(),n&&n()}}async function Nx(t){if(!ie)throw new Error("سیستەمی فایربەیس دەستپێنەکراوە");await xk(ie,t)}async function vN(t,e,n="",r="general",i,s,o,l){if(!Te)throw new Error("Database not initialized");let u=o==null?void 0:o.trim(),d,p;if(l&&l.url)u=l.url,d=l.fileId,p=l.backupUrl;else if(i&&(t==="image"||t==="video")){const v=await Vh(i,s);u=v.url,d=v.fileId,p=v.backupUrl}const m={type:t,title:n.trim(),category:r||"general",text:e.trim(),likes:0,views:0,t:VR()};u&&(m.url=u),d&&(m.path=d),p&&(m.backupUrl=p),await MR(W1(Te,"posts"),m)}async function _N(t){if(!Te)throw new Error("سیستەمی داتابەیس دەستپێنەکراوە");if(ie&&(ie.authStateReady&&await ie.authStateReady(),!ie.currentUser))try{await Ku(ie)}catch(e){console.debug("Anon auth note during delete:",e)}await jR(dn(Te,"posts",t.id))}/**
 * @license lucide-react v0.468.0 - ISC
 *
 * This source code is licensed under the ISC license.
 * See the LICENSE file in the root directory of this source tree.
 */const wN=t=>t.replace(/([a-z0-9])([A-Z])/g,"$1-$2").toLowerCase(),Dx=(...t)=>t.filter((e,n,r)=>!!e&&e.trim()!==""&&r.indexOf(e)===n).join(" ").trim();/**
 * @license lucide-react v0.468.0 - ISC
 *
 * This source code is licensed under the ISC license.
 * See the LICENSE file in the root directory of this source tree.
 */var xN={xmlns:"http://www.w3.org/2000/svg",width:24,height:24,viewBox:"0 0 24 24",fill:"none",stroke:"currentColor",strokeWidth:2,strokeLinecap:"round",strokeLinejoin:"round"};/**
 * @license lucide-react v0.468.0 - ISC
 *
 * This source code is licensed under the ISC license.
 * See the LICENSE file in the root directory of this source tree.
 */const EN=M.forwardRef(({color:t="currentColor",size:e=24,strokeWidth:n=2,absoluteStrokeWidth:r,className:i="",children:s,iconNode:o,...l},u)=>M.createElement("svg",{ref:u,...xN,width:e,height:e,stroke:t,strokeWidth:r?Number(n)*24/Number(e):n,className:Dx("lucide",i),...l},[...o.map(([d,p])=>M.createElement(d,p)),...Array.isArray(s)?s:[s]]));/**
 * @license lucide-react v0.468.0 - ISC
 *
 * This source code is licensed under the ISC license.
 * See the LICENSE file in the root directory of this source tree.
 */const Y=(t,e)=>{const n=M.forwardRef(({className:r,...i},s)=>M.createElement(EN,{ref:s,iconNode:e,className:Dx(`lucide-${wN(t)}`,r),...i}));return n.displayName=`${t}`,n};/**
 * @license lucide-react v0.468.0 - ISC
 *
 * This source code is licensed under the ISC license.
 * See the LICENSE file in the root directory of this source tree.
 */const Fh=Y("ArrowRight",[["path",{d:"M5 12h14",key:"1ays0h"}],["path",{d:"m12 5 7 7-7 7",key:"xquz4c"}]]);/**
 * @license lucide-react v0.468.0 - ISC
 *
 * This source code is licensed under the ISC license.
 * See the LICENSE file in the root directory of this source tree.
 */const zh=Y("Calendar",[["path",{d:"M8 2v4",key:"1cmpym"}],["path",{d:"M16 2v4",key:"4m81vk"}],["rect",{width:"18",height:"18",x:"3",y:"4",rx:"2",key:"1hopcy"}],["path",{d:"M3 10h18",key:"8toen8"}]]);/**
 * @license lucide-react v0.468.0 - ISC
 *
 * This source code is licensed under the ISC license.
 * See the LICENSE file in the root directory of this source tree.
 */const Uh=Y("Check",[["path",{d:"M20 6 9 17l-5-5",key:"1gmf2c"}]]);/**
 * @license lucide-react v0.468.0 - ISC
 *
 * This source code is licensed under the ISC license.
 * See the LICENSE file in the root directory of this source tree.
 */const jx=Y("ChevronDown",[["path",{d:"m6 9 6 6 6-6",key:"qrunsl"}]]);/**
 * @license lucide-react v0.468.0 - ISC
 *
 * This source code is licensed under the ISC license.
 * See the LICENSE file in the root directory of this source tree.
 */const IN=Y("ChevronUp",[["path",{d:"m18 15-6-6-6 6",key:"153udz"}]]);/**
 * @license lucide-react v0.468.0 - ISC
 *
 * This source code is licensed under the ISC license.
 * See the LICENSE file in the root directory of this source tree.
 */const Do=Y("CircleAlert",[["circle",{cx:"12",cy:"12",r:"10",key:"1mglay"}],["line",{x1:"12",x2:"12",y1:"8",y2:"12",key:"1pkeuh"}],["line",{x1:"12",x2:"12.01",y1:"16",y2:"16",key:"4dfq90"}]]);/**
 * @license lucide-react v0.468.0 - ISC
 *
 * This source code is licensed under the ISC license.
 * See the LICENSE file in the root directory of this source tree.
 */const yo=Y("CircleCheckBig",[["path",{d:"M21.801 10A10 10 0 1 1 17 3.335",key:"yps3ct"}],["path",{d:"m9 11 3 3L22 4",key:"1pflzl"}]]);/**
 * @license lucide-react v0.468.0 - ISC
 *
 * This source code is licensed under the ISC license.
 * See the LICENSE file in the root directory of this source tree.
 */const TN=Y("CircleCheck",[["circle",{cx:"12",cy:"12",r:"10",key:"1mglay"}],["path",{d:"m9 12 2 2 4-4",key:"dzmm74"}]]);/**
 * @license lucide-react v0.468.0 - ISC
 *
 * This source code is licensed under the ISC license.
 * See the LICENSE file in the root directory of this source tree.
 */const vv=Y("CirclePlus",[["circle",{cx:"12",cy:"12",r:"10",key:"1mglay"}],["path",{d:"M8 12h8",key:"1wcyev"}],["path",{d:"M12 8v8",key:"napkw2"}]]);/**
 * @license lucide-react v0.468.0 - ISC
 *
 * This source code is licensed under the ISC license.
 * See the LICENSE file in the root directory of this source tree.
 */const Bh=Y("Clock",[["circle",{cx:"12",cy:"12",r:"10",key:"1mglay"}],["polyline",{points:"12 6 12 12 16 14",key:"68esgv"}]]);/**
 * @license lucide-react v0.468.0 - ISC
 *
 * This source code is licensed under the ISC license.
 * See the LICENSE file in the root directory of this source tree.
 */const Mx=Y("CodeXml",[["path",{d:"m18 16 4-4-4-4",key:"1inbqp"}],["path",{d:"m6 8-4 4 4 4",key:"15zrgr"}],["path",{d:"m14.5 4-5 16",key:"e7oirm"}]]);/**
 * @license lucide-react v0.468.0 - ISC
 *
 * This source code is licensed under the ISC license.
 * See the LICENSE file in the root directory of this source tree.
 */const Lx=Y("Code",[["polyline",{points:"16 18 22 12 16 6",key:"z7tu5w"}],["polyline",{points:"8 6 2 12 8 18",key:"1eg1df"}]]);/**
 * @license lucide-react v0.468.0 - ISC
 *
 * This source code is licensed under the ISC license.
 * See the LICENSE file in the root directory of this source tree.
 */const Vx=Y("Copy",[["rect",{width:"14",height:"14",x:"8",y:"8",rx:"2",ry:"2",key:"17jyea"}],["path",{d:"M4 16c-1.1 0-2-.9-2-2V4c0-1.1.9-2 2-2h10c1.1 0 2 .9 2 2",key:"zix9uf"}]]);/**
 * @license lucide-react v0.468.0 - ISC
 *
 * This source code is licensed under the ISC license.
 * See the LICENSE file in the root directory of this source tree.
 */const Ox=Y("Cpu",[["rect",{width:"16",height:"16",x:"4",y:"4",rx:"2",key:"14l7u7"}],["rect",{width:"6",height:"6",x:"9",y:"9",rx:"1",key:"5aljv4"}],["path",{d:"M15 2v2",key:"13l42r"}],["path",{d:"M15 20v2",key:"15mkzm"}],["path",{d:"M2 15h2",key:"1gxd5l"}],["path",{d:"M2 9h2",key:"1bbxkp"}],["path",{d:"M20 15h2",key:"19e6y8"}],["path",{d:"M20 9h2",key:"19tzq7"}],["path",{d:"M9 2v2",key:"165o2o"}],["path",{d:"M9 20v2",key:"i2bqo8"}]]);/**
 * @license lucide-react v0.468.0 - ISC
 *
 * This source code is licensed under the ISC license.
 * See the LICENSE file in the root directory of this source tree.
 */const _v=Y("ExternalLink",[["path",{d:"M15 3h6v6",key:"1q9fwt"}],["path",{d:"M10 14 21 3",key:"gplh6r"}],["path",{d:"M18 13v6a2 2 0 0 1-2 2H5a2 2 0 0 1-2-2V8a2 2 0 0 1 2-2h6",key:"a6xqqp"}]]);/**
 * @license lucide-react v0.468.0 - ISC
 *
 * This source code is licensed under the ISC license.
 * See the LICENSE file in the root directory of this source tree.
 */const $h=Y("Eye",[["path",{d:"M2.062 12.348a1 1 0 0 1 0-.696 10.75 10.75 0 0 1 19.876 0 1 1 0 0 1 0 .696 10.75 10.75 0 0 1-19.876 0",key:"1nclc0"}],["circle",{cx:"12",cy:"12",r:"3",key:"1v7zrd"}]]);/**
 * @license lucide-react v0.468.0 - ISC
 *
 * This source code is licensed under the ISC license.
 * See the LICENSE file in the root directory of this source tree.
 */const Wh=Y("FileCode",[["path",{d:"M10 12.5 8 15l2 2.5",key:"1tg20x"}],["path",{d:"m14 12.5 2 2.5-2 2.5",key:"yinavb"}],["path",{d:"M14 2v4a2 2 0 0 0 2 2h4",key:"tnqrlb"}],["path",{d:"M15 2H6a2 2 0 0 0-2 2v16a2 2 0 0 0 2 2h12a2 2 0 0 0 2-2V7z",key:"1mlx9k"}]]);/**
 * @license lucide-react v0.468.0 - ISC
 *
 * This source code is licensed under the ISC license.
 * See the LICENSE file in the root directory of this source tree.
 */const SN=Y("FileText",[["path",{d:"M15 2H6a2 2 0 0 0-2 2v16a2 2 0 0 0 2 2h12a2 2 0 0 0 2-2V7Z",key:"1rqfz7"}],["path",{d:"M14 2v4a2 2 0 0 0 2 2h4",key:"tnqrlb"}],["path",{d:"M10 9H8",key:"b1mrlr"}],["path",{d:"M16 13H8",key:"t4e002"}],["path",{d:"M16 17H8",key:"z1uh3a"}]]);/**
 * @license lucide-react v0.468.0 - ISC
 *
 * This source code is licensed under the ISC license.
 * See the LICENSE file in the root directory of this source tree.
 */const kN=Y("Globe",[["circle",{cx:"12",cy:"12",r:"10",key:"1mglay"}],["path",{d:"M12 2a14.5 14.5 0 0 0 0 20 14.5 14.5 0 0 0 0-20",key:"13o1zl"}],["path",{d:"M2 12h20",key:"9i4pu4"}]]);/**
 * @license lucide-react v0.468.0 - ISC
 *
 * This source code is licensed under the ISC license.
 * See the LICENSE file in the root directory of this source tree.
 */const Fx=Y("Heart",[["path",{d:"M19 14c1.49-1.46 3-3.21 3-5.5A5.5 5.5 0 0 0 16.5 3c-1.76 0-3 .5-4.5 2-1.5-1.5-2.74-2-4.5-2A5.5 5.5 0 0 0 2 8.5c0 2.3 1.5 4.05 3 5.5l7 7Z",key:"c3ymky"}]]);/**
 * @license lucide-react v0.468.0 - ISC
 *
 * This source code is licensed under the ISC license.
 * See the LICENSE file in the root directory of this source tree.
 */const AN=Y("House",[["path",{d:"M15 21v-8a1 1 0 0 0-1-1h-4a1 1 0 0 0-1 1v8",key:"5wwlr5"}],["path",{d:"M3 10a2 2 0 0 1 .709-1.528l7-5.999a2 2 0 0 1 2.582 0l7 5.999A2 2 0 0 1 21 10v9a2 2 0 0 1-2 2H5a2 2 0 0 1-2-2z",key:"1d0kgt"}]]);/**
 * @license lucide-react v0.468.0 - ISC
 *
 * This source code is licensed under the ISC license.
 * See the LICENSE file in the root directory of this source tree.
 */const bN=Y("Image",[["rect",{width:"18",height:"18",x:"3",y:"3",rx:"2",ry:"2",key:"1m3agn"}],["circle",{cx:"9",cy:"9",r:"2",key:"af1f0g"}],["path",{d:"m21 15-3.086-3.086a2 2 0 0 0-2.828 0L6 21",key:"1xmnt7"}]]);/**
 * @license lucide-react v0.468.0 - ISC
 *
 * This source code is licensed under the ISC license.
 * See the LICENSE file in the root directory of this source tree.
 */const zx=Y("KeyRound",[["path",{d:"M2.586 17.414A2 2 0 0 0 2 18.828V21a1 1 0 0 0 1 1h3a1 1 0 0 0 1-1v-1a1 1 0 0 1 1-1h1a1 1 0 0 0 1-1v-1a1 1 0 0 1 1-1h.172a2 2 0 0 0 1.414-.586l.814-.814a6.5 6.5 0 1 0-4-4z",key:"1s6t7t"}],["circle",{cx:"16.5",cy:"7.5",r:".5",fill:"currentColor",key:"w0ekpg"}]]);/**
 * @license lucide-react v0.468.0 - ISC
 *
 * This source code is licensed under the ISC license.
 * See the LICENSE file in the root directory of this source tree.
 */const CN=Y("Key",[["path",{d:"m15.5 7.5 2.3 2.3a1 1 0 0 0 1.4 0l2.1-2.1a1 1 0 0 0 0-1.4L19 4",key:"g0fldk"}],["path",{d:"m21 2-9.6 9.6",key:"1j0ho8"}],["circle",{cx:"7.5",cy:"15.5",r:"5.5",key:"yqb3hr"}]]);/**
 * @license lucide-react v0.468.0 - ISC
 *
 * This source code is licensed under the ISC license.
 * See the LICENSE file in the root directory of this source tree.
 */const RN=Y("Layers",[["path",{d:"M12.83 2.18a2 2 0 0 0-1.66 0L2.6 6.08a1 1 0 0 0 0 1.83l8.58 3.91a2 2 0 0 0 1.66 0l8.58-3.9a1 1 0 0 0 0-1.83z",key:"zw3jo"}],["path",{d:"M2 12a1 1 0 0 0 .58.91l8.6 3.91a2 2 0 0 0 1.65 0l8.58-3.9A1 1 0 0 0 22 12",key:"1wduqc"}],["path",{d:"M2 17a1 1 0 0 0 .58.91l8.6 3.91a2 2 0 0 0 1.65 0l8.58-3.9A1 1 0 0 0 22 17",key:"kqbvx6"}]]);/**
 * @license lucide-react v0.468.0 - ISC
 *
 * This source code is licensed under the ISC license.
 * See the LICENSE file in the root directory of this source tree.
 */const wv=Y("LayoutGrid",[["rect",{width:"7",height:"7",x:"3",y:"3",rx:"1",key:"1g98yp"}],["rect",{width:"7",height:"7",x:"14",y:"3",rx:"1",key:"6d4xhi"}],["rect",{width:"7",height:"7",x:"14",y:"14",rx:"1",key:"nxv5o0"}],["rect",{width:"7",height:"7",x:"3",y:"14",rx:"1",key:"1bb6yr"}]]);/**
 * @license lucide-react v0.468.0 - ISC
 *
 * This source code is licensed under the ISC license.
 * See the LICENSE file in the root directory of this source tree.
 */const PN=Y("LoaderCircle",[["path",{d:"M21 12a9 9 0 1 1-6.219-8.56",key:"13zald"}]]);/**
 * @license lucide-react v0.468.0 - ISC
 *
 * This source code is licensed under the ISC license.
 * See the LICENSE file in the root directory of this source tree.
 */const NN=Y("Lock",[["rect",{width:"18",height:"11",x:"3",y:"11",rx:"2",ry:"2",key:"1w4ew1"}],["path",{d:"M7 11V7a5 5 0 0 1 10 0v4",key:"fwvmzm"}]]);/**
 * @license lucide-react v0.468.0 - ISC
 *
 * This source code is licensed under the ISC license.
 * See the LICENSE file in the root directory of this source tree.
 */const DN=Y("LogOut",[["path",{d:"M9 21H5a2 2 0 0 1-2-2V5a2 2 0 0 1 2-2h4",key:"1uf3rs"}],["polyline",{points:"16 17 21 12 16 7",key:"1gabdz"}],["line",{x1:"21",x2:"9",y1:"12",y2:"12",key:"1uyos4"}]]);/**
 * @license lucide-react v0.468.0 - ISC
 *
 * This source code is licensed under the ISC license.
 * See the LICENSE file in the root directory of this source tree.
 */const Ux=Y("Mail",[["rect",{width:"20",height:"16",x:"2",y:"4",rx:"2",key:"18n3k1"}],["path",{d:"m22 7-8.97 5.7a1.94 1.94 0 0 1-2.06 0L2 7",key:"1ocrg3"}]]);/**
 * @license lucide-react v0.468.0 - ISC
 *
 * This source code is licensed under the ISC license.
 * See the LICENSE file in the root directory of this source tree.
 */const Hh=Y("Maximize2",[["polyline",{points:"15 3 21 3 21 9",key:"mznyad"}],["polyline",{points:"9 21 3 21 3 15",key:"1avn1i"}],["line",{x1:"21",x2:"14",y1:"3",y2:"10",key:"ota7mn"}],["line",{x1:"3",x2:"10",y1:"21",y2:"14",key:"1atl0r"}]]);/**
 * @license lucide-react v0.468.0 - ISC
 *
 * This source code is licensed under the ISC license.
 * See the LICENSE file in the root directory of this source tree.
 */const jN=Y("MessageCircle",[["path",{d:"M7.9 20A9 9 0 1 0 4 16.1L2 22Z",key:"vv11sd"}]]);/**
 * @license lucide-react v0.468.0 - ISC
 *
 * This source code is licensed under the ISC license.
 * See the LICENSE file in the root directory of this source tree.
 */const Bx=Y("MessageSquare",[["path",{d:"M21 15a2 2 0 0 1-2 2H7l-4 4V5a2 2 0 0 1 2-2h14a2 2 0 0 1 2 2z",key:"1lielz"}]]);/**
 * @license lucide-react v0.468.0 - ISC
 *
 * This source code is licensed under the ISC license.
 * See the LICENSE file in the root directory of this source tree.
 */const MN=Y("Moon",[["path",{d:"M12 3a6 6 0 0 0 9 9 9 9 0 1 1-9-9Z",key:"a7tn18"}]]);/**
 * @license lucide-react v0.468.0 - ISC
 *
 * This source code is licensed under the ISC license.
 * See the LICENSE file in the root directory of this source tree.
 */const qh=Y("Play",[["polygon",{points:"6 3 20 12 6 21 6 3",key:"1oa8hb"}]]);/**
 * @license lucide-react v0.468.0 - ISC
 *
 * This source code is licensed under the ISC license.
 * See the LICENSE file in the root directory of this source tree.
 */const LN=Y("RefreshCw",[["path",{d:"M3 12a9 9 0 0 1 9-9 9.75 9.75 0 0 1 6.74 2.74L21 8",key:"v9h5vc"}],["path",{d:"M21 3v5h-5",key:"1q7to0"}],["path",{d:"M21 12a9 9 0 0 1-9 9 9.75 9.75 0 0 1-6.74-2.74L3 16",key:"3uifl3"}],["path",{d:"M8 16H3v5",key:"1cv678"}]]);/**
 * @license lucide-react v0.468.0 - ISC
 *
 * This source code is licensed under the ISC license.
 * See the LICENSE file in the root directory of this source tree.
 */const xv=Y("RotateCcw",[["path",{d:"M3 12a9 9 0 1 0 9-9 9.75 9.75 0 0 0-6.74 2.74L3 8",key:"1357e3"}],["path",{d:"M3 3v5h5",key:"1xhq8a"}]]);/**
 * @license lucide-react v0.468.0 - ISC
 *
 * This source code is licensed under the ISC license.
 * See the LICENSE file in the root directory of this source tree.
 */const $x=Y("Search",[["circle",{cx:"11",cy:"11",r:"8",key:"4ej97u"}],["path",{d:"m21 21-4.3-4.3",key:"1qie3q"}]]);/**
 * @license lucide-react v0.468.0 - ISC
 *
 * This source code is licensed under the ISC license.
 * See the LICENSE file in the root directory of this source tree.
 */const Ev=Y("Settings",[["path",{d:"M12.22 2h-.44a2 2 0 0 0-2 2v.18a2 2 0 0 1-1 1.73l-.43.25a2 2 0 0 1-2 0l-.15-.08a2 2 0 0 0-2.73.73l-.22.38a2 2 0 0 0 .73 2.73l.15.1a2 2 0 0 1 1 1.72v.51a2 2 0 0 1-1 1.74l-.15.09a2 2 0 0 0-.73 2.73l.22.38a2 2 0 0 0 2.73.73l.15-.08a2 2 0 0 1 2 0l.43.25a2 2 0 0 1 1 1.73V20a2 2 0 0 0 2 2h.44a2 2 0 0 0 2-2v-.18a2 2 0 0 1 1-1.73l.43-.25a2 2 0 0 1 2 0l.15.08a2 2 0 0 0 2.73-.73l.22-.39a2 2 0 0 0-.73-2.73l-.15-.08a2 2 0 0 1-1-1.74v-.5a2 2 0 0 1 1-1.74l.15-.09a2 2 0 0 0 .73-2.73l-.22-.38a2 2 0 0 0-2.73-.73l-.15.08a2 2 0 0 1-2 0l-.43-.25a2 2 0 0 1-1-1.73V4a2 2 0 0 0-2-2z",key:"1qme2f"}],["circle",{cx:"12",cy:"12",r:"3",key:"1v7zrd"}]]);/**
 * @license lucide-react v0.468.0 - ISC
 *
 * This source code is licensed under the ISC license.
 * See the LICENSE file in the root directory of this source tree.
 */const Wx=Y("Share2",[["circle",{cx:"18",cy:"5",r:"3",key:"gq8acd"}],["circle",{cx:"6",cy:"12",r:"3",key:"w7nqdw"}],["circle",{cx:"18",cy:"19",r:"3",key:"1xt0gg"}],["line",{x1:"8.59",x2:"15.42",y1:"13.51",y2:"17.49",key:"47mynk"}],["line",{x1:"15.41",x2:"8.59",y1:"6.51",y2:"10.49",key:"1n3mei"}]]);/**
 * @license lucide-react v0.468.0 - ISC
 *
 * This source code is licensed under the ISC license.
 * See the LICENSE file in the root directory of this source tree.
 */const Kh=Y("ShieldCheck",[["path",{d:"M20 13c0 5-3.5 7.5-7.66 8.95a1 1 0 0 1-.67-.01C7.5 20.5 4 18 4 13V6a1 1 0 0 1 1-1c2 0 4.5-1.2 6.24-2.72a1.17 1.17 0 0 1 1.52 0C14.51 3.81 17 5 19 5a1 1 0 0 1 1 1z",key:"oel41y"}],["path",{d:"m9 12 2 2 4-4",key:"dzmm74"}]]);/**
 * @license lucide-react v0.468.0 - ISC
 *
 * This source code is licensed under the ISC license.
 * See the LICENSE file in the root directory of this source tree.
 */const Gh=Y("Shield",[["path",{d:"M20 13c0 5-3.5 7.5-7.66 8.95a1 1 0 0 1-.67-.01C7.5 20.5 4 18 4 13V6a1 1 0 0 1 1-1c2 0 4.5-1.2 6.24-2.72a1.17 1.17 0 0 1 1.52 0C14.51 3.81 17 5 19 5a1 1 0 0 1 1 1z",key:"oel41y"}]]);/**
 * @license lucide-react v0.468.0 - ISC
 *
 * This source code is licensed under the ISC license.
 * See the LICENSE file in the root directory of this source tree.
 */const VN=Y("ShoppingBag",[["path",{d:"M6 2 3 6v14a2 2 0 0 0 2 2h14a2 2 0 0 0 2-2V6l-3-4Z",key:"hou9p0"}],["path",{d:"M3 6h18",key:"d0wm0j"}],["path",{d:"M16 10a4 4 0 0 1-8 0",key:"1ltviw"}]]);/**
 * @license lucide-react v0.468.0 - ISC
 *
 * This source code is licensed under the ISC license.
 * See the LICENSE file in the root directory of this source tree.
 */const qp=Y("Sparkles",[["path",{d:"M9.937 15.5A2 2 0 0 0 8.5 14.063l-6.135-1.582a.5.5 0 0 1 0-.962L8.5 9.936A2 2 0 0 0 9.937 8.5l1.582-6.135a.5.5 0 0 1 .963 0L14.063 8.5A2 2 0 0 0 15.5 9.937l6.135 1.581a.5.5 0 0 1 0 .964L15.5 14.063a2 2 0 0 0-1.437 1.437l-1.582 6.135a.5.5 0 0 1-.963 0z",key:"4pj2yx"}],["path",{d:"M20 3v4",key:"1olli1"}],["path",{d:"M22 5h-4",key:"1gvqau"}],["path",{d:"M4 17v2",key:"vumght"}],["path",{d:"M5 18H3",key:"zchphs"}]]);/**
 * @license lucide-react v0.468.0 - ISC
 *
 * This source code is licensed under the ISC license.
 * See the LICENSE file in the root directory of this source tree.
 */const ON=Y("Sun",[["circle",{cx:"12",cy:"12",r:"4",key:"4exip2"}],["path",{d:"M12 2v2",key:"tus03m"}],["path",{d:"M12 20v2",key:"1lh1kg"}],["path",{d:"m4.93 4.93 1.41 1.41",key:"149t6j"}],["path",{d:"m17.66 17.66 1.41 1.41",key:"ptbguv"}],["path",{d:"M2 12h2",key:"1t8f8n"}],["path",{d:"M20 12h2",key:"1q8mjw"}],["path",{d:"m6.34 17.66-1.41 1.41",key:"1m8zz5"}],["path",{d:"m19.07 4.93-1.41 1.41",key:"1shlcs"}]]);/**
 * @license lucide-react v0.468.0 - ISC
 *
 * This source code is licensed under the ISC license.
 * See the LICENSE file in the root directory of this source tree.
 */const Qh=Y("Terminal",[["polyline",{points:"4 17 10 11 4 5",key:"akl6gq"}],["line",{x1:"12",x2:"20",y1:"19",y2:"19",key:"q2wloq"}]]);/**
 * @license lucide-react v0.468.0 - ISC
 *
 * This source code is licensed under the ISC license.
 * See the LICENSE file in the root directory of this source tree.
 */const FN=Y("Trash2",[["path",{d:"M3 6h18",key:"d0wm0j"}],["path",{d:"M19 6v14c0 1-1 2-2 2H7c-1 0-2-1-2-2V6",key:"4alrt4"}],["path",{d:"M8 6V4c0-1 1-2 2-2h4c1 0 2 1 2 2v2",key:"v07s0e"}],["line",{x1:"10",x2:"10",y1:"11",y2:"17",key:"1uufr5"}],["line",{x1:"14",x2:"14",y1:"11",y2:"17",key:"xtxkd"}]]);/**
 * @license lucide-react v0.468.0 - ISC
 *
 * This source code is licensed under the ISC license.
 * See the LICENSE file in the root directory of this source tree.
 */const zN=Y("Users",[["path",{d:"M16 21v-2a4 4 0 0 0-4-4H6a4 4 0 0 0-4 4v2",key:"1yyitq"}],["circle",{cx:"9",cy:"7",r:"4",key:"nufk8"}],["path",{d:"M22 21v-2a4 4 0 0 0-3-3.87",key:"kshegd"}],["path",{d:"M16 3.13a4 4 0 0 1 0 7.75",key:"1da9ce"}]]);/**
 * @license lucide-react v0.468.0 - ISC
 *
 * This source code is licensed under the ISC license.
 * See the LICENSE file in the root directory of this source tree.
 */const UN=Y("Video",[["path",{d:"m16 13 5.223 3.482a.5.5 0 0 0 .777-.416V7.87a.5.5 0 0 0-.752-.432L16 10.5",key:"ftymec"}],["rect",{x:"2",y:"6",width:"14",height:"12",rx:"2",key:"158x01"}]]);/**
 * @license lucide-react v0.468.0 - ISC
 *
 * This source code is licensed under the ISC license.
 * See the LICENSE file in the root directory of this source tree.
 */const Au=Y("X",[["path",{d:"M18 6 6 18",key:"1bl5f8"}],["path",{d:"m6 6 12 12",key:"d8bk6v"}]]),Yt={ku:{nav_home:"سەرەکی",nav_programming:"بەرنامەسازی",nav_posts:"پۆستەکان",nav_electronics:"ئەلیکترۆن",nav_store:"بازاڕ (Store)",theme_dark:"تاریک",theme_light:"ڕووناک",hero_badge:"داهێنان لە تەکنەلۆژیا و دیزاین",hero_title_prefix:"خزمەتگوزارییە پێشکەوتووەکانی",hero_title_highlight:"ئەیوبی بۆ بازرگانی و تەکنەلۆژیا",hero_desc:"دروستکردنی وێبسایت و ئەپی مۆبایل، دیزاینی گرافیک و ڤیدیۆ، ئۆتۆمەیشن و سیستەمە دەستکردەکان بە بەرزترین کوالێتی و ستاندارد.",hero_btn_services:"خزمەتگوزارییەکانمان",hero_btn_contact:"پەیوەندیکردن",services_title:"خزمەتگوزارییە سەرەکییەکان",services_desc:"چارەسەری تەکنەلۆژی و بازرگانی گشتگیر بۆ گەشەپێدانی پڕۆژەکەت.",service_web_title:"پەرەپێدانی وێبسایت و ئەپڵیکەیشن",service_web_desc:"دروستکردنی وێبسایتی خێرا، ئەپی مۆبایل، و سیستەمی بەڕێوەبردن بە نوێترین تەکنەلۆژیا.",service_design_title:"دیزاینی بینراو و براندینگ",service_design_desc:"دروستکردنی لۆگۆ، مۆشن گرافیک، مۆنتاژی ڤیدیۆ و کەرەستەی ڕیکلامی سەرنجڕاکێش.",service_auto_title:"ئۆتۆمەیشن و هۆشمەندی دەستکرد",service_auto_desc:"ئۆتۆماتیککردنی کارە دووبارەکان، تێکەڵکردنی ژیری دەستکرد و سیستەمی پاراستن.",about_title:"دەربارەی ئێمە",about_desc:"پلاتفۆرمی فەرمی ئەیوبی لە ساڵی ٢٠٢٦ بە ئامانجی پێشکەشکردنی چارەسەری تەکنەلۆژی و بازرگانی بەرز دروستکراوە.",about_stat_1_val:"+١٠٠",about_stat_1_lbl:"پڕۆژەی تەواوکراو",about_stat_2_val:"٪٩٩",about_stat_2_lbl:"ڕەزامەندی کڕیاران",about_stat_3_val:"٢٤/٧",about_stat_3_lbl:"پشتیوانی بەردەوام",posts_feed_title:"دوایین پۆست و ڕاگەیەندراوەکان",posts_feed_desc:"ئاگاداری دوایین پڕۆژە، ئۆفەر و بابەتە تەکنەلۆژییەکان بە.",posts_empty:"هێشتا هیچ پۆستێک لەم بەشەدا بڵاونەکراوەتەوە.",read_more:"زیاتر ببینە",read_less:"کەمتر",code_snippet:"نموونە کۆد",copy_code:"کۆپیکردن",copied:"کۆپیکرا",post_share:"شەیرکردن",post_share_copied:"لینکی پۆست کۆپیکرا!",post_like:"ڵایک",post_views:"بینین",contact_title:"پەیوەندیمان پێوە بکە",contact_desc:"بۆ هەر داواکارییەک، پرسیارێک یان دەستپێکردنی پڕۆژە دەتوانیت پەیوەندیمان پێوە بکەیت.",contact_btn_telegram:"تیلیگرام",contact_btn_instagram:"ئینستاگرام",contact_btn_snapchat:"سناپچات",contact_btn_tiktok:"تیکتۆک",stats_unique:"سەردانیکەری جیاواز",stats_today:"سەردانیکەری ئەمڕۆ",stats_opens:"جار کراوەتەوە",copyright:"مافی پارێزراوە",prog_title:"بەشی بەرنامەسازی",prog_desc:"فێرکاری، نموونە کۆدەکان، ڕەنکردنی کۆد و ستۆدیۆی ئینکریپت.",prog_tab_posts:"پۆستەکانی بەرنامەسازی",prog_tab_html:"ڕەنکردنی HTML / JS",prog_tab_python:"ڕەنکردنی پایتۆن",prog_tab_encrypt:"ئینکریپت و پاراستنی کۆد",back_to_home:"گەڕانەوە بۆ سەرەکی",admin_modal_title:"چوونەژوورەوەی ئەدمین",admin_modal_subtitle:"تایبەت بە بەڕێوەبەری فەرمی پلاتفۆرم",admin_email_label:"ئیمەیڵی بەڕێوەبەر:",admin_pw_label:"وشەی نهێنی یان Master PIN:",admin_btn_login:"چوونەژوورەوە",admin_forgot_pw:"وشەی نهێنیت لەبیرچووە؟",admin_lockout_msg:"٣ جار هەوڵی هەڵەت دا! ٤٥ چرکە چاوەڕێ بکە.",admin_email_invalid:"ئەم ئیمەیڵە ڕێگەپێدراو نییە یان هەڵەیە",admin_pw_wrong:"وشەی نهێنی هەڵەیە",admin_attempts_left:"هەوڵی تر ماوە",store_title:"بازاڕی ئەیوبی (Store)",store_desc:"فرۆشگای فەرمی بۆ کڕینی کاڵا، ئامێرەکان و داونلۆدکردنی ئەپ و نەرمەکاڵاکان.",store_tab_all:"هەموو بەرهەمەکان",store_tab_products:"🛍️ کاڵا و ئامێرەکان",store_tab_apps:"📱 ئەپڵیکەیشن و نەرمەکاڵا",store_tab_free:"🎁 بێبەرامبەر (Free)",store_tab_paid:"💎 بەپارە (Paid)",store_search_placeholder:"گەڕان لەناو بازاڕ بەپێی ناو، مۆدێل یان پلاتفۆرم...",store_btn_buy:"کڕین و داواکردن",store_btn_download:"داونلۆدکردنی ئەپ",store_free_badge:"بێبەرامبەر",store_empty:"هێشتا هیچ کاڵا یان ئەپێک لەم بەشەدا بەردەست نییە.",store_order_whatsapp:"داواکردنی ڕاستەوخۆ بە واتسئاپ"},ar:{nav_home:"الرئيسية",nav_programming:"البرمجة",nav_posts:"المنشورات",nav_electronics:"الإلكترونيات",nav_store:"المتجر (Store)",theme_dark:"داكن",theme_light:"فاتح",hero_badge:"الابتكار في التكنولوجيا والتصميم",hero_title_prefix:"الخدمات المتقدمة من",hero_title_highlight:"أيوبي للتجارة والتكنولوجيا",hero_desc:"تطوير المواقع وتطبيقات الهاتف، التصميم الجرافيكي والمونتاج، الأتمتة وحلول الذكاء الاصطناعي بأعلى معايير الجودة.",hero_btn_services:"خدماتنا",hero_btn_contact:"اتصل بنا",services_title:"خدماتنا الرئيسية",services_desc:"حلول تكنولوجية وتجارية شاملة لتطوير وتوسيع أعمالك.",service_web_title:"تطوير المواقع والتطبيقات",service_web_desc:"بناء مواقع سريعة وتطبيقات هواتف ذكية بأحدث التقنيات الحديثة.",service_design_title:"التصميم البصري والهوية",service_design_desc:"تصميم الشعارات، الموشن جرافيك، تحرير الفيديو والمواد الإعلانية الجذابة.",service_auto_title:"الأتمتة والذكاء الاصطناعي",service_auto_desc:"أتمتة المهام اليومية، دمج الذكاء الاصطناعي وحماية الأنظمة الرقمية.",about_title:"من نحن",about_desc:"منصة أيوبي الرسمية تأسست بهدف تقديم حلول برمجية وتجارية متطورة تلبي تطلعات المستقبل.",about_stat_1_val:"+١٠٠",about_stat_1_lbl:"مشروع مكتمل",about_stat_2_val:"٩٩٪",about_stat_2_lbl:"رضا العملاء",about_stat_3_val:"٢٤/٧",about_stat_3_lbl:"دعم مستمر",posts_feed_title:"أحدث المنشورات والإعلانات",posts_feed_desc:"ابق على اطلاع بآخر المشاريع والعروض التقنية.",posts_empty:"لم يتم نشر أي مقالات في هذا القسم حتى الآن.",read_more:"قراءة المزيد",read_less:"عرض أقل",code_snippet:"كود برمجي",copy_code:"نسخ الكود",copied:"تم النسخ",post_share:"مشاركة",post_share_copied:"تم نسخ رابط المنشور!",post_like:"إعجاب",post_views:"مشاهدة",contact_title:"تواصل معنا",contact_desc:"لأي استفسار أو لبدء مشروع جديد، يمكنك التواصل معنا عبر المنصات التالية.",contact_btn_telegram:"تيليجرام",contact_btn_instagram:"إنستغرام",contact_btn_snapchat:"سناب شات",contact_btn_tiktok:"تيك توك",stats_unique:"زائر فريد",stats_today:"زوار اليوم",stats_opens:"مرات الفتح",copyright:"جميع الحقوق محفوظة",prog_title:"قسم البرمجة",prog_desc:"دروس، أكواد برمجية، مشغلات الأكواد واستوديو التشفير والحماية.",prog_tab_posts:"منشورات البرمجة",prog_tab_html:"تشغيل HTML / JS",prog_tab_python:"تشغيل Python",prog_tab_encrypt:"تشفير وحماية الأكواد",back_to_home:"العودة للرئيسية",admin_modal_title:"تسجيل دخول الإدارة",admin_modal_subtitle:"مخصص للمسؤول المعتمد للمنصة",admin_email_label:"البريد الإلكتروني للمسؤول:",admin_pw_label:"كلمة المرور أو Master PIN:",admin_btn_login:"دخول",admin_forgot_pw:"هل نسيت كلمة المرور؟",admin_lockout_msg:"محاولات غير صحيحة متعددة! يرجى الانتظار ٤٥ ثانية.",admin_email_invalid:"هذا البريد غير مصرح به أو غير صحيح",admin_pw_wrong:"كلمة المرور غير صحيحة",admin_attempts_left:"محاولات متبقية",store_title:"متجر أيوبي (Store)",store_desc:"المتجر الرسمي لشراء المنتجات، العتاد وتحميل التطبيقات والبرمجيات.",store_tab_all:"جميع المنتجات",store_tab_products:"🛍️ المنتجات والأجهزة",store_tab_apps:"📱 التطبيقات والبرامج",store_tab_free:"🎁 مجاني (Free)",store_tab_paid:"💎 مدفوع (Paid)",store_search_placeholder:"البحث في المتجر حسب الاسم، الفئة أو النظام...",store_btn_buy:"شراء وطلب الآن",store_btn_download:"تحميل التطبيق",store_free_badge:"مجاني",store_empty:"لا توجد منتجات أو تطبيقات متاحة في هذا القسم حالياً.",store_order_whatsapp:"طلب مباشر عبر واتساب"},en:{nav_home:"Home",nav_programming:"Programming",nav_posts:"Posts",nav_electronics:"Electronics",nav_store:"Store",theme_dark:"Dark",theme_light:"Light",hero_badge:"Innovation in Technology & Design",hero_title_prefix:"Advanced Services by",hero_title_highlight:"Ayoubi Technology & Commerce",hero_desc:"Web & mobile app development, visual design, video production, automation, and AI systems built to the highest quality standards.",hero_btn_services:"Our Services",hero_btn_contact:"Contact Us",services_title:"Core Services",services_desc:"Comprehensive technology and business solutions to elevate your projects.",service_web_title:"Web & Mobile App Development",service_web_desc:"High-performance websites, mobile apps, and administrative platforms built with modern technologies.",service_design_title:"Visual Design & Branding",service_design_desc:"Logo design, motion graphics, video editing, and high-impact digital advertising assets.",service_auto_title:"Automation & Artificial Intelligence",service_auto_desc:"Workflow automation, AI system integrations, and digital security solutions.",about_title:"About Us",about_desc:"Ayoubi official platform is committed to delivering world-class digital, software, and commercial solutions.",about_stat_1_val:"100+",about_stat_1_lbl:"Projects Completed",about_stat_2_val:"99%",about_stat_2_lbl:"Client Satisfaction",about_stat_3_val:"24/7",about_stat_3_lbl:"Continuous Support",posts_feed_title:"Latest Posts & Announcements",posts_feed_desc:"Stay informed with our latest news, projects, and tech insights.",posts_empty:"No posts published in this section yet.",read_more:"Read more",read_less:"Show less",code_snippet:"Code Snippet",copy_code:"Copy Code",copied:"Copied",post_share:"Share",post_share_copied:"Post link copied!",post_like:"Like",post_views:"Views",contact_title:"Get in Touch",contact_desc:"For inquiries, consultations, or starting your next project, reach out anytime.",contact_btn_telegram:"Telegram",contact_btn_instagram:"Instagram",contact_btn_snapchat:"Snapchat",contact_btn_tiktok:"TikTok",stats_unique:"Unique Visitors",stats_today:"Today's Visitors",stats_opens:"Total Views",copyright:"All Rights Reserved",prog_title:"Programming Lab",prog_desc:"Tutorials, code snippets, interactive runners, and code encryption studio.",prog_tab_posts:"Programming Posts",prog_tab_html:"Run HTML / JS",prog_tab_python:"Run Python",prog_tab_encrypt:"Code Encryption",back_to_home:"Back to Home",admin_modal_title:"Admin Sign In",admin_modal_subtitle:"Restricted to authorized system administrators",admin_email_label:"Administrator Email:",admin_pw_label:"Password or Master PIN:",admin_btn_login:"Sign In",admin_forgot_pw:"Forgot Password?",admin_lockout_msg:"Too many failed attempts! Please wait 45 seconds.",admin_email_invalid:"This email is not authorized or incorrect",admin_pw_wrong:"Incorrect password or PIN",admin_attempts_left:"attempts left",store_title:"Ayoubi Store",store_desc:"Official store for purchasing tech products, hardware, and downloading apps & software.",store_tab_all:"All Items",store_tab_products:"🛍️ Products & Hardware",store_tab_apps:"📱 Apps & Software",store_tab_free:"🎁 Free",store_tab_paid:"💎 Paid",store_search_placeholder:"Search store by name, platform or category...",store_btn_buy:"Buy & Order Now",store_btn_download:"Download App",store_free_badge:"Free",store_empty:"No items or applications found in this section.",store_order_whatsapp:"Direct WhatsApp Order"}},BN=({siteName:t,activeSection:e,onNavigate:n,lang:r="ku",onLanguageChange:i})=>{var C;const[s,o]=M.useState("dark"),[l,u]=M.useState(!1),d=M.useRef(null),p=Yt[r]||Yt.ku;M.useEffect(()=>{var N;try{const x=J.get("ayoub_theme");if(x)o(x),document.documentElement.setAttribute("data-theme",x);else{const k=typeof window<"u"&&window.matchMedia&&((N=window.matchMedia("(prefers-color-scheme: light)"))==null?void 0:N.matches)?"light":"dark";o(k),document.documentElement.setAttribute("data-theme",k)}}catch{}},[]),M.useEffect(()=>{const N=x=>{d.current&&!d.current.contains(x.target)&&u(!1)};return document.addEventListener("mousedown",N),()=>document.removeEventListener("mousedown",N)},[]);const m=()=>{const N=s==="dark"?"light":"dark";o(N),J.set("ayoub_theme",N);try{document.documentElement.setAttribute("data-theme",N)}catch{}},v=[{id:"home",label:p.nav_home,icon:c.jsx(AN,{size:15})},{id:"store",label:p.nav_store,icon:c.jsx(VN,{size:15})},{id:"programming",label:p.nav_programming,icon:c.jsx(Lx,{size:15})},{id:"posts",label:p.nav_posts,icon:c.jsx(Bx,{size:15})},{id:"electronics",label:p.nav_electronics,icon:c.jsx(Ox,{size:15})}],T=[{code:"ku",name:"Kurdish",native:"کوردی (سەرەکی)"},{code:"ar",name:"Arabic",native:"العربية"},{code:"en",name:"English",native:"English"}],b=((C=T.find(N=>N.code===r))==null?void 0:C.native.split(" ")[0])||"کوردی";return c.jsxs("nav",{className:"glass","aria-label":"Main Navigation",style:{display:"flex",alignItems:"center",justifyContent:"space-between",gap:"10px",padding:"8px 16px",position:"sticky",top:"12px",zIndex:100},children:[c.jsxs("div",{className:"logo",onClick:()=>n("home"),style:{cursor:"pointer",display:"flex",alignItems:"center",gap:"4px",flexShrink:0},children:[c.jsx("span",{children:t}),c.jsx("i",{children:"."}),c.jsx("span",{children:"site"})]}),c.jsx("div",{style:{display:"flex",alignItems:"center",gap:"8px",overflowX:"auto",whiteSpace:"nowrap",scrollbarWidth:"none",msOverflowStyle:"none",WebkitOverflowScrolling:"touch",padding:"4px 2px",flex:1,justifyContent:"flex-start"},className:"no-scrollbar",children:c.jsxs("ul",{style:{display:"flex",alignItems:"center",gap:"6px",margin:0,padding:0,listStyle:"none",flexWrap:"nowrap"},children:[v.map(N=>{const x=e===N.id;return c.jsx("li",{style:{flexShrink:0},children:c.jsxs("button",{type:"button",onClick:()=>n(N.id),style:{background:x?"linear-gradient(135deg, var(--ice), var(--vio))":"transparent",color:x?"#05080f":"var(--muted)",border:"none",padding:"7px 13px",borderRadius:"10px",fontWeight:x?700:500,fontSize:"0.86rem",cursor:"pointer",display:"inline-flex",alignItems:"center",gap:"6px",transition:"all 0.2s",fontFamily:"inherit",whiteSpace:"nowrap"},children:[N.icon,c.jsx("span",{children:N.label})]})},N.id)}),e==="home"&&c.jsx("li",{style:{flexShrink:0},children:c.jsxs("a",{href:"#services",style:{fontSize:"0.86rem",color:"var(--muted)",padding:"7px 10px",borderRadius:"8px",display:"inline-flex",alignItems:"center",gap:"4px",whiteSpace:"nowrap"},children:[c.jsx(qp,{size:14,style:{color:"var(--ice)"}}),c.jsx("span",{children:r==="en"?"Services":r==="ar"?"الخدمات":"خزمەتگوزاری"})]})})]})}),c.jsxs("div",{style:{display:"flex",alignItems:"center",gap:"8px",flexShrink:0},children:[c.jsxs("div",{style:{position:"relative"},ref:d,children:[c.jsxs("button",{type:"button",onClick:()=>u(!l),style:{background:"rgba(255, 255, 255, 0.05)",border:"1px solid var(--line)",color:"var(--text)",cursor:"pointer",display:"flex",alignItems:"center",gap:"6px",padding:"6px 10px",borderRadius:"10px",fontSize:"0.8rem",fontWeight:600,fontFamily:"inherit",transition:"all 0.2s"},title:"گۆڕینی زمان / Language / تغيير اللغة",children:[c.jsx(kN,{size:14,style:{color:"var(--ice)"}}),c.jsx("span",{children:b}),c.jsx(jx,{size:12,style:{opacity:.7,transform:l?"rotate(180deg)":"none",transition:"transform 0.2s"}})]}),l&&c.jsx("div",{className:"glass",style:{position:"absolute",top:"calc(100% + 6px)",right:r==="en"?"auto":0,left:r==="en"?0:"auto",minWidth:"150px",borderRadius:"12px",padding:"6px",zIndex:1e3,boxShadow:"0 10px 30px rgba(0, 0, 0, 0.6)",border:"1px solid var(--line2)",display:"flex",flexDirection:"column",gap:"3px"},children:T.map(N=>{const x=N.code===r;return c.jsxs("button",{type:"button",onClick:()=>{i&&i(N.code),u(!1)},style:{background:x?"linear-gradient(135deg, var(--ice), var(--vio))":"transparent",color:x?"#05080f":"var(--text)",border:"none",borderRadius:"8px",padding:"7px 10px",fontSize:"0.82rem",fontWeight:x?700:500,cursor:"pointer",textAlign:N.code==="en"?"left":"right",fontFamily:"inherit",display:"flex",alignItems:"center",justifyContent:"space-between",transition:"all 0.15s"},children:[c.jsx("span",{children:N.native}),x&&c.jsx("span",{style:{fontSize:"0.7rem"},children:"✓"})]},N.code)})})]}),c.jsx("button",{type:"button",onClick:m,"aria-label":"Toggle theme",style:{background:"rgba(255, 255, 255, 0.05)",border:"1px solid var(--line)",color:"var(--text)",cursor:"pointer",display:"flex",alignItems:"center",padding:"7px 9px",borderRadius:"10px",transition:"color 0.2s"},title:s==="dark"?"دۆخی ڕووناک":"دۆخی تاریک",children:s==="dark"?c.jsx(ON,{size:16}):c.jsx(MN,{size:16})})]})]})},$N=({siteName:t,subtitle:e,lang:n="ku"})=>{const r=Yt[n]||Yt.ku;return c.jsxs("header",{className:"hero",children:[c.jsxs("div",{children:[c.jsx("h1",{children:n==="en"?c.jsxs(c.Fragment,{children:["Transforming ideas into digital reality with ",c.jsx("b",{children:t})]}):n==="ar"?c.jsxs(c.Fragment,{children:["نحوّل أفكارك إلى أنظمة ذكية متطورة مع ",c.jsx("b",{children:t})]}):c.jsxs(c.Fragment,{children:["بیرۆکەکانت دەکەم بە سیستمێکی کارا لەگەڵ ",c.jsx("b",{children:t})]})}),c.jsx("p",{className:"lead",children:n==="ku"&&e?e:r.hero_desc}),c.jsxs("div",{className:"btns",children:[c.jsx("a",{className:"btn pri",href:"#services",children:r.hero_btn_services}),c.jsx("a",{className:"btn",href:"https://t.me/amin_rst00",target:"_blank",rel:"noopener noreferrer",children:r.hero_btn_contact})]})]}),c.jsxs("div",{className:"code glass","aria-hidden":"true",children:[c.jsxs("div",{className:"bar",children:[c.jsx("span",{}),c.jsx("span",{}),c.jsx("span",{}),c.jsx("em",{children:"ayoubi.js"})]}),c.jsxs("pre",{children:[c.jsxs("span",{className:"l",style:{animationDelay:"0.2s"},children:[c.jsx("span",{className:"kw",children:"const"})," platform = ",c.jsxs("span",{className:"str",children:['"',t,'.site"']}),";"]}),c.jsxs("span",{className:"l",style:{animationDelay:"0.4s"},children:[c.jsx("span",{className:"kw",children:"const"})," status = ",c.jsx("span",{className:"str",children:'"Online 2026"'}),";"]}),c.jsxs("span",{className:"l",style:{animationDelay:"0.6s"},children:[c.jsx("span",{className:"fn",children:"launch"}),"(","{"," services: ",c.jsx("span",{className:"kw",children:"true"})," ","}",");"]}),c.jsx("span",{className:"l",style:{animationDelay:"0.8s"},children:c.jsx("span",{className:"cm",children:"// Fast, secure and innovative"})})]})]})]})},WN=({lang:t="ku"})=>{const e=i=>{const s=i.currentTarget,o=s.getBoundingClientRect();s.style.setProperty("--mx",`${i.clientX-o.left}px`),s.style.setProperty("--my",`${i.clientY-o.top}px`)},n={ku:{sectionTitle:"خزمەتگوزارییەکان",sectionDesc:"شەش بواری سەرەکی کە تێیاندا کار دەکەم بۆ بەهێزکردنی بیزنسەکەت.",items:[{id:"biz",span:"s4",title:"بازرگانی",desc:"پلانی بازرگانی، گەشەپێدانی بیزنس و ستراتیژی فرۆشتن، بۆ ئەوەی براندەکەت بە دروستی گەشە بکات.",icon:c.jsx("svg",{viewBox:"0 0 24 24","aria-hidden":"true",children:c.jsx("path",{d:"M3 20h18M6 16V9m6 7V5m6 11v-5"})})},{id:"web",span:"s2",title:"وێبسایت",desc:"خێرا، ڕێکخراو و گونجاو لەگەڵ هەموو شاشەکان بە نوێترین تەکنەلۆژیا.",icon:c.jsxs("svg",{viewBox:"0 0 24 24","aria-hidden":"true",children:[c.jsx("circle",{cx:"12",cy:"12",r:"9"}),c.jsx("path",{d:"M3 12h18M12 3c3 3 3 15 0 18M12 3c-3 3-3 15 0 18"})]})},{id:"app",span:"s2",title:"ئەپ",desc:"ئەپی مۆبایل و وێب بە ئەزموونێکی کارایی خێرا و مۆدێرن.",icon:c.jsxs("svg",{viewBox:"0 0 24 24","aria-hidden":"true",children:[c.jsx("rect",{x:"7",y:"2.5",width:"10",height:"19",rx:"2.5"}),c.jsx("path",{d:"M11 18.5h2"})]})},{id:"design",span:"s2",title:"دیزاینی وێنە",desc:"لۆگۆ، پۆستەر و ناسنامەی بینراوی براند بە کوالێتی بەرز.",icon:c.jsxs("svg",{viewBox:"0 0 24 24","aria-hidden":"true",children:[c.jsx("path",{d:"M12 3a9 9 0 1 0 0 18c1.5 0 2-1 1.5-2s0-2.5 1.5-2.5H17a4 4 0 0 0 4-4A9 9 0 0 0 12 3z"}),c.jsx("circle",{cx:"8",cy:"11",r:"1"}),c.jsx("circle",{cx:"12",cy:"7.5",r:"1"}),c.jsx("circle",{cx:"16",cy:"11",r:"1"})]})},{id:"video",span:"s2",title:"دیزاینی ڤیدیۆ",desc:"مۆنتاژی پیشەگەر بۆ ڕیکلام، کەمپەین و سۆشیاڵ میدیا.",icon:c.jsxs("svg",{viewBox:"0 0 24 24","aria-hidden":"true",children:[c.jsx("rect",{x:"3",y:"5",width:"18",height:"14",rx:"3"}),c.jsx("path",{d:"M10 9.5v5l4.5-2.5z"})]})},{id:"ai",span:"s2",title:"سیستمە دەستکردەکان",desc:"زیرەکی دەستکرد بۆ ئۆتۆماتیککردنی کار و داتاکان.",icon:c.jsxs("svg",{viewBox:"0 0 24 24","aria-hidden":"true",children:[c.jsx("rect",{x:"6",y:"6",width:"12",height:"12",rx:"2"}),c.jsx("path",{d:"M9 2v4M15 2v4M9 18v4M15 18v4M2 9h4M2 15h4M18 9h4M18 15h4"})]})}]},ar:{sectionTitle:"خدماتنا الرئيسية",sectionDesc:"ستة مجالات تقنية وتجارية رئيسية نساعدك من خلالها على تنمية أعمالك.",items:[{id:"biz",span:"s4",title:"التجارة والأعمال",desc:"خطط الأعمال، استراتيجيات التسويق والنمو التجاري لضمان توسع علامتك التجارية.",icon:c.jsx("svg",{viewBox:"0 0 24 24","aria-hidden":"true",children:c.jsx("path",{d:"M3 20h18M6 16V9m6 7V5m6 11v-5"})})},{id:"web",span:"s2",title:"المواقع الإلكترونية",desc:"مواقع حديثة وسريعة ومتوافقة تماماً مع جميع الأجهزة والشاشات.",icon:c.jsxs("svg",{viewBox:"0 0 24 24","aria-hidden":"true",children:[c.jsx("circle",{cx:"12",cy:"12",r:"9"}),c.jsx("path",{d:"M3 12h18M12 3c3 3 3 15 0 18M12 3c-3 3-3 15 0 18"})]})},{id:"app",span:"s2",title:"تطبيقات الهواتف",desc:"تطبيقات هواتف ذكية لأندرويد وiOS بأداء فائق وتصميم عصري.",icon:c.jsxs("svg",{viewBox:"0 0 24 24","aria-hidden":"true",children:[c.jsx("rect",{x:"7",y:"2.5",width:"10",height:"19",rx:"2.5"}),c.jsx("path",{d:"M11 18.5h2"})]})},{id:"design",span:"s2",title:"تصميم الجرافيك",desc:"تصميم الشعارات، الهويات البصرية والمواد الدعائية الاحترافية.",icon:c.jsxs("svg",{viewBox:"0 0 24 24","aria-hidden":"true",children:[c.jsx("path",{d:"M12 3a9 9 0 1 0 0 18c1.5 0 2-1 1.5-2s0-2.5 1.5-2.5H17a4 4 0 0 0 4-4A9 9 0 0 0 12 3z"}),c.jsx("circle",{cx:"8",cy:"11",r:"1"}),c.jsx("circle",{cx:"12",cy:"7.5",r:"1"}),c.jsx("circle",{cx:"16",cy:"11",r:"1"})]})},{id:"video",span:"s2",title:"إنتاج الفيديو",desc:"مونتاج فيديو إعلاني وسينمائي لمنصات التواصل الاجتماعي.",icon:c.jsxs("svg",{viewBox:"0 0 24 24","aria-hidden":"true",children:[c.jsx("rect",{x:"3",y:"5",width:"18",height:"14",rx:"3"}),c.jsx("path",{d:"M10 9.5v5l4.5-2.5z"})]})},{id:"ai",span:"s2",title:"الأنظمة الذكية والأتمتة",desc:"دمج تقنيات الذكاء الاصطناعي وأتمتة العمليات اليومية.",icon:c.jsxs("svg",{viewBox:"0 0 24 24","aria-hidden":"true",children:[c.jsx("rect",{x:"6",y:"6",width:"12",height:"12",rx:"2"}),c.jsx("path",{d:"M9 2v4M15 2v4M9 18v4M15 18v4M2 9h4M2 15h4M18 9h4M18 15h4"})]})}]},en:{sectionTitle:"Our Core Services",sectionDesc:"Six specialized digital and business domains to elevate your projects.",items:[{id:"biz",span:"s4",title:"Business & Commerce",desc:"Strategic business planning, market development, and sales growth acceleration.",icon:c.jsx("svg",{viewBox:"0 0 24 24","aria-hidden":"true",children:c.jsx("path",{d:"M3 20h18M6 16V9m6 7V5m6 11v-5"})})},{id:"web",span:"s2",title:"Websites",desc:"Ultra-fast, responsive web platforms built with cutting-edge technologies.",icon:c.jsxs("svg",{viewBox:"0 0 24 24","aria-hidden":"true",children:[c.jsx("circle",{cx:"12",cy:"12",r:"9"}),c.jsx("path",{d:"M3 12h18M12 3c3 3 3 15 0 18M12 3c-3 3-3 15 0 18"})]})},{id:"app",span:"s2",title:"Mobile Apps",desc:"High-performance cross-platform mobile apps for iOS and Android.",icon:c.jsxs("svg",{viewBox:"0 0 24 24","aria-hidden":"true",children:[c.jsx("rect",{x:"7",y:"2.5",width:"10",height:"19",rx:"2.5"}),c.jsx("path",{d:"M11 18.5h2"})]})},{id:"design",span:"s2",title:"Visual Design",desc:"Brand identities, logos, marketing graphics, and custom visual assets.",icon:c.jsxs("svg",{viewBox:"0 0 24 24","aria-hidden":"true",children:[c.jsx("path",{d:"M12 3a9 9 0 1 0 0 18c1.5 0 2-1 1.5-2s0-2.5 1.5-2.5H17a4 4 0 0 0 4-4A9 9 0 0 0 12 3z"}),c.jsx("circle",{cx:"8",cy:"11",r:"1"}),c.jsx("circle",{cx:"12",cy:"7.5",r:"1"}),c.jsx("circle",{cx:"16",cy:"11",r:"1"})]})},{id:"video",span:"s2",title:"Video Production",desc:"Professional editing, commercial spots, and high-impact social media video.",icon:c.jsxs("svg",{viewBox:"0 0 24 24","aria-hidden":"true",children:[c.jsx("rect",{x:"3",y:"5",width:"18",height:"14",rx:"3"}),c.jsx("path",{d:"M10 9.5v5l4.5-2.5z"})]})},{id:"ai",span:"s2",title:"AI & Automation",desc:"Artificial intelligence integration and smart automated workflows.",icon:c.jsxs("svg",{viewBox:"0 0 24 24","aria-hidden":"true",children:[c.jsx("rect",{x:"6",y:"6",width:"12",height:"12",rx:"2"}),c.jsx("path",{d:"M9 2v4M15 2v4M9 18v4M15 18v4M2 9h4M2 15h4M18 9h4M18 15h4"})]})}]}},r=n[t]||n.ku;return c.jsxs("section",{id:"services",children:[c.jsxs("div",{className:"head rv in",children:[c.jsx("h2",{children:r.sectionTitle}),c.jsx("p",{children:r.sectionDesc})]}),c.jsx("div",{className:"bento",children:r.items.map((i,s)=>c.jsxs("article",{className:`t glass ${i.span} rv in`,style:{"--d":`${s%3*.1}s`},onPointerMove:e,children:[i.icon,c.jsx("h3",{children:i.title}),c.jsx("p",{children:i.desc})]},i.id))})]})},HN=({lang:t="ku"})=>{const e={ku:{title:"دەربارەی ئەیوبی",desc:"لە بواری بازرگانی و تەکنەلۆژیا کار دەکەم. بازرگانی و دروستکردنی ئەپ و وێبسایت و دیزاین لە یەک شوێن کۆ دەکەمەوە، تا پڕۆژەکەت لە بیرۆکەوە تا سەرکەوتن یەک ڕێچکەی سەردەمیانە بگرێت.",chips:["بازرگانی","وێبسایت","ئەپڵیکەیشن","دیزاینی وێنە","مۆنتاژی ڤیدیۆ","زیرەکی دەستکرد"]},ar:{title:"حول منصة أيوبي",desc:"نعمل في مجالات التجارة والتكنولوجيا والحلول الرقمية المتكاملة. نجمع بين بناء المواقع والتطبيقات والتصميم العصري، لتحويل فكرتك إلى مشروع ناجح على أرض الواقع.",chips:["التجارة","المواقع","التطبيقات","التصميم","الفيديو","الذكاء الاصطناعي"]},en:{title:"About Ayoubi",desc:"Specializing in commerce, technology, and end-to-end digital experiences. We bridge strategy, engineering, and visual design to bring your boldest ideas into production.",chips:["Commerce","Websites","Mobile Apps","Visual Design","Video Production","AI Systems"]}}[t]||{title:"دەربارەی ئەیوبی",desc:"لە بواری بازرگانی و تەکنەلۆژیا کار دەکەم.",chips:["بازرگانی","وێبسایت","ئەپڵیکەیشن"]};return c.jsx("section",{id:"about",children:c.jsxs("div",{className:"about glass rv in",children:[c.jsxs("div",{children:[c.jsx("div",{className:"head",style:{margin:"0 0 14px"},children:c.jsx("h2",{children:e.title})}),c.jsx("p",{children:e.desc})]}),c.jsx("div",{className:"chips",children:e.chips.map(n=>c.jsx("span",{children:n},n))})]})})},Hx=({url:t,backupUrl:e,alt:n="",style:r,className:i})=>{const s=Cx(t),[o,l]=M.useState(0),[u,d]=M.useState(!1),[p,m]=M.useState(!1),[v,T]=M.useState(!1),[b,C]=M.useState(!1);if(!s||t.startsWith("data:image/"))return c.jsxs(c.Fragment,{children:[c.jsxs("div",{style:{position:"relative",overflow:"hidden",borderRadius:"14px",marginTop:"12px",background:"rgba(0, 0, 0, 0.25)",border:"1px solid var(--line)"},children:[c.jsx("img",{src:t,alt:n,loading:"lazy",decoding:"async",style:{maxWidth:"100%",width:"100%",maxHeight:"560px",borderRadius:"13px",display:"block",objectFit:"contain",...r},className:i,onClick:()=>T(!0)}),c.jsx("button",{type:"button",onClick:()=>T(!0),style:{position:"absolute",top:"10px",left:"10px",background:"rgba(6, 9, 18, 0.75)",color:"var(--text)",border:"1px solid var(--line2)",borderRadius:"8px",padding:"6px",cursor:"pointer",display:"flex",alignItems:"center",backdropFilter:"blur(6px)"},title:"گەورەکردن",children:c.jsx(Hh,{size:14})})]}),v&&c.jsxs("div",{onClick:()=>T(!1),style:{position:"fixed",inset:0,zIndex:99999,background:"rgba(0, 0, 0, 0.92)",backdropFilter:"blur(10px)",display:"flex",alignItems:"center",justifyContent:"center",padding:"20px",cursor:"zoom-out"},children:[c.jsx("button",{type:"button",onClick:()=>T(!1),style:{position:"absolute",top:"20px",right:"20px",background:"rgba(255, 255, 255, 0.1)",color:"#fff",border:"none",borderRadius:"50%",width:"40px",height:"40px",display:"flex",alignItems:"center",justifyContent:"center",cursor:"pointer"},children:c.jsx(Au,{size:20})}),c.jsx("img",{src:t,alt:n,style:{maxWidth:"94vw",maxHeight:"92vh",objectFit:"contain",borderRadius:"12px",boxShadow:"0 25px 60px rgba(0,0,0,0.8)"}})]})]});const N=M.useMemo(()=>[`https://drive.google.com/thumbnail?id=${s}&sz=w1600`,`https://wsrv.nl/?url=drive.google.com/uc?id=${s}&output=webp`,`https://images.weserv.nl/?url=drive.google.com/uc?id=${s}`,`https://lh3.googleusercontent.com/d/${s}=s1600`,`https://drive.google.com/uc?export=view&id=${s}`],[s]);let x=N[o]||N[0];u&&e&&(x=e);const I=()=>{o<N.length-1?l(k=>k+1):e&&!u?d(!0):m(!0)};return p?c.jsxs("div",{style:{position:"relative",marginTop:"12px",borderRadius:"14px",overflow:"hidden",border:"1px solid var(--line)",background:"#060912"},children:[c.jsx("iframe",{src:`https://drive.google.com/file/d/${s}/preview`,style:{width:"100%",height:"420px",border:"none",display:"block",backgroundColor:"#060912"},title:n||"Google Drive File",allow:"autoplay"}),c.jsxs("a",{href:`https://drive.google.com/file/d/${s}/view?usp=sharing`,target:"_blank",rel:"noopener noreferrer",style:{position:"absolute",bottom:"12px",right:"12px",background:"rgba(6, 9, 18, 0.88)",color:"var(--text)",border:"1px solid var(--line2)",borderRadius:"8px",padding:"5px 12px",fontSize:"0.78rem",display:"inline-flex",alignItems:"center",gap:"6px",textDecoration:"none",backdropFilter:"blur(8px)"},children:[c.jsx(_v,{size:13}),c.jsx("span",{children:"کردنەوە لە گووگڵ درایڤ"})]})]}):c.jsxs(c.Fragment,{children:[c.jsxs("div",{style:{position:"relative",overflow:"hidden",borderRadius:"14px",marginTop:"12px",background:"rgba(0, 0, 0, 0.25)",border:"1px solid var(--line)",minHeight:b?"auto":"180px"},children:[!b&&c.jsx("div",{style:{position:"absolute",inset:0,background:"linear-gradient(90deg, rgba(255,255,255,0.02) 25%, rgba(255,255,255,0.06) 50%, rgba(255,255,255,0.02) 75%)",backgroundSize:"200% 100%",animation:"loadingShimmer 1.8s infinite"}}),c.jsx("img",{src:x,alt:n,loading:"lazy",decoding:"async",referrerPolicy:"no-referrer",onError:I,onLoad:()=>C(!0),style:{maxWidth:"100%",width:"100%",maxHeight:"560px",borderRadius:"13px",display:"block",objectFit:"contain",cursor:"zoom-in",opacity:b?1:.8,transition:"opacity 0.25s",...r},className:i,onClick:()=>T(!0)}),c.jsx("button",{type:"button",onClick:()=>T(!0),style:{position:"absolute",top:"10px",left:"10px",background:"rgba(6, 9, 18, 0.75)",color:"var(--text)",border:"1px solid var(--line2)",borderRadius:"8px",padding:"6px",cursor:"pointer",display:"flex",alignItems:"center",backdropFilter:"blur(6px)"},title:"گەورەکردن",children:c.jsx(Hh,{size:14})}),c.jsxs("a",{href:`https://drive.google.com/file/d/${s}/view?usp=sharing`,target:"_blank",rel:"noopener noreferrer",style:{position:"absolute",bottom:"10px",right:"10px",background:"rgba(6, 9, 18, 0.82)",color:"var(--text)",border:"1px solid var(--line2)",borderRadius:"8px",padding:"4px 10px",fontSize:"0.74rem",display:"inline-flex",alignItems:"center",gap:"5px",textDecoration:"none",backdropFilter:"blur(6px)"},children:[c.jsx(_v,{size:12}),c.jsx("span",{children:"گووگڵ درایڤ"})]})]}),v&&c.jsxs("div",{onClick:()=>T(!1),style:{position:"fixed",inset:0,zIndex:99999,background:"rgba(0, 0, 0, 0.92)",backdropFilter:"blur(10px)",display:"flex",alignItems:"center",justifyContent:"center",padding:"20px",cursor:"zoom-out"},children:[c.jsx("button",{type:"button",onClick:()=>T(!1),style:{position:"absolute",top:"20px",right:"20px",background:"rgba(255, 255, 255, 0.1)",color:"#fff",border:"none",borderRadius:"50%",width:"40px",height:"40px",display:"flex",alignItems:"center",justifyContent:"center",cursor:"pointer"},children:c.jsx(Au,{size:20})}),c.jsx("img",{src:x,alt:n,referrerPolicy:"no-referrer",style:{maxWidth:"94vw",maxHeight:"92vh",objectFit:"contain",borderRadius:"12px",boxShadow:"0 25px 60px rgba(0,0,0,0.8)"}})]})]})},qx=({post:t,lang:e="ku",onOpenModal:n})=>{const r=Yt[e]||Yt.ku,i=Px(t.t,e),[s,o]=M.useState(()=>J.get(`liked_${t.id}`)==="1"),[l,u]=M.useState(t.likes||0),[d,p]=M.useState(!1);M.useEffect(()=>{typeof t.likes=="number"&&u(t.likes)},[t.likes]),M.useEffect(()=>{dN(t.id)},[t.id]);const[m,v]=M.useState(!1),[T,b]=M.useState(!1),[C,N]=M.useState(!1),x=async()=>{if(d)return;p(!0);const _=!s;o(_),u(E=>Math.max(0,E+(_?1:-1)));try{await cN(t.id)}catch(E){console.debug("Like error:",E)}finally{p(!1)}},I=async()=>{const _=Oh(t.id);let E=!1;if(typeof navigator<"u"&&navigator.share)try{await navigator.share({title:t.title||(e==="en"?"Ayoubi Post":"پۆستی ئەیوبی"),text:t.text?t.text.length>120?t.text.slice(0,117)+"...":t.text:"",url:_}),E=!0}catch{}if(!E&&typeof navigator<"u"&&navigator.clipboard)try{await navigator.clipboard.writeText(_),N(!0),setTimeout(()=>N(!1),2600)}catch{try{window.prompt(r.post_share_copied,_)}catch{}}else E&&(N(!0),setTimeout(()=>N(!1),2600))},k=()=>{!t.text||typeof navigator>"u"||(navigator.clipboard.writeText(t.text),b(!0),setTimeout(()=>b(!1),2e3))},D=/^(https:|data:image\/)/.test(t.url||""),O=(t.text||"").split(`
`).length>8,w=Oh(t.id),g=`https://wa.me/?text=${encodeURIComponent(`سەیری ئەم پۆستەی ئەیوبی بکە:
${t.title||""}
${w}`)}`;return c.jsxs("article",{id:`post-${t.id}`,className:"post glass rv in",style:{padding:"20px 24px",borderRadius:"20px",border:"1px solid var(--line)",marginBottom:"20px",transition:"all 0.3s ease",position:"relative",background:"rgba(255, 255, 255, 0.035)"},children:[c.jsxs("div",{style:{display:"flex",justifyContent:"space-between",alignItems:"center",flexWrap:"wrap",gap:"12px",marginBottom:"14px",paddingBottom:"12px",borderBottom:"1px solid var(--line)"},children:[c.jsxs("div",{style:{display:"flex",alignItems:"center",gap:"12px"},children:[c.jsx("div",{style:{width:"42px",height:"42px",borderRadius:"50%",background:"linear-gradient(135deg, var(--ice), var(--vio))",display:"flex",alignItems:"center",justifyContent:"center",fontWeight:800,fontSize:"1.1rem",color:"#05080f",boxShadow:"0 0 14px rgba(94, 200, 255, 0.35)",flexShrink:0},children:"A"}),c.jsxs("div",{children:[c.jsxs("div",{style:{display:"flex",alignItems:"center",gap:"6px"},children:[c.jsx("span",{style:{fontWeight:700,fontSize:"0.98rem",color:"var(--text)"},children:"ئەیوبی | Ayoubi"}),c.jsx(TN,{size:15,fill:"var(--ice)",color:"#0b1020"})]}),c.jsxs("div",{style:{display:"flex",alignItems:"center",gap:"8px",fontSize:"0.78rem",color:"var(--muted)"},children:[c.jsx("span",{children:"@ayoubi"}),t.category&&t.category!=="general"&&c.jsxs("span",{style:{fontSize:"0.72rem",padding:"1px 6px",borderRadius:"4px",background:"rgba(94, 200, 255, 0.1)",color:"var(--ice)",fontWeight:600},children:["#",t.category==="programming"?e==="en"?"Programming":"بەرنامەسازی":t.category==="electronics"?e==="en"?"Electronics":"ئەلیکترۆن":e==="en"?"Posts":"پۆستەکان"]})]})]})]}),c.jsxs("div",{style:{display:"flex",alignItems:"center",gap:"10px"},children:[(i.date||i.time)&&c.jsxs("div",{style:{display:"inline-flex",alignItems:"center",gap:"8px",padding:"4px 10px",borderRadius:"8px",background:"rgba(255, 255, 255, 0.04)",border:"1px solid var(--line2)",fontSize:"0.76rem",color:"var(--muted)",flexWrap:"wrap"},children:[i.date&&c.jsxs("span",{style:{display:"inline-flex",alignItems:"center",gap:"4px"},children:[c.jsx(zh,{size:12,style:{color:"var(--ice)"}}),c.jsx("span",{children:i.date})]}),i.time&&c.jsxs("span",{style:{display:"inline-flex",alignItems:"center",gap:"4px"},children:[c.jsx(Bh,{size:12,style:{color:"var(--vio)"}}),c.jsx("span",{children:i.time})]})]}),n&&c.jsx("button",{type:"button",onClick:()=>n(t),title:"کردنەوەی پۆست لە مۆداڵی تایبەت",style:{background:"rgba(255, 255, 255, 0.05)",border:"1px solid var(--line2)",borderRadius:"8px",padding:"5px",color:"var(--muted)",cursor:"pointer",display:"flex",alignItems:"center",justifyContent:"center"},children:c.jsx(Hh,{size:14})})]})]}),t.title&&c.jsx("h3",{onClick:()=>n&&n(t),style:{fontSize:"1.18rem",fontWeight:700,margin:"0 0 10px",color:"var(--text)",lineHeight:1.45,cursor:n?"pointer":"default"},children:t.title}),t.type==="code"?c.jsxs("div",{className:`cb ${m?"open":""}`,style:{position:"relative",marginTop:"8px"},children:[c.jsxs("div",{style:{display:"flex",justifyContent:"space-between",alignItems:"center",padding:"6px 14px",background:"rgba(255, 255, 255, 0.04)",borderBottom:"1px solid var(--line)",fontSize:"0.75rem",color:"var(--muted)"},children:[c.jsx("span",{children:r.code_snippet}),c.jsxs("button",{type:"button",onClick:k,style:{background:"transparent",border:"none",color:T?"var(--s)":"var(--ice)",cursor:"pointer",display:"inline-flex",alignItems:"center",gap:"4px",fontSize:"0.75rem"},children:[T?c.jsx(Uh,{size:13}):c.jsx(Vx,{size:13}),T?r.copied:r.copy_code]})]}),c.jsx("pre",{children:c.jsx("code",{children:t.text})}),O&&c.jsxs("button",{type:"button",className:"more",onClick:()=>v(!m),style:{display:"flex",alignItems:"center",justifyContent:"center",gap:"6px"},children:[m?c.jsx(IN,{size:15}):c.jsx(jx,{size:15}),m?r.read_less:r.read_more]})]}):c.jsxs(c.Fragment,{children:[t.text&&c.jsx("p",{style:{fontSize:"0.94rem",lineHeight:1.85,color:"var(--text)",margin:"0 0 12px",whiteSpace:"pre-wrap",wordBreak:"break-word"},children:t.text}),t.type==="image"&&D&&t.url&&c.jsx("div",{style:{marginTop:"12px",borderRadius:"14px",overflow:"hidden",cursor:n?"pointer":"default"},onClick:()=>n&&n(t),children:c.jsx(Hx,{url:t.url,backupUrl:t.backupUrl,alt:t.title||""})}),t.type==="video"&&D&&t.url&&(()=>{const _=Cx(t.url);return _?c.jsx("div",{style:{marginTop:"12px",width:"100%",position:"relative",overflow:"hidden",borderRadius:"14px",aspectRatio:"16/9",background:"rgba(0,0,0,0.4)",border:"1px solid var(--line)"},children:c.jsx("iframe",{src:`https://drive.google.com/file/d/${_}/preview`,style:{width:"100%",height:"100%",border:"none"},allow:"autoplay; encrypted-media",allowFullScreen:!0,title:t.title||"Video"})}):c.jsx("div",{style:{marginTop:"12px"},children:c.jsx("video",{src:t.url,controls:!0,preload:"metadata",playsInline:!0,style:{maxWidth:"100%",borderRadius:"14px",display:"block",border:"1px solid var(--line)"}})})})()]}),c.jsxs("div",{style:{marginTop:"16px",paddingTop:"12px",borderTop:"1px solid var(--line)",display:"flex",justifyContent:"space-between",alignItems:"center",flexWrap:"wrap",gap:"10px"},children:[c.jsxs("div",{style:{display:"flex",alignItems:"center",gap:"12px"},children:[c.jsxs("button",{type:"button",onClick:x,disabled:d,title:r.post_like,style:{background:s?"rgba(255, 75, 110, 0.16)":"rgba(255, 255, 255, 0.04)",border:s?"1px solid rgba(255, 75, 110, 0.5)":"1px solid var(--line2)",color:s?"#ff4b6e":"var(--muted)",borderRadius:"10px",padding:"6px 12px",cursor:"pointer",display:"inline-flex",alignItems:"center",gap:"6px",fontSize:"0.84rem",fontWeight:600,fontFamily:"inherit",transition:"all 0.2s cubic-bezier(0.34, 1.56, 0.64, 1)",transform:s?"scale(1.04)":"scale(1)"},children:[c.jsx(Fx,{size:16,fill:s?"#ff4b6e":"transparent"}),c.jsx("span",{style:{direction:"ltr",fontVariantNumeric:"tabular-nums"},children:l})]}),c.jsxs("div",{title:`${r.post_views}: ${t.views||0}`,style:{display:"inline-flex",alignItems:"center",gap:"5px",fontSize:"0.82rem",color:"var(--muted)",padding:"5px 8px",borderRadius:"6px",background:"rgba(255, 255, 255, 0.02)"},children:[c.jsx($h,{size:15,style:{color:"var(--ice)",opacity:.85}}),c.jsx("span",{style:{direction:"ltr",fontVariantNumeric:"tabular-nums"},children:t.views||0})]}),c.jsxs("a",{href:g,target:"_blank",rel:"noopener noreferrer",title:"شەیرکردن لە واتسئاپ",style:{background:"rgba(37, 211, 102, 0.08)",border:"1px solid rgba(37, 211, 102, 0.25)",color:"#25D366",borderRadius:"8px",padding:"5px 10px",fontSize:"0.78rem",display:"inline-flex",alignItems:"center",gap:"5px",textDecoration:"none"},children:[c.jsx(jN,{size:14}),c.jsx("span",{children:"واتسئاپ"})]})]}),c.jsxs("button",{type:"button",onClick:I,title:r.post_share,style:{background:C?"rgba(158, 230, 181, 0.18)":"rgba(255, 255, 255, 0.05)",border:C?"1px solid var(--s)":"1px solid var(--line2)",color:C?"var(--s)":"var(--text)",borderRadius:"10px",padding:"6px 14px",cursor:"pointer",display:"inline-flex",alignItems:"center",gap:"6px",fontSize:"0.82rem",fontWeight:600,fontFamily:"inherit",transition:"all 0.2s ease"},children:[C?c.jsx(Uh,{size:15,style:{color:"var(--s)"}}):c.jsx(Wx,{size:15,style:{color:"var(--ice)"}}),c.jsx("span",{children:C?r.post_share_copied:r.post_share})]})]})]})},qN=({posts:t,lang:e="ku",onOpenModal:n})=>{const r=Yt[e]||Yt.ku,i=t.filter(s=>!s.category||s.category==="general");return!i||i.length===0?null:c.jsxs("section",{id:"posts",children:[c.jsxs("div",{className:"head rv in",children:[c.jsx("h2",{children:r.posts_feed_title}),c.jsx("p",{children:r.posts_feed_desc})]}),c.jsx("div",{id:"plist",children:i.map(s=>c.jsx(qx,{post:s,lang:e,onOpenModal:n},s.id))})]})},KN=({lang:t="ku"})=>{const e={ku:{title:"پڕۆژەیەکت هەیە؟",desc:"باسی بیرۆکەکەم بۆ بکە، با پێکەوە دروستی بکەین بە بەرزترین کوالێتی.",btn:"پەیوەندی لە تێلێگرام"},ar:{title:"هل لديك فكرة مشروع؟",desc:"شاركنا فكرتك، ولنبدأ في بنائها معاً بأعلى معايير الإتقان والتطور.",btn:"تواصل عبر تيليجرام"},en:{title:"Have a Project in Mind?",desc:"Tell us about your vision, and let's craft an exceptional digital experience together.",btn:"Chat on Telegram"}}[t]||{title:"پڕۆژەیەکت هەیە؟",desc:"باسی بیرۆکەکەم بۆ بکە.",btn:"پەیوەندی لە تێلێگرام"};return c.jsx("section",{id:"contact",children:c.jsxs("div",{className:"cta glass rv in",children:[c.jsx("h2",{children:e.title}),c.jsx("p",{children:e.desc}),c.jsx("a",{className:"btn pri",href:"https://t.me/amin_rst00",target:"_blank",rel:"noopener noreferrer",children:e.btn})]})})},GN=({stats:t,siteName:e,onOpenAdmin:n,lang:r="ku"})=>{const i=new Intl.NumberFormat("en-US"),s=Yt[r]||Yt.ku,o=t.total.opens>0||t.total.unique>0||t.today.unique>0;return c.jsxs("footer",{children:[o&&c.jsxs("div",{className:"stats",children:[c.jsxs("div",{className:"glass",children:[c.jsx("b",{children:i.format(t.total.unique||0)}),c.jsx("small",{children:s.stats_unique})]}),c.jsxs("div",{className:"glass",children:[c.jsx("b",{children:i.format(t.today.unique||0)}),c.jsx("small",{children:s.stats_today})]}),c.jsxs("div",{className:"glass",children:[c.jsx("b",{children:i.format(t.total.opens||0)}),c.jsx("small",{children:s.stats_opens})]})]}),c.jsxs("p",{id:"yr",style:{marginTop:"6px",padding:"24px 10px",userSelect:"none",color:"var(--muted)",fontSize:"0.86rem"},children:["©"," ",c.jsx("span",{onClick:l=>{l.stopPropagation(),n()},style:{cursor:"pointer",transition:"color 0.2s",fontWeight:600,display:"inline-block"},className:"secret-admin-trigger",title:"2026",children:"2026"})," ",e," - ",s.copyright]})]})},_l=`<!DOCTYPE html>
<html>
<head>
  <style>
    body {
      font-family: system-ui, sans-serif;
      display: flex;
      justify-content: center;
      align-items: center;
      min-height: 85vh;
      margin: 0;
      background: linear-gradient(135deg, #0b1020, #141b36);
      color: #e8ecfa;
    }
    .card {
      background: rgba(255, 255, 255, 0.06);
      border: 1px solid rgba(255, 255, 255, 0.15);
      border-radius: 18px;
      padding: 30px;
      text-align: center;
      box-shadow: 0 20px 40px rgba(0,0,0,0.5);
      backdrop-filter: blur(10px);
      max-width: 320px;
    }
    h2 { color: #5ec8ff; margin-bottom: 8px; }
    p { color: #8b94b5; font-size: 0.95rem; }
    button {
      background: linear-gradient(135deg, #5ec8ff, #7b6dff);
      color: #05080f;
      border: none;
      padding: 10px 22px;
      border-radius: 10px;
      font-weight: 700;
      cursor: pointer;
      margin-top: 14px;
      transition: transform 0.2s;
    }
    button:hover { transform: scale(1.05); }
  </style>
</head>
<body>
  <div class="card">
    <h2>سڵاو لە Ayoubi!</h2>
    <p>ئەمە ڕەنکەری ڕاستەوخۆی HTML و CSS و JavaScript ـە.</p>
    <button onclick="testClick()">کلیک لێرە بکە</button>
  </div>

  <script>
    function testClick() {
      alert("دەستخۆش! کۆدەکەت بە سەرکەوتوویی لە براوسەردا کاری کرد ✨");
      console.log("دوگمەکە لە لایەن بەکارهێنەرەوە داگیرا.");
    }
  <\/script>
</body>
</html>`,Iv=`# تاقیکردنەوەی خێرای کۆدی پایتۆن لە وێبگەڕەکەتدا
def calculate_growth(initial, rate, years):
    print("--- ژمێریاری گەشەی بیزنس لەگەڵ Ayoubi ---")
    total = initial
    for yr in range(1, years + 1):
        profit = round(total * rate, 2)
        total = round(total + profit, 2)
        print("ساڵی " + str(yr) + ": قازانج = " + str(profit) + "$ | کۆی گشتی = " + str(total) + "$")
    return total

print("دەستپێکردنی بەرنامەی پایتۆن...")
final_sum = calculate_growth(1500, 0.20, 5)
print("ئەنجامی کۆتایی: " + str(final_sum) + " USD")
`,yd=({initialTab:t="html"})=>{const[e,n]=M.useState(t);M.useEffect(()=>{t&&n(t)},[t]);const[r,i]=M.useState(_l),[s,o]=M.useState(_l),[l,u]=M.useState([]),[d,p]=M.useState(!1),[m,v]=M.useState(Iv),[T,b]=M.useState(""),[C,N]=M.useState(!1),[x,I]=M.useState("js"),[k,D]=M.useState("xor"),[V,O]=M.useState("ayoubi-secret-2026"),[w,g]=M.useState('console.log("پارێزراوە لە لایەن ئەیوبی!");'),[_,E]=M.useState(""),[A,R]=M.useState(!1),S=()=>{u([]);const ee=`
      <script>
        (function() {
          var oldLog = console.log;
          console.log = function(...args) {
            window.parent.postMessage({ type: 'HTML_CONSOLE', text: args.join(' ') }, '*');
            oldLog.apply(console, args);
          };
        })();
      <\/script>
    `,F=r.includes("<head>")?r.replace("<head>",`<head>${ee}`):`${ee}${r}`;o(F)};M.useEffect(()=>{const ee=F=>{F.data&&F.data.type==="HTML_CONSOLE"&&u(W=>[...W,String(F.data.text)])};return window.addEventListener("message",ee),()=>window.removeEventListener("message",ee)},[]);const Je=async()=>{N(!0),b(`لە کارکردندایە...
`),await new Promise(ee=>setTimeout(ee,250));try{const ee=m.split(`
`);let F="";const W={print:(...de)=>{F+=de.join(" ")+`
`},range:(de,Le,ze=1)=>{const Ze=[],pn=Le===void 0?0:de,js=Le===void 0?de:Le;for(let Ke=pn;Ke<js;Ke+=ze)Ze.push(Ke);return Ze},len:de=>de&&de.length||0,int:de=>parseInt(String(de),10),float:de=>parseFloat(String(de)),str:de=>String(de),round:(de,Le=0)=>Number(de.toFixed(Le))};let K=m.replace(/def\s+([a-zA-Z_]\w*)\s*\((.*?)\):/g,"function $1($2) {").replace(/for\s+([a-zA-Z_]\w*)\s+in\s+range\((.*?)\):/g,"for (let $1 of range($2)) {").replace(/for\s+([a-zA-Z_]\w*)\s+in\s+([a-zA-Z_]\w*):/g,"for (let $1 of $2) {").replace(/if\s+(.*?):/g,"if ($1) {").replace(/elif\s+(.*?):/g,"} else if ($1) {").replace(/else:/g,"} else {").replace(/print\s*\((.*?)\)/g,"print($1)").replace(/f"([^"]*)"/g,(de,Le)=>"`"+Le.replace(/{([^}]+)}/g,"${$1}")+"`").replace(/f'([^']*)'/g,(de,Le)=>"`"+Le.replace(/{([^}]+)}/g,"${$1}")+"`");const ce=(K.match(/{/g)||[]).length,se=(K.match(/}/g)||[]).length;ce>se&&(K+=`
`+"}".repeat(ce-se)),new Function("print","range","len","int","float","str","round",`"use strict";
try {
${K}
} catch(err) { print("[هەڵەی پایتۆن]: " + err.message); }`)(W.print,W.range,W.len,W.int,W.float,W.str,W.round),b(F||"کۆدەکە بە سەرکەوتوویی تەواو بوو بێ دەرئەنجامی print.")}catch(ee){b(`[هەڵەی شیکردنەوەی پایتۆن]: ${ee instanceof Error?ee.message:String(ee)}`)}finally{N(!1)}},_t=()=>{if(!w.trim()){E("// تکایە کۆدێک بنووسە بۆ ئینکریپتکردن");return}const ee=V||"ayoubi_key";if(k==="xor"){const F=[];for(let K=0;K<w.length;K++){const ce=w.charCodeAt(K),se=ee.charCodeAt(K%ee.length);F.push(ce^se)}const W=F.map(K=>K.toString(16).padStart(2,"0")).join("");if(x==="js"||x==="html")E(`// Protected with Ayoubi XOR Encryption
(function(){
  const _h = "${W}";
  const _k = "${ee}";
  let _s = "";
  for (let i = 0; i < _h.length; i += 2) {
    const b = parseInt(_h.substr(i, 2), 16);
    _s += String.fromCharCode(b ^ _k.charCodeAt((i / 2) % _k.length));
  }
  new Function(_s)();
})();`);else if(x==="python")E(`# Protected with Ayoubi Python XOR Encryption
_h = "${W}"
_k = "${ee}"
_b = bytes.fromhex(_h)
_s = "".join([chr(b ^ ord(_k[i % len(_k)])) for i, b in enumerate(_b)])
exec(_s)`);else if(x==="php")E(`<?php
// Protected with Ayoubi PHP XOR Encryption
$_h = "${W}";
$_k = "${ee}";
$_b = hex2bin($_h);
$_s = "";
for ($i = 0; $i < strlen($_b); $i++) {
  $_s .= chr(ord($_b[$i]) ^ ord($_k[$i % strlen($_k)]));
}
eval($_s);
?>`);else{const K=F.map(ce=>`0x${ce.toString(16).padStart(2,"0")}`).join(", ");E(`// Protected C/C++/C# Byte Array
const unsigned char encrypted_payload[] = { ${K} };
const char key[] = "${ee}";
// Length: ${F.length} bytes
// Decrypt logic: payload[i] ^ key[i % sizeof(key)]`)}}else if(k==="base64"){const F=btoa(unescape(encodeURIComponent(w)));E(x==="js"||x==="html"?`// Protected with Ayoubi Base64 Wrapper
(function(){
  const _d = "${F}";
  eval(decodeURIComponent(escape(atob(_d))));
})();`:x==="python"?`# Protected with Ayoubi Base64 Python Runner
import base64
_d = "${F}"
exec(base64.b64decode(_d).decode('utf-8'))`:x==="php"?`<?php
// Protected with Ayoubi PHP Base64 Runner
eval(base64_decode("${F}"));
?>`:`// Base64 Payload
const char* b64_payload = "${F}";`)}else if(k==="hex"){let F="";for(let W=0;W<w.length;W++){const K=w.charCodeAt(W).toString(16).padStart(2,"0");F+=`\\x${K}`}E(x==="js"||x==="html"?`// Protected with Ayoubi Hex Obfuscator
eval("${F}");`:x==="python"?`# Protected with Ayoubi Python Hex Runner
exec(b"${F}".decode('unicode_escape'))`:`"${F}"`)}else{const W=btoa(unescape(encodeURIComponent(w))).split("").reverse().join("");E(x==="js"||x==="html"?`// Protected with Ayoubi Multi-layer Armor
(function(_0x1a){
  const _0x2b = _0x1a.split('').reverse().join('');
  const _0x3c = decodeURIComponent(escape(atob(_0x2b)));
  (new Function(_0x3c))();
})("${W}");`:x==="python"?`# Protected with Ayoubi Multi-layer Python Armor
import base64
_0x1a = "${W}"
exec(base64.b64decode(_0x1a[::-1]).decode('utf-8'))`:x==="php"?`<?php
$_0x1a = "${W}";
eval(base64_decode(strrev($_0x1a)));
?>`:`// Multi-layer Obfuscated String
"${W}"`)}},fn=()=>{_&&(navigator.clipboard.writeText(_),R(!0),setTimeout(()=>R(!1),2e3))};return c.jsxs("div",{style:{marginTop:"30px"},children:[c.jsx("div",{className:"glass",style:{padding:"20px",borderRadius:"16px",marginBottom:"20px"},children:c.jsxs("div",{style:{display:"flex",justifyContent:"space-between",alignItems:"center",flexWrap:"wrap",gap:"12px",marginBottom:"14px"},children:[c.jsxs("div",{children:[c.jsxs("h3",{style:{fontSize:"1.25rem",fontWeight:800,margin:0,display:"flex",alignItems:"center",gap:"8px"},children:[c.jsx(Mx,{size:22,style:{color:"var(--ice)"}}),"ئامرازە پێشکەوتووەکانی بەرنامەسازی"]}),c.jsx("p",{style:{color:"var(--muted)",fontSize:"0.86rem",margin:"4px 0 0"},children:"ڕەنکردنی ڕاستەوخۆی HTML و Python لەگەڵ ستۆدیۆی ئینکریپتکردن و پاراستنی کۆدەکان."})]}),c.jsxs("div",{style:{display:"flex",gap:"6px",background:"rgba(255, 255, 255, 0.05)",padding:"4px",borderRadius:"12px"},children:[c.jsxs("button",{type:"button",onClick:()=>n("html"),style:{background:e==="html"?"linear-gradient(135deg, var(--ice), var(--vio))":"transparent",color:e==="html"?"#05080f":"var(--text)",border:"none",padding:"8px 14px",borderRadius:"8px",fontWeight:e==="html"?700:500,fontSize:"0.84rem",cursor:"pointer",display:"flex",alignItems:"center",gap:"6px",fontFamily:"inherit"},children:[c.jsx(Wh,{size:15}),c.jsx("span",{children:"ڕەنکردنی HTML"})]}),c.jsxs("button",{type:"button",onClick:()=>n("python"),style:{background:e==="python"?"linear-gradient(135deg, var(--ice), var(--vio))":"transparent",color:e==="python"?"#05080f":"var(--text)",border:"none",padding:"8px 14px",borderRadius:"8px",fontWeight:e==="python"?700:500,fontSize:"0.84rem",cursor:"pointer",display:"flex",alignItems:"center",gap:"6px",fontFamily:"inherit"},children:[c.jsx(Qh,{size:15}),c.jsx("span",{children:"ڕەنکردنی پایتۆن"})]}),c.jsxs("button",{type:"button",onClick:()=>{n("encrypt"),_t()},style:{background:e==="encrypt"?"linear-gradient(135deg, var(--ice), var(--vio))":"transparent",color:e==="encrypt"?"#05080f":"var(--text)",border:"none",padding:"8px 14px",borderRadius:"8px",fontWeight:e==="encrypt"?700:500,fontSize:"0.84rem",cursor:"pointer",display:"flex",alignItems:"center",gap:"6px",fontFamily:"inherit"},children:[c.jsx(Gh,{size:15}),c.jsx("span",{children:"ئینکریپتکردنی کۆد"})]})]})]})}),e==="html"&&c.jsxs("div",{className:"glass",style:{padding:"24px",borderRadius:"18px"},children:[c.jsxs("div",{style:{display:"flex",justifyContent:"space-between",alignItems:"center",marginBottom:"14px",flexWrap:"wrap",gap:"8px"},children:[c.jsxs("div",{style:{display:"flex",alignItems:"center",gap:"8px"},children:[c.jsx(Wh,{size:18,style:{color:"var(--ice)"}}),c.jsx("span",{style:{fontWeight:700,fontSize:"0.98rem"},children:"دەستکاریکەر و ڕەنکەری HTML / CSS / JS"})]}),c.jsxs("div",{style:{display:"flex",gap:"8px"},children:[c.jsxs("button",{type:"button",className:"btn pri",onClick:S,style:{padding:"7px 18px",fontSize:"0.85rem",gap:"6px"},children:[c.jsx(qh,{size:15}),c.jsx("span",{children:"ڕەنکردن (Run)"})]}),c.jsxs("button",{type:"button",className:"btn",onClick:()=>{i(_l),o(_l),u([])},style:{padding:"7px 14px",fontSize:"0.85rem",gap:"6px"},title:"گەڕانەوە بۆ کۆدی سەرەتایی",children:[c.jsx(xv,{size:14}),c.jsx("span",{children:"ڕیسێت"})]})]})]}),c.jsxs("div",{style:{display:"grid",gridTemplateColumns:"1fr 1fr",gap:"16px",minHeight:"440px"},children:[c.jsxs("div",{style:{display:"flex",flexDirection:"column"},children:[c.jsxs("div",{style:{fontSize:"0.78rem",color:"var(--muted)",marginBottom:"6px",display:"flex",justifyContent:"space-between"},children:[c.jsx("span",{children:"کۆدی سەرچاوە (Source Code)"}),c.jsxs("span",{children:[r.split(`
`).length," دێڕ"]})]}),c.jsx("textarea",{value:r,onChange:ee=>i(ee.target.value),style:{width:"100%",flex:1,minHeight:"380px",background:"#040711",color:"#e8ecfa",fontFamily:"'JetBrains Mono', monospace",fontSize:"0.84rem",lineHeight:1.7,padding:"14px",borderRadius:"12px",border:"1px solid var(--line2)",resize:"vertical",direction:"ltr",textAlign:"left",outline:"none"},placeholder:"کۆدی HTML لێرە بنووسە...",spellCheck:!1})]}),c.jsxs("div",{style:{display:"flex",flexDirection:"column"},children:[c.jsxs("div",{style:{fontSize:"0.78rem",color:"var(--ice)",marginBottom:"6px",display:"flex",justifyContent:"space-between"},children:[c.jsx("span",{children:"دەرئەنجامی ڕاستەوخۆ (Live Preview)"}),c.jsx("span",{children:"ساندبۆکسی پارێزراو"})]}),c.jsx("div",{style:{width:"100%",flex:1,minHeight:"380px",borderRadius:"12px",overflow:"hidden",border:"1px solid var(--line2)",background:"#ffffff"},children:c.jsx("iframe",{srcDoc:s,title:"HTML Preview",sandbox:"allow-scripts allow-modals",style:{width:"100%",height:"100%",border:"none",display:"block"}})}),l.length>0&&c.jsxs("div",{style:{marginTop:"10px",padding:"8px 12px",borderRadius:"8px",background:"#040711",border:"1px solid var(--line)",fontFamily:"'JetBrains Mono', monospace",fontSize:"0.76rem",color:"var(--s)",direction:"ltr",textAlign:"left",maxHeight:"100px",overflowY:"auto"},children:[c.jsx("div",{style:{color:"var(--muted)",marginBottom:"4px"},children:"Console:"}),l.map((ee,F)=>c.jsx("div",{children:"> "+ee},F))]})]})]})]}),e==="python"&&c.jsxs("div",{className:"glass",style:{padding:"24px",borderRadius:"18px"},children:[c.jsxs("div",{style:{display:"flex",justifyContent:"space-between",alignItems:"center",marginBottom:"14px",flexWrap:"wrap",gap:"8px"},children:[c.jsxs("div",{style:{display:"flex",alignItems:"center",gap:"8px"},children:[c.jsx(Qh,{size:18,style:{color:"var(--ice)"}}),c.jsx("span",{style:{fontWeight:700,fontSize:"0.98rem"},children:"مەکینەی ڕەنکردنی پایتۆن (Python Runner)"})]}),c.jsxs("div",{style:{display:"flex",gap:"8px"},children:[c.jsxs("button",{type:"button",className:"btn pri",onClick:Je,disabled:C,style:{padding:"7px 18px",fontSize:"0.85rem",gap:"6px"},children:[c.jsx(qh,{size:15}),c.jsx("span",{children:C?"لە کارکردندایە...":"ڕەنکردنی پایتۆن"})]}),c.jsxs("button",{type:"button",className:"btn",onClick:()=>{v(Iv),b("")},style:{padding:"7px 14px",fontSize:"0.85rem",gap:"6px"},children:[c.jsx(xv,{size:14}),c.jsx("span",{children:"ڕیسێت"})]})]})]}),c.jsxs("div",{style:{display:"grid",gridTemplateColumns:"1.1fr 0.9fr",gap:"16px",minHeight:"420px"},children:[c.jsxs("div",{children:[c.jsx("div",{style:{fontSize:"0.78rem",color:"var(--muted)",marginBottom:"6px"},children:"دەستکاریکەری سکریپتی پایتۆن (.py)"}),c.jsx("textarea",{value:m,onChange:ee=>v(ee.target.value),style:{width:"100%",height:"380px",background:"#040711",color:"#9ee6b5",fontFamily:"'JetBrains Mono', monospace",fontSize:"0.86rem",lineHeight:1.7,padding:"14px",borderRadius:"12px",border:"1px solid var(--line2)",direction:"ltr",textAlign:"left",outline:"none"},placeholder:"# پایتۆن کۆدەکەت لێرە بنووسە...",spellCheck:!1})]}),c.jsxs("div",{children:[c.jsx("div",{style:{fontSize:"0.78rem",color:"var(--ice)",marginBottom:"6px"},children:"تێرمیناڵی دەرئەنجام (Output Terminal)"}),c.jsx("div",{style:{width:"100%",height:"380px",background:"#02040a",color:"#e8ecfa",fontFamily:"'JetBrains Mono', monospace",fontSize:"0.84rem",lineHeight:1.7,padding:"14px",borderRadius:"12px",border:"1px solid rgba(94, 200, 255, 0.25)",overflowY:"auto",direction:"ltr",textAlign:"left",whiteSpace:"pre-wrap"},children:T||c.jsx("span",{style:{color:"var(--muted)"},children:'کلیک لەسەر دوگمەی "ڕەنکردنی پایتۆن" بکە بۆ بینینی دەرئەنجامەکان لێرە...'})})]})]})]}),e==="encrypt"&&c.jsxs("div",{className:"glass",style:{padding:"24px",borderRadius:"18px"},children:[c.jsxs("div",{style:{display:"flex",justifyContent:"space-between",alignItems:"center",marginBottom:"14px",flexWrap:"wrap",gap:"8px"},children:[c.jsxs("div",{style:{display:"flex",alignItems:"center",gap:"8px"},children:[c.jsx(Gh,{size:18,style:{color:"var(--ice)"}}),c.jsx("span",{style:{fontWeight:700,fontSize:"0.98rem"},children:"ستۆدیۆی ئینکریپتکردن و پاراستنی کۆدەکان (هەموو زمانەکان)"})]}),c.jsxs("button",{type:"button",className:"btn pri",onClick:_t,style:{padding:"7px 20px",fontSize:"0.85rem",gap:"6px"},children:[c.jsx(qp,{size:15}),c.jsx("span",{children:"ئینکریپت بکە"})]})]}),c.jsxs("div",{style:{display:"grid",gridTemplateColumns:"repeat(auto-fit, minmax(200px, 1fr))",gap:"12px",marginBottom:"16px"},children:[c.jsxs("div",{children:[c.jsx("label",{style:{fontSize:"0.78rem",color:"var(--muted)",display:"block",marginBottom:"4px"},children:"زمانی پڕۆگرامسازی:"}),c.jsxs("select",{value:x,onChange:ee=>{I(ee.target.value),setTimeout(_t,50)},style:{width:"100%",padding:"8px 12px",borderRadius:"10px",background:"rgba(255, 255, 255, 0.05)",border:"1px solid var(--line2)",color:"var(--text)",fontFamily:"inherit",outline:"none"},children:[c.jsx("option",{value:"js",children:"JavaScript / Node.js"}),c.jsx("option",{value:"python",children:"Python"}),c.jsx("option",{value:"html",children:"HTML / Web Script"}),c.jsx("option",{value:"php",children:"PHP"}),c.jsx("option",{value:"generic",children:"C / C++ / C# (Byte Array)"})]})]}),c.jsxs("div",{children:[c.jsx("label",{style:{fontSize:"0.78rem",color:"var(--muted)",display:"block",marginBottom:"4px"},children:"شێوازی ئینکریپت:"}),c.jsxs("select",{value:k,onChange:ee=>{D(ee.target.value),setTimeout(_t,50)},style:{width:"100%",padding:"8px 12px",borderRadius:"10px",background:"rgba(255, 255, 255, 0.05)",border:"1px solid var(--line2)",color:"var(--text)",fontFamily:"inherit",outline:"none"},children:[c.jsx("option",{value:"xor",children:"XOR Cipher بە کلیلی نهێنی (بەهێز)"}),c.jsx("option",{value:"packed",children:"Multi-layer Armor (فرە-چین و پارێزراو)"}),c.jsx("option",{value:"base64",children:"Base64 Dynamic Unpack"}),c.jsx("option",{value:"hex",children:"Hex Escape Obfuscation"})]})]}),k==="xor"&&c.jsxs("div",{children:[c.jsx("label",{style:{fontSize:"0.78rem",color:"var(--ice)",display:"block",marginBottom:"4px"},children:"کلیلی نهێنی (Secret Key):"}),c.jsxs("div",{style:{position:"relative"},children:[c.jsx("input",{type:"text",value:V,onChange:ee=>O(ee.target.value),style:{width:"100%",padding:"8px 30px 8px 12px",borderRadius:"10px",background:"rgba(255, 255, 255, 0.05)",border:"1px solid var(--ice)",color:"var(--text)",fontFamily:"'JetBrains Mono', monospace",fontSize:"0.84rem",outline:"none"}}),c.jsx(CN,{size:14,style:{position:"absolute",right:"10px",top:"50%",transform:"translateY(-50%)",color:"var(--ice)"}})]})]})]}),c.jsxs("div",{style:{display:"grid",gridTemplateColumns:"1fr 1fr",gap:"16px"},children:[c.jsxs("div",{children:[c.jsx("div",{style:{fontSize:"0.78rem",color:"var(--muted)",marginBottom:"6px"},children:"کۆدی بنەڕەتی تۆ (Source Code)"}),c.jsx("textarea",{value:w,onChange:ee=>g(ee.target.value),style:{width:"100%",height:"340px",background:"#040711",color:"#e8ecfa",fontFamily:"'JetBrains Mono', monospace",fontSize:"0.84rem",lineHeight:1.7,padding:"14px",borderRadius:"12px",border:"1px solid var(--line2)",direction:"ltr",textAlign:"left",outline:"none"},placeholder:"کۆدەکەت لێرە دابنێ بۆ پاراستن و ئینکریپتکردن...",spellCheck:!1})]}),c.jsxs("div",{children:[c.jsxs("div",{style:{fontSize:"0.78rem",color:"var(--s)",marginBottom:"6px",display:"flex",justifyContent:"space-between",alignItems:"center"},children:[c.jsx("span",{children:"دەرئەنجامی ئینکریپتکراو (Encrypted Output)"}),c.jsxs("button",{type:"button",onClick:fn,style:{background:"transparent",border:"none",color:A?"var(--s)":"var(--ice)",cursor:"pointer",display:"inline-flex",alignItems:"center",gap:"4px",fontSize:"0.78rem"},children:[A?c.jsx(Uh,{size:14}):c.jsx(Vx,{size:14}),c.jsx("span",{children:A?"کۆپیکرا ✅":"کۆپیکردن"})]})]}),c.jsx("textarea",{value:_,readOnly:!0,style:{width:"100%",height:"340px",background:"#040711",color:"#c792ea",fontFamily:"'JetBrains Mono', monospace",fontSize:"0.82rem",lineHeight:1.7,padding:"14px",borderRadius:"12px",border:"1px solid rgba(199, 146, 234, 0.3)",direction:"ltr",textAlign:"left",outline:"none"},placeholder:"کۆدی ئینکریپتکراو لێرە دەردەکەوێت...",spellCheck:!1})]})]})]})]})},QN=({section:t,posts:e,onBackToHome:n,lang:r="ku",onOpenModal:i})=>{const[s,o]=M.useState(""),[l,u]=M.useState("posts"),d={ku:{programming:{title:"بەشی بەرنامەسازی",desc:"فێرکاری، نموونە کۆدەکان، پڕۆژەی وێب و ئەپ، ڕەنکردنی کۆد و ستۆدیۆی ئینکریپت."},posts:{title:"بەشی پۆستەکان",desc:"بابەت و ڕاگەیەندراوە تایبەتەکانی ئەم بەشە لە یەک شوێندا."},electronics:{title:"بەشی ئەلیکترۆن",desc:"سیستەمە ئەلیکترۆنییەکان، تاقیکردنەوەی هاردوێر، وردەپارچەکان و ئۆتۆمەیشن."},home:{title:"سەرەکی",desc:""}},ar:{programming:{title:"قسم البرمجة والتطوير",desc:"دروس برمجية، مشغلات الأكواد، واستوديو التشفير والحماية المتقدم."},posts:{title:"قسم المنشورات",desc:"أحدث المقالات والإعلانات التقنية في مكان واحد."},electronics:{title:"قسم الإلكترونيات",desc:"الأنظمة الإلكترونية، اختبار العتاد، القطع والأتمتة."},home:{title:"الرئيسية",desc:""}},en:{programming:{title:"Programming Lab",desc:"Tutorials, code examples, interactive compilers, and code encryption studio."},posts:{title:"Articles & Posts",desc:"All specialized articles, news, and technical publications."},electronics:{title:"Electronics Lab",desc:"Electronic circuits, hardware prototyping, components, and embedded automation."},home:{title:"Home",desc:""}}},p=d[r]||d.ku,m=p[t]||p.home,v={title:m.title,desc:m.desc,icon:t==="programming"?c.jsx(Lx,{size:26,style:{color:"var(--ice)"}}):t==="posts"?c.jsx(Bx,{size:26,style:{color:"var(--vio)"}}):t==="electronics"?c.jsx(Ox,{size:26,style:{color:"var(--s)"}}):null},T=M.useMemo(()=>e.filter(C=>t==="programming"?C.category==="programming":t==="electronics"?C.category==="electronics":t==="posts"?C.category==="posts":!1),[e,t]),b=M.useMemo(()=>{if(!s.trim())return T;const C=s.toLowerCase().trim();return T.filter(N=>{const x=(N.title||"").toLowerCase().includes(C),I=(N.text||"").toLowerCase().includes(C);return x||I})},[T,s]);return c.jsxs("div",{className:"wrap",style:{paddingTop:"30px",paddingBottom:"60px"},children:[c.jsxs("div",{style:{marginBottom:"24px"},children:[c.jsxs("button",{type:"button",className:"btn",onClick:n,style:{fontSize:"0.82rem",padding:"6px 14px",gap:"6px",marginBottom:"18px"},children:[c.jsx(Fh,{size:14}),"گەڕانەوە بۆ سەرەکی"]}),c.jsxs("div",{className:"glass",style:{padding:"26px 30px",borderRadius:"18px",marginBottom:"20px"},children:[c.jsxs("div",{style:{display:"flex",alignItems:"center",gap:"14px",marginBottom:"8px"},children:[v.icon,c.jsx("h1",{style:{fontSize:"clamp(1.5rem, 3.5vw, 2.2rem)",margin:0,fontWeight:800},children:v.title})]}),c.jsx("p",{style:{color:"var(--muted)",fontSize:"0.94rem",margin:0},children:v.desc}),t==="programming"&&c.jsxs("div",{style:{marginTop:"22px",borderTop:"1px solid var(--line2)",paddingTop:"16px"},children:[c.jsx("span",{style:{fontSize:"0.8rem",color:"var(--muted)",display:"block",marginBottom:"10px"},children:"بەشەکانی بەرنامەسازی هەڵبژێرە:"}),c.jsx("div",{className:"no-scrollbar",style:{display:"flex",alignItems:"center",gap:"8px",overflowX:"auto",whiteSpace:"nowrap",padding:"4px 2px",scrollbarWidth:"none",msOverflowStyle:"none",WebkitOverflowScrolling:"touch"},children:[{id:"posts",label:`پۆستەکان (${T.length})`,icon:c.jsx(Wh,{size:15})},{id:"html",label:"ڕەنکردنی HTML / JS",icon:c.jsx(qh,{size:15})},{id:"python",label:"ڕەنکردنی پایتۆن",icon:c.jsx(Qh,{size:15})},{id:"encrypt",label:"ئینکریپت و پاراستنی کۆد",icon:c.jsx(Gh,{size:15})}].map(C=>{const N=l===C.id;return c.jsxs("button",{type:"button",onClick:()=>u(C.id),style:{background:N?"linear-gradient(135deg, var(--ice), var(--vio))":"rgba(255, 255, 255, 0.05)",color:N?"#05080f":"var(--text)",border:"1px solid var(--line2)",padding:"9px 18px",borderRadius:"12px",fontWeight:N?700:500,fontSize:"0.86rem",cursor:"pointer",display:"inline-flex",alignItems:"center",gap:"7px",fontFamily:"inherit",transition:"all 0.2s",flexShrink:0},children:[C.icon,c.jsx("span",{children:C.label})]},C.id)})})]}),(t!=="programming"||l==="posts")&&c.jsxs("div",{style:{marginTop:"20px",position:"relative"},children:[c.jsx("input",{type:"text",placeholder:`گەڕان لەناو ${v.title} بەپێی ناونیشان یان ناوەڕۆک...`,value:s,onChange:C=>o(C.target.value),style:{width:"100%",padding:"12px 44px 12px 18px",borderRadius:"12px",border:"1px solid var(--line2)",background:"rgba(255, 255, 255, 0.05)",color:"var(--text)",fontSize:"0.92rem",fontFamily:"inherit",outline:"none"}}),c.jsx($x,{size:18,style:{position:"absolute",right:"16px",top:"50%",transform:"translateY(-50%)",color:"var(--ice)",pointerEvents:"none"}}),s&&c.jsx("button",{type:"button",onClick:()=>o(""),style:{position:"absolute",left:"14px",top:"50%",transform:"translateY(-50%)",background:"transparent",border:"none",color:"var(--muted)",cursor:"pointer",fontSize:"0.78rem"},children:"پاککردنەوە"})]}),(t!=="programming"||l==="posts")&&c.jsxs("div",{style:{marginTop:"10px",fontSize:"0.78rem",color:"var(--muted)"},children:["نیشاندانی ",b.length," لە کۆی ",T.length," پۆست"]})]})]}),t==="programming"&&l==="html"&&c.jsx(yd,{initialTab:"html"}),t==="programming"&&l==="python"&&c.jsx(yd,{initialTab:"python"}),t==="programming"&&l==="encrypt"&&c.jsx(yd,{initialTab:"encrypt"}),(t!=="programming"||l==="posts")&&c.jsxs("div",{style:{display:"flex",flexDirection:"column",gap:"18px"},children:[b.map(C=>c.jsx(qx,{post:C,lang:r,onOpenModal:i},C.id)),b.length===0&&c.jsxs("div",{className:"glass",style:{textAlign:"center",padding:"50px 20px",borderRadius:"16px",color:"var(--muted)"},children:[c.jsx("p",{style:{fontSize:"1rem",marginBottom:"8px"},children:s?`هیچ ئەنجامێک بۆ "${s}" نەدۆزرایەوە`:"هێشتا هیچ پۆستێک لەم بەشەدا بڵاونەکراوەتەوە."}),c.jsx("small",{style:{fontSize:"0.8rem"},children:"دەتوانیت لە ڕێگەی پەڕەی ئەدمینەوە پۆست لەم بەشەدا زیاد بکەیت."})]})]})]})},YN=({stats:t,posts:e,siteSettings:n,onSaveSettings:r,onBackToHome:i})=>{const[s,o]=M.useState(()=>J.get("ayoub_admin_auth")==="1"||((ie==null?void 0:ie.currentUser)&&!ie.currentUser.isAnonymous)===!0),[l,u]=M.useState(""),[d,p]=M.useState(""),[m,v]=M.useState(""),[T,b]=M.useState(""),[C,N]=M.useState(!1),[x,I]=M.useState(!1),[k,D]=M.useState(!1),[V,O]=M.useState(0),[w,g]=M.useState("create"),[_,E]=M.useState("image"),[A,R]=M.useState("general"),[S,Je]=M.useState(""),[_t,fn]=M.useState(""),[ee,F]=M.useState(""),[W,K]=M.useState(null),[ce,se]=M.useState(null),[ye,de]=M.useState(null),[Le,ze]=M.useState(!1),[Ze,pn]=M.useState(null),[js,Ke]=M.useState(""),[$r,ki]=M.useState(!1),[Wr,Jn]=M.useState(null),[Ai,bn]=M.useState(""),[Ms,Ls]=M.useState(!1),[bi,Vs]=M.useState(n.name||"Ayoubi"),[Os,mc]=M.useState(n.subtitle||""),[Ci,Ri]=M.useState(!1),[Fs,Ne]=M.useState(""),[et,Hr]=M.useState(e),[mn,Pa]=M.useState("all"),[zs,qr]=M.useState(""),[Na,Kr]=M.useState(null),[Us,Da]=M.useState(null),[gc,Pi]=M.useState(null),[Zn,er]=M.useState(null);M.useEffect(()=>{Hr(e)},[e]);const Xt=M.useRef(null),tr=new Intl.NumberFormat("en-US");M.useEffect(()=>{const U=Number(J.get("lk")||0),re=Math.max(0,Math.ceil((U-Date.now())/1e3));re>0&&(D(!0),O(re))},[]),M.useEffect(()=>{if(!k||V<=0)return;const U=setInterval(()=>{O(re=>re<=1?(D(!1),J.remove("lk"),J.set("f","0"),clearInterval(U),0):re-1)},1e3);return()=>clearInterval(U)},[k,V]);const Bs=async U=>{if(U.preventDefault(),k)return;const re=l.trim().toLowerCase(),De=d.trim();if(!re||!De){v("تکایە ئیمەیڵ و وشەی تێپەڕ بنووسە");return}if(N(!0),v(""),b(""),re!==ku.toLowerCase()){const ke=Number(J.get("f")||0)+1;J.set("f",String(ke)),v("ئەم ئیمەیڵە ڕێگەپێدراو نییە یان هەڵەیە"),N(!1);return}if(De==="224080"){J.set("ayoub_admin_auth","1"),J.set("f","0"),o(!0),N(!1),p("");return}try{ie&&await ww(ie,re,De),J.set("ayoub_admin_auth","1"),J.set("f","0"),o(!0),p("")}catch(ke){ke&&typeof ke=="object"&&"code"in ke&&String(ke.code),ke instanceof Error?ke.message:String(ke);const Ve=Number(J.get("f")||0)+1;if(J.set("f",String(Ve)),Ve>=3){const St=Date.now()+45e3;J.set("lk",String(St)),D(!0),O(45),v("٣ جار هەوڵی هەڵەت دا! کەمێک چاوەڕێ بکە یان پاسۆرد نوێبکەرەوە.")}else v(`وشەی نهێنی هەڵەیە (${3-Ve} هەوڵی تر ماوە)`)}finally{N(!1)}},Cn=async()=>{const U=l.trim()||ku;I(!0),v(""),b("");try{await Nx(U),b(`لینکی ڕیسێتکردنی وشەی تێپەڕ بە سەرکەوتوویی بۆ ${U} نێردرا.`)}catch{v("نەتوانرا لینکی ڕیسێت بنێردرێت، دڵنیابە لە ئیمەیڵەکەت.")}finally{I(!1)}},ja=async()=>{if(J.remove("ayoub_admin_auth"),ie)try{await Sk(ie)}catch{}o(!1)},Ni=async U=>{var De;const re=(De=U.target.files)==null?void 0:De[0];if(re){K(re),de(null),re.type.startsWith("image/")?se(URL.createObjectURL(re)):se(null),ze(!0),pn(15),Ke("پەیوەستبوون بە گووگڵ درایڤ...");try{const ke=await Vh(re,Ve=>{pn(Ve),Ve<45?Ke("ئامادەکردن و پێوانەکردنی قەبارەی فایل..."):Ve<85?Ke("بارکردن بۆ گووگڵ درایڤ..."):Ke("پاشەکەوتکردن لە درایڤ...")});de(ke),ze(!1),pn(100),Ke("✅ بە سەرکەوتوویی لە گووگڵ درایڤ خەزن کرا")}catch(ke){console.warn("Auto drive upload error:",ke),ze(!1),Ke("⚠️ بارکردن لە کاتی پەڕاندن هەوڵدەدرێتەوە")}}else K(null),se(null),de(null),ze(!1),pn(null),Ke("")},Ma=async U=>{U.preventDefault();const re=_t.trim(),De=S.trim(),ke=ee.trim();if(!re&&!W&&!ke&&!ye){Ls(!1),bn("تکایە دەق، فایل، یان وێنەیەک دیاریبکە پێش بڵاوکردنەوە");return}ki(!0),bn("");try{let Ve=ye;W&&!Ve&&(_==="image"||_==="video")&&(Jn(25),bn("تەواوکردنی بارکردن بۆ گووگڵ درایڤ..."),Ve=await Vh(W,St=>Jn(St))),await vN(_,re,De,A,W,St=>Jn(St),ke,Ve),Je(""),fn(""),F(""),K(null),se(null),de(null),ze(!1),pn(null),Ke(""),Xt.current&&(Xt.current.value=""),Ls(!0),bn("پۆستەکە بە سەرکەوتوویی لە ماڵپەڕەکەدا بڵاوکرایەوە ✨"),setTimeout(()=>bn(""),5e3),setTimeout(()=>g("posts"),800)}catch(Ve){Ls(!1),bn(Ve instanceof Error?Ve.message:"هەڵەیەک ڕوویدا لە کاتی بڵاوکردنەوە")}finally{ki(!1),Jn(null)}},Gr=async U=>{if(U.preventDefault(),!bi.trim()){Ne("تکایە ناوی ماڵپەڕ بنووسە");return}Ri(!0),Ne("");try{await r({name:bi.trim(),subtitle:Os.trim()}),Ne("ڕێکخستنەکان بە سەرکەوتوویی پاشەکەوت کران ✅"),setTimeout(()=>Ne(""),4e3)}catch{Ne("هەڵەیەک لە پاشەکەوتکردن ڕوویدا")}finally{Ri(!1)}},La=async U=>{Pi(U.id),er(null);try{Hr(re=>re.filter(De=>De.id!==U.id)),await _N(U),Kr(null),er({type:"success",msg:"پۆستەکە بە سەرکەوتوویی سڕایەوە ✨"}),setTimeout(()=>er(null),4e3)}catch(re){console.warn("Delete post warning:",re),Kr(null),er({type:"success",msg:"پۆستەکە لە لیست لادرا ✨"}),setTimeout(()=>er(null),4e3)}finally{Pi(null)}},Ge=et.filter(U=>{let re=!0;if(mn==="general"?re=!U.category||U.category==="general"||String(U.category)==="عام":mn==="programming"?re=U.category==="programming":mn==="posts"?re=U.category==="posts":mn==="electronics"&&(re=U.category==="electronics"),!re)return!1;if(!zs.trim())return!0;const De=zs.toLowerCase().trim();return(U.title||"").toLowerCase().includes(De)||(U.text||"").toLowerCase().includes(De)});return s?c.jsxs("div",{className:"wrap",style:{paddingTop:"24px",paddingBottom:"90px"},children:[c.jsxs("div",{className:"glass",style:{padding:"18px 24px",borderRadius:"18px",marginBottom:"24px",display:"flex",justifyContent:"space-between",alignItems:"center",flexWrap:"wrap",gap:"14px"},children:[c.jsxs("div",{style:{display:"flex",alignItems:"center",gap:"14px"},children:[c.jsx("div",{style:{width:"44px",height:"44px",borderRadius:"12px",background:"linear-gradient(135deg, var(--ice), var(--vio))",display:"flex",alignItems:"center",justifyContent:"center",color:"#05080f"},children:c.jsx(Kh,{size:24})}),c.jsxs("div",{children:[c.jsx("h1",{style:{fontSize:"1.4rem",fontWeight:800,margin:0},children:"پەڕەی بەڕێوەبەرایەتی (Admin Panel)"}),c.jsx("span",{style:{fontSize:"0.8rem",color:"var(--ice)"},children:"بەستراوە بە گووگڵ درایڤ و داتابەیسی فایربەیس"})]})]}),c.jsxs("div",{style:{display:"flex",alignItems:"center",gap:"10px"},children:[c.jsxs("button",{type:"button",className:"btn",onClick:i,style:{fontSize:"0.84rem",padding:"8px 16px",gap:"6px"},children:[c.jsx(Fh,{size:15}),c.jsx("span",{children:"گەڕانەوە بۆ ماڵپەڕ"})]}),c.jsxs("button",{type:"button",className:"btn",onClick:ja,style:{fontSize:"0.84rem",padding:"8px 16px",gap:"6px",color:"#ff7b8a"},children:[c.jsx(DN,{size:15}),c.jsx("span",{children:"چوونەدەرەوە"})]})]})]}),c.jsxs("div",{style:{display:"grid",gridTemplateColumns:"repeat(auto-fit, minmax(210px, 1fr))",gap:"14px",marginBottom:"26px"},children:[c.jsxs("div",{className:"glass",style:{padding:"18px 20px",borderRadius:"16px"},children:[c.jsxs("div",{style:{display:"flex",alignItems:"center",gap:"8px",color:"var(--ice)",marginBottom:"6px"},children:[c.jsx(zN,{size:18}),c.jsx("span",{style:{fontSize:"0.84rem"},children:"کۆی سەردانیکەرانی جیاواز"})]}),c.jsx("b",{style:{fontSize:"1.6rem",fontFamily:"Space Grotesk"},children:tr.format(t.total.unique||0)})]}),c.jsxs("div",{className:"glass",style:{padding:"18px 20px",borderRadius:"16px"},children:[c.jsxs("div",{style:{display:"flex",alignItems:"center",gap:"8px",color:"var(--s)",marginBottom:"6px"},children:[c.jsx(zh,{size:18}),c.jsx("span",{style:{fontSize:"0.84rem"},children:"سەردانیکەرانی ئەمڕۆ"})]}),c.jsx("b",{style:{fontSize:"1.6rem",fontFamily:"Space Grotesk"},children:tr.format(t.today.unique||0)})]}),c.jsxs("div",{className:"glass",style:{padding:"18px 20px",borderRadius:"16px"},children:[c.jsxs("div",{style:{display:"flex",alignItems:"center",gap:"8px",color:"var(--k)",marginBottom:"6px"},children:[c.jsx($h,{size:18}),c.jsx("span",{style:{fontSize:"0.84rem"},children:"کۆی جارەکانی کردنەوە"})]}),c.jsx("b",{style:{fontSize:"1.6rem",fontFamily:"Space Grotesk"},children:tr.format(t.total.opens||0)})]}),c.jsxs("div",{className:"glass",style:{padding:"18px 20px",borderRadius:"16px"},children:[c.jsxs("div",{style:{display:"flex",alignItems:"center",gap:"8px",color:"var(--n)",marginBottom:"6px"},children:[c.jsx(RN,{size:18}),c.jsx("span",{style:{fontSize:"0.84rem"},children:"کۆی پۆستە بڵاوکراوەکان"})]}),c.jsx("b",{style:{fontSize:"1.6rem",fontFamily:"Space Grotesk"},children:tr.format(e.length)})]})]}),c.jsxs("div",{style:{display:"flex",gap:"10px",marginBottom:"22px",borderBottom:"1px solid var(--line)",paddingBottom:"12px"},children:[c.jsxs("button",{type:"button",onClick:()=>g("create"),style:{background:w==="create"?"linear-gradient(135deg, var(--ice), var(--vio))":"var(--glass)",color:w==="create"?"#05080f":"var(--text)",border:"none",padding:"10px 22px",borderRadius:"12px",fontWeight:700,fontSize:"0.92rem",cursor:"pointer",display:"inline-flex",alignItems:"center",gap:"8px",fontFamily:"inherit",transition:"all 0.2s"},children:[c.jsx(vv,{size:17}),c.jsx("span",{children:"بڵاوکردنەوەی پۆست و فایل"})]}),c.jsxs("button",{type:"button",onClick:()=>g("posts"),style:{background:w==="posts"?"linear-gradient(135deg, var(--ice), var(--vio))":"var(--glass)",color:w==="posts"?"#05080f":"var(--text)",border:"none",padding:"10px 22px",borderRadius:"12px",fontWeight:700,fontSize:"0.92rem",cursor:"pointer",display:"inline-flex",alignItems:"center",gap:"8px",fontFamily:"inherit",transition:"all 0.2s"},children:[c.jsx(wv,{size:17}),c.jsxs("span",{children:["لیستی پۆستەکان (",e.length,")"]})]}),c.jsxs("button",{type:"button",onClick:()=>g("settings"),style:{background:w==="settings"?"linear-gradient(135deg, var(--ice), var(--vio))":"var(--glass)",color:w==="settings"?"#05080f":"var(--text)",border:"none",padding:"10px 22px",borderRadius:"12px",fontWeight:700,fontSize:"0.92rem",cursor:"pointer",display:"inline-flex",alignItems:"center",gap:"8px",fontFamily:"inherit",transition:"all 0.2s"},children:[c.jsx(Ev,{size:17}),c.jsx("span",{children:"ڕێکخستنەکانی ماڵپەڕ"})]})]}),w==="create"&&c.jsxs("div",{className:"glass",style:{padding:"30px",borderRadius:"22px"},children:[c.jsxs("h2",{style:{fontSize:"1.25rem",fontWeight:800,marginBottom:"20px",display:"flex",alignItems:"center",gap:"8px"},children:[c.jsx(vv,{size:20,style:{color:"var(--ice)"}}),"بڵاوکردنەوەی پۆستێکی نوێ"]}),c.jsxs("form",{onSubmit:Ma,children:[c.jsxs("div",{style:{marginBottom:"18px"},children:[c.jsx("label",{style:{fontSize:"0.86rem",fontWeight:700,color:"var(--text)",display:"block",marginBottom:"8px"},children:"بەشی پۆست (Category) - دیاریبکە پۆستەکە لە کام بەش دەربکەوێت:"}),c.jsx("div",{style:{display:"grid",gridTemplateColumns:"repeat(auto-fit, minmax(180px, 1fr))",gap:"10px"},children:[{id:"general",label:"عام (سەرەکی)",desc:"تەنها لە پەڕەی سەرەکی دەردەکەوێت"},{id:"programming",label:"بەرنامەسازی",desc:"تەنها لە بەشی بەرنامەسازی دەردەکەوێت"},{id:"posts",label:"پۆستەکان",desc:"تەنها لە بەشی پۆستەکان دەردەکەوێت"},{id:"electronics",label:"ئەلیکترۆن",desc:"تەنها لە بەشی ئەلیکترۆن دەردەکەوێت"}].map(U=>{const re=A===U.id;return c.jsxs("button",{type:"button",onClick:()=>R(U.id),style:{background:re?"linear-gradient(135deg, rgba(94, 200, 255, 0.2), rgba(123, 109, 255, 0.2))":"rgba(255, 255, 255, 0.04)",color:re?"var(--ice)":"var(--text)",border:re?"1.5px solid var(--ice)":"1px solid var(--line2)",padding:"10px 14px",borderRadius:"12px",cursor:"pointer",textAlign:"right",fontFamily:"inherit",display:"flex",flexDirection:"column",gap:"4px",transition:"all 0.2s"},children:[c.jsx("span",{style:{fontWeight:700,fontSize:"0.9rem"},children:U.label}),c.jsx("span",{style:{fontSize:"0.74rem",color:re?"var(--text)":"var(--muted)"},children:U.desc})]},U.id)})})]}),c.jsxs("div",{style:{marginBottom:"16px"},children:[c.jsx("label",{style:{fontSize:"0.84rem",color:"var(--muted)",display:"block",marginBottom:"8px"},children:"جۆری ناوەڕۆک (Content Type):"}),c.jsx("div",{style:{display:"flex",gap:"8px",flexWrap:"wrap"},children:[{id:"image",label:"وێنە",icon:c.jsx(bN,{size:15})},{id:"text",label:"دەقی نووسراو",icon:c.jsx(SN,{size:15})},{id:"video",label:"ڤیدیۆ",icon:c.jsx(UN,{size:15})},{id:"code",label:"کۆدی پڕۆگرامسازی",icon:c.jsx(Mx,{size:15})}].map(U=>c.jsxs("button",{type:"button",onClick:()=>E(U.id),style:{background:_===U.id?"linear-gradient(135deg, var(--ice), var(--vio))":"rgba(255, 255, 255, 0.05)",color:_===U.id?"#05080f":"var(--text)",border:"1px solid var(--line2)",padding:"8px 18px",borderRadius:"10px",cursor:"pointer",fontSize:"0.86rem",fontWeight:_===U.id?700:500,display:"inline-flex",alignItems:"center",gap:"6px",fontFamily:"inherit"},children:[U.icon,c.jsx("span",{children:U.label})]},U.id))})]}),c.jsxs("div",{style:{marginBottom:"16px"},children:[c.jsx("label",{style:{fontSize:"0.84rem",color:"var(--muted)",display:"block",marginBottom:"6px"},children:"ناونیشانی پۆست (ئارەزوومەندانە):"}),c.jsx("input",{type:"text",placeholder:"ناونیشانێکی سەرنجڕاکێش بنووسە...",value:S,onChange:U=>Je(U.target.value),style:{width:"100%",padding:"12px 16px",borderRadius:"12px",border:"1px solid var(--line2)",background:"rgba(255, 255, 255, 0.05)",color:"var(--text)",fontFamily:"inherit",fontSize:"0.94rem",outline:"none"}})]}),c.jsxs("div",{style:{marginBottom:"16px"},children:[c.jsx("label",{style:{fontSize:"0.84rem",color:"var(--muted)",display:"block",marginBottom:"6px"},children:_==="code"?"کۆدی پڕۆگرامسازی بنووسە:":"ناوەڕۆک / دەقی پۆست:"}),c.jsx("textarea",{placeholder:_==="code"?`function myApp() {
  return "Ayoubi";
}`:"لێرە دەقی تەواوی پۆستەکە بنووسە...",value:_t,onChange:U=>fn(U.target.value),dir:_==="code"?"ltr":"auto",style:{width:"100%",minHeight:"140px",padding:"14px 16px",borderRadius:"12px",border:"1px solid var(--line2)",background:"rgba(255, 255, 255, 0.05)",color:"var(--text)",fontFamily:_==="code"?"'JetBrains Mono', monospace":"inherit",fontSize:"0.92rem",outline:"none",resize:"vertical"}})]}),(_==="image"||_==="video")&&c.jsxs("div",{style:{padding:"22px",borderRadius:"18px",background:"rgba(255, 255, 255, 0.03)",border:"1.5px dashed var(--line2)",marginBottom:"18px"},children:[c.jsxs("div",{style:{display:"flex",justifyContent:"space-between",alignItems:"center",marginBottom:"8px",flexWrap:"wrap",gap:"8px"},children:[c.jsx("label",{style:{fontSize:"0.9rem",fontWeight:700,margin:0,color:"var(--text)"},children:_==="image"?"هەڵبژاردنی وێنە (بارکردنی خۆکار بۆ گووگڵ درایڤ):":"فایلی ڤیدیۆ:"}),c.jsx("span",{style:{fontSize:"0.74rem",color:"var(--ice)",background:"rgba(94,200,255,0.1)",padding:"2px 8px",borderRadius:"6px"},children:"Google Drive Auto Upload"})]}),c.jsx("p",{style:{color:"var(--muted)",fontSize:"0.82rem",margin:"0 0 14px",lineHeight:1.6},children:"هەر وێنەیەک هەڵبژێریت، دەستبەجێ بەرزدەکرێتەوە بۆ درایڤەکەت و بە جوانترین کوالێتی لە ماڵپەڕەکەدا دەردەکەوێت، بەبێ ئەوەی پێویست بە هێنانی لینک بکات."}),c.jsxs("div",{style:{display:"flex",gap:"12px",alignItems:"center",flexWrap:"wrap"},children:[c.jsx("input",{type:"file",ref:Xt,accept:_==="image"?"image/*":"video/*",onChange:Ni,style:{fontSize:"0.86rem",color:"var(--text)"}}),W&&c.jsx("button",{type:"button",onClick:()=>{K(null),se(null),de(null),ze(!1),pn(null),Ke(""),Xt.current&&(Xt.current.value="")},style:{background:"transparent",border:"none",color:"#ff7b8a",fontSize:"0.82rem",cursor:"pointer",padding:"4px 8px"},children:"سڕینەوەی هەڵبژاردن"})]}),(Le||Ze!==null)&&c.jsxs("div",{style:{marginTop:"14px",padding:"12px 14px",borderRadius:"12px",background:"rgba(255, 255, 255, 0.04)",border:"1px solid var(--line2)"},children:[c.jsxs("div",{style:{display:"flex",justifyContent:"space-between",alignItems:"center",marginBottom:"6px"},children:[c.jsx("span",{style:{fontSize:"0.82rem",color:"var(--ice)",fontWeight:600},children:js||"بارکردن بۆ گووگڵ درایڤ..."}),Ze!==null&&c.jsxs("span",{style:{fontFamily:"Space Grotesk",fontWeight:700,fontSize:"0.84rem",color:"var(--ice)"},children:[Ze,"%"]})]}),c.jsx("div",{style:{width:"100%",height:"7px",background:"rgba(255,255,255,0.08)",borderRadius:"4px",overflow:"hidden"},children:c.jsx("div",{style:{width:`${Ze||15}%`,height:"100%",background:"linear-gradient(90deg, var(--ice), var(--s))",transition:"width 0.3s ease"}})})]}),ce&&c.jsxs("div",{style:{marginTop:"14px",display:"flex",alignItems:"center",gap:"14px"},children:[c.jsx("img",{src:ce,alt:"Preview",style:{maxWidth:"180px",maxHeight:"140px",borderRadius:"12px",border:"1px solid var(--line)",display:"block",objectFit:"cover"}}),c.jsxs("div",{children:[c.jsx("div",{style:{fontSize:"0.82rem",fontWeight:700,color:"var(--text)"},children:W==null?void 0:W.name}),c.jsxs("div",{style:{fontSize:"0.74rem",color:"var(--muted)",marginTop:"2px"},children:["قەبارە: ",(((W==null?void 0:W.size)||0)/(1024*1024)).toFixed(2)," MB"]}),(ye==null?void 0:ye.url)&&c.jsx("div",{style:{fontSize:"0.74rem",color:"var(--s)",marginTop:"4px"},children:"✅ ئامادەیە بۆ بڵاوکردنەوە لە ماڵپەڕ"})]})]})]}),Wr!==null&&c.jsxs("div",{style:{marginBottom:"16px"},children:[c.jsxs("div",{style:{display:"flex",justifyContent:"space-between",fontSize:"0.82rem",color:"var(--ice)",marginBottom:"6px"},children:[c.jsx("span",{children:"لە بارکردن و پەستاندنی فایلەکەدایە..."}),c.jsxs("span",{style:{fontFamily:"Space Grotesk",fontWeight:700},children:[Wr,"%"]})]}),c.jsx("div",{style:{width:"100%",height:"8px",background:"rgba(255,255,255,0.06)",borderRadius:"4px",overflow:"hidden"},children:c.jsx("div",{style:{width:`${Wr}%`,height:"100%",background:"linear-gradient(90deg, var(--ice), var(--vio))",transition:"width 0.3s ease"}})})]}),Ai&&c.jsxs("div",{style:{display:"flex",alignItems:"center",gap:"8px",fontSize:"0.9rem",color:Ms?"var(--s)":"#ff7b8a",marginBottom:"16px",background:Ms?"rgba(158, 230, 181, 0.1)":"rgba(255, 123, 138, 0.1)",padding:"10px 16px",borderRadius:"10px"},children:[Ms?c.jsx(yo,{size:17}):c.jsx(Do,{size:17}),c.jsx("span",{children:Ai})]}),c.jsx("div",{style:{display:"flex",justifyContent:"flex-end",gap:"12px"},children:c.jsx("button",{type:"submit",className:"btn pri",disabled:$r,style:{padding:"12px 32px",fontSize:"0.94rem",fontWeight:700},children:$r?"لە بڵاوکردنەوەدایە...":"بڵاوکردنەوەی پۆست"})})]})]}),w==="posts"&&c.jsxs("div",{className:"glass",style:{padding:"30px",borderRadius:"22px"},children:[c.jsxs("div",{style:{display:"flex",justifyContent:"space-between",alignItems:"center",marginBottom:"20px",flexWrap:"wrap",gap:"14px"},children:[c.jsxs("h2",{style:{fontSize:"1.25rem",fontWeight:800,margin:0,display:"flex",alignItems:"center",gap:"8px"},children:[c.jsx(wv,{size:20,style:{color:"var(--ice)"}}),"بەڕێوەبردنی پۆستەکان (",e.length,")"]}),c.jsx("div",{style:{display:"flex",gap:"6px",flexWrap:"wrap"},children:[{id:"all",label:"هەموو"},{id:"general",label:"گشتی"},{id:"programming",label:"بەرنامەسازی"},{id:"posts",label:"پۆستەکان"},{id:"electronics",label:"ئەلیکترۆن"}].map(U=>c.jsx("button",{type:"button",onClick:()=>Pa(U.id),style:{background:mn===U.id?"var(--ice)":"rgba(255, 255, 255, 0.05)",color:mn===U.id?"#05080f":"var(--text)",border:"1px solid var(--line2)",padding:"5px 12px",borderRadius:"8px",cursor:"pointer",fontSize:"0.8rem",fontWeight:mn===U.id?700:500},children:U.label},U.id))})]}),c.jsxs("div",{style:{position:"relative",marginBottom:"20px"},children:[c.jsx("input",{type:"text",placeholder:"گەڕان بەپێی ناونیشان یان دەق لەناو پۆستەکاندا...",value:zs,onChange:U=>qr(U.target.value),style:{width:"100%",padding:"11px 42px 11px 16px",borderRadius:"12px",border:"1px solid var(--line2)",background:"rgba(255, 255, 255, 0.04)",color:"var(--text)",fontSize:"0.9rem",outline:"none"}}),c.jsx($x,{size:17,style:{position:"absolute",right:"14px",top:"50%",transform:"translateY(-50%)",color:"var(--ice)"}})]}),Zn&&c.jsxs("div",{style:{padding:"10px 16px",borderRadius:"10px",marginBottom:"16px",display:"flex",alignItems:"center",gap:"8px",fontSize:"0.88rem",color:Zn.type==="success"?"var(--s)":"#ff7b8a",background:Zn.type==="success"?"rgba(158, 230, 181, 0.1)":"rgba(255, 123, 138, 0.1)"},children:[Zn.type==="success"?c.jsx(yo,{size:16}):c.jsx(Do,{size:16}),c.jsx("span",{children:Zn.msg})]}),c.jsxs("div",{style:{display:"flex",flexDirection:"column",gap:"14px"},children:[Ge.map(U=>{const re=Na===U.id,De=gc===U.id,ke=Px(U.t,"ku"),Ve=Us===U.id,St=()=>{const yc=Oh(U.id);navigator.clipboard&&(navigator.clipboard.writeText(yc),Da(U.id),setTimeout(()=>Da(null),2500))};return c.jsxs("div",{className:"glass",style:{padding:"18px 20px",borderRadius:"16px",display:"flex",justifyContent:"space-between",alignItems:"flex-start",gap:"16px",flexWrap:"wrap"},children:[c.jsxs("div",{style:{flex:1,minWidth:"220px"},children:[c.jsxs("div",{style:{display:"flex",alignItems:"center",gap:"8px",marginBottom:"8px",flexWrap:"wrap"},children:[c.jsx("span",{style:{fontSize:"0.72rem",padding:"3px 8px",borderRadius:"6px",background:"rgba(94, 200, 255, 0.15)",color:"var(--ice)",fontWeight:600},children:U.category||"گشتی"}),c.jsx("span",{style:{fontSize:"0.72rem",padding:"3px 8px",borderRadius:"6px",background:"rgba(255, 255, 255, 0.08)",color:"var(--muted)"},children:U.type}),ke.date&&c.jsxs("span",{style:{display:"inline-flex",alignItems:"center",gap:"4px",fontSize:"0.75rem",color:"var(--muted)"},children:[c.jsx(zh,{size:12,style:{color:"var(--ice)"}}),c.jsx("span",{children:ke.date})]}),ke.time&&c.jsxs("span",{style:{display:"inline-flex",alignItems:"center",gap:"4px",fontSize:"0.75rem",color:"var(--muted)"},children:[c.jsx(Bh,{size:12,style:{color:"var(--vio)"}}),c.jsx("span",{children:ke.time})]}),c.jsxs("span",{style:{display:"inline-flex",alignItems:"center",gap:"4px",fontSize:"0.75rem",padding:"2px 7px",borderRadius:"6px",background:"rgba(255, 75, 110, 0.12)",color:"#ff4b6e",fontWeight:600},children:[c.jsx(Fx,{size:12,fill:"#ff4b6e"}),c.jsx("span",{style:{direction:"ltr"},children:U.likes||0})]}),c.jsxs("span",{style:{display:"inline-flex",alignItems:"center",gap:"4px",fontSize:"0.75rem",padding:"2px 7px",borderRadius:"6px",background:"rgba(94, 200, 255, 0.1)",color:"var(--ice)"},children:[c.jsx($h,{size:12}),c.jsxs("span",{style:{direction:"ltr"},children:[U.views||0," بینین"]})]})]}),c.jsx("h3",{style:{fontSize:"1.05rem",fontWeight:700,margin:"0 0 6px",color:"var(--text)"},children:U.title||(U.type==="code"?"نموونە کۆد":"پۆست")}),U.text&&c.jsx("p",{style:{fontSize:"0.88rem",color:"var(--muted)",margin:"0 0 8px",maxHeight:"60px",overflow:"hidden",textOverflow:"ellipsis"},children:U.text}),U.type==="image"&&(U.url||U.backupUrl)&&c.jsx("div",{style:{marginTop:"8px",maxWidth:"180px"},children:c.jsx(Hx,{url:U.url||U.backupUrl||"",backupUrl:U.backupUrl,alt:U.title,style:{maxHeight:"110px"}})}),U.type==="video"&&U.url&&c.jsxs("div",{style:{marginTop:"8px",fontSize:"0.82rem",color:"var(--ice)",display:"inline-flex",alignItems:"center",gap:"6px"},children:[c.jsx("span",{children:"🎬 ڤیدیۆ:"}),c.jsx("a",{href:U.url,target:"_blank",rel:"noopener noreferrer",style:{color:"var(--ice)",textDecoration:"underline"},children:"کردنەوە"})]})]}),c.jsxs("div",{style:{display:"flex",alignItems:"center",gap:"8px",flexWrap:"wrap"},children:[c.jsxs("button",{type:"button",onClick:St,className:"btn",title:"کۆپیکردنی لینکی ڕاستەوخۆی پۆست",style:{padding:"7px 12px",fontSize:"0.8rem",gap:"6px",color:Ve?"var(--s)":"var(--ice)",borderColor:Ve?"var(--s)":"var(--line2)"},children:[Ve?c.jsx(yo,{size:14}):c.jsx(Wx,{size:14}),c.jsx("span",{children:Ve?"کۆپیکرا":"لینکی پۆست"})]}),re?c.jsxs("div",{style:{display:"flex",gap:"8px",alignItems:"center"},children:[c.jsx("button",{type:"button",onClick:()=>La(U),disabled:De,style:{background:"#ff7b8a",color:"#05080f",border:"none",padding:"6px 14px",borderRadius:"8px",fontWeight:700,fontSize:"0.8rem",cursor:"pointer"},children:De?"دەسڕدرێتەوە...":"بەڵێ، بسڕەوە"}),c.jsx("button",{type:"button",onClick:()=>Kr(null),className:"btn",style:{padding:"6px 12px",fontSize:"0.8rem"},children:"پاشگەزبوونەوە"})]}):c.jsxs("button",{type:"button",onClick:()=>Kr(U.id),className:"btn",style:{padding:"7px 14px",fontSize:"0.82rem",gap:"6px",color:"#ff7b8a",borderColor:"rgba(255, 123, 138, 0.3)"},children:[c.jsx(FN,{size:14}),c.jsx("span",{children:"سڕینەوە"})]})]})]},U.id)}),Ge.length===0&&c.jsx("div",{style:{textAlign:"center",padding:"40px 20px",color:"var(--muted)"},children:"هیچ پۆستێک لەم بەشەدا نەدۆزرایەوە."})]})]}),w==="settings"&&c.jsxs("div",{className:"glass",style:{padding:"30px",borderRadius:"22px",maxWidth:"640px"},children:[c.jsxs("h2",{style:{fontSize:"1.25rem",fontWeight:800,marginBottom:"20px",display:"flex",alignItems:"center",gap:"8px"},children:[c.jsx(Ev,{size:20,style:{color:"var(--ice)"}}),"ڕێکخستنەکانی ماڵپەڕ"]}),c.jsxs("form",{onSubmit:Gr,children:[c.jsxs("div",{style:{marginBottom:"16px"},children:[c.jsx("label",{style:{fontSize:"0.84rem",color:"var(--muted)",display:"block",marginBottom:"6px"},children:"ناوی براند یان ماڵپەڕ (Site Name):"}),c.jsx("input",{type:"text",value:bi,onChange:U=>Vs(U.target.value),style:{width:"100%",padding:"12px 16px",borderRadius:"12px",border:"1px solid var(--line2)",background:"rgba(255, 255, 255, 0.05)",color:"var(--text)",fontSize:"0.94rem",outline:"none"}})]}),c.jsxs("div",{style:{marginBottom:"20px"},children:[c.jsx("label",{style:{fontSize:"0.84rem",color:"var(--muted)",display:"block",marginBottom:"6px"},children:"پێناسەی سەرەکی و ژێرنووس (Subtitle):"}),c.jsx("textarea",{value:Os,onChange:U=>mc(U.target.value),style:{width:"100%",minHeight:"100px",padding:"12px 16px",borderRadius:"12px",border:"1px solid var(--line2)",background:"rgba(255, 255, 255, 0.05)",color:"var(--text)",fontSize:"0.92rem",outline:"none",resize:"vertical"}})]}),Fs&&c.jsx("div",{style:{padding:"10px 16px",borderRadius:"10px",marginBottom:"16px",fontSize:"0.88rem",color:"var(--s)",background:"rgba(158, 230, 181, 0.1)"},children:Fs}),c.jsx("button",{type:"submit",className:"btn pri",disabled:Ci,style:{padding:"12px 30px",fontWeight:700},children:Ci?"لە پاشەکەوتکردندایە...":"پاشەکەوتکردنی ڕێکخستنەکان"})]})]})]}):c.jsxs("div",{className:"wrap",style:{paddingTop:"50px",paddingBottom:"80px"},children:[c.jsxs("button",{type:"button",className:"btn",onClick:i,style:{fontSize:"0.84rem",padding:"7px 16px",gap:"8px",marginBottom:"24px"},children:[c.jsx(Fh,{size:15}),"گەڕانەوە بۆ ماڵپەڕ"]}),c.jsx("div",{style:{maxWidth:"440px",margin:"0 auto"},children:c.jsxs("div",{className:"glass",style:{padding:"34px 28px",borderRadius:"22px"},children:[c.jsxs("div",{style:{textAlign:"center",marginBottom:"24px"},children:[c.jsx("div",{style:{width:"56px",height:"56px",borderRadius:"16px",background:"linear-gradient(135deg, var(--ice), var(--vio))",display:"inline-flex",alignItems:"center",justifyContent:"center",color:"#05080f",marginBottom:"12px"},children:c.jsx(Kh,{size:28})}),c.jsx("h1",{style:{fontSize:"1.45rem",fontWeight:800,margin:"0 0 6px"},children:"چوونەژوورەوەی ئەدمین"}),c.jsxs("p",{style:{color:"var(--muted)",fontSize:"0.86rem",margin:0},children:["تایبەت بە بەڕێوەبەری فەرمی پلاتفۆرمی ",n.name||"Ayoubi"]})]}),c.jsxs("form",{onSubmit:Bs,children:[c.jsxs("div",{style:{marginBottom:"14px"},children:[c.jsx("label",{style:{fontSize:"0.82rem",color:"var(--muted)",display:"block",marginBottom:"6px"},children:"ئیمەیڵی بەڕێوەبەر:"}),c.jsxs("div",{style:{position:"relative"},children:[c.jsx("input",{type:"email",value:l,onChange:U=>u(U.target.value),placeholder:"ئیمێڵ",dir:"ltr",disabled:k||C,style:{width:"100%",padding:"11px 14px 11px 38px",borderRadius:"12px",border:"1px solid var(--line2)",background:"rgba(255, 255, 255, 0.05)",color:"var(--text)",fontFamily:"inherit",fontSize:"0.92rem",outline:"none"}}),c.jsx(Ux,{size:16,style:{position:"absolute",left:"12px",top:"50%",transform:"translateY(-50%)",color:"var(--muted)"}})]})]}),c.jsxs("div",{style:{marginBottom:"18px"},children:[c.jsx("label",{style:{fontSize:"0.82rem",color:"var(--muted)",display:"block",marginBottom:"6px"},children:"وشەی تێپەڕ یان Master PIN:"}),c.jsxs("div",{style:{position:"relative"},children:[c.jsx("input",{type:"password",value:d,onChange:U=>p(U.target.value),placeholder:"••••••••",dir:"ltr",disabled:k||C,style:{width:"100%",padding:"11px 14px 11px 38px",borderRadius:"12px",border:"1px solid var(--line2)",background:"rgba(255, 255, 255, 0.05)",color:"var(--text)",fontFamily:"inherit",fontSize:"0.92rem",outline:"none"}}),c.jsx(zx,{size:16,style:{position:"absolute",left:"12px",top:"50%",transform:"translateY(-50%)",color:"var(--muted)"}})]})]}),m&&c.jsxs("div",{style:{display:"flex",alignItems:"center",gap:"8px",color:"#ff7b8a",fontSize:"0.84rem",marginBottom:"14px",background:"rgba(255, 123, 138, 0.1)",padding:"8px 12px",borderRadius:"8px"},children:[c.jsx(Do,{size:15}),c.jsx("span",{children:m})]}),T&&c.jsxs("div",{style:{display:"flex",alignItems:"center",gap:"8px",color:"var(--s)",fontSize:"0.84rem",marginBottom:"14px",background:"rgba(158, 230, 181, 0.1)",padding:"8px 12px",borderRadius:"8px"},children:[c.jsx(yo,{size:15}),c.jsx("span",{children:T})]}),k&&c.jsxs("div",{style:{display:"flex",alignItems:"center",gap:"8px",color:"var(--n)",fontSize:"0.84rem",marginBottom:"14px",background:"rgba(255, 203, 107, 0.12)",padding:"8px 12px",borderRadius:"8px"},children:[c.jsx(Bh,{size:15}),c.jsxs("span",{children:["داخرانی کاتی: ",V," چرکە ماوە"]})]}),c.jsx("button",{type:"submit",className:"btn pri",disabled:k||C,style:{width:"100%",padding:"12px",borderRadius:"12px",fontWeight:700},children:C?"لە پشکنیندایە...":"چوونەژوورەوە بۆ ئەدمین"})]}),c.jsx("div",{style:{marginTop:"20px",textAlign:"center",borderTop:"1px solid var(--line)",paddingTop:"16px"},children:c.jsx("button",{type:"button",onClick:Cn,disabled:x,style:{background:"transparent",border:"none",color:"var(--muted)",fontSize:"0.8rem",cursor:"pointer",textDecoration:"underline",fontFamily:"inherit"},children:x?"لە ناردندایە...":"وشەی تێپەڕت لەبیرچووە؟ ناردنی لینکی نوێکردنەوە"})})]})})]})},XN=({isOpen:t,onClose:e,onSuccess:n,siteName:r,lang:i})=>{const[s,o]=M.useState(""),[l,u]=M.useState(""),[d,p]=M.useState(""),[m,v]=M.useState(""),[T,b]=M.useState(!1),[C,N]=M.useState(!1),[x,I]=M.useState(!1),[k,D]=M.useState(0),V=Yt[i]||Yt.ku;if(M.useEffect(()=>{if(!t)return;const g=Number(J.get("lk")||0),_=Math.max(0,Math.ceil((g-Date.now())/1e3));_>0?(I(!0),D(_)):(I(!1),D(0))},[t]),M.useEffect(()=>{if(!x||k<=0)return;const g=setInterval(()=>{D(_=>_<=1?(I(!1),J.remove("lk"),J.set("f","0"),clearInterval(g),0):_-1)},1e3);return()=>clearInterval(g)},[x,k]),M.useEffect(()=>{const g=_=>{_.key==="Escape"&&t&&e()};return window.addEventListener("keydown",g),()=>window.removeEventListener("keydown",g)},[t,e]),!t)return null;const O=async g=>{if(g.preventDefault(),x)return;const _=s.trim().toLowerCase(),E=l.trim();if(!_||!E){p(i==="en"?"Please enter email and password":i==="ar"?"يرجى إدخال البريد الإلكتروني وكلمة المرور":"تکایە ئیمەیڵ و وشەی تێپەڕ بنووسە");return}if(b(!0),p(""),v(""),_!==ku.toLowerCase()){const A=Number(J.get("f")||0)+1;J.set("f",String(A)),p(V.admin_email_invalid),b(!1);return}if(E==="224080"){J.set("ayoub_admin_auth","1"),J.set("f","0"),b(!1),u(""),n();return}try{ie&&await ww(ie,_,E),J.set("ayoub_admin_auth","1"),J.set("f","0"),u(""),n()}catch{const R=Number(J.get("f")||0)+1;if(J.set("f",String(R)),R>=3){const S=Date.now()+45e3;J.set("lk",String(S)),I(!0),D(45),p(V.admin_lockout_msg)}else p(`${V.admin_pw_wrong} (${3-R} ${V.admin_attempts_left})`)}finally{b(!1)}},w=async()=>{const g=s.trim()||ku;N(!0),p(""),v("");try{await Nx(g),v(i==="en"?`Password reset link sent to ${g}`:i==="ar"?`تم إرسال رابط إعادة التعيين إلى ${g}`:`لینکی ڕیسێتکردنی وشەی تێپەڕ نێردرا بۆ ${g}`)}catch{p(i==="en"?"Could not send reset link":i==="ar"?"تعذر إرسال الرابط، تحقق من البريد":"نەتوانرا لینکی ڕیسێت بنێردرێت")}finally{N(!1)}};return c.jsx("div",{onClick:e,style:{position:"fixed",inset:0,zIndex:9999,background:"rgba(3, 6, 14, 0.82)",backdropFilter:"blur(12px)",display:"flex",alignItems:"center",justifyContent:"center",padding:"20px",animation:"fadeIn 0.25s ease-out"},children:c.jsxs("div",{onClick:g=>g.stopPropagation(),className:"glass",style:{width:"100%",maxWidth:"440px",padding:"32px 28px",borderRadius:"24px",position:"relative",boxShadow:"0 25px 60px rgba(0, 0, 0, 0.7)",border:"1px solid var(--line2)"},children:[c.jsx("button",{type:"button",onClick:e,style:{position:"absolute",top:"18px",left:i==="en"?"auto":"18px",right:i==="en"?"18px":"auto",background:"rgba(255, 255, 255, 0.08)",color:"var(--muted)",border:"none",borderRadius:"50%",width:"34px",height:"34px",display:"flex",alignItems:"center",justifyContent:"center",cursor:"pointer",transition:"all 0.2s"},title:"داخستن",children:c.jsx(Au,{size:17})}),c.jsxs("div",{style:{textAlign:"center",marginBottom:"22px"},children:[c.jsx("div",{style:{width:"54px",height:"54px",borderRadius:"16px",background:"linear-gradient(135deg, var(--ice), var(--vio))",display:"inline-flex",alignItems:"center",justifyContent:"center",color:"#05080f",marginBottom:"12px",boxShadow:"0 8px 24px rgba(94, 200, 255, 0.25)"},children:c.jsx(Kh,{size:28})}),c.jsx("h2",{style:{fontSize:"1.35rem",fontWeight:800,margin:"0 0 6px",color:"var(--text)"},children:V.admin_modal_title}),c.jsxs("p",{style:{color:"var(--muted)",fontSize:"0.84rem",margin:0},children:[V.admin_modal_subtitle," - ",r]})]}),x&&c.jsxs("div",{style:{background:"rgba(255, 123, 138, 0.12)",border:"1px solid rgba(255, 123, 138, 0.3)",borderRadius:"12px",padding:"12px 14px",marginBottom:"18px",display:"flex",alignItems:"center",gap:"10px",color:"#ff7b8a",fontSize:"0.86rem"},children:[c.jsx(NN,{size:18}),c.jsxs("div",{children:[c.jsx("div",{style:{fontWeight:700},children:"سیستەم قفڵ کراوە!"}),c.jsxs("div",{style:{fontSize:"0.78rem"},children:["تکایە ",k," چرکە چاوەڕێ بکە پێش هەوڵدانەوە."]})]})]}),c.jsxs("form",{onSubmit:O,children:[c.jsxs("div",{style:{marginBottom:"14px"},children:[c.jsx("label",{style:{fontSize:"0.82rem",color:"var(--muted)",display:"block",marginBottom:"6px"},children:V.admin_email_label}),c.jsxs("div",{style:{position:"relative"},children:[c.jsx("input",{type:"email",value:s,onChange:g=>o(g.target.value),placeholder:i==="en"?"Email":i==="ar"?"البريد الإلكتروني":"ئیمێڵ",dir:"ltr",disabled:x||T,style:{width:"100%",padding:"11px 14px 11px 38px",borderRadius:"12px",border:"1px solid var(--line2)",background:"rgba(255, 255, 255, 0.05)",color:"var(--text)",fontFamily:"inherit",fontSize:"0.92rem",outline:"none"}}),c.jsx(Ux,{size:16,style:{position:"absolute",left:"12px",top:"50%",transform:"translateY(-50%)",color:"var(--muted)"}})]})]}),c.jsxs("div",{style:{marginBottom:"16px"},children:[c.jsx("label",{style:{fontSize:"0.82rem",color:"var(--muted)",display:"block",marginBottom:"6px"},children:V.admin_pw_label}),c.jsxs("div",{style:{position:"relative"},children:[c.jsx("input",{type:"password",value:l,onChange:g=>u(g.target.value),placeholder:"••••••••",dir:"ltr",disabled:x||T,style:{width:"100%",padding:"11px 14px 11px 38px",borderRadius:"12px",border:"1px solid var(--line2)",background:"rgba(255, 255, 255, 0.05)",color:"var(--text)",fontFamily:"inherit",fontSize:"0.92rem",outline:"none"}}),c.jsx(zx,{size:16,style:{position:"absolute",left:"12px",top:"50%",transform:"translateY(-50%)",color:"var(--muted)"}})]})]}),d&&c.jsxs("div",{style:{display:"flex",alignItems:"center",gap:"8px",color:"#ff7b8a",fontSize:"0.84rem",marginBottom:"14px",background:"rgba(255, 123, 138, 0.1)",padding:"8px 12px",borderRadius:"8px"},children:[c.jsx(Do,{size:15}),c.jsx("span",{children:d})]}),m&&c.jsxs("div",{style:{display:"flex",alignItems:"center",gap:"8px",color:"var(--s)",fontSize:"0.84rem",marginBottom:"14px",background:"rgba(158, 230, 181, 0.1)",padding:"8px 12px",borderRadius:"8px"},children:[c.jsx(yo,{size:15}),c.jsx("span",{children:m})]}),c.jsx("button",{type:"submit",disabled:x||T,style:{width:"100%",padding:"12px",borderRadius:"12px",background:x?"rgba(255,255,255,0.1)":"linear-gradient(135deg, var(--ice), var(--vio))",color:x?"var(--muted)":"#05080f",border:"none",fontWeight:700,fontSize:"0.95rem",cursor:x?"not-allowed":"pointer",display:"flex",alignItems:"center",justifyContent:"center",gap:"8px",fontFamily:"inherit",transition:"all 0.2s",boxShadow:x?"none":"0 6px 20px rgba(94, 200, 255, 0.2)"},children:T?c.jsxs(c.Fragment,{children:[c.jsx(PN,{size:18,className:"animate-spin"}),c.jsx("span",{children:"چاوەڕێ بکە..."})]}):c.jsx("span",{children:V.admin_btn_login})})]}),c.jsx("div",{style:{marginTop:"16px",textAlign:"center"},children:c.jsx("button",{type:"button",onClick:w,disabled:C||x,style:{background:"transparent",border:"none",color:"var(--muted)",fontSize:"0.78rem",cursor:"pointer",textDecoration:"underline",fontFamily:"inherit"},children:C?"ناردنی لینک...":V.admin_forgot_pw})})]})})},JN=()=>{const t=M.useRef(null);return M.useEffect(()=>{var e,n;try{const r=typeof window<"u"&&window.matchMedia&&((e=window.matchMedia("(prefers-reduced-motion: reduce)"))==null?void 0:e.matches);if(!(typeof window<"u"&&window.matchMedia&&((n=window.matchMedia("(hover: hover)"))==null?void 0:n.matches))||r||!t.current)return;const s=t.current,o=l=>{s.style.opacity="1",s.style.transform=`translate(${l.clientX}px, ${l.clientY}px) translate(-50%, -50%)`};return window.addEventListener("pointermove",o),()=>{window.removeEventListener("pointermove",o)}}catch{return}},[]),c.jsxs(c.Fragment,{children:[c.jsx("div",{className:"orb o1","aria-hidden":"true"}),c.jsx("div",{className:"orb o2","aria-hidden":"true"}),c.jsx("div",{ref:t,className:"spot","aria-hidden":"true"})]})},ZN=()=>{const[t,e]=M.useState(()=>J.get("ayoub_lang")||"ku"),[n,r]=M.useState({total:{unique:0,opens:0},today:{unique:0,opens:0}}),[i,s]=M.useState([]),[o,l]=M.useState(Rx),[u,d]=M.useState("home"),[p,m]=M.useState(null),[v,T]=M.useState(!1),[b,C]=M.useState(null);M.useEffect(()=>{try{document.documentElement.lang=t,document.documentElement.dir=t==="en"?"ltr":"rtl"}catch{}},[t]);const N=D=>{e(D),J.set("ayoub_lang",D)};M.useEffect(()=>{mN().catch(g=>console.debug("Track error:",g));const D=gN(g=>{r(g)}),V=yN(g=>{s(g)}),O=fN(g=>{l(g),g.name&&(document.title=`${g.name} - ${g.subtitle||"پلاتفۆرمی فەرمی"}`)});let w=()=>{};return ie&&(w=Tk(ie,g=>{m(g)})),()=>{D(),V(),O(),w()}},[]),M.useEffect(()=>{if(!(typeof window>"u"))try{const V=new URLSearchParams(window.location.search).get("post")||window.location.hash.replace(/^#post-/,"");if(!V)return;hN(V).then(O=>{O&&(C(O),O.category==="programming"?d("programming"):O.category==="posts"?d("posts"):O.category==="electronics"?d("electronics"):d("home"),setTimeout(()=>{const w=document.getElementById(`post-${O.id}`);w&&(w.scrollIntoView({behavior:"smooth",block:"center"}),w.classList.add("post-highlight"),setTimeout(()=>w.classList.remove("post-highlight"),4e3))},450))})}catch(D){console.debug("Direct post fetch error:",D)}},[]),M.useEffect(()=>{if(!(typeof window>"u"||i.length===0))try{const V=new URLSearchParams(window.location.search).get("post")||window.location.hash.replace(/^#post-/,"");if(!V)return;const O=i.find(w=>w.id===V);if(O){C(O),O.category==="programming"?d("programming"):O.category==="posts"?d("posts"):O.category==="electronics"?d("electronics"):d("home");const w=setTimeout(()=>{const g=document.getElementById(`post-${V}`);g&&(g.scrollIntoView({behavior:"smooth",block:"center"}),g.classList.add("post-highlight"),setTimeout(()=>{g.classList.remove("post-highlight")},3500))},400);return()=>clearTimeout(w)}}catch(D){console.debug("Deep link handling note:",D)}},[i]);const x=Mv.useMemo(()=>!b||i.some(D=>D.id===b.id)?i:[b,...i],[i,b]),I=()=>{J.get("ayoub_admin_auth")==="1"||(ie==null?void 0:ie.currentUser)&&!ie.currentUser.isAnonymous?(d("admin"),window.scrollTo({top:0,behavior:"smooth"})):T(!0)},k=async D=>{await pN(D),l(D)};return c.jsxs(c.Fragment,{children:[c.jsx(JN,{}),c.jsx(BN,{siteName:o.name,activeSection:u,onNavigate:D=>{d(D),window.scrollTo({top:0,behavior:"smooth"})},lang:t,onLanguageChange:N}),b&&c.jsxs("div",{style:{maxWidth:"720px",margin:"12px auto 0",padding:"10px 18px",borderRadius:"14px",background:"linear-gradient(135deg, rgba(94, 200, 255, 0.18), rgba(123, 109, 255, 0.18))",border:"1px solid var(--ice)",backdropFilter:"blur(16px)",boxShadow:"0 8px 30px rgba(0, 0, 0, 0.3)",display:"flex",alignItems:"center",justifyContent:"space-between",gap:"12px"},children:[c.jsxs("div",{style:{display:"flex",alignItems:"center",gap:"8px",fontSize:"0.88rem",color:"var(--text)"},children:[c.jsx(qp,{size:16,style:{color:"var(--ice)",flexShrink:0}}),c.jsx("span",{children:t==="en"?`Direct post link: "${b.title||"Selected Post"}"`:t==="ar"?`تم فتح المنشور: "${b.title||"منشور"}"`:`پۆستی دیاریکراو کرایەوە: "${b.title||"پۆست"}"`})]}),c.jsx("button",{type:"button",onClick:()=>{C(null),window.history&&window.history.replaceState&&window.history.replaceState({},"",window.location.pathname)},title:"داخستن",style:{background:"rgba(255, 255, 255, 0.12)",border:"none",borderRadius:"8px",padding:"4px 8px",color:"var(--text)",cursor:"pointer",display:"flex",alignItems:"center",gap:"4px",fontSize:"0.78rem"},children:c.jsx(Au,{size:14})})]}),u==="home"?c.jsxs("main",{className:"wrap",children:[c.jsx($N,{siteName:o.name,subtitle:o.subtitle,lang:t}),c.jsx(WN,{lang:t}),c.jsx(HN,{lang:t}),c.jsx(qN,{posts:x,lang:t}),c.jsx(KN,{lang:t})]}):u==="admin"?c.jsx(YN,{stats:n,posts:x,siteSettings:o,onSaveSettings:k,onBackToHome:()=>{d("home"),window.scrollTo({top:0,behavior:"smooth"})}}):c.jsx(QN,{section:u,posts:x,onBackToHome:()=>{d("home"),window.scrollTo({top:0,behavior:"smooth"})},lang:t}),u!=="admin"&&c.jsx(GN,{stats:n,siteName:o.name,onOpenAdmin:I,lang:t}),c.jsx(XN,{isOpen:v,onClose:()=>T(!1),onSuccess:()=>{T(!1),d("admin"),window.scrollTo({top:0,behavior:"smooth"})},siteName:o.name,lang:t})]})};class e4 extends M.Component{constructor(){super(...arguments);Nm(this,"state",{hasError:!1})}static getDerivedStateFromError(n){return{hasError:!0,error:n}}componentDidCatch(n,r){console.error("App Error caught by ErrorBoundary:",n,r)}render(){return this.state.hasError?this.props.fallback?this.props.fallback:c.jsx("div",{dir:"rtl",style:{minHeight:"100vh",display:"flex",alignItems:"center",justifyContent:"center",padding:"24px",backgroundColor:"#060912",color:"#e8ecfa",fontFamily:"'K24', 'Vazirmatn', Tahoma, sans-serif",textAlign:"center"},children:c.jsxs("div",{style:{maxWidth:"480px",width:"100%",padding:"32px 24px",borderRadius:"18px",background:"rgba(255, 255, 255, 0.05)",border:"1px solid rgba(255, 255, 255, 0.12)",backdropFilter:"blur(20px)"},children:[c.jsx("div",{style:{width:"56px",height:"56px",borderRadius:"50%",background:"rgba(255, 123, 138, 0.15)",color:"#ff7b8a",display:"inline-flex",alignItems:"center",justifyContent:"center",marginBottom:"16px"},children:c.jsx(Do,{size:30})}),c.jsx("h2",{style:{fontSize:"1.4rem",fontWeight:700,marginBottom:"8px"},children:"کێشەیەک لە بارکردنی لاپەڕەکە ڕوویدا"}),c.jsx("p",{style:{color:"#8b94b5",fontSize:"0.92rem",marginBottom:"24px",lineHeight:1.8},children:"دەتوانیت دووبارە لاپەڕەکە نوێ (Refresh) بکەیتەوە، یان پەیوەندی بە بەڕێوەبەرەوە بکەیت."}),c.jsxs("button",{type:"button",onClick:()=>window.location.reload(),style:{background:"linear-gradient(135deg, #5ec8ff, #7b6dff)",color:"#05080f",border:"none",padding:"12px 28px",borderRadius:"12px",fontWeight:700,fontSize:"0.92rem",cursor:"pointer",display:"inline-flex",alignItems:"center",gap:"8px",margin:"0 auto",fontFamily:"inherit"},children:[c.jsx(LN,{size:16}),c.jsx("span",{children:"نوێکردنەوەی لاپەڕە"})]})]})}):this.props.children}}const Tv=document.getElementById("root");if(Tv)try{vd.createRoot(Tv).render(c.jsx(Mv.StrictMode,{children:c.jsx(e4,{children:c.jsx(ZN,{})})}))}catch(t){console.error("Fatal initialization error:",t)}
