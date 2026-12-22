/* lecture d'une capture d'écran d'abonnement, entièrement dans le téléphone (l'image n'est envoyée nulle part) */
window.CAP=(()=>{
function parse(t){
  t=String(t||'').replace(/\r/g,'').replace(/[‐‑–—]/g,'-').replace(/[：﹕]/g,':').replace(/[“”«»"']/g,' ');
  t=t.replace(/h\s*t\s*t\s*p\s*(s?)\s*[:;]?\s*\/\s*\/\s*/gi,'http$1://').replace(/\bhttp(s?)\/\//gi,'http$1://').replace(/(https?:\/\/)\s*\n\s*/gi,'$1').replace(/(https?:\/\/[^\s\/]*-)\s*\n\s*([a-z0-9])/gi,'$1$2');
  const o={s:'',u:'',p:''},lines=t.split('\n').map(l=>l.replace(/[^\x20-\x7E\u00C0-\u017F]+/g,' ').replace(/\s+/g,' ').trim()).filter(Boolean);
  const cut=v=>String(v||'').replace(/^[\s:=>\-|.,;]+/,'').replace(/[\s.,;:)\]>|]+$/,'');
  const tok=v=>cut(String(v||'').split(/\s+/)[0]);
  const urlIn=v=>{const x=String(v||'').replace(/\s*([:./])\s*/g,'$1').match(/(https?:\/\/[^\s/?#]+(?:\/[^\s?#]*)?|(?:\d{1,3}\.){3}\d{1,3}(?::\d+)?|[a-z0-9-]+(?:\.[a-z0-9-]+)*\.[a-z]{2,}(?::\d+)?)/i);return x&&(/^https?:/i.test(x[1])||/[0-9]$|:\d+$|\.[a-z]{2,}$/.test(x[1]))?cut(x[1]):''};
  const L={s:/^(?:[^a-z0-9]*|(?:\S{1,3}\s+){1,2}[^a-z0-9]*)(url du serveur|adresse du serveur|server url|portal url|url|lien|link|server|serveur|host(?:name)?|h[oô]te|domain[e]?|dns|portal|portail|xtream(?: codes?)?|adresse)\b\s*(?:[^:=\n]{0,30}?)?[:=\-]?\s*(.*)$/i,
    u:/^(?:[^a-z0-9]*|(?:\S{1,3}\s+){1,2}[^a-z0-9]*)(nom d.?utilisateur|user ?name|utilisateur|identifiant|login|user|compte|id)\b\s*[:=\-]?\s*(.*)$/i,
    p:/^(?:[^a-z0-9]*|(?:\S{1,3}\s+){1,2}[^a-z0-9]*)(mot de passe|mot-de-passe|pass ?word|passwd|mdp|pwd|pass|code)\b\s*[:=\-]?\s*(.*)$/i,
    port:/^(?:[^a-z0-9]*)port\b\s*[:=\-]?\s*(\d{2,5})/i};
  const AU=[],AP=[],cln=v=>String(v||'').replace(/^[\s:\/]+|\/+$/g,'').replace(/[^A-Za-z0-9._@+\-!$*#%~\/]/g,''),no=v=>cln(v).replace(/\//g,''),fix7=v=>cln(v).replace(/\/7|7\/|\//g,'7');
  let port='';
  for(let i=0;i<lines.length;i++){const ln=lines[i],nx=lines[i+1]||'';let m;
    if(/username=|get\.php|player_api/i.test(ln))continue;
    if((m=ln.match(L.port))){port=port||m[1];continue}
    if((m=ln.match(L.p))){const v=tok(m[2])||tok(nx);if(v)AP.push(v);if(!o.p)o.p=v;continue}
    if((m=ln.match(L.u))&&!/^id\b.*(tv|télé|appareil|device|mac)/i.test(ln)){const v=tok(m[2])||tok(nx);if(v)AU.push(v);if(!o.u)o.u=v;continue}
    if(!o.s&&(m=ln.match(L.s))){o.s=urlIn(m[2])||urlIn(nx);continue}}
  const tj=t.replace(/\s+/g,''),uq=tj.match(/username=([^&\s]+)/i),pq=tj.match(/password=([^&\s]+)/i);let sq=null;{const gi=tj.search(/\/(get|player_api|xmltv)\.php/i);if(gi>0){const st=tj.toLowerCase().lastIndexOf('http',gi);if(st>=0){const hm=tj.slice(st,gi).match(/^(https?:\/\/[^\/?#]+)/i);if(hm)sq=[0,hm[1]]}}}
  const lk=v=>{try{v=decodeURIComponent(v)}catch(e){}return String(v).replace(/[^A-Za-z0-9._~@+\-!$\/]/g,'')};
  if(uq&&!o.u)o.u=lk(uq[1]);if(pq&&!o.p)o.p=lk(pq[1]);
  /* le message répète souvent l'identifiant et le mot de passe : la lecture la plus fréquente gagne, les autres servent d'essais */
  const vote=(A,v)=>{const l=A.map(fix7).filter(x=>x.length>1),w=[];if(v)l.push(no(v));A.forEach(x=>w.push(no(x)));if(v)w.push(fix7(v));const n=x=>l.filter(y=>y===x).length;return [...new Set([...new Set(l)].sort((a,b)=>n(b)-n(a)||l.indexOf(a)-l.indexOf(b)).concat(w))].filter(x=>x.length>1)};
  const VU=vote(AU,uq&&lk(uq[1])),VP=vote(AP,pq&&lk(pq[1]));if(VU[0])o.u=VU[0];if(VP[0])o.p=VP[0];
  o.ru=AU.map(v=>({v:fix7(v),w:1})).concat(uq?[{v:no(lk(uq[1])),w:.9}]:[]);o.rp=AP.map(v=>({v:fix7(v),w:1})).concat(pq?[{v:no(lk(pq[1])),w:.9}]:[]);
  o.alt=[];for(const u of VU.slice(0,3))for(const p of VP.slice(0,3))if(!(u===o.u&&p===o.p))o.alt.push([u,p]);
  if(!o.s){const a=t.match(/https?:\/\/[^\s"'<>]+/i);if(a)o.s=a[0]}
  if(o.s){o.s=o.s.replace(/\s+/g,'').replace(/[?#].*$/,'').replace(/\/(get|player_api|xmltv|panel_api)\.php$/i,'').replace(/\/+$/,'');if(!/^https?:\/\//i.test(o.s))o.s='http://'+o.s;if(port&&!/:\d+$/.test(o.s.replace(/^https?:\/\//,'')))o.s+=':'+port}
  const san=v=>cut(v).replace(/\s+/g,'').replace(/[^A-Za-z0-9._@+\-!$*#%~]/g,'');o.u=san(o.u);o.p=san(o.p);
  if(o.u.length<2)o.u='';if(o.p.length<2)o.p='';
  return o}
function hostAlts(s){const m=String(s).match(/^(https?:\/\/)([^:/]+)(.*)$/);if(!m)return [];const H=m[2],out=new Set(),sw={g:'q',q:'g',l:'i',i:'l',o:'0','0':'o',rn:'m',m:'rn'};
  for(const [a,b] of Object.entries(sw)){let i=H.indexOf(a);while(i>=0&&out.size<8){out.add(m[1]+H.slice(0,i)+b+H.slice(i+a.length)+m[3]);i=H.indexOf(a,i+1)}}return [...out].slice(0,6)}
function variants(u,p){const S=new Set(),out=[],add=(a,b)=>{const k=a+'\n'+b;if(a&&b&&!S.has(k)&&!(a===u&&b===p)){S.add(k);out.push([a,b])}};
  const G=[[/O/g,'0'],[/0/g,'O'],[/[Il]/g,'1'],[/1/g,'I'],[/1/g,'l'],[/S/g,'5'],[/5/g,'S'],[/B/g,'8'],[/8/g,'B'],[/Z/g,'2'],[/2/g,'Z']];
  G.forEach(([r,c])=>{add(u,p.replace(r,c));add(u.replace(r,c),p)});return out.slice(0,6)}
async function prep(f){const im=await createImageBitmap(f),k=Math.min(3,Math.max(1,1800/Math.max(im.width,1))),w=Math.round(im.width*k),h=Math.round(im.height*k),c=document.createElement('canvas');c.width=w;c.height=h;const x=c.getContext('2d');x.imageSmoothingQuality='high';x.drawImage(im,0,0,w,h);
  const d=x.getImageData(0,0,w,h),a=d.data;let sum=0;for(let i=0;i<a.length;i+=4){const g=.299*a[i]+.587*a[i+1]+.114*a[i+2];a[i]=a[i+1]=a[i+2]=g;sum+=g}const inv=sum/(a.length/4)<120;
  for(let i=0;i<a.length;i+=4){let g=a[i];if(inv)g=255-g;g=Math.max(0,Math.min(255,(g-128)*1.6+128));a[i]=a[i+1]=a[i+2]=g}x.putImageData(d,0,0);return c}

const load=()=>window.Tesseract?Promise.resolve():new Promise((ok,ko)=>{const s=document.createElement('script');s.src='https://cdn.jsdelivr.net/npm/tesseract.js@5.1.1/dist/tesseract.min.js';s.onload=ok;s.onerror=ko;document.head.appendChild(s)});
async function read(f,say){await load();let src=f;try{src=await prep(f)}catch(x){}
  const r=await Tesseract.recognize(src,'eng+fra',{logger:m=>{if(m.status==='recognizing text')say(Math.round(m.progress*100))}});let o=parse(r.data.text);
  if(!(o.s&&o.u&&o.p)&&src!==f){const r2=await Tesseract.recognize(f,'eng+fra'),o2=parse(r2.data.text);o={s:o.s||o2.s,u:o.u||o2.u,p:o.p||o2.p}}
  return o}
return {parse,read,variants,hostAlts}})();
