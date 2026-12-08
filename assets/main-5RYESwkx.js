var v_=Object.defineProperty;var __=(r,e,t)=>e in r?v_(r,e,{enumerable:!0,configurable:!0,writable:!0,value:t}):r[e]=t;var tt=(r,e,t)=>__(r,typeof e!="symbol"?e+"":e,t);(function(){const e=document.createElement("link").relList;if(e&&e.supports&&e.supports("modulepreload"))return;for(const i of document.querySelectorAll('link[rel="modulepreload"]'))n(i);new MutationObserver(i=>{for(const s of i)if(s.type==="childList")for(const o of s.addedNodes)o.tagName==="LINK"&&o.rel==="modulepreload"&&n(o)}).observe(document,{childList:!0,subtree:!0});function t(i){const s={};return i.integrity&&(s.integrity=i.integrity),i.referrerPolicy&&(s.referrerPolicy=i.referrerPolicy),i.crossOrigin==="use-credentials"?s.credentials="include":i.crossOrigin==="anonymous"?s.credentials="omit":s.credentials="same-origin",s}function n(i){if(i.ep)return;i.ep=!0;const s=t(i);fetch(i.href,s)}})();function Qr(r){if(r===void 0)throw new ReferenceError("this hasn't been initialised - super() hasn't been called");return r}function H0(r,e){r.prototype=Object.create(e.prototype),r.prototype.constructor=r,r.__proto__=e}/*!
 * GSAP 3.15.1
 * https://gsap.com
 *
 * @license Copyright 2008-2026, GreenSock. All rights reserved.
 * Subject to the terms at https://gsap.com/standard-license
 * @author: Jack Doyle, jack@greensock.com
*/var ir={autoSleep:120,force3D:"auto",nullTargetWarn:1,units:{lineHeight:""}},Bl={duration:.5,overwrite:!1,delay:0},Df,ni,hn,gr=1e8,en=1/gr,dd=Math.PI*2,x_=dd/4,y_=0,z0=Math.sqrt,M_=Math.cos,S_=Math.sin,qn=function(e){return typeof e=="string"},Mn=function(e){return typeof e=="function"},hs=function(e){return typeof e=="number"},Nf=function(e){return typeof e>"u"},Vr=function(e){return typeof e=="object"},Ui=function(e){return e!==!1},Ff=function(){return typeof window<"u"},cc=function(e){return Mn(e)||qn(e)},W0=typeof ArrayBuffer=="function"&&ArrayBuffer.isView||function(){},mi=Array.isArray,b_=/random\([^)]+\)/g,w_=/,\s*/g,kp=/(?:-?\.?\d|\.)+/gi,G0=/[-+=.]*\d+[.e\-+]*\d*[e\-+]*\d*/g,da=/[-+=.]*\d+[.e-]*\d*[a-z%]*/g,mh=/[-+=.]*\d+\.?\d*(?:e-|e\+)?\d*/gi,V0=/[+-]=-?[.\d]+/,T_=/[^,'"\[\]\s]+/gi,E_=/^[+\-=e\s\d]*\d+[.\d]*([a-z]*|%)\s*$/i,vn,Lr,fd,Uf,sr={},Pu={},X0,Y0=function(e){return(Pu=Ca(e,sr))&&Wi},Bf=function(e,t){return console.warn("Invalid property",e,"set to",t,"Missing plugin? gsap.registerPlugin()")},Ol=function(e,t){return!t&&console.warn(e)},$0=function(e,t){return e&&(sr[e]=t)&&Pu&&(Pu[e]=t)||sr},Hl=function(){return 0},A_={suppressEvents:!0,isStart:!0,kill:!1},hu={suppressEvents:!0,kill:!1},C_={suppressEvents:!0},Of={},Ps=[],pd={},q0,Ki={},gh={},Lp=30,du=[],Hf="",zf=function(e){var t=e[0],n,i;if(Vr(t)||Mn(t)||(e=[e]),!(n=(t._gsap||{}).harness)){for(i=du.length;i--&&!du[i].targetTest(t););n=du[i]}for(i=e.length;i--;)e[i]&&(e[i]._gsap||(e[i]._gsap=new gg(e[i],n)))||e.splice(i,1);return e},yo=function(e){return e._gsap||zf(vr(e))[0]._gsap},j0=function(e,t,n){return(n=e[t])&&Mn(n)?e[t]():Nf(n)&&e.getAttribute&&e.getAttribute(t)||n},Bi=function(e,t){return(e=e.split(",")).forEach(t)||e},Tn=function(e){return Math.round(e*1e5)/1e5||0},gn=function(e){return Math.round(e*1e7)/1e7||0},ga=function(e,t){var n=t.charAt(0),i=parseFloat(t.substr(2));return e=parseFloat(e),n==="+"?e+i:n==="-"?e-i:n==="*"?e*i:e/i},R_=function(e,t){for(var n=t.length,i=0;e.indexOf(t[i])<0&&++i<n;);return i<n},ku=function(){var e=Ps.length,t=Ps.slice(0),n,i;for(pd={},Ps.length=0,n=0;n<e;n++)i=t[n],i&&i._lazy&&(i.render(i._lazy[0],i._lazy[1],!0)._lazy=0)},Wf=function(e){return!!(e._initted||e._startAt||e.add)},K0=function(e,t,n,i){Ps.length&&!ni&&ku(),e.render(t,n,!!(ni&&t<0&&Wf(e))),Ps.length&&!ni&&ku()},Z0=function(e){var t=parseFloat(e);return(t||t===0)&&(e+"").match(T_).length<2?t:qn(e)?e.trim():e},J0=function(e){return e},or=function(e,t){for(var n in t)n in e||(e[n]=t[n]);return e},P_=function(e){return function(t,n){for(var i in n)i in t||i==="duration"&&e||i==="ease"||(t[i]=n[i])}},Ca=function(e,t){for(var n in t)e[n]=t[n];return e},Ip=function r(e,t){for(var n in t)n!=="__proto__"&&n!=="constructor"&&n!=="prototype"&&(e[n]=Vr(t[n])?r(e[n]||(e[n]={}),t[n]):t[n]);return e},Lu=function(e,t){var n={},i;for(i in e)i in t||(n[i]=e[i]);return n},Tl=function(e){var t=e.parent||vn,n=e.keyframes?P_(mi(e.keyframes)):or;if(Ui(e.inherit))for(;t;)n(e,t.vars.defaults),t=t.parent||t._dp;return e},k_=function(e,t){for(var n=e.length,i=n===t.length;i&&n--&&e[n]===t[n];);return n<0},Q0=function(e,t,n,i,s){var o=e[i],a;if(s)for(a=t[s];o&&o[s]>a;)o=o._prev;return o?(t._next=o._next,o._next=t):(t._next=e[n],e[n]=t),t._next?t._next._prev=t:e[i]=t,t._prev=o,t.parent=t._dp=e,t},oh=function(e,t,n,i){n===void 0&&(n="_first"),i===void 0&&(i="_last");var s=t._prev,o=t._next;s?s._next=o:e[n]===t&&(e[n]=o),o?o._prev=s:e[i]===t&&(e[i]=s),t._next=t._prev=t.parent=null},Fs=function(e,t){e.parent&&(!t||e.parent.autoRemoveChildren)&&e.parent.remove&&e.parent.remove(e),e._act=0},Mo=function(e,t){if(e&&(!t||t._end>e._dur||t._start<0))for(var n=e;n;)n._dirty=1,n=n.parent;return e},L_=function(e){for(var t=e.parent;t&&t.parent;)t._dirty=1,t.totalDuration(),t=t.parent;return e},md=function(e,t,n,i){return e._startAt&&(ni?e._startAt.revert(hu):e.vars.immediateRender&&!e.vars.autoRevert||e._startAt.render(t,!0,i))},I_=function r(e){return!e||e._ts&&r(e.parent)},Dp=function(e){return e._repeat?Ra(e._tTime,e=e.duration()+e._rDelay)*e:0},Ra=function(e,t){var n=Math.floor(e=gn(e/t));return e&&n===e?n-1:n},Iu=function(e,t){return(e-t._start)*t._ts+(t._ts>=0?0:t._dirty?t.totalDuration():t._tDur)},ah=function(e){return e._end=gn(e._start+(e._tDur/Math.abs(e._ts||e._rts||en)||0))},lh=function(e,t){var n=e._dp;return n&&n.smoothChildTiming&&e._ts&&(e._start=gn(n._time-(e._ts>0?t/e._ts:((e._dirty?e.totalDuration():e._tDur)-t)/-e._ts)),ah(e),n._dirty||Mo(n,e)),e},eg=function(e,t){var n;if((t._time||!t._dur&&t._initted||t._start<e._time&&(t._dur||!t.add))&&(n=Iu(e.rawTime(),t),(!t._dur||tc(0,t.totalDuration(),n)-t._tTime>en)&&t.render(n,!0)),Mo(e,t)._dp&&e._initted&&e._time>=e._dur&&e._ts){if(e._dur<e.duration())for(n=e;n._dp;)n.rawTime()>=0&&n.totalTime(n._tTime),n=n._dp;e._zTime=-en}},Fr=function(e,t,n,i){return t.parent&&Fs(t),t._start=gn((hs(n)?n:!n&&Du(t)&&(!e._last||e._last._start>=e._time)?e._last?e._last._start:e._time:n||e!==vn?cr(e,n,t):e._time)+t._delay),t._end=gn(t._start+(t.totalDuration()/Math.abs(t.timeScale())||0)),Q0(e,t,"_first","_last",e._sort?"_start":0),Du(t)||(e._recent=t),i||eg(e,t),e._ts<0&&lh(e,e._tTime),e},tg=function(e,t){return(sr.ScrollTrigger||Bf("scrollTrigger",t))&&sr.ScrollTrigger.create(t,e)},ng=function(e,t,n,i,s){if(Vf(e,t,s),!e._initted)return 1;if(!n&&e._pt&&!ni&&(e._dur&&e.vars.lazy!==!1||!e._dur&&e.vars.lazy)&&q0!==er.frame)return Ps.push(e),e._lazy=[s,i],1},D_=function r(e){var t=e.parent;return t&&t._ts&&t._initted&&!t._lock&&(t.rawTime()<0||r(t))},Du=function(e){var t=e.data;return t==="isFromStart"||t==="isStart"},N_=function(e,t,n,i){var s=e.ratio,o=t<0||!t&&(!e._start&&D_(e)&&!(!e._initted&&Du(e))||(e._ts<0||e._dp._ts<0)&&!Du(e))?0:1,a=e._rDelay,l=0,c,u,h;if(a&&e._repeat&&(l=tc(0,e._tDur,t),u=Ra(l,a),e._yoyo&&u&1&&(o=1-o),u!==Ra(e._tTime,a)&&(s=1-o,e.vars.repeatRefresh&&e._initted&&e.invalidate())),o!==s||ni||i||e._zTime===en||!t&&e._zTime){if(!e._initted&&ng(e,t,i,n,l))return;for(h=e._zTime,e._zTime=t||(n?en:0),n||(n=t&&!h),e.ratio=o,e._from&&(o=1-o),e._time=0,e._tTime=l,c=e._pt;c;)c.r(o,c.d),c=c._next;t<0&&md(e,t,n,!0),e._onUpdate&&!n&&tr(e,"onUpdate"),l&&e._repeat&&!n&&e.parent&&tr(e,"onRepeat"),(t>=e._tDur||t<0)&&e.ratio===o&&(o&&Fs(e,1),!n&&!ni&&(tr(e,o?"onComplete":"onReverseComplete",!0),e._prom&&e._prom()))}else e._zTime||(e._zTime=t)},F_=function(e,t,n){var i;if(n>t)for(i=e._first;i&&i._start<=n;){if(i.data==="isPause"&&i._start>t)return i;i=i._next}else for(i=e._last;i&&i._start>=n;){if(i.data==="isPause"&&i._start<t)return i;i=i._prev}},Pa=function(e,t,n,i){var s=e._repeat,o=gn(t)||0,a=e._tTime/e._tDur;return a&&!i&&(e._time*=o/e._dur),e._dur=o,e._tDur=s?s<0?1e10:gn(o*(s+1)+e._rDelay*s):o,a>0&&!i&&lh(e,e._tTime=e._tDur*a),e.parent&&ah(e),n||Mo(e.parent,e),e},Np=function(e){return e instanceof Ni?Mo(e):Pa(e,e._dur)},U_={_start:0,endTime:Hl,totalDuration:Hl},cr=function r(e,t,n){var i=e.labels,s=e._recent||U_,o=e.duration()>=gr?s.endTime(!1):e._dur,a,l,c;return qn(t)&&(isNaN(t)||t in i)?(l=t.charAt(0),c=t.substr(-1)==="%",a=t.indexOf("="),l==="<"||l===">"?(a>=0&&(t=t.replace(/=/,"")),(l==="<"?s._start:s.endTime(s._repeat>=0))+(parseFloat(t.substr(1))||0)*(c?(a<0?s:n).totalDuration()/100:1)):a<0?(t in i||(i[t]=o),i[t]):(l=parseFloat(t.charAt(a-1)+t.substr(a+1)),c&&n&&(l=l/100*(mi(n)?n[0]:n).totalDuration()),a>1?r(e,t.substr(0,a-1),n)+l:o+l)):t==null?o:+t},El=function(e,t,n){var i=hs(t[1]),s=(i?2:1)+(e<2?0:1),o=t[s],a,l;if(i&&(o.duration=t[1]),o.parent=n,e){for(a=o,l=n;l&&!("immediateRender"in a);)a=l.vars.defaults||{},l=Ui(l.vars.inherit)&&l.parent;o.immediateRender=Ui(a.immediateRender),e<2?o.runBackwards=1:o.startAt=t[s-1]}return new Rn(t[0],o,t[s+1])},Vs=function(e,t){return e||e===0?t(e):t},tc=function(e,t,n){return n<e?e:n>t?t:n},fi=function(e,t){return!qn(e)||!(t=E_.exec(e))?"":t[1]},B_=function(e,t,n){return Vs(n,function(i){return tc(e,t,i)})},gd=[].slice,ig=function(e,t){return e&&Vr(e)&&"length"in e&&(!t&&!e.length||e.length-1 in e&&Vr(e[0]))&&!e.nodeType&&e!==Lr},O_=function(e,t,n){return n===void 0&&(n=[]),e.forEach(function(i){var s;return qn(i)&&!t||ig(i,1)?(s=n).push.apply(s,vr(i)):n.push(i)})||n},vr=function(e,t,n){return hn&&!t&&hn.selector?hn.selector(e):qn(e)&&!n&&(fd||!ka())?gd.call((t||Uf).querySelectorAll(e),0):mi(e)?O_(e,n):ig(e)?gd.call(e,0):e?[e]:[]},vd=function(e){return e=vr(e)[0]||Ol("Invalid scope")||{},function(t){var n=e.current||e.nativeElement||e;return vr(t,n.querySelectorAll?n:n===e?Ol("Invalid scope")||Uf.createElement("div"):e)}},rg=function(e){return e.sort(function(){return .5-Math.random()})},sg=function(e){if(Mn(e))return e;var t=Vr(e)?e:{each:e},n=So(t.ease),i=t.from||0,s=parseFloat(t.base)||0,o={},a=i>0&&i<1,l=isNaN(i)||a,c=t.axis,u=i,h=i;return qn(i)?u=h={center:.5,edges:.5,end:1}[i]||0:!a&&l&&(u=i[0],h=i[1]),function(d,f,m){var v=(m||t).length,p=o[v],g,_,x,y,T,A,b,L,S;if(!p){if(S=t.grid==="auto"?0:(t.grid||[1,gr])[1],!S){for(b=-gr;b<(b=m[S++].getBoundingClientRect().left)&&S<v;);S<v&&S--}for(p=o[v]=[],g=l?Math.min(S,v)*u-.5:i%S,_=S===gr?0:l?v*h/S-.5:i/S|0,b=0,L=gr,A=0;A<v;A++)x=A%S-g,y=_-(A/S|0),p[A]=T=c?Math.abs(c==="y"?y:x):z0(x*x+y*y),T>b&&(b=T),T<L&&(L=T);i==="random"&&rg(p),p.max=b-L,p.min=L,p.v=v=(parseFloat(t.amount)||parseFloat(t.each)*(S>v?v-1:c?c==="y"?v/S:S:Math.max(S,v/S))||0)*(i==="edges"?-1:1),p.b=v<0?s-v:s,p.u=fi(t.amount||t.each)||0,n=n&&v<0?J_(n):n}return v=(p[d]-p.min)/p.max||0,gn(p.b+(n?n(v):v)*p.v)+p.u}},_d=function(e){var t=Math.pow(10,((e+"").split(".")[1]||"").length);return function(n){var i=gn(Math.round(parseFloat(n)/e)*e*t);return(i-i%1)/t+(hs(n)?0:fi(n))}},og=function(e,t){var n=mi(e),i,s;return!n&&Vr(e)&&(i=n=e.radius||gr,e.values?(e=vr(e.values),(s=!hs(e[0]))&&(i*=i)):e=_d(e.increment)),Vs(t,n?Mn(e)?function(o){return s=e(o),Math.abs(s-o)<=i?s:o}:function(o){for(var a=parseFloat(s?o.x:o),l=parseFloat(s?o.y:0),c=gr,u=0,h=e.length,d,f;h--;)s?(d=e[h].x-a,f=e[h].y-l,d=d*d+f*f):d=Math.abs(e[h]-a),d<c&&(c=d,u=h);return u=!i||c<=i?e[u]:o,s||u===o||hs(o)?u:u+fi(o)}:_d(e))},ag=function(e,t,n,i){return Vs(mi(e)?!t:n===!0?!!(n=0):!i,function(){return mi(e)?e[~~(Math.random()*e.length)]:(n=n||1e-5)&&(i=n<1?Math.pow(10,(n+"").length-2):1)&&Math.floor(Math.round((e-n/2+Math.random()*(t-e+n*.99))/n)*n*i)/i})},H_=function(){for(var e=arguments.length,t=new Array(e),n=0;n<e;n++)t[n]=arguments[n];return function(i){return t.reduce(function(s,o){return o(s)},i)}},z_=function(e,t){return function(n){return e(parseFloat(n))+(t||fi(n))}},W_=function(e,t,n){return cg(e,t,0,1,n)},lg=function(e,t,n){return Vs(n,function(i){return e[~~t(i)]})},G_=function r(e,t,n){var i=t-e;return mi(e)?lg(e,r(0,e.length),t):Vs(n,function(s){return(i+(s-e)%i)%i+e})},V_=function r(e,t,n){var i=t-e,s=i*2;return mi(e)?lg(e,r(0,e.length-1),t):Vs(n,function(o){return o=(s+(o-e)%s)%s||0,e+(o>i?s-o:o)})},zl=function(e){return e.replace(b_,function(t){var n=t.indexOf("[")+1,i=t.substring(n||7,n?t.indexOf("]"):t.length-1).split(w_);return ag(n?i:+i[0],n?0:+i[1],+i[2]||1e-5)})},cg=function(e,t,n,i,s){var o=t-e,a=i-n;return Vs(s,function(l){return n+((l-e)/o*a||0)})},X_=function r(e,t,n,i){var s=isNaN(e+t)?0:function(f){return(1-f)*e+f*t};if(!s){var o=qn(e),a={},l,c,u,h,d;if(n===!0&&(i=1)&&(n=null),o)e={p:e},t={p:t};else if(mi(e)&&!mi(t)){for(u=[],h=e.length,d=h-2,c=1;c<h;c++)u.push(r(e[c-1],e[c]));h--,s=function(m){m*=h;var v=Math.min(d,~~m);return u[v](m-v)},n=t}else i||(e=Ca(mi(e)?[]:{},e));if(!u){for(l in t)Gf.call(a,e,l,"get",t[l]);s=function(m){return $f(m,a)||(o?e.p:e)}}}return Vs(n,s)},Fp=function(e,t,n){var i=e.labels,s=gr,o,a,l;for(o in i)a=i[o]-t,a<0==!!n&&a&&s>(a=Math.abs(a))&&(l=o,s=a);return l},tr=function(e,t,n){var i=e.vars,s=i[t],o=hn,a=e._ctx,l,c,u;if(s)return l=i[t+"Params"],c=i.callbackScope||e,n&&Ps.length&&ku(),a&&(hn=a),u=l?s.apply(c,l):s.call(c),hn=o,u},fl=function(e){return Fs(e),e.scrollTrigger&&e.scrollTrigger.kill(!!ni),e.progress()<1&&tr(e,"onInterrupt"),e},fa,ug=[],hg=function(e){if(e)if(e=!e.name&&e.default||e,Ff()||e.headless){var t=e.name,n=Mn(e),i=t&&!n&&e.init?function(){this._props=[]}:e,s={init:Hl,render:$f,add:Gf,kill:lx,modifier:ax,rawVars:0},o={targetTest:0,get:0,getSetter:Yf,aliases:{},register:0};if(ka(),e!==i){if(Ki[t])return;or(i,or(Lu(e,s),o)),Ca(i.prototype,Ca(s,Lu(e,o))),Ki[i.prop=t]=i,e.targetTest&&(du.push(i),Of[t]=1),t=(t==="css"?"CSS":t.charAt(0).toUpperCase()+t.substr(1))+"Plugin"}$0(t,i),e.register&&e.register(Wi,i,Oi)}else ug.push(e)},rn=255,pl={aqua:[0,rn,rn],lime:[0,rn,0],silver:[192,192,192],black:[0,0,0],maroon:[128,0,0],teal:[0,128,128],blue:[0,0,rn],navy:[0,0,128],white:[rn,rn,rn],olive:[128,128,0],yellow:[rn,rn,0],orange:[rn,165,0],gray:[128,128,128],purple:[128,0,128],green:[0,128,0],red:[rn,0,0],pink:[rn,192,203],cyan:[0,rn,rn],transparent:[rn,rn,rn,0]},vh=function(e,t,n){return e+=e<0?1:e>1?-1:0,(e*6<1?t+(n-t)*e*6:e<.5?n:e*3<2?t+(n-t)*(2/3-e)*6:t)*rn+.5|0},dg=function(e,t,n){var i=e?hs(e)?[e>>16,e>>8&rn,e&rn]:0:pl.black,s,o,a,l,c,u,h,d,f,m;if(!i){if(e.substr(-1)===","&&(e=e.substr(0,e.length-1)),pl[e])i=pl[e];else if(e.charAt(0)==="#"){if(e.length<6&&(s=e.charAt(1),o=e.charAt(2),a=e.charAt(3),e="#"+s+s+o+o+a+a+(e.length===5?e.charAt(4)+e.charAt(4):"")),e.length===9)return i=parseInt(e.substr(1,6),16),[i>>16,i>>8&rn,i&rn,parseInt(e.substr(7),16)/255];e=parseInt(e.substr(1),16),i=[e>>16,e>>8&rn,e&rn]}else if(e.substr(0,3)==="hsl"){if(i=m=e.match(kp),!t)l=+i[0]%360/360,c=+i[1]/100,u=+i[2]/100,o=u<=.5?u*(c+1):u+c-u*c,s=u*2-o,i.length>3&&(i[3]*=1),i[0]=vh(l+1/3,s,o),i[1]=vh(l,s,o),i[2]=vh(l-1/3,s,o);else if(~e.indexOf("="))return i=e.match(G0),n&&i.length<4&&(i[3]=1),i}else i=e.match(kp)||pl.transparent;i=i.map(Number)}return t&&!m&&(s=i[0]/rn,o=i[1]/rn,a=i[2]/rn,h=Math.max(s,o,a),d=Math.min(s,o,a),u=(h+d)/2,h===d?l=c=0:(f=h-d,c=u>.5?f/(2-h-d):f/(h+d),l=h===s?(o-a)/f+(o<a?6:0):h===o?(a-s)/f+2:(s-o)/f+4,l*=60),i[0]=~~(l+.5),i[1]=~~(c*100+.5),i[2]=~~(u*100+.5)),n&&i.length<4&&(i[3]=1),i},fg=function(e){var t=[],n=[],i=-1;return e.split(ks).forEach(function(s){var o=s.match(da)||[];t.push.apply(t,o),n.push(i+=o.length+1)}),t.c=n,t},Up=function(e,t,n){var i="",s=(e+i).match(ks),o=t?"hsla(":"rgba(",a=0,l,c,u,h;if(!s)return e;if(s=s.map(function(d){return(d=dg(d,t,1))&&o+(t?d[0]+","+d[1]+"%,"+d[2]+"%,"+d[3]:d.join(","))+")"}),n&&(u=fg(e),l=n.c,l.join(i)!==u.c.join(i)))for(c=e.replace(ks,"1").split(da),h=c.length-1;a<h;a++)i+=c[a]+(~l.indexOf(a)?s.shift()||o+"0,0,0,0)":(u.length?u:s.length?s:n).shift());if(!c)for(c=e.split(ks),h=c.length-1;a<h;a++)i+=c[a]+s[a];return i+c[h]},ks=(function(){var r="(?:\\b(?:(?:rgb|rgba|hsl|hsla)\\(.+?\\))|\\B#(?:[0-9a-f]{3,4}){1,2}\\b",e;for(e in pl)r+="|"+e+"\\b";return new RegExp(r+")","gi")})(),Y_=/hsl[a]?\(/,pg=function(e){var t=e.join(" "),n;if(ks.lastIndex=0,ks.test(t))return n=Y_.test(t),e[1]=Up(e[1],n),e[0]=Up(e[0],n,fg(e[1])),!0},Wl,er=(function(){var r=Date.now,e=500,t=33,n=r(),i=n,s=1e3/240,o=s,a=[],l,c,u,h,d,f,m=function v(p){var g=r()-i,_=p===!0,x,y,T,A;if((g>e||g<0)&&(n+=g-t),i+=g,T=i-n,x=T-o,(x>0||_)&&(A=++h.frame,d=T-h.time*1e3,h.time=T=T/1e3,o+=x+(x>=s?0:s-x),y=1),_||(l=c(v)),y)for(f=0;f<a.length;f++)a[f](T,d,A,p)};return h={time:0,frame:0,tick:function(){m(!0)},deltaRatio:function(p){return d/(1e3/(p||60))},wake:function(){X0&&(!fd&&Ff()&&(Lr=fd=window,Uf=Lr.document||{},sr.gsap=Wi,(Lr.gsapVersions||(Lr.gsapVersions=[])).push(Wi.version),Y0(Pu||Lr.GreenSockGlobals||!Lr.gsap&&Lr||{}),ug.forEach(hg)),u=typeof requestAnimationFrame<"u"&&requestAnimationFrame,l&&h.sleep(),c=u||function(p){return setTimeout(p,o-h.time*1e3+1|0)},Wl=1,m(2))},sleep:function(){(u?cancelAnimationFrame:clearTimeout)(l),Wl=0,c=Hl},lagSmoothing:function(p,g){e=p||1/0,t=Math.min(g||33,e)},fps:function(p){s=1e3/(p||240),o=h.time*1e3+s},add:function(p,g,_){var x=g?function(y,T,A,b){p(y,T,A,b),h.remove(x)}:p;return h.remove(p),a[_?"unshift":"push"](x),ka(),x},remove:function(p,g){~(g=a.indexOf(p))&&a.splice(g,1)&&f>=g&&f--},_listeners:a},h})(),ka=function(){return!Wl&&er.wake()},Nt={},$_=/^[\d.\-M][\d.\-,\s]/,q_=/["']/g,j_=function(e){for(var t={},n=e.substr(1,e.length-3).split(":"),i=n[0],s=1,o=n.length,a,l,c;s<o;s++)l=n[s],a=s!==o-1?l.lastIndexOf(","):l.length,c=l.substr(0,a),t[i]=isNaN(c)?c.replace(q_,"").trim():+c,i=l.substr(a+1).trim();return t},K_=function(e){var t=e.indexOf("(")+1,n=e.indexOf(")"),i=e.indexOf("(",t);return e.substring(t,~i&&i<n?e.indexOf(")",n+1):n)},Z_=function(e){var t=(e+"").split("("),n=Nt[t[0]];return n&&t.length>1&&n.config?n.config.apply(null,~e.indexOf("{")?[j_(t[1])]:K_(e).split(",").map(Z0)):Nt._CE&&$_.test(e)?Nt._CE("",e):n},J_=function(e){return function(t){return 1-e(1-t)}},So=function(e,t){return e&&(Mn(e)?e:Nt[e]||Z_(e))||t},Ho=function(e,t,n,i){n===void 0&&(n=function(l){return 1-t(1-l)}),i===void 0&&(i=function(l){return l<.5?t(l*2)/2:1-t((1-l)*2)/2});var s={easeIn:t,easeOut:n,easeInOut:i},o;return Bi(e,function(a){Nt[a]=sr[a]=s,Nt[o=a.toLowerCase()]=n;for(var l in s)Nt[o+(l==="easeIn"?".in":l==="easeOut"?".out":".inOut")]=Nt[a+"."+l]=s[l]}),s},mg=function(e){return function(t){return t<.5?(1-e(1-t*2))/2:.5+e((t-.5)*2)/2}},_h=function r(e,t,n){var i=t>=1?t:1,s=(n||(e?.3:.45))/(t<1?t:1),o=s/dd*(Math.asin(1/i)||0),a=function(u){return u===1?1:i*Math.pow(2,-10*u)*S_((u-o)*s)+1},l=e==="out"?a:e==="in"?function(c){return 1-a(1-c)}:mg(a);return s=dd/s,l.config=function(c,u){return r(e,c,u)},l},xh=function r(e,t){t===void 0&&(t=1.70158);var n=function(o){return o?--o*o*((t+1)*o+t)+1:0},i=e==="out"?n:e==="in"?function(s){return 1-n(1-s)}:mg(n);return i.config=function(s){return r(e,s)},i};Bi("Linear,Quad,Cubic,Quart,Quint,Strong",function(r,e){var t=e<5?e+1:e;Ho(r+",Power"+(t-1),e?function(n){return Math.pow(n,t)}:function(n){return n},function(n){return 1-Math.pow(1-n,t)},function(n){return n<.5?Math.pow(n*2,t)/2:1-Math.pow((1-n)*2,t)/2})});Nt.Linear.easeNone=Nt.none=Nt.Linear.easeIn;Ho("Elastic",_h("in"),_h("out"),_h());(function(r,e){var t=1/e,n=2*t,i=2.5*t,s=function(a){return a<t?r*a*a:a<n?r*Math.pow(a-1.5/e,2)+.75:a<i?r*(a-=2.25/e)*a+.9375:r*Math.pow(a-2.625/e,2)+.984375};Ho("Bounce",function(o){return 1-s(1-o)},s)})(7.5625,2.75);Ho("Expo",function(r){return Math.pow(2,10*(r-1))*r+r*r*r*r*r*r*(1-r)});Ho("Circ",function(r){return-(z0(1-r*r)-1)});Ho("Sine",function(r){return r===1?1:-M_(r*x_)+1});Ho("Back",xh("in"),xh("out"),xh());Nt.SteppedEase=Nt.steps=sr.SteppedEase={config:function(e,t){e===void 0&&(e=1);var n=1/e,i=e+(t?0:1),s=t?1:0,o=1-en;return function(a){return((i*tc(0,o,a)|0)+s)*n}}};Bl.ease=Nt["quad.out"];Bi("onComplete,onUpdate,onStart,onRepeat,onReverseComplete,onInterrupt",function(r){return Hf+=r+","+r+"Params,"});var gg=function(e,t){this.id=y_++,e._gsap=this,this.target=e,this.harness=t,this.get=t?t.get:j0,this.set=t?t.getSetter:Yf},Gl=(function(){function r(t){this.vars=t,this._delay=+t.delay||0,(this._repeat=t.repeat===1/0?-2:t.repeat||0)&&(this._rDelay=t.repeatDelay||0,this._yoyo=!!t.yoyo||!!t.yoyoEase),this._ts=1,Pa(this,+t.duration,1,1),this.data=t.data,hn&&(this._ctx=hn,hn.data.push(this)),Wl||er.wake()}var e=r.prototype;return e.delay=function(n){return n||n===0?(this.parent&&this.parent.smoothChildTiming&&this.startTime(this._start+n-this._delay),this._delay=n,this):this._delay},e.duration=function(n){return arguments.length?this.totalDuration(this._repeat>0?n+(n+this._rDelay)*this._repeat:n):this.totalDuration()&&this._dur},e.totalDuration=function(n){return arguments.length?(this._dirty=0,Pa(this,this._repeat<0?n:(n-this._repeat*this._rDelay)/(this._repeat+1))):this._tDur},e.totalTime=function(n,i){if(ka(),!arguments.length)return this._tTime;var s=this._dp;if(s&&s.smoothChildTiming&&this._ts){for(lh(this,n),!s._dp||s.parent||eg(s,this);s&&s.parent;)s.parent._time!==s._start+(s._ts>=0?s._tTime/s._ts:(s.totalDuration()-s._tTime)/-s._ts)&&s.totalTime(s._tTime,!0),s=s.parent;!this.parent&&this._dp.autoRemoveChildren&&(this._ts>0&&n<this._tDur||this._ts<0&&n>0||!this._tDur&&!n)&&Fr(this._dp,this,this._start-this._delay)}return(this._tTime!==n||!this._dur&&!i||this._initted&&Math.abs(this._zTime)===en||!this._initted&&this._dur&&n||!n&&!this._initted&&(this.add||this._ptLookup))&&(this._ts||(this._pTime=n),K0(this,n,i)),this},e.time=function(n,i){return arguments.length?this.totalTime(Math.min(this.totalDuration(),n+Dp(this))%(this._dur+this._rDelay)||(n?this._dur:0),i):this._time},e.totalProgress=function(n,i){return arguments.length?this.totalTime(this.totalDuration()*n,i):this.totalDuration()?Math.min(1,this._tTime/this._tDur):this.rawTime()>=0&&this._initted?1:0},e.progress=function(n,i){return arguments.length?this.totalTime(this.duration()*(this._yoyo&&!(this.iteration()&1)?1-n:n)+Dp(this),i):this.duration()?Math.min(1,this._time/this._dur):this.rawTime()>0?1:0},e.iteration=function(n,i){var s=this.duration()+this._rDelay;return arguments.length?this.totalTime(this._time+(n-1)*s,i):this._repeat?Ra(this._tTime,s)+1:1},e.timeScale=function(n,i){if(!arguments.length)return this._rts===-en?0:this._rts;if(this._rts===n)return this;var s=this.parent&&this._ts?Iu(this.parent._time,this):this._tTime,o=this._rts<0;this._rts=+n||0,this._ts=this._ps||n===-en?0:this._rts;var a=this.totalDuration();return(o!==this._rts<0||s>0&&s<a)&&this.totalTime(tc(-Math.abs(this._delay),a,s),i!==!1),ah(this),L_(this)},e.paused=function(n){if(!arguments.length)return this._ps;if(this._ps!==n)if(this._ps=n,n)this._pTime=this._tTime||Math.max(-this._delay,this.rawTime()),this._ts=this._act=0;else{ka(),this._ts=this._rts;var i=this.parent&&!this.parent.smoothChildTiming?this.rawTime():this._tTime||this._pTime,s=this.progress()===1&&Math.abs(this._zTime)!==en,o;if(s)for(this._tTime-=en,o=this._first;o;){if(!o._dur&&o._zTime<0&&o._ts&&o._start<=i+en){s=!1;break}o=o._next}this.totalTime(i,s)}return this},e.startTime=function(n){if(arguments.length){this._start=gn(n);var i=this.parent||this._dp;return i&&(i._sort||!this.parent)&&Fr(i,this,this._start-this._delay),this}return this._start},e.endTime=function(n){return this._start+(Ui(n)?this.totalDuration():this.duration())/Math.abs(this._ts||1)},e.rawTime=function(n){var i=this.parent||this._dp;return i?n&&(!this._ts||this._repeat&&this._time&&this.totalProgress()<1)?this._tTime%(this._dur+this._rDelay):this._ts?Iu(i.rawTime(n),this):this._tTime:this._tTime},e.revert=function(n){n===void 0&&(n=C_);var i=ni;return ni=n,Wf(this)&&(this.timeline&&this.timeline.revert(n),this.totalTime(-.01,n.suppressEvents)),this.data!=="nested"&&n.kill!==!1&&this.kill(),ni=i,this},e.globalTime=function(n){for(var i=this,s=arguments.length?n:i.rawTime();i;)s=i._start+s/(Math.abs(i._ts)||1),i=i._dp;return!this.parent&&this._sat?this._sat.globalTime(n):s},e.repeat=function(n){return arguments.length?(this._repeat=n===1/0?-2:n,Np(this)):this._repeat===-2?1/0:this._repeat},e.repeatDelay=function(n){if(arguments.length){var i=this._time;return this._rDelay=n,Np(this),i?this.time(i):this}return this._rDelay},e.yoyo=function(n){return arguments.length?(this._yoyo=n,this):this._yoyo},e.seek=function(n,i){return this.totalTime(cr(this,n),Ui(i))},e.restart=function(n,i){return this.play().totalTime(n?-this._delay:0,Ui(i)),this._dur||(this._zTime=-en),this},e.play=function(n,i){return n!=null&&this.seek(n,i),this.reversed(!1).paused(!1)},e.reverse=function(n,i){return n!=null&&this.seek(n||this.totalDuration(),i),this.reversed(!0).paused(!1)},e.pause=function(n,i){return n!=null&&this.seek(n,i),this.paused(!0)},e.resume=function(){return this.paused(!1)},e.reversed=function(n){return arguments.length?(!!n!==this.reversed()&&this.timeScale(-this._rts||(n?-en:0)),this):this._rts<0},e.invalidate=function(){return this._initted=this._act=0,this._zTime=-en,this},e.isActive=function(){var n=this.parent||this._dp,i=this._start,s;return!!(!n||this._ts&&this._initted&&n.isActive()&&(s=n.rawTime(!0))>=i&&s<this.endTime(!0)-en)},e.eventCallback=function(n,i,s){var o=this.vars;return arguments.length>1?(i?(o[n]=i,s&&(o[n+"Params"]=s),n==="onUpdate"&&(this._onUpdate=i)):delete o[n],this):o[n]},e.then=function(n){var i=this,s=i._prom;return new Promise(function(o){var a=Mn(n)?n:J0,l=function(){var u=i.then;i.then=null,s&&s(),Mn(a)&&(a=a(i))&&(a.then||a===i)&&(i.then=u),o(a),i.then=u};i._initted&&i.totalProgress()===1&&i._ts>=0||!i._tTime&&i._ts<0?l():i._prom=l})},e.kill=function(){fl(this)},r})();or(Gl.prototype,{_time:0,_start:0,_end:0,_tTime:0,_tDur:0,_dirty:0,_repeat:0,_yoyo:!1,parent:null,_initted:!1,_rDelay:0,_ts:1,_dp:0,ratio:0,_zTime:-en,_prom:0,_ps:!1,_rts:1});var Ni=(function(r){H0(e,r);function e(n,i){var s;return n===void 0&&(n={}),s=r.call(this,n)||this,s.labels={},s.smoothChildTiming=!!n.smoothChildTiming,s.autoRemoveChildren=!!n.autoRemoveChildren,s._sort=Ui(n.sortChildren),vn&&Fr(n.parent||vn,Qr(s),i),n.reversed&&s.reverse(),n.paused&&s.paused(!0),n.scrollTrigger&&tg(Qr(s),n.scrollTrigger),s}var t=e.prototype;return t.to=function(i,s,o){return El(0,arguments,this),this},t.from=function(i,s,o){return El(1,arguments,this),this},t.fromTo=function(i,s,o,a){return El(2,arguments,this),this},t.set=function(i,s,o){return s.duration=0,s.parent=this,Tl(s).repeatDelay||(s.repeat=0),s.immediateRender=!!s.immediateRender,new Rn(i,s,cr(this,o),1),this},t.call=function(i,s,o){return Fr(this,Rn.delayedCall(0,i,s),o)},t.staggerTo=function(i,s,o,a,l,c,u){return o.duration=s,o.stagger=o.stagger||a,o.onComplete=c,o.onCompleteParams=u,o.parent=this,new Rn(i,o,cr(this,l)),this},t.staggerFrom=function(i,s,o,a,l,c,u){return o.runBackwards=1,Tl(o).immediateRender=Ui(o.immediateRender),this.staggerTo(i,s,o,a,l,c,u)},t.staggerFromTo=function(i,s,o,a,l,c,u,h){return a.startAt=o,Tl(a).immediateRender=Ui(a.immediateRender),this.staggerTo(i,s,a,l,c,u,h)},t.render=function(i,s,o){var a=this._time,l=this._dirty?this.totalDuration():this._tDur,c=this._dur,u=i<=0?0:gn(i),h=this._zTime<0!=i<0&&(this._initted||!c),d,f,m,v,p,g,_,x,y,T,A,b;if(this!==vn&&u>l&&i>=0&&(u=l),u!==this._tTime||o||h){if(a!==this._time&&c&&(u+=this._time-a,i+=this._time-a),d=u,y=this._start,x=this._ts,g=!x,h&&(c||(a=this._zTime),(i||!s)&&(this._zTime=i)),this._repeat){if(A=this._yoyo,p=c+this._rDelay,this._repeat<-1&&i<0)return this.totalTime(p*100+i,s,o);if(d=gn(u%p),u===l?(v=this._repeat,d=c):(T=gn(u/p),v=~~T,v&&v===T&&(d=c,v--),d>c&&(d=c)),T=Ra(this._tTime,p),!a&&this._tTime&&T!==v&&this._tTime-T*p-this._dur<=0&&(T=v),A&&v&1&&(d=c-d,b=1),v!==T&&!this._lock){var L=A&&T&1,S=L===(A&&v&1);if(v<T&&(L=!L),a=L?0:u%c?c:u,this._lock=1,this.render(a||(b?0:gn(v*p)),s,!c)._lock=0,this._tTime=u,!s&&this.parent&&tr(this,"onRepeat"),this.vars.repeatRefresh&&!b&&(this.invalidate()._lock=1,T=v),a&&a!==this._time||g!==!this._ts||this.vars.onRepeat&&!this.parent&&!this._act)return this;if(c=this._dur,l=this._tDur,S&&(this._lock=2,a=L?c:-1e-4,this.render(a,!0),this.vars.repeatRefresh&&!b&&this.invalidate()),this._lock=0,!this._ts&&!g)return this}}if(this._hasPause&&!this._forcing&&this._lock<2&&(_=F_(this,gn(a),gn(d)),_&&(u-=d-(d=_._start))),this._tTime=u,this._time=d,this._act=!!x,this._initted||(this._onUpdate=this.vars.onUpdate,this._initted=1,this._zTime=i,a=0),!a&&u&&c&&!s&&!T&&(tr(this,"onStart"),this._tTime!==u))return this;if(d>=a&&i>=0)for(f=this._first;f;){if(m=f._next,(f._act||d>=f._start)&&f._ts&&_!==f){if(f.parent!==this)return this.render(i,s,o);if(f.render(f._ts>0?(d-f._start)*f._ts:(f._dirty?f.totalDuration():f._tDur)+(d-f._start)*f._ts,s,o),d!==this._time||!this._ts&&!g){_=0,m&&(u+=this._zTime=-en);break}}f=m}else{f=this._last;for(var M=i<0?i:d;f;){if(m=f._prev,(f._act||M<=f._end)&&f._ts&&_!==f){if(f.parent!==this)return this.render(i,s,o);if(f.render(f._ts>0?(M-f._start)*f._ts:(f._dirty?f.totalDuration():f._tDur)+(M-f._start)*f._ts,s,o||ni&&Wf(f)),d!==this._time||!this._ts&&!g){_=0,m&&(u+=this._zTime=M?-en:en);break}}f=m}}if(_&&!s&&(this.pause(),_.render(d>=a?0:-en)._zTime=d>=a?1:-1,this._ts))return this._start=y,ah(this),this.render(i,s,o);this._onUpdate&&!s&&tr(this,"onUpdate",!0),(u===l&&this._tTime>=this.totalDuration()||!u&&a)&&(y===this._start||Math.abs(x)!==Math.abs(this._ts))&&(this._lock||((i||!c)&&(u===l&&this._ts>0||!u&&this._ts<0)&&Fs(this,1),!s&&!(i<0&&!a)&&(u||a||!l)&&(tr(this,u===l&&i>=0?"onComplete":"onReverseComplete",!0),this._prom&&!(u<l&&this.timeScale()>0)&&this._prom())))}return this},t.add=function(i,s){var o=this;if(hs(s)||(s=cr(this,s,i)),!(i instanceof Gl)){if(mi(i))return i.forEach(function(a){return o.add(a,s)}),this;if(qn(i))return this.addLabel(i,s);if(Mn(i))i=Rn.delayedCall(0,i);else return this}return this!==i?Fr(this,i,s):this},t.getChildren=function(i,s,o,a){i===void 0&&(i=!0),s===void 0&&(s=!0),o===void 0&&(o=!0),a===void 0&&(a=-gr);for(var l=[],c=this._first;c;)c._start>=a&&(c instanceof Rn?s&&l.push(c):(o&&l.push(c),i&&l.push.apply(l,c.getChildren(!0,s,o)))),c=c._next;return l},t.getById=function(i){for(var s=this.getChildren(1,1,1),o=s.length;o--;)if(s[o].vars.id===i)return s[o]},t.remove=function(i){return qn(i)?this.removeLabel(i):Mn(i)?this.killTweensOf(i):(i.parent===this&&oh(this,i),i===this._recent&&(this._recent=this._last),Mo(this))},t.totalTime=function(i,s){return arguments.length?(this._forcing=1,!this._dp&&this._ts&&(this._start=gn(er.time-(this._ts>0?i/this._ts:(this.totalDuration()-i)/-this._ts))),r.prototype.totalTime.call(this,i,s),this._forcing=0,this):this._tTime},t.addLabel=function(i,s){return this.labels[i]=cr(this,s),this},t.removeLabel=function(i){return delete this.labels[i],this},t.addPause=function(i,s,o){var a=Rn.delayedCall(0,s||Hl,o);return a.data="isPause",this._hasPause=1,Fr(this,a,cr(this,i))},t.removePause=function(i){var s=this._first;for(i=cr(this,i);s;)s._start===i&&s.data==="isPause"&&Fs(s),s=s._next},t.killTweensOf=function(i,s,o){for(var a=this.getTweensOf(i,o),l=a.length;l--;)ws!==a[l]&&a[l].kill(i,s);return this},t.getTweensOf=function(i,s){for(var o=[],a=vr(i),l=this._first,c=hs(s),u;l;)l instanceof Rn?R_(l._targets,a)&&(c?(!ws||l._initted&&l._ts)&&l.globalTime(0)<=s&&l.globalTime(l.totalDuration())>s:!s||l.isActive())&&o.push(l):(u=l.getTweensOf(a,s)).length&&o.push.apply(o,u),l=l._next;return o},t.tweenTo=function(i,s){s=s||{};var o=this,a=cr(o,i),l=s,c=l.startAt,u=l.onStart,h=l.onStartParams,d=l.immediateRender,f,m=Rn.to(o,or({ease:s.ease||"none",lazy:!1,immediateRender:!1,time:a,overwrite:"auto",duration:s.duration||Math.abs((a-(c&&"time"in c?c.time:o._time))/o.timeScale())||en,onStart:function(){if(o.pause(),!f){var p=s.duration||Math.abs((a-(c&&"time"in c?c.time:o._time))/o.timeScale());m._dur!==p&&Pa(m,p,0,1).render(m._time,!0,!0),f=1}u&&u.apply(m,h||[])}},s));return d?m.render(0):m},t.tweenFromTo=function(i,s,o){return this.tweenTo(s,or({startAt:{time:cr(this,i)}},o))},t.recent=function(){return this._recent},t.nextLabel=function(i){return i===void 0&&(i=this._time),Fp(this,cr(this,i))},t.previousLabel=function(i){return i===void 0&&(i=this._time),Fp(this,cr(this,i),1)},t.currentLabel=function(i){return arguments.length?this.seek(i,!0):this.previousLabel(this._time+en)},t.shiftChildren=function(i,s,o){o===void 0&&(o=0);var a=this._first,l=this.labels,c;for(i=gn(i);a;)a._start>=o&&(a._start+=i,a._end+=i),a=a._next;if(s)for(c in l)l[c]>=o&&(l[c]+=i);return Mo(this)},t.invalidate=function(i){var s=this._first;for(this._lock=0;s;)s.invalidate(i),s=s._next;return r.prototype.invalidate.call(this,i)},t.clear=function(i){i===void 0&&(i=!0);for(var s=this._first,o;s;)o=s._next,this.remove(s),s=o;return this._dp&&(this._time=this._tTime=this._pTime=0),i&&(this.labels={}),Mo(this)},t.totalDuration=function(i){var s=0,o=this,a=o._last,l=gr,c,u,h;if(arguments.length)return o.timeScale((o._repeat<0?o.duration():o.totalDuration())/(o.reversed()?-i:i));if(o._dirty){for(h=o.parent;a;)c=a._prev,a._dirty&&a.totalDuration(),u=a._start,u>l&&o._sort&&a._ts&&!o._lock?(o._lock=1,Fr(o,a,u-a._delay,1)._lock=0):l=u,u<0&&a._ts&&(s-=u,(!h&&!o._dp||h&&h.smoothChildTiming)&&(o._start+=gn(u/o._ts),o._time-=u,o._tTime-=u),o.shiftChildren(-u,!1,-1/0),l=0),a._end>s&&a._ts&&(s=a._end),a=c;Pa(o,o===vn&&o._time>s?o._time:s,1,1),o._dirty=0}return o._tDur},e.updateRoot=function(i){if(vn._ts&&(K0(vn,Iu(i,vn)),q0=er.frame),er.frame>=Lp){Lp+=ir.autoSleep||120;var s=vn._first;if((!s||!s._ts)&&ir.autoSleep&&er._listeners.length<2){for(;s&&!s._ts;)s=s._next;s||er.sleep()}}},e})(Gl);or(Ni.prototype,{_lock:0,_hasPause:0,_forcing:0});var Q_=function(e,t,n,i,s,o,a){var l=new Oi(this._pt,e,t,0,1,Mg,null,s),c=0,u=0,h,d,f,m,v,p,g,_;for(l.b=n,l.e=i,n+="",i+="",(g=~i.indexOf("random("))&&(i=zl(i)),o&&(_=[n,i],o(_,e,t),n=_[0],i=_[1]),d=n.match(mh)||[];h=mh.exec(i);)m=h[0],v=i.substring(c,h.index),f?f=(f+1)%5:v.substr(-5)==="rgba("&&(f=1),m!==d[u++]&&(p=parseFloat(d[u-1])||0,l._pt={_next:l._pt,p:v||u===1?v:",",s:p,c:m.charAt(1)==="="?ga(p,m)-p:parseFloat(m)-p,m:f&&f<4?Math.round:0},c=mh.lastIndex);return l.c=c<i.length?i.substring(c,i.length):"",l.fp=a,(V0.test(i)||g)&&(l.e=0),this._pt=l,l},Gf=function(e,t,n,i,s,o,a,l,c,u){Mn(i)&&(i=i(s||0,e,o));var h=e[t],d=n!=="get"?n:Mn(h)?c?e[t.indexOf("set")||!Mn(e["get"+t.substr(3)])?t:"get"+t.substr(3)](c):e[t]():h,f=Mn(h)?c?rx:xg:Xf,m;if(qn(i)&&(~i.indexOf("random(")&&(i=zl(i)),i.charAt(1)==="="&&(m=ga(d,i)+(fi(d)||0),(m||m===0)&&(i=m))),!u||d!==i||xd)return!isNaN(d*i)&&i!==""?(m=new Oi(this._pt,e,t,+d||0,i-(d||0),typeof h=="boolean"?ox:yg,0,f),c&&(m.fp=c),a&&m.modifier(a,this,e),this._pt=m):(!h&&!(t in e)&&Bf(t,i),Q_.call(this,e,t,d,i,f,l||ir.stringFilter,c))},ex=function(e,t,n,i,s){if(Mn(e)&&(e=Al(e,s,t,n,i)),!Vr(e)||e.style&&e.nodeType||mi(e)||W0(e))return qn(e)?Al(e,s,t,n,i):e;var o={},a;for(a in e)o[a]=Al(e[a],s,t,n,i);return o},vg=function(e,t,n,i,s,o){var a,l,c,u;if(Ki[e]&&(a=new Ki[e]).init(s,a.rawVars?t[e]:ex(t[e],i,s,o,n),n,i,o)!==!1&&(n._pt=l=new Oi(n._pt,s,e,0,1,a.render,a,0,a.priority),n!==fa))for(c=n._ptLookup[n._targets.indexOf(s)],u=a._props.length;u--;)c[a._props[u]]=l;return a},ws,xd,Vf=function r(e,t,n){var i=e.vars,s=i.ease,o=i.startAt,a=i.immediateRender,l=i.lazy,c=i.onUpdate,u=i.runBackwards,h=i.yoyoEase,d=i.keyframes,f=i.autoRevert,m=e._dur,v=e._startAt,p=e._targets,g=e.parent,_=g&&g.data==="nested"?g.vars.targets:p,x=e._overwrite==="auto"&&!Df,y=e.timeline,T=i.easeReverse||h,A,b,L,S,M,R,U,H,F,Y,D,G,N;if(y&&(!d||!s)&&(s="none"),e._ease=So(s,Bl.ease),e._rEase=T&&(So(T)||e._ease),e._from=!y&&!!i.runBackwards,e._from&&(e.ratio=1),!y||d&&!i.stagger){if(H=p[0]?yo(p[0]).harness:0,G=H&&i[H.prop],A=Lu(i,Of),v&&(v._zTime<0&&v.progress(1),t<0&&u&&a&&!f?v.render(-1,!0):v.revert(u&&m?hu:A_),v._lazy=0),o){if(Fs(e._startAt=Rn.set(p,or({data:"isStart",overwrite:!1,parent:g,immediateRender:!0,lazy:!v&&Ui(l),startAt:null,delay:0,onUpdate:c&&function(){return tr(e,"onUpdate")},stagger:0},o))),e._startAt._dp=0,e._startAt._sat=e,t<0&&(ni||!a&&!f)&&e._startAt.revert(hu),a&&m&&t<=0&&n<=0){t&&(e._zTime=t);return}}else if(u&&m&&!v){if(t&&(a=!1),L=or({overwrite:!1,data:"isFromStart",lazy:a&&!v&&Ui(l),immediateRender:a,stagger:0,parent:g},A),G&&(L[H.prop]=G),Fs(e._startAt=Rn.set(p,L)),e._startAt._dp=0,e._startAt._sat=e,t<0&&(ni?e._startAt.revert(hu):e._startAt.render(-1,!0)),e._zTime=t,!a)r(e._startAt,en,en);else if(!t)return}for(e._pt=e._ptCache=0,l=m&&Ui(l)||l&&!m,b=0;b<p.length;b++){if(M=p[b],U=M._gsap||zf(p)[b]._gsap,e._ptLookup[b]=Y={},pd[U.id]&&Ps.length&&ku(),D=_===p?b:_.indexOf(M),H&&(F=new H).init(M,G||A,e,D,_)!==!1&&(e._pt=S=new Oi(e._pt,M,F.name,0,1,F.render,F,0,F.priority),F._props.forEach(function(ie){Y[ie]=S}),F.priority&&(R=1)),!H||G)for(L in A)Ki[L]&&(F=vg(L,A,e,D,M,_))?F.priority&&(R=1):Y[L]=S=Gf.call(e,M,L,"get",A[L],D,_,0,i.stringFilter);e._op&&e._op[b]&&e.kill(M,e._op[b]),x&&e._pt&&(ws=e,vn.killTweensOf(M,Y,e.globalTime(t)),N=!e.parent,ws=0),e._pt&&l&&(pd[U.id]=1)}R&&Sg(e),e._onInit&&e._onInit(e)}e._onUpdate=c,e._initted=(!e._op||e._pt)&&!N,d&&t<=0&&y.render(gr,!0,!0)},tx=function(e,t,n,i,s,o,a,l){var c=(e._pt&&e._ptCache||(e._ptCache={}))[t],u,h,d,f;if(!c)for(c=e._ptCache[t]=[],d=e._ptLookup,f=e._targets.length;f--;){if(u=d[f][t],u&&u.d&&u.d._pt)for(u=u.d._pt;u&&u.p!==t&&u.fp!==t;)u=u._next;if(!u)return xd=1,e.vars[t]="+=0",Vf(e,a),xd=0,l?Ol(t+" not eligible for reset. Try splitting into individual properties"):1;c.push(u)}for(f=c.length;f--;)h=c[f],u=h._pt||h,u.s=(i||i===0)&&!s?i:u.s+(i||0)+o*u.c,u.c=n-u.s,h.e&&(h.e=Tn(n)+fi(h.e)),h.b&&(h.b=u.s+fi(h.b))},nx=function(e,t){var n=e[0]?yo(e[0]).harness:0,i=n&&n.aliases,s,o,a,l;if(!i)return t;s=Ca({},t);for(o in i)if(o in s)for(l=i[o].split(","),a=l.length;a--;)s[l[a]]=s[o];return s},ix=function(e,t,n,i){var s=t.ease||i||"power1.inOut",o,a;if(mi(t))a=n[e]||(n[e]=[]),t.forEach(function(l,c){return a.push({t:c/(t.length-1)*100,v:l,e:s})});else for(o in t)a=n[o]||(n[o]=[]),o==="ease"||a.push({t:parseFloat(e),v:t[o],e:s})},Al=function(e,t,n,i,s){return Mn(e)?e.call(t,n,i,s):qn(e)&&~e.indexOf("random(")?zl(e):e},Nu=Hf+"repeat,repeatDelay,yoyo,repeatRefresh,yoyoEase,easeReverse,autoRevert",_g={};Bi(Nu+",id,stagger,delay,duration,paused,scrollTrigger",function(r){return _g[r]=1});Nu=Nu.split(",");var Rn=(function(r){H0(e,r);function e(n,i,s,o){var a;typeof i=="number"&&(s.duration=i,i=s,s=null),a=r.call(this,o?i:Tl(i))||this;var l=a.vars,c=l.duration,u=l.delay,h=l.immediateRender,d=l.stagger,f=l.overwrite,m=l.keyframes,v=l.defaults,p=l.scrollTrigger,g=i.parent||vn,_=(mi(n)||W0(n)?hs(n[0]):"length"in i)?[n]:vr(n),x,y,T,A,b,L,S,M;if(a._targets=_.length?zf(_):Ol("GSAP target "+n+" not found. https://gsap.com",!ir.nullTargetWarn)||[],a._ptLookup=[],a._overwrite=f,m||d||cc(c)||cc(u)){i=a.vars;var R=i.easeReverse||i.yoyoEase;if(x=a.timeline=new Ni({data:"nested",defaults:v||{},targets:g&&g.data==="nested"?g.vars.targets:_}),x.kill(),x.parent=x._dp=Qr(a),x._start=0,d||cc(c)||cc(u)){if(A=_.length,S=d&&sg(d),Vr(d))for(b in d)~Nu.indexOf(b)&&(M||(M={}),M[b]=d[b]);for(y=0;y<A;y++)T=Lu(i,_g),T.stagger=0,R&&(T.easeReverse=R),M&&Ca(T,M),L=_[y],T.duration=+Al(c,Qr(a),y,L,_),T.delay=(+Al(u,Qr(a),y,L,_)||0)-a._delay,!d&&A===1&&T.delay&&(a._delay=u=T.delay,a._start+=u,T.delay=0),x.to(L,T,S?S(y,L,_):0),x._ease=Nt.none;x.duration()?c=u=0:a.timeline=0}else if(m){Tl(or(x.vars.defaults,{ease:"none"})),x._ease=So(m.ease||i.ease||"none");var U=0,H,F,Y;if(mi(m))m.forEach(function(D){return x.to(_,D,">")}),x.duration();else{T={};for(b in m)b==="ease"||b==="easeEach"||ix(b,m[b],T,m.easeEach);for(b in T)for(H=T[b].sort(function(D,G){return D.t-G.t}),U=0,y=0;y<H.length;y++)F=H[y],Y={ease:F.e,duration:(F.t-(y?H[y-1].t:0))/100*c},Y[b]=F.v,x.to(_,Y,U),U+=Y.duration;x.duration()<c&&x.to({},{duration:c-x.duration()})}}c||a.duration(c=x.duration())}else a.timeline=0;return f===!0&&!Df&&(ws=Qr(a),vn.killTweensOf(_),ws=0),Fr(g,Qr(a),s),i.reversed&&a.reverse(),i.paused&&a.paused(!0),(h||!c&&!m&&a._start===gn(g._time)&&Ui(h)&&I_(Qr(a))&&g.data!=="nested")&&(a._tTime=-en,a.render(Math.max(0,-u)||0)),p&&tg(Qr(a),p),a}var t=e.prototype;return t.render=function(i,s,o){var a=this._time,l=this._tDur,c=this._dur,u=i<0,h=i>l-en&&!u?l:i<en?0:i,d,f,m,v,p,g,_,x;if(!c)N_(this,i,s,o);else if(h!==this._tTime||!i||o||!this._initted&&this._tTime||this._startAt&&this._zTime<0!==u||this._lazy){if(d=h,x=this.timeline,this._repeat){if(v=c+this._rDelay,this._repeat<-1&&u)return this.totalTime(v*100+i,s,o);if(d=gn(h%v),h===l?(m=this._repeat,d=c):(p=gn(h/v),m=~~p,m&&m===p?(d=c,m--):d>c&&(d=c)),g=this._yoyo&&m&1,g&&(d=c-d),p=Ra(this._tTime,v),d===a&&!o&&this._initted&&m===p)return this._tTime=h,this;m!==p&&this.vars.repeatRefresh&&!g&&!this._lock&&d!==v&&this._initted&&(this._lock=o=1,this.render(gn(v*m),!0).invalidate()._lock=0)}if(!this._initted){if(ng(this,u?i:d,o,s,h))return this._tTime=0,this;if(a!==this._time&&!(o&&this.vars.repeatRefresh&&m!==p))return this;if(c!==this._dur)return this.render(i,s,o)}if(this._rEase){var y=d<a;if(y!==this._inv){var T=y?a:c-a;this._inv=y,this._from&&(this.ratio=1-this.ratio),this._invRatio=this.ratio,this._invTime=a,this._invRecip=T?(y?-1:1)/T:0,this._invScale=y?-this.ratio:1-this.ratio,this._invEase=y?this._rEase:this._ease}this.ratio=_=this._invRatio+this._invScale*this._invEase((d-this._invTime)*this._invRecip)}else this.ratio=_=this._ease(d/c);if(this._from&&(this.ratio=_=1-_),this._tTime=h,this._time=d,!this._act&&this._ts&&(this._act=1,this._lazy=0),!a&&h&&!s&&!p&&(tr(this,"onStart"),this._tTime!==h))return this;for(f=this._pt;f;)f.r(_,f.d),f=f._next;x&&x.render(i<0?i:x._dur*x._ease(d/this._dur),s,o)||this._startAt&&(this._zTime=i),this._onUpdate&&!s&&(u&&md(this,i,s,o),tr(this,"onUpdate")),this._repeat&&m!==p&&this.vars.onRepeat&&!s&&this.parent&&tr(this,"onRepeat"),(h===this._tDur||!h)&&this._tTime===h&&(u&&!this._onUpdate&&md(this,i,!0,!0),(i||!c)&&(h===this._tDur&&this._ts>0||!h&&this._ts<0)&&Fs(this,1),!s&&!(u&&!a)&&(h||a||g)&&(tr(this,h===l?"onComplete":"onReverseComplete",!0),this._prom&&!(h<l&&this.timeScale()>0)&&this._prom()))}return this},t.targets=function(){return this._targets},t.invalidate=function(i){return(!i||!this.vars.runBackwards)&&(this._startAt=0),this._pt=this._op=this._onUpdate=this._lazy=this.ratio=0,this._ptLookup=[],this.timeline&&this.timeline.invalidate(i),r.prototype.invalidate.call(this,i)},t.resetTo=function(i,s,o,a,l){Wl||er.wake(),this._ts||this.play();var c=Math.min(this._dur,(this._dp._time-this._start)*this._ts),u;return this._initted||Vf(this,c),u=this._ease(c/this._dur),tx(this,i,s,o,a,u,c,l)?this.resetTo(i,s,o,a,1):(lh(this,0),this.parent||Q0(this._dp,this,"_first","_last",this._dp._sort?"_start":0),this.render(0))},t.kill=function(i,s){if(s===void 0&&(s="all"),!i&&(!s||s==="all"))return this._lazy=this._pt=0,this.parent?fl(this):this.scrollTrigger&&this.scrollTrigger.kill(!!ni),this;if(this.timeline){var o=this.timeline.totalDuration();return this.timeline.killTweensOf(i,s,ws&&ws.vars.overwrite!==!0)._first||fl(this),this.parent&&o!==this.timeline.totalDuration()&&Pa(this,this._dur*this.timeline._tDur/o,0,1),this}var a=this._targets,l=i?vr(i):a,c=this._ptLookup,u=this._pt,h,d,f,m,v,p,g;if((!s||s==="all")&&k_(a,l))return s==="all"&&(this._pt=0),fl(this);for(h=this._op=this._op||[],s!=="all"&&(qn(s)&&(v={},Bi(s,function(_){return v[_]=1}),s=v),s=nx(a,s)),g=a.length;g--;)if(~l.indexOf(a[g])){d=c[g],s==="all"?(h[g]=s,m=d,f={}):(f=h[g]=h[g]||{},m=s);for(v in m)p=d&&d[v],p&&((!("kill"in p.d)||p.d.kill(v)===!0)&&oh(this,p,"_pt"),delete d[v]),f!=="all"&&(f[v]=1)}return this._initted&&!this._pt&&u&&fl(this),this},e.to=function(i,s){return new e(i,s,arguments[2])},e.from=function(i,s){return El(1,arguments)},e.delayedCall=function(i,s,o,a){return new e(s,0,{immediateRender:!1,lazy:!1,overwrite:!1,delay:i,onComplete:s,onReverseComplete:s,onCompleteParams:o,onReverseCompleteParams:o,callbackScope:a})},e.fromTo=function(i,s,o){return El(2,arguments)},e.set=function(i,s){return s.duration=0,s.repeatDelay||(s.repeat=0),new e(i,s)},e.killTweensOf=function(i,s,o){return vn.killTweensOf(i,s,o)},e})(Gl);or(Rn.prototype,{_targets:[],_lazy:0,_startAt:0,_op:0,_onInit:0});Bi("staggerTo,staggerFrom,staggerFromTo",function(r){Rn[r]=function(){var e=new Ni,t=gd.call(arguments,0);return t.splice(r==="staggerFromTo"?5:4,0,0),e[r].apply(e,t)}});var Xf=function(e,t,n){return e[t]=n},xg=function(e,t,n){return e[t](n)},rx=function(e,t,n,i){return e[t](i.fp,n)},sx=function(e,t,n){return e.setAttribute(t,n)},Yf=function(e,t){return Mn(e[t])?xg:Nf(e[t])&&e.setAttribute?sx:Xf},yg=function(e,t){return t.set(t.t,t.p,Math.round((t.s+t.c*e)*1e6)/1e6,t)},ox=function(e,t){return t.set(t.t,t.p,!!(t.s+t.c*e),t)},Mg=function(e,t){var n=t._pt,i="";if(!e&&t.b)i=t.b;else if(e===1&&t.e)i=t.e;else{for(;n;)i=n.p+(n.m?n.m(n.s+n.c*e):Math.round((n.s+n.c*e)*1e4)/1e4)+i,n=n._next;i+=t.c}t.set(t.t,t.p,i,t)},$f=function(e,t){for(var n=t._pt;n;)n.r(e,n.d),n=n._next},ax=function(e,t,n,i){for(var s=this._pt,o;s;)o=s._next,s.p===i&&s.modifier(e,t,n),s=o},lx=function(e){for(var t=this._pt,n,i;t;)i=t._next,t.p===e&&!t.op||t.op===e?oh(this,t,"_pt"):t.dep||(n=1),t=i;return!n},cx=function(e,t,n,i){i.mSet(e,t,i.m.call(i.tween,n,i.mt),i)},Sg=function(e){for(var t=e._pt,n,i,s,o;t;){for(n=t._next,i=s;i&&i.pr>t.pr;)i=i._next;(t._prev=i?i._prev:o)?t._prev._next=t:s=t,(t._next=i)?i._prev=t:o=t,t=n}e._pt=s},Oi=(function(){function r(t,n,i,s,o,a,l,c,u){this.t=n,this.s=s,this.c=o,this.p=i,this.r=a||yg,this.d=l||this,this.set=c||Xf,this.pr=u||0,this._next=t,t&&(t._prev=this)}var e=r.prototype;return e.modifier=function(n,i,s){this.mSet=this.mSet||this.set,this.set=cx,this.m=n,this.mt=s,this.tween=i},r})();Bi(Hf+"parent,duration,ease,delay,overwrite,runBackwards,startAt,yoyo,immediateRender,repeat,repeatDelay,data,paused,reversed,lazy,callbackScope,stringFilter,id,yoyoEase,stagger,inherit,repeatRefresh,keyframes,autoRevert,scrollTrigger,easeReverse",function(r){return Of[r]=1});sr.TweenMax=sr.TweenLite=Rn;sr.TimelineLite=sr.TimelineMax=Ni;vn=new Ni({sortChildren:!1,defaults:Bl,autoRemoveChildren:!0,id:"root",smoothChildTiming:!0});ir.stringFilter=pg;var bo=[],fu={},ux=[],Bp=0,hx=0,yh=function(e){return(fu[e]||ux).map(function(t){return t()})},Vl=function(){var e=Date.now(),t=[];e-Bp>2&&(yh("matchMediaInit"),bo.forEach(function(n){var i=n.queries,s=n.conditions,o,a,l,c;for(a in i)o=Lr.matchMedia(i[a]).matches,o&&(l=1),o!==s[a]&&(s[a]=o,c=1);c&&(n.revert(),l&&t.push(n))}),yh("matchMediaRevert"),t.forEach(function(n){return n.onMatch(n,function(i){return n.add(null,i)})}),Bp=e,yh("matchMedia"))},bg=(function(){function r(t,n){this.selector=n&&vd(n),this.data=[],this._r=[],this.isReverted=!1,this.id=hx++,t&&this.add(t)}var e=r.prototype;return e.add=function(n,i,s){Mn(n)&&(s=i,i=n,n=Mn);var o=this,a=function(){var c=hn,u=o.selector,h;return c&&c!==o&&c.data.push(o),s&&(o.selector=vd(s)),hn=o,h=i.apply(o,arguments),Mn(h)&&o._r.push(h),hn=c,o.selector=u,o.isReverted=!1,h};return o.last=a,n===Mn?a(o,function(l){return o.add(null,l)}):n?o[n]=a:a},e.ignore=function(n){var i=hn;hn=null,n(this),hn=i},e.getTweens=function(){var n=[];return this.data.forEach(function(i){return i instanceof r?n.push.apply(n,i.getTweens()):i instanceof Rn&&!(i.parent&&i.parent.data==="nested")&&n.push(i)}),n},e.clear=function(){this._r.length=this.data.length=0},e.kill=function(n,i){var s=this;if(n?(function(){for(var a=s.getTweens(),l=s.data.length,c;l--;)c=s.data[l],c.data==="isFlip"&&(c.revert(),c.getChildren(!0,!0,!1).forEach(function(u){return a.splice(a.indexOf(u),1)}));for(a.map(function(u){return{g:u._dur||u._delay||u._sat&&!u._sat.vars.immediateRender?u.globalTime(0):-1/0,t:u}}).sort(function(u,h){return h.g-u.g||-1/0}).forEach(function(u){return u.t.revert(n)}),l=s.data.length;l--;)c=s.data[l],c instanceof Ni?c.data!=="nested"&&(c.scrollTrigger&&c.scrollTrigger.revert(),c.kill()):!(c instanceof Rn)&&c.revert&&c.revert(n);s._r.forEach(function(u){return u(n,s)}),s.isReverted=!0})():this.data.forEach(function(a){return a.kill&&a.kill()}),this.clear(),i){for(var o=bo.length;o--;)bo[o].id===this.id&&bo.splice(o,1);this._mqs&&this._mqs.forEach(function(a){return a.removeListener?a.removeListener(Vl):a.removeEventListener("change",Vl)}),this._mqs=null}},e.revert=function(n){this.kill(n||{})},r})(),dx=(function(){function r(t){this.contexts=[],this.scope=t,hn&&hn.data.push(this)}var e=r.prototype;return e.add=function(n,i,s){Vr(n)||(n={matches:n});var o=new bg(0,s||this.scope),a=o.conditions={},l,c,u;hn&&!o.selector&&(o.selector=hn.selector),this.contexts.push(o),i=o.add("onMatch",i),o.queries=n;for(c in n)c==="all"?u=1:(l=Lr.matchMedia(n[c]),l&&(bo.indexOf(o)<0&&bo.push(o),(a[c]=l.matches)&&(u=1),l.addListener?l.addListener(Vl):l.addEventListener("change",Vl),(o._mqs||(o._mqs=[])).push(l)));return u&&i(o,function(h){return o.add(null,h)}),this},e.revert=function(n){this.kill(n||{})},e.kill=function(n){this.contexts.forEach(function(i){return i.kill(n,!0)})},r})(),Fu={registerPlugin:function(){for(var e=arguments.length,t=new Array(e),n=0;n<e;n++)t[n]=arguments[n];t.forEach(function(i){return hg(i)})},timeline:function(e){return new Ni(e)},getTweensOf:function(e,t){return vn.getTweensOf(e,t)},getProperty:function(e,t,n,i){qn(e)&&(e=vr(e)[0]);var s=yo(e||{}).get,o=n?J0:Z0;return n==="native"&&(n=""),e&&(t?o((Ki[t]&&Ki[t].get||s)(e,t,n,i)):function(a,l,c){return o((Ki[a]&&Ki[a].get||s)(e,a,l,c))})},quickSetter:function(e,t,n){if(e=vr(e),e.length>1){var i=e.map(function(u){return Wi.quickSetter(u,t,n)}),s=i.length;return function(u){for(var h=s;h--;)i[h](u)}}e=e[0]||{};var o=Ki[t],a=yo(e),l=a.harness&&(a.harness.aliases||{})[t]||t,c=o?function(u){var h=new o;fa._pt=0,h.init(e,n?u+n:u,fa,0,[e]),h.render(1,h),fa._pt&&$f(1,fa)}:a.set(e,l);return o?c:function(u){return c(e,l,n?u+n:u,a,1)}},quickTo:function(e,t,n){var i,s=Wi.to(e,or((i={},i[t]="+=0.1",i.paused=!0,i.stagger=0,i),n||{})),o=function(l,c,u){return s.resetTo(t,l,c,u)};return o.tween=s,o},isTweening:function(e){return vn.getTweensOf(e,!0).length>0},defaults:function(e){return e&&e.ease&&(e.ease=So(e.ease,Bl.ease)),Ip(Bl,e||{})},config:function(e){return Ip(ir,e||{})},registerEffect:function(e){var t=e.name,n=e.effect,i=e.plugins,s=e.defaults,o=e.extendTimeline;(i||"").split(",").forEach(function(a){return a&&!Ki[a]&&!sr[a]&&Ol(t+" effect requires "+a+" plugin.")}),gh[t]=function(a,l,c){return n(vr(a),or(l||{},s),c)},o&&(Ni.prototype[t]=function(a,l,c){return this.add(gh[t](a,Vr(l)?l:(c=l)&&{},this),c)})},registerEase:function(e,t){Nt[e]=So(t)},parseEase:function(e,t){return arguments.length?So(e,t):Nt},getById:function(e){return vn.getById(e)},exportRoot:function(e,t){e===void 0&&(e={});var n=new Ni(e),i,s;for(n.smoothChildTiming=Ui(e.smoothChildTiming),vn.remove(n),n._dp=0,n._time=n._tTime=vn._time,i=vn._first;i;)s=i._next,(t||!(!i._dur&&i instanceof Rn&&i.vars.onComplete===i._targets[0]))&&Fr(n,i,i._start-i._delay),i=s;return Fr(vn,n,0),n},context:function(e,t){return e?new bg(e,t):hn},matchMedia:function(e){return new dx(e)},matchMediaRefresh:function(){return bo.forEach(function(e){var t=e.conditions,n,i;for(i in t)t[i]&&(t[i]=!1,n=1);n&&e.revert()})||Vl()},addEventListener:function(e,t){var n=fu[e]||(fu[e]=[]);~n.indexOf(t)||n.push(t)},removeEventListener:function(e,t){var n=fu[e],i=n&&n.indexOf(t);i>=0&&n.splice(i,1)},utils:{wrap:G_,wrapYoyo:V_,distribute:sg,random:ag,snap:og,normalize:W_,getUnit:fi,clamp:B_,splitColor:dg,toArray:vr,selector:vd,mapRange:cg,pipe:H_,unitize:z_,interpolate:X_,shuffle:rg},install:Y0,effects:gh,ticker:er,updateRoot:Ni.updateRoot,plugins:Ki,globalTimeline:vn,core:{PropTween:Oi,globals:$0,Tween:Rn,Timeline:Ni,Animation:Gl,getCache:yo,_removeLinkedListItem:oh,reverting:function(){return ni},context:function(e){return e&&hn&&(hn.data.push(e),e._ctx=hn),hn},suppressOverwrites:function(e){return Df=e}}};Bi("to,from,fromTo,delayedCall,set,killTweensOf",function(r){return Fu[r]=Rn[r]});er.add(Ni.updateRoot);fa=Fu.to({},{duration:0});var fx=function(e,t){for(var n=e._pt;n&&n.p!==t&&n.op!==t&&n.fp!==t;)n=n._next;return n},px=function(e,t){var n=e._targets,i,s,o;for(i in t)for(s=n.length;s--;)o=e._ptLookup[s][i],o&&(o=o.d)&&(o._pt&&(o=fx(o,i)),o&&o.modifier&&o.modifier(t[i],e,n[s],i))},Mh=function(e,t){return{name:e,headless:1,rawVars:1,init:function(i,s,o){o._onInit=function(a){var l,c;if(qn(s)&&(l={},Bi(s,function(u){return l[u]=1}),s=l),t){l={};for(c in s)l[c]=t(s[c]);s=l}px(a,s)}}}},Wi=Fu.registerPlugin({name:"attr",init:function(e,t,n,i,s){var o,a,l;this.tween=n;for(o in t)l=e.getAttribute(o)||"",a=this.add(e,"setAttribute",(l||0)+"",t[o],i,s,0,0,o),a.op=o,a.b=l,this._props.push(o)},render:function(e,t){for(var n=t._pt;n;)ni?n.set(n.t,n.p,n.b,n):n.r(e,n.d),n=n._next}},{name:"endArray",headless:1,init:function(e,t){for(var n=t.length;n--;)this.add(e,n,e[n]||0,t[n],0,0,0,0,0,1)}},Mh("roundProps",_d),Mh("modifiers"),Mh("snap",og))||Fu;Rn.version=Ni.version=Wi.version="3.15.1";X0=1;Ff()&&ka();Nt.Power0;Nt.Power1;Nt.Power2;Nt.Power3;Nt.Power4;Nt.Linear;Nt.Quad;Nt.Cubic;Nt.Quart;Nt.Quint;Nt.Strong;Nt.Elastic;Nt.Back;Nt.SteppedEase;Nt.Bounce;Nt.Sine;Nt.Expo;Nt.Circ;/*!
 * CSSPlugin 3.15.1
 * https://gsap.com
 *
 * Copyright 2008-2026, GreenSock. All rights reserved.
 * Subject to the terms at https://gsap.com/standard-license
 * @author: Jack Doyle, jack@greensock.com
*/var Op,Ts,va,qf,go,Hp,jf,mx=function(){return typeof window<"u"},ds={},so=180/Math.PI,_a=Math.PI/180,Go=Math.atan2,zp=1e8,Kf=/([A-Z])/g,gx=/(left|right|width|margin|padding|x)/i,vx=/[\s,\(]\S/,Ur={autoAlpha:"opacity,visibility",scale:"scaleX,scaleY",alpha:"opacity"},yd=function(e,t){return t.set(t.t,t.p,Math.round((t.s+t.c*e)*1e4)/1e4+t.u,t)},_x=function(e,t){return t.set(t.t,t.p,e===1?t.e:Math.round((t.s+t.c*e)*1e4)/1e4+t.u,t)},xx=function(e,t){return t.set(t.t,t.p,e?Math.round((t.s+t.c*e)*1e4)/1e4+t.u:t.b,t)},yx=function(e,t){return t.set(t.t,t.p,e===1?t.e:e?Math.round((t.s+t.c*e)*1e4)/1e4+t.u:t.b,t)},Mx=function(e,t){var n=t.s+t.c*e;t.set(t.t,t.p,~~(n+(n<0?-.5:.5))+t.u,t)},wg=function(e,t){return t.set(t.t,t.p,e?t.e:t.b,t)},Tg=function(e,t){return t.set(t.t,t.p,e!==1?t.b:t.e,t)},Sx=function(e,t,n){return e.style[t]=n},bx=function(e,t,n){return e.style.setProperty(t,n)},wx=function(e,t,n){return e._gsap[t]=n},Tx=function(e,t,n){return e._gsap.scaleX=e._gsap.scaleY=n},Ex=function(e,t,n,i,s){var o=e._gsap;o.scaleX=o.scaleY=n,o.renderTransform(s,o)},Ax=function(e,t,n,i,s){var o=e._gsap;o[t]=n,o.renderTransform(s,o)},_n="transform",Hi=_n+"Origin",Cx=function r(e,t){var n=this,i=this.target,s=i.style,o=i._gsap;if(e in ds&&s){if(this.tfm=this.tfm||{},e!=="transform")e=Ur[e]||e,~e.indexOf(",")?e.split(",").forEach(function(a){return n.tfm[a]=es(i,a)}):this.tfm[e]=o.x?o[e]:es(i,e),e===Hi&&(this.tfm.zOrigin=o.zOrigin);else return Ur.transform.split(",").forEach(function(a){return r.call(n,a,t)});if(this.props.indexOf(_n)>=0)return;o.svg&&(this.svgo=i.getAttribute("data-svg-origin"),this.props.push(Hi,t,"")),e=_n}(s||t)&&this.props.push(e,t,s[e])},Eg=function(e){e.translate&&(e.removeProperty("translate"),e.removeProperty("scale"),e.removeProperty("rotate"))},Rx=function(){var e=this.props,t=this.target,n=t.style,i=t._gsap,s,o;for(s=0;s<e.length;s+=3)e[s+1]?e[s+1]===2?t[e[s]](e[s+2]):t[e[s]]=e[s+2]:e[s+2]?n[e[s]]=e[s+2]:n.removeProperty(e[s].substr(0,2)==="--"?e[s]:e[s].replace(Kf,"-$1").toLowerCase());if(this.tfm){for(o in this.tfm)i[o]=this.tfm[o];i.svg&&(i.renderTransform(),t.setAttribute("data-svg-origin",this.svgo||"")),s=jf(),(!s||!s.isStart)&&!n[_n]&&(Eg(n),i.zOrigin&&n[Hi]&&(n[Hi]+=" "+i.zOrigin+"px",i.zOrigin=0,i.renderTransform()),i.uncache=1)}},Ag=function(e,t){var n={target:e,props:[],revert:Rx,save:Cx};return e._gsap||Wi.core.getCache(e),t&&e.style&&e.nodeType&&t.split(",").forEach(function(i){return n.save(i)}),n},Cg,Md=function(e,t){var n=Ts.createElementNS?Ts.createElementNS((t||"http://www.w3.org/1999/xhtml").replace(/^https/,"http"),e):Ts.createElement(e);return n&&n.style?n:Ts.createElement(e)},nr=function r(e,t,n){var i=getComputedStyle(e);return i[t]||i.getPropertyValue(t.replace(Kf,"-$1").toLowerCase())||i.getPropertyValue(t)||!n&&r(e,La(t)||t,1)||""},Wp="O,Moz,ms,Ms,Webkit".split(","),La=function(e,t,n){var i=t||go,s=i.style,o=5;if(e in s&&!n)return e;for(e=e.charAt(0).toUpperCase()+e.substr(1);o--&&!(Wp[o]+e in s););return o<0?null:(o===3?"ms":o>=0?Wp[o]:"")+e},Sd=function(){mx()&&window.document&&(Op=window,Ts=Op.document,va=Ts.documentElement,go=Md("div")||{style:{}},Md("div"),_n=La(_n),Hi=_n+"Origin",go.style.cssText="border-width:0;line-height:0;position:absolute;padding:0",Cg=!!La("perspective"),jf=Wi.core.reverting,qf=1)},Gp=function(e){var t=e.ownerSVGElement,n=Md("svg",t&&t.getAttribute("xmlns")||"http://www.w3.org/2000/svg"),i=e.cloneNode(!0),s;i.style.display="block",n.appendChild(i),va.appendChild(n);try{s=i.getBBox()}catch{}return n.removeChild(i),va.removeChild(n),s},Vp=function(e,t){for(var n=t.length;n--;)if(e.hasAttribute(t[n]))return e.getAttribute(t[n])},Rg=function(e){var t,n;try{t=e.getBBox()}catch{t=Gp(e),n=1}return t&&(t.width||t.height)||n||(t=Gp(e)),t&&!t.width&&!t.x&&!t.y?{x:+Vp(e,["x","cx","x1"])||0,y:+Vp(e,["y","cy","y1"])||0,width:0,height:0}:t},Pg=function(e){return!!(e.getCTM&&(!e.parentNode||e.ownerSVGElement)&&Rg(e))},Us=function(e,t){if(t){var n=e.style,i;t in ds&&t!==Hi&&(t=_n),n.removeProperty?(i=t.substr(0,2),(i==="ms"||t.substr(0,6)==="webkit")&&(t="-"+t),n.removeProperty(i==="--"?t:t.replace(Kf,"-$1").toLowerCase())):n.removeAttribute(t)}},Es=function(e,t,n,i,s,o){var a=new Oi(e._pt,t,n,0,1,o?Tg:wg);return e._pt=a,a.b=i,a.e=s,e._props.push(n),a},Xp={deg:1,rad:1,turn:1},Px={grid:1,flex:1},Bs=function r(e,t,n,i){var s=parseFloat(n)||0,o=(n+"").trim().substr((s+"").length)||"px",a=go.style,l=gx.test(t),c=e.tagName.toLowerCase()==="svg",u=(c?"client":"offset")+(l?"Width":"Height"),h=100,d=i==="px",f=i==="%",m,v,p,g;if(i===o||!s||Xp[i]||Xp[o])return s;if(o!=="px"&&!d&&(s=r(e,t,n,"px")),g=e.getCTM&&Pg(e),(f||o==="%")&&(ds[t]||~t.indexOf("adius")))return m=g?e.getBBox()[l?"width":"height"]:e[u],Tn(f?s/m*h:s/100*m);if(a[l?"width":"height"]=h+(d?o:i),v=i!=="rem"&&~t.indexOf("adius")||i==="em"&&e.appendChild&&!c?e:e.parentNode,g&&(v=(e.ownerSVGElement||{}).parentNode),(!v||v===Ts||!v.appendChild)&&(v=Ts.body),p=v._gsap,p&&f&&p.width&&l&&p.time===er.time&&!p.uncache)return Tn(s/p.width*h);if(f&&(t==="height"||t==="width")){var _=e.style[t];e.style[t]=h+i,m=e[u],_?e.style[t]=_:Us(e,t)}else(f||o==="%")&&!Px[nr(v,"display")]&&(a.position=nr(e,"position")),v===e&&(a.position="static"),v.appendChild(go),m=go[u],v.removeChild(go),a.position="absolute";return l&&f&&(p=yo(v),p.time=er.time,p.width=v[u]),Tn(d?m*s/h:m&&s?h/m*s:0)},es=function(e,t,n,i){var s;return qf||Sd(),t in Ur&&t!=="transform"&&(t=Ur[t],~t.indexOf(",")&&(t=t.split(",")[0])),ds[t]&&t!=="transform"?(s=Yl(e,i),s=t!=="transformOrigin"?s[t]:s.svg?s.origin:Bu(nr(e,Hi))+" "+s.zOrigin+"px"):(s=e.style[t],(!s||s==="auto"||i||~(s+"").indexOf("calc("))&&(s=Uu[t]&&Uu[t](e,t,n)||nr(e,t)||j0(e,t)||(t==="opacity"?1:0))),n&&!~(s+"").trim().indexOf(" ")?Bs(e,t,s,n)+n:s},kx=function(e,t,n,i){if(!n||n==="none"){var s=La(t,e,1),o=s&&nr(e,s,1);o&&o!==n?(t=s,n=o):t==="borderColor"&&(n=nr(e,"borderTopColor"))}var a=new Oi(this._pt,e.style,t,0,1,Mg),l=0,c=0,u,h,d,f,m,v,p,g,_,x,y,T;if(a.b=n,a.e=i,n+="",i+="",i.substring(0,6)==="var(--"&&(i=nr(e,i.substring(4,i.indexOf(")")))),i==="auto"&&(v=e.style[t],e.style[t]=i,i=nr(e,t)||i,v?e.style[t]=v:Us(e,t)),u=[n,i],pg(u),n=u[0],i=u[1],d=n.match(da)||[],T=i.match(da)||[],T.length){for(;h=da.exec(i);)p=h[0],_=i.substring(l,h.index),m?m=(m+1)%5:(_.substr(-5)==="rgba("||_.substr(-5)==="hsla(")&&(m=1),p!==(v=d[c++]||"")&&(f=parseFloat(v)||0,y=v.substr((f+"").length),p.charAt(1)==="="&&(p=ga(f,p)+y),g=parseFloat(p),x=p.substr((g+"").length),l=da.lastIndex-x.length,x||(x=x||ir.units[t]||y,l===i.length&&(i+=x,a.e+=x)),y!==x&&(f=Bs(e,t,v,x)||0),a._pt={_next:a._pt,p:_||c===1?_:",",s:f,c:g-f,m:m&&m<4||t==="zIndex"?Math.round:0});a.c=l<i.length?i.substring(l,i.length):""}else a.r=t==="display"&&i==="none"?Tg:wg;return V0.test(i)&&(a.e=0),this._pt=a,a},Yp={top:"0%",bottom:"100%",left:"0%",right:"100%",center:"50%"},Lx=function(e){var t=e.split(" "),n=t[0],i=t[1]||"50%";return(n==="top"||n==="bottom"||i==="left"||i==="right")&&(e=n,n=i,i=e),t[0]=Yp[n]||n,t[1]=Yp[i]||i,t.join(" ")},Ix=function(e,t){if(t.tween&&t.tween._time===t.tween._dur){var n=t.t,i=n.style,s=t.u,o=n._gsap,a,l,c;if(s==="all"||s===!0)i.cssText="",l=1;else for(s=s.split(","),c=s.length;--c>-1;)a=s[c],ds[a]&&(l=1,a=a==="transformOrigin"?Hi:_n),Us(n,a);l&&(Us(n,_n),o&&(o.svg&&n.removeAttribute("transform"),i.scale=i.rotate=i.translate="none",Yl(n,1),o.uncache=1,Eg(i)))}},Uu={clearProps:function(e,t,n,i,s){if(s.data!=="isFromStart"){var o=e._pt=new Oi(e._pt,t,n,0,0,Ix);return o.u=i,o.pr=-10,o.tween=s,e._props.push(n),1}}},Xl=[1,0,0,1,0,0],kg={},Lg=function(e){return e==="matrix(1, 0, 0, 1, 0, 0)"||e==="none"||!e},$p=function(e){var t=nr(e,_n);return Lg(t)?Xl:t.substr(7).match(G0).map(Tn)},Zf=function(e,t){var n=e._gsap||yo(e),i=e.style,s=$p(e),o,a,l,c;return n.svg&&e.getAttribute("transform")?(l=e.transform.baseVal.consolidate().matrix,s=[l.a,l.b,l.c,l.d,l.e,l.f],s.join(",")==="1,0,0,1,0,0"?Xl:s):(s===Xl&&!e.offsetParent&&e!==va&&!n.svg&&(l=i.display,i.display="block",o=e.parentNode,(!o||!e.offsetParent&&!e.getBoundingClientRect().width)&&(c=1,a=e.nextElementSibling,va.appendChild(e)),s=$p(e),l?i.display=l:Us(e,"display"),c&&(a?o.insertBefore(e,a):o?o.appendChild(e):va.removeChild(e))),t&&s.length>6?[s[0],s[1],s[4],s[5],s[12],s[13]]:s)},bd=function(e,t,n,i,s,o){var a=e._gsap,l=s||Zf(e,!0),c=a.xOrigin||0,u=a.yOrigin||0,h=a.xOffset||0,d=a.yOffset||0,f=l[0],m=l[1],v=l[2],p=l[3],g=l[4],_=l[5],x=t.split(" "),y=parseFloat(x[0])||0,T=parseFloat(x[1])||0,A,b,L,S;n?l!==Xl&&(b=f*p-m*v)&&(L=y*(p/b)+T*(-v/b)+(v*_-p*g)/b,S=y*(-m/b)+T*(f/b)-(f*_-m*g)/b,y=L,T=S):(A=Rg(e),y=A.x+(~x[0].indexOf("%")?y/100*A.width:y),T=A.y+(~(x[1]||x[0]).indexOf("%")?T/100*A.height:T)),i||i!==!1&&a.smooth?(g=y-c,_=T-u,a.xOffset=h+(g*f+_*v)-g,a.yOffset=d+(g*m+_*p)-_):a.xOffset=a.yOffset=0,a.xOrigin=y,a.yOrigin=T,a.smooth=!!i,a.origin=t,a.originIsAbsolute=!!n,e.style[Hi]="0px 0px",o&&(Es(o,a,"xOrigin",c,y),Es(o,a,"yOrigin",u,T),Es(o,a,"xOffset",h,a.xOffset),Es(o,a,"yOffset",d,a.yOffset)),e.setAttribute("data-svg-origin",y+" "+T)},Yl=function(e,t){var n=e._gsap||new gg(e);if("x"in n&&!t&&!n.uncache)return n;var i=e.style,s=n.scaleX<0,o="px",a="deg",l=getComputedStyle(e),c=nr(e,Hi)||"0",u,h,d,f,m,v,p,g,_,x,y,T,A,b,L,S,M,R,U,H,F,Y,D,G,N,ie,k,se,_e,Me,X,q;return u=h=d=v=p=g=_=x=y=0,f=m=1,n.svg=!!(e.getCTM&&Pg(e)),l.translate&&((l.translate!=="none"||l.scale!=="none"||l.rotate!=="none")&&(i[_n]=(l.translate!=="none"?"translate3d("+(l.translate+" 0 0").split(" ").slice(0,3).join(", ")+") ":"")+(l.rotate!=="none"?"rotate("+l.rotate+") ":"")+(l.scale!=="none"?"scale("+l.scale.split(" ").join(",")+") ":"")+(l[_n]!=="none"?l[_n]:"")),i.scale=i.rotate=i.translate="none"),b=Zf(e,n.svg),n.svg&&(n.uncache?(N=e.getBBox(),c=n.xOrigin-N.x+"px "+(n.yOrigin-N.y)+"px",G=""):G=!t&&e.getAttribute("data-svg-origin"),bd(e,G||c,!!G||n.originIsAbsolute,n.smooth!==!1,b)),T=n.xOrigin||0,A=n.yOrigin||0,b!==Xl&&(R=b[0],U=b[1],H=b[2],F=b[3],u=Y=b[4],h=D=b[5],b.length===6?(f=Math.sqrt(R*R+U*U),m=Math.sqrt(F*F+H*H),v=R||U?Go(U,R)*so:0,_=H||F?Go(H,F)*so+v:0,_&&(m*=Math.abs(Math.cos(_*_a))),n.svg&&(u-=T-(T*R+A*H),h-=A-(T*U+A*F))):(q=b[6],Me=b[7],k=b[8],se=b[9],_e=b[10],X=b[11],u=b[12],h=b[13],d=b[14],L=Go(q,_e),p=L*so,L&&(S=Math.cos(-L),M=Math.sin(-L),G=Y*S+k*M,N=D*S+se*M,ie=q*S+_e*M,k=Y*-M+k*S,se=D*-M+se*S,_e=q*-M+_e*S,X=Me*-M+X*S,Y=G,D=N,q=ie),L=Go(-H,_e),g=L*so,L&&(S=Math.cos(-L),M=Math.sin(-L),G=R*S-k*M,N=U*S-se*M,ie=H*S-_e*M,X=F*M+X*S,R=G,U=N,H=ie),L=Go(U,R),v=L*so,L&&(S=Math.cos(L),M=Math.sin(L),G=R*S+U*M,N=Y*S+D*M,U=U*S-R*M,D=D*S-Y*M,R=G,Y=N),p&&Math.abs(p)+Math.abs(v)>359.9&&(p=v=0,g=180-g),f=Tn(Math.sqrt(R*R+U*U+H*H)),m=Tn(Math.sqrt(D*D+q*q)),L=Go(Y,D),_=Math.abs(L)>2e-4?L*so:0,y=X?1/(X<0?-X:X):0),n.svg&&(G=e.getAttribute("transform"),n.forceCSS=e.setAttribute("transform","")||!Lg(nr(e,_n)),G&&e.setAttribute("transform",G))),Math.abs(_)>90&&Math.abs(_)<270&&(s?(f*=-1,_+=v<=0?180:-180,v+=v<=0?180:-180):(m*=-1,_+=_<=0?180:-180)),t=t||n.uncache,n.x=u-((n.xPercent=u&&(!t&&n.xPercent||(Math.round(e.offsetWidth/2)===Math.round(-u)?-50:0)))?e.offsetWidth*n.xPercent/100:0)+o,n.y=h-((n.yPercent=h&&(!t&&n.yPercent||(Math.round(e.offsetHeight/2)===Math.round(-h)?-50:0)))?e.offsetHeight*n.yPercent/100:0)+o,n.z=d+o,n.scaleX=Tn(f),n.scaleY=Tn(m),n.rotation=Tn(v)+a,n.rotationX=Tn(p)+a,n.rotationY=Tn(g)+a,n.skewX=_+a,n.skewY=x+a,n.transformPerspective=y+o,(n.zOrigin=parseFloat(c.split(" ")[2])||!t&&n.zOrigin||0)&&(i[Hi]=Bu(c)),n.xOffset=n.yOffset=0,n.force3D=ir.force3D,n.renderTransform=n.svg?Nx:Cg?Ig:Dx,n.uncache=0,n},Bu=function(e){return(e=e.split(" "))[0]+" "+e[1]},Sh=function(e,t,n){var i=fi(t);return Tn(parseFloat(t)+parseFloat(Bs(e,"x",n+"px",i)))+i},Dx=function(e,t){t.z="0px",t.rotationY=t.rotationX="0deg",t.force3D=0,Ig(e,t)},qs="0deg",Ja="0px",js=") ",Ig=function(e,t){var n=t||this,i=n.xPercent,s=n.yPercent,o=n.x,a=n.y,l=n.z,c=n.rotation,u=n.rotationY,h=n.rotationX,d=n.skewX,f=n.skewY,m=n.scaleX,v=n.scaleY,p=n.transformPerspective,g=n.force3D,_=n.target,x=n.zOrigin,y="",T=g==="auto"&&e&&e!==1||g===!0;if(x&&(h!==qs||u!==qs)){var A=parseFloat(u)*_a,b=Math.sin(A),L=Math.cos(A),S;A=parseFloat(h)*_a,S=Math.cos(A),o=Sh(_,o,b*S*-x),a=Sh(_,a,-Math.sin(A)*-x),l=Sh(_,l,L*S*-x+x)}p!==Ja&&(y+="perspective("+p+js),(i||s)&&(y+="translate("+i+"%, "+s+"%) "),(T||o!==Ja||a!==Ja||l!==Ja)&&(y+=l!==Ja||T?"translate3d("+o+", "+a+", "+l+") ":"translate("+o+", "+a+js),c!==qs&&(y+="rotate("+c+js),u!==qs&&(y+="rotateY("+u+js),h!==qs&&(y+="rotateX("+h+js),(d!==qs||f!==qs)&&(y+="skew("+d+", "+f+js),(m!==1||v!==1)&&(y+="scale("+m+", "+v+js),_.style[_n]=y||"translate(0, 0)"},Nx=function(e,t){var n=t||this,i=n.xPercent,s=n.yPercent,o=n.x,a=n.y,l=n.rotation,c=n.skewX,u=n.skewY,h=n.scaleX,d=n.scaleY,f=n.target,m=n.xOrigin,v=n.yOrigin,p=n.xOffset,g=n.yOffset,_=n.forceCSS,x=parseFloat(o),y=parseFloat(a),T,A,b,L,S;l=parseFloat(l),c=parseFloat(c),u=parseFloat(u),u&&(u=parseFloat(u),c+=u,l+=u),l||c?(l*=_a,c*=_a,T=Math.cos(l)*h,A=Math.sin(l)*h,b=Math.sin(l-c)*-d,L=Math.cos(l-c)*d,c&&(u*=_a,S=Math.tan(c-u),S=Math.sqrt(1+S*S),b*=S,L*=S,u&&(S=Math.tan(u),S=Math.sqrt(1+S*S),T*=S,A*=S)),T=Tn(T),A=Tn(A),b=Tn(b),L=Tn(L)):(T=h,L=d,A=b=0),(x&&!~(o+"").indexOf("px")||y&&!~(a+"").indexOf("px"))&&(x=Bs(f,"x",o,"px"),y=Bs(f,"y",a,"px")),(m||v||p||g)&&(x=Tn(x+m-(m*T+v*b)+p),y=Tn(y+v-(m*A+v*L)+g)),(i||s)&&(S=f.getBBox(),x=Tn(x+i/100*S.width),y=Tn(y+s/100*S.height)),S="matrix("+T+","+A+","+b+","+L+","+x+","+y+")",f.setAttribute("transform",S),_&&(f.style[_n]=S)},Fx=function(e,t,n,i,s){var o=360,a=qn(s),l=parseFloat(s)*(a&&~s.indexOf("rad")?so:1),c=l-i,u=i+c+"deg",h,d;return a&&(h=s.split("_")[1],h==="short"&&(c%=o,c!==c%(o/2)&&(c+=c<0?o:-o)),h==="cw"&&c<0?c=(c+o*zp)%o-~~(c/o)*o:h==="ccw"&&c>0&&(c=(c-o*zp)%o-~~(c/o)*o)),e._pt=d=new Oi(e._pt,t,n,i,c,_x),d.e=u,d.u="deg",e._props.push(n),d},qp=function(e,t){for(var n in t)e[n]=t[n];return e},Ux=function(e,t,n){var i=qp({},n._gsap),s="perspective,force3D,transformOrigin,svgOrigin",o=n.style,a,l,c,u,h,d,f,m;i.svg?(c=n.getAttribute("transform"),n.setAttribute("transform",""),o[_n]=t,a=Yl(n,1),Us(n,_n),n.setAttribute("transform",c)):(c=getComputedStyle(n)[_n],o[_n]=t,a=Yl(n,1),o[_n]=c);for(l in ds)c=i[l],u=a[l],c!==u&&s.indexOf(l)<0&&(f=fi(c),m=fi(u),h=f!==m?Bs(n,l,c,m):parseFloat(c),d=parseFloat(u),e._pt=new Oi(e._pt,a,l,h,d-h,yd),e._pt.u=m||0,e._props.push(l));qp(a,i)};Bi("padding,margin,Width,Radius",function(r,e){var t="Top",n="Right",i="Bottom",s="Left",o=(e<3?[t,n,i,s]:[t+s,t+n,i+n,i+s]).map(function(a){return e<2?r+a:"border"+a+r});Uu[e>1?"border"+r:r]=function(a,l,c,u,h){var d,f;if(arguments.length<4)return d=o.map(function(m){return es(a,m,c)}),f=d.join(" "),f.split(d[0]).length===5?d[0]:f;d=(u+"").split(" "),f={},o.forEach(function(m,v){return f[m]=d[v]=d[v]||d[(v-1)/2|0]}),a.init(l,f,h)}});var Dg={name:"css",register:Sd,targetTest:function(e){return e.style&&e.nodeType},init:function(e,t,n,i,s){var o=this._props,a=e.style,l=n.vars.startAt,c,u,h,d,f,m,v,p,g,_,x,y,T,A,b,L,S;qf||Sd(),this.styles=this.styles||Ag(e),L=this.styles.props,this.tween=n;for(v in t)if(v!=="autoRound"&&(u=t[v],!(Ki[v]&&vg(v,t,n,i,e,s)))){if(f=typeof u,m=Uu[v],f==="function"&&(u=u.call(n,i,e,s),f=typeof u),f==="string"&&~u.indexOf("random(")&&(u=zl(u)),m)m(this,e,v,u,n)&&(b=1);else if(v.substr(0,2)==="--")c=(getComputedStyle(e).getPropertyValue(v)+"").trim(),u+="",ks.lastIndex=0,ks.test(c)||(p=fi(c),g=fi(u),g?p!==g&&(c=Bs(e,v,c,g)+g):p&&(u+=p)),this.add(a,"setProperty",c,u,i,s,0,0,v),o.push(v),L.push(v,0,a[v]);else if(f!=="undefined"){if(l&&v in l?(c=typeof l[v]=="function"?l[v].call(n,i,e,s):l[v],qn(c)&&~c.indexOf("random(")&&(c=zl(c)),fi(c+"")||c==="auto"||(c+=ir.units[v]||fi(es(e,v))||""),(c+"").charAt(1)==="="&&(c=es(e,v))):c=es(e,v),d=parseFloat(c),_=f==="string"&&u.charAt(1)==="="&&u.substr(0,2),_&&(u=u.substr(2)),h=parseFloat(u),v in Ur&&(v==="autoAlpha"&&(d===1&&es(e,"visibility")==="hidden"&&h&&(d=0),L.push("visibility",0,a.visibility),Es(this,a,"visibility",d?"inherit":"hidden",h?"inherit":"hidden",!h)),v!=="scale"&&v!=="transform"&&(v=Ur[v],~v.indexOf(",")&&(v=v.split(",")[0]))),x=v in ds,x){if(this.styles.save(v),S=u,f==="string"&&u.substring(0,6)==="var(--"){if(u=nr(e,u.substring(4,u.indexOf(")"))),u.substring(0,5)==="calc("){var M=e.style.perspective;e.style.perspective=u,u=nr(e,"perspective"),M?e.style.perspective=M:Us(e,"perspective")}h=parseFloat(u)}if(y||(T=e._gsap,T.renderTransform&&!t.parseTransform||Yl(e,t.parseTransform),A=t.smoothOrigin!==!1&&T.smooth,y=this._pt=new Oi(this._pt,a,_n,0,1,T.renderTransform,T,0,-1),y.dep=1),v==="scale")this._pt=new Oi(this._pt,T,"scaleY",T.scaleY,(_?ga(T.scaleY,_+h):h)-T.scaleY||0,yd),this._pt.u=0,o.push("scaleY",v),v+="X";else if(v==="transformOrigin"){L.push(Hi,0,a[Hi]),u=Lx(u),T.svg?bd(e,u,0,A,0,this):(g=parseFloat(u.split(" ")[2])||0,g!==T.zOrigin&&Es(this,T,"zOrigin",T.zOrigin,g),Es(this,a,v,Bu(c),Bu(u)));continue}else if(v==="svgOrigin"){bd(e,u,1,A,0,this);continue}else if(v in kg){Fx(this,T,v,d,_?ga(d,_+u):u);continue}else if(v==="smoothOrigin"){Es(this,T,"smooth",T.smooth,u);continue}else if(v==="force3D"){T[v]=u;continue}else if(v==="transform"){Ux(this,u,e);continue}}else v in a||(v=La(v)||v);if(x||(h||h===0)&&(d||d===0)&&!vx.test(u)&&v in a)p=(c+"").substr((d+"").length),h||(h=0),g=fi(u)||(v in ir.units?ir.units[v]:p),p!==g&&(d=Bs(e,v,c,g)),this._pt=new Oi(this._pt,x?T:a,v,d,(_?ga(d,_+h):h)-d,!x&&(g==="px"||v==="zIndex")&&t.autoRound!==!1?Mx:yd),this._pt.u=g||0,x&&S!==u?(this._pt.b=c,this._pt.e=S,this._pt.r=yx):p!==g&&g!=="%"&&(this._pt.b=c,this._pt.r=xx);else if(v in a)kx.call(this,e,v,c,_?_+u:u);else if(v in e)this.add(e,v,c||e[v],_?_+u:u,i,s);else if(v!=="parseTransform"){Bf(v,u);continue}x||(v in a?L.push(v,0,a[v]):typeof e[v]=="function"?L.push(v,2,e[v]()):L.push(v,1,c||e[v])),o.push(v)}}b&&Sg(this)},render:function(e,t){if(t.tween._time||!jf())for(var n=t._pt;n;)n.r(e,n.d),n=n._next;else t.styles.revert()},get:es,aliases:Ur,getSetter:function(e,t,n){var i=Ur[t];return i&&i.indexOf(",")<0&&(t=i),t in ds&&t!==Hi&&(e._gsap.x||es(e,"x"))?n&&Hp===n?t==="scale"?Tx:wx:(Hp=n||{})&&(t==="scale"?Ex:Ax):e.style&&!Nf(e.style[t])?Sx:~t.indexOf("-")?bx:Yf(e,t)},core:{_removeProperty:Us,_getMatrix:Zf}};Wi.utils.checkPrefix=La;Wi.core.getStyleSaver=Ag;(function(r,e,t,n){var i=Bi(r+","+e+","+t,function(s){ds[s]=1});Bi(e,function(s){ir.units[s]="deg",kg[s]=1}),Ur[i[13]]=r+","+e,Bi(n,function(s){var o=s.split(":");Ur[o[1]]=i[o[0]]})})("x,y,z,scale,scaleX,scaleY,xPercent,yPercent","rotation,rotationX,rotationY,skewX,skewY","transform,transformOrigin,svgOrigin,force3D,smoothOrigin,transformPerspective","0:translateX,1:translateY,2:translateZ,8:rotate,8:rotationZ,8:rotateZ,9:rotateX,10:rotateY");Bi("x,y,z,top,right,bottom,left,width,height,fontSize,padding,margin,perspective",function(r){ir.units[r]="px"});Wi.registerPlugin(Dg);var Os=Wi.registerPlugin(Dg)||Wi;Os.core.Tween;function Bx(r,e){for(var t=0;t<e.length;t++){var n=e[t];n.enumerable=n.enumerable||!1,n.configurable=!0,"value"in n&&(n.writable=!0),Object.defineProperty(r,n.key,n)}}function Ox(r,e,t){return e&&Bx(r.prototype,e),r}/*!
 * Observer 3.15.1
 * https://gsap.com
 *
 * @license Copyright 2008-2026, GreenSock. All rights reserved.
 * Subject to the terms at https://gsap.com/standard-license
 * @author: Jack Doyle, jack@greensock.com
*/var ti,pu,Fi,As,Cs,xa,Ng,oo,ya,Fg,rs,Er,Ug,Bg=function(){return ti||typeof window<"u"&&(ti=window.gsap)&&ti.registerPlugin&&ti},Og=1,pa=[],Rt=[],Wr=[],Cl=Date.now,wd=function(e,t){return t},Hx=function(){var e=ya.core,t=e.bridge||{},n=e._scrollers,i=e._proxies;n.push.apply(n,Rt),i.push.apply(i,Wr),Rt=n,Wr=i,wd=function(o,a){return t[o](a)}},Ls=function(e,t){return~Wr.indexOf(e)&&Wr[Wr.indexOf(e)+1][t]},Rl=function(e){return!!~Fg.indexOf(e)},yi=function(e,t,n,i,s){return e.addEventListener(t,n,{passive:i!==!1,capture:!!s})},_i=function(e,t,n,i){return e.removeEventListener(t,n,!!i)},uc="scrollLeft",hc="scrollTop",Td=function(){return rs&&rs.isPressed||Rt.cache++},Ou=function(e,t){var n=function i(s){if(s||s===0){Og&&Fi.history.scrollRestoration!=="manual"&&(Fi.history.scrollRestoration="manual");var o=rs&&rs.isPressed;s=i.v=Math.round(s)||(rs&&rs.iOS?1:0),e(s),i.cacheID=Rt.cache,o&&wd("ss",s)}else(t||Rt.cache!==i.cacheID||wd("ref"))&&(i.cacheID=Rt.cache,i.v=e());return i.v+i.offset};return n.offset=0,e&&n},Ci={s:uc,p:"left",p2:"Left",os:"right",os2:"Right",d:"width",d2:"Width",a:"x",sc:Ou(function(r){return arguments.length?Fi.scrollTo(r,Bn.sc()):Fi.pageXOffset||As[uc]||Cs[uc]||xa[uc]||0})},Bn={s:hc,p:"top",p2:"Top",os:"bottom",os2:"Bottom",d:"height",d2:"Height",a:"y",op:Ci,sc:Ou(function(r){return arguments.length?Fi.scrollTo(Ci.sc(),r):Fi.pageYOffset||As[hc]||Cs[hc]||xa[hc]||0})},Ii=function(e,t){return(t&&t._ctx&&t._ctx.selector||ti.utils.toArray)(e)[0]||(typeof e=="string"&&ti.config().nullTargetWarn!==!1?console.warn("Element not found:",e):null)},zx=function(e,t){for(var n=t.length;n--;)if(t[n]===e||t[n].contains(e))return!0;return!1},Hs=function(e,t){var n=t.s,i=t.sc;Rl(e)&&(e=As.scrollingElement||Cs);var s=Rt.indexOf(e),o=i===Bn.sc?1:2;!~s&&(s=Rt.push(e)-1),Rt[s+o]||yi(e,"scroll",Td);var a=Rt[s+o],l=a||(Rt[s+o]=Ou(Ls(e,n),!0)||(Rl(e)?i:Ou(function(c){return arguments.length?e[n]=c:e[n]})));return l.target=e,a||(l.smooth=ti.getProperty(e,"scrollBehavior")==="smooth"),l},Ed=function(e,t,n){var i=e,s=e,o=Cl(),a=o,l=t||50,c=Math.max(500,l*3),u=function(m,v){var p=Cl();v||p-o>l?(s=i,i=m,a=o,o=p):n?i+=m:i=s+(m-s)/(p-a)*(o-a)},h=function(){s=i=n?0:i,a=o=0},d=function(m){var v=a,p=s,g=Cl();return(m||m===0)&&m!==i&&u(m),o===a||g-a>c?0:(i+(n?p:-p))/((n?g:o)-v)*1e3};return{update:u,reset:h,getVelocity:d}},Qa=function(e,t){return t&&!e._gsapAllow&&e.cancelable!==!1&&e.preventDefault(),e.changedTouches?e.changedTouches[0]:e},jp=function(e){var t=Math.max.apply(Math,e),n=Math.min.apply(Math,e);return Math.abs(t)>=Math.abs(n)?t:n},Hg=function(){ya=ti.core.globals().ScrollTrigger,ya&&ya.core&&Hx()},zg=function(e){return ti=e||Bg(),!pu&&ti&&typeof document<"u"&&document.body&&(Fi=window,As=document,Cs=As.documentElement,xa=As.body,Fg=[Fi,As,Cs,xa],ti.utils.clamp,Ug=ti.core.context||function(){},oo="onpointerenter"in xa?"pointer":"mouse",Ng=En.isTouch=Fi.matchMedia&&Fi.matchMedia("(hover: none), (pointer: coarse)").matches?1:"ontouchstart"in Fi||navigator.maxTouchPoints>0||navigator.msMaxTouchPoints>0?2:0,Er=En.eventTypes=("ontouchstart"in Cs?"touchstart,touchmove,touchcancel,touchend":"onpointerdown"in Cs?"pointerdown,pointermove,pointercancel,pointerup":"mousedown,mousemove,mouseup,mouseup").split(","),setTimeout(function(){return Og=0},500),pu=1),ya||Hg(),pu};Ci.op=Bn;Rt.cache=0;var En=(function(){function r(t){this.init(t)}var e=r.prototype;return e.init=function(n){pu||zg(ti)||console.warn("Please gsap.registerPlugin(Observer)"),ya||Hg();var i=n.tolerance,s=n.dragMinimum,o=n.type,a=n.target,l=n.lineHeight,c=n.debounce,u=n.preventDefault,h=n.onStop,d=n.onStopDelay,f=n.ignore,m=n.wheelSpeed,v=n.event,p=n.onDragStart,g=n.onDragEnd,_=n.onDrag,x=n.onPress,y=n.onRelease,T=n.onRight,A=n.onLeft,b=n.onUp,L=n.onDown,S=n.onChangeX,M=n.onChangeY,R=n.onChange,U=n.onToggleX,H=n.onToggleY,F=n.onHover,Y=n.onHoverEnd,D=n.onMove,G=n.ignoreCheck,N=n.isNormalizer,ie=n.onGestureStart,k=n.onGestureEnd,se=n.onWheel,_e=n.onEnable,Me=n.onDisable,X=n.onClick,q=n.scrollSpeed,Q=n.capture,ee=n.allowClicks,$=n.lockAxis,V=n.onLockAxis;this.target=a=Ii(a)||Cs,this.vars=n,f&&(f=ti.utils.toArray(f)),i=i||1e-9,s=s||0,m=m||1,q=q||1,o=o||"wheel,touch,pointer",c=c!==!1,l||(l=parseFloat(Fi.getComputedStyle(xa).lineHeight)||22);var te,le,ue,ge,I,ye,J,B=this,be=0,Re=0,Ae=n.passive||!u&&n.passive!==!1,P=Hs(a,Ci),E=Hs(a,Bn),j=P(),ve=E(),fe=~o.indexOf("touch")&&!~o.indexOf("pointer")&&Er[0]==="pointerdown",me=Rl(a),he=a.ownerDocument||As,Se=[0,0,0],ke=[0,0,0],st=0,Ee=function(){return st=Cl()},De=function(et,xt){return(B.event=et)&&f&&zx(et.target,f)||xt&&fe&&et.pointerType!=="touch"||G&&G(et,xt)},$e=function(){B._vx.reset(),B._vy.reset(),le.pause(),h&&h(B)},Qe=function(){var et=B.deltaX=jp(Se),xt=B.deltaY=jp(ke),We=Math.abs(et)>=i,Le=Math.abs(xt)>=i;R&&(We||Le)&&R(B,et,xt,Se,ke),We&&(T&&B.deltaX>0&&T(B),A&&B.deltaX<0&&A(B),S&&S(B),U&&B.deltaX<0!=be<0&&U(B),be=B.deltaX,Se[0]=Se[1]=Se[2]=0),Le&&(L&&B.deltaY>0&&L(B),b&&B.deltaY<0&&b(B),M&&M(B),H&&B.deltaY<0!=Re<0&&H(B),Re=B.deltaY,ke[0]=ke[1]=ke[2]=0),(ge||ue)&&(D&&D(B),ue&&(p&&ue===1&&p(B),_&&_(B),ue=0),ge=!1),ye&&!(ye=!1)&&V&&V(B),I&&(se(B),I=!1),te=0},ze=function(et,xt,We){Se[We]+=et,ke[We]+=xt,B._vx.update(et),B._vy.update(xt),c?te||(te=requestAnimationFrame(Qe)):Qe()},ft=function(et,xt){$&&!J&&(B.axis=J=Math.abs(et)>Math.abs(xt)?"x":"y",ye=!0),J!=="y"&&(Se[2]+=et,B._vx.update(et,!0)),J!=="x"&&(ke[2]+=xt,B._vy.update(xt,!0)),c?te||(te=requestAnimationFrame(Qe)):Qe()},Be=function(et){if(!De(et,1)){et=Qa(et,u);var xt=et.clientX,We=et.clientY,Le=xt-B.x,qe=We-B.y,Fe=B.isDragging;B.x=xt,B.y=We,(Fe||(Le||qe)&&(Math.abs(B.startX-xt)>=s||Math.abs(B.startY-We)>=s))&&(ue||(ue=Fe?2:1),Fe||(B.isDragging=!0),ft(Le,qe))}},rt=B.onPress=function(Ve){De(Ve,1)||Ve&&Ve.button||(B.axis=J=null,le.pause(),B.isPressed=!0,Ve=Qa(Ve),be=Re=0,B.startX=B.x=Ve.clientX,B.startY=B.y=Ve.clientY,B._vx.reset(),B._vy.reset(),yi(N?a:he,Er[1],Be,Ae,!0),B.deltaX=B.deltaY=0,x&&x(B))},W=B.onRelease=function(Ve){if(!De(Ve,1)){_i(N?a:he,Er[1],Be,!0);var et=!isNaN(B.y-B.startY),xt=B.isDragging,We=xt&&(Math.abs(B.x-B.startX)>3||Math.abs(B.y-B.startY)>3),Le=Qa(Ve);!We&&et&&(B._vx.reset(),B._vy.reset(),u&&ee&&ti.delayedCall(.08,function(){if(Cl()-st>300&&!Ve.defaultPrevented){if(Ve.target.click)Ve.target.click();else if(he.createEvent){var qe=he.createEvent("MouseEvents");qe.initMouseEvent("click",!0,!0,Fi,1,Le.screenX,Le.screenY,Le.clientX,Le.clientY,!1,!1,!1,!1,0,null),Ve.target.dispatchEvent(qe)}}})),B.isDragging=B.isGesturing=B.isPressed=!1,h&&xt&&!N&&le.restart(!0),ue&&Qe(),g&&xt&&g(B),y&&y(B,We)}},Pe=function(et){return et.touches&&et.touches.length>1&&(B.isGesturing=!0)&&ie(et,B.isDragging)},ce=function(){return(B.isGesturing=!1)||k(B)},pe=function(et){if(!De(et)){var xt=P(),We=E();ze((xt-j)*q,(We-ve)*q,1),j=xt,ve=We,h&&le.restart(!0)}},Oe=function(et){if(!De(et)){et=Qa(et,u),se&&(I=!0);var xt=(et.deltaMode===1?l:et.deltaMode===2?Fi.innerHeight:1)*m;ze(et.deltaX*xt,et.deltaY*xt,0),h&&!N&&le.restart(!0)}},He=function(et){if(!De(et)){var xt=et.clientX,We=et.clientY,Le=xt-B.x,qe=We-B.y;B.x=xt,B.y=We,ge=!0,h&&le.restart(!0),(Le||qe)&&ft(Le,qe)}},at=function(et){B.event=et,F(B)},bt=function(et){B.event=et,Y(B)},tn=function(et){return De(et)||Qa(et,u)&&X(B)};le=B._dc=ti.delayedCall(d||.25,$e).pause(),B.deltaX=B.deltaY=0,B._vx=Ed(0,50,!0),B._vy=Ed(0,50,!0),B.scrollX=P,B.scrollY=E,B.isDragging=B.isGesturing=B.isPressed=!1,Ug(this),B.enable=function(Ve){return B.isEnabled||(yi(me?he:a,"scroll",Td),o.indexOf("scroll")>=0&&yi(me?he:a,"scroll",pe,Ae,Q),o.indexOf("wheel")>=0&&yi(a,"wheel",Oe,Ae,Q),(o.indexOf("touch")>=0&&Ng||o.indexOf("pointer")>=0)&&(yi(a,Er[0],rt,Ae,Q),yi(he,Er[2],W),yi(he,Er[3],W),ee&&yi(a,"click",Ee,!0,!0),X&&yi(a,"click",tn),ie&&yi(he,"gesturestart",Pe),k&&yi(he,"gestureend",ce),F&&yi(a,oo+"enter",at),Y&&yi(a,oo+"leave",bt),D&&yi(a,oo+"move",He)),B.isEnabled=!0,B.isDragging=B.isGesturing=B.isPressed=ge=ue=!1,B._vx.reset(),B._vy.reset(),j=P(),ve=E(),Ve&&Ve.type&&rt(Ve),_e&&_e(B)),B},B.disable=function(){B.isEnabled&&(pa.filter(function(Ve){return Ve!==B&&Rl(Ve.target)}).length||_i(me?he:a,"scroll",Td),B.isPressed&&(B._vx.reset(),B._vy.reset(),_i(N?a:he,Er[1],Be,!0)),_i(me?he:a,"scroll",pe,Q),_i(a,"wheel",Oe,Q),_i(a,Er[0],rt,Q),_i(he,Er[2],W),_i(he,Er[3],W),_i(a,"click",Ee,!0),_i(a,"click",tn),_i(he,"gesturestart",Pe),_i(he,"gestureend",ce),_i(a,oo+"enter",at),_i(a,oo+"leave",bt),_i(a,oo+"move",He),B.isEnabled=B.isPressed=B.isDragging=!1,Me&&Me(B))},B.kill=B.revert=function(){B.disable();var Ve=pa.indexOf(B);Ve>=0&&pa.splice(Ve,1),rs===B&&(rs=0)},pa.push(B),N&&Rl(a)&&(rs=B),B.enable(v)},Ox(r,[{key:"velocityX",get:function(){return this._vx.getVelocity()}},{key:"velocityY",get:function(){return this._vy.getVelocity()}}]),r})();En.version="3.15.1";En.create=function(r){return new En(r)};En.register=zg;En.getAll=function(){return pa.slice()};En.getById=function(r){return pa.filter(function(e){return e.vars.id===r})[0]};Bg()&&ti.registerPlugin(En);/*!
 * ScrollTrigger 3.15.1
 * https://gsap.com
 *
 * @license Copyright 2008-2026, GreenSock. All rights reserved.
 * Subject to the terms at https://gsap.com/standard-license
 * @author: Jack Doyle, jack@greensock.com
*/var nt,la,Ct,qt,Ji,Vt,Jf,Hu,$l,Pl,ml,dc,ui,ch,Ad,Ei,Kp,Zp,ca,Wg,bh,Gg,wi,Cd,Vg,Xg,Ms,Rd,Qf,Ma,ep,Is,Pd,wh,fc=1,di=Date.now,Th=di(),_r=0,gl=0,Jp=function(e,t,n){var i=ji(e)&&(e.substr(0,6)==="clamp("||e.indexOf("max")>-1);return n["_"+t+"Clamp"]=i,i?e.substr(6,e.length-7):e},Qp=function(e,t){return t&&(!ji(e)||e.substr(0,6)!=="clamp(")?"clamp("+e+")":e},Wx=function r(){return gl&&requestAnimationFrame(r)},em=function(){return ch=1},tm=function(){return ch=0},Ir=function(e){return e},vl=function(e){return Math.round(e*1e5)/1e5||0},Yg=function(){return typeof window<"u"},$g=function(){return nt||Yg()&&(nt=window.gsap)&&nt.registerPlugin&&nt},Do=function(e){return!!~Jf.indexOf(e)},qg=function(e){return(e==="Height"?ep:Ct["inner"+e])||Ji["client"+e]||Vt["client"+e]},jg=function(e){return Ls(e,"getBoundingClientRect")||(Do(e)?function(){return xu.width=Ct.innerWidth,xu.height=ep,xu}:function(){return ts(e)})},Gx=function(e,t,n){var i=n.d,s=n.d2,o=n.a;return(o=Ls(e,"getBoundingClientRect"))?function(){return o()[i]}:function(){return(t?qg(s):e["client"+s])||0}},Vx=function(e,t){return!t||~Wr.indexOf(e)?jg(e):function(){return xu}},Br=function(e,t){var n=t.s,i=t.d2,s=t.d,o=t.a;return Math.max(0,(n="scroll"+i)&&(o=Ls(e,n))?o()-jg(e)()[s]:Do(e)?(Ji[n]||Vt[n])-qg(i):e[n]-e["offset"+i])},pc=function(e,t){for(var n=0;n<ca.length;n+=3)(!t||~t.indexOf(ca[n+1]))&&e(ca[n],ca[n+1],ca[n+2])},ji=function(e){return typeof e=="string"},pi=function(e){return typeof e=="function"},_l=function(e){return typeof e=="number"},ao=function(e){return typeof e=="object"},el=function(e,t,n){return e&&e.progress(t?0:1)&&n&&e.pause()},Vo=function(e,t,n){if(e.enabled){var i=e._ctx?e._ctx.add(function(){return t(e,n)}):t(e,n);i&&i.totalTime&&(e.callbackAnimation=i)}},Xo=Math.abs,Kg="left",Zg="top",tp="right",np="bottom",wo="width",To="height",kl="Right",Ll="Left",Il="Top",Dl="Bottom",Cn="padding",hr="margin",Ia="Width",ip="Height",Fn="px",dr=function(e){return Ct.getComputedStyle(e.nodeType===Node.DOCUMENT_NODE?e.scrollingElement:e)},Xx=function(e){var t=dr(e).position;e.style.position=t==="absolute"||t==="fixed"?t:"relative"},nm=function(e,t){for(var n in t)n in e||(e[n]=t[n]);return e},ts=function(e,t){var n=t&&dr(e)[Ad]!=="matrix(1, 0, 0, 1, 0, 0)"&&nt.to(e,{x:0,y:0,xPercent:0,yPercent:0,rotation:0,rotationX:0,rotationY:0,scale:1,skewX:0,skewY:0}).progress(1),i=e.getBoundingClientRect?e.getBoundingClientRect():e.scrollingElement.getBoundingClientRect();return n&&n.progress(0).kill(),i},zu=function(e,t){var n=t.d2;return e["offset"+n]||e["client"+n]||0},Jg=function(e){var t=[],n=e.labels,i=e.duration(),s;for(s in n)t.push(n[s]/i);return t},Yx=function(e){return function(t){return nt.utils.snap(Jg(e),t)}},rp=function(e){var t=nt.utils.snap(e),n=Array.isArray(e)&&e.slice(0).sort(function(i,s){return i-s});return n?function(i,s,o){o===void 0&&(o=.001);var a;if(!s)return t(i);if(s>0){for(i-=o,a=0;a<n.length;a++)if(n[a]>=i)return n[a];return n[a-1]}else for(a=n.length,i+=o;a--;)if(n[a]<=i)return n[a];return n[0]}:function(i,s,o){o===void 0&&(o=.001);var a=t(i);return!s||Math.abs(a-i)<o||a-i<0==s<0?a:t(s<0?i-e:i+e)}},$x=function(e){return function(t,n){return rp(Jg(e))(t,n.direction)}},mc=function(e,t,n,i){return n.split(",").forEach(function(s){return e(t,s,i)})},Yn=function(e,t,n,i,s){return e.addEventListener(t,n,{passive:!i,capture:!!s})},Xn=function(e,t,n,i){return e.removeEventListener(t,n,!!i)},gc=function(e,t,n){n=n&&n.wheelHandler,n&&(e(t,"wheel",n),e(t,"touchmove",n))},im={startColor:"green",endColor:"red",indent:0,fontSize:"16px",fontWeight:"normal"},vc={toggleActions:"play",anticipatePin:0},Wu={top:0,left:0,center:.5,bottom:1,right:1},mu=function(e,t){if(ji(e)){var n=e.indexOf("="),i=~n?+(e.charAt(n-1)+1)*parseFloat(e.substr(n+1)):0;~n&&(e.indexOf("%")>n&&(i*=t/100),e=e.substr(0,n-1)),e=i+(e in Wu?Wu[e]*t:~e.indexOf("%")?parseFloat(e)*t/100:parseFloat(e)||0)}return e},_c=function(e,t,n,i,s,o,a,l){var c=s.startColor,u=s.endColor,h=s.fontSize,d=s.indent,f=s.fontWeight,m=qt.createElement("div"),v=Do(n)||Ls(n,"pinType")==="fixed",p=e.indexOf("scroller")!==-1,g=v?Vt:n.tagName==="IFRAME"?n.contentDocument.body:n,_=e.indexOf("start")!==-1,x=_?c:u,y="border-color:"+x+";font-size:"+h+";color:"+x+";font-weight:"+f+";pointer-events:none;white-space:nowrap;font-family:sans-serif,Arial;z-index:1000;padding:4px 8px;border-width:0;border-style:solid;";return y+="position:"+((p||l)&&v?"fixed;":"absolute;"),(p||l||!v)&&(y+=(i===Bn?tp:np)+":"+(o+parseFloat(d))+"px;"),a&&(y+="box-sizing:border-box;text-align:left;width:"+a.offsetWidth+"px;"),m._isStart=_,m.setAttribute("class","gsap-marker-"+e+(t?" marker-"+t:"")),m.style.cssText=y,m.innerText=t||t===0?e+"-"+t:e,g.children[0]?g.insertBefore(m,g.children[0]):g.appendChild(m),m._offset=m["offset"+i.op.d2],gu(m,0,i,_),m},gu=function(e,t,n,i){var s={display:"block"},o=n[i?"os2":"p2"],a=n[i?"p2":"os2"];e._isFlipped=i,s[n.a+"Percent"]=i?-100:0,s[n.a]=i?"1px":0,s["border"+o+Ia]=1,s["border"+a+Ia]=0,s[n.p]=t+"px",nt.set(e,s)},At=[],kd={},ql,rm=function(){return di()-_r>34&&(ql||(ql=requestAnimationFrame(as)))},Yo=function(){(!wi||!wi.isPressed||wi.startX>Vt.clientWidth)&&(Rt.cache++,wi?ql||(ql=requestAnimationFrame(as)):as(),_r||Fo("scrollStart"),_r=di())},Eh=function(){Xg=Ct.innerWidth,Vg=Ct.innerHeight},xl=function(e){Rt.cache++,(e===!0||!ui&&!Gg&&!qt.fullscreenElement&&!qt.webkitFullscreenElement&&(!Cd||Xg!==Ct.innerWidth||Math.abs(Ct.innerHeight-Vg)>Ct.innerHeight*.25))&&Hu.restart(!0)},No={},qx=[],Qg=function r(){return Xn(gt,"scrollEnd",r)||vo(!0)},Fo=function(e){return No[e]&&No[e].map(function(t){return t()})||qx},qi=[],ev=function(e){for(var t=0;t<qi.length;t+=5)(!e||qi[t+4]&&qi[t+4].query===e)&&(qi[t].style.cssText=qi[t+1],qi[t].getBBox&&qi[t].setAttribute("transform",qi[t+2]||""),qi[t+3].uncache=1)},tv=function(){Rt.cache++,Rt.forEach(function(e){return pi(e)&&(e.rec=e())})},sp=function(e,t){var n;for(Ei=0;Ei<At.length;Ei++)n=At[Ei],n&&(!t||n._ctx===t)&&(e?n.kill(1):n.revert(!0,!0));Is=!0,t&&ev(t),t||Fo("revert")},nv=function(e,t){Rt.cache++,(t||!Ai)&&Rt.forEach(function(n){return pi(n)&&n.cacheID++&&(n.rec=0)}),ji(e)&&(Qf=e,Ct.history.scrollRestoration!==e&&(Ct.history.scrollRestoration=e))},Ai,Eo=0,sm,jx=function(){if(sm!==Eo){var e=sm=Eo;requestAnimationFrame(function(){return e===Eo&&vo(!0)})}},iv=function(){Vt.appendChild(Ma),ep=!wi&&Ma.offsetHeight||Ct.innerHeight,Vt.removeChild(Ma)},om=function(e){return $l(".gsap-marker-start, .gsap-marker-end, .gsap-marker-scroller-start, .gsap-marker-scroller-end").forEach(function(t){return t.style.display=e?"none":"block"})},vo=function(e,t){if(Ji=qt.documentElement,Vt=qt.body,Jf=[Ct,qt,Ji,Vt],_r&&!e&&!Is){Yn(gt,"scrollEnd",Qg);return}iv(),Ai=gt.isRefreshing=!0,Is||tv();var n=Fo("refreshInit");Wg&&gt.sort(),t||sp(),Rt.forEach(function(i){pi(i)&&(i.smooth&&(i.target.style.scrollBehavior="auto"),i(0))}),At.slice(0).forEach(function(i){return i.refresh()}),Is=!1,At.forEach(function(i){if(i._subPinOffset&&i.pin){var s=i.vars.horizontal?"offsetWidth":"offsetHeight",o=i.pin[s];i.revert(!0,1),i.adjustPinSpacing(i.pin[s]-o),i.refresh()}}),Pd=1,om(!0),At.forEach(function(i){var s=Br(i.scroller,i._dir),o=i.vars.end==="max"||i._endClamp&&i.end>s,a=i._startClamp&&i.start>=s;(o||a)&&i.setPositions(a?s-1:i.start,o?Math.max(a?s:i.start+1,s):i.end,!0)}),om(!1),Pd=0,n.forEach(function(i){return i&&i.render&&i.render(-1)}),Rt.forEach(function(i){pi(i)&&(i.smooth&&requestAnimationFrame(function(){return i.target.style.scrollBehavior="smooth"}),i.rec&&i(i.rec))}),nv(Qf,1),Hu.pause(),Eo++,Ai=2,as(2),At.forEach(function(i){return pi(i.vars.onRefresh)&&i.vars.onRefresh(i)}),Ai=gt.isRefreshing=!1,Fo("refresh")},Ld=0,vu=1,Nl,as=function(e){if(e===2||!Ai&&!Is){gt.isUpdating=!0,Nl&&Nl.update(0);var t=At.length,n=di(),i=n-Th>=50,s=t&&At[0].scroll();if(vu=Ld>s?-1:1,Ai||(Ld=s),i&&(_r&&!ch&&n-_r>200&&(_r=0,Fo("scrollEnd")),ml=Th,Th=n),vu<0){for(Ei=t;Ei-- >0;)At[Ei]&&At[Ei].update(0,i);vu=1}else for(Ei=0;Ei<t;Ei++)At[Ei]&&At[Ei].update(0,i);gt.isUpdating=!1}ql=0},Id=[Kg,Zg,np,tp,hr+Dl,hr+kl,hr+Il,hr+Ll,"display","flexShrink","float","zIndex","gridColumnStart","gridColumnEnd","gridRowStart","gridRowEnd","gridArea","justifySelf","alignSelf","placeSelf","order"],_u=Id.concat([wo,To,"boxSizing","max"+Ia,"max"+ip,"position",hr,Cn,Cn+Il,Cn+kl,Cn+Dl,Cn+Ll]),Kx=function(e,t,n){Sa(n);var i=e._gsap;if(i.spacerIsNative)Sa(i.spacerState);else if(e._gsap.swappedIn){var s=t.parentNode;s&&(s.insertBefore(e,t),s.removeChild(t))}e._gsap.swappedIn=!1},Ah=function(e,t,n,i){if(!e._gsap.swappedIn){for(var s=Id.length,o=t.style,a=e.style,l;s--;)l=Id[s],o[l]=n[l];o.position=n.position==="absolute"?"absolute":"relative",n.display==="inline"&&(o.display="inline-block"),a[np]=a[tp]="auto",o.flexBasis=n.flexBasis||"auto",o.overflow="visible",o.boxSizing="border-box",o[wo]=zu(e,Ci)+Fn,o[To]=zu(e,Bn)+Fn,o[Cn]=a[hr]=a[Zg]=a[Kg]="0",Sa(i),a[wo]=a["max"+Ia]=n[wo],a[To]=a["max"+ip]=n[To],a[Cn]=n[Cn],e.parentNode!==t&&(e.parentNode.insertBefore(t,e),t.appendChild(e)),e._gsap.swappedIn=!0}},Zx=/([A-Z])/g,Sa=function(e){if(e){var t=e.t.style,n=e.length,i=0,s,o;for((e.t._gsap||nt.core.getCache(e.t)).uncache=1;i<n;i+=2)o=e[i+1],s=e[i],o?t[s]=o:t[s]&&t.removeProperty(s.replace(Zx,"-$1").toLowerCase())}},xc=function(e){for(var t=_u.length,n=e.style,i=[],s=0;s<t;s++)i.push(_u[s],n[_u[s]]);return i.t=e,i},Jx=function(e,t,n){for(var i=[],s=e.length,o=n?8:0,a;o<s;o+=2)a=e[o],i.push(a,a in t?t[a]:e[o+1]);return i.t=e.t,i},xu={left:0,top:0},am=function(e,t,n,i,s,o,a,l,c,u,h,d,f,m){pi(e)&&(e=e(l)),ji(e)&&e.substr(0,3)==="max"&&(e=d+(e.charAt(4)==="="?mu("0"+e.substr(3),n):0));var v=f?f.time():0,p,g,_;if(f&&f.seek(0),isNaN(e)||(e=+e),_l(e))f&&(e=nt.utils.mapRange(f.scrollTrigger.start,f.scrollTrigger.end,0,d,e)),a&&gu(a,n,i,!0);else{pi(t)&&(t=t(l));var x=(e||"0").split(" "),y,T,A,b;_=Ii(t,l)||Vt,y=ts(_)||{},(!y||!y.left&&!y.top)&&dr(_).display==="none"&&(b=_.style.display,_.style.display="block",y=ts(_),b?_.style.display=b:_.style.removeProperty("display")),T=mu(x[0],y[i.d]),A=mu(x[1]||"0",n),e=y[i.p]-c[i.p]-u+T+s-A,a&&gu(a,A,i,n-A<20||a._isStart&&A>20),n-=n-A}if(m&&(l[m]=e||-.001,e<0&&(e=0)),o){var L=e+n,S=o._isStart;p="scroll"+i.d2,gu(o,L,i,S&&L>20||!S&&(h?Math.max(Vt[p],Ji[p]):o.parentNode[p])<=L+1),h&&(c=ts(a),h&&(o.style[i.op.p]=c[i.op.p]-i.op.m-o._offset+Fn))}return f&&_&&(p=ts(_),f.seek(d),g=ts(_),f._caScrollDist=p[i.p]-g[i.p],e=e/f._caScrollDist*d),f&&f.seek(v),f?e:Math.round(e)},Qx=/(webkit|moz|length|cssText|inset)/i,lm=function(e,t,n,i){if(e.parentNode!==t){var s=e.style,o,a;if(t===Vt){e._stOrig=s.cssText,a=dr(e);for(o in a)!+o&&!Qx.test(o)&&a[o]&&typeof s[o]=="string"&&o!=="0"&&(s[o]=a[o]);s.top=n,s.left=i}else s.cssText=e._stOrig;nt.core.getCache(e).uncache=1,t.appendChild(e)}},rv=function(e,t,n){var i=t,s=i;return function(o){var a=Math.round(e());return a!==i&&a!==s&&Math.abs(a-i)>3&&Math.abs(a-s)>3&&(o=a,n&&n()),s=i,i=Math.round(o),i}},yc=function(e,t,n){var i={};i[t.p]="+="+n,nt.set(e,i)},cm=function(e,t){var n=Hs(e,t),i="_scroll"+t.p2,s=function o(a,l,c,u,h){var d=o.tween,f=l.onComplete,m={};c=c||n();var v=rv(n,c,function(){d.kill(),o.tween=0});return h=u&&h||0,u=u||a-c,d&&d.kill(),l[i]=a,l.inherit=!1,l.modifiers=m,m[i]=function(){return v(c+u*d.ratio+h*d.ratio*d.ratio)},l.onUpdate=function(){Rt.cache++,o.tween&&as()},l.onComplete=function(){o.tween=0,f&&f.call(d)},d=o.tween=nt.to(e,l),d};return e[i]=n,n.wheelHandler=function(){return s.tween&&s.tween.kill()&&(s.tween=0)},Yn(e,"wheel",n.wheelHandler),gt.isTouch&&Yn(e,"touchmove",n.wheelHandler),s},gt=(function(){function r(t,n){la||r.register(nt)||console.warn("Please gsap.registerPlugin(ScrollTrigger)"),Rd(this),this.init(t,n)}var e=r.prototype;return e.init=function(n,i){if(this.progress=this.start=0,this.vars&&this.kill(!0,!0),!gl){this.update=this.refresh=this.kill=Ir;return}n=nm(ji(n)||_l(n)||n.nodeType?{trigger:n}:n,vc);var s=n,o=s.onUpdate,a=s.toggleClass,l=s.id,c=s.onToggle,u=s.onRefresh,h=s.scrub,d=s.trigger,f=s.pin,m=s.pinSpacing,v=s.invalidateOnRefresh,p=s.anticipatePin,g=s.onScrubComplete,_=s.onSnapComplete,x=s.once,y=s.snap,T=s.pinReparent,A=s.pinSpacer,b=s.containerAnimation,L=s.fastScrollEnd,S=s.preventOverlaps,M=n.horizontal||n.containerAnimation&&n.horizontal!==!1?Ci:Bn,R=!h&&h!==0,U=Ii(n.scroller||Ct),H=nt.core.getCache(U),F=Do(U),Y=("pinType"in n?n.pinType:Ls(U,"pinType")||F&&"fixed")==="fixed",D=[n.onEnter,n.onLeave,n.onEnterBack,n.onLeaveBack],G=R&&n.toggleActions.split(" "),N="markers"in n?n.markers:vc.markers,ie=F?0:parseFloat(dr(U)["border"+M.p2+Ia])||0,k=this,se=n.onRefreshInit&&function(){return n.onRefreshInit(k)},_e=Gx(U,F,M),Me=Vx(U,F),X=0,q=0,Q=0,ee=Hs(U,M),$,V,te,le,ue,ge,I,ye,J,B,be,Re,Ae,P,E,j,ve,fe,me,he,Se,ke,st,Ee,De,$e,Qe,ze,ft,Be,rt,W,Pe,ce,pe,Oe,He,at,bt;if(k._startClamp=k._endClamp=!1,k._dir=M,p*=45,k.scroller=U,k.scroll=b?b.time.bind(b):ee,le=ee(),Is&&ee.rec==null&&(ee.rec=le),k.vars=n,i=i||n.animation,"refreshPriority"in n&&(Wg=1,n.refreshPriority===-9999&&(Nl=k)),H.tweenScroll=H.tweenScroll||{top:cm(U,Bn),left:cm(U,Ci)},k.tweenTo=$=H.tweenScroll[M.p],k.scrubDuration=function(We){Pe=_l(We)&&We,Pe?W?W.duration(We):W=nt.to(i,{ease:"expo",totalProgress:"+=0",inherit:!1,duration:Pe,paused:!0,onComplete:function(){return g&&g(k)}}):(W&&W.progress(1).kill(),W=0)},i&&(i.vars.lazy=!1,i._initted&&!k.isReverted||i.vars.immediateRender!==!1&&n.immediateRender!==!1&&i.duration()&&i.render(0,!0,!0),k.animation=i.pause(),i.scrollTrigger=k,k.scrubDuration(h),Be=0,l||(l=i.vars.id)),y&&((!ao(y)||y.push)&&(y={snapTo:y}),"scrollBehavior"in Vt.style&&nt.set(F?[Vt,Ji]:U,{scrollBehavior:"auto"}),Rt.forEach(function(We){return pi(We)&&We.target===(F?qt.scrollingElement||Ji:U)&&(We.smooth=!1)}),te=pi(y.snapTo)?y.snapTo:y.snapTo==="labels"?Yx(i):y.snapTo==="labelsDirectional"?$x(i):y.directional!==!1?function(We,Le){return rp(y.snapTo)(We,di()-q<500?0:Le.direction)}:nt.utils.snap(y.snapTo),ce=y.duration||{min:.1,max:2},ce=ao(ce)?Pl(ce.min,ce.max):Pl(ce,ce),pe=nt.delayedCall(y.delay||Pe/2||.1,function(){var We=ee(),Le=di()-q<500,qe=$.tween;if((Le||Math.abs(k.getVelocity())<10)&&!qe&&!ch&&X!==We){var Fe=(We-ge)/P,Dt=i&&!R?i.totalProgress():Fe,mt=Le?0:(Dt-rt)/(di()-ml)*1e3||0,ht=nt.utils.clamp(-Fe,1-Fe,Xo(mt/2)*mt/.185),Yt=Fe+(y.inertia===!1?0:ht),_t,it,Pt=y,It=Pt.onStart,kt=Pt.onInterrupt,fn=Pt.onComplete;if(_t=te(Yt,k),_l(_t)||(_t=Yt),it=Math.max(0,Math.round(ge+_t*P)),We<=I&&We>=ge&&it!==We){if(qe&&!qe._initted&&qe.data<=Xo(it-We))return;y.inertia===!1&&(ht=_t-Fe),$(it,{duration:ce(Xo(Math.max(Xo(Yt-Dt),Xo(_t-Dt))*.185/mt/.05||0)),ease:y.ease||"power3",data:Xo(it-We),onInterrupt:function(){return pe.restart(!0)&&kt&&Vo(k,kt)},onComplete:function(){k.update(),X=ee(),i&&!R&&(W?W.resetTo("totalProgress",_t,i._tTime/i._tDur):i.progress(_t)),Be=rt=i&&!R?i.totalProgress():k.progress,_&&_(k),fn&&Vo(k,fn)}},We,ht*P,it-We-ht*P),It&&Vo(k,It,$.tween)}}else k.isActive&&X!==We&&pe.restart(!0)}).pause()),l&&(kd[l]=k),d=k.trigger=Ii(d||f!==!0&&f),bt=d&&d._gsap&&d._gsap.stRevert,bt&&(bt=bt(k)),f=f===!0?d:Ii(f),ji(a)&&(a={targets:d,className:a}),f&&(m===!1||m===hr||(m=!m&&f.parentNode&&f.parentNode.style&&dr(f.parentNode).display==="flex"?!1:Cn),k.pin=f,V=nt.core.getCache(f),V.spacer?E=V.pinState:(A&&(A=Ii(A),A&&!A.nodeType&&(A=A.current||A.nativeElement),V.spacerIsNative=!!A,A&&(V.spacerState=xc(A))),V.spacer=fe=A||qt.createElement("div"),fe.classList.add("pin-spacer"),l&&fe.classList.add("pin-spacer-"+l),V.pinState=E=xc(f)),n.force3D!==!1&&nt.set(f,{force3D:!0}),k.spacer=fe=V.spacer,ft=dr(f),Ee=ft[m+M.os2],he=nt.getProperty(f),Se=nt.quickSetter(f,M.a,Fn),Ah(f,fe,ft),ve=xc(f)),N){Re=ao(N)?nm(N,im):im,B=_c("scroller-start",l,U,M,Re,0),be=_c("scroller-end",l,U,M,Re,0,B),me=B["offset"+M.op.d2];var tn=Ii(Ls(U,"content")||U);ye=this.markerStart=_c("start",l,tn,M,Re,me,0,b),J=this.markerEnd=_c("end",l,tn,M,Re,me,0,b),b&&(at=nt.quickSetter([ye,J],M.a,Fn)),!Y&&!(Wr.length&&Ls(U,"fixedMarkers")===!0)&&(Xx(F?Vt:U),nt.set([B,be],{force3D:!0}),$e=nt.quickSetter(B,M.a,Fn),ze=nt.quickSetter(be,M.a,Fn))}if(b){var Ve=b.vars.onUpdate,et=b.vars.onUpdateParams;b.eventCallback("onUpdate",function(){k.update(0,0,1),Ve&&Ve.apply(b,et||[])})}if(k.previous=function(){return At[At.indexOf(k)-1]},k.next=function(){return At[At.indexOf(k)+1]},k.revert=function(We,Le){if(!Le)return k.kill(!0);var qe=We!==!1||!k.enabled,Fe=ui;qe!==k.isReverted&&(qe&&(Oe=Math.max(ee(),k.scroll.rec||0),Q=k.progress,He=i&&i.progress()),ye&&[ye,J,B,be].forEach(function(Dt){return Dt.style.display=qe?"none":"block"}),qe&&(ui=k,k.update(qe)),f&&(!T||!k.isActive)&&(qe?Kx(f,fe,E):Ah(f,fe,dr(f),De)),qe||k.update(qe),ui=Fe,k.isReverted=qe)},k.refresh=function(We,Le,qe,Fe){if(!((ui||!k.enabled)&&!Le)){if(f&&We&&_r){Yn(r,"scrollEnd",Qg);return}!Ai&&se&&se(k),ui=k,$.tween&&!qe&&($.tween.kill(),$.tween=0),W&&W.pause(),v&&i&&(i.revert({kill:!1}).invalidate(),i.getChildren?i.getChildren(!0,!0,!1).forEach(function(yt){return yt.vars.immediateRender&&yt.render(0,!0,!0)}):i.vars.immediateRender&&i.render(0,!0,!0)),k.isReverted||k.revert(!0,!0),k._subPinOffset=!1;var Dt=_e(),mt=Me(),ht=b?b.duration():Br(U,M),Yt=P<=.01||!P,_t=0,it=Fe||0,Pt=ao(qe)?qe.end:n.end,It=n.endTrigger||d,kt=ao(qe)?qe.start:n.start||(n.start===0||!d?0:f?"0 0":"0 100%"),fn=k.pinnedContainer=n.pinnedContainer&&Ii(n.pinnedContainer,k),jn=d&&Math.max(0,At.indexOf(k))||0,$t=jn,zt,C,Z,ae,oe,K,Ce,Ye,Ze,Ke,lt,ct,ot;for(N&&ao(qe)&&(ct=nt.getProperty(B,M.p),ot=nt.getProperty(be,M.p));$t-- >0;)K=At[$t],K.end||K.refresh(0,1)||(ui=k),Ce=K.pin,Ce&&(Ce===d||Ce===f||Ce===fn)&&!K.isReverted&&(Ke||(Ke=[]),Ke.unshift(K),K.revert(!0,!0)),K!==At[$t]&&(jn--,$t--);for(pi(kt)&&(kt=kt(k)),kt=Jp(kt,"start",k),ge=am(kt,d,Dt,M,ee(),ye,B,k,mt,ie,Y,ht,b,k._startClamp&&"_startClamp")||(f?-.001:0),pi(Pt)&&(Pt=Pt(k)),ji(Pt)&&!Pt.indexOf("+=")&&(~Pt.indexOf(" ")?Pt=(ji(kt)?kt.split(" ")[0]:"")+Pt:(_t=mu(Pt.substr(2),Dt),Pt=ji(kt)?kt:(b?nt.utils.mapRange(0,b.duration(),b.scrollTrigger.start,b.scrollTrigger.end,ge):ge)+_t,It=d)),Pt=Jp(Pt,"end",k),I=Math.max(ge,am(Pt||(It?"100% 0":ht),It,Dt,M,ee()+_t,J,be,k,mt,ie,Y,ht,b,k._endClamp&&"_endClamp"))||-.001,_t=0,$t=jn;$t--;)K=At[$t]||{},Ce=K.pin,Ce&&K.start-K._pinPush<=ge&&!b&&K.end>0&&(zt=K.end-(k._startClamp?Math.max(0,K.start):K.start),(Ce===d&&K.start-K._pinPush<ge||Ce===fn)&&isNaN(kt)&&(_t+=zt*(1-K.progress)),Ce===f&&(it+=zt));if(ge+=_t,I+=_t,k._startClamp&&(k._startClamp+=_t),k._endClamp&&!Ai&&(k._endClamp=I||-.001,I=Math.min(I,Br(U,M))),P=I-ge||(ge-=.01)&&.001,Yt&&(Q=nt.utils.clamp(0,1,nt.utils.normalize(ge,I,Oe))),k._pinPush=it,ye&&_t&&(zt={},zt[M.a]="+="+_t,fn&&(zt[M.p]="-="+ee()),nt.set([ye,J],zt)),f&&!(Pd&&k.end>=Br(U,M)))zt=dr(f),ae=M===Bn,Z=ee(),ke=parseFloat(he(M.a))+it,!ht&&I>1&&(lt=(F?qt.scrollingElement||Ji:U).style,lt={style:lt,value:lt["overflow"+M.a.toUpperCase()]},F&&dr(Vt)["overflow"+M.a.toUpperCase()]!=="scroll"&&(lt.style["overflow"+M.a.toUpperCase()]="scroll")),Ah(f,fe,zt),ve=xc(f),C=ts(f,!0),Ye=Y&&Hs(U,ae?Ci:Bn)(),m?(De=[m+M.os2,P+it+Fn],De.t=fe,$t=m===Cn?zu(f,M)+P+it:0,$t&&(De.push(M.d,$t+Fn),fe.style.flexBasis!=="auto"&&(fe.style.flexBasis=$t+Fn)),Sa(De),fn&&At.forEach(function(yt){yt.pin===fn&&yt.vars.pinSpacing!==!1&&(yt._subPinOffset=!0)}),Y&&ee(Oe)):($t=zu(f,M),$t&&fe.style.flexBasis!=="auto"&&(fe.style.flexBasis=$t+Fn)),Y&&(oe={top:C.top+(ae?Z-ge:Ye)+Fn,left:C.left+(ae?Ye:Z-ge)+Fn,boxSizing:"border-box",position:"fixed"},oe[wo]=oe["max"+Ia]=Math.ceil(C.width)+Fn,oe[To]=oe["max"+ip]=Math.ceil(C.height)+Fn,oe[hr]=oe[hr+Il]=oe[hr+kl]=oe[hr+Dl]=oe[hr+Ll]="0",oe[Cn]=zt[Cn],oe[Cn+Il]=zt[Cn+Il],oe[Cn+kl]=zt[Cn+kl],oe[Cn+Dl]=zt[Cn+Dl],oe[Cn+Ll]=zt[Cn+Ll],j=Jx(E,oe,T),Ai&&ee(0)),i?(Ze=i._initted,bh(1),i.render(i.duration(),!0,!0),st=he(M.a)-ke+P+it,Qe=Math.abs(P-st)>1,Y&&Qe&&j.splice(j.length-2,2),i.render(0,!0,!0),Ze||i.invalidate(!0),i.parent||i.totalTime(i.totalTime()),bh(0)):st=P,lt&&(lt.value?lt.style["overflow"+M.a.toUpperCase()]=lt.value:lt.style.removeProperty("overflow-"+M.a));else if(d&&ee()&&!b)for(C=d.parentNode;C&&C!==Vt;)C._pinOffset&&(ge-=C._pinOffset,I-=C._pinOffset),C=C.parentNode;Ke&&Ke.forEach(function(yt){return yt.revert(!1,!0)}),k.start=ge,k.end=I,le=ue=Ai?Oe:ee(),!b&&!Ai&&!Is&&(le<Oe&&ee(Oe),k.scroll.rec=0),k.revert(!1,!0),q=di(),pe&&(X=-1,pe.restart(!0)),ui=0,i&&R&&(i._initted||He)&&i.progress()!==He&&i.progress(He||0,!0).render(i.time(),!0,!0),(Yt||Q!==k.progress||b||v||i&&!i._initted)&&(i&&!R&&(i._initted||Q||i.vars.immediateRender!==!1)&&i.totalProgress(b&&ge<-.001&&!Q?nt.utils.normalize(ge,I,0):Q,!0),k.progress=Yt||(le-ge)/P===Q?0:Q),f&&m&&(fe._pinOffset=Math.round(k.progress*st)),W&&W.invalidate(),isNaN(ct)||(ct-=nt.getProperty(B,M.p),ot-=nt.getProperty(be,M.p),yc(B,M,ct),yc(ye,M,ct-(Fe||0)),yc(be,M,ot),yc(J,M,ot-(Fe||0))),Yt&&!Ai&&k.update(),u&&!Ai&&!Ae&&(Ae=!0,u(k),Ae=!1)}},k.getVelocity=function(){return(ee()-ue)/(di()-ml)*1e3||0},k.endAnimation=function(){el(k.callbackAnimation),i&&(W?W.progress(1):i.paused()?R||el(i,k.direction<0,1):el(i,i.reversed()))},k.labelToScroll=function(We){return i&&i.labels&&(ge||k.refresh()||ge)+i.labels[We]/i.duration()*P||0},k.getTrailing=function(We){var Le=At.indexOf(k),qe=k.direction>0?At.slice(0,Le).reverse():At.slice(Le+1);return(ji(We)?qe.filter(function(Fe){return Fe.vars.preventOverlaps===We}):qe).filter(function(Fe){return k.direction>0?Fe.end<=ge:Fe.start>=I})},k.update=function(We,Le,qe){if(!(b&&!qe&&!We)){var Fe=Ai===!0?Oe:k.scroll(),Dt=We?0:(Fe-ge)/P,mt=Dt<0?0:Dt>1?1:Dt||0,ht=k.progress,Yt,_t,it,Pt,It,kt,fn,jn;if(Le&&(ue=le,le=b?ee():Fe,y&&(rt=Be,Be=i&&!R?i.totalProgress():mt)),p&&f&&!ui&&!fc&&_r&&(!mt&&ge<Fe+(Fe-ue)/(di()-ml)*p?mt=1e-4:mt===1&&I>Fe+(Fe-ue)/(di()-ml)*p&&(mt=.9999)),mt!==ht&&k.enabled){if(Yt=k.isActive=!!mt&&mt<1,_t=!!ht&&ht<1,kt=Yt!==_t,It=kt||!!mt!=!!ht,k.direction=mt>ht?1:-1,k.progress=mt,It&&!ui&&(it=mt&&!ht?0:mt===1?1:ht===1?2:3,R&&(Pt=!kt&&G[it+1]!=="none"&&G[it+1]||G[it],jn=i&&(Pt==="complete"||Pt==="reset"||Pt in i))),S&&(kt||jn)&&(jn||h||!i)&&(pi(S)?S(k):k.getTrailing(S).forEach(function(Z){return Z.endAnimation()})),R||(W&&!ui&&!fc?(W._dp._time-W._start!==W._time&&W.render(W._dp._time-W._start),W.resetTo?W.resetTo("totalProgress",mt,i._tTime/i._tDur):(W.vars.totalProgress=mt,W.invalidate().restart())):i&&i.totalProgress(mt,!!(ui&&(q||We)))),f){if(We&&m&&(fe.style[m+M.os2]=Ee),!Y)Se(vl(ke+st*mt));else if(It){if(fn=!We&&mt>ht&&I+1>Fe&&Fe+1>=Br(U,M),T)if(!We&&(Yt||fn)){var $t=ts(f,!0),zt=Fe-ge;lm(f,Vt,$t.top+(M===Bn?zt:0)+Fn,$t.left+(M===Bn?0:zt)+Fn)}else lm(f,fe);Sa(Yt||fn?j:ve),Qe&&mt<1&&Yt||Se(ke+(mt===1&&!fn?st:0))}}y&&!$.tween&&!ui&&!fc&&pe.restart(!0),a&&(kt||x&&mt&&(mt<1||!wh))&&$l(a.targets).forEach(function(Z){return Z.classList[Yt||x?"add":"remove"](a.className)}),o&&!R&&!We&&o(k),It&&!ui?(R&&(jn&&(Pt==="complete"?i.pause().totalProgress(1):Pt==="reset"?i.restart(!0).pause():Pt==="restart"?i.restart(!0):i[Pt]()),o&&o(k)),(kt||!wh)&&(c&&kt&&Vo(k,c),D[it]&&Vo(k,D[it]),x&&(mt===1?k.kill(!1,1):D[it]=0),kt||(it=mt===1?1:3,D[it]&&Vo(k,D[it]))),L&&!Yt&&Math.abs(k.getVelocity())>(_l(L)?L:2500)&&(el(k.callbackAnimation),W?W.progress(1):el(i,Pt==="reverse"?1:!mt,1))):R&&o&&!ui&&o(k)}if(ze){var C=b?Fe/b.duration()*(b._caScrollDist||0):Fe;$e(C+(B._isFlipped?1:0)),ze(C)}at&&at(-Fe/b.duration()*(b._caScrollDist||0))}},k.enable=function(We,Le){k.enabled||(k.enabled=!0,Yn(U,"resize",xl),F||Yn(U,"scroll",Yo),se&&Yn(r,"refreshInit",se),We!==!1&&(k.progress=Q=0,le=ue=X=ee()),Le!==!1&&k.refresh())},k.getTween=function(We){return We&&$?$.tween:W},k.setPositions=function(We,Le,qe,Fe){if(b){var Dt=b.scrollTrigger,mt=b.duration(),ht=Dt.end-Dt.start;We=Dt.start+ht*We/mt,Le=Dt.start+ht*Le/mt}k.refresh(!1,!1,{start:Qp(We,qe&&!!k._startClamp),end:Qp(Le,qe&&!!k._endClamp)},Fe),k.update()},k.adjustPinSpacing=function(We){if(De&&We){var Le=De.indexOf(M.d)+1;De[Le]=parseFloat(De[Le])+We+Fn,De[1]=parseFloat(De[1])+We+Fn,Sa(De)}},k.disable=function(We,Le){if(We!==!1&&k.revert(!0,!0),k.enabled&&(k.enabled=k.isActive=!1,Le||W&&W.pause(),Oe=0,V&&(V.uncache=1),se&&Xn(r,"refreshInit",se),pe&&(pe.pause(),$.tween&&$.tween.kill()&&($.tween=0)),!F)){for(var qe=At.length;qe--;)if(At[qe].scroller===U&&At[qe]!==k)return;Xn(U,"resize",xl),F||Xn(U,"scroll",Yo)}},k.kill=function(We,Le){k.disable(We,Le),W&&!Le&&W.kill(),l&&delete kd[l];var qe=At.indexOf(k);qe>=0&&At.splice(qe,1),qe===Ei&&vu>0&&Ei--,qe=0,At.forEach(function(Fe){return Fe.scroller===k.scroller&&(qe=1)}),qe||Ai||Is||(k.scroll.rec=0),i&&(i.scrollTrigger=null,We&&i.revert({kill:!1}),Le||i.kill()),ye&&[ye,J,B,be].forEach(function(Fe){return Fe.parentNode&&Fe.parentNode.removeChild(Fe)}),Nl===k&&(Nl=0),f&&(V&&(V.uncache=1),qe=0,At.forEach(function(Fe){return Fe.pin===f&&qe++}),qe||(V.spacer=0)),n.onKill&&n.onKill(k)},At.push(k),k.enable(!1,!1),bt&&bt(k),i&&i.add&&!P){var xt=k.update;k.update=function(){k.update=xt,Rt.cache++,ge||I||k.refresh()},nt.delayedCall(.01,k.update),P=.01,ge=I=0}else k.refresh();f&&jx()},r.register=function(n){return la||(nt=n||$g(),Yg()&&window.document&&r.enable(),la=gl),la},r.defaults=function(n){if(n)for(var i in n)vc[i]=n[i];return vc},r.disable=function(n,i){gl=0,At.forEach(function(o){return o[i?"kill":"disable"](n)}),Xn(Ct,"wheel",Yo),Xn(qt,"scroll",Yo),clearInterval(dc),Xn(qt,"touchcancel",Ir),Xn(Vt,"touchstart",Ir),mc(Xn,qt,"pointerdown,touchstart,mousedown",em),mc(Xn,qt,"pointerup,touchend,mouseup",tm),Hu.kill(),pc(Xn);for(var s=0;s<Rt.length;s+=3)gc(Xn,Rt[s],Rt[s+1]),gc(Xn,Rt[s],Rt[s+2])},r.enable=function(){if(Ct=window,qt=document,Ji=qt.documentElement,Vt=qt.body,nt){if($l=nt.utils.toArray,Pl=nt.utils.clamp,Rd=nt.core.context||Ir,bh=nt.core.suppressOverwrites||Ir,Qf=Ct.history.scrollRestoration||"auto",Ld=Ct.pageYOffset||0,nt.core.globals("ScrollTrigger",r),Vt){gl=1,Ma=document.createElement("div"),Ma.style.height="100vh",Ma.style.position="absolute",iv(),Wx(),En.register(nt),r.isTouch=En.isTouch,Ms=En.isTouch&&/(iPad|iPhone|iPod|Mac)/g.test(navigator.userAgent),Cd=En.isTouch===1,Yn(Ct,"wheel",Yo),Jf=[Ct,qt,Ji,Vt],nt.matchMedia?(r.matchMedia=function(u){var h=nt.matchMedia(),d;for(d in u)h.add(d,u[d]);return h},nt.addEventListener("matchMediaInit",function(){tv(),sp()}),nt.addEventListener("matchMediaRevert",function(){return ev()}),nt.addEventListener("matchMedia",function(){vo(0,1),Fo("matchMedia")}),nt.matchMedia().add("(orientation: portrait)",function(){return Eh(),Eh})):console.warn("Requires GSAP 3.11.0 or later"),Eh(),Yn(qt,"scroll",Yo);var n=Vt.hasAttribute("style"),i=Vt.style,s=i.borderTopStyle,o=nt.core.Animation.prototype,a,l;for(o.revert||Object.defineProperty(o,"revert",{value:function(){return this.time(-.01,!0)}}),i.borderTopStyle="solid",a=ts(Vt),Bn.m=Math.round(a.top+Bn.sc())||0,Ci.m=Math.round(a.left+Ci.sc())||0,s?i.borderTopStyle=s:i.removeProperty("border-top-style"),n||(Vt.setAttribute("style",""),Vt.removeAttribute("style")),dc=setInterval(rm,250),nt.delayedCall(.5,function(){return fc=0}),Yn(qt,"touchcancel",Ir),Yn(Vt,"touchstart",Ir),mc(Yn,qt,"pointerdown,touchstart,mousedown",em),mc(Yn,qt,"pointerup,touchend,mouseup",tm),Ad=nt.utils.checkPrefix("transform"),_u.push(Ad),la=di(),Hu=nt.delayedCall(.2,vo).pause(),ca=[qt,"visibilitychange",function(){var u=Ct.innerWidth,h=Ct.innerHeight;qt.hidden?(Kp=u,Zp=h):(Kp!==u||Zp!==h)&&xl()},qt,"DOMContentLoaded",vo,Ct,"load",vo,Ct,"resize",xl],pc(Yn),At.forEach(function(u){return u.enable(0,1)}),l=0;l<Rt.length;l+=3)gc(Xn,Rt[l],Rt[l+1]),gc(Xn,Rt[l],Rt[l+2])}else if(qt){var c=function u(){r.enable(),qt.removeEventListener("DOMContentLoaded",u)};qt.addEventListener("DOMContentLoaded",c)}}},r.config=function(n){"limitCallbacks"in n&&(wh=!!n.limitCallbacks);var i=n.syncInterval;i&&clearInterval(dc)||(dc=i)&&setInterval(rm,i),"ignoreMobileResize"in n&&(Cd=r.isTouch===1&&n.ignoreMobileResize),"autoRefreshEvents"in n&&(pc(Xn)||pc(Yn,n.autoRefreshEvents||"none"),Gg=(n.autoRefreshEvents+"").indexOf("resize")===-1)},r.scrollerProxy=function(n,i){var s=Ii(n),o=Rt.indexOf(s),a=Do(s);~o&&Rt.splice(o,a?6:2),i&&(a?Wr.unshift(Ct,i,Vt,i,Ji,i):Wr.unshift(s,i))},r.clearMatchMedia=function(n){At.forEach(function(i){return i._ctx&&i._ctx.query===n&&i._ctx.kill(!0,!0)})},r.isInViewport=function(n,i,s){var o=(ji(n)?Ii(n):n).getBoundingClientRect(),a=o[s?wo:To]*i||0;return s?o.right-a>0&&o.left+a<Ct.innerWidth:o.bottom-a>0&&o.top+a<Ct.innerHeight},r.positionInViewport=function(n,i,s){ji(n)&&(n=Ii(n));var o=n.getBoundingClientRect(),a=o[s?wo:To],l=i==null?a/2:i in Wu?Wu[i]*a:~i.indexOf("%")?parseFloat(i)*a/100:parseFloat(i)||0;return s?(o.left+l)/Ct.innerWidth:(o.top+l)/Ct.innerHeight},r.killAll=function(n){if(At.slice(0).forEach(function(s){return s.vars.id!=="ScrollSmoother"&&s.kill()}),n!==!0){var i=No.killAll||[];No={},i.forEach(function(s){return s()})}},r})();gt.version="3.15.1";gt.saveStyles=function(r){return r?$l(r).forEach(function(e){if(e&&e.style){var t=qi.indexOf(e);t>=0&&qi.splice(t,5),qi.push(e,e.style.cssText,e.getBBox&&e.getAttribute("transform"),nt.core.getCache(e),Rd())}}):qi};gt.revert=function(r,e){return sp(!r,e)};gt.create=function(r,e){return new gt(r,e)};gt.refresh=function(r){return r?xl(!0):(la||gt.register())&&vo(!0)};gt.update=function(r){return++Rt.cache&&as(r===!0?2:0)};gt.clearScrollMemory=nv;gt.maxScroll=function(r,e){return Br(r,e?Ci:Bn)};gt.getScrollFunc=function(r,e){return Hs(Ii(r),e?Ci:Bn)};gt.getById=function(r){return kd[r]};gt.getAll=function(){return At.filter(function(r){return r.vars.id!=="ScrollSmoother"})};gt.isScrolling=function(){return!!_r};gt.snapDirectional=rp;gt.addEventListener=function(r,e){var t=No[r]||(No[r]=[]);~t.indexOf(e)||t.push(e)};gt.removeEventListener=function(r,e){var t=No[r],n=t&&t.indexOf(e);n>=0&&t.splice(n,1)};gt.batch=function(r,e){var t=[],n={},i=e.interval||.016,s=e.batchMax||1e9,o=function(c,u){var h=[],d=[],f=nt.delayedCall(i,function(){u(h,d),h=[],d=[]}).pause();return function(m){h.length||f.restart(!0),h.push(m.trigger),d.push(m),s<=h.length&&f.progress(1)}},a;for(a in e)n[a]=a.substr(0,2)==="on"&&pi(e[a])&&a!=="onRefreshInit"?o(a,e[a]):e[a];return pi(s)&&(s=s(),Yn(gt,"refresh",function(){return s=e.batchMax()})),$l(r).forEach(function(l){var c={};for(a in n)c[a]=n[a];c.trigger=l,t.push(gt.create(c))}),t};var um=function(e,t,n,i){return t>i?e(i):t<0&&e(0),n>i?(i-t)/(n-t):n<0?t/(t-n):1},Ch=function r(e,t){t===!0?e.style.removeProperty("touch-action"):e.style.touchAction=t===!0?"auto":t?"pan-"+t+(En.isTouch?" pinch-zoom":""):"none",e===Ji&&r(Vt,t)},Mc={auto:1,scroll:1},ey=function(e){var t=e.event,n=e.target,i=e.axis,s=(t.changedTouches?t.changedTouches[0]:t).target,o=s._gsap||nt.core.getCache(s),a=di(),l;if(!o._isScrollT||a-o._isScrollT>2e3){for(;s&&s!==Vt&&(s.scrollHeight<=s.clientHeight&&s.scrollWidth<=s.clientWidth||!(Mc[(l=dr(s)).overflowY]||Mc[l.overflowX]));)s=s.parentNode;o._isScroll=s&&s!==n&&!Do(s)&&(Mc[(l=dr(s)).overflowY]||Mc[l.overflowX]),o._isScrollT=a}(o._isScroll||i==="x")&&(t.stopPropagation(),t._gsapAllow=!0)},sv=function(e,t,n,i){return En.create({target:e,capture:!0,debounce:!1,lockAxis:!0,type:t,onWheel:i=i&&ey,onPress:i,onDrag:i,onScroll:i,onEnable:function(){return n&&Yn(qt,En.eventTypes[0],dm,!1,!0)},onDisable:function(){return Xn(qt,En.eventTypes[0],dm,!0)}})},ty=/(input|label|select|textarea)/i,hm,dm=function(e){var t=ty.test(e.target.tagName);(t||hm)&&(e._gsapAllow=!0,hm=t)},ny=function(e){ao(e)||(e={}),e.preventDefault=e.isNormalizer=e.allowClicks=!0,e.type||(e.type="wheel,touch"),e.debounce=!!e.debounce,e.id=e.id||"normalizer";var t=e,n=t.normalizeScrollX,i=t.momentum,s=t.allowNestedScroll,o=t.onRelease,a,l,c=Ii(e.target)||Ji,u=nt.core.globals().ScrollSmoother,h=u&&u.get(),d=Ms&&(e.content&&Ii(e.content)||h&&e.content!==!1&&!h.smooth()&&h.content()),f=Hs(c,Bn),m=Hs(c,Ci),v=1,p=(En.isTouch&&Ct.visualViewport?Ct.visualViewport.scale*Ct.visualViewport.width:Ct.outerWidth)/Ct.innerWidth,g=0,_=pi(i)?function(){return i(a)}:function(){return i||2.8},x,y,T=sv(c,e.type,!0,s),A=function(){return y=!1},b=Ir,L=Ir,S=function(){l=Br(c,Bn),L=Pl(Ms?1:0,l),n&&(b=Pl(0,Br(c,Ci))),x=Eo},M=function(){d._gsap.y=vl(parseFloat(d._gsap.y)+f.offset)+"px",d.style.transform="matrix3d(1, 0, 0, 0, 0, 1, 0, 0, 0, 0, 1, 0, 0, "+parseFloat(d._gsap.y)+", 0, 1)",f.offset=f.cacheID=0},R=function(){if(y){requestAnimationFrame(A);var N=vl(a.deltaY/2),ie=L(f.v-N);if(d&&ie!==f.v+f.offset){f.offset=ie-f.v;var k=vl((parseFloat(d&&d._gsap.y)||0)-f.offset);d.style.transform="matrix3d(1, 0, 0, 0, 0, 1, 0, 0, 0, 0, 1, 0, 0, "+k+", 0, 1)",d._gsap.y=k+"px",f.cacheID=Rt.cache,as()}return!0}f.offset&&M(),y=!0},U,H,F,Y,D=function(){S(),U.isActive()&&U.vars.scrollY>l&&(f()>l?U.progress(1)&&f(l):U.resetTo("scrollY",l))};return d&&nt.set(d,{y:"+=0"}),e.ignoreCheck=function(G){return Ms&&G.type==="touchmove"&&R()||v>1.05&&G.type!=="touchstart"||a.isGesturing||G.touches&&G.touches.length>1},e.onPress=function(){y=!1;var G=v;v=vl((Ct.visualViewport&&Ct.visualViewport.scale||1)/p),U.pause(),G!==v&&Ch(c,v>1.01?!0:n?!1:"x"),H=m(),F=f(),S(),x=Eo},e.onRelease=e.onGestureStart=function(G,N){if(f.offset&&M(),!N)Y.restart(!0);else{Rt.cache++;var ie=_(),k,se;n&&(k=m(),se=k+ie*.05*-G.velocityX/.227,ie*=um(m,k,se,Br(c,Ci)),U.vars.scrollX=b(se)),k=f(),se=k+ie*.05*-G.velocityY/.227,ie*=um(f,k,se,Br(c,Bn)),U.vars.scrollY=L(se),U.invalidate().duration(ie).play(.01),(Ms&&U.vars.scrollY>=l||k>=l-1)&&nt.to({},{onUpdate:D,duration:ie})}o&&o(G)},e.onWheel=function(){U._ts&&U.pause(),di()-g>1e3&&(x=0,g=di())},e.onChange=function(G,N,ie,k,se){if(Eo!==x&&S(),N&&n&&m(b(k[2]===N?H+(G.startX-G.x):m()+N-k[1])),ie){f.offset&&M();var _e=se[2]===ie,Me=_e?F+G.startY-G.y:f()+ie-se[1],X=L(Me);_e&&Me!==X&&(F+=X-Me),f(X)}(ie||N)&&as()},e.onEnable=function(){Ch(c,n?!1:"x"),gt.addEventListener("refresh",D),Yn(Ct,"resize",D),f.smooth&&(f.target.style.scrollBehavior="auto",f.smooth=m.smooth=!1),T.enable()},e.onDisable=function(){Ch(c,!0),Xn(Ct,"resize",D),gt.removeEventListener("refresh",D),T.kill()},e.lockAxis=e.lockAxis!==!1,a=new En(e),a.iOS=Ms,Ms&&!f()&&f(1),Ms&&nt.ticker.add(Ir),Y=a._dc,U=nt.to(a,{ease:"power4",paused:!0,inherit:!1,scrollX:n?"+=0.1":"+=0",scrollY:"+=0.1",modifiers:{scrollY:rv(f,f(),function(){return U.pause()})},onUpdate:as,onComplete:Y.vars.onComplete}),a};gt.sort=function(r){if(pi(r))return At.sort(r);var e=Ct.pageYOffset||0;return gt.getAll().forEach(function(t){return t._sortY=t.trigger?e+t.trigger.getBoundingClientRect().top:t.start+Ct.innerHeight}),At.sort(r||function(t,n){return(t.vars.refreshPriority||0)*-1e6+(t.vars.containerAnimation?1e6:t._sortY)-((n.vars.containerAnimation?1e6:n._sortY)+(n.vars.refreshPriority||0)*-1e6)})};gt.observe=function(r){return new En(r)};gt.normalizeScroll=function(r){if(typeof r>"u")return wi;if(r===!0&&wi)return wi.enable();if(r===!1){wi&&wi.kill(),wi=r;return}var e=r instanceof En?r:ny(r);return wi&&wi.target===e.target&&wi.kill(),Do(e.target)&&(wi=e),e};gt.core={_getVelocityProp:Ed,_inputObserver:sv,_scrollers:Rt,_proxies:Wr,bridge:{ss:function(){_r||Fo("scrollStart"),_r=di()},ref:function(){return ui}}};$g()&&nt.registerPlugin(gt);var fm="1.3.29";function ov(r,e,t){return Math.max(r,Math.min(e,t))}function iy(r,e,t){return(1-t)*r+t*e}function ry(r,e,t,n){return iy(r,e,1-Math.exp(-t*n))}function sy(r,e){return(r%e+e)%e}const oy=.5;var ay=class{constructor(){tt(this,"isRunning",!1);tt(this,"value",0);tt(this,"from",0);tt(this,"to",0);tt(this,"currentTime",0);tt(this,"lerp");tt(this,"duration");tt(this,"easing");tt(this,"onUpdate")}advance(r){var t;if(!this.isRunning)return;let e=!1;if(this.duration&&this.easing){this.currentTime+=r;const n=ov(0,this.currentTime/this.duration,1);e=n>=1;const i=e?1:this.easing(n);this.value=this.from+(this.to-this.from)*i}else this.lerp?(this.value=ry(this.value,this.to,this.lerp*60,r),Math.abs(this.to-this.value)<oy&&(this.value=this.to,e=!0)):(this.value=this.to,e=!0);e&&this.stop(),(t=this.onUpdate)==null||t.call(this,this.value,e)}stop(){this.isRunning=!1}fromTo(r,e,{lerp:t,duration:n,easing:i,onStart:s,onUpdate:o}){this.from=this.value=r,this.to=e,this.lerp=t,this.duration=n,this.easing=i,this.currentTime=0,this.isRunning=!0,s==null||s(),this.onUpdate=o}};function ly(r,e){let t;return function(...n){clearTimeout(t),t=setTimeout(()=>{t=void 0,r.apply(this,n)},e)}}var cy=class{constructor(r,e,{autoResize:t=!0,debounce:n=250}={}){tt(this,"wrapper");tt(this,"content");tt(this,"width",0);tt(this,"height",0);tt(this,"scrollHeight",0);tt(this,"scrollWidth",0);tt(this,"debouncedResize");tt(this,"wrapperResizeObserver");tt(this,"contentResizeObserver");tt(this,"resize",()=>{this.onWrapperResize(),this.onContentResize()});tt(this,"onWrapperResize",()=>{this.wrapper instanceof Window?(this.width=window.innerWidth,this.height=window.innerHeight):(this.width=this.wrapper.clientWidth,this.height=this.wrapper.clientHeight)});tt(this,"onContentResize",()=>{this.wrapper instanceof Window?(this.scrollHeight=this.content.scrollHeight,this.scrollWidth=this.content.scrollWidth):(this.scrollHeight=this.wrapper.scrollHeight,this.scrollWidth=this.wrapper.scrollWidth)});this.wrapper=r,this.content=e,t&&(this.debouncedResize=ly(this.resize,n),this.wrapper instanceof Window?window.addEventListener("resize",this.debouncedResize):(this.wrapperResizeObserver=new ResizeObserver(this.debouncedResize),this.wrapperResizeObserver.observe(this.wrapper)),this.contentResizeObserver=new ResizeObserver(this.debouncedResize),this.contentResizeObserver.observe(this.content)),this.resize()}destroy(){var r,e;(r=this.wrapperResizeObserver)==null||r.disconnect(),(e=this.contentResizeObserver)==null||e.disconnect(),this.wrapper===window&&this.debouncedResize&&window.removeEventListener("resize",this.debouncedResize)}get limit(){return{x:this.scrollWidth-this.width,y:this.scrollHeight-this.height}}},av=class{constructor(){tt(this,"events",{})}emit(r,...e){var n;const t=this.events[r]||[];for(let i=0,s=t.length;i<s;i++)(n=t[i])==null||n.call(t,...e)}on(r,e){return this.events[r]?this.events[r].push(e):this.events[r]=[e],()=>{var t;this.events[r]=(t=this.events[r])==null?void 0:t.filter(n=>e!==n)}}off(r,e){var t;this.events[r]=(t=this.events[r])==null?void 0:t.filter(n=>e!==n)}destroy(){this.events={}}};const uy=100/6,ps={passive:!1};function pm(r,e){return r===1?uy:r===2?e:1}var hy=class{constructor(r,e={wheelMultiplier:1,touchMultiplier:1}){tt(this,"element");tt(this,"options");tt(this,"touchStart",{x:0,y:0});tt(this,"lastDelta",{x:0,y:0});tt(this,"window",{width:0,height:0});tt(this,"emitter",new av);tt(this,"onTouchStart",r=>{const{clientX:e,clientY:t}=r.targetTouches?r.targetTouches[0]:r;this.touchStart.x=e,this.touchStart.y=t,this.lastDelta={x:0,y:0},this.emitter.emit("scroll",{deltaX:0,deltaY:0,event:r})});tt(this,"onTouchMove",r=>{const{clientX:e,clientY:t}=r.targetTouches?r.targetTouches[0]:r,n=-(e-this.touchStart.x)*this.options.touchMultiplier,i=-(t-this.touchStart.y)*this.options.touchMultiplier;this.touchStart.x=e,this.touchStart.y=t,this.lastDelta={x:n,y:i},this.emitter.emit("scroll",{deltaX:n,deltaY:i,event:r})});tt(this,"onTouchEnd",r=>{this.emitter.emit("scroll",{deltaX:this.lastDelta.x,deltaY:this.lastDelta.y,event:r})});tt(this,"onWheel",r=>{let{deltaX:e,deltaY:t,deltaMode:n}=r;const i=pm(n,this.window.width),s=pm(n,this.window.height);e*=i,t*=s,e*=this.options.wheelMultiplier,t*=this.options.wheelMultiplier,this.emitter.emit("scroll",{deltaX:e,deltaY:t,event:r})});tt(this,"onWindowResize",()=>{this.window={width:window.innerWidth,height:window.innerHeight}});this.element=r,this.options=e,window.addEventListener("resize",this.onWindowResize),this.onWindowResize(),this.element.addEventListener("wheel",this.onWheel,ps),this.element.addEventListener("touchstart",this.onTouchStart,ps),this.element.addEventListener("touchmove",this.onTouchMove,ps),this.element.addEventListener("touchend",this.onTouchEnd,ps)}on(r,e){return this.emitter.on(r,e)}destroy(){this.emitter.destroy(),window.removeEventListener("resize",this.onWindowResize),this.element.removeEventListener("wheel",this.onWheel,ps),this.element.removeEventListener("touchstart",this.onTouchStart,ps),this.element.removeEventListener("touchmove",this.onTouchMove,ps),this.element.removeEventListener("touchend",this.onTouchEnd,ps)}};const mm=r=>Math.min(1,1.001-2**(-10*r)),tl=new WeakMap;var dy=class lv{constructor({wrapper:e=window,content:t=document.documentElement,eventsTarget:n=e,smoothWheel:i=!0,syncTouch:s=!1,syncTouchLerp:o=.075,touchInertiaExponent:a=1.7,duration:l,easing:c,lerp:u=.1,infinite:h=!1,orientation:d="vertical",gestureOrientation:f=d==="horizontal"?"both":"vertical",touchMultiplier:m=1,wheelMultiplier:v=1,autoResize:p=!0,prevent:g,virtualScroll:_,overscroll:x=!0,autoRaf:y=!1,anchors:T=!1,autoToggle:A=!1,allowNestedScroll:b=!1,__experimental__naiveDimensions:L=!1,naiveDimensions:S=L,stopInertiaOnNavigate:M=!1,respectReducedMotion:R=!0}={}){tt(this,"_isScrolling",!1);tt(this,"_isStopped",!1);tt(this,"_isLocked",!1);tt(this,"_preventNextNativeScrollEvent",!1);tt(this,"_resetVelocityTimeout",null);tt(this,"_rafId",null);tt(this,"_isDraggingSelection",!1);tt(this,"nestedInstances",new Set);tt(this,"_nestedSweepFrame",0);tt(this,"_isAdopted",!1);tt(this,"reducedMotionMediaQuery",window.matchMedia("(prefers-reduced-motion: reduce)"));tt(this,"isTouching");tt(this,"isIos");tt(this,"time",0);tt(this,"userData",{});tt(this,"lastVelocity",0);tt(this,"velocity",0);tt(this,"direction",0);tt(this,"options");tt(this,"targetScroll");tt(this,"animatedScroll");tt(this,"animate",new ay);tt(this,"emitter",new av);tt(this,"dimensions");tt(this,"virtualScroll");tt(this,"onScrollEnd",e=>{e instanceof CustomEvent||(this.isScrolling==="smooth"||this.isScrolling===!1)&&e.stopPropagation()});tt(this,"dispatchScrollendEvent",()=>{this.options.wrapper.dispatchEvent(new CustomEvent("scrollend",{bubbles:this.options.wrapper===window,detail:{lenisScrollEnd:!0}}))});tt(this,"onTransitionEnd",e=>{var t;(t=e.propertyName)!=null&&t.includes("overflow")&&e.target===this.rootElement&&this.checkOverflow()});tt(this,"onClick",e=>{const t=e.composedPath().filter(i=>i instanceof HTMLAnchorElement&&i.href).map(i=>new URL(i.href)),n=new URL(window.location.href);if(this.options.anchors){const i=t.find(s=>n.host===s.host&&n.pathname===s.pathname&&s.hash);if(i){const s=typeof this.options.anchors=="object"&&this.options.anchors?this.options.anchors:void 0,o=decodeURIComponent(i.hash);this.scrollTo(o,s);return}}if(this.options.stopInertiaOnNavigate&&t.some(i=>n.host===i.host&&n.pathname!==i.pathname)){this.reset();return}});tt(this,"onPointerDown",e=>{e.button===1&&this.reset()});tt(this,"onVirtualScroll",e=>{if(typeof this.options.virtualScroll=="function"&&this.options.virtualScroll(e)===!1)return;const{deltaX:t,deltaY:n,event:i}=e;if(this.emitter.emit("virtual-scroll",{deltaX:t,deltaY:n,event:i}),i.ctrlKey||i.lenisStopPropagation)return;const s=i.type.includes("touch"),o=i.type.includes("wheel");if(s&&this.isIos&&(i.type==="touchstart"&&(this._isDraggingSelection=this.isTouchOnSelectionHandle(i)),this._isDraggingSelection)){i.type==="touchend"&&(this._isDraggingSelection=!1);return}this.isTouching=i.type==="touchstart"||i.type==="touchmove";const a=t===0&&n===0;if(this.options.syncTouch&&s&&i.type==="touchstart"&&a&&!this.isStopped&&!this.isLocked){this.reset();return}const l=this.options.gestureOrientation==="vertical"&&n===0||this.options.gestureOrientation==="horizontal"&&t===0,c=this.options.allowNestedScroll==="smooth";if(a||l&&!c)return;const u=Math.abs(t)>=Math.abs(n)?"horizontal":"vertical";if(this._isAdopted&&u!==(this.isHorizontal?"horizontal":"vertical"))return;let h=i.composedPath();h=h.slice(0,h.indexOf(this.rootElement));const d=this.options.prevent,f=_=>{var x,y,T,A,b;return typeof d=="function"&&(d==null?void 0:d(_))||((x=_.hasAttribute)==null?void 0:x.call(_,"data-lenis-prevent"))||u==="vertical"&&((y=_.hasAttribute)==null?void 0:y.call(_,"data-lenis-prevent-vertical"))||u==="horizontal"&&((T=_.hasAttribute)==null?void 0:T.call(_,"data-lenis-prevent-horizontal"))||s&&((A=_.hasAttribute)==null?void 0:A.call(_,"data-lenis-prevent-touch"))||o&&((b=_.hasAttribute)==null?void 0:b.call(_,"data-lenis-prevent-wheel"))},m=h.find(_=>_ instanceof HTMLElement&&(f(_)||this.options.allowNestedScroll&&this.hasNestedScroll(_,{deltaX:t,deltaY:n})));if(m){c&&(o&&this.options.smoothWheel||s&&this.options.syncTouch)&&!h.slice(h.indexOf(m)).some(_=>_ instanceof HTMLElement&&f(_))&&this.isNestedAdoptable(m)&&this.adoptNestedScroller(m,e);return}if(l)return;if(this.isStopped||this.isLocked){i.cancelable&&i.preventDefault();return}if(!(this.options.syncTouch&&s||this.options.smoothWheel&&o)){this.isScrolling="native",this.animate.stop(),this.settleNativeScrollLater(),i.lenisStopPropagation=!0;return}let v=n;this.options.gestureOrientation==="both"?v=Math.abs(n)>Math.abs(t)?n:t:this.options.gestureOrientation==="horizontal"&&(v=t),(!this.options.overscroll||this.options.infinite||this.options.wrapper!==window&&this.limit>0&&(this.animatedScroll>0&&this.animatedScroll<this.limit||this.animatedScroll===0&&(this._isAdopted?v:n)>0||this.animatedScroll===this.limit&&(this._isAdopted?v:n)<0))&&(i.lenisStopPropagation=!0),i.cancelable&&i.preventDefault();const p=s&&this.options.syncTouch,g=s&&i.type==="touchend";g&&(v=Math.sign(v)*Math.abs(this.velocity)**this.options.touchInertiaExponent),this.scrollTo(this.targetScroll+v,{programmatic:!1,...p?{lerp:g?this.options.syncTouchLerp:1}:{lerp:this.options.lerp,duration:this.options.duration,easing:this.options.easing}})});tt(this,"onNativeScroll",()=>{if(this._resetVelocityTimeout!==null&&(clearTimeout(this._resetVelocityTimeout),this._resetVelocityTimeout=null),this._preventNextNativeScrollEvent){this._preventNextNativeScrollEvent=!1;return}if(this.isScrolling===!1||this.isScrolling==="native"){const e=this.animatedScroll;this.animatedScroll=this.targetScroll=this.actualScroll,this.lastVelocity=this.velocity,this.velocity=this.animatedScroll-e,this.direction=Math.sign(this.animatedScroll-e),this.isStopped||(this.isScrolling="native"),this.emit(),this.settleNativeScrollLater()}});tt(this,"raf",e=>{const t=e-(this.time||e);if(this.time=e,this.animate.advance(t*.001),this.nestedInstances.size>0){for(const n of this.nestedInstances)n.raf(e);++this._nestedSweepFrame>=60&&(this._nestedSweepFrame=0,this.sweepNestedInstances())}this.options.autoRaf&&(this._rafId=requestAnimationFrame(this.raf))});window.lenisVersion=fm,window.lenis||(window.lenis={}),window.lenis.version=fm,d==="horizontal"&&(window.lenis.horizontal=!0),s===!0&&(window.lenis.touch=!0),this.isIos=/(iPad|iPhone|iPod)/g.test(navigator.userAgent),(!e||e===document.documentElement)&&(e=window),typeof l=="number"&&typeof c!="function"?c=mm:typeof c=="function"&&typeof l!="number"&&(l=1),this.options={wrapper:e,content:t,eventsTarget:n,smoothWheel:i,syncTouch:s,syncTouchLerp:o,touchInertiaExponent:a,duration:l,easing:c,lerp:u,infinite:h,gestureOrientation:f,orientation:d,touchMultiplier:m,wheelMultiplier:v,autoResize:p,prevent:g,virtualScroll:_,overscroll:x,autoRaf:y,anchors:T,autoToggle:A,allowNestedScroll:b,naiveDimensions:S,stopInertiaOnNavigate:M,respectReducedMotion:R},this.dimensions=new cy(e,t,{autoResize:p}),this.updateClassName(),this.targetScroll=this.animatedScroll=this.actualScroll,this.options.wrapper.addEventListener("scroll",this.onNativeScroll),this.options.wrapper.addEventListener("scrollend",this.onScrollEnd,{capture:!0}),(this.options.anchors||this.options.stopInertiaOnNavigate)&&this.options.wrapper.addEventListener("click",this.onClick),this.options.wrapper.addEventListener("pointerdown",this.onPointerDown),this.virtualScroll=new hy(n,{touchMultiplier:m,wheelMultiplier:v}),this.virtualScroll.on("scroll",this.onVirtualScroll),this.options.autoToggle&&(this.checkOverflow(),this.rootElement.addEventListener("transitionend",this.onTransitionEnd)),tl.set(this.rootElement,this),this.options.autoRaf&&(this._rafId=requestAnimationFrame(this.raf))}static get(e){return tl.get(e)}destroy(){for(const e of this.nestedInstances)e.destroy();this.nestedInstances.clear(),tl.get(this.rootElement)===this&&tl.delete(this.rootElement),this.emitter.destroy(),this._resetVelocityTimeout!==null&&(clearTimeout(this._resetVelocityTimeout),this._resetVelocityTimeout=null),this.options.wrapper.removeEventListener("scroll",this.onNativeScroll),this.options.wrapper.removeEventListener("scrollend",this.onScrollEnd,{capture:!0}),this.options.wrapper.removeEventListener("pointerdown",this.onPointerDown),(this.options.anchors||this.options.stopInertiaOnNavigate)&&this.options.wrapper.removeEventListener("click",this.onClick),this.options.autoToggle&&this.rootElement.removeEventListener("transitionend",this.onTransitionEnd),this.virtualScroll.destroy(),this.dimensions.destroy(),this.cleanUpClassName(),this._rafId&&cancelAnimationFrame(this._rafId)}on(e,t){return this.emitter.on(e,t)}off(e,t){return this.emitter.off(e,t)}get overflow(){const e=this.isHorizontal?"overflow-x":"overflow-y";return getComputedStyle(this.rootElement)[e]}checkOverflow(){["hidden","clip"].includes(this.overflow)?this.internalStop():this.internalStart()}setScroll(e){this.isHorizontal?this.options.wrapper.scrollTo({left:e,behavior:"instant"}):this.options.wrapper.scrollTo({top:e,behavior:"instant"})}isTouchOnSelectionHandle(e){const t=window.getSelection();if(!t||t.isCollapsed||t.rangeCount===0)return!1;const n=e.targetTouches[0]??e.changedTouches[0];if(!n)return!1;const i=t.getRangeAt(0).getClientRects();if(i.length===0)return!1;const s=i[0],o=i[i.length-1],a=40,l=Math.hypot(n.clientX-s.left,n.clientY-s.top)<=a,c=Math.hypot(n.clientX-o.right,n.clientY-o.bottom)<=a;return l||c}resize(){this.sweepNestedInstances(),this.dimensions.resize(),this.animatedScroll=this.targetScroll=this.actualScroll,this.emit()}emit(){this.emitter.emit("scroll",this)}settleNativeScrollLater(){this._resetVelocityTimeout!==null&&clearTimeout(this._resetVelocityTimeout),this._resetVelocityTimeout=setTimeout(()=>{this._resetVelocityTimeout=null,this.isScrolling!=="smooth"&&(this.isScrolling===!1&&this.velocity===0||(this.lastVelocity=this.velocity,this.velocity=0,this.isScrolling=!1,this.emit()))},400)}reset(){this.isLocked=!1,this.isScrolling=!1,this.animatedScroll=this.targetScroll=this.actualScroll,this.lastVelocity=this.velocity=0,this.animate.stop()}start(){if(this.isStopped){if(this.options.autoToggle){this.rootElement.style.removeProperty("overflow");return}this.internalStart()}}internalStart(){this.isStopped&&(this.reset(),this.isStopped=!1,this.emit())}stop(){if(!this.isStopped){if(this.options.autoToggle){this.rootElement.style.setProperty("overflow","clip");return}this.internalStop()}}internalStop(){this.isStopped||(this.reset(),this.isStopped=!0,this.emit())}scrollTo(e,{offset:t=0,immediate:n=!1,lock:i=!1,programmatic:s=!0,lerp:o=s?this.options.lerp:void 0,duration:a=s?this.options.duration:void 0,easing:l=s?this.options.easing:void 0,onStart:c,onComplete:u,force:h=!1,userData:d}={}){if(this.prefersReducedMotion&&(s?n=!0:(o=1,a=void 0,l=void 0)),(this.isStopped||this.isLocked)&&!h)return;let f=e,m=t;if(typeof f=="string"&&["top","left","start","#"].includes(f))f=0;else if(typeof f=="string"&&["bottom","right","end"].includes(f))f=this.limit;else{let v=null;if(typeof f=="string"?(v=f.startsWith("#")?document.getElementById(f.slice(1)):document.querySelector(f),v||(f==="#top"?f=0:console.warn("Lenis: Target not found",f))):f instanceof Element&&(v=f),v){if(this.options.wrapper!==window){const T=this.rootElement.getBoundingClientRect();m-=this.isHorizontal?T.left:T.top}const p=v.getBoundingClientRect(),g=getComputedStyle(v),_=this.isHorizontal?Number.parseFloat(g.scrollMarginLeft):Number.parseFloat(g.scrollMarginTop),x=getComputedStyle(this.rootElement),y=this.isHorizontal?Number.parseFloat(x.scrollPaddingLeft):Number.parseFloat(x.scrollPaddingTop);f=(this.isHorizontal?p.left:p.top)+this.animatedScroll-(Number.isNaN(_)?0:_)-(Number.isNaN(y)?0:y)}}if(typeof f=="number"){if(f+=m,this.options.infinite){if(s){this.targetScroll=this.animatedScroll=this.scroll;const v=f-this.animatedScroll;v>this.limit/2?f-=this.limit:v<-this.limit/2&&(f+=this.limit)}}else f=ov(0,f,this.limit);if(f===this.targetScroll){c==null||c(this),u==null||u(this);return}if(this.userData=d??{},n){this.animatedScroll=this.targetScroll=f,this.setScroll(this.scroll),this.reset(),this.preventNextNativeScrollEvent(),this.emit(),u==null||u(this),this.userData={},requestAnimationFrame(()=>{this.dispatchScrollendEvent()});return}s||(this.targetScroll=f),typeof a=="number"&&typeof l!="function"?l=mm:typeof l=="function"&&typeof a!="number"&&(a=1),this.animate.fromTo(this.animatedScroll,f,{duration:a,easing:l,lerp:o,onStart:()=>{i&&(this.isLocked=!0),this.isScrolling="smooth",c==null||c(this)},onUpdate:(v,p)=>{this.isScrolling="smooth",this.lastVelocity=this.velocity,this.velocity=v-this.animatedScroll,this.direction=Math.sign(this.velocity),this.animatedScroll=v,this.setScroll(this.scroll),s&&(this.targetScroll=v),p||this.emit(),p&&(this.reset(),this.emit(),u==null||u(this),this.userData={},requestAnimationFrame(()=>{this.dispatchScrollendEvent()}),this.preventNextNativeScrollEvent())}})}}preventNextNativeScrollEvent(){this._preventNextNativeScrollEvent=!0,requestAnimationFrame(()=>{this._preventNextNativeScrollEvent=!1})}sweepNestedInstances(){for(const e of this.nestedInstances)e.rootElement.isConnected||(this.nestedInstances.delete(e),e.destroy())}isNestedAdoptable(e){return!(tl.has(e)||e instanceof HTMLInputElement||e instanceof HTMLTextAreaElement||e instanceof HTMLSelectElement||e.isContentEditable)}adoptNestedScroller(e,t){var c;const n=getComputedStyle(e),i=["auto","overlay","scroll"].includes(n.overflowX)&&e.scrollWidth>e.clientWidth,s=["auto","overlay","scroll"].includes(n.overflowY)&&e.scrollHeight>e.clientHeight,o=i&&!s?"horizontal":"vertical",a=(c=window.lenis)==null?void 0:c.horizontal,l=new lv({wrapper:e,content:e.firstElementChild??e,eventsTarget:e,orientation:o,gestureOrientation:o,smoothWheel:this.options.smoothWheel,syncTouch:this.options.syncTouch,syncTouchLerp:this.options.syncTouchLerp,touchInertiaExponent:this.options.touchInertiaExponent,duration:this.options.duration,easing:this.options.easing,lerp:this.options.lerp,touchMultiplier:this.options.touchMultiplier,wheelMultiplier:this.options.wheelMultiplier,autoResize:this.options.autoResize,prevent:this.options.prevent,overscroll:this.options.overscroll,allowNestedScroll:this.options.allowNestedScroll,naiveDimensions:this.options.naiveDimensions,respectReducedMotion:this.options.respectReducedMotion,infinite:!1,anchors:!1,autoToggle:!1,stopInertiaOnNavigate:!1,autoRaf:!1});l._isAdopted=!0,window.lenis&&(window.lenis.horizontal=a),this.nestedInstances.add(l),t.event.type.includes("touch")&&(l.virtualScroll.touchStart.x=this.virtualScroll.touchStart.x,l.virtualScroll.touchStart.y=this.virtualScroll.touchStart.y,l.virtualScroll.lastDelta.x=this.virtualScroll.lastDelta.x,l.virtualScroll.lastDelta.y=this.virtualScroll.lastDelta.y),l.onVirtualScroll(t)}hasNestedScroll(e,{deltaX:t,deltaY:n}){const i=Date.now();e._lenis||(e._lenis={});const s=e._lenis;let o,a,l,c,u,h,d,f,m,v;if(i-(s.time??0)>2e3){s.time=Date.now();const b=window.getComputedStyle(e);if(s.computedStyle=b,o=["auto","overlay","scroll"].includes(b.overflowX),a=["auto","overlay","scroll"].includes(b.overflowY),u=["auto"].includes(b.overscrollBehaviorX),h=["auto"].includes(b.overscrollBehaviorY),s.hasOverflowX=o,s.hasOverflowY=a,!(o||a))return!1;d=e.scrollWidth,f=e.scrollHeight,m=e.clientWidth,v=e.clientHeight,l=d>m,c=f>v,s.isScrollableX=l,s.isScrollableY=c,s.scrollWidth=d,s.scrollHeight=f,s.clientWidth=m,s.clientHeight=v,s.hasOverscrollBehaviorX=u,s.hasOverscrollBehaviorY=h}else l=s.isScrollableX,c=s.isScrollableY,o=s.hasOverflowX,a=s.hasOverflowY,d=s.scrollWidth,f=s.scrollHeight,m=s.clientWidth,v=s.clientHeight,u=s.hasOverscrollBehaviorX,h=s.hasOverscrollBehaviorY;if(!(o&&l||a&&c))return!1;const p=Math.abs(t)>=Math.abs(n)?"horizontal":"vertical";let g,_,x,y,T,A;if(p==="horizontal")g=Math.round(e.scrollLeft),_=d-m,x=t,y=o,T=l,A=u;else if(p==="vertical")g=Math.round(e.scrollTop),_=f-v,x=n,y=a,T=c,A=h;else return!1;return!A&&(g>=_||g<=0)?!0:(x>0?g<_:g>0)&&y&&T}get rootElement(){return this.options.wrapper===window?document.documentElement:this.options.wrapper}get limit(){return this.options.naiveDimensions?this.isHorizontal?this.rootElement.scrollWidth-this.rootElement.clientWidth:this.rootElement.scrollHeight-this.rootElement.clientHeight:this.dimensions.limit[this.isHorizontal?"x":"y"]}get isHorizontal(){return this.options.orientation==="horizontal"}get actualScroll(){const e=this.options.wrapper;return this.isHorizontal?e.scrollX??e.scrollLeft:e.scrollY??e.scrollTop}get scroll(){return this.options.infinite?sy(this.animatedScroll,this.limit):this.animatedScroll}get progress(){return this.limit===0?1:this.scroll/this.limit}get isScrolling(){return this._isScrolling}set isScrolling(e){this._isScrolling!==e&&(this._isScrolling=e,this.updateClassName())}get isStopped(){return this._isStopped}set isStopped(e){this._isStopped!==e&&(this._isStopped=e,this.updateClassName())}get isLocked(){return this._isLocked}set isLocked(e){this._isLocked!==e&&(this._isLocked=e,this.updateClassName())}get isSmooth(){return this.isScrolling==="smooth"}get prefersReducedMotion(){return this.options.respectReducedMotion&&this.reducedMotionMediaQuery.matches}get className(){let e="lenis";return this.options.autoToggle&&(e+=" lenis-autoToggle"),this.isStopped&&(e+=" lenis-stopped"),this.isLocked&&(e+=" lenis-locked"),this.isScrolling&&(e+=" lenis-scrolling"),this.isScrolling==="smooth"&&(e+=" lenis-smooth"),e}updateClassName(){this.cleanUpClassName(),this.className.split(" ").forEach(e=>{this.rootElement.classList.add(e)})}cleanUpClassName(){for(const e of Array.from(this.rootElement.classList))(e==="lenis"||e.startsWith("lenis-"))&&this.rootElement.classList.remove(e)}};const Kt={wordmark:"TAN ARCHIVE",copyright:"© 2026 TAN ARCHIVE",hero:{bgWord:"ARCHIVE",railIndex:"INDEX — 00",scrollLabel:"Scroll",taglineLines:["何度でも","戻りたくなる物語。"]},collection:{word:"COLLECTION"},labels:{whyILoveIt:"WHY I LOVE IT",imagePending:"IMAGE PENDING",fromPrefix:"→ From:",featuredCharacterPrefix:"→ Character:",indexButton:"Index",closeButton:"Close",indexHeading:"INDEX"},headerNav:[{id:"books",label:"Books",type:"work",workIndex:0},{id:"manga",label:"Manga",type:"work",workIndex:1},{id:"manhwa",label:"Manhwa",type:"work",workIndex:2},{id:"anime",label:"Anime",type:"work",workIndex:3},{id:"character",label:"Character",type:"section",selector:"#scene-character"}],indexMenu:[{id:"top",index:"00",label:"Top",type:"section",selector:"#scene-hero"},{id:"books",index:"01",label:"Books",type:"work",workIndex:0},{id:"manga",index:"02",label:"Manga",type:"work",workIndex:1},{id:"manhwa",index:"03",label:"Manhwa",type:"work",workIndex:2},{id:"anime",index:"04",label:"Anime",type:"work",workIndex:3},{id:"character",index:"05",label:"Character",type:"section",selector:"#scene-character"}],footerLinks:[{label:"Top",type:"section",selector:"#scene-hero"},{label:"Books",type:"work",workIndex:0},{label:"Manga",type:"work",workIndex:1},{label:"Manhwa",type:"work",workIndex:2},{label:"Anime",type:"work",workIndex:3},{label:"Character",type:"section",selector:"#scene-character"}],works:[{id:"book-01",index:"01",category:"BOOK",title:"แผนที่วิกลคนวิปลาส",note:"",meta:"",image:"./archive/01-book.webp",isThaiTitle:!0},{id:"manga-02",index:"02",category:"MANGA",title:"Mayonaka Heart Tune",note:"",meta:"",image:"",isThaiTitle:!1},{id:"manhwa-03",index:"03",category:"MANHWA",title:"Killer Peter",note:"",meta:"",image:"",isThaiTitle:!1},{id:"anime-04",index:"04",category:"ANIME",title:"violet evergarden",note:"",meta:"",image:"",isThaiTitle:!1,featuredCharacterId:"char-violet"}],character:{id:"char-violet",index:"05",category:"CHARACTER",name:"violet",sourceAnimeIndex:3,sourceAnimeTitle:"violet evergarden",marqueeUnit:"VIOLET EVERGARDEN /",note:"",meta:"",image:""}};/**
 * @license
 * Copyright 2010-2024 Three.js Authors
 * SPDX-License-Identifier: MIT
 */const op="172",fy=0,gm=1,py=2,cv=1,my=2,Jr=3,zs=0,gi=1,Zn=2,ls=0,Ao=1,Dd=2,vm=3,_m=4,gy=5,ho=100,vy=101,_y=102,xy=103,yy=104,My=200,Sy=201,by=202,wy=203,Nd=204,Fd=205,Ty=206,Ey=207,Ay=208,Cy=209,Ry=210,Py=211,ky=212,Ly=213,Iy=214,Ud=0,Bd=1,Od=2,Da=3,Hd=4,zd=5,Wd=6,Gd=7,uv=0,Dy=1,Ny=2,Ds=0,hv=1,dv=2,fv=3,ap=4,Fy=5,pv=6,mv=7,gv=300,Na=301,Fa=302,Vd=303,Xd=304,uh=306,Ss=1e3,Or=1001,Yd=1002,Rr=1003,Uy=1004,Sc=1005,Hr=1006,Rh=1007,_o=1008,fs=1009,vv=1010,_v=1011,jl=1012,lp=1013,Uo=1014,ss=1015,cs=1016,cp=1017,up=1018,Ua=1020,xv=35902,yv=1021,Mv=1022,Cr=1023,Sv=1024,bv=1025,ba=1026,Ba=1027,wv=1028,hp=1029,Tv=1030,dp=1031,fp=1033,yu=33776,Mu=33777,Su=33778,bu=33779,$d=35840,qd=35841,jd=35842,Kd=35843,Zd=36196,Jd=37492,Qd=37496,ef=37808,tf=37809,nf=37810,rf=37811,sf=37812,of=37813,af=37814,lf=37815,cf=37816,uf=37817,hf=37818,df=37819,ff=37820,pf=37821,wu=36492,mf=36494,gf=36495,Ev=36283,vf=36284,_f=36285,xf=36286,By=3200,Oy=3201,Av=0,Hy=1,bs="",yn="srgb",Oa="srgb-linear",Gu="linear",jt="srgb",$o=7680,xm=519,zy=512,Wy=513,Gy=514,Cv=515,Vy=516,Xy=517,Yy=518,$y=519,ym=35044,Mm="300 es",os=2e3,Vu=2001;class Ya{addEventListener(e,t){this._listeners===void 0&&(this._listeners={});const n=this._listeners;n[e]===void 0&&(n[e]=[]),n[e].indexOf(t)===-1&&n[e].push(t)}hasEventListener(e,t){if(this._listeners===void 0)return!1;const n=this._listeners;return n[e]!==void 0&&n[e].indexOf(t)!==-1}removeEventListener(e,t){if(this._listeners===void 0)return;const i=this._listeners[e];if(i!==void 0){const s=i.indexOf(t);s!==-1&&i.splice(s,1)}}dispatchEvent(e){if(this._listeners===void 0)return;const n=this._listeners[e.type];if(n!==void 0){e.target=this;const i=n.slice(0);for(let s=0,o=i.length;s<o;s++)i[s].call(this,e);e.target=null}}}const ai=["00","01","02","03","04","05","06","07","08","09","0a","0b","0c","0d","0e","0f","10","11","12","13","14","15","16","17","18","19","1a","1b","1c","1d","1e","1f","20","21","22","23","24","25","26","27","28","29","2a","2b","2c","2d","2e","2f","30","31","32","33","34","35","36","37","38","39","3a","3b","3c","3d","3e","3f","40","41","42","43","44","45","46","47","48","49","4a","4b","4c","4d","4e","4f","50","51","52","53","54","55","56","57","58","59","5a","5b","5c","5d","5e","5f","60","61","62","63","64","65","66","67","68","69","6a","6b","6c","6d","6e","6f","70","71","72","73","74","75","76","77","78","79","7a","7b","7c","7d","7e","7f","80","81","82","83","84","85","86","87","88","89","8a","8b","8c","8d","8e","8f","90","91","92","93","94","95","96","97","98","99","9a","9b","9c","9d","9e","9f","a0","a1","a2","a3","a4","a5","a6","a7","a8","a9","aa","ab","ac","ad","ae","af","b0","b1","b2","b3","b4","b5","b6","b7","b8","b9","ba","bb","bc","bd","be","bf","c0","c1","c2","c3","c4","c5","c6","c7","c8","c9","ca","cb","cc","cd","ce","cf","d0","d1","d2","d3","d4","d5","d6","d7","d8","d9","da","db","dc","dd","de","df","e0","e1","e2","e3","e4","e5","e6","e7","e8","e9","ea","eb","ec","ed","ee","ef","f0","f1","f2","f3","f4","f5","f6","f7","f8","f9","fa","fb","fc","fd","fe","ff"];let Sm=1234567;const wa=Math.PI/180,Kl=180/Math.PI;function $a(){const r=Math.random()*4294967295|0,e=Math.random()*4294967295|0,t=Math.random()*4294967295|0,n=Math.random()*4294967295|0;return(ai[r&255]+ai[r>>8&255]+ai[r>>16&255]+ai[r>>24&255]+"-"+ai[e&255]+ai[e>>8&255]+"-"+ai[e>>16&15|64]+ai[e>>24&255]+"-"+ai[t&63|128]+ai[t>>8&255]+"-"+ai[t>>16&255]+ai[t>>24&255]+ai[n&255]+ai[n>>8&255]+ai[n>>16&255]+ai[n>>24&255]).toLowerCase()}function Lt(r,e,t){return Math.max(e,Math.min(t,r))}function pp(r,e){return(r%e+e)%e}function qy(r,e,t,n,i){return n+(r-e)*(i-n)/(t-e)}function jy(r,e,t){return r!==e?(t-r)/(e-r):0}function Fl(r,e,t){return(1-t)*r+t*e}function Ky(r,e,t,n){return Fl(r,e,1-Math.exp(-t*n))}function Zy(r,e=1){return e-Math.abs(pp(r,e*2)-e)}function Jy(r,e,t){return r<=e?0:r>=t?1:(r=(r-e)/(t-e),r*r*(3-2*r))}function Qy(r,e,t){return r<=e?0:r>=t?1:(r=(r-e)/(t-e),r*r*r*(r*(r*6-15)+10))}function eM(r,e){return r+Math.floor(Math.random()*(e-r+1))}function tM(r,e){return r+Math.random()*(e-r)}function nM(r){return r*(.5-Math.random())}function iM(r){r!==void 0&&(Sm=r);let e=Sm+=1831565813;return e=Math.imul(e^e>>>15,e|1),e^=e+Math.imul(e^e>>>7,e|61),((e^e>>>14)>>>0)/4294967296}function rM(r){return r*wa}function sM(r){return r*Kl}function oM(r){return(r&r-1)===0&&r!==0}function aM(r){return Math.pow(2,Math.ceil(Math.log(r)/Math.LN2))}function lM(r){return Math.pow(2,Math.floor(Math.log(r)/Math.LN2))}function cM(r,e,t,n,i){const s=Math.cos,o=Math.sin,a=s(t/2),l=o(t/2),c=s((e+n)/2),u=o((e+n)/2),h=s((e-n)/2),d=o((e-n)/2),f=s((n-e)/2),m=o((n-e)/2);switch(i){case"XYX":r.set(a*u,l*h,l*d,a*c);break;case"YZY":r.set(l*d,a*u,l*h,a*c);break;case"ZXZ":r.set(l*h,l*d,a*u,a*c);break;case"XZX":r.set(a*u,l*m,l*f,a*c);break;case"YXY":r.set(l*f,a*u,l*m,a*c);break;case"ZYZ":r.set(l*m,l*f,a*u,a*c);break;default:console.warn("THREE.MathUtils: .setQuaternionFromProperEuler() encountered an unknown order: "+i)}}function ua(r,e){switch(e.constructor){case Float32Array:return r;case Uint32Array:return r/4294967295;case Uint16Array:return r/65535;case Uint8Array:return r/255;case Int32Array:return Math.max(r/2147483647,-1);case Int16Array:return Math.max(r/32767,-1);case Int8Array:return Math.max(r/127,-1);default:throw new Error("Invalid component type.")}}function Mi(r,e){switch(e.constructor){case Float32Array:return r;case Uint32Array:return Math.round(r*4294967295);case Uint16Array:return Math.round(r*65535);case Uint8Array:return Math.round(r*255);case Int32Array:return Math.round(r*2147483647);case Int16Array:return Math.round(r*32767);case Int8Array:return Math.round(r*127);default:throw new Error("Invalid component type.")}}const Ne={DEG2RAD:wa,RAD2DEG:Kl,generateUUID:$a,clamp:Lt,euclideanModulo:pp,mapLinear:qy,inverseLerp:jy,lerp:Fl,damp:Ky,pingpong:Zy,smoothstep:Jy,smootherstep:Qy,randInt:eM,randFloat:tM,randFloatSpread:nM,seededRandom:iM,degToRad:rM,radToDeg:sM,isPowerOfTwo:oM,ceilPowerOfTwo:aM,floorPowerOfTwo:lM,setQuaternionFromProperEuler:cM,normalize:Mi,denormalize:ua};class vt{constructor(e=0,t=0){vt.prototype.isVector2=!0,this.x=e,this.y=t}get width(){return this.x}set width(e){this.x=e}get height(){return this.y}set height(e){this.y=e}set(e,t){return this.x=e,this.y=t,this}setScalar(e){return this.x=e,this.y=e,this}setX(e){return this.x=e,this}setY(e){return this.y=e,this}setComponent(e,t){switch(e){case 0:this.x=t;break;case 1:this.y=t;break;default:throw new Error("index is out of range: "+e)}return this}getComponent(e){switch(e){case 0:return this.x;case 1:return this.y;default:throw new Error("index is out of range: "+e)}}clone(){return new this.constructor(this.x,this.y)}copy(e){return this.x=e.x,this.y=e.y,this}add(e){return this.x+=e.x,this.y+=e.y,this}addScalar(e){return this.x+=e,this.y+=e,this}addVectors(e,t){return this.x=e.x+t.x,this.y=e.y+t.y,this}addScaledVector(e,t){return this.x+=e.x*t,this.y+=e.y*t,this}sub(e){return this.x-=e.x,this.y-=e.y,this}subScalar(e){return this.x-=e,this.y-=e,this}subVectors(e,t){return this.x=e.x-t.x,this.y=e.y-t.y,this}multiply(e){return this.x*=e.x,this.y*=e.y,this}multiplyScalar(e){return this.x*=e,this.y*=e,this}divide(e){return this.x/=e.x,this.y/=e.y,this}divideScalar(e){return this.multiplyScalar(1/e)}applyMatrix3(e){const t=this.x,n=this.y,i=e.elements;return this.x=i[0]*t+i[3]*n+i[6],this.y=i[1]*t+i[4]*n+i[7],this}min(e){return this.x=Math.min(this.x,e.x),this.y=Math.min(this.y,e.y),this}max(e){return this.x=Math.max(this.x,e.x),this.y=Math.max(this.y,e.y),this}clamp(e,t){return this.x=Lt(this.x,e.x,t.x),this.y=Lt(this.y,e.y,t.y),this}clampScalar(e,t){return this.x=Lt(this.x,e,t),this.y=Lt(this.y,e,t),this}clampLength(e,t){const n=this.length();return this.divideScalar(n||1).multiplyScalar(Lt(n,e,t))}floor(){return this.x=Math.floor(this.x),this.y=Math.floor(this.y),this}ceil(){return this.x=Math.ceil(this.x),this.y=Math.ceil(this.y),this}round(){return this.x=Math.round(this.x),this.y=Math.round(this.y),this}roundToZero(){return this.x=Math.trunc(this.x),this.y=Math.trunc(this.y),this}negate(){return this.x=-this.x,this.y=-this.y,this}dot(e){return this.x*e.x+this.y*e.y}cross(e){return this.x*e.y-this.y*e.x}lengthSq(){return this.x*this.x+this.y*this.y}length(){return Math.sqrt(this.x*this.x+this.y*this.y)}manhattanLength(){return Math.abs(this.x)+Math.abs(this.y)}normalize(){return this.divideScalar(this.length()||1)}angle(){return Math.atan2(-this.y,-this.x)+Math.PI}angleTo(e){const t=Math.sqrt(this.lengthSq()*e.lengthSq());if(t===0)return Math.PI/2;const n=this.dot(e)/t;return Math.acos(Lt(n,-1,1))}distanceTo(e){return Math.sqrt(this.distanceToSquared(e))}distanceToSquared(e){const t=this.x-e.x,n=this.y-e.y;return t*t+n*n}manhattanDistanceTo(e){return Math.abs(this.x-e.x)+Math.abs(this.y-e.y)}setLength(e){return this.normalize().multiplyScalar(e)}lerp(e,t){return this.x+=(e.x-this.x)*t,this.y+=(e.y-this.y)*t,this}lerpVectors(e,t,n){return this.x=e.x+(t.x-e.x)*n,this.y=e.y+(t.y-e.y)*n,this}equals(e){return e.x===this.x&&e.y===this.y}fromArray(e,t=0){return this.x=e[t],this.y=e[t+1],this}toArray(e=[],t=0){return e[t]=this.x,e[t+1]=this.y,e}fromBufferAttribute(e,t){return this.x=e.getX(t),this.y=e.getY(t),this}rotateAround(e,t){const n=Math.cos(t),i=Math.sin(t),s=this.x-e.x,o=this.y-e.y;return this.x=s*n-o*i+e.x,this.y=s*i+o*n+e.y,this}random(){return this.x=Math.random(),this.y=Math.random(),this}*[Symbol.iterator](){yield this.x,yield this.y}}class Tt{constructor(e,t,n,i,s,o,a,l,c){Tt.prototype.isMatrix3=!0,this.elements=[1,0,0,0,1,0,0,0,1],e!==void 0&&this.set(e,t,n,i,s,o,a,l,c)}set(e,t,n,i,s,o,a,l,c){const u=this.elements;return u[0]=e,u[1]=i,u[2]=a,u[3]=t,u[4]=s,u[5]=l,u[6]=n,u[7]=o,u[8]=c,this}identity(){return this.set(1,0,0,0,1,0,0,0,1),this}copy(e){const t=this.elements,n=e.elements;return t[0]=n[0],t[1]=n[1],t[2]=n[2],t[3]=n[3],t[4]=n[4],t[5]=n[5],t[6]=n[6],t[7]=n[7],t[8]=n[8],this}extractBasis(e,t,n){return e.setFromMatrix3Column(this,0),t.setFromMatrix3Column(this,1),n.setFromMatrix3Column(this,2),this}setFromMatrix4(e){const t=e.elements;return this.set(t[0],t[4],t[8],t[1],t[5],t[9],t[2],t[6],t[10]),this}multiply(e){return this.multiplyMatrices(this,e)}premultiply(e){return this.multiplyMatrices(e,this)}multiplyMatrices(e,t){const n=e.elements,i=t.elements,s=this.elements,o=n[0],a=n[3],l=n[6],c=n[1],u=n[4],h=n[7],d=n[2],f=n[5],m=n[8],v=i[0],p=i[3],g=i[6],_=i[1],x=i[4],y=i[7],T=i[2],A=i[5],b=i[8];return s[0]=o*v+a*_+l*T,s[3]=o*p+a*x+l*A,s[6]=o*g+a*y+l*b,s[1]=c*v+u*_+h*T,s[4]=c*p+u*x+h*A,s[7]=c*g+u*y+h*b,s[2]=d*v+f*_+m*T,s[5]=d*p+f*x+m*A,s[8]=d*g+f*y+m*b,this}multiplyScalar(e){const t=this.elements;return t[0]*=e,t[3]*=e,t[6]*=e,t[1]*=e,t[4]*=e,t[7]*=e,t[2]*=e,t[5]*=e,t[8]*=e,this}determinant(){const e=this.elements,t=e[0],n=e[1],i=e[2],s=e[3],o=e[4],a=e[5],l=e[6],c=e[7],u=e[8];return t*o*u-t*a*c-n*s*u+n*a*l+i*s*c-i*o*l}invert(){const e=this.elements,t=e[0],n=e[1],i=e[2],s=e[3],o=e[4],a=e[5],l=e[6],c=e[7],u=e[8],h=u*o-a*c,d=a*l-u*s,f=c*s-o*l,m=t*h+n*d+i*f;if(m===0)return this.set(0,0,0,0,0,0,0,0,0);const v=1/m;return e[0]=h*v,e[1]=(i*c-u*n)*v,e[2]=(a*n-i*o)*v,e[3]=d*v,e[4]=(u*t-i*l)*v,e[5]=(i*s-a*t)*v,e[6]=f*v,e[7]=(n*l-c*t)*v,e[8]=(o*t-n*s)*v,this}transpose(){let e;const t=this.elements;return e=t[1],t[1]=t[3],t[3]=e,e=t[2],t[2]=t[6],t[6]=e,e=t[5],t[5]=t[7],t[7]=e,this}getNormalMatrix(e){return this.setFromMatrix4(e).invert().transpose()}transposeIntoArray(e){const t=this.elements;return e[0]=t[0],e[1]=t[3],e[2]=t[6],e[3]=t[1],e[4]=t[4],e[5]=t[7],e[6]=t[2],e[7]=t[5],e[8]=t[8],this}setUvTransform(e,t,n,i,s,o,a){const l=Math.cos(s),c=Math.sin(s);return this.set(n*l,n*c,-n*(l*o+c*a)+o+e,-i*c,i*l,-i*(-c*o+l*a)+a+t,0,0,1),this}scale(e,t){return this.premultiply(Ph.makeScale(e,t)),this}rotate(e){return this.premultiply(Ph.makeRotation(-e)),this}translate(e,t){return this.premultiply(Ph.makeTranslation(e,t)),this}makeTranslation(e,t){return e.isVector2?this.set(1,0,e.x,0,1,e.y,0,0,1):this.set(1,0,e,0,1,t,0,0,1),this}makeRotation(e){const t=Math.cos(e),n=Math.sin(e);return this.set(t,-n,0,n,t,0,0,0,1),this}makeScale(e,t){return this.set(e,0,0,0,t,0,0,0,1),this}equals(e){const t=this.elements,n=e.elements;for(let i=0;i<9;i++)if(t[i]!==n[i])return!1;return!0}fromArray(e,t=0){for(let n=0;n<9;n++)this.elements[n]=e[n+t];return this}toArray(e=[],t=0){const n=this.elements;return e[t]=n[0],e[t+1]=n[1],e[t+2]=n[2],e[t+3]=n[3],e[t+4]=n[4],e[t+5]=n[5],e[t+6]=n[6],e[t+7]=n[7],e[t+8]=n[8],e}clone(){return new this.constructor().fromArray(this.elements)}}const Ph=new Tt;function Rv(r){for(let e=r.length-1;e>=0;--e)if(r[e]>=65535)return!0;return!1}function Xu(r){return document.createElementNS("http://www.w3.org/1999/xhtml",r)}function uM(){const r=Xu("canvas");return r.style.display="block",r}const bm={};function ha(r){r in bm||(bm[r]=!0,console.warn(r))}function hM(r,e,t){return new Promise(function(n,i){function s(){switch(r.clientWaitSync(e,r.SYNC_FLUSH_COMMANDS_BIT,0)){case r.WAIT_FAILED:i();break;case r.TIMEOUT_EXPIRED:setTimeout(s,t);break;default:n()}}setTimeout(s,t)})}function dM(r){const e=r.elements;e[2]=.5*e[2]+.5*e[3],e[6]=.5*e[6]+.5*e[7],e[10]=.5*e[10]+.5*e[11],e[14]=.5*e[14]+.5*e[15]}function fM(r){const e=r.elements;e[11]===-1?(e[10]=-e[10]-1,e[14]=-e[14]):(e[10]=-e[10],e[14]=-e[14]+1)}const wm=new Tt().set(.4123908,.3575843,.1804808,.212639,.7151687,.0721923,.0193308,.1191948,.9505322),Tm=new Tt().set(3.2409699,-1.5373832,-.4986108,-.9692436,1.8759675,.0415551,.0556301,-.203977,1.0569715);function pM(){const r={enabled:!0,workingColorSpace:Oa,spaces:{},convert:function(i,s,o){return this.enabled===!1||s===o||!s||!o||(this.spaces[s].transfer===jt&&(i.r=us(i.r),i.g=us(i.g),i.b=us(i.b)),this.spaces[s].primaries!==this.spaces[o].primaries&&(i.applyMatrix3(this.spaces[s].toXYZ),i.applyMatrix3(this.spaces[o].fromXYZ)),this.spaces[o].transfer===jt&&(i.r=Ta(i.r),i.g=Ta(i.g),i.b=Ta(i.b))),i},fromWorkingColorSpace:function(i,s){return this.convert(i,this.workingColorSpace,s)},toWorkingColorSpace:function(i,s){return this.convert(i,s,this.workingColorSpace)},getPrimaries:function(i){return this.spaces[i].primaries},getTransfer:function(i){return i===bs?Gu:this.spaces[i].transfer},getLuminanceCoefficients:function(i,s=this.workingColorSpace){return i.fromArray(this.spaces[s].luminanceCoefficients)},define:function(i){Object.assign(this.spaces,i)},_getMatrix:function(i,s,o){return i.copy(this.spaces[s].toXYZ).multiply(this.spaces[o].fromXYZ)},_getDrawingBufferColorSpace:function(i){return this.spaces[i].outputColorSpaceConfig.drawingBufferColorSpace},_getUnpackColorSpace:function(i=this.workingColorSpace){return this.spaces[i].workingColorSpaceConfig.unpackColorSpace}},e=[.64,.33,.3,.6,.15,.06],t=[.2126,.7152,.0722],n=[.3127,.329];return r.define({[Oa]:{primaries:e,whitePoint:n,transfer:Gu,toXYZ:wm,fromXYZ:Tm,luminanceCoefficients:t,workingColorSpaceConfig:{unpackColorSpace:yn},outputColorSpaceConfig:{drawingBufferColorSpace:yn}},[yn]:{primaries:e,whitePoint:n,transfer:jt,toXYZ:wm,fromXYZ:Tm,luminanceCoefficients:t,outputColorSpaceConfig:{drawingBufferColorSpace:yn}}}),r}const Bt=pM();function us(r){return r<.04045?r*.0773993808:Math.pow(r*.9478672986+.0521327014,2.4)}function Ta(r){return r<.0031308?r*12.92:1.055*Math.pow(r,.41666)-.055}let qo;class mM{static getDataURL(e){if(/^data:/i.test(e.src)||typeof HTMLCanvasElement>"u")return e.src;let t;if(e instanceof HTMLCanvasElement)t=e;else{qo===void 0&&(qo=Xu("canvas")),qo.width=e.width,qo.height=e.height;const n=qo.getContext("2d");e instanceof ImageData?n.putImageData(e,0,0):n.drawImage(e,0,0,e.width,e.height),t=qo}return t.width>2048||t.height>2048?(console.warn("THREE.ImageUtils.getDataURL: Image converted to jpg for performance reasons",e),t.toDataURL("image/jpeg",.6)):t.toDataURL("image/png")}static sRGBToLinear(e){if(typeof HTMLImageElement<"u"&&e instanceof HTMLImageElement||typeof HTMLCanvasElement<"u"&&e instanceof HTMLCanvasElement||typeof ImageBitmap<"u"&&e instanceof ImageBitmap){const t=Xu("canvas");t.width=e.width,t.height=e.height;const n=t.getContext("2d");n.drawImage(e,0,0,e.width,e.height);const i=n.getImageData(0,0,e.width,e.height),s=i.data;for(let o=0;o<s.length;o++)s[o]=us(s[o]/255)*255;return n.putImageData(i,0,0),t}else if(e.data){const t=e.data.slice(0);for(let n=0;n<t.length;n++)t instanceof Uint8Array||t instanceof Uint8ClampedArray?t[n]=Math.floor(us(t[n]/255)*255):t[n]=us(t[n]);return{data:t,width:e.width,height:e.height}}else return console.warn("THREE.ImageUtils.sRGBToLinear(): Unsupported image type. No color space conversion applied."),e}}let gM=0;class Pv{constructor(e=null){this.isSource=!0,Object.defineProperty(this,"id",{value:gM++}),this.uuid=$a(),this.data=e,this.dataReady=!0,this.version=0}set needsUpdate(e){e===!0&&this.version++}toJSON(e){const t=e===void 0||typeof e=="string";if(!t&&e.images[this.uuid]!==void 0)return e.images[this.uuid];const n={uuid:this.uuid,url:""},i=this.data;if(i!==null){let s;if(Array.isArray(i)){s=[];for(let o=0,a=i.length;o<a;o++)i[o].isDataTexture?s.push(kh(i[o].image)):s.push(kh(i[o]))}else s=kh(i);n.url=s}return t||(e.images[this.uuid]=n),n}}function kh(r){return typeof HTMLImageElement<"u"&&r instanceof HTMLImageElement||typeof HTMLCanvasElement<"u"&&r instanceof HTMLCanvasElement||typeof ImageBitmap<"u"&&r instanceof ImageBitmap?mM.getDataURL(r):r.data?{data:Array.from(r.data),width:r.width,height:r.height,type:r.data.constructor.name}:(console.warn("THREE.Texture: Unable to serialize Texture."),{})}let vM=0;class Ri extends Ya{constructor(e=Ri.DEFAULT_IMAGE,t=Ri.DEFAULT_MAPPING,n=Or,i=Or,s=Hr,o=_o,a=Cr,l=fs,c=Ri.DEFAULT_ANISOTROPY,u=bs){super(),this.isTexture=!0,Object.defineProperty(this,"id",{value:vM++}),this.uuid=$a(),this.name="",this.source=new Pv(e),this.mipmaps=[],this.mapping=t,this.channel=0,this.wrapS=n,this.wrapT=i,this.magFilter=s,this.minFilter=o,this.anisotropy=c,this.format=a,this.internalFormat=null,this.type=l,this.offset=new vt(0,0),this.repeat=new vt(1,1),this.center=new vt(0,0),this.rotation=0,this.matrixAutoUpdate=!0,this.matrix=new Tt,this.generateMipmaps=!0,this.premultiplyAlpha=!1,this.flipY=!0,this.unpackAlignment=4,this.colorSpace=u,this.userData={},this.version=0,this.onUpdate=null,this.renderTarget=null,this.isRenderTargetTexture=!1,this.pmremVersion=0}get image(){return this.source.data}set image(e=null){this.source.data=e}updateMatrix(){this.matrix.setUvTransform(this.offset.x,this.offset.y,this.repeat.x,this.repeat.y,this.rotation,this.center.x,this.center.y)}clone(){return new this.constructor().copy(this)}copy(e){return this.name=e.name,this.source=e.source,this.mipmaps=e.mipmaps.slice(0),this.mapping=e.mapping,this.channel=e.channel,this.wrapS=e.wrapS,this.wrapT=e.wrapT,this.magFilter=e.magFilter,this.minFilter=e.minFilter,this.anisotropy=e.anisotropy,this.format=e.format,this.internalFormat=e.internalFormat,this.type=e.type,this.offset.copy(e.offset),this.repeat.copy(e.repeat),this.center.copy(e.center),this.rotation=e.rotation,this.matrixAutoUpdate=e.matrixAutoUpdate,this.matrix.copy(e.matrix),this.generateMipmaps=e.generateMipmaps,this.premultiplyAlpha=e.premultiplyAlpha,this.flipY=e.flipY,this.unpackAlignment=e.unpackAlignment,this.colorSpace=e.colorSpace,this.renderTarget=e.renderTarget,this.isRenderTargetTexture=e.isRenderTargetTexture,this.userData=JSON.parse(JSON.stringify(e.userData)),this.needsUpdate=!0,this}toJSON(e){const t=e===void 0||typeof e=="string";if(!t&&e.textures[this.uuid]!==void 0)return e.textures[this.uuid];const n={metadata:{version:4.6,type:"Texture",generator:"Texture.toJSON"},uuid:this.uuid,name:this.name,image:this.source.toJSON(e).uuid,mapping:this.mapping,channel:this.channel,repeat:[this.repeat.x,this.repeat.y],offset:[this.offset.x,this.offset.y],center:[this.center.x,this.center.y],rotation:this.rotation,wrap:[this.wrapS,this.wrapT],format:this.format,internalFormat:this.internalFormat,type:this.type,colorSpace:this.colorSpace,minFilter:this.minFilter,magFilter:this.magFilter,anisotropy:this.anisotropy,flipY:this.flipY,generateMipmaps:this.generateMipmaps,premultiplyAlpha:this.premultiplyAlpha,unpackAlignment:this.unpackAlignment};return Object.keys(this.userData).length>0&&(n.userData=this.userData),t||(e.textures[this.uuid]=n),n}dispose(){this.dispatchEvent({type:"dispose"})}transformUv(e){if(this.mapping!==gv)return e;if(e.applyMatrix3(this.matrix),e.x<0||e.x>1)switch(this.wrapS){case Ss:e.x=e.x-Math.floor(e.x);break;case Or:e.x=e.x<0?0:1;break;case Yd:Math.abs(Math.floor(e.x)%2)===1?e.x=Math.ceil(e.x)-e.x:e.x=e.x-Math.floor(e.x);break}if(e.y<0||e.y>1)switch(this.wrapT){case Ss:e.y=e.y-Math.floor(e.y);break;case Or:e.y=e.y<0?0:1;break;case Yd:Math.abs(Math.floor(e.y)%2)===1?e.y=Math.ceil(e.y)-e.y:e.y=e.y-Math.floor(e.y);break}return this.flipY&&(e.y=1-e.y),e}set needsUpdate(e){e===!0&&(this.version++,this.source.needsUpdate=!0)}set needsPMREMUpdate(e){e===!0&&this.pmremVersion++}}Ri.DEFAULT_IMAGE=null;Ri.DEFAULT_MAPPING=gv;Ri.DEFAULT_ANISOTROPY=1;class Ht{constructor(e=0,t=0,n=0,i=1){Ht.prototype.isVector4=!0,this.x=e,this.y=t,this.z=n,this.w=i}get width(){return this.z}set width(e){this.z=e}get height(){return this.w}set height(e){this.w=e}set(e,t,n,i){return this.x=e,this.y=t,this.z=n,this.w=i,this}setScalar(e){return this.x=e,this.y=e,this.z=e,this.w=e,this}setX(e){return this.x=e,this}setY(e){return this.y=e,this}setZ(e){return this.z=e,this}setW(e){return this.w=e,this}setComponent(e,t){switch(e){case 0:this.x=t;break;case 1:this.y=t;break;case 2:this.z=t;break;case 3:this.w=t;break;default:throw new Error("index is out of range: "+e)}return this}getComponent(e){switch(e){case 0:return this.x;case 1:return this.y;case 2:return this.z;case 3:return this.w;default:throw new Error("index is out of range: "+e)}}clone(){return new this.constructor(this.x,this.y,this.z,this.w)}copy(e){return this.x=e.x,this.y=e.y,this.z=e.z,this.w=e.w!==void 0?e.w:1,this}add(e){return this.x+=e.x,this.y+=e.y,this.z+=e.z,this.w+=e.w,this}addScalar(e){return this.x+=e,this.y+=e,this.z+=e,this.w+=e,this}addVectors(e,t){return this.x=e.x+t.x,this.y=e.y+t.y,this.z=e.z+t.z,this.w=e.w+t.w,this}addScaledVector(e,t){return this.x+=e.x*t,this.y+=e.y*t,this.z+=e.z*t,this.w+=e.w*t,this}sub(e){return this.x-=e.x,this.y-=e.y,this.z-=e.z,this.w-=e.w,this}subScalar(e){return this.x-=e,this.y-=e,this.z-=e,this.w-=e,this}subVectors(e,t){return this.x=e.x-t.x,this.y=e.y-t.y,this.z=e.z-t.z,this.w=e.w-t.w,this}multiply(e){return this.x*=e.x,this.y*=e.y,this.z*=e.z,this.w*=e.w,this}multiplyScalar(e){return this.x*=e,this.y*=e,this.z*=e,this.w*=e,this}applyMatrix4(e){const t=this.x,n=this.y,i=this.z,s=this.w,o=e.elements;return this.x=o[0]*t+o[4]*n+o[8]*i+o[12]*s,this.y=o[1]*t+o[5]*n+o[9]*i+o[13]*s,this.z=o[2]*t+o[6]*n+o[10]*i+o[14]*s,this.w=o[3]*t+o[7]*n+o[11]*i+o[15]*s,this}divide(e){return this.x/=e.x,this.y/=e.y,this.z/=e.z,this.w/=e.w,this}divideScalar(e){return this.multiplyScalar(1/e)}setAxisAngleFromQuaternion(e){this.w=2*Math.acos(e.w);const t=Math.sqrt(1-e.w*e.w);return t<1e-4?(this.x=1,this.y=0,this.z=0):(this.x=e.x/t,this.y=e.y/t,this.z=e.z/t),this}setAxisAngleFromRotationMatrix(e){let t,n,i,s;const l=e.elements,c=l[0],u=l[4],h=l[8],d=l[1],f=l[5],m=l[9],v=l[2],p=l[6],g=l[10];if(Math.abs(u-d)<.01&&Math.abs(h-v)<.01&&Math.abs(m-p)<.01){if(Math.abs(u+d)<.1&&Math.abs(h+v)<.1&&Math.abs(m+p)<.1&&Math.abs(c+f+g-3)<.1)return this.set(1,0,0,0),this;t=Math.PI;const x=(c+1)/2,y=(f+1)/2,T=(g+1)/2,A=(u+d)/4,b=(h+v)/4,L=(m+p)/4;return x>y&&x>T?x<.01?(n=0,i=.707106781,s=.707106781):(n=Math.sqrt(x),i=A/n,s=b/n):y>T?y<.01?(n=.707106781,i=0,s=.707106781):(i=Math.sqrt(y),n=A/i,s=L/i):T<.01?(n=.707106781,i=.707106781,s=0):(s=Math.sqrt(T),n=b/s,i=L/s),this.set(n,i,s,t),this}let _=Math.sqrt((p-m)*(p-m)+(h-v)*(h-v)+(d-u)*(d-u));return Math.abs(_)<.001&&(_=1),this.x=(p-m)/_,this.y=(h-v)/_,this.z=(d-u)/_,this.w=Math.acos((c+f+g-1)/2),this}setFromMatrixPosition(e){const t=e.elements;return this.x=t[12],this.y=t[13],this.z=t[14],this.w=t[15],this}min(e){return this.x=Math.min(this.x,e.x),this.y=Math.min(this.y,e.y),this.z=Math.min(this.z,e.z),this.w=Math.min(this.w,e.w),this}max(e){return this.x=Math.max(this.x,e.x),this.y=Math.max(this.y,e.y),this.z=Math.max(this.z,e.z),this.w=Math.max(this.w,e.w),this}clamp(e,t){return this.x=Lt(this.x,e.x,t.x),this.y=Lt(this.y,e.y,t.y),this.z=Lt(this.z,e.z,t.z),this.w=Lt(this.w,e.w,t.w),this}clampScalar(e,t){return this.x=Lt(this.x,e,t),this.y=Lt(this.y,e,t),this.z=Lt(this.z,e,t),this.w=Lt(this.w,e,t),this}clampLength(e,t){const n=this.length();return this.divideScalar(n||1).multiplyScalar(Lt(n,e,t))}floor(){return this.x=Math.floor(this.x),this.y=Math.floor(this.y),this.z=Math.floor(this.z),this.w=Math.floor(this.w),this}ceil(){return this.x=Math.ceil(this.x),this.y=Math.ceil(this.y),this.z=Math.ceil(this.z),this.w=Math.ceil(this.w),this}round(){return this.x=Math.round(this.x),this.y=Math.round(this.y),this.z=Math.round(this.z),this.w=Math.round(this.w),this}roundToZero(){return this.x=Math.trunc(this.x),this.y=Math.trunc(this.y),this.z=Math.trunc(this.z),this.w=Math.trunc(this.w),this}negate(){return this.x=-this.x,this.y=-this.y,this.z=-this.z,this.w=-this.w,this}dot(e){return this.x*e.x+this.y*e.y+this.z*e.z+this.w*e.w}lengthSq(){return this.x*this.x+this.y*this.y+this.z*this.z+this.w*this.w}length(){return Math.sqrt(this.x*this.x+this.y*this.y+this.z*this.z+this.w*this.w)}manhattanLength(){return Math.abs(this.x)+Math.abs(this.y)+Math.abs(this.z)+Math.abs(this.w)}normalize(){return this.divideScalar(this.length()||1)}setLength(e){return this.normalize().multiplyScalar(e)}lerp(e,t){return this.x+=(e.x-this.x)*t,this.y+=(e.y-this.y)*t,this.z+=(e.z-this.z)*t,this.w+=(e.w-this.w)*t,this}lerpVectors(e,t,n){return this.x=e.x+(t.x-e.x)*n,this.y=e.y+(t.y-e.y)*n,this.z=e.z+(t.z-e.z)*n,this.w=e.w+(t.w-e.w)*n,this}equals(e){return e.x===this.x&&e.y===this.y&&e.z===this.z&&e.w===this.w}fromArray(e,t=0){return this.x=e[t],this.y=e[t+1],this.z=e[t+2],this.w=e[t+3],this}toArray(e=[],t=0){return e[t]=this.x,e[t+1]=this.y,e[t+2]=this.z,e[t+3]=this.w,e}fromBufferAttribute(e,t){return this.x=e.getX(t),this.y=e.getY(t),this.z=e.getZ(t),this.w=e.getW(t),this}random(){return this.x=Math.random(),this.y=Math.random(),this.z=Math.random(),this.w=Math.random(),this}*[Symbol.iterator](){yield this.x,yield this.y,yield this.z,yield this.w}}class _M extends Ya{constructor(e=1,t=1,n={}){super(),this.isRenderTarget=!0,this.width=e,this.height=t,this.depth=1,this.scissor=new Ht(0,0,e,t),this.scissorTest=!1,this.viewport=new Ht(0,0,e,t);const i={width:e,height:t,depth:1};n=Object.assign({generateMipmaps:!1,internalFormat:null,minFilter:Hr,depthBuffer:!0,stencilBuffer:!1,resolveDepthBuffer:!0,resolveStencilBuffer:!0,depthTexture:null,samples:0,count:1},n);const s=new Ri(i,n.mapping,n.wrapS,n.wrapT,n.magFilter,n.minFilter,n.format,n.type,n.anisotropy,n.colorSpace);s.flipY=!1,s.generateMipmaps=n.generateMipmaps,s.internalFormat=n.internalFormat,this.textures=[];const o=n.count;for(let a=0;a<o;a++)this.textures[a]=s.clone(),this.textures[a].isRenderTargetTexture=!0,this.textures[a].renderTarget=this;this.depthBuffer=n.depthBuffer,this.stencilBuffer=n.stencilBuffer,this.resolveDepthBuffer=n.resolveDepthBuffer,this.resolveStencilBuffer=n.resolveStencilBuffer,this._depthTexture=null,this.depthTexture=n.depthTexture,this.samples=n.samples}get texture(){return this.textures[0]}set texture(e){this.textures[0]=e}set depthTexture(e){this._depthTexture!==null&&(this._depthTexture.renderTarget=null),e!==null&&(e.renderTarget=this),this._depthTexture=e}get depthTexture(){return this._depthTexture}setSize(e,t,n=1){if(this.width!==e||this.height!==t||this.depth!==n){this.width=e,this.height=t,this.depth=n;for(let i=0,s=this.textures.length;i<s;i++)this.textures[i].image.width=e,this.textures[i].image.height=t,this.textures[i].image.depth=n;this.dispose()}this.viewport.set(0,0,e,t),this.scissor.set(0,0,e,t)}clone(){return new this.constructor().copy(this)}copy(e){this.width=e.width,this.height=e.height,this.depth=e.depth,this.scissor.copy(e.scissor),this.scissorTest=e.scissorTest,this.viewport.copy(e.viewport),this.textures.length=0;for(let n=0,i=e.textures.length;n<i;n++)this.textures[n]=e.textures[n].clone(),this.textures[n].isRenderTargetTexture=!0,this.textures[n].renderTarget=this;const t=Object.assign({},e.texture.image);return this.texture.source=new Pv(t),this.depthBuffer=e.depthBuffer,this.stencilBuffer=e.stencilBuffer,this.resolveDepthBuffer=e.resolveDepthBuffer,this.resolveStencilBuffer=e.resolveStencilBuffer,e.depthTexture!==null&&(this.depthTexture=e.depthTexture.clone()),this.samples=e.samples,this}dispose(){this.dispatchEvent({type:"dispose"})}}class Pr extends _M{constructor(e=1,t=1,n={}){super(e,t,n),this.isWebGLRenderTarget=!0}}class kv extends Ri{constructor(e=null,t=1,n=1,i=1){super(null),this.isDataArrayTexture=!0,this.image={data:e,width:t,height:n,depth:i},this.magFilter=Rr,this.minFilter=Rr,this.wrapR=Or,this.generateMipmaps=!1,this.flipY=!1,this.unpackAlignment=1,this.layerUpdates=new Set}addLayerUpdate(e){this.layerUpdates.add(e)}clearLayerUpdates(){this.layerUpdates.clear()}}class xM extends Ri{constructor(e=null,t=1,n=1,i=1){super(null),this.isData3DTexture=!0,this.image={data:e,width:t,height:n,depth:i},this.magFilter=Rr,this.minFilter=Rr,this.wrapR=Or,this.generateMipmaps=!1,this.flipY=!1,this.unpackAlignment=1}}class nc{constructor(e=0,t=0,n=0,i=1){this.isQuaternion=!0,this._x=e,this._y=t,this._z=n,this._w=i}static slerpFlat(e,t,n,i,s,o,a){let l=n[i+0],c=n[i+1],u=n[i+2],h=n[i+3];const d=s[o+0],f=s[o+1],m=s[o+2],v=s[o+3];if(a===0){e[t+0]=l,e[t+1]=c,e[t+2]=u,e[t+3]=h;return}if(a===1){e[t+0]=d,e[t+1]=f,e[t+2]=m,e[t+3]=v;return}if(h!==v||l!==d||c!==f||u!==m){let p=1-a;const g=l*d+c*f+u*m+h*v,_=g>=0?1:-1,x=1-g*g;if(x>Number.EPSILON){const T=Math.sqrt(x),A=Math.atan2(T,g*_);p=Math.sin(p*A)/T,a=Math.sin(a*A)/T}const y=a*_;if(l=l*p+d*y,c=c*p+f*y,u=u*p+m*y,h=h*p+v*y,p===1-a){const T=1/Math.sqrt(l*l+c*c+u*u+h*h);l*=T,c*=T,u*=T,h*=T}}e[t]=l,e[t+1]=c,e[t+2]=u,e[t+3]=h}static multiplyQuaternionsFlat(e,t,n,i,s,o){const a=n[i],l=n[i+1],c=n[i+2],u=n[i+3],h=s[o],d=s[o+1],f=s[o+2],m=s[o+3];return e[t]=a*m+u*h+l*f-c*d,e[t+1]=l*m+u*d+c*h-a*f,e[t+2]=c*m+u*f+a*d-l*h,e[t+3]=u*m-a*h-l*d-c*f,e}get x(){return this._x}set x(e){this._x=e,this._onChangeCallback()}get y(){return this._y}set y(e){this._y=e,this._onChangeCallback()}get z(){return this._z}set z(e){this._z=e,this._onChangeCallback()}get w(){return this._w}set w(e){this._w=e,this._onChangeCallback()}set(e,t,n,i){return this._x=e,this._y=t,this._z=n,this._w=i,this._onChangeCallback(),this}clone(){return new this.constructor(this._x,this._y,this._z,this._w)}copy(e){return this._x=e.x,this._y=e.y,this._z=e.z,this._w=e.w,this._onChangeCallback(),this}setFromEuler(e,t=!0){const n=e._x,i=e._y,s=e._z,o=e._order,a=Math.cos,l=Math.sin,c=a(n/2),u=a(i/2),h=a(s/2),d=l(n/2),f=l(i/2),m=l(s/2);switch(o){case"XYZ":this._x=d*u*h+c*f*m,this._y=c*f*h-d*u*m,this._z=c*u*m+d*f*h,this._w=c*u*h-d*f*m;break;case"YXZ":this._x=d*u*h+c*f*m,this._y=c*f*h-d*u*m,this._z=c*u*m-d*f*h,this._w=c*u*h+d*f*m;break;case"ZXY":this._x=d*u*h-c*f*m,this._y=c*f*h+d*u*m,this._z=c*u*m+d*f*h,this._w=c*u*h-d*f*m;break;case"ZYX":this._x=d*u*h-c*f*m,this._y=c*f*h+d*u*m,this._z=c*u*m-d*f*h,this._w=c*u*h+d*f*m;break;case"YZX":this._x=d*u*h+c*f*m,this._y=c*f*h+d*u*m,this._z=c*u*m-d*f*h,this._w=c*u*h-d*f*m;break;case"XZY":this._x=d*u*h-c*f*m,this._y=c*f*h-d*u*m,this._z=c*u*m+d*f*h,this._w=c*u*h+d*f*m;break;default:console.warn("THREE.Quaternion: .setFromEuler() encountered an unknown order: "+o)}return t===!0&&this._onChangeCallback(),this}setFromAxisAngle(e,t){const n=t/2,i=Math.sin(n);return this._x=e.x*i,this._y=e.y*i,this._z=e.z*i,this._w=Math.cos(n),this._onChangeCallback(),this}setFromRotationMatrix(e){const t=e.elements,n=t[0],i=t[4],s=t[8],o=t[1],a=t[5],l=t[9],c=t[2],u=t[6],h=t[10],d=n+a+h;if(d>0){const f=.5/Math.sqrt(d+1);this._w=.25/f,this._x=(u-l)*f,this._y=(s-c)*f,this._z=(o-i)*f}else if(n>a&&n>h){const f=2*Math.sqrt(1+n-a-h);this._w=(u-l)/f,this._x=.25*f,this._y=(i+o)/f,this._z=(s+c)/f}else if(a>h){const f=2*Math.sqrt(1+a-n-h);this._w=(s-c)/f,this._x=(i+o)/f,this._y=.25*f,this._z=(l+u)/f}else{const f=2*Math.sqrt(1+h-n-a);this._w=(o-i)/f,this._x=(s+c)/f,this._y=(l+u)/f,this._z=.25*f}return this._onChangeCallback(),this}setFromUnitVectors(e,t){let n=e.dot(t)+1;return n<Number.EPSILON?(n=0,Math.abs(e.x)>Math.abs(e.z)?(this._x=-e.y,this._y=e.x,this._z=0,this._w=n):(this._x=0,this._y=-e.z,this._z=e.y,this._w=n)):(this._x=e.y*t.z-e.z*t.y,this._y=e.z*t.x-e.x*t.z,this._z=e.x*t.y-e.y*t.x,this._w=n),this.normalize()}angleTo(e){return 2*Math.acos(Math.abs(Lt(this.dot(e),-1,1)))}rotateTowards(e,t){const n=this.angleTo(e);if(n===0)return this;const i=Math.min(1,t/n);return this.slerp(e,i),this}identity(){return this.set(0,0,0,1)}invert(){return this.conjugate()}conjugate(){return this._x*=-1,this._y*=-1,this._z*=-1,this._onChangeCallback(),this}dot(e){return this._x*e._x+this._y*e._y+this._z*e._z+this._w*e._w}lengthSq(){return this._x*this._x+this._y*this._y+this._z*this._z+this._w*this._w}length(){return Math.sqrt(this._x*this._x+this._y*this._y+this._z*this._z+this._w*this._w)}normalize(){let e=this.length();return e===0?(this._x=0,this._y=0,this._z=0,this._w=1):(e=1/e,this._x=this._x*e,this._y=this._y*e,this._z=this._z*e,this._w=this._w*e),this._onChangeCallback(),this}multiply(e){return this.multiplyQuaternions(this,e)}premultiply(e){return this.multiplyQuaternions(e,this)}multiplyQuaternions(e,t){const n=e._x,i=e._y,s=e._z,o=e._w,a=t._x,l=t._y,c=t._z,u=t._w;return this._x=n*u+o*a+i*c-s*l,this._y=i*u+o*l+s*a-n*c,this._z=s*u+o*c+n*l-i*a,this._w=o*u-n*a-i*l-s*c,this._onChangeCallback(),this}slerp(e,t){if(t===0)return this;if(t===1)return this.copy(e);const n=this._x,i=this._y,s=this._z,o=this._w;let a=o*e._w+n*e._x+i*e._y+s*e._z;if(a<0?(this._w=-e._w,this._x=-e._x,this._y=-e._y,this._z=-e._z,a=-a):this.copy(e),a>=1)return this._w=o,this._x=n,this._y=i,this._z=s,this;const l=1-a*a;if(l<=Number.EPSILON){const f=1-t;return this._w=f*o+t*this._w,this._x=f*n+t*this._x,this._y=f*i+t*this._y,this._z=f*s+t*this._z,this.normalize(),this}const c=Math.sqrt(l),u=Math.atan2(c,a),h=Math.sin((1-t)*u)/c,d=Math.sin(t*u)/c;return this._w=o*h+this._w*d,this._x=n*h+this._x*d,this._y=i*h+this._y*d,this._z=s*h+this._z*d,this._onChangeCallback(),this}slerpQuaternions(e,t,n){return this.copy(e).slerp(t,n)}random(){const e=2*Math.PI*Math.random(),t=2*Math.PI*Math.random(),n=Math.random(),i=Math.sqrt(1-n),s=Math.sqrt(n);return this.set(i*Math.sin(e),i*Math.cos(e),s*Math.sin(t),s*Math.cos(t))}equals(e){return e._x===this._x&&e._y===this._y&&e._z===this._z&&e._w===this._w}fromArray(e,t=0){return this._x=e[t],this._y=e[t+1],this._z=e[t+2],this._w=e[t+3],this._onChangeCallback(),this}toArray(e=[],t=0){return e[t]=this._x,e[t+1]=this._y,e[t+2]=this._z,e[t+3]=this._w,e}fromBufferAttribute(e,t){return this._x=e.getX(t),this._y=e.getY(t),this._z=e.getZ(t),this._w=e.getW(t),this._onChangeCallback(),this}toJSON(){return this.toArray()}_onChange(e){return this._onChangeCallback=e,this}_onChangeCallback(){}*[Symbol.iterator](){yield this._x,yield this._y,yield this._z,yield this._w}}class ne{constructor(e=0,t=0,n=0){ne.prototype.isVector3=!0,this.x=e,this.y=t,this.z=n}set(e,t,n){return n===void 0&&(n=this.z),this.x=e,this.y=t,this.z=n,this}setScalar(e){return this.x=e,this.y=e,this.z=e,this}setX(e){return this.x=e,this}setY(e){return this.y=e,this}setZ(e){return this.z=e,this}setComponent(e,t){switch(e){case 0:this.x=t;break;case 1:this.y=t;break;case 2:this.z=t;break;default:throw new Error("index is out of range: "+e)}return this}getComponent(e){switch(e){case 0:return this.x;case 1:return this.y;case 2:return this.z;default:throw new Error("index is out of range: "+e)}}clone(){return new this.constructor(this.x,this.y,this.z)}copy(e){return this.x=e.x,this.y=e.y,this.z=e.z,this}add(e){return this.x+=e.x,this.y+=e.y,this.z+=e.z,this}addScalar(e){return this.x+=e,this.y+=e,this.z+=e,this}addVectors(e,t){return this.x=e.x+t.x,this.y=e.y+t.y,this.z=e.z+t.z,this}addScaledVector(e,t){return this.x+=e.x*t,this.y+=e.y*t,this.z+=e.z*t,this}sub(e){return this.x-=e.x,this.y-=e.y,this.z-=e.z,this}subScalar(e){return this.x-=e,this.y-=e,this.z-=e,this}subVectors(e,t){return this.x=e.x-t.x,this.y=e.y-t.y,this.z=e.z-t.z,this}multiply(e){return this.x*=e.x,this.y*=e.y,this.z*=e.z,this}multiplyScalar(e){return this.x*=e,this.y*=e,this.z*=e,this}multiplyVectors(e,t){return this.x=e.x*t.x,this.y=e.y*t.y,this.z=e.z*t.z,this}applyEuler(e){return this.applyQuaternion(Em.setFromEuler(e))}applyAxisAngle(e,t){return this.applyQuaternion(Em.setFromAxisAngle(e,t))}applyMatrix3(e){const t=this.x,n=this.y,i=this.z,s=e.elements;return this.x=s[0]*t+s[3]*n+s[6]*i,this.y=s[1]*t+s[4]*n+s[7]*i,this.z=s[2]*t+s[5]*n+s[8]*i,this}applyNormalMatrix(e){return this.applyMatrix3(e).normalize()}applyMatrix4(e){const t=this.x,n=this.y,i=this.z,s=e.elements,o=1/(s[3]*t+s[7]*n+s[11]*i+s[15]);return this.x=(s[0]*t+s[4]*n+s[8]*i+s[12])*o,this.y=(s[1]*t+s[5]*n+s[9]*i+s[13])*o,this.z=(s[2]*t+s[6]*n+s[10]*i+s[14])*o,this}applyQuaternion(e){const t=this.x,n=this.y,i=this.z,s=e.x,o=e.y,a=e.z,l=e.w,c=2*(o*i-a*n),u=2*(a*t-s*i),h=2*(s*n-o*t);return this.x=t+l*c+o*h-a*u,this.y=n+l*u+a*c-s*h,this.z=i+l*h+s*u-o*c,this}project(e){return this.applyMatrix4(e.matrixWorldInverse).applyMatrix4(e.projectionMatrix)}unproject(e){return this.applyMatrix4(e.projectionMatrixInverse).applyMatrix4(e.matrixWorld)}transformDirection(e){const t=this.x,n=this.y,i=this.z,s=e.elements;return this.x=s[0]*t+s[4]*n+s[8]*i,this.y=s[1]*t+s[5]*n+s[9]*i,this.z=s[2]*t+s[6]*n+s[10]*i,this.normalize()}divide(e){return this.x/=e.x,this.y/=e.y,this.z/=e.z,this}divideScalar(e){return this.multiplyScalar(1/e)}min(e){return this.x=Math.min(this.x,e.x),this.y=Math.min(this.y,e.y),this.z=Math.min(this.z,e.z),this}max(e){return this.x=Math.max(this.x,e.x),this.y=Math.max(this.y,e.y),this.z=Math.max(this.z,e.z),this}clamp(e,t){return this.x=Lt(this.x,e.x,t.x),this.y=Lt(this.y,e.y,t.y),this.z=Lt(this.z,e.z,t.z),this}clampScalar(e,t){return this.x=Lt(this.x,e,t),this.y=Lt(this.y,e,t),this.z=Lt(this.z,e,t),this}clampLength(e,t){const n=this.length();return this.divideScalar(n||1).multiplyScalar(Lt(n,e,t))}floor(){return this.x=Math.floor(this.x),this.y=Math.floor(this.y),this.z=Math.floor(this.z),this}ceil(){return this.x=Math.ceil(this.x),this.y=Math.ceil(this.y),this.z=Math.ceil(this.z),this}round(){return this.x=Math.round(this.x),this.y=Math.round(this.y),this.z=Math.round(this.z),this}roundToZero(){return this.x=Math.trunc(this.x),this.y=Math.trunc(this.y),this.z=Math.trunc(this.z),this}negate(){return this.x=-this.x,this.y=-this.y,this.z=-this.z,this}dot(e){return this.x*e.x+this.y*e.y+this.z*e.z}lengthSq(){return this.x*this.x+this.y*this.y+this.z*this.z}length(){return Math.sqrt(this.x*this.x+this.y*this.y+this.z*this.z)}manhattanLength(){return Math.abs(this.x)+Math.abs(this.y)+Math.abs(this.z)}normalize(){return this.divideScalar(this.length()||1)}setLength(e){return this.normalize().multiplyScalar(e)}lerp(e,t){return this.x+=(e.x-this.x)*t,this.y+=(e.y-this.y)*t,this.z+=(e.z-this.z)*t,this}lerpVectors(e,t,n){return this.x=e.x+(t.x-e.x)*n,this.y=e.y+(t.y-e.y)*n,this.z=e.z+(t.z-e.z)*n,this}cross(e){return this.crossVectors(this,e)}crossVectors(e,t){const n=e.x,i=e.y,s=e.z,o=t.x,a=t.y,l=t.z;return this.x=i*l-s*a,this.y=s*o-n*l,this.z=n*a-i*o,this}projectOnVector(e){const t=e.lengthSq();if(t===0)return this.set(0,0,0);const n=e.dot(this)/t;return this.copy(e).multiplyScalar(n)}projectOnPlane(e){return Lh.copy(this).projectOnVector(e),this.sub(Lh)}reflect(e){return this.sub(Lh.copy(e).multiplyScalar(2*this.dot(e)))}angleTo(e){const t=Math.sqrt(this.lengthSq()*e.lengthSq());if(t===0)return Math.PI/2;const n=this.dot(e)/t;return Math.acos(Lt(n,-1,1))}distanceTo(e){return Math.sqrt(this.distanceToSquared(e))}distanceToSquared(e){const t=this.x-e.x,n=this.y-e.y,i=this.z-e.z;return t*t+n*n+i*i}manhattanDistanceTo(e){return Math.abs(this.x-e.x)+Math.abs(this.y-e.y)+Math.abs(this.z-e.z)}setFromSpherical(e){return this.setFromSphericalCoords(e.radius,e.phi,e.theta)}setFromSphericalCoords(e,t,n){const i=Math.sin(t)*e;return this.x=i*Math.sin(n),this.y=Math.cos(t)*e,this.z=i*Math.cos(n),this}setFromCylindrical(e){return this.setFromCylindricalCoords(e.radius,e.theta,e.y)}setFromCylindricalCoords(e,t,n){return this.x=e*Math.sin(t),this.y=n,this.z=e*Math.cos(t),this}setFromMatrixPosition(e){const t=e.elements;return this.x=t[12],this.y=t[13],this.z=t[14],this}setFromMatrixScale(e){const t=this.setFromMatrixColumn(e,0).length(),n=this.setFromMatrixColumn(e,1).length(),i=this.setFromMatrixColumn(e,2).length();return this.x=t,this.y=n,this.z=i,this}setFromMatrixColumn(e,t){return this.fromArray(e.elements,t*4)}setFromMatrix3Column(e,t){return this.fromArray(e.elements,t*3)}setFromEuler(e){return this.x=e._x,this.y=e._y,this.z=e._z,this}setFromColor(e){return this.x=e.r,this.y=e.g,this.z=e.b,this}equals(e){return e.x===this.x&&e.y===this.y&&e.z===this.z}fromArray(e,t=0){return this.x=e[t],this.y=e[t+1],this.z=e[t+2],this}toArray(e=[],t=0){return e[t]=this.x,e[t+1]=this.y,e[t+2]=this.z,e}fromBufferAttribute(e,t){return this.x=e.getX(t),this.y=e.getY(t),this.z=e.getZ(t),this}random(){return this.x=Math.random(),this.y=Math.random(),this.z=Math.random(),this}randomDirection(){const e=Math.random()*Math.PI*2,t=Math.random()*2-1,n=Math.sqrt(1-t*t);return this.x=n*Math.cos(e),this.y=t,this.z=n*Math.sin(e),this}*[Symbol.iterator](){yield this.x,yield this.y,yield this.z}}const Lh=new ne,Em=new nc;class ic{constructor(e=new ne(1/0,1/0,1/0),t=new ne(-1/0,-1/0,-1/0)){this.isBox3=!0,this.min=e,this.max=t}set(e,t){return this.min.copy(e),this.max.copy(t),this}setFromArray(e){this.makeEmpty();for(let t=0,n=e.length;t<n;t+=3)this.expandByPoint(Sr.fromArray(e,t));return this}setFromBufferAttribute(e){this.makeEmpty();for(let t=0,n=e.count;t<n;t++)this.expandByPoint(Sr.fromBufferAttribute(e,t));return this}setFromPoints(e){this.makeEmpty();for(let t=0,n=e.length;t<n;t++)this.expandByPoint(e[t]);return this}setFromCenterAndSize(e,t){const n=Sr.copy(t).multiplyScalar(.5);return this.min.copy(e).sub(n),this.max.copy(e).add(n),this}setFromObject(e,t=!1){return this.makeEmpty(),this.expandByObject(e,t)}clone(){return new this.constructor().copy(this)}copy(e){return this.min.copy(e.min),this.max.copy(e.max),this}makeEmpty(){return this.min.x=this.min.y=this.min.z=1/0,this.max.x=this.max.y=this.max.z=-1/0,this}isEmpty(){return this.max.x<this.min.x||this.max.y<this.min.y||this.max.z<this.min.z}getCenter(e){return this.isEmpty()?e.set(0,0,0):e.addVectors(this.min,this.max).multiplyScalar(.5)}getSize(e){return this.isEmpty()?e.set(0,0,0):e.subVectors(this.max,this.min)}expandByPoint(e){return this.min.min(e),this.max.max(e),this}expandByVector(e){return this.min.sub(e),this.max.add(e),this}expandByScalar(e){return this.min.addScalar(-e),this.max.addScalar(e),this}expandByObject(e,t=!1){e.updateWorldMatrix(!1,!1);const n=e.geometry;if(n!==void 0){const s=n.getAttribute("position");if(t===!0&&s!==void 0&&e.isInstancedMesh!==!0)for(let o=0,a=s.count;o<a;o++)e.isMesh===!0?e.getVertexPosition(o,Sr):Sr.fromBufferAttribute(s,o),Sr.applyMatrix4(e.matrixWorld),this.expandByPoint(Sr);else e.boundingBox!==void 0?(e.boundingBox===null&&e.computeBoundingBox(),bc.copy(e.boundingBox)):(n.boundingBox===null&&n.computeBoundingBox(),bc.copy(n.boundingBox)),bc.applyMatrix4(e.matrixWorld),this.union(bc)}const i=e.children;for(let s=0,o=i.length;s<o;s++)this.expandByObject(i[s],t);return this}containsPoint(e){return e.x>=this.min.x&&e.x<=this.max.x&&e.y>=this.min.y&&e.y<=this.max.y&&e.z>=this.min.z&&e.z<=this.max.z}containsBox(e){return this.min.x<=e.min.x&&e.max.x<=this.max.x&&this.min.y<=e.min.y&&e.max.y<=this.max.y&&this.min.z<=e.min.z&&e.max.z<=this.max.z}getParameter(e,t){return t.set((e.x-this.min.x)/(this.max.x-this.min.x),(e.y-this.min.y)/(this.max.y-this.min.y),(e.z-this.min.z)/(this.max.z-this.min.z))}intersectsBox(e){return e.max.x>=this.min.x&&e.min.x<=this.max.x&&e.max.y>=this.min.y&&e.min.y<=this.max.y&&e.max.z>=this.min.z&&e.min.z<=this.max.z}intersectsSphere(e){return this.clampPoint(e.center,Sr),Sr.distanceToSquared(e.center)<=e.radius*e.radius}intersectsPlane(e){let t,n;return e.normal.x>0?(t=e.normal.x*this.min.x,n=e.normal.x*this.max.x):(t=e.normal.x*this.max.x,n=e.normal.x*this.min.x),e.normal.y>0?(t+=e.normal.y*this.min.y,n+=e.normal.y*this.max.y):(t+=e.normal.y*this.max.y,n+=e.normal.y*this.min.y),e.normal.z>0?(t+=e.normal.z*this.min.z,n+=e.normal.z*this.max.z):(t+=e.normal.z*this.max.z,n+=e.normal.z*this.min.z),t<=-e.constant&&n>=-e.constant}intersectsTriangle(e){if(this.isEmpty())return!1;this.getCenter(nl),wc.subVectors(this.max,nl),jo.subVectors(e.a,nl),Ko.subVectors(e.b,nl),Zo.subVectors(e.c,nl),ms.subVectors(Ko,jo),gs.subVectors(Zo,Ko),Ks.subVectors(jo,Zo);let t=[0,-ms.z,ms.y,0,-gs.z,gs.y,0,-Ks.z,Ks.y,ms.z,0,-ms.x,gs.z,0,-gs.x,Ks.z,0,-Ks.x,-ms.y,ms.x,0,-gs.y,gs.x,0,-Ks.y,Ks.x,0];return!Ih(t,jo,Ko,Zo,wc)||(t=[1,0,0,0,1,0,0,0,1],!Ih(t,jo,Ko,Zo,wc))?!1:(Tc.crossVectors(ms,gs),t=[Tc.x,Tc.y,Tc.z],Ih(t,jo,Ko,Zo,wc))}clampPoint(e,t){return t.copy(e).clamp(this.min,this.max)}distanceToPoint(e){return this.clampPoint(e,Sr).distanceTo(e)}getBoundingSphere(e){return this.isEmpty()?e.makeEmpty():(this.getCenter(e.center),e.radius=this.getSize(Sr).length()*.5),e}intersect(e){return this.min.max(e.min),this.max.min(e.max),this.isEmpty()&&this.makeEmpty(),this}union(e){return this.min.min(e.min),this.max.max(e.max),this}applyMatrix4(e){return this.isEmpty()?this:(Yr[0].set(this.min.x,this.min.y,this.min.z).applyMatrix4(e),Yr[1].set(this.min.x,this.min.y,this.max.z).applyMatrix4(e),Yr[2].set(this.min.x,this.max.y,this.min.z).applyMatrix4(e),Yr[3].set(this.min.x,this.max.y,this.max.z).applyMatrix4(e),Yr[4].set(this.max.x,this.min.y,this.min.z).applyMatrix4(e),Yr[5].set(this.max.x,this.min.y,this.max.z).applyMatrix4(e),Yr[6].set(this.max.x,this.max.y,this.min.z).applyMatrix4(e),Yr[7].set(this.max.x,this.max.y,this.max.z).applyMatrix4(e),this.setFromPoints(Yr),this)}translate(e){return this.min.add(e),this.max.add(e),this}equals(e){return e.min.equals(this.min)&&e.max.equals(this.max)}}const Yr=[new ne,new ne,new ne,new ne,new ne,new ne,new ne,new ne],Sr=new ne,bc=new ic,jo=new ne,Ko=new ne,Zo=new ne,ms=new ne,gs=new ne,Ks=new ne,nl=new ne,wc=new ne,Tc=new ne,Zs=new ne;function Ih(r,e,t,n,i){for(let s=0,o=r.length-3;s<=o;s+=3){Zs.fromArray(r,s);const a=i.x*Math.abs(Zs.x)+i.y*Math.abs(Zs.y)+i.z*Math.abs(Zs.z),l=e.dot(Zs),c=t.dot(Zs),u=n.dot(Zs);if(Math.max(-Math.max(l,c,u),Math.min(l,c,u))>a)return!1}return!0}const yM=new ic,il=new ne,Dh=new ne;class rc{constructor(e=new ne,t=-1){this.isSphere=!0,this.center=e,this.radius=t}set(e,t){return this.center.copy(e),this.radius=t,this}setFromPoints(e,t){const n=this.center;t!==void 0?n.copy(t):yM.setFromPoints(e).getCenter(n);let i=0;for(let s=0,o=e.length;s<o;s++)i=Math.max(i,n.distanceToSquared(e[s]));return this.radius=Math.sqrt(i),this}copy(e){return this.center.copy(e.center),this.radius=e.radius,this}isEmpty(){return this.radius<0}makeEmpty(){return this.center.set(0,0,0),this.radius=-1,this}containsPoint(e){return e.distanceToSquared(this.center)<=this.radius*this.radius}distanceToPoint(e){return e.distanceTo(this.center)-this.radius}intersectsSphere(e){const t=this.radius+e.radius;return e.center.distanceToSquared(this.center)<=t*t}intersectsBox(e){return e.intersectsSphere(this)}intersectsPlane(e){return Math.abs(e.distanceToPoint(this.center))<=this.radius}clampPoint(e,t){const n=this.center.distanceToSquared(e);return t.copy(e),n>this.radius*this.radius&&(t.sub(this.center).normalize(),t.multiplyScalar(this.radius).add(this.center)),t}getBoundingBox(e){return this.isEmpty()?(e.makeEmpty(),e):(e.set(this.center,this.center),e.expandByScalar(this.radius),e)}applyMatrix4(e){return this.center.applyMatrix4(e),this.radius=this.radius*e.getMaxScaleOnAxis(),this}translate(e){return this.center.add(e),this}expandByPoint(e){if(this.isEmpty())return this.center.copy(e),this.radius=0,this;il.subVectors(e,this.center);const t=il.lengthSq();if(t>this.radius*this.radius){const n=Math.sqrt(t),i=(n-this.radius)*.5;this.center.addScaledVector(il,i/n),this.radius+=i}return this}union(e){return e.isEmpty()?this:this.isEmpty()?(this.copy(e),this):(this.center.equals(e.center)===!0?this.radius=Math.max(this.radius,e.radius):(Dh.subVectors(e.center,this.center).setLength(e.radius),this.expandByPoint(il.copy(e.center).add(Dh)),this.expandByPoint(il.copy(e.center).sub(Dh))),this)}equals(e){return e.center.equals(this.center)&&e.radius===this.radius}clone(){return new this.constructor().copy(this)}}const $r=new ne,Nh=new ne,Ec=new ne,vs=new ne,Fh=new ne,Ac=new ne,Uh=new ne;class mp{constructor(e=new ne,t=new ne(0,0,-1)){this.origin=e,this.direction=t}set(e,t){return this.origin.copy(e),this.direction.copy(t),this}copy(e){return this.origin.copy(e.origin),this.direction.copy(e.direction),this}at(e,t){return t.copy(this.origin).addScaledVector(this.direction,e)}lookAt(e){return this.direction.copy(e).sub(this.origin).normalize(),this}recast(e){return this.origin.copy(this.at(e,$r)),this}closestPointToPoint(e,t){t.subVectors(e,this.origin);const n=t.dot(this.direction);return n<0?t.copy(this.origin):t.copy(this.origin).addScaledVector(this.direction,n)}distanceToPoint(e){return Math.sqrt(this.distanceSqToPoint(e))}distanceSqToPoint(e){const t=$r.subVectors(e,this.origin).dot(this.direction);return t<0?this.origin.distanceToSquared(e):($r.copy(this.origin).addScaledVector(this.direction,t),$r.distanceToSquared(e))}distanceSqToSegment(e,t,n,i){Nh.copy(e).add(t).multiplyScalar(.5),Ec.copy(t).sub(e).normalize(),vs.copy(this.origin).sub(Nh);const s=e.distanceTo(t)*.5,o=-this.direction.dot(Ec),a=vs.dot(this.direction),l=-vs.dot(Ec),c=vs.lengthSq(),u=Math.abs(1-o*o);let h,d,f,m;if(u>0)if(h=o*l-a,d=o*a-l,m=s*u,h>=0)if(d>=-m)if(d<=m){const v=1/u;h*=v,d*=v,f=h*(h+o*d+2*a)+d*(o*h+d+2*l)+c}else d=s,h=Math.max(0,-(o*d+a)),f=-h*h+d*(d+2*l)+c;else d=-s,h=Math.max(0,-(o*d+a)),f=-h*h+d*(d+2*l)+c;else d<=-m?(h=Math.max(0,-(-o*s+a)),d=h>0?-s:Math.min(Math.max(-s,-l),s),f=-h*h+d*(d+2*l)+c):d<=m?(h=0,d=Math.min(Math.max(-s,-l),s),f=d*(d+2*l)+c):(h=Math.max(0,-(o*s+a)),d=h>0?s:Math.min(Math.max(-s,-l),s),f=-h*h+d*(d+2*l)+c);else d=o>0?-s:s,h=Math.max(0,-(o*d+a)),f=-h*h+d*(d+2*l)+c;return n&&n.copy(this.origin).addScaledVector(this.direction,h),i&&i.copy(Nh).addScaledVector(Ec,d),f}intersectSphere(e,t){$r.subVectors(e.center,this.origin);const n=$r.dot(this.direction),i=$r.dot($r)-n*n,s=e.radius*e.radius;if(i>s)return null;const o=Math.sqrt(s-i),a=n-o,l=n+o;return l<0?null:a<0?this.at(l,t):this.at(a,t)}intersectsSphere(e){return this.distanceSqToPoint(e.center)<=e.radius*e.radius}distanceToPlane(e){const t=e.normal.dot(this.direction);if(t===0)return e.distanceToPoint(this.origin)===0?0:null;const n=-(this.origin.dot(e.normal)+e.constant)/t;return n>=0?n:null}intersectPlane(e,t){const n=this.distanceToPlane(e);return n===null?null:this.at(n,t)}intersectsPlane(e){const t=e.distanceToPoint(this.origin);return t===0||e.normal.dot(this.direction)*t<0}intersectBox(e,t){let n,i,s,o,a,l;const c=1/this.direction.x,u=1/this.direction.y,h=1/this.direction.z,d=this.origin;return c>=0?(n=(e.min.x-d.x)*c,i=(e.max.x-d.x)*c):(n=(e.max.x-d.x)*c,i=(e.min.x-d.x)*c),u>=0?(s=(e.min.y-d.y)*u,o=(e.max.y-d.y)*u):(s=(e.max.y-d.y)*u,o=(e.min.y-d.y)*u),n>o||s>i||((s>n||isNaN(n))&&(n=s),(o<i||isNaN(i))&&(i=o),h>=0?(a=(e.min.z-d.z)*h,l=(e.max.z-d.z)*h):(a=(e.max.z-d.z)*h,l=(e.min.z-d.z)*h),n>l||a>i)||((a>n||n!==n)&&(n=a),(l<i||i!==i)&&(i=l),i<0)?null:this.at(n>=0?n:i,t)}intersectsBox(e){return this.intersectBox(e,$r)!==null}intersectTriangle(e,t,n,i,s){Fh.subVectors(t,e),Ac.subVectors(n,e),Uh.crossVectors(Fh,Ac);let o=this.direction.dot(Uh),a;if(o>0){if(i)return null;a=1}else if(o<0)a=-1,o=-o;else return null;vs.subVectors(this.origin,e);const l=a*this.direction.dot(Ac.crossVectors(vs,Ac));if(l<0)return null;const c=a*this.direction.dot(Fh.cross(vs));if(c<0||l+c>o)return null;const u=-a*vs.dot(Uh);return u<0?null:this.at(u/o,s)}applyMatrix4(e){return this.origin.applyMatrix4(e),this.direction.transformDirection(e),this}equals(e){return e.origin.equals(this.origin)&&e.direction.equals(this.direction)}clone(){return new this.constructor().copy(this)}}class an{constructor(e,t,n,i,s,o,a,l,c,u,h,d,f,m,v,p){an.prototype.isMatrix4=!0,this.elements=[1,0,0,0,0,1,0,0,0,0,1,0,0,0,0,1],e!==void 0&&this.set(e,t,n,i,s,o,a,l,c,u,h,d,f,m,v,p)}set(e,t,n,i,s,o,a,l,c,u,h,d,f,m,v,p){const g=this.elements;return g[0]=e,g[4]=t,g[8]=n,g[12]=i,g[1]=s,g[5]=o,g[9]=a,g[13]=l,g[2]=c,g[6]=u,g[10]=h,g[14]=d,g[3]=f,g[7]=m,g[11]=v,g[15]=p,this}identity(){return this.set(1,0,0,0,0,1,0,0,0,0,1,0,0,0,0,1),this}clone(){return new an().fromArray(this.elements)}copy(e){const t=this.elements,n=e.elements;return t[0]=n[0],t[1]=n[1],t[2]=n[2],t[3]=n[3],t[4]=n[4],t[5]=n[5],t[6]=n[6],t[7]=n[7],t[8]=n[8],t[9]=n[9],t[10]=n[10],t[11]=n[11],t[12]=n[12],t[13]=n[13],t[14]=n[14],t[15]=n[15],this}copyPosition(e){const t=this.elements,n=e.elements;return t[12]=n[12],t[13]=n[13],t[14]=n[14],this}setFromMatrix3(e){const t=e.elements;return this.set(t[0],t[3],t[6],0,t[1],t[4],t[7],0,t[2],t[5],t[8],0,0,0,0,1),this}extractBasis(e,t,n){return e.setFromMatrixColumn(this,0),t.setFromMatrixColumn(this,1),n.setFromMatrixColumn(this,2),this}makeBasis(e,t,n){return this.set(e.x,t.x,n.x,0,e.y,t.y,n.y,0,e.z,t.z,n.z,0,0,0,0,1),this}extractRotation(e){const t=this.elements,n=e.elements,i=1/Jo.setFromMatrixColumn(e,0).length(),s=1/Jo.setFromMatrixColumn(e,1).length(),o=1/Jo.setFromMatrixColumn(e,2).length();return t[0]=n[0]*i,t[1]=n[1]*i,t[2]=n[2]*i,t[3]=0,t[4]=n[4]*s,t[5]=n[5]*s,t[6]=n[6]*s,t[7]=0,t[8]=n[8]*o,t[9]=n[9]*o,t[10]=n[10]*o,t[11]=0,t[12]=0,t[13]=0,t[14]=0,t[15]=1,this}makeRotationFromEuler(e){const t=this.elements,n=e.x,i=e.y,s=e.z,o=Math.cos(n),a=Math.sin(n),l=Math.cos(i),c=Math.sin(i),u=Math.cos(s),h=Math.sin(s);if(e.order==="XYZ"){const d=o*u,f=o*h,m=a*u,v=a*h;t[0]=l*u,t[4]=-l*h,t[8]=c,t[1]=f+m*c,t[5]=d-v*c,t[9]=-a*l,t[2]=v-d*c,t[6]=m+f*c,t[10]=o*l}else if(e.order==="YXZ"){const d=l*u,f=l*h,m=c*u,v=c*h;t[0]=d+v*a,t[4]=m*a-f,t[8]=o*c,t[1]=o*h,t[5]=o*u,t[9]=-a,t[2]=f*a-m,t[6]=v+d*a,t[10]=o*l}else if(e.order==="ZXY"){const d=l*u,f=l*h,m=c*u,v=c*h;t[0]=d-v*a,t[4]=-o*h,t[8]=m+f*a,t[1]=f+m*a,t[5]=o*u,t[9]=v-d*a,t[2]=-o*c,t[6]=a,t[10]=o*l}else if(e.order==="ZYX"){const d=o*u,f=o*h,m=a*u,v=a*h;t[0]=l*u,t[4]=m*c-f,t[8]=d*c+v,t[1]=l*h,t[5]=v*c+d,t[9]=f*c-m,t[2]=-c,t[6]=a*l,t[10]=o*l}else if(e.order==="YZX"){const d=o*l,f=o*c,m=a*l,v=a*c;t[0]=l*u,t[4]=v-d*h,t[8]=m*h+f,t[1]=h,t[5]=o*u,t[9]=-a*u,t[2]=-c*u,t[6]=f*h+m,t[10]=d-v*h}else if(e.order==="XZY"){const d=o*l,f=o*c,m=a*l,v=a*c;t[0]=l*u,t[4]=-h,t[8]=c*u,t[1]=d*h+v,t[5]=o*u,t[9]=f*h-m,t[2]=m*h-f,t[6]=a*u,t[10]=v*h+d}return t[3]=0,t[7]=0,t[11]=0,t[12]=0,t[13]=0,t[14]=0,t[15]=1,this}makeRotationFromQuaternion(e){return this.compose(MM,e,SM)}lookAt(e,t,n){const i=this.elements;return Xi.subVectors(e,t),Xi.lengthSq()===0&&(Xi.z=1),Xi.normalize(),_s.crossVectors(n,Xi),_s.lengthSq()===0&&(Math.abs(n.z)===1?Xi.x+=1e-4:Xi.z+=1e-4,Xi.normalize(),_s.crossVectors(n,Xi)),_s.normalize(),Cc.crossVectors(Xi,_s),i[0]=_s.x,i[4]=Cc.x,i[8]=Xi.x,i[1]=_s.y,i[5]=Cc.y,i[9]=Xi.y,i[2]=_s.z,i[6]=Cc.z,i[10]=Xi.z,this}multiply(e){return this.multiplyMatrices(this,e)}premultiply(e){return this.multiplyMatrices(e,this)}multiplyMatrices(e,t){const n=e.elements,i=t.elements,s=this.elements,o=n[0],a=n[4],l=n[8],c=n[12],u=n[1],h=n[5],d=n[9],f=n[13],m=n[2],v=n[6],p=n[10],g=n[14],_=n[3],x=n[7],y=n[11],T=n[15],A=i[0],b=i[4],L=i[8],S=i[12],M=i[1],R=i[5],U=i[9],H=i[13],F=i[2],Y=i[6],D=i[10],G=i[14],N=i[3],ie=i[7],k=i[11],se=i[15];return s[0]=o*A+a*M+l*F+c*N,s[4]=o*b+a*R+l*Y+c*ie,s[8]=o*L+a*U+l*D+c*k,s[12]=o*S+a*H+l*G+c*se,s[1]=u*A+h*M+d*F+f*N,s[5]=u*b+h*R+d*Y+f*ie,s[9]=u*L+h*U+d*D+f*k,s[13]=u*S+h*H+d*G+f*se,s[2]=m*A+v*M+p*F+g*N,s[6]=m*b+v*R+p*Y+g*ie,s[10]=m*L+v*U+p*D+g*k,s[14]=m*S+v*H+p*G+g*se,s[3]=_*A+x*M+y*F+T*N,s[7]=_*b+x*R+y*Y+T*ie,s[11]=_*L+x*U+y*D+T*k,s[15]=_*S+x*H+y*G+T*se,this}multiplyScalar(e){const t=this.elements;return t[0]*=e,t[4]*=e,t[8]*=e,t[12]*=e,t[1]*=e,t[5]*=e,t[9]*=e,t[13]*=e,t[2]*=e,t[6]*=e,t[10]*=e,t[14]*=e,t[3]*=e,t[7]*=e,t[11]*=e,t[15]*=e,this}determinant(){const e=this.elements,t=e[0],n=e[4],i=e[8],s=e[12],o=e[1],a=e[5],l=e[9],c=e[13],u=e[2],h=e[6],d=e[10],f=e[14],m=e[3],v=e[7],p=e[11],g=e[15];return m*(+s*l*h-i*c*h-s*a*d+n*c*d+i*a*f-n*l*f)+v*(+t*l*f-t*c*d+s*o*d-i*o*f+i*c*u-s*l*u)+p*(+t*c*h-t*a*f-s*o*h+n*o*f+s*a*u-n*c*u)+g*(-i*a*u-t*l*h+t*a*d+i*o*h-n*o*d+n*l*u)}transpose(){const e=this.elements;let t;return t=e[1],e[1]=e[4],e[4]=t,t=e[2],e[2]=e[8],e[8]=t,t=e[6],e[6]=e[9],e[9]=t,t=e[3],e[3]=e[12],e[12]=t,t=e[7],e[7]=e[13],e[13]=t,t=e[11],e[11]=e[14],e[14]=t,this}setPosition(e,t,n){const i=this.elements;return e.isVector3?(i[12]=e.x,i[13]=e.y,i[14]=e.z):(i[12]=e,i[13]=t,i[14]=n),this}invert(){const e=this.elements,t=e[0],n=e[1],i=e[2],s=e[3],o=e[4],a=e[5],l=e[6],c=e[7],u=e[8],h=e[9],d=e[10],f=e[11],m=e[12],v=e[13],p=e[14],g=e[15],_=h*p*c-v*d*c+v*l*f-a*p*f-h*l*g+a*d*g,x=m*d*c-u*p*c-m*l*f+o*p*f+u*l*g-o*d*g,y=u*v*c-m*h*c+m*a*f-o*v*f-u*a*g+o*h*g,T=m*h*l-u*v*l-m*a*d+o*v*d+u*a*p-o*h*p,A=t*_+n*x+i*y+s*T;if(A===0)return this.set(0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0);const b=1/A;return e[0]=_*b,e[1]=(v*d*s-h*p*s-v*i*f+n*p*f+h*i*g-n*d*g)*b,e[2]=(a*p*s-v*l*s+v*i*c-n*p*c-a*i*g+n*l*g)*b,e[3]=(h*l*s-a*d*s-h*i*c+n*d*c+a*i*f-n*l*f)*b,e[4]=x*b,e[5]=(u*p*s-m*d*s+m*i*f-t*p*f-u*i*g+t*d*g)*b,e[6]=(m*l*s-o*p*s-m*i*c+t*p*c+o*i*g-t*l*g)*b,e[7]=(o*d*s-u*l*s+u*i*c-t*d*c-o*i*f+t*l*f)*b,e[8]=y*b,e[9]=(m*h*s-u*v*s-m*n*f+t*v*f+u*n*g-t*h*g)*b,e[10]=(o*v*s-m*a*s+m*n*c-t*v*c-o*n*g+t*a*g)*b,e[11]=(u*a*s-o*h*s-u*n*c+t*h*c+o*n*f-t*a*f)*b,e[12]=T*b,e[13]=(u*v*i-m*h*i+m*n*d-t*v*d-u*n*p+t*h*p)*b,e[14]=(m*a*i-o*v*i-m*n*l+t*v*l+o*n*p-t*a*p)*b,e[15]=(o*h*i-u*a*i+u*n*l-t*h*l-o*n*d+t*a*d)*b,this}scale(e){const t=this.elements,n=e.x,i=e.y,s=e.z;return t[0]*=n,t[4]*=i,t[8]*=s,t[1]*=n,t[5]*=i,t[9]*=s,t[2]*=n,t[6]*=i,t[10]*=s,t[3]*=n,t[7]*=i,t[11]*=s,this}getMaxScaleOnAxis(){const e=this.elements,t=e[0]*e[0]+e[1]*e[1]+e[2]*e[2],n=e[4]*e[4]+e[5]*e[5]+e[6]*e[6],i=e[8]*e[8]+e[9]*e[9]+e[10]*e[10];return Math.sqrt(Math.max(t,n,i))}makeTranslation(e,t,n){return e.isVector3?this.set(1,0,0,e.x,0,1,0,e.y,0,0,1,e.z,0,0,0,1):this.set(1,0,0,e,0,1,0,t,0,0,1,n,0,0,0,1),this}makeRotationX(e){const t=Math.cos(e),n=Math.sin(e);return this.set(1,0,0,0,0,t,-n,0,0,n,t,0,0,0,0,1),this}makeRotationY(e){const t=Math.cos(e),n=Math.sin(e);return this.set(t,0,n,0,0,1,0,0,-n,0,t,0,0,0,0,1),this}makeRotationZ(e){const t=Math.cos(e),n=Math.sin(e);return this.set(t,-n,0,0,n,t,0,0,0,0,1,0,0,0,0,1),this}makeRotationAxis(e,t){const n=Math.cos(t),i=Math.sin(t),s=1-n,o=e.x,a=e.y,l=e.z,c=s*o,u=s*a;return this.set(c*o+n,c*a-i*l,c*l+i*a,0,c*a+i*l,u*a+n,u*l-i*o,0,c*l-i*a,u*l+i*o,s*l*l+n,0,0,0,0,1),this}makeScale(e,t,n){return this.set(e,0,0,0,0,t,0,0,0,0,n,0,0,0,0,1),this}makeShear(e,t,n,i,s,o){return this.set(1,n,s,0,e,1,o,0,t,i,1,0,0,0,0,1),this}compose(e,t,n){const i=this.elements,s=t._x,o=t._y,a=t._z,l=t._w,c=s+s,u=o+o,h=a+a,d=s*c,f=s*u,m=s*h,v=o*u,p=o*h,g=a*h,_=l*c,x=l*u,y=l*h,T=n.x,A=n.y,b=n.z;return i[0]=(1-(v+g))*T,i[1]=(f+y)*T,i[2]=(m-x)*T,i[3]=0,i[4]=(f-y)*A,i[5]=(1-(d+g))*A,i[6]=(p+_)*A,i[7]=0,i[8]=(m+x)*b,i[9]=(p-_)*b,i[10]=(1-(d+v))*b,i[11]=0,i[12]=e.x,i[13]=e.y,i[14]=e.z,i[15]=1,this}decompose(e,t,n){const i=this.elements;let s=Jo.set(i[0],i[1],i[2]).length();const o=Jo.set(i[4],i[5],i[6]).length(),a=Jo.set(i[8],i[9],i[10]).length();this.determinant()<0&&(s=-s),e.x=i[12],e.y=i[13],e.z=i[14],br.copy(this);const c=1/s,u=1/o,h=1/a;return br.elements[0]*=c,br.elements[1]*=c,br.elements[2]*=c,br.elements[4]*=u,br.elements[5]*=u,br.elements[6]*=u,br.elements[8]*=h,br.elements[9]*=h,br.elements[10]*=h,t.setFromRotationMatrix(br),n.x=s,n.y=o,n.z=a,this}makePerspective(e,t,n,i,s,o,a=os){const l=this.elements,c=2*s/(t-e),u=2*s/(n-i),h=(t+e)/(t-e),d=(n+i)/(n-i);let f,m;if(a===os)f=-(o+s)/(o-s),m=-2*o*s/(o-s);else if(a===Vu)f=-o/(o-s),m=-o*s/(o-s);else throw new Error("THREE.Matrix4.makePerspective(): Invalid coordinate system: "+a);return l[0]=c,l[4]=0,l[8]=h,l[12]=0,l[1]=0,l[5]=u,l[9]=d,l[13]=0,l[2]=0,l[6]=0,l[10]=f,l[14]=m,l[3]=0,l[7]=0,l[11]=-1,l[15]=0,this}makeOrthographic(e,t,n,i,s,o,a=os){const l=this.elements,c=1/(t-e),u=1/(n-i),h=1/(o-s),d=(t+e)*c,f=(n+i)*u;let m,v;if(a===os)m=(o+s)*h,v=-2*h;else if(a===Vu)m=s*h,v=-1*h;else throw new Error("THREE.Matrix4.makeOrthographic(): Invalid coordinate system: "+a);return l[0]=2*c,l[4]=0,l[8]=0,l[12]=-d,l[1]=0,l[5]=2*u,l[9]=0,l[13]=-f,l[2]=0,l[6]=0,l[10]=v,l[14]=-m,l[3]=0,l[7]=0,l[11]=0,l[15]=1,this}equals(e){const t=this.elements,n=e.elements;for(let i=0;i<16;i++)if(t[i]!==n[i])return!1;return!0}fromArray(e,t=0){for(let n=0;n<16;n++)this.elements[n]=e[n+t];return this}toArray(e=[],t=0){const n=this.elements;return e[t]=n[0],e[t+1]=n[1],e[t+2]=n[2],e[t+3]=n[3],e[t+4]=n[4],e[t+5]=n[5],e[t+6]=n[6],e[t+7]=n[7],e[t+8]=n[8],e[t+9]=n[9],e[t+10]=n[10],e[t+11]=n[11],e[t+12]=n[12],e[t+13]=n[13],e[t+14]=n[14],e[t+15]=n[15],e}}const Jo=new ne,br=new an,MM=new ne(0,0,0),SM=new ne(1,1,1),_s=new ne,Cc=new ne,Xi=new ne,Am=new an,Cm=new nc;class kr{constructor(e=0,t=0,n=0,i=kr.DEFAULT_ORDER){this.isEuler=!0,this._x=e,this._y=t,this._z=n,this._order=i}get x(){return this._x}set x(e){this._x=e,this._onChangeCallback()}get y(){return this._y}set y(e){this._y=e,this._onChangeCallback()}get z(){return this._z}set z(e){this._z=e,this._onChangeCallback()}get order(){return this._order}set order(e){this._order=e,this._onChangeCallback()}set(e,t,n,i=this._order){return this._x=e,this._y=t,this._z=n,this._order=i,this._onChangeCallback(),this}clone(){return new this.constructor(this._x,this._y,this._z,this._order)}copy(e){return this._x=e._x,this._y=e._y,this._z=e._z,this._order=e._order,this._onChangeCallback(),this}setFromRotationMatrix(e,t=this._order,n=!0){const i=e.elements,s=i[0],o=i[4],a=i[8],l=i[1],c=i[5],u=i[9],h=i[2],d=i[6],f=i[10];switch(t){case"XYZ":this._y=Math.asin(Lt(a,-1,1)),Math.abs(a)<.9999999?(this._x=Math.atan2(-u,f),this._z=Math.atan2(-o,s)):(this._x=Math.atan2(d,c),this._z=0);break;case"YXZ":this._x=Math.asin(-Lt(u,-1,1)),Math.abs(u)<.9999999?(this._y=Math.atan2(a,f),this._z=Math.atan2(l,c)):(this._y=Math.atan2(-h,s),this._z=0);break;case"ZXY":this._x=Math.asin(Lt(d,-1,1)),Math.abs(d)<.9999999?(this._y=Math.atan2(-h,f),this._z=Math.atan2(-o,c)):(this._y=0,this._z=Math.atan2(l,s));break;case"ZYX":this._y=Math.asin(-Lt(h,-1,1)),Math.abs(h)<.9999999?(this._x=Math.atan2(d,f),this._z=Math.atan2(l,s)):(this._x=0,this._z=Math.atan2(-o,c));break;case"YZX":this._z=Math.asin(Lt(l,-1,1)),Math.abs(l)<.9999999?(this._x=Math.atan2(-u,c),this._y=Math.atan2(-h,s)):(this._x=0,this._y=Math.atan2(a,f));break;case"XZY":this._z=Math.asin(-Lt(o,-1,1)),Math.abs(o)<.9999999?(this._x=Math.atan2(d,c),this._y=Math.atan2(a,s)):(this._x=Math.atan2(-u,f),this._y=0);break;default:console.warn("THREE.Euler: .setFromRotationMatrix() encountered an unknown order: "+t)}return this._order=t,n===!0&&this._onChangeCallback(),this}setFromQuaternion(e,t,n){return Am.makeRotationFromQuaternion(e),this.setFromRotationMatrix(Am,t,n)}setFromVector3(e,t=this._order){return this.set(e.x,e.y,e.z,t)}reorder(e){return Cm.setFromEuler(this),this.setFromQuaternion(Cm,e)}equals(e){return e._x===this._x&&e._y===this._y&&e._z===this._z&&e._order===this._order}fromArray(e){return this._x=e[0],this._y=e[1],this._z=e[2],e[3]!==void 0&&(this._order=e[3]),this._onChangeCallback(),this}toArray(e=[],t=0){return e[t]=this._x,e[t+1]=this._y,e[t+2]=this._z,e[t+3]=this._order,e}_onChange(e){return this._onChangeCallback=e,this}_onChangeCallback(){}*[Symbol.iterator](){yield this._x,yield this._y,yield this._z,yield this._order}}kr.DEFAULT_ORDER="XYZ";class Lv{constructor(){this.mask=1}set(e){this.mask=(1<<e|0)>>>0}enable(e){this.mask|=1<<e|0}enableAll(){this.mask=-1}toggle(e){this.mask^=1<<e|0}disable(e){this.mask&=~(1<<e|0)}disableAll(){this.mask=0}test(e){return(this.mask&e.mask)!==0}isEnabled(e){return(this.mask&(1<<e|0))!==0}}let bM=0;const Rm=new ne,Qo=new nc,qr=new an,Rc=new ne,rl=new ne,wM=new ne,TM=new nc,Pm=new ne(1,0,0),km=new ne(0,1,0),Lm=new ne(0,0,1),Im={type:"added"},EM={type:"removed"},ea={type:"childadded",child:null},Bh={type:"childremoved",child:null};class $n extends Ya{constructor(){super(),this.isObject3D=!0,Object.defineProperty(this,"id",{value:bM++}),this.uuid=$a(),this.name="",this.type="Object3D",this.parent=null,this.children=[],this.up=$n.DEFAULT_UP.clone();const e=new ne,t=new kr,n=new nc,i=new ne(1,1,1);function s(){n.setFromEuler(t,!1)}function o(){t.setFromQuaternion(n,void 0,!1)}t._onChange(s),n._onChange(o),Object.defineProperties(this,{position:{configurable:!0,enumerable:!0,value:e},rotation:{configurable:!0,enumerable:!0,value:t},quaternion:{configurable:!0,enumerable:!0,value:n},scale:{configurable:!0,enumerable:!0,value:i},modelViewMatrix:{value:new an},normalMatrix:{value:new Tt}}),this.matrix=new an,this.matrixWorld=new an,this.matrixAutoUpdate=$n.DEFAULT_MATRIX_AUTO_UPDATE,this.matrixWorldAutoUpdate=$n.DEFAULT_MATRIX_WORLD_AUTO_UPDATE,this.matrixWorldNeedsUpdate=!1,this.layers=new Lv,this.visible=!0,this.castShadow=!1,this.receiveShadow=!1,this.frustumCulled=!0,this.renderOrder=0,this.animations=[],this.userData={}}onBeforeShadow(){}onAfterShadow(){}onBeforeRender(){}onAfterRender(){}applyMatrix4(e){this.matrixAutoUpdate&&this.updateMatrix(),this.matrix.premultiply(e),this.matrix.decompose(this.position,this.quaternion,this.scale)}applyQuaternion(e){return this.quaternion.premultiply(e),this}setRotationFromAxisAngle(e,t){this.quaternion.setFromAxisAngle(e,t)}setRotationFromEuler(e){this.quaternion.setFromEuler(e,!0)}setRotationFromMatrix(e){this.quaternion.setFromRotationMatrix(e)}setRotationFromQuaternion(e){this.quaternion.copy(e)}rotateOnAxis(e,t){return Qo.setFromAxisAngle(e,t),this.quaternion.multiply(Qo),this}rotateOnWorldAxis(e,t){return Qo.setFromAxisAngle(e,t),this.quaternion.premultiply(Qo),this}rotateX(e){return this.rotateOnAxis(Pm,e)}rotateY(e){return this.rotateOnAxis(km,e)}rotateZ(e){return this.rotateOnAxis(Lm,e)}translateOnAxis(e,t){return Rm.copy(e).applyQuaternion(this.quaternion),this.position.add(Rm.multiplyScalar(t)),this}translateX(e){return this.translateOnAxis(Pm,e)}translateY(e){return this.translateOnAxis(km,e)}translateZ(e){return this.translateOnAxis(Lm,e)}localToWorld(e){return this.updateWorldMatrix(!0,!1),e.applyMatrix4(this.matrixWorld)}worldToLocal(e){return this.updateWorldMatrix(!0,!1),e.applyMatrix4(qr.copy(this.matrixWorld).invert())}lookAt(e,t,n){e.isVector3?Rc.copy(e):Rc.set(e,t,n);const i=this.parent;this.updateWorldMatrix(!0,!1),rl.setFromMatrixPosition(this.matrixWorld),this.isCamera||this.isLight?qr.lookAt(rl,Rc,this.up):qr.lookAt(Rc,rl,this.up),this.quaternion.setFromRotationMatrix(qr),i&&(qr.extractRotation(i.matrixWorld),Qo.setFromRotationMatrix(qr),this.quaternion.premultiply(Qo.invert()))}add(e){if(arguments.length>1){for(let t=0;t<arguments.length;t++)this.add(arguments[t]);return this}return e===this?(console.error("THREE.Object3D.add: object can't be added as a child of itself.",e),this):(e&&e.isObject3D?(e.removeFromParent(),e.parent=this,this.children.push(e),e.dispatchEvent(Im),ea.child=e,this.dispatchEvent(ea),ea.child=null):console.error("THREE.Object3D.add: object not an instance of THREE.Object3D.",e),this)}remove(e){if(arguments.length>1){for(let n=0;n<arguments.length;n++)this.remove(arguments[n]);return this}const t=this.children.indexOf(e);return t!==-1&&(e.parent=null,this.children.splice(t,1),e.dispatchEvent(EM),Bh.child=e,this.dispatchEvent(Bh),Bh.child=null),this}removeFromParent(){const e=this.parent;return e!==null&&e.remove(this),this}clear(){return this.remove(...this.children)}attach(e){return this.updateWorldMatrix(!0,!1),qr.copy(this.matrixWorld).invert(),e.parent!==null&&(e.parent.updateWorldMatrix(!0,!1),qr.multiply(e.parent.matrixWorld)),e.applyMatrix4(qr),e.removeFromParent(),e.parent=this,this.children.push(e),e.updateWorldMatrix(!1,!0),e.dispatchEvent(Im),ea.child=e,this.dispatchEvent(ea),ea.child=null,this}getObjectById(e){return this.getObjectByProperty("id",e)}getObjectByName(e){return this.getObjectByProperty("name",e)}getObjectByProperty(e,t){if(this[e]===t)return this;for(let n=0,i=this.children.length;n<i;n++){const o=this.children[n].getObjectByProperty(e,t);if(o!==void 0)return o}}getObjectsByProperty(e,t,n=[]){this[e]===t&&n.push(this);const i=this.children;for(let s=0,o=i.length;s<o;s++)i[s].getObjectsByProperty(e,t,n);return n}getWorldPosition(e){return this.updateWorldMatrix(!0,!1),e.setFromMatrixPosition(this.matrixWorld)}getWorldQuaternion(e){return this.updateWorldMatrix(!0,!1),this.matrixWorld.decompose(rl,e,wM),e}getWorldScale(e){return this.updateWorldMatrix(!0,!1),this.matrixWorld.decompose(rl,TM,e),e}getWorldDirection(e){this.updateWorldMatrix(!0,!1);const t=this.matrixWorld.elements;return e.set(t[8],t[9],t[10]).normalize()}raycast(){}traverse(e){e(this);const t=this.children;for(let n=0,i=t.length;n<i;n++)t[n].traverse(e)}traverseVisible(e){if(this.visible===!1)return;e(this);const t=this.children;for(let n=0,i=t.length;n<i;n++)t[n].traverseVisible(e)}traverseAncestors(e){const t=this.parent;t!==null&&(e(t),t.traverseAncestors(e))}updateMatrix(){this.matrix.compose(this.position,this.quaternion,this.scale),this.matrixWorldNeedsUpdate=!0}updateMatrixWorld(e){this.matrixAutoUpdate&&this.updateMatrix(),(this.matrixWorldNeedsUpdate||e)&&(this.matrixWorldAutoUpdate===!0&&(this.parent===null?this.matrixWorld.copy(this.matrix):this.matrixWorld.multiplyMatrices(this.parent.matrixWorld,this.matrix)),this.matrixWorldNeedsUpdate=!1,e=!0);const t=this.children;for(let n=0,i=t.length;n<i;n++)t[n].updateMatrixWorld(e)}updateWorldMatrix(e,t){const n=this.parent;if(e===!0&&n!==null&&n.updateWorldMatrix(!0,!1),this.matrixAutoUpdate&&this.updateMatrix(),this.matrixWorldAutoUpdate===!0&&(this.parent===null?this.matrixWorld.copy(this.matrix):this.matrixWorld.multiplyMatrices(this.parent.matrixWorld,this.matrix)),t===!0){const i=this.children;for(let s=0,o=i.length;s<o;s++)i[s].updateWorldMatrix(!1,!0)}}toJSON(e){const t=e===void 0||typeof e=="string",n={};t&&(e={geometries:{},materials:{},textures:{},images:{},shapes:{},skeletons:{},animations:{},nodes:{}},n.metadata={version:4.6,type:"Object",generator:"Object3D.toJSON"});const i={};i.uuid=this.uuid,i.type=this.type,this.name!==""&&(i.name=this.name),this.castShadow===!0&&(i.castShadow=!0),this.receiveShadow===!0&&(i.receiveShadow=!0),this.visible===!1&&(i.visible=!1),this.frustumCulled===!1&&(i.frustumCulled=!1),this.renderOrder!==0&&(i.renderOrder=this.renderOrder),Object.keys(this.userData).length>0&&(i.userData=this.userData),i.layers=this.layers.mask,i.matrix=this.matrix.toArray(),i.up=this.up.toArray(),this.matrixAutoUpdate===!1&&(i.matrixAutoUpdate=!1),this.isInstancedMesh&&(i.type="InstancedMesh",i.count=this.count,i.instanceMatrix=this.instanceMatrix.toJSON(),this.instanceColor!==null&&(i.instanceColor=this.instanceColor.toJSON())),this.isBatchedMesh&&(i.type="BatchedMesh",i.perObjectFrustumCulled=this.perObjectFrustumCulled,i.sortObjects=this.sortObjects,i.drawRanges=this._drawRanges,i.reservedRanges=this._reservedRanges,i.visibility=this._visibility,i.active=this._active,i.bounds=this._bounds.map(a=>({boxInitialized:a.boxInitialized,boxMin:a.box.min.toArray(),boxMax:a.box.max.toArray(),sphereInitialized:a.sphereInitialized,sphereRadius:a.sphere.radius,sphereCenter:a.sphere.center.toArray()})),i.maxInstanceCount=this._maxInstanceCount,i.maxVertexCount=this._maxVertexCount,i.maxIndexCount=this._maxIndexCount,i.geometryInitialized=this._geometryInitialized,i.geometryCount=this._geometryCount,i.matricesTexture=this._matricesTexture.toJSON(e),this._colorsTexture!==null&&(i.colorsTexture=this._colorsTexture.toJSON(e)),this.boundingSphere!==null&&(i.boundingSphere={center:i.boundingSphere.center.toArray(),radius:i.boundingSphere.radius}),this.boundingBox!==null&&(i.boundingBox={min:i.boundingBox.min.toArray(),max:i.boundingBox.max.toArray()}));function s(a,l){return a[l.uuid]===void 0&&(a[l.uuid]=l.toJSON(e)),l.uuid}if(this.isScene)this.background&&(this.background.isColor?i.background=this.background.toJSON():this.background.isTexture&&(i.background=this.background.toJSON(e).uuid)),this.environment&&this.environment.isTexture&&this.environment.isRenderTargetTexture!==!0&&(i.environment=this.environment.toJSON(e).uuid);else if(this.isMesh||this.isLine||this.isPoints){i.geometry=s(e.geometries,this.geometry);const a=this.geometry.parameters;if(a!==void 0&&a.shapes!==void 0){const l=a.shapes;if(Array.isArray(l))for(let c=0,u=l.length;c<u;c++){const h=l[c];s(e.shapes,h)}else s(e.shapes,l)}}if(this.isSkinnedMesh&&(i.bindMode=this.bindMode,i.bindMatrix=this.bindMatrix.toArray(),this.skeleton!==void 0&&(s(e.skeletons,this.skeleton),i.skeleton=this.skeleton.uuid)),this.material!==void 0)if(Array.isArray(this.material)){const a=[];for(let l=0,c=this.material.length;l<c;l++)a.push(s(e.materials,this.material[l]));i.material=a}else i.material=s(e.materials,this.material);if(this.children.length>0){i.children=[];for(let a=0;a<this.children.length;a++)i.children.push(this.children[a].toJSON(e).object)}if(this.animations.length>0){i.animations=[];for(let a=0;a<this.animations.length;a++){const l=this.animations[a];i.animations.push(s(e.animations,l))}}if(t){const a=o(e.geometries),l=o(e.materials),c=o(e.textures),u=o(e.images),h=o(e.shapes),d=o(e.skeletons),f=o(e.animations),m=o(e.nodes);a.length>0&&(n.geometries=a),l.length>0&&(n.materials=l),c.length>0&&(n.textures=c),u.length>0&&(n.images=u),h.length>0&&(n.shapes=h),d.length>0&&(n.skeletons=d),f.length>0&&(n.animations=f),m.length>0&&(n.nodes=m)}return n.object=i,n;function o(a){const l=[];for(const c in a){const u=a[c];delete u.metadata,l.push(u)}return l}}clone(e){return new this.constructor().copy(this,e)}copy(e,t=!0){if(this.name=e.name,this.up.copy(e.up),this.position.copy(e.position),this.rotation.order=e.rotation.order,this.quaternion.copy(e.quaternion),this.scale.copy(e.scale),this.matrix.copy(e.matrix),this.matrixWorld.copy(e.matrixWorld),this.matrixAutoUpdate=e.matrixAutoUpdate,this.matrixWorldAutoUpdate=e.matrixWorldAutoUpdate,this.matrixWorldNeedsUpdate=e.matrixWorldNeedsUpdate,this.layers.mask=e.layers.mask,this.visible=e.visible,this.castShadow=e.castShadow,this.receiveShadow=e.receiveShadow,this.frustumCulled=e.frustumCulled,this.renderOrder=e.renderOrder,this.animations=e.animations.slice(),this.userData=JSON.parse(JSON.stringify(e.userData)),t===!0)for(let n=0;n<e.children.length;n++){const i=e.children[n];this.add(i.clone())}return this}}$n.DEFAULT_UP=new ne(0,1,0);$n.DEFAULT_MATRIX_AUTO_UPDATE=!0;$n.DEFAULT_MATRIX_WORLD_AUTO_UPDATE=!0;const wr=new ne,jr=new ne,Oh=new ne,Kr=new ne,ta=new ne,na=new ne,Dm=new ne,Hh=new ne,zh=new ne,Wh=new ne,Gh=new Ht,Vh=new Ht,Xh=new Ht;class mr{constructor(e=new ne,t=new ne,n=new ne){this.a=e,this.b=t,this.c=n}static getNormal(e,t,n,i){i.subVectors(n,t),wr.subVectors(e,t),i.cross(wr);const s=i.lengthSq();return s>0?i.multiplyScalar(1/Math.sqrt(s)):i.set(0,0,0)}static getBarycoord(e,t,n,i,s){wr.subVectors(i,t),jr.subVectors(n,t),Oh.subVectors(e,t);const o=wr.dot(wr),a=wr.dot(jr),l=wr.dot(Oh),c=jr.dot(jr),u=jr.dot(Oh),h=o*c-a*a;if(h===0)return s.set(0,0,0),null;const d=1/h,f=(c*l-a*u)*d,m=(o*u-a*l)*d;return s.set(1-f-m,m,f)}static containsPoint(e,t,n,i){return this.getBarycoord(e,t,n,i,Kr)===null?!1:Kr.x>=0&&Kr.y>=0&&Kr.x+Kr.y<=1}static getInterpolation(e,t,n,i,s,o,a,l){return this.getBarycoord(e,t,n,i,Kr)===null?(l.x=0,l.y=0,"z"in l&&(l.z=0),"w"in l&&(l.w=0),null):(l.setScalar(0),l.addScaledVector(s,Kr.x),l.addScaledVector(o,Kr.y),l.addScaledVector(a,Kr.z),l)}static getInterpolatedAttribute(e,t,n,i,s,o){return Gh.setScalar(0),Vh.setScalar(0),Xh.setScalar(0),Gh.fromBufferAttribute(e,t),Vh.fromBufferAttribute(e,n),Xh.fromBufferAttribute(e,i),o.setScalar(0),o.addScaledVector(Gh,s.x),o.addScaledVector(Vh,s.y),o.addScaledVector(Xh,s.z),o}static isFrontFacing(e,t,n,i){return wr.subVectors(n,t),jr.subVectors(e,t),wr.cross(jr).dot(i)<0}set(e,t,n){return this.a.copy(e),this.b.copy(t),this.c.copy(n),this}setFromPointsAndIndices(e,t,n,i){return this.a.copy(e[t]),this.b.copy(e[n]),this.c.copy(e[i]),this}setFromAttributeAndIndices(e,t,n,i){return this.a.fromBufferAttribute(e,t),this.b.fromBufferAttribute(e,n),this.c.fromBufferAttribute(e,i),this}clone(){return new this.constructor().copy(this)}copy(e){return this.a.copy(e.a),this.b.copy(e.b),this.c.copy(e.c),this}getArea(){return wr.subVectors(this.c,this.b),jr.subVectors(this.a,this.b),wr.cross(jr).length()*.5}getMidpoint(e){return e.addVectors(this.a,this.b).add(this.c).multiplyScalar(1/3)}getNormal(e){return mr.getNormal(this.a,this.b,this.c,e)}getPlane(e){return e.setFromCoplanarPoints(this.a,this.b,this.c)}getBarycoord(e,t){return mr.getBarycoord(e,this.a,this.b,this.c,t)}getInterpolation(e,t,n,i,s){return mr.getInterpolation(e,this.a,this.b,this.c,t,n,i,s)}containsPoint(e){return mr.containsPoint(e,this.a,this.b,this.c)}isFrontFacing(e){return mr.isFrontFacing(this.a,this.b,this.c,e)}intersectsBox(e){return e.intersectsTriangle(this)}closestPointToPoint(e,t){const n=this.a,i=this.b,s=this.c;let o,a;ta.subVectors(i,n),na.subVectors(s,n),Hh.subVectors(e,n);const l=ta.dot(Hh),c=na.dot(Hh);if(l<=0&&c<=0)return t.copy(n);zh.subVectors(e,i);const u=ta.dot(zh),h=na.dot(zh);if(u>=0&&h<=u)return t.copy(i);const d=l*h-u*c;if(d<=0&&l>=0&&u<=0)return o=l/(l-u),t.copy(n).addScaledVector(ta,o);Wh.subVectors(e,s);const f=ta.dot(Wh),m=na.dot(Wh);if(m>=0&&f<=m)return t.copy(s);const v=f*c-l*m;if(v<=0&&c>=0&&m<=0)return a=c/(c-m),t.copy(n).addScaledVector(na,a);const p=u*m-f*h;if(p<=0&&h-u>=0&&f-m>=0)return Dm.subVectors(s,i),a=(h-u)/(h-u+(f-m)),t.copy(i).addScaledVector(Dm,a);const g=1/(p+v+d);return o=v*g,a=d*g,t.copy(n).addScaledVector(ta,o).addScaledVector(na,a)}equals(e){return e.a.equals(this.a)&&e.b.equals(this.b)&&e.c.equals(this.c)}}const Iv={aliceblue:15792383,antiquewhite:16444375,aqua:65535,aquamarine:8388564,azure:15794175,beige:16119260,bisque:16770244,black:0,blanchedalmond:16772045,blue:255,blueviolet:9055202,brown:10824234,burlywood:14596231,cadetblue:6266528,chartreuse:8388352,chocolate:13789470,coral:16744272,cornflowerblue:6591981,cornsilk:16775388,crimson:14423100,cyan:65535,darkblue:139,darkcyan:35723,darkgoldenrod:12092939,darkgray:11119017,darkgreen:25600,darkgrey:11119017,darkkhaki:12433259,darkmagenta:9109643,darkolivegreen:5597999,darkorange:16747520,darkorchid:10040012,darkred:9109504,darksalmon:15308410,darkseagreen:9419919,darkslateblue:4734347,darkslategray:3100495,darkslategrey:3100495,darkturquoise:52945,darkviolet:9699539,deeppink:16716947,deepskyblue:49151,dimgray:6908265,dimgrey:6908265,dodgerblue:2003199,firebrick:11674146,floralwhite:16775920,forestgreen:2263842,fuchsia:16711935,gainsboro:14474460,ghostwhite:16316671,gold:16766720,goldenrod:14329120,gray:8421504,green:32768,greenyellow:11403055,grey:8421504,honeydew:15794160,hotpink:16738740,indianred:13458524,indigo:4915330,ivory:16777200,khaki:15787660,lavender:15132410,lavenderblush:16773365,lawngreen:8190976,lemonchiffon:16775885,lightblue:11393254,lightcoral:15761536,lightcyan:14745599,lightgoldenrodyellow:16448210,lightgray:13882323,lightgreen:9498256,lightgrey:13882323,lightpink:16758465,lightsalmon:16752762,lightseagreen:2142890,lightskyblue:8900346,lightslategray:7833753,lightslategrey:7833753,lightsteelblue:11584734,lightyellow:16777184,lime:65280,limegreen:3329330,linen:16445670,magenta:16711935,maroon:8388608,mediumaquamarine:6737322,mediumblue:205,mediumorchid:12211667,mediumpurple:9662683,mediumseagreen:3978097,mediumslateblue:8087790,mediumspringgreen:64154,mediumturquoise:4772300,mediumvioletred:13047173,midnightblue:1644912,mintcream:16121850,mistyrose:16770273,moccasin:16770229,navajowhite:16768685,navy:128,oldlace:16643558,olive:8421376,olivedrab:7048739,orange:16753920,orangered:16729344,orchid:14315734,palegoldenrod:15657130,palegreen:10025880,paleturquoise:11529966,palevioletred:14381203,papayawhip:16773077,peachpuff:16767673,peru:13468991,pink:16761035,plum:14524637,powderblue:11591910,purple:8388736,rebeccapurple:6697881,red:16711680,rosybrown:12357519,royalblue:4286945,saddlebrown:9127187,salmon:16416882,sandybrown:16032864,seagreen:3050327,seashell:16774638,sienna:10506797,silver:12632256,skyblue:8900331,slateblue:6970061,slategray:7372944,slategrey:7372944,snow:16775930,springgreen:65407,steelblue:4620980,tan:13808780,teal:32896,thistle:14204888,tomato:16737095,turquoise:4251856,violet:15631086,wheat:16113331,white:16777215,whitesmoke:16119285,yellow:16776960,yellowgreen:10145074},xs={h:0,s:0,l:0},Pc={h:0,s:0,l:0};function Yh(r,e,t){return t<0&&(t+=1),t>1&&(t-=1),t<1/6?r+(e-r)*6*t:t<1/2?e:t<2/3?r+(e-r)*6*(2/3-t):r}class pt{constructor(e,t,n){return this.isColor=!0,this.r=1,this.g=1,this.b=1,this.set(e,t,n)}set(e,t,n){if(t===void 0&&n===void 0){const i=e;i&&i.isColor?this.copy(i):typeof i=="number"?this.setHex(i):typeof i=="string"&&this.setStyle(i)}else this.setRGB(e,t,n);return this}setScalar(e){return this.r=e,this.g=e,this.b=e,this}setHex(e,t=yn){return e=Math.floor(e),this.r=(e>>16&255)/255,this.g=(e>>8&255)/255,this.b=(e&255)/255,Bt.toWorkingColorSpace(this,t),this}setRGB(e,t,n,i=Bt.workingColorSpace){return this.r=e,this.g=t,this.b=n,Bt.toWorkingColorSpace(this,i),this}setHSL(e,t,n,i=Bt.workingColorSpace){if(e=pp(e,1),t=Lt(t,0,1),n=Lt(n,0,1),t===0)this.r=this.g=this.b=n;else{const s=n<=.5?n*(1+t):n+t-n*t,o=2*n-s;this.r=Yh(o,s,e+1/3),this.g=Yh(o,s,e),this.b=Yh(o,s,e-1/3)}return Bt.toWorkingColorSpace(this,i),this}setStyle(e,t=yn){function n(s){s!==void 0&&parseFloat(s)<1&&console.warn("THREE.Color: Alpha component of "+e+" will be ignored.")}let i;if(i=/^(\w+)\(([^\)]*)\)/.exec(e)){let s;const o=i[1],a=i[2];switch(o){case"rgb":case"rgba":if(s=/^\s*(\d+)\s*,\s*(\d+)\s*,\s*(\d+)\s*(?:,\s*(\d*\.?\d+)\s*)?$/.exec(a))return n(s[4]),this.setRGB(Math.min(255,parseInt(s[1],10))/255,Math.min(255,parseInt(s[2],10))/255,Math.min(255,parseInt(s[3],10))/255,t);if(s=/^\s*(\d+)\%\s*,\s*(\d+)\%\s*,\s*(\d+)\%\s*(?:,\s*(\d*\.?\d+)\s*)?$/.exec(a))return n(s[4]),this.setRGB(Math.min(100,parseInt(s[1],10))/100,Math.min(100,parseInt(s[2],10))/100,Math.min(100,parseInt(s[3],10))/100,t);break;case"hsl":case"hsla":if(s=/^\s*(\d*\.?\d+)\s*,\s*(\d*\.?\d+)\%\s*,\s*(\d*\.?\d+)\%\s*(?:,\s*(\d*\.?\d+)\s*)?$/.exec(a))return n(s[4]),this.setHSL(parseFloat(s[1])/360,parseFloat(s[2])/100,parseFloat(s[3])/100,t);break;default:console.warn("THREE.Color: Unknown color model "+e)}}else if(i=/^\#([A-Fa-f\d]+)$/.exec(e)){const s=i[1],o=s.length;if(o===3)return this.setRGB(parseInt(s.charAt(0),16)/15,parseInt(s.charAt(1),16)/15,parseInt(s.charAt(2),16)/15,t);if(o===6)return this.setHex(parseInt(s,16),t);console.warn("THREE.Color: Invalid hex color "+e)}else if(e&&e.length>0)return this.setColorName(e,t);return this}setColorName(e,t=yn){const n=Iv[e.toLowerCase()];return n!==void 0?this.setHex(n,t):console.warn("THREE.Color: Unknown color "+e),this}clone(){return new this.constructor(this.r,this.g,this.b)}copy(e){return this.r=e.r,this.g=e.g,this.b=e.b,this}copySRGBToLinear(e){return this.r=us(e.r),this.g=us(e.g),this.b=us(e.b),this}copyLinearToSRGB(e){return this.r=Ta(e.r),this.g=Ta(e.g),this.b=Ta(e.b),this}convertSRGBToLinear(){return this.copySRGBToLinear(this),this}convertLinearToSRGB(){return this.copyLinearToSRGB(this),this}getHex(e=yn){return Bt.fromWorkingColorSpace(li.copy(this),e),Math.round(Lt(li.r*255,0,255))*65536+Math.round(Lt(li.g*255,0,255))*256+Math.round(Lt(li.b*255,0,255))}getHexString(e=yn){return("000000"+this.getHex(e).toString(16)).slice(-6)}getHSL(e,t=Bt.workingColorSpace){Bt.fromWorkingColorSpace(li.copy(this),t);const n=li.r,i=li.g,s=li.b,o=Math.max(n,i,s),a=Math.min(n,i,s);let l,c;const u=(a+o)/2;if(a===o)l=0,c=0;else{const h=o-a;switch(c=u<=.5?h/(o+a):h/(2-o-a),o){case n:l=(i-s)/h+(i<s?6:0);break;case i:l=(s-n)/h+2;break;case s:l=(n-i)/h+4;break}l/=6}return e.h=l,e.s=c,e.l=u,e}getRGB(e,t=Bt.workingColorSpace){return Bt.fromWorkingColorSpace(li.copy(this),t),e.r=li.r,e.g=li.g,e.b=li.b,e}getStyle(e=yn){Bt.fromWorkingColorSpace(li.copy(this),e);const t=li.r,n=li.g,i=li.b;return e!==yn?`color(${e} ${t.toFixed(3)} ${n.toFixed(3)} ${i.toFixed(3)})`:`rgb(${Math.round(t*255)},${Math.round(n*255)},${Math.round(i*255)})`}offsetHSL(e,t,n){return this.getHSL(xs),this.setHSL(xs.h+e,xs.s+t,xs.l+n)}add(e){return this.r+=e.r,this.g+=e.g,this.b+=e.b,this}addColors(e,t){return this.r=e.r+t.r,this.g=e.g+t.g,this.b=e.b+t.b,this}addScalar(e){return this.r+=e,this.g+=e,this.b+=e,this}sub(e){return this.r=Math.max(0,this.r-e.r),this.g=Math.max(0,this.g-e.g),this.b=Math.max(0,this.b-e.b),this}multiply(e){return this.r*=e.r,this.g*=e.g,this.b*=e.b,this}multiplyScalar(e){return this.r*=e,this.g*=e,this.b*=e,this}lerp(e,t){return this.r+=(e.r-this.r)*t,this.g+=(e.g-this.g)*t,this.b+=(e.b-this.b)*t,this}lerpColors(e,t,n){return this.r=e.r+(t.r-e.r)*n,this.g=e.g+(t.g-e.g)*n,this.b=e.b+(t.b-e.b)*n,this}lerpHSL(e,t){this.getHSL(xs),e.getHSL(Pc);const n=Fl(xs.h,Pc.h,t),i=Fl(xs.s,Pc.s,t),s=Fl(xs.l,Pc.l,t);return this.setHSL(n,i,s),this}setFromVector3(e){return this.r=e.x,this.g=e.y,this.b=e.z,this}applyMatrix3(e){const t=this.r,n=this.g,i=this.b,s=e.elements;return this.r=s[0]*t+s[3]*n+s[6]*i,this.g=s[1]*t+s[4]*n+s[7]*i,this.b=s[2]*t+s[5]*n+s[8]*i,this}equals(e){return e.r===this.r&&e.g===this.g&&e.b===this.b}fromArray(e,t=0){return this.r=e[t],this.g=e[t+1],this.b=e[t+2],this}toArray(e=[],t=0){return e[t]=this.r,e[t+1]=this.g,e[t+2]=this.b,e}fromBufferAttribute(e,t){return this.r=e.getX(t),this.g=e.getY(t),this.b=e.getZ(t),this}toJSON(){return this.getHex()}*[Symbol.iterator](){yield this.r,yield this.g,yield this.b}}const li=new pt;pt.NAMES=Iv;let AM=0;class zo extends Ya{constructor(){super(),this.isMaterial=!0,Object.defineProperty(this,"id",{value:AM++}),this.uuid=$a(),this.name="",this.type="Material",this.blending=Ao,this.side=zs,this.vertexColors=!1,this.opacity=1,this.transparent=!1,this.alphaHash=!1,this.blendSrc=Nd,this.blendDst=Fd,this.blendEquation=ho,this.blendSrcAlpha=null,this.blendDstAlpha=null,this.blendEquationAlpha=null,this.blendColor=new pt(0,0,0),this.blendAlpha=0,this.depthFunc=Da,this.depthTest=!0,this.depthWrite=!0,this.stencilWriteMask=255,this.stencilFunc=xm,this.stencilRef=0,this.stencilFuncMask=255,this.stencilFail=$o,this.stencilZFail=$o,this.stencilZPass=$o,this.stencilWrite=!1,this.clippingPlanes=null,this.clipIntersection=!1,this.clipShadows=!1,this.shadowSide=null,this.colorWrite=!0,this.precision=null,this.polygonOffset=!1,this.polygonOffsetFactor=0,this.polygonOffsetUnits=0,this.dithering=!1,this.alphaToCoverage=!1,this.premultipliedAlpha=!1,this.forceSinglePass=!1,this.visible=!0,this.toneMapped=!0,this.userData={},this.version=0,this._alphaTest=0}get alphaTest(){return this._alphaTest}set alphaTest(e){this._alphaTest>0!=e>0&&this.version++,this._alphaTest=e}onBeforeRender(){}onBeforeCompile(){}customProgramCacheKey(){return this.onBeforeCompile.toString()}setValues(e){if(e!==void 0)for(const t in e){const n=e[t];if(n===void 0){console.warn(`THREE.Material: parameter '${t}' has value of undefined.`);continue}const i=this[t];if(i===void 0){console.warn(`THREE.Material: '${t}' is not a property of THREE.${this.type}.`);continue}i&&i.isColor?i.set(n):i&&i.isVector3&&n&&n.isVector3?i.copy(n):this[t]=n}}toJSON(e){const t=e===void 0||typeof e=="string";t&&(e={textures:{},images:{}});const n={metadata:{version:4.6,type:"Material",generator:"Material.toJSON"}};n.uuid=this.uuid,n.type=this.type,this.name!==""&&(n.name=this.name),this.color&&this.color.isColor&&(n.color=this.color.getHex()),this.roughness!==void 0&&(n.roughness=this.roughness),this.metalness!==void 0&&(n.metalness=this.metalness),this.sheen!==void 0&&(n.sheen=this.sheen),this.sheenColor&&this.sheenColor.isColor&&(n.sheenColor=this.sheenColor.getHex()),this.sheenRoughness!==void 0&&(n.sheenRoughness=this.sheenRoughness),this.emissive&&this.emissive.isColor&&(n.emissive=this.emissive.getHex()),this.emissiveIntensity!==void 0&&this.emissiveIntensity!==1&&(n.emissiveIntensity=this.emissiveIntensity),this.specular&&this.specular.isColor&&(n.specular=this.specular.getHex()),this.specularIntensity!==void 0&&(n.specularIntensity=this.specularIntensity),this.specularColor&&this.specularColor.isColor&&(n.specularColor=this.specularColor.getHex()),this.shininess!==void 0&&(n.shininess=this.shininess),this.clearcoat!==void 0&&(n.clearcoat=this.clearcoat),this.clearcoatRoughness!==void 0&&(n.clearcoatRoughness=this.clearcoatRoughness),this.clearcoatMap&&this.clearcoatMap.isTexture&&(n.clearcoatMap=this.clearcoatMap.toJSON(e).uuid),this.clearcoatRoughnessMap&&this.clearcoatRoughnessMap.isTexture&&(n.clearcoatRoughnessMap=this.clearcoatRoughnessMap.toJSON(e).uuid),this.clearcoatNormalMap&&this.clearcoatNormalMap.isTexture&&(n.clearcoatNormalMap=this.clearcoatNormalMap.toJSON(e).uuid,n.clearcoatNormalScale=this.clearcoatNormalScale.toArray()),this.dispersion!==void 0&&(n.dispersion=this.dispersion),this.iridescence!==void 0&&(n.iridescence=this.iridescence),this.iridescenceIOR!==void 0&&(n.iridescenceIOR=this.iridescenceIOR),this.iridescenceThicknessRange!==void 0&&(n.iridescenceThicknessRange=this.iridescenceThicknessRange),this.iridescenceMap&&this.iridescenceMap.isTexture&&(n.iridescenceMap=this.iridescenceMap.toJSON(e).uuid),this.iridescenceThicknessMap&&this.iridescenceThicknessMap.isTexture&&(n.iridescenceThicknessMap=this.iridescenceThicknessMap.toJSON(e).uuid),this.anisotropy!==void 0&&(n.anisotropy=this.anisotropy),this.anisotropyRotation!==void 0&&(n.anisotropyRotation=this.anisotropyRotation),this.anisotropyMap&&this.anisotropyMap.isTexture&&(n.anisotropyMap=this.anisotropyMap.toJSON(e).uuid),this.map&&this.map.isTexture&&(n.map=this.map.toJSON(e).uuid),this.matcap&&this.matcap.isTexture&&(n.matcap=this.matcap.toJSON(e).uuid),this.alphaMap&&this.alphaMap.isTexture&&(n.alphaMap=this.alphaMap.toJSON(e).uuid),this.lightMap&&this.lightMap.isTexture&&(n.lightMap=this.lightMap.toJSON(e).uuid,n.lightMapIntensity=this.lightMapIntensity),this.aoMap&&this.aoMap.isTexture&&(n.aoMap=this.aoMap.toJSON(e).uuid,n.aoMapIntensity=this.aoMapIntensity),this.bumpMap&&this.bumpMap.isTexture&&(n.bumpMap=this.bumpMap.toJSON(e).uuid,n.bumpScale=this.bumpScale),this.normalMap&&this.normalMap.isTexture&&(n.normalMap=this.normalMap.toJSON(e).uuid,n.normalMapType=this.normalMapType,n.normalScale=this.normalScale.toArray()),this.displacementMap&&this.displacementMap.isTexture&&(n.displacementMap=this.displacementMap.toJSON(e).uuid,n.displacementScale=this.displacementScale,n.displacementBias=this.displacementBias),this.roughnessMap&&this.roughnessMap.isTexture&&(n.roughnessMap=this.roughnessMap.toJSON(e).uuid),this.metalnessMap&&this.metalnessMap.isTexture&&(n.metalnessMap=this.metalnessMap.toJSON(e).uuid),this.emissiveMap&&this.emissiveMap.isTexture&&(n.emissiveMap=this.emissiveMap.toJSON(e).uuid),this.specularMap&&this.specularMap.isTexture&&(n.specularMap=this.specularMap.toJSON(e).uuid),this.specularIntensityMap&&this.specularIntensityMap.isTexture&&(n.specularIntensityMap=this.specularIntensityMap.toJSON(e).uuid),this.specularColorMap&&this.specularColorMap.isTexture&&(n.specularColorMap=this.specularColorMap.toJSON(e).uuid),this.envMap&&this.envMap.isTexture&&(n.envMap=this.envMap.toJSON(e).uuid,this.combine!==void 0&&(n.combine=this.combine)),this.envMapRotation!==void 0&&(n.envMapRotation=this.envMapRotation.toArray()),this.envMapIntensity!==void 0&&(n.envMapIntensity=this.envMapIntensity),this.reflectivity!==void 0&&(n.reflectivity=this.reflectivity),this.refractionRatio!==void 0&&(n.refractionRatio=this.refractionRatio),this.gradientMap&&this.gradientMap.isTexture&&(n.gradientMap=this.gradientMap.toJSON(e).uuid),this.transmission!==void 0&&(n.transmission=this.transmission),this.transmissionMap&&this.transmissionMap.isTexture&&(n.transmissionMap=this.transmissionMap.toJSON(e).uuid),this.thickness!==void 0&&(n.thickness=this.thickness),this.thicknessMap&&this.thicknessMap.isTexture&&(n.thicknessMap=this.thicknessMap.toJSON(e).uuid),this.attenuationDistance!==void 0&&this.attenuationDistance!==1/0&&(n.attenuationDistance=this.attenuationDistance),this.attenuationColor!==void 0&&(n.attenuationColor=this.attenuationColor.getHex()),this.size!==void 0&&(n.size=this.size),this.shadowSide!==null&&(n.shadowSide=this.shadowSide),this.sizeAttenuation!==void 0&&(n.sizeAttenuation=this.sizeAttenuation),this.blending!==Ao&&(n.blending=this.blending),this.side!==zs&&(n.side=this.side),this.vertexColors===!0&&(n.vertexColors=!0),this.opacity<1&&(n.opacity=this.opacity),this.transparent===!0&&(n.transparent=!0),this.blendSrc!==Nd&&(n.blendSrc=this.blendSrc),this.blendDst!==Fd&&(n.blendDst=this.blendDst),this.blendEquation!==ho&&(n.blendEquation=this.blendEquation),this.blendSrcAlpha!==null&&(n.blendSrcAlpha=this.blendSrcAlpha),this.blendDstAlpha!==null&&(n.blendDstAlpha=this.blendDstAlpha),this.blendEquationAlpha!==null&&(n.blendEquationAlpha=this.blendEquationAlpha),this.blendColor&&this.blendColor.isColor&&(n.blendColor=this.blendColor.getHex()),this.blendAlpha!==0&&(n.blendAlpha=this.blendAlpha),this.depthFunc!==Da&&(n.depthFunc=this.depthFunc),this.depthTest===!1&&(n.depthTest=this.depthTest),this.depthWrite===!1&&(n.depthWrite=this.depthWrite),this.colorWrite===!1&&(n.colorWrite=this.colorWrite),this.stencilWriteMask!==255&&(n.stencilWriteMask=this.stencilWriteMask),this.stencilFunc!==xm&&(n.stencilFunc=this.stencilFunc),this.stencilRef!==0&&(n.stencilRef=this.stencilRef),this.stencilFuncMask!==255&&(n.stencilFuncMask=this.stencilFuncMask),this.stencilFail!==$o&&(n.stencilFail=this.stencilFail),this.stencilZFail!==$o&&(n.stencilZFail=this.stencilZFail),this.stencilZPass!==$o&&(n.stencilZPass=this.stencilZPass),this.stencilWrite===!0&&(n.stencilWrite=this.stencilWrite),this.rotation!==void 0&&this.rotation!==0&&(n.rotation=this.rotation),this.polygonOffset===!0&&(n.polygonOffset=!0),this.polygonOffsetFactor!==0&&(n.polygonOffsetFactor=this.polygonOffsetFactor),this.polygonOffsetUnits!==0&&(n.polygonOffsetUnits=this.polygonOffsetUnits),this.linewidth!==void 0&&this.linewidth!==1&&(n.linewidth=this.linewidth),this.dashSize!==void 0&&(n.dashSize=this.dashSize),this.gapSize!==void 0&&(n.gapSize=this.gapSize),this.scale!==void 0&&(n.scale=this.scale),this.dithering===!0&&(n.dithering=!0),this.alphaTest>0&&(n.alphaTest=this.alphaTest),this.alphaHash===!0&&(n.alphaHash=!0),this.alphaToCoverage===!0&&(n.alphaToCoverage=!0),this.premultipliedAlpha===!0&&(n.premultipliedAlpha=!0),this.forceSinglePass===!0&&(n.forceSinglePass=!0),this.wireframe===!0&&(n.wireframe=!0),this.wireframeLinewidth>1&&(n.wireframeLinewidth=this.wireframeLinewidth),this.wireframeLinecap!=="round"&&(n.wireframeLinecap=this.wireframeLinecap),this.wireframeLinejoin!=="round"&&(n.wireframeLinejoin=this.wireframeLinejoin),this.flatShading===!0&&(n.flatShading=!0),this.visible===!1&&(n.visible=!1),this.toneMapped===!1&&(n.toneMapped=!1),this.fog===!1&&(n.fog=!1),Object.keys(this.userData).length>0&&(n.userData=this.userData);function i(s){const o=[];for(const a in s){const l=s[a];delete l.metadata,o.push(l)}return o}if(t){const s=i(e.textures),o=i(e.images);s.length>0&&(n.textures=s),o.length>0&&(n.images=o)}return n}clone(){return new this.constructor().copy(this)}copy(e){this.name=e.name,this.blending=e.blending,this.side=e.side,this.vertexColors=e.vertexColors,this.opacity=e.opacity,this.transparent=e.transparent,this.blendSrc=e.blendSrc,this.blendDst=e.blendDst,this.blendEquation=e.blendEquation,this.blendSrcAlpha=e.blendSrcAlpha,this.blendDstAlpha=e.blendDstAlpha,this.blendEquationAlpha=e.blendEquationAlpha,this.blendColor.copy(e.blendColor),this.blendAlpha=e.blendAlpha,this.depthFunc=e.depthFunc,this.depthTest=e.depthTest,this.depthWrite=e.depthWrite,this.stencilWriteMask=e.stencilWriteMask,this.stencilFunc=e.stencilFunc,this.stencilRef=e.stencilRef,this.stencilFuncMask=e.stencilFuncMask,this.stencilFail=e.stencilFail,this.stencilZFail=e.stencilZFail,this.stencilZPass=e.stencilZPass,this.stencilWrite=e.stencilWrite;const t=e.clippingPlanes;let n=null;if(t!==null){const i=t.length;n=new Array(i);for(let s=0;s!==i;++s)n[s]=t[s].clone()}return this.clippingPlanes=n,this.clipIntersection=e.clipIntersection,this.clipShadows=e.clipShadows,this.shadowSide=e.shadowSide,this.colorWrite=e.colorWrite,this.precision=e.precision,this.polygonOffset=e.polygonOffset,this.polygonOffsetFactor=e.polygonOffsetFactor,this.polygonOffsetUnits=e.polygonOffsetUnits,this.dithering=e.dithering,this.alphaTest=e.alphaTest,this.alphaHash=e.alphaHash,this.alphaToCoverage=e.alphaToCoverage,this.premultipliedAlpha=e.premultipliedAlpha,this.forceSinglePass=e.forceSinglePass,this.visible=e.visible,this.toneMapped=e.toneMapped,this.userData=JSON.parse(JSON.stringify(e.userData)),this}dispose(){this.dispatchEvent({type:"dispose"})}set needsUpdate(e){e===!0&&this.version++}onBuild(){console.warn("Material: onBuild() has been removed.")}}class ur extends zo{constructor(e){super(),this.isMeshBasicMaterial=!0,this.type="MeshBasicMaterial",this.color=new pt(16777215),this.map=null,this.lightMap=null,this.lightMapIntensity=1,this.aoMap=null,this.aoMapIntensity=1,this.specularMap=null,this.alphaMap=null,this.envMap=null,this.envMapRotation=new kr,this.combine=uv,this.reflectivity=1,this.refractionRatio=.98,this.wireframe=!1,this.wireframeLinewidth=1,this.wireframeLinecap="round",this.wireframeLinejoin="round",this.fog=!0,this.setValues(e)}copy(e){return super.copy(e),this.color.copy(e.color),this.map=e.map,this.lightMap=e.lightMap,this.lightMapIntensity=e.lightMapIntensity,this.aoMap=e.aoMap,this.aoMapIntensity=e.aoMapIntensity,this.specularMap=e.specularMap,this.alphaMap=e.alphaMap,this.envMap=e.envMap,this.envMapRotation.copy(e.envMapRotation),this.combine=e.combine,this.reflectivity=e.reflectivity,this.refractionRatio=e.refractionRatio,this.wireframe=e.wireframe,this.wireframeLinewidth=e.wireframeLinewidth,this.wireframeLinecap=e.wireframeLinecap,this.wireframeLinejoin=e.wireframeLinejoin,this.fog=e.fog,this}}const An=new ne,kc=new vt;class rr{constructor(e,t,n=!1){if(Array.isArray(e))throw new TypeError("THREE.BufferAttribute: array should be a Typed Array.");this.isBufferAttribute=!0,this.name="",this.array=e,this.itemSize=t,this.count=e!==void 0?e.length/t:0,this.normalized=n,this.usage=ym,this.updateRanges=[],this.gpuType=ss,this.version=0}onUploadCallback(){}set needsUpdate(e){e===!0&&this.version++}setUsage(e){return this.usage=e,this}addUpdateRange(e,t){this.updateRanges.push({start:e,count:t})}clearUpdateRanges(){this.updateRanges.length=0}copy(e){return this.name=e.name,this.array=new e.array.constructor(e.array),this.itemSize=e.itemSize,this.count=e.count,this.normalized=e.normalized,this.usage=e.usage,this.gpuType=e.gpuType,this}copyAt(e,t,n){e*=this.itemSize,n*=t.itemSize;for(let i=0,s=this.itemSize;i<s;i++)this.array[e+i]=t.array[n+i];return this}copyArray(e){return this.array.set(e),this}applyMatrix3(e){if(this.itemSize===2)for(let t=0,n=this.count;t<n;t++)kc.fromBufferAttribute(this,t),kc.applyMatrix3(e),this.setXY(t,kc.x,kc.y);else if(this.itemSize===3)for(let t=0,n=this.count;t<n;t++)An.fromBufferAttribute(this,t),An.applyMatrix3(e),this.setXYZ(t,An.x,An.y,An.z);return this}applyMatrix4(e){for(let t=0,n=this.count;t<n;t++)An.fromBufferAttribute(this,t),An.applyMatrix4(e),this.setXYZ(t,An.x,An.y,An.z);return this}applyNormalMatrix(e){for(let t=0,n=this.count;t<n;t++)An.fromBufferAttribute(this,t),An.applyNormalMatrix(e),this.setXYZ(t,An.x,An.y,An.z);return this}transformDirection(e){for(let t=0,n=this.count;t<n;t++)An.fromBufferAttribute(this,t),An.transformDirection(e),this.setXYZ(t,An.x,An.y,An.z);return this}set(e,t=0){return this.array.set(e,t),this}getComponent(e,t){let n=this.array[e*this.itemSize+t];return this.normalized&&(n=ua(n,this.array)),n}setComponent(e,t,n){return this.normalized&&(n=Mi(n,this.array)),this.array[e*this.itemSize+t]=n,this}getX(e){let t=this.array[e*this.itemSize];return this.normalized&&(t=ua(t,this.array)),t}setX(e,t){return this.normalized&&(t=Mi(t,this.array)),this.array[e*this.itemSize]=t,this}getY(e){let t=this.array[e*this.itemSize+1];return this.normalized&&(t=ua(t,this.array)),t}setY(e,t){return this.normalized&&(t=Mi(t,this.array)),this.array[e*this.itemSize+1]=t,this}getZ(e){let t=this.array[e*this.itemSize+2];return this.normalized&&(t=ua(t,this.array)),t}setZ(e,t){return this.normalized&&(t=Mi(t,this.array)),this.array[e*this.itemSize+2]=t,this}getW(e){let t=this.array[e*this.itemSize+3];return this.normalized&&(t=ua(t,this.array)),t}setW(e,t){return this.normalized&&(t=Mi(t,this.array)),this.array[e*this.itemSize+3]=t,this}setXY(e,t,n){return e*=this.itemSize,this.normalized&&(t=Mi(t,this.array),n=Mi(n,this.array)),this.array[e+0]=t,this.array[e+1]=n,this}setXYZ(e,t,n,i){return e*=this.itemSize,this.normalized&&(t=Mi(t,this.array),n=Mi(n,this.array),i=Mi(i,this.array)),this.array[e+0]=t,this.array[e+1]=n,this.array[e+2]=i,this}setXYZW(e,t,n,i,s){return e*=this.itemSize,this.normalized&&(t=Mi(t,this.array),n=Mi(n,this.array),i=Mi(i,this.array),s=Mi(s,this.array)),this.array[e+0]=t,this.array[e+1]=n,this.array[e+2]=i,this.array[e+3]=s,this}onUpload(e){return this.onUploadCallback=e,this}clone(){return new this.constructor(this.array,this.itemSize).copy(this)}toJSON(){const e={itemSize:this.itemSize,type:this.array.constructor.name,array:Array.from(this.array),normalized:this.normalized};return this.name!==""&&(e.name=this.name),this.usage!==ym&&(e.usage=this.usage),e}}class Dv extends rr{constructor(e,t,n){super(new Uint16Array(e),t,n)}}class Nv extends rr{constructor(e,t,n){super(new Uint32Array(e),t,n)}}class ii extends rr{constructor(e,t,n){super(new Float32Array(e),t,n)}}let CM=0;const ar=new an,$h=new $n,ia=new ne,Yi=new ic,sl=new ic,Vn=new ne;class Gi extends Ya{constructor(){super(),this.isBufferGeometry=!0,Object.defineProperty(this,"id",{value:CM++}),this.uuid=$a(),this.name="",this.type="BufferGeometry",this.index=null,this.indirect=null,this.attributes={},this.morphAttributes={},this.morphTargetsRelative=!1,this.groups=[],this.boundingBox=null,this.boundingSphere=null,this.drawRange={start:0,count:1/0},this.userData={}}getIndex(){return this.index}setIndex(e){return Array.isArray(e)?this.index=new(Rv(e)?Nv:Dv)(e,1):this.index=e,this}setIndirect(e){return this.indirect=e,this}getIndirect(){return this.indirect}getAttribute(e){return this.attributes[e]}setAttribute(e,t){return this.attributes[e]=t,this}deleteAttribute(e){return delete this.attributes[e],this}hasAttribute(e){return this.attributes[e]!==void 0}addGroup(e,t,n=0){this.groups.push({start:e,count:t,materialIndex:n})}clearGroups(){this.groups=[]}setDrawRange(e,t){this.drawRange.start=e,this.drawRange.count=t}applyMatrix4(e){const t=this.attributes.position;t!==void 0&&(t.applyMatrix4(e),t.needsUpdate=!0);const n=this.attributes.normal;if(n!==void 0){const s=new Tt().getNormalMatrix(e);n.applyNormalMatrix(s),n.needsUpdate=!0}const i=this.attributes.tangent;return i!==void 0&&(i.transformDirection(e),i.needsUpdate=!0),this.boundingBox!==null&&this.computeBoundingBox(),this.boundingSphere!==null&&this.computeBoundingSphere(),this}applyQuaternion(e){return ar.makeRotationFromQuaternion(e),this.applyMatrix4(ar),this}rotateX(e){return ar.makeRotationX(e),this.applyMatrix4(ar),this}rotateY(e){return ar.makeRotationY(e),this.applyMatrix4(ar),this}rotateZ(e){return ar.makeRotationZ(e),this.applyMatrix4(ar),this}translate(e,t,n){return ar.makeTranslation(e,t,n),this.applyMatrix4(ar),this}scale(e,t,n){return ar.makeScale(e,t,n),this.applyMatrix4(ar),this}lookAt(e){return $h.lookAt(e),$h.updateMatrix(),this.applyMatrix4($h.matrix),this}center(){return this.computeBoundingBox(),this.boundingBox.getCenter(ia).negate(),this.translate(ia.x,ia.y,ia.z),this}setFromPoints(e){const t=this.getAttribute("position");if(t===void 0){const n=[];for(let i=0,s=e.length;i<s;i++){const o=e[i];n.push(o.x,o.y,o.z||0)}this.setAttribute("position",new ii(n,3))}else{const n=Math.min(e.length,t.count);for(let i=0;i<n;i++){const s=e[i];t.setXYZ(i,s.x,s.y,s.z||0)}e.length>t.count&&console.warn("THREE.BufferGeometry: Buffer size too small for points data. Use .dispose() and create a new geometry."),t.needsUpdate=!0}return this}computeBoundingBox(){this.boundingBox===null&&(this.boundingBox=new ic);const e=this.attributes.position,t=this.morphAttributes.position;if(e&&e.isGLBufferAttribute){console.error("THREE.BufferGeometry.computeBoundingBox(): GLBufferAttribute requires a manual bounding box.",this),this.boundingBox.set(new ne(-1/0,-1/0,-1/0),new ne(1/0,1/0,1/0));return}if(e!==void 0){if(this.boundingBox.setFromBufferAttribute(e),t)for(let n=0,i=t.length;n<i;n++){const s=t[n];Yi.setFromBufferAttribute(s),this.morphTargetsRelative?(Vn.addVectors(this.boundingBox.min,Yi.min),this.boundingBox.expandByPoint(Vn),Vn.addVectors(this.boundingBox.max,Yi.max),this.boundingBox.expandByPoint(Vn)):(this.boundingBox.expandByPoint(Yi.min),this.boundingBox.expandByPoint(Yi.max))}}else this.boundingBox.makeEmpty();(isNaN(this.boundingBox.min.x)||isNaN(this.boundingBox.min.y)||isNaN(this.boundingBox.min.z))&&console.error('THREE.BufferGeometry.computeBoundingBox(): Computed min/max have NaN values. The "position" attribute is likely to have NaN values.',this)}computeBoundingSphere(){this.boundingSphere===null&&(this.boundingSphere=new rc);const e=this.attributes.position,t=this.morphAttributes.position;if(e&&e.isGLBufferAttribute){console.error("THREE.BufferGeometry.computeBoundingSphere(): GLBufferAttribute requires a manual bounding sphere.",this),this.boundingSphere.set(new ne,1/0);return}if(e){const n=this.boundingSphere.center;if(Yi.setFromBufferAttribute(e),t)for(let s=0,o=t.length;s<o;s++){const a=t[s];sl.setFromBufferAttribute(a),this.morphTargetsRelative?(Vn.addVectors(Yi.min,sl.min),Yi.expandByPoint(Vn),Vn.addVectors(Yi.max,sl.max),Yi.expandByPoint(Vn)):(Yi.expandByPoint(sl.min),Yi.expandByPoint(sl.max))}Yi.getCenter(n);let i=0;for(let s=0,o=e.count;s<o;s++)Vn.fromBufferAttribute(e,s),i=Math.max(i,n.distanceToSquared(Vn));if(t)for(let s=0,o=t.length;s<o;s++){const a=t[s],l=this.morphTargetsRelative;for(let c=0,u=a.count;c<u;c++)Vn.fromBufferAttribute(a,c),l&&(ia.fromBufferAttribute(e,c),Vn.add(ia)),i=Math.max(i,n.distanceToSquared(Vn))}this.boundingSphere.radius=Math.sqrt(i),isNaN(this.boundingSphere.radius)&&console.error('THREE.BufferGeometry.computeBoundingSphere(): Computed radius is NaN. The "position" attribute is likely to have NaN values.',this)}}computeTangents(){const e=this.index,t=this.attributes;if(e===null||t.position===void 0||t.normal===void 0||t.uv===void 0){console.error("THREE.BufferGeometry: .computeTangents() failed. Missing required attributes (index, position, normal or uv)");return}const n=t.position,i=t.normal,s=t.uv;this.hasAttribute("tangent")===!1&&this.setAttribute("tangent",new rr(new Float32Array(4*n.count),4));const o=this.getAttribute("tangent"),a=[],l=[];for(let L=0;L<n.count;L++)a[L]=new ne,l[L]=new ne;const c=new ne,u=new ne,h=new ne,d=new vt,f=new vt,m=new vt,v=new ne,p=new ne;function g(L,S,M){c.fromBufferAttribute(n,L),u.fromBufferAttribute(n,S),h.fromBufferAttribute(n,M),d.fromBufferAttribute(s,L),f.fromBufferAttribute(s,S),m.fromBufferAttribute(s,M),u.sub(c),h.sub(c),f.sub(d),m.sub(d);const R=1/(f.x*m.y-m.x*f.y);isFinite(R)&&(v.copy(u).multiplyScalar(m.y).addScaledVector(h,-f.y).multiplyScalar(R),p.copy(h).multiplyScalar(f.x).addScaledVector(u,-m.x).multiplyScalar(R),a[L].add(v),a[S].add(v),a[M].add(v),l[L].add(p),l[S].add(p),l[M].add(p))}let _=this.groups;_.length===0&&(_=[{start:0,count:e.count}]);for(let L=0,S=_.length;L<S;++L){const M=_[L],R=M.start,U=M.count;for(let H=R,F=R+U;H<F;H+=3)g(e.getX(H+0),e.getX(H+1),e.getX(H+2))}const x=new ne,y=new ne,T=new ne,A=new ne;function b(L){T.fromBufferAttribute(i,L),A.copy(T);const S=a[L];x.copy(S),x.sub(T.multiplyScalar(T.dot(S))).normalize(),y.crossVectors(A,S);const R=y.dot(l[L])<0?-1:1;o.setXYZW(L,x.x,x.y,x.z,R)}for(let L=0,S=_.length;L<S;++L){const M=_[L],R=M.start,U=M.count;for(let H=R,F=R+U;H<F;H+=3)b(e.getX(H+0)),b(e.getX(H+1)),b(e.getX(H+2))}}computeVertexNormals(){const e=this.index,t=this.getAttribute("position");if(t!==void 0){let n=this.getAttribute("normal");if(n===void 0)n=new rr(new Float32Array(t.count*3),3),this.setAttribute("normal",n);else for(let d=0,f=n.count;d<f;d++)n.setXYZ(d,0,0,0);const i=new ne,s=new ne,o=new ne,a=new ne,l=new ne,c=new ne,u=new ne,h=new ne;if(e)for(let d=0,f=e.count;d<f;d+=3){const m=e.getX(d+0),v=e.getX(d+1),p=e.getX(d+2);i.fromBufferAttribute(t,m),s.fromBufferAttribute(t,v),o.fromBufferAttribute(t,p),u.subVectors(o,s),h.subVectors(i,s),u.cross(h),a.fromBufferAttribute(n,m),l.fromBufferAttribute(n,v),c.fromBufferAttribute(n,p),a.add(u),l.add(u),c.add(u),n.setXYZ(m,a.x,a.y,a.z),n.setXYZ(v,l.x,l.y,l.z),n.setXYZ(p,c.x,c.y,c.z)}else for(let d=0,f=t.count;d<f;d+=3)i.fromBufferAttribute(t,d+0),s.fromBufferAttribute(t,d+1),o.fromBufferAttribute(t,d+2),u.subVectors(o,s),h.subVectors(i,s),u.cross(h),n.setXYZ(d+0,u.x,u.y,u.z),n.setXYZ(d+1,u.x,u.y,u.z),n.setXYZ(d+2,u.x,u.y,u.z);this.normalizeNormals(),n.needsUpdate=!0}}normalizeNormals(){const e=this.attributes.normal;for(let t=0,n=e.count;t<n;t++)Vn.fromBufferAttribute(e,t),Vn.normalize(),e.setXYZ(t,Vn.x,Vn.y,Vn.z)}toNonIndexed(){function e(a,l){const c=a.array,u=a.itemSize,h=a.normalized,d=new c.constructor(l.length*u);let f=0,m=0;for(let v=0,p=l.length;v<p;v++){a.isInterleavedBufferAttribute?f=l[v]*a.data.stride+a.offset:f=l[v]*u;for(let g=0;g<u;g++)d[m++]=c[f++]}return new rr(d,u,h)}if(this.index===null)return console.warn("THREE.BufferGeometry.toNonIndexed(): BufferGeometry is already non-indexed."),this;const t=new Gi,n=this.index.array,i=this.attributes;for(const a in i){const l=i[a],c=e(l,n);t.setAttribute(a,c)}const s=this.morphAttributes;for(const a in s){const l=[],c=s[a];for(let u=0,h=c.length;u<h;u++){const d=c[u],f=e(d,n);l.push(f)}t.morphAttributes[a]=l}t.morphTargetsRelative=this.morphTargetsRelative;const o=this.groups;for(let a=0,l=o.length;a<l;a++){const c=o[a];t.addGroup(c.start,c.count,c.materialIndex)}return t}toJSON(){const e={metadata:{version:4.6,type:"BufferGeometry",generator:"BufferGeometry.toJSON"}};if(e.uuid=this.uuid,e.type=this.type,this.name!==""&&(e.name=this.name),Object.keys(this.userData).length>0&&(e.userData=this.userData),this.parameters!==void 0){const l=this.parameters;for(const c in l)l[c]!==void 0&&(e[c]=l[c]);return e}e.data={attributes:{}};const t=this.index;t!==null&&(e.data.index={type:t.array.constructor.name,array:Array.prototype.slice.call(t.array)});const n=this.attributes;for(const l in n){const c=n[l];e.data.attributes[l]=c.toJSON(e.data)}const i={};let s=!1;for(const l in this.morphAttributes){const c=this.morphAttributes[l],u=[];for(let h=0,d=c.length;h<d;h++){const f=c[h];u.push(f.toJSON(e.data))}u.length>0&&(i[l]=u,s=!0)}s&&(e.data.morphAttributes=i,e.data.morphTargetsRelative=this.morphTargetsRelative);const o=this.groups;o.length>0&&(e.data.groups=JSON.parse(JSON.stringify(o)));const a=this.boundingSphere;return a!==null&&(e.data.boundingSphere={center:a.center.toArray(),radius:a.radius}),e}clone(){return new this.constructor().copy(this)}copy(e){this.index=null,this.attributes={},this.morphAttributes={},this.groups=[],this.boundingBox=null,this.boundingSphere=null;const t={};this.name=e.name;const n=e.index;n!==null&&this.setIndex(n.clone(t));const i=e.attributes;for(const c in i){const u=i[c];this.setAttribute(c,u.clone(t))}const s=e.morphAttributes;for(const c in s){const u=[],h=s[c];for(let d=0,f=h.length;d<f;d++)u.push(h[d].clone(t));this.morphAttributes[c]=u}this.morphTargetsRelative=e.morphTargetsRelative;const o=e.groups;for(let c=0,u=o.length;c<u;c++){const h=o[c];this.addGroup(h.start,h.count,h.materialIndex)}const a=e.boundingBox;a!==null&&(this.boundingBox=a.clone());const l=e.boundingSphere;return l!==null&&(this.boundingSphere=l.clone()),this.drawRange.start=e.drawRange.start,this.drawRange.count=e.drawRange.count,this.userData=e.userData,this}dispose(){this.dispatchEvent({type:"dispose"})}}const Nm=new an,Js=new mp,Lc=new rc,Fm=new ne,Ic=new ne,Dc=new ne,Nc=new ne,qh=new ne,Fc=new ne,Um=new ne,Uc=new ne;class St extends $n{constructor(e=new Gi,t=new ur){super(),this.isMesh=!0,this.type="Mesh",this.geometry=e,this.material=t,this.updateMorphTargets()}copy(e,t){return super.copy(e,t),e.morphTargetInfluences!==void 0&&(this.morphTargetInfluences=e.morphTargetInfluences.slice()),e.morphTargetDictionary!==void 0&&(this.morphTargetDictionary=Object.assign({},e.morphTargetDictionary)),this.material=Array.isArray(e.material)?e.material.slice():e.material,this.geometry=e.geometry,this}updateMorphTargets(){const t=this.geometry.morphAttributes,n=Object.keys(t);if(n.length>0){const i=t[n[0]];if(i!==void 0){this.morphTargetInfluences=[],this.morphTargetDictionary={};for(let s=0,o=i.length;s<o;s++){const a=i[s].name||String(s);this.morphTargetInfluences.push(0),this.morphTargetDictionary[a]=s}}}}getVertexPosition(e,t){const n=this.geometry,i=n.attributes.position,s=n.morphAttributes.position,o=n.morphTargetsRelative;t.fromBufferAttribute(i,e);const a=this.morphTargetInfluences;if(s&&a){Fc.set(0,0,0);for(let l=0,c=s.length;l<c;l++){const u=a[l],h=s[l];u!==0&&(qh.fromBufferAttribute(h,e),o?Fc.addScaledVector(qh,u):Fc.addScaledVector(qh.sub(t),u))}t.add(Fc)}return t}raycast(e,t){const n=this.geometry,i=this.material,s=this.matrixWorld;i!==void 0&&(n.boundingSphere===null&&n.computeBoundingSphere(),Lc.copy(n.boundingSphere),Lc.applyMatrix4(s),Js.copy(e.ray).recast(e.near),!(Lc.containsPoint(Js.origin)===!1&&(Js.intersectSphere(Lc,Fm)===null||Js.origin.distanceToSquared(Fm)>(e.far-e.near)**2))&&(Nm.copy(s).invert(),Js.copy(e.ray).applyMatrix4(Nm),!(n.boundingBox!==null&&Js.intersectsBox(n.boundingBox)===!1)&&this._computeIntersections(e,t,Js)))}_computeIntersections(e,t,n){let i;const s=this.geometry,o=this.material,a=s.index,l=s.attributes.position,c=s.attributes.uv,u=s.attributes.uv1,h=s.attributes.normal,d=s.groups,f=s.drawRange;if(a!==null)if(Array.isArray(o))for(let m=0,v=d.length;m<v;m++){const p=d[m],g=o[p.materialIndex],_=Math.max(p.start,f.start),x=Math.min(a.count,Math.min(p.start+p.count,f.start+f.count));for(let y=_,T=x;y<T;y+=3){const A=a.getX(y),b=a.getX(y+1),L=a.getX(y+2);i=Bc(this,g,e,n,c,u,h,A,b,L),i&&(i.faceIndex=Math.floor(y/3),i.face.materialIndex=p.materialIndex,t.push(i))}}else{const m=Math.max(0,f.start),v=Math.min(a.count,f.start+f.count);for(let p=m,g=v;p<g;p+=3){const _=a.getX(p),x=a.getX(p+1),y=a.getX(p+2);i=Bc(this,o,e,n,c,u,h,_,x,y),i&&(i.faceIndex=Math.floor(p/3),t.push(i))}}else if(l!==void 0)if(Array.isArray(o))for(let m=0,v=d.length;m<v;m++){const p=d[m],g=o[p.materialIndex],_=Math.max(p.start,f.start),x=Math.min(l.count,Math.min(p.start+p.count,f.start+f.count));for(let y=_,T=x;y<T;y+=3){const A=y,b=y+1,L=y+2;i=Bc(this,g,e,n,c,u,h,A,b,L),i&&(i.faceIndex=Math.floor(y/3),i.face.materialIndex=p.materialIndex,t.push(i))}}else{const m=Math.max(0,f.start),v=Math.min(l.count,f.start+f.count);for(let p=m,g=v;p<g;p+=3){const _=p,x=p+1,y=p+2;i=Bc(this,o,e,n,c,u,h,_,x,y),i&&(i.faceIndex=Math.floor(p/3),t.push(i))}}}}function RM(r,e,t,n,i,s,o,a){let l;if(e.side===gi?l=n.intersectTriangle(o,s,i,!0,a):l=n.intersectTriangle(i,s,o,e.side===zs,a),l===null)return null;Uc.copy(a),Uc.applyMatrix4(r.matrixWorld);const c=t.ray.origin.distanceTo(Uc);return c<t.near||c>t.far?null:{distance:c,point:Uc.clone(),object:r}}function Bc(r,e,t,n,i,s,o,a,l,c){r.getVertexPosition(a,Ic),r.getVertexPosition(l,Dc),r.getVertexPosition(c,Nc);const u=RM(r,e,t,n,Ic,Dc,Nc,Um);if(u){const h=new ne;mr.getBarycoord(Um,Ic,Dc,Nc,h),i&&(u.uv=mr.getInterpolatedAttribute(i,a,l,c,h,new vt)),s&&(u.uv1=mr.getInterpolatedAttribute(s,a,l,c,h,new vt)),o&&(u.normal=mr.getInterpolatedAttribute(o,a,l,c,h,new ne),u.normal.dot(n.direction)>0&&u.normal.multiplyScalar(-1));const d={a,b:l,c,normal:new ne,materialIndex:0};mr.getNormal(Ic,Dc,Nc,d.normal),u.face=d,u.barycoord=h}return u}class Ws extends Gi{constructor(e=1,t=1,n=1,i=1,s=1,o=1){super(),this.type="BoxGeometry",this.parameters={width:e,height:t,depth:n,widthSegments:i,heightSegments:s,depthSegments:o};const a=this;i=Math.floor(i),s=Math.floor(s),o=Math.floor(o);const l=[],c=[],u=[],h=[];let d=0,f=0;m("z","y","x",-1,-1,n,t,e,o,s,0),m("z","y","x",1,-1,n,t,-e,o,s,1),m("x","z","y",1,1,e,n,t,i,o,2),m("x","z","y",1,-1,e,n,-t,i,o,3),m("x","y","z",1,-1,e,t,n,i,s,4),m("x","y","z",-1,-1,e,t,-n,i,s,5),this.setIndex(l),this.setAttribute("position",new ii(c,3)),this.setAttribute("normal",new ii(u,3)),this.setAttribute("uv",new ii(h,2));function m(v,p,g,_,x,y,T,A,b,L,S){const M=y/b,R=T/L,U=y/2,H=T/2,F=A/2,Y=b+1,D=L+1;let G=0,N=0;const ie=new ne;for(let k=0;k<D;k++){const se=k*R-H;for(let _e=0;_e<Y;_e++){const Me=_e*M-U;ie[v]=Me*_,ie[p]=se*x,ie[g]=F,c.push(ie.x,ie.y,ie.z),ie[v]=0,ie[p]=0,ie[g]=A>0?1:-1,u.push(ie.x,ie.y,ie.z),h.push(_e/b),h.push(1-k/L),G+=1}}for(let k=0;k<L;k++)for(let se=0;se<b;se++){const _e=d+se+Y*k,Me=d+se+Y*(k+1),X=d+(se+1)+Y*(k+1),q=d+(se+1)+Y*k;l.push(_e,Me,q),l.push(Me,X,q),N+=6}a.addGroup(f,N,S),f+=N,d+=G}}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}static fromJSON(e){return new Ws(e.width,e.height,e.depth,e.widthSegments,e.heightSegments,e.depthSegments)}}function Ha(r){const e={};for(const t in r){e[t]={};for(const n in r[t]){const i=r[t][n];i&&(i.isColor||i.isMatrix3||i.isMatrix4||i.isVector2||i.isVector3||i.isVector4||i.isTexture||i.isQuaternion)?i.isRenderTargetTexture?(console.warn("UniformsUtils: Textures of render targets cannot be cloned via cloneUniforms() or mergeUniforms()."),e[t][n]=null):e[t][n]=i.clone():Array.isArray(i)?e[t][n]=i.slice():e[t][n]=i}}return e}function bi(r){const e={};for(let t=0;t<r.length;t++){const n=Ha(r[t]);for(const i in n)e[i]=n[i]}return e}function PM(r){const e=[];for(let t=0;t<r.length;t++)e.push(r[t].clone());return e}function Fv(r){const e=r.getRenderTarget();return e===null?r.outputColorSpace:e.isXRRenderTarget===!0?e.texture.colorSpace:Bt.workingColorSpace}const Zl={clone:Ha,merge:bi};var kM=`void main() {
	gl_Position = projectionMatrix * modelViewMatrix * vec4( position, 1.0 );
}`,LM=`void main() {
	gl_FragColor = vec4( 1.0, 0.0, 0.0, 1.0 );
}`;class sn extends zo{constructor(e){super(),this.isShaderMaterial=!0,this.type="ShaderMaterial",this.defines={},this.uniforms={},this.uniformsGroups=[],this.vertexShader=kM,this.fragmentShader=LM,this.linewidth=1,this.wireframe=!1,this.wireframeLinewidth=1,this.fog=!1,this.lights=!1,this.clipping=!1,this.forceSinglePass=!0,this.extensions={clipCullDistance:!1,multiDraw:!1},this.defaultAttributeValues={color:[1,1,1],uv:[0,0],uv1:[0,0]},this.index0AttributeName=void 0,this.uniformsNeedUpdate=!1,this.glslVersion=null,e!==void 0&&this.setValues(e)}copy(e){return super.copy(e),this.fragmentShader=e.fragmentShader,this.vertexShader=e.vertexShader,this.uniforms=Ha(e.uniforms),this.uniformsGroups=PM(e.uniformsGroups),this.defines=Object.assign({},e.defines),this.wireframe=e.wireframe,this.wireframeLinewidth=e.wireframeLinewidth,this.fog=e.fog,this.lights=e.lights,this.clipping=e.clipping,this.extensions=Object.assign({},e.extensions),this.glslVersion=e.glslVersion,this}toJSON(e){const t=super.toJSON(e);t.glslVersion=this.glslVersion,t.uniforms={};for(const i in this.uniforms){const o=this.uniforms[i].value;o&&o.isTexture?t.uniforms[i]={type:"t",value:o.toJSON(e).uuid}:o&&o.isColor?t.uniforms[i]={type:"c",value:o.getHex()}:o&&o.isVector2?t.uniforms[i]={type:"v2",value:o.toArray()}:o&&o.isVector3?t.uniforms[i]={type:"v3",value:o.toArray()}:o&&o.isVector4?t.uniforms[i]={type:"v4",value:o.toArray()}:o&&o.isMatrix3?t.uniforms[i]={type:"m3",value:o.toArray()}:o&&o.isMatrix4?t.uniforms[i]={type:"m4",value:o.toArray()}:t.uniforms[i]={value:o}}Object.keys(this.defines).length>0&&(t.defines=this.defines),t.vertexShader=this.vertexShader,t.fragmentShader=this.fragmentShader,t.lights=this.lights,t.clipping=this.clipping;const n={};for(const i in this.extensions)this.extensions[i]===!0&&(n[i]=!0);return Object.keys(n).length>0&&(t.extensions=n),t}}class Uv extends $n{constructor(){super(),this.isCamera=!0,this.type="Camera",this.matrixWorldInverse=new an,this.projectionMatrix=new an,this.projectionMatrixInverse=new an,this.coordinateSystem=os}copy(e,t){return super.copy(e,t),this.matrixWorldInverse.copy(e.matrixWorldInverse),this.projectionMatrix.copy(e.projectionMatrix),this.projectionMatrixInverse.copy(e.projectionMatrixInverse),this.coordinateSystem=e.coordinateSystem,this}getWorldDirection(e){return super.getWorldDirection(e).negate()}updateMatrixWorld(e){super.updateMatrixWorld(e),this.matrixWorldInverse.copy(this.matrixWorld).invert()}updateWorldMatrix(e,t){super.updateWorldMatrix(e,t),this.matrixWorldInverse.copy(this.matrixWorld).invert()}clone(){return new this.constructor().copy(this)}}const ys=new ne,Bm=new vt,Om=new vt;class Qi extends Uv{constructor(e=50,t=1,n=.1,i=2e3){super(),this.isPerspectiveCamera=!0,this.type="PerspectiveCamera",this.fov=e,this.zoom=1,this.near=n,this.far=i,this.focus=10,this.aspect=t,this.view=null,this.filmGauge=35,this.filmOffset=0,this.updateProjectionMatrix()}copy(e,t){return super.copy(e,t),this.fov=e.fov,this.zoom=e.zoom,this.near=e.near,this.far=e.far,this.focus=e.focus,this.aspect=e.aspect,this.view=e.view===null?null:Object.assign({},e.view),this.filmGauge=e.filmGauge,this.filmOffset=e.filmOffset,this}setFocalLength(e){const t=.5*this.getFilmHeight()/e;this.fov=Kl*2*Math.atan(t),this.updateProjectionMatrix()}getFocalLength(){const e=Math.tan(wa*.5*this.fov);return .5*this.getFilmHeight()/e}getEffectiveFOV(){return Kl*2*Math.atan(Math.tan(wa*.5*this.fov)/this.zoom)}getFilmWidth(){return this.filmGauge*Math.min(this.aspect,1)}getFilmHeight(){return this.filmGauge/Math.max(this.aspect,1)}getViewBounds(e,t,n){ys.set(-1,-1,.5).applyMatrix4(this.projectionMatrixInverse),t.set(ys.x,ys.y).multiplyScalar(-e/ys.z),ys.set(1,1,.5).applyMatrix4(this.projectionMatrixInverse),n.set(ys.x,ys.y).multiplyScalar(-e/ys.z)}getViewSize(e,t){return this.getViewBounds(e,Bm,Om),t.subVectors(Om,Bm)}setViewOffset(e,t,n,i,s,o){this.aspect=e/t,this.view===null&&(this.view={enabled:!0,fullWidth:1,fullHeight:1,offsetX:0,offsetY:0,width:1,height:1}),this.view.enabled=!0,this.view.fullWidth=e,this.view.fullHeight=t,this.view.offsetX=n,this.view.offsetY=i,this.view.width=s,this.view.height=o,this.updateProjectionMatrix()}clearViewOffset(){this.view!==null&&(this.view.enabled=!1),this.updateProjectionMatrix()}updateProjectionMatrix(){const e=this.near;let t=e*Math.tan(wa*.5*this.fov)/this.zoom,n=2*t,i=this.aspect*n,s=-.5*i;const o=this.view;if(this.view!==null&&this.view.enabled){const l=o.fullWidth,c=o.fullHeight;s+=o.offsetX*i/l,t-=o.offsetY*n/c,i*=o.width/l,n*=o.height/c}const a=this.filmOffset;a!==0&&(s+=e*a/this.getFilmWidth()),this.projectionMatrix.makePerspective(s,s+i,t,t-n,e,this.far,this.coordinateSystem),this.projectionMatrixInverse.copy(this.projectionMatrix).invert()}toJSON(e){const t=super.toJSON(e);return t.object.fov=this.fov,t.object.zoom=this.zoom,t.object.near=this.near,t.object.far=this.far,t.object.focus=this.focus,t.object.aspect=this.aspect,this.view!==null&&(t.object.view=Object.assign({},this.view)),t.object.filmGauge=this.filmGauge,t.object.filmOffset=this.filmOffset,t}}const ra=-90,sa=1;class IM extends $n{constructor(e,t,n){super(),this.type="CubeCamera",this.renderTarget=n,this.coordinateSystem=null,this.activeMipmapLevel=0;const i=new Qi(ra,sa,e,t);i.layers=this.layers,this.add(i);const s=new Qi(ra,sa,e,t);s.layers=this.layers,this.add(s);const o=new Qi(ra,sa,e,t);o.layers=this.layers,this.add(o);const a=new Qi(ra,sa,e,t);a.layers=this.layers,this.add(a);const l=new Qi(ra,sa,e,t);l.layers=this.layers,this.add(l);const c=new Qi(ra,sa,e,t);c.layers=this.layers,this.add(c)}updateCoordinateSystem(){const e=this.coordinateSystem,t=this.children.concat(),[n,i,s,o,a,l]=t;for(const c of t)this.remove(c);if(e===os)n.up.set(0,1,0),n.lookAt(1,0,0),i.up.set(0,1,0),i.lookAt(-1,0,0),s.up.set(0,0,-1),s.lookAt(0,1,0),o.up.set(0,0,1),o.lookAt(0,-1,0),a.up.set(0,1,0),a.lookAt(0,0,1),l.up.set(0,1,0),l.lookAt(0,0,-1);else if(e===Vu)n.up.set(0,-1,0),n.lookAt(-1,0,0),i.up.set(0,-1,0),i.lookAt(1,0,0),s.up.set(0,0,1),s.lookAt(0,1,0),o.up.set(0,0,-1),o.lookAt(0,-1,0),a.up.set(0,-1,0),a.lookAt(0,0,1),l.up.set(0,-1,0),l.lookAt(0,0,-1);else throw new Error("THREE.CubeCamera.updateCoordinateSystem(): Invalid coordinate system: "+e);for(const c of t)this.add(c),c.updateMatrixWorld()}update(e,t){this.parent===null&&this.updateMatrixWorld();const{renderTarget:n,activeMipmapLevel:i}=this;this.coordinateSystem!==e.coordinateSystem&&(this.coordinateSystem=e.coordinateSystem,this.updateCoordinateSystem());const[s,o,a,l,c,u]=this.children,h=e.getRenderTarget(),d=e.getActiveCubeFace(),f=e.getActiveMipmapLevel(),m=e.xr.enabled;e.xr.enabled=!1;const v=n.texture.generateMipmaps;n.texture.generateMipmaps=!1,e.setRenderTarget(n,0,i),e.render(t,s),e.setRenderTarget(n,1,i),e.render(t,o),e.setRenderTarget(n,2,i),e.render(t,a),e.setRenderTarget(n,3,i),e.render(t,l),e.setRenderTarget(n,4,i),e.render(t,c),n.texture.generateMipmaps=v,e.setRenderTarget(n,5,i),e.render(t,u),e.setRenderTarget(h,d,f),e.xr.enabled=m,n.texture.needsPMREMUpdate=!0}}class Bv extends Ri{constructor(e,t,n,i,s,o,a,l,c,u){e=e!==void 0?e:[],t=t!==void 0?t:Na,super(e,t,n,i,s,o,a,l,c,u),this.isCubeTexture=!0,this.flipY=!1}get images(){return this.image}set images(e){this.image=e}}class DM extends Pr{constructor(e=1,t={}){super(e,e,t),this.isWebGLCubeRenderTarget=!0;const n={width:e,height:e,depth:1},i=[n,n,n,n,n,n];this.texture=new Bv(i,t.mapping,t.wrapS,t.wrapT,t.magFilter,t.minFilter,t.format,t.type,t.anisotropy,t.colorSpace),this.texture.isRenderTargetTexture=!0,this.texture.generateMipmaps=t.generateMipmaps!==void 0?t.generateMipmaps:!1,this.texture.minFilter=t.minFilter!==void 0?t.minFilter:Hr}fromEquirectangularTexture(e,t){this.texture.type=t.type,this.texture.colorSpace=t.colorSpace,this.texture.generateMipmaps=t.generateMipmaps,this.texture.minFilter=t.minFilter,this.texture.magFilter=t.magFilter;const n={uniforms:{tEquirect:{value:null}},vertexShader:`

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
			`},i=new Ws(5,5,5),s=new sn({name:"CubemapFromEquirect",uniforms:Ha(n.uniforms),vertexShader:n.vertexShader,fragmentShader:n.fragmentShader,side:gi,blending:ls});s.uniforms.tEquirect.value=t;const o=new St(i,s),a=t.minFilter;return t.minFilter===_o&&(t.minFilter=Hr),new IM(1,10,this).update(e,o),t.minFilter=a,o.geometry.dispose(),o.material.dispose(),this}clear(e,t,n,i){const s=e.getRenderTarget();for(let o=0;o<6;o++)e.setRenderTarget(this,o),e.clear(t,n,i);e.setRenderTarget(s)}}class Ov extends $n{constructor(){super(),this.isScene=!0,this.type="Scene",this.background=null,this.environment=null,this.fog=null,this.backgroundBlurriness=0,this.backgroundIntensity=1,this.backgroundRotation=new kr,this.environmentIntensity=1,this.environmentRotation=new kr,this.overrideMaterial=null,typeof __THREE_DEVTOOLS__<"u"&&__THREE_DEVTOOLS__.dispatchEvent(new CustomEvent("observe",{detail:this}))}copy(e,t){return super.copy(e,t),e.background!==null&&(this.background=e.background.clone()),e.environment!==null&&(this.environment=e.environment.clone()),e.fog!==null&&(this.fog=e.fog.clone()),this.backgroundBlurriness=e.backgroundBlurriness,this.backgroundIntensity=e.backgroundIntensity,this.backgroundRotation.copy(e.backgroundRotation),this.environmentIntensity=e.environmentIntensity,this.environmentRotation.copy(e.environmentRotation),e.overrideMaterial!==null&&(this.overrideMaterial=e.overrideMaterial.clone()),this.matrixAutoUpdate=e.matrixAutoUpdate,this}toJSON(e){const t=super.toJSON(e);return this.fog!==null&&(t.object.fog=this.fog.toJSON()),this.backgroundBlurriness>0&&(t.object.backgroundBlurriness=this.backgroundBlurriness),this.backgroundIntensity!==1&&(t.object.backgroundIntensity=this.backgroundIntensity),t.object.backgroundRotation=this.backgroundRotation.toArray(),this.environmentIntensity!==1&&(t.object.environmentIntensity=this.environmentIntensity),t.object.environmentRotation=this.environmentRotation.toArray(),t}}const jh=new ne,NM=new ne,FM=new Tt;class lo{constructor(e=new ne(1,0,0),t=0){this.isPlane=!0,this.normal=e,this.constant=t}set(e,t){return this.normal.copy(e),this.constant=t,this}setComponents(e,t,n,i){return this.normal.set(e,t,n),this.constant=i,this}setFromNormalAndCoplanarPoint(e,t){return this.normal.copy(e),this.constant=-t.dot(this.normal),this}setFromCoplanarPoints(e,t,n){const i=jh.subVectors(n,t).cross(NM.subVectors(e,t)).normalize();return this.setFromNormalAndCoplanarPoint(i,e),this}copy(e){return this.normal.copy(e.normal),this.constant=e.constant,this}normalize(){const e=1/this.normal.length();return this.normal.multiplyScalar(e),this.constant*=e,this}negate(){return this.constant*=-1,this.normal.negate(),this}distanceToPoint(e){return this.normal.dot(e)+this.constant}distanceToSphere(e){return this.distanceToPoint(e.center)-e.radius}projectPoint(e,t){return t.copy(e).addScaledVector(this.normal,-this.distanceToPoint(e))}intersectLine(e,t){const n=e.delta(jh),i=this.normal.dot(n);if(i===0)return this.distanceToPoint(e.start)===0?t.copy(e.start):null;const s=-(e.start.dot(this.normal)+this.constant)/i;return s<0||s>1?null:t.copy(e.start).addScaledVector(n,s)}intersectsLine(e){const t=this.distanceToPoint(e.start),n=this.distanceToPoint(e.end);return t<0&&n>0||n<0&&t>0}intersectsBox(e){return e.intersectsPlane(this)}intersectsSphere(e){return e.intersectsPlane(this)}coplanarPoint(e){return e.copy(this.normal).multiplyScalar(-this.constant)}applyMatrix4(e,t){const n=t||FM.getNormalMatrix(e),i=this.coplanarPoint(jh).applyMatrix4(e),s=this.normal.applyMatrix3(n).normalize();return this.constant=-i.dot(s),this}translate(e){return this.constant-=e.dot(this.normal),this}equals(e){return e.normal.equals(this.normal)&&e.constant===this.constant}clone(){return new this.constructor().copy(this)}}const Qs=new rc,Oc=new ne;class gp{constructor(e=new lo,t=new lo,n=new lo,i=new lo,s=new lo,o=new lo){this.planes=[e,t,n,i,s,o]}set(e,t,n,i,s,o){const a=this.planes;return a[0].copy(e),a[1].copy(t),a[2].copy(n),a[3].copy(i),a[4].copy(s),a[5].copy(o),this}copy(e){const t=this.planes;for(let n=0;n<6;n++)t[n].copy(e.planes[n]);return this}setFromProjectionMatrix(e,t=os){const n=this.planes,i=e.elements,s=i[0],o=i[1],a=i[2],l=i[3],c=i[4],u=i[5],h=i[6],d=i[7],f=i[8],m=i[9],v=i[10],p=i[11],g=i[12],_=i[13],x=i[14],y=i[15];if(n[0].setComponents(l-s,d-c,p-f,y-g).normalize(),n[1].setComponents(l+s,d+c,p+f,y+g).normalize(),n[2].setComponents(l+o,d+u,p+m,y+_).normalize(),n[3].setComponents(l-o,d-u,p-m,y-_).normalize(),n[4].setComponents(l-a,d-h,p-v,y-x).normalize(),t===os)n[5].setComponents(l+a,d+h,p+v,y+x).normalize();else if(t===Vu)n[5].setComponents(a,h,v,x).normalize();else throw new Error("THREE.Frustum.setFromProjectionMatrix(): Invalid coordinate system: "+t);return this}intersectsObject(e){if(e.boundingSphere!==void 0)e.boundingSphere===null&&e.computeBoundingSphere(),Qs.copy(e.boundingSphere).applyMatrix4(e.matrixWorld);else{const t=e.geometry;t.boundingSphere===null&&t.computeBoundingSphere(),Qs.copy(t.boundingSphere).applyMatrix4(e.matrixWorld)}return this.intersectsSphere(Qs)}intersectsSprite(e){return Qs.center.set(0,0,0),Qs.radius=.7071067811865476,Qs.applyMatrix4(e.matrixWorld),this.intersectsSphere(Qs)}intersectsSphere(e){const t=this.planes,n=e.center,i=-e.radius;for(let s=0;s<6;s++)if(t[s].distanceToPoint(n)<i)return!1;return!0}intersectsBox(e){const t=this.planes;for(let n=0;n<6;n++){const i=t[n];if(Oc.x=i.normal.x>0?e.max.x:e.min.x,Oc.y=i.normal.y>0?e.max.y:e.min.y,Oc.z=i.normal.z>0?e.max.z:e.min.z,i.distanceToPoint(Oc)<0)return!1}return!0}containsPoint(e){const t=this.planes;for(let n=0;n<6;n++)if(t[n].distanceToPoint(e)<0)return!1;return!0}clone(){return new this.constructor().copy(this)}}class Hv extends zo{constructor(e){super(),this.isLineBasicMaterial=!0,this.type="LineBasicMaterial",this.color=new pt(16777215),this.map=null,this.linewidth=1,this.linecap="round",this.linejoin="round",this.fog=!0,this.setValues(e)}copy(e){return super.copy(e),this.color.copy(e.color),this.map=e.map,this.linewidth=e.linewidth,this.linecap=e.linecap,this.linejoin=e.linejoin,this.fog=e.fog,this}}const Yu=new ne,$u=new ne,Hm=new an,ol=new mp,Hc=new rc,Kh=new ne,zm=new ne;class UM extends $n{constructor(e=new Gi,t=new Hv){super(),this.isLine=!0,this.type="Line",this.geometry=e,this.material=t,this.updateMorphTargets()}copy(e,t){return super.copy(e,t),this.material=Array.isArray(e.material)?e.material.slice():e.material,this.geometry=e.geometry,this}computeLineDistances(){const e=this.geometry;if(e.index===null){const t=e.attributes.position,n=[0];for(let i=1,s=t.count;i<s;i++)Yu.fromBufferAttribute(t,i-1),$u.fromBufferAttribute(t,i),n[i]=n[i-1],n[i]+=Yu.distanceTo($u);e.setAttribute("lineDistance",new ii(n,1))}else console.warn("THREE.Line.computeLineDistances(): Computation only possible with non-indexed BufferGeometry.");return this}raycast(e,t){const n=this.geometry,i=this.matrixWorld,s=e.params.Line.threshold,o=n.drawRange;if(n.boundingSphere===null&&n.computeBoundingSphere(),Hc.copy(n.boundingSphere),Hc.applyMatrix4(i),Hc.radius+=s,e.ray.intersectsSphere(Hc)===!1)return;Hm.copy(i).invert(),ol.copy(e.ray).applyMatrix4(Hm);const a=s/((this.scale.x+this.scale.y+this.scale.z)/3),l=a*a,c=this.isLineSegments?2:1,u=n.index,d=n.attributes.position;if(u!==null){const f=Math.max(0,o.start),m=Math.min(u.count,o.start+o.count);for(let v=f,p=m-1;v<p;v+=c){const g=u.getX(v),_=u.getX(v+1),x=zc(this,e,ol,l,g,_);x&&t.push(x)}if(this.isLineLoop){const v=u.getX(m-1),p=u.getX(f),g=zc(this,e,ol,l,v,p);g&&t.push(g)}}else{const f=Math.max(0,o.start),m=Math.min(d.count,o.start+o.count);for(let v=f,p=m-1;v<p;v+=c){const g=zc(this,e,ol,l,v,v+1);g&&t.push(g)}if(this.isLineLoop){const v=zc(this,e,ol,l,m-1,f);v&&t.push(v)}}}updateMorphTargets(){const t=this.geometry.morphAttributes,n=Object.keys(t);if(n.length>0){const i=t[n[0]];if(i!==void 0){this.morphTargetInfluences=[],this.morphTargetDictionary={};for(let s=0,o=i.length;s<o;s++){const a=i[s].name||String(s);this.morphTargetInfluences.push(0),this.morphTargetDictionary[a]=s}}}}}function zc(r,e,t,n,i,s){const o=r.geometry.attributes.position;if(Yu.fromBufferAttribute(o,i),$u.fromBufferAttribute(o,s),t.distanceSqToSegment(Yu,$u,Kh,zm)>n)return;Kh.applyMatrix4(r.matrixWorld);const l=e.ray.origin.distanceTo(Kh);if(!(l<e.near||l>e.far))return{distance:l,point:zm.clone().applyMatrix4(r.matrixWorld),index:i,face:null,faceIndex:null,barycoord:null,object:r}}const Wm=new ne,Gm=new ne;class Vm extends UM{constructor(e,t){super(e,t),this.isLineSegments=!0,this.type="LineSegments"}computeLineDistances(){const e=this.geometry;if(e.index===null){const t=e.attributes.position,n=[];for(let i=0,s=t.count;i<s;i+=2)Wm.fromBufferAttribute(t,i),Gm.fromBufferAttribute(t,i+1),n[i]=i===0?0:n[i-1],n[i+1]=n[i]+Wm.distanceTo(Gm);e.setAttribute("lineDistance",new ii(n,1))}else console.warn("THREE.LineSegments.computeLineDistances(): Computation only possible with non-indexed BufferGeometry.");return this}}class BM extends zo{constructor(e){super(),this.isPointsMaterial=!0,this.type="PointsMaterial",this.color=new pt(16777215),this.map=null,this.alphaMap=null,this.size=1,this.sizeAttenuation=!0,this.fog=!0,this.setValues(e)}copy(e){return super.copy(e),this.color.copy(e.color),this.map=e.map,this.alphaMap=e.alphaMap,this.size=e.size,this.sizeAttenuation=e.sizeAttenuation,this.fog=e.fog,this}}const Xm=new an,yf=new mp,Wc=new rc,Gc=new ne;class OM extends $n{constructor(e=new Gi,t=new BM){super(),this.isPoints=!0,this.type="Points",this.geometry=e,this.material=t,this.updateMorphTargets()}copy(e,t){return super.copy(e,t),this.material=Array.isArray(e.material)?e.material.slice():e.material,this.geometry=e.geometry,this}raycast(e,t){const n=this.geometry,i=this.matrixWorld,s=e.params.Points.threshold,o=n.drawRange;if(n.boundingSphere===null&&n.computeBoundingSphere(),Wc.copy(n.boundingSphere),Wc.applyMatrix4(i),Wc.radius+=s,e.ray.intersectsSphere(Wc)===!1)return;Xm.copy(i).invert(),yf.copy(e.ray).applyMatrix4(Xm);const a=s/((this.scale.x+this.scale.y+this.scale.z)/3),l=a*a,c=n.index,h=n.attributes.position;if(c!==null){const d=Math.max(0,o.start),f=Math.min(c.count,o.start+o.count);for(let m=d,v=f;m<v;m++){const p=c.getX(m);Gc.fromBufferAttribute(h,p),Ym(Gc,p,l,i,e,t,this)}}else{const d=Math.max(0,o.start),f=Math.min(h.count,o.start+o.count);for(let m=d,v=f;m<v;m++)Gc.fromBufferAttribute(h,m),Ym(Gc,m,l,i,e,t,this)}}updateMorphTargets(){const t=this.geometry.morphAttributes,n=Object.keys(t);if(n.length>0){const i=t[n[0]];if(i!==void 0){this.morphTargetInfluences=[],this.morphTargetDictionary={};for(let s=0,o=i.length;s<o;s++){const a=i[s].name||String(s);this.morphTargetInfluences.push(0),this.morphTargetDictionary[a]=s}}}}}function Ym(r,e,t,n,i,s,o){const a=yf.distanceSqToPoint(r);if(a<t){const l=new ne;yf.closestPointToPoint(r,l),l.applyMatrix4(n);const c=i.ray.origin.distanceTo(l);if(c<i.near||c>i.far)return;s.push({distance:c,distanceToRay:Math.sqrt(a),point:l,index:e,face:null,faceIndex:null,barycoord:null,object:o})}}class ns extends $n{constructor(){super(),this.isGroup=!0,this.type="Group"}}class $i extends Ri{constructor(e,t,n,i,s,o,a,l,c){super(e,t,n,i,s,o,a,l,c),this.isCanvasTexture=!0,this.needsUpdate=!0}}class zv extends Ri{constructor(e,t,n,i,s,o,a,l,c,u=ba){if(u!==ba&&u!==Ba)throw new Error("DepthTexture format must be either THREE.DepthFormat or THREE.DepthStencilFormat");n===void 0&&u===ba&&(n=Uo),n===void 0&&u===Ba&&(n=Ua),super(null,i,s,o,a,l,u,n,c),this.isDepthTexture=!0,this.image={width:e,height:t},this.magFilter=a!==void 0?a:Rr,this.minFilter=l!==void 0?l:Rr,this.flipY=!1,this.generateMipmaps=!1,this.compareFunction=null}copy(e){return super.copy(e),this.compareFunction=e.compareFunction,this}toJSON(e){const t=super.toJSON(e);return this.compareFunction!==null&&(t.compareFunction=this.compareFunction),t}}class vp extends Gi{constructor(e=1,t=1,n=1,i=32,s=1,o=!1,a=0,l=Math.PI*2){super(),this.type="CylinderGeometry",this.parameters={radiusTop:e,radiusBottom:t,height:n,radialSegments:i,heightSegments:s,openEnded:o,thetaStart:a,thetaLength:l};const c=this;i=Math.floor(i),s=Math.floor(s);const u=[],h=[],d=[],f=[];let m=0;const v=[],p=n/2;let g=0;_(),o===!1&&(e>0&&x(!0),t>0&&x(!1)),this.setIndex(u),this.setAttribute("position",new ii(h,3)),this.setAttribute("normal",new ii(d,3)),this.setAttribute("uv",new ii(f,2));function _(){const y=new ne,T=new ne;let A=0;const b=(t-e)/n;for(let L=0;L<=s;L++){const S=[],M=L/s,R=M*(t-e)+e;for(let U=0;U<=i;U++){const H=U/i,F=H*l+a,Y=Math.sin(F),D=Math.cos(F);T.x=R*Y,T.y=-M*n+p,T.z=R*D,h.push(T.x,T.y,T.z),y.set(Y,b,D).normalize(),d.push(y.x,y.y,y.z),f.push(H,1-M),S.push(m++)}v.push(S)}for(let L=0;L<i;L++)for(let S=0;S<s;S++){const M=v[S][L],R=v[S+1][L],U=v[S+1][L+1],H=v[S][L+1];(e>0||S!==0)&&(u.push(M,R,H),A+=3),(t>0||S!==s-1)&&(u.push(R,U,H),A+=3)}c.addGroup(g,A,0),g+=A}function x(y){const T=m,A=new vt,b=new ne;let L=0;const S=y===!0?e:t,M=y===!0?1:-1;for(let U=1;U<=i;U++)h.push(0,p*M,0),d.push(0,M,0),f.push(.5,.5),m++;const R=m;for(let U=0;U<=i;U++){const F=U/i*l+a,Y=Math.cos(F),D=Math.sin(F);b.x=S*D,b.y=p*M,b.z=S*Y,h.push(b.x,b.y,b.z),d.push(0,M,0),A.x=Y*.5+.5,A.y=D*.5*M+.5,f.push(A.x,A.y),m++}for(let U=0;U<i;U++){const H=T+U,F=R+U;y===!0?u.push(F,F+1,H):u.push(F+1,F,H),L+=3}c.addGroup(g,L,y===!0?1:2),g+=L}}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}static fromJSON(e){return new vp(e.radiusTop,e.radiusBottom,e.height,e.radialSegments,e.heightSegments,e.openEnded,e.thetaStart,e.thetaLength)}}const Vc=new ne,Xc=new ne,Zh=new ne,Yc=new mr;class $m extends Gi{constructor(e=null,t=1){if(super(),this.type="EdgesGeometry",this.parameters={geometry:e,thresholdAngle:t},e!==null){const i=Math.pow(10,4),s=Math.cos(wa*t),o=e.getIndex(),a=e.getAttribute("position"),l=o?o.count:a.count,c=[0,0,0],u=["a","b","c"],h=new Array(3),d={},f=[];for(let m=0;m<l;m+=3){o?(c[0]=o.getX(m),c[1]=o.getX(m+1),c[2]=o.getX(m+2)):(c[0]=m,c[1]=m+1,c[2]=m+2);const{a:v,b:p,c:g}=Yc;if(v.fromBufferAttribute(a,c[0]),p.fromBufferAttribute(a,c[1]),g.fromBufferAttribute(a,c[2]),Yc.getNormal(Zh),h[0]=`${Math.round(v.x*i)},${Math.round(v.y*i)},${Math.round(v.z*i)}`,h[1]=`${Math.round(p.x*i)},${Math.round(p.y*i)},${Math.round(p.z*i)}`,h[2]=`${Math.round(g.x*i)},${Math.round(g.y*i)},${Math.round(g.z*i)}`,!(h[0]===h[1]||h[1]===h[2]||h[2]===h[0]))for(let _=0;_<3;_++){const x=(_+1)%3,y=h[_],T=h[x],A=Yc[u[_]],b=Yc[u[x]],L=`${y}_${T}`,S=`${T}_${y}`;S in d&&d[S]?(Zh.dot(d[S].normal)<=s&&(f.push(A.x,A.y,A.z),f.push(b.x,b.y,b.z)),d[S]=null):L in d||(d[L]={index0:c[_],index1:c[x],normal:Zh.clone()})}}for(const m in d)if(d[m]){const{index0:v,index1:p}=d[m];Vc.fromBufferAttribute(a,v),Xc.fromBufferAttribute(a,p),f.push(Vc.x,Vc.y,Vc.z),f.push(Xc.x,Xc.y,Xc.z)}this.setAttribute("position",new ii(f,3))}}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}}class wn extends Gi{constructor(e=1,t=1,n=1,i=1){super(),this.type="PlaneGeometry",this.parameters={width:e,height:t,widthSegments:n,heightSegments:i};const s=e/2,o=t/2,a=Math.floor(n),l=Math.floor(i),c=a+1,u=l+1,h=e/a,d=t/l,f=[],m=[],v=[],p=[];for(let g=0;g<u;g++){const _=g*d-o;for(let x=0;x<c;x++){const y=x*h-s;m.push(y,-_,0),v.push(0,0,1),p.push(x/a),p.push(1-g/l)}}for(let g=0;g<l;g++)for(let _=0;_<a;_++){const x=_+c*g,y=_+c*(g+1),T=_+1+c*(g+1),A=_+1+c*g;f.push(x,y,A),f.push(y,T,A)}this.setIndex(f),this.setAttribute("position",new ii(m,3)),this.setAttribute("normal",new ii(v,3)),this.setAttribute("uv",new ii(p,2))}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}static fromJSON(e){return new wn(e.width,e.height,e.widthSegments,e.heightSegments)}}class HM extends sn{constructor(e){super(e),this.isRawShaderMaterial=!0,this.type="RawShaderMaterial"}}class Mf extends zo{constructor(e){super(),this.isMeshStandardMaterial=!0,this.type="MeshStandardMaterial",this.defines={STANDARD:""},this.color=new pt(16777215),this.roughness=1,this.metalness=0,this.map=null,this.lightMap=null,this.lightMapIntensity=1,this.aoMap=null,this.aoMapIntensity=1,this.emissive=new pt(0),this.emissiveIntensity=1,this.emissiveMap=null,this.bumpMap=null,this.bumpScale=1,this.normalMap=null,this.normalMapType=Av,this.normalScale=new vt(1,1),this.displacementMap=null,this.displacementScale=1,this.displacementBias=0,this.roughnessMap=null,this.metalnessMap=null,this.alphaMap=null,this.envMap=null,this.envMapRotation=new kr,this.envMapIntensity=1,this.wireframe=!1,this.wireframeLinewidth=1,this.wireframeLinecap="round",this.wireframeLinejoin="round",this.flatShading=!1,this.fog=!0,this.setValues(e)}copy(e){return super.copy(e),this.defines={STANDARD:""},this.color.copy(e.color),this.roughness=e.roughness,this.metalness=e.metalness,this.map=e.map,this.lightMap=e.lightMap,this.lightMapIntensity=e.lightMapIntensity,this.aoMap=e.aoMap,this.aoMapIntensity=e.aoMapIntensity,this.emissive.copy(e.emissive),this.emissiveMap=e.emissiveMap,this.emissiveIntensity=e.emissiveIntensity,this.bumpMap=e.bumpMap,this.bumpScale=e.bumpScale,this.normalMap=e.normalMap,this.normalMapType=e.normalMapType,this.normalScale.copy(e.normalScale),this.displacementMap=e.displacementMap,this.displacementScale=e.displacementScale,this.displacementBias=e.displacementBias,this.roughnessMap=e.roughnessMap,this.metalnessMap=e.metalnessMap,this.alphaMap=e.alphaMap,this.envMap=e.envMap,this.envMapRotation.copy(e.envMapRotation),this.envMapIntensity=e.envMapIntensity,this.wireframe=e.wireframe,this.wireframeLinewidth=e.wireframeLinewidth,this.wireframeLinecap=e.wireframeLinecap,this.wireframeLinejoin=e.wireframeLinejoin,this.flatShading=e.flatShading,this.fog=e.fog,this}}class zM extends Mf{constructor(e){super(),this.isMeshPhysicalMaterial=!0,this.defines={STANDARD:"",PHYSICAL:""},this.type="MeshPhysicalMaterial",this.anisotropyRotation=0,this.anisotropyMap=null,this.clearcoatMap=null,this.clearcoatRoughness=0,this.clearcoatRoughnessMap=null,this.clearcoatNormalScale=new vt(1,1),this.clearcoatNormalMap=null,this.ior=1.5,Object.defineProperty(this,"reflectivity",{get:function(){return Lt(2.5*(this.ior-1)/(this.ior+1),0,1)},set:function(t){this.ior=(1+.4*t)/(1-.4*t)}}),this.iridescenceMap=null,this.iridescenceIOR=1.3,this.iridescenceThicknessRange=[100,400],this.iridescenceThicknessMap=null,this.sheenColor=new pt(0),this.sheenColorMap=null,this.sheenRoughness=1,this.sheenRoughnessMap=null,this.transmissionMap=null,this.thickness=0,this.thicknessMap=null,this.attenuationDistance=1/0,this.attenuationColor=new pt(1,1,1),this.specularIntensity=1,this.specularIntensityMap=null,this.specularColor=new pt(1,1,1),this.specularColorMap=null,this._anisotropy=0,this._clearcoat=0,this._dispersion=0,this._iridescence=0,this._sheen=0,this._transmission=0,this.setValues(e)}get anisotropy(){return this._anisotropy}set anisotropy(e){this._anisotropy>0!=e>0&&this.version++,this._anisotropy=e}get clearcoat(){return this._clearcoat}set clearcoat(e){this._clearcoat>0!=e>0&&this.version++,this._clearcoat=e}get iridescence(){return this._iridescence}set iridescence(e){this._iridescence>0!=e>0&&this.version++,this._iridescence=e}get dispersion(){return this._dispersion}set dispersion(e){this._dispersion>0!=e>0&&this.version++,this._dispersion=e}get sheen(){return this._sheen}set sheen(e){this._sheen>0!=e>0&&this.version++,this._sheen=e}get transmission(){return this._transmission}set transmission(e){this._transmission>0!=e>0&&this.version++,this._transmission=e}copy(e){return super.copy(e),this.defines={STANDARD:"",PHYSICAL:""},this.anisotropy=e.anisotropy,this.anisotropyRotation=e.anisotropyRotation,this.anisotropyMap=e.anisotropyMap,this.clearcoat=e.clearcoat,this.clearcoatMap=e.clearcoatMap,this.clearcoatRoughness=e.clearcoatRoughness,this.clearcoatRoughnessMap=e.clearcoatRoughnessMap,this.clearcoatNormalMap=e.clearcoatNormalMap,this.clearcoatNormalScale.copy(e.clearcoatNormalScale),this.dispersion=e.dispersion,this.ior=e.ior,this.iridescence=e.iridescence,this.iridescenceMap=e.iridescenceMap,this.iridescenceIOR=e.iridescenceIOR,this.iridescenceThicknessRange=[...e.iridescenceThicknessRange],this.iridescenceThicknessMap=e.iridescenceThicknessMap,this.sheen=e.sheen,this.sheenColor.copy(e.sheenColor),this.sheenColorMap=e.sheenColorMap,this.sheenRoughness=e.sheenRoughness,this.sheenRoughnessMap=e.sheenRoughnessMap,this.transmission=e.transmission,this.transmissionMap=e.transmissionMap,this.thickness=e.thickness,this.thicknessMap=e.thicknessMap,this.attenuationDistance=e.attenuationDistance,this.attenuationColor.copy(e.attenuationColor),this.specularIntensity=e.specularIntensity,this.specularIntensityMap=e.specularIntensityMap,this.specularColor.copy(e.specularColor),this.specularColorMap=e.specularColorMap,this}}class WM extends zo{constructor(e){super(),this.isMeshDepthMaterial=!0,this.type="MeshDepthMaterial",this.depthPacking=By,this.map=null,this.alphaMap=null,this.displacementMap=null,this.displacementScale=1,this.displacementBias=0,this.wireframe=!1,this.wireframeLinewidth=1,this.setValues(e)}copy(e){return super.copy(e),this.depthPacking=e.depthPacking,this.map=e.map,this.alphaMap=e.alphaMap,this.displacementMap=e.displacementMap,this.displacementScale=e.displacementScale,this.displacementBias=e.displacementBias,this.wireframe=e.wireframe,this.wireframeLinewidth=e.wireframeLinewidth,this}}class GM extends zo{constructor(e){super(),this.isMeshDistanceMaterial=!0,this.type="MeshDistanceMaterial",this.map=null,this.alphaMap=null,this.displacementMap=null,this.displacementScale=1,this.displacementBias=0,this.setValues(e)}copy(e){return super.copy(e),this.map=e.map,this.alphaMap=e.alphaMap,this.displacementMap=e.displacementMap,this.displacementScale=e.displacementScale,this.displacementBias=e.displacementBias,this}}class _p extends $n{constructor(e,t=1){super(),this.isLight=!0,this.type="Light",this.color=new pt(e),this.intensity=t}dispose(){}copy(e,t){return super.copy(e,t),this.color.copy(e.color),this.intensity=e.intensity,this}toJSON(e){const t=super.toJSON(e);return t.object.color=this.color.getHex(),t.object.intensity=this.intensity,this.groundColor!==void 0&&(t.object.groundColor=this.groundColor.getHex()),this.distance!==void 0&&(t.object.distance=this.distance),this.angle!==void 0&&(t.object.angle=this.angle),this.decay!==void 0&&(t.object.decay=this.decay),this.penumbra!==void 0&&(t.object.penumbra=this.penumbra),this.shadow!==void 0&&(t.object.shadow=this.shadow.toJSON()),this.target!==void 0&&(t.object.target=this.target.uuid),t}}const Jh=new an,qm=new ne,jm=new ne;class Wv{constructor(e){this.camera=e,this.intensity=1,this.bias=0,this.normalBias=0,this.radius=1,this.blurSamples=8,this.mapSize=new vt(512,512),this.map=null,this.mapPass=null,this.matrix=new an,this.autoUpdate=!0,this.needsUpdate=!1,this._frustum=new gp,this._frameExtents=new vt(1,1),this._viewportCount=1,this._viewports=[new Ht(0,0,1,1)]}getViewportCount(){return this._viewportCount}getFrustum(){return this._frustum}updateMatrices(e){const t=this.camera,n=this.matrix;qm.setFromMatrixPosition(e.matrixWorld),t.position.copy(qm),jm.setFromMatrixPosition(e.target.matrixWorld),t.lookAt(jm),t.updateMatrixWorld(),Jh.multiplyMatrices(t.projectionMatrix,t.matrixWorldInverse),this._frustum.setFromProjectionMatrix(Jh),n.set(.5,0,0,.5,0,.5,0,.5,0,0,.5,.5,0,0,0,1),n.multiply(Jh)}getViewport(e){return this._viewports[e]}getFrameExtents(){return this._frameExtents}dispose(){this.map&&this.map.dispose(),this.mapPass&&this.mapPass.dispose()}copy(e){return this.camera=e.camera.clone(),this.intensity=e.intensity,this.bias=e.bias,this.radius=e.radius,this.mapSize.copy(e.mapSize),this}clone(){return new this.constructor().copy(this)}toJSON(){const e={};return this.intensity!==1&&(e.intensity=this.intensity),this.bias!==0&&(e.bias=this.bias),this.normalBias!==0&&(e.normalBias=this.normalBias),this.radius!==1&&(e.radius=this.radius),(this.mapSize.x!==512||this.mapSize.y!==512)&&(e.mapSize=this.mapSize.toArray()),e.camera=this.camera.toJSON(!1).object,delete e.camera.matrix,e}}const Km=new an,al=new ne,Qh=new ne;class VM extends Wv{constructor(){super(new Qi(90,1,.5,500)),this.isPointLightShadow=!0,this._frameExtents=new vt(4,2),this._viewportCount=6,this._viewports=[new Ht(2,1,1,1),new Ht(0,1,1,1),new Ht(3,1,1,1),new Ht(1,1,1,1),new Ht(3,0,1,1),new Ht(1,0,1,1)],this._cubeDirections=[new ne(1,0,0),new ne(-1,0,0),new ne(0,0,1),new ne(0,0,-1),new ne(0,1,0),new ne(0,-1,0)],this._cubeUps=[new ne(0,1,0),new ne(0,1,0),new ne(0,1,0),new ne(0,1,0),new ne(0,0,1),new ne(0,0,-1)]}updateMatrices(e,t=0){const n=this.camera,i=this.matrix,s=e.distance||n.far;s!==n.far&&(n.far=s,n.updateProjectionMatrix()),al.setFromMatrixPosition(e.matrixWorld),n.position.copy(al),Qh.copy(n.position),Qh.add(this._cubeDirections[t]),n.up.copy(this._cubeUps[t]),n.lookAt(Qh),n.updateMatrixWorld(),i.makeTranslation(-al.x,-al.y,-al.z),Km.multiplyMatrices(n.projectionMatrix,n.matrixWorldInverse),this._frustum.setFromProjectionMatrix(Km)}}class yl extends _p{constructor(e,t,n=0,i=2){super(e,t),this.isPointLight=!0,this.type="PointLight",this.distance=n,this.decay=i,this.shadow=new VM}get power(){return this.intensity*4*Math.PI}set power(e){this.intensity=e/(4*Math.PI)}dispose(){this.shadow.dispose()}copy(e,t){return super.copy(e,t),this.distance=e.distance,this.decay=e.decay,this.shadow=e.shadow.clone(),this}}class xp extends Uv{constructor(e=-1,t=1,n=1,i=-1,s=.1,o=2e3){super(),this.isOrthographicCamera=!0,this.type="OrthographicCamera",this.zoom=1,this.view=null,this.left=e,this.right=t,this.top=n,this.bottom=i,this.near=s,this.far=o,this.updateProjectionMatrix()}copy(e,t){return super.copy(e,t),this.left=e.left,this.right=e.right,this.top=e.top,this.bottom=e.bottom,this.near=e.near,this.far=e.far,this.zoom=e.zoom,this.view=e.view===null?null:Object.assign({},e.view),this}setViewOffset(e,t,n,i,s,o){this.view===null&&(this.view={enabled:!0,fullWidth:1,fullHeight:1,offsetX:0,offsetY:0,width:1,height:1}),this.view.enabled=!0,this.view.fullWidth=e,this.view.fullHeight=t,this.view.offsetX=n,this.view.offsetY=i,this.view.width=s,this.view.height=o,this.updateProjectionMatrix()}clearViewOffset(){this.view!==null&&(this.view.enabled=!1),this.updateProjectionMatrix()}updateProjectionMatrix(){const e=(this.right-this.left)/(2*this.zoom),t=(this.top-this.bottom)/(2*this.zoom),n=(this.right+this.left)/2,i=(this.top+this.bottom)/2;let s=n-e,o=n+e,a=i+t,l=i-t;if(this.view!==null&&this.view.enabled){const c=(this.right-this.left)/this.view.fullWidth/this.zoom,u=(this.top-this.bottom)/this.view.fullHeight/this.zoom;s+=c*this.view.offsetX,o=s+c*this.view.width,a-=u*this.view.offsetY,l=a-u*this.view.height}this.projectionMatrix.makeOrthographic(s,o,a,l,this.near,this.far,this.coordinateSystem),this.projectionMatrixInverse.copy(this.projectionMatrix).invert()}toJSON(e){const t=super.toJSON(e);return t.object.zoom=this.zoom,t.object.left=this.left,t.object.right=this.right,t.object.top=this.top,t.object.bottom=this.bottom,t.object.near=this.near,t.object.far=this.far,this.view!==null&&(t.object.view=Object.assign({},this.view)),t}}class XM extends Wv{constructor(){super(new xp(-5,5,5,-5,.5,500)),this.isDirectionalLightShadow=!0}}class YM extends _p{constructor(e,t){super(e,t),this.isDirectionalLight=!0,this.type="DirectionalLight",this.position.copy($n.DEFAULT_UP),this.updateMatrix(),this.target=new $n,this.shadow=new XM}dispose(){this.shadow.dispose()}copy(e){return super.copy(e),this.target=e.target.clone(),this.shadow=e.shadow.clone(),this}}class $M extends _p{constructor(e,t){super(e,t),this.isAmbientLight=!0,this.type="AmbientLight"}}class qM extends Qi{constructor(e=[]){super(),this.isArrayCamera=!0,this.cameras=e}}class Gv{constructor(e=!0){this.autoStart=e,this.startTime=0,this.oldTime=0,this.elapsedTime=0,this.running=!1}start(){this.startTime=Zm(),this.oldTime=this.startTime,this.elapsedTime=0,this.running=!0}stop(){this.getElapsedTime(),this.running=!1,this.autoStart=!1}getElapsedTime(){return this.getDelta(),this.elapsedTime}getDelta(){let e=0;if(this.autoStart&&!this.running)return this.start(),0;if(this.running){const t=Zm();e=(t-this.oldTime)/1e3,this.oldTime=t,this.elapsedTime+=e}return e}}function Zm(){return performance.now()}function Jm(r,e,t,n){const i=jM(n);switch(t){case yv:return r*e;case Sv:return r*e;case bv:return r*e*2;case wv:return r*e/i.components*i.byteLength;case hp:return r*e/i.components*i.byteLength;case Tv:return r*e*2/i.components*i.byteLength;case dp:return r*e*2/i.components*i.byteLength;case Mv:return r*e*3/i.components*i.byteLength;case Cr:return r*e*4/i.components*i.byteLength;case fp:return r*e*4/i.components*i.byteLength;case yu:case Mu:return Math.floor((r+3)/4)*Math.floor((e+3)/4)*8;case Su:case bu:return Math.floor((r+3)/4)*Math.floor((e+3)/4)*16;case qd:case Kd:return Math.max(r,16)*Math.max(e,8)/4;case $d:case jd:return Math.max(r,8)*Math.max(e,8)/2;case Zd:case Jd:return Math.floor((r+3)/4)*Math.floor((e+3)/4)*8;case Qd:return Math.floor((r+3)/4)*Math.floor((e+3)/4)*16;case ef:return Math.floor((r+3)/4)*Math.floor((e+3)/4)*16;case tf:return Math.floor((r+4)/5)*Math.floor((e+3)/4)*16;case nf:return Math.floor((r+4)/5)*Math.floor((e+4)/5)*16;case rf:return Math.floor((r+5)/6)*Math.floor((e+4)/5)*16;case sf:return Math.floor((r+5)/6)*Math.floor((e+5)/6)*16;case of:return Math.floor((r+7)/8)*Math.floor((e+4)/5)*16;case af:return Math.floor((r+7)/8)*Math.floor((e+5)/6)*16;case lf:return Math.floor((r+7)/8)*Math.floor((e+7)/8)*16;case cf:return Math.floor((r+9)/10)*Math.floor((e+4)/5)*16;case uf:return Math.floor((r+9)/10)*Math.floor((e+5)/6)*16;case hf:return Math.floor((r+9)/10)*Math.floor((e+7)/8)*16;case df:return Math.floor((r+9)/10)*Math.floor((e+9)/10)*16;case ff:return Math.floor((r+11)/12)*Math.floor((e+9)/10)*16;case pf:return Math.floor((r+11)/12)*Math.floor((e+11)/12)*16;case wu:case mf:case gf:return Math.ceil(r/4)*Math.ceil(e/4)*16;case Ev:case vf:return Math.ceil(r/4)*Math.ceil(e/4)*8;case _f:case xf:return Math.ceil(r/4)*Math.ceil(e/4)*16}throw new Error(`Unable to determine texture byte length for ${t} format.`)}function jM(r){switch(r){case fs:case vv:return{byteLength:1,components:1};case jl:case _v:case cs:return{byteLength:2,components:1};case cp:case up:return{byteLength:2,components:4};case Uo:case lp:case ss:return{byteLength:4,components:1};case xv:return{byteLength:4,components:3}}throw new Error(`Unknown texture type ${r}.`)}typeof __THREE_DEVTOOLS__<"u"&&__THREE_DEVTOOLS__.dispatchEvent(new CustomEvent("register",{detail:{revision:op}}));typeof window<"u"&&(window.__THREE__?console.warn("WARNING: Multiple instances of Three.js being imported."):window.__THREE__=op);/**
 * @license
 * Copyright 2010-2024 Three.js Authors
 * SPDX-License-Identifier: MIT
 */function Vv(){let r=null,e=!1,t=null,n=null;function i(s,o){t(s,o),n=r.requestAnimationFrame(i)}return{start:function(){e!==!0&&t!==null&&(n=r.requestAnimationFrame(i),e=!0)},stop:function(){r.cancelAnimationFrame(n),e=!1},setAnimationLoop:function(s){t=s},setContext:function(s){r=s}}}function KM(r){const e=new WeakMap;function t(a,l){const c=a.array,u=a.usage,h=c.byteLength,d=r.createBuffer();r.bindBuffer(l,d),r.bufferData(l,c,u),a.onUploadCallback();let f;if(c instanceof Float32Array)f=r.FLOAT;else if(c instanceof Uint16Array)a.isFloat16BufferAttribute?f=r.HALF_FLOAT:f=r.UNSIGNED_SHORT;else if(c instanceof Int16Array)f=r.SHORT;else if(c instanceof Uint32Array)f=r.UNSIGNED_INT;else if(c instanceof Int32Array)f=r.INT;else if(c instanceof Int8Array)f=r.BYTE;else if(c instanceof Uint8Array)f=r.UNSIGNED_BYTE;else if(c instanceof Uint8ClampedArray)f=r.UNSIGNED_BYTE;else throw new Error("THREE.WebGLAttributes: Unsupported buffer data format: "+c);return{buffer:d,type:f,bytesPerElement:c.BYTES_PER_ELEMENT,version:a.version,size:h}}function n(a,l,c){const u=l.array,h=l.updateRanges;if(r.bindBuffer(c,a),h.length===0)r.bufferSubData(c,0,u);else{h.sort((f,m)=>f.start-m.start);let d=0;for(let f=1;f<h.length;f++){const m=h[d],v=h[f];v.start<=m.start+m.count+1?m.count=Math.max(m.count,v.start+v.count-m.start):(++d,h[d]=v)}h.length=d+1;for(let f=0,m=h.length;f<m;f++){const v=h[f];r.bufferSubData(c,v.start*u.BYTES_PER_ELEMENT,u,v.start,v.count)}l.clearUpdateRanges()}l.onUploadCallback()}function i(a){return a.isInterleavedBufferAttribute&&(a=a.data),e.get(a)}function s(a){a.isInterleavedBufferAttribute&&(a=a.data);const l=e.get(a);l&&(r.deleteBuffer(l.buffer),e.delete(a))}function o(a,l){if(a.isInterleavedBufferAttribute&&(a=a.data),a.isGLBufferAttribute){const u=e.get(a);(!u||u.version<a.version)&&e.set(a,{buffer:a.buffer,type:a.type,bytesPerElement:a.elementSize,version:a.version});return}const c=e.get(a);if(c===void 0)e.set(a,t(a,l));else if(c.version<a.version){if(c.size!==a.array.byteLength)throw new Error("THREE.WebGLAttributes: The size of the buffer attribute's array buffer does not match the original size. Resizing buffer attributes is not supported.");n(c.buffer,a,l),c.version=a.version}}return{get:i,remove:s,update:o}}var ZM=`#ifdef USE_ALPHAHASH
	if ( diffuseColor.a < getAlphaHashThreshold( vPosition ) ) discard;
#endif`,JM=`#ifdef USE_ALPHAHASH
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
#endif`,QM=`#ifdef USE_ALPHAMAP
	diffuseColor.a *= texture2D( alphaMap, vAlphaMapUv ).g;
#endif`,eS=`#ifdef USE_ALPHAMAP
	uniform sampler2D alphaMap;
#endif`,tS=`#ifdef USE_ALPHATEST
	#ifdef ALPHA_TO_COVERAGE
	diffuseColor.a = smoothstep( alphaTest, alphaTest + fwidth( diffuseColor.a ), diffuseColor.a );
	if ( diffuseColor.a == 0.0 ) discard;
	#else
	if ( diffuseColor.a < alphaTest ) discard;
	#endif
#endif`,nS=`#ifdef USE_ALPHATEST
	uniform float alphaTest;
#endif`,iS=`#ifdef USE_AOMAP
	float ambientOcclusion = ( texture2D( aoMap, vAoMapUv ).r - 1.0 ) * aoMapIntensity + 1.0;
	reflectedLight.indirectDiffuse *= ambientOcclusion;
	#if defined( USE_CLEARCOAT ) 
		clearcoatSpecularIndirect *= ambientOcclusion;
	#endif
	#if defined( USE_SHEEN ) 
		sheenSpecularIndirect *= ambientOcclusion;
	#endif
	#if defined( USE_ENVMAP ) && defined( STANDARD )
		float dotNV = saturate( dot( geometryNormal, geometryViewDir ) );
		reflectedLight.indirectSpecular *= computeSpecularOcclusion( dotNV, ambientOcclusion, material.roughness );
	#endif
#endif`,rS=`#ifdef USE_AOMAP
	uniform sampler2D aoMap;
	uniform float aoMapIntensity;
#endif`,sS=`#ifdef USE_BATCHING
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
	vec3 getBatchingColor( const in float i ) {
		int size = textureSize( batchingColorTexture, 0 ).x;
		int j = int( i );
		int x = j % size;
		int y = j / size;
		return texelFetch( batchingColorTexture, ivec2( x, y ), 0 ).rgb;
	}
#endif`,oS=`#ifdef USE_BATCHING
	mat4 batchingMatrix = getBatchingMatrix( getIndirectIndex( gl_DrawID ) );
#endif`,aS=`vec3 transformed = vec3( position );
#ifdef USE_ALPHAHASH
	vPosition = vec3( position );
#endif`,lS=`vec3 objectNormal = vec3( normal );
#ifdef USE_TANGENT
	vec3 objectTangent = vec3( tangent.xyz );
#endif`,cS=`float G_BlinnPhong_Implicit( ) {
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
} // validated`,uS=`#ifdef USE_IRIDESCENCE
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
#endif`,hS=`#ifdef USE_BUMPMAP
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
#endif`,dS=`#if NUM_CLIPPING_PLANES > 0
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
#endif`,fS=`#if NUM_CLIPPING_PLANES > 0
	varying vec3 vClipPosition;
	uniform vec4 clippingPlanes[ NUM_CLIPPING_PLANES ];
#endif`,pS=`#if NUM_CLIPPING_PLANES > 0
	varying vec3 vClipPosition;
#endif`,mS=`#if NUM_CLIPPING_PLANES > 0
	vClipPosition = - mvPosition.xyz;
#endif`,gS=`#if defined( USE_COLOR_ALPHA )
	diffuseColor *= vColor;
#elif defined( USE_COLOR )
	diffuseColor.rgb *= vColor;
#endif`,vS=`#if defined( USE_COLOR_ALPHA )
	varying vec4 vColor;
#elif defined( USE_COLOR )
	varying vec3 vColor;
#endif`,_S=`#if defined( USE_COLOR_ALPHA )
	varying vec4 vColor;
#elif defined( USE_COLOR ) || defined( USE_INSTANCING_COLOR ) || defined( USE_BATCHING_COLOR )
	varying vec3 vColor;
#endif`,xS=`#if defined( USE_COLOR_ALPHA )
	vColor = vec4( 1.0 );
#elif defined( USE_COLOR ) || defined( USE_INSTANCING_COLOR ) || defined( USE_BATCHING_COLOR )
	vColor = vec3( 1.0 );
#endif
#ifdef USE_COLOR
	vColor *= color;
#endif
#ifdef USE_INSTANCING_COLOR
	vColor.xyz *= instanceColor.xyz;
#endif
#ifdef USE_BATCHING_COLOR
	vec3 batchingColor = getBatchingColor( getIndirectIndex( gl_DrawID ) );
	vColor.xyz *= batchingColor.xyz;
#endif`,yS=`#define PI 3.141592653589793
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
vec3 inverseTransformDirection( in vec3 dir, in mat4 matrix ) {
	return normalize( ( vec4( dir, 0.0 ) * matrix ).xyz );
}
mat3 transposeMat3( const in mat3 m ) {
	mat3 tmp;
	tmp[ 0 ] = vec3( m[ 0 ].x, m[ 1 ].x, m[ 2 ].x );
	tmp[ 1 ] = vec3( m[ 0 ].y, m[ 1 ].y, m[ 2 ].y );
	tmp[ 2 ] = vec3( m[ 0 ].z, m[ 1 ].z, m[ 2 ].z );
	return tmp;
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
} // validated`,MS=`#ifdef ENVMAP_TYPE_CUBE_UV
	#define cubeUV_minMipLevel 4.0
	#define cubeUV_minTileSize 16.0
	float getFace( vec3 direction ) {
		vec3 absDirection = abs( direction );
		float face = - 1.0;
		if ( absDirection.x > absDirection.z ) {
			if ( absDirection.x > absDirection.y )
				face = direction.x > 0.0 ? 0.0 : 3.0;
			else
				face = direction.y > 0.0 ? 1.0 : 4.0;
		} else {
			if ( absDirection.z > absDirection.y )
				face = direction.z > 0.0 ? 2.0 : 5.0;
			else
				face = direction.y > 0.0 ? 1.0 : 4.0;
		}
		return face;
	}
	vec2 getUV( vec3 direction, float face ) {
		vec2 uv;
		if ( face == 0.0 ) {
			uv = vec2( direction.z, direction.y ) / abs( direction.x );
		} else if ( face == 1.0 ) {
			uv = vec2( - direction.x, - direction.z ) / abs( direction.y );
		} else if ( face == 2.0 ) {
			uv = vec2( - direction.x, direction.y ) / abs( direction.z );
		} else if ( face == 3.0 ) {
			uv = vec2( - direction.z, direction.y ) / abs( direction.x );
		} else if ( face == 4.0 ) {
			uv = vec2( - direction.x, direction.z ) / abs( direction.y );
		} else {
			uv = vec2( direction.x, direction.y ) / abs( direction.z );
		}
		return 0.5 * ( uv + 1.0 );
	}
	vec3 bilinearCubeUV( sampler2D envMap, vec3 direction, float mipInt ) {
		float face = getFace( direction );
		float filterInt = max( cubeUV_minMipLevel - mipInt, 0.0 );
		mipInt = max( mipInt, cubeUV_minMipLevel );
		float faceSize = exp2( mipInt );
		highp vec2 uv = getUV( direction, face ) * ( faceSize - 2.0 ) + 1.0;
		if ( face > 2.0 ) {
			uv.y += faceSize;
			face -= 3.0;
		}
		uv.x += face * faceSize;
		uv.x += filterInt * 3.0 * cubeUV_minTileSize;
		uv.y += 4.0 * ( exp2( CUBEUV_MAX_MIP ) - faceSize );
		uv.x *= CUBEUV_TEXEL_WIDTH;
		uv.y *= CUBEUV_TEXEL_HEIGHT;
		#ifdef texture2DGradEXT
			return texture2DGradEXT( envMap, uv, vec2( 0.0 ), vec2( 0.0 ) ).rgb;
		#else
			return texture2D( envMap, uv ).rgb;
		#endif
	}
	#define cubeUV_r0 1.0
	#define cubeUV_m0 - 2.0
	#define cubeUV_r1 0.8
	#define cubeUV_m1 - 1.0
	#define cubeUV_r4 0.4
	#define cubeUV_m4 2.0
	#define cubeUV_r5 0.305
	#define cubeUV_m5 3.0
	#define cubeUV_r6 0.21
	#define cubeUV_m6 4.0
	float roughnessToMip( float roughness ) {
		float mip = 0.0;
		if ( roughness >= cubeUV_r1 ) {
			mip = ( cubeUV_r0 - roughness ) * ( cubeUV_m1 - cubeUV_m0 ) / ( cubeUV_r0 - cubeUV_r1 ) + cubeUV_m0;
		} else if ( roughness >= cubeUV_r4 ) {
			mip = ( cubeUV_r1 - roughness ) * ( cubeUV_m4 - cubeUV_m1 ) / ( cubeUV_r1 - cubeUV_r4 ) + cubeUV_m1;
		} else if ( roughness >= cubeUV_r5 ) {
			mip = ( cubeUV_r4 - roughness ) * ( cubeUV_m5 - cubeUV_m4 ) / ( cubeUV_r4 - cubeUV_r5 ) + cubeUV_m4;
		} else if ( roughness >= cubeUV_r6 ) {
			mip = ( cubeUV_r5 - roughness ) * ( cubeUV_m6 - cubeUV_m5 ) / ( cubeUV_r5 - cubeUV_r6 ) + cubeUV_m5;
		} else {
			mip = - 2.0 * log2( 1.16 * roughness );		}
		return mip;
	}
	vec4 textureCubeUV( sampler2D envMap, vec3 sampleDir, float roughness ) {
		float mip = clamp( roughnessToMip( roughness ), cubeUV_m0, CUBEUV_MAX_MIP );
		float mipF = fract( mip );
		float mipInt = floor( mip );
		vec3 color0 = bilinearCubeUV( envMap, sampleDir, mipInt );
		if ( mipF == 0.0 ) {
			return vec4( color0, 1.0 );
		} else {
			vec3 color1 = bilinearCubeUV( envMap, sampleDir, mipInt + 1.0 );
			return vec4( mix( color0, color1, mipF ), 1.0 );
		}
	}
#endif`,SS=`vec3 transformedNormal = objectNormal;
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
	#ifdef FLIP_SIDED
		transformedTangent = - transformedTangent;
	#endif
#endif`,bS=`#ifdef USE_DISPLACEMENTMAP
	uniform sampler2D displacementMap;
	uniform float displacementScale;
	uniform float displacementBias;
#endif`,wS=`#ifdef USE_DISPLACEMENTMAP
	transformed += normalize( objectNormal ) * ( texture2D( displacementMap, vDisplacementMapUv ).x * displacementScale + displacementBias );
#endif`,TS=`#ifdef USE_EMISSIVEMAP
	vec4 emissiveColor = texture2D( emissiveMap, vEmissiveMapUv );
	#ifdef DECODE_VIDEO_TEXTURE_EMISSIVE
		emissiveColor = sRGBTransferEOTF( emissiveColor );
	#endif
	totalEmissiveRadiance *= emissiveColor.rgb;
#endif`,ES=`#ifdef USE_EMISSIVEMAP
	uniform sampler2D emissiveMap;
#endif`,AS="gl_FragColor = linearToOutputTexel( gl_FragColor );",CS=`vec4 LinearTransferOETF( in vec4 value ) {
	return value;
}
vec4 sRGBTransferEOTF( in vec4 value ) {
	return vec4( mix( pow( value.rgb * 0.9478672986 + vec3( 0.0521327014 ), vec3( 2.4 ) ), value.rgb * 0.0773993808, vec3( lessThanEqual( value.rgb, vec3( 0.04045 ) ) ) ), value.a );
}
vec4 sRGBTransferOETF( in vec4 value ) {
	return vec4( mix( pow( value.rgb, vec3( 0.41666 ) ) * 1.055 - vec3( 0.055 ), value.rgb * 12.92, vec3( lessThanEqual( value.rgb, vec3( 0.0031308 ) ) ) ), value.a );
}`,RS=`#ifdef USE_ENVMAP
	#ifdef ENV_WORLDPOS
		vec3 cameraToFrag;
		if ( isOrthographic ) {
			cameraToFrag = normalize( vec3( - viewMatrix[ 0 ][ 2 ], - viewMatrix[ 1 ][ 2 ], - viewMatrix[ 2 ][ 2 ] ) );
		} else {
			cameraToFrag = normalize( vWorldPosition - cameraPosition );
		}
		vec3 worldNormal = inverseTransformDirection( normal, viewMatrix );
		#ifdef ENVMAP_MODE_REFLECTION
			vec3 reflectVec = reflect( cameraToFrag, worldNormal );
		#else
			vec3 reflectVec = refract( cameraToFrag, worldNormal, refractionRatio );
		#endif
	#else
		vec3 reflectVec = vReflect;
	#endif
	#ifdef ENVMAP_TYPE_CUBE
		vec4 envColor = textureCube( envMap, envMapRotation * vec3( flipEnvMap * reflectVec.x, reflectVec.yz ) );
	#else
		vec4 envColor = vec4( 0.0 );
	#endif
	#ifdef ENVMAP_BLENDING_MULTIPLY
		outgoingLight = mix( outgoingLight, outgoingLight * envColor.xyz, specularStrength * reflectivity );
	#elif defined( ENVMAP_BLENDING_MIX )
		outgoingLight = mix( outgoingLight, envColor.xyz, specularStrength * reflectivity );
	#elif defined( ENVMAP_BLENDING_ADD )
		outgoingLight += envColor.xyz * specularStrength * reflectivity;
	#endif
#endif`,PS=`#ifdef USE_ENVMAP
	uniform float envMapIntensity;
	uniform float flipEnvMap;
	uniform mat3 envMapRotation;
	#ifdef ENVMAP_TYPE_CUBE
		uniform samplerCube envMap;
	#else
		uniform sampler2D envMap;
	#endif
	
#endif`,kS=`#ifdef USE_ENVMAP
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
#endif`,LS=`#ifdef USE_ENVMAP
	#if defined( USE_BUMPMAP ) || defined( USE_NORMALMAP ) || defined( PHONG ) || defined( LAMBERT )
		#define ENV_WORLDPOS
	#endif
	#ifdef ENV_WORLDPOS
		
		varying vec3 vWorldPosition;
	#else
		varying vec3 vReflect;
		uniform float refractionRatio;
	#endif
#endif`,IS=`#ifdef USE_ENVMAP
	#ifdef ENV_WORLDPOS
		vWorldPosition = worldPosition.xyz;
	#else
		vec3 cameraToVertex;
		if ( isOrthographic ) {
			cameraToVertex = normalize( vec3( - viewMatrix[ 0 ][ 2 ], - viewMatrix[ 1 ][ 2 ], - viewMatrix[ 2 ][ 2 ] ) );
		} else {
			cameraToVertex = normalize( worldPosition.xyz - cameraPosition );
		}
		vec3 worldNormal = inverseTransformDirection( transformedNormal, viewMatrix );
		#ifdef ENVMAP_MODE_REFLECTION
			vReflect = reflect( cameraToVertex, worldNormal );
		#else
			vReflect = refract( cameraToVertex, worldNormal, refractionRatio );
		#endif
	#endif
#endif`,DS=`#ifdef USE_FOG
	vFogDepth = - mvPosition.z;
#endif`,NS=`#ifdef USE_FOG
	varying float vFogDepth;
#endif`,FS=`#ifdef USE_FOG
	#ifdef FOG_EXP2
		float fogFactor = 1.0 - exp( - fogDensity * fogDensity * vFogDepth * vFogDepth );
	#else
		float fogFactor = smoothstep( fogNear, fogFar, vFogDepth );
	#endif
	gl_FragColor.rgb = mix( gl_FragColor.rgb, fogColor, fogFactor );
#endif`,US=`#ifdef USE_FOG
	uniform vec3 fogColor;
	varying float vFogDepth;
	#ifdef FOG_EXP2
		uniform float fogDensity;
	#else
		uniform float fogNear;
		uniform float fogFar;
	#endif
#endif`,BS=`#ifdef USE_GRADIENTMAP
	uniform sampler2D gradientMap;
#endif
vec3 getGradientIrradiance( vec3 normal, vec3 lightDirection ) {
	float dotNL = dot( normal, lightDirection );
	vec2 coord = vec2( dotNL * 0.5 + 0.5, 0.0 );
	#ifdef USE_GRADIENTMAP
		return vec3( texture2D( gradientMap, coord ).r );
	#else
		vec2 fw = fwidth( coord ) * 0.5;
		return mix( vec3( 0.7 ), vec3( 1.0 ), smoothstep( 0.7 - fw.x, 0.7 + fw.x, coord.x ) );
	#endif
}`,OS=`#ifdef USE_LIGHTMAP
	uniform sampler2D lightMap;
	uniform float lightMapIntensity;
#endif`,HS=`LambertMaterial material;
material.diffuseColor = diffuseColor.rgb;
material.specularStrength = specularStrength;`,zS=`varying vec3 vViewPosition;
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
#define RE_IndirectDiffuse		RE_IndirectDiffuse_Lambert`,WS=`uniform bool receiveShadow;
uniform vec3 ambientLightColor;
#if defined( USE_LIGHT_PROBES )
	uniform vec3 lightProbe[ 9 ];
#endif
vec3 shGetIrradianceAt( in vec3 normal, in vec3 shCoefficients[ 9 ] ) {
	float x = normal.x, y = normal.y, z = normal.z;
	vec3 result = shCoefficients[ 0 ] * 0.886227;
	result += shCoefficients[ 1 ] * 2.0 * 0.511664 * y;
	result += shCoefficients[ 2 ] * 2.0 * 0.511664 * z;
	result += shCoefficients[ 3 ] * 2.0 * 0.511664 * x;
	result += shCoefficients[ 4 ] * 2.0 * 0.429043 * x * y;
	result += shCoefficients[ 5 ] * 2.0 * 0.429043 * y * z;
	result += shCoefficients[ 6 ] * ( 0.743125 * z * z - 0.247708 );
	result += shCoefficients[ 7 ] * 2.0 * 0.429043 * x * z;
	result += shCoefficients[ 8 ] * 0.429043 * ( x * x - y * y );
	return result;
}
vec3 getLightProbeIrradiance( const in vec3 lightProbe[ 9 ], const in vec3 normal ) {
	vec3 worldNormal = inverseTransformDirection( normal, viewMatrix );
	vec3 irradiance = shGetIrradianceAt( worldNormal, lightProbe );
	return irradiance;
}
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
#endif`,GS=`#ifdef USE_ENVMAP
	vec3 getIBLIrradiance( const in vec3 normal ) {
		#ifdef ENVMAP_TYPE_CUBE_UV
			vec3 worldNormal = inverseTransformDirection( normal, viewMatrix );
			vec4 envMapColor = textureCubeUV( envMap, envMapRotation * worldNormal, 1.0 );
			return PI * envMapColor.rgb * envMapIntensity;
		#else
			return vec3( 0.0 );
		#endif
	}
	vec3 getIBLRadiance( const in vec3 viewDir, const in vec3 normal, const in float roughness ) {
		#ifdef ENVMAP_TYPE_CUBE_UV
			vec3 reflectVec = reflect( - viewDir, normal );
			reflectVec = normalize( mix( reflectVec, normal, roughness * roughness) );
			reflectVec = inverseTransformDirection( reflectVec, viewMatrix );
			vec4 envMapColor = textureCubeUV( envMap, envMapRotation * reflectVec, roughness );
			return envMapColor.rgb * envMapIntensity;
		#else
			return vec3( 0.0 );
		#endif
	}
	#ifdef USE_ANISOTROPY
		vec3 getIBLAnisotropyRadiance( const in vec3 viewDir, const in vec3 normal, const in float roughness, const in vec3 bitangent, const in float anisotropy ) {
			#ifdef ENVMAP_TYPE_CUBE_UV
				vec3 bentNormal = cross( bitangent, viewDir );
				bentNormal = normalize( cross( bentNormal, bitangent ) );
				bentNormal = normalize( mix( bentNormal, normal, pow2( pow2( 1.0 - anisotropy * ( 1.0 - roughness ) ) ) ) );
				return getIBLRadiance( viewDir, bentNormal, roughness );
			#else
				return vec3( 0.0 );
			#endif
		}
	#endif
#endif`,VS=`ToonMaterial material;
material.diffuseColor = diffuseColor.rgb;`,XS=`varying vec3 vViewPosition;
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
#define RE_IndirectDiffuse		RE_IndirectDiffuse_Toon`,YS=`BlinnPhongMaterial material;
material.diffuseColor = diffuseColor.rgb;
material.specularColor = specular;
material.specularShininess = shininess;
material.specularStrength = specularStrength;`,$S=`varying vec3 vViewPosition;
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
#define RE_IndirectDiffuse		RE_IndirectDiffuse_BlinnPhong`,qS=`PhysicalMaterial material;
material.diffuseColor = diffuseColor.rgb * ( 1.0 - metalnessFactor );
vec3 dxy = max( abs( dFdx( nonPerturbedNormal ) ), abs( dFdy( nonPerturbedNormal ) ) );
float geometryRoughness = max( max( dxy.x, dxy.y ), dxy.z );
material.roughness = max( roughnessFactor, 0.0525 );material.roughness += geometryRoughness;
material.roughness = min( material.roughness, 1.0 );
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
	material.specularColor = mix( min( pow2( ( material.ior - 1.0 ) / ( material.ior + 1.0 ) ) * specularColorFactor, vec3( 1.0 ) ) * specularIntensityFactor, diffuseColor.rgb, metalnessFactor );
#else
	material.specularColor = mix( vec3( 0.04 ), diffuseColor.rgb, metalnessFactor );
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
	material.clearcoat = saturate( material.clearcoat );	material.clearcoatRoughness = max( material.clearcoatRoughness, 0.0525 );
	material.clearcoatRoughness += geometryRoughness;
	material.clearcoatRoughness = min( material.clearcoatRoughness, 1.0 );
#endif
#ifdef USE_DISPERSION
	material.dispersion = dispersion;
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
	material.sheenRoughness = clamp( sheenRoughness, 0.07, 1.0 );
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
#endif`,jS=`struct PhysicalMaterial {
	vec3 diffuseColor;
	float roughness;
	vec3 specularColor;
	float specularF90;
	float dispersion;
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
		vec3 iridescenceF0;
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
		float v = 0.5 / ( gv + gl );
		return saturate(v);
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
		float roughness = material.clearcoatRoughness;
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
	vec3 f0 = material.specularColor;
	float f90 = material.specularF90;
	float roughness = material.roughness;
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
		float V = V_GGX_SmithCorrelated_Anisotropic( material.alphaT, alpha, dotTV, dotBV, dotTL, dotBL, dotNV, dotNL );
		float D = D_GGX_Anisotropic( material.alphaT, alpha, dotNH, dotTH, dotBH );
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
	mat3 mat = mInv * transposeMat3( mat3( T1, T2, N ) );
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
	float a = roughness < 0.25 ? -339.2 * r2 + 161.4 * roughness - 25.9 : -8.48 * r2 + 14.3 * roughness - 9.95;
	float b = roughness < 0.25 ? 44.0 * r2 - 23.7 * roughness + 3.26 : 1.97 * r2 - 3.27 * roughness + 0.72;
	float DG = exp( a * dotNV + b ) + ( roughness < 0.25 ? 0.0 : 0.1 * ( roughness - 0.25 ) );
	return saturate( DG * RECIPROCAL_PI );
}
vec2 DFGApprox( const in vec3 normal, const in vec3 viewDir, const in float roughness ) {
	float dotNV = saturate( dot( normal, viewDir ) );
	const vec4 c0 = vec4( - 1, - 0.0275, - 0.572, 0.022 );
	const vec4 c1 = vec4( 1, 0.0425, 1.04, - 0.04 );
	vec4 r = roughness * c0 + c1;
	float a004 = min( r.x * r.x, exp2( - 9.28 * dotNV ) ) * r.x + r.y;
	vec2 fab = vec2( - 1.04, 1.04 ) * a004 + r.zw;
	return fab;
}
vec3 EnvironmentBRDF( const in vec3 normal, const in vec3 viewDir, const in vec3 specularColor, const in float specularF90, const in float roughness ) {
	vec2 fab = DFGApprox( normal, viewDir, roughness );
	return specularColor * fab.x + specularF90 * fab.y;
}
#ifdef USE_IRIDESCENCE
void computeMultiscatteringIridescence( const in vec3 normal, const in vec3 viewDir, const in vec3 specularColor, const in float specularF90, const in float iridescence, const in vec3 iridescenceF0, const in float roughness, inout vec3 singleScatter, inout vec3 multiScatter ) {
#else
void computeMultiscattering( const in vec3 normal, const in vec3 viewDir, const in vec3 specularColor, const in float specularF90, const in float roughness, inout vec3 singleScatter, inout vec3 multiScatter ) {
#endif
	vec2 fab = DFGApprox( normal, viewDir, roughness );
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
		vec4 t1 = texture2D( ltc_1, uv );
		vec4 t2 = texture2D( ltc_2, uv );
		mat3 mInv = mat3(
			vec3( t1.x, 0, t1.y ),
			vec3(    0, 1,    0 ),
			vec3( t1.z, 0, t1.w )
		);
		vec3 fresnel = ( material.specularColor * t2.x + ( vec3( 1.0 ) - material.specularColor ) * t2.y );
		reflectedLight.directSpecular += lightColor * fresnel * LTC_Evaluate( normal, viewDir, position, mInv, rectCoords );
		reflectedLight.directDiffuse += lightColor * material.diffuseColor * LTC_Evaluate( normal, viewDir, position, mat3( 1.0 ), rectCoords );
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
	#endif
	reflectedLight.directSpecular += irradiance * BRDF_GGX( directLight.direction, geometryViewDir, geometryNormal, material );
	reflectedLight.directDiffuse += irradiance * BRDF_Lambert( material.diffuseColor );
}
void RE_IndirectDiffuse_Physical( const in vec3 irradiance, const in vec3 geometryPosition, const in vec3 geometryNormal, const in vec3 geometryViewDir, const in vec3 geometryClearcoatNormal, const in PhysicalMaterial material, inout ReflectedLight reflectedLight ) {
	reflectedLight.indirectDiffuse += irradiance * BRDF_Lambert( material.diffuseColor );
}
void RE_IndirectSpecular_Physical( const in vec3 radiance, const in vec3 irradiance, const in vec3 clearcoatRadiance, const in vec3 geometryPosition, const in vec3 geometryNormal, const in vec3 geometryViewDir, const in vec3 geometryClearcoatNormal, const in PhysicalMaterial material, inout ReflectedLight reflectedLight) {
	#ifdef USE_CLEARCOAT
		clearcoatSpecularIndirect += clearcoatRadiance * EnvironmentBRDF( geometryClearcoatNormal, geometryViewDir, material.clearcoatF0, material.clearcoatF90, material.clearcoatRoughness );
	#endif
	#ifdef USE_SHEEN
		sheenSpecularIndirect += irradiance * material.sheenColor * IBLSheenBRDF( geometryNormal, geometryViewDir, material.sheenRoughness );
	#endif
	vec3 singleScattering = vec3( 0.0 );
	vec3 multiScattering = vec3( 0.0 );
	vec3 cosineWeightedIrradiance = irradiance * RECIPROCAL_PI;
	#ifdef USE_IRIDESCENCE
		computeMultiscatteringIridescence( geometryNormal, geometryViewDir, material.specularColor, material.specularF90, material.iridescence, material.iridescenceFresnel, material.roughness, singleScattering, multiScattering );
	#else
		computeMultiscattering( geometryNormal, geometryViewDir, material.specularColor, material.specularF90, material.roughness, singleScattering, multiScattering );
	#endif
	vec3 totalScattering = singleScattering + multiScattering;
	vec3 diffuse = material.diffuseColor * ( 1.0 - max( max( totalScattering.r, totalScattering.g ), totalScattering.b ) );
	reflectedLight.indirectSpecular += radiance * singleScattering;
	reflectedLight.indirectSpecular += multiScattering * cosineWeightedIrradiance;
	reflectedLight.indirectDiffuse += diffuse * cosineWeightedIrradiance;
}
#define RE_Direct				RE_Direct_Physical
#define RE_Direct_RectArea		RE_Direct_RectArea_Physical
#define RE_IndirectDiffuse		RE_IndirectDiffuse_Physical
#define RE_IndirectSpecular		RE_IndirectSpecular_Physical
float computeSpecularOcclusion( const in float dotNV, const in float ambientOcclusion, const in float roughness ) {
	return saturate( pow( dotNV + ambientOcclusion, exp2( - 16.0 * roughness - 1.0 ) ) - 1.0 + ambientOcclusion );
}`,KS=`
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
		material.iridescenceFresnel = evalIridescence( 1.0, material.iridescenceIOR, dotNVi, material.iridescenceThickness, material.specularColor );
		material.iridescenceF0 = Schlick_to_F0( material.iridescenceFresnel, 1.0, dotNVi );
	}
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
		#if defined( USE_SHADOWMAP ) && ( UNROLLED_LOOP_INDEX < NUM_POINT_LIGHT_SHADOWS )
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
	vec3 iblIrradiance = vec3( 0.0 );
	vec3 irradiance = getAmbientLightIrradiance( ambientLightColor );
	#if defined( USE_LIGHT_PROBES )
		irradiance += getLightProbeIrradiance( lightProbe, geometryNormal );
	#endif
	#if ( NUM_HEMI_LIGHTS > 0 )
		#pragma unroll_loop_start
		for ( int i = 0; i < NUM_HEMI_LIGHTS; i ++ ) {
			irradiance += getHemisphereLightIrradiance( hemisphereLights[ i ], geometryNormal );
		}
		#pragma unroll_loop_end
	#endif
#endif
#if defined( RE_IndirectSpecular )
	vec3 radiance = vec3( 0.0 );
	vec3 clearcoatRadiance = vec3( 0.0 );
#endif`,ZS=`#if defined( RE_IndirectDiffuse )
	#ifdef USE_LIGHTMAP
		vec4 lightMapTexel = texture2D( lightMap, vLightMapUv );
		vec3 lightMapIrradiance = lightMapTexel.rgb * lightMapIntensity;
		irradiance += lightMapIrradiance;
	#endif
	#if defined( USE_ENVMAP ) && defined( STANDARD ) && defined( ENVMAP_TYPE_CUBE_UV )
		iblIrradiance += getIBLIrradiance( geometryNormal );
	#endif
#endif
#if defined( USE_ENVMAP ) && defined( RE_IndirectSpecular )
	#ifdef USE_ANISOTROPY
		radiance += getIBLAnisotropyRadiance( geometryViewDir, geometryNormal, material.roughness, material.anisotropyB, material.anisotropy );
	#else
		radiance += getIBLRadiance( geometryViewDir, geometryNormal, material.roughness );
	#endif
	#ifdef USE_CLEARCOAT
		clearcoatRadiance += getIBLRadiance( geometryViewDir, geometryClearcoatNormal, material.clearcoatRoughness );
	#endif
#endif`,JS=`#if defined( RE_IndirectDiffuse )
	RE_IndirectDiffuse( irradiance, geometryPosition, geometryNormal, geometryViewDir, geometryClearcoatNormal, material, reflectedLight );
#endif
#if defined( RE_IndirectSpecular )
	RE_IndirectSpecular( radiance, iblIrradiance, clearcoatRadiance, geometryPosition, geometryNormal, geometryViewDir, geometryClearcoatNormal, material, reflectedLight );
#endif`,QS=`#if defined( USE_LOGDEPTHBUF )
	gl_FragDepth = vIsPerspective == 0.0 ? gl_FragCoord.z : log2( vFragDepth ) * logDepthBufFC * 0.5;
#endif`,eb=`#if defined( USE_LOGDEPTHBUF )
	uniform float logDepthBufFC;
	varying float vFragDepth;
	varying float vIsPerspective;
#endif`,tb=`#ifdef USE_LOGDEPTHBUF
	varying float vFragDepth;
	varying float vIsPerspective;
#endif`,nb=`#ifdef USE_LOGDEPTHBUF
	vFragDepth = 1.0 + gl_Position.w;
	vIsPerspective = float( isPerspectiveMatrix( projectionMatrix ) );
#endif`,ib=`#ifdef USE_MAP
	vec4 sampledDiffuseColor = texture2D( map, vMapUv );
	#ifdef DECODE_VIDEO_TEXTURE
		sampledDiffuseColor = sRGBTransferEOTF( sampledDiffuseColor );
	#endif
	diffuseColor *= sampledDiffuseColor;
#endif`,rb=`#ifdef USE_MAP
	uniform sampler2D map;
#endif`,sb=`#if defined( USE_MAP ) || defined( USE_ALPHAMAP )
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
#endif`,ob=`#if defined( USE_POINTS_UV )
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
#endif`,ab=`float metalnessFactor = metalness;
#ifdef USE_METALNESSMAP
	vec4 texelMetalness = texture2D( metalnessMap, vMetalnessMapUv );
	metalnessFactor *= texelMetalness.b;
#endif`,lb=`#ifdef USE_METALNESSMAP
	uniform sampler2D metalnessMap;
#endif`,cb=`#ifdef USE_INSTANCING_MORPH
	float morphTargetInfluences[ MORPHTARGETS_COUNT ];
	float morphTargetBaseInfluence = texelFetch( morphTexture, ivec2( 0, gl_InstanceID ), 0 ).r;
	for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {
		morphTargetInfluences[i] =  texelFetch( morphTexture, ivec2( i + 1, gl_InstanceID ), 0 ).r;
	}
#endif`,ub=`#if defined( USE_MORPHCOLORS )
	vColor *= morphTargetBaseInfluence;
	for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {
		#if defined( USE_COLOR_ALPHA )
			if ( morphTargetInfluences[ i ] != 0.0 ) vColor += getMorph( gl_VertexID, i, 2 ) * morphTargetInfluences[ i ];
		#elif defined( USE_COLOR )
			if ( morphTargetInfluences[ i ] != 0.0 ) vColor += getMorph( gl_VertexID, i, 2 ).rgb * morphTargetInfluences[ i ];
		#endif
	}
#endif`,hb=`#ifdef USE_MORPHNORMALS
	objectNormal *= morphTargetBaseInfluence;
	for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {
		if ( morphTargetInfluences[ i ] != 0.0 ) objectNormal += getMorph( gl_VertexID, i, 1 ).xyz * morphTargetInfluences[ i ];
	}
#endif`,db=`#ifdef USE_MORPHTARGETS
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
#endif`,fb=`#ifdef USE_MORPHTARGETS
	transformed *= morphTargetBaseInfluence;
	for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {
		if ( morphTargetInfluences[ i ] != 0.0 ) transformed += getMorph( gl_VertexID, i, 0 ).xyz * morphTargetInfluences[ i ];
	}
#endif`,pb=`float faceDirection = gl_FrontFacing ? 1.0 : - 1.0;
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
	#if defined( DOUBLE_SIDED ) && ! defined( FLAT_SHADED )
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
	#if defined( DOUBLE_SIDED ) && ! defined( FLAT_SHADED )
		tbn2[0] *= faceDirection;
		tbn2[1] *= faceDirection;
	#endif
#endif
vec3 nonPerturbedNormal = normal;`,mb=`#ifdef USE_NORMALMAP_OBJECTSPACE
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
	mapN.xy *= normalScale;
	normal = normalize( tbn * mapN );
#elif defined( USE_BUMPMAP )
	normal = perturbNormalArb( - vViewPosition, normal, dHdxy_fwd(), faceDirection );
#endif`,gb=`#ifndef FLAT_SHADED
	varying vec3 vNormal;
	#ifdef USE_TANGENT
		varying vec3 vTangent;
		varying vec3 vBitangent;
	#endif
#endif`,vb=`#ifndef FLAT_SHADED
	varying vec3 vNormal;
	#ifdef USE_TANGENT
		varying vec3 vTangent;
		varying vec3 vBitangent;
	#endif
#endif`,_b=`#ifndef FLAT_SHADED
	vNormal = normalize( transformedNormal );
	#ifdef USE_TANGENT
		vTangent = normalize( transformedTangent );
		vBitangent = normalize( cross( vNormal, vTangent ) * tangent.w );
	#endif
#endif`,xb=`#ifdef USE_NORMALMAP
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
#endif`,yb=`#ifdef USE_CLEARCOAT
	vec3 clearcoatNormal = nonPerturbedNormal;
#endif`,Mb=`#ifdef USE_CLEARCOAT_NORMALMAP
	vec3 clearcoatMapN = texture2D( clearcoatNormalMap, vClearcoatNormalMapUv ).xyz * 2.0 - 1.0;
	clearcoatMapN.xy *= clearcoatNormalScale;
	clearcoatNormal = normalize( tbn2 * clearcoatMapN );
#endif`,Sb=`#ifdef USE_CLEARCOATMAP
	uniform sampler2D clearcoatMap;
#endif
#ifdef USE_CLEARCOAT_NORMALMAP
	uniform sampler2D clearcoatNormalMap;
	uniform vec2 clearcoatNormalScale;
#endif
#ifdef USE_CLEARCOAT_ROUGHNESSMAP
	uniform sampler2D clearcoatRoughnessMap;
#endif`,bb=`#ifdef USE_IRIDESCENCEMAP
	uniform sampler2D iridescenceMap;
#endif
#ifdef USE_IRIDESCENCE_THICKNESSMAP
	uniform sampler2D iridescenceThicknessMap;
#endif`,wb=`#ifdef OPAQUE
diffuseColor.a = 1.0;
#endif
#ifdef USE_TRANSMISSION
diffuseColor.a *= material.transmissionAlpha;
#endif
gl_FragColor = vec4( outgoingLight, diffuseColor.a );`,Tb=`vec3 packNormalToRGB( const in vec3 normal ) {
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
	return depth * ( near - far ) - near;
}
float viewZToPerspectiveDepth( const in float viewZ, const in float near, const in float far ) {
	return ( ( near + viewZ ) * far ) / ( ( far - near ) * viewZ );
}
float perspectiveDepthToViewZ( const in float depth, const in float near, const in float far ) {
	return ( near * far ) / ( ( far - near ) * depth - far );
}`,Eb=`#ifdef PREMULTIPLIED_ALPHA
	gl_FragColor.rgb *= gl_FragColor.a;
#endif`,Ab=`vec4 mvPosition = vec4( transformed, 1.0 );
#ifdef USE_BATCHING
	mvPosition = batchingMatrix * mvPosition;
#endif
#ifdef USE_INSTANCING
	mvPosition = instanceMatrix * mvPosition;
#endif
mvPosition = modelViewMatrix * mvPosition;
gl_Position = projectionMatrix * mvPosition;`,Cb=`#ifdef DITHERING
	gl_FragColor.rgb = dithering( gl_FragColor.rgb );
#endif`,Rb=`#ifdef DITHERING
	vec3 dithering( vec3 color ) {
		float grid_position = rand( gl_FragCoord.xy );
		vec3 dither_shift_RGB = vec3( 0.25 / 255.0, -0.25 / 255.0, 0.25 / 255.0 );
		dither_shift_RGB = mix( 2.0 * dither_shift_RGB, -2.0 * dither_shift_RGB, grid_position );
		return color + dither_shift_RGB;
	}
#endif`,Pb=`float roughnessFactor = roughness;
#ifdef USE_ROUGHNESSMAP
	vec4 texelRoughness = texture2D( roughnessMap, vRoughnessMapUv );
	roughnessFactor *= texelRoughness.g;
#endif`,kb=`#ifdef USE_ROUGHNESSMAP
	uniform sampler2D roughnessMap;
#endif`,Lb=`#if NUM_SPOT_LIGHT_COORDS > 0
	varying vec4 vSpotLightCoord[ NUM_SPOT_LIGHT_COORDS ];
#endif
#if NUM_SPOT_LIGHT_MAPS > 0
	uniform sampler2D spotLightMap[ NUM_SPOT_LIGHT_MAPS ];
#endif
#ifdef USE_SHADOWMAP
	#if NUM_DIR_LIGHT_SHADOWS > 0
		uniform sampler2D directionalShadowMap[ NUM_DIR_LIGHT_SHADOWS ];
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
		uniform sampler2D spotShadowMap[ NUM_SPOT_LIGHT_SHADOWS ];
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
		uniform sampler2D pointShadowMap[ NUM_POINT_LIGHT_SHADOWS ];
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
	float texture2DCompare( sampler2D depths, vec2 uv, float compare ) {
		return step( compare, unpackRGBAToDepth( texture2D( depths, uv ) ) );
	}
	vec2 texture2DDistribution( sampler2D shadow, vec2 uv ) {
		return unpackRGBATo2Half( texture2D( shadow, uv ) );
	}
	float VSMShadow (sampler2D shadow, vec2 uv, float compare ){
		float occlusion = 1.0;
		vec2 distribution = texture2DDistribution( shadow, uv );
		float hard_shadow = step( compare , distribution.x );
		if (hard_shadow != 1.0 ) {
			float distance = compare - distribution.x ;
			float variance = max( 0.00000, distribution.y * distribution.y );
			float softness_probability = variance / (variance + distance * distance );			softness_probability = clamp( ( softness_probability - 0.3 ) / ( 0.95 - 0.3 ), 0.0, 1.0 );			occlusion = clamp( max( hard_shadow, softness_probability ), 0.0, 1.0 );
		}
		return occlusion;
	}
	float getShadow( sampler2D shadowMap, vec2 shadowMapSize, float shadowIntensity, float shadowBias, float shadowRadius, vec4 shadowCoord ) {
		float shadow = 1.0;
		shadowCoord.xyz /= shadowCoord.w;
		shadowCoord.z += shadowBias;
		bool inFrustum = shadowCoord.x >= 0.0 && shadowCoord.x <= 1.0 && shadowCoord.y >= 0.0 && shadowCoord.y <= 1.0;
		bool frustumTest = inFrustum && shadowCoord.z <= 1.0;
		if ( frustumTest ) {
		#if defined( SHADOWMAP_TYPE_PCF )
			vec2 texelSize = vec2( 1.0 ) / shadowMapSize;
			float dx0 = - texelSize.x * shadowRadius;
			float dy0 = - texelSize.y * shadowRadius;
			float dx1 = + texelSize.x * shadowRadius;
			float dy1 = + texelSize.y * shadowRadius;
			float dx2 = dx0 / 2.0;
			float dy2 = dy0 / 2.0;
			float dx3 = dx1 / 2.0;
			float dy3 = dy1 / 2.0;
			shadow = (
				texture2DCompare( shadowMap, shadowCoord.xy + vec2( dx0, dy0 ), shadowCoord.z ) +
				texture2DCompare( shadowMap, shadowCoord.xy + vec2( 0.0, dy0 ), shadowCoord.z ) +
				texture2DCompare( shadowMap, shadowCoord.xy + vec2( dx1, dy0 ), shadowCoord.z ) +
				texture2DCompare( shadowMap, shadowCoord.xy + vec2( dx2, dy2 ), shadowCoord.z ) +
				texture2DCompare( shadowMap, shadowCoord.xy + vec2( 0.0, dy2 ), shadowCoord.z ) +
				texture2DCompare( shadowMap, shadowCoord.xy + vec2( dx3, dy2 ), shadowCoord.z ) +
				texture2DCompare( shadowMap, shadowCoord.xy + vec2( dx0, 0.0 ), shadowCoord.z ) +
				texture2DCompare( shadowMap, shadowCoord.xy + vec2( dx2, 0.0 ), shadowCoord.z ) +
				texture2DCompare( shadowMap, shadowCoord.xy, shadowCoord.z ) +
				texture2DCompare( shadowMap, shadowCoord.xy + vec2( dx3, 0.0 ), shadowCoord.z ) +
				texture2DCompare( shadowMap, shadowCoord.xy + vec2( dx1, 0.0 ), shadowCoord.z ) +
				texture2DCompare( shadowMap, shadowCoord.xy + vec2( dx2, dy3 ), shadowCoord.z ) +
				texture2DCompare( shadowMap, shadowCoord.xy + vec2( 0.0, dy3 ), shadowCoord.z ) +
				texture2DCompare( shadowMap, shadowCoord.xy + vec2( dx3, dy3 ), shadowCoord.z ) +
				texture2DCompare( shadowMap, shadowCoord.xy + vec2( dx0, dy1 ), shadowCoord.z ) +
				texture2DCompare( shadowMap, shadowCoord.xy + vec2( 0.0, dy1 ), shadowCoord.z ) +
				texture2DCompare( shadowMap, shadowCoord.xy + vec2( dx1, dy1 ), shadowCoord.z )
			) * ( 1.0 / 17.0 );
		#elif defined( SHADOWMAP_TYPE_PCF_SOFT )
			vec2 texelSize = vec2( 1.0 ) / shadowMapSize;
			float dx = texelSize.x;
			float dy = texelSize.y;
			vec2 uv = shadowCoord.xy;
			vec2 f = fract( uv * shadowMapSize + 0.5 );
			uv -= f * texelSize;
			shadow = (
				texture2DCompare( shadowMap, uv, shadowCoord.z ) +
				texture2DCompare( shadowMap, uv + vec2( dx, 0.0 ), shadowCoord.z ) +
				texture2DCompare( shadowMap, uv + vec2( 0.0, dy ), shadowCoord.z ) +
				texture2DCompare( shadowMap, uv + texelSize, shadowCoord.z ) +
				mix( texture2DCompare( shadowMap, uv + vec2( -dx, 0.0 ), shadowCoord.z ),
					 texture2DCompare( shadowMap, uv + vec2( 2.0 * dx, 0.0 ), shadowCoord.z ),
					 f.x ) +
				mix( texture2DCompare( shadowMap, uv + vec2( -dx, dy ), shadowCoord.z ),
					 texture2DCompare( shadowMap, uv + vec2( 2.0 * dx, dy ), shadowCoord.z ),
					 f.x ) +
				mix( texture2DCompare( shadowMap, uv + vec2( 0.0, -dy ), shadowCoord.z ),
					 texture2DCompare( shadowMap, uv + vec2( 0.0, 2.0 * dy ), shadowCoord.z ),
					 f.y ) +
				mix( texture2DCompare( shadowMap, uv + vec2( dx, -dy ), shadowCoord.z ),
					 texture2DCompare( shadowMap, uv + vec2( dx, 2.0 * dy ), shadowCoord.z ),
					 f.y ) +
				mix( mix( texture2DCompare( shadowMap, uv + vec2( -dx, -dy ), shadowCoord.z ),
						  texture2DCompare( shadowMap, uv + vec2( 2.0 * dx, -dy ), shadowCoord.z ),
						  f.x ),
					 mix( texture2DCompare( shadowMap, uv + vec2( -dx, 2.0 * dy ), shadowCoord.z ),
						  texture2DCompare( shadowMap, uv + vec2( 2.0 * dx, 2.0 * dy ), shadowCoord.z ),
						  f.x ),
					 f.y )
			) * ( 1.0 / 9.0 );
		#elif defined( SHADOWMAP_TYPE_VSM )
			shadow = VSMShadow( shadowMap, shadowCoord.xy, shadowCoord.z );
		#else
			shadow = texture2DCompare( shadowMap, shadowCoord.xy, shadowCoord.z );
		#endif
		}
		return mix( 1.0, shadow, shadowIntensity );
	}
	vec2 cubeToUV( vec3 v, float texelSizeY ) {
		vec3 absV = abs( v );
		float scaleToCube = 1.0 / max( absV.x, max( absV.y, absV.z ) );
		absV *= scaleToCube;
		v *= scaleToCube * ( 1.0 - 2.0 * texelSizeY );
		vec2 planar = v.xy;
		float almostATexel = 1.5 * texelSizeY;
		float almostOne = 1.0 - almostATexel;
		if ( absV.z >= almostOne ) {
			if ( v.z > 0.0 )
				planar.x = 4.0 - v.x;
		} else if ( absV.x >= almostOne ) {
			float signX = sign( v.x );
			planar.x = v.z * signX + 2.0 * signX;
		} else if ( absV.y >= almostOne ) {
			float signY = sign( v.y );
			planar.x = v.x + 2.0 * signY + 2.0;
			planar.y = v.z * signY - 2.0;
		}
		return vec2( 0.125, 0.25 ) * planar + vec2( 0.375, 0.75 );
	}
	float getPointShadow( sampler2D shadowMap, vec2 shadowMapSize, float shadowIntensity, float shadowBias, float shadowRadius, vec4 shadowCoord, float shadowCameraNear, float shadowCameraFar ) {
		float shadow = 1.0;
		vec3 lightToPosition = shadowCoord.xyz;
		
		float lightToPositionLength = length( lightToPosition );
		if ( lightToPositionLength - shadowCameraFar <= 0.0 && lightToPositionLength - shadowCameraNear >= 0.0 ) {
			float dp = ( lightToPositionLength - shadowCameraNear ) / ( shadowCameraFar - shadowCameraNear );			dp += shadowBias;
			vec3 bd3D = normalize( lightToPosition );
			vec2 texelSize = vec2( 1.0 ) / ( shadowMapSize * vec2( 4.0, 2.0 ) );
			#if defined( SHADOWMAP_TYPE_PCF ) || defined( SHADOWMAP_TYPE_PCF_SOFT ) || defined( SHADOWMAP_TYPE_VSM )
				vec2 offset = vec2( - 1, 1 ) * shadowRadius * texelSize.y;
				shadow = (
					texture2DCompare( shadowMap, cubeToUV( bd3D + offset.xyy, texelSize.y ), dp ) +
					texture2DCompare( shadowMap, cubeToUV( bd3D + offset.yyy, texelSize.y ), dp ) +
					texture2DCompare( shadowMap, cubeToUV( bd3D + offset.xyx, texelSize.y ), dp ) +
					texture2DCompare( shadowMap, cubeToUV( bd3D + offset.yyx, texelSize.y ), dp ) +
					texture2DCompare( shadowMap, cubeToUV( bd3D, texelSize.y ), dp ) +
					texture2DCompare( shadowMap, cubeToUV( bd3D + offset.xxy, texelSize.y ), dp ) +
					texture2DCompare( shadowMap, cubeToUV( bd3D + offset.yxy, texelSize.y ), dp ) +
					texture2DCompare( shadowMap, cubeToUV( bd3D + offset.xxx, texelSize.y ), dp ) +
					texture2DCompare( shadowMap, cubeToUV( bd3D + offset.yxx, texelSize.y ), dp )
				) * ( 1.0 / 9.0 );
			#else
				shadow = texture2DCompare( shadowMap, cubeToUV( bd3D, texelSize.y ), dp );
			#endif
		}
		return mix( 1.0, shadow, shadowIntensity );
	}
#endif`,Ib=`#if NUM_SPOT_LIGHT_COORDS > 0
	uniform mat4 spotLightMatrix[ NUM_SPOT_LIGHT_COORDS ];
	varying vec4 vSpotLightCoord[ NUM_SPOT_LIGHT_COORDS ];
#endif
#ifdef USE_SHADOWMAP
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
#endif`,Db=`#if ( defined( USE_SHADOWMAP ) && ( NUM_DIR_LIGHT_SHADOWS > 0 || NUM_POINT_LIGHT_SHADOWS > 0 ) ) || ( NUM_SPOT_LIGHT_COORDS > 0 )
	vec3 shadowWorldNormal = inverseTransformDirection( transformedNormal, viewMatrix );
	vec4 shadowWorldPosition;
#endif
#if defined( USE_SHADOWMAP )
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
#endif`,Nb=`float getShadowMask() {
	float shadow = 1.0;
	#ifdef USE_SHADOWMAP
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
	#if NUM_POINT_LIGHT_SHADOWS > 0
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
}`,Fb=`#ifdef USE_SKINNING
	mat4 boneMatX = getBoneMatrix( skinIndex.x );
	mat4 boneMatY = getBoneMatrix( skinIndex.y );
	mat4 boneMatZ = getBoneMatrix( skinIndex.z );
	mat4 boneMatW = getBoneMatrix( skinIndex.w );
#endif`,Ub=`#ifdef USE_SKINNING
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
#endif`,Bb=`#ifdef USE_SKINNING
	vec4 skinVertex = bindMatrix * vec4( transformed, 1.0 );
	vec4 skinned = vec4( 0.0 );
	skinned += boneMatX * skinVertex * skinWeight.x;
	skinned += boneMatY * skinVertex * skinWeight.y;
	skinned += boneMatZ * skinVertex * skinWeight.z;
	skinned += boneMatW * skinVertex * skinWeight.w;
	transformed = ( bindMatrixInverse * skinned ).xyz;
#endif`,Ob=`#ifdef USE_SKINNING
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
#endif`,Hb=`float specularStrength;
#ifdef USE_SPECULARMAP
	vec4 texelSpecular = texture2D( specularMap, vSpecularMapUv );
	specularStrength = texelSpecular.r;
#else
	specularStrength = 1.0;
#endif`,zb=`#ifdef USE_SPECULARMAP
	uniform sampler2D specularMap;
#endif`,Wb=`#if defined( TONE_MAPPING )
	gl_FragColor.rgb = toneMapping( gl_FragColor.rgb );
#endif`,Gb=`#ifndef saturate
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
vec3 CustomToneMapping( vec3 color ) { return color; }`,Vb=`#ifdef USE_TRANSMISSION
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
	vec3 n = inverseTransformDirection( normal, viewMatrix );
	vec4 transmitted = getIBLVolumeRefraction(
		n, v, material.roughness, material.diffuseColor, material.specularColor, material.specularF90,
		pos, modelMatrix, viewMatrix, projectionMatrix, material.dispersion, material.ior, material.thickness,
		material.attenuationColor, material.attenuationDistance );
	material.transmissionAlpha = mix( material.transmissionAlpha, transmitted.a, material.transmission );
	totalDiffuse = mix( totalDiffuse, transmitted.rgb, material.transmission );
#endif`,Xb=`#ifdef USE_TRANSMISSION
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
#endif`,Yb=`#if defined( USE_UV ) || defined( USE_ANISOTROPY )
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
#endif`,$b=`#if defined( USE_UV ) || defined( USE_ANISOTROPY )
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
#endif`,qb=`#if defined( USE_UV ) || defined( USE_ANISOTROPY )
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
#endif`,jb=`#if defined( USE_ENVMAP ) || defined( DISTANCE ) || defined ( USE_SHADOWMAP ) || defined ( USE_TRANSMISSION ) || NUM_SPOT_LIGHT_COORDS > 0
	vec4 worldPosition = vec4( transformed, 1.0 );
	#ifdef USE_BATCHING
		worldPosition = batchingMatrix * worldPosition;
	#endif
	#ifdef USE_INSTANCING
		worldPosition = instanceMatrix * worldPosition;
	#endif
	worldPosition = modelMatrix * worldPosition;
#endif`;const Kb=`varying vec2 vUv;
uniform mat3 uvTransform;
void main() {
	vUv = ( uvTransform * vec3( uv, 1 ) ).xy;
	gl_Position = vec4( position.xy, 1.0, 1.0 );
}`,Zb=`uniform sampler2D t2D;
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
}`,Jb=`varying vec3 vWorldDirection;
#include <common>
void main() {
	vWorldDirection = transformDirection( position, modelMatrix );
	#include <begin_vertex>
	#include <project_vertex>
	gl_Position.z = gl_Position.w;
}`,Qb=`#ifdef ENVMAP_TYPE_CUBE
	uniform samplerCube envMap;
#elif defined( ENVMAP_TYPE_CUBE_UV )
	uniform sampler2D envMap;
#endif
uniform float flipEnvMap;
uniform float backgroundBlurriness;
uniform float backgroundIntensity;
uniform mat3 backgroundRotation;
varying vec3 vWorldDirection;
#include <cube_uv_reflection_fragment>
void main() {
	#ifdef ENVMAP_TYPE_CUBE
		vec4 texColor = textureCube( envMap, backgroundRotation * vec3( flipEnvMap * vWorldDirection.x, vWorldDirection.yz ) );
	#elif defined( ENVMAP_TYPE_CUBE_UV )
		vec4 texColor = textureCubeUV( envMap, backgroundRotation * vWorldDirection, backgroundBlurriness );
	#else
		vec4 texColor = vec4( 0.0, 0.0, 0.0, 1.0 );
	#endif
	texColor.rgb *= backgroundIntensity;
	gl_FragColor = texColor;
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
}`,ew=`varying vec3 vWorldDirection;
#include <common>
void main() {
	vWorldDirection = transformDirection( position, modelMatrix );
	#include <begin_vertex>
	#include <project_vertex>
	gl_Position.z = gl_Position.w;
}`,tw=`uniform samplerCube tCube;
uniform float tFlip;
uniform float opacity;
varying vec3 vWorldDirection;
void main() {
	vec4 texColor = textureCube( tCube, vec3( tFlip * vWorldDirection.x, vWorldDirection.yz ) );
	gl_FragColor = texColor;
	gl_FragColor.a *= opacity;
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
}`,nw=`#include <common>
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
}`,iw=`#if DEPTH_PACKING == 3200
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
	float fragCoordZ = 0.5 * vHighPrecisionZW[0] / vHighPrecisionZW[1] + 0.5;
	#if DEPTH_PACKING == 3200
		gl_FragColor = vec4( vec3( 1.0 - fragCoordZ ), opacity );
	#elif DEPTH_PACKING == 3201
		gl_FragColor = packDepthToRGBA( fragCoordZ );
	#elif DEPTH_PACKING == 3202
		gl_FragColor = vec4( packDepthToRGB( fragCoordZ ), 1.0 );
	#elif DEPTH_PACKING == 3203
		gl_FragColor = vec4( packDepthToRG( fragCoordZ ), 0.0, 1.0 );
	#endif
}`,rw=`#define DISTANCE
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
}`,sw=`#define DISTANCE
uniform vec3 referencePosition;
uniform float nearDistance;
uniform float farDistance;
varying vec3 vWorldPosition;
#include <common>
#include <packing>
#include <uv_pars_fragment>
#include <map_pars_fragment>
#include <alphamap_pars_fragment>
#include <alphatest_pars_fragment>
#include <alphahash_pars_fragment>
#include <clipping_planes_pars_fragment>
void main () {
	vec4 diffuseColor = vec4( 1.0 );
	#include <clipping_planes_fragment>
	#include <map_fragment>
	#include <alphamap_fragment>
	#include <alphatest_fragment>
	#include <alphahash_fragment>
	float dist = length( vWorldPosition - referencePosition );
	dist = ( dist - nearDistance ) / ( farDistance - nearDistance );
	dist = saturate( dist );
	gl_FragColor = packDepthToRGBA( dist );
}`,ow=`varying vec3 vWorldDirection;
#include <common>
void main() {
	vWorldDirection = transformDirection( position, modelMatrix );
	#include <begin_vertex>
	#include <project_vertex>
}`,aw=`uniform sampler2D tEquirect;
varying vec3 vWorldDirection;
#include <common>
void main() {
	vec3 direction = normalize( vWorldDirection );
	vec2 sampleUV = equirectUv( direction );
	gl_FragColor = texture2D( tEquirect, sampleUV );
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
}`,lw=`uniform float scale;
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
}`,cw=`uniform vec3 diffuse;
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
}`,uw=`#include <common>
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
}`,hw=`uniform vec3 diffuse;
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
}`,dw=`#define LAMBERT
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
}`,fw=`#define LAMBERT
uniform vec3 diffuse;
uniform vec3 emissive;
uniform float opacity;
#include <common>
#include <packing>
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
}`,pw=`#define MATCAP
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
}`,mw=`#define MATCAP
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
}`,gw=`#define NORMAL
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
}`,vw=`#define NORMAL
uniform float opacity;
#if defined( FLAT_SHADED ) || defined( USE_BUMPMAP ) || defined( USE_NORMALMAP_TANGENTSPACE )
	varying vec3 vViewPosition;
#endif
#include <packing>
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
	gl_FragColor = vec4( packNormalToRGB( normal ), diffuseColor.a );
	#ifdef OPAQUE
		gl_FragColor.a = 1.0;
	#endif
}`,_w=`#define PHONG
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
}`,xw=`#define PHONG
uniform vec3 diffuse;
uniform vec3 emissive;
uniform vec3 specular;
uniform float shininess;
uniform float opacity;
#include <common>
#include <packing>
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
}`,yw=`#define STANDARD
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
}`,Mw=`#define STANDARD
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
#ifdef USE_DISPERSION
	uniform float dispersion;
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
#include <packing>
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
#include <cube_uv_reflection_fragment>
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
		float sheenEnergyComp = 1.0 - 0.157 * max3( material.sheenColor );
		outgoingLight = outgoingLight * sheenEnergyComp + sheenSpecularDirect + sheenSpecularIndirect;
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
}`,Sw=`#define TOON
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
}`,bw=`#define TOON
uniform vec3 diffuse;
uniform vec3 emissive;
uniform float opacity;
#include <common>
#include <packing>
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
}`,ww=`uniform float size;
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
}`,Tw=`uniform vec3 diffuse;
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
}`,Ew=`#include <common>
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
}`,Aw=`uniform vec3 color;
uniform float opacity;
#include <common>
#include <packing>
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
}`,Cw=`uniform float rotation;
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
}`,Rw=`uniform vec3 diffuse;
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
}`,Et={alphahash_fragment:ZM,alphahash_pars_fragment:JM,alphamap_fragment:QM,alphamap_pars_fragment:eS,alphatest_fragment:tS,alphatest_pars_fragment:nS,aomap_fragment:iS,aomap_pars_fragment:rS,batching_pars_vertex:sS,batching_vertex:oS,begin_vertex:aS,beginnormal_vertex:lS,bsdfs:cS,iridescence_fragment:uS,bumpmap_pars_fragment:hS,clipping_planes_fragment:dS,clipping_planes_pars_fragment:fS,clipping_planes_pars_vertex:pS,clipping_planes_vertex:mS,color_fragment:gS,color_pars_fragment:vS,color_pars_vertex:_S,color_vertex:xS,common:yS,cube_uv_reflection_fragment:MS,defaultnormal_vertex:SS,displacementmap_pars_vertex:bS,displacementmap_vertex:wS,emissivemap_fragment:TS,emissivemap_pars_fragment:ES,colorspace_fragment:AS,colorspace_pars_fragment:CS,envmap_fragment:RS,envmap_common_pars_fragment:PS,envmap_pars_fragment:kS,envmap_pars_vertex:LS,envmap_physical_pars_fragment:GS,envmap_vertex:IS,fog_vertex:DS,fog_pars_vertex:NS,fog_fragment:FS,fog_pars_fragment:US,gradientmap_pars_fragment:BS,lightmap_pars_fragment:OS,lights_lambert_fragment:HS,lights_lambert_pars_fragment:zS,lights_pars_begin:WS,lights_toon_fragment:VS,lights_toon_pars_fragment:XS,lights_phong_fragment:YS,lights_phong_pars_fragment:$S,lights_physical_fragment:qS,lights_physical_pars_fragment:jS,lights_fragment_begin:KS,lights_fragment_maps:ZS,lights_fragment_end:JS,logdepthbuf_fragment:QS,logdepthbuf_pars_fragment:eb,logdepthbuf_pars_vertex:tb,logdepthbuf_vertex:nb,map_fragment:ib,map_pars_fragment:rb,map_particle_fragment:sb,map_particle_pars_fragment:ob,metalnessmap_fragment:ab,metalnessmap_pars_fragment:lb,morphinstance_vertex:cb,morphcolor_vertex:ub,morphnormal_vertex:hb,morphtarget_pars_vertex:db,morphtarget_vertex:fb,normal_fragment_begin:pb,normal_fragment_maps:mb,normal_pars_fragment:gb,normal_pars_vertex:vb,normal_vertex:_b,normalmap_pars_fragment:xb,clearcoat_normal_fragment_begin:yb,clearcoat_normal_fragment_maps:Mb,clearcoat_pars_fragment:Sb,iridescence_pars_fragment:bb,opaque_fragment:wb,packing:Tb,premultiplied_alpha_fragment:Eb,project_vertex:Ab,dithering_fragment:Cb,dithering_pars_fragment:Rb,roughnessmap_fragment:Pb,roughnessmap_pars_fragment:kb,shadowmap_pars_fragment:Lb,shadowmap_pars_vertex:Ib,shadowmap_vertex:Db,shadowmask_pars_fragment:Nb,skinbase_vertex:Fb,skinning_pars_vertex:Ub,skinning_vertex:Bb,skinnormal_vertex:Ob,specularmap_fragment:Hb,specularmap_pars_fragment:zb,tonemapping_fragment:Wb,tonemapping_pars_fragment:Gb,transmission_fragment:Vb,transmission_pars_fragment:Xb,uv_pars_fragment:Yb,uv_pars_vertex:$b,uv_vertex:qb,worldpos_vertex:jb,background_vert:Kb,background_frag:Zb,backgroundCube_vert:Jb,backgroundCube_frag:Qb,cube_vert:ew,cube_frag:tw,depth_vert:nw,depth_frag:iw,distanceRGBA_vert:rw,distanceRGBA_frag:sw,equirect_vert:ow,equirect_frag:aw,linedashed_vert:lw,linedashed_frag:cw,meshbasic_vert:uw,meshbasic_frag:hw,meshlambert_vert:dw,meshlambert_frag:fw,meshmatcap_vert:pw,meshmatcap_frag:mw,meshnormal_vert:gw,meshnormal_frag:vw,meshphong_vert:_w,meshphong_frag:xw,meshphysical_vert:yw,meshphysical_frag:Mw,meshtoon_vert:Sw,meshtoon_frag:bw,points_vert:ww,points_frag:Tw,shadow_vert:Ew,shadow_frag:Aw,sprite_vert:Cw,sprite_frag:Rw},je={common:{diffuse:{value:new pt(16777215)},opacity:{value:1},map:{value:null},mapTransform:{value:new Tt},alphaMap:{value:null},alphaMapTransform:{value:new Tt},alphaTest:{value:0}},specularmap:{specularMap:{value:null},specularMapTransform:{value:new Tt}},envmap:{envMap:{value:null},envMapRotation:{value:new Tt},flipEnvMap:{value:-1},reflectivity:{value:1},ior:{value:1.5},refractionRatio:{value:.98}},aomap:{aoMap:{value:null},aoMapIntensity:{value:1},aoMapTransform:{value:new Tt}},lightmap:{lightMap:{value:null},lightMapIntensity:{value:1},lightMapTransform:{value:new Tt}},bumpmap:{bumpMap:{value:null},bumpMapTransform:{value:new Tt},bumpScale:{value:1}},normalmap:{normalMap:{value:null},normalMapTransform:{value:new Tt},normalScale:{value:new vt(1,1)}},displacementmap:{displacementMap:{value:null},displacementMapTransform:{value:new Tt},displacementScale:{value:1},displacementBias:{value:0}},emissivemap:{emissiveMap:{value:null},emissiveMapTransform:{value:new Tt}},metalnessmap:{metalnessMap:{value:null},metalnessMapTransform:{value:new Tt}},roughnessmap:{roughnessMap:{value:null},roughnessMapTransform:{value:new Tt}},gradientmap:{gradientMap:{value:null}},fog:{fogDensity:{value:25e-5},fogNear:{value:1},fogFar:{value:2e3},fogColor:{value:new pt(16777215)}},lights:{ambientLightColor:{value:[]},lightProbe:{value:[]},directionalLights:{value:[],properties:{direction:{},color:{}}},directionalLightShadows:{value:[],properties:{shadowIntensity:1,shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{}}},directionalShadowMap:{value:[]},directionalShadowMatrix:{value:[]},spotLights:{value:[],properties:{color:{},position:{},direction:{},distance:{},coneCos:{},penumbraCos:{},decay:{}}},spotLightShadows:{value:[],properties:{shadowIntensity:1,shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{}}},spotLightMap:{value:[]},spotShadowMap:{value:[]},spotLightMatrix:{value:[]},pointLights:{value:[],properties:{color:{},position:{},decay:{},distance:{}}},pointLightShadows:{value:[],properties:{shadowIntensity:1,shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{},shadowCameraNear:{},shadowCameraFar:{}}},pointShadowMap:{value:[]},pointShadowMatrix:{value:[]},hemisphereLights:{value:[],properties:{direction:{},skyColor:{},groundColor:{}}},rectAreaLights:{value:[],properties:{color:{},position:{},width:{},height:{}}},ltc_1:{value:null},ltc_2:{value:null}},points:{diffuse:{value:new pt(16777215)},opacity:{value:1},size:{value:1},scale:{value:1},map:{value:null},alphaMap:{value:null},alphaMapTransform:{value:new Tt},alphaTest:{value:0},uvTransform:{value:new Tt}},sprite:{diffuse:{value:new pt(16777215)},opacity:{value:1},center:{value:new vt(.5,.5)},rotation:{value:0},map:{value:null},mapTransform:{value:new Tt},alphaMap:{value:null},alphaMapTransform:{value:new Tt},alphaTest:{value:0}}},Nr={basic:{uniforms:bi([je.common,je.specularmap,je.envmap,je.aomap,je.lightmap,je.fog]),vertexShader:Et.meshbasic_vert,fragmentShader:Et.meshbasic_frag},lambert:{uniforms:bi([je.common,je.specularmap,je.envmap,je.aomap,je.lightmap,je.emissivemap,je.bumpmap,je.normalmap,je.displacementmap,je.fog,je.lights,{emissive:{value:new pt(0)}}]),vertexShader:Et.meshlambert_vert,fragmentShader:Et.meshlambert_frag},phong:{uniforms:bi([je.common,je.specularmap,je.envmap,je.aomap,je.lightmap,je.emissivemap,je.bumpmap,je.normalmap,je.displacementmap,je.fog,je.lights,{emissive:{value:new pt(0)},specular:{value:new pt(1118481)},shininess:{value:30}}]),vertexShader:Et.meshphong_vert,fragmentShader:Et.meshphong_frag},standard:{uniforms:bi([je.common,je.envmap,je.aomap,je.lightmap,je.emissivemap,je.bumpmap,je.normalmap,je.displacementmap,je.roughnessmap,je.metalnessmap,je.fog,je.lights,{emissive:{value:new pt(0)},roughness:{value:1},metalness:{value:0},envMapIntensity:{value:1}}]),vertexShader:Et.meshphysical_vert,fragmentShader:Et.meshphysical_frag},toon:{uniforms:bi([je.common,je.aomap,je.lightmap,je.emissivemap,je.bumpmap,je.normalmap,je.displacementmap,je.gradientmap,je.fog,je.lights,{emissive:{value:new pt(0)}}]),vertexShader:Et.meshtoon_vert,fragmentShader:Et.meshtoon_frag},matcap:{uniforms:bi([je.common,je.bumpmap,je.normalmap,je.displacementmap,je.fog,{matcap:{value:null}}]),vertexShader:Et.meshmatcap_vert,fragmentShader:Et.meshmatcap_frag},points:{uniforms:bi([je.points,je.fog]),vertexShader:Et.points_vert,fragmentShader:Et.points_frag},dashed:{uniforms:bi([je.common,je.fog,{scale:{value:1},dashSize:{value:1},totalSize:{value:2}}]),vertexShader:Et.linedashed_vert,fragmentShader:Et.linedashed_frag},depth:{uniforms:bi([je.common,je.displacementmap]),vertexShader:Et.depth_vert,fragmentShader:Et.depth_frag},normal:{uniforms:bi([je.common,je.bumpmap,je.normalmap,je.displacementmap,{opacity:{value:1}}]),vertexShader:Et.meshnormal_vert,fragmentShader:Et.meshnormal_frag},sprite:{uniforms:bi([je.sprite,je.fog]),vertexShader:Et.sprite_vert,fragmentShader:Et.sprite_frag},background:{uniforms:{uvTransform:{value:new Tt},t2D:{value:null},backgroundIntensity:{value:1}},vertexShader:Et.background_vert,fragmentShader:Et.background_frag},backgroundCube:{uniforms:{envMap:{value:null},flipEnvMap:{value:-1},backgroundBlurriness:{value:0},backgroundIntensity:{value:1},backgroundRotation:{value:new Tt}},vertexShader:Et.backgroundCube_vert,fragmentShader:Et.backgroundCube_frag},cube:{uniforms:{tCube:{value:null},tFlip:{value:-1},opacity:{value:1}},vertexShader:Et.cube_vert,fragmentShader:Et.cube_frag},equirect:{uniforms:{tEquirect:{value:null}},vertexShader:Et.equirect_vert,fragmentShader:Et.equirect_frag},distanceRGBA:{uniforms:bi([je.common,je.displacementmap,{referencePosition:{value:new ne},nearDistance:{value:1},farDistance:{value:1e3}}]),vertexShader:Et.distanceRGBA_vert,fragmentShader:Et.distanceRGBA_frag},shadow:{uniforms:bi([je.lights,je.fog,{color:{value:new pt(0)},opacity:{value:1}}]),vertexShader:Et.shadow_vert,fragmentShader:Et.shadow_frag}};Nr.physical={uniforms:bi([Nr.standard.uniforms,{clearcoat:{value:0},clearcoatMap:{value:null},clearcoatMapTransform:{value:new Tt},clearcoatNormalMap:{value:null},clearcoatNormalMapTransform:{value:new Tt},clearcoatNormalScale:{value:new vt(1,1)},clearcoatRoughness:{value:0},clearcoatRoughnessMap:{value:null},clearcoatRoughnessMapTransform:{value:new Tt},dispersion:{value:0},iridescence:{value:0},iridescenceMap:{value:null},iridescenceMapTransform:{value:new Tt},iridescenceIOR:{value:1.3},iridescenceThicknessMinimum:{value:100},iridescenceThicknessMaximum:{value:400},iridescenceThicknessMap:{value:null},iridescenceThicknessMapTransform:{value:new Tt},sheen:{value:0},sheenColor:{value:new pt(0)},sheenColorMap:{value:null},sheenColorMapTransform:{value:new Tt},sheenRoughness:{value:1},sheenRoughnessMap:{value:null},sheenRoughnessMapTransform:{value:new Tt},transmission:{value:0},transmissionMap:{value:null},transmissionMapTransform:{value:new Tt},transmissionSamplerSize:{value:new vt},transmissionSamplerMap:{value:null},thickness:{value:0},thicknessMap:{value:null},thicknessMapTransform:{value:new Tt},attenuationDistance:{value:0},attenuationColor:{value:new pt(0)},specularColor:{value:new pt(1,1,1)},specularColorMap:{value:null},specularColorMapTransform:{value:new Tt},specularIntensity:{value:1},specularIntensityMap:{value:null},specularIntensityMapTransform:{value:new Tt},anisotropyVector:{value:new vt},anisotropyMap:{value:null},anisotropyMapTransform:{value:new Tt}}]),vertexShader:Et.meshphysical_vert,fragmentShader:Et.meshphysical_frag};const $c={r:0,b:0,g:0},eo=new kr,Pw=new an;function kw(r,e,t,n,i,s,o){const a=new pt(0);let l=s===!0?0:1,c,u,h=null,d=0,f=null;function m(x){let y=x.isScene===!0?x.background:null;return y&&y.isTexture&&(y=(x.backgroundBlurriness>0?t:e).get(y)),y}function v(x){let y=!1;const T=m(x);T===null?g(a,l):T&&T.isColor&&(g(T,1),y=!0);const A=r.xr.getEnvironmentBlendMode();A==="additive"?n.buffers.color.setClear(0,0,0,1,o):A==="alpha-blend"&&n.buffers.color.setClear(0,0,0,0,o),(r.autoClear||y)&&(n.buffers.depth.setTest(!0),n.buffers.depth.setMask(!0),n.buffers.color.setMask(!0),r.clear(r.autoClearColor,r.autoClearDepth,r.autoClearStencil))}function p(x,y){const T=m(y);T&&(T.isCubeTexture||T.mapping===uh)?(u===void 0&&(u=new St(new Ws(1,1,1),new sn({name:"BackgroundCubeMaterial",uniforms:Ha(Nr.backgroundCube.uniforms),vertexShader:Nr.backgroundCube.vertexShader,fragmentShader:Nr.backgroundCube.fragmentShader,side:gi,depthTest:!1,depthWrite:!1,fog:!1})),u.geometry.deleteAttribute("normal"),u.geometry.deleteAttribute("uv"),u.onBeforeRender=function(A,b,L){this.matrixWorld.copyPosition(L.matrixWorld)},Object.defineProperty(u.material,"envMap",{get:function(){return this.uniforms.envMap.value}}),i.update(u)),eo.copy(y.backgroundRotation),eo.x*=-1,eo.y*=-1,eo.z*=-1,T.isCubeTexture&&T.isRenderTargetTexture===!1&&(eo.y*=-1,eo.z*=-1),u.material.uniforms.envMap.value=T,u.material.uniforms.flipEnvMap.value=T.isCubeTexture&&T.isRenderTargetTexture===!1?-1:1,u.material.uniforms.backgroundBlurriness.value=y.backgroundBlurriness,u.material.uniforms.backgroundIntensity.value=y.backgroundIntensity,u.material.uniforms.backgroundRotation.value.setFromMatrix4(Pw.makeRotationFromEuler(eo)),u.material.toneMapped=Bt.getTransfer(T.colorSpace)!==jt,(h!==T||d!==T.version||f!==r.toneMapping)&&(u.material.needsUpdate=!0,h=T,d=T.version,f=r.toneMapping),u.layers.enableAll(),x.unshift(u,u.geometry,u.material,0,0,null)):T&&T.isTexture&&(c===void 0&&(c=new St(new wn(2,2),new sn({name:"BackgroundMaterial",uniforms:Ha(Nr.background.uniforms),vertexShader:Nr.background.vertexShader,fragmentShader:Nr.background.fragmentShader,side:zs,depthTest:!1,depthWrite:!1,fog:!1})),c.geometry.deleteAttribute("normal"),Object.defineProperty(c.material,"map",{get:function(){return this.uniforms.t2D.value}}),i.update(c)),c.material.uniforms.t2D.value=T,c.material.uniforms.backgroundIntensity.value=y.backgroundIntensity,c.material.toneMapped=Bt.getTransfer(T.colorSpace)!==jt,T.matrixAutoUpdate===!0&&T.updateMatrix(),c.material.uniforms.uvTransform.value.copy(T.matrix),(h!==T||d!==T.version||f!==r.toneMapping)&&(c.material.needsUpdate=!0,h=T,d=T.version,f=r.toneMapping),c.layers.enableAll(),x.unshift(c,c.geometry,c.material,0,0,null))}function g(x,y){x.getRGB($c,Fv(r)),n.buffers.color.setClear($c.r,$c.g,$c.b,y,o)}function _(){u!==void 0&&(u.geometry.dispose(),u.material.dispose()),c!==void 0&&(c.geometry.dispose(),c.material.dispose())}return{getClearColor:function(){return a},setClearColor:function(x,y=1){a.set(x),l=y,g(a,l)},getClearAlpha:function(){return l},setClearAlpha:function(x){l=x,g(a,l)},render:v,addToRenderList:p,dispose:_}}function Lw(r,e){const t=r.getParameter(r.MAX_VERTEX_ATTRIBS),n={},i=d(null);let s=i,o=!1;function a(M,R,U,H,F){let Y=!1;const D=h(H,U,R);s!==D&&(s=D,c(s.object)),Y=f(M,H,U,F),Y&&m(M,H,U,F),F!==null&&e.update(F,r.ELEMENT_ARRAY_BUFFER),(Y||o)&&(o=!1,y(M,R,U,H),F!==null&&r.bindBuffer(r.ELEMENT_ARRAY_BUFFER,e.get(F).buffer))}function l(){return r.createVertexArray()}function c(M){return r.bindVertexArray(M)}function u(M){return r.deleteVertexArray(M)}function h(M,R,U){const H=U.wireframe===!0;let F=n[M.id];F===void 0&&(F={},n[M.id]=F);let Y=F[R.id];Y===void 0&&(Y={},F[R.id]=Y);let D=Y[H];return D===void 0&&(D=d(l()),Y[H]=D),D}function d(M){const R=[],U=[],H=[];for(let F=0;F<t;F++)R[F]=0,U[F]=0,H[F]=0;return{geometry:null,program:null,wireframe:!1,newAttributes:R,enabledAttributes:U,attributeDivisors:H,object:M,attributes:{},index:null}}function f(M,R,U,H){const F=s.attributes,Y=R.attributes;let D=0;const G=U.getAttributes();for(const N in G)if(G[N].location>=0){const k=F[N];let se=Y[N];if(se===void 0&&(N==="instanceMatrix"&&M.instanceMatrix&&(se=M.instanceMatrix),N==="instanceColor"&&M.instanceColor&&(se=M.instanceColor)),k===void 0||k.attribute!==se||se&&k.data!==se.data)return!0;D++}return s.attributesNum!==D||s.index!==H}function m(M,R,U,H){const F={},Y=R.attributes;let D=0;const G=U.getAttributes();for(const N in G)if(G[N].location>=0){let k=Y[N];k===void 0&&(N==="instanceMatrix"&&M.instanceMatrix&&(k=M.instanceMatrix),N==="instanceColor"&&M.instanceColor&&(k=M.instanceColor));const se={};se.attribute=k,k&&k.data&&(se.data=k.data),F[N]=se,D++}s.attributes=F,s.attributesNum=D,s.index=H}function v(){const M=s.newAttributes;for(let R=0,U=M.length;R<U;R++)M[R]=0}function p(M){g(M,0)}function g(M,R){const U=s.newAttributes,H=s.enabledAttributes,F=s.attributeDivisors;U[M]=1,H[M]===0&&(r.enableVertexAttribArray(M),H[M]=1),F[M]!==R&&(r.vertexAttribDivisor(M,R),F[M]=R)}function _(){const M=s.newAttributes,R=s.enabledAttributes;for(let U=0,H=R.length;U<H;U++)R[U]!==M[U]&&(r.disableVertexAttribArray(U),R[U]=0)}function x(M,R,U,H,F,Y,D){D===!0?r.vertexAttribIPointer(M,R,U,F,Y):r.vertexAttribPointer(M,R,U,H,F,Y)}function y(M,R,U,H){v();const F=H.attributes,Y=U.getAttributes(),D=R.defaultAttributeValues;for(const G in Y){const N=Y[G];if(N.location>=0){let ie=F[G];if(ie===void 0&&(G==="instanceMatrix"&&M.instanceMatrix&&(ie=M.instanceMatrix),G==="instanceColor"&&M.instanceColor&&(ie=M.instanceColor)),ie!==void 0){const k=ie.normalized,se=ie.itemSize,_e=e.get(ie);if(_e===void 0)continue;const Me=_e.buffer,X=_e.type,q=_e.bytesPerElement,Q=X===r.INT||X===r.UNSIGNED_INT||ie.gpuType===lp;if(ie.isInterleavedBufferAttribute){const ee=ie.data,$=ee.stride,V=ie.offset;if(ee.isInstancedInterleavedBuffer){for(let te=0;te<N.locationSize;te++)g(N.location+te,ee.meshPerAttribute);M.isInstancedMesh!==!0&&H._maxInstanceCount===void 0&&(H._maxInstanceCount=ee.meshPerAttribute*ee.count)}else for(let te=0;te<N.locationSize;te++)p(N.location+te);r.bindBuffer(r.ARRAY_BUFFER,Me);for(let te=0;te<N.locationSize;te++)x(N.location+te,se/N.locationSize,X,k,$*q,(V+se/N.locationSize*te)*q,Q)}else{if(ie.isInstancedBufferAttribute){for(let ee=0;ee<N.locationSize;ee++)g(N.location+ee,ie.meshPerAttribute);M.isInstancedMesh!==!0&&H._maxInstanceCount===void 0&&(H._maxInstanceCount=ie.meshPerAttribute*ie.count)}else for(let ee=0;ee<N.locationSize;ee++)p(N.location+ee);r.bindBuffer(r.ARRAY_BUFFER,Me);for(let ee=0;ee<N.locationSize;ee++)x(N.location+ee,se/N.locationSize,X,k,se*q,se/N.locationSize*ee*q,Q)}}else if(D!==void 0){const k=D[G];if(k!==void 0)switch(k.length){case 2:r.vertexAttrib2fv(N.location,k);break;case 3:r.vertexAttrib3fv(N.location,k);break;case 4:r.vertexAttrib4fv(N.location,k);break;default:r.vertexAttrib1fv(N.location,k)}}}}_()}function T(){L();for(const M in n){const R=n[M];for(const U in R){const H=R[U];for(const F in H)u(H[F].object),delete H[F];delete R[U]}delete n[M]}}function A(M){if(n[M.id]===void 0)return;const R=n[M.id];for(const U in R){const H=R[U];for(const F in H)u(H[F].object),delete H[F];delete R[U]}delete n[M.id]}function b(M){for(const R in n){const U=n[R];if(U[M.id]===void 0)continue;const H=U[M.id];for(const F in H)u(H[F].object),delete H[F];delete U[M.id]}}function L(){S(),o=!0,s!==i&&(s=i,c(s.object))}function S(){i.geometry=null,i.program=null,i.wireframe=!1}return{setup:a,reset:L,resetDefaultState:S,dispose:T,releaseStatesOfGeometry:A,releaseStatesOfProgram:b,initAttributes:v,enableAttribute:p,disableUnusedAttributes:_}}function Iw(r,e,t){let n;function i(c){n=c}function s(c,u){r.drawArrays(n,c,u),t.update(u,n,1)}function o(c,u,h){h!==0&&(r.drawArraysInstanced(n,c,u,h),t.update(u,n,h))}function a(c,u,h){if(h===0)return;e.get("WEBGL_multi_draw").multiDrawArraysWEBGL(n,c,0,u,0,h);let f=0;for(let m=0;m<h;m++)f+=u[m];t.update(f,n,1)}function l(c,u,h,d){if(h===0)return;const f=e.get("WEBGL_multi_draw");if(f===null)for(let m=0;m<c.length;m++)o(c[m],u[m],d[m]);else{f.multiDrawArraysInstancedWEBGL(n,c,0,u,0,d,0,h);let m=0;for(let v=0;v<h;v++)m+=u[v]*d[v];t.update(m,n,1)}}this.setMode=i,this.render=s,this.renderInstances=o,this.renderMultiDraw=a,this.renderMultiDrawInstances=l}function Dw(r,e,t,n){let i;function s(){if(i!==void 0)return i;if(e.has("EXT_texture_filter_anisotropic")===!0){const b=e.get("EXT_texture_filter_anisotropic");i=r.getParameter(b.MAX_TEXTURE_MAX_ANISOTROPY_EXT)}else i=0;return i}function o(b){return!(b!==Cr&&n.convert(b)!==r.getParameter(r.IMPLEMENTATION_COLOR_READ_FORMAT))}function a(b){const L=b===cs&&(e.has("EXT_color_buffer_half_float")||e.has("EXT_color_buffer_float"));return!(b!==fs&&n.convert(b)!==r.getParameter(r.IMPLEMENTATION_COLOR_READ_TYPE)&&b!==ss&&!L)}function l(b){if(b==="highp"){if(r.getShaderPrecisionFormat(r.VERTEX_SHADER,r.HIGH_FLOAT).precision>0&&r.getShaderPrecisionFormat(r.FRAGMENT_SHADER,r.HIGH_FLOAT).precision>0)return"highp";b="mediump"}return b==="mediump"&&r.getShaderPrecisionFormat(r.VERTEX_SHADER,r.MEDIUM_FLOAT).precision>0&&r.getShaderPrecisionFormat(r.FRAGMENT_SHADER,r.MEDIUM_FLOAT).precision>0?"mediump":"lowp"}let c=t.precision!==void 0?t.precision:"highp";const u=l(c);u!==c&&(console.warn("THREE.WebGLRenderer:",c,"not supported, using",u,"instead."),c=u);const h=t.logarithmicDepthBuffer===!0,d=t.reverseDepthBuffer===!0&&e.has("EXT_clip_control"),f=r.getParameter(r.MAX_TEXTURE_IMAGE_UNITS),m=r.getParameter(r.MAX_VERTEX_TEXTURE_IMAGE_UNITS),v=r.getParameter(r.MAX_TEXTURE_SIZE),p=r.getParameter(r.MAX_CUBE_MAP_TEXTURE_SIZE),g=r.getParameter(r.MAX_VERTEX_ATTRIBS),_=r.getParameter(r.MAX_VERTEX_UNIFORM_VECTORS),x=r.getParameter(r.MAX_VARYING_VECTORS),y=r.getParameter(r.MAX_FRAGMENT_UNIFORM_VECTORS),T=m>0,A=r.getParameter(r.MAX_SAMPLES);return{isWebGL2:!0,getMaxAnisotropy:s,getMaxPrecision:l,textureFormatReadable:o,textureTypeReadable:a,precision:c,logarithmicDepthBuffer:h,reverseDepthBuffer:d,maxTextures:f,maxVertexTextures:m,maxTextureSize:v,maxCubemapSize:p,maxAttributes:g,maxVertexUniforms:_,maxVaryings:x,maxFragmentUniforms:y,vertexTextures:T,maxSamples:A}}function Nw(r){const e=this;let t=null,n=0,i=!1,s=!1;const o=new lo,a=new Tt,l={value:null,needsUpdate:!1};this.uniform=l,this.numPlanes=0,this.numIntersection=0,this.init=function(h,d){const f=h.length!==0||d||n!==0||i;return i=d,n=h.length,f},this.beginShadows=function(){s=!0,u(null)},this.endShadows=function(){s=!1},this.setGlobalState=function(h,d){t=u(h,d,0)},this.setState=function(h,d,f){const m=h.clippingPlanes,v=h.clipIntersection,p=h.clipShadows,g=r.get(h);if(!i||m===null||m.length===0||s&&!p)s?u(null):c();else{const _=s?0:n,x=_*4;let y=g.clippingState||null;l.value=y,y=u(m,d,x,f);for(let T=0;T!==x;++T)y[T]=t[T];g.clippingState=y,this.numIntersection=v?this.numPlanes:0,this.numPlanes+=_}};function c(){l.value!==t&&(l.value=t,l.needsUpdate=n>0),e.numPlanes=n,e.numIntersection=0}function u(h,d,f,m){const v=h!==null?h.length:0;let p=null;if(v!==0){if(p=l.value,m!==!0||p===null){const g=f+v*4,_=d.matrixWorldInverse;a.getNormalMatrix(_),(p===null||p.length<g)&&(p=new Float32Array(g));for(let x=0,y=f;x!==v;++x,y+=4)o.copy(h[x]).applyMatrix4(_,a),o.normal.toArray(p,y),p[y+3]=o.constant}l.value=p,l.needsUpdate=!0}return e.numPlanes=v,e.numIntersection=0,p}}function Fw(r){let e=new WeakMap;function t(o,a){return a===Vd?o.mapping=Na:a===Xd&&(o.mapping=Fa),o}function n(o){if(o&&o.isTexture){const a=o.mapping;if(a===Vd||a===Xd)if(e.has(o)){const l=e.get(o).texture;return t(l,o.mapping)}else{const l=o.image;if(l&&l.height>0){const c=new DM(l.height);return c.fromEquirectangularTexture(r,o),e.set(o,c),o.addEventListener("dispose",i),t(c.texture,o.mapping)}else return null}}return o}function i(o){const a=o.target;a.removeEventListener("dispose",i);const l=e.get(a);l!==void 0&&(e.delete(a),l.dispose())}function s(){e=new WeakMap}return{get:n,dispose:s}}const ma=4,Qm=[.125,.215,.35,.446,.526,.582],fo=20,ed=new xp,e0=new pt;let td=null,nd=0,id=0,rd=!1;const co=(1+Math.sqrt(5))/2,oa=1/co,t0=[new ne(-co,oa,0),new ne(co,oa,0),new ne(-oa,0,co),new ne(oa,0,co),new ne(0,co,-oa),new ne(0,co,oa),new ne(-1,1,-1),new ne(1,1,-1),new ne(-1,1,1),new ne(1,1,1)];class Sf{constructor(e){this._renderer=e,this._pingPongRenderTarget=null,this._lodMax=0,this._cubeSize=0,this._lodPlanes=[],this._sizeLods=[],this._sigmas=[],this._blurMaterial=null,this._cubemapMaterial=null,this._equirectMaterial=null,this._compileMaterial(this._blurMaterial)}fromScene(e,t=0,n=.1,i=100){td=this._renderer.getRenderTarget(),nd=this._renderer.getActiveCubeFace(),id=this._renderer.getActiveMipmapLevel(),rd=this._renderer.xr.enabled,this._renderer.xr.enabled=!1,this._setSize(256);const s=this._allocateTargets();return s.depthBuffer=!0,this._sceneToCubeUV(e,n,i,s),t>0&&this._blur(s,0,0,t),this._applyPMREM(s),this._cleanup(s),s}fromEquirectangular(e,t=null){return this._fromTexture(e,t)}fromCubemap(e,t=null){return this._fromTexture(e,t)}compileCubemapShader(){this._cubemapMaterial===null&&(this._cubemapMaterial=r0(),this._compileMaterial(this._cubemapMaterial))}compileEquirectangularShader(){this._equirectMaterial===null&&(this._equirectMaterial=i0(),this._compileMaterial(this._equirectMaterial))}dispose(){this._dispose(),this._cubemapMaterial!==null&&this._cubemapMaterial.dispose(),this._equirectMaterial!==null&&this._equirectMaterial.dispose()}_setSize(e){this._lodMax=Math.floor(Math.log2(e)),this._cubeSize=Math.pow(2,this._lodMax)}_dispose(){this._blurMaterial!==null&&this._blurMaterial.dispose(),this._pingPongRenderTarget!==null&&this._pingPongRenderTarget.dispose();for(let e=0;e<this._lodPlanes.length;e++)this._lodPlanes[e].dispose()}_cleanup(e){this._renderer.setRenderTarget(td,nd,id),this._renderer.xr.enabled=rd,e.scissorTest=!1,qc(e,0,0,e.width,e.height)}_fromTexture(e,t){e.mapping===Na||e.mapping===Fa?this._setSize(e.image.length===0?16:e.image[0].width||e.image[0].image.width):this._setSize(e.image.width/4),td=this._renderer.getRenderTarget(),nd=this._renderer.getActiveCubeFace(),id=this._renderer.getActiveMipmapLevel(),rd=this._renderer.xr.enabled,this._renderer.xr.enabled=!1;const n=t||this._allocateTargets();return this._textureToCubeUV(e,n),this._applyPMREM(n),this._cleanup(n),n}_allocateTargets(){const e=3*Math.max(this._cubeSize,112),t=4*this._cubeSize,n={magFilter:Hr,minFilter:Hr,generateMipmaps:!1,type:cs,format:Cr,colorSpace:Oa,depthBuffer:!1},i=n0(e,t,n);if(this._pingPongRenderTarget===null||this._pingPongRenderTarget.width!==e||this._pingPongRenderTarget.height!==t){this._pingPongRenderTarget!==null&&this._dispose(),this._pingPongRenderTarget=n0(e,t,n);const{_lodMax:s}=this;({sizeLods:this._sizeLods,lodPlanes:this._lodPlanes,sigmas:this._sigmas}=Uw(s)),this._blurMaterial=Bw(s,e,t)}return i}_compileMaterial(e){const t=new St(this._lodPlanes[0],e);this._renderer.compile(t,ed)}_sceneToCubeUV(e,t,n,i){const a=new Qi(90,1,t,n),l=[1,-1,1,1,1,1],c=[1,1,1,-1,-1,-1],u=this._renderer,h=u.autoClear,d=u.toneMapping;u.getClearColor(e0),u.toneMapping=Ds,u.autoClear=!1;const f=new ur({name:"PMREM.Background",side:gi,depthWrite:!1,depthTest:!1}),m=new St(new Ws,f);let v=!1;const p=e.background;p?p.isColor&&(f.color.copy(p),e.background=null,v=!0):(f.color.copy(e0),v=!0);for(let g=0;g<6;g++){const _=g%3;_===0?(a.up.set(0,l[g],0),a.lookAt(c[g],0,0)):_===1?(a.up.set(0,0,l[g]),a.lookAt(0,c[g],0)):(a.up.set(0,l[g],0),a.lookAt(0,0,c[g]));const x=this._cubeSize;qc(i,_*x,g>2?x:0,x,x),u.setRenderTarget(i),v&&u.render(m,a),u.render(e,a)}m.geometry.dispose(),m.material.dispose(),u.toneMapping=d,u.autoClear=h,e.background=p}_textureToCubeUV(e,t){const n=this._renderer,i=e.mapping===Na||e.mapping===Fa;i?(this._cubemapMaterial===null&&(this._cubemapMaterial=r0()),this._cubemapMaterial.uniforms.flipEnvMap.value=e.isRenderTargetTexture===!1?-1:1):this._equirectMaterial===null&&(this._equirectMaterial=i0());const s=i?this._cubemapMaterial:this._equirectMaterial,o=new St(this._lodPlanes[0],s),a=s.uniforms;a.envMap.value=e;const l=this._cubeSize;qc(t,0,0,3*l,2*l),n.setRenderTarget(t),n.render(o,ed)}_applyPMREM(e){const t=this._renderer,n=t.autoClear;t.autoClear=!1;const i=this._lodPlanes.length;for(let s=1;s<i;s++){const o=Math.sqrt(this._sigmas[s]*this._sigmas[s]-this._sigmas[s-1]*this._sigmas[s-1]),a=t0[(i-s-1)%t0.length];this._blur(e,s-1,s,o,a)}t.autoClear=n}_blur(e,t,n,i,s){const o=this._pingPongRenderTarget;this._halfBlur(e,o,t,n,i,"latitudinal",s),this._halfBlur(o,e,n,n,i,"longitudinal",s)}_halfBlur(e,t,n,i,s,o,a){const l=this._renderer,c=this._blurMaterial;o!=="latitudinal"&&o!=="longitudinal"&&console.error("blur direction must be either latitudinal or longitudinal!");const u=3,h=new St(this._lodPlanes[i],c),d=c.uniforms,f=this._sizeLods[n]-1,m=isFinite(s)?Math.PI/(2*f):2*Math.PI/(2*fo-1),v=s/m,p=isFinite(s)?1+Math.floor(u*v):fo;p>fo&&console.warn(`sigmaRadians, ${s}, is too large and will clip, as it requested ${p} samples when the maximum is set to ${fo}`);const g=[];let _=0;for(let b=0;b<fo;++b){const L=b/v,S=Math.exp(-L*L/2);g.push(S),b===0?_+=S:b<p&&(_+=2*S)}for(let b=0;b<g.length;b++)g[b]=g[b]/_;d.envMap.value=e.texture,d.samples.value=p,d.weights.value=g,d.latitudinal.value=o==="latitudinal",a&&(d.poleAxis.value=a);const{_lodMax:x}=this;d.dTheta.value=m,d.mipInt.value=x-n;const y=this._sizeLods[i],T=3*y*(i>x-ma?i-x+ma:0),A=4*(this._cubeSize-y);qc(t,T,A,3*y,2*y),l.setRenderTarget(t),l.render(h,ed)}}function Uw(r){const e=[],t=[],n=[];let i=r;const s=r-ma+1+Qm.length;for(let o=0;o<s;o++){const a=Math.pow(2,i);t.push(a);let l=1/a;o>r-ma?l=Qm[o-r+ma-1]:o===0&&(l=0),n.push(l);const c=1/(a-2),u=-c,h=1+c,d=[u,u,h,u,h,h,u,u,h,h,u,h],f=6,m=6,v=3,p=2,g=1,_=new Float32Array(v*m*f),x=new Float32Array(p*m*f),y=new Float32Array(g*m*f);for(let A=0;A<f;A++){const b=A%3*2/3-1,L=A>2?0:-1,S=[b,L,0,b+2/3,L,0,b+2/3,L+1,0,b,L,0,b+2/3,L+1,0,b,L+1,0];_.set(S,v*m*A),x.set(d,p*m*A);const M=[A,A,A,A,A,A];y.set(M,g*m*A)}const T=new Gi;T.setAttribute("position",new rr(_,v)),T.setAttribute("uv",new rr(x,p)),T.setAttribute("faceIndex",new rr(y,g)),e.push(T),i>ma&&i--}return{lodPlanes:e,sizeLods:t,sigmas:n}}function n0(r,e,t){const n=new Pr(r,e,t);return n.texture.mapping=uh,n.texture.name="PMREM.cubeUv",n.scissorTest=!0,n}function qc(r,e,t,n,i){r.viewport.set(e,t,n,i),r.scissor.set(e,t,n,i)}function Bw(r,e,t){const n=new Float32Array(fo),i=new ne(0,1,0);return new sn({name:"SphericalGaussianBlur",defines:{n:fo,CUBEUV_TEXEL_WIDTH:1/e,CUBEUV_TEXEL_HEIGHT:1/t,CUBEUV_MAX_MIP:`${r}.0`},uniforms:{envMap:{value:null},samples:{value:1},weights:{value:n},latitudinal:{value:!1},dTheta:{value:0},mipInt:{value:0},poleAxis:{value:i}},vertexShader:yp(),fragmentShader:`

			precision mediump float;
			precision mediump int;

			varying vec3 vOutputDirection;

			uniform sampler2D envMap;
			uniform int samples;
			uniform float weights[ n ];
			uniform bool latitudinal;
			uniform float dTheta;
			uniform float mipInt;
			uniform vec3 poleAxis;

			#define ENVMAP_TYPE_CUBE_UV
			#include <cube_uv_reflection_fragment>

			vec3 getSample( float theta, vec3 axis ) {

				float cosTheta = cos( theta );
				// Rodrigues' axis-angle rotation
				vec3 sampleDirection = vOutputDirection * cosTheta
					+ cross( axis, vOutputDirection ) * sin( theta )
					+ axis * dot( axis, vOutputDirection ) * ( 1.0 - cosTheta );

				return bilinearCubeUV( envMap, sampleDirection, mipInt );

			}

			void main() {

				vec3 axis = latitudinal ? poleAxis : cross( poleAxis, vOutputDirection );

				if ( all( equal( axis, vec3( 0.0 ) ) ) ) {

					axis = vec3( vOutputDirection.z, 0.0, - vOutputDirection.x );

				}

				axis = normalize( axis );

				gl_FragColor = vec4( 0.0, 0.0, 0.0, 1.0 );
				gl_FragColor.rgb += weights[ 0 ] * getSample( 0.0, axis );

				for ( int i = 1; i < n; i++ ) {

					if ( i >= samples ) {

						break;

					}

					float theta = dTheta * float( i );
					gl_FragColor.rgb += weights[ i ] * getSample( -1.0 * theta, axis );
					gl_FragColor.rgb += weights[ i ] * getSample( theta, axis );

				}

			}
		`,blending:ls,depthTest:!1,depthWrite:!1})}function i0(){return new sn({name:"EquirectangularToCubeUV",uniforms:{envMap:{value:null}},vertexShader:yp(),fragmentShader:`

			precision mediump float;
			precision mediump int;

			varying vec3 vOutputDirection;

			uniform sampler2D envMap;

			#include <common>

			void main() {

				vec3 outputDirection = normalize( vOutputDirection );
				vec2 uv = equirectUv( outputDirection );

				gl_FragColor = vec4( texture2D ( envMap, uv ).rgb, 1.0 );

			}
		`,blending:ls,depthTest:!1,depthWrite:!1})}function r0(){return new sn({name:"CubemapToCubeUV",uniforms:{envMap:{value:null},flipEnvMap:{value:-1}},vertexShader:yp(),fragmentShader:`

			precision mediump float;
			precision mediump int;

			uniform float flipEnvMap;

			varying vec3 vOutputDirection;

			uniform samplerCube envMap;

			void main() {

				gl_FragColor = textureCube( envMap, vec3( flipEnvMap * vOutputDirection.x, vOutputDirection.yz ) );

			}
		`,blending:ls,depthTest:!1,depthWrite:!1})}function yp(){return`

		precision mediump float;
		precision mediump int;

		attribute float faceIndex;

		varying vec3 vOutputDirection;

		// RH coordinate system; PMREM face-indexing convention
		vec3 getDirection( vec2 uv, float face ) {

			uv = 2.0 * uv - 1.0;

			vec3 direction = vec3( uv, 1.0 );

			if ( face == 0.0 ) {

				direction = direction.zyx; // ( 1, v, u ) pos x

			} else if ( face == 1.0 ) {

				direction = direction.xzy;
				direction.xz *= -1.0; // ( -u, 1, -v ) pos y

			} else if ( face == 2.0 ) {

				direction.x *= -1.0; // ( -u, v, 1 ) pos z

			} else if ( face == 3.0 ) {

				direction = direction.zyx;
				direction.xz *= -1.0; // ( -1, v, -u ) neg x

			} else if ( face == 4.0 ) {

				direction = direction.xzy;
				direction.xy *= -1.0; // ( -u, -1, v ) neg y

			} else if ( face == 5.0 ) {

				direction.z *= -1.0; // ( u, v, -1 ) neg z

			}

			return direction;

		}

		void main() {

			vOutputDirection = getDirection( uv, faceIndex );
			gl_Position = vec4( position, 1.0 );

		}
	`}function Ow(r){let e=new WeakMap,t=null;function n(a){if(a&&a.isTexture){const l=a.mapping,c=l===Vd||l===Xd,u=l===Na||l===Fa;if(c||u){let h=e.get(a);const d=h!==void 0?h.texture.pmremVersion:0;if(a.isRenderTargetTexture&&a.pmremVersion!==d)return t===null&&(t=new Sf(r)),h=c?t.fromEquirectangular(a,h):t.fromCubemap(a,h),h.texture.pmremVersion=a.pmremVersion,e.set(a,h),h.texture;if(h!==void 0)return h.texture;{const f=a.image;return c&&f&&f.height>0||u&&f&&i(f)?(t===null&&(t=new Sf(r)),h=c?t.fromEquirectangular(a):t.fromCubemap(a),h.texture.pmremVersion=a.pmremVersion,e.set(a,h),a.addEventListener("dispose",s),h.texture):null}}}return a}function i(a){let l=0;const c=6;for(let u=0;u<c;u++)a[u]!==void 0&&l++;return l===c}function s(a){const l=a.target;l.removeEventListener("dispose",s);const c=e.get(l);c!==void 0&&(e.delete(l),c.dispose())}function o(){e=new WeakMap,t!==null&&(t.dispose(),t=null)}return{get:n,dispose:o}}function Hw(r){const e={};function t(n){if(e[n]!==void 0)return e[n];let i;switch(n){case"WEBGL_depth_texture":i=r.getExtension("WEBGL_depth_texture")||r.getExtension("MOZ_WEBGL_depth_texture")||r.getExtension("WEBKIT_WEBGL_depth_texture");break;case"EXT_texture_filter_anisotropic":i=r.getExtension("EXT_texture_filter_anisotropic")||r.getExtension("MOZ_EXT_texture_filter_anisotropic")||r.getExtension("WEBKIT_EXT_texture_filter_anisotropic");break;case"WEBGL_compressed_texture_s3tc":i=r.getExtension("WEBGL_compressed_texture_s3tc")||r.getExtension("MOZ_WEBGL_compressed_texture_s3tc")||r.getExtension("WEBKIT_WEBGL_compressed_texture_s3tc");break;case"WEBGL_compressed_texture_pvrtc":i=r.getExtension("WEBGL_compressed_texture_pvrtc")||r.getExtension("WEBKIT_WEBGL_compressed_texture_pvrtc");break;default:i=r.getExtension(n)}return e[n]=i,i}return{has:function(n){return t(n)!==null},init:function(){t("EXT_color_buffer_float"),t("WEBGL_clip_cull_distance"),t("OES_texture_float_linear"),t("EXT_color_buffer_half_float"),t("WEBGL_multisampled_render_to_texture"),t("WEBGL_render_shared_exponent")},get:function(n){const i=t(n);return i===null&&ha("THREE.WebGLRenderer: "+n+" extension not supported."),i}}}function zw(r,e,t,n){const i={},s=new WeakMap;function o(h){const d=h.target;d.index!==null&&e.remove(d.index);for(const m in d.attributes)e.remove(d.attributes[m]);d.removeEventListener("dispose",o),delete i[d.id];const f=s.get(d);f&&(e.remove(f),s.delete(d)),n.releaseStatesOfGeometry(d),d.isInstancedBufferGeometry===!0&&delete d._maxInstanceCount,t.memory.geometries--}function a(h,d){return i[d.id]===!0||(d.addEventListener("dispose",o),i[d.id]=!0,t.memory.geometries++),d}function l(h){const d=h.attributes;for(const f in d)e.update(d[f],r.ARRAY_BUFFER)}function c(h){const d=[],f=h.index,m=h.attributes.position;let v=0;if(f!==null){const _=f.array;v=f.version;for(let x=0,y=_.length;x<y;x+=3){const T=_[x+0],A=_[x+1],b=_[x+2];d.push(T,A,A,b,b,T)}}else if(m!==void 0){const _=m.array;v=m.version;for(let x=0,y=_.length/3-1;x<y;x+=3){const T=x+0,A=x+1,b=x+2;d.push(T,A,A,b,b,T)}}else return;const p=new(Rv(d)?Nv:Dv)(d,1);p.version=v;const g=s.get(h);g&&e.remove(g),s.set(h,p)}function u(h){const d=s.get(h);if(d){const f=h.index;f!==null&&d.version<f.version&&c(h)}else c(h);return s.get(h)}return{get:a,update:l,getWireframeAttribute:u}}function Ww(r,e,t){let n;function i(d){n=d}let s,o;function a(d){s=d.type,o=d.bytesPerElement}function l(d,f){r.drawElements(n,f,s,d*o),t.update(f,n,1)}function c(d,f,m){m!==0&&(r.drawElementsInstanced(n,f,s,d*o,m),t.update(f,n,m))}function u(d,f,m){if(m===0)return;e.get("WEBGL_multi_draw").multiDrawElementsWEBGL(n,f,0,s,d,0,m);let p=0;for(let g=0;g<m;g++)p+=f[g];t.update(p,n,1)}function h(d,f,m,v){if(m===0)return;const p=e.get("WEBGL_multi_draw");if(p===null)for(let g=0;g<d.length;g++)c(d[g]/o,f[g],v[g]);else{p.multiDrawElementsInstancedWEBGL(n,f,0,s,d,0,v,0,m);let g=0;for(let _=0;_<m;_++)g+=f[_]*v[_];t.update(g,n,1)}}this.setMode=i,this.setIndex=a,this.render=l,this.renderInstances=c,this.renderMultiDraw=u,this.renderMultiDrawInstances=h}function Gw(r){const e={geometries:0,textures:0},t={frame:0,calls:0,triangles:0,points:0,lines:0};function n(s,o,a){switch(t.calls++,o){case r.TRIANGLES:t.triangles+=a*(s/3);break;case r.LINES:t.lines+=a*(s/2);break;case r.LINE_STRIP:t.lines+=a*(s-1);break;case r.LINE_LOOP:t.lines+=a*s;break;case r.POINTS:t.points+=a*s;break;default:console.error("THREE.WebGLInfo: Unknown draw mode:",o);break}}function i(){t.calls=0,t.triangles=0,t.points=0,t.lines=0}return{memory:e,render:t,programs:null,autoReset:!0,reset:i,update:n}}function Vw(r,e,t){const n=new WeakMap,i=new Ht;function s(o,a,l){const c=o.morphTargetInfluences,u=a.morphAttributes.position||a.morphAttributes.normal||a.morphAttributes.color,h=u!==void 0?u.length:0;let d=n.get(a);if(d===void 0||d.count!==h){let S=function(){b.dispose(),n.delete(a),a.removeEventListener("dispose",S)};d!==void 0&&d.texture.dispose();const f=a.morphAttributes.position!==void 0,m=a.morphAttributes.normal!==void 0,v=a.morphAttributes.color!==void 0,p=a.morphAttributes.position||[],g=a.morphAttributes.normal||[],_=a.morphAttributes.color||[];let x=0;f===!0&&(x=1),m===!0&&(x=2),v===!0&&(x=3);let y=a.attributes.position.count*x,T=1;y>e.maxTextureSize&&(T=Math.ceil(y/e.maxTextureSize),y=e.maxTextureSize);const A=new Float32Array(y*T*4*h),b=new kv(A,y,T,h);b.type=ss,b.needsUpdate=!0;const L=x*4;for(let M=0;M<h;M++){const R=p[M],U=g[M],H=_[M],F=y*T*4*M;for(let Y=0;Y<R.count;Y++){const D=Y*L;f===!0&&(i.fromBufferAttribute(R,Y),A[F+D+0]=i.x,A[F+D+1]=i.y,A[F+D+2]=i.z,A[F+D+3]=0),m===!0&&(i.fromBufferAttribute(U,Y),A[F+D+4]=i.x,A[F+D+5]=i.y,A[F+D+6]=i.z,A[F+D+7]=0),v===!0&&(i.fromBufferAttribute(H,Y),A[F+D+8]=i.x,A[F+D+9]=i.y,A[F+D+10]=i.z,A[F+D+11]=H.itemSize===4?i.w:1)}}d={count:h,texture:b,size:new vt(y,T)},n.set(a,d),a.addEventListener("dispose",S)}if(o.isInstancedMesh===!0&&o.morphTexture!==null)l.getUniforms().setValue(r,"morphTexture",o.morphTexture,t);else{let f=0;for(let v=0;v<c.length;v++)f+=c[v];const m=a.morphTargetsRelative?1:1-f;l.getUniforms().setValue(r,"morphTargetBaseInfluence",m),l.getUniforms().setValue(r,"morphTargetInfluences",c)}l.getUniforms().setValue(r,"morphTargetsTexture",d.texture,t),l.getUniforms().setValue(r,"morphTargetsTextureSize",d.size)}return{update:s}}function Xw(r,e,t,n){let i=new WeakMap;function s(l){const c=n.render.frame,u=l.geometry,h=e.get(l,u);if(i.get(h)!==c&&(e.update(h),i.set(h,c)),l.isInstancedMesh&&(l.hasEventListener("dispose",a)===!1&&l.addEventListener("dispose",a),i.get(l)!==c&&(t.update(l.instanceMatrix,r.ARRAY_BUFFER),l.instanceColor!==null&&t.update(l.instanceColor,r.ARRAY_BUFFER),i.set(l,c))),l.isSkinnedMesh){const d=l.skeleton;i.get(d)!==c&&(d.update(),i.set(d,c))}return h}function o(){i=new WeakMap}function a(l){const c=l.target;c.removeEventListener("dispose",a),t.remove(c.instanceMatrix),c.instanceColor!==null&&t.remove(c.instanceColor)}return{update:s,dispose:o}}const Xv=new Ri,s0=new zv(1,1),Yv=new kv,$v=new xM,qv=new Bv,o0=[],a0=[],l0=new Float32Array(16),c0=new Float32Array(9),u0=new Float32Array(4);function qa(r,e,t){const n=r[0];if(n<=0||n>0)return r;const i=e*t;let s=o0[i];if(s===void 0&&(s=new Float32Array(i),o0[i]=s),e!==0){n.toArray(s,0);for(let o=1,a=0;o!==e;++o)a+=t,r[o].toArray(s,a)}return s}function Hn(r,e){if(r.length!==e.length)return!1;for(let t=0,n=r.length;t<n;t++)if(r[t]!==e[t])return!1;return!0}function zn(r,e){for(let t=0,n=e.length;t<n;t++)r[t]=e[t]}function hh(r,e){let t=a0[e];t===void 0&&(t=new Int32Array(e),a0[e]=t);for(let n=0;n!==e;++n)t[n]=r.allocateTextureUnit();return t}function Yw(r,e){const t=this.cache;t[0]!==e&&(r.uniform1f(this.addr,e),t[0]=e)}function $w(r,e){const t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y)&&(r.uniform2f(this.addr,e.x,e.y),t[0]=e.x,t[1]=e.y);else{if(Hn(t,e))return;r.uniform2fv(this.addr,e),zn(t,e)}}function qw(r,e){const t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y||t[2]!==e.z)&&(r.uniform3f(this.addr,e.x,e.y,e.z),t[0]=e.x,t[1]=e.y,t[2]=e.z);else if(e.r!==void 0)(t[0]!==e.r||t[1]!==e.g||t[2]!==e.b)&&(r.uniform3f(this.addr,e.r,e.g,e.b),t[0]=e.r,t[1]=e.g,t[2]=e.b);else{if(Hn(t,e))return;r.uniform3fv(this.addr,e),zn(t,e)}}function jw(r,e){const t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y||t[2]!==e.z||t[3]!==e.w)&&(r.uniform4f(this.addr,e.x,e.y,e.z,e.w),t[0]=e.x,t[1]=e.y,t[2]=e.z,t[3]=e.w);else{if(Hn(t,e))return;r.uniform4fv(this.addr,e),zn(t,e)}}function Kw(r,e){const t=this.cache,n=e.elements;if(n===void 0){if(Hn(t,e))return;r.uniformMatrix2fv(this.addr,!1,e),zn(t,e)}else{if(Hn(t,n))return;u0.set(n),r.uniformMatrix2fv(this.addr,!1,u0),zn(t,n)}}function Zw(r,e){const t=this.cache,n=e.elements;if(n===void 0){if(Hn(t,e))return;r.uniformMatrix3fv(this.addr,!1,e),zn(t,e)}else{if(Hn(t,n))return;c0.set(n),r.uniformMatrix3fv(this.addr,!1,c0),zn(t,n)}}function Jw(r,e){const t=this.cache,n=e.elements;if(n===void 0){if(Hn(t,e))return;r.uniformMatrix4fv(this.addr,!1,e),zn(t,e)}else{if(Hn(t,n))return;l0.set(n),r.uniformMatrix4fv(this.addr,!1,l0),zn(t,n)}}function Qw(r,e){const t=this.cache;t[0]!==e&&(r.uniform1i(this.addr,e),t[0]=e)}function e1(r,e){const t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y)&&(r.uniform2i(this.addr,e.x,e.y),t[0]=e.x,t[1]=e.y);else{if(Hn(t,e))return;r.uniform2iv(this.addr,e),zn(t,e)}}function t1(r,e){const t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y||t[2]!==e.z)&&(r.uniform3i(this.addr,e.x,e.y,e.z),t[0]=e.x,t[1]=e.y,t[2]=e.z);else{if(Hn(t,e))return;r.uniform3iv(this.addr,e),zn(t,e)}}function n1(r,e){const t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y||t[2]!==e.z||t[3]!==e.w)&&(r.uniform4i(this.addr,e.x,e.y,e.z,e.w),t[0]=e.x,t[1]=e.y,t[2]=e.z,t[3]=e.w);else{if(Hn(t,e))return;r.uniform4iv(this.addr,e),zn(t,e)}}function i1(r,e){const t=this.cache;t[0]!==e&&(r.uniform1ui(this.addr,e),t[0]=e)}function r1(r,e){const t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y)&&(r.uniform2ui(this.addr,e.x,e.y),t[0]=e.x,t[1]=e.y);else{if(Hn(t,e))return;r.uniform2uiv(this.addr,e),zn(t,e)}}function s1(r,e){const t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y||t[2]!==e.z)&&(r.uniform3ui(this.addr,e.x,e.y,e.z),t[0]=e.x,t[1]=e.y,t[2]=e.z);else{if(Hn(t,e))return;r.uniform3uiv(this.addr,e),zn(t,e)}}function o1(r,e){const t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y||t[2]!==e.z||t[3]!==e.w)&&(r.uniform4ui(this.addr,e.x,e.y,e.z,e.w),t[0]=e.x,t[1]=e.y,t[2]=e.z,t[3]=e.w);else{if(Hn(t,e))return;r.uniform4uiv(this.addr,e),zn(t,e)}}function a1(r,e,t){const n=this.cache,i=t.allocateTextureUnit();n[0]!==i&&(r.uniform1i(this.addr,i),n[0]=i);let s;this.type===r.SAMPLER_2D_SHADOW?(s0.compareFunction=Cv,s=s0):s=Xv,t.setTexture2D(e||s,i)}function l1(r,e,t){const n=this.cache,i=t.allocateTextureUnit();n[0]!==i&&(r.uniform1i(this.addr,i),n[0]=i),t.setTexture3D(e||$v,i)}function c1(r,e,t){const n=this.cache,i=t.allocateTextureUnit();n[0]!==i&&(r.uniform1i(this.addr,i),n[0]=i),t.setTextureCube(e||qv,i)}function u1(r,e,t){const n=this.cache,i=t.allocateTextureUnit();n[0]!==i&&(r.uniform1i(this.addr,i),n[0]=i),t.setTexture2DArray(e||Yv,i)}function h1(r){switch(r){case 5126:return Yw;case 35664:return $w;case 35665:return qw;case 35666:return jw;case 35674:return Kw;case 35675:return Zw;case 35676:return Jw;case 5124:case 35670:return Qw;case 35667:case 35671:return e1;case 35668:case 35672:return t1;case 35669:case 35673:return n1;case 5125:return i1;case 36294:return r1;case 36295:return s1;case 36296:return o1;case 35678:case 36198:case 36298:case 36306:case 35682:return a1;case 35679:case 36299:case 36307:return l1;case 35680:case 36300:case 36308:case 36293:return c1;case 36289:case 36303:case 36311:case 36292:return u1}}function d1(r,e){r.uniform1fv(this.addr,e)}function f1(r,e){const t=qa(e,this.size,2);r.uniform2fv(this.addr,t)}function p1(r,e){const t=qa(e,this.size,3);r.uniform3fv(this.addr,t)}function m1(r,e){const t=qa(e,this.size,4);r.uniform4fv(this.addr,t)}function g1(r,e){const t=qa(e,this.size,4);r.uniformMatrix2fv(this.addr,!1,t)}function v1(r,e){const t=qa(e,this.size,9);r.uniformMatrix3fv(this.addr,!1,t)}function _1(r,e){const t=qa(e,this.size,16);r.uniformMatrix4fv(this.addr,!1,t)}function x1(r,e){r.uniform1iv(this.addr,e)}function y1(r,e){r.uniform2iv(this.addr,e)}function M1(r,e){r.uniform3iv(this.addr,e)}function S1(r,e){r.uniform4iv(this.addr,e)}function b1(r,e){r.uniform1uiv(this.addr,e)}function w1(r,e){r.uniform2uiv(this.addr,e)}function T1(r,e){r.uniform3uiv(this.addr,e)}function E1(r,e){r.uniform4uiv(this.addr,e)}function A1(r,e,t){const n=this.cache,i=e.length,s=hh(t,i);Hn(n,s)||(r.uniform1iv(this.addr,s),zn(n,s));for(let o=0;o!==i;++o)t.setTexture2D(e[o]||Xv,s[o])}function C1(r,e,t){const n=this.cache,i=e.length,s=hh(t,i);Hn(n,s)||(r.uniform1iv(this.addr,s),zn(n,s));for(let o=0;o!==i;++o)t.setTexture3D(e[o]||$v,s[o])}function R1(r,e,t){const n=this.cache,i=e.length,s=hh(t,i);Hn(n,s)||(r.uniform1iv(this.addr,s),zn(n,s));for(let o=0;o!==i;++o)t.setTextureCube(e[o]||qv,s[o])}function P1(r,e,t){const n=this.cache,i=e.length,s=hh(t,i);Hn(n,s)||(r.uniform1iv(this.addr,s),zn(n,s));for(let o=0;o!==i;++o)t.setTexture2DArray(e[o]||Yv,s[o])}function k1(r){switch(r){case 5126:return d1;case 35664:return f1;case 35665:return p1;case 35666:return m1;case 35674:return g1;case 35675:return v1;case 35676:return _1;case 5124:case 35670:return x1;case 35667:case 35671:return y1;case 35668:case 35672:return M1;case 35669:case 35673:return S1;case 5125:return b1;case 36294:return w1;case 36295:return T1;case 36296:return E1;case 35678:case 36198:case 36298:case 36306:case 35682:return A1;case 35679:case 36299:case 36307:return C1;case 35680:case 36300:case 36308:case 36293:return R1;case 36289:case 36303:case 36311:case 36292:return P1}}class L1{constructor(e,t,n){this.id=e,this.addr=n,this.cache=[],this.type=t.type,this.setValue=h1(t.type)}}class I1{constructor(e,t,n){this.id=e,this.addr=n,this.cache=[],this.type=t.type,this.size=t.size,this.setValue=k1(t.type)}}class D1{constructor(e){this.id=e,this.seq=[],this.map={}}setValue(e,t,n){const i=this.seq;for(let s=0,o=i.length;s!==o;++s){const a=i[s];a.setValue(e,t[a.id],n)}}}const sd=/(\w+)(\])?(\[|\.)?/g;function h0(r,e){r.seq.push(e),r.map[e.id]=e}function N1(r,e,t){const n=r.name,i=n.length;for(sd.lastIndex=0;;){const s=sd.exec(n),o=sd.lastIndex;let a=s[1];const l=s[2]==="]",c=s[3];if(l&&(a=a|0),c===void 0||c==="["&&o+2===i){h0(t,c===void 0?new L1(a,r,e):new I1(a,r,e));break}else{let h=t.map[a];h===void 0&&(h=new D1(a),h0(t,h)),t=h}}}class Tu{constructor(e,t){this.seq=[],this.map={};const n=e.getProgramParameter(t,e.ACTIVE_UNIFORMS);for(let i=0;i<n;++i){const s=e.getActiveUniform(t,i),o=e.getUniformLocation(t,s.name);N1(s,o,this)}}setValue(e,t,n,i){const s=this.map[t];s!==void 0&&s.setValue(e,n,i)}setOptional(e,t,n){const i=t[n];i!==void 0&&this.setValue(e,n,i)}static upload(e,t,n,i){for(let s=0,o=t.length;s!==o;++s){const a=t[s],l=n[a.id];l.needsUpdate!==!1&&a.setValue(e,l.value,i)}}static seqWithValue(e,t){const n=[];for(let i=0,s=e.length;i!==s;++i){const o=e[i];o.id in t&&n.push(o)}return n}}function d0(r,e,t){const n=r.createShader(e);return r.shaderSource(n,t),r.compileShader(n),n}const F1=37297;let U1=0;function B1(r,e){const t=r.split(`
`),n=[],i=Math.max(e-6,0),s=Math.min(e+6,t.length);for(let o=i;o<s;o++){const a=o+1;n.push(`${a===e?">":" "} ${a}: ${t[o]}`)}return n.join(`
`)}const f0=new Tt;function O1(r){Bt._getMatrix(f0,Bt.workingColorSpace,r);const e=`mat3( ${f0.elements.map(t=>t.toFixed(4))} )`;switch(Bt.getTransfer(r)){case Gu:return[e,"LinearTransferOETF"];case jt:return[e,"sRGBTransferOETF"];default:return console.warn("THREE.WebGLProgram: Unsupported color space: ",r),[e,"LinearTransferOETF"]}}function p0(r,e,t){const n=r.getShaderParameter(e,r.COMPILE_STATUS),i=r.getShaderInfoLog(e).trim();if(n&&i==="")return"";const s=/ERROR: 0:(\d+)/.exec(i);if(s){const o=parseInt(s[1]);return t.toUpperCase()+`

`+i+`

`+B1(r.getShaderSource(e),o)}else return i}function H1(r,e){const t=O1(e);return[`vec4 ${r}( vec4 value ) {`,`	return ${t[1]}( vec4( value.rgb * ${t[0]}, value.a ) );`,"}"].join(`
`)}function z1(r,e){let t;switch(e){case hv:t="Linear";break;case dv:t="Reinhard";break;case fv:t="Cineon";break;case ap:t="ACESFilmic";break;case pv:t="AgX";break;case mv:t="Neutral";break;case Fy:t="Custom";break;default:console.warn("THREE.WebGLProgram: Unsupported toneMapping:",e),t="Linear"}return"vec3 "+r+"( vec3 color ) { return "+t+"ToneMapping( color ); }"}const jc=new ne;function W1(){Bt.getLuminanceCoefficients(jc);const r=jc.x.toFixed(4),e=jc.y.toFixed(4),t=jc.z.toFixed(4);return["float luminance( const in vec3 rgb ) {",`	const vec3 weights = vec3( ${r}, ${e}, ${t} );`,"	return dot( weights, rgb );","}"].join(`
`)}function G1(r){return[r.extensionClipCullDistance?"#extension GL_ANGLE_clip_cull_distance : require":"",r.extensionMultiDraw?"#extension GL_ANGLE_multi_draw : require":""].filter(Ml).join(`
`)}function V1(r){const e=[];for(const t in r){const n=r[t];n!==!1&&e.push("#define "+t+" "+n)}return e.join(`
`)}function X1(r,e){const t={},n=r.getProgramParameter(e,r.ACTIVE_ATTRIBUTES);for(let i=0;i<n;i++){const s=r.getActiveAttrib(e,i),o=s.name;let a=1;s.type===r.FLOAT_MAT2&&(a=2),s.type===r.FLOAT_MAT3&&(a=3),s.type===r.FLOAT_MAT4&&(a=4),t[o]={type:s.type,location:r.getAttribLocation(e,o),locationSize:a}}return t}function Ml(r){return r!==""}function m0(r,e){const t=e.numSpotLightShadows+e.numSpotLightMaps-e.numSpotLightShadowsWithMaps;return r.replace(/NUM_DIR_LIGHTS/g,e.numDirLights).replace(/NUM_SPOT_LIGHTS/g,e.numSpotLights).replace(/NUM_SPOT_LIGHT_MAPS/g,e.numSpotLightMaps).replace(/NUM_SPOT_LIGHT_COORDS/g,t).replace(/NUM_RECT_AREA_LIGHTS/g,e.numRectAreaLights).replace(/NUM_POINT_LIGHTS/g,e.numPointLights).replace(/NUM_HEMI_LIGHTS/g,e.numHemiLights).replace(/NUM_DIR_LIGHT_SHADOWS/g,e.numDirLightShadows).replace(/NUM_SPOT_LIGHT_SHADOWS_WITH_MAPS/g,e.numSpotLightShadowsWithMaps).replace(/NUM_SPOT_LIGHT_SHADOWS/g,e.numSpotLightShadows).replace(/NUM_POINT_LIGHT_SHADOWS/g,e.numPointLightShadows)}function g0(r,e){return r.replace(/NUM_CLIPPING_PLANES/g,e.numClippingPlanes).replace(/UNION_CLIPPING_PLANES/g,e.numClippingPlanes-e.numClipIntersection)}const Y1=/^[ \t]*#include +<([\w\d./]+)>/gm;function bf(r){return r.replace(Y1,q1)}const $1=new Map;function q1(r,e){let t=Et[e];if(t===void 0){const n=$1.get(e);if(n!==void 0)t=Et[n],console.warn('THREE.WebGLRenderer: Shader chunk "%s" has been deprecated. Use "%s" instead.',e,n);else throw new Error("Can not resolve #include <"+e+">")}return bf(t)}const j1=/#pragma unroll_loop_start\s+for\s*\(\s*int\s+i\s*=\s*(\d+)\s*;\s*i\s*<\s*(\d+)\s*;\s*i\s*\+\+\s*\)\s*{([\s\S]+?)}\s+#pragma unroll_loop_end/g;function v0(r){return r.replace(j1,K1)}function K1(r,e,t,n){let i="";for(let s=parseInt(e);s<parseInt(t);s++)i+=n.replace(/\[\s*i\s*\]/g,"[ "+s+" ]").replace(/UNROLLED_LOOP_INDEX/g,s);return i}function _0(r){let e=`precision ${r.precision} float;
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
#define LOW_PRECISION`),e}function Z1(r){let e="SHADOWMAP_TYPE_BASIC";return r.shadowMapType===cv?e="SHADOWMAP_TYPE_PCF":r.shadowMapType===my?e="SHADOWMAP_TYPE_PCF_SOFT":r.shadowMapType===Jr&&(e="SHADOWMAP_TYPE_VSM"),e}function J1(r){let e="ENVMAP_TYPE_CUBE";if(r.envMap)switch(r.envMapMode){case Na:case Fa:e="ENVMAP_TYPE_CUBE";break;case uh:e="ENVMAP_TYPE_CUBE_UV";break}return e}function Q1(r){let e="ENVMAP_MODE_REFLECTION";if(r.envMap)switch(r.envMapMode){case Fa:e="ENVMAP_MODE_REFRACTION";break}return e}function eT(r){let e="ENVMAP_BLENDING_NONE";if(r.envMap)switch(r.combine){case uv:e="ENVMAP_BLENDING_MULTIPLY";break;case Dy:e="ENVMAP_BLENDING_MIX";break;case Ny:e="ENVMAP_BLENDING_ADD";break}return e}function tT(r){const e=r.envMapCubeUVHeight;if(e===null)return null;const t=Math.log2(e)-2,n=1/e;return{texelWidth:1/(3*Math.max(Math.pow(2,t),112)),texelHeight:n,maxMip:t}}function nT(r,e,t,n){const i=r.getContext(),s=t.defines;let o=t.vertexShader,a=t.fragmentShader;const l=Z1(t),c=J1(t),u=Q1(t),h=eT(t),d=tT(t),f=G1(t),m=V1(s),v=i.createProgram();let p,g,_=t.glslVersion?"#version "+t.glslVersion+`
`:"";t.isRawShaderMaterial?(p=["#define SHADER_TYPE "+t.shaderType,"#define SHADER_NAME "+t.shaderName,m].filter(Ml).join(`
`),p.length>0&&(p+=`
`),g=["#define SHADER_TYPE "+t.shaderType,"#define SHADER_NAME "+t.shaderName,m].filter(Ml).join(`
`),g.length>0&&(g+=`
`)):(p=[_0(t),"#define SHADER_TYPE "+t.shaderType,"#define SHADER_NAME "+t.shaderName,m,t.extensionClipCullDistance?"#define USE_CLIP_DISTANCE":"",t.batching?"#define USE_BATCHING":"",t.batchingColor?"#define USE_BATCHING_COLOR":"",t.instancing?"#define USE_INSTANCING":"",t.instancingColor?"#define USE_INSTANCING_COLOR":"",t.instancingMorph?"#define USE_INSTANCING_MORPH":"",t.useFog&&t.fog?"#define USE_FOG":"",t.useFog&&t.fogExp2?"#define FOG_EXP2":"",t.map?"#define USE_MAP":"",t.envMap?"#define USE_ENVMAP":"",t.envMap?"#define "+u:"",t.lightMap?"#define USE_LIGHTMAP":"",t.aoMap?"#define USE_AOMAP":"",t.bumpMap?"#define USE_BUMPMAP":"",t.normalMap?"#define USE_NORMALMAP":"",t.normalMapObjectSpace?"#define USE_NORMALMAP_OBJECTSPACE":"",t.normalMapTangentSpace?"#define USE_NORMALMAP_TANGENTSPACE":"",t.displacementMap?"#define USE_DISPLACEMENTMAP":"",t.emissiveMap?"#define USE_EMISSIVEMAP":"",t.anisotropy?"#define USE_ANISOTROPY":"",t.anisotropyMap?"#define USE_ANISOTROPYMAP":"",t.clearcoatMap?"#define USE_CLEARCOATMAP":"",t.clearcoatRoughnessMap?"#define USE_CLEARCOAT_ROUGHNESSMAP":"",t.clearcoatNormalMap?"#define USE_CLEARCOAT_NORMALMAP":"",t.iridescenceMap?"#define USE_IRIDESCENCEMAP":"",t.iridescenceThicknessMap?"#define USE_IRIDESCENCE_THICKNESSMAP":"",t.specularMap?"#define USE_SPECULARMAP":"",t.specularColorMap?"#define USE_SPECULAR_COLORMAP":"",t.specularIntensityMap?"#define USE_SPECULAR_INTENSITYMAP":"",t.roughnessMap?"#define USE_ROUGHNESSMAP":"",t.metalnessMap?"#define USE_METALNESSMAP":"",t.alphaMap?"#define USE_ALPHAMAP":"",t.alphaHash?"#define USE_ALPHAHASH":"",t.transmission?"#define USE_TRANSMISSION":"",t.transmissionMap?"#define USE_TRANSMISSIONMAP":"",t.thicknessMap?"#define USE_THICKNESSMAP":"",t.sheenColorMap?"#define USE_SHEEN_COLORMAP":"",t.sheenRoughnessMap?"#define USE_SHEEN_ROUGHNESSMAP":"",t.mapUv?"#define MAP_UV "+t.mapUv:"",t.alphaMapUv?"#define ALPHAMAP_UV "+t.alphaMapUv:"",t.lightMapUv?"#define LIGHTMAP_UV "+t.lightMapUv:"",t.aoMapUv?"#define AOMAP_UV "+t.aoMapUv:"",t.emissiveMapUv?"#define EMISSIVEMAP_UV "+t.emissiveMapUv:"",t.bumpMapUv?"#define BUMPMAP_UV "+t.bumpMapUv:"",t.normalMapUv?"#define NORMALMAP_UV "+t.normalMapUv:"",t.displacementMapUv?"#define DISPLACEMENTMAP_UV "+t.displacementMapUv:"",t.metalnessMapUv?"#define METALNESSMAP_UV "+t.metalnessMapUv:"",t.roughnessMapUv?"#define ROUGHNESSMAP_UV "+t.roughnessMapUv:"",t.anisotropyMapUv?"#define ANISOTROPYMAP_UV "+t.anisotropyMapUv:"",t.clearcoatMapUv?"#define CLEARCOATMAP_UV "+t.clearcoatMapUv:"",t.clearcoatNormalMapUv?"#define CLEARCOAT_NORMALMAP_UV "+t.clearcoatNormalMapUv:"",t.clearcoatRoughnessMapUv?"#define CLEARCOAT_ROUGHNESSMAP_UV "+t.clearcoatRoughnessMapUv:"",t.iridescenceMapUv?"#define IRIDESCENCEMAP_UV "+t.iridescenceMapUv:"",t.iridescenceThicknessMapUv?"#define IRIDESCENCE_THICKNESSMAP_UV "+t.iridescenceThicknessMapUv:"",t.sheenColorMapUv?"#define SHEEN_COLORMAP_UV "+t.sheenColorMapUv:"",t.sheenRoughnessMapUv?"#define SHEEN_ROUGHNESSMAP_UV "+t.sheenRoughnessMapUv:"",t.specularMapUv?"#define SPECULARMAP_UV "+t.specularMapUv:"",t.specularColorMapUv?"#define SPECULAR_COLORMAP_UV "+t.specularColorMapUv:"",t.specularIntensityMapUv?"#define SPECULAR_INTENSITYMAP_UV "+t.specularIntensityMapUv:"",t.transmissionMapUv?"#define TRANSMISSIONMAP_UV "+t.transmissionMapUv:"",t.thicknessMapUv?"#define THICKNESSMAP_UV "+t.thicknessMapUv:"",t.vertexTangents&&t.flatShading===!1?"#define USE_TANGENT":"",t.vertexColors?"#define USE_COLOR":"",t.vertexAlphas?"#define USE_COLOR_ALPHA":"",t.vertexUv1s?"#define USE_UV1":"",t.vertexUv2s?"#define USE_UV2":"",t.vertexUv3s?"#define USE_UV3":"",t.pointsUvs?"#define USE_POINTS_UV":"",t.flatShading?"#define FLAT_SHADED":"",t.skinning?"#define USE_SKINNING":"",t.morphTargets?"#define USE_MORPHTARGETS":"",t.morphNormals&&t.flatShading===!1?"#define USE_MORPHNORMALS":"",t.morphColors?"#define USE_MORPHCOLORS":"",t.morphTargetsCount>0?"#define MORPHTARGETS_TEXTURE_STRIDE "+t.morphTextureStride:"",t.morphTargetsCount>0?"#define MORPHTARGETS_COUNT "+t.morphTargetsCount:"",t.doubleSided?"#define DOUBLE_SIDED":"",t.flipSided?"#define FLIP_SIDED":"",t.shadowMapEnabled?"#define USE_SHADOWMAP":"",t.shadowMapEnabled?"#define "+l:"",t.sizeAttenuation?"#define USE_SIZEATTENUATION":"",t.numLightProbes>0?"#define USE_LIGHT_PROBES":"",t.logarithmicDepthBuffer?"#define USE_LOGDEPTHBUF":"",t.reverseDepthBuffer?"#define USE_REVERSEDEPTHBUF":"","uniform mat4 modelMatrix;","uniform mat4 modelViewMatrix;","uniform mat4 projectionMatrix;","uniform mat4 viewMatrix;","uniform mat3 normalMatrix;","uniform vec3 cameraPosition;","uniform bool isOrthographic;","#ifdef USE_INSTANCING","	attribute mat4 instanceMatrix;","#endif","#ifdef USE_INSTANCING_COLOR","	attribute vec3 instanceColor;","#endif","#ifdef USE_INSTANCING_MORPH","	uniform sampler2D morphTexture;","#endif","attribute vec3 position;","attribute vec3 normal;","attribute vec2 uv;","#ifdef USE_UV1","	attribute vec2 uv1;","#endif","#ifdef USE_UV2","	attribute vec2 uv2;","#endif","#ifdef USE_UV3","	attribute vec2 uv3;","#endif","#ifdef USE_TANGENT","	attribute vec4 tangent;","#endif","#if defined( USE_COLOR_ALPHA )","	attribute vec4 color;","#elif defined( USE_COLOR )","	attribute vec3 color;","#endif","#ifdef USE_SKINNING","	attribute vec4 skinIndex;","	attribute vec4 skinWeight;","#endif",`
`].filter(Ml).join(`
`),g=[_0(t),"#define SHADER_TYPE "+t.shaderType,"#define SHADER_NAME "+t.shaderName,m,t.useFog&&t.fog?"#define USE_FOG":"",t.useFog&&t.fogExp2?"#define FOG_EXP2":"",t.alphaToCoverage?"#define ALPHA_TO_COVERAGE":"",t.map?"#define USE_MAP":"",t.matcap?"#define USE_MATCAP":"",t.envMap?"#define USE_ENVMAP":"",t.envMap?"#define "+c:"",t.envMap?"#define "+u:"",t.envMap?"#define "+h:"",d?"#define CUBEUV_TEXEL_WIDTH "+d.texelWidth:"",d?"#define CUBEUV_TEXEL_HEIGHT "+d.texelHeight:"",d?"#define CUBEUV_MAX_MIP "+d.maxMip+".0":"",t.lightMap?"#define USE_LIGHTMAP":"",t.aoMap?"#define USE_AOMAP":"",t.bumpMap?"#define USE_BUMPMAP":"",t.normalMap?"#define USE_NORMALMAP":"",t.normalMapObjectSpace?"#define USE_NORMALMAP_OBJECTSPACE":"",t.normalMapTangentSpace?"#define USE_NORMALMAP_TANGENTSPACE":"",t.emissiveMap?"#define USE_EMISSIVEMAP":"",t.anisotropy?"#define USE_ANISOTROPY":"",t.anisotropyMap?"#define USE_ANISOTROPYMAP":"",t.clearcoat?"#define USE_CLEARCOAT":"",t.clearcoatMap?"#define USE_CLEARCOATMAP":"",t.clearcoatRoughnessMap?"#define USE_CLEARCOAT_ROUGHNESSMAP":"",t.clearcoatNormalMap?"#define USE_CLEARCOAT_NORMALMAP":"",t.dispersion?"#define USE_DISPERSION":"",t.iridescence?"#define USE_IRIDESCENCE":"",t.iridescenceMap?"#define USE_IRIDESCENCEMAP":"",t.iridescenceThicknessMap?"#define USE_IRIDESCENCE_THICKNESSMAP":"",t.specularMap?"#define USE_SPECULARMAP":"",t.specularColorMap?"#define USE_SPECULAR_COLORMAP":"",t.specularIntensityMap?"#define USE_SPECULAR_INTENSITYMAP":"",t.roughnessMap?"#define USE_ROUGHNESSMAP":"",t.metalnessMap?"#define USE_METALNESSMAP":"",t.alphaMap?"#define USE_ALPHAMAP":"",t.alphaTest?"#define USE_ALPHATEST":"",t.alphaHash?"#define USE_ALPHAHASH":"",t.sheen?"#define USE_SHEEN":"",t.sheenColorMap?"#define USE_SHEEN_COLORMAP":"",t.sheenRoughnessMap?"#define USE_SHEEN_ROUGHNESSMAP":"",t.transmission?"#define USE_TRANSMISSION":"",t.transmissionMap?"#define USE_TRANSMISSIONMAP":"",t.thicknessMap?"#define USE_THICKNESSMAP":"",t.vertexTangents&&t.flatShading===!1?"#define USE_TANGENT":"",t.vertexColors||t.instancingColor||t.batchingColor?"#define USE_COLOR":"",t.vertexAlphas?"#define USE_COLOR_ALPHA":"",t.vertexUv1s?"#define USE_UV1":"",t.vertexUv2s?"#define USE_UV2":"",t.vertexUv3s?"#define USE_UV3":"",t.pointsUvs?"#define USE_POINTS_UV":"",t.gradientMap?"#define USE_GRADIENTMAP":"",t.flatShading?"#define FLAT_SHADED":"",t.doubleSided?"#define DOUBLE_SIDED":"",t.flipSided?"#define FLIP_SIDED":"",t.shadowMapEnabled?"#define USE_SHADOWMAP":"",t.shadowMapEnabled?"#define "+l:"",t.premultipliedAlpha?"#define PREMULTIPLIED_ALPHA":"",t.numLightProbes>0?"#define USE_LIGHT_PROBES":"",t.decodeVideoTexture?"#define DECODE_VIDEO_TEXTURE":"",t.decodeVideoTextureEmissive?"#define DECODE_VIDEO_TEXTURE_EMISSIVE":"",t.logarithmicDepthBuffer?"#define USE_LOGDEPTHBUF":"",t.reverseDepthBuffer?"#define USE_REVERSEDEPTHBUF":"","uniform mat4 viewMatrix;","uniform vec3 cameraPosition;","uniform bool isOrthographic;",t.toneMapping!==Ds?"#define TONE_MAPPING":"",t.toneMapping!==Ds?Et.tonemapping_pars_fragment:"",t.toneMapping!==Ds?z1("toneMapping",t.toneMapping):"",t.dithering?"#define DITHERING":"",t.opaque?"#define OPAQUE":"",Et.colorspace_pars_fragment,H1("linearToOutputTexel",t.outputColorSpace),W1(),t.useDepthPacking?"#define DEPTH_PACKING "+t.depthPacking:"",`
`].filter(Ml).join(`
`)),o=bf(o),o=m0(o,t),o=g0(o,t),a=bf(a),a=m0(a,t),a=g0(a,t),o=v0(o),a=v0(a),t.isRawShaderMaterial!==!0&&(_=`#version 300 es
`,p=[f,"#define attribute in","#define varying out","#define texture2D texture"].join(`
`)+`
`+p,g=["#define varying in",t.glslVersion===Mm?"":"layout(location = 0) out highp vec4 pc_fragColor;",t.glslVersion===Mm?"":"#define gl_FragColor pc_fragColor","#define gl_FragDepthEXT gl_FragDepth","#define texture2D texture","#define textureCube texture","#define texture2DProj textureProj","#define texture2DLodEXT textureLod","#define texture2DProjLodEXT textureProjLod","#define textureCubeLodEXT textureLod","#define texture2DGradEXT textureGrad","#define texture2DProjGradEXT textureProjGrad","#define textureCubeGradEXT textureGrad"].join(`
`)+`
`+g);const x=_+p+o,y=_+g+a,T=d0(i,i.VERTEX_SHADER,x),A=d0(i,i.FRAGMENT_SHADER,y);i.attachShader(v,T),i.attachShader(v,A),t.index0AttributeName!==void 0?i.bindAttribLocation(v,0,t.index0AttributeName):t.morphTargets===!0&&i.bindAttribLocation(v,0,"position"),i.linkProgram(v);function b(R){if(r.debug.checkShaderErrors){const U=i.getProgramInfoLog(v).trim(),H=i.getShaderInfoLog(T).trim(),F=i.getShaderInfoLog(A).trim();let Y=!0,D=!0;if(i.getProgramParameter(v,i.LINK_STATUS)===!1)if(Y=!1,typeof r.debug.onShaderError=="function")r.debug.onShaderError(i,v,T,A);else{const G=p0(i,T,"vertex"),N=p0(i,A,"fragment");console.error("THREE.WebGLProgram: Shader Error "+i.getError()+" - VALIDATE_STATUS "+i.getProgramParameter(v,i.VALIDATE_STATUS)+`

Material Name: `+R.name+`
Material Type: `+R.type+`

Program Info Log: `+U+`
`+G+`
`+N)}else U!==""?console.warn("THREE.WebGLProgram: Program Info Log:",U):(H===""||F==="")&&(D=!1);D&&(R.diagnostics={runnable:Y,programLog:U,vertexShader:{log:H,prefix:p},fragmentShader:{log:F,prefix:g}})}i.deleteShader(T),i.deleteShader(A),L=new Tu(i,v),S=X1(i,v)}let L;this.getUniforms=function(){return L===void 0&&b(this),L};let S;this.getAttributes=function(){return S===void 0&&b(this),S};let M=t.rendererExtensionParallelShaderCompile===!1;return this.isReady=function(){return M===!1&&(M=i.getProgramParameter(v,F1)),M},this.destroy=function(){n.releaseStatesOfProgram(this),i.deleteProgram(v),this.program=void 0},this.type=t.shaderType,this.name=t.shaderName,this.id=U1++,this.cacheKey=e,this.usedTimes=1,this.program=v,this.vertexShader=T,this.fragmentShader=A,this}let iT=0;class rT{constructor(){this.shaderCache=new Map,this.materialCache=new Map}update(e){const t=e.vertexShader,n=e.fragmentShader,i=this._getShaderStage(t),s=this._getShaderStage(n),o=this._getShaderCacheForMaterial(e);return o.has(i)===!1&&(o.add(i),i.usedTimes++),o.has(s)===!1&&(o.add(s),s.usedTimes++),this}remove(e){const t=this.materialCache.get(e);for(const n of t)n.usedTimes--,n.usedTimes===0&&this.shaderCache.delete(n.code);return this.materialCache.delete(e),this}getVertexShaderID(e){return this._getShaderStage(e.vertexShader).id}getFragmentShaderID(e){return this._getShaderStage(e.fragmentShader).id}dispose(){this.shaderCache.clear(),this.materialCache.clear()}_getShaderCacheForMaterial(e){const t=this.materialCache;let n=t.get(e);return n===void 0&&(n=new Set,t.set(e,n)),n}_getShaderStage(e){const t=this.shaderCache;let n=t.get(e);return n===void 0&&(n=new sT(e),t.set(e,n)),n}}class sT{constructor(e){this.id=iT++,this.code=e,this.usedTimes=0}}function oT(r,e,t,n,i,s,o){const a=new Lv,l=new rT,c=new Set,u=[],h=i.logarithmicDepthBuffer,d=i.vertexTextures;let f=i.precision;const m={MeshDepthMaterial:"depth",MeshDistanceMaterial:"distanceRGBA",MeshNormalMaterial:"normal",MeshBasicMaterial:"basic",MeshLambertMaterial:"lambert",MeshPhongMaterial:"phong",MeshToonMaterial:"toon",MeshStandardMaterial:"physical",MeshPhysicalMaterial:"physical",MeshMatcapMaterial:"matcap",LineBasicMaterial:"basic",LineDashedMaterial:"dashed",PointsMaterial:"points",ShadowMaterial:"shadow",SpriteMaterial:"sprite"};function v(S){return c.add(S),S===0?"uv":`uv${S}`}function p(S,M,R,U,H){const F=U.fog,Y=H.geometry,D=S.isMeshStandardMaterial?U.environment:null,G=(S.isMeshStandardMaterial?t:e).get(S.envMap||D),N=G&&G.mapping===uh?G.image.height:null,ie=m[S.type];S.precision!==null&&(f=i.getMaxPrecision(S.precision),f!==S.precision&&console.warn("THREE.WebGLProgram.getParameters:",S.precision,"not supported, using",f,"instead."));const k=Y.morphAttributes.position||Y.morphAttributes.normal||Y.morphAttributes.color,se=k!==void 0?k.length:0;let _e=0;Y.morphAttributes.position!==void 0&&(_e=1),Y.morphAttributes.normal!==void 0&&(_e=2),Y.morphAttributes.color!==void 0&&(_e=3);let Me,X,q,Q;if(ie){const Ve=Nr[ie];Me=Ve.vertexShader,X=Ve.fragmentShader}else Me=S.vertexShader,X=S.fragmentShader,l.update(S),q=l.getVertexShaderID(S),Q=l.getFragmentShaderID(S);const ee=r.getRenderTarget(),$=r.state.buffers.depth.getReversed(),V=H.isInstancedMesh===!0,te=H.isBatchedMesh===!0,le=!!S.map,ue=!!S.matcap,ge=!!G,I=!!S.aoMap,ye=!!S.lightMap,J=!!S.bumpMap,B=!!S.normalMap,be=!!S.displacementMap,Re=!!S.emissiveMap,Ae=!!S.metalnessMap,P=!!S.roughnessMap,E=S.anisotropy>0,j=S.clearcoat>0,ve=S.dispersion>0,fe=S.iridescence>0,me=S.sheen>0,he=S.transmission>0,Se=E&&!!S.anisotropyMap,ke=j&&!!S.clearcoatMap,st=j&&!!S.clearcoatNormalMap,Ee=j&&!!S.clearcoatRoughnessMap,De=fe&&!!S.iridescenceMap,$e=fe&&!!S.iridescenceThicknessMap,Qe=me&&!!S.sheenColorMap,ze=me&&!!S.sheenRoughnessMap,ft=!!S.specularMap,Be=!!S.specularColorMap,rt=!!S.specularIntensityMap,W=he&&!!S.transmissionMap,Pe=he&&!!S.thicknessMap,ce=!!S.gradientMap,pe=!!S.alphaMap,Oe=S.alphaTest>0,He=!!S.alphaHash,at=!!S.extensions;let bt=Ds;S.toneMapped&&(ee===null||ee.isXRRenderTarget===!0)&&(bt=r.toneMapping);const tn={shaderID:ie,shaderType:S.type,shaderName:S.name,vertexShader:Me,fragmentShader:X,defines:S.defines,customVertexShaderID:q,customFragmentShaderID:Q,isRawShaderMaterial:S.isRawShaderMaterial===!0,glslVersion:S.glslVersion,precision:f,batching:te,batchingColor:te&&H._colorsTexture!==null,instancing:V,instancingColor:V&&H.instanceColor!==null,instancingMorph:V&&H.morphTexture!==null,supportsVertexTextures:d,outputColorSpace:ee===null?r.outputColorSpace:ee.isXRRenderTarget===!0?ee.texture.colorSpace:Oa,alphaToCoverage:!!S.alphaToCoverage,map:le,matcap:ue,envMap:ge,envMapMode:ge&&G.mapping,envMapCubeUVHeight:N,aoMap:I,lightMap:ye,bumpMap:J,normalMap:B,displacementMap:d&&be,emissiveMap:Re,normalMapObjectSpace:B&&S.normalMapType===Hy,normalMapTangentSpace:B&&S.normalMapType===Av,metalnessMap:Ae,roughnessMap:P,anisotropy:E,anisotropyMap:Se,clearcoat:j,clearcoatMap:ke,clearcoatNormalMap:st,clearcoatRoughnessMap:Ee,dispersion:ve,iridescence:fe,iridescenceMap:De,iridescenceThicknessMap:$e,sheen:me,sheenColorMap:Qe,sheenRoughnessMap:ze,specularMap:ft,specularColorMap:Be,specularIntensityMap:rt,transmission:he,transmissionMap:W,thicknessMap:Pe,gradientMap:ce,opaque:S.transparent===!1&&S.blending===Ao&&S.alphaToCoverage===!1,alphaMap:pe,alphaTest:Oe,alphaHash:He,combine:S.combine,mapUv:le&&v(S.map.channel),aoMapUv:I&&v(S.aoMap.channel),lightMapUv:ye&&v(S.lightMap.channel),bumpMapUv:J&&v(S.bumpMap.channel),normalMapUv:B&&v(S.normalMap.channel),displacementMapUv:be&&v(S.displacementMap.channel),emissiveMapUv:Re&&v(S.emissiveMap.channel),metalnessMapUv:Ae&&v(S.metalnessMap.channel),roughnessMapUv:P&&v(S.roughnessMap.channel),anisotropyMapUv:Se&&v(S.anisotropyMap.channel),clearcoatMapUv:ke&&v(S.clearcoatMap.channel),clearcoatNormalMapUv:st&&v(S.clearcoatNormalMap.channel),clearcoatRoughnessMapUv:Ee&&v(S.clearcoatRoughnessMap.channel),iridescenceMapUv:De&&v(S.iridescenceMap.channel),iridescenceThicknessMapUv:$e&&v(S.iridescenceThicknessMap.channel),sheenColorMapUv:Qe&&v(S.sheenColorMap.channel),sheenRoughnessMapUv:ze&&v(S.sheenRoughnessMap.channel),specularMapUv:ft&&v(S.specularMap.channel),specularColorMapUv:Be&&v(S.specularColorMap.channel),specularIntensityMapUv:rt&&v(S.specularIntensityMap.channel),transmissionMapUv:W&&v(S.transmissionMap.channel),thicknessMapUv:Pe&&v(S.thicknessMap.channel),alphaMapUv:pe&&v(S.alphaMap.channel),vertexTangents:!!Y.attributes.tangent&&(B||E),vertexColors:S.vertexColors,vertexAlphas:S.vertexColors===!0&&!!Y.attributes.color&&Y.attributes.color.itemSize===4,pointsUvs:H.isPoints===!0&&!!Y.attributes.uv&&(le||pe),fog:!!F,useFog:S.fog===!0,fogExp2:!!F&&F.isFogExp2,flatShading:S.flatShading===!0,sizeAttenuation:S.sizeAttenuation===!0,logarithmicDepthBuffer:h,reverseDepthBuffer:$,skinning:H.isSkinnedMesh===!0,morphTargets:Y.morphAttributes.position!==void 0,morphNormals:Y.morphAttributes.normal!==void 0,morphColors:Y.morphAttributes.color!==void 0,morphTargetsCount:se,morphTextureStride:_e,numDirLights:M.directional.length,numPointLights:M.point.length,numSpotLights:M.spot.length,numSpotLightMaps:M.spotLightMap.length,numRectAreaLights:M.rectArea.length,numHemiLights:M.hemi.length,numDirLightShadows:M.directionalShadowMap.length,numPointLightShadows:M.pointShadowMap.length,numSpotLightShadows:M.spotShadowMap.length,numSpotLightShadowsWithMaps:M.numSpotLightShadowsWithMaps,numLightProbes:M.numLightProbes,numClippingPlanes:o.numPlanes,numClipIntersection:o.numIntersection,dithering:S.dithering,shadowMapEnabled:r.shadowMap.enabled&&R.length>0,shadowMapType:r.shadowMap.type,toneMapping:bt,decodeVideoTexture:le&&S.map.isVideoTexture===!0&&Bt.getTransfer(S.map.colorSpace)===jt,decodeVideoTextureEmissive:Re&&S.emissiveMap.isVideoTexture===!0&&Bt.getTransfer(S.emissiveMap.colorSpace)===jt,premultipliedAlpha:S.premultipliedAlpha,doubleSided:S.side===Zn,flipSided:S.side===gi,useDepthPacking:S.depthPacking>=0,depthPacking:S.depthPacking||0,index0AttributeName:S.index0AttributeName,extensionClipCullDistance:at&&S.extensions.clipCullDistance===!0&&n.has("WEBGL_clip_cull_distance"),extensionMultiDraw:(at&&S.extensions.multiDraw===!0||te)&&n.has("WEBGL_multi_draw"),rendererExtensionParallelShaderCompile:n.has("KHR_parallel_shader_compile"),customProgramCacheKey:S.customProgramCacheKey()};return tn.vertexUv1s=c.has(1),tn.vertexUv2s=c.has(2),tn.vertexUv3s=c.has(3),c.clear(),tn}function g(S){const M=[];if(S.shaderID?M.push(S.shaderID):(M.push(S.customVertexShaderID),M.push(S.customFragmentShaderID)),S.defines!==void 0)for(const R in S.defines)M.push(R),M.push(S.defines[R]);return S.isRawShaderMaterial===!1&&(_(M,S),x(M,S),M.push(r.outputColorSpace)),M.push(S.customProgramCacheKey),M.join()}function _(S,M){S.push(M.precision),S.push(M.outputColorSpace),S.push(M.envMapMode),S.push(M.envMapCubeUVHeight),S.push(M.mapUv),S.push(M.alphaMapUv),S.push(M.lightMapUv),S.push(M.aoMapUv),S.push(M.bumpMapUv),S.push(M.normalMapUv),S.push(M.displacementMapUv),S.push(M.emissiveMapUv),S.push(M.metalnessMapUv),S.push(M.roughnessMapUv),S.push(M.anisotropyMapUv),S.push(M.clearcoatMapUv),S.push(M.clearcoatNormalMapUv),S.push(M.clearcoatRoughnessMapUv),S.push(M.iridescenceMapUv),S.push(M.iridescenceThicknessMapUv),S.push(M.sheenColorMapUv),S.push(M.sheenRoughnessMapUv),S.push(M.specularMapUv),S.push(M.specularColorMapUv),S.push(M.specularIntensityMapUv),S.push(M.transmissionMapUv),S.push(M.thicknessMapUv),S.push(M.combine),S.push(M.fogExp2),S.push(M.sizeAttenuation),S.push(M.morphTargetsCount),S.push(M.morphAttributeCount),S.push(M.numDirLights),S.push(M.numPointLights),S.push(M.numSpotLights),S.push(M.numSpotLightMaps),S.push(M.numHemiLights),S.push(M.numRectAreaLights),S.push(M.numDirLightShadows),S.push(M.numPointLightShadows),S.push(M.numSpotLightShadows),S.push(M.numSpotLightShadowsWithMaps),S.push(M.numLightProbes),S.push(M.shadowMapType),S.push(M.toneMapping),S.push(M.numClippingPlanes),S.push(M.numClipIntersection),S.push(M.depthPacking)}function x(S,M){a.disableAll(),M.supportsVertexTextures&&a.enable(0),M.instancing&&a.enable(1),M.instancingColor&&a.enable(2),M.instancingMorph&&a.enable(3),M.matcap&&a.enable(4),M.envMap&&a.enable(5),M.normalMapObjectSpace&&a.enable(6),M.normalMapTangentSpace&&a.enable(7),M.clearcoat&&a.enable(8),M.iridescence&&a.enable(9),M.alphaTest&&a.enable(10),M.vertexColors&&a.enable(11),M.vertexAlphas&&a.enable(12),M.vertexUv1s&&a.enable(13),M.vertexUv2s&&a.enable(14),M.vertexUv3s&&a.enable(15),M.vertexTangents&&a.enable(16),M.anisotropy&&a.enable(17),M.alphaHash&&a.enable(18),M.batching&&a.enable(19),M.dispersion&&a.enable(20),M.batchingColor&&a.enable(21),S.push(a.mask),a.disableAll(),M.fog&&a.enable(0),M.useFog&&a.enable(1),M.flatShading&&a.enable(2),M.logarithmicDepthBuffer&&a.enable(3),M.reverseDepthBuffer&&a.enable(4),M.skinning&&a.enable(5),M.morphTargets&&a.enable(6),M.morphNormals&&a.enable(7),M.morphColors&&a.enable(8),M.premultipliedAlpha&&a.enable(9),M.shadowMapEnabled&&a.enable(10),M.doubleSided&&a.enable(11),M.flipSided&&a.enable(12),M.useDepthPacking&&a.enable(13),M.dithering&&a.enable(14),M.transmission&&a.enable(15),M.sheen&&a.enable(16),M.opaque&&a.enable(17),M.pointsUvs&&a.enable(18),M.decodeVideoTexture&&a.enable(19),M.decodeVideoTextureEmissive&&a.enable(20),M.alphaToCoverage&&a.enable(21),S.push(a.mask)}function y(S){const M=m[S.type];let R;if(M){const U=Nr[M];R=Zl.clone(U.uniforms)}else R=S.uniforms;return R}function T(S,M){let R;for(let U=0,H=u.length;U<H;U++){const F=u[U];if(F.cacheKey===M){R=F,++R.usedTimes;break}}return R===void 0&&(R=new nT(r,M,S,s),u.push(R)),R}function A(S){if(--S.usedTimes===0){const M=u.indexOf(S);u[M]=u[u.length-1],u.pop(),S.destroy()}}function b(S){l.remove(S)}function L(){l.dispose()}return{getParameters:p,getProgramCacheKey:g,getUniforms:y,acquireProgram:T,releaseProgram:A,releaseShaderCache:b,programs:u,dispose:L}}function aT(){let r=new WeakMap;function e(o){return r.has(o)}function t(o){let a=r.get(o);return a===void 0&&(a={},r.set(o,a)),a}function n(o){r.delete(o)}function i(o,a,l){r.get(o)[a]=l}function s(){r=new WeakMap}return{has:e,get:t,remove:n,update:i,dispose:s}}function lT(r,e){return r.groupOrder!==e.groupOrder?r.groupOrder-e.groupOrder:r.renderOrder!==e.renderOrder?r.renderOrder-e.renderOrder:r.material.id!==e.material.id?r.material.id-e.material.id:r.z!==e.z?r.z-e.z:r.id-e.id}function x0(r,e){return r.groupOrder!==e.groupOrder?r.groupOrder-e.groupOrder:r.renderOrder!==e.renderOrder?r.renderOrder-e.renderOrder:r.z!==e.z?e.z-r.z:r.id-e.id}function y0(){const r=[];let e=0;const t=[],n=[],i=[];function s(){e=0,t.length=0,n.length=0,i.length=0}function o(h,d,f,m,v,p){let g=r[e];return g===void 0?(g={id:h.id,object:h,geometry:d,material:f,groupOrder:m,renderOrder:h.renderOrder,z:v,group:p},r[e]=g):(g.id=h.id,g.object=h,g.geometry=d,g.material=f,g.groupOrder=m,g.renderOrder=h.renderOrder,g.z=v,g.group=p),e++,g}function a(h,d,f,m,v,p){const g=o(h,d,f,m,v,p);f.transmission>0?n.push(g):f.transparent===!0?i.push(g):t.push(g)}function l(h,d,f,m,v,p){const g=o(h,d,f,m,v,p);f.transmission>0?n.unshift(g):f.transparent===!0?i.unshift(g):t.unshift(g)}function c(h,d){t.length>1&&t.sort(h||lT),n.length>1&&n.sort(d||x0),i.length>1&&i.sort(d||x0)}function u(){for(let h=e,d=r.length;h<d;h++){const f=r[h];if(f.id===null)break;f.id=null,f.object=null,f.geometry=null,f.material=null,f.group=null}}return{opaque:t,transmissive:n,transparent:i,init:s,push:a,unshift:l,finish:u,sort:c}}function cT(){let r=new WeakMap;function e(n,i){const s=r.get(n);let o;return s===void 0?(o=new y0,r.set(n,[o])):i>=s.length?(o=new y0,s.push(o)):o=s[i],o}function t(){r=new WeakMap}return{get:e,dispose:t}}function uT(){const r={};return{get:function(e){if(r[e.id]!==void 0)return r[e.id];let t;switch(e.type){case"DirectionalLight":t={direction:new ne,color:new pt};break;case"SpotLight":t={position:new ne,direction:new ne,color:new pt,distance:0,coneCos:0,penumbraCos:0,decay:0};break;case"PointLight":t={position:new ne,color:new pt,distance:0,decay:0};break;case"HemisphereLight":t={direction:new ne,skyColor:new pt,groundColor:new pt};break;case"RectAreaLight":t={color:new pt,position:new ne,halfWidth:new ne,halfHeight:new ne};break}return r[e.id]=t,t}}}function hT(){const r={};return{get:function(e){if(r[e.id]!==void 0)return r[e.id];let t;switch(e.type){case"DirectionalLight":t={shadowIntensity:1,shadowBias:0,shadowNormalBias:0,shadowRadius:1,shadowMapSize:new vt};break;case"SpotLight":t={shadowIntensity:1,shadowBias:0,shadowNormalBias:0,shadowRadius:1,shadowMapSize:new vt};break;case"PointLight":t={shadowIntensity:1,shadowBias:0,shadowNormalBias:0,shadowRadius:1,shadowMapSize:new vt,shadowCameraNear:1,shadowCameraFar:1e3};break}return r[e.id]=t,t}}}let dT=0;function fT(r,e){return(e.castShadow?2:0)-(r.castShadow?2:0)+(e.map?1:0)-(r.map?1:0)}function pT(r){const e=new uT,t=hT(),n={version:0,hash:{directionalLength:-1,pointLength:-1,spotLength:-1,rectAreaLength:-1,hemiLength:-1,numDirectionalShadows:-1,numPointShadows:-1,numSpotShadows:-1,numSpotMaps:-1,numLightProbes:-1},ambient:[0,0,0],probe:[],directional:[],directionalShadow:[],directionalShadowMap:[],directionalShadowMatrix:[],spot:[],spotLightMap:[],spotShadow:[],spotShadowMap:[],spotLightMatrix:[],rectArea:[],rectAreaLTC1:null,rectAreaLTC2:null,point:[],pointShadow:[],pointShadowMap:[],pointShadowMatrix:[],hemi:[],numSpotLightShadowsWithMaps:0,numLightProbes:0};for(let c=0;c<9;c++)n.probe.push(new ne);const i=new ne,s=new an,o=new an;function a(c){let u=0,h=0,d=0;for(let S=0;S<9;S++)n.probe[S].set(0,0,0);let f=0,m=0,v=0,p=0,g=0,_=0,x=0,y=0,T=0,A=0,b=0;c.sort(fT);for(let S=0,M=c.length;S<M;S++){const R=c[S],U=R.color,H=R.intensity,F=R.distance,Y=R.shadow&&R.shadow.map?R.shadow.map.texture:null;if(R.isAmbientLight)u+=U.r*H,h+=U.g*H,d+=U.b*H;else if(R.isLightProbe){for(let D=0;D<9;D++)n.probe[D].addScaledVector(R.sh.coefficients[D],H);b++}else if(R.isDirectionalLight){const D=e.get(R);if(D.color.copy(R.color).multiplyScalar(R.intensity),R.castShadow){const G=R.shadow,N=t.get(R);N.shadowIntensity=G.intensity,N.shadowBias=G.bias,N.shadowNormalBias=G.normalBias,N.shadowRadius=G.radius,N.shadowMapSize=G.mapSize,n.directionalShadow[f]=N,n.directionalShadowMap[f]=Y,n.directionalShadowMatrix[f]=R.shadow.matrix,_++}n.directional[f]=D,f++}else if(R.isSpotLight){const D=e.get(R);D.position.setFromMatrixPosition(R.matrixWorld),D.color.copy(U).multiplyScalar(H),D.distance=F,D.coneCos=Math.cos(R.angle),D.penumbraCos=Math.cos(R.angle*(1-R.penumbra)),D.decay=R.decay,n.spot[v]=D;const G=R.shadow;if(R.map&&(n.spotLightMap[T]=R.map,T++,G.updateMatrices(R),R.castShadow&&A++),n.spotLightMatrix[v]=G.matrix,R.castShadow){const N=t.get(R);N.shadowIntensity=G.intensity,N.shadowBias=G.bias,N.shadowNormalBias=G.normalBias,N.shadowRadius=G.radius,N.shadowMapSize=G.mapSize,n.spotShadow[v]=N,n.spotShadowMap[v]=Y,y++}v++}else if(R.isRectAreaLight){const D=e.get(R);D.color.copy(U).multiplyScalar(H),D.halfWidth.set(R.width*.5,0,0),D.halfHeight.set(0,R.height*.5,0),n.rectArea[p]=D,p++}else if(R.isPointLight){const D=e.get(R);if(D.color.copy(R.color).multiplyScalar(R.intensity),D.distance=R.distance,D.decay=R.decay,R.castShadow){const G=R.shadow,N=t.get(R);N.shadowIntensity=G.intensity,N.shadowBias=G.bias,N.shadowNormalBias=G.normalBias,N.shadowRadius=G.radius,N.shadowMapSize=G.mapSize,N.shadowCameraNear=G.camera.near,N.shadowCameraFar=G.camera.far,n.pointShadow[m]=N,n.pointShadowMap[m]=Y,n.pointShadowMatrix[m]=R.shadow.matrix,x++}n.point[m]=D,m++}else if(R.isHemisphereLight){const D=e.get(R);D.skyColor.copy(R.color).multiplyScalar(H),D.groundColor.copy(R.groundColor).multiplyScalar(H),n.hemi[g]=D,g++}}p>0&&(r.has("OES_texture_float_linear")===!0?(n.rectAreaLTC1=je.LTC_FLOAT_1,n.rectAreaLTC2=je.LTC_FLOAT_2):(n.rectAreaLTC1=je.LTC_HALF_1,n.rectAreaLTC2=je.LTC_HALF_2)),n.ambient[0]=u,n.ambient[1]=h,n.ambient[2]=d;const L=n.hash;(L.directionalLength!==f||L.pointLength!==m||L.spotLength!==v||L.rectAreaLength!==p||L.hemiLength!==g||L.numDirectionalShadows!==_||L.numPointShadows!==x||L.numSpotShadows!==y||L.numSpotMaps!==T||L.numLightProbes!==b)&&(n.directional.length=f,n.spot.length=v,n.rectArea.length=p,n.point.length=m,n.hemi.length=g,n.directionalShadow.length=_,n.directionalShadowMap.length=_,n.pointShadow.length=x,n.pointShadowMap.length=x,n.spotShadow.length=y,n.spotShadowMap.length=y,n.directionalShadowMatrix.length=_,n.pointShadowMatrix.length=x,n.spotLightMatrix.length=y+T-A,n.spotLightMap.length=T,n.numSpotLightShadowsWithMaps=A,n.numLightProbes=b,L.directionalLength=f,L.pointLength=m,L.spotLength=v,L.rectAreaLength=p,L.hemiLength=g,L.numDirectionalShadows=_,L.numPointShadows=x,L.numSpotShadows=y,L.numSpotMaps=T,L.numLightProbes=b,n.version=dT++)}function l(c,u){let h=0,d=0,f=0,m=0,v=0;const p=u.matrixWorldInverse;for(let g=0,_=c.length;g<_;g++){const x=c[g];if(x.isDirectionalLight){const y=n.directional[h];y.direction.setFromMatrixPosition(x.matrixWorld),i.setFromMatrixPosition(x.target.matrixWorld),y.direction.sub(i),y.direction.transformDirection(p),h++}else if(x.isSpotLight){const y=n.spot[f];y.position.setFromMatrixPosition(x.matrixWorld),y.position.applyMatrix4(p),y.direction.setFromMatrixPosition(x.matrixWorld),i.setFromMatrixPosition(x.target.matrixWorld),y.direction.sub(i),y.direction.transformDirection(p),f++}else if(x.isRectAreaLight){const y=n.rectArea[m];y.position.setFromMatrixPosition(x.matrixWorld),y.position.applyMatrix4(p),o.identity(),s.copy(x.matrixWorld),s.premultiply(p),o.extractRotation(s),y.halfWidth.set(x.width*.5,0,0),y.halfHeight.set(0,x.height*.5,0),y.halfWidth.applyMatrix4(o),y.halfHeight.applyMatrix4(o),m++}else if(x.isPointLight){const y=n.point[d];y.position.setFromMatrixPosition(x.matrixWorld),y.position.applyMatrix4(p),d++}else if(x.isHemisphereLight){const y=n.hemi[v];y.direction.setFromMatrixPosition(x.matrixWorld),y.direction.transformDirection(p),v++}}}return{setup:a,setupView:l,state:n}}function M0(r){const e=new pT(r),t=[],n=[];function i(u){c.camera=u,t.length=0,n.length=0}function s(u){t.push(u)}function o(u){n.push(u)}function a(){e.setup(t)}function l(u){e.setupView(t,u)}const c={lightsArray:t,shadowsArray:n,camera:null,lights:e,transmissionRenderTarget:{}};return{init:i,state:c,setupLights:a,setupLightsView:l,pushLight:s,pushShadow:o}}function mT(r){let e=new WeakMap;function t(i,s=0){const o=e.get(i);let a;return o===void 0?(a=new M0(r),e.set(i,[a])):s>=o.length?(a=new M0(r),o.push(a)):a=o[s],a}function n(){e=new WeakMap}return{get:t,dispose:n}}const gT=`void main() {
	gl_Position = vec4( position, 1.0 );
}`,vT=`uniform sampler2D shadow_pass;
uniform vec2 resolution;
uniform float radius;
#include <packing>
void main() {
	const float samples = float( VSM_SAMPLES );
	float mean = 0.0;
	float squared_mean = 0.0;
	float uvStride = samples <= 1.0 ? 0.0 : 2.0 / ( samples - 1.0 );
	float uvStart = samples <= 1.0 ? 0.0 : - 1.0;
	for ( float i = 0.0; i < samples; i ++ ) {
		float uvOffset = uvStart + i * uvStride;
		#ifdef HORIZONTAL_PASS
			vec2 distribution = unpackRGBATo2Half( texture2D( shadow_pass, ( gl_FragCoord.xy + vec2( uvOffset, 0.0 ) * radius ) / resolution ) );
			mean += distribution.x;
			squared_mean += distribution.y * distribution.y + distribution.x * distribution.x;
		#else
			float depth = unpackRGBAToDepth( texture2D( shadow_pass, ( gl_FragCoord.xy + vec2( 0.0, uvOffset ) * radius ) / resolution ) );
			mean += depth;
			squared_mean += depth * depth;
		#endif
	}
	mean = mean / samples;
	squared_mean = squared_mean / samples;
	float std_dev = sqrt( squared_mean - mean * mean );
	gl_FragColor = pack2HalfToRGBA( vec2( mean, std_dev ) );
}`;function _T(r,e,t){let n=new gp;const i=new vt,s=new vt,o=new Ht,a=new WM({depthPacking:Oy}),l=new GM,c={},u=t.maxTextureSize,h={[zs]:gi,[gi]:zs,[Zn]:Zn},d=new sn({defines:{VSM_SAMPLES:8},uniforms:{shadow_pass:{value:null},resolution:{value:new vt},radius:{value:4}},vertexShader:gT,fragmentShader:vT}),f=d.clone();f.defines.HORIZONTAL_PASS=1;const m=new Gi;m.setAttribute("position",new rr(new Float32Array([-1,-1,.5,3,-1,.5,-1,3,.5]),3));const v=new St(m,d),p=this;this.enabled=!1,this.autoUpdate=!0,this.needsUpdate=!1,this.type=cv;let g=this.type;this.render=function(A,b,L){if(p.enabled===!1||p.autoUpdate===!1&&p.needsUpdate===!1||A.length===0)return;const S=r.getRenderTarget(),M=r.getActiveCubeFace(),R=r.getActiveMipmapLevel(),U=r.state;U.setBlending(ls),U.buffers.color.setClear(1,1,1,1),U.buffers.depth.setTest(!0),U.setScissorTest(!1);const H=g!==Jr&&this.type===Jr,F=g===Jr&&this.type!==Jr;for(let Y=0,D=A.length;Y<D;Y++){const G=A[Y],N=G.shadow;if(N===void 0){console.warn("THREE.WebGLShadowMap:",G,"has no shadow.");continue}if(N.autoUpdate===!1&&N.needsUpdate===!1)continue;i.copy(N.mapSize);const ie=N.getFrameExtents();if(i.multiply(ie),s.copy(N.mapSize),(i.x>u||i.y>u)&&(i.x>u&&(s.x=Math.floor(u/ie.x),i.x=s.x*ie.x,N.mapSize.x=s.x),i.y>u&&(s.y=Math.floor(u/ie.y),i.y=s.y*ie.y,N.mapSize.y=s.y)),N.map===null||H===!0||F===!0){const se=this.type!==Jr?{minFilter:Rr,magFilter:Rr}:{};N.map!==null&&N.map.dispose(),N.map=new Pr(i.x,i.y,se),N.map.texture.name=G.name+".shadowMap",N.camera.updateProjectionMatrix()}r.setRenderTarget(N.map),r.clear();const k=N.getViewportCount();for(let se=0;se<k;se++){const _e=N.getViewport(se);o.set(s.x*_e.x,s.y*_e.y,s.x*_e.z,s.y*_e.w),U.viewport(o),N.updateMatrices(G,se),n=N.getFrustum(),y(b,L,N.camera,G,this.type)}N.isPointLightShadow!==!0&&this.type===Jr&&_(N,L),N.needsUpdate=!1}g=this.type,p.needsUpdate=!1,r.setRenderTarget(S,M,R)};function _(A,b){const L=e.update(v);d.defines.VSM_SAMPLES!==A.blurSamples&&(d.defines.VSM_SAMPLES=A.blurSamples,f.defines.VSM_SAMPLES=A.blurSamples,d.needsUpdate=!0,f.needsUpdate=!0),A.mapPass===null&&(A.mapPass=new Pr(i.x,i.y)),d.uniforms.shadow_pass.value=A.map.texture,d.uniforms.resolution.value=A.mapSize,d.uniforms.radius.value=A.radius,r.setRenderTarget(A.mapPass),r.clear(),r.renderBufferDirect(b,null,L,d,v,null),f.uniforms.shadow_pass.value=A.mapPass.texture,f.uniforms.resolution.value=A.mapSize,f.uniforms.radius.value=A.radius,r.setRenderTarget(A.map),r.clear(),r.renderBufferDirect(b,null,L,f,v,null)}function x(A,b,L,S){let M=null;const R=L.isPointLight===!0?A.customDistanceMaterial:A.customDepthMaterial;if(R!==void 0)M=R;else if(M=L.isPointLight===!0?l:a,r.localClippingEnabled&&b.clipShadows===!0&&Array.isArray(b.clippingPlanes)&&b.clippingPlanes.length!==0||b.displacementMap&&b.displacementScale!==0||b.alphaMap&&b.alphaTest>0||b.map&&b.alphaTest>0){const U=M.uuid,H=b.uuid;let F=c[U];F===void 0&&(F={},c[U]=F);let Y=F[H];Y===void 0&&(Y=M.clone(),F[H]=Y,b.addEventListener("dispose",T)),M=Y}if(M.visible=b.visible,M.wireframe=b.wireframe,S===Jr?M.side=b.shadowSide!==null?b.shadowSide:b.side:M.side=b.shadowSide!==null?b.shadowSide:h[b.side],M.alphaMap=b.alphaMap,M.alphaTest=b.alphaTest,M.map=b.map,M.clipShadows=b.clipShadows,M.clippingPlanes=b.clippingPlanes,M.clipIntersection=b.clipIntersection,M.displacementMap=b.displacementMap,M.displacementScale=b.displacementScale,M.displacementBias=b.displacementBias,M.wireframeLinewidth=b.wireframeLinewidth,M.linewidth=b.linewidth,L.isPointLight===!0&&M.isMeshDistanceMaterial===!0){const U=r.properties.get(M);U.light=L}return M}function y(A,b,L,S,M){if(A.visible===!1)return;if(A.layers.test(b.layers)&&(A.isMesh||A.isLine||A.isPoints)&&(A.castShadow||A.receiveShadow&&M===Jr)&&(!A.frustumCulled||n.intersectsObject(A))){A.modelViewMatrix.multiplyMatrices(L.matrixWorldInverse,A.matrixWorld);const H=e.update(A),F=A.material;if(Array.isArray(F)){const Y=H.groups;for(let D=0,G=Y.length;D<G;D++){const N=Y[D],ie=F[N.materialIndex];if(ie&&ie.visible){const k=x(A,ie,S,M);A.onBeforeShadow(r,A,b,L,H,k,N),r.renderBufferDirect(L,null,H,k,A,N),A.onAfterShadow(r,A,b,L,H,k,N)}}}else if(F.visible){const Y=x(A,F,S,M);A.onBeforeShadow(r,A,b,L,H,Y,null),r.renderBufferDirect(L,null,H,Y,A,null),A.onAfterShadow(r,A,b,L,H,Y,null)}}const U=A.children;for(let H=0,F=U.length;H<F;H++)y(U[H],b,L,S,M)}function T(A){A.target.removeEventListener("dispose",T);for(const L in c){const S=c[L],M=A.target.uuid;M in S&&(S[M].dispose(),delete S[M])}}}const xT={[Ud]:Bd,[Od]:Wd,[Hd]:Gd,[Da]:zd,[Bd]:Ud,[Wd]:Od,[Gd]:Hd,[zd]:Da};function yT(r,e){function t(){let W=!1;const Pe=new Ht;let ce=null;const pe=new Ht(0,0,0,0);return{setMask:function(Oe){ce!==Oe&&!W&&(r.colorMask(Oe,Oe,Oe,Oe),ce=Oe)},setLocked:function(Oe){W=Oe},setClear:function(Oe,He,at,bt,tn){tn===!0&&(Oe*=bt,He*=bt,at*=bt),Pe.set(Oe,He,at,bt),pe.equals(Pe)===!1&&(r.clearColor(Oe,He,at,bt),pe.copy(Pe))},reset:function(){W=!1,ce=null,pe.set(-1,0,0,0)}}}function n(){let W=!1,Pe=!1,ce=null,pe=null,Oe=null;return{setReversed:function(He){if(Pe!==He){const at=e.get("EXT_clip_control");Pe?at.clipControlEXT(at.LOWER_LEFT_EXT,at.ZERO_TO_ONE_EXT):at.clipControlEXT(at.LOWER_LEFT_EXT,at.NEGATIVE_ONE_TO_ONE_EXT);const bt=Oe;Oe=null,this.setClear(bt)}Pe=He},getReversed:function(){return Pe},setTest:function(He){He?ee(r.DEPTH_TEST):$(r.DEPTH_TEST)},setMask:function(He){ce!==He&&!W&&(r.depthMask(He),ce=He)},setFunc:function(He){if(Pe&&(He=xT[He]),pe!==He){switch(He){case Ud:r.depthFunc(r.NEVER);break;case Bd:r.depthFunc(r.ALWAYS);break;case Od:r.depthFunc(r.LESS);break;case Da:r.depthFunc(r.LEQUAL);break;case Hd:r.depthFunc(r.EQUAL);break;case zd:r.depthFunc(r.GEQUAL);break;case Wd:r.depthFunc(r.GREATER);break;case Gd:r.depthFunc(r.NOTEQUAL);break;default:r.depthFunc(r.LEQUAL)}pe=He}},setLocked:function(He){W=He},setClear:function(He){Oe!==He&&(Pe&&(He=1-He),r.clearDepth(He),Oe=He)},reset:function(){W=!1,ce=null,pe=null,Oe=null,Pe=!1}}}function i(){let W=!1,Pe=null,ce=null,pe=null,Oe=null,He=null,at=null,bt=null,tn=null;return{setTest:function(Ve){W||(Ve?ee(r.STENCIL_TEST):$(r.STENCIL_TEST))},setMask:function(Ve){Pe!==Ve&&!W&&(r.stencilMask(Ve),Pe=Ve)},setFunc:function(Ve,et,xt){(ce!==Ve||pe!==et||Oe!==xt)&&(r.stencilFunc(Ve,et,xt),ce=Ve,pe=et,Oe=xt)},setOp:function(Ve,et,xt){(He!==Ve||at!==et||bt!==xt)&&(r.stencilOp(Ve,et,xt),He=Ve,at=et,bt=xt)},setLocked:function(Ve){W=Ve},setClear:function(Ve){tn!==Ve&&(r.clearStencil(Ve),tn=Ve)},reset:function(){W=!1,Pe=null,ce=null,pe=null,Oe=null,He=null,at=null,bt=null,tn=null}}}const s=new t,o=new n,a=new i,l=new WeakMap,c=new WeakMap;let u={},h={},d=new WeakMap,f=[],m=null,v=!1,p=null,g=null,_=null,x=null,y=null,T=null,A=null,b=new pt(0,0,0),L=0,S=!1,M=null,R=null,U=null,H=null,F=null;const Y=r.getParameter(r.MAX_COMBINED_TEXTURE_IMAGE_UNITS);let D=!1,G=0;const N=r.getParameter(r.VERSION);N.indexOf("WebGL")!==-1?(G=parseFloat(/^WebGL (\d)/.exec(N)[1]),D=G>=1):N.indexOf("OpenGL ES")!==-1&&(G=parseFloat(/^OpenGL ES (\d)/.exec(N)[1]),D=G>=2);let ie=null,k={};const se=r.getParameter(r.SCISSOR_BOX),_e=r.getParameter(r.VIEWPORT),Me=new Ht().fromArray(se),X=new Ht().fromArray(_e);function q(W,Pe,ce,pe){const Oe=new Uint8Array(4),He=r.createTexture();r.bindTexture(W,He),r.texParameteri(W,r.TEXTURE_MIN_FILTER,r.NEAREST),r.texParameteri(W,r.TEXTURE_MAG_FILTER,r.NEAREST);for(let at=0;at<ce;at++)W===r.TEXTURE_3D||W===r.TEXTURE_2D_ARRAY?r.texImage3D(Pe,0,r.RGBA,1,1,pe,0,r.RGBA,r.UNSIGNED_BYTE,Oe):r.texImage2D(Pe+at,0,r.RGBA,1,1,0,r.RGBA,r.UNSIGNED_BYTE,Oe);return He}const Q={};Q[r.TEXTURE_2D]=q(r.TEXTURE_2D,r.TEXTURE_2D,1),Q[r.TEXTURE_CUBE_MAP]=q(r.TEXTURE_CUBE_MAP,r.TEXTURE_CUBE_MAP_POSITIVE_X,6),Q[r.TEXTURE_2D_ARRAY]=q(r.TEXTURE_2D_ARRAY,r.TEXTURE_2D_ARRAY,1,1),Q[r.TEXTURE_3D]=q(r.TEXTURE_3D,r.TEXTURE_3D,1,1),s.setClear(0,0,0,1),o.setClear(1),a.setClear(0),ee(r.DEPTH_TEST),o.setFunc(Da),J(!1),B(gm),ee(r.CULL_FACE),I(ls);function ee(W){u[W]!==!0&&(r.enable(W),u[W]=!0)}function $(W){u[W]!==!1&&(r.disable(W),u[W]=!1)}function V(W,Pe){return h[W]!==Pe?(r.bindFramebuffer(W,Pe),h[W]=Pe,W===r.DRAW_FRAMEBUFFER&&(h[r.FRAMEBUFFER]=Pe),W===r.FRAMEBUFFER&&(h[r.DRAW_FRAMEBUFFER]=Pe),!0):!1}function te(W,Pe){let ce=f,pe=!1;if(W){ce=d.get(Pe),ce===void 0&&(ce=[],d.set(Pe,ce));const Oe=W.textures;if(ce.length!==Oe.length||ce[0]!==r.COLOR_ATTACHMENT0){for(let He=0,at=Oe.length;He<at;He++)ce[He]=r.COLOR_ATTACHMENT0+He;ce.length=Oe.length,pe=!0}}else ce[0]!==r.BACK&&(ce[0]=r.BACK,pe=!0);pe&&r.drawBuffers(ce)}function le(W){return m!==W?(r.useProgram(W),m=W,!0):!1}const ue={[ho]:r.FUNC_ADD,[vy]:r.FUNC_SUBTRACT,[_y]:r.FUNC_REVERSE_SUBTRACT};ue[xy]=r.MIN,ue[yy]=r.MAX;const ge={[My]:r.ZERO,[Sy]:r.ONE,[by]:r.SRC_COLOR,[Nd]:r.SRC_ALPHA,[Ry]:r.SRC_ALPHA_SATURATE,[Ay]:r.DST_COLOR,[Ty]:r.DST_ALPHA,[wy]:r.ONE_MINUS_SRC_COLOR,[Fd]:r.ONE_MINUS_SRC_ALPHA,[Cy]:r.ONE_MINUS_DST_COLOR,[Ey]:r.ONE_MINUS_DST_ALPHA,[Py]:r.CONSTANT_COLOR,[ky]:r.ONE_MINUS_CONSTANT_COLOR,[Ly]:r.CONSTANT_ALPHA,[Iy]:r.ONE_MINUS_CONSTANT_ALPHA};function I(W,Pe,ce,pe,Oe,He,at,bt,tn,Ve){if(W===ls){v===!0&&($(r.BLEND),v=!1);return}if(v===!1&&(ee(r.BLEND),v=!0),W!==gy){if(W!==p||Ve!==S){if((g!==ho||y!==ho)&&(r.blendEquation(r.FUNC_ADD),g=ho,y=ho),Ve)switch(W){case Ao:r.blendFuncSeparate(r.ONE,r.ONE_MINUS_SRC_ALPHA,r.ONE,r.ONE_MINUS_SRC_ALPHA);break;case Dd:r.blendFunc(r.ONE,r.ONE);break;case vm:r.blendFuncSeparate(r.ZERO,r.ONE_MINUS_SRC_COLOR,r.ZERO,r.ONE);break;case _m:r.blendFuncSeparate(r.ZERO,r.SRC_COLOR,r.ZERO,r.SRC_ALPHA);break;default:console.error("THREE.WebGLState: Invalid blending: ",W);break}else switch(W){case Ao:r.blendFuncSeparate(r.SRC_ALPHA,r.ONE_MINUS_SRC_ALPHA,r.ONE,r.ONE_MINUS_SRC_ALPHA);break;case Dd:r.blendFunc(r.SRC_ALPHA,r.ONE);break;case vm:r.blendFuncSeparate(r.ZERO,r.ONE_MINUS_SRC_COLOR,r.ZERO,r.ONE);break;case _m:r.blendFunc(r.ZERO,r.SRC_COLOR);break;default:console.error("THREE.WebGLState: Invalid blending: ",W);break}_=null,x=null,T=null,A=null,b.set(0,0,0),L=0,p=W,S=Ve}return}Oe=Oe||Pe,He=He||ce,at=at||pe,(Pe!==g||Oe!==y)&&(r.blendEquationSeparate(ue[Pe],ue[Oe]),g=Pe,y=Oe),(ce!==_||pe!==x||He!==T||at!==A)&&(r.blendFuncSeparate(ge[ce],ge[pe],ge[He],ge[at]),_=ce,x=pe,T=He,A=at),(bt.equals(b)===!1||tn!==L)&&(r.blendColor(bt.r,bt.g,bt.b,tn),b.copy(bt),L=tn),p=W,S=!1}function ye(W,Pe){W.side===Zn?$(r.CULL_FACE):ee(r.CULL_FACE);let ce=W.side===gi;Pe&&(ce=!ce),J(ce),W.blending===Ao&&W.transparent===!1?I(ls):I(W.blending,W.blendEquation,W.blendSrc,W.blendDst,W.blendEquationAlpha,W.blendSrcAlpha,W.blendDstAlpha,W.blendColor,W.blendAlpha,W.premultipliedAlpha),o.setFunc(W.depthFunc),o.setTest(W.depthTest),o.setMask(W.depthWrite),s.setMask(W.colorWrite);const pe=W.stencilWrite;a.setTest(pe),pe&&(a.setMask(W.stencilWriteMask),a.setFunc(W.stencilFunc,W.stencilRef,W.stencilFuncMask),a.setOp(W.stencilFail,W.stencilZFail,W.stencilZPass)),Re(W.polygonOffset,W.polygonOffsetFactor,W.polygonOffsetUnits),W.alphaToCoverage===!0?ee(r.SAMPLE_ALPHA_TO_COVERAGE):$(r.SAMPLE_ALPHA_TO_COVERAGE)}function J(W){M!==W&&(W?r.frontFace(r.CW):r.frontFace(r.CCW),M=W)}function B(W){W!==fy?(ee(r.CULL_FACE),W!==R&&(W===gm?r.cullFace(r.BACK):W===py?r.cullFace(r.FRONT):r.cullFace(r.FRONT_AND_BACK))):$(r.CULL_FACE),R=W}function be(W){W!==U&&(D&&r.lineWidth(W),U=W)}function Re(W,Pe,ce){W?(ee(r.POLYGON_OFFSET_FILL),(H!==Pe||F!==ce)&&(r.polygonOffset(Pe,ce),H=Pe,F=ce)):$(r.POLYGON_OFFSET_FILL)}function Ae(W){W?ee(r.SCISSOR_TEST):$(r.SCISSOR_TEST)}function P(W){W===void 0&&(W=r.TEXTURE0+Y-1),ie!==W&&(r.activeTexture(W),ie=W)}function E(W,Pe,ce){ce===void 0&&(ie===null?ce=r.TEXTURE0+Y-1:ce=ie);let pe=k[ce];pe===void 0&&(pe={type:void 0,texture:void 0},k[ce]=pe),(pe.type!==W||pe.texture!==Pe)&&(ie!==ce&&(r.activeTexture(ce),ie=ce),r.bindTexture(W,Pe||Q[W]),pe.type=W,pe.texture=Pe)}function j(){const W=k[ie];W!==void 0&&W.type!==void 0&&(r.bindTexture(W.type,null),W.type=void 0,W.texture=void 0)}function ve(){try{r.compressedTexImage2D.apply(r,arguments)}catch(W){console.error("THREE.WebGLState:",W)}}function fe(){try{r.compressedTexImage3D.apply(r,arguments)}catch(W){console.error("THREE.WebGLState:",W)}}function me(){try{r.texSubImage2D.apply(r,arguments)}catch(W){console.error("THREE.WebGLState:",W)}}function he(){try{r.texSubImage3D.apply(r,arguments)}catch(W){console.error("THREE.WebGLState:",W)}}function Se(){try{r.compressedTexSubImage2D.apply(r,arguments)}catch(W){console.error("THREE.WebGLState:",W)}}function ke(){try{r.compressedTexSubImage3D.apply(r,arguments)}catch(W){console.error("THREE.WebGLState:",W)}}function st(){try{r.texStorage2D.apply(r,arguments)}catch(W){console.error("THREE.WebGLState:",W)}}function Ee(){try{r.texStorage3D.apply(r,arguments)}catch(W){console.error("THREE.WebGLState:",W)}}function De(){try{r.texImage2D.apply(r,arguments)}catch(W){console.error("THREE.WebGLState:",W)}}function $e(){try{r.texImage3D.apply(r,arguments)}catch(W){console.error("THREE.WebGLState:",W)}}function Qe(W){Me.equals(W)===!1&&(r.scissor(W.x,W.y,W.z,W.w),Me.copy(W))}function ze(W){X.equals(W)===!1&&(r.viewport(W.x,W.y,W.z,W.w),X.copy(W))}function ft(W,Pe){let ce=c.get(Pe);ce===void 0&&(ce=new WeakMap,c.set(Pe,ce));let pe=ce.get(W);pe===void 0&&(pe=r.getUniformBlockIndex(Pe,W.name),ce.set(W,pe))}function Be(W,Pe){const pe=c.get(Pe).get(W);l.get(Pe)!==pe&&(r.uniformBlockBinding(Pe,pe,W.__bindingPointIndex),l.set(Pe,pe))}function rt(){r.disable(r.BLEND),r.disable(r.CULL_FACE),r.disable(r.DEPTH_TEST),r.disable(r.POLYGON_OFFSET_FILL),r.disable(r.SCISSOR_TEST),r.disable(r.STENCIL_TEST),r.disable(r.SAMPLE_ALPHA_TO_COVERAGE),r.blendEquation(r.FUNC_ADD),r.blendFunc(r.ONE,r.ZERO),r.blendFuncSeparate(r.ONE,r.ZERO,r.ONE,r.ZERO),r.blendColor(0,0,0,0),r.colorMask(!0,!0,!0,!0),r.clearColor(0,0,0,0),r.depthMask(!0),r.depthFunc(r.LESS),o.setReversed(!1),r.clearDepth(1),r.stencilMask(4294967295),r.stencilFunc(r.ALWAYS,0,4294967295),r.stencilOp(r.KEEP,r.KEEP,r.KEEP),r.clearStencil(0),r.cullFace(r.BACK),r.frontFace(r.CCW),r.polygonOffset(0,0),r.activeTexture(r.TEXTURE0),r.bindFramebuffer(r.FRAMEBUFFER,null),r.bindFramebuffer(r.DRAW_FRAMEBUFFER,null),r.bindFramebuffer(r.READ_FRAMEBUFFER,null),r.useProgram(null),r.lineWidth(1),r.scissor(0,0,r.canvas.width,r.canvas.height),r.viewport(0,0,r.canvas.width,r.canvas.height),u={},ie=null,k={},h={},d=new WeakMap,f=[],m=null,v=!1,p=null,g=null,_=null,x=null,y=null,T=null,A=null,b=new pt(0,0,0),L=0,S=!1,M=null,R=null,U=null,H=null,F=null,Me.set(0,0,r.canvas.width,r.canvas.height),X.set(0,0,r.canvas.width,r.canvas.height),s.reset(),o.reset(),a.reset()}return{buffers:{color:s,depth:o,stencil:a},enable:ee,disable:$,bindFramebuffer:V,drawBuffers:te,useProgram:le,setBlending:I,setMaterial:ye,setFlipSided:J,setCullFace:B,setLineWidth:be,setPolygonOffset:Re,setScissorTest:Ae,activeTexture:P,bindTexture:E,unbindTexture:j,compressedTexImage2D:ve,compressedTexImage3D:fe,texImage2D:De,texImage3D:$e,updateUBOMapping:ft,uniformBlockBinding:Be,texStorage2D:st,texStorage3D:Ee,texSubImage2D:me,texSubImage3D:he,compressedTexSubImage2D:Se,compressedTexSubImage3D:ke,scissor:Qe,viewport:ze,reset:rt}}function MT(r,e,t,n,i,s,o){const a=e.has("WEBGL_multisampled_render_to_texture")?e.get("WEBGL_multisampled_render_to_texture"):null,l=typeof navigator>"u"?!1:/OculusBrowser/g.test(navigator.userAgent),c=new vt,u=new WeakMap;let h;const d=new WeakMap;let f=!1;try{f=typeof OffscreenCanvas<"u"&&new OffscreenCanvas(1,1).getContext("2d")!==null}catch{}function m(P,E){return f?new OffscreenCanvas(P,E):Xu("canvas")}function v(P,E,j){let ve=1;const fe=Ae(P);if((fe.width>j||fe.height>j)&&(ve=j/Math.max(fe.width,fe.height)),ve<1)if(typeof HTMLImageElement<"u"&&P instanceof HTMLImageElement||typeof HTMLCanvasElement<"u"&&P instanceof HTMLCanvasElement||typeof ImageBitmap<"u"&&P instanceof ImageBitmap||typeof VideoFrame<"u"&&P instanceof VideoFrame){const me=Math.floor(ve*fe.width),he=Math.floor(ve*fe.height);h===void 0&&(h=m(me,he));const Se=E?m(me,he):h;return Se.width=me,Se.height=he,Se.getContext("2d").drawImage(P,0,0,me,he),console.warn("THREE.WebGLRenderer: Texture has been resized from ("+fe.width+"x"+fe.height+") to ("+me+"x"+he+")."),Se}else return"data"in P&&console.warn("THREE.WebGLRenderer: Image in DataTexture is too big ("+fe.width+"x"+fe.height+")."),P;return P}function p(P){return P.generateMipmaps}function g(P){r.generateMipmap(P)}function _(P){return P.isWebGLCubeRenderTarget?r.TEXTURE_CUBE_MAP:P.isWebGL3DRenderTarget?r.TEXTURE_3D:P.isWebGLArrayRenderTarget||P.isCompressedArrayTexture?r.TEXTURE_2D_ARRAY:r.TEXTURE_2D}function x(P,E,j,ve,fe=!1){if(P!==null){if(r[P]!==void 0)return r[P];console.warn("THREE.WebGLRenderer: Attempt to use non-existing WebGL internal format '"+P+"'")}let me=E;if(E===r.RED&&(j===r.FLOAT&&(me=r.R32F),j===r.HALF_FLOAT&&(me=r.R16F),j===r.UNSIGNED_BYTE&&(me=r.R8)),E===r.RED_INTEGER&&(j===r.UNSIGNED_BYTE&&(me=r.R8UI),j===r.UNSIGNED_SHORT&&(me=r.R16UI),j===r.UNSIGNED_INT&&(me=r.R32UI),j===r.BYTE&&(me=r.R8I),j===r.SHORT&&(me=r.R16I),j===r.INT&&(me=r.R32I)),E===r.RG&&(j===r.FLOAT&&(me=r.RG32F),j===r.HALF_FLOAT&&(me=r.RG16F),j===r.UNSIGNED_BYTE&&(me=r.RG8)),E===r.RG_INTEGER&&(j===r.UNSIGNED_BYTE&&(me=r.RG8UI),j===r.UNSIGNED_SHORT&&(me=r.RG16UI),j===r.UNSIGNED_INT&&(me=r.RG32UI),j===r.BYTE&&(me=r.RG8I),j===r.SHORT&&(me=r.RG16I),j===r.INT&&(me=r.RG32I)),E===r.RGB_INTEGER&&(j===r.UNSIGNED_BYTE&&(me=r.RGB8UI),j===r.UNSIGNED_SHORT&&(me=r.RGB16UI),j===r.UNSIGNED_INT&&(me=r.RGB32UI),j===r.BYTE&&(me=r.RGB8I),j===r.SHORT&&(me=r.RGB16I),j===r.INT&&(me=r.RGB32I)),E===r.RGBA_INTEGER&&(j===r.UNSIGNED_BYTE&&(me=r.RGBA8UI),j===r.UNSIGNED_SHORT&&(me=r.RGBA16UI),j===r.UNSIGNED_INT&&(me=r.RGBA32UI),j===r.BYTE&&(me=r.RGBA8I),j===r.SHORT&&(me=r.RGBA16I),j===r.INT&&(me=r.RGBA32I)),E===r.RGB&&j===r.UNSIGNED_INT_5_9_9_9_REV&&(me=r.RGB9_E5),E===r.RGBA){const he=fe?Gu:Bt.getTransfer(ve);j===r.FLOAT&&(me=r.RGBA32F),j===r.HALF_FLOAT&&(me=r.RGBA16F),j===r.UNSIGNED_BYTE&&(me=he===jt?r.SRGB8_ALPHA8:r.RGBA8),j===r.UNSIGNED_SHORT_4_4_4_4&&(me=r.RGBA4),j===r.UNSIGNED_SHORT_5_5_5_1&&(me=r.RGB5_A1)}return(me===r.R16F||me===r.R32F||me===r.RG16F||me===r.RG32F||me===r.RGBA16F||me===r.RGBA32F)&&e.get("EXT_color_buffer_float"),me}function y(P,E){let j;return P?E===null||E===Uo||E===Ua?j=r.DEPTH24_STENCIL8:E===ss?j=r.DEPTH32F_STENCIL8:E===jl&&(j=r.DEPTH24_STENCIL8,console.warn("DepthTexture: 16 bit depth attachment is not supported with stencil. Using 24-bit attachment.")):E===null||E===Uo||E===Ua?j=r.DEPTH_COMPONENT24:E===ss?j=r.DEPTH_COMPONENT32F:E===jl&&(j=r.DEPTH_COMPONENT16),j}function T(P,E){return p(P)===!0||P.isFramebufferTexture&&P.minFilter!==Rr&&P.minFilter!==Hr?Math.log2(Math.max(E.width,E.height))+1:P.mipmaps!==void 0&&P.mipmaps.length>0?P.mipmaps.length:P.isCompressedTexture&&Array.isArray(P.image)?E.mipmaps.length:1}function A(P){const E=P.target;E.removeEventListener("dispose",A),L(E),E.isVideoTexture&&u.delete(E)}function b(P){const E=P.target;E.removeEventListener("dispose",b),M(E)}function L(P){const E=n.get(P);if(E.__webglInit===void 0)return;const j=P.source,ve=d.get(j);if(ve){const fe=ve[E.__cacheKey];fe.usedTimes--,fe.usedTimes===0&&S(P),Object.keys(ve).length===0&&d.delete(j)}n.remove(P)}function S(P){const E=n.get(P);r.deleteTexture(E.__webglTexture);const j=P.source,ve=d.get(j);delete ve[E.__cacheKey],o.memory.textures--}function M(P){const E=n.get(P);if(P.depthTexture&&(P.depthTexture.dispose(),n.remove(P.depthTexture)),P.isWebGLCubeRenderTarget)for(let ve=0;ve<6;ve++){if(Array.isArray(E.__webglFramebuffer[ve]))for(let fe=0;fe<E.__webglFramebuffer[ve].length;fe++)r.deleteFramebuffer(E.__webglFramebuffer[ve][fe]);else r.deleteFramebuffer(E.__webglFramebuffer[ve]);E.__webglDepthbuffer&&r.deleteRenderbuffer(E.__webglDepthbuffer[ve])}else{if(Array.isArray(E.__webglFramebuffer))for(let ve=0;ve<E.__webglFramebuffer.length;ve++)r.deleteFramebuffer(E.__webglFramebuffer[ve]);else r.deleteFramebuffer(E.__webglFramebuffer);if(E.__webglDepthbuffer&&r.deleteRenderbuffer(E.__webglDepthbuffer),E.__webglMultisampledFramebuffer&&r.deleteFramebuffer(E.__webglMultisampledFramebuffer),E.__webglColorRenderbuffer)for(let ve=0;ve<E.__webglColorRenderbuffer.length;ve++)E.__webglColorRenderbuffer[ve]&&r.deleteRenderbuffer(E.__webglColorRenderbuffer[ve]);E.__webglDepthRenderbuffer&&r.deleteRenderbuffer(E.__webglDepthRenderbuffer)}const j=P.textures;for(let ve=0,fe=j.length;ve<fe;ve++){const me=n.get(j[ve]);me.__webglTexture&&(r.deleteTexture(me.__webglTexture),o.memory.textures--),n.remove(j[ve])}n.remove(P)}let R=0;function U(){R=0}function H(){const P=R;return P>=i.maxTextures&&console.warn("THREE.WebGLTextures: Trying to use "+P+" texture units while this GPU supports only "+i.maxTextures),R+=1,P}function F(P){const E=[];return E.push(P.wrapS),E.push(P.wrapT),E.push(P.wrapR||0),E.push(P.magFilter),E.push(P.minFilter),E.push(P.anisotropy),E.push(P.internalFormat),E.push(P.format),E.push(P.type),E.push(P.generateMipmaps),E.push(P.premultiplyAlpha),E.push(P.flipY),E.push(P.unpackAlignment),E.push(P.colorSpace),E.join()}function Y(P,E){const j=n.get(P);if(P.isVideoTexture&&be(P),P.isRenderTargetTexture===!1&&P.version>0&&j.__version!==P.version){const ve=P.image;if(ve===null)console.warn("THREE.WebGLRenderer: Texture marked for update but no image data found.");else if(ve.complete===!1)console.warn("THREE.WebGLRenderer: Texture marked for update but image is incomplete");else{X(j,P,E);return}}t.bindTexture(r.TEXTURE_2D,j.__webglTexture,r.TEXTURE0+E)}function D(P,E){const j=n.get(P);if(P.version>0&&j.__version!==P.version){X(j,P,E);return}t.bindTexture(r.TEXTURE_2D_ARRAY,j.__webglTexture,r.TEXTURE0+E)}function G(P,E){const j=n.get(P);if(P.version>0&&j.__version!==P.version){X(j,P,E);return}t.bindTexture(r.TEXTURE_3D,j.__webglTexture,r.TEXTURE0+E)}function N(P,E){const j=n.get(P);if(P.version>0&&j.__version!==P.version){q(j,P,E);return}t.bindTexture(r.TEXTURE_CUBE_MAP,j.__webglTexture,r.TEXTURE0+E)}const ie={[Ss]:r.REPEAT,[Or]:r.CLAMP_TO_EDGE,[Yd]:r.MIRRORED_REPEAT},k={[Rr]:r.NEAREST,[Uy]:r.NEAREST_MIPMAP_NEAREST,[Sc]:r.NEAREST_MIPMAP_LINEAR,[Hr]:r.LINEAR,[Rh]:r.LINEAR_MIPMAP_NEAREST,[_o]:r.LINEAR_MIPMAP_LINEAR},se={[zy]:r.NEVER,[$y]:r.ALWAYS,[Wy]:r.LESS,[Cv]:r.LEQUAL,[Gy]:r.EQUAL,[Yy]:r.GEQUAL,[Vy]:r.GREATER,[Xy]:r.NOTEQUAL};function _e(P,E){if(E.type===ss&&e.has("OES_texture_float_linear")===!1&&(E.magFilter===Hr||E.magFilter===Rh||E.magFilter===Sc||E.magFilter===_o||E.minFilter===Hr||E.minFilter===Rh||E.minFilter===Sc||E.minFilter===_o)&&console.warn("THREE.WebGLRenderer: Unable to use linear filtering with floating point textures. OES_texture_float_linear not supported on this device."),r.texParameteri(P,r.TEXTURE_WRAP_S,ie[E.wrapS]),r.texParameteri(P,r.TEXTURE_WRAP_T,ie[E.wrapT]),(P===r.TEXTURE_3D||P===r.TEXTURE_2D_ARRAY)&&r.texParameteri(P,r.TEXTURE_WRAP_R,ie[E.wrapR]),r.texParameteri(P,r.TEXTURE_MAG_FILTER,k[E.magFilter]),r.texParameteri(P,r.TEXTURE_MIN_FILTER,k[E.minFilter]),E.compareFunction&&(r.texParameteri(P,r.TEXTURE_COMPARE_MODE,r.COMPARE_REF_TO_TEXTURE),r.texParameteri(P,r.TEXTURE_COMPARE_FUNC,se[E.compareFunction])),e.has("EXT_texture_filter_anisotropic")===!0){if(E.magFilter===Rr||E.minFilter!==Sc&&E.minFilter!==_o||E.type===ss&&e.has("OES_texture_float_linear")===!1)return;if(E.anisotropy>1||n.get(E).__currentAnisotropy){const j=e.get("EXT_texture_filter_anisotropic");r.texParameterf(P,j.TEXTURE_MAX_ANISOTROPY_EXT,Math.min(E.anisotropy,i.getMaxAnisotropy())),n.get(E).__currentAnisotropy=E.anisotropy}}}function Me(P,E){let j=!1;P.__webglInit===void 0&&(P.__webglInit=!0,E.addEventListener("dispose",A));const ve=E.source;let fe=d.get(ve);fe===void 0&&(fe={},d.set(ve,fe));const me=F(E);if(me!==P.__cacheKey){fe[me]===void 0&&(fe[me]={texture:r.createTexture(),usedTimes:0},o.memory.textures++,j=!0),fe[me].usedTimes++;const he=fe[P.__cacheKey];he!==void 0&&(fe[P.__cacheKey].usedTimes--,he.usedTimes===0&&S(E)),P.__cacheKey=me,P.__webglTexture=fe[me].texture}return j}function X(P,E,j){let ve=r.TEXTURE_2D;(E.isDataArrayTexture||E.isCompressedArrayTexture)&&(ve=r.TEXTURE_2D_ARRAY),E.isData3DTexture&&(ve=r.TEXTURE_3D);const fe=Me(P,E),me=E.source;t.bindTexture(ve,P.__webglTexture,r.TEXTURE0+j);const he=n.get(me);if(me.version!==he.__version||fe===!0){t.activeTexture(r.TEXTURE0+j);const Se=Bt.getPrimaries(Bt.workingColorSpace),ke=E.colorSpace===bs?null:Bt.getPrimaries(E.colorSpace),st=E.colorSpace===bs||Se===ke?r.NONE:r.BROWSER_DEFAULT_WEBGL;r.pixelStorei(r.UNPACK_FLIP_Y_WEBGL,E.flipY),r.pixelStorei(r.UNPACK_PREMULTIPLY_ALPHA_WEBGL,E.premultiplyAlpha),r.pixelStorei(r.UNPACK_ALIGNMENT,E.unpackAlignment),r.pixelStorei(r.UNPACK_COLORSPACE_CONVERSION_WEBGL,st);let Ee=v(E.image,!1,i.maxTextureSize);Ee=Re(E,Ee);const De=s.convert(E.format,E.colorSpace),$e=s.convert(E.type);let Qe=x(E.internalFormat,De,$e,E.colorSpace,E.isVideoTexture);_e(ve,E);let ze;const ft=E.mipmaps,Be=E.isVideoTexture!==!0,rt=he.__version===void 0||fe===!0,W=me.dataReady,Pe=T(E,Ee);if(E.isDepthTexture)Qe=y(E.format===Ba,E.type),rt&&(Be?t.texStorage2D(r.TEXTURE_2D,1,Qe,Ee.width,Ee.height):t.texImage2D(r.TEXTURE_2D,0,Qe,Ee.width,Ee.height,0,De,$e,null));else if(E.isDataTexture)if(ft.length>0){Be&&rt&&t.texStorage2D(r.TEXTURE_2D,Pe,Qe,ft[0].width,ft[0].height);for(let ce=0,pe=ft.length;ce<pe;ce++)ze=ft[ce],Be?W&&t.texSubImage2D(r.TEXTURE_2D,ce,0,0,ze.width,ze.height,De,$e,ze.data):t.texImage2D(r.TEXTURE_2D,ce,Qe,ze.width,ze.height,0,De,$e,ze.data);E.generateMipmaps=!1}else Be?(rt&&t.texStorage2D(r.TEXTURE_2D,Pe,Qe,Ee.width,Ee.height),W&&t.texSubImage2D(r.TEXTURE_2D,0,0,0,Ee.width,Ee.height,De,$e,Ee.data)):t.texImage2D(r.TEXTURE_2D,0,Qe,Ee.width,Ee.height,0,De,$e,Ee.data);else if(E.isCompressedTexture)if(E.isCompressedArrayTexture){Be&&rt&&t.texStorage3D(r.TEXTURE_2D_ARRAY,Pe,Qe,ft[0].width,ft[0].height,Ee.depth);for(let ce=0,pe=ft.length;ce<pe;ce++)if(ze=ft[ce],E.format!==Cr)if(De!==null)if(Be){if(W)if(E.layerUpdates.size>0){const Oe=Jm(ze.width,ze.height,E.format,E.type);for(const He of E.layerUpdates){const at=ze.data.subarray(He*Oe/ze.data.BYTES_PER_ELEMENT,(He+1)*Oe/ze.data.BYTES_PER_ELEMENT);t.compressedTexSubImage3D(r.TEXTURE_2D_ARRAY,ce,0,0,He,ze.width,ze.height,1,De,at)}E.clearLayerUpdates()}else t.compressedTexSubImage3D(r.TEXTURE_2D_ARRAY,ce,0,0,0,ze.width,ze.height,Ee.depth,De,ze.data)}else t.compressedTexImage3D(r.TEXTURE_2D_ARRAY,ce,Qe,ze.width,ze.height,Ee.depth,0,ze.data,0,0);else console.warn("THREE.WebGLRenderer: Attempt to load unsupported compressed texture format in .uploadTexture()");else Be?W&&t.texSubImage3D(r.TEXTURE_2D_ARRAY,ce,0,0,0,ze.width,ze.height,Ee.depth,De,$e,ze.data):t.texImage3D(r.TEXTURE_2D_ARRAY,ce,Qe,ze.width,ze.height,Ee.depth,0,De,$e,ze.data)}else{Be&&rt&&t.texStorage2D(r.TEXTURE_2D,Pe,Qe,ft[0].width,ft[0].height);for(let ce=0,pe=ft.length;ce<pe;ce++)ze=ft[ce],E.format!==Cr?De!==null?Be?W&&t.compressedTexSubImage2D(r.TEXTURE_2D,ce,0,0,ze.width,ze.height,De,ze.data):t.compressedTexImage2D(r.TEXTURE_2D,ce,Qe,ze.width,ze.height,0,ze.data):console.warn("THREE.WebGLRenderer: Attempt to load unsupported compressed texture format in .uploadTexture()"):Be?W&&t.texSubImage2D(r.TEXTURE_2D,ce,0,0,ze.width,ze.height,De,$e,ze.data):t.texImage2D(r.TEXTURE_2D,ce,Qe,ze.width,ze.height,0,De,$e,ze.data)}else if(E.isDataArrayTexture)if(Be){if(rt&&t.texStorage3D(r.TEXTURE_2D_ARRAY,Pe,Qe,Ee.width,Ee.height,Ee.depth),W)if(E.layerUpdates.size>0){const ce=Jm(Ee.width,Ee.height,E.format,E.type);for(const pe of E.layerUpdates){const Oe=Ee.data.subarray(pe*ce/Ee.data.BYTES_PER_ELEMENT,(pe+1)*ce/Ee.data.BYTES_PER_ELEMENT);t.texSubImage3D(r.TEXTURE_2D_ARRAY,0,0,0,pe,Ee.width,Ee.height,1,De,$e,Oe)}E.clearLayerUpdates()}else t.texSubImage3D(r.TEXTURE_2D_ARRAY,0,0,0,0,Ee.width,Ee.height,Ee.depth,De,$e,Ee.data)}else t.texImage3D(r.TEXTURE_2D_ARRAY,0,Qe,Ee.width,Ee.height,Ee.depth,0,De,$e,Ee.data);else if(E.isData3DTexture)Be?(rt&&t.texStorage3D(r.TEXTURE_3D,Pe,Qe,Ee.width,Ee.height,Ee.depth),W&&t.texSubImage3D(r.TEXTURE_3D,0,0,0,0,Ee.width,Ee.height,Ee.depth,De,$e,Ee.data)):t.texImage3D(r.TEXTURE_3D,0,Qe,Ee.width,Ee.height,Ee.depth,0,De,$e,Ee.data);else if(E.isFramebufferTexture){if(rt)if(Be)t.texStorage2D(r.TEXTURE_2D,Pe,Qe,Ee.width,Ee.height);else{let ce=Ee.width,pe=Ee.height;for(let Oe=0;Oe<Pe;Oe++)t.texImage2D(r.TEXTURE_2D,Oe,Qe,ce,pe,0,De,$e,null),ce>>=1,pe>>=1}}else if(ft.length>0){if(Be&&rt){const ce=Ae(ft[0]);t.texStorage2D(r.TEXTURE_2D,Pe,Qe,ce.width,ce.height)}for(let ce=0,pe=ft.length;ce<pe;ce++)ze=ft[ce],Be?W&&t.texSubImage2D(r.TEXTURE_2D,ce,0,0,De,$e,ze):t.texImage2D(r.TEXTURE_2D,ce,Qe,De,$e,ze);E.generateMipmaps=!1}else if(Be){if(rt){const ce=Ae(Ee);t.texStorage2D(r.TEXTURE_2D,Pe,Qe,ce.width,ce.height)}W&&t.texSubImage2D(r.TEXTURE_2D,0,0,0,De,$e,Ee)}else t.texImage2D(r.TEXTURE_2D,0,Qe,De,$e,Ee);p(E)&&g(ve),he.__version=me.version,E.onUpdate&&E.onUpdate(E)}P.__version=E.version}function q(P,E,j){if(E.image.length!==6)return;const ve=Me(P,E),fe=E.source;t.bindTexture(r.TEXTURE_CUBE_MAP,P.__webglTexture,r.TEXTURE0+j);const me=n.get(fe);if(fe.version!==me.__version||ve===!0){t.activeTexture(r.TEXTURE0+j);const he=Bt.getPrimaries(Bt.workingColorSpace),Se=E.colorSpace===bs?null:Bt.getPrimaries(E.colorSpace),ke=E.colorSpace===bs||he===Se?r.NONE:r.BROWSER_DEFAULT_WEBGL;r.pixelStorei(r.UNPACK_FLIP_Y_WEBGL,E.flipY),r.pixelStorei(r.UNPACK_PREMULTIPLY_ALPHA_WEBGL,E.premultiplyAlpha),r.pixelStorei(r.UNPACK_ALIGNMENT,E.unpackAlignment),r.pixelStorei(r.UNPACK_COLORSPACE_CONVERSION_WEBGL,ke);const st=E.isCompressedTexture||E.image[0].isCompressedTexture,Ee=E.image[0]&&E.image[0].isDataTexture,De=[];for(let pe=0;pe<6;pe++)!st&&!Ee?De[pe]=v(E.image[pe],!0,i.maxCubemapSize):De[pe]=Ee?E.image[pe].image:E.image[pe],De[pe]=Re(E,De[pe]);const $e=De[0],Qe=s.convert(E.format,E.colorSpace),ze=s.convert(E.type),ft=x(E.internalFormat,Qe,ze,E.colorSpace),Be=E.isVideoTexture!==!0,rt=me.__version===void 0||ve===!0,W=fe.dataReady;let Pe=T(E,$e);_e(r.TEXTURE_CUBE_MAP,E);let ce;if(st){Be&&rt&&t.texStorage2D(r.TEXTURE_CUBE_MAP,Pe,ft,$e.width,$e.height);for(let pe=0;pe<6;pe++){ce=De[pe].mipmaps;for(let Oe=0;Oe<ce.length;Oe++){const He=ce[Oe];E.format!==Cr?Qe!==null?Be?W&&t.compressedTexSubImage2D(r.TEXTURE_CUBE_MAP_POSITIVE_X+pe,Oe,0,0,He.width,He.height,Qe,He.data):t.compressedTexImage2D(r.TEXTURE_CUBE_MAP_POSITIVE_X+pe,Oe,ft,He.width,He.height,0,He.data):console.warn("THREE.WebGLRenderer: Attempt to load unsupported compressed texture format in .setTextureCube()"):Be?W&&t.texSubImage2D(r.TEXTURE_CUBE_MAP_POSITIVE_X+pe,Oe,0,0,He.width,He.height,Qe,ze,He.data):t.texImage2D(r.TEXTURE_CUBE_MAP_POSITIVE_X+pe,Oe,ft,He.width,He.height,0,Qe,ze,He.data)}}}else{if(ce=E.mipmaps,Be&&rt){ce.length>0&&Pe++;const pe=Ae(De[0]);t.texStorage2D(r.TEXTURE_CUBE_MAP,Pe,ft,pe.width,pe.height)}for(let pe=0;pe<6;pe++)if(Ee){Be?W&&t.texSubImage2D(r.TEXTURE_CUBE_MAP_POSITIVE_X+pe,0,0,0,De[pe].width,De[pe].height,Qe,ze,De[pe].data):t.texImage2D(r.TEXTURE_CUBE_MAP_POSITIVE_X+pe,0,ft,De[pe].width,De[pe].height,0,Qe,ze,De[pe].data);for(let Oe=0;Oe<ce.length;Oe++){const at=ce[Oe].image[pe].image;Be?W&&t.texSubImage2D(r.TEXTURE_CUBE_MAP_POSITIVE_X+pe,Oe+1,0,0,at.width,at.height,Qe,ze,at.data):t.texImage2D(r.TEXTURE_CUBE_MAP_POSITIVE_X+pe,Oe+1,ft,at.width,at.height,0,Qe,ze,at.data)}}else{Be?W&&t.texSubImage2D(r.TEXTURE_CUBE_MAP_POSITIVE_X+pe,0,0,0,Qe,ze,De[pe]):t.texImage2D(r.TEXTURE_CUBE_MAP_POSITIVE_X+pe,0,ft,Qe,ze,De[pe]);for(let Oe=0;Oe<ce.length;Oe++){const He=ce[Oe];Be?W&&t.texSubImage2D(r.TEXTURE_CUBE_MAP_POSITIVE_X+pe,Oe+1,0,0,Qe,ze,He.image[pe]):t.texImage2D(r.TEXTURE_CUBE_MAP_POSITIVE_X+pe,Oe+1,ft,Qe,ze,He.image[pe])}}}p(E)&&g(r.TEXTURE_CUBE_MAP),me.__version=fe.version,E.onUpdate&&E.onUpdate(E)}P.__version=E.version}function Q(P,E,j,ve,fe,me){const he=s.convert(j.format,j.colorSpace),Se=s.convert(j.type),ke=x(j.internalFormat,he,Se,j.colorSpace),st=n.get(E),Ee=n.get(j);if(Ee.__renderTarget=E,!st.__hasExternalTextures){const De=Math.max(1,E.width>>me),$e=Math.max(1,E.height>>me);fe===r.TEXTURE_3D||fe===r.TEXTURE_2D_ARRAY?t.texImage3D(fe,me,ke,De,$e,E.depth,0,he,Se,null):t.texImage2D(fe,me,ke,De,$e,0,he,Se,null)}t.bindFramebuffer(r.FRAMEBUFFER,P),B(E)?a.framebufferTexture2DMultisampleEXT(r.FRAMEBUFFER,ve,fe,Ee.__webglTexture,0,J(E)):(fe===r.TEXTURE_2D||fe>=r.TEXTURE_CUBE_MAP_POSITIVE_X&&fe<=r.TEXTURE_CUBE_MAP_NEGATIVE_Z)&&r.framebufferTexture2D(r.FRAMEBUFFER,ve,fe,Ee.__webglTexture,me),t.bindFramebuffer(r.FRAMEBUFFER,null)}function ee(P,E,j){if(r.bindRenderbuffer(r.RENDERBUFFER,P),E.depthBuffer){const ve=E.depthTexture,fe=ve&&ve.isDepthTexture?ve.type:null,me=y(E.stencilBuffer,fe),he=E.stencilBuffer?r.DEPTH_STENCIL_ATTACHMENT:r.DEPTH_ATTACHMENT,Se=J(E);B(E)?a.renderbufferStorageMultisampleEXT(r.RENDERBUFFER,Se,me,E.width,E.height):j?r.renderbufferStorageMultisample(r.RENDERBUFFER,Se,me,E.width,E.height):r.renderbufferStorage(r.RENDERBUFFER,me,E.width,E.height),r.framebufferRenderbuffer(r.FRAMEBUFFER,he,r.RENDERBUFFER,P)}else{const ve=E.textures;for(let fe=0;fe<ve.length;fe++){const me=ve[fe],he=s.convert(me.format,me.colorSpace),Se=s.convert(me.type),ke=x(me.internalFormat,he,Se,me.colorSpace),st=J(E);j&&B(E)===!1?r.renderbufferStorageMultisample(r.RENDERBUFFER,st,ke,E.width,E.height):B(E)?a.renderbufferStorageMultisampleEXT(r.RENDERBUFFER,st,ke,E.width,E.height):r.renderbufferStorage(r.RENDERBUFFER,ke,E.width,E.height)}}r.bindRenderbuffer(r.RENDERBUFFER,null)}function $(P,E){if(E&&E.isWebGLCubeRenderTarget)throw new Error("Depth Texture with cube render targets is not supported");if(t.bindFramebuffer(r.FRAMEBUFFER,P),!(E.depthTexture&&E.depthTexture.isDepthTexture))throw new Error("renderTarget.depthTexture must be an instance of THREE.DepthTexture");const ve=n.get(E.depthTexture);ve.__renderTarget=E,(!ve.__webglTexture||E.depthTexture.image.width!==E.width||E.depthTexture.image.height!==E.height)&&(E.depthTexture.image.width=E.width,E.depthTexture.image.height=E.height,E.depthTexture.needsUpdate=!0),Y(E.depthTexture,0);const fe=ve.__webglTexture,me=J(E);if(E.depthTexture.format===ba)B(E)?a.framebufferTexture2DMultisampleEXT(r.FRAMEBUFFER,r.DEPTH_ATTACHMENT,r.TEXTURE_2D,fe,0,me):r.framebufferTexture2D(r.FRAMEBUFFER,r.DEPTH_ATTACHMENT,r.TEXTURE_2D,fe,0);else if(E.depthTexture.format===Ba)B(E)?a.framebufferTexture2DMultisampleEXT(r.FRAMEBUFFER,r.DEPTH_STENCIL_ATTACHMENT,r.TEXTURE_2D,fe,0,me):r.framebufferTexture2D(r.FRAMEBUFFER,r.DEPTH_STENCIL_ATTACHMENT,r.TEXTURE_2D,fe,0);else throw new Error("Unknown depthTexture format")}function V(P){const E=n.get(P),j=P.isWebGLCubeRenderTarget===!0;if(E.__boundDepthTexture!==P.depthTexture){const ve=P.depthTexture;if(E.__depthDisposeCallback&&E.__depthDisposeCallback(),ve){const fe=()=>{delete E.__boundDepthTexture,delete E.__depthDisposeCallback,ve.removeEventListener("dispose",fe)};ve.addEventListener("dispose",fe),E.__depthDisposeCallback=fe}E.__boundDepthTexture=ve}if(P.depthTexture&&!E.__autoAllocateDepthBuffer){if(j)throw new Error("target.depthTexture not supported in Cube render targets");$(E.__webglFramebuffer,P)}else if(j){E.__webglDepthbuffer=[];for(let ve=0;ve<6;ve++)if(t.bindFramebuffer(r.FRAMEBUFFER,E.__webglFramebuffer[ve]),E.__webglDepthbuffer[ve]===void 0)E.__webglDepthbuffer[ve]=r.createRenderbuffer(),ee(E.__webglDepthbuffer[ve],P,!1);else{const fe=P.stencilBuffer?r.DEPTH_STENCIL_ATTACHMENT:r.DEPTH_ATTACHMENT,me=E.__webglDepthbuffer[ve];r.bindRenderbuffer(r.RENDERBUFFER,me),r.framebufferRenderbuffer(r.FRAMEBUFFER,fe,r.RENDERBUFFER,me)}}else if(t.bindFramebuffer(r.FRAMEBUFFER,E.__webglFramebuffer),E.__webglDepthbuffer===void 0)E.__webglDepthbuffer=r.createRenderbuffer(),ee(E.__webglDepthbuffer,P,!1);else{const ve=P.stencilBuffer?r.DEPTH_STENCIL_ATTACHMENT:r.DEPTH_ATTACHMENT,fe=E.__webglDepthbuffer;r.bindRenderbuffer(r.RENDERBUFFER,fe),r.framebufferRenderbuffer(r.FRAMEBUFFER,ve,r.RENDERBUFFER,fe)}t.bindFramebuffer(r.FRAMEBUFFER,null)}function te(P,E,j){const ve=n.get(P);E!==void 0&&Q(ve.__webglFramebuffer,P,P.texture,r.COLOR_ATTACHMENT0,r.TEXTURE_2D,0),j!==void 0&&V(P)}function le(P){const E=P.texture,j=n.get(P),ve=n.get(E);P.addEventListener("dispose",b);const fe=P.textures,me=P.isWebGLCubeRenderTarget===!0,he=fe.length>1;if(he||(ve.__webglTexture===void 0&&(ve.__webglTexture=r.createTexture()),ve.__version=E.version,o.memory.textures++),me){j.__webglFramebuffer=[];for(let Se=0;Se<6;Se++)if(E.mipmaps&&E.mipmaps.length>0){j.__webglFramebuffer[Se]=[];for(let ke=0;ke<E.mipmaps.length;ke++)j.__webglFramebuffer[Se][ke]=r.createFramebuffer()}else j.__webglFramebuffer[Se]=r.createFramebuffer()}else{if(E.mipmaps&&E.mipmaps.length>0){j.__webglFramebuffer=[];for(let Se=0;Se<E.mipmaps.length;Se++)j.__webglFramebuffer[Se]=r.createFramebuffer()}else j.__webglFramebuffer=r.createFramebuffer();if(he)for(let Se=0,ke=fe.length;Se<ke;Se++){const st=n.get(fe[Se]);st.__webglTexture===void 0&&(st.__webglTexture=r.createTexture(),o.memory.textures++)}if(P.samples>0&&B(P)===!1){j.__webglMultisampledFramebuffer=r.createFramebuffer(),j.__webglColorRenderbuffer=[],t.bindFramebuffer(r.FRAMEBUFFER,j.__webglMultisampledFramebuffer);for(let Se=0;Se<fe.length;Se++){const ke=fe[Se];j.__webglColorRenderbuffer[Se]=r.createRenderbuffer(),r.bindRenderbuffer(r.RENDERBUFFER,j.__webglColorRenderbuffer[Se]);const st=s.convert(ke.format,ke.colorSpace),Ee=s.convert(ke.type),De=x(ke.internalFormat,st,Ee,ke.colorSpace,P.isXRRenderTarget===!0),$e=J(P);r.renderbufferStorageMultisample(r.RENDERBUFFER,$e,De,P.width,P.height),r.framebufferRenderbuffer(r.FRAMEBUFFER,r.COLOR_ATTACHMENT0+Se,r.RENDERBUFFER,j.__webglColorRenderbuffer[Se])}r.bindRenderbuffer(r.RENDERBUFFER,null),P.depthBuffer&&(j.__webglDepthRenderbuffer=r.createRenderbuffer(),ee(j.__webglDepthRenderbuffer,P,!0)),t.bindFramebuffer(r.FRAMEBUFFER,null)}}if(me){t.bindTexture(r.TEXTURE_CUBE_MAP,ve.__webglTexture),_e(r.TEXTURE_CUBE_MAP,E);for(let Se=0;Se<6;Se++)if(E.mipmaps&&E.mipmaps.length>0)for(let ke=0;ke<E.mipmaps.length;ke++)Q(j.__webglFramebuffer[Se][ke],P,E,r.COLOR_ATTACHMENT0,r.TEXTURE_CUBE_MAP_POSITIVE_X+Se,ke);else Q(j.__webglFramebuffer[Se],P,E,r.COLOR_ATTACHMENT0,r.TEXTURE_CUBE_MAP_POSITIVE_X+Se,0);p(E)&&g(r.TEXTURE_CUBE_MAP),t.unbindTexture()}else if(he){for(let Se=0,ke=fe.length;Se<ke;Se++){const st=fe[Se],Ee=n.get(st);t.bindTexture(r.TEXTURE_2D,Ee.__webglTexture),_e(r.TEXTURE_2D,st),Q(j.__webglFramebuffer,P,st,r.COLOR_ATTACHMENT0+Se,r.TEXTURE_2D,0),p(st)&&g(r.TEXTURE_2D)}t.unbindTexture()}else{let Se=r.TEXTURE_2D;if((P.isWebGL3DRenderTarget||P.isWebGLArrayRenderTarget)&&(Se=P.isWebGL3DRenderTarget?r.TEXTURE_3D:r.TEXTURE_2D_ARRAY),t.bindTexture(Se,ve.__webglTexture),_e(Se,E),E.mipmaps&&E.mipmaps.length>0)for(let ke=0;ke<E.mipmaps.length;ke++)Q(j.__webglFramebuffer[ke],P,E,r.COLOR_ATTACHMENT0,Se,ke);else Q(j.__webglFramebuffer,P,E,r.COLOR_ATTACHMENT0,Se,0);p(E)&&g(Se),t.unbindTexture()}P.depthBuffer&&V(P)}function ue(P){const E=P.textures;for(let j=0,ve=E.length;j<ve;j++){const fe=E[j];if(p(fe)){const me=_(P),he=n.get(fe).__webglTexture;t.bindTexture(me,he),g(me),t.unbindTexture()}}}const ge=[],I=[];function ye(P){if(P.samples>0){if(B(P)===!1){const E=P.textures,j=P.width,ve=P.height;let fe=r.COLOR_BUFFER_BIT;const me=P.stencilBuffer?r.DEPTH_STENCIL_ATTACHMENT:r.DEPTH_ATTACHMENT,he=n.get(P),Se=E.length>1;if(Se)for(let ke=0;ke<E.length;ke++)t.bindFramebuffer(r.FRAMEBUFFER,he.__webglMultisampledFramebuffer),r.framebufferRenderbuffer(r.FRAMEBUFFER,r.COLOR_ATTACHMENT0+ke,r.RENDERBUFFER,null),t.bindFramebuffer(r.FRAMEBUFFER,he.__webglFramebuffer),r.framebufferTexture2D(r.DRAW_FRAMEBUFFER,r.COLOR_ATTACHMENT0+ke,r.TEXTURE_2D,null,0);t.bindFramebuffer(r.READ_FRAMEBUFFER,he.__webglMultisampledFramebuffer),t.bindFramebuffer(r.DRAW_FRAMEBUFFER,he.__webglFramebuffer);for(let ke=0;ke<E.length;ke++){if(P.resolveDepthBuffer&&(P.depthBuffer&&(fe|=r.DEPTH_BUFFER_BIT),P.stencilBuffer&&P.resolveStencilBuffer&&(fe|=r.STENCIL_BUFFER_BIT)),Se){r.framebufferRenderbuffer(r.READ_FRAMEBUFFER,r.COLOR_ATTACHMENT0,r.RENDERBUFFER,he.__webglColorRenderbuffer[ke]);const st=n.get(E[ke]).__webglTexture;r.framebufferTexture2D(r.DRAW_FRAMEBUFFER,r.COLOR_ATTACHMENT0,r.TEXTURE_2D,st,0)}r.blitFramebuffer(0,0,j,ve,0,0,j,ve,fe,r.NEAREST),l===!0&&(ge.length=0,I.length=0,ge.push(r.COLOR_ATTACHMENT0+ke),P.depthBuffer&&P.resolveDepthBuffer===!1&&(ge.push(me),I.push(me),r.invalidateFramebuffer(r.DRAW_FRAMEBUFFER,I)),r.invalidateFramebuffer(r.READ_FRAMEBUFFER,ge))}if(t.bindFramebuffer(r.READ_FRAMEBUFFER,null),t.bindFramebuffer(r.DRAW_FRAMEBUFFER,null),Se)for(let ke=0;ke<E.length;ke++){t.bindFramebuffer(r.FRAMEBUFFER,he.__webglMultisampledFramebuffer),r.framebufferRenderbuffer(r.FRAMEBUFFER,r.COLOR_ATTACHMENT0+ke,r.RENDERBUFFER,he.__webglColorRenderbuffer[ke]);const st=n.get(E[ke]).__webglTexture;t.bindFramebuffer(r.FRAMEBUFFER,he.__webglFramebuffer),r.framebufferTexture2D(r.DRAW_FRAMEBUFFER,r.COLOR_ATTACHMENT0+ke,r.TEXTURE_2D,st,0)}t.bindFramebuffer(r.DRAW_FRAMEBUFFER,he.__webglMultisampledFramebuffer)}else if(P.depthBuffer&&P.resolveDepthBuffer===!1&&l){const E=P.stencilBuffer?r.DEPTH_STENCIL_ATTACHMENT:r.DEPTH_ATTACHMENT;r.invalidateFramebuffer(r.DRAW_FRAMEBUFFER,[E])}}}function J(P){return Math.min(i.maxSamples,P.samples)}function B(P){const E=n.get(P);return P.samples>0&&e.has("WEBGL_multisampled_render_to_texture")===!0&&E.__useRenderToTexture!==!1}function be(P){const E=o.render.frame;u.get(P)!==E&&(u.set(P,E),P.update())}function Re(P,E){const j=P.colorSpace,ve=P.format,fe=P.type;return P.isCompressedTexture===!0||P.isVideoTexture===!0||j!==Oa&&j!==bs&&(Bt.getTransfer(j)===jt?(ve!==Cr||fe!==fs)&&console.warn("THREE.WebGLTextures: sRGB encoded textures have to use RGBAFormat and UnsignedByteType."):console.error("THREE.WebGLTextures: Unsupported texture color space:",j)),E}function Ae(P){return typeof HTMLImageElement<"u"&&P instanceof HTMLImageElement?(c.width=P.naturalWidth||P.width,c.height=P.naturalHeight||P.height):typeof VideoFrame<"u"&&P instanceof VideoFrame?(c.width=P.displayWidth,c.height=P.displayHeight):(c.width=P.width,c.height=P.height),c}this.allocateTextureUnit=H,this.resetTextureUnits=U,this.setTexture2D=Y,this.setTexture2DArray=D,this.setTexture3D=G,this.setTextureCube=N,this.rebindTextures=te,this.setupRenderTarget=le,this.updateRenderTargetMipmap=ue,this.updateMultisampleRenderTarget=ye,this.setupDepthRenderbuffer=V,this.setupFrameBufferTexture=Q,this.useMultisampledRTT=B}function ST(r,e){function t(n,i=bs){let s;const o=Bt.getTransfer(i);if(n===fs)return r.UNSIGNED_BYTE;if(n===cp)return r.UNSIGNED_SHORT_4_4_4_4;if(n===up)return r.UNSIGNED_SHORT_5_5_5_1;if(n===xv)return r.UNSIGNED_INT_5_9_9_9_REV;if(n===vv)return r.BYTE;if(n===_v)return r.SHORT;if(n===jl)return r.UNSIGNED_SHORT;if(n===lp)return r.INT;if(n===Uo)return r.UNSIGNED_INT;if(n===ss)return r.FLOAT;if(n===cs)return r.HALF_FLOAT;if(n===yv)return r.ALPHA;if(n===Mv)return r.RGB;if(n===Cr)return r.RGBA;if(n===Sv)return r.LUMINANCE;if(n===bv)return r.LUMINANCE_ALPHA;if(n===ba)return r.DEPTH_COMPONENT;if(n===Ba)return r.DEPTH_STENCIL;if(n===wv)return r.RED;if(n===hp)return r.RED_INTEGER;if(n===Tv)return r.RG;if(n===dp)return r.RG_INTEGER;if(n===fp)return r.RGBA_INTEGER;if(n===yu||n===Mu||n===Su||n===bu)if(o===jt)if(s=e.get("WEBGL_compressed_texture_s3tc_srgb"),s!==null){if(n===yu)return s.COMPRESSED_SRGB_S3TC_DXT1_EXT;if(n===Mu)return s.COMPRESSED_SRGB_ALPHA_S3TC_DXT1_EXT;if(n===Su)return s.COMPRESSED_SRGB_ALPHA_S3TC_DXT3_EXT;if(n===bu)return s.COMPRESSED_SRGB_ALPHA_S3TC_DXT5_EXT}else return null;else if(s=e.get("WEBGL_compressed_texture_s3tc"),s!==null){if(n===yu)return s.COMPRESSED_RGB_S3TC_DXT1_EXT;if(n===Mu)return s.COMPRESSED_RGBA_S3TC_DXT1_EXT;if(n===Su)return s.COMPRESSED_RGBA_S3TC_DXT3_EXT;if(n===bu)return s.COMPRESSED_RGBA_S3TC_DXT5_EXT}else return null;if(n===$d||n===qd||n===jd||n===Kd)if(s=e.get("WEBGL_compressed_texture_pvrtc"),s!==null){if(n===$d)return s.COMPRESSED_RGB_PVRTC_4BPPV1_IMG;if(n===qd)return s.COMPRESSED_RGB_PVRTC_2BPPV1_IMG;if(n===jd)return s.COMPRESSED_RGBA_PVRTC_4BPPV1_IMG;if(n===Kd)return s.COMPRESSED_RGBA_PVRTC_2BPPV1_IMG}else return null;if(n===Zd||n===Jd||n===Qd)if(s=e.get("WEBGL_compressed_texture_etc"),s!==null){if(n===Zd||n===Jd)return o===jt?s.COMPRESSED_SRGB8_ETC2:s.COMPRESSED_RGB8_ETC2;if(n===Qd)return o===jt?s.COMPRESSED_SRGB8_ALPHA8_ETC2_EAC:s.COMPRESSED_RGBA8_ETC2_EAC}else return null;if(n===ef||n===tf||n===nf||n===rf||n===sf||n===of||n===af||n===lf||n===cf||n===uf||n===hf||n===df||n===ff||n===pf)if(s=e.get("WEBGL_compressed_texture_astc"),s!==null){if(n===ef)return o===jt?s.COMPRESSED_SRGB8_ALPHA8_ASTC_4x4_KHR:s.COMPRESSED_RGBA_ASTC_4x4_KHR;if(n===tf)return o===jt?s.COMPRESSED_SRGB8_ALPHA8_ASTC_5x4_KHR:s.COMPRESSED_RGBA_ASTC_5x4_KHR;if(n===nf)return o===jt?s.COMPRESSED_SRGB8_ALPHA8_ASTC_5x5_KHR:s.COMPRESSED_RGBA_ASTC_5x5_KHR;if(n===rf)return o===jt?s.COMPRESSED_SRGB8_ALPHA8_ASTC_6x5_KHR:s.COMPRESSED_RGBA_ASTC_6x5_KHR;if(n===sf)return o===jt?s.COMPRESSED_SRGB8_ALPHA8_ASTC_6x6_KHR:s.COMPRESSED_RGBA_ASTC_6x6_KHR;if(n===of)return o===jt?s.COMPRESSED_SRGB8_ALPHA8_ASTC_8x5_KHR:s.COMPRESSED_RGBA_ASTC_8x5_KHR;if(n===af)return o===jt?s.COMPRESSED_SRGB8_ALPHA8_ASTC_8x6_KHR:s.COMPRESSED_RGBA_ASTC_8x6_KHR;if(n===lf)return o===jt?s.COMPRESSED_SRGB8_ALPHA8_ASTC_8x8_KHR:s.COMPRESSED_RGBA_ASTC_8x8_KHR;if(n===cf)return o===jt?s.COMPRESSED_SRGB8_ALPHA8_ASTC_10x5_KHR:s.COMPRESSED_RGBA_ASTC_10x5_KHR;if(n===uf)return o===jt?s.COMPRESSED_SRGB8_ALPHA8_ASTC_10x6_KHR:s.COMPRESSED_RGBA_ASTC_10x6_KHR;if(n===hf)return o===jt?s.COMPRESSED_SRGB8_ALPHA8_ASTC_10x8_KHR:s.COMPRESSED_RGBA_ASTC_10x8_KHR;if(n===df)return o===jt?s.COMPRESSED_SRGB8_ALPHA8_ASTC_10x10_KHR:s.COMPRESSED_RGBA_ASTC_10x10_KHR;if(n===ff)return o===jt?s.COMPRESSED_SRGB8_ALPHA8_ASTC_12x10_KHR:s.COMPRESSED_RGBA_ASTC_12x10_KHR;if(n===pf)return o===jt?s.COMPRESSED_SRGB8_ALPHA8_ASTC_12x12_KHR:s.COMPRESSED_RGBA_ASTC_12x12_KHR}else return null;if(n===wu||n===mf||n===gf)if(s=e.get("EXT_texture_compression_bptc"),s!==null){if(n===wu)return o===jt?s.COMPRESSED_SRGB_ALPHA_BPTC_UNORM_EXT:s.COMPRESSED_RGBA_BPTC_UNORM_EXT;if(n===mf)return s.COMPRESSED_RGB_BPTC_SIGNED_FLOAT_EXT;if(n===gf)return s.COMPRESSED_RGB_BPTC_UNSIGNED_FLOAT_EXT}else return null;if(n===Ev||n===vf||n===_f||n===xf)if(s=e.get("EXT_texture_compression_rgtc"),s!==null){if(n===wu)return s.COMPRESSED_RED_RGTC1_EXT;if(n===vf)return s.COMPRESSED_SIGNED_RED_RGTC1_EXT;if(n===_f)return s.COMPRESSED_RED_GREEN_RGTC2_EXT;if(n===xf)return s.COMPRESSED_SIGNED_RED_GREEN_RGTC2_EXT}else return null;return n===Ua?r.UNSIGNED_INT_24_8:r[n]!==void 0?r[n]:null}return{convert:t}}const bT={type:"move"};class od{constructor(){this._targetRay=null,this._grip=null,this._hand=null}getHandSpace(){return this._hand===null&&(this._hand=new ns,this._hand.matrixAutoUpdate=!1,this._hand.visible=!1,this._hand.joints={},this._hand.inputState={pinching:!1}),this._hand}getTargetRaySpace(){return this._targetRay===null&&(this._targetRay=new ns,this._targetRay.matrixAutoUpdate=!1,this._targetRay.visible=!1,this._targetRay.hasLinearVelocity=!1,this._targetRay.linearVelocity=new ne,this._targetRay.hasAngularVelocity=!1,this._targetRay.angularVelocity=new ne),this._targetRay}getGripSpace(){return this._grip===null&&(this._grip=new ns,this._grip.matrixAutoUpdate=!1,this._grip.visible=!1,this._grip.hasLinearVelocity=!1,this._grip.linearVelocity=new ne,this._grip.hasAngularVelocity=!1,this._grip.angularVelocity=new ne),this._grip}dispatchEvent(e){return this._targetRay!==null&&this._targetRay.dispatchEvent(e),this._grip!==null&&this._grip.dispatchEvent(e),this._hand!==null&&this._hand.dispatchEvent(e),this}connect(e){if(e&&e.hand){const t=this._hand;if(t)for(const n of e.hand.values())this._getHandJoint(t,n)}return this.dispatchEvent({type:"connected",data:e}),this}disconnect(e){return this.dispatchEvent({type:"disconnected",data:e}),this._targetRay!==null&&(this._targetRay.visible=!1),this._grip!==null&&(this._grip.visible=!1),this._hand!==null&&(this._hand.visible=!1),this}update(e,t,n){let i=null,s=null,o=null;const a=this._targetRay,l=this._grip,c=this._hand;if(e&&t.session.visibilityState!=="visible-blurred"){if(c&&e.hand){o=!0;for(const v of e.hand.values()){const p=t.getJointPose(v,n),g=this._getHandJoint(c,v);p!==null&&(g.matrix.fromArray(p.transform.matrix),g.matrix.decompose(g.position,g.rotation,g.scale),g.matrixWorldNeedsUpdate=!0,g.jointRadius=p.radius),g.visible=p!==null}const u=c.joints["index-finger-tip"],h=c.joints["thumb-tip"],d=u.position.distanceTo(h.position),f=.02,m=.005;c.inputState.pinching&&d>f+m?(c.inputState.pinching=!1,this.dispatchEvent({type:"pinchend",handedness:e.handedness,target:this})):!c.inputState.pinching&&d<=f-m&&(c.inputState.pinching=!0,this.dispatchEvent({type:"pinchstart",handedness:e.handedness,target:this}))}else l!==null&&e.gripSpace&&(s=t.getPose(e.gripSpace,n),s!==null&&(l.matrix.fromArray(s.transform.matrix),l.matrix.decompose(l.position,l.rotation,l.scale),l.matrixWorldNeedsUpdate=!0,s.linearVelocity?(l.hasLinearVelocity=!0,l.linearVelocity.copy(s.linearVelocity)):l.hasLinearVelocity=!1,s.angularVelocity?(l.hasAngularVelocity=!0,l.angularVelocity.copy(s.angularVelocity)):l.hasAngularVelocity=!1));a!==null&&(i=t.getPose(e.targetRaySpace,n),i===null&&s!==null&&(i=s),i!==null&&(a.matrix.fromArray(i.transform.matrix),a.matrix.decompose(a.position,a.rotation,a.scale),a.matrixWorldNeedsUpdate=!0,i.linearVelocity?(a.hasLinearVelocity=!0,a.linearVelocity.copy(i.linearVelocity)):a.hasLinearVelocity=!1,i.angularVelocity?(a.hasAngularVelocity=!0,a.angularVelocity.copy(i.angularVelocity)):a.hasAngularVelocity=!1,this.dispatchEvent(bT)))}return a!==null&&(a.visible=i!==null),l!==null&&(l.visible=s!==null),c!==null&&(c.visible=o!==null),this}_getHandJoint(e,t){if(e.joints[t.jointName]===void 0){const n=new ns;n.matrixAutoUpdate=!1,n.visible=!1,e.joints[t.jointName]=n,e.add(n)}return e.joints[t.jointName]}}const wT=`
void main() {

	gl_Position = vec4( position, 1.0 );

}`,TT=`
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

}`;class ET{constructor(){this.texture=null,this.mesh=null,this.depthNear=0,this.depthFar=0}init(e,t,n){if(this.texture===null){const i=new Ri,s=e.properties.get(i);s.__webglTexture=t.texture,(t.depthNear!==n.depthNear||t.depthFar!==n.depthFar)&&(this.depthNear=t.depthNear,this.depthFar=t.depthFar),this.texture=i}}getMesh(e){if(this.texture!==null&&this.mesh===null){const t=e.cameras[0].viewport,n=new sn({vertexShader:wT,fragmentShader:TT,uniforms:{depthColor:{value:this.texture},depthWidth:{value:t.z},depthHeight:{value:t.w}}});this.mesh=new St(new wn(20,20),n)}return this.mesh}reset(){this.texture=null,this.mesh=null}getDepthTexture(){return this.texture}}class AT extends Ya{constructor(e,t){super();const n=this;let i=null,s=1,o=null,a="local-floor",l=1,c=null,u=null,h=null,d=null,f=null,m=null;const v=new ET,p=t.getContextAttributes();let g=null,_=null;const x=[],y=[],T=new vt;let A=null;const b=new Qi;b.viewport=new Ht;const L=new Qi;L.viewport=new Ht;const S=[b,L],M=new qM;let R=null,U=null;this.cameraAutoUpdate=!0,this.enabled=!1,this.isPresenting=!1,this.getController=function(X){let q=x[X];return q===void 0&&(q=new od,x[X]=q),q.getTargetRaySpace()},this.getControllerGrip=function(X){let q=x[X];return q===void 0&&(q=new od,x[X]=q),q.getGripSpace()},this.getHand=function(X){let q=x[X];return q===void 0&&(q=new od,x[X]=q),q.getHandSpace()};function H(X){const q=y.indexOf(X.inputSource);if(q===-1)return;const Q=x[q];Q!==void 0&&(Q.update(X.inputSource,X.frame,c||o),Q.dispatchEvent({type:X.type,data:X.inputSource}))}function F(){i.removeEventListener("select",H),i.removeEventListener("selectstart",H),i.removeEventListener("selectend",H),i.removeEventListener("squeeze",H),i.removeEventListener("squeezestart",H),i.removeEventListener("squeezeend",H),i.removeEventListener("end",F),i.removeEventListener("inputsourceschange",Y);for(let X=0;X<x.length;X++){const q=y[X];q!==null&&(y[X]=null,x[X].disconnect(q))}R=null,U=null,v.reset(),e.setRenderTarget(g),f=null,d=null,h=null,i=null,_=null,Me.stop(),n.isPresenting=!1,e.setPixelRatio(A),e.setSize(T.width,T.height,!1),n.dispatchEvent({type:"sessionend"})}this.setFramebufferScaleFactor=function(X){s=X,n.isPresenting===!0&&console.warn("THREE.WebXRManager: Cannot change framebuffer scale while presenting.")},this.setReferenceSpaceType=function(X){a=X,n.isPresenting===!0&&console.warn("THREE.WebXRManager: Cannot change reference space type while presenting.")},this.getReferenceSpace=function(){return c||o},this.setReferenceSpace=function(X){c=X},this.getBaseLayer=function(){return d!==null?d:f},this.getBinding=function(){return h},this.getFrame=function(){return m},this.getSession=function(){return i},this.setSession=async function(X){if(i=X,i!==null){if(g=e.getRenderTarget(),i.addEventListener("select",H),i.addEventListener("selectstart",H),i.addEventListener("selectend",H),i.addEventListener("squeeze",H),i.addEventListener("squeezestart",H),i.addEventListener("squeezeend",H),i.addEventListener("end",F),i.addEventListener("inputsourceschange",Y),p.xrCompatible!==!0&&await t.makeXRCompatible(),A=e.getPixelRatio(),e.getSize(T),i.enabledFeatures!==void 0&&i.enabledFeatures.includes("layers")){let Q=null,ee=null,$=null;p.depth&&($=p.stencil?t.DEPTH24_STENCIL8:t.DEPTH_COMPONENT24,Q=p.stencil?Ba:ba,ee=p.stencil?Ua:Uo);const V={colorFormat:t.RGBA8,depthFormat:$,scaleFactor:s};h=new XRWebGLBinding(i,t),d=h.createProjectionLayer(V),i.updateRenderState({layers:[d]}),e.setPixelRatio(1),e.setSize(d.textureWidth,d.textureHeight,!1),_=new Pr(d.textureWidth,d.textureHeight,{format:Cr,type:fs,depthTexture:new zv(d.textureWidth,d.textureHeight,ee,void 0,void 0,void 0,void 0,void 0,void 0,Q),stencilBuffer:p.stencil,colorSpace:e.outputColorSpace,samples:p.antialias?4:0,resolveDepthBuffer:d.ignoreDepthValues===!1})}else{const Q={antialias:p.antialias,alpha:!0,depth:p.depth,stencil:p.stencil,framebufferScaleFactor:s};f=new XRWebGLLayer(i,t,Q),i.updateRenderState({baseLayer:f}),e.setPixelRatio(1),e.setSize(f.framebufferWidth,f.framebufferHeight,!1),_=new Pr(f.framebufferWidth,f.framebufferHeight,{format:Cr,type:fs,colorSpace:e.outputColorSpace,stencilBuffer:p.stencil})}_.isXRRenderTarget=!0,this.setFoveation(l),c=null,o=await i.requestReferenceSpace(a),Me.setContext(i),Me.start(),n.isPresenting=!0,n.dispatchEvent({type:"sessionstart"})}},this.getEnvironmentBlendMode=function(){if(i!==null)return i.environmentBlendMode},this.getDepthTexture=function(){return v.getDepthTexture()};function Y(X){for(let q=0;q<X.removed.length;q++){const Q=X.removed[q],ee=y.indexOf(Q);ee>=0&&(y[ee]=null,x[ee].disconnect(Q))}for(let q=0;q<X.added.length;q++){const Q=X.added[q];let ee=y.indexOf(Q);if(ee===-1){for(let V=0;V<x.length;V++)if(V>=y.length){y.push(Q),ee=V;break}else if(y[V]===null){y[V]=Q,ee=V;break}if(ee===-1)break}const $=x[ee];$&&$.connect(Q)}}const D=new ne,G=new ne;function N(X,q,Q){D.setFromMatrixPosition(q.matrixWorld),G.setFromMatrixPosition(Q.matrixWorld);const ee=D.distanceTo(G),$=q.projectionMatrix.elements,V=Q.projectionMatrix.elements,te=$[14]/($[10]-1),le=$[14]/($[10]+1),ue=($[9]+1)/$[5],ge=($[9]-1)/$[5],I=($[8]-1)/$[0],ye=(V[8]+1)/V[0],J=te*I,B=te*ye,be=ee/(-I+ye),Re=be*-I;if(q.matrixWorld.decompose(X.position,X.quaternion,X.scale),X.translateX(Re),X.translateZ(be),X.matrixWorld.compose(X.position,X.quaternion,X.scale),X.matrixWorldInverse.copy(X.matrixWorld).invert(),$[10]===-1)X.projectionMatrix.copy(q.projectionMatrix),X.projectionMatrixInverse.copy(q.projectionMatrixInverse);else{const Ae=te+be,P=le+be,E=J-Re,j=B+(ee-Re),ve=ue*le/P*Ae,fe=ge*le/P*Ae;X.projectionMatrix.makePerspective(E,j,ve,fe,Ae,P),X.projectionMatrixInverse.copy(X.projectionMatrix).invert()}}function ie(X,q){q===null?X.matrixWorld.copy(X.matrix):X.matrixWorld.multiplyMatrices(q.matrixWorld,X.matrix),X.matrixWorldInverse.copy(X.matrixWorld).invert()}this.updateCamera=function(X){if(i===null)return;let q=X.near,Q=X.far;v.texture!==null&&(v.depthNear>0&&(q=v.depthNear),v.depthFar>0&&(Q=v.depthFar)),M.near=L.near=b.near=q,M.far=L.far=b.far=Q,(R!==M.near||U!==M.far)&&(i.updateRenderState({depthNear:M.near,depthFar:M.far}),R=M.near,U=M.far),b.layers.mask=X.layers.mask|2,L.layers.mask=X.layers.mask|4,M.layers.mask=b.layers.mask|L.layers.mask;const ee=X.parent,$=M.cameras;ie(M,ee);for(let V=0;V<$.length;V++)ie($[V],ee);$.length===2?N(M,b,L):M.projectionMatrix.copy(b.projectionMatrix),k(X,M,ee)};function k(X,q,Q){Q===null?X.matrix.copy(q.matrixWorld):(X.matrix.copy(Q.matrixWorld),X.matrix.invert(),X.matrix.multiply(q.matrixWorld)),X.matrix.decompose(X.position,X.quaternion,X.scale),X.updateMatrixWorld(!0),X.projectionMatrix.copy(q.projectionMatrix),X.projectionMatrixInverse.copy(q.projectionMatrixInverse),X.isPerspectiveCamera&&(X.fov=Kl*2*Math.atan(1/X.projectionMatrix.elements[5]),X.zoom=1)}this.getCamera=function(){return M},this.getFoveation=function(){if(!(d===null&&f===null))return l},this.setFoveation=function(X){l=X,d!==null&&(d.fixedFoveation=X),f!==null&&f.fixedFoveation!==void 0&&(f.fixedFoveation=X)},this.hasDepthSensing=function(){return v.texture!==null},this.getDepthSensingMesh=function(){return v.getMesh(M)};let se=null;function _e(X,q){if(u=q.getViewerPose(c||o),m=q,u!==null){const Q=u.views;f!==null&&(e.setRenderTargetFramebuffer(_,f.framebuffer),e.setRenderTarget(_));let ee=!1;Q.length!==M.cameras.length&&(M.cameras.length=0,ee=!0);for(let V=0;V<Q.length;V++){const te=Q[V];let le=null;if(f!==null)le=f.getViewport(te);else{const ge=h.getViewSubImage(d,te);le=ge.viewport,V===0&&(e.setRenderTargetTextures(_,ge.colorTexture,d.ignoreDepthValues?void 0:ge.depthStencilTexture),e.setRenderTarget(_))}let ue=S[V];ue===void 0&&(ue=new Qi,ue.layers.enable(V),ue.viewport=new Ht,S[V]=ue),ue.matrix.fromArray(te.transform.matrix),ue.matrix.decompose(ue.position,ue.quaternion,ue.scale),ue.projectionMatrix.fromArray(te.projectionMatrix),ue.projectionMatrixInverse.copy(ue.projectionMatrix).invert(),ue.viewport.set(le.x,le.y,le.width,le.height),V===0&&(M.matrix.copy(ue.matrix),M.matrix.decompose(M.position,M.quaternion,M.scale)),ee===!0&&M.cameras.push(ue)}const $=i.enabledFeatures;if($&&$.includes("depth-sensing")){const V=h.getDepthInformation(Q[0]);V&&V.isValid&&V.texture&&v.init(e,V,i.renderState)}}for(let Q=0;Q<x.length;Q++){const ee=y[Q],$=x[Q];ee!==null&&$!==void 0&&$.update(ee,q,c||o)}se&&se(X,q),q.detectedPlanes&&n.dispatchEvent({type:"planesdetected",data:q}),m=null}const Me=new Vv;Me.setAnimationLoop(_e),this.setAnimationLoop=function(X){se=X},this.dispose=function(){}}}const to=new kr,CT=new an;function RT(r,e){function t(p,g){p.matrixAutoUpdate===!0&&p.updateMatrix(),g.value.copy(p.matrix)}function n(p,g){g.color.getRGB(p.fogColor.value,Fv(r)),g.isFog?(p.fogNear.value=g.near,p.fogFar.value=g.far):g.isFogExp2&&(p.fogDensity.value=g.density)}function i(p,g,_,x,y){g.isMeshBasicMaterial||g.isMeshLambertMaterial?s(p,g):g.isMeshToonMaterial?(s(p,g),h(p,g)):g.isMeshPhongMaterial?(s(p,g),u(p,g)):g.isMeshStandardMaterial?(s(p,g),d(p,g),g.isMeshPhysicalMaterial&&f(p,g,y)):g.isMeshMatcapMaterial?(s(p,g),m(p,g)):g.isMeshDepthMaterial?s(p,g):g.isMeshDistanceMaterial?(s(p,g),v(p,g)):g.isMeshNormalMaterial?s(p,g):g.isLineBasicMaterial?(o(p,g),g.isLineDashedMaterial&&a(p,g)):g.isPointsMaterial?l(p,g,_,x):g.isSpriteMaterial?c(p,g):g.isShadowMaterial?(p.color.value.copy(g.color),p.opacity.value=g.opacity):g.isShaderMaterial&&(g.uniformsNeedUpdate=!1)}function s(p,g){p.opacity.value=g.opacity,g.color&&p.diffuse.value.copy(g.color),g.emissive&&p.emissive.value.copy(g.emissive).multiplyScalar(g.emissiveIntensity),g.map&&(p.map.value=g.map,t(g.map,p.mapTransform)),g.alphaMap&&(p.alphaMap.value=g.alphaMap,t(g.alphaMap,p.alphaMapTransform)),g.bumpMap&&(p.bumpMap.value=g.bumpMap,t(g.bumpMap,p.bumpMapTransform),p.bumpScale.value=g.bumpScale,g.side===gi&&(p.bumpScale.value*=-1)),g.normalMap&&(p.normalMap.value=g.normalMap,t(g.normalMap,p.normalMapTransform),p.normalScale.value.copy(g.normalScale),g.side===gi&&p.normalScale.value.negate()),g.displacementMap&&(p.displacementMap.value=g.displacementMap,t(g.displacementMap,p.displacementMapTransform),p.displacementScale.value=g.displacementScale,p.displacementBias.value=g.displacementBias),g.emissiveMap&&(p.emissiveMap.value=g.emissiveMap,t(g.emissiveMap,p.emissiveMapTransform)),g.specularMap&&(p.specularMap.value=g.specularMap,t(g.specularMap,p.specularMapTransform)),g.alphaTest>0&&(p.alphaTest.value=g.alphaTest);const _=e.get(g),x=_.envMap,y=_.envMapRotation;x&&(p.envMap.value=x,to.copy(y),to.x*=-1,to.y*=-1,to.z*=-1,x.isCubeTexture&&x.isRenderTargetTexture===!1&&(to.y*=-1,to.z*=-1),p.envMapRotation.value.setFromMatrix4(CT.makeRotationFromEuler(to)),p.flipEnvMap.value=x.isCubeTexture&&x.isRenderTargetTexture===!1?-1:1,p.reflectivity.value=g.reflectivity,p.ior.value=g.ior,p.refractionRatio.value=g.refractionRatio),g.lightMap&&(p.lightMap.value=g.lightMap,p.lightMapIntensity.value=g.lightMapIntensity,t(g.lightMap,p.lightMapTransform)),g.aoMap&&(p.aoMap.value=g.aoMap,p.aoMapIntensity.value=g.aoMapIntensity,t(g.aoMap,p.aoMapTransform))}function o(p,g){p.diffuse.value.copy(g.color),p.opacity.value=g.opacity,g.map&&(p.map.value=g.map,t(g.map,p.mapTransform))}function a(p,g){p.dashSize.value=g.dashSize,p.totalSize.value=g.dashSize+g.gapSize,p.scale.value=g.scale}function l(p,g,_,x){p.diffuse.value.copy(g.color),p.opacity.value=g.opacity,p.size.value=g.size*_,p.scale.value=x*.5,g.map&&(p.map.value=g.map,t(g.map,p.uvTransform)),g.alphaMap&&(p.alphaMap.value=g.alphaMap,t(g.alphaMap,p.alphaMapTransform)),g.alphaTest>0&&(p.alphaTest.value=g.alphaTest)}function c(p,g){p.diffuse.value.copy(g.color),p.opacity.value=g.opacity,p.rotation.value=g.rotation,g.map&&(p.map.value=g.map,t(g.map,p.mapTransform)),g.alphaMap&&(p.alphaMap.value=g.alphaMap,t(g.alphaMap,p.alphaMapTransform)),g.alphaTest>0&&(p.alphaTest.value=g.alphaTest)}function u(p,g){p.specular.value.copy(g.specular),p.shininess.value=Math.max(g.shininess,1e-4)}function h(p,g){g.gradientMap&&(p.gradientMap.value=g.gradientMap)}function d(p,g){p.metalness.value=g.metalness,g.metalnessMap&&(p.metalnessMap.value=g.metalnessMap,t(g.metalnessMap,p.metalnessMapTransform)),p.roughness.value=g.roughness,g.roughnessMap&&(p.roughnessMap.value=g.roughnessMap,t(g.roughnessMap,p.roughnessMapTransform)),g.envMap&&(p.envMapIntensity.value=g.envMapIntensity)}function f(p,g,_){p.ior.value=g.ior,g.sheen>0&&(p.sheenColor.value.copy(g.sheenColor).multiplyScalar(g.sheen),p.sheenRoughness.value=g.sheenRoughness,g.sheenColorMap&&(p.sheenColorMap.value=g.sheenColorMap,t(g.sheenColorMap,p.sheenColorMapTransform)),g.sheenRoughnessMap&&(p.sheenRoughnessMap.value=g.sheenRoughnessMap,t(g.sheenRoughnessMap,p.sheenRoughnessMapTransform))),g.clearcoat>0&&(p.clearcoat.value=g.clearcoat,p.clearcoatRoughness.value=g.clearcoatRoughness,g.clearcoatMap&&(p.clearcoatMap.value=g.clearcoatMap,t(g.clearcoatMap,p.clearcoatMapTransform)),g.clearcoatRoughnessMap&&(p.clearcoatRoughnessMap.value=g.clearcoatRoughnessMap,t(g.clearcoatRoughnessMap,p.clearcoatRoughnessMapTransform)),g.clearcoatNormalMap&&(p.clearcoatNormalMap.value=g.clearcoatNormalMap,t(g.clearcoatNormalMap,p.clearcoatNormalMapTransform),p.clearcoatNormalScale.value.copy(g.clearcoatNormalScale),g.side===gi&&p.clearcoatNormalScale.value.negate())),g.dispersion>0&&(p.dispersion.value=g.dispersion),g.iridescence>0&&(p.iridescence.value=g.iridescence,p.iridescenceIOR.value=g.iridescenceIOR,p.iridescenceThicknessMinimum.value=g.iridescenceThicknessRange[0],p.iridescenceThicknessMaximum.value=g.iridescenceThicknessRange[1],g.iridescenceMap&&(p.iridescenceMap.value=g.iridescenceMap,t(g.iridescenceMap,p.iridescenceMapTransform)),g.iridescenceThicknessMap&&(p.iridescenceThicknessMap.value=g.iridescenceThicknessMap,t(g.iridescenceThicknessMap,p.iridescenceThicknessMapTransform))),g.transmission>0&&(p.transmission.value=g.transmission,p.transmissionSamplerMap.value=_.texture,p.transmissionSamplerSize.value.set(_.width,_.height),g.transmissionMap&&(p.transmissionMap.value=g.transmissionMap,t(g.transmissionMap,p.transmissionMapTransform)),p.thickness.value=g.thickness,g.thicknessMap&&(p.thicknessMap.value=g.thicknessMap,t(g.thicknessMap,p.thicknessMapTransform)),p.attenuationDistance.value=g.attenuationDistance,p.attenuationColor.value.copy(g.attenuationColor)),g.anisotropy>0&&(p.anisotropyVector.value.set(g.anisotropy*Math.cos(g.anisotropyRotation),g.anisotropy*Math.sin(g.anisotropyRotation)),g.anisotropyMap&&(p.anisotropyMap.value=g.anisotropyMap,t(g.anisotropyMap,p.anisotropyMapTransform))),p.specularIntensity.value=g.specularIntensity,p.specularColor.value.copy(g.specularColor),g.specularColorMap&&(p.specularColorMap.value=g.specularColorMap,t(g.specularColorMap,p.specularColorMapTransform)),g.specularIntensityMap&&(p.specularIntensityMap.value=g.specularIntensityMap,t(g.specularIntensityMap,p.specularIntensityMapTransform))}function m(p,g){g.matcap&&(p.matcap.value=g.matcap)}function v(p,g){const _=e.get(g).light;p.referencePosition.value.setFromMatrixPosition(_.matrixWorld),p.nearDistance.value=_.shadow.camera.near,p.farDistance.value=_.shadow.camera.far}return{refreshFogUniforms:n,refreshMaterialUniforms:i}}function PT(r,e,t,n){let i={},s={},o=[];const a=r.getParameter(r.MAX_UNIFORM_BUFFER_BINDINGS);function l(_,x){const y=x.program;n.uniformBlockBinding(_,y)}function c(_,x){let y=i[_.id];y===void 0&&(m(_),y=u(_),i[_.id]=y,_.addEventListener("dispose",p));const T=x.program;n.updateUBOMapping(_,T);const A=e.render.frame;s[_.id]!==A&&(d(_),s[_.id]=A)}function u(_){const x=h();_.__bindingPointIndex=x;const y=r.createBuffer(),T=_.__size,A=_.usage;return r.bindBuffer(r.UNIFORM_BUFFER,y),r.bufferData(r.UNIFORM_BUFFER,T,A),r.bindBuffer(r.UNIFORM_BUFFER,null),r.bindBufferBase(r.UNIFORM_BUFFER,x,y),y}function h(){for(let _=0;_<a;_++)if(o.indexOf(_)===-1)return o.push(_),_;return console.error("THREE.WebGLRenderer: Maximum number of simultaneously usable uniforms groups reached."),0}function d(_){const x=i[_.id],y=_.uniforms,T=_.__cache;r.bindBuffer(r.UNIFORM_BUFFER,x);for(let A=0,b=y.length;A<b;A++){const L=Array.isArray(y[A])?y[A]:[y[A]];for(let S=0,M=L.length;S<M;S++){const R=L[S];if(f(R,A,S,T)===!0){const U=R.__offset,H=Array.isArray(R.value)?R.value:[R.value];let F=0;for(let Y=0;Y<H.length;Y++){const D=H[Y],G=v(D);typeof D=="number"||typeof D=="boolean"?(R.__data[0]=D,r.bufferSubData(r.UNIFORM_BUFFER,U+F,R.__data)):D.isMatrix3?(R.__data[0]=D.elements[0],R.__data[1]=D.elements[1],R.__data[2]=D.elements[2],R.__data[3]=0,R.__data[4]=D.elements[3],R.__data[5]=D.elements[4],R.__data[6]=D.elements[5],R.__data[7]=0,R.__data[8]=D.elements[6],R.__data[9]=D.elements[7],R.__data[10]=D.elements[8],R.__data[11]=0):(D.toArray(R.__data,F),F+=G.storage/Float32Array.BYTES_PER_ELEMENT)}r.bufferSubData(r.UNIFORM_BUFFER,U,R.__data)}}}r.bindBuffer(r.UNIFORM_BUFFER,null)}function f(_,x,y,T){const A=_.value,b=x+"_"+y;if(T[b]===void 0)return typeof A=="number"||typeof A=="boolean"?T[b]=A:T[b]=A.clone(),!0;{const L=T[b];if(typeof A=="number"||typeof A=="boolean"){if(L!==A)return T[b]=A,!0}else if(L.equals(A)===!1)return L.copy(A),!0}return!1}function m(_){const x=_.uniforms;let y=0;const T=16;for(let b=0,L=x.length;b<L;b++){const S=Array.isArray(x[b])?x[b]:[x[b]];for(let M=0,R=S.length;M<R;M++){const U=S[M],H=Array.isArray(U.value)?U.value:[U.value];for(let F=0,Y=H.length;F<Y;F++){const D=H[F],G=v(D),N=y%T,ie=N%G.boundary,k=N+ie;y+=ie,k!==0&&T-k<G.storage&&(y+=T-k),U.__data=new Float32Array(G.storage/Float32Array.BYTES_PER_ELEMENT),U.__offset=y,y+=G.storage}}}const A=y%T;return A>0&&(y+=T-A),_.__size=y,_.__cache={},this}function v(_){const x={boundary:0,storage:0};return typeof _=="number"||typeof _=="boolean"?(x.boundary=4,x.storage=4):_.isVector2?(x.boundary=8,x.storage=8):_.isVector3||_.isColor?(x.boundary=16,x.storage=12):_.isVector4?(x.boundary=16,x.storage=16):_.isMatrix3?(x.boundary=48,x.storage=48):_.isMatrix4?(x.boundary=64,x.storage=64):_.isTexture?console.warn("THREE.WebGLRenderer: Texture samplers can not be part of an uniforms group."):console.warn("THREE.WebGLRenderer: Unsupported uniform value type.",_),x}function p(_){const x=_.target;x.removeEventListener("dispose",p);const y=o.indexOf(x.__bindingPointIndex);o.splice(y,1),r.deleteBuffer(i[x.id]),delete i[x.id],delete s[x.id]}function g(){for(const _ in i)r.deleteBuffer(i[_]);o=[],i={},s={}}return{bind:l,update:c,dispose:g}}class kT{constructor(e={}){const{canvas:t=uM(),context:n=null,depth:i=!0,stencil:s=!1,alpha:o=!1,antialias:a=!1,premultipliedAlpha:l=!0,preserveDrawingBuffer:c=!1,powerPreference:u="default",failIfMajorPerformanceCaveat:h=!1,reverseDepthBuffer:d=!1}=e;this.isWebGLRenderer=!0;let f;if(n!==null){if(typeof WebGLRenderingContext<"u"&&n instanceof WebGLRenderingContext)throw new Error("THREE.WebGLRenderer: WebGL 1 is not supported since r163.");f=n.getContextAttributes().alpha}else f=o;const m=new Uint32Array(4),v=new Int32Array(4);let p=null,g=null;const _=[],x=[];this.domElement=t,this.debug={checkShaderErrors:!0,onShaderError:null},this.autoClear=!0,this.autoClearColor=!0,this.autoClearDepth=!0,this.autoClearStencil=!0,this.sortObjects=!0,this.clippingPlanes=[],this.localClippingEnabled=!1,this._outputColorSpace=yn,this.toneMapping=Ds,this.toneMappingExposure=1;const y=this;let T=!1,A=0,b=0,L=null,S=-1,M=null;const R=new Ht,U=new Ht;let H=null;const F=new pt(0);let Y=0,D=t.width,G=t.height,N=1,ie=null,k=null;const se=new Ht(0,0,D,G),_e=new Ht(0,0,D,G);let Me=!1;const X=new gp;let q=!1,Q=!1;this.transmissionResolutionScale=1;const ee=new an,$=new an,V=new ne,te=new Ht,le={background:null,fog:null,environment:null,overrideMaterial:null,isScene:!0};let ue=!1;function ge(){return L===null?N:1}let I=n;function ye(C,Z){return t.getContext(C,Z)}try{const C={alpha:!0,depth:i,stencil:s,antialias:a,premultipliedAlpha:l,preserveDrawingBuffer:c,powerPreference:u,failIfMajorPerformanceCaveat:h};if("setAttribute"in t&&t.setAttribute("data-engine",`three.js r${op}`),t.addEventListener("webglcontextlost",pe,!1),t.addEventListener("webglcontextrestored",Oe,!1),t.addEventListener("webglcontextcreationerror",He,!1),I===null){const Z="webgl2";if(I=ye(Z,C),I===null)throw ye(Z)?new Error("Error creating WebGL context with your selected attributes."):new Error("Error creating WebGL context.")}}catch(C){throw console.error("THREE.WebGLRenderer: "+C.message),C}let J,B,be,Re,Ae,P,E,j,ve,fe,me,he,Se,ke,st,Ee,De,$e,Qe,ze,ft,Be,rt,W;function Pe(){J=new Hw(I),J.init(),Be=new ST(I,J),B=new Dw(I,J,e,Be),be=new yT(I,J),B.reverseDepthBuffer&&d&&be.buffers.depth.setReversed(!0),Re=new Gw(I),Ae=new aT,P=new MT(I,J,be,Ae,B,Be,Re),E=new Fw(y),j=new Ow(y),ve=new KM(I),rt=new Lw(I,ve),fe=new zw(I,ve,Re,rt),me=new Xw(I,fe,ve,Re),Qe=new Vw(I,B,P),Ee=new Nw(Ae),he=new oT(y,E,j,J,B,rt,Ee),Se=new RT(y,Ae),ke=new cT,st=new mT(J),$e=new kw(y,E,j,be,me,f,l),De=new _T(y,me,B),W=new PT(I,Re,B,be),ze=new Iw(I,J,Re),ft=new Ww(I,J,Re),Re.programs=he.programs,y.capabilities=B,y.extensions=J,y.properties=Ae,y.renderLists=ke,y.shadowMap=De,y.state=be,y.info=Re}Pe();const ce=new AT(y,I);this.xr=ce,this.getContext=function(){return I},this.getContextAttributes=function(){return I.getContextAttributes()},this.forceContextLoss=function(){const C=J.get("WEBGL_lose_context");C&&C.loseContext()},this.forceContextRestore=function(){const C=J.get("WEBGL_lose_context");C&&C.restoreContext()},this.getPixelRatio=function(){return N},this.setPixelRatio=function(C){C!==void 0&&(N=C,this.setSize(D,G,!1))},this.getSize=function(C){return C.set(D,G)},this.setSize=function(C,Z,ae=!0){if(ce.isPresenting){console.warn("THREE.WebGLRenderer: Can't change size while VR device is presenting.");return}D=C,G=Z,t.width=Math.floor(C*N),t.height=Math.floor(Z*N),ae===!0&&(t.style.width=C+"px",t.style.height=Z+"px"),this.setViewport(0,0,C,Z)},this.getDrawingBufferSize=function(C){return C.set(D*N,G*N).floor()},this.setDrawingBufferSize=function(C,Z,ae){D=C,G=Z,N=ae,t.width=Math.floor(C*ae),t.height=Math.floor(Z*ae),this.setViewport(0,0,C,Z)},this.getCurrentViewport=function(C){return C.copy(R)},this.getViewport=function(C){return C.copy(se)},this.setViewport=function(C,Z,ae,oe){C.isVector4?se.set(C.x,C.y,C.z,C.w):se.set(C,Z,ae,oe),be.viewport(R.copy(se).multiplyScalar(N).round())},this.getScissor=function(C){return C.copy(_e)},this.setScissor=function(C,Z,ae,oe){C.isVector4?_e.set(C.x,C.y,C.z,C.w):_e.set(C,Z,ae,oe),be.scissor(U.copy(_e).multiplyScalar(N).round())},this.getScissorTest=function(){return Me},this.setScissorTest=function(C){be.setScissorTest(Me=C)},this.setOpaqueSort=function(C){ie=C},this.setTransparentSort=function(C){k=C},this.getClearColor=function(C){return C.copy($e.getClearColor())},this.setClearColor=function(){$e.setClearColor.apply($e,arguments)},this.getClearAlpha=function(){return $e.getClearAlpha()},this.setClearAlpha=function(){$e.setClearAlpha.apply($e,arguments)},this.clear=function(C=!0,Z=!0,ae=!0){let oe=0;if(C){let K=!1;if(L!==null){const Ce=L.texture.format;K=Ce===fp||Ce===dp||Ce===hp}if(K){const Ce=L.texture.type,Ye=Ce===fs||Ce===Uo||Ce===jl||Ce===Ua||Ce===cp||Ce===up,Ze=$e.getClearColor(),Ke=$e.getClearAlpha(),lt=Ze.r,ct=Ze.g,ot=Ze.b;Ye?(m[0]=lt,m[1]=ct,m[2]=ot,m[3]=Ke,I.clearBufferuiv(I.COLOR,0,m)):(v[0]=lt,v[1]=ct,v[2]=ot,v[3]=Ke,I.clearBufferiv(I.COLOR,0,v))}else oe|=I.COLOR_BUFFER_BIT}Z&&(oe|=I.DEPTH_BUFFER_BIT),ae&&(oe|=I.STENCIL_BUFFER_BIT,this.state.buffers.stencil.setMask(4294967295)),I.clear(oe)},this.clearColor=function(){this.clear(!0,!1,!1)},this.clearDepth=function(){this.clear(!1,!0,!1)},this.clearStencil=function(){this.clear(!1,!1,!0)},this.dispose=function(){t.removeEventListener("webglcontextlost",pe,!1),t.removeEventListener("webglcontextrestored",Oe,!1),t.removeEventListener("webglcontextcreationerror",He,!1),$e.dispose(),ke.dispose(),st.dispose(),Ae.dispose(),E.dispose(),j.dispose(),me.dispose(),rt.dispose(),W.dispose(),he.dispose(),ce.dispose(),ce.removeEventListener("sessionstart",We),ce.removeEventListener("sessionend",Le),qe.stop()};function pe(C){C.preventDefault(),console.log("THREE.WebGLRenderer: Context Lost."),T=!0}function Oe(){console.log("THREE.WebGLRenderer: Context Restored."),T=!1;const C=Re.autoReset,Z=De.enabled,ae=De.autoUpdate,oe=De.needsUpdate,K=De.type;Pe(),Re.autoReset=C,De.enabled=Z,De.autoUpdate=ae,De.needsUpdate=oe,De.type=K}function He(C){console.error("THREE.WebGLRenderer: A WebGL context could not be created. Reason: ",C.statusMessage)}function at(C){const Z=C.target;Z.removeEventListener("dispose",at),bt(Z)}function bt(C){tn(C),Ae.remove(C)}function tn(C){const Z=Ae.get(C).programs;Z!==void 0&&(Z.forEach(function(ae){he.releaseProgram(ae)}),C.isShaderMaterial&&he.releaseShaderCache(C))}this.renderBufferDirect=function(C,Z,ae,oe,K,Ce){Z===null&&(Z=le);const Ye=K.isMesh&&K.matrixWorld.determinant()<0,Ze=It(C,Z,ae,oe,K);be.setMaterial(oe,Ye);let Ke=ae.index,lt=1;if(oe.wireframe===!0){if(Ke=fe.getWireframeAttribute(ae),Ke===void 0)return;lt=2}const ct=ae.drawRange,ot=ae.attributes.position;let yt=ct.start*lt,Ut=(ct.start+ct.count)*lt;Ce!==null&&(yt=Math.max(yt,Ce.start*lt),Ut=Math.min(Ut,(Ce.start+Ce.count)*lt)),Ke!==null?(yt=Math.max(yt,0),Ut=Math.min(Ut,Ke.count)):ot!=null&&(yt=Math.max(yt,0),Ut=Math.min(Ut,ot.count));const ln=Ut-yt;if(ln<0||ln===1/0)return;rt.setup(K,oe,Ze,ae,Ke);let on,Ft=ze;if(Ke!==null&&(on=ve.get(Ke),Ft=ft,Ft.setIndex(on)),K.isMesh)oe.wireframe===!0?(be.setLineWidth(oe.wireframeLinewidth*ge()),Ft.setMode(I.LINES)):Ft.setMode(I.TRIANGLES);else if(K.isLine){let dt=oe.linewidth;dt===void 0&&(dt=1),be.setLineWidth(dt*ge()),K.isLineSegments?Ft.setMode(I.LINES):K.isLineLoop?Ft.setMode(I.LINE_LOOP):Ft.setMode(I.LINE_STRIP)}else K.isPoints?Ft.setMode(I.POINTS):K.isSprite&&Ft.setMode(I.TRIANGLES);if(K.isBatchedMesh)if(K._multiDrawInstances!==null)Ft.renderMultiDrawInstances(K._multiDrawStarts,K._multiDrawCounts,K._multiDrawCount,K._multiDrawInstances);else if(J.get("WEBGL_multi_draw"))Ft.renderMultiDraw(K._multiDrawStarts,K._multiDrawCounts,K._multiDrawCount);else{const dt=K._multiDrawStarts,kn=K._multiDrawCounts,Ot=K._multiDrawCount,ri=Ke?ve.get(Ke).bytesPerElement:1,Vi=Ae.get(oe).currentProgram.getUniforms();for(let Wn=0;Wn<Ot;Wn++)Vi.setValue(I,"_gl_DrawID",Wn),Ft.render(dt[Wn]/ri,kn[Wn])}else if(K.isInstancedMesh)Ft.renderInstances(yt,ln,K.count);else if(ae.isInstancedBufferGeometry){const dt=ae._maxInstanceCount!==void 0?ae._maxInstanceCount:1/0,kn=Math.min(ae.instanceCount,dt);Ft.renderInstances(yt,ln,kn)}else Ft.render(yt,ln)};function Ve(C,Z,ae){C.transparent===!0&&C.side===Zn&&C.forceSinglePass===!1?(C.side=gi,C.needsUpdate=!0,_t(C,Z,ae),C.side=zs,C.needsUpdate=!0,_t(C,Z,ae),C.side=Zn):_t(C,Z,ae)}this.compile=function(C,Z,ae=null){ae===null&&(ae=C),g=st.get(ae),g.init(Z),x.push(g),ae.traverseVisible(function(K){K.isLight&&K.layers.test(Z.layers)&&(g.pushLight(K),K.castShadow&&g.pushShadow(K))}),C!==ae&&C.traverseVisible(function(K){K.isLight&&K.layers.test(Z.layers)&&(g.pushLight(K),K.castShadow&&g.pushShadow(K))}),g.setupLights();const oe=new Set;return C.traverse(function(K){if(!(K.isMesh||K.isPoints||K.isLine||K.isSprite))return;const Ce=K.material;if(Ce)if(Array.isArray(Ce))for(let Ye=0;Ye<Ce.length;Ye++){const Ze=Ce[Ye];Ve(Ze,ae,K),oe.add(Ze)}else Ve(Ce,ae,K),oe.add(Ce)}),x.pop(),g=null,oe},this.compileAsync=function(C,Z,ae=null){const oe=this.compile(C,Z,ae);return new Promise(K=>{function Ce(){if(oe.forEach(function(Ye){Ae.get(Ye).currentProgram.isReady()&&oe.delete(Ye)}),oe.size===0){K(C);return}setTimeout(Ce,10)}J.get("KHR_parallel_shader_compile")!==null?Ce():setTimeout(Ce,10)})};let et=null;function xt(C){et&&et(C)}function We(){qe.stop()}function Le(){qe.start()}const qe=new Vv;qe.setAnimationLoop(xt),typeof self<"u"&&qe.setContext(self),this.setAnimationLoop=function(C){et=C,ce.setAnimationLoop(C),C===null?qe.stop():qe.start()},ce.addEventListener("sessionstart",We),ce.addEventListener("sessionend",Le),this.render=function(C,Z){if(Z!==void 0&&Z.isCamera!==!0){console.error("THREE.WebGLRenderer.render: camera is not an instance of THREE.Camera.");return}if(T===!0)return;if(C.matrixWorldAutoUpdate===!0&&C.updateMatrixWorld(),Z.parent===null&&Z.matrixWorldAutoUpdate===!0&&Z.updateMatrixWorld(),ce.enabled===!0&&ce.isPresenting===!0&&(ce.cameraAutoUpdate===!0&&ce.updateCamera(Z),Z=ce.getCamera()),C.isScene===!0&&C.onBeforeRender(y,C,Z,L),g=st.get(C,x.length),g.init(Z),x.push(g),$.multiplyMatrices(Z.projectionMatrix,Z.matrixWorldInverse),X.setFromProjectionMatrix($),Q=this.localClippingEnabled,q=Ee.init(this.clippingPlanes,Q),p=ke.get(C,_.length),p.init(),_.push(p),ce.enabled===!0&&ce.isPresenting===!0){const Ce=y.xr.getDepthSensingMesh();Ce!==null&&Fe(Ce,Z,-1/0,y.sortObjects)}Fe(C,Z,0,y.sortObjects),p.finish(),y.sortObjects===!0&&p.sort(ie,k),ue=ce.enabled===!1||ce.isPresenting===!1||ce.hasDepthSensing()===!1,ue&&$e.addToRenderList(p,C),this.info.render.frame++,q===!0&&Ee.beginShadows();const ae=g.state.shadowsArray;De.render(ae,C,Z),q===!0&&Ee.endShadows(),this.info.autoReset===!0&&this.info.reset();const oe=p.opaque,K=p.transmissive;if(g.setupLights(),Z.isArrayCamera){const Ce=Z.cameras;if(K.length>0)for(let Ye=0,Ze=Ce.length;Ye<Ze;Ye++){const Ke=Ce[Ye];mt(oe,K,C,Ke)}ue&&$e.render(C);for(let Ye=0,Ze=Ce.length;Ye<Ze;Ye++){const Ke=Ce[Ye];Dt(p,C,Ke,Ke.viewport)}}else K.length>0&&mt(oe,K,C,Z),ue&&$e.render(C),Dt(p,C,Z);L!==null&&b===0&&(P.updateMultisampleRenderTarget(L),P.updateRenderTargetMipmap(L)),C.isScene===!0&&C.onAfterRender(y,C,Z),rt.resetDefaultState(),S=-1,M=null,x.pop(),x.length>0?(g=x[x.length-1],q===!0&&Ee.setGlobalState(y.clippingPlanes,g.state.camera)):g=null,_.pop(),_.length>0?p=_[_.length-1]:p=null};function Fe(C,Z,ae,oe){if(C.visible===!1)return;if(C.layers.test(Z.layers)){if(C.isGroup)ae=C.renderOrder;else if(C.isLOD)C.autoUpdate===!0&&C.update(Z);else if(C.isLight)g.pushLight(C),C.castShadow&&g.pushShadow(C);else if(C.isSprite){if(!C.frustumCulled||X.intersectsSprite(C)){oe&&te.setFromMatrixPosition(C.matrixWorld).applyMatrix4($);const Ye=me.update(C),Ze=C.material;Ze.visible&&p.push(C,Ye,Ze,ae,te.z,null)}}else if((C.isMesh||C.isLine||C.isPoints)&&(!C.frustumCulled||X.intersectsObject(C))){const Ye=me.update(C),Ze=C.material;if(oe&&(C.boundingSphere!==void 0?(C.boundingSphere===null&&C.computeBoundingSphere(),te.copy(C.boundingSphere.center)):(Ye.boundingSphere===null&&Ye.computeBoundingSphere(),te.copy(Ye.boundingSphere.center)),te.applyMatrix4(C.matrixWorld).applyMatrix4($)),Array.isArray(Ze)){const Ke=Ye.groups;for(let lt=0,ct=Ke.length;lt<ct;lt++){const ot=Ke[lt],yt=Ze[ot.materialIndex];yt&&yt.visible&&p.push(C,Ye,yt,ae,te.z,ot)}}else Ze.visible&&p.push(C,Ye,Ze,ae,te.z,null)}}const Ce=C.children;for(let Ye=0,Ze=Ce.length;Ye<Ze;Ye++)Fe(Ce[Ye],Z,ae,oe)}function Dt(C,Z,ae,oe){const K=C.opaque,Ce=C.transmissive,Ye=C.transparent;g.setupLightsView(ae),q===!0&&Ee.setGlobalState(y.clippingPlanes,ae),oe&&be.viewport(R.copy(oe)),K.length>0&&ht(K,Z,ae),Ce.length>0&&ht(Ce,Z,ae),Ye.length>0&&ht(Ye,Z,ae),be.buffers.depth.setTest(!0),be.buffers.depth.setMask(!0),be.buffers.color.setMask(!0),be.setPolygonOffset(!1)}function mt(C,Z,ae,oe){if((ae.isScene===!0?ae.overrideMaterial:null)!==null)return;g.state.transmissionRenderTarget[oe.id]===void 0&&(g.state.transmissionRenderTarget[oe.id]=new Pr(1,1,{generateMipmaps:!0,type:J.has("EXT_color_buffer_half_float")||J.has("EXT_color_buffer_float")?cs:fs,minFilter:_o,samples:4,stencilBuffer:s,resolveDepthBuffer:!1,resolveStencilBuffer:!1,colorSpace:Bt.workingColorSpace}));const Ce=g.state.transmissionRenderTarget[oe.id],Ye=oe.viewport||R;Ce.setSize(Ye.z*y.transmissionResolutionScale,Ye.w*y.transmissionResolutionScale);const Ze=y.getRenderTarget();y.setRenderTarget(Ce),y.getClearColor(F),Y=y.getClearAlpha(),Y<1&&y.setClearColor(16777215,.5),y.clear(),ue&&$e.render(ae);const Ke=y.toneMapping;y.toneMapping=Ds;const lt=oe.viewport;if(oe.viewport!==void 0&&(oe.viewport=void 0),g.setupLightsView(oe),q===!0&&Ee.setGlobalState(y.clippingPlanes,oe),ht(C,ae,oe),P.updateMultisampleRenderTarget(Ce),P.updateRenderTargetMipmap(Ce),J.has("WEBGL_multisampled_render_to_texture")===!1){let ct=!1;for(let ot=0,yt=Z.length;ot<yt;ot++){const Ut=Z[ot],ln=Ut.object,on=Ut.geometry,Ft=Ut.material,dt=Ut.group;if(Ft.side===Zn&&ln.layers.test(oe.layers)){const kn=Ft.side;Ft.side=gi,Ft.needsUpdate=!0,Yt(ln,ae,oe,on,Ft,dt),Ft.side=kn,Ft.needsUpdate=!0,ct=!0}}ct===!0&&(P.updateMultisampleRenderTarget(Ce),P.updateRenderTargetMipmap(Ce))}y.setRenderTarget(Ze),y.setClearColor(F,Y),lt!==void 0&&(oe.viewport=lt),y.toneMapping=Ke}function ht(C,Z,ae){const oe=Z.isScene===!0?Z.overrideMaterial:null;for(let K=0,Ce=C.length;K<Ce;K++){const Ye=C[K],Ze=Ye.object,Ke=Ye.geometry,lt=oe===null?Ye.material:oe,ct=Ye.group;Ze.layers.test(ae.layers)&&Yt(Ze,Z,ae,Ke,lt,ct)}}function Yt(C,Z,ae,oe,K,Ce){C.onBeforeRender(y,Z,ae,oe,K,Ce),C.modelViewMatrix.multiplyMatrices(ae.matrixWorldInverse,C.matrixWorld),C.normalMatrix.getNormalMatrix(C.modelViewMatrix),K.onBeforeRender(y,Z,ae,oe,C,Ce),K.transparent===!0&&K.side===Zn&&K.forceSinglePass===!1?(K.side=gi,K.needsUpdate=!0,y.renderBufferDirect(ae,Z,oe,K,C,Ce),K.side=zs,K.needsUpdate=!0,y.renderBufferDirect(ae,Z,oe,K,C,Ce),K.side=Zn):y.renderBufferDirect(ae,Z,oe,K,C,Ce),C.onAfterRender(y,Z,ae,oe,K,Ce)}function _t(C,Z,ae){Z.isScene!==!0&&(Z=le);const oe=Ae.get(C),K=g.state.lights,Ce=g.state.shadowsArray,Ye=K.state.version,Ze=he.getParameters(C,K.state,Ce,Z,ae),Ke=he.getProgramCacheKey(Ze);let lt=oe.programs;oe.environment=C.isMeshStandardMaterial?Z.environment:null,oe.fog=Z.fog,oe.envMap=(C.isMeshStandardMaterial?j:E).get(C.envMap||oe.environment),oe.envMapRotation=oe.environment!==null&&C.envMap===null?Z.environmentRotation:C.envMapRotation,lt===void 0&&(C.addEventListener("dispose",at),lt=new Map,oe.programs=lt);let ct=lt.get(Ke);if(ct!==void 0){if(oe.currentProgram===ct&&oe.lightsStateVersion===Ye)return Pt(C,Ze),ct}else Ze.uniforms=he.getUniforms(C),C.onBeforeCompile(Ze,y),ct=he.acquireProgram(Ze,Ke),lt.set(Ke,ct),oe.uniforms=Ze.uniforms;const ot=oe.uniforms;return(!C.isShaderMaterial&&!C.isRawShaderMaterial||C.clipping===!0)&&(ot.clippingPlanes=Ee.uniform),Pt(C,Ze),oe.needsLights=fn(C),oe.lightsStateVersion=Ye,oe.needsLights&&(ot.ambientLightColor.value=K.state.ambient,ot.lightProbe.value=K.state.probe,ot.directionalLights.value=K.state.directional,ot.directionalLightShadows.value=K.state.directionalShadow,ot.spotLights.value=K.state.spot,ot.spotLightShadows.value=K.state.spotShadow,ot.rectAreaLights.value=K.state.rectArea,ot.ltc_1.value=K.state.rectAreaLTC1,ot.ltc_2.value=K.state.rectAreaLTC2,ot.pointLights.value=K.state.point,ot.pointLightShadows.value=K.state.pointShadow,ot.hemisphereLights.value=K.state.hemi,ot.directionalShadowMap.value=K.state.directionalShadowMap,ot.directionalShadowMatrix.value=K.state.directionalShadowMatrix,ot.spotShadowMap.value=K.state.spotShadowMap,ot.spotLightMatrix.value=K.state.spotLightMatrix,ot.spotLightMap.value=K.state.spotLightMap,ot.pointShadowMap.value=K.state.pointShadowMap,ot.pointShadowMatrix.value=K.state.pointShadowMatrix),oe.currentProgram=ct,oe.uniformsList=null,ct}function it(C){if(C.uniformsList===null){const Z=C.currentProgram.getUniforms();C.uniformsList=Tu.seqWithValue(Z.seq,C.uniforms)}return C.uniformsList}function Pt(C,Z){const ae=Ae.get(C);ae.outputColorSpace=Z.outputColorSpace,ae.batching=Z.batching,ae.batchingColor=Z.batchingColor,ae.instancing=Z.instancing,ae.instancingColor=Z.instancingColor,ae.instancingMorph=Z.instancingMorph,ae.skinning=Z.skinning,ae.morphTargets=Z.morphTargets,ae.morphNormals=Z.morphNormals,ae.morphColors=Z.morphColors,ae.morphTargetsCount=Z.morphTargetsCount,ae.numClippingPlanes=Z.numClippingPlanes,ae.numIntersection=Z.numClipIntersection,ae.vertexAlphas=Z.vertexAlphas,ae.vertexTangents=Z.vertexTangents,ae.toneMapping=Z.toneMapping}function It(C,Z,ae,oe,K){Z.isScene!==!0&&(Z=le),P.resetTextureUnits();const Ce=Z.fog,Ye=oe.isMeshStandardMaterial?Z.environment:null,Ze=L===null?y.outputColorSpace:L.isXRRenderTarget===!0?L.texture.colorSpace:Oa,Ke=(oe.isMeshStandardMaterial?j:E).get(oe.envMap||Ye),lt=oe.vertexColors===!0&&!!ae.attributes.color&&ae.attributes.color.itemSize===4,ct=!!ae.attributes.tangent&&(!!oe.normalMap||oe.anisotropy>0),ot=!!ae.morphAttributes.position,yt=!!ae.morphAttributes.normal,Ut=!!ae.morphAttributes.color;let ln=Ds;oe.toneMapped&&(L===null||L.isXRRenderTarget===!0)&&(ln=y.toneMapping);const on=ae.morphAttributes.position||ae.morphAttributes.normal||ae.morphAttributes.color,Ft=on!==void 0?on.length:0,dt=Ae.get(oe),kn=g.state.lights;if(q===!0&&(Q===!0||C!==M)){const Kn=C===M&&oe.id===S;Ee.setState(oe,C,Kn)}let Ot=!1;oe.version===dt.__version?(dt.needsLights&&dt.lightsStateVersion!==kn.state.version||dt.outputColorSpace!==Ze||K.isBatchedMesh&&dt.batching===!1||!K.isBatchedMesh&&dt.batching===!0||K.isBatchedMesh&&dt.batchingColor===!0&&K.colorTexture===null||K.isBatchedMesh&&dt.batchingColor===!1&&K.colorTexture!==null||K.isInstancedMesh&&dt.instancing===!1||!K.isInstancedMesh&&dt.instancing===!0||K.isSkinnedMesh&&dt.skinning===!1||!K.isSkinnedMesh&&dt.skinning===!0||K.isInstancedMesh&&dt.instancingColor===!0&&K.instanceColor===null||K.isInstancedMesh&&dt.instancingColor===!1&&K.instanceColor!==null||K.isInstancedMesh&&dt.instancingMorph===!0&&K.morphTexture===null||K.isInstancedMesh&&dt.instancingMorph===!1&&K.morphTexture!==null||dt.envMap!==Ke||oe.fog===!0&&dt.fog!==Ce||dt.numClippingPlanes!==void 0&&(dt.numClippingPlanes!==Ee.numPlanes||dt.numIntersection!==Ee.numIntersection)||dt.vertexAlphas!==lt||dt.vertexTangents!==ct||dt.morphTargets!==ot||dt.morphNormals!==yt||dt.morphColors!==Ut||dt.toneMapping!==ln||dt.morphTargetsCount!==Ft)&&(Ot=!0):(Ot=!0,dt.__version=oe.version);let ri=dt.currentProgram;Ot===!0&&(ri=_t(oe,Z,K));let Vi=!1,Wn=!1,Ys=!1;const Wt=ri.getUniforms(),Ln=dt.uniforms;if(be.useProgram(ri.program)&&(Vi=!0,Wn=!0,Ys=!0),oe.id!==S&&(S=oe.id,Wn=!0),Vi||M!==C){be.buffers.depth.getReversed()?(ee.copy(C.projectionMatrix),dM(ee),fM(ee),Wt.setValue(I,"projectionMatrix",ee)):Wt.setValue(I,"projectionMatrix",C.projectionMatrix),Wt.setValue(I,"viewMatrix",C.matrixWorldInverse);const si=Wt.map.cameraPosition;si!==void 0&&si.setValue(I,V.setFromMatrixPosition(C.matrixWorld)),B.logarithmicDepthBuffer&&Wt.setValue(I,"logDepthBufFC",2/(Math.log(C.far+1)/Math.LN2)),(oe.isMeshPhongMaterial||oe.isMeshToonMaterial||oe.isMeshLambertMaterial||oe.isMeshBasicMaterial||oe.isMeshStandardMaterial||oe.isShaderMaterial)&&Wt.setValue(I,"isOrthographic",C.isOrthographicCamera===!0),M!==C&&(M=C,Wn=!0,Ys=!0)}if(K.isSkinnedMesh){Wt.setOptional(I,K,"bindMatrix"),Wt.setOptional(I,K,"bindMatrixInverse");const Kn=K.skeleton;Kn&&(Kn.boneTexture===null&&Kn.computeBoneTexture(),Wt.setValue(I,"boneTexture",Kn.boneTexture,P))}K.isBatchedMesh&&(Wt.setOptional(I,K,"batchingTexture"),Wt.setValue(I,"batchingTexture",K._matricesTexture,P),Wt.setOptional(I,K,"batchingIdTexture"),Wt.setValue(I,"batchingIdTexture",K._indirectTexture,P),Wt.setOptional(I,K,"batchingColorTexture"),K._colorsTexture!==null&&Wt.setValue(I,"batchingColorTexture",K._colorsTexture,P));const Pi=ae.morphAttributes;if((Pi.position!==void 0||Pi.normal!==void 0||Pi.color!==void 0)&&Qe.update(K,ae,ri),(Wn||dt.receiveShadow!==K.receiveShadow)&&(dt.receiveShadow=K.receiveShadow,Wt.setValue(I,"receiveShadow",K.receiveShadow)),oe.isMeshGouraudMaterial&&oe.envMap!==null&&(Ln.envMap.value=Ke,Ln.flipEnvMap.value=Ke.isCubeTexture&&Ke.isRenderTargetTexture===!1?-1:1),oe.isMeshStandardMaterial&&oe.envMap===null&&Z.environment!==null&&(Ln.envMapIntensity.value=Z.environmentIntensity),Wn&&(Wt.setValue(I,"toneMappingExposure",y.toneMappingExposure),dt.needsLights&&kt(Ln,Ys),Ce&&oe.fog===!0&&Se.refreshFogUniforms(Ln,Ce),Se.refreshMaterialUniforms(Ln,oe,N,G,g.state.transmissionRenderTarget[C.id]),Tu.upload(I,it(dt),Ln,P)),oe.isShaderMaterial&&oe.uniformsNeedUpdate===!0&&(Tu.upload(I,it(dt),Ln,P),oe.uniformsNeedUpdate=!1),oe.isSpriteMaterial&&Wt.setValue(I,"center",K.center),Wt.setValue(I,"modelViewMatrix",K.modelViewMatrix),Wt.setValue(I,"normalMatrix",K.normalMatrix),Wt.setValue(I,"modelMatrix",K.matrixWorld),oe.isShaderMaterial||oe.isRawShaderMaterial){const Kn=oe.uniformsGroups;for(let si=0,Mr=Kn.length;si<Mr;si++){const Xr=Kn[si];W.update(Xr,ri),W.bind(Xr,ri)}}return ri}function kt(C,Z){C.ambientLightColor.needsUpdate=Z,C.lightProbe.needsUpdate=Z,C.directionalLights.needsUpdate=Z,C.directionalLightShadows.needsUpdate=Z,C.pointLights.needsUpdate=Z,C.pointLightShadows.needsUpdate=Z,C.spotLights.needsUpdate=Z,C.spotLightShadows.needsUpdate=Z,C.rectAreaLights.needsUpdate=Z,C.hemisphereLights.needsUpdate=Z}function fn(C){return C.isMeshLambertMaterial||C.isMeshToonMaterial||C.isMeshPhongMaterial||C.isMeshStandardMaterial||C.isShadowMaterial||C.isShaderMaterial&&C.lights===!0}this.getActiveCubeFace=function(){return A},this.getActiveMipmapLevel=function(){return b},this.getRenderTarget=function(){return L},this.setRenderTargetTextures=function(C,Z,ae){Ae.get(C.texture).__webglTexture=Z,Ae.get(C.depthTexture).__webglTexture=ae;const oe=Ae.get(C);oe.__hasExternalTextures=!0,oe.__autoAllocateDepthBuffer=ae===void 0,oe.__autoAllocateDepthBuffer||J.has("WEBGL_multisampled_render_to_texture")===!0&&(console.warn("THREE.WebGLRenderer: Render-to-texture extension was disabled because an external texture was provided"),oe.__useRenderToTexture=!1)},this.setRenderTargetFramebuffer=function(C,Z){const ae=Ae.get(C);ae.__webglFramebuffer=Z,ae.__useDefaultFramebuffer=Z===void 0};const jn=I.createFramebuffer();this.setRenderTarget=function(C,Z=0,ae=0){L=C,A=Z,b=ae;let oe=!0,K=null,Ce=!1,Ye=!1;if(C){const Ke=Ae.get(C);if(Ke.__useDefaultFramebuffer!==void 0)be.bindFramebuffer(I.FRAMEBUFFER,null),oe=!1;else if(Ke.__webglFramebuffer===void 0)P.setupRenderTarget(C);else if(Ke.__hasExternalTextures)P.rebindTextures(C,Ae.get(C.texture).__webglTexture,Ae.get(C.depthTexture).__webglTexture);else if(C.depthBuffer){const ot=C.depthTexture;if(Ke.__boundDepthTexture!==ot){if(ot!==null&&Ae.has(ot)&&(C.width!==ot.image.width||C.height!==ot.image.height))throw new Error("WebGLRenderTarget: Attached DepthTexture is initialized to the incorrect size.");P.setupDepthRenderbuffer(C)}}const lt=C.texture;(lt.isData3DTexture||lt.isDataArrayTexture||lt.isCompressedArrayTexture)&&(Ye=!0);const ct=Ae.get(C).__webglFramebuffer;C.isWebGLCubeRenderTarget?(Array.isArray(ct[Z])?K=ct[Z][ae]:K=ct[Z],Ce=!0):C.samples>0&&P.useMultisampledRTT(C)===!1?K=Ae.get(C).__webglMultisampledFramebuffer:Array.isArray(ct)?K=ct[ae]:K=ct,R.copy(C.viewport),U.copy(C.scissor),H=C.scissorTest}else R.copy(se).multiplyScalar(N).floor(),U.copy(_e).multiplyScalar(N).floor(),H=Me;if(ae!==0&&(K=jn),be.bindFramebuffer(I.FRAMEBUFFER,K)&&oe&&be.drawBuffers(C,K),be.viewport(R),be.scissor(U),be.setScissorTest(H),Ce){const Ke=Ae.get(C.texture);I.framebufferTexture2D(I.FRAMEBUFFER,I.COLOR_ATTACHMENT0,I.TEXTURE_CUBE_MAP_POSITIVE_X+Z,Ke.__webglTexture,ae)}else if(Ye){const Ke=Ae.get(C.texture),lt=Z;I.framebufferTextureLayer(I.FRAMEBUFFER,I.COLOR_ATTACHMENT0,Ke.__webglTexture,ae,lt)}else if(C!==null&&ae!==0){const Ke=Ae.get(C.texture);I.framebufferTexture2D(I.FRAMEBUFFER,I.COLOR_ATTACHMENT0,I.TEXTURE_2D,Ke.__webglTexture,ae)}S=-1},this.readRenderTargetPixels=function(C,Z,ae,oe,K,Ce,Ye){if(!(C&&C.isWebGLRenderTarget)){console.error("THREE.WebGLRenderer.readRenderTargetPixels: renderTarget is not THREE.WebGLRenderTarget.");return}let Ze=Ae.get(C).__webglFramebuffer;if(C.isWebGLCubeRenderTarget&&Ye!==void 0&&(Ze=Ze[Ye]),Ze){be.bindFramebuffer(I.FRAMEBUFFER,Ze);try{const Ke=C.texture,lt=Ke.format,ct=Ke.type;if(!B.textureFormatReadable(lt)){console.error("THREE.WebGLRenderer.readRenderTargetPixels: renderTarget is not in RGBA or implementation defined format.");return}if(!B.textureTypeReadable(ct)){console.error("THREE.WebGLRenderer.readRenderTargetPixels: renderTarget is not in UnsignedByteType or implementation defined type.");return}Z>=0&&Z<=C.width-oe&&ae>=0&&ae<=C.height-K&&I.readPixels(Z,ae,oe,K,Be.convert(lt),Be.convert(ct),Ce)}finally{const Ke=L!==null?Ae.get(L).__webglFramebuffer:null;be.bindFramebuffer(I.FRAMEBUFFER,Ke)}}},this.readRenderTargetPixelsAsync=async function(C,Z,ae,oe,K,Ce,Ye){if(!(C&&C.isWebGLRenderTarget))throw new Error("THREE.WebGLRenderer.readRenderTargetPixels: renderTarget is not THREE.WebGLRenderTarget.");let Ze=Ae.get(C).__webglFramebuffer;if(C.isWebGLCubeRenderTarget&&Ye!==void 0&&(Ze=Ze[Ye]),Ze){const Ke=C.texture,lt=Ke.format,ct=Ke.type;if(!B.textureFormatReadable(lt))throw new Error("THREE.WebGLRenderer.readRenderTargetPixelsAsync: renderTarget is not in RGBA or implementation defined format.");if(!B.textureTypeReadable(ct))throw new Error("THREE.WebGLRenderer.readRenderTargetPixelsAsync: renderTarget is not in UnsignedByteType or implementation defined type.");if(Z>=0&&Z<=C.width-oe&&ae>=0&&ae<=C.height-K){be.bindFramebuffer(I.FRAMEBUFFER,Ze);const ot=I.createBuffer();I.bindBuffer(I.PIXEL_PACK_BUFFER,ot),I.bufferData(I.PIXEL_PACK_BUFFER,Ce.byteLength,I.STREAM_READ),I.readPixels(Z,ae,oe,K,Be.convert(lt),Be.convert(ct),0);const yt=L!==null?Ae.get(L).__webglFramebuffer:null;be.bindFramebuffer(I.FRAMEBUFFER,yt);const Ut=I.fenceSync(I.SYNC_GPU_COMMANDS_COMPLETE,0);return I.flush(),await hM(I,Ut,4),I.bindBuffer(I.PIXEL_PACK_BUFFER,ot),I.getBufferSubData(I.PIXEL_PACK_BUFFER,0,Ce),I.deleteBuffer(ot),I.deleteSync(Ut),Ce}else throw new Error("THREE.WebGLRenderer.readRenderTargetPixelsAsync: requested read bounds are out of range.")}},this.copyFramebufferToTexture=function(C,Z=null,ae=0){C.isTexture!==!0&&(ha("WebGLRenderer: copyFramebufferToTexture function signature has changed."),Z=arguments[0]||null,C=arguments[1]);const oe=Math.pow(2,-ae),K=Math.floor(C.image.width*oe),Ce=Math.floor(C.image.height*oe),Ye=Z!==null?Z.x:0,Ze=Z!==null?Z.y:0;P.setTexture2D(C,0),I.copyTexSubImage2D(I.TEXTURE_2D,ae,0,0,Ye,Ze,K,Ce),be.unbindTexture()};const $t=I.createFramebuffer(),zt=I.createFramebuffer();this.copyTextureToTexture=function(C,Z,ae=null,oe=null,K=0,Ce=null){C.isTexture!==!0&&(ha("WebGLRenderer: copyTextureToTexture function signature has changed."),oe=arguments[0]||null,C=arguments[1],Z=arguments[2],Ce=arguments[3]||0,ae=null),Ce===null&&(K!==0?(ha("WebGLRenderer: copyTextureToTexture function signature has changed to support src and dst mipmap levels."),Ce=K,K=0):Ce=0);let Ye,Ze,Ke,lt,ct,ot,yt,Ut,ln;const on=C.isCompressedTexture?C.mipmaps[Ce]:C.image;if(ae!==null)Ye=ae.max.x-ae.min.x,Ze=ae.max.y-ae.min.y,Ke=ae.isBox3?ae.max.z-ae.min.z:1,lt=ae.min.x,ct=ae.min.y,ot=ae.isBox3?ae.min.z:0;else{const Pi=Math.pow(2,-K);Ye=Math.floor(on.width*Pi),Ze=Math.floor(on.height*Pi),C.isDataArrayTexture?Ke=on.depth:C.isData3DTexture?Ke=Math.floor(on.depth*Pi):Ke=1,lt=0,ct=0,ot=0}oe!==null?(yt=oe.x,Ut=oe.y,ln=oe.z):(yt=0,Ut=0,ln=0);const Ft=Be.convert(Z.format),dt=Be.convert(Z.type);let kn;Z.isData3DTexture?(P.setTexture3D(Z,0),kn=I.TEXTURE_3D):Z.isDataArrayTexture||Z.isCompressedArrayTexture?(P.setTexture2DArray(Z,0),kn=I.TEXTURE_2D_ARRAY):(P.setTexture2D(Z,0),kn=I.TEXTURE_2D),I.pixelStorei(I.UNPACK_FLIP_Y_WEBGL,Z.flipY),I.pixelStorei(I.UNPACK_PREMULTIPLY_ALPHA_WEBGL,Z.premultiplyAlpha),I.pixelStorei(I.UNPACK_ALIGNMENT,Z.unpackAlignment);const Ot=I.getParameter(I.UNPACK_ROW_LENGTH),ri=I.getParameter(I.UNPACK_IMAGE_HEIGHT),Vi=I.getParameter(I.UNPACK_SKIP_PIXELS),Wn=I.getParameter(I.UNPACK_SKIP_ROWS),Ys=I.getParameter(I.UNPACK_SKIP_IMAGES);I.pixelStorei(I.UNPACK_ROW_LENGTH,on.width),I.pixelStorei(I.UNPACK_IMAGE_HEIGHT,on.height),I.pixelStorei(I.UNPACK_SKIP_PIXELS,lt),I.pixelStorei(I.UNPACK_SKIP_ROWS,ct),I.pixelStorei(I.UNPACK_SKIP_IMAGES,ot);const Wt=C.isDataArrayTexture||C.isData3DTexture,Ln=Z.isDataArrayTexture||Z.isData3DTexture;if(C.isDepthTexture){const Pi=Ae.get(C),Kn=Ae.get(Z),si=Ae.get(Pi.__renderTarget),Mr=Ae.get(Kn.__renderTarget);be.bindFramebuffer(I.READ_FRAMEBUFFER,si.__webglFramebuffer),be.bindFramebuffer(I.DRAW_FRAMEBUFFER,Mr.__webglFramebuffer);for(let Xr=0;Xr<Ke;Xr++)Wt&&(I.framebufferTextureLayer(I.READ_FRAMEBUFFER,I.COLOR_ATTACHMENT0,Ae.get(C).__webglTexture,K,ot+Xr),I.framebufferTextureLayer(I.DRAW_FRAMEBUFFER,I.COLOR_ATTACHMENT0,Ae.get(Z).__webglTexture,Ce,ln+Xr)),I.blitFramebuffer(lt,ct,Ye,Ze,yt,Ut,Ye,Ze,I.DEPTH_BUFFER_BIT,I.NEAREST);be.bindFramebuffer(I.READ_FRAMEBUFFER,null),be.bindFramebuffer(I.DRAW_FRAMEBUFFER,null)}else if(K!==0||C.isRenderTargetTexture||Ae.has(C)){const Pi=Ae.get(C),Kn=Ae.get(Z);be.bindFramebuffer(I.READ_FRAMEBUFFER,$t),be.bindFramebuffer(I.DRAW_FRAMEBUFFER,zt);for(let si=0;si<Ke;si++)Wt?I.framebufferTextureLayer(I.READ_FRAMEBUFFER,I.COLOR_ATTACHMENT0,Pi.__webglTexture,K,ot+si):I.framebufferTexture2D(I.READ_FRAMEBUFFER,I.COLOR_ATTACHMENT0,I.TEXTURE_2D,Pi.__webglTexture,K),Ln?I.framebufferTextureLayer(I.DRAW_FRAMEBUFFER,I.COLOR_ATTACHMENT0,Kn.__webglTexture,Ce,ln+si):I.framebufferTexture2D(I.DRAW_FRAMEBUFFER,I.COLOR_ATTACHMENT0,I.TEXTURE_2D,Kn.__webglTexture,Ce),K!==0?I.blitFramebuffer(lt,ct,Ye,Ze,yt,Ut,Ye,Ze,I.COLOR_BUFFER_BIT,I.NEAREST):Ln?I.copyTexSubImage3D(kn,Ce,yt,Ut,ln+si,lt,ct,Ye,Ze):I.copyTexSubImage2D(kn,Ce,yt,Ut,lt,ct,Ye,Ze);be.bindFramebuffer(I.READ_FRAMEBUFFER,null),be.bindFramebuffer(I.DRAW_FRAMEBUFFER,null)}else Ln?C.isDataTexture||C.isData3DTexture?I.texSubImage3D(kn,Ce,yt,Ut,ln,Ye,Ze,Ke,Ft,dt,on.data):Z.isCompressedArrayTexture?I.compressedTexSubImage3D(kn,Ce,yt,Ut,ln,Ye,Ze,Ke,Ft,on.data):I.texSubImage3D(kn,Ce,yt,Ut,ln,Ye,Ze,Ke,Ft,dt,on):C.isDataTexture?I.texSubImage2D(I.TEXTURE_2D,Ce,yt,Ut,Ye,Ze,Ft,dt,on.data):C.isCompressedTexture?I.compressedTexSubImage2D(I.TEXTURE_2D,Ce,yt,Ut,on.width,on.height,Ft,on.data):I.texSubImage2D(I.TEXTURE_2D,Ce,yt,Ut,Ye,Ze,Ft,dt,on);I.pixelStorei(I.UNPACK_ROW_LENGTH,Ot),I.pixelStorei(I.UNPACK_IMAGE_HEIGHT,ri),I.pixelStorei(I.UNPACK_SKIP_PIXELS,Vi),I.pixelStorei(I.UNPACK_SKIP_ROWS,Wn),I.pixelStorei(I.UNPACK_SKIP_IMAGES,Ys),Ce===0&&Z.generateMipmaps&&I.generateMipmap(kn),be.unbindTexture()},this.copyTextureToTexture3D=function(C,Z,ae=null,oe=null,K=0){return C.isTexture!==!0&&(ha("WebGLRenderer: copyTextureToTexture3D function signature has changed."),ae=arguments[0]||null,oe=arguments[1]||null,C=arguments[2],Z=arguments[3],K=arguments[4]||0),ha('WebGLRenderer: copyTextureToTexture3D function has been deprecated. Use "copyTextureToTexture" instead.'),this.copyTextureToTexture(C,Z,ae,oe,K)},this.initRenderTarget=function(C){Ae.get(C).__webglFramebuffer===void 0&&P.setupRenderTarget(C)},this.initTexture=function(C){C.isCubeTexture?P.setTextureCube(C,0):C.isData3DTexture?P.setTexture3D(C,0):C.isDataArrayTexture||C.isCompressedArrayTexture?P.setTexture2DArray(C,0):P.setTexture2D(C,0),be.unbindTexture()},this.resetState=function(){A=0,b=0,L=null,be.reset(),rt.reset()},typeof __THREE_DEVTOOLS__<"u"&&__THREE_DEVTOOLS__.dispatchEvent(new CustomEvent("observe",{detail:this}))}get coordinateSystem(){return os}get outputColorSpace(){return this._outputColorSpace}set outputColorSpace(e){this._outputColorSpace=e;const t=this.getContext();t.drawingBufferColorspace=Bt._getDrawingBufferColorSpace(e),t.unpackColorSpace=Bt._getUnpackColorSpace()}}class LT extends Ov{constructor(){super();const e=new Ws;e.deleteAttribute("uv");const t=new Mf({side:gi}),n=new Mf,i=new yl(16777215,900,28,2);i.position.set(.418,16.199,.3),this.add(i);const s=new St(e,t);s.position.set(-.757,13.219,.717),s.scale.set(31.713,28.305,28.591),this.add(s);const o=new St(e,n);o.position.set(-10.906,2.009,1.846),o.rotation.set(0,-.195,0),o.scale.set(2.328,7.905,4.651),this.add(o);const a=new St(e,n);a.position.set(-5.607,-.754,-.758),a.rotation.set(0,.994,0),a.scale.set(1.97,1.534,3.955),this.add(a);const l=new St(e,n);l.position.set(6.167,.857,7.803),l.rotation.set(0,.561,0),l.scale.set(3.927,6.285,3.687),this.add(l);const c=new St(e,n);c.position.set(-2.017,.018,6.124),c.rotation.set(0,.333,0),c.scale.set(2.002,4.566,2.064),this.add(c);const u=new St(e,n);u.position.set(2.291,-.756,-2.621),u.rotation.set(0,-.286,0),u.scale.set(1.546,1.552,1.496),this.add(u);const h=new St(e,n);h.position.set(-2.193,-.369,-5.547),h.rotation.set(0,.516,0),h.scale.set(3.875,3.487,2.986),this.add(h);const d=new St(e,aa(50));d.position.set(-16.116,14.37,8.208),d.scale.set(.1,2.428,2.739),this.add(d);const f=new St(e,aa(50));f.position.set(-16.109,18.021,-8.207),f.scale.set(.1,2.425,2.751),this.add(f);const m=new St(e,aa(17));m.position.set(14.904,12.198,-1.832),m.scale.set(.15,4.265,6.331),this.add(m);const v=new St(e,aa(43));v.position.set(-.462,8.89,14.52),v.scale.set(4.38,5.441,.088),this.add(v);const p=new St(e,aa(20));p.position.set(3.235,11.486,-12.541),p.scale.set(2.5,2,.1),this.add(p);const g=new St(e,aa(100));g.position.set(0,20,0),g.scale.set(1,.1,1),this.add(g)}dispose(){const e=new Set;this.traverse(t=>{t.isMesh&&(e.add(t.geometry),e.add(t.material))});for(const t of e)t.dispose()}}function aa(r){const e=new ur;return e.color.setScalar(r),e}const jv={name:"CopyShader",uniforms:{tDiffuse:{value:null},opacity:{value:1}},vertexShader:`

		varying vec2 vUv;

		void main() {

			vUv = uv;
			gl_Position = projectionMatrix * modelViewMatrix * vec4( position, 1.0 );

		}`,fragmentShader:`

		uniform float opacity;

		uniform sampler2D tDiffuse;

		varying vec2 vUv;

		void main() {

			vec4 texel = texture2D( tDiffuse, vUv );
			gl_FragColor = opacity * texel;


		}`};class ja{constructor(){this.isPass=!0,this.enabled=!0,this.needsSwap=!0,this.clear=!1,this.renderToScreen=!1}setSize(){}render(){console.error("THREE.Pass: .render() must be implemented in derived pass.")}dispose(){}}const IT=new xp(-1,1,1,-1,0,1);class DT extends Gi{constructor(){super(),this.setAttribute("position",new ii([-1,3,0,-1,-1,0,3,-1,0],3)),this.setAttribute("uv",new ii([0,2,0,0,2,0],2))}}const NT=new DT;class Mp{constructor(e){this._mesh=new St(NT,e)}dispose(){this._mesh.geometry.dispose()}render(e){e.render(this._mesh,IT)}get material(){return this._mesh.material}set material(e){this._mesh.material=e}}class Kv extends ja{constructor(e,t){super(),this.textureID=t!==void 0?t:"tDiffuse",e instanceof sn?(this.uniforms=e.uniforms,this.material=e):e&&(this.uniforms=Zl.clone(e.uniforms),this.material=new sn({name:e.name!==void 0?e.name:"unspecified",defines:Object.assign({},e.defines),uniforms:this.uniforms,vertexShader:e.vertexShader,fragmentShader:e.fragmentShader})),this.fsQuad=new Mp(this.material)}render(e,t,n){this.uniforms[this.textureID]&&(this.uniforms[this.textureID].value=n.texture),this.fsQuad.material=this.material,this.renderToScreen?(e.setRenderTarget(null),this.fsQuad.render(e)):(e.setRenderTarget(t),this.clear&&e.clear(e.autoClearColor,e.autoClearDepth,e.autoClearStencil),this.fsQuad.render(e))}dispose(){this.material.dispose(),this.fsQuad.dispose()}}class S0 extends ja{constructor(e,t){super(),this.scene=e,this.camera=t,this.clear=!0,this.needsSwap=!1,this.inverse=!1}render(e,t,n){const i=e.getContext(),s=e.state;s.buffers.color.setMask(!1),s.buffers.depth.setMask(!1),s.buffers.color.setLocked(!0),s.buffers.depth.setLocked(!0);let o,a;this.inverse?(o=0,a=1):(o=1,a=0),s.buffers.stencil.setTest(!0),s.buffers.stencil.setOp(i.REPLACE,i.REPLACE,i.REPLACE),s.buffers.stencil.setFunc(i.ALWAYS,o,4294967295),s.buffers.stencil.setClear(a),s.buffers.stencil.setLocked(!0),e.setRenderTarget(n),this.clear&&e.clear(),e.render(this.scene,this.camera),e.setRenderTarget(t),this.clear&&e.clear(),e.render(this.scene,this.camera),s.buffers.color.setLocked(!1),s.buffers.depth.setLocked(!1),s.buffers.color.setMask(!0),s.buffers.depth.setMask(!0),s.buffers.stencil.setLocked(!1),s.buffers.stencil.setFunc(i.EQUAL,1,4294967295),s.buffers.stencil.setOp(i.KEEP,i.KEEP,i.KEEP),s.buffers.stencil.setLocked(!0)}}class FT extends ja{constructor(){super(),this.needsSwap=!1}render(e){e.state.buffers.stencil.setLocked(!1),e.state.buffers.stencil.setTest(!1)}}class UT{constructor(e,t){if(this.renderer=e,this._pixelRatio=e.getPixelRatio(),t===void 0){const n=e.getSize(new vt);this._width=n.width,this._height=n.height,t=new Pr(this._width*this._pixelRatio,this._height*this._pixelRatio,{type:cs}),t.texture.name="EffectComposer.rt1"}else this._width=t.width,this._height=t.height;this.renderTarget1=t,this.renderTarget2=t.clone(),this.renderTarget2.texture.name="EffectComposer.rt2",this.writeBuffer=this.renderTarget1,this.readBuffer=this.renderTarget2,this.renderToScreen=!0,this.passes=[],this.copyPass=new Kv(jv),this.copyPass.material.blending=ls,this.clock=new Gv}swapBuffers(){const e=this.readBuffer;this.readBuffer=this.writeBuffer,this.writeBuffer=e}addPass(e){this.passes.push(e),e.setSize(this._width*this._pixelRatio,this._height*this._pixelRatio)}insertPass(e,t){this.passes.splice(t,0,e),e.setSize(this._width*this._pixelRatio,this._height*this._pixelRatio)}removePass(e){const t=this.passes.indexOf(e);t!==-1&&this.passes.splice(t,1)}isLastEnabledPass(e){for(let t=e+1;t<this.passes.length;t++)if(this.passes[t].enabled)return!1;return!0}render(e){e===void 0&&(e=this.clock.getDelta());const t=this.renderer.getRenderTarget();let n=!1;for(let i=0,s=this.passes.length;i<s;i++){const o=this.passes[i];if(o.enabled!==!1){if(o.renderToScreen=this.renderToScreen&&this.isLastEnabledPass(i),o.render(this.renderer,this.writeBuffer,this.readBuffer,e,n),o.needsSwap){if(n){const a=this.renderer.getContext(),l=this.renderer.state.buffers.stencil;l.setFunc(a.NOTEQUAL,1,4294967295),this.copyPass.render(this.renderer,this.writeBuffer,this.readBuffer,e),l.setFunc(a.EQUAL,1,4294967295)}this.swapBuffers()}S0!==void 0&&(o instanceof S0?n=!0:o instanceof FT&&(n=!1))}}this.renderer.setRenderTarget(t)}reset(e){if(e===void 0){const t=this.renderer.getSize(new vt);this._pixelRatio=this.renderer.getPixelRatio(),this._width=t.width,this._height=t.height,e=this.renderTarget1.clone(),e.setSize(this._width*this._pixelRatio,this._height*this._pixelRatio)}this.renderTarget1.dispose(),this.renderTarget2.dispose(),this.renderTarget1=e,this.renderTarget2=e.clone(),this.writeBuffer=this.renderTarget1,this.readBuffer=this.renderTarget2}setSize(e,t){this._width=e,this._height=t;const n=this._width*this._pixelRatio,i=this._height*this._pixelRatio;this.renderTarget1.setSize(n,i),this.renderTarget2.setSize(n,i);for(let s=0;s<this.passes.length;s++)this.passes[s].setSize(n,i)}setPixelRatio(e){this._pixelRatio=e,this.setSize(this._width,this._height)}dispose(){this.renderTarget1.dispose(),this.renderTarget2.dispose(),this.copyPass.dispose()}}class BT extends ja{constructor(e,t,n=null,i=null,s=null){super(),this.scene=e,this.camera=t,this.overrideMaterial=n,this.clearColor=i,this.clearAlpha=s,this.clear=!0,this.clearDepth=!1,this.needsSwap=!1,this._oldClearColor=new pt}render(e,t,n){const i=e.autoClear;e.autoClear=!1;let s,o;this.overrideMaterial!==null&&(o=this.scene.overrideMaterial,this.scene.overrideMaterial=this.overrideMaterial),this.clearColor!==null&&(e.getClearColor(this._oldClearColor),e.setClearColor(this.clearColor,e.getClearAlpha())),this.clearAlpha!==null&&(s=e.getClearAlpha(),e.setClearAlpha(this.clearAlpha)),this.clearDepth==!0&&e.clearDepth(),e.setRenderTarget(this.renderToScreen?null:n),this.clear===!0&&e.clear(e.autoClearColor,e.autoClearDepth,e.autoClearStencil),e.render(this.scene,this.camera),this.clearColor!==null&&e.setClearColor(this._oldClearColor),this.clearAlpha!==null&&e.setClearAlpha(s),this.overrideMaterial!==null&&(this.scene.overrideMaterial=o),e.autoClear=i}}const OT={uniforms:{tDiffuse:{value:null},luminosityThreshold:{value:1},smoothWidth:{value:1},defaultColor:{value:new pt(0)},defaultOpacity:{value:0}},vertexShader:`

		varying vec2 vUv;

		void main() {

			vUv = uv;

			gl_Position = projectionMatrix * modelViewMatrix * vec4( position, 1.0 );

		}`,fragmentShader:`

		uniform sampler2D tDiffuse;
		uniform vec3 defaultColor;
		uniform float defaultOpacity;
		uniform float luminosityThreshold;
		uniform float smoothWidth;

		varying vec2 vUv;

		void main() {

			vec4 texel = texture2D( tDiffuse, vUv );

			float v = luminance( texel.xyz );

			vec4 outputColor = vec4( defaultColor.rgb, defaultOpacity );

			float alpha = smoothstep( luminosityThreshold, luminosityThreshold + smoothWidth, v );

			gl_FragColor = mix( outputColor, texel, alpha );

		}`};class za extends ja{constructor(e,t,n,i){super(),this.strength=t!==void 0?t:1,this.radius=n,this.threshold=i,this.resolution=e!==void 0?new vt(e.x,e.y):new vt(256,256),this.clearColor=new pt(0,0,0),this.renderTargetsHorizontal=[],this.renderTargetsVertical=[],this.nMips=5;let s=Math.round(this.resolution.x/2),o=Math.round(this.resolution.y/2);this.renderTargetBright=new Pr(s,o,{type:cs}),this.renderTargetBright.texture.name="UnrealBloomPass.bright",this.renderTargetBright.texture.generateMipmaps=!1;for(let h=0;h<this.nMips;h++){const d=new Pr(s,o,{type:cs});d.texture.name="UnrealBloomPass.h"+h,d.texture.generateMipmaps=!1,this.renderTargetsHorizontal.push(d);const f=new Pr(s,o,{type:cs});f.texture.name="UnrealBloomPass.v"+h,f.texture.generateMipmaps=!1,this.renderTargetsVertical.push(f),s=Math.round(s/2),o=Math.round(o/2)}const a=OT;this.highPassUniforms=Zl.clone(a.uniforms),this.highPassUniforms.luminosityThreshold.value=i,this.highPassUniforms.smoothWidth.value=.01,this.materialHighPassFilter=new sn({uniforms:this.highPassUniforms,vertexShader:a.vertexShader,fragmentShader:a.fragmentShader}),this.separableBlurMaterials=[];const l=[3,5,7,9,11];s=Math.round(this.resolution.x/2),o=Math.round(this.resolution.y/2);for(let h=0;h<this.nMips;h++)this.separableBlurMaterials.push(this.getSeparableBlurMaterial(l[h])),this.separableBlurMaterials[h].uniforms.invSize.value=new vt(1/s,1/o),s=Math.round(s/2),o=Math.round(o/2);this.compositeMaterial=this.getCompositeMaterial(this.nMips),this.compositeMaterial.uniforms.blurTexture1.value=this.renderTargetsVertical[0].texture,this.compositeMaterial.uniforms.blurTexture2.value=this.renderTargetsVertical[1].texture,this.compositeMaterial.uniforms.blurTexture3.value=this.renderTargetsVertical[2].texture,this.compositeMaterial.uniforms.blurTexture4.value=this.renderTargetsVertical[3].texture,this.compositeMaterial.uniforms.blurTexture5.value=this.renderTargetsVertical[4].texture,this.compositeMaterial.uniforms.bloomStrength.value=t,this.compositeMaterial.uniforms.bloomRadius.value=.1;const c=[1,.8,.6,.4,.2];this.compositeMaterial.uniforms.bloomFactors.value=c,this.bloomTintColors=[new ne(1,1,1),new ne(1,1,1),new ne(1,1,1),new ne(1,1,1),new ne(1,1,1)],this.compositeMaterial.uniforms.bloomTintColors.value=this.bloomTintColors;const u=jv;this.copyUniforms=Zl.clone(u.uniforms),this.blendMaterial=new sn({uniforms:this.copyUniforms,vertexShader:u.vertexShader,fragmentShader:u.fragmentShader,blending:Dd,depthTest:!1,depthWrite:!1,transparent:!0}),this.enabled=!0,this.needsSwap=!1,this._oldClearColor=new pt,this.oldClearAlpha=1,this.basic=new ur,this.fsQuad=new Mp(null)}dispose(){for(let e=0;e<this.renderTargetsHorizontal.length;e++)this.renderTargetsHorizontal[e].dispose();for(let e=0;e<this.renderTargetsVertical.length;e++)this.renderTargetsVertical[e].dispose();this.renderTargetBright.dispose();for(let e=0;e<this.separableBlurMaterials.length;e++)this.separableBlurMaterials[e].dispose();this.compositeMaterial.dispose(),this.blendMaterial.dispose(),this.basic.dispose(),this.fsQuad.dispose()}setSize(e,t){let n=Math.round(e/2),i=Math.round(t/2);this.renderTargetBright.setSize(n,i);for(let s=0;s<this.nMips;s++)this.renderTargetsHorizontal[s].setSize(n,i),this.renderTargetsVertical[s].setSize(n,i),this.separableBlurMaterials[s].uniforms.invSize.value=new vt(1/n,1/i),n=Math.round(n/2),i=Math.round(i/2)}render(e,t,n,i,s){e.getClearColor(this._oldClearColor),this.oldClearAlpha=e.getClearAlpha();const o=e.autoClear;e.autoClear=!1,e.setClearColor(this.clearColor,0),s&&e.state.buffers.stencil.setTest(!1),this.renderToScreen&&(this.fsQuad.material=this.basic,this.basic.map=n.texture,e.setRenderTarget(null),e.clear(),this.fsQuad.render(e)),this.highPassUniforms.tDiffuse.value=n.texture,this.highPassUniforms.luminosityThreshold.value=this.threshold,this.fsQuad.material=this.materialHighPassFilter,e.setRenderTarget(this.renderTargetBright),e.clear(),this.fsQuad.render(e);let a=this.renderTargetBright;for(let l=0;l<this.nMips;l++)this.fsQuad.material=this.separableBlurMaterials[l],this.separableBlurMaterials[l].uniforms.colorTexture.value=a.texture,this.separableBlurMaterials[l].uniforms.direction.value=za.BlurDirectionX,e.setRenderTarget(this.renderTargetsHorizontal[l]),e.clear(),this.fsQuad.render(e),this.separableBlurMaterials[l].uniforms.colorTexture.value=this.renderTargetsHorizontal[l].texture,this.separableBlurMaterials[l].uniforms.direction.value=za.BlurDirectionY,e.setRenderTarget(this.renderTargetsVertical[l]),e.clear(),this.fsQuad.render(e),a=this.renderTargetsVertical[l];this.fsQuad.material=this.compositeMaterial,this.compositeMaterial.uniforms.bloomStrength.value=this.strength,this.compositeMaterial.uniforms.bloomRadius.value=this.radius,this.compositeMaterial.uniforms.bloomTintColors.value=this.bloomTintColors,e.setRenderTarget(this.renderTargetsHorizontal[0]),e.clear(),this.fsQuad.render(e),this.fsQuad.material=this.blendMaterial,this.copyUniforms.tDiffuse.value=this.renderTargetsHorizontal[0].texture,s&&e.state.buffers.stencil.setTest(!0),this.renderToScreen?(e.setRenderTarget(null),this.fsQuad.render(e)):(e.setRenderTarget(n),this.fsQuad.render(e)),e.setClearColor(this._oldClearColor,this.oldClearAlpha),e.autoClear=o}getSeparableBlurMaterial(e){const t=[];for(let n=0;n<e;n++)t.push(.39894*Math.exp(-.5*n*n/(e*e))/e);return new sn({defines:{KERNEL_RADIUS:e},uniforms:{colorTexture:{value:null},invSize:{value:new vt(.5,.5)},direction:{value:new vt(.5,.5)},gaussianCoefficients:{value:t}},vertexShader:`varying vec2 vUv;
				void main() {
					vUv = uv;
					gl_Position = projectionMatrix * modelViewMatrix * vec4( position, 1.0 );
				}`,fragmentShader:`#include <common>
				varying vec2 vUv;
				uniform sampler2D colorTexture;
				uniform vec2 invSize;
				uniform vec2 direction;
				uniform float gaussianCoefficients[KERNEL_RADIUS];

				void main() {
					float weightSum = gaussianCoefficients[0];
					vec3 diffuseSum = texture2D( colorTexture, vUv ).rgb * weightSum;
					for( int i = 1; i < KERNEL_RADIUS; i ++ ) {
						float x = float(i);
						float w = gaussianCoefficients[i];
						vec2 uvOffset = direction * invSize * x;
						vec3 sample1 = texture2D( colorTexture, vUv + uvOffset ).rgb;
						vec3 sample2 = texture2D( colorTexture, vUv - uvOffset ).rgb;
						diffuseSum += (sample1 + sample2) * w;
						weightSum += 2.0 * w;
					}
					gl_FragColor = vec4(diffuseSum/weightSum, 1.0);
				}`})}getCompositeMaterial(e){return new sn({defines:{NUM_MIPS:e},uniforms:{blurTexture1:{value:null},blurTexture2:{value:null},blurTexture3:{value:null},blurTexture4:{value:null},blurTexture5:{value:null},bloomStrength:{value:1},bloomFactors:{value:null},bloomTintColors:{value:null},bloomRadius:{value:0}},vertexShader:`varying vec2 vUv;
				void main() {
					vUv = uv;
					gl_Position = projectionMatrix * modelViewMatrix * vec4( position, 1.0 );
				}`,fragmentShader:`varying vec2 vUv;
				uniform sampler2D blurTexture1;
				uniform sampler2D blurTexture2;
				uniform sampler2D blurTexture3;
				uniform sampler2D blurTexture4;
				uniform sampler2D blurTexture5;
				uniform float bloomStrength;
				uniform float bloomRadius;
				uniform float bloomFactors[NUM_MIPS];
				uniform vec3 bloomTintColors[NUM_MIPS];

				float lerpBloomFactor(const in float factor) {
					float mirrorFactor = 1.2 - factor;
					return mix(factor, mirrorFactor, bloomRadius);
				}

				void main() {
					gl_FragColor = bloomStrength * ( lerpBloomFactor(bloomFactors[0]) * vec4(bloomTintColors[0], 1.0) * texture2D(blurTexture1, vUv) +
						lerpBloomFactor(bloomFactors[1]) * vec4(bloomTintColors[1], 1.0) * texture2D(blurTexture2, vUv) +
						lerpBloomFactor(bloomFactors[2]) * vec4(bloomTintColors[2], 1.0) * texture2D(blurTexture3, vUv) +
						lerpBloomFactor(bloomFactors[3]) * vec4(bloomTintColors[3], 1.0) * texture2D(blurTexture4, vUv) +
						lerpBloomFactor(bloomFactors[4]) * vec4(bloomTintColors[4], 1.0) * texture2D(blurTexture5, vUv) );
				}`})}}za.BlurDirectionX=new vt(1,0);za.BlurDirectionY=new vt(0,1);const HT={name:"OutputShader",uniforms:{tDiffuse:{value:null},toneMappingExposure:{value:1}},vertexShader:`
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

		#include <tonemapping_pars_fragment>
		#include <colorspace_pars_fragment>

		varying vec2 vUv;

		void main() {

			gl_FragColor = texture2D( tDiffuse, vUv );

			// tone mapping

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

			#endif

			// color space

			#ifdef SRGB_TRANSFER

				gl_FragColor = sRGBTransferOETF( gl_FragColor );

			#endif

		}`};class zT extends ja{constructor(){super();const e=HT;this.uniforms=Zl.clone(e.uniforms),this.material=new HM({name:e.name,uniforms:this.uniforms,vertexShader:e.vertexShader,fragmentShader:e.fragmentShader}),this.fsQuad=new Mp(this.material),this._outputColorSpace=null,this._toneMapping=null}render(e,t,n){this.uniforms.tDiffuse.value=n.texture,this.uniforms.toneMappingExposure.value=e.toneMappingExposure,(this._outputColorSpace!==e.outputColorSpace||this._toneMapping!==e.toneMapping)&&(this._outputColorSpace=e.outputColorSpace,this._toneMapping=e.toneMapping,this.material.defines={},Bt.getTransfer(this._outputColorSpace)===jt&&(this.material.defines.SRGB_TRANSFER=""),this._toneMapping===hv?this.material.defines.LINEAR_TONE_MAPPING="":this._toneMapping===dv?this.material.defines.REINHARD_TONE_MAPPING="":this._toneMapping===fv?this.material.defines.CINEON_TONE_MAPPING="":this._toneMapping===ap?this.material.defines.ACES_FILMIC_TONE_MAPPING="":this._toneMapping===pv?this.material.defines.AGX_TONE_MAPPING="":this._toneMapping===mv&&(this.material.defines.NEUTRAL_TONE_MAPPING=""),this.material.needsUpdate=!0),this.renderToScreen===!0?(e.setRenderTarget(null),this.fsQuad.render(e)):(e.setRenderTarget(t),this.clear&&e.clear(e.autoClearColor,e.autoClearDepth,e.autoClearStencil),this.fsQuad.render(e))}dispose(){this.material.dispose(),this.fsQuad.dispose()}}const b0={BOOK:{bgTop:"#131d2a",bgMid:"#0d141e",bgBot:"#070b11",accent:"#86a6c7",glowHex:"#253f5e",glowRgb:[.15,.25,.38]},MANGA:{bgTop:"#24181e",bgMid:"#181014",bgBot:"#0c080a",accent:"#c899a6",glowHex:"#4f2b38",glowRgb:[.34,.17,.23]},MANHWA:{bgTop:"#0d2226",bgMid:"#09181b",bgBot:"#060e10",accent:"#78b4b9",glowHex:"#1b474f",glowRgb:[.11,.29,.33]},ANIME:{bgTop:"#1c1829",bgMid:"#13101d",bgBot:"#090810",accent:"#aba0cc",glowHex:"#352d52",glowRgb:[.23,.19,.35]},CHARACTER:{bgTop:"#1a1727",bgMid:"#110f1b",bgBot:"#08070e",accent:"#b4a9d4",glowHex:"#332b4f",glowRgb:[.22,.18,.33]}};function Wa(r){const e=String(r||"BOOK").toUpperCase();return b0[e]||b0.BOOK}function WT(r){let e=r>>>0;return()=>{e|=0,e=e+1831565813|0;let t=Math.imul(e^e>>>15,1|e);return t=t+Math.imul(t^t>>>7,61|t)^t,((t^t>>>14)>>>0)/4294967296}}let ad=null;function Jl(){if(ad)return ad;const r=document.createElement("canvas");r.width=256,r.height=256;const e=r.getContext("2d"),t=e.createImageData(256,256),n=WT(202601);for(let i=0;i<t.data.length;i+=4){const s=n()>.5?255:0;t.data[i]=s,t.data[i+1]=s,t.data[i+2]=s,t.data[i+3]=Math.floor(n()*14)}return e.putImageData(t,0,0),ad=r,r}function GT(r,e,t,n,i=3){const s=t?'"IBM Plex Sans Thai", sans-serif':'"Space Grotesk", sans-serif',o=t?"500":"700",a=t?92:96,l=46;for(let c=a;c>=l;c-=4){r.font=`${o} ${c}px ${s}`;const u=e.trim().split(/\s+/);if(u.length===1){if(r.measureText(u[0]).width<=n||c===l)return{lines:[u[0]],fontSize:c,weight:o,family:s};continue}const h=[];let d=u[0],f=!1;r.measureText(d).width>n&&(f=!0);for(let m=1;m<u.length;m++){const v=`${d} ${u[m]}`;r.measureText(v).width<=n?d=v:(h.push(d),d=u[m],r.measureText(d).width>n&&(f=!0))}if(h.push(d),!f&&h.length<=i)return{lines:h,fontSize:c,weight:o,family:s}}return r.font=`${o} ${l}px ${s}`,{lines:[e],fontSize:l,weight:o,family:s}}function Sp(r,e,t={}){r.width!==1600&&(r.width=1600),r.height!==1e3&&(r.height=1e3);const s=1280,o=800,a=r.getContext("2d");a.save(),a.setTransform(1600/s,0,0,1e3/o,0,0);const l=Wa(e.category),c=!!t.showPendingLabel,u=a.createLinearGradient(0,0,s,o);u.addColorStop(0,l.bgTop),u.addColorStop(.55,l.bgMid),u.addColorStop(1,l.bgBot),a.fillStyle=u,a.fillRect(0,0,s,o);const h=a.createRadialGradient(s*.24,o*.26,40,s*.34,o*.38,s*.78);h.addColorStop(0,"rgba(255, 255, 255, 0.055)"),h.addColorStop(.55,"rgba(255, 255, 255, 0.012)"),h.addColorStop(1,"rgba(0, 0, 0, 0.24)"),a.fillStyle=h,a.fillRect(0,0,s,o),a.strokeStyle="rgba(255, 255, 255, 0.045)",a.lineWidth=1;for(let x=160;x<s;x+=160)a.beginPath(),a.moveTo(x,28),a.lineTo(x,o-28),a.stroke();for(let x=160;x<o;x+=160)a.beginPath(),a.moveTo(28,x),a.lineTo(s-28,x),a.stroke();a.save(),a.font='700 450px "Space Grotesk", sans-serif',a.textAlign="right",a.textBaseline="alphabetic",a.strokeStyle="rgba(255, 255, 255, 0.14)",a.lineWidth=2.4,a.strokeText(e.index,s+38,o-72),a.restore();const d=a.createPattern(Jl(),"repeat");d&&(a.fillStyle=d,a.fillRect(0,0,s,o)),a.strokeStyle="rgba(255, 255, 255, 0.22)",a.lineWidth=1.5,a.strokeRect(26,26,s-52,o-52),a.strokeStyle="rgba(255, 255, 255, 0.10)",a.lineWidth=1,a.beginPath(),a.moveTo(56,102),a.lineTo(s-56,102),a.stroke(),a.fillStyle="rgba(255, 255, 255, 0.48)",a.font='400 20px "JetBrains Mono", monospace',a.textBaseline="alphabetic",a.textAlign="left",a.fillText("+",40,52),a.fillText("+",40,o-38),a.textAlign="right",a.fillText("+",s-40,52),a.fillText("+",s-40,o-38),a.textBaseline="middle",a.textAlign="left",a.fillStyle=l.accent,a.font='500 20px "JetBrains Mono", monospace',a.fillText(`${e.category} — ${e.index}`,62,74),a.textAlign="right",a.fillStyle="rgba(255, 255, 255, 0.56)",a.font='400 18px "JetBrains Mono", monospace',a.fillText("TAN ARCHIVE / VOL.01",s-62,74);const f=790,m=GT(a,e.title,!!e.isThaiTitle,f,3),v=Math.round(m.fontSize*(e.isThaiTitle?1.32:1.12)),p=v*m.lines.length,g=Math.round(o*.5-p*.5+v*.52);a.textAlign="left",a.textBaseline="middle",a.fillStyle="#f7f7f5",a.font=`${m.weight} ${m.fontSize}px ${m.family}`,m.lines.forEach((x,y)=>{a.fillText(x,64,g+y*v,f)});const _=g+(m.lines.length-1)*v+Math.round(v*.62);a.fillStyle=l.accent,a.globalAlpha=.72,a.fillRect(64,_,64,2),a.globalAlpha=1,c&&(a.textAlign="left",a.textBaseline="alphabetic",a.fillStyle="rgba(255, 255, 255, 0.42)",a.font='400 16px "JetBrains Mono", monospace',a.fillText("COVER IMAGE PENDING",62,o-56)),a.restore()}function VT(r,e,t={}){if(!r||!e)return;const n=r.width||900,i=r.height||1200,s=r.getContext("2d"),o=Wa("CHARACTER"),a=!!t.showPendingLabel,l=s.createLinearGradient(0,0,n,i);l.addColorStop(0,o.bgTop),l.addColorStop(.54,o.bgMid),l.addColorStop(1,o.bgBot),s.fillStyle=l,s.fillRect(0,0,n,i);const c=s.createRadialGradient(n*.24,i*.34,24,n*.24,i*.34,n*.85);c.addColorStop(0,"rgba(180, 169, 212, 0.14)"),c.addColorStop(1,"rgba(0, 0, 0, 0)"),s.fillStyle=c,s.fillRect(0,0,n,i),s.strokeStyle="rgba(255, 255, 255, 0.045)",s.lineWidth=1;for(let h=150;h<n;h+=150)s.beginPath(),s.moveTo(h,28),s.lineTo(h,i-28),s.stroke();for(let h=150;h<i;h+=150)s.beginPath(),s.moveTo(28,h),s.lineTo(n-28,h),s.stroke();s.save(),s.font='700 470px "Space Grotesk", sans-serif',s.textAlign="right",s.textBaseline="alphabetic",s.strokeStyle="rgba(255, 255, 255, 0.14)",s.lineWidth=2.4,s.strokeText(e.index||"05",n+34,i-70),s.restore();const u=s.createPattern(Jl(),"repeat");u&&(s.fillStyle=u,s.fillRect(0,0,n,i)),s.strokeStyle="rgba(255, 255, 255, 0.22)",s.lineWidth=1.6,s.strokeRect(26,26,n-52,i-52),s.strokeStyle="rgba(255, 255, 255, 0.10)",s.lineWidth=1,s.beginPath(),s.moveTo(56,108),s.lineTo(n-56,108),s.stroke(),s.fillStyle="rgba(255, 255, 255, 0.48)",s.font='400 22px "JetBrains Mono", monospace',s.textBaseline="alphabetic",s.textAlign="left",s.fillText("+",40,54),s.fillText("+",40,i-40),s.textAlign="right",s.fillText("+",n-40,54),s.fillText("+",n-40,i-40),s.textBaseline="middle",s.textAlign="left",s.fillStyle=o.accent,s.font='500 21px "JetBrains Mono", monospace',s.fillText(`${e.category||"CHARACTER"} — ${e.index||"05"}`,60,76),s.textAlign="right",s.fillStyle="rgba(255, 255, 255, 0.56)",s.font='400 18px "JetBrains Mono", monospace',s.fillText("TAN ARCHIVE / VOL.01",n-60,76),s.textAlign="left",s.textBaseline="middle",s.fillStyle="#f7f7f5",s.font='700 132px "Space Grotesk", sans-serif',s.fillText(e.name||"violet",60,Math.round(i*.44),n-120),s.fillStyle=o.accent,s.globalAlpha=.78,s.fillRect(62,Math.round(i*.525),76,2.5),s.globalAlpha=1,e.sourceAnimeTitle&&(s.fillStyle="rgba(255, 255, 255, 0.62)",s.font='400 20px "JetBrains Mono", monospace',s.fillText(e.sourceAnimeTitle,62,Math.round(i*.57))),a&&(s.textAlign="left",s.textBaseline="alphabetic",s.fillStyle="rgba(255, 255, 255, 0.42)",s.font='400 16px "JetBrains Mono", monospace',s.fillText("IMAGE PENDING · PHASE B CHARACTER SLOT",60,i-56))}function dh(r){return new Promise((e,t)=>{if(!r||typeof r!="string"){t(new Error("Empty image URL"));return}const n=new Image;n.decoding="async",n.onload=()=>{n.naturalWidth>0&&n.naturalHeight>0?e(n):t(new Error(`Zero-dimension image: ${r}`))},n.onerror=()=>t(new Error(`Failed to load image: ${r}`)),n.src=r})}const ld=new Map;function Co(r){if(!r||typeof r!="string")return Promise.reject(new Error("Empty image URL"));if(ld.has(r))return ld.get(r);const e=dh(r);return e.catch(()=>{}),ld.set(r,e),e}const cd=new WeakMap;function Tr(r,e,t){const n=i=>Math.max(0,Math.min(255,Math.round(i))).toString(16).padStart(2,"0");return`#${n(r)}${n(e)}${n(t)}`}function ll(r,e,t){const n=r/255,i=e/255,s=t/255,o=Math.max(n,i,s),a=Math.min(n,i,s),l=(o+a)*.5;if(o===a)return[0,0,l];const c=o-a,u=l>.5?c/(2-o-a):c/(o+a);let h=0;return o===n?h=(i-s)/c+(i<s?6:0):o===i?h=(s-n)/c+2:h=(n-i)/c+4,[h/6,u,l]}function Zr(r,e,t){const n=(o,a,l)=>{let c=l;return c<0&&(c+=1),c>1&&(c-=1),c<.16666666666666666?o+(a-o)*6*c:c<.5?a:c<.6666666666666666?o+(a-o)*(.6666666666666666-c)*6:o};if(e===0){const o=Math.round(t*255);return[o,o,o]}const i=t<.5?t*(1+e):t+e-t*e,s=2*t-i;return[Math.round(n(s,i,r+1/3)*255),Math.round(n(s,i,r)*255),Math.round(n(s,i,r-1/3)*255)]}function Zv(r,e="BOOK"){var X;if(!r||!r.naturalWidth||!r.naturalHeight){const q=Wa(e);return{source:"fallback",dominantHex:q.bgTop,accentHex:q.accent,pageLeftHex:q.bgTop,pageRightHex:q.bgBot,edgeRightTopHex:q.bgTop,edgeRightBotHex:q.bgBot,gridRgba:"rgba(255, 255, 255, 0.08)",swatches:[q.bgTop,q.bgMid,q.accent,"#d8dee8"],glowRgb:[...q.glowRgb]}}if(cd.has(r))return cd.get(r);const t=48,n=document.createElement("canvas");n.width=t,n.height=t;const i=n.getContext("2d",{willReadFrequently:!0});i.drawImage(r,0,0,t,t);const{data:s}=i.getImageData(0,0,t,t),o=Array.from({length:24},()=>({w:0,r:0,g:0,b:0,cnt:0}));let a=0,l=0,c=0,u=0,h=[0,0,0,0],d=[0,0,0,0];for(let q=0;q<t;q++)for(let Q=0;Q<t;Q++){const ee=(q*t+Q)*4,$=s[ee],V=s[ee+1],te=s[ee+2];if(a+=$,l+=V,c+=te,u+=1,Q>=t-4){const B=q<t*.5?h:d;B[0]+=$,B[1]+=V,B[2]+=te,B[3]+=1}const[le,ue,ge]=ll($,V,te);if(ge<.08||ge>.94||ue<.14)continue;const I=Math.min(23,Math.floor(le*24)),ye=(.35+ue*1.65)*(1-Math.abs(ge-.5)*.85),J=o[I];J.w+=ye,J.r+=$*ye,J.g+=V*ye,J.b+=te*ye,J.cnt+=1}const f=o.map((q,Q)=>({binIdx:Q,w:q.w,rgb:q.w>0?[q.r/q.w,q.g/q.w,q.b/q.w]:null})).filter(q=>q.w>0&&q.rgb).sort((q,Q)=>Q.w-q.w),m=((X=f[0])==null?void 0:X.rgb)||[a/Math.max(1,u),l/Math.max(1,u),c/Math.max(1,u)],v=f.find(q=>Math.min(Math.abs(q.binIdx-f[0].binIdx),24-Math.abs(q.binIdx-f[0].binIdx))>=3)||f[1]||f[0],p=(v==null?void 0:v.rgb)||m,[g,_]=ll(...m),[x,y]=ll(...p),T=Zr(g,Math.min(.46,Math.max(.18,_*.62)),.115),A=Zr(g,Math.min(.42,Math.max(.16,_*.55)),.082),b=Zr(x,Math.min(.68,Math.max(.28,y*.78)),.72),L=Zr(g,Math.min(.62,Math.max(.24,_*.8)),.42),S=Zr(x,Math.min(.54,Math.max(.2,y*.68)),.78),M=Zr(g,Math.min(.5,Math.max(.2,_*.65)),.2),U=Zr(g,Math.min(.72,Math.max(.32,_*.85)),.34).map(q=>Number((q/255).toFixed(4))),H=h[3]>0?[h[0]/h[3],h[1]/h[3],h[2]/h[3]]:T,F=d[3]>0?[d[0]/d[3],d[1]/d[3],d[2]/d[3]]:A,[Y,D,G]=ll(...H),[N,ie,k]=ll(...F),se=Zr(Y,Math.min(.38,D*.65),Math.min(.145,Math.max(.085,G*.3))),_e=Zr(N,Math.min(.38,ie*.65),Math.min(.125,Math.max(.072,k*.26))),Me={source:"sampled",dominantHex:Tr(...m),secondaryHex:Tr(...p),accentHex:Tr(...b),pageLeftHex:Tr(...T),pageRightHex:Tr(...A),edgeRightTopHex:Tr(...se),edgeRightBotHex:Tr(..._e),gridRgba:`rgba(${b[0]}, ${b[1]}, ${b[2]}, 0.12)`,swatches:[Tr(...M),Tr(...L),Tr(...m),Tr(...S)],glowRgb:U};return cd.set(r,Me),Me}function XT(r,e=[]){let t;if(typeof Intl<"u"&&typeof Intl.Segmenter=="function"){const o=new Intl.Segmenter("th",{granularity:"word"});t=Array.from(o.segment(r),a=>a.segment)}else t=r.split(/(\s+)/).filter(Boolean);const n=[];for(const o of e){if(!o)continue;let a=r.indexOf(o);for(;a>=0;)n.push([a,a+o.length]),a=r.indexOf(o,a+o.length)}if(!n.length)return t;const i=[];let s=0;for(const o of t)n.some(([l,c])=>s>l&&s<c)&&i.length?i[i.length-1]+=o:i.push(o),s+=o.length;return i}function YT(r,e,t){const n=[];let i="";for(const s of e){if(s===`
`){n.push(i.trim()),i="";continue}const o=i+s;i&&r.measureText(o.trimEnd()).width>t?(n.push(i.trim()),i=s.trimStart()):i=o}return i.trim()&&n.push(i.trim()),n}function $T(r,e,t){const n=String(e.text||"").trim(),i=XT(n,e.keepTogether||[]),s=Math.round(e.padPx??30),o=Math.round(e.padPx??30),a=t.x1-t.x0,l=a-s*2,c=t.y1-t.y0-o*2,u=e.lineHeight??1.5;let h=Math.round(e.fontPx||32);const d=Math.round(e.minFontPx||18);let f=[],m=0;for(r.save();r.font=`400 ${h}px "IBM Plex Sans Thai", sans-serif`,f=YT(r,i,l),m=Math.max(0,...f.map(x=>r.measureText(x).width)),!(f.length*h*u<=c||h<=d);)h-=1;const v=h*u,p=f.length*v,g={x:t.x0,y:t.y0,w:a,h:Math.round(p+o*2)};r.fillStyle="rgba(5, 7, 12, 0.84)",r.fillRect(g.x,g.y,g.w,g.h),r.strokeStyle="rgba(255, 255, 255, 0.16)",r.lineWidth=1,r.strokeRect(g.x+.5,g.y+.5,g.w-1,g.h-1),r.fillStyle="#eef2f7",r.textAlign="left",r.textBaseline="middle",f.forEach((x,y)=>{r.fillText(x,t.x0+s,t.y0+o+v*(y+.5))}),r.restore();const _=p>c||m>l+.5||g.y+g.h>t.y1;return{text:n,fontPx:h,lineHeightPx:Number(v.toFixed(2)),lines:f,lineCount:f.length,widestPx:Number(m.toFixed(2)),maxTextW:l,plate:g,textBox:{x:t.x0+s,y:t.y0+o,w:l,h:Number(p.toFixed(2))},region:t,fg:"#eef2f7",overflow:_}}function w0(r,e,t,n,i=.55){const s=e.naturalWidth,o=e.naturalHeight,a=Math.max(t/s,n/o)*1.12,l=s*a,c=o*a,u=(t-l)*.5,h=(n-c)*.5,d=document.createElement("canvas");d.width=48,d.height=30;const f=document.createElement("canvas");f.width=192,f.height=120;const m=f.getContext("2d");m.imageSmoothingEnabled=!0,m.imageSmoothingQuality="high",m.drawImage(e,u*(192/t),h*(120/n),l*(192/t),c*(120/n));const v=d.getContext("2d");v.imageSmoothingEnabled=!0,v.imageSmoothingQuality="high",v.drawImage(f,0,0,48,30),r.save(),r.imageSmoothingEnabled=!0,r.imageSmoothingQuality="high",r.globalAlpha=i,r.drawImage(d,0,0,t,n),r.globalAlpha=1,r.fillStyle="rgba(6, 8, 14, 0.42)",r.fillRect(0,0,t,n),r.restore()}function Ro(r,e,t=null,n={}){if(!r||!e)return{mode:"fallback"};if(!t||!t.naturalWidth||!t.naturalHeight)return Sp(r,e,n),{mode:"fallback",url:e.image||null,sourceW:0,sourceH:0};const i=1600,s=1e3;r.width!==i&&(r.width=i),r.height!==s&&(r.height=s);const o=r.getContext("2d"),a=Zv(t,e.category),l=t.naturalWidth,c=t.naturalHeight,u=l<c;o.save(),o.imageSmoothingEnabled=!0,o.imageSmoothingQuality="high";let h=0,d=0,f=0,m=0,v=0,p=0,g=l,_=c,x=0,y=null,T=null;if(u){o.fillStyle=a.pageLeftHex,o.fillRect(0,0,i*.5,s);const S=o.createLinearGradient(i*.5,0,i,s);S.addColorStop(0,a.pageRightHex),S.addColorStop(1,a.pageLeftHex),o.fillStyle=S,o.fillRect(i*.5,0,i*.5,s);const M=o.createRadialGradient(i*.25,s*.52,40,i*.25,s*.52,520);M.addColorStop(0,"rgba(255, 255, 255, 0.055)"),M.addColorStop(1,"rgba(0, 0, 0, 0.22)"),o.fillStyle=M,o.fillRect(0,0,i*.5,s),n.coverBackdrop&&w0(o,t,i,s),o.strokeStyle=a.gridRgba,o.lineWidth=1;for(let X=880;X<=i-80;X+=80)o.beginPath(),o.moveTo(X,148),o.lineTo(X,s-84),o.stroke();for(let X=148;X<=s-84;X+=80)o.beginPath(),o.moveTo(880,X),o.lineTo(i-80,X),o.stroke();const R=o.createLinearGradient(748,0,800,0);R.addColorStop(0,"rgba(0, 0, 0, 0)"),R.addColorStop(1,"rgba(0, 0, 0, 0.34)"),o.fillStyle=R,o.fillRect(748,32,52,s-64);const U=o.createLinearGradient(800,0,856,0);U.addColorStop(0,"rgba(0, 0, 0, 0.38)"),U.addColorStop(.45,"rgba(0, 0, 0, 0.12)"),U.addColorStop(1,"rgba(0, 0, 0, 0)"),o.fillStyle=U,o.fillRect(800,32,56,s-64),o.fillStyle="rgba(255, 255, 255, 0.14)",o.fillRect(799,100,2,s-132);const H=o.createPattern(Jl(),"repeat");H&&(o.fillStyle=H,o.fillRect(0,0,i,s));const F=116,D=944-F,N=Math.min(668/l,D/c);f=l*N,m=c*N,h=(i*.5-f)*.5,d=F+(D-m)*.5,o.textBaseline="middle",o.textAlign="left",o.fillStyle=a.accentHex,o.font='500 22px "JetBrains Mono", monospace',o.fillText(`${e.category} — ${e.index}`,880,184),o.strokeStyle="rgba(255, 255, 255, 0.16)",o.lineWidth=1,o.beginPath(),o.moveTo(880,214),o.lineTo(i-80,214),o.stroke();const ie=880,k=248,se=46,_e=14,Me=12;if(a.swatches.forEach((X,q)=>{const Q=ie+q*(se+Me);o.fillStyle=X,o.fillRect(Q,k,se,_e),o.strokeStyle="rgba(255, 255, 255, 0.28)",o.lineWidth=1,o.strokeRect(Q+.5,k+.5,se-1,_e-1)}),n.synopsis&&n.synopsis.text)T=$T(o,n.synopsis,{x0:880,x1:i-80,y0:284,y1:s-52});else{o.save(),o.font='700 330px "Space Grotesk", sans-serif',o.textAlign="right",o.textBaseline="alphabetic",o.strokeStyle="rgba(255, 255, 255, 0.22)",o.lineWidth=2.4;const X=o.measureText(e.index).width,q=i-92;o.strokeText(e.index,q,s-116),x=Math.round(q-X-(h+f)),o.restore()}}else{const S=o.createLinearGradient(0,0,i,s);S.addColorStop(0,a.pageLeftHex),S.addColorStop(.65,a.edgeRightTopHex),S.addColorStop(1,a.edgeRightBotHex),o.fillStyle=S,o.fillRect(0,0,i,s),n.coverBackdrop&&w0(o,t,i,s);const M=e.id==="manga-02",R=M?16/528:0,U=M?26/528:0,H=110,F=954,Y=F-H,D=1280,G=Math.round(c*R),N=Math.round(c*U);v=0,p=G,g=l,_=c-G-N;const ie=g/_;m=Y,f=m*ie,f>D&&(f=D,m=f/ie),h=48,d=H+(Y-m)*.5;const k=h+f,se=i-32,_e=o.createLinearGradient(k,H,se,F);_e.addColorStop(0,a.edgeRightTopHex),_e.addColorStop(1,a.edgeRightBotHex),o.fillStyle=_e,n.coverBackdrop&&(o.globalAlpha=.34),o.fillRect(k,100,se-k,s-132),o.globalAlpha=1,o.strokeStyle=a.gridRgba,o.lineWidth=1;for(let le=Math.ceil(k/64)*64;le<se-12;le+=64)o.beginPath(),o.moveTo(le,128),o.lineTo(le,s-56),o.stroke();for(let le=160;le<s-56;le+=80)o.beginPath(),o.moveTo(k+16,le),o.lineTo(se-16,le),o.stroke();const Me=o.createPattern(Jl(),"repeat");Me&&(o.fillStyle=Me,o.fillRect(k,32,se-k,s-64));const X=Math.round(k+34);a.swatches.forEach((le,ue)=>{const ge=154+ue*24;o.fillStyle=le,o.fillRect(X,ge,38,12),o.strokeStyle="rgba(255, 255, 255, 0.28)",o.lineWidth=1,o.strokeRect(X+.5,ge+.5,37,11)}),o.save(),o.font='700 144px "Space Grotesk", sans-serif',o.textAlign="right",o.textBaseline="alphabetic",o.strokeStyle="rgba(255, 255, 255, 0.28)",o.lineWidth=2.2;const q=o.measureText(e.index).width,Q=i-52;o.strokeText(e.index,Q,s-86),x=Math.round(Q-q-(h+f)),o.restore();const ee=i-64,$=s-132,V=c-l/(i/s),te=c-l/(ee/$);y={sourceW:l,sourceH:c,cropTopPx:G,cropBotPx:N,totalCroppedHeightPx:G+N,actualCropHeightPct:Number(((G+N)/c*100).toFixed(2)),actualCropAreaPct:Number(((G+N)/c*100).toFixed(2)),cardFillWidthPct:Number((f/i*100).toFixed(2)),cardFillHeightPct:Number((m/s*100).toFixed(2)),cardFillAreaPct:Number((f*m/(i*s)*100).toFixed(2)),innerFrameFillWidthPct:Number((f/ee*100).toFixed(2)),innerFrameFillAreaPct:Number((f*m/(ee*$)*100).toFixed(2)),extensionWidthPx:Number((se-k).toFixed(2)),extensionWidthPctOfInnerFrame:Number(((se-k)/ee*100).toFixed(2)),extensionWidthPctOfCard:Number(((se-k)/i*100).toFixed(2)),hypotheticalFullCard16x10CropHeightPct:Number((V/c*100).toFixed(2)),hypotheticalInnerFrameCropHeightPct:Number((te/c*100).toFixed(2))}}o.strokeStyle="rgba(255, 255, 255, 0.26)",o.lineWidth=1.6,o.strokeRect(32,32,i-64,s-64),o.strokeStyle="rgba(255, 255, 255, 0.12)",o.lineWidth=1,o.beginPath(),o.moveTo(68,100),o.lineTo(i-68,100),o.stroke(),o.fillStyle="rgba(255, 255, 255, 0.58)",o.font='400 22px "JetBrains Mono", monospace',o.textBaseline="alphabetic",o.textAlign="left",o.fillText("+",48,60),o.fillText("+",48,s-44),o.textAlign="right",o.fillText("+",i-48,60),o.fillText("+",i-48,s-44),u||(o.textBaseline="middle",o.textAlign="left",o.fillStyle=a.accentHex,o.font='500 22px "JetBrains Mono", monospace',o.fillText(`${e.category} — ${e.index}`,76,72)),o.textBaseline="middle",o.textAlign="right",o.fillStyle="rgba(255, 255, 255, 0.68)",o.font='400 20px "JetBrains Mono", monospace',o.fillText("TAN ARCHIVE / VOL.01",i-76,72),o.save(),o.shadowColor="rgba(0, 0, 0, 0.62)",o.shadowBlur=38,o.shadowOffsetX=0,o.shadowOffsetY=16,o.fillStyle="#07090d",o.fillRect(h,d,f,m),o.restore(),o.drawImage(t,v,p,g,_,h,d,f,m),o.strokeStyle="rgba(255, 255, 255, 0.24)",o.lineWidth=1.5,o.strokeRect(h-1,d-1,f+2,m+2),o.restore();const A=g/_,b=f/m,L=Math.abs(b-A)/A*100;return{mode:"real",layoutMode:u?"portrait-spread":"landscape-safe-fill",url:e.image||null,cardW:i,cardH:s,sourceW:l,sourceH:c,srcX:v,srcY:p,srcW:g,srcH:_,sourceAspect:Number(A.toFixed(5)),drawX:Number(h.toFixed(2)),drawY:Number(d.toFixed(2)),drawW:Number(f.toFixed(2)),drawH:Number(m.toFixed(2)),drawnAspect:Number(b.toFixed(5)),aspectErrorPct:Number(L.toFixed(4)),heightRatioPct:Number((m/s*100).toFixed(2)),indexGapPx:x,palette:a,cropInfo:y,synopsis:T}}function Jv(r,e,t=null,n={}){if(!r||!e)return{mode:"fallback"};if(!t||!t.naturalWidth||!t.naturalHeight)return VT(r,e,n),{mode:"fallback",url:e.image||null,sourceW:0,sourceH:0};const i=r.width||900,s=r.height||1200,o=r.getContext("2d");Wa("CHARACTER");const a=t.naturalWidth,l=t.naturalHeight,c=i/s,u=a/l,h=.525,d=.43;let f=0,m=0,v=a,p=l;u>c?(p=l,v=l*c,f=Math.max(0,Math.min(a-v,a*h-v*.5)),m=0):(v=a,p=a/c,f=0,m=Math.max(0,Math.min(l-p,l*d-p*.5))),o.save(),o.imageSmoothingEnabled=!0,o.imageSmoothingQuality="high",o.clearRect(0,0,i,s),o.drawImage(t,f,m,v,p,0,0,i,s);const g=o.createLinearGradient(0,0,0,s*.16);g.addColorStop(0,"rgba(6, 7, 14, 0.72)"),g.addColorStop(.65,"rgba(6, 7, 14, 0.28)"),g.addColorStop(1,"rgba(6, 7, 14, 0)"),o.fillStyle=g,o.fillRect(0,0,i,s*.18);const _=o.createLinearGradient(0,s*.84,0,s);_.addColorStop(0,"rgba(6, 7, 14, 0)"),_.addColorStop(1,"rgba(6, 7, 14, 0.52)"),o.fillStyle=_,o.fillRect(0,s*.82,i,s*.18),o.strokeStyle="rgba(255, 255, 255, 0.30)",o.lineWidth=1.6,o.strokeRect(24,24,i-48,s-48),o.fillStyle="rgba(255, 255, 255, 0.68)",o.font='400 22px "JetBrains Mono", monospace',o.textBaseline="alphabetic",o.textAlign="left",o.fillText("+",38,52),o.fillText("+",38,s-38),o.textAlign="right",o.fillText("+",i-38,52),o.fillText("+",i-38,s-38),o.textBaseline="middle",o.textAlign="left",o.fillStyle="#efeafc",o.font='500 21px "JetBrains Mono", monospace',o.fillText(`${e.category||"CHARACTER"} — ${e.index||"05"}`,58,72),o.textAlign="right",o.fillStyle="rgba(255, 255, 255, 0.74)",o.font='400 18px "JetBrains Mono", monospace',o.fillText("TAN ARCHIVE / VOL.01",i-58,72),o.restore();const x=v/p,y=Math.abs(x-c)/c*100;return{mode:"real",url:e.image||null,sourceW:a,sourceH:l,cropX:Number(f.toFixed(2)),cropY:Number(m.toFixed(2)),cropW:Number(v.toFixed(2)),cropH:Number(p.toFixed(2)),cropAspect:Number(x.toFixed(5)),canvasAspect:Number(c.toFixed(5)),aspectErrorPct:Number(y.toFixed(4)),focusX:h,focusY:d}}function qT(r,e,t={}){if(!r||!(e!=null&&e.length))return;const n=r.width||2048,i=r.height||512,s=r.getContext("2d"),o=e.length,a=n/o,l=!!t.hasRealImages,c=["#244266","#5e2c3e","#1a5661","#3e3168"];s.fillStyle="#0d1320",s.fillRect(0,0,n,i),e.forEach((u,h)=>{const d=Math.round(h*a),f=Math.ceil(a);s.fillStyle=c[h%c.length],s.fillRect(d,0,f,i),s.save(),s.globalAlpha=.96,s.filter=l?"brightness(1.18) contrast(1.08) saturate(1.18)":"brightness(1.95) contrast(1.22) saturate(1.45)",s.drawImage(u,0,0,u.width,u.height,d,0,f,i),s.restore();const m=s.createLinearGradient(d,0,d+f,i);m.addColorStop(0,"rgba(255, 255, 255, 0.14)"),m.addColorStop(.5,"rgba(255, 255, 255, 0.02)"),m.addColorStop(1,"rgba(0, 0, 0, 0.12)"),s.fillStyle=m,s.fillRect(d,0,f,i),s.strokeStyle="rgba(255, 255, 255, 0.34)",s.lineWidth=2,s.beginPath(),s.moveTo(d,0),s.lineTo(d,i),s.stroke()})}function Ga(r,e,t=1){const n=String(e.subCategory||e.category||"MANHWA").toUpperCase(),i=String(t).padStart(2,"0"),s=/[\u0E00-\u0E7F]/.test(e.title||"");Sp(r,{category:n,index:i,title:e.title||"",isThaiTitle:s},{showPendingLabel:!1});const o=1280,a=800,l=r.getContext("2d");l.save(),l.setTransform(r.width/o,0,0,r.height/a,0,0);let c=a-96;if(e.as_noted){const u=/[\u0E00-\u0E7F]/.test(e.as_noted);l.textAlign="left",l.textBaseline="alphabetic",l.fillStyle="rgba(244, 244, 240, 0.72)",l.font=u?'400 22px "IBM Plex Sans Thai", sans-serif':'400 20px "Space Grotesk", sans-serif',l.fillText(`As noted · ${e.as_noted}`,64,c,o-180),c+=32}e.platform&&(l.textAlign="left",l.textBaseline="alphabetic",l.fillStyle="rgba(184, 194, 208, 0.78)",l.font='500 18px "JetBrains Mono", monospace',l.fillText(String(e.platform).toUpperCase(),64,a-56)),l.restore()}function Qv(r,e,t=1,n=null){if(!r||!e)return{mode:"fallback"};if(!n||!n.naturalWidth||!n.naturalHeight)return Ga(r,e,t),{mode:"fallback",key:e.key||null,url:e.cover||null,sourceW:0,sourceH:0};const i=1600,s=1e3;r.width!==i&&(r.width=i),r.height!==s&&(r.height=s);const o=r.getContext("2d"),a=String(e.subCategory||e.category||"MANHWA").toUpperCase(),l=String(t).padStart(2,"0"),c=String(e.title||"").trim(),u=/[\u0E00-\u0E7F]/.test(c),h=Zv(n,a),d=n.naturalWidth,f=n.naturalHeight,m=d>f;o.save(),o.imageSmoothingEnabled=!0,o.imageSmoothingQuality="high";const v=m?1040:800;o.fillStyle=h.pageLeftHex,o.fillRect(0,0,v,s);const p=o.createLinearGradient(v,0,i,s);p.addColorStop(0,h.pageRightHex),p.addColorStop(1,h.pageLeftHex),o.fillStyle=p,o.fillRect(v,0,i-v,s);const g=o.createRadialGradient(v*.5,s*.52,40,v*.5,s*.52,520);g.addColorStop(0,"rgba(255, 255, 255, 0.055)"),g.addColorStop(1,"rgba(0, 0, 0, 0.22)"),o.fillStyle=g,o.fillRect(0,0,v,s);const _=v+76,x=i-76;o.strokeStyle=h.gridRgba,o.lineWidth=1;for(let q=_;q<=x;q+=80)o.beginPath(),o.moveTo(q,148),o.lineTo(q,s-84),o.stroke();for(let q=148;q<=s-84;q+=80)o.beginPath(),o.moveTo(_,q),o.lineTo(x,q),o.stroke();const y=o.createLinearGradient(v-48,0,v,0);y.addColorStop(0,"rgba(0, 0, 0, 0)"),y.addColorStop(1,"rgba(0, 0, 0, 0.32)"),o.fillStyle=y,o.fillRect(v-48,32,48,s-64);const T=o.createLinearGradient(v,0,v+52,0);T.addColorStop(0,"rgba(0, 0, 0, 0.36)"),T.addColorStop(.45,"rgba(0, 0, 0, 0.12)"),T.addColorStop(1,"rgba(0, 0, 0, 0)"),o.fillStyle=T,o.fillRect(v,32,52,s-64),o.fillStyle="rgba(255, 255, 255, 0.14)",o.fillRect(v-1,100,2,s-132);const A=o.createPattern(Jl(),"repeat");A&&(o.fillStyle=A,o.fillRect(0,0,i,s));const b=116,S=944-b,R=v-64*2,U=Math.min(R/d,S/f),H=d*U,F=f*U,Y=(v-H)*.5,D=b+(S-F)*.5;o.textBaseline="middle",o.textAlign="left",o.fillStyle=h.accentHex,o.font='500 22px "JetBrains Mono", monospace',o.fillText(`${a} — ${l}`,_,184),o.strokeStyle="rgba(255, 255, 255, 0.16)",o.lineWidth=1,o.beginPath(),o.moveTo(_,214),o.lineTo(x,214),o.stroke();const G=246,N=46,ie=14,k=12;if(h.swatches.forEach((q,Q)=>{const ee=_+Q*(N+k);o.fillStyle=q,o.fillRect(ee,G,N,ie),o.strokeStyle="rgba(255, 255, 255, 0.28)",o.lineWidth=1,o.strokeRect(ee+.5,G+.5,N-1,ie-1)}),e.cardLayout==="single-title"){const q=String(e.platform||a).toUpperCase();o.textAlign="left",o.textBaseline="top",o.fillStyle="#f4f4f0",o.font='600 34px "Space Grotesk", sans-serif',o.fillText(q,_,310,x-_),o.fillStyle="rgba(244, 244, 240, 0.72)",o.font='400 21px "JetBrains Mono", monospace',o.fillText(`Official series cover · ${q}`,_,362,x-_)}else if(c){const q=x-_,Q=u?'"IBM Plex Sans Thai", sans-serif':'"Space Grotesk", sans-serif',ee=u?"500":"700";let $=m?38:48;const V=26;let te=[c];for(let ge=$;ge>=V;ge-=2){o.font=`${ee} ${ge}px ${Q}`;const I=c.split(/\s+/);if(I.length===1){if(o.measureText(I[0]).width<=q||ge===V){te=[I[0]],$=ge;break}continue}const ye=[];let J=I[0],B=o.measureText(J).width>q;for(let be=1;be<I.length;be++){const Re=`${J} ${I[be]}`;o.measureText(Re).width<=q?J=Re:(ye.push(J),J=I[be],o.measureText(J).width>q&&(B=!0))}if(ye.push(J),!B&&ye.length<=4){te=ye,$=ge;break}}o.font=`${ee} ${$}px ${Q}`,o.fillStyle="#f4f4f0",o.textAlign="left",o.textBaseline="top";const le=Math.round($*1.22);let ue=304;for(const ge of te)o.fillText(ge,_,ue,q),ue+=le}o.save(),o.font=m?'700 220px "Space Grotesk", sans-serif':'700 290px "Space Grotesk", sans-serif',o.textAlign="right",o.textBaseline="alphabetic",o.strokeStyle="rgba(255, 255, 255, 0.22)",o.lineWidth=2.4,o.strokeText(l,i-88,s-104),o.restore(),o.strokeStyle="rgba(255, 255, 255, 0.26)",o.lineWidth=1.6,o.strokeRect(32,32,i-64,s-64),o.strokeStyle="rgba(255, 255, 255, 0.12)",o.lineWidth=1,o.beginPath(),o.moveTo(68,100),o.lineTo(i-68,100),o.stroke(),o.fillStyle="rgba(255, 255, 255, 0.58)",o.font='400 22px "JetBrains Mono", monospace',o.textBaseline="alphabetic",o.textAlign="left",o.fillText("+",48,60),o.fillText("+",48,s-44),o.textAlign="right",o.fillText("+",i-48,60),o.fillText("+",i-48,s-44),o.textBaseline="middle",o.textAlign="right",o.fillStyle="rgba(255, 255, 255, 0.68)",o.font='400 20px "JetBrains Mono", monospace',o.fillText("TAN ARCHIVE / VOL.01",i-76,72),o.save(),o.shadowColor="rgba(0, 0, 0, 0.62)",o.shadowBlur=38,o.shadowOffsetX=0,o.shadowOffsetY=16,o.fillStyle="#07090d",o.fillRect(Y,D,H,F),o.restore(),o.drawImage(n,0,0,d,f,Y,D,H,F),o.strokeStyle="rgba(255, 255, 255, 0.24)",o.lineWidth=1.5,o.strokeRect(Y-1,D-1,H+2,F+2),o.restore();const se=d/f,_e=H/F,Me=Math.abs(_e-se)/se*100,X={mode:"real",key:e.key||null,displayIndex:t,sourceW:d,sourceH:f,drawX:Number(Y.toFixed(2)),drawY:Number(D.toFixed(2)),drawW:Number(H.toFixed(2)),drawH:Number(F.toFixed(2)),textColLeft:_,imageRightEdge:Number((Y+H).toFixed(2)),textOverlapsImage:_<=Y+H,sourceAspect:Number(se.toFixed(5)),drawnAspect:Number(_e.toFixed(5)),aspectErrorPct:Number(Me.toFixed(4)),cropPct:0};return r.__coverMetrics=X,X}function jT(r,e,t=""){r.width!==1600&&(r.width=1600),r.height!==1e3&&(r.height=1e3);const s=1280,o=800,a=r.getContext("2d");a.save(),a.setTransform(1600/s,0,0,1e3/o,0,0);const l=a.createLinearGradient(0,0,s,o);l.addColorStop(0,"#0a1220"),l.addColorStop(.55,"#070c17"),l.addColorStop(1,"#04060b"),a.fillStyle=l,a.fillRect(0,0,s,o),a.strokeStyle="rgba(104, 190, 255, 0.08)",a.lineWidth=1;for(let c=160;c<s;c+=160)a.beginPath(),a.moveTo(c,28),a.lineTo(c,o-28),a.stroke();for(let c=160;c<o;c+=160)a.beginPath(),a.moveTo(28,c),a.lineTo(s-28,c),a.stroke();a.strokeStyle="rgba(104, 190, 255, 0.28)",a.lineWidth=1.5,a.strokeRect(26,26,s-52,o-52),a.fillStyle="rgba(104, 190, 255, 0.72)",a.font='500 20px "JetBrains Mono", monospace',a.textAlign="left",a.textBaseline="middle",a.fillText("END OF SET",64,74),a.textAlign="right",a.fillStyle="rgba(255, 255, 255, 0.5)",a.fillText("TAN ARCHIVE / VOL.01",s-64,74),a.textAlign="left",a.fillStyle="#f4f4f0",a.font='700 84px "Space Grotesk", sans-serif',a.fillText(`END OF ${String(e||"").toUpperCase()}`,64,o*.48,s-128),t&&(a.fillStyle="rgba(194, 204, 217, 0.85)",a.font='400 24px "JetBrains Mono", monospace',a.fillText(t,64,o*.62,s-128)),a.fillStyle="rgba(104, 190, 255, 0.65)",a.fillRect(64,o*.68,72,2),a.restore()}function wf(r,e=1440){const n=(Number(e)||1440)<=640;return r==="anime"?{kind:"anime",text:"ANIME",lines:["ANIME"],isCompact:n,canvasW:1600,canvasH:640,maxWidthFrac:.86,maxHeightFrac:.74,lineHeightRatio:1,worldWidthFrac:n?.86:.76,fontWeight:700,fontFamily:'"Space Grotesk", sans-serif'}:{kind:"books",text:"BOOK & MANGA",lines:n?["BOOK &","MANGA"]:["BOOK & MANGA"],isCompact:n,canvasW:n?1200:2048,canvasH:n?900:512,maxWidthFrac:n?.9:.92,maxHeightFrac:n?.8:.78,lineHeightRatio:1.06,worldWidthFrac:.86,fontWeight:700,fontFamily:'"Space Grotesk", sans-serif'}}function e_(r,e){r.save(),r.textAlign="center",r.textBaseline="middle",r.font=`${e.fontWeight} 200px ${e.fontFamily}`;let n=1;for(const L of e.lines){const S=r.measureText(L),M=(S.actualBoundingBoxLeft||0)+(S.actualBoundingBoxRight||0),R=Math.max(S.width||0,M);R>n&&(n=R)}const i=r.measureText("M"),s=i.actualBoundingBoxAscent>0?(i.actualBoundingBoxAscent+(i.actualBoundingBoxDescent||0))/200:.71,o=e.lines.length,a=e.canvasW*e.maxWidthFrac,l=e.canvasH*e.maxHeightFrac,c=a/n*200,u=s+Math.max(0,o-1)*e.lineHeightRatio,h=l/Math.max(.5,u),d=Math.max(24,Math.floor(Math.min(c,h)));r.font=`${e.fontWeight} ${d}px ${e.fontFamily}`;const f=r.measureText("M"),m=f.actualBoundingBoxAscent>0?f.actualBoundingBoxAscent+(f.actualBoundingBoxDescent||0):d*s,v=d*e.lineHeightRatio,g=e.canvasH*.51-(o-1)*v*.5,_=e.lines.map((L,S)=>g+S*v);let x=e.canvasW,y=0,T=e.canvasH,A=0;const b=e.canvasW*.5;return e.lines.forEach((L,S)=>{const M=r.measureText(L),R=M.actualBoundingBoxLeft>0?M.actualBoundingBoxLeft:M.width*.5,U=M.actualBoundingBoxRight>0?M.actualBoundingBoxRight:M.width*.5,H=M.actualBoundingBoxAscent>0?M.actualBoundingBoxAscent:m*.5,F=M.actualBoundingBoxDescent>=0?M.actualBoundingBoxDescent:m*.5,Y=_[S];x=Math.min(x,b-R),y=Math.max(y,b+U),T=Math.min(T,Y-H),A=Math.max(A,Y+F)}),r.restore(),x=Math.max(0,x),y=Math.min(e.canvasW,y),T=Math.max(0,T),A=Math.min(e.canvasH,A),{kind:e.kind,text:e.text,lines:[...e.lines],isCompact:e.isCompact,canvasW:e.canvasW,canvasH:e.canvasH,worldWidthFrac:e.worldWidthFrac,fontPxCanvas:d,capHeightCanvas:m,squeeze:1,lineYs:_,glyphBoundsPx:{x0:x,y0:T,x1:y,y1:A,w:Math.max(1,y-x),h:Math.max(1,A-T)},glyphBoundsNorm:{u0:x/e.canvasW,u1:y/e.canvasW,v0:T/e.canvasH,v1:A/e.canvasH}}}function T0(r,e){r.width=e.canvasW,r.height=e.canvasH;const t=r.getContext("2d");t.clearRect(0,0,e.canvasW,e.canvasH);const n=e_(t,e);return t.save(),t.textAlign="center",t.textBaseline="middle",t.font=`${e.fontWeight} ${n.fontPxCanvas}px ${e.fontFamily}`,t.fillStyle="#ff0000",e.lines.forEach((i,s)=>{t.fillText(i,e.canvasW*.5,n.lineYs[s])}),t.globalCompositeOperation="lighter",t.strokeStyle="#00ff00",t.lineWidth=Math.max(5,Math.round(n.fontPxCanvas*.022)),t.lineJoin="round",e.lines.forEach((i,s)=>{t.strokeText(i,e.canvasW*.5,n.lineYs[s])}),t.globalCompositeOperation="source-over",t.restore(),n}function Eu(r,e,t,n){const i=wf(e,t);r.width=i.canvasW,r.height=i.canvasH;const s=r.getContext("2d"),o=e_(s,i);s.save(),s.clearRect(0,0,i.canvasW,i.canvasH),s.fillStyle="#050505",s.fillRect(0,0,i.canvasW,i.canvasH);const a=s.createRadialGradient(i.canvasW*.5,i.canvasH*.5,i.canvasH*.08,i.canvasW*.5,i.canvasH*.5,i.canvasW*.55);if(e==="anime"?(a.addColorStop(0,"rgba(104, 152, 236, 0.22)"),a.addColorStop(1,"rgba(5, 7, 13, 0)")):(a.addColorStop(0,"rgba(90, 135, 195, 0.18)"),a.addColorStop(1,"rgba(5, 5, 5, 0)")),s.fillStyle=a,s.fillRect(0,0,i.canvasW,i.canvasH),s.textAlign="center",s.textBaseline="middle",s.font=`${i.fontWeight} ${o.fontPxCanvas}px ${i.fontFamily}`,s.fillStyle=e==="anime"?"#1c2b48":"#182433",i.lines.forEach((l,c)=>{s.fillText(l,i.canvasW*.5,o.lineYs[c])}),n&&n.naturalWidth>0&&n.naturalHeight>0){const l=document.createElement("canvas");l.width=i.canvasW,l.height=i.canvasH;const c=l.getContext("2d");c.textAlign="center",c.textBaseline="middle",c.font=`${i.fontWeight} ${o.fontPxCanvas}px ${i.fontFamily}`,c.fillStyle="#ffffff",i.lines.forEach((p,g)=>{c.fillText(p,i.canvasW*.5,o.lineYs[g])}),c.globalCompositeOperation="source-in";const u=n.naturalWidth/n.naturalHeight,h=i.canvasW/i.canvasH;let d=i.canvasW,f=i.canvasH,m=0,v=0;u>h?(d=i.canvasH*u,m=(i.canvasW-d)*.5):(f=i.canvasW/u,v=(i.canvasH-f)*.5),c.drawImage(n,m,v,d,f),s.drawImage(l,0,0)}return s.strokeStyle="rgba(255, 255, 255, 0.30)",s.lineWidth=Math.max(2,Math.round(o.fontPxCanvas*.012)),s.lineJoin="round",i.lines.forEach((l,c)=>{s.strokeText(l,i.canvasW*.5,o.lineYs[c])}),s.restore(),o}const E0=[{index:"02",title:"Violet Evergarden",rgb:"112, 168, 214"},{index:"03",title:"Oshi no ko",rgb:"214, 112, 168"},{index:"04",title:"Cosmic princess kaguya",rgb:"168, 132, 236"},{index:"05",title:"The tunnel to summer",rgb:"98, 190, 220"}];class KT{constructor(e,t,n={}){this.canvas=e,this.data=t,this.disposed=!1,this.isTouchDevice=!!n.isTouchDevice||window.matchMedia("(pointer: coarse)").matches||window.innerWidth<=768,this.isMobile=window.innerWidth<=768,this.showDevLabels=!!n.showDevLabels,this.showMaskDebug=!!n.showMaskDebug,this.ambientMotion=!0,this.animeWaterMask={w1:[0,282,202,500],w2:[0,358,318,500],featherPx:12,edgeMarginPx:5,xHardStopStart:296,xHardStopEnd:318},this.animeMotionState={k:0,shimmerOn:!1},this.state={dive:0,bgDark:0,heroIntro:1,heroGlint:0,heroVariant:"",disableDiveWarp:!1,collectionProgress:0,collectionVisible:0,collectionDissolve:0,collectionBridgeVis:0,worksVisible:0,worksScrollPos:0,worksClipScreenX:.675,worksClipLeftScreenX:.045,workIndex:0,workSwap:0,workSwapFrom:0,workSwapTo:0,markVisible:0,markProgress:0,endingBackdropVis:0,scrollNorm:0,freezeTime:!1,wordLinkEnabled:!1,wordLinkSeg:"none",wordLinkP:0},this.tier=this.isMobile||this.isTouchDevice?"mobile":"full",this.tierHistory=[{tier:this.tier,atMs:0,reason:"init"}],this.lowFpsStartMs=null,this.tierGraceUntilMs=performance.now()+2600,this.pointer={x:0,y:0,tx:0,ty:0},this.onPointerUpdate=typeof n.onPointerUpdate=="function"?n.onPointerUpdate:null,this.clock=new Gv,this.fpsSamples=[],this.lastFrameTime=performance.now(),this.initRenderer(),this.initScene(),this.initComposer(),this.applyPerformanceTier(this.tier,"init"),this.bindEvents(),this.handleResize(),this.animate()}getDprCap(){return this.isMobile||this.isTouchDevice?1.5:2}initRenderer(){this.renderer=new kT({canvas:this.canvas,antialias:!0,alpha:!1,powerPreference:"high-performance"}),this.renderer.setPixelRatio(Math.min(window.devicePixelRatio||1,this.getDprCap())),this.renderer.toneMapping=ap,this.renderer.toneMappingExposure=1.08,this.renderer.outputColorSpace=yn;const e=new LT,t=new ur({color:724498,side:Zn}),n=new ur({color:1975596,side:Zn}),i=new ur({color:new pt(2942648).multiplyScalar(2.4),side:Zn}),s=new ur({color:new pt(5231359).multiplyScalar(2.2),side:Zn}),o=new ur({color:new pt(16758892).multiplyScalar(2.1),side:Zn}),a=new ur({color:new pt(10913279).multiplyScalar(2),side:Zn}),l=new ur({color:new pt(16777215).multiplyScalar(3.2),side:Zn}),c=new St(new wn(5.5,9),t);c.position.set(-5.2,.4,1.8),c.rotation.y=Math.PI*.42,e.add(c);const u=new St(new wn(5,8.5),t);u.position.set(5.4,-.3,1.4),u.rotation.y=-Math.PI*.42,e.add(u);const h=new St(new wn(10,4.5),n);h.position.set(0,-4.6,.5),h.rotation.x=-Math.PI*.45,e.add(h);const d=new St(new wn(1.1,7.5),i);d.position.set(-4.2,1,-2.6),d.rotation.y=Math.PI*.25,e.add(d);const f=new St(new wn(1,7.2),s);f.position.set(3.8,1.4,-3.2),f.rotation.y=-Math.PI*.22,e.add(f);const m=new St(new wn(.95,6.8),o);m.position.set(4.5,-1.2,3.2),m.rotation.y=-Math.PI*.65,e.add(m);const v=new St(new wn(1.1,6.5),a);v.position.set(-3.9,2.2,3.4),v.rotation.y=Math.PI*.68,e.add(v);const p=new St(new wn(1.8,7),l);p.position.set(1.6,4.6,3.8),p.rotation.x=Math.PI*.28,e.add(p);const g=new Sf(this.renderer);g.compileEquirectangularShader(),this.envRT=g.fromScene(e,.025),g.dispose(),e.dispose()}initComposer(){const e=Math.max(1,window.innerWidth),t=Math.max(1,window.innerHeight);this.composer=new UT(this.renderer),this.composer.setPixelRatio(Math.min(window.devicePixelRatio||1,this.getDprCap())),this.composer.setSize(e,t),this.renderPass=new BT(this.scene,this.camera),this.composer.addPass(this.renderPass),this.bloomPass=new za(new vt(e,t),.24,.55,.96),this.composer.addPass(this.bloomPass),this.divePass=new Kv({uniforms:{tDiffuse:{value:null},uTime:{value:0},uDive:{value:0},uIntensity:{value:1}},vertexShader:`
        varying vec2 vUv;
        void main() {
          vUv = uv;
          gl_Position = projectionMatrix * modelViewMatrix * vec4(position, 1.0);
        }
      `,fragmentShader:`
        uniform sampler2D tDiffuse;
        uniform float uTime;
        uniform float uDive;
        uniform float uIntensity;
        varying vec2 vUv;

        void main() {
          float diveWave = sin(clamp(uDive, 0.0, 1.0) * 3.14159265) * uIntensity;

          if (diveWave < 0.002) {
            gl_FragColor = texture2D(tDiffuse, vUv);
            return;
          }

          vec2 centered = vUv - 0.5;
          float dist = length(centered);

          // Liquid tunnel warp during Scene 2 dive
          float swirl = sin(dist * 11.0 - uTime * 3.5 - uDive * 9.0) * 0.045 * diveWave;
          float liquidX = sin(vUv.y * 14.0 + uDive * 10.0) * 0.028 * diveWave;
          float liquidY = cos(vUv.x * 12.0 - uDive * 8.0) * 0.024 * diveWave;
          vec2 warpedUv = vUv + centered * (dist * 0.42 * diveWave) + vec2(liquidX + swirl, liquidY - swirl);

          // RGB chromatic split
          vec2 rgbOffset = normalize(centered + vec2(0.0001)) * (0.032 * diveWave * (0.35 + dist));
          float r = texture2D(tDiffuse, clamp(warpedUv + rgbOffset, 0.001, 0.999)).r;
          float g = texture2D(tDiffuse, clamp(warpedUv, 0.001, 0.999)).g;
          float b = texture2D(tDiffuse, clamp(warpedUv - rgbOffset, 0.001, 0.999)).b;

          vec3 col = vec3(r, g, b);
          float prismHalo = smoothstep(0.15, 0.85, diveWave) * smoothstep(0.8, 0.1, dist) * 0.14;
          col += vec3(0.22, 0.85, 0.65) * prismHalo * sin(uDive * 6.28 + dist * 6.0);

          gl_FragColor = vec4(col, 1.0);
        }
      `}),this.composer.addPass(this.divePass),this.outputPass=new zT,this.composer.addPass(this.outputPass)}initScene(){this.scene=new Ov,this.scene.environment=this.envRT.texture,this.lightBg=new pt("#f4f4f0"),this.darkBg=new pt("#050505"),this.currentBg=this.lightBg.clone(),this.scene.background=this.currentBg,this.camera=new Qi(42,window.innerWidth/window.innerHeight,.1,100),this.camera.position.set(0,0,7.2);const e=new $M(16777215,.72);this.scene.add(e),this.keyLight=new YM(16777215,2.8),this.keyLight.position.set(4.2,6.4,5.8),this.scene.add(this.keyLight),this.glintLight=new yl(16777215,0,14),this.glintLight.position.set(-2.2,1.8,4.2),this.scene.add(this.glintLight);const t=new yl(11467752,5.5,15);t.position.set(-3.6,2.2,3.2),this.scene.add(t);const n=new yl(16768184,4.8,15);n.position.set(3.4,-2.4,2.8),this.scene.add(n);const i=new yl(14272511,4.6,15);i.position.set(.8,4,-2.4),this.scene.add(i),this.createHeroBackdropAndShadow(),this.createDarkPerspectiveGrid(),this.createStarCrosses(),this.createHeroRibbon(),this.createWorksPlane(),this.createCollectionMesh(),this.createEndingBackdrop(),this.createMonogramT()}createDarkPerspectiveGrid(){this.darkGridGroup=new ns,this.darkGridGroup.visible=!1;const e=t=>new sn({transparent:!0,depthWrite:!1,side:Zn,uniforms:{uOpacity:{value:0},uScroll:{value:0},uTime:{value:0},uNavyMix:{value:0},uIsCeiling:{value:t?1:0}},vertexShader:`
          varying vec2 vUv;
          varying float vDepth;
          void main() {
            vUv = uv;
            vec4 mvPos = modelViewMatrix * vec4(position, 1.0);
            vDepth = -mvPos.z;
            gl_Position = projectionMatrix * mvPos;
          }
        `,fragmentShader:`
          uniform float uOpacity;
          uniform float uScroll;
          uniform float uTime;
          uniform float uNavyMix;
          uniform float uIsCeiling;
          varying vec2 vUv;
          varying float vDepth;

          void main() {
            // World-proportioned repeating grid receding into depth + gentle scroll motion
            vec2 coord = vec2(vUv.x * 22.0, vUv.y * 18.0 + uScroll * 6.5);
            vec2 fw = max(fwidth(coord), vec2(0.0005));
            vec2 gridDist = abs(fract(coord - 0.5) - 0.5) / fw;
            float line = 1.0 - min(min(gridDist.x, gridDist.y), 1.0);

            // Crisp architectural + marks at grid intersections
            vec2 cellLocal = abs(fract(coord) - 0.5);
            float crossX = step(cellLocal.x, 0.085) * (1.0 - smoothstep(0.0, fw.y * 1.4, cellLocal.y));
            float crossY = step(cellLocal.y, 0.085) * (1.0 - smoothstep(0.0, fw.x * 1.4, cellLocal.x));
            float crossMark = max(crossX, crossY) * 0.55;

            // Smooth perspective horizon & lateral vignette fade (no harsh plane edges)
            float edgeX = smoothstep(0.0, 0.16, vUv.x) * smoothstep(1.0, 0.84, vUv.x);
            float edgeY = smoothstep(0.02, 0.22, vUv.y) * smoothstep(1.0, 0.34, vUv.y);
            float depthFade = smoothstep(26.0, 4.5, vDepth);
            float mask = edgeX * edgeY * depthFade;

            float baseWeight = uIsCeiling > 0.5 ? 0.58 : 1.0;
            float alpha = (line * 0.24 + crossMark * 0.34) * mask * uOpacity * baseWeight;
            if (alpha < 0.004) discard;

            // Subtle architectural cool grey in Scenes 3–5 -> cyan-blue tint in Ending (Scene 6)
            vec3 neutralLine = vec3(0.28, 0.33, 0.40);
            vec3 navyLine = vec3(0.14, 0.44, 0.78);
            vec3 col = mix(neutralLine, navyLine, clamp(uNavyMix, 0.0, 1.0));
            gl_FragColor = vec4(col, clamp(alpha, 0.0, 0.44));
          }
        `});this.darkGridFloorMat=e(!1),this.darkGridFloor=new St(new wn(40,32,1,1),this.darkGridFloorMat),this.darkGridFloor.position.set(0,-2.55,-7.8),this.darkGridFloor.rotation.x=-Math.PI*.455,this.darkGridFloor.renderOrder=-1,this.darkGridCeilMat=e(!0),this.darkGridCeil=new St(new wn(40,26,1,1),this.darkGridCeilMat),this.darkGridCeil.position.set(0,3.05,-11.2),this.darkGridCeil.rotation.x=Math.PI*.36,this.darkGridCeil.renderOrder=-1,this.darkGridGroup.add(this.darkGridFloor,this.darkGridCeil),this.scene.add(this.darkGridGroup)}createStarCrosses(){const e=[[-4.6,2.48,-2.5],[-3.25,2.66,-3.2],[-1.75,2.4,-2.8],[-.15,2.62,-3.4],[1.35,2.42,-2.7],[2.85,2.64,-3.1],[4.25,2.45,-2.6],[5.1,2.28,-2.9],[-.95,-2.36,-2.8],[.35,-2.52,-3.3],[1.75,-2.32,-2.7],[3.1,-2.48,-3.2],[4.45,-2.28,-2.6],[-4.95,1.82,-3.1],[3.15,1.85,-3.4],[4.2,1.72,-3],[-3.85,1.98,-3.5],[1.85,1.95,-3.6]],t=e.length,n=new Float32Array(t*3),i=new Float32Array(t),s=new Float32Array(t);for(let l=0;l<t;l++)n[l*3]=e[l][0],n[l*3+1]=e[l][1],n[l*3+2]=e[l][2],i[l]=l*1.73+.4,s[l]=10.5+l%4*1.4;const o=new Gi;o.setAttribute("position",new rr(n,3)),o.setAttribute("aPhase",new rr(i,1)),o.setAttribute("aSize",new rr(s,1));const a=Math.min(window.devicePixelRatio||1,this.getDprCap());this.starCrossMat=new sn({transparent:!0,depthWrite:!1,uniforms:{uTime:{value:0},uOpacity:{value:0},uNavyMix:{value:0},uCollectionFade:{value:0},uDpr:{value:a}},vertexShader:`
        attribute float aPhase;
        attribute float aSize;
        uniform float uTime;
        uniform float uDpr;
        varying float vTwinkle;
        varying float vPosY;
        void main() {
          vec3 pos = position;
          // Gentle organic micro-drift (stays safely inside peripheral zone)
          pos.x += sin(uTime * 0.28 + aPhase) * 0.08;
          pos.y += cos(uTime * 0.22 + aPhase * 1.3) * 0.06;
          vPosY = pos.y;
          vTwinkle = 0.34 + 0.66 * (0.5 + 0.5 * sin(uTime * 0.85 + aPhase * 2.1));
          vec4 mvPos = modelViewMatrix * vec4(pos, 1.0);
          gl_Position = projectionMatrix * mvPos;
          gl_PointSize = aSize * uDpr * (0.88 + 0.18 * vTwinkle);
        }
      `,fragmentShader:`
        uniform float uOpacity;
        uniform float uNavyMix;
        uniform float uCollectionFade;
        varying float vTwinkle;
        varying float vPosY;
        void main() {
          // E-7: Keep zero scattered crosses over COLLECTION letters during Scene 3 & dissolve into Works wall
          float colSafe = mix(1.0, step(vPosY, -2.05), clamp(uCollectionFade, 0.0, 1.0));
          vec2 p = abs(gl_PointCoord - 0.5);
          // Minimal crisp 4-point "+" cross
          float armH = smoothstep(0.11, 0.03, p.y) * smoothstep(0.46, 0.14, p.x);
          float armV = smoothstep(0.11, 0.03, p.x) * smoothstep(0.46, 0.14, p.y);
          float core = smoothstep(0.22, 0.0, length(p)) * 0.45;
          float shape = clamp(max(armH, armV) + core, 0.0, 1.0);
          float alpha = shape * vTwinkle * uOpacity * colSafe * 0.72;
          if (alpha < 0.01) discard;
          vec3 col = mix(vec3(0.74, 0.80, 0.90), vec3(0.42, 0.78, 1.00), clamp(uNavyMix, 0.0, 1.0));
          gl_FragColor = vec4(col, alpha);
        }
      `}),this.starCrossPoints=new OM(o,this.starCrossMat),this.starCrossPoints.renderOrder=0,this.starCrossPoints.visible=!1,this.starCrossCount=t,this.scene.add(this.starCrossPoints)}createHeroBackdropAndShadow(){this.heroBackdropMat=new sn({depthWrite:!1,uniforms:{uDark:{value:0},uPointer:{value:new vt(0,0)}},vertexShader:`
        varying vec2 vUv;
        void main() {
          vUv = uv;
          gl_Position = projectionMatrix * modelViewMatrix * vec4(position, 1.0);
        }
      `,fragmentShader:`
        uniform float uDark;
        uniform vec2 uPointer;
        varying vec2 vUv;

        void main() {
          vec2 p = vUv - 0.5;
          vec2 spotCenter = vec2(0.0, 0.03) + uPointer * 0.03;
          float dSpot = length((p - spotCenter) * vec2(1.15, 0.95));
          float dVig = length(p * vec2(1.25, 1.05));

          // Luminous off-white studio core + gentle soft-grey vignette to edges
          vec3 coreWhite = vec3(0.992, 0.992, 0.985);
          vec3 midTone = vec3(0.945, 0.945, 0.928);
          vec3 edgeTone = vec3(0.875, 0.875, 0.852);

          vec3 col = mix(coreWhite, midTone, smoothstep(0.05, 0.42, dSpot));
          col = mix(col, edgeTone, smoothstep(0.36, 0.82, dVig));

          // Ultra-subtle geometric studio light bands behind glass so refraction visibly bends them
          float ringDist = abs(length(p * vec2(1.6, 1.0)) - 0.255);
          float subtleRing = smoothstep(0.004, 0.0005, ringDist) * 0.045;
          float diagGlow = smoothstep(0.28, 0.0, abs(p.x * 0.72 + p.y * 0.45)) * 0.032;
          col -= vec3(subtleRing);
          col += vec3(0.015, 0.022, 0.024) * diagGlow;

          // Fade seamlessly into pure dark during Scene 2 dive
          vec3 darkCol = vec3(0.0196, 0.0196, 0.0196);
          col = mix(col, darkCol, clamp(uDark, 0.0, 1.0));
          gl_FragColor = vec4(col, 1.0);
        }
      `}),this.heroBackdrop=new St(new wn(24,15),this.heroBackdropMat),this.heroBackdrop.position.set(0,0,-4.4),this.scene.add(this.heroBackdrop);const e=document.createElement("canvas");e.width=512,e.height=512;const t=e.getContext("2d"),n=t.createRadialGradient(256,256,12,256,256,236);n.addColorStop(0,"rgba(14, 18, 22, 0.30)"),n.addColorStop(.32,"rgba(18, 24, 28, 0.17)"),n.addColorStop(.65,"rgba(22, 28, 32, 0.06)"),n.addColorStop(1,"rgba(22, 28, 32, 0.0)"),t.fillStyle=n,t.fillRect(0,0,512,512);const i=t.createRadialGradient(268,248,4,256,256,120);i.addColorStop(0,"rgba(72, 218, 188, 0.20)"),i.addColorStop(.55,"rgba(170, 146, 238, 0.08)"),i.addColorStop(1,"rgba(255, 255, 255, 0.0)"),t.fillStyle=i,t.fillRect(0,0,512,512);const s=new $i(e);s.needsUpdate=!0,this.contactShadowMat=new ur({map:s,transparent:!0,opacity:.96,depthWrite:!1}),this.contactShadow=new St(new wn(3.5,.96),this.contactShadowMat),this.contactShadow.position.set(.06,-2.32,-.55),this.scene.add(this.contactShadow)}createHeroRibbon(){this.heroGroup=new ns;const e=128,t=36,n=[],i=[],s=[],o=4.35,a=.68,l=.16;for(let u=0;u<=e;u++){const h=u/e,d=(.5-h)*o,f=Math.sin(h*Math.PI*1.65-.35)*.52,m=Math.cos(h*Math.PI*1.4)*.36,v=(h-.5)*Math.PI*1.45,p=Math.sin(Math.min(1,Math.min(h,1-h)/.045)*(Math.PI*.5)),_=a*(.68+.32*Math.sin(h*Math.PI))*(.18+.82*p)*.5,x=l*.5*(.72+.28*Math.sin(h*Math.PI))*Math.max(.02,p),y=Math.cos(v),T=Math.sin(v);for(let A=0;A<=t;A++){const b=A/t*Math.PI*2,L=Math.cos(b),S=Math.sin(b),M=Math.sign(L)*Math.pow(Math.abs(L),.72)*_,R=Math.sign(S)*Math.pow(Math.abs(S),.72)*x,U=M*y-R*T,H=M*T+R*y;n.push(f+U,d,m+H),i.push(A/t,h)}}for(let u=0;u<e;u++)for(let h=0;h<t;h++){const d=u*(t+1)+h,f=d+(t+1),m=f+1,v=d+1;s.push(d,v,f,f,v,m)}const c=new Gi;c.setAttribute("position",new ii(n,3)),c.setAttribute("uv",new ii(i,2)),c.setIndex(s),c.computeVertexNormals(),this.ribbonMaterial=new zM({color:new pt("#3b4a5e"),metalness:.05,roughness:.018,transmission:.84,thickness:1.65,ior:1.56,dispersion:5.5,iridescence:1,iridescenceIOR:1.65,iridescenceThicknessRange:[140,820],specularIntensity:1,specularColor:new pt("#ffffff"),clearcoat:1,clearcoatRoughness:.015,attenuationColor:new pt("#1c2a3e"),attenuationDistance:2.6,envMapIntensity:1.5,transparent:!1,opacity:1}),this.ribbonMesh=new St(c,this.ribbonMaterial),this.ribbonMesh.rotation.z=-.34,this.ribbonMesh.renderOrder=1,this.heroGroup.add(this.ribbonMesh),this.prismSheenMat=new sn({transparent:!0,depthWrite:!1,polygonOffset:!0,polygonOffsetFactor:-2,polygonOffsetUnits:-2,blending:Ao,uniforms:{uTime:{value:0},uOpacity:{value:.98},uGlint:{value:0},uPointer:{value:new vt(0,0)}},vertexShader:`
        varying vec3 vNormalW;
        varying vec3 vViewDirW;
        varying vec2 vUv;
        void main() {
          vUv = uv;
          vec3 displaced = position + normal * 0.003;
          vec4 worldPos = modelMatrix * vec4(displaced, 1.0);
          vNormalW = normalize(mat3(modelMatrix) * normal);
          vViewDirW = normalize(cameraPosition - worldPos.xyz);
          gl_Position = projectionMatrix * viewMatrix * worldPos;
        }
      `,fragmentShader:`
        uniform float uTime;
        uniform float uOpacity;
        uniform float uGlint;
        uniform vec2 uPointer;
        varying vec3 vNormalW;
        varying vec3 vViewDirW;
        varying vec2 vUv;

        // Vivid 6-hue dichroic holographic film spectrum in LINEAR space (calibrated for ACES OutputPass: rich saturated hues, zero pastel washout)
        vec3 holographicSpectrum(float t) {
          vec3 c0 = vec3(0.00, 0.86, 0.98); // electric cyan
          vec3 c1 = vec3(0.08, 0.24, 0.98); // royal cobalt blue
          vec3 c2 = vec3(0.78, 0.04, 0.94); // vivid violet-magenta
          vec3 c3 = vec3(0.98, 0.12, 0.30); // fiery coral-red
          vec3 c4 = vec3(0.99, 0.66, 0.02); // luminous gold-orange
          vec3 c5 = vec3(0.02, 0.88, 0.42); // electric emerald

          float f = fract(t) * 6.0;
          int idx = int(floor(f));
          float frac = smoothstep(0.0, 1.0, fract(f));
          vec3 srgb;
          if (idx == 0) srgb = mix(c0, c1, frac);
          else if (idx == 1) srgb = mix(c1, c2, frac);
          else if (idx == 2) srgb = mix(c2, c3, frac);
          else if (idx == 3) srgb = mix(c3, c4, frac);
          else if (idx == 4) srgb = mix(c4, c5, frac);
          else srgb = mix(c5, c0, frac);

          return pow(clamp(srgb, 0.0, 1.0), vec3(2.35)) * 0.92;
        }

        void main() {
          vec3 N = normalize(vNormalW);
          vec3 V = normalize(vViewDirW);
          float ndotv = clamp(abs(dot(N, V)), 0.0, 1.0);
          float grazing = 1.0 - ndotv;

          float theta = vUv.x * 6.2831853;
          float cosTheta = cos(theta);
          float sinTheta = sin(theta);
          float bevelEdge = smoothstep(0.42, 0.96, abs(cosTheta));
          float twistFold = smoothstep(0.15, 0.88, grazing);

          // Studio key & counter rim specular catchlights (stay pure crisp white!)
          vec3 L1 = normalize(vec3(0.55, 0.72, 0.46));
          vec3 L2 = normalize(vec3(-0.62, -0.38, 0.52));
          vec3 H1 = normalize(L1 + V);
          vec3 H2 = normalize(L2 + V);
          float specHalo = pow(max(dot(N, H1), 0.0), 12.0) * 0.42 + pow(max(dot(N, H2), 0.0), 14.0) * 0.34;
          float specCore = pow(max(dot(N, H1), 0.0), 52.0) + pow(max(dot(N, H2), 0.0), 64.0) * 0.80;

          // Flowing holographic thin-film interference phase across S-twist + view angle + mouse shift
          float flowWave = sin(vUv.y * 10.0 + cosTheta * 2.4 + uTime * 0.24) * 0.14;
          float normalFlow = dot(N, vec3(0.68, 0.52, -0.34)) * 0.52;
          float pointerShift = uPointer.x * 0.52 - uPointer.y * 0.40;
          float filmPhase = vUv.y * 2.45 + grazing * 1.28 + cosTheta * 0.44 + sinTheta * 0.24 + flowWave + normalFlow + pointerShift + uTime * 0.03;

          vec3 holoPrimary = holographicSpectrum(filmPhase);
          vec3 holoSecondary = holographicSpectrum(filmPhase + 0.24 + grazing * 0.34);

          // Organic liquid dichroic blend (translucent depth with vivid rainbow bands — never flat opaque paint)
          float sheenWave = 0.5 + 0.5 * sin(vUv.y * 15.0 - grazing * 6.5 + cosTheta * 3.2);
          vec3 col = mix(holoPrimary, holoSecondary, smoothstep(0.20, 0.82, sheenWave) * 0.44);

          // Optical dark-glass curvature modulation so ribbon reads as thick sculpted 3D prism
          float depthShade = mix(0.54, 1.18, smoothstep(0.04, 0.88, ndotv * 0.68 + specHalo * 0.85));
          col *= depthShade;

          // Crisp dark-glass refraction contour right at outermost bevel rim
          vec3 deepRim = vec3(0.010, 0.018, 0.045);
          col = mix(col, deepRim, smoothstep(0.86, 0.995, grazing) * 0.42);

          // Pure WHITE specular highlights & opening glint sweep
          col = mix(col, vec3(2.1), clamp(specCore * 0.98, 0.0, 1.0));
          float sweep = smoothstep(0.16, 0.0, abs(vUv.y - uGlint)) * smoothstep(0.0, 0.12, uGlint) * smoothstep(1.0, 0.88, uGlint);
          col = mix(col, vec3(2.2), sweep * 0.92);

          // Translucent holographic film alpha: smoked-glass refraction breathes through (~0.70 center -> ~0.92 folds/bevels)
          float bodyAlpha = (0.68 + 0.12 * sheenWave + 0.18 * twistFold + 0.14 * bevelEdge) * uOpacity;
          float alpha = clamp(bodyAlpha + specCore * 0.32 + sweep * 0.38, 0.0, 0.94);
          if (alpha < 0.008) discard;
          gl_FragColor = vec4(col, alpha);
        }
      `}),this.prismSheenMesh=new St(c,this.prismSheenMat),this.prismSheenMesh.rotation.z=-.34,this.prismSheenMesh.renderOrder=2,this.heroGroup.add(this.prismSheenMesh),this.scene.add(this.heroGroup)}createCollectionMesh(){const e=document.createElement("canvas");e.width=4096,e.height=1024;const t=e.getContext("2d");t.clearRect(0,0,e.width,e.height),t.textAlign="center",t.textBaseline="middle";const n=this.data.collection.word,i=[1024,3072];t.font='700 300px "Space Grotesk", sans-serif',i.forEach(h=>{t.fillStyle="#ffffff",t.fillText(n,h,320),t.fillStyle="rgba(255,255,255,0.28)",t.fillText(n,h,690),t.strokeStyle="rgba(255,255,255,0.72)",t.lineWidth=4.5,t.strokeText(n,h,690)}),this.collectionTexture=new $i(e),this.collectionTexture.wrapS=Ss,this.collectionTexture.wrapT=Or,this.collectionTexture.anisotropy=4,this.collectionTexture.needsUpdate=!0;const s=5.1,o=4.95,a=Math.PI*1.2,l=Math.PI-a/2,c=new vp(s,s,o,84,16,!0,l,a),u=c.attributes.uv;for(let h=0;h<u.count;h++)u.setX(h,1-u.getX(h));u.needsUpdate=!0,this.collectionMaterial=new sn({transparent:!0,depthWrite:!1,side:gi,uniforms:{uTex:{value:this.collectionTexture},uAtlasTex:{value:this.worksAtlasTexture},uOpacity:{value:0},uChroma:{value:.0045},uShiftX:{value:0},uTime:{value:0},uProgress:{value:0},uDissolve:{value:0}},vertexShader:`
        varying vec2 vUv;
        void main() {
          vUv = uv;
          gl_Position = projectionMatrix * modelViewMatrix * vec4(position, 1.0);
        }
      `,fragmentShader:`
        uniform sampler2D uTex;
        uniform sampler2D uAtlasTex;
        uniform float uOpacity;
        uniform float uChroma;
        uniform float uShiftX;
        uniform float uTime;
        uniform float uProgress;
        uniform float uDissolve;
        varying vec2 vUv;

        float hash21(vec2 p) {
          p = fract(p * vec2(123.34, 456.21));
          p += dot(p, p + 45.32);
          return fract(p.x * p.y);
        }

        void main() {
          float diss = clamp(uDissolve, 0.0, 1.0);

          // Procedural panel-tile dissolve at end of Scene 3 (word breaks into curved gallery tiles)
          vec2 cellId = floor(vec2(vUv.x * 34.0, vUv.y * 10.0));
          float cellRand = hash21(cellId);
          float cellWave = cellRand * 0.72 + abs(vUv.x - 0.5) * 0.28;
          float cellKeep = 1.0 - smoothstep(cellWave - 0.14, cellWave + 0.06, diss * 1.18);
          if (cellKeep < 0.01) discard;

          // Subtle horizontal dispersion shift during dissolve
          float driftX = (cellRand - 0.5) * 0.028 * diss * diss;
          vec2 uv = vec2(fract(vUv.x + uShiftX + driftX), vUv.y);
          float edge = abs(vUv.x - 0.5) * 2.0;
          float split = uChroma * (0.35 + edge * 1.45 + diss * 0.85);

          vec4 mR = texture2D(uTex, vec2(fract(uv.x + split), uv.y));
          vec4 mG = texture2D(uTex, uv);
          vec4 mB = texture2D(uTex, vec2(fract(uv.x - split), uv.y));

          float maskMax = max(max(mR.a, mG.a), mB.a);
          float curveShade = 1.0 - smoothstep(0.55, 1.0, edge) * 0.28;
          float alpha = maskMax * uOpacity * curveShade * cellKeep;
          if (alpha < 0.01) discard;

          // Sample the 4 typographic covers cleanly mapped to each COLLECTION text row (zero vertical clamp stretch!)
          vec2 atlasUv = vec2(
            fract(vUv.x * 2.2 - uTime * 0.028 - uProgress * 0.48),
            fract(vUv.y * 2.0)
          );
          vec3 coverR = texture2D(uAtlasTex, vec2(fract(atlasUv.x + split * 0.9), atlasUv.y)).rgb;
          vec3 coverG = texture2D(uAtlasTex, atlasUv).rgb;
          vec3 coverB = texture2D(uAtlasTex, vec2(fract(atlasUv.x - split * 0.9), atlasUv.y)).rgb;
          vec3 coverCol = vec3(coverR.r, coverG.g, coverB.b);

          // Keep unmistakable typographic cover art inside letters + crisp subtle RGB chromatic edge fringe
          vec3 letterFill = coverCol * 1.24 + vec3(0.05, 0.06, 0.08);
          vec3 chromaMask = vec3(mR.a, mG.a, mB.a);
          vec3 chromaFringe = abs(chromaMask - vec3(mG.a)) * vec3(0.95, 0.85, 1.10);

          // Crisp highlight flash along dissolving cell edges
          float dissolveEdge = smoothstep(0.10, 0.0, abs(cellWave - diss * 1.12)) * diss * 0.45;
          vec3 col = (letterFill * chromaMask + chromaFringe * 0.48 + vec3(dissolveEdge)) * curveShade;

          gl_FragColor = vec4(col, alpha);
        }
      `}),this.collectionMesh=new St(c,this.collectionMaterial),this.collectionMesh.position.set(0,.35,3.6),this.collectionMesh.renderOrder=4,this.collectionMesh.visible=!1,this.scene.add(this.collectionMesh)}createWorkCoverRecord(e){const t=document.createElement("canvas");t.width=1600,t.height=1e3;const n=Ro(t,e,null,{showPendingLabel:this.showDevLabels}),i=new $i(t);return i.colorSpace=yn,i.anisotropy=4,i.needsUpdate=!0,{canvas:t,texture:i,work:e,imageEl:null,metrics:n}}createCurvedPanelGeometry(e,t,n,i=24,s=14){const o=new wn(e,t,i,s),a=o.attributes.position;for(let l=0;l<a.count;l++){const u=a.getX(l)/n;a.setX(l,Math.sin(u)*n),a.setZ(l,(Math.cos(u)-1)*n)}return a.needsUpdate=!0,o.computeVertexNormals(),o}drawBgTitleCanvas(e,t){const n=e.getContext("2d"),i=e.width,s=e.height;n.clearRect(0,0,i,s);const o=t.isThaiTitle?t.title:t.title.toUpperCase();let a=t.isThaiTitle?268:252;const l=104,c=i-120;for(;a>l&&(n.font=t.isThaiTitle?`500 ${a}px "IBM Plex Sans Thai", sans-serif`:`700 ${a}px "Space Grotesk", sans-serif`,!(n.measureText(o).width<=c));)a-=6;n.textAlign="center",n.textBaseline="middle",n.fillStyle="rgba(255, 255, 255, 0.048)",n.fillText(o,i*.48,s/2),n.save(),n.globalCompositeOperation="destination-in";const u=n.createLinearGradient(0,0,i,0);u.addColorStop(0,"rgba(0, 0, 0, 0)"),u.addColorStop(.08,"rgba(0, 0, 0, 1)"),u.addColorStop(.58,"rgba(0, 0, 0, 0.92)"),u.addColorStop(.8,"rgba(0, 0, 0, 0.22)"),u.addColorStop(.94,"rgba(0, 0, 0, 0)"),n.fillStyle=u,n.fillRect(0,0,i,s),n.restore()}rebuildWorksAtlas(){var e;!this.worksAtlasCanvas||!this.worksAtlasTexture||!this.workCoverRecords||(qT(this.worksAtlasCanvas,this.workCoverRecords.map(t=>t.canvas),{hasRealImages:(e=this.workLoadedFlags)==null?void 0:e.some(Boolean)}),this.worksAtlasTexture.needsUpdate=!0)}redrawWorkCanvases(){if(this.workCoverRecords){for(const e of this.workCoverRecords)e.metrics=Ro(e.canvas,e.work,e.imageEl,{showPendingLabel:this.showDevLabels}),e.texture.needsUpdate=!0;this.syncAnimeWaterUniforms(),this.rebuildWorksAtlas()}if(this.bgTitleRecords)for(const e of this.bgTitleRecords)this.drawBgTitleCanvas(e.canvas,e.work),e.texture.needsUpdate=!0}syncAnimeWaterUniforms(){var H,F,Y;const e=(H=this.workPanels)==null?void 0:H[3],t=(F=this.workCoverRecords)==null?void 0:F[3];if(!((Y=e==null?void 0:e.material)!=null&&Y.uniforms)||!(t!=null&&t.metrics))return;const n=t.metrics,i=e.material.uniforms;if(n.mode!=="real"||!n.sourceW||!n.sourceH||!n.cardW||!n.cardH){i.uImgRect.value.set(0,0,0,0),i.uWaterA.value.set(0,0,0,0),i.uWaterB.value.set(0,0,0,0),i.uWaterXCut.value.set(0,0),i.uShimmer.value=0;return}const s=n.cardW,o=n.cardH,a=n.srcW||n.sourceW,l=n.srcH||n.sourceH,c=n.srcX||0,u=n.srcY||0,h=D=>(n.drawX+(D-c)/a*n.drawW)/s,d=D=>1-(n.drawY+(D-u)/l*n.drawH)/o,f=h(c),m=h(c+a),v=d(u+l),p=d(u);i.uImgRect.value.set(f,v,m-f,p-v);const g=this.animeWaterMask,[_,x,y,T]=g.w1,[A,b,L,S]=g.w2,M=g.edgeMarginPx;i.uWaterA.value.set(h(Math.max(_,c+M)),d(Math.min(T,u+l-M)),h(y),d(x)),i.uWaterB.value.set(h(Math.max(A,c+M)),d(Math.min(S,u+l-M)),h(L),d(b));const R=g.featherPx/a*(n.drawW/s),U=g.featherPx/l*(n.drawH/o);i.uWaterFeather.value.set(R,U),i.uWaterXCut.value.set(h(g.xHardStopStart),h(g.xHardStopEnd)),i.uMaskDebug.value=this.showMaskDebug?1:0}paintReelAtlasSlot(e,t){if(!this.worksReelAtlasCanvas||!this.worksReelAtlasTexture)return;const n=512,i=512,s=e%8*n,o=0,a=this.worksReelAtlasCanvas.getContext("2d");if(a.save(),a.beginPath(),a.rect(s,o,n,i),a.clip(),t&&t.naturalWidth>0&&t.naturalHeight>0){const l=t.naturalWidth/t.naturalHeight;let c=n,u=i,h=s,d=o;l>1?(c=i*l,h=s-(c-n)*.5):(u=n/l,d=o-(u-i)*.5),a.drawImage(t,h,d,c,u)}else{const l=a.createLinearGradient(s,o,s+n,o+i),c=["#162638","#2a1a22","#122a2f","#211c33","#172330","#1e2736","#152b2c","#292218"];l.addColorStop(0,c[e%c.length]),l.addColorStop(1,"#090c12"),a.fillStyle=l,a.fillRect(s,o,n,i)}a.restore(),this.worksReelAtlasTexture.needsUpdate=!0}paintAtlasSlotOn(e,t,n,i){if(!e||!t)return;const s=512,o=512,a=n%8*s,l=0,c=e.getContext("2d");if(c.save(),c.beginPath(),c.rect(a,l,s,o),c.clip(),i&&i.naturalWidth>0&&i.naturalHeight>0){const u=i.naturalWidth/i.naturalHeight;let h=s,d=o,f=a,m=l;u>1?(h=o*u,f=a-(h-s)*.5):(d=s/u,m=l-(d-o)*.5),c.drawImage(i,f,m,h,d)}else{const u=c.createLinearGradient(a,l,a+s,l+o),h=["#111c36","#182638","#1c2b48","#142038","#1a2e4a","#132238","#1c2440","#101a2e"];u.addColorStop(0,h[n%h.length]),u.addColorStop(1,"#05080f"),c.fillStyle=u,c.fillRect(a,l,s,o)}c.restore(),t.needsUpdate=!0}paintAnimeAtlasSlot(e,t){const n=this.animeReelAtlasCanvas,i=this.animeReelAtlasTexture;if(!n||!i)return;const s=1024,o=512,a=s/o,l=e%4*s,c=0,u=n.getContext("2d");if(u.save(),u.beginPath(),u.rect(l,c,s,o),u.clip(),t&&t.naturalWidth>0&&t.naturalHeight>0){const h=t.naturalWidth/t.naturalHeight;let d=s,f=o,m=l,v=c;h>a?(d=o*h,m=l-(d-s)*.5):(f=s/h,v=c-(f-o)*.5),u.drawImage(t,m,v,d,f)}else{const h=E0[e%E0.length],d=u.createLinearGradient(l,c,l+s,c+o),f=["#111c36","#182638","#1c2b48","#142038"];d.addColorStop(0,f[e%f.length]),d.addColorStop(1,"#05080f"),u.fillStyle=d,u.fillRect(l,c,s,o),u.strokeStyle="rgba(255, 255, 255, 0.14)",u.lineWidth=2,u.strokeRect(l+24,c+24,s-48,o-48),u.fillStyle=`rgba(${h.rgb}, 0.85)`,u.font='500 22px "JetBrains Mono", monospace',u.textAlign="center",u.textBaseline="middle",u.fillText(`ANIME — ${h.index}`,l+s*.5,c+o*.4),u.fillStyle="#eef4fb",u.font='600 44px "Space Grotesk", sans-serif',u.fillText(h.title,l+s*.5,c+o*.56)}u.restore(),i.needsUpdate=!0}paintAnimeAssembleCard(e){if(!this.animeAssembleCanvas||!this.animeAssembleTexture)return;const t=this.animeAssembleCanvas.width,n=this.animeAssembleCanvas.height,i=this.animeAssembleCanvas.getContext("2d");i.save(),i.clearRect(0,0,t,n);const s=i.createLinearGradient(0,0,t,n);if(s.addColorStop(0,"#091122"),s.addColorStop(.55,"#070c18"),s.addColorStop(1,"#05080f"),i.fillStyle=s,i.fillRect(0,0,t,n),e&&e.naturalWidth>0&&e.naturalHeight>0){i.save(),i.globalAlpha=1;const o=e.naturalWidth/e.naturalHeight,a=t/n;let l=t,c=n,u=0,h=0;o>a?(l=n*o,u=(t-l)*.5):(c=t/o,h=(n-c)*.5),i.drawImage(e,u,h,l,c),i.restore()}else{const o=i.createRadialGradient(t*.5,n*.48,n*.05,t*.5,n*.48,t*.55);o.addColorStop(0,"rgba(104, 152, 236, 0.22)"),o.addColorStop(1,"rgba(5, 8, 15, 0)"),i.fillStyle=o,i.fillRect(0,0,t,n),i.strokeStyle="rgba(255, 255, 255, 0.16)",i.lineWidth=2,i.strokeRect(28,28,t-56,n-56),i.fillStyle="rgba(164, 198, 248, 0.86)",i.font='500 20px "JetBrains Mono", monospace',i.textAlign="center",i.textBaseline="middle",i.fillText("ANIME — 01 / LOCAL CLIP",t*.5,n*.42),i.fillStyle="#f2f6fb",i.font='600 46px "Space Grotesk", sans-serif',i.fillText("Kimi no nawa",t*.5,n*.56)}i.restore(),this.animeAssembleTexture.needsUpdate=!0}rebuildHeadMasks(e=!1){const t=window.innerWidth||1440,n=t<=640;!e&&this._headMaskCompact===n&&this.worksWordLayout&&this.animeWordLayout||(this._headMaskCompact=n,this.worksWordMaskCanvas&&this.worksWordMaskTexture&&(this.worksWordLayout=T0(this.worksWordMaskCanvas,wf("books",t)),this.worksWordMaskTexture.needsUpdate=!0),this.animeWordMaskCanvas&&this.animeWordMaskTexture&&(this.animeWordLayout=T0(this.animeWordMaskCanvas,wf("anime",t)),this.animeWordMaskTexture.needsUpdate=!0))}projectPlaneRegionToScreen(e,t,n,i,s,o,a,l=null){const c=Math.max(1,window.innerWidth||1440),u=Math.max(1,window.innerHeight||900),h=l?l.u0:0,d=l?l.u1:1,f=l?l.v0:0,m=l?l.v1:1,v=new kr(i,s,0,"XYZ"),p=new ne(e,t,0),g=(D,G)=>{const N=new ne((D-.5)*o,(.5-G)*a,n);return N.applyEuler(v).add(p),N.project(this.camera),{x:(N.x*.5+.5)*c,y:(-N.y*.5+.5)*u}},_=[g(h,f),g(d,f),g(h,m),g(d,m)],x=_.map(D=>D.x),y=_.map(D=>D.y),T=Math.min(...x),A=Math.max(...x),b=Math.min(...y),L=Math.max(...y),S=[g(0,0),g(1,0),g(0,1),g(1,1)],M=Math.hypot(S[1].x-S[0].x,S[1].y-S[0].y),R=Math.hypot(S[3].x-S[2].x,S[3].y-S[2].y),U=Math.hypot(S[2].x-S[0].x,S[2].y-S[0].y),H=Math.hypot(S[3].x-S[1].x,S[3].y-S[1].y),F=(M+R)*.5,Y=(U+H)*.5;return{x:Number(T.toFixed(2)),y:Number(b.toFixed(2)),w:Number(Math.max(0,A-T).toFixed(2)),h:Number(Math.max(0,L-b).toFixed(2)),planeScreenW:F,planeScreenH:Y}}getHeadMetrics(){return this.headMetrics||{books:null,anime:null}}createWorksEntryMosaic(){var i;this.worksReelAtlasCanvas=document.createElement("canvas"),this.worksReelAtlasCanvas.width=4096,this.worksReelAtlasCanvas.height=512,this.worksReelAtlasTexture=new $i(this.worksReelAtlasCanvas),this.worksReelAtlasTexture.wrapS=Ss,this.worksReelAtlasTexture.wrapT=Or,this.worksReelAtlasTexture.colorSpace=yn,this.worksReelAtlasTexture.anisotropy=4;for(let s=0;s<8;s+=1)this.paintReelAtlasSlot(s,null);["./archive/01-book.webp","./archive/books/book-and-then-there-were-none.webp","./archive/books/book-the-devotion-of-suspect-x.webp","./archive/books/book-strange-pictures.webp","./archive/comics/reading-1.jpg","./archive/comics/reading-2.jpg","./archive/comics/reading-3.jpg","./archive/comics/reading-4.jpg"].forEach((s,o)=>{Co(s).then(a=>{this.disposed||this.paintReelAtlasSlot(o,a)}).catch(()=>{})}),this.animeReelAtlasCanvas=document.createElement("canvas"),this.animeReelAtlasCanvas.width=4096,this.animeReelAtlasCanvas.height=512,this.animeReelAtlasTexture=new $i(this.animeReelAtlasCanvas),this.animeReelAtlasTexture.wrapS=Ss,this.animeReelAtlasTexture.wrapT=Or,this.animeReelAtlasTexture.colorSpace=yn,this.animeReelAtlasTexture.anisotropy=4;for(let s=0;s<4;s+=1)this.paintAnimeAtlasSlot(s,null);this.booksAssembleCanvas=document.createElement("canvas"),this.booksAssembleCanvas.width=1600,this.booksAssembleCanvas.height=1e3,this.booksAssembleTexture=new $i(this.booksAssembleCanvas),this.booksAssembleTexture.colorSpace=yn,this.booksAssembleTexture.anisotropy=4,this.booksAssembleGlowColor=new pt(.34,.17,.23),Sp(this.booksAssembleCanvas,{index:"01",category:"MANGA",title:"Mayonaka Heart Tune",isThaiTitle:!1},{showPendingLabel:!1}),this.booksAssembleTexture.needsUpdate=!0,this.book5LinkCanvas=document.createElement("canvas"),this.book5LinkCanvas.width=768,this.book5LinkCanvas.height=1024,this.book5LinkTexture=new $i(this.book5LinkCanvas),this.book5LinkTexture.colorSpace=yn,this.book5LinkTexture.anisotropy=4;{const s=this.book5LinkCanvas.getContext("2d");s.fillStyle="#121722",s.fillRect(0,0,this.book5LinkCanvas.width,this.book5LinkCanvas.height)}this.book5LinkTexture.needsUpdate=!0,Co("./archive/books/book-strange-houses.webp").then(s=>{if(this.disposed||!s||!s.naturalWidth)return;const o=this.book5LinkCanvas,a=o.width,l=o.height,c=o.getContext("2d");c.imageSmoothingEnabled=!0,c.imageSmoothingQuality="high";const u=s.naturalWidth/s.naturalHeight,h=a/l;let d=a,f=l,m=0,v=0;u>h?(d=l*u,m=(a-d)*.5):(f=a/u,v=(l-f)*.5),c.drawImage(s,m,v,d,f),this.book5LinkTexture.needsUpdate=!0}).catch(()=>{}),this.animeAssembleCanvas=document.createElement("canvas"),this.animeAssembleCanvas.width=1024,this.animeAssembleCanvas.height=576,this.animeAssembleTexture=new $i(this.animeAssembleCanvas),this.animeAssembleTexture.colorSpace=yn,this.animeAssembleTexture.anisotropy=4,this.paintAnimeAssembleCard(null),this.worksWordMaskCanvas=document.createElement("canvas"),this.worksWordMaskTexture=new $i(this.worksWordMaskCanvas),this.worksWordMaskTexture.anisotropy=4,this.animeWordMaskCanvas=document.createElement("canvas"),this.animeWordMaskTexture=new $i(this.animeWordMaskCanvas),this.animeWordMaskTexture.anisotropy=4,this.headMetrics={books:null,anime:null},this._headMaskCompact=null,this.rebuildHeadMasks(!0),document.fonts&&typeof((i=document.fonts.ready)==null?void 0:i.then)=="function"&&document.fonts.ready.then(()=>{this.disposed||this.rebuildHeadMasks(!0)}).catch(()=>{});const e=12,t=6,n=new wn(1,1,1,1);this.worksEntryGroup=new ns,this.worksEntryGroup.visible=!1,this.worksEntryTiles=[];for(let s=0;s<t;s+=1)for(let o=0;o<e;o+=1){const a=s*e+o,l=Math.sin(a*12.9898+78.233)*43758.5453,c=l-Math.floor(l),u=Math.sin(a*93.9898+19.133)*24634.6345,h=u-Math.floor(u),d=o/e,f=(o+1)/e,m=1-s/t,v=1-(s+1)/t,p=a%8,g=new sn({transparent:!0,depthWrite:!0,uniforms:{uAtlasTex:{value:this.worksReelAtlasTexture},uMaskTex:{value:this.worksWordMaskTexture},uPanelTex:{value:this.workTextures[0]},uCellRect:{value:new Ht(d,v,f-d,m-v)},uCoverSlot:{value:p},uCoverShift:{value:0},uMaskMix:{value:1},uPanelMix:{value:0},uOutlineAlpha:{value:.28},uOpacity:{value:0},uGridBorder:{value:.04},uRibbonScale:{value:.44},uAtlasSlots:{value:8},uSeamBlend:{value:.08}},vertexShader:`
            varying vec2 vLocalUv;
            void main() {
              vLocalUv = uv;
              gl_Position = projectionMatrix * modelViewMatrix * vec4(position, 1.0);
            }
          `,fragmentShader:`
            uniform sampler2D uAtlasTex;
            uniform sampler2D uMaskTex;
            uniform sampler2D uPanelTex;
            uniform vec4 uCellRect;
            uniform float uCoverSlot;
            uniform float uCoverShift;
            uniform float uMaskMix;
            uniform float uPanelMix;
            uniform float uOutlineAlpha;
            uniform float uOpacity;
            uniform float uGridBorder;
            uniform float uRibbonScale;
            uniform float uAtlasSlots;
            uniform float uSeamBlend;
            varying vec2 vLocalUv;

            vec3 sampleAtlasSlot(float slotIdx, float localX, float v, float slots) {
              float eps = slots / 8192.0;
              float clampedLx = clamp(localX, eps, 1.0 - eps);
              float au = (slotIdx + clampedLx) / slots;
              return texture2D(uAtlasTex, vec2(au, v), -16.0).rgb;
            }

            vec3 sampleAtlasRibbon(vec2 globalUv, float shift) {
              // BOOK & MANGA: 8 slots at scale 0.44; ANIME: 4 wide 2:1 slots at scale 0.50 (same atlas-fraction scroll speed)
              float u = fract(globalUv.x * uRibbonScale + shift * 0.14);
              float v = clamp(globalUv.y, 0.02, 0.98);
              vec3 baseCol = texture2D(uAtlasTex, vec2(u, v)).rgb;
              float halfW = clamp(uSeamBlend, 0.0, 0.25);
              if (halfW <= 0.0001) {
                return baseCol;
              }
              float slots = max(1.0, uAtlasSlots);
              float sPos = u * slots;
              float slotIdx = floor(sPos);
              float localX = fract(sPos);

              // Outside blend zone: identical to base shader pixel-for-pixel
              if (localX >= halfW && localX <= 1.0 - halfW) {
                return baseCol;
              }

              vec3 ownCol = sampleAtlasSlot(slotIdx, localX, v, slots);
              if (localX < halfW) {
                float prevIdx = mod(slotIdx - 1.0 + slots, slots);
                vec3 neighCol = sampleAtlasSlot(prevIdx, 1.0 - localX, v, slots);
                float p = (localX + halfW) / (2.0 * halfW);
                float wOwn = smoothstep(0.0, 1.0, p);
                return mix(neighCol, ownCol, wOwn);
              } else {
                float nextIdx = mod(slotIdx + 1.0, slots);
                float dist = 1.0 - localX;
                vec3 neighCol = sampleAtlasSlot(nextIdx, dist, v, slots);
                float p = (dist + halfW) / (2.0 * halfW);
                float wOwn = smoothstep(0.0, 1.0, p);
                return mix(neighCol, ownCol, wOwn);
              }
            }

            void main() {
              vec2 globalUv = vec2(
                uCellRect.x + vLocalUv.x * uCellRect.z,
                uCellRect.y + vLocalUv.y * uCellRect.w
              );
              vec2 maskSample = texture2D(uMaskTex, globalUv).rg;
              float letterFill = smoothstep(0.18, 0.65, maskSample.r);
              float letterEdge = smoothstep(0.15, 0.70, maskSample.g) * uOutlineAlpha;

              vec3 coverCol = sampleAtlasRibbon(globalUv, uCoverShift);
              vec3 panelCol = texture2D(uPanelTex, globalUv).rgb;
              vec3 artCol = mix(coverCol, panelCol, clamp(uPanelMix, 0.0, 1.0));

              float edgeX = min(vLocalUv.x, 1.0 - vLocalUv.x);
              float edgeY = min(vLocalUv.y, 1.0 - vLocalUv.y);
              float seam = uGridBorder > 0.0001
                ? (1.0 - smoothstep(0.0, uGridBorder, min(edgeX, edgeY)))
                : 0.0;
              vec3 framedArt = mix(artCol, artCol * 0.58 + vec3(0.10), seam * (1.0 - uPanelMix) * 0.72);

              float tileCoverage = mix(1.0, letterFill, clamp(uMaskMix, 0.0, 1.0));
              vec3 bgGridTone = vec3(0.03, 0.035, 0.045);
              vec3 outCol = mix(bgGridTone + vec3(letterEdge * 0.85), framedArt, tileCoverage);
              float alpha = max(tileCoverage, letterEdge) * uOpacity;
              if (alpha < 0.01) discard;
              gl_FragColor = vec4(outCol, alpha);
            }
          `}),_=new St(n,g);_.renderOrder=5,this.worksEntryGroup.add(_),this.worksEntryTiles.push({mesh:_,mat:g,col:o,row:s,cols:e,rows:t,nx:(o+.5)/e-.5,ny:.5-(s+.5)/t,dx:(c-.5)*1.9+((o+.5)/e-.5)*1.45,dy:(h-.5)*1.45+(.5-(s+.5)/t)*1.05,dz:(c-.4)*1.6,rx:(h-.5)*.65,ry:(c-.5)*.75})}this.scene.add(this.worksEntryGroup)}setWorkImageElement(e,t){var o,a,l;const n=Math.max(0,Math.min(this.data.works.length-1,Number(e)||0)),i=(o=this.workCoverRecords)==null?void 0:o[n];if(!i)return null;const s=!!(t&&t.naturalWidth>0&&t.naturalHeight>0);if(i.imageEl=s?t:null,i.metrics=Ro(i.canvas,i.work,i.imageEl,{showPendingLabel:this.showDevLabels}),i.texture.needsUpdate=!0,this.workTextures[n]=i.texture,this.workLoadedFlags[n]=s,this.workGlowColors&&this.workGlowColors[n]){const c=((l=(a=i.metrics)==null?void 0:a.palette)==null?void 0:l.glowRgb)||Wa(i.work.category).glowRgb;this.workGlowColors[n].set(Math.pow(Math.min(1,c[0]*1.38),1.85),Math.pow(Math.min(1,c[1]*1.38),1.85),Math.pow(Math.min(1,c[2]*1.38),1.85)),this.worksGlowMaterial&&(this.worksGlowMaterial.uniforms.uColorA.value.copy(this.workGlowColors[this.state.workSwapFrom]),this.worksGlowMaterial.uniforms.uColorB.value.copy(this.workGlowColors[this.state.workSwapTo]))}return this.refreshActiveWorkUniforms(),this.paintReelAtlasSlot(n,s?t:null),n===3&&this.syncAnimeWaterUniforms(),this.rebuildWorksAtlas(),i.metrics}getWorkCardMetrics(){return(this.workCoverRecords||[]).map((e,t)=>{var n,i;return{index:t,id:(n=e.work)==null?void 0:n.id,loaded:!!((i=this.workLoadedFlags)!=null&&i[t]),...e.metrics||{}}})}ensureWorkFontsReady(){return this._workFontsPromise?this._workFontsPromise:(this._workFontsPromise=(async()=>(document.fonts&&await Promise.allSettled([document.fonts.load('500 84px "IBM Plex Sans Thai"'),document.fonts.load('400 28px "IBM Plex Sans Thai"'),document.fonts.load('700 84px "Space Grotesk"'),document.fonts.load('500 20px "JetBrains Mono"'),document.fonts.ready]),this.disposed||this.redrawWorkCanvases(),!0))(),this._workFontsPromise)}refreshActiveWorkUniforms(){this.workPanels&&this.workPanels.forEach((e,t)=>{var n,i;(i=(n=e==null?void 0:e.material)==null?void 0:n.uniforms)!=null&&i.uTex&&this.workTextures[t]&&(e.material.uniforms.uTex.value=this.workTextures[t])})}setWorkImageOverride(e,t){const n=Math.max(0,Math.min(this.data.works.length-1,Number(e)||0));return dh(t).then(i=>{const s=this.setWorkImageElement(n,i);return{index:n,loaded:!0,width:i.naturalWidth,height:i.naturalHeight,metrics:s}},i=>{throw this.setWorkImageElement(n,null),i})}resetWorkImageOverride(e){const t=Math.max(0,Math.min(this.data.works.length-1,Number(e)||0));return this.setWorkImageElement(t,null),{index:t,loaded:!1}}getWorkLoadedFlags(){return[...this.workLoadedFlags||[]]}createWorksPlane(){this.workCoverRecords=this.data.works.map(i=>this.createWorkCoverRecord({...i,index:i.index})),this.workFallbackTextures=this.workCoverRecords.map(i=>i.texture),this.workTextures=[...this.workFallbackTextures],this.workLoadedFlags=this.data.works.map(()=>!1),this.workGlowColors=this.data.works.map(i=>{const s=Wa(i.category).glowRgb;return new ne(Math.pow(Math.min(1,s[0]*1.45),1.85),Math.pow(Math.min(1,s[1]*1.45),1.85),Math.pow(Math.min(1,s[2]*1.45),1.85))}),this.worksAtlasCanvas=document.createElement("canvas"),this.worksAtlasCanvas.width=2048,this.worksAtlasCanvas.height=512,this.worksAtlasTexture=new $i(this.worksAtlasCanvas),this.worksAtlasTexture.wrapS=Ss,this.worksAtlasTexture.wrapT=Ss,this.worksAtlasTexture.colorSpace=yn,this.worksAtlasTexture.anisotropy=4,this.rebuildWorksAtlas();const e=Math.min(window.devicePixelRatio||1,this.getDprCap()),t=new vt(Math.max(1,window.innerWidth)*e,Math.max(1,window.innerHeight)*e),n=this.createCurvedPanelGeometry(4.35,2.72,6.2,24,14);this.defaultPanelGeo=n,this.reelPanelGeo=this.createCurvedPanelGeometry(4.35,2.72,-6.2,24,14),this.worksGalleryGroup=new ns,this.worksGalleryGroup.visible=!1,this.dynamicTextureCache=new Map,this.maxDynamicTextures=16,this.worksSetState=null,this.animeActivePanel=null,this.workPanels=Array.from({length:5},(i,s)=>{const o=new sn({transparent:!0,depthWrite:!0,uniforms:{uTex:{value:this.workTextures[Math.min(s,this.workTextures.length-1)]},uOpacity:{value:0},uDim:{value:1},uWave:{value:0},uTime:{value:0},uIntensity:{value:1},uClipScreenX:{value:.675},uClipLeftScreenX:{value:.045},uResolution:{value:t.clone()},uShimmer:{value:0},uMaskDebug:{value:0},uImgRect:{value:new Ht(0,0,0,0)},uWaterA:{value:new Ht(0,0,0,0)},uWaterB:{value:new Ht(0,0,0,0)},uWaterFeather:{value:new vt(.01,.01)},uWaterXCut:{value:new vt(0,0)}},vertexShader:`
          uniform float uWave;
          uniform float uIntensity;
          uniform float uTime;
          varying vec2 vUv;
          varying vec4 vClipPos;
          void main() {
            vUv = uv;
            vec3 pos = position;
            float w = clamp(uWave, 0.0, 1.0) * uIntensity;
            if (w >= 0.002) {
              pos.z += sin(uv.x * 6.0 + uTime * 3.0) * 0.16 * w;
            }
            vec4 clipPos = projectionMatrix * modelViewMatrix * vec4(pos, 1.0);
            vClipPos = clipPos;
            gl_Position = clipPos;
          }
        `,fragmentShader:`
          uniform sampler2D uTex;
          uniform float uOpacity;
          uniform float uDim;
          uniform float uWave;
          uniform float uTime;
          uniform float uIntensity;
          uniform float uClipScreenX;
          uniform float uClipLeftScreenX;
          uniform vec2 uResolution;
          uniform float uShimmer;
          uniform float uMaskDebug;
          uniform vec4 uImgRect;
          uniform vec4 uWaterA;
          uniform vec4 uWaterB;
          uniform vec2 uWaterFeather;
          uniform vec2 uWaterXCut;
          varying vec2 vUv;
          varying vec4 vClipPos;

          float softWaterRect(vec2 uv, vec4 r, vec2 f) {
            if (r.z <= r.x || r.w <= r.y) return 0.0;
            vec2 edgeF = f * 0.45;
            float lx = smoothstep(r.x, r.x + edgeF.x, uv.x);
            float rx = 1.0 - smoothstep(r.z - f.x, r.z, uv.x);
            float by = smoothstep(r.y, r.y + edgeF.y, uv.y);
            float ty = 1.0 - smoothstep(r.w - f.y, r.w, uv.y);
            return lx * rx * by * ty;
          }

          void main() {
            // Hard-safe NDC screen-space clip (DPR/zoom-independent): keep clear of left section rail (E-5/F1) AND right-column hairline
            float screenX = (vClipPos.x / max(0.0001, vClipPos.w)) * 0.5 + 0.5;
            float leftClip = uClipLeftScreenX <= 0.0
              ? 1.0
              : smoothstep(uClipLeftScreenX, uClipLeftScreenX + 0.036, screenX);
            float rightClip = 1.0 - smoothstep(uClipScreenX - 0.024, uClipScreenX, screenX);
            float alpha = uOpacity * leftClip * rightClip;
            if (alpha < 0.008) discard;

            float w = clamp(uWave, 0.0, 1.0) * uIntensity;
            vec3 col;
            if (w < 0.002) {
              if ((uShimmer > 0.5 || uMaskDebug > 0.5) && uImgRect.z > 0.001 && uImgRect.w > 0.001) {
                float m1 = softWaterRect(vUv, uWaterA, uWaterFeather);
                float m2 = softWaterRect(vUv, uWaterB, uWaterFeather);
                float imgBound = step(uImgRect.x, vUv.x) * step(vUv.x, uImgRect.x + uImgRect.z)
                               * step(uImgRect.y, vUv.y) * step(vUv.y, uImgRect.y + uImgRect.w);
                float xGuard = 1.0 - smoothstep(uWaterXCut.x, uWaterXCut.y, vUv.x);
                float waterMask = max(m1, m2) * xGuard * imgBound;

                if (uShimmer > 0.5 && waterMask > 0.001) {
                  vec2 imgUv = vec2(
                    (vUv.x - uImgRect.x) / uImgRect.z,
                    1.0 - (vUv.y - uImgRect.y) / uImgRect.w
                  );
                  // Slow horizontal-only ripple (period ~3.8-4.8s), <= 0.72 original image px
                  float waveA = sin(imgUv.y * 54.0 + imgUv.x * 16.0 - uTime * 1.55);
                  float waveB = sin(imgUv.y * 31.0 - imgUv.x * 22.0 + uTime * 1.18);
                  float pxToU = uImgRect.z / 800.0;
                  float shiftU = (waveA * 0.65 + waveB * 0.35) * 0.72 * pxToU * waterMask;
                  vec2 sampleUv = vec2(
                    clamp(vUv.x + shiftU, uImgRect.x + pxToU * 2.0, uImgRect.x + uImgRect.z - pxToU * 2.0),
                    vUv.y
                  );
                  col = texture2D(uTex, sampleUv).rgb;

                  // Gentle shimmer strictly on already-bright water ripples (sRGB-approx luma)
                  float lumaSrgb = dot(pow(max(col, vec3(0.0)), vec3(0.4545)), vec3(0.2126, 0.7152, 0.0722));
                  float g1 = pow(max(0.0, sin(imgUv.y * 44.0 + imgUv.x * 26.0 - uTime * 1.65)), 6.0);
                  float g2 = pow(max(0.0, sin(imgUv.y * 28.0 - imgUv.x * 19.0 + uTime * 1.32)), 6.0);
                  float glint = clamp(g1 * 0.65 + g2 * 0.55, 0.0, 1.0);
                  col += waterMask * 0.045 * glint * smoothstep(0.32, 0.72, lumaSrgb);
                } else {
                  col = texture2D(uTex, vUv).rgb;
                }

                if (uMaskDebug > 0.5 && waterMask > 0.001) {
                  col = mix(col, vec3(0.62, 0.12, 0.92), waterMask * 0.62);
                }
              } else {
                col = texture2D(uTex, vUv).rgb;
              }
            } else {
              vec2 distort = vec2(
                sin(vUv.y * 14.0 + uTime * 2.4),
                cos(vUv.x * 12.0 - uTime * 1.9)
              ) * 0.016 * w;
              vec2 uvW = clamp(vUv + distort, 0.001, 0.999);
              float split = 0.010 * w;
              col = vec3(
                texture2D(uTex, clamp(uvW + vec2(split, 0.0), 0.001, 0.999)).r,
                texture2D(uTex, uvW).g,
                texture2D(uTex, clamp(uvW - vec2(split, 0.0), 0.001, 0.999)).b
              );
            }

            // Dim neighbours cleanly so active panel leads the hierarchy while neighbours remain legible
            col *= uDim;
            gl_FragColor = vec4(col, alpha);
          }
        `}),a=new St(n,o);return a.renderOrder=3,this.worksGalleryGroup.add(a),a}),this.scene.add(this.worksGalleryGroup),this.worksGlowMaterial=new sn({transparent:!0,depthWrite:!1,uniforms:{uColorA:{value:this.workGlowColors[0].clone()},uColorB:{value:this.workGlowColors[0].clone()},uSwap:{value:0},uOpacity:{value:0}},vertexShader:`
        varying vec2 vUv;
        void main() {
          vUv = uv;
          gl_Position = projectionMatrix * modelViewMatrix * vec4(position, 1.0);
        }
      `,fragmentShader:`
        uniform vec3 uColorA;
        uniform vec3 uColorB;
        uniform float uSwap;
        uniform float uOpacity;
        varying vec2 vUv;

        void main() {
          vec2 p = (vUv - 0.5) * vec2(1.45, 1.85);
          float d = length(p);
          float radial = smoothstep(0.96, 0.0, d);
          float falloff = radial * radial * 0.48;
          vec3 col = mix(uColorA, uColorB, smoothstep(0.1, 0.9, clamp(uSwap, 0.0, 1.0)));
          float alpha = falloff * uOpacity;
          if (alpha < 0.003) discard;
          gl_FragColor = vec4(col, alpha);
        }
      `}),this.worksGlowMesh=new St(new wn(8.8,6),this.worksGlowMaterial),this.worksGlowMesh.position.set(-1.12,-.05,-2.65),this.worksGlowMesh.renderOrder=0,this.worksGlowMesh.visible=!1,this.scene.add(this.worksGlowMesh),this.bgTitleRecords=this.data.works.map(i=>{const s=document.createElement("canvas");s.width=2048,s.height=640,this.drawBgTitleCanvas(s,i);const o=new $i(s);return o.colorSpace=yn,o.needsUpdate=!0,{canvas:s,texture:o,work:i}}),this.bgTitleTextures=this.bgTitleRecords.map(i=>i.texture),this.worksBgMaterial=new sn({transparent:!0,depthWrite:!1,uniforms:{uMap:{value:this.bgTitleTextures[0]},uOpacity:{value:0},uClipLeftScreenX:{value:this.state.worksClipLeftScreenX}},vertexShader:`
        varying vec2 vUv;
        varying vec4 vClipPos;
        void main() {
          vUv = uv;
          vec4 clipPos = projectionMatrix * modelViewMatrix * vec4(position, 1.0);
          vClipPos = clipPos;
          gl_Position = clipPos;
        }
      `,fragmentShader:`
        uniform sampler2D uMap;
        uniform float uOpacity;
        uniform float uClipLeftScreenX;
        varying vec2 vUv;
        varying vec4 vClipPos;
        void main() {
          float screenX = (vClipPos.x / max(0.0001, vClipPos.w)) * 0.5 + 0.5;
          float leftClip = uClipLeftScreenX <= 0.0
            ? 1.0
            : smoothstep(uClipLeftScreenX, uClipLeftScreenX + 0.06, screenX);
          vec4 tex = texture2D(uMap, vUv);
          float alpha = tex.a * uOpacity * leftClip;
          if (alpha < 0.002) discard;
          gl_FragColor = vec4(tex.rgb, alpha);
        }
      `}),this.worksBgMesh=new St(new wn(12.2,3.8),this.worksBgMaterial),this.worksBgMesh.position.set(-.55,.24,-2.55),this.worksBgMesh.rotation.set(.08,.28,-.055),this.worksBgMesh.renderOrder=1,this.worksBgMesh.visible=!1,this.scene.add(this.worksBgMesh),this.createWorksEntryMosaic(),this.ensureWorkFontsReady()}createEndingBackdrop(){this.endingBackdropMat=new sn({transparent:!0,depthWrite:!1,uniforms:{uOpacity:{value:0}},vertexShader:`
        varying vec2 vUv;
        void main() {
          vUv = uv;
          gl_Position = projectionMatrix * modelViewMatrix * vec4(position, 1.0);
        }
      `,fragmentShader:`
        uniform float uOpacity;
        varying vec2 vUv;

        void main() {
          // Near-black top (#05070c) -> deep slate-navy mid (#071124) -> low-saturation dark navy bottom (#0d2144)
          vec3 topSrgb = vec3(0.0196, 0.0275, 0.0471);
          vec3 midSrgb = vec3(0.0275, 0.0667, 0.1412);
          vec3 botSrgb = vec3(0.0510, 0.1294, 0.2667);

          float yDown = 1.0 - vUv.y;
          vec3 srgb = yDown < 0.52
            ? mix(topSrgb, midSrgb, smoothstep(0.0, 0.52, yDown))
            : mix(midSrgb, botSrgb, smoothstep(0.52, 1.0, yDown));

          // Subtle low-key blue bottom-center lift matching reference rows 7-8
          float radial = smoothstep(0.95, 0.0, length((vUv - vec2(0.5, 0.12)) * vec2(1.1, 1.4)));
          srgb += vec3(0.012, 0.026, 0.058) * radial;

          // Convert sRGB -> linear for ACES OutputPass
          vec3 col = pow(clamp(srgb, 0.0, 1.0), vec3(2.2));
          gl_FragColor = vec4(col, clamp(uOpacity, 0.0, 1.0));
        }
      `}),this.endingBackdropMesh=new St(new wn(30,18),this.endingBackdropMat),this.endingBackdropMesh.position.set(0,0,-3.8),this.endingBackdropMesh.renderOrder=-2,this.endingBackdropMesh.visible=!1,this.scene.add(this.endingBackdropMesh)}createMonogramT(){this.markGroup=new ns,this.markTargetRect=null;const e=.1875,t=.235,n=1-e,i=new Ws(1,e,1);i.translate(0,.5-e*.5,-.5);const s=new Ws(t,n,1);s.translate(0,-.5+n*.5,-.5),this.markMat=new sn({transparent:!0,depthWrite:!0,uniforms:{uOpacity:{value:1},uFlatMix:{value:0}},vertexShader:`
        varying float vGradT;
        varying vec3 vNormalW;
        void main() {
          // 0.0 at top edge (y=+0.5) -> 1.0 at bottom edge (y=-0.5) matching SVG linearGradient y1=0% -> y2=100%
          vGradT = clamp(0.5 - position.y, 0.0, 1.0);
          vNormalW = normalize(mat3(modelMatrix) * normal);
          gl_Position = projectionMatrix * modelViewMatrix * vec4(position, 1.0);
        }
      `,fragmentShader:`
        uniform float uOpacity;
        uniform float uFlatMix;
        varying float vGradT;
        varying vec3 vNormalW;

        // Exact inverse-ACES linear stops matching SVG #c8e2fa (0%) -> #e6f2ff (52%) -> #ffffff (100%)
        vec3 exactWordmarkGradient(float t) {
          vec3 c0 = vec3(0.2095, 0.8902, 3.6304);
          vec3 c1 = vec3(0.2546, 1.1854, 5.4328);
          vec3 c2 = vec3(0.2067, 1.7658, 11.0170);
          vec3 c3 = vec3(0.9430, 3.1510, 12.9421);
          vec3 c4 = vec3(14.0166, 14.0166, 14.0249);
          if (t < 0.26) return mix(c0, c1, t / 0.26);
          if (t < 0.52) return mix(c1, c2, (t - 0.26) / 0.26);
          if (t < 0.76) return mix(c2, c3, (t - 0.52) / 0.24);
          return mix(c3, c4, (t - 0.76) / 0.24);
        }

        void main() {
          vec3 flatGrad = exactWordmarkGradient(clamp(vGradT, 0.0, 1.0));
          // Sculptural 3D shading during 0..25% spin
          vec3 N = normalize(vNormalW);
          vec3 L1 = normalize(vec3(0.45, 0.70, 0.65));
          vec3 L2 = normalize(vec3(-0.55, -0.25, 0.50));
          float diff = max(dot(N, L1), 0.0) * 0.78 + max(dot(N, L2), 0.0) * 0.28 + 0.30;
          vec3 shadedBase = mix(vec3(0.45, 0.78, 1.15), vec3(1.15, 1.24, 1.38), vGradT) * diff;
          vec3 col = mix(shadedBase, flatGrad, clamp(uFlatMix, 0.0, 1.0));
          gl_FragColor = vec4(col, clamp(uOpacity, 0.0, 1.0));
        }
      `});const o=new St(i,this.markMat);o.renderOrder=5;const a=new St(s,this.markMat);a.renderOrder=5,this.markEdgesMat=new Hv({color:11196671,transparent:!0,opacity:.42});const l=new Vm(new $m(i),this.markEdgesMat),c=new Vm(new $m(s),this.markEdgesMat);o.add(l),a.add(c),this.markGroup.add(o,a),this.markGroup.visible=!1,this.scene.add(this.markGroup)}applyPerformanceTier(e,t){this.tier=e,t!=="init"&&this.tierHistory.push({tier:e,atMs:Math.round(performance.now()),reason:t}),e==="full"?(this.ribbonMaterial.dispersion=5.5,this.renderer.transmissionResolutionScale=1,this.baseBloomStrength=.24):e==="no-dispersion"?(this.ribbonMaterial.dispersion=0,this.renderer.transmissionResolutionScale=.85,this.baseBloomStrength=.2):e==="light-glass"?(this.ribbonMaterial.dispersion=0,this.renderer.transmissionResolutionScale=.5,this.baseBloomStrength=.08):(this.ribbonMaterial.dispersion=0,this.renderer.transmissionResolutionScale=.5,this.baseBloomStrength=0),this.ribbonMaterial.needsUpdate=!0}checkAutoPerformanceTier(e,t){if(!(this.isMobile||this.isTouchDevice)){if(this.state.dive>.08){this.lowFpsStartMs=null;return}e<this.tierGraceUntilMs||this.fpsSamples.length<30||(t<45?this.lowFpsStartMs===null?this.lowFpsStartMs=e:e-this.lowFpsStartMs>=2e3&&(this.tier==="full"?(this.applyPerformanceTier("no-dispersion",`fps=${t.toFixed(1)}<45 for 2s`),this.lowFpsStartMs=null,this.fpsSamples=[],this.tierGraceUntilMs=e+1e3):this.tier==="no-dispersion"&&(this.applyPerformanceTier("light-glass",`fps=${t.toFixed(1)}<45 for 2s`),this.lowFpsStartMs=null,this.fpsSamples=[])):this.lowFpsStartMs=null)}}setHeroIntro(e,t=0){this.state.heroIntro=Ne.clamp(e,0,1),this.state.heroGlint=Ne.clamp(t,0,1)}setHeroVariant(e){this.state.heroVariant=e==="a"||e==="b"||e==="c"?e:""}setDisableDiveWarp(e){this.state.disableDiveWarp=!!e,this.divePass&&(this.divePass.uniforms.uIntensity.value=this.state.disableDiveWarp?0:this.isMobile?.55:1)}setDive(e){this.state.dive=Ne.clamp(e,0,1),this.state.bgDark=Ne.smoothstep(this.state.dive,.35,.82)}setCollection(e,t,n=0,i=0){this.state.collectionProgress=e,this.state.collectionVisible=t,this.state.collectionDissolve=Ne.clamp(n,0,1),this.state.collectionBridgeVis=Ne.clamp(i,0,1)}setWorksVisibility(e){this.state.worksVisible=e}setWorksClipScreenX(e){Number.isFinite(e)&&(this.state.worksClipScreenX=Ne.clamp(e,.45,.92))}setWorksClipLeftScreenX(e){Number.isFinite(e)&&(this.state.worksClipLeftScreenX=Ne.clamp(e,-.1,.25))}setWorkBlend(e,t,n,i=null){const s=this.workTextures.length-1,o=Math.max(0,Math.min(s,e)),a=Math.max(0,Math.min(s,t));this.state.workSwapFrom=o,this.state.workSwapTo=a,this.state.workSwap=Ne.clamp(n,0,1),this.state.worksScrollPos=i!==null&&Number.isFinite(i)?Ne.clamp(i,0,s):Ne.lerp(o,a,this.state.workSwap),this.worksGlowMaterial&&this.workGlowColors&&(this.worksGlowMaterial.uniforms.uColorA.value.copy(this.workGlowColors[o]),this.worksGlowMaterial.uniforms.uColorB.value.copy(this.workGlowColors[a]),this.worksGlowMaterial.uniforms.uSwap.value=this.state.workSwap);const l=this.state.workSwap>=.5?a:o;this.worksBgMaterial&&this.bgTitleTextures[l]&&(this.worksBgMaterial.uniforms.uMap.value=this.bgTitleTextures[l])}getOrCreateDynamicTexture(e,t){var s,o;if(this.dynamicTextureCache.has(e)){const a=this.dynamicTextureCache.get(e);return this.dynamicTextureCache.delete(e),this.dynamicTextureCache.set(e,a),a.tex}for(;this.dynamicTextureCache.size>=this.maxDynamicTextures;){const a=this.dynamicTextureCache.keys().next().value,l=this.dynamicTextureCache.get(a);l!=null&&l.tex&&l.tex.dispose(),this.dynamicTextureCache.delete(a)}const n=document.createElement("canvas");n.width=1600,n.height=1e3,t(n);const i=new $i(n);return i.colorSpace=yn,i.anisotropy=(o=(s=this.renderer)==null?void 0:s.capabilities)!=null&&o.getMaxAnisotropy?Math.min(4,this.renderer.capabilities.getMaxAnisotropy()):4,i.needsUpdate=!0,this.dynamicTextureCache.set(e,{canvas:n,tex:i}),i}clearDynamicTextureCache(){for(const e of this.dynamicTextureCache.values())e!=null&&e.tex&&e.tex.dispose();this.dynamicTextureCache.clear()}getTextureForSetItem(e,t){if(!e)return this.workTextures[0];if(e.featured==="book-01")return this.workTextures[0];if(e.featured==="manga-02")return this.workTextures[1];if(e.featured==="manhwa-03")return this.workTextures[2];if(e.featured==="anime-04")return this.workTextures[3];if(e.cover){const n=this.getOrCreateDynamicTexture(e.key,s=>{Ga(s,e,t)}),i=this.dynamicTextureCache.get(e.key);return i&&i.coverUrl!==e.cover&&(i.coverUrl=e.cover,i.coverApplied=!1,Co(e.cover).then(s=>{if(this.disposed)return;const o=this.dynamicTextureCache.get(e.key);!o||o!==i||o.coverUrl!==e.cover||(Qv(o.canvas,e,t,s),o.coverApplied=!0,o.tex.needsUpdate=!0)}).catch(()=>{})),n}return this.getOrCreateDynamicTexture(e.key,n=>{Ga(n,e,t)})}setWorksSetState(e){var i,s;if(this.worksSetState=e,!e)return;const t=String(e.activeSubCategory||"").toUpperCase(),n=e.categoryKey==="books"||t==="BOOK"?0:e.categoryKey==="anime"||t==="ANIME"?3:t==="MANGA"?1:2;this.worksGlowMaterial&&((i=this.workGlowColors)!=null&&i[n])&&(this.worksGlowMaterial.uniforms.uColorA.value.copy(this.workGlowColors[n]),this.worksGlowMaterial.uniforms.uColorB.value.copy(this.workGlowColors[n]),this.worksGlowMaterial.uniforms.uSwap.value=0),this.worksBgMaterial&&((s=this.bgTitleTextures)!=null&&s[n])&&(this.worksBgMaterial.uniforms.uMap.value=this.bgTitleTextures[n])}getReelPanelProjectedRects(){if(!this.workPanels||!this.camera)return[];this.camera.updateMatrixWorld();const e=4.35*.5,t=2.72*.5,n=[];return this.workPanels.forEach((i,s)=>{if(!i.visible)return;i.updateMatrixWorld(!0);const o=[new ne(-e,t,0),new ne(e,t,0),new ne(-e,-t,0),new ne(e,-t,0)];let a=1/0,l=-1/0,c=1/0,u=-1/0;for(const h of o){h.applyMatrix4(i.matrixWorld).project(this.camera);const d=(h.x*.5+.5)*100,f=(.5-h.y*.5)*100;a=Math.min(a,d),l=Math.max(l,d),c=Math.min(c,f),u=Math.max(u,f)}n.push({poolIdx:s,centerX:Number(i.position.x.toFixed(3)),centerZ:Number(i.position.z.toFixed(3)),rotY:Number(i.rotation.y.toFixed(3)),leftPct:Number(a.toFixed(2)),rightPct:Number(l.toFixed(2)),widthPct:Number((l-a).toFixed(2)),topPct:Number(c.toFixed(2)),bottomPct:Number(u.toFixed(2)),heightPct:Number((u-c).toFixed(2))})}),n.sort((i,s)=>i.centerX-s.centerX)}getWorksEngineMetrics(){return{panelMeshCount:this.workPanels?this.workPanels.length:0,textureCacheSize:this.dynamicTextureCache?this.dynamicTextureCache.size:0,maxTextureCache:this.maxDynamicTextures||9}}setEndingBackdrop(e){this.state.endingBackdropVis=Ne.clamp(e,0,1)}setMarkTargetRect(e){!e||e.width<=0||e.height<=0||(this.markTargetRect={left:e.left,top:e.top,width:e.width,height:e.height})}setMark(e,t){this.state.markProgress=Ne.clamp(e,0,1),this.state.markVisible=Ne.clamp(t,0,1)}getMarkProjectedRect(){if(!this.markGroup)return null;this.camera.updateMatrixWorld(),this.markGroup.updateMatrixWorld(!0);const e=window.innerWidth,t=window.innerHeight,n=[new ne(-.5,.5,0),new ne(.5,.5,0),new ne(-.5,-.5,0),new ne(.5,-.5,0)];let i=1/0,s=-1/0,o=1/0,a=-1/0;for(const l of n){l.applyMatrix4(this.markGroup.matrixWorld).project(this.camera);const c=(l.x*.5+.5)*e,u=(-l.y*.5+.5)*t;c<i&&(i=c),c>s&&(s=c),u<o&&(o=u),u>a&&(a=u)}return{left:Math.round(i*100)/100,top:Math.round(o*100)/100,right:Math.round(s*100)/100,bottom:Math.round(a*100)/100,width:Math.round((s-i)*100)/100,height:Math.round((a-o)*100)/100,visible:this.markGroup.visible}}setPageScroll(e){Number.isFinite(e)&&(this.state.scrollNorm=Ne.clamp(e,0,1))}setFreezeTime(e){this.state.freezeTime=!!e}setWordLink(e,t="none",n=0){this.state.wordLinkEnabled=!!e,this.state.wordLinkSeg=t||"none",this.state.wordLinkP=Ne.clamp(Number(n)||0,0,1)}setAmbientMotion(e){var t,n;if(this.ambientMotion=!!e,!this.ambientMotion){this.animeMotionState.k=0,this.animeMotionState.shimmerOn=!1;for(const i of this.workPanels||[])(n=(t=i==null?void 0:i.material)==null?void 0:t.uniforms)!=null&&n.uShimmer&&(i.material.uniforms.uShimmer.value=0)}}getAnimeMotionState(){var i,s;const e=this.animeActivePanel||((i=this.workPanels)==null?void 0:i[3]),t=(s=this.workCoverRecords)==null?void 0:s[3];let n=null;if(e&&(t!=null&&t.metrics)&&t.metrics.mode==="real"&&e.visible){this.camera.updateMatrixWorld(),e.updateMatrixWorld(!0);const o=t.metrics,a=o.cardW||1600,l=o.cardH||1e3,c=o.drawX/a,u=(o.drawX+o.drawW)/a,h=1-(o.drawY+o.drawH)/l,d=1-o.drawY/l,f=4.35,m=2.72,v=6.2,p=window.innerWidth,g=window.innerHeight,_=(R,U)=>{const H=(R-.5)*f,F=(U-.5)*m,Y=H/v,D=new ne(Math.sin(Y)*v,F,(Math.cos(Y)-1)*v);return D.applyMatrix4(e.matrixWorld).project(this.camera),{x:Math.round((D.x*.5+.5)*p*100)/100,y:Math.round((-D.y*.5+.5)*g*100)/100}},x=_(c,d),y=_(u,d),T=_(c,h),A=_(u,h),b=Math.min(x.x,T.x),L=Math.max(y.x,A.x),S=Math.min(x.y,y.y),M=Math.max(T.y,A.y);n={tl:x,tr:y,bl:T,br:A,left:Math.round(b*100)/100,top:Math.round(S*100)/100,right:Math.round(L*100)/100,bottom:Math.round(M*100)/100,width:Math.round((L-b)*100)/100,height:Math.round((M-S)*100)/100}}return{k:Math.round(this.animeMotionState.k*1e5)/1e5,shimmerOn:!!this.animeMotionState.shimmerOn,imageScreenRect:n}}getSetDDebugState(){var e,t,n,i;return{darkGridVisible:!!((e=this.darkGridGroup)!=null&&e.visible),darkGridOpacity:this.darkGridFloorMat?Number(this.darkGridFloorMat.uniforms.uOpacity.value.toFixed(3)):0,starCrossCount:this.starCrossCount||0,starCrossVisible:!!((t=this.starCrossPoints)!=null&&t.visible),worksBgRotationDeg:this.worksBgMesh?{x:Number(Ne.radToDeg(this.worksBgMesh.rotation.x).toFixed(1)),y:Number(Ne.radToDeg(this.worksBgMesh.rotation.y).toFixed(1)),z:Number(Ne.radToDeg(this.worksBgMesh.rotation.z).toFixed(1))}:null,markFlatMix:(i=(n=this.markMat)==null?void 0:n.uniforms)!=null&&i.uFlatMix?Number(this.markMat.uniforms.uFlatMix.value.toFixed(3)):null}}setPointerNormalized(e,t){this.isTouchDevice||this.isMobile||(this.pointer.tx=Ne.clamp(e,-1,1),this.pointer.ty=Ne.clamp(t,-1,1))}resetPointer(){this.pointer.tx=0,this.pointer.ty=0}bindEvents(){this._onResize=()=>this.handleResize(),this._onPointerMove=e=>{this.isTouchDevice||this.isMobile||e.pointerType==="touch"||(this.pointer.tx=Ne.clamp((e.clientX/window.innerWidth-.5)*2,-1,1),this.pointer.ty=Ne.clamp((e.clientY/window.innerHeight-.5)*2,-1,1))},this._onPointerLeave=()=>this.resetPointer(),window.addEventListener("resize",this._onResize),window.addEventListener("pointermove",this._onPointerMove,{passive:!0}),document.addEventListener("mouseleave",this._onPointerLeave),window.addEventListener("blur",this._onPointerLeave)}handleResize(){this.rebuildHeadMasks(!1);const e=Math.max(1,window.innerWidth),t=Math.max(1,window.innerHeight);this.isMobile=e<=768;const n=Math.min(window.devicePixelRatio||1,this.getDprCap());this.camera.aspect=e/t,this.camera.updateProjectionMatrix(),this.renderer.setPixelRatio(n),this.renderer.setSize(e,t,!1),this.composer.setPixelRatio(n),this.composer.setSize(e,t),this.isMobile&&this.tier!=="mobile"&&this.applyPerformanceTier("mobile","resize<=768");const i=this.state.disableDiveWarp?0:this.isMobile?.55:1;if(this.divePass.uniforms.uIntensity.value=i,this.starCrossMat&&(this.starCrossMat.uniforms.uDpr.value=n),this.workPanels){const s=e*n,o=t*n;for(const a of this.workPanels)a.material.uniforms.uIntensity.value=i,a.material.uniforms.uResolution.value.set(s,o)}}updateScene(e){var g,_,x,y,T,A,b,L,S,M;this.isTouchDevice||this.isMobile?(this.pointer.x=0,this.pointer.y=0):(this.pointer.x+=(this.pointer.tx-this.pointer.x)*.065,this.pointer.y+=(this.pointer.ty-this.pointer.y)*.065),this.onPointerUpdate&&this.onPointerUpdate(this.pointer.x,this.pointer.y);const t=this.state.heroVariant!=="",n=t?1:this.state.bgDark;this.currentBg.lerpColors(this.lightBg,this.darkBg,n),this.scene.background=this.currentBg;const i=t?Math.max(.36,Ne.smoothstep(this.state.bgDark,.72,.98)):Ne.smoothstep(this.state.bgDark,.72,.98);if(this.darkGridGroup&&(this.darkGridGroup.visible=i>.01,this.darkGridGroup.visible)){const R=this.state.endingBackdropVis,U=i*(this.isMobile?.78:1);this.darkGridFloorMat.uniforms.uOpacity.value=U,this.darkGridFloorMat.uniforms.uScroll.value=this.state.scrollNorm,this.darkGridFloorMat.uniforms.uTime.value=e,this.darkGridFloorMat.uniforms.uNavyMix.value=R,this.darkGridCeilMat.uniforms.uOpacity.value=U,this.darkGridCeilMat.uniforms.uScroll.value=this.state.scrollNorm,this.darkGridCeilMat.uniforms.uTime.value=e,this.darkGridCeilMat.uniforms.uNavyMix.value=R}if(this.starCrossPoints){const R=i>.12&&!this.isMobile;if(this.starCrossPoints.visible=R,R){this.starCrossMat.uniforms.uTime.value=e,this.starCrossMat.uniforms.uOpacity.value=i,this.starCrossMat.uniforms.uNavyMix.value=this.state.endingBackdropVis;const U=Math.max(this.state.collectionVisible,this.state.collectionBridgeVis*(1-this.state.worksVisible));this.starCrossMat.uniforms.uCollectionFade.value=Ne.smoothstep(U,.01,.1)}}const s=this.state.dive,a=!(this.state.heroVariant==="b"||this.state.heroVariant==="c")&&s<.94&&this.state.collectionVisible<.14&&this.state.markVisible<.1,l=this.state.heroIntro,c=this.state.heroGlint;if(this.heroBackdrop.visible=!t&&s<.98&&this.state.collectionVisible<.05&&this.state.worksVisible<.05&&this.state.markVisible<.05,this.heroBackdropMat.uniforms.uDark.value=n,this.heroBackdropMat.uniforms.uPointer.value.set(this.pointer.x,-this.pointer.y),this.contactShadow.visible=!t&&a&&s<.35,this.contactShadow.visible){const R=(1-Ne.smoothstep(s,.02,.3))*l;this.contactShadowMat.opacity=.9*R,this.contactShadow.position.x=.08+this.pointer.x*.14;const U=1+Math.sin(e*1.1)*.03;this.contactShadow.scale.set(U,U,1)}if(this.heroGroup.visible=a&&l>.01,this.heroGroup.visible){this.prismSheenMat.uniforms.uTime.value=e,this.prismSheenMat.uniforms.uOpacity.value=.96*l,this.prismSheenMat.uniforms.uGlint.value=c,this.prismSheenMat.uniforms.uPointer.value.set(this.pointer.x,this.pointer.y);const R=l<.995;this.ribbonMaterial.transparent!==R&&(this.ribbonMaterial.transparent=R,this.ribbonMaterial.needsUpdate=!0),this.ribbonMaterial.opacity=l,this.glintLight.intensity=Math.sin(c*Math.PI)*14,this.glintLight.position.y=2.6-c*5.2;const U=this.isTouchDevice||this.isMobile?0:.138,H=Math.sin(e*.48)*.22,F=Math.sin(e*.38)*.05;this.heroGroup.rotation.y=.18+H+s*2.4+this.pointer.x*U,this.heroGroup.rotation.x=F-this.pointer.y*U*.85,this.heroGroup.rotation.z=-this.pointer.x*(U*.38);const Y=(1-l)*-.45+(this.isMobile?.34:0),D=.92+l*.08,G=(1+Math.pow(s,1.55)*3.8)*D;this.heroGroup.scale.setScalar(this.isMobile?G*.72:G),this.heroGroup.position.set(this.pointer.x*(this.isMobile?0:.08),Y,s*4.4)}else this.glintLight.intensity=0;const u=(1-Ne.smoothstep(s,.02,.35))*l;this.bloomPass.strength=(this.baseBloomStrength||0)*u,this.camera.position.z=7.2-Math.sin(s*Math.PI)*2.1;const h=this.state.collectionVisible;if(this.collectionMesh.visible=h>.01,this.collectionMesh.visible){const R=this.state.collectionProgress,U=this.state.collectionDissolve;this.collectionMaterial.uniforms.uOpacity.value=h,this.collectionMaterial.uniforms.uShiftX.value=.08+R*.22,this.collectionMaterial.uniforms.uChroma.value=this.isMobile?.0024:.0038,this.collectionMaterial.uniforms.uTime.value=e,this.collectionMaterial.uniforms.uProgress.value=R,this.collectionMaterial.uniforms.uDissolve.value=U;const H=(this.isMobile?1.02:1.32+Math.sin(R*Math.PI)*.08)*(1+U*.1);this.collectionMesh.scale.setScalar(H),this.collectionMesh.position.set(0,.52-R*.1,4.45-R*.45+U*.35),this.collectionMesh.rotation.x=.17-R*.18,this.collectionMesh.rotation.y=-.34+R*.68+this.pointer.x*.04,this.collectionMesh.rotation.z=-.04+R*.08}const d=Math.max(this.state.worksVisible,this.state.collectionBridgeVis),f=this.state.worksVisible>.05?1:this.state.collectionBridgeVis;if(this.worksGalleryGroup.visible=d>.01,this.worksEntryGroup&&(this.worksEntryGroup.visible=!1),this.worksGlowMesh){const R=this.state.wordLinkEnabled&&this.state.wordLinkSeg==="book5-to-anime"?Ne.smoothstep(this.state.wordLinkP,0,.26):1,U=d*R;this.worksGlowMesh.visible=U>.01,this.worksGlowMaterial.uniforms.uOpacity.value=U}if(this.worksBgMesh&&(this.worksBgMesh.visible=d>.01&&((g=this.worksSetState)==null?void 0:g.mode)!=="reel",this.worksBgMaterial.uniforms.uOpacity.value=d),this.worksGalleryGroup.visible){const R=this.worksSetState,U=!!((_=this.workLoadedFlags)!=null&&_[3]);if(this.animeMotionState.k=0,this.animeMotionState.shimmerOn=!1,this.animeActivePanel=null,R&&R.mode==="reel"){const H=d*(R.fadeAlpha!==void 0?R.fadeAlpha:1),F=R.items||[],Y=R.scrollPos||0,D=Math.round(Y),N=(R.headMode==="anime"?"anime":"books")==="anime",ie=R.vhPos!==void 0?R.vhPos:1.6,k=this.state.worksVisible<=.05||ie<1.6,se=this.state.worksVisible<=.05?0:ie,_e=this.camera.position.z,Me=.44,X=2*Math.tan(Ne.degToRad(this.camera.fov*.5))*(_e-Me),q=X*this.camera.aspect,Q=this.isMobile?.84:.575,ee=q*Q/4.35,$=0,V=this.isMobile?.54:.28,te=this.isMobile?2.25:6.8,le=this.isMobile?.78:.72,ue=(T=(y=(x=this.workPanels)==null?void 0:x[3])==null?void 0:y.material)==null?void 0:T.uniforms;let ge=N?0:1,I=N?0:1;if(k&&this.worksEntryGroup&&this.worksEntryTiles){this.rebuildHeadMasks(!1);const J=N?this.animeWordLayout:this.worksWordLayout,B=N?this.animeReelAtlasTexture:this.worksReelAtlasTexture,be=N?this.animeWordMaskTexture:this.worksWordMaskTexture,Re=N?this.animeAssembleTexture:this.booksAssembleTexture||this.workTextures[1],Ae=Ne.clamp(se/.6,0,1),P=Ne.clamp((se-.6)/.6,0,1),E=Ne.clamp((se-1.2)/.4,0,1),j=N?Ne.smoothstep(se,1.2,1.46):E*E*(3-2*E),ve=Math.sin(P*Math.PI),fe=q*(J?J.worldWidthFrac:this.isMobile?.84:.8),me=J?fe*(J.canvasH/J.canvasW):this.isMobile?fe*.42:fe*.36;let he=$,Se=V,ke=4.35*ee,st=2.72*ee;const Ee=!!(R.targetMediaRect&&R.targetMediaRect.width>10&&R.targetMediaRect.height>10),De=N||Ee;if(Ee){const Le=Math.max(1,window.innerWidth||1440),qe=Math.max(1,window.innerHeight||900),Fe=R.targetMediaRect;he=((Fe.x+Fe.width*.5)/Le-.5)*q,Se=(.5-(Fe.y+Fe.height*.5)/qe)*X,ke=Fe.width/Le*q,st=Fe.height/qe*X}const $e=this.isMobile?-.05:-.08+this.pointer.x*.02,Qe=this.isMobile?.02:.03+this.pointer.y*.012,ze=Ne.lerp(.75,Me,Ae),ft=De?Ne.lerp($e,0,j):Ne.lerp($e,this.pointer.x*.025,j),Be=De?Ne.lerp(Qe,0,j):Ne.lerp(Qe,-.015+this.pointer.y*.015,j),rt=Ne.lerp($,he,j),W=Ne.lerp(V,Se,j),Pe=Ne.lerp(fe,ke,j),ce=Ne.lerp(me,st,j),pe=N?H*(1-Ne.smoothstep(se,1.46,1.6)):H;if(this.worksEntryGroup.visible=pe>.01,this.worksEntryGroup.position.set(rt,W,0),this.worksEntryGroup.rotation.set(Be,ft,0),this.worksGlowMaterial)if(N)this.worksGlowMaterial.uniforms.uColorA.value.set(.24,.42,.76),this.worksGlowMaterial.uniforms.uColorB.value.set(.14,.24,.48);else if(this.booksAssembleGlowColor){const Le=this.booksAssembleGlowColor;this.worksGlowMaterial.uniforms.uColorA.value.set(Le.r,Le.g,Le.b),this.worksGlowMaterial.uniforms.uColorB.value.set(Le.r,Le.g,Le.b)}else(A=this.workGlowColors)!=null&&A[0]&&(this.worksGlowMaterial.uniforms.uColorA.value.copy(this.workGlowColors[this.state.workSwapFrom||0]),this.worksGlowMaterial.uniforms.uColorB.value.copy(this.workGlowColors[this.state.workSwapTo||0]));const Oe=1-Ne.smoothstep(P,.05,.55),He=(1-Ne.smoothstep(P,0,.45))*.28,at=Ne.smoothstep(P,.05,.85)*(1-j),bt=se*2.2,tn=N?Ne.smoothstep(se,1.24,1.46):Ne.smoothstep(E,.15,.88),Ve=1.002,et=Ne.lerp(Ne.lerp(Ve,.74,at),1.002,j),xt=this.state.wordLinkEnabled&&this.state.wordLinkP<.999&&(!N&&this.state.wordLinkSeg==="col-to-book"||N&&this.state.wordLinkSeg==="book5-to-anime"),We=this.state.wordLinkP;if(Re)if(xt&&this.state.wordLinkSeg==="col-to-book"){const Le=this.isMobile?.55:1,qe=Math.max(pe,Ne.smoothstep(We,0,.22));for(const Fe of this.worksEntryTiles){const Dt=Fe.nx*Pe,mt=Fe.ny*ce,ht=Fe.col/Math.max(1,Fe.cols-1)*.54+Math.abs(Fe.ny)*.14,Yt=Ne.smoothstep(We,ht,Math.min(.98,ht+.4)),_t=1-Yt,it=(Fe.dx*.52-.32*Fe.nx)*_t*Le,Pt=(Fe.dy*.42+.16)*_t*Le,It=(-1.1-Math.abs(Fe.nx)*.58+Fe.dz*.24)*_t*Le;Fe.mesh.position.set(Dt+it,mt+Pt,ze+It),Fe.mesh.rotation.set(Fe.rx*.72*_t,(Fe.ry*.8-.52)*_t,Fe.nx*.22*_t);const kt=Ne.lerp(.58,Ve,Yt);Fe.mesh.scale.set(Pe/Fe.cols*kt,ce/Fe.rows*kt,1),Fe.mat.uniforms.uAtlasTex.value=B,Fe.mat.uniforms.uMaskTex.value=be,Fe.mat.uniforms.uPanelTex.value=Re,Fe.mat.uniforms.uCoverShift.value=bt-.32*_t,Fe.mat.uniforms.uMaskMix.value=1,Fe.mat.uniforms.uPanelMix.value=0,Fe.mat.uniforms.uOutlineAlpha.value=He*Yt,Fe.mat.uniforms.uOpacity.value=qe*Ne.smoothstep(Yt,0,.28),Fe.mat.uniforms.uRibbonScale.value=.44,Fe.mat.uniforms.uAtlasSlots.value=8,Fe.mat.uniforms.uSeamBlend.value=.08,Fe.mat.uniforms.uGridBorder.value=.035*_t}}else if(xt&&this.state.wordLinkSeg==="book5-to-anime"){const Le=this.isMobile?.52:1,qe=-q*(this.isMobile?.22:.26),Fe=-.04,Dt=fe*(this.isMobile?.44:.3),mt=Dt*1.36,ht=this.book5LinkTexture||this.booksAssembleTexture||Re,Yt=Ne.smoothstep(We,0,.14),_t=Math.sin(Ne.clamp(We/.96,0,1)*Math.PI);for(const it of this.worksEntryTiles){const Pt=it.nx*Pe,It=it.ny*ce,kt=qe+it.nx*Dt,fn=Fe+it.ny*mt,jn=it.col/Math.max(1,it.cols-1),$t=jn*.24+Math.abs(it.ny)*.08,zt=Ne.smoothstep(We,$t,Math.min(.68,$t+.36)),C=Math.sin(zt*Math.PI),Z=.4+jn*.3+Math.abs(it.ny)*.06,ae=Ne.smoothstep(We,Z,Math.min(.98,Z+.25)),oe=ae>=.5,K=oe?(ae-1)*Math.PI:ae*Math.PI;it.mesh.position.set(Ne.lerp(kt,Pt,zt)+it.dx*.24*C*Le,Ne.lerp(fn,It,zt)+it.dy*.2*C*Le,Ne.lerp(ze+.14,ze,zt)+(.42+it.dz*.22)*C*Le),it.mesh.rotation.set(it.rx*.42*C,K,0);const Ce=Ne.lerp(Dt/it.cols,Pe/it.cols*Ve,zt),Ye=Ne.lerp(mt/it.rows,ce/it.rows*Ve,zt);it.mesh.scale.set(Ce,Ye,1),it.mat.uniforms.uAtlasTex.value=B,it.mat.uniforms.uMaskTex.value=be,it.mat.uniforms.uPanelTex.value=oe?Re:ht,it.mat.uniforms.uCoverShift.value=bt,it.mat.uniforms.uMaskMix.value=Ne.smoothstep(zt,.08,.5),it.mat.uniforms.uPanelMix.value=oe?0:1,it.mat.uniforms.uOutlineAlpha.value=He*Ne.smoothstep(zt,.35,.85),it.mat.uniforms.uOpacity.value=pe*Yt,it.mat.uniforms.uRibbonScale.value=.5,it.mat.uniforms.uAtlasSlots.value=4,it.mat.uniforms.uSeamBlend.value=.08,it.mat.uniforms.uGridBorder.value=.032*_t}}else for(const Le of this.worksEntryTiles){const qe=Le.nx*Pe,Fe=Le.ny*ce,Dt=De?0:qe/6.2*j,mt=De?0:(1-Math.cos(Dt))*6.2*j,ht=this.isMobile?.42:1;Le.mesh.position.set(qe+Le.dx*at*ht,Fe+Le.dy*at*ht,ze+mt+Le.dz*at*ht-ve*.25*(1-j)),Le.mesh.rotation.set(Le.rx*at,Le.ry*at,0),Le.mesh.scale.set(Pe/Le.cols*et,ce/Le.rows*et,1),Le.mat.uniforms.uAtlasTex.value=B,Le.mat.uniforms.uMaskTex.value=be,Le.mat.uniforms.uPanelTex.value=Re,Le.mat.uniforms.uCoverShift.value=bt,Le.mat.uniforms.uMaskMix.value=Oe,Le.mat.uniforms.uPanelMix.value=tn,Le.mat.uniforms.uOutlineAlpha.value=He,Le.mat.uniforms.uOpacity.value=pe,Le.mat.uniforms.uRibbonScale.value=N?.5:.44,Le.mat.uniforms.uAtlasSlots.value=N?4:8,Le.mat.uniforms.uSeamBlend.value=.08,Le.mat.uniforms.uGridBorder.value=.035*Ne.smoothstep(P,0,.35)}if(J){const Le=this.projectPlaneRegionToScreen($,V,ze,Qe,$e,fe,me,J.glyphBoundsNorm),qe=Le.planeScreenW/J.canvasW,Fe=Le.planeScreenH/J.canvasH,Dt=Fe>0?Math.min(qe/Fe,Fe/qe):1,mt={text:J.text,lines:J.lines,fontPx:Number((J.fontPxCanvas*Fe).toFixed(2)),capHeightPx:Number((J.capHeightCanvas*Fe).toFixed(2)),squeeze:Number(Dt.toFixed(4)),bbox:{x:Le.x,y:Le.y,w:Le.w,h:Le.h}};if(N){const ht=this.projectPlaneRegionToScreen(rt,W,ze,Be,ft,Pe,ce,null);this.headMetrics.anime={word:mt,assembleRect:{x:ht.x,y:ht.y,width:ht.w,height:ht.h}}}else{const ht=this.projectPlaneRegionToScreen(rt,W,ze,Be,ft,Pe,ce,null);this.headMetrics.books={word:mt,assembleRect:{x:ht.x,y:ht.y,width:ht.w,height:ht.h}}}}ge=0,I=0}const ye=[];for(let J=-2;J<=2;J+=1){const B=D+J;if(B<0||B>=F.length)continue;const be=F[B];ye.push({delta:B-Y,tex:this.getTextureForSetItem(be,B+1),isAnime:be.featured==="anime-04"})}if(this.workPanels.forEach((J,B)=>{this.reelPanelGeo&&J.geometry!==this.reelPanelGeo&&(J.geometry=this.reelPanelGeo);const be=ye[B];if(!be){J.visible=!1,J.material.uniforms.uShimmer.value=0;return}const Re=Math.abs(be.delta),Ae=Re<.5?ge:I,P=(1-Ne.smoothstep(Re,1.42,1.84))*Ae;if(J.visible=H*P>.01,!J.visible){J.material.uniforms.uShimmer.value=0;return}J.material.uniforms.uTex.value=be.tex,J.material.uniforms.uIntensity.value=this.isMobile?.55:1;const E=be.delta*le,j=$+Math.sin(E)*te,ve=Me+(1-Math.cos(E))*te,fe=be.isAnime&&this.ambientMotion?.025*Math.max(0,1-Re*2):0,me=ee*(1-Math.min(1,Re)*.09)*(1+fe);J.position.set(j,V,ve),J.scale.setScalar(me),J.rotation.y=-E*.92+this.pointer.x*.025,J.rotation.x=-.015+this.pointer.y*.015,J.renderOrder=Re<.5?4:3;const he=1-Math.min(1,Re)*.34;if(J.material.uniforms.uOpacity.value=H*P,J.material.uniforms.uDim.value=he,J.material.uniforms.uWave.value=0,J.material.uniforms.uTime.value=e,J.material.uniforms.uClipScreenX.value=1.08,J.material.uniforms.uClipLeftScreenX.value=this.isMobile?-.05:this.state.worksClipLeftScreenX,be.isAnime){this.animeActivePanel=J,this.animeMotionState.k=fe,ue&&J!==this.workPanels[3]&&(J.material.uniforms.uImgRect.value.copy(ue.uImgRect.value),J.material.uniforms.uWaterA.value.copy(ue.uWaterA.value),J.material.uniforms.uWaterB.value.copy(ue.uWaterB.value),J.material.uniforms.uWaterFeather.value.copy(ue.uWaterFeather.value),J.material.uniforms.uWaterXCut.value.copy(ue.uWaterXCut.value));const Se=this.ambientMotion&&U&&Re<.5;J.material.uniforms.uShimmer.value=Se?1:0,this.animeMotionState.shimmerOn=Se}else J.material.uniforms.uShimmer.value=0}),this.worksGlowMesh&&(this.worksGlowMesh.position.set($,V,-2.65),this.worksGlowMesh.scale.setScalar(this.isMobile?.65:1.05)),this.worksBgMesh){const J=this.camera.position.z- -2.55,be=2*Math.tan(Ne.degToRad(this.camera.fov*.5))*J*this.camera.aspect*1.12/12.2;this.worksBgMesh.position.set(0,V,-2.55),this.worksBgMesh.rotation.set(.06,this.pointer.x*.03,-.03),this.worksBgMesh.scale.setScalar(be),this.worksBgMaterial.uniforms.uOpacity.value=H*.45,this.worksBgMaterial.uniforms.uClipLeftScreenX.value=this.isMobile?-.05:this.state.worksClipLeftScreenX}}else if(R){const H=R.fadeAlpha!==void 0?R.fadeAlpha:1,F=d*H,Y=Math.sin((R.swapFrac||0)*Math.PI),D=R.waveIntensity!==void 0?R.waveIntensity:1,G=[];if(R.mode==="gate"){const ie=[this.workTextures[0],this.workTextures[1],this.workTextures[3]],k=R.gateActiveIndex||0;for(let se=0;se<3;se+=1)G.push({delta:se-k,tex:ie[se],isAnime:!1,dimOverride:se===k?1:.42})}else if(R.mode==="end"){const ie=`__end_${R.categoryKey}_${((b=R.items)==null?void 0:b.length)||0}`,k=this.getOrCreateDynamicTexture(ie,se=>{jT(se,R.categoryBadge||R.categoryKey,R.endSubtitle||"")});if(R.items&&R.items.length>0){const se=R.items.length-1;G.push({delta:-1,tex:this.getTextureForSetItem(R.items[se],se+1),isAnime:!1})}G.push({delta:0,tex:k,isAnime:!1})}else{const ie=R.items||[],k=R.scrollPos||0,se=Math.round(k);for(let _e=-2;_e<=2;_e+=1){const Me=se+_e;if(Me<0||Me>=ie.length)continue;const X=ie[Me];G.push({delta:Me-k,tex:this.getTextureForSetItem(X,Me+1),isAnime:X.featured==="anime-04"})}}const N=(M=(S=(L=this.workPanels)==null?void 0:L[3])==null?void 0:S.material)==null?void 0:M.uniforms;if(this.isMobile){const ie=this.camera.position.z-.4,k=2*Math.tan(Ne.degToRad(this.camera.fov*.5))*ie*this.camera.aspect,se=Math.min(.62,k*.9/4.35);let _e=-1,Me=1/0;for(let X=0;X<G.length;X+=1){const q=Math.abs(G[X].delta);q<Me&&(Me=q,_e=X)}if(this.workPanels.forEach((X,q)=>{if(q!==_e||!G[q]){X.visible=!1,X.material.uniforms.uShimmer.value=0;return}const Q=G[q];X.visible=F>.008,X.material.uniforms.uTex.value=Q.tex,X.material.uniforms.uIntensity.value=D;const ee=Q.isAnime&&this.ambientMotion?.03*Math.max(0,1-Math.abs(Q.delta)*2):0,$=1+ee;if(X.position.set(0,1.05,.4),X.scale.set(se*$,se*$,se*.15*$),X.rotation.set(-.02,.04,0),X.material.uniforms.uOpacity.value=F,X.material.uniforms.uDim.value=Q.dimOverride!==void 0?Q.dimOverride:1,X.material.uniforms.uWave.value=Y,X.material.uniforms.uTime.value=e,X.material.uniforms.uClipScreenX.value=1.08,X.material.uniforms.uClipLeftScreenX.value=-.05,Q.isAnime){this.animeActivePanel=X,this.animeMotionState.k=ee,N&&X!==this.workPanels[3]&&(X.material.uniforms.uImgRect.value.copy(N.uImgRect.value),X.material.uniforms.uWaterA.value.copy(N.uWaterA.value),X.material.uniforms.uWaterB.value.copy(N.uWaterB.value),X.material.uniforms.uWaterFeather.value.copy(N.uWaterFeather.value),X.material.uniforms.uWaterXCut.value.copy(N.uWaterXCut.value));const V=Y*D,te=this.ambientMotion&&U&&V<=.002&&Math.abs(Q.delta)<.5;X.material.uniforms.uShimmer.value=te?1:0,this.animeMotionState.shimmerOn=te}else X.material.uniforms.uShimmer.value=0}),this.worksGlowMesh&&(this.worksGlowMesh.position.set(0,1.05,-2.5),this.worksGlowMesh.scale.setScalar(se*1.15)),this.worksBgMesh){const X=this.camera.position.z- -2.55,q=2*Math.tan(Ne.degToRad(this.camera.fov*.5))*X*this.camera.aspect,Q=Math.min(.76,q*.96/12.2);this.worksBgMesh.position.set(0,1.08,-2.55),this.worksBgMesh.rotation.set(.03,.08,-.02),this.worksBgMesh.scale.setScalar(Q),this.worksBgMaterial.uniforms.uOpacity.value=F*.52,this.worksBgMaterial.uniforms.uClipLeftScreenX.value=-.05}}else{const ie=Ne.clamp(this.camera.aspect/1.6,.78,1.1),k=-1.08*ie,se=.36,_e=.44,Me=4.45*ie,X=.7,q=Ne.lerp(.88,1,f),Q=(1-f)*.42;if(this.workPanels.forEach((ee,$)=>{const V=G[$];if(!V){ee.visible=!1,ee.material.uniforms.uShimmer.value=0;return}const te=Math.abs(V.delta),le=1-Ne.smoothstep(te,1.38,1.72);if(ee.visible=F*le>.01,!ee.visible){ee.material.uniforms.uShimmer.value=0;return}ee.material.uniforms.uTex.value=V.tex,ee.material.uniforms.uIntensity.value=D;const ue=V.delta*X+Q,ge=k+Math.sin(ue)*Me,I=_e-Me+Math.cos(ue)*Me,ye=V.isAnime&&this.ambientMotion?.03*Math.max(0,1-te*2):0,J=1+ye,B=ie*q*(1-Math.min(1,te)*.16)*J;ee.position.set(ge,se,I),ee.scale.setScalar(B),ee.rotation.y=.16-ue*.72+this.pointer.x*.04,ee.rotation.x=-.025+this.pointer.y*.02,ee.renderOrder=te<.5?4:3;const be=V.dimOverride!==void 0?V.dimOverride:1-Math.min(1,te)*.36,Re=te<.85?Y*(1-te*.5):0;if(ee.material.uniforms.uOpacity.value=F*le,ee.material.uniforms.uDim.value=be,ee.material.uniforms.uWave.value=Re,ee.material.uniforms.uTime.value=e,ee.material.uniforms.uClipScreenX.value=this.state.worksClipScreenX,ee.material.uniforms.uClipLeftScreenX.value=this.state.worksClipLeftScreenX,V.isAnime){this.animeActivePanel=ee,this.animeMotionState.k=ye,N&&ee!==this.workPanels[3]&&(ee.material.uniforms.uImgRect.value.copy(N.uImgRect.value),ee.material.uniforms.uWaterA.value.copy(N.uWaterA.value),ee.material.uniforms.uWaterB.value.copy(N.uWaterB.value),ee.material.uniforms.uWaterFeather.value.copy(N.uWaterFeather.value),ee.material.uniforms.uWaterXCut.value.copy(N.uWaterXCut.value));const Ae=Re*D,P=this.ambientMotion&&U&&Ae<=.002&&te<.5;ee.material.uniforms.uShimmer.value=P?1:0,this.animeMotionState.shimmerOn=P}else ee.material.uniforms.uShimmer.value=0}),this.worksGlowMesh&&(this.worksGlowMesh.position.set(k,.28,-2.65),this.worksGlowMesh.scale.setScalar(ie)),this.worksBgMesh){const ee=this.camera.position.z- -2.55,V=2*Math.tan(Ne.degToRad(this.camera.fov*.5))*ee*this.camera.aspect*1.18/12.2;this.worksBgMesh.position.set(-.55*ie,.22,-2.55),this.worksBgMesh.rotation.set(.085,.28+this.pointer.x*.035,-.055),this.worksBgMesh.scale.setScalar(V),this.worksBgMaterial.uniforms.uClipLeftScreenX.value=this.state.worksClipLeftScreenX}}}else{const H=Math.min(this.workPanels.length,this.data.works.length),F=this.state.worksScrollPos,Y=Math.sin(this.state.workSwap*Math.PI),D=Math.round(F)%H,G=this.ambientMotion?.03*Ne.smoothstep(F,2.5,3):0;if(this.animeMotionState.k=G,this.animeMotionState.shimmerOn=!1,this.isMobile){const N=this.camera.position.z-.4,ie=2*Math.tan(Ne.degToRad(this.camera.fov*.5))*N*this.camera.aspect,k=Math.min(.62,ie*.9/4.35);if(this.workPanels.forEach((se,_e)=>{const Me=_e===D;if(se.visible=Me,!Me){_e===3&&(se.material.uniforms.uShimmer.value=0);return}const X=_e===3?1+G:1;if(se.position.set(0,1.05,.4),se.scale.set(k*X,k*X,k*.15*X),se.rotation.set(-.02,.04,0),se.material.uniforms.uOpacity.value=d,se.material.uniforms.uDim.value=1,se.material.uniforms.uWave.value=Y,se.material.uniforms.uTime.value=e,se.material.uniforms.uClipScreenX.value=1.08,se.material.uniforms.uClipLeftScreenX.value=-.05,_e===3){const q=Y*(se.material.uniforms.uIntensity.value||1),Q=this.ambientMotion&&U&&q<=.002&&Math.abs(3-F)<.5;se.material.uniforms.uShimmer.value=Q?1:0,this.animeMotionState.shimmerOn=Q}}),this.worksGlowMesh&&(this.worksGlowMesh.position.set(0,1.05,-2.5),this.worksGlowMesh.scale.setScalar(k*1.15)),this.worksBgMesh){const se=this.camera.position.z- -2.55,_e=2*Math.tan(Ne.degToRad(this.camera.fov*.5))*se*this.camera.aspect,Me=Math.min(.76,_e*.96/12.2);this.worksBgMesh.position.set(0,1.08,-2.55),this.worksBgMesh.rotation.set(.03,.08,-.02),this.worksBgMesh.scale.setScalar(Me),this.worksBgMaterial.uniforms.uOpacity.value=d*.52,this.worksBgMaterial.uniforms.uClipLeftScreenX.value=-.05}}else{const N=Ne.clamp(this.camera.aspect/1.6,.78,1.1),ie=-1.08*N,k=.36,se=.44,_e=4.45*N,Me=.7,X=Ne.lerp(.88,1,f),q=(1-f)*.42;if(this.workPanels.forEach((Q,ee)=>{let $=ee-F;for(;$>H*.5;)$-=H;for(;$<=-H*.5;)$+=H;const V=Math.abs($),te=1-Ne.smoothstep(V,1.38,1.72);if(Q.visible=te>.01,!Q.visible){ee===3&&(Q.material.uniforms.uShimmer.value=0);return}const le=$*Me+q,ue=ie+Math.sin(le)*_e,ge=se-_e+Math.cos(le)*_e,I=ee===3?1+G:1,ye=N*X*(1-Math.min(1,V)*.16)*I;Q.position.set(ue,k,ge),Q.scale.setScalar(ye),Q.rotation.y=.16-le*.72+this.pointer.x*.04,Q.rotation.x=-.025+this.pointer.y*.02,Q.renderOrder=V<.5?4:3;const J=1-Math.min(1,V)*.36,B=V<.85?Y*(1-V*.5):0;if(Q.material.uniforms.uOpacity.value=d*te,Q.material.uniforms.uDim.value=J,Q.material.uniforms.uWave.value=B,Q.material.uniforms.uTime.value=e,Q.material.uniforms.uClipScreenX.value=this.state.worksClipScreenX,Q.material.uniforms.uClipLeftScreenX.value=this.state.worksClipLeftScreenX,ee===3){const be=B*(Q.material.uniforms.uIntensity.value||1),Re=this.ambientMotion&&U&&be<=.002&&V<.5;Q.material.uniforms.uShimmer.value=Re?1:0,this.animeMotionState.shimmerOn=Re}}),this.worksGlowMesh&&(this.worksGlowMesh.position.set(ie,.28,-2.65),this.worksGlowMesh.scale.setScalar(N)),this.worksBgMesh){const Q=this.camera.position.z- -2.55,$=2*Math.tan(Ne.degToRad(this.camera.fov*.5))*Q*this.camera.aspect*1.18/12.2;this.worksBgMesh.position.set(-.55*N,.22,-2.55),this.worksBgMesh.rotation.set(.085,.28+this.pointer.x*.035,-.055),this.worksBgMesh.scale.setScalar($),this.worksBgMaterial.uniforms.uClipLeftScreenX.value=this.state.worksClipLeftScreenX}}}}if(this.endingBackdropMesh){const R=this.state.endingBackdropVis;this.endingBackdropMesh.visible=R>.005,this.endingBackdropMesh.visible&&(this.endingBackdropMat.uniforms.uOpacity.value=R)}const m=this.state.markVisible,v=this.state.markProgress,p=m>.01&&v<.77;if(this.markGroup.visible=p,p){const R=Math.max(1,window.innerWidth),U=Math.max(1,window.innerHeight),H=this.camera.position.z,F=2*Math.tan(Ne.degToRad(this.camera.fov*.5))*H,Y=F*(R/U),D=this.markTargetRect||{left:R*.04,top:U*.36,width:R*.08,height:U*.16},G=((D.left+D.width*.5)/R-.5)*Y,N=(.5-(D.top+D.height*.5)/U)*F,ie=D.width/R*Y,k=D.height/U*F,se=0,_e=.06*F,Me=this.isMobile?1.55:1.75,X=ie*Me,q=k*Me,Q=Math.min(ie,k)*.24;if(v<=.25){const ee=v/.25,$=ee*ee*(3-2*ee),V=$*.42;this.markGroup.position.set(Ne.lerp(se,G,V),Ne.lerp(_e,N,V),Ne.lerp(.28,.14,$)),this.markGroup.scale.set(Ne.lerp(X,ie,V),Ne.lerp(q,k,V),Q),this.markGroup.rotation.set(Math.sin(ee*Math.PI)*.22,Ne.lerp(-Math.PI*1.72,-.34,$),Math.sin(ee*Math.PI)*-.06),this.markMat.uniforms.uFlatMix.value=0,this.markEdgesMat.opacity=.4*m}else if(v<=.4){const ee=(v-.25)/.15,$=1-Math.pow(1-ee,3),V=Ne.lerp(.42,1,$);this.markGroup.position.set(Ne.lerp(se,G,V),Ne.lerp(_e,N,V),Ne.lerp(.14,0,$)),this.markGroup.scale.set(Ne.lerp(X,ie,V),Ne.lerp(q,k,V),Ne.lerp(Q,.004,$)),this.markGroup.rotation.set(0,Ne.lerp(-.34,0,$),0),this.markMat.uniforms.uFlatMix.value=$*$,this.markEdgesMat.opacity=Ne.lerp(.4,0,$)*m}else this.markGroup.position.set(G,N,0),this.markGroup.scale.set(ie,k,.004),this.markGroup.rotation.set(0,0,0),this.markMat.uniforms.uFlatMix.value=1,this.markEdgesMat.opacity=0;this.markMat.uniforms.uOpacity.value=m}this.divePass.uniforms.uTime.value=e,this.divePass.uniforms.uDive.value=s}startBenchmark(){return this.benchSamples=[],this.benchStartMs=performance.now(),this.benchActive=!0,{startedAtMs:Math.round(this.benchStartMs),tier:this.tier}}stopBenchmark(){this.benchActive=!1;const e=Math.round(performance.now()-(this.benchStartMs||performance.now())),t=this.benchSamples||[],n=t.length?t.reduce((l,c)=>l+c,0)/t.length:0,i=[...t].sort((l,c)=>l-c),s=i.length?i[Math.floor(i.length*.1)]:0,o=i.length?i[0]:0,a=i.length?i[i.length-1]:0;return{durationMs:e,samples:t.length,avgFps:Math.round(n*10)/10,p10Fps:Math.round(s*10)/10,minFps:Math.round(o*10)/10,maxFps:Math.round(a*10)/10,tier:this.tier,tierHistory:this.tierHistory}}animate(){if(this.disposed)return;this.rafId=window.requestAnimationFrame(()=>this.animate());const e=performance.now(),t=e-this.lastFrameTime;if(this.lastFrameTime=e,t>0&&t<250){const i=1e3/t;this.benchActive&&this.benchSamples.push(i),this.fpsSamples.push(i),this.fpsSamples.length>360&&this.fpsSamples.shift();const s=this.fpsSamples.slice(-90),o=s.reduce((a,l)=>a+l,0)/s.length;this.checkAutoPerformanceTier(e,o),window.__TAN_ARCHIVE_METRICS__={webglActive:!0,avgFps:Math.round(o*10)/10,samples:this.fpsSamples.length,tier:this.tier,tierHistory:this.tierHistory,dispersion:this.ribbonMaterial.dispersion,bloomStrength:Math.round(this.bloomPass.strength*100)/100,transmissionScale:this.renderer.transmissionResolutionScale,ribbonTiltDeg:{y:Math.round(Ne.radToDeg(this.pointer.x*(this.isTouchDevice||this.isMobile?0:.138))*10)/10,x:Math.round(Ne.radToDeg(-this.pointer.y*(this.isTouchDevice||this.isMobile?0:.138*.85))*10)/10}}}const n=this.state.freezeTime?0:this.clock.getElapsedTime();this.updateScene(n),this.composer.render()}dispose(){var e,t,n;this.disposed=!0,this.rafId&&window.cancelAnimationFrame(this.rafId),window.removeEventListener("resize",this._onResize),window.removeEventListener("pointermove",this._onPointerMove),document.removeEventListener("mouseleave",this._onPointerLeave),window.removeEventListener("blur",this._onPointerLeave),(e=this.composer)==null||e.dispose(),(t=this.envRT)==null||t.dispose(),(n=this.renderer)==null||n.dispose()}}const ZT=2,JT=46,QT=1,eE=1,hi={manga:ZT,manhwa:JT,anime:QT,characters:eE},tE="modulepreload",nE=function(r,e){return new URL(r,e).href},A0={},iE=function(e,t,n){let i=Promise.resolve();if(t&&t.length>0){let o=function(u){return Promise.all(u.map(h=>Promise.resolve(h).then(d=>({status:"fulfilled",value:d}),d=>({status:"rejected",reason:d}))))};const a=document.getElementsByTagName("link"),l=document.querySelector("meta[property=csp-nonce]"),c=(l==null?void 0:l.nonce)||(l==null?void 0:l.getAttribute("nonce"));i=o(t.map(u=>{if(u=nE(u,n),u in A0)return;A0[u]=!0;const h=u.endsWith(".css"),d=h?'[rel="stylesheet"]':"";if(!!n)for(let v=a.length-1;v>=0;v--){const p=a[v];if(p.href===u&&(!h||p.rel==="stylesheet"))return}else if(document.querySelector(`link[href="${u}"]${d}`))return;const m=document.createElement("link");if(m.rel=h?"stylesheet":tE,h||(m.as="script"),m.crossOrigin="",m.href=u,c&&m.setAttribute("nonce",c),document.head.appendChild(m),h)return new Promise((v,p)=>{m.addEventListener("load",v),m.addEventListener("error",()=>p(new Error(`Unable to preload CSS for ${u}`)))})}))}function s(o){const a=new Event("vite:preloadError",{cancelable:!0});if(a.payload=o,window.dispatchEvent(a),!a.defaultPrevented)throw o}return i.then(o=>{for(const a of o||[])a.status==="rejected"&&s(a.reason);return e().catch(s)})},qu=["reading-5","reading-19","reading-27","reading-42","reading-48","reading-49","reading-57","reading-60","reading-68"],cl=/[\u0E00-\u0E7F]/;function ju(r){return String(r||"").normalize("NFKC").toLowerCase().replace(/['’‘`´]/g,"").replace(new RegExp("(?<=\\d),(?=\\d)","g"),"").replace(/[.,!?():"–—-]/g," ").replace(/\s+/g," ").trim()}function rE(r){return Array.from(r.querySelectorAll('a[href], button:not([disabled]), input:not([disabled]), [tabindex]:not([tabindex="-1"])')).filter(e=>!e.hidden&&e.offsetParent!==null)}function sE({sheetEl:r,getLenis:e,getCurrentCategory:t,getCurrentItemIndex:n,jumpToCategoryItem:i,isReducedMotion:s,refreshScrollTrigger:o}){const a=r.querySelector(".category-sheet-backdrop"),l=document.getElementById("category-sheet-title"),c=document.getElementById("category-sheet-count"),u=document.getElementById("category-sheet-back"),h=document.getElementById("category-sheet-close"),d=document.getElementById("category-sheet-search-wrap"),f=document.getElementById("category-sheet-search-input"),m=document.getElementById("category-sheet-search-clear"),v=document.getElementById("category-sheet-search-status"),p=document.getElementById("category-sheet-body"),g=[document.getElementById("main-content"),document.getElementById("site-header"),document.getElementById("site-section-rail"),document.getElementById("index-overlay")].filter(Boolean);let _=null,x=!1,y=null,T=null,A="closed",b=null,L=0,S=null,M="",R=[],U=0,H=0,F=0,Y=[],D=null,G=null;async function N(){if(!_){const $=await iE(()=>Promise.resolve().then(()=>mE),void 0,import.meta.url),V=$.default||$,te=new Set(Array.isArray(qu)?qu:[]),le={};for(const[ue,ge]of Object.entries(V.categories||{})){const I=Array.isArray(ge.items)?ge.items.filter(J=>!te.has(J.key)):[],ye={...ge,items:I};ue==="comics"&&(ye.mangaCount=I.filter(J=>String(J.subCategory||"").toUpperCase()==="MANGA").length,ye.manhwaCount=I.filter(J=>String(J.subCategory||"").toUpperCase()==="MANHWA").length),le[ue]=ye}_={...V,categories:le}}return _}function ie($){if($){Y=g.map(V=>({el:V,wasInert:!!V.inert}));for(const{el:V}of Y)V.inert=!0}else{for(const{el:V,wasInert:te}of Y)V.inert=te;Y=[]}}function k($,V){const te=document.createElement("li");te.className="sheet-row",te.dataset.itemKey=$.key;const le=document.createElement("button");le.type="button",le.className="sheet-row-btn",le.dataset.itemKey=$.key;const ue=document.createElement("span");ue.className="sheet-row-text";const ge=document.createElement("span");if(ge.className="sheet-row-title",ge.textContent=$.title,cl.test($.title)&&(ge.lang="th"),ue.appendChild(ge),$.as_noted){const Re=document.createElement("span");Re.className="sheet-row-sub";const Ae=document.createElement("span");Ae.className="sheet-row-sub-label",Ae.textContent="As noted · ";const P=document.createElement("span");P.textContent=$.as_noted,cl.test($.as_noted)&&(P.lang="th"),Re.append(Ae,P),ue.appendChild(Re)}if($.publisher_title){const Re=document.createElement("span");Re.className="sheet-row-sub";const Ae=document.createElement("span");Ae.className="sheet-row-sub-label",Ae.textContent="Publisher title · ";const P=document.createElement("span");P.textContent=$.publisher_title,Re.append(Ae,P),ue.appendChild(Re)}const I=document.createElement("span");I.className="sheet-row-meta";let ye=!1;if($.subCategory){const Re=document.createElement("span");Re.className="sheet-badge",Re.textContent=$.subCategory,I.appendChild(Re),ye=!0}for(const Re of $.badges||[]){const Ae=document.createElement("span");Ae.className="sheet-badge",Ae.textContent=Re,I.appendChild(Ae),ye=!0}if($.platform){const Re=document.createElement("span");Re.className="sheet-platform",Re.textContent=$.platform,I.appendChild(Re),ye=!0}ye&&ue.appendChild(I);const J=document.createElement("span");if(J.className="sheet-row-right",$.featured){const Re=document.createElement("span");Re.className="sheet-featured-pill",Re.textContent="FEATURED",J.appendChild(Re)}const B=document.createElement("span");B.className="sheet-row-chevron",B.setAttribute("aria-hidden","true"),B.textContent="›",J.appendChild(B),le.append(ue,J),le.addEventListener("click",()=>Me($,V)),te.appendChild(le);const be=ju([$.title,$.as_noted,$.publisher_title].filter(Boolean).join(" "));return{item:$,itemIdx:V,li:te,btn:le,searchHaystack:be}}function se($){M=$;const V=ju($),te=V?V.split(" "):[],le=R.length;let ue=0;for(const I of R){const ye=te.length===0||te.every(J=>I.searchHaystack.includes(J));I.li.hidden=!ye,ye&&(ue+=1)}v&&(v.textContent=`${ue} of ${le}`),m&&(m.hidden=$.length===0);const ge=p.querySelector(".sheet-empty");ge&&(ue===0?(ge.querySelector(".sheet-empty-msg").textContent=`No titles match “${$.trim()}”`,ge.hidden=!1):ge.hidden=!0)}function _e({restoreScroll:$=!1,focusKey:V=null}={}){A="list";const te=T,le=te.items.length;u.hidden=!0,l.textContent=te.badge,l.hidden=!1,c.textContent=`${le} ${le===1?"title":"titles"}`,c.hidden=!1;const ue=le>12;d.hidden=!ue,ue&&(f.value=M),p.innerHTML="";const ge=document.createElement("ol");ge.className="sheet-list";const I=document.createDocumentFragment();if(R=te.items.map((ye,J)=>{const B=k(ye,J);return I.appendChild(B.li),B}),ge.appendChild(I),p.appendChild(ge),ue){const ye=document.createElement("div");ye.className="sheet-empty",ye.hidden=!0;const J=document.createElement("p");J.className="sheet-empty-msg";const B=document.createElement("button");B.type="button",B.className="sheet-action-btn",B.textContent="Clear search",B.addEventListener("click",()=>{f.value="",se(""),f.focus()}),ye.append(J,B),p.appendChild(ye),se(M)}if($?p.scrollTop=L:p.scrollTop=0,V){const ye=p.querySelector(`button[data-item-key="${CSS.escape(V)}"]`);if(ye){ye.focus({preventScroll:!0});return}}l.focus({preventScroll:!0})}function Me($,V){if(!x||!T)return;L=p.scrollTop,S=$.key,A="detail",u.textContent=`‹ All ${T.label}`,u.hidden=!1,l.textContent=$.title,l.hidden=!0,c.hidden=!0,d.hidden=!0,p.innerHTML="";const te=document.createElement("div");te.className="sheet-detail";const le=document.createElement("span");le.className="sheet-detail-kicker",le.textContent=$.subCategory||T.badge,te.appendChild(le);const ue=document.createElement("h3");if(ue.className="sheet-detail-title",ue.textContent=$.title,cl.test($.title)&&(ue.lang="th"),te.appendChild(ue),$.as_noted){const ye=document.createElement("p");ye.className="sheet-detail-sub";const J=document.createElement("span");J.className="sheet-row-sub-label",J.textContent="As noted · ";const B=document.createElement("span");B.textContent=$.as_noted,cl.test($.as_noted)&&(B.lang="th"),ye.append(J,B),te.appendChild(ye)}if($.publisher_title){const ye=document.createElement("p");ye.className="sheet-detail-sub";const J=document.createElement("span");J.className="sheet-row-sub-label",J.textContent="Publisher title · ";const B=document.createElement("span");B.textContent=$.publisher_title,ye.append(J,B),te.appendChild(ye)}if($.platform){const ye=document.createElement("p");ye.className="sheet-detail-platform",ye.textContent=$.platform,te.appendChild(ye)}if(Array.isArray($.badges)&&$.badges.length>0){const ye=document.createElement("div");ye.className="sheet-detail-badges";for(const J of $.badges){const B=document.createElement("span");B.className="sheet-badge",B.textContent=J,ye.appendChild(B)}te.appendChild(ye)}if($.note_short){const ye=document.createElement("p");ye.className="sheet-detail-note",ye.textContent=$.note_short,cl.test($.note_short)&&(ye.lang="th"),te.appendChild(ye)}const ge=document.createElement("div");if(ge.className="sheet-detail-actions",y!=="characters"){const ye=document.createElement("button");ye.type="button",ye.className="sheet-action-btn sheet-action-btn--primary",ye.textContent="Show in Works ↗",ye.addEventListener("click",()=>{ee({restoreFocus:!0,jumpTarget:{category:y,itemIndex:V}})}),ge.appendChild(ye)}const I=document.createElement("button");I.type="button",I.className="sheet-action-btn",I.textContent="Back to list",I.addEventListener("click",()=>X({fromPopstate:!1})),ge.appendChild(I),te.appendChild(ge),p.appendChild(te),p.scrollTop=0,window.history.pushState({tanSheet:y,level:"detail",key:$.key},""),U=2,u.focus({preventScroll:!0})}function X({fromPopstate:$=!1}={}){!x||A!=="detail"||(!$&&U===2?(H+=1,U=1,window.history.back()):$&&(U=Math.max(1,U-1)),_e({restoreScroll:!0,focusKey:S}))}async function q($,V=null){var ge,I;if(x)return;const te=performance.now(),le=await N(),ue=(ge=le==null?void 0:le.categories)==null?void 0:ge[$];!ue||!Array.isArray(ue.items)||ue.items.length<=1||(b={scrollY:window.scrollY,category:t(),itemIndex:n(),triggerEl:V||document.activeElement,width:window.innerWidth,height:window.innerHeight},y=$,T=ue,M="",L=0,S=null,x=!0,"scrollRestoration"in window.history&&(D=window.history.scrollRestoration,window.history.scrollRestoration="manual"),(I=e())==null||I.stop(),document.documentElement.classList.add("sheet-open"),ie(!0),r.hidden=!1,r.classList.toggle("is-reduced-motion",s()),_e({restoreScroll:!1}),r.classList.add("is-open"),window.history.pushState({tanSheet:$,level:"list"},""),U=1,F=Number((performance.now()-te).toFixed(2)))}function Q($){if(!$)return;i($.category,$.itemIndex);const V=document.getElementById("scene-works");V&&(V.hasAttribute("tabindex")||V.setAttribute("tabindex","-1"),V.focus({preventScroll:!0}))}function ee({fromPopstate:$=!1,restoreFocus:V=!0,jumpTarget:te=null}={}){var ye,J,B;if(!x)return;const le=b,ue=U;x=!1,A="closed",y=null,T=null,U=0,r.classList.remove("is-open"),r.hidden=!0,p.innerHTML="",R=[],document.documentElement.classList.remove("sheet-open"),ie(!1),(ye=e())==null||ye.start();const ge=le&&(window.innerWidth!==le.width||window.innerHeight!==le.height),I=!!te&&(!le||te.category!==le.category||te.itemIndex!==le.itemIndex);!$&&ue>0?(H+=1,I&&(G=te),window.history.go(-ue),I?window.setTimeout(()=>{if(G){const be=G;G=null,Q(be)}D!==null&&"scrollRestoration"in window.history&&(window.history.scrollRestoration=D,D=null)},60):window.setTimeout(()=>{D!==null&&"scrollRestoration"in window.history&&(window.history.scrollRestoration=D,D=null)},60)):(I&&Q(te),D!==null&&"scrollRestoration"in window.history&&(window.history.scrollRestoration=D,D=null)),ge&&!I&&((B=(J=e())==null?void 0:J.resize)==null||B.call(J),o==null||o(),i(le.category,le.itemIndex),window.requestAnimationFrame(()=>{var be,Re;(Re=(be=e())==null?void 0:be.resize)==null||Re.call(be),o==null||o(),i(le.category,le.itemIndex)})),!I&&V&&(le!=null&&le.triggerEl)&&document.contains(le.triggerEl)&&le.triggerEl.focus({preventScroll:!0}),b=null}return a==null||a.addEventListener("click",()=>ee({fromPopstate:!1,restoreFocus:!0})),h==null||h.addEventListener("click",()=>ee({fromPopstate:!1,restoreFocus:!0})),u==null||u.addEventListener("click",()=>X({fromPopstate:!1})),f==null||f.addEventListener("input",()=>{se(f.value)}),m==null||m.addEventListener("click",()=>{f.value="",se(""),f.focus()}),r.addEventListener("wheel",$=>{$.stopPropagation(),p.contains($.target)||$.preventDefault()},{passive:!1}),r.addEventListener("touchmove",$=>{$.stopPropagation(),p.contains($.target)||$.preventDefault()},{passive:!1}),document.addEventListener("keydown",$=>{if(x){if($.key==="Escape"){if($.preventDefault(),$.stopImmediatePropagation(),A==="list"&&f&&document.activeElement===f&&f.value.length>0){f.value="",se(""),f.focus();return}ee({fromPopstate:!1,restoreFocus:!0});return}if($.key==="Tab"){const V=rE(r);if(V.length===0)return;const te=V[0],le=V[V.length-1];r.contains(document.activeElement)?$.shiftKey&&document.activeElement===te?($.preventDefault(),le.focus()):!$.shiftKey&&document.activeElement===le&&($.preventDefault(),te.focus()):($.preventDefault(),($.shiftKey?le:te).focus())}}},!0),window.addEventListener("popstate",()=>{if(H>0){if(H-=1,G){const $=G;G=null,Q($)}return}x&&(A==="detail"?X({fromPopstate:!0}):ee({fromPopstate:!0,restoreFocus:!0}))}),{open:q,close:ee,loadData:N,isOpen:()=>x,getState:()=>{var $;return{open:x,category:y,level:A,count:(($=T==null?void 0:T.items)==null?void 0:$.length)||0,visibleCount:R.filter(V=>!V.li.hidden).length,searchQuery:M,loaded:!!_,openDurationMs:F,pushedDepth:U}}}}const Bo=[{key:"anime-attack-on-titan",title:"Attack on Titan",year:2013,format:"TV"},{key:"anime-death-note",title:"Death Note",year:2006,format:"TV"},{key:"anime-fullmetal-alchemist-brotherhood",title:"Fullmetal Alchemist: Brotherhood",year:2009,format:"TV"},{key:"anime-one-punch-man",title:"One Punch Man",year:2015,format:"TV"},{key:"anime-demon-slayer",title:"Demon Slayer: Kimetsu no Yaiba",year:2019,format:"TV"},{key:"anime-my-hero-academia",title:"My Hero Academia",year:2016,format:"TV"},{key:"anime-sword-art-online",title:"Sword Art Online",year:2012,format:"TV"},{key:"anime-hunter-x-hunter-2011",title:"Hunter x Hunter (2011)",year:2011,format:"TV"},{key:"anime-naruto",title:"Naruto",year:2002,format:"TV"},{key:"anime-jujutsu-kaisen",title:"Jujutsu Kaisen",year:2020,format:"TV"},{key:"anime-tokyo-ghoul",title:"Tokyo Ghoul",year:2014,format:"TV"},{key:"anime-your-name",title:"Your Name.",year:2016,format:"Movie"},{key:"anime-steins-gate",title:"Steins;Gate",year:2011,format:"TV"},{key:"anime-one-piece",title:"One Piece",year:1999,format:"TV"},{key:"anime-a-silent-voice",title:"A Silent Voice",year:2016,format:"Movie"},{key:"anime-no-game-no-life",title:"No Game No Life",year:2014,format:"TV"},{key:"anime-re-zero",title:"Re:Zero − Starting Life in Another World",year:2016,format:"TV"},{key:"anime-code-geass",title:"Code Geass: Lelouch of the Rebellion",year:2006,format:"TV"},{key:"anime-your-lie-in-april",title:"Your Lie in April",year:2014,format:"TV"},{key:"anime-toradora",title:"Toradora!",year:2008,format:"TV"}],oE=["book-and-then-there-were-none","book-murder-on-the-orient-express","book-the-murder-of-roger-ackroyd","book-death-on-the-nile","book-the-decagon-house-murders","book-the-honjin-murders","book-the-tokyo-zodiac-murders","book-the-devotion-of-suspect-x","book-out","book-the-girl-with-the-dragon-tattoo","book-strange-houses","book-strange-pictures","book-strange-buildings","book-01","book-uketsu-no-ie"],aE=[{key:"book-and-then-there-were-none",title:"And Then There Were None",author:"Agatha Christie",group:"MURDER MYSTERY",cover:"./archive/books/book-and-then-there-were-none.webp"},{key:"book-murder-on-the-orient-express",title:"Murder on the Orient Express",author:"Agatha Christie",group:"MURDER MYSTERY",cover:"./archive/books/book-murder-on-the-orient-express.webp"},{key:"book-the-murder-of-roger-ackroyd",title:"The Murder of Roger Ackroyd",author:"Agatha Christie",group:"MURDER MYSTERY",cover:"./archive/books/book-the-murder-of-roger-ackroyd.webp"},{key:"book-death-on-the-nile",title:"Death on the Nile",author:"Agatha Christie",group:"MURDER MYSTERY",cover:"./archive/books/book-death-on-the-nile.webp"},{key:"book-the-decagon-house-murders",title:"คดีฆาตกรรมในบ้านสิบเหลี่ยม",author:"Yukito Ayatsuji",group:"MURDER MYSTERY",cover:"./archive/books/book-the-decagon-house-murders.webp"},{key:"book-the-honjin-murders",title:"The Honjin Murders",author:"Seishi Yokomizo",group:"MURDER MYSTERY",cover:"./archive/books/book-the-honjin-murders.webp"},{key:"book-the-tokyo-zodiac-murders",title:"The Tokyo Zodiac Murders",author:"Soji Shimada",group:"MURDER MYSTERY",cover:"./archive/books/book-the-tokyo-zodiac-murders.webp"},{key:"book-the-devotion-of-suspect-x",title:"The Devotion of Suspect X",author:"Keigo Higashino",group:"MURDER MYSTERY",cover:"./archive/books/book-the-devotion-of-suspect-x.webp"},{key:"book-out",title:"Out",author:"Natsuo Kirino",group:"MURDER MYSTERY",cover:"./archive/books/book-out.webp"},{key:"book-the-girl-with-the-dragon-tattoo",title:"The Girl with the Dragon Tattoo",author:"Stieg Larsson",group:"MURDER MYSTERY",cover:"./archive/books/book-the-girl-with-the-dragon-tattoo.webp"},{key:"book-strange-houses",title:"บ้านวิกลคนประหลาด",author:"อุเก็ตสึ",group:"UKETSU",cover:"./archive/books/book-strange-houses.webp"},{key:"book-strange-pictures",title:"ภาพวาดปริศนากับการตามหาฆาตกร",author:"อุเก็ตสึ",group:"UKETSU",cover:"./archive/books/book-strange-pictures.webp"},{key:"book-strange-buildings",title:"บ้านวิกลคนประหลาด 2",author:"อุเก็ตสึ",group:"UKETSU",cover:"./archive/books/book-strange-buildings.webp"},{key:"book-uketsu-no-ie",title:"雨穴の家",author:"อุเก็ตสึ",group:"UKETSU",cover:"./archive/books/book-uketsu-no-ie.webp"}],On={order:oE,items:aE},Tf=/[\u0E00-\u0E7F]/,Ef=/[\u3040-\u30FF\u4E00-\u9FFF]/,Kc=["books","manga","manhwa","anime","characters"],bp={books:"BOOK",manga:"MANGA",manhwa:"MANHWA",anime:"ANIME",characters:"CHARACTER"},Zc={"book-01":"./archive/01-book.webp"},C0=960,R0=600;function Jc(r,e){var i,s;const t=Array.isArray((s=(i=r==null?void 0:r.categories)==null?void 0:i[e])==null?void 0:s.items)?r.categories[e].items:[],n=bp[e]||e.toUpperCase();if(e==="books"){const o=Array.isArray(On==null?void 0:On.order)?On.order:[],a=Array.isArray(On==null?void 0:On.items)?On.items:[],l=new Map(t.map(h=>[h.key,h])),c=new Map(a.map(h=>[h.key,h])),u=[];for(const h of o)if(l.has(h)){const d=l.get(h),f=u.length>0?u[u.length-1].group:"UKETSU",m=u.length>0?u[u.length-1].author:"อุเก็ตสึ";u.push({...d,group:f,author:m,cover:d.cover||Zc[h]||"",subCategory:"BOOK"})}else c.has(h)&&u.push({...c.get(h),subCategory:"BOOK"});return u}if(e==="anime"){const o=Array.isArray(Bo)?Bo:[];return[...t.map(a=>({...a,cover:a.cover||Zc[a.key]||"",subCategory:"ANIME"})),...o.map(a=>({...a,subCategory:"ANIME"}))]}return e==="characters"?t.map(o=>({...o,cover:o.cover||Zc[o.key]||"",subCategory:"CHARACTER"})):t.map(o=>({...o,cover:o.cover||Zc[o.key]||"",subCategory:n}))}function lE(r){return Array.from(r.querySelectorAll('a[href], button:not([disabled]), input:not([disabled]), [tabindex]:not([tabindex="-1"])')).filter(e=>!e.hidden&&e.offsetParent!==null)}function Qc(r){return String(r).padStart(2,"0")}function cE(r){return new Promise(e=>{typeof r.toBlob=="function"?r.toBlob(t=>{e(t?{url:URL.createObjectURL(t),isBlob:!0}:{url:r.toDataURL("image/jpeg",.92),isBlob:!1})},"image/jpeg",.92):e({url:r.toDataURL("image/jpeg",.92),isBlob:!1})})}async function uE(r,e,t){var s;const n=bp[e]||e.toUpperCase(),i=document.createElement("canvas");i.width=1600,i.height=1e3;try{if(e==="characters"||r.key==="char-violet"){let c=null;if(r.cover)try{c=await Co(r.cover)}catch{c=null}Jv(i,Kt.character,c,{showPendingLabel:!1})}else{const c={...r,subCategory:n};if((s=document.fonts)!=null&&s.load&&(Ef.test(c.title||"")?await document.fonts.load('500 92px "Noto Sans JP"',c.title).catch(()=>{}):Tf.test(c.title||"")&&await document.fonts.load('500 72px "IBM Plex Sans Thai"',c.title).catch(()=>{})),Ef.test(c.title||"")){Ga(i,{...c,title:""},t);const u=i.getContext("2d");u.save(),u.setTransform(i.width/1280,0,0,i.height/800,0,0),u.textAlign="left",u.textBaseline="middle",u.fillStyle="#f7f7f5",u.font='500 92px "Noto Sans JP", sans-serif',u.fillText(c.title,64,400,790),u.restore()}else Ga(i,c,t)}const o=document.createElement("canvas");o.width=C0,o.height=R0;const a=o.getContext("2d");a.imageSmoothingEnabled=!0,a.imageSmoothingQuality="high",a.drawImage(i,0,0,i.width,i.height,0,0,C0,R0),i.width=0,i.height=0;const l=await cE(o);return o.width=0,o.height=0,l}catch{return i.width=0,i.height=0,null}}function hE({roomEl:r,loadData:e,getLenis:t,isReducedMotion:n,onOpenChange:i}){const s=document.getElementById("category-room-title"),o=document.getElementById("category-room-count"),a=document.getElementById("category-room-back"),l=document.getElementById("category-room-close"),c=document.getElementById("category-room-switcher"),u=c?Array.from(c.querySelectorAll("[data-switch-room]")):[],h=document.getElementById("category-room-search-wrap"),d=document.getElementById("category-room-search-input"),f=h?h.querySelector('label[for="category-room-search-input"]'):null,m=document.getElementById("category-room-search-clear"),v=document.getElementById("category-room-search-status"),p=document.getElementById("category-room-body"),g=[document.getElementById("main-content"),document.getElementById("site-header"),document.getElementById("site-section-rail"),document.getElementById("index-overlay"),document.getElementById("category-sheet")].filter(Boolean);let _=!1,x="closed",y=null,T=null,A=0,b=null,L=[],S=null,M=[],R=0,U=0,H=0,F=0,Y="",D=[],G=[],N=null;function ie(){if(T)for(const V of u){const te=V.dataset.switchRoom;if(!te)continue;const le=Jc(T,te).length;V.dataset.count=String(le),V.textContent=`${te.toUpperCase()} ${le}`}}function k(){const V=x==="room";c&&(c.hidden=!V);for(const te of u){const le=te.dataset.switchRoom===y;te.setAttribute("aria-selected",le?"true":"false"),le?te.setAttribute("aria-current","page"):te.removeAttribute("aria-current")}}function se(V){Y=String(V||"");const te=ju(Y),le=te?te.split(" "):[],ue=D.length;let ge=0;const I=new Set;for(const J of D){const B=le.length===0||le.every(be=>J.searchHaystack.includes(be));J.li.hidden=!B,B&&(ge+=1,J.group&&I.add(J.group))}for(const J of G){const B=J.dataset.bookGroup;J.hidden=le.length>0&&!I.has(B)}v&&(v.textContent=`${ge} / ${ue}`),m&&(m.hidden=Y.length===0);const ye=p.querySelector("#room-search-empty");if(ye){const J=le.length>0&&ge===0;if(ye.hidden=!J,J){const B=ye.querySelector(".room-search-empty-msg");B&&(B.textContent=`No titles matching “${Y.trim()}”`)}}}function _e({focusInput:V=!0}={}){d&&(d.value=""),se(""),V&&d&&d.focus({preventScroll:!0})}function Me(){R+=1,S&&(S.disconnect(),S=null);for(const V of M)try{URL.revokeObjectURL(V)}catch{}M=[],H=0,D=[],G=[],N=null}function X(V){if(V){L=g.map(te=>({el:te,wasInert:!!te.inert}));for(const{el:te}of L)te.inert=!0}else{for(const{el:te,wasInert:le}of L)te.inert=le;L=[]}}function q(){Me(),x="categories",y=null,F=0,Y="",r.classList.remove("is-manhwa-room","is-grid-room"),r.dataset.roomCategory="",ie(),k(),h&&(h.hidden=!0),d&&(d.value=""),m&&(m.hidden=!0),a.hidden=!0,s.textContent="LIBRARY",o.textContent="SELECT A CATEGORY",o.hidden=!1;const V=Kc.map((ue,ge)=>({key:ue,num:Qc(ge+1),label:ue.toUpperCase(),count:Jc(T,ue).length}));p.innerHTML="";const te=document.createElement("div");te.className="room-categories-grid";for(const ue of V){const ge=document.createElement("button");ge.type="button",ge.className="room-cat-card",ge.dataset.roomTarget=ue.key;const I=document.createElement("span");I.className="room-cat-kicker",I.textContent=`CATEGORY / ${ue.num}`;const ye=document.createElement("span");ye.className="room-cat-title",ye.textContent=ue.label;const J=document.createElement("span");J.className="room-cat-meta",J.textContent=`${Qc(ue.count)} ${ue.count===1?"TITLE":"TITLES"} · ENTER →`,ge.append(I,ye,J),ge.addEventListener("click",()=>{Q(ue.key)}),te.appendChild(ge)}p.appendChild(te),r.scrollTop=0;const le=te.querySelector(".room-cat-card");le?le.focus({preventScroll:!0}):s.focus({preventScroll:!0})}function Q(V){if(!Kc.includes(V))return;Me();const te=R;x="room",y=V;const le=V==="manhwa"||V==="books"||V==="anime";r.classList.toggle("is-manhwa-room",V==="manhwa"),r.classList.toggle("is-grid-room",le),r.dataset.roomCategory=V,ie(),k();const ue=Jc(T,V),ge=V.toUpperCase(),I=bp[V]||ge;F=ue.length,h&&(h.hidden=!1),Y="",f&&(f.textContent=`Search ${ge} titles`),d&&(d.value="",d.placeholder=`Search ${ge} titles`),m&&(m.hidden=!0),v&&(v.textContent=`${F} / ${F}`),a.hidden=!1,s.textContent=ge,o.textContent=`${Qc(F)} ${F===1?"TITLE":"TITLES"}`,o.hidden=!1,p.innerHTML="";const ye=document.createElement("ol");ye.className=le?"room-list room-list--manhwa-grid":"room-list room-list--compact-grid";const J=[];let B=0;const be=4;function Re(){for(;B<be&&J.length>0;){if(te!==R)return;const he=J.shift();!he||he.started||(he.started=!0,B+=1,uE(he.item,V,he.displayIndex).then(Se=>{if(Se){if(te!==R){if(Se.isBlob)try{URL.revokeObjectURL(Se.url)}catch{}return}Se.isBlob&&M.push(Se.url),he.imgEl.src=Se.url,he.imgEl.dataset.rendered="1",he.frameEl.classList.add("is-loaded"),H+=1}}).finally(()=>{B-=1,Re()}))}}const Ae=new WeakMap;typeof IntersectionObserver=="function"&&(S=new IntersectionObserver(he=>{if(te===R){for(const Se of he){if(!Se.isIntersecting)continue;const ke=Ae.get(Se.target);ke&&!ke.queued&&(ke.queued=!0,S==null||S.unobserve(Se.target),J.push(ke))}Re()}},{root:r,rootMargin:"500px 0px",threshold:.01}));const P=new Map;if(V==="books")for(const he of ue)he.group&&P.set(he.group,(P.get(he.group)||0)+1);const E=document.createDocumentFragment();let j=null;ue.forEach((he,Se)=>{if(V==="books"&&he.group&&he.group!==j){j=he.group;const pe=document.createElement("li");pe.className="room-group-heading room-group-heading--grid",pe.dataset.bookGroup=he.group;const Oe=document.createElement("span");Oe.className="room-group-heading-label",Oe.textContent=`${he.group} — ${P.get(he.group)||0}`,pe.appendChild(Oe),G.push(pe),E.appendChild(pe)}const ke=Se+1,st=document.createElement("li");st.className="room-item",st.dataset.itemKey=he.key,st.dataset.category=I,st.dataset.roomIndex=String(ke),he.group&&(st.dataset.bookGroup=he.group);const Ee=document.createElement("article");Ee.className="room-card",Ee.tabIndex=0;const De=document.createElement("div");De.className="room-card-frame";const $e=document.createElement("img");$e.className="room-card-img",$e.alt=`${he.title} cover`,$e.decoding="async",$e.loading="lazy";const Qe=!!he.cover;Qe&&($e.src=he.cover,$e.dataset.staticCover="1",$e.addEventListener("load",()=>{te===R&&(De.classList.add("is-loaded"),$e.dataset.rendered="1",H+=1)},{once:!0}),$e.complete&&$e.naturalWidth>0&&(De.classList.add("is-loaded"),$e.dataset.rendered="1",H+=1)),De.appendChild($e);const ze=document.createElement("div");ze.className="room-card-info";const ft=document.createElement("div");ft.className="room-card-kicker-row";const Be=document.createElement("span");Be.className="room-card-badge",Be.dataset.categoryBadge=I,Be.textContent=I;const rt=document.createElement("span");rt.className="room-card-kicker",rt.textContent=Qc(ke),ft.append(Be,rt);const W=document.createElement("h3");W.className="room-card-title",W.textContent=he.title,Tf.test(he.title||"")?W.lang="th":Ef.test(he.title||"")&&(W.lang="ja"),ze.append(ft,W);const Pe=[];if(he.author&&Pe.push(he.author),he.platform&&Pe.push(he.platform),he.year&&Pe.push(String(he.year)),he.format&&Pe.push(he.format),he.publisher_title&&he.publisher_title!==he.title?Pe.push(he.publisher_title):he.as_noted&&he.as_noted!==he.title&&Pe.push(he.as_noted),Pe.length>0){const pe=document.createElement("p");pe.className="room-card-sub",pe.textContent=Pe.join(" · "),Tf.test(pe.textContent)&&(pe.lang="th"),ze.appendChild(pe)}Ee.append(De,ze),Ee.addEventListener("click",()=>{N=he.key;for(const pe of D)pe.article.classList.toggle("is-selected",pe.key===N)}),st.appendChild(Ee),E.appendChild(st);const ce=ju([he.title,he.author,he.group,he.platform,he.publisher_title,he.as_noted,he.year,he.format,I].filter(Boolean).join(" "));if(D.push({key:he.key,group:he.group||null,li:st,article:Ee,searchHaystack:ce}),!Qe){const pe={item:he,displayIndex:ke,imgEl:$e,frameEl:De,queued:!1,started:!1};Ae.set(Ee,pe),S?S.observe(Ee):(pe.queued=!0,J.push(pe))}}),ye.appendChild(E),p.appendChild(ye);const ve=document.createElement("div");ve.id="room-search-empty",ve.className="room-search-empty",ve.hidden=!0;const fe=document.createElement("p");fe.className="room-search-empty-msg";const me=document.createElement("button");me.type="button",me.className="category-room-back",me.textContent="Clear search",me.addEventListener("click",()=>_e({focusInput:!0})),ve.append(fe,me),p.appendChild(ve),!S&&J.length>0&&Re(),r.scrollTop=0,s.focus({preventScroll:!0})}async function ee(V,te=null){const le=performance.now();if(!_){A=Math.max(0,Math.round(window.scrollY)),b=te||document.activeElement,_=!0,r.classList.toggle("is-reduced-motion",!!(n!=null&&n())),document.documentElement.classList.add("room-open"),document.body.classList.add("room-open"),X(!0);const ue=t==null?void 0:t();ue&&ue.stop(),r.hidden=!1,i==null||i(!0)}T||(T=await e()),_&&(V&&Kc.includes(V)?Q(V):q(),U=Number((performance.now()-le).toFixed(2)))}function $({restoreFocus:V=!0}={}){if(!_)return;const te=A,le=b;Me(),_=!1,x="closed",y=null,F=0,Y="",r.classList.remove("is-manhwa-room","is-grid-room"),r.dataset.roomCategory="",k(),h&&(h.hidden=!0),d&&(d.value=""),m&&(m.hidden=!0),r.hidden=!0,p.innerHTML="",X(!1),document.documentElement.classList.remove("room-open"),document.body.classList.remove("room-open"),window.scrollTo({top:te,left:0,behavior:"instant"});const ue=t==null?void 0:t();ue&&(ue.start(),typeof ue.scrollTo=="function"&&ue.scrollTo(te,{immediate:!0,force:!0})),i==null||i(!1),V&&le&&document.contains(le)&&le.focus({preventScroll:!0}),b=null}a==null||a.addEventListener("click",()=>{_&&q()});for(const V of u)V.addEventListener("click",()=>{if(!_)return;const te=V.dataset.switchRoom;te&&te!==y&&Q(te)});return d==null||d.addEventListener("input",()=>{!_||x!=="room"||se(d.value)}),d==null||d.addEventListener("keydown",V=>{if(V.key==="Enter"&&_&&x==="room"){V.preventDefault();const te=p.querySelector(".room-item:not([hidden]) .room-card");te&&(te.scrollIntoView({block:"nearest"}),te.focus({preventScroll:!0}))}}),m==null||m.addEventListener("click",()=>{!_||x!=="room"||_e({focusInput:!0})}),l==null||l.addEventListener("click",()=>{$({restoreFocus:!0})}),r.addEventListener("wheel",V=>{V.stopPropagation()},{passive:!0}),r.addEventListener("touchmove",V=>{V.stopPropagation()},{passive:!0}),document.addEventListener("keydown",V=>{if(_){if(V.key==="Escape"){if(V.preventDefault(),V.stopImmediatePropagation(),x==="room"&&d&&d.value.length>0){_e({focusInput:!0});return}$({restoreFocus:!0});return}if(V.key==="Tab"){const te=lE(r);if(te.length===0)return;const le=te[0],ue=te[te.length-1];r.contains(document.activeElement)?V.shiftKey&&document.activeElement===le?(V.preventDefault(),ue.focus()):!V.shiftKey&&document.activeElement===ue&&(V.preventDefault(),le.focus()):(V.preventDefault(),(V.shiftKey?ue:le).focus())}}},!0),{openCategories:(V=null)=>ee(null,V),openRoom:(V,te=null)=>ee(V,te),close:$,isOpen:()=>_,getTabCounts:()=>T?Object.fromEntries(Kc.map(V=>[V,Jc(T,V).length])):null,getState:()=>({open:_,view:x,category:y,totalItems:F,renderedCount:H,scrollTop:r.scrollTop,scrollHeight:r.scrollHeight,clientHeight:r.clientHeight,savedScrollY:A,openDurationMs:U,reducedMotion:r.classList.contains("is-reduced-motion"),activeBlobCount:M.length,searchQuery:Y,selectedCardKey:N,visibleItems:D.filter(V=>!V.li.hidden).length})}}const dE=["manga-02","book-01","reading-13","book-and-then-there-were-none","book-strange-houses"],fE=["clip-01-kimi-no-nawa","clip-02-violet-evergarden","clip-03-oshi-no-ko","clip-04-cosmic-princess-kaguya","clip-05-the-tunnel-to-summer"],pE={"clip-01-kimi-no-nawa":{kind:"local-video",title:"Kimi no nawa",src:"./anime/01-kimi-no-nawa.mp4",duration:16.1,width:1280,height:720,glowRgb:"104, 152, 236"},"clip-02-violet-evergarden":{kind:"local-video",title:"Violet Evergarden",src:"./anime/02-violet-evergarden.mp4",duration:29.67,width:1920,height:1080,glowRgb:"112, 168, 214"},"clip-03-oshi-no-ko":{kind:"local-video",title:"Oshi no ko",src:"./anime/03-oshi-no-ko.mp4",duration:22.03,width:1280,height:720,glowRgb:"214, 112, 168"},"clip-04-cosmic-princess-kaguya":{kind:"local-video",title:"Cosmic princess kaguya",src:"./anime/04-cosmic-princess-kaguya.mp4",duration:32.8,width:1032,height:576,glowRgb:"168, 132, 236"},"clip-05-the-tunnel-to-summer":{kind:"local-video",title:"The tunnel to summer the exit of the goodbyes",src:"./anime/05-the-tunnel-to-summer.mp4",duration:19.47,width:1920,height:1080,glowRgb:"98, 190, 220"}},Un={phase1:dE,phase2:fE,clips:pE},t_=JSON.parse(`{"books":{"key":"books","label":"Books","badge":"BOOKS","workIndex":0,"items":[{"key":"book-01","title":"แผนที่วิกลคนวิปลาส","featured":"book-01"}]},"manga":{"key":"manga","label":"Manga","badge":"MANGA","workIndex":1,"items":[{"key":"manga-02","title":"Mayonaka Heart Tune","featured":"manga-02"},{"key":"reading-13","title":"The Eminence in Shadow","cover":"./archive/comics/reading-13.webp","as_noted":"Kage no Jitsuryokusha ni Naritakute!","platform":"Yen Press"},{"key":"reading-19","title":"The Healer Ditches the Boonies to Become an S-Rank Adventurer","as_noted":"Henkyou no Yakushi, Miyako de S Rank Boukensha to naru -"}]},"manhwa":{"key":"manhwa","label":"Manhwa","badge":"MANHWA","workIndex":2,"items":[{"key":"manhwa-03","title":"Killer Peter","platform":"WEBTOON","featured":"manhwa-03"},{"key":"reading-1","title":"Moon Shadow Sword Emperor","cover":"./archive/comics/reading-1.jpg","publisher_title":"Absolute Master of the Senate","platform":"Tapas"},{"key":"reading-2","title":"I Reincarnated as the Crazed Heir","cover":"./archive/comics/reading-2.jpg","publisher_title":"Reincarnated as an Unruly Heir","platform":"WEBTOON","badges":["Thai translation"]},{"key":"reading-3","title":"Return of the Frozen Player","cover":"./archive/comics/reading-3.jpg","publisher_title":"The Frozen Player Returns","platform":"Tapas"},{"key":"reading-4","title":"Return to Player","cover":"./archive/comics/reading-4.jpg","platform":"WEBTOON"},{"key":"reading-5","title":"Lightning Degree"},{"key":"reading-6","title":"Lookism","cover":"./archive/comics/reading-6.jpg","cardLayout":"single-title","platform":"WEBTOON"},{"key":"reading-7","title":"Genius of the Unique Lineage","cover":"./archive/comics/reading-7.jpg","publisher_title":"The Perfect Hybrid","platform":"WEBTOON"},{"key":"reading-9","title":"The Reincarnated Assassin Is a Genius Swordsman","cover":"./archive/comics/reading-9.jpg","publisher_title":"The Reincarnated Assassin Is a Swordmaster","platform":"Tapas"},{"key":"reading-10","title":"Infinite Mage","cover":"./archive/comics/reading-10.jpg","publisher_title":"The Infinite Mage","platform":"Tapas"},{"key":"reading-14","title":"Night of the Ogre","cover":"./archive/comics/reading-14.jpg","publisher_title":"Night of the Goblin","platform":"WEBTOON"},{"key":"reading-16","title":"Swordmaster's Youngest Son","cover":"./archive/comics/reading-16.jpg","publisher_title":"The Swordmaster’s Son","platform":"Tapas"},{"key":"reading-17","title":"Mercenary Enrollment","cover":"./archive/comics/reading-17.jpg","publisher_title":"Teenage Mercenary","platform":"WEBTOON"},{"key":"reading-18","title":"How a Former Pro Takes Advantage by Doing an Easy Job","cover":"./archive/comics/reading-18.jpg","publisher_title":"The Sweet Life of a Reincarnation Pro","platform":"Tapas"},{"key":"reading-21","title":"Terminally Ill Genius Dark Knight","cover":"./archive/comics/reading-21.jpg","publisher_title":"Time-Limited Genius Dark Knight","platform":"WEBTOON"},{"key":"reading-24","title":"Magic Academy’s Genius Blinker","cover":"./archive/comics/reading-24.jpg","publisher_title":"Blink Master of the Magic Academy","platform":"Tapas"},{"key":"reading-25","title":"The Rebirth of the Hero’s Party’s Archmage","cover":"./archive/comics/reading-25.jpg"},{"key":"reading-27","title":"Reincarnation Path of the Underworld King"},{"key":"reading-28","title":"Nano Machine","cover":"./archive/comics/reading-28.jpg","platform":"WEBTOON"},{"key":"reading-32","title":"The Regressed Son of a Duke is an Assassin","cover":"./archive/comics/reading-32.jpg"},{"key":"reading-33","title":"Reincarnated as a Genius Prodigy of a Prestigious Family","cover":"./archive/comics/reading-33.jpg","as_noted":"เกิดใหม่เป็นอัจฉริยะจากตระกูลอันทรงเกียรติ Reincarnated as a Genius Prodigy of a Prestigious Family","publisher_title":"Reborn as the Overpowered Genius Lord","platform":"Tapas"},{"key":"reading-34","title":"I Became the Childhood Friend of the Middle Boss","cover":"./archive/comics/reading-34.jpg"},{"key":"reading-35","title":"Martial God Regressed to Level 2","cover":"./archive/comics/reading-35.jpg","publisher_title":"The Martial God Who Regressed Back to Level 2","platform":"Tapas"},{"key":"reading-36","title":"Surviving as a Genius on Borrowed Time","cover":"./archive/comics/reading-36.jpg","publisher_title":"Chronicles of a Doomed Prodigy","platform":"WEBTOON"},{"key":"reading-37","title":"Surviving in a Romance Fantasy Novel","cover":"./archive/comics/reading-37.png"},{"key":"reading-38","title":"Player Who Returned 10,000 Years Later","cover":"./archive/comics/reading-38.jpg","publisher_title":"After Ten Millennia in Hell","platform":"Tapas"},{"key":"reading-39","title":"The Legendary Hero is an Academy Honors Student","cover":"./archive/comics/reading-39.jpg","platform":"Tapas"},{"key":"reading-40","title":"Reborn as the Enemy Prince","cover":"./archive/comics/reading-40.jpg","platform":"Manta"},{"key":"reading-41","title":"Regressor Instruction Manual","cover":"./archive/comics/reading-41.jpg","publisher_title":"How to Use a Returner","platform":"Tapas"},{"key":"reading-42","title":"The Regressed Mercenary’s Machinations"},{"key":"reading-43","title":"Solo Max-Level Newbie","cover":"./archive/comics/reading-43.jpg","publisher_title":"I’m the Max-Level Newbie","platform":"Tappytoon"},{"key":"reading-45","title":"Revenge of the Iron-Blooded Sword Hound","cover":"./archive/comics/reading-45.jpg","publisher_title":"Revenge of the Baskerville Bloodhound","platform":"Tapas"},{"key":"reading-46","title":"I Obtained a Mythic Item","cover":"./archive/comics/reading-46.jpg","publisher_title":"Mythic Item Obtained","platform":"WEBTOON"},{"key":"reading-48","title":"Absolute Necromancer"},{"key":"reading-49","title":"The Fox-Eyed Villain of the Demon Academy"},{"key":"reading-50","title":"A Villain’s Will to Survive","cover":"./archive/comics/reading-50.jpg","publisher_title":"The Villain’s Survival Route","platform":"Tapas"},{"key":"reading-51","title":"Cosmic Heavenly Demon 3077","cover":"./archive/comics/reading-51.jpg"},{"key":"reading-52","title":"A Dragonslayer’s Peerless Regression","cover":"./archive/comics/reading-52.jpg","publisher_title":"The Dragon Slayer’s Regression on Another Level","platform":"Tapas"},{"key":"reading-54","title":"Reaper of the Drifting Moon","cover":"./archive/comics/reading-54.jpg","publisher_title":"The Reaper","platform":"Tappytoon"},{"key":"reading-55","title":"Absolute Dominion","cover":"./archive/comics/reading-55.jpg"},{"key":"reading-56","title":"Myst, Might, Mayhem","cover":"./archive/comics/reading-56.jpg","platform":"WEBTOON"},{"key":"reading-57","title":"The Back-Alley Mage’s Return"},{"key":"reading-58","title":"Ice Lord","cover":"./archive/comics/reading-58.jpg"},{"key":"reading-59","title":"The Novel’s Extra (Remake)","cover":"./archive/comics/reading-59.jpg","publisher_title":"The Novel’s Extra","platform":"Tapas"},{"key":"reading-60","title":"Dukedom’s Legendary Prodigy"},{"key":"reading-61","title":"Emperor of Steel","cover":"./archive/comics/reading-61.jpg"},{"key":"reading-64","title":"The Third Prince of the Fallen Kingdom has Regressed","cover":"./archive/comics/reading-64.jpg","publisher_title":"Regression of the Third Prince","platform":"Tapas"},{"key":"reading-66","title":"Mount Hua Sect’s Genius Phantom Swordsman","cover":"./archive/comics/reading-66.jpg","publisher_title":"The Genius Swordsman of Mount Hua","platform":"WEBTOON"},{"key":"reading-67","title":"Legend of Asura – The Venom Dragon","cover":"./archive/comics/reading-67.jpg","publisher_title":"Legend of an Asura - The Poison Dragon","platform":"Tapas"},{"key":"reading-68","title":"Laws of the Good Child"},{"key":"reading-72","title":"The Academy’s Weapon Replicator","cover":"./archive/comics/reading-72.jpg"},{"key":"reading-75","title":"My Girlfriend Returned as a Dragon","cover":"./archive/comics/reading-75.jpg"},{"key":"reading-77","title":"The Crazy Villain Regains His Sanity","cover":"./archive/comics/reading-77.jpg"},{"key":"reading-78","title":"I Married the Dragon I Killed","cover":"./archive/comics/reading-78.jpg","platform":"WEBTOON"}]},"anime":{"key":"anime","label":"Anime","badge":"ANIME","workIndex":3,"items":[{"key":"anime-04","title":"violet evergarden","featured":"anime-04"}]},"characters":{"key":"characters","label":"Characters","badge":"CHARACTERS","workIndex":null,"items":[{"key":"char-violet","title":"violet","featured":"char-violet"}]},"comics":{"key":"comics","label":"Comics","badge":"COMICS","workIndex":1,"mangaCount":3,"manhwaCount":54,"items":[{"key":"manga-02","title":"Mayonaka Heart Tune","featured":"manga-02","subCategory":"MANGA"},{"key":"manhwa-03","title":"Killer Peter","platform":"WEBTOON","featured":"manhwa-03","subCategory":"MANHWA"},{"key":"reading-1","title":"Moon Shadow Sword Emperor","cover":"./archive/comics/reading-1.jpg","publisher_title":"Absolute Master of the Senate","platform":"Tapas","subCategory":"MANHWA"},{"key":"reading-2","title":"I Reincarnated as the Crazed Heir","cover":"./archive/comics/reading-2.jpg","publisher_title":"Reincarnated as an Unruly Heir","platform":"WEBTOON","badges":["Thai translation"],"subCategory":"MANHWA"},{"key":"reading-3","title":"Return of the Frozen Player","cover":"./archive/comics/reading-3.jpg","publisher_title":"The Frozen Player Returns","platform":"Tapas","subCategory":"MANHWA"},{"key":"reading-4","title":"Return to Player","cover":"./archive/comics/reading-4.jpg","platform":"WEBTOON","subCategory":"MANHWA"},{"key":"reading-5","title":"Lightning Degree","subCategory":"MANHWA"},{"key":"reading-6","title":"Lookism","cover":"./archive/comics/reading-6.jpg","cardLayout":"single-title","platform":"WEBTOON","subCategory":"MANHWA"},{"key":"reading-7","title":"Genius of the Unique Lineage","cover":"./archive/comics/reading-7.jpg","publisher_title":"The Perfect Hybrid","platform":"WEBTOON","subCategory":"MANHWA"},{"key":"reading-9","title":"The Reincarnated Assassin Is a Genius Swordsman","cover":"./archive/comics/reading-9.jpg","publisher_title":"The Reincarnated Assassin Is a Swordmaster","platform":"Tapas","subCategory":"MANHWA"},{"key":"reading-10","title":"Infinite Mage","cover":"./archive/comics/reading-10.jpg","publisher_title":"The Infinite Mage","platform":"Tapas","subCategory":"MANHWA"},{"key":"reading-13","title":"The Eminence in Shadow","cover":"./archive/comics/reading-13.webp","as_noted":"Kage no Jitsuryokusha ni Naritakute!","platform":"Yen Press","subCategory":"MANGA"},{"key":"reading-14","title":"Night of the Ogre","cover":"./archive/comics/reading-14.jpg","publisher_title":"Night of the Goblin","platform":"WEBTOON","subCategory":"MANHWA"},{"key":"reading-16","title":"Swordmaster's Youngest Son","cover":"./archive/comics/reading-16.jpg","publisher_title":"The Swordmaster’s Son","platform":"Tapas","subCategory":"MANHWA"},{"key":"reading-17","title":"Mercenary Enrollment","cover":"./archive/comics/reading-17.jpg","publisher_title":"Teenage Mercenary","platform":"WEBTOON","subCategory":"MANHWA"},{"key":"reading-18","title":"How a Former Pro Takes Advantage by Doing an Easy Job","cover":"./archive/comics/reading-18.jpg","publisher_title":"The Sweet Life of a Reincarnation Pro","platform":"Tapas","subCategory":"MANHWA"},{"key":"reading-19","title":"The Healer Ditches the Boonies to Become an S-Rank Adventurer","as_noted":"Henkyou no Yakushi, Miyako de S Rank Boukensha to naru -","subCategory":"MANGA"},{"key":"reading-21","title":"Terminally Ill Genius Dark Knight","cover":"./archive/comics/reading-21.jpg","publisher_title":"Time-Limited Genius Dark Knight","platform":"WEBTOON","subCategory":"MANHWA"},{"key":"reading-24","title":"Magic Academy’s Genius Blinker","cover":"./archive/comics/reading-24.jpg","publisher_title":"Blink Master of the Magic Academy","platform":"Tapas","subCategory":"MANHWA"},{"key":"reading-25","title":"The Rebirth of the Hero’s Party’s Archmage","cover":"./archive/comics/reading-25.jpg","subCategory":"MANHWA"},{"key":"reading-27","title":"Reincarnation Path of the Underworld King","subCategory":"MANHWA"},{"key":"reading-28","title":"Nano Machine","cover":"./archive/comics/reading-28.jpg","platform":"WEBTOON","subCategory":"MANHWA"},{"key":"reading-32","title":"The Regressed Son of a Duke is an Assassin","cover":"./archive/comics/reading-32.jpg","subCategory":"MANHWA"},{"key":"reading-33","title":"Reincarnated as a Genius Prodigy of a Prestigious Family","cover":"./archive/comics/reading-33.jpg","as_noted":"เกิดใหม่เป็นอัจฉริยะจากตระกูลอันทรงเกียรติ Reincarnated as a Genius Prodigy of a Prestigious Family","publisher_title":"Reborn as the Overpowered Genius Lord","platform":"Tapas","subCategory":"MANHWA"},{"key":"reading-34","title":"I Became the Childhood Friend of the Middle Boss","cover":"./archive/comics/reading-34.jpg","subCategory":"MANHWA"},{"key":"reading-35","title":"Martial God Regressed to Level 2","cover":"./archive/comics/reading-35.jpg","publisher_title":"The Martial God Who Regressed Back to Level 2","platform":"Tapas","subCategory":"MANHWA"},{"key":"reading-36","title":"Surviving as a Genius on Borrowed Time","cover":"./archive/comics/reading-36.jpg","publisher_title":"Chronicles of a Doomed Prodigy","platform":"WEBTOON","subCategory":"MANHWA"},{"key":"reading-37","title":"Surviving in a Romance Fantasy Novel","cover":"./archive/comics/reading-37.png","subCategory":"MANHWA"},{"key":"reading-38","title":"Player Who Returned 10,000 Years Later","cover":"./archive/comics/reading-38.jpg","publisher_title":"After Ten Millennia in Hell","platform":"Tapas","subCategory":"MANHWA"},{"key":"reading-39","title":"The Legendary Hero is an Academy Honors Student","cover":"./archive/comics/reading-39.jpg","platform":"Tapas","subCategory":"MANHWA"},{"key":"reading-40","title":"Reborn as the Enemy Prince","cover":"./archive/comics/reading-40.jpg","platform":"Manta","subCategory":"MANHWA"},{"key":"reading-41","title":"Regressor Instruction Manual","cover":"./archive/comics/reading-41.jpg","publisher_title":"How to Use a Returner","platform":"Tapas","subCategory":"MANHWA"},{"key":"reading-42","title":"The Regressed Mercenary’s Machinations","subCategory":"MANHWA"},{"key":"reading-43","title":"Solo Max-Level Newbie","cover":"./archive/comics/reading-43.jpg","publisher_title":"I’m the Max-Level Newbie","platform":"Tappytoon","subCategory":"MANHWA"},{"key":"reading-45","title":"Revenge of the Iron-Blooded Sword Hound","cover":"./archive/comics/reading-45.jpg","publisher_title":"Revenge of the Baskerville Bloodhound","platform":"Tapas","subCategory":"MANHWA"},{"key":"reading-46","title":"I Obtained a Mythic Item","cover":"./archive/comics/reading-46.jpg","publisher_title":"Mythic Item Obtained","platform":"WEBTOON","subCategory":"MANHWA"},{"key":"reading-48","title":"Absolute Necromancer","subCategory":"MANHWA"},{"key":"reading-49","title":"The Fox-Eyed Villain of the Demon Academy","subCategory":"MANHWA"},{"key":"reading-50","title":"A Villain’s Will to Survive","cover":"./archive/comics/reading-50.jpg","publisher_title":"The Villain’s Survival Route","platform":"Tapas","subCategory":"MANHWA"},{"key":"reading-51","title":"Cosmic Heavenly Demon 3077","cover":"./archive/comics/reading-51.jpg","subCategory":"MANHWA"},{"key":"reading-52","title":"A Dragonslayer’s Peerless Regression","cover":"./archive/comics/reading-52.jpg","publisher_title":"The Dragon Slayer’s Regression on Another Level","platform":"Tapas","subCategory":"MANHWA"},{"key":"reading-54","title":"Reaper of the Drifting Moon","cover":"./archive/comics/reading-54.jpg","publisher_title":"The Reaper","platform":"Tappytoon","subCategory":"MANHWA"},{"key":"reading-55","title":"Absolute Dominion","cover":"./archive/comics/reading-55.jpg","subCategory":"MANHWA"},{"key":"reading-56","title":"Myst, Might, Mayhem","cover":"./archive/comics/reading-56.jpg","platform":"WEBTOON","subCategory":"MANHWA"},{"key":"reading-57","title":"The Back-Alley Mage’s Return","subCategory":"MANHWA"},{"key":"reading-58","title":"Ice Lord","cover":"./archive/comics/reading-58.jpg","subCategory":"MANHWA"},{"key":"reading-59","title":"The Novel’s Extra (Remake)","cover":"./archive/comics/reading-59.jpg","publisher_title":"The Novel’s Extra","platform":"Tapas","subCategory":"MANHWA"},{"key":"reading-60","title":"Dukedom’s Legendary Prodigy","subCategory":"MANHWA"},{"key":"reading-61","title":"Emperor of Steel","cover":"./archive/comics/reading-61.jpg","subCategory":"MANHWA"},{"key":"reading-64","title":"The Third Prince of the Fallen Kingdom has Regressed","cover":"./archive/comics/reading-64.jpg","publisher_title":"Regression of the Third Prince","platform":"Tapas","subCategory":"MANHWA"},{"key":"reading-66","title":"Mount Hua Sect’s Genius Phantom Swordsman","cover":"./archive/comics/reading-66.jpg","publisher_title":"The Genius Swordsman of Mount Hua","platform":"WEBTOON","subCategory":"MANHWA"},{"key":"reading-67","title":"Legend of Asura – The Venom Dragon","cover":"./archive/comics/reading-67.jpg","publisher_title":"Legend of an Asura - The Poison Dragon","platform":"Tapas","subCategory":"MANHWA"},{"key":"reading-68","title":"Laws of the Good Child","subCategory":"MANHWA"},{"key":"reading-72","title":"The Academy’s Weapon Replicator","cover":"./archive/comics/reading-72.jpg","subCategory":"MANHWA"},{"key":"reading-75","title":"My Girlfriend Returned as a Dragon","cover":"./archive/comics/reading-75.jpg","subCategory":"MANHWA"},{"key":"reading-77","title":"The Crazy Villain Regains His Sanity","cover":"./archive/comics/reading-77.jpg","subCategory":"MANHWA"},{"key":"reading-78","title":"I Married the Dragon I Killed","cover":"./archive/comics/reading-78.jpg","platform":"WEBTOON","subCategory":"MANHWA"}]}}`),ci={categories:t_},mE=Object.freeze(Object.defineProperty({__proto__:null,categories:t_,default:ci},Symbol.toStringTag,{value:"Module"})),gE={"manga-02":"อาริสุ คุณชายปากแข็ง ตามหา “อพอลโล” เจ้าของเสียงไลฟ์ที่เคยปลอบใจเขา เบาะแสพาเขามาถึงสี่สาวชมรมกระจายเสียง ซึ่งต่างฝันจะใช้เสียงของตัวเองสร้างอาชีพ","book-01":"สมัยยังเป็นนักศึกษา คุริฮาระพบว่ายายจากไปพร้อมแผนที่โบราณที่มีภาพปีศาจเจ็ดตน เขาจึงออกเดินทางตามรอยแผนที่ เพื่อค้นหาว่ามันซ่อนเรื่องอะไรไว้","reading-13":"ซิดใฝ่ฝันจะเป็นผู้บงการที่ซ่อนตัวในเงามืด เมื่อได้เกิดใหม่ในอีกโลก เขาจึงปูเวทีให้บทบาทนั้น โดยไม่รู้เลยว่าศัตรูที่เขาแต่งขึ้นเองมีอยู่จริง","book-and-then-there-were-none":"คนแปลกหน้าสิบคนถูกเชิญไปคฤหาสน์บนเกาะห่างฝั่ง เจ้าภาพไม่เคยปรากฏตัว ทุกคนถูกกล่าวหาถึงความผิดในอดีต และเมื่อมีคนตาย ทุกคนก็เริ่มระแวงกันเอง","book-strange-houses":"นักเขียนเรื่องลี้ลับได้เห็นผังบ้านหลังหนึ่งที่ดูธรรมดา แต่ยิ่งพินิจยิ่งพบจุดผิดปกติทั้งห้อง ประตู และหน้าต่าง จนต้องสืบหาต้นตอของบ้านหลังนั้น"},vE={"clip-01-kimi-no-nawa":"มิตสึฮะ สาวมัธยมจากเมืองชนบท กับทากิ เด็กหนุ่มในโตเกียว ตื่นมาแล้วพบว่าสลับร่างกัน ทั้งคู่ต้องใช้ชีวิตแทนคนแปลกหน้า จนอยากออกไปพบกันจริงสักครั้ง","clip-02-violet-evergarden":"หลังสงครามจบลง ไวโอเล็ต อดีตทหารที่แทบไม่รู้จักความรู้สึก เริ่มงานเป็นผู้รับเขียนจดหมาย และค่อย ๆ เข้าใจตัวเองผ่านถ้อยคำที่ผู้คนอยากส่งถึงกัน","clip-03-oshi-no-ko":"โกโร่ สูตินรีแพทย์ในเมืองต่างจังหวัด ได้พบไอ ไอดอลวง B-Komachi ที่เขาเชียร์มาตลอด เธอมาพร้อมความลับต้องห้ามของวงการ ที่จะพลิกชะตาของทั้งคู่","clip-04-cosmic-princess-kaguya":"อิโรฮะ เด็กมัธยมโตเกียว พบทารกในเสาไฟเรืองแสงที่โตเป็นคางุยะในเวลาไม่นาน คางุยะเริ่มสตรีมในโลกเสมือนสึคุโยมิ โดยมีอิโรฮะช่วยผลิตและแต่งเพลง","clip-05-the-tunnel-to-summer":"มีข่าวลือว่าอุโมงค์อุราชิมะให้ทุกสิ่งที่ปรารถนาแลกกับบางอย่าง คาโอรุผู้แบกบาดแผลจากอดีต กับอันซุนักเรียนย้ายใหม่ จึงร่วมมือกันสำรวจอุโมงค์นั้นตลอดหน้าร้อน"},no=40;function _E(r,e){const t=document.createElement("canvas");t.className="bend-surface",t.hidden=!0,t.setAttribute("aria-hidden","true"),r.append(t);const n=t.getContext("2d"),i=r.parentElement;return(s,o,a,l)=>{const c=l>=1;if(t.hidden===c&&(t.hidden=!c,i.classList.toggle("is-bending",c)),!c)return;const u=Math.ceil(s*.11),h=o+u*2;(t.width!==s||t.height!==h)&&(t.width=s,t.height=h,t.style.width=`${s}px`,t.style.height=`${h}px`,t.style.top=`${-u-1}px`);const d=p=>(a>0?p/s:1-p/s)**2,f=p=>u+l*d(p),m=p=>u+o-l*.62*d(p),v=new Path2D;v.moveTo(.6,f(0)+.6);for(let p=1;p<=no;p+=1){const g=p*s/no;v.lineTo(Math.min(s-.6,g),f(g)+.6)}for(let p=no;p>=0;p-=1){const g=p*s/no;v.lineTo(Math.max(.6,Math.min(s-.6,g)),m(g)-.6)}v.closePath(),n.clearRect(0,0,s,h),n.save(),n.clip(v);for(let p=0;p<no;p+=1){const g=p*s/no,_=(p+1)*s/no,x=(g+_)/2,y=g/s*e.width,T=Math.min(e.width-y,(_-g+1)/s*e.width),A=f(x)-1.4;n.drawImage(e,y,0,T,e.height,g,A,Math.min(s-g,_-g+1),m(x)-A+1.4)}n.restore(),n.strokeStyle="rgba(255,255,255,.32)",n.lineWidth=1,n.stroke(v)}}const eu=/[\u0E00-\u0E7F]/,xE={},yE=["“อพอลโล”","อาริสุ","คุริฮาระ","เบาะแส","ซิด","คฤหาสน์","ลี้ลับ","พินิจ","ปีศาจ","ต้นตอ"],lr={STEP_VH:.69,TAU_MS:68,FLEX_TAU_MS:52,SETTLE_MS:340,SYN_CSS_DESKTOP:15,SYN_CSS_MOBILE:11,SYN_LH_DESKTOP:1.7,SYN_LH_MOBILE:1.6},Mt={ENTRY_END:1.6,P1_START:1.6,P1_CLEAR:5.2,P1_END:5.2,CUT_START:5.2,CUT_END:6.8,ANIME_ENTRY_START:5.2,ANIME_ENTRY_END:6.8,ANIME_CROSSFADE_LOCAL_START:1.46,P2_START:6.8,get P2_TOTAL_VH(){const r=Math.max(1,Array.isArray(Un==null?void 0:Un.phase1)?Un.phase1.length:5),e=Math.max(1,Array.isArray(Un==null?void 0:Un.phase2)?Un.phase2.length:5);return Number(((this.P1_CLEAR-this.P1_START)*(e/r)).toFixed(4))},get totalVh(){return Number((this.P2_START+this.P2_TOTAL_VH).toFixed(4))}};function Li(r){return String(r).padStart(2,"0")}function ME(){var n,i,s,o,a,l,c,u,h,d,f;const r=new Set(Array.isArray(qu)?qu:[]),e=new Map,t={"book-01":((n=Kt.works[0])==null?void 0:n.image)||"./archive/01-book.webp","manga-02":"","manhwa-03":"","anime-04":"","char-violet":""};for(const m of((s=(i=ci==null?void 0:ci.categories)==null?void 0:i.books)==null?void 0:s.items)||[])r.has(m.key)||e.set(m.key,{...m,category:"BOOK",author:m.key==="book-01"?"อุเก็ตสึ":m.author||"",cover:m.cover||t[m.key]||""});for(const m of(On==null?void 0:On.items)||[])r.has(m.key)||e.has(m.key)||e.set(m.key,{...m,category:"BOOK",cover:m.cover||""});for(const m of((a=(o=ci==null?void 0:ci.categories)==null?void 0:o.manga)==null?void 0:a.items)||[])r.has(m.key)||e.set(m.key,{...m,category:"MANGA",cover:m.cover||t[m.key]||""});for(const m of((c=(l=ci==null?void 0:ci.categories)==null?void 0:l.manhwa)==null?void 0:c.items)||[])r.has(m.key)||e.set(m.key,{...m,category:"MANHWA",cover:m.cover||t[m.key]||""});for(const m of((h=(u=ci==null?void 0:ci.categories)==null?void 0:u.anime)==null?void 0:h.items)||[])r.has(m.key)||e.set(m.key,{...m,category:"ANIME",cover:m.cover||t[m.key]||""});for(const m of Bo||[])r.has(m.key)||e.has(m.key)||e.set(m.key,{...m,category:"ANIME",cover:m.cover||""});for(const m of((f=(d=ci==null?void 0:ci.categories)==null?void 0:d.characters)==null?void 0:f.items)||[])r.has(m.key)||e.set(m.key,{...m,category:"CHARACTER",cover:m.cover||t[m.key]||""});return e}function SE(r){if(!r)return"";if(r.category==="BOOK"){const e=[];return r.author&&e.push(r.author),r.group&&e.push(r.group),e.join(" · ")||"Book"}if(r.category==="MANGA"){const e=[];return r.platform&&e.push(r.platform),r.publisher_title&&e.push(r.publisher_title),e.join(" · ")||"Manga"}if(r.category==="ANIME"){const e=[];return r.year&&e.push(String(r.year)),r.format&&e.push(r.format),e.join(" · ")||"Anime"}return r.category||""}function bE({sectionEl:r,reducedMotionQuery:e,onPhaseChange:t,scrollToProgress:n,getHeadMetrics:i}){var Rp;const s=ME(),o=Array.isArray(Un==null?void 0:Un.phase1)?Un.phase1:[],a=Array.isArray(Un==null?void 0:Un.phase2)?Un.phase2:[],l=(Un==null?void 0:Un.clips)||{},c=o.map(w=>s.get(w)).filter(Boolean),u=a.map(w=>{const O=s.get(w)||null,re=l[w];return re&&re.kind==="local-video"&&re.src?{...O||{},key:w,title:re.title||(O==null?void 0:O.title)||w,category:"ANIME",clip:re}:null}).filter(Boolean),h=r.querySelector("#showcase-stage")||r,d=r.querySelector("#showcase-phase1"),f=r.querySelector("#showcase-phase1-track"),m=r.querySelector("#showcase-phase1-counter"),v=r.querySelector("#showcase-cut");r.querySelector("#showcase-cut-curtain");const p=r.querySelector("#showcase-phase2"),g=r.querySelector("#showcase-phase2-clip"),_=r.querySelector("#showcase-phase2-clip-inner"),x=(p==null?void 0:p.querySelector(".showcase-phase-head"))||null,y=(p==null?void 0:p.querySelector(".showcase-violet-tag"))||null;r.querySelector("#showcase-violet-img");const T=r.querySelector("#showcase-phase2-panels"),A=r.querySelector("#showcase-phase2-counter");let b="entry",L=0,S=0,M=!1,R=!1;const U=!0;let H=!1,F=null;const Y=1e-4,D=6.6,G=(w=L)=>b==="cut"&&w-Mt.CUT_START>=Mt.ANIME_CROSSFADE_LOCAL_START-Y,N=()=>!!(e!=null&&e.matches);let ie=null,k=null,se=null,_e=r.querySelector("#showcase-reduced-entry");if(!_e&&d&&d.parentNode){_e=document.createElement("div"),_e.id="showcase-reduced-entry",_e.className="showcase-reduced-entry",_e.hidden=!0;const w=document.createElement("canvas");w.id="showcase-reduced-works-canvas",w.className="showcase-reduced-works-canvas",w.width=2048,w.height=512,w.setAttribute("role","img"),w.setAttribute("aria-label","BOOK & MANGA"),_e.appendChild(w),d.parentNode.insertBefore(_e,d)}let Me=r.querySelector("#showcase-reduced-anime-entry");if(!Me&&p&&p.parentNode){Me=document.createElement("div"),Me.id="showcase-reduced-anime-entry",Me.className="showcase-reduced-entry showcase-reduced-entry--anime",Me.hidden=!0;const w=document.createElement("canvas");w.id="showcase-reduced-anime-canvas",w.className="showcase-reduced-works-canvas",w.width=1600,w.height=640,w.setAttribute("role","img"),w.setAttribute("aria-label","ANIME"),Me.appendChild(w),p.parentNode.insertBefore(Me,p)}function X(){var de;const w=window.innerWidth||1440,O=r.querySelector("#showcase-reduced-works-canvas");if(O){ie=Eu(O,"books",w,se);const xe=(de=c[0])==null?void 0:de.cover;!se&&xe&&Co(xe).then(we=>{!we||!we.naturalWidth||(se=we,ie=Eu(O,"books",window.innerWidth||1440,we))}).catch(()=>{})}const re=r.querySelector("#showcase-reduced-anime-canvas");re&&(k=Eu(re,"anime",w,null))}document.fonts&&typeof((Rp=document.fonts.ready)==null?void 0:Rp.then)=="function"&&document.fonts.ready.then(()=>{N()&&X()}).catch(()=>{});function q(w,O){const re=r.querySelector(w);if(!re||!O)return null;const de=re.getBoundingClientRect();if(!de||de.width<=0||de.height<=0)return null;const xe=de.width/O.canvasW,we=de.height/O.canvasH,Te=we>0?Math.min(xe/we,we/xe):1,Xe=O.glyphBoundsPx;return{text:O.text,lines:O.lines,fontPx:Number((O.fontPxCanvas*we).toFixed(2)),capHeightPx:Number((O.capHeightCanvas*we).toFixed(2)),squeeze:Number(Te.toFixed(4)),bbox:{x:Number((de.left+Xe.x0*xe).toFixed(2)),y:Number((de.top+Xe.y0*we).toFixed(2)),w:Number((Xe.w*xe).toFixed(2)),h:Number((Xe.h*we).toFixed(2))}}}let Q=(x==null?void 0:x.querySelector("#showcase-motion-toggle"))||null;!Q&&x&&(Q=document.createElement("button"),Q.id="showcase-motion-toggle",Q.type="button",Q.className="showcase-motion-toggle",Q.setAttribute("aria-pressed","false"),Q.lang="th",Q.textContent="หยุดภาพเคลื่อนไหว",Q.hidden=!0,x.appendChild(Q));function ee(){Q&&(Q.hidden=N()||!U,Q.setAttribute("aria-pressed",H?"true":"false"),Q.textContent=H?"เล่นภาพเคลื่อนไหว":"หยุดภาพเคลื่อนไหว")}function $(){const w=document.getElementById("site-header");if(!w)return 72;const O=w.getBoundingClientRect();return Math.ceil(Math.max(0,O.bottom))}function V(w,O){w&&(O?(w.style.opacity="0",w.style.visibility="hidden",w.style.pointerEvents="none"):(w.style.opacity="",w.style.visibility="",w.style.pointerEvents=""))}function te(){var we;if(!p)return;if(g&&g.style.removeProperty("--phase2-clip-top"),_&&(_.style.opacity=""),N()||p.hidden){V(x,!1),V(y,!1);for(const Te of Be)Te.mediaHiddenByHeader=!1,V(Te.frameShellEl,!1),V(Te.infoEl,!1);return}const w=$(),O=w+6,re=w+14,de=p.getBoundingClientRect(),xe=de.top<-2;if(x){const Xe=(x.firstElementChild||x).getBoundingClientRect();V(x,Xe.top<=O||de.bottom<=O)}if(y){const Te=y.getBoundingClientRect();V(y,Te.top<=O||de.bottom<=O)}for(const Te of Be){if(Te.article.hidden){Te.mediaHiddenByHeader=!1,V(Te.frameShellEl,!1),V(Te.infoEl,!1);continue}const Xe=Te.frameShellEl.getBoundingClientRect(),Je=Te.mediaBox.getBoundingClientRect(),Ue=Te.infoEl.getBoundingClientRect(),Ge=!!((we=Te.bendSkin)!=null&&we.active||Te.slide&&Te.slide.s>1.005),wt=Ge?xe&&Xe.top<=w+24||de.bottom<=O:Xe.top<=O||xe&&Xe.top<=w+24||de.bottom<=O,ut=Ge?wt:wt||Je.top<=re,Gt=wt||Ue.top<=O;Te.mediaHiddenByHeader=ut,V(Te.frameShellEl,ut),V(Te.infoEl,Gt||ut),ut&&at(Te)}if(F!==null){const Te=String(Number(F.toFixed(4)));x&&x.style.visibility!=="hidden"&&(x.style.opacity=Te);const Xe=Be[0];Xe&&Xe.infoEl&&Xe.infoEl.style.visibility!=="hidden"&&(Xe.infoEl.style.opacity=Te)}}const le=[],ue=[];f&&(f.innerHTML="",c.forEach((w,O)=>{const re=Li(O+1),de=document.createElement("article");de.className="showcase-sheet showcase-sheet--frame4202",de.tabIndex=0,de.setAttribute("aria-label",`${re} / ${Li(c.length)} · ${w.category} · ${w.title}`),de.dataset.phaseItem="1",de.dataset.key=w.key,de.dataset.category=w.category,de.dataset.sheetIndex=String(O),de.dataset.coverStatus="loading";const xe=document.createElement("div");xe.className="frame4202-panel";const we=document.createElement("div");we.className="frame4202-glow",we.setAttribute("aria-hidden","true");const Te=document.createElement("canvas");Te.className="frame4202-canvas",Te.width=1600,Te.height=1e3,Te.setAttribute("role","img"),Te.setAttribute("aria-label",`${w.title} framed cover`);const Xe=xE[w.key]||w.cover||"",Je={id:w.key,index:re,category:w.category,title:w.title,image:Xe,isThaiTitle:eu.test(w.title)},Ue=gE[w.key]||"";Ro(Te,Je,null,{showPendingLabel:!1}),xe.append(we,Te);const Ge=document.createElement("div");Ge.className="showcase-sheet-caption showcase-sheet-caption--4202";const wt=document.createElement("span");wt.className="showcase-sheet-kicker-4202",wt.textContent=`${w.category} — ${re}`;const ut=document.createElement("h3");ut.className="showcase-sheet-title",ut.textContent=w.title,eu.test(w.title)&&(ut.lang="th",ut.classList.add("is-thai"));const Gt=document.createElement("p");Gt.className="showcase-sheet-meta";const Sn=SE(w);Gt.textContent=Sn,eu.test(Sn)&&(Gt.lang="th");const cn=document.createElement("p");cn.className="bookreel-synopsis",cn.lang="th",cn.id=`bookreel-syn-${O+1}`,cn.textContent=Ue||"รอยืนยัน",de.setAttribute("aria-describedby",cn.id),Ge.append(wt,ut,Gt,cn),de.classList.add("bookreel-card"),de.append(xe,Ge);const xn=_E(xe,Te),In={article:de,glassPanel:xe,canvas:Te,key:w.key,bend:xn,workObj:Je,synopsisText:Ue,img:null,metric:null,paintedFor:""};Xe?Co(Xe).then(async oi=>{var un,bn;if(typeof oi.decode=="function")try{await oi.decode()}catch{}In.img=oi;const Zt=Re(In,!0);de.dataset.coverStatus=(Zt==null?void 0:Zt.mode)==="real"?"real":"fallback";const Gn=(un=Zt==null?void 0:Zt.palette)==null?void 0:un.glowRgb;if(Array.isArray(Gn)&&Gn.length===3){const pn=Math.round(Gn[0]*255),Dn=Math.round(Gn[1]*255),vi=Math.round(Gn[2]*255);de.style.setProperty("--frame-glow-rgb",`${pn}, ${Dn}, ${vi}`)}(bn=Zt==null?void 0:Zt.palette)!=null&&bn.accentHex&&de.style.setProperty("--frame-accent",Zt.palette.accentHex)}).catch(()=>{de.dataset.coverStatus="fallback",Re(In,!0)}):(de.dataset.coverStatus="typographic",queueMicrotask(()=>Re(In,!0))),de.addEventListener("focus",()=>{if(!R){if(N()){const oi=de.getBoundingClientRect(),Zt=$();(oi.top<Zt+8||oi.bottom>window.innerHeight-8)&&de.scrollIntoView({block:"center",behavior:"instant"});return}Ln(Wn(O))}}),f.appendChild(de),le.push(de),ue.push(In)}));let ge=null;if(d&&le[0]){const w=document.createElement("div");w.className="showcase-phase1-viewport bookreel-geom-ghost",w.setAttribute("aria-hidden","true");const O=document.createElement("div");O.className="showcase-phase1-track";const re=le[0].cloneNode(!0);re.classList.remove("bookreel-card","is-bending"),re.removeAttribute("tabindex"),re.removeAttribute("aria-label"),re.removeAttribute("aria-describedby"),re.removeAttribute("style");for(const xe of Object.keys(re.dataset))delete re.dataset[xe];re.querySelectorAll(".bookreel-synopsis, .bend-surface").forEach(xe=>xe.remove()),re.querySelectorAll("[id]").forEach(xe=>xe.removeAttribute("id")),re.querySelectorAll("[role]").forEach(xe=>xe.removeAttribute("role")),O.appendChild(re),w.appendChild(O);const de=f==null?void 0:f.parentElement;de&&de.parentNode===d?de.after(w):d.appendChild(w),ge=re}let I=null,ye=null,J=null;d&&(I=document.createElement("div"),I.className="bookreel-details",I.setAttribute("aria-hidden","true"),ye=document.createElement("span"),ye.className="bookreel-count",J=document.createElement("h2"),J.className="bookreel-title",I.append(ye,J),d.appendChild(I));function B(){const w=window.innerWidth||1440,O=window.innerHeight||900,re=w<=640?Math.min(324,Math.round(w*.9)):Math.min(720,Math.round(w*.5)),de=Math.round(re*.625);return{vw:w,vh:O,width:re,height:de,mobile:w<=680}}function be(w){const O=w<=400?lr.SYN_CSS_MOBILE:lr.SYN_CSS_DESKTOP,de=Math.max(1,w-2)/1600;return{cssPx:O,fontPx:Math.ceil(O/de),minFontPx:Math.round((O-1.5)/de),padPx:w<=400?22:30,lineHeight:w<=400?lr.SYN_LH_MOBILE:lr.SYN_LH_DESKTOP,scale:de}}function Re(w,O=!1){const{width:re}=B(),de=be(re),xe=`${de.fontPx}:${w.img?"img":"typo"}`;return!O&&w.paintedFor===xe||(w.metric=Ro(w.canvas,w.workObj,w.img,{showPendingLabel:!1,coverBackdrop:!0,synopsis:w.synopsisText?{text:w.synopsisText,fontPx:de.fontPx,minFontPx:de.minFontPx,padPx:de.padPx,lineHeight:de.lineHeight,keepTogether:yE}:null}),w.paintedFor=xe,!fe&&b==="1"&&$e()),w.metric}document.fonts&&typeof document.fonts.load=="function"&&Promise.all([document.fonts.load('400 32px "IBM Plex Sans Thai"',"ทดสอบ"),document.fonts.load('500 32px "IBM Plex Sans Thai"',"ทดสอบ")]).then(()=>{for(const w of ue)Re(w,!0)}).catch(()=>{});const Ae=(Mt.P1_END-Mt.P1_START)/lr.STEP_VH;let P=0,E=0,j=0,ve=0,fe=0,me=0,he=-1,Se=!1,ke=0;const st=w=>Math.max(0,Math.min(1,w)),Ee=(w,O,re)=>{const de=st((re-w)/(O-w));return de*de*(3-2*de)};function De(w){return Math.max(0,Math.min(Ae,(w-Mt.P1_START)/lr.STEP_VH))}function $e(){const{vh:w,width:O,height:re,mobile:de}=B(),xe=ue.length;if(!xe)return;const we=P,Te=Math.max(0,Math.min(xe-1,Math.round(we)));if(Te!==he){he=Te;const Ge=c[Te];J&&(J.textContent=(Ge==null?void 0:Ge.title)||"",eu.test((Ge==null?void 0:Ge.title)||"")?J.lang="th":J.removeAttribute("lang")),ye&&(ye.textContent=`${(Ge==null?void 0:Ge.category)||""} — ${Li(Te+1)} / ${Li(xe)}`),m&&(m.textContent=`${Li(Te+1)} / ${Li(xe)}`),d&&(d.dataset.active=String(Te+1))}const Xe=document.documentElement.classList.contains("wl-active"),Je=(4.6-Mt.P1_START)/lr.STEP_VH,Ue=Xe?1-Ee(Je,Je+.36,we):1-Ee(Ae-.24,Ae-.03,we);if(I){const Ge=Xe?1-Ee(Je,Je+.3,we):1-Ee(Ae-.34,Ae-.06,we);I.style.opacity=String(Number(Ge.toFixed(4)))}d&&(d.style.setProperty("--panel",`${O}px`),d.style.setProperty("--progress",String(Number((we/Math.max(1,xe-1)).toFixed(4))))),ue.forEach((Ge,wt)=>{const ut=Ge.article,Gt=wt-we,Sn=Math.min(1.65,Math.abs(Gt)),cn=Math.sign(Gt);ut.style.setProperty("--x",`${Gt*O*(de?.91:1.13)}px`),ut.style.setProperty("--y",`${cn*Sn*w*(Gt<0?.067:.095)}px`),ut.style.setProperty("--r",`${cn*-17*Sn}deg`),ut.style.setProperty("--s",String(1-.19*Sn));let xn=Math.max(0,1-.36*Sn-Math.max(0,Math.abs(Gt)-1.5));wt===xe-1&&(xn*=Ue),ut.style.setProperty("--a",String(xn)),ut.style.setProperty("--z",String(20-Math.round(Sn*10))),ut.dataset.reelD=Gt.toFixed(4);const In=j*Math.sin(Math.PI*st(Sn))*O*.085;Ge.bend(O,re,cn,In)})}function Qe(w){if(fe=0,b!=="1"||N()){ve=0;return}const O=ve?Math.max(1,w-ve):16.67;ve=w;const re=P;P+=(E-P)*(1-Math.exp(-O/lr.TAU_MS)),(Math.abs(P-E)<5e-4||performance.now()-me>=lr.SETTLE_MS)&&(P=E);const de=Math.abs(P-re)*1e3/O;j+=(st(de*1.65)-j)*(1-Math.exp(-O/lr.FLEX_TAU_MS)),j<.004&&(j=0),P===E&&!ke&&(ke=performance.now()),$e(),P!==E||j>0?fe=requestAnimationFrame(Qe):ve=0}function ze(w){fe&&cancelAnimationFrame(fe),fe=0,ve=0,E=w,P=w,j=0,me=performance.now(),ke=me,$e()}function ft(w,O){if(O||H){ze(w);return}Math.abs(w-E)>1e-7&&(E=w,me=performance.now(),ke=0),!fe&&(P!==E||j>0)&&(fe=requestAnimationFrame(Qe))}const Be=[];let rt=null;const W=r.querySelector("#showcase-p2-bg"),Pe=r.querySelector("#showcase-p2-bg-canvas"),ce=Pe?Pe.getContext("2d",{alpha:!1}):null;let pe=0,Oe=0,He=null;T&&(T.innerHTML="",T.classList.add("p2c-track"),u.forEach((w,O)=>{const re=w.clip,de=Li(O+1),xe=Li(u.length),we=document.createElement("article");we.className="showcase-anime-panel showcase-sheet showcase-sheet--frame4202 p2c-card",we.tabIndex=0,we.setAttribute("aria-label",`${de} / ${xe} · ANIME · ${w.title}`),we.dataset.phaseItem="2",we.dataset.key=w.key,we.dataset.category="ANIME",we.dataset.animeIndex=String(O),we.dataset.mediaSource="local-video",re.glowRgb&&we.style.setProperty("--frame-glow-rgb",re.glowRgb);const Te=document.createElement("div");Te.className="frame4202-panel p2c-panel";const Xe=document.createElement("div");Xe.className="frame4202-glow",Xe.setAttribute("aria-hidden","true");const Je=document.createElement("div");Je.className="p2c-video-box",re.width>0&&re.height>0&&Je.style.setProperty("--p2c-aspect",`${re.width} / ${re.height}`);const Ue=document.createElement("video");Ue.className="p2v-video p2c-video",Ue.muted=!0,Ue.defaultMuted=!0,Ue.setAttribute("muted",""),Ue.playsInline=!0,Ue.setAttribute("playsinline",""),Ue.loop=!0,Ue.setAttribute("loop",""),Ue.preload=O===0?"auto":"metadata",Ue.disablePictureInPicture=!0,Ue.setAttribute("aria-hidden","true"),Ue.tabIndex=-1,Ue.src=re.src,Ue.dataset.clipSrc=re.src;const Ge=document.createElement("div");Ge.className="p2c-poster p2c-poster--typo",Ge.setAttribute("aria-hidden","true"),re.glowRgb&&Ge.style.setProperty("--p2c-typo-rgb",re.glowRgb);const wt=document.createElement("span");wt.className="p2c-typo-kicker",wt.textContent=`ANIME — ${de} / ${xe}`;const ut=document.createElement("span");ut.className="p2c-typo-title",ut.textContent=w.title;const Gt=document.createElement("span");Gt.className="p2c-typo-note",Gt.textContent="LOCAL CLIP · VIEW ONLY",Ge.append(wt,ut,Gt),Je.append(Ue,Ge);const Sn=document.createElement("div");Sn.className="p2c-strip",Sn.setAttribute("aria-hidden","true");const cn=document.createElement("span");cn.textContent="ANIME · LOCAL CLIP";const xn=document.createElement("span");xn.className="p2c-status",xn.lang="th",Sn.append(cn,xn),Te.append(Xe,Je,Sn);const In=document.createElement("div");In.className="showcase-sheet-caption showcase-sheet-caption--4202 p2c-caption";const oi=document.createElement("span");oi.className="showcase-sheet-kicker-4202 p2c-kicker",oi.textContent=`ANIME — ${de} / ${xe}`;const Zt=document.createElement("h3");Zt.className="showcase-sheet-title p2c-title",Zt.textContent=w.title,In.append(oi,Zt);const Gn=vE[w.key]||"";if(Gn){const pn=document.createElement("p");pn.className="p2c-synopsis",pn.lang="th",pn.textContent=Gn,In.append(pn)}we.append(Te,In);const un={key:w.key,title:w.title,index:O,source:"local-video",clip:re,article:we,panel:Te,frameShellEl:Te,mediaBox:Je,infoEl:In,glowEl:Xe,stripEl:Sn,video:Ue,posterEl:Ge,statusNote:xn,mediaHiddenByHeader:!1,playRequests:0,hasDecodedFrame:!1,vfcArmed:!1},bn=()=>{const pn=N();pn?xn.textContent="ลดการเคลื่อนไหว · ไม่เล่นอัตโนมัติ":H?xn.textContent="หยุดภาพเคลื่อนไหวแล้ว":xn.textContent=`${re.duration} s · ปิดเสียง · เล่นวน`;const Dn=b==="2"&&O===S||G()&&O===0,vi=typeof Ue.requestVideoFrameCallback=="function"?un.hasDecodedFrame&&Ue.readyState>=2:Ue.readyState>=2&&(!Ue.paused||Ue.currentTime>0),ki=!pn&&Dn&&vi&&(!Ue.paused||Ue.currentTime>0);Ge.style.transition=b==="2"&&O!==0?"":"none",Ge.style.opacity=ki?"0":"1"};un.syncPanelUI=bn,Ue.addEventListener("playing",()=>{we.dataset.playing="1",typeof Ue.requestVideoFrameCallback=="function"?un.hasDecodedFrame||tn(un):Ue.readyState>=2&&(un.hasDecodedFrame=!0),bn()}),Ue.addEventListener("pause",()=>{we.dataset.playing="0",bn()}),Ue.addEventListener("loadeddata",()=>{typeof Ue.requestVideoFrameCallback!="function"&&Ue.readyState>=2&&!Ue.paused&&(un.hasDecodedFrame=!0),bn()}),Ue.addEventListener("loadedmetadata",()=>{Ue.videoWidth>0&&Ue.videoHeight>0&&Je.style.setProperty("--p2c-aspect",`${Ue.videoWidth} / ${Ue.videoHeight}`)}),we.addEventListener("focus",()=>{if(!R){if(N()){const pn=we.getBoundingClientRect(),Dn=$();(pn.top<Dn+8||pn.bottom>window.innerHeight-8)&&we.scrollIntoView({block:"center",behavior:"instant"});return}Ln(Wt(O))}}),bn(),T.appendChild(we),Be.push(un)}),rt=document.createElement("div"),rt.className="p2c-side",rt.setAttribute("aria-hidden","true"),Be.forEach(w=>{const O=document.createElement("div");O.className="showcase-sheet-caption showcase-sheet-caption--4202 p2c-caption p2c-side-block",O.dataset.key=w.key,w.infoEl.childNodes.forEach(re=>{const de=re.cloneNode(!0);de.removeAttribute&&de.removeAttribute("id"),O.append(de)}),rt.append(O),w.sideBlock=O}),T.append(rt));function at(w){if(!(!w||!w.video)&&!w.video.paused)try{w.video.pause()}catch{}}function bt(w=null){for(const O of Be)O!==w&&at(O)}function tn(w){!w||!w.video||typeof w.video.requestVideoFrameCallback!="function"||w.vfcArmed||(w.vfcArmed=!0,w.video.requestVideoFrameCallback(()=>{w.vfcArmed=!1,w.hasDecodedFrame=!0,w.syncPanelUI()}))}function Ve(w){const O=w===null;F=O?null:w;const re=O?1:Number(w.toFixed(4)),de=O?"":String(re);p&&(p.style.opacity=O?"":"1",p.style.backgroundColor=O?"":`rgba(5, 7, 13, ${re})`),W&&(W.style.opacity=de),x&&(O||x.style.visibility!=="hidden")&&(x.style.opacity=de),rt&&(rt.style.opacity=de),Be.forEach((xe,we)=>{if(we===0)xe.glowEl&&(xe.glowEl.style.opacity=de),xe.stripEl&&(xe.stripEl.style.opacity=de),xe.infoEl&&(O||xe.infoEl.style.visibility!=="hidden")&&(xe.infoEl.style.opacity=de),xe.panel&&(xe.panel.style.background=O?"":`linear-gradient(155deg, rgba(255, 255, 255, ${(.06*re).toFixed(4)}), rgba(7, 10, 17, ${(.94*re).toFixed(4)}))`,xe.panel.style.borderColor=O?"":`rgba(255, 255, 255, ${(.24*re).toFixed(4)})`,xe.panel.style.boxShadow=O?"":`0 28px 80px rgba(0, 0, 0, ${(.72*re).toFixed(4)}), 0 0 64px rgba(var(--frame-glow-rgb, 84, 144, 210), ${(.34*re).toFixed(4)})`);else if(!O){const Te=parseFloat(xe.article.style.opacity||"1"),Xe=Number.isFinite(Te)?Te*re:re;xe.article.style.opacity=String(Number(Xe.toFixed(4)))}})}function et(){for(const w of Be)if(w.video.preload!=="auto"&&(w.video.preload="auto"),w.index===0&&w.video.readyState<2&&w.video.networkState===0)try{w.video.load()}catch{}}function xt(w){if(!w||!w.video||(w.video.preload!=="auto"&&(w.video.preload="auto"),w.hasDecodedFrame||tn(w),!w.video.paused))return;w.playRequests+=1;const O=w.video.play();O&&typeof O.catch=="function"&&O.catch(()=>{})}function We(){const w=Be[0];if(w&&(at(w),w.hasDecodedFrame=!1,w.video.currentTime>.001))try{w.video.currentTime=0}catch{}}function Le(w=!1){if(!ce||!Pe)return;const O=Be[S];if(!O)return;const re=O.video,de=Pe.width,xe=Pe.height;if(re.readyState>=2&&re.videoWidth>0)try{ce.drawImage(re,0,0,de,xe),He=O.key}catch{}else if(w||He!==O.key){const we=O.posterImg;if(we&&we.complete&&we.naturalWidth>0)try{ce.drawImage(we,0,0,de,xe),He=O.key}catch{}else ce.fillStyle="#05070d",ce.fillRect(0,0,de,xe),He=null}W&&(W.dataset.key=He||"")}for(const w of Be)w.posterImg=null;function qe(w){pe=0,!(N()||!(b==="2"||b==="cut")||document.hidden)&&(w-Oe>=60&&(Oe=w,Le(!1)),pe=window.requestAnimationFrame(qe))}function Fe(){pe||N()||document.hidden||(b==="2"||b==="cut")&&(pe=window.requestAnimationFrame(qe))}Q&&Q.addEventListener("click",()=>{H=!H,ee();for(const w of Be)w.syncPanelUI();H?(bt(null),Le(!0)):ht()});function Dt(w){if(!w||w.hidden)return 0;const O=window.getComputedStyle(w);if(O.display==="none"||O.visibility==="hidden"||parseFloat(O.opacity||"1")<.35)return 0;const re=w.getBoundingClientRect();if(re.width<=0||re.height<=0)return 0;const de=window.innerWidth||1,xe=window.innerHeight||1,we=Math.max(0,Math.min(re.right,de)-Math.max(re.left,0)),Te=Math.max(0,Math.min(re.bottom,xe)-Math.max(re.top,0));return we*Te/(re.width*re.height)}function mt(){var xe;const w=G();if(H||N()||document.hidden||M||b!=="2"&&!w||Dt(r)<.35)return null;const re=Be[w?0:S];return!re||re.article.hidden||re.mediaHiddenByHeader?null:((xe=re.bendSkin)!=null&&xe.active?Dt(re.panel):Dt(re.mediaBox))>=.35?re:null}function ht(){te(),ee();const w=mt();bt(w),w&&xt(w),Fe()}function Yt(){const w=window.innerWidth||1440,O=w<=640,re=O?Math.min(324,Math.round(w*.9)):Math.min(720,Math.round(w*.5)),de=Math.round(O?w*.14:w*.1),xe=re+de,we=Math.round((w-re)*.5),Te=Math.max(0,le.length-1),Je=-(re+2)-Te*xe,Ue=we-Je;return{vw:w,sheetW:re,gap:de,pitch:xe,startX:we,endXForFirst:Je,totalTravel:Ue}}let _t=null;function it(){const w=window.innerWidth||1440,O=window.innerHeight||900;if(_t&&_t.vw===w&&_t.vh===O)return _t;const re=ge?{article:ge}:null;if(!re||!d)return _t;const{sheetW:de,startX:xe}=Yt(),we=d.hidden,Te=d.style.visibility,Xe=re.article.style.width,Je=re.article.style.transform;we&&(d.style.visibility="hidden",d.hidden=!1),re.article.style.width=`${de}px`,re.article.style.transform=`translate3d(${xe}px, 0, 0)`;const Ue=re.article.getBoundingClientRect(),Ge=d.getBoundingClientRect();return re.article.style.width=Xe,re.article.style.transform=Je,we&&(d.hidden=!0,d.style.visibility=Te),Ue.height>0&&(_t={vw:w,vh:O,h:Number(Ue.height.toFixed(3)),topInPhase:Number((Ue.top-Ge.top).toFixed(3))}),_t}function Pt(){const w=Yt();return{L:w,ppv:w.totalTravel/Math.max(.001,Mt.P1_CLEAR-Mt.P1_START)}}const It={OUT_SCALE:1.6,IN_SCALE:.45,TEXT_GAP:40,TEXT_OUT:[.1,.3],TEXT_IN:[.75,.95]},kt={PERSPECTIVE:1e3,DESKTOP_DEG:26.8,MOBILE_DEG:18,BEND_SAGITTA_RATIO:.037,SLICES:40},fn=(w,O,re)=>Math.max(0,Math.min(1,(w-O)/(re-O))),jn=w=>{const O=Math.max(0,Math.min(1,w));return O*O*(3-2*O)},$t=(w,O,re)=>w+(O-w)*re;function zt(w,O,re=kt.PERSPECTIVE){if(Math.abs(O)<.001)return w;const de=O*Math.PI/180,xe=w*Math.cos(de),we=-w*Math.sin(de);return xe*(re/(re-we))}function C(w){if(w.bendSkin)return w.bendSkin;const O=document.createElement("canvas");O.className="p2c-bend-surface",O.hidden=!0,O.setAttribute("aria-hidden","true"),w.panel.append(O);const re=document.createElement("canvas");return w.bendSkin={skin:O,ctx:O.getContext("2d"),comp:re,compCtx:re.getContext("2d"),active:!1,w:0,h:0,sagitta:0},w.bendSkin}function Z(w,O,re,de){var vi,ki;const xe=C(w),we=de>=.8&&O>=40&&re>=40&&!N();if(xe.active=we,xe.w=O,xe.h=re,xe.sagitta=de,xe.skin.hidden===we&&(xe.skin.hidden=!we,w.article.classList.toggle("is-p2-bending",we)),!we)return;const Te=Math.ceil(de)+6,Xe=Math.round(re+Te*2),Je=Math.round(O),Ue=Math.round(re);(xe.comp.width!==Je||xe.comp.height!==Ue)&&(xe.comp.width=Je,xe.comp.height=Ue),(xe.skin.width!==Je||xe.skin.height!==Xe)&&(xe.skin.width=Je,xe.skin.height=Xe,xe.skin.style.width=`${Je}px`,xe.skin.style.height=`${Xe}px`,xe.skin.style.top=`${-Te}px`);const Ge=xe.compCtx,wt=Ge.createLinearGradient(0,0,Je*.4,Ue);wt.addColorStop(0,"rgba(255, 255, 255, 0.06)"),wt.addColorStop(1,"rgba(7, 10, 17, 0.94)"),Ge.fillStyle="#070a11",Ge.fillRect(0,0,Je,Ue),Ge.fillStyle=wt,Ge.fillRect(0,0,Je,Ue);const ut=Je<=360?8:12,Gt=Math.max(1,Je-ut*2),Sn=w.clip.width>0&&w.clip.height>0?w.clip.width/w.clip.height:16/9,cn=Math.min(Ue-ut-24,Math.round(Gt/Sn));Ge.fillStyle="#05070d",Ge.fillRect(ut,ut,Gt,cn);const xn=w.video;if(xn&&xn.readyState>=2&&xn.videoWidth>0&&(w.hasDecodedFrame||!xn.paused||xn.currentTime>0))try{Ge.drawImage(xn,ut,ut,Gt,cn)}catch{}else{const mn=((vi=w.clip)==null?void 0:vi.glowRgb)||"104, 152, 236",Jt=Ge.createLinearGradient(ut,ut,ut+Gt,ut+cn);Jt.addColorStop(0,`rgba(${mn}, 0.22)`),Jt.addColorStop(1,"#05070d"),Ge.fillStyle=Jt,Ge.fillRect(ut,ut,Gt,cn),Ge.fillStyle="rgba(207, 224, 242, 0.72)",Ge.font=`500 ${Je<=360?10:12}px "JetBrains Mono", monospace`,Ge.textAlign="center",Ge.textBaseline="middle",Ge.fillText(`ANIME — ${Li(w.index+1)}`,ut+Gt*.5,ut+cn*.42),Ge.fillStyle="#f2f6fb",Ge.font=`600 ${Je<=360?15:22}px "Space Grotesk", sans-serif`,Ge.fillText(w.title||"",ut+Gt*.5,ut+cn*.56)}const oi=ut+cn+18;oi<Ue-4&&(Ge.fillStyle="#cfe0f2",Ge.font=`500 ${Je<=360?9:11}px "JetBrains Mono", monospace`,Ge.textBaseline="alphabetic",Ge.textAlign="left",Ge.fillText("ANIME · LOCAL CLIP",ut,oi),Ge.textAlign="right",Ge.fillText(((ki=w.statusNote)==null?void 0:ki.textContent)||"",Je-ut,oi));const Zt=xe.ctx,Gn=kt.SLICES,un=mn=>{const Jt=mn/Je;return 4*Jt*(1-Jt)},bn=mn=>Te-de*un(mn),pn=mn=>Te+Ue+de*.55*un(mn),Dn=new Path2D;Dn.moveTo(.6,bn(0)+.6);for(let mn=1;mn<=Gn;mn+=1){const Jt=mn*Je/Gn;Dn.lineTo(Math.min(Je-.6,Jt),bn(Jt)+.6)}for(let mn=Gn;mn>=0;mn-=1){const Jt=mn*Je/Gn;Dn.lineTo(Math.max(.6,Math.min(Je-.6,Jt)),pn(Jt)-.6)}Dn.closePath(),Zt.clearRect(0,0,Je,Xe),Zt.save(),Zt.clip(Dn);for(let mn=0;mn<Gn;mn+=1){const Jt=mn*Je/Gn,Za=(mn+1)*Je/Gn,$s=(Jt+Za)*.5,oc=bn($s)-1.2,ac=pn($s)-oc+1.2,lc=Math.max(1,Za-Jt+1);Zt.drawImage(xe.comp,Jt,0,Math.min(Je-Jt,lc),Ue,Jt,oc,Math.min(Je-Jt,lc),ac)}Zt.restore(),Zt.strokeStyle="rgba(255, 255, 255, 0.28)",Zt.lineWidth=1,Zt.stroke(Dn)}let ae=0;function oe(){if(ae=0,N()||document.hidden||b!=="2")return;let w=!1;for(const O of Be){const re=O.bendSkin;re&&re.active&&(O.video.paused||(Z(O,re.w,re.h,re.sagitta),w=!0))}w&&(ae=window.requestAnimationFrame(oe))}function K(){ae||N()||document.hidden||b!=="2"||Be.some(w=>{var O;return((O=w.bendSkin)==null?void 0:O.active)&&!w.video.paused})&&(ae=window.requestAnimationFrame(oe))}function Ce(w){const O=w.vw,re=Math.min(340,Math.max(240,Math.round(O*.24))),de=O>680&&w.sheetW+It.TEXT_GAP+re+48<=O,xe=de?Math.max(24,Math.round((O-(w.sheetW+It.TEXT_GAP+re))/2)):w.startX,we=It.TEXT_IN[0]+.01,Te=$t(Math.round(O*.78),xe+w.sheetW/2,we)+w.sheetW*$t(It.IN_SCALE,1,we)/2,Xe=de?Math.max(re,Math.min(400,Math.floor(O-12-(Te+It.TEXT_GAP)))):re;return{side:de,restX:xe,textX:xe+w.sheetW+It.TEXT_GAP,textW:re,sideW:Xe}}function Ye(w){const{L:O,ppv:re}=Pt(),de=Be.length,xe=O.pitch/re,we=Math.max(0,Math.min(Mt.P2_TOTAL_VH,w-Mt.P2_START)),Te=we/xe;let Xe=Math.min(de-1,Math.floor(Te+1e-9)),Je=Te-Xe,Ue=0;return Xe>=de-1&&(Xe=de-1,Je=0,Ue=Math.max(0,we-(de-1)*xe)*re),{L:O,ppv:re,i:Xe,u:Je,t:Je,exitPx:Ue}}function Ze(w,O=null){const{L:re,ppv:de,i:xe,t:we,exitPx:Te}=Ye(w),Xe=it(),Je=T&&p?T.getBoundingClientRect().top-p.getBoundingClientRect().top:0,Ue=Ce(re),Ge=re.sheetW,wt=Math.round(Ge*.625),ut=Xe?Number((Xe.topInPhase-Je).toFixed(3)):null,Gt=Ue.restX+Ge/2,Sn=-(Ge*It.OUT_SCALE)/2-24,cn=Math.round(re.vw*(Ue.side?.78:.82)),xn=N(),In=xn?0:re.vw<=680?kt.MOBILE_DEG:kt.DESKTOP_DEG,oi=O!==null?In*jn((O-.6)/.4):In,Zt=Gt+zt(Ge/2,In),Gn=!xn&&O===null&&we>.005&&we<.995?Math.sin(we*Math.PI):0;return T&&T.classList.toggle("p2c-track--side",Ue.side),Be.forEach((un,bn)=>{let pn,Dn,vi,ki;bn<xe?(pn=Sn,Dn=It.OUT_SCALE,vi=0,ki=0):bn===xe?(pn=$t(Gt,Sn,we)-Te,Dn=$t(1,It.OUT_SCALE,we),vi=1-fn(we,.45,.6),ki=1-fn(we,It.TEXT_OUT[0],It.TEXT_OUT[1]),Te>0&&Ue.side&&(ki=Math.min(ki,1-fn(Te/(Gt-Sn),It.TEXT_OUT[0],It.TEXT_OUT[1])))):bn===xe+1?(pn=$t(cn,Gt,we),Dn=$t(It.IN_SCALE,1,we),vi=fn(we,.35,.55),ki=fn(we,It.TEXT_IN[0],It.TEXT_IN[1])):(pn=cn,Dn=It.IN_SCALE,vi=0,ki=0);const mn=Number((pn-Ge/2).toFixed(2)),Jt=un.article;Jt.hidden=!1,Jt.style.width=`${Ge}px`,Xe&&(Jt.style.height=`${Xe.h}px`,Jt.style.top=`${ut}px`);const Za=Number(Dn.toFixed(4));Jt.style.transform=`translate3d(${mn}px, 0, 0) scale(${Za})`,Jt.style.opacity=String(Number(vi.toFixed(4))),Jt.style.pointerEvents=vi<.05?"none":"",Jt.style.zIndex=bn===xe+1?"3":bn===xe?"2":"1";const $s=bn===0?oi:In;un.panel&&(un.panel.style.transform=$s>.01?`perspective(${kt.PERSPECTIVE}px) rotateY(${Number($s.toFixed(3))}deg)`:"");const oc=vi>.02&&(bn===xe||bn===xe+1)?Gn:0,ac=wt*kt.BEND_SAGITTA_RATIO*oc;if(Z(un,Ge,wt,ac),un.cardX=mn,un.slide={cx:Number(pn.toFixed(2)),s:Za,op:Number(vi.toFixed(4)),textOp:Number(ki.toFixed(4)),tiltDeg:Number($s.toFixed(3)),bendSagittaRatio:Number((ac/Math.max(1,wt)).toFixed(4))},un.sideBlock){un.sideBlock.style.opacity=Ue.side?String(Number(ki.toFixed(4))):"0";const lc=pn+Dn*zt(Ge/2,$s),Pp=Number((lc-Zt).toFixed(2));un.sideBlock.style.transform=Ue.side&&Pp?`translate3d(${Pp}px, -50%, 0)`:""}un.infoEl.style.setProperty("--p2c-text-op",Ue.side?"1":String(Number(ki.toFixed(4))))}),rt&&(rt.hidden=!Ue.side,Ue.side&&ut!=null&&(rt.style.left=`${Number((Zt+It.TEXT_GAP).toFixed(2))}px`,rt.style.width=`${Ue.sideW}px`,rt.style.top=`${Number((ut+Ge*.625/2).toFixed(3))}px`)),K(),{L:re,ppv:de}}function Ke(w){const{L:O,ppv:re}=Pt();return Mt.P2_START+w*O.pitch/re}function lt(w){const O=Be.length;if(!O)return 0;const{L:re,ppv:de}=Pt(),xe=re.pitch/de,we=(w-Mt.P2_START)/xe;let Te=Math.max(0,Math.min(O-1,Math.round(we)));const Xe=S;return Te!==Xe&&Math.abs(Te-Xe)===1&&Math.abs(we-(Xe+Te)/2)*xe<.02&&(Te=Xe),Te}let ct=null;function ot(w){return!w||w.width<=0||w.height<=0?null:{x:Number(w.left.toFixed(2)),y:Number(w.top.toFixed(2)),width:Number(w.width.toFixed(2)),height:Number(w.height.toFixed(2))}}let yt="";function Ut(w=!1){const O=Be[0];if(!O||!O.mediaBox||!p)return ct;const re=`${window.innerWidth}x${window.innerHeight}`;if(!w&&ct&&yt===re)return ct;const de=p.hidden,xe=p.style.visibility,we=p.style.opacity,Te=["transform","opacity","pointerEvents","zIndex"],Xe=Be.map(wt=>({a:Object.fromEntries(Te.map(ut=>[ut,wt.article.style[ut]])),panelTx:wt.panel?wt.panel.style.transform:"",info:wt.infoEl.style.getPropertyValue("--p2c-text-op"),side:wt.sideBlock?wt.sideBlock.style.opacity:"",sideTx:wt.sideBlock?wt.sideBlock.style.transform:"",hidden:wt.article.hidden})),Je=rt?{css:rt.style.cssText,hidden:rt.hidden}:null;de&&(p.style.visibility="hidden",p.style.opacity="0",p.hidden=!1),Ze(Mt.P2_START,0);const Ue=p.getBoundingClientRect().top,Ge=ot(O.mediaBox.getBoundingClientRect());return Ge&&(Ge.y=Number((Ge.y-Ue).toFixed(2))),Be.forEach((wt,ut)=>{Object.assign(wt.article.style,Xe[ut].a),wt.panel&&(wt.panel.style.transform=Xe[ut].panelTx),wt.infoEl.style.setProperty("--p2c-text-op",Xe[ut].info),wt.sideBlock&&(wt.sideBlock.style.opacity=Xe[ut].side,wt.sideBlock.style.transform=Xe[ut].sideTx),wt.article.hidden=Xe[ut].hidden}),Je&&(rt.style.cssText=Je.css,rt.hidden=Je.hidden),de&&(p.hidden=!0,p.style.visibility=xe,p.style.opacity=we),Ge&&(ct=Ge,yt=re),ct}const ln={"--x":"0px","--y":"0px","--r":"0deg","--s":"1","--a":"1","--z":"20"};function on(){const w=ue[0];if(!w||!d)return null;const{width:O}=B(),re=d.hidden,de=d.style.visibility,xe=d.style.getPropertyValue("--panel"),we={};for(const Ue of Object.keys(ln))we[Ue]=w.article.style.getPropertyValue(Ue),w.article.style.setProperty(Ue,ln[Ue]);re&&(d.style.visibility="hidden",d.hidden=!1),d.style.setProperty("--panel",`${O}px`);const Te=ot(w.canvas.getBoundingClientRect());for(const Ue of Object.keys(ln))we[Ue]?w.article.style.setProperty(Ue,we[Ue]):w.article.style.removeProperty(Ue);if(xe&&d.style.setProperty("--panel",xe),re&&(d.hidden=!0,d.style.visibility=de),!Te)return null;const Xe=w.metric;let Je=null;if(Xe&&Xe.mode==="real"&&Xe.cardW&&Xe.cardH){const Ue=Te.width/Xe.cardW,Ge=Te.height/Xe.cardH;Je={x:Number((Te.x+Xe.drawX*Ue).toFixed(2)),y:Number((Te.y+Xe.drawY*Ge).toFixed(2)),width:Number((Xe.drawW*Ue).toFixed(2)),height:Number((Xe.drawH*Ge).toFixed(2))}}return{canvasRect:Te,coverRect:Je}}function Ft(){var w;return((w=on())==null?void 0:w.canvasRect)||null}function dt(){const w=on();return(w==null?void 0:w.coverRect)||null}function kn(w){var xe,we;const O=i==null?void 0:i();if(N())return{progress:1,stage:"done",word:q("#showcase-reduced-works-canvas",ie)};const re=Number(Math.max(0,Math.min(1,w/Mt.ENTRY_END)).toFixed(4));let de="done";return w<.6?de="word":w<1.2?de="mosaic":w<Mt.ENTRY_END&&(de="assemble"),{progress:re,stage:de,word:((xe=O==null?void 0:O.books)==null?void 0:xe.word)||null,assembleRect:((we=O==null?void 0:O.books)==null?void 0:we.assembleRect)||null}}function Ot(w){var Xe,Je,Ue,Ge;const O=i==null?void 0:i(),re=Ut(!1);if(N())return{progress:1,stage:"done",word:q("#showcase-reduced-anime-canvas",k),assembleRect:null,panelMediaRect:re};const de=w-Mt.CUT_START,xe=Mt.CUT_END-Mt.CUT_START;if(de<0)return{progress:0,stage:"none",word:((Xe=O==null?void 0:O.anime)==null?void 0:Xe.word)||null,assembleRect:((Je=O==null?void 0:O.anime)==null?void 0:Je.assembleRect)||null,panelMediaRect:re};const we=Number(Math.max(0,Math.min(1,de/xe)).toFixed(4));let Te="done";return de<.6?Te="word":de<1.2?Te="mosaic":de<xe&&(Te="assemble"),{progress:we,stage:Te,word:((Ue=O==null?void 0:O.anime)==null?void 0:Ue.word)||null,assembleRect:((Ge=O==null?void 0:O.anime)==null?void 0:Ge.assembleRect)||null,panelMediaRect:re}}function ri(){r.classList.add("is-reduced-motion"),h.dataset.phase="1",r.dataset.phase="1",b="1",bt(null),_e&&(_e.hidden=!1),Me&&(Me.hidden=!1),X(),d&&(d.hidden=!1,d.style.visibility="",d.style.opacity=""),v&&(v.hidden=!0),p&&(p.hidden=!1,p.style.visibility="",p.style.opacity=""),fe&&cancelAnimationFrame(fe),fe=0,ve=0,j=0;for(const w of ue)w.article.style.transform="none",w.article.style.width="",w.glassPanel.style.transform="none",w.bend(0,0,0,0),Re(w,!1);for(const w of Be)w.article.hidden=!1,w.article.style.transform="none",w.article.style.opacity="1",w.article.style.width="",w.panel&&(w.panel.style.transform=""),Z(w,0,0,0),w.article.style.height="",w.article.style.top="",w.article.style.pointerEvents="",w.article.style.zIndex="",w.infoEl.style.opacity="",w.infoEl.style.removeProperty("--p2c-text-op"),w.syncPanelUI();rt&&(rt.hidden=!0),T&&T.classList.remove("p2c-track--side"),m&&(m.textContent=`01 — ${Li(c.length)}`),A&&(A.textContent=`01 — ${Li(u.length)}`),ee(),te()}function Vi(w){if(N()){ri();return}r.classList.remove("is-reduced-motion"),_e&&(_e.hidden=!0),Me&&(Me.hidden=!0);const O=Mt.totalVh,de=Math.max(0,Math.min(1,Number(w)||0))*O;L=de;const xe=b;let we="entry";if(de<Mt.ENTRY_END?we="entry":de<Mt.CUT_START?we="1":de<Mt.CUT_END?we="cut":we="2",(we!==b||h.dataset.phase!==we)&&(b=we,h.dataset.phase=we,r.dataset.phase=we,t==null||t(we)),we==="entry")d&&(d.hidden=!0),v&&(v.hidden=!0),Ve(null),p&&(p.hidden=!0,p.style.opacity="",p.style.pointerEvents=""),Q&&(Q.style.pointerEvents=""),bt(null);else if(we==="1"){d&&(d.hidden=!1),v&&(v.hidden=!0),Ve(null),p&&(p.hidden=!0,p.style.opacity="",p.style.pointerEvents=""),Q&&(Q.style.pointerEvents="");for(const Te of ue)Te.article.style.transform&&(Te.article.style.transform=""),Te.article.style.width&&(Te.article.style.width=""),Te.glassPanel.style.transform&&(Te.glassPanel.style.transform=""),Re(Te,!1);ft(De(de),Se||xe!=="1"),bt(null)}else if(we==="cut"){d&&(d.hidden=!0),v&&(v.hidden=!0),et(),S=0;const Te=Mt.CUT_END-Mt.CUT_START,Xe=Math.max(0,Math.min(Te,de-Mt.CUT_START)),Je=Mt.ANIME_CROSSFADE_LOCAL_START;if(Xe>=Je-Y&&p){const Ue=Math.max(0,Math.min(1,(Xe-Je)/Math.max(.01,Te-Je)));p.hidden=!1,p.style.pointerEvents="none",Q&&(Q.style.pointerEvents="auto"),Ze(Mt.P2_START,Ue),A&&(A.textContent=`01 / ${Li(Be.length)}`),Ve(Ue),te(),ht(),Be.forEach(Ge=>Ge.syncPanelUI()),Le(!1),Fe()}else p&&(de<D-Y&&We(),bt(null),Ve(null),p.hidden=!0,p.style.pointerEvents="",Q&&(Q.style.pointerEvents=""),Be.forEach(Ue=>Ue.syncPanelUI()))}else{d&&(d.hidden=!0),v&&(v.hidden=!0),Ve(null),p&&(p.hidden=!1,p.style.opacity="",p.style.pointerEvents=""),Q&&(Q.style.pointerEvents="");const Te=Math.max(1,Be.length);Ze(de);const Xe=lt(de);S=Xe,Be.forEach(Je=>Je.syncPanelUI()),A&&(A.textContent=`${Li(Xe+1)} / ${Li(Te)}`),te(),et(),ht(),Le(!1)}}function Wn(w){const O=Math.max(0,Math.min(le.length-1,w)),re=Mt.P1_START+O*lr.STEP_VH;return Math.max(0,Math.min(1,re/Mt.totalVh))}function Ys(w){const O=c.findIndex(re=>re.category===w);return Wn(O>=0?O:0)}function Wt(w=0){const O=Math.max(0,Math.min(Be.length-1,w)),re=Ke(O)+.002;return Math.max(0,Math.min(1,re/Mt.totalVh))}function Ln(w){Se=!0;try{Vi(w),n==null||n(w),Vi(w)}finally{Se=!1}te()}function Pi(w){return w==="books"?le.find(O=>O.dataset.category==="BOOK")||d||r:w==="manga"?le.find(O=>O.dataset.category==="MANGA")||d||r:(w==="anime"||w==="character")&&p||r}function Kn(){return null}function si(){const w=[];return le.forEach((O,re)=>w.push({kind:"sheet",index:re,el:O})),Be.forEach((O,re)=>{w.push({kind:"panel",index:re,el:O.article,rec:O})}),Q&&!Q.hidden&&w.push({kind:"toggle",index:Be.length-1,el:Q}),w}function Mr(w){R=!0;try{if(w.kind==="sheet")Ln(Wn(w.index)),w.el.focus({preventScroll:!0});else if(w.kind==="panel")Ln(Wt(w.index)),w.el.focus({preventScroll:!0});else if(w.kind==="control"){Ln(Wt(w.index));const O=Kn(w.rec);O&&!O.hidden||w.rec.article.focus({preventScroll:!0})}else w.kind==="toggle"&&(Ln(Wt(Math.max(0,Be.length-1))),Q&&!Q.hidden&&Q.focus({preventScroll:!0}))}finally{R=!1}}function Xr(){const w=document.getElementById("showcase-view-all-btn");if(!w)return!1;const O=document.getElementById("scene-showcase-cta");if(O){const re=Math.max(0,Math.round(O.getBoundingClientRect().top+window.scrollY-window.innerHeight*.25));window.scrollTo({top:re,left:0,behavior:"instant"})}return te(),ht(),w.focus({preventScroll:!0}),!0}function Cp(){const w=document.querySelector(".hero-scroll-hint");return w?(window.scrollTo({top:0,left:0,behavior:"instant"}),te(),ht(),w.focus({preventScroll:!0}),!0):!1}return document.addEventListener("keydown",w=>{if(w.key!=="Tab"||M||N())return;const O=document.activeElement,re=document.getElementById("showcase-view-all-btn"),de=si();if(de.length===0)return;if(O===re&&w.shiftKey){w.preventDefault(),Mr(de[de.length-1]);return}if(O===d){w.preventDefault(),w.shiftKey?Cp():Mr(de[0]);return}if(O===p){w.preventDefault();const Te=de.findIndex(Xe=>Xe.kind==="panel");w.shiftKey?Mr(de[Math.max(0,Te-1)]):Mr(de[Math.max(0,Te)]);return}const xe=de.findIndex(Te=>Te.el===O);if(xe>=0){if(w.shiftKey){w.preventDefault();const Te=xe-1;Te>=0?Mr(de[Te]):Cp()}else{w.preventDefault();const Te=xe+1;Te<de.length?Mr(de[Te]):Xr()}return}const we=document.querySelector(".hero-scroll-hint");O===we&&!w.shiftKey&&(w.preventDefault(),Mr(de[0]))}),document.addEventListener("visibilitychange",()=>ht()),window.addEventListener("scroll",()=>{te(),ht()},{passive:!0}),window.addEventListener("resize",()=>{if(ct=null,_t=null,he=-1,N())ri();else{Se=!0;try{Vi(L/Mt.totalVh)}finally{Se=!1}te()}}),typeof(e==null?void 0:e.addEventListener)=="function"&&e.addEventListener("change",()=>{if(he=-1,N())ri();else{Se=!0;try{Vi(L/Mt.totalVh)}finally{Se=!1}}}),N()?ri():(h.dataset.phase="entry",r.dataset.phase="entry",Vi(0),te()),{updateProgress:Vi,syncVideoPlayback:ht,syncHeaderClip:te,requestVideosLoadIfNearPhase2(){},setOverlayOpen(w){M=!!w,ht()},getProgressForPhase1Sheet:Wn,getProgressForFirstCategoryInPhase1:Ys,getProgressForPhase2Panel:Wt,getReducedTargetElement:Pi,getPanel0MediaRect:()=>Ut(!1),getCardCentersVh:()=>Be.map((w,O)=>Number(Ke(O).toFixed(4))),getSheet0CanvasRect:()=>Ft(),getSheet0CoverRect:()=>dt(),getReelState:()=>{const w=B();return{p:Number(P.toFixed(5)),target:Number(E.toFixed(5)),flex:Number(j.toFixed(4)),settled:P===E&&j===0,settledAt:ke,targetAt:me,maxP:Number(Ae.toFixed(5)),stepVh:lr.STEP_VH,width:w.width,height:w.height,active:he,sheets:ue.map(O=>{var re;return{key:O.key,bending:O.article.classList.contains("is-bending"),d:Number(O.article.dataset.reelD||0),synopsis:(re=O.metric)!=null&&re.synopsis?{fontPx:O.metric.synopsis.fontPx,lineCount:O.metric.synopsis.lineCount,overflow:O.metric.synopsis.overflow,plate:O.metric.synopsis.plate,textBox:O.metric.synopsis.textBox,region:O.metric.synopsis.region,widestPx:O.metric.synopsis.widestPx,maxTextW:O.metric.synopsis.maxTextW,lines:O.metric.synopsis.lines,text:O.metric.synopsis.text}:null,cover:O.metric?{url:O.workObj.image,sourceW:O.metric.sourceW,sourceH:O.metric.sourceH,drawX:O.metric.drawX,drawY:O.metric.drawY,drawW:O.metric.drawW,drawH:O.metric.drawH,layoutMode:O.metric.layoutMode,aspectErrorPct:O.metric.aspectErrorPct}:null}})}},getTotalVh:()=>Mt.totalVh,getState:()=>({phase:b,vhPos:Number(L.toFixed(4)),totalVh:Mt.totalVh,cardCentersVh:Be.map((w,O)=>Number(Ke(O).toFixed(4))),reducedMotion:N(),overlayOpen:M,consentGranted:U,mediaConsentGranted:U,motionStopped:H,entry:kn(L),animeEntry:Ot(L),phase1Keys:c.map(w=>w.key),phase1CoverStatuses:ue.map(w=>({key:w.key,status:w.article.dataset.coverStatus})),phase2Keys:u.map(w=>w.key),activePhase2Index:S,players:Be.map((w,O)=>({key:w.key,title:w.title,source:"local-video",src:w.clip.src,active:(b==="2"&&O===S||G()&&O===0)&&!w.article.hidden,paused:w.video.paused,currentTime:Number(w.video.currentTime.toFixed(3)),readyState:w.video.readyState,playRequests:w.playRequests,mediaHiddenByHeader:w.mediaHiddenByHeader,panelHidden:w.article.hidden})),backdropKey:He,animeSlide:{side:!!(T!=null&&T.classList.contains("p2c-track--side")),cards:Be.map(w=>w.slide||null)}})}}const wE=["book-01","manga-02","manhwa-03","anime-04","reading-1","reading-2","reading-3","reading-4"],ul={REEL_KEYS:wE};Os.registerPlugin(gt);let n_=0;gt.addEventListener("refresh",()=>{n_+=1});const i_="tan_archive_works_state_v2_reel",wp=Array.isArray(ul==null?void 0:ul.REEL_KEYS)&&ul.REEL_KEYS.length>0?ul.REEL_KEYS:["book-01","manga-02","manhwa-03","anime-04","reading-1","reading-2","reading-3","reading-4"],TE={books:{key:"books",label:"Books",badge:"BOOKS",gateIndex:0},comics:{key:"comics",label:"Comics",badge:"COMICS",gateIndex:1},anime:{key:"anime",label:"Anime",badge:"ANIME",gateIndex:2}};function tu(r,e){return{key:r.id,title:r.title,featured:r.id,subCategory:e,note:r.note||"",meta:r.meta||"",isThaiTitle:!!r.isThaiTitle,featuredCharacterId:r.featuredCharacterId||null}}const Ku={"book-01":{...tu(Kt.works[0],"BOOK"),author:"อุเก็ตสึ"},"manga-02":tu(Kt.works[1],"MANGA"),"manhwa-03":{...tu(Kt.works[2],"MANHWA"),platform:"WEBTOON"},"anime-04":tu(Kt.works[3],"ANIME")};function EE(r){if(!r)return"";if(r.featured==="book-01")return r.author?`Book · ${r.author}`:"Book";if(r.featured==="manga-02")return r.platform?`${r.platform}`:"Manga";if(r.featured==="manhwa-03")return r.platform?`${r.platform}`:"Manhwa";if(r.featured==="anime-04")return r.platform?`${r.platform}`:"Anime";const e=[];if(r.platform&&e.push(r.platform),r.publisher_title?e.push(r.publisher_title):r.as_noted&&e.push(r.as_noted),e.length>0)return e.join(" · ");const t=String(r.subCategory||"").toUpperCase();return t==="MANGA"?"Manga":t==="MANHWA"?"Manhwa":t==="ANIME"?"Anime":t==="BOOK"?"Book":""}function r_(){return wp.map(r=>Ku[r]?{...Ku[r]}:{key:r,title:r,subCategory:"MANHWA"})}let io=null,nu=null;function s_(r){const s=Math.max(1,r.length),o=[];for(let l=0;l<s;l+=1){const c=s>1?l/(s-1):0;o.push(Number((1.6+c*3.2).toFixed(4)))}const a=Number((1.6+3.2+.3+.5).toFixed(4));return{IN:1.6,FLOW:3.2,HOLD:.3,OUT:.5,n:s,itemAnchorsVh:o,totalVh:a}}const o_=["01","02","03","04"],AE=!0;function CE(){var r,e,t,n,i,s,o;try{const a=(t=(e=(r=window.performance)==null?void 0:r.getEntriesByType)==null?void 0:e.call(r,"navigation"))==null?void 0:t[0];if(a&&typeof a.type=="string")return a.type}catch{}return((i=(n=window.performance)==null?void 0:n.navigation)==null?void 0:i.type)===1?"reload":((o=(s=window.performance)==null?void 0:s.navigation)==null?void 0:o.type)===2?"back_forward":"navigate"}const Af=CE(),a_=Af==="reload"||Af==="back_forward";function RE(){try{const r=window.sessionStorage.getItem(i_);if(!r)return null;const e=JSON.parse(r);if(e&&TE[e.category]){const t=e.section==="before-works"||e.section==="works"||e.section==="after-works"?e.section:null;return{category:e.category,itemIndex:Number.isInteger(e.itemIndex)&&e.itemIndex>=0?e.itemIndex:0,phase:e.phase==="end"?"end":e.phase==="gate"?"gate":"items",section:t,scrollY:Number.isFinite(e.scrollY)&&e.scrollY>=0?Math.round(e.scrollY):0}}}catch{}return null}function l_(r=window.scrollY){return Xt?r<Xt.start-4?"before-works":r>Xt.end+4?"after-works":"works":r<=40?"before-works":"works"}function Zu(r,e,t,{section:n=null,scrollY:i=null}={}){try{const s=Number.isFinite(i)?Math.max(0,Math.round(i)):Math.max(0,Math.round(window.scrollY)),o=n||l_(s);window.sessionStorage.setItem(i_,JSON.stringify({category:r,itemIndex:e,phase:t,section:o,scrollY:s}))}catch{}}const PE=RE(),Di=a_?PE:null;let Va="reel",Pn=r_(),Zi=s_(Pn),Gr=(Di==null?void 0:Di.phase)||"enter",zi=Math.min((Di==null?void 0:Di.itemIndex)||0,Math.max(0,Pn.length-1)),Tp=zi,Ju=zi,Gs=0,Qu=0,eh=0,P0=-1,Cf=!1,Ep=1;const th="tan_archive_hero_intro_seen",Xs=new URLSearchParams(window.location.search),xr=(()=>{const r=Xs.get("hero");if(r===null)return"b";const e=r.toLowerCase();return e==="a"||e==="b"||e==="c"?e:""})(),Po=xr==="b"&&Xs.get("tr")!=="0"&&!window.matchMedia("(prefers-reduced-motion: reduce)").matches,Au=Xs.get("hxfreeze")==="1",iu=Xs.get("hxvideo")==="fail",Sl=Po&&Xs.get("wf")!=="0",Ti={p:0,canvasOpacity:0,wallOpacity:0,drawRect:[0,0,0,0],focusRect:[0,0,0,0]},Ar=Xs.get("wl")!=="0"&&!window.matchMedia("(prefers-reduced-motion: reduce)").matches,nn={seg:"none",p:0};Ar&&document.documentElement.classList.add("wl-active");const fr={p:0,stage:"hero",playing:[],decoding:0};var U0;xr&&(document.documentElement.classList.add("hx-dark-hero",`hx-variant-${xr}`),Po&&document.documentElement.classList.add("hx-into-wall"),(U0=document.getElementById("scene-hero"))==null||U0.setAttribute("data-hero-variant",xr));const Wo=Xs.get("dev")==="1",kE=Wo&&Xs.get("mask")==="1",Ka=window.matchMedia("(prefers-reduced-motion: reduce)"),dn=Ka.matches,Oo=()=>window.innerWidth<=768,fh=window.matchMedia("(pointer: coarse)").matches;Wo&&document.documentElement.classList.add("dev-mode");dn&&document.documentElement.classList.add("reduced-motion");function LE(r){const e={Books:Array.isArray(On==null?void 0:On.order)?On.order.length:15,Manga:Number(hi==null?void 0:hi.manga),Manhwa:Number(hi==null?void 0:hi.manhwa),Anime:(Array.isArray(Bo)?Bo.length:20)+Number(hi==null?void 0:hi.anime),Character:Number(hi==null?void 0:hi.characters)},t=e.Books+e.Manga+e.Manhwa+e.Anime+e.Character;return{counts:e,total:t}}function c_(r=Kt){const{counts:e,total:t}=LE(),n=document.getElementById("footer-nav-columns"),i=l=>String(l).padStart(2,"0"),s='<span class="footer-arrow-badge" aria-hidden="true"><svg width="11" height="11" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2.1"><path d="M7 17L17 7M9 7h8v8" stroke-linecap="round" stroke-linejoin="round"/></svg></span>';if(n){const l=r.footerLinks||[],c=l.filter(p=>p.label!=="Top"),u=l.find(p=>p.label==="Top")||{label:"Top",selector:"#scene-hero"},h=p=>{const g=String(p.label||"").toLowerCase();return g==="books"||g==="manga"||g==="anime"||g==="character"?`href="#scene-works" data-nav-type="showcase" data-showcase-target="${g}"`:g==="manhwa"?'href="#category-room" data-open-room="manhwa"':`href="${p.selector||"#scene-hero"}" data-nav-type="section" data-nav-selector="${p.selector||"#scene-hero"}"`},d=c.map(p=>`<a class="footer-link footer-link--main" ${h(p)}><span>${p.label}</span>${s}</a>`).join(""),f=c.map(p=>{const g=p.label in e?i(e[p.label]):"00";return`<a class="footer-link footer-link--count" ${h(p)}><span>${p.label}</span><span class="footer-link-count">${g}</span></a>`}).join(""),v=`
      <a class="footer-link footer-link--main footer-link--top" ${h(u)}><span>Back to top</span>${s}</a>
      
    `;n.innerHTML=`
      <div class="footer-group" data-footer-group="sections">
        <span class="footer-group-heading">Sections</span>
        <div class="footer-group-links">${d}</div>
      </div>
      <div class="footer-group" data-footer-group="counts">
        <span class="footer-group-heading">Collection</span>
        <div class="footer-group-links">${f}</div>
      </div>
      <div class="footer-group" data-footer-group="top">
        <span class="footer-group-heading">Navigate</span>
        <div class="footer-group-links">${v}</div>
      </div>
    `}const o=document.getElementById("footer-titles-count");o&&(o.textContent=`${i(t)} TITLES ARCHIVED`);const a=document.getElementById("footer-copyright");a&&(a.textContent="© 2026 TAN ARCHIVE · Personal archive")}function IE(){const r=document.getElementById("hero-tagline");r&&(r.innerHTML=Kt.hero.taglineLines.map(n=>`<span class="hero-tagline-line">${n}</span>`).join(""));const e=document.getElementById("index-overlay-list");e&&(e.innerHTML=Kt.indexMenu.map(n=>{let i=`data-nav-type="section" data-nav-selector="${n.selector||"#scene-hero"}"`;return n.id==="books"||n.id==="manga"||n.id==="anime"||n.id==="character"?i=`data-nav-type="showcase" data-showcase-target="${n.id}"`:n.id==="manhwa"&&(i='data-open-room="manhwa"'),`
          <li class="index-overlay-item">
            <button type="button" class="index-overlay-link" ${i}>
              <span class="index-overlay-label">${n.label}</span>
              <span class="index-overlay-num">${n.index}</span>
            </button>
          </li>
        `}).join(""),e.querySelectorAll(".index-overlay-link").forEach((n,i)=>{const s=Kt.indexMenu[i],o=s.type==="work"?Kt.works[s.workIndex]:s.id==="character"?Kt.character:null;if(!(o!=null&&o.image))return;const a=document.createElement("span");a.className="index-overlay-thumb",a.setAttribute("aria-hidden","true"),a.textContent=s.index;const l=document.createElement("img");l.alt="",l.loading="lazy",l.decoding="async",l.addEventListener("error",()=>{l.hidden=!0},{once:!0}),l.src=o.image,a.append(l);const c=document.createElement("span");c.className="index-overlay-copy";const u=document.createElement("span");u.className="index-overlay-name",u.textContent=o.title??o.name,o.isThaiTitle&&(u.lang="th"),c.append(n.querySelector(".index-overlay-label"),u),n.prepend(a,c)}));const t=document.getElementById("index-overlay-foot-left");t&&(t.textContent=Wo?"LOCAL PROTOTYPE · SHOWCASE":"VOL.01 / 2026"),c_(Kt)}let zr=0;const Xa=Kt.works.map(()=>null),po=Kt.works.map(()=>({mode:"fallback"}));let nh=null,Ul={mode:"fallback"},ru=null;function Rf(){const r=document.getElementById("character-poster-canvas");r&&(Ul=Jv(r,Kt.character,nh,{showPendingLabel:Wo}))}function xo(r,e=zr){const t=document.getElementById("works-fallback-canvas");if(t&&r){const n=Xa[e]||null,i={...r,index:o_[e]||r.index};po[e]=Ro(t,i,n,{showPendingLabel:Wo})}}async function bl(r,e){const t=Math.max(0,Math.min(Kt.works.length-1,Number(r)||0)),n=Kt.works[t];try{const i=await dh(e);Xa[t]=i;const s=z==null?void 0:z.setWorkImageElement(t,i);if(s&&(po[t]=s),t===zr)dn&&Cf?h_():xo(n,t);else if(!z){const o=document.createElement("canvas"),a={...n,index:o_[t]||n.index};po[t]=Ro(o,a,i,{showPendingLabel:Wo})}return{index:t,loaded:!0,metrics:po[t]}}catch{Xa[t]=null;const i=z==null?void 0:z.setWorkImageElement(t,null);return po[t]=i||{mode:"fallback",url:e||null},t===zr&&xo(n,t),{index:t,loaded:!1,metrics:po[t]}}}function u_(){var t;if(ru)return ru;const r=Kt.works.map((n,i)=>n.image?bl(i,n.image):Promise.resolve({index:i,loaded:!1})),e=(t=Kt.character)!=null&&t.image?dh(Kt.character.image).then(n=>(nh=n,Rf(),{loaded:!0,metrics:Ul})).catch(()=>(nh=null,Rf(),{loaded:!1,metrics:Ul})):Promise.resolve({loaded:!1,metrics:Ul});return ru=Promise.all([...r,e]).then(()=>!0),ru}let k0=null,ud=0;function DE(r,e,t){const n=document.getElementById("works-fallback-canvas");if(!n)return;ud+=1;const i=ud;if(k0=(e==null?void 0:e.key)||null,(e==null?void 0:e.featured)==="book-01"){xo(Kt.works[0],0);return}if((e==null?void 0:e.featured)==="manga-02"){xo(Kt.works[1],1);return}if((e==null?void 0:e.featured)==="manhwa-03"){xo(Kt.works[2],2);return}if((e==null?void 0:e.featured)==="anime-04"){xo(Kt.works[3],3);return}if(e&&(Ga(n,e,t),e.cover)){const s=e.key,o=e.cover;Co(o).then(a=>{if(i!==ud||k0!==s)return;const l=document.getElementById("works-fallback-canvas");l&&Qv(l,e,t,a)}).catch(()=>{})}}function h_(){const r=document.getElementById("works-fallback-canvas");r&&(r.setAttribute("aria-label","BOOK & MANGA"),Eu(r,"books",window.innerWidth||1440,Xa[0]||null))}function ko({phase:r=Gr,itemIndex:e=zi,animate:t=!1,vhPos:n=Gs}={}){if(!document.getElementById("works-reel-hud"))return;const i=Pn,s=i.length,o=Math.max(0,Math.min(s-1,e)),a=i[o]||i[0],l=P0,c=dn&&r==="enter"&&n<1.2;Gr=r,zi=o,(a==null?void 0:a.featured)==="book-01"?zr=0:(a==null?void 0:a.featured)==="manga-02"?zr=1:(a==null?void 0:a.featured)==="manhwa-03"?zr=2:(a==null?void 0:a.featured)==="anime-04"&&(zr=3),c?(h_(),Cf=!0):(DE("items",a,o+1),Cf=!1);const u=document.getElementById("works-reel-hud");u&&(dn?(u.style.opacity=c?"0":"1",u.style.pointerEvents=c?"none":"auto"):r==="enter"&&n<1.2&&(u.style.opacity="0",u.style.pointerEvents="none"));const h=document.getElementById("works-cover-caption"),d=document.getElementById("works-caption-meta"),f=document.getElementById("works-reel-title"),m=document.getElementById("works-reel-sub"),v=document.getElementById("works-bg-title"),g=(L=>String(L).padStart(2,"0"))(o+1),_=String((a==null?void 0:a.subCategory)||"WORK").toUpperCase(),x=!!(a!=null&&a.isThaiTitle||/[\u0E00-\u0E7F]/.test((a==null?void 0:a.title)||"")),y=EE(a),T=`${_} — ${g}`,A=(a==null?void 0:a.title)||"",b=l!==o||d&&d.textContent!==T||f&&f.textContent!==A;d&&(d.textContent=T),f&&(f.textContent=A,f.classList.toggle("is-thai",x),x?f.lang="th":f.removeAttribute("lang")),m&&(m.textContent=y,m.hidden=!y),v&&(v.textContent=A,v.classList.toggle("is-thai",x),v.classList.toggle("is-latin",!x)),b&&h&&l>=0&&!dn&&(h.classList.remove("is-crossfading"),h.offsetWidth,h.classList.add("is-crossfading")),P0=o}function NE(r){const e=document.getElementById("works-exit-wave"),t=document.getElementById("works-exit-wave-path");if(!(!e||!t)){e.hidden=!0,e.style.opacity="1",t.setAttribute("fill","#f4f4f0"),t.setAttribute("d","M 0 105 L 100 105 L 100 105 L 0 105 Z");return}}function FE(){const r=Array.isArray(On==null?void 0:On.order)?On.order.length:15,e=Number(hi.manga),t=Number(hi.manhwa),n=Number(hi.anime)+(Array.isArray(Bo)?Bo.length:20),i={books:r,manga:e,manhwa:t,anime:n},s={books:"BOOKS",manga:"MANGA",manhwa:"MANHWA",anime:"ANIME"};document.querySelectorAll("#works-room-chips .works-room-chip").forEach(o=>{const a=o.dataset.openRoom;if(a&&a in i){const l=String(i[a]).padStart(2,"0");o.innerHTML=`${s[a]} ${l} <span class="works-chip-arrow" aria-hidden="true">↗</span>`}})}const su=document.getElementById("hero-bg-word-wrap"),ou=document.getElementById("hero-ring-guide"),Rs=document.getElementById("hx-a-wordmark"),au=document.getElementById("hx-b-wall"),lu=document.querySelector(".character-frame");let Pf={x:0,y:0},ih={x:0,y:0};function kf(r=ih.x,e=ih.y){if(!lu)return;if(dn||fh||Oo()){lu.style.transform="",Pf={x:0,y:0};return}const t=lu.getBoundingClientRect(),n=Math.max(1,window.innerHeight),i=Math.max(-1,Math.min(1,((t.top+t.height*.5)/n-.5)*2)),s=Math.max(-5.4,Math.min(5.4,-3+r*1.8)),o=Math.max(-5.4,Math.min(5.4,1.1-e*1.2+i*.9));Pf={x:Math.round(o*100)/100,y:Math.round(s*100)/100},lu.style.transform=`rotateY(${s.toFixed(2)}deg) rotateX(${o.toFixed(2)}deg)`}function UE(r,e){if(ih.x=r,ih.y=e,dn||fh||Oo()){su&&(su.style.transform=""),ou&&(ou.style.transform="translate(-50%, -50%)"),Rs&&(Rs.style.transform=""),au&&(!Sl||fr.p<=.3)&&(au.style.transform=""),kf(0,0);return}const t=Math.max(-11,Math.min(11,r*-10)),n=Math.max(-7,Math.min(7,e*-6)),i=Math.max(-9,Math.min(9,r*8)),s=Math.max(-6,Math.min(6,e*5));if(su&&(su.style.transform=`translate3d(${t.toFixed(2)}px, ${n.toFixed(2)}px, 0)`),ou&&(ou.style.transform=`translate(calc(-50% + ${i.toFixed(2)}px), calc(-50% + ${s.toFixed(2)}px))`),Rs&&xr==="a"&&(Rs.style.transform=`translate3d(${t.toFixed(2)}px, ${n.toFixed(2)}px, 0)`),au&&xr==="b"&&(!Po||fr.p<.08)){const o=-28+r*2.4,a=1.5-e*1.4;au.style.transform=`perspective(820px) rotateY(${o.toFixed(2)}deg) rotateX(${a.toFixed(2)}deg) translate3d(${(r*10).toFixed(2)}px, ${(e*8).toFixed(2)}px, 0)`}kf(r,e)}let z=null;const BE=document.getElementById("webgl-canvas");if(dn)window.__TAN_ARCHIVE_METRICS__={webglActive:!1,reducedMotion:!0,tier:"reduced-motion",avgFps:null,samples:0};else try{z=new KT(BE,Kt,{isTouchDevice:fh,showDevLabels:Wo,showMaskDebug:kE,onPointerUpdate:UE}),xr&&z.setHeroVariant(xr),Po&&z.setDisableDiveWarp(!0),Au&&z.setFreezeTime(!0),z.setWordLink(Ar,"none",0)}catch(r){console.warn("WebGL unavailable, falling back to CSS layout.",r),document.documentElement.classList.add("no-webgl"),window.__TAN_ARCHIVE_METRICS__={webglActive:!1,tier:"fallback",avgFps:null,samples:0}}Ka.addEventListener("change",r=>{z==null||z.setAmbientMotion(!r.matches)});let Qt=null,Xt=null;if(!dn){const t=new URLSearchParams(window.location.search).get("animeSmooth")==="page"?"page":"anime",n=10*Math.LN2/1.05,i=.5*60,s=.25;let o,a,l=0,c=null;const u=()=>{if(t==="page"||Ka.matches||!Xt)return!1;const f=window.scrollY,m=Xt.start+(Xt.end-Xt.start)*Mt.P2_START/Mt.totalVh;return f>=m&&f<Xt.end},h=()=>{if(l<=0){Qt.options.lerp=.1,Qt.options.duration=o,Qt.options.easing=a;return}const f=n*Math.pow(i/n,l)/60;Qt.options.lerp=f,Qt.options.duration=void 0,Qt.options.easing=void 0;const m=Qt.animate;m!=null&&m.isRunning&&(m.duration=void 0,m.easing=void 0,m.lerp=f)},d=f=>{const m=c===null?0:Math.max(0,f-c);c=f;const v=u()?1:0;if(v===l)return;const p=m/s;l=v>l?Math.min(v,l+p):Math.max(v,l-p),h()};Qt=new dy({duration:1.05,lerp:.1,smoothWheel:!0,wheelMultiplier:1,touchMultiplier:1.4}),{duration:o,easing:a}=Qt.options,Qt.on("scroll",gt.update),document.documentElement.dataset.animeSmooth=t,Os.ticker.add(f=>{t!=="page"&&d(f),Qt.raf(f*1e3)}),Os.ticker.lagSmoothing(0)}const is=document.getElementById("site-header"),Lo=document.getElementById("site-section-rail"),Ea=document.getElementById("page-scroll-marker"),hd=document.getElementById("page-scroll-dot");let d_=0;function mo(){const r=document.documentElement,e=Math.max(1,r.scrollHeight-window.innerHeight),t=Math.max(0,Math.min(1,window.scrollY/e));if(d_=t,z==null||z.setPageScroll(t),Ea&&hd){const n=Ea.clientHeight||156,i=hd.offsetHeight||7,s=Math.max(0,n-i);hd.style.transform=`translate3d(-50%, ${(t*s).toFixed(2)}px, 0)`}kf()}const Aa=[{id:"top",label:"00 TOP",type:"section",selector:"#scene-hero"},{id:"collection",label:"01 COLLECTION",type:"section",selector:"#scene-collection"},{id:"phase1",label:"02 PHASE 1",type:"showcase",target:"manga"},{id:"phase2",label:"03 PHASE 2",type:"showcase",target:"anime"},{id:"end",label:"04 END",type:"section",selector:"#scene-mark"}];let Ql=0,hl=null;function Si(r){const e=xr?"dark":r;is.classList.toggle("is-light",e==="light"),is.classList.toggle("is-dark",e==="dark"),Lo&&(Lo.classList.toggle("is-light",e==="light"),Lo.classList.toggle("is-dark",e==="dark")),Ea&&(Ea.classList.toggle("is-light",e==="light"),Ea.classList.toggle("is-dark",e==="dark"))}xr&&Si("dark");(function(){if(xr!=="b")return;const e=document.getElementById("hx-b-root"),t=document.getElementById("hx-b-wall"),n=document.getElementById("hx-b-wall-scrim"),i=document.getElementById("hx-b-stage"),s=document.getElementById("hx-shatter-canvas"),o=document.querySelector(".hero-scroll-hint"),a=document.querySelector(".hero-scroll-progress"),l=document.querySelector(".hero-micro-frame"),c=Array.from(document.querySelectorAll("#hx-b-wall .hx-b-video")),u=Array.from(document.querySelectorAll("#hx-b-wall .hx-b-vcard")),h=document.querySelector("#hx-b-wall .hx-b-vcard--focus")||u[3]||u[0],d=h?h.querySelector("video"):c[0];c.forEach(F=>{if(F.muted=!0,F.defaultMuted=!0,F.playsInline=!0,F.loop=!0,F.controls=!1,F.setAttribute("muted",""),F.setAttribute("playsinline",""),!iu&&!dn){const Y=F.getAttribute("data-src");Y&&!F.getAttribute("src")&&(F.src=Y)}if(Au&&!iu&&!dn){const Y=parseFloat(F.getAttribute("data-freeze-t")||"2.0"),D=()=>{try{F.currentTime=Math.min(Y,Math.max(.5,(F.duration||10)-.5)),F.pause()}catch{}};F.readyState>=1?D():F.addEventListener("loadedmetadata",D,{once:!0})}});const f=()=>dn||iu||Au?[]:Oo()||fh?[3,0]:[0,1,2,3,4];let m=!0;const v=()=>{const Y=m&&fr.p<.96?f():[];c.forEach((D,G)=>{if(Y.includes(G)){if(D.paused){const N=D.play();N&&typeof N.catch=="function"&&N.catch(()=>{})}!D.paused||D.readyState>=2}else if(!D.paused)try{D.pause()}catch{}}),fr.playing=c.map((D,G)=>!D.paused&&!D.ended?G:-1).filter(D=>D>=0),fr.decoding=fr.playing.length};if(typeof IntersectionObserver<"u"&&!Po){const F=document.getElementById("scene-hero");F&&new IntersectionObserver(D=>{var G;m=!!((G=D[0])!=null&&G.isIntersecting),v()},{threshold:.05}).observe(F)}const p=6,g=4,_=[];for(let F=0;F<g;F++)for(let Y=0;Y<p;Y++){const D=(Y+.5)/p-.5,G=(F+.5)/g-.5,N=Math.hypot(D,G),ie=Math.sin((F*p+Y+1)*12.9898)*43758.5453,k=ie-Math.floor(ie);_.push({c:Y,r:F,nx:D,ny:G,delay:Math.min(.45,N*.42+k*.14),dx:D*1.15+(k-.5)*.25,dy:G*1.15+(k-.5)*.25})}const x=(F,Y,D)=>{const G=Math.max(0,Math.min(1,(D-F)/Math.max(1e-5,Y-F)));return G*G*(3-2*G)},y=(F,Y,D,G)=>[Math.round(F*100)/100,Math.round(Y*100)/100,Math.round(D*100)/100,Math.round(G*100)/100],T=(F,Y)=>{const D=d||h;if(!D)return[0,0,F,Y];const G=D.getBoundingClientRect();return!G||G.width<=0||G.height<=0?[0,0,F,Y]:[G.left,G.top,G.width,G.height]},A=(F,Y,D=1,G=null)=>{if(!s)return;if(!Y||D<=.001||F>=.999){s.style.opacity="0";return}const N=window.innerWidth||1440,ie=window.innerHeight||900;(s.width!==N||s.height!==ie)&&(s.width=N,s.height=ie);const k=s.getContext("2d");if(!k)return;if(k.clearRect(0,0,N,ie),s.style.opacity=D>=.999?"1":D.toFixed(4),!!!(d&&d.readyState>=2&&!iu&&d.videoWidth>0&&d.videoHeight>0)){k.fillStyle="#05070d",k.fillRect(0,0,N,ie);return}const _e=d,Me=_e.videoWidth,X=_e.videoHeight,q=G?G[0]:0,Q=G?G[1]:0,ee=G?Math.max(1,G[2]):N,$=G?Math.max(1,G[3]):ie,V=Me/X,te=ee/$;let le=0,ue=0,ge=Me,I=X;if(V>te?(ge=X*te,le=(Me-ge)*.5):(I=Me/te,ue=(X-I)*.5),Sl&&F<=1e-4){k.drawImage(_e,le,ue,ge,I,q,Q,ee,$);return}const ye=ee/p,J=$/g,B=ge/p,be=I/g,Re=Sl?x(0,.04,F):1;for(const Ae of _){const P=x(Ae.delay,Math.min(1,Ae.delay+.52),F),E=1-P;if(E<=.01)continue;const j=1-P*.72,ve=Ae.dx*P*ee*.16,fe=Ae.dy*P*$*.16,me=q+(Ae.c+.5)*ye+ve,he=Q+(Ae.r+.5)*J+fe,Se=ye*j,ke=J*j;k.save(),k.globalAlpha=E,k.drawImage(_e,le+Ae.c*B,ue+Ae.r*be,B,be,me-Se*.5,he-ke*.5,Se,ke),Re>.001&&(k.strokeStyle=`rgba(255, 255, 255, ${(.18*E*Re).toFixed(3)})`,k.lineWidth=1,k.strokeRect(me-Se*.5+.5,he-ke*.5+.5,Math.max(1,Se-1),Math.max(1,ke-1))),k.restore()}};let b=null;const L=(F,Y)=>{var ee;if(b&&b.vw===F&&b.vh===Y)return b;if(!t)return null;const D=t.style.transform,G=t.style.opacity;t.style.transform="none";const N=t.getBoundingClientRect(),ie=(ee=d||h)==null?void 0:ee.getBoundingClientRect();if(t.style.transform=D,t.style.opacity=G,!N||!ie||ie.width<=0||ie.height<=0)return null;const k=N.left+N.width*.5,se=N.top+N.height*.5,_e=ie.left+ie.width*.5,Me=ie.top+ie.height*.5,X=Math.max(F/ie.width,Y/ie.height),q=F*.5-k-(_e-k)*X,Q=Y*.5-se-(Me-se)*X;return b={vw:F,vh:Y,targetScale:X,targetTx:q,targetTy:Q},b};let S=-1,M=0,R=null;const U=()=>{const F=document.getElementById("scene-collection"),Y=F?Math.max(1,Math.round(F.getBoundingClientRect().top+window.scrollY)):Math.max(1,window.innerHeight*2),D=Math.max(0,Math.min(1,window.scrollY/Y)),G=window.innerWidth||1440,N=window.innerHeight||900;if(fr.p=+D.toFixed(4),fr.stage=D<.02?"hero":D<.25?"fade-copy":D<.6?"zoom-wall":D<.92?"shatter-tiles":D<.995?"reveal-collection":"done",!Po){Ti.p=+D.toFixed(4),Ti.canvasOpacity=0,Ti.wallOpacity=t?Number(getComputedStyle(t).opacity||0):0,Ti.focusRect=y(...T(G,N)),Ti.drawRect=[0,0,0,0],m=D<.95,v();return}if(e){const B=D>=.992;e.style.visibility=B?"hidden":"visible",e.style.opacity=B?"0":"1"}const ie=1-x(0,.24,D),k=x(0,.24,D)*-48,se=ie<.1;i&&(i.style.opacity=ie.toFixed(3),i.style.transform=`translate3d(${k.toFixed(1)}px, 0, 0)`,i.style.pointerEvents=se?"none":"auto",i.inert=se),o&&(o.style.opacity=ie.toFixed(3),o.style.pointerEvents=se?"none":"auto",o.inert=se),a&&(a.style.opacity=ie.toFixed(3)),l&&(l.style.opacity=ie.toFixed(3));const _e=x(.14,.62,D),Me=Oo(),q=(Me?-18:-28)*(1-_e),Q=(Me?0:1.5)*(1-_e),ee=(Me?0:-24)*_e,$=(Me?14:-2)*_e,V=1+_e*(Me?2.45:2.55);n&&(n.style.opacity=(1-x(.1,.45,D)).toFixed(3));const te=x(.6,.92,D),le=Me?.62+_e*.38:.92+_e*.08;let ue=!1,ge=0,I=0,ye=[0,0,G,N],J=[0,0,G,N];if(!Sl)ue=D>=.58&&D<.96,ge=ue&&te<.999?1:0,t&&(D>=.605?(I=0,t.style.opacity="0"):(I=le,t.style.opacity=le.toFixed(3),(_e>.001||Me)&&(t.style.transform=`perspective(820px) translate3d(${ee.toFixed(2)}vw, ${$.toFixed(2)}vh, 0) rotateY(${q.toFixed(2)}deg) rotateX(${Q.toFixed(2)}deg) scale(${V.toFixed(3)})`))),ye=T(G,N),J=ue?[0,0,G,N]:[0,0,0,0];else{const B=Math.max(0,Math.min(1,(D-.3)/.285)),be=Me?.72*B+.28*(B*B*(3-2*B)):Math.pow(B,1.32)*(1-.28*(1-B)*(1-B)),Re=D>=.585?1:D<=.3?0:Math.max(0,Math.min(1,be)),Ae=x(.3,.35,D),P=x(.35,.38,D),E=x(.37,.395,D),j=L(G,N);if(t){if(j&&Re>1e-4){const fe=Me?0:ee*G*.01,me=Me?0:$*N*.01,he=Me?1:V,Se=Me?-18:q,ke=Me?0:Q,st=fe+(j.targetTx-fe)*Re,Ee=me+(j.targetTy-me)*Re,De=Se*(1-Ae),$e=ke*(1-Ae),Qe=he*Math.pow(j.targetScale/Math.max(.01,he),Re);t.style.transform=`perspective(${Me?760:820}px) translate3d(${st.toFixed(2)}px, ${Ee.toFixed(2)}px, 0) rotateY(${De.toFixed(2)}deg) rotateX(${$e.toFixed(2)}deg) scale(${Qe.toFixed(4)})`}else Me?t.style.transform="":_e>.001&&(t.style.transform=`perspective(820px) translate3d(${ee.toFixed(2)}vw, ${$.toFixed(2)}vh, 0) rotateY(${q.toFixed(2)}deg) rotateX(${Q.toFixed(2)}deg) scale(${V.toFixed(3)})`);const ve=Me?Math.min(1,.62+Math.max(_e,Ae)*.38):Math.min(1,.92+Math.max(_e,Ae)*.08);I=D>=.395?0:ve*(1-E),t.style.opacity=I<=.001?"0":I.toFixed(4)}ye=T(G,N),ue=D>=.35&&D<.96,ge=ue&&te<.999?P:0,ue&&ge>.001?J=te<=1e-4?ye:[0,0,G,N]:J=[0,0,0,0]}u.forEach((B,be)=>{if(B===h)return;const Re=be<2?-1:1,Ae=be===0||be===2?-1:1;B.style.opacity=(1-x(.3,Sl?.38:.58,D)).toFixed(3),B.style.transform=_e>.001?`translate3d(${(Re*_e*52).toFixed(1)}px, ${(Ae*_e*36).toFixed(1)}px, 0)`:""}),S=ue?te:-1,M=ge,R=ue&&ge>.001?J:null,Ti.p=+D.toFixed(4),Ti.canvasOpacity=+ge.toFixed(4),Ti.wallOpacity=+I.toFixed(4),Ti.focusRect=y(...ye),Ti.drawRect=y(...J),A(te,ue,ge,R),m=D<.96,v()},H=()=>{S>=0&&S<.999&&M>.001&&!Au&&!dn&&A(S,!0,M,R),requestAnimationFrame(H)};Po&&requestAnimationFrame(H),window.addEventListener("scroll",U,{passive:!0}),window.addEventListener("resize",U,{passive:!0}),U(),window.setTimeout(v,250),window.setTimeout(v,900)})();(function(){if(xr!=="c")return;const e=document.getElementById("hx-c-word-front"),t=document.getElementById("hx-c-word-back");if(!e||!t)return;const n=["./archive/books/book-strange-houses.webp","./archive/comics/reading-13.webp","./archive/books/book-the-devotion-of-suspect-x.webp","./archive/books/book-and-then-there-were-none.webp","./archive/comics/reading-1.jpg","./archive/books/book-strange-pictures.webp"];let i=0;e.style.backgroundImage=`url("${n[0]}")`,t.style.backgroundImage=`url("${n[1]}")`,!dn&&(n.forEach(s=>{const o=new Image;o.src=s}),window.setInterval(()=>{const s=(i+1)%n.length;t.style.backgroundImage=`url("${n[s]}")`,e.classList.add("is-fading"),window.setTimeout(()=>{i=s,e.style.backgroundImage=`url("${n[i]}")`,e.classList.remove("is-fading")},1150)},3800))})();function Jn(r,{animate:e=!0}={}){const t=Math.max(0,Math.min(Aa.length-1,r));if(t===Ql&&e)return;Ql=t;const n=Aa[t],i=document.getElementById("rail-active-btn");i&&(i.setAttribute("aria-label",`Current section: ${n.label}`),i.dataset.railJump=String(t)),document.querySelectorAll(".rail-tick-btn").forEach(o=>{o.setAttribute("aria-current",String(Number(o.dataset.railSection)===t))});const s=document.getElementById("rail-roll-track");if(s){hl&&(hl.kill(),hl=null);const o=-t*(100/Aa.length);e&&!dn?hl=Os.to(s,{yPercent:o,duration:.34,ease:"power3.out",overwrite:"auto",onComplete:()=>{hl=null}}):Os.set(s,{yPercent:o})}}function Nn(){var o;const r=Math.max(1,window.innerHeight),e=window.scrollY,t=document.getElementById("scene-collection"),n=document.getElementById("scene-mark"),i=document.getElementById("scene-works"),s=document.getElementById("scene-showcase-cta");if(Ns){if(e>=Ns.start-r*.28){Jn(4);return}}else if(n&&n.getBoundingClientRect().top<=r*.45){Jn(4);return}if(s&&s.getBoundingClientRect().top<=r*.52){Jn(3);return}if(Xt){if(e>=Xt.start-r*.28){const a=(o=Ie==null?void 0:Ie.getState)==null?void 0:o.call(Ie);Jn((a==null?void 0:a.phase)==="2"?3:2);return}}else if(i&&i.getBoundingClientRect().top<=r*.48){const a=document.getElementById("showcase-phase2");a&&a.getBoundingClientRect().top<=r*.45?Jn(3):Jn(2);return}if(t&&t.getBoundingClientRect().top<=r*.52){Jn(1);return}Jn(0)}function wl(){if(z==null||z.setWorksClipScreenX(1.08),Oo()){z==null||z.setWorksClipLeftScreenX(-.05);return}const r=Math.max(1,window.innerWidth),e=Lo==null?void 0:Lo.getBoundingClientRect();e&&e.width>0?z==null||z.setWorksClipLeftScreenX((e.right+10)/r):z==null||z.setWorksClipLeftScreenX(.045)}function dl(r){r&&!yr.hidden||(is.classList.toggle("is-footer-hidden",r),is.inert=r,r?(is.setAttribute("aria-hidden","true"),is.contains(document.activeElement)&&typeof document.activeElement.blur=="function"&&document.activeElement.blur()):is.removeAttribute("aria-hidden"))}const xi={played:!1,skipped:!1,completed:!1,durationMs:0,startedAtMs:0};let Dr=null;function Lf(r=!1){const e=document.getElementById("hero-intro-loader"),t=document.getElementById("hero-intro-counter"),n=document.getElementById("hero-archive-stroke"),i=document.querySelector(".hero-ring-path"),s=document.querySelector(".hero-ring-path-inner"),o=Array.from(document.querySelectorAll(".hero-ring-line")),a=document.querySelector(".hero-ring-ticks"),l=Array.from(document.querySelectorAll(".hero-tagline-line")),c=[document.querySelector(".hero-micro-frame"),Lo,Ea,document.getElementById("hero-sub-copy"),document.querySelector(".hero-scroll-hint"),document.querySelector(".hero-scroll-progress")].filter(Boolean);is&&(is.style.opacity="");const u=(()=>{try{return window.sessionStorage.getItem(th)==="1"}catch{return!1}})();if(dn||!r&&(u||window.scrollY>40)){e&&(e.hidden=!0),Rs&&Rs.classList.add("is-filled"),z==null||z.setHeroIntro(1,0),xi.played=!1,xi.completed=!0,xi.durationMs=0,window.__TAN_ARCHIVE_INTRO__={...xi};return}if(Dr&&(Dr.kill(),Dr=null),n&&(n.style.strokeDasharray="1500",n.style.strokeDashoffset="1500"),i){const _=typeof i.getTotalLength=="function"?i.getTotalLength():1560;i.style.strokeDasharray=`${_}`,i.style.strokeDashoffset=`${_}`}if(s){const _=typeof s.getTotalLength=="function"?s.getTotalLength():1370;s.style.strokeDasharray=`${_}`,s.style.strokeDashoffset=`${_}`}o.forEach(_=>{const x=typeof _.getTotalLength=="function"?_.getTotalLength():650;_.style.strokeDasharray=`${x}`,_.style.strokeDashoffset=`${x}`}),a&&(a.style.opacity="0"),l.forEach(_=>{_.style.clipPath="inset(0 100% 0 0)"}),c.forEach(_=>{_.style.opacity="0"}),e&&(e.hidden=!1,e.style.opacity="1"),t&&(t.textContent="000"),z==null||z.setHeroIntro(0,0),xi.played=!0,xi.skipped=!1,xi.completed=!1,xi.startedAtMs=performance.now();const d={val:0},f={rise:0,glint:0},m=_=>{window.removeEventListener("pointerdown",v),window.removeEventListener("wheel",v),window.removeEventListener("touchstart",v),window.removeEventListener("keydown",v),window.removeEventListener("scroll",p),e&&(e.style.opacity="0",e.hidden=!0),Rs&&Rs.classList.add("is-filled"),n&&(n.style.strokeDashoffset="0"),i&&(i.style.strokeDashoffset="0"),s&&(s.style.strokeDashoffset="0"),o.forEach(x=>{x.style.strokeDashoffset="0"}),a&&(a.style.opacity="1"),l.forEach(x=>{x.style.clipPath="inset(0 0% 0 0)"}),c.forEach(x=>{x.style.opacity=""}),z==null||z.setHeroIntro(1,0);try{window.sessionStorage.setItem(th,"1")}catch{}xi.skipped=_,xi.completed=!0,xi.durationMs=Math.round(performance.now()-xi.startedAtMs),window.__TAN_ARCHIVE_INTRO__={...xi},Dr=null},v=()=>{Dr&&(Dr.progress(1),m(!0))},p=()=>{window.scrollY>2&&v()};window.addEventListener("pointerdown",v,{passive:!0}),window.addEventListener("wheel",v,{passive:!0}),window.addEventListener("touchstart",v,{passive:!0}),window.addEventListener("keydown",v),window.addEventListener("scroll",p,{passive:!0});const g=Os.timeline({onComplete:()=>{xi.completed||m(!1)}});g.to(d,{val:100,duration:.48,ease:"power2.inOut",onUpdate:()=>{t&&(t.textContent=String(Math.round(d.val)).padStart(3,"0"))}}).to(e,{opacity:0,duration:.2,ease:"power2.out",onComplete:()=>{e&&(e.hidden=!0)}},.46).to(n,{strokeDashoffset:0,duration:.54,ease:"power2.out"},.5).to(i,{strokeDashoffset:0,duration:.48,ease:"power2.out"},.72).to(s,{strokeDashoffset:0,duration:.46,ease:"power2.out"},.78).to(o,{strokeDashoffset:0,duration:.36,ease:"power2.out"},.78).to(a,{opacity:1,duration:.22},1).to(f,{rise:1,duration:.62,ease:"power3.out",onUpdate:()=>z==null?void 0:z.setHeroIntro(f.rise,f.glint)},.88).to(f,{glint:1,duration:.55,ease:"power2.inOut",onUpdate:()=>z==null?void 0:z.setHeroIntro(f.rise,f.glint)},1).to(l,{clipPath:"inset(0 0% 0 0)",duration:.34,stagger:.14,ease:"power3.out"},1.3).to(c,{opacity:1,duration:.42,ease:"power2.out"},1.62),Dr=g,window.__TAN_ARCHIVE_INTRO__={...xi}}let Ie=null,Ns=null,f_=0,p_=0;function L0(r){const e=Math.max(0,Math.min(1,r));f_=e;const t=document.getElementById("hero-progress-fill");t&&(t.style.transform=`scaleX(${e.toFixed(4)})`)}function OE(){return document.getElementById(Oo()?"footer-glyph-T-mobile":"footer-glyph-T")}function uo(){const r=OE();if(!r)return null;const e=r.getBoundingClientRect();return e.width>0&&e.height>0&&(z==null||z.setMarkTargetRect(e)),e}function HE(){const r=e=>{const t=document.querySelector(e);if(!t)return{hLines:[],vLines:[],circles:[],outlines:[],fills:[],glyphT:null,glintEl:null,guidesGroup:null};const n=Array.from(t.querySelectorAll(".guide-h")),i=Array.from(t.querySelectorAll(".guide-v")),s=Array.from(t.querySelectorAll(".guide-circle")),o=Array.from(t.querySelectorAll(".wf-letter-outline")),a=Array.from(t.querySelectorAll(".wf-letter-fill")),l=t.querySelector(".footer-glyph-T"),c=t.querySelector(".footer-t-glint"),u=t.querySelector(".ending-guides");return[...n,...i,...s].forEach(h=>{const d=typeof h.getTotalLength=="function"?h.getTotalLength():1400;h.dataset.len=String(d),h.style.strokeDasharray=`${d}`,h.style.strokeDashoffset=dn?"0":`${d}`}),o.forEach(h=>{h.dataset.len=String(760),h.style.strokeDasharray="760",h.style.strokeDashoffset=dn?"0":"760"}),{hLines:n,vLines:i,circles:s,outlines:o,fills:a,glyphT:l,glintEl:c,guidesGroup:u}};return{desktop:r("#footer-wordmark-svg"),mobile:r("#footer-wordmark-svg-mobile")}}function cu(r,e,t){const n=Math.max(0,Math.min(1,r));p_=n;const i=document.getElementById("ending-grid-layer"),s=document.getElementById("ending-corner-bar"),o=document.getElementById("footer-bottom-row"),a=c=>Math.max(0,Math.min(1,c)),l=n<=0?0:a(.45+n/.05);i&&(i.style.opacity=l.toFixed(4)),s&&(s.style.opacity=l.toFixed(4));for(const c of["desktop","mobile"]){const u=e[c];if(!u||!u.glyphT)continue;if(t?u.glyphT.style.opacity=n>=.77?"1":"0":u.glyphT.style.opacity=n>.01?"1":"0",u.glintEl){const _=a((n-.32)/.1),x=_>0&&_<1?Math.sin(_*Math.PI)*.9:0,y=c==="mobile"?-60:-120,T=c==="mobile"?110:185;u.glintEl.setAttribute("x",String(y+(T-y)*_)),u.glintEl.style.opacity=x.toFixed(3)}const h=a((n-.4)/.16);u.hLines.forEach((_,x)=>{const y=Number(_.dataset.len||1400),T=a((h-x*.08)/.84);_.style.strokeDashoffset=String((y*(1-T)).toFixed(2))});const d=a((n-.44)/.18),f=Math.max(1,u.vLines.length-1);u.vLines.forEach((_,x)=>{const y=Number(_.dataset.len||240),T=x/f*.45,A=a((d-T)/.55);_.style.strokeDashoffset=String((y*(1-A)).toFixed(2))});const m=a((n-.48)/.16);u.circles.forEach(_=>{const x=Number(_.dataset.len||520);_.style.strokeDashoffset=String((x*(1-m)).toFixed(2))});const v=u.outlines.length,p=a((n-.48)/.27),g=a((n-.75)/.15);if(u.outlines.forEach((_,x)=>{const y=Number(_.dataset.len||760),T=x/v*.65,A=a((p-T)/.35);_.style.strokeDashoffset=String((y*(1-A)).toFixed(2));const b=x/v*.62,L=a((g-b)/.38);_.style.opacity=A>.005?String((1-L*.92).toFixed(3)):"0"}),u.fills.forEach((_,x)=>{const y=x/v*.62,T=a((g-y)/.38);_.style.opacity=T.toFixed(3)}),u.guidesGroup){const _=a((n-.78)/.12),x=n<.4?0:1-_*.8;u.guidesGroup.style.opacity=x.toFixed(3)}}if(o){const c=a((n-.9)/.08);o.style.opacity=c.toFixed(3),o.style.transform=`translate3d(0, ${((1-c)*10).toFixed(2)}px, 0)`,o.style.pointerEvents=c>.3?"auto":"none"}}function uu(r){const e=Pn[r.itemIndex]||Pn[0];Tp=r.scrollPos,Ju=r.rawScrollPos!==void 0?r.rawScrollPos:r.scrollPos,Gs=r.vhPos!==void 0?r.vhPos:1.6,Qu=r.enterFrac!==void 0?r.enterFrac:1,eh=r.exitFrac!==void 0?r.exitFrac:0,z==null||z.setWorksSetState({mode:"reel",headMode:r.headMode||"books",targetMediaRect:r.targetMediaRect||null,reelPhase:r.phase,vhPos:Gs,categoryKey:Va,categoryBadge:(e==null?void 0:e.subCategory)||"WORK",items:Pn,activeIndex:r.itemIndex,activeSubCategory:(e==null?void 0:e.subCategory)||"BOOK",scrollPos:r.scrollPos,rawScrollPos:Ju,enterFrac:Qu,exitFrac:eh,swapFrac:0,waveIntensity:0,fadeAlpha:Ep})}function zE(){const r=HE();if(dn){cu(1,r,!1),z==null||z.setWorksVisibility(0),Ie==null||Ie.updateProgress(0);const u=()=>{const h=document.getElementById("scene-hero").getBoundingClientRect(),d=document.getElementById("scene-footer").getBoundingClientRect().top;Si(h.bottom>80?"light":"dark"),dl(d<window.innerHeight*.45);const f=h.height>0?Math.max(0,Math.min(1,-h.top/h.height)):0;L0(f),Nn(),mo()};window.addEventListener("scroll",u,{passive:!0}),window.addEventListener("resize",()=>{gt.refresh(!0),mo()}),u();return}gt.create({trigger:"#scene-hero",start:"top top",end:"bottom top",scrub:!0,onUpdate:u=>{L0(u.progress),Nn()}}),gt.create({trigger:"#scene-dive",start:"top 96%",end:"bottom top",scrub:!0,onUpdate:u=>{const h=u.progress;z==null||z.setDive(h),Si(h>.45?"dark":"light"),Nn()},onLeave:()=>{z==null||z.setDive(1),Si("dark"),Nn()},onLeaveBack:()=>{z==null||z.setDive(0),Si("light"),Nn()}});const e=document.querySelector(".collection-caption");gt.create({trigger:"#scene-collection",start:"top bottom",end:"bottom top",scrub:!0,onUpdate:u=>{const h=u.progress;let d,f,m;if(Ar){if(h<=.54)d=h<.18?h/.18:1,f=0,m=0,nn.seg="none",nn.p=0;else{const v=Math.max(0,Math.min(1,(h-.54)/.44)),p=(g,_,x)=>{const y=Math.max(0,Math.min(1,(x-g)/Math.max(1e-5,_-g)));return y*y*(3-2*y)};d=1-Math.pow(v,1.45),f=Math.pow(v,1.35),m=p(.54,.9,h),nn.seg=h<.999?"col-to-book":"none",nn.p=h<.999?v:0}z==null||z.setWordLink(!0,nn.seg,nn.p)}else d=h<.18?h/.18:h<.7?1:Math.max(0,1-(h-.7)/.28),f=h<=.6?0:Math.min(1,(h-.6)/.36),m=h<=.66?0:Math.min(1,(h-.66)/.26);z==null||z.setCollection(h,d,f,m),m>.01&&(wl(),Gs=0,Io("enter",0)),e&&(e.style.opacity=String(d*(1-f*.85))),Nn()},onLeave:()=>{z==null||z.setCollection(1,0,1,0),nn.seg==="col-to-book"&&(nn.seg="none",nn.p=0,z==null||z.setWordLink(Ar,"none",0)),e&&(e.style.opacity="0"),Nn()},onLeaveBack:()=>{z==null||z.setCollection(0,0,0,0),nn.seg==="col-to-book"&&(nn.seg="none",nn.p=0,z==null||z.setWordLink(Ar,"none",0)),e&&(e.style.opacity="0"),Nn()}}),Xt=gt.create({trigger:"#scene-works",start:"top top",end:()=>{var u;return`+=${Math.round(window.innerHeight*(((u=Ie==null?void 0:Ie.getTotalVh)==null?void 0:u.call(Ie))||Mt.totalVh))}`},pin:!0,scrub:!0,anticipatePin:1,onRefresh:()=>{wl()},onEnter:()=>{Si("dark"),z==null||z.setDive(1),z==null||z.setCollection(1,0,1,Ar?1:0),dn?z==null||z.setWorksVisibility(0):(uu({phase:"enter",vhPos:0,itemIndex:0,scrollPos:0,rawScrollPos:0,enterFrac:0,exitFrac:0}),z==null||z.setWorksVisibility(1)),Nn()},onEnterBack:()=>{Si("dark"),z==null||z.setDive(1),z==null||z.setCollection(1,0,1,0),z==null||z.setWorksVisibility(0),Nn()},onLeave:()=>{var u;z==null||z.setCollection(1,0,1,0),z==null||z.setWorksVisibility(0),nn.seg="none",nn.p=0,z==null||z.setWordLink(Ar,"none",0),Si("dark"),(u=Ie==null?void 0:Ie.syncVideoPlayback)==null||u.call(Ie),Nn()},onLeaveBack:()=>{var u,h;z==null||z.setWorksVisibility(0),nn.seg==="book5-to-anime"&&(nn.seg="none",nn.p=0,z==null||z.setWordLink(Ar,"none",0)),Si("dark"),(u=Ie==null?void 0:Ie.updateProgress)==null||u.call(Ie,0),(h=Ie==null?void 0:Ie.syncVideoPlayback)==null||h.call(Ie),Nn()},onUpdate:u=>{var p,g,_,x,y;const h=((p=Ie==null?void 0:Ie.getTotalVh)==null?void 0:p.call(Ie))||Mt.totalVh,d=Math.max(0,Math.min(h,u.progress*h)),f=!dn&&d<Mt.ENTRY_END,m=!dn&&d>=Mt.CUT_START&&d<Mt.CUT_END,v=Ar&&!dn&&d>=4.6&&d<5.4;if((g=Ie==null?void 0:Ie.updateProgress)==null||g.call(Ie,u.progress),v){const T=Math.max(0,Math.min(1,(d-4.6)/.8));nn.seg="book5-to-anime",nn.p=T,z==null||z.setWordLink(!0,"book5-to-anime",T)}else nn.seg==="book5-to-anime"&&(nn.seg="none",nn.p=0,z==null||z.setWordLink(Ar,"none",0));if(Ar&&d>.04&&(z==null||z.setCollection(1,0,1,0),nn.seg==="col-to-book"&&(nn.seg="none",nn.p=0,z==null||z.setWordLink(!0,"none",0))),f)uu({headMode:"books",phase:"enter",vhPos:d,targetMediaRect:((_=Ie==null?void 0:Ie.getSheet0CoverRect)==null?void 0:_.call(Ie))||null,itemIndex:0,scrollPos:0,rawScrollPos:0,enterFrac:d/Mt.ENTRY_END,exitFrac:0}),z==null||z.setWorksVisibility(1);else if(m){const T=Math.max(.01,Mt.CUT_END-Mt.CUT_START),A=Math.max(0,Math.min(T,d-Mt.CUT_START)),b=((x=Ie==null?void 0:Ie.getPanel0MediaRect)==null?void 0:x.call(Ie))||null;uu({headMode:"anime",phase:"enter",vhPos:A,targetMediaRect:b,itemIndex:0,scrollPos:0,rawScrollPos:0,enterFrac:A/T,exitFrac:0}),z==null||z.setWorksVisibility(1)}else if(v){const T=((y=Ie==null?void 0:Ie.getPanel0MediaRect)==null?void 0:y.call(Ie))||null;uu({headMode:"anime",phase:"enter",vhPos:0,targetMediaRect:T,itemIndex:0,scrollPos:0,rawScrollPos:0,enterFrac:0,exitFrac:0}),z==null||z.setWorksVisibility(1)}else z==null||z.setWorksVisibility(0);Si("dark"),Nn()}}),gt.create({trigger:"#scene-showcase-cta",start:"top 75%",end:"bottom 25%",onEnter:()=>{var u;Si("dark"),z==null||z.setDive(1),z==null||z.setEndingBackdrop(0),(u=Ie==null?void 0:Ie.syncVideoPlayback)==null||u.call(Ie),Nn()},onEnterBack:()=>{var u;Si("dark"),z==null||z.setDive(1),z==null||z.setEndingBackdrop(0),(u=Ie==null?void 0:Ie.syncVideoPlayback)==null||u.call(Ie),Nn()}});const t=!!z;cu(0,r,t),Ns=gt.create({trigger:"#scene-mark",start:"top top",end:()=>`+=${Math.round(window.innerHeight*(Oo()?1.4:2))}`,pin:!0,pinSpacing:!0,scrub:!0,anticipatePin:1,onRefresh:()=>{uo()},onEnter:()=>{Si("dark"),dl(!0),z==null||z.setDive(1),z==null||z.setWorksVisibility(0),z==null||z.setCollection(1,0,1,0),z==null||z.setEndingBackdrop(1),Jn(4),uo()},onEnterBack:()=>{Si("dark"),dl(!0),z==null||z.setDive(1),z==null||z.setWorksVisibility(0),z==null||z.setEndingBackdrop(1),Jn(4),uo()},onLeaveBack:()=>{dl(!1),z==null||z.setMark(0,0),z==null||z.setEndingBackdrop(0),cu(0,r,t),Nn()},onUpdate:u=>{const h=u.progress;Si("dark"),dl(h>.005||u.isActive),z==null||z.setDive(1),z==null||z.setEndingBackdrop(h<=.002?0:Math.min(1,h/.06)),uo();const d=h<=.002?0:h<.05?h/.05:h<.77?1:0;z==null||z.setMark(h,d),cu(h,r,t),Jn(4)}});let n=null;const i=()=>{n===null&&(n=window.setTimeout(()=>{n=null,Zu(Va,zi,Gr)},100))},s=()=>{n!==null&&(window.clearTimeout(n),n=null),Zu(Va,zi,Gr)},o=()=>{var u;(u=Ie==null?void 0:Ie.syncHeaderClip)==null||u.call(Ie),Nn(),mo(),i()};window.addEventListener("scroll",o,{passive:!0}),window.addEventListener("pagehide",s),window.addEventListener("beforeunload",s),Qt&&Qt.on("scroll",()=>{var u;(u=Ie==null?void 0:Ie.syncHeaderClip)==null||u.call(Ie),mo(),i()});let a=null,l=window.innerWidth,c=window.innerHeight;window.addEventListener("resize",()=>{const u=window.innerWidth!==l||window.innerHeight!==c;l=window.innerWidth,c=window.innerHeight,uo(),wl(),mo(),ko({phase:Gr,itemIndex:zi,animate:!1}),u&&Xt&&Xt.isActive&&!(Qn&&Qn.isOpen())&&!(ei&&ei.isOpen())&&(a&&window.clearTimeout(a),a=window.setTimeout(()=>{var h,d;(h=Qt==null?void 0:Qt.resize)==null||h.call(Qt),gt.refresh(!0),(d=Ie==null?void 0:Ie.syncVideoPlayback)==null||d.call(Ie)},60))}),document.fonts&&document.fonts.ready&&document.fonts.ready.then(()=>{uo(),wl()})}function pr(r,e=!1){Qt?Qt.scrollTo(r,{duration:1,immediate:e}):window.scrollTo({top:r,behavior:"auto"})}async function ph(){return io||nu||(Qn?(nu=Qn.loadData().then(r=>{var t,n;const e=new Map;for(const i of["books","comics","anime"]){const s=(n=(t=r==null?void 0:r.categories)==null?void 0:t[i])==null?void 0:n.items;if(Array.isArray(s))for(const o of s)o!=null&&o.key&&!e.has(o.key)&&e.set(o.key,o)}return io=wp.map(i=>{if(Ku[i])return{...e.get(i)||{},...Ku[i]};const s=e.get(i);return s?{...s}:{key:i,title:i,subCategory:"MANHWA"}}),Pn=io,Zi=s_(Pn),ko({phase:Gr,itemIndex:zi,animate:!1}),Io(Gr,zi),io}),nu):(io=r_(),io))}function m_(r,e){if(!Xt){const i=document.getElementById("scene-works");return i?i.offsetTop:0}const t=window.innerHeight;let n=Zi.itemAnchorsVh[0];if(r==="enter")n=.05;else if(r==="hold")n=Zi.IN+Zi.FLOW+Zi.HOLD*.5;else if(r==="exit")n=Zi.totalVh-.15;else{const i=Math.max(0,Math.min(Zi.n-1,e));n=Zi.itemAnchorsVh[i]}return Os.utils.clamp(Xt.start+2,Xt.end-2,Math.round(Xt.start+n*t))}function Io(r,e){const t=Math.max(0,Math.min(Pn.length-1,e)),n=Pn[t]||Pn[0],i=r==="enter"?Qu:1,s=r==="exit"?eh:0,o=r==="enter"?Gs:Zi.IN+t/Math.max(1,Pn.length-1)*Zi.FLOW;Tp=t,Ju=t,z==null||z.setWorksSetState({mode:"reel",reelPhase:r,vhPos:o,categoryKey:Va,categoryBadge:(n==null?void 0:n.subCategory)||"BOOK",items:Pn,activeIndex:t,activeSubCategory:(n==null?void 0:n.subCategory)||"BOOK",scrollPos:t,rawScrollPos:t,enterFrac:i,exitFrac:s,swapFrac:0,waveIntensity:0,fadeAlpha:Ep})}function rh(r,e=!0){const t=Math.max(0,Math.min(Pn.length-1,r)),n=m_("flow",t);Gs=Zi.itemAnchorsVh[t]||Zi.IN,NE(),ko({phase:"flow",itemIndex:t,vhPos:Gs,animate:!1}),Io("flow",t);const i=document.getElementById("works-reel-hud");i&&(i.style.opacity="1",i.style.pointerEvents="auto"),Zu("reel",t,"flow",{section:"works",scrollY:n}),Jn(2,{animate:!e}),pr(n,e)}function WE(r,e){if(r==="books"&&e===0){rh(0,!0);return}if(r==="anime"&&e===0){rh(3,!0);return}if(ei){const t=r==="books"?"books":r==="anime"?"anime":"manhwa";ei.openRoom(t,sc)}}async function Cu(r,e=!0){await ph();const t=Math.max(0,Math.min(Pn.length-1,Number(r)||0));rh(t,e)}function If(r,e=!0){if(!Ie)return sh("#scene-works",e),null;if(dn||!Xt){const s=Ie.getReducedTargetElement(r);if(s){const o=Math.max(0,Math.round(s.getBoundingClientRect().top+window.scrollY-72));pr(o,e)}return Jn(r==="anime"||r==="character"?3:2,{animate:!e}),r==="anime"||r==="character"?"#showcase-phase2":"#showcase-phase1"}let t=0,n="#showcase-phase1";r==="books"?(t=Ie.getProgressForFirstCategoryInPhase1("BOOK"),n="#showcase-phase1"):r==="manga"?(t=Ie.getProgressForFirstCategoryInPhase1("MANGA"),n="#showcase-phase1"):(r==="anime"||r==="character")&&(Ie.requestVideosLoadIfNearPhase2(),t=Ie.getProgressForPhase2Panel(0),n="#showcase-phase2");const i=Math.round(Xt.start+t*(Xt.end-Xt.start));return Ie.updateProgress(t),pr(i,e),window.requestAnimationFrame(()=>{Ie.updateProgress(t),Ie.syncVideoPlayback()}),Jn(r==="anime"||r==="character"?3:2,{animate:!e}),n}function sh(r,e=!1){if(r==="#scene-mark"&&Ns){pr(Math.round(Ns.end),e),Jn(4,{animate:!e});return}const t=document.querySelector(r);if(!t)return;pr(t.offsetTop,e);const n=Aa.findIndex(i=>i.selector===r);n>=0&&Jn(n,{animate:!e})}const sc=document.getElementById("index-trigger"),yr=document.getElementById("index-overlay"),g_=document.getElementById("index-close"),I0=document.getElementById("category-sheet"),D0=document.getElementById("category-room");let Ru=null;const Qn=I0?sE({sheetEl:I0,getLenis:()=>Qt,getCurrentCategory:()=>Va,getCurrentItemIndex:()=>zi,jumpToCategoryItem:WE,isReducedMotion:()=>Ka.matches,refreshScrollTrigger:()=>gt.refresh(!0)}):null,Ap=()=>{var e,t,n;const r=!!((e=ei==null?void 0:ei.isOpen)!=null&&e.call(ei))||!!((t=Qn==null?void 0:Qn.isOpen)!=null&&t.call(Qn))||yr&&!yr.hidden;(n=Ie==null?void 0:Ie.setOverlayOpen)==null||n.call(Ie,r)},ei=D0&&Qn?hE({roomEl:D0,loadData:()=>Qn.loadData(),getLenis:()=>Qt,isReducedMotion:()=>Ka.matches,onOpenChange:()=>Ap()}):null,N0=document.getElementById("scene-works");N0&&(Ie=bE({sectionEl:N0,reducedMotionQuery:Ka,onPhaseChange:()=>Nn(),getHeadMetrics:()=>{var r;return((r=z==null?void 0:z.getHeadMetrics)==null?void 0:r.call(z))||null},scrollToProgress:r=>{if(!Xt)return;const e=Math.round(Xt.start+r*(Xt.end-Xt.start));pr(e,!0)}}));var B0;(B0=document.getElementById("showcase-view-all-btn"))==null||B0.addEventListener("click",r=>{ei&&ei.openRoom("books",r.currentTarget)});var O0;(O0=document.getElementById("work-view-all-btn"))==null||O0.addEventListener("click",r=>{var n;const e=r.currentTarget,t=(n=e==null?void 0:e.dataset)==null?void 0:n.category;t&&Qn&&Qn.open(t,e)});const ro=document.getElementById("character-view-all-btn"),F0=Number(hi.characters);if(ro)if(F0>1){const r=ro.querySelector(".work-view-all-label");r&&(r.textContent=`View all Characters · ${String(F0).padStart(2,"0")}`),ro.dataset.category="characters",ro.hidden=!1,ro.addEventListener("click",e=>{Qn&&Qn.open("characters",e.currentTarget)})}else ro.hidden=!0,delete ro.dataset.category;function GE(r){return Array.from(r.querySelectorAll('a[href], button:not([disabled]), [tabindex]:not([tabindex="-1"])')).filter(e=>!e.hidden&&e.offsetParent!==null)}function VE(){Ru=document.activeElement,yr.hidden=!1,sc.setAttribute("aria-expanded","true"),document.body.classList.add("menu-open"),Qt==null||Qt.stop(),Ap(),g_.focus()}function ec(r=!0){yr.hidden||(yr.hidden=!0,sc.setAttribute("aria-expanded","false"),document.body.classList.remove("menu-open"),Qt==null||Qt.start(),Ap(),r&&Ru&&document.contains(Ru)&&Ru.focus())}sc.addEventListener("click",()=>{yr.hidden?VE():ec(!0)});g_.addEventListener("click",()=>ec(!0));document.addEventListener("keydown",r=>{if(!yr.hidden){if(r.key==="Escape"){r.preventDefault(),ec(!0);return}if(r.key==="Tab"){const e=GE(yr);if(e.length===0)return;const t=e[0],n=e[e.length-1];yr.contains(document.activeElement)?r.shiftKey&&document.activeElement===t?(r.preventDefault(),n.focus()):!r.shiftKey&&document.activeElement===n&&(r.preventDefault(),t.focus()):(r.preventDefault(),(r.shiftKey?n:t).focus())}}});document.addEventListener("click",r=>{const e=r.target.closest("[data-open-room]");if(e&&ei){r.preventDefault();const s=e.dataset.openRoom,o=!yr.hidden;o&&ec(!1),ei.openRoom(s,o?sc:e);return}const t=r.target.closest("[data-nav-type]");if(t){r.preventDefault();const s=!yr.hidden;s&&ec(!1);let o=null,a=null;if(t.dataset.navType==="showcase"?o=If(t.dataset.showcaseTarget||"manga",!0)||"#scene-works":t.dataset.navType==="work"?(a=Promise.resolve(Cu(Number(t.dataset.workIndex||0),!0)),o="#scene-works"):t.dataset.navSelector&&(sh(t.dataset.navSelector,!0),o=t.dataset.navSelector),s&&o){const l=()=>{const c=document.querySelector(o);c&&(c.hasAttribute("tabindex")||c.setAttribute("tabindex","-1"),c.focus({preventScroll:!0}))};a?a.then(l):l()}return}if(r.target.closest("#rail-active-btn")){const s=Aa[Ql];s&&(s.type==="showcase"?If(s.target,!0):s.type==="work"?Cu(s.workIndex,!0):sh(s.selector,!0));return}const i=r.target.closest("[data-select-work]");i&&Cu(Number(i.dataset.selectWork))});IE();FE();ko({phase:Gr,itemIndex:zi,animate:!1});Io(Gr,zi);Jn(0,{animate:!1});zE();wl();mo();u_();ph();Lf(!1);if(!a_)Zu("reel",0,"enter",{section:"before-works",scrollY:0}),window.scrollY>2&&pr(0,!0);else if(Di){const r=Di.section,e=Number.isFinite(Di.scrollY)?Di.scrollY:0,t=n=>{if(r==="after-works"){ko({phase:"exit",itemIndex:Pn.length-1,animate:!1}),Io("exit",Pn.length-1);const i=Math.max(Xt?Xt.end+20:0,e);Math.abs(window.scrollY-i)>4&&pr(i,!0),requestAnimationFrame(()=>{gt.refresh(),Math.abs(window.scrollY-i)>4&&pr(i,!0),Nn(),mo()})}else if(r==="before-works")ko({phase:"enter",itemIndex:0,animate:!1}),Io("enter",0),e<=40&&window.scrollY>40&&pr(0,!0);else{ko({phase:Di.phase,itemIndex:n,animate:!1}),Io(Di.phase,n);const i=m_(Di.phase,n);pr(i,!0),requestAnimationFrame(()=>{Math.abs(window.scrollY-i)>4&&pr(i,!0)})}};ph().then(()=>{const n=Math.min(Di.itemIndex,Pn.length-1);t(n)})}document.fonts&&Promise.allSettled([document.fonts.load('500 84px "IBM Plex Sans Thai"'),document.fonts.load('700 84px "Space Grotesk"'),document.fonts.load('500 20px "JetBrains Mono"'),document.fonts.ready]).then(()=>{xo(Kt.works[zr],zr),Rf()});window.__TAN_ARCHIVE__={jumpToWork:Cu,jumpToSection:sh,jumpToItem:rh,ensureReelLoaded:ph,getCurrentWorkIndex:()=>zr,getWorksSetState:()=>{var i;const r=Pn[zi]||null,e=document.getElementById("works-caption-meta"),t=document.getElementById("works-reel-title"),n=document.getElementById("works-reel-sub");return{mode:"reel",category:Va,phase:Gr,vhPos:Gs,itemIndex:zi,scrollPos:Tp,rawScrollPos:Ju,enterFrac:Qu,exitFrac:eh,totalItems:Pn.length,reelKeys:[...wp],activeKey:(r==null?void 0:r.key)||null,activeTitle:(r==null?void 0:r.title)||null,activeSubCategory:(r==null?void 0:r.subCategory)||null,caption:{meta:(e==null?void 0:e.textContent)||"",title:(t==null?void 0:t.textContent)||"",sub:n&&!n.hidden?n.textContent:""},timelineTotalVh:Zi.totalVh,worksFadeAlpha:Ep,navigationType:Af,pageSection:l_(),isWorksOnlyBuild:AE,engineMetrics:((i=z==null?void 0:z.getWorksEngineMetrics)==null?void 0:i.call(z))||{panelMeshCount:0,textureCacheSize:0,maxTextureCache:16}}},getReelPanelProjectedRects:()=>{var r;return((r=z==null?void 0:z.getReelPanelProjectedRects)==null?void 0:r.call(z))||[]},getActiveRailSection:()=>{var r;return{index:Ql,label:((r=Aa[Ql])==null?void 0:r.label)||null}},getHeroTransition:()=>({p:fr.p,stage:fr.stage,playing:[...fr.playing],decoding:fr.decoding}),getWallFade:()=>({p:Ti.p,canvasOpacity:Ti.canvasOpacity,wallOpacity:Ti.wallOpacity,drawRect:[...Ti.drawRect],focusRect:[...Ti.focusRect]}),getWordLink:()=>({seg:nn.seg,p:Number(nn.p.toFixed(4))}),setWorkImageOverride:(r,e)=>bl(r,e),resetWorkImageOverride:r=>bl(r,null),simulateWorkImageFail:(r,e="./archive/__nonexistent_fallback_test__.jpg")=>bl(r,e),restoreWorkImage:r=>{var e;return bl(r,((e=Kt.works[r])==null?void 0:e.image)||null)},ensureArchiveImagesReady:()=>u_(),getImageCardMetrics:()=>({works:z?z.getWorkCardMetrics():po.map((r,e)=>{var t;return{index:e,id:(t=Kt.works[e])==null?void 0:t.id,loaded:!!Xa[e],...r}}),character:{loaded:!!nh,...Ul}}),getWorkLoadedFlags:()=>Xa.map(Boolean),ensureWorkFontsReady:()=>{var r;return(z==null?void 0:z.ensureWorkFontsReady())||((r=document.fonts)==null?void 0:r.ready)},setWorkSwapPreview:(r,e,t,n)=>z==null?void 0:z.setWorkBlend(r,e,t,n),getWorksTriggerRange:()=>Xt?{start:Xt.start,end:Xt.end}:null,getEndingRange:()=>Ns?{start:Ns.start,end:Ns.end}:null,getEndingProgress:()=>p_,getEndingE2Alignment:()=>{const r=uo(),e=(z==null?void 0:z.getMarkProjectedRect())||null,t=r?{left:Math.round(r.left*100)/100,top:Math.round(r.top*100)/100,width:Math.round(r.width*100)/100,height:Math.round(r.height*100)/100}:null,n=t&&e?{leftPx:Math.round(Math.abs(e.left-t.left)*100)/100,topPx:Math.round(Math.abs(e.top-t.top)*100)/100,widthPx:Math.round(Math.abs(e.width-t.width)*100)/100,heightPx:Math.round(Math.abs(e.height-t.height)*100)/100}:null;return{svg:t,proj3D:e,delta:n}},hydrateFooterWithData:r=>c_(r),getHeroProgress:()=>f_,getSetDState:()=>{var r;return{pageScrollNorm:Math.round(d_*1e3)/1e3,charTiltDeg:{...Pf},engine:((r=z==null?void 0:z.getSetDDebugState)==null?void 0:r.call(z))||null}},getAnimeMotionState:()=>{var r;return((r=z==null?void 0:z.getAnimeMotionState)==null?void 0:r.call(z))||{k:0,shimmerOn:!1,imageScreenRect:null}},getCategorySheetState:()=>({...Qn?Qn.getState():{open:!1},scrollTriggerRefreshCount:n_}),getCategoryRoomState:()=>ei?ei.getState():{open:!1},getCategoryRoomCounts:()=>ei?ei.getTabCounts():null,getShowcaseState:()=>Ie?Ie.getState():null,getBookreelState:()=>Ie!=null&&Ie.getReelState?{...Ie.getReelState(),sheet0CanvasRect:Ie.getSheet0CanvasRect(),sheet0CoverRect:Ie.getSheet0CoverRect()}:null,jumpToShowcase:r=>If(r,!0),setPointer:(r,e)=>z==null?void 0:z.setPointerNormalized(r,e),resetPointer:()=>z==null?void 0:z.resetPointer(),startBenchmark:()=>z==null?void 0:z.startBenchmark(),stopBenchmark:()=>z==null?void 0:z.stopBenchmark(),replayIntro:()=>{try{window.sessionStorage.removeItem(th)}catch{}Lf(!0)},seekIntro:r=>{if(!Dr){try{window.sessionStorage.removeItem(th)}catch{}Lf(!0)}if(Dr){const e=document.getElementById("hero-intro-loader");e&&(e.hidden=r>=.66),Dr.pause(r,!1)}}};
