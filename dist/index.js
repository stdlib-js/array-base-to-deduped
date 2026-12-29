"use strict";var l=function(a,e){return function(){try{return e||a((e={exports:{}}).exports,e),e.exports}catch(r){throw (e=0, r)}};};var p=l(function(g,o){
var f=require('@stdlib/math-base-assert-is-nan/dist');function c(a,e){var r,n,i,u,v,t;if(u=[],i=a.length,i===0)return u;for(n=NaN,r=0,t=0;t<i;t++)v=a[t],v===n?(r+=1,r<=e&&u.push(v)):(n=v,r=1,u.push(n));return u}function d(a,e){var r,n,i,u,v,t,s;if(u=[],i=a.length,i===0)return u;for(v=!1,n=NaN,r=0,s=0;s<i;s++)t=a[s],t===n||v&&f(t)?(r+=1,r<=e&&u.push(t)):(n=t,r=1,u.push(n),v=!1,f(n)&&(v=!0));return u}function h(a,e,r){return r?d(a,e):c(a,e)}o.exports=h
});var N=p();module.exports=N;
/** @license Apache-2.0 */
//# sourceMappingURL=index.js.map
