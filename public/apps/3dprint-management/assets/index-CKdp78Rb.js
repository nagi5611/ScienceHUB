var tx=Object.defineProperty;var nx=(r,e,t)=>e in r?tx(r,e,{enumerable:!0,configurable:!0,writable:!0,value:t}):r[e]=t;var Za=(r,e,t)=>nx(r,typeof e!="symbol"?e+"":e,t);(function(){const e=document.createElement("link").relList;if(e&&e.supports&&e.supports("modulepreload"))return;for(const o of document.querySelectorAll('link[rel="modulepreload"]'))s(o);new MutationObserver(o=>{for(const l of o)if(l.type==="childList")for(const u of l.addedNodes)u.tagName==="LINK"&&u.rel==="modulepreload"&&s(u)}).observe(document,{childList:!0,subtree:!0});function t(o){const l={};return o.integrity&&(l.integrity=o.integrity),o.referrerPolicy&&(l.referrerPolicy=o.referrerPolicy),o.crossOrigin==="use-credentials"?l.credentials="include":o.crossOrigin==="anonymous"?l.credentials="omit":l.credentials="same-origin",l}function s(o){if(o.ep)return;o.ep=!0;const l=t(o);fetch(o.href,l)}})();var i1=typeof globalThis<"u"?globalThis:typeof window<"u"?window:typeof global<"u"?global:typeof self<"u"?self:{};function ix(r){return r&&r.__esModule&&Object.prototype.hasOwnProperty.call(r,"default")?r.default:r}var td={exports:{}},Ja={},nd={exports:{}},_t={};/**
 * @license React
 * react.production.min.js
 *
 * Copyright (c) Facebook, Inc. and its affiliates.
 *
 * This source code is licensed under the MIT license found in the
 * LICENSE file in the root directory of this source tree.
 */var Tm;function rx(){if(Tm)return _t;Tm=1;var r=Symbol.for("react.element"),e=Symbol.for("react.portal"),t=Symbol.for("react.fragment"),s=Symbol.for("react.strict_mode"),o=Symbol.for("react.profiler"),l=Symbol.for("react.provider"),u=Symbol.for("react.context"),f=Symbol.for("react.forward_ref"),p=Symbol.for("react.suspense"),m=Symbol.for("react.memo"),g=Symbol.for("react.lazy"),x=Symbol.iterator;function _(F){return F===null||typeof F!="object"?null:(F=x&&F[x]||F["@@iterator"],typeof F=="function"?F:null)}var w={isMounted:function(){return!1},enqueueForceUpdate:function(){},enqueueReplaceState:function(){},enqueueSetState:function(){}},E=Object.assign,A={};function S(F,ee,Ne){this.props=F,this.context=ee,this.refs=A,this.updater=Ne||w}S.prototype.isReactComponent={},S.prototype.setState=function(F,ee){if(typeof F!="object"&&typeof F!="function"&&F!=null)throw Error("setState(...): takes an object of state variables to update or a function which returns an object of state variables.");this.updater.enqueueSetState(this,F,ee,"setState")},S.prototype.forceUpdate=function(F){this.updater.enqueueForceUpdate(this,F,"forceUpdate")};function y(){}y.prototype=S.prototype;function P(F,ee,Ne){this.props=F,this.context=ee,this.refs=A,this.updater=Ne||w}var U=P.prototype=new y;U.constructor=P,E(U,S.prototype),U.isPureReactComponent=!0;var I=Array.isArray,k=Object.prototype.hasOwnProperty,N={current:null},M={key:!0,ref:!0,__self:!0,__source:!0};function C(F,ee,Ne){var oe,xe={},Te=null,De=null;if(ee!=null)for(oe in ee.ref!==void 0&&(De=ee.ref),ee.key!==void 0&&(Te=""+ee.key),ee)k.call(ee,oe)&&!M.hasOwnProperty(oe)&&(xe[oe]=ee[oe]);var Se=arguments.length-2;if(Se===1)xe.children=Ne;else if(1<Se){for(var ze=Array(Se),vt=0;vt<Se;vt++)ze[vt]=arguments[vt+2];xe.children=ze}if(F&&F.defaultProps)for(oe in Se=F.defaultProps,Se)xe[oe]===void 0&&(xe[oe]=Se[oe]);return{$$typeof:r,type:F,key:Te,ref:De,props:xe,_owner:N.current}}function X(F,ee){return{$$typeof:r,type:F.type,key:ee,ref:F.ref,props:F.props,_owner:F._owner}}function O(F){return typeof F=="object"&&F!==null&&F.$$typeof===r}function L(F){var ee={"=":"=0",":":"=2"};return"$"+F.replace(/[=:]/g,function(Ne){return ee[Ne]})}var W=/\/+/g;function V(F,ee){return typeof F=="object"&&F!==null&&F.key!=null?L(""+F.key):ee.toString(36)}function Z(F,ee,Ne,oe,xe){var Te=typeof F;(Te==="undefined"||Te==="boolean")&&(F=null);var De=!1;if(F===null)De=!0;else switch(Te){case"string":case"number":De=!0;break;case"object":switch(F.$$typeof){case r:case e:De=!0}}if(De)return De=F,xe=xe(De),F=oe===""?"."+V(De,0):oe,I(xe)?(Ne="",F!=null&&(Ne=F.replace(W,"$&/")+"/"),Z(xe,ee,Ne,"",function(vt){return vt})):xe!=null&&(O(xe)&&(xe=X(xe,Ne+(!xe.key||De&&De.key===xe.key?"":(""+xe.key).replace(W,"$&/")+"/")+F)),ee.push(xe)),1;if(De=0,oe=oe===""?".":oe+":",I(F))for(var Se=0;Se<F.length;Se++){Te=F[Se];var ze=oe+V(Te,Se);De+=Z(Te,ee,Ne,ze,xe)}else if(ze=_(F),typeof ze=="function")for(F=ze.call(F),Se=0;!(Te=F.next()).done;)Te=Te.value,ze=oe+V(Te,Se++),De+=Z(Te,ee,Ne,ze,xe);else if(Te==="object")throw ee=String(F),Error("Objects are not valid as a React child (found: "+(ee==="[object Object]"?"object with keys {"+Object.keys(F).join(", ")+"}":ee)+"). If you meant to render a collection of children, use an array instead.");return De}function re(F,ee,Ne){if(F==null)return F;var oe=[],xe=0;return Z(F,oe,"","",function(Te){return ee.call(Ne,Te,xe++)}),oe}function ue(F){if(F._status===-1){var ee=F._result;ee=ee(),ee.then(function(Ne){(F._status===0||F._status===-1)&&(F._status=1,F._result=Ne)},function(Ne){(F._status===0||F._status===-1)&&(F._status=2,F._result=Ne)}),F._status===-1&&(F._status=0,F._result=ee)}if(F._status===1)return F._result.default;throw F._result}var ne={current:null},J={transition:null},$={ReactCurrentDispatcher:ne,ReactCurrentBatchConfig:J,ReactCurrentOwner:N};function B(){throw Error("act(...) is not supported in production builds of React.")}return _t.Children={map:re,forEach:function(F,ee,Ne){re(F,function(){ee.apply(this,arguments)},Ne)},count:function(F){var ee=0;return re(F,function(){ee++}),ee},toArray:function(F){return re(F,function(ee){return ee})||[]},only:function(F){if(!O(F))throw Error("React.Children.only expected to receive a single React element child.");return F}},_t.Component=S,_t.Fragment=t,_t.Profiler=o,_t.PureComponent=P,_t.StrictMode=s,_t.Suspense=p,_t.__SECRET_INTERNALS_DO_NOT_USE_OR_YOU_WILL_BE_FIRED=$,_t.act=B,_t.cloneElement=function(F,ee,Ne){if(F==null)throw Error("React.cloneElement(...): The argument must be a React element, but you passed "+F+".");var oe=E({},F.props),xe=F.key,Te=F.ref,De=F._owner;if(ee!=null){if(ee.ref!==void 0&&(Te=ee.ref,De=N.current),ee.key!==void 0&&(xe=""+ee.key),F.type&&F.type.defaultProps)var Se=F.type.defaultProps;for(ze in ee)k.call(ee,ze)&&!M.hasOwnProperty(ze)&&(oe[ze]=ee[ze]===void 0&&Se!==void 0?Se[ze]:ee[ze])}var ze=arguments.length-2;if(ze===1)oe.children=Ne;else if(1<ze){Se=Array(ze);for(var vt=0;vt<ze;vt++)Se[vt]=arguments[vt+2];oe.children=Se}return{$$typeof:r,type:F.type,key:xe,ref:Te,props:oe,_owner:De}},_t.createContext=function(F){return F={$$typeof:u,_currentValue:F,_currentValue2:F,_threadCount:0,Provider:null,Consumer:null,_defaultValue:null,_globalName:null},F.Provider={$$typeof:l,_context:F},F.Consumer=F},_t.createElement=C,_t.createFactory=function(F){var ee=C.bind(null,F);return ee.type=F,ee},_t.createRef=function(){return{current:null}},_t.forwardRef=function(F){return{$$typeof:f,render:F}},_t.isValidElement=O,_t.lazy=function(F){return{$$typeof:g,_payload:{_status:-1,_result:F},_init:ue}},_t.memo=function(F,ee){return{$$typeof:m,type:F,compare:ee===void 0?null:ee}},_t.startTransition=function(F){var ee=J.transition;J.transition={};try{F()}finally{J.transition=ee}},_t.unstable_act=B,_t.useCallback=function(F,ee){return ne.current.useCallback(F,ee)},_t.useContext=function(F){return ne.current.useContext(F)},_t.useDebugValue=function(){},_t.useDeferredValue=function(F){return ne.current.useDeferredValue(F)},_t.useEffect=function(F,ee){return ne.current.useEffect(F,ee)},_t.useId=function(){return ne.current.useId()},_t.useImperativeHandle=function(F,ee,Ne){return ne.current.useImperativeHandle(F,ee,Ne)},_t.useInsertionEffect=function(F,ee){return ne.current.useInsertionEffect(F,ee)},_t.useLayoutEffect=function(F,ee){return ne.current.useLayoutEffect(F,ee)},_t.useMemo=function(F,ee){return ne.current.useMemo(F,ee)},_t.useReducer=function(F,ee,Ne){return ne.current.useReducer(F,ee,Ne)},_t.useRef=function(F){return ne.current.useRef(F)},_t.useState=function(F){return ne.current.useState(F)},_t.useSyncExternalStore=function(F,ee,Ne){return ne.current.useSyncExternalStore(F,ee,Ne)},_t.useTransition=function(){return ne.current.useTransition()},_t.version="18.3.1",_t}var bm;function Df(){return bm||(bm=1,nd.exports=rx()),nd.exports}/**
 * @license React
 * react-jsx-runtime.production.min.js
 *
 * Copyright (c) Facebook, Inc. and its affiliates.
 *
 * This source code is licensed under the MIT license found in the
 * LICENSE file in the root directory of this source tree.
 */var Am;function sx(){if(Am)return Ja;Am=1;var r=Df(),e=Symbol.for("react.element"),t=Symbol.for("react.fragment"),s=Object.prototype.hasOwnProperty,o=r.__SECRET_INTERNALS_DO_NOT_USE_OR_YOU_WILL_BE_FIRED.ReactCurrentOwner,l={key:!0,ref:!0,__self:!0,__source:!0};function u(f,p,m){var g,x={},_=null,w=null;m!==void 0&&(_=""+m),p.key!==void 0&&(_=""+p.key),p.ref!==void 0&&(w=p.ref);for(g in p)s.call(p,g)&&!l.hasOwnProperty(g)&&(x[g]=p[g]);if(f&&f.defaultProps)for(g in p=f.defaultProps,p)x[g]===void 0&&(x[g]=p[g]);return{$$typeof:e,type:f,key:_,ref:w,props:x,_owner:o.current}}return Ja.Fragment=t,Ja.jsx=u,Ja.jsxs=u,Ja}var Rm;function ax(){return Rm||(Rm=1,td.exports=sx()),td.exports}var d=ax(),ox=Df();const _e=ix(ox);var wl={},id={exports:{}},Gn={},rd={exports:{}},sd={};/**
 * @license React
 * scheduler.production.min.js
 *
 * Copyright (c) Facebook, Inc. and its affiliates.
 *
 * This source code is licensed under the MIT license found in the
 * LICENSE file in the root directory of this source tree.
 */var Cm;function lx(){return Cm||(Cm=1,(function(r){function e(J,$){var B=J.length;J.push($);e:for(;0<B;){var F=B-1>>>1,ee=J[F];if(0<o(ee,$))J[F]=$,J[B]=ee,B=F;else break e}}function t(J){return J.length===0?null:J[0]}function s(J){if(J.length===0)return null;var $=J[0],B=J.pop();if(B!==$){J[0]=B;e:for(var F=0,ee=J.length,Ne=ee>>>1;F<Ne;){var oe=2*(F+1)-1,xe=J[oe],Te=oe+1,De=J[Te];if(0>o(xe,B))Te<ee&&0>o(De,xe)?(J[F]=De,J[Te]=B,F=Te):(J[F]=xe,J[oe]=B,F=oe);else if(Te<ee&&0>o(De,B))J[F]=De,J[Te]=B,F=Te;else break e}}return $}function o(J,$){var B=J.sortIndex-$.sortIndex;return B!==0?B:J.id-$.id}if(typeof performance=="object"&&typeof performance.now=="function"){var l=performance;r.unstable_now=function(){return l.now()}}else{var u=Date,f=u.now();r.unstable_now=function(){return u.now()-f}}var p=[],m=[],g=1,x=null,_=3,w=!1,E=!1,A=!1,S=typeof setTimeout=="function"?setTimeout:null,y=typeof clearTimeout=="function"?clearTimeout:null,P=typeof setImmediate<"u"?setImmediate:null;typeof navigator<"u"&&navigator.scheduling!==void 0&&navigator.scheduling.isInputPending!==void 0&&navigator.scheduling.isInputPending.bind(navigator.scheduling);function U(J){for(var $=t(m);$!==null;){if($.callback===null)s(m);else if($.startTime<=J)s(m),$.sortIndex=$.expirationTime,e(p,$);else break;$=t(m)}}function I(J){if(A=!1,U(J),!E)if(t(p)!==null)E=!0,ue(k);else{var $=t(m);$!==null&&ne(I,$.startTime-J)}}function k(J,$){E=!1,A&&(A=!1,y(C),C=-1),w=!0;var B=_;try{for(U($),x=t(p);x!==null&&(!(x.expirationTime>$)||J&&!L());){var F=x.callback;if(typeof F=="function"){x.callback=null,_=x.priorityLevel;var ee=F(x.expirationTime<=$);$=r.unstable_now(),typeof ee=="function"?x.callback=ee:x===t(p)&&s(p),U($)}else s(p);x=t(p)}if(x!==null)var Ne=!0;else{var oe=t(m);oe!==null&&ne(I,oe.startTime-$),Ne=!1}return Ne}finally{x=null,_=B,w=!1}}var N=!1,M=null,C=-1,X=5,O=-1;function L(){return!(r.unstable_now()-O<X)}function W(){if(M!==null){var J=r.unstable_now();O=J;var $=!0;try{$=M(!0,J)}finally{$?V():(N=!1,M=null)}}else N=!1}var V;if(typeof P=="function")V=function(){P(W)};else if(typeof MessageChannel<"u"){var Z=new MessageChannel,re=Z.port2;Z.port1.onmessage=W,V=function(){re.postMessage(null)}}else V=function(){S(W,0)};function ue(J){M=J,N||(N=!0,V())}function ne(J,$){C=S(function(){J(r.unstable_now())},$)}r.unstable_IdlePriority=5,r.unstable_ImmediatePriority=1,r.unstable_LowPriority=4,r.unstable_NormalPriority=3,r.unstable_Profiling=null,r.unstable_UserBlockingPriority=2,r.unstable_cancelCallback=function(J){J.callback=null},r.unstable_continueExecution=function(){E||w||(E=!0,ue(k))},r.unstable_forceFrameRate=function(J){0>J||125<J?console.error("forceFrameRate takes a positive int between 0 and 125, forcing frame rates higher than 125 fps is not supported"):X=0<J?Math.floor(1e3/J):5},r.unstable_getCurrentPriorityLevel=function(){return _},r.unstable_getFirstCallbackNode=function(){return t(p)},r.unstable_next=function(J){switch(_){case 1:case 2:case 3:var $=3;break;default:$=_}var B=_;_=$;try{return J()}finally{_=B}},r.unstable_pauseExecution=function(){},r.unstable_requestPaint=function(){},r.unstable_runWithPriority=function(J,$){switch(J){case 1:case 2:case 3:case 4:case 5:break;default:J=3}var B=_;_=J;try{return $()}finally{_=B}},r.unstable_scheduleCallback=function(J,$,B){var F=r.unstable_now();switch(typeof B=="object"&&B!==null?(B=B.delay,B=typeof B=="number"&&0<B?F+B:F):B=F,J){case 1:var ee=-1;break;case 2:ee=250;break;case 5:ee=1073741823;break;case 4:ee=1e4;break;default:ee=5e3}return ee=B+ee,J={id:g++,callback:$,priorityLevel:J,startTime:B,expirationTime:ee,sortIndex:-1},B>F?(J.sortIndex=B,e(m,J),t(p)===null&&J===t(m)&&(A?(y(C),C=-1):A=!0,ne(I,B-F))):(J.sortIndex=ee,e(p,J),E||w||(E=!0,ue(k))),J},r.unstable_shouldYield=L,r.unstable_wrapCallback=function(J){var $=_;return function(){var B=_;_=$;try{return J.apply(this,arguments)}finally{_=B}}}})(sd)),sd}var Nm;function cx(){return Nm||(Nm=1,rd.exports=lx()),rd.exports}/**
 * @license React
 * react-dom.production.min.js
 *
 * Copyright (c) Facebook, Inc. and its affiliates.
 *
 * This source code is licensed under the MIT license found in the
 * LICENSE file in the root directory of this source tree.
 */var Pm;function ux(){if(Pm)return Gn;Pm=1;var r=Df(),e=cx();function t(n){for(var i="https://reactjs.org/docs/error-decoder.html?invariant="+n,a=1;a<arguments.length;a++)i+="&args[]="+encodeURIComponent(arguments[a]);return"Minified React error #"+n+"; visit "+i+" for the full message or use the non-minified dev environment for full errors and additional helpful warnings."}var s=new Set,o={};function l(n,i){u(n,i),u(n+"Capture",i)}function u(n,i){for(o[n]=i,n=0;n<i.length;n++)s.add(i[n])}var f=!(typeof window>"u"||typeof window.document>"u"||typeof window.document.createElement>"u"),p=Object.prototype.hasOwnProperty,m=/^[:A-Z_a-z\u00C0-\u00D6\u00D8-\u00F6\u00F8-\u02FF\u0370-\u037D\u037F-\u1FFF\u200C-\u200D\u2070-\u218F\u2C00-\u2FEF\u3001-\uD7FF\uF900-\uFDCF\uFDF0-\uFFFD][:A-Z_a-z\u00C0-\u00D6\u00D8-\u00F6\u00F8-\u02FF\u0370-\u037D\u037F-\u1FFF\u200C-\u200D\u2070-\u218F\u2C00-\u2FEF\u3001-\uD7FF\uF900-\uFDCF\uFDF0-\uFFFD\-.0-9\u00B7\u0300-\u036F\u203F-\u2040]*$/,g={},x={};function _(n){return p.call(x,n)?!0:p.call(g,n)?!1:m.test(n)?x[n]=!0:(g[n]=!0,!1)}function w(n,i,a,c){if(a!==null&&a.type===0)return!1;switch(typeof i){case"function":case"symbol":return!0;case"boolean":return c?!1:a!==null?!a.acceptsBooleans:(n=n.toLowerCase().slice(0,5),n!=="data-"&&n!=="aria-");default:return!1}}function E(n,i,a,c){if(i===null||typeof i>"u"||w(n,i,a,c))return!0;if(c)return!1;if(a!==null)switch(a.type){case 3:return!i;case 4:return i===!1;case 5:return isNaN(i);case 6:return isNaN(i)||1>i}return!1}function A(n,i,a,c,h,v,T){this.acceptsBooleans=i===2||i===3||i===4,this.attributeName=c,this.attributeNamespace=h,this.mustUseProperty=a,this.propertyName=n,this.type=i,this.sanitizeURL=v,this.removeEmptyString=T}var S={};"children dangerouslySetInnerHTML defaultValue defaultChecked innerHTML suppressContentEditableWarning suppressHydrationWarning style".split(" ").forEach(function(n){S[n]=new A(n,0,!1,n,null,!1,!1)}),[["acceptCharset","accept-charset"],["className","class"],["htmlFor","for"],["httpEquiv","http-equiv"]].forEach(function(n){var i=n[0];S[i]=new A(i,1,!1,n[1],null,!1,!1)}),["contentEditable","draggable","spellCheck","value"].forEach(function(n){S[n]=new A(n,2,!1,n.toLowerCase(),null,!1,!1)}),["autoReverse","externalResourcesRequired","focusable","preserveAlpha"].forEach(function(n){S[n]=new A(n,2,!1,n,null,!1,!1)}),"allowFullScreen async autoFocus autoPlay controls default defer disabled disablePictureInPicture disableRemotePlayback formNoValidate hidden loop noModule noValidate open playsInline readOnly required reversed scoped seamless itemScope".split(" ").forEach(function(n){S[n]=new A(n,3,!1,n.toLowerCase(),null,!1,!1)}),["checked","multiple","muted","selected"].forEach(function(n){S[n]=new A(n,3,!0,n,null,!1,!1)}),["capture","download"].forEach(function(n){S[n]=new A(n,4,!1,n,null,!1,!1)}),["cols","rows","size","span"].forEach(function(n){S[n]=new A(n,6,!1,n,null,!1,!1)}),["rowSpan","start"].forEach(function(n){S[n]=new A(n,5,!1,n.toLowerCase(),null,!1,!1)});var y=/[\-:]([a-z])/g;function P(n){return n[1].toUpperCase()}"accent-height alignment-baseline arabic-form baseline-shift cap-height clip-path clip-rule color-interpolation color-interpolation-filters color-profile color-rendering dominant-baseline enable-background fill-opacity fill-rule flood-color flood-opacity font-family font-size font-size-adjust font-stretch font-style font-variant font-weight glyph-name glyph-orientation-horizontal glyph-orientation-vertical horiz-adv-x horiz-origin-x image-rendering letter-spacing lighting-color marker-end marker-mid marker-start overline-position overline-thickness paint-order panose-1 pointer-events rendering-intent shape-rendering stop-color stop-opacity strikethrough-position strikethrough-thickness stroke-dasharray stroke-dashoffset stroke-linecap stroke-linejoin stroke-miterlimit stroke-opacity stroke-width text-anchor text-decoration text-rendering underline-position underline-thickness unicode-bidi unicode-range units-per-em v-alphabetic v-hanging v-ideographic v-mathematical vector-effect vert-adv-y vert-origin-x vert-origin-y word-spacing writing-mode xmlns:xlink x-height".split(" ").forEach(function(n){var i=n.replace(y,P);S[i]=new A(i,1,!1,n,null,!1,!1)}),"xlink:actuate xlink:arcrole xlink:role xlink:show xlink:title xlink:type".split(" ").forEach(function(n){var i=n.replace(y,P);S[i]=new A(i,1,!1,n,"http://www.w3.org/1999/xlink",!1,!1)}),["xml:base","xml:lang","xml:space"].forEach(function(n){var i=n.replace(y,P);S[i]=new A(i,1,!1,n,"http://www.w3.org/XML/1998/namespace",!1,!1)}),["tabIndex","crossOrigin"].forEach(function(n){S[n]=new A(n,1,!1,n.toLowerCase(),null,!1,!1)}),S.xlinkHref=new A("xlinkHref",1,!1,"xlink:href","http://www.w3.org/1999/xlink",!0,!1),["src","href","action","formAction"].forEach(function(n){S[n]=new A(n,1,!1,n.toLowerCase(),null,!0,!0)});function U(n,i,a,c){var h=S.hasOwnProperty(i)?S[i]:null;(h!==null?h.type!==0:c||!(2<i.length)||i[0]!=="o"&&i[0]!=="O"||i[1]!=="n"&&i[1]!=="N")&&(E(i,a,h,c)&&(a=null),c||h===null?_(i)&&(a===null?n.removeAttribute(i):n.setAttribute(i,""+a)):h.mustUseProperty?n[h.propertyName]=a===null?h.type===3?!1:"":a:(i=h.attributeName,c=h.attributeNamespace,a===null?n.removeAttribute(i):(h=h.type,a=h===3||h===4&&a===!0?"":""+a,c?n.setAttributeNS(c,i,a):n.setAttribute(i,a))))}var I=r.__SECRET_INTERNALS_DO_NOT_USE_OR_YOU_WILL_BE_FIRED,k=Symbol.for("react.element"),N=Symbol.for("react.portal"),M=Symbol.for("react.fragment"),C=Symbol.for("react.strict_mode"),X=Symbol.for("react.profiler"),O=Symbol.for("react.provider"),L=Symbol.for("react.context"),W=Symbol.for("react.forward_ref"),V=Symbol.for("react.suspense"),Z=Symbol.for("react.suspense_list"),re=Symbol.for("react.memo"),ue=Symbol.for("react.lazy"),ne=Symbol.for("react.offscreen"),J=Symbol.iterator;function $(n){return n===null||typeof n!="object"?null:(n=J&&n[J]||n["@@iterator"],typeof n=="function"?n:null)}var B=Object.assign,F;function ee(n){if(F===void 0)try{throw Error()}catch(a){var i=a.stack.trim().match(/\n( *(at )?)/);F=i&&i[1]||""}return`
`+F+n}var Ne=!1;function oe(n,i){if(!n||Ne)return"";Ne=!0;var a=Error.prepareStackTrace;Error.prepareStackTrace=void 0;try{if(i)if(i=function(){throw Error()},Object.defineProperty(i.prototype,"props",{set:function(){throw Error()}}),typeof Reflect=="object"&&Reflect.construct){try{Reflect.construct(i,[])}catch(pe){var c=pe}Reflect.construct(n,[],i)}else{try{i.call()}catch(pe){c=pe}n.call(i.prototype)}else{try{throw Error()}catch(pe){c=pe}n()}}catch(pe){if(pe&&c&&typeof pe.stack=="string"){for(var h=pe.stack.split(`
`),v=c.stack.split(`
`),T=h.length-1,G=v.length-1;1<=T&&0<=G&&h[T]!==v[G];)G--;for(;1<=T&&0<=G;T--,G--)if(h[T]!==v[G]){if(T!==1||G!==1)do if(T--,G--,0>G||h[T]!==v[G]){var K=`
`+h[T].replace(" at new "," at ");return n.displayName&&K.includes("<anonymous>")&&(K=K.replace("<anonymous>",n.displayName)),K}while(1<=T&&0<=G);break}}}finally{Ne=!1,Error.prepareStackTrace=a}return(n=n?n.displayName||n.name:"")?ee(n):""}function xe(n){switch(n.tag){case 5:return ee(n.type);case 16:return ee("Lazy");case 13:return ee("Suspense");case 19:return ee("SuspenseList");case 0:case 2:case 15:return n=oe(n.type,!1),n;case 11:return n=oe(n.type.render,!1),n;case 1:return n=oe(n.type,!0),n;default:return""}}function Te(n){if(n==null)return null;if(typeof n=="function")return n.displayName||n.name||null;if(typeof n=="string")return n;switch(n){case M:return"Fragment";case N:return"Portal";case X:return"Profiler";case C:return"StrictMode";case V:return"Suspense";case Z:return"SuspenseList"}if(typeof n=="object")switch(n.$$typeof){case L:return(n.displayName||"Context")+".Consumer";case O:return(n._context.displayName||"Context")+".Provider";case W:var i=n.render;return n=n.displayName,n||(n=i.displayName||i.name||"",n=n!==""?"ForwardRef("+n+")":"ForwardRef"),n;case re:return i=n.displayName||null,i!==null?i:Te(n.type)||"Memo";case ue:i=n._payload,n=n._init;try{return Te(n(i))}catch{}}return null}function De(n){var i=n.type;switch(n.tag){case 24:return"Cache";case 9:return(i.displayName||"Context")+".Consumer";case 10:return(i._context.displayName||"Context")+".Provider";case 18:return"DehydratedFragment";case 11:return n=i.render,n=n.displayName||n.name||"",i.displayName||(n!==""?"ForwardRef("+n+")":"ForwardRef");case 7:return"Fragment";case 5:return i;case 4:return"Portal";case 3:return"Root";case 6:return"Text";case 16:return Te(i);case 8:return i===C?"StrictMode":"Mode";case 22:return"Offscreen";case 12:return"Profiler";case 21:return"Scope";case 13:return"Suspense";case 19:return"SuspenseList";case 25:return"TracingMarker";case 1:case 0:case 17:case 2:case 14:case 15:if(typeof i=="function")return i.displayName||i.name||null;if(typeof i=="string")return i}return null}function Se(n){switch(typeof n){case"boolean":case"number":case"string":case"undefined":return n;case"object":return n;default:return""}}function ze(n){var i=n.type;return(n=n.nodeName)&&n.toLowerCase()==="input"&&(i==="checkbox"||i==="radio")}function vt(n){var i=ze(n)?"checked":"value",a=Object.getOwnPropertyDescriptor(n.constructor.prototype,i),c=""+n[i];if(!n.hasOwnProperty(i)&&typeof a<"u"&&typeof a.get=="function"&&typeof a.set=="function"){var h=a.get,v=a.set;return Object.defineProperty(n,i,{configurable:!0,get:function(){return h.call(this)},set:function(T){c=""+T,v.call(this,T)}}),Object.defineProperty(n,i,{enumerable:a.enumerable}),{getValue:function(){return c},setValue:function(T){c=""+T},stopTracking:function(){n._valueTracker=null,delete n[i]}}}}function et(n){n._valueTracker||(n._valueTracker=vt(n))}function Ve(n){if(!n)return!1;var i=n._valueTracker;if(!i)return!0;var a=i.getValue(),c="";return n&&(c=ze(n)?n.checked?"true":"false":n.value),n=c,n!==a?(i.setValue(n),!0):!1}function ft(n){if(n=n||(typeof document<"u"?document:void 0),typeof n>"u")return null;try{return n.activeElement||n.body}catch{return n.body}}function ht(n,i){var a=i.checked;return B({},i,{defaultChecked:void 0,defaultValue:void 0,value:void 0,checked:a??n._wrapperState.initialChecked})}function Bt(n,i){var a=i.defaultValue==null?"":i.defaultValue,c=i.checked!=null?i.checked:i.defaultChecked;a=Se(i.value!=null?i.value:a),n._wrapperState={initialChecked:c,initialValue:a,controlled:i.type==="checkbox"||i.type==="radio"?i.checked!=null:i.value!=null}}function Lt(n,i){i=i.checked,i!=null&&U(n,"checked",i,!1)}function nn(n,i){Lt(n,i);var a=Se(i.value),c=i.type;if(a!=null)c==="number"?(a===0&&n.value===""||n.value!=a)&&(n.value=""+a):n.value!==""+a&&(n.value=""+a);else if(c==="submit"||c==="reset"){n.removeAttribute("value");return}i.hasOwnProperty("value")?on(n,i.type,a):i.hasOwnProperty("defaultValue")&&on(n,i.type,Se(i.defaultValue)),i.checked==null&&i.defaultChecked!=null&&(n.defaultChecked=!!i.defaultChecked)}function Pt(n,i,a){if(i.hasOwnProperty("value")||i.hasOwnProperty("defaultValue")){var c=i.type;if(!(c!=="submit"&&c!=="reset"||i.value!==void 0&&i.value!==null))return;i=""+n._wrapperState.initialValue,a||i===n.value||(n.value=i),n.defaultValue=i}a=n.name,a!==""&&(n.name=""),n.defaultChecked=!!n._wrapperState.initialChecked,a!==""&&(n.name=a)}function on(n,i,a){(i!=="number"||ft(n.ownerDocument)!==n)&&(a==null?n.defaultValue=""+n._wrapperState.initialValue:n.defaultValue!==""+a&&(n.defaultValue=""+a))}var zt=Array.isArray;function qt(n,i,a,c){if(n=n.options,i){i={};for(var h=0;h<a.length;h++)i["$"+a[h]]=!0;for(a=0;a<n.length;a++)h=i.hasOwnProperty("$"+n[a].value),n[a].selected!==h&&(n[a].selected=h),h&&c&&(n[a].defaultSelected=!0)}else{for(a=""+Se(a),i=null,h=0;h<n.length;h++){if(n[h].value===a){n[h].selected=!0,c&&(n[h].defaultSelected=!0);return}i!==null||n[h].disabled||(i=n[h])}i!==null&&(i.selected=!0)}}function gn(n,i){if(i.dangerouslySetInnerHTML!=null)throw Error(t(91));return B({},i,{value:void 0,defaultValue:void 0,children:""+n._wrapperState.initialValue})}function Sn(n,i){var a=i.value;if(a==null){if(a=i.children,i=i.defaultValue,a!=null){if(i!=null)throw Error(t(92));if(zt(a)){if(1<a.length)throw Error(t(93));a=a[0]}i=a}i==null&&(i=""),a=i}n._wrapperState={initialValue:Se(a)}}function Q(n,i){var a=Se(i.value),c=Se(i.defaultValue);a!=null&&(a=""+a,a!==n.value&&(n.value=a),i.defaultValue==null&&n.defaultValue!==a&&(n.defaultValue=a)),c!=null&&(n.defaultValue=""+c)}function yn(n){var i=n.textContent;i===n._wrapperState.initialValue&&i!==""&&i!==null&&(n.value=i)}function Dt(n){switch(n){case"svg":return"http://www.w3.org/2000/svg";case"math":return"http://www.w3.org/1998/Math/MathML";default:return"http://www.w3.org/1999/xhtml"}}function Rt(n,i){return n==null||n==="http://www.w3.org/1999/xhtml"?Dt(i):n==="http://www.w3.org/2000/svg"&&i==="foreignObject"?"http://www.w3.org/1999/xhtml":n}var Le,jt=(function(n){return typeof MSApp<"u"&&MSApp.execUnsafeLocalFunction?function(i,a,c,h){MSApp.execUnsafeLocalFunction(function(){return n(i,a,c,h)})}:n})(function(n,i){if(n.namespaceURI!=="http://www.w3.org/2000/svg"||"innerHTML"in n)n.innerHTML=i;else{for(Le=Le||document.createElement("div"),Le.innerHTML="<svg>"+i.valueOf().toString()+"</svg>",i=Le.firstChild;n.firstChild;)n.removeChild(n.firstChild);for(;i.firstChild;)n.appendChild(i.firstChild)}});function tt(n,i){if(i){var a=n.firstChild;if(a&&a===n.lastChild&&a.nodeType===3){a.nodeValue=i;return}}n.textContent=i}var it={animationIterationCount:!0,aspectRatio:!0,borderImageOutset:!0,borderImageSlice:!0,borderImageWidth:!0,boxFlex:!0,boxFlexGroup:!0,boxOrdinalGroup:!0,columnCount:!0,columns:!0,flex:!0,flexGrow:!0,flexPositive:!0,flexShrink:!0,flexNegative:!0,flexOrder:!0,gridArea:!0,gridRow:!0,gridRowEnd:!0,gridRowSpan:!0,gridRowStart:!0,gridColumn:!0,gridColumnEnd:!0,gridColumnSpan:!0,gridColumnStart:!0,fontWeight:!0,lineClamp:!0,lineHeight:!0,opacity:!0,order:!0,orphans:!0,tabSize:!0,widows:!0,zIndex:!0,zoom:!0,fillOpacity:!0,floodOpacity:!0,stopOpacity:!0,strokeDasharray:!0,strokeDashoffset:!0,strokeMiterlimit:!0,strokeOpacity:!0,strokeWidth:!0},D=["Webkit","ms","Moz","O"];Object.keys(it).forEach(function(n){D.forEach(function(i){i=i+n.charAt(0).toUpperCase()+n.substring(1),it[i]=it[n]})});function b(n,i,a){return i==null||typeof i=="boolean"||i===""?"":a||typeof i!="number"||i===0||it.hasOwnProperty(n)&&it[n]?(""+i).trim():i+"px"}function se(n,i){n=n.style;for(var a in i)if(i.hasOwnProperty(a)){var c=a.indexOf("--")===0,h=b(a,i[a],c);a==="float"&&(a="cssFloat"),c?n.setProperty(a,h):n[a]=h}}var Me=B({menuitem:!0},{area:!0,base:!0,br:!0,col:!0,embed:!0,hr:!0,img:!0,input:!0,keygen:!0,link:!0,meta:!0,param:!0,source:!0,track:!0,wbr:!0});function ge(n,i){if(i){if(Me[n]&&(i.children!=null||i.dangerouslySetInnerHTML!=null))throw Error(t(137,n));if(i.dangerouslySetInnerHTML!=null){if(i.children!=null)throw Error(t(60));if(typeof i.dangerouslySetInnerHTML!="object"||!("__html"in i.dangerouslySetInnerHTML))throw Error(t(61))}if(i.style!=null&&typeof i.style!="object")throw Error(t(62))}}function Ce(n,i){if(n.indexOf("-")===-1)return typeof i.is=="string";switch(n){case"annotation-xml":case"color-profile":case"font-face":case"font-face-src":case"font-face-uri":case"font-face-format":case"font-face-name":case"missing-glyph":return!1;default:return!0}}var j=null;function H(n){return n=n.target||n.srcElement||window,n.correspondingUseElement&&(n=n.correspondingUseElement),n.nodeType===3?n.parentNode:n}var q=null,me=null,Ee=null;function z(n){if(n=Fa(n)){if(typeof q!="function")throw Error(t(280));var i=n.stateNode;i&&(i=Bo(i),q(n.stateNode,n.type,i))}}function ae(n){me?Ee?Ee.push(n):Ee=[n]:me=n}function ve(){if(me){var n=me,i=Ee;if(Ee=me=null,z(n),i)for(n=0;n<i.length;n++)z(i[n])}}function Re(n,i){return n(i)}function Fe(){}var Oe=!1;function rt(n,i,a){if(Oe)return n(i,a);Oe=!0;try{return Re(n,i,a)}finally{Oe=!1,(me!==null||Ee!==null)&&(Fe(),ve())}}function ye(n,i){var a=n.stateNode;if(a===null)return null;var c=Bo(a);if(c===null)return null;a=c[i];e:switch(i){case"onClick":case"onClickCapture":case"onDoubleClick":case"onDoubleClickCapture":case"onMouseDown":case"onMouseDownCapture":case"onMouseMove":case"onMouseMoveCapture":case"onMouseUp":case"onMouseUpCapture":case"onMouseEnter":(c=!c.disabled)||(n=n.type,c=!(n==="button"||n==="input"||n==="select"||n==="textarea")),n=!c;break e;default:n=!1}if(n)return null;if(a&&typeof a!="function")throw Error(t(231,i,typeof a));return a}var ut=!1;if(f)try{var je={};Object.defineProperty(je,"passive",{get:function(){ut=!0}}),window.addEventListener("test",je,je),window.removeEventListener("test",je,je)}catch{ut=!1}function ke(n,i,a,c,h,v,T,G,K){var pe=Array.prototype.slice.call(arguments,3);try{i.apply(a,pe)}catch(be){this.onError(be)}}var lt=!1,Ht=null,wn=!1,gs=null,ga={onError:function(n){lt=!0,Ht=n}};function Tc(n,i,a,c,h,v,T,G,K){lt=!1,Ht=null,ke.apply(ga,arguments)}function So(n,i,a,c,h,v,T,G,K){if(Tc.apply(this,arguments),lt){if(lt){var pe=Ht;lt=!1,Ht=null}else throw Error(t(198));wn||(wn=!0,gs=pe)}}function bi(n){var i=n,a=n;if(n.alternate)for(;i.return;)i=i.return;else{n=i;do i=n,(i.flags&4098)!==0&&(a=i.return),n=i.return;while(n)}return i.tag===3?a:null}function Ai(n){if(n.tag===13){var i=n.memoizedState;if(i===null&&(n=n.alternate,n!==null&&(i=n.memoizedState)),i!==null)return i.dehydrated}return null}function vs(n){if(bi(n)!==n)throw Error(t(188))}function yo(n){var i=n.alternate;if(!i){if(i=bi(n),i===null)throw Error(t(188));return i!==n?null:n}for(var a=n,c=i;;){var h=a.return;if(h===null)break;var v=h.alternate;if(v===null){if(c=h.return,c!==null){a=c;continue}break}if(h.child===v.child){for(v=h.child;v;){if(v===a)return vs(h),n;if(v===c)return vs(h),i;v=v.sibling}throw Error(t(188))}if(a.return!==c.return)a=h,c=v;else{for(var T=!1,G=h.child;G;){if(G===a){T=!0,a=h,c=v;break}if(G===c){T=!0,c=h,a=v;break}G=G.sibling}if(!T){for(G=v.child;G;){if(G===a){T=!0,a=v,c=h;break}if(G===c){T=!0,c=v,a=h;break}G=G.sibling}if(!T)throw Error(t(189))}}if(a.alternate!==c)throw Error(t(190))}if(a.tag!==3)throw Error(t(188));return a.stateNode.current===a?n:i}function va(n){return n=yo(n),n!==null?Gr(n):null}function Gr(n){if(n.tag===5||n.tag===6)return n;for(n=n.child;n!==null;){var i=Gr(n);if(i!==null)return i;n=n.sibling}return null}var _a=e.unstable_scheduleCallback,xa=e.unstable_cancelCallback,Vr=e.unstable_shouldYield,bc=e.unstable_requestPaint,Xt=e.unstable_now,Mo=e.unstable_getCurrentPriorityLevel,Sa=e.unstable_ImmediatePriority,Eo=e.unstable_UserBlockingPriority,_s=e.unstable_NormalPriority,wo=e.unstable_LowPriority,R=e.unstable_IdlePriority,Y=null,de=null;function le(n){if(de&&typeof de.onCommitFiberRoot=="function")try{de.onCommitFiberRoot(Y,n,void 0,(n.current.flags&128)===128)}catch{}}var ie=Math.clz32?Math.clz32:Ue,Ie=Math.log,Xe=Math.LN2;function Ue(n){return n>>>=0,n===0?32:31-(Ie(n)/Xe|0)|0}var Be=64,Qe=4194304;function nt(n){switch(n&-n){case 1:return 1;case 2:return 2;case 4:return 4;case 8:return 8;case 16:return 16;case 32:return 32;case 64:case 128:case 256:case 512:case 1024:case 2048:case 4096:case 8192:case 16384:case 32768:case 65536:case 131072:case 262144:case 524288:case 1048576:case 2097152:return n&4194240;case 4194304:case 8388608:case 16777216:case 33554432:case 67108864:return n&130023424;case 134217728:return 134217728;case 268435456:return 268435456;case 536870912:return 536870912;case 1073741824:return 1073741824;default:return n}}function pt(n,i){var a=n.pendingLanes;if(a===0)return 0;var c=0,h=n.suspendedLanes,v=n.pingedLanes,T=a&268435455;if(T!==0){var G=T&~h;G!==0?c=nt(G):(v&=T,v!==0&&(c=nt(v)))}else T=a&~h,T!==0?c=nt(T):v!==0&&(c=nt(v));if(c===0)return 0;if(i!==0&&i!==c&&(i&h)===0&&(h=c&-c,v=i&-i,h>=v||h===16&&(v&4194240)!==0))return i;if((c&4)!==0&&(c|=a&16),i=n.entangledLanes,i!==0)for(n=n.entanglements,i&=c;0<i;)a=31-ie(i),h=1<<a,c|=n[a],i&=~h;return c}function Ye(n,i){switch(n){case 1:case 2:case 4:return i+250;case 8:case 16:case 32:case 64:case 128:case 256:case 512:case 1024:case 2048:case 4096:case 8192:case 16384:case 32768:case 65536:case 131072:case 262144:case 524288:case 1048576:case 2097152:return i+5e3;case 4194304:case 8388608:case 16777216:case 33554432:case 67108864:return-1;case 134217728:case 268435456:case 536870912:case 1073741824:return-1;default:return-1}}function mt(n,i){for(var a=n.suspendedLanes,c=n.pingedLanes,h=n.expirationTimes,v=n.pendingLanes;0<v;){var T=31-ie(v),G=1<<T,K=h[T];K===-1?((G&a)===0||(G&c)!==0)&&(h[T]=Ye(G,i)):K<=i&&(n.expiredLanes|=G),v&=~G}}function Ot(n){return n=n.pendingLanes&-1073741825,n!==0?n:n&1073741824?1073741824:0}function It(){var n=Be;return Be<<=1,(Be&4194240)===0&&(Be=64),n}function Ct(n){for(var i=[],a=0;31>a;a++)i.push(n);return i}function Jt(n,i,a){n.pendingLanes|=i,i!==536870912&&(n.suspendedLanes=0,n.pingedLanes=0),n=n.eventTimes,i=31-ie(i),n[i]=a}function $e(n,i){var a=n.pendingLanes&~i;n.pendingLanes=i,n.suspendedLanes=0,n.pingedLanes=0,n.expiredLanes&=i,n.mutableReadLanes&=i,n.entangledLanes&=i,i=n.entanglements;var c=n.eventTimes;for(n=n.expirationTimes;0<a;){var h=31-ie(a),v=1<<h;i[h]=0,c[h]=-1,n[h]=-1,a&=~v}}function ln(n,i){var a=n.entangledLanes|=i;for(n=n.entanglements;a;){var c=31-ie(a),h=1<<c;h&i|n[c]&i&&(n[c]|=i),a&=~h}}var Ze=0;function Ri(n){return n&=-n,1<n?4<n?(n&268435455)!==0?16:536870912:4:1}var cn,hr,li,Ci,St,Qt=!1,Tn=[],Et=null,Ft=null,un=null,pr=new Map,ya=new Map,mr=[],E_="mousedown mouseup touchcancel touchend touchstart auxclick dblclick pointercancel pointerdown pointerup dragend dragstart drop compositionend compositionstart keydown keypress keyup input textInput copy cut paste click change contextmenu reset submit".split(" ");function lh(n,i){switch(n){case"focusin":case"focusout":Et=null;break;case"dragenter":case"dragleave":Ft=null;break;case"mouseover":case"mouseout":un=null;break;case"pointerover":case"pointerout":pr.delete(i.pointerId);break;case"gotpointercapture":case"lostpointercapture":ya.delete(i.pointerId)}}function Ma(n,i,a,c,h,v){return n===null||n.nativeEvent!==v?(n={blockedOn:i,domEventName:a,eventSystemFlags:c,nativeEvent:v,targetContainers:[h]},i!==null&&(i=Fa(i),i!==null&&hr(i)),n):(n.eventSystemFlags|=c,i=n.targetContainers,h!==null&&i.indexOf(h)===-1&&i.push(h),n)}function w_(n,i,a,c,h){switch(i){case"focusin":return Et=Ma(Et,n,i,a,c,h),!0;case"dragenter":return Ft=Ma(Ft,n,i,a,c,h),!0;case"mouseover":return un=Ma(un,n,i,a,c,h),!0;case"pointerover":var v=h.pointerId;return pr.set(v,Ma(pr.get(v)||null,n,i,a,c,h)),!0;case"gotpointercapture":return v=h.pointerId,ya.set(v,Ma(ya.get(v)||null,n,i,a,c,h)),!0}return!1}function ch(n){var i=Wr(n.target);if(i!==null){var a=bi(i);if(a!==null){if(i=a.tag,i===13){if(i=Ai(a),i!==null){n.blockedOn=i,St(n.priority,function(){li(a)});return}}else if(i===3&&a.stateNode.current.memoizedState.isDehydrated){n.blockedOn=a.tag===3?a.stateNode.containerInfo:null;return}}}n.blockedOn=null}function To(n){if(n.blockedOn!==null)return!1;for(var i=n.targetContainers;0<i.length;){var a=Rc(n.domEventName,n.eventSystemFlags,i[0],n.nativeEvent);if(a===null){a=n.nativeEvent;var c=new a.constructor(a.type,a);j=c,a.target.dispatchEvent(c),j=null}else return i=Fa(a),i!==null&&hr(i),n.blockedOn=a,!1;i.shift()}return!0}function uh(n,i,a){To(n)&&a.delete(i)}function T_(){Qt=!1,Et!==null&&To(Et)&&(Et=null),Ft!==null&&To(Ft)&&(Ft=null),un!==null&&To(un)&&(un=null),pr.forEach(uh),ya.forEach(uh)}function Ea(n,i){n.blockedOn===i&&(n.blockedOn=null,Qt||(Qt=!0,e.unstable_scheduleCallback(e.unstable_NormalPriority,T_)))}function wa(n){function i(h){return Ea(h,n)}if(0<Tn.length){Ea(Tn[0],n);for(var a=1;a<Tn.length;a++){var c=Tn[a];c.blockedOn===n&&(c.blockedOn=null)}}for(Et!==null&&Ea(Et,n),Ft!==null&&Ea(Ft,n),un!==null&&Ea(un,n),pr.forEach(i),ya.forEach(i),a=0;a<mr.length;a++)c=mr[a],c.blockedOn===n&&(c.blockedOn=null);for(;0<mr.length&&(a=mr[0],a.blockedOn===null);)ch(a),a.blockedOn===null&&mr.shift()}var xs=I.ReactCurrentBatchConfig,bo=!0;function b_(n,i,a,c){var h=Ze,v=xs.transition;xs.transition=null;try{Ze=1,Ac(n,i,a,c)}finally{Ze=h,xs.transition=v}}function A_(n,i,a,c){var h=Ze,v=xs.transition;xs.transition=null;try{Ze=4,Ac(n,i,a,c)}finally{Ze=h,xs.transition=v}}function Ac(n,i,a,c){if(bo){var h=Rc(n,i,a,c);if(h===null)jc(n,i,c,Ao,a),lh(n,c);else if(w_(h,n,i,a,c))c.stopPropagation();else if(lh(n,c),i&4&&-1<E_.indexOf(n)){for(;h!==null;){var v=Fa(h);if(v!==null&&cn(v),v=Rc(n,i,a,c),v===null&&jc(n,i,c,Ao,a),v===h)break;h=v}h!==null&&c.stopPropagation()}else jc(n,i,c,null,a)}}var Ao=null;function Rc(n,i,a,c){if(Ao=null,n=H(c),n=Wr(n),n!==null)if(i=bi(n),i===null)n=null;else if(a=i.tag,a===13){if(n=Ai(i),n!==null)return n;n=null}else if(a===3){if(i.stateNode.current.memoizedState.isDehydrated)return i.tag===3?i.stateNode.containerInfo:null;n=null}else i!==n&&(n=null);return Ao=n,null}function dh(n){switch(n){case"cancel":case"click":case"close":case"contextmenu":case"copy":case"cut":case"auxclick":case"dblclick":case"dragend":case"dragstart":case"drop":case"focusin":case"focusout":case"input":case"invalid":case"keydown":case"keypress":case"keyup":case"mousedown":case"mouseup":case"paste":case"pause":case"play":case"pointercancel":case"pointerdown":case"pointerup":case"ratechange":case"reset":case"resize":case"seeked":case"submit":case"touchcancel":case"touchend":case"touchstart":case"volumechange":case"change":case"selectionchange":case"textInput":case"compositionstart":case"compositionend":case"compositionupdate":case"beforeblur":case"afterblur":case"beforeinput":case"blur":case"fullscreenchange":case"focus":case"hashchange":case"popstate":case"select":case"selectstart":return 1;case"drag":case"dragenter":case"dragexit":case"dragleave":case"dragover":case"mousemove":case"mouseout":case"mouseover":case"pointermove":case"pointerout":case"pointerover":case"scroll":case"toggle":case"touchmove":case"wheel":case"mouseenter":case"mouseleave":case"pointerenter":case"pointerleave":return 4;case"message":switch(Mo()){case Sa:return 1;case Eo:return 4;case _s:case wo:return 16;case R:return 536870912;default:return 16}default:return 16}}var gr=null,Cc=null,Ro=null;function fh(){if(Ro)return Ro;var n,i=Cc,a=i.length,c,h="value"in gr?gr.value:gr.textContent,v=h.length;for(n=0;n<a&&i[n]===h[n];n++);var T=a-n;for(c=1;c<=T&&i[a-c]===h[v-c];c++);return Ro=h.slice(n,1<c?1-c:void 0)}function Co(n){var i=n.keyCode;return"charCode"in n?(n=n.charCode,n===0&&i===13&&(n=13)):n=i,n===10&&(n=13),32<=n||n===13?n:0}function No(){return!0}function hh(){return!1}function Xn(n){function i(a,c,h,v,T){this._reactName=a,this._targetInst=h,this.type=c,this.nativeEvent=v,this.target=T,this.currentTarget=null;for(var G in n)n.hasOwnProperty(G)&&(a=n[G],this[G]=a?a(v):v[G]);return this.isDefaultPrevented=(v.defaultPrevented!=null?v.defaultPrevented:v.returnValue===!1)?No:hh,this.isPropagationStopped=hh,this}return B(i.prototype,{preventDefault:function(){this.defaultPrevented=!0;var a=this.nativeEvent;a&&(a.preventDefault?a.preventDefault():typeof a.returnValue!="unknown"&&(a.returnValue=!1),this.isDefaultPrevented=No)},stopPropagation:function(){var a=this.nativeEvent;a&&(a.stopPropagation?a.stopPropagation():typeof a.cancelBubble!="unknown"&&(a.cancelBubble=!0),this.isPropagationStopped=No)},persist:function(){},isPersistent:No}),i}var Ss={eventPhase:0,bubbles:0,cancelable:0,timeStamp:function(n){return n.timeStamp||Date.now()},defaultPrevented:0,isTrusted:0},Nc=Xn(Ss),Ta=B({},Ss,{view:0,detail:0}),R_=Xn(Ta),Pc,Lc,ba,Po=B({},Ta,{screenX:0,screenY:0,clientX:0,clientY:0,pageX:0,pageY:0,ctrlKey:0,shiftKey:0,altKey:0,metaKey:0,getModifierState:Ic,button:0,buttons:0,relatedTarget:function(n){return n.relatedTarget===void 0?n.fromElement===n.srcElement?n.toElement:n.fromElement:n.relatedTarget},movementX:function(n){return"movementX"in n?n.movementX:(n!==ba&&(ba&&n.type==="mousemove"?(Pc=n.screenX-ba.screenX,Lc=n.screenY-ba.screenY):Lc=Pc=0,ba=n),Pc)},movementY:function(n){return"movementY"in n?n.movementY:Lc}}),ph=Xn(Po),C_=B({},Po,{dataTransfer:0}),N_=Xn(C_),P_=B({},Ta,{relatedTarget:0}),Dc=Xn(P_),L_=B({},Ss,{animationName:0,elapsedTime:0,pseudoElement:0}),D_=Xn(L_),I_=B({},Ss,{clipboardData:function(n){return"clipboardData"in n?n.clipboardData:window.clipboardData}}),U_=Xn(I_),F_=B({},Ss,{data:0}),mh=Xn(F_),O_={Esc:"Escape",Spacebar:" ",Left:"ArrowLeft",Up:"ArrowUp",Right:"ArrowRight",Down:"ArrowDown",Del:"Delete",Win:"OS",Menu:"ContextMenu",Apps:"ContextMenu",Scroll:"ScrollLock",MozPrintableKey:"Unidentified"},k_={8:"Backspace",9:"Tab",12:"Clear",13:"Enter",16:"Shift",17:"Control",18:"Alt",19:"Pause",20:"CapsLock",27:"Escape",32:" ",33:"PageUp",34:"PageDown",35:"End",36:"Home",37:"ArrowLeft",38:"ArrowUp",39:"ArrowRight",40:"ArrowDown",45:"Insert",46:"Delete",112:"F1",113:"F2",114:"F3",115:"F4",116:"F5",117:"F6",118:"F7",119:"F8",120:"F9",121:"F10",122:"F11",123:"F12",144:"NumLock",145:"ScrollLock",224:"Meta"},B_={Alt:"altKey",Control:"ctrlKey",Meta:"metaKey",Shift:"shiftKey"};function z_(n){var i=this.nativeEvent;return i.getModifierState?i.getModifierState(n):(n=B_[n])?!!i[n]:!1}function Ic(){return z_}var H_=B({},Ta,{key:function(n){if(n.key){var i=O_[n.key]||n.key;if(i!=="Unidentified")return i}return n.type==="keypress"?(n=Co(n),n===13?"Enter":String.fromCharCode(n)):n.type==="keydown"||n.type==="keyup"?k_[n.keyCode]||"Unidentified":""},code:0,location:0,ctrlKey:0,shiftKey:0,altKey:0,metaKey:0,repeat:0,locale:0,getModifierState:Ic,charCode:function(n){return n.type==="keypress"?Co(n):0},keyCode:function(n){return n.type==="keydown"||n.type==="keyup"?n.keyCode:0},which:function(n){return n.type==="keypress"?Co(n):n.type==="keydown"||n.type==="keyup"?n.keyCode:0}}),G_=Xn(H_),V_=B({},Po,{pointerId:0,width:0,height:0,pressure:0,tangentialPressure:0,tiltX:0,tiltY:0,twist:0,pointerType:0,isPrimary:0}),gh=Xn(V_),W_=B({},Ta,{touches:0,targetTouches:0,changedTouches:0,altKey:0,metaKey:0,ctrlKey:0,shiftKey:0,getModifierState:Ic}),j_=Xn(W_),X_=B({},Ss,{propertyName:0,elapsedTime:0,pseudoElement:0}),$_=Xn(X_),q_=B({},Po,{deltaX:function(n){return"deltaX"in n?n.deltaX:"wheelDeltaX"in n?-n.wheelDeltaX:0},deltaY:function(n){return"deltaY"in n?n.deltaY:"wheelDeltaY"in n?-n.wheelDeltaY:"wheelDelta"in n?-n.wheelDelta:0},deltaZ:0,deltaMode:0}),Y_=Xn(q_),K_=[9,13,27,32],Uc=f&&"CompositionEvent"in window,Aa=null;f&&"documentMode"in document&&(Aa=document.documentMode);var Z_=f&&"TextEvent"in window&&!Aa,vh=f&&(!Uc||Aa&&8<Aa&&11>=Aa),_h=" ",xh=!1;function Sh(n,i){switch(n){case"keyup":return K_.indexOf(i.keyCode)!==-1;case"keydown":return i.keyCode!==229;case"keypress":case"mousedown":case"focusout":return!0;default:return!1}}function yh(n){return n=n.detail,typeof n=="object"&&"data"in n?n.data:null}var ys=!1;function J_(n,i){switch(n){case"compositionend":return yh(i);case"keypress":return i.which!==32?null:(xh=!0,_h);case"textInput":return n=i.data,n===_h&&xh?null:n;default:return null}}function Q_(n,i){if(ys)return n==="compositionend"||!Uc&&Sh(n,i)?(n=fh(),Ro=Cc=gr=null,ys=!1,n):null;switch(n){case"paste":return null;case"keypress":if(!(i.ctrlKey||i.altKey||i.metaKey)||i.ctrlKey&&i.altKey){if(i.char&&1<i.char.length)return i.char;if(i.which)return String.fromCharCode(i.which)}return null;case"compositionend":return vh&&i.locale!=="ko"?null:i.data;default:return null}}var e0={color:!0,date:!0,datetime:!0,"datetime-local":!0,email:!0,month:!0,number:!0,password:!0,range:!0,search:!0,tel:!0,text:!0,time:!0,url:!0,week:!0};function Mh(n){var i=n&&n.nodeName&&n.nodeName.toLowerCase();return i==="input"?!!e0[n.type]:i==="textarea"}function Eh(n,i,a,c){ae(c),i=Fo(i,"onChange"),0<i.length&&(a=new Nc("onChange","change",null,a,c),n.push({event:a,listeners:i}))}var Ra=null,Ca=null;function t0(n){Hh(n,0)}function Lo(n){var i=bs(n);if(Ve(i))return n}function n0(n,i){if(n==="change")return i}var wh=!1;if(f){var Fc;if(f){var Oc="oninput"in document;if(!Oc){var Th=document.createElement("div");Th.setAttribute("oninput","return;"),Oc=typeof Th.oninput=="function"}Fc=Oc}else Fc=!1;wh=Fc&&(!document.documentMode||9<document.documentMode)}function bh(){Ra&&(Ra.detachEvent("onpropertychange",Ah),Ca=Ra=null)}function Ah(n){if(n.propertyName==="value"&&Lo(Ca)){var i=[];Eh(i,Ca,n,H(n)),rt(t0,i)}}function i0(n,i,a){n==="focusin"?(bh(),Ra=i,Ca=a,Ra.attachEvent("onpropertychange",Ah)):n==="focusout"&&bh()}function r0(n){if(n==="selectionchange"||n==="keyup"||n==="keydown")return Lo(Ca)}function s0(n,i){if(n==="click")return Lo(i)}function a0(n,i){if(n==="input"||n==="change")return Lo(i)}function o0(n,i){return n===i&&(n!==0||1/n===1/i)||n!==n&&i!==i}var ci=typeof Object.is=="function"?Object.is:o0;function Na(n,i){if(ci(n,i))return!0;if(typeof n!="object"||n===null||typeof i!="object"||i===null)return!1;var a=Object.keys(n),c=Object.keys(i);if(a.length!==c.length)return!1;for(c=0;c<a.length;c++){var h=a[c];if(!p.call(i,h)||!ci(n[h],i[h]))return!1}return!0}function Rh(n){for(;n&&n.firstChild;)n=n.firstChild;return n}function Ch(n,i){var a=Rh(n);n=0;for(var c;a;){if(a.nodeType===3){if(c=n+a.textContent.length,n<=i&&c>=i)return{node:a,offset:i-n};n=c}e:{for(;a;){if(a.nextSibling){a=a.nextSibling;break e}a=a.parentNode}a=void 0}a=Rh(a)}}function Nh(n,i){return n&&i?n===i?!0:n&&n.nodeType===3?!1:i&&i.nodeType===3?Nh(n,i.parentNode):"contains"in n?n.contains(i):n.compareDocumentPosition?!!(n.compareDocumentPosition(i)&16):!1:!1}function Ph(){for(var n=window,i=ft();i instanceof n.HTMLIFrameElement;){try{var a=typeof i.contentWindow.location.href=="string"}catch{a=!1}if(a)n=i.contentWindow;else break;i=ft(n.document)}return i}function kc(n){var i=n&&n.nodeName&&n.nodeName.toLowerCase();return i&&(i==="input"&&(n.type==="text"||n.type==="search"||n.type==="tel"||n.type==="url"||n.type==="password")||i==="textarea"||n.contentEditable==="true")}function l0(n){var i=Ph(),a=n.focusedElem,c=n.selectionRange;if(i!==a&&a&&a.ownerDocument&&Nh(a.ownerDocument.documentElement,a)){if(c!==null&&kc(a)){if(i=c.start,n=c.end,n===void 0&&(n=i),"selectionStart"in a)a.selectionStart=i,a.selectionEnd=Math.min(n,a.value.length);else if(n=(i=a.ownerDocument||document)&&i.defaultView||window,n.getSelection){n=n.getSelection();var h=a.textContent.length,v=Math.min(c.start,h);c=c.end===void 0?v:Math.min(c.end,h),!n.extend&&v>c&&(h=c,c=v,v=h),h=Ch(a,v);var T=Ch(a,c);h&&T&&(n.rangeCount!==1||n.anchorNode!==h.node||n.anchorOffset!==h.offset||n.focusNode!==T.node||n.focusOffset!==T.offset)&&(i=i.createRange(),i.setStart(h.node,h.offset),n.removeAllRanges(),v>c?(n.addRange(i),n.extend(T.node,T.offset)):(i.setEnd(T.node,T.offset),n.addRange(i)))}}for(i=[],n=a;n=n.parentNode;)n.nodeType===1&&i.push({element:n,left:n.scrollLeft,top:n.scrollTop});for(typeof a.focus=="function"&&a.focus(),a=0;a<i.length;a++)n=i[a],n.element.scrollLeft=n.left,n.element.scrollTop=n.top}}var c0=f&&"documentMode"in document&&11>=document.documentMode,Ms=null,Bc=null,Pa=null,zc=!1;function Lh(n,i,a){var c=a.window===a?a.document:a.nodeType===9?a:a.ownerDocument;zc||Ms==null||Ms!==ft(c)||(c=Ms,"selectionStart"in c&&kc(c)?c={start:c.selectionStart,end:c.selectionEnd}:(c=(c.ownerDocument&&c.ownerDocument.defaultView||window).getSelection(),c={anchorNode:c.anchorNode,anchorOffset:c.anchorOffset,focusNode:c.focusNode,focusOffset:c.focusOffset}),Pa&&Na(Pa,c)||(Pa=c,c=Fo(Bc,"onSelect"),0<c.length&&(i=new Nc("onSelect","select",null,i,a),n.push({event:i,listeners:c}),i.target=Ms)))}function Do(n,i){var a={};return a[n.toLowerCase()]=i.toLowerCase(),a["Webkit"+n]="webkit"+i,a["Moz"+n]="moz"+i,a}var Es={animationend:Do("Animation","AnimationEnd"),animationiteration:Do("Animation","AnimationIteration"),animationstart:Do("Animation","AnimationStart"),transitionend:Do("Transition","TransitionEnd")},Hc={},Dh={};f&&(Dh=document.createElement("div").style,"AnimationEvent"in window||(delete Es.animationend.animation,delete Es.animationiteration.animation,delete Es.animationstart.animation),"TransitionEvent"in window||delete Es.transitionend.transition);function Io(n){if(Hc[n])return Hc[n];if(!Es[n])return n;var i=Es[n],a;for(a in i)if(i.hasOwnProperty(a)&&a in Dh)return Hc[n]=i[a];return n}var Ih=Io("animationend"),Uh=Io("animationiteration"),Fh=Io("animationstart"),Oh=Io("transitionend"),kh=new Map,Bh="abort auxClick cancel canPlay canPlayThrough click close contextMenu copy cut drag dragEnd dragEnter dragExit dragLeave dragOver dragStart drop durationChange emptied encrypted ended error gotPointerCapture input invalid keyDown keyPress keyUp load loadedData loadedMetadata loadStart lostPointerCapture mouseDown mouseMove mouseOut mouseOver mouseUp paste pause play playing pointerCancel pointerDown pointerMove pointerOut pointerOver pointerUp progress rateChange reset resize seeked seeking stalled submit suspend timeUpdate touchCancel touchEnd touchStart volumeChange scroll toggle touchMove waiting wheel".split(" ");function vr(n,i){kh.set(n,i),l(i,[n])}for(var Gc=0;Gc<Bh.length;Gc++){var Vc=Bh[Gc],u0=Vc.toLowerCase(),d0=Vc[0].toUpperCase()+Vc.slice(1);vr(u0,"on"+d0)}vr(Ih,"onAnimationEnd"),vr(Uh,"onAnimationIteration"),vr(Fh,"onAnimationStart"),vr("dblclick","onDoubleClick"),vr("focusin","onFocus"),vr("focusout","onBlur"),vr(Oh,"onTransitionEnd"),u("onMouseEnter",["mouseout","mouseover"]),u("onMouseLeave",["mouseout","mouseover"]),u("onPointerEnter",["pointerout","pointerover"]),u("onPointerLeave",["pointerout","pointerover"]),l("onChange","change click focusin focusout input keydown keyup selectionchange".split(" ")),l("onSelect","focusout contextmenu dragend focusin keydown keyup mousedown mouseup selectionchange".split(" ")),l("onBeforeInput",["compositionend","keypress","textInput","paste"]),l("onCompositionEnd","compositionend focusout keydown keypress keyup mousedown".split(" ")),l("onCompositionStart","compositionstart focusout keydown keypress keyup mousedown".split(" ")),l("onCompositionUpdate","compositionupdate focusout keydown keypress keyup mousedown".split(" "));var La="abort canplay canplaythrough durationchange emptied encrypted ended error loadeddata loadedmetadata loadstart pause play playing progress ratechange resize seeked seeking stalled suspend timeupdate volumechange waiting".split(" "),f0=new Set("cancel close invalid load scroll toggle".split(" ").concat(La));function zh(n,i,a){var c=n.type||"unknown-event";n.currentTarget=a,So(c,i,void 0,n),n.currentTarget=null}function Hh(n,i){i=(i&4)!==0;for(var a=0;a<n.length;a++){var c=n[a],h=c.event;c=c.listeners;e:{var v=void 0;if(i)for(var T=c.length-1;0<=T;T--){var G=c[T],K=G.instance,pe=G.currentTarget;if(G=G.listener,K!==v&&h.isPropagationStopped())break e;zh(h,G,pe),v=K}else for(T=0;T<c.length;T++){if(G=c[T],K=G.instance,pe=G.currentTarget,G=G.listener,K!==v&&h.isPropagationStopped())break e;zh(h,G,pe),v=K}}}if(wn)throw n=gs,wn=!1,gs=null,n}function Gt(n,i){var a=i[Zc];a===void 0&&(a=i[Zc]=new Set);var c=n+"__bubble";a.has(c)||(Gh(i,n,2,!1),a.add(c))}function Wc(n,i,a){var c=0;i&&(c|=4),Gh(a,n,c,i)}var Uo="_reactListening"+Math.random().toString(36).slice(2);function Da(n){if(!n[Uo]){n[Uo]=!0,s.forEach(function(a){a!=="selectionchange"&&(f0.has(a)||Wc(a,!1,n),Wc(a,!0,n))});var i=n.nodeType===9?n:n.ownerDocument;i===null||i[Uo]||(i[Uo]=!0,Wc("selectionchange",!1,i))}}function Gh(n,i,a,c){switch(dh(i)){case 1:var h=b_;break;case 4:h=A_;break;default:h=Ac}a=h.bind(null,i,a,n),h=void 0,!ut||i!=="touchstart"&&i!=="touchmove"&&i!=="wheel"||(h=!0),c?h!==void 0?n.addEventListener(i,a,{capture:!0,passive:h}):n.addEventListener(i,a,!0):h!==void 0?n.addEventListener(i,a,{passive:h}):n.addEventListener(i,a,!1)}function jc(n,i,a,c,h){var v=c;if((i&1)===0&&(i&2)===0&&c!==null)e:for(;;){if(c===null)return;var T=c.tag;if(T===3||T===4){var G=c.stateNode.containerInfo;if(G===h||G.nodeType===8&&G.parentNode===h)break;if(T===4)for(T=c.return;T!==null;){var K=T.tag;if((K===3||K===4)&&(K=T.stateNode.containerInfo,K===h||K.nodeType===8&&K.parentNode===h))return;T=T.return}for(;G!==null;){if(T=Wr(G),T===null)return;if(K=T.tag,K===5||K===6){c=v=T;continue e}G=G.parentNode}}c=c.return}rt(function(){var pe=v,be=H(a),Ae=[];e:{var we=kh.get(n);if(we!==void 0){var Ge=Nc,qe=n;switch(n){case"keypress":if(Co(a)===0)break e;case"keydown":case"keyup":Ge=G_;break;case"focusin":qe="focus",Ge=Dc;break;case"focusout":qe="blur",Ge=Dc;break;case"beforeblur":case"afterblur":Ge=Dc;break;case"click":if(a.button===2)break e;case"auxclick":case"dblclick":case"mousedown":case"mousemove":case"mouseup":case"mouseout":case"mouseover":case"contextmenu":Ge=ph;break;case"drag":case"dragend":case"dragenter":case"dragexit":case"dragleave":case"dragover":case"dragstart":case"drop":Ge=N_;break;case"touchcancel":case"touchend":case"touchmove":case"touchstart":Ge=j_;break;case Ih:case Uh:case Fh:Ge=D_;break;case Oh:Ge=$_;break;case"scroll":Ge=R_;break;case"wheel":Ge=Y_;break;case"copy":case"cut":case"paste":Ge=U_;break;case"gotpointercapture":case"lostpointercapture":case"pointercancel":case"pointerdown":case"pointermove":case"pointerout":case"pointerover":case"pointerup":Ge=gh}var Ke=(i&4)!==0,rn=!Ke&&n==="scroll",ce=Ke?we!==null?we+"Capture":null:we;Ke=[];for(var te=pe,fe;te!==null;){fe=te;var Pe=fe.stateNode;if(fe.tag===5&&Pe!==null&&(fe=Pe,ce!==null&&(Pe=ye(te,ce),Pe!=null&&Ke.push(Ia(te,Pe,fe)))),rn)break;te=te.return}0<Ke.length&&(we=new Ge(we,qe,null,a,be),Ae.push({event:we,listeners:Ke}))}}if((i&7)===0){e:{if(we=n==="mouseover"||n==="pointerover",Ge=n==="mouseout"||n==="pointerout",we&&a!==j&&(qe=a.relatedTarget||a.fromElement)&&(Wr(qe)||qe[ji]))break e;if((Ge||we)&&(we=be.window===be?be:(we=be.ownerDocument)?we.defaultView||we.parentWindow:window,Ge?(qe=a.relatedTarget||a.toElement,Ge=pe,qe=qe?Wr(qe):null,qe!==null&&(rn=bi(qe),qe!==rn||qe.tag!==5&&qe.tag!==6)&&(qe=null)):(Ge=null,qe=pe),Ge!==qe)){if(Ke=ph,Pe="onMouseLeave",ce="onMouseEnter",te="mouse",(n==="pointerout"||n==="pointerover")&&(Ke=gh,Pe="onPointerLeave",ce="onPointerEnter",te="pointer"),rn=Ge==null?we:bs(Ge),fe=qe==null?we:bs(qe),we=new Ke(Pe,te+"leave",Ge,a,be),we.target=rn,we.relatedTarget=fe,Pe=null,Wr(be)===pe&&(Ke=new Ke(ce,te+"enter",qe,a,be),Ke.target=fe,Ke.relatedTarget=rn,Pe=Ke),rn=Pe,Ge&&qe)t:{for(Ke=Ge,ce=qe,te=0,fe=Ke;fe;fe=ws(fe))te++;for(fe=0,Pe=ce;Pe;Pe=ws(Pe))fe++;for(;0<te-fe;)Ke=ws(Ke),te--;for(;0<fe-te;)ce=ws(ce),fe--;for(;te--;){if(Ke===ce||ce!==null&&Ke===ce.alternate)break t;Ke=ws(Ke),ce=ws(ce)}Ke=null}else Ke=null;Ge!==null&&Vh(Ae,we,Ge,Ke,!1),qe!==null&&rn!==null&&Vh(Ae,rn,qe,Ke,!0)}}e:{if(we=pe?bs(pe):window,Ge=we.nodeName&&we.nodeName.toLowerCase(),Ge==="select"||Ge==="input"&&we.type==="file")var Je=n0;else if(Mh(we))if(wh)Je=a0;else{Je=r0;var st=i0}else(Ge=we.nodeName)&&Ge.toLowerCase()==="input"&&(we.type==="checkbox"||we.type==="radio")&&(Je=s0);if(Je&&(Je=Je(n,pe))){Eh(Ae,Je,a,be);break e}st&&st(n,we,pe),n==="focusout"&&(st=we._wrapperState)&&st.controlled&&we.type==="number"&&on(we,"number",we.value)}switch(st=pe?bs(pe):window,n){case"focusin":(Mh(st)||st.contentEditable==="true")&&(Ms=st,Bc=pe,Pa=null);break;case"focusout":Pa=Bc=Ms=null;break;case"mousedown":zc=!0;break;case"contextmenu":case"mouseup":case"dragend":zc=!1,Lh(Ae,a,be);break;case"selectionchange":if(c0)break;case"keydown":case"keyup":Lh(Ae,a,be)}var at;if(Uc)e:{switch(n){case"compositionstart":var ot="onCompositionStart";break e;case"compositionend":ot="onCompositionEnd";break e;case"compositionupdate":ot="onCompositionUpdate";break e}ot=void 0}else ys?Sh(n,a)&&(ot="onCompositionEnd"):n==="keydown"&&a.keyCode===229&&(ot="onCompositionStart");ot&&(vh&&a.locale!=="ko"&&(ys||ot!=="onCompositionStart"?ot==="onCompositionEnd"&&ys&&(at=fh()):(gr=be,Cc="value"in gr?gr.value:gr.textContent,ys=!0)),st=Fo(pe,ot),0<st.length&&(ot=new mh(ot,n,null,a,be),Ae.push({event:ot,listeners:st}),at?ot.data=at:(at=yh(a),at!==null&&(ot.data=at)))),(at=Z_?J_(n,a):Q_(n,a))&&(pe=Fo(pe,"onBeforeInput"),0<pe.length&&(be=new mh("onBeforeInput","beforeinput",null,a,be),Ae.push({event:be,listeners:pe}),be.data=at))}Hh(Ae,i)})}function Ia(n,i,a){return{instance:n,listener:i,currentTarget:a}}function Fo(n,i){for(var a=i+"Capture",c=[];n!==null;){var h=n,v=h.stateNode;h.tag===5&&v!==null&&(h=v,v=ye(n,a),v!=null&&c.unshift(Ia(n,v,h)),v=ye(n,i),v!=null&&c.push(Ia(n,v,h))),n=n.return}return c}function ws(n){if(n===null)return null;do n=n.return;while(n&&n.tag!==5);return n||null}function Vh(n,i,a,c,h){for(var v=i._reactName,T=[];a!==null&&a!==c;){var G=a,K=G.alternate,pe=G.stateNode;if(K!==null&&K===c)break;G.tag===5&&pe!==null&&(G=pe,h?(K=ye(a,v),K!=null&&T.unshift(Ia(a,K,G))):h||(K=ye(a,v),K!=null&&T.push(Ia(a,K,G)))),a=a.return}T.length!==0&&n.push({event:i,listeners:T})}var h0=/\r\n?/g,p0=/\u0000|\uFFFD/g;function Wh(n){return(typeof n=="string"?n:""+n).replace(h0,`
`).replace(p0,"")}function Oo(n,i,a){if(i=Wh(i),Wh(n)!==i&&a)throw Error(t(425))}function ko(){}var Xc=null,$c=null;function qc(n,i){return n==="textarea"||n==="noscript"||typeof i.children=="string"||typeof i.children=="number"||typeof i.dangerouslySetInnerHTML=="object"&&i.dangerouslySetInnerHTML!==null&&i.dangerouslySetInnerHTML.__html!=null}var Yc=typeof setTimeout=="function"?setTimeout:void 0,m0=typeof clearTimeout=="function"?clearTimeout:void 0,jh=typeof Promise=="function"?Promise:void 0,g0=typeof queueMicrotask=="function"?queueMicrotask:typeof jh<"u"?function(n){return jh.resolve(null).then(n).catch(v0)}:Yc;function v0(n){setTimeout(function(){throw n})}function Kc(n,i){var a=i,c=0;do{var h=a.nextSibling;if(n.removeChild(a),h&&h.nodeType===8)if(a=h.data,a==="/$"){if(c===0){n.removeChild(h),wa(i);return}c--}else a!=="$"&&a!=="$?"&&a!=="$!"||c++;a=h}while(a);wa(i)}function _r(n){for(;n!=null;n=n.nextSibling){var i=n.nodeType;if(i===1||i===3)break;if(i===8){if(i=n.data,i==="$"||i==="$!"||i==="$?")break;if(i==="/$")return null}}return n}function Xh(n){n=n.previousSibling;for(var i=0;n;){if(n.nodeType===8){var a=n.data;if(a==="$"||a==="$!"||a==="$?"){if(i===0)return n;i--}else a==="/$"&&i++}n=n.previousSibling}return null}var Ts=Math.random().toString(36).slice(2),Ni="__reactFiber$"+Ts,Ua="__reactProps$"+Ts,ji="__reactContainer$"+Ts,Zc="__reactEvents$"+Ts,_0="__reactListeners$"+Ts,x0="__reactHandles$"+Ts;function Wr(n){var i=n[Ni];if(i)return i;for(var a=n.parentNode;a;){if(i=a[ji]||a[Ni]){if(a=i.alternate,i.child!==null||a!==null&&a.child!==null)for(n=Xh(n);n!==null;){if(a=n[Ni])return a;n=Xh(n)}return i}n=a,a=n.parentNode}return null}function Fa(n){return n=n[Ni]||n[ji],!n||n.tag!==5&&n.tag!==6&&n.tag!==13&&n.tag!==3?null:n}function bs(n){if(n.tag===5||n.tag===6)return n.stateNode;throw Error(t(33))}function Bo(n){return n[Ua]||null}var Jc=[],As=-1;function xr(n){return{current:n}}function Vt(n){0>As||(n.current=Jc[As],Jc[As]=null,As--)}function kt(n,i){As++,Jc[As]=n.current,n.current=i}var Sr={},bn=xr(Sr),On=xr(!1),jr=Sr;function Rs(n,i){var a=n.type.contextTypes;if(!a)return Sr;var c=n.stateNode;if(c&&c.__reactInternalMemoizedUnmaskedChildContext===i)return c.__reactInternalMemoizedMaskedChildContext;var h={},v;for(v in a)h[v]=i[v];return c&&(n=n.stateNode,n.__reactInternalMemoizedUnmaskedChildContext=i,n.__reactInternalMemoizedMaskedChildContext=h),h}function kn(n){return n=n.childContextTypes,n!=null}function zo(){Vt(On),Vt(bn)}function $h(n,i,a){if(bn.current!==Sr)throw Error(t(168));kt(bn,i),kt(On,a)}function qh(n,i,a){var c=n.stateNode;if(i=i.childContextTypes,typeof c.getChildContext!="function")return a;c=c.getChildContext();for(var h in c)if(!(h in i))throw Error(t(108,De(n)||"Unknown",h));return B({},a,c)}function Ho(n){return n=(n=n.stateNode)&&n.__reactInternalMemoizedMergedChildContext||Sr,jr=bn.current,kt(bn,n),kt(On,On.current),!0}function Yh(n,i,a){var c=n.stateNode;if(!c)throw Error(t(169));a?(n=qh(n,i,jr),c.__reactInternalMemoizedMergedChildContext=n,Vt(On),Vt(bn),kt(bn,n)):Vt(On),kt(On,a)}var Xi=null,Go=!1,Qc=!1;function Kh(n){Xi===null?Xi=[n]:Xi.push(n)}function S0(n){Go=!0,Kh(n)}function yr(){if(!Qc&&Xi!==null){Qc=!0;var n=0,i=Ze;try{var a=Xi;for(Ze=1;n<a.length;n++){var c=a[n];do c=c(!0);while(c!==null)}Xi=null,Go=!1}catch(h){throw Xi!==null&&(Xi=Xi.slice(n+1)),_a(Sa,yr),h}finally{Ze=i,Qc=!1}}return null}var Cs=[],Ns=0,Vo=null,Wo=0,ei=[],ti=0,Xr=null,$i=1,qi="";function $r(n,i){Cs[Ns++]=Wo,Cs[Ns++]=Vo,Vo=n,Wo=i}function Zh(n,i,a){ei[ti++]=$i,ei[ti++]=qi,ei[ti++]=Xr,Xr=n;var c=$i;n=qi;var h=32-ie(c)-1;c&=~(1<<h),a+=1;var v=32-ie(i)+h;if(30<v){var T=h-h%5;v=(c&(1<<T)-1).toString(32),c>>=T,h-=T,$i=1<<32-ie(i)+h|a<<h|c,qi=v+n}else $i=1<<v|a<<h|c,qi=n}function eu(n){n.return!==null&&($r(n,1),Zh(n,1,0))}function tu(n){for(;n===Vo;)Vo=Cs[--Ns],Cs[Ns]=null,Wo=Cs[--Ns],Cs[Ns]=null;for(;n===Xr;)Xr=ei[--ti],ei[ti]=null,qi=ei[--ti],ei[ti]=null,$i=ei[--ti],ei[ti]=null}var $n=null,qn=null,$t=!1,ui=null;function Jh(n,i){var a=si(5,null,null,0);a.elementType="DELETED",a.stateNode=i,a.return=n,i=n.deletions,i===null?(n.deletions=[a],n.flags|=16):i.push(a)}function Qh(n,i){switch(n.tag){case 5:var a=n.type;return i=i.nodeType!==1||a.toLowerCase()!==i.nodeName.toLowerCase()?null:i,i!==null?(n.stateNode=i,$n=n,qn=_r(i.firstChild),!0):!1;case 6:return i=n.pendingProps===""||i.nodeType!==3?null:i,i!==null?(n.stateNode=i,$n=n,qn=null,!0):!1;case 13:return i=i.nodeType!==8?null:i,i!==null?(a=Xr!==null?{id:$i,overflow:qi}:null,n.memoizedState={dehydrated:i,treeContext:a,retryLane:1073741824},a=si(18,null,null,0),a.stateNode=i,a.return=n,n.child=a,$n=n,qn=null,!0):!1;default:return!1}}function nu(n){return(n.mode&1)!==0&&(n.flags&128)===0}function iu(n){if($t){var i=qn;if(i){var a=i;if(!Qh(n,i)){if(nu(n))throw Error(t(418));i=_r(a.nextSibling);var c=$n;i&&Qh(n,i)?Jh(c,a):(n.flags=n.flags&-4097|2,$t=!1,$n=n)}}else{if(nu(n))throw Error(t(418));n.flags=n.flags&-4097|2,$t=!1,$n=n}}}function ep(n){for(n=n.return;n!==null&&n.tag!==5&&n.tag!==3&&n.tag!==13;)n=n.return;$n=n}function jo(n){if(n!==$n)return!1;if(!$t)return ep(n),$t=!0,!1;var i;if((i=n.tag!==3)&&!(i=n.tag!==5)&&(i=n.type,i=i!=="head"&&i!=="body"&&!qc(n.type,n.memoizedProps)),i&&(i=qn)){if(nu(n))throw tp(),Error(t(418));for(;i;)Jh(n,i),i=_r(i.nextSibling)}if(ep(n),n.tag===13){if(n=n.memoizedState,n=n!==null?n.dehydrated:null,!n)throw Error(t(317));e:{for(n=n.nextSibling,i=0;n;){if(n.nodeType===8){var a=n.data;if(a==="/$"){if(i===0){qn=_r(n.nextSibling);break e}i--}else a!=="$"&&a!=="$!"&&a!=="$?"||i++}n=n.nextSibling}qn=null}}else qn=$n?_r(n.stateNode.nextSibling):null;return!0}function tp(){for(var n=qn;n;)n=_r(n.nextSibling)}function Ps(){qn=$n=null,$t=!1}function ru(n){ui===null?ui=[n]:ui.push(n)}var y0=I.ReactCurrentBatchConfig;function Oa(n,i,a){if(n=a.ref,n!==null&&typeof n!="function"&&typeof n!="object"){if(a._owner){if(a=a._owner,a){if(a.tag!==1)throw Error(t(309));var c=a.stateNode}if(!c)throw Error(t(147,n));var h=c,v=""+n;return i!==null&&i.ref!==null&&typeof i.ref=="function"&&i.ref._stringRef===v?i.ref:(i=function(T){var G=h.refs;T===null?delete G[v]:G[v]=T},i._stringRef=v,i)}if(typeof n!="string")throw Error(t(284));if(!a._owner)throw Error(t(290,n))}return n}function Xo(n,i){throw n=Object.prototype.toString.call(i),Error(t(31,n==="[object Object]"?"object with keys {"+Object.keys(i).join(", ")+"}":n))}function np(n){var i=n._init;return i(n._payload)}function ip(n){function i(ce,te){if(n){var fe=ce.deletions;fe===null?(ce.deletions=[te],ce.flags|=16):fe.push(te)}}function a(ce,te){if(!n)return null;for(;te!==null;)i(ce,te),te=te.sibling;return null}function c(ce,te){for(ce=new Map;te!==null;)te.key!==null?ce.set(te.key,te):ce.set(te.index,te),te=te.sibling;return ce}function h(ce,te){return ce=Cr(ce,te),ce.index=0,ce.sibling=null,ce}function v(ce,te,fe){return ce.index=fe,n?(fe=ce.alternate,fe!==null?(fe=fe.index,fe<te?(ce.flags|=2,te):fe):(ce.flags|=2,te)):(ce.flags|=1048576,te)}function T(ce){return n&&ce.alternate===null&&(ce.flags|=2),ce}function G(ce,te,fe,Pe){return te===null||te.tag!==6?(te=Yu(fe,ce.mode,Pe),te.return=ce,te):(te=h(te,fe),te.return=ce,te)}function K(ce,te,fe,Pe){var Je=fe.type;return Je===M?be(ce,te,fe.props.children,Pe,fe.key):te!==null&&(te.elementType===Je||typeof Je=="object"&&Je!==null&&Je.$$typeof===ue&&np(Je)===te.type)?(Pe=h(te,fe.props),Pe.ref=Oa(ce,te,fe),Pe.return=ce,Pe):(Pe=gl(fe.type,fe.key,fe.props,null,ce.mode,Pe),Pe.ref=Oa(ce,te,fe),Pe.return=ce,Pe)}function pe(ce,te,fe,Pe){return te===null||te.tag!==4||te.stateNode.containerInfo!==fe.containerInfo||te.stateNode.implementation!==fe.implementation?(te=Ku(fe,ce.mode,Pe),te.return=ce,te):(te=h(te,fe.children||[]),te.return=ce,te)}function be(ce,te,fe,Pe,Je){return te===null||te.tag!==7?(te=ts(fe,ce.mode,Pe,Je),te.return=ce,te):(te=h(te,fe),te.return=ce,te)}function Ae(ce,te,fe){if(typeof te=="string"&&te!==""||typeof te=="number")return te=Yu(""+te,ce.mode,fe),te.return=ce,te;if(typeof te=="object"&&te!==null){switch(te.$$typeof){case k:return fe=gl(te.type,te.key,te.props,null,ce.mode,fe),fe.ref=Oa(ce,null,te),fe.return=ce,fe;case N:return te=Ku(te,ce.mode,fe),te.return=ce,te;case ue:var Pe=te._init;return Ae(ce,Pe(te._payload),fe)}if(zt(te)||$(te))return te=ts(te,ce.mode,fe,null),te.return=ce,te;Xo(ce,te)}return null}function we(ce,te,fe,Pe){var Je=te!==null?te.key:null;if(typeof fe=="string"&&fe!==""||typeof fe=="number")return Je!==null?null:G(ce,te,""+fe,Pe);if(typeof fe=="object"&&fe!==null){switch(fe.$$typeof){case k:return fe.key===Je?K(ce,te,fe,Pe):null;case N:return fe.key===Je?pe(ce,te,fe,Pe):null;case ue:return Je=fe._init,we(ce,te,Je(fe._payload),Pe)}if(zt(fe)||$(fe))return Je!==null?null:be(ce,te,fe,Pe,null);Xo(ce,fe)}return null}function Ge(ce,te,fe,Pe,Je){if(typeof Pe=="string"&&Pe!==""||typeof Pe=="number")return ce=ce.get(fe)||null,G(te,ce,""+Pe,Je);if(typeof Pe=="object"&&Pe!==null){switch(Pe.$$typeof){case k:return ce=ce.get(Pe.key===null?fe:Pe.key)||null,K(te,ce,Pe,Je);case N:return ce=ce.get(Pe.key===null?fe:Pe.key)||null,pe(te,ce,Pe,Je);case ue:var st=Pe._init;return Ge(ce,te,fe,st(Pe._payload),Je)}if(zt(Pe)||$(Pe))return ce=ce.get(fe)||null,be(te,ce,Pe,Je,null);Xo(te,Pe)}return null}function qe(ce,te,fe,Pe){for(var Je=null,st=null,at=te,ot=te=0,xn=null;at!==null&&ot<fe.length;ot++){at.index>ot?(xn=at,at=null):xn=at.sibling;var At=we(ce,at,fe[ot],Pe);if(At===null){at===null&&(at=xn);break}n&&at&&At.alternate===null&&i(ce,at),te=v(At,te,ot),st===null?Je=At:st.sibling=At,st=At,at=xn}if(ot===fe.length)return a(ce,at),$t&&$r(ce,ot),Je;if(at===null){for(;ot<fe.length;ot++)at=Ae(ce,fe[ot],Pe),at!==null&&(te=v(at,te,ot),st===null?Je=at:st.sibling=at,st=at);return $t&&$r(ce,ot),Je}for(at=c(ce,at);ot<fe.length;ot++)xn=Ge(at,ce,ot,fe[ot],Pe),xn!==null&&(n&&xn.alternate!==null&&at.delete(xn.key===null?ot:xn.key),te=v(xn,te,ot),st===null?Je=xn:st.sibling=xn,st=xn);return n&&at.forEach(function(Nr){return i(ce,Nr)}),$t&&$r(ce,ot),Je}function Ke(ce,te,fe,Pe){var Je=$(fe);if(typeof Je!="function")throw Error(t(150));if(fe=Je.call(fe),fe==null)throw Error(t(151));for(var st=Je=null,at=te,ot=te=0,xn=null,At=fe.next();at!==null&&!At.done;ot++,At=fe.next()){at.index>ot?(xn=at,at=null):xn=at.sibling;var Nr=we(ce,at,At.value,Pe);if(Nr===null){at===null&&(at=xn);break}n&&at&&Nr.alternate===null&&i(ce,at),te=v(Nr,te,ot),st===null?Je=Nr:st.sibling=Nr,st=Nr,at=xn}if(At.done)return a(ce,at),$t&&$r(ce,ot),Je;if(at===null){for(;!At.done;ot++,At=fe.next())At=Ae(ce,At.value,Pe),At!==null&&(te=v(At,te,ot),st===null?Je=At:st.sibling=At,st=At);return $t&&$r(ce,ot),Je}for(at=c(ce,at);!At.done;ot++,At=fe.next())At=Ge(at,ce,ot,At.value,Pe),At!==null&&(n&&At.alternate!==null&&at.delete(At.key===null?ot:At.key),te=v(At,te,ot),st===null?Je=At:st.sibling=At,st=At);return n&&at.forEach(function(ex){return i(ce,ex)}),$t&&$r(ce,ot),Je}function rn(ce,te,fe,Pe){if(typeof fe=="object"&&fe!==null&&fe.type===M&&fe.key===null&&(fe=fe.props.children),typeof fe=="object"&&fe!==null){switch(fe.$$typeof){case k:e:{for(var Je=fe.key,st=te;st!==null;){if(st.key===Je){if(Je=fe.type,Je===M){if(st.tag===7){a(ce,st.sibling),te=h(st,fe.props.children),te.return=ce,ce=te;break e}}else if(st.elementType===Je||typeof Je=="object"&&Je!==null&&Je.$$typeof===ue&&np(Je)===st.type){a(ce,st.sibling),te=h(st,fe.props),te.ref=Oa(ce,st,fe),te.return=ce,ce=te;break e}a(ce,st);break}else i(ce,st);st=st.sibling}fe.type===M?(te=ts(fe.props.children,ce.mode,Pe,fe.key),te.return=ce,ce=te):(Pe=gl(fe.type,fe.key,fe.props,null,ce.mode,Pe),Pe.ref=Oa(ce,te,fe),Pe.return=ce,ce=Pe)}return T(ce);case N:e:{for(st=fe.key;te!==null;){if(te.key===st)if(te.tag===4&&te.stateNode.containerInfo===fe.containerInfo&&te.stateNode.implementation===fe.implementation){a(ce,te.sibling),te=h(te,fe.children||[]),te.return=ce,ce=te;break e}else{a(ce,te);break}else i(ce,te);te=te.sibling}te=Ku(fe,ce.mode,Pe),te.return=ce,ce=te}return T(ce);case ue:return st=fe._init,rn(ce,te,st(fe._payload),Pe)}if(zt(fe))return qe(ce,te,fe,Pe);if($(fe))return Ke(ce,te,fe,Pe);Xo(ce,fe)}return typeof fe=="string"&&fe!==""||typeof fe=="number"?(fe=""+fe,te!==null&&te.tag===6?(a(ce,te.sibling),te=h(te,fe),te.return=ce,ce=te):(a(ce,te),te=Yu(fe,ce.mode,Pe),te.return=ce,ce=te),T(ce)):a(ce,te)}return rn}var Ls=ip(!0),rp=ip(!1),$o=xr(null),qo=null,Ds=null,su=null;function au(){su=Ds=qo=null}function ou(n){var i=$o.current;Vt($o),n._currentValue=i}function lu(n,i,a){for(;n!==null;){var c=n.alternate;if((n.childLanes&i)!==i?(n.childLanes|=i,c!==null&&(c.childLanes|=i)):c!==null&&(c.childLanes&i)!==i&&(c.childLanes|=i),n===a)break;n=n.return}}function Is(n,i){qo=n,su=Ds=null,n=n.dependencies,n!==null&&n.firstContext!==null&&((n.lanes&i)!==0&&(Bn=!0),n.firstContext=null)}function ni(n){var i=n._currentValue;if(su!==n)if(n={context:n,memoizedValue:i,next:null},Ds===null){if(qo===null)throw Error(t(308));Ds=n,qo.dependencies={lanes:0,firstContext:n}}else Ds=Ds.next=n;return i}var qr=null;function cu(n){qr===null?qr=[n]:qr.push(n)}function sp(n,i,a,c){var h=i.interleaved;return h===null?(a.next=a,cu(i)):(a.next=h.next,h.next=a),i.interleaved=a,Yi(n,c)}function Yi(n,i){n.lanes|=i;var a=n.alternate;for(a!==null&&(a.lanes|=i),a=n,n=n.return;n!==null;)n.childLanes|=i,a=n.alternate,a!==null&&(a.childLanes|=i),a=n,n=n.return;return a.tag===3?a.stateNode:null}var Mr=!1;function uu(n){n.updateQueue={baseState:n.memoizedState,firstBaseUpdate:null,lastBaseUpdate:null,shared:{pending:null,interleaved:null,lanes:0},effects:null}}function ap(n,i){n=n.updateQueue,i.updateQueue===n&&(i.updateQueue={baseState:n.baseState,firstBaseUpdate:n.firstBaseUpdate,lastBaseUpdate:n.lastBaseUpdate,shared:n.shared,effects:n.effects})}function Ki(n,i){return{eventTime:n,lane:i,tag:0,payload:null,callback:null,next:null}}function Er(n,i,a){var c=n.updateQueue;if(c===null)return null;if(c=c.shared,(Tt&2)!==0){var h=c.pending;return h===null?i.next=i:(i.next=h.next,h.next=i),c.pending=i,Yi(n,a)}return h=c.interleaved,h===null?(i.next=i,cu(c)):(i.next=h.next,h.next=i),c.interleaved=i,Yi(n,a)}function Yo(n,i,a){if(i=i.updateQueue,i!==null&&(i=i.shared,(a&4194240)!==0)){var c=i.lanes;c&=n.pendingLanes,a|=c,i.lanes=a,ln(n,a)}}function op(n,i){var a=n.updateQueue,c=n.alternate;if(c!==null&&(c=c.updateQueue,a===c)){var h=null,v=null;if(a=a.firstBaseUpdate,a!==null){do{var T={eventTime:a.eventTime,lane:a.lane,tag:a.tag,payload:a.payload,callback:a.callback,next:null};v===null?h=v=T:v=v.next=T,a=a.next}while(a!==null);v===null?h=v=i:v=v.next=i}else h=v=i;a={baseState:c.baseState,firstBaseUpdate:h,lastBaseUpdate:v,shared:c.shared,effects:c.effects},n.updateQueue=a;return}n=a.lastBaseUpdate,n===null?a.firstBaseUpdate=i:n.next=i,a.lastBaseUpdate=i}function Ko(n,i,a,c){var h=n.updateQueue;Mr=!1;var v=h.firstBaseUpdate,T=h.lastBaseUpdate,G=h.shared.pending;if(G!==null){h.shared.pending=null;var K=G,pe=K.next;K.next=null,T===null?v=pe:T.next=pe,T=K;var be=n.alternate;be!==null&&(be=be.updateQueue,G=be.lastBaseUpdate,G!==T&&(G===null?be.firstBaseUpdate=pe:G.next=pe,be.lastBaseUpdate=K))}if(v!==null){var Ae=h.baseState;T=0,be=pe=K=null,G=v;do{var we=G.lane,Ge=G.eventTime;if((c&we)===we){be!==null&&(be=be.next={eventTime:Ge,lane:0,tag:G.tag,payload:G.payload,callback:G.callback,next:null});e:{var qe=n,Ke=G;switch(we=i,Ge=a,Ke.tag){case 1:if(qe=Ke.payload,typeof qe=="function"){Ae=qe.call(Ge,Ae,we);break e}Ae=qe;break e;case 3:qe.flags=qe.flags&-65537|128;case 0:if(qe=Ke.payload,we=typeof qe=="function"?qe.call(Ge,Ae,we):qe,we==null)break e;Ae=B({},Ae,we);break e;case 2:Mr=!0}}G.callback!==null&&G.lane!==0&&(n.flags|=64,we=h.effects,we===null?h.effects=[G]:we.push(G))}else Ge={eventTime:Ge,lane:we,tag:G.tag,payload:G.payload,callback:G.callback,next:null},be===null?(pe=be=Ge,K=Ae):be=be.next=Ge,T|=we;if(G=G.next,G===null){if(G=h.shared.pending,G===null)break;we=G,G=we.next,we.next=null,h.lastBaseUpdate=we,h.shared.pending=null}}while(!0);if(be===null&&(K=Ae),h.baseState=K,h.firstBaseUpdate=pe,h.lastBaseUpdate=be,i=h.shared.interleaved,i!==null){h=i;do T|=h.lane,h=h.next;while(h!==i)}else v===null&&(h.shared.lanes=0);Zr|=T,n.lanes=T,n.memoizedState=Ae}}function lp(n,i,a){if(n=i.effects,i.effects=null,n!==null)for(i=0;i<n.length;i++){var c=n[i],h=c.callback;if(h!==null){if(c.callback=null,c=a,typeof h!="function")throw Error(t(191,h));h.call(c)}}}var ka={},Pi=xr(ka),Ba=xr(ka),za=xr(ka);function Yr(n){if(n===ka)throw Error(t(174));return n}function du(n,i){switch(kt(za,i),kt(Ba,n),kt(Pi,ka),n=i.nodeType,n){case 9:case 11:i=(i=i.documentElement)?i.namespaceURI:Rt(null,"");break;default:n=n===8?i.parentNode:i,i=n.namespaceURI||null,n=n.tagName,i=Rt(i,n)}Vt(Pi),kt(Pi,i)}function Us(){Vt(Pi),Vt(Ba),Vt(za)}function cp(n){Yr(za.current);var i=Yr(Pi.current),a=Rt(i,n.type);i!==a&&(kt(Ba,n),kt(Pi,a))}function fu(n){Ba.current===n&&(Vt(Pi),Vt(Ba))}var Yt=xr(0);function Zo(n){for(var i=n;i!==null;){if(i.tag===13){var a=i.memoizedState;if(a!==null&&(a=a.dehydrated,a===null||a.data==="$?"||a.data==="$!"))return i}else if(i.tag===19&&i.memoizedProps.revealOrder!==void 0){if((i.flags&128)!==0)return i}else if(i.child!==null){i.child.return=i,i=i.child;continue}if(i===n)break;for(;i.sibling===null;){if(i.return===null||i.return===n)return null;i=i.return}i.sibling.return=i.return,i=i.sibling}return null}var hu=[];function pu(){for(var n=0;n<hu.length;n++)hu[n]._workInProgressVersionPrimary=null;hu.length=0}var Jo=I.ReactCurrentDispatcher,mu=I.ReactCurrentBatchConfig,Kr=0,Kt=null,dn=null,vn=null,Qo=!1,Ha=!1,Ga=0,M0=0;function An(){throw Error(t(321))}function gu(n,i){if(i===null)return!1;for(var a=0;a<i.length&&a<n.length;a++)if(!ci(n[a],i[a]))return!1;return!0}function vu(n,i,a,c,h,v){if(Kr=v,Kt=i,i.memoizedState=null,i.updateQueue=null,i.lanes=0,Jo.current=n===null||n.memoizedState===null?b0:A0,n=a(c,h),Ha){v=0;do{if(Ha=!1,Ga=0,25<=v)throw Error(t(301));v+=1,vn=dn=null,i.updateQueue=null,Jo.current=R0,n=a(c,h)}while(Ha)}if(Jo.current=nl,i=dn!==null&&dn.next!==null,Kr=0,vn=dn=Kt=null,Qo=!1,i)throw Error(t(300));return n}function _u(){var n=Ga!==0;return Ga=0,n}function Li(){var n={memoizedState:null,baseState:null,baseQueue:null,queue:null,next:null};return vn===null?Kt.memoizedState=vn=n:vn=vn.next=n,vn}function ii(){if(dn===null){var n=Kt.alternate;n=n!==null?n.memoizedState:null}else n=dn.next;var i=vn===null?Kt.memoizedState:vn.next;if(i!==null)vn=i,dn=n;else{if(n===null)throw Error(t(310));dn=n,n={memoizedState:dn.memoizedState,baseState:dn.baseState,baseQueue:dn.baseQueue,queue:dn.queue,next:null},vn===null?Kt.memoizedState=vn=n:vn=vn.next=n}return vn}function Va(n,i){return typeof i=="function"?i(n):i}function xu(n){var i=ii(),a=i.queue;if(a===null)throw Error(t(311));a.lastRenderedReducer=n;var c=dn,h=c.baseQueue,v=a.pending;if(v!==null){if(h!==null){var T=h.next;h.next=v.next,v.next=T}c.baseQueue=h=v,a.pending=null}if(h!==null){v=h.next,c=c.baseState;var G=T=null,K=null,pe=v;do{var be=pe.lane;if((Kr&be)===be)K!==null&&(K=K.next={lane:0,action:pe.action,hasEagerState:pe.hasEagerState,eagerState:pe.eagerState,next:null}),c=pe.hasEagerState?pe.eagerState:n(c,pe.action);else{var Ae={lane:be,action:pe.action,hasEagerState:pe.hasEagerState,eagerState:pe.eagerState,next:null};K===null?(G=K=Ae,T=c):K=K.next=Ae,Kt.lanes|=be,Zr|=be}pe=pe.next}while(pe!==null&&pe!==v);K===null?T=c:K.next=G,ci(c,i.memoizedState)||(Bn=!0),i.memoizedState=c,i.baseState=T,i.baseQueue=K,a.lastRenderedState=c}if(n=a.interleaved,n!==null){h=n;do v=h.lane,Kt.lanes|=v,Zr|=v,h=h.next;while(h!==n)}else h===null&&(a.lanes=0);return[i.memoizedState,a.dispatch]}function Su(n){var i=ii(),a=i.queue;if(a===null)throw Error(t(311));a.lastRenderedReducer=n;var c=a.dispatch,h=a.pending,v=i.memoizedState;if(h!==null){a.pending=null;var T=h=h.next;do v=n(v,T.action),T=T.next;while(T!==h);ci(v,i.memoizedState)||(Bn=!0),i.memoizedState=v,i.baseQueue===null&&(i.baseState=v),a.lastRenderedState=v}return[v,c]}function up(){}function dp(n,i){var a=Kt,c=ii(),h=i(),v=!ci(c.memoizedState,h);if(v&&(c.memoizedState=h,Bn=!0),c=c.queue,yu(pp.bind(null,a,c,n),[n]),c.getSnapshot!==i||v||vn!==null&&vn.memoizedState.tag&1){if(a.flags|=2048,Wa(9,hp.bind(null,a,c,h,i),void 0,null),_n===null)throw Error(t(349));(Kr&30)!==0||fp(a,i,h)}return h}function fp(n,i,a){n.flags|=16384,n={getSnapshot:i,value:a},i=Kt.updateQueue,i===null?(i={lastEffect:null,stores:null},Kt.updateQueue=i,i.stores=[n]):(a=i.stores,a===null?i.stores=[n]:a.push(n))}function hp(n,i,a,c){i.value=a,i.getSnapshot=c,mp(i)&&gp(n)}function pp(n,i,a){return a(function(){mp(i)&&gp(n)})}function mp(n){var i=n.getSnapshot;n=n.value;try{var a=i();return!ci(n,a)}catch{return!0}}function gp(n){var i=Yi(n,1);i!==null&&pi(i,n,1,-1)}function vp(n){var i=Li();return typeof n=="function"&&(n=n()),i.memoizedState=i.baseState=n,n={pending:null,interleaved:null,lanes:0,dispatch:null,lastRenderedReducer:Va,lastRenderedState:n},i.queue=n,n=n.dispatch=T0.bind(null,Kt,n),[i.memoizedState,n]}function Wa(n,i,a,c){return n={tag:n,create:i,destroy:a,deps:c,next:null},i=Kt.updateQueue,i===null?(i={lastEffect:null,stores:null},Kt.updateQueue=i,i.lastEffect=n.next=n):(a=i.lastEffect,a===null?i.lastEffect=n.next=n:(c=a.next,a.next=n,n.next=c,i.lastEffect=n)),n}function _p(){return ii().memoizedState}function el(n,i,a,c){var h=Li();Kt.flags|=n,h.memoizedState=Wa(1|i,a,void 0,c===void 0?null:c)}function tl(n,i,a,c){var h=ii();c=c===void 0?null:c;var v=void 0;if(dn!==null){var T=dn.memoizedState;if(v=T.destroy,c!==null&&gu(c,T.deps)){h.memoizedState=Wa(i,a,v,c);return}}Kt.flags|=n,h.memoizedState=Wa(1|i,a,v,c)}function xp(n,i){return el(8390656,8,n,i)}function yu(n,i){return tl(2048,8,n,i)}function Sp(n,i){return tl(4,2,n,i)}function yp(n,i){return tl(4,4,n,i)}function Mp(n,i){if(typeof i=="function")return n=n(),i(n),function(){i(null)};if(i!=null)return n=n(),i.current=n,function(){i.current=null}}function Ep(n,i,a){return a=a!=null?a.concat([n]):null,tl(4,4,Mp.bind(null,i,n),a)}function Mu(){}function wp(n,i){var a=ii();i=i===void 0?null:i;var c=a.memoizedState;return c!==null&&i!==null&&gu(i,c[1])?c[0]:(a.memoizedState=[n,i],n)}function Tp(n,i){var a=ii();i=i===void 0?null:i;var c=a.memoizedState;return c!==null&&i!==null&&gu(i,c[1])?c[0]:(n=n(),a.memoizedState=[n,i],n)}function bp(n,i,a){return(Kr&21)===0?(n.baseState&&(n.baseState=!1,Bn=!0),n.memoizedState=a):(ci(a,i)||(a=It(),Kt.lanes|=a,Zr|=a,n.baseState=!0),i)}function E0(n,i){var a=Ze;Ze=a!==0&&4>a?a:4,n(!0);var c=mu.transition;mu.transition={};try{n(!1),i()}finally{Ze=a,mu.transition=c}}function Ap(){return ii().memoizedState}function w0(n,i,a){var c=Ar(n);if(a={lane:c,action:a,hasEagerState:!1,eagerState:null,next:null},Rp(n))Cp(i,a);else if(a=sp(n,i,a,c),a!==null){var h=In();pi(a,n,c,h),Np(a,i,c)}}function T0(n,i,a){var c=Ar(n),h={lane:c,action:a,hasEagerState:!1,eagerState:null,next:null};if(Rp(n))Cp(i,h);else{var v=n.alternate;if(n.lanes===0&&(v===null||v.lanes===0)&&(v=i.lastRenderedReducer,v!==null))try{var T=i.lastRenderedState,G=v(T,a);if(h.hasEagerState=!0,h.eagerState=G,ci(G,T)){var K=i.interleaved;K===null?(h.next=h,cu(i)):(h.next=K.next,K.next=h),i.interleaved=h;return}}catch{}finally{}a=sp(n,i,h,c),a!==null&&(h=In(),pi(a,n,c,h),Np(a,i,c))}}function Rp(n){var i=n.alternate;return n===Kt||i!==null&&i===Kt}function Cp(n,i){Ha=Qo=!0;var a=n.pending;a===null?i.next=i:(i.next=a.next,a.next=i),n.pending=i}function Np(n,i,a){if((a&4194240)!==0){var c=i.lanes;c&=n.pendingLanes,a|=c,i.lanes=a,ln(n,a)}}var nl={readContext:ni,useCallback:An,useContext:An,useEffect:An,useImperativeHandle:An,useInsertionEffect:An,useLayoutEffect:An,useMemo:An,useReducer:An,useRef:An,useState:An,useDebugValue:An,useDeferredValue:An,useTransition:An,useMutableSource:An,useSyncExternalStore:An,useId:An,unstable_isNewReconciler:!1},b0={readContext:ni,useCallback:function(n,i){return Li().memoizedState=[n,i===void 0?null:i],n},useContext:ni,useEffect:xp,useImperativeHandle:function(n,i,a){return a=a!=null?a.concat([n]):null,el(4194308,4,Mp.bind(null,i,n),a)},useLayoutEffect:function(n,i){return el(4194308,4,n,i)},useInsertionEffect:function(n,i){return el(4,2,n,i)},useMemo:function(n,i){var a=Li();return i=i===void 0?null:i,n=n(),a.memoizedState=[n,i],n},useReducer:function(n,i,a){var c=Li();return i=a!==void 0?a(i):i,c.memoizedState=c.baseState=i,n={pending:null,interleaved:null,lanes:0,dispatch:null,lastRenderedReducer:n,lastRenderedState:i},c.queue=n,n=n.dispatch=w0.bind(null,Kt,n),[c.memoizedState,n]},useRef:function(n){var i=Li();return n={current:n},i.memoizedState=n},useState:vp,useDebugValue:Mu,useDeferredValue:function(n){return Li().memoizedState=n},useTransition:function(){var n=vp(!1),i=n[0];return n=E0.bind(null,n[1]),Li().memoizedState=n,[i,n]},useMutableSource:function(){},useSyncExternalStore:function(n,i,a){var c=Kt,h=Li();if($t){if(a===void 0)throw Error(t(407));a=a()}else{if(a=i(),_n===null)throw Error(t(349));(Kr&30)!==0||fp(c,i,a)}h.memoizedState=a;var v={value:a,getSnapshot:i};return h.queue=v,xp(pp.bind(null,c,v,n),[n]),c.flags|=2048,Wa(9,hp.bind(null,c,v,a,i),void 0,null),a},useId:function(){var n=Li(),i=_n.identifierPrefix;if($t){var a=qi,c=$i;a=(c&~(1<<32-ie(c)-1)).toString(32)+a,i=":"+i+"R"+a,a=Ga++,0<a&&(i+="H"+a.toString(32)),i+=":"}else a=M0++,i=":"+i+"r"+a.toString(32)+":";return n.memoizedState=i},unstable_isNewReconciler:!1},A0={readContext:ni,useCallback:wp,useContext:ni,useEffect:yu,useImperativeHandle:Ep,useInsertionEffect:Sp,useLayoutEffect:yp,useMemo:Tp,useReducer:xu,useRef:_p,useState:function(){return xu(Va)},useDebugValue:Mu,useDeferredValue:function(n){var i=ii();return bp(i,dn.memoizedState,n)},useTransition:function(){var n=xu(Va)[0],i=ii().memoizedState;return[n,i]},useMutableSource:up,useSyncExternalStore:dp,useId:Ap,unstable_isNewReconciler:!1},R0={readContext:ni,useCallback:wp,useContext:ni,useEffect:yu,useImperativeHandle:Ep,useInsertionEffect:Sp,useLayoutEffect:yp,useMemo:Tp,useReducer:Su,useRef:_p,useState:function(){return Su(Va)},useDebugValue:Mu,useDeferredValue:function(n){var i=ii();return dn===null?i.memoizedState=n:bp(i,dn.memoizedState,n)},useTransition:function(){var n=Su(Va)[0],i=ii().memoizedState;return[n,i]},useMutableSource:up,useSyncExternalStore:dp,useId:Ap,unstable_isNewReconciler:!1};function di(n,i){if(n&&n.defaultProps){i=B({},i),n=n.defaultProps;for(var a in n)i[a]===void 0&&(i[a]=n[a]);return i}return i}function Eu(n,i,a,c){i=n.memoizedState,a=a(c,i),a=a==null?i:B({},i,a),n.memoizedState=a,n.lanes===0&&(n.updateQueue.baseState=a)}var il={isMounted:function(n){return(n=n._reactInternals)?bi(n)===n:!1},enqueueSetState:function(n,i,a){n=n._reactInternals;var c=In(),h=Ar(n),v=Ki(c,h);v.payload=i,a!=null&&(v.callback=a),i=Er(n,v,h),i!==null&&(pi(i,n,h,c),Yo(i,n,h))},enqueueReplaceState:function(n,i,a){n=n._reactInternals;var c=In(),h=Ar(n),v=Ki(c,h);v.tag=1,v.payload=i,a!=null&&(v.callback=a),i=Er(n,v,h),i!==null&&(pi(i,n,h,c),Yo(i,n,h))},enqueueForceUpdate:function(n,i){n=n._reactInternals;var a=In(),c=Ar(n),h=Ki(a,c);h.tag=2,i!=null&&(h.callback=i),i=Er(n,h,c),i!==null&&(pi(i,n,c,a),Yo(i,n,c))}};function Pp(n,i,a,c,h,v,T){return n=n.stateNode,typeof n.shouldComponentUpdate=="function"?n.shouldComponentUpdate(c,v,T):i.prototype&&i.prototype.isPureReactComponent?!Na(a,c)||!Na(h,v):!0}function Lp(n,i,a){var c=!1,h=Sr,v=i.contextType;return typeof v=="object"&&v!==null?v=ni(v):(h=kn(i)?jr:bn.current,c=i.contextTypes,v=(c=c!=null)?Rs(n,h):Sr),i=new i(a,v),n.memoizedState=i.state!==null&&i.state!==void 0?i.state:null,i.updater=il,n.stateNode=i,i._reactInternals=n,c&&(n=n.stateNode,n.__reactInternalMemoizedUnmaskedChildContext=h,n.__reactInternalMemoizedMaskedChildContext=v),i}function Dp(n,i,a,c){n=i.state,typeof i.componentWillReceiveProps=="function"&&i.componentWillReceiveProps(a,c),typeof i.UNSAFE_componentWillReceiveProps=="function"&&i.UNSAFE_componentWillReceiveProps(a,c),i.state!==n&&il.enqueueReplaceState(i,i.state,null)}function wu(n,i,a,c){var h=n.stateNode;h.props=a,h.state=n.memoizedState,h.refs={},uu(n);var v=i.contextType;typeof v=="object"&&v!==null?h.context=ni(v):(v=kn(i)?jr:bn.current,h.context=Rs(n,v)),h.state=n.memoizedState,v=i.getDerivedStateFromProps,typeof v=="function"&&(Eu(n,i,v,a),h.state=n.memoizedState),typeof i.getDerivedStateFromProps=="function"||typeof h.getSnapshotBeforeUpdate=="function"||typeof h.UNSAFE_componentWillMount!="function"&&typeof h.componentWillMount!="function"||(i=h.state,typeof h.componentWillMount=="function"&&h.componentWillMount(),typeof h.UNSAFE_componentWillMount=="function"&&h.UNSAFE_componentWillMount(),i!==h.state&&il.enqueueReplaceState(h,h.state,null),Ko(n,a,h,c),h.state=n.memoizedState),typeof h.componentDidMount=="function"&&(n.flags|=4194308)}function Fs(n,i){try{var a="",c=i;do a+=xe(c),c=c.return;while(c);var h=a}catch(v){h=`
Error generating stack: `+v.message+`
`+v.stack}return{value:n,source:i,stack:h,digest:null}}function Tu(n,i,a){return{value:n,source:null,stack:a??null,digest:i??null}}function bu(n,i){try{console.error(i.value)}catch(a){setTimeout(function(){throw a})}}var C0=typeof WeakMap=="function"?WeakMap:Map;function Ip(n,i,a){a=Ki(-1,a),a.tag=3,a.payload={element:null};var c=i.value;return a.callback=function(){ul||(ul=!0,Hu=c),bu(n,i)},a}function Up(n,i,a){a=Ki(-1,a),a.tag=3;var c=n.type.getDerivedStateFromError;if(typeof c=="function"){var h=i.value;a.payload=function(){return c(h)},a.callback=function(){bu(n,i)}}var v=n.stateNode;return v!==null&&typeof v.componentDidCatch=="function"&&(a.callback=function(){bu(n,i),typeof c!="function"&&(Tr===null?Tr=new Set([this]):Tr.add(this));var T=i.stack;this.componentDidCatch(i.value,{componentStack:T!==null?T:""})}),a}function Fp(n,i,a){var c=n.pingCache;if(c===null){c=n.pingCache=new C0;var h=new Set;c.set(i,h)}else h=c.get(i),h===void 0&&(h=new Set,c.set(i,h));h.has(a)||(h.add(a),n=V0.bind(null,n,i,a),i.then(n,n))}function Op(n){do{var i;if((i=n.tag===13)&&(i=n.memoizedState,i=i!==null?i.dehydrated!==null:!0),i)return n;n=n.return}while(n!==null);return null}function kp(n,i,a,c,h){return(n.mode&1)===0?(n===i?n.flags|=65536:(n.flags|=128,a.flags|=131072,a.flags&=-52805,a.tag===1&&(a.alternate===null?a.tag=17:(i=Ki(-1,1),i.tag=2,Er(a,i,1))),a.lanes|=1),n):(n.flags|=65536,n.lanes=h,n)}var N0=I.ReactCurrentOwner,Bn=!1;function Dn(n,i,a,c){i.child=n===null?rp(i,null,a,c):Ls(i,n.child,a,c)}function Bp(n,i,a,c,h){a=a.render;var v=i.ref;return Is(i,h),c=vu(n,i,a,c,v,h),a=_u(),n!==null&&!Bn?(i.updateQueue=n.updateQueue,i.flags&=-2053,n.lanes&=~h,Zi(n,i,h)):($t&&a&&eu(i),i.flags|=1,Dn(n,i,c,h),i.child)}function zp(n,i,a,c,h){if(n===null){var v=a.type;return typeof v=="function"&&!qu(v)&&v.defaultProps===void 0&&a.compare===null&&a.defaultProps===void 0?(i.tag=15,i.type=v,Hp(n,i,v,c,h)):(n=gl(a.type,null,c,i,i.mode,h),n.ref=i.ref,n.return=i,i.child=n)}if(v=n.child,(n.lanes&h)===0){var T=v.memoizedProps;if(a=a.compare,a=a!==null?a:Na,a(T,c)&&n.ref===i.ref)return Zi(n,i,h)}return i.flags|=1,n=Cr(v,c),n.ref=i.ref,n.return=i,i.child=n}function Hp(n,i,a,c,h){if(n!==null){var v=n.memoizedProps;if(Na(v,c)&&n.ref===i.ref)if(Bn=!1,i.pendingProps=c=v,(n.lanes&h)!==0)(n.flags&131072)!==0&&(Bn=!0);else return i.lanes=n.lanes,Zi(n,i,h)}return Au(n,i,a,c,h)}function Gp(n,i,a){var c=i.pendingProps,h=c.children,v=n!==null?n.memoizedState:null;if(c.mode==="hidden")if((i.mode&1)===0)i.memoizedState={baseLanes:0,cachePool:null,transitions:null},kt(ks,Yn),Yn|=a;else{if((a&1073741824)===0)return n=v!==null?v.baseLanes|a:a,i.lanes=i.childLanes=1073741824,i.memoizedState={baseLanes:n,cachePool:null,transitions:null},i.updateQueue=null,kt(ks,Yn),Yn|=n,null;i.memoizedState={baseLanes:0,cachePool:null,transitions:null},c=v!==null?v.baseLanes:a,kt(ks,Yn),Yn|=c}else v!==null?(c=v.baseLanes|a,i.memoizedState=null):c=a,kt(ks,Yn),Yn|=c;return Dn(n,i,h,a),i.child}function Vp(n,i){var a=i.ref;(n===null&&a!==null||n!==null&&n.ref!==a)&&(i.flags|=512,i.flags|=2097152)}function Au(n,i,a,c,h){var v=kn(a)?jr:bn.current;return v=Rs(i,v),Is(i,h),a=vu(n,i,a,c,v,h),c=_u(),n!==null&&!Bn?(i.updateQueue=n.updateQueue,i.flags&=-2053,n.lanes&=~h,Zi(n,i,h)):($t&&c&&eu(i),i.flags|=1,Dn(n,i,a,h),i.child)}function Wp(n,i,a,c,h){if(kn(a)){var v=!0;Ho(i)}else v=!1;if(Is(i,h),i.stateNode===null)sl(n,i),Lp(i,a,c),wu(i,a,c,h),c=!0;else if(n===null){var T=i.stateNode,G=i.memoizedProps;T.props=G;var K=T.context,pe=a.contextType;typeof pe=="object"&&pe!==null?pe=ni(pe):(pe=kn(a)?jr:bn.current,pe=Rs(i,pe));var be=a.getDerivedStateFromProps,Ae=typeof be=="function"||typeof T.getSnapshotBeforeUpdate=="function";Ae||typeof T.UNSAFE_componentWillReceiveProps!="function"&&typeof T.componentWillReceiveProps!="function"||(G!==c||K!==pe)&&Dp(i,T,c,pe),Mr=!1;var we=i.memoizedState;T.state=we,Ko(i,c,T,h),K=i.memoizedState,G!==c||we!==K||On.current||Mr?(typeof be=="function"&&(Eu(i,a,be,c),K=i.memoizedState),(G=Mr||Pp(i,a,G,c,we,K,pe))?(Ae||typeof T.UNSAFE_componentWillMount!="function"&&typeof T.componentWillMount!="function"||(typeof T.componentWillMount=="function"&&T.componentWillMount(),typeof T.UNSAFE_componentWillMount=="function"&&T.UNSAFE_componentWillMount()),typeof T.componentDidMount=="function"&&(i.flags|=4194308)):(typeof T.componentDidMount=="function"&&(i.flags|=4194308),i.memoizedProps=c,i.memoizedState=K),T.props=c,T.state=K,T.context=pe,c=G):(typeof T.componentDidMount=="function"&&(i.flags|=4194308),c=!1)}else{T=i.stateNode,ap(n,i),G=i.memoizedProps,pe=i.type===i.elementType?G:di(i.type,G),T.props=pe,Ae=i.pendingProps,we=T.context,K=a.contextType,typeof K=="object"&&K!==null?K=ni(K):(K=kn(a)?jr:bn.current,K=Rs(i,K));var Ge=a.getDerivedStateFromProps;(be=typeof Ge=="function"||typeof T.getSnapshotBeforeUpdate=="function")||typeof T.UNSAFE_componentWillReceiveProps!="function"&&typeof T.componentWillReceiveProps!="function"||(G!==Ae||we!==K)&&Dp(i,T,c,K),Mr=!1,we=i.memoizedState,T.state=we,Ko(i,c,T,h);var qe=i.memoizedState;G!==Ae||we!==qe||On.current||Mr?(typeof Ge=="function"&&(Eu(i,a,Ge,c),qe=i.memoizedState),(pe=Mr||Pp(i,a,pe,c,we,qe,K)||!1)?(be||typeof T.UNSAFE_componentWillUpdate!="function"&&typeof T.componentWillUpdate!="function"||(typeof T.componentWillUpdate=="function"&&T.componentWillUpdate(c,qe,K),typeof T.UNSAFE_componentWillUpdate=="function"&&T.UNSAFE_componentWillUpdate(c,qe,K)),typeof T.componentDidUpdate=="function"&&(i.flags|=4),typeof T.getSnapshotBeforeUpdate=="function"&&(i.flags|=1024)):(typeof T.componentDidUpdate!="function"||G===n.memoizedProps&&we===n.memoizedState||(i.flags|=4),typeof T.getSnapshotBeforeUpdate!="function"||G===n.memoizedProps&&we===n.memoizedState||(i.flags|=1024),i.memoizedProps=c,i.memoizedState=qe),T.props=c,T.state=qe,T.context=K,c=pe):(typeof T.componentDidUpdate!="function"||G===n.memoizedProps&&we===n.memoizedState||(i.flags|=4),typeof T.getSnapshotBeforeUpdate!="function"||G===n.memoizedProps&&we===n.memoizedState||(i.flags|=1024),c=!1)}return Ru(n,i,a,c,v,h)}function Ru(n,i,a,c,h,v){Vp(n,i);var T=(i.flags&128)!==0;if(!c&&!T)return h&&Yh(i,a,!1),Zi(n,i,v);c=i.stateNode,N0.current=i;var G=T&&typeof a.getDerivedStateFromError!="function"?null:c.render();return i.flags|=1,n!==null&&T?(i.child=Ls(i,n.child,null,v),i.child=Ls(i,null,G,v)):Dn(n,i,G,v),i.memoizedState=c.state,h&&Yh(i,a,!0),i.child}function jp(n){var i=n.stateNode;i.pendingContext?$h(n,i.pendingContext,i.pendingContext!==i.context):i.context&&$h(n,i.context,!1),du(n,i.containerInfo)}function Xp(n,i,a,c,h){return Ps(),ru(h),i.flags|=256,Dn(n,i,a,c),i.child}var Cu={dehydrated:null,treeContext:null,retryLane:0};function Nu(n){return{baseLanes:n,cachePool:null,transitions:null}}function $p(n,i,a){var c=i.pendingProps,h=Yt.current,v=!1,T=(i.flags&128)!==0,G;if((G=T)||(G=n!==null&&n.memoizedState===null?!1:(h&2)!==0),G?(v=!0,i.flags&=-129):(n===null||n.memoizedState!==null)&&(h|=1),kt(Yt,h&1),n===null)return iu(i),n=i.memoizedState,n!==null&&(n=n.dehydrated,n!==null)?((i.mode&1)===0?i.lanes=1:n.data==="$!"?i.lanes=8:i.lanes=1073741824,null):(T=c.children,n=c.fallback,v?(c=i.mode,v=i.child,T={mode:"hidden",children:T},(c&1)===0&&v!==null?(v.childLanes=0,v.pendingProps=T):v=vl(T,c,0,null),n=ts(n,c,a,null),v.return=i,n.return=i,v.sibling=n,i.child=v,i.child.memoizedState=Nu(a),i.memoizedState=Cu,n):Pu(i,T));if(h=n.memoizedState,h!==null&&(G=h.dehydrated,G!==null))return P0(n,i,T,c,G,h,a);if(v){v=c.fallback,T=i.mode,h=n.child,G=h.sibling;var K={mode:"hidden",children:c.children};return(T&1)===0&&i.child!==h?(c=i.child,c.childLanes=0,c.pendingProps=K,i.deletions=null):(c=Cr(h,K),c.subtreeFlags=h.subtreeFlags&14680064),G!==null?v=Cr(G,v):(v=ts(v,T,a,null),v.flags|=2),v.return=i,c.return=i,c.sibling=v,i.child=c,c=v,v=i.child,T=n.child.memoizedState,T=T===null?Nu(a):{baseLanes:T.baseLanes|a,cachePool:null,transitions:T.transitions},v.memoizedState=T,v.childLanes=n.childLanes&~a,i.memoizedState=Cu,c}return v=n.child,n=v.sibling,c=Cr(v,{mode:"visible",children:c.children}),(i.mode&1)===0&&(c.lanes=a),c.return=i,c.sibling=null,n!==null&&(a=i.deletions,a===null?(i.deletions=[n],i.flags|=16):a.push(n)),i.child=c,i.memoizedState=null,c}function Pu(n,i){return i=vl({mode:"visible",children:i},n.mode,0,null),i.return=n,n.child=i}function rl(n,i,a,c){return c!==null&&ru(c),Ls(i,n.child,null,a),n=Pu(i,i.pendingProps.children),n.flags|=2,i.memoizedState=null,n}function P0(n,i,a,c,h,v,T){if(a)return i.flags&256?(i.flags&=-257,c=Tu(Error(t(422))),rl(n,i,T,c)):i.memoizedState!==null?(i.child=n.child,i.flags|=128,null):(v=c.fallback,h=i.mode,c=vl({mode:"visible",children:c.children},h,0,null),v=ts(v,h,T,null),v.flags|=2,c.return=i,v.return=i,c.sibling=v,i.child=c,(i.mode&1)!==0&&Ls(i,n.child,null,T),i.child.memoizedState=Nu(T),i.memoizedState=Cu,v);if((i.mode&1)===0)return rl(n,i,T,null);if(h.data==="$!"){if(c=h.nextSibling&&h.nextSibling.dataset,c)var G=c.dgst;return c=G,v=Error(t(419)),c=Tu(v,c,void 0),rl(n,i,T,c)}if(G=(T&n.childLanes)!==0,Bn||G){if(c=_n,c!==null){switch(T&-T){case 4:h=2;break;case 16:h=8;break;case 64:case 128:case 256:case 512:case 1024:case 2048:case 4096:case 8192:case 16384:case 32768:case 65536:case 131072:case 262144:case 524288:case 1048576:case 2097152:case 4194304:case 8388608:case 16777216:case 33554432:case 67108864:h=32;break;case 536870912:h=268435456;break;default:h=0}h=(h&(c.suspendedLanes|T))!==0?0:h,h!==0&&h!==v.retryLane&&(v.retryLane=h,Yi(n,h),pi(c,n,h,-1))}return $u(),c=Tu(Error(t(421))),rl(n,i,T,c)}return h.data==="$?"?(i.flags|=128,i.child=n.child,i=W0.bind(null,n),h._reactRetry=i,null):(n=v.treeContext,qn=_r(h.nextSibling),$n=i,$t=!0,ui=null,n!==null&&(ei[ti++]=$i,ei[ti++]=qi,ei[ti++]=Xr,$i=n.id,qi=n.overflow,Xr=i),i=Pu(i,c.children),i.flags|=4096,i)}function qp(n,i,a){n.lanes|=i;var c=n.alternate;c!==null&&(c.lanes|=i),lu(n.return,i,a)}function Lu(n,i,a,c,h){var v=n.memoizedState;v===null?n.memoizedState={isBackwards:i,rendering:null,renderingStartTime:0,last:c,tail:a,tailMode:h}:(v.isBackwards=i,v.rendering=null,v.renderingStartTime=0,v.last=c,v.tail=a,v.tailMode=h)}function Yp(n,i,a){var c=i.pendingProps,h=c.revealOrder,v=c.tail;if(Dn(n,i,c.children,a),c=Yt.current,(c&2)!==0)c=c&1|2,i.flags|=128;else{if(n!==null&&(n.flags&128)!==0)e:for(n=i.child;n!==null;){if(n.tag===13)n.memoizedState!==null&&qp(n,a,i);else if(n.tag===19)qp(n,a,i);else if(n.child!==null){n.child.return=n,n=n.child;continue}if(n===i)break e;for(;n.sibling===null;){if(n.return===null||n.return===i)break e;n=n.return}n.sibling.return=n.return,n=n.sibling}c&=1}if(kt(Yt,c),(i.mode&1)===0)i.memoizedState=null;else switch(h){case"forwards":for(a=i.child,h=null;a!==null;)n=a.alternate,n!==null&&Zo(n)===null&&(h=a),a=a.sibling;a=h,a===null?(h=i.child,i.child=null):(h=a.sibling,a.sibling=null),Lu(i,!1,h,a,v);break;case"backwards":for(a=null,h=i.child,i.child=null;h!==null;){if(n=h.alternate,n!==null&&Zo(n)===null){i.child=h;break}n=h.sibling,h.sibling=a,a=h,h=n}Lu(i,!0,a,null,v);break;case"together":Lu(i,!1,null,null,void 0);break;default:i.memoizedState=null}return i.child}function sl(n,i){(i.mode&1)===0&&n!==null&&(n.alternate=null,i.alternate=null,i.flags|=2)}function Zi(n,i,a){if(n!==null&&(i.dependencies=n.dependencies),Zr|=i.lanes,(a&i.childLanes)===0)return null;if(n!==null&&i.child!==n.child)throw Error(t(153));if(i.child!==null){for(n=i.child,a=Cr(n,n.pendingProps),i.child=a,a.return=i;n.sibling!==null;)n=n.sibling,a=a.sibling=Cr(n,n.pendingProps),a.return=i;a.sibling=null}return i.child}function L0(n,i,a){switch(i.tag){case 3:jp(i),Ps();break;case 5:cp(i);break;case 1:kn(i.type)&&Ho(i);break;case 4:du(i,i.stateNode.containerInfo);break;case 10:var c=i.type._context,h=i.memoizedProps.value;kt($o,c._currentValue),c._currentValue=h;break;case 13:if(c=i.memoizedState,c!==null)return c.dehydrated!==null?(kt(Yt,Yt.current&1),i.flags|=128,null):(a&i.child.childLanes)!==0?$p(n,i,a):(kt(Yt,Yt.current&1),n=Zi(n,i,a),n!==null?n.sibling:null);kt(Yt,Yt.current&1);break;case 19:if(c=(a&i.childLanes)!==0,(n.flags&128)!==0){if(c)return Yp(n,i,a);i.flags|=128}if(h=i.memoizedState,h!==null&&(h.rendering=null,h.tail=null,h.lastEffect=null),kt(Yt,Yt.current),c)break;return null;case 22:case 23:return i.lanes=0,Gp(n,i,a)}return Zi(n,i,a)}var Kp,Du,Zp,Jp;Kp=function(n,i){for(var a=i.child;a!==null;){if(a.tag===5||a.tag===6)n.appendChild(a.stateNode);else if(a.tag!==4&&a.child!==null){a.child.return=a,a=a.child;continue}if(a===i)break;for(;a.sibling===null;){if(a.return===null||a.return===i)return;a=a.return}a.sibling.return=a.return,a=a.sibling}},Du=function(){},Zp=function(n,i,a,c){var h=n.memoizedProps;if(h!==c){n=i.stateNode,Yr(Pi.current);var v=null;switch(a){case"input":h=ht(n,h),c=ht(n,c),v=[];break;case"select":h=B({},h,{value:void 0}),c=B({},c,{value:void 0}),v=[];break;case"textarea":h=gn(n,h),c=gn(n,c),v=[];break;default:typeof h.onClick!="function"&&typeof c.onClick=="function"&&(n.onclick=ko)}ge(a,c);var T;a=null;for(pe in h)if(!c.hasOwnProperty(pe)&&h.hasOwnProperty(pe)&&h[pe]!=null)if(pe==="style"){var G=h[pe];for(T in G)G.hasOwnProperty(T)&&(a||(a={}),a[T]="")}else pe!=="dangerouslySetInnerHTML"&&pe!=="children"&&pe!=="suppressContentEditableWarning"&&pe!=="suppressHydrationWarning"&&pe!=="autoFocus"&&(o.hasOwnProperty(pe)?v||(v=[]):(v=v||[]).push(pe,null));for(pe in c){var K=c[pe];if(G=h!=null?h[pe]:void 0,c.hasOwnProperty(pe)&&K!==G&&(K!=null||G!=null))if(pe==="style")if(G){for(T in G)!G.hasOwnProperty(T)||K&&K.hasOwnProperty(T)||(a||(a={}),a[T]="");for(T in K)K.hasOwnProperty(T)&&G[T]!==K[T]&&(a||(a={}),a[T]=K[T])}else a||(v||(v=[]),v.push(pe,a)),a=K;else pe==="dangerouslySetInnerHTML"?(K=K?K.__html:void 0,G=G?G.__html:void 0,K!=null&&G!==K&&(v=v||[]).push(pe,K)):pe==="children"?typeof K!="string"&&typeof K!="number"||(v=v||[]).push(pe,""+K):pe!=="suppressContentEditableWarning"&&pe!=="suppressHydrationWarning"&&(o.hasOwnProperty(pe)?(K!=null&&pe==="onScroll"&&Gt("scroll",n),v||G===K||(v=[])):(v=v||[]).push(pe,K))}a&&(v=v||[]).push("style",a);var pe=v;(i.updateQueue=pe)&&(i.flags|=4)}},Jp=function(n,i,a,c){a!==c&&(i.flags|=4)};function ja(n,i){if(!$t)switch(n.tailMode){case"hidden":i=n.tail;for(var a=null;i!==null;)i.alternate!==null&&(a=i),i=i.sibling;a===null?n.tail=null:a.sibling=null;break;case"collapsed":a=n.tail;for(var c=null;a!==null;)a.alternate!==null&&(c=a),a=a.sibling;c===null?i||n.tail===null?n.tail=null:n.tail.sibling=null:c.sibling=null}}function Rn(n){var i=n.alternate!==null&&n.alternate.child===n.child,a=0,c=0;if(i)for(var h=n.child;h!==null;)a|=h.lanes|h.childLanes,c|=h.subtreeFlags&14680064,c|=h.flags&14680064,h.return=n,h=h.sibling;else for(h=n.child;h!==null;)a|=h.lanes|h.childLanes,c|=h.subtreeFlags,c|=h.flags,h.return=n,h=h.sibling;return n.subtreeFlags|=c,n.childLanes=a,i}function D0(n,i,a){var c=i.pendingProps;switch(tu(i),i.tag){case 2:case 16:case 15:case 0:case 11:case 7:case 8:case 12:case 9:case 14:return Rn(i),null;case 1:return kn(i.type)&&zo(),Rn(i),null;case 3:return c=i.stateNode,Us(),Vt(On),Vt(bn),pu(),c.pendingContext&&(c.context=c.pendingContext,c.pendingContext=null),(n===null||n.child===null)&&(jo(i)?i.flags|=4:n===null||n.memoizedState.isDehydrated&&(i.flags&256)===0||(i.flags|=1024,ui!==null&&(Wu(ui),ui=null))),Du(n,i),Rn(i),null;case 5:fu(i);var h=Yr(za.current);if(a=i.type,n!==null&&i.stateNode!=null)Zp(n,i,a,c,h),n.ref!==i.ref&&(i.flags|=512,i.flags|=2097152);else{if(!c){if(i.stateNode===null)throw Error(t(166));return Rn(i),null}if(n=Yr(Pi.current),jo(i)){c=i.stateNode,a=i.type;var v=i.memoizedProps;switch(c[Ni]=i,c[Ua]=v,n=(i.mode&1)!==0,a){case"dialog":Gt("cancel",c),Gt("close",c);break;case"iframe":case"object":case"embed":Gt("load",c);break;case"video":case"audio":for(h=0;h<La.length;h++)Gt(La[h],c);break;case"source":Gt("error",c);break;case"img":case"image":case"link":Gt("error",c),Gt("load",c);break;case"details":Gt("toggle",c);break;case"input":Bt(c,v),Gt("invalid",c);break;case"select":c._wrapperState={wasMultiple:!!v.multiple},Gt("invalid",c);break;case"textarea":Sn(c,v),Gt("invalid",c)}ge(a,v),h=null;for(var T in v)if(v.hasOwnProperty(T)){var G=v[T];T==="children"?typeof G=="string"?c.textContent!==G&&(v.suppressHydrationWarning!==!0&&Oo(c.textContent,G,n),h=["children",G]):typeof G=="number"&&c.textContent!==""+G&&(v.suppressHydrationWarning!==!0&&Oo(c.textContent,G,n),h=["children",""+G]):o.hasOwnProperty(T)&&G!=null&&T==="onScroll"&&Gt("scroll",c)}switch(a){case"input":et(c),Pt(c,v,!0);break;case"textarea":et(c),yn(c);break;case"select":case"option":break;default:typeof v.onClick=="function"&&(c.onclick=ko)}c=h,i.updateQueue=c,c!==null&&(i.flags|=4)}else{T=h.nodeType===9?h:h.ownerDocument,n==="http://www.w3.org/1999/xhtml"&&(n=Dt(a)),n==="http://www.w3.org/1999/xhtml"?a==="script"?(n=T.createElement("div"),n.innerHTML="<script><\/script>",n=n.removeChild(n.firstChild)):typeof c.is=="string"?n=T.createElement(a,{is:c.is}):(n=T.createElement(a),a==="select"&&(T=n,c.multiple?T.multiple=!0:c.size&&(T.size=c.size))):n=T.createElementNS(n,a),n[Ni]=i,n[Ua]=c,Kp(n,i,!1,!1),i.stateNode=n;e:{switch(T=Ce(a,c),a){case"dialog":Gt("cancel",n),Gt("close",n),h=c;break;case"iframe":case"object":case"embed":Gt("load",n),h=c;break;case"video":case"audio":for(h=0;h<La.length;h++)Gt(La[h],n);h=c;break;case"source":Gt("error",n),h=c;break;case"img":case"image":case"link":Gt("error",n),Gt("load",n),h=c;break;case"details":Gt("toggle",n),h=c;break;case"input":Bt(n,c),h=ht(n,c),Gt("invalid",n);break;case"option":h=c;break;case"select":n._wrapperState={wasMultiple:!!c.multiple},h=B({},c,{value:void 0}),Gt("invalid",n);break;case"textarea":Sn(n,c),h=gn(n,c),Gt("invalid",n);break;default:h=c}ge(a,h),G=h;for(v in G)if(G.hasOwnProperty(v)){var K=G[v];v==="style"?se(n,K):v==="dangerouslySetInnerHTML"?(K=K?K.__html:void 0,K!=null&&jt(n,K)):v==="children"?typeof K=="string"?(a!=="textarea"||K!=="")&&tt(n,K):typeof K=="number"&&tt(n,""+K):v!=="suppressContentEditableWarning"&&v!=="suppressHydrationWarning"&&v!=="autoFocus"&&(o.hasOwnProperty(v)?K!=null&&v==="onScroll"&&Gt("scroll",n):K!=null&&U(n,v,K,T))}switch(a){case"input":et(n),Pt(n,c,!1);break;case"textarea":et(n),yn(n);break;case"option":c.value!=null&&n.setAttribute("value",""+Se(c.value));break;case"select":n.multiple=!!c.multiple,v=c.value,v!=null?qt(n,!!c.multiple,v,!1):c.defaultValue!=null&&qt(n,!!c.multiple,c.defaultValue,!0);break;default:typeof h.onClick=="function"&&(n.onclick=ko)}switch(a){case"button":case"input":case"select":case"textarea":c=!!c.autoFocus;break e;case"img":c=!0;break e;default:c=!1}}c&&(i.flags|=4)}i.ref!==null&&(i.flags|=512,i.flags|=2097152)}return Rn(i),null;case 6:if(n&&i.stateNode!=null)Jp(n,i,n.memoizedProps,c);else{if(typeof c!="string"&&i.stateNode===null)throw Error(t(166));if(a=Yr(za.current),Yr(Pi.current),jo(i)){if(c=i.stateNode,a=i.memoizedProps,c[Ni]=i,(v=c.nodeValue!==a)&&(n=$n,n!==null))switch(n.tag){case 3:Oo(c.nodeValue,a,(n.mode&1)!==0);break;case 5:n.memoizedProps.suppressHydrationWarning!==!0&&Oo(c.nodeValue,a,(n.mode&1)!==0)}v&&(i.flags|=4)}else c=(a.nodeType===9?a:a.ownerDocument).createTextNode(c),c[Ni]=i,i.stateNode=c}return Rn(i),null;case 13:if(Vt(Yt),c=i.memoizedState,n===null||n.memoizedState!==null&&n.memoizedState.dehydrated!==null){if($t&&qn!==null&&(i.mode&1)!==0&&(i.flags&128)===0)tp(),Ps(),i.flags|=98560,v=!1;else if(v=jo(i),c!==null&&c.dehydrated!==null){if(n===null){if(!v)throw Error(t(318));if(v=i.memoizedState,v=v!==null?v.dehydrated:null,!v)throw Error(t(317));v[Ni]=i}else Ps(),(i.flags&128)===0&&(i.memoizedState=null),i.flags|=4;Rn(i),v=!1}else ui!==null&&(Wu(ui),ui=null),v=!0;if(!v)return i.flags&65536?i:null}return(i.flags&128)!==0?(i.lanes=a,i):(c=c!==null,c!==(n!==null&&n.memoizedState!==null)&&c&&(i.child.flags|=8192,(i.mode&1)!==0&&(n===null||(Yt.current&1)!==0?fn===0&&(fn=3):$u())),i.updateQueue!==null&&(i.flags|=4),Rn(i),null);case 4:return Us(),Du(n,i),n===null&&Da(i.stateNode.containerInfo),Rn(i),null;case 10:return ou(i.type._context),Rn(i),null;case 17:return kn(i.type)&&zo(),Rn(i),null;case 19:if(Vt(Yt),v=i.memoizedState,v===null)return Rn(i),null;if(c=(i.flags&128)!==0,T=v.rendering,T===null)if(c)ja(v,!1);else{if(fn!==0||n!==null&&(n.flags&128)!==0)for(n=i.child;n!==null;){if(T=Zo(n),T!==null){for(i.flags|=128,ja(v,!1),c=T.updateQueue,c!==null&&(i.updateQueue=c,i.flags|=4),i.subtreeFlags=0,c=a,a=i.child;a!==null;)v=a,n=c,v.flags&=14680066,T=v.alternate,T===null?(v.childLanes=0,v.lanes=n,v.child=null,v.subtreeFlags=0,v.memoizedProps=null,v.memoizedState=null,v.updateQueue=null,v.dependencies=null,v.stateNode=null):(v.childLanes=T.childLanes,v.lanes=T.lanes,v.child=T.child,v.subtreeFlags=0,v.deletions=null,v.memoizedProps=T.memoizedProps,v.memoizedState=T.memoizedState,v.updateQueue=T.updateQueue,v.type=T.type,n=T.dependencies,v.dependencies=n===null?null:{lanes:n.lanes,firstContext:n.firstContext}),a=a.sibling;return kt(Yt,Yt.current&1|2),i.child}n=n.sibling}v.tail!==null&&Xt()>Bs&&(i.flags|=128,c=!0,ja(v,!1),i.lanes=4194304)}else{if(!c)if(n=Zo(T),n!==null){if(i.flags|=128,c=!0,a=n.updateQueue,a!==null&&(i.updateQueue=a,i.flags|=4),ja(v,!0),v.tail===null&&v.tailMode==="hidden"&&!T.alternate&&!$t)return Rn(i),null}else 2*Xt()-v.renderingStartTime>Bs&&a!==1073741824&&(i.flags|=128,c=!0,ja(v,!1),i.lanes=4194304);v.isBackwards?(T.sibling=i.child,i.child=T):(a=v.last,a!==null?a.sibling=T:i.child=T,v.last=T)}return v.tail!==null?(i=v.tail,v.rendering=i,v.tail=i.sibling,v.renderingStartTime=Xt(),i.sibling=null,a=Yt.current,kt(Yt,c?a&1|2:a&1),i):(Rn(i),null);case 22:case 23:return Xu(),c=i.memoizedState!==null,n!==null&&n.memoizedState!==null!==c&&(i.flags|=8192),c&&(i.mode&1)!==0?(Yn&1073741824)!==0&&(Rn(i),i.subtreeFlags&6&&(i.flags|=8192)):Rn(i),null;case 24:return null;case 25:return null}throw Error(t(156,i.tag))}function I0(n,i){switch(tu(i),i.tag){case 1:return kn(i.type)&&zo(),n=i.flags,n&65536?(i.flags=n&-65537|128,i):null;case 3:return Us(),Vt(On),Vt(bn),pu(),n=i.flags,(n&65536)!==0&&(n&128)===0?(i.flags=n&-65537|128,i):null;case 5:return fu(i),null;case 13:if(Vt(Yt),n=i.memoizedState,n!==null&&n.dehydrated!==null){if(i.alternate===null)throw Error(t(340));Ps()}return n=i.flags,n&65536?(i.flags=n&-65537|128,i):null;case 19:return Vt(Yt),null;case 4:return Us(),null;case 10:return ou(i.type._context),null;case 22:case 23:return Xu(),null;case 24:return null;default:return null}}var al=!1,Cn=!1,U0=typeof WeakSet=="function"?WeakSet:Set,We=null;function Os(n,i){var a=n.ref;if(a!==null)if(typeof a=="function")try{a(null)}catch(c){en(n,i,c)}else a.current=null}function Iu(n,i,a){try{a()}catch(c){en(n,i,c)}}var Qp=!1;function F0(n,i){if(Xc=bo,n=Ph(),kc(n)){if("selectionStart"in n)var a={start:n.selectionStart,end:n.selectionEnd};else e:{a=(a=n.ownerDocument)&&a.defaultView||window;var c=a.getSelection&&a.getSelection();if(c&&c.rangeCount!==0){a=c.anchorNode;var h=c.anchorOffset,v=c.focusNode;c=c.focusOffset;try{a.nodeType,v.nodeType}catch{a=null;break e}var T=0,G=-1,K=-1,pe=0,be=0,Ae=n,we=null;t:for(;;){for(var Ge;Ae!==a||h!==0&&Ae.nodeType!==3||(G=T+h),Ae!==v||c!==0&&Ae.nodeType!==3||(K=T+c),Ae.nodeType===3&&(T+=Ae.nodeValue.length),(Ge=Ae.firstChild)!==null;)we=Ae,Ae=Ge;for(;;){if(Ae===n)break t;if(we===a&&++pe===h&&(G=T),we===v&&++be===c&&(K=T),(Ge=Ae.nextSibling)!==null)break;Ae=we,we=Ae.parentNode}Ae=Ge}a=G===-1||K===-1?null:{start:G,end:K}}else a=null}a=a||{start:0,end:0}}else a=null;for($c={focusedElem:n,selectionRange:a},bo=!1,We=i;We!==null;)if(i=We,n=i.child,(i.subtreeFlags&1028)!==0&&n!==null)n.return=i,We=n;else for(;We!==null;){i=We;try{var qe=i.alternate;if((i.flags&1024)!==0)switch(i.tag){case 0:case 11:case 15:break;case 1:if(qe!==null){var Ke=qe.memoizedProps,rn=qe.memoizedState,ce=i.stateNode,te=ce.getSnapshotBeforeUpdate(i.elementType===i.type?Ke:di(i.type,Ke),rn);ce.__reactInternalSnapshotBeforeUpdate=te}break;case 3:var fe=i.stateNode.containerInfo;fe.nodeType===1?fe.textContent="":fe.nodeType===9&&fe.documentElement&&fe.removeChild(fe.documentElement);break;case 5:case 6:case 4:case 17:break;default:throw Error(t(163))}}catch(Pe){en(i,i.return,Pe)}if(n=i.sibling,n!==null){n.return=i.return,We=n;break}We=i.return}return qe=Qp,Qp=!1,qe}function Xa(n,i,a){var c=i.updateQueue;if(c=c!==null?c.lastEffect:null,c!==null){var h=c=c.next;do{if((h.tag&n)===n){var v=h.destroy;h.destroy=void 0,v!==void 0&&Iu(i,a,v)}h=h.next}while(h!==c)}}function ol(n,i){if(i=i.updateQueue,i=i!==null?i.lastEffect:null,i!==null){var a=i=i.next;do{if((a.tag&n)===n){var c=a.create;a.destroy=c()}a=a.next}while(a!==i)}}function Uu(n){var i=n.ref;if(i!==null){var a=n.stateNode;switch(n.tag){case 5:n=a;break;default:n=a}typeof i=="function"?i(n):i.current=n}}function em(n){var i=n.alternate;i!==null&&(n.alternate=null,em(i)),n.child=null,n.deletions=null,n.sibling=null,n.tag===5&&(i=n.stateNode,i!==null&&(delete i[Ni],delete i[Ua],delete i[Zc],delete i[_0],delete i[x0])),n.stateNode=null,n.return=null,n.dependencies=null,n.memoizedProps=null,n.memoizedState=null,n.pendingProps=null,n.stateNode=null,n.updateQueue=null}function tm(n){return n.tag===5||n.tag===3||n.tag===4}function nm(n){e:for(;;){for(;n.sibling===null;){if(n.return===null||tm(n.return))return null;n=n.return}for(n.sibling.return=n.return,n=n.sibling;n.tag!==5&&n.tag!==6&&n.tag!==18;){if(n.flags&2||n.child===null||n.tag===4)continue e;n.child.return=n,n=n.child}if(!(n.flags&2))return n.stateNode}}function Fu(n,i,a){var c=n.tag;if(c===5||c===6)n=n.stateNode,i?a.nodeType===8?a.parentNode.insertBefore(n,i):a.insertBefore(n,i):(a.nodeType===8?(i=a.parentNode,i.insertBefore(n,a)):(i=a,i.appendChild(n)),a=a._reactRootContainer,a!=null||i.onclick!==null||(i.onclick=ko));else if(c!==4&&(n=n.child,n!==null))for(Fu(n,i,a),n=n.sibling;n!==null;)Fu(n,i,a),n=n.sibling}function Ou(n,i,a){var c=n.tag;if(c===5||c===6)n=n.stateNode,i?a.insertBefore(n,i):a.appendChild(n);else if(c!==4&&(n=n.child,n!==null))for(Ou(n,i,a),n=n.sibling;n!==null;)Ou(n,i,a),n=n.sibling}var Mn=null,fi=!1;function wr(n,i,a){for(a=a.child;a!==null;)im(n,i,a),a=a.sibling}function im(n,i,a){if(de&&typeof de.onCommitFiberUnmount=="function")try{de.onCommitFiberUnmount(Y,a)}catch{}switch(a.tag){case 5:Cn||Os(a,i);case 6:var c=Mn,h=fi;Mn=null,wr(n,i,a),Mn=c,fi=h,Mn!==null&&(fi?(n=Mn,a=a.stateNode,n.nodeType===8?n.parentNode.removeChild(a):n.removeChild(a)):Mn.removeChild(a.stateNode));break;case 18:Mn!==null&&(fi?(n=Mn,a=a.stateNode,n.nodeType===8?Kc(n.parentNode,a):n.nodeType===1&&Kc(n,a),wa(n)):Kc(Mn,a.stateNode));break;case 4:c=Mn,h=fi,Mn=a.stateNode.containerInfo,fi=!0,wr(n,i,a),Mn=c,fi=h;break;case 0:case 11:case 14:case 15:if(!Cn&&(c=a.updateQueue,c!==null&&(c=c.lastEffect,c!==null))){h=c=c.next;do{var v=h,T=v.destroy;v=v.tag,T!==void 0&&((v&2)!==0||(v&4)!==0)&&Iu(a,i,T),h=h.next}while(h!==c)}wr(n,i,a);break;case 1:if(!Cn&&(Os(a,i),c=a.stateNode,typeof c.componentWillUnmount=="function"))try{c.props=a.memoizedProps,c.state=a.memoizedState,c.componentWillUnmount()}catch(G){en(a,i,G)}wr(n,i,a);break;case 21:wr(n,i,a);break;case 22:a.mode&1?(Cn=(c=Cn)||a.memoizedState!==null,wr(n,i,a),Cn=c):wr(n,i,a);break;default:wr(n,i,a)}}function rm(n){var i=n.updateQueue;if(i!==null){n.updateQueue=null;var a=n.stateNode;a===null&&(a=n.stateNode=new U0),i.forEach(function(c){var h=j0.bind(null,n,c);a.has(c)||(a.add(c),c.then(h,h))})}}function hi(n,i){var a=i.deletions;if(a!==null)for(var c=0;c<a.length;c++){var h=a[c];try{var v=n,T=i,G=T;e:for(;G!==null;){switch(G.tag){case 5:Mn=G.stateNode,fi=!1;break e;case 3:Mn=G.stateNode.containerInfo,fi=!0;break e;case 4:Mn=G.stateNode.containerInfo,fi=!0;break e}G=G.return}if(Mn===null)throw Error(t(160));im(v,T,h),Mn=null,fi=!1;var K=h.alternate;K!==null&&(K.return=null),h.return=null}catch(pe){en(h,i,pe)}}if(i.subtreeFlags&12854)for(i=i.child;i!==null;)sm(i,n),i=i.sibling}function sm(n,i){var a=n.alternate,c=n.flags;switch(n.tag){case 0:case 11:case 14:case 15:if(hi(i,n),Di(n),c&4){try{Xa(3,n,n.return),ol(3,n)}catch(Ke){en(n,n.return,Ke)}try{Xa(5,n,n.return)}catch(Ke){en(n,n.return,Ke)}}break;case 1:hi(i,n),Di(n),c&512&&a!==null&&Os(a,a.return);break;case 5:if(hi(i,n),Di(n),c&512&&a!==null&&Os(a,a.return),n.flags&32){var h=n.stateNode;try{tt(h,"")}catch(Ke){en(n,n.return,Ke)}}if(c&4&&(h=n.stateNode,h!=null)){var v=n.memoizedProps,T=a!==null?a.memoizedProps:v,G=n.type,K=n.updateQueue;if(n.updateQueue=null,K!==null)try{G==="input"&&v.type==="radio"&&v.name!=null&&Lt(h,v),Ce(G,T);var pe=Ce(G,v);for(T=0;T<K.length;T+=2){var be=K[T],Ae=K[T+1];be==="style"?se(h,Ae):be==="dangerouslySetInnerHTML"?jt(h,Ae):be==="children"?tt(h,Ae):U(h,be,Ae,pe)}switch(G){case"input":nn(h,v);break;case"textarea":Q(h,v);break;case"select":var we=h._wrapperState.wasMultiple;h._wrapperState.wasMultiple=!!v.multiple;var Ge=v.value;Ge!=null?qt(h,!!v.multiple,Ge,!1):we!==!!v.multiple&&(v.defaultValue!=null?qt(h,!!v.multiple,v.defaultValue,!0):qt(h,!!v.multiple,v.multiple?[]:"",!1))}h[Ua]=v}catch(Ke){en(n,n.return,Ke)}}break;case 6:if(hi(i,n),Di(n),c&4){if(n.stateNode===null)throw Error(t(162));h=n.stateNode,v=n.memoizedProps;try{h.nodeValue=v}catch(Ke){en(n,n.return,Ke)}}break;case 3:if(hi(i,n),Di(n),c&4&&a!==null&&a.memoizedState.isDehydrated)try{wa(i.containerInfo)}catch(Ke){en(n,n.return,Ke)}break;case 4:hi(i,n),Di(n);break;case 13:hi(i,n),Di(n),h=n.child,h.flags&8192&&(v=h.memoizedState!==null,h.stateNode.isHidden=v,!v||h.alternate!==null&&h.alternate.memoizedState!==null||(zu=Xt())),c&4&&rm(n);break;case 22:if(be=a!==null&&a.memoizedState!==null,n.mode&1?(Cn=(pe=Cn)||be,hi(i,n),Cn=pe):hi(i,n),Di(n),c&8192){if(pe=n.memoizedState!==null,(n.stateNode.isHidden=pe)&&!be&&(n.mode&1)!==0)for(We=n,be=n.child;be!==null;){for(Ae=We=be;We!==null;){switch(we=We,Ge=we.child,we.tag){case 0:case 11:case 14:case 15:Xa(4,we,we.return);break;case 1:Os(we,we.return);var qe=we.stateNode;if(typeof qe.componentWillUnmount=="function"){c=we,a=we.return;try{i=c,qe.props=i.memoizedProps,qe.state=i.memoizedState,qe.componentWillUnmount()}catch(Ke){en(c,a,Ke)}}break;case 5:Os(we,we.return);break;case 22:if(we.memoizedState!==null){lm(Ae);continue}}Ge!==null?(Ge.return=we,We=Ge):lm(Ae)}be=be.sibling}e:for(be=null,Ae=n;;){if(Ae.tag===5){if(be===null){be=Ae;try{h=Ae.stateNode,pe?(v=h.style,typeof v.setProperty=="function"?v.setProperty("display","none","important"):v.display="none"):(G=Ae.stateNode,K=Ae.memoizedProps.style,T=K!=null&&K.hasOwnProperty("display")?K.display:null,G.style.display=b("display",T))}catch(Ke){en(n,n.return,Ke)}}}else if(Ae.tag===6){if(be===null)try{Ae.stateNode.nodeValue=pe?"":Ae.memoizedProps}catch(Ke){en(n,n.return,Ke)}}else if((Ae.tag!==22&&Ae.tag!==23||Ae.memoizedState===null||Ae===n)&&Ae.child!==null){Ae.child.return=Ae,Ae=Ae.child;continue}if(Ae===n)break e;for(;Ae.sibling===null;){if(Ae.return===null||Ae.return===n)break e;be===Ae&&(be=null),Ae=Ae.return}be===Ae&&(be=null),Ae.sibling.return=Ae.return,Ae=Ae.sibling}}break;case 19:hi(i,n),Di(n),c&4&&rm(n);break;case 21:break;default:hi(i,n),Di(n)}}function Di(n){var i=n.flags;if(i&2){try{e:{for(var a=n.return;a!==null;){if(tm(a)){var c=a;break e}a=a.return}throw Error(t(160))}switch(c.tag){case 5:var h=c.stateNode;c.flags&32&&(tt(h,""),c.flags&=-33);var v=nm(n);Ou(n,v,h);break;case 3:case 4:var T=c.stateNode.containerInfo,G=nm(n);Fu(n,G,T);break;default:throw Error(t(161))}}catch(K){en(n,n.return,K)}n.flags&=-3}i&4096&&(n.flags&=-4097)}function O0(n,i,a){We=n,am(n)}function am(n,i,a){for(var c=(n.mode&1)!==0;We!==null;){var h=We,v=h.child;if(h.tag===22&&c){var T=h.memoizedState!==null||al;if(!T){var G=h.alternate,K=G!==null&&G.memoizedState!==null||Cn;G=al;var pe=Cn;if(al=T,(Cn=K)&&!pe)for(We=h;We!==null;)T=We,K=T.child,T.tag===22&&T.memoizedState!==null?cm(h):K!==null?(K.return=T,We=K):cm(h);for(;v!==null;)We=v,am(v),v=v.sibling;We=h,al=G,Cn=pe}om(n)}else(h.subtreeFlags&8772)!==0&&v!==null?(v.return=h,We=v):om(n)}}function om(n){for(;We!==null;){var i=We;if((i.flags&8772)!==0){var a=i.alternate;try{if((i.flags&8772)!==0)switch(i.tag){case 0:case 11:case 15:Cn||ol(5,i);break;case 1:var c=i.stateNode;if(i.flags&4&&!Cn)if(a===null)c.componentDidMount();else{var h=i.elementType===i.type?a.memoizedProps:di(i.type,a.memoizedProps);c.componentDidUpdate(h,a.memoizedState,c.__reactInternalSnapshotBeforeUpdate)}var v=i.updateQueue;v!==null&&lp(i,v,c);break;case 3:var T=i.updateQueue;if(T!==null){if(a=null,i.child!==null)switch(i.child.tag){case 5:a=i.child.stateNode;break;case 1:a=i.child.stateNode}lp(i,T,a)}break;case 5:var G=i.stateNode;if(a===null&&i.flags&4){a=G;var K=i.memoizedProps;switch(i.type){case"button":case"input":case"select":case"textarea":K.autoFocus&&a.focus();break;case"img":K.src&&(a.src=K.src)}}break;case 6:break;case 4:break;case 12:break;case 13:if(i.memoizedState===null){var pe=i.alternate;if(pe!==null){var be=pe.memoizedState;if(be!==null){var Ae=be.dehydrated;Ae!==null&&wa(Ae)}}}break;case 19:case 17:case 21:case 22:case 23:case 25:break;default:throw Error(t(163))}Cn||i.flags&512&&Uu(i)}catch(we){en(i,i.return,we)}}if(i===n){We=null;break}if(a=i.sibling,a!==null){a.return=i.return,We=a;break}We=i.return}}function lm(n){for(;We!==null;){var i=We;if(i===n){We=null;break}var a=i.sibling;if(a!==null){a.return=i.return,We=a;break}We=i.return}}function cm(n){for(;We!==null;){var i=We;try{switch(i.tag){case 0:case 11:case 15:var a=i.return;try{ol(4,i)}catch(K){en(i,a,K)}break;case 1:var c=i.stateNode;if(typeof c.componentDidMount=="function"){var h=i.return;try{c.componentDidMount()}catch(K){en(i,h,K)}}var v=i.return;try{Uu(i)}catch(K){en(i,v,K)}break;case 5:var T=i.return;try{Uu(i)}catch(K){en(i,T,K)}}}catch(K){en(i,i.return,K)}if(i===n){We=null;break}var G=i.sibling;if(G!==null){G.return=i.return,We=G;break}We=i.return}}var k0=Math.ceil,ll=I.ReactCurrentDispatcher,ku=I.ReactCurrentOwner,ri=I.ReactCurrentBatchConfig,Tt=0,_n=null,sn=null,En=0,Yn=0,ks=xr(0),fn=0,$a=null,Zr=0,cl=0,Bu=0,qa=null,zn=null,zu=0,Bs=1/0,Ji=null,ul=!1,Hu=null,Tr=null,dl=!1,br=null,fl=0,Ya=0,Gu=null,hl=-1,pl=0;function In(){return(Tt&6)!==0?Xt():hl!==-1?hl:hl=Xt()}function Ar(n){return(n.mode&1)===0?1:(Tt&2)!==0&&En!==0?En&-En:y0.transition!==null?(pl===0&&(pl=It()),pl):(n=Ze,n!==0||(n=window.event,n=n===void 0?16:dh(n.type)),n)}function pi(n,i,a,c){if(50<Ya)throw Ya=0,Gu=null,Error(t(185));Jt(n,a,c),((Tt&2)===0||n!==_n)&&(n===_n&&((Tt&2)===0&&(cl|=a),fn===4&&Rr(n,En)),Hn(n,c),a===1&&Tt===0&&(i.mode&1)===0&&(Bs=Xt()+500,Go&&yr()))}function Hn(n,i){var a=n.callbackNode;mt(n,i);var c=pt(n,n===_n?En:0);if(c===0)a!==null&&xa(a),n.callbackNode=null,n.callbackPriority=0;else if(i=c&-c,n.callbackPriority!==i){if(a!=null&&xa(a),i===1)n.tag===0?S0(dm.bind(null,n)):Kh(dm.bind(null,n)),g0(function(){(Tt&6)===0&&yr()}),a=null;else{switch(Ri(c)){case 1:a=Sa;break;case 4:a=Eo;break;case 16:a=_s;break;case 536870912:a=R;break;default:a=_s}a=xm(a,um.bind(null,n))}n.callbackPriority=i,n.callbackNode=a}}function um(n,i){if(hl=-1,pl=0,(Tt&6)!==0)throw Error(t(327));var a=n.callbackNode;if(zs()&&n.callbackNode!==a)return null;var c=pt(n,n===_n?En:0);if(c===0)return null;if((c&30)!==0||(c&n.expiredLanes)!==0||i)i=ml(n,c);else{i=c;var h=Tt;Tt|=2;var v=hm();(_n!==n||En!==i)&&(Ji=null,Bs=Xt()+500,Qr(n,i));do try{H0();break}catch(G){fm(n,G)}while(!0);au(),ll.current=v,Tt=h,sn!==null?i=0:(_n=null,En=0,i=fn)}if(i!==0){if(i===2&&(h=Ot(n),h!==0&&(c=h,i=Vu(n,h))),i===1)throw a=$a,Qr(n,0),Rr(n,c),Hn(n,Xt()),a;if(i===6)Rr(n,c);else{if(h=n.current.alternate,(c&30)===0&&!B0(h)&&(i=ml(n,c),i===2&&(v=Ot(n),v!==0&&(c=v,i=Vu(n,v))),i===1))throw a=$a,Qr(n,0),Rr(n,c),Hn(n,Xt()),a;switch(n.finishedWork=h,n.finishedLanes=c,i){case 0:case 1:throw Error(t(345));case 2:es(n,zn,Ji);break;case 3:if(Rr(n,c),(c&130023424)===c&&(i=zu+500-Xt(),10<i)){if(pt(n,0)!==0)break;if(h=n.suspendedLanes,(h&c)!==c){In(),n.pingedLanes|=n.suspendedLanes&h;break}n.timeoutHandle=Yc(es.bind(null,n,zn,Ji),i);break}es(n,zn,Ji);break;case 4:if(Rr(n,c),(c&4194240)===c)break;for(i=n.eventTimes,h=-1;0<c;){var T=31-ie(c);v=1<<T,T=i[T],T>h&&(h=T),c&=~v}if(c=h,c=Xt()-c,c=(120>c?120:480>c?480:1080>c?1080:1920>c?1920:3e3>c?3e3:4320>c?4320:1960*k0(c/1960))-c,10<c){n.timeoutHandle=Yc(es.bind(null,n,zn,Ji),c);break}es(n,zn,Ji);break;case 5:es(n,zn,Ji);break;default:throw Error(t(329))}}}return Hn(n,Xt()),n.callbackNode===a?um.bind(null,n):null}function Vu(n,i){var a=qa;return n.current.memoizedState.isDehydrated&&(Qr(n,i).flags|=256),n=ml(n,i),n!==2&&(i=zn,zn=a,i!==null&&Wu(i)),n}function Wu(n){zn===null?zn=n:zn.push.apply(zn,n)}function B0(n){for(var i=n;;){if(i.flags&16384){var a=i.updateQueue;if(a!==null&&(a=a.stores,a!==null))for(var c=0;c<a.length;c++){var h=a[c],v=h.getSnapshot;h=h.value;try{if(!ci(v(),h))return!1}catch{return!1}}}if(a=i.child,i.subtreeFlags&16384&&a!==null)a.return=i,i=a;else{if(i===n)break;for(;i.sibling===null;){if(i.return===null||i.return===n)return!0;i=i.return}i.sibling.return=i.return,i=i.sibling}}return!0}function Rr(n,i){for(i&=~Bu,i&=~cl,n.suspendedLanes|=i,n.pingedLanes&=~i,n=n.expirationTimes;0<i;){var a=31-ie(i),c=1<<a;n[a]=-1,i&=~c}}function dm(n){if((Tt&6)!==0)throw Error(t(327));zs();var i=pt(n,0);if((i&1)===0)return Hn(n,Xt()),null;var a=ml(n,i);if(n.tag!==0&&a===2){var c=Ot(n);c!==0&&(i=c,a=Vu(n,c))}if(a===1)throw a=$a,Qr(n,0),Rr(n,i),Hn(n,Xt()),a;if(a===6)throw Error(t(345));return n.finishedWork=n.current.alternate,n.finishedLanes=i,es(n,zn,Ji),Hn(n,Xt()),null}function ju(n,i){var a=Tt;Tt|=1;try{return n(i)}finally{Tt=a,Tt===0&&(Bs=Xt()+500,Go&&yr())}}function Jr(n){br!==null&&br.tag===0&&(Tt&6)===0&&zs();var i=Tt;Tt|=1;var a=ri.transition,c=Ze;try{if(ri.transition=null,Ze=1,n)return n()}finally{Ze=c,ri.transition=a,Tt=i,(Tt&6)===0&&yr()}}function Xu(){Yn=ks.current,Vt(ks)}function Qr(n,i){n.finishedWork=null,n.finishedLanes=0;var a=n.timeoutHandle;if(a!==-1&&(n.timeoutHandle=-1,m0(a)),sn!==null)for(a=sn.return;a!==null;){var c=a;switch(tu(c),c.tag){case 1:c=c.type.childContextTypes,c!=null&&zo();break;case 3:Us(),Vt(On),Vt(bn),pu();break;case 5:fu(c);break;case 4:Us();break;case 13:Vt(Yt);break;case 19:Vt(Yt);break;case 10:ou(c.type._context);break;case 22:case 23:Xu()}a=a.return}if(_n=n,sn=n=Cr(n.current,null),En=Yn=i,fn=0,$a=null,Bu=cl=Zr=0,zn=qa=null,qr!==null){for(i=0;i<qr.length;i++)if(a=qr[i],c=a.interleaved,c!==null){a.interleaved=null;var h=c.next,v=a.pending;if(v!==null){var T=v.next;v.next=h,c.next=T}a.pending=c}qr=null}return n}function fm(n,i){do{var a=sn;try{if(au(),Jo.current=nl,Qo){for(var c=Kt.memoizedState;c!==null;){var h=c.queue;h!==null&&(h.pending=null),c=c.next}Qo=!1}if(Kr=0,vn=dn=Kt=null,Ha=!1,Ga=0,ku.current=null,a===null||a.return===null){fn=1,$a=i,sn=null;break}e:{var v=n,T=a.return,G=a,K=i;if(i=En,G.flags|=32768,K!==null&&typeof K=="object"&&typeof K.then=="function"){var pe=K,be=G,Ae=be.tag;if((be.mode&1)===0&&(Ae===0||Ae===11||Ae===15)){var we=be.alternate;we?(be.updateQueue=we.updateQueue,be.memoizedState=we.memoizedState,be.lanes=we.lanes):(be.updateQueue=null,be.memoizedState=null)}var Ge=Op(T);if(Ge!==null){Ge.flags&=-257,kp(Ge,T,G,v,i),Ge.mode&1&&Fp(v,pe,i),i=Ge,K=pe;var qe=i.updateQueue;if(qe===null){var Ke=new Set;Ke.add(K),i.updateQueue=Ke}else qe.add(K);break e}else{if((i&1)===0){Fp(v,pe,i),$u();break e}K=Error(t(426))}}else if($t&&G.mode&1){var rn=Op(T);if(rn!==null){(rn.flags&65536)===0&&(rn.flags|=256),kp(rn,T,G,v,i),ru(Fs(K,G));break e}}v=K=Fs(K,G),fn!==4&&(fn=2),qa===null?qa=[v]:qa.push(v),v=T;do{switch(v.tag){case 3:v.flags|=65536,i&=-i,v.lanes|=i;var ce=Ip(v,K,i);op(v,ce);break e;case 1:G=K;var te=v.type,fe=v.stateNode;if((v.flags&128)===0&&(typeof te.getDerivedStateFromError=="function"||fe!==null&&typeof fe.componentDidCatch=="function"&&(Tr===null||!Tr.has(fe)))){v.flags|=65536,i&=-i,v.lanes|=i;var Pe=Up(v,G,i);op(v,Pe);break e}}v=v.return}while(v!==null)}mm(a)}catch(Je){i=Je,sn===a&&a!==null&&(sn=a=a.return);continue}break}while(!0)}function hm(){var n=ll.current;return ll.current=nl,n===null?nl:n}function $u(){(fn===0||fn===3||fn===2)&&(fn=4),_n===null||(Zr&268435455)===0&&(cl&268435455)===0||Rr(_n,En)}function ml(n,i){var a=Tt;Tt|=2;var c=hm();(_n!==n||En!==i)&&(Ji=null,Qr(n,i));do try{z0();break}catch(h){fm(n,h)}while(!0);if(au(),Tt=a,ll.current=c,sn!==null)throw Error(t(261));return _n=null,En=0,fn}function z0(){for(;sn!==null;)pm(sn)}function H0(){for(;sn!==null&&!Vr();)pm(sn)}function pm(n){var i=_m(n.alternate,n,Yn);n.memoizedProps=n.pendingProps,i===null?mm(n):sn=i,ku.current=null}function mm(n){var i=n;do{var a=i.alternate;if(n=i.return,(i.flags&32768)===0){if(a=D0(a,i,Yn),a!==null){sn=a;return}}else{if(a=I0(a,i),a!==null){a.flags&=32767,sn=a;return}if(n!==null)n.flags|=32768,n.subtreeFlags=0,n.deletions=null;else{fn=6,sn=null;return}}if(i=i.sibling,i!==null){sn=i;return}sn=i=n}while(i!==null);fn===0&&(fn=5)}function es(n,i,a){var c=Ze,h=ri.transition;try{ri.transition=null,Ze=1,G0(n,i,a,c)}finally{ri.transition=h,Ze=c}return null}function G0(n,i,a,c){do zs();while(br!==null);if((Tt&6)!==0)throw Error(t(327));a=n.finishedWork;var h=n.finishedLanes;if(a===null)return null;if(n.finishedWork=null,n.finishedLanes=0,a===n.current)throw Error(t(177));n.callbackNode=null,n.callbackPriority=0;var v=a.lanes|a.childLanes;if($e(n,v),n===_n&&(sn=_n=null,En=0),(a.subtreeFlags&2064)===0&&(a.flags&2064)===0||dl||(dl=!0,xm(_s,function(){return zs(),null})),v=(a.flags&15990)!==0,(a.subtreeFlags&15990)!==0||v){v=ri.transition,ri.transition=null;var T=Ze;Ze=1;var G=Tt;Tt|=4,ku.current=null,F0(n,a),sm(a,n),l0($c),bo=!!Xc,$c=Xc=null,n.current=a,O0(a),bc(),Tt=G,Ze=T,ri.transition=v}else n.current=a;if(dl&&(dl=!1,br=n,fl=h),v=n.pendingLanes,v===0&&(Tr=null),le(a.stateNode),Hn(n,Xt()),i!==null)for(c=n.onRecoverableError,a=0;a<i.length;a++)h=i[a],c(h.value,{componentStack:h.stack,digest:h.digest});if(ul)throw ul=!1,n=Hu,Hu=null,n;return(fl&1)!==0&&n.tag!==0&&zs(),v=n.pendingLanes,(v&1)!==0?n===Gu?Ya++:(Ya=0,Gu=n):Ya=0,yr(),null}function zs(){if(br!==null){var n=Ri(fl),i=ri.transition,a=Ze;try{if(ri.transition=null,Ze=16>n?16:n,br===null)var c=!1;else{if(n=br,br=null,fl=0,(Tt&6)!==0)throw Error(t(331));var h=Tt;for(Tt|=4,We=n.current;We!==null;){var v=We,T=v.child;if((We.flags&16)!==0){var G=v.deletions;if(G!==null){for(var K=0;K<G.length;K++){var pe=G[K];for(We=pe;We!==null;){var be=We;switch(be.tag){case 0:case 11:case 15:Xa(8,be,v)}var Ae=be.child;if(Ae!==null)Ae.return=be,We=Ae;else for(;We!==null;){be=We;var we=be.sibling,Ge=be.return;if(em(be),be===pe){We=null;break}if(we!==null){we.return=Ge,We=we;break}We=Ge}}}var qe=v.alternate;if(qe!==null){var Ke=qe.child;if(Ke!==null){qe.child=null;do{var rn=Ke.sibling;Ke.sibling=null,Ke=rn}while(Ke!==null)}}We=v}}if((v.subtreeFlags&2064)!==0&&T!==null)T.return=v,We=T;else e:for(;We!==null;){if(v=We,(v.flags&2048)!==0)switch(v.tag){case 0:case 11:case 15:Xa(9,v,v.return)}var ce=v.sibling;if(ce!==null){ce.return=v.return,We=ce;break e}We=v.return}}var te=n.current;for(We=te;We!==null;){T=We;var fe=T.child;if((T.subtreeFlags&2064)!==0&&fe!==null)fe.return=T,We=fe;else e:for(T=te;We!==null;){if(G=We,(G.flags&2048)!==0)try{switch(G.tag){case 0:case 11:case 15:ol(9,G)}}catch(Je){en(G,G.return,Je)}if(G===T){We=null;break e}var Pe=G.sibling;if(Pe!==null){Pe.return=G.return,We=Pe;break e}We=G.return}}if(Tt=h,yr(),de&&typeof de.onPostCommitFiberRoot=="function")try{de.onPostCommitFiberRoot(Y,n)}catch{}c=!0}return c}finally{Ze=a,ri.transition=i}}return!1}function gm(n,i,a){i=Fs(a,i),i=Ip(n,i,1),n=Er(n,i,1),i=In(),n!==null&&(Jt(n,1,i),Hn(n,i))}function en(n,i,a){if(n.tag===3)gm(n,n,a);else for(;i!==null;){if(i.tag===3){gm(i,n,a);break}else if(i.tag===1){var c=i.stateNode;if(typeof i.type.getDerivedStateFromError=="function"||typeof c.componentDidCatch=="function"&&(Tr===null||!Tr.has(c))){n=Fs(a,n),n=Up(i,n,1),i=Er(i,n,1),n=In(),i!==null&&(Jt(i,1,n),Hn(i,n));break}}i=i.return}}function V0(n,i,a){var c=n.pingCache;c!==null&&c.delete(i),i=In(),n.pingedLanes|=n.suspendedLanes&a,_n===n&&(En&a)===a&&(fn===4||fn===3&&(En&130023424)===En&&500>Xt()-zu?Qr(n,0):Bu|=a),Hn(n,i)}function vm(n,i){i===0&&((n.mode&1)===0?i=1:(i=Qe,Qe<<=1,(Qe&130023424)===0&&(Qe=4194304)));var a=In();n=Yi(n,i),n!==null&&(Jt(n,i,a),Hn(n,a))}function W0(n){var i=n.memoizedState,a=0;i!==null&&(a=i.retryLane),vm(n,a)}function j0(n,i){var a=0;switch(n.tag){case 13:var c=n.stateNode,h=n.memoizedState;h!==null&&(a=h.retryLane);break;case 19:c=n.stateNode;break;default:throw Error(t(314))}c!==null&&c.delete(i),vm(n,a)}var _m;_m=function(n,i,a){if(n!==null)if(n.memoizedProps!==i.pendingProps||On.current)Bn=!0;else{if((n.lanes&a)===0&&(i.flags&128)===0)return Bn=!1,L0(n,i,a);Bn=(n.flags&131072)!==0}else Bn=!1,$t&&(i.flags&1048576)!==0&&Zh(i,Wo,i.index);switch(i.lanes=0,i.tag){case 2:var c=i.type;sl(n,i),n=i.pendingProps;var h=Rs(i,bn.current);Is(i,a),h=vu(null,i,c,n,h,a);var v=_u();return i.flags|=1,typeof h=="object"&&h!==null&&typeof h.render=="function"&&h.$$typeof===void 0?(i.tag=1,i.memoizedState=null,i.updateQueue=null,kn(c)?(v=!0,Ho(i)):v=!1,i.memoizedState=h.state!==null&&h.state!==void 0?h.state:null,uu(i),h.updater=il,i.stateNode=h,h._reactInternals=i,wu(i,c,n,a),i=Ru(null,i,c,!0,v,a)):(i.tag=0,$t&&v&&eu(i),Dn(null,i,h,a),i=i.child),i;case 16:c=i.elementType;e:{switch(sl(n,i),n=i.pendingProps,h=c._init,c=h(c._payload),i.type=c,h=i.tag=$0(c),n=di(c,n),h){case 0:i=Au(null,i,c,n,a);break e;case 1:i=Wp(null,i,c,n,a);break e;case 11:i=Bp(null,i,c,n,a);break e;case 14:i=zp(null,i,c,di(c.type,n),a);break e}throw Error(t(306,c,""))}return i;case 0:return c=i.type,h=i.pendingProps,h=i.elementType===c?h:di(c,h),Au(n,i,c,h,a);case 1:return c=i.type,h=i.pendingProps,h=i.elementType===c?h:di(c,h),Wp(n,i,c,h,a);case 3:e:{if(jp(i),n===null)throw Error(t(387));c=i.pendingProps,v=i.memoizedState,h=v.element,ap(n,i),Ko(i,c,null,a);var T=i.memoizedState;if(c=T.element,v.isDehydrated)if(v={element:c,isDehydrated:!1,cache:T.cache,pendingSuspenseBoundaries:T.pendingSuspenseBoundaries,transitions:T.transitions},i.updateQueue.baseState=v,i.memoizedState=v,i.flags&256){h=Fs(Error(t(423)),i),i=Xp(n,i,c,a,h);break e}else if(c!==h){h=Fs(Error(t(424)),i),i=Xp(n,i,c,a,h);break e}else for(qn=_r(i.stateNode.containerInfo.firstChild),$n=i,$t=!0,ui=null,a=rp(i,null,c,a),i.child=a;a;)a.flags=a.flags&-3|4096,a=a.sibling;else{if(Ps(),c===h){i=Zi(n,i,a);break e}Dn(n,i,c,a)}i=i.child}return i;case 5:return cp(i),n===null&&iu(i),c=i.type,h=i.pendingProps,v=n!==null?n.memoizedProps:null,T=h.children,qc(c,h)?T=null:v!==null&&qc(c,v)&&(i.flags|=32),Vp(n,i),Dn(n,i,T,a),i.child;case 6:return n===null&&iu(i),null;case 13:return $p(n,i,a);case 4:return du(i,i.stateNode.containerInfo),c=i.pendingProps,n===null?i.child=Ls(i,null,c,a):Dn(n,i,c,a),i.child;case 11:return c=i.type,h=i.pendingProps,h=i.elementType===c?h:di(c,h),Bp(n,i,c,h,a);case 7:return Dn(n,i,i.pendingProps,a),i.child;case 8:return Dn(n,i,i.pendingProps.children,a),i.child;case 12:return Dn(n,i,i.pendingProps.children,a),i.child;case 10:e:{if(c=i.type._context,h=i.pendingProps,v=i.memoizedProps,T=h.value,kt($o,c._currentValue),c._currentValue=T,v!==null)if(ci(v.value,T)){if(v.children===h.children&&!On.current){i=Zi(n,i,a);break e}}else for(v=i.child,v!==null&&(v.return=i);v!==null;){var G=v.dependencies;if(G!==null){T=v.child;for(var K=G.firstContext;K!==null;){if(K.context===c){if(v.tag===1){K=Ki(-1,a&-a),K.tag=2;var pe=v.updateQueue;if(pe!==null){pe=pe.shared;var be=pe.pending;be===null?K.next=K:(K.next=be.next,be.next=K),pe.pending=K}}v.lanes|=a,K=v.alternate,K!==null&&(K.lanes|=a),lu(v.return,a,i),G.lanes|=a;break}K=K.next}}else if(v.tag===10)T=v.type===i.type?null:v.child;else if(v.tag===18){if(T=v.return,T===null)throw Error(t(341));T.lanes|=a,G=T.alternate,G!==null&&(G.lanes|=a),lu(T,a,i),T=v.sibling}else T=v.child;if(T!==null)T.return=v;else for(T=v;T!==null;){if(T===i){T=null;break}if(v=T.sibling,v!==null){v.return=T.return,T=v;break}T=T.return}v=T}Dn(n,i,h.children,a),i=i.child}return i;case 9:return h=i.type,c=i.pendingProps.children,Is(i,a),h=ni(h),c=c(h),i.flags|=1,Dn(n,i,c,a),i.child;case 14:return c=i.type,h=di(c,i.pendingProps),h=di(c.type,h),zp(n,i,c,h,a);case 15:return Hp(n,i,i.type,i.pendingProps,a);case 17:return c=i.type,h=i.pendingProps,h=i.elementType===c?h:di(c,h),sl(n,i),i.tag=1,kn(c)?(n=!0,Ho(i)):n=!1,Is(i,a),Lp(i,c,h),wu(i,c,h,a),Ru(null,i,c,!0,n,a);case 19:return Yp(n,i,a);case 22:return Gp(n,i,a)}throw Error(t(156,i.tag))};function xm(n,i){return _a(n,i)}function X0(n,i,a,c){this.tag=n,this.key=a,this.sibling=this.child=this.return=this.stateNode=this.type=this.elementType=null,this.index=0,this.ref=null,this.pendingProps=i,this.dependencies=this.memoizedState=this.updateQueue=this.memoizedProps=null,this.mode=c,this.subtreeFlags=this.flags=0,this.deletions=null,this.childLanes=this.lanes=0,this.alternate=null}function si(n,i,a,c){return new X0(n,i,a,c)}function qu(n){return n=n.prototype,!(!n||!n.isReactComponent)}function $0(n){if(typeof n=="function")return qu(n)?1:0;if(n!=null){if(n=n.$$typeof,n===W)return 11;if(n===re)return 14}return 2}function Cr(n,i){var a=n.alternate;return a===null?(a=si(n.tag,i,n.key,n.mode),a.elementType=n.elementType,a.type=n.type,a.stateNode=n.stateNode,a.alternate=n,n.alternate=a):(a.pendingProps=i,a.type=n.type,a.flags=0,a.subtreeFlags=0,a.deletions=null),a.flags=n.flags&14680064,a.childLanes=n.childLanes,a.lanes=n.lanes,a.child=n.child,a.memoizedProps=n.memoizedProps,a.memoizedState=n.memoizedState,a.updateQueue=n.updateQueue,i=n.dependencies,a.dependencies=i===null?null:{lanes:i.lanes,firstContext:i.firstContext},a.sibling=n.sibling,a.index=n.index,a.ref=n.ref,a}function gl(n,i,a,c,h,v){var T=2;if(c=n,typeof n=="function")qu(n)&&(T=1);else if(typeof n=="string")T=5;else e:switch(n){case M:return ts(a.children,h,v,i);case C:T=8,h|=8;break;case X:return n=si(12,a,i,h|2),n.elementType=X,n.lanes=v,n;case V:return n=si(13,a,i,h),n.elementType=V,n.lanes=v,n;case Z:return n=si(19,a,i,h),n.elementType=Z,n.lanes=v,n;case ne:return vl(a,h,v,i);default:if(typeof n=="object"&&n!==null)switch(n.$$typeof){case O:T=10;break e;case L:T=9;break e;case W:T=11;break e;case re:T=14;break e;case ue:T=16,c=null;break e}throw Error(t(130,n==null?n:typeof n,""))}return i=si(T,a,i,h),i.elementType=n,i.type=c,i.lanes=v,i}function ts(n,i,a,c){return n=si(7,n,c,i),n.lanes=a,n}function vl(n,i,a,c){return n=si(22,n,c,i),n.elementType=ne,n.lanes=a,n.stateNode={isHidden:!1},n}function Yu(n,i,a){return n=si(6,n,null,i),n.lanes=a,n}function Ku(n,i,a){return i=si(4,n.children!==null?n.children:[],n.key,i),i.lanes=a,i.stateNode={containerInfo:n.containerInfo,pendingChildren:null,implementation:n.implementation},i}function q0(n,i,a,c,h){this.tag=i,this.containerInfo=n,this.finishedWork=this.pingCache=this.current=this.pendingChildren=null,this.timeoutHandle=-1,this.callbackNode=this.pendingContext=this.context=null,this.callbackPriority=0,this.eventTimes=Ct(0),this.expirationTimes=Ct(-1),this.entangledLanes=this.finishedLanes=this.mutableReadLanes=this.expiredLanes=this.pingedLanes=this.suspendedLanes=this.pendingLanes=0,this.entanglements=Ct(0),this.identifierPrefix=c,this.onRecoverableError=h,this.mutableSourceEagerHydrationData=null}function Zu(n,i,a,c,h,v,T,G,K){return n=new q0(n,i,a,G,K),i===1?(i=1,v===!0&&(i|=8)):i=0,v=si(3,null,null,i),n.current=v,v.stateNode=n,v.memoizedState={element:c,isDehydrated:a,cache:null,transitions:null,pendingSuspenseBoundaries:null},uu(v),n}function Y0(n,i,a){var c=3<arguments.length&&arguments[3]!==void 0?arguments[3]:null;return{$$typeof:N,key:c==null?null:""+c,children:n,containerInfo:i,implementation:a}}function Sm(n){if(!n)return Sr;n=n._reactInternals;e:{if(bi(n)!==n||n.tag!==1)throw Error(t(170));var i=n;do{switch(i.tag){case 3:i=i.stateNode.context;break e;case 1:if(kn(i.type)){i=i.stateNode.__reactInternalMemoizedMergedChildContext;break e}}i=i.return}while(i!==null);throw Error(t(171))}if(n.tag===1){var a=n.type;if(kn(a))return qh(n,a,i)}return i}function ym(n,i,a,c,h,v,T,G,K){return n=Zu(a,c,!0,n,h,v,T,G,K),n.context=Sm(null),a=n.current,c=In(),h=Ar(a),v=Ki(c,h),v.callback=i??null,Er(a,v,h),n.current.lanes=h,Jt(n,h,c),Hn(n,c),n}function _l(n,i,a,c){var h=i.current,v=In(),T=Ar(h);return a=Sm(a),i.context===null?i.context=a:i.pendingContext=a,i=Ki(v,T),i.payload={element:n},c=c===void 0?null:c,c!==null&&(i.callback=c),n=Er(h,i,T),n!==null&&(pi(n,h,T,v),Yo(n,h,T)),T}function xl(n){if(n=n.current,!n.child)return null;switch(n.child.tag){case 5:return n.child.stateNode;default:return n.child.stateNode}}function Mm(n,i){if(n=n.memoizedState,n!==null&&n.dehydrated!==null){var a=n.retryLane;n.retryLane=a!==0&&a<i?a:i}}function Ju(n,i){Mm(n,i),(n=n.alternate)&&Mm(n,i)}function K0(){return null}var Em=typeof reportError=="function"?reportError:function(n){console.error(n)};function Qu(n){this._internalRoot=n}Sl.prototype.render=Qu.prototype.render=function(n){var i=this._internalRoot;if(i===null)throw Error(t(409));_l(n,i,null,null)},Sl.prototype.unmount=Qu.prototype.unmount=function(){var n=this._internalRoot;if(n!==null){this._internalRoot=null;var i=n.containerInfo;Jr(function(){_l(null,n,null,null)}),i[ji]=null}};function Sl(n){this._internalRoot=n}Sl.prototype.unstable_scheduleHydration=function(n){if(n){var i=Ci();n={blockedOn:null,target:n,priority:i};for(var a=0;a<mr.length&&i!==0&&i<mr[a].priority;a++);mr.splice(a,0,n),a===0&&ch(n)}};function ed(n){return!(!n||n.nodeType!==1&&n.nodeType!==9&&n.nodeType!==11)}function yl(n){return!(!n||n.nodeType!==1&&n.nodeType!==9&&n.nodeType!==11&&(n.nodeType!==8||n.nodeValue!==" react-mount-point-unstable "))}function wm(){}function Z0(n,i,a,c,h){if(h){if(typeof c=="function"){var v=c;c=function(){var pe=xl(T);v.call(pe)}}var T=ym(i,c,n,0,null,!1,!1,"",wm);return n._reactRootContainer=T,n[ji]=T.current,Da(n.nodeType===8?n.parentNode:n),Jr(),T}for(;h=n.lastChild;)n.removeChild(h);if(typeof c=="function"){var G=c;c=function(){var pe=xl(K);G.call(pe)}}var K=Zu(n,0,!1,null,null,!1,!1,"",wm);return n._reactRootContainer=K,n[ji]=K.current,Da(n.nodeType===8?n.parentNode:n),Jr(function(){_l(i,K,a,c)}),K}function Ml(n,i,a,c,h){var v=a._reactRootContainer;if(v){var T=v;if(typeof h=="function"){var G=h;h=function(){var K=xl(T);G.call(K)}}_l(i,T,n,h)}else T=Z0(a,i,n,h,c);return xl(T)}cn=function(n){switch(n.tag){case 3:var i=n.stateNode;if(i.current.memoizedState.isDehydrated){var a=nt(i.pendingLanes);a!==0&&(ln(i,a|1),Hn(i,Xt()),(Tt&6)===0&&(Bs=Xt()+500,yr()))}break;case 13:Jr(function(){var c=Yi(n,1);if(c!==null){var h=In();pi(c,n,1,h)}}),Ju(n,1)}},hr=function(n){if(n.tag===13){var i=Yi(n,134217728);if(i!==null){var a=In();pi(i,n,134217728,a)}Ju(n,134217728)}},li=function(n){if(n.tag===13){var i=Ar(n),a=Yi(n,i);if(a!==null){var c=In();pi(a,n,i,c)}Ju(n,i)}},Ci=function(){return Ze},St=function(n,i){var a=Ze;try{return Ze=n,i()}finally{Ze=a}},q=function(n,i,a){switch(i){case"input":if(nn(n,a),i=a.name,a.type==="radio"&&i!=null){for(a=n;a.parentNode;)a=a.parentNode;for(a=a.querySelectorAll("input[name="+JSON.stringify(""+i)+'][type="radio"]'),i=0;i<a.length;i++){var c=a[i];if(c!==n&&c.form===n.form){var h=Bo(c);if(!h)throw Error(t(90));Ve(c),nn(c,h)}}}break;case"textarea":Q(n,a);break;case"select":i=a.value,i!=null&&qt(n,!!a.multiple,i,!1)}},Re=ju,Fe=Jr;var J0={usingClientEntryPoint:!1,Events:[Fa,bs,Bo,ae,ve,ju]},Ka={findFiberByHostInstance:Wr,bundleType:0,version:"18.3.1",rendererPackageName:"react-dom"},Q0={bundleType:Ka.bundleType,version:Ka.version,rendererPackageName:Ka.rendererPackageName,rendererConfig:Ka.rendererConfig,overrideHookState:null,overrideHookStateDeletePath:null,overrideHookStateRenamePath:null,overrideProps:null,overridePropsDeletePath:null,overridePropsRenamePath:null,setErrorHandler:null,setSuspenseHandler:null,scheduleUpdate:null,currentDispatcherRef:I.ReactCurrentDispatcher,findHostInstanceByFiber:function(n){return n=va(n),n===null?null:n.stateNode},findFiberByHostInstance:Ka.findFiberByHostInstance||K0,findHostInstancesForRefresh:null,scheduleRefresh:null,scheduleRoot:null,setRefreshHandler:null,getCurrentFiber:null,reconcilerVersion:"18.3.1-next-f1338f8080-20240426"};if(typeof __REACT_DEVTOOLS_GLOBAL_HOOK__<"u"){var El=__REACT_DEVTOOLS_GLOBAL_HOOK__;if(!El.isDisabled&&El.supportsFiber)try{Y=El.inject(Q0),de=El}catch{}}return Gn.__SECRET_INTERNALS_DO_NOT_USE_OR_YOU_WILL_BE_FIRED=J0,Gn.createPortal=function(n,i){var a=2<arguments.length&&arguments[2]!==void 0?arguments[2]:null;if(!ed(i))throw Error(t(200));return Y0(n,i,null,a)},Gn.createRoot=function(n,i){if(!ed(n))throw Error(t(299));var a=!1,c="",h=Em;return i!=null&&(i.unstable_strictMode===!0&&(a=!0),i.identifierPrefix!==void 0&&(c=i.identifierPrefix),i.onRecoverableError!==void 0&&(h=i.onRecoverableError)),i=Zu(n,1,!1,null,null,a,!1,c,h),n[ji]=i.current,Da(n.nodeType===8?n.parentNode:n),new Qu(i)},Gn.findDOMNode=function(n){if(n==null)return null;if(n.nodeType===1)return n;var i=n._reactInternals;if(i===void 0)throw typeof n.render=="function"?Error(t(188)):(n=Object.keys(n).join(","),Error(t(268,n)));return n=va(i),n=n===null?null:n.stateNode,n},Gn.flushSync=function(n){return Jr(n)},Gn.hydrate=function(n,i,a){if(!yl(i))throw Error(t(200));return Ml(null,n,i,!0,a)},Gn.hydrateRoot=function(n,i,a){if(!ed(n))throw Error(t(405));var c=a!=null&&a.hydratedSources||null,h=!1,v="",T=Em;if(a!=null&&(a.unstable_strictMode===!0&&(h=!0),a.identifierPrefix!==void 0&&(v=a.identifierPrefix),a.onRecoverableError!==void 0&&(T=a.onRecoverableError)),i=ym(i,null,n,1,a??null,h,!1,v,T),n[ji]=i.current,Da(n),c)for(n=0;n<c.length;n++)a=c[n],h=a._getVersion,h=h(a._source),i.mutableSourceEagerHydrationData==null?i.mutableSourceEagerHydrationData=[a,h]:i.mutableSourceEagerHydrationData.push(a,h);return new Sl(i)},Gn.render=function(n,i,a){if(!yl(i))throw Error(t(200));return Ml(null,n,i,!1,a)},Gn.unmountComponentAtNode=function(n){if(!yl(n))throw Error(t(40));return n._reactRootContainer?(Jr(function(){Ml(null,null,n,!1,function(){n._reactRootContainer=null,n[ji]=null})}),!0):!1},Gn.unstable_batchedUpdates=ju,Gn.unstable_renderSubtreeIntoContainer=function(n,i,a,c){if(!yl(a))throw Error(t(200));if(n==null||n._reactInternals===void 0)throw Error(t(38));return Ml(n,i,a,!1,c)},Gn.version="18.3.1-next-f1338f8080-20240426",Gn}var Lm;function dx(){if(Lm)return id.exports;Lm=1;function r(){if(!(typeof __REACT_DEVTOOLS_GLOBAL_HOOK__>"u"||typeof __REACT_DEVTOOLS_GLOBAL_HOOK__.checkDCE!="function"))try{__REACT_DEVTOOLS_GLOBAL_HOOK__.checkDCE(r)}catch(e){console.error(e)}}return r(),id.exports=ux(),id.exports}var Dm;function fx(){if(Dm)return wl;Dm=1;var r=dx();return wl.createRoot=r.createRoot,wl.hydrateRoot=r.hydrateRoot,wl}var hx=fx();const xc="/api/3dprint";class px extends Error{constructor(t,s,o){super(t);Za(this,"status");Za(this,"code");Za(this,"date");Za(this,"reservations");this.status=s,this.code=o==null?void 0:o.code,this.date=o==null?void 0:o.date,this.reservations=o==null?void 0:o.reservations}}async function bt(r,e){const t=await fetch(`${xc}/${r}`,{credentials:"include",...e,headers:{"Content-Type":"application/json",...e==null?void 0:e.headers}}),s=await t.json().catch(()=>({}));if(!t.ok)throw new px(s.error||`HTTP ${t.status}`,t.status,s);return s}async function mx(){const r=await fetch("/api/apps/3dprint-management/access",{credentials:"include"});return r.status===401?"login":r.status===403?"denied":r.ok?"ok":"denied"}function ov(r){return{id:r.id,date:r.date,machine:r.machine,kind:r.kind,start:r.start,end:r.end,title:r.title,file:r.file,fileSize:r.file_size,note:r.note,who:r.who,status:r.status,createdAt:r.created_at,adminNote:r.status_comment??void 0,printer_id:r.printer_id}}async function gx(r,e){return{applications:(await bt(`admin/calendar/cancelled-applications?from=${r}&to=${e}`)).applications.map(s=>ov(s))}}async function vx(r){return bt(`admin/reservations/${r}/restore`,{method:"POST",body:"{}"})}async function _x(r,e){const t=await bt(`calendar/applications?from=${r}&to=${e}`);return{applications:t.applications.map(s=>ov(s)),staff_dates:t.staff_dates??{}}}async function xx(){return(await bt("admin/members")).members.map(e=>({id:e.id,name:e.name,homeroom:e.homeroom,student_number:e.student_number,color_index:e.color_index,discord_user_id:e.discord_user_id,user_id:e.user_id??null}))}async function Im(){return bt("admin/session")}async function Sx(){return(await bt("admin/management-users")).users}async function Um(r,e){return bt(`admin/members/${r}`,{method:"PATCH",body:JSON.stringify({user_id:e})})}async function yx(r){return bt("admin/members",{method:"POST",body:JSON.stringify(r)})}async function Mx(r){return bt(`admin/members/${r}`,{method:"DELETE"})}function Tl(r){return`${r.member_id}\0${r.date}`}function bl(r){return`${r.printer_id}\0${r.date}`}function Fm(r){const e=new Map;for(const t of r){const s=e.get(t.member_id)??[];s.push(t.date),e.set(t.member_id,s)}return e}function Om(r){const e=new Map;for(const t of r){const s=e.get(t.printer_id)??[];s.push(t.date),e.set(t.printer_id,s)}return e}function lv(r,e){const t=new Set(r.map(Tl)),s=new Set(e.map(Tl)),o=e.filter(u=>!t.has(Tl(u))),l=r.filter(u=>!s.has(Tl(u)));return{added:o,removed:l}}function cv(r,e){const t=new Set(r.map(bl)),s=new Set(e.map(bl)),o=e.filter(u=>!t.has(bl(u))),l=r.filter(u=>!s.has(bl(u)));return{added:o,removed:l}}function Ex(r,e,t,s){const o=lv(r,e),l=cv(t,s);return o.added.length+o.removed.length+l.added.length+l.removed.length>0}async function wx(r,e,t,s){const o=lv(r,e),l=cv(t,s);for(const[u,f]of Fm(o.removed))await Bm(u,f,!1);for(const[u,f]of Om(l.removed))await Hm(u,f,!1);for(const[u,f]of Fm(o.added))await Bm(u,f,!0);for(const[u,f]of Om(l.added))await Hm(u,f,!0)}async function km(r,e){return bt(`admin/shifts?year=${r}&month=${e}`)}async function Bm(r,e,t){return bt("admin/shifts/availability",{method:"PUT",body:JSON.stringify({member_id:r,dates:e,available:t})})}async function Tx(r,e){return bt(`admin/reservations/${r}/accept`,{method:"POST",body:JSON.stringify({print_staff_member_id:e})})}async function Ud(r,e){return bt(`admin/reservations/${r}`,{method:"PATCH",body:JSON.stringify(e)})}async function bx(){return bt("admin/calendar/status")}function Ax(r){return`${xc}/admin/stl/${r}`}async function Rx(){return(await bt("admin/reservations")).reservations}async function Cx(){return bt("admin/printers")}async function If(r,e,t="POST"){const s=await fetch(`${xc}/${r}`,{method:t,credentials:"include",body:e}),o=await s.json().catch(()=>({}));if(!s.ok)throw new Error(o.error||`HTTP ${s.status}`);return o}async function Nx(r,e){var s;const t=new FormData;return t.append("name",r),e!=null&&e.machine_lane&&t.append("machine_lane",e.machine_lane),(s=e==null?void 0:e.description)!=null&&s.trim()&&t.append("description",e.description.trim()),e!=null&&e.image&&t.append("image",e.image),If("admin/printers",t)}async function zm(r,e){return bt(`admin/printers/${r}`,{method:"PATCH",body:JSON.stringify(e)})}async function Px(r,e){const t=new FormData;return t.append("image",e),If(`admin/printers/${r}/image`,t,"PUT")}async function Lx(r){return bt(`admin/printers/${r}`,{method:"DELETE"})}async function Hm(r,e,t){return bt("admin/shifts/printer-availability",{method:"PUT",body:JSON.stringify({printer_id:r,dates:e,available:t})})}async function Dx(r,e,t=!1,s){return bt(`admin/reservations/${r}/reschedule`,{method:"PATCH",body:JSON.stringify({desired_date:e,force:t,...s!=null&&s.trim()?{notify_reason:s.trim()}:{}})})}async function Ix(r,e){return bt(`admin/applications/${r}/split-slots`,{method:"POST",body:JSON.stringify(e)})}async function Ux(){return bt("admin/integrations/status")}async function Fx(){return bt("admin/integrations/discord/test",{method:"POST",body:"{}"})}async function Ox(r){const e=r.map(t=>t.trim()).filter(Boolean);if(!e.length)throw new Error("メンションする担当者を1人以上選んでください");return bt("admin/integrations/discord/test-mention",{method:"POST",body:JSON.stringify({member_ids:e})})}async function kx(r){const e=r.trim();if(!e)throw new Error("送信先メールアドレスを入力してください");return bt("admin/settings/test-email",{method:"POST",body:JSON.stringify({to:e})})}async function Bx(r){return bt("admin/log",{method:"POST",body:JSON.stringify(r)})}async function zx(r=100){return bt(`admin/log?limit=${r}`)}async function Hx(r){return bt(`admin/settings/storage-list?path=${encodeURIComponent(r)}`)}async function Gm(r,e){return bt(`admin/members/${r}`,{method:"PATCH",body:JSON.stringify({color_index:e})})}async function Gx(r,e){return bt(`admin/members/${r}`,{method:"PATCH",body:JSON.stringify({discord_user_id:e})})}async function Vx(){return bt("admin/settings/print-video")}async function Wx(r){return bt("admin/settings/print-video",{method:"PATCH",body:JSON.stringify({storage_path:r})})}async function jx(r,e){const t=new FormData;return t.append("video",e),If(`admin/reservations/${r}/print-video`,t)}async function Xx(r){return bt(`admin/reservations/${r}/print-video`,{method:"DELETE"})}function $x(r){return`${xc}/admin/reservations/${r}/print-video/download`}function uv({testId:r,variant:e="page"}){const t=e==="inline"?"print3d-loading print3d-loading--inline":"print3d-loading";return d.jsx("div",{className:t,"data-testid":r,role:"status","aria-live":"polite","aria-label":"読み込み中",children:d.jsx("div",{className:"print3d-loading-spinner","aria-hidden":!0})})}const dv=[{id:"ke",name:"Ender-3 V3 KE",maker:"Creality",short:"KE"},{id:"cc",name:"Centauri Carbon",maker:"ELEGOO",short:"CC"}],co=dv.map(r=>r.id),zi={};dv.forEach(r=>{zi[r.id]=r});const Hr=["日","月","火","水","木","金","土"],Uf=360,ia=30,Vm=28,fv=990,qx=1200,Wm=(fv-Uf)/ia,Yx=7,ra={pending:"申請中",approved:"承認済",done:"完了",cancelled:"取り消し"},yi={request:"依頼",reserve:"予約"},jm=[{id:"machine",label:"機材の不調",body:"プリンターの不調により、この時間帯の印刷を中止しました。"},{id:"maintenance",label:"メンテナンス",body:"メンテナンスのため、この時間帯の受付を停止しました。"},{id:"duplicate",label:"重複申請",body:"同じ時間帯に別の申請が確定しているため、こちらを取り消しました。"},{id:"no_show",label:"連絡なしの未実施",body:"開始時刻を過ぎても実施が確認できなかったため取り消しました。"}],Xm=[{id:"stl",label:"STLの不備",body:"STLの形状に不備があり印刷できません。メッシュの穴・法線を確認して再提出してください。"},{id:"size",label:"サイズ超過",body:"造形サイズが機種のビルドボリュームを超えています。縮小または分割して再提出してください。"},{id:"deadline",label:"締切超過",body:"印刷依頼の受付は前日までです。当日の依頼は受け付けられません。"},{id:"time",label:"時間不足",body:"この時間帯はすでに埋まっており、印刷時間を確保できません。別の日時に再申請してください。"}],Kx=["16:20までに物理実験室へ来てください。","フィラメントは白PLAを使用します。","サポート材を付けています。剥がす作業もお願いします。"],jn=r=>String(r).padStart(2,"0"),sa=r=>r.getFullYear()+"-"+jn(r.getMonth()+1)+"-"+jn(r.getDate()),Ei=r=>{const e=r.split("-").map(Number);return new Date(e[0],e[1]-1,e[2])},Fd=r=>{const e=new Date(r);return e.setHours(0,0,0,0),e},Ti=sa(Fd(new Date)),Zx=()=>Ei(Ti),Od=r=>{const e=Ei(r);return e.getMonth()+1+"/"+e.getDate()},Ff=r=>{const e=Ei(r);return e.getMonth()+1+"/"+e.getDate()+"（"+Hr[e.getDay()]+"）"},uo=r=>Uf+r*ia,hn=r=>jn(Math.floor(r/60))+":"+jn(r%60),Sc=r=>{const e=Math.floor(r/60),t=r%60;return e&&t?e+"時間"+t+"分":e?e+"時間":t+"分"},$m=r=>Math.round((r-Uf)/ia),Ln=r=>r.kind==="request"?{start:fv,end:qx,s:Wm,e:Wm+Yx}:{start:r.start,end:r.end,s:$m(r.start),e:$m(r.end)},qm=(()=>{const r=[];for(let e=1;e<=3;e++)for(let t=1;t<=9;t++)r.push(String(e)+"0"+t);return r})(),ur=r=>r?String(r).slice(0,1)+"年"+String(r).slice(1)+"HR":"—",ls=["#f38020","#3b74e0","#1f9d55","#9a4a07","#7c5cbf","#b4776b","#2f8f8f"],hv=[{id:"m1",name:"金田",hr:"203",num:12,discord:"",color:"#f38020"},{id:"m2",name:"田村",hr:"201",num:3,discord:"",color:"#3b74e0"},{id:"m3",name:"藤原",hr:"104",num:21,discord:"",color:"#1f9d55"}];let yc=hv.slice();const Jx=r=>{yc=(r&&r.length?r:hv).slice()},Qx=()=>yc,cs=r=>yc.find(e=>e.id===r)||null,Of=r=>{const e=cs(r);return e?e.name:null},eS=r=>{const e=cs(r);return e?e.color:"var(--color-text-faint)"},pv=r=>{const e=cs(r);return e?`${e.name}（${ur(e.hr)}・${e.num}番）`:"—"};let mv={};const Al=r=>{mv=r||{}},ea=(r,e)=>(mv[r]||[]).indexOf(e)>=0,go=r=>yc.filter(e=>ea(e.id,r)).map(e=>e.id),gv=r=>go(r).map(e=>Of(e)),tS=r=>r.filter(e=>e.status==="pending").sort((e,t)=>(e.date+jn(Math.floor(Ln(e).start/60))).localeCompare(t.date+jn(Math.floor(Ln(t).start/60)))),nS=r=>r.kind==="request"&&r.date<=Ti,iS=r=>r==="pending"||r==="approved";function rS(r,e){const t=r.filter(o=>o.date===e),s={};return co.forEach(o=>{const l=new Array(Vm).fill(null);t.filter(u=>u.machine===o&&iS(u.status)).forEach(u=>{const f=Ln(u);for(let p=Math.max(0,f.s);p<Math.min(Vm,f.e);p++)l[p]=u}),s[o]=l}),{list:t,machines:s}}function vv(r,e){const t=r.filter(o=>o.date===e),s=t.filter(o=>o.status!=="cancelled");return{all:t,live:s,requests:s.filter(o=>o.kind==="request"),reserves:s.filter(o=>o.kind==="reserve"),pending:s.filter(o=>o.status==="pending").length,cancelled:t.filter(o=>o.status==="cancelled")}}function _v(r,e,t,s){const o=Ln(e),l=rS(r,t),u=l.machines[e.machine];let f=0;for(let g=o.s;g<o.e;g++){const x=u[g];x&&x.id!==e.id&&f++}const p=o.e-o.s,m=go(t);return{date:t,total:p,used:f,free:p-f,full:f>=p,staffs:m,noStaff:m.length===0,past:t<Ti,sameDay:t===e.date,liveCount:l.list.filter(g=>g.status!=="cancelled").length}}function xv(r,e){const s=new Date(r,e-1,1).getDay(),o=new Date(r,e,0).getDate(),l=[];for(let u=0;u<s;u++)l.push(null);for(let u=1;u<=o;u++)l.push(new Date(r,e-1,u));for(;l.length%7!==0;)l.push(null);return l}function kf(r){const e=Ln(r),t=[];for(let s=e.s;s<e.e;s++)t.push(s);return t}function Bf(r,e){try{const t=localStorage.getItem(r);return t?JSON.parse(t):e}catch{return e}}function zf(r,e){try{localStorage.setItem(r,JSON.stringify(e))}catch{}}const ua={prefs:"sh3dm.prefs.v1",log:"sh3dm.log.v1",integ:"sh3dm.integrations.v1"},Sv=()=>Bf(ua.prefs,{}),sS=r=>zf(ua.prefs,Object.assign(Sv(),r)),aS=()=>Bf(ua.log,[]),oS=r=>zf(ua.log,r),Rl={discord:{webhook:"",enabled:!0,events:{pending:!0,approved:!0,cancelled:!0},dailyMention:!0},gcal:{calendarId:"",enabled:!1,title:"[3Dプリント] {title}",duration:20,syncOn:"approved"}},lS=()=>{const r=Bf(ua.integ,null);return r?{discord:{...Rl.discord,...r.discord||{},events:{...Rl.discord.events,...(r.discord||{}).events||{}}},gcal:{...Rl.gcal,...r.gcal||{}}}:JSON.parse(JSON.stringify(Rl))},cS=r=>zf(ua.integ,r),cc=[{id:"ke",name:"Ender-3 V3 KE",maker:"Creality",short:"KE",hint:"小物・精度重視"},{id:"cc",name:"Centauri Carbon",maker:"ELEGOO",short:"CC",hint:"大型・タイムラプス"}];cc.map(r=>r.id);const uS=Object.fromEntries(cc.map(r=>[r.id,r])),yv=["日","月","火","水","木","金","土"],Hf=360,Gf=30,Mv=990,Ev=1200,dS=(Mv-Hf)/Gf,fS=(Ev-Hf)/Gf,hS={pending:"申請中",approved:"確定",rejected:"却下",done:"完了"},pS={request:"依頼",reserve:"予約"},us=r=>String(r).padStart(2,"0"),kd=r=>r.getFullYear()+"-"+us(r.getMonth()+1)+"-"+us(r.getDate()),da=r=>{const e=r.split("-").map(Number);return new Date(e[0],e[1]-1,e[2])},Bd=r=>{const e=new Date(r);return e.setHours(0,0,0,0),e},Ym=r=>us(Math.floor(r/60))+":"+us(r%60),Km=r=>Math.round((r-Hf)/Gf),mS=r=>r.kind==="request"?{start:Mv,end:Ev,s:dS,e:fS}:{start:r.start,end:r.end,s:Km(r.start),e:Km(r.end)};(()=>{const r=[];for(let e=1;e<=3;e++)for(let t=1;t<=9;t++)r.push(String(e)+us(t));return r})();const gS=kd(Bd(new Date)),vS=()=>da(gS),wv=r=>{const e=da(r);return e.getMonth()+1+"/"+e.getDate()},Qa=r=>{const e=da(r);return wv(r)+"（"+yv[e.getDay()]+"）"};function _S(r,e){var t;return e?((t=r.find(s=>s.id===e))==null?void 0:t.name)??null:null}function xS(r){const e={};for(const s of r)e[s.date]||(e[s.date]=[]),e[s.date].push(s.member_id);const t={};for(const[s,o]of Object.entries(e))t[s]=o[0]??null;return t}const Zm=[{key:"date",label:"日付"},{key:"weekday",label:"曜日"},{key:"title",label:"作品名"},{key:"machine",label:"機種"},{key:"kind",label:"種別"},{key:"status",label:"状態"},{key:"applicant",label:"申請者"},{key:"homeroom",label:"学年HR"},{key:"studentNumber",label:"番号"},{key:"start",label:"開始"},{key:"end",label:"終了"},{key:"printFile",label:"印刷データ"},{key:"fileSizeMb",label:"サイズ(MB)"},{key:"note",label:"備考"},{key:"staff",label:"担当"}];function SS(r,e,t,s,o={}){return r.filter(l=>l.date>=e&&l.date<=t).sort((l,u)=>(l.date+String(l.start)).localeCompare(u.date+String(u.start))).map(l=>{var m;const u=mS(l),f=da(l.date),p=o[l.date];return{date:l.date,weekday:yv[f.getDay()],title:l.title,machine:((m=uS[l.machine])==null?void 0:m.name)??l.machine,kind:pS[l.kind],status:hS[l.status],applicant:l.who.name,homeroom:l.who.hr,studentNumber:String(l.who.num),start:Ym(u.start),end:Ym(u.end),printFile:l.file,fileSizeMb:l.fileSize?(l.fileSize/1048576).toFixed(2):"",note:l.note,staff:p&&_S(s,p)||""}})}function yS(r,e,t,s,o={}){const l=SS(r,e,t,s,o),u=p=>{const m=String(p??"");return/[",\n]/.test(m)?'"'+m.replace(/"/g,'""')+'"':m},f=[Zm.map(p=>p.label).join(",")];for(const p of l)f.push(Zm.map(m=>u(p[m.key])).join(","));return"\uFEFF"+f.join(`\r
`)}const MS={discord:{webhook:"",enabled:!0,events:{pending:!0,approved:!0,rejected:!0},mention:""},gcal:{calendarId:"",enabled:!1,title:"[3Dプリント] {title}",duration:20,syncOn:"approved"}};function Jm(r,e,t){const s=new Blob([e],{type:t}),o=URL.createObjectURL(s),l=document.createElement("a");l.href=o,l.download=r,document.body.appendChild(l),l.click(),l.remove(),window.setTimeout(()=>URL.revokeObjectURL(o),1e3)}const ES="modulepreload",wS=function(r){return"/apps/3dprint-management/"+r},Qm={},TS=function(e,t,s){let o=Promise.resolve();if(t&&t.length>0){let u=function(m){return Promise.all(m.map(g=>Promise.resolve(g).then(x=>({status:"fulfilled",value:x}),x=>({status:"rejected",reason:x}))))};document.getElementsByTagName("link");const f=document.querySelector("meta[property=csp-nonce]"),p=(f==null?void 0:f.nonce)||(f==null?void 0:f.getAttribute("nonce"));o=u(t.map(m=>{if(m=wS(m),m in Qm)return;Qm[m]=!0;const g=m.endsWith(".css"),x=g?'[rel="stylesheet"]':"";if(document.querySelector(`link[href="${m}"]${x}`))return;const _=document.createElement("link");if(_.rel=g?"stylesheet":ES,g||(_.as="script"),_.crossOrigin="",_.href=m,p&&_.setAttribute("nonce",p),document.head.appendChild(_),g)return new Promise((w,E)=>{_.addEventListener("load",w),_.addEventListener("error",()=>E(new Error(`Unable to preload CSS for ${m}`)))})}))}function l(u){const f=new Event("vite:preloadError",{cancelable:!0});if(f.payload=u,window.dispatchEvent(f),!f.defaultPrevented)throw u}return o.then(u=>{for(const f of u||[])f.status==="rejected"&&l(f.reason);return e().catch(l)})};function bS(r){return r.map(e=>({id:e.id,name:e.name,hr:e.homeroom??"",num:e.student_number??0,discord:e.discord_user_id??"",color:ls[(e.color_index??0)%ls.length],userId:e.user_id??null}))}function eg(r){const e=ls.indexOf(r);return e>=0?e:0}function AS(r){return r==="rejected"?"cancelled":r}function RS(r){switch(r){case"pending":return"applied";case"approved":return"accepted";case"done":return"delivered";case"cancelled":return"cancelled";default:return"applied"}}function tg(r){return{...r,status:AS(r.status)}}function Tv(r){const e={};for(const t of r)e[t.member_id]||(e[t.member_id]=[]),e[t.member_id].push(t.date);for(const t of Object.keys(e))e[t].sort();return e}function os(r){const e=[];for(const[t,s]of Object.entries(r))for(const o of s)e.push({member_id:t,date:o});return e}function ng(r,e,t){const s=da(r);return s.getFullYear()===e&&s.getMonth()+1===t}function CS(r,e){const t=new Date(r,e,0).getDate(),s=[];for(let o=1;o<=t;o++)s.push(`${r}-${String(e).padStart(2,"0")}-${String(o).padStart(2,"0")}`);return s}function NS(r,e,t,s,o){const l=Tv(t),u=new Set([...Object.keys(r),...Object.keys(e),...Object.keys(l)]),f=CS(s,o),p={},m={};for(const g of u){const x=new Set(r[g]||[]),_=new Set(e[g]||[]),w=new Set(l[g]||[]),E=new Set([...x].filter(S=>!ng(S,s,o))),A=new Set([..._].filter(S=>!ng(S,s,o)));for(const S of f)_.has(S)!==x.has(S)?(x.has(S)&&E.add(S),_.has(S)&&A.add(S)):w.has(S)&&(E.add(S),A.add(S));p[g]=[...E].sort(),m[g]=[...A].sort()}return{avail:p,saved:m}}function PS(r,e){const t=os(r),s=os(e),o=new Set(t.map(p=>`${p.member_id}\0${p.date}`)),l=new Set(s.map(p=>`${p.member_id}\0${p.date}`)),u=s.filter(p=>!o.has(`${p.member_id}\0${p.date}`)),f=t.filter(p=>!l.has(`${p.member_id}\0${p.date}`));return{addedSlots:u.length,removedSlots:f.length,addedDates:new Set(u.map(p=>p.date)).size,removedDates:new Set(f.map(p=>p.date)).size}}function LS(r){return r.linked_member?`${r.user.display_name}（印刷担当: ${r.linked_member.name}）`:r.user.display_name}function DS(){return JSON.parse(JSON.stringify(MS))}function bv(r){return r.map(e=>({...e,status:e.status==="cancelled"?"rejected":e.status}))}function IS(r,e,t,s,o={}){return yS(bv(r),e,t,s,o)}async function US(r,e,t,s,o={}){const{buildApplicationsXlsxBuffer:l}=await TS(async()=>{const{buildApplicationsXlsxBuffer:u}=await import("./application-export-xlsx-hUNo-2g8.js");return{buildApplicationsXlsxBuffer:u}},[]);return l(bv(r),e,t,s,o)}function ig(r){const e=da(r),t=kd(new Date(e.getFullYear(),e.getMonth(),1)),s=kd(new Date(e.getFullYear(),e.getMonth()+1,0));return{from:t,to:s}}function Vf(){const[r,e]=_e.useState(null),t=_e.useCallback((o,l)=>{o<0?e("prev"):o>0?e("next"):e(null),l()},[]),s=r==="prev"?"cal-period-enter cal-period-enter--prev":r==="next"?"cal-period-enter cal-period-enter--next":"cal-period-enter";return _e.useEffect(()=>{if(!r)return;const o=window.setTimeout(()=>e(null),360);return()=>window.clearTimeout(o)},[r]),{run:t,enterClass:s,dir:r}}const Av="/apps/3dprint-management/assets/icon-192.png",FS=r=>r==="ke"?"var(--color-primary)":"var(--color-tip)";function OS({id:r,size:e}){return d.jsx("span",{className:"dot",style:{background:FS(r),width:e||6,height:e||6}})}function ec({kind:r,size:e}){return d.jsxs("span",{className:"kbadge "+r+(e==="sm"?" sm":""),children:[d.jsx("span",{className:"kmark"}),yi[r]]})}function rg(){return d.jsx("span",{"aria-hidden":"true",className:"dlic",children:"↓"})}function kS(r,e){const t=Ln(r);if(e==="file"){const l=r.file||`${r.title}.stl`,u=["ScienceHUB 3Dプリント — 印刷データ","",`ファイル名: ${l}`,`作品名: ${r.title}`,`申請者: ${r.who.name}（${ur(r.who.hr)}・${r.who.num}番）`,`機種: ${zi[r.machine].name}`,`種別: ${yi[r.kind]}`,`日付: ${r.date}`,`時間: ${hn(t.start)}〜${hn(t.end)}`,`サイズ: ${r.fileSize?(r.fileSize/1048576).toFixed(2)+" MB":"—"}`,"","※ このファイルはデザイン確認用のプレースホルダです。本番では署名付きURLから取得します。"].join(`\r
`);zd(l.replace(/\.[^.]+$/,"")+".txt",u);return}const s=["ScienceHUB 3Dプリント 申請書","=============================",`作品名      : ${r.title}`,`日付        : ${r.date}（${Hr[Ei(r.date).getDay()]}）`,`時間        : ${hn(t.start)}〜${hn(t.end)}（${Sc(t.end-t.start)}）`,`機種        : ${zi[r.machine].name}（${zi[r.machine].maker}）`,`種別        : ${yi[r.kind]}${r.kind==="request"?"（依頼枠を丸ごと占有）":"（データ提出なし）"}`,`状態        : ${ra[r.status]}`,`担当        : ${gv(r.date).join(" / ")||"休み"}`,`申請者      : ${r.who.name}（${ur(r.who.hr)}・${r.who.num}番）`,`印刷データ  : ${r.file||"—"}${r.fileSize?"（"+(r.fileSize/1048576).toFixed(2)+" MB）":""}`,`備考        : ${r.note||"—"}`,`担当者メモ  : ${r.adminNote||"—"}`,"","出力: ScienceHUB 3Dプリント管理"],o=`${r.date}_${r.title.split(/[\\/:*?"<>|]/).join("_")}.txt`;zd(o,s.join(`\r
`))}function zd(r,e){const t=new Blob(["\uFEFF"+e],{type:"text/plain;charset=utf-8"}),s=URL.createObjectURL(t),o=document.createElement("a");o.href=s,o.download=r,document.body.appendChild(o),o.click(),o.remove(),setTimeout(()=>URL.revokeObjectURL(s),1e3)}function BS(r,e){const t=r.filter(l=>l.date===e).sort((l,u)=>Ln(l).start-Ln(u).start||co.indexOf(l.machine)-co.indexOf(u.machine)),s=gv(e).join(" / ")||"休み",o=[`ScienceHUB 3Dプリント 申請一覧 — ${e}（${Hr[Ei(e).getDay()]}）`,`担当: ${s}`,`件数: ${t.length}`,"=".repeat(48)];return t.forEach((l,u)=>{const f=Ln(l);o.push("",`[${u+1}] ${l.title}`,`  時間   : ${hn(f.start)}〜${hn(f.end)}（${Sc(f.end-f.start)}）`,`  機種   : ${zi[l.machine].name}`,`  種別   : ${yi[l.kind]}`,`  状態   : ${ra[l.status]}`,`  申請者 : ${l.who.name}（${ur(l.who.hr)}・${l.who.num}番）`,`  データ : ${l.file||"—"}`,`  備考   : ${l.note||"—"}`)}),zd(`${e}_申請一覧.txt`,o.join(`\r
`)),t.length}function Hd({status:r}){return d.jsx("span",{className:"tag "+r,children:ra[r]})}function uc({tone:r,children:e}){return d.jsx("span",{className:"chip"+(r?" "+r:""),children:e})}function Rv({id:r,small:e}){const t=cs(r);return t?d.jsxs("span",{className:"mtag"+(e?" sm":""),children:[d.jsx("span",{className:"mtag-av",style:{background:t.color},children:t.name.slice(0,1)}),t.name]}):d.jsx("span",{className:"mtag none",children:"休み"})}function zS(r){if(!r)return"—";const e=new Date(r),t=Fd(Zx()),s=Math.round((t-Fd(e))/864e5),o=jn(e.getHours())+":"+jn(e.getMinutes());return s<=0?"今日 "+o:s===1?"昨日 "+o:s<7?s+"日前":e.getMonth()+1+"/"+e.getDate()}const HS=r=>{const e=new Date(r);return jn(e.getHours())+":"+jn(e.getMinutes())};function GS({onExport:r}){const[e,t]=_e.useState(!1),s=_e.useRef(null);_e.useEffect(()=>{if(!e)return;const l=u=>{s.current&&!s.current.contains(u.target)&&t(!1)};return document.addEventListener("mousedown",l),()=>document.removeEventListener("mousedown",l)},[e]);const o=l=>{t(!1),r(l)};return d.jsxs("div",{className:"hdr-export",ref:s,children:[d.jsxs("button",{type:"button",className:"hdr-link hdr-export-btn","aria-haspopup":"menu","aria-expanded":e,onClick:()=>t(l=>!l),children:["エクスポート ",d.jsx("span",{"aria-hidden":"true",children:"▾"})]}),e?d.jsxs("div",{className:"hdr-export-menu",role:"menu",children:[d.jsx("button",{type:"button",role:"menuitem",className:"hdr-export-item",onClick:()=>o("csv"),children:"CSV"}),d.jsx("button",{type:"button",role:"menuitem",className:"hdr-export-item",onClick:()=>o("xlsx"),children:"Excel (XLSX)"})]}):null]})}function VS({screen:r,setScreen:e,operatorSession:t,pendingCount:s,onExport:o}){return d.jsx("header",{className:"site-header",children:d.jsxs("div",{className:"header-inner",children:[d.jsxs("a",{className:"brand",href:"/",children:[d.jsx("img",{src:Av,alt:""}),"ScienceHUB",d.jsx("span",{className:"sep"}),d.jsx("span",{className:"crumb",children:"3Dプリント管理"})]}),d.jsx("span",{className:"adm-pill",children:"管理者"}),d.jsxs("nav",{className:"screens","aria-label":"画面",children:[d.jsxs("button",{type:"button","aria-current":r==="reserve"?"page":void 0,className:r==="reserve"?"on":"",onClick:()=>e("reserve"),children:["申請の管理",s>0&&d.jsx("span",{className:"nav-count num",children:s})]}),d.jsx("button",{type:"button","aria-current":r==="settings"?"page":void 0,className:r==="settings"?"on":"",onClick:()=>e("settings"),children:"シフト・設定"}),d.jsx("button",{type:"button","aria-current":r==="ops"?"page":void 0,className:r==="ops"?"on":"",onClick:()=>e("ops"),children:"運用"})]}),d.jsxs("div",{className:"hdr-right",children:[d.jsxs("div",{className:"actor actor-readonly",title:(t==null?void 0:t.user.username)??"",children:[d.jsx("span",{children:"ログイン"}),d.jsx("strong",{children:(t==null?void 0:t.user.display_name)??"—"}),t!=null&&t.linked_member?d.jsxs("span",{className:"actor-staff",children:["／印刷担当 ",t.linked_member.name]}):d.jsx("span",{className:"actor-staff actor-staff-warn",children:"／印刷担当未紐づけ"})]}),r==="reserve"&&o?d.jsx(GS,{onExport:o}):null,d.jsx("a",{className:"hdr-link",href:"/apps/3dprint-reservation/",children:"申請フォーム"})]})]})})}function WS(r,e){const t=vv(r,e);return{req:t.requests.length,res:t.reserves.length,pending:t.pending}}function jS({d:r,ds:e,apps:t,staffIds:s,selected:o,onPick:l,dense:u}){const f=r.getDay(),p=WS(t,e),m=["day"];return f===0&&m.push("sun"),f===6&&m.push("sat"),e===Ti&&m.push("today"),e===o&&m.push("sel"),s.length||m.push("closed"),d.jsxs("button",{type:"button",className:m.join(" "),onClick:()=>l(e),"aria-pressed":e===o,"aria-label":`${r.getMonth()+1}月${r.getDate()}日 依頼${p.req}件 予約${p.res}件 ${s.length?"担当あり":"担当なし"}`,children:[d.jsxs("span",{className:"d-top",children:[d.jsx("span",{className:"d num",children:r.getDate()}),d.jsx("span",{className:"d-staffflag"+(s.length?" on":""),children:s.length?"担当あり":"休み"})]}),d.jsxs("span",{className:"c-kinds",children:[d.jsxs("span",{className:"c-k req"+(p.req?"":" zero"),children:[d.jsx("i",{}),"依頼",d.jsx("b",{className:"num",children:p.req})]}),d.jsxs("span",{className:"c-k res"+(p.res?"":" zero"),children:[d.jsx("i",{}),"予約",d.jsx("b",{className:"num",children:p.res})]})]}),d.jsx("span",{className:"c-pend",children:p.pending>0?d.jsxs("span",{className:"pend num",children:["申請中 ",p.pending]}):null})]})}function XS({apps:r,avail:e,selected:t,onPick:s}){const{run:o,enterClass:l}=Vf(),u=Ei(t),f=u.getFullYear(),p=u.getMonth()+1,m=`${f}-${jn(p)}`,g=`${f}年 ${jn(p)}月`,x=xv(f,p),_=w=>{o(w,()=>{const E=new Date(f,p-1+w,1),A=new Date(E.getFullYear(),E.getMonth()+1,0).getDate(),S=Math.min(u.getDate(),A);s(sa(new Date(E.getFullYear(),E.getMonth(),S)))})};return d.jsxs("div",{className:"card cal-card",children:[d.jsxs("div",{className:"cal-head",children:[d.jsx("div",{className:l,children:d.jsx("div",{className:"cal-month",children:d.jsx("span",{children:g})})},`label-${m}`),d.jsx("div",{className:"cal-nav",children:d.jsx("button",{type:"button",className:"cal-today",onClick:()=>s(Ti),children:"今日"})})]}),d.jsxs("div",{className:"cal-body",children:[d.jsxs("button",{type:"button",className:"cal-side prev",onClick:()=>_(-1),"aria-label":"前の月",children:[d.jsx("span",{"aria-hidden":"true",children:"‹"}),d.jsx("span",{className:"cal-side-lbl",children:"前へ"})]}),d.jsx("div",{className:"cal-main",children:d.jsx("div",{className:"cal-period-shell",children:d.jsxs("div",{className:l,children:[d.jsx("div",{className:"cal-wds",children:Hr.map((w,E)=>d.jsx("div",{className:"cal-wd"+(E===0?" sun":E===6?" sat":""),children:w},w))}),d.jsx("div",{className:"cal-grid cal-grid-month",children:x.map((w,E)=>{if(!w)return d.jsx("span",{className:"day pad","aria-hidden":"true"},`pad-${m}-${E}`);const A=sa(w);return d.jsx(jS,{d:w,ds:A,apps:r,staffIds:go(A),selected:A===t,onPick:s},A)})})]},m)})}),d.jsxs("button",{type:"button",className:"cal-side next",onClick:()=>_(1),"aria-label":"次の月",children:[d.jsx("span",{"aria-hidden":"true",children:"›"}),d.jsx("span",{className:"cal-side-lbl",children:"次へ"})]})]})]})}function $S({open:r,title:e,sub:t,onClose:s,children:o,footer:l}){return _e.useEffect(()=>{if(!r)return;const u=f=>{f.key==="Escape"&&s()};return window.addEventListener("keydown",u),()=>window.removeEventListener("keydown",u)},[r,s]),d.jsxs(d.Fragment,{children:[d.jsx("div",{className:"scrim"+(r?" on":""),onClick:s,"aria-hidden":"true"}),d.jsxs("aside",{className:"sheet"+(r?" on":""),role:"dialog","aria-modal":"true","aria-label":e,"aria-hidden":!r,children:[d.jsxs("div",{className:"sheet-h",children:[d.jsxs("div",{style:{minWidth:0},children:[d.jsx("h2",{children:e}),t&&d.jsx("p",{children:t})]}),d.jsx("button",{type:"button",className:"x",onClick:s,"aria-label":"閉じる",children:"×"})]}),d.jsx("div",{className:"sheet-b",children:r?o:null}),l&&d.jsx("div",{className:"sheet-f",children:l})]})]})}function Cv({open:r,title:e,sub:t,onClose:s,children:o,footer:l,wide:u}){return _e.useEffect(()=>{if(!r)return;const f=p=>{p.key==="Escape"&&s()};return window.addEventListener("keydown",f),()=>window.removeEventListener("keydown",f)},[r,s]),r?d.jsxs("div",{className:"modal-wrap",role:"dialog","aria-modal":"true","aria-label":e,children:[d.jsx("div",{className:"modal-scrim",onClick:s}),d.jsxs("div",{className:"modal"+(u?" wide":""),children:[d.jsxs("div",{className:"modal-h",children:[d.jsxs("div",{children:[d.jsx("h2",{children:e}),t&&d.jsx("p",{children:t})]}),d.jsx("button",{type:"button",className:"x",onClick:s,"aria-label":"閉じる",children:"×"})]}),d.jsx("div",{className:"modal-b",children:o}),l&&d.jsx("div",{className:"modal-f",children:l})]})]}):null}function qS({toast:r}){return d.jsx("div",{className:"toast"+(r?" show":""),role:"status","aria-live":"polite",children:r&&d.jsxs(d.Fragment,{children:[r.text,r.mark&&d.jsx("b",{children:r.mark})]})})}function YS(r){if(!r)return"—";const e=new Date(r),t=Bd(vS()),s=Math.round((t-Bd(e))/864e5),o=us(e.getHours())+":"+us(e.getMinutes());return s<=0?"今日 "+o:s===1?"昨日 "+o:s<7?s+"日前":e.getMonth()+1+"/"+e.getDate()}function KS({open:r,title:e,sub:t,onClose:s,children:o,footer:l,wide:u,tabs:f}){return _e.useEffect(()=>{if(!r)return;const p=m=>{m.key==="Escape"&&s()};return window.addEventListener("keydown",p),()=>window.removeEventListener("keydown",p)},[r,s]),d.jsxs(d.Fragment,{children:[d.jsx("div",{className:"scrim"+(r?" on":""),onClick:s,"aria-hidden":"true"}),d.jsxs("aside",{className:"sheet"+(r?" on":"")+(u?" wide":""),role:"dialog","aria-modal":"true","aria-label":e,"aria-hidden":!r,children:[d.jsxs("div",{className:"sheet-h",children:[d.jsxs("div",{style:{minWidth:0},children:[d.jsx("h2",{children:e}),t&&d.jsx("p",{children:t})]}),d.jsx("button",{type:"button",className:"x",onClick:s,"aria-label":"閉じる",children:"×"})]}),f,d.jsx("div",{className:"sheet-b",children:r?o:null}),l&&d.jsx("div",{className:"sheet-f",children:l})]})]})}/**
 * @license
 * Copyright 2010-2026 Three.js Authors
 * SPDX-License-Identifier: MIT
 */const Wf="188",ZS=0,sg=1,JS=2,tc=1,QS=2,so=3,ds=0,Wn=1,ki=2,ta=0,lo=1,ag=2,og=3,lg=4,ey=5,Qs=100,ty=101,ny=102,iy=103,ry=104,sy=200,ay=201,oy=202,ly=203,Nv=204,Pv=205,cy=206,uy=207,dy=208,fy=209,hy=210,py=211,my=212,gy=213,vy=214,Gd=0,Vd=1,Wd=2,fo=3,jd=4,Xd=5,$d=6,qd=7,Lv=0,_y=1,xy=2,lr=0,Dv=1,Iv=2,Uv=3,Fv=4,Ov=5,kv=6,Bv=7,zv=300,kr=301,fs=302,nc=303,ic=304,Yd=1e3,ar=1001,Kd=1002,tn=1003,ad=1004,cg=1005,Vn=1006,Sy=1007,aa=1008,Qn=1009,Hv=1010,Gv=1011,ho=1012,jf=1013,Vi=1014,Si=1015,Wi=1016,Xf=1017,$f=1018,oa=1020,Vv=35902,Wv=35899,jv=1021,Xv=1022,Bi=1023,dr=1026,sr=1027,$v=1028,qf=1029,hs=1030,Yf=1031,Kf=1033,rc=33776,sc=33777,ac=33778,oc=33779,Zd=35840,Jd=35841,Qd=35842,ef=35843,tf=36196,nf=37492,rf=37496,sf=37488,af=37489,dc=37490,of=37491,lf=37808,cf=37809,uf=37810,df=37811,ff=37812,hf=37813,pf=37814,mf=37815,gf=37816,vf=37817,_f=37818,xf=37819,Sf=37820,yf=37821,Mf=36492,Ef=36494,wf=36495,Tf=36283,bf=36284,fc=36285,Af=36286,yy=3200,Rf=0,My=1,Fr="",Jn="srgb",hc="srgb-linear",pc="linear",Ut="srgb",od=7680,Ey=519,wy=512,Ty=513,by=514,qv=515,Ay=516,Ry=517,Yv=518,Kv=519,Cy=35044,ug="300 es",Mi=2e3,po=2001;function Ny(r){for(let e=r.length-1;e>=0;--e)if(r[e]>=65535)return!0;return!1}function mc(r){return document.createElementNS("http://www.w3.org/1999/xhtml",r)}function Py(){const r=mc("canvas");return r.style.display="block",r}const dg={};function fg(...r){const e="THREE."+r.shift();console.log(e,...r)}function Zv(r){const e=r[0];if(typeof e=="string"&&e.startsWith("TSL:")){const t=r[1];t&&t.isStackTrace?r[0]+=" "+t.getLocation():r[1]='Stack trace not available. Enable "THREE.Node.captureStackTrace" to capture stack traces.'}return r}function ct(...r){r=Zv(r);const e="THREE."+r.shift();{const t=r[0];t&&t.isStackTrace?console.warn(t.getError(e)):console.warn(e,...r)}}function Nt(...r){r=Zv(r);const e="THREE."+r.shift();{const t=r[0];t&&t.isStackTrace?console.error(t.getError(e)):console.error(e,...r)}}function or(...r){const e=r.join(" ");e in dg||(dg[e]=!0,ct(...r))}function Ly(r,e,t){return new Promise(function(s,o){function l(){switch(r.clientWaitSync(e,r.SYNC_FLUSH_COMMANDS_BIT,0)){case r.WAIT_FAILED:o();break;case r.TIMEOUT_EXPIRED:setTimeout(l,t);break;default:s()}}setTimeout(l,t)})}const Dy={[Gd]:Gd,[Wd]:$d,[jd]:jd,[fo]:Xd,[Vd]:Vd,[$d]:Wd,[qd]:qd,[Xd]:fo};class ms{addEventListener(e,t){this._listeners===void 0&&(this._listeners={});const s=this._listeners;s[e]===void 0&&(s[e]=[]),s[e].indexOf(t)===-1&&s[e].push(t)}hasEventListener(e,t){const s=this._listeners;return s===void 0?!1:s[e]!==void 0&&s[e].indexOf(t)!==-1}removeEventListener(e,t){const s=this._listeners;if(s===void 0)return;const o=s[e];if(o!==void 0){const l=o.indexOf(t);l!==-1&&o.splice(l,1)}}dispatchEvent(e){const t=this._listeners;if(t===void 0)return;const s=t[e.type];if(s!==void 0){e.target=this;const o=s.slice(0);for(let l=0,u=o.length;l<u;l++)o[l].call(this,e);e.target=null}}}const Nn=["00","01","02","03","04","05","06","07","08","09","0a","0b","0c","0d","0e","0f","10","11","12","13","14","15","16","17","18","19","1a","1b","1c","1d","1e","1f","20","21","22","23","24","25","26","27","28","29","2a","2b","2c","2d","2e","2f","30","31","32","33","34","35","36","37","38","39","3a","3b","3c","3d","3e","3f","40","41","42","43","44","45","46","47","48","49","4a","4b","4c","4d","4e","4f","50","51","52","53","54","55","56","57","58","59","5a","5b","5c","5d","5e","5f","60","61","62","63","64","65","66","67","68","69","6a","6b","6c","6d","6e","6f","70","71","72","73","74","75","76","77","78","79","7a","7b","7c","7d","7e","7f","80","81","82","83","84","85","86","87","88","89","8a","8b","8c","8d","8e","8f","90","91","92","93","94","95","96","97","98","99","9a","9b","9c","9d","9e","9f","a0","a1","a2","a3","a4","a5","a6","a7","a8","a9","aa","ab","ac","ad","ae","af","b0","b1","b2","b3","b4","b5","b6","b7","b8","b9","ba","bb","bc","bd","be","bf","c0","c1","c2","c3","c4","c5","c6","c7","c8","c9","ca","cb","cc","cd","ce","cf","d0","d1","d2","d3","d4","d5","d6","d7","d8","d9","da","db","dc","dd","de","df","e0","e1","e2","e3","e4","e5","e6","e7","e8","e9","ea","eb","ec","ed","ee","ef","f0","f1","f2","f3","f4","f5","f6","f7","f8","f9","fa","fb","fc","fd","fe","ff"],ld=Math.PI/180,Cf=180/Math.PI;function vo(){const r=Math.random()*4294967295|0,e=Math.random()*4294967295|0,t=Math.random()*4294967295|0,s=Math.random()*4294967295|0;return(Nn[r&255]+Nn[r>>8&255]+Nn[r>>16&255]+Nn[r>>24&255]+"-"+Nn[e&255]+Nn[e>>8&255]+"-"+Nn[e>>16&15|64]+Nn[e>>24&255]+"-"+Nn[t&63|128]+Nn[t>>8&255]+"-"+Nn[t>>16&255]+Nn[t>>24&255]+Nn[s&255]+Nn[s>>8&255]+Nn[s>>16&255]+Nn[s>>24&255]).toLowerCase()}function yt(r,e,t){return Math.max(e,Math.min(t,r))}function Iy(r,e){return(r%e+e)%e}function cd(r,e,t){return(1-t)*r+t*e}function Nf(r){return Math.pow(2,Math.floor(Math.log2(r)))}function Zf(r){switch(r.constructor){case Uint32Array:return 4294967295;case Uint16Array:return 65535;case Uint8Array:case Uint8ClampedArray:return 255;case Int32Array:return 2147483647;case Int16Array:return 32767;case Int8Array:return 127;default:return}}function Uy(r,e){if(e.constructor===Float32Array||typeof Float16Array<"u"&&e.constructor===Float16Array)return r;const t=Zf(e);if(t===void 0)throw new Error("THREE.MathUtils: Invalid component type.");return Math.max(r/t,-1)}function Fy(r,e){if(e.constructor===Float32Array||typeof Float16Array<"u"&&e.constructor===Float16Array)return r;const t=Zf(e);if(t===void 0)throw new Error("THREE.MathUtils: Invalid component type.");return Math.round(r*t)}const rh=class rh{constructor(e=0,t=0){this.x=e,this.y=t}get width(){return this.x}set width(e){this.x=e}get height(){return this.y}set height(e){this.y=e}set(e,t){return this.x=e,this.y=t,this}setScalar(e){return this.x=e,this.y=e,this}setX(e){return this.x=e,this}setY(e){return this.y=e,this}setComponent(e,t){switch(e){case 0:this.x=t;break;case 1:this.y=t;break;default:throw new Error("THREE.Vector2: index is out of range: "+e)}return this}getComponent(e){switch(e){case 0:return this.x;case 1:return this.y;default:throw new Error("THREE.Vector2: index is out of range: "+e)}}clone(){return new this.constructor(this.x,this.y)}copy(e){return this.x=e.x,this.y=e.y,this}add(e){return this.x+=e.x,this.y+=e.y,this}addScalar(e){return this.x+=e,this.y+=e,this}addVectors(e,t){return this.x=e.x+t.x,this.y=e.y+t.y,this}addScaledVector(e,t){return this.x+=e.x*t,this.y+=e.y*t,this}sub(e){return this.x-=e.x,this.y-=e.y,this}subScalar(e){return this.x-=e,this.y-=e,this}subVectors(e,t){return this.x=e.x-t.x,this.y=e.y-t.y,this}multiply(e){return this.x*=e.x,this.y*=e.y,this}multiplyScalar(e){return this.x*=e,this.y*=e,this}divide(e){return this.x/=e.x,this.y/=e.y,this}divideScalar(e){return this.multiplyScalar(1/e)}applyMatrix3(e){const t=this.x,s=this.y,o=e.elements;return this.x=o[0]*t+o[3]*s+o[6],this.y=o[1]*t+o[4]*s+o[7],this}min(e){return this.x=Math.min(this.x,e.x),this.y=Math.min(this.y,e.y),this}max(e){return this.x=Math.max(this.x,e.x),this.y=Math.max(this.y,e.y),this}clamp(e,t){return this.x=yt(this.x,e.x,t.x),this.y=yt(this.y,e.y,t.y),this}clampScalar(e,t){return this.x=yt(this.x,e,t),this.y=yt(this.y,e,t),this}clampLength(e,t){const s=this.length();return this.divideScalar(s||1).multiplyScalar(yt(s,e,t))}floor(){return this.x=Math.floor(this.x),this.y=Math.floor(this.y),this}ceil(){return this.x=Math.ceil(this.x),this.y=Math.ceil(this.y),this}round(){return this.x=Math.round(this.x),this.y=Math.round(this.y),this}roundToZero(){return this.x=Math.trunc(this.x),this.y=Math.trunc(this.y),this}negate(){return this.x=-this.x,this.y=-this.y,this}dot(e){return this.x*e.x+this.y*e.y}cross(e){return this.x*e.y-this.y*e.x}lengthSq(){return this.x*this.x+this.y*this.y}length(){return Math.sqrt(this.x*this.x+this.y*this.y)}manhattanLength(){return Math.abs(this.x)+Math.abs(this.y)}normalize(){return this.divideScalar(this.length()||1)}angle(){return Math.atan2(-this.y,-this.x)+Math.PI}angleTo(e){const t=Math.sqrt(this.lengthSq()*e.lengthSq());if(t===0)return Math.PI/2;const s=this.dot(e)/t;return Math.acos(yt(s,-1,1))}distanceTo(e){return Math.sqrt(this.distanceToSquared(e))}distanceToSquared(e){const t=this.x-e.x,s=this.y-e.y;return t*t+s*s}manhattanDistanceTo(e){return Math.abs(this.x-e.x)+Math.abs(this.y-e.y)}setLength(e){return this.normalize().multiplyScalar(e)}lerp(e,t){return this.x+=(e.x-this.x)*t,this.y+=(e.y-this.y)*t,this}lerpVectors(e,t,s){return this.x=e.x+(t.x-e.x)*s,this.y=e.y+(t.y-e.y)*s,this}equals(e){return e.x===this.x&&e.y===this.y}fromArray(e,t=0){return this.x=e[t],this.y=e[t+1],this}toArray(e=[],t=0){return e[t]=this.x,e[t+1]=this.y,e}fromBufferAttribute(e,t){return this.x=e.getX(t),this.y=e.getY(t),this}rotateAround(e,t){const s=Math.cos(t),o=Math.sin(t),l=this.x-e.x,u=this.y-e.y;return this.x=l*s-u*o+e.x,this.y=l*o+u*s+e.y,this}random(){return this.x=Math.random(),this.y=Math.random(),this}*[Symbol.iterator](){yield this.x,yield this.y}};rh.prototype.isVector2=!0;let xt=rh;class fa{constructor(e=0,t=0,s=0,o=1){this.isQuaternion=!0,this._x=e,this._y=t,this._z=s,this._w=o}static slerpFlat(e,t,s,o,l,u,f){let p=s[o+0],m=s[o+1],g=s[o+2],x=s[o+3],_=l[u+0],w=l[u+1],E=l[u+2],A=l[u+3];if(x!==A||p!==_||m!==w||g!==E){let S=p*_+m*w+g*E+x*A;S<0&&(_=-_,w=-w,E=-E,A=-A,S=-S);let y=1-f;if(S<.9995){const P=Math.acos(S),U=Math.sin(P);y=Math.sin(y*P)/U,f=Math.sin(f*P)/U,p=p*y+_*f,m=m*y+w*f,g=g*y+E*f,x=x*y+A*f}else{p=p*y+_*f,m=m*y+w*f,g=g*y+E*f,x=x*y+A*f;const P=1/Math.sqrt(p*p+m*m+g*g+x*x);p*=P,m*=P,g*=P,x*=P}}e[t]=p,e[t+1]=m,e[t+2]=g,e[t+3]=x}static multiplyQuaternionsFlat(e,t,s,o,l,u){const f=s[o],p=s[o+1],m=s[o+2],g=s[o+3],x=l[u],_=l[u+1],w=l[u+2],E=l[u+3];return e[t]=f*E+g*x+p*w-m*_,e[t+1]=p*E+g*_+m*x-f*w,e[t+2]=m*E+g*w+f*_-p*x,e[t+3]=g*E-f*x-p*_-m*w,e}get x(){return this._x}set x(e){this._x=e,this._onChangeCallback()}get y(){return this._y}set y(e){this._y=e,this._onChangeCallback()}get z(){return this._z}set z(e){this._z=e,this._onChangeCallback()}get w(){return this._w}set w(e){this._w=e,this._onChangeCallback()}set(e,t,s,o){return this._x=e,this._y=t,this._z=s,this._w=o,this._onChangeCallback(),this}clone(){return new this.constructor(this._x,this._y,this._z,this._w)}copy(e){return this._x=e.x,this._y=e.y,this._z=e.z,this._w=e.w,this._onChangeCallback(),this}setFromEuler(e,t=!0){const s=e._x,o=e._y,l=e._z,u=e._order,f=Math.cos,p=Math.sin,m=f(s/2),g=f(o/2),x=f(l/2),_=p(s/2),w=p(o/2),E=p(l/2);switch(u){case"XYZ":this._x=_*g*x+m*w*E,this._y=m*w*x-_*g*E,this._z=m*g*E+_*w*x,this._w=m*g*x-_*w*E;break;case"YXZ":this._x=_*g*x+m*w*E,this._y=m*w*x-_*g*E,this._z=m*g*E-_*w*x,this._w=m*g*x+_*w*E;break;case"ZXY":this._x=_*g*x-m*w*E,this._y=m*w*x+_*g*E,this._z=m*g*E+_*w*x,this._w=m*g*x-_*w*E;break;case"ZYX":this._x=_*g*x-m*w*E,this._y=m*w*x+_*g*E,this._z=m*g*E-_*w*x,this._w=m*g*x+_*w*E;break;case"YZX":this._x=_*g*x+m*w*E,this._y=m*w*x+_*g*E,this._z=m*g*E-_*w*x,this._w=m*g*x-_*w*E;break;case"XZY":this._x=_*g*x-m*w*E,this._y=m*w*x-_*g*E,this._z=m*g*E+_*w*x,this._w=m*g*x+_*w*E;break;default:ct("Quaternion: .setFromEuler() encountered an unknown order: "+u)}return t===!0&&this._onChangeCallback(),this}setFromAxisAngle(e,t){const s=t/2,o=Math.sin(s);return this._x=e.x*o,this._y=e.y*o,this._z=e.z*o,this._w=Math.cos(s),this._onChangeCallback(),this}setFromRotationMatrix(e){const t=e.elements,s=t[0],o=t[4],l=t[8],u=t[1],f=t[5],p=t[9],m=t[2],g=t[6],x=t[10],_=s+f+x;if(_>0){const w=.5/Math.sqrt(_+1);this._w=.25/w,this._x=(g-p)*w,this._y=(l-m)*w,this._z=(u-o)*w}else if(s>f&&s>x){const w=2*Math.sqrt(1+s-f-x);this._w=(g-p)/w,this._x=.25*w,this._y=(o+u)/w,this._z=(l+m)/w}else if(f>x){const w=2*Math.sqrt(1+f-s-x);this._w=(l-m)/w,this._x=(o+u)/w,this._y=.25*w,this._z=(p+g)/w}else{const w=2*Math.sqrt(1+x-s-f);this._w=(u-o)/w,this._x=(l+m)/w,this._y=(p+g)/w,this._z=.25*w}return this._onChangeCallback(),this}setFromUnitVectors(e,t){let s=e.dot(t)+1;return s<1e-8?(s=0,Math.abs(e.x)>Math.abs(e.z)?(this._x=-e.y,this._y=e.x,this._z=0,this._w=s):(this._x=0,this._y=-e.z,this._z=e.y,this._w=s)):(this._x=e.y*t.z-e.z*t.y,this._y=e.z*t.x-e.x*t.z,this._z=e.x*t.y-e.y*t.x,this._w=s),this.normalize()}angleTo(e){return 2*Math.acos(Math.abs(yt(this.dot(e),-1,1)))}rotateTowards(e,t){const s=this.angleTo(e);if(s===0)return this;const o=Math.min(1,t/s);return this.slerp(e,o),this}identity(){return this.set(0,0,0,1)}invert(){return this.conjugate()}conjugate(){return this._x*=-1,this._y*=-1,this._z*=-1,this._onChangeCallback(),this}dot(e){return this._x*e._x+this._y*e._y+this._z*e._z+this._w*e._w}lengthSq(){return this._x*this._x+this._y*this._y+this._z*this._z+this._w*this._w}length(){return Math.sqrt(this._x*this._x+this._y*this._y+this._z*this._z+this._w*this._w)}normalize(){let e=this.length();return e===0?(this._x=0,this._y=0,this._z=0,this._w=1):(e=1/e,this._x=this._x*e,this._y=this._y*e,this._z=this._z*e,this._w=this._w*e),this._onChangeCallback(),this}multiply(e){return this.multiplyQuaternions(this,e)}premultiply(e){return this.multiplyQuaternions(e,this)}multiplyQuaternions(e,t){const s=e._x,o=e._y,l=e._z,u=e._w,f=t._x,p=t._y,m=t._z,g=t._w;return this._x=s*g+u*f+o*m-l*p,this._y=o*g+u*p+l*f-s*m,this._z=l*g+u*m+s*p-o*f,this._w=u*g-s*f-o*p-l*m,this._onChangeCallback(),this}slerp(e,t){let s=e._x,o=e._y,l=e._z,u=e._w,f=this.dot(e);f<0&&(s=-s,o=-o,l=-l,u=-u,f=-f);let p=1-t;if(f<.9995){const m=Math.acos(f),g=Math.sin(m);p=Math.sin(p*m)/g,t=Math.sin(t*m)/g,this._x=this._x*p+s*t,this._y=this._y*p+o*t,this._z=this._z*p+l*t,this._w=this._w*p+u*t,this._onChangeCallback()}else this._x=this._x*p+s*t,this._y=this._y*p+o*t,this._z=this._z*p+l*t,this._w=this._w*p+u*t,this.normalize();return this}slerpQuaternions(e,t,s){return this.copy(e).slerp(t,s)}random(){const e=2*Math.PI*Math.random(),t=2*Math.PI*Math.random(),s=Math.random(),o=Math.sqrt(1-s),l=Math.sqrt(s);return this.set(o*Math.sin(e),o*Math.cos(e),l*Math.sin(t),l*Math.cos(t))}equals(e){return e._x===this._x&&e._y===this._y&&e._z===this._z&&e._w===this._w}fromArray(e,t=0){return this._x=e[t],this._y=e[t+1],this._z=e[t+2],this._w=e[t+3],this._onChangeCallback(),this}toArray(e=[],t=0){return e[t]=this._x,e[t+1]=this._y,e[t+2]=this._z,e[t+3]=this._w,e}fromBufferAttribute(e,t){return this._x=e.getX(t),this._y=e.getY(t),this._z=e.getZ(t),this._w=e.getW(t),this._onChangeCallback(),this}toJSON(){return this.toArray()}_onChange(e){return this._onChangeCallback=e,this}_onChangeCallback(){}*[Symbol.iterator](){yield this._x,yield this._y,yield this._z,yield this._w}}const sh=class sh{constructor(e=0,t=0,s=0){this.x=e,this.y=t,this.z=s}set(e,t,s){return s===void 0&&(s=this.z),this.x=e,this.y=t,this.z=s,this}setScalar(e){return this.x=e,this.y=e,this.z=e,this}setX(e){return this.x=e,this}setY(e){return this.y=e,this}setZ(e){return this.z=e,this}setComponent(e,t){switch(e){case 0:this.x=t;break;case 1:this.y=t;break;case 2:this.z=t;break;default:throw new Error("THREE.Vector3: index is out of range: "+e)}return this}getComponent(e){switch(e){case 0:return this.x;case 1:return this.y;case 2:return this.z;default:throw new Error("THREE.Vector3: index is out of range: "+e)}}clone(){return new this.constructor(this.x,this.y,this.z)}copy(e){return this.x=e.x,this.y=e.y,this.z=e.z,this}add(e){return this.x+=e.x,this.y+=e.y,this.z+=e.z,this}addScalar(e){return this.x+=e,this.y+=e,this.z+=e,this}addVectors(e,t){return this.x=e.x+t.x,this.y=e.y+t.y,this.z=e.z+t.z,this}addScaledVector(e,t){return this.x+=e.x*t,this.y+=e.y*t,this.z+=e.z*t,this}sub(e){return this.x-=e.x,this.y-=e.y,this.z-=e.z,this}subScalar(e){return this.x-=e,this.y-=e,this.z-=e,this}subVectors(e,t){return this.x=e.x-t.x,this.y=e.y-t.y,this.z=e.z-t.z,this}multiply(e){return this.x*=e.x,this.y*=e.y,this.z*=e.z,this}multiplyScalar(e){return this.x*=e,this.y*=e,this.z*=e,this}multiplyVectors(e,t){return this.x=e.x*t.x,this.y=e.y*t.y,this.z=e.z*t.z,this}applyEuler(e){return this.applyQuaternion(hg.setFromEuler(e))}applyAxisAngle(e,t){return this.applyQuaternion(hg.setFromAxisAngle(e,t))}applyMatrix3(e){const t=this.x,s=this.y,o=this.z,l=e.elements;return this.x=l[0]*t+l[3]*s+l[6]*o,this.y=l[1]*t+l[4]*s+l[7]*o,this.z=l[2]*t+l[5]*s+l[8]*o,this}applyNormalMatrix(e){return this.applyMatrix3(e).normalize()}applyMatrix4(e){const t=this.x,s=this.y,o=this.z,l=e.elements,u=1/(l[3]*t+l[7]*s+l[11]*o+l[15]);return this.x=(l[0]*t+l[4]*s+l[8]*o+l[12])*u,this.y=(l[1]*t+l[5]*s+l[9]*o+l[13])*u,this.z=(l[2]*t+l[6]*s+l[10]*o+l[14])*u,this}applyQuaternion(e){const t=this.x,s=this.y,o=this.z,l=e.x,u=e.y,f=e.z,p=e.w,m=2*(u*o-f*s),g=2*(f*t-l*o),x=2*(l*s-u*t);return this.x=t+p*m+u*x-f*g,this.y=s+p*g+f*m-l*x,this.z=o+p*x+l*g-u*m,this}project(e){return this.applyMatrix4(e.matrixWorldInverse).applyMatrix4(e.projectionMatrix)}unproject(e){return this.applyMatrix4(e.projectionMatrixInverse).applyMatrix4(e.matrixWorld)}transformDirection(e){const t=this.x,s=this.y,o=this.z,l=e.elements;return this.x=l[0]*t+l[4]*s+l[8]*o,this.y=l[1]*t+l[5]*s+l[9]*o,this.z=l[2]*t+l[6]*s+l[10]*o,this.normalize()}divide(e){return this.x/=e.x,this.y/=e.y,this.z/=e.z,this}divideScalar(e){return this.multiplyScalar(1/e)}min(e){return this.x=Math.min(this.x,e.x),this.y=Math.min(this.y,e.y),this.z=Math.min(this.z,e.z),this}max(e){return this.x=Math.max(this.x,e.x),this.y=Math.max(this.y,e.y),this.z=Math.max(this.z,e.z),this}clamp(e,t){return this.x=yt(this.x,e.x,t.x),this.y=yt(this.y,e.y,t.y),this.z=yt(this.z,e.z,t.z),this}clampScalar(e,t){return this.x=yt(this.x,e,t),this.y=yt(this.y,e,t),this.z=yt(this.z,e,t),this}clampLength(e,t){const s=this.length();return this.divideScalar(s||1).multiplyScalar(yt(s,e,t))}floor(){return this.x=Math.floor(this.x),this.y=Math.floor(this.y),this.z=Math.floor(this.z),this}ceil(){return this.x=Math.ceil(this.x),this.y=Math.ceil(this.y),this.z=Math.ceil(this.z),this}round(){return this.x=Math.round(this.x),this.y=Math.round(this.y),this.z=Math.round(this.z),this}roundToZero(){return this.x=Math.trunc(this.x),this.y=Math.trunc(this.y),this.z=Math.trunc(this.z),this}negate(){return this.x=-this.x,this.y=-this.y,this.z=-this.z,this}dot(e){return this.x*e.x+this.y*e.y+this.z*e.z}lengthSq(){return this.x*this.x+this.y*this.y+this.z*this.z}length(){return Math.sqrt(this.x*this.x+this.y*this.y+this.z*this.z)}manhattanLength(){return Math.abs(this.x)+Math.abs(this.y)+Math.abs(this.z)}normalize(){return this.divideScalar(this.length()||1)}setLength(e){return this.normalize().multiplyScalar(e)}lerp(e,t){return this.x+=(e.x-this.x)*t,this.y+=(e.y-this.y)*t,this.z+=(e.z-this.z)*t,this}lerpVectors(e,t,s){return this.x=e.x+(t.x-e.x)*s,this.y=e.y+(t.y-e.y)*s,this.z=e.z+(t.z-e.z)*s,this}cross(e){return this.crossVectors(this,e)}crossVectors(e,t){const s=e.x,o=e.y,l=e.z,u=t.x,f=t.y,p=t.z;return this.x=o*p-l*f,this.y=l*u-s*p,this.z=s*f-o*u,this}projectOnVector(e){const t=e.lengthSq();if(t===0)return this.set(0,0,0);const s=e.dot(this)/t;return this.copy(e).multiplyScalar(s)}projectOnPlane(e){return ud.copy(this).projectOnVector(e),this.sub(ud)}reflect(e){return this.sub(ud.copy(e).multiplyScalar(2*this.dot(e)))}angleTo(e){const t=Math.sqrt(this.lengthSq()*e.lengthSq());if(t===0)return Math.PI/2;const s=this.dot(e)/t;return Math.acos(yt(s,-1,1))}distanceTo(e){return Math.sqrt(this.distanceToSquared(e))}distanceToSquared(e){const t=this.x-e.x,s=this.y-e.y,o=this.z-e.z;return t*t+s*s+o*o}manhattanDistanceTo(e){return Math.abs(this.x-e.x)+Math.abs(this.y-e.y)+Math.abs(this.z-e.z)}setFromSpherical(e){return this.setFromSphericalCoords(e.radius,e.phi,e.theta)}setFromSphericalCoords(e,t,s){const o=Math.sin(t)*e;return this.x=o*Math.sin(s),this.y=Math.cos(t)*e,this.z=o*Math.cos(s),this}setFromCylindrical(e){return this.setFromCylindricalCoords(e.radius,e.theta,e.y)}setFromCylindricalCoords(e,t,s){return this.x=e*Math.sin(t),this.y=s,this.z=e*Math.cos(t),this}setFromMatrixPosition(e){const t=e.elements;return this.x=t[12],this.y=t[13],this.z=t[14],this}setFromMatrixScale(e){const t=this.setFromMatrixColumn(e,0).length(),s=this.setFromMatrixColumn(e,1).length(),o=this.setFromMatrixColumn(e,2).length();return this.x=t,this.y=s,this.z=o,this}setFromMatrixColumn(e,t){return this.fromArray(e.elements,t*4)}setFromMatrix3Column(e,t){return this.fromArray(e.elements,t*3)}setFromEuler(e){return this.x=e._x,this.y=e._y,this.z=e._z,this}setFromColor(e){return this.x=e.r,this.y=e.g,this.z=e.b,this}equals(e){return e.x===this.x&&e.y===this.y&&e.z===this.z}fromArray(e,t=0){return this.x=e[t],this.y=e[t+1],this.z=e[t+2],this}toArray(e=[],t=0){return e[t]=this.x,e[t+1]=this.y,e[t+2]=this.z,e}fromBufferAttribute(e,t){return this.x=e.getX(t),this.y=e.getY(t),this.z=e.getZ(t),this}random(){return this.x=Math.random(),this.y=Math.random(),this.z=Math.random(),this}randomDirection(){const e=Math.random()*Math.PI*2,t=Math.random()*2-1,s=Math.sqrt(1-t*t);return this.x=s*Math.cos(e),this.y=t,this.z=s*Math.sin(e),this}*[Symbol.iterator](){yield this.x,yield this.y,yield this.z}};sh.prototype.isVector3=!0;let he=sh;const ud=new he,hg=new fa,ah=class ah{constructor(e,t,s,o,l,u,f,p,m){this.elements=[1,0,0,0,1,0,0,0,1],e!==void 0&&this.set(e,t,s,o,l,u,f,p,m)}set(e,t,s,o,l,u,f,p,m){const g=this.elements;return g[0]=e,g[1]=o,g[2]=f,g[3]=t,g[4]=l,g[5]=p,g[6]=s,g[7]=u,g[8]=m,this}identity(){return this.set(1,0,0,0,1,0,0,0,1),this}copy(e){const t=this.elements,s=e.elements;return t[0]=s[0],t[1]=s[1],t[2]=s[2],t[3]=s[3],t[4]=s[4],t[5]=s[5],t[6]=s[6],t[7]=s[7],t[8]=s[8],this}extractBasis(e,t,s){return e.setFromMatrix3Column(this,0),t.setFromMatrix3Column(this,1),s.setFromMatrix3Column(this,2),this}setFromMatrix4(e){const t=e.elements;return this.set(t[0],t[4],t[8],t[1],t[5],t[9],t[2],t[6],t[10]),this}multiply(e){return this.multiplyMatrices(this,e)}premultiply(e){return this.multiplyMatrices(e,this)}multiplyMatrices(e,t){const s=e.elements,o=t.elements,l=this.elements,u=s[0],f=s[3],p=s[6],m=s[1],g=s[4],x=s[7],_=s[2],w=s[5],E=s[8],A=o[0],S=o[3],y=o[6],P=o[1],U=o[4],I=o[7],k=o[2],N=o[5],M=o[8];return l[0]=u*A+f*P+p*k,l[3]=u*S+f*U+p*N,l[6]=u*y+f*I+p*M,l[1]=m*A+g*P+x*k,l[4]=m*S+g*U+x*N,l[7]=m*y+g*I+x*M,l[2]=_*A+w*P+E*k,l[5]=_*S+w*U+E*N,l[8]=_*y+w*I+E*M,this}multiplyScalar(e){const t=this.elements;return t[0]*=e,t[3]*=e,t[6]*=e,t[1]*=e,t[4]*=e,t[7]*=e,t[2]*=e,t[5]*=e,t[8]*=e,this}determinant(){const e=this.elements,t=e[0],s=e[1],o=e[2],l=e[3],u=e[4],f=e[5],p=e[6],m=e[7],g=e[8];return t*u*g-t*f*m-s*l*g+s*f*p+o*l*m-o*u*p}invert(){const e=this.elements,t=e[0],s=e[1],o=e[2],l=e[3],u=e[4],f=e[5],p=e[6],m=e[7],g=e[8],x=g*u-f*m,_=f*p-g*l,w=m*l-u*p,E=t*x+s*_+o*w;if(E===0)return this.set(0,0,0,0,0,0,0,0,0);const A=1/E;return e[0]=x*A,e[1]=(o*m-g*s)*A,e[2]=(f*s-o*u)*A,e[3]=_*A,e[4]=(g*t-o*p)*A,e[5]=(o*l-f*t)*A,e[6]=w*A,e[7]=(s*p-m*t)*A,e[8]=(u*t-s*l)*A,this}transpose(){let e;const t=this.elements;return e=t[1],t[1]=t[3],t[3]=e,e=t[2],t[2]=t[6],t[6]=e,e=t[5],t[5]=t[7],t[7]=e,this}getNormalMatrix(e){return this.setFromMatrix4(e).invert().transpose()}transposeIntoArray(e){const t=this.elements;return e[0]=t[0],e[1]=t[3],e[2]=t[6],e[3]=t[1],e[4]=t[4],e[5]=t[7],e[6]=t[2],e[7]=t[5],e[8]=t[8],this}setUvTransform(e,t,s,o,l,u,f){const p=Math.cos(l),m=Math.sin(l);return this.set(s*p,s*m,-s*(p*u+m*f)+u+e,-o*m,o*p,-o*(-m*u+p*f)+f+t,0,0,1),this}scale(e,t){return or("Matrix3: .scale() is deprecated. Use .makeScale() instead."),this.premultiply(dd.makeScale(e,t)),this}rotate(e){return or("Matrix3: .rotate() is deprecated. Use .makeRotation() instead."),this.premultiply(dd.makeRotation(-e)),this}translate(e,t){return or("Matrix3: .translate() is deprecated. Use .makeTranslation() instead."),this.premultiply(dd.makeTranslation(e,t)),this}makeTranslation(e,t){return e.isVector2?this.set(1,0,e.x,0,1,e.y,0,0,1):this.set(1,0,e,0,1,t,0,0,1),this}makeRotation(e){const t=Math.cos(e),s=Math.sin(e);return this.set(t,-s,0,s,t,0,0,0,1),this}makeScale(e,t){return this.set(e,0,0,0,t,0,0,0,1),this}equals(e){const t=this.elements,s=e.elements;for(let o=0;o<9;o++)if(t[o]!==s[o])return!1;return!0}fromArray(e,t=0){for(let s=0;s<9;s++)this.elements[s]=e[s+t];return this}toArray(e=[],t=0){const s=this.elements;return e[t]=s[0],e[t+1]=s[1],e[t+2]=s[2],e[t+3]=s[3],e[t+4]=s[4],e[t+5]=s[5],e[t+6]=s[6],e[t+7]=s[7],e[t+8]=s[8],e}clone(){return new this.constructor().fromArray(this.elements)}};ah.prototype.isMatrix3=!0;let dt=ah;const dd=new dt,pg=new dt().set(.4123908,.3575843,.1804808,.212639,.7151687,.0721923,.0193308,.1191948,.9505322),mg=new dt().set(3.2409699,-1.5373832,-.4986108,-.9692436,1.8759675,.0415551,.0556301,-.203977,1.0569715);function Oy(){const r={enabled:!0,workingColorSpace:hc,spaces:{},convert:function(o,l,u){return this.enabled===!1||l===u||!l||!u||(this.spaces[l].transfer===Ut&&(o.r=cr(o.r),o.g=cr(o.g),o.b=cr(o.b)),this.spaces[l].primaries!==this.spaces[u].primaries&&(o.applyMatrix3(this.spaces[l].toXYZ),o.applyMatrix3(this.spaces[u].fromXYZ)),this.spaces[u].transfer===Ut&&(o.r=na(o.r),o.g=na(o.g),o.b=na(o.b))),o},workingToColorSpace:function(o,l){return this.convert(o,this.workingColorSpace,l)},colorSpaceToWorking:function(o,l){return this.convert(o,l,this.workingColorSpace)},getPrimaries:function(o){return this.spaces[o].primaries},getTransfer:function(o){return o===Fr?pc:this.spaces[o].transfer},getToneMappingMode:function(o){return this.spaces[o].outputColorSpaceConfig.toneMappingMode||"standard"},getLuminanceCoefficients:function(o,l=this.workingColorSpace){return o.fromArray(this.spaces[l].luminanceCoefficients)},define:function(o){Object.assign(this.spaces,o)},_getMatrix:function(o,l,u){return o.copy(this.spaces[u].fromXYZ).multiply(this.spaces[l].toXYZ)},_getDrawingBufferColorSpace:function(o){return this.spaces[o].outputColorSpaceConfig.drawingBufferColorSpace},_getUnpackColorSpace:function(o=this.workingColorSpace){return this.spaces[o].workingColorSpaceConfig.unpackColorSpace}},e=[.64,.33,.3,.6,.15,.06],t=[.2126,.7152,.0722],s=[.3127,.329];return r.define({[hc]:{primaries:e,whitePoint:s,transfer:pc,toXYZ:pg,fromXYZ:mg,luminanceCoefficients:t,workingColorSpaceConfig:{unpackColorSpace:Jn},outputColorSpaceConfig:{drawingBufferColorSpace:Jn}},[Jn]:{primaries:e,whitePoint:s,transfer:Ut,toXYZ:pg,fromXYZ:mg,luminanceCoefficients:t,outputColorSpaceConfig:{drawingBufferColorSpace:Jn}}}),r}const Mt=Oy();function cr(r){return r<.04045?r*.0773993808:Math.pow(r*.9478672986+.0521327014,2.4)}function na(r){return r<.0031308?r*12.92:1.055*Math.pow(r,.41666)-.055}let Hs;class ky{static getDataURL(e,t="image/png"){if(/^data:/i.test(e.src)||typeof HTMLCanvasElement>"u")return e.src;let s;if(e instanceof HTMLCanvasElement)s=e;else{Hs===void 0&&(Hs=mc("canvas")),Hs.width=e.width,Hs.height=e.height;const o=Hs.getContext("2d");e instanceof ImageData?o.putImageData(e,0,0):o.drawImage(e,0,0,e.width,e.height),s=Hs}return s.toDataURL(t)}static sRGBToLinear(e){if(typeof HTMLImageElement<"u"&&e instanceof HTMLImageElement||typeof HTMLCanvasElement<"u"&&e instanceof HTMLCanvasElement||typeof ImageBitmap<"u"&&e instanceof ImageBitmap){const t=mc("canvas");t.width=e.width,t.height=e.height;const s=t.getContext("2d");s.drawImage(e,0,0,e.width,e.height);const o=s.getImageData(0,0,e.width,e.height),l=o.data;for(let u=0;u<l.length;u++)l[u]=cr(l[u]/255)*255;return s.putImageData(o,0,0),t}else if(e.data){const t=e.data.slice(0);for(let s=0;s<t.length;s++)t instanceof Uint8Array||t instanceof Uint8ClampedArray?t[s]=Math.floor(cr(t[s]/255)*255):t[s]=cr(t[s]);return{data:t,width:e.width,height:e.height}}else return ct("ImageUtils.sRGBToLinear(): Unsupported image type. No color space conversion applied."),e}}let By=0;class Jf{constructor(e=null){this.isTextureSource=!0,Object.defineProperty(this,"id",{value:By++}),this.uuid=vo(),this.data=e,this.dataReady=!0,this.version=0}getSize(e){const t=this.data;return typeof HTMLVideoElement<"u"&&t instanceof HTMLVideoElement?e.set(t.videoWidth,t.videoHeight,0):typeof VideoFrame<"u"&&t instanceof VideoFrame?e.set(t.displayWidth,t.displayHeight,0):t!==null?e.set(t.width||0,t.height||0,t.depth||0):e.set(0,0,0),e}set needsUpdate(e){e===!0&&this.version++}toJSON(e){const t=e===void 0||typeof e=="string";if(!t&&e.images[this.uuid]!==void 0)return e.images[this.uuid];const s={uuid:this.uuid,url:""},o=this.data;if(o!==null){let l;if(Array.isArray(o)){l=[];for(let u=0,f=o.length;u<f;u++)o[u].isDataTexture?l.push(fd(o[u].image)):l.push(fd(o[u]))}else l=fd(o);s.url=l}return t||(e.images[this.uuid]=s),s}}function fd(r){return typeof HTMLImageElement<"u"&&r instanceof HTMLImageElement||typeof HTMLCanvasElement<"u"&&r instanceof HTMLCanvasElement||typeof ImageBitmap<"u"&&r instanceof ImageBitmap?ky.getDataURL(r):r.data?{data:Array.from(r.data),width:r.width,height:r.height,type:r.data.constructor.name}:(ct("Texture: Unable to serialize Texture."),{})}let zy=0;const hd=new he;class Fn extends ms{constructor(e=Fn.DEFAULT_IMAGE,t=Fn.DEFAULT_MAPPING,s=ar,o=ar,l=Vn,u=aa,f=Bi,p=Qn,m=Fn.DEFAULT_ANISOTROPY,g=Fr){super(),this.isTexture=!0,Object.defineProperty(this,"id",{value:zy++}),this.uuid=vo(),this.name="",this.source=new Jf(e),this.mipmaps=[],this.mapping=t,this.channel=0,this.wrapS=s,this.wrapT=o,this.magFilter=l,this.minFilter=u,this.anisotropy=m,this.format=f,this.internalFormat=null,this.type=p,this.offset=new xt(0,0),this.repeat=new xt(1,1),this.center=new xt(0,0),this.rotation=0,this.matrixAutoUpdate=!0,this.matrix=new dt,this.generateMipmaps=!0,this.mipmapsAutoUpdate=!0,this.premultiplyAlpha=!1,this.flipY=!0,this.unpackAlignment=4,this.colorSpace=g,this.userData={},this.updateRanges=[],this.version=0,this.onUpdate=null,this.renderTarget=null,this.isRenderTargetTexture=!1,this.isArrayTexture=!!(e&&e.depth&&e.depth>1),this.pmremVersion=0,this.isPMREMTexture=!1,this.normalized=!1}get width(){return this.source.getSize(hd).x}get height(){return this.source.getSize(hd).y}get depth(){return this.source.getSize(hd).z}get image(){return this.source.data}set image(e){this.source.data=e}updateMatrix(){this.matrix.setUvTransform(this.offset.x,this.offset.y,this.repeat.x,this.repeat.y,this.rotation,this.center.x,this.center.y)}addUpdateRange(e,t){this.updateRanges.push({start:e,count:t})}clearUpdateRanges(){this.updateRanges.length=0}clone(){return new this.constructor().copy(this)}copy(e){return this.name=e.name,this.source=e.source,this.mipmaps=e.mipmaps.slice(0),this.mapping=e.mapping,this.channel=e.channel,this.wrapS=e.wrapS,this.wrapT=e.wrapT,this.magFilter=e.magFilter,this.minFilter=e.minFilter,this.anisotropy=e.anisotropy,this.format=e.format,this.internalFormat=e.internalFormat,this.type=e.type,this.normalized=e.normalized,this.offset.copy(e.offset),this.repeat.copy(e.repeat),this.center.copy(e.center),this.rotation=e.rotation,this.matrixAutoUpdate=e.matrixAutoUpdate,this.matrix.copy(e.matrix),this.generateMipmaps=e.generateMipmaps,this.mipmapsAutoUpdate=e.mipmapsAutoUpdate,this.premultiplyAlpha=e.premultiplyAlpha,this.flipY=e.flipY,this.unpackAlignment=e.unpackAlignment,this.colorSpace=e.colorSpace,this.renderTarget=e.renderTarget,this.isRenderTargetTexture=e.isRenderTargetTexture,this.isPMREMTexture=e.isPMREMTexture,this.isArrayTexture=e.isArrayTexture,this.userData=JSON.parse(JSON.stringify(e.userData)),this.needsUpdate=!0,this}setValues(e){for(const t in e){const s=e[t];if(s===void 0){ct(`Texture.setValues(): parameter '${t}' has value of undefined.`);continue}const o=this[t];if(o===void 0){ct(`Texture.setValues(): property '${t}' does not exist.`);continue}o&&s&&o.isVector2&&s.isVector2||o&&s&&o.isVector3&&s.isVector3||o&&s&&o.isMatrix3&&s.isMatrix3?o.copy(s):this[t]=s}}toJSON(e){const t=e===void 0||typeof e=="string";if(!t&&e.textures[this.uuid]!==void 0)return e.textures[this.uuid];const s={metadata:{version:4.7,type:"Texture",generator:"Texture.toJSON"},uuid:this.uuid,name:this.name,image:this.source.toJSON(e).uuid,mapping:this.mapping,channel:this.channel,repeat:[this.repeat.x,this.repeat.y],offset:[this.offset.x,this.offset.y],center:[this.center.x,this.center.y],rotation:this.rotation,wrap:[this.wrapS,this.wrapT],format:this.format,internalFormat:this.internalFormat,type:this.type,normalized:this.normalized,colorSpace:this.colorSpace,minFilter:this.minFilter,magFilter:this.magFilter,anisotropy:this.anisotropy,flipY:this.flipY,generateMipmaps:this.generateMipmaps,mipmapsAutoUpdate:this.mipmapsAutoUpdate,premultiplyAlpha:this.premultiplyAlpha,unpackAlignment:this.unpackAlignment};return Object.keys(this.userData).length>0&&(s.userData=this.userData),t||(e.textures[this.uuid]=s),s}dispose(){this.dispatchEvent({type:"dispose"})}transformUv(e){if(this.mapping!==zv)return e;if(e.applyMatrix3(this.matrix),e.x<0||e.x>1)switch(this.wrapS){case Yd:e.x=e.x-Math.floor(e.x);break;case ar:e.x=e.x<0?0:1;break;case Kd:Math.abs(Math.floor(e.x)%2)===1?e.x=Math.ceil(e.x)-e.x:e.x=e.x-Math.floor(e.x);break}if(e.y<0||e.y>1)switch(this.wrapT){case Yd:e.y=e.y-Math.floor(e.y);break;case ar:e.y=e.y<0?0:1;break;case Kd:Math.abs(Math.floor(e.y)%2)===1?e.y=Math.ceil(e.y)-e.y:e.y=e.y-Math.floor(e.y);break}return this.flipY&&(e.y=1-e.y),e}set needsUpdate(e){e===!0&&(this.version++,this.source.needsUpdate=!0)}set needsPMREMUpdate(e){e===!0&&this.pmremVersion++}}Fn.DEFAULT_IMAGE=null;Fn.DEFAULT_MAPPING=zv;Fn.DEFAULT_ANISOTROPY=1;const oh=class oh{constructor(e=0,t=0,s=0,o=1){this.x=e,this.y=t,this.z=s,this.w=o}get width(){return this.z}set width(e){this.z=e}get height(){return this.w}set height(e){this.w=e}set(e,t,s,o){return this.x=e,this.y=t,this.z=s,this.w=o,this}setScalar(e){return this.x=e,this.y=e,this.z=e,this.w=e,this}setX(e){return this.x=e,this}setY(e){return this.y=e,this}setZ(e){return this.z=e,this}setW(e){return this.w=e,this}setComponent(e,t){switch(e){case 0:this.x=t;break;case 1:this.y=t;break;case 2:this.z=t;break;case 3:this.w=t;break;default:throw new Error("THREE.Vector4: index is out of range: "+e)}return this}getComponent(e){switch(e){case 0:return this.x;case 1:return this.y;case 2:return this.z;case 3:return this.w;default:throw new Error("THREE.Vector4: index is out of range: "+e)}}clone(){return new this.constructor(this.x,this.y,this.z,this.w)}copy(e){return this.x=e.x,this.y=e.y,this.z=e.z,this.w=e.w!==void 0?e.w:1,this}add(e){return this.x+=e.x,this.y+=e.y,this.z+=e.z,this.w+=e.w,this}addScalar(e){return this.x+=e,this.y+=e,this.z+=e,this.w+=e,this}addVectors(e,t){return this.x=e.x+t.x,this.y=e.y+t.y,this.z=e.z+t.z,this.w=e.w+t.w,this}addScaledVector(e,t){return this.x+=e.x*t,this.y+=e.y*t,this.z+=e.z*t,this.w+=e.w*t,this}sub(e){return this.x-=e.x,this.y-=e.y,this.z-=e.z,this.w-=e.w,this}subScalar(e){return this.x-=e,this.y-=e,this.z-=e,this.w-=e,this}subVectors(e,t){return this.x=e.x-t.x,this.y=e.y-t.y,this.z=e.z-t.z,this.w=e.w-t.w,this}multiply(e){return this.x*=e.x,this.y*=e.y,this.z*=e.z,this.w*=e.w,this}multiplyScalar(e){return this.x*=e,this.y*=e,this.z*=e,this.w*=e,this}applyMatrix4(e){const t=this.x,s=this.y,o=this.z,l=this.w,u=e.elements;return this.x=u[0]*t+u[4]*s+u[8]*o+u[12]*l,this.y=u[1]*t+u[5]*s+u[9]*o+u[13]*l,this.z=u[2]*t+u[6]*s+u[10]*o+u[14]*l,this.w=u[3]*t+u[7]*s+u[11]*o+u[15]*l,this}divide(e){return this.x/=e.x,this.y/=e.y,this.z/=e.z,this.w/=e.w,this}divideScalar(e){return this.multiplyScalar(1/e)}setAxisAngleFromQuaternion(e){const t=yt(e.w,-1,1);this.w=2*Math.acos(t);const s=Math.sqrt(1-t*t);return s<1e-4?(this.x=1,this.y=0,this.z=0):(this.x=e.x/s,this.y=e.y/s,this.z=e.z/s),this}setAxisAngleFromRotationMatrix(e){let t,s,o,l;const p=e.elements,m=p[0],g=p[4],x=p[8],_=p[1],w=p[5],E=p[9],A=p[2],S=p[6],y=p[10];if(Math.abs(g-_)<.01&&Math.abs(x-A)<.01&&Math.abs(E-S)<.01){if(Math.abs(g+_)<.1&&Math.abs(x+A)<.1&&Math.abs(E+S)<.1&&Math.abs(m+w+y-3)<.1)return this.set(1,0,0,0),this;t=Math.PI;const U=(m+1)/2,I=(w+1)/2,k=(y+1)/2,N=(g+_)/4,M=(x+A)/4,C=(E+S)/4;return U>I&&U>k?U<.01?(s=0,o=.707106781,l=.707106781):(s=Math.sqrt(U),o=N/s,l=M/s):I>k?I<.01?(s=.707106781,o=0,l=.707106781):(o=Math.sqrt(I),s=N/o,l=C/o):k<.01?(s=.707106781,o=.707106781,l=0):(l=Math.sqrt(k),s=M/l,o=C/l),this.set(s,o,l,t),this}let P=Math.sqrt((S-E)*(S-E)+(x-A)*(x-A)+(_-g)*(_-g));return Math.abs(P)<.001&&(P=1),this.x=(S-E)/P,this.y=(x-A)/P,this.z=(_-g)/P,this.w=Math.acos((m+w+y-1)/2),this}setFromMatrixPosition(e){const t=e.elements;return this.x=t[12],this.y=t[13],this.z=t[14],this.w=t[15],this}min(e){return this.x=Math.min(this.x,e.x),this.y=Math.min(this.y,e.y),this.z=Math.min(this.z,e.z),this.w=Math.min(this.w,e.w),this}max(e){return this.x=Math.max(this.x,e.x),this.y=Math.max(this.y,e.y),this.z=Math.max(this.z,e.z),this.w=Math.max(this.w,e.w),this}clamp(e,t){return this.x=yt(this.x,e.x,t.x),this.y=yt(this.y,e.y,t.y),this.z=yt(this.z,e.z,t.z),this.w=yt(this.w,e.w,t.w),this}clampScalar(e,t){return this.x=yt(this.x,e,t),this.y=yt(this.y,e,t),this.z=yt(this.z,e,t),this.w=yt(this.w,e,t),this}clampLength(e,t){const s=this.length();return this.divideScalar(s||1).multiplyScalar(yt(s,e,t))}floor(){return this.x=Math.floor(this.x),this.y=Math.floor(this.y),this.z=Math.floor(this.z),this.w=Math.floor(this.w),this}ceil(){return this.x=Math.ceil(this.x),this.y=Math.ceil(this.y),this.z=Math.ceil(this.z),this.w=Math.ceil(this.w),this}round(){return this.x=Math.round(this.x),this.y=Math.round(this.y),this.z=Math.round(this.z),this.w=Math.round(this.w),this}roundToZero(){return this.x=Math.trunc(this.x),this.y=Math.trunc(this.y),this.z=Math.trunc(this.z),this.w=Math.trunc(this.w),this}negate(){return this.x=-this.x,this.y=-this.y,this.z=-this.z,this.w=-this.w,this}dot(e){return this.x*e.x+this.y*e.y+this.z*e.z+this.w*e.w}lengthSq(){return this.x*this.x+this.y*this.y+this.z*this.z+this.w*this.w}length(){return Math.sqrt(this.x*this.x+this.y*this.y+this.z*this.z+this.w*this.w)}manhattanLength(){return Math.abs(this.x)+Math.abs(this.y)+Math.abs(this.z)+Math.abs(this.w)}normalize(){return this.divideScalar(this.length()||1)}setLength(e){return this.normalize().multiplyScalar(e)}lerp(e,t){return this.x+=(e.x-this.x)*t,this.y+=(e.y-this.y)*t,this.z+=(e.z-this.z)*t,this.w+=(e.w-this.w)*t,this}lerpVectors(e,t,s){return this.x=e.x+(t.x-e.x)*s,this.y=e.y+(t.y-e.y)*s,this.z=e.z+(t.z-e.z)*s,this.w=e.w+(t.w-e.w)*s,this}equals(e){return e.x===this.x&&e.y===this.y&&e.z===this.z&&e.w===this.w}fromArray(e,t=0){return this.x=e[t],this.y=e[t+1],this.z=e[t+2],this.w=e[t+3],this}toArray(e=[],t=0){return e[t]=this.x,e[t+1]=this.y,e[t+2]=this.z,e[t+3]=this.w,e}fromBufferAttribute(e,t){return this.x=e.getX(t),this.y=e.getY(t),this.z=e.getZ(t),this.w=e.getW(t),this}random(){return this.x=Math.random(),this.y=Math.random(),this.z=Math.random(),this.w=Math.random(),this}*[Symbol.iterator](){yield this.x,yield this.y,yield this.z,yield this.w}};oh.prototype.isVector4=!0;let Wt=oh;class Hy extends ms{constructor(e=1,t=1,s={}){super(),s=Object.assign({generateMipmaps:!1,internalFormat:null,minFilter:Vn,depthBuffer:!0,stencilBuffer:!1,resolveColorBuffer:!0,resolveDepthBuffer:!0,resolveStencilBuffer:!0,storeMultisampledColorBuffer:!0,storeMultisampledDepthBuffer:!0,storeMultisampledStencilBuffer:!0,depthTexture:null,samples:0,count:1,depth:1,multiview:!1,useArrayDepthTexture:!1},s),this.isRenderTarget=!0,this.width=e,this.height=t,this.depth=s.depth,this.scissor=new Wt(0,0,e,t),this.scissorTest=!1,this.viewport=new Wt(0,0,e,t),this.textures=[];const o=s.count;for(let l=0;l<o;l++)this.textures[l]=new Fn({width:e,height:t,depth:s.depth}),this.textures[l].isRenderTargetTexture=!0,this.textures[l].renderTarget=this;this._setTextureOptions(s),this.depthBuffer=s.depthBuffer,this.stencilBuffer=s.stencilBuffer,this.resolveColorBuffer=s.resolveColorBuffer,this.resolveDepthBuffer=s.resolveDepthBuffer,this.resolveStencilBuffer=s.resolveStencilBuffer,this.storeMultisampledColorBuffer=s.storeMultisampledColorBuffer,this.storeMultisampledDepthBuffer=s.storeMultisampledDepthBuffer,this.storeMultisampledStencilBuffer=s.storeMultisampledStencilBuffer,this._depthTexture=null,this.depthTexture=s.depthTexture,this.samples=s.samples,this.multiview=s.multiview,this.useArrayDepthTexture=s.useArrayDepthTexture}_setTextureOptions(e={}){const t={minFilter:Vn,generateMipmaps:!1,flipY:!1,internalFormat:null};e.mapping!==void 0&&(t.mapping=e.mapping),e.wrapS!==void 0&&(t.wrapS=e.wrapS),e.wrapT!==void 0&&(t.wrapT=e.wrapT),e.wrapR!==void 0&&(t.wrapR=e.wrapR),e.magFilter!==void 0&&(t.magFilter=e.magFilter),e.minFilter!==void 0&&(t.minFilter=e.minFilter),e.format!==void 0&&(t.format=e.format),e.type!==void 0&&(t.type=e.type),e.anisotropy!==void 0&&(t.anisotropy=e.anisotropy),e.colorSpace!==void 0&&(t.colorSpace=e.colorSpace),e.flipY!==void 0&&(t.flipY=e.flipY),e.generateMipmaps!==void 0&&(t.generateMipmaps=e.generateMipmaps),e.mipmapsAutoUpdate!==void 0&&(t.mipmapsAutoUpdate=e.mipmapsAutoUpdate),e.internalFormat!==void 0&&(t.internalFormat=e.internalFormat);for(let s=0;s<this.textures.length;s++)this.textures[s].setValues(t)}get texture(){return this.textures[0]}set texture(e){this.textures[0]=e}set depthTexture(e){this._depthTexture!==null&&this._depthTexture.renderTarget===this&&(this._depthTexture.renderTarget=null),e!==null&&e.renderTarget===null&&(e.renderTarget=this),this._depthTexture=e}get depthTexture(){return this._depthTexture}setSize(e,t,s=1){if(this.width!==e||this.height!==t||this.depth!==s){this.width=e,this.height=t,this.depth=s;for(let l=0,u=this.textures.length;l<u;l++){const f=this.textures[l],p=f.images?f.images[0]:f.image;p.width=e,p.height=t,p.depth=s,f.isData3DTexture!==!0&&(f.isArrayTexture=p.depth>1)}const o=this._depthTexture;this.textures.length===0&&o!==null&&o.renderTarget===this&&(o.image.width=e,o.image.height=t,o.image.depth=s),this.dispose()}this.viewport.set(0,0,e,t),this.scissor.set(0,0,e,t)}clone(){return new this.constructor().copy(this)}copy(e){this.width=e.width,this.height=e.height,this.depth=e.depth,this.scissor.copy(e.scissor),this.scissorTest=e.scissorTest,this.viewport.copy(e.viewport),this.textures.length=0;for(let t=0,s=e.textures.length;t<s;t++){this.textures[t]=e.textures[t].clone(),this.textures[t].isRenderTargetTexture=!0,this.textures[t].renderTarget=this;const o=Object.assign({},e.textures[t].image);this.textures[t].source=new Jf(o)}if(this.depthBuffer=e.depthBuffer,this.stencilBuffer=e.stencilBuffer,this.resolveColorBuffer=e.resolveColorBuffer,this.resolveDepthBuffer=e.resolveDepthBuffer,this.resolveStencilBuffer=e.resolveStencilBuffer,this.storeMultisampledColorBuffer=e.storeMultisampledColorBuffer,this.storeMultisampledDepthBuffer=e.storeMultisampledDepthBuffer,this.storeMultisampledStencilBuffer=e.storeMultisampledStencilBuffer,e.depthTexture!==null)if(e.depthTexture.renderTarget===e){const t=e.depthTexture.clone();t.renderTarget=null,this.depthTexture=t}else this.depthTexture=e.depthTexture;else this.depthTexture=null;return this.samples=e.samples,this.multiview=e.multiview,this.useArrayDepthTexture=e.useArrayDepthTexture,this}dispose(){this.dispatchEvent({type:"dispose"})}}class Hi extends Hy{constructor(e=1,t=1,s={}){super(e,t,s),this.isWebGLRenderTarget=!0}}class Jv extends Fn{constructor(e=null,t=1,s=1,o=1){super(null),this.isDataArrayTexture=!0,this.image={data:e,width:t,height:s,depth:o},this.magFilter=tn,this.minFilter=tn,this.wrapR=ar,this.generateMipmaps=!1,this.flipY=!1,this.unpackAlignment=1,this.layerUpdates=new Set}copy(e){return super.copy(e),this.wrapR=e.wrapR,this}addLayerUpdate(e){this.layerUpdates.add(e)}clearLayerUpdates(){this.layerUpdates.clear()}}class Gy extends Fn{constructor(e=null,t=1,s=1,o=1){super(null),this.isData3DTexture=!0,this.image={data:e,width:t,height:s,depth:o},this.magFilter=tn,this.minFilter=tn,this.wrapR=ar,this.generateMipmaps=!1,this.flipY=!1,this.unpackAlignment=1}copy(e){return super.copy(e),this.wrapR=e.wrapR,this}}const _c=class _c{constructor(e,t,s,o,l,u,f,p,m,g,x,_,w,E,A,S){this.elements=[1,0,0,0,0,1,0,0,0,0,1,0,0,0,0,1],e!==void 0&&this.set(e,t,s,o,l,u,f,p,m,g,x,_,w,E,A,S)}set(e,t,s,o,l,u,f,p,m,g,x,_,w,E,A,S){const y=this.elements;return y[0]=e,y[4]=t,y[8]=s,y[12]=o,y[1]=l,y[5]=u,y[9]=f,y[13]=p,y[2]=m,y[6]=g,y[10]=x,y[14]=_,y[3]=w,y[7]=E,y[11]=A,y[15]=S,this}identity(){return this.set(1,0,0,0,0,1,0,0,0,0,1,0,0,0,0,1),this}clone(){return new _c().fromArray(this.elements)}copy(e){const t=this.elements,s=e.elements;return t[0]=s[0],t[1]=s[1],t[2]=s[2],t[3]=s[3],t[4]=s[4],t[5]=s[5],t[6]=s[6],t[7]=s[7],t[8]=s[8],t[9]=s[9],t[10]=s[10],t[11]=s[11],t[12]=s[12],t[13]=s[13],t[14]=s[14],t[15]=s[15],this}copyPosition(e){const t=this.elements,s=e.elements;return t[12]=s[12],t[13]=s[13],t[14]=s[14],this}setFromMatrix3(e){const t=e.elements;return this.set(t[0],t[3],t[6],0,t[1],t[4],t[7],0,t[2],t[5],t[8],0,0,0,0,1),this}extractBasis(e,t,s){return this.determinantAffine()===0?(e.set(1,0,0),t.set(0,1,0),s.set(0,0,1),this):(e.setFromMatrixColumn(this,0),t.setFromMatrixColumn(this,1),s.setFromMatrixColumn(this,2),this)}makeBasis(e,t,s){return this.set(e.x,t.x,s.x,0,e.y,t.y,s.y,0,e.z,t.z,s.z,0,0,0,0,1),this}extractRotation(e){if(e.determinantAffine()===0)return this.identity();const t=this.elements,s=e.elements,o=1/Gs.setFromMatrixColumn(e,0).length(),l=1/Gs.setFromMatrixColumn(e,1).length(),u=1/Gs.setFromMatrixColumn(e,2).length();return t[0]=s[0]*o,t[1]=s[1]*o,t[2]=s[2]*o,t[3]=0,t[4]=s[4]*l,t[5]=s[5]*l,t[6]=s[6]*l,t[7]=0,t[8]=s[8]*u,t[9]=s[9]*u,t[10]=s[10]*u,t[11]=0,t[12]=0,t[13]=0,t[14]=0,t[15]=1,this}makeRotationFromEuler(e){const t=this.elements,s=e.x,o=e.y,l=e.z,u=Math.cos(s),f=Math.sin(s),p=Math.cos(o),m=Math.sin(o),g=Math.cos(l),x=Math.sin(l);if(e.order==="XYZ"){const _=u*g,w=u*x,E=f*g,A=f*x;t[0]=p*g,t[4]=-p*x,t[8]=m,t[1]=w+E*m,t[5]=_-A*m,t[9]=-f*p,t[2]=A-_*m,t[6]=E+w*m,t[10]=u*p}else if(e.order==="YXZ"){const _=p*g,w=p*x,E=m*g,A=m*x;t[0]=_+A*f,t[4]=E*f-w,t[8]=u*m,t[1]=u*x,t[5]=u*g,t[9]=-f,t[2]=w*f-E,t[6]=A+_*f,t[10]=u*p}else if(e.order==="ZXY"){const _=p*g,w=p*x,E=m*g,A=m*x;t[0]=_-A*f,t[4]=-u*x,t[8]=E+w*f,t[1]=w+E*f,t[5]=u*g,t[9]=A-_*f,t[2]=-u*m,t[6]=f,t[10]=u*p}else if(e.order==="ZYX"){const _=u*g,w=u*x,E=f*g,A=f*x;t[0]=p*g,t[4]=E*m-w,t[8]=_*m+A,t[1]=p*x,t[5]=A*m+_,t[9]=w*m-E,t[2]=-m,t[6]=f*p,t[10]=u*p}else if(e.order==="YZX"){const _=u*p,w=u*m,E=f*p,A=f*m;t[0]=p*g,t[4]=A-_*x,t[8]=E*x+w,t[1]=x,t[5]=u*g,t[9]=-f*g,t[2]=-m*g,t[6]=w*x+E,t[10]=_-A*x}else if(e.order==="XZY"){const _=u*p,w=u*m,E=f*p,A=f*m;t[0]=p*g,t[4]=-x,t[8]=m*g,t[1]=_*x+A,t[5]=u*g,t[9]=w*x-E,t[2]=E*x-w,t[6]=f*g,t[10]=A*x+_}return t[3]=0,t[7]=0,t[11]=0,t[12]=0,t[13]=0,t[14]=0,t[15]=1,this}makeRotationFromQuaternion(e){return this.compose(Vy,e,Wy)}lookAt(e,t,s){const o=this.elements;return Kn.subVectors(e,t),Kn.lengthSq()===0&&(Kn.z=1),Kn.normalize(),Pr.crossVectors(s,Kn),Pr.lengthSq()===0&&(Math.abs(s.z)===1?Kn.x+=1e-4:Kn.z+=1e-4,Kn.normalize(),Pr.crossVectors(s,Kn)),Pr.normalize(),Cl.crossVectors(Kn,Pr),o[0]=Pr.x,o[4]=Cl.x,o[8]=Kn.x,o[1]=Pr.y,o[5]=Cl.y,o[9]=Kn.y,o[2]=Pr.z,o[6]=Cl.z,o[10]=Kn.z,this}multiply(e){return this.multiplyMatrices(this,e)}premultiply(e){return this.multiplyMatrices(e,this)}multiplyMatrices(e,t){const s=e.elements,o=t.elements,l=this.elements,u=s[0],f=s[4],p=s[8],m=s[12],g=s[1],x=s[5],_=s[9],w=s[13],E=s[2],A=s[6],S=s[10],y=s[14],P=s[3],U=s[7],I=s[11],k=s[15],N=o[0],M=o[4],C=o[8],X=o[12],O=o[1],L=o[5],W=o[9],V=o[13],Z=o[2],re=o[6],ue=o[10],ne=o[14],J=o[3],$=o[7],B=o[11],F=o[15];return l[0]=u*N+f*O+p*Z+m*J,l[4]=u*M+f*L+p*re+m*$,l[8]=u*C+f*W+p*ue+m*B,l[12]=u*X+f*V+p*ne+m*F,l[1]=g*N+x*O+_*Z+w*J,l[5]=g*M+x*L+_*re+w*$,l[9]=g*C+x*W+_*ue+w*B,l[13]=g*X+x*V+_*ne+w*F,l[2]=E*N+A*O+S*Z+y*J,l[6]=E*M+A*L+S*re+y*$,l[10]=E*C+A*W+S*ue+y*B,l[14]=E*X+A*V+S*ne+y*F,l[3]=P*N+U*O+I*Z+k*J,l[7]=P*M+U*L+I*re+k*$,l[11]=P*C+U*W+I*ue+k*B,l[15]=P*X+U*V+I*ne+k*F,this}multiplyScalar(e){const t=this.elements;return t[0]*=e,t[4]*=e,t[8]*=e,t[12]*=e,t[1]*=e,t[5]*=e,t[9]*=e,t[13]*=e,t[2]*=e,t[6]*=e,t[10]*=e,t[14]*=e,t[3]*=e,t[7]*=e,t[11]*=e,t[15]*=e,this}determinant(){const e=this.elements,t=e[0],s=e[4],o=e[8],l=e[12],u=e[1],f=e[5],p=e[9],m=e[13],g=e[2],x=e[6],_=e[10],w=e[14],E=e[3],A=e[7],S=e[11],y=e[15],P=p*w-m*_,U=f*w-m*x,I=f*_-p*x,k=u*w-m*g,N=u*_-p*g,M=u*x-f*g;return t*(A*P-S*U+y*I)-s*(E*P-S*k+y*N)+o*(E*U-A*k+y*M)-l*(E*I-A*N+S*M)}determinantAffine(){const e=this.elements,t=e[0],s=e[4],o=e[8],l=e[1],u=e[5],f=e[9],p=e[2],m=e[6],g=e[10];return t*(u*g-f*m)-s*(l*g-f*p)+o*(l*m-u*p)}transpose(){const e=this.elements;let t;return t=e[1],e[1]=e[4],e[4]=t,t=e[2],e[2]=e[8],e[8]=t,t=e[6],e[6]=e[9],e[9]=t,t=e[3],e[3]=e[12],e[12]=t,t=e[7],e[7]=e[13],e[13]=t,t=e[11],e[11]=e[14],e[14]=t,this}setPosition(e,t,s){const o=this.elements;return e.isVector3?(o[12]=e.x,o[13]=e.y,o[14]=e.z):(o[12]=e,o[13]=t,o[14]=s),this}invert(){const e=this.elements,t=e[0],s=e[1],o=e[2],l=e[3],u=e[4],f=e[5],p=e[6],m=e[7],g=e[8],x=e[9],_=e[10],w=e[11],E=e[12],A=e[13],S=e[14],y=e[15],P=t*f-s*u,U=t*p-o*u,I=t*m-l*u,k=s*p-o*f,N=s*m-l*f,M=o*m-l*p,C=g*A-x*E,X=g*S-_*E,O=g*y-w*E,L=x*S-_*A,W=x*y-w*A,V=_*y-w*S,Z=P*V-U*W+I*L+k*O-N*X+M*C;if(Z===0)return this.set(0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0);const re=1/Z;return e[0]=(f*V-p*W+m*L)*re,e[1]=(o*W-s*V-l*L)*re,e[2]=(A*M-S*N+y*k)*re,e[3]=(_*N-x*M-w*k)*re,e[4]=(p*O-u*V-m*X)*re,e[5]=(t*V-o*O+l*X)*re,e[6]=(S*I-E*M-y*U)*re,e[7]=(g*M-_*I+w*U)*re,e[8]=(u*W-f*O+m*C)*re,e[9]=(s*O-t*W-l*C)*re,e[10]=(E*N-A*I+y*P)*re,e[11]=(x*I-g*N-w*P)*re,e[12]=(f*X-u*L-p*C)*re,e[13]=(t*L-s*X+o*C)*re,e[14]=(A*U-E*k-S*P)*re,e[15]=(g*k-x*U+_*P)*re,this}scale(e){const t=this.elements,s=e.x,o=e.y,l=e.z;return t[0]*=s,t[4]*=o,t[8]*=l,t[1]*=s,t[5]*=o,t[9]*=l,t[2]*=s,t[6]*=o,t[10]*=l,t[3]*=s,t[7]*=o,t[11]*=l,this}getMaxScaleOnAxis(){const e=this.elements,t=e[0]*e[0]+e[1]*e[1]+e[2]*e[2],s=e[4]*e[4]+e[5]*e[5]+e[6]*e[6],o=e[8]*e[8]+e[9]*e[9]+e[10]*e[10];return Math.sqrt(Math.max(t,s,o))}makeTranslation(e,t,s){return e.isVector3?this.set(1,0,0,e.x,0,1,0,e.y,0,0,1,e.z,0,0,0,1):this.set(1,0,0,e,0,1,0,t,0,0,1,s,0,0,0,1),this}makeRotationX(e){const t=Math.cos(e),s=Math.sin(e);return this.set(1,0,0,0,0,t,-s,0,0,s,t,0,0,0,0,1),this}makeRotationY(e){const t=Math.cos(e),s=Math.sin(e);return this.set(t,0,s,0,0,1,0,0,-s,0,t,0,0,0,0,1),this}makeRotationZ(e){const t=Math.cos(e),s=Math.sin(e);return this.set(t,-s,0,0,s,t,0,0,0,0,1,0,0,0,0,1),this}makeRotationAxis(e,t){const s=Math.cos(t),o=Math.sin(t),l=1-s,u=e.x,f=e.y,p=e.z,m=l*u,g=l*f;return this.set(m*u+s,m*f-o*p,m*p+o*f,0,m*f+o*p,g*f+s,g*p-o*u,0,m*p-o*f,g*p+o*u,l*p*p+s,0,0,0,0,1),this}makeScale(e,t,s){return this.set(e,0,0,0,0,t,0,0,0,0,s,0,0,0,0,1),this}makeShear(e,t,s,o,l,u){return this.set(1,s,l,0,e,1,u,0,t,o,1,0,0,0,0,1),this}compose(e,t,s){const o=this.elements,l=t._x,u=t._y,f=t._z,p=t._w,m=l+l,g=u+u,x=f+f,_=l*m,w=l*g,E=l*x,A=u*g,S=u*x,y=f*x,P=p*m,U=p*g,I=p*x,k=s.x,N=s.y,M=s.z;return o[0]=(1-(A+y))*k,o[1]=(w+I)*k,o[2]=(E-U)*k,o[3]=0,o[4]=(w-I)*N,o[5]=(1-(_+y))*N,o[6]=(S+P)*N,o[7]=0,o[8]=(E+U)*M,o[9]=(S-P)*M,o[10]=(1-(_+A))*M,o[11]=0,o[12]=e.x,o[13]=e.y,o[14]=e.z,o[15]=1,this}decompose(e,t,s){const o=this.elements;e.x=o[12],e.y=o[13],e.z=o[14];const l=this.determinantAffine();if(l===0)return s.set(1,1,1),t.identity(),this;let u=Gs.set(o[0],o[1],o[2]).length();const f=Gs.set(o[4],o[5],o[6]).length(),p=Gs.set(o[8],o[9],o[10]).length();l<0&&(u=-u),mi.copy(this);const m=1/u,g=1/f,x=1/p;return mi.elements[0]*=m,mi.elements[1]*=m,mi.elements[2]*=m,mi.elements[4]*=g,mi.elements[5]*=g,mi.elements[6]*=g,mi.elements[8]*=x,mi.elements[9]*=x,mi.elements[10]*=x,t.setFromRotationMatrix(mi),s.x=u,s.y=f,s.z=p,this}makePerspective(e,t,s,o,l,u,f=Mi,p=!1){const m=this.elements,g=2*l/(t-e),x=2*l/(s-o),_=(t+e)/(t-e),w=(s+o)/(s-o);let E,A;if(p)E=l/(u-l),A=u*l/(u-l);else if(f===Mi)E=-(u+l)/(u-l),A=-2*u*l/(u-l);else if(f===po)E=-u/(u-l),A=-u*l/(u-l);else throw new Error("THREE.Matrix4.makePerspective(): Invalid coordinate system: "+f);return m[0]=g,m[4]=0,m[8]=_,m[12]=0,m[1]=0,m[5]=x,m[9]=w,m[13]=0,m[2]=0,m[6]=0,m[10]=E,m[14]=A,m[3]=0,m[7]=0,m[11]=-1,m[15]=0,this}makeOrthographic(e,t,s,o,l,u,f=Mi,p=!1){const m=this.elements,g=2/(t-e),x=2/(s-o),_=-(t+e)/(t-e),w=-(s+o)/(s-o);let E,A;if(p)E=1/(u-l),A=u/(u-l);else if(f===Mi)E=-2/(u-l),A=-(u+l)/(u-l);else if(f===po)E=-1/(u-l),A=-l/(u-l);else throw new Error("THREE.Matrix4.makeOrthographic(): Invalid coordinate system: "+f);return m[0]=g,m[4]=0,m[8]=0,m[12]=_,m[1]=0,m[5]=x,m[9]=0,m[13]=w,m[2]=0,m[6]=0,m[10]=E,m[14]=A,m[3]=0,m[7]=0,m[11]=0,m[15]=1,this}equals(e){const t=this.elements,s=e.elements;for(let o=0;o<16;o++)if(t[o]!==s[o])return!1;return!0}fromArray(e,t=0){for(let s=0;s<16;s++)this.elements[s]=e[s+t];return this}toArray(e=[],t=0){const s=this.elements;return e[t]=s[0],e[t+1]=s[1],e[t+2]=s[2],e[t+3]=s[3],e[t+4]=s[4],e[t+5]=s[5],e[t+6]=s[6],e[t+7]=s[7],e[t+8]=s[8],e[t+9]=s[9],e[t+10]=s[10],e[t+11]=s[11],e[t+12]=s[12],e[t+13]=s[13],e[t+14]=s[14],e[t+15]=s[15],e}};_c.prototype.isMatrix4=!0;let Zt=_c;const Gs=new he,mi=new Zt,Vy=new he(0,0,0),Wy=new he(1,1,1),Pr=new he,Cl=new he,Kn=new he,gg=new Zt,vg=new fa;class Br{constructor(e=0,t=0,s=0,o=Br.DEFAULT_ORDER){this.isEuler=!0,this._x=e,this._y=t,this._z=s,this._order=o}get x(){return this._x}set x(e){this._x=e,this._onChangeCallback()}get y(){return this._y}set y(e){this._y=e,this._onChangeCallback()}get z(){return this._z}set z(e){this._z=e,this._onChangeCallback()}get order(){return this._order}set order(e){this._order=e,this._onChangeCallback()}set(e,t,s,o=this._order){return this._x=e,this._y=t,this._z=s,this._order=o,this._onChangeCallback(),this}clone(){return new this.constructor(this._x,this._y,this._z,this._order)}copy(e){return this._x=e._x,this._y=e._y,this._z=e._z,this._order=e._order,this._onChangeCallback(),this}setFromRotationMatrix(e,t=this._order,s=!0){const o=e.elements,l=o[0],u=o[4],f=o[8],p=o[1],m=o[5],g=o[9],x=o[2],_=o[6],w=o[10];switch(t){case"XYZ":this._y=Math.asin(yt(f,-1,1)),Math.abs(f)<.9999999?(this._x=Math.atan2(-g,w),this._z=Math.atan2(-u,l)):(this._x=Math.atan2(_,m),this._z=0);break;case"YXZ":this._x=Math.asin(-yt(g,-1,1)),Math.abs(g)<.9999999?(this._y=Math.atan2(f,w),this._z=Math.atan2(p,m)):(this._y=Math.atan2(-x,l),this._z=0);break;case"ZXY":this._x=Math.asin(yt(_,-1,1)),Math.abs(_)<.9999999?(this._y=Math.atan2(-x,w),this._z=Math.atan2(-u,m)):(this._y=0,this._z=Math.atan2(p,l));break;case"ZYX":this._y=Math.asin(-yt(x,-1,1)),Math.abs(x)<.9999999?(this._x=Math.atan2(_,w),this._z=Math.atan2(p,l)):(this._x=0,this._z=Math.atan2(-u,m));break;case"YZX":this._z=Math.asin(yt(p,-1,1)),Math.abs(p)<.9999999?(this._x=Math.atan2(-g,m),this._y=Math.atan2(-x,l)):(this._x=0,this._y=Math.atan2(f,w));break;case"XZY":this._z=Math.asin(-yt(u,-1,1)),Math.abs(u)<.9999999?(this._x=Math.atan2(_,m),this._y=Math.atan2(f,l)):(this._x=Math.atan2(-g,w),this._y=0);break;default:ct("Euler: .setFromRotationMatrix() encountered an unknown order: "+t)}return this._order=t,s===!0&&this._onChangeCallback(),this}setFromQuaternion(e,t,s){return gg.makeRotationFromQuaternion(e),this.setFromRotationMatrix(gg,t,s)}setFromVector3(e,t=this._order){return this.set(e.x,e.y,e.z,t)}reorder(e){return vg.setFromEuler(this),this.setFromQuaternion(vg,e)}equals(e){return e._x===this._x&&e._y===this._y&&e._z===this._z&&e._order===this._order}fromArray(e){return this._x=e[0],this._y=e[1],this._z=e[2],e[3]!==void 0&&(this._order=e[3]),this._onChangeCallback(),this}toArray(e=[],t=0){return e[t]=this._x,e[t+1]=this._y,e[t+2]=this._z,e[t+3]=this._order,e}_onChange(e){return this._onChangeCallback=e,this}_onChangeCallback(){}*[Symbol.iterator](){yield this._x,yield this._y,yield this._z,yield this._order}}Br.DEFAULT_ORDER="XYZ";class Qv{constructor(){this.mask=1}set(e){this.mask=(1<<e|0)>>>0}enable(e){this.mask|=1<<e|0}enableAll(){this.mask=-1}toggle(e){this.mask^=1<<e|0}disable(e){this.mask&=~(1<<e|0)}disableAll(){this.mask=0}test(e){return(this.mask&e.mask)!==0}isEnabled(e){return(this.mask&(1<<e|0))!==0}}let jy=0;const _g=new he,Vs=new fa,Qi=new Zt,Nl=new he,eo=new he,Xy=new he,$y=new fa,xg=new he(1,0,0),Sg=new he(0,1,0),yg=new he(0,0,1),Mg={type:"added"},qy={type:"removed"},Ws={type:"childadded",child:null},pd={type:"childremoved",child:null};let md=!0,gd=!0;class oi extends ms{constructor(){super(),this.isObject3D=!0,Object.defineProperty(this,"id",{value:jy++}),this.uuid=vo(),this.name="",this.type="Object3D",this.parent=null,this.children=[],this.up=oi.DEFAULT_UP.clone();const e=new he,t=new Br,s=new fa,o=new he(1,1,1);function l(){s.setFromEuler(t,!1)}function u(){t.setFromQuaternion(s,void 0,!1)}t._onChange(l),s._onChange(u),Object.defineProperties(this,{position:{configurable:!0,enumerable:!0,value:e},rotation:{configurable:!0,enumerable:!0,value:t},quaternion:{configurable:!0,enumerable:!0,value:s},scale:{configurable:!0,enumerable:!0,value:o},modelViewMatrix:{value:new Zt},normalMatrix:{value:new dt}}),this.matrix=new Zt,this.matrixWorld=new Zt,this.matrixAutoUpdate=md,this.matrixWorldAutoUpdate=gd,this.matrixWorldNeedsUpdate=!1,this.layers=new Qv,this.visible=!0,this.castShadow=!1,this.receiveShadow=!1,this.frustumCulled=!0,this.renderOrder=0,this.animations=[],this.customDepthMaterial=void 0,this.customDistanceMaterial=void 0,this.static=!1,this.userData={},this.pivot=null}onBeforeShadow(){}onAfterShadow(){}onBeforeRender(){}onAfterRender(){}applyMatrix4(e){this.matrixAutoUpdate&&this.updateMatrix(),this.matrix.premultiply(e),this.matrix.decompose(this.position,this.quaternion,this.scale),this.pivot!==null&&this.position.copy(this.pivot).applyMatrix4(this.matrix).sub(this.pivot)}applyQuaternion(e){return this.quaternion.premultiply(e),this}setRotationFromAxisAngle(e,t){this.quaternion.setFromAxisAngle(e,t)}setRotationFromEuler(e){this.quaternion.setFromEuler(e,!0)}setRotationFromMatrix(e){this.quaternion.setFromRotationMatrix(e)}setRotationFromQuaternion(e){this.quaternion.copy(e)}rotateOnAxis(e,t){return Vs.setFromAxisAngle(e,t),this.quaternion.multiply(Vs),this}rotateOnWorldAxis(e,t){return Vs.setFromAxisAngle(e,t),this.quaternion.premultiply(Vs),this}rotateX(e){return this.rotateOnAxis(xg,e)}rotateY(e){return this.rotateOnAxis(Sg,e)}rotateZ(e){return this.rotateOnAxis(yg,e)}translateOnAxis(e,t){return _g.copy(e).applyQuaternion(this.quaternion),this.position.add(_g.multiplyScalar(t)),this}translateX(e){return this.translateOnAxis(xg,e)}translateY(e){return this.translateOnAxis(Sg,e)}translateZ(e){return this.translateOnAxis(yg,e)}localToWorld(e){return this.updateWorldMatrix(!0,!1),e.applyMatrix4(this.matrixWorld)}worldToLocal(e){return this.updateWorldMatrix(!0,!1),e.applyMatrix4(Qi.copy(this.matrixWorld).invert())}lookAt(e,t,s){e.isVector3?Nl.copy(e):Nl.set(e,t,s);const o=this.parent;this.updateWorldMatrix(!0,!1),eo.setFromMatrixPosition(this.matrixWorld),this.isCamera||this.isLight?Qi.lookAt(eo,Nl,this.up):Qi.lookAt(Nl,eo,this.up),this.quaternion.setFromRotationMatrix(Qi),o&&(Qi.extractRotation(o.matrixWorld),Vs.setFromRotationMatrix(Qi),this.quaternion.premultiply(Vs.invert()))}add(e){if(arguments.length>1){for(let t=0;t<arguments.length;t++)this.add(arguments[t]);return this}return e===this?(Nt("Object3D.add: object can't be added as a child of itself.",e),this):(e&&e.isObject3D?(e.removeFromParent(),e.parent=this,this.children.push(e),e.dispatchEvent(Mg),Ws.child=e,this.dispatchEvent(Ws),Ws.child=null):Nt("Object3D.add: object not an instance of THREE.Object3D.",e),this)}remove(e){if(arguments.length>1){for(let s=0;s<arguments.length;s++)this.remove(arguments[s]);return this}const t=this.children.indexOf(e);return t!==-1&&(e.parent=null,this.children.splice(t,1),e.dispatchEvent(qy),pd.child=e,this.dispatchEvent(pd),pd.child=null),this}removeFromParent(){const e=this.parent;return e!==null&&e.remove(this),this}clear(){return this.remove(...this.children)}attach(e){return this.updateWorldMatrix(!0,!1),Qi.copy(this.matrixWorld).invert(),e.parent!==null&&(e.parent.updateWorldMatrix(!0,!1),Qi.multiply(e.parent.matrixWorld)),e.applyMatrix4(Qi),e.removeFromParent(),e.parent=this,this.children.push(e),e.updateWorldMatrix(!1,!0),e.dispatchEvent(Mg),Ws.child=e,this.dispatchEvent(Ws),Ws.child=null,this}getObjectById(e){return this.getObjectByProperty("id",e)}getObjectByName(e){return this.getObjectByProperty("name",e)}getObjectByProperty(e,t){if(this[e]===t)return this;for(let s=0,o=this.children.length;s<o;s++){const u=this.children[s].getObjectByProperty(e,t);if(u!==void 0)return u}}getObjectsByProperty(e,t,s=[]){this[e]===t&&s.push(this);const o=this.children;for(let l=0,u=o.length;l<u;l++)o[l].getObjectsByProperty(e,t,s);return s}getWorldPosition(e){return this.updateWorldMatrix(!0,!1),e.setFromMatrixPosition(this.matrixWorld)}getWorldQuaternion(e){return this.updateWorldMatrix(!0,!1),this.matrixWorld.decompose(eo,e,Xy),e}getWorldScale(e){return this.updateWorldMatrix(!0,!1),this.matrixWorld.decompose(eo,$y,e),e}getWorldDirection(e){this.updateWorldMatrix(!0,!1);const t=this.matrixWorld.elements;return e.set(t[8],t[9],t[10]).normalize()}raycast(){}intersectsFrustum(){return!0}traverse(e){e(this);const t=this.children;for(let s=0,o=t.length;s<o;s++)t[s].traverse(e)}traverseVisible(e){if(this.visible===!1)return;e(this);const t=this.children;for(let s=0,o=t.length;s<o;s++)t[s].traverseVisible(e)}traverseAncestors(e){const t=this.parent;t!==null&&(e(t),t.traverseAncestors(e))}updateMatrix(){this.matrix.compose(this.position,this.quaternion,this.scale);const e=this.pivot;if(e!==null){const t=e.x,s=e.y,o=e.z,l=this.matrix.elements;l[12]+=t-l[0]*t-l[4]*s-l[8]*o,l[13]+=s-l[1]*t-l[5]*s-l[9]*o,l[14]+=o-l[2]*t-l[6]*s-l[10]*o}this.matrixWorldNeedsUpdate=!0}updateMatrixWorld(e){this.matrixAutoUpdate&&this.updateMatrix(),(this.matrixWorldNeedsUpdate||e)&&(this.matrixWorldAutoUpdate===!0&&(this.parent===null?this.matrixWorld.copy(this.matrix):this.matrixWorld.multiplyMatrices(this.parent.matrixWorld,this.matrix)),this.matrixWorldNeedsUpdate=!1,e=!0);const t=this.children;for(let s=0,o=t.length;s<o;s++)t[s].updateMatrixWorld(e)}updateWorldMatrix(e,t,s=!1){const o=this.parent;if(e===!0&&o!==null&&o.updateWorldMatrix(!0,!1)===!0&&(s=!0),this.matrixAutoUpdate&&this.updateMatrix(),(this.matrixWorldNeedsUpdate||s)&&(this.matrixWorldAutoUpdate===!0&&(this.parent===null?this.matrixWorld.copy(this.matrix):this.matrixWorld.multiplyMatrices(this.parent.matrixWorld,this.matrix)),this.matrixWorldNeedsUpdate=!1,s=!0),t===!0){const l=this.children;for(let u=0,f=l.length;u<f;u++)l[u].updateWorldMatrix(!1,!0,s)}return s}toJSON(e){const t=e===void 0||typeof e=="string",s={};t&&(e={geometries:{},materials:{},textures:{},images:{},shapes:{},skeletons:{},animations:{},nodes:{}},s.metadata={version:4.7,type:"Object",generator:"Object3D.toJSON"});const o={};o.uuid=this.uuid,o.type=this.type,o.name=this.name,o.castShadow=this.castShadow,o.receiveShadow=this.receiveShadow,o.visible=this.visible,o.frustumCulled=this.frustumCulled,o.renderOrder=this.renderOrder,o.static=this.static,o.matrixAutoUpdate=this.matrixAutoUpdate,o.matrixWorldAutoUpdate=this.matrixWorldAutoUpdate,Object.keys(this.userData).length>0&&(o.userData=this.userData),o.layers=this.layers.mask,o.matrix=this.matrix.toArray(),o.up=this.up.toArray(),this.pivot!==null&&(o.pivot=this.pivot.toArray()),this.morphTargetDictionary!==void 0&&(o.morphTargetDictionary=Object.assign({},this.morphTargetDictionary)),this.morphTargetInfluences!==void 0&&(o.morphTargetInfluences=this.morphTargetInfluences.slice()),this.isMesh&&(o.count=this.count),this.isInstancedMesh&&(o.type="InstancedMesh",o.instanceMatrix=this.instanceMatrix.toJSON(),this.instanceColor!==null&&(o.instanceColor=this.instanceColor.toJSON()),this.morphTexture!==null&&(o.morphTexture=this.morphTexture.toJSON(e))),this.isBatchedMesh&&(o.type="BatchedMesh",o.perObjectFrustumCulled=this.perObjectFrustumCulled,o.sortObjects=this.sortObjects,o.drawRanges=this._drawRanges,o.reservedRanges=this._reservedRanges,o.geometryInfo=this._geometryInfo.map(f=>({...f,boundingBox:f.boundingBox?f.boundingBox.toJSON():void 0,boundingSphere:f.boundingSphere?f.boundingSphere.toJSON():void 0})),o.instanceInfo=this._instanceInfo.map(f=>({...f})),o.availableInstanceIds=this._availableInstanceIds.slice(),o.availableGeometryIds=this._availableGeometryIds.slice(),o.nextIndexStart=this._nextIndexStart,o.nextVertexStart=this._nextVertexStart,o.geometryCount=this._geometryCount,o.maxInstanceCount=this._maxInstanceCount,o.maxVertexCount=this._maxVertexCount,o.maxIndexCount=this._maxIndexCount,o.geometryInitialized=this._geometryInitialized,o.matricesTexture=this._matricesTexture.toJSON(e),o.indirectTexture=this._indirectTexture.toJSON(e),this._colorsTexture!==null&&(o.colorsTexture=this._colorsTexture.toJSON(e)),this.boundingSphere!==null&&(o.boundingSphere=this.boundingSphere.toJSON()),this.boundingBox!==null&&(o.boundingBox=this.boundingBox.toJSON()));function l(f,p){return f[p.uuid]===void 0&&(f[p.uuid]=p.toJSON(e)),p.uuid}if(this.isScene)this.background&&(this.background.isColor?o.background=this.background.toJSON():this.background.isTexture&&(o.background=this.background.toJSON(e).uuid)),this.environment&&this.environment.isTexture&&this.environment.isRenderTargetTexture!==!0&&(o.environment=this.environment.toJSON(e).uuid);else if(this.isMesh||this.isLine||this.isPoints){o.geometry=l(e.geometries,this.geometry);const f=this.geometry.parameters;if(f!==void 0&&f.shapes!==void 0){const p=f.shapes;if(Array.isArray(p))for(let m=0,g=p.length;m<g;m++){const x=p[m];l(e.shapes,x)}else l(e.shapes,p)}}if(this.isSkinnedMesh&&(o.bindMode=this.bindMode,o.bindMatrix=this.bindMatrix.toArray(),this.skeleton!==void 0&&(l(e.skeletons,this.skeleton),o.skeleton=this.skeleton.uuid)),this.material!==void 0)if(Array.isArray(this.material)){const f=[];for(let p=0,m=this.material.length;p<m;p++)f.push(l(e.materials,this.material[p]));o.material=f}else o.material=l(e.materials,this.material);if(this.children.length>0){o.children=[];for(let f=0;f<this.children.length;f++)o.children.push(this.children[f].toJSON(e).object)}if(this.animations.length>0){o.animations=[];for(let f=0;f<this.animations.length;f++){const p=this.animations[f];o.animations.push(l(e.animations,p))}}if(t){const f=u(e.geometries),p=u(e.materials),m=u(e.textures),g=u(e.images),x=u(e.shapes),_=u(e.skeletons),w=u(e.animations),E=u(e.nodes);f.length>0&&(s.geometries=f),p.length>0&&(s.materials=p),m.length>0&&(s.textures=m),g.length>0&&(s.images=g),x.length>0&&(s.shapes=x),_.length>0&&(s.skeletons=_),w.length>0&&(s.animations=w),E.length>0&&(s.nodes=E)}return s.object=o,s;function u(f){const p=[];for(const m in f){const g=f[m];delete g.metadata,p.push(g)}return p}}clone(e){return new this.constructor().copy(this,e)}copy(e,t=!0){if(this.name=e.name,this.up.copy(e.up),this.position.copy(e.position),this.rotation.order=e.rotation.order,this.quaternion.copy(e.quaternion),this.scale.copy(e.scale),this.pivot=e.pivot!==null?e.pivot.clone():null,this.matrix.copy(e.matrix),this.matrixWorld.copy(e.matrixWorld),this.matrixAutoUpdate=e.matrixAutoUpdate,this.matrixWorldAutoUpdate=e.matrixWorldAutoUpdate,this.matrixWorldNeedsUpdate=e.matrixWorldNeedsUpdate,this.layers.mask=e.layers.mask,this.visible=e.visible,this.castShadow=e.castShadow,this.receiveShadow=e.receiveShadow,this.frustumCulled=e.frustumCulled,this.renderOrder=e.renderOrder,this.static=e.static,this.animations=e.animations.slice(),this.userData=JSON.parse(JSON.stringify(e.userData)),t===!0)for(let s=0;s<e.children.length;s++){const o=e.children[s];this.add(o.clone())}return this}dispose(){this.dispatchEvent({type:"dispose"})}static get DEFAULT_MATRIX_AUTO_UPDATE(){return or('Object3D: "DEFAULT_MATRIX_AUTO_UPDATE" has been deprecated. Set "matrixAutoUpdate" per object instead.'),md}static set DEFAULT_MATRIX_AUTO_UPDATE(e){or('Object3D: "DEFAULT_MATRIX_AUTO_UPDATE" has been deprecated. Set "matrixAutoUpdate" per object instead.'),md=e}static get DEFAULT_MATRIX_WORLD_AUTO_UPDATE(){return or('Object3D: "DEFAULT_MATRIX_WORLD_AUTO_UPDATE" has been deprecated. Set "matrixWorldAutoUpdate" per object instead.'),gd}static set DEFAULT_MATRIX_WORLD_AUTO_UPDATE(e){or('Object3D: "DEFAULT_MATRIX_WORLD_AUTO_UPDATE" has been deprecated. Set "matrixWorldAutoUpdate" per object instead.'),gd=e}}oi.DEFAULT_UP=new he(0,1,0);class ao extends oi{constructor(){super(),this.isGroup=!0,this.type="Group"}}const Yy={type:"move"};class vd{constructor(){this._targetRay=null,this._grip=null,this._hand=null}getHandSpace(){return this._hand===null&&(this._hand=new ao,this._hand.matrixAutoUpdate=!1,this._hand.visible=!1,this._hand.joints={},this._hand.inputState={pinching:!1}),this._hand}getTargetRaySpace(){return this._targetRay===null&&(this._targetRay=new ao,this._targetRay.matrixAutoUpdate=!1,this._targetRay.visible=!1,this._targetRay.hasLinearVelocity=!1,this._targetRay.linearVelocity=new he,this._targetRay.hasAngularVelocity=!1,this._targetRay.angularVelocity=new he),this._targetRay}getGripSpace(){return this._grip===null&&(this._grip=new ao,this._grip.matrixAutoUpdate=!1,this._grip.visible=!1,this._grip.hasLinearVelocity=!1,this._grip.linearVelocity=new he,this._grip.hasAngularVelocity=!1,this._grip.angularVelocity=new he,this._grip.eventsEnabled=!1),this._grip}dispatchEvent(e){return this._targetRay!==null&&this._targetRay.dispatchEvent(e),this._grip!==null&&this._grip.dispatchEvent(e),this._hand!==null&&this._hand.dispatchEvent(e),this}connect(e){if(e&&e.hand){const t=this._hand;if(t)for(const s of e.hand.values())this._getHandJoint(t,s)}return this.dispatchEvent({type:"connected",data:e}),this}disconnect(e){return this.dispatchEvent({type:"disconnected",data:e}),this._targetRay!==null&&(this._targetRay.visible=!1),this._grip!==null&&(this._grip.visible=!1),this._hand!==null&&(this._hand.visible=!1),this}update(e,t,s){let o=null,l=null,u=null;const f=this._targetRay,p=this._grip,m=this._hand;if(e&&t.session.visibilityState!=="visible-blurred"){if(m&&e.hand){u=!0;for(const A of e.hand.values()){const S=t.getJointPose(A,s),y=this._getHandJoint(m,A);S!==null&&(y.matrix.fromArray(S.transform.matrix),y.matrix.decompose(y.position,y.quaternion,y.scale),y.matrixWorldNeedsUpdate=!0,y.jointRadius=S.radius),y.visible=S!==null}const g=m.joints["index-finger-tip"],x=m.joints["thumb-tip"],_=g.position.distanceTo(x.position),w=.02,E=.005;m.inputState.pinching&&_>w+E?(m.inputState.pinching=!1,this.dispatchEvent({type:"pinchend",handedness:e.handedness,target:this})):!m.inputState.pinching&&_<=w-E&&(m.inputState.pinching=!0,this.dispatchEvent({type:"pinchstart",handedness:e.handedness,target:this}))}else p!==null&&e.gripSpace&&(l=t.getPose(e.gripSpace,s),l!==null&&(p.matrix.fromArray(l.transform.matrix),p.matrix.decompose(p.position,p.quaternion,p.scale),p.matrixWorldNeedsUpdate=!0,l.linearVelocity?(p.hasLinearVelocity=!0,p.linearVelocity.copy(l.linearVelocity)):p.hasLinearVelocity=!1,l.angularVelocity?(p.hasAngularVelocity=!0,p.angularVelocity.copy(l.angularVelocity)):p.hasAngularVelocity=!1,p.eventsEnabled&&p.dispatchEvent({type:"gripUpdated",data:e,target:this})));f!==null&&(o=t.getPose(e.targetRaySpace,s),o===null&&l!==null&&(o=l),o!==null&&(f.matrix.fromArray(o.transform.matrix),f.matrix.decompose(f.position,f.quaternion,f.scale),f.matrixWorldNeedsUpdate=!0,o.linearVelocity?(f.hasLinearVelocity=!0,f.linearVelocity.copy(o.linearVelocity)):f.hasLinearVelocity=!1,o.angularVelocity?(f.hasAngularVelocity=!0,f.angularVelocity.copy(o.angularVelocity)):f.hasAngularVelocity=!1,this.dispatchEvent(Yy)))}return f!==null&&(f.visible=o!==null),p!==null&&(p.visible=l!==null),m!==null&&(m.visible=u!==null),this}_getHandJoint(e,t){if(e.joints[t.jointName]===void 0){const s=new ao;s.matrixAutoUpdate=!1,s.visible=!1,e.joints[t.jointName]=s,e.add(s)}return e.joints[t.jointName]}}const e_={aliceblue:15792383,antiquewhite:16444375,aqua:65535,aquamarine:8388564,azure:15794175,beige:16119260,bisque:16770244,black:0,blanchedalmond:16772045,blue:255,blueviolet:9055202,brown:10824234,burlywood:14596231,cadetblue:6266528,chartreuse:8388352,chocolate:13789470,coral:16744272,cornflowerblue:6591981,cornsilk:16775388,crimson:14423100,cyan:65535,darkblue:139,darkcyan:35723,darkgoldenrod:12092939,darkgray:11119017,darkgreen:25600,darkgrey:11119017,darkkhaki:12433259,darkmagenta:9109643,darkolivegreen:5597999,darkorange:16747520,darkorchid:10040012,darkred:9109504,darksalmon:15308410,darkseagreen:9419919,darkslateblue:4734347,darkslategray:3100495,darkslategrey:3100495,darkturquoise:52945,darkviolet:9699539,deeppink:16716947,deepskyblue:49151,dimgray:6908265,dimgrey:6908265,dodgerblue:2003199,firebrick:11674146,floralwhite:16775920,forestgreen:2263842,fuchsia:16711935,gainsboro:14474460,ghostwhite:16316671,gold:16766720,goldenrod:14329120,gray:8421504,green:32768,greenyellow:11403055,grey:8421504,honeydew:15794160,hotpink:16738740,indianred:13458524,indigo:4915330,ivory:16777200,khaki:15787660,lavender:15132410,lavenderblush:16773365,lawngreen:8190976,lemonchiffon:16775885,lightblue:11393254,lightcoral:15761536,lightcyan:14745599,lightgoldenrodyellow:16448210,lightgray:13882323,lightgreen:9498256,lightgrey:13882323,lightpink:16758465,lightsalmon:16752762,lightseagreen:2142890,lightskyblue:8900346,lightslategray:7833753,lightslategrey:7833753,lightsteelblue:11584734,lightyellow:16777184,lime:65280,limegreen:3329330,linen:16445670,magenta:16711935,maroon:8388608,mediumaquamarine:6737322,mediumblue:205,mediumorchid:12211667,mediumpurple:9662683,mediumseagreen:3978097,mediumslateblue:8087790,mediumspringgreen:64154,mediumturquoise:4772300,mediumvioletred:13047173,midnightblue:1644912,mintcream:16121850,mistyrose:16770273,moccasin:16770229,navajowhite:16768685,navy:128,oldlace:16643558,olive:8421376,olivedrab:7048739,orange:16753920,orangered:16729344,orchid:14315734,palegoldenrod:15657130,palegreen:10025880,paleturquoise:11529966,palevioletred:14381203,papayawhip:16773077,peachpuff:16767673,peru:13468991,pink:16761035,plum:14524637,powderblue:11591910,purple:8388736,rebeccapurple:6697881,red:16711680,rosybrown:12357519,royalblue:4286945,saddlebrown:9127187,salmon:16416882,sandybrown:16032864,seagreen:3050327,seashell:16774638,sienna:10506797,silver:12632256,skyblue:8900331,slateblue:6970061,slategray:7372944,slategrey:7372944,snow:16775930,springgreen:65407,steelblue:4620980,tan:13808780,teal:32896,thistle:14204888,tomato:16737095,turquoise:4251856,violet:15631086,wheat:16113331,white:16777215,whitesmoke:16119285,yellow:16776960,yellowgreen:10145074},gi={h:0,s:0,l:0},ns={h:0,s:0,l:0};function _d(r,e,t){return t<0&&(t+=1),t>1&&(t-=1),t<1/6?r+(e-r)*6*t:t<1/2?e:t<2/3?r+(e-r)*6*(2/3-t):r}class wt{constructor(e,t,s){return this.isColor=!0,this.r=1,this.g=1,this.b=1,this.set(e,t,s)}set(e,t,s){if(t===void 0&&s===void 0){const o=e;o&&o.isColor?this.copy(o):typeof o=="number"?this.setHex(o):typeof o=="string"&&this.setStyle(o)}else this.setRGB(e,t,s);return this}setScalar(e){return this.r=e,this.g=e,this.b=e,this}setHex(e,t=Jn){return e=Math.floor(e),this.r=(e>>16&255)/255,this.g=(e>>8&255)/255,this.b=(e&255)/255,Mt.colorSpaceToWorking(this,t),this}setRGB(e,t,s,o=Mt.workingColorSpace){return this.r=e,this.g=t,this.b=s,Mt.colorSpaceToWorking(this,o),this}setHSL(e,t,s,o=Mt.workingColorSpace){if(e=Iy(e,1),t=yt(t,0,1),s=yt(s,0,1),t===0)this.r=this.g=this.b=s;else{const l=s<=.5?s*(1+t):s+t-s*t,u=2*s-l;this.r=_d(u,l,e+1/3),this.g=_d(u,l,e),this.b=_d(u,l,e-1/3)}return Mt.colorSpaceToWorking(this,o),this}setStyle(e,t=Jn){function s(l){l!==void 0&&parseFloat(l)<1&&ct("Color: Alpha component of "+e+" will be ignored.")}let o;if(o=/^(\w+)\(([^\)]*)\)/.exec(e)){let l;const u=o[1],f=o[2];switch(u){case"rgb":case"rgba":if(l=/^\s*(\d+)\s*,\s*(\d+)\s*,\s*(\d+)\s*(?:,\s*(\d+(?:\.\d+)?|\.\d+)\s*)?$/.exec(f))return s(l[4]),this.setRGB(Math.min(255,parseInt(l[1],10))/255,Math.min(255,parseInt(l[2],10))/255,Math.min(255,parseInt(l[3],10))/255,t);if(l=/^\s*(\d+(?:\.\d+)?|\.\d+)\%\s*,\s*(\d+(?:\.\d+)?|\.\d+)\%\s*,\s*(\d+(?:\.\d+)?|\.\d+)\%\s*(?:,\s*(\d+(?:\.\d+)?|\.\d+)\s*)?$/.exec(f))return s(l[4]),this.setRGB(Math.min(100,parseFloat(l[1]))/100,Math.min(100,parseFloat(l[2]))/100,Math.min(100,parseFloat(l[3]))/100,t);break;case"hsl":case"hsla":if(l=/^\s*([+-]?(?:\d+(?:\.\d+)?|\.\d+))\s*,\s*(\d+(?:\.\d+)?|\.\d+)\%\s*,\s*(\d+(?:\.\d+)?|\.\d+)\%\s*(?:,\s*(\d+(?:\.\d+)?|\.\d+)\s*)?$/.exec(f))return s(l[4]),this.setHSL(parseFloat(l[1])/360,parseFloat(l[2])/100,parseFloat(l[3])/100,t);break;default:ct("Color: Unknown color model "+e)}}else if(o=/^\#([A-Fa-f\d]+)$/.exec(e)){const l=o[1],u=l.length;if(u===3)return this.setRGB(parseInt(l.charAt(0),16)/15,parseInt(l.charAt(1),16)/15,parseInt(l.charAt(2),16)/15,t);if(u===6)return this.setHex(parseInt(l,16),t);ct("Color: Invalid hex color "+e)}else if(e&&e.length>0)return this.setColorName(e,t);return this}setColorName(e,t=Jn){const s=e_[e.toLowerCase()];return s!==void 0?this.setHex(s,t):ct("Color: Unknown color "+e),this}clone(){return new this.constructor(this.r,this.g,this.b)}copy(e){return this.r=e.r,this.g=e.g,this.b=e.b,this}copySRGBToLinear(e){return this.r=cr(e.r),this.g=cr(e.g),this.b=cr(e.b),this}copyLinearToSRGB(e){return this.r=na(e.r),this.g=na(e.g),this.b=na(e.b),this}convertSRGBToLinear(){return this.copySRGBToLinear(this),this}convertLinearToSRGB(){return this.copyLinearToSRGB(this),this}getHex(e=Jn){return Mt.workingToColorSpace(Pn.copy(this),e),Math.round(yt(Pn.r*255,0,255))*65536+Math.round(yt(Pn.g*255,0,255))*256+Math.round(yt(Pn.b*255,0,255))}getHexString(e=Jn){return("000000"+this.getHex(e).toString(16)).slice(-6)}getHSL(e,t=Mt.workingColorSpace){Mt.workingToColorSpace(Pn.copy(this),t);const s=Pn.r,o=Pn.g,l=Pn.b,u=Math.max(s,o,l),f=Math.min(s,o,l);let p,m;const g=(f+u)/2;if(f===u)p=0,m=0;else{const x=u-f;switch(m=g<=.5?x/(u+f):x/(2-u-f),u){case s:p=(o-l)/x+(o<l?6:0);break;case o:p=(l-s)/x+2;break;case l:p=(s-o)/x+4;break}p/=6}return e.h=p,e.s=m,e.l=g,e}getRGB(e,t=Mt.workingColorSpace){return Mt.workingToColorSpace(Pn.copy(this),t),e.r=Pn.r,e.g=Pn.g,e.b=Pn.b,e}getStyle(e=Jn){Mt.workingToColorSpace(Pn.copy(this),e);const t=Pn.r,s=Pn.g,o=Pn.b;return e!==Jn?`color(${e} ${t.toFixed(3)} ${s.toFixed(3)} ${o.toFixed(3)})`:`rgb(${Math.round(t*255)},${Math.round(s*255)},${Math.round(o*255)})`}offsetHSL(e,t,s){return this.getHSL(gi),this.setHSL(gi.h+e,gi.s+t,gi.l+s)}add(e){return this.r+=e.r,this.g+=e.g,this.b+=e.b,this}addColors(e,t){return this.r=e.r+t.r,this.g=e.g+t.g,this.b=e.b+t.b,this}addScalar(e){return this.r+=e,this.g+=e,this.b+=e,this}sub(e){return this.r=Math.max(0,this.r-e.r),this.g=Math.max(0,this.g-e.g),this.b=Math.max(0,this.b-e.b),this}multiply(e){return this.r*=e.r,this.g*=e.g,this.b*=e.b,this}multiplyScalar(e){return this.r*=e,this.g*=e,this.b*=e,this}lerp(e,t){return this.r+=(e.r-this.r)*t,this.g+=(e.g-this.g)*t,this.b+=(e.b-this.b)*t,this}lerpColors(e,t,s){return this.r=e.r+(t.r-e.r)*s,this.g=e.g+(t.g-e.g)*s,this.b=e.b+(t.b-e.b)*s,this}lerpHSL(e,t){this.getHSL(gi),e.getHSL(ns),gi.s===0&&(gi.h=ns.h),ns.s===0&&(ns.h=gi.h);const s=cd(gi.h,ns.h,t),o=cd(gi.s,ns.s,t),l=cd(gi.l,ns.l,t);return this.setHSL(s,o,l),this}setFromVector3(e){return this.r=e.x,this.g=e.y,this.b=e.z,this}applyMatrix3(e){const t=this.r,s=this.g,o=this.b,l=e.elements;return this.r=l[0]*t+l[3]*s+l[6]*o,this.g=l[1]*t+l[4]*s+l[7]*o,this.b=l[2]*t+l[5]*s+l[8]*o,this}equals(e){return e.r===this.r&&e.g===this.g&&e.b===this.b}fromArray(e,t=0){return this.r=e[t],this.g=e[t+1],this.b=e[t+2],this}toArray(e=[],t=0){return e[t]=this.r,e[t+1]=this.g,e[t+2]=this.b,e}fromBufferAttribute(e,t){return this.r=e.getX(t),this.g=e.getY(t),this.b=e.getZ(t),this}toJSON(){return this.getHex()}*[Symbol.iterator](){yield this.r,yield this.g,yield this.b}}const Pn=new wt;wt.NAMES=e_;class Ky extends oi{constructor(){super(),this.isScene=!0,this.type="Scene",this.background=null,this.environment=null,this.fog=null,this.backgroundBlurriness=0,this.backgroundIntensity=1,this.backgroundRotation=new Br,this.environmentIntensity=1,this.environmentRotation=new Br,this.overrideMaterial=null,typeof __THREE_DEVTOOLS__<"u"&&__THREE_DEVTOOLS__.dispatchEvent(new CustomEvent("observe",{detail:this}))}copy(e,t){return super.copy(e,t),this.background=e.background!==null?e.background.clone():null,this.environment=e.environment!==null?e.environment.clone():null,this.fog=e.fog!==null?e.fog.clone():null,this.backgroundBlurriness=e.backgroundBlurriness,this.backgroundIntensity=e.backgroundIntensity,this.backgroundRotation.copy(e.backgroundRotation),this.environmentIntensity=e.environmentIntensity,this.environmentRotation.copy(e.environmentRotation),this.overrideMaterial=e.overrideMaterial!==null?e.overrideMaterial.clone():null,this.matrixAutoUpdate=e.matrixAutoUpdate,this}toJSON(e){const t=super.toJSON(e);return this.fog!==null&&(t.object.fog=this.fog.toJSON()),t.object.backgroundBlurriness=this.backgroundBlurriness,t.object.backgroundIntensity=this.backgroundIntensity,t.object.backgroundRotation=this.backgroundRotation.toArray(),t.object.environmentIntensity=this.environmentIntensity,t.object.environmentRotation=this.environmentRotation.toArray(),t}}const vi=new he,er=new he,xd=new he,tr=new he,js=new he,Xs=new he,Eg=new he,Sd=new he,yd=new he,Md=new he,Ed=new Wt,wd=new Wt,Td=new Wt;class Or{constructor(e=new he,t=new he,s=new he){this.a=e,this.b=t,this.c=s}static getNormal(e,t,s,o){o.subVectors(s,t),vi.subVectors(e,t),o.cross(vi);const l=o.lengthSq();return l>0?o.multiplyScalar(1/Math.sqrt(l)):o.set(0,0,0)}static getBarycoord(e,t,s,o,l){vi.subVectors(o,t),er.subVectors(s,t),xd.subVectors(e,t);const u=vi.dot(vi),f=vi.dot(er),p=vi.dot(xd),m=er.dot(er),g=er.dot(xd),x=u*m-f*f;if(x===0)return l.set(0,0,0),null;const _=1/x,w=(m*p-f*g)*_,E=(u*g-f*p)*_;return l.set(1-w-E,E,w)}static containsPoint(e,t,s,o){return this.getBarycoord(e,t,s,o,tr)===null?!1:tr.x>=0&&tr.y>=0&&tr.x+tr.y<=1}static getInterpolation(e,t,s,o,l,u,f,p){return this.getBarycoord(e,t,s,o,tr)===null?(p.x=0,p.y=0,"z"in p&&(p.z=0),"w"in p&&(p.w=0),null):(p.setScalar(0),p.addScaledVector(l,tr.x),p.addScaledVector(u,tr.y),p.addScaledVector(f,tr.z),p)}static getInterpolatedAttribute(e,t,s,o,l,u){return Ed.setScalar(0),wd.setScalar(0),Td.setScalar(0),Ed.fromBufferAttribute(e,t),wd.fromBufferAttribute(e,s),Td.fromBufferAttribute(e,o),u.setScalar(0),u.addScaledVector(Ed,l.x),u.addScaledVector(wd,l.y),u.addScaledVector(Td,l.z),u}static isFrontFacing(e,t,s,o){return vi.subVectors(s,t),er.subVectors(e,t),vi.cross(er).dot(o)<0}set(e,t,s){return this.a.copy(e),this.b.copy(t),this.c.copy(s),this}setFromPointsAndIndices(e,t,s,o){return this.a.copy(e[t]),this.b.copy(e[s]),this.c.copy(e[o]),this}setFromAttributeAndIndices(e,t,s,o){return this.a.fromBufferAttribute(e,t),this.b.fromBufferAttribute(e,s),this.c.fromBufferAttribute(e,o),this}clone(){return new this.constructor().copy(this)}copy(e){return this.a.copy(e.a),this.b.copy(e.b),this.c.copy(e.c),this}getArea(){return vi.subVectors(this.c,this.b),er.subVectors(this.a,this.b),vi.cross(er).length()*.5}getMidpoint(e){return e.addVectors(this.a,this.b).add(this.c).multiplyScalar(1/3)}getNormal(e){return Or.getNormal(this.a,this.b,this.c,e)}getPlane(e){return e.setFromCoplanarPoints(this.a,this.b,this.c)}getBarycoord(e,t){return Or.getBarycoord(e,this.a,this.b,this.c,t)}getInterpolation(e,t,s,o,l){return Or.getInterpolation(e,this.a,this.b,this.c,t,s,o,l)}containsPoint(e){return Or.containsPoint(e,this.a,this.b,this.c)}isFrontFacing(e){return Or.isFrontFacing(this.a,this.b,this.c,e)}intersectsBox(e){return e.intersectsTriangle(this)}closestPointToPoint(e,t){const s=this.a,o=this.b,l=this.c;let u,f;js.subVectors(o,s),Xs.subVectors(l,s),Sd.subVectors(e,s);const p=js.dot(Sd),m=Xs.dot(Sd);if(p<=0&&m<=0)return t.copy(s);yd.subVectors(e,o);const g=js.dot(yd),x=Xs.dot(yd);if(g>=0&&x<=g)return t.copy(o);const _=p*x-g*m;if(_<=0&&p>=0&&g<=0&&p-g>0)return u=p/(p-g),t.copy(s).addScaledVector(js,u);Md.subVectors(e,l);const w=js.dot(Md),E=Xs.dot(Md);if(E>=0&&w<=E)return t.copy(l);const A=w*m-p*E;if(A<=0&&m>=0&&E<=0)return f=m/(m-E),t.copy(s).addScaledVector(Xs,f);const S=g*E-w*x;if(S<=0&&x-g>=0&&w-E>=0)return Eg.subVectors(l,o),f=(x-g)/(x-g+(w-E)),t.copy(o).addScaledVector(Eg,f);const y=1/(S+A+_);return u=A*y,f=_*y,t.copy(s).addScaledVector(js,u).addScaledVector(Xs,f)}equals(e){return e.a.equals(this.a)&&e.b.equals(this.b)&&e.c.equals(this.c)}}class ha{constructor(e=new he(1/0,1/0,1/0),t=new he(-1/0,-1/0,-1/0)){this.isBox3=!0,this.min=e,this.max=t}set(e,t){return this.min.copy(e),this.max.copy(t),this}setFromArray(e){this.makeEmpty();for(let t=0,s=e.length;t<s;t+=3)this.expandByPoint(_i.fromArray(e,t));return this}setFromBufferAttribute(e){this.makeEmpty();for(let t=0,s=e.count;t<s;t++)this.expandByPoint(_i.fromBufferAttribute(e,t));return this}setFromPoints(e){this.makeEmpty();for(let t=0,s=e.length;t<s;t++)this.expandByPoint(e[t]);return this}setFromCenterAndSize(e,t){const s=_i.copy(t).multiplyScalar(.5);return this.min.copy(e).sub(s),this.max.copy(e).add(s),this}setFromObject(e,t=!1){return this.makeEmpty(),this.expandByObject(e,t)}clone(){return new this.constructor().copy(this)}copy(e){return this.min.copy(e.min),this.max.copy(e.max),this}makeEmpty(){return this.min.x=this.min.y=this.min.z=1/0,this.max.x=this.max.y=this.max.z=-1/0,this}isEmpty(){return this.max.x<this.min.x||this.max.y<this.min.y||this.max.z<this.min.z}getCenter(e){return this.isEmpty()?e.set(0,0,0):e.addVectors(this.min,this.max).multiplyScalar(.5)}getSize(e){return this.isEmpty()?e.set(0,0,0):e.subVectors(this.max,this.min)}expandByPoint(e){return this.min.min(e),this.max.max(e),this}expandByVector(e){return this.min.sub(e),this.max.add(e),this}expandByScalar(e){return this.min.addScalar(-e),this.max.addScalar(e),this}expandByObject(e,t=!1){e.updateWorldMatrix(!1,!1);const s=e.geometry;if(s!==void 0){const l=s.getAttribute("position");if(t===!0&&l!==void 0&&e.isInstancedMesh!==!0&&e.isBatchedMesh!==!0)for(let u=0,f=l.count;u<f;u++)e.isMesh===!0?e.getVertexPosition(u,_i):_i.fromBufferAttribute(l,u),_i.applyMatrix4(e.matrixWorld),this.expandByPoint(_i);else e.boundingBox!==void 0?(e.boundingBox===null&&e.computeBoundingBox(),Pl.copy(e.boundingBox)):(s.boundingBox===null&&s.computeBoundingBox(),Pl.copy(s.boundingBox)),Pl.applyMatrix4(e.matrixWorld),this.union(Pl)}const o=e.children;for(let l=0,u=o.length;l<u;l++)this.expandByObject(o[l],t);return this}containsPoint(e){return e.x>=this.min.x&&e.x<=this.max.x&&e.y>=this.min.y&&e.y<=this.max.y&&e.z>=this.min.z&&e.z<=this.max.z}containsBox(e){return this.min.x<=e.min.x&&e.max.x<=this.max.x&&this.min.y<=e.min.y&&e.max.y<=this.max.y&&this.min.z<=e.min.z&&e.max.z<=this.max.z}getParameter(e,t){return t.set((e.x-this.min.x)/(this.max.x-this.min.x),(e.y-this.min.y)/(this.max.y-this.min.y),(e.z-this.min.z)/(this.max.z-this.min.z))}intersectsBox(e){return e.max.x>=this.min.x&&e.min.x<=this.max.x&&e.max.y>=this.min.y&&e.min.y<=this.max.y&&e.max.z>=this.min.z&&e.min.z<=this.max.z}intersectsSphere(e){return e.isEmpty()?!1:(this.clampPoint(e.center,_i),_i.distanceToSquared(e.center)<=e.radius*e.radius)}intersectsPlane(e){let t,s;return e.normal.x>0?(t=e.normal.x*this.min.x,s=e.normal.x*this.max.x):(t=e.normal.x*this.max.x,s=e.normal.x*this.min.x),e.normal.y>0?(t+=e.normal.y*this.min.y,s+=e.normal.y*this.max.y):(t+=e.normal.y*this.max.y,s+=e.normal.y*this.min.y),e.normal.z>0?(t+=e.normal.z*this.min.z,s+=e.normal.z*this.max.z):(t+=e.normal.z*this.max.z,s+=e.normal.z*this.min.z),t<=-e.constant&&s>=-e.constant}intersectsTriangle(e){if(this.isEmpty()||(this.getCenter(to),Ll.subVectors(this.max,to),$s.subVectors(e.a,to),qs.subVectors(e.b,to),Ys.subVectors(e.c,to),!bd(Zy,$s,qs,Ys,Ll)))return!1;Lr.subVectors(qs,$s),Dr.subVectors(Ys,qs),is.subVectors($s,Ys);let t=[0,-Lr.z,Lr.y,0,-Dr.z,Dr.y,0,-is.z,is.y,Lr.z,0,-Lr.x,Dr.z,0,-Dr.x,is.z,0,-is.x,-Lr.y,Lr.x,0,-Dr.y,Dr.x,0,-is.y,is.x,0];return bd(t,$s,qs,Ys,Ll)?(Dl.crossVectors(Lr,Dr),t=[Dl.x,Dl.y,Dl.z],bd(t,$s,qs,Ys,Ll)):!1}clampPoint(e,t){return t.copy(e).clamp(this.min,this.max)}distanceToPoint(e){return this.clampPoint(e,_i).distanceTo(e)}getBoundingSphere(e){return this.isEmpty()?e.makeEmpty():(this.getCenter(e.center),e.radius=this.getSize(_i).length()*.5),e}intersect(e){return this.min.max(e.min),this.max.min(e.max),this.isEmpty()&&this.makeEmpty(),this}union(e){return this.min.min(e.min),this.max.max(e.max),this}applyMatrix4(e){return this.isEmpty()?this:(nr[0].set(this.min.x,this.min.y,this.min.z).applyMatrix4(e),nr[1].set(this.min.x,this.min.y,this.max.z).applyMatrix4(e),nr[2].set(this.min.x,this.max.y,this.min.z).applyMatrix4(e),nr[3].set(this.min.x,this.max.y,this.max.z).applyMatrix4(e),nr[4].set(this.max.x,this.min.y,this.min.z).applyMatrix4(e),nr[5].set(this.max.x,this.min.y,this.max.z).applyMatrix4(e),nr[6].set(this.max.x,this.max.y,this.min.z).applyMatrix4(e),nr[7].set(this.max.x,this.max.y,this.max.z).applyMatrix4(e),this.setFromPoints(nr),this)}translate(e){return this.min.add(e),this.max.add(e),this}equals(e){return e.min.equals(this.min)&&e.max.equals(this.max)}toJSON(){return{min:this.min.toArray(),max:this.max.toArray()}}fromJSON(e){return this.min.fromArray(e.min),this.max.fromArray(e.max),this}}const nr=[new he,new he,new he,new he,new he,new he,new he,new he],_i=new he,Pl=new ha,$s=new he,qs=new he,Ys=new he,Lr=new he,Dr=new he,is=new he,to=new he,Ll=new he,Dl=new he,rs=new he,Zy=[1,0,0,0,1,0,0,0,1];function bd(r,e,t,s,o){for(let l=0,u=r.length-3;l<=u;l+=3){rs.fromArray(r,l);const f=o.x*Math.abs(rs.x)+o.y*Math.abs(rs.y)+o.z*Math.abs(rs.z),p=e.dot(rs),m=t.dot(rs),g=s.dot(rs);if(Math.max(-Math.max(p,m,g),Math.min(p,m,g))>f)return!1}return!0}const an=new he,Il=new xt;let Jy=0;class Gi extends ms{constructor(e,t,s=!1){if(super(),Array.isArray(e))throw new TypeError("THREE.BufferAttribute: array should be a Typed Array.");this.isBufferAttribute=!0,Object.defineProperty(this,"id",{value:Jy++}),this.name="",this.array=e,this.itemSize=t,this.count=e!==void 0?e.length/t:0,this.normalized=s,this.usage=Cy,this.updateRanges=[],this.gpuType=Si,this.version=0,this._normalizationScale=e!==void 0?Zf(e):void 0}onUploadCallback(){}set needsUpdate(e){e===!0&&this.version++}setUsage(e){return this.usage=e,this}addUpdateRange(e,t){this.updateRanges.push({start:e,count:t})}clearUpdateRanges(){this.updateRanges.length=0}copy(e){return this.name=e.name,this.array=new e.array.constructor(e.array),this.itemSize=e.itemSize,this.count=e.count,this.normalized=e.normalized,this.usage=e.usage,this.gpuType=e.gpuType,this._normalizationScale=e._normalizationScale,this}copyAt(e,t,s){e*=this.itemSize,s*=t.itemSize;for(let o=0,l=this.itemSize;o<l;o++)this.array[e+o]=t.array[s+o];return this}copyArray(e){return this.array.set(e),this}applyMatrix3(e){if(this.itemSize===2)for(let t=0,s=this.count;t<s;t++)Il.fromBufferAttribute(this,t),Il.applyMatrix3(e),this.setXY(t,Il.x,Il.y);else if(this.itemSize===3)for(let t=0,s=this.count;t<s;t++)an.fromBufferAttribute(this,t),an.applyMatrix3(e),this.setXYZ(t,an.x,an.y,an.z);return this}applyMatrix4(e){for(let t=0,s=this.count;t<s;t++)an.fromBufferAttribute(this,t),an.applyMatrix4(e),this.setXYZ(t,an.x,an.y,an.z);return this}applyNormalMatrix(e){for(let t=0,s=this.count;t<s;t++)an.fromBufferAttribute(this,t),an.applyNormalMatrix(e),this.setXYZ(t,an.x,an.y,an.z);return this}transformDirection(e){for(let t=0,s=this.count;t<s;t++)an.fromBufferAttribute(this,t),an.transformDirection(e),this.setXYZ(t,an.x,an.y,an.z);return this}set(e,t=0){return this.array.set(e,t),this}getComponent(e,t){let s=this.array[e*this.itemSize+t];return this.normalized&&(s=this._denormalize(s)),s}setComponent(e,t,s){return this.normalized&&(s=this._normalize(s)),this.array[e*this.itemSize+t]=s,this}getX(e){let t=this.array[e*this.itemSize];return this.normalized&&(t=this._denormalize(t)),t}setX(e,t){return this.normalized&&(t=this._normalize(t)),this.array[e*this.itemSize]=t,this}getY(e){let t=this.array[e*this.itemSize+1];return this.normalized&&(t=this._denormalize(t)),t}setY(e,t){return this.normalized&&(t=this._normalize(t)),this.array[e*this.itemSize+1]=t,this}getZ(e){let t=this.array[e*this.itemSize+2];return this.normalized&&(t=this._denormalize(t)),t}setZ(e,t){return this.normalized&&(t=this._normalize(t)),this.array[e*this.itemSize+2]=t,this}getW(e){let t=this.array[e*this.itemSize+3];return this.normalized&&(t=this._denormalize(t)),t}setW(e,t){return this.normalized&&(t=this._normalize(t)),this.array[e*this.itemSize+3]=t,this}setXY(e,t,s){return e*=this.itemSize,this.normalized&&(t=this._normalize(t),s=this._normalize(s)),this.array[e+0]=t,this.array[e+1]=s,this}setXYZ(e,t,s,o){return e*=this.itemSize,this.normalized&&(t=this._normalize(t),s=this._normalize(s),o=this._normalize(o)),this.array[e+0]=t,this.array[e+1]=s,this.array[e+2]=o,this}setXYZW(e,t,s,o,l){return e*=this.itemSize,this.normalized&&(t=this._normalize(t),s=this._normalize(s),o=this._normalize(o),l=this._normalize(l)),this.array[e+0]=t,this.array[e+1]=s,this.array[e+2]=o,this.array[e+3]=l,this}onUpload(e){return this.onUploadCallback=e,this}clone(){return new this.constructor(this.array,this.itemSize).copy(this)}toJSON(){const e={itemSize:this.itemSize,type:this.array.constructor.name,array:Array.from(this.array),normalized:this.normalized};return e.name=this.name,e.usage=this.usage,e.gpuType=this.gpuType,e}dispose(){this.dispatchEvent({type:"dispose"})}_denormalize(e){const t=this._normalizationScale;return t!==void 0?Math.max(e/t,-1):Uy(e,this.array)}_normalize(e){const t=this._normalizationScale;return t!==void 0?Math.round(e*t):Fy(e,this.array)}}class t_ extends Gi{constructor(e,t,s){super(new Uint16Array(e),t,s)}}class n_ extends Gi{constructor(e,t,s){super(new Uint32Array(e),t,s)}}class wi extends Gi{constructor(e,t,s){super(new Float32Array(e),t,s)}}const Qy=new ha,no=new he,Ad=new he;class Qf{constructor(e=new he,t=-1){this.isSphere=!0,this.center=e,this.radius=t}set(e,t){return this.center.copy(e),this.radius=t,this}setFromPoints(e,t){const s=this.center;t!==void 0?s.copy(t):Qy.setFromPoints(e).getCenter(s);let o=0;for(let l=0,u=e.length;l<u;l++)o=Math.max(o,s.distanceToSquared(e[l]));return this.radius=Math.sqrt(o),this}copy(e){return this.center.copy(e.center),this.radius=e.radius,this}isEmpty(){return this.radius<0}makeEmpty(){return this.center.set(0,0,0),this.radius=-1,this}containsPoint(e){return this.radius>=0&&e.distanceToSquared(this.center)<=this.radius*this.radius}distanceToPoint(e){return e.distanceTo(this.center)-this.radius}intersectsSphere(e){if(this.isEmpty()||e.isEmpty())return!1;const t=this.radius+e.radius;return e.center.distanceToSquared(this.center)<=t*t}intersectsBox(e){return e.intersectsSphere(this)}intersectsPlane(e){return Math.abs(e.distanceToPoint(this.center))<=this.radius}clampPoint(e,t){const s=this.center.distanceToSquared(e);return t.copy(e),s>this.radius*this.radius&&(t.sub(this.center).normalize(),t.multiplyScalar(this.radius).add(this.center)),t}getBoundingBox(e){return this.isEmpty()?(e.makeEmpty(),e):(e.set(this.center,this.center),e.expandByScalar(this.radius),e)}applyMatrix4(e){return this.center.applyMatrix4(e),this.radius=this.radius*e.getMaxScaleOnAxis(),this}translate(e){return this.center.add(e),this}expandByPoint(e){if(this.isEmpty())return this.center.copy(e),this.radius=0,this;no.subVectors(e,this.center);const t=no.lengthSq();if(t>this.radius*this.radius){const s=Math.sqrt(t),o=(s-this.radius)*.5;this.center.addScaledVector(no,o/s),this.radius+=o}return this}union(e){return e.isEmpty()?this:this.isEmpty()?(this.copy(e),this):(this.center.equals(e.center)===!0?this.radius=Math.max(this.radius,e.radius):(Ad.subVectors(e.center,this.center).setLength(e.radius),this.expandByPoint(no.copy(e.center).add(Ad)),this.expandByPoint(no.copy(e.center).sub(Ad))),this)}equals(e){return e.center.equals(this.center)&&e.radius===this.radius}clone(){return new this.constructor().copy(this)}toJSON(){return{radius:this.radius,center:this.center.toArray()}}fromJSON(e){return this.radius=e.radius,this.center.fromArray(e.center),this}}let eM=0;const ai=new Zt,Rd=new oi,Ks=new he,Zn=new ha,io=new ha,Ii=new he,Ul=new he,Fl=new he;class fr extends ms{constructor(){super(),this.isBufferGeometry=!0,Object.defineProperty(this,"id",{value:eM++}),this.uuid=vo(),this.name="",this.type="BufferGeometry",this.index=null,this.indirect=null,this.indirectOffset=0,this.attributes={},this.morphAttributes={},this.morphTargetsRelative=!1,this.groups=[],this.boundingBox=null,this.boundingSphere=null,this.drawRange={start:0,count:1/0},this.userData={},this._transformed=!1}getIndex(){return this.index}setIndex(e){return Array.isArray(e)?this.index=new(Ny(e)?n_:t_)(e,1):this.index=e,this}setIndirect(e,t=0){return this.indirect=e,this.indirectOffset=t,this}getIndirect(){return this.indirect}getAttribute(e){return this.attributes[e]}setAttribute(e,t){return this.attributes[e]=t,this}deleteAttribute(e){return delete this.attributes[e],this}hasAttribute(e){return this.attributes[e]!==void 0}addGroup(e,t,s=0){this.groups.push({start:e,count:t,materialIndex:s})}clearGroups(){this.groups=[]}setDrawRange(e,t){this.drawRange.start=e,this.drawRange.count=t}applyMatrix4(e){const t=this.attributes.position;t!==void 0&&(t.applyMatrix4(e),t.needsUpdate=!0);const s=this.attributes.normal;if(s!==void 0){const l=new dt().getNormalMatrix(e);s.applyNormalMatrix(l),s.needsUpdate=!0}const o=this.attributes.tangent;return o!==void 0&&(o.transformDirection(e),o.needsUpdate=!0),this.boundingBox!==null&&this.computeBoundingBox(),this.boundingSphere!==null&&this.computeBoundingSphere(),this._transformed=!0,this}applyQuaternion(e){return ai.makeRotationFromQuaternion(e),this.applyMatrix4(ai),this}rotateX(e){return ai.makeRotationX(e),this.applyMatrix4(ai),this}rotateY(e){return ai.makeRotationY(e),this.applyMatrix4(ai),this}rotateZ(e){return ai.makeRotationZ(e),this.applyMatrix4(ai),this}translate(e,t,s){return ai.makeTranslation(e,t,s),this.applyMatrix4(ai),this}scale(e,t,s){return ai.makeScale(e,t,s),this.applyMatrix4(ai),this}lookAt(e){return Rd.lookAt(e),Rd.updateMatrix(),this.applyMatrix4(Rd.matrix),this}center(){return this.computeBoundingBox(),this.boundingBox.getCenter(Ks).negate(),this.translate(Ks.x,Ks.y,Ks.z),this}setFromPoints(e){const t=this.getAttribute("position");if(t===void 0){const s=[];for(let o=0,l=e.length;o<l;o++){const u=e[o];s.push(u.x,u.y,u.z||0)}this.setAttribute("position",new wi(s,3))}else{const s=Math.min(e.length,t.count);for(let o=0;o<s;o++){const l=e[o];t.setXYZ(o,l.x,l.y,l.z||0)}e.length>t.count&&ct("BufferGeometry: Buffer size too small for points data. Use .dispose() and create a new geometry."),t.needsUpdate=!0}return this}computeBoundingBox(){this.boundingBox===null&&(this.boundingBox=new ha);const e=this.attributes.position,t=this.morphAttributes.position;if(e&&e.isGLBufferAttribute){Nt("BufferGeometry.computeBoundingBox(): GLBufferAttribute requires a manual bounding box.",this),this.boundingBox.set(new he(-1/0,-1/0,-1/0),new he(1/0,1/0,1/0));return}if(e!==void 0){if(this.boundingBox.setFromBufferAttribute(e),t)for(let s=0,o=t.length;s<o;s++){const l=t[s];Zn.setFromBufferAttribute(l),this.morphTargetsRelative?(Ul.addVectors(this.boundingBox.min,Zn.min),Fl.addVectors(this.boundingBox.max,Zn.max),this.boundingBox.expandByPoint(Ul),this.boundingBox.expandByPoint(Fl)):(this.boundingBox.expandByPoint(Zn.min),this.boundingBox.expandByPoint(Zn.max))}}else this.boundingBox.makeEmpty();(isNaN(this.boundingBox.min.x)||isNaN(this.boundingBox.min.y)||isNaN(this.boundingBox.min.z))&&Nt('BufferGeometry.computeBoundingBox(): Computed min/max have NaN values. The "position" attribute is likely to have NaN values.',this)}computeBoundingSphere(){this.boundingSphere===null&&(this.boundingSphere=new Qf);const e=this.attributes.position,t=this.morphAttributes.position;if(e&&e.isGLBufferAttribute){Nt("BufferGeometry.computeBoundingSphere(): GLBufferAttribute requires a manual bounding sphere.",this),this.boundingSphere.set(new he,1/0);return}if(e){const s=this.boundingSphere.center;if(Zn.setFromBufferAttribute(e),t)for(let l=0,u=t.length;l<u;l++){const f=t[l];io.setFromBufferAttribute(f),this.morphTargetsRelative?(Ul.addVectors(Zn.min,io.min),Fl.addVectors(Zn.max,io.max),Zn.expandByPoint(Ul),Zn.expandByPoint(Fl)):(Zn.expandByPoint(io.min),Zn.expandByPoint(io.max))}Zn.getCenter(s);let o=0;for(let l=0,u=e.count;l<u;l++)Ii.fromBufferAttribute(e,l),o=Math.max(o,s.distanceToSquared(Ii));if(t)for(let l=0,u=t.length;l<u;l++){const f=t[l],p=this.morphTargetsRelative;for(let m=0,g=f.count;m<g;m++)Ii.fromBufferAttribute(f,m),p&&(Ks.fromBufferAttribute(e,m),Ii.add(Ks)),o=Math.max(o,s.distanceToSquared(Ii))}this.boundingSphere.radius=Math.sqrt(o),isNaN(this.boundingSphere.radius)&&Nt('BufferGeometry.computeBoundingSphere(): Computed radius is NaN. The "position" attribute is likely to have NaN values.',this)}}computeTangents(){const e=this.index,t=this.attributes;if(e===null||t.position===void 0||t.normal===void 0||t.uv===void 0){Nt("BufferGeometry: .computeTangents() failed. Missing required attributes (index, position, normal or uv)");return}const s=t.position,o=t.normal,l=t.uv;let u=this.getAttribute("tangent");(u===void 0||u.count!==s.count)&&(u=new Gi(new Float32Array(4*s.count),4),this.setAttribute("tangent",u));const f=[],p=[],m=new Uint8Array(s.count);for(let X=0;X<s.count;X++)f[X]=new he,p[X]=new he;const g=new he,x=new he,_=new he,w=new xt,E=new xt,A=new xt,S=new he,y=new he;function P(X,O,L){m[X]=m[O]=m[L]=1,g.fromBufferAttribute(s,X),x.fromBufferAttribute(s,O),_.fromBufferAttribute(s,L),w.fromBufferAttribute(l,X),E.fromBufferAttribute(l,O),A.fromBufferAttribute(l,L),x.sub(g),_.sub(g),E.sub(w),A.sub(w);const W=1/(E.x*A.y-A.x*E.y);isFinite(W)&&(S.copy(x).multiplyScalar(A.y).addScaledVector(_,-E.y).multiplyScalar(W),y.copy(_).multiplyScalar(E.x).addScaledVector(x,-A.x).multiplyScalar(W),f[X].add(S),f[O].add(S),f[L].add(S),p[X].add(y),p[O].add(y),p[L].add(y))}let U=this.groups;U.length===0&&(U=[{start:0,count:e.count}]);for(let X=0,O=U.length;X<O;++X){const L=U[X],W=L.start,V=L.count;for(let Z=W,re=Math.min(e.count,W+V);Z<re;Z+=3)P(e.getX(Z+0),e.getX(Z+1),e.getX(Z+2))}const I=new he,k=new he,N=new he,M=new he;function C(X){N.fromBufferAttribute(o,X),M.copy(N);const O=f[X];I.copy(O),I.sub(N.multiplyScalar(N.dot(O))).normalize(),I.lengthSq()===0&&(Math.abs(M.x)<.9?I.set(1,0,0):I.set(0,1,0),I.crossVectors(M,I).normalize()),k.crossVectors(M,O);const W=k.dot(p[X])<0?-1:1;u.setXYZW(X,I.x,I.y,I.z,W)}for(let X=0,O=s.count;X<O;++X)m[X]&&C(X);this._transformed=!0}computeVertexNormals(){const e=this.index,t=this.getAttribute("position");if(t!==void 0){let s=this.getAttribute("normal");if(s===void 0||s.count!==t.count)s=new Gi(new Float32Array(t.count*3),3),this.setAttribute("normal",s);else for(let _=0,w=s.count;_<w;_++)s.setXYZ(_,0,0,0);const o=new he,l=new he,u=new he,f=new he,p=new he,m=new he,g=new he,x=new he;if(e)for(let _=0,w=e.count;_<w;_+=3){const E=e.getX(_+0),A=e.getX(_+1),S=e.getX(_+2);o.fromBufferAttribute(t,E),l.fromBufferAttribute(t,A),u.fromBufferAttribute(t,S),g.subVectors(u,l),x.subVectors(o,l),g.cross(x),f.fromBufferAttribute(s,E),p.fromBufferAttribute(s,A),m.fromBufferAttribute(s,S),f.add(g),p.add(g),m.add(g),s.setXYZ(E,f.x,f.y,f.z),s.setXYZ(A,p.x,p.y,p.z),s.setXYZ(S,m.x,m.y,m.z)}else for(let _=0,w=t.count;_<w;_+=3)o.fromBufferAttribute(t,_+0),l.fromBufferAttribute(t,_+1),u.fromBufferAttribute(t,_+2),g.subVectors(u,l),x.subVectors(o,l),g.cross(x),s.setXYZ(_+0,g.x,g.y,g.z),s.setXYZ(_+1,g.x,g.y,g.z),s.setXYZ(_+2,g.x,g.y,g.z);this.normalizeNormals(),s.needsUpdate=!0}}normalizeNormals(){const e=this.attributes.normal;for(let t=0,s=e.count;t<s;t++)Ii.fromBufferAttribute(e,t),Ii.normalize(),e.setXYZ(t,Ii.x,Ii.y,Ii.z)}toNonIndexed(){function e(f,p){const m=f.array,g=f.itemSize,x=f.normalized,_=new m.constructor(p.length*g);let w=0,E=0;for(let A=0,S=p.length;A<S;A++){f.isInterleavedBufferAttribute?w=p[A]*f.data.stride+f.offset:w=p[A]*g;for(let y=0;y<g;y++)_[E++]=m[w++]}return new Gi(_,g,x)}if(this.index===null)return ct("BufferGeometry.toNonIndexed(): BufferGeometry is already non-indexed."),this;const t=new fr,s=this.index.array,o=this.attributes;for(const f in o){const p=o[f],m=e(p,s);t.setAttribute(f,m)}const l=this.morphAttributes;for(const f in l){const p=[],m=l[f];for(let g=0,x=m.length;g<x;g++){const _=m[g],w=e(_,s);p.push(w)}t.morphAttributes[f]=p}t.morphTargetsRelative=this.morphTargetsRelative;const u=this.groups;for(let f=0,p=u.length;f<p;f++){const m=u[f];t.addGroup(m.start,m.count,m.materialIndex)}return t}toJSON(){const e={metadata:{version:4.7,type:"BufferGeometry",generator:"BufferGeometry.toJSON"}};if(e.uuid=this.uuid,e.type=this.parameters!==void 0&&this._transformed===!0?"BufferGeometry":this.type,e.name=this.name,Object.keys(this.userData).length>0&&(e.userData=this.userData),this.parameters!==void 0&&this._transformed!==!0){const p=this.parameters;for(const m in p)p[m]!==void 0&&(e[m]=p[m]);return e}e.data={attributes:{}};const t=this.index;t!==null&&(e.data.index={type:t.array.constructor.name,array:Array.prototype.slice.call(t.array)});const s=this.attributes;for(const p in s){const m=s[p];e.data.attributes[p]=m.toJSON(e.data)}const o={};let l=!1;for(const p in this.morphAttributes){const m=this.morphAttributes[p],g=[];for(let x=0,_=m.length;x<_;x++){const w=m[x];g.push(w.toJSON(e.data))}g.length>0&&(o[p]=g,l=!0)}l&&(e.data.morphAttributes=o,e.data.morphTargetsRelative=this.morphTargetsRelative);const u=this.groups;u.length>0&&(e.data.groups=JSON.parse(JSON.stringify(u)));const f=this.boundingSphere;return f!==null&&(e.data.boundingSphere=f.toJSON()),e}clone(){return new this.constructor().copy(this)}copy(e){this.index=null,this.attributes={},this.morphAttributes={},this.groups=[],this.boundingBox=null,this.boundingSphere=null;const t={};this.name=e.name;const s=e.index;s!==null&&this.setIndex(s.clone());const o=e.attributes;for(const m in o){const g=o[m];this.setAttribute(m,g.clone(t))}const l=e.morphAttributes;for(const m in l){const g=[],x=l[m];for(let _=0,w=x.length;_<w;_++)g.push(x[_].clone(t));this.morphAttributes[m]=g}this.morphTargetsRelative=e.morphTargetsRelative;const u=e.groups;for(let m=0,g=u.length;m<g;m++){const x=u[m];this.addGroup(x.start,x.count,x.materialIndex)}const f=e.boundingBox;f!==null&&(this.boundingBox=f.clone());const p=e.boundingSphere;return p!==null&&(this.boundingSphere=p.clone()),this.drawRange.start=e.drawRange.start,this.drawRange.count=e.drawRange.count,this.userData=e.userData,this._transformed=e._transformed,this}dispose(){this.dispatchEvent({type:"dispose"})}}const Cd=new he,tM=new he,nM=new dt;class Ur{constructor(e=new he(1,0,0),t=0){this.isPlane=!0,this.normal=e,this.constant=t}set(e,t){return this.normal.copy(e),this.constant=t,this}setComponents(e,t,s,o){return this.normal.set(e,t,s),this.constant=o,this}setFromNormalAndCoplanarPoint(e,t){return this.normal.copy(e),this.constant=-t.dot(this.normal),this}setFromCoplanarPoints(e,t,s){const o=Cd.subVectors(s,t).cross(tM.subVectors(e,t)).normalize();return this.setFromNormalAndCoplanarPoint(o,e),this}copy(e){return this.normal.copy(e.normal),this.constant=e.constant,this}normalize(){const e=1/this.normal.length();return this.normal.multiplyScalar(e),this.constant*=e,this}negate(){return this.constant*=-1,this.normal.negate(),this}distanceToPoint(e){return this.normal.dot(e)+this.constant}distanceToSphere(e){return this.distanceToPoint(e.center)-e.radius}projectPoint(e,t){return t.copy(e).addScaledVector(this.normal,-this.distanceToPoint(e))}intersectLine(e,t,s=!0){const o=e.delta(Cd),l=this.normal.dot(o);if(l===0)return this.distanceToPoint(e.start)===0?t.copy(e.start):null;const u=-(e.start.dot(this.normal)+this.constant)/l;return s===!0&&(u<0||u>1)?null:t.copy(e.start).addScaledVector(o,u)}intersectsLine(e){const t=this.distanceToPoint(e.start),s=this.distanceToPoint(e.end);return t<0&&s>0||s<0&&t>0}intersectsBox(e){return e.intersectsPlane(this)}intersectsSphere(e){return e.intersectsPlane(this)}coplanarPoint(e){return e.copy(this.normal).multiplyScalar(-this.constant)}applyMatrix4(e,t){const s=t||nM.getNormalMatrix(e),o=this.coplanarPoint(Cd).applyMatrix4(e),l=this.normal.applyMatrix3(s).normalize();return this.constant=-o.dot(l),this}translate(e){return this.constant-=e.dot(this.normal),this}equals(e){return e.normal.equals(this.normal)&&e.constant===this.constant}clone(){return new this.constructor().copy(this)}toJSON(){return{normal:this.normal.toArray(),constant:this.constant}}fromJSON(e){return this.normal.fromArray(e.normal),this.constant=e.constant,this}}let iM=0;class _o extends ms{constructor(){super(),this.isMaterial=!0,Object.defineProperty(this,"id",{value:iM++}),this.uuid=vo(),this.name="",this.type="Material",this.blending=lo,this.side=ds,this.vertexColors=!1,this.opacity=1,this.transparent=!1,this.alphaHash=!1,this.blendSrc=Nv,this.blendDst=Pv,this.blendEquation=Qs,this.blendSrcAlpha=null,this.blendDstAlpha=null,this.blendEquationAlpha=null,this.blendColor=new wt(0,0,0),this.blendAlpha=0,this.depthFunc=fo,this.depthTest=!0,this.depthWrite=!0,this.stencilWriteMask=255,this.stencilFunc=Ey,this.stencilRef=0,this.stencilFuncMask=255,this.stencilFail=od,this.stencilZFail=od,this.stencilZPass=od,this.stencilWrite=!1,this.clippingPlanes=null,this.clipIntersection=!1,this.clipShadows=!1,this.shadowSide=null,this.colorWrite=!0,this.precision=null,this.polygonOffset=!1,this.polygonOffsetFactor=0,this.polygonOffsetUnits=0,this.dithering=!1,this.alphaToCoverage=!1,this.premultipliedAlpha=!1,this.forceSinglePass=!1,this.allowOverride=!0,this.visible=!0,this.toneMapped=!0,this.userData={},this.version=0,this._alphaTest=0}get alphaTest(){return this._alphaTest}set alphaTest(e){this._alphaTest>0!=e>0&&this.version++,this._alphaTest=e}onBeforeRender(){}onBeforeCompile(){}customProgramCacheKey(){return this.onBeforeCompile.toString()}setValues(e){if(e!==void 0)for(const t in e){const s=e[t];if(s===void 0){ct(`Material: parameter '${t}' has value of undefined.`);continue}const o=this[t];if(o===void 0){ct(`Material: '${t}' is not a property of THREE.${this.type}.`);continue}o&&o.isColor?o.set(s):o&&o.isVector2&&s&&s.isVector2||o&&o.isEuler&&s&&s.isEuler||o&&o.isVector3&&s&&s.isVector3?o.copy(s):this[t]=s}}toJSON(e){const t=e===void 0||typeof e=="string";t&&(e={textures:{},images:{}});const s={metadata:{version:4.7,type:"Material",generator:"Material.toJSON"}};s.uuid=this.uuid,s.type=this.type,s.blending=this.blending,s.side=this.side,s.shadowSide=this.shadowSide,s.vertexColors=this.vertexColors,s.opacity=this.opacity,s.transparent=this.transparent,s.blendSrc=this.blendSrc,s.blendDst=this.blendDst,s.blendEquation=this.blendEquation,s.blendSrcAlpha=this.blendSrcAlpha,s.blendDstAlpha=this.blendDstAlpha,s.blendEquationAlpha=this.blendEquationAlpha,s.blendColor=this.blendColor.getHex(),s.blendAlpha=this.blendAlpha,s.depthFunc=this.depthFunc,s.depthTest=this.depthTest,s.depthWrite=this.depthWrite,s.colorWrite=this.colorWrite,s.clipIntersection=this.clipIntersection,s.clipShadows=this.clipShadows,s.stencilWriteMask=this.stencilWriteMask,s.stencilFunc=this.stencilFunc,s.stencilRef=this.stencilRef,s.stencilFuncMask=this.stencilFuncMask,s.stencilFail=this.stencilFail,s.stencilZFail=this.stencilZFail,s.stencilZPass=this.stencilZPass,s.stencilWrite=this.stencilWrite,s.polygonOffset=this.polygonOffset,s.polygonOffsetFactor=this.polygonOffsetFactor,s.polygonOffsetUnits=this.polygonOffsetUnits,s.dithering=this.dithering,s.alphaTest=this.alphaTest,s.alphaHash=this.alphaHash,s.alphaToCoverage=this.alphaToCoverage,s.premultipliedAlpha=this.premultipliedAlpha,s.forceSinglePass=this.forceSinglePass,s.allowOverride=this.allowOverride,s.visible=this.visible,s.toneMapped=this.toneMapped,s.name=this.name,this.color&&this.color.isColor&&(s.color=this.color.getHex()),this.roughness!==void 0&&(s.roughness=this.roughness),this.metalness!==void 0&&(s.metalness=this.metalness),this.sheen!==void 0&&(s.sheen=this.sheen),this.sheenColor&&this.sheenColor.isColor&&(s.sheenColor=this.sheenColor.getHex()),this.sheenRoughness!==void 0&&(s.sheenRoughness=this.sheenRoughness),this.emissive&&this.emissive.isColor&&(s.emissive=this.emissive.getHex()),this.emissiveIntensity!==void 0&&(s.emissiveIntensity=this.emissiveIntensity),this.specular&&this.specular.isColor&&(s.specular=this.specular.getHex()),this.specularIntensity!==void 0&&(s.specularIntensity=this.specularIntensity),this.specularColor&&this.specularColor.isColor&&(s.specularColor=this.specularColor.getHex()),this.shininess!==void 0&&(s.shininess=this.shininess),this.clearcoat!==void 0&&(s.clearcoat=this.clearcoat),this.clearcoatRoughness!==void 0&&(s.clearcoatRoughness=this.clearcoatRoughness),this.diffuseRoughness!==void 0&&(s.diffuseRoughness=this.diffuseRoughness),this.diffuseRoughnessMap&&this.diffuseRoughnessMap.isTexture&&(s.diffuseRoughnessMap=this.diffuseRoughnessMap.toJSON(e).uuid),this.clearcoatMap&&this.clearcoatMap.isTexture&&(s.clearcoatMap=this.clearcoatMap.toJSON(e).uuid),this.clearcoatRoughnessMap&&this.clearcoatRoughnessMap.isTexture&&(s.clearcoatRoughnessMap=this.clearcoatRoughnessMap.toJSON(e).uuid),this.clearcoatNormalMap&&this.clearcoatNormalMap.isTexture&&(s.clearcoatNormalMap=this.clearcoatNormalMap.toJSON(e).uuid,s.clearcoatNormalScale=this.clearcoatNormalScale.toArray()),this.sheenColorMap&&this.sheenColorMap.isTexture&&(s.sheenColorMap=this.sheenColorMap.toJSON(e).uuid),this.sheenRoughnessMap&&this.sheenRoughnessMap.isTexture&&(s.sheenRoughnessMap=this.sheenRoughnessMap.toJSON(e).uuid),this.dispersion!==void 0&&(s.dispersion=this.dispersion),this.retroreflectivity!==void 0&&(s.retroreflectivity=this.retroreflectivity),this.iridescence!==void 0&&(s.iridescence=this.iridescence),this.iridescenceIOR!==void 0&&(s.iridescenceIOR=this.iridescenceIOR),this.iridescenceThicknessMinimum!==void 0&&(s.iridescenceThicknessMinimum=this.iridescenceThicknessMinimum),this.iridescenceThicknessMaximum!==void 0&&(s.iridescenceThicknessMaximum=this.iridescenceThicknessMaximum),this.iridescenceMap&&this.iridescenceMap.isTexture&&(s.iridescenceMap=this.iridescenceMap.toJSON(e).uuid),this.iridescenceThicknessMap&&this.iridescenceThicknessMap.isTexture&&(s.iridescenceThicknessMap=this.iridescenceThicknessMap.toJSON(e).uuid),this.anisotropy!==void 0&&(s.anisotropy=this.anisotropy),this.anisotropyRotation!==void 0&&(s.anisotropyRotation=this.anisotropyRotation),this.anisotropyMap&&this.anisotropyMap.isTexture&&(s.anisotropyMap=this.anisotropyMap.toJSON(e).uuid),this.map&&this.map.isTexture&&(s.map=this.map.toJSON(e).uuid),this.matcap&&this.matcap.isTexture&&(s.matcap=this.matcap.toJSON(e).uuid),this.alphaMap&&this.alphaMap.isTexture&&(s.alphaMap=this.alphaMap.toJSON(e).uuid),this.lightMap&&this.lightMap.isTexture&&(s.lightMap=this.lightMap.toJSON(e).uuid,s.lightMapIntensity=this.lightMapIntensity),this.aoMap&&this.aoMap.isTexture&&(s.aoMap=this.aoMap.toJSON(e).uuid,s.aoMapIntensity=this.aoMapIntensity),this.bumpMap&&this.bumpMap.isTexture&&(s.bumpMap=this.bumpMap.toJSON(e).uuid,s.bumpScale=this.bumpScale),this.normalMap&&this.normalMap.isTexture&&(s.normalMap=this.normalMap.toJSON(e).uuid,s.normalMapType=this.normalMapType,s.normalScale=this.normalScale.toArray()),this.displacementMap&&this.displacementMap.isTexture&&(s.displacementMap=this.displacementMap.toJSON(e).uuid,s.displacementScale=this.displacementScale,s.displacementBias=this.displacementBias),this.roughnessMap&&this.roughnessMap.isTexture&&(s.roughnessMap=this.roughnessMap.toJSON(e).uuid),this.metalnessMap&&this.metalnessMap.isTexture&&(s.metalnessMap=this.metalnessMap.toJSON(e).uuid),this.emissiveMap&&this.emissiveMap.isTexture&&(s.emissiveMap=this.emissiveMap.toJSON(e).uuid),this.specularMap&&this.specularMap.isTexture&&(s.specularMap=this.specularMap.toJSON(e).uuid),this.specularIntensityMap&&this.specularIntensityMap.isTexture&&(s.specularIntensityMap=this.specularIntensityMap.toJSON(e).uuid),this.specularColorMap&&this.specularColorMap.isTexture&&(s.specularColorMap=this.specularColorMap.toJSON(e).uuid),this.envMap&&this.envMap.isTexture&&(s.envMap=this.envMap.toJSON(e).uuid,this.combine!==void 0&&(s.combine=this.combine)),this.envMapRotation!==void 0&&(s.envMapRotation=this.envMapRotation.toArray()),this.envMapIntensity!==void 0&&(s.envMapIntensity=this.envMapIntensity),this.reflectivity!==void 0&&(s.reflectivity=this.reflectivity),this.refractionRatio!==void 0&&(s.refractionRatio=this.refractionRatio),this.gradientMap&&this.gradientMap.isTexture&&(s.gradientMap=this.gradientMap.toJSON(e).uuid),this.transmission!==void 0&&(s.transmission=this.transmission),this.transmissionMap&&this.transmissionMap.isTexture&&(s.transmissionMap=this.transmissionMap.toJSON(e).uuid),this.thickness!==void 0&&(s.thickness=this.thickness),this.thicknessMap&&this.thicknessMap.isTexture&&(s.thicknessMap=this.thicknessMap.toJSON(e).uuid),this.attenuationDistance!==void 0&&(s.attenuationDistance=this.attenuationDistance),this.attenuationColor!==void 0&&(s.attenuationColor=this.attenuationColor.getHex()),this.size!==void 0&&(s.size=this.size),this.sizeAttenuation!==void 0&&(s.sizeAttenuation=this.sizeAttenuation),Array.isArray(this.clippingPlanes)&&this.clippingPlanes.length>0&&(s.clippingPlanes=this.clippingPlanes.map(l=>l.toJSON())),this.rotation!==void 0&&(s.rotation=this.rotation),this.depthPacking!==void 0&&(s.depthPacking=this.depthPacking),this.linewidth!==void 0&&(s.linewidth=this.linewidth),this.linecap!==void 0&&(s.linecap=this.linecap),this.linejoin!==void 0&&(s.linejoin=this.linejoin),this.dashSize!==void 0&&(s.dashSize=this.dashSize),this.gapSize!==void 0&&(s.gapSize=this.gapSize),this.scale!==void 0&&(s.scale=this.scale),this.wireframe!==void 0&&(s.wireframe=this.wireframe),this.wireframeLinewidth!==void 0&&(s.wireframeLinewidth=this.wireframeLinewidth),this.wireframeLinecap!==void 0&&(s.wireframeLinecap=this.wireframeLinecap),this.wireframeLinejoin!==void 0&&(s.wireframeLinejoin=this.wireframeLinejoin),this.flatShading!==void 0&&(s.flatShading=this.flatShading),this.fog!==void 0&&(s.fog=this.fog),Object.keys(this.userData).length>0&&(s.userData=this.userData);function o(l){const u=[];for(const f in l){const p=l[f];delete p.metadata,u.push(p)}return u}if(t){const l=o(e.textures),u=o(e.images);l.length>0&&(s.textures=l),u.length>0&&(s.images=u)}return s}fromJSON(e,t){if(e.uuid!==void 0&&(this.uuid=e.uuid),e.name!==void 0&&(this.name=e.name),e.color!==void 0&&this.color!==void 0&&this.color.setHex(e.color),e.roughness!==void 0&&(this.roughness=e.roughness),e.metalness!==void 0&&(this.metalness=e.metalness),e.sheen!==void 0&&(this.sheen=e.sheen),e.sheenColor!==void 0&&(this.sheenColor=new wt().setHex(e.sheenColor)),e.sheenRoughness!==void 0&&(this.sheenRoughness=e.sheenRoughness),e.emissive!==void 0&&this.emissive!==void 0&&this.emissive.setHex(e.emissive),e.specular!==void 0&&this.specular!==void 0&&this.specular.setHex(e.specular),e.specularIntensity!==void 0&&(this.specularIntensity=e.specularIntensity),e.specularColor!==void 0&&this.specularColor!==void 0&&this.specularColor.setHex(e.specularColor),e.shininess!==void 0&&(this.shininess=e.shininess),e.clearcoat!==void 0&&(this.clearcoat=e.clearcoat),e.clearcoatRoughness!==void 0&&(this.clearcoatRoughness=e.clearcoatRoughness),e.diffuseRoughness!==void 0&&(this.diffuseRoughness=e.diffuseRoughness),e.dispersion!==void 0&&(this.dispersion=e.dispersion),e.retroreflectivity!==void 0&&(this.retroreflectivity=e.retroreflectivity),e.iridescence!==void 0&&(this.iridescence=e.iridescence),e.iridescenceIOR!==void 0&&(this.iridescenceIOR=e.iridescenceIOR),e.iridescenceThicknessMinimum!==void 0&&(this.iridescenceThicknessMinimum=e.iridescenceThicknessMinimum),e.iridescenceThicknessMaximum!==void 0&&(this.iridescenceThicknessMaximum=e.iridescenceThicknessMaximum),e.iridescenceThicknessRange!==void 0&&(this.iridescenceThicknessMinimum=e.iridescenceThicknessRange[0],this.iridescenceThicknessMaximum=e.iridescenceThicknessRange[1]),e.transmission!==void 0&&(this.transmission=e.transmission),e.thickness!==void 0&&(this.thickness=e.thickness),e.attenuationDistance!==void 0&&(this.attenuationDistance=e.attenuationDistance===null?1/0:e.attenuationDistance),e.attenuationColor!==void 0&&this.attenuationColor!==void 0&&this.attenuationColor.setHex(e.attenuationColor),e.anisotropy!==void 0&&(this.anisotropy=e.anisotropy),e.anisotropyRotation!==void 0&&(this.anisotropyRotation=e.anisotropyRotation),e.fog!==void 0&&(this.fog=e.fog),e.flatShading!==void 0&&(this.flatShading=e.flatShading),e.blending!==void 0&&(this.blending=e.blending),e.combine!==void 0&&(this.combine=e.combine),e.side!==void 0&&(this.side=e.side),e.shadowSide!==void 0&&(this.shadowSide=e.shadowSide),e.opacity!==void 0&&(this.opacity=e.opacity),e.transparent!==void 0&&(this.transparent=e.transparent),e.alphaTest!==void 0&&(this.alphaTest=e.alphaTest),e.alphaHash!==void 0&&(this.alphaHash=e.alphaHash),e.depthFunc!==void 0&&(this.depthFunc=e.depthFunc),e.depthTest!==void 0&&(this.depthTest=e.depthTest),e.depthWrite!==void 0&&(this.depthWrite=e.depthWrite),e.colorWrite!==void 0&&(this.colorWrite=e.colorWrite),e.clippingPlanes!==void 0&&(this.clippingPlanes=e.clippingPlanes.map(s=>new Ur().fromJSON(s))),e.clipIntersection!==void 0&&(this.clipIntersection=e.clipIntersection),e.clipShadows!==void 0&&(this.clipShadows=e.clipShadows),e.depthPacking!==void 0&&(this.depthPacking=e.depthPacking),e.blendSrc!==void 0&&(this.blendSrc=e.blendSrc),e.blendDst!==void 0&&(this.blendDst=e.blendDst),e.blendEquation!==void 0&&(this.blendEquation=e.blendEquation),e.blendSrcAlpha!==void 0&&(this.blendSrcAlpha=e.blendSrcAlpha),e.blendDstAlpha!==void 0&&(this.blendDstAlpha=e.blendDstAlpha),e.blendEquationAlpha!==void 0&&(this.blendEquationAlpha=e.blendEquationAlpha),e.blendColor!==void 0&&this.blendColor!==void 0&&this.blendColor.setHex(e.blendColor),e.blendAlpha!==void 0&&(this.blendAlpha=e.blendAlpha),e.stencilWriteMask!==void 0&&(this.stencilWriteMask=e.stencilWriteMask),e.stencilFunc!==void 0&&(this.stencilFunc=e.stencilFunc),e.stencilRef!==void 0&&(this.stencilRef=e.stencilRef),e.stencilFuncMask!==void 0&&(this.stencilFuncMask=e.stencilFuncMask),e.stencilFail!==void 0&&(this.stencilFail=e.stencilFail),e.stencilZFail!==void 0&&(this.stencilZFail=e.stencilZFail),e.stencilZPass!==void 0&&(this.stencilZPass=e.stencilZPass),e.stencilWrite!==void 0&&(this.stencilWrite=e.stencilWrite),e.wireframe!==void 0&&(this.wireframe=e.wireframe),e.wireframeLinewidth!==void 0&&(this.wireframeLinewidth=e.wireframeLinewidth),e.wireframeLinecap!==void 0&&(this.wireframeLinecap=e.wireframeLinecap),e.wireframeLinejoin!==void 0&&(this.wireframeLinejoin=e.wireframeLinejoin),e.rotation!==void 0&&(this.rotation=e.rotation),e.linewidth!==void 0&&(this.linewidth=e.linewidth),e.linecap!==void 0&&(this.linecap=e.linecap),e.linejoin!==void 0&&(this.linejoin=e.linejoin),e.dashSize!==void 0&&(this.dashSize=e.dashSize),e.gapSize!==void 0&&(this.gapSize=e.gapSize),e.scale!==void 0&&(this.scale=e.scale),e.polygonOffset!==void 0&&(this.polygonOffset=e.polygonOffset),e.polygonOffsetFactor!==void 0&&(this.polygonOffsetFactor=e.polygonOffsetFactor),e.polygonOffsetUnits!==void 0&&(this.polygonOffsetUnits=e.polygonOffsetUnits),e.dithering!==void 0&&(this.dithering=e.dithering),e.alphaToCoverage!==void 0&&(this.alphaToCoverage=e.alphaToCoverage),e.premultipliedAlpha!==void 0&&(this.premultipliedAlpha=e.premultipliedAlpha),e.forceSinglePass!==void 0&&(this.forceSinglePass=e.forceSinglePass),e.allowOverride!==void 0&&(this.allowOverride=e.allowOverride),e.visible!==void 0&&(this.visible=e.visible),e.toneMapped!==void 0&&(this.toneMapped=e.toneMapped),e.userData!==void 0&&(this.userData=e.userData),e.vertexColors!==void 0&&(typeof e.vertexColors=="number"?this.vertexColors=e.vertexColors>0:this.vertexColors=e.vertexColors),e.size!==void 0&&(this.size=e.size),e.sizeAttenuation!==void 0&&(this.sizeAttenuation=e.sizeAttenuation),e.map!==void 0&&(this.map=t[e.map]||null),e.matcap!==void 0&&(this.matcap=t[e.matcap]||null),e.alphaMap!==void 0&&(this.alphaMap=t[e.alphaMap]||null),e.bumpMap!==void 0&&(this.bumpMap=t[e.bumpMap]||null),e.bumpScale!==void 0&&(this.bumpScale=e.bumpScale),e.normalMap!==void 0&&(this.normalMap=t[e.normalMap]||null),e.normalMapType!==void 0&&(this.normalMapType=e.normalMapType),e.normalScale!==void 0){let s=e.normalScale;Array.isArray(s)===!1&&(s=[s,s]),this.normalScale=new xt().fromArray(s)}return e.displacementMap!==void 0&&(this.displacementMap=t[e.displacementMap]||null),e.displacementScale!==void 0&&(this.displacementScale=e.displacementScale),e.displacementBias!==void 0&&(this.displacementBias=e.displacementBias),e.roughnessMap!==void 0&&(this.roughnessMap=t[e.roughnessMap]||null),e.metalnessMap!==void 0&&(this.metalnessMap=t[e.metalnessMap]||null),e.emissiveMap!==void 0&&(this.emissiveMap=t[e.emissiveMap]||null),e.emissiveIntensity!==void 0&&(this.emissiveIntensity=e.emissiveIntensity),e.specularMap!==void 0&&(this.specularMap=t[e.specularMap]||null),e.specularIntensityMap!==void 0&&(this.specularIntensityMap=t[e.specularIntensityMap]||null),e.specularColorMap!==void 0&&(this.specularColorMap=t[e.specularColorMap]||null),e.envMap!==void 0&&(this.envMap=t[e.envMap]||null),e.envMapRotation!==void 0&&this.envMapRotation.fromArray(e.envMapRotation),e.envMapIntensity!==void 0&&(this.envMapIntensity=e.envMapIntensity),e.reflectivity!==void 0&&(this.reflectivity=e.reflectivity),e.refractionRatio!==void 0&&(this.refractionRatio=e.refractionRatio),e.lightMap!==void 0&&(this.lightMap=t[e.lightMap]||null),e.lightMapIntensity!==void 0&&(this.lightMapIntensity=e.lightMapIntensity),e.aoMap!==void 0&&(this.aoMap=t[e.aoMap]||null),e.aoMapIntensity!==void 0&&(this.aoMapIntensity=e.aoMapIntensity),e.gradientMap!==void 0&&(this.gradientMap=t[e.gradientMap]||null),e.clearcoatMap!==void 0&&(this.clearcoatMap=t[e.clearcoatMap]||null),e.clearcoatRoughnessMap!==void 0&&(this.clearcoatRoughnessMap=t[e.clearcoatRoughnessMap]||null),e.clearcoatNormalMap!==void 0&&(this.clearcoatNormalMap=t[e.clearcoatNormalMap]||null),e.clearcoatNormalScale!==void 0&&(this.clearcoatNormalScale=new xt().fromArray(e.clearcoatNormalScale)),e.diffuseRoughnessMap!==void 0&&(this.diffuseRoughnessMap=t[e.diffuseRoughnessMap]||null),e.iridescenceMap!==void 0&&(this.iridescenceMap=t[e.iridescenceMap]||null),e.iridescenceThicknessMap!==void 0&&(this.iridescenceThicknessMap=t[e.iridescenceThicknessMap]||null),e.transmissionMap!==void 0&&(this.transmissionMap=t[e.transmissionMap]||null),e.thicknessMap!==void 0&&(this.thicknessMap=t[e.thicknessMap]||null),e.anisotropyMap!==void 0&&(this.anisotropyMap=t[e.anisotropyMap]||null),e.sheenColorMap!==void 0&&(this.sheenColorMap=t[e.sheenColorMap]||null),e.sheenRoughnessMap!==void 0&&(this.sheenRoughnessMap=t[e.sheenRoughnessMap]||null),this}clone(){return new this.constructor().copy(this)}copy(e){this.name=e.name,this.blending=e.blending,this.side=e.side,this.vertexColors=e.vertexColors,this.opacity=e.opacity,this.transparent=e.transparent,this.blendSrc=e.blendSrc,this.blendDst=e.blendDst,this.blendEquation=e.blendEquation,this.blendSrcAlpha=e.blendSrcAlpha,this.blendDstAlpha=e.blendDstAlpha,this.blendEquationAlpha=e.blendEquationAlpha,this.blendColor.copy(e.blendColor),this.blendAlpha=e.blendAlpha,this.depthFunc=e.depthFunc,this.depthTest=e.depthTest,this.depthWrite=e.depthWrite,this.stencilWriteMask=e.stencilWriteMask,this.stencilFunc=e.stencilFunc,this.stencilRef=e.stencilRef,this.stencilFuncMask=e.stencilFuncMask,this.stencilFail=e.stencilFail,this.stencilZFail=e.stencilZFail,this.stencilZPass=e.stencilZPass,this.stencilWrite=e.stencilWrite;const t=e.clippingPlanes;let s=null;if(t!==null){const o=t.length;s=new Array(o);for(let l=0;l!==o;++l)s[l]=t[l].clone()}return this.clippingPlanes=s,this.clipIntersection=e.clipIntersection,this.clipShadows=e.clipShadows,this.shadowSide=e.shadowSide,this.colorWrite=e.colorWrite,this.precision=e.precision,this.polygonOffset=e.polygonOffset,this.polygonOffsetFactor=e.polygonOffsetFactor,this.polygonOffsetUnits=e.polygonOffsetUnits,this.dithering=e.dithering,this.alphaTest=e.alphaTest,this.alphaHash=e.alphaHash,this.alphaToCoverage=e.alphaToCoverage,this.premultipliedAlpha=e.premultipliedAlpha,this.forceSinglePass=e.forceSinglePass,this.allowOverride=e.allowOverride,this.visible=e.visible,this.toneMapped=e.toneMapped,this.userData=JSON.parse(JSON.stringify(e.userData)),this}dispose(){this.dispatchEvent({type:"dispose"})}set needsUpdate(e){e===!0&&this.version++}}const ir=new he,Nd=new he,Ol=new he,kl=new he;class rM{constructor(e=new he,t=new he(0,0,-1)){this.origin=e,this.direction=t}set(e,t){return this.origin.copy(e),this.direction.copy(t),this}copy(e){return this.origin.copy(e.origin),this.direction.copy(e.direction),this}at(e,t){return t.copy(this.origin).addScaledVector(this.direction,e)}lookAt(e){return this.direction.copy(e).sub(this.origin).normalize(),this}recast(e){return this.origin.copy(this.at(e,ir)),this}closestPointToPoint(e,t){t.subVectors(e,this.origin);const s=t.dot(this.direction);return s<0?t.copy(this.origin):t.copy(this.origin).addScaledVector(this.direction,s)}distanceToPoint(e){return Math.sqrt(this.distanceSqToPoint(e))}distanceSqToPoint(e){const t=ir.subVectors(e,this.origin).dot(this.direction);return t<0?this.origin.distanceToSquared(e):(ir.copy(this.origin).addScaledVector(this.direction,t),ir.distanceToSquared(e))}distanceSqToSegment(e,t,s,o){Nd.copy(e).add(t).multiplyScalar(.5),Ol.copy(t).sub(e).normalize(),kl.copy(this.origin).sub(Nd);const l=e.distanceTo(t)*.5,u=-this.direction.dot(Ol),f=kl.dot(this.direction),p=-kl.dot(Ol),m=kl.lengthSq(),g=Math.abs(1-u*u);let x,_,w,E;if(g>0)if(x=u*p-f,_=u*f-p,E=l*g,x>=0)if(_>=-E)if(_<=E){const A=1/g;x*=A,_*=A,w=x*(x+u*_+2*f)+_*(u*x+_+2*p)+m}else _=l,x=Math.max(0,-(u*_+f)),w=-x*x+_*(_+2*p)+m;else _=-l,x=Math.max(0,-(u*_+f)),w=-x*x+_*(_+2*p)+m;else _<=-E?(x=Math.max(0,-(-u*l+f)),_=x>0?-l:Math.min(Math.max(-l,-p),l),w=-x*x+_*(_+2*p)+m):_<=E?(x=0,_=Math.min(Math.max(-l,-p),l),w=_*(_+2*p)+m):(x=Math.max(0,-(u*l+f)),_=x>0?l:Math.min(Math.max(-l,-p),l),w=-x*x+_*(_+2*p)+m);else _=u>0?-l:l,x=Math.max(0,-(u*_+f)),w=-x*x+_*(_+2*p)+m;return s&&s.copy(this.origin).addScaledVector(this.direction,x),o&&o.copy(Nd).addScaledVector(Ol,_),w}intersectSphere(e,t){if(e.radius<0)return null;ir.subVectors(e.center,this.origin);const s=ir.dot(this.direction),o=ir.dot(ir)-s*s,l=e.radius*e.radius;if(o>l)return null;const u=Math.sqrt(l-o),f=s-u,p=s+u;return p<0?null:f<0?this.at(p,t):this.at(f,t)}intersectsSphere(e){return e.radius<0?!1:this.distanceSqToPoint(e.center)<=e.radius*e.radius}distanceToPlane(e){const t=e.normal.dot(this.direction);if(t===0)return e.distanceToPoint(this.origin)===0?0:null;const s=-(this.origin.dot(e.normal)+e.constant)/t;return s>=0?s:null}intersectPlane(e,t){const s=this.distanceToPlane(e);return s===null?null:this.at(s,t)}intersectsPlane(e){const t=e.distanceToPoint(this.origin);return t===0||e.normal.dot(this.direction)*t<0}intersectBox(e,t){let s,o,l,u,f,p;const m=1/this.direction.x,g=1/this.direction.y,x=1/this.direction.z,_=this.origin;return m>=0?(s=(e.min.x-_.x)*m,o=(e.max.x-_.x)*m):(s=(e.max.x-_.x)*m,o=(e.min.x-_.x)*m),g>=0?(l=(e.min.y-_.y)*g,u=(e.max.y-_.y)*g):(l=(e.max.y-_.y)*g,u=(e.min.y-_.y)*g),s>u||l>o||((l>s||isNaN(s))&&(s=l),(u<o||isNaN(o))&&(o=u),x>=0?(f=(e.min.z-_.z)*x,p=(e.max.z-_.z)*x):(f=(e.max.z-_.z)*x,p=(e.min.z-_.z)*x),s>p||f>o)||((f>s||s!==s)&&(s=f),(p<o||o!==o)&&(o=p),o<0)?null:this.at(s>=0?s:o,t)}intersectsBox(e){return this.intersectBox(e,ir)!==null}intersectTriangle(e,t,s,o,l){const u=this.origin,f=this.direction,p=f.x,m=f.y,g=f.z,x=e.x-u.x,_=e.y-u.y,w=e.z-u.z,E=t.x-u.x,A=t.y-u.y,S=t.z-u.z,y=s.x-u.x,P=s.y-u.y,U=s.z-u.z,I=Math.abs(p),k=Math.abs(m),N=Math.abs(g);let M,C,X,O,L,W,V,Z,re,ue,ne,J;if(I>=k&&I>=N?(X=p,W=x,re=E,J=y,p>=0?(M=m,C=g,O=_,L=w,V=A,Z=S,ue=P,ne=U):(M=g,C=m,O=w,L=_,V=S,Z=A,ue=U,ne=P)):k>=N?(X=m,W=_,re=A,J=P,m>=0?(M=g,C=p,O=w,L=x,V=S,Z=E,ue=U,ne=y):(M=p,C=g,O=x,L=w,V=E,Z=S,ue=y,ne=U)):(X=g,W=w,re=S,J=U,g>=0?(M=p,C=m,O=x,L=_,V=E,Z=A,ue=y,ne=P):(M=m,C=p,O=_,L=x,V=A,Z=E,ue=P,ne=y)),X===0)return null;const $=M/X,B=C/X,F=1/X,ee=O-$*W,Ne=L-B*W,oe=V-$*re,xe=Z-B*re,Te=ue-$*J,De=ne-B*J,Se=Te*xe-De*oe,ze=ee*De-Ne*Te,vt=oe*Ne-xe*ee;if(o){if(Se<0||ze<0||vt<0)return null}else if((Se<0||ze<0||vt<0)&&(Se>0||ze>0||vt>0))return null;const et=Se+ze+vt;if(et===0)return null;const Ve=F*(Se*W+ze*re+vt*J);return(et>0?Ve<0:Ve>0)?null:this.at(Ve/et,l)}applyMatrix4(e){return this.origin.applyMatrix4(e),this.direction.transformDirection(e),this}equals(e){return e.origin.equals(this.origin)&&e.direction.equals(this.direction)}clone(){return new this.constructor().copy(this)}}class sM extends _o{constructor(e){super(),this.isMeshBasicMaterial=!0,this.type="MeshBasicMaterial",this.color=new wt(16777215),this.map=null,this.lightMap=null,this.lightMapIntensity=1,this.aoMap=null,this.aoMapIntensity=1,this.specularMap=null,this.alphaMap=null,this.envMap=null,this.envMapRotation=new Br,this.combine=Lv,this.reflectivity=1,this.refractionRatio=.98,this.wireframe=!1,this.wireframeLinewidth=1,this.wireframeLinecap="round",this.wireframeLinejoin="round",this.fog=!0,this.setValues(e)}copy(e){return super.copy(e),this.color.copy(e.color),this.map=e.map,this.lightMap=e.lightMap,this.lightMapIntensity=e.lightMapIntensity,this.aoMap=e.aoMap,this.aoMapIntensity=e.aoMapIntensity,this.specularMap=e.specularMap,this.alphaMap=e.alphaMap,this.envMap=e.envMap,this.envMapRotation.copy(e.envMapRotation),this.combine=e.combine,this.reflectivity=e.reflectivity,this.refractionRatio=e.refractionRatio,this.wireframe=e.wireframe,this.wireframeLinewidth=e.wireframeLinewidth,this.wireframeLinecap=e.wireframeLinecap,this.wireframeLinejoin=e.wireframeLinejoin,this.fog=e.fog,this}}const wg=new Zt,ss=new rM,Bl=new Qf,Tg=new he,zl=new he,Hl=new he,Gl=new he,bg=new he,Ag=new he,Rg=new he,Vl=new xt,Wl=new xt,jl=new xt,Pd=new Wt,Xl=new Wt,Cg=new he,$l=new he;class zr extends oi{constructor(e=new fr,t=new sM){super(),this.isMesh=!0,this.type="Mesh",this.geometry=e,this.material=t,this.morphTargetDictionary=void 0,this.morphTargetInfluences=void 0,this.count=1,this.updateMorphTargets()}copy(e,t){return super.copy(e,t),e.morphTargetInfluences!==void 0?this.morphTargetInfluences=e.morphTargetInfluences.slice():this.morphTargetInfluences=void 0,e.morphTargetDictionary!==void 0?this.morphTargetDictionary=Object.assign({},e.morphTargetDictionary):this.morphTargetDictionary=void 0,this.material=Array.isArray(e.material)?e.material.slice():e.material,this.geometry=e.geometry,this.count=e.count,this}updateMorphTargets(){const t=this.geometry.morphAttributes,s=Object.keys(t);if(s.length>0){const o=t[s[0]];if(o!==void 0){this.morphTargetInfluences=[],this.morphTargetDictionary={};for(let l=0,u=o.length;l<u;l++){const f=o[l].name||String(l);this.morphTargetInfluences.push(0),this.morphTargetDictionary[f]=l}}}}getVertexPosition(e,t){return this.getVertexAttribute("position",e,t)}getVertexAttribute(e,t,s){const o=this.geometry,l=o.attributes[e],u=o.morphAttributes[e],f=o.morphTargetsRelative;s.fromBufferAttribute(l,t);const p=this.morphTargetInfluences;if(u&&p){Xl.setScalar(0);for(let m=0,g=u.length;m<g;m++){const x=p[m];x!==0&&(Pd.fromBufferAttribute(u[m],t),f?Xl.addScaledVector(Pd,x):Xl.addScaledVector(Pd.sub(s),x))}s.add(Xl)}return s}intersectsFrustum(e){return e.intersectsObject(this)}raycast(e,t){const s=this.geometry,o=this.material,l=this.matrixWorld;o!==void 0&&(s.boundingSphere===null&&s.computeBoundingSphere(),Bl.copy(s.boundingSphere),Bl.applyMatrix4(l),ss.copy(e.ray).recast(e.near),!(Bl.containsPoint(ss.origin)===!1&&(ss.intersectSphere(Bl,Tg)===null||ss.origin.distanceToSquared(Tg)>(e.far-e.near)**2))&&(wg.copy(l).invert(),ss.copy(e.ray).applyMatrix4(wg),!(s.boundingBox!==null&&ss.intersectsBox(s.boundingBox)===!1)&&this._computeIntersections(e,t,ss)))}_computeIntersections(e,t,s){let o;const l=this.geometry,u=this.material,f=l.index,p=l.attributes.position,m=l.attributes.uv,g=l.attributes.uv1,x=l.attributes.normal,_=l.groups,w=l.drawRange;if(f!==null)if(Array.isArray(u))for(let E=0,A=_.length;E<A;E++){const S=_[E],y=u[S.materialIndex],P=Math.max(S.start,w.start),U=Math.min(f.count,Math.min(S.start+S.count,w.start+w.count));for(let I=P,k=U;I<k;I+=3){const N=f.getX(I),M=f.getX(I+1),C=f.getX(I+2);o=ql(this,y,e,s,m,g,x,N,M,C),o&&(o.faceIndex=Math.floor(I/3),o.face.materialIndex=S.materialIndex,t.push(o))}}else{const E=Math.max(0,w.start),A=Math.min(f.count,w.start+w.count);for(let S=E,y=A;S<y;S+=3){const P=f.getX(S),U=f.getX(S+1),I=f.getX(S+2);o=ql(this,u,e,s,m,g,x,P,U,I),o&&(o.faceIndex=Math.floor(S/3),t.push(o))}}else if(p!==void 0)if(Array.isArray(u))for(let E=0,A=_.length;E<A;E++){const S=_[E],y=u[S.materialIndex],P=Math.max(S.start,w.start),U=Math.min(p.count,Math.min(S.start+S.count,w.start+w.count));for(let I=P,k=U;I<k;I+=3){const N=I,M=I+1,C=I+2;o=ql(this,y,e,s,m,g,x,N,M,C),o&&(o.faceIndex=Math.floor(I/3),o.face.materialIndex=S.materialIndex,t.push(o))}}else{const E=Math.max(0,w.start),A=Math.min(p.count,w.start+w.count);for(let S=E,y=A;S<y;S+=3){const P=S,U=S+1,I=S+2;o=ql(this,u,e,s,m,g,x,P,U,I),o&&(o.faceIndex=Math.floor(S/3),t.push(o))}}}}function aM(r,e,t,s,o,l,u,f){let p;if(e.side===Wn?p=s.intersectTriangle(u,l,o,!0,f):p=s.intersectTriangle(o,l,u,e.side===ds,f),p===null)return null;$l.copy(f),$l.applyMatrix4(r.matrixWorld);const m=t.ray.origin.distanceTo($l);return m<t.near||m>t.far?null:{distance:m,point:$l.clone(),object:r}}function ql(r,e,t,s,o,l,u,f,p,m){r.getVertexAttribute("position",f,zl),r.getVertexAttribute("position",p,Hl),r.getVertexAttribute("position",m,Gl);const g=aM(r,e,t,s,zl,Hl,Gl,Cg);if(g){const x=new he;Or.getBarycoord(Cg,zl,Hl,Gl,x),o&&(r.getVertexAttribute("uv",f,Vl),r.getVertexAttribute("uv",p,Wl),r.getVertexAttribute("uv",m,jl),g.uv=new xt().addScaledVector(Vl,x.x).addScaledVector(Wl,x.y).addScaledVector(jl,x.z)),l&&(r.getVertexAttribute("uv1",f,Vl),r.getVertexAttribute("uv1",p,Wl),r.getVertexAttribute("uv1",m,jl),g.uv1=new xt().addScaledVector(Vl,x.x).addScaledVector(Wl,x.y).addScaledVector(jl,x.z)),u&&(r.getVertexAttribute("normal",f,bg),r.getVertexAttribute("normal",p,Ag),r.getVertexAttribute("normal",m,Rg),g.normal=new he().addScaledVector(bg,x.x).addScaledVector(Ag,x.y).addScaledVector(Rg,x.z),g.normal.dot(s.direction)>0&&g.normal.multiplyScalar(-1));const _={a:f,b:p,c:m,normal:new he,materialIndex:0};Or.getNormal(zl,Hl,Gl,_.normal),g.face=_,g.barycoord=x}return g}class oM extends Fn{constructor(e=null,t=1,s=1,o,l,u,f,p,m=tn,g=tn,x,_){super(null,u,f,p,m,g,o,l,x,_),this.isDataTexture=!0,this.image={data:e,width:t,height:s},this.generateMipmaps=!1,this.flipY=!1,this.unpackAlignment=1}}const as=new Qf,lM=new xt(.5,.5),Yl=new he;class mo{constructor(e=new Ur,t=new Ur,s=new Ur,o=new Ur,l=new Ur,u=new Ur){this.planes=[e,t,s,o,l,u]}set(e,t,s,o,l,u){const f=this.planes;return f[0].copy(e),f[1].copy(t),f[2].copy(s),f[3].copy(o),f[4].copy(l),f[5].copy(u),this}copy(e){const t=this.planes;for(let s=0;s<6;s++)t[s].copy(e.planes[s]);return this}setFromProjectionMatrix(e,t=Mi,s=!1){const o=this.planes,l=e.elements,u=l[0],f=l[1],p=l[2],m=l[3],g=l[4],x=l[5],_=l[6],w=l[7],E=l[8],A=l[9],S=l[10],y=l[11],P=l[12],U=l[13],I=l[14],k=l[15];if(o[0].setComponents(m-u,w-g,y-E,k-P).normalize(),o[1].setComponents(m+u,w+g,y+E,k+P).normalize(),o[2].setComponents(m+f,w+x,y+A,k+U).normalize(),o[3].setComponents(m-f,w-x,y-A,k-U).normalize(),s)o[4].setComponents(p,_,S,I).normalize(),o[5].setComponents(m-p,w-_,y-S,k-I).normalize();else if(o[4].setComponents(m-p,w-_,y-S,k-I).normalize(),t===Mi)o[5].setComponents(m+p,w+_,y+S,k+I).normalize();else if(t===po)o[5].setComponents(p,_,S,I).normalize();else throw new Error("THREE.Frustum.setFromProjectionMatrix(): Invalid coordinate system: "+t);return this}intersectsObject(e){if(e.boundingSphere!==void 0)e.boundingSphere===null&&e.computeBoundingSphere(),as.copy(e.boundingSphere).applyMatrix4(e.matrixWorld);else{const t=e.geometry;t.boundingSphere===null&&t.computeBoundingSphere(),as.copy(t.boundingSphere).applyMatrix4(e.matrixWorld)}return this.intersectsSphere(as)}intersectsSprite(e){as.center.set(0,0,0);const t=lM.distanceTo(e.center);return as.radius=.7071067811865476+t,as.applyMatrix4(e.matrixWorld),this.intersectsSphere(as)}intersectsSphere(e){const t=this.planes,s=e.center,o=-e.radius;for(let l=0;l<6;l++)if(t[l].distanceToPoint(s)<o)return!1;return!0}intersectsBox(e){const t=this.planes;for(let s=0;s<6;s++){const o=t[s];if(Yl.x=o.normal.x>0?e.max.x:e.min.x,Yl.y=o.normal.y>0?e.max.y:e.min.y,Yl.z=o.normal.z>0?e.max.z:e.min.z,o.distanceToPoint(Yl)<0)return!1}return!0}containsPoint(e){const t=this.planes;for(let s=0;s<6;s++)if(t[s].distanceToPoint(e)<0)return!1;return!0}clone(){return new this.constructor().copy(this)}}const Ng=new Zt;class eh{constructor(){this.coordinateSystem=Mi,this._frustums=[],this._count=0}setFromArrayCamera(e){const t=e.cameras,s=this._frustums;for(let o=0;o<t.length;o++){const l=t[o];Ng.multiplyMatrices(l.projectionMatrix,l.matrixWorldInverse),s[o]===void 0&&(s[o]=new mo),s[o].setFromProjectionMatrix(Ng,l.coordinateSystem,l.reversedDepth)}return this._count=t.length,this}getFrustum(e){return this._frustums[e]}intersectsObject(e){const t=this._frustums;for(let s=0;s<this._count;s++)if(t[s].intersectsObject(e))return!0;return!1}intersectsSprite(e){const t=this._frustums;for(let s=0;s<this._count;s++)if(t[s].intersectsSprite(e))return!0;return!1}intersectsSphere(e){const t=this._frustums;for(let s=0;s<this._count;s++)if(t[s].intersectsSphere(e))return!0;return!1}intersectsBox(e){const t=this._frustums;for(let s=0;s<this._count;s++)if(t[s].intersectsBox(e))return!0;return!1}containsPoint(e){const t=this._frustums;for(let s=0;s<this._count;s++)if(t[s].containsPoint(e))return!0;return!1}copy(e){this.coordinateSystem=e.coordinateSystem;const t=this._frustums,s=e._frustums;for(let o=0;o<e._count;o++)t[o]===void 0&&(t[o]=new mo),t[o].copy(s[o]);return this._count=e._count,this}clone(){return new eh().copy(this)}}class i_ extends Fn{constructor(e=[],t=kr,s,o,l,u,f,p,m,g){super(e,t,s,o,l,u,f,p,m,g),this.isCubeTexture=!0,this.flipY=!1}get images(){return this.image}set images(e){this.image=e}}class la extends Fn{constructor(e,t,s=Vi,o,l,u,f=tn,p=tn,m,g=dr,x=1){if(g!==dr&&g!==sr)throw new Error("THREE.DepthTexture: format must be either THREE.DepthFormat or THREE.DepthStencilFormat");const _={width:e,height:t,depth:x};super(_,o,l,u,f,p,g,s,m),this.isDepthTexture=!0,this.flipY=!1,this.generateMipmaps=!1,this.compareFunction=null}copy(e){return super.copy(e),this.source=new Jf(Object.assign({},e.image)),this.compareFunction=e.compareFunction,this}toJSON(e){const t=super.toJSON(e);return t.compareFunction=this.compareFunction,t}}class r_ extends la{constructor(e,t=Vi,s=kr,o,l,u=tn,f=tn,p,m=dr){const g={width:e,height:e,depth:1},x=[g,g,g,g,g,g];super(e,e,t,s,o,l,u,f,p,m),this.image=x,this.isCubeDepthTexture=!0,this.isCubeTexture=!0}get images(){return this.image}set images(e){this.image=e}}class s_ extends Fn{constructor(e=null){super(),this.sourceTexture=e,this.isExternalTexture=!0}copy(e){return super.copy(e),this.sourceTexture=e.sourceTexture,this}}class xo extends fr{constructor(e=1,t=1,s=1,o=1,l=1,u=1){super(),this.type="BoxGeometry",this.parameters={width:e,height:t,depth:s,widthSegments:o,heightSegments:l,depthSegments:u};const f=this;o=Math.floor(o),l=Math.floor(l),u=Math.floor(u);const p=[],m=[],g=[],x=[];let _=0,w=0;E("z","y","x",-1,-1,s,t,e,u,l,0),E("z","y","x",1,-1,s,t,-e,u,l,1),E("x","z","y",1,1,e,s,t,o,u,2),E("x","z","y",1,-1,e,s,-t,o,u,3),E("x","y","z",1,-1,e,t,s,o,l,4),E("x","y","z",-1,-1,e,t,-s,o,l,5),this.setIndex(p),this.setAttribute("position",new wi(m,3)),this.setAttribute("normal",new wi(g,3)),this.setAttribute("uv",new wi(x,2));function E(A,S,y,P,U,I,k,N,M,C,X){const O=I/M,L=k/C,W=I/2,V=k/2,Z=N/2,re=M+1,ue=C+1;let ne=0,J=0;const $=new he;for(let B=0;B<ue;B++){const F=B*L-V;for(let ee=0;ee<re;ee++){const Ne=ee*O-W;$[A]=Ne*P,$[S]=F*U,$[y]=Z,m.push($.x,$.y,$.z),$[A]=0,$[S]=0,$[y]=N>0?1:-1,g.push($.x,$.y,$.z),x.push(ee/M),x.push(1-B/C),ne+=1}}for(let B=0;B<C;B++)for(let F=0;F<M;F++){const ee=_+F+re*B,Ne=_+F+re*(B+1),oe=_+(F+1)+re*(B+1),xe=_+(F+1)+re*B;p.push(ee,Ne,xe),p.push(Ne,oe,xe),J+=6}f.addGroup(w,J,X),w+=J,_+=ne}}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}static fromJSON(e){return new xo(e.width,e.height,e.depth,e.widthSegments,e.heightSegments,e.depthSegments)}}class Mc extends fr{constructor(e=1,t=1,s=1,o=1){super(),this.type="PlaneGeometry",this.parameters={width:e,height:t,widthSegments:s,heightSegments:o};const l=e/2,u=t/2,f=Math.floor(s),p=Math.floor(o),m=f+1,g=p+1,x=e/f,_=t/p,w=[],E=[],A=[],S=[];for(let y=0;y<g;y++){const P=y*_-u;for(let U=0;U<m;U++){const I=U*x-l;E.push(I,-P,0),A.push(0,0,1),S.push(U/f),S.push(1-y/p)}}for(let y=0;y<p;y++)for(let P=0;P<f;P++){const U=P+m*y,I=P+m*(y+1),k=P+1+m*(y+1),N=P+1+m*y;w.push(U,I,N),w.push(I,k,N)}this.setIndex(w),this.setAttribute("position",new wi(E,3)),this.setAttribute("normal",new wi(A,3)),this.setAttribute("uv",new wi(S,2))}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}static fromJSON(e){return new Mc(e.width,e.height,e.widthSegments,e.heightSegments)}}function ca(r){const e={};for(const t in r){e[t]={};for(const s in r[t]){const o=r[t][s];if(Pg(o))o.isRenderTargetTexture?(ct("UniformsUtils: Textures of render targets cannot be cloned via cloneUniforms() or mergeUniforms()."),e[t][s]=null):e[t][s]=o.clone();else if(Array.isArray(o))if(Pg(o[0])){const l=[];for(let u=0,f=o.length;u<f;u++)l[u]=o[u].clone();e[t][s]=l}else e[t][s]=o.slice();else e[t][s]=o}}return e}function Un(r){const e={};for(let t=0;t<r.length;t++){const s=ca(r[t]);for(const o in s)e[o]=s[o]}return e}function Pg(r){return r&&(r.isColor||r.isMatrix3||r.isMatrix4||r.isVector2||r.isVector3||r.isVector4||r.isTexture||r.isQuaternion)}function cM(r){const e=[];for(let t=0;t<r.length;t++)e.push(r[t].clone());return e}function a_(r){const e=r.getRenderTarget();return e===null?r.outputColorSpace:e.isXRRenderTarget===!0?e.texture.colorSpace:Mt.workingColorSpace}const uM={clone:ca,merge:Un};var dM=`void main() {
	gl_Position = projectionMatrix * modelViewMatrix * vec4( position, 1.0 );
}`,fM=`void main() {
	gl_FragColor = vec4( 1.0, 0.0, 0.0, 1.0 );
}`;class ps extends _o{constructor(e){super(),this.isShaderMaterial=!0,this.type="ShaderMaterial",this.defines={},this.uniforms={},this.uniformsGroups=[],this.vertexShader=dM,this.fragmentShader=fM,this.linewidth=1,this.wireframe=!1,this.wireframeLinewidth=1,this.fog=!1,this.lights=!1,this.clipping=!1,this.forceSinglePass=!0,this.extensions={clipCullDistance:!1,multiDraw:!1},this.defaultAttributeValues={color:[1,1,1],uv:[0,0],uv1:[0,0]},this.index0AttributeName=void 0,this.uniformsNeedUpdate=!1,this.glslVersion=null,e!==void 0&&this.setValues(e)}copy(e){return super.copy(e),this.fragmentShader=e.fragmentShader,this.vertexShader=e.vertexShader,this.uniforms=ca(e.uniforms),this.uniformsGroups=cM(e.uniformsGroups),this.defines=Object.assign({},e.defines),this.linewidth=e.linewidth,this.wireframe=e.wireframe,this.wireframeLinewidth=e.wireframeLinewidth,this.fog=e.fog,this.lights=e.lights,this.clipping=e.clipping,this.extensions=Object.assign({},e.extensions),this.glslVersion=e.glslVersion,this.defaultAttributeValues=Object.assign({},e.defaultAttributeValues),this.index0AttributeName=e.index0AttributeName,this.uniformsNeedUpdate=e.uniformsNeedUpdate,this}toJSON(e){const t=super.toJSON(e);t.glslVersion=this.glslVersion,t.uniforms={};for(const o in this.uniforms){const u=this.uniforms[o].value;u&&u.isTexture?t.uniforms[o]={type:"t",value:u.toJSON(e).uuid}:u&&u.isColor?t.uniforms[o]={type:"c",value:u.getHex()}:u&&u.isVector2?t.uniforms[o]={type:"v2",value:u.toArray()}:u&&u.isVector3?t.uniforms[o]={type:"v3",value:u.toArray()}:u&&u.isVector4?t.uniforms[o]={type:"v4",value:u.toArray()}:u&&u.isMatrix3?t.uniforms[o]={type:"m3",value:u.toArray()}:u&&u.isMatrix4?t.uniforms[o]={type:"m4",value:u.toArray()}:t.uniforms[o]={value:u}}Object.keys(this.defines).length>0&&(t.defines=this.defines),t.vertexShader=this.vertexShader,t.fragmentShader=this.fragmentShader,t.lights=this.lights,t.clipping=this.clipping;const s={};for(const o in this.extensions)this.extensions[o]===!0&&(s[o]=!0);return Object.keys(s).length>0&&(t.extensions=s),t}fromJSON(e,t){if(super.fromJSON(e,t),e.uniforms!==void 0)for(const s in e.uniforms){const o=e.uniforms[s];switch(this.uniforms[s]={},o.type){case"t":this.uniforms[s].value=t[o.value]||null;break;case"c":this.uniforms[s].value=new wt().setHex(o.value);break;case"v2":this.uniforms[s].value=new xt().fromArray(o.value);break;case"v3":this.uniforms[s].value=new he().fromArray(o.value);break;case"v4":this.uniforms[s].value=new Wt().fromArray(o.value);break;case"m3":this.uniforms[s].value=new dt().fromArray(o.value);break;case"m4":this.uniforms[s].value=new Zt().fromArray(o.value);break;default:this.uniforms[s].value=o.value}}if(e.defines!==void 0&&(this.defines=e.defines),e.vertexShader!==void 0&&(this.vertexShader=e.vertexShader),e.fragmentShader!==void 0&&(this.fragmentShader=e.fragmentShader),e.glslVersion!==void 0&&(this.glslVersion=e.glslVersion),e.extensions!==void 0)for(const s in e.extensions)this.extensions[s]=e.extensions[s];return e.lights!==void 0&&(this.lights=e.lights),e.clipping!==void 0&&(this.clipping=e.clipping),this}}class hM extends ps{constructor(e){super(e),this.isRawShaderMaterial=!0,this.type="RawShaderMaterial"}}class pM extends _o{constructor(e){super(),this.isMeshStandardMaterial=!0,this.type="MeshStandardMaterial",this.defines={STANDARD:""},this.color=new wt(16777215),this.roughness=1,this.metalness=0,this.map=null,this.lightMap=null,this.lightMapIntensity=1,this.aoMap=null,this.aoMapIntensity=1,this.emissive=new wt(0),this.emissiveIntensity=1,this.emissiveMap=null,this.bumpMap=null,this.bumpScale=1,this.normalMap=null,this.normalMapType=Rf,this.normalScale=new xt(1,1),this.displacementMap=null,this.displacementScale=1,this.displacementBias=0,this.roughnessMap=null,this.metalnessMap=null,this.alphaMap=null,this.envMap=null,this.envMapRotation=new Br,this.envMapIntensity=1,this.wireframe=!1,this.wireframeLinewidth=1,this.wireframeLinecap="round",this.wireframeLinejoin="round",this.flatShading=!1,this.fog=!0,this.setValues(e)}copy(e){return super.copy(e),this.defines={STANDARD:""},this.color.copy(e.color),this.roughness=e.roughness,this.metalness=e.metalness,this.map=e.map,this.lightMap=e.lightMap,this.lightMapIntensity=e.lightMapIntensity,this.aoMap=e.aoMap,this.aoMapIntensity=e.aoMapIntensity,this.emissive.copy(e.emissive),this.emissiveMap=e.emissiveMap,this.emissiveIntensity=e.emissiveIntensity,this.bumpMap=e.bumpMap,this.bumpScale=e.bumpScale,this.normalMap=e.normalMap,this.normalMapType=e.normalMapType,this.normalScale.copy(e.normalScale),this.displacementMap=e.displacementMap,this.displacementScale=e.displacementScale,this.displacementBias=e.displacementBias,this.roughnessMap=e.roughnessMap,this.metalnessMap=e.metalnessMap,this.alphaMap=e.alphaMap,this.envMap=e.envMap,this.envMapRotation.copy(e.envMapRotation),this.envMapIntensity=e.envMapIntensity,this.wireframe=e.wireframe,this.wireframeLinewidth=e.wireframeLinewidth,this.wireframeLinecap=e.wireframeLinecap,this.wireframeLinejoin=e.wireframeLinejoin,this.flatShading=e.flatShading,this.fog=e.fog,this}}class mM extends _o{constructor(e){super(),this.isMeshDepthMaterial=!0,this.type="MeshDepthMaterial",this.depthPacking=yy,this.map=null,this.alphaMap=null,this.displacementMap=null,this.displacementScale=1,this.displacementBias=0,this.wireframe=!1,this.wireframeLinewidth=1,this.setValues(e)}copy(e){return super.copy(e),this.depthPacking=e.depthPacking,this.map=e.map,this.alphaMap=e.alphaMap,this.displacementMap=e.displacementMap,this.displacementScale=e.displacementScale,this.displacementBias=e.displacementBias,this.wireframe=e.wireframe,this.wireframeLinewidth=e.wireframeLinewidth,this}}class gM extends _o{constructor(e){super(),this.isMeshDistanceMaterial=!0,this.type="MeshDistanceMaterial",this.map=null,this.alphaMap=null,this.displacementMap=null,this.displacementScale=1,this.displacementBias=0,this.setValues(e)}copy(e){return super.copy(e),this.map=e.map,this.alphaMap=e.alphaMap,this.displacementMap=e.displacementMap,this.displacementScale=e.displacementScale,this.displacementBias=e.displacementBias,this}}const Lg={enabled:!1,files:{},add:function(r,e){this.enabled!==!1&&(Dg(r)||(this.files[r]=e))},get:function(r){if(this.enabled!==!1&&!Dg(r))return this.files[r]},remove:function(r){delete this.files[r]},clear:function(){this.files={}}};function Dg(r){try{const e=r.slice(r.indexOf(":")+1);return new URL(e).protocol==="blob:"}catch{return!1}}class vM{constructor(e,t,s){const o=this;let l=!1,u=0,f=0,p;const m=[];this.onStart=void 0,this.onLoad=e,this.onProgress=t,this.onError=s,this._abortController=null,this.itemStart=function(g){f++,l===!1&&o.onStart!==void 0&&o.onStart(g,u,f),l=!0},this.itemEnd=function(g){u++,o.onProgress!==void 0&&o.onProgress(g,u,f),u===f&&(l=!1,o.onLoad!==void 0&&o.onLoad())},this.itemError=function(g){o.onError!==void 0&&o.onError(g)},this.resolveURL=function(g){return g=g.normalize("NFC"),p?p(g):g},this.setURLModifier=function(g){return p=g,this},this.addHandler=function(g,x){return m.push(g,x),this},this.removeHandler=function(g){const x=m.indexOf(g);return x!==-1&&m.splice(x,2),this},this.getHandler=function(g){for(let x=0,_=m.length;x<_;x+=2){const w=m[x],E=m[x+1];if(w.global&&(w.lastIndex=0),w.test(g))return E}return null},this.abort=function(){return this.abortController.abort(),this._abortController=null,this}}get abortController(){return this._abortController||(this._abortController=new AbortController),this._abortController}}const _M=new vM;class th{constructor(e){this.manager=e!==void 0?e:_M,this.crossOrigin="anonymous",this.withCredentials=!1,this.path="",this.resourcePath="",this.requestHeader={},this.priority="auto",this.cache="default",typeof __THREE_DEVTOOLS__<"u"&&__THREE_DEVTOOLS__.dispatchEvent(new CustomEvent("observe",{detail:this}))}load(){}loadAsync(e,t){const s=this;return new Promise(function(o,l){s.load(e,o,t,l)})}parse(){}setCrossOrigin(e){return this.crossOrigin=e,this}setWithCredentials(e){return this.withCredentials=e,this}setPath(e){return this.path=e,this}setResourcePath(e){return this.resourcePath=e,this}setRequestHeader(e){return this.requestHeader=e,this}setPriority(e){return this.priority=e,this}setCache(e){return this.cache=e,this}abort(){return this}}th.DEFAULT_MATERIAL_NAME="__DEFAULT";const rr={};class xM extends Error{constructor(e,t){super(e),this.response=t}}class SM extends th{constructor(e){super(e),this.mimeType="",this.responseType="",this._abortController=new AbortController}load(e,t,s,o){e===void 0&&(e=""),this.path!==void 0&&(e=this.path+e),e=this.manager.resolveURL(e);const l=Lg.get(`file:${e}`);if(l!==void 0){this.manager.itemStart(e),setTimeout(()=>{t&&t(l),this.manager.itemEnd(e)},0);return}if(rr[e]!==void 0){rr[e].push({onLoad:t,onProgress:s,onError:o});return}rr[e]=[],rr[e].push({onLoad:t,onProgress:s,onError:o});const u=new Request(e,{headers:new Headers(this.requestHeader),credentials:this.withCredentials?"include":"same-origin",priority:this.priority,cache:this.cache,signal:typeof AbortSignal.any=="function"?AbortSignal.any([this._abortController.signal,this.manager.abortController.signal]):this._abortController.signal}),f=this.mimeType,p=this.responseType;fetch(u).then(m=>{if(m.status===200||m.status===0){if(m.status===0&&ct("FileLoader: HTTP Status 0 received."),typeof ReadableStream>"u"||m.body===void 0||m.body.getReader===void 0)return m;const g=rr[e],x=m.body.getReader(),_=m.headers.get("X-File-Size")||m.headers.get("Content-Length"),w=_?parseInt(_):0,E=w!==0;let A=0;const S=new ReadableStream({start(y){P();function P(){x.read().then(({done:U,value:I})=>{if(U)y.close();else{A+=I.byteLength;const k=new ProgressEvent("progress",{lengthComputable:E,loaded:A,total:w});for(let N=0,M=g.length;N<M;N++){const C=g[N];C.onProgress&&C.onProgress(k)}y.enqueue(I),P()}},U=>{y.error(U)})}}});return new Response(S)}else throw new xM(`fetch for "${m.url}" responded with ${m.status}: ${m.statusText}`,m)}).then(m=>{switch(p){case"arraybuffer":return m.arrayBuffer();case"blob":return m.blob();case"document":return m.text().then(g=>new DOMParser().parseFromString(g,f));case"json":return m.json();default:if(f==="")return m.text();{const x=/charset="?([^;"\s]*)"?/i.exec(f),_=x&&x[1]?x[1].toLowerCase():void 0,w=new TextDecoder(_);return m.arrayBuffer().then(E=>w.decode(E))}}}).then(m=>{Lg.add(`file:${e}`,m);const g=rr[e];delete rr[e];for(let x=0,_=g.length;x<_;x++){const w=g[x];w.onLoad&&w.onLoad(m)}}).catch(m=>{const g=rr[e];if(g===void 0)throw this.manager.itemError(e),m;delete rr[e];for(let x=0,_=g.length;x<_;x++){const w=g[x];w.onError&&w.onError(m)}this.manager.itemError(e)}).finally(()=>{this.manager.itemEnd(e)}),this.manager.itemStart(e)}setResponseType(e){return this.responseType=e,this}setMimeType(e){return this.mimeType=e,this}abort(){return this._abortController.abort(),this._abortController=new AbortController,this}}class o_ extends oi{static registerNode(e){this.prototype._lightNode=e}constructor(e,t=1){super(),this.isLight=!0,this.type="Light",this.color=new wt(e),this.intensity=t}copy(e,t){return super.copy(e,t),this.color.copy(e.color),this.intensity=e.intensity,this}toJSON(e){const t=super.toJSON(e);return t.object.color=this.color.getHex(),t.object.intensity=this.intensity,t}}const Ld=new Zt,Ig=new he,Ug=new he;class yM{constructor(e){this.camera=e,this.intensity=1,this.bias=0,this.biasNode=null,this.filterNode=null,this.shadowNode=null,this.normalBias=0,this.radius=1,this.blurSamples=8,this.mapSize=new xt(512,512),this.mapType=Qn,this.map=null,this.mapPass=null,this.matrix=new Zt,this.autoUpdate=!0,this.needsUpdate=!1,this._frustum=new mo,this._frameExtents=new xt(1,1),this._viewportCount=1,this._viewports=[new Wt(0,0,1,1)]}getViewportCount(){return this._viewportCount}getCamera(){return this.camera}getFrustum(){return this._frustum}updateMatrices(e){const t=this.camera;Ig.setFromMatrixPosition(e.matrixWorld),t.position.copy(Ig),Ug.setFromMatrixPosition(e.target.matrixWorld),t.lookAt(Ug),t.updateMatrixWorld(),this._updateMatrix(t,this.matrix,this._frustum)}_updateMatrix(e,t,s,o){Ld.multiplyMatrices(e.projectionMatrix,e.matrixWorldInverse),s.setFromProjectionMatrix(Ld,e.coordinateSystem,e.reversedDepth);const l=this._frameExtents,u=o?o.z/l.x:1,f=o?o.w/l.y:1,p=o?o.x/l.x:0,m=o?o.y/l.y:0;e.coordinateSystem===po||e.reversedDepth?t.set(.5*u,0,0,.5*u+p,0,.5*f,0,.5*f+m,0,0,1,0,0,0,0,1):t.set(.5*u,0,0,.5*u+p,0,.5*f,0,.5*f+m,0,0,.5,.5,0,0,0,1),t.multiply(Ld)}getViewport(e){return this._viewports[e]}getFrameExtents(){return this._frameExtents}dispose(){this.map&&this.map.dispose(),this.mapPass&&this.mapPass.dispose()}copy(e){return this.camera=e.camera.clone(),this.intensity=e.intensity,this.bias=e.bias,this.radius=e.radius,this.autoUpdate=e.autoUpdate,this.needsUpdate=e.needsUpdate,this.normalBias=e.normalBias,this.blurSamples=e.blurSamples,this.mapSize.copy(e.mapSize),this.mapType=e.mapType,this.biasNode=e.biasNode,this.filterNode=e.filterNode,this}clone(){return new this.constructor().copy(this)}toJSON(){const e={};return e.intensity=this.intensity,e.bias=this.bias,e.normalBias=this.normalBias,e.radius=this.radius,e.autoUpdate=this.autoUpdate,e.blurSamples=this.blurSamples,e.mapSize=this.mapSize.toArray(),e.mapType=this.mapType,e.camera=this.camera.toJSON(!1).object,delete e.camera.matrix,e}}const Kl=new he,Zl=new fa,Ui=new he;class l_ extends oi{constructor(){super(),this.isCamera=!0,this.type="Camera",this.matrixWorldInverse=new Zt,this.projectionMatrix=new Zt,this.projectionMatrixInverse=new Zt,this.coordinateSystem=Mi,this._reversedDepth=!1}get reversedDepth(){return this._reversedDepth}copy(e,t){return super.copy(e,t),this.matrixWorldInverse.copy(e.matrixWorldInverse),this.projectionMatrix.copy(e.projectionMatrix),this.projectionMatrixInverse.copy(e.projectionMatrixInverse),this.coordinateSystem=e.coordinateSystem,this}getWorldDirection(e){return super.getWorldDirection(e).negate()}updateMatrixWorld(e){super.updateMatrixWorld(e),this.matrixWorld.decompose(Kl,Zl,Ui),Ui.x===1&&Ui.y===1&&Ui.z===1?this.matrixWorldInverse.copy(this.matrixWorld).invert():this.matrixWorldInverse.compose(Kl,Zl,Ui.set(1,1,1)).invert()}updateWorldMatrix(e,t,s=!1){const o=super.updateWorldMatrix(e,t,s);return this.matrixWorld.decompose(Kl,Zl,Ui),Ui.x===1&&Ui.y===1&&Ui.z===1?this.matrixWorldInverse.copy(this.matrixWorld).invert():this.matrixWorldInverse.compose(Kl,Zl,Ui.set(1,1,1)).invert(),o}clone(){return new this.constructor().copy(this)}}const Ir=new he,Fg=new xt,Og=new xt;class xi extends l_{constructor(e=50,t=1,s=.1,o=2e3){super(),this.isPerspectiveCamera=!0,this.type="PerspectiveCamera",this.fov=e,this.zoom=1,this.near=s,this.far=o,this.focus=10,this.aspect=t,this.view=null,this.filmGauge=35,this.filmOffset=0,this.updateProjectionMatrix()}copy(e,t){return super.copy(e,t),this.fov=e.fov,this.zoom=e.zoom,this.near=e.near,this.far=e.far,this.focus=e.focus,this.aspect=e.aspect,this.view=e.view===null?null:Object.assign({},e.view),this.filmGauge=e.filmGauge,this.filmOffset=e.filmOffset,this}setFocalLength(e){const t=.5*this.getFilmHeight()/e;this.fov=Cf*2*Math.atan(t),this.updateProjectionMatrix()}getFocalLength(){const e=Math.tan(ld*.5*this.fov);return .5*this.getFilmHeight()/e}getEffectiveFOV(){return Cf*2*Math.atan(Math.tan(ld*.5*this.fov)/this.zoom)}getFilmWidth(){return this.filmGauge*Math.min(this.aspect,1)}getFilmHeight(){return this.filmGauge/Math.max(this.aspect,1)}getViewBounds(e,t,s){Ir.set(-1,-1,.5).applyMatrix4(this.projectionMatrixInverse),t.set(Ir.x,Ir.y).multiplyScalar(-e/Ir.z),Ir.set(1,1,.5).applyMatrix4(this.projectionMatrixInverse),s.set(Ir.x,Ir.y).multiplyScalar(-e/Ir.z)}getViewSize(e,t){return this.getViewBounds(e,Fg,Og),t.subVectors(Og,Fg)}setViewOffset(e,t,s,o,l,u){this.aspect=e/t,this.view===null&&(this.view={enabled:!0,fullWidth:1,fullHeight:1,offsetX:0,offsetY:0,width:1,height:1}),this.view.enabled=!0,this.view.fullWidth=e,this.view.fullHeight=t,this.view.offsetX=s,this.view.offsetY=o,this.view.width=l,this.view.height=u,this.updateProjectionMatrix()}clearViewOffset(){this.view!==null&&(this.view.enabled=!1),this.updateProjectionMatrix()}updateProjectionMatrix(){const e=this.near;let t=e*Math.tan(ld*.5*this.fov)/this.zoom,s=2*t,o=this.aspect*s,l=-.5*o;const u=this.view;if(this.view!==null&&this.view.enabled){const p=u.fullWidth,m=u.fullHeight;l+=u.offsetX*o/p,t-=u.offsetY*s/m,o*=u.width/p,s*=u.height/m}const f=this.filmOffset;f!==0&&(l+=e*f/this.getFilmWidth()),this.projectionMatrix.makePerspective(l,l+o,t,t-s,e,this.far,this.coordinateSystem,this.reversedDepth),this.projectionMatrixInverse.copy(this.projectionMatrix).invert()}toJSON(e){const t=super.toJSON(e);return t.object.fov=this.fov,t.object.zoom=this.zoom,t.object.near=this.near,t.object.far=this.far,t.object.focus=this.focus,t.object.aspect=this.aspect,this.view!==null&&(t.object.view=Object.assign({},this.view)),t.object.filmGauge=this.filmGauge,t.object.filmOffset=this.filmOffset,t}}class c_ extends l_{constructor(e=-1,t=1,s=1,o=-1,l=.1,u=2e3){super(),this.isOrthographicCamera=!0,this.type="OrthographicCamera",this.zoom=1,this.view=null,this.left=e,this.right=t,this.top=s,this.bottom=o,this.near=l,this.far=u,this.updateProjectionMatrix()}copy(e,t){return super.copy(e,t),this.left=e.left,this.right=e.right,this.top=e.top,this.bottom=e.bottom,this.near=e.near,this.far=e.far,this.zoom=e.zoom,this.view=e.view===null?null:Object.assign({},e.view),this}setViewOffset(e,t,s,o,l,u){this.view===null&&(this.view={enabled:!0,fullWidth:1,fullHeight:1,offsetX:0,offsetY:0,width:1,height:1}),this.view.enabled=!0,this.view.fullWidth=e,this.view.fullHeight=t,this.view.offsetX=s,this.view.offsetY=o,this.view.width=l,this.view.height=u,this.updateProjectionMatrix()}clearViewOffset(){this.view!==null&&(this.view.enabled=!1),this.updateProjectionMatrix()}updateProjectionMatrix(){const e=(this.right-this.left)/(2*this.zoom),t=(this.top-this.bottom)/(2*this.zoom),s=(this.right+this.left)/2,o=(this.top+this.bottom)/2;let l=s-e,u=s+e,f=o+t,p=o-t;if(this.view!==null&&this.view.enabled){const m=(this.right-this.left)/this.view.fullWidth/this.zoom,g=(this.top-this.bottom)/this.view.fullHeight/this.zoom;l+=m*this.view.offsetX,u=l+m*this.view.width,f-=g*this.view.offsetY,p=f-g*this.view.height}this.projectionMatrix.makeOrthographic(l,u,f,p,this.near,this.far,this.coordinateSystem,this.reversedDepth),this.projectionMatrixInverse.copy(this.projectionMatrix).invert()}toJSON(e){const t=super.toJSON(e);return t.object.zoom=this.zoom,t.object.left=this.left,t.object.right=this.right,t.object.top=this.top,t.object.bottom=this.bottom,t.object.near=this.near,t.object.far=this.far,this.view!==null&&(t.object.view=Object.assign({},this.view)),t}}class MM extends yM{constructor(){super(new c_(-5,5,5,-5,.5,500)),this.isDirectionalLightShadow=!0}}class EM extends o_{constructor(e,t){super(e,t),this.isDirectionalLight=!0,this.type="DirectionalLight",this.position.copy(oi.DEFAULT_UP),this.updateMatrix(),this.target=new oi,this.shadow=new MM}dispose(){super.dispose(),this.shadow.dispose()}copy(e,t){return super.copy(e,t),this.target=e.target.clone(),this.shadow=e.shadow.clone(),this}toJSON(e){const t=super.toJSON(e);return t.object.shadow=this.shadow.toJSON(),t.object.target=this.target.uuid,t}}class wM extends o_{constructor(e,t){super(e,t),this.isAmbientLight=!0,this.type="AmbientLight"}}const Zs=-90,Js=1;class nh extends oi{constructor(e,t,s){super(),this.type="CubeCamera",this.renderTarget=s,this.coordinateSystem=null,this.activeMipmapLevel=0;const o=new xi(Zs,Js,e,t);o.layers=this.layers,this.add(o);const l=new xi(Zs,Js,e,t);l.layers=this.layers,this.add(l);const u=new xi(Zs,Js,e,t);u.layers=this.layers,this.add(u);const f=new xi(Zs,Js,e,t);f.layers=this.layers,this.add(f);const p=new xi(Zs,Js,e,t);p.layers=this.layers,this.add(p);const m=new xi(Zs,Js,e,t);m.layers=this.layers,this.add(m)}updateCoordinateSystem(){const e=this.coordinateSystem,t=this.children.concat(),[s,o,l,u,f,p]=t;for(const m of t)this.remove(m);if(e===Mi)s.up.set(0,1,0),s.lookAt(1,0,0),o.up.set(0,1,0),o.lookAt(-1,0,0),l.up.set(0,0,-1),l.lookAt(0,1,0),u.up.set(0,0,1),u.lookAt(0,-1,0),f.up.set(0,1,0),f.lookAt(0,0,1),p.up.set(0,1,0),p.lookAt(0,0,-1);else if(e===po)s.up.set(0,-1,0),s.lookAt(-1,0,0),o.up.set(0,-1,0),o.lookAt(1,0,0),l.up.set(0,0,1),l.lookAt(0,1,0),u.up.set(0,0,-1),u.lookAt(0,-1,0),f.up.set(0,-1,0),f.lookAt(0,0,1),p.up.set(0,-1,0),p.lookAt(0,0,-1);else throw new Error("THREE.CubeCamera.updateCoordinateSystem(): Invalid coordinate system: "+e);for(const m of t)this.add(m),m.updateMatrixWorld()}update(e,t){this.parent===null&&this.updateMatrixWorld();const{renderTarget:s,activeMipmapLevel:o}=this;this.coordinateSystem!==e.coordinateSystem&&(this.coordinateSystem=e.coordinateSystem,this.updateCoordinateSystem());const[l,u,f,p,m,g]=this.children,x=e.getRenderTarget(),_=e.getActiveCubeFace(),w=e.getActiveMipmapLevel(),E=e.xr.enabled;e.xr.enabled=!1;const A=s.texture.mipmapsAutoUpdate;s.texture.mipmapsAutoUpdate=!1;let S=!1;e.isWebGLRenderer===!0?S=e.state.buffers.depth.getReversed():S=e.reversedDepthBuffer,e.setRenderTarget(s,0,o),S&&e.autoClear===!1&&e.clearDepth(),e.render(t,l),e.setRenderTarget(s,1,o),S&&e.autoClear===!1&&e.clearDepth(),e.render(t,u),e.setRenderTarget(s,2,o),S&&e.autoClear===!1&&e.clearDepth(),e.render(t,f),e.setRenderTarget(s,3,o),S&&e.autoClear===!1&&e.clearDepth(),e.render(t,p),e.setRenderTarget(s,4,o),S&&e.autoClear===!1&&e.clearDepth(),e.render(t,m),s.texture.mipmapsAutoUpdate=A,e.setRenderTarget(s,5,o),S&&e.autoClear===!1&&e.clearDepth(),e.render(t,g),e.setRenderTarget(x,_,w),e.xr.enabled=E,s.texture.needsPMREMUpdate=!0}}class TM extends xi{constructor(e=[]){super(),this.isArrayCamera=!0,this.isMultiViewCamera=!1,this.cameras=e,this.perCameraFrustumCulled=!1}}function kg(r,e,t,s){const o=bM(s);switch(t){case jv:return r*e;case $v:return r*e/o.components*o.byteLength;case qf:return r*e/o.components*o.byteLength;case hs:return r*e*2/o.components*o.byteLength;case Yf:return r*e*2/o.components*o.byteLength;case Xv:return r*e*3/o.components*o.byteLength;case Bi:return r*e*4/o.components*o.byteLength;case Kf:return r*e*4/o.components*o.byteLength;case rc:case sc:return Math.floor((r+3)/4)*Math.floor((e+3)/4)*8;case ac:case oc:return Math.floor((r+3)/4)*Math.floor((e+3)/4)*16;case Jd:case ef:return Math.max(r,16)*Math.max(e,8)/4;case Zd:case Qd:return Math.max(r,8)*Math.max(e,8)/2;case tf:case nf:case sf:case af:return Math.floor((r+3)/4)*Math.floor((e+3)/4)*8;case rf:case dc:case of:return Math.floor((r+3)/4)*Math.floor((e+3)/4)*16;case lf:return Math.floor((r+3)/4)*Math.floor((e+3)/4)*16;case cf:return Math.floor((r+4)/5)*Math.floor((e+3)/4)*16;case uf:return Math.floor((r+4)/5)*Math.floor((e+4)/5)*16;case df:return Math.floor((r+5)/6)*Math.floor((e+4)/5)*16;case ff:return Math.floor((r+5)/6)*Math.floor((e+5)/6)*16;case hf:return Math.floor((r+7)/8)*Math.floor((e+4)/5)*16;case pf:return Math.floor((r+7)/8)*Math.floor((e+5)/6)*16;case mf:return Math.floor((r+7)/8)*Math.floor((e+7)/8)*16;case gf:return Math.floor((r+9)/10)*Math.floor((e+4)/5)*16;case vf:return Math.floor((r+9)/10)*Math.floor((e+5)/6)*16;case _f:return Math.floor((r+9)/10)*Math.floor((e+7)/8)*16;case xf:return Math.floor((r+9)/10)*Math.floor((e+9)/10)*16;case Sf:return Math.floor((r+11)/12)*Math.floor((e+9)/10)*16;case yf:return Math.floor((r+11)/12)*Math.floor((e+11)/12)*16;case Mf:case Ef:case wf:return Math.ceil(r/4)*Math.ceil(e/4)*16;case Tf:case bf:return Math.ceil(r/4)*Math.ceil(e/4)*8;case fc:case Af:return Math.ceil(r/4)*Math.ceil(e/4)*16}throw new Error(`Unable to determine texture byte length for ${t} format.`)}function bM(r){switch(r){case Qn:case Hv:return{byteLength:1,components:1};case ho:case Gv:case Wi:return{byteLength:2,components:1};case Xf:case $f:return{byteLength:2,components:4};case Vi:case jf:case Si:return{byteLength:4,components:1};case Vv:case Wv:return{byteLength:4,components:3}}throw new Error(`THREE.TextureUtils: Unknown texture type ${r}.`)}typeof __THREE_DEVTOOLS__<"u"&&__THREE_DEVTOOLS__.dispatchEvent(new CustomEvent("register",{detail:{revision:Wf}}));typeof window<"u"&&(window.__THREE__?ct("WARNING: Multiple instances of Three.js being imported."):window.__THREE__=Wf);/**
 * @license
 * Copyright 2010-2026 Three.js Authors
 * SPDX-License-Identifier: MIT
 */function u_(){let r=null,e=!1,t=null,s=null;function o(l,u){s=r.requestAnimationFrame(o),t(l,u)}return{start:function(){e!==!0&&t!==null&&r!==null&&(s=r.requestAnimationFrame(o),e=!0)},stop:function(){r!==null&&r.cancelAnimationFrame(s),e=!1},setAnimationLoop:function(l){t=l},setContext:function(l){r=l}}}function AM(r){const e=new WeakMap;function t(p,m){const g=p.array,x=p.usage,_=g.byteLength,w=r.createBuffer();r.bindBuffer(m,w),r.bufferData(m,g,x),p.onUploadCallback();let E;if(g instanceof Float32Array)E=r.FLOAT;else if(typeof Float16Array<"u"&&g instanceof Float16Array)E=r.HALF_FLOAT;else if(g instanceof Uint16Array)E=r.UNSIGNED_SHORT;else if(g instanceof Int16Array)E=r.SHORT;else if(g instanceof Uint32Array)E=r.UNSIGNED_INT;else if(g instanceof Int32Array)E=r.INT;else if(g instanceof Int8Array)E=r.BYTE;else if(g instanceof Uint8Array)E=r.UNSIGNED_BYTE;else if(g instanceof Uint8ClampedArray)E=r.UNSIGNED_BYTE;else throw new Error("THREE.WebGLAttributes: Unsupported buffer data format: "+g);return{buffer:w,type:E,bytesPerElement:g.BYTES_PER_ELEMENT,version:p.version,size:_}}function s(p,m,g){const x=m.array,_=m.updateRanges;if(r.bindBuffer(g,p),_.length===0)r.bufferSubData(g,0,x);else{_.sort(o);let w=0;for(let E=1;E<_.length;E++){const A=_[w],S=_[E];S.start<=A.start+A.count+1?A.count=Math.max(A.count,S.start+S.count-A.start):(++w,_[w]=S)}_.length=w+1;for(let E=0,A=_.length;E<A;E++){const S=_[E];r.bufferSubData(g,S.start*x.BYTES_PER_ELEMENT,x,S.start,S.count)}m.clearUpdateRanges()}m.onUploadCallback()}function o(p,m){return p.start-m.start}function l(p){return p.isInterleavedBufferAttribute&&(p=p.data),e.get(p)}function u(p){p.isInterleavedBufferAttribute&&(p=p.data);const m=e.get(p);m&&(r.deleteBuffer(m.buffer),e.delete(p))}function f(p,m){if(p.isInterleavedBufferAttribute&&(p=p.data),p.isGLBufferAttribute){const x=e.get(p);(!x||x.version<p.version)&&e.set(p,{buffer:p.buffer,type:p.type,bytesPerElement:p.elementSize,version:p.version});return}const g=e.get(p);if(g===void 0)e.set(p,t(p,m));else if(g.version<p.version){if(g.size!==p.array.byteLength)throw new Error("THREE.WebGLAttributes: The size of the buffer attribute's array buffer does not match the original size. Resizing buffer attributes is not supported.");s(g.buffer,p,m),g.version=p.version}}return{get:l,remove:u,update:f}}var RM=`#ifdef USE_ALPHAHASH
	if ( diffuseColor.a < getAlphaHashThreshold( vPosition ) ) discard;
#endif`,CM=`#ifdef USE_ALPHAHASH
	const float ALPHA_HASH_SCALE = 0.05;
	float hash2D( vec2 value ) {
		return fract( 1.0e4 * sin( 17.0 * value.x + 0.1 * value.y ) * ( 0.1 + abs( sin( 13.0 * value.y + value.x ) ) ) );
	}
	float hash3D( vec3 value ) {
		return hash2D( vec2( hash2D( value.xy ), value.z ) );
	}
	float getAlphaHashThreshold( vec3 position ) {
		float maxDeriv = max(
			length( dFdx( position.xyz ) ),
			length( dFdy( position.xyz ) )
		);
		float pixScale = 1.0 / ( ALPHA_HASH_SCALE * maxDeriv );
		vec2 pixScales = vec2(
			exp2( floor( log2( pixScale ) ) ),
			exp2( ceil( log2( pixScale ) ) )
		);
		vec2 alpha = vec2(
			hash3D( floor( pixScales.x * position.xyz ) ),
			hash3D( floor( pixScales.y * position.xyz ) )
		);
		float lerpFactor = fract( log2( pixScale ) );
		float x = ( 1.0 - lerpFactor ) * alpha.x + lerpFactor * alpha.y;
		float a = min( lerpFactor, 1.0 - lerpFactor );
		vec3 cases = vec3(
			x * x / ( 2.0 * a * ( 1.0 - a ) ),
			( x - 0.5 * a ) / ( 1.0 - a ),
			1.0 - ( ( 1.0 - x ) * ( 1.0 - x ) / ( 2.0 * a * ( 1.0 - a ) ) )
		);
		float threshold = ( x < ( 1.0 - a ) )
			? ( ( x < a ) ? cases.x : cases.y )
			: cases.z;
		return clamp( threshold , 1.0e-6, 1.0 );
	}
#endif`,NM=`#ifdef USE_ALPHAMAP
	diffuseColor.a *= texture2D( alphaMap, vAlphaMapUv ).g;
#endif`,PM=`#ifdef USE_ALPHAMAP
	uniform sampler2D alphaMap;
#endif`,LM=`#ifdef USE_ALPHATEST
	#ifdef ALPHA_TO_COVERAGE
	diffuseColor.a = smoothstep( alphaTest, alphaTest + fwidth( diffuseColor.a ), diffuseColor.a );
	if ( diffuseColor.a == 0.0 ) discard;
	#else
	if ( diffuseColor.a < alphaTest ) discard;
	#endif
#endif`,DM=`#ifdef USE_ALPHATEST
	uniform float alphaTest;
#endif`,IM=`#ifdef USE_AOMAP
	float ambientOcclusion = ( texture2D( aoMap, vAoMapUv ).r - 1.0 ) * aoMapIntensity + 1.0;
	#if defined( STANDARD )
		reflectedLight.indirectDiffuse *= computeMultiBounceOcclusion( ambientOcclusion, material.diffuseContribution );
	#else
		reflectedLight.indirectDiffuse *= ambientOcclusion;
	#endif
	#if defined( USE_CLEARCOAT ) 
		clearcoatSpecularIndirect *= computeSpecularOcclusion( saturate( dot( geometryClearcoatNormal, geometryViewDir ) ), ambientOcclusion, material.clearcoatRoughness );
	#endif
	#if defined( USE_SHEEN ) 
		sheenSpecularIndirect *= ambientOcclusion;
	#endif
	#if defined( STANDARD )
		float dotNV = saturate( dot( geometryNormal, geometryViewDir ) );
		float specularOcclusion = computeSpecularOcclusion( dotNV, ambientOcclusion, material.roughness );
		reflectedLight.indirectSpecular *= computeMultiBounceOcclusion( specularOcclusion, material.specularColorBlended );
	#endif
#endif`,UM=`#ifdef USE_AOMAP
	uniform sampler2D aoMap;
	uniform float aoMapIntensity;
#endif`,FM=`#ifdef USE_BATCHING
	#if ! defined( GL_ANGLE_multi_draw )
	#define gl_DrawID _gl_DrawID
	uniform int _gl_DrawID;
	#endif
	uniform highp sampler2D batchingTexture;
	uniform highp usampler2D batchingIdTexture;
	mat4 getBatchingMatrix( const in float i ) {
		int size = textureSize( batchingTexture, 0 ).x;
		int j = int( i ) * 4;
		int x = j % size;
		int y = j / size;
		vec4 v1 = texelFetch( batchingTexture, ivec2( x, y ), 0 );
		vec4 v2 = texelFetch( batchingTexture, ivec2( x + 1, y ), 0 );
		vec4 v3 = texelFetch( batchingTexture, ivec2( x + 2, y ), 0 );
		vec4 v4 = texelFetch( batchingTexture, ivec2( x + 3, y ), 0 );
		return mat4( v1, v2, v3, v4 );
	}
	float getIndirectIndex( const in int i ) {
		int size = textureSize( batchingIdTexture, 0 ).x;
		int x = i % size;
		int y = i / size;
		return float( texelFetch( batchingIdTexture, ivec2( x, y ), 0 ).r );
	}
#endif
#ifdef USE_BATCHING_COLOR
	uniform sampler2D batchingColorTexture;
	vec4 getBatchingColor( const in float i ) {
		int size = textureSize( batchingColorTexture, 0 ).x;
		int j = int( i );
		int x = j % size;
		int y = j / size;
		return texelFetch( batchingColorTexture, ivec2( x, y ), 0 );
	}
#endif`,OM=`#ifdef USE_BATCHING
	mat4 batchingMatrix = getBatchingMatrix( getIndirectIndex( gl_DrawID ) );
#endif`,kM=`vec3 transformed = vec3( position );
#ifdef USE_ALPHAHASH
	vPosition = vec3( position );
#endif`,BM=`vec3 objectNormal = vec3( normal );
#ifdef USE_TANGENT
	vec3 objectTangent = vec3( tangent.xyz );
#endif`,zM=`float G_BlinnPhong_Implicit( ) {
	return 0.25;
}
float D_BlinnPhong( const in float shininess, const in float dotNH ) {
	return RECIPROCAL_PI * ( shininess * 0.5 + 1.0 ) * pow( dotNH, shininess );
}
vec3 BRDF_BlinnPhong( const in vec3 lightDir, const in vec3 viewDir, const in vec3 normal, const in vec3 specularColor, const in float shininess ) {
	vec3 halfDir = normalize( lightDir + viewDir );
	float dotNH = saturate( dot( normal, halfDir ) );
	float dotVH = saturate( dot( viewDir, halfDir ) );
	vec3 F = F_Schlick( specularColor, 1.0, dotVH );
	float G = G_BlinnPhong_Implicit( );
	float D = D_BlinnPhong( shininess, dotNH );
	return F * ( G * D );
} // validated`,HM=`#ifdef USE_IRIDESCENCE
	const mat3 XYZ_TO_REC709 = mat3(
		 3.2404542, -0.9692660,  0.0556434,
		-1.5371385,  1.8760108, -0.2040259,
		-0.4985314,  0.0415560,  1.0572252
	);
	vec3 Fresnel0ToIor( vec3 fresnel0 ) {
		vec3 sqrtF0 = sqrt( fresnel0 );
		return ( vec3( 1.0 ) + sqrtF0 ) / ( vec3( 1.0 ) - sqrtF0 );
	}
	vec3 IorToFresnel0( vec3 transmittedIor, float incidentIor ) {
		return pow2( ( transmittedIor - vec3( incidentIor ) ) / ( transmittedIor + vec3( incidentIor ) ) );
	}
	float IorToFresnel0( float transmittedIor, float incidentIor ) {
		return pow2( ( transmittedIor - incidentIor ) / ( transmittedIor + incidentIor ));
	}
	vec3 evalSensitivity( float OPD, vec3 shift ) {
		float phase = 2.0 * PI * OPD * 1.0e-9;
		vec3 val = vec3( 5.4856e-13, 4.4201e-13, 5.2481e-13 );
		vec3 pos = vec3( 1.6810e+06, 1.7953e+06, 2.2084e+06 );
		vec3 var = vec3( 4.3278e+09, 9.3046e+09, 6.6121e+09 );
		vec3 xyz = val * sqrt( 2.0 * PI * var ) * cos( pos * phase + shift ) * exp( - pow2( phase ) * var );
		xyz.x += 9.7470e-14 * sqrt( 2.0 * PI * 4.5282e+09 ) * cos( 2.2399e+06 * phase + shift[ 0 ] ) * exp( - 4.5282e+09 * pow2( phase ) );
		xyz /= 1.0685e-7;
		vec3 rgb = XYZ_TO_REC709 * xyz;
		return rgb;
	}
	vec3 evalIridescence( float outsideIOR, float eta2, float cosTheta1, float thinFilmThickness, vec3 baseF0 ) {
		vec3 I;
		float iridescenceIOR = mix( outsideIOR, eta2, smoothstep( 0.0, 0.03, thinFilmThickness ) );
		float sinTheta2Sq = pow2( outsideIOR / iridescenceIOR ) * ( 1.0 - pow2( cosTheta1 ) );
		float cosTheta2Sq = 1.0 - sinTheta2Sq;
		if ( cosTheta2Sq < 0.0 ) {
			return vec3( 1.0 );
		}
		float cosTheta2 = sqrt( cosTheta2Sq );
		float R0 = IorToFresnel0( iridescenceIOR, outsideIOR );
		float R12 = F_Schlick( R0, 1.0, cosTheta1 );
		float T121 = 1.0 - R12;
		float phi12 = 0.0;
		if ( iridescenceIOR < outsideIOR ) phi12 = PI;
		float phi21 = PI - phi12;
		vec3 baseIOR = Fresnel0ToIor( clamp( baseF0, 0.0, 0.9999 ) );		vec3 R1 = IorToFresnel0( baseIOR, iridescenceIOR );
		vec3 R23 = F_Schlick( R1, 1.0, cosTheta2 );
		vec3 phi23 = vec3( 0.0 );
		if ( baseIOR[ 0 ] < iridescenceIOR ) phi23[ 0 ] = PI;
		if ( baseIOR[ 1 ] < iridescenceIOR ) phi23[ 1 ] = PI;
		if ( baseIOR[ 2 ] < iridescenceIOR ) phi23[ 2 ] = PI;
		float OPD = 2.0 * iridescenceIOR * thinFilmThickness * cosTheta2;
		vec3 phi = vec3( phi21 ) + phi23;
		vec3 R123 = clamp( R12 * R23, 1e-5, 0.9999 );
		vec3 r123 = sqrt( R123 );
		vec3 Rs = pow2( T121 ) * R23 / ( vec3( 1.0 ) - R123 );
		vec3 C0 = R12 + Rs;
		I = C0;
		vec3 Cm = Rs - T121;
		for ( int m = 1; m <= 2; ++ m ) {
			Cm *= r123;
			vec3 Sm = 2.0 * evalSensitivity( float( m ) * OPD, float( m ) * phi );
			I += Cm * Sm;
		}
		return max( I, vec3( 0.0 ) );
	}
#endif`,GM=`#ifdef USE_BUMPMAP
	uniform sampler2D bumpMap;
	uniform float bumpScale;
	vec2 dHdxy_fwd() {
		vec2 dSTdx = dFdx( vBumpMapUv );
		vec2 dSTdy = dFdy( vBumpMapUv );
		float Hll = bumpScale * texture2D( bumpMap, vBumpMapUv ).x;
		float dBx = bumpScale * texture2D( bumpMap, vBumpMapUv + dSTdx ).x - Hll;
		float dBy = bumpScale * texture2D( bumpMap, vBumpMapUv + dSTdy ).x - Hll;
		return vec2( dBx, dBy );
	}
	vec3 perturbNormalArb( vec3 surf_pos, vec3 surf_norm, vec2 dHdxy, float faceDirection ) {
		vec3 vSigmaX = normalize( dFdx( surf_pos.xyz ) );
		vec3 vSigmaY = normalize( dFdy( surf_pos.xyz ) );
		vec3 vN = surf_norm;
		vec3 R1 = cross( vSigmaY, vN );
		vec3 R2 = cross( vN, vSigmaX );
		float fDet = dot( vSigmaX, R1 ) * faceDirection;
		vec3 vGrad = sign( fDet ) * ( dHdxy.x * R1 + dHdxy.y * R2 );
		return normalize( abs( fDet ) * surf_norm - vGrad );
	}
#endif`,VM=`#if NUM_CLIPPING_PLANES > 0
	vec4 plane;
	#ifdef ALPHA_TO_COVERAGE
		float distanceToPlane, distanceGradient;
		float clipOpacity = 1.0;
		#pragma unroll_loop_start
		for ( int i = 0; i < UNION_CLIPPING_PLANES; i ++ ) {
			plane = clippingPlanes[ i ];
			distanceToPlane = - dot( vClipPosition, plane.xyz ) + plane.w;
			distanceGradient = fwidth( distanceToPlane ) / 2.0;
			clipOpacity *= smoothstep( - distanceGradient, distanceGradient, distanceToPlane );
			if ( clipOpacity == 0.0 ) discard;
		}
		#pragma unroll_loop_end
		#if UNION_CLIPPING_PLANES < NUM_CLIPPING_PLANES
			float unionClipOpacity = 1.0;
			#pragma unroll_loop_start
			for ( int i = UNION_CLIPPING_PLANES; i < NUM_CLIPPING_PLANES; i ++ ) {
				plane = clippingPlanes[ i ];
				distanceToPlane = - dot( vClipPosition, plane.xyz ) + plane.w;
				distanceGradient = fwidth( distanceToPlane ) / 2.0;
				unionClipOpacity *= 1.0 - smoothstep( - distanceGradient, distanceGradient, distanceToPlane );
			}
			#pragma unroll_loop_end
			clipOpacity *= 1.0 - unionClipOpacity;
		#endif
		diffuseColor.a *= clipOpacity;
		if ( diffuseColor.a == 0.0 ) discard;
	#else
		#pragma unroll_loop_start
		for ( int i = 0; i < UNION_CLIPPING_PLANES; i ++ ) {
			plane = clippingPlanes[ i ];
			if ( dot( vClipPosition, plane.xyz ) > plane.w ) discard;
		}
		#pragma unroll_loop_end
		#if UNION_CLIPPING_PLANES < NUM_CLIPPING_PLANES
			bool clipped = true;
			#pragma unroll_loop_start
			for ( int i = UNION_CLIPPING_PLANES; i < NUM_CLIPPING_PLANES; i ++ ) {
				plane = clippingPlanes[ i ];
				clipped = ( dot( vClipPosition, plane.xyz ) > plane.w ) && clipped;
			}
			#pragma unroll_loop_end
			if ( clipped ) discard;
		#endif
	#endif
#endif`,WM=`#if NUM_CLIPPING_PLANES > 0
	varying vec3 vClipPosition;
	uniform vec4 clippingPlanes[ NUM_CLIPPING_PLANES ];
#endif`,jM=`#if NUM_CLIPPING_PLANES > 0
	varying vec3 vClipPosition;
#endif`,XM=`#if NUM_CLIPPING_PLANES > 0
	vClipPosition = - mvPosition.xyz;
#endif`,$M=`#if defined( USE_COLOR ) || defined( USE_COLOR_ALPHA )
	diffuseColor *= vColor;
#endif`,qM=`#if defined( USE_COLOR ) || defined( USE_COLOR_ALPHA )
	varying vec4 vColor;
#endif`,YM=`#if defined( USE_COLOR ) || defined( USE_COLOR_ALPHA ) || defined( USE_INSTANCING_COLOR ) || defined( USE_BATCHING_COLOR )
	varying vec4 vColor;
#endif`,KM=`#if defined( USE_COLOR ) || defined( USE_COLOR_ALPHA ) || defined( USE_INSTANCING_COLOR ) || defined( USE_BATCHING_COLOR )
	vColor = vec4( 1.0 );
#endif
#ifdef USE_COLOR_ALPHA
	vColor *= color;
#elif defined( USE_COLOR )
	vColor.rgb *= color;
#endif
#ifdef USE_INSTANCING_COLOR
	vColor.rgb *= instanceColor.rgb;
#endif
#ifdef USE_BATCHING_COLOR
	vColor *= getBatchingColor( getIndirectIndex( gl_DrawID ) );
#endif`,ZM=`#define PI 3.141592653589793
#define PI2 6.283185307179586
#define PI_HALF 1.5707963267948966
#define RECIPROCAL_PI 0.3183098861837907
#define RECIPROCAL_PI2 0.15915494309189535
#define EPSILON 1e-6
#ifndef saturate
#define saturate( a ) clamp( a, 0.0, 1.0 )
#endif
#define whiteComplement( a ) ( 1.0 - saturate( a ) )
float pow2( const in float x ) { return x*x; }
vec3 pow2( const in vec3 x ) { return x*x; }
float pow3( const in float x ) { return x*x*x; }
float pow4( const in float x ) { float x2 = x*x; return x2*x2; }
float max3( const in vec3 v ) { return max( max( v.x, v.y ), v.z ); }
float average( const in vec3 v ) { return dot( v, vec3( 0.3333333 ) ); }
highp float rand( const in vec2 uv ) {
	const highp float a = 12.9898, b = 78.233, c = 43758.5453;
	highp float dt = dot( uv.xy, vec2( a,b ) ), sn = mod( dt, PI );
	return fract( sin( sn ) * c );
}
#ifdef HIGH_PRECISION
	float precisionSafeLength( vec3 v ) { return length( v ); }
#else
	float precisionSafeLength( vec3 v ) {
		float maxComponent = max3( abs( v ) );
		return length( v / maxComponent ) * maxComponent;
	}
#endif
struct IncidentLight {
	vec3 color;
	vec3 direction;
	bool visible;
};
struct ReflectedLight {
	vec3 directDiffuse;
	vec3 directSpecular;
	vec3 indirectDiffuse;
	vec3 indirectSpecular;
};
#ifdef USE_ALPHAHASH
	varying vec3 vPosition;
#endif
vec3 transformDirection( in vec3 dir, in mat4 matrix ) {
	return normalize( ( matrix * vec4( dir, 0.0 ) ).xyz );
}
#define inverseTransformDirection transformDirectionByInverseViewMatrix
vec3 transformNormalByInverseViewMatrix( in vec3 normal, in mat4 viewMatrix ) {
	return normalize( ( vec4( normal, 0.0 ) * viewMatrix ).xyz );
}
vec3 transformDirectionByInverseViewMatrix( in vec3 dir, in mat4 viewMatrix ) {
	return normalize( ( vec4( dir, 0.0 ) * viewMatrix ).xyz );
}
bool isPerspectiveMatrix( mat4 m ) {
	return m[ 2 ][ 3 ] == - 1.0;
}
vec2 equirectUv( in vec3 dir ) {
	float u = atan( dir.z, dir.x ) * RECIPROCAL_PI2 + 0.5;
	float v = asin( clamp( dir.y, - 1.0, 1.0 ) ) * RECIPROCAL_PI + 0.5;
	return vec2( u, v );
}
vec3 BRDF_Lambert( const in vec3 diffuseColor ) {
	return RECIPROCAL_PI * diffuseColor;
}
vec3 F_Schlick( const in vec3 f0, const in float f90, const in float dotVH ) {
	float fresnel = exp2( ( - 5.55473 * dotVH - 6.98316 ) * dotVH );
	return f0 * ( 1.0 - fresnel ) + ( f90 * fresnel );
}
float F_Schlick( const in float f0, const in float f90, const in float dotVH ) {
	float fresnel = exp2( ( - 5.55473 * dotVH - 6.98316 ) * dotVH );
	return f0 * ( 1.0 - fresnel ) + ( f90 * fresnel );
} // validated`,JM=`vec3 transformedNormal = objectNormal;
#ifdef USE_TANGENT
	vec3 transformedTangent = objectTangent;
#endif
#ifdef USE_BATCHING
	mat3 bm = mat3( batchingMatrix );
	transformedNormal /= vec3( dot( bm[ 0 ], bm[ 0 ] ), dot( bm[ 1 ], bm[ 1 ] ), dot( bm[ 2 ], bm[ 2 ] ) );
	transformedNormal = bm * transformedNormal;
	#ifdef USE_TANGENT
		transformedTangent = bm * transformedTangent;
	#endif
#endif
#ifdef USE_INSTANCING
	mat3 im = mat3( instanceMatrix );
	transformedNormal /= vec3( dot( im[ 0 ], im[ 0 ] ), dot( im[ 1 ], im[ 1 ] ), dot( im[ 2 ], im[ 2 ] ) );
	transformedNormal = im * transformedNormal;
	#ifdef USE_TANGENT
		transformedTangent = im * transformedTangent;
	#endif
#endif
transformedNormal = normalMatrix * transformedNormal;
#ifdef FLIP_SIDED
	transformedNormal = - transformedNormal;
#endif
#ifdef USE_TANGENT
	transformedTangent = ( modelViewMatrix * vec4( transformedTangent, 0.0 ) ).xyz;
#endif`,QM=`#ifdef USE_DISPLACEMENTMAP
	uniform sampler2D displacementMap;
	uniform float displacementScale;
	uniform float displacementBias;
#endif`,eE=`#ifdef USE_DISPLACEMENTMAP
	transformed += normalize( objectNormal ) * ( texture2D( displacementMap, vDisplacementMapUv ).x * displacementScale + displacementBias );
#endif`,tE=`#ifdef USE_EMISSIVEMAP
	vec4 emissiveColor = texture2D( emissiveMap, vEmissiveMapUv );
	#ifdef DECODE_VIDEO_TEXTURE_EMISSIVE
		emissiveColor = sRGBTransferEOTF( emissiveColor );
	#endif
	totalEmissiveRadiance *= emissiveColor.rgb;
#endif`,nE=`#ifdef USE_EMISSIVEMAP
	uniform sampler2D emissiveMap;
#endif`,iE="gl_FragColor = linearToOutputTexel( gl_FragColor );",rE=`vec4 LinearTransferOETF( in vec4 value ) {
	return value;
}
vec4 sRGBTransferEOTF( in vec4 value ) {
	return vec4( mix( pow( value.rgb * 0.9478672986 + vec3( 0.0521327014 ), vec3( 2.4 ) ), value.rgb * 0.0773993808, vec3( lessThanEqual( value.rgb, vec3( 0.04045 ) ) ) ), value.a );
}
vec4 sRGBTransferOETF( in vec4 value ) {
	return vec4( mix( pow( value.rgb, vec3( 0.41666 ) ) * 1.055 - vec3( 0.055 ), value.rgb * 12.92, vec3( lessThanEqual( value.rgb, vec3( 0.0031308 ) ) ) ), value.a );
}`,sE=`#ifdef USE_ENVMAP
	#ifdef ENV_WORLDPOS
		vec3 cameraToFrag;
		if ( isOrthographic ) {
			cameraToFrag = normalize( vec3( - viewMatrix[ 0 ][ 2 ], - viewMatrix[ 1 ][ 2 ], - viewMatrix[ 2 ][ 2 ] ) );
		} else {
			cameraToFrag = normalize( vWorldPosition - cameraPosition );
		}
		vec3 worldNormal = transformNormalByInverseViewMatrix( normal, viewMatrix );
		#ifdef ENVMAP_MODE_REFLECTION
			vec3 reflectVec = reflect( cameraToFrag, worldNormal );
		#else
			vec3 reflectVec = refract( cameraToFrag, worldNormal, refractionRatio );
		#endif
	#else
		vec3 reflectVec = vReflect;
	#endif
	#ifdef ENVMAP_TYPE_CUBE
		vec4 envColor = textureCube( envMap, envMapRotation * reflectVec );
		#ifdef ENVMAP_BLENDING_MULTIPLY
			outgoingLight = mix( outgoingLight, outgoingLight * envColor.xyz, specularStrength * reflectivity );
		#elif defined( ENVMAP_BLENDING_MIX )
			outgoingLight = mix( outgoingLight, envColor.xyz, specularStrength * reflectivity );
		#elif defined( ENVMAP_BLENDING_ADD )
			outgoingLight += envColor.xyz * specularStrength * reflectivity;
		#endif
	#endif
#endif`,aE=`#ifdef USE_ENVMAP
	uniform float envMapIntensity;
	uniform mat3 envMapRotation;
	uniform samplerCube envMap;
	#ifdef ENVMAP_TYPE_PMREM
		float roughnessToMip( const in float roughness ) {
			float r = clamp( roughness, 0.0, 1.0 );
			return ENVMAP_MAX_LOD * r * ( 2.0 - r );
		}
	#endif
#endif`,oE=`#ifdef USE_ENVMAP
	uniform float reflectivity;
	#if defined( USE_BUMPMAP ) || defined( USE_NORMALMAP ) || defined( PHONG ) || defined( LAMBERT )
		#define ENV_WORLDPOS
	#endif
	#ifdef ENV_WORLDPOS
		varying vec3 vWorldPosition;
		uniform float refractionRatio;
	#else
		varying vec3 vReflect;
	#endif
#endif`,lE=`#ifdef USE_ENVMAP
	#if defined( USE_BUMPMAP ) || defined( USE_NORMALMAP ) || defined( PHONG ) || defined( LAMBERT )
		#define ENV_WORLDPOS
	#endif
	#ifdef ENV_WORLDPOS
		
		varying vec3 vWorldPosition;
	#else
		varying vec3 vReflect;
		uniform float refractionRatio;
	#endif
#endif`,cE=`#ifdef USE_ENVMAP
	#ifdef ENV_WORLDPOS
		vWorldPosition = worldPosition.xyz;
	#else
		vec3 cameraToVertex;
		if ( isOrthographic ) {
			cameraToVertex = normalize( vec3( - viewMatrix[ 0 ][ 2 ], - viewMatrix[ 1 ][ 2 ], - viewMatrix[ 2 ][ 2 ] ) );
		} else {
			cameraToVertex = normalize( worldPosition.xyz - cameraPosition );
		}
		vec3 worldNormal = transformNormalByInverseViewMatrix( transformedNormal, viewMatrix );
		#ifdef ENVMAP_MODE_REFLECTION
			vReflect = reflect( cameraToVertex, worldNormal );
		#else
			vReflect = refract( cameraToVertex, worldNormal, refractionRatio );
		#endif
	#endif
#endif`,uE=`#ifdef USE_FOG
	vFogDepth = - mvPosition.z;
#endif`,dE=`#ifdef USE_FOG
	varying float vFogDepth;
#endif`,fE=`#ifdef USE_FOG
	#ifdef FOG_EXP2
		float fogFactor = 1.0 - exp( - fogDensity * fogDensity * vFogDepth * vFogDepth );
	#else
		float fogFactor = smoothstep( fogNear, fogFar, vFogDepth );
	#endif
	gl_FragColor.rgb = mix( gl_FragColor.rgb, fogColor, fogFactor );
#endif`,hE=`#ifdef USE_FOG
	uniform vec3 fogColor;
	varying float vFogDepth;
	#ifdef FOG_EXP2
		uniform float fogDensity;
	#else
		uniform float fogNear;
		uniform float fogFar;
	#endif
#endif`,pE=`#ifdef USE_GRADIENTMAP
	uniform sampler2D gradientMap;
#endif
vec3 getGradientIrradiance( vec3 normal, vec3 lightDirection ) {
	float dotNL = dot( normal, lightDirection );
	vec2 coord = vec2( dotNL * 0.5 + 0.5, 0.0 );
	#ifdef USE_GRADIENTMAP
		return vec3( textureLod( gradientMap, coord, 0.0 ).r );
	#else
		vec2 fw = fwidth( coord ) * 0.5;
		return mix( vec3( 0.7 ), vec3( 1.0 ), smoothstep( 0.7 - fw.x, 0.7 + fw.x, coord.x ) );
	#endif
}`,mE=`#ifdef USE_LIGHTMAP
	uniform sampler2D lightMap;
	uniform float lightMapIntensity;
#endif`,gE=`LambertMaterial material;
material.diffuseColor = diffuseColor.rgb;
material.specularStrength = specularStrength;`,vE=`varying vec3 vViewPosition;
struct LambertMaterial {
	vec3 diffuseColor;
	float specularStrength;
};
void RE_Direct_Lambert( const in IncidentLight directLight, const in vec3 geometryPosition, const in vec3 geometryNormal, const in vec3 geometryViewDir, const in vec3 geometryClearcoatNormal, const in LambertMaterial material, inout ReflectedLight reflectedLight ) {
	float dotNL = saturate( dot( geometryNormal, directLight.direction ) );
	vec3 irradiance = dotNL * directLight.color;
	reflectedLight.directDiffuse += irradiance * BRDF_Lambert( material.diffuseColor );
}
void RE_IndirectDiffuse_Lambert( const in vec3 irradiance, const in vec3 geometryPosition, const in vec3 geometryNormal, const in vec3 geometryViewDir, const in vec3 geometryClearcoatNormal, const in LambertMaterial material, inout ReflectedLight reflectedLight ) {
	reflectedLight.indirectDiffuse += irradiance * BRDF_Lambert( material.diffuseColor );
}
#define RE_Direct				RE_Direct_Lambert
#define RE_IndirectDiffuse		RE_IndirectDiffuse_Lambert`,_E=`uniform bool receiveShadow;
uniform vec3 ambientLightColor;
vec3 getAmbientLightIrradiance( const in vec3 ambientLightColor ) {
	vec3 irradiance = ambientLightColor;
	return irradiance;
}
float getDistanceAttenuation( const in float lightDistance, const in float cutoffDistance, const in float decayExponent ) {
	float distanceFalloff = 1.0 / max( pow( lightDistance, decayExponent ), 0.01 );
	if ( cutoffDistance > 0.0 ) {
		distanceFalloff *= pow2( saturate( 1.0 - pow4( lightDistance / cutoffDistance ) ) );
	}
	return distanceFalloff;
}
float getSpotAttenuation( const in float coneCosine, const in float penumbraCosine, const in float angleCosine ) {
	return smoothstep( coneCosine, penumbraCosine, angleCosine );
}
#if NUM_SUN_LIGHTS > 0
	struct SunLight {
		vec3 direction;
		vec3 color;
	};
	uniform SunLight sunLights[ NUM_SUN_LIGHTS ];
	void getSunLightInfo( const in SunLight sunLight, out IncidentLight light ) {
		light.color = sunLight.color;
		light.direction = sunLight.direction;
		light.visible = true;
	}
#endif
#if NUM_DIR_LIGHTS > 0
	struct DirectionalLight {
		vec3 direction;
		vec3 color;
	};
	uniform DirectionalLight directionalLights[ NUM_DIR_LIGHTS ];
	void getDirectionalLightInfo( const in DirectionalLight directionalLight, out IncidentLight light ) {
		light.color = directionalLight.color;
		light.direction = directionalLight.direction;
		light.visible = true;
	}
#endif
#if NUM_POINT_LIGHTS > 0
	struct PointLight {
		vec3 position;
		vec3 color;
		float distance;
		float decay;
	};
	uniform PointLight pointLights[ NUM_POINT_LIGHTS ];
	void getPointLightInfo( const in PointLight pointLight, const in vec3 geometryPosition, out IncidentLight light ) {
		vec3 lVector = pointLight.position - geometryPosition;
		light.direction = normalize( lVector );
		float lightDistance = length( lVector );
		light.color = pointLight.color;
		light.color *= getDistanceAttenuation( lightDistance, pointLight.distance, pointLight.decay );
		light.visible = ( light.color != vec3( 0.0 ) );
	}
#endif
#if NUM_SPOT_LIGHTS > 0
	struct SpotLight {
		vec3 position;
		vec3 direction;
		vec3 color;
		float distance;
		float decay;
		float coneCos;
		float penumbraCos;
	};
	uniform SpotLight spotLights[ NUM_SPOT_LIGHTS ];
	void getSpotLightInfo( const in SpotLight spotLight, const in vec3 geometryPosition, out IncidentLight light ) {
		vec3 lVector = spotLight.position - geometryPosition;
		light.direction = normalize( lVector );
		float angleCos = dot( light.direction, spotLight.direction );
		float spotAttenuation = getSpotAttenuation( spotLight.coneCos, spotLight.penumbraCos, angleCos );
		if ( spotAttenuation > 0.0 ) {
			float lightDistance = length( lVector );
			light.color = spotLight.color * spotAttenuation;
			light.color *= getDistanceAttenuation( lightDistance, spotLight.distance, spotLight.decay );
			light.visible = ( light.color != vec3( 0.0 ) );
		} else {
			light.color = vec3( 0.0 );
			light.visible = false;
		}
	}
#endif
#if NUM_RECT_AREA_LIGHTS > 0
	struct RectAreaLight {
		vec3 color;
		vec3 position;
		vec3 halfWidth;
		vec3 halfHeight;
	};
	uniform sampler2D ltc_1;	uniform sampler2D ltc_2;
	uniform RectAreaLight rectAreaLights[ NUM_RECT_AREA_LIGHTS ];
#endif
#if NUM_HEMI_LIGHTS > 0
	struct HemisphereLight {
		vec3 direction;
		vec3 skyColor;
		vec3 groundColor;
	};
	uniform HemisphereLight hemisphereLights[ NUM_HEMI_LIGHTS ];
	vec3 getHemisphereLightIrradiance( const in HemisphereLight hemiLight, const in vec3 normal ) {
		float dotNL = dot( normal, hemiLight.direction );
		float hemiDiffuseWeight = 0.5 * dotNL + 0.5;
		vec3 irradiance = mix( hemiLight.groundColor, hemiLight.skyColor, hemiDiffuseWeight );
		return irradiance;
	}
	vec3 getHemisphereLightRadiance( const in HemisphereLight hemiLight, const in vec3 radianceVec, const in float roughness ) {
		float alpha = pow2( roughness );
		float t = 2.0 * alpha / ( 1.0 + alpha );
		float dotRL = dot( radianceVec, hemiLight.direction );
		float pixelHalfWidth = 0.5 * length( vec2( dFdx( dotRL ), dFdy( dotRL ) ) );
		float lobeWidth2 = pow2( t ) * ( 1.0 - pow2( dotRL ) );
		float upper = sqrt( pow2( dotRL + pixelHalfWidth ) + lobeWidth2 );
		float lower = sqrt( pow2( dotRL - pixelHalfWidth ) + lobeWidth2 );
		float hemiSpecularWeight = saturate( dotRL / max( upper + lower, 2e-4 ) + 0.5 );
		return mix( hemiLight.groundColor, hemiLight.skyColor, hemiSpecularWeight ) * RECIPROCAL_PI;
	}
#endif
vec3 getIndirectLightRadiance( const in vec3 lookupVec, const in vec3 lookupNormal, const in float roughness ) {
	vec3 radiance = getAmbientLightIrradiance( ambientLightColor ) * RECIPROCAL_PI;
	#if ( NUM_HEMI_LIGHTS > 0 )
		vec3 radianceVec = normalize( mix( lookupVec, lookupNormal, pow4( roughness ) ) );
		#pragma unroll_loop_start
		for ( int i = 0; i < NUM_HEMI_LIGHTS; i ++ ) {
			radiance += getHemisphereLightRadiance( hemisphereLights[ i ], radianceVec, roughness );
		}
		#pragma unroll_loop_end
	#endif
	return radiance;
}
#include <lightprobes_pars_fragment>`,xE=`#ifdef USE_ANISOTROPY
	vec3 getAnisotropyBentNormal( const in vec3 viewDir, const in vec3 normal, const in float roughness, const in vec3 bitangent, const in float anisotropy ) {
		vec3 bentNormal = cross( bitangent, viewDir );
		bentNormal = normalize( cross( bentNormal, bitangent ) );
		return normalize( mix( bentNormal, normal, pow2( pow2( 1.0 - anisotropy * ( 1.0 - roughness ) ) ) ) );
	}
#endif
#ifdef USE_ENVMAP
	vec3 getIBLIrradiance( const in vec3 normal ) {
		#ifdef ENVMAP_TYPE_PMREM
			vec3 worldNormal = transformNormalByInverseViewMatrix( normal, viewMatrix );
			vec4 envMapColor = textureLod( envMap, envMapRotation * worldNormal, ENVMAP_MAX_LOD );
			return PI * envMapColor.rgb * envMapIntensity;
		#else
			return vec3( 0.0 );
		#endif
	}
	vec3 getIBLRadiance( const in vec3 viewDir, const in vec3 normal, const in float roughness ) {
		#ifdef ENVMAP_TYPE_PMREM
			vec3 reflectVec = reflect( - viewDir, normal );
			reflectVec = normalize( mix( reflectVec, normal, pow4( roughness ) ) );
			reflectVec = transformDirectionByInverseViewMatrix( reflectVec, viewMatrix );
			vec4 envMapColor = textureLod( envMap, envMapRotation * reflectVec, roughnessToMip( roughness ) );
			return envMapColor.rgb * envMapIntensity;
		#else
			return vec3( 0.0 );
		#endif
	}
	#ifdef USE_RETROREFLECTION
		vec3 getIBLRetroRadiance( const in vec3 viewDir, const in vec3 normal, const in float roughness ) {
			#ifdef ENVMAP_TYPE_PMREM
				vec3 retroVec = normalize( mix( viewDir, normal, pow4( roughness ) ) );
				retroVec = transformDirectionByInverseViewMatrix( retroVec, viewMatrix );
				vec4 envMapColor = textureLod( envMap, envMapRotation * retroVec, roughnessToMip( roughness ) );
				return envMapColor.rgb * envMapIntensity;
			#else
				return vec3( 0.0 );
			#endif
		}
	#endif
	#ifdef USE_ANISOTROPY
		vec3 getIBLAnisotropyRadiance( const in vec3 viewDir, const in vec3 normal, const in float roughness, const in vec3 bitangent, const in float anisotropy ) {
			#ifdef ENVMAP_TYPE_PMREM
				return getIBLRadiance( viewDir, getAnisotropyBentNormal( viewDir, normal, roughness, bitangent, anisotropy ), roughness );
			#else
				return vec3( 0.0 );
			#endif
		}
		#ifdef USE_RETROREFLECTION
			vec3 getIBLAnisotropyRetroRadiance( const in vec3 viewDir, const in vec3 normal, const in float roughness, const in vec3 bitangent, const in float anisotropy ) {
				#ifdef ENVMAP_TYPE_PMREM
					return getIBLRetroRadiance( viewDir, getAnisotropyBentNormal( viewDir, normal, roughness, bitangent, anisotropy ), roughness );
				#else
					return vec3( 0.0 );
				#endif
			}
		#endif
	#endif
#endif`,SE=`ToonMaterial material;
material.diffuseColor = diffuseColor.rgb;`,yE=`varying vec3 vViewPosition;
struct ToonMaterial {
	vec3 diffuseColor;
};
void RE_Direct_Toon( const in IncidentLight directLight, const in vec3 geometryPosition, const in vec3 geometryNormal, const in vec3 geometryViewDir, const in vec3 geometryClearcoatNormal, const in ToonMaterial material, inout ReflectedLight reflectedLight ) {
	vec3 irradiance = getGradientIrradiance( geometryNormal, directLight.direction ) * directLight.color;
	reflectedLight.directDiffuse += irradiance * BRDF_Lambert( material.diffuseColor );
}
void RE_IndirectDiffuse_Toon( const in vec3 irradiance, const in vec3 geometryPosition, const in vec3 geometryNormal, const in vec3 geometryViewDir, const in vec3 geometryClearcoatNormal, const in ToonMaterial material, inout ReflectedLight reflectedLight ) {
	reflectedLight.indirectDiffuse += irradiance * BRDF_Lambert( material.diffuseColor );
}
#define RE_Direct				RE_Direct_Toon
#define RE_IndirectDiffuse		RE_IndirectDiffuse_Toon`,ME=`BlinnPhongMaterial material;
material.diffuseColor = diffuseColor.rgb;
material.specularColor = specular;
material.specularShininess = shininess;
material.specularStrength = specularStrength;`,EE=`varying vec3 vViewPosition;
struct BlinnPhongMaterial {
	vec3 diffuseColor;
	vec3 specularColor;
	float specularShininess;
	float specularStrength;
};
void RE_Direct_BlinnPhong( const in IncidentLight directLight, const in vec3 geometryPosition, const in vec3 geometryNormal, const in vec3 geometryViewDir, const in vec3 geometryClearcoatNormal, const in BlinnPhongMaterial material, inout ReflectedLight reflectedLight ) {
	float dotNL = saturate( dot( geometryNormal, directLight.direction ) );
	vec3 irradiance = dotNL * directLight.color;
	reflectedLight.directDiffuse += irradiance * BRDF_Lambert( material.diffuseColor );
	reflectedLight.directSpecular += irradiance * BRDF_BlinnPhong( directLight.direction, geometryViewDir, geometryNormal, material.specularColor, material.specularShininess ) * material.specularStrength;
}
void RE_IndirectDiffuse_BlinnPhong( const in vec3 irradiance, const in vec3 geometryPosition, const in vec3 geometryNormal, const in vec3 geometryViewDir, const in vec3 geometryClearcoatNormal, const in BlinnPhongMaterial material, inout ReflectedLight reflectedLight ) {
	reflectedLight.indirectDiffuse += irradiance * BRDF_Lambert( material.diffuseColor );
}
#define RE_Direct				RE_Direct_BlinnPhong
#define RE_IndirectDiffuse		RE_IndirectDiffuse_BlinnPhong`,wE=`PhysicalMaterial material;
material.diffuseColor = diffuseColor.rgb;
material.diffuseContribution = diffuseColor.rgb * ( 1.0 - metalnessFactor );
material.metalness = metalnessFactor;
vec3 dxy = max( abs( dFdx( nonPerturbedNormal ) ), abs( dFdy( nonPerturbedNormal ) ) );
float geometryRoughness = max( max( dxy.x, dxy.y ), dxy.z );
material.roughness = max( roughnessFactor, 0.045 );
material.roughness += geometryRoughness;
material.roughness = min( material.roughness, 1.0 );
#ifdef USE_DIFFUSE_ROUGHNESS
	float diffuseRoughnessFactor = diffuseRoughness;
	#ifdef USE_DIFFUSE_ROUGHNESSMAP
		diffuseRoughnessFactor *= texture2D( diffuseRoughnessMap, vDiffuseRoughnessMapUv ).r;
	#endif
	material.diffuseRoughness = saturate( diffuseRoughnessFactor );
#endif
#ifdef IOR
	material.ior = ior;
	#ifdef USE_SPECULAR
		float specularIntensityFactor = specularIntensity;
		vec3 specularColorFactor = specularColor;
		#ifdef USE_SPECULAR_COLORMAP
			specularColorFactor *= texture2D( specularColorMap, vSpecularColorMapUv ).rgb;
		#endif
		#ifdef USE_SPECULAR_INTENSITYMAP
			specularIntensityFactor *= texture2D( specularIntensityMap, vSpecularIntensityMapUv ).a;
		#endif
		material.specularF90 = mix( specularIntensityFactor, 1.0, metalnessFactor );
	#else
		float specularIntensityFactor = 1.0;
		vec3 specularColorFactor = vec3( 1.0 );
		material.specularF90 = 1.0;
	#endif
	material.specularColor = min( pow2( ( material.ior - 1.0 ) / ( material.ior + 1.0 ) ) * specularColorFactor, vec3( 1.0 ) ) * specularIntensityFactor;
	material.specularColorBlended = mix( material.specularColor, diffuseColor.rgb, metalnessFactor );
#else
	material.specularColor = vec3( 0.04 );
	material.specularColorBlended = mix( material.specularColor, diffuseColor.rgb, metalnessFactor );
	material.specularF90 = 1.0;
#endif
#ifdef USE_CLEARCOAT
	material.clearcoat = clearcoat;
	material.clearcoatRoughness = clearcoatRoughness;
	material.clearcoatF0 = vec3( 0.04 );
	material.clearcoatF90 = 1.0;
	#ifdef USE_CLEARCOATMAP
		material.clearcoat *= texture2D( clearcoatMap, vClearcoatMapUv ).x;
	#endif
	#ifdef USE_CLEARCOAT_ROUGHNESSMAP
		material.clearcoatRoughness *= texture2D( clearcoatRoughnessMap, vClearcoatRoughnessMapUv ).y;
	#endif
	material.clearcoat = saturate( material.clearcoat );	material.clearcoatRoughness = max( material.clearcoatRoughness, 0.045 );
	material.clearcoatRoughness += geometryRoughness;
	material.clearcoatRoughness = min( material.clearcoatRoughness, 1.0 );
#endif
#ifdef USE_DISPERSION
	material.dispersion = dispersion;
#endif
#ifdef USE_RETROREFLECTION
	material.retroreflectivity = retroreflectivity;
#endif
#ifdef USE_IRIDESCENCE
	material.iridescence = iridescence;
	material.iridescenceIOR = iridescenceIOR;
	#ifdef USE_IRIDESCENCEMAP
		material.iridescence *= texture2D( iridescenceMap, vIridescenceMapUv ).r;
	#endif
	#ifdef USE_IRIDESCENCE_THICKNESSMAP
		material.iridescenceThickness = (iridescenceThicknessMaximum - iridescenceThicknessMinimum) * texture2D( iridescenceThicknessMap, vIridescenceThicknessMapUv ).g + iridescenceThicknessMinimum;
	#else
		material.iridescenceThickness = iridescenceThicknessMaximum;
	#endif
#endif
#ifdef USE_SHEEN
	material.sheenColor = sheenColor;
	#ifdef USE_SHEEN_COLORMAP
		material.sheenColor *= texture2D( sheenColorMap, vSheenColorMapUv ).rgb;
	#endif
	material.sheenRoughness = clamp( sheenRoughness, 0.0001, 1.0 );
	#ifdef USE_SHEEN_ROUGHNESSMAP
		material.sheenRoughness *= texture2D( sheenRoughnessMap, vSheenRoughnessMapUv ).a;
	#endif
#endif
#ifdef USE_ANISOTROPY
	#ifdef USE_ANISOTROPYMAP
		mat2 anisotropyMat = mat2( anisotropyVector.x, anisotropyVector.y, - anisotropyVector.y, anisotropyVector.x );
		vec3 anisotropyPolar = texture2D( anisotropyMap, vAnisotropyMapUv ).rgb;
		vec2 anisotropyV = anisotropyMat * normalize( 2.0 * anisotropyPolar.rg - vec2( 1.0 ) ) * anisotropyPolar.b;
	#else
		vec2 anisotropyV = anisotropyVector;
	#endif
	material.anisotropy = length( anisotropyV );
	if( material.anisotropy == 0.0 ) {
		anisotropyV = vec2( 1.0, 0.0 );
	} else {
		anisotropyV /= material.anisotropy;
		material.anisotropy = saturate( material.anisotropy );
	}
	material.alphaT = mix( pow2( material.roughness ), 1.0, pow2( material.anisotropy ) );
	material.anisotropyT = tbn[ 0 ] * anisotropyV.x + tbn[ 1 ] * anisotropyV.y;
	material.anisotropyB = tbn[ 1 ] * anisotropyV.x - tbn[ 0 ] * anisotropyV.y;
#endif`,TE=`uniform sampler2D dfgLUT;
struct PhysicalMaterial {
	vec3 diffuseColor;
	vec3 diffuseContribution;
	vec3 specularColor;
	vec3 specularColorBlended;
	float roughness;
	float metalness;
	float specularF90;
	float dispersion;
	vec2 dfg;
	vec3 multiScatteringCompensation;
	#ifdef USE_DIFFUSE_ROUGHNESS
		float diffuseRoughness;
	#endif
	#ifdef USE_RETROREFLECTION
		float retroreflectivity;
	#endif
	#ifdef USE_CLEARCOAT
		float clearcoat;
		float clearcoatRoughness;
		vec3 clearcoatF0;
		float clearcoatF90;
	#endif
	#ifdef USE_IRIDESCENCE
		float iridescence;
		float iridescenceIOR;
		float iridescenceThickness;
		vec3 iridescenceFresnel;
		vec3 iridescenceF0Dielectric;
		vec3 iridescenceF0Metallic;
	#endif
	#ifdef USE_SHEEN
		vec3 sheenColor;
		float sheenRoughness;
	#endif
	#ifdef IOR
		float ior;
	#endif
	#ifdef USE_TRANSMISSION
		float transmission;
		float transmissionAlpha;
		float thickness;
		float attenuationDistance;
		vec3 attenuationColor;
	#endif
	#ifdef USE_ANISOTROPY
		float anisotropy;
		float alphaT;
		vec3 anisotropyT;
		vec3 anisotropyB;
	#endif
};
vec3 clearcoatSpecularDirect = vec3( 0.0 );
vec3 clearcoatSpecularIndirect = vec3( 0.0 );
vec3 sheenSpecularDirect = vec3( 0.0 );
vec3 sheenSpecularIndirect = vec3(0.0 );
vec3 Schlick_to_F0( const in vec3 f, const in float f90, const in float dotVH ) {
    float x = clamp( 1.0 - dotVH, 0.0, 1.0 );
    float x2 = x * x;
    float x5 = clamp( x * x2 * x2, 0.0, 0.9999 );
    return ( f - vec3( f90 ) * x5 ) / ( 1.0 - x5 );
}
#ifdef USE_DIFFUSE_ROUGHNESS
	const float EON_EPSILON = 1e-7;
	float FON_DirectionalAlbedo( const in float mu, const in float roughness, const in float A ) {
		float muComp = 1.0 - mu;
		float gOverPi = muComp * ( 0.0571085289 + muComp * ( 0.491881867 + muComp * ( - 0.332181442 + muComp * 0.0714429953 ) ) );
		return A * ( 1.0 + roughness * gOverPi );
	}
	vec3 BRDF_EON( const in vec3 lightDir, const in vec3 viewDir, const in vec3 normal, const in vec3 diffuseColor, const in float roughness ) {
		vec3 rho = saturate( diffuseColor );
		if ( roughness <= EON_EPSILON ) return BRDF_Lambert( rho );
		float dotNL = saturate( dot( normal, lightDir ) );
		float dotNV = saturate( dot( normal, viewDir ) );
		float s = dot( lightDir, viewDir ) - dotNL * dotNV;
		float sOverT = ( s > 0.0 ) ? s / max( max( dotNL, dotNV ), EON_EPSILON ) : s;
		float A = 1.0 / ( 1.0 + ( 0.5 - 2.0 / ( 3.0 * PI ) ) * roughness );
		vec3 singleScatter = rho * RECIPROCAL_PI * A * ( 1.0 + roughness * sOverT );
		float averageAlbedo = A * ( 1.0 + ( 2.0 / 3.0 - 28.0 / ( 15.0 * PI ) ) * roughness );
		float albedoV = FON_DirectionalAlbedo( dotNV, roughness, A );
		float albedoL = FON_DirectionalAlbedo( dotNL, roughness, A );
		vec3 rhoMultiScatter = rho * rho * averageAlbedo / max( vec3( EON_EPSILON ), vec3( 1.0 ) - rho * ( 1.0 - averageAlbedo ) );
		vec3 multiScatter = rhoMultiScatter * RECIPROCAL_PI
			* max( EON_EPSILON, 1.0 - albedoV )
			* max( EON_EPSILON, 1.0 - albedoL )
			/ max( EON_EPSILON, 1.0 - averageAlbedo );
		return singleScatter + multiScatter;
	}
	vec3 EON_DirectionalAlbedo( const in vec3 diffuseColor, const in float roughness, const in float dotNV ) {
		vec3 rho = saturate( diffuseColor );
		if ( roughness <= EON_EPSILON ) return rho;
		float A = 1.0 / ( 1.0 + ( 0.5 - 2.0 / ( 3.0 * PI ) ) * roughness );
		float directionalAlbedo = FON_DirectionalAlbedo( dotNV, roughness, A );
		float averageAlbedo = A * ( 1.0 + ( 2.0 / 3.0 - 28.0 / ( 15.0 * PI ) ) * roughness );
		vec3 rhoMultiScatter = rho * rho * averageAlbedo / max( vec3( EON_EPSILON ), vec3( 1.0 ) - rho * ( 1.0 - averageAlbedo ) );
		return rho * directionalAlbedo + rhoMultiScatter * ( 1.0 - directionalAlbedo );
	}
#endif
float V_GGX_SmithCorrelated( const in float alpha, const in float dotNL, const in float dotNV ) {
	float a2 = pow2( alpha );
	float gv = dotNL * sqrt( a2 + ( 1.0 - a2 ) * pow2( dotNV ) );
	float gl = dotNV * sqrt( a2 + ( 1.0 - a2 ) * pow2( dotNL ) );
	return 0.5 / max( gv + gl, EPSILON );
}
float D_GGX( const in float alpha, const in float dotNH ) {
	float a2 = pow2( alpha );
	float denom = pow2( dotNH ) * ( a2 - 1.0 ) + 1.0;
	return RECIPROCAL_PI * a2 / pow2( denom );
}
#ifdef USE_ANISOTROPY
	float V_GGX_SmithCorrelated_Anisotropic( const in float alphaT, const in float alphaB, const in float dotTV, const in float dotBV, const in float dotTL, const in float dotBL, const in float dotNV, const in float dotNL ) {
		float gv = dotNL * length( vec3( alphaT * dotTV, alphaB * dotBV, dotNV ) );
		float gl = dotNV * length( vec3( alphaT * dotTL, alphaB * dotBL, dotNL ) );
		return 0.5 / max( gv + gl, EPSILON );
	}
	float D_GGX_Anisotropic( const in float alphaT, const in float alphaB, const in float dotNH, const in float dotTH, const in float dotBH ) {
		float a2 = alphaT * alphaB;
		highp vec3 v = vec3( alphaB * dotTH, alphaT * dotBH, a2 * dotNH );
		highp float v2 = dot( v, v );
		float w2 = a2 / v2;
		return RECIPROCAL_PI * a2 * pow2 ( w2 );
	}
#endif
#ifdef USE_CLEARCOAT
	vec3 BRDF_GGX_Clearcoat( const in vec3 lightDir, const in vec3 viewDir, const in vec3 normal, const in PhysicalMaterial material) {
		vec3 f0 = material.clearcoatF0;
		float f90 = material.clearcoatF90;
		float roughness = max( material.clearcoatRoughness, 0.045 );
		float alpha = pow2( roughness );
		vec3 halfDir = normalize( lightDir + viewDir );
		float dotNL = saturate( dot( normal, lightDir ) );
		float dotNV = saturate( dot( normal, viewDir ) );
		float dotNH = saturate( dot( normal, halfDir ) );
		float dotVH = saturate( dot( viewDir, halfDir ) );
		vec3 F = F_Schlick( f0, f90, dotVH );
		float V = V_GGX_SmithCorrelated( alpha, dotNL, dotNV );
		float D = D_GGX( alpha, dotNH );
		return F * ( V * D );
	}
#endif
vec3 BRDF_GGX( const in vec3 lightDir, const in vec3 viewDir, const in vec3 normal, const in PhysicalMaterial material ) {
	vec3 f0 = material.specularColorBlended;
	float f90 = material.specularF90;
	float roughness = max( material.roughness, 0.045 );
	float alpha = pow2( roughness );
	vec3 halfDir = normalize( lightDir + viewDir );
	float dotNL = saturate( dot( normal, lightDir ) );
	float dotNV = saturate( dot( normal, viewDir ) );
	float dotNH = saturate( dot( normal, halfDir ) );
	float dotVH = saturate( dot( viewDir, halfDir ) );
	vec3 F = F_Schlick( f0, f90, dotVH );
	#ifdef USE_IRIDESCENCE
		F = mix( F, material.iridescenceFresnel, material.iridescence );
	#endif
	#ifdef USE_ANISOTROPY
		float dotTL = dot( material.anisotropyT, lightDir );
		float dotTV = dot( material.anisotropyT, viewDir );
		float dotTH = dot( material.anisotropyT, halfDir );
		float dotBL = dot( material.anisotropyB, lightDir );
		float dotBV = dot( material.anisotropyB, viewDir );
		float dotBH = dot( material.anisotropyB, halfDir );
		float alphaT = max( material.alphaT, alpha );
		float V = V_GGX_SmithCorrelated_Anisotropic( alphaT, alpha, dotTV, dotBV, dotTL, dotBL, dotNV, dotNL );
		float D = D_GGX_Anisotropic( alphaT, alpha, dotNH, dotTH, dotBH );
	#else
		float V = V_GGX_SmithCorrelated( alpha, dotNL, dotNV );
		float D = D_GGX( alpha, dotNH );
	#endif
	return F * ( V * D );
}
vec2 LTC_Uv( const in vec3 N, const in vec3 V, const in float roughness ) {
	const float LUT_SIZE = 64.0;
	const float LUT_SCALE = ( LUT_SIZE - 1.0 ) / LUT_SIZE;
	const float LUT_BIAS = 0.5 / LUT_SIZE;
	float dotNV = saturate( dot( N, V ) );
	vec2 uv = vec2( roughness, sqrt( 1.0 - dotNV ) );
	uv = uv * LUT_SCALE + LUT_BIAS;
	return uv;
}
float LTC_ClippedSphereFormFactor( const in vec3 f ) {
	float l = length( f );
	return max( ( l * l + f.z ) / ( l + 1.0 ), 0.0 );
}
vec3 LTC_EdgeVectorFormFactor( const in vec3 v1, const in vec3 v2 ) {
	float x = dot( v1, v2 );
	float y = abs( x );
	float a = 0.8543985 + ( 0.4965155 + 0.0145206 * y ) * y;
	float b = 3.4175940 + ( 4.1616724 + y ) * y;
	float v = a / b;
	float theta_sintheta = ( x > 0.0 ) ? v : 0.5 * inversesqrt( max( 1.0 - x * x, 1e-7 ) ) - v;
	return cross( v1, v2 ) * theta_sintheta;
}
vec3 LTC_Evaluate( const in vec3 N, const in vec3 V, const in vec3 P, const in mat3 mInv, const in vec3 rectCoords[ 4 ] ) {
	vec3 v1 = rectCoords[ 1 ] - rectCoords[ 0 ];
	vec3 v2 = rectCoords[ 3 ] - rectCoords[ 0 ];
	vec3 lightNormal = cross( v1, v2 );
	if( dot( lightNormal, P - rectCoords[ 0 ] ) < 0.0 ) return vec3( 0.0 );
	vec3 T1, T2;
	T1 = normalize( V - N * dot( V, N ) );
	T2 = - cross( N, T1 );
	mat3 mat = mInv * transpose( mat3( T1, T2, N ) );
	vec3 coords[ 4 ];
	coords[ 0 ] = mat * ( rectCoords[ 0 ] - P );
	coords[ 1 ] = mat * ( rectCoords[ 1 ] - P );
	coords[ 2 ] = mat * ( rectCoords[ 2 ] - P );
	coords[ 3 ] = mat * ( rectCoords[ 3 ] - P );
	coords[ 0 ] = normalize( coords[ 0 ] );
	coords[ 1 ] = normalize( coords[ 1 ] );
	coords[ 2 ] = normalize( coords[ 2 ] );
	coords[ 3 ] = normalize( coords[ 3 ] );
	vec3 vectorFormFactor = vec3( 0.0 );
	vectorFormFactor += LTC_EdgeVectorFormFactor( coords[ 0 ], coords[ 1 ] );
	vectorFormFactor += LTC_EdgeVectorFormFactor( coords[ 1 ], coords[ 2 ] );
	vectorFormFactor += LTC_EdgeVectorFormFactor( coords[ 2 ], coords[ 3 ] );
	vectorFormFactor += LTC_EdgeVectorFormFactor( coords[ 3 ], coords[ 0 ] );
	float result = LTC_ClippedSphereFormFactor( vectorFormFactor );
	return vec3( result );
}
#if defined( USE_SHEEN )
float D_Charlie( float roughness, float dotNH ) {
	float alpha = pow2( roughness );
	float invAlpha = 1.0 / alpha;
	float cos2h = dotNH * dotNH;
	float sin2h = max( 1.0 - cos2h, 0.0078125 );
	return ( 2.0 + invAlpha ) * pow( sin2h, invAlpha * 0.5 ) / ( 2.0 * PI );
}
float V_Neubelt( float dotNV, float dotNL ) {
	return saturate( 1.0 / ( 4.0 * ( dotNL + dotNV - dotNL * dotNV ) ) );
}
vec3 BRDF_Sheen( const in vec3 lightDir, const in vec3 viewDir, const in vec3 normal, vec3 sheenColor, const in float sheenRoughness ) {
	vec3 halfDir = normalize( lightDir + viewDir );
	float dotNL = saturate( dot( normal, lightDir ) );
	float dotNV = saturate( dot( normal, viewDir ) );
	float dotNH = saturate( dot( normal, halfDir ) );
	float D = D_Charlie( sheenRoughness, dotNH );
	float V = V_Neubelt( dotNV, dotNL );
	return sheenColor * ( D * V );
}
#endif
float IBLSheenBRDF( const in vec3 normal, const in vec3 viewDir, const in float roughness ) {
	float dotNV = saturate( dot( normal, viewDir ) );
	float r2 = roughness * roughness;
	float rInv = 1.0 / ( roughness + 0.1 );
	float a = -1.9362 + 1.0678 * roughness + 0.4573 * r2 - 0.8469 * rInv;
	float b = -0.6014 + 0.5538 * roughness - 0.4670 * r2 - 0.1255 * rInv;
	float DG = exp( a * dotNV + b );
	return saturate( DG );
}
vec3 EnvironmentBRDF( const in vec3 normal, const in vec3 viewDir, const in vec3 specularColor, const in float specularF90, const in float roughness ) {
	float dotNV = saturate( dot( normal, viewDir ) );
	vec2 fab = textureLod( dfgLUT, vec2( roughness, dotNV ), 0.0 ).rg;
	return specularColor * fab.x + specularF90 * fab.y;
}
#ifdef USE_IRIDESCENCE
void computeMultiscatteringIridescence( const in vec2 fab, const in vec3 specularColor, const in float specularF90, const in float iridescence, const in vec3 iridescenceF0, inout vec3 singleScatter, inout vec3 multiScatter ) {
#else
void computeMultiscattering( const in vec2 fab, const in vec3 specularColor, const in float specularF90, inout vec3 singleScatter, inout vec3 multiScatter ) {
#endif
	#ifdef USE_IRIDESCENCE
		vec3 Fr = mix( specularColor, iridescenceF0, iridescence );
	#else
		vec3 Fr = specularColor;
	#endif
	vec3 FssEss = Fr * fab.x + specularF90 * fab.y;
	float Ess = fab.x + fab.y;
	float Ems = 1.0 - Ess;
	vec3 Favg = Fr + ( 1.0 - Fr ) * 0.047619;	vec3 Fms = FssEss * Favg / ( 1.0 - Ems * Favg );
	singleScatter += FssEss;
	multiScatter += Fms * Ems;
}
#if NUM_RECT_AREA_LIGHTS > 0
	void RE_Direct_RectArea_Physical( const in RectAreaLight rectAreaLight, const in vec3 geometryPosition, const in vec3 geometryNormal, const in vec3 geometryViewDir, const in vec3 geometryClearcoatNormal, const in PhysicalMaterial material, inout ReflectedLight reflectedLight ) {
		vec3 normal = geometryNormal;
		vec3 viewDir = geometryViewDir;
		vec3 position = geometryPosition;
		vec3 lightPos = rectAreaLight.position;
		vec3 halfWidth = rectAreaLight.halfWidth;
		vec3 halfHeight = rectAreaLight.halfHeight;
		vec3 lightColor = rectAreaLight.color;
		float roughness = material.roughness;
		vec3 rectCoords[ 4 ];
		rectCoords[ 0 ] = lightPos + halfWidth - halfHeight;		rectCoords[ 1 ] = lightPos - halfWidth - halfHeight;
		rectCoords[ 2 ] = lightPos - halfWidth + halfHeight;
		rectCoords[ 3 ] = lightPos + halfWidth + halfHeight;
		vec2 uv = LTC_Uv( normal, viewDir, roughness );
		vec4 t1 = textureLod( ltc_1, uv, 0.0 );
		vec4 t2 = textureLod( ltc_2, uv, 0.0 );
		mat3 mInv = mat3(
			vec3( t1.x, 0, t1.y ),
			vec3(    0, 1,    0 ),
			vec3( t1.z, 0, t1.w )
		);
		vec3 fresnel = ( material.specularColorBlended * t2.x + ( material.specularF90 - material.specularColorBlended ) * t2.y );
		reflectedLight.directSpecular += lightColor * fresnel * LTC_Evaluate( normal, viewDir, position, mInv, rectCoords );
		reflectedLight.directDiffuse += lightColor * material.diffuseContribution * LTC_Evaluate( normal, viewDir, position, mat3( 1.0 ), rectCoords );
		#ifdef USE_CLEARCOAT
			vec3 Ncc = geometryClearcoatNormal;
			vec2 uvClearcoat = LTC_Uv( Ncc, viewDir, material.clearcoatRoughness );
			vec4 t1Clearcoat = textureLod( ltc_1, uvClearcoat, 0.0 );
			vec4 t2Clearcoat = textureLod( ltc_2, uvClearcoat, 0.0 );
			mat3 mInvClearcoat = mat3(
				vec3( t1Clearcoat.x, 0, t1Clearcoat.y ),
				vec3(             0, 1,             0 ),
				vec3( t1Clearcoat.z, 0, t1Clearcoat.w )
			);
			vec3 fresnelClearcoat = material.clearcoatF0 * t2Clearcoat.x + ( material.clearcoatF90 - material.clearcoatF0 ) * t2Clearcoat.y;
			clearcoatSpecularDirect += lightColor * fresnelClearcoat * LTC_Evaluate( Ncc, viewDir, position, mInvClearcoat, rectCoords );
		#endif
	}
#endif
void RE_Direct_Physical( const in IncidentLight directLight, const in vec3 geometryPosition, const in vec3 geometryNormal, const in vec3 geometryViewDir, const in vec3 geometryClearcoatNormal, const in PhysicalMaterial material, inout ReflectedLight reflectedLight ) {
	float dotNL = saturate( dot( geometryNormal, directLight.direction ) );
	vec3 irradiance = dotNL * directLight.color;
	#ifdef USE_CLEARCOAT
		float dotNLcc = saturate( dot( geometryClearcoatNormal, directLight.direction ) );
		vec3 ccIrradiance = dotNLcc * directLight.color;
		clearcoatSpecularDirect += ccIrradiance * BRDF_GGX_Clearcoat( directLight.direction, geometryViewDir, geometryClearcoatNormal, material );
	#endif
	#ifdef USE_SHEEN
 
 		sheenSpecularDirect += irradiance * BRDF_Sheen( directLight.direction, geometryViewDir, geometryNormal, material.sheenColor, material.sheenRoughness );
 
 		float sheenAlbedoV = IBLSheenBRDF( geometryNormal, geometryViewDir, material.sheenRoughness );
 		float sheenAlbedoL = IBLSheenBRDF( geometryNormal, directLight.direction, material.sheenRoughness );
 
 		float sheenEnergyComp = 1.0 - max3( material.sheenColor ) * max( sheenAlbedoV, sheenAlbedoL );
 
 		irradiance *= sheenEnergyComp;
 
 	#endif
	vec3 specularBRDF = BRDF_GGX( directLight.direction, geometryViewDir, geometryNormal, material );
	#ifdef USE_RETROREFLECTION
		vec3 retroViewDir = reflect( - geometryViewDir, geometryNormal );
		vec3 retroSpecularBRDF = BRDF_GGX( directLight.direction, retroViewDir, geometryNormal, material );
		specularBRDF = mix( specularBRDF, retroSpecularBRDF, saturate( material.retroreflectivity ) );
	#endif
	reflectedLight.directSpecular += irradiance * specularBRDF * material.multiScatteringCompensation;
	vec3 halfDir = normalize( directLight.direction + geometryViewDir );
	float dotVH = saturate( dot( geometryViewDir, halfDir ) );
	vec3 F = F_Schlick( material.specularColor, material.specularF90, dotVH );
	#ifdef USE_RETROREFLECTION
		vec3 retroHalfDir = normalize( directLight.direction + retroViewDir );
		float dotRetroVH = saturate( dot( retroViewDir, retroHalfDir ) );
		vec3 retroF = F_Schlick( material.specularColor, material.specularF90, dotRetroVH );
		F = mix( F, retroF, saturate( material.retroreflectivity ) );
	#endif
	#ifdef USE_DIFFUSE_ROUGHNESS
		vec3 diffuseBRDF = BRDF_EON( directLight.direction, geometryViewDir, geometryNormal, material.diffuseColor, material.diffuseRoughness ) * ( 1.0 - material.metalness );
	#else
		vec3 diffuseBRDF = BRDF_Lambert( material.diffuseContribution );
	#endif
	reflectedLight.directDiffuse += irradiance * diffuseBRDF * ( 1.0 - F );
}
void RE_IndirectDiffuse_Physical( const in vec3 irradiance, const in vec3 geometryPosition, const in vec3 geometryNormal, const in vec3 geometryViewDir, const in vec3 geometryClearcoatNormal, const in PhysicalMaterial material, inout ReflectedLight reflectedLight ) {
	vec3 singleScattering = vec3( 0.0 );
	vec3 multiScattering = vec3( 0.0 );
	#ifdef USE_IRIDESCENCE
		computeMultiscatteringIridescence( material.dfg, material.specularColor, material.specularF90, material.iridescence, material.iridescenceF0Dielectric, singleScattering, multiScattering );
	#else
		computeMultiscattering( material.dfg, material.specularColor, material.specularF90, singleScattering, multiScattering );
	#endif
	#ifdef USE_DIFFUSE_ROUGHNESS
		float dotNV = saturate( dot( geometryNormal, geometryViewDir ) );
		vec3 diffuseAlbedo = EON_DirectionalAlbedo( material.diffuseColor, material.diffuseRoughness, dotNV ) * ( 1.0 - material.metalness );
		vec3 diffuse = irradiance * RECIPROCAL_PI * diffuseAlbedo * ( 1.0 - singleScattering - multiScattering );
	#else
		vec3 diffuse = irradiance * BRDF_Lambert( material.diffuseContribution ) * ( 1.0 - singleScattering - multiScattering );
	#endif
	#ifdef USE_SHEEN
		float sheenAlbedo = IBLSheenBRDF( geometryNormal, geometryViewDir, material.sheenRoughness );
		sheenSpecularIndirect += irradiance * material.sheenColor * sheenAlbedo * RECIPROCAL_PI;
		float sheenEnergyComp = 1.0 - max3( material.sheenColor ) * sheenAlbedo;
		diffuse *= sheenEnergyComp;
	#endif
	reflectedLight.indirectDiffuse += diffuse;
}
void RE_IndirectSpecular_Physical( const in vec3 radiance, const in vec3 clearcoatRadiance, const in vec3 geometryPosition, const in vec3 geometryNormal, const in vec3 geometryViewDir, const in vec3 geometryClearcoatNormal, const in PhysicalMaterial material, inout ReflectedLight reflectedLight) {
	#ifdef USE_CLEARCOAT
		clearcoatSpecularIndirect += clearcoatRadiance * EnvironmentBRDF( geometryClearcoatNormal, geometryViewDir, material.clearcoatF0, material.clearcoatF90, material.clearcoatRoughness );
	#endif
	vec3 singleScatteringDielectric = vec3( 0.0 );
	vec3 multiScatteringDielectric = vec3( 0.0 );
	vec3 singleScatteringMetallic = vec3( 0.0 );
	vec3 multiScatteringMetallic = vec3( 0.0 );
	#ifdef USE_IRIDESCENCE
		computeMultiscatteringIridescence( material.dfg, material.specularColor, material.specularF90, material.iridescence, material.iridescenceF0Dielectric, singleScatteringDielectric, multiScatteringDielectric );
		computeMultiscatteringIridescence( material.dfg, material.diffuseColor, material.specularF90, material.iridescence, material.iridescenceF0Metallic, singleScatteringMetallic, multiScatteringMetallic );
	#else
		computeMultiscattering( material.dfg, material.specularColor, material.specularF90, singleScatteringDielectric, multiScatteringDielectric );
		computeMultiscattering( material.dfg, material.diffuseColor, material.specularF90, singleScatteringMetallic, multiScatteringMetallic );
	#endif
	vec3 singleScattering = mix( singleScatteringDielectric, singleScatteringMetallic, material.metalness );
	vec3 multiScattering = mix( multiScatteringDielectric, multiScatteringMetallic, material.metalness );
	vec3 indirectSpecular = radiance * ( singleScattering + multiScattering );
	#ifdef USE_SHEEN
		float sheenAlbedo = IBLSheenBRDF( geometryNormal, geometryViewDir, material.sheenRoughness );
		float sheenEnergyComp = 1.0 - max3( material.sheenColor ) * sheenAlbedo;
		indirectSpecular *= sheenEnergyComp;
	#endif
	reflectedLight.indirectSpecular += indirectSpecular;
}
#define RE_Direct				RE_Direct_Physical
#define RE_Direct_RectArea		RE_Direct_RectArea_Physical
#define RE_IndirectDiffuse		RE_IndirectDiffuse_Physical
#define RE_IndirectSpecular		RE_IndirectSpecular_Physical
float computeSpecularOcclusion( const in float dotNV, const in float ambientOcclusion, const in float roughness ) {
	return saturate( pow( dotNV + ambientOcclusion, exp2( - 16.0 * roughness - 1.0 ) ) - 1.0 + ambientOcclusion );
}
vec3 computeMultiBounceOcclusion( const in float visibility, const in vec3 albedo ) {
	vec3 a = 2.0404 * albedo - 0.3324;
	vec3 b = - 4.7951 * albedo + 0.6417;
	vec3 c = 2.7552 * albedo + 0.6903;
	return max( vec3( visibility ), ( ( visibility * a + b ) * visibility + c ) * visibility );
}`,bE=`
vec3 geometryPosition = - vViewPosition;
vec3 geometryNormal = normal;
vec3 geometryViewDir = ( isOrthographic ) ? vec3( 0, 0, 1 ) : normalize( vViewPosition );
vec3 geometryClearcoatNormal = vec3( 0.0 );
#ifdef USE_CLEARCOAT
	geometryClearcoatNormal = clearcoatNormal;
#endif
#ifdef USE_IRIDESCENCE
	float dotNVi = saturate( dot( normal, geometryViewDir ) );
	if ( material.iridescenceThickness == 0.0 ) {
		material.iridescence = 0.0;
	} else {
		material.iridescence = saturate( material.iridescence );
	}
	if ( material.iridescence > 0.0 ) {
		vec3 iridescenceFresnelDielectric = evalIridescence( 1.0, material.iridescenceIOR, dotNVi, material.iridescenceThickness, material.specularColor );
		vec3 iridescenceFresnelMetallic = evalIridescence( 1.0, material.iridescenceIOR, dotNVi, material.iridescenceThickness, material.diffuseColor );
		material.iridescenceFresnel = mix( iridescenceFresnelDielectric, iridescenceFresnelMetallic, material.metalness );
		material.iridescenceF0Dielectric = Schlick_to_F0( iridescenceFresnelDielectric, 1.0, dotNVi );
		material.iridescenceF0Metallic = Schlick_to_F0( iridescenceFresnelMetallic, 1.0, dotNVi );
	}
#endif
#ifdef STANDARD
	float dotNVms = saturate( dot( geometryNormal, geometryViewDir ) );
	material.dfg = textureLod( dfgLUT, vec2( material.roughness, dotNVms ), 0.0 ).rg;
	#if ( NUM_SUN_LIGHTS > 0 || NUM_DIR_LIGHTS > 0 || NUM_POINT_LIGHTS > 0 || NUM_SPOT_LIGHTS > 0 )
		float EssMs = material.dfg.x + material.dfg.y;
		material.multiScatteringCompensation = 1.0 + material.specularColorBlended * ( 1.0 / EssMs - 1.0 );
	#endif
#endif
IncidentLight directLight;
#if ( NUM_POINT_LIGHTS > 0 ) && defined( RE_Direct )
	PointLight pointLight;
	#if defined( USE_SHADOWMAP ) && NUM_POINT_LIGHT_SHADOWS > 0
	PointLightShadow pointLightShadow;
	#endif
	#pragma unroll_loop_start
	for ( int i = 0; i < NUM_POINT_LIGHTS; i ++ ) {
		pointLight = pointLights[ i ];
		getPointLightInfo( pointLight, geometryPosition, directLight );
		#if defined( USE_SHADOWMAP ) && ( UNROLLED_LOOP_INDEX < NUM_POINT_LIGHT_SHADOWS ) && ( defined( SHADOWMAP_TYPE_PCF ) || defined( SHADOWMAP_TYPE_BASIC ) )
		pointLightShadow = pointLightShadows[ i ];
		directLight.color *= ( directLight.visible && receiveShadow ) ? getPointShadow( pointShadowMap[ i ], pointLightShadow.shadowMapSize, pointLightShadow.shadowIntensity, pointLightShadow.shadowBias, pointLightShadow.shadowRadius, vPointShadowCoord[ i ], pointLightShadow.shadowCameraNear, pointLightShadow.shadowCameraFar ) : 1.0;
		#endif
		RE_Direct( directLight, geometryPosition, geometryNormal, geometryViewDir, geometryClearcoatNormal, material, reflectedLight );
	}
	#pragma unroll_loop_end
#endif
#if ( NUM_SPOT_LIGHTS > 0 ) && defined( RE_Direct )
	SpotLight spotLight;
	vec4 spotColor;
	vec3 spotLightCoord;
	bool inSpotLightMap;
	#if defined( USE_SHADOWMAP ) && NUM_SPOT_LIGHT_SHADOWS > 0
	SpotLightShadow spotLightShadow;
	#endif
	#pragma unroll_loop_start
	for ( int i = 0; i < NUM_SPOT_LIGHTS; i ++ ) {
		spotLight = spotLights[ i ];
		getSpotLightInfo( spotLight, geometryPosition, directLight );
		#if ( UNROLLED_LOOP_INDEX < NUM_SPOT_LIGHT_SHADOWS_WITH_MAPS )
		#define SPOT_LIGHT_MAP_INDEX UNROLLED_LOOP_INDEX
		#elif ( UNROLLED_LOOP_INDEX < NUM_SPOT_LIGHT_SHADOWS )
		#define SPOT_LIGHT_MAP_INDEX NUM_SPOT_LIGHT_MAPS
		#else
		#define SPOT_LIGHT_MAP_INDEX ( UNROLLED_LOOP_INDEX - NUM_SPOT_LIGHT_SHADOWS + NUM_SPOT_LIGHT_SHADOWS_WITH_MAPS )
		#endif
		#if ( SPOT_LIGHT_MAP_INDEX < NUM_SPOT_LIGHT_MAPS )
			spotLightCoord = vSpotLightCoord[ i ].xyz / vSpotLightCoord[ i ].w;
			inSpotLightMap = all( lessThan( abs( spotLightCoord * 2. - 1. ), vec3( 1.0 ) ) );
			spotColor = texture2D( spotLightMap[ SPOT_LIGHT_MAP_INDEX ], spotLightCoord.xy );
			directLight.color = inSpotLightMap ? directLight.color * spotColor.rgb : directLight.color;
		#endif
		#undef SPOT_LIGHT_MAP_INDEX
		#if defined( USE_SHADOWMAP ) && ( UNROLLED_LOOP_INDEX < NUM_SPOT_LIGHT_SHADOWS )
		spotLightShadow = spotLightShadows[ i ];
		directLight.color *= ( directLight.visible && receiveShadow ) ? getShadow( spotShadowMap[ i ], spotLightShadow.shadowMapSize, spotLightShadow.shadowIntensity, spotLightShadow.shadowBias, spotLightShadow.shadowRadius, vSpotLightCoord[ i ] ) : 1.0;
		#endif
		RE_Direct( directLight, geometryPosition, geometryNormal, geometryViewDir, geometryClearcoatNormal, material, reflectedLight );
	}
	#pragma unroll_loop_end
#endif
#if ( NUM_SUN_LIGHTS > 0 ) && defined( RE_Direct )
	SunLight sunLight;
	#if defined( USE_SHADOWMAP ) && NUM_SUN_LIGHT_SHADOWS > 0
	SunLightShadow sunLightShadow;
	#endif
	#pragma unroll_loop_start
	for ( int i = 0; i < NUM_SUN_LIGHTS; i ++ ) {
		sunLight = sunLights[ i ];
		getSunLightInfo( sunLight, directLight );
		#if defined( USE_SHADOWMAP ) && ( UNROLLED_LOOP_INDEX < NUM_SUN_LIGHT_SHADOWS )
		sunLightShadow = sunLightShadows[ i ];
		directLight.color *= ( directLight.visible && receiveShadow ) ? getSunShadow( sunShadowMap[ i ], sunLightShadow, UNROLLED_LOOP_INDEX ) : 1.0;
		#endif
		RE_Direct( directLight, geometryPosition, geometryNormal, geometryViewDir, geometryClearcoatNormal, material, reflectedLight );
	}
	#pragma unroll_loop_end
#endif
#if ( NUM_DIR_LIGHTS > 0 ) && defined( RE_Direct )
	DirectionalLight directionalLight;
	#if defined( USE_SHADOWMAP ) && NUM_DIR_LIGHT_SHADOWS > 0
	DirectionalLightShadow directionalLightShadow;
	#endif
	#pragma unroll_loop_start
	for ( int i = 0; i < NUM_DIR_LIGHTS; i ++ ) {
		directionalLight = directionalLights[ i ];
		getDirectionalLightInfo( directionalLight, directLight );
		#if defined( USE_SHADOWMAP ) && ( UNROLLED_LOOP_INDEX < NUM_DIR_LIGHT_SHADOWS )
		directionalLightShadow = directionalLightShadows[ i ];
		directLight.color *= ( directLight.visible && receiveShadow ) ? getShadow( directionalShadowMap[ i ], directionalLightShadow.shadowMapSize, directionalLightShadow.shadowIntensity, directionalLightShadow.shadowBias, directionalLightShadow.shadowRadius, vDirectionalShadowCoord[ i ] ) : 1.0;
		#endif
		RE_Direct( directLight, geometryPosition, geometryNormal, geometryViewDir, geometryClearcoatNormal, material, reflectedLight );
	}
	#pragma unroll_loop_end
#endif
#if ( NUM_RECT_AREA_LIGHTS > 0 ) && defined( RE_Direct_RectArea )
	RectAreaLight rectAreaLight;
	#pragma unroll_loop_start
	for ( int i = 0; i < NUM_RECT_AREA_LIGHTS; i ++ ) {
		rectAreaLight = rectAreaLights[ i ];
		RE_Direct_RectArea( rectAreaLight, geometryPosition, geometryNormal, geometryViewDir, geometryClearcoatNormal, material, reflectedLight );
	}
	#pragma unroll_loop_end
#endif
#if defined( RE_IndirectDiffuse )
	vec3 irradiance = getAmbientLightIrradiance( ambientLightColor );
	#if ( NUM_HEMI_LIGHTS > 0 )
		#pragma unroll_loop_start
		for ( int i = 0; i < NUM_HEMI_LIGHTS; i ++ ) {
			irradiance += getHemisphereLightIrradiance( hemisphereLights[ i ], geometryNormal );
		}
		#pragma unroll_loop_end
	#endif
	#if NUM_LIGHT_PROBE_GRIDS > 0
		vec3 probeWorldPos = ( ( vec4( geometryPosition, 1.0 ) - viewMatrix[ 3 ] ) * viewMatrix ).xyz;
		vec3 probeWorldNormal = transformNormalByInverseViewMatrix( geometryNormal, viewMatrix );
		int probeGrid = - 1;
		#pragma unroll_loop_start
		for ( int i = 0; i < NUM_LIGHT_PROBE_GRIDS; i ++ ) {
			if ( isInsideLightProbeGrid( probeWorldPos, probeWorldNormal, probesMin[ i ], probesMax[ i ], probesResolution[ i ] ) ) probeGrid = UNROLLED_LOOP_INDEX;
		}
		#pragma unroll_loop_end
		#pragma unroll_loop_start
		for ( int i = 0; i < NUM_LIGHT_PROBE_GRIDS; i ++ ) {
			if ( probeGrid == UNROLLED_LOOP_INDEX ) irradiance += getLightProbeGridIrradiance( probesSH[ i ], probesMin[ i ], probesMax[ i ], probesResolution[ i ], probeWorldPos, probeWorldNormal ) * probesIntensity[ i ];
		}
		#pragma unroll_loop_end
	#endif
#endif
#if defined( RE_IndirectSpecular )
	#ifdef USE_ANISOTROPY
		vec3 radianceNormal = getAnisotropyBentNormal( geometryViewDir, geometryNormal, material.roughness, material.anisotropyB, material.anisotropy );
	#else
		vec3 radianceNormal = geometryNormal;
	#endif
	vec3 radiance = getIndirectLightRadiance( reflect( - geometryViewDir, radianceNormal ), radianceNormal, material.roughness );
	#ifdef USE_RETROREFLECTION
		radiance = mix( radiance, getIndirectLightRadiance( geometryViewDir, radianceNormal, material.roughness ), saturate( material.retroreflectivity ) );
	#endif
	vec3 clearcoatRadiance = vec3( 0.0 );
	#ifdef USE_CLEARCOAT
		clearcoatRadiance += getIndirectLightRadiance( reflect( - geometryViewDir, geometryClearcoatNormal ), geometryClearcoatNormal, material.clearcoatRoughness );
	#endif
#endif`,AE=`#if defined( RE_IndirectDiffuse )
	#ifdef USE_LIGHTMAP
		vec4 lightMapTexel = texture2D( lightMap, vLightMapUv );
		vec3 lightMapIrradiance = lightMapTexel.rgb * lightMapIntensity;
		irradiance += lightMapIrradiance;
	#endif
	#if defined( USE_ENVMAP ) && defined( ENVMAP_TYPE_PMREM )
		#if defined( STANDARD ) || defined( LAMBERT ) || defined( PHONG )
			irradiance += getIBLIrradiance( geometryNormal );
		#endif
	#endif
#endif
#if defined( USE_ENVMAP ) && defined( RE_IndirectSpecular )
	#ifdef USE_ANISOTROPY
		vec3 iblRadiance = getIBLAnisotropyRadiance( geometryViewDir, geometryNormal, material.roughness, material.anisotropyB, material.anisotropy );
	#else
		vec3 iblRadiance = getIBLRadiance( geometryViewDir, geometryNormal, material.roughness );
	#endif
	#ifdef USE_RETROREFLECTION
		#ifdef USE_ANISOTROPY
			vec3 retroIBLRadiance = getIBLAnisotropyRetroRadiance( geometryViewDir, geometryNormal, material.roughness, material.anisotropyB, material.anisotropy );
		#else
			vec3 retroIBLRadiance = getIBLRetroRadiance( geometryViewDir, geometryNormal, material.roughness );
		#endif
		iblRadiance = mix( iblRadiance, retroIBLRadiance, saturate( material.retroreflectivity ) );
	#endif
	radiance += iblRadiance;
	#ifdef USE_CLEARCOAT
		clearcoatRadiance += getIBLRadiance( geometryViewDir, geometryClearcoatNormal, material.clearcoatRoughness );
	#endif
#endif`,RE=`#if defined( RE_IndirectDiffuse )
	RE_IndirectDiffuse( irradiance, geometryPosition, geometryNormal, geometryViewDir, geometryClearcoatNormal, material, reflectedLight );
#endif
#if defined( RE_IndirectSpecular )
	RE_IndirectSpecular( radiance, clearcoatRadiance, geometryPosition, geometryNormal, geometryViewDir, geometryClearcoatNormal, material, reflectedLight );
#endif`,CE=`#if NUM_LIGHT_PROBE_GRIDS > 0
uniform highp sampler3D probesSH[ NUM_LIGHT_PROBE_GRIDS ];
uniform vec3 probesMin[ NUM_LIGHT_PROBE_GRIDS ];
uniform vec3 probesMax[ NUM_LIGHT_PROBE_GRIDS ];
uniform vec3 probesResolution[ NUM_LIGHT_PROBE_GRIDS ];
uniform float probesIntensity[ NUM_LIGHT_PROBE_GRIDS ];
bool isInsideLightProbeGrid( vec3 worldPos, vec3 worldNormal, vec3 probesMin, vec3 probesMax, vec3 probesResolution ) {
	vec3 spacing = ( probesMax - probesMin ) / probesResolution;
	vec3 samplePos = worldPos + worldNormal * spacing * 0.5 * step( 1.5, probesResolution );
	vec3 margin = spacing * 0.01;
	return all( greaterThanEqual( samplePos, probesMin - margin ) ) && all( lessThanEqual( samplePos, probesMax + margin ) );
}
vec3 getLightProbeGridIrradiance( highp sampler3D probesSH, vec3 probesMin, vec3 probesMax, vec3 probesResolution, vec3 worldPos, vec3 worldNormal ) {
	vec3 res = probesResolution;
	vec3 gridRange = probesMax - probesMin;
	vec3 probeSpacing = gridRange / res;
	vec3 samplePos = worldPos + worldNormal * probeSpacing * 0.5;
	vec3 uvw = clamp( ( samplePos - probesMin ) / gridRange, 0.5 / res, 1.0 - 0.5 / res );
	float nz          = res.z;
	float paddedSlices = nz + 2.0;
	float atlasDepth  = 7.0 * paddedSlices;
	float uvZBase     = uvw.z * nz + 1.0;
	vec4 s0 = textureLod( probesSH, vec3( uvw.xy, ( uvZBase                       ) / atlasDepth ), 0.0 );
	vec4 s1 = textureLod( probesSH, vec3( uvw.xy, ( uvZBase +       paddedSlices   ) / atlasDepth ), 0.0 );
	vec4 s2 = textureLod( probesSH, vec3( uvw.xy, ( uvZBase + 2.0 * paddedSlices   ) / atlasDepth ), 0.0 );
	vec4 s3 = textureLod( probesSH, vec3( uvw.xy, ( uvZBase + 3.0 * paddedSlices   ) / atlasDepth ), 0.0 );
	vec4 s4 = textureLod( probesSH, vec3( uvw.xy, ( uvZBase + 4.0 * paddedSlices   ) / atlasDepth ), 0.0 );
	vec4 s5 = textureLod( probesSH, vec3( uvw.xy, ( uvZBase + 5.0 * paddedSlices   ) / atlasDepth ), 0.0 );
	vec4 s6 = textureLod( probesSH, vec3( uvw.xy, ( uvZBase + 6.0 * paddedSlices   ) / atlasDepth ), 0.0 );
	vec3 c0 = s0.xyz;
	vec3 c1 = vec3( s0.w, s1.xy );
	vec3 c2 = vec3( s1.zw, s2.x );
	vec3 c3 = s2.yzw;
	vec3 c4 = s3.xyz;
	vec3 c5 = vec3( s3.w, s4.xy );
	vec3 c6 = vec3( s4.zw, s5.x );
	vec3 c7 = s5.yzw;
	vec3 c8 = s6.xyz;
	float x = worldNormal.x, y = worldNormal.y, z = worldNormal.z;
	vec3 result = c0 * 0.886227;
	result += c1 * 2.0 * 0.511664 * y;
	result += c2 * 2.0 * 0.511664 * z;
	result += c3 * 2.0 * 0.511664 * x;
	result += c4 * 2.0 * 0.429043 * x * y;
	result += c5 * 2.0 * 0.429043 * y * z;
	result += c6 * ( 0.743125 * z * z - 0.247708 );
	result += c7 * 2.0 * 0.429043 * x * z;
	result += c8 * 0.429043 * ( x * x - y * y );
	return max( result, vec3( 0.0 ) );
}
#endif`,NE=`#if defined( USE_LOGARITHMIC_DEPTH_BUFFER )
	gl_FragDepth = vIsPerspective == 0.0 ? gl_FragCoord.z : log2( vFragDepth ) * logDepthBufFC * 0.5;
#endif`,PE=`#if defined( USE_LOGARITHMIC_DEPTH_BUFFER )
	uniform float logDepthBufFC;
	varying float vFragDepth;
	varying float vIsPerspective;
#endif`,LE=`#ifdef USE_LOGARITHMIC_DEPTH_BUFFER
	varying float vFragDepth;
	varying float vIsPerspective;
#endif`,DE=`#ifdef USE_LOGARITHMIC_DEPTH_BUFFER
	vFragDepth = 1.0 + gl_Position.w;
	vIsPerspective = float( isPerspectiveMatrix( projectionMatrix ) );
#endif`,IE=`#ifdef USE_MAP
	vec4 sampledDiffuseColor = texture2D( map, vMapUv );
	#ifdef DECODE_VIDEO_TEXTURE
		sampledDiffuseColor = sRGBTransferEOTF( sampledDiffuseColor );
	#endif
	diffuseColor *= sampledDiffuseColor;
#endif`,UE=`#ifdef USE_MAP
	uniform sampler2D map;
#endif`,FE=`#if defined( USE_MAP ) || defined( USE_ALPHAMAP )
	#if defined( USE_POINTS_UV )
		vec2 uv = vUv;
	#else
		vec2 uv = ( uvTransform * vec3( gl_PointCoord.x, 1.0 - gl_PointCoord.y, 1 ) ).xy;
	#endif
#endif
#ifdef USE_MAP
	diffuseColor *= texture2D( map, uv );
#endif
#ifdef USE_ALPHAMAP
	diffuseColor.a *= texture2D( alphaMap, uv ).g;
#endif`,OE=`#if defined( USE_POINTS_UV )
	varying vec2 vUv;
#else
	#if defined( USE_MAP ) || defined( USE_ALPHAMAP )
		uniform mat3 uvTransform;
	#endif
#endif
#ifdef USE_MAP
	uniform sampler2D map;
#endif
#ifdef USE_ALPHAMAP
	uniform sampler2D alphaMap;
#endif`,kE=`float metalnessFactor = metalness;
#ifdef USE_METALNESSMAP
	vec4 texelMetalness = texture2D( metalnessMap, vMetalnessMapUv );
	metalnessFactor *= texelMetalness.b;
#endif`,BE=`#ifdef USE_METALNESSMAP
	uniform sampler2D metalnessMap;
#endif`,zE=`#ifdef USE_INSTANCING_MORPH
	float morphTargetInfluences[ MORPHTARGETS_COUNT ];
	float morphTargetBaseInfluence = texelFetch( morphTexture, ivec2( 0, gl_InstanceID ), 0 ).r;
	for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {
		morphTargetInfluences[i] =  texelFetch( morphTexture, ivec2( i + 1, gl_InstanceID ), 0 ).r;
	}
#endif`,HE=`#if defined( USE_MORPHCOLORS )
	#if defined( USE_COLOR_ALPHA )
		vColor *= morphTargetBaseInfluence;
	#elif defined( USE_COLOR )
		vColor.rgb *= morphTargetBaseInfluence;
	#endif
	for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {
		#if defined( USE_COLOR_ALPHA )
			if ( morphTargetInfluences[ i ] != 0.0 ) vColor += getMorph( gl_VertexID, i, 2 ) * morphTargetInfluences[ i ];
		#elif defined( USE_COLOR )
			if ( morphTargetInfluences[ i ] != 0.0 ) vColor.rgb += getMorph( gl_VertexID, i, 2 ).rgb * morphTargetInfluences[ i ];
		#endif
	}
#endif`,GE=`#ifdef USE_MORPHNORMALS
	objectNormal *= morphTargetBaseInfluence;
	for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {
		if ( morphTargetInfluences[ i ] != 0.0 ) objectNormal += getMorph( gl_VertexID, i, 1 ).xyz * morphTargetInfluences[ i ];
	}
#endif`,VE=`#ifdef USE_MORPHTARGETS
	#ifndef USE_INSTANCING_MORPH
		uniform float morphTargetBaseInfluence;
		uniform float morphTargetInfluences[ MORPHTARGETS_COUNT ];
	#endif
	uniform sampler2DArray morphTargetsTexture;
	uniform ivec2 morphTargetsTextureSize;
	vec4 getMorph( const in int vertexIndex, const in int morphTargetIndex, const in int offset ) {
		int texelIndex = vertexIndex * MORPHTARGETS_TEXTURE_STRIDE + offset;
		int y = texelIndex / morphTargetsTextureSize.x;
		int x = texelIndex - y * morphTargetsTextureSize.x;
		ivec3 morphUV = ivec3( x, y, morphTargetIndex );
		return texelFetch( morphTargetsTexture, morphUV, 0 );
	}
#endif`,WE=`#ifdef USE_MORPHTARGETS
	transformed *= morphTargetBaseInfluence;
	for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {
		if ( morphTargetInfluences[ i ] != 0.0 ) transformed += getMorph( gl_VertexID, i, 0 ).xyz * morphTargetInfluences[ i ];
	}
#endif`,jE=`float faceDirection = gl_FrontFacing ? 1.0 : - 1.0;
#ifdef FLAT_SHADED
	vec3 fdx = dFdx( vViewPosition );
	vec3 fdy = dFdy( vViewPosition );
	vec3 normal = normalize( cross( fdx, fdy ) );
#else
	vec3 normal = normalize( vNormal );
	#ifdef DOUBLE_SIDED
		normal *= faceDirection;
	#endif
#endif
#if defined( USE_NORMALMAP_TANGENTSPACE ) || defined( USE_CLEARCOAT_NORMALMAP ) || defined( USE_ANISOTROPY )
	#ifdef USE_TANGENT
		mat3 tbn = mat3( normalize( vTangent ), normalize( vBitangent ), normal );
	#else
		mat3 tbn = getTangentFrame( - vViewPosition, normal,
		#if defined( USE_NORMALMAP )
			vNormalMapUv
		#elif defined( USE_CLEARCOAT_NORMALMAP )
			vClearcoatNormalMapUv
		#else
			vUv
		#endif
		);
	#endif
	#ifdef DOUBLE_SIDED
		tbn[0] *= faceDirection;
		tbn[1] *= faceDirection;
	#endif
#endif
#ifdef USE_CLEARCOAT_NORMALMAP
	#ifdef USE_TANGENT
		mat3 tbn2 = mat3( normalize( vTangent ), normalize( vBitangent ), normal );
	#else
		mat3 tbn2 = getTangentFrame( - vViewPosition, normal, vClearcoatNormalMapUv );
	#endif
	#ifdef DOUBLE_SIDED
		tbn2[0] *= faceDirection;
		tbn2[1] *= faceDirection;
	#endif
#endif
vec3 nonPerturbedNormal = normal;`,XE=`#ifdef USE_NORMALMAP_OBJECTSPACE
	normal = texture2D( normalMap, vNormalMapUv ).xyz * 2.0 - 1.0;
	#ifdef FLIP_SIDED
		normal = - normal;
	#endif
	#ifdef DOUBLE_SIDED
		normal = normal * faceDirection;
	#endif
	normal = normalize( normalMatrix * normal );
#elif defined( USE_NORMALMAP_TANGENTSPACE )
	vec3 mapN = texture2D( normalMap, vNormalMapUv ).xyz * 2.0 - 1.0;
	#if defined( USE_PACKED_NORMALMAP )
		mapN = vec3( mapN.xy, sqrt( saturate( 1.0 - dot( mapN.xy, mapN.xy ) ) ) );
	#endif
	mapN.xy *= normalScale;
	normal = normalize( tbn * mapN );
#elif defined( USE_BUMPMAP )
	normal = perturbNormalArb( - vViewPosition, normal, dHdxy_fwd(), faceDirection );
#endif`,$E=`#ifndef FLAT_SHADED
	varying vec3 vNormal;
	#ifdef USE_TANGENT
		varying vec3 vTangent;
		varying vec3 vBitangent;
	#endif
#endif`,qE=`#ifndef FLAT_SHADED
	varying vec3 vNormal;
	#ifdef USE_TANGENT
		varying vec3 vTangent;
		varying vec3 vBitangent;
	#endif
#endif`,YE=`#ifndef FLAT_SHADED
	vNormal = normalize( transformedNormal );
	#ifdef USE_TANGENT
		vTangent = normalize( transformedTangent );
		vBitangent = normalize( cross( vNormal, vTangent ) * tangent.w );
		#ifdef FLIP_SIDED
			vBitangent = - vBitangent;
		#endif
	#endif
#endif`,KE=`#ifdef USE_NORMALMAP
	uniform sampler2D normalMap;
	uniform vec2 normalScale;
#endif
#ifdef USE_NORMALMAP_OBJECTSPACE
	uniform mat3 normalMatrix;
#endif
#if ! defined ( USE_TANGENT ) && ( defined ( USE_NORMALMAP_TANGENTSPACE ) || defined ( USE_CLEARCOAT_NORMALMAP ) || defined( USE_ANISOTROPY ) )
	mat3 getTangentFrame( vec3 eye_pos, vec3 surf_norm, vec2 uv ) {
		vec3 q0 = dFdx( eye_pos.xyz );
		vec3 q1 = dFdy( eye_pos.xyz );
		vec2 st0 = dFdx( uv.st );
		vec2 st1 = dFdy( uv.st );
		vec3 N = surf_norm;
		vec3 q1perp = cross( q1, N );
		vec3 q0perp = cross( N, q0 );
		vec3 T = q1perp * st0.x + q0perp * st1.x;
		vec3 B = q1perp * st0.y + q0perp * st1.y;
		float det = max( dot( T, T ), dot( B, B ) );
		float scale = ( det == 0.0 ) ? 0.0 : inversesqrt( det );
		return mat3( T * scale, B * scale, N );
	}
#endif`,ZE=`#ifdef USE_CLEARCOAT
	vec3 clearcoatNormal = nonPerturbedNormal;
#endif`,JE=`#ifdef USE_CLEARCOAT_NORMALMAP
	vec3 clearcoatMapN = texture2D( clearcoatNormalMap, vClearcoatNormalMapUv ).xyz * 2.0 - 1.0;
	clearcoatMapN.xy *= clearcoatNormalScale;
	clearcoatNormal = normalize( tbn2 * clearcoatMapN );
#endif`,QE=`#ifdef USE_CLEARCOATMAP
	uniform sampler2D clearcoatMap;
#endif
#ifdef USE_CLEARCOAT_NORMALMAP
	uniform sampler2D clearcoatNormalMap;
	uniform vec2 clearcoatNormalScale;
#endif
#ifdef USE_CLEARCOAT_ROUGHNESSMAP
	uniform sampler2D clearcoatRoughnessMap;
#endif`,ew=`#ifdef USE_IRIDESCENCEMAP
	uniform sampler2D iridescenceMap;
#endif
#ifdef USE_IRIDESCENCE_THICKNESSMAP
	uniform sampler2D iridescenceThicknessMap;
#endif`,tw=`#ifdef OPAQUE
diffuseColor.a = 1.0;
#endif
#ifdef USE_TRANSMISSION
diffuseColor.a *= material.transmissionAlpha;
#endif
gl_FragColor = vec4( outgoingLight, diffuseColor.a );`,nw=`vec3 packNormalToRGB( const in vec3 normal ) {
	return normalize( normal ) * 0.5 + 0.5;
}
vec3 unpackRGBToNormal( const in vec3 rgb ) {
	return 2.0 * rgb.xyz - 1.0;
}
const float PackUpscale = 256. / 255.;const float UnpackDownscale = 255. / 256.;const float ShiftRight8 = 1. / 256.;
const float Inv255 = 1. / 255.;
const vec4 PackFactors = vec4( 1.0, 256.0, 256.0 * 256.0, 256.0 * 256.0 * 256.0 );
const vec2 UnpackFactors2 = vec2( UnpackDownscale, 1.0 / PackFactors.g );
const vec3 UnpackFactors3 = vec3( UnpackDownscale / PackFactors.rg, 1.0 / PackFactors.b );
const vec4 UnpackFactors4 = vec4( UnpackDownscale / PackFactors.rgb, 1.0 / PackFactors.a );
vec4 packDepthToRGBA( const in float v ) {
	if( v <= 0.0 )
		return vec4( 0., 0., 0., 0. );
	if( v >= 1.0 )
		return vec4( 1., 1., 1., 1. );
	float vuf;
	float af = modf( v * PackFactors.a, vuf );
	float bf = modf( vuf * ShiftRight8, vuf );
	float gf = modf( vuf * ShiftRight8, vuf );
	return vec4( vuf * Inv255, gf * PackUpscale, bf * PackUpscale, af );
}
vec3 packDepthToRGB( const in float v ) {
	if( v <= 0.0 )
		return vec3( 0., 0., 0. );
	if( v >= 1.0 )
		return vec3( 1., 1., 1. );
	float vuf;
	float bf = modf( v * PackFactors.b, vuf );
	float gf = modf( vuf * ShiftRight8, vuf );
	return vec3( vuf * Inv255, gf * PackUpscale, bf );
}
vec2 packDepthToRG( const in float v ) {
	if( v <= 0.0 )
		return vec2( 0., 0. );
	if( v >= 1.0 )
		return vec2( 1., 1. );
	float vuf;
	float gf = modf( v * 256., vuf );
	return vec2( vuf * Inv255, gf );
}
float unpackRGBAToDepth( const in vec4 v ) {
	return dot( v, UnpackFactors4 );
}
float unpackRGBToDepth( const in vec3 v ) {
	return dot( v, UnpackFactors3 );
}
float unpackRGToDepth( const in vec2 v ) {
	return v.r * UnpackFactors2.r + v.g * UnpackFactors2.g;
}
vec4 pack2HalfToRGBA( const in vec2 v ) {
	vec4 r = vec4( v.x, fract( v.x * 255.0 ), v.y, fract( v.y * 255.0 ) );
	return vec4( r.x - r.y / 255.0, r.y, r.z - r.w / 255.0, r.w );
}
vec2 unpackRGBATo2Half( const in vec4 v ) {
	return vec2( v.x + ( v.y / 255.0 ), v.z + ( v.w / 255.0 ) );
}
float viewZToOrthographicDepth( const in float viewZ, const in float near, const in float far ) {
	return ( viewZ + near ) / ( near - far );
}
float orthographicDepthToViewZ( const in float depth, const in float near, const in float far ) {
	#ifdef USE_REVERSED_DEPTH_BUFFER
	
		return depth * ( far - near ) - far;
	#else
		return depth * ( near - far ) - near;
	#endif
}
float viewZToPerspectiveDepth( const in float viewZ, const in float near, const in float far ) {
	return ( ( near + viewZ ) * far ) / ( ( far - near ) * viewZ );
}
float perspectiveDepthToViewZ( const in float depth, const in float near, const in float far ) {
	
	#ifdef USE_REVERSED_DEPTH_BUFFER
		return ( near * far ) / ( ( near - far ) * depth - near );
	#else
		return ( near * far ) / ( ( far - near ) * depth - far );
	#endif
}`,iw=`#ifdef PREMULTIPLIED_ALPHA
	gl_FragColor.rgb *= gl_FragColor.a;
#endif`,rw=`vec4 mvPosition = vec4( transformed, 1.0 );
#ifdef USE_BATCHING
	mvPosition = batchingMatrix * mvPosition;
#endif
#ifdef USE_INSTANCING
	mvPosition = instanceMatrix * mvPosition;
#endif
mvPosition = modelViewMatrix * mvPosition;
gl_Position = projectionMatrix * mvPosition;`,sw=`#ifdef DITHERING
	gl_FragColor.rgb = dithering( gl_FragColor.rgb );
#endif`,aw=`#ifdef DITHERING
	vec3 dithering( vec3 color ) {
		float grid_position = rand( gl_FragCoord.xy );
		vec3 dither_shift_RGB = vec3( 0.25 / 255.0, -0.25 / 255.0, 0.25 / 255.0 );
		dither_shift_RGB = mix( 2.0 * dither_shift_RGB, -2.0 * dither_shift_RGB, grid_position );
		return color + dither_shift_RGB;
	}
#endif`,ow=`float roughnessFactor = roughness;
#ifdef USE_ROUGHNESSMAP
	vec4 texelRoughness = texture2D( roughnessMap, vRoughnessMapUv );
	roughnessFactor *= texelRoughness.g;
#endif`,lw=`#ifdef USE_ROUGHNESSMAP
	uniform sampler2D roughnessMap;
#endif`,cw=`#if NUM_SPOT_LIGHT_COORDS > 0
	varying vec4 vSpotLightCoord[ NUM_SPOT_LIGHT_COORDS ];
#endif
#if NUM_SPOT_LIGHT_MAPS > 0
	uniform sampler2D spotLightMap[ NUM_SPOT_LIGHT_MAPS ];
#endif
#ifdef USE_SHADOWMAP
	#if NUM_SUN_LIGHT_SHADOWS > 0
		#define SUN_LIGHT_CASCADES 2
		#if defined( SHADOWMAP_TYPE_PCF )
			uniform sampler2DShadow sunShadowMap[ NUM_SUN_LIGHT_SHADOWS ];
		#else
			uniform sampler2D sunShadowMap[ NUM_SUN_LIGHT_SHADOWS ];
		#endif
		uniform mat4 sunShadowMatrix[ NUM_SUN_LIGHT_SHADOWS * SUN_LIGHT_CASCADES ];
		uniform vec4 sunShadowCascade[ NUM_SUN_LIGHT_SHADOWS * SUN_LIGHT_CASCADES ];
		varying vec4 vSunShadowWorldPosition;
		varying vec3 vSunShadowWorldNormal;
		struct SunLightShadow {
			float shadowIntensity;
			float shadowBias;
			float shadowNormalBias;
			float shadowRadius;
			vec2 shadowMapSize;
		};
		uniform SunLightShadow sunLightShadows[ NUM_SUN_LIGHT_SHADOWS ];
	#endif
	#if NUM_DIR_LIGHT_SHADOWS > 0
		#if defined( SHADOWMAP_TYPE_PCF )
			uniform sampler2DShadow directionalShadowMap[ NUM_DIR_LIGHT_SHADOWS ];
		#else
			uniform sampler2D directionalShadowMap[ NUM_DIR_LIGHT_SHADOWS ];
		#endif
		varying vec4 vDirectionalShadowCoord[ NUM_DIR_LIGHT_SHADOWS ];
		struct DirectionalLightShadow {
			float shadowIntensity;
			float shadowBias;
			float shadowNormalBias;
			float shadowRadius;
			vec2 shadowMapSize;
		};
		uniform DirectionalLightShadow directionalLightShadows[ NUM_DIR_LIGHT_SHADOWS ];
	#endif
	#if NUM_SPOT_LIGHT_SHADOWS > 0
		#if defined( SHADOWMAP_TYPE_PCF )
			uniform sampler2DShadow spotShadowMap[ NUM_SPOT_LIGHT_SHADOWS ];
		#else
			uniform sampler2D spotShadowMap[ NUM_SPOT_LIGHT_SHADOWS ];
		#endif
		struct SpotLightShadow {
			float shadowIntensity;
			float shadowBias;
			float shadowNormalBias;
			float shadowRadius;
			vec2 shadowMapSize;
		};
		uniform SpotLightShadow spotLightShadows[ NUM_SPOT_LIGHT_SHADOWS ];
	#endif
	#if NUM_POINT_LIGHT_SHADOWS > 0
		#if defined( SHADOWMAP_TYPE_PCF )
			uniform samplerCubeShadow pointShadowMap[ NUM_POINT_LIGHT_SHADOWS ];
		#elif defined( SHADOWMAP_TYPE_BASIC )
			uniform samplerCube pointShadowMap[ NUM_POINT_LIGHT_SHADOWS ];
		#endif
		varying vec4 vPointShadowCoord[ NUM_POINT_LIGHT_SHADOWS ];
		struct PointLightShadow {
			float shadowIntensity;
			float shadowBias;
			float shadowNormalBias;
			float shadowRadius;
			vec2 shadowMapSize;
			float shadowCameraNear;
			float shadowCameraFar;
		};
		uniform PointLightShadow pointLightShadows[ NUM_POINT_LIGHT_SHADOWS ];
	#endif
	#if defined( SHADOWMAP_TYPE_PCF )
		float interleavedGradientNoise( vec2 position ) {
			return fract( 52.9829189 * fract( dot( position, vec2( 0.06711056, 0.00583715 ) ) ) );
		}
		vec2 vogelDiskSample( int sampleIndex, int samplesCount, float phi ) {
			const float goldenAngle = 2.399963229728653;
			float r = sqrt( ( float( sampleIndex ) + 0.5 ) / float( samplesCount ) );
			float theta = float( sampleIndex ) * goldenAngle + phi;
			return vec2( cos( theta ), sin( theta ) ) * r;
		}
	#endif
	#if defined( SHADOWMAP_TYPE_PCF )
		float getShadow( sampler2DShadow shadowMap, vec2 shadowMapSize, float shadowIntensity, float shadowBias, float shadowRadius, vec4 shadowCoord ) {
			float shadow = 1.0;
			shadowCoord.xyz /= shadowCoord.w;
			#ifdef USE_REVERSED_DEPTH_BUFFER
				shadowCoord.z -= shadowBias;
			#else
				shadowCoord.z += shadowBias;
			#endif
			bool inFrustum = shadowCoord.x >= 0.0 && shadowCoord.x <= 1.0 && shadowCoord.y >= 0.0 && shadowCoord.y <= 1.0;
			bool frustumTest = inFrustum && shadowCoord.z <= 1.0;
			if ( frustumTest ) {
				vec2 texelSize = vec2( 1.0 ) / shadowMapSize;
				vec2 radius = shadowRadius * texelSize;
				float phi = interleavedGradientNoise( gl_FragCoord.xy ) * PI2;
				shadow = (
					texture( shadowMap, vec3( shadowCoord.xy + vogelDiskSample( 0, 5, phi ) * radius, shadowCoord.z ) ) +
					texture( shadowMap, vec3( shadowCoord.xy + vogelDiskSample( 1, 5, phi ) * radius, shadowCoord.z ) ) +
					texture( shadowMap, vec3( shadowCoord.xy + vogelDiskSample( 2, 5, phi ) * radius, shadowCoord.z ) ) +
					texture( shadowMap, vec3( shadowCoord.xy + vogelDiskSample( 3, 5, phi ) * radius, shadowCoord.z ) ) +
					texture( shadowMap, vec3( shadowCoord.xy + vogelDiskSample( 4, 5, phi ) * radius, shadowCoord.z ) )
				) * 0.2;
			}
			return mix( 1.0, shadow, shadowIntensity );
		}
	#elif defined( SHADOWMAP_TYPE_VSM )
		float getShadow( sampler2D shadowMap, vec2 shadowMapSize, float shadowIntensity, float shadowBias, float shadowRadius, vec4 shadowCoord ) {
			float shadow = 1.0;
			shadowCoord.xyz /= shadowCoord.w;
			#ifdef USE_REVERSED_DEPTH_BUFFER
				shadowCoord.z -= shadowBias;
			#else
				shadowCoord.z += shadowBias;
			#endif
			bool inFrustum = shadowCoord.x >= 0.0 && shadowCoord.x <= 1.0 && shadowCoord.y >= 0.0 && shadowCoord.y <= 1.0;
			bool frustumTest = inFrustum && shadowCoord.z <= 1.0;
			if ( frustumTest ) {
				vec2 distribution = textureLod( shadowMap, shadowCoord.xy, 0.0 ).rg;
				float mean = distribution.x;
				float variance = distribution.y * distribution.y;
				#ifdef USE_REVERSED_DEPTH_BUFFER
					float hard_shadow = step( mean, shadowCoord.z );
				#else
					float hard_shadow = step( shadowCoord.z, mean );
				#endif
				
				if ( hard_shadow == 1.0 ) {
					shadow = 1.0;
				} else {
					variance = max( variance, 0.0000001 );
					float d = shadowCoord.z - mean;
					float p_max = variance / ( variance + d * d );
					p_max = clamp( ( p_max - 0.3 ) / 0.65, 0.0, 1.0 );
					shadow = max( hard_shadow, p_max );
				}
			}
			return mix( 1.0, shadow, shadowIntensity );
		}
	#else
		float getShadow( sampler2D shadowMap, vec2 shadowMapSize, float shadowIntensity, float shadowBias, float shadowRadius, vec4 shadowCoord ) {
			float shadow = 1.0;
			shadowCoord.xyz /= shadowCoord.w;
			#ifdef USE_REVERSED_DEPTH_BUFFER
				shadowCoord.z -= shadowBias;
			#else
				shadowCoord.z += shadowBias;
			#endif
			bool inFrustum = shadowCoord.x >= 0.0 && shadowCoord.x <= 1.0 && shadowCoord.y >= 0.0 && shadowCoord.y <= 1.0;
			bool frustumTest = inFrustum && shadowCoord.z <= 1.0;
			if ( frustumTest ) {
				float depth = textureLod( shadowMap, shadowCoord.xy, 0.0 ).r;
				#ifdef USE_REVERSED_DEPTH_BUFFER
					shadow = step( depth, shadowCoord.z );
				#else
					shadow = step( shadowCoord.z, depth );
				#endif
			}
			return mix( 1.0, shadow, shadowIntensity );
		}
	#endif
	#if NUM_SUN_LIGHT_SHADOWS > 0
		float getSunShadow(
			#if defined( SHADOWMAP_TYPE_PCF )
				sampler2DShadow shadowMap,
			#else
				sampler2D shadowMap,
			#endif
			SunLightShadow sunLightShadow,
			int shadowIndex
		) {
			vec4 shadowWorldPosition = vec4( vSunShadowWorldPosition.xyz + vSunShadowWorldNormal * sunLightShadow.shadowNormalBias, 1.0 );
			float viewDepth = vSunShadowWorldPosition.w;
			int cascadeOffset = shadowIndex * SUN_LIGHT_CASCADES;
			float shadow = 1.0;
			for ( int i = SUN_LIGHT_CASCADES - 1; i >= 0; i -- ) {
				vec4 cascade = sunShadowCascade[ cascadeOffset + i ];
				if ( viewDepth >= cascade.x && viewDepth < cascade.y ) {
					float cascadeShadow = getShadow(
						shadowMap,
						sunLightShadow.shadowMapSize,
						sunLightShadow.shadowIntensity,
						sunLightShadow.shadowBias,
						sunLightShadow.shadowRadius,
						sunShadowMatrix[ cascadeOffset + i ] * shadowWorldPosition
					);
					shadow = mix( cascadeShadow, shadow, smoothstep( cascade.z, cascade.y, viewDepth ) );
				}
			}
			return shadow;
		}
	#endif
	#if NUM_POINT_LIGHT_SHADOWS > 0
	#if defined( SHADOWMAP_TYPE_PCF )
	float getPointShadow( samplerCubeShadow shadowMap, vec2 shadowMapSize, float shadowIntensity, float shadowBias, float shadowRadius, vec4 shadowCoord, float shadowCameraNear, float shadowCameraFar ) {
		float shadow = 1.0;
		vec3 lightToPosition = shadowCoord.xyz;
		vec3 bd3D = normalize( lightToPosition );
		vec3 absVec = abs( lightToPosition );
		float viewSpaceZ = max( max( absVec.x, absVec.y ), absVec.z );
		if ( viewSpaceZ - shadowCameraFar <= 0.0 && viewSpaceZ - shadowCameraNear >= 0.0 ) {
			float lightDistance = length( lightToPosition );
			float depthRange = shadowCameraFar - shadowCameraNear;
			#ifdef USE_REVERSED_DEPTH_BUFFER
				float depthA = - shadowCameraNear / depthRange - shadowBias;
				float depthB = shadowCameraNear * shadowCameraFar / ( depthRange * lightDistance );
			#else
				float depthA = shadowCameraFar / depthRange + shadowBias;
				float depthB = - shadowCameraNear * shadowCameraFar / ( depthRange * lightDistance );
			#endif
			float texelSize = shadowRadius / shadowMapSize.x;
			vec3 absDir = abs( bd3D );
			vec3 tangent = absDir.x > absDir.z ? vec3( 0.0, 1.0, 0.0 ) : vec3( 1.0, 0.0, 0.0 );
			tangent = normalize( cross( bd3D, tangent ) );
			vec3 bitangent = cross( bd3D, tangent );
			float phi = interleavedGradientNoise( gl_FragCoord.xy ) * PI2;
			shadow = 0.0;
			for ( int i = 0; i < 5; i ++ ) {
				vec2 offset = vogelDiskSample( i, 5, phi );
				vec3 direction = bd3D + ( tangent * offset.x + bitangent * offset.y ) * texelSize;
				vec3 absDirection = abs( direction );
				float dp = depthA + depthB / max( max( absDirection.x, absDirection.y ), absDirection.z );
				shadow += texture( shadowMap, vec4( direction, dp ) );
			}
			shadow *= 0.2;
		}
		return mix( 1.0, shadow, shadowIntensity );
	}
	#elif defined( SHADOWMAP_TYPE_BASIC )
	float getPointShadow( samplerCube shadowMap, vec2 shadowMapSize, float shadowIntensity, float shadowBias, float shadowRadius, vec4 shadowCoord, float shadowCameraNear, float shadowCameraFar ) {
		float shadow = 1.0;
		vec3 lightToPosition = shadowCoord.xyz;
		vec3 absVec = abs( lightToPosition );
		float viewSpaceZ = max( max( absVec.x, absVec.y ), absVec.z );
		if ( viewSpaceZ - shadowCameraFar <= 0.0 && viewSpaceZ - shadowCameraNear >= 0.0 ) {
			float dp = ( shadowCameraFar * ( viewSpaceZ - shadowCameraNear ) ) / ( viewSpaceZ * ( shadowCameraFar - shadowCameraNear ) );
			dp += shadowBias;
			vec3 bd3D = normalize( lightToPosition );
			float depth = textureLod( shadowMap, bd3D, 0.0 ).r;
			#ifdef USE_REVERSED_DEPTH_BUFFER
				depth = 1.0 - depth;
			#endif
			shadow = step( dp, depth );
		}
		return mix( 1.0, shadow, shadowIntensity );
	}
	#endif
	#endif
#endif`,uw=`#if NUM_SPOT_LIGHT_COORDS > 0
	uniform mat4 spotLightMatrix[ NUM_SPOT_LIGHT_COORDS ];
	varying vec4 vSpotLightCoord[ NUM_SPOT_LIGHT_COORDS ];
#endif
#ifdef USE_SHADOWMAP
	#if NUM_SUN_LIGHT_SHADOWS > 0
		varying vec4 vSunShadowWorldPosition;
		varying vec3 vSunShadowWorldNormal;
	#endif
	#if NUM_DIR_LIGHT_SHADOWS > 0
		uniform mat4 directionalShadowMatrix[ NUM_DIR_LIGHT_SHADOWS ];
		varying vec4 vDirectionalShadowCoord[ NUM_DIR_LIGHT_SHADOWS ];
		struct DirectionalLightShadow {
			float shadowIntensity;
			float shadowBias;
			float shadowNormalBias;
			float shadowRadius;
			vec2 shadowMapSize;
		};
		uniform DirectionalLightShadow directionalLightShadows[ NUM_DIR_LIGHT_SHADOWS ];
	#endif
	#if NUM_SPOT_LIGHT_SHADOWS > 0
		struct SpotLightShadow {
			float shadowIntensity;
			float shadowBias;
			float shadowNormalBias;
			float shadowRadius;
			vec2 shadowMapSize;
		};
		uniform SpotLightShadow spotLightShadows[ NUM_SPOT_LIGHT_SHADOWS ];
	#endif
	#if NUM_POINT_LIGHT_SHADOWS > 0
		uniform mat4 pointShadowMatrix[ NUM_POINT_LIGHT_SHADOWS ];
		varying vec4 vPointShadowCoord[ NUM_POINT_LIGHT_SHADOWS ];
		struct PointLightShadow {
			float shadowIntensity;
			float shadowBias;
			float shadowNormalBias;
			float shadowRadius;
			vec2 shadowMapSize;
			float shadowCameraNear;
			float shadowCameraFar;
		};
		uniform PointLightShadow pointLightShadows[ NUM_POINT_LIGHT_SHADOWS ];
	#endif
#endif`,dw=`#if ( defined( USE_SHADOWMAP ) && ( NUM_DIR_LIGHT_SHADOWS > 0 || NUM_SUN_LIGHT_SHADOWS > 0 || NUM_POINT_LIGHT_SHADOWS > 0 ) ) || ( NUM_SPOT_LIGHT_COORDS > 0 )
	#ifdef HAS_NORMAL
		vec3 shadowWorldNormal = transformNormalByInverseViewMatrix( transformedNormal, viewMatrix );
	#else
		vec3 shadowWorldNormal = vec3( 0.0 );
	#endif
	vec4 shadowWorldPosition;
#endif
#if defined( USE_SHADOWMAP )
	#if NUM_SUN_LIGHT_SHADOWS > 0
		vSunShadowWorldPosition = vec4( worldPosition.xyz, - mvPosition.z );
		vSunShadowWorldNormal = shadowWorldNormal;
	#endif
	#if NUM_DIR_LIGHT_SHADOWS > 0
		#pragma unroll_loop_start
		for ( int i = 0; i < NUM_DIR_LIGHT_SHADOWS; i ++ ) {
			shadowWorldPosition = worldPosition + vec4( shadowWorldNormal * directionalLightShadows[ i ].shadowNormalBias, 0 );
			vDirectionalShadowCoord[ i ] = directionalShadowMatrix[ i ] * shadowWorldPosition;
		}
		#pragma unroll_loop_end
	#endif
	#if NUM_POINT_LIGHT_SHADOWS > 0
		#pragma unroll_loop_start
		for ( int i = 0; i < NUM_POINT_LIGHT_SHADOWS; i ++ ) {
			shadowWorldPosition = worldPosition + vec4( shadowWorldNormal * pointLightShadows[ i ].shadowNormalBias, 0 );
			vPointShadowCoord[ i ] = pointShadowMatrix[ i ] * shadowWorldPosition;
		}
		#pragma unroll_loop_end
	#endif
#endif
#if NUM_SPOT_LIGHT_COORDS > 0
	#pragma unroll_loop_start
	for ( int i = 0; i < NUM_SPOT_LIGHT_COORDS; i ++ ) {
		shadowWorldPosition = worldPosition;
		#if ( defined( USE_SHADOWMAP ) && UNROLLED_LOOP_INDEX < NUM_SPOT_LIGHT_SHADOWS )
			shadowWorldPosition.xyz += shadowWorldNormal * spotLightShadows[ i ].shadowNormalBias;
		#endif
		vSpotLightCoord[ i ] = spotLightMatrix[ i ] * shadowWorldPosition;
	}
	#pragma unroll_loop_end
#endif`,fw=`float getShadowMask() {
	float shadow = 1.0;
	#ifdef USE_SHADOWMAP
	#if NUM_SUN_LIGHT_SHADOWS > 0
	SunLightShadow sunLight;
	#pragma unroll_loop_start
	for ( int i = 0; i < NUM_SUN_LIGHT_SHADOWS; i ++ ) {
		sunLight = sunLightShadows[ i ];
		shadow *= receiveShadow ? getSunShadow( sunShadowMap[ i ], sunLight, UNROLLED_LOOP_INDEX ) : 1.0;
	}
	#pragma unroll_loop_end
	#endif
	#if NUM_DIR_LIGHT_SHADOWS > 0
	DirectionalLightShadow directionalLight;
	#pragma unroll_loop_start
	for ( int i = 0; i < NUM_DIR_LIGHT_SHADOWS; i ++ ) {
		directionalLight = directionalLightShadows[ i ];
		shadow *= receiveShadow ? getShadow( directionalShadowMap[ i ], directionalLight.shadowMapSize, directionalLight.shadowIntensity, directionalLight.shadowBias, directionalLight.shadowRadius, vDirectionalShadowCoord[ i ] ) : 1.0;
	}
	#pragma unroll_loop_end
	#endif
	#if NUM_SPOT_LIGHT_SHADOWS > 0
	SpotLightShadow spotLight;
	#pragma unroll_loop_start
	for ( int i = 0; i < NUM_SPOT_LIGHT_SHADOWS; i ++ ) {
		spotLight = spotLightShadows[ i ];
		shadow *= receiveShadow ? getShadow( spotShadowMap[ i ], spotLight.shadowMapSize, spotLight.shadowIntensity, spotLight.shadowBias, spotLight.shadowRadius, vSpotLightCoord[ i ] ) : 1.0;
	}
	#pragma unroll_loop_end
	#endif
	#if NUM_POINT_LIGHT_SHADOWS > 0 && ( defined( SHADOWMAP_TYPE_PCF ) || defined( SHADOWMAP_TYPE_BASIC ) )
	PointLightShadow pointLight;
	#pragma unroll_loop_start
	for ( int i = 0; i < NUM_POINT_LIGHT_SHADOWS; i ++ ) {
		pointLight = pointLightShadows[ i ];
		shadow *= receiveShadow ? getPointShadow( pointShadowMap[ i ], pointLight.shadowMapSize, pointLight.shadowIntensity, pointLight.shadowBias, pointLight.shadowRadius, vPointShadowCoord[ i ], pointLight.shadowCameraNear, pointLight.shadowCameraFar ) : 1.0;
	}
	#pragma unroll_loop_end
	#endif
	#endif
	return shadow;
}`,hw=`#ifdef USE_SKINNING
	mat4 boneMatX = getBoneMatrix( skinIndex.x );
	mat4 boneMatY = getBoneMatrix( skinIndex.y );
	mat4 boneMatZ = getBoneMatrix( skinIndex.z );
	mat4 boneMatW = getBoneMatrix( skinIndex.w );
#endif`,pw=`#ifdef USE_SKINNING
	uniform mat4 bindMatrix;
	uniform mat4 bindMatrixInverse;
	uniform highp sampler2D boneTexture;
	mat4 getBoneMatrix( const in float i ) {
		int size = textureSize( boneTexture, 0 ).x;
		int j = int( i ) * 4;
		int x = j % size;
		int y = j / size;
		vec4 v1 = texelFetch( boneTexture, ivec2( x, y ), 0 );
		vec4 v2 = texelFetch( boneTexture, ivec2( x + 1, y ), 0 );
		vec4 v3 = texelFetch( boneTexture, ivec2( x + 2, y ), 0 );
		vec4 v4 = texelFetch( boneTexture, ivec2( x + 3, y ), 0 );
		return mat4( v1, v2, v3, v4 );
	}
#endif`,mw=`#ifdef USE_SKINNING
	vec4 skinVertex = bindMatrix * vec4( transformed, 1.0 );
	vec4 skinned = vec4( 0.0 );
	skinned += boneMatX * skinVertex * skinWeight.x;
	skinned += boneMatY * skinVertex * skinWeight.y;
	skinned += boneMatZ * skinVertex * skinWeight.z;
	skinned += boneMatW * skinVertex * skinWeight.w;
	transformed = ( bindMatrixInverse * skinned ).xyz;
#endif`,gw=`#ifdef USE_SKINNING
	mat4 skinMatrix = mat4( 0.0 );
	skinMatrix += skinWeight.x * boneMatX;
	skinMatrix += skinWeight.y * boneMatY;
	skinMatrix += skinWeight.z * boneMatZ;
	skinMatrix += skinWeight.w * boneMatW;
	skinMatrix = bindMatrixInverse * skinMatrix * bindMatrix;
	objectNormal = vec4( skinMatrix * vec4( objectNormal, 0.0 ) ).xyz;
	#ifdef USE_TANGENT
		objectTangent = vec4( skinMatrix * vec4( objectTangent, 0.0 ) ).xyz;
	#endif
#endif`,vw=`float specularStrength;
#ifdef USE_SPECULARMAP
	vec4 texelSpecular = texture2D( specularMap, vSpecularMapUv );
	specularStrength = texelSpecular.r;
#else
	specularStrength = 1.0;
#endif`,_w=`#ifdef USE_SPECULARMAP
	uniform sampler2D specularMap;
#endif`,xw=`#if defined( TONE_MAPPING )
	gl_FragColor.rgb = toneMapping( gl_FragColor.rgb );
#endif`,Sw=`#ifndef saturate
#define saturate( a ) clamp( a, 0.0, 1.0 )
#endif
uniform float toneMappingExposure;
vec3 LinearToneMapping( vec3 color ) {
	return saturate( toneMappingExposure * color );
}
vec3 ReinhardToneMapping( vec3 color ) {
	color *= toneMappingExposure;
	return saturate( color / ( vec3( 1.0 ) + color ) );
}
vec3 CineonToneMapping( vec3 color ) {
	color *= toneMappingExposure;
	color = max( vec3( 0.0 ), color - 0.004 );
	return pow( ( color * ( 6.2 * color + 0.5 ) ) / ( color * ( 6.2 * color + 1.7 ) + 0.06 ), vec3( 2.2 ) );
}
vec3 RRTAndODTFit( vec3 v ) {
	vec3 a = v * ( v + 0.0245786 ) - 0.000090537;
	vec3 b = v * ( 0.983729 * v + 0.4329510 ) + 0.238081;
	return a / b;
}
vec3 ACESFilmicToneMapping( vec3 color ) {
	const mat3 ACESInputMat = mat3(
		vec3( 0.59719, 0.07600, 0.02840 ),		vec3( 0.35458, 0.90834, 0.13383 ),
		vec3( 0.04823, 0.01566, 0.83777 )
	);
	const mat3 ACESOutputMat = mat3(
		vec3(  1.60475, -0.10208, -0.00327 ),		vec3( -0.53108,  1.10813, -0.07276 ),
		vec3( -0.07367, -0.00605,  1.07602 )
	);
	color *= toneMappingExposure / 0.6;
	color = ACESInputMat * color;
	color = RRTAndODTFit( color );
	color = ACESOutputMat * color;
	return saturate( color );
}
const mat3 LINEAR_REC2020_TO_LINEAR_SRGB = mat3(
	vec3( 1.6605, - 0.1246, - 0.0182 ),
	vec3( - 0.5876, 1.1329, - 0.1006 ),
	vec3( - 0.0728, - 0.0083, 1.1187 )
);
const mat3 LINEAR_SRGB_TO_LINEAR_REC2020 = mat3(
	vec3( 0.6274, 0.0691, 0.0164 ),
	vec3( 0.3293, 0.9195, 0.0880 ),
	vec3( 0.0433, 0.0113, 0.8956 )
);
vec3 agxDefaultContrastApprox( vec3 x ) {
	vec3 x2 = x * x;
	vec3 x4 = x2 * x2;
	return + 15.5 * x4 * x2
		- 40.14 * x4 * x
		+ 31.96 * x4
		- 6.868 * x2 * x
		+ 0.4298 * x2
		+ 0.1191 * x
		- 0.00232;
}
vec3 AgXToneMapping( vec3 color ) {
	const mat3 AgXInsetMatrix = mat3(
		vec3( 0.856627153315983, 0.137318972929847, 0.11189821299995 ),
		vec3( 0.0951212405381588, 0.761241990602591, 0.0767994186031903 ),
		vec3( 0.0482516061458583, 0.101439036467562, 0.811302368396859 )
	);
	const mat3 AgXOutsetMatrix = mat3(
		vec3( 1.1271005818144368, - 0.1413297634984383, - 0.14132976349843826 ),
		vec3( - 0.11060664309660323, 1.157823702216272, - 0.11060664309660294 ),
		vec3( - 0.016493938717834573, - 0.016493938717834257, 1.2519364065950405 )
	);
	const float AgxMinEv = - 12.47393;	const float AgxMaxEv = 4.026069;
	color *= toneMappingExposure;
	color = LINEAR_SRGB_TO_LINEAR_REC2020 * color;
	color = AgXInsetMatrix * color;
	color = max( color, 1e-10 );	color = log2( color );
	color = ( color - AgxMinEv ) / ( AgxMaxEv - AgxMinEv );
	color = clamp( color, 0.0, 1.0 );
	color = agxDefaultContrastApprox( color );
	color = AgXOutsetMatrix * color;
	color = pow( max( vec3( 0.0 ), color ), vec3( 2.2 ) );
	color = LINEAR_REC2020_TO_LINEAR_SRGB * color;
	color = clamp( color, 0.0, 1.0 );
	return color;
}
vec3 NeutralToneMapping( vec3 color ) {
	const float StartCompression = 0.8 - 0.04;
	const float Desaturation = 0.15;
	color *= toneMappingExposure;
	float x = min( color.r, min( color.g, color.b ) );
	float offset = x < 0.08 ? x - 6.25 * x * x : 0.04;
	color -= offset;
	float peak = max( color.r, max( color.g, color.b ) );
	if ( peak < StartCompression ) return color;
	float d = 1. - StartCompression;
	float newPeak = 1. - d * d / ( peak + d - StartCompression );
	color *= newPeak / peak;
	float g = 1. - 1. / ( Desaturation * ( peak - newPeak ) + 1. );
	return mix( color, vec3( newPeak ), g );
}
vec3 CustomToneMapping( vec3 color ) { return color; }`,yw=`#ifdef USE_TRANSMISSION
	material.transmission = transmission;
	material.transmissionAlpha = 1.0;
	material.thickness = thickness;
	material.attenuationDistance = attenuationDistance;
	material.attenuationColor = attenuationColor;
	#ifdef USE_TRANSMISSIONMAP
		material.transmission *= texture2D( transmissionMap, vTransmissionMapUv ).r;
	#endif
	#ifdef USE_THICKNESSMAP
		material.thickness *= texture2D( thicknessMap, vThicknessMapUv ).g;
	#endif
	vec3 pos = vWorldPosition;
	vec3 v = normalize( cameraPosition - pos );
	vec3 n = transformNormalByInverseViewMatrix( normal, viewMatrix );
	vec4 transmitted = getIBLVolumeRefraction(
		n, v, material.roughness, material.diffuseContribution, material.specularColorBlended, material.specularF90,
		pos, modelMatrix, viewMatrix, projectionMatrix, material.dispersion, material.ior, material.thickness,
		material.attenuationColor, material.attenuationDistance );
	material.transmissionAlpha = mix( material.transmissionAlpha, transmitted.a, material.transmission );
	totalDiffuse = mix( totalDiffuse, transmitted.rgb, material.transmission );
#endif`,Mw=`#ifdef USE_TRANSMISSION
	uniform float transmission;
	uniform float thickness;
	uniform float attenuationDistance;
	uniform vec3 attenuationColor;
	#ifdef USE_TRANSMISSIONMAP
		uniform sampler2D transmissionMap;
	#endif
	#ifdef USE_THICKNESSMAP
		uniform sampler2D thicknessMap;
	#endif
	uniform vec2 transmissionSamplerSize;
	uniform sampler2D transmissionSamplerMap;
	uniform mat4 modelMatrix;
	uniform mat4 projectionMatrix;
	varying vec3 vWorldPosition;
	float w0( float a ) {
		return ( 1.0 / 6.0 ) * ( a * ( a * ( - a + 3.0 ) - 3.0 ) + 1.0 );
	}
	float w1( float a ) {
		return ( 1.0 / 6.0 ) * ( a *  a * ( 3.0 * a - 6.0 ) + 4.0 );
	}
	float w2( float a ){
		return ( 1.0 / 6.0 ) * ( a * ( a * ( - 3.0 * a + 3.0 ) + 3.0 ) + 1.0 );
	}
	float w3( float a ) {
		return ( 1.0 / 6.0 ) * ( a * a * a );
	}
	float g0( float a ) {
		return w0( a ) + w1( a );
	}
	float g1( float a ) {
		return w2( a ) + w3( a );
	}
	float h0( float a ) {
		return - 1.0 + w1( a ) / ( w0( a ) + w1( a ) );
	}
	float h1( float a ) {
		return 1.0 + w3( a ) / ( w2( a ) + w3( a ) );
	}
	vec4 bicubic( sampler2D tex, vec2 uv, vec4 texelSize, float lod ) {
		uv = uv * texelSize.zw + 0.5;
		vec2 iuv = floor( uv );
		vec2 fuv = fract( uv );
		float g0x = g0( fuv.x );
		float g1x = g1( fuv.x );
		float h0x = h0( fuv.x );
		float h1x = h1( fuv.x );
		float h0y = h0( fuv.y );
		float h1y = h1( fuv.y );
		vec2 p0 = ( vec2( iuv.x + h0x, iuv.y + h0y ) - 0.5 ) * texelSize.xy;
		vec2 p1 = ( vec2( iuv.x + h1x, iuv.y + h0y ) - 0.5 ) * texelSize.xy;
		vec2 p2 = ( vec2( iuv.x + h0x, iuv.y + h1y ) - 0.5 ) * texelSize.xy;
		vec2 p3 = ( vec2( iuv.x + h1x, iuv.y + h1y ) - 0.5 ) * texelSize.xy;
		return g0( fuv.y ) * ( g0x * textureLod( tex, p0, lod ) + g1x * textureLod( tex, p1, lod ) ) +
			g1( fuv.y ) * ( g0x * textureLod( tex, p2, lod ) + g1x * textureLod( tex, p3, lod ) );
	}
	vec4 textureBicubic( sampler2D sampler, vec2 uv, float lod ) {
		vec2 fLodSize = vec2( textureSize( sampler, int( lod ) ) );
		vec2 cLodSize = vec2( textureSize( sampler, int( lod + 1.0 ) ) );
		vec2 fLodSizeInv = 1.0 / fLodSize;
		vec2 cLodSizeInv = 1.0 / cLodSize;
		vec4 fSample = bicubic( sampler, uv, vec4( fLodSizeInv, fLodSize ), floor( lod ) );
		vec4 cSample = bicubic( sampler, uv, vec4( cLodSizeInv, cLodSize ), ceil( lod ) );
		return mix( fSample, cSample, fract( lod ) );
	}
	vec3 getVolumeTransmissionRay( const in vec3 n, const in vec3 v, const in float thickness, const in float ior, const in mat4 modelMatrix ) {
		vec3 refractionVector = refract( - v, normalize( n ), 1.0 / ior );
		vec3 modelScale;
		modelScale.x = length( vec3( modelMatrix[ 0 ].xyz ) );
		modelScale.y = length( vec3( modelMatrix[ 1 ].xyz ) );
		modelScale.z = length( vec3( modelMatrix[ 2 ].xyz ) );
		return normalize( refractionVector ) * thickness * modelScale;
	}
	float applyIorToRoughness( const in float roughness, const in float ior ) {
		return roughness * clamp( ior * 2.0 - 2.0, 0.0, 1.0 );
	}
	vec4 getTransmissionSample( const in vec2 fragCoord, const in float roughness, const in float ior ) {
		float lod = log2( transmissionSamplerSize.x ) * applyIorToRoughness( roughness, ior );
		return textureBicubic( transmissionSamplerMap, fragCoord.xy, lod );
	}
	vec3 volumeAttenuation( const in float transmissionDistance, const in vec3 attenuationColor, const in float attenuationDistance ) {
		if ( isinf( attenuationDistance ) ) {
			return vec3( 1.0 );
		} else {
			vec3 attenuationCoefficient = -log( attenuationColor ) / attenuationDistance;
			vec3 transmittance = exp( - attenuationCoefficient * transmissionDistance );			return transmittance;
		}
	}
	vec4 getIBLVolumeRefraction( const in vec3 n, const in vec3 v, const in float roughness, const in vec3 diffuseColor,
		const in vec3 specularColor, const in float specularF90, const in vec3 position, const in mat4 modelMatrix,
		const in mat4 viewMatrix, const in mat4 projMatrix, const in float dispersion, const in float ior, const in float thickness,
		const in vec3 attenuationColor, const in float attenuationDistance ) {
		vec4 transmittedLight;
		vec3 transmittance;
		#ifdef USE_DISPERSION
			float halfSpread = ( ior - 1.0 ) * 0.025 * dispersion;
			vec3 iors = vec3( ior - halfSpread, ior, ior + halfSpread );
			for ( int i = 0; i < 3; i ++ ) {
				vec3 transmissionRay = getVolumeTransmissionRay( n, v, thickness, iors[ i ], modelMatrix );
				vec3 refractedRayExit = position + transmissionRay;
				vec4 ndcPos = projMatrix * viewMatrix * vec4( refractedRayExit, 1.0 );
				vec2 refractionCoords = ndcPos.xy / ndcPos.w;
				refractionCoords += 1.0;
				refractionCoords /= 2.0;
				vec4 transmissionSample = getTransmissionSample( refractionCoords, roughness, iors[ i ] );
				transmittedLight[ i ] = transmissionSample[ i ];
				transmittedLight.a += transmissionSample.a;
				transmittance[ i ] = diffuseColor[ i ] * volumeAttenuation( length( transmissionRay ), attenuationColor, attenuationDistance )[ i ];
			}
			transmittedLight.a /= 3.0;
		#else
			vec3 transmissionRay = getVolumeTransmissionRay( n, v, thickness, ior, modelMatrix );
			vec3 refractedRayExit = position + transmissionRay;
			vec4 ndcPos = projMatrix * viewMatrix * vec4( refractedRayExit, 1.0 );
			vec2 refractionCoords = ndcPos.xy / ndcPos.w;
			refractionCoords += 1.0;
			refractionCoords /= 2.0;
			transmittedLight = getTransmissionSample( refractionCoords, roughness, ior );
			transmittance = diffuseColor * volumeAttenuation( length( transmissionRay ), attenuationColor, attenuationDistance );
		#endif
		vec3 attenuatedColor = transmittance * transmittedLight.rgb;
		vec3 F = EnvironmentBRDF( n, v, specularColor, specularF90, roughness );
		float transmittanceFactor = ( transmittance.r + transmittance.g + transmittance.b ) / 3.0;
		return vec4( ( 1.0 - F ) * attenuatedColor, 1.0 - ( 1.0 - transmittedLight.a ) * transmittanceFactor );
	}
#endif`,Ew=`#if defined( USE_UV ) || defined( USE_ANISOTROPY )
	varying vec2 vUv;
#endif
#ifdef USE_MAP
	varying vec2 vMapUv;
#endif
#ifdef USE_ALPHAMAP
	varying vec2 vAlphaMapUv;
#endif
#ifdef USE_LIGHTMAP
	varying vec2 vLightMapUv;
#endif
#ifdef USE_AOMAP
	varying vec2 vAoMapUv;
#endif
#ifdef USE_BUMPMAP
	varying vec2 vBumpMapUv;
#endif
#ifdef USE_NORMALMAP
	varying vec2 vNormalMapUv;
#endif
#ifdef USE_EMISSIVEMAP
	varying vec2 vEmissiveMapUv;
#endif
#ifdef USE_METALNESSMAP
	varying vec2 vMetalnessMapUv;
#endif
#ifdef USE_ROUGHNESSMAP
	varying vec2 vRoughnessMapUv;
#endif
#ifdef USE_DIFFUSE_ROUGHNESSMAP
	varying vec2 vDiffuseRoughnessMapUv;
#endif
#ifdef USE_ANISOTROPYMAP
	varying vec2 vAnisotropyMapUv;
#endif
#ifdef USE_CLEARCOATMAP
	varying vec2 vClearcoatMapUv;
#endif
#ifdef USE_CLEARCOAT_NORMALMAP
	varying vec2 vClearcoatNormalMapUv;
#endif
#ifdef USE_CLEARCOAT_ROUGHNESSMAP
	varying vec2 vClearcoatRoughnessMapUv;
#endif
#ifdef USE_IRIDESCENCEMAP
	varying vec2 vIridescenceMapUv;
#endif
#ifdef USE_IRIDESCENCE_THICKNESSMAP
	varying vec2 vIridescenceThicknessMapUv;
#endif
#ifdef USE_SHEEN_COLORMAP
	varying vec2 vSheenColorMapUv;
#endif
#ifdef USE_SHEEN_ROUGHNESSMAP
	varying vec2 vSheenRoughnessMapUv;
#endif
#ifdef USE_SPECULARMAP
	varying vec2 vSpecularMapUv;
#endif
#ifdef USE_SPECULAR_COLORMAP
	varying vec2 vSpecularColorMapUv;
#endif
#ifdef USE_SPECULAR_INTENSITYMAP
	varying vec2 vSpecularIntensityMapUv;
#endif
#ifdef USE_TRANSMISSIONMAP
	uniform mat3 transmissionMapTransform;
	varying vec2 vTransmissionMapUv;
#endif
#ifdef USE_THICKNESSMAP
	uniform mat3 thicknessMapTransform;
	varying vec2 vThicknessMapUv;
#endif`,ww=`#if defined( USE_UV ) || defined( USE_ANISOTROPY )
	varying vec2 vUv;
#endif
#ifdef USE_MAP
	uniform mat3 mapTransform;
	varying vec2 vMapUv;
#endif
#ifdef USE_ALPHAMAP
	uniform mat3 alphaMapTransform;
	varying vec2 vAlphaMapUv;
#endif
#ifdef USE_LIGHTMAP
	uniform mat3 lightMapTransform;
	varying vec2 vLightMapUv;
#endif
#ifdef USE_AOMAP
	uniform mat3 aoMapTransform;
	varying vec2 vAoMapUv;
#endif
#ifdef USE_BUMPMAP
	uniform mat3 bumpMapTransform;
	varying vec2 vBumpMapUv;
#endif
#ifdef USE_NORMALMAP
	uniform mat3 normalMapTransform;
	varying vec2 vNormalMapUv;
#endif
#ifdef USE_DISPLACEMENTMAP
	uniform mat3 displacementMapTransform;
	varying vec2 vDisplacementMapUv;
#endif
#ifdef USE_EMISSIVEMAP
	uniform mat3 emissiveMapTransform;
	varying vec2 vEmissiveMapUv;
#endif
#ifdef USE_METALNESSMAP
	uniform mat3 metalnessMapTransform;
	varying vec2 vMetalnessMapUv;
#endif
#ifdef USE_ROUGHNESSMAP
	uniform mat3 roughnessMapTransform;
	varying vec2 vRoughnessMapUv;
#endif
#ifdef USE_DIFFUSE_ROUGHNESSMAP
	uniform mat3 diffuseRoughnessMapTransform;
	varying vec2 vDiffuseRoughnessMapUv;
#endif
#ifdef USE_ANISOTROPYMAP
	uniform mat3 anisotropyMapTransform;
	varying vec2 vAnisotropyMapUv;
#endif
#ifdef USE_CLEARCOATMAP
	uniform mat3 clearcoatMapTransform;
	varying vec2 vClearcoatMapUv;
#endif
#ifdef USE_CLEARCOAT_NORMALMAP
	uniform mat3 clearcoatNormalMapTransform;
	varying vec2 vClearcoatNormalMapUv;
#endif
#ifdef USE_CLEARCOAT_ROUGHNESSMAP
	uniform mat3 clearcoatRoughnessMapTransform;
	varying vec2 vClearcoatRoughnessMapUv;
#endif
#ifdef USE_SHEEN_COLORMAP
	uniform mat3 sheenColorMapTransform;
	varying vec2 vSheenColorMapUv;
#endif
#ifdef USE_SHEEN_ROUGHNESSMAP
	uniform mat3 sheenRoughnessMapTransform;
	varying vec2 vSheenRoughnessMapUv;
#endif
#ifdef USE_IRIDESCENCEMAP
	uniform mat3 iridescenceMapTransform;
	varying vec2 vIridescenceMapUv;
#endif
#ifdef USE_IRIDESCENCE_THICKNESSMAP
	uniform mat3 iridescenceThicknessMapTransform;
	varying vec2 vIridescenceThicknessMapUv;
#endif
#ifdef USE_SPECULARMAP
	uniform mat3 specularMapTransform;
	varying vec2 vSpecularMapUv;
#endif
#ifdef USE_SPECULAR_COLORMAP
	uniform mat3 specularColorMapTransform;
	varying vec2 vSpecularColorMapUv;
#endif
#ifdef USE_SPECULAR_INTENSITYMAP
	uniform mat3 specularIntensityMapTransform;
	varying vec2 vSpecularIntensityMapUv;
#endif
#ifdef USE_TRANSMISSIONMAP
	uniform mat3 transmissionMapTransform;
	varying vec2 vTransmissionMapUv;
#endif
#ifdef USE_THICKNESSMAP
	uniform mat3 thicknessMapTransform;
	varying vec2 vThicknessMapUv;
#endif`,Tw=`#if defined( USE_UV ) || defined( USE_ANISOTROPY )
	vUv = vec3( uv, 1 ).xy;
#endif
#ifdef USE_MAP
	vMapUv = ( mapTransform * vec3( MAP_UV, 1 ) ).xy;
#endif
#ifdef USE_ALPHAMAP
	vAlphaMapUv = ( alphaMapTransform * vec3( ALPHAMAP_UV, 1 ) ).xy;
#endif
#ifdef USE_LIGHTMAP
	vLightMapUv = ( lightMapTransform * vec3( LIGHTMAP_UV, 1 ) ).xy;
#endif
#ifdef USE_AOMAP
	vAoMapUv = ( aoMapTransform * vec3( AOMAP_UV, 1 ) ).xy;
#endif
#ifdef USE_BUMPMAP
	vBumpMapUv = ( bumpMapTransform * vec3( BUMPMAP_UV, 1 ) ).xy;
#endif
#ifdef USE_NORMALMAP
	vNormalMapUv = ( normalMapTransform * vec3( NORMALMAP_UV, 1 ) ).xy;
#endif
#ifdef USE_DISPLACEMENTMAP
	vDisplacementMapUv = ( displacementMapTransform * vec3( DISPLACEMENTMAP_UV, 1 ) ).xy;
#endif
#ifdef USE_EMISSIVEMAP
	vEmissiveMapUv = ( emissiveMapTransform * vec3( EMISSIVEMAP_UV, 1 ) ).xy;
#endif
#ifdef USE_METALNESSMAP
	vMetalnessMapUv = ( metalnessMapTransform * vec3( METALNESSMAP_UV, 1 ) ).xy;
#endif
#ifdef USE_ROUGHNESSMAP
	vRoughnessMapUv = ( roughnessMapTransform * vec3( ROUGHNESSMAP_UV, 1 ) ).xy;
#endif
#ifdef USE_DIFFUSE_ROUGHNESSMAP
	vDiffuseRoughnessMapUv = ( diffuseRoughnessMapTransform * vec3( DIFFUSE_ROUGHNESSMAP_UV, 1 ) ).xy;
#endif
#ifdef USE_ANISOTROPYMAP
	vAnisotropyMapUv = ( anisotropyMapTransform * vec3( ANISOTROPYMAP_UV, 1 ) ).xy;
#endif
#ifdef USE_CLEARCOATMAP
	vClearcoatMapUv = ( clearcoatMapTransform * vec3( CLEARCOATMAP_UV, 1 ) ).xy;
#endif
#ifdef USE_CLEARCOAT_NORMALMAP
	vClearcoatNormalMapUv = ( clearcoatNormalMapTransform * vec3( CLEARCOAT_NORMALMAP_UV, 1 ) ).xy;
#endif
#ifdef USE_CLEARCOAT_ROUGHNESSMAP
	vClearcoatRoughnessMapUv = ( clearcoatRoughnessMapTransform * vec3( CLEARCOAT_ROUGHNESSMAP_UV, 1 ) ).xy;
#endif
#ifdef USE_IRIDESCENCEMAP
	vIridescenceMapUv = ( iridescenceMapTransform * vec3( IRIDESCENCEMAP_UV, 1 ) ).xy;
#endif
#ifdef USE_IRIDESCENCE_THICKNESSMAP
	vIridescenceThicknessMapUv = ( iridescenceThicknessMapTransform * vec3( IRIDESCENCE_THICKNESSMAP_UV, 1 ) ).xy;
#endif
#ifdef USE_SHEEN_COLORMAP
	vSheenColorMapUv = ( sheenColorMapTransform * vec3( SHEEN_COLORMAP_UV, 1 ) ).xy;
#endif
#ifdef USE_SHEEN_ROUGHNESSMAP
	vSheenRoughnessMapUv = ( sheenRoughnessMapTransform * vec3( SHEEN_ROUGHNESSMAP_UV, 1 ) ).xy;
#endif
#ifdef USE_SPECULARMAP
	vSpecularMapUv = ( specularMapTransform * vec3( SPECULARMAP_UV, 1 ) ).xy;
#endif
#ifdef USE_SPECULAR_COLORMAP
	vSpecularColorMapUv = ( specularColorMapTransform * vec3( SPECULAR_COLORMAP_UV, 1 ) ).xy;
#endif
#ifdef USE_SPECULAR_INTENSITYMAP
	vSpecularIntensityMapUv = ( specularIntensityMapTransform * vec3( SPECULAR_INTENSITYMAP_UV, 1 ) ).xy;
#endif
#ifdef USE_TRANSMISSIONMAP
	vTransmissionMapUv = ( transmissionMapTransform * vec3( TRANSMISSIONMAP_UV, 1 ) ).xy;
#endif
#ifdef USE_THICKNESSMAP
	vThicknessMapUv = ( thicknessMapTransform * vec3( THICKNESSMAP_UV, 1 ) ).xy;
#endif`,bw=`#if defined( USE_ENVMAP ) || defined( DISTANCE ) || defined ( USE_SHADOWMAP ) || defined ( USE_TRANSMISSION ) || NUM_SPOT_LIGHT_COORDS > 0
	vec4 worldPosition = vec4( transformed, 1.0 );
	#ifdef USE_BATCHING
		worldPosition = batchingMatrix * worldPosition;
	#endif
	#ifdef USE_INSTANCING
		worldPosition = instanceMatrix * worldPosition;
	#endif
	worldPosition = modelMatrix * worldPosition;
#endif`;const Aw=`varying vec2 vUv;
uniform mat3 uvTransform;
void main() {
	vUv = ( uvTransform * vec3( uv, 1 ) ).xy;
	gl_Position = vec4( position.xy, 1.0, 1.0 );
}`,Rw=`uniform sampler2D t2D;
uniform float backgroundIntensity;
varying vec2 vUv;
void main() {
	vec4 texColor = texture2D( t2D, vUv );
	#ifdef DECODE_VIDEO_TEXTURE
		texColor = vec4( mix( pow( texColor.rgb * 0.9478672986 + vec3( 0.0521327014 ), vec3( 2.4 ) ), texColor.rgb * 0.0773993808, vec3( lessThanEqual( texColor.rgb, vec3( 0.04045 ) ) ) ), texColor.w );
	#endif
	texColor.rgb *= backgroundIntensity;
	gl_FragColor = texColor;
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
}`,Cw=`varying vec3 vWorldDirection;
#include <common>
void main() {
	vWorldDirection = transformDirection( position, modelMatrix );
	#include <begin_vertex>
	#include <project_vertex>
	gl_Position.z = gl_Position.w;
}`,Nw=`uniform float backgroundBlurriness;
uniform float backgroundIntensity;
uniform mat3 backgroundRotation;
varying vec3 vWorldDirection;
#include <envmap_common_pars_fragment>
#ifndef ENVMAP_TYPE_PMREM
vec3 cubeDirection( int axis, float side, vec2 uv ) {
	vec3 d = vec3( 2.0 * uv - 1.0, side );
	return axis == 0 ? d.zxy : axis == 1 ? d.yzx : d;
}
vec4 sampleBlurred( vec3 direction ) {
	vec3 a = abs( direction );
	int axis = a.x > a.z && a.x > a.y ? 0 : a.z > a.y ? 2 : 1;
	vec3 d = direction / max( max( a.x, a.y ), a.z );
	float side = d[ axis ];
	vec2 uv = 0.5 * ( axis == 0 ? d.yz : axis == 1 ? d.zx : d.xy ) + 0.5;
	float size = float( textureSize( envMap, 0 ).x );
	vec2 p = uv * size - 0.5;
	vec2 i = floor( p );
	vec2 f = p - i;
	vec2 s1 = ( 1.0 + f * ( 3.0 + f * ( 3.0 - 2.0 * f ) ) ) / 6.0;
	vec2 s0 = 1.0 - s1;
	vec2 q = 1.0 - f;
	vec2 t0 = ( i + 0.5 - q * q * q / ( 6.0 * s0 ) ) / size;
	vec2 t1 = ( i + 1.5 + f * f * f / ( 6.0 * s1 ) ) / size;
	return mix(
		mix( textureCube( envMap, cubeDirection( axis, side, t0 ) ), textureCube( envMap, cubeDirection( axis, side, vec2( t1.x, t0.y ) ) ), s1.x ),
		mix( textureCube( envMap, cubeDirection( axis, side, vec2( t0.x, t1.y ) ) ), textureCube( envMap, cubeDirection( axis, side, t1 ) ), s1.x ),
		s1.y
	);
}
#endif
void main() {
	#ifdef ENVMAP_TYPE_PMREM
		vec4 texColor = textureLod( envMap, backgroundRotation * vWorldDirection, roughnessToMip( backgroundBlurriness ) );
	#else
		vec3 direction = backgroundRotation * vWorldDirection;
		vec4 texColor;
		if ( backgroundBlurriness > 0.0 ) {
			texColor = sampleBlurred( direction );
		} else {
			texColor = textureCube( envMap, direction );
		}
	#endif
	texColor.rgb *= backgroundIntensity;
	gl_FragColor = texColor;
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
}`,Pw=`varying vec3 vWorldDirection;
#include <common>
void main() {
	vWorldDirection = transformDirection( position, modelMatrix );
	#include <begin_vertex>
	#include <project_vertex>
	gl_Position.z = gl_Position.w;
}`,Lw=`uniform samplerCube tCube;
uniform float tFlip;
uniform float opacity;
varying vec3 vWorldDirection;
void main() {
	vec4 texColor = textureCube( tCube, vec3( tFlip * vWorldDirection.x, vWorldDirection.yz ) );
	gl_FragColor = texColor;
	gl_FragColor.a *= opacity;
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
}`,Dw=`#include <common>
#include <batching_pars_vertex>
#include <uv_pars_vertex>
#include <displacementmap_pars_vertex>
#include <morphtarget_pars_vertex>
#include <skinning_pars_vertex>
#include <logdepthbuf_pars_vertex>
#include <clipping_planes_pars_vertex>
varying vec2 vHighPrecisionZW;
void main() {
	#include <uv_vertex>
	#include <batching_vertex>
	#include <skinbase_vertex>
	#include <morphinstance_vertex>
	#ifdef USE_DISPLACEMENTMAP
		#include <beginnormal_vertex>
		#include <morphnormal_vertex>
		#include <skinnormal_vertex>
	#endif
	#include <begin_vertex>
	#include <morphtarget_vertex>
	#include <skinning_vertex>
	#include <displacementmap_vertex>
	#include <project_vertex>
	#include <logdepthbuf_vertex>
	#include <clipping_planes_vertex>
	vHighPrecisionZW = gl_Position.zw;
}`,Iw=`#if DEPTH_PACKING == 3200
	uniform float opacity;
#endif
#include <common>
#include <packing>
#include <uv_pars_fragment>
#include <map_pars_fragment>
#include <alphamap_pars_fragment>
#include <alphatest_pars_fragment>
#include <alphahash_pars_fragment>
#include <logdepthbuf_pars_fragment>
#include <clipping_planes_pars_fragment>
varying vec2 vHighPrecisionZW;
void main() {
	vec4 diffuseColor = vec4( 1.0 );
	#include <clipping_planes_fragment>
	#if DEPTH_PACKING == 3200
		diffuseColor.a = opacity;
	#endif
	#include <map_fragment>
	#include <alphamap_fragment>
	#include <alphatest_fragment>
	#include <alphahash_fragment>
	#include <logdepthbuf_fragment>
	#ifdef USE_REVERSED_DEPTH_BUFFER
		float fragCoordZ = vHighPrecisionZW[ 0 ] / vHighPrecisionZW[ 1 ];
	#else
		float fragCoordZ = 0.5 * vHighPrecisionZW[ 0 ] / vHighPrecisionZW[ 1 ] + 0.5;
	#endif
	#if DEPTH_PACKING == 3200
		gl_FragColor = vec4( vec3( 1.0 - fragCoordZ ), opacity );
	#elif DEPTH_PACKING == 3201
		gl_FragColor = packDepthToRGBA( fragCoordZ );
	#elif DEPTH_PACKING == 3202
		gl_FragColor = vec4( packDepthToRGB( fragCoordZ ), 1.0 );
	#elif DEPTH_PACKING == 3203
		gl_FragColor = vec4( packDepthToRG( fragCoordZ ), 0.0, 1.0 );
	#endif
}`,Uw=`#define DISTANCE
varying vec3 vWorldPosition;
#include <common>
#include <batching_pars_vertex>
#include <uv_pars_vertex>
#include <displacementmap_pars_vertex>
#include <morphtarget_pars_vertex>
#include <skinning_pars_vertex>
#include <clipping_planes_pars_vertex>
void main() {
	#include <uv_vertex>
	#include <batching_vertex>
	#include <skinbase_vertex>
	#include <morphinstance_vertex>
	#ifdef USE_DISPLACEMENTMAP
		#include <beginnormal_vertex>
		#include <morphnormal_vertex>
		#include <skinnormal_vertex>
	#endif
	#include <begin_vertex>
	#include <morphtarget_vertex>
	#include <skinning_vertex>
	#include <displacementmap_vertex>
	#include <project_vertex>
	#include <worldpos_vertex>
	#include <clipping_planes_vertex>
	vWorldPosition = worldPosition.xyz;
}`,Fw=`#define DISTANCE
uniform vec3 referencePosition;
uniform float nearDistance;
uniform float farDistance;
varying vec3 vWorldPosition;
#include <common>
#include <uv_pars_fragment>
#include <map_pars_fragment>
#include <alphamap_pars_fragment>
#include <alphatest_pars_fragment>
#include <alphahash_pars_fragment>
#include <clipping_planes_pars_fragment>
void main() {
	vec4 diffuseColor = vec4( 1.0 );
	#include <clipping_planes_fragment>
	#include <map_fragment>
	#include <alphamap_fragment>
	#include <alphatest_fragment>
	#include <alphahash_fragment>
	float dist = length( vWorldPosition - referencePosition );
	dist = ( dist - nearDistance ) / ( farDistance - nearDistance );
	dist = saturate( dist );
	gl_FragColor = vec4( dist, 0.0, 0.0, 1.0 );
}`,Ow=`varying vec3 vWorldDirection;
#include <common>
void main() {
	vWorldDirection = transformDirection( position, modelMatrix );
	#include <begin_vertex>
	#include <project_vertex>
}`,kw=`uniform sampler2D tEquirect;
varying vec3 vWorldDirection;
#include <common>
void main() {
	vec3 direction = normalize( vWorldDirection );
	vec2 sampleUV = equirectUv( direction );
	gl_FragColor = texture2D( tEquirect, sampleUV );
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
}`,Bw=`uniform float scale;
attribute float lineDistance;
varying float vLineDistance;
#include <common>
#include <uv_pars_vertex>
#include <color_pars_vertex>
#include <fog_pars_vertex>
#include <morphtarget_pars_vertex>
#include <logdepthbuf_pars_vertex>
#include <clipping_planes_pars_vertex>
void main() {
	vLineDistance = scale * lineDistance;
	#include <uv_vertex>
	#include <color_vertex>
	#include <morphinstance_vertex>
	#include <morphcolor_vertex>
	#include <begin_vertex>
	#include <morphtarget_vertex>
	#include <project_vertex>
	#include <logdepthbuf_vertex>
	#include <clipping_planes_vertex>
	#include <fog_vertex>
}`,zw=`uniform vec3 diffuse;
uniform float opacity;
uniform float dashSize;
uniform float totalSize;
varying float vLineDistance;
#include <common>
#include <color_pars_fragment>
#include <uv_pars_fragment>
#include <map_pars_fragment>
#include <fog_pars_fragment>
#include <logdepthbuf_pars_fragment>
#include <clipping_planes_pars_fragment>
void main() {
	vec4 diffuseColor = vec4( diffuse, opacity );
	#include <clipping_planes_fragment>
	if ( mod( vLineDistance, totalSize ) > dashSize ) {
		discard;
	}
	vec3 outgoingLight = vec3( 0.0 );
	#include <logdepthbuf_fragment>
	#include <map_fragment>
	#include <color_fragment>
	outgoingLight = diffuseColor.rgb;
	#include <opaque_fragment>
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
	#include <fog_fragment>
	#include <premultiplied_alpha_fragment>
}`,Hw=`#include <common>
#include <batching_pars_vertex>
#include <uv_pars_vertex>
#include <envmap_pars_vertex>
#include <color_pars_vertex>
#include <fog_pars_vertex>
#include <morphtarget_pars_vertex>
#include <skinning_pars_vertex>
#include <logdepthbuf_pars_vertex>
#include <clipping_planes_pars_vertex>
void main() {
	#include <uv_vertex>
	#include <color_vertex>
	#include <morphinstance_vertex>
	#include <morphcolor_vertex>
	#include <batching_vertex>
	#if defined ( USE_ENVMAP ) || defined ( USE_SKINNING )
		#include <beginnormal_vertex>
		#include <morphnormal_vertex>
		#include <skinbase_vertex>
		#include <skinnormal_vertex>
		#include <defaultnormal_vertex>
	#endif
	#include <begin_vertex>
	#include <morphtarget_vertex>
	#include <skinning_vertex>
	#include <project_vertex>
	#include <logdepthbuf_vertex>
	#include <clipping_planes_vertex>
	#include <worldpos_vertex>
	#include <envmap_vertex>
	#include <fog_vertex>
}`,Gw=`uniform vec3 diffuse;
uniform float opacity;
#ifndef FLAT_SHADED
	varying vec3 vNormal;
#endif
#include <common>
#include <dithering_pars_fragment>
#include <color_pars_fragment>
#include <uv_pars_fragment>
#include <map_pars_fragment>
#include <alphamap_pars_fragment>
#include <alphatest_pars_fragment>
#include <alphahash_pars_fragment>
#include <aomap_pars_fragment>
#include <lightmap_pars_fragment>
#include <envmap_common_pars_fragment>
#include <envmap_pars_fragment>
#include <fog_pars_fragment>
#include <specularmap_pars_fragment>
#include <logdepthbuf_pars_fragment>
#include <clipping_planes_pars_fragment>
void main() {
	vec4 diffuseColor = vec4( diffuse, opacity );
	#include <clipping_planes_fragment>
	#include <logdepthbuf_fragment>
	#include <map_fragment>
	#include <color_fragment>
	#include <alphamap_fragment>
	#include <alphatest_fragment>
	#include <alphahash_fragment>
	#include <specularmap_fragment>
	ReflectedLight reflectedLight = ReflectedLight( vec3( 0.0 ), vec3( 0.0 ), vec3( 0.0 ), vec3( 0.0 ) );
	#ifdef USE_LIGHTMAP
		vec4 lightMapTexel = texture2D( lightMap, vLightMapUv );
		reflectedLight.indirectDiffuse += lightMapTexel.rgb * lightMapIntensity * RECIPROCAL_PI;
	#else
		reflectedLight.indirectDiffuse += vec3( 1.0 );
	#endif
	#include <aomap_fragment>
	reflectedLight.indirectDiffuse *= diffuseColor.rgb;
	vec3 outgoingLight = reflectedLight.indirectDiffuse;
	#include <envmap_fragment>
	#include <opaque_fragment>
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
	#include <fog_fragment>
	#include <premultiplied_alpha_fragment>
	#include <dithering_fragment>
}`,Vw=`#define LAMBERT
varying vec3 vViewPosition;
#include <common>
#include <batching_pars_vertex>
#include <uv_pars_vertex>
#include <displacementmap_pars_vertex>
#include <envmap_pars_vertex>
#include <color_pars_vertex>
#include <fog_pars_vertex>
#include <normal_pars_vertex>
#include <morphtarget_pars_vertex>
#include <skinning_pars_vertex>
#include <shadowmap_pars_vertex>
#include <logdepthbuf_pars_vertex>
#include <clipping_planes_pars_vertex>
void main() {
	#include <uv_vertex>
	#include <color_vertex>
	#include <morphinstance_vertex>
	#include <morphcolor_vertex>
	#include <batching_vertex>
	#include <beginnormal_vertex>
	#include <morphnormal_vertex>
	#include <skinbase_vertex>
	#include <skinnormal_vertex>
	#include <defaultnormal_vertex>
	#include <normal_vertex>
	#include <begin_vertex>
	#include <morphtarget_vertex>
	#include <skinning_vertex>
	#include <displacementmap_vertex>
	#include <project_vertex>
	#include <logdepthbuf_vertex>
	#include <clipping_planes_vertex>
	vViewPosition = - mvPosition.xyz;
	#include <worldpos_vertex>
	#include <envmap_vertex>
	#include <shadowmap_vertex>
	#include <fog_vertex>
}`,Ww=`#define LAMBERT
uniform vec3 diffuse;
uniform vec3 emissive;
uniform float opacity;
#include <common>
#include <dithering_pars_fragment>
#include <color_pars_fragment>
#include <uv_pars_fragment>
#include <map_pars_fragment>
#include <alphamap_pars_fragment>
#include <alphatest_pars_fragment>
#include <alphahash_pars_fragment>
#include <aomap_pars_fragment>
#include <lightmap_pars_fragment>
#include <emissivemap_pars_fragment>
#include <envmap_common_pars_fragment>
#include <envmap_pars_fragment>
#include <envmap_physical_pars_fragment>
#include <fog_pars_fragment>
#include <bsdfs>
#include <lights_pars_begin>
#include <normal_pars_fragment>
#include <lights_lambert_pars_fragment>
#include <shadowmap_pars_fragment>
#include <bumpmap_pars_fragment>
#include <normalmap_pars_fragment>
#include <specularmap_pars_fragment>
#include <logdepthbuf_pars_fragment>
#include <clipping_planes_pars_fragment>
void main() {
	vec4 diffuseColor = vec4( diffuse, opacity );
	#include <clipping_planes_fragment>
	ReflectedLight reflectedLight = ReflectedLight( vec3( 0.0 ), vec3( 0.0 ), vec3( 0.0 ), vec3( 0.0 ) );
	vec3 totalEmissiveRadiance = emissive;
	#include <logdepthbuf_fragment>
	#include <map_fragment>
	#include <color_fragment>
	#include <alphamap_fragment>
	#include <alphatest_fragment>
	#include <alphahash_fragment>
	#include <specularmap_fragment>
	#include <normal_fragment_begin>
	#include <normal_fragment_maps>
	#include <emissivemap_fragment>
	#include <lights_lambert_fragment>
	#include <lights_fragment_begin>
	#include <lights_fragment_maps>
	#include <lights_fragment_end>
	#include <aomap_fragment>
	vec3 outgoingLight = reflectedLight.directDiffuse + reflectedLight.indirectDiffuse + totalEmissiveRadiance;
	#include <envmap_fragment>
	#include <opaque_fragment>
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
	#include <fog_fragment>
	#include <premultiplied_alpha_fragment>
	#include <dithering_fragment>
}`,jw=`#define MATCAP
varying vec3 vViewPosition;
#include <common>
#include <batching_pars_vertex>
#include <uv_pars_vertex>
#include <color_pars_vertex>
#include <displacementmap_pars_vertex>
#include <fog_pars_vertex>
#include <normal_pars_vertex>
#include <morphtarget_pars_vertex>
#include <skinning_pars_vertex>
#include <logdepthbuf_pars_vertex>
#include <clipping_planes_pars_vertex>
void main() {
	#include <uv_vertex>
	#include <color_vertex>
	#include <morphinstance_vertex>
	#include <morphcolor_vertex>
	#include <batching_vertex>
	#include <beginnormal_vertex>
	#include <morphnormal_vertex>
	#include <skinbase_vertex>
	#include <skinnormal_vertex>
	#include <defaultnormal_vertex>
	#include <normal_vertex>
	#include <begin_vertex>
	#include <morphtarget_vertex>
	#include <skinning_vertex>
	#include <displacementmap_vertex>
	#include <project_vertex>
	#include <logdepthbuf_vertex>
	#include <clipping_planes_vertex>
	#include <fog_vertex>
	vViewPosition = - mvPosition.xyz;
}`,Xw=`#define MATCAP
uniform vec3 diffuse;
uniform float opacity;
uniform sampler2D matcap;
varying vec3 vViewPosition;
#include <common>
#include <dithering_pars_fragment>
#include <color_pars_fragment>
#include <uv_pars_fragment>
#include <map_pars_fragment>
#include <alphamap_pars_fragment>
#include <alphatest_pars_fragment>
#include <alphahash_pars_fragment>
#include <fog_pars_fragment>
#include <normal_pars_fragment>
#include <bumpmap_pars_fragment>
#include <normalmap_pars_fragment>
#include <logdepthbuf_pars_fragment>
#include <clipping_planes_pars_fragment>
void main() {
	vec4 diffuseColor = vec4( diffuse, opacity );
	#include <clipping_planes_fragment>
	#include <logdepthbuf_fragment>
	#include <map_fragment>
	#include <color_fragment>
	#include <alphamap_fragment>
	#include <alphatest_fragment>
	#include <alphahash_fragment>
	#include <normal_fragment_begin>
	#include <normal_fragment_maps>
	vec3 viewDir = normalize( vViewPosition );
	vec3 x = normalize( vec3( viewDir.z, 0.0, - viewDir.x ) );
	vec3 y = cross( viewDir, x );
	vec2 uv = vec2( dot( x, normal ), dot( y, normal ) ) * 0.495 + 0.5;
	#ifdef USE_MATCAP
		vec4 matcapColor = texture2D( matcap, uv );
	#else
		vec4 matcapColor = vec4( vec3( mix( 0.2, 0.8, uv.y ) ), 1.0 );
	#endif
	vec3 outgoingLight = diffuseColor.rgb * matcapColor.rgb;
	#include <opaque_fragment>
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
	#include <fog_fragment>
	#include <premultiplied_alpha_fragment>
	#include <dithering_fragment>
}`,$w=`#define NORMAL
#if defined( FLAT_SHADED ) || defined( USE_BUMPMAP ) || defined( USE_NORMALMAP_TANGENTSPACE )
	varying vec3 vViewPosition;
#endif
#include <common>
#include <batching_pars_vertex>
#include <uv_pars_vertex>
#include <displacementmap_pars_vertex>
#include <normal_pars_vertex>
#include <morphtarget_pars_vertex>
#include <skinning_pars_vertex>
#include <logdepthbuf_pars_vertex>
#include <clipping_planes_pars_vertex>
void main() {
	#include <uv_vertex>
	#include <batching_vertex>
	#include <beginnormal_vertex>
	#include <morphinstance_vertex>
	#include <morphnormal_vertex>
	#include <skinbase_vertex>
	#include <skinnormal_vertex>
	#include <defaultnormal_vertex>
	#include <normal_vertex>
	#include <begin_vertex>
	#include <morphtarget_vertex>
	#include <skinning_vertex>
	#include <displacementmap_vertex>
	#include <project_vertex>
	#include <logdepthbuf_vertex>
	#include <clipping_planes_vertex>
#if defined( FLAT_SHADED ) || defined( USE_BUMPMAP ) || defined( USE_NORMALMAP_TANGENTSPACE )
	vViewPosition = - mvPosition.xyz;
#endif
}`,qw=`#define NORMAL
uniform float opacity;
#if defined( FLAT_SHADED ) || defined( USE_BUMPMAP ) || defined( USE_NORMALMAP_TANGENTSPACE )
	varying vec3 vViewPosition;
#endif
#include <uv_pars_fragment>
#include <normal_pars_fragment>
#include <bumpmap_pars_fragment>
#include <normalmap_pars_fragment>
#include <logdepthbuf_pars_fragment>
#include <clipping_planes_pars_fragment>
void main() {
	vec4 diffuseColor = vec4( 0.0, 0.0, 0.0, opacity );
	#include <clipping_planes_fragment>
	#include <logdepthbuf_fragment>
	#include <normal_fragment_begin>
	#include <normal_fragment_maps>
	gl_FragColor = vec4( normalize( normal ) * 0.5 + 0.5, diffuseColor.a );
	#ifdef OPAQUE
		gl_FragColor.a = 1.0;
	#endif
}`,Yw=`#define PHONG
varying vec3 vViewPosition;
#include <common>
#include <batching_pars_vertex>
#include <uv_pars_vertex>
#include <displacementmap_pars_vertex>
#include <envmap_pars_vertex>
#include <color_pars_vertex>
#include <fog_pars_vertex>
#include <normal_pars_vertex>
#include <morphtarget_pars_vertex>
#include <skinning_pars_vertex>
#include <shadowmap_pars_vertex>
#include <logdepthbuf_pars_vertex>
#include <clipping_planes_pars_vertex>
void main() {
	#include <uv_vertex>
	#include <color_vertex>
	#include <morphcolor_vertex>
	#include <batching_vertex>
	#include <beginnormal_vertex>
	#include <morphinstance_vertex>
	#include <morphnormal_vertex>
	#include <skinbase_vertex>
	#include <skinnormal_vertex>
	#include <defaultnormal_vertex>
	#include <normal_vertex>
	#include <begin_vertex>
	#include <morphtarget_vertex>
	#include <skinning_vertex>
	#include <displacementmap_vertex>
	#include <project_vertex>
	#include <logdepthbuf_vertex>
	#include <clipping_planes_vertex>
	vViewPosition = - mvPosition.xyz;
	#include <worldpos_vertex>
	#include <envmap_vertex>
	#include <shadowmap_vertex>
	#include <fog_vertex>
}`,Kw=`#define PHONG
uniform vec3 diffuse;
uniform vec3 emissive;
uniform vec3 specular;
uniform float shininess;
uniform float opacity;
#include <common>
#include <dithering_pars_fragment>
#include <color_pars_fragment>
#include <uv_pars_fragment>
#include <map_pars_fragment>
#include <alphamap_pars_fragment>
#include <alphatest_pars_fragment>
#include <alphahash_pars_fragment>
#include <aomap_pars_fragment>
#include <lightmap_pars_fragment>
#include <emissivemap_pars_fragment>
#include <envmap_common_pars_fragment>
#include <envmap_pars_fragment>
#include <envmap_physical_pars_fragment>
#include <fog_pars_fragment>
#include <bsdfs>
#include <lights_pars_begin>
#include <normal_pars_fragment>
#include <lights_phong_pars_fragment>
#include <shadowmap_pars_fragment>
#include <bumpmap_pars_fragment>
#include <normalmap_pars_fragment>
#include <specularmap_pars_fragment>
#include <logdepthbuf_pars_fragment>
#include <clipping_planes_pars_fragment>
void main() {
	vec4 diffuseColor = vec4( diffuse, opacity );
	#include <clipping_planes_fragment>
	ReflectedLight reflectedLight = ReflectedLight( vec3( 0.0 ), vec3( 0.0 ), vec3( 0.0 ), vec3( 0.0 ) );
	vec3 totalEmissiveRadiance = emissive;
	#include <logdepthbuf_fragment>
	#include <map_fragment>
	#include <color_fragment>
	#include <alphamap_fragment>
	#include <alphatest_fragment>
	#include <alphahash_fragment>
	#include <specularmap_fragment>
	#include <normal_fragment_begin>
	#include <normal_fragment_maps>
	#include <emissivemap_fragment>
	#include <lights_phong_fragment>
	#include <lights_fragment_begin>
	#include <lights_fragment_maps>
	#include <lights_fragment_end>
	#include <aomap_fragment>
	vec3 outgoingLight = reflectedLight.directDiffuse + reflectedLight.indirectDiffuse + reflectedLight.directSpecular + reflectedLight.indirectSpecular + totalEmissiveRadiance;
	#include <envmap_fragment>
	#include <opaque_fragment>
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
	#include <fog_fragment>
	#include <premultiplied_alpha_fragment>
	#include <dithering_fragment>
}`,Zw=`#define STANDARD
varying vec3 vViewPosition;
#ifdef USE_TRANSMISSION
	varying vec3 vWorldPosition;
#endif
#include <common>
#include <batching_pars_vertex>
#include <uv_pars_vertex>
#include <displacementmap_pars_vertex>
#include <color_pars_vertex>
#include <fog_pars_vertex>
#include <normal_pars_vertex>
#include <morphtarget_pars_vertex>
#include <skinning_pars_vertex>
#include <shadowmap_pars_vertex>
#include <logdepthbuf_pars_vertex>
#include <clipping_planes_pars_vertex>
void main() {
	#include <uv_vertex>
	#include <color_vertex>
	#include <morphinstance_vertex>
	#include <morphcolor_vertex>
	#include <batching_vertex>
	#include <beginnormal_vertex>
	#include <morphnormal_vertex>
	#include <skinbase_vertex>
	#include <skinnormal_vertex>
	#include <defaultnormal_vertex>
	#include <normal_vertex>
	#include <begin_vertex>
	#include <morphtarget_vertex>
	#include <skinning_vertex>
	#include <displacementmap_vertex>
	#include <project_vertex>
	#include <logdepthbuf_vertex>
	#include <clipping_planes_vertex>
	vViewPosition = - mvPosition.xyz;
	#include <worldpos_vertex>
	#include <shadowmap_vertex>
	#include <fog_vertex>
#ifdef USE_TRANSMISSION
	vWorldPosition = worldPosition.xyz;
#endif
}`,Jw=`#define STANDARD
#ifdef PHYSICAL
	#define IOR
	#define USE_SPECULAR
#endif
uniform vec3 diffuse;
uniform vec3 emissive;
uniform float roughness;
uniform float metalness;
uniform float opacity;
#ifdef IOR
	uniform float ior;
#endif
#ifdef USE_SPECULAR
	uniform float specularIntensity;
	uniform vec3 specularColor;
	#ifdef USE_SPECULAR_COLORMAP
		uniform sampler2D specularColorMap;
	#endif
	#ifdef USE_SPECULAR_INTENSITYMAP
		uniform sampler2D specularIntensityMap;
	#endif
#endif
#ifdef USE_CLEARCOAT
	uniform float clearcoat;
	uniform float clearcoatRoughness;
#endif
#ifdef USE_DIFFUSE_ROUGHNESS
	uniform float diffuseRoughness;
	#ifdef USE_DIFFUSE_ROUGHNESSMAP
		uniform sampler2D diffuseRoughnessMap;
	#endif
#endif
#ifdef USE_DISPERSION
	uniform float dispersion;
#endif
#ifdef USE_RETROREFLECTION
	uniform float retroreflectivity;
#endif
#ifdef USE_IRIDESCENCE
	uniform float iridescence;
	uniform float iridescenceIOR;
	uniform float iridescenceThicknessMinimum;
	uniform float iridescenceThicknessMaximum;
#endif
#ifdef USE_SHEEN
	uniform vec3 sheenColor;
	uniform float sheenRoughness;
	#ifdef USE_SHEEN_COLORMAP
		uniform sampler2D sheenColorMap;
	#endif
	#ifdef USE_SHEEN_ROUGHNESSMAP
		uniform sampler2D sheenRoughnessMap;
	#endif
#endif
#ifdef USE_ANISOTROPY
	uniform vec2 anisotropyVector;
	#ifdef USE_ANISOTROPYMAP
		uniform sampler2D anisotropyMap;
	#endif
#endif
varying vec3 vViewPosition;
#include <common>
#include <dithering_pars_fragment>
#include <color_pars_fragment>
#include <uv_pars_fragment>
#include <map_pars_fragment>
#include <alphamap_pars_fragment>
#include <alphatest_pars_fragment>
#include <alphahash_pars_fragment>
#include <aomap_pars_fragment>
#include <lightmap_pars_fragment>
#include <emissivemap_pars_fragment>
#include <iridescence_fragment>
#include <envmap_common_pars_fragment>
#include <envmap_physical_pars_fragment>
#include <fog_pars_fragment>
#include <lights_pars_begin>
#include <normal_pars_fragment>
#include <lights_physical_pars_fragment>
#include <transmission_pars_fragment>
#include <shadowmap_pars_fragment>
#include <bumpmap_pars_fragment>
#include <normalmap_pars_fragment>
#include <clearcoat_pars_fragment>
#include <iridescence_pars_fragment>
#include <roughnessmap_pars_fragment>
#include <metalnessmap_pars_fragment>
#include <logdepthbuf_pars_fragment>
#include <clipping_planes_pars_fragment>
void main() {
	vec4 diffuseColor = vec4( diffuse, opacity );
	#include <clipping_planes_fragment>
	ReflectedLight reflectedLight = ReflectedLight( vec3( 0.0 ), vec3( 0.0 ), vec3( 0.0 ), vec3( 0.0 ) );
	vec3 totalEmissiveRadiance = emissive;
	#include <logdepthbuf_fragment>
	#include <map_fragment>
	#include <color_fragment>
	#include <alphamap_fragment>
	#include <alphatest_fragment>
	#include <alphahash_fragment>
	#include <roughnessmap_fragment>
	#include <metalnessmap_fragment>
	#include <normal_fragment_begin>
	#include <normal_fragment_maps>
	#include <clearcoat_normal_fragment_begin>
	#include <clearcoat_normal_fragment_maps>
	#include <emissivemap_fragment>
	#include <lights_physical_fragment>
	#include <lights_fragment_begin>
	#include <lights_fragment_maps>
	#include <lights_fragment_end>
	#include <aomap_fragment>
	vec3 totalDiffuse = reflectedLight.directDiffuse + reflectedLight.indirectDiffuse;
	vec3 totalSpecular = reflectedLight.directSpecular + reflectedLight.indirectSpecular;
	#include <transmission_fragment>
	vec3 outgoingLight = totalDiffuse + totalSpecular + totalEmissiveRadiance;
	#ifdef USE_SHEEN
 
		outgoingLight = outgoingLight + sheenSpecularDirect + sheenSpecularIndirect;
 
 	#endif
	#ifdef USE_CLEARCOAT
		float dotNVcc = saturate( dot( geometryClearcoatNormal, geometryViewDir ) );
		vec3 Fcc = F_Schlick( material.clearcoatF0, material.clearcoatF90, dotNVcc );
		outgoingLight = outgoingLight * ( 1.0 - material.clearcoat * Fcc ) + ( clearcoatSpecularDirect + clearcoatSpecularIndirect ) * material.clearcoat;
	#endif
	#include <opaque_fragment>
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
	#include <fog_fragment>
	#include <premultiplied_alpha_fragment>
	#include <dithering_fragment>
}`,Qw=`#define TOON
varying vec3 vViewPosition;
#include <common>
#include <batching_pars_vertex>
#include <uv_pars_vertex>
#include <displacementmap_pars_vertex>
#include <color_pars_vertex>
#include <fog_pars_vertex>
#include <normal_pars_vertex>
#include <morphtarget_pars_vertex>
#include <skinning_pars_vertex>
#include <shadowmap_pars_vertex>
#include <logdepthbuf_pars_vertex>
#include <clipping_planes_pars_vertex>
void main() {
	#include <uv_vertex>
	#include <color_vertex>
	#include <morphinstance_vertex>
	#include <morphcolor_vertex>
	#include <batching_vertex>
	#include <beginnormal_vertex>
	#include <morphnormal_vertex>
	#include <skinbase_vertex>
	#include <skinnormal_vertex>
	#include <defaultnormal_vertex>
	#include <normal_vertex>
	#include <begin_vertex>
	#include <morphtarget_vertex>
	#include <skinning_vertex>
	#include <displacementmap_vertex>
	#include <project_vertex>
	#include <logdepthbuf_vertex>
	#include <clipping_planes_vertex>
	vViewPosition = - mvPosition.xyz;
	#include <worldpos_vertex>
	#include <shadowmap_vertex>
	#include <fog_vertex>
}`,eT=`#define TOON
uniform vec3 diffuse;
uniform vec3 emissive;
uniform float opacity;
#include <common>
#include <dithering_pars_fragment>
#include <color_pars_fragment>
#include <uv_pars_fragment>
#include <map_pars_fragment>
#include <alphamap_pars_fragment>
#include <alphatest_pars_fragment>
#include <alphahash_pars_fragment>
#include <aomap_pars_fragment>
#include <lightmap_pars_fragment>
#include <emissivemap_pars_fragment>
#include <gradientmap_pars_fragment>
#include <fog_pars_fragment>
#include <bsdfs>
#include <lights_pars_begin>
#include <normal_pars_fragment>
#include <lights_toon_pars_fragment>
#include <shadowmap_pars_fragment>
#include <bumpmap_pars_fragment>
#include <normalmap_pars_fragment>
#include <logdepthbuf_pars_fragment>
#include <clipping_planes_pars_fragment>
void main() {
	vec4 diffuseColor = vec4( diffuse, opacity );
	#include <clipping_planes_fragment>
	ReflectedLight reflectedLight = ReflectedLight( vec3( 0.0 ), vec3( 0.0 ), vec3( 0.0 ), vec3( 0.0 ) );
	vec3 totalEmissiveRadiance = emissive;
	#include <logdepthbuf_fragment>
	#include <map_fragment>
	#include <color_fragment>
	#include <alphamap_fragment>
	#include <alphatest_fragment>
	#include <alphahash_fragment>
	#include <normal_fragment_begin>
	#include <normal_fragment_maps>
	#include <emissivemap_fragment>
	#include <lights_toon_fragment>
	#include <lights_fragment_begin>
	#include <lights_fragment_maps>
	#include <lights_fragment_end>
	#include <aomap_fragment>
	vec3 outgoingLight = reflectedLight.directDiffuse + reflectedLight.indirectDiffuse + totalEmissiveRadiance;
	#include <opaque_fragment>
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
	#include <fog_fragment>
	#include <premultiplied_alpha_fragment>
	#include <dithering_fragment>
}`,tT=`uniform float size;
uniform float scale;
#include <common>
#include <color_pars_vertex>
#include <fog_pars_vertex>
#include <morphtarget_pars_vertex>
#include <logdepthbuf_pars_vertex>
#include <clipping_planes_pars_vertex>
#ifdef USE_POINTS_UV
	varying vec2 vUv;
	uniform mat3 uvTransform;
#endif
void main() {
	#ifdef USE_POINTS_UV
		vUv = ( uvTransform * vec3( uv, 1 ) ).xy;
	#endif
	#include <color_vertex>
	#include <morphinstance_vertex>
	#include <morphcolor_vertex>
	#include <begin_vertex>
	#include <morphtarget_vertex>
	#include <project_vertex>
	gl_PointSize = size;
	#ifdef USE_SIZEATTENUATION
		bool isPerspective = isPerspectiveMatrix( projectionMatrix );
		if ( isPerspective ) gl_PointSize *= ( scale / - mvPosition.z );
	#endif
	#include <logdepthbuf_vertex>
	#include <clipping_planes_vertex>
	#include <worldpos_vertex>
	#include <fog_vertex>
}`,nT=`uniform vec3 diffuse;
uniform float opacity;
#include <common>
#include <color_pars_fragment>
#include <map_particle_pars_fragment>
#include <alphatest_pars_fragment>
#include <alphahash_pars_fragment>
#include <fog_pars_fragment>
#include <logdepthbuf_pars_fragment>
#include <clipping_planes_pars_fragment>
void main() {
	vec4 diffuseColor = vec4( diffuse, opacity );
	#include <clipping_planes_fragment>
	vec3 outgoingLight = vec3( 0.0 );
	#include <logdepthbuf_fragment>
	#include <map_particle_fragment>
	#include <color_fragment>
	#include <alphatest_fragment>
	#include <alphahash_fragment>
	outgoingLight = diffuseColor.rgb;
	#include <opaque_fragment>
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
	#include <fog_fragment>
	#include <premultiplied_alpha_fragment>
}`,iT=`#include <common>
#include <batching_pars_vertex>
#include <fog_pars_vertex>
#include <morphtarget_pars_vertex>
#include <skinning_pars_vertex>
#include <logdepthbuf_pars_vertex>
#include <shadowmap_pars_vertex>
void main() {
	#include <batching_vertex>
	#include <beginnormal_vertex>
	#include <morphinstance_vertex>
	#include <morphnormal_vertex>
	#include <skinbase_vertex>
	#include <skinnormal_vertex>
	#include <defaultnormal_vertex>
	#include <begin_vertex>
	#include <morphtarget_vertex>
	#include <skinning_vertex>
	#include <project_vertex>
	#include <logdepthbuf_vertex>
	#include <worldpos_vertex>
	#include <shadowmap_vertex>
	#include <fog_vertex>
}`,rT=`uniform vec3 color;
uniform float opacity;
#include <common>
#include <fog_pars_fragment>
#include <bsdfs>
#include <lights_pars_begin>
#include <logdepthbuf_pars_fragment>
#include <shadowmap_pars_fragment>
#include <shadowmask_pars_fragment>
void main() {
	#include <logdepthbuf_fragment>
	gl_FragColor = vec4( color, opacity * ( 1.0 - getShadowMask() ) );
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
	#include <fog_fragment>
	#include <premultiplied_alpha_fragment>
}`,sT=`uniform float rotation;
uniform vec2 center;
#include <common>
#include <uv_pars_vertex>
#include <fog_pars_vertex>
#include <logdepthbuf_pars_vertex>
#include <clipping_planes_pars_vertex>
void main() {
	#include <uv_vertex>
	vec4 mvPosition = modelViewMatrix[ 3 ];
	vec2 scale = vec2( length( modelMatrix[ 0 ].xyz ), length( modelMatrix[ 1 ].xyz ) );
	#ifndef USE_SIZEATTENUATION
		bool isPerspective = isPerspectiveMatrix( projectionMatrix );
		if ( isPerspective ) scale *= - mvPosition.z;
	#endif
	vec2 alignedPosition = ( position.xy - ( center - vec2( 0.5 ) ) ) * scale;
	vec2 rotatedPosition;
	rotatedPosition.x = cos( rotation ) * alignedPosition.x - sin( rotation ) * alignedPosition.y;
	rotatedPosition.y = sin( rotation ) * alignedPosition.x + cos( rotation ) * alignedPosition.y;
	mvPosition.xy += rotatedPosition;
	gl_Position = projectionMatrix * mvPosition;
	#include <logdepthbuf_vertex>
	#include <clipping_planes_vertex>
	#include <fog_vertex>
}`,aT=`uniform vec3 diffuse;
uniform float opacity;
#include <common>
#include <uv_pars_fragment>
#include <map_pars_fragment>
#include <alphamap_pars_fragment>
#include <alphatest_pars_fragment>
#include <alphahash_pars_fragment>
#include <fog_pars_fragment>
#include <logdepthbuf_pars_fragment>
#include <clipping_planes_pars_fragment>
void main() {
	vec4 diffuseColor = vec4( diffuse, opacity );
	#include <clipping_planes_fragment>
	vec3 outgoingLight = vec3( 0.0 );
	#include <logdepthbuf_fragment>
	#include <map_fragment>
	#include <alphamap_fragment>
	#include <alphatest_fragment>
	#include <alphahash_fragment>
	outgoingLight = diffuseColor.rgb;
	#include <opaque_fragment>
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
	#include <fog_fragment>
}`,gt={alphahash_fragment:RM,alphahash_pars_fragment:CM,alphamap_fragment:NM,alphamap_pars_fragment:PM,alphatest_fragment:LM,alphatest_pars_fragment:DM,aomap_fragment:IM,aomap_pars_fragment:UM,batching_pars_vertex:FM,batching_vertex:OM,begin_vertex:kM,beginnormal_vertex:BM,bsdfs:zM,iridescence_fragment:HM,bumpmap_pars_fragment:GM,clipping_planes_fragment:VM,clipping_planes_pars_fragment:WM,clipping_planes_pars_vertex:jM,clipping_planes_vertex:XM,color_fragment:$M,color_pars_fragment:qM,color_pars_vertex:YM,color_vertex:KM,common:ZM,defaultnormal_vertex:JM,displacementmap_pars_vertex:QM,displacementmap_vertex:eE,emissivemap_fragment:tE,emissivemap_pars_fragment:nE,colorspace_fragment:iE,colorspace_pars_fragment:rE,envmap_fragment:sE,envmap_common_pars_fragment:aE,envmap_pars_fragment:oE,envmap_pars_vertex:lE,envmap_physical_pars_fragment:xE,envmap_vertex:cE,fog_vertex:uE,fog_pars_vertex:dE,fog_fragment:fE,fog_pars_fragment:hE,gradientmap_pars_fragment:pE,lightmap_pars_fragment:mE,lights_lambert_fragment:gE,lights_lambert_pars_fragment:vE,lights_pars_begin:_E,lights_toon_fragment:SE,lights_toon_pars_fragment:yE,lights_phong_fragment:ME,lights_phong_pars_fragment:EE,lights_physical_fragment:wE,lights_physical_pars_fragment:TE,lights_fragment_begin:bE,lights_fragment_maps:AE,lights_fragment_end:RE,lightprobes_pars_fragment:CE,logdepthbuf_fragment:NE,logdepthbuf_pars_fragment:PE,logdepthbuf_pars_vertex:LE,logdepthbuf_vertex:DE,map_fragment:IE,map_pars_fragment:UE,map_particle_fragment:FE,map_particle_pars_fragment:OE,metalnessmap_fragment:kE,metalnessmap_pars_fragment:BE,morphinstance_vertex:zE,morphcolor_vertex:HE,morphnormal_vertex:GE,morphtarget_pars_vertex:VE,morphtarget_vertex:WE,normal_fragment_begin:jE,normal_fragment_maps:XE,normal_pars_fragment:$E,normal_pars_vertex:qE,normal_vertex:YE,normalmap_pars_fragment:KE,clearcoat_normal_fragment_begin:ZE,clearcoat_normal_fragment_maps:JE,clearcoat_pars_fragment:QE,iridescence_pars_fragment:ew,opaque_fragment:tw,packing:nw,premultiplied_alpha_fragment:iw,project_vertex:rw,dithering_fragment:sw,dithering_pars_fragment:aw,roughnessmap_fragment:ow,roughnessmap_pars_fragment:lw,shadowmap_pars_fragment:cw,shadowmap_pars_vertex:uw,shadowmap_vertex:dw,shadowmask_pars_fragment:fw,skinbase_vertex:hw,skinning_pars_vertex:pw,skinning_vertex:mw,skinnormal_vertex:gw,specularmap_fragment:vw,specularmap_pars_fragment:_w,tonemapping_fragment:xw,tonemapping_pars_fragment:Sw,transmission_fragment:yw,transmission_pars_fragment:Mw,uv_pars_fragment:Ew,uv_pars_vertex:ww,uv_vertex:Tw,worldpos_vertex:bw,background_vert:Aw,background_frag:Rw,backgroundCube_vert:Cw,backgroundCube_frag:Nw,cube_vert:Pw,cube_frag:Lw,depth_vert:Dw,depth_frag:Iw,distance_vert:Uw,distance_frag:Fw,equirect_vert:Ow,equirect_frag:kw,linedashed_vert:Bw,linedashed_frag:zw,meshbasic_vert:Hw,meshbasic_frag:Gw,meshlambert_vert:Vw,meshlambert_frag:Ww,meshmatcap_vert:jw,meshmatcap_frag:Xw,meshnormal_vert:$w,meshnormal_frag:qw,meshphong_vert:Yw,meshphong_frag:Kw,meshphysical_vert:Zw,meshphysical_frag:Jw,meshtoon_vert:Qw,meshtoon_frag:eT,points_vert:tT,points_frag:nT,shadow_vert:iT,shadow_frag:rT,sprite_vert:sT,sprite_frag:aT};class ih extends Hi{constructor(e=1,t={}){super(e,e,t),this.isWebGLCubeRenderTarget=!0;const s={width:e,height:e,depth:1},o=[s,s,s,s,s,s];this.texture=new i_(o),this._setTextureOptions(t),this.texture.isRenderTargetTexture=!0}fromEquirectangularTexture(e,t){this.texture.type=t.type,this.texture.colorSpace=t.colorSpace,this.texture.generateMipmaps=t.generateMipmaps,this.texture.minFilter=t.minFilter,this.texture.magFilter=t.magFilter;const s={uniforms:{tEquirect:{value:null}},vertexShader:`

				varying vec3 vWorldDirection;

				vec3 transformDirection( in vec3 dir, in mat4 matrix ) {

					return normalize( ( matrix * vec4( dir, 0.0 ) ).xyz );

				}

				void main() {

					vWorldDirection = transformDirection( position, modelMatrix );

					#include <begin_vertex>
					#include <project_vertex>

				}
			`,fragmentShader:`

				uniform sampler2D tEquirect;

				varying vec3 vWorldDirection;

				#include <common>

				void main() {

					vec3 direction = normalize( vWorldDirection );

					vec2 sampleUV = equirectUv( direction );

					gl_FragColor = texture2D( tEquirect, sampleUV );

				}
			`},o=new xo(5,5,5),l=new ps({name:"CubemapFromEquirect",uniforms:ca(s.uniforms),vertexShader:s.vertexShader,fragmentShader:s.fragmentShader,side:Wn,blending:ta});l.uniforms.tEquirect.value=t;const u=new zr(o,l),f=t.minFilter;return t.minFilter===aa&&(t.minFilter=Vn),new nh(1,10,this).update(e,u),t.minFilter=f,u.geometry.dispose(),u.material.dispose(),this}clear(e,t=!0,s=!0,o=!0){const l=e.getRenderTarget();for(let u=0;u<6;u++)e.setRenderTarget(this,u),e.clear(t,s,o);e.setRenderTarget(l)}}class d_{constructor(e,t){this._renderer=e,this._name=t,this._cubeCamera=new nh(1,10,null),this._boxMesh=new zr(new xo(5,5,5),null),this._cubemapMaterial=null,this._equirectMaterial=null}fromTexture(e,t){let s;return e.mapping===kr||e.mapping===fs?(this._cubemapMaterial===null&&(this._cubemapMaterial=zg(this._name)),s=this._cubemapMaterial,s.uniforms.flipEnvMap.value=e.isRenderTargetTexture===!1?-1:1):(this._equirectMaterial===null&&(this._equirectMaterial=Bg(this._name)),s=this._equirectMaterial),s.uniforms.envMap.value=e,this.render(t,0,s),t}render(e,t,s){const o=this._boxMesh,l=this._cubeCamera;o.material=s,l.renderTarget=e,l.activeMipmapLevel=t;const u=e.width>>t;e.viewport.set(0,0,u,u),l.update(this._renderer,o),e.viewport.set(0,0,e.width,e.height)}compileCubemapShader(){this._cubemapMaterial===null&&(this._cubemapMaterial=zg(this._name),this._compileMaterial(this._cubemapMaterial))}compileEquirectangularShader(){this._equirectMaterial===null&&(this._equirectMaterial=Bg(this._name),this._compileMaterial(this._equirectMaterial))}dispose(){this._cubemapMaterial!==null&&this._cubemapMaterial.dispose(),this._equirectMaterial!==null&&this._equirectMaterial.dispose(),this._boxMesh.geometry.dispose()}_compileMaterial(e){this._boxMesh.material=e,this._renderer.compile(this._boxMesh,this._cubeCamera.children[0])}}function gc(r,e,t){return new ih(r,{minFilter:aa,generateMipmaps:e,type:Wi,colorSpace:hc,depthBuffer:t})}function pa(r,e,t){return new ps({name:r,uniforms:e,vertexShader:gt.cube_vert,fragmentShader:t,side:Wn,blending:ta,depthTest:!1,depthWrite:!1})}function Bg(r){return pa(r+"EquirectangularToCubemap",{envMap:{value:null}},`

		varying vec3 vWorldDirection;

		uniform sampler2D envMap;

		#include <common>

		void main() {

			// Average four subpixel samples to preserve small, bright features.
			vec3 direction = normalize( vWorldDirection );
			vec3 dx = dFdx( direction ) * 0.25;
			vec3 dy = dFdy( direction ) * 0.25;

			vec3 color = textureLod( envMap, equirectUv( normalize( direction - dx - dy ) ), 0.0 ).rgb;
			color += textureLod( envMap, equirectUv( normalize( direction + dx - dy ) ), 0.0 ).rgb;
			color += textureLod( envMap, equirectUv( normalize( direction - dx + dy ) ), 0.0 ).rgb;
			color += textureLod( envMap, equirectUv( normalize( direction + dx + dy ) ), 0.0 ).rgb;
			gl_FragColor = vec4( color * 0.25, 1.0 );

		}
	`)}function zg(r){return pa(r+"CubemapToCubemap",{envMap:{value:null},flipEnvMap:{value:-1}},`

		varying vec3 vWorldDirection;

		uniform samplerCube envMap;
		uniform float flipEnvMap;

		void main() {

			gl_FragColor = vec4( textureLod( envMap, vec3( flipEnvMap * vWorldDirection.x, vWorldDirection.yz ), 0.0 ).rgb, 1.0 );

		}
	`)}const oT=256,Hg=256,lT=512;class cT{constructor(e){this._cubeMapGenerator=new d_(e,"BackgroundBlur"),this._sourceTarget=null,this._blurMaterial=null}fromTexture(e,t,s=null){const o=t*9-1,l=(o<0?Math.max(o+1,0):Math.pow(2,o))/64,u=Math.min(Math.max(Nf(6/l),16),oT),f=Math.min(2*u,Hg),p=2/f,m=2/u,g=Math.max(Math.sqrt(Math.max(l*l-m*m/3-p*p/6,0)),.25*m);s!==null&&s.width!==u&&(s.dispose(),s=null),s===null&&(s=gc(u,!1,!1),s.texture.minFilter=Vn);const x=this._getSourceTarget(e);this._blurMaterial===null&&(this._blurMaterial=uT());const _=this._blurMaterial.uniforms;return _.envMap.value=x.texture,_.falloff.value=-.5/(g*g),_.level.value=Math.log2(x.width/f),_.sourceSize.value=f,_.radius.value=u>16?Math.ceil(4*g/p):0,this._cubeMapGenerator.render(s,0,this._blurMaterial),s}dispose(){this._sourceTarget!==null&&this._sourceTarget.dispose(),this._blurMaterial!==null&&this._blurMaterial.dispose(),this._cubeMapGenerator.dispose()}_getSourceTarget(e){const t=e.image,o=e.mapping===kr||e.mapping===fs?t[0].width||t[0].image.width:t.width/8,l=Math.min(Math.max(Nf(o),Hg),lT);return this._sourceTarget!==null&&this._sourceTarget.width!==l&&(this._sourceTarget.dispose(),this._sourceTarget=null),this._sourceTarget===null&&(this._sourceTarget=gc(l,!0,!1)),this._cubeMapGenerator.fromTexture(e,this._sourceTarget),this._sourceTarget}}function uT(){return pa("BackgroundBlur",{envMap:{value:null},falloff:{value:0},level:{value:0},sourceSize:{value:0},radius:{value:0}},`

		#include <common>

		uniform samplerCube envMap;
		uniform float falloff;
		uniform float level;
		uniform int sourceSize;
		uniform int radius;

		varying vec3 vWorldDirection;

		// The texels of a cube map get smaller towards the edges of a face.
		// Taps read a coarser level there, so that they do not skip texels.
		vec3 sampleSource( vec3 tap ) {

			vec3 a = abs( tap );

			float m = max( a.x, max( a.y, a.z ) );

			return textureLod( envMap, tap, m < 1.0 ? level - 2.0 * log2( m ) : level ).rgb;

		}

		void main() {

			vec3 direction = normalize( vWorldDirection );
			float spacing = 2.0 / float( sourceSize );
			vec3 color = vec3( 0.0 );
			float weightSum = 0.0;

			if ( radius > 0 ) {

				vec3 up = abs( direction.z ) < 0.999 ? vec3( 0.0, 0.0, 1.0 ) : vec3( 1.0, 0.0, 0.0 );
				vec3 tangent = normalize( cross( up, direction ) );
				vec3 bitangent = cross( direction, tangent );

				// Weight tangent-plane taps by angular Gaussian and solid angle.
				// Uniform bounds prevent loop unrolling.
				int radius2 = radius * radius;

				for ( int i = - radius; i <= radius; i ++ ) {

					int jMax = int( sqrt( float( radius2 - i * i ) + 0.5 ) );
					float ox = float( i ) * spacing;
					vec3 row = direction + ox * tangent;

					for ( int j = 0; j <= jMax; j ++ ) {

						float oy = float( j ) * spacing;
						float r2 = ox * ox + oy * oy;
						float theta = atan( sqrt( r2 ) );
						float invR = inversesqrt( 1.0 + r2 );
						float weight = exp( falloff * theta * theta ) * invR * invR * invR;
						vec3 dy = oy * bitangent;

						color += weight * sampleSource( row + dy );
						weightSum += weight;

						// Mirrored taps share Gaussian and solid angle weights.
						if ( j > 0 ) {

							color += weight * sampleSource( row - dy );
							weightSum += weight;

						}

					}

				}

			} else {

				// Wide blurs pair every texel of the source with its antipode.
				for ( int axis = 0; axis < 3; axis ++ ) {

					for ( int y = 0; y < sourceSize; y ++ ) {

						for ( int x = 0; x < sourceSize; x ++ ) {

							vec2 st = ( vec2( float( x ), float( y ) ) + 0.5 ) * spacing - 1.0;

							vec3 d = axis == 0 ? vec3( 1.0, st ) : axis == 1 ? vec3( st.x, 1.0, st.y ) : vec3( st, 1.0 );
							float r2 = dot( d, d );
							float solidAngle = inversesqrt( r2 * r2 * r2 );
							float theta = acos( clamp( dot( direction, d * inversesqrt( r2 ) ), - 1.0, 1.0 ) );
							float weight = exp( falloff * theta * theta ) * solidAngle;

							color += weight * textureLod( envMap, d, level ).rgb;
							weightSum += weight;

							theta = PI - theta;
							weight = exp( falloff * theta * theta ) * solidAngle;

							color += weight * textureLod( envMap, - d, level ).rgb;
							weightSum += weight;

						}

					}

				}

			}

			gl_FragColor = vec4( color / weightSum, 1.0 );

		}
	`)}const He={common:{diffuse:{value:new wt(16777215)},opacity:{value:1},map:{value:null},mapTransform:{value:new dt},alphaMap:{value:null},alphaMapTransform:{value:new dt},alphaTest:{value:0}},specularmap:{specularMap:{value:null},specularMapTransform:{value:new dt}},envmap:{envMap:{value:null},envMapRotation:{value:new dt},reflectivity:{value:1},ior:{value:1.5},refractionRatio:{value:.98},dfgLUT:{value:null}},aomap:{aoMap:{value:null},aoMapIntensity:{value:1},aoMapTransform:{value:new dt}},lightmap:{lightMap:{value:null},lightMapIntensity:{value:1},lightMapTransform:{value:new dt}},bumpmap:{bumpMap:{value:null},bumpMapTransform:{value:new dt},bumpScale:{value:1}},normalmap:{normalMap:{value:null},normalMapTransform:{value:new dt},normalScale:{value:new xt(1,1)}},displacementmap:{displacementMap:{value:null},displacementMapTransform:{value:new dt},displacementScale:{value:1},displacementBias:{value:0}},emissivemap:{emissiveMap:{value:null},emissiveMapTransform:{value:new dt}},metalnessmap:{metalnessMap:{value:null},metalnessMapTransform:{value:new dt}},roughnessmap:{roughnessMap:{value:null},roughnessMapTransform:{value:new dt}},gradientmap:{gradientMap:{value:null}},fog:{fogDensity:{value:25e-5},fogNear:{value:1},fogFar:{value:2e3},fogColor:{value:new wt(16777215)}},lights:{ambientLightColor:{value:[]},sunLights:{value:[],properties:{direction:{},color:{}}},sunLightShadows:{value:[],properties:{shadowIntensity:1,shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{}}},sunShadowMatrix:{value:[]},sunShadowCascade:{value:[]},directionalLights:{value:[],properties:{direction:{},color:{}}},directionalLightShadows:{value:[],properties:{shadowIntensity:1,shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{}}},directionalShadowMatrix:{value:[]},spotLights:{value:[],properties:{color:{},position:{},direction:{},distance:{},coneCos:{},penumbraCos:{},decay:{}}},spotLightShadows:{value:[],properties:{shadowIntensity:1,shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{}}},spotLightMap:{value:[]},spotLightMatrix:{value:[]},pointLights:{value:[],properties:{color:{},position:{},decay:{},distance:{}}},pointLightShadows:{value:[],properties:{shadowIntensity:1,shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{},shadowCameraNear:{},shadowCameraFar:{}}},pointShadowMatrix:{value:[]},hemisphereLights:{value:[],properties:{direction:{},skyColor:{},groundColor:{}}},rectAreaLights:{value:[],properties:{color:{},position:{},width:{},height:{}}},ltc_1:{value:null},ltc_2:{value:null},probesSH:{value:[]},probesMin:{value:[]},probesMax:{value:[]},probesResolution:{value:[]},probesIntensity:{value:[]}},points:{diffuse:{value:new wt(16777215)},opacity:{value:1},size:{value:1},scale:{value:1},map:{value:null},alphaMap:{value:null},alphaMapTransform:{value:new dt},alphaTest:{value:0},uvTransform:{value:new dt}},sprite:{diffuse:{value:new wt(16777215)},opacity:{value:1},center:{value:new xt(.5,.5)},rotation:{value:0},map:{value:null},mapTransform:{value:new dt},alphaMap:{value:null},alphaMapTransform:{value:new dt},alphaTest:{value:0}}},Oi={basic:{uniforms:Un([He.common,He.specularmap,He.envmap,He.aomap,He.lightmap,He.fog]),vertexShader:gt.meshbasic_vert,fragmentShader:gt.meshbasic_frag},lambert:{uniforms:Un([He.common,He.specularmap,He.envmap,He.aomap,He.lightmap,He.emissivemap,He.bumpmap,He.normalmap,He.displacementmap,He.fog,He.lights,{emissive:{value:new wt(0)},envMapIntensity:{value:1}}]),vertexShader:gt.meshlambert_vert,fragmentShader:gt.meshlambert_frag},phong:{uniforms:Un([He.common,He.specularmap,He.envmap,He.aomap,He.lightmap,He.emissivemap,He.bumpmap,He.normalmap,He.displacementmap,He.fog,He.lights,{emissive:{value:new wt(0)},specular:{value:new wt(1118481)},shininess:{value:30},envMapIntensity:{value:1}}]),vertexShader:gt.meshphong_vert,fragmentShader:gt.meshphong_frag},standard:{uniforms:Un([He.common,He.envmap,He.aomap,He.lightmap,He.emissivemap,He.bumpmap,He.normalmap,He.displacementmap,He.roughnessmap,He.metalnessmap,He.fog,He.lights,{emissive:{value:new wt(0)},roughness:{value:1},metalness:{value:0},envMapIntensity:{value:1}}]),vertexShader:gt.meshphysical_vert,fragmentShader:gt.meshphysical_frag},toon:{uniforms:Un([He.common,He.aomap,He.lightmap,He.emissivemap,He.bumpmap,He.normalmap,He.displacementmap,He.gradientmap,He.fog,He.lights,{emissive:{value:new wt(0)}}]),vertexShader:gt.meshtoon_vert,fragmentShader:gt.meshtoon_frag},matcap:{uniforms:Un([He.common,He.bumpmap,He.normalmap,He.displacementmap,He.fog,{matcap:{value:null}}]),vertexShader:gt.meshmatcap_vert,fragmentShader:gt.meshmatcap_frag},points:{uniforms:Un([He.points,He.fog]),vertexShader:gt.points_vert,fragmentShader:gt.points_frag},dashed:{uniforms:Un([He.common,He.fog,{scale:{value:1},dashSize:{value:1},totalSize:{value:2}}]),vertexShader:gt.linedashed_vert,fragmentShader:gt.linedashed_frag},depth:{uniforms:Un([He.common,He.displacementmap]),vertexShader:gt.depth_vert,fragmentShader:gt.depth_frag},normal:{uniforms:Un([He.common,He.bumpmap,He.normalmap,He.displacementmap,{opacity:{value:1}}]),vertexShader:gt.meshnormal_vert,fragmentShader:gt.meshnormal_frag},sprite:{uniforms:Un([He.sprite,He.fog]),vertexShader:gt.sprite_vert,fragmentShader:gt.sprite_frag},background:{uniforms:{uvTransform:{value:new dt},t2D:{value:null},backgroundIntensity:{value:1}},vertexShader:gt.background_vert,fragmentShader:gt.background_frag},backgroundCube:{uniforms:{envMap:{value:null},backgroundBlurriness:{value:0},backgroundIntensity:{value:1},backgroundRotation:{value:new dt}},vertexShader:gt.backgroundCube_vert,fragmentShader:gt.backgroundCube_frag},cube:{uniforms:{tCube:{value:null},tFlip:{value:-1},opacity:{value:1}},vertexShader:gt.cube_vert,fragmentShader:gt.cube_frag},equirect:{uniforms:{tEquirect:{value:null}},vertexShader:gt.equirect_vert,fragmentShader:gt.equirect_frag},distance:{uniforms:Un([He.common,He.displacementmap,{referencePosition:{value:new he},nearDistance:{value:1},farDistance:{value:1e3}}]),vertexShader:gt.distance_vert,fragmentShader:gt.distance_frag},shadow:{uniforms:Un([He.lights,He.fog,{color:{value:new wt(0)},opacity:{value:1}}]),vertexShader:gt.shadow_vert,fragmentShader:gt.shadow_frag}};Oi.physical={uniforms:Un([Oi.standard.uniforms,{clearcoat:{value:0},clearcoatMap:{value:null},clearcoatMapTransform:{value:new dt},clearcoatNormalMap:{value:null},clearcoatNormalMapTransform:{value:new dt},clearcoatNormalScale:{value:new xt(1,1)},clearcoatRoughness:{value:0},clearcoatRoughnessMap:{value:null},clearcoatRoughnessMapTransform:{value:new dt},diffuseRoughness:{value:0},diffuseRoughnessMap:{value:null},diffuseRoughnessMapTransform:{value:new dt},dispersion:{value:0},retroreflectivity:{value:0},iridescence:{value:0},iridescenceMap:{value:null},iridescenceMapTransform:{value:new dt},iridescenceIOR:{value:1.3},iridescenceThicknessMinimum:{value:100},iridescenceThicknessMaximum:{value:400},iridescenceThicknessMap:{value:null},iridescenceThicknessMapTransform:{value:new dt},sheen:{value:0},sheenColor:{value:new wt(0)},sheenColorMap:{value:null},sheenColorMapTransform:{value:new dt},sheenRoughness:{value:1},sheenRoughnessMap:{value:null},sheenRoughnessMapTransform:{value:new dt},transmission:{value:0},transmissionMap:{value:null},transmissionMapTransform:{value:new dt},transmissionSamplerSize:{value:new xt},transmissionSamplerMap:{value:null},thickness:{value:0},thicknessMap:{value:null},thicknessMapTransform:{value:new dt},attenuationDistance:{value:0},attenuationColor:{value:new wt(0)},specularColor:{value:new wt(1,1,1)},specularColorMap:{value:null},specularColorMapTransform:{value:new dt},specularIntensity:{value:1},specularIntensityMap:{value:null},specularIntensityMapTransform:{value:new dt},anisotropyVector:{value:new xt},anisotropyMap:{value:null},anisotropyMapTransform:{value:new dt}}]),vertexShader:gt.meshphysical_vert,fragmentShader:gt.meshphysical_frag};const Jl={r:0,b:0,g:0},dT=new Zt,f_=new dt;f_.set(-1,0,0,0,1,0,0,0,1);function fT(r,e,t,s,o,l){const u=new wt(0);let f=o===!0?0:1,p,m,g=null,x=0,_=null,w=new WeakMap,E=null;function A(k){let N=k.isScene===!0?k.background:null;if(N&&N.isTexture){const M=N.mapping;(M===kr||M===fs||M===nc||M===ic)&&k.backgroundBlurriness>0&&N.isPMREMTexture===!1?N=S(k):N=e.get(N)}return N}function S(k){const N=k.background;let M=w.get(k);M===void 0&&(M={texture:null,version:0,blurriness:0,renderTarget:null,onTextureDispose:function(){M.texture.removeEventListener("dispose",M.onTextureDispose),M.texture=null,M.renderTarget.dispose(),M.renderTarget=null}},w.set(k,M));const C=k.backgroundBlurriness;if(M.texture!==N||M.version!==N.pmremVersion||M.blurriness!==C){const X=N.image;if(!(X&&(N.isCubeTexture===!0?X.length===6&&X.includes(void 0)===!1:X.height>0)))return null;E===null&&(E=new cT(r)),M.renderTarget=E.fromTexture(N,C,M.renderTarget),M.texture!==N&&(M.texture!==null&&M.texture.removeEventListener("dispose",M.onTextureDispose),N.addEventListener("dispose",M.onTextureDispose),M.texture=N),M.version=N.pmremVersion,M.blurriness=C}return M.renderTarget.texture}function y(k){let N=!1;const M=A(k);M===null?U(u,f):M&&M.isColor&&(U(M,1),N=!0);const C=r.xr.getEnvironmentBlendMode();C==="additive"?t.buffers.color.setClear(0,0,0,1,l):C==="alpha-blend"&&t.buffers.color.setClear(0,0,0,0,l),(r.autoClear||N)&&(t.buffers.depth.setTest(!0),t.buffers.depth.setMask(!0),t.buffers.color.setMask(!0),r.clear(r.autoClearColor,r.autoClearDepth,r.autoClearStencil))}function P(k,N){const M=A(N);M&&M.isCubeTexture?(m===void 0&&(m=new zr(new xo(1,1,1),new ps({name:"BackgroundCubeMaterial",uniforms:ca(Oi.backgroundCube.uniforms),vertexShader:Oi.backgroundCube.vertexShader,fragmentShader:Oi.backgroundCube.fragmentShader,side:Wn,depthTest:!1,depthWrite:!1,fog:!1,allowOverride:!1})),m.geometry.deleteAttribute("normal"),m.geometry.deleteAttribute("uv"),m.onBeforeRender=function(C,X,O){this.matrixWorld.copyPosition(O.matrixWorld)},Object.defineProperty(m.material,"envMap",{get:function(){return this.uniforms.envMap.value}}),s.update(m)),m.material.uniforms.envMap.value=M,m.material.uniforms.backgroundBlurriness.value=N.backgroundBlurriness,m.material.uniforms.backgroundIntensity.value=N.backgroundIntensity,m.material.uniforms.backgroundRotation.value.setFromMatrix4(dT.makeRotationFromEuler(N.backgroundRotation)).transpose(),M.isRenderTargetTexture===!1&&m.material.uniforms.backgroundRotation.value.premultiply(f_),m.material.toneMapped=Mt.getTransfer(M.colorSpace)!==Ut,(g!==M||x!==M.version||_!==r.toneMapping)&&(m.material.needsUpdate=!0,g=M,x=M.version,_=r.toneMapping),m.layers.enableAll(),k.unshift(m,m.geometry,m.material,0,0,null)):M&&M.isTexture&&(p===void 0&&(p=new zr(new Mc(2,2),new ps({name:"BackgroundMaterial",uniforms:ca(Oi.background.uniforms),vertexShader:Oi.background.vertexShader,fragmentShader:Oi.background.fragmentShader,side:ds,depthTest:!1,depthWrite:!1,fog:!1,allowOverride:!1})),p.geometry.deleteAttribute("normal"),Object.defineProperty(p.material,"map",{get:function(){return this.uniforms.t2D.value}}),s.update(p)),p.material.uniforms.t2D.value=M,p.material.uniforms.backgroundIntensity.value=N.backgroundIntensity,p.material.toneMapped=Mt.getTransfer(M.colorSpace)!==Ut,M.matrixAutoUpdate===!0&&M.updateMatrix(),p.material.uniforms.uvTransform.value.copy(M.matrix),(g!==M||x!==M.version||_!==r.toneMapping)&&(p.material.needsUpdate=!0,g=M,x=M.version,_=r.toneMapping),p.layers.enableAll(),k.unshift(p,p.geometry,p.material,0,0,null))}function U(k,N){k.getRGB(Jl,a_(r)),t.buffers.color.setClear(Jl.r,Jl.g,Jl.b,N,l)}function I(){m!==void 0&&(m.geometry.dispose(),m.material.dispose(),m=void 0),p!==void 0&&(p.geometry.dispose(),p.material.dispose(),p=void 0),w=new WeakMap,E!==null&&(E.dispose(),E=null)}return{getClearColor:function(){return u},setClearColor:function(k,N=1){u.set(k),f=N,U(u,f)},getClearAlpha:function(){return f},setClearAlpha:function(k){f=k,U(u,f)},render:y,addToRenderList:P,dispose:I}}function hT(r,e){const t=r.getParameter(r.MAX_VERTEX_ATTRIBS),s={},o=_(null);let l=o,u=!1;function f(L,W,V,Z,re){let ue=!1;const ne=x(L,Z,V,W);l!==ne&&(l=ne,m(l.object)),ue=w(L,Z,V,re),ue&&E(L,Z,V,re),re!==null&&e.update(re,r.ELEMENT_ARRAY_BUFFER),(ue||u)&&(u=!1,I(L,W,V,Z),re!==null&&r.bindBuffer(r.ELEMENT_ARRAY_BUFFER,e.get(re).buffer))}function p(){return r.createVertexArray()}function m(L){return r.bindVertexArray(L)}function g(L){return r.deleteVertexArray(L)}function x(L,W,V,Z){const re=Z.wireframe===!0;let ue=s[W.id];ue===void 0&&(ue={},s[W.id]=ue);const ne=L.isInstancedMesh===!0?L.id:0;let J=ue[ne];J===void 0&&(J={},ue[ne]=J);let $=J[V.id];$===void 0&&($={},J[V.id]=$);let B=$[re];return B===void 0&&(B=_(p()),$[re]=B),B}function _(L){const W=[],V=[],Z=[];for(let re=0;re<t;re++)W[re]=0,V[re]=0,Z[re]=0;return{geometry:null,program:null,wireframe:!1,newAttributes:W,enabledAttributes:V,attributeDivisors:Z,object:L,attributes:{},index:null}}function w(L,W,V,Z){const re=l.attributes,ue=W.attributes;let ne=0;const J=V.getAttributes();for(const $ in J)if(J[$].location>=0){const F=re[$];let ee=ue[$];if(ee===void 0&&($==="instanceMatrix"&&L.instanceMatrix&&(ee=L.instanceMatrix),$==="instanceColor"&&L.instanceColor&&(ee=L.instanceColor)),F===void 0||F.attribute!==ee||ee&&F.data!==ee.data)return!0;ne++}return l.attributesNum!==ne||l.index!==Z}function E(L,W,V,Z){const re={},ue=W.attributes;let ne=0;const J=V.getAttributes();for(const $ in J)if(J[$].location>=0){let F=ue[$];F===void 0&&($==="instanceMatrix"&&L.instanceMatrix&&(F=L.instanceMatrix),$==="instanceColor"&&L.instanceColor&&(F=L.instanceColor));const ee={};ee.attribute=F,F&&F.data&&(ee.data=F.data),re[$]=ee,ne++}l.attributes=re,l.attributesNum=ne,l.index=Z}function A(){const L=l.newAttributes;for(let W=0,V=L.length;W<V;W++)L[W]=0}function S(L){y(L,0)}function y(L,W){const V=l.newAttributes,Z=l.enabledAttributes,re=l.attributeDivisors;V[L]=1,Z[L]===0&&(r.enableVertexAttribArray(L),Z[L]=1),re[L]!==W&&(r.vertexAttribDivisor(L,W),re[L]=W)}function P(){const L=l.newAttributes,W=l.enabledAttributes;for(let V=0,Z=W.length;V<Z;V++)W[V]!==L[V]&&(r.disableVertexAttribArray(V),W[V]=0)}function U(L,W,V,Z,re,ue,ne){ne===!0?r.vertexAttribIPointer(L,W,V,re,ue):r.vertexAttribPointer(L,W,V,Z,re,ue)}function I(L,W,V,Z){A();const re=Z.attributes,ue=V.getAttributes(),ne=W.defaultAttributeValues;for(const J in ue){const $=ue[J];if($.location>=0){let B=re[J];if(B===void 0&&(J==="instanceMatrix"&&L.instanceMatrix&&(B=L.instanceMatrix),J==="instanceColor"&&L.instanceColor&&(B=L.instanceColor)),B!==void 0){const F=B.normalized,ee=B.itemSize,Ne=e.get(B);if(Ne===void 0)continue;const oe=Ne.buffer,xe=Ne.type,Te=Ne.bytesPerElement,De=xe===r.INT||xe===r.UNSIGNED_INT||B.gpuType===jf;if(B.isInterleavedBufferAttribute){const Se=B.data,ze=Se.isInterleavedBuffer===!0?Se.stride:Se.itemSize,vt=B.offset;if(Se.isInstancedInterleavedBuffer||Se.isInstancedBufferAttribute){for(let et=0;et<$.locationSize;et++)y($.location+et,Se.meshPerAttribute);L.isInstancedMesh!==!0&&Z._maxInstanceCount===void 0&&(Z._maxInstanceCount=Se.meshPerAttribute*Se.count)}else for(let et=0;et<$.locationSize;et++)S($.location+et);r.bindBuffer(r.ARRAY_BUFFER,oe);for(let et=0;et<$.locationSize;et++)U($.location+et,ee/$.locationSize,xe,F,ze*Te,(vt+ee/$.locationSize*et)*Te,De)}else{if(B.isInstancedBufferAttribute){for(let Se=0;Se<$.locationSize;Se++)y($.location+Se,B.meshPerAttribute);L.isInstancedMesh!==!0&&Z._maxInstanceCount===void 0&&(Z._maxInstanceCount=B.meshPerAttribute*B.count)}else for(let Se=0;Se<$.locationSize;Se++)S($.location+Se);r.bindBuffer(r.ARRAY_BUFFER,oe);for(let Se=0;Se<$.locationSize;Se++)U($.location+Se,ee/$.locationSize,xe,F,ee*Te,ee/$.locationSize*Se*Te,De)}}else if(ne!==void 0){const F=ne[J];if(F!==void 0)switch(F.length){case 2:r.vertexAttrib2fv($.location,F);break;case 3:r.vertexAttrib3fv($.location,F);break;case 4:r.vertexAttrib4fv($.location,F);break;default:r.vertexAttrib1fv($.location,F)}}}}P()}function k(){X();for(const L in s){const W=s[L];for(const V in W){const Z=W[V];for(const re in Z){const ue=Z[re];for(const ne in ue)g(ue[ne].object),delete ue[ne];delete Z[re]}}delete s[L]}}function N(L){if(s[L.id]===void 0)return;const W=s[L.id];for(const V in W){const Z=W[V];for(const re in Z){const ue=Z[re];for(const ne in ue)g(ue[ne].object),delete ue[ne];delete Z[re]}}delete s[L.id]}function M(L){for(const W in s){const V=s[W];for(const Z in V){const re=V[Z];if(re[L.id]===void 0)continue;const ue=re[L.id];for(const ne in ue)g(ue[ne].object),delete ue[ne];delete re[L.id]}}}function C(L){for(const W in s){const V=s[W],Z=L.isInstancedMesh===!0?L.id:0,re=V[Z];if(re!==void 0){for(const ue in re){const ne=re[ue];for(const J in ne)g(ne[J].object),delete ne[J];delete re[ue]}delete V[Z],Object.keys(V).length===0&&delete s[W]}}}function X(){O(),u=!0,l!==o&&(l=o,m(l.object))}function O(){o.geometry=null,o.program=null,o.wireframe=!1}return{setup:f,reset:X,resetDefaultState:O,dispose:k,releaseStatesOfGeometry:N,releaseStatesOfObject:C,releaseStatesOfProgram:M,initAttributes:A,enableAttribute:S,disableUnusedAttributes:P}}function pT(r,e,t){let s;function o(p){s=p}function l(p,m){r.drawArrays(s,p,m),t.update(m,s,1)}function u(p,m,g){g!==0&&(r.drawArraysInstanced(s,p,m,g),t.update(m,s,g))}function f(p,m,g){if(g===0)return;e.get("WEBGL_multi_draw").multiDrawArraysWEBGL(s,p,0,m,0,g);let _=0;for(let w=0;w<g;w++)_+=m[w];t.update(_,s,1)}this.setMode=o,this.render=l,this.renderInstances=u,this.renderMultiDraw=f}function mT(r,e,t,s){let o;function l(){if(o!==void 0)return o;if(e.has("EXT_texture_filter_anisotropic")===!0){const M=e.get("EXT_texture_filter_anisotropic");o=r.getParameter(M.MAX_TEXTURE_MAX_ANISOTROPY_EXT)}else o=0;return o}function u(M){return!(M!==Bi&&s.convert(M)!==r.getParameter(r.IMPLEMENTATION_COLOR_READ_FORMAT))}function f(M){const C=M===Wi&&(e.has("EXT_color_buffer_half_float")||e.has("EXT_color_buffer_float"));return!(M!==Qn&&M!==Si&&!C&&s.convert(M)!==r.getParameter(r.IMPLEMENTATION_COLOR_READ_TYPE))}function p(M){if(M==="highp"){if(r.getShaderPrecisionFormat(r.VERTEX_SHADER,r.HIGH_FLOAT).precision>0&&r.getShaderPrecisionFormat(r.FRAGMENT_SHADER,r.HIGH_FLOAT).precision>0)return"highp";M="mediump"}return M==="mediump"&&r.getShaderPrecisionFormat(r.VERTEX_SHADER,r.MEDIUM_FLOAT).precision>0&&r.getShaderPrecisionFormat(r.FRAGMENT_SHADER,r.MEDIUM_FLOAT).precision>0?"mediump":"lowp"}let m=t.precision!==void 0?t.precision:"highp";const g=p(m);g!==m&&(ct("WebGLRenderer:",m,"not supported, using",g,"instead."),m=g);const x=t.reversedDepthBuffer===!0&&e.has("EXT_clip_control"),_=t.logarithmicDepthBuffer===!0&&x===!1;t.reversedDepthBuffer===!0&&x===!1&&ct("WebGLRenderer: Unable to use reversed depth buffer due to missing EXT_clip_control extension. Fallback to default depth buffer."),t.logarithmicDepthBuffer===!0&&x===!0&&ct("WebGLRenderer: Logarithmic depth buffer is ignored when reversed depth buffer is enabled.");const w=r.getParameter(r.MAX_TEXTURE_IMAGE_UNITS),E=r.getParameter(r.MAX_VERTEX_TEXTURE_IMAGE_UNITS),A=r.getParameter(r.MAX_TEXTURE_SIZE),S=r.getParameter(r.MAX_CUBE_MAP_TEXTURE_SIZE),y=r.getParameter(r.MAX_VERTEX_ATTRIBS),P=r.getParameter(r.MAX_VERTEX_UNIFORM_VECTORS),U=r.getParameter(r.MAX_VARYING_VECTORS),I=r.getParameter(r.MAX_FRAGMENT_UNIFORM_VECTORS),k=r.getParameter(r.MAX_SAMPLES),N=r.getParameter(r.SAMPLES);return{isWebGL2:!0,getMaxAnisotropy:l,getMaxPrecision:p,textureFormatReadable:u,textureTypeReadable:f,precision:m,logarithmicDepthBuffer:_,reversedDepthBuffer:x,maxTextures:w,maxVertexTextures:E,maxTextureSize:A,maxCubemapSize:S,maxAttributes:y,maxVertexUniforms:P,maxVaryings:U,maxFragmentUniforms:I,maxSamples:k,samples:N}}function gT(r){const e=this;let t=null,s=0,o=!1,l=!1;const u=new Ur,f=new dt,p={value:null,needsUpdate:!1};this.uniform=p,this.numPlanes=0,this.numIntersection=0,this.init=function(x,_){const w=x.length!==0||_||s!==0||o;return o=_,s=x.length,w},this.beginShadows=function(){l=!0,g(null)},this.endShadows=function(){l=!1},this.setGlobalState=function(x,_){t=g(x,_,0)},this.setState=function(x,_,w){const E=x.clippingPlanes,A=x.clipIntersection,S=x.clipShadows,y=r.get(x);if(!o||E===null||E.length===0||l&&!S)l?g(null):m();else{const P=l?0:s,U=P*4;let I=y.clippingState||null;p.value=I,I=g(E,_,U,w);for(let k=0;k!==U;++k)I[k]=t[k];y.clippingState=I,this.numIntersection=A?this.numPlanes:0,this.numPlanes+=P}};function m(){p.value!==t&&(p.value=t,p.needsUpdate=s>0),e.numPlanes=s,e.numIntersection=0}function g(x,_,w,E){const A=x!==null?x.length:0;let S=null;if(A!==0){if(S=p.value,E!==!0||S===null){const y=w+A*4,P=_.matrixWorldInverse;f.getNormalMatrix(P),(S===null||S.length<y)&&(S=new Float32Array(y));for(let U=0,I=w;U!==A;++U,I+=4)u.copy(x[U]).applyMatrix4(P,f),u.normal.toArray(S,I),S[I+3]=u.constant}p.value=S,p.needsUpdate=!0}return e.numPlanes=A,e.numIntersection=0,S}}const Gg=256,vT=3,_T=20,h_=256,p_=16,xT=3,ST=new he,yT=new wt;class vc{constructor(e){this._renderer=e,this._cubeSize=0,this._sourceTarget=null,this._cubeMapGenerator=new d_(e,"PMREM"),this._blurMaterial=null,this._ggxMaterial=null,this._integrationMaterial=null}fromScene(e,t=0,s=.1,o=100,l={}){const{size:u=256,position:f=ST}=l,p=this._renderer;this._setSize(u);const m=this._allocateTarget(),g=this._getSourceTarget(!0);t>0&&(g.texture.mipmapsAutoUpdate=!1);const x=p.autoClear,_=p.autoClearColor,w=p.autoClearDepth,E=p.autoClearStencil,A=e.background;p.autoClear=!0,p.autoClearColor=!0,p.autoClearDepth=!0,p.autoClearStencil=!0,A===null&&(e.background=p.getClearColor(yT));const S=new nh(s,o,g);return S.position.copy(f),S.update(p,e),p.autoClear=x,p.autoClearColor=_,p.autoClearDepth=w,p.autoClearStencil=E,e.background=A,t>0&&(g.texture.mipmapsAutoUpdate=!0,this._blur(m,t)),this._applyPMREM(m),m}fromEquirectangular(e,t=null){return this._fromTexture(e,t)}fromCubemap(e,t=null){return this._fromTexture(e,t)}compileCubemapShader(){this._cubeMapGenerator.compileCubemapShader()}compileEquirectangularShader(){this._cubeMapGenerator.compileEquirectangularShader()}dispose(){this._sourceTarget!==null&&this._sourceTarget.dispose(),this._blurMaterial!==null&&this._blurMaterial.dispose(),this._ggxMaterial!==null&&this._ggxMaterial.dispose(),this._integrationMaterial!==null&&this._integrationMaterial.dispose(),this._cubeMapGenerator.dispose()}static lodToRoughness(e,t){return t>0?1-Math.sqrt(1-e/t):0}_setSize(e){this._cubeSize=Math.max(Gg,Nf(e))}_fromTexture(e,t){e.mapping===kr||e.mapping===fs?this._setSize(e.image.length===0?Gg:e.image[0].width||e.image[0].image.width):this._setSize(e.image.width/4);const s=t||this._allocateTarget();return this._cubeMapGenerator.fromTexture(e,this._getSourceTarget()),this._applyPMREM(s),s}_allocateTarget(){const e=this._cubeSize,t=gc(e,!1,!1),s=Math.log2(e)-vT;for(let o=0;o<=s;o++)t.texture.mipmaps.push({width:e>>o,height:e>>o});return t.texture.name="PMREM",t.texture.isPMREMTexture=!0,t}_getSourceTarget(e=!1){const t=this._cubeSize,s=this._sourceTarget;return(s===null||s.width!==t||e&&s.depthBuffer===!1)&&(s!==null&&s.dispose(),this._sourceTarget=gc(t,!0,e)),this._sourceTarget}_applyPMREM(e){this._ggxMaterial===null&&(this._ggxMaterial=MT(),this._integrationMaterial=ET());const t=this._cubeSize,s=e.texture.mipmaps.length-1,o=this._ggxMaterial.uniforms;o.envMap.value=this._sourceTarget.texture;const l=this._integrationMaterial.uniforms;l.envMap.value=this._sourceTarget.texture,l.sourceLod.value=Math.log2(t/p_);for(let u=0;u<=s;u++){const f=vc.lodToRoughness(u,s);if(u>s-xT)l.roughness.value=f,this._cubeMapGenerator.render(e,u,this._integrationMaterial);else{const p=f>0?Math.log2(t)+.5*Math.log2(6/(h_*Math.pow(f,4)))+.5:0;o.roughness.value=f,o.lodBias.value=p,this._cubeMapGenerator.render(e,u,this._ggxMaterial)}}}_blur(e,t){this._blurMaterial===null&&(this._blurMaterial=wT());const s=this._blurMaterial,o=s.uniforms,l=this._sourceTarget;o.sigma.value=Math.min(t,Math.PI)/Math.SQRT2,o.envMap.value=l.texture,this._cubeMapGenerator.render(e,0,s),o.envMap.value=e.texture,this._cubeMapGenerator.render(l,0,s)}}function MT(){return pa("PMREMGGXConvolution",{envMap:{value:null},roughness:{value:0},lodBias:{value:0}},`

		#define GGX_SAMPLES ${h_}u

		varying vec3 vWorldDirection;

		uniform samplerCube envMap;
		uniform float roughness;
		uniform float lodBias;

		#include <common>

		// Van der Corput radical inverse
		float radicalInverse_VdC( uint bits ) {

			bits = ( bits << 16u ) | ( bits >> 16u );
			bits = ( ( bits & 0x55555555u ) << 1u ) | ( ( bits & 0xAAAAAAAAu ) >> 1u );
			bits = ( ( bits & 0x33333333u ) << 2u ) | ( ( bits & 0xCCCCCCCCu ) >> 2u );
			bits = ( ( bits & 0x0F0F0F0Fu ) << 4u ) | ( ( bits & 0xF0F0F0F0u ) >> 4u );
			bits = ( ( bits & 0x00FF00FFu ) << 8u ) | ( ( bits & 0xFF00FF00u ) >> 8u );
			return float( bits ) * 2.3283064365386963e-10; // / 0x100000000

		}

		// Hammersley sequence
		vec2 hammersley( uint i, uint N ) {

			return vec2( float( i ) / float( N ), radicalInverse_VdC( i ) );

		}

		void main() {

			vec3 N = normalize( vWorldDirection );

			// For very low roughness, just sample the environment directly
			if ( roughness < 0.001 ) {

				gl_FragColor = vec4( textureLod( envMap, N, 0.0 ).rgb, 1.0 );
				return;

			}

			float alpha = roughness * roughness;
			float alpha2 = alpha * alpha;

			// Tangent space basis for VNDF sampling
			vec3 up = abs( N.z ) < 0.999 ? vec3( 0.0, 0.0, 1.0 ) : vec3( 1.0, 0.0, 0.0 );
			vec3 tangent = normalize( cross( up, N ) );
			vec3 bitangent = cross( N, tangent );

			vec3 prefilteredColor = vec3( 0.0 );
			float totalWeight = 0.0;

			for ( uint i = 0u; i < GGX_SAMPLES; i ++ ) {

				vec2 Xi = hammersley( i, GGX_SAMPLES );

				// With V = N, sample the reflected direction directly.
				float invQ = 1.0 / ( 1.0 - Xi.x + alpha2 * Xi.x );
				float NdotL = ( 1.0 - Xi.x - alpha2 * Xi.x ) * invQ;

				if ( NdotL > 0.0 ) {

					float phi = 2.0 * PI * Xi.y;
					float sinTheta = 2.0 * alpha * sqrt( Xi.x * ( 1.0 - Xi.x ) ) * invQ;
					vec3 L = N * NdotL + ( tangent * cos( phi ) + bitangent * sin( phi ) ) * sinTheta;

					// Match the source mip to the sample's solid angle. The terms
					// independent of the sample are precomputed in lodBias.
					float d = alpha2 * invQ;
					float lod = max( log2( d ) + lodBias, 0.0 );

					// Weight by NdotL for the split-sum approximation
					prefilteredColor += textureLod( envMap, L, lod ).rgb * NdotL;
					totalWeight += NdotL;

				}

			}

			gl_FragColor = vec4( prefilteredColor / totalWeight, 1.0 );

		}
	`)}function ET(){return pa("PMREMGGXIntegration",{envMap:{value:null},roughness:{value:0},sourceLod:{value:0},sourceSize:{value:p_}},`

		varying vec3 vWorldDirection;

		uniform samplerCube envMap;
		uniform float roughness;
		uniform float sourceLod;
		uniform int sourceSize;

		void main() {

			vec3 N = normalize( vWorldDirection );

			float alpha = roughness * roughness;
			float alpha2 = alpha * alpha;

			float texelSize = 2.0 / float( sourceSize );

			vec3 prefilteredColor = vec3( 0.0 );
			float totalWeight = 0.0;

			// Pair opposite texels: only the one in N's hemisphere contributes.
			for ( int face = 0; face < 3; face ++ ) {

				for ( int y = 0; y < sourceSize; y ++ ) {

					for ( int x = 0; x < sourceSize; x ++ ) {

						vec2 uv = ( vec2( x, y ) + 0.5 ) * texelSize - 1.0;
						vec3 texelDirection = face == 0 ? vec3( 1.0, uv ) : ( face == 1 ? vec3( uv.x, 1.0, uv.y ) : vec3( uv, 1.0 ) );

						float invDistance = inversesqrt( 1.0 + dot( uv, uv ) );
						float NdotL = dot( N, texelDirection );
						texelDirection *= NdotL < 0.0 ? - 1.0 : 1.0;
						NdotL = abs( NdotL ) * invDistance;

						// With V = N, NdotH squared is ( 1 + NdotL ) / 2. Common factors
						// in the GGX distribution and texel solid angle cancel when normalized.
						float d = 1.0 + alpha2 + ( alpha2 - 1.0 ) * NdotL;
						float weight = NdotL * invDistance * invDistance * invDistance / ( d * d );

						prefilteredColor += textureLod( envMap, texelDirection, sourceLod ).rgb * weight;
						totalWeight += weight;

					}

				}

			}

			gl_FragColor = vec4( prefilteredColor / totalWeight, 1.0 );

		}
	`)}function wT(){return pa("PMREMSphericalGaussianBlur",{envMap:{value:null},sigma:{value:0}},`

		#define SAMPLES ${_T}
		#define GOLDEN_ANGLE 2.39996322973

		varying vec3 vWorldDirection;

		uniform samplerCube envMap;
		uniform float sigma;

		#include <common>

		void main() {

			vec3 outputDirection = normalize( vWorldDirection );

			vec3 up = abs( outputDirection.z ) < 0.999 ? vec3( 0.0, 0.0, 1.0 ) : vec3( 1.0, 0.0, 0.0 );
			vec3 tangent = normalize( cross( up, outputDirection ) );
			vec3 bitangent = cross( outputDirection, tangent );

			// Truncate the kernel at three standard deviations or at the antipode.
			float thetaMax = min( 3.0 * sigma, PI );
			float truncation = 1.0 - exp( - 0.5 * thetaMax * thetaMax / ( sigma * sigma ) );

			vec3 accumColor = vec3( 0.0 );
			float accumWeight = 0.0;

			for ( int i = 0; i < SAMPLES; i ++ ) {

				// Stratified inverse-CDF sampling of the Gaussian, placed on a golden-angle spiral.
				float stratum = ( float( i ) + 0.5 ) / float( SAMPLES );
				float theta = sigma * sqrt( - 2.0 * log( 1.0 - stratum * truncation ) );
				float phi = float( i ) * GOLDEN_ANGLE;

				vec3 offset = cos( phi ) * tangent + sin( phi ) * bitangent;
				vec3 sampleDirection = cos( theta ) * outputDirection + sin( theta ) * offset;

				// Correct the planar sample density to solid angle.
				float weight = sin( theta ) / theta;

				accumColor += weight * textureLod( envMap, sampleDirection, 0.0 ).rgb;
				accumWeight += weight;

			}

			gl_FragColor = vec4( accumColor / accumWeight, 1.0 );

		}
	`)}function TT(r){let e=new WeakMap,t=new WeakMap,s=null;function o(_,w=!1){return _==null?null:w?u(_):l(_)}function l(_){if(_&&_.isTexture){const w=_.mapping;if(w===nc||w===ic)if(e.has(_)){const E=e.get(_).texture;return f(E,_.mapping)}else{const E=_.image;if(E&&E.height>0){const A=new ih(E.height);return A.fromEquirectangularTexture(r,_),e.set(_,A),_.addEventListener("dispose",m),f(A.texture,_.mapping)}else return null}}return _}function u(_){if(_&&_.isTexture&&_.isPMREMTexture!==!0){const w=_.mapping,E=w===nc||w===ic,A=w===kr||w===fs;if(E||A){let S=t.get(_);const y=S!==void 0?S.texture.pmremVersion:0;if(_.isRenderTargetTexture&&_.pmremVersion!==y)return s===null&&(s=new vc(r)),S=E?s.fromEquirectangular(_,S):s.fromCubemap(_,S),S.texture.pmremVersion=_.pmremVersion,t.set(_,S),S.texture;if(S!==void 0)return S.texture;{const P=_.image;return E&&P&&P.height>0||A&&P&&p(P)?(s===null&&(s=new vc(r)),S=E?s.fromEquirectangular(_):s.fromCubemap(_),S.texture.pmremVersion=_.pmremVersion,t.set(_,S),_.addEventListener("dispose",g),S.texture):null}}}return _}function f(_,w){return w===nc?_.mapping=kr:w===ic&&(_.mapping=fs),_}function p(_){let w=0;const E=6;for(let A=0;A<E;A++)_[A]!==void 0&&w++;return w===E}function m(_){const w=_.target;w.removeEventListener("dispose",m);const E=e.get(w);E!==void 0&&(e.delete(w),E.dispose())}function g(_){const w=_.target;w.removeEventListener("dispose",g);const E=t.get(w);E!==void 0&&(t.delete(w),E.dispose())}function x(){e=new WeakMap,t=new WeakMap,s!==null&&(s.dispose(),s=null)}return{get:o,dispose:x}}function bT(r){const e={};function t(s){if(e[s]!==void 0)return e[s];const o=r.getExtension(s);return e[s]=o,o}return{has:function(s){return t(s)!==null},init:function(){t("EXT_color_buffer_float"),t("WEBGL_clip_cull_distance"),t("OES_texture_float_linear"),t("EXT_color_buffer_half_float"),t("WEBGL_multisampled_render_to_texture"),t("WEBGL_render_shared_exponent")},get:function(s){const o=t(s);return o===null&&or("WebGLRenderer: "+s+" extension not supported."),o}}}function AT(r,e,t,s){const o={},l=new WeakMap,u=new FinalizationRegistry(E=>delete o[E]);function f(E){p(E.target)}function p(E){E.index!==null&&e.remove(E.index);for(const S in E.attributes)e.remove(E.attributes[S]);E.removeEventListener("dispose",f),delete o[E.id],u.unregister(E);const A=l.get(E);A&&(e.remove(A),l.delete(E)),s.releaseStatesOfGeometry(E),E.isInstancedBufferGeometry===!0&&delete E._maxInstanceCount,t.memory.geometries--}function m(E,A){return o[A.id]!==void 0||(A.addEventListener("dispose",f),o[A.id]=new WeakRef(A),u.register(A,A.id,A),t.memory.geometries++),A}function g(E){const A=E.attributes;for(const S in A)e.update(A[S],r.ARRAY_BUFFER)}function x(E){const A=E.index,S=E.attributes.position;let y=0;if(S===void 0)return;const P=A!==null?A.count:S.count-1,U=S.count>=65535?n_:t_,I=new U(Math.ceil(P/3)*6,1),k=I.array;if(A!==null){const M=A.array;y=A.version;for(let C=0,X=0;C<P;C+=3){const O=M[C+0],L=M[C+1],W=M[C+2];k[X++]=O,k[X++]=L,k[X++]=L,k[X++]=W,k[X++]=W,k[X++]=O}}else{y=S.version;for(let M=0,C=0;M<P;M+=3){const X=M+0,O=M+1,L=M+2;k[C++]=X,k[C++]=O,k[C++]=O,k[C++]=L,k[C++]=L,k[C++]=X}}I.version=y;const N=l.get(E);N&&e.remove(N),l.set(E,I)}function _(E){const A=l.get(E);if(A){const S=E.index;S!==null&&A.version<S.version&&x(E)}else x(E);return l.get(E)}function w(){for(const E in o){const A=o[E].deref();A!==void 0&&p(A)}}return{get:m,update:g,getWireframeAttribute:_,dispose:w}}function RT(r,e,t){let s;function o(x){s=x}let l,u;function f(x){l=x.type,u=x.bytesPerElement}function p(x,_){r.drawElements(s,_,l,x*u),t.update(_,s,1)}function m(x,_,w){w!==0&&(r.drawElementsInstanced(s,_,l,x*u,w),t.update(_,s,w))}function g(x,_,w){if(w===0)return;e.get("WEBGL_multi_draw").multiDrawElementsWEBGL(s,_,0,l,x,0,w);let A=0;for(let S=0;S<w;S++)A+=_[S];t.update(A,s,1)}this.setMode=o,this.setIndex=f,this.render=p,this.renderInstances=m,this.renderMultiDraw=g}function CT(r){const e={geometries:0,textures:0},t={frame:0,calls:0,triangles:0,points:0,lines:0};function s(l,u,f){switch(t.calls++,u){case r.TRIANGLES:t.triangles+=f*(l/3);break;case r.LINES:t.lines+=f*(l/2);break;case r.LINE_STRIP:t.lines+=f*(l-1);break;case r.LINE_LOOP:t.lines+=f*l;break;case r.POINTS:t.points+=f*l;break;default:Nt("WebGLInfo: Unknown draw mode:",u);break}}function o(){t.calls=0,t.triangles=0,t.points=0,t.lines=0}return{memory:e,render:t,programs:null,autoReset:!0,reset:o,update:s}}function NT(r,e,t){const s=new WeakMap,o=new Wt;function l(u,f,p){const m=u.morphTargetInfluences,g=f.morphAttributes.position||f.morphAttributes.normal||f.morphAttributes.color,x=g!==void 0?g.length:0;let _=s.get(f);if(_===void 0||_.count!==x){let X=function(){M.dispose(),s.delete(f),f.removeEventListener("dispose",X)};_!==void 0&&_.texture.dispose();const w=f.morphAttributes.position!==void 0,E=f.morphAttributes.normal!==void 0,A=f.morphAttributes.color!==void 0,S=f.morphAttributes.position||[],y=f.morphAttributes.normal||[],P=f.morphAttributes.color||[];let U=0;w===!0&&(U=1),E===!0&&(U=2),A===!0&&(U=3);let I=f.attributes.position.count*U,k=1;I>e.maxTextureSize&&(k=Math.ceil(I/e.maxTextureSize),I=e.maxTextureSize);const N=new Float32Array(I*k*4*x),M=new Jv(N,I,k,x);M.type=Si,M.needsUpdate=!0;const C=U*4;for(let O=0;O<x;O++){const L=S[O],W=y[O],V=P[O],Z=I*k*4*O;for(let re=0;re<L.count;re++){const ue=re*C;w===!0&&(o.fromBufferAttribute(L,re),N[Z+ue+0]=o.x,N[Z+ue+1]=o.y,N[Z+ue+2]=o.z,N[Z+ue+3]=0),E===!0&&(o.fromBufferAttribute(W,re),N[Z+ue+4]=o.x,N[Z+ue+5]=o.y,N[Z+ue+6]=o.z,N[Z+ue+7]=0),A===!0&&(o.fromBufferAttribute(V,re),N[Z+ue+8]=o.x,N[Z+ue+9]=o.y,N[Z+ue+10]=o.z,N[Z+ue+11]=V.itemSize===4?o.w:1)}}_={count:x,texture:M,size:new xt(I,k)},s.set(f,_),f.addEventListener("dispose",X)}if(u.isInstancedMesh===!0&&u.morphTexture!==null)p.getUniforms().setValue(r,"morphTexture",u.morphTexture,t);else{let w=0;for(let A=0;A<m.length;A++)w+=m[A];const E=f.morphTargetsRelative?1:1-w;p.getUniforms().setValue(r,"morphTargetBaseInfluence",E),p.getUniforms().setValue(r,"morphTargetInfluences",m)}p.getUniforms().setValue(r,"morphTargetsTexture",_.texture,t),p.getUniforms().setValue(r,"morphTargetsTextureSize",_.size)}return{update:l}}function PT(r,e,t,s,o){let l=new WeakMap;function u(m){const g=o.render.frame,x=m.geometry,_=e.get(m,x);if(l.get(_)!==g&&(e.update(_),l.set(_,g)),m.isInstancedMesh&&(m.hasEventListener("dispose",p)===!1&&m.addEventListener("dispose",p),l.get(m)!==g&&(t.update(m.instanceMatrix,r.ARRAY_BUFFER),m.instanceColor!==null&&t.update(m.instanceColor,r.ARRAY_BUFFER),l.set(m,g))),m.isSkinnedMesh){const w=m.skeleton;l.get(w)!==g&&(w.update(),l.set(w,g))}return _}function f(){l=new WeakMap}function p(m){const g=m.target;g.removeEventListener("dispose",p),s.releaseStatesOfObject(g),t.remove(g.instanceMatrix),g.instanceColor!==null&&t.remove(g.instanceColor)}return{update:u,dispose:f}}const LT={[Dv]:"LINEAR_TONE_MAPPING",[Iv]:"REINHARD_TONE_MAPPING",[Uv]:"CINEON_TONE_MAPPING",[Fv]:"ACES_FILMIC_TONE_MAPPING",[kv]:"AGX_TONE_MAPPING",[Bv]:"NEUTRAL_TONE_MAPPING",[Ov]:"CUSTOM_TONE_MAPPING"};function DT(r,e,t,s,o,l){const u=new Hi(e,t,{type:r,depthBuffer:o,stencilBuffer:l,samples:s?4:0,storeMultisampledDepthBuffer:!1,storeMultisampledStencilBuffer:!1,resolveDepthBuffer:!1,resolveStencilBuffer:!1});let f=null,p=null,m=null;const g=new fr;g.setAttribute("position",new wi([-1,3,0,-1,-1,0,3,-1,0],3)),g.setAttribute("uv",new wi([0,2,0,0,2,0],2));const x=new hM({uniforms:{tDiffuse:{value:null}},vertexShader:`
			precision highp float;

			uniform mat4 modelViewMatrix;
			uniform mat4 projectionMatrix;

			attribute vec3 position;
			attribute vec2 uv;

			varying vec2 vUv;

			void main() {
				vUv = uv;
				gl_Position = projectionMatrix * modelViewMatrix * vec4( position, 1.0 );
			}`,fragmentShader:`
			precision highp float;

			uniform sampler2D tDiffuse;

			varying vec2 vUv;

			#include <tonemapping_pars_fragment>
			#include <colorspace_pars_fragment>

			void main() {
				gl_FragColor = texture2D( tDiffuse, vUv );

				#ifdef LINEAR_TONE_MAPPING
					gl_FragColor.rgb = LinearToneMapping( gl_FragColor.rgb );
				#elif defined( REINHARD_TONE_MAPPING )
					gl_FragColor.rgb = ReinhardToneMapping( gl_FragColor.rgb );
				#elif defined( CINEON_TONE_MAPPING )
					gl_FragColor.rgb = CineonToneMapping( gl_FragColor.rgb );
				#elif defined( ACES_FILMIC_TONE_MAPPING )
					gl_FragColor.rgb = ACESFilmicToneMapping( gl_FragColor.rgb );
				#elif defined( AGX_TONE_MAPPING )
					gl_FragColor.rgb = AgXToneMapping( gl_FragColor.rgb );
				#elif defined( NEUTRAL_TONE_MAPPING )
					gl_FragColor.rgb = NeutralToneMapping( gl_FragColor.rgb );
				#elif defined( CUSTOM_TONE_MAPPING )
					gl_FragColor.rgb = CustomToneMapping( gl_FragColor.rgb );
				#endif

				#ifdef SRGB_TRANSFER
					gl_FragColor = sRGBTransferOETF( gl_FragColor );
				#endif
			}`,depthTest:!1,depthWrite:!1}),_=new zr(g,x),w=new c_(-1,1,1,-1,0,1);let E=null,A=null,S=!1,y,P=null,U=[],I=!1,k=performance.now();this.setSize=function(N,M){u.setSize(N,M),f!==null&&f.setSize(N,M),p!==null&&p.setSize(N,M);for(let C=0;C<U.length;C++){const X=U[C];X.setSize&&X.setSize(N,M)}},this.setEffects=function(N){U=N,I=U.length>0&&U[0].isRenderPass===!0;const M=u.width,C=u.height;U.length>0&&f===null&&(f=new Hi(M,C,{type:Wi,depthBuffer:!1,stencilBuffer:!1}),p=new Hi(M,C,{type:Wi,depthBuffer:!1,stencilBuffer:!1}));const X=o===!0&&U.some(O=>O.needsDepthTexture===!0);X!==(u.depthTexture!==null)&&(X===!0&&m===null&&(m=new la(M,C),l===!0&&(m.format=sr,m.type=oa)),u.dispose(),u.depthTexture=X?m:null,u.resolveDepthBuffer=X,u.storeMultisampledDepthBuffer=X);for(let O=0;O<U.length;O++){const L=U[O];L.setSize&&L.setSize(M,C),X&&L.needsDepthTexture===!0&&L.setDepthTexture&&L.setDepthTexture(m)}},this.begin=function(N,M){if(S||N.toneMapping===lr&&U.length===0)return!1;if(P=M,M!==null){const C=M.width,X=M.height;(u.width!==C||u.height!==X)&&this.setSize(C,X)}return I===!1&&N.setRenderTarget(u),y=N.toneMapping,N.toneMapping=lr,!0},this.hasRenderPass=function(){return I},this.end=function(N){N.toneMapping=y,S=!0;const M=performance.now(),C=(M-k)/1e3;k=M;let X=u,O=f;for(let L=0;L<U.length;L++){const W=U[L];W.enabled!==!1&&(W.render(N,O,X,C),W.needsSwap!==!1&&(X=O,O=O===f?p:f))}if(E!==N.outputColorSpace||A!==N.toneMapping){E=N.outputColorSpace,A=N.toneMapping,x.defines={},Mt.getTransfer(E)===Ut&&(x.defines.SRGB_TRANSFER="");const L=LT[A];L&&(x.defines[L]=""),x.needsUpdate=!0}x.uniforms.tDiffuse.value=X.texture,N.setRenderTarget(P),N.render(_,w),P=null,S=!1},this.isCompositing=function(){return S},this.dispose=function(){u.dispose(),f!==null&&f.dispose(),p!==null&&p.dispose(),m!==null&&m.dispose(),g.dispose(),x.dispose()}}const m_=new Fn,g_=new la(1,1),v_=new r_(1),__=new Jv,x_=new Gy,S_=new i_,Vg=[],Wg=[],jg=new Float32Array(16),Xg=new Float32Array(9),$g=new Float32Array(4);function ma(r,e,t){const s=r[0];if(s<=0||s>0)return r;const o=e*t;let l=Vg[o];if(l===void 0&&(l=new Float32Array(o),Vg[o]=l),e!==0){s.toArray(l,0);for(let u=1,f=0;u!==e;++u)f+=t,r[u].toArray(l,f)}return l}function pn(r,e){if(r.length!==e.length)return!1;for(let t=0,s=r.length;t<s;t++)if(r[t]!==e[t])return!1;return!0}function mn(r,e){for(let t=0,s=e.length;t<s;t++)r[t]=e[t]}function Ec(r,e){let t=Wg[e];t===void 0&&(t=new Int32Array(e),Wg[e]=t);for(let s=0;s!==e;++s)t[s]=r.allocateTextureUnit();return t}function IT(r,e){const t=this.cache;t[0]!==e&&(r.uniform1f(this.addr,e),t[0]=e)}function UT(r,e){const t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y)&&(r.uniform2f(this.addr,e.x,e.y),t[0]=e.x,t[1]=e.y);else{if(pn(t,e))return;r.uniform2fv(this.addr,e),mn(t,e)}}function FT(r,e){const t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y||t[2]!==e.z)&&(r.uniform3f(this.addr,e.x,e.y,e.z),t[0]=e.x,t[1]=e.y,t[2]=e.z);else if(e.r!==void 0)(t[0]!==e.r||t[1]!==e.g||t[2]!==e.b)&&(r.uniform3f(this.addr,e.r,e.g,e.b),t[0]=e.r,t[1]=e.g,t[2]=e.b);else{if(pn(t,e))return;r.uniform3fv(this.addr,e),mn(t,e)}}function OT(r,e){const t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y||t[2]!==e.z||t[3]!==e.w)&&(r.uniform4f(this.addr,e.x,e.y,e.z,e.w),t[0]=e.x,t[1]=e.y,t[2]=e.z,t[3]=e.w);else{if(pn(t,e))return;r.uniform4fv(this.addr,e),mn(t,e)}}function kT(r,e){const t=this.cache,s=e.elements;if(s===void 0){if(pn(t,e))return;r.uniformMatrix2fv(this.addr,!1,e),mn(t,e)}else{if(pn(t,s))return;$g.set(s),r.uniformMatrix2fv(this.addr,!1,$g),mn(t,s)}}function BT(r,e){const t=this.cache,s=e.elements;if(s===void 0){if(pn(t,e))return;r.uniformMatrix3fv(this.addr,!1,e),mn(t,e)}else{if(pn(t,s))return;Xg.set(s),r.uniformMatrix3fv(this.addr,!1,Xg),mn(t,s)}}function zT(r,e){const t=this.cache,s=e.elements;if(s===void 0){if(pn(t,e))return;r.uniformMatrix4fv(this.addr,!1,e),mn(t,e)}else{if(pn(t,s))return;jg.set(s),r.uniformMatrix4fv(this.addr,!1,jg),mn(t,s)}}function HT(r,e){const t=this.cache;e=Number(e),t[0]!==e&&(r.uniform1i(this.addr,e),t[0]=e)}function GT(r,e){const t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y)&&(r.uniform2i(this.addr,e.x,e.y),t[0]=e.x,t[1]=e.y);else{if(pn(t,e))return;r.uniform2iv(this.addr,e),mn(t,e)}}function VT(r,e){const t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y||t[2]!==e.z)&&(r.uniform3i(this.addr,e.x,e.y,e.z),t[0]=e.x,t[1]=e.y,t[2]=e.z);else{if(pn(t,e))return;r.uniform3iv(this.addr,e),mn(t,e)}}function WT(r,e){const t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y||t[2]!==e.z||t[3]!==e.w)&&(r.uniform4i(this.addr,e.x,e.y,e.z,e.w),t[0]=e.x,t[1]=e.y,t[2]=e.z,t[3]=e.w);else{if(pn(t,e))return;r.uniform4iv(this.addr,e),mn(t,e)}}function jT(r,e){const t=this.cache;t[0]!==e&&(r.uniform1ui(this.addr,e),t[0]=e)}function XT(r,e){const t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y)&&(r.uniform2ui(this.addr,e.x,e.y),t[0]=e.x,t[1]=e.y);else{if(pn(t,e))return;r.uniform2uiv(this.addr,e),mn(t,e)}}function $T(r,e){const t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y||t[2]!==e.z)&&(r.uniform3ui(this.addr,e.x,e.y,e.z),t[0]=e.x,t[1]=e.y,t[2]=e.z);else{if(pn(t,e))return;r.uniform3uiv(this.addr,e),mn(t,e)}}function qT(r,e){const t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y||t[2]!==e.z||t[3]!==e.w)&&(r.uniform4ui(this.addr,e.x,e.y,e.z,e.w),t[0]=e.x,t[1]=e.y,t[2]=e.z,t[3]=e.w);else{if(pn(t,e))return;r.uniform4uiv(this.addr,e),mn(t,e)}}function wc(r){return r.version===0&&(r.compareFunction=Kv,r.needsUpdate=!0),r}function YT(r,e,t){const s=this.cache,o=t.allocateTextureUnit();s[0]!==o&&(r.uniform1i(this.addr,o),s[0]=o);let l;this.type===r.SAMPLER_2D_SHADOW?l=wc(g_):l=m_,t.setTexture2D(e||l,o)}function KT(r,e,t){const s=this.cache,o=t.allocateTextureUnit();s[0]!==o&&(r.uniform1i(this.addr,o),s[0]=o),t.setTexture3D(e||x_,o)}function ZT(r,e,t){const s=this.cache,o=t.allocateTextureUnit();s[0]!==o&&(r.uniform1i(this.addr,o),s[0]=o);let l;this.type===r.SAMPLER_CUBE_SHADOW?l=wc(v_):l=S_,t.setTextureCube(e||l,o)}function JT(r,e,t){const s=this.cache,o=t.allocateTextureUnit();s[0]!==o&&(r.uniform1i(this.addr,o),s[0]=o),t.setTexture2DArray(e||__,o)}function QT(r){switch(r){case 5126:return IT;case 35664:return UT;case 35665:return FT;case 35666:return OT;case 35674:return kT;case 35675:return BT;case 35676:return zT;case 5124:case 35670:return HT;case 35667:case 35671:return GT;case 35668:case 35672:return VT;case 35669:case 35673:return WT;case 5125:return jT;case 36294:return XT;case 36295:return $T;case 36296:return qT;case 35678:case 36198:case 36298:case 36306:case 35682:return YT;case 35679:case 36299:case 36307:return KT;case 35680:case 36300:case 36308:case 36293:return ZT;case 36289:case 36303:case 36311:case 36292:return JT}}function eb(r,e){r.uniform1fv(this.addr,e)}function tb(r,e){const t=ma(e,this.size,2);r.uniform2fv(this.addr,t)}function nb(r,e){const t=ma(e,this.size,3);r.uniform3fv(this.addr,t)}function ib(r,e){const t=ma(e,this.size,4);r.uniform4fv(this.addr,t)}function rb(r,e){const t=ma(e,this.size,4);r.uniformMatrix2fv(this.addr,!1,t)}function sb(r,e){const t=ma(e,this.size,9);r.uniformMatrix3fv(this.addr,!1,t)}function ab(r,e){const t=ma(e,this.size,16);r.uniformMatrix4fv(this.addr,!1,t)}function ob(r,e){r.uniform1iv(this.addr,e)}function lb(r,e){r.uniform2iv(this.addr,e)}function cb(r,e){r.uniform3iv(this.addr,e)}function ub(r,e){r.uniform4iv(this.addr,e)}function db(r,e){r.uniform1uiv(this.addr,e)}function fb(r,e){r.uniform2uiv(this.addr,e)}function hb(r,e){r.uniform3uiv(this.addr,e)}function pb(r,e){r.uniform4uiv(this.addr,e)}function mb(r,e,t){const s=this.cache,o=e.length,l=Ec(t,o);pn(s,l)||(r.uniform1iv(this.addr,l),mn(s,l));let u;this.type===r.SAMPLER_2D_SHADOW?u=wc(g_):u=m_;for(let f=0;f!==o;++f)t.setTexture2D(e[f]||u,l[f])}function gb(r,e,t){const s=this.cache,o=e.length,l=Ec(t,o);pn(s,l)||(r.uniform1iv(this.addr,l),mn(s,l));for(let u=0;u!==o;++u)t.setTexture3D(e[u]||x_,l[u])}function vb(r,e,t){const s=this.cache,o=e.length,l=Ec(t,o);pn(s,l)||(r.uniform1iv(this.addr,l),mn(s,l));let u;this.type===r.SAMPLER_CUBE_SHADOW?u=wc(v_):u=S_;for(let f=0;f!==o;++f)t.setTextureCube(e[f]||u,l[f])}function _b(r,e,t){const s=this.cache,o=e.length,l=Ec(t,o);pn(s,l)||(r.uniform1iv(this.addr,l),mn(s,l));for(let u=0;u!==o;++u)t.setTexture2DArray(e[u]||__,l[u])}function xb(r){switch(r){case 5126:return eb;case 35664:return tb;case 35665:return nb;case 35666:return ib;case 35674:return rb;case 35675:return sb;case 35676:return ab;case 5124:case 35670:return ob;case 35667:case 35671:return lb;case 35668:case 35672:return cb;case 35669:case 35673:return ub;case 5125:return db;case 36294:return fb;case 36295:return hb;case 36296:return pb;case 35678:case 36198:case 36298:case 36306:case 35682:return mb;case 35679:case 36299:case 36307:return gb;case 35680:case 36300:case 36308:case 36293:return vb;case 36289:case 36303:case 36311:case 36292:return _b}}class Sb{constructor(e,t,s){this.id=e,this.addr=s,this.cache=[],this.type=t.type,this.setValue=QT(t.type)}}class yb{constructor(e,t,s){this.id=e,this.addr=s,this.cache=[],this.type=t.type,this.size=t.size,this.setValue=xb(t.type)}}class Mb{constructor(e){this.id=e,this.seq=[],this.map={}}setValue(e,t,s){const o=this.seq;for(let l=0,u=o.length;l!==u;++l){const f=o[l];f.setValue(e,t[f.id],s)}}}const Dd=/(\w+)(\])?(\[|\.)?/g;function qg(r,e){r.seq.push(e),r.map[e.id]=e}function Eb(r,e,t){const s=r.name,o=s.length;for(Dd.lastIndex=0;;){const l=Dd.exec(s),u=Dd.lastIndex;let f=l[1];const p=l[2]==="]",m=l[3];if(p&&(f=f|0),m===void 0||m==="["&&u+2===o){qg(t,m===void 0?new Sb(f,r,e):new yb(f,r,e));break}else{let x=t.map[f];x===void 0&&(x=new Mb(f),qg(t,x)),t=x}}}class lc{constructor(e,t){this.seq=[],this.map={};const s=e.getProgramParameter(t,e.ACTIVE_UNIFORMS);for(let u=0;u<s;++u){const f=e.getActiveUniform(t,u),p=e.getUniformLocation(t,f.name);Eb(f,p,this)}const o=[],l=[];for(const u of this.seq)u.type===e.SAMPLER_2D_SHADOW||u.type===e.SAMPLER_CUBE_SHADOW||u.type===e.SAMPLER_2D_ARRAY_SHADOW?o.push(u):l.push(u);o.length>0&&(this.seq=o.concat(l))}setValue(e,t,s,o){const l=this.map[t];l!==void 0&&l.setValue(e,s,o)}setOptional(e,t,s){const o=t[s];o!==void 0&&this.setValue(e,s,o)}static upload(e,t,s,o){for(let l=0,u=t.length;l!==u;++l){const f=t[l],p=s[f.id];p.needsUpdate!==!1&&f.setValue(e,p.value,o)}}static seqWithValue(e,t){const s=[];for(let o=0,l=e.length;o!==l;++o){const u=e[o];u.id in t&&s.push(u)}return s}}function Yg(r,e,t){const s=r.createShader(e);return r.shaderSource(s,t),r.compileShader(s),s}const wb=37297;let Tb=0;function bb(r,e){const t=r.split(`
`),s=[],o=Math.max(e-6,0),l=Math.min(e+6,t.length);for(let u=o;u<l;u++){const f=u+1;s.push(`${f===e?">":" "} ${f}: ${t[u]}`)}return s.join(`
`)}const Kg=new dt;function Ab(r){Mt._getMatrix(Kg,Mt.workingColorSpace,r);const e=`mat3( ${Kg.elements.map(t=>t.toFixed(4))} )`;switch(Mt.getTransfer(r)){case pc:return[e,"LinearTransferOETF"];case Ut:return[e,"sRGBTransferOETF"];default:return ct("WebGLProgram: Unsupported color space: ",r),[e,"LinearTransferOETF"]}}function Zg(r,e,t){const s=r.getShaderParameter(e,r.COMPILE_STATUS),l=(r.getShaderInfoLog(e)||"").trim();if(s&&l==="")return"";const u=/ERROR: 0:(\d+)/.exec(l);if(u){const f=parseInt(u[1]);return t.toUpperCase()+`

`+l+`

`+bb(r.getShaderSource(e),f)}else return l}function Rb(r,e){const t=Ab(e);return[`vec4 ${r}( vec4 value ) {`,`	return ${t[1]}( vec4( ${t[0]} * value.rgb, value.a ) );`,"}"].join(`
`)}const Cb={[Dv]:"Linear",[Iv]:"Reinhard",[Uv]:"Cineon",[Fv]:"ACESFilmic",[kv]:"AgX",[Bv]:"Neutral",[Ov]:"Custom"};function Nb(r,e){const t=Cb[e];return t===void 0?(ct("WebGLProgram: Unsupported toneMapping:",e),"vec3 "+r+"( vec3 color ) { return LinearToneMapping( color ); }"):"vec3 "+r+"( vec3 color ) { return "+t+"ToneMapping( color ); }"}const Ql=new he;function Pb(){Mt.getLuminanceCoefficients(Ql);const r=Ql.x.toFixed(4),e=Ql.y.toFixed(4),t=Ql.z.toFixed(4);return["float luminance( const in vec3 rgb ) {",`	const vec3 weights = vec3( ${r}, ${e}, ${t} );`,"	return dot( weights, rgb );","}"].join(`
`)}function Lb(r){return[r.extensionClipCullDistance?"#extension GL_ANGLE_clip_cull_distance : require":"",r.extensionMultiDraw?"#extension GL_ANGLE_multi_draw : require":""].filter(oo).join(`
`)}function Db(r){const e=[];for(const t in r){const s=r[t];s!==!1&&e.push("#define "+t+" "+s)}return e.join(`
`)}function Ib(r,e){const t={},s=r.getProgramParameter(e,r.ACTIVE_ATTRIBUTES);for(let o=0;o<s;o++){const l=r.getActiveAttrib(e,o),u=l.name;let f=1;l.type===r.FLOAT_MAT2&&(f=2),l.type===r.FLOAT_MAT3&&(f=3),l.type===r.FLOAT_MAT4&&(f=4),t[u]={type:l.type,location:r.getAttribLocation(e,u),locationSize:f}}return t}function oo(r){return r!==""}function Jg(r,e){const t=e.numSpotLightShadows+e.numSpotLightMaps-e.numSpotLightShadowsWithMaps;return r.replace(/NUM_SUN_LIGHTS/g,e.numSunLights).replace(/NUM_DIR_LIGHTS/g,e.numDirLights).replace(/NUM_SPOT_LIGHTS/g,e.numSpotLights).replace(/NUM_SPOT_LIGHT_MAPS/g,e.numSpotLightMaps).replace(/NUM_SPOT_LIGHT_COORDS/g,t).replace(/NUM_RECT_AREA_LIGHTS/g,e.numRectAreaLights).replace(/NUM_POINT_LIGHTS/g,e.numPointLights).replace(/NUM_HEMI_LIGHTS/g,e.numHemiLights).replace(/NUM_SUN_LIGHT_SHADOWS/g,e.numSunLightShadows).replace(/NUM_DIR_LIGHT_SHADOWS/g,e.numDirLightShadows).replace(/NUM_SPOT_LIGHT_SHADOWS_WITH_MAPS/g,e.numSpotLightShadowsWithMaps).replace(/NUM_SPOT_LIGHT_SHADOWS/g,e.numSpotLightShadows).replace(/NUM_POINT_LIGHT_SHADOWS/g,e.numPointLightShadows).replace(/NUM_LIGHT_PROBE_GRIDS/g,e.numLightProbeGrids)}function Qg(r,e){return r.replace(/NUM_CLIPPING_PLANES/g,e.numClippingPlanes).replace(/UNION_CLIPPING_PLANES/g,e.numClippingPlanes-e.numClipIntersection)}const Ub=/^[ \t]*#include +<([\w\d./]+)>/gm;function Pf(r){return r.replace(Ub,Fb)}function Fb(r,e){const t=gt[e];if(t===void 0)throw new Error("THREE.WebGLProgram: Can not resolve #include <"+e+">");return Pf(t)}const Ob=/#pragma unroll_loop_start\s+for\s*\(\s*int\s+i\s*=\s*(\d+)\s*;\s*i\s*<\s*(\d+)\s*;\s*i\s*\+\+\s*\)\s*{([\s\S]+?)}\s+#pragma unroll_loop_end/g;function ev(r){return r.replace(Ob,kb)}function kb(r,e,t,s){let o="";for(let l=parseInt(e);l<parseInt(t);l++)o+=s.replace(/\[\s*i\s*\]/g,"[ "+l+" ]").replace(/UNROLLED_LOOP_INDEX/g,l);return o}function tv(r){let e=`precision ${r.precision} float;
	precision ${r.precision} int;
	precision ${r.precision} sampler2D;
	precision ${r.precision} samplerCube;
	precision ${r.precision} sampler3D;
	precision ${r.precision} sampler2DArray;
	precision ${r.precision} sampler2DShadow;
	precision ${r.precision} samplerCubeShadow;
	precision ${r.precision} sampler2DArrayShadow;
	precision ${r.precision} isampler2D;
	precision ${r.precision} isampler3D;
	precision ${r.precision} isamplerCube;
	precision ${r.precision} isampler2DArray;
	precision ${r.precision} usampler2D;
	precision ${r.precision} usampler3D;
	precision ${r.precision} usamplerCube;
	precision ${r.precision} usampler2DArray;
	`;return r.precision==="highp"?e+=`
#define HIGH_PRECISION`:r.precision==="mediump"?e+=`
#define MEDIUM_PRECISION`:r.precision==="lowp"&&(e+=`
#define LOW_PRECISION`),e}const Bb={[tc]:"SHADOWMAP_TYPE_PCF",[so]:"SHADOWMAP_TYPE_VSM"};function zb(r){return Bb[r.shadowMapType]||"SHADOWMAP_TYPE_BASIC"}const Hb={[fs]:"ENVMAP_MODE_REFRACTION"};function Gb(r){return r.envMap===!1?"ENVMAP_MODE_REFLECTION":Hb[r.envMapMode]||"ENVMAP_MODE_REFLECTION"}const Vb={[Lv]:"ENVMAP_BLENDING_MULTIPLY",[_y]:"ENVMAP_BLENDING_MIX",[xy]:"ENVMAP_BLENDING_ADD"};function Wb(r){return r.envMap===!1?"ENVMAP_BLENDING_NONE":Vb[r.combine]||"ENVMAP_BLENDING_NONE"}function jb(r,e,t,s){const o=r.getContext(),l=t.defines;let u=t.vertexShader,f=t.fragmentShader;const p=zb(t),m=t.envMapPMREM===!0?"ENVMAP_TYPE_PMREM":"ENVMAP_TYPE_CUBE",g=Gb(t),x=Wb(t),_=Lb(t),w=Db(l),E=o.createProgram();let A,S,y=t.glslVersion?"#version "+t.glslVersion+`
`:"";t.isRawShaderMaterial?(A=["#define SHADER_TYPE "+t.shaderType,"#define SHADER_NAME "+t.shaderName,w].filter(oo).join(`
`),A.length>0&&(A+=`
`),S=["#define SHADER_TYPE "+t.shaderType,"#define SHADER_NAME "+t.shaderName,w].filter(oo).join(`
`),S.length>0&&(S+=`
`)):(A=[tv(t),"#define SHADER_TYPE "+t.shaderType,"#define SHADER_NAME "+t.shaderName,w,t.extensionClipCullDistance?"#define USE_CLIP_DISTANCE":"",t.batching?"#define USE_BATCHING":"",t.batchingColor?"#define USE_BATCHING_COLOR":"",t.instancing?"#define USE_INSTANCING":"",t.instancingColor?"#define USE_INSTANCING_COLOR":"",t.instancingMorph?"#define USE_INSTANCING_MORPH":"",t.useFog&&t.fog?"#define USE_FOG":"",t.useFog&&t.fogExp2?"#define FOG_EXP2":"",t.map?"#define USE_MAP":"",t.envMap?"#define USE_ENVMAP":"",t.envMap?"#define "+g:"",t.lightMap?"#define USE_LIGHTMAP":"",t.aoMap?"#define USE_AOMAP":"",t.bumpMap?"#define USE_BUMPMAP":"",t.normalMap?"#define USE_NORMALMAP":"",t.normalMapObjectSpace?"#define USE_NORMALMAP_OBJECTSPACE":"",t.normalMapTangentSpace?"#define USE_NORMALMAP_TANGENTSPACE":"",t.displacementMap?"#define USE_DISPLACEMENTMAP":"",t.emissiveMap?"#define USE_EMISSIVEMAP":"",t.anisotropy?"#define USE_ANISOTROPY":"",t.anisotropyMap?"#define USE_ANISOTROPYMAP":"",t.clearcoatMap?"#define USE_CLEARCOATMAP":"",t.clearcoatRoughnessMap?"#define USE_CLEARCOAT_ROUGHNESSMAP":"",t.clearcoatNormalMap?"#define USE_CLEARCOAT_NORMALMAP":"",t.diffuseRoughnessMap?"#define USE_DIFFUSE_ROUGHNESSMAP":"",t.iridescenceMap?"#define USE_IRIDESCENCEMAP":"",t.iridescenceThicknessMap?"#define USE_IRIDESCENCE_THICKNESSMAP":"",t.specularMap?"#define USE_SPECULARMAP":"",t.specularColorMap?"#define USE_SPECULAR_COLORMAP":"",t.specularIntensityMap?"#define USE_SPECULAR_INTENSITYMAP":"",t.roughnessMap?"#define USE_ROUGHNESSMAP":"",t.metalnessMap?"#define USE_METALNESSMAP":"",t.alphaMap?"#define USE_ALPHAMAP":"",t.alphaHash?"#define USE_ALPHAHASH":"",t.transmission?"#define USE_TRANSMISSION":"",t.transmissionMap?"#define USE_TRANSMISSIONMAP":"",t.thicknessMap?"#define USE_THICKNESSMAP":"",t.sheenColorMap?"#define USE_SHEEN_COLORMAP":"",t.sheenRoughnessMap?"#define USE_SHEEN_ROUGHNESSMAP":"",t.mapUv?"#define MAP_UV "+t.mapUv:"",t.alphaMapUv?"#define ALPHAMAP_UV "+t.alphaMapUv:"",t.lightMapUv?"#define LIGHTMAP_UV "+t.lightMapUv:"",t.aoMapUv?"#define AOMAP_UV "+t.aoMapUv:"",t.emissiveMapUv?"#define EMISSIVEMAP_UV "+t.emissiveMapUv:"",t.bumpMapUv?"#define BUMPMAP_UV "+t.bumpMapUv:"",t.normalMapUv?"#define NORMALMAP_UV "+t.normalMapUv:"",t.displacementMapUv?"#define DISPLACEMENTMAP_UV "+t.displacementMapUv:"",t.metalnessMapUv?"#define METALNESSMAP_UV "+t.metalnessMapUv:"",t.roughnessMapUv?"#define ROUGHNESSMAP_UV "+t.roughnessMapUv:"",t.anisotropyMapUv?"#define ANISOTROPYMAP_UV "+t.anisotropyMapUv:"",t.clearcoatMapUv?"#define CLEARCOATMAP_UV "+t.clearcoatMapUv:"",t.clearcoatNormalMapUv?"#define CLEARCOAT_NORMALMAP_UV "+t.clearcoatNormalMapUv:"",t.clearcoatRoughnessMapUv?"#define CLEARCOAT_ROUGHNESSMAP_UV "+t.clearcoatRoughnessMapUv:"",t.diffuseRoughnessMapUv?"#define DIFFUSE_ROUGHNESSMAP_UV "+t.diffuseRoughnessMapUv:"",t.iridescenceMapUv?"#define IRIDESCENCEMAP_UV "+t.iridescenceMapUv:"",t.iridescenceThicknessMapUv?"#define IRIDESCENCE_THICKNESSMAP_UV "+t.iridescenceThicknessMapUv:"",t.sheenColorMapUv?"#define SHEEN_COLORMAP_UV "+t.sheenColorMapUv:"",t.sheenRoughnessMapUv?"#define SHEEN_ROUGHNESSMAP_UV "+t.sheenRoughnessMapUv:"",t.specularMapUv?"#define SPECULARMAP_UV "+t.specularMapUv:"",t.specularColorMapUv?"#define SPECULAR_COLORMAP_UV "+t.specularColorMapUv:"",t.specularIntensityMapUv?"#define SPECULAR_INTENSITYMAP_UV "+t.specularIntensityMapUv:"",t.transmissionMapUv?"#define TRANSMISSIONMAP_UV "+t.transmissionMapUv:"",t.thicknessMapUv?"#define THICKNESSMAP_UV "+t.thicknessMapUv:"",t.vertexTangents&&t.flatShading===!1?"#define USE_TANGENT":"",t.vertexNormals?"#define HAS_NORMAL":"",t.vertexColors?"#define USE_COLOR":"",t.vertexAlphas?"#define USE_COLOR_ALPHA":"",t.vertexUv1s?"#define USE_UV1":"",t.vertexUv2s?"#define USE_UV2":"",t.vertexUv3s?"#define USE_UV3":"",t.pointsUvs?"#define USE_POINTS_UV":"",t.flatShading?"#define FLAT_SHADED":"",t.skinning?"#define USE_SKINNING":"",t.morphTargets?"#define USE_MORPHTARGETS":"",t.morphNormals&&t.flatShading===!1?"#define USE_MORPHNORMALS":"",t.morphColors?"#define USE_MORPHCOLORS":"",t.morphTargetsCount>0?"#define MORPHTARGETS_TEXTURE_STRIDE "+t.morphTextureStride:"",t.morphTargetsCount>0?"#define MORPHTARGETS_COUNT "+t.morphTargetsCount:"",t.doubleSided?"#define DOUBLE_SIDED":"",t.flipSided?"#define FLIP_SIDED":"",t.shadowMapEnabled?"#define USE_SHADOWMAP":"",t.shadowMapEnabled?"#define "+p:"",t.sizeAttenuation?"#define USE_SIZEATTENUATION":"",t.logarithmicDepthBuffer?"#define USE_LOGARITHMIC_DEPTH_BUFFER":"",t.reversedDepthBuffer?"#define USE_REVERSED_DEPTH_BUFFER":"","uniform mat4 modelMatrix;","uniform mat4 modelViewMatrix;","uniform mat4 projectionMatrix;","uniform mat4 viewMatrix;","uniform mat3 normalMatrix;","uniform vec3 cameraPosition;","uniform bool isOrthographic;","#ifdef USE_INSTANCING","	attribute mat4 instanceMatrix;","#endif","#ifdef USE_INSTANCING_COLOR","	attribute vec3 instanceColor;","#endif","#ifdef USE_INSTANCING_MORPH","	uniform sampler2D morphTexture;","#endif","attribute vec3 position;","attribute vec3 normal;","attribute vec2 uv;","#ifdef USE_UV1","	attribute vec2 uv1;","#endif","#ifdef USE_UV2","	attribute vec2 uv2;","#endif","#ifdef USE_UV3","	attribute vec2 uv3;","#endif","#ifdef USE_TANGENT","	attribute vec4 tangent;","#endif","#if defined( USE_COLOR_ALPHA )","	attribute vec4 color;","#elif defined( USE_COLOR )","	attribute vec3 color;","#endif","#ifdef USE_SKINNING","	attribute vec4 skinIndex;","	attribute vec4 skinWeight;","#endif",`
`].filter(oo).join(`
`),S=[tv(t),"#define SHADER_TYPE "+t.shaderType,"#define SHADER_NAME "+t.shaderName,w,t.useFog&&t.fog?"#define USE_FOG":"",t.useFog&&t.fogExp2?"#define FOG_EXP2":"",t.alphaToCoverage?"#define ALPHA_TO_COVERAGE":"",t.map?"#define USE_MAP":"",t.matcap?"#define USE_MATCAP":"",t.envMap?"#define USE_ENVMAP":"",t.envMap?"#define "+m:"",t.envMap?"#define "+g:"",t.envMap?"#define "+x:"",t.envMapPMREM?"#define ENVMAP_MAX_LOD "+t.envMapMaxLod+".0":"",t.envMapPMREM?"#define ENVMAP_SIZE "+t.envMapSize+".0":"",t.lightMap?"#define USE_LIGHTMAP":"",t.aoMap?"#define USE_AOMAP":"",t.bumpMap?"#define USE_BUMPMAP":"",t.normalMap?"#define USE_NORMALMAP":"",t.normalMapObjectSpace?"#define USE_NORMALMAP_OBJECTSPACE":"",t.normalMapTangentSpace?"#define USE_NORMALMAP_TANGENTSPACE":"",t.packedNormalMap?"#define USE_PACKED_NORMALMAP":"",t.emissiveMap?"#define USE_EMISSIVEMAP":"",t.anisotropy?"#define USE_ANISOTROPY":"",t.anisotropyMap?"#define USE_ANISOTROPYMAP":"",t.clearcoat?"#define USE_CLEARCOAT":"",t.clearcoatMap?"#define USE_CLEARCOATMAP":"",t.clearcoatRoughnessMap?"#define USE_CLEARCOAT_ROUGHNESSMAP":"",t.clearcoatNormalMap?"#define USE_CLEARCOAT_NORMALMAP":"",t.diffuseRoughness?"#define USE_DIFFUSE_ROUGHNESS":"",t.diffuseRoughnessMap?"#define USE_DIFFUSE_ROUGHNESSMAP":"",t.dispersion?"#define USE_DISPERSION":"",t.retroreflection?"#define USE_RETROREFLECTION":"",t.iridescence?"#define USE_IRIDESCENCE":"",t.iridescenceMap?"#define USE_IRIDESCENCEMAP":"",t.iridescenceThicknessMap?"#define USE_IRIDESCENCE_THICKNESSMAP":"",t.specularMap?"#define USE_SPECULARMAP":"",t.specularColorMap?"#define USE_SPECULAR_COLORMAP":"",t.specularIntensityMap?"#define USE_SPECULAR_INTENSITYMAP":"",t.roughnessMap?"#define USE_ROUGHNESSMAP":"",t.metalnessMap?"#define USE_METALNESSMAP":"",t.alphaMap?"#define USE_ALPHAMAP":"",t.alphaTest?"#define USE_ALPHATEST":"",t.alphaHash?"#define USE_ALPHAHASH":"",t.sheen?"#define USE_SHEEN":"",t.sheenColorMap?"#define USE_SHEEN_COLORMAP":"",t.sheenRoughnessMap?"#define USE_SHEEN_ROUGHNESSMAP":"",t.transmission?"#define USE_TRANSMISSION":"",t.transmissionMap?"#define USE_TRANSMISSIONMAP":"",t.thicknessMap?"#define USE_THICKNESSMAP":"",t.vertexTangents&&t.flatShading===!1?"#define USE_TANGENT":"",t.vertexColors||t.instancingColor?"#define USE_COLOR":"",t.vertexAlphas||t.batchingColor?"#define USE_COLOR_ALPHA":"",t.vertexUv1s?"#define USE_UV1":"",t.vertexUv2s?"#define USE_UV2":"",t.vertexUv3s?"#define USE_UV3":"",t.pointsUvs?"#define USE_POINTS_UV":"",t.gradientMap?"#define USE_GRADIENTMAP":"",t.flatShading?"#define FLAT_SHADED":"",t.doubleSided?"#define DOUBLE_SIDED":"",t.flipSided?"#define FLIP_SIDED":"",t.shadowMapEnabled?"#define USE_SHADOWMAP":"",t.shadowMapEnabled?"#define "+p:"",t.premultipliedAlpha?"#define PREMULTIPLIED_ALPHA":"",t.decodeVideoTexture?"#define DECODE_VIDEO_TEXTURE":"",t.decodeVideoTextureEmissive?"#define DECODE_VIDEO_TEXTURE_EMISSIVE":"",t.logarithmicDepthBuffer?"#define USE_LOGARITHMIC_DEPTH_BUFFER":"",t.reversedDepthBuffer?"#define USE_REVERSED_DEPTH_BUFFER":"","uniform mat4 viewMatrix;","uniform vec3 cameraPosition;","uniform bool isOrthographic;",t.toneMapping!==lr?"#define TONE_MAPPING":"",t.toneMapping!==lr?gt.tonemapping_pars_fragment:"",t.toneMapping!==lr?Nb("toneMapping",t.toneMapping):"",t.dithering?"#define DITHERING":"",t.opaque?"#define OPAQUE":"",gt.colorspace_pars_fragment,Rb("linearToOutputTexel",t.outputColorSpace),Pb(),t.useDepthPacking?"#define DEPTH_PACKING "+t.depthPacking:"",`
`].filter(oo).join(`
`)),u=Pf(u),u=Jg(u,t),u=Qg(u,t),f=Pf(f),f=Jg(f,t),f=Qg(f,t),u=ev(u),f=ev(f),t.isRawShaderMaterial!==!0&&(y=`#version 300 es
`,A=[_,"#define attribute in","#define varying out","#define texture2D texture"].join(`
`)+`
`+A,S=["#define varying in",t.glslVersion===ug?"":"layout(location = 0) out highp vec4 pc_fragColor;",t.glslVersion===ug?"":"#define gl_FragColor pc_fragColor","#define gl_FragDepthEXT gl_FragDepth","#define texture2D texture","#define textureCube texture","#define texture2DProj textureProj","#define texture2DLodEXT textureLod","#define texture2DProjLodEXT textureProjLod","#define textureCubeLodEXT textureLod","#define texture2DGradEXT textureGrad","#define texture2DProjGradEXT textureProjGrad","#define textureCubeGradEXT textureGrad"].join(`
`)+`
`+S);const P=y+A+u,U=y+S+f,I=Yg(o,o.VERTEX_SHADER,P),k=Yg(o,o.FRAGMENT_SHADER,U);o.attachShader(E,I),o.attachShader(E,k),t.index0AttributeName!==void 0?o.bindAttribLocation(E,0,t.index0AttributeName):t.hasPositionAttribute===!0&&o.bindAttribLocation(E,0,"position"),o.linkProgram(E);function N(O){if(r.debug.checkShaderErrors){const L=o.getProgramInfoLog(E)||"",W=o.getShaderInfoLog(I)||"",V=o.getShaderInfoLog(k)||"",Z=L.trim(),re=W.trim(),ue=V.trim();let ne=!0,J=!0;if(o.getProgramParameter(E,o.LINK_STATUS)===!1)if(ne=!1,typeof r.debug.onShaderError=="function")r.debug.onShaderError(o,E,I,k);else{const $=Zg(o,I,"vertex"),B=Zg(o,k,"fragment");Nt("WebGLProgram: Shader Error "+o.getError()+" - VALIDATE_STATUS "+o.getProgramParameter(E,o.VALIDATE_STATUS)+`

Material Name: `+O.name+`
Material Type: `+O.type+`

Program Info Log: `+Z+`
`+$+`
`+B)}else Z!==""?ct("WebGLProgram: Program Info Log:",Z):(re===""||ue==="")&&(J=!1);J&&(O.diagnostics={runnable:ne,programLog:Z,vertexShader:{log:re,prefix:A},fragmentShader:{log:ue,prefix:S}})}o.deleteShader(I),o.deleteShader(k),M=new lc(o,E),C=Ib(o,E)}let M;this.getUniforms=function(){return M===void 0&&N(this),M};let C;this.getAttributes=function(){return C===void 0&&N(this),C};let X=t.rendererExtensionParallelShaderCompile===!1;return this.isReady=function(){return X===!1&&(X=o.getProgramParameter(E,wb)),X},this.destroy=function(){s.releaseStatesOfProgram(this),o.deleteProgram(E),this.program=void 0},this.type=t.shaderType,this.name=t.shaderName,this.id=Tb++,this.cacheKey=e,this.usedTimes=1,this.program=E,this.vertexShader=I,this.fragmentShader=k,this}let Xb=0;class $b{constructor(){this.shaderCache=new Map,this.materialCache=new Map}update(e,t,s){const o=this._getShaderCacheForMaterial(e);return o.has(t)===!1&&(o.add(t),t.usedTimes++),o.has(s)===!1&&(o.add(s),s.usedTimes++),this}remove(e){const t=this.materialCache.get(e);for(const s of t)s.usedTimes--,s.usedTimes===0&&this.shaderCache.delete(s.code);return this.materialCache.delete(e),this}getVertexShaderStage(e){return this._getShaderStage(e.vertexShader)}getFragmentShaderStage(e){return this._getShaderStage(e.fragmentShader)}dispose(){this.shaderCache.clear(),this.materialCache.clear()}_getShaderCacheForMaterial(e){const t=this.materialCache;let s=t.get(e);return s===void 0&&(s=new Set,t.set(e,s)),s}_getShaderStage(e){const t=this.shaderCache;let s=t.get(e);return s===void 0&&(s=new qb(e),t.set(e,s)),s}}class qb{constructor(e){this.id=Xb++,this.code=e,this.usedTimes=0}}function Yb(r){return r===hs||r===dc||r===fc}function Kb(r,e,t,s,o,l){const u=new Qv,f=new $b,p=new Set,m=[],g=new Map,x=s.logarithmicDepthBuffer,_={MeshDepthMaterial:"depth",MeshDistanceMaterial:"distance",MeshNormalMaterial:"normal",MeshBasicMaterial:"basic",MeshLambertMaterial:"lambert",MeshPhongMaterial:"phong",MeshToonMaterial:"toon",MeshStandardMaterial:"physical",MeshPhysicalMaterial:"physical",MeshMatcapMaterial:"matcap",LineBasicMaterial:"basic",LineDashedMaterial:"dashed",PointsMaterial:"points",ShadowMaterial:"shadow",SpriteMaterial:"sprite"};function w(M){return p.add(M),M===0?"uv":`uv${M}`}function E(M,C,X,O,L,W){const V=O.fog,Z=L.geometry,re=M.isMeshStandardMaterial||M.isMeshLambertMaterial||M.isMeshPhongMaterial?O.environment:null,ue=M.isMeshStandardMaterial||M.isMeshLambertMaterial&&!M.envMap||M.isMeshPhongMaterial&&!M.envMap,ne=e.get(M.envMap||re,ue),J=_[M.type];let $=s.precision;M.precision!==null&&($=s.getMaxPrecision(M.precision),$!==M.precision&&ct("WebGLProgram.getParameters:",M.precision,"not supported, using",$,"instead."));const B=Z.morphAttributes.position||Z.morphAttributes.normal||Z.morphAttributes.color,F=B!==void 0?B.length:0;let ee=0;Z.morphAttributes.position!==void 0&&(ee=1),Z.morphAttributes.normal!==void 0&&(ee=2),Z.morphAttributes.color!==void 0&&(ee=3);let Ne,oe,xe,Te;if(J){const ke=Oi[J];Ne=ke.vertexShader,oe=ke.fragmentShader}else{Ne=M.vertexShader,oe=M.fragmentShader;const ke=f.getVertexShaderStage(M),lt=f.getFragmentShaderStage(M);f.update(M,ke,lt),xe=ke.id,Te=lt.id}const De=r.getRenderTarget(),Se=r.state.buffers.depth.getReversed(),ze=L.isInstancedMesh===!0,vt=L.isBatchedMesh===!0,et=!!M.map,Ve=!!M.matcap,ft=!!ne,ht=ft&&ne.isPMREMTexture===!0,Bt=!!M.aoMap,Lt=!!M.lightMap,nn=!!M.bumpMap&&M.wireframe===!1,Pt=!!M.normalMap,on=!!M.displacementMap,zt=!!M.emissiveMap,qt=!!M.metalnessMap,gn=!!M.roughnessMap,Sn=M.anisotropy>0,Q=M.clearcoat>0,yn=M.diffuseRoughness>0,Dt=M.dispersion>0,Rt=M.retroreflectivity>0,Le=M.iridescence>0,jt=M.sheen>0,tt=M.transmission>0,it=Sn&&!!M.anisotropyMap,D=Q&&!!M.clearcoatMap,b=Q&&!!M.clearcoatNormalMap,se=Q&&!!M.clearcoatRoughnessMap,Me=yn&&!!M.diffuseRoughnessMap,ge=Le&&!!M.iridescenceMap,Ce=Le&&!!M.iridescenceThicknessMap,j=jt&&!!M.sheenColorMap,H=jt&&!!M.sheenRoughnessMap,q=!!M.specularMap,me=!!M.specularColorMap,Ee=!!M.specularIntensityMap,z=tt&&!!M.transmissionMap,ae=tt&&!!M.thicknessMap,ve=!!M.gradientMap,Re=!!M.alphaMap,Fe=M.alphaTest>0,Oe=!!M.alphaHash,rt=!!M.extensions;let ye=lr;M.toneMapped&&(De===null||De.isXRRenderTarget===!0)&&(ye=r.toneMapping);const ut=ht?ne.isCompressedCubeTexture?ne.image[0].mipmaps:ne.mipmaps:null,je={shaderID:J,shaderType:M.type,shaderName:M.name,vertexShader:Ne,fragmentShader:oe,defines:M.defines,customVertexShaderID:xe,customFragmentShaderID:Te,isRawShaderMaterial:M.isRawShaderMaterial===!0,glslVersion:M.glslVersion,precision:$,batching:vt,batchingColor:vt&&L._colorsTexture!==null,instancing:ze,instancingColor:ze&&L.instanceColor!==null,instancingMorph:ze&&L.morphTexture!==null,outputColorSpace:De===null?r.outputColorSpace:De.isXRRenderTarget===!0?De.texture.colorSpace:Mt.workingColorSpace,alphaToCoverage:!!M.alphaToCoverage,map:et,matcap:Ve,envMap:ft,envMapMode:ft&&ne.mapping,envMapPMREM:ht,envMapMaxLod:ht?ut.length-1:null,envMapSize:ht?ut[0].width:null,aoMap:Bt,lightMap:Lt,bumpMap:nn,normalMap:Pt,displacementMap:on,emissiveMap:zt,normalMapObjectSpace:Pt&&M.normalMapType===My,normalMapTangentSpace:Pt&&M.normalMapType===Rf,packedNormalMap:Pt&&M.normalMapType===Rf&&Yb(M.normalMap.format),metalnessMap:qt,roughnessMap:gn,anisotropy:Sn,anisotropyMap:it,clearcoat:Q,clearcoatMap:D,clearcoatNormalMap:b,clearcoatRoughnessMap:se,diffuseRoughness:yn,diffuseRoughnessMap:Me,dispersion:Dt,retroreflection:Rt,iridescence:Le,iridescenceMap:ge,iridescenceThicknessMap:Ce,sheen:jt,sheenColorMap:j,sheenRoughnessMap:H,specularMap:q,specularColorMap:me,specularIntensityMap:Ee,transmission:tt,transmissionMap:z,thicknessMap:ae,gradientMap:ve,opaque:M.transparent===!1&&M.blending===lo&&M.alphaToCoverage===!1,alphaMap:Re,alphaTest:Fe,alphaHash:Oe,combine:M.combine,mapUv:et&&w(M.map.channel),aoMapUv:Bt&&w(M.aoMap.channel),lightMapUv:Lt&&w(M.lightMap.channel),bumpMapUv:nn&&w(M.bumpMap.channel),normalMapUv:Pt&&w(M.normalMap.channel),displacementMapUv:on&&w(M.displacementMap.channel),emissiveMapUv:zt&&w(M.emissiveMap.channel),metalnessMapUv:qt&&w(M.metalnessMap.channel),roughnessMapUv:gn&&w(M.roughnessMap.channel),anisotropyMapUv:it&&w(M.anisotropyMap.channel),clearcoatMapUv:D&&w(M.clearcoatMap.channel),clearcoatNormalMapUv:b&&w(M.clearcoatNormalMap.channel),clearcoatRoughnessMapUv:se&&w(M.clearcoatRoughnessMap.channel),diffuseRoughnessMapUv:Me&&w(M.diffuseRoughnessMap.channel),iridescenceMapUv:ge&&w(M.iridescenceMap.channel),iridescenceThicknessMapUv:Ce&&w(M.iridescenceThicknessMap.channel),sheenColorMapUv:j&&w(M.sheenColorMap.channel),sheenRoughnessMapUv:H&&w(M.sheenRoughnessMap.channel),specularMapUv:q&&w(M.specularMap.channel),specularColorMapUv:me&&w(M.specularColorMap.channel),specularIntensityMapUv:Ee&&w(M.specularIntensityMap.channel),transmissionMapUv:z&&w(M.transmissionMap.channel),thicknessMapUv:ae&&w(M.thicknessMap.channel),alphaMapUv:Re&&w(M.alphaMap.channel),vertexTangents:!!Z.attributes.tangent&&(Pt||Sn),vertexNormals:!!Z.attributes.normal,vertexColors:M.vertexColors,vertexAlphas:M.vertexColors===!0&&!!Z.attributes.color&&Z.attributes.color.itemSize===4,pointsUvs:L.isPoints===!0&&!!Z.attributes.uv&&(et||Re),fog:!!V,useFog:M.fog===!0,fogExp2:!!V&&V.isFogExp2,flatShading:M.wireframe===!1&&(M.flatShading===!0||Z.attributes.normal===void 0&&Pt===!1&&(M.isMeshLambertMaterial||M.isMeshPhongMaterial||M.isMeshStandardMaterial||M.isMeshPhysicalMaterial)),sizeAttenuation:M.sizeAttenuation===!0,logarithmicDepthBuffer:x,reversedDepthBuffer:Se,skinning:L.isSkinnedMesh===!0,hasPositionAttribute:Z.attributes.position!==void 0,morphTargets:Z.morphAttributes.position!==void 0,morphNormals:Z.morphAttributes.normal!==void 0,morphColors:Z.morphAttributes.color!==void 0,morphTargetsCount:F,morphTextureStride:ee,numSunLights:C.sun.length,numDirLights:C.directional.length,numPointLights:C.point.length,numSpotLights:C.spot.length,numSpotLightMaps:C.spotLightMap.length,numRectAreaLights:C.rectArea.length,numHemiLights:C.hemi.length,numSunLightShadows:C.sunShadowMap.length,numDirLightShadows:C.directionalShadowMap.length,numPointLightShadows:C.pointShadowMap.length,numSpotLightShadows:C.spotShadowMap.length,numSpotLightShadowsWithMaps:C.numSpotLightShadowsWithMaps,numLightProbeGrids:W.filter(ke=>ke.texture!==null).length,numClippingPlanes:l.numPlanes,numClipIntersection:l.numIntersection,dithering:M.dithering,shadowMapEnabled:r.shadowMap.enabled&&X.length>0,shadowMapType:r.shadowMap.type,toneMapping:ye,decodeVideoTexture:et&&M.map.isVideoTexture===!0&&Mt.getTransfer(M.map.colorSpace)===Ut,decodeVideoTextureEmissive:zt&&M.emissiveMap.isVideoTexture===!0&&Mt.getTransfer(M.emissiveMap.colorSpace)===Ut,premultipliedAlpha:M.premultipliedAlpha,doubleSided:M.side===ki,flipSided:M.side===Wn,useDepthPacking:M.depthPacking>=0,depthPacking:M.depthPacking||0,index0AttributeName:M.index0AttributeName,extensionClipCullDistance:rt&&M.extensions.clipCullDistance===!0&&t.has("WEBGL_clip_cull_distance"),extensionMultiDraw:(rt&&M.extensions.multiDraw===!0||vt)&&t.has("WEBGL_multi_draw"),rendererExtensionParallelShaderCompile:t.has("KHR_parallel_shader_compile"),customProgramCacheKey:M.customProgramCacheKey()};return je.vertexUv1s=p.has(1),je.vertexUv2s=p.has(2),je.vertexUv3s=p.has(3),p.clear(),je}function A(M){const C=[];if(M.shaderID?C.push(M.shaderID):(C.push(M.customVertexShaderID),C.push(M.customFragmentShaderID)),M.defines!==void 0)for(const X in M.defines)C.push(X),C.push(M.defines[X]);return M.isRawShaderMaterial===!1&&(S(C,M),y(C,M)),C.push(M.customProgramCacheKey),C.join()}function S(M,C){M.push(C.precision),M.push(C.outputColorSpace),M.push(C.envMapMode),M.push(C.envMapPMREM),M.push(C.envMapMaxLod),M.push(C.envMapSize),M.push(C.mapUv),M.push(C.alphaMapUv),M.push(C.lightMapUv),M.push(C.aoMapUv),M.push(C.bumpMapUv),M.push(C.normalMapUv),M.push(C.displacementMapUv),M.push(C.emissiveMapUv),M.push(C.metalnessMapUv),M.push(C.roughnessMapUv),M.push(C.anisotropyMapUv),M.push(C.clearcoatMapUv),M.push(C.clearcoatNormalMapUv),M.push(C.clearcoatRoughnessMapUv),M.push(C.diffuseRoughnessMapUv),M.push(C.iridescenceMapUv),M.push(C.iridescenceThicknessMapUv),M.push(C.sheenColorMapUv),M.push(C.sheenRoughnessMapUv),M.push(C.specularMapUv),M.push(C.specularColorMapUv),M.push(C.specularIntensityMapUv),M.push(C.transmissionMapUv),M.push(C.thicknessMapUv),M.push(C.combine),M.push(C.fogExp2),M.push(C.sizeAttenuation),M.push(C.morphTargetsCount),M.push(C.numSunLights),M.push(C.numDirLights),M.push(C.numPointLights),M.push(C.numSpotLights),M.push(C.numSpotLightMaps),M.push(C.numHemiLights),M.push(C.numRectAreaLights),M.push(C.numSunLightShadows),M.push(C.numDirLightShadows),M.push(C.numPointLightShadows),M.push(C.numSpotLightShadows),M.push(C.numSpotLightShadowsWithMaps),M.push(C.numLightProbeGrids),M.push(C.shadowMapType),M.push(C.toneMapping),M.push(C.numClippingPlanes),M.push(C.numClipIntersection),M.push(C.depthPacking)}function y(M,C){u.disableAll(),C.instancing&&u.enable(0),C.instancingColor&&u.enable(1),C.instancingMorph&&u.enable(2),C.matcap&&u.enable(3),C.envMap&&u.enable(4),C.normalMapObjectSpace&&u.enable(5),C.normalMapTangentSpace&&u.enable(6),C.clearcoat&&u.enable(7),C.iridescence&&u.enable(8),C.alphaTest&&u.enable(9),C.vertexColors&&u.enable(10),C.vertexAlphas&&u.enable(11),C.vertexUv1s&&u.enable(12),C.vertexUv2s&&u.enable(13),C.vertexUv3s&&u.enable(14),C.vertexTangents&&u.enable(15),C.anisotropy&&u.enable(16),C.alphaHash&&u.enable(17),C.batching&&u.enable(18),C.dispersion&&u.enable(19),C.retroreflection&&u.enable(24),C.diffuseRoughness&&u.enable(25),C.batchingColor&&u.enable(20),C.gradientMap&&u.enable(21),C.packedNormalMap&&u.enable(22),C.vertexNormals&&u.enable(23),M.push(u.mask),u.disableAll(),C.fog&&u.enable(0),C.useFog&&u.enable(1),C.flatShading&&u.enable(2),C.logarithmicDepthBuffer&&u.enable(3),C.reversedDepthBuffer&&u.enable(4),C.skinning&&u.enable(5),C.morphTargets&&u.enable(6),C.morphNormals&&u.enable(7),C.morphColors&&u.enable(8),C.premultipliedAlpha&&u.enable(9),C.shadowMapEnabled&&u.enable(10),C.doubleSided&&u.enable(11),C.flipSided&&u.enable(12),C.useDepthPacking&&u.enable(13),C.dithering&&u.enable(14),C.transmission&&u.enable(15),C.sheen&&u.enable(16),C.opaque&&u.enable(17),C.pointsUvs&&u.enable(18),C.decodeVideoTexture&&u.enable(19),C.decodeVideoTextureEmissive&&u.enable(20),C.alphaToCoverage&&u.enable(21),C.numLightProbeGrids>0&&u.enable(22),C.hasPositionAttribute&&u.enable(23),M.push(u.mask)}function P(M){const C=_[M.type];let X;if(C){const O=Oi[C];X=uM.clone(O.uniforms)}else X=M.uniforms;return X}function U(M,C){let X=g.get(C);return X!==void 0?++X.usedTimes:(X=new jb(r,C,M,o),m.push(X),g.set(C,X)),X}function I(M){if(--M.usedTimes===0){const C=m.indexOf(M);m[C]=m[m.length-1],m.pop(),g.delete(M.cacheKey),M.destroy()}}function k(M){f.remove(M)}function N(){f.dispose()}return{getParameters:E,getProgramCacheKey:A,getUniforms:P,acquireProgram:U,releaseProgram:I,releaseShaderCache:k,programs:m,dispose:N}}function Zb(){let r=new WeakMap;function e(u){return r.has(u)}function t(u){let f=r.get(u);return f===void 0&&(f={},r.set(u,f)),f}function s(u){r.delete(u)}function o(u,f,p){r.get(u)[f]=p}function l(){r=new WeakMap}return{has:e,get:t,remove:s,update:o,dispose:l}}function Jb(r,e){return r.groupOrder!==e.groupOrder?r.groupOrder-e.groupOrder:r.renderOrder!==e.renderOrder?r.renderOrder-e.renderOrder:r.material.id!==e.material.id?r.material.id-e.material.id:r.materialVariant!==e.materialVariant?r.materialVariant-e.materialVariant:r.z!==e.z?r.z-e.z:r.id-e.id}function nv(r,e){return r.groupOrder!==e.groupOrder?r.groupOrder-e.groupOrder:r.renderOrder!==e.renderOrder?r.renderOrder-e.renderOrder:r.z!==e.z?e.z-r.z:r.id-e.id}function iv(){const r=[];let e=0;const t=[],s=[],o=[];function l(){e=0,t.length=0,s.length=0,o.length=0}function u(_){let w=0;return _.isInstancedMesh&&(w+=2),_.isSkinnedMesh&&(w+=1),w}function f(_,w,E,A,S,y){let P=r[e];return P===void 0?(P={id:_.id,object:_,geometry:w,material:E,materialVariant:u(_),groupOrder:A,renderOrder:_.renderOrder,z:S,group:y},r[e]=P):(P.id=_.id,P.object=_,P.geometry=w,P.material=E,P.materialVariant=u(_),P.groupOrder=A,P.renderOrder=_.renderOrder,P.z=S,P.group=y),e++,P}function p(_,w,E,A,S,y,P){P.reversedDepth===!0&&(S=-S);const U=f(_,w,E,A,S,y);E.transmission>0?s.push(U):E.transparent===!0?o.push(U):t.push(U)}function m(_,w,E,A,S,y){const P=f(_,w,E,A,S,y);E.transmission>0?s.unshift(P):E.transparent===!0?o.unshift(P):t.unshift(P)}function g(_,w){t.length>1&&t.sort(_||Jb),s.length>1&&s.sort(w||nv),o.length>1&&o.sort(w||nv)}function x(){for(let _=e,w=r.length;_<w;_++){const E=r[_];if(E.id===null)break;E.id=null,E.object=null,E.geometry=null,E.material=null,E.group=null}}return{opaque:t,transmissive:s,transparent:o,init:l,push:p,unshift:m,finish:x,sort:g}}function Qb(){let r=new WeakMap;function e(s,o){const l=r.get(s);let u;return l===void 0?(u=new iv,r.set(s,[u])):o>=l.length?(u=new iv,l.push(u)):u=l[o],u}function t(){r=new WeakMap}return{get:e,dispose:t}}function eA(){const r={};return{get:function(e){if(r[e.id]!==void 0)return r[e.id];let t;switch(e.type){case"SunLight":case"DirectionalLight":t={direction:new he,color:new wt};break;case"SpotLight":t={position:new he,direction:new he,color:new wt,distance:0,coneCos:0,penumbraCos:0,decay:0};break;case"PointLight":t={position:new he,color:new wt,distance:0,decay:0};break;case"HemisphereLight":t={direction:new he,skyColor:new wt,groundColor:new wt};break;case"RectAreaLight":t={color:new wt,position:new he,halfWidth:new he,halfHeight:new he};break}return r[e.id]=t,t}}}function tA(){const r={};return{get:function(e){if(r[e.id]!==void 0)return r[e.id];let t;switch(e.type){case"SunLight":case"DirectionalLight":t={shadowIntensity:1,shadowBias:0,shadowNormalBias:0,shadowRadius:1,shadowMapSize:new xt};break;case"SpotLight":t={shadowIntensity:1,shadowBias:0,shadowNormalBias:0,shadowRadius:1,shadowMapSize:new xt};break;case"PointLight":t={shadowIntensity:1,shadowBias:0,shadowNormalBias:0,shadowRadius:1,shadowMapSize:new xt,shadowCameraNear:1,shadowCameraFar:1e3};break}return r[e.id]=t,t}}}let nA=0;function iA(r,e){return(e.castShadow?2:0)-(r.castShadow?2:0)+(e.map?1:0)-(r.map?1:0)}function rA(r){const e=new eA,t=tA(),s={version:0,hash:{sunLength:-1,directionalLength:-1,pointLength:-1,spotLength:-1,rectAreaLength:-1,hemiLength:-1,numSunShadows:-1,numDirectionalShadows:-1,numPointShadows:-1,numSpotShadows:-1,numSpotMaps:-1},ambient:[0,0,0],sun:[],sunShadow:[],sunShadowMap:[],sunShadowMatrix:[],sunShadowCascade:[],directional:[],directionalShadow:[],directionalShadowMap:[],directionalShadowMatrix:[],spot:[],spotLightMap:[],spotShadow:[],spotShadowMap:[],spotLightMatrix:[],rectArea:[],rectAreaLTC1:null,rectAreaLTC2:null,point:[],pointShadow:[],pointShadowMap:[],pointShadowMatrix:[],hemi:[],numSpotLightShadowsWithMaps:0},o=new he,l=new Zt,u=new Zt;function f(m){let g=0,x=0,_=0,w=0,E=0,A=0,S=0,y=0,P=0,U=0,I=0,k=0,N=0,M=0,C=0,X=0;m.sort(iA);for(let L=0,W=m.length;L<W;L++){const V=m[L],Z=V.color,re=V.intensity,ue=V.distance;let ne=null;if(V.shadow&&V.shadow.map&&(V.shadow.map.texture.format===hs?ne=V.shadow.map.texture:ne=V.shadow.map.depthTexture||V.shadow.map.texture),V.isAmbientLight)g+=Z.r*re,x+=Z.g*re,_+=Z.b*re;else if(V.isSunLight){const J=e.get(V);if(J.color.copy(V.color).multiplyScalar(V.intensity),V.castShadow){const $=V.shadow,B=t.get(V);B.shadowIntensity=$.intensity,B.shadowBias=$.bias,B.shadowNormalBias=$.normalBias,B.shadowRadius=$.radius,B.shadowMapSize.copy($.mapSize).multiply($.getFrameExtents()),s.sunShadow[E]=B,s.sunShadowMap[E]=ne;const F=$.getViewportCount();for(let ee=0;ee<F;ee++)s.sunShadowMatrix[A+ee]=$.getMatrix(ee),s.sunShadowCascade[A+ee]=$._cascadeData[ee];A+=F,E++}s.sun[w]=J,w++}else if(V.isDirectionalLight){const J=e.get(V);if(J.color.copy(V.color).multiplyScalar(V.intensity),V.castShadow){const $=V.shadow,B=t.get(V);B.shadowIntensity=$.intensity,B.shadowBias=$.bias,B.shadowNormalBias=$.normalBias,B.shadowRadius=$.radius,B.shadowMapSize=$.mapSize,s.directionalShadow[S]=B,s.directionalShadowMap[S]=ne,s.directionalShadowMatrix[S]=V.shadow.matrix,k++}s.directional[S]=J,S++}else if(V.isSpotLight){const J=e.get(V);J.position.setFromMatrixPosition(V.matrixWorld),J.color.copy(Z).multiplyScalar(re),J.distance=ue,J.coneCos=Math.cos(V.angle),J.penumbraCos=Math.cos(V.angle*(1-V.penumbra)),J.decay=V.decay,s.spot[P]=J;const $=V.shadow;if(V.map&&(s.spotLightMap[C]=V.map,C++,$.updateMatrices(V),V.castShadow&&X++),s.spotLightMatrix[P]=$.matrix,V.castShadow){const B=t.get(V);B.shadowIntensity=$.intensity,B.shadowBias=$.bias,B.shadowNormalBias=$.normalBias,B.shadowRadius=$.radius,B.shadowMapSize=$.mapSize,s.spotShadow[P]=B,s.spotShadowMap[P]=ne,M++}P++}else if(V.isRectAreaLight){const J=e.get(V);J.color.copy(Z).multiplyScalar(re),J.halfWidth.set(V.width*.5,0,0),J.halfHeight.set(0,V.height*.5,0),s.rectArea[U]=J,U++}else if(V.isPointLight){const J=e.get(V);if(J.color.copy(V.color).multiplyScalar(V.intensity),J.distance=V.distance,J.decay=V.decay,V.castShadow){const $=V.shadow,B=t.get(V);B.shadowIntensity=$.intensity,B.shadowBias=$.bias,B.shadowNormalBias=$.normalBias,B.shadowRadius=$.radius,B.shadowMapSize=$.mapSize,B.shadowCameraNear=$.camera.near,B.shadowCameraFar=$.camera.far,s.pointShadow[y]=B,s.pointShadowMap[y]=ne,s.pointShadowMatrix[y]=V.shadow.matrix,N++}s.point[y]=J,y++}else if(V.isHemisphereLight){const J=e.get(V);J.skyColor.copy(V.color).multiplyScalar(re),J.groundColor.copy(V.groundColor).multiplyScalar(re),s.hemi[I]=J,I++}}U>0&&(r.has("OES_texture_float_linear")===!0?(s.rectAreaLTC1=He.LTC_FLOAT_1,s.rectAreaLTC2=He.LTC_FLOAT_2):(s.rectAreaLTC1=He.LTC_HALF_1,s.rectAreaLTC2=He.LTC_HALF_2)),s.ambient[0]=g,s.ambient[1]=x,s.ambient[2]=_;const O=s.hash;(O.sunLength!==w||O.directionalLength!==S||O.pointLength!==y||O.spotLength!==P||O.rectAreaLength!==U||O.hemiLength!==I||O.numSunShadows!==E||O.numDirectionalShadows!==k||O.numPointShadows!==N||O.numSpotShadows!==M||O.numSpotMaps!==C)&&(s.sun.length=w,s.directional.length=S,s.spot.length=P,s.rectArea.length=U,s.point.length=y,s.hemi.length=I,s.sunShadow.length=E,s.sunShadowMap.length=E,s.sunShadowMatrix.length=A,s.sunShadowCascade.length=A,s.directionalShadow.length=k,s.directionalShadowMap.length=k,s.directionalShadowMatrix.length=k,s.pointShadow.length=N,s.pointShadowMap.length=N,s.pointShadowMatrix.length=N,s.spotShadow.length=M,s.spotShadowMap.length=M,s.spotLightMatrix.length=M+C-X,s.spotLightMap.length=C,s.numSpotLightShadowsWithMaps=X,O.sunLength=w,O.directionalLength=S,O.pointLength=y,O.spotLength=P,O.rectAreaLength=U,O.hemiLength=I,O.numSunShadows=E,O.numDirectionalShadows=k,O.numPointShadows=N,O.numSpotShadows=M,O.numSpotMaps=C,s.version=nA++)}function p(m,g){let x=0,_=0,w=0,E=0,A=0,S=0;const y=g.matrixWorldInverse;for(let P=0,U=m.length;P<U;P++){const I=m[P];if(I.isSunLight){const k=s.sun[x];k.direction.setFromMatrixPosition(I.matrixWorld),k.direction.transformDirection(y),x++}else if(I.isDirectionalLight){const k=s.directional[_];k.direction.setFromMatrixPosition(I.matrixWorld),o.setFromMatrixPosition(I.target.matrixWorld),k.direction.sub(o),k.direction.transformDirection(y),_++}else if(I.isSpotLight){const k=s.spot[E];k.position.setFromMatrixPosition(I.matrixWorld),k.position.applyMatrix4(y),k.direction.setFromMatrixPosition(I.matrixWorld),o.setFromMatrixPosition(I.target.matrixWorld),k.direction.sub(o),k.direction.transformDirection(y),E++}else if(I.isRectAreaLight){const k=s.rectArea[A];k.position.setFromMatrixPosition(I.matrixWorld),k.position.applyMatrix4(y),u.identity(),l.copy(I.matrixWorld),l.premultiply(y),u.extractRotation(l),k.halfWidth.set(I.width*.5,0,0),k.halfHeight.set(0,I.height*.5,0),k.halfWidth.applyMatrix4(u),k.halfHeight.applyMatrix4(u),A++}else if(I.isPointLight){const k=s.point[w];k.position.setFromMatrixPosition(I.matrixWorld),k.position.applyMatrix4(y),w++}else if(I.isHemisphereLight){const k=s.hemi[S];k.direction.setFromMatrixPosition(I.matrixWorld),k.direction.transformDirection(y),S++}}}return{setup:f,setupView:p,state:s}}function rv(r){const e=new rA(r),t=[],s=[],o=[];function l(x){g.camera=x,t.length=0,s.length=0,o.length=0}function u(x){x.isLightProbeGrid?o.push(x):t.push(x)}function f(x){s.push(x)}function p(){e.setup(t),o.sort((x,_)=>x.priority-_.priority||x.id-_.id)}function m(x){e.setupView(t,x)}const g={lightsArray:t,shadowsArray:s,lightProbeGridArray:o,camera:null,lights:e,transmissionRenderTarget:{},textureUnits:0};return{init:l,state:g,setupLights:p,setupLightsView:m,pushLight:u,pushShadow:f}}function sA(r){let e=new WeakMap;function t(o,l=0){const u=e.get(o);let f;return u===void 0?(f=new rv(r),e.set(o,[f])):l>=u.length?(f=new rv(r),u.push(f)):f=u[l],f}function s(){e=new WeakMap}return{get:t,dispose:s}}const aA=`void main() {
	gl_Position = vec4( position, 1.0 );
}`,oA=`uniform sampler2D shadow_pass;
uniform vec2 resolution;
uniform float radius;
void main() {
	const float samples = float( VSM_SAMPLES );
	float mean = 0.0;
	float squared_mean = 0.0;
	float uvStride = samples <= 1.0 ? 0.0 : 2.0 / ( samples - 1.0 );
	float uvStart = samples <= 1.0 ? 0.0 : - 1.0;
	for ( float i = 0.0; i < samples; i ++ ) {
		float uvOffset = uvStart + i * uvStride;
		#ifdef HORIZONTAL_PASS
			vec2 distribution = textureLod( shadow_pass, ( gl_FragCoord.xy + vec2( uvOffset, 0.0 ) * radius ) / resolution, 0.0 ).rg;
			mean += distribution.x;
			squared_mean += distribution.y * distribution.y + distribution.x * distribution.x;
		#else
			float depth = textureLod( shadow_pass, ( gl_FragCoord.xy + vec2( 0.0, uvOffset ) * radius ) / resolution, 0.0 ).r;
			mean += depth;
			squared_mean += depth * depth;
		#endif
	}
	mean = mean / samples;
	squared_mean = squared_mean / samples;
	float std_dev = sqrt( max( 0.0, squared_mean - mean * mean ) );
	gl_FragColor = vec4( mean, std_dev, 0.0, 1.0 );
}`,lA=[new he(1,0,0),new he(-1,0,0),new he(0,1,0),new he(0,-1,0),new he(0,0,1),new he(0,0,-1)],cA=[new he(0,-1,0),new he(0,-1,0),new he(0,0,1),new he(0,0,-1),new he(0,-1,0),new he(0,-1,0)],sv=new Zt,ro=new he,Id=new he;function uA(r,e,t){let s=new mo;const o=new xt,l=new xt,u=new Wt,f=new mM,p=new gM,m={},g=t.maxTextureSize,x={[ds]:Wn,[Wn]:ds,[ki]:ki},_=new ps({defines:{VSM_SAMPLES:8},uniforms:{shadow_pass:{value:null},resolution:{value:new xt},radius:{value:4}},vertexShader:aA,fragmentShader:oA}),w=_.clone();w.defines.HORIZONTAL_PASS=1;const E=new fr;E.setAttribute("position",new Gi(new Float32Array([-1,-1,.5,3,-1,.5,-1,3,.5]),3));const A=new zr(E,_),S=this;this.enabled=!1,this.autoUpdate=!0,this.needsUpdate=!1,this.type=tc;let y=this.type;this.render=function(N,M,C){if(S.enabled===!1||S.autoUpdate===!1&&S.needsUpdate===!1||N.length===0)return;this.type===QS&&(ct("WebGLShadowMap: PCFSoftShadowMap has been removed. Using PCFShadowMap instead."),this.type=tc);const X=r.getRenderTarget(),O=r.getActiveCubeFace(),L=r.getActiveMipmapLevel(),W=r.state;W.setBlending(ta),W.buffers.depth.getReversed()===!0?W.buffers.color.setClear(0,0,0,0):W.buffers.color.setClear(1,1,1,1),W.buffers.depth.setTest(!0),W.setScissorTest(!1);const V=y!==this.type;V&&M.traverse(function(Z){Z.material&&(Array.isArray(Z.material)?Z.material.forEach(re=>re.needsUpdate=!0):Z.material.needsUpdate=!0)});for(let Z=0,re=N.length;Z<re;Z++){const ue=N[Z],ne=ue.shadow;if(ne===void 0){ct("WebGLShadowMap:",ue,"has no shadow.");continue}if(ne.autoUpdate===!1&&ne.needsUpdate===!1)continue;o.copy(ne.mapSize);const J=ne.getFrameExtents();o.multiply(J),l.copy(ne.mapSize),(o.x>g||o.y>g)&&(o.x>g&&(l.x=Math.floor(g/J.x),o.x=l.x*J.x,ne.mapSize.x=l.x),o.y>g&&(l.y=Math.floor(g/J.y),o.y=l.y*J.y,ne.mapSize.y=l.y));const $=r.state.buffers.depth.getReversed();if(ne.camera._reversedDepth=$,ne.map===null||V===!0){if(ne.map!==null&&(ne.map.depthTexture!==null&&(ne.map.depthTexture.dispose(),ne.map.depthTexture=null),ne.map.dispose()),this.type===so){if(ue.isPointLight){ct("WebGLShadowMap: VSM shadow maps are not supported for PointLights. Use PCF or BasicShadowMap instead.");continue}ne.map=new Hi(o.x,o.y,{format:hs,type:Wi,minFilter:Vn,magFilter:Vn,generateMipmaps:!1}),ne.map.texture.name=ue.name+".shadowMap",ne.map.depthTexture=new la(o.x,o.y,Si),ne.map.depthTexture.name=ue.name+".shadowMapDepth",ne.map.depthTexture.format=dr,ne.map.depthTexture.compareFunction=null,ne.map.depthTexture.minFilter=tn,ne.map.depthTexture.magFilter=tn}else ue.isPointLight?(ne.map=new ih(o.x),ne.map.depthTexture=new r_(o.x,Vi)):(ne.map=new Hi(o.x,o.y),ne.map.depthTexture=new la(o.x,o.y,Vi)),ne.map.depthTexture.name=ue.name+".shadowMap",ne.map.depthTexture.format=dr,this.type===tc?(ne.map.depthTexture.compareFunction=$?Yv:qv,ne.map.depthTexture.minFilter=Vn,ne.map.depthTexture.magFilter=Vn):(ne.map.depthTexture.compareFunction=null,ne.map.depthTexture.minFilter=tn,ne.map.depthTexture.magFilter=tn);ne.camera.updateProjectionMatrix()}ne.map.isWebGLCubeRenderTarget!==!0&&(ne.map.width!==o.x||ne.map.height!==o.y)&&ne.map.setSize(o.x,o.y);const B=ne.map.isWebGLCubeRenderTarget?6:ne.getViewportCount();ue.isPointLight!==!0&&ne.updateMatrices(ue,C);const F=(ne.camera.layers.mask&4294967294)!==0?ne.camera.layers:C.layers;for(let ee=0;ee<B;ee++){const Ne=ne.getCamera(ee);if(ue.isPointLight){const oe=ne.camera,xe=ne.matrix,Te=ue.distance||oe.far;Te!==oe.far&&(oe.far=Te,oe.updateProjectionMatrix()),ro.setFromMatrixPosition(ue.matrixWorld),oe.position.copy(ro),Id.copy(oe.position),Id.add(lA[ee]),oe.up.copy(cA[ee]),oe.lookAt(Id),oe.updateMatrixWorld(),xe.makeTranslation(-ro.x,-ro.y,-ro.z),sv.multiplyMatrices(oe.projectionMatrix,oe.matrixWorldInverse),ne._frustum.setFromProjectionMatrix(sv,oe.coordinateSystem,oe.reversedDepth)}if(ne.map.isWebGLCubeRenderTarget)r.setRenderTarget(ne.map,ee),r.clear();else{ee===0&&(r.setRenderTarget(ne.map),r.clear());const oe=ne.getViewport(ee);u.set(l.x*oe.x,l.y*oe.y,l.x*oe.z,l.y*oe.w),W.viewport(u)}s=ne.getFrustum(ee),I(M,C,Ne,ue,F,this.type)}ne.isPointLightShadow!==!0&&this.type===so&&P(ne,C),ne.needsUpdate=!1}y=this.type,S.needsUpdate=!1,r.setRenderTarget(X,O,L)};function P(N,M){const C=e.update(A);_.defines.VSM_SAMPLES!==N.blurSamples&&(_.defines.VSM_SAMPLES=N.blurSamples,w.defines.VSM_SAMPLES=N.blurSamples,_.needsUpdate=!0,w.needsUpdate=!0),N.mapPass===null?N.mapPass=new Hi(o.x,o.y,{format:hs,type:Wi}):(N.mapPass.width!==N.map.width||N.mapPass.height!==N.map.height)&&N.mapPass.setSize(N.map.width,N.map.height),_.uniforms.shadow_pass.value=N.map.depthTexture,_.uniforms.resolution.value.set(N.map.width,N.map.height),_.uniforms.radius.value=N.radius,r.setRenderTarget(N.mapPass),r.clear(),r.renderBufferDirect(M,null,C,_,A,null),w.uniforms.shadow_pass.value=N.mapPass.texture,w.uniforms.resolution.value.set(N.map.width,N.map.height),w.uniforms.radius.value=N.radius,r.setRenderTarget(N.map),r.clear(),r.renderBufferDirect(M,null,C,w,A,null)}function U(N,M,C,X){let O=null;const L=C.isPointLight===!0?N.customDistanceMaterial:N.customDepthMaterial;if(L!==void 0)O=L;else if(O=C.isPointLight===!0?p:f,r.localClippingEnabled&&M.clipShadows===!0&&Array.isArray(M.clippingPlanes)&&M.clippingPlanes.length!==0||M.displacementMap&&M.displacementScale!==0||M.alphaMap&&M.alphaTest>0||M.map&&M.alphaTest>0||M.alphaToCoverage===!0){const W=O.uuid,V=M.uuid;let Z=m[W];Z===void 0&&(Z={},m[W]=Z);let re=Z[V];re===void 0&&(re=O.clone(),Z[V]=re,M.addEventListener("dispose",k)),O=re}if(O.visible=M.visible,O.wireframe=M.wireframe,X===so?O.side=M.shadowSide!==null?M.shadowSide:M.side:O.side=M.shadowSide!==null?M.shadowSide:x[M.side],O.alphaMap=M.alphaMap,O.alphaTest=M.alphaToCoverage===!0?.5:M.alphaTest,O.map=M.map,O.clipShadows=M.clipShadows,O.clippingPlanes=M.clippingPlanes,O.clipIntersection=M.clipIntersection,O.displacementMap=M.displacementMap,O.displacementScale=M.displacementScale,O.displacementBias=M.displacementBias,O.wireframeLinewidth=M.wireframeLinewidth,O.linewidth=M.linewidth,C.isPointLight===!0&&O.isMeshDistanceMaterial===!0){const W=r.properties.get(O);W.light=C}return O}function I(N,M,C,X,O,L){if(N.visible===!1)return;if(N.layers.test(O)&&(N.isMesh||N.isLine||N.isPoints)&&(N.castShadow||N.receiveShadow&&L===so)&&(!N.frustumCulled||N.intersectsFrustum(s))){N.modelViewMatrix.multiplyMatrices(C.matrixWorldInverse,N.matrixWorld);const Z=e.update(N),re=N.material;if(Array.isArray(re)){const ue=Z.groups;for(let ne=0,J=ue.length;ne<J;ne++){const $=ue[ne],B=re[$.materialIndex];if(B&&B.visible){const F=U(N,B,X,L);N.onBeforeShadow(r,N,M,C,Z,F,$),r.renderBufferDirect(C,null,Z,F,N,$),N.onAfterShadow(r,N,M,C,Z,F,$)}}}else if(re.visible){const ue=U(N,re,X,L);N.onBeforeShadow(r,N,M,C,Z,ue,null),r.renderBufferDirect(C,null,Z,ue,N,null),N.onAfterShadow(r,N,M,C,Z,ue,null)}}const V=N.children;for(let Z=0,re=V.length;Z<re;Z++)I(V[Z],M,C,X,O,L)}function k(N){N.target.removeEventListener("dispose",k);for(const C in m){const X=m[C],O=N.target.uuid;O in X&&(X[O].dispose(),delete X[O])}}}function dA(r,e){function t(){let z=!1;const ae=new Wt;let ve=null;const Re=new Wt(0,0,0,0);return{setMask:function(Fe){ve!==Fe&&!z&&(r.colorMask(Fe,Fe,Fe,Fe),ve=Fe)},setLocked:function(Fe){z=Fe},setClear:function(Fe,Oe,rt,ye,ut){ut===!0&&(Fe*=ye,Oe*=ye,rt*=ye),ae.set(Fe,Oe,rt,ye),Re.equals(ae)===!1&&(r.clearColor(Fe,Oe,rt,ye),Re.copy(ae))},reset:function(){z=!1,ve=null,Re.set(-1,0,0,0)}}}function s(){let z=!1,ae=!1,ve=null,Re=null,Fe=null;return{setReversed:function(Oe){if(ae!==Oe){const rt=e.get("EXT_clip_control");Oe?rt.clipControlEXT(rt.LOWER_LEFT_EXT,rt.ZERO_TO_ONE_EXT):rt.clipControlEXT(rt.LOWER_LEFT_EXT,rt.NEGATIVE_ONE_TO_ONE_EXT),ae=Oe;const ye=Fe;Fe=null,this.setClear(ye)}},getReversed:function(){return ae},setTest:function(Oe){Oe?Se(r.DEPTH_TEST):ze(r.DEPTH_TEST)},setMask:function(Oe){ve!==Oe&&!z&&(r.depthMask(Oe),ve=Oe)},setFunc:function(Oe){if(ae&&(Oe=Dy[Oe]),Re!==Oe){switch(Oe){case Gd:r.depthFunc(r.NEVER);break;case Vd:r.depthFunc(r.ALWAYS);break;case Wd:r.depthFunc(r.LESS);break;case fo:r.depthFunc(r.LEQUAL);break;case jd:r.depthFunc(r.EQUAL);break;case Xd:r.depthFunc(r.GEQUAL);break;case $d:r.depthFunc(r.GREATER);break;case qd:r.depthFunc(r.NOTEQUAL);break;default:r.depthFunc(r.LEQUAL)}Re=Oe}},setLocked:function(Oe){z=Oe},setClear:function(Oe){Fe!==Oe&&(Fe=Oe,ae&&(Oe=1-Oe),r.clearDepth(Oe))},reset:function(){z=!1,ve=null,Re=null,Fe=null,ae=!1}}}function o(){let z=!1,ae=null,ve=null,Re=null,Fe=null,Oe=null,rt=null,ye=null,ut=null;return{setTest:function(je){z||(je?Se(r.STENCIL_TEST):ze(r.STENCIL_TEST))},setMask:function(je){ae!==je&&!z&&(r.stencilMask(je),ae=je)},setFunc:function(je,ke,lt){(ve!==je||Re!==ke||Fe!==lt)&&(r.stencilFunc(je,ke,lt),ve=je,Re=ke,Fe=lt)},setOp:function(je,ke,lt){(Oe!==je||rt!==ke||ye!==lt)&&(r.stencilOp(je,ke,lt),Oe=je,rt=ke,ye=lt)},setLocked:function(je){z=je},setClear:function(je){ut!==je&&(r.clearStencil(je),ut=je)},reset:function(){z=!1,ae=null,ve=null,Re=null,Fe=null,Oe=null,rt=null,ye=null,ut=null}}}const l=new t,u=new s,f=new o;let p={};const m=new WeakMap;let g={},x={},_={},w=new WeakMap,E=[],A=null,S=!1,y=null,P=null,U=null,I=null,k=null,N=null,M=null,C=new wt(0,0,0),X=0,O=!1,L=null,W=null,V=null,Z=null,re=null;const ue=r.getParameter(r.MAX_COMBINED_TEXTURE_IMAGE_UNITS);let ne=!1,J=0;const $=r.getParameter(r.VERSION);$.indexOf("WebGL")!==-1?(J=parseFloat(/^WebGL (\d)/.exec($)[1]),ne=J>=1):$.indexOf("OpenGL ES")!==-1&&(J=parseFloat(/^OpenGL ES (\d)/.exec($)[1]),ne=J>=2);let B=null,F={};const ee=r.getParameter(r.SCISSOR_BOX),Ne=r.getParameter(r.VIEWPORT),oe=new Wt().fromArray(ee),xe=new Wt().fromArray(Ne);function Te(z,ae,ve,Re){const Fe=new Uint8Array(4),Oe=r.createTexture();r.bindTexture(z,Oe),r.texParameteri(z,r.TEXTURE_MIN_FILTER,r.NEAREST),r.texParameteri(z,r.TEXTURE_MAG_FILTER,r.NEAREST);for(let rt=0;rt<ve;rt++)z===r.TEXTURE_3D||z===r.TEXTURE_2D_ARRAY?r.texImage3D(ae,0,r.RGBA,1,1,Re,0,r.RGBA,r.UNSIGNED_BYTE,Fe):r.texImage2D(ae+rt,0,r.RGBA,1,1,0,r.RGBA,r.UNSIGNED_BYTE,Fe);return Oe}const De={};De[r.TEXTURE_2D]=Te(r.TEXTURE_2D,r.TEXTURE_2D,1),De[r.TEXTURE_CUBE_MAP]=Te(r.TEXTURE_CUBE_MAP,r.TEXTURE_CUBE_MAP_POSITIVE_X,6),De[r.TEXTURE_2D_ARRAY]=Te(r.TEXTURE_2D_ARRAY,r.TEXTURE_2D_ARRAY,1,1),De[r.TEXTURE_3D]=Te(r.TEXTURE_3D,r.TEXTURE_3D,1,1),l.setClear(0,0,0,1),u.setClear(1),f.setClear(0),Se(r.DEPTH_TEST),u.setFunc(fo),Pt(!1),on(sg),Se(r.CULL_FACE),Lt(ta);function Se(z){g[z]!==!0&&(r.enable(z),g[z]=!0)}function ze(z){g[z]!==!1&&(r.disable(z),g[z]=!1)}function vt(z,ae){return z===r.FRAMEBUFFER?_[r.DRAW_FRAMEBUFFER]===ae&&_[r.READ_FRAMEBUFFER]===ae?!1:(r.bindFramebuffer(r.FRAMEBUFFER,ae),_[r.DRAW_FRAMEBUFFER]=ae,_[r.READ_FRAMEBUFFER]=ae,!0):_[z]===ae?!1:(r.bindFramebuffer(z,ae),_[z]=ae,!0)}function et(z){return z===r.FRAMEBUFFER&&(z=r.DRAW_FRAMEBUFFER),_[z]||null}function Ve(z,ae){let ve=E,Re=!1;if(z){ve=w.get(ae),ve===void 0&&(ve=[],w.set(ae,ve));const Fe=z.textures;if(ve.length!==Fe.length||ve[0]!==r.COLOR_ATTACHMENT0){for(let Oe=0,rt=Fe.length;Oe<rt;Oe++)ve[Oe]=r.COLOR_ATTACHMENT0+Oe;ve.length=Fe.length,Re=!0}}else ve[0]!==r.BACK&&(ve[0]=r.BACK,Re=!0);Re&&r.drawBuffers(ve)}function ft(z){return A!==z?(r.useProgram(z),A=z,!0):!1}const ht={[Qs]:r.FUNC_ADD,[ty]:r.FUNC_SUBTRACT,[ny]:r.FUNC_REVERSE_SUBTRACT};ht[iy]=r.MIN,ht[ry]=r.MAX;const Bt={[sy]:r.ZERO,[ay]:r.ONE,[oy]:r.SRC_COLOR,[Nv]:r.SRC_ALPHA,[hy]:r.SRC_ALPHA_SATURATE,[dy]:r.DST_COLOR,[cy]:r.DST_ALPHA,[ly]:r.ONE_MINUS_SRC_COLOR,[Pv]:r.ONE_MINUS_SRC_ALPHA,[fy]:r.ONE_MINUS_DST_COLOR,[uy]:r.ONE_MINUS_DST_ALPHA,[py]:r.CONSTANT_COLOR,[my]:r.ONE_MINUS_CONSTANT_COLOR,[gy]:r.CONSTANT_ALPHA,[vy]:r.ONE_MINUS_CONSTANT_ALPHA};function Lt(z,ae,ve,Re,Fe,Oe,rt,ye,ut,je){if(z===ta){S===!0&&(ze(r.BLEND),S=!1);return}if(S===!1&&(Se(r.BLEND),S=!0),z!==ey){if(z!==y||je!==O){if((P!==Qs||k!==Qs)&&(r.blendEquation(r.FUNC_ADD),P=Qs,k=Qs),je)switch(z){case lo:r.blendFuncSeparate(r.ONE,r.ONE_MINUS_SRC_ALPHA,r.ONE,r.ONE_MINUS_SRC_ALPHA);break;case ag:r.blendFunc(r.ONE,r.ONE);break;case og:r.blendFuncSeparate(r.ZERO,r.ONE_MINUS_SRC_COLOR,r.ZERO,r.ONE);break;case lg:r.blendFuncSeparate(r.DST_COLOR,r.ONE_MINUS_SRC_ALPHA,r.ZERO,r.ONE);break;default:Nt("WebGLState: Invalid blending: ",z);break}else switch(z){case lo:r.blendFuncSeparate(r.SRC_ALPHA,r.ONE_MINUS_SRC_ALPHA,r.ONE,r.ONE_MINUS_SRC_ALPHA);break;case ag:r.blendFuncSeparate(r.SRC_ALPHA,r.ONE,r.ONE,r.ONE);break;case og:Nt("WebGLState: SubtractiveBlending requires material.premultipliedAlpha = true");break;case lg:Nt("WebGLState: MultiplyBlending requires material.premultipliedAlpha = true");break;default:Nt("WebGLState: Invalid blending: ",z);break}U=null,I=null,N=null,M=null,C.set(0,0,0),X=0,y=z,O=je}return}Fe=Fe||ae,Oe=Oe||ve,rt=rt||Re,(ae!==P||Fe!==k)&&(r.blendEquationSeparate(ht[ae],ht[Fe]),P=ae,k=Fe),(ve!==U||Re!==I||Oe!==N||rt!==M)&&(r.blendFuncSeparate(Bt[ve],Bt[Re],Bt[Oe],Bt[rt]),U=ve,I=Re,N=Oe,M=rt),(ye.equals(C)===!1||ut!==X)&&(r.blendColor(ye.r,ye.g,ye.b,ut),C.copy(ye),X=ut),y=z,O=!1}function nn(z,ae){z.side===ki?ze(r.CULL_FACE):Se(r.CULL_FACE);let ve=z.side===Wn;ae&&(ve=!ve),Pt(ve),z.blending===lo&&z.transparent===!1?Lt(ta):Lt(z.blending,z.blendEquation,z.blendSrc,z.blendDst,z.blendEquationAlpha,z.blendSrcAlpha,z.blendDstAlpha,z.blendColor,z.blendAlpha,z.premultipliedAlpha),u.setFunc(z.depthFunc),u.setTest(z.depthTest),u.setMask(z.depthWrite),l.setMask(z.colorWrite);const Re=z.stencilWrite;f.setTest(Re),Re&&(f.setMask(z.stencilWriteMask),f.setFunc(z.stencilFunc,z.stencilRef,z.stencilFuncMask),f.setOp(z.stencilFail,z.stencilZFail,z.stencilZPass)),qt(z.polygonOffset,z.polygonOffsetFactor,z.polygonOffsetUnits),z.alphaToCoverage===!0?Se(r.SAMPLE_ALPHA_TO_COVERAGE):ze(r.SAMPLE_ALPHA_TO_COVERAGE)}function Pt(z){L!==z&&(z?r.frontFace(r.CW):r.frontFace(r.CCW),L=z)}function on(z){z!==ZS?(Se(r.CULL_FACE),z!==W&&(z===sg?r.cullFace(r.BACK):z===JS?r.cullFace(r.FRONT):r.cullFace(r.FRONT_AND_BACK))):ze(r.CULL_FACE),W=z}function zt(z){z!==V&&(ne&&r.lineWidth(z),V=z)}function qt(z,ae,ve){z?(Se(r.POLYGON_OFFSET_FILL),(Z!==ae||re!==ve)&&(Z=ae,re=ve,u.getReversed()&&(ae=-ae,ve=-ve),r.polygonOffset(ae,ve))):ze(r.POLYGON_OFFSET_FILL)}function gn(z){z?Se(r.SCISSOR_TEST):ze(r.SCISSOR_TEST)}function Sn(z){z===void 0&&(z=r.TEXTURE0+ue-1),B!==z&&(r.activeTexture(z),B=z)}function Q(z,ae,ve){ve===void 0&&(B===null?ve=r.TEXTURE0+ue-1:ve=B);let Re=F[ve];Re===void 0&&(Re={type:void 0,texture:void 0},F[ve]=Re),(Re.type!==z||Re.texture!==ae)&&(B!==ve&&(r.activeTexture(ve),B=ve),r.bindTexture(z,ae||De[z]),Re.type=z,Re.texture=ae)}function yn(){const z=F[B];z!==void 0&&z.type!==void 0&&(r.bindTexture(z.type,null),z.type=void 0,z.texture=void 0)}function Dt(){try{r.compressedTexImage2D(...arguments)}catch(z){Nt("WebGLState:",z)}}function Rt(){try{r.compressedTexImage3D(...arguments)}catch(z){Nt("WebGLState:",z)}}function Le(){try{r.texSubImage2D(...arguments)}catch(z){Nt("WebGLState:",z)}}function jt(){try{r.texSubImage3D(...arguments)}catch(z){Nt("WebGLState:",z)}}function tt(){try{r.compressedTexSubImage2D(...arguments)}catch(z){Nt("WebGLState:",z)}}function it(){try{r.compressedTexSubImage3D(...arguments)}catch(z){Nt("WebGLState:",z)}}function D(){try{r.texStorage2D(...arguments)}catch(z){Nt("WebGLState:",z)}}function b(){try{r.texStorage3D(...arguments)}catch(z){Nt("WebGLState:",z)}}function se(){try{r.texImage2D(...arguments)}catch(z){Nt("WebGLState:",z)}}function Me(){try{r.texImage3D(...arguments)}catch(z){Nt("WebGLState:",z)}}function ge(z){return x[z]!==void 0?x[z]:r.getParameter(z)}function Ce(z,ae){x[z]!==ae&&(r.pixelStorei(z,ae),x[z]=ae)}function j(z){oe.equals(z)===!1&&(r.scissor(z.x,z.y,z.z,z.w),oe.copy(z))}function H(z){xe.equals(z)===!1&&(r.viewport(z.x,z.y,z.z,z.w),xe.copy(z))}function q(z,ae){let ve=m.get(ae);ve===void 0&&(ve=new WeakMap,m.set(ae,ve));let Re=ve.get(z);Re===void 0&&(Re=r.getUniformBlockIndex(ae,z.name),r.uniformBlockBinding(ae,Re,Re),ve.set(z,Re))}function me(z,ae,ve){const Fe=m.get(ae).get(z);p[Fe]!==ve&&(r.bindBufferBase(r.UNIFORM_BUFFER,Fe,ve),p[Fe]=ve)}function Ee(){r.disable(r.BLEND),r.disable(r.CULL_FACE),r.disable(r.DEPTH_TEST),r.disable(r.POLYGON_OFFSET_FILL),r.disable(r.SCISSOR_TEST),r.disable(r.STENCIL_TEST),r.disable(r.SAMPLE_ALPHA_TO_COVERAGE),r.blendEquation(r.FUNC_ADD),r.blendFunc(r.ONE,r.ZERO),r.blendFuncSeparate(r.ONE,r.ZERO,r.ONE,r.ZERO),r.blendColor(0,0,0,0),r.colorMask(!0,!0,!0,!0),r.clearColor(0,0,0,0),r.depthMask(!0),r.depthFunc(r.LESS),u.setReversed(!1),r.clearDepth(1),r.stencilMask(4294967295),r.stencilFunc(r.ALWAYS,0,4294967295),r.stencilOp(r.KEEP,r.KEEP,r.KEEP),r.clearStencil(0),r.cullFace(r.BACK),r.frontFace(r.CCW),r.polygonOffset(0,0),r.activeTexture(r.TEXTURE0),r.bindFramebuffer(r.FRAMEBUFFER,null),r.bindFramebuffer(r.DRAW_FRAMEBUFFER,null),r.bindFramebuffer(r.READ_FRAMEBUFFER,null),r.useProgram(null),r.lineWidth(1),r.scissor(0,0,r.canvas.width,r.canvas.height),r.viewport(0,0,r.canvas.width,r.canvas.height),r.pixelStorei(r.PACK_ALIGNMENT,4),r.pixelStorei(r.UNPACK_ALIGNMENT,4),r.pixelStorei(r.UNPACK_FLIP_Y_WEBGL,!1),r.pixelStorei(r.UNPACK_PREMULTIPLY_ALPHA_WEBGL,!1),r.pixelStorei(r.UNPACK_COLORSPACE_CONVERSION_WEBGL,r.BROWSER_DEFAULT_WEBGL),r.pixelStorei(r.PACK_ROW_LENGTH,0),r.pixelStorei(r.PACK_SKIP_PIXELS,0),r.pixelStorei(r.PACK_SKIP_ROWS,0),r.pixelStorei(r.UNPACK_ROW_LENGTH,0),r.pixelStorei(r.UNPACK_IMAGE_HEIGHT,0),r.pixelStorei(r.UNPACK_SKIP_PIXELS,0),r.pixelStorei(r.UNPACK_SKIP_ROWS,0),r.pixelStorei(r.UNPACK_SKIP_IMAGES,0),g={},x={},B=null,F={},_={},p={},w=new WeakMap,E=[],A=null,S=!1,y=null,P=null,U=null,I=null,k=null,N=null,M=null,C=new wt(0,0,0),X=0,O=!1,L=null,W=null,V=null,Z=null,re=null,oe.set(0,0,r.canvas.width,r.canvas.height),xe.set(0,0,r.canvas.width,r.canvas.height),l.reset(),u.reset(),f.reset()}return{buffers:{color:l,depth:u,stencil:f},enable:Se,disable:ze,bindFramebuffer:vt,getBoundFramebuffer:et,drawBuffers:Ve,useProgram:ft,setBlending:Lt,setMaterial:nn,setFlipSided:Pt,setCullFace:on,setLineWidth:zt,setPolygonOffset:qt,setScissorTest:gn,activeTexture:Sn,bindTexture:Q,unbindTexture:yn,compressedTexImage2D:Dt,compressedTexImage3D:Rt,texImage2D:se,texImage3D:Me,pixelStorei:Ce,getParameter:ge,updateUBOMapping:q,uniformBlockBinding:me,texStorage2D:D,texStorage3D:b,texSubImage2D:Le,texSubImage3D:jt,compressedTexSubImage2D:tt,compressedTexSubImage3D:it,scissor:j,viewport:H,reset:Ee}}function fA(r,e,t,s,o,l,u){const f=e.has("WEBGL_multisampled_render_to_texture")?e.get("WEBGL_multisampled_render_to_texture"):null,p=typeof navigator>"u"?!1:/OculusBrowser/g.test(navigator.userAgent),m=new xt,g=new WeakMap,x=new Set;let _;const w=new WeakMap,E=new Set,A=new FinalizationRegistry(D=>E.delete(D));let S=!1;try{S=typeof OffscreenCanvas<"u"&&new OffscreenCanvas(1,1).getContext("2d")!==null}catch{}function y(D,b){return S?new OffscreenCanvas(D,b):mc("canvas")}function P(D,b,se){let Me=1;const ge=it(D);if((ge.width>se||ge.height>se)&&(Me=se/Math.max(ge.width,ge.height)),Me<1)if(typeof HTMLImageElement<"u"&&D instanceof HTMLImageElement||typeof HTMLCanvasElement<"u"&&D instanceof HTMLCanvasElement||typeof ImageBitmap<"u"&&D instanceof ImageBitmap||typeof VideoFrame<"u"&&D instanceof VideoFrame){const Ce=Math.floor(Me*ge.width),j=Math.floor(Me*ge.height);_===void 0&&(_=y(Ce,j));const H=b?y(Ce,j):_;return H.width=Ce,H.height=j,H.getContext("2d").drawImage(D,0,0,Ce,j),ct("WebGLRenderer: Texture has been resized from ("+ge.width+"x"+ge.height+") to ("+Ce+"x"+j+")."),H}else return"data"in D&&ct("WebGLRenderer: Image in DataTexture is too big ("+ge.width+"x"+ge.height+")."),D;return D}function U(D){return D.type===Si&&(e.has("OES_texture_float_linear")===!1||e.has("EXT_color_buffer_float")===!1)?!1:D.generateMipmaps}function I(D){r.generateMipmap(D)}function k(D){return D.isWebGLCubeRenderTarget?r.TEXTURE_CUBE_MAP:D.isWebGL3DRenderTarget?r.TEXTURE_3D:D.isWebGLArrayRenderTarget||D.isCompressedArrayTexture?r.TEXTURE_2D_ARRAY:r.TEXTURE_2D}function N(D,b,se,Me,ge,Ce=!1){if(D!==null){if(r[D]!==void 0)return r[D];ct("WebGLRenderer: Attempt to use non-existing WebGL internal format '"+D+"'")}let j;Me&&(j=e.get("EXT_texture_norm16"),j||ct("WebGLRenderer: Unable to use normalized textures without EXT_texture_norm16 extension"));let H=b;if(b===r.RED&&(se===r.FLOAT&&(H=r.R32F),se===r.HALF_FLOAT&&(H=r.R16F),se===r.UNSIGNED_BYTE&&(H=r.R8),se===r.UNSIGNED_SHORT&&j&&(H=j.R16_EXT),se===r.SHORT&&j&&(H=j.R16_SNORM_EXT)),b===r.RED_INTEGER&&(se===r.UNSIGNED_BYTE&&(H=r.R8UI),se===r.UNSIGNED_SHORT&&(H=r.R16UI),se===r.UNSIGNED_INT&&(H=r.R32UI),se===r.BYTE&&(H=r.R8I),se===r.SHORT&&(H=r.R16I),se===r.INT&&(H=r.R32I)),b===r.RG&&(se===r.FLOAT&&(H=r.RG32F),se===r.HALF_FLOAT&&(H=r.RG16F),se===r.UNSIGNED_BYTE&&(H=r.RG8),se===r.UNSIGNED_SHORT&&j&&(H=j.RG16_EXT),se===r.SHORT&&j&&(H=j.RG16_SNORM_EXT)),b===r.RG_INTEGER&&(se===r.UNSIGNED_BYTE&&(H=r.RG8UI),se===r.UNSIGNED_SHORT&&(H=r.RG16UI),se===r.UNSIGNED_INT&&(H=r.RG32UI),se===r.BYTE&&(H=r.RG8I),se===r.SHORT&&(H=r.RG16I),se===r.INT&&(H=r.RG32I)),b===r.RGB_INTEGER&&(se===r.UNSIGNED_BYTE&&(H=r.RGB8UI),se===r.UNSIGNED_SHORT&&(H=r.RGB16UI),se===r.UNSIGNED_INT&&(H=r.RGB32UI),se===r.BYTE&&(H=r.RGB8I),se===r.SHORT&&(H=r.RGB16I),se===r.INT&&(H=r.RGB32I)),b===r.RGBA_INTEGER&&(se===r.UNSIGNED_BYTE&&(H=r.RGBA8UI),se===r.UNSIGNED_SHORT&&(H=r.RGBA16UI),se===r.UNSIGNED_INT&&(H=r.RGBA32UI),se===r.BYTE&&(H=r.RGBA8I),se===r.SHORT&&(H=r.RGBA16I),se===r.INT&&(H=r.RGBA32I)),b===r.RGB&&(se===r.UNSIGNED_SHORT&&j&&(H=j.RGB16_EXT),se===r.SHORT&&j&&(H=j.RGB16_SNORM_EXT),se===r.UNSIGNED_INT_5_9_9_9_REV&&(H=r.RGB9_E5),se===r.UNSIGNED_INT_10F_11F_11F_REV&&(H=r.R11F_G11F_B10F)),b===r.RGBA){const q=Ce?pc:Mt.getTransfer(ge);se===r.FLOAT&&(H=r.RGBA32F),se===r.HALF_FLOAT&&(H=r.RGBA16F),se===r.UNSIGNED_BYTE&&(H=q===Ut?r.SRGB8_ALPHA8:r.RGBA8),se===r.UNSIGNED_SHORT&&j&&(H=j.RGBA16_EXT),se===r.SHORT&&j&&(H=j.RGBA16_SNORM_EXT),se===r.UNSIGNED_SHORT_4_4_4_4&&(H=r.RGBA4),se===r.UNSIGNED_SHORT_5_5_5_1&&(H=r.RGB5_A1)}return(H===r.R16F||H===r.R32F||H===r.RG16F||H===r.RG32F||H===r.RGBA16F||H===r.RGBA32F)&&e.get("EXT_color_buffer_float"),H}function M(D,b){let se;return D?b===null||b===Vi||b===oa?se=r.DEPTH24_STENCIL8:b===Si?se=r.DEPTH32F_STENCIL8:b===ho&&(se=r.DEPTH24_STENCIL8,ct("DepthTexture: 16 bit depth attachment is not supported with stencil. Using 24-bit attachment.")):b===null||b===Vi||b===oa?se=r.DEPTH_COMPONENT24:b===Si?se=r.DEPTH_COMPONENT32F:b===ho&&(se=r.DEPTH_COMPONENT16),se}function C(D,b){return U(D)===!0||D.isFramebufferTexture&&D.minFilter!==tn&&D.minFilter!==Vn?Math.log2(Math.max(b.width,b.height))+1:D.mipmaps.length>0?D.mipmaps.length:D.isCompressedTexture&&Array.isArray(D.image)?b.mipmaps.length:1}function X(D){const b=new WeakRef(D);s.get(D).__ref=b,E.add(b),A.register(D,b,b)}function O(D){const b=s.get(D).__ref;b!==void 0&&(E.delete(b),A.unregister(b))}function L(D){V(D.target)}function W(D){Z(D.target)}function V(D){D.removeEventListener("dispose",L),O(D),ue(D),D.isVideoTexture&&g.delete(D),D.isHTMLTexture&&x.delete(D)}function Z(D){D.removeEventListener("dispose",W),O(D),J(D)}function re(){for(const D of E){const b=D.deref();b!==void 0&&(b.isRenderTarget===!0?Z(b):V(b))}E.clear(),x.clear()}function ue(D){const b=s.get(D);if(b.__webglInit===void 0)return;const se=D.source,Me=w.get(se);if(Me){const ge=Me[b.__cacheKey];ge.usedTimes--,ge.usedTimes===0&&ne(D),Object.keys(Me).length===0&&w.delete(se)}s.remove(D)}function ne(D){const b=s.get(D);r.deleteTexture(b.__webglTexture);const se=D.source,Me=w.get(se);delete Me[b.__cacheKey],u.memory.textures--}function J(D){const b=s.get(D);b.__depthDisposeCallback&&b.__depthDisposeCallback();const se=D.depthTexture;if(se&&se.renderTarget===D&&V(se),D.isWebGLCubeRenderTarget)for(let ge=0;ge<6;ge++){if(Array.isArray(b.__webglFramebuffer[ge]))for(let Ce=0;Ce<b.__webglFramebuffer[ge].length;Ce++)r.deleteFramebuffer(b.__webglFramebuffer[ge][Ce]);else r.deleteFramebuffer(b.__webglFramebuffer[ge]);b.__webglDepthbuffer&&r.deleteRenderbuffer(b.__webglDepthbuffer[ge])}else{if(Array.isArray(b.__webglFramebuffer))for(let ge=0;ge<b.__webglFramebuffer.length;ge++)r.deleteFramebuffer(b.__webglFramebuffer[ge]);else r.deleteFramebuffer(b.__webglFramebuffer);if(b.__webglDepthbuffer&&r.deleteRenderbuffer(b.__webglDepthbuffer),b.__webglMultisampledFramebuffer&&r.deleteFramebuffer(b.__webglMultisampledFramebuffer),b.__webglColorRenderbuffer)for(let ge=0;ge<b.__webglColorRenderbuffer.length;ge++)b.__webglColorRenderbuffer[ge]&&r.deleteRenderbuffer(b.__webglColorRenderbuffer[ge]);b.__webglDepthRenderbuffer&&r.deleteRenderbuffer(b.__webglDepthRenderbuffer)}const Me=D.textures;for(let ge=0,Ce=Me.length;ge<Ce;ge++){const j=s.get(Me[ge]);j.__webglTexture&&(r.deleteTexture(j.__webglTexture),u.memory.textures--),s.remove(Me[ge])}s.remove(D)}let $=0;function B(){$=0}function F(){return $}function ee(D){$=D}function Ne(){const D=$;return D>=o.maxTextures&&ct("WebGLTextures: Trying to use "+(D+1)+" texture units while this GPU supports only "+o.maxTextures),$+=1,D}function oe(D){const b=[];return b.push(D.wrapS),b.push(D.wrapT),b.push(D.wrapR||0),b.push(D.magFilter),b.push(D.minFilter),b.push(D.anisotropy),b.push(D.internalFormat),b.push(D.format),b.push(D.type),b.push(D.generateMipmaps),b.push(D.mipmapsAutoUpdate),b.push(D.premultiplyAlpha),b.push(D.flipY),b.push(D.unpackAlignment),b.push(D.colorSpace),b.join()}function xe(D,b){const se=s.get(D);if(D.isVideoTexture&&jt(D),D.isRenderTargetTexture===!1&&D.isExternalTexture!==!0&&D.version>0&&se.__version!==D.version){const Me=D.image;if(Me===null)ct("WebGLRenderer: Texture marked for update but no image data found.");else if(Me.complete===!1)ct("WebGLRenderer: Texture marked for update but image is incomplete");else{Lt(se,D,b);return}}else D.isExternalTexture&&(se.__webglTexture=D.sourceTexture?D.sourceTexture:null);t.bindTexture(r.TEXTURE_2D,se.__webglTexture,r.TEXTURE0+b)}function Te(D,b){const se=s.get(D);if(D.isRenderTargetTexture===!1&&D.version>0&&se.__version!==D.version){Lt(se,D,b);return}else D.isExternalTexture&&(se.__webglTexture=D.sourceTexture?D.sourceTexture:null);t.bindTexture(r.TEXTURE_2D_ARRAY,se.__webglTexture,r.TEXTURE0+b)}function De(D,b){const se=s.get(D);if(D.isRenderTargetTexture===!1&&D.version>0&&se.__version!==D.version){Lt(se,D,b);return}t.bindTexture(r.TEXTURE_3D,se.__webglTexture,r.TEXTURE0+b)}function Se(D,b){const se=s.get(D);if(D.version>0&&se.__version!==D.version){nn(se,D,b);return}t.bindTexture(r.TEXTURE_CUBE_MAP,se.__webglTexture,r.TEXTURE0+b)}const ze={[Yd]:r.REPEAT,[ar]:r.CLAMP_TO_EDGE,[Kd]:r.MIRRORED_REPEAT},vt={[tn]:r.NEAREST,[ad]:r.NEAREST_MIPMAP_NEAREST,[cg]:r.NEAREST_MIPMAP_LINEAR,[Vn]:r.LINEAR,[Sy]:r.LINEAR_MIPMAP_NEAREST,[aa]:r.LINEAR_MIPMAP_LINEAR},et={[wy]:r.NEVER,[Kv]:r.ALWAYS,[Ty]:r.LESS,[qv]:r.LEQUAL,[by]:r.EQUAL,[Yv]:r.GEQUAL,[Ay]:r.GREATER,[Ry]:r.NOTEQUAL};function Ve(D,b){let se=b.magFilter,Me=b.minFilter;if(b.type===Si&&b.format!==dr&&b.format!==sr&&e.has("OES_texture_float_linear")===!1&&((se!==tn||Me!==tn&&Me!==ad)&&or("WebGLRenderer: Unable to use linear filtering with floating point textures. OES_texture_float_linear not supported on this device. Falling back to nearest filtering."),se=tn,Me=Me!==tn&&Me!==Vn&&b.mipmaps.length>0?ad:tn),r.texParameteri(D,r.TEXTURE_WRAP_S,ze[b.wrapS]),r.texParameteri(D,r.TEXTURE_WRAP_T,ze[b.wrapT]),(D===r.TEXTURE_3D||D===r.TEXTURE_2D_ARRAY)&&r.texParameteri(D,r.TEXTURE_WRAP_R,ze[b.wrapR]),r.texParameteri(D,r.TEXTURE_MAG_FILTER,vt[se]),r.texParameteri(D,r.TEXTURE_MIN_FILTER,vt[Me]),b.compareFunction&&(r.texParameteri(D,r.TEXTURE_COMPARE_MODE,r.COMPARE_REF_TO_TEXTURE),r.texParameteri(D,r.TEXTURE_COMPARE_FUNC,et[b.compareFunction])),e.has("EXT_texture_filter_anisotropic")===!0){if(b.magFilter===tn||b.minFilter!==cg&&b.minFilter!==aa||b.type===Si&&e.has("OES_texture_float_linear")===!1)return;if(b.anisotropy>1||s.get(b).__currentAnisotropy){const ge=e.get("EXT_texture_filter_anisotropic");r.texParameterf(D,ge.TEXTURE_MAX_ANISOTROPY_EXT,Math.min(b.anisotropy,o.getMaxAnisotropy())),s.get(b).__currentAnisotropy=b.anisotropy}}}function ft(D,b){let se=!1;D.__webglInit===void 0&&(D.__webglInit=!0,b.addEventListener("dispose",L),X(b));const Me=b.source;let ge=w.get(Me);ge===void 0&&(ge={},w.set(Me,ge));const Ce=oe(b);if(Ce!==D.__cacheKey){ge[Ce]===void 0&&(ge[Ce]={texture:r.createTexture(),usedTimes:0},u.memory.textures++,se=!0),ge[Ce].usedTimes++;const j=ge[D.__cacheKey];j!==void 0&&(ge[D.__cacheKey].usedTimes--,j.usedTimes===0&&ne(b)),D.__cacheKey=Ce,D.__webglTexture=ge[Ce].texture}return se}function ht(D,b,se){return Math.floor(Math.floor(D/se)/b)}function Bt(D,b,se,Me){const Ce=D.updateRanges;if(Ce.length===0)t.texSubImage2D(r.TEXTURE_2D,0,0,0,b.width,b.height,se,Me,b.data);else{Ce.sort((Ee,z)=>Ee.start-z.start);let j=0;for(let Ee=1;Ee<Ce.length;Ee++){const z=Ce[j],ae=Ce[Ee],ve=z.start+z.count,Re=ht(ae.start,b.width,4),Fe=ht(z.start,b.width,4);ae.start<=ve+1&&Re===Fe&&ht(ae.start+ae.count-1,b.width,4)===Re?z.count=Math.max(z.count,ae.start+ae.count-z.start):(++j,Ce[j]=ae)}Ce.length=j+1;const H=t.getParameter(r.UNPACK_ROW_LENGTH),q=t.getParameter(r.UNPACK_SKIP_PIXELS),me=t.getParameter(r.UNPACK_SKIP_ROWS);t.pixelStorei(r.UNPACK_ROW_LENGTH,b.width);for(let Ee=0,z=Ce.length;Ee<z;Ee++){const ae=Ce[Ee],ve=Math.floor(ae.start/4),Re=Math.ceil(ae.count/4),Fe=ve%b.width,Oe=Math.floor(ve/b.width),rt=Re,ye=1;t.pixelStorei(r.UNPACK_SKIP_PIXELS,Fe),t.pixelStorei(r.UNPACK_SKIP_ROWS,Oe),t.texSubImage2D(r.TEXTURE_2D,0,Fe,Oe,rt,ye,se,Me,b.data)}D.clearUpdateRanges(),t.pixelStorei(r.UNPACK_ROW_LENGTH,H),t.pixelStorei(r.UNPACK_SKIP_PIXELS,q),t.pixelStorei(r.UNPACK_SKIP_ROWS,me)}}function Lt(D,b,se){let Me=r.TEXTURE_2D;(b.isDataArrayTexture||b.isCompressedArrayTexture)&&(Me=r.TEXTURE_2D_ARRAY),b.isData3DTexture&&(Me=r.TEXTURE_3D);const ge=ft(D,b),Ce=b.source;t.bindTexture(Me,D.__webglTexture,r.TEXTURE0+se);const j=s.get(Ce);if(Ce.version!==j.__version||ge===!0){if(t.activeTexture(r.TEXTURE0+se),(typeof ImageBitmap<"u"&&b.image instanceof ImageBitmap)===!1){const ye=Mt.getPrimaries(Mt.workingColorSpace),ut=b.colorSpace===Fr?null:Mt.getPrimaries(b.colorSpace),je=b.colorSpace===Fr||ye===ut?r.NONE:r.BROWSER_DEFAULT_WEBGL;t.pixelStorei(r.UNPACK_FLIP_Y_WEBGL,b.flipY),t.pixelStorei(r.UNPACK_PREMULTIPLY_ALPHA_WEBGL,b.premultiplyAlpha),t.pixelStorei(r.UNPACK_COLORSPACE_CONVERSION_WEBGL,je)}t.pixelStorei(r.UNPACK_ALIGNMENT,b.unpackAlignment);let q=P(b.image,!1,o.maxTextureSize);q=tt(b,q);const me=l.convert(b.format,b.colorSpace),Ee=l.convert(b.type);let z=N(b.internalFormat,me,Ee,b.normalized,b.colorSpace,b.isVideoTexture);Ve(Me,b);let ae;const ve=b.mipmaps,Re=b.isVideoTexture!==!0,Fe=j.__version===void 0||ge===!0,Oe=Ce.dataReady,rt=C(b,q);if(b.isDepthTexture)z=M(b.format===sr,b.type),Fe&&(Re?t.texStorage2D(r.TEXTURE_2D,1,z,q.width,q.height):t.texImage2D(r.TEXTURE_2D,0,z,q.width,q.height,0,me,Ee,null));else if(b.isDataTexture)if(ve.length>0){Re&&Fe&&t.texStorage2D(r.TEXTURE_2D,rt,z,ve[0].width,ve[0].height);for(let ye=0,ut=ve.length;ye<ut;ye++)ae=ve[ye],Re?Oe&&t.texSubImage2D(r.TEXTURE_2D,ye,0,0,ae.width,ae.height,me,Ee,ae.data):t.texImage2D(r.TEXTURE_2D,ye,z,ae.width,ae.height,0,me,Ee,ae.data);b.generateMipmaps=!1}else Re?(Fe&&t.texStorage2D(r.TEXTURE_2D,rt,z,q.width,q.height),Oe&&Bt(b,q,me,Ee)):t.texImage2D(r.TEXTURE_2D,0,z,q.width,q.height,0,me,Ee,q.data);else if(b.isCompressedTexture)if(b.isCompressedArrayTexture){Re&&Fe&&t.texStorage3D(r.TEXTURE_2D_ARRAY,rt,z,ve[0].width,ve[0].height,q.depth);for(let ye=0,ut=ve.length;ye<ut;ye++)if(ae=ve[ye],b.format!==Bi)if(me!==null)if(Re){if(Oe)if(b.layerUpdates.size>0){const je=kg(ae.width,ae.height,b.format,b.type);for(const ke of b.layerUpdates){const lt=ae.data.subarray(ke*je/ae.data.BYTES_PER_ELEMENT,(ke+1)*je/ae.data.BYTES_PER_ELEMENT);t.compressedTexSubImage3D(r.TEXTURE_2D_ARRAY,ye,0,0,ke,ae.width,ae.height,1,me,lt)}}else t.compressedTexSubImage3D(r.TEXTURE_2D_ARRAY,ye,0,0,0,ae.width,ae.height,q.depth,me,ae.data)}else t.compressedTexImage3D(r.TEXTURE_2D_ARRAY,ye,z,ae.width,ae.height,q.depth,0,ae.data,0,0);else ct("WebGLRenderer: Attempt to load unsupported compressed texture format in .uploadTexture()");else Re?Oe&&t.texSubImage3D(r.TEXTURE_2D_ARRAY,ye,0,0,0,ae.width,ae.height,q.depth,me,Ee,ae.data):t.texImage3D(r.TEXTURE_2D_ARRAY,ye,z,ae.width,ae.height,q.depth,0,me,Ee,ae.data);b.layerUpdates.size>0&&b.clearLayerUpdates()}else{Re&&Fe&&t.texStorage2D(r.TEXTURE_2D,rt,z,ve[0].width,ve[0].height);for(let ye=0,ut=ve.length;ye<ut;ye++)ae=ve[ye],b.format!==Bi?me!==null?Re?Oe&&t.compressedTexSubImage2D(r.TEXTURE_2D,ye,0,0,ae.width,ae.height,me,ae.data):t.compressedTexImage2D(r.TEXTURE_2D,ye,z,ae.width,ae.height,0,ae.data):ct("WebGLRenderer: Attempt to load unsupported compressed texture format in .uploadTexture()"):Re?Oe&&t.texSubImage2D(r.TEXTURE_2D,ye,0,0,ae.width,ae.height,me,Ee,ae.data):t.texImage2D(r.TEXTURE_2D,ye,z,ae.width,ae.height,0,me,Ee,ae.data)}else if(b.isDataArrayTexture)if(Re){if(Fe&&t.texStorage3D(r.TEXTURE_2D_ARRAY,rt,z,q.width,q.height,q.depth),Oe)if(b.layerUpdates.size>0){const ye=kg(q.width,q.height,b.format,b.type);for(const ut of b.layerUpdates){const je=q.data.subarray(ut*ye/q.data.BYTES_PER_ELEMENT,(ut+1)*ye/q.data.BYTES_PER_ELEMENT);t.texSubImage3D(r.TEXTURE_2D_ARRAY,0,0,0,ut,q.width,q.height,1,me,Ee,je)}b.clearLayerUpdates()}else t.texSubImage3D(r.TEXTURE_2D_ARRAY,0,0,0,0,q.width,q.height,q.depth,me,Ee,q.data)}else t.texImage3D(r.TEXTURE_2D_ARRAY,0,z,q.width,q.height,q.depth,0,me,Ee,q.data);else if(b.isData3DTexture)Re?(Fe&&t.texStorage3D(r.TEXTURE_3D,rt,z,q.width,q.height,q.depth),Oe&&t.texSubImage3D(r.TEXTURE_3D,0,0,0,0,q.width,q.height,q.depth,me,Ee,q.data)):t.texImage3D(r.TEXTURE_3D,0,z,q.width,q.height,q.depth,0,me,Ee,q.data);else if(b.isFramebufferTexture){if(Fe)if(Re)t.texStorage2D(r.TEXTURE_2D,rt,z,q.width,q.height);else{let ye=q.width,ut=q.height;for(let je=0;je<rt;je++)t.texImage2D(r.TEXTURE_2D,je,z,ye,ut,0,me,Ee,null),ye>>=1,ut>>=1}}else if(b.isHTMLTexture){if(typeof r.texElementSubImage2D=="function"){const ye=r.canvas;if(ye.getAttribute("content")!=="drawable"&&ye.setAttribute("content","drawable"),q.hasAttribute("drawable")||q.setAttribute("drawable",""),q.parentNode!==ye){ye.appendChild(q),x.add(b),ye.onpaint=lt=>{const Ht=lt.changedElements;for(const wn of x)Ht.includes(wn.image)&&(wn.needsUpdate=!0)},ye.requestPaint();return}let ut;try{ut=ye.getElementImageDefaultSize(q)}catch(lt){if(lt.name!=="InvalidStateError")throw lt;ye.requestPaint();return}const je=Math.ceil(ut.width),ke=Math.ceil(ut.height);if(je===0||ke===0)return;(Fe||D.__width!==je||D.__height!==ke)&&(t.texImage2D(r.TEXTURE_2D,0,r.RGBA8,je,ke,0,r.RGBA,r.UNSIGNED_BYTE,null),D.__width=je,D.__height=ke),r.texElementSubImage2D(r.TEXTURE_2D,0,0,0,q,{width:je,height:ke}),r.texParameteri(r.TEXTURE_2D,r.TEXTURE_MIN_FILTER,r.LINEAR),r.texParameteri(r.TEXTURE_2D,r.TEXTURE_WRAP_S,r.CLAMP_TO_EDGE),r.texParameteri(r.TEXTURE_2D,r.TEXTURE_WRAP_T,r.CLAMP_TO_EDGE)}}else if(ve.length>0){if(Re&&Fe){const ye=it(ve[0]);t.texStorage2D(r.TEXTURE_2D,rt,z,ye.width,ye.height)}for(let ye=0,ut=ve.length;ye<ut;ye++)ae=ve[ye],Re?Oe&&t.texSubImage2D(r.TEXTURE_2D,ye,0,0,me,Ee,ae):t.texImage2D(r.TEXTURE_2D,ye,z,me,Ee,ae);b.generateMipmaps=!1}else if(Re){if(Fe){const ye=it(q);t.texStorage2D(r.TEXTURE_2D,rt,z,ye.width,ye.height)}Oe&&t.texSubImage2D(r.TEXTURE_2D,0,0,0,me,Ee,q)}else t.texImage2D(r.TEXTURE_2D,0,z,me,Ee,q);U(b)&&b.mipmapsAutoUpdate===!0&&I(Me),j.__version=Ce.version,b.onUpdate&&b.onUpdate(b)}D.__version=b.version}function nn(D,b,se){if(b.image.length!==6)return;const Me=ft(D,b),ge=b.source;t.bindTexture(r.TEXTURE_CUBE_MAP,D.__webglTexture,r.TEXTURE0+se);const Ce=s.get(ge);if(ge.version!==Ce.__version||Me===!0){t.activeTexture(r.TEXTURE0+se);const j=Mt.getPrimaries(Mt.workingColorSpace),H=b.colorSpace===Fr?null:Mt.getPrimaries(b.colorSpace),q=b.colorSpace===Fr||j===H?r.NONE:r.BROWSER_DEFAULT_WEBGL;t.pixelStorei(r.UNPACK_FLIP_Y_WEBGL,b.flipY),t.pixelStorei(r.UNPACK_PREMULTIPLY_ALPHA_WEBGL,b.premultiplyAlpha),t.pixelStorei(r.UNPACK_ALIGNMENT,b.unpackAlignment),t.pixelStorei(r.UNPACK_COLORSPACE_CONVERSION_WEBGL,q);const me=b.isCompressedTexture||b.image[0].isCompressedTexture,Ee=b.image[0]&&b.image[0].isDataTexture,z=[];for(let ke=0;ke<6;ke++)!me&&!Ee?z[ke]=P(b.image[ke],!0,o.maxCubemapSize):z[ke]=Ee?b.image[ke].image:b.image[ke],z[ke]=tt(b,z[ke]);const ae=z[0],ve=l.convert(b.format,b.colorSpace),Re=l.convert(b.type);let Fe=N(b.internalFormat,ve,Re,b.normalized,b.colorSpace);const Oe=b.isVideoTexture!==!0,rt=Ce.__version===void 0||Me===!0,ye=ge.dataReady;let ut=C(b,ae);Ve(r.TEXTURE_CUBE_MAP,b);let je;if(b.isDepthTexture){if(Fe=M(b.format===sr,b.type),rt)if(Oe)t.texStorage2D(r.TEXTURE_CUBE_MAP,1,Fe,ae.width,ae.height);else for(let ke=0;ke<6;ke++)t.texImage2D(r.TEXTURE_CUBE_MAP_POSITIVE_X+ke,0,Fe,ae.width,ae.height,0,ve,Re,null)}else if(me){Oe&&rt&&t.texStorage2D(r.TEXTURE_CUBE_MAP,ut,Fe,ae.width,ae.height);for(let ke=0;ke<6;ke++){je=z[ke].mipmaps;for(let lt=0;lt<je.length;lt++){const Ht=je[lt];b.format!==Bi?ve!==null?Oe?ye&&t.compressedTexSubImage2D(r.TEXTURE_CUBE_MAP_POSITIVE_X+ke,lt,0,0,Ht.width,Ht.height,ve,Ht.data):t.compressedTexImage2D(r.TEXTURE_CUBE_MAP_POSITIVE_X+ke,lt,Fe,Ht.width,Ht.height,0,Ht.data):ct("WebGLRenderer: Attempt to load unsupported compressed texture format in .setTextureCube()"):Oe?ye&&t.texSubImage2D(r.TEXTURE_CUBE_MAP_POSITIVE_X+ke,lt,0,0,Ht.width,Ht.height,ve,Re,Ht.data):t.texImage2D(r.TEXTURE_CUBE_MAP_POSITIVE_X+ke,lt,Fe,Ht.width,Ht.height,0,ve,Re,Ht.data)}}}else{if(je=b.mipmaps,Oe&&rt){je.length>0&&ut++;const ke=it(z[0]);t.texStorage2D(r.TEXTURE_CUBE_MAP,ut,Fe,ke.width,ke.height)}for(let ke=0;ke<6;ke++)if(Ee){Oe?ye&&t.texSubImage2D(r.TEXTURE_CUBE_MAP_POSITIVE_X+ke,0,0,0,z[ke].width,z[ke].height,ve,Re,z[ke].data):t.texImage2D(r.TEXTURE_CUBE_MAP_POSITIVE_X+ke,0,Fe,z[ke].width,z[ke].height,0,ve,Re,z[ke].data);for(let lt=0;lt<je.length;lt++){const wn=je[lt].image[ke].image;Oe?ye&&t.texSubImage2D(r.TEXTURE_CUBE_MAP_POSITIVE_X+ke,lt+1,0,0,wn.width,wn.height,ve,Re,wn.data):t.texImage2D(r.TEXTURE_CUBE_MAP_POSITIVE_X+ke,lt+1,Fe,wn.width,wn.height,0,ve,Re,wn.data)}}else{Oe?ye&&t.texSubImage2D(r.TEXTURE_CUBE_MAP_POSITIVE_X+ke,0,0,0,ve,Re,z[ke]):t.texImage2D(r.TEXTURE_CUBE_MAP_POSITIVE_X+ke,0,Fe,ve,Re,z[ke]);for(let lt=0;lt<je.length;lt++){const Ht=je[lt];Oe?ye&&t.texSubImage2D(r.TEXTURE_CUBE_MAP_POSITIVE_X+ke,lt+1,0,0,ve,Re,Ht.image[ke]):t.texImage2D(r.TEXTURE_CUBE_MAP_POSITIVE_X+ke,lt+1,Fe,ve,Re,Ht.image[ke])}}}U(b)&&b.mipmapsAutoUpdate===!0&&I(r.TEXTURE_CUBE_MAP),Ce.__version=ge.version,b.onUpdate&&b.onUpdate(b)}D.__version=b.version}function Pt(D,b,se,Me,ge,Ce){const j=l.convert(se.format,se.colorSpace),H=l.convert(se.type),q=N(se.internalFormat,j,H,se.normalized,se.colorSpace),me=s.get(b),Ee=s.get(se);if(Ee.__renderTarget=b,!me.__hasExternalTextures){const z=Math.max(1,b.width>>Ce),ae=Math.max(1,b.height>>Ce);ge===r.TEXTURE_3D||ge===r.TEXTURE_2D_ARRAY?t.texImage3D(ge,Ce,q,z,ae,b.depth,0,j,H,null):t.texImage2D(ge,Ce,q,z,ae,0,j,H,null)}t.bindFramebuffer(r.FRAMEBUFFER,D),Le(b)?f.framebufferTexture2DMultisampleEXT(r.FRAMEBUFFER,Me,ge,Ee.__webglTexture,0,Rt(b)):(ge===r.TEXTURE_2D||ge>=r.TEXTURE_CUBE_MAP_POSITIVE_X&&ge<=r.TEXTURE_CUBE_MAP_NEGATIVE_Z)&&r.framebufferTexture2D(r.FRAMEBUFFER,Me,ge,Ee.__webglTexture,Ce),t.bindFramebuffer(r.FRAMEBUFFER,null)}function on(D,b,se){if(r.bindRenderbuffer(r.RENDERBUFFER,D),b.depthBuffer){const Me=b.depthTexture,ge=Me&&Me.isDepthTexture?Me.type:null,Ce=M(b.stencilBuffer,ge),j=b.stencilBuffer?r.DEPTH_STENCIL_ATTACHMENT:r.DEPTH_ATTACHMENT;Le(b)?f.renderbufferStorageMultisampleEXT(r.RENDERBUFFER,Rt(b),Ce,b.width,b.height):se?r.renderbufferStorageMultisample(r.RENDERBUFFER,Rt(b),Ce,b.width,b.height):r.renderbufferStorage(r.RENDERBUFFER,Ce,b.width,b.height),r.framebufferRenderbuffer(r.FRAMEBUFFER,j,r.RENDERBUFFER,D)}else{const Me=b.textures;for(let ge=0;ge<Me.length;ge++){const Ce=Me[ge],j=l.convert(Ce.format,Ce.colorSpace),H=l.convert(Ce.type),q=N(Ce.internalFormat,j,H,Ce.normalized,Ce.colorSpace);Le(b)?f.renderbufferStorageMultisampleEXT(r.RENDERBUFFER,Rt(b),q,b.width,b.height):se?r.renderbufferStorageMultisample(r.RENDERBUFFER,Rt(b),q,b.width,b.height):r.renderbufferStorage(r.RENDERBUFFER,q,b.width,b.height)}}r.bindRenderbuffer(r.RENDERBUFFER,null)}function zt(D,b,se){const Me=b.isWebGLCubeRenderTarget===!0;if(t.bindFramebuffer(r.FRAMEBUFFER,D),!(b.depthTexture&&b.depthTexture.isDepthTexture))throw new Error("THREE.WebGLTextures: renderTarget.depthTexture must be an instance of THREE.DepthTexture.");const ge=s.get(b.depthTexture);ge.__renderTarget=b;const Ce=Me?b.depthTexture.image[0]:b.depthTexture.image;(!ge.__webglTexture||Ce.width!==b.width||Ce.height!==b.height)&&(Ce.width=b.width,Ce.height=b.height,b.depthTexture.needsUpdate=!0),Me?Se(b.depthTexture,0):xe(b.depthTexture,0);const j=ge.__webglTexture,H=Rt(b),q=Me?r.TEXTURE_CUBE_MAP_POSITIVE_X+se:r.TEXTURE_2D,me=b.depthTexture.format===sr?r.DEPTH_STENCIL_ATTACHMENT:r.DEPTH_ATTACHMENT;if(b.depthTexture.format===dr)Le(b)?f.framebufferTexture2DMultisampleEXT(r.FRAMEBUFFER,me,q,j,0,H):r.framebufferTexture2D(r.FRAMEBUFFER,me,q,j,0);else if(b.depthTexture.format===sr)Le(b)?f.framebufferTexture2DMultisampleEXT(r.FRAMEBUFFER,me,q,j,0,H):r.framebufferTexture2D(r.FRAMEBUFFER,me,q,j,0);else throw new Error("THREE.WebGLTextures: Unknown depthTexture format.")}function qt(D){const b=s.get(D),se=D.isWebGLCubeRenderTarget===!0;if(b.__boundDepthTexture!==D.depthTexture){const Me=D.depthTexture;if(b.__depthDisposeCallback&&b.__depthDisposeCallback(),Me){const ge=()=>{delete b.__boundDepthTexture,delete b.__depthDisposeCallback,Me.removeEventListener("dispose",ge)};Me.addEventListener("dispose",ge),b.__depthDisposeCallback=ge}b.__boundDepthTexture=Me}if(D.depthTexture&&!b.__autoAllocateDepthBuffer)if(se)for(let Me=0;Me<6;Me++)zt(b.__webglFramebuffer[Me],D,Me);else D.texture.mipmaps.length>0?zt(b.__webglFramebuffer[0],D,0):zt(b.__webglFramebuffer,D,0);else if(se){b.__webglDepthbuffer=[];for(let Me=0;Me<6;Me++)if(t.bindFramebuffer(r.FRAMEBUFFER,b.__webglFramebuffer[Me]),b.__webglDepthbuffer[Me]===void 0)b.__webglDepthbuffer[Me]=r.createRenderbuffer(),on(b.__webglDepthbuffer[Me],D,!1);else{const ge=D.stencilBuffer?r.DEPTH_STENCIL_ATTACHMENT:r.DEPTH_ATTACHMENT,Ce=b.__webglDepthbuffer[Me];r.bindRenderbuffer(r.RENDERBUFFER,Ce),r.framebufferRenderbuffer(r.FRAMEBUFFER,ge,r.RENDERBUFFER,Ce)}}else if(D.texture.mipmaps.length>0?t.bindFramebuffer(r.FRAMEBUFFER,b.__webglFramebuffer[0]):t.bindFramebuffer(r.FRAMEBUFFER,b.__webglFramebuffer),b.__webglDepthbuffer===void 0)b.__webglDepthbuffer=r.createRenderbuffer(),on(b.__webglDepthbuffer,D,!1);else{const ge=D.stencilBuffer?r.DEPTH_STENCIL_ATTACHMENT:r.DEPTH_ATTACHMENT,Ce=b.__webglDepthbuffer;r.bindRenderbuffer(r.RENDERBUFFER,Ce),r.framebufferRenderbuffer(r.FRAMEBUFFER,ge,r.RENDERBUFFER,Ce)}t.bindFramebuffer(r.FRAMEBUFFER,null)}function gn(D,b,se){const Me=s.get(D);b!==void 0&&Pt(Me.__webglFramebuffer,D,D.texture,r.COLOR_ATTACHMENT0,r.TEXTURE_2D,0),se!==void 0&&qt(D)}function Sn(D){const b=D.texture,se=s.get(D),Me=s.get(b);D.addEventListener("dispose",W),X(D);const ge=D.textures,Ce=D.isWebGLCubeRenderTarget===!0,j=ge.length>1;if(j||(Me.__webglTexture===void 0&&(Me.__webglTexture=r.createTexture()),Me.__version=b.version,u.memory.textures++),Ce){se.__webglFramebuffer=[];for(let H=0;H<6;H++)if(b.mipmaps.length>0){se.__webglFramebuffer[H]=[];for(let q=0;q<b.mipmaps.length;q++)se.__webglFramebuffer[H][q]=r.createFramebuffer()}else se.__webglFramebuffer[H]=r.createFramebuffer()}else{if(b.mipmaps.length>0){se.__webglFramebuffer=[];for(let H=0;H<b.mipmaps.length;H++)se.__webglFramebuffer[H]=r.createFramebuffer()}else se.__webglFramebuffer=r.createFramebuffer();if(j)for(let H=0,q=ge.length;H<q;H++){const me=s.get(ge[H]);me.__webglTexture===void 0&&(me.__webglTexture=r.createTexture(),u.memory.textures++)}if(D.samples>0&&Le(D)===!1){se.__webglMultisampledFramebuffer=r.createFramebuffer(),se.__webglColorRenderbuffer=[],t.bindFramebuffer(r.FRAMEBUFFER,se.__webglMultisampledFramebuffer);for(let H=0;H<ge.length;H++){const q=ge[H];se.__webglColorRenderbuffer[H]=r.createRenderbuffer(),r.bindRenderbuffer(r.RENDERBUFFER,se.__webglColorRenderbuffer[H]);const me=l.convert(q.format,q.colorSpace),Ee=l.convert(q.type),z=N(q.internalFormat,me,Ee,q.normalized,q.colorSpace,D.isXRRenderTarget===!0),ae=Rt(D);r.renderbufferStorageMultisample(r.RENDERBUFFER,ae,z,D.width,D.height),r.framebufferRenderbuffer(r.FRAMEBUFFER,r.COLOR_ATTACHMENT0+H,r.RENDERBUFFER,se.__webglColorRenderbuffer[H])}r.bindRenderbuffer(r.RENDERBUFFER,null),D.depthBuffer&&(se.__webglDepthRenderbuffer=r.createRenderbuffer(),on(se.__webglDepthRenderbuffer,D,!0)),t.bindFramebuffer(r.FRAMEBUFFER,null)}}if(Ce){t.bindTexture(r.TEXTURE_CUBE_MAP,Me.__webglTexture),Ve(r.TEXTURE_CUBE_MAP,b);for(let H=0;H<6;H++)if(b.mipmaps.length>0)for(let q=0;q<b.mipmaps.length;q++)Pt(se.__webglFramebuffer[H][q],D,b,r.COLOR_ATTACHMENT0,r.TEXTURE_CUBE_MAP_POSITIVE_X+H,q);else Pt(se.__webglFramebuffer[H],D,b,r.COLOR_ATTACHMENT0,r.TEXTURE_CUBE_MAP_POSITIVE_X+H,0);U(b)?I(r.TEXTURE_CUBE_MAP):b.mipmaps.length>0&&r.texParameteri(r.TEXTURE_CUBE_MAP,r.TEXTURE_MAX_LEVEL,b.mipmaps.length-1),t.unbindTexture()}else if(j){for(let H=0,q=ge.length;H<q;H++){const me=ge[H],Ee=s.get(me);let z=r.TEXTURE_2D;(D.isWebGL3DRenderTarget||D.isWebGLArrayRenderTarget)&&(z=D.isWebGL3DRenderTarget?r.TEXTURE_3D:r.TEXTURE_2D_ARRAY),t.bindTexture(z,Ee.__webglTexture),Ve(z,me),Pt(se.__webglFramebuffer,D,me,r.COLOR_ATTACHMENT0+H,z,0),U(me)&&I(z)}t.unbindTexture()}else{let H=r.TEXTURE_2D;if((D.isWebGL3DRenderTarget||D.isWebGLArrayRenderTarget)&&(H=D.isWebGL3DRenderTarget?r.TEXTURE_3D:r.TEXTURE_2D_ARRAY),t.bindTexture(H,Me.__webglTexture),Ve(H,b),b.mipmaps.length>0)for(let q=0;q<b.mipmaps.length;q++)Pt(se.__webglFramebuffer[q],D,b,r.COLOR_ATTACHMENT0,H,q);else Pt(se.__webglFramebuffer,D,b,r.COLOR_ATTACHMENT0,H,0);U(b)?I(H):b.mipmaps.length>0&&r.texParameteri(H,r.TEXTURE_MAX_LEVEL,b.mipmaps.length-1),t.unbindTexture()}D.depthBuffer&&qt(D)}function Q(D){const b=D.textures;for(let se=0,Me=b.length;se<Me;se++){const ge=b[se];if(U(ge)&&ge.mipmapsAutoUpdate===!0){const Ce=k(D),j=s.get(ge).__webglTexture;t.bindTexture(Ce,j),I(Ce),t.unbindTexture()}}}const yn=[];function Dt(D){if(D.samples>0){if(Le(D)===!1){const b=D.textures,se=D.width,Me=D.height;let ge=r.COLOR_BUFFER_BIT;const Ce=D.stencilBuffer?r.DEPTH_STENCIL_ATTACHMENT:r.DEPTH_ATTACHMENT,j=s.get(D),H=b.length>1;if(H)for(let me=0;me<b.length;me++)t.bindFramebuffer(r.FRAMEBUFFER,j.__webglMultisampledFramebuffer),r.framebufferRenderbuffer(r.FRAMEBUFFER,r.COLOR_ATTACHMENT0+me,r.RENDERBUFFER,null),t.bindFramebuffer(r.FRAMEBUFFER,j.__webglFramebuffer),r.framebufferTexture2D(r.DRAW_FRAMEBUFFER,r.COLOR_ATTACHMENT0+me,r.TEXTURE_2D,null,0);t.bindFramebuffer(r.READ_FRAMEBUFFER,j.__webglMultisampledFramebuffer),D.texture.mipmaps.length>0?t.bindFramebuffer(r.DRAW_FRAMEBUFFER,j.__webglFramebuffer[0]):t.bindFramebuffer(r.DRAW_FRAMEBUFFER,j.__webglFramebuffer);for(let me=0;me<b.length;me++){if(D.resolveDepthBuffer&&(D.depthBuffer&&(ge|=r.DEPTH_BUFFER_BIT),D.stencilBuffer&&D.resolveStencilBuffer&&(ge|=r.STENCIL_BUFFER_BIT)),H){r.framebufferRenderbuffer(r.READ_FRAMEBUFFER,r.COLOR_ATTACHMENT0,r.RENDERBUFFER,j.__webglColorRenderbuffer[me]);const Ee=s.get(b[me]).__webglTexture;r.framebufferTexture2D(r.DRAW_FRAMEBUFFER,r.COLOR_ATTACHMENT0,r.TEXTURE_2D,Ee,0)}r.blitFramebuffer(0,0,se,Me,0,0,se,Me,ge,r.NEAREST),p===!0&&(yn.length=0,yn.push(r.COLOR_ATTACHMENT0+me),D.depthBuffer&&D.storeMultisampledDepthBuffer===!1&&yn.push(Ce),r.invalidateFramebuffer(r.READ_FRAMEBUFFER,yn))}if(t.bindFramebuffer(r.READ_FRAMEBUFFER,null),t.bindFramebuffer(r.DRAW_FRAMEBUFFER,null),H)for(let me=0;me<b.length;me++){t.bindFramebuffer(r.FRAMEBUFFER,j.__webglMultisampledFramebuffer),r.framebufferRenderbuffer(r.FRAMEBUFFER,r.COLOR_ATTACHMENT0+me,r.RENDERBUFFER,j.__webglColorRenderbuffer[me]);const Ee=s.get(b[me]).__webglTexture;t.bindFramebuffer(r.FRAMEBUFFER,j.__webglFramebuffer),r.framebufferTexture2D(r.DRAW_FRAMEBUFFER,r.COLOR_ATTACHMENT0+me,r.TEXTURE_2D,Ee,0)}t.bindFramebuffer(r.DRAW_FRAMEBUFFER,j.__webglMultisampledFramebuffer)}else if(D.depthBuffer&&D.storeMultisampledDepthBuffer===!1&&p){const b=D.stencilBuffer?r.DEPTH_STENCIL_ATTACHMENT:r.DEPTH_ATTACHMENT;r.invalidateFramebuffer(r.DRAW_FRAMEBUFFER,[b])}}}function Rt(D){return Math.min(o.maxSamples,D.samples)}function Le(D){const b=s.get(D);return D.samples>0&&e.has("WEBGL_multisampled_render_to_texture")===!0&&b.__useRenderToTexture!==!1}function jt(D){const b=u.render.frame;g.get(D)!==b&&(g.set(D,b),D.update())}function tt(D,b){const se=D.colorSpace,Me=D.format,ge=D.type;return D.isCompressedTexture===!0||D.isVideoTexture===!0||se!==hc&&se!==Fr&&(Mt.getTransfer(se)===Ut?(Me!==Bi||ge!==Qn)&&ct("WebGLTextures: sRGB encoded textures have to use RGBAFormat and UnsignedByteType."):Nt("WebGLTextures: Unsupported texture color space:",se)),b}function it(D){return typeof HTMLImageElement<"u"&&D instanceof HTMLImageElement?(m.width=D.naturalWidth||D.width,m.height=D.naturalHeight||D.height):typeof VideoFrame<"u"&&D instanceof VideoFrame?(m.width=D.displayWidth,m.height=D.displayHeight):(m.width=D.width,m.height=D.height),m}this.allocateTextureUnit=Ne,this.resetTextureUnits=B,this.getTextureUnits=F,this.setTextureUnits=ee,this.setTexture2D=xe,this.setTexture2DArray=Te,this.setTexture3D=De,this.setTextureCube=Se,this.rebindTextures=gn,this.setupRenderTarget=Sn,this.updateRenderTargetMipmap=Q,this.updateMultisampleRenderTarget=Dt,this.setupDepthRenderbuffer=qt,this.setupFrameBufferTexture=Pt,this.useMultisampledRTT=Le,this.dispose=re}function hA(r,e){function t(s,o=Fr){let l;const u=Mt.getTransfer(o);if(s===Qn)return r.UNSIGNED_BYTE;if(s===Xf)return r.UNSIGNED_SHORT_4_4_4_4;if(s===$f)return r.UNSIGNED_SHORT_5_5_5_1;if(s===Vv)return r.UNSIGNED_INT_5_9_9_9_REV;if(s===Wv)return r.UNSIGNED_INT_10F_11F_11F_REV;if(s===Hv)return r.BYTE;if(s===Gv)return r.SHORT;if(s===ho)return r.UNSIGNED_SHORT;if(s===jf)return r.INT;if(s===Vi)return r.UNSIGNED_INT;if(s===Si)return r.FLOAT;if(s===Wi)return r.HALF_FLOAT;if(s===jv)return r.ALPHA;if(s===Xv)return r.RGB;if(s===Bi)return r.RGBA;if(s===dr)return r.DEPTH_COMPONENT;if(s===sr)return r.DEPTH_STENCIL;if(s===$v)return r.RED;if(s===qf)return r.RED_INTEGER;if(s===hs)return r.RG;if(s===Yf)return r.RG_INTEGER;if(s===Kf)return r.RGBA_INTEGER;if(s===rc||s===sc||s===ac||s===oc)if(u===Ut)if(l=e.get("WEBGL_compressed_texture_s3tc_srgb"),l!==null){if(s===rc)return l.COMPRESSED_SRGB_S3TC_DXT1_EXT;if(s===sc)return l.COMPRESSED_SRGB_ALPHA_S3TC_DXT1_EXT;if(s===ac)return l.COMPRESSED_SRGB_ALPHA_S3TC_DXT3_EXT;if(s===oc)return l.COMPRESSED_SRGB_ALPHA_S3TC_DXT5_EXT}else return null;else if(l=e.get("WEBGL_compressed_texture_s3tc"),l!==null){if(s===rc)return l.COMPRESSED_RGB_S3TC_DXT1_EXT;if(s===sc)return l.COMPRESSED_RGBA_S3TC_DXT1_EXT;if(s===ac)return l.COMPRESSED_RGBA_S3TC_DXT3_EXT;if(s===oc)return l.COMPRESSED_RGBA_S3TC_DXT5_EXT}else return null;if(s===Zd||s===Jd||s===Qd||s===ef)if(l=e.get("WEBGL_compressed_texture_pvrtc"),l!==null){if(s===Zd)return l.COMPRESSED_RGB_PVRTC_4BPPV1_IMG;if(s===Jd)return l.COMPRESSED_RGB_PVRTC_2BPPV1_IMG;if(s===Qd)return l.COMPRESSED_RGBA_PVRTC_4BPPV1_IMG;if(s===ef)return l.COMPRESSED_RGBA_PVRTC_2BPPV1_IMG}else return null;if(s===tf||s===nf||s===rf||s===sf||s===af||s===dc||s===of)if(l=e.get("WEBGL_compressed_texture_etc"),l!==null){if(s===tf||s===nf)return u===Ut?l.COMPRESSED_SRGB8_ETC2:l.COMPRESSED_RGB8_ETC2;if(s===rf)return u===Ut?l.COMPRESSED_SRGB8_ALPHA8_ETC2_EAC:l.COMPRESSED_RGBA8_ETC2_EAC;if(s===sf)return l.COMPRESSED_R11_EAC;if(s===af)return l.COMPRESSED_SIGNED_R11_EAC;if(s===dc)return l.COMPRESSED_RG11_EAC;if(s===of)return l.COMPRESSED_SIGNED_RG11_EAC}else return null;if(s===lf||s===cf||s===uf||s===df||s===ff||s===hf||s===pf||s===mf||s===gf||s===vf||s===_f||s===xf||s===Sf||s===yf)if(l=e.get("WEBGL_compressed_texture_astc"),l!==null){if(s===lf)return u===Ut?l.COMPRESSED_SRGB8_ALPHA8_ASTC_4x4_KHR:l.COMPRESSED_RGBA_ASTC_4x4_KHR;if(s===cf)return u===Ut?l.COMPRESSED_SRGB8_ALPHA8_ASTC_5x4_KHR:l.COMPRESSED_RGBA_ASTC_5x4_KHR;if(s===uf)return u===Ut?l.COMPRESSED_SRGB8_ALPHA8_ASTC_5x5_KHR:l.COMPRESSED_RGBA_ASTC_5x5_KHR;if(s===df)return u===Ut?l.COMPRESSED_SRGB8_ALPHA8_ASTC_6x5_KHR:l.COMPRESSED_RGBA_ASTC_6x5_KHR;if(s===ff)return u===Ut?l.COMPRESSED_SRGB8_ALPHA8_ASTC_6x6_KHR:l.COMPRESSED_RGBA_ASTC_6x6_KHR;if(s===hf)return u===Ut?l.COMPRESSED_SRGB8_ALPHA8_ASTC_8x5_KHR:l.COMPRESSED_RGBA_ASTC_8x5_KHR;if(s===pf)return u===Ut?l.COMPRESSED_SRGB8_ALPHA8_ASTC_8x6_KHR:l.COMPRESSED_RGBA_ASTC_8x6_KHR;if(s===mf)return u===Ut?l.COMPRESSED_SRGB8_ALPHA8_ASTC_8x8_KHR:l.COMPRESSED_RGBA_ASTC_8x8_KHR;if(s===gf)return u===Ut?l.COMPRESSED_SRGB8_ALPHA8_ASTC_10x5_KHR:l.COMPRESSED_RGBA_ASTC_10x5_KHR;if(s===vf)return u===Ut?l.COMPRESSED_SRGB8_ALPHA8_ASTC_10x6_KHR:l.COMPRESSED_RGBA_ASTC_10x6_KHR;if(s===_f)return u===Ut?l.COMPRESSED_SRGB8_ALPHA8_ASTC_10x8_KHR:l.COMPRESSED_RGBA_ASTC_10x8_KHR;if(s===xf)return u===Ut?l.COMPRESSED_SRGB8_ALPHA8_ASTC_10x10_KHR:l.COMPRESSED_RGBA_ASTC_10x10_KHR;if(s===Sf)return u===Ut?l.COMPRESSED_SRGB8_ALPHA8_ASTC_12x10_KHR:l.COMPRESSED_RGBA_ASTC_12x10_KHR;if(s===yf)return u===Ut?l.COMPRESSED_SRGB8_ALPHA8_ASTC_12x12_KHR:l.COMPRESSED_RGBA_ASTC_12x12_KHR}else return null;if(s===Mf||s===Ef||s===wf)if(l=e.get("EXT_texture_compression_bptc"),l!==null){if(s===Mf)return u===Ut?l.COMPRESSED_SRGB_ALPHA_BPTC_UNORM_EXT:l.COMPRESSED_RGBA_BPTC_UNORM_EXT;if(s===Ef)return l.COMPRESSED_RGB_BPTC_SIGNED_FLOAT_EXT;if(s===wf)return l.COMPRESSED_RGB_BPTC_UNSIGNED_FLOAT_EXT}else return null;if(s===Tf||s===bf||s===fc||s===Af)if(l=e.get("EXT_texture_compression_rgtc"),l!==null){if(s===Tf)return l.COMPRESSED_RED_RGTC1_EXT;if(s===bf)return l.COMPRESSED_SIGNED_RED_RGTC1_EXT;if(s===fc)return l.COMPRESSED_RED_GREEN_RGTC2_EXT;if(s===Af)return l.COMPRESSED_SIGNED_RED_GREEN_RGTC2_EXT}else return null;return s===oa?r.UNSIGNED_INT_24_8:r[s]!==void 0?r[s]:null}return{convert:t}}const pA=`
void main() {

	gl_Position = vec4( position, 1.0 );

}`,mA=`
uniform sampler2DArray depthColor;
uniform float depthWidth;
uniform float depthHeight;

void main() {

	vec2 coord = vec2( gl_FragCoord.x / depthWidth, gl_FragCoord.y / depthHeight );

	if ( coord.x >= 1.0 ) {

		gl_FragDepth = texture( depthColor, vec3( coord.x - 1.0, coord.y, 1 ) ).r;

	} else {

		gl_FragDepth = texture( depthColor, vec3( coord.x, coord.y, 0 ) ).r;

	}

}`;class gA{constructor(){this.texture=null,this.mesh=null,this.depthNear=0,this.depthFar=0}init(e,t){if(this.texture===null){const s=new s_(e.texture);(e.depthNear!==t.depthNear||e.depthFar!==t.depthFar)&&(this.depthNear=e.depthNear,this.depthFar=e.depthFar),this.texture=s}}getMesh(e){if(this.texture!==null&&this.mesh===null){const t=e.cameras[0].viewport,s=new ps({vertexShader:pA,fragmentShader:mA,uniforms:{depthColor:{value:this.texture},depthWidth:{value:t.z},depthHeight:{value:t.w}}});this.mesh=new zr(new Mc(20,20),s)}return this.mesh}reset(){this.texture=null,this.mesh=null}getDepthTexture(){return this.texture}}class vA extends ms{constructor(e,t){super();const s=this;let o=null,l=1,u=null,f="local-floor",p=1,m=null,g=null,x=null,_=null,w=null,E=null;const A=typeof XRWebGLBinding<"u",S=new gA,y={},P=t.getContextAttributes();let U=null,I=null;const k=[],N=[],M=new xt;let C=null,X=null;const O=new xi;O.viewport=new Wt;const L=new xi;L.viewport=new Wt;const W=[O,L],V=new TM;let Z=null,re=null;this.cameraAutoUpdate=!0,this.enabled=!1,this.isPresenting=!1,this.getController=function(oe){let xe=k[oe];return xe===void 0&&(xe=new vd,k[oe]=xe),xe.getTargetRaySpace()},this.getControllerGrip=function(oe){let xe=k[oe];return xe===void 0&&(xe=new vd,k[oe]=xe),xe.getGripSpace()},this.getHand=function(oe){let xe=k[oe];return xe===void 0&&(xe=new vd,k[oe]=xe),xe.getHandSpace()};function ue(oe){const xe=N.indexOf(oe.inputSource);if(xe===-1)return;const Te=k[xe];Te!==void 0&&(Te.update(oe.inputSource,oe.frame,m||u),Te.dispatchEvent({type:oe.type,data:oe.inputSource}))}function ne(){o.removeEventListener("select",ue),o.removeEventListener("selectstart",ue),o.removeEventListener("selectend",ue),o.removeEventListener("squeeze",ue),o.removeEventListener("squeezestart",ue),o.removeEventListener("squeezeend",ue),o.removeEventListener("end",ne),o.removeEventListener("inputsourceschange",J);for(let oe=0;oe<k.length;oe++){const xe=N[oe];xe!==null&&(N[oe]=null,k[oe].disconnect(xe))}Z=null,re=null,S.reset();for(const oe in y)delete y[oe];if(e.setRenderTarget(U),w=null,_=null,x=null,o=null,I=null,Ne.stop(),s.isPresenting=!1,e.setPixelRatio(C),e.setSize(M.width,M.height,!1),X!==null){const oe=X.camera;oe.fov=X.fov,oe.zoom=X.zoom,oe.updateProjectionMatrix(),X=null}s.dispatchEvent({type:"sessionend"})}this.setFramebufferScaleFactor=function(oe){l=oe,s.isPresenting===!0&&ct("WebXRManager: Cannot change framebuffer scale while presenting.")},this.setReferenceSpaceType=function(oe){f=oe,s.isPresenting===!0&&ct("WebXRManager: Cannot change reference space type while presenting.")},this.getReferenceSpace=function(){return m||u},this.setReferenceSpace=function(oe){m=oe},this.getBaseLayer=function(){return _!==null?_:w},this.getBinding=function(){return x===null&&A&&(x=new XRWebGLBinding(o,t)),x},this.getFrame=function(){return E},this.getSession=function(){return o},this.setSession=async function(oe){if(o=oe,o!==null){if(U=e.getRenderTarget(),o.addEventListener("select",ue),o.addEventListener("selectstart",ue),o.addEventListener("selectend",ue),o.addEventListener("squeeze",ue),o.addEventListener("squeezestart",ue),o.addEventListener("squeezeend",ue),o.addEventListener("end",ne),o.addEventListener("inputsourceschange",J),P.xrCompatible!==!0&&await t.makeXRCompatible(),C=e.getPixelRatio(),e.getSize(M),A&&"createProjectionLayer"in XRWebGLBinding.prototype){let Te=null,De=null,Se=null;P.depth&&(Se=P.stencil?t.DEPTH24_STENCIL8:t.DEPTH_COMPONENT24,Te=P.stencil?sr:dr,De=P.stencil?oa:Vi);const ze={colorFormat:t.RGBA8,depthFormat:Se,scaleFactor:l};x=this.getBinding(),_=x.createProjectionLayer(ze),o.updateRenderState({layers:[_]}),e.setPixelRatio(1),e.setSize(_.textureWidth,_.textureHeight,!1),I=new Hi(_.textureWidth,_.textureHeight,{format:Bi,type:Qn,depthTexture:new la(_.textureWidth,_.textureHeight,De,void 0,void 0,void 0,void 0,void 0,void 0,Te),stencilBuffer:P.stencil,colorSpace:e.outputColorSpace,samples:P.antialias?4:0,resolveDepthBuffer:_.ignoreDepthValues===!1,resolveStencilBuffer:_.ignoreDepthValues===!1,storeMultisampledDepthBuffer:_.ignoreDepthValues===!1,storeMultisampledStencilBuffer:_.ignoreDepthValues===!1})}else{const Te={antialias:P.antialias,alpha:!0,depth:P.depth,stencil:P.stencil,framebufferScaleFactor:l};w=new XRWebGLLayer(o,t,Te),o.updateRenderState({baseLayer:w}),e.setPixelRatio(1),e.setSize(w.framebufferWidth,w.framebufferHeight,!1),I=new Hi(w.framebufferWidth,w.framebufferHeight,{format:Bi,type:Qn,colorSpace:e.outputColorSpace,stencilBuffer:P.stencil,resolveDepthBuffer:w.ignoreDepthValues===!1,resolveStencilBuffer:w.ignoreDepthValues===!1,storeMultisampledDepthBuffer:w.ignoreDepthValues===!1,storeMultisampledStencilBuffer:w.ignoreDepthValues===!1})}I.isXRRenderTarget=!0,this.setFoveation(p),m=null,u=await o.requestReferenceSpace(f),Ne.setContext(o),Ne.start(),s.isPresenting=!0,s.dispatchEvent({type:"sessionstart"})}},this.getEnvironmentBlendMode=function(){if(o!==null)return o.environmentBlendMode},this.getDepthTexture=function(){return S.getDepthTexture()};function J(oe){for(let xe=0;xe<oe.removed.length;xe++){const Te=oe.removed[xe],De=N.indexOf(Te);De>=0&&(N[De]=null,k[De].disconnect(Te))}for(let xe=0;xe<oe.added.length;xe++){const Te=oe.added[xe];let De=N.indexOf(Te);if(De===-1){for(let ze=0;ze<k.length;ze++)if(ze>=N.length){N.push(Te),De=ze;break}else if(N[ze]===null){N[ze]=Te,De=ze;break}if(De===-1)break}const Se=k[De];Se&&Se.connect(Te)}}function $(oe,xe){xe===null?oe.matrixWorld.copy(oe.matrix):oe.matrixWorld.multiplyMatrices(xe.matrixWorld,oe.matrix),oe.matrixWorldInverse.copy(oe.matrixWorld).invert()}this.updateCamera=function(oe){if(o===null)return;let xe=oe.near,Te=oe.far;S.texture!==null&&(S.depthNear>0&&(xe=S.depthNear),S.depthFar>0&&(Te=S.depthFar)),V.near=L.near=O.near=xe,V.far=L.far=O.far=Te,(Z!==V.near||re!==V.far)&&(o.updateRenderState({depthNear:V.near,depthFar:V.far}),Z=V.near,re=V.far),V.layers.mask=oe.layers.mask|6,O.layers.mask=V.layers.mask&-5,L.layers.mask=V.layers.mask&-3;const De=oe.parent,Se=V.cameras;$(V,De);for(let ze=0;ze<Se.length;ze++)$(Se[ze],De);V.projectionMatrix.copy(O.projectionMatrix),V.projectionMatrixInverse.copy(O.projectionMatrixInverse),X===null&&oe.isPerspectiveCamera&&(X={camera:oe,fov:oe.fov,zoom:oe.zoom}),B(oe,V,De)};function B(oe,xe,Te){Te===null?oe.matrix.copy(xe.matrixWorld):(oe.matrix.copy(Te.matrixWorld),oe.matrix.invert(),oe.matrix.multiply(xe.matrixWorld)),oe.matrix.decompose(oe.position,oe.quaternion,oe.scale),oe.updateMatrixWorld(!0),oe.projectionMatrix.copy(xe.projectionMatrix),oe.projectionMatrixInverse.copy(xe.projectionMatrixInverse),oe.isPerspectiveCamera&&(oe.fov=Cf*2*Math.atan(1/oe.projectionMatrix.elements[5]),oe.zoom=1)}this.getCamera=function(){return V},this.getFoveation=function(){if(!(_===null&&w===null))return p},this.setFoveation=function(oe){p=oe,_!==null&&(_.fixedFoveation=oe),w!==null&&w.fixedFoveation!==void 0&&(w.fixedFoveation=oe)},this.hasDepthSensing=function(){return S.texture!==null},this.getDepthSensingMesh=function(){return S.getMesh(V)},this.getCameraTexture=function(oe){return y[oe]};let F=null;function ee(oe,xe){if(g=xe.getViewerPose(m||u),E=xe,g!==null){const Te=g.views;w!==null&&(e.setRenderTargetFramebuffer(I,w.framebuffer),e.setRenderTarget(I));let De=!1;Te.length!==V.cameras.length&&(V.cameras.length=0,De=!0);for(let et=0;et<Te.length;et++){const Ve=Te[et];let ft=null;if(w!==null)ft=w.getViewport(Ve);else{const Bt=x.getViewSubImage(_,Ve);ft=Bt.viewport,et===0&&(e.setRenderTargetTextures(I,Bt.colorTexture,Bt.depthStencilTexture),e.setRenderTarget(I))}let ht=W[et];ht===void 0&&(ht=new xi,ht.layers.enable(et),ht.viewport=new Wt,W[et]=ht),ht.matrix.fromArray(Ve.transform.matrix),ht.matrix.decompose(ht.position,ht.quaternion,ht.scale),ht.projectionMatrix.fromArray(Ve.projectionMatrix),ht.projectionMatrixInverse.copy(ht.projectionMatrix).invert(),ht.viewport.set(ft.x,ft.y,ft.width,ft.height),et===0&&(V.matrix.copy(ht.matrix),V.matrix.decompose(V.position,V.quaternion,V.scale)),De===!0&&V.cameras.push(ht)}const Se=o.enabledFeatures;if(Se&&Se.includes("depth-sensing")&&o.depthUsage=="gpu-optimized"&&A){x=s.getBinding();const et=x.getDepthInformation(Te[0]);et&&et.isValid&&et.texture&&S.init(et,o.renderState)}if(Se&&Se.includes("camera-access")&&A){e.state.unbindTexture(),x=s.getBinding();for(let et=0;et<Te.length;et++){const Ve=Te[et].camera;if(Ve){let ft=y[Ve];ft||(ft=new s_,y[Ve]=ft);const ht=x.getCameraImage(Ve);ft.sourceTexture=ht}}}}for(let Te=0;Te<k.length;Te++){const De=N[Te],Se=k[Te];De!==null&&Se!==void 0&&Se.update(De,xe,m||u)}F&&F(oe,xe),xe.detectedPlanes&&s.dispatchEvent({type:"planesdetected",data:xe}),E=null}const Ne=new u_;Ne.setAnimationLoop(ee),this.setAnimationLoop=function(oe){F=oe},this.dispose=function(){}}}const _A=new Zt,y_=new dt;y_.set(-1,0,0,0,1,0,0,0,1);function xA(r,e){function t(S,y){S.matrixAutoUpdate===!0&&S.updateMatrix(),y.value.copy(S.matrix)}function s(S,y){y.color.getRGB(S.fogColor.value,a_(r)),y.isFog?(S.fogNear.value=y.near,S.fogFar.value=y.far):y.isFogExp2&&(S.fogDensity.value=y.density)}function o(S,y,P,U,I){y.isNodeMaterial?y.uniformsNeedUpdate=!1:y.isMeshBasicMaterial?l(S,y):y.isMeshLambertMaterial?(l(S,y),y.envMap&&(S.envMapIntensity.value=y.envMapIntensity)):y.isMeshToonMaterial?(l(S,y),x(S,y)):y.isMeshPhongMaterial?(l(S,y),g(S,y),y.envMap&&(S.envMapIntensity.value=y.envMapIntensity)):y.isMeshStandardMaterial?(l(S,y),_(S,y),y.isMeshPhysicalMaterial&&w(S,y,I)):y.isMeshMatcapMaterial?(l(S,y),E(S,y)):y.isMeshDepthMaterial?l(S,y):y.isMeshDistanceMaterial?(l(S,y),A(S,y)):y.isMeshNormalMaterial?l(S,y):y.isLineBasicMaterial?(u(S,y),y.isLineDashedMaterial&&f(S,y)):y.isPointsMaterial?p(S,y,P,U):y.isSpriteMaterial?m(S,y):y.isShadowMaterial?(S.color.value.copy(y.color),S.opacity.value=y.opacity):y.isShaderMaterial&&(y.uniformsNeedUpdate=!1)}function l(S,y){S.opacity.value=y.opacity,y.color&&S.diffuse.value.copy(y.color),y.emissive&&S.emissive.value.copy(y.emissive).multiplyScalar(y.emissiveIntensity),y.map&&(S.map.value=y.map,t(y.map,S.mapTransform)),y.alphaMap&&(S.alphaMap.value=y.alphaMap,t(y.alphaMap,S.alphaMapTransform)),y.bumpMap&&(S.bumpMap.value=y.bumpMap,t(y.bumpMap,S.bumpMapTransform),S.bumpScale.value=y.bumpScale,y.side===Wn&&(S.bumpScale.value*=-1)),y.normalMap&&(S.normalMap.value=y.normalMap,t(y.normalMap,S.normalMapTransform),S.normalScale.value.copy(y.normalScale),y.side===Wn&&S.normalScale.value.negate()),y.displacementMap&&(S.displacementMap.value=y.displacementMap,t(y.displacementMap,S.displacementMapTransform),S.displacementScale.value=y.displacementScale,S.displacementBias.value=y.displacementBias),y.emissiveMap&&(S.emissiveMap.value=y.emissiveMap,t(y.emissiveMap,S.emissiveMapTransform)),y.specularMap&&(S.specularMap.value=y.specularMap,t(y.specularMap,S.specularMapTransform)),y.alphaTest>0&&(S.alphaTest.value=y.alphaTest);const P=e.get(y),U=P.envMap,I=P.envMapRotation;U&&(S.envMap.value=U,S.envMapRotation.value.setFromMatrix4(_A.makeRotationFromEuler(I)).transpose(),U.isCubeTexture&&U.isRenderTargetTexture===!1&&S.envMapRotation.value.premultiply(y_),S.reflectivity.value=y.reflectivity,S.ior.value=y.ior,S.refractionRatio.value=y.refractionRatio),y.lightMap&&(S.lightMap.value=y.lightMap,S.lightMapIntensity.value=y.lightMapIntensity,t(y.lightMap,S.lightMapTransform)),y.aoMap&&(S.aoMap.value=y.aoMap,S.aoMapIntensity.value=y.aoMapIntensity,t(y.aoMap,S.aoMapTransform))}function u(S,y){S.diffuse.value.copy(y.color),S.opacity.value=y.opacity,y.map&&(S.map.value=y.map,t(y.map,S.mapTransform))}function f(S,y){S.dashSize.value=y.dashSize,S.totalSize.value=y.dashSize+y.gapSize,S.scale.value=y.scale}function p(S,y,P,U){S.diffuse.value.copy(y.color),S.opacity.value=y.opacity,S.size.value=y.size*P,S.scale.value=U*.5,y.map&&(S.map.value=y.map,t(y.map,S.uvTransform)),y.alphaMap&&(S.alphaMap.value=y.alphaMap,t(y.alphaMap,S.alphaMapTransform)),y.alphaTest>0&&(S.alphaTest.value=y.alphaTest)}function m(S,y){S.diffuse.value.copy(y.color),S.opacity.value=y.opacity,S.rotation.value=y.rotation,y.map&&(S.map.value=y.map,t(y.map,S.mapTransform)),y.alphaMap&&(S.alphaMap.value=y.alphaMap,t(y.alphaMap,S.alphaMapTransform)),y.alphaTest>0&&(S.alphaTest.value=y.alphaTest)}function g(S,y){S.specular.value.copy(y.specular),S.shininess.value=Math.max(y.shininess,1e-4)}function x(S,y){y.gradientMap&&(S.gradientMap.value=y.gradientMap)}function _(S,y){S.metalness.value=y.metalness,y.metalnessMap&&(S.metalnessMap.value=y.metalnessMap,t(y.metalnessMap,S.metalnessMapTransform)),S.roughness.value=y.roughness,y.roughnessMap&&(S.roughnessMap.value=y.roughnessMap,t(y.roughnessMap,S.roughnessMapTransform)),y.envMap&&(S.envMapIntensity.value=y.envMapIntensity)}function w(S,y,P){S.ior.value=y.ior,y.diffuseRoughness>0&&(S.diffuseRoughness.value=y.diffuseRoughness,y.diffuseRoughnessMap&&(S.diffuseRoughnessMap.value=y.diffuseRoughnessMap,t(y.diffuseRoughnessMap,S.diffuseRoughnessMapTransform))),y.sheen>0&&(S.sheenColor.value.copy(y.sheenColor).multiplyScalar(y.sheen),S.sheenRoughness.value=y.sheenRoughness,y.sheenColorMap&&(S.sheenColorMap.value=y.sheenColorMap,t(y.sheenColorMap,S.sheenColorMapTransform)),y.sheenRoughnessMap&&(S.sheenRoughnessMap.value=y.sheenRoughnessMap,t(y.sheenRoughnessMap,S.sheenRoughnessMapTransform))),y.clearcoat>0&&(S.clearcoat.value=y.clearcoat,S.clearcoatRoughness.value=y.clearcoatRoughness,y.clearcoatMap&&(S.clearcoatMap.value=y.clearcoatMap,t(y.clearcoatMap,S.clearcoatMapTransform)),y.clearcoatRoughnessMap&&(S.clearcoatRoughnessMap.value=y.clearcoatRoughnessMap,t(y.clearcoatRoughnessMap,S.clearcoatRoughnessMapTransform)),y.clearcoatNormalMap&&(S.clearcoatNormalMap.value=y.clearcoatNormalMap,t(y.clearcoatNormalMap,S.clearcoatNormalMapTransform),S.clearcoatNormalScale.value.copy(y.clearcoatNormalScale),y.side===Wn&&S.clearcoatNormalScale.value.negate())),y.dispersion>0&&(S.dispersion.value=y.dispersion),y.retroreflectivity>0&&(S.retroreflectivity.value=y.retroreflectivity),y.iridescence>0&&(S.iridescence.value=y.iridescence,S.iridescenceIOR.value=y.iridescenceIOR,S.iridescenceThicknessMinimum.value=y.iridescenceThicknessMinimum,S.iridescenceThicknessMaximum.value=y.iridescenceThicknessMaximum,y.iridescenceMap&&(S.iridescenceMap.value=y.iridescenceMap,t(y.iridescenceMap,S.iridescenceMapTransform)),y.iridescenceThicknessMap&&(S.iridescenceThicknessMap.value=y.iridescenceThicknessMap,t(y.iridescenceThicknessMap,S.iridescenceThicknessMapTransform))),y.transmission>0&&(S.transmission.value=y.transmission,S.transmissionSamplerMap.value=P.texture,S.transmissionSamplerSize.value.set(P.width,P.height),y.transmissionMap&&(S.transmissionMap.value=y.transmissionMap,t(y.transmissionMap,S.transmissionMapTransform)),S.thickness.value=y.thickness,y.thicknessMap&&(S.thicknessMap.value=y.thicknessMap,t(y.thicknessMap,S.thicknessMapTransform)),S.attenuationDistance.value=y.attenuationDistance,S.attenuationColor.value.copy(y.attenuationColor)),y.anisotropy>0&&(S.anisotropyVector.value.set(y.anisotropy*Math.cos(y.anisotropyRotation),y.anisotropy*Math.sin(y.anisotropyRotation)),y.anisotropyMap&&(S.anisotropyMap.value=y.anisotropyMap,t(y.anisotropyMap,S.anisotropyMapTransform))),S.specularIntensity.value=y.specularIntensity,S.specularColor.value.copy(y.specularColor),y.specularColorMap&&(S.specularColorMap.value=y.specularColorMap,t(y.specularColorMap,S.specularColorMapTransform)),y.specularIntensityMap&&(S.specularIntensityMap.value=y.specularIntensityMap,t(y.specularIntensityMap,S.specularIntensityMapTransform))}function E(S,y){y.matcap&&(S.matcap.value=y.matcap)}function A(S,y){const P=e.get(y).light;S.referencePosition.value.setFromMatrixPosition(P.matrixWorld),S.nearDistance.value=P.shadow.camera.near,S.farDistance.value=P.shadow.camera.far}return{refreshFogUniforms:s,refreshMaterialUniforms:o}}function SA(r,e,t,s){let o={},l={};function u(P,U){const I=U.program;s.uniformBlockBinding(P,I,o[P.id])}function f(P,U){let I=o[P.id];I===void 0&&(E(P),I=p(P),o[P.id]=I,P.addEventListener("dispose",S));const k=U.program;s.updateUBOMapping(P,k);const N=e.render.frame;l[P.id]!==N&&(m(P),l[P.id]=N)}function p(P){const U=r.createBuffer(),I=P.__size,k=P.usage;return r.bindBuffer(r.UNIFORM_BUFFER,U),r.bufferData(r.UNIFORM_BUFFER,I,k),r.bindBuffer(r.UNIFORM_BUFFER,null),U}function m(P){const U=o[P.id],I=P.uniforms,k=P.__cache;r.bindBuffer(r.UNIFORM_BUFFER,U);for(let N=0,M=I.length;N<M;N++){const C=I[N];if(Array.isArray(C))for(let X=0,O=C.length;X<O;X++)g(C[X],N,X,k);else g(C,N,0,k)}r.bindBuffer(r.UNIFORM_BUFFER,null)}function g(P,U,I,k){if(_(P,U,I,k)===!0){const N=P.__offset,M=P.value;if(Array.isArray(M)){let C=0;for(let X=0;X<M.length;X++){const O=M[X],L=A(O,!0);x(O,P.__data,C),C+=L.storage/Float32Array.BYTES_PER_ELEMENT}}else x(M,P.__data,0);r.bufferSubData(r.UNIFORM_BUFFER,N,P.__data)}}function x(P,U,I){typeof P=="number"||typeof P=="boolean"?U[I]=P:P.isMatrix3?(U[I]=P.elements[0],U[I+1]=P.elements[1],U[I+2]=P.elements[2],U[I+3]=0,U[I+4]=P.elements[3],U[I+5]=P.elements[4],U[I+6]=P.elements[5],U[I+7]=0,U[I+8]=P.elements[6],U[I+9]=P.elements[7],U[I+10]=P.elements[8],U[I+11]=0):ArrayBuffer.isView(P)?U.set(P.subarray(0,U.length-I),I):P.toArray(U,I)}function _(P,U,I,k){const N=P.value,M=U+"_"+I;if(Array.isArray(N)){k[M]===void 0&&(k[M]=[]);const C=k[M];let X=!1;for(let O=0;O<N.length;O++)w(N[O],C,O)===!0&&(X=!0);return X}return w(N,k,M)}function w(P,U,I){if(U[I]===void 0)return typeof P=="number"||typeof P=="boolean"?U[I]=P:ArrayBuffer.isView(P)?U[I]=P.slice():U[I]=P.clone(),!0;{const k=U[I];if(typeof P=="number"||typeof P=="boolean"){if(k!==P)return U[I]=P,!0}else{if(ArrayBuffer.isView(P))return!0;if(k.equals(P)===!1)return k.copy(P),!0}}return!1}function E(P){const U=P.uniforms;let I=0;const k=16;for(let M=0,C=U.length;M<C;M++){const X=Array.isArray(U[M])?U[M]:[U[M]];for(let O=0,L=X.length;O<L;O++){const W=X[O],V=Array.isArray(W.value)?W.value:[W.value],Z=Array.isArray(U[M])||Array.isArray(W.value);let re=I;for(let ne=0,J=V.length;ne<J;ne++){const $=V[ne],B=A($,Z),F=I%k,ee=F%B.boundary,Ne=F+ee;I+=ee,Ne!==0&&k-Ne<B.storage&&(I+=k-Ne),ne===0&&(re=I),I+=B.storage}const ue=W.type==="int"?Int32Array:W.type==="uint"?Uint32Array:Float32Array;W.__data=new ue((I-re)/Float32Array.BYTES_PER_ELEMENT),W.__offset=re}}const N=I%k;return N>0&&(I+=k-N),P.__size=I,P.__cache={},this}function A(P,U){const I={boundary:0,storage:0};return typeof P=="number"||typeof P=="boolean"?(I.boundary=4,I.storage=4):P.isVector2?(I.boundary=8,I.storage=8):P.isVector3||P.isColor?(I.boundary=16,I.storage=12):P.isVector4?(I.boundary=16,I.storage=16):P.isMatrix3?(I.boundary=16,I.storage=48):P.isMatrix4?(I.boundary=16,I.storage=64):P.isTexture?ct("WebGLRenderer: Texture samplers can not be part of an uniforms group."):ArrayBuffer.isView(P)?(I.boundary=16,I.storage=P.byteLength):ct("WebGLRenderer: Unsupported uniform value type.",P),U===!0&&(I.boundary=16,I.storage=Math.ceil(I.storage/16)*16),I}function S(P){const U=P.target;U.removeEventListener("dispose",S),r.deleteBuffer(o[U.id]),delete o[U.id],delete l[U.id]}function y(){for(const P in o)r.deleteBuffer(o[P]);o={},l={}}return{bind:u,update:f,dispose:y}}const yA=new Uint16Array([12469,15057,12620,14925,13266,14620,13807,14376,14323,13990,14545,13625,14713,13328,14840,12882,14931,12528,14996,12233,15039,11829,15066,11525,15080,11295,15085,10976,15082,10705,15073,10495,13880,14564,13898,14542,13977,14430,14158,14124,14393,13732,14556,13410,14702,12996,14814,12596,14891,12291,14937,11834,14957,11489,14958,11194,14943,10803,14921,10506,14893,10278,14858,9960,14484,14039,14487,14025,14499,13941,14524,13740,14574,13468,14654,13106,14743,12678,14818,12344,14867,11893,14889,11509,14893,11180,14881,10751,14852,10428,14812,10128,14765,9754,14712,9466,14764,13480,14764,13475,14766,13440,14766,13347,14769,13070,14786,12713,14816,12387,14844,11957,14860,11549,14868,11215,14855,10751,14825,10403,14782,10044,14729,9651,14666,9352,14599,9029,14967,12835,14966,12831,14963,12804,14954,12723,14936,12564,14917,12347,14900,11958,14886,11569,14878,11247,14859,10765,14828,10401,14784,10011,14727,9600,14660,9289,14586,8893,14508,8533,15111,12234,15110,12234,15104,12216,15092,12156,15067,12010,15028,11776,14981,11500,14942,11205,14902,10752,14861,10393,14812,9991,14752,9570,14682,9252,14603,8808,14519,8445,14431,8145,15209,11449,15208,11451,15202,11451,15190,11438,15163,11384,15117,11274,15055,10979,14994,10648,14932,10343,14871,9936,14803,9532,14729,9218,14645,8742,14556,8381,14461,8020,14365,7603,15273,10603,15272,10607,15267,10619,15256,10631,15231,10614,15182,10535,15118,10389,15042,10167,14963,9787,14883,9447,14800,9115,14710,8665,14615,8318,14514,7911,14411,7507,14279,7198,15314,9675,15313,9683,15309,9712,15298,9759,15277,9797,15229,9773,15166,9668,15084,9487,14995,9274,14898,8910,14800,8539,14697,8234,14590,7790,14479,7409,14367,7067,14178,6621,15337,8619,15337,8631,15333,8677,15325,8769,15305,8871,15264,8940,15202,8909,15119,8775,15022,8565,14916,8328,14804,8009,14688,7614,14569,7287,14448,6888,14321,6483,14088,6171,15350,7402,15350,7419,15347,7480,15340,7613,15322,7804,15287,7973,15229,8057,15148,8012,15046,7846,14933,7611,14810,7357,14682,7069,14552,6656,14421,6316,14251,5948,14007,5528,15356,5942,15356,5977,15353,6119,15348,6294,15332,6551,15302,6824,15249,7044,15171,7122,15070,7050,14949,6861,14818,6611,14679,6349,14538,6067,14398,5651,14189,5311,13935,4958,15359,4123,15359,4153,15356,4296,15353,4646,15338,5160,15311,5508,15263,5829,15188,6042,15088,6094,14966,6001,14826,5796,14678,5543,14527,5287,14377,4985,14133,4586,13869,4257,15360,1563,15360,1642,15358,2076,15354,2636,15341,3350,15317,4019,15273,4429,15203,4732,15105,4911,14981,4932,14836,4818,14679,4621,14517,4386,14359,4156,14083,3795,13808,3437,15360,122,15360,137,15358,285,15355,636,15344,1274,15322,2177,15281,2765,15215,3223,15120,3451,14995,3569,14846,3567,14681,3466,14511,3305,14344,3121,14037,2800,13753,2467,15360,0,15360,1,15359,21,15355,89,15346,253,15325,479,15287,796,15225,1148,15133,1492,15008,1749,14856,1882,14685,1886,14506,1783,14324,1608,13996,1398,13702,1183]);let Fi=null;function MA(){return Fi===null&&(Fi=new oM(yA,16,16,hs,Wi),Fi.name="DFG_LUT",Fi.minFilter=Vn,Fi.magFilter=Vn,Fi.wrapS=ar,Fi.wrapT=ar,Fi.generateMipmaps=!1,Fi.needsUpdate=!0),Fi}class EA{constructor(e={}){const{canvas:t=Py(),context:s=null,depth:o=!0,stencil:l=!1,alpha:u=!1,antialias:f=!1,premultipliedAlpha:p=!0,preserveDrawingBuffer:m=!1,powerPreference:g="default",failIfMajorPerformanceCaveat:x=!1,reversedDepthBuffer:_=!1,outputBufferType:w=Qn}=e;this.isWebGLRenderer=!0;let E;if(s!==null){if(typeof WebGLRenderingContext<"u"&&s instanceof WebGLRenderingContext)throw new Error("THREE.WebGLRenderer: WebGL 1 is not supported since r163.");E=s.getContextAttributes().alpha}else E=u;const A=w,S=new Set([Kf,Yf,qf]),y=new Set([Qn,Vi,ho,oa,Xf,$f]),P=new Uint32Array(4),U=new Int32Array(4),I={textures:[],min:[],max:[],resolution:[],intensity:[]};let k=null,N=null;const M=[],C=[];let X=null;this.domElement=t,this.debug={checkShaderErrors:!0,diagnostics:{keywords:!1},onShaderError:null},this.autoClear=!0,this.autoClearColor=!0,this.autoClearDepth=!0,this.autoClearStencil=!0,this.sortObjects=!0,this.clippingPlanes=[],this.localClippingEnabled=!1,this.toneMapping=lr,this.toneMappingExposure=1,this.transmissionResolutionScale=1;const O=this;let L=!1,W=null,V=null,Z=null,re=null;this._outputColorSpace=Jn;let ue=0,ne=0,J=null,$=-1,B=null;const F=new Wt,ee=new Wt;let Ne=null;const oe=new wt(0);let xe=0,Te=t.width,De=t.height,Se=1,ze=null,vt=null;const et=new Wt(0,0,Te,De),Ve=new Wt(0,0,Te,De);let ft=!1;const ht=new mo,Bt=new eh;let Lt=!1,nn=!1;const Pt=new Zt,on=new he,zt=new Wt,qt={background:null,fog:null,environment:null,overrideMaterial:null,isScene:!0};let gn=!1;function Sn(){return J===null?Se:1}let Q=s;function yn(R,Y){return t.getContext(R,Y)}let Dt,Rt,Le,jt,tt,it,D,b,se,Me,ge,Ce,j,H,q,me,Ee,z,ae,ve,Re,Fe,Oe;try{const R={alpha:!0,depth:o,stencil:l,antialias:f,premultipliedAlpha:p,preserveDrawingBuffer:m,powerPreference:g,failIfMajorPerformanceCaveat:x};if("setAttribute"in t&&t.setAttribute("data-engine",`three.js r${Wf}`),t.addEventListener("webglcontextlost",ut,!1),t.addEventListener("webglcontextrestored",je,!1),t.addEventListener("webglcontextcreationerror",ke,!1),Q===null){const Y="webgl2";if(Q=yn(Y,R),Q===null)throw yn(Y)?new Error("THREE.WebGLRenderer: Error creating WebGL context with your selected attributes."):new Error("THREE.WebGLRenderer: Error creating WebGL context.")}rt()}catch(R){throw t.removeEventListener("webglcontextlost",ut,!1),t.removeEventListener("webglcontextrestored",je,!1),t.removeEventListener("webglcontextcreationerror",ke,!1),Nt("WebGLRenderer: "+R.message),R}function rt(){Dt=new bT(Q),Dt.init(),Re=new hA(Q,Dt),Rt=new mT(Q,Dt,e,Re),Le=new dA(Q,Dt),Rt.reversedDepthBuffer&&_&&Le.buffers.depth.setReversed(!0),V=Q.createFramebuffer(),Z=Q.createFramebuffer(),re=Q.createFramebuffer(),jt=new CT(Q),tt=new Zb,it=new fA(Q,Dt,Le,tt,Rt,Re,jt),D=new TT(O),b=new AM(Q),Fe=new hT(Q,b),se=new AT(Q,b,jt,Fe),Me=new PT(Q,se,b,Fe,jt),z=new NT(Q,Rt,it),q=new gT(tt),ge=new Kb(O,D,Dt,Rt,Fe,q),Ce=new xA(O,tt),j=new Qb,H=new sA(Dt),Ee=new fT(O,D,Le,Me,E,p),me=new uA(O,Me,Rt),Oe=new SA(Q,jt,Rt,Le),ae=new pT(Q,Dt,jt),ve=new RT(Q,Dt,jt),jt.programs=ge.programs,O.capabilities=Rt,O.extensions=Dt,O.properties=tt,O.renderLists=j,O.shadowMap=me,O.state=Le,O.info=jt}A!==Qn&&(X=new DT(A,t.width,t.height,f,o,l));const ye=new vA(O,Q);this.xr=ye,this.getContext=function(){return Q},this.getContextAttributes=function(){return Q.getContextAttributes()},this.forceContextLoss=function(){const R=Dt.get("WEBGL_lose_context");R&&R.loseContext()},this.forceContextRestore=function(){const R=Dt.get("WEBGL_lose_context");R&&R.restoreContext()},this.getPixelRatio=function(){return Se},this.setPixelRatio=function(R){R===void 0||R===Se||(Se=R,this.setSize(Te,De,!1))},this.getSize=function(R){return R.set(Te,De)},this.setSize=function(R,Y,de=!0){if(ye.isPresenting){ct("WebGLRenderer: Can't change size while VR device is presenting.");return}Te=R,De=Y,t.width=Math.floor(R*Se),t.height=Math.floor(Y*Se),de===!0&&(t.style.width=R+"px",t.style.height=Y+"px"),X!==null&&X.setSize(t.width,t.height),this.setViewport(0,0,R,Y)},this.getDrawingBufferSize=function(R){return R.set(Te*Se,De*Se).floor()},this.setDrawingBufferSize=function(R,Y,de){Te=R,De=Y,Se=de,t.width=Math.floor(R*de),t.height=Math.floor(Y*de),X!==null&&X.setSize(t.width,t.height),this.setViewport(0,0,R,Y)},this.setEffects=function(R){if(A===Qn){Nt("WebGLRenderer: setEffects() requires outputBufferType set to HalfFloatType or FloatType.");return}if(R){for(let Y=0;Y<R.length;Y++)if(R[Y].isOutputPass===!0){ct("WebGLRenderer: OutputPass is not needed in setEffects(). Tone mapping and color space conversion are applied automatically.");break}}X.setEffects(R||[])},this.getCurrentViewport=function(R){return R.copy(F)},this.getViewport=function(R){return R.copy(et)},this.setViewport=function(R,Y,de,le){R.isVector4?et.set(R.x,R.y,R.z,R.w):et.set(R,Y,de,le),Le.viewport(F.copy(et).multiplyScalar(Sn()).round())},this.getScissor=function(R){return R.copy(Ve)},this.setScissor=function(R,Y,de,le){R.isVector4?Ve.set(R.x,R.y,R.z,R.w):Ve.set(R,Y,de,le),Le.scissor(ee.copy(Ve).multiplyScalar(Sn()).round())},this.getScissorTest=function(){return ft},this.setScissorTest=function(R){Le.setScissorTest(ft=R)},this.setOpaqueSort=function(R){ze=R},this.setTransparentSort=function(R){vt=R},this.getClearColor=function(R){return R.copy(Ee.getClearColor())},this.setClearColor=function(){Ee.setClearColor(...arguments)},this.getClearAlpha=function(){return Ee.getClearAlpha()},this.setClearAlpha=function(){Ee.setClearAlpha(...arguments)},this.clear=function(R=!0,Y=!0,de=!0){let le=0;if(R){let ie=!1;if(J!==null){const Ie=J.texture.format;ie=S.has(Ie)}if(ie){const Ie=J.texture.type,Xe=y.has(Ie),Ue=Ee.getClearColor(),Be=Ee.getClearAlpha(),Qe=Ue.r,nt=Ue.g,pt=Ue.b;Xe?(P[0]=Qe,P[1]=nt,P[2]=pt,P[3]=Be,Q.clearBufferuiv(Q.COLOR,0,P)):(U[0]=Qe,U[1]=nt,U[2]=pt,U[3]=Be,Q.clearBufferiv(Q.COLOR,0,U))}else le|=Q.COLOR_BUFFER_BIT}Y&&(le|=Q.DEPTH_BUFFER_BIT,this.state.buffers.depth.setMask(!0)),de&&(le|=Q.STENCIL_BUFFER_BIT,this.state.buffers.stencil.setMask(4294967295)),le!==0&&Q.clear(le)},this.clearColor=function(){this.clear(!0,!1,!1)},this.clearDepth=function(){this.clear(!1,!0,!1)},this.clearStencil=function(){this.clear(!1,!1,!0)},this.setNodesHandler=function(R){R.setRenderer(this),W=R},this.dispose=function(){t.removeEventListener("webglcontextlost",ut,!1),t.removeEventListener("webglcontextrestored",je,!1),t.removeEventListener("webglcontextcreationerror",ke,!1),X!==null&&X.dispose(),Ee.dispose(),j.dispose(),H.dispose(),it.dispose(),tt.dispose(),D.dispose(),Me.dispose(),se.dispose(),Fe.dispose(),Oe.dispose(),ge.dispose(),ye.dispose(),ye.removeEventListener("sessionstart",So),ye.removeEventListener("sessionend",bi),Ai.stop()};function ut(R){R.preventDefault(),fg("WebGLRenderer: Context Lost."),L=!0}function je(){fg("WebGLRenderer: Context Restored."),L=!1;const R=jt.autoReset,Y=me.enabled,de=me.autoUpdate,le=me.needsUpdate,ie=me.type;rt(),jt.autoReset=R,me.enabled=Y,me.autoUpdate=de,me.needsUpdate=le,me.type=ie}function ke(R){Nt("WebGLRenderer: A WebGL context could not be created. Reason: ",R.statusMessage)}function lt(R){const Y=R.target;Y.removeEventListener("dispose",lt),Ht(Y)}function Ht(R){wn(R),tt.remove(R)}function wn(R){const Y=tt.get(R).programs;Y!==void 0&&(Y.forEach(function(de){ge.releaseProgram(de)}),(R.isShaderMaterial||R.isNodeMaterial)&&ge.releaseShaderCache(R))}this.renderBufferDirect=function(R,Y,de,le,ie,Ie){Y===null&&(Y=qt);const Xe=ie.isMesh&&ie.matrixWorld.determinantAffine()<0,Ue=Sa(R,Y,de,le,ie);Le.setMaterial(le,Xe);let Be=de.index,Qe=1;if(le.wireframe===!0){if(Be=se.getWireframeAttribute(de),Be===void 0)return;Qe=2}const nt=de.drawRange,pt=de.attributes.position;let Ye=nt.start*Qe,mt=(nt.start+nt.count)*Qe;Ie!==null&&(Ye=Math.max(Ye,Ie.start*Qe),mt=Math.min(mt,(Ie.start+Ie.count)*Qe)),Be!==null?(Ye=Math.max(Ye,0),mt=Math.min(mt,Be.count)):pt!=null&&(Ye=Math.max(Ye,0),mt=Math.min(mt,pt.count));const Ot=mt-Ye;if(Ot<0||Ot===1/0)return;Fe.setup(ie,le,Ue,de,Be);let It,Ct=ae;if(Be!==null&&(It=b.get(Be),Ct=ve,Ct.setIndex(It)),ie.isMesh)le.wireframe===!0?(Le.setLineWidth(le.wireframeLinewidth*Sn()),Ct.setMode(Q.LINES)):Ct.setMode(Q.TRIANGLES);else if(ie.isLine){let Jt=le.linewidth;Jt===void 0&&(Jt=1),Le.setLineWidth(Jt*Sn()),ie.isLineSegments?Ct.setMode(Q.LINES):ie.isLineLoop?Ct.setMode(Q.LINE_LOOP):Ct.setMode(Q.LINE_STRIP)}else ie.isPoints?Ct.setMode(Q.POINTS):ie.isSprite&&Ct.setMode(Q.TRIANGLES);if(ie.isBatchedMesh)if(Dt.get("WEBGL_multi_draw"))Ct.renderMultiDraw(ie._multiDrawStarts,ie._multiDrawCounts,ie._multiDrawCount);else{const Jt=ie._multiDrawStarts,$e=ie._multiDrawCounts,ln=ie._multiDrawCount,Ze=Be?b.get(Be).bytesPerElement:1,Ri=tt.get(le).currentProgram.getUniforms();for(let cn=0;cn<ln;cn++)Ri.setValue(Q,"_gl_DrawID",cn),Ct.render(Jt[cn]/Ze,$e[cn])}else if(ie.isInstancedMesh)Ct.renderInstances(Ye,Ot,ie.count);else if(de.isInstancedBufferGeometry){const Jt=de._maxInstanceCount!==void 0?de._maxInstanceCount:1/0,$e=Math.min(de.instanceCount,Jt);Ct.renderInstances(Ye,Ot,$e)}else Ct.render(Ye,Ot)};function gs(R,Y,de,le){W!==null&&R.isNodeMaterial&&W.setObject(le,R),Lt===!0&&q.setState(R,de,!1),R.transparent===!0&&R.side===ki&&R.forceSinglePass===!1?(R.side=Wn,R.needsUpdate=!0,Vr(R,Y,le),R.side=ds,R.needsUpdate=!0,Vr(R,Y,le),R.side=ki):Vr(R,Y,le)}this.compile=function(R,Y,de=null){de===null&&(de=R),W!==null&&W.renderStart(R,Y,de),N=H.get(de),N.init(Y),C.push(N),de.traverseVisible(function(ie){ie.isLight&&ie.layers.test(Y.layers)&&(N.pushLight(ie),ie.castShadow&&N.pushShadow(ie))}),R!==de&&R.traverseVisible(function(ie){ie.isLight&&ie.layers.test(Y.layers)&&(N.pushLight(ie),ie.castShadow&&N.pushShadow(ie))}),N.setupLights(),W!==null&&W.updateLights(N.state.lightsArray),nn=this.localClippingEnabled,Lt=q.init(this.clippingPlanes,nn),Lt===!0&&q.setGlobalState(this.clippingPlanes,Y),W!==null&&me.render(N.state.shadowsArray,de,Y);const le=new Set;return R.traverse(function(ie){if(!(ie.isMesh||ie.isPoints||ie.isLine||ie.isSprite))return;const Ie=ie.material;if(Ie)if(Array.isArray(Ie))for(let Xe=0;Xe<Ie.length;Xe++){const Ue=Ie[Xe];gs(Ue,de,Y,ie),le.add(Ue)}else gs(Ie,de,Y,ie),le.add(Ie)}),N=C.pop(),W!==null&&W.renderEnd(),le},this.compileAsync=function(R,Y,de=null){const le=this.compile(R,Y,de);return new Promise(ie=>{function Ie(){if(le.forEach(function(Xe){const Be=tt.get(Xe).currentProgram;(Be===void 0||Be.isReady())&&le.delete(Xe)}),le.size===0){ie(R);return}setTimeout(Ie,10)}Dt.get("KHR_parallel_shader_compile")!==null?Ie():setTimeout(Ie,10)})};let ga=null;function Tc(R){ga&&ga(R)}function So(){Ai.stop()}function bi(){Ai.start()}const Ai=new u_;Ai.setAnimationLoop(Tc),typeof self<"u"&&Ai.setContext(self),this.setAnimationLoop=function(R){ga=R,ye.setAnimationLoop(R),R===null?Ai.stop():Ai.start()},ye.addEventListener("sessionstart",So),ye.addEventListener("sessionend",bi),this.render=function(R,Y){if(Y!==void 0&&Y.isCamera!==!0){Nt("WebGLRenderer.render: camera is not an instance of THREE.Camera.");return}if(L===!0)return;W!==null&&W.renderStart(R,Y);const de=ye.enabled===!0&&ye.isPresenting===!0,le=X!==null&&(J===null||de)&&X.begin(O,J);if(R.matrixWorldAutoUpdate===!0&&R.updateMatrixWorld(),Y.parent===null&&Y.matrixWorldAutoUpdate===!0&&Y.updateMatrixWorld(),ye.enabled===!0&&ye.isPresenting===!0&&(X===null||X.isCompositing()===!1)&&(ye.cameraAutoUpdate===!0&&ye.updateCamera(Y),Y=ye.getCamera()),R.isScene===!0&&R.onBeforeRender(O,R,Y,J),N=H.get(R,C.length),N.init(Y),N.state.textureUnits=it.getTextureUnits(),C.push(N),Pt.multiplyMatrices(Y.projectionMatrix,Y.matrixWorldInverse),Y.isArrayCamera?Bt.setFromArrayCamera(Y):ht.setFromProjectionMatrix(Pt,Mi,Y.reversedDepth),nn=this.localClippingEnabled,Lt=q.init(this.clippingPlanes,nn),k=j.get(R,M.length),k.init(),M.push(k),this.info.render.frame++,ye.enabled===!0&&ye.isPresenting===!0){const Xe=O.xr.getDepthSensingMesh();Xe!==null&&vs(Xe,Y,-1/0,O.sortObjects)}vs(R,Y,0,O.sortObjects),k.finish(),W!==null&&W.updateLights(N.state.lightsArray),O.sortObjects===!0&&k.sort(ze,vt),gn=ye.enabled===!1||ye.isPresenting===!1||ye.hasDepthSensing()===!1,gn&&Ee.addToRenderList(k,R),this.info.autoReset===!0&&this.info.reset(),Lt===!0&&q.beginShadows();const ie=N.state.shadowsArray;if(me.render(ie,R,Y),Lt===!0&&q.endShadows(),(le&&X.hasRenderPass())===!1){const Xe=k.opaque,Ue=k.transmissive;if(N.setupLights(),Y.isArrayCamera){const Be=Y.cameras;if(Ue.length>0)for(let Qe=0,nt=Be.length;Qe<nt;Qe++){const pt=Be[Qe];va(Xe,Ue,R,pt)}gn&&Ee.render(R);for(let Qe=0,nt=Be.length;Qe<nt;Qe++){const pt=Be[Qe];yo(k,R,pt,pt.viewport)}}else Ue.length>0&&va(Xe,Ue,R,Y),gn&&Ee.render(R),yo(k,R,Y)}J!==null&&ne===0&&(it.updateMultisampleRenderTarget(J),it.updateRenderTargetMipmap(J)),le&&X.end(O),R.isScene===!0&&R.onAfterRender(O,R,Y),Fe.resetDefaultState(),$=-1,B=null,C.pop(),C.length>0?(N=C[C.length-1],it.setTextureUnits(N.state.textureUnits),Lt===!0&&q.setGlobalState(O.clippingPlanes,N.state.camera)):N=null,M.pop(),M.length>0?k=M[M.length-1]:k=null,W!==null&&W.renderEnd()};function vs(R,Y,de,le){if(R.visible===!1)return;if(R.layers.test(Y.layers)){if(R.isGroup)de=R.renderOrder;else if(R.isLOD)R.autoUpdate===!0&&R.update(Y);else if(R.isLight)N.pushLight(R),R.castShadow&&N.pushShadow(R);else if(R.isSprite){const Xe=Y.isArrayCamera?Bt:ht;if(!R.frustumCulled||R.intersectsFrustum(Xe)){le&&zt.setFromMatrixPosition(R.matrixWorld).applyMatrix4(Pt);const Ue=Me.update(R),Be=R.material;Be.visible&&k.push(R,Ue,Be,de,zt.z,null,Y)}}else if(R.isMesh||R.isLine||R.isPoints){const Xe=Y.isArrayCamera?Bt:ht;if(!R.frustumCulled||R.intersectsFrustum(Xe)){const Ue=Me.update(R),Be=R.material;if(le&&(R.boundingSphere!==void 0?(R.boundingSphere===null&&R.computeBoundingSphere(),zt.copy(R.boundingSphere.center)):(Ue.boundingSphere===null&&Ue.computeBoundingSphere(),zt.copy(Ue.boundingSphere.center)),zt.applyMatrix4(R.matrixWorld).applyMatrix4(Pt)),Array.isArray(Be)){const Qe=Ue.groups;for(let nt=0,pt=Qe.length;nt<pt;nt++){const Ye=Qe[nt],mt=Be[Ye.materialIndex];mt&&mt.visible&&k.push(R,Ue,mt,de,zt.z,Ye,Y)}}else Be.visible&&k.push(R,Ue,Be,de,zt.z,null,Y)}}}const Ie=R.children;for(let Xe=0,Ue=Ie.length;Xe<Ue;Xe++)vs(Ie[Xe],Y,de,le)}function yo(R,Y,de,le){const{opaque:ie,transmissive:Ie,transparent:Xe}=R;N.setupLightsView(de),Lt===!0&&q.setGlobalState(O.clippingPlanes,de),le&&Le.viewport(F.copy(le)),ie.length>0&&Gr(ie,Y,de),Ie.length>0&&Gr(Ie,Y,de),Xe.length>0&&Gr(Xe,Y,de),Le.buffers.depth.setTest(!0),Le.buffers.depth.setMask(!0),Le.buffers.color.setMask(!0),Le.setPolygonOffset(!1)}function va(R,Y,de,le){if((de.isScene===!0?de.overrideMaterial:null)!==null)return;if(N.state.transmissionRenderTarget[le.id]===void 0){const Ye=Dt.has("EXT_color_buffer_half_float")||Dt.has("EXT_color_buffer_float");N.state.transmissionRenderTarget[le.id]=new Hi(1,1,{generateMipmaps:!0,type:Ye?Wi:Qn,minFilter:aa,samples:Math.max(4,Rt.samples),stencilBuffer:l,resolveDepthBuffer:!1,resolveStencilBuffer:!1,storeMultisampledDepthBuffer:!1,storeMultisampledStencilBuffer:!1,colorSpace:Mt.workingColorSpace})}const Ie=N.state.transmissionRenderTarget[le.id],Xe=le.viewport||F;Ie.setSize(Xe.z*O.transmissionResolutionScale,Xe.w*O.transmissionResolutionScale);const Ue=O.getRenderTarget(),Be=O.getActiveCubeFace(),Qe=O.getActiveMipmapLevel();O.setRenderTarget(Ie),O.getClearColor(oe),xe=O.getClearAlpha(),xe<1&&O.setClearColor(16777215,.5),O.clear(),gn&&Ee.render(de);const nt=O.toneMapping;O.toneMapping=lr;const pt=le.viewport;if(le.viewport!==void 0&&(le.viewport=void 0),N.setupLightsView(le),Lt===!0&&q.setGlobalState(O.clippingPlanes,le),Gr(R,de,le),it.updateMultisampleRenderTarget(Ie),it.updateRenderTargetMipmap(Ie),Dt.has("WEBGL_multisampled_render_to_texture")===!1){let Ye=!1;for(let mt=0,Ot=Y.length;mt<Ot;mt++){const It=Y[mt],{object:Ct,geometry:Jt,material:$e,group:ln}=It;if($e.side===ki&&Ct.layers.test(le.layers)){const Ze=$e.side;$e.side=Wn,$e.needsUpdate=!0,_a(Ct,de,le,Jt,$e,ln),$e.side=Ze,$e.needsUpdate=!0,Ye=!0}}Ye===!0&&(it.updateMultisampleRenderTarget(Ie),it.updateRenderTargetMipmap(Ie))}O.setRenderTarget(Ue,Be,Qe),O.setClearColor(oe,xe),pt!==void 0&&(le.viewport=pt),O.toneMapping=nt}function Gr(R,Y,de){const le=Y.isScene===!0?Y.overrideMaterial:null;for(let ie=0,Ie=R.length;ie<Ie;ie++){const Xe=R[ie],{object:Ue,geometry:Be,group:Qe}=Xe;let nt=Xe.material;nt.allowOverride===!0&&le!==null&&(nt=le),Ue.layers.test(de.layers)&&_a(Ue,Y,de,Be,nt,Qe)}}function _a(R,Y,de,le,ie,Ie){W!==null&&ie.isNodeMaterial&&W.setObject(R,ie),R.onBeforeRender(O,Y,de,le,ie,Ie),R.modelViewMatrix.multiplyMatrices(de.matrixWorldInverse,R.matrixWorld),R.normalMatrix.getNormalMatrix(R.modelViewMatrix),ie.onBeforeRender(O,Y,de,le,R,Ie),ie.transparent===!0&&ie.side===ki&&ie.forceSinglePass===!1?(ie.side=Wn,ie.needsUpdate=!0,O.renderBufferDirect(de,Y,le,ie,R,Ie),ie.side=ds,ie.needsUpdate=!0,O.renderBufferDirect(de,Y,le,ie,R,Ie),ie.side=ki):O.renderBufferDirect(de,Y,le,ie,R,Ie),R.onAfterRender(O,Y,de,le,ie,Ie)}function xa(R){let Y=0;for(const de of R)de.texture!==null&&Y++;return Y}function Vr(R,Y,de){Y.isScene!==!0&&(Y=qt);const le=tt.get(R),ie=N.state.lights,Ie=N.state.shadowsArray,Xe=ie.state.version,Ue=ge.getParameters(R,ie.state,Ie,Y,de,N.state.lightProbeGridArray),Be=ge.getProgramCacheKey(Ue);let Qe=le.programs;le.environment=R.isMeshStandardMaterial||R.isMeshLambertMaterial||R.isMeshPhongMaterial?Y.environment:null,le.fog=Y.fog;const nt=R.isMeshStandardMaterial||R.isMeshLambertMaterial&&!R.envMap||R.isMeshPhongMaterial&&!R.envMap;le.envMap=D.get(R.envMap||le.environment,nt),le.envMapRotation=le.environment!==null&&R.envMap===null?Y.environmentRotation:R.envMapRotation,Qe===void 0&&(R.addEventListener("dispose",lt),Qe=new Map,le.programs=Qe,le.programVariants=new Map);let pt=Qe.get(Be);if(pt!==void 0){if(le.currentProgram===pt&&le.lightsStateVersion===Xe)return Mo(R,Ue),pt}else Ue.uniforms=ge.getUniforms(R),W!==null&&R.isNodeMaterial&&W.build(R,de,Ue),R.onBeforeCompile(Ue,O),pt=ge.acquireProgram(Ue,Be),Qe.set(Be,pt),le.uniforms=Ue.uniforms;const Ye=le.uniforms;return(!R.isShaderMaterial&&!R.isRawShaderMaterial||R.clipping===!0)&&(Ye.clippingPlanes=q.uniform),Mo(R,Ue),le.needsLights=_s(R),le.lightsStateVersion=Xe,le.needsLights&&(Ye.ambientLightColor.value=ie.state.ambient,Ye.sunLights.value=ie.state.sun,Ye.sunLightShadows.value=ie.state.sunShadow,Ye.directionalLights.value=ie.state.directional,Ye.directionalLightShadows.value=ie.state.directionalShadow,Ye.spotLights.value=ie.state.spot,Ye.spotLightShadows.value=ie.state.spotShadow,Ye.rectAreaLights.value=ie.state.rectArea,Ye.ltc_1.value=ie.state.rectAreaLTC1,Ye.ltc_2.value=ie.state.rectAreaLTC2,Ye.pointLights.value=ie.state.point,Ye.pointLightShadows.value=ie.state.pointShadow,Ye.hemisphereLights.value=ie.state.hemi,Ye.sunShadowMatrix.value=ie.state.sunShadowMatrix,Ye.sunShadowCascade.value=ie.state.sunShadowCascade,Ye.directionalShadowMatrix.value=ie.state.directionalShadowMatrix,Ye.spotLightMatrix.value=ie.state.spotLightMatrix,Ye.spotLightMap.value=ie.state.spotLightMap,Ye.pointShadowMatrix.value=ie.state.pointShadowMatrix),le.numLightProbeGrids=xa(N.state.lightProbeGridArray),le.currentProgram=pt,le.uniformsList=null,pt}function bc(R,Y,de,le,ie){const Ie=tt.get(R),Xe=Ie.currentProgram.id+","+le+","+ie;let Ue=Ie.programVariants.get(Xe);return Ue===void 0?(Ue=Vr(R,Y,de),Ie.programVariants.set(Xe,Ue)):(Ie.currentProgram=Ue,Ie.uniformsList=null,Ie.outputColorSpace=le,Ie.toneMapping=ie),Ue}function Xt(R){if(R.uniformsList===null){const Y=R.currentProgram.getUniforms();R.uniformsList=lc.seqWithValue(Y.seq,R.uniforms)}return R.uniformsList}function Mo(R,Y){const de=tt.get(R);de.outputColorSpace=Y.outputColorSpace,de.batching=Y.batching,de.batchingColor=Y.batchingColor,de.instancing=Y.instancing,de.instancingColor=Y.instancingColor,de.instancingMorph=Y.instancingMorph,de.skinning=Y.skinning,de.morphTargets=Y.morphTargets,de.morphNormals=Y.morphNormals,de.morphColors=Y.morphColors,de.morphTargetsCount=Y.morphTargetsCount,de.numClippingPlanes=Y.numClippingPlanes,de.numIntersection=Y.numClipIntersection,de.vertexAlphas=Y.vertexAlphas,de.vertexTangents=Y.vertexTangents,de.toneMapping=Y.toneMapping}function Sa(R,Y,de,le,ie){Y.isScene!==!0&&(Y=qt),it.resetTextureUnits();const Ie=Y.fog,Xe=le.isMeshStandardMaterial||le.isMeshLambertMaterial||le.isMeshPhongMaterial?Y.environment:null,Ue=J===null?O.outputColorSpace:J.isXRRenderTarget===!0?J.texture.colorSpace:Mt.workingColorSpace,Be=le.isMeshStandardMaterial||le.isMeshLambertMaterial&&!le.envMap||le.isMeshPhongMaterial&&!le.envMap,Qe=D.get(le.envMap||Xe,Be),nt=le.vertexColors===!0&&!!de.attributes.color&&de.attributes.color.itemSize===4,pt=!!de.attributes.tangent&&(!!le.normalMap||le.anisotropy>0),Ye=!!de.morphAttributes.position,mt=!!de.morphAttributes.normal,Ot=!!de.morphAttributes.color;let It=lr;le.toneMapped&&(J===null||J.isXRRenderTarget===!0)&&(It=O.toneMapping);const Ct=de.morphAttributes.position||de.morphAttributes.normal||de.morphAttributes.color,Jt=Ct!==void 0?Ct.length:0,$e=tt.get(le),ln=N.state.lights;if(Lt===!0&&(nn===!0||R!==B)){const Et=R===B&&le.id===$;q.setState(le,R,Et)}let Ze=!1,Ri=!1;le.version===$e.__version?$e.needsLights&&$e.lightsStateVersion!==ln.state.version||ie.isBatchedMesh&&$e.batching===!1||!ie.isBatchedMesh&&$e.batching===!0||ie.isBatchedMesh&&$e.batchingColor===!0&&ie._colorsTexture===null||ie.isBatchedMesh&&$e.batchingColor===!1&&ie._colorsTexture!==null||ie.isInstancedMesh&&$e.instancing===!1||!ie.isInstancedMesh&&$e.instancing===!0||ie.isSkinnedMesh&&$e.skinning===!1||!ie.isSkinnedMesh&&$e.skinning===!0||ie.isInstancedMesh&&$e.instancingColor===!0&&ie.instanceColor===null||ie.isInstancedMesh&&$e.instancingColor===!1&&ie.instanceColor!==null||ie.isInstancedMesh&&$e.instancingMorph===!0&&ie.morphTexture===null||ie.isInstancedMesh&&$e.instancingMorph===!1&&ie.morphTexture!==null||$e.envMap!==Qe||le.fog===!0&&$e.fog!==Ie||$e.numClippingPlanes!==void 0&&($e.numClippingPlanes!==q.numPlanes||$e.numIntersection!==q.numIntersection)||$e.vertexAlphas!==nt||$e.vertexTangents!==pt||$e.morphTargets!==Ye||$e.morphNormals!==mt||$e.morphColors!==Ot||$e.morphTargetsCount!==Jt||$e.numLightProbeGrids!==xa(N.state.lightProbeGridArray)?Ze=!0:($e.outputColorSpace!==Ue||$e.toneMapping!==It)&&(Ri=!0):(Ze=!0,$e.__version=le.version);let cn=$e.currentProgram;(Ze===!0||Ri===!0)&&(cn=Ri===!0?bc(le,Y,ie,Ue,It):Vr(le,Y,ie),W&&le.isNodeMaterial&&W.onUpdateProgram(le,cn,$e));let hr=!1,li=!1,Ci=!1;const St=cn.getUniforms(),Qt=$e.uniforms;if(Le.useProgram(cn.program)&&(hr=!0,li=!0,Ci=!0),le.id!==$&&($=le.id,li=!0),hr||B!==R){Le.buffers.depth.getReversed()&&R.reversedDepth!==!0&&(R._reversedDepth=!0,R.updateProjectionMatrix()),St.setValue(Q,"projectionMatrix",R.projectionMatrix),St.setValue(Q,"viewMatrix",R.matrixWorldInverse);const Ft=St.map.cameraPosition;Ft!==void 0&&Ft.setValue(Q,on.setFromMatrixPosition(R.matrixWorld)),Rt.logarithmicDepthBuffer&&St.setValue(Q,"logDepthBufFC",2/(Math.log(R.far+1)/Math.LN2)),(le.isMeshPhongMaterial||le.isMeshToonMaterial||le.isMeshLambertMaterial||le.isMeshBasicMaterial||le.isMeshStandardMaterial||le.isShaderMaterial)&&St.setValue(Q,"isOrthographic",R.isOrthographicCamera===!0),B!==R&&(B=R,li=!0,Ci=!0)}if($e.needsLights&&(ln.state.sunShadowMap.length>0&&St.setValue(Q,"sunShadowMap",ln.state.sunShadowMap,it),ln.state.directionalShadowMap.length>0&&St.setValue(Q,"directionalShadowMap",ln.state.directionalShadowMap,it),ln.state.spotShadowMap.length>0&&St.setValue(Q,"spotShadowMap",ln.state.spotShadowMap,it),ln.state.pointShadowMap.length>0&&St.setValue(Q,"pointShadowMap",ln.state.pointShadowMap,it)),ie.isSkinnedMesh){St.setOptional(Q,ie,"bindMatrix"),St.setOptional(Q,ie,"bindMatrixInverse");const Et=ie.skeleton;Et&&(Et.boneTexture===null&&Et.computeBoneTexture(),St.setValue(Q,"boneTexture",Et.boneTexture,it))}ie.isBatchedMesh&&(St.setOptional(Q,ie,"batchingTexture"),St.setValue(Q,"batchingTexture",ie._matricesTexture,it),St.setOptional(Q,ie,"batchingIdTexture"),St.setValue(Q,"batchingIdTexture",ie._indirectTexture,it),St.setOptional(Q,ie,"batchingColorTexture"),ie._colorsTexture!==null&&St.setValue(Q,"batchingColorTexture",ie._colorsTexture,it));const Tn=de.morphAttributes;if((Tn.position!==void 0||Tn.normal!==void 0||Tn.color!==void 0)&&z.update(ie,de,cn),(li||$e.receiveShadow!==ie.receiveShadow)&&($e.receiveShadow=ie.receiveShadow,St.setValue(Q,"receiveShadow",ie.receiveShadow)),(le.isMeshStandardMaterial||le.isMeshLambertMaterial||le.isMeshPhongMaterial)&&le.envMap===null&&Y.environment!==null&&(Qt.envMapIntensity.value=Y.environmentIntensity),Qt.dfgLUT!==void 0&&(Qt.dfgLUT.value=MA()),li){if(St.setValue(Q,"toneMappingExposure",O.toneMappingExposure),$e.needsLights&&Eo(Qt,Ci),Ie&&le.fog===!0&&Ce.refreshFogUniforms(Qt,Ie),Ce.refreshMaterialUniforms(Qt,le,Se,De,N.state.transmissionRenderTarget[R.id]),$e.needsLights&&$e.numLightProbeGrids>0){const Et=I;let Ft=0;for(const un of N.state.lightProbeGridArray)un.texture!==null&&(Et.textures[Ft]=un.texture,Et.min[Ft]=un.boundingBox.min,Et.max[Ft]=un.boundingBox.max,Et.resolution[Ft]=un.resolution,Et.intensity[Ft]=un.intensity,Ft++);for(const un in Et)Et[un].length=Ft;Qt.probesSH.value=Et.textures,Qt.probesMin.value=Et.min,Qt.probesMax.value=Et.max,Qt.probesResolution.value=Et.resolution,Qt.probesIntensity.value=Et.intensity}lc.upload(Q,Xt($e),Qt,it)}if(le.isShaderMaterial&&le.uniformsNeedUpdate===!0&&(lc.upload(Q,Xt($e),Qt,it),le.uniformsNeedUpdate=!1),le.isSpriteMaterial&&St.setValue(Q,"center",ie.center),St.setValue(Q,"modelViewMatrix",ie.modelViewMatrix),St.setValue(Q,"normalMatrix",ie.normalMatrix),St.setValue(Q,"modelMatrix",ie.matrixWorld),le.uniformsGroups!==void 0){const Et=le.uniformsGroups;for(let Ft=0,un=Et.length;Ft<un;Ft++){const pr=Et[Ft];Oe.update(pr,cn),Oe.bind(pr,cn)}}return cn}function Eo(R,Y){R.ambientLightColor.needsUpdate=Y,R.sunLights.needsUpdate=Y,R.sunLightShadows.needsUpdate=Y,R.directionalLights.needsUpdate=Y,R.directionalLightShadows.needsUpdate=Y,R.pointLights.needsUpdate=Y,R.pointLightShadows.needsUpdate=Y,R.spotLights.needsUpdate=Y,R.spotLightShadows.needsUpdate=Y,R.rectAreaLights.needsUpdate=Y,R.hemisphereLights.needsUpdate=Y}function _s(R){return R.isMeshLambertMaterial||R.isMeshToonMaterial||R.isMeshPhongMaterial||R.isMeshStandardMaterial||R.isShadowMaterial||R.isShaderMaterial&&R.lights===!0}this.getActiveCubeFace=function(){return ue},this.getActiveMipmapLevel=function(){return ne},this.getRenderTarget=function(){return J},this.setRenderTargetTextures=function(R,Y,de){const le=tt.get(R);le.__autoAllocateDepthBuffer=R.resolveDepthBuffer===!1,le.__autoAllocateDepthBuffer===!1&&(le.__useRenderToTexture=!1),tt.get(R.texture).__webglTexture=Y,tt.get(R.depthTexture).__webglTexture=le.__autoAllocateDepthBuffer?void 0:de,le.__hasExternalTextures=!0},this.setRenderTargetFramebuffer=function(R,Y){const de=tt.get(R);de.__webglFramebuffer=Y,de.__useDefaultFramebuffer=Y===void 0},this.setRenderTarget=function(R,Y=0,de=0){J=R,ue=Y,ne=de;let le=null,ie=!1,Ie=!1;if(R){const Ue=tt.get(R);if(Ue.__useDefaultFramebuffer!==void 0){Le.bindFramebuffer(Q.FRAMEBUFFER,Ue.__webglFramebuffer),F.copy(R.viewport),ee.copy(R.scissor),Ne=R.scissorTest,Le.viewport(F),Le.scissor(ee),Le.setScissorTest(Ne),$=-1;return}else if(Ue.__webglFramebuffer===void 0)it.setupRenderTarget(R);else if(Ue.__hasExternalTextures)it.rebindTextures(R,tt.get(R.texture).__webglTexture,tt.get(R.depthTexture).__webglTexture);else if(R.depthBuffer){const nt=R.depthTexture;if(Ue.__boundDepthTexture!==nt){if(nt!==null&&tt.has(nt)&&(R.width!==nt.image.width||R.height!==nt.image.height))throw new Error("THREE.WebGLRenderer: Attached DepthTexture is initialized to the incorrect size.");it.setupDepthRenderbuffer(R)}}const Be=R.texture;(Be.isData3DTexture||Be.isDataArrayTexture||Be.isCompressedArrayTexture)&&(Ie=!0);const Qe=tt.get(R).__webglFramebuffer;R.isWebGLCubeRenderTarget?(Array.isArray(Qe[Y])?le=Qe[Y][de]:le=Qe[Y],ie=!0):R.samples>0&&it.useMultisampledRTT(R)===!1?le=tt.get(R).__webglMultisampledFramebuffer:Array.isArray(Qe)?le=Qe[de]:le=Qe,F.copy(R.viewport),ee.copy(R.scissor),Ne=R.scissorTest}else F.copy(et).multiplyScalar(Se).round(),ee.copy(Ve).multiplyScalar(Se).round(),Ne=ft;if(de!==0&&(le=V),Le.bindFramebuffer(Q.FRAMEBUFFER,le)&&Le.drawBuffers(R,le),Le.viewport(F),Le.scissor(ee),Le.setScissorTest(Ne),ie){const Ue=tt.get(R.texture);Q.framebufferTexture2D(Q.FRAMEBUFFER,Q.COLOR_ATTACHMENT0,Q.TEXTURE_CUBE_MAP_POSITIVE_X+Y,Ue.__webglTexture,de)}else if(Ie){const Ue=Y;for(let Be=0;Be<R.textures.length;Be++){const Qe=tt.get(R.textures[Be]);Q.framebufferTextureLayer(Q.FRAMEBUFFER,Q.COLOR_ATTACHMENT0+Be,Qe.__webglTexture,de,Ue)}}else if(R!==null&&de!==0){const Ue=tt.get(R.texture);Q.framebufferTexture2D(Q.FRAMEBUFFER,Q.COLOR_ATTACHMENT0,Q.TEXTURE_2D,Ue.__webglTexture,de)}$=-1};function wo(R){const Y=tt.get(R);return(Y.__readFormat!==R.format||Y.__readType!==R.type)&&(Y.__readFormat=R.format,Y.__readType=R.type,Y.__formatReadable=Rt.textureFormatReadable(R.format),Y.__typeReadable=Rt.textureTypeReadable(R.type)),Y}this.readRenderTargetPixels=function(R,Y,de,le,ie,Ie,Xe,Ue=0){if(!(R&&R.isWebGLRenderTarget)){Nt("WebGLRenderer.readRenderTargetPixels: renderTarget is not THREE.WebGLRenderTarget.");return}let Be=tt.get(R).__webglFramebuffer;if(R.isWebGLCubeRenderTarget&&Xe!==void 0&&(Be=Be[Xe]),Array.isArray(Be)&&(Be=Be[0]),Be){const Qe=Le.getBoundFramebuffer(Q.READ_FRAMEBUFFER);Le.bindFramebuffer(Q.READ_FRAMEBUFFER,Be);try{const nt=R.textures[Ue],pt=nt.format,Ye=nt.type;R.textures.length>1&&Q.readBuffer(Q.COLOR_ATTACHMENT0+Ue);const mt=wo(nt);if(mt.__formatReadable===!1){Nt("WebGLRenderer.readRenderTargetPixels: renderTarget is not in RGBA or implementation defined format.");return}if(mt.__typeReadable===!1){Nt("WebGLRenderer.readRenderTargetPixels: renderTarget is not in UnsignedByteType or implementation defined type.");return}Y>=0&&Y<=R.width-le&&de>=0&&de<=R.height-ie&&Q.readPixels(Y,de,le,ie,Re.convert(pt),Re.convert(Ye),Ie)}finally{Le.bindFramebuffer(Q.READ_FRAMEBUFFER,Qe)}}},this.readRenderTargetPixelsAsync=async function(R,Y,de,le,ie,Ie,Xe,Ue=0){if(!(R&&R.isWebGLRenderTarget))throw new Error("THREE.WebGLRenderer.readRenderTargetPixels: renderTarget is not THREE.WebGLRenderTarget.");let Be=tt.get(R).__webglFramebuffer;if(R.isWebGLCubeRenderTarget&&Xe!==void 0&&(Be=Be[Xe]),Array.isArray(Be)&&(Be=Be[0]),Be)if(Y>=0&&Y<=R.width-le&&de>=0&&de<=R.height-ie){const Qe=Le.getBoundFramebuffer(Q.READ_FRAMEBUFFER);Le.bindFramebuffer(Q.READ_FRAMEBUFFER,Be);const nt=R.textures[Ue],pt=nt.format,Ye=nt.type;R.textures.length>1&&Q.readBuffer(Q.COLOR_ATTACHMENT0+Ue);const mt=wo(nt);if(mt.__formatReadable===!1)throw new Error("THREE.WebGLRenderer.readRenderTargetPixelsAsync: renderTarget is not in RGBA or implementation defined format.");if(mt.__typeReadable===!1)throw new Error("THREE.WebGLRenderer.readRenderTargetPixelsAsync: renderTarget is not in UnsignedByteType or implementation defined type.");const Ot=Q.createBuffer();Q.bindBuffer(Q.PIXEL_PACK_BUFFER,Ot),Q.bufferData(Q.PIXEL_PACK_BUFFER,Ie.byteLength,Q.STREAM_READ),Q.readPixels(Y,de,le,ie,Re.convert(pt),Re.convert(Ye),0),Q.bindBuffer(Q.PIXEL_PACK_BUFFER,null),Le.bindFramebuffer(Q.READ_FRAMEBUFFER,Qe);const It=Q.fenceSync(Q.SYNC_GPU_COMMANDS_COMPLETE,0);return Q.flush(),await Ly(Q,It,4),Q.bindBuffer(Q.PIXEL_PACK_BUFFER,Ot),Q.getBufferSubData(Q.PIXEL_PACK_BUFFER,0,Ie),Q.bindBuffer(Q.PIXEL_PACK_BUFFER,null),Q.deleteBuffer(Ot),Q.deleteSync(It),Ie}else throw new Error("THREE.WebGLRenderer.readRenderTargetPixelsAsync: requested read bounds are out of range.")},this.copyFramebufferToTexture=function(R,Y=null,de=0){const le=Math.pow(2,-de),ie=Math.floor(R.image.width*le),Ie=Math.floor(R.image.height*le),Xe=Y!==null?Y.x:0,Ue=Y!==null?Y.y:0;it.setTexture2D(R,0),Le.activeTexture(Q.TEXTURE0),Q.copyTexSubImage2D(Q.TEXTURE_2D,de,0,0,Xe,Ue,ie,Ie),Le.unbindTexture()},this.copyTextureToTexture=function(R,Y,de=null,le=null,ie=0,Ie=0){let Xe,Ue,Be,Qe,nt,pt,Ye,mt,Ot;const It=R.isCompressedTexture?R.mipmaps[Ie]:R.image;if(de!==null)Xe=de.max.x-de.min.x,Ue=de.max.y-de.min.y,Be=de.isBox3?de.max.z-de.min.z:1,Qe=de.min.x,nt=de.min.y,pt=de.isBox3?de.min.z:0;else{const St=Math.pow(2,-ie);Xe=Math.floor(R.width*St),Ue=Math.floor(R.height*St),R.isDataArrayTexture?Be=It.depth:R.isData3DTexture?Be=Math.floor(It.depth*St):Be=1,Qe=0,nt=0,pt=0}le!==null?(Ye=le.x,mt=le.y,Ot=le.z):(Ye=0,mt=0,Ot=0);const Ct=Re.convert(Y.format),Jt=Re.convert(Y.type);let $e;Y.isData3DTexture?(it.setTexture3D(Y,0),$e=Q.TEXTURE_3D):Y.isDataArrayTexture||Y.isCompressedArrayTexture?(it.setTexture2DArray(Y,0),$e=Q.TEXTURE_2D_ARRAY):(it.setTexture2D(Y,0),$e=Q.TEXTURE_2D),Le.activeTexture(Q.TEXTURE0),Le.pixelStorei(Q.UNPACK_FLIP_Y_WEBGL,Y.flipY),Le.pixelStorei(Q.UNPACK_PREMULTIPLY_ALPHA_WEBGL,Y.premultiplyAlpha),Le.pixelStorei(Q.UNPACK_ALIGNMENT,Y.unpackAlignment);const ln=Le.getParameter(Q.UNPACK_ROW_LENGTH),Ze=Le.getParameter(Q.UNPACK_IMAGE_HEIGHT),Ri=Le.getParameter(Q.UNPACK_SKIP_PIXELS),cn=Le.getParameter(Q.UNPACK_SKIP_ROWS),hr=Le.getParameter(Q.UNPACK_SKIP_IMAGES);Le.pixelStorei(Q.UNPACK_ROW_LENGTH,It.width),Le.pixelStorei(Q.UNPACK_IMAGE_HEIGHT,It.height),Le.pixelStorei(Q.UNPACK_SKIP_PIXELS,Qe),Le.pixelStorei(Q.UNPACK_SKIP_ROWS,nt),Le.pixelStorei(Q.UNPACK_SKIP_IMAGES,pt);const li=R.isDataArrayTexture||R.isData3DTexture,Ci=Y.isDataArrayTexture||Y.isData3DTexture;if(R.isDepthTexture){const St=tt.get(R),Qt=tt.get(Y),Tn=tt.get(St.__renderTarget),Et=tt.get(Qt.__renderTarget);Le.bindFramebuffer(Q.READ_FRAMEBUFFER,Tn.__webglFramebuffer),Le.bindFramebuffer(Q.DRAW_FRAMEBUFFER,Et.__webglFramebuffer);for(let Ft=0;Ft<Be;Ft++)li&&(Q.framebufferTextureLayer(Q.READ_FRAMEBUFFER,Q.COLOR_ATTACHMENT0,tt.get(R).__webglTexture,ie,pt+Ft),Q.framebufferTextureLayer(Q.DRAW_FRAMEBUFFER,Q.COLOR_ATTACHMENT0,tt.get(Y).__webglTexture,Ie,Ot+Ft)),Q.blitFramebuffer(Qe,nt,Qe+Xe,nt+Ue,Ye,mt,Ye+Xe,mt+Ue,Q.DEPTH_BUFFER_BIT,Q.NEAREST);Le.bindFramebuffer(Q.READ_FRAMEBUFFER,null),Le.bindFramebuffer(Q.DRAW_FRAMEBUFFER,null)}else if(ie!==0||R.isRenderTargetTexture||tt.has(R)){const St=tt.get(R),Qt=tt.get(Y);Le.bindFramebuffer(Q.READ_FRAMEBUFFER,Z),Le.bindFramebuffer(Q.DRAW_FRAMEBUFFER,re);for(let Tn=0;Tn<Be;Tn++)li?Q.framebufferTextureLayer(Q.READ_FRAMEBUFFER,Q.COLOR_ATTACHMENT0,St.__webglTexture,ie,pt+Tn):Q.framebufferTexture2D(Q.READ_FRAMEBUFFER,Q.COLOR_ATTACHMENT0,Q.TEXTURE_2D,St.__webglTexture,ie),Ci?Q.framebufferTextureLayer(Q.DRAW_FRAMEBUFFER,Q.COLOR_ATTACHMENT0,Qt.__webglTexture,Ie,Ot+Tn):Q.framebufferTexture2D(Q.DRAW_FRAMEBUFFER,Q.COLOR_ATTACHMENT0,Q.TEXTURE_2D,Qt.__webglTexture,Ie),ie!==0?Q.blitFramebuffer(Qe,nt,Qe+Xe,nt+Ue,Ye,mt,Ye+Xe,mt+Ue,Q.COLOR_BUFFER_BIT,Q.NEAREST):Ci?Q.copyTexSubImage3D($e,Ie,Ye,mt,Ot+Tn,Qe,nt,Xe,Ue):Q.copyTexSubImage2D($e,Ie,Ye,mt,Qe,nt,Xe,Ue);Le.bindFramebuffer(Q.READ_FRAMEBUFFER,null),Le.bindFramebuffer(Q.DRAW_FRAMEBUFFER,null)}else Ci?R.isDataTexture||R.isData3DTexture?Q.texSubImage3D($e,Ie,Ye,mt,Ot,Xe,Ue,Be,Ct,Jt,It.data):Y.isCompressedArrayTexture?Q.compressedTexSubImage3D($e,Ie,Ye,mt,Ot,It.width,It.height,Be,Ct,It.data):Q.texSubImage3D($e,Ie,Ye,mt,Ot,Xe,Ue,Be,Ct,Jt,It):R.isDataTexture?Q.texSubImage2D(Q.TEXTURE_2D,Ie,Ye,mt,Xe,Ue,Ct,Jt,It.data):R.isCompressedTexture?Q.compressedTexSubImage2D(Q.TEXTURE_2D,Ie,Ye,mt,It.width,It.height,Ct,It.data):Q.texSubImage2D(Q.TEXTURE_2D,Ie,Ye,mt,Xe,Ue,Ct,Jt,It);Le.pixelStorei(Q.UNPACK_ROW_LENGTH,ln),Le.pixelStorei(Q.UNPACK_IMAGE_HEIGHT,Ze),Le.pixelStorei(Q.UNPACK_SKIP_PIXELS,Ri),Le.pixelStorei(Q.UNPACK_SKIP_ROWS,cn),Le.pixelStorei(Q.UNPACK_SKIP_IMAGES,hr),Ie===0&&Y.generateMipmaps===!0&&Y.mipmapsAutoUpdate===!0&&Q.generateMipmap($e),Le.unbindTexture()},this.initRenderTarget=function(R){tt.get(R).__webglFramebuffer===void 0&&it.setupRenderTarget(R)},this.initTexture=function(R){R.isCubeTexture?it.setTextureCube(R,0):R.isData3DTexture?it.setTexture3D(R,0):R.isDataArrayTexture||R.isCompressedArrayTexture?it.setTexture2DArray(R,0):it.setTexture2D(R,0),Le.unbindTexture()},this.resetState=function(){ue=0,ne=0,J=null,Le.reset(),Fe.reset()},typeof __THREE_DEVTOOLS__<"u"&&__THREE_DEVTOOLS__.dispatchEvent(new CustomEvent("observe",{detail:this}))}get coordinateSystem(){return Mi}get outputColorSpace(){return this._outputColorSpace}set outputColorSpace(e){this._outputColorSpace=e;const t=this.getContext();t.drawingBufferColorSpace=Mt._getDrawingBufferColorSpace(e),t.unpackColorSpace=Mt._getUnpackColorSpace()}}class wA extends th{constructor(e){super(e)}load(e,t,s,o){const l=this,u=new SM(this.manager);u.setPriority(this.priority),u.setCache(this.cache),u.setPath(this.path),u.setResponseType("arraybuffer"),u.setRequestHeader(this.requestHeader),u.setWithCredentials(this.withCredentials),u.load(e,function(f){try{t(l.parse(f))}catch(p){o?o(p):console.error(p),l.manager.itemError(e)}},s,o)}parse(e){function t(m){const g=new DataView(m),x=32/8*3+32/8*3*3+16/8,_=g.getUint32(80,!0);if(80+32/8+_*x===g.byteLength)return!0;const E=[115,111,108,105,100];for(let A=0;A<5;A++)if(s(E,g,A))return!1;return!0}function s(m,g,x){for(let _=0,w=m.length;_<w;_++)if(m[_]!==g.getUint8(x+_))return!1;return!0}function o(m){const g=new DataView(m),x=g.getUint32(80,!0);let _,w,E,A=!1,S,y,P,U,I;for(let L=0;L<=70;L++)g.getUint32(L,!1)==1129270351&&g.getUint8(L+4)==82&&g.getUint8(L+5)==61&&(A=!0,S=new Float32Array(x*3*3),y=g.getUint8(L+6)/255,P=g.getUint8(L+7)/255,U=g.getUint8(L+8)/255,I=g.getUint8(L+9)/255);const k=84,N=50,M=new fr,C=new Float32Array(x*3*3),X=new Float32Array(x*3*3),O=new wt;for(let L=0;L<x;L++){const W=k+L*N,V=g.getFloat32(W,!0),Z=g.getFloat32(W+4,!0),re=g.getFloat32(W+8,!0);if(A){const ue=g.getUint16(W+48,!0);(ue&32768)===0?(_=(ue&31)/31,w=(ue>>5&31)/31,E=(ue>>10&31)/31):(_=y,w=P,E=U)}for(let ue=1;ue<=3;ue++){const ne=W+ue*12,J=L*3*3+(ue-1)*3;C[J]=g.getFloat32(ne,!0),C[J+1]=g.getFloat32(ne+4,!0),C[J+2]=g.getFloat32(ne+8,!0),X[J]=V,X[J+1]=Z,X[J+2]=re,A&&(O.setRGB(_,w,E,Jn),S[J]=O.r,S[J+1]=O.g,S[J+2]=O.b)}}return M.setAttribute("position",new Gi(C,3)),M.setAttribute("normal",new Gi(X,3)),A&&(M.setAttribute("color",new Gi(S,3)),M.hasColors=!0,M.alpha=I),M}function l(m){const g=new fr,x=/solid([\s\S]*?)endsolid/g,_=/facet([\s\S]*?)endfacet/g,w=/solid\s(.+)/;let E=0;const A=/[\s]+([+-]?(?:\d*)(?:\.\d*)?(?:[eE][+-]?\d+)?)/.source,S=new RegExp("vertex"+A+A+A,"g"),y=new RegExp("normal"+A+A+A,"g"),P=[],U=[],I=[],k=new he;let N,M=0,C=0,X=0;for(;(N=x.exec(m))!==null;){C=X;const O=N[0],L=(N=w.exec(O))!==null?N[1]:"";for(I.push(L);(N=_.exec(O))!==null;){let Z=0,re=0;const ue=N[0];for(;(N=y.exec(ue))!==null;)k.x=parseFloat(N[1]),k.y=parseFloat(N[2]),k.z=parseFloat(N[3]),re++;for(;(N=S.exec(ue))!==null;)P.push(parseFloat(N[1]),parseFloat(N[2]),parseFloat(N[3])),U.push(k.x,k.y,k.z),Z++,X++;re!==1&&console.error("THREE.STLLoader: Something isn't right with the normal of face number "+E),Z!==3&&console.error("THREE.STLLoader: Something isn't right with the vertices of face number "+E),E++}const W=C,V=X-C;g.userData.groupNames=I,g.addGroup(W,V,M),M++}return g.setAttribute("position",new wi(P,3)),g.setAttribute("normal",new wi(U,3)),g}function u(m){return typeof m!="string"?new TextDecoder().decode(m):m}function f(m){if(typeof m=="string"){const g=new Uint8Array(m.length);for(let x=0;x<m.length;x++)g[x]=m.charCodeAt(x)&255;return g.buffer||g}else return m}const p=f(e);return t(p)?o(p):l(u(e))}}function TA({src:r}){const e=_e.useRef(null);return _e.useEffect(()=>{const t=e.current;if(!t||!r)return;let s=!1;const o=document.createElement("canvas");o.style.display="block",o.style.width="100%",o.style.height="100%",t.replaceChildren(o);const l=new EA({canvas:o,antialias:!0,alpha:!0});l.setPixelRatio(Math.min(window.devicePixelRatio,2));const u=new Ky,f=new xi(45,1,.01,100);f.position.set(0,0,2.2),u.add(new wM(16777215,.85));const p=new EM(16777215,.65);p.position.set(2,3,4),u.add(p);const m=new ao;u.add(m);const g=new pM({color:10135740,metalness:.05,roughness:.72,side:ki}),x=new wA;let _=null,w=0,E=!1,A=0,S=0,y=0;const P=X=>{const O=new ha().setFromObject(X),L=O.getSize(new he),W=O.getCenter(new he),Z=1.5/Math.max(L.x,L.y,L.z,1e-6);X.scale.setScalar(Z),X.position.sub(W.multiplyScalar(Z))},U=()=>{const X=t.clientWidth||1,O=t.clientHeight||1;l.setSize(X,O,!1),f.aspect=X/O,f.updateProjectionMatrix()},I=()=>{s||(E||(S+=.004),m.rotation.y=S,m.rotation.x=y,l.render(u,f),w=requestAnimationFrame(I))},k=X=>{X.button===0&&(E=!0,A=X.clientX,o.setPointerCapture(X.pointerId))},N=X=>{if(!E)return;const O=X.clientX-A;A=X.clientX,S+=O*.012},M=()=>{E=!1};o.addEventListener("pointerdown",k),o.addEventListener("pointermove",N),o.addEventListener("pointerup",M),o.addEventListener("pointercancel",M);const C=new ResizeObserver(()=>U());return C.observe(t),U(),x.loadAsync(r).then(X=>{if(s){X.dispose();return}X.computeVertexNormals(),_=new zr(X,g),m.add(_),P(_),I()}).catch(()=>{s||(t.dataset.error="1")}),()=>{s=!0,cancelAnimationFrame(w),C.disconnect(),o.removeEventListener("pointerdown",k),o.removeEventListener("pointermove",N),o.removeEventListener("pointerup",M),o.removeEventListener("pointercancel",M),_&&(_.geometry.dispose(),g.dispose()),l.dispose(),t.replaceChildren()}},[r]),r?d.jsx("div",{ref:e,className:"stl-preview-host","aria-hidden":!0}):null}function bA({app:r}){const e=r.file||"データなし（予約のみ）",t=r.fileSize?(r.fileSize/1048576).toFixed(2)+" MB":null,s=r.file?Ax(r.id):null;return d.jsxs("div",{className:"stl",children:[d.jsx("div",{className:"stl-canvas",children:s?d.jsx(TA,{src:s}):d.jsxs(d.Fragment,{children:[d.jsx("span",{className:"stl-tag",children:r.kind==="request"?"STL":"RESERVE"}),d.jsx("span",{className:"stl-note",children:r.kind==="request"?"サムネイル未生成":"データ提出なし"})]})}),d.jsxs("div",{className:"stl-meta",children:[d.jsx("span",{className:"stl-ext",children:r.file?r.file.split(".").pop().toUpperCase():"—"}),d.jsxs("span",{className:"stl-name",children:[d.jsx("b",{className:"num",children:e}),d.jsx("span",{children:t?`${t} ・ 更新 ${YS(r.createdAt??"")}`:"予約枠のみの申請"})]}),d.jsxs("span",{className:"stl-actions",children:[d.jsx("a",{className:"mini",href:s??void 0,download:r.file||void 0,style:{textDecoration:"none",pointerEvents:s?"auto":"none",opacity:s?1:.45},children:"DL"}),d.jsx("a",{className:"mini",href:s??void 0,target:"_blank",rel:"noreferrer",style:{textDecoration:"none",pointerEvents:s?"auto":"none",opacity:s?1:.45},children:"開く"})]})]})]})}function AA({app:r,selected:e,onToggle:t,disabled:s}){Ln(r);const o=kf(r);return d.jsx("div",{className:"slotgrid",role:"group","aria-label":"時間帯（30分単位）",children:o.map(l=>{const u=e.indexOf(l)>=0;return d.jsxs("button",{type:"button",disabled:s,className:"slot-chip"+(u?" on":""),onClick:()=>t(l),"aria-pressed":u,children:[d.jsx("span",{className:"num",children:hn(uo(l))}),d.jsx("span",{className:"slot-dur num",children:"30分"})]},l)})})}function RA({app:r,onPartial:e,onCancelAll:t,onApproveRequest:s,onMove:o}){const[l,u]=_e.useState([]),[f,p]=_e.useState(null),[m,g]=_e.useState(null),[x,_]=_e.useState(""),[w,E]=_e.useState("");_e.useEffect(()=>{u([]),p(null),g(null),E(""),_(r.adminNote||"")},[r.id]);const A=kf(r),S=C=>u(X=>X.indexOf(C)>=0?X.filter(O=>O!==C):X.concat(C).sort((O,L)=>O-L)),y=l.length===A.length,P=()=>u(y?[]:A.slice()),U=r.status==="pending"||r.status==="approved",I=l.length>0&&!y,k=l.length?`${hn(uo(l[0]))}〜${hn(uo(l[l.length-1])+ia)}（${l.length}枠・${Sc(l.length*ia)}）`:"",N=()=>{if(!m){E("理由を1つ選んでください");return}const C=jm.find(X=>X.id===m);l.length?e(r,l,"cancelled",{cancelReason:C.id,adminNote:x||C.body,reason:C}):t(r,C,x)},M=()=>{if(!m){E("理由を1つ選んでください");return}const C=Xm.find(X=>X.id===m);l.length?e(r,l,"rejected",{rejectReason:C.id,adminNote:x||C.body,reason:C}):t(r,C,x,"rejected")};return d.jsxs("div",{className:"slotacts",children:[d.jsxs("div",{className:"ftitle",style:{marginBottom:6},children:[d.jsx("span",{children:"時間単位で操作"}),d.jsx("button",{type:"button",className:"linkbtn",onClick:P,children:y?"選択を解除":"すべて選択"})]}),d.jsx(AA,{app:r,selected:l,onToggle:S,disabled:!U}),d.jsx("div",{className:"selbar"+(l.length?" on":""),children:l.length?d.jsxs(d.Fragment,{children:[d.jsx("b",{className:"num",children:k}),d.jsx("span",{children:I?"この枠だけを操作します（残りはそのまま）":"申請全体を操作します"})]}):d.jsx("span",{children:"枠を選ぶと、その時間だけを取り消し・承認できます。未選択なら申請全体が対象です。"})}),U&&d.jsxs("div",{className:"actrow",children:[r.status==="pending"&&d.jsxs("button",{type:"button",className:"btn btn-primary",onClick:()=>l.length?e(r,l,"approved",{}):s(r),children:["承認",I?`（${l.length}枠）`:""]}),d.jsx("button",{type:"button",className:"btn btn-secondary move",onClick:()=>o&&o(r),children:"別の日へ変更"}),d.jsx("button",{type:"button",className:"btn btn-danger",onClick:()=>{p(f==="cancel"?null:"cancel"),g(null),E("")},children:"取り消し…"}),r.status==="pending"&&d.jsx("button",{type:"button",className:"btn btn-secondary",onClick:()=>{p(f==="reject"?null:"reject"),g(null),E("")},children:"却下…"})]}),!U&&d.jsx("div",{className:"note tip",children:d.jsxs("span",{children:["この申請は ",d.jsx("b",{children:ra[r.status]})," です。必要なら「申請中に戻す」で復帰できます。"]})}),U&&f==="cancel"&&d.jsxs("div",{className:"reasonblock",children:[d.jsxs("div",{className:"ftitle",children:["取り消しの理由",d.jsx("span",{className:"req",children:"必須"})]}),d.jsx("div",{className:"reasons",children:jm.map(C=>d.jsxs("button",{type:"button",className:"reason"+(m===C.id?" on":""),onClick:()=>{g(C.id),E("")},children:[d.jsx("i",{}),d.jsxs("span",{children:[d.jsx("b",{children:C.label}),d.jsx("span",{children:C.body})]})]},C.id))}),d.jsx("div",{className:"ftitle",style:{marginTop:8},children:"申請者への連絡（任意）"}),d.jsx("textarea",{className:"textarea",value:x,maxLength:200,onChange:C=>_(C.target.value),placeholder:"理由に補足があれば書きます"}),w&&d.jsx("div",{className:"note warn",style:{marginTop:6},children:d.jsx("span",{children:w})}),d.jsxs("div",{className:"actrow end",children:[d.jsx("button",{type:"button",className:"btn btn-secondary btn-sm",onClick:()=>{p(null),E("")},children:"やめる"}),d.jsx("button",{type:"button",className:"btn btn-primary btn-sm",onClick:N,children:I?`${l.length}枠を取り消す`:"この申請を取り消す"})]})]}),U&&f==="reject"&&d.jsxs("div",{className:"reasonblock",children:[d.jsxs("div",{className:"ftitle",children:["却下の理由",d.jsx("span",{className:"req",children:"必須"})]}),d.jsx("div",{className:"reasons",children:Xm.map(C=>d.jsxs("button",{type:"button",className:"reason"+(m===C.id?" on":""),onClick:()=>{g(C.id),E("")},children:[d.jsx("i",{}),d.jsxs("span",{children:[d.jsx("b",{children:C.label}),d.jsx("span",{children:C.body})]})]},C.id))}),d.jsx("div",{className:"ftitle",style:{marginTop:8},children:"申請者へのメッセージ（任意）"}),d.jsx("textarea",{className:"textarea",value:x,maxLength:200,onChange:C=>_(C.target.value),placeholder:"選んだ理由に補足があれば書きます"}),w&&d.jsx("div",{className:"note warn",style:{marginTop:6},children:d.jsx("span",{children:w})}),d.jsxs("div",{className:"actrow end",children:[d.jsx("button",{type:"button",className:"btn btn-secondary btn-sm",onClick:()=>{p(null),E("")},children:"やめる"}),d.jsx("button",{type:"button",className:"btn btn-primary btn-sm",onClick:M,children:I?`${l.length}枠を却下`:"この申請を却下"})]})]}),r.status!=="pending"&&d.jsxs("div",{className:"actrow",children:[d.jsx("button",{type:"button",className:"btn btn-secondary btn-sm",onClick:()=>t(r,null,"","pending"),children:"申請中に戻す"}),r.status==="approved"&&d.jsx("button",{type:"button",className:"btn btn-secondary btn-sm",onClick:()=>t(r,null,"","done"),children:"完了にする"})]}),d.jsxs("div",{className:"memo",children:[d.jsxs("div",{className:"ftitle",style:{justifyContent:"space-between"},children:[d.jsxs("span",{children:["担当者メモ",r.adminNote?"（保存済み）":""]}),d.jsx("button",{type:"button",className:"linkbtn",onClick:()=>p(f==="note"?null:"note"),children:f==="note"?"閉じる":"書く"})]}),r.adminNote&&f!=="note"&&d.jsx("div",{className:"note tip",children:d.jsx("span",{children:r.adminNote})}),f==="note"&&d.jsxs("div",{style:{display:"grid",gap:6},children:[d.jsx("textarea",{className:"textarea",value:x,maxLength:200,onChange:C=>_(C.target.value),placeholder:"印刷条件や受け取りの指示"}),d.jsx("div",{className:"presets",children:Kx.map(C=>d.jsxs("button",{type:"button",className:"preset",onClick:()=>_(C),children:[C.slice(0,12),"…"]},C))}),d.jsxs("div",{className:"actrow end",children:[d.jsx("button",{type:"button",className:"btn btn-secondary btn-sm",onClick:()=>p(null),children:"キャンセル"}),d.jsx("button",{type:"button",className:"btn btn-secondary btn-sm",onClick:()=>{t(r,null,x.trim(),null,"note"),p(null)},children:"メモを保存"})]})]})]})]})}function CA({app:r,onClose:e,onPartial:t,onCancelAll:s,onApproveRequest:o,onMove:l,log:u}){if(!r)return null;const f=Ln(r),p=go(r.date),m=u.filter(g=>g.appId===r.id).sort((g,x)=>x.at.localeCompare(g.at));return d.jsxs($S,{open:!!r,title:r.title,onClose:e,sub:d.jsxs(d.Fragment,{children:[d.jsx("span",{className:"num",style:{whiteSpace:"nowrap"},children:Ff(r.date)}),d.jsx("span",{children:"·"}),d.jsx("span",{style:{whiteSpace:"nowrap"},children:zi[r.machine].name})]}),footer:d.jsx("button",{type:"button",className:"btn btn-secondary",onClick:e,children:"閉じる"}),children:[d.jsxs("div",{className:"rv-flags",children:[d.jsx(ec,{kind:r.kind}),d.jsx(Hd,{status:r.status}),nS(r)&&d.jsx(uc,{tone:"warn",children:"当日・締切超過"}),d.jsxs(uc,{children:["申請 ",zS(r.createdAt)]})]}),d.jsxs("dl",{className:"kv",children:[d.jsxs("div",{children:[d.jsx("dt",{children:"時間"}),d.jsxs("dd",{className:"num",children:[r.kind==="request"?"16:30〜20:00":`${hn(f.start)}〜${hn(f.end)}`,d.jsx("small",{children:r.kind==="request"?"（依頼枠を丸ごと占有）":`（${Sc(f.end-f.start)}）`})]})]}),d.jsxs("div",{children:[d.jsx("dt",{children:"機種"}),d.jsxs("dd",{children:[zi[r.machine].name,d.jsxs("small",{children:["／ ",zi[r.machine].maker]})]})]}),d.jsxs("div",{children:[d.jsx("dt",{children:"担当"}),d.jsx("dd",{children:p.length?p.map(g=>pv(g)).join(" / "):"休み"})]}),d.jsxs("div",{children:[d.jsx("dt",{children:"申請者"}),d.jsxs("dd",{children:[r.who.name,d.jsxs("small",{children:["（",ur(r.who.hr),"・",r.who.num,"番）"]})]})]}),d.jsxs("div",{children:[d.jsx("dt",{children:"種別"}),d.jsxs("dd",{children:[yi[r.kind],d.jsx("small",{children:r.kind==="request"?"STL提出あり":"データ提出なし"})]})]})]}),d.jsxs("div",{children:[d.jsx("div",{className:"ftitle",children:"印刷データ"}),d.jsx(bA,{app:r})]}),r.note&&d.jsxs("div",{children:[d.jsx("div",{className:"ftitle",children:"申請者の備考"}),d.jsx("div",{className:"note tip",children:d.jsx("span",{children:r.note})})]}),d.jsx(RA,{app:r,onPartial:t,onCancelAll:s,onApproveRequest:o,onMove:l}),m.length>0&&d.jsxs("div",{children:[d.jsx("div",{className:"ftitle",children:"この申請の履歴"}),m.map(g=>d.jsxs("div",{className:"log-item "+g.type,children:[d.jsx("span",{className:"bd"}),d.jsxs("span",{className:"tx",children:[g.text,d.jsxs("span",{className:"at",children:[d.jsx("span",{className:"who",children:g.actor}),HS(g.at)]})]})]},g.id))]})]})}function NA({apps:r,selected:e,onPick:t,onOpen:s,onApprove:o,onCancel:l,onPartial:u,log:f,onDownload:p,onDownloadAll:m,onMove:g}){const x=vv(r,e),_=go(e),w=e<Ti,E=x.live.length;return d.jsxs("div",{className:"rs-grid",children:[d.jsx("div",{className:"rs-main",children:d.jsx(XS,{apps:r,avail:null,selected:e,onPick:t})}),d.jsx("div",{className:"rs-side",children:d.jsxs("div",{className:"card daycard",children:[d.jsxs("div",{className:"daycard-h",children:[d.jsx("span",{className:"dc-date num",children:Od(e)}),d.jsx("span",{className:"dc-wd",children:Hr[Ei(e).getDay()]}),e===Ti&&d.jsx(uc,{tone:"orange",children:"今日"}),w&&d.jsx(uc,{children:"過ぎた日"}),d.jsx("span",{className:"dc-staff",children:_.length?_.map(A=>d.jsx(Rv,{id:A,small:!0},A)):d.jsx("span",{className:"mtag none",children:"休み"})})]}),d.jsxs("div",{className:"daycard-counts",children:[d.jsxs("span",{className:"dc-c req",children:[d.jsx(ec,{kind:"request",size:"sm"}),d.jsx("b",{className:"num",children:x.requests.length})]}),d.jsxs("span",{className:"dc-c res",children:[d.jsx(ec,{kind:"reserve",size:"sm"}),d.jsx("b",{className:"num",children:x.reserves.length})]}),x.pending>0&&d.jsxs("span",{className:"dc-pend num",children:["申請中 ",x.pending]}),E>0&&d.jsxs("button",{type:"button",className:"btn btn-dl btn-sm dc-dl",onClick:()=>m(e),children:[d.jsx(rg,{}),"この日の申請を一括DL（",E,"件）"]})]}),d.jsxs("div",{className:"dgroups",children:[["request","reserve"].map(A=>{const S=(A==="request"?x.requests:x.reserves).sort((P,U)=>Ln(P).start-Ln(U).start||co.indexOf(P.machine)-co.indexOf(U.machine)),y=S.filter(P=>P.status==="pending").length;return d.jsxs("div",{className:"dgroup",children:[d.jsxs("div",{className:"dg-head "+A,children:[d.jsx(ec,{kind:A}),d.jsxs("span",{className:"num",children:[S.length,"件"]}),y>0&&d.jsxs("span",{className:"dg-pend num",children:["申請中 ",y]})]}),S.length===0?d.jsxs("div",{className:"dg-empty",children:["この日の",yi[A],"はありません。"]}):S.map(P=>{const U=Ln(P);return d.jsxs("div",{className:"drow "+P.status,children:[d.jsxs("span",{className:"dr-time num",children:[d.jsx("b",{children:hn(U.start)}),d.jsx("span",{children:hn(U.end)})]}),d.jsxs("span",{className:"dr-main",children:[d.jsx("span",{className:"dr-title",children:P.title}),d.jsxs("span",{className:"dr-sub",children:[d.jsx(Hd,{status:P.status}),d.jsx(OS,{id:P.machine}),zi[P.machine].short,d.jsx("span",{children:"·"}),P.who.name,P.file&&d.jsxs(d.Fragment,{children:[d.jsx("span",{children:"·"}),d.jsx("span",{className:"num",children:P.file})]})]})]}),d.jsxs("span",{className:"dr-acts",children:[P.status==="pending"&&d.jsx("button",{type:"button",className:"mini ok",onClick:()=>o(P),children:"承認"}),(P.status==="pending"||P.status==="approved"||P.status==="done")&&d.jsx("button",{type:"button",className:"mini move",onClick:()=>g(P),children:"変更"}),(P.status==="pending"||P.status==="approved")&&d.jsx("button",{type:"button",className:"mini no",onClick:()=>s(P,"cancel"),children:"取り消し"}),d.jsxs("details",{className:"dr-dl dr-dl-menu",children:[d.jsxs("summary",{className:"mini dl","aria-label":`${P.title} をダウンロード`,children:[d.jsx(rg,{}),"DL"]}),d.jsxs("div",{className:"dr-dl-opts",children:[d.jsx("button",{type:"button",className:"mini dl",onClick:()=>p(P,"form"),children:"申請書ダウンロード"}),P.file&&d.jsx("button",{type:"button",className:"mini dl",onClick:()=>p(P,"file"),children:"3Dモデルダウンロード"})]})]}),d.jsx("button",{type:"button",className:"mini arrow",onClick:()=>s(P),"aria-label":"詳細",children:"›"})]})]},P.id)})]},A)}),x.cancelled.length>0&&d.jsxs("details",{className:"dcan",children:[d.jsxs("summary",{className:"num",children:["取り消し・却下 ",x.cancelled.length,"件"]}),x.cancelled.map(A=>{const S=Ln(A);return d.jsxs("div",{className:"drow cancelled",children:[d.jsxs("span",{className:"dr-time num",children:[d.jsx("b",{children:hn(S.start)}),d.jsx("span",{children:hn(S.end)})]}),d.jsxs("span",{className:"dr-main",children:[d.jsx("span",{className:"dr-title",children:A.title}),d.jsxs("span",{className:"dr-sub",children:[d.jsx(Hd,{status:A.status}),d.jsx("span",{children:A.who.name}),d.jsx("span",{children:"·"}),d.jsx("span",{children:A.adminNote||"理由なし"})]})]}),d.jsxs("span",{className:"dr-acts",children:[d.jsx("button",{type:"button",className:"mini",onClick:()=>l(A,null,"","pending"),children:"戻す"}),d.jsx("button",{type:"button",className:"mini arrow",onClick:()=>s(A),children:"›"})]})]},A.id)})]})]})]})})]})}function PA(r,e){return r.filter(t=>ea(t.id,e))}function LA({open:r,app:e,members:t,busy:s,onClose:o,onConfirm:l}){const[u,f]=_e.useState(null);_e.useEffect(()=>{r||f(null)},[r,e==null?void 0:e.id]);const p=_e.useMemo(()=>e?PA(t,e.date):[],[e,t]);return _e.useEffect(()=>{!r||!p.length||u&&p.some(m=>m.id===u)||f(p[0].id)},[r,p,u]),e?d.jsxs(Cv,{open:r,title:"印刷担当者を選んで承認",sub:`${Ff(e.date)} · ${e.title}`,onClose:s?()=>{}:o,footer:d.jsxs(d.Fragment,{children:[d.jsx("button",{type:"button",className:"btn btn-secondary",disabled:s,onClick:o,children:"キャンセル"}),d.jsx("button",{type:"button",className:"btn btn-primary",disabled:s||!u||!p.length,"data-testid":"approve-staff-confirm",onClick:()=>u&&l(u),children:s?"承認中…":"承認する"})]}),children:[d.jsx("p",{className:"hint",style:{margin:"0 0 12px"},children:"この日のシフトに入っている担当者のうち、承認後の印刷担当を選びます。"}),p.length===0?d.jsx("div",{className:"note warn",children:d.jsx("span",{children:"この日にシフトが入っている担当者がいません。シフト表で担当を追加してから承認してください。"})}):d.jsx("div",{className:"approve-staff-list",role:"listbox","aria-label":"当日の担当者",children:p.map(m=>d.jsxs("button",{type:"button",role:"option","aria-selected":u===m.id,className:"approve-staff-opt"+(u===m.id?" on":""),onClick:()=>f(m.id),children:[d.jsx(Rv,{id:m.id}),d.jsx("span",{children:pv(m.id)})]},m.id))})]}):null}function DA({year:r,month:e,app:t,apps:s,onChangeMonth:o,onJumpToday:l}){const{run:u,enterClass:f}=Vf(),p=`${r}-${jn(e)}`,m=xv(r,e);return d.jsxs("div",{className:"mm",children:[d.jsxs("div",{className:"mm-h",children:[d.jsx("button",{type:"button",onClick:()=>u(-1,()=>o(-1)),"aria-label":"前の月",children:"‹"}),d.jsx("div",{className:f,children:d.jsxs("b",{className:"num",children:[r,"年 ",e,"月"]})},`label-${p}`),d.jsx("button",{type:"button",onClick:()=>u(1,()=>o(1)),"aria-label":"次の月",children:"›"}),d.jsx("button",{type:"button",className:"mini",onClick:l,children:"今月"})]}),d.jsx("div",{className:"cal-period-shell",children:d.jsxs("div",{className:f,children:[d.jsx("div",{className:"mm-wds",children:Hr.map((g,x)=>d.jsx("span",{className:"mm-wd"+(x===0?" sun":x===6?" sat":""),children:g},g))}),d.jsx("div",{className:"mm-grid",children:m.map((g,x)=>{if(!g)return d.jsx("span",{className:"mm-cell pad"},"p"+x);const _=sa(g),w=_v(s,t,_),E=w.sameDay?"current":w.past?"past":w.full?"full":w.noStaff?"nostaff":"ok";return d.jsxs("button",{type:"button","data-date":_,className:"mm-cell "+E,onClick:()=>!w.past&&!w.sameDay&&o(0,_),"aria-label":`${g.getMonth()+1}月${g.getDate()}日 ${w.full?"埋まり":w.noStaff?"担当なし":"空き"}`,children:[d.jsx("span",{className:"num mm-d",children:g.getDate()}),d.jsx("span",{className:"mm-meta",children:w.sameDay?"現在":w.past?"—":w.noStaff?"担当なし":w.full?"満枠":`空き ${w.free}枠`}),w.liveCount>0&&!w.past&&d.jsx("span",{className:"mm-count num",children:w.liveCount})]},_)})})]},p)})]})}function IA({open:r,app:e,apps:t,onClose:s,onMove:o}){const[l,u]=_e.useState(()=>{const U=e?Ei(e.date):new Date;return{y:U.getFullYear(),m:U.getMonth()+1}}),[f,p]=_e.useState(null),[m,g]=_e.useState(!1),[x,_]=_e.useState("");if(_e.useEffect(()=>{if(!e)return;const U=Ei(e.date);u({y:U.getFullYear(),m:U.getMonth()+1}),p(null),g(!1),_("")},[e&&e.id,r]),!r||!e)return null;const w=(U,I)=>{if(I){p(I);return}if(U===0){const k=new Date;u({y:k.getFullYear(),m:k.getMonth()+1});return}u(k=>{let N=k.y,M=k.m+U;return M<1&&(M=12,N-=1),M>12&&(M=1,N+=1),{y:N,m:M}})},E=f?_v(t,e,f):null,S=!!(E&&(E.full||E.noStaff)),y=Ln(e),P=()=>{o(e,f,{forced:S&&m,info:E,notifyReason:x.trim()||void 0}),p(null),g(!1),_("")};return d.jsx(Cv,{open:r,wide:!0,title:"別の日へ変更",sub:d.jsxs(d.Fragment,{children:[d.jsx("span",{children:e.title}),d.jsx("span",{children:"·"}),d.jsx("span",{className:"num",children:Ff(e.date)}),d.jsx("span",{children:"·"}),d.jsx("span",{children:yi[e.kind]})]}),onClose:s,footer:d.jsxs(d.Fragment,{children:[d.jsx("button",{type:"button",className:"btn btn-secondary",onClick:s,children:"閉じる"}),d.jsx("button",{type:"button",className:"btn btn-primary",disabled:!f||S&&!m,onClick:P,children:f?`${Od(f)} に変更`:"日付を選択"})]}),children:d.jsxs("div",{className:"mv-body",children:[d.jsxs("div",{className:"mv-note",children:[d.jsxs("b",{children:[hn(y.start),"〜",hn(y.end)]}),d.jsx("span",{className:"mv-sep",children:"|"}),d.jsxs("span",{children:[zi[e.machine].name," ・ ",e.status==="approved"?"確定済みでも変更できます":"時間帯はそのまま移動します"]})]}),d.jsx(DA,{year:l.y,month:l.m,app:e,apps:t,onChangeMonth:w,onJumpToday:()=>w(0)}),d.jsxs("div",{className:"mv-legend",children:[d.jsx("span",{className:"mv-lg ok",children:"空き"}),d.jsx("span",{className:"mv-lg nostaff",children:"担当なし"}),d.jsx("span",{className:"mv-lg full",children:"満枠"}),d.jsx("span",{className:"mv-lg past",children:"過ぎた日"})]}),d.jsxs("label",{className:"mv-reason",children:[d.jsx("span",{children:"変更理由（利用者メールに記載・任意）"}),d.jsx("textarea",{rows:2,maxLength:500,value:x,onChange:U=>_(U.target.value),placeholder:"例: 担当者都合により日付を変更しました"})]}),f&&E&&d.jsxs("div",{className:"mv-picked "+(E.full?"full":E.noStaff?"nostaff":"ok"),children:[d.jsxs("div",{className:"mvp-h",children:[d.jsxs("b",{className:"num",children:[Od(E.date),"（",Hr[Ei(E.date).getDay()],"）"]}),d.jsx("span",{className:"mvp-state",children:E.noStaff?"担当者がいません":E.full?"満枠です":`空き ${E.free}/${E.total}枠`})]}),d.jsxs("div",{className:"mvp-meta",children:[d.jsxs("span",{children:["担当：",E.staffs.length?E.staffs.map(U=>Of(U)).join(" / "):"なし"]}),d.jsxs("span",{children:["この日の申請：",d.jsxs("span",{className:"num",children:[E.liveCount,"件"]})]})]}),S&&d.jsxs("label",{className:"mv-force",children:[d.jsx("input",{type:"checkbox",checked:m,onChange:U=>g(U.target.checked)}),d.jsxs("span",{children:[d.jsx("b",{children:E.noStaff?"担当者がいない日にも変更する":"満枠でも強制的に変更する"}),d.jsx("span",{className:"fl-h",children:E.noStaff?"担当者のいない日は本来受け付けていません。必要な場合だけ強制します。":"同じ時間帯の申請と重なります。両方を残したまま、この申請を確定・申請中にします。"})]})]})]})]})})}function UA({year:r,month:e,avail:t,memberId:s,onPaint:o,onChangeMonth:l}){const{run:u,enterClass:f}=Vf(),p=`${r}-${jn(e)}`,g=new Date(r,e-1,1).getDay(),x=new Date(r,e,0).getDate(),_=[];for(let L=0;L<g;L++)_.push(null);for(let L=1;L<=x;L++)_.push(new Date(r,e-1,L));const w=_e.useRef(null),E=_e.useRef(null),[A,S]=_e.useState(null),y=L=>_.filter(Boolean).filter(W=>W.getDay()===L).map(sa),P=L=>L>=Ti,U=(L,W)=>{if(!s||!P(L)||W.pointerType==="mouse"&&W.button!==0)return;W.preventDefault();const V=!ea(s,L);E.current={mode:V,touched:[L]},S({dates:new Set([L]),on:V})},I=(L,W)=>{const V=document.elementFromPoint(L,W),Z=V&&V.closest?V.closest(".scal-cell[data-date]"):null;return Z?Z.getAttribute("data-date"):null};_e.useEffect(()=>{const L=V=>{const Z=E.current;if(!Z)return;V.preventDefault();const re=I(V.clientX,V.clientY);!re||!P(re)||Z.touched.indexOf(re)>=0||(Z.touched.push(re),S(ue=>{const ne=new Set(ue?ue.dates:[]);return ne.add(re),{dates:ne,on:Z.mode}}))},W=()=>{const V=E.current;if(!V)return;E.current=null;const Z=V.touched.filter(P).slice();S(null),Z.length&&o(Z,V.mode)};return window.addEventListener("pointermove",L,{passive:!1}),window.addEventListener("pointerup",W),window.addEventListener("pointercancel",W),()=>{window.removeEventListener("pointermove",L),window.removeEventListener("pointerup",W),window.removeEventListener("pointercancel",W)}},[o,s]);const k=L=>A&&A.dates.has(L)?A.on:null,N=L=>{const W=k(L);return W!==null?W:s?ea(s,L):!1},M=L=>Qx().filter(W=>(t[W.id]||[]).indexOf(L)>=0).map(W=>W.id),C=(cs(s)||{}).color||"var(--color-primary)",X=L=>{if(!s)return;const W=y(L).filter(P);if(!W.length)return;const V=W.every(Z=>ea(s,Z));o(W,!V)},O=L=>{const W=y(L).filter(P);if(!s||!W.length)return"idle";const V=W.filter(Z=>ea(s,Z)).length;return V===0?"idle":V===W.length?"all":"some"};return d.jsxs("div",{className:"scal",ref:w,children:[d.jsxs("div",{className:"scal-h",children:[d.jsx("div",{className:f,children:d.jsxs("b",{className:"num",children:[r,"年 ",e,"月"]})},`label-${p}`),d.jsx("button",{type:"button",className:"mini",onClick:()=>l(0),children:"今月"})]}),d.jsxs("div",{className:"scal-body",children:[d.jsxs("button",{type:"button",className:"scal-side prev",onClick:()=>u(-1,()=>l(-1)),"aria-label":"前の月",children:[d.jsx("span",{"aria-hidden":"true",children:"‹"}),d.jsx("span",{className:"scal-side-lbl",children:"前へ"})]}),d.jsx("div",{className:"scal-main",children:d.jsx("div",{className:"cal-period-shell",children:d.jsxs("div",{className:f,children:[d.jsx("div",{className:"scal-wds",children:Hr.map((L,W)=>{const V=O(W);return d.jsx("button",{type:"button","data-wd":W,className:"scal-wd"+(W===0?" sun":W===6?" sat":"")+(V==="all"?" all":V==="some"?" some":""),onClick:()=>X(W),title:`${L}曜日をこの月すべて${V==="all"?"削除":"追加"}`,"aria-label":`${L}曜日をこの月すべて${V==="all"?"削除":"追加"}`,children:L},L)})}),d.jsx("div",{className:"scal-grid"+(A?" painting":""),children:Array.from({length:Math.ceil(_.length/7)*7}).map((L,W)=>{const V=_[W];if(!V)return d.jsx("span",{className:"scal-cell pad"},"p"+W);const Z=sa(V),re=N(Z),ue=k(Z),ne=V.getDay(),J=!P(Z),$=M(Z),B=s?$.indexOf(s)>=0:!1;return d.jsxs("button",{type:"button","data-date":Z,className:"scal-cell"+(re?" on":"")+(ne===0?" sun":ne===6?" sat":"")+(Z===Ti?" today":"")+(J?" past":"")+(ue===!0?" pv-on":ue===!1?" pv-off":"")+(B?" mine":""),style:B||ue===!0&&s?{background:C+"1f",borderColor:C}:void 0,onPointerDown:F=>U(Z,F),"aria-pressed":re,"aria-label":`${V.getMonth()+1}月${V.getDate()}日 ${$.length?$.map(Of).join("・"):"担当なし"}`,children:[d.jsx("span",{className:"num",children:V.getDate()}),d.jsx("span",{className:"scal-dots",children:$.slice(0,4).map(F=>d.jsx("span",{className:"scal-dot",style:{background:eS(F)}},F))})]},Z)})})]},p)})}),d.jsxs("button",{type:"button",className:"scal-side next",onClick:()=>u(1,()=>l(1)),"aria-label":"次の月",children:[d.jsx("span",{"aria-hidden":"true",children:"›"}),d.jsx("span",{className:"scal-side-lbl",children:"次へ"})]})]}),!s&&d.jsx("div",{className:"scal-foot",children:d.jsx("span",{className:"scal-warn",children:"先に担当者を選んでください。"})})]})}function av({members:r,onAdd:e,onUpdate:t,onRemove:s,sectionHint:o,focusRequest:l,onFocusHandled:u}){const[f,p]=_e.useState(null),[m,g]=_e.useState(!1),[x,_]=_e.useState({name:"",hr:"101",num:"",discord:"",color:ls[0],hubUserId:null}),[w,E]=_e.useState(""),[A,S]=_e.useState([]),[y,P]=_e.useState(!1),U=_e.useRef(null),I=_e.useCallback(()=>(P(!0),Sx().then(S).catch(()=>S([])).finally(()=>P(!1))),[]);_e.useEffect(()=>{I()},[I]),_e.useEffect(()=>{!f||f==="new"||I()},[f,I]),_e.useEffect(()=>{m&&U.current&&U.current.scrollIntoView({behavior:"smooth",block:"nearest"})},[m,f]);const k=L=>{if(!L)return null;const W=A.find(V=>V.id===L);return W?`${W.display_name} (@${W.username})`:"紐づけ済"},N=L=>{p(L.id),g(!1),_({name:L.name,hr:L.hr,num:String(L.num),discord:L.discord||"",color:L.color,hubUserId:L.userId??null}),E("")},M=L=>{N(L),g(!0)};_e.useEffect(()=>{if(!(l!=null&&l.memberId))return;const L=r.find(W=>W.id===l.memberId);L&&(l.hub?M(L):N(L),u==null||u())},[l,r,u]);const C=()=>{g(!1),p("new"),_({name:"",hr:"101",num:"",discord:"",color:ls[r.length%ls.length],hubUserId:null}),E("")},X=()=>{if(!x.name.trim())return"名前を入力してください";if(!qm.includes(x.hr))return"HRは 101〜309 から選んでください";const L=Number(x.num);return!L||L<1||L>40?"番号は 1〜40 で入力してください":x.discord&&!/^\d{15,25}$/.test(x.discord.trim())?"Discord のユーザーIDは数字15〜25桁です":""},O=()=>{const L=X();if(L){E(L);return}const W={name:x.name.trim(),hr:x.hr,num:Number(x.num),discord:x.discord.trim(),color:x.color,hubUserId:x.hubUserId};f==="new"?e(W):t(f,W),p(null),E("")};return d.jsxs("div",{className:"mform","data-testid":"print-staff-directory",children:[d.jsxs("div",{className:"mform-h",children:[d.jsx("b",{children:"担当者一覧"}),d.jsxs("span",{className:"num",children:[r.length,"人"]}),o?d.jsx("span",{className:"fl-h",children:o}):null,f!=="new"&&d.jsx("button",{type:"button",className:"btn btn-primary btn-sm",onClick:C,children:"担当者を追加"})]}),d.jsxs("div",{className:"mtable",children:[d.jsxs("div",{className:"mtr mtr-h",children:[d.jsx("span",{}),d.jsx("span",{children:"名前"}),d.jsx("span",{children:"HR"}),d.jsx("span",{children:"番号"}),d.jsx("span",{children:"Discord ID"}),d.jsx("span",{children:"ScienceHUB"}),d.jsx("span",{})]}),r.map(L=>d.jsxs("div",{className:"mtr",children:[d.jsx("span",{className:"mtd-av",style:{background:L.color},children:L.name.slice(0,1)}),d.jsx("span",{className:"mtd-name",children:L.name}),d.jsx("span",{className:"num",children:ur(L.hr)}),d.jsxs("span",{className:"num",children:[L.num,"番"]}),d.jsx("span",{className:"num mtd-discord",children:L.discord||d.jsx("em",{className:"mtd-none",children:"未設定"})}),d.jsx("span",{className:"mtd-hub",children:L.userId?k(L.userId)??d.jsx("em",{className:"mtd-none",children:"紐づけ済"}):d.jsx("em",{className:"mtd-none",children:"未紐づけ"})}),d.jsxs("span",{className:"mtd-acts",children:[d.jsx("button",{type:"button",className:"mini","data-testid":`staff-edit-${L.id}`,onClick:()=>N(L),children:"編集"}),d.jsx("button",{type:"button",className:"mini","data-testid":`staff-link-${L.id}`,onClick:()=>M(L),children:"紐づけ"}),d.jsx("button",{type:"button",className:"mini no",disabled:r.length<=1,onClick:()=>{confirm(`${L.name} を削除します。この人のシフトも消えます。`)&&s(L.id)},children:"削除"})]})]},L.id))]}),(f==="new"||f)&&d.jsxs("div",{className:"medit",children:[d.jsxs("div",{className:"medit-h",children:[d.jsx("b",{children:f==="new"?"担当者を追加":"担当者を編集"}),d.jsx("button",{type:"button",className:"linkbtn",onClick:()=>{p(null),E("")},children:"閉じる"})]}),d.jsxs("div",{className:"medit-grid",children:[d.jsxs("label",{className:"fl",children:[d.jsxs("span",{className:"fl-l",children:["名前",d.jsx("span",{className:"req",children:"必須"})]}),d.jsx("input",{className:"input",value:x.name,maxLength:12,onChange:L=>_(W=>({...W,name:L.target.value})),placeholder:"例：佐々木"})]}),d.jsxs("label",{className:"fl",children:[d.jsxs("span",{className:"fl-l",children:["HR",d.jsx("span",{className:"req",children:"必須"})]}),d.jsx("select",{className:"input",value:x.hr,onChange:L=>_(W=>({...W,hr:L.target.value})),children:qm.map(L=>d.jsx("option",{value:L,children:ur(L)},L))})]}),d.jsxs("label",{className:"fl",children:[d.jsxs("span",{className:"fl-l",children:["番号",d.jsx("span",{className:"req",children:"必須"})]}),d.jsx("input",{className:"input num",type:"number",min:1,max:40,value:x.num,onChange:L=>_(W=>({...W,num:L.target.value})),placeholder:"12"})]}),d.jsxs("label",{className:"fl",children:[d.jsxs("span",{className:"fl-l",children:["Discord ID",d.jsx("span",{className:"fl-opt",children:"任意"})]}),d.jsx("input",{className:"input num",value:x.discord,inputMode:"numeric",onChange:L=>_(W=>({...W,discord:L.target.value})),placeholder:"朝6時のメンション用"})]})]}),f&&d.jsxs("div",{className:"fl",ref:U,children:[d.jsxs("span",{className:"fl-l",children:["ScienceHUB アカウント",d.jsx("span",{className:"fl-opt",children:"3D印刷管理にアクセス可能なユーザー"})]}),y?d.jsx("p",{className:"fl-h",children:"読み込み中…"}):d.jsxs("div",{className:"hub-user-pick",role:"radiogroup","aria-label":"ScienceHUB アカウントの紐づけ",children:[d.jsxs("button",{type:"button",className:"hub-user-opt"+(x.hubUserId===null?" on":""),onClick:()=>_(L=>({...L,hubUserId:null})),children:[d.jsx("b",{children:"紐づけなし"}),d.jsx("span",{children:"この印刷担当者は ScienceHUB ログインと結びつきません"})]}),A.map(L=>{const W=L.linked_member_id&&L.linked_member_id!==f;return d.jsxs("button",{type:"button",disabled:!!W,className:"hub-user-opt"+(x.hubUserId===L.id?" on":""),onClick:()=>_(V=>({...V,hubUserId:L.id})),children:[d.jsx("b",{children:L.display_name}),d.jsxs("span",{children:["@",L.username," · ",L.email]}),d.jsx("em",{children:L.access_labels.join(" / ")}),W?d.jsxs("em",{children:["（別の印刷担当に紐づけ済: ",L.linked_member_name,"）"]}):null,L.linked_member_id===f?d.jsx("em",{children:"（この担当者に紐づけ中）"}):null]},L.id)})]})]}),d.jsxs("div",{className:"fl",children:[d.jsx("span",{className:"fl-l",children:"シフト表の色"}),d.jsx("div",{className:"color-pick",children:ls.map(L=>d.jsx("button",{type:"button",className:x.color===L?"on":"",style:{background:L},onClick:()=>_(W=>({...W,color:L})),"aria-label":`色 ${L}`,"aria-pressed":x.color===L},L))})]}),w&&d.jsx("div",{className:"note warn",children:d.jsx("span",{children:w})}),d.jsxs("div",{className:"actrow end",children:[d.jsx("button",{type:"button",className:"btn btn-secondary btn-sm",onClick:()=>{p(null),E("")},children:"キャンセル"}),d.jsx("button",{type:"button",className:"btn btn-primary btn-sm",onClick:O,children:f==="new"?"追加する":"保存する"})]})]})]})}function FA({configured:r,onSend:e}){const[t,s]=_e.useState(""),[o,l]=_e.useState(null),[u,f]=_e.useState(!1),p=async()=>{const m=t.trim();if(!m){l({ok:!1,text:"送信先メールアドレスを入力してください"});return}f(!0),l({ok:null,text:"送信中…"});try{const g=await e(m);l({ok:!0,text:`送信しました（${g.to??m}）`})}catch(g){l({ok:!1,text:g instanceof Error?g.message:"送信に失敗しました"})}finally{f(!1)}};return d.jsxs("section",{className:"intg","data-testid":"email-test-section",children:[d.jsxs("div",{className:"intg-h",children:[d.jsx("b",{children:"予約者向けメール（Cloudflare Email Sending）"}),d.jsx("span",{className:"intg-state "+(r?"ok":"warn"),children:r?"設定済み":"未設定"})]}),d.jsx("p",{className:"fl-h",children:"申請・受領通知はサーバー環境変数（PRINT_3D_EMAIL_FROM、CLOUDFLARE_API_TOKEN 等）経由で送信されます。 下の欄に任意のアドレスを入れて、同じ経路のテストメールを送れます。"}),!r&&d.jsx("div",{className:"note warn",children:d.jsx("span",{children:"メール送信が未設定です。Cloudflare Email Service のドメイン認証と Pages のシークレットを確認してください。"})}),d.jsxs("label",{className:"fl",children:[d.jsx("span",{className:"fl-l",children:"テスト送信先"}),d.jsx("input",{className:"input",type:"email",autoComplete:"email",spellCheck:!1,"data-testid":"email-test-to",value:t,onChange:m=>s(m.target.value),placeholder:"you@example.com",disabled:!r||u})]}),d.jsx("div",{className:"intg-f",children:d.jsx("button",{type:"button",className:"btn btn-secondary btn-sm","data-testid":"email-test-send",disabled:!r||u||!t.trim(),onClick:()=>void p(),children:"テスト送信"})}),o&&d.jsx("p",{className:"fl-h"+(o.ok===!0?"":o.ok===!1?" warn":""),role:"status","data-testid":"email-test-result",children:o.text})]})}function OA({configured:r,members:e,onSend:t}){var w;const[s,o]=_e.useState(()=>new Set),[l,u]=_e.useState(null),[f,p]=_e.useState(!1),m=E=>{o(A=>{const S=new Set(A);return S.has(E)?S.delete(E):S.add(E),S})},g=async()=>{var A;const E=[...s];if(!E.length){u({ok:!1,text:"メンションする担当者を1人以上選んでください"});return}p(!0),u({ok:null,text:"Discord へ送信中…"});try{const S=await t(E),y=(S.sent||[]).map(U=>U.name).join("・"),P=((A=S.skipped)==null?void 0:A.length)>0?`（スキップ: ${S.skipped.map(U=>`${U.name}: ${U.reason}`).join(" / ")}）`:"";u({ok:!0,text:`送信しました。Discord で ${y} へのメンション（青字）を確認してください。${P}`,detail:S.content,sent:S.sent})}catch(S){u({ok:!1,text:S instanceof Error?S.message:"送信に失敗しました"})}finally{p(!1)}},x=e.filter(E=>(E.discord||"").trim()),_=e.some(E=>(E.discord||"").trim());return d.jsxs("section",{className:"intg","data-testid":"discord-mention-test-section",children:[d.jsxs("div",{className:"intg-h",children:[d.jsx("b",{children:"Discord メンションのテスト"}),d.jsx("span",{className:"intg-state "+(r?"ok":"warn"),children:r?"Webhook設定済み":"Webhook未設定"})]}),d.jsxs("p",{className:"fl-h",children:["朝6時の担当者メンションと同じ形式で、選んだ担当者に ",d.jsx("code",{children:"<@ユーザーID>"})," を送ります。 チャンネルで名前が青く通知されれば、その Discord ID は正しく設定されています。"]}),!r&&d.jsx("div",{className:"note warn",children:d.jsx("span",{children:"サーバーに Discord Webhook（DISCORD_WEBHOOK_URL）が未設定です。Wrangler / Pages の環境変数を確認してください。"})}),!_&&d.jsx("div",{className:"note warn",children:d.jsx("span",{children:"担当者タブで Discord ユーザーID（数字）を登録してからテストしてください。"})}),d.jsxs("div",{className:"fl",children:[d.jsx("span",{className:"fl-l",children:"メンションする担当者"}),d.jsx("div",{className:"mp-list",style:{marginTop:8},children:e.map(E=>{const A=(E.discord||"").trim(),S=!!A,y=s.has(E.id);return d.jsxs("button",{type:"button",className:"mp"+(y?" on":"")+(S?"":" disabled"),style:y?{borderColor:E.color,background:E.color+"14"}:void 0,disabled:!r||f||!S,"data-testid":`discord-mention-member-${E.id}`,onClick:()=>S&&m(E.id),"aria-pressed":y,children:[d.jsx("span",{className:"mp-av",style:{background:E.color},children:E.name.slice(0,1)}),d.jsxs("span",{className:"mp-tx",children:[d.jsx("b",{children:E.name}),d.jsxs("span",{className:"num",children:[ur(E.hr),"・",E.num,"番"]})]}),d.jsx("span",{className:"num mtd-discord",children:A||"ID未設定"})]},E.id)})}),x.length>0&&d.jsx("span",{className:"fl-h",children:"ID未設定の担当者は選択できません（担当者タブで編集）。"})]}),d.jsx("div",{className:"intg-f",children:d.jsx("button",{type:"button",className:"btn btn-secondary btn-sm","data-testid":"discord-mention-test-send",disabled:!r||f||s.size===0,onClick:()=>void g(),children:"メンションをテスト送信"})}),l&&d.jsx("p",{className:"fl-h"+(l.ok===!0?"":l.ok===!1?" warn":""),role:"status","data-testid":"discord-mention-test-result",children:l.text}),(l==null?void 0:l.ok)===!0&&((w=l.sent)==null?void 0:w.length)>0&&d.jsx("ul",{className:"fl-h","data-testid":"discord-mention-test-sent-list",style:{marginTop:4,paddingLeft:"1.2rem"},children:l.sent.map(E=>d.jsxs("li",{children:[d.jsx("b",{children:E.name})," — メンション ID: ",d.jsx("span",{className:"num",children:E.discord_user_id})]},E.member_id))}),(l==null?void 0:l.detail)&&d.jsxs("details",{className:"fl-h",style:{marginTop:8},children:[d.jsx("summary",{children:"送信したメッセージ本文"}),d.jsx("pre",{className:"mono",style:{whiteSpace:"pre-wrap",fontSize:"0.85em",marginTop:6},children:l.detail})]})]})}function kA({value:r,onChange:e,onTestDiscord:t,onTestDiscordMention:s,onTestGcal:o,onTestEmail:l,emailConfigured:u,discordConfigured:f,members:p}){const m=r.discord||{},g=r.gcal||{},x=y=>e({...r,discord:{...m,...y}}),_=y=>e({...r,gcal:{...g,...y}}),E=(m.webhook||"").includes("サーバー設定")||/^https:\/\/discord(app)?\.com\/api\/webhooks\/\d+\/[\w-]+$/.test(m.webhook||""),S=(g.calendarId||"").includes("サーバー設定")||/^[\w.+-]+@[\w-]+\.(calendar\.google\.com|group\.calendar\.google\.com)$/.test(g.calendarId||"");return d.jsxs("div",{className:"integ",children:[d.jsxs("section",{className:"intg",children:[d.jsxs("div",{className:"intg-h",children:[d.jsx("b",{children:"Discord 通知"}),d.jsx("span",{className:"intg-state "+(m.enabled?E?"ok":"warn":"off"),children:m.enabled?E?"有効":"URL未設定":"無効"}),d.jsxs("label",{className:"sw",children:[d.jsx("input",{type:"checkbox",checked:!!m.enabled,onChange:y=>x({enabled:y.target.checked})}),d.jsx("span",{})]})]}),d.jsxs("label",{className:"fl",children:[d.jsxs("span",{className:"fl-l",children:["Webhook URL",d.jsx("span",{className:"req",children:"必須"})]}),d.jsx("input",{className:"input mono",value:m.webhook||"",spellCheck:"false",onChange:y=>x({webhook:y.target.value.trim()}),placeholder:"https://discord.com/api/webhooks/123.../abc..."}),d.jsx("span",{className:"fl-h",children:"Discordの「サーバー設定 → 連携サービス → ウェブフック」で作成したURL。"})]}),!E&&(m.webhook||"")&&d.jsx("div",{className:"note warn",children:d.jsxs("span",{children:["URLの形式が違います。",d.jsx("b",{children:"https://discord.com/api/webhooks/…"})," の形で貼り付けてください。"]})}),d.jsxs("div",{className:"fl",children:[d.jsx("span",{className:"fl-l",children:"通知するタイミング"}),d.jsx("div",{className:"chk-grid",children:[["pending","新しい申請"],["approved","確定したとき"],["cancelled","取り消したとき"]].map(([y,P])=>d.jsxs("label",{className:"chk",children:[d.jsx("input",{type:"checkbox",checked:!!(m.events&&m.events[y]),onChange:U=>x({events:{...m.events,[y]:U.target.checked}})}),d.jsx("span",{children:P})]},y))})]}),d.jsxs("label",{className:"chk",style:{alignSelf:"flex-start"},children:[d.jsx("input",{type:"checkbox",checked:!!m.dailyMention,onChange:y=>x({dailyMention:y.target.checked})}),d.jsx("span",{children:"当日の担当者を朝6:00にメンションする"})]}),d.jsx("span",{className:"fl-h",style:{marginTop:-6},children:"メンバーに登録した Discord ID を使います。未設定の人はメンションされません。"}),d.jsxs("div",{className:"intg-f",children:[d.jsx("button",{type:"button",className:"btn btn-secondary btn-sm",onClick:t,disabled:!E,children:"テスト送信"}),d.jsx("span",{className:"fl-h",children:"保存は自動です。"})]})]}),s&&(p==null?void 0:p.length)>0&&d.jsx(OA,{configured:!!f,members:p,onSend:s}),d.jsxs("section",{className:"intg",children:[d.jsxs("div",{className:"intg-h",children:[d.jsx("b",{children:"Google カレンダー"}),d.jsx("span",{className:"intg-state "+(g.enabled?S?"ok":"warn":"off"),children:g.enabled?S?"有効":"ID未設定":"無効"}),d.jsxs("label",{className:"sw",children:[d.jsx("input",{type:"checkbox",checked:!!g.enabled,onChange:y=>_({enabled:y.target.checked})}),d.jsx("span",{})]})]}),d.jsxs("label",{className:"fl",children:[d.jsxs("span",{className:"fl-l",children:["カレンダーID",d.jsx("span",{className:"req",children:"必須"})]}),d.jsx("input",{className:"input mono",value:g.calendarId||"",spellCheck:"false",onChange:y=>_({calendarId:y.target.value.trim()}),placeholder:"xxxx@group.calendar.google.com"}),d.jsx("span",{className:"fl-h",children:"共有カレンダーの「設定 → カレンダーの統合」に載っているID。"})]}),d.jsxs("label",{className:"fl",children:[d.jsx("span",{className:"fl-l",children:"予定タイトルの書式"}),d.jsx("input",{className:"input",value:g.title||"",onChange:y=>_({title:y.target.value}),placeholder:"[3Dプリント] {title}"}),d.jsxs("span",{className:"fl-h",children:["{title}"," 作品名 / ","{who}"," 申請者 / ","{machine}"," 機種 に置き換わります。"]})]}),d.jsxs("div",{className:"fl-2",children:[d.jsxs("label",{className:"fl",children:[d.jsx("span",{className:"fl-l",children:"所要時間"}),d.jsx("select",{className:"input",value:g.duration||20,onChange:y=>_({duration:Number(y.target.value)}),children:[10,15,20,30,60,90,120].map(y=>d.jsxs("option",{value:y,children:[y,"分"]},y))})]}),d.jsxs("label",{className:"fl",children:[d.jsx("span",{className:"fl-l",children:"登録する時点"}),d.jsxs("select",{className:"input",value:g.syncOn||"approved",onChange:y=>_({syncOn:y.target.value}),children:[d.jsx("option",{value:"pending",children:"申請が届いた時点"}),d.jsx("option",{value:"approved",children:"確定した時点"})]})]})]}),d.jsxs("div",{className:"intg-f",children:[d.jsx("button",{type:"button",className:"btn btn-secondary btn-sm",onClick:o,disabled:!S,children:"接続テスト"}),d.jsx("span",{className:"fl-h",children:"保存は自動です。"})]})]}),l&&d.jsx(FA,{configured:u,onSend:l})]})}function BA({members:r,avail:e,onAddMember:t,onUpdateMember:s,onRemoveMember:o,onPaintAvail:l,shiftDraftPending:u,shiftDraftSummary:f,shiftApplying:p,onConfirmShiftDraft:m,onDiscardShiftDraft:g,onLoadShiftMonth:x,integrations:_,setIntegrations:w,onTestDiscord:E,onTestDiscordMention:A,onTestGcal:S,onTestEmail:y,emailConfigured:P,discordConfigured:U,log:I,pendingPre:k}){const[N,M]=_e.useState(k||"shift"),[C,X]=_e.useState(null),[O,L]=_e.useState(r[0]?r[0].id:null),[W,V]=_e.useState(()=>{const $=new Date;return{y:$.getFullYear(),m:$.getMonth()+1}});_e.useEffect(()=>{k&&M(k)},[k]),_e.useEffect(()=>{r.length&&!r.find($=>$.id===O)&&L(r[0].id)},[r]);const Z=_e.useRef("");_e.useEffect(()=>{if(N!=="shift")return;const $=`${W.y}-${W.m}`;Z.current!==$&&(Z.current=$,x(W.y,W.m))},[N,W.y,W.m,x]);const re=[["shift","シフト表"],["member","担当者"],["integ","外部連携"]],ue=$=>{if($!==0&&(Z.current=""),$===0){const B=new Date;Z.current="",V({y:B.getFullYear(),m:B.getMonth()+1});return}V(B=>{let F=B.y,ee=B.m+$;return ee<1&&(ee=12,F-=1),ee>12&&(ee=1,F+=1),{y:F,m:ee}})},ne=f&&u?[f.addedSlots>0&&`追加${f.addedSlots}枠`,f.removedSlots>0&&`削除${f.removedSlots}枠`,f.addedDates>0&&`＋${f.addedDates}日`,f.removedDates>0&&`−${f.removedDates}日`].filter(Boolean).join(" · "):"",J=r.find($=>$.id===O);return d.jsxs("div",{className:"set-wrap",children:[d.jsx("div",{className:"set-tabs",role:"tablist",children:re.map(([$,B])=>d.jsx("button",{type:"button",role:"tab","aria-selected":N===$,className:N===$?"on":"",onClick:()=>M($),children:B},$))}),d.jsxs("div",{className:"set-tab-stage",children:[N==="shift"&&d.jsxs("div",{className:"shifttab",children:[u&&d.jsxs("div",{className:"shift-confirm-bar",role:"status",children:[d.jsxs("span",{className:"shift-confirm-bar-text",children:["未保存のシフト変更があります",ne?`（${ne}）`:""]}),d.jsxs("div",{className:"shift-confirm-bar-actions",children:[d.jsx("button",{type:"button",className:"btn btn-secondary btn-sm",disabled:p,onClick:g,children:"変更を破棄"}),d.jsx("button",{type:"button",className:"btn btn-primary btn-sm",disabled:p,onClick:m,children:p?"保存中…":"変更を確定"})]})]}),d.jsxs("div",{className:"card memberpick",children:[d.jsxs("div",{className:"mp-h",children:[d.jsx("b",{children:"担当者を選んで、日付を塗る"}),d.jsx("span",{className:"fl-h",children:"選択した担当者の稼働日をカレンダー上で直接追加・削除できます。確定するまでサーバーには保存されません。"})]}),d.jsx("div",{className:"mp-list",children:r.map($=>{const B=(e[$.id]||[]).filter(F=>F>=Ti).length;return d.jsxs("button",{type:"button",className:"mp"+(O===$.id?" on":""),style:O===$.id?{borderColor:$.color,background:$.color+"14"}:void 0,onClick:()=>L($.id),children:[d.jsx("span",{className:"mp-av",style:{background:$.color},children:$.name.slice(0,1)}),d.jsxs("span",{className:"mp-tx",children:[d.jsx("b",{children:$.name}),d.jsxs("span",{className:"num",children:[ur($.hr),"・",$.num,"番"]})]}),d.jsxs("span",{className:"mp-count num",children:[B,"日"]})]},$.id)})})]}),d.jsxs("div",{className:"card",children:[d.jsxs("div",{className:"card-h",children:[d.jsx("b",{children:"シフト表"}),d.jsx("span",{className:"meta",children:J?`${J.name} の稼働日`:"担当者を選択"})]}),d.jsx("div",{className:"shifttab-body shifttab-body--cal-only",children:d.jsx(UA,{year:W.y,month:W.m,avail:e,memberId:O,onPaint:($,B)=>l(O,$,B),onChangeMonth:ue})})]}),d.jsx(av,{members:r,onAdd:t,onUpdate:s,onRemove:o,sectionHint:"シフト担当者の編集と ScienceHUB アカウント紐づけ",focusRequest:C,onFocusHandled:()=>X(null)})]}),N==="member"&&d.jsx(av,{members:r,onAdd:t,onUpdate:s,onRemove:o,sectionHint:"印刷担当者の登録・編集・ScienceHUB 紐づけ",focusRequest:C,onFocusHandled:()=>X(null)}),N==="integ"&&d.jsx(kA,{value:_,onChange:w,onTestDiscord:E,onTestDiscordMention:A,onTestGcal:S,onTestEmail:y,emailConfigured:P,discordConfigured:U,members:r})]})]})}const zA={applied:"申請中",accepted:"受領済み",printing:"印刷中",delivered:"印刷済み",failed:"印刷失敗",cancelled:"キャンセル"};function HA(r){const e=String(r??"");return/[",\n]/.test(e)?`"${e.replace(/"/g,'""')}"`:e}function GA(r){const e=[...r].sort((o,l)=>{const u=l.desired_date.localeCompare(o.desired_date);return u!==0?u:l.created_at.localeCompare(o.created_at)}),s=[["希望日","HR","番号","氏名","タイトル","パーツ数","ステータス","担当","プリンター","STL","作成日時"].join(",")];for(const o of e)s.push([o.desired_date,o.homeroom,o.student_number,o.student_name,o.title,o.part_count??1,zA[o.status]??o.status,o.print_staff_label??"",o.printer_name??"",o.stl_filename??"",o.created_at].map(HA).join(","));return"\uFEFF"+s.join(`
`)}function VA(r){const e=GA(r),t=new Blob([e],{type:"text/csv;charset=utf-8"}),s=URL.createObjectURL(t),o=document.createElement("a"),l=new Date().toISOString().slice(0,10);o.href=s,o.download=`3dprint_history_${l}.csv`,document.body.appendChild(o),o.click(),o.remove(),window.setTimeout(()=>URL.revokeObjectURL(s),1e3)}const WA={applied:"申請中",accepted:"受領済み",printing:"印刷中",delivered:"印刷済み",failed:"印刷失敗",cancelled:"キャンセル"};function jA({reservations:r,onOpen:e}){const t=[...r].sort((s,o)=>{const l=o.desired_date.localeCompare(s.desired_date);return l!==0?l:o.created_at.localeCompare(s.created_at)});return t.length?d.jsxs("div",{className:"card legacy-panel",children:[d.jsxs("div",{style:{display:"flex",alignItems:"center",justifyContent:"space-between",gap:8,padding:"0 0 10px",flexWrap:"wrap"},children:[d.jsxs("p",{className:"hint",style:{margin:0},children:["全 ",t.length," 件"]}),d.jsx("button",{type:"button",className:"btn btn-secondary btn-sm",disabled:!t.length,onClick:()=>VA(t),children:"CSVエクスポート"})]}),d.jsx("div",{className:"table-wrap admin-table-wrap",children:d.jsxs("table",{children:[d.jsx("thead",{children:d.jsxs("tr",{children:[d.jsx("th",{children:"希望日"}),d.jsx("th",{children:"HR"}),d.jsx("th",{children:"タイトル"}),d.jsx("th",{children:"パーツ"}),d.jsx("th",{children:"ステータス"}),d.jsx("th",{children:"担当"}),d.jsx("th",{})]})}),d.jsx("tbody",{children:t.map(s=>d.jsxs("tr",{children:[d.jsx("td",{children:s.desired_date}),d.jsx("td",{children:s.homeroom}),d.jsx("td",{children:s.title}),d.jsx("td",{children:s.part_count&&s.part_count>1?s.part_count:"—"}),d.jsx("td",{children:d.jsx("span",{className:`status-badge status-${s.status}`,children:WA[s.status]??s.status})}),d.jsx("td",{children:s.print_staff_label?`担当: ${s.print_staff_label}`:"—"}),d.jsx("td",{children:d.jsx("button",{type:"button",className:"btn btn-secondary btn-sm",onClick:()=>e(s),children:"詳細"})})]},s.id))})]})})]}):d.jsx("p",{className:"hint admin-list-empty",children:"履歴がありません"})}function XA({selected:r,onSelect:e,title:t,description:s,badge:o,accent:l,disabled:u,"aria-label":f}){return d.jsxs("button",{type:"button",className:"dnd-pick"+(r?" on":"")+(u?" disabled":""),onClick:e,disabled:u,"aria-pressed":r,"aria-label":f??t,style:r&&l?{borderColor:l,boxShadow:`0 0 0 1px ${l}`}:void 0,children:[d.jsx("span",{className:"dnd-pick-grip","aria-hidden":"true",children:"⠿"}),d.jsxs("span",{className:"dnd-pick-body",children:[o?d.jsx("span",{className:"dnd-pick-badge",style:l?{background:l+"22",color:l}:void 0,children:o}):null,d.jsx("b",{children:t}),s?d.jsx("span",{children:s}):null]}),d.jsx("span",{className:"dnd-pick-check","aria-hidden":"true",children:r?"✓":""})]})}function $A({children:r,columns:e=2}){return d.jsx("div",{className:"dnd-pick-grid cols-"+e,children:r})}function qA({file:r,onFile:e,label:t="プリンター画像",hint:s="PNG / JPG をドラッグ＆ドロップ、またはクリックして選択",accept:o="image/*"}){const l=_e.useRef(null),[u,f]=_e.useState(!1),[p,m]=_e.useState(null);_e.useEffect(()=>{if(!r){m(null);return}const x=URL.createObjectURL(r);return m(x),()=>URL.revokeObjectURL(x)},[r]);const g=x=>{const _=x==null?void 0:x[0];!_||!_.type.startsWith("image/")||e(_)};return d.jsxs("div",{className:"imgdrop-wrap",children:[d.jsx("span",{className:"imgdrop-label",children:t}),d.jsxs("div",{className:"imgdrop"+(u?" over":"")+(r?" filled":""),onDragOver:x=>{x.preventDefault(),f(!0)},onDragLeave:()=>f(!1),onDrop:x=>{x.preventDefault(),f(!1),g(x.dataTransfer.files)},onClick:()=>{var x;return(x=l.current)==null?void 0:x.click()},role:"button",tabIndex:0,onKeyDown:x=>{var _;(x.key==="Enter"||x.key===" ")&&(x.preventDefault(),(_=l.current)==null||_.click())},children:[d.jsx("input",{ref:l,type:"file",accept:o,className:"sr",onChange:x=>g(x.target.files)}),p?d.jsxs(d.Fragment,{children:[d.jsx("img",{className:"imgdrop-preview",src:p,alt:""}),d.jsxs("span",{className:"imgdrop-meta",children:[d.jsx("b",{children:r==null?void 0:r.name}),d.jsxs("span",{children:[(((r==null?void 0:r.size)??0)/1024).toFixed(0)," KB ・ クリックで差し替え"]})]}),d.jsx("button",{type:"button",className:"imgdrop-clear","aria-label":"画像を外す",onClick:x=>{x.stopPropagation(),e(null)},children:"×"})]}):d.jsxs(d.Fragment,{children:[d.jsx("span",{className:"imgdrop-icon","aria-hidden":"true",children:"🖼"}),d.jsxs("span",{className:"imgdrop-meta",children:[d.jsx("b",{children:s}),d.jsx("span",{children:"一覧サムネイルに表示されます（任意）"})]})]})]})]})}function Lf(r){return r==="available"?"available":"unavailable"}function M_({printerId:r,value:e,onChange:t}){return d.jsxs("select",{id:`printer-availability-${r}`,className:"input printer-availability-select",value:e,onChange:s=>t(s.target.value),"aria-label":"利用可否",children:[d.jsx("option",{value:"available",children:"利用可"}),d.jsx("option",{value:"unavailable",children:"不可"})]})}function YA({draft:r,setDraft:e,onCancel:t,onSave:s}){var o,l;return d.jsxs("div",{className:"printer-admin-inline-form",children:[d.jsxs("label",{className:"form-group",htmlFor:`printer-availability-edit-${r.id}`,children:[d.jsx("span",{className:"printer-add-label",children:"利用可否"}),d.jsx(M_,{printerId:`edit-${r.id}`,value:Lf(r.status),onChange:u=>e(f=>f&&{...f,status:u})})]}),d.jsxs("label",{className:"form-group",children:[d.jsx("span",{className:"printer-add-label",children:"名前"}),d.jsx("input",{className:"input",value:r.name,onChange:u=>e(f=>f&&{...f,name:u.target.value})})]}),d.jsxs("label",{className:"form-group",children:[d.jsx("span",{className:"printer-add-label",children:"ノズル径（カンマ区切り）"}),d.jsx("input",{className:"input",value:(((o=r.capabilities)==null?void 0:o.nozzle_sizes_mm)??[]).join(", "),onChange:u=>e(f=>f&&{...f,capabilities:{...f.capabilities,nozzle_sizes_mm:u.target.value.split(",").map(p=>p.trim()).filter(Boolean)}})})]}),d.jsxs("label",{className:"chk",children:[d.jsx("input",{type:"checkbox",checked:!!((l=r.capabilities)!=null&&l.can_record_print_video),onChange:u=>e(f=>f&&{...f,capabilities:{...f.capabilities,can_record_print_video:u.target.checked}})}),"動画撮影可"]}),d.jsx("div",{className:"form-grid",style:{gridTemplateColumns:"repeat(auto-fill, minmax(120px, 1fr))",gap:10},children:["max_small","max_small_with_main","max_medium","max_large"].map(u=>{var f;return d.jsxs("label",{children:[d.jsx("span",{className:"printer-add-label",children:u}),d.jsx("input",{className:"input",type:"number",value:((f=r.daily_capacity)==null?void 0:f[u])??0,onChange:p=>e(m=>m&&{...m,daily_capacity:{...m.daily_capacity,[u]:Number(p.target.value)}})})]},u)})}),d.jsxs("div",{className:"printer-admin-inline-actions",children:[d.jsx("button",{type:"button",className:"btn btn-secondary btn-sm",onClick:t,children:"キャンセル"}),d.jsx("button",{type:"button",className:"btn btn-primary btn-sm",onClick:s,children:"保存"})]})]})}function KA({onToast:r,onReload:e}){var $;const[t,s]=_e.useState([]),[o,l]=_e.useState(""),[u,f]=_e.useState(null),[p,m]=_e.useState(""),[g,x]=_e.useState(null),[_,w]=_e.useState(""),[E,A]=_e.useState(null),[S,y]=_e.useState(null),[P,U]=_e.useState(!1),[I,k]=_e.useState([]),[N,M]=_e.useState(""),[C,X]=_e.useState([]),O=_e.useCallback(async()=>{const[B,F]=await Promise.all([Cx(),Vx()]);s(B.printers),w(F.storage_path??""),k(F.group_roots??[])},[]);_e.useEffect(()=>{O().catch(B=>r(B instanceof Error?B.message:"読み込み失敗"))},[O,r]);const L=B=>{A(B.id),y({...B,capabilities:{...B.capabilities},daily_capacity:{...B.daily_capacity}})},W=()=>{A(null),y(null)},V=async()=>{if(!u){r("機種ライン（KE / CC）を選んでください");return}const B=o.trim();if(B)try{await Nx(B,{machine_lane:u,description:p.trim()||void 0,image:g??void 0}),l(""),f(null),m(""),x(null),await O(),e==null||e(),r("プリンターを追加しました")}catch(F){r(F instanceof Error?F.message:"追加失敗")}},Z=async()=>{try{await Wx(_.trim()),r("印刷動画の保存先を更新しました")}catch(B){r(B instanceof Error?B.message:"保存失敗")}},re=async()=>{var F,ee;if(!S||!E)return;const B=(((F=S.capabilities)==null?void 0:F.nozzle_sizes_mm)??["0.4"]).map(String).filter(Boolean);try{await zm(S.id,{name:S.name.trim(),status:Lf(S.status),capabilities:{can_record_print_video:!!((ee=S.capabilities)!=null&&ee.can_record_print_video),nozzle_sizes_mm:B},daily_capacity:S.daily_capacity}),W(),await O(),r("更新しました")}catch(Ne){r(Ne instanceof Error?Ne.message:"更新失敗")}},ue=async()=>{U(!0),M(""),X([])},ne=async B=>{if(M(B),!B){X([]);return}const F=await Hx(B);X(F.items.map(ee=>({path:ee.path,name:ee.name})))},J=async(B,F)=>{try{await zm(B,{status:F}),s(ee=>ee.map(Ne=>Ne.id===B?{...Ne,status:F}:Ne)),(S==null?void 0:S.id)===B&&y(ee=>ee&&{...ee,status:F}),e==null||e(),r(F==="available"?"利用可にしました":"不可にしました")}catch(ee){r(ee instanceof Error?ee.message:"利用可否の更新に失敗"),await O()}};return d.jsxs("div",{className:"legacy-panel ops-printers",children:[d.jsxs("section",{className:"card ops-card",id:"print-video-settings-section",children:[d.jsx("h2",{className:"section-heading",children:"印刷動画の保存先"}),d.jsx("p",{className:"hint",children:"管理画面からアップロードする印刷動画のクラウドストレージフォルダ（legacy 同等）。"}),d.jsxs("div",{className:"form-group",children:[d.jsx("label",{htmlFor:"print-video-storage-path",children:"保存先フォルダ"}),d.jsxs("div",{style:{display:"flex",gap:8},children:[d.jsx("input",{id:"print-video-storage-path",className:"input",value:_,readOnly:!0,placeholder:"未設定（参照から選択）"}),d.jsx("button",{type:"button",className:"btn btn-secondary btn-sm",onClick:()=>void ue(),children:"参照…"})]})]}),d.jsx("button",{type:"button",className:"btn btn-primary btn-sm",onClick:()=>void Z(),children:"保存先を保存"})]}),d.jsxs("section",{className:"card ops-card",children:[d.jsx("h2",{className:"section-heading",children:"プリンター管理"}),d.jsx("p",{className:"hint ops-lead",children:"登録済みプリンターの編集・削除、および新規追加ができます。"}),d.jsx("div",{className:"printer-admin-grid",children:t.map(B=>{var ee,Ne,oe;const F=E===B.id&&S;return d.jsxs("article",{className:`printer-admin-card${F?" printer-admin-card-editing":""}`,children:[B.image_url?d.jsx("img",{className:"printer-admin-image",src:B.image_url,alt:""}):d.jsx("div",{className:"printer-admin-image printer-admin-image-placeholder",children:"🖨️"}),d.jsx("div",{className:"printer-admin-body",children:F?d.jsxs(d.Fragment,{children:[d.jsxs("h3",{className:"printer-admin-title",children:[S.name," を編集"]}),d.jsx(YA,{draft:S,setDraft:y,onCancel:W,onSave:()=>void re()})]}):d.jsxs(d.Fragment,{children:[d.jsx("h3",{className:"printer-admin-title",children:B.name}),d.jsxs("p",{className:"hint printer-admin-cap-summary",children:[((ee=B.machine_lane)==null?void 0:ee.toUpperCase())??"—"," / ノズル"," ",(((Ne=B.capabilities)==null?void 0:Ne.nozzle_sizes_mm)??[]).join(", ")||"—"," /"," ",(oe=B.capabilities)!=null&&oe.can_record_print_video?"動画撮影可":"動画撮影不可"]}),B.description?d.jsx("p",{className:"hint printer-admin-desc",children:B.description}):null,d.jsxs("div",{className:"printer-admin-actions",children:[d.jsx(M_,{printerId:B.id,value:Lf(B.status),onChange:xe=>void J(B.id,xe)}),d.jsx("button",{type:"button",className:"btn btn-primary btn-sm",onClick:()=>L(B),children:"編集"}),d.jsx("button",{type:"button",className:"btn btn-secondary btn-sm",onClick:()=>{confirm(`「${B.name}」を削除しますか？`)&&(E===B.id&&W(),Lx(B.id).then(O).then(()=>r("削除しました")).catch(xe=>r(xe instanceof Error?xe.message:"削除失敗")))},children:"削除"}),d.jsxs("label",{className:"btn btn-secondary btn-sm",children:["画像",d.jsx("input",{type:"file",accept:"image/*",hidden:!0,onChange:xe=>{var De;const Te=(De=xe.target.files)==null?void 0:De[0];Te&&Px(B.id,Te).then(O).catch(Se=>r(Se instanceof Error?Se.message:"画像失敗")),xe.target.value=""}})]})]})]})})]},B.id)})}),d.jsxs("div",{className:"printer-add-card","data-testid":"printer-add-form",children:[d.jsxs("div",{className:"printer-add-head",children:[d.jsx("h3",{children:"機種（プリンター）を追加"}),d.jsx("p",{className:"hint",children:"物理プリンター本体を新規登録します。ここで選ぶ「機種」は、予約カレンダーの時間枠への割当ではなく、 そのプリンターが属する機種ライン（KE 系 / CC 系）の分類です。"})]}),d.jsxs("div",{className:"printer-add-block",children:[d.jsx("span",{className:"printer-add-label",children:"機種ライン（KE / CC）"}),d.jsx($A,{children:cc.map(B=>d.jsx(XA,{selected:u===B.id,badge:B.short,accent:B.id==="ke"?"var(--color-primary)":"var(--color-tip)",title:B.name,description:`${B.maker} ・ ${B.hint}`,onSelect:()=>{f(B.id),o.trim()||l(`${B.short} `)}},B.id))})]}),d.jsxs("div",{className:"printer-add-block",children:[d.jsx("label",{className:"printer-add-label",htmlFor:"printer-add-description",children:"説明書き（任意）"}),d.jsx("textarea",{id:"printer-add-description",className:"input printer-add-description",rows:3,maxLength:2e3,placeholder:"設置場所、フィラメント、注意事項など（機種・プリンターに関する説明）",value:p,onChange:B=>m(B.target.value)})]}),d.jsxs("div",{className:"printer-add-block",children:[d.jsx("label",{className:"printer-add-label",htmlFor:"printer-add-name",children:"表示名"}),d.jsx("input",{id:"printer-add-name",className:"input printer-add-name",placeholder:u?`${(($=cc.find(B=>B.id===u))==null?void 0:$.short)??""} 3号機`:"例: KE 3号機",value:o,onChange:B=>l(B.target.value)})]}),d.jsx("div",{className:"printer-add-block",children:d.jsx(qA,{file:g,onFile:x})}),d.jsx("div",{className:"printer-add-actions",children:d.jsx("button",{type:"button",className:"btn btn-primary btn-lg",disabled:!u||!o.trim(),onClick:()=>void V(),children:"プリンターを追加"})})]})]}),P&&d.jsxs("div",{className:"legacy-modal open",role:"dialog","aria-modal":"true",children:[d.jsx("div",{className:"legacy-modal-scrim",onClick:()=>U(!1)}),d.jsxs("div",{className:"legacy-modal-body card",children:[d.jsx("h2",{children:"保存先フォルダ"}),d.jsx("p",{className:"hint",children:N||"チームを選んでください"}),d.jsxs("div",{style:{display:"grid",gap:6,maxHeight:280,overflow:"auto"},children:[!N&&I.map(B=>d.jsx("button",{type:"button",className:"btn btn-secondary",onClick:()=>void ne(B.path),children:B.label},B.path)),N&&d.jsx("button",{type:"button",className:"btn btn-secondary btn-sm",onClick:()=>void ne(""),children:"チームへ戻る"}),C.map(B=>d.jsx("button",{type:"button",className:"btn btn-secondary",onClick:()=>void ne(B.path),children:B.name},B.path))]}),d.jsxs("div",{className:"legacy-modal-actions",children:[d.jsx("button",{type:"button",className:"btn btn-secondary",onClick:()=>U(!1),children:"閉じる"}),d.jsx("button",{type:"button",className:"btn btn-primary",disabled:!N,onClick:()=>{w(N),U(!1)},children:"このフォルダを選択"})]})]})]})]})}const ZA={applied:"申請中",accepted:"受領済み",printing:"印刷中",delivered:"印刷済み",failed:"印刷失敗",cancelled:"キャンセル"};function JA({reservation:r,onClose:e,onToast:t,onUpdated:s}){const[o,l]=_e.useState(!1);if(_e.useEffect(()=>{l(!!(r!=null&&r.has_print_video))},[r]),!r)return null;const u=async p=>{try{await jx(r.id,p),l(!0),t("印刷動画をアップロードしました"),s()}catch(m){t(m instanceof Error?m.message:"アップロード失敗")}},f=async()=>{try{await Xx(r.id),l(!1),t("印刷動画を削除しました"),s()}catch(p){t(p instanceof Error?p.message:"削除失敗")}};return d.jsxs(KS,{open:!!r,title:r.title,sub:`${r.desired_date} · ${r.printer_name??""}`,onClose:e,footer:d.jsx("button",{type:"button",className:"btn btn-secondary",onClick:e,children:"閉じる"}),children:[d.jsxs("dl",{className:"kv",children:[d.jsxs("div",{children:[d.jsx("dt",{children:"ステータス"}),d.jsx("dd",{children:ZA[r.status]??r.status})]}),d.jsxs("div",{children:[d.jsx("dt",{children:"申請者"}),d.jsxs("dd",{children:[r.student_name,"（",r.homeroom," · ",r.student_number,"）"]})]}),d.jsxs("div",{children:[d.jsx("dt",{children:"担当"}),d.jsx("dd",{children:r.print_staff_label??"—"})]}),(r.part_count??1)>1?d.jsxs("div",{children:[d.jsx("dt",{children:"パーツ数"}),d.jsx("dd",{children:r.part_count})]}):null]}),d.jsx("div",{className:"ftitle",children:"印刷動画"}),o?d.jsxs("div",{style:{display:"flex",gap:8,flexWrap:"wrap"},children:[d.jsx("a",{className:"btn btn-secondary btn-sm",href:$x(r.id),download:!0,children:"動画をダウンロード"}),d.jsx("button",{type:"button",className:"btn btn-secondary btn-sm",onClick:()=>void f(),children:"動画を削除"})]}):d.jsx("p",{className:"hint",children:"未アップロード"}),d.jsx("input",{type:"file",accept:"video/*",onChange:p=>{var g;const m=(g=p.target.files)==null?void 0:g[0];m&&u(m)}}),d.jsx("div",{style:{marginTop:12,display:"flex",gap:8},children:d.jsx("button",{type:"button",className:"btn btn-primary btn-sm",onClick:()=>void Ud(r.id,{status:"delivered"}).then(s).then(()=>t("完了にしました")).catch(p=>t(p instanceof Error?p.message:"更新失敗")),children:"完了にする"})})]})}function QA({showToast:r}){const[e,t]=_e.useState("printers"),[s,o]=_e.useState(null),[l,u]=_e.useState(0),[f,p]=_e.useState([]);_e.useEffect(()=>{Rx().then(p)},[l]);const m=g=>r(g);return d.jsxs("div",{className:"set-wrap",children:[d.jsxs("div",{className:"set-tabs",role:"tablist",children:[d.jsx("button",{type:"button",role:"tab",className:e==="printers"?"on":"",onClick:()=>t("printers"),children:"プリンター"}),d.jsx("button",{type:"button",role:"tab",className:e==="history"?"on":"",onClick:()=>t("history"),children:"印刷履歴"})]}),e==="printers"?d.jsx(KA,{onToast:m,onReload:()=>u(g=>g+1)},l):d.jsx(jA,{reservations:f,onOpen:g=>o(g)}),d.jsx(JA,{reservation:s,onClose:()=>o(null),onToast:m,onUpdated:()=>u(g=>g+1)})]})}function e1(){const r=Sv(),[e,t]=_e.useState(!0),[s,o]=_e.useState([]),[l,u]=_e.useState([]),[f,p]=_e.useState({}),[m,g]=_e.useState({}),x=_e.useRef(f),_=_e.useRef(m);x.current=f,_.current=m;const[w,E]=_e.useState(!1),[A,S]=_e.useState(()=>r.screen||"reserve"),[y,P]=_e.useState(()=>r.selected||Ti),[U,I]=_e.useState(null),[k,N]=_e.useState(()=>lS()??DS()),[M,C]=_e.useState(()=>aS()),[X,O]=_e.useState(null),[L,W]=_e.useState(null),[V,Z]=_e.useState(null),[re,ue]=_e.useState(null),[ne,J]=_e.useState(!1),[$,B]=_e.useState(null),[F,ee]=_e.useState(null),[Ne,oe]=_e.useState(!1),[xe,Te]=_e.useState(!1),De=_e.useCallback((j,H)=>{Jx(j),Al(H)},[]),Se=_e.useCallback(async j=>{const{from:H,to:q}=ig(j),[{applications:me},Ee]=await Promise.all([_x(H,q),gx(H,q)]),z=new Map;for(const ae of me)z.set(ae.id,tg(ae));for(const ae of Ee.applications)z.set(ae.id,tg(ae));u([...z.values()])},[]),ze=_e.useCallback(async()=>{var z;const j=await xx(),H=bS(j);o(H);const q=Ei(y),me=await km(q.getFullYear(),q.getMonth()+1),Ee=Tv(me.availability);p(Ee),g(Ee),De(H,Ee);try{I(await Im())}catch{}await Se(y);try{const ae=await Ux();oe(!!ae.email.configured),Te(!!ae.discord.configured),N(ve=>({...ve,discord:{...ve.discord,webhook:ae.discord.configured?"(サーバー設定)":""},gcal:{...ve.gcal,calendarId:ae.gcal.configured?"(サーバー設定)":""}}))}catch{}try{const ae=await zx(80);(z=ae.log)!=null&&z.length&&C(ae.log.map(ve=>({id:ve.id,at:ve.at,actor:ve.actor,type:ve.type,text:ve.text,appId:ve.app_id})))}catch{}},[Se,y,De]);_e.useEffect(()=>{(async()=>{try{await ze()}catch(j){et.current(j instanceof Error?j.message:"読み込みに失敗しました","エラー")}finally{t(!1)}})()},[ze]),_e.useEffect(()=>{if(e)return;const j=new URLSearchParams(window.location.search),H=j.get("selected"),q=j.get("app");if(H&&/^\d{4}-\d{2}-\d{2}$/.test(H)&&P(H),q){const me=l.find(Ee=>Ee.id===q);me&&(P(me.date),O(me),W("view"))}},[e,l]),_e.useEffect(()=>{sS({screen:A,selected:y})},[A,y]),_e.useEffect(()=>{cS(k)},[k]),_e.useEffect(()=>{oS(M)},[M]);const vt=U?LS(U):"—",et=_e.useRef(()=>{}),Ve=_e.useCallback((j,H)=>{ee({text:j,mark:H}),window.setTimeout(()=>ee(null),2600)},[]);et.current=Ve;const ft=_e.useCallback((j,H,q=null)=>{C(me=>[{id:"l"+Date.now()+Math.random().toString(36).slice(2,5),at:new Date().toISOString(),actor:vt,type:j,text:H,appId:q},...me]),Bx({type:j,text:H,app_id:q}).catch(()=>{})},[vt]),ht=(j,H)=>{O(j),W(H??null)},Bt=()=>{O(null),W(null)},Lt=(j,H)=>{u(q=>q.map(me=>me.id===j?{...me,...H}:me)),O(q=>q&&q.id===j?{...q,...H}:q)},nn=async(j,H,q,me)=>{if(me!==void 0&&H===null){try{await Ud(j.id,{status_comment:me}),Lt(j.id,{adminNote:me}),ft("approve",`「${j.title}」に担当者メモを追加`,j.id),Ve("担当者メモを保存しました")}catch(Ee){Ve(Ee instanceof Error?Ee.message:"保存に失敗しました","エラー")}return}if(H)try{if(H==="approved"&&j.status==="pending")throw new Error("承認は担当者を選ぶダイアログから行ってください");if(j.status==="cancelled"&&H==="pending")await vx(j.id);else{const z={status:RS(H)},ae=typeof(q==null?void 0:q.adminNote)=="string"?q.adminNote.trim():"";H==="cancelled"&&ae&&(z.status_comment=ae,z.notify_reason=ae),await Ud(j.id,z)}Lt(j.id,{status:H,...q||{},by:vt});const Ee=ra[H];ft(H==="cancelled"?"cancel":"approve",`「${j.title}」を${Ee}（${Qa(j.date)}・${yi[j.kind]}）`,j.id),Ve(`${j.title} を${Ee}にしました`,Ee),await Se(y)}catch(Ee){Ve(Ee instanceof Error?Ee.message:"更新に失敗しました","エラー")}},Pt=async(j,H,q,me)=>{const Ee=kf(j);if(H.length===Ee.length){await nn(j,q,me);return}try{await Ix(j.id,{slot_indexes:H,target_status:q});const ae=ra[q],ve=`${hn(uo(H[0]))}〜${hn(uo(H[H.length-1])+ia)}`;ft(q==="cancelled"?"cancel":"approve",`「${j.title}」の ${ve}（${H.length}枠）を${ae}`,j.id),Ve(`${ve} を${ae}にしました`,`${H.length}枠`),Bt(),await Se(y)}catch(ae){Ve(ae instanceof Error?ae.message:"部分更新に失敗しました","エラー")}},on=j=>{ue({app:j})},zt=async j=>{if(!re||ne)return;const{app:H}=re;J(!0);try{await Tx(H.id,j),Lt(H.id,{status:"approved",by:vt}),ft("approve",`「${H.title}」を承認（${Qa(H.date)}・${yi[H.kind]}）`,H.id),Ve(`${H.title} を承認しました`,"承認"),await Se(y),(X==null?void 0:X.id)===H.id&&Bt(),ue(null)}catch(q){Ve(q instanceof Error?q.message:"承認に失敗しました","エラー")}finally{J(!1)}},qt=async(j,H,q,me)=>{if(me==="note"){await nn(j,null,void 0,q);return}if(me==="approved"){on(j);return}if(me==="pending"||me==="done"){await nn(j,me);return}const Ee=H?q||H.body:q;await nn(j,"cancelled",H?{rejectReason:H.id,adminNote:Ee}:{adminNote:Ee})},gn=async(j,H,q)=>{if(!H||H===j.date)return;const me=j.date;try{await Dx(j.id,H,!!(q!=null&&q.forced),q==null?void 0:q.notifyReason),ft("move",`「${j.title}」を ${Qa(me)} → ${Qa(H)} に変更（${yi[j.kind]}${q!=null&&q.forced?"・強制":""}）`,j.id),Ve(`${j.title} を ${wv(H)} に変更しました`,q!=null&&q.forced?"強制":yi[j.kind]),P(H),Z(null),Bt(),await Se(H)}catch(Ee){Ve(Ee instanceof Error?Ee.message:"移動に失敗しました","エラー")}},Sn=async j=>{try{const H=await yx({name:j.name,homeroom:j.hr,student_number:j.num,discord_user_id:j.discord||null});j.hubUserId&&await Um(H.member.id,j.hubUserId),await Gm(H.member.id,eg(j.color)),await ze(),ft("member",`担当者「${j.name}」を追加`,null),Ve(`${j.name} を追加しました`)}catch(H){Ve(H instanceof Error?H.message:"追加に失敗しました","エラー")}},Q=async(j,H)=>{try{await Gm(j,eg(H.color)),await Gx(j,H.discord.trim()||null),await Um(j,H.hubUserId),await ze();try{I(await Im())}catch{}const q=cs(j);ft("member",`担当者「${q?q.name:j}」を更新`,null),Ve(`${H.name} を更新しました`)}catch(q){Ve(q instanceof Error?q.message:"更新に失敗しました","エラー")}},yn=async j=>{try{const H=cs(j);await Mx(j),await ze(),ft("member",`担当者「${H?H.name:j}」を削除（シフトも削除）`,null),Ve(`${H?H.name:"担当者"} を削除しました`)}catch(H){Ve(H instanceof Error?H.message:"削除に失敗しました","エラー")}},Dt=(j,H,q)=>{p(me=>{const Ee=new Set(me[j]||[]);H.forEach(ae=>q?Ee.add(ae):Ee.delete(ae));const z={...me,[j]:[...Ee].sort()};return Al(z),z})},Rt=Ex(os(m),os(f),[],[]),Le=_e.useMemo(()=>PS(m,f),[m,f]),jt=()=>{const j={};for(const[H,q]of Object.entries(m))j[H]=[...q];p(j),Al(j)},tt=async()=>{if(!(!Rt||w)){E(!0);try{await wx(os(m),os(f),[],[]),g(()=>{const j={};for(const[H,q]of Object.entries(f))j[H]=[...q];return j}),ft("shift","シフト表を一括保存",null),Ve("シフトを保存しました","確定")}catch(j){Ve(j instanceof Error?j.message:"シフト保存に失敗しました","エラー"),await ze()}finally{E(!1)}}},it=_e.useCallback(async(j,H)=>{try{const q=await km(j,H),me=NS(x.current,_.current,q.availability,j,H);g(me.saved),p(me.avail),Al(me.avail)}catch(q){et.current(q instanceof Error?q.message:"シフト読込に失敗しました","エラー")}},[]),D=async()=>{Ve("Discordへテスト送信しています…");try{await Fx(),ft("integ","Discordへテスト通知を送信",null),Ve("Discordへ送信しました","成功")}catch(j){Ve(j instanceof Error?j.message:"送信に失敗しました","エラー")}},b=async j=>{const H=await Ox(j),q=H.sent.map(me=>me.name).join("・");return ft("integ",`Discordメンションテスト: ${q}`,null),H},se=async()=>{try{const j=await bx();j.ok?(ft("integ","Googleカレンダー接続テスト成功",null),Ve("Googleカレンダーに接続できました","接続OK")):Ve(j.error||"接続に失敗しました","エラー")}catch(j){Ve(j instanceof Error?j.message:"接続テストに失敗しました","エラー")}},Me=async j=>{const H=await kx(j);return ft("integ",`テストメールを ${H.to} に送信`,null),H},ge=async j=>{try{const{from:H,to:q}=ig(y),me=xS(os(f)),Ee=s.map(ae=>({id:ae.id,name:ae.name}));if(j==="csv"){const ae=IS(l,H,q,Ee,me);Jm(`3dprint_${H}_${q}.csv`,ae,"text/csv;charset=utf-8");const ve=Math.max(0,ae.split(/\r?\n/).length-1);Ve("CSVを書き出しました",`${H}–${q}（${ve}行）`);return}const z=await US(l,H,q,Ee,me);Jm(`3dprint_${H}_${q}.xlsx`,z,"application/vnd.openxmlformats-officedocument.spreadsheetml.sheet"),Ve("Excelを書き出しました",`${H}–${q}`)}catch(H){Ve(H instanceof Error?H.message:"エクスポートに失敗しました","エラー")}},Ce=tS(l);return e?d.jsx("main",{className:"main-content","data-testid":"management-loading",children:d.jsx(uv,{testId:"management-app-loading"})}):d.jsxs(d.Fragment,{children:[d.jsx(VS,{screen:A,setScreen:S,operatorSession:U,pendingCount:Ce.length,onExport:ge}),d.jsxs("main",{className:"main-content","data-testid":"management-app",children:[d.jsx("div",{className:"page-head",children:d.jsxs("div",{style:{minWidth:0},children:[d.jsx("span",{className:"badge",children:"自然科学部 3Dモデル班"}),d.jsx("h1",{className:"page-heading",children:A==="reserve"?"3Dプリント 申請の管理":A==="settings"?"シフト・担当者・外部連携":"運用（プリンター・履歴）"})]})}),A==="reserve"?d.jsx(NA,{apps:l,selected:y,onPick:P,onOpen:ht,onApprove:j=>on(j),onCancel:(j,H,q,me)=>void qt(j,H,q,me),onPartial:(j,H,q,me)=>void Pt(j,H,q,me),log:M,onDownload:(j,H)=>{H==="file"?(window.open(`/api/3dprint/admin/stl/${j.id}`,"_blank"),Ve(`${j.title} をダウンロードしました`,j.file??"3Dモデル")):H==="form"?(window.open(`/api/3dprint/admin/reservations/${j.id}/application-form.pdf`,"_blank"),Ve(`${j.title} をダウンロードしました`,"申請PDF")):(kS(j,H),Ve(`${j.title} をダウンロードしました`,"申請書"))},onDownloadAll:j=>{const H=BS(l,j);Ve(`${Qa(j)} の申請 ${H}件を書き出しました`,"一括DL")},onMove:j=>Z(j)}):A==="settings"?d.jsx(BA,{members:s,avail:f,onAddMember:j=>void Sn(j),onUpdateMember:(j,H)=>void Q(j,H),onRemoveMember:j=>void yn(j),onPaintAvail:Dt,shiftDraftPending:Rt,shiftDraftSummary:Le,shiftApplying:w,onConfirmShiftDraft:()=>void tt(),onDiscardShiftDraft:jt,onLoadShiftMonth:it,integrations:k,setIntegrations:N,onTestDiscord:()=>void D(),onTestDiscordMention:b,onTestGcal:()=>void se(),onTestEmail:Me,emailConfigured:Ne,discordConfigured:xe,log:M,pendingPre:$}):d.jsx(QA,{showToast:Ve})]}),d.jsx("footer",{className:"site-footer",children:d.jsxs("div",{className:"footer-inner",children:[d.jsx("img",{src:Av,alt:""}),d.jsxs("div",{className:"club",children:[d.jsx("b",{children:"松山南高校 自然科学部 / 3Dモデル班"}),d.jsx("span",{children:"承認・取り消しは担当者のみ。操作は記録されます。"})]}),d.jsxs("div",{className:"right",children:[d.jsx("a",{href:"/apps/3dprint-reservation/",children:"申請フォーム（生徒用）"}),d.jsx("a",{href:"mailto:diorama@mmh-virtual.jp",children:"diorama@mmh-virtual.jp"})]})]})}),d.jsx(CA,{app:X,log:M,onClose:Bt,onPartial:(j,H,q,me)=>void Pt(j,H,q,me),onCancelAll:(j,H,q,me)=>void qt(j,H,q,me),onApproveRequest:j=>on(j),onMove:j=>Z(j)}),d.jsx(LA,{open:!!re,app:(re==null?void 0:re.app)??null,members:s,busy:ne,onClose:()=>!ne&&ue(null),onConfirm:j=>void zt(j)}),d.jsx(IA,{open:!!V,app:V,apps:l,onClose:()=>Z(null),onMove:gn}),d.jsx(qS,{toast:F})]})}function t1(){const[r,e]=_e.useState(!1),[t,s]=_e.useState(!1);return _e.useEffect(()=>{(async()=>{const o=await mx();if(o==="login"){const l=encodeURIComponent(window.location.pathname+window.location.search);window.location.href=`/login/?next=${l}`;return}if(o==="denied"){s(!0);return}e(!0)})()},[]),t?d.jsxs("main",{style:{padding:"2rem",fontFamily:"Inter, sans-serif"},children:[d.jsx("h1",{children:"アクセス拒否"}),d.jsx("p",{children:"3D印刷管理アプリを利用する権限がありません。"}),d.jsx("p",{children:d.jsx("a",{href:"/",children:"ダッシュボードに戻る"})})]}):r?d.jsx(e1,{}):d.jsx("main",{className:"main-content","data-testid":"management-access-loading",children:d.jsx(uv,{})})}document.body.classList.add("admin-app");hx.createRoot(document.getElementById("root")).render(d.jsx(_e.StrictMode,{children:d.jsx(t1,{})}));export{Zm as A,SS as b,i1 as c,ix as g};
