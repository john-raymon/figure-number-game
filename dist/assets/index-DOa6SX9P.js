(function(){const e=document.createElement("link").relList;if(e&&e.supports&&e.supports("modulepreload"))return;for(const r of document.querySelectorAll('link[rel="modulepreload"]'))i(r);new MutationObserver(r=>{for(const o of r)if(o.type==="childList")for(const l of o.addedNodes)l.tagName==="LINK"&&l.rel==="modulepreload"&&i(l)}).observe(document,{childList:!0,subtree:!0});function n(r){const o={};return r.integrity&&(o.integrity=r.integrity),r.referrerPolicy&&(o.referrerPolicy=r.referrerPolicy),r.crossOrigin==="use-credentials"?o.credentials="include":r.crossOrigin==="anonymous"?o.credentials="omit":o.credentials="same-origin",o}function i(r){if(r.ep)return;r.ep=!0;const o=n(r);fetch(r.href,o)}})();var Y,y,Oe,Ne,U,ye,Ue,Le,Me,ae,oe,re,q={},Ve=[],tt=/acit|ex(?:s|g|n|p|$)|rph|grid|ows|mnc|ntw|ine[ch]|zoo|^ord|itera/i,ee=Array.isArray;function E(t,e){for(var n in e)t[n]=e[n];return t}function ce(t){t&&t.parentNode&&t.parentNode.removeChild(t)}function Ae(t,e,n){var i,r,o,l={};for(o in e)o=="key"?i=e[o]:o=="ref"?r=e[o]:l[o]=e[o];if(arguments.length>2&&(l.children=arguments.length>3?Y.call(arguments,2):n),typeof t=="function"&&t.defaultProps!=null)for(o in t.defaultProps)l[o]===void 0&&(l[o]=t.defaultProps[o]);return z(t,l,i,r,null)}function z(t,e,n,i,r){var o={type:t,props:e,key:n,ref:i,__k:null,__:null,__b:0,__e:null,__c:null,constructor:void 0,__v:r??++Oe,__i:-1,__u:0};return r==null&&y.vnode!=null&&y.vnode(o),o}function te(t){return t.children}function j(t,e){this.props=t,this.context=e}function F(t,e){if(e==null)return t.__?F(t.__,t.__i+1):null;for(var n;e<t.__k.length;e++)if((n=t.__k[e])!=null&&n.__e!=null)return n.__e;return typeof t.type=="function"?F(t):null}function Ie(t){var e,n;if((t=t.__)!=null&&t.__c!=null){for(t.__e=t.__c.base=null,e=0;e<t.__k.length;e++)if((n=t.__k[e])!=null&&n.__e!=null){t.__e=t.__c.base=n.__e;break}return Ie(t)}}function $e(t){(!t.__d&&(t.__d=!0)&&U.push(t)&&!Z.__r++||ye!=y.debounceRendering)&&((ye=y.debounceRendering)||Ue)(Z)}function Z(){for(var t,e,n,i,r,o,l,u=1;U.length;)U.length>u&&U.sort(Le),t=U.shift(),u=U.length,t.__d&&(n=void 0,i=void 0,r=(i=(e=t).__v).__e,o=[],l=[],e.__P&&((n=E({},i)).__v=i.__v+1,y.vnode&&y.vnode(n),fe(e.__P,n,i,e.__n,e.__P.namespaceURI,32&i.__u?[r]:null,o,r??F(i),!!(32&i.__u),l),n.__v=i.__v,n.__.__k[n.__i]=n,Be(o,n,l),i.__e=i.__=null,n.__e!=r&&Ie(n)));Z.__r=0}function Fe(t,e,n,i,r,o,l,u,a,s,c){var _,v,f,$,k,m,d,h=i&&i.__k||Ve,C=e.length;for(a=nt(n,e,h,a,C),_=0;_<C;_++)(f=n.__k[_])!=null&&(v=f.__i==-1?q:h[f.__i]||q,f.__i=_,m=fe(t,f,v,r,o,l,u,a,s,c),$=f.__e,f.ref&&v.ref!=f.ref&&(v.ref&&de(v.ref,null,f),c.push(f.ref,f.__c||$,f)),k==null&&$!=null&&(k=$),(d=!!(4&f.__u))||v.__k===f.__k?a=De(f,a,t,d):typeof f.type=="function"&&m!==void 0?a=m:$&&(a=$.nextSibling),f.__u&=-7);return n.__e=k,a}function nt(t,e,n,i,r){var o,l,u,a,s,c=n.length,_=c,v=0;for(t.__k=new Array(r),o=0;o<r;o++)(l=e[o])!=null&&typeof l!="boolean"&&typeof l!="function"?(typeof l=="string"||typeof l=="number"||typeof l=="bigint"||l.constructor==String?l=t.__k[o]=z(null,l,null,null,null):ee(l)?l=t.__k[o]=z(te,{children:l},null,null,null):l.constructor===void 0&&l.__b>0?l=t.__k[o]=z(l.type,l.props,l.key,l.ref?l.ref:null,l.__v):t.__k[o]=l,a=o+v,l.__=t,l.__b=t.__b+1,u=null,(s=l.__i=it(l,n,a,_))!=-1&&(_--,(u=n[s])&&(u.__u|=2)),u==null||u.__v==null?(s==-1&&(r>c?v--:r<c&&v++),typeof l.type!="function"&&(l.__u|=4)):s!=a&&(s==a-1?v--:s==a+1?v++:(s>a?v--:v++,l.__u|=4))):t.__k[o]=null;if(_)for(o=0;o<c;o++)(u=n[o])!=null&&!(2&u.__u)&&(u.__e==i&&(i=F(u)),je(u,u));return i}function De(t,e,n,i){var r,o;if(typeof t.type=="function"){for(r=t.__k,o=0;r&&o<r.length;o++)r[o]&&(r[o].__=t,e=De(r[o],e,n,i));return e}t.__e!=e&&(i&&(e&&t.type&&!e.parentNode&&(e=F(t)),n.insertBefore(t.__e,e||null)),e=t.__e);do e=e&&e.nextSibling;while(e!=null&&e.nodeType==8);return e}function it(t,e,n,i){var r,o,l,u=t.key,a=t.type,s=e[n],c=s!=null&&(2&s.__u)==0;if(s===null&&u==null||c&&u==s.key&&a==s.type)return n;if(i>(c?1:0)){for(r=n-1,o=n+1;r>=0||o<e.length;)if((s=e[l=r>=0?r--:o++])!=null&&!(2&s.__u)&&u==s.key&&a==s.type)return l}return-1}function me(t,e,n){e[0]=="-"?t.setProperty(e,n??""):t[e]=n==null?"":typeof n!="number"||tt.test(e)?n:n+"px"}function Q(t,e,n,i,r){var o,l;e:if(e=="style")if(typeof n=="string")t.style.cssText=n;else{if(typeof i=="string"&&(t.style.cssText=i=""),i)for(e in i)n&&e in n||me(t.style,e,"");if(n)for(e in n)i&&n[e]==i[e]||me(t.style,e,n[e])}else if(e[0]=="o"&&e[1]=="n")o=e!=(e=e.replace(Me,"$1")),l=e.toLowerCase(),e=l in t||e=="onFocusOut"||e=="onFocusIn"?l.slice(2):e.slice(2),t.l||(t.l={}),t.l[e+o]=n,n?i?n.u=i.u:(n.u=ae,t.addEventListener(e,o?re:oe,o)):t.removeEventListener(e,o?re:oe,o);else{if(r=="http://www.w3.org/2000/svg")e=e.replace(/xlink(H|:h)/,"h").replace(/sName$/,"s");else if(e!="width"&&e!="height"&&e!="href"&&e!="list"&&e!="form"&&e!="tabIndex"&&e!="download"&&e!="rowSpan"&&e!="colSpan"&&e!="role"&&e!="popover"&&e in t)try{t[e]=n??"";break e}catch{}typeof n=="function"||(n==null||n===!1&&e[4]!="-"?t.removeAttribute(e):t.setAttribute(e,e=="popover"&&n==1?"":n))}}function ge(t){return function(e){if(this.l){var n=this.l[e.type+t];if(e.t==null)e.t=ae++;else if(e.t<n.u)return;return n(y.event?y.event(e):e)}}}function fe(t,e,n,i,r,o,l,u,a,s){var c,_,v,f,$,k,m,d,h,C,w,H,T,M,O,N,W,S=e.type;if(e.constructor!==void 0)return null;128&n.__u&&(a=!!(32&n.__u),o=[u=e.__e=n.__e]),(c=y.__b)&&c(e);e:if(typeof S=="function")try{if(d=e.props,h="prototype"in S&&S.prototype.render,C=(c=S.contextType)&&i[c.__c],w=c?C?C.props.value:c.__:i,n.__c?m=(_=e.__c=n.__c).__=_.__E:(h?e.__c=_=new S(d,w):(e.__c=_=new j(d,w),_.constructor=S,_.render=rt),C&&C.sub(_),_.state||(_.state={}),_.__n=i,v=_.__d=!0,_.__h=[],_._sb=[]),h&&_.__s==null&&(_.__s=_.state),h&&S.getDerivedStateFromProps!=null&&(_.__s==_.state&&(_.__s=E({},_.__s)),E(_.__s,S.getDerivedStateFromProps(d,_.__s))),f=_.props,$=_.state,_.__v=e,v)h&&S.getDerivedStateFromProps==null&&_.componentWillMount!=null&&_.componentWillMount(),h&&_.componentDidMount!=null&&_.__h.push(_.componentDidMount);else{if(h&&S.getDerivedStateFromProps==null&&d!==f&&_.componentWillReceiveProps!=null&&_.componentWillReceiveProps(d,w),e.__v==n.__v||!_.__e&&_.shouldComponentUpdate!=null&&_.shouldComponentUpdate(d,_.__s,w)===!1){for(e.__v!=n.__v&&(_.props=d,_.state=_.__s,_.__d=!1),e.__e=n.__e,e.__k=n.__k,e.__k.some(function(V){V&&(V.__=e)}),H=0;H<_._sb.length;H++)_.__h.push(_._sb[H]);_._sb=[],_.__h.length&&l.push(_);break e}_.componentWillUpdate!=null&&_.componentWillUpdate(d,_.__s,w),h&&_.componentDidUpdate!=null&&_.__h.push(function(){_.componentDidUpdate(f,$,k)})}if(_.context=w,_.props=d,_.__P=t,_.__e=!1,T=y.__r,M=0,h){for(_.state=_.__s,_.__d=!1,T&&T(e),c=_.render(_.props,_.state,_.context),O=0;O<_._sb.length;O++)_.__h.push(_._sb[O]);_._sb=[]}else do _.__d=!1,T&&T(e),c=_.render(_.props,_.state,_.context),_.state=_.__s;while(_.__d&&++M<25);_.state=_.__s,_.getChildContext!=null&&(i=E(E({},i),_.getChildContext())),h&&!v&&_.getSnapshotBeforeUpdate!=null&&(k=_.getSnapshotBeforeUpdate(f,$)),N=c,c!=null&&c.type===te&&c.key==null&&(N=We(c.props.children)),u=Fe(t,ee(N)?N:[N],e,n,i,r,o,l,u,a,s),_.base=e.__e,e.__u&=-161,_.__h.length&&l.push(_),m&&(_.__E=_.__=null)}catch(V){if(e.__v=null,a||o!=null)if(V.then){for(e.__u|=a?160:128;u&&u.nodeType==8&&u.nextSibling;)u=u.nextSibling;o[o.indexOf(u)]=null,e.__e=u}else{for(W=o.length;W--;)ce(o[W]);le(e)}else e.__e=n.__e,e.__k=n.__k,V.then||le(e);y.__e(V,e,n)}else o==null&&e.__v==n.__v?(e.__k=n.__k,e.__e=n.__e):u=e.__e=ot(n.__e,e,n,i,r,o,l,a,s);return(c=y.diffed)&&c(e),128&e.__u?void 0:u}function le(t){t&&t.__c&&(t.__c.__e=!0),t&&t.__k&&t.__k.forEach(le)}function Be(t,e,n){for(var i=0;i<n.length;i++)de(n[i],n[++i],n[++i]);y.__c&&y.__c(e,t),t.some(function(r){try{t=r.__h,r.__h=[],t.some(function(o){o.call(r)})}catch(o){y.__e(o,r.__v)}})}function We(t){return typeof t!="object"||t==null||t.__b&&t.__b>0?t:ee(t)?t.map(We):E({},t)}function ot(t,e,n,i,r,o,l,u,a){var s,c,_,v,f,$,k,m=n.props||q,d=e.props,h=e.type;if(h=="svg"?r="http://www.w3.org/2000/svg":h=="math"?r="http://www.w3.org/1998/Math/MathML":r||(r="http://www.w3.org/1999/xhtml"),o!=null){for(s=0;s<o.length;s++)if((f=o[s])&&"setAttribute"in f==!!h&&(h?f.localName==h:f.nodeType==3)){t=f,o[s]=null;break}}if(t==null){if(h==null)return document.createTextNode(d);t=document.createElementNS(r,h,d.is&&d),u&&(y.__m&&y.__m(e,o),u=!1),o=null}if(h==null)m===d||u&&t.data==d||(t.data=d);else{if(o=o&&Y.call(t.childNodes),!u&&o!=null)for(m={},s=0;s<t.attributes.length;s++)m[(f=t.attributes[s]).name]=f.value;for(s in m)if(f=m[s],s!="children"){if(s=="dangerouslySetInnerHTML")_=f;else if(!(s in d)){if(s=="value"&&"defaultValue"in d||s=="checked"&&"defaultChecked"in d)continue;Q(t,s,null,f,r)}}for(s in d)f=d[s],s=="children"?v=f:s=="dangerouslySetInnerHTML"?c=f:s=="value"?$=f:s=="checked"?k=f:u&&typeof f!="function"||m[s]===f||Q(t,s,f,m[s],r);if(c)u||_&&(c.__html==_.__html||c.__html==t.innerHTML)||(t.innerHTML=c.__html),e.__k=[];else if(_&&(t.innerHTML=""),Fe(e.type=="template"?t.content:t,ee(v)?v:[v],e,n,i,h=="foreignObject"?"http://www.w3.org/1999/xhtml":r,o,l,o?o[0]:n.__k&&F(n,0),u,a),o!=null)for(s=o.length;s--;)ce(o[s]);u||(s="value",h=="progress"&&$==null?t.removeAttribute("value"):$!=null&&($!==t[s]||h=="progress"&&!$||h=="option"&&$!=m[s])&&Q(t,s,$,m[s],r),s="checked",k!=null&&k!=t[s]&&Q(t,s,k,m[s],r))}return t}function de(t,e,n){try{if(typeof t=="function"){var i=typeof t.__u=="function";i&&t.__u(),i&&e==null||(t.__u=t(e))}else t.current=e}catch(r){y.__e(r,n)}}function je(t,e,n){var i,r;if(y.unmount&&y.unmount(t),(i=t.ref)&&(i.current&&i.current!=t.__e||de(i,null,e)),(i=t.__c)!=null){if(i.componentWillUnmount)try{i.componentWillUnmount()}catch(o){y.__e(o,e)}i.base=i.__P=null}if(i=t.__k)for(r=0;r<i.length;r++)i[r]&&je(i[r],e,n||typeof t.type!="function");n||ce(t.__e),t.__c=t.__=t.__e=void 0}function rt(t,e,n){return this.constructor(t,n)}function lt(t,e,n){var i,r,o,l;e==document&&(e=document.documentElement),y.__&&y.__(t,e),r=(i=!1)?null:e.__k,o=[],l=[],fe(e,t=e.__k=Ae(te,null,[t]),r||q,q,e.namespaceURI,r?null:e.firstChild?Y.call(e.childNodes):null,o,r?r.__e:e.firstChild,i,l),Be(o,t,l)}Y=Ve.slice,y={__e:function(t,e,n,i){for(var r,o,l;e=e.__;)if((r=e.__c)&&!r.__)try{if((o=r.constructor)&&o.getDerivedStateFromError!=null&&(r.setState(o.getDerivedStateFromError(t)),l=r.__d),r.componentDidCatch!=null&&(r.componentDidCatch(t,i||{}),l=r.__d),l)return r.__E=r}catch(u){t=u}throw t}},Oe=0,Ne=function(t){return t!=null&&t.constructor===void 0},j.prototype.setState=function(t,e){var n;n=this.__s!=null&&this.__s!=this.state?this.__s:this.__s=E({},this.state),typeof t=="function"&&(t=t(E({},n),this.props)),t&&E(n,t),t!=null&&this.__v&&(e&&this._sb.push(e),$e(this))},j.prototype.forceUpdate=function(t){this.__v&&(this.__e=!0,t&&this.__h.push(t),$e(this))},j.prototype.render=te,U=[],Ue=typeof Promise=="function"?Promise.prototype.then.bind(Promise.resolve()):setTimeout,Le=function(t,e){return t.__v.__b-e.__v.__b},Z.__r=0,Me=/(PointerCapture)$|Capture$/i,ae=0,oe=ge(!1),re=ge(!0);var Re=function(t,e,n,i){var r;e[0]=0;for(var o=1;o<e.length;o++){var l=e[o++],u=e[o]?(e[0]|=l?1:2,n[e[o++]]):e[++o];l===3?i[0]=u:l===4?i[1]=Object.assign(i[1]||{},u):l===5?(i[1]=i[1]||{})[e[++o]]=u:l===6?i[1][e[++o]]+=u+"":l?(r=t.apply(u,Re(t,u,n,["",null])),i.push(r),u[0]?e[0]|=2:(e[o-2]=0,e[o]=r)):i.push(u)}return i},be=new Map;function _t(t){var e=be.get(this);return e||(e=new Map,be.set(this,e)),(e=Re(this,e.get(t)||(e.set(t,e=function(n){for(var i,r,o=1,l="",u="",a=[0],s=function(v){o===1&&(v||(l=l.replace(/^\s*\n\s*|\s*\n\s*$/g,"")))?a.push(0,v,l):o===3&&(v||l)?(a.push(3,v,l),o=2):o===2&&l==="..."&&v?a.push(4,v,0):o===2&&l&&!v?a.push(5,0,!0,l):o>=5&&((l||!v&&o===5)&&(a.push(o,0,l,r),o=6),v&&(a.push(o,v,0,r),o=6)),l=""},c=0;c<n.length;c++){c&&(o===1&&s(),s(c));for(var _=0;_<n[c].length;_++)i=n[c][_],o===1?i==="<"?(s(),a=[a],o=3):l+=i:o===4?l==="--"&&i===">"?(o=1,l=""):l=i+l[0]:u?i===u?u="":l+=i:i==='"'||i==="'"?u=i:i===">"?(s(),o=1):o&&(i==="="?(o=5,r=l,l=""):i==="/"&&(o<5||n[c][_+1]===">")?(s(),o===3&&(a=a[0]),o=a,(a=a[0]).push(2,0,o),o=0):i===" "||i==="	"||i===`
`||i==="\r"?(s(),o=2):l+=i),o===3&&l==="!--"&&(o=4,a=a[0])}return s(),a}(t)),e),arguments,[])).length>1?e:e[0]}var K=_t.bind(Ae),_e,x,ne,ke,we=0,qe=[],g=y,Se=g.__b,xe=g.__r,Ce=g.diffed,Te=g.__c,Pe=g.unmount,Ee=g.__;function st(t,e){g.__h&&g.__h(x,t,we||e),we=0;var n=x.__H||(x.__H={__:[],__h:[]});return t>=n.__.length&&n.__.push({}),n.__[t]}function Qe(t,e){var n=st(_e++,7);return ct(n.__H,e)&&(n.__=t(),n.__H=e,n.__h=t),n.__}function ut(){for(var t;t=qe.shift();)if(t.__P&&t.__H)try{t.__H.__h.forEach(G),t.__H.__h.forEach(se),t.__H.__h=[]}catch(e){t.__H.__h=[],g.__e(e,t.__v)}}g.__b=function(t){x=null,Se&&Se(t)},g.__=function(t,e){t&&e.__k&&e.__k.__m&&(t.__m=e.__k.__m),Ee&&Ee(t,e)},g.__r=function(t){xe&&xe(t),_e=0;var e=(x=t.__c).__H;e&&(ne===x?(e.__h=[],x.__h=[],e.__.forEach(function(n){n.__N&&(n.__=n.__N),n.u=n.__N=void 0})):(e.__h.forEach(G),e.__h.forEach(se),e.__h=[],_e=0)),ne=x},g.diffed=function(t){Ce&&Ce(t);var e=t.__c;e&&e.__H&&(e.__H.__h.length&&(qe.push(e)!==1&&ke===g.requestAnimationFrame||((ke=g.requestAnimationFrame)||at)(ut)),e.__H.__.forEach(function(n){n.u&&(n.__H=n.u),n.u=void 0})),ne=x=null},g.__c=function(t,e){e.some(function(n){try{n.__h.forEach(G),n.__h=n.__h.filter(function(i){return!i.__||se(i)})}catch(i){e.some(function(r){r.__h&&(r.__h=[])}),e=[],g.__e(i,n.__v)}}),Te&&Te(t,e)},g.unmount=function(t){Pe&&Pe(t);var e,n=t.__c;n&&n.__H&&(n.__H.__.forEach(function(i){try{G(i)}catch(r){e=r}}),n.__H=void 0,e&&g.__e(e,n.__v))};var He=typeof requestAnimationFrame=="function";function at(t){var e,n=function(){clearTimeout(i),He&&cancelAnimationFrame(e),setTimeout(t)},i=setTimeout(n,35);He&&(e=requestAnimationFrame(n))}function G(t){var e=x,n=t.__c;typeof n=="function"&&(t.__c=void 0,n()),x=e}function se(t){var e=x;t.__c=t.__(),x=e}function ct(t,e){return!t||t.length!==e.length||e.some(function(n,i){return n!==t[i]})}var ft=Symbol.for("preact-signals");function ve(){if(I>1)I--;else{for(var t,e=!1;R!==void 0;){var n=R;for(R=void 0,ue++;n!==void 0;){var i=n.o;if(n.o=void 0,n.f&=-3,!(8&n.f)&&Ke(n))try{n.c()}catch(r){e||(t=r,e=!0)}n=i}}if(ue=0,I--,e)throw t}}var p=void 0;function ze(t){var e=p;p=void 0;try{return t()}finally{p=e}}var R=void 0,I=0,ue=0,J=0;function Ge(t){if(p!==void 0){var e=t.n;if(e===void 0||e.t!==p)return e={i:0,S:t,p:p.s,n:void 0,t:p,e:void 0,x:void 0,r:e},p.s!==void 0&&(p.s.n=e),p.s=e,t.n=e,32&p.f&&t.S(e),e;if(e.i===-1)return e.i=0,e.n!==void 0&&(e.n.p=e.p,e.p!==void 0&&(e.p.n=e.n),e.p=p.s,e.n=void 0,p.s.n=e,p.s=e),e}}function b(t,e){this.v=t,this.i=0,this.n=void 0,this.t=void 0,this.W=e==null?void 0:e.watched,this.Z=e==null?void 0:e.unwatched,this.name=e==null?void 0:e.name}b.prototype.brand=ft;b.prototype.h=function(){return!0};b.prototype.S=function(t){var e=this,n=this.t;n!==t&&t.e===void 0&&(t.x=n,this.t=t,n!==void 0?n.e=t:ze(function(){var i;(i=e.W)==null||i.call(e)}))};b.prototype.U=function(t){var e=this;if(this.t!==void 0){var n=t.e,i=t.x;n!==void 0&&(n.x=i,t.e=void 0),i!==void 0&&(i.e=n,t.x=void 0),t===this.t&&(this.t=i,i===void 0&&ze(function(){var r;(r=e.Z)==null||r.call(e)}))}};b.prototype.subscribe=function(t){var e=this;return pe(function(){var n=e.value,i=p;p=void 0;try{t(n)}finally{p=i}},{name:"sub"})};b.prototype.valueOf=function(){return this.value};b.prototype.toString=function(){return this.value+""};b.prototype.toJSON=function(){return this.value};b.prototype.peek=function(){var t=p;p=void 0;try{return this.value}finally{p=t}};Object.defineProperty(b.prototype,"value",{get:function(){var t=Ge(this);return t!==void 0&&(t.i=this.i),this.v},set:function(t){if(t!==this.v){if(ue>100)throw new Error("Cycle detected");this.v=t,this.i++,J++,I++;try{for(var e=this.t;e!==void 0;e=e.x)e.t.N()}finally{ve()}}}});function Ze(t,e){return new b(t,e)}function Ke(t){for(var e=t.s;e!==void 0;e=e.n)if(e.S.i!==e.i||!e.S.h()||e.S.i!==e.i)return!0;return!1}function Je(t){for(var e=t.s;e!==void 0;e=e.n){var n=e.S.n;if(n!==void 0&&(e.r=n),e.S.n=e,e.i=-1,e.n===void 0){t.s=e;break}}}function Xe(t){for(var e=t.s,n=void 0;e!==void 0;){var i=e.p;e.i===-1?(e.S.U(e),i!==void 0&&(i.n=e.n),e.n!==void 0&&(e.n.p=i)):n=e,e.S.n=e.r,e.r!==void 0&&(e.r=void 0),e=i}t.s=n}function L(t,e){b.call(this,void 0),this.x=t,this.s=void 0,this.g=J-1,this.f=4,this.W=e==null?void 0:e.watched,this.Z=e==null?void 0:e.unwatched,this.name=e==null?void 0:e.name}L.prototype=new b;L.prototype.h=function(){if(this.f&=-3,1&this.f)return!1;if((36&this.f)==32||(this.f&=-5,this.g===J))return!0;if(this.g=J,this.f|=1,this.i>0&&!Ke(this))return this.f&=-2,!0;var t=p;try{Je(this),p=this;var e=this.x();(16&this.f||this.v!==e||this.i===0)&&(this.v=e,this.f&=-17,this.i++)}catch(n){this.v=n,this.f|=16,this.i++}return p=t,Xe(this),this.f&=-2,!0};L.prototype.S=function(t){if(this.t===void 0){this.f|=36;for(var e=this.s;e!==void 0;e=e.n)e.S.S(e)}b.prototype.S.call(this,t)};L.prototype.U=function(t){if(this.t!==void 0&&(b.prototype.U.call(this,t),this.t===void 0)){this.f&=-33;for(var e=this.s;e!==void 0;e=e.n)e.S.U(e)}};L.prototype.N=function(){if(!(2&this.f)){this.f|=6;for(var t=this.t;t!==void 0;t=t.x)t.t.N()}};Object.defineProperty(L.prototype,"value",{get:function(){if(1&this.f)throw new Error("Cycle detected");var t=Ge(this);if(this.h(),t!==void 0&&(t.i=this.i),16&this.f)throw this.v;return this.v}});function dt(t,e){return new L(t,e)}function Ye(t){var e=t.u;if(t.u=void 0,typeof e=="function"){I++;var n=p;p=void 0;try{e()}catch(i){throw t.f&=-2,t.f|=8,he(t),i}finally{p=n,ve()}}}function he(t){for(var e=t.s;e!==void 0;e=e.n)e.S.U(e);t.x=void 0,t.s=void 0,Ye(t)}function vt(t){if(p!==this)throw new Error("Out-of-order effect");Xe(this),p=t,this.f&=-2,8&this.f&&he(this),ve()}function D(t,e){this.x=t,this.u=void 0,this.s=void 0,this.o=void 0,this.f=32,this.name=e==null?void 0:e.name}D.prototype.c=function(){var t=this.S();try{if(8&this.f||this.x===void 0)return;var e=this.x();typeof e=="function"&&(this.u=e)}finally{t()}};D.prototype.S=function(){if(1&this.f)throw new Error("Cycle detected");this.f|=1,this.f&=-9,Ye(this),Je(this),I++;var t=p;return p=this,vt.bind(this,t)};D.prototype.N=function(){2&this.f||(this.f|=2,this.o=R,R=this)};D.prototype.d=function(){this.f|=8,1&this.f||he(this)};D.prototype.dispose=function(){this.d()};function pe(t,e){var n=new D(t,e);try{n.c()}catch(r){throw n.d(),r}var i=n.d.bind(n);return i[Symbol.dispose]=i,i}var ie;function B(t,e){y[t]=e.bind(null,y[t]||function(){})}function X(t){ie&&ie(),ie=t&&t.S()}function et(t){var e=this,n=t.data,i=P(n);i.value=n;var r=Qe(function(){for(var o=e.__v;o=o.__;)if(o.__c){o.__c.__$f|=4;break}return e.__$u.c=function(){var l,u=e.__$u.S(),a=r.value;u(),Ne(a)||((l=e.base)==null?void 0:l.nodeType)!==3?(e.__$f|=1,e.setState({})):e.base.data=a},dt(function(){var l=i.value.value;return l===0?0:l===!0?"":l||""})},[]);return r.value}et.displayName="_st";Object.defineProperties(b.prototype,{constructor:{configurable:!0,value:void 0},type:{configurable:!0,value:et},props:{configurable:!0,get:function(){return{data:this}}},__b:{configurable:!0,value:1}});B("__b",function(t,e){if(typeof e.type=="string"){var n,i=e.props;for(var r in i)if(r!=="children"){var o=i[r];o instanceof b&&(n||(e.__np=n={}),n[r]=o,i[r]=o.peek())}}t(e)});B("__r",function(t,e){X();var n,i=e.__c;i&&(i.__$f&=-2,(n=i.__$u)===void 0&&(i.__$u=n=function(r){var o;return pe(function(){o=this}),o.c=function(){i.__$f|=1,i.setState({})},o}())),X(n),t(e)});B("__e",function(t,e,n,i){X(),t(e,n,i)});B("diffed",function(t,e){X();var n;if(typeof e.type=="string"&&(n=e.__e)){var i=e.__np,r=e.props;if(i){var o=n.U;if(o)for(var l in o){var u=o[l];u!==void 0&&!(l in i)&&(u.d(),o[l]=void 0)}else n.U=o={};for(var a in i){var s=o[a],c=i[a];s===void 0?(s=ht(n,a,c,r),o[a]=s):s.o(c,r)}}}t(e)});function ht(t,e,n,i){var r=e in t&&t.ownerSVGElement===void 0,o=Ze(n);return{o:function(l,u){o.value=l,i=u},d:pe(function(){var l=o.value.value;i[e]!==l&&(i[e]=l,r?t[e]=l:l?t.setAttribute(e,l):t.removeAttribute(e))})}}B("unmount",function(t,e){if(typeof e.type=="string"){var n=e.__e;if(n){var i=n.U;if(i){n.U=void 0;for(var r in i){var o=i[r];o&&o.d()}}}}else{var l=e.__c;if(l){var u=l.__$u;u&&(l.__$u=void 0,u.d())}}t(e)});B("__h",function(t,e,n,i){(i<3||i===9)&&(e.__$f|=2),t(e,n,i)});j.prototype.shouldComponentUpdate=function(t,e){var n=this.__$u,i=n&&n.s!==void 0;for(var r in e)return!0;if(this.__f||typeof this.u=="boolean"&&this.u===!0){if(!(i||2&this.__$f||4&this.__$f)||1&this.__$f)return!0}else if(!(i||4&this.__$f)||3&this.__$f)return!0;for(var o in t)if(o!=="__source"&&t[o]!==this.props[o])return!0;for(var l in this.props)if(!(l in t))return!0;return!1};function P(t){return Qe(function(){return Ze(t)},[])}function pt({operationHistory:t,allOperands:e,activeOperation:n,activeId:i}){const r=t.value.at(-1),o={...e.value};o[r.firstOperandId]={...o[r.firstOperandId],isVoid:!1};const l=t.value.length===1;o[r.secondOperandId]={...o[r.secondOperandId],current:l?null:r.secondOperandPreviousValue},e.value=o,i.value=null,n.value=null,t.value=t.value.slice(0,-1)}function yt(t,e,n){switch(n){case"add":return t+e;case"subtract":const i=t-e;return i<0?null:i;case"multiply":return t*e;case"divide":return t%e!==0?null:t/e;default:return null}}function A({id:t,activeId:e,operand:n,activeOperation:i,allOperands:r,operationHistory:o,blockedMessage:l,blockedShakeId:u,blockedShakeTarget:a,blockedShakeLastTime:s,blockedShakeQueuedTarget:c}){const _=e.value===t,v=r.value[t].isVoid,f=a.value===t&&u.value>0,$=550;function k(d){setTimeout(()=>{c.value===d?(c.value=null,a.value=null,setTimeout(()=>{a.value=d,u.value++,s.value=Date.now(),k(d)},20)):a.value=null},$)}function m(d){return Number.isInteger(d)?d:parseFloat(d.toFixed(3))}return K`
    <div
      id="entire-number-container"
      class="number-container ${v?"void":"visible"}"
      onClick=${d=>{if(i.value===null)e.value=_?null:t;else{if(_){e.value=null,i.value=null;return}const h={firstOperandId:null,firstOperandValue:null,secondOperandId:null,secondOperandPreviousValue:null,secondOperandCurrentValue:null},C=r.value[e.value],w=C.current??C.initial;h.firstOperandId=e.value,h.firstOperandValue=w;const H=r.value[t],T=H.current??H.initial;h.secondOperandId=t,h.secondOperandPreviousValue=T;const M=yt(w,T,i.value);if(M!==null)h.secondOperandCurrentValue=M,C.isVoid=!0,H.current=M,i.value=null,e.value=t,o.value=[...o.value,h];else{const O=e.value,N=Date.now(),W=N-s.value;if(a.value===null||W>=$?(a.value=O,u.value++,s.value=N,k(O)):c.value=O,l.value===null){if(i.value==="divide"){const S=w/T;l.value=`Can't divide this. Only whole number answers are allowed (${w} ÷ ${T} = ${m(S)})`}else if(i.value==="subtract"){const S=w-T;l.value=`Can't subtract this. Only positive results are allowed (${w} − ${T} = ${m(S)})`}setTimeout(()=>{l.value=null},2500)}}}}}
    >
      <div
        id="operations-container"
        class="operations-popup ${_?"open":"closed"}"
        onClick=${d=>{d.stopPropagation()}}
      >
        <div class="operation-button ${i.value==="divide"?"active":""}">
          <div
            class="operation-symbol ${f?`shaking shake-${u.value}`:""}"
            onClick=${d=>i.value=i.value=="divide"?null:"divide"}
          >
            <svg viewBox="0 0 24 24" xmlns="http://www.w3.org/2000/svg" class="operation-icon">
              <circle cx="12" cy="4" r="2.5" fill="currentColor" />
              <line x1="3" y1="12" x2="21" y2="12" stroke="currentColor" stroke-width="4" stroke-linecap="round" />
              <circle cx="12" cy="20" r="2.5" fill="currentColor" />
            </svg>
          </div>
        </div>
        <div class="operation-button ${i.value==="multiply"?"active":""}">
          <div
            class="operation-symbol ${f?`shaking shake-${u.value}`:""}"
            onClick=${d=>i.value=i.value=="multiply"?null:"multiply"}
          >
            <svg viewBox="0 0 24 24" xmlns="http://www.w3.org/2000/svg" class="operation-icon">
              <line x1="6" y1="6" x2="18" y2="18" stroke="currentColor" stroke-width="4" stroke-linecap="round" />
              <line x1="18" y1="6" x2="6" y2="18" stroke="currentColor" stroke-width="4" stroke-linecap="round" />
            </svg>
          </div>
        </div>
        <div class="operation-button ${i.value==="subtract"?"active":""}">
          <div
            class="operation-symbol ${f?`shaking shake-${u.value}`:""}"
            onClick=${d=>i.value=i.value=="subtract"?null:"subtract"}
          >
            <svg viewBox="0 0 24 24" xmlns="http://www.w3.org/2000/svg" class="operation-icon">
              <line x1="3" y1="12" x2="21" y2="12" stroke="currentColor" stroke-width="4" stroke-linecap="round" />
            </svg>
          </div>
        </div>
        <div class="operation-button ${i.value==="add"?"active":""}">
          <div
            class="operation-symbol ${f?`shaking shake-${u.value}`:""}"
            onClick=${d=>i.value=i.value=="add"?null:"add"}
          >
            <svg viewBox="0 0 24 24" xmlns="http://www.w3.org/2000/svg" class="operation-icon">
              <line x1="12" y1="3" x2="12" y2="21" stroke="currentColor" stroke-width="4" stroke-linecap="round" />
              <line x1="3" y1="12" x2="21" y2="12" stroke="currentColor" stroke-width="4" stroke-linecap="round" />
            </svg>
          </div>
        </div>
      </div>
      <div class="number-display" id="number-container">${n.current??n.initial}</div>
    </div>
  `}function $t(){const t=P(220),e=P(0),n=P(null),i=P(null),r=P(null),o=P(0),l=P(null),u=P(0),a=P(null),s=P({0:{initial:10,current:null,isVoid:!1},1:{initial:100,current:null,isVoid:!1},2:{initial:2,current:null,isVoid:!1},3:{initial:7,current:null,isVoid:!1},4:{initial:9,current:null,isVoid:!1},5:{initial:6,current:null,isVoid:!1}}),c=P([]);return K` <div class="mx-auto w-full flex flex-col justify-center mt-20">
    ${r.value?K`<div class="toast">${r.value}</div>`:null}
    <div class="answer-display">
      <p class="target-answer">${t.value}</p>
    </div>

    <div class="numbers-grid">
      <div class="grid-item">
        <${A}
          id=${0}
          activeId=${n}
          operand=${s.value[0]}
          activeOperation=${i}
          allOperands=${s}
          currentTotal=${e}
          operationHistory=${c}
          blockedMessage=${r}
          blockedShakeId=${o}
          blockedShakeTarget=${l}
          blockedShakeLastTime=${u}
          blockedShakeQueuedTarget=${a}
        />
      </div>
      <div class="grid-item">
        <${A}
          id=${1}
          activeId=${n}
          operand=${s.value[1]}
          activeOperation=${i}
          allOperands=${s}
          currentTotal=${e}
          operationHistory=${c}
          blockedMessage=${r}
          blockedShakeId=${o}
          blockedShakeTarget=${l}
          blockedShakeLastTime=${u}
          blockedShakeQueuedTarget=${a}
        />
      </div>
      <div class="grid-item">
        <${A}
          id=${2}
          activeId=${n}
          operand=${s.value[2]}
          activeOperation=${i}
          allOperands=${s}
          currentTotal=${e}
          operationHistory=${c}
          blockedMessage=${r}
          blockedShakeId=${o}
          blockedShakeTarget=${l}
          blockedShakeLastTime=${u}
          blockedShakeQueuedTarget=${a}
        />
      </div>
      <div class="grid-item">
        <${A}
          id=${3}
          activeId=${n}
          operand=${s.value[3]}
          activeOperation=${i}
          allOperands=${s}
          currentTotal=${e}
          operationHistory=${c}
          blockedMessage=${r}
          blockedShakeId=${o}
          blockedShakeTarget=${l}
          blockedShakeLastTime=${u}
          blockedShakeQueuedTarget=${a}
        />
      </div>
      <div class="grid-item">
        <${A}
          id=${4}
          activeId=${n}
          operand=${s.value[4]}
          activeOperation=${i}
          allOperands=${s}
          currentTotal=${e}
          operationHistory=${c}
          blockedMessage=${r}
          blockedShakeId=${o}
          blockedShakeTarget=${l}
          blockedShakeLastTime=${u}
          blockedShakeQueuedTarget=${a}
        />
      </div>
      <div class="grid-item">
        <${A}
          id=${5}
          activeId=${n}
          operand=${s.value[5]}
          activeOperation=${i}
          allOperands=${s}
          currentTotal=${e}
          operationHistory=${c}
          blockedMessage=${r}
          blockedShakeId=${o}
          blockedShakeTarget=${l}
          blockedShakeLastTime=${u}
          blockedShakeQueuedTarget=${a}
        />
      </div>
    </div>
    <div class="undo-button ${c.value.length?"enabled":"disabled"}">
      <div
        onClick=${_=>{c.value.length&&pt({operationHistory:c,allOperands:s,activeOperation:i,activeId:n})}}
      >
        <svg xmlns="http://www.w3.org/2000/svg" class="undo-icon" viewBox="0 0 512 512">
          <path
            d="M212.333 224.333H12c-6.627 0-12-5.373-12-12V12C0 5.373 5.373 0 12 0h48c6.627 0 12 5.373 12 12v78.112C117.773 39.279 184.26 7.47 258.175 8.007c136.906.994 246.448 111.623 246.157 248.532C504.041 393.258 393.12 504 256.333 504c-64.089 0-122.496-24.313-166.51-64.215-5.099-4.622-5.334-12.554-.467-17.42l33.967-33.967c4.474-4.474 11.662-4.717 16.401-.525C170.76 415.336 211.58 432 256.333 432c97.268 0 176-78.716 176-176 0-97.267-78.716-176-176-176-58.496 0-110.28 28.476-142.274 72.333h98.274c6.627 0 12 5.373 12 12v48c0 6.627-5.373 12-12 12z"
          ></path>
        </svg>
      </div>
    </div>
  </div>`}lt(K`<${$t} />`,document.getElementById("app"));
