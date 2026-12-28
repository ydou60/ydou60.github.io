/* Luva Player Windows : lecture de tous les formats, avance/recul, pistes audio et sous-titres */
(function(){if(!window.LuvaCoque)return;var C=window.LuvaCoque,v=document.getElementById('vid'),P=HTMLMediaElement.prototype,CT=Object.getOwnPropertyDescriptor(P,'currentTime'),DU=Object.getOwnPropertyDescriptor(P,'duration'),S={on:0},n=0,tm=0,stT=0,wT=0,wM=0;
var T={},wS=0;var M={};try{M=JSON.parse(localStorage.getItem('luva.pcm')||'{}')}catch(e){}function mk(u){return u.replace(/\.(m3u8|ts)(\?.*)?$/i,'')}function mark(u,k){M[mk(u)]=k;var a=Object.keys(M);if(a.length>3000)delete M[a[0]];try{localStorage.setItem('luva.pcm',JSON.stringify(M))}catch(e){}}
Object.defineProperty(v,'currentTime',{configurable:true,get:function(){return S.on?S.off+CT.get.call(v):CT.get.call(v)},set:function(t){if(!S.on)return CT.set.call(v,t);if(S.live)return;t=Math.max(0,Math.min(t,(S.dur||t+1)-1));S.off=t-CT.get.call(v);clearTimeout(tm);tm=setTimeout(function(){go(t)},180)}});
Object.defineProperty(v,'duration',{configurable:true,get:function(){return S.on?(S.live?Infinity:S.dur||NaN):DU.get.call(v)}});
function url(u,o){var q=new URLSearchParams({u:u,n:++n});for(var k in o)if(o[k]!=null&&o[k]!=='')q.set(k,o[k]);return 'luva://app/__v?'+q}
function go(t){var r=v.playbackRate;S.off=t;S.fr=0;v.src=url(S.u,{ss:t||'',a:S.a,s:S.s,x:S.x?1:'',h:S.h?1:'',live:S.live?1:''});v.playbackRate=r;var p=v.play();if(p)p.catch(function(){});cues()}
/* sous-titres : le fichier se remplit pendant la lecture */
function ts(x){var a=x.split(':').map(Number);return a.length===3?a[0]*3600+a[1]*60+a[2]:a[0]*60+a[1]}
function cues(){clearInterval(stT);S.cu=[];var b=document.getElementById('psub');if(b)b.innerHTML='';if(S.s==null)return;var id=n,k=0,last='';stT=setInterval(function(){if(!S.on||S.s==null||id!==n){clearInterval(stT);return}
  if(k++%8===0)fetch('/__st').then(function(r){return r.text()}).then(function(t){if(id!==n)return;var o=[];t.split(/\r?\n\r?\n/).forEach(function(g){var m=g.match(/([\d:.]+) --> ([\d:.]+)[^\n]*\n([\s\S]+)/);if(m)o.push([ts(m[1]),ts(m[2]),m[3].replace(/<[^>]+>|\{[^}]*\}/g,'').trim()])});S.cu=o}).catch(function(){});
  var c=CT.get.call(v),x=S.cu.filter(function(q){return q[0]<=c&&c<q[1]}).map(function(q){return q[2]}).join('\n');if(x!==last){last=x;b.textContent='';if(x)x.split('\n').forEach(function(l,i){if(i)b.appendChild(document.createElement('br'));b.appendChild(document.createTextNode(l))})}},250)}
function off(){clearTimeout(tm);clearTimeout(wS);clearInterval(stT);clearTimeout(wT);if(S.on||S.pr)C.stop('film');S={on:0}}
var FR=/^(fr|fre|fra)$/i;
function decode(k){return {h264:1,hevc:MediaSource.isTypeSupported('video/mp4; codecs="hvc1.1.6.L120.B0"'),av1:1,vp9:1}[k]}
function veille(x){x.addEventListener('playing',function(){C.veille(true)});['pause','ended','emptied'].forEach(function(k){x.addEventListener(k,function(){C.veille(false)})})}veille(v);
/* fin trop tôt = coupure réseau : on repart au même endroit. Image refusée par la carte graphique : on convertit. */
v.addEventListener('ended',function(e){if(!S.on)return;var t=S.off+CT.get.call(v);if(S.live||S.dur&&t<S.dur-25){e.stopImmediatePropagation();var z=Date.now();S.cp=(S.cp||[]).filter(function(q){return z-q<60000});if(S.cp.length<4){S.cp.push(z);setTimeout(function(){if(S.on)go(S.live?0:t)},1200)}else S.ko()}});
v.addEventListener('error',function(e){if(!S.on)return;e.stopImmediatePropagation();if(!v.getAttribute('src'))return;if(!S.x){S.x=1;if(S.live)mark(S.u,'x');go(S.live?0:S.off+CT.get.call(v))}else S.ko()});
v.addEventListener('playing',function(){clearTimeout(wT);var o=S;wT=setTimeout(function(){if(o!==S||v.paused||!S.live)return;var a=v.webkitAudioDecodedByteCount,f=v.webkitDecodedFrameCount;
  if(!S.on){if((!a||!f)&&!M[mk(S.u)]){mark(S.u,'f');S.re()}}else if(!f&&!S.x){S.x=1;mark(S.u,'x');go(0)}},4000);
  if(S.on&&!S.live)setTimeout(function(){if(o===S&&S.on&&!v.paused&&!v.webkitDecodedFrameCount&&S.v&&!S.x){S.x=1;go(S.off+CT.get.call(v))}},3500)});
window.LuvaPC={
 play:function(u,PL,ko,re){var st=PL.st||0;off();S={on:0,u:u,live:PL.live,ko:ko,re:re,ex:0};var o=S;if(PL.live){var m=M[mk(u)]||T[mk(u)];if(!m){clearTimeout(wS);wS=setTimeout(function(){if(o===S&&!S.on&&!S.ex&&!v.paused&&CT.get.call(v)<.5)S.re2()},8000);S.re2=function(){T[mk(u)]='f';S.ex=1;re()};return false}S.on=1;S.x=m==='x';S.h=1;S.h=0;S.v=1;go(0);return true}
  if(!/^https?:/i.test(u))return false;PL.st=0;S.pr=1;C.moteur().then(function(k){var m=document.getElementById('pmsg');if(!k&&o===S&&S.pr&&m)m.textContent='Première utilisation : je prépare le lecteur de films, encore une petite minute…'});C.sonder(u).then(function(r){if(o!==S)return;S.pr=0;if(!r||r.e||!r.v&&!r.a.length){S.why=r&&r.e;ko();return}
   S.r=r;S.v=r.v;var a=r.a.filter(function(q){return FR.test(q.l)||/fran[cç]ais|\bvf|french/i.test(q.t)})[0]||r.a.filter(function(q){return q.def})[0]||r.a[0];S.a=a?a.i:null;
   if(/mp4|mov/.test(r.c)&&r.v==='h264'&&!r.dix&&r.a.length<2&&(!a||/^(aac|mp3)$/.test(a.k))&&!r.s.length){PL.st=st;v.src=u;var p=v.play();if(p)p.catch(function(){});return}
   S.on=1;S.dur=r.d;S.h=r.v==='hevc';S.x=r.v&&(!decode(r.v)||r.v==='h264'&&r.dix)?1:0;go(st)});return true},
 stop:off,
 /* chaîne qui refuse de démarrer : on essaie le moteur complet avant d'abandonner */
 fail:function(){if(!S.live||S.on||S.ex)return false;T[mk(S.u)]='f';S.ex=1;S.re();return true},
 tracks:function(){var r=S.on&&S.r;if(!r)return null;var L=function(t,j){var k={fr:'Français',fre:'Français',fra:'Français',en:'Anglais',eng:'Anglais',ar:'Arabe',ara:'Arabe',es:'Espagnol',spa:'Espagnol',de:'Allemand',ger:'Allemand',deu:'Allemand',it:'Italien',ita:'Italien',pt:'Portugais',por:'Portugais',tr:'Turc',tur:'Turc',ja:'Japonais',jpn:'Japonais',ko:'Coréen',kor:'Coréen',ru:'Russe',rus:'Russe',zh:'Chinois',chi:'Chinois',zho:'Chinois'}[t.l.toLowerCase()];return (k||t.t||'Piste '+(j+1))+(k&&t.t&&t.t.toLowerCase().indexOf(k.toLowerCase())<0?' · '+t.t.slice(0,30):'')};return {au:r.a.map(function(t,j){return {id:t.i,name:L(t,j),on:t.i===S.a}}),su:r.s.map(function(t,j){return {id:t.i,name:L(t,j),on:t.i===S.s}})}},
 pick:function(k,i){if(!S.on||!S.r)return;var t=S.off+CT.get.call(v);if(k==='au'){if(S.a===i)return;S.a=i}else{i=i<0?null:i;if((S.s==null?null:S.s)===i)return;S.s=i}go(t)},
 mini:function(x,u,re){if(!x._pc){x._pc=1;veille(x)}clearTimeout(wM);var m=M[mk(u)]||T[mk(u)];if(m){x.src=url(u,{k:'mini',live:1,x:m==='x'?1:''});var p=x.play();if(p)p.catch(function(){});return true}
  wM=setTimeout(function(){if(!x.isConnected||x.paused)return;if(x.currentTime<.5){T[mk(u)]='f';re()}else if(!x.webkitAudioDecodedByteCount||!x.webkitDecodedFrameCount){mark(u,'f');re()}},5000);return false},
 miniKo:function(u){if(M[mk(u)]||T[mk(u)])return false;T[mk(u)]='f';return true},
 miniStop:function(){clearTimeout(wM);C.stop('mini')},
 etat:function(){return {on:S.on,x:S.x,off:S.off,why:S.why}}};
C.neuf(function(){var d=document.createElement('button');d.className='pri';d.style.cssText='position:fixed;right:22px;bottom:22px;z-index:45;margin:0';d.textContent='Mise à jour prête : relancer';d.onclick=function(){C.redemarrer()};var t=setInterval(function(){var p=document.getElementById('player');if(p.hidden){if(!d.isConnected)document.body.appendChild(d)}else d.remove()},1000)});
addEventListener('load',function(){setTimeout(function(){if(document.querySelector('#main')&&document.querySelector('#main').children.length)C.pret()},5000)});
})();
