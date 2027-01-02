{
const VER={v:7,name:'1.6'};
// ===== أدوات =====
const $=s=>document.querySelector(s),app=$('#app');
const esc=s=>String(s).replace(/[&<>"']/g,c=>({'&':'&amp;','<':'&lt;','>':'&gt;','"':'&quot;',"'":'&#39;'}[c]));
const load=(k,d)=>{try{return JSON.parse(localStorage.getItem(k))??d}catch(e){return d}};
const save=(k,v)=>{try{localStorage.setItem(k,JSON.stringify(v))}catch(e){}};
const shuffle=a=>{a=a.slice();for(let i=a.length-1;i>0;i--){const j=Math.random()*(i+1)|0;[a[i],a[j]]=[a[j],a[i]]}return a};
const col=i=>i===0?'var(--t0)':'var(--t1)';
const still=matchMedia('(prefers-reduced-motion:reduce)').matches;

// ===== قصاصات وألعاب نارية =====
const cv=$('#fx'),cx=cv.getContext('2d');let ps=[],raf=0;
function burst(n,colors,x=.5,y=.55,p=1){if(still)return;cv.width=innerWidth;cv.height=innerHeight;const u=Math.min(innerWidth,innerHeight)/60;
 for(let i=0;i<n;i++){const a=Math.random()*6.283,s=(.3+Math.random())*u*p;ps.push({x:x*cv.width,y:y*cv.height,vx:Math.cos(a)*s,vy:Math.sin(a)*s-u*.5*p,r:u*(.3+Math.random()*.45),c:colors[i%colors.length],a:Math.random()*6,l:90+Math.random()*50})}
 if(!raf)raf=requestAnimationFrame(step)}
function step(){cx.clearRect(0,0,cv.width,cv.height);const g=Math.min(cv.width,cv.height)/3200;
 ps=ps.filter(p=>p.l-->0&&p.y<cv.height+30);for(const p of ps){p.x+=p.vx;p.y+=p.vy;p.vx*=.98;p.vy=p.vy*.98+g*1.6;p.a+=.15;cx.save();cx.globalAlpha=Math.min(1,p.l/25);cx.translate(p.x,p.y);cx.rotate(p.a);cx.fillStyle=p.c;cx.fillRect(-p.r/2,-p.r,p.r,p.r*1.7*Math.abs(Math.cos(p.a)));cx.restore()}
 raf=ps.length?requestAnimationFrame(step):0;if(!raf)cx.clearRect(0,0,cv.width,cv.height)}
const COL=[['#2fc0ff','الأزرق'],['#ff8a3d','البرتقالي'],['#ff6470','الأحمر'],['#3fd47f','الأخضر'],['#ffe14d','الأصفر'],['#b993ff','البنفسجي'],['#ff93d0','الوردي'],['#2fe0c8','الفيروزي'],['#f2f2f2','الأبيض'],['#c7a17a','البني']];
const HEX=['#2fc0ff','#ff8a3d'],PARTY=['#ffc93c','#fff','#2fc0ff','#ff8a3d','#38d27a'];
const paint=()=>[0,1].forEach(i=>{HEX[i]=PARTY[i+2]=COL[S.cols[i]][0];document.documentElement.style.setProperty('--t'+i,HEX[i])});

// ===== المشاهد =====
const sc=$('#scene');let scT,scCb;
function scene(html,ms,cb){endScene();sc.innerHTML=html;sc.className='on';scCb=cb;scT=setTimeout(endScene,still?Math.min(ms,900):ms)}
function endScene(){clearTimeout(scT);sc.className='';sc.innerHTML='';const f=scCb;scCb=null;if(f)f()}
sc.onclick=endScene;
const GN={sj:'سين جيم',alf:'ألف بائية',wlk:'ولا كلمة'};
const startScene=cb=>{setTimeout(()=>burst(90,PARTY,.5,.5,1.3),500);scene(`<div class="half h0">${esc(S.teams[0])}</div><div class="half h1">${esc(S.teams[1])}</div><div class="vs">ضد</div><div class="ttl">${GN[S.game]}</div>`,2700,cb)};
const turnScene=()=>{scene(`<div class="band" style="--c:${col(S.turn)}">دور ${esc(S.teams[S.turn])}</div>`,1250)};
const winScene=(w,p,cb)=>{burst(130,[HEX[w],'#fff','#ffc93c'],.5,.5,1.5);setTimeout(()=>{burst(60,PARTY,.15,.35);burst(60,PARTY,.85,.35)},450);
 scene(`<div class="rays" style="--c:${col(w)}"></div><div class="win"><svg class="ck" viewBox="0 0 100 80"><path d="M12 42 38 66 88 14"/></svg><div class="pts">+${p}</div><div class="nm">${esc(S.teams[w])}</div></div>`,2100,cb)};
const noneScene=cb=>{scene('<div class="nope"><span>محد جاوب</span></div>',1000,cb)};

// ===== التحديثات =====
// بالتطبيق: Yamaa جسر الأندرويد. بالموقع: نقارن مع version.json
const native=window.Yamaa,onWeb=location.hostname.endsWith('github.io');let upd=null,upMsg='';
window.onUpdate=u=>{upMsg={none:'عندك آخر نسخة',error:'ما قدرنا نحدّث، تأكد من النت',allow:'اسمح بالتركيب من الإعدادات، وارجع اضغط نزّل'}[u.kind]||'';if(!upMsg){upd=u;}if(S?.screen==='home')render()};
async function webCheck(manual){try{const m=await (await fetch('version.json?t='+Date.now(),{cache:'no-store'})).json();if(m.v>VER.v){await (await navigator.serviceWorker?.getRegistration())?.update();onUpdate({kind:'site',name:m.name,notes:m.notes})}else if(manual)onUpdate({kind:'none'})}catch(e){if(manual)onUpdate({kind:'error'})}}
if(onWeb){navigator.serviceWorker?.register('sw.js').catch(()=>{});document.addEventListener('visibilitychange',()=>document.hidden||webCheck())}
const updBar=()=>upd?`<div class="upd"><div><b>تحديث جديد ${esc(upd.name)}</b><span>${esc(upd.notes||'')}</span></div><button class="gold" data-a="update">${upd.kind==='apk'?'نزّل':'حدّث'}</button></div>`:'';
// ===== الحالة =====
let S;
const fresh=()=>({screen:'home',game:'sj',teams:['الفريق الأزرق','الفريق البرتقالي'],cols:[0,1],qs:{},secs:{sj:60,alf:20,wlk:60},picks:[[],[]],score:[0,0],turn:0,life:null,board:{},q:null,alf:null});
const hot=window.claude?.hot;
function snap(){save('ymh-state',S);try{hot?.snapshot(()=>S)}catch(e){}}
const other=i=>1-i;
const used={sj:new Set(load('sj-used',[])),alf:new Set(load('alf-used',[])),wlk:new Set(load('wlk-used',[]))};
const saveUsed=k=>save(k+'-used',[...used[k]]);

// ===== ولا كلمة: الكلمات والأرقام السرية =====
const WK=['general','arabic','foreign','movies','series','things','grocery','scenes','jobs'],WI={general:'🎭',arabic:'🐫',foreign:'🌍',movies:'🎬',series:'📺',things:'📦',grocery:'🛒',scenes:'🤣',jobs:'🧑‍🔧'};
const W={};WK.forEach(k=>W[k]=WORDS[k].t.map(s=>s.split('|')));
const VALS=[200,400,600],TIER={200:[0,1],400:[2,3],600:[4]};
const decode=c=>{c=+c;const k=WK[Math.floor(c/1000)-1],ti=Math.floor(c/100)%10-1,w=k&&W[k][ti]&&W[k][ti][c%100];return w?{k,ti,w}:null};
function pickWord(k,v,except){k=bare(k);const ci=WK.indexOf(k),all=[];TIER[v].forEach(ti=>W[k][ti].forEach((_,i)=>all.push((ci+1)*1000+(ti+1)*100+i)));
 let p=all.filter(c=>!used.wlk.has(c)&&c!==except);if(!p.length){all.forEach(c=>used.wlk.delete(c));p=all.filter(c=>c!==except)}
 const c=p[Math.random()*p.length|0];used.wlk.add(c);saveUsed('wlk');return c}

// ===== سين جيم: الأسئلة =====
// فئات الصور تحتاج نت، وفئات البوستر تحتاج مفتاح TMDB مجاني يحطه صاحب الجهاز
const NET=window.Yamaa||/github\.io$/.test(location.hostname)||location.protocol==='file:';let tmdb=load('tmdb-key','');
{const mk=(ks,t,asks,own)=>{const seen=new Set(),q={2:[],4:[],6:[]},all=[];for(const l of[2,4,6])for(const k of ks)for(const x of SJ[k].q[l]){const m=/^T:[a-z]+:(.+)$/.exec(x[4]||'');if(!m||/[\u0600-\u06ff]/.test(m[1])||seen.has(m[1]))continue;seen.add(m[1]);all.push([l,m[1]])}
 all.forEach(([l,a],i)=>{const g='T'+t,ref='t:'+t+':'+a,c=i%5,z=all[(i*7+3)%all.length][1];q[l].push(c===1||c===3?['اختاروا الاسم الصح',a,g,'P:full',ref,'','w']:c===2?[`هذا ${i%2||z===a?a:z}، صح ولا خطأ؟`,i%2||z===a?'صح':'خطأ','TF','P:full',ref,i%2||z===a?'':'هذا '+a,'t']:[asks[i%asks.length],a,g,'P:full',ref,'','p'+i%asks.length])});
 for(const l of[2,4,6])for(const x of q[l])if(x[6]==='w')x[2]=shuffle(all.filter(o=>o[1]!==x[1])).slice(0,3).map(o=>o[1]);return q};
SJ['#movie']={n:'بوستر فيلم',i:'🎟️',q:mk(['plot','cast','movies'],'movie',['شنو هالفيلم؟','معلق على باب السينما، أي فيلم؟','بوستر أي فيلم؟'])};SJ['#tv']={n:'بوستر مسلسل',i:'📡',q:mk(['serplot','series'],'tv',['شنو هالمسلسل؟','بتسهرون على أي مسلسل؟'])};SJ['#anime']={n:'بوستر أنمي',i:'🎌',q:mk(['anime'],'an',['شنو هالأنمي؟','غلاف أي أنمي؟'])};SJ['#toon']={n:'بوستر كرتون',i:'🧚',q:mk(['toons'],'multi',['شنو هالكرتون؟','الياهل يبي هالكرتون، شنو اسمه؟'])}}
const isP=x=>x?.[3]?.[0]==='P';
const sjKeys=()=>[...Object.keys(SJ).filter(k=>k[0]==='#'?tmdb&&NET:NET||!['guess','zoom','pixel','places','carpic'].includes(k)).sort((a,b)=>(b[0]==='#')-(a[0]==='#')),...WK.map(k=>'@'+k)];
const isW=k=>S.game==='wlk'||k?.[0]==='@',bare=k=>k.replace('@','');
const cat=k=>S.game==='sj'&&!isW(k)?SJ[k]:{n:(k[0]==='@'?'ولا كلمة: ':'')+WORDS[bare(k)].name,i:WI[bare(k)]};
const qW=()=>S.screen==='q'&&S.q&&isW(S.q.k);
const hash=s=>{let h=5381;for(const c of s)h=(h*33^c.codePointAt(0))>>>0;return h.toString(36)};
// كل سؤال له نوع (x[6]). نختار النوع الأقل تكرار باللعبة، وبعدين سؤال من هالنوع، وما نعيد نفس الجواب
const AUTO=/^(o|t|w|w1|wsea|wnb|y|n|lie|true1|cmp|pat|mk)$/;
function pickQ(k,v){const l=v/100,all=SJ[k].q[l].map((x,i)=>({x,i,id:k+hash(x[0]+(x[3]||'')+(isP(x)?x[4]:'')+(Array.isArray(x[2])&&AUTO.test(x[6])?x[1]+x[2]:''))}));
 let p=all.filter(o=>!used.sj.has(o.id));if(!p.length){all.forEach(o=>used.sj.delete(o.id));p=all}
 const M=S.fm=S.fm||{k:{},g:{},a:[],last:''},C=M.k[k]=M.k[k]||{},key=x=>/^[bp]/.test(x[6])?x[6]:x[6],fam=x=>/^b/.test(x[6])?'b':x[6],fresh=p.filter(o=>o.x[2]==='TF'||!M.a.includes(o.x[1]));if(fresh.length)p=fresh;
 const by={};for(const o of p)(by[key(o.x)]=by[key(o.x)]||[]).push(o);
 const cost=f=>{const x=by[f][0].x,g=fam(x);return (C[f]||0)*100+(C['~'+g]||0)*9+(M.g[g]||0)*(g==='b'||g[0]==='q'?.4:1.5)+(M.last===g?12:0)+Math.random()*7-Math.min(4,by[f].length/8)};
 const fs=Object.keys(by).map(f=>[cost(f),f]).sort((a,b)=>a[0]-b[0]),f=fs[0][1],c=by[f],o=c[Math.random()*c.length|0],g=fam(o.x);
 C[f]=(C[f]||0)+1;C['~'+g]=(C['~'+g]||0)+1;M.g[g]=(M.g[g]||0)+1;M.last=g;if(o.x[2]!=='TF')M.a.push(o.x[1]);
 used.sj.add(o.id);saveUsed('sj');const q={l,i:o.i};if(AUTO.test(o.x[6]))q.opts=options({k,...q});return q}
const qOf=q=>SJ[q.k].q[q.l][q.i];
function options(q){const x=qOf(q),a=x[1];if(x[2]==='TF')return['صح','خطأ'];if(typeof x[2]==='string'&&x[2].startsWith('AB:'))return x[2].slice(3).split('|');if(Array.isArray(x[2]))return shuffle([a,...x[2]]);
 const pool=ls=>[...new Set(ls.flatMap(l=>SJ[q.k].q[l]).filter(y=>y[2]===x[2]&&y[1]!==a).map(y=>y[1]))];
 let w=shuffle(pool([q.l]));if(w.length<3)w=[...w,...shuffle(pool([2,4,6]).filter(y=>!w.includes(y)))];
 if(w.length<3)w=[...w,...shuffle([...new Set([2,4,6].flatMap(l=>SJ[q.k].q[l]).map(y=>y[1]))].filter(y=>y!==a&&!w.includes(y)))];
 return shuffle([a,...w.slice(0,3)])}
const firsts=a=>a.split(/\s+/).map(w=>{const b=/^(ال|ٱل|لل)/.test(w)&&w.length>3&&!/[\u064b-\u065f\u06e1]/.test(w);const m=(b?w.slice(2):w).match(/^[^\p{L}\p{N}]*[\p{L}\p{N}]\p{M}*/u);return (b?'الـ':'')+(m?m[0]:w[0])+'...'}).join('  ');
const media=m=>{if(!m)return'';if(m[0]==='f'){return `<div class="md">${flagDiv(m)}</div>`}
 if(m[0]==='P')return `<div class="md ph wait"><canvas class="cvs"></canvas><span class="ld"></span></div>`;if(m[0]==='m')return `<div class="md"><svg viewBox="0 0 200 150" role="img" aria-label="خريطة"><path d="${MAPS[m.slice(2)]}"/></svg></div>`;return''};

// ===== صور الأجوبة: أعلام من عندنا، وصور حرة من ويكيميديا =====
const FLAG=Object.fromEntries([2,4,6].flatMap(l=>SJ.flags.q[l]).map(x=>[x[1],x[3]]));
const picC=load('pic-cache',{}),picP={};
const tm=async p=>{const v4=tmdb.length>40;const r=await fetch('https://api.themoviedb.org/3/'+p+(v4?'':(p.includes('?')?'&':'?')+'api_key='+encodeURIComponent(tmdb)),v4?{headers:{Authorization:'Bearer '+tmdb}}:{});if(!r.ok)throw r.status;return r.json()};
const nrm=x=>(x||'').toLowerCase().replace(/[أإآ]/g,'ا').replace(/ة/g,'ه').replace(/[^\p{L}\p{N}]+/gu,' ').trim();
async function poster(ref){const [kind,t,...n]=ref.split(':'),name=n.join(':').replace(/ \(\d{4}\)/,''),q=nrm(name),T=t==='an'?'tv':t; // t: بدون كتابة للسؤال، T: البوستر العادي مع الجواب
 let f=(await tm(`search/${T}?query=${encodeURIComponent(name)}`)).results.filter(x=>x.media_type!=='person').sort((a,b)=>(b.vote_count||0)-(a.vote_count||0));
 if(t==='an')f=[...f.filter(x=>x.original_language==='ja'),...f.filter(x=>x.original_language!=='ja')];
 const N=x=>[x.title,x.name,x.original_title,x.original_name].map(nrm),hit=f.find(x=>N(x).includes(q))||f.find(x=>N(x).some(y=>y&&y.includes(q)))||(/[\u0600-\u06ff]/.test(name)?null:f[0]);if(!hit)return'';
 if(kind==='T')return hit.poster_path?'https://image.tmdb.org/t/p/w500'+hit.poster_path:'';
 const im=await tm(`${hit.media_type||T}/${hit.id}/images?include_image_language=null`);const p=im.posters[0]||im.backdrops[0];return p?'https://image.tmdb.org/t/p/w780'+p.file_path:''}
const IMG={};
function photo(ref,big){const id=ref+(big?'+':'');return IMG[id]=IMG[id]||(ref[0]==='t'?poster(ref):wiki(ref,big)).then(u=>u?new Promise((ok,no)=>{const i=new Image();i.onload=()=>ok(i);i.onerror=no;i.src=u}):Promise.reject()).then(i=>{IMG[id].img=i;return i}).catch(e=>{delete IMG[id];throw e})}
const bigOf=x=>/^P:z/.test(x[3]);
function drawPhoto(){const c=$('.cvs');if(!c||!S.q)return;const q=S.q,x=qOf(q),im=IMG[x[4]+(bigOf(x)?'+':'')]?.img,b=c.parentElement;if(!im)return;b.classList.remove('wait');
 const D=Math.min(devicePixelRatio||1,2),W=b.clientWidth,H=b.clientHeight,md=q.show?'full':x[3].slice(2),iw=im.naturalWidth,ih=im.naturalHeight,z=md[0]==='z'?{2:3,4:4.2,6:5.5}[md[1]]:1,sw=z>1?Math.min(iw,ih)*1.35/z:iw,sh=z>1?sw/1.35:ih,k=Math.min(W/sw,H/sh),w=Math.max(1,sw*k|0),h=Math.max(1,sh*k|0);
 c.width=w*D;c.height=h*D;c.style.width=w+'px';c.style.height=h+'px';const g=c.getContext('2d');
 if(md[0]==='p'){const t=q.steal?1:1-q.left/q.max,n=Math.round({2:13,4:10,6:8}[md[2]]*(1+2.6*t)),o=document.createElement('canvas');o.width=n;o.height=Math.max(1,Math.round(n*h/w));o.getContext('2d').drawImage(im,0,0,o.width,o.height);g.imageSmoothingEnabled=false;g.drawImage(o,0,0,c.width,c.height)}
 else g.drawImage(im,(iw-sw)/2,(ih-sh)/2,sw,sh,0,0,c.width,c.height)}
function startPhoto(q){const x=qOf(q);q.run=false;q.fail=false;photo(x[4],bigOf(x)).then(()=>{if(S.q===q&&S.screen==='q'&&!q.show){q.run=true;render()}},()=>{if(S.q===q&&S.screen==='q'){q.fail=true;render()}})}
function wiki(ref0,big){const ref=ref0+(big?'+':''),src=ref0;return wiki_(ref,src,big?1280:500)}
function wiki_(ref,src,size){if(picC[ref])return Promise.resolve(picC[ref]);if(picP[ref])return picP[ref];const [,l,...t]=src.split(':');
 return picP[ref]=fetch(`https://${l}.wikipedia.org/w/api.php?action=query&format=json&origin=*&prop=pageimages&piprop=thumbnail&pithumbsize=${size}&pilicense=free&redirects=1&titles=${encodeURIComponent([...new Set([t.join(':'),l==='ar'?t.join(':').replace(/^ال/,''):t.join(':')])].join('|'))}`).then(r=>r.json()).then(j=>{const m={};for(const a of[...(j.query.normalized||[]),...(j.query.redirects||[])])m[a.from]=a.to;let u='';for(let x of[t.join(':'),t.join(':').replace(/^ال/,'')]){for(let i=0;i<4&&m[x];i++)x=m[x];u=Object.values(j.query.pages).find(p=>p.title===x)?.thumbnail?.source;if(u)break}if(!u)return'';const k=Object.keys(picC);if(k.length>400)delete picC[k[0]];picC[ref]=u;save('pic-cache',picC);return u}).catch(()=>{delete picP[ref];return''})}
const flagOf=x=>x[4]?.[0]==='f'?x[4]:FLAG[x[1]]||'';
const strip=w=>w.replace(/\s*\(.*?\)/g,'').trim();
const picWord=w=>{w=strip(w);const n=w.replace(/^ال/,'');for(const v of[w,n,'ال'+n])if(PIC[v]!==undefined)return PIC[v]?'w:en:'+PIC[v]:'w:ar:'+v;return''};
const film=(t,n)=>tmdb&&NET&&n?`T:${t}:${n}`:'';
// الصورة اللي تطلع مع الجواب. الفئات الدينية ما نحط لها صور أشخاص أبد
function picOf(k,x){const p=x[4]||'';if(x[3]?.[0]==='f')return'';if(p)return p[0]==='T'&&!(tmdb&&NET)?'':p;
 return x[2]==='TF'||/^(islam|ayah|complete|proverbs|songs|math|truefalse|history|arabic|kids|kuwait)$/.test(k)?'':flagOf(x)}
const picAlf=x=>x.t==='ديني'?'':FLAG[x.a]||picWord(x.a);
const picWlk=(k,w)=>{k=bare(k);return k==='movies'?film('movie',w):k==='series'?film('tv',w):FLAG[w]||picWord(w)};
const picBox=(p,fb)=>p?`<div class="pic" ${p[0]!=='f'?`data-p="${esc(p)}" data-f="${fb||''}"`:''}>${p[0]==='f'?flagDiv(p):''}</div>`:'';
const anyPic=ref=>/^t:/i.test(ref)?(picC[ref]?Promise.resolve(picC[ref]):poster(ref).then(u=>{if(u){picC[ref]=u;save('pic-cache',picC)}return u})).catch(()=>''):wiki(ref);
const preload=ref=>{if(NET&&ref&&ref[0]!=='f')anyPic(ref).then(u=>{if(u)new Image().src=u})};
const flagDiv=m=>{const i=+m.slice(2);return `<div class="fl" role="img" aria-label="علم" style="background-position:${i%14/13*100}% ${(i/14|0)/13*100}%"></div>`};
function showPic(){const e=$('.pic[data-p]');if(!e)return;const ref=e.dataset.p,fb=e.dataset.f;e.removeAttribute('data-p');anyPic(ref).then(u=>{if(!e.isConnected)return;if(!u){if(fb)e.innerHTML=flagDiv(fb);else e.remove();fit();return}
 const im=new Image();im.alt='';im.onload=()=>{e.innerHTML='';e.append(im);const s=document.createElement('small');s.textContent=ref[0]==='T'?'TMDB':'ويكيميديا كومنز';e.append(s);fit()};im.onerror=()=>{if(fb)e.innerHTML=flagDiv(fb);else e.remove();fit()};im.src=u})}
// ===== الباركود =====
const WURL='https://halaskar92.github.io/yamaa/w.html#';
const enc=t=>btoa(String.fromCharCode(...new TextEncoder().encode(t).map(b=>b^90))).replace(/\+/g,'-').replace(/\//g,'_').replace(/=+$/,'');
function qr(t){const q=qrcode(0,'M');q.addData(WURL+enc(t));q.make();const n=q.getModuleCount();let d='';for(let y=0;y<n;y++)for(let x=0;x<n;x++)if(q.isDark(y,x))d+=`M${x+2} ${y+2}h1v1h-1z`;return `<svg class="qrc" viewBox="0 0 ${n+4} ${n+4}" role="img" aria-label="باركود الكلمة" shape-rendering="crispEdges"><rect width="100%" height="100%" fill="#fff"/><path d="${d}" fill="#000"/></svg>`}

// ===== ألف بائية =====
const LET=[...'أبتثجحخدذرزسشصضطظعغفقكلمنهوي'],RN=['الجولة الأولى','الجولة الثانية','الجولة الثالثة'],PT=[100,200,300];
const first1=a=>{a=a.trim();return (a.startsWith('ال')&&a.length>3?a.slice(2):a)[0]};
const kd=x=>x.k||x.q.split(/[\s؟]/)[0];
function take(list,n,seen=[]){const U=used.alf;let p=list.filter(x=>!U.has(x.id));if(p.length<n){list.forEach(x=>U.delete(x.id));p=list}
 const o=[];p=shuffle(p);while(o.length<n&&p.length){const c=x=>seen.filter(k=>k===kd(x)).length;p.sort((a,b)=>c(a)-c(b));const x=p.shift();o.push(x);seen.push(kd(x))}o.forEach(x=>U.add(x.id));return o}
function round(r){let o;const seen=[];
 if(r===0){const s=Math.random()*28|0;o=Array.from({length:12},(_,i)=>{const L=LET[(s+i)%28],d=i<4?1:i<8?2:3;return {...take(ALF.r1[L].map((x,j)=>({...x,id:'1'+L+j})).filter(x=>x.d===d),1,seen)[0],L}})}
 else if(r===1)o=[1,2,3].flatMap(d=>take(ALF.r2.map((x,j)=>({...x,id:'2-'+j})).filter(x=>x.d===d),4,seen)).map(x=>({...x,L:first1(x.a)}));
 else{const s=take(ALF.r3.map((x,j)=>({...x,id:'3-'+j})),1)[0];o=s.qs.slice(0,12).map(x=>({...x,L:s.end}))}
 saveUsed('alf');return o.map(({q,a,t,L})=>({q,a,t,L}))}

// ===== المؤقت =====
let tk;const cur=()=>S.screen==='q'?S.q:S.screen==='aq'?S.alf:null;
function stop(){clearInterval(tk);tk=0}
function run(){stop();tk=setInterval(()=>{const q=cur();if(!q||!q.run){stop();return}if(sc.className)return;
 q.left--; if(q.left<=0){q.run=false;stop();
  if(!qW()&&!q.steal){steal();return}
  q.left=0}
 drawTime();snap()},1000)}
function steal(){const q=cur();q.steal=true;q.max=q.left=Math.max(10,Math.round(S.secs[S.game]/2));q.run=true;
 render();scene(`<div class="band" style="--c:${col(other(S.turn))}">الفرصة لـ${esc(S.teams[other(S.turn)])}</div>`,1250);run()}
function drawTime(){const q=cur(),r=$('.ring');if(!q||!r)return;if(q.i!==undefined&&S.screen==='q'&&!isW(q.k)&&isP(qOf(q)))drawPhoto();r.querySelector('b').textContent=q.left;r.querySelector('small').textContent=q.run?'وقّف':'شغّل';r.querySelector('.fg').style.strokeDashoffset=314*(1-q.left/q.max);r.classList.toggle('low',q.left<=5)}
const ring=()=>'<button class="ring" data-a="time" aria-label="المؤقت"><svg viewBox="0 0 110 110"><circle cx="55" cy="55" r="50"/><circle class="fg" cx="55" cy="55" r="50" stroke-dasharray="314"/></svg><b></b><small></small></button>';
const who=()=>cur()?.steal?other(S.turn):S.turn;

// ===== الشاشات =====
const bar=(mid,sub='')=>{const w=who(),t=i=>`<button class="tm c${i} ${w===i?'on':''}" data-a="edit" data-i="${i}" aria-label="${esc(S.teams[i])} ${S.score[i]}"><span class="n">${esc(S.teams[i])}</span><span class="s">${S.score[i]}</span></button>`;return `<div class="bar">${t(0)}<div class="ctr"><h2>${mid}</h2>${sub}</div>${t(1)}</div>`};
const V={
home(){const r=load('ymh-state',null),can=r&&(Object.keys(r.board||{}).length||r.alf)&&r.resume;
 return `<div class="mid">${updBar()}<div class="logo"><h1>يمعة</h1></div><div class="games">
 <button class="gm" data-a="game" data-g="sj"><i>س ج</i><h2>سين جيم</h2><p>${sjKeys().length} فئة، 200 و400 و600</p></button>
 <button class="gm" data-a="game" data-g="alf"><i>أ ب</i><h2>ألف بائية</h2><p>3 جولات حروف وألغاز</p></button>
 <button class="gm" data-a="game" data-g="wlk"><i>!؟</i><h2>ولا كلمة</h2><p>مثّلها بدون ما تتكلم</p></button></div>
 <div class="row">${can?`<button class="gold" data-a="resume">كمّل ${GN[r.game]}</button>`:''}<button class="line" data-a="actor">شاشة الممثل</button>${NET?`<button class="line" data-a="tm">${tmdb?'البوسترات شغالة ✓':'شغّل بوسترات الأفلام'}</button>`:''}${native||onWeb?`<button class="line ver" data-a="checkUpd">${upMsg||'نسخة '+VER.name}</button>`:''}</div></div>`},
setup(){const g=S.game,o={sj:[30,45,60,90],alf:[10,15,20,30],wlk:[45,60,90,120]}[g],R={
 sj:'<li>كل فريق يختار <b>3 فئات</b>، واللوحة فيها 36 سؤال.</li><li>إذا خلص الوقت، الفرصة تروح <b>للفريق الثاني</b>.</li><li>لكل فريق باللعبة: <b>أول حرف ×2</b> و<b>خيارات ×2</b>.</li>',
 alf:'<li>الأولى <b>100</b>: الأجوبة بالحروف بالترتيب من حرف عشوائي.</li><li>الثانية <b>200</b>: الفزعة تكشف أول حرف وتنزلها لـ100.</li><li>الثالثة <b>300</b>: كل الأجوبة تنتهي بنفس الحرفين.</li>',
 wlk:'<li>التلفزيون يعرض <b>باركود ورقم</b> بس.</li><li>الممثل <b>يصوّر الباركود</b> بكاميرا تلفونه وتطلع له الكلمة، أو يكتب الرقم بشاشة الممثل.</li><li>لكل فريق 3 مساعدات، كل وحدة مرة.</li>'}[g];
 return `<div class="mid"><div class="logo"><h1 style="font-size:clamp(40px,12vmin,120px)">${GN[g]}</h1></div><div class="form">${[0,1].map(i=>`<div class="f${i}"><label for="t${i}">${['الفريق الأول','الفريق الثاني'][i]}</label><input id="t${i}" maxlength="18" value="${esc(S.teams[i])}"><div class="sw">${COL.map((c,n)=>`<button data-a="color" data-i="${i}" data-n="${n}" style="background:${c[0]}" aria-label="${c[1]}" aria-pressed="${S.cols[i]===n}" ${S.cols[1-i]===n?'disabled':''}></button>`).join('')}</div></div>`).join('')}<div style="grid-column:1/-1"><label for="secs">الوقت</label><select id="secs">${o.map(x=>`<option value="${x}" ${x===S.secs[g]?'selected':''}>${x} ثانية</option>`).join('')}</select></div></div><ul class="rules">${R}</ul>
 <div class="row"><button class="gold" data-a="go">${g==='alf'?'يلا نبدأ':'اختاروا الفئات'}</button><button class="line" data-a="home">رجوع</button></div></div>`},
cats(){const p=S.picks,n=p[0].length+p[1].length,t=n>=6?-1:p[0].length<=p[1].length?0:1,K=S.game==='sj'?sjKeys():WK;
 return `<div class="hd"><button class="line" data-a="setup">رجوع</button><div class="pill">${t<0?'جاهزين!':`${esc(S.teams[t])} يختار · ${p[t].length+1} من 3`}</div><button class="line" data-a="rand">عشوائي</button></div>
 <div class="cats">${K.map(k=>{const w=p[0].includes(k)?0:p[1].includes(k)?1:-1,c=cat(k);return `<button class="cat ${w<0?'':'p'+w}" data-a="cat" data-k="${k}" aria-pressed="${w>=0}" ${w<0&&t<0?'disabled':''}><i>${c.i}</i><b>${c.n}</b></button>`}).join('')}</div>
 <div class="row"><button class="gold" data-a="begin" ${t<0?'':'disabled'}>يلا نلعب</button></div>`},
board(){const o=[0,1,2].flatMap(i=>[S.picks[0][i],S.picks[1][i]]);
 return bar(GN[S.game],'<div class="row" style="flex-wrap:nowrap"><button class="ic" data-a="leave" aria-label="خروج">⌂</button><button class="ic" data-a="full" aria-label="ملء الشاشة">⛶</button><button class="ic" data-a="finish" aria-label="إنهاء اللعبة">⚑</button></div>')+
 `<div class="board">${o.map((k,n)=>{const c=cat(k),t=i=>{const x=S.board[k][i],v=VALS[i%3];return `<button class="tile ${x<0?'':'x w'+x}" data-a="open" data-k="${k}" data-i="${i}" ${x<0?'':'disabled'} aria-label="${c.n} ${v}">${v}</button>`};
 return `<div class="bc" style="animation-delay:${n*.05}s"><div class="col">${[0,1,2].map(t).join('')}</div><div class="face"><i>${c.i}</i><b>${c.n}</b></div><div class="col">${[3,4,5].map(t).join('')}</div></div>`}).join('')}</div>`},
q(){const q=S.q,v=VALS[q.n%3],c=cat(q.k),L=S.life[S.turn],tf=!isW(q.k)&&(qOf(q)[2]==='TF'||!/[\p{L}]/u.test(qOf(q)[1]));
 const hp=(j,n)=>`<button class="hp" data-a="help" data-j="${j}" ${L[j]>0&&!q.show&&!q.steal&&!(j==='let'&&(q.let||tf)||j==='mc'&&q.opts||j==='duo'&&q.duo)?'':'disabled'}>${n}<b>${'●'.repeat(L[j])||'○'}</b></button>`;
 let body,act;
 if(!isW(q.k)){const x=qOf(q),m=x[3]||'',pc=q.show&&!isP(x)?picOf(q.k,x):'',qr=q.k==='ayah'||q.k==='complete',md=media(m),lead=/^[qa]:/.test(m)?m.slice(2):'';
  body=`<div class="tags"><span class="tag v">${v}</span><span class="tag">${c.i} ${c.n}</span>${lead?`<span class="tag">${esc(lead)}</span>`:md?`<span class="tag">${esc(x[0])}</span>`:''}</div>
  <div class="qb ${md?'v':''} ${pc?'hp2':''}">${q.fail?`<div class="qx"><p class="qt">الصورة ما فتحت، تأكد من النت</p></div>`:md||`<div class="qx"><p class="qt ${qr?'qr':''}" dir="${dr(x[0])}">${esc(x[0])}</p></div>`}${picBox(pc,x[4]?.[0]==='w'?FLAG[x[1]]:'')}</div>
  ${q.let&&!q.show?`<div class="hint ${qr?'qr':''}" dir="auto">${esc(firsts(x[1]))}</div>`:''}
  ${q.opts?`<div class="opts ${q.opts.every(o=>o.length>24)||q.opts.some(o=>o.length>34)?'long':q.opts.every(o=>!/[\p{L}\p{N}]/u.test(o))?'em':''}">${q.opts.map((o,i)=>`<button class="opt ${q.k==='complete'?'qr':''} ${q.show&&o===x[1]?'ok':q.bad.includes(i)?'no':''}" dir="${dr(o)}" data-a="opt" data-i="${i}" ${q.show||q.bad.includes(i)?'disabled style="opacity:1"':''}>${esc(o)}</button>`).join('')}</div>`:''}
  ${q.show&&!q.opts?`<div class="ans ${q.k==='complete'?'qr':''}" dir="${dr(x[1])}">${esc(x[1])}</div>`:''}${q.show&&x[5]?`<div class="note" dir="${dr(x[5])}">${esc(x[5])}</div>`:''}`;
  act=q.fail?'<button class="gold" data-a="other">غيّر السؤال</button><button class="line" data-a="cancel" style="flex:0 1 auto">رجوع</button>':q.show?award('محد جاوب'):'<button class="gold" data-a="show">الجواب</button><button class="line" data-a="cancel" style="flex:0 1 auto">رجوع</button>';
 }else{const w=decode(q.code);
  body=`<div class="tags"><span class="tag v">${v}</span><span class="tag">${c.i} ${c.n}</span>${q.duo?'<span class="tag">ممثلين اثنين</span>':''}</div><div class="qb">${q.show?`<div class="qx"><p class="qt" dir="auto">${esc(w.w)}</p></div>${picBox(picWlk(q.k,w.w))}`:`${qr(w.w)}<div class="cd"><span>صوّر الباركود</span><small>أو اكتب الرقم بشاشة الممثل</small><div class="code">${q.code}</div></div>`}</div>`;
  act=award('محد عرف')+`<button class="line" data-a="show">${q.show?'خبّها':'اكشفها'}</button>`}
 return bar(GN[S.game])+`<div class="play"><div class="qc">${body}</div><div class="side">${ring()}<div class="helps">${!isW(q.k)?hp('let','أول حرف')+hp('mc','خيارات'):hp('swap','غيّرها')+hp('time','+30 ث')+hp('duo','ممثلين')}</div></div><div class="act">${act}</div></div>`},
ai(){const A=S.alf,r=A.r;return bar(RN[r],`<small>${PT[r]} نقطة</small>`)+`<div class="mid ri"><h1>${['ألف باء تاء','الفزعة','آخر حرفين'][r]}</h1><div class="big">${r===1?'؟':A.qs[0].L}</div><p>${[`نبدأ من حرف ${A.qs[0].L} لين حرف ${A.qs[11].L}`,'الفزعة تكشف أول حرف وتنزل النقاط لـ100','كل الأجوبة تنتهي بهالحرفين'][r]}</p><div class="row"><button class="gold" data-a="round">يلا</button><button class="line" data-a="leave">خروج</button></div></div>`},
aq(){const A=S.alf,x=A.qs[A.i],r=A.r,hid=r===1&&!A.faz&&!A.show,p=r===1&&A.faz?100:PT[r];
 return bar(RN[r],`<small>${A.i+1} من 12</small>`)+`<div class="dots">${A.qs.map((_,j)=>`<i class="${j===A.i?'cu':A.res[j]>=0?'d'+A.res[j]:''}"></i>`).join('')}</div>
 <div class="play"><div class="qc"><div class="tags"><span class="tag v">${p}</span><span class="tag">${esc(x.t)}</span><span class="tag">${['سهل','متوسط','صعب'][A.i/4|0]}</span></div><div class="qb"><div class="lt">${hid?'؟':x.L}</div><div class="qx"><p class="qt" dir="${dr(x.q)}">${esc(x.q)}</p></div>${A.show?picBox(picAlf(x)):''}</div>${A.show?`<div class="ans">${esc(x.a)}</div>`:''}</div>
 <div class="side">${ring()}${r===1?`<div class="helps"><button class="hp" data-a="faz" ${A.faz||A.show?'disabled':''}>فزعة<b>أول حرف</b></button></div>`:''}</div>
 <div class="act">${A.show?award('محد جاوب'):'<button class="gold" data-a="show">الجواب</button><button class="line" data-a="leave" style="flex:0 1 auto">خروج</button>'}</div></div>`},
end(){const [a,b]=S.score;return `<div class="mid fin"><svg class="cup" viewBox="0 0 100 100" aria-hidden="true"><path d="M26 10h48v8h16c0 22-8 32-22 34-3 8-8 12-13 14v10h15v14H30V76h15V66c-5-2-10-6-13-14C18 50 10 40 10 18h16zm-8 16c1 9 5 14 11 16-2-5-3-10-3-16zm64 0h-8c0 6-1 11-3 16 6-2 10-7 11-16z" fill="#ffc93c"/><path d="M38 18c0 16 3 28 9 36-14-6-16-22-15-36z" fill="#fff" opacity=".55"/></svg>
 <h1>${a===b?'تعادل!':'مبروك '+esc(S.teams[a>b?0:1])}</h1><div class="pod">${[0,1].map(i=>`<div style="background:${col(i)}" data-h="${Math.max(30,Math.round(100*S.score[i]/Math.max(a,b,1)))}"><b>0</b>${esc(S.teams[i])}</div>`).join('')}</div>
 <div class="row"><button class="gold" data-a="again">لعبة جديدة</button><button class="line" data-a="home">الرئيسية</button></div></div>`},
actor(){return `<div class="mid"><div class="act1"><h2 class="d" style="font-size:clamp(24px,6vmin,46px);color:var(--gold)">شاشة الممثل</h2><p class="mut">اكتب الرقم اللي على التلفزيون، ولا تخلي أحد يشوف</p><div class="pin">${(pin+'••••').slice(0,4)}</div>${pinOut()}<div class="row"><button class="line" data-a="home">رجوع</button></div></div></div>`}
};
const dr=t=>/[\u0600-\u06ff]/.test(t)?'rtl':'ltr';
const award=n=>`<button class="b0" data-a="award" data-w="0">${esc(S.teams[0])}</button><button class="b1" data-a="award" data-w="1">${esc(S.teams[1])}</button><button data-a="award" data-w="2">${n}</button>`;
let pin='';
const pinOut=()=>{if(pin.length<4)return `<div class="pad">${[1,2,3,4,5,6,7,8,9,'مسح',0,'حذف'].map(x=>`<button data-a="pin" data-x="${x}">${x}</button>`).join('')}</div>`;const d=decode(pin);return (d?`<p class="mut">${WORDS[d.k].name}</p><div class="ans" dir="auto">${esc(d.w)}</div>`:'<div class="hint" style="color:var(--ink)">الرقم غلط</div>')+'<button class="gold" data-a="pin" data-x="مسح">خبّها</button>'};

// يصغّر الخط لين يكفي المكان
function fit(){document.querySelectorAll('.qt').forEach(e=>{const b=e.parentElement,q=e.classList.contains('qr');let lo=13,hi=Math.min(innerWidth,innerHeight)*(q?.085:.12);for(let i=0;i<9;i++){const m=(lo+hi)/2;e.style.fontSize=m+'px';e.scrollHeight>b.clientHeight||e.scrollWidth>b.clientWidth+1||b.scrollWidth>b.clientWidth+1?hi=m:lo=m}e.style.fontSize=lo+'px'})}
let shown='';
function render(){
 paint();
 if((S.screen==='board'||S.screen==='q')&&!Object.keys(S.board).length||S.screen==='q'&&!S.q||(S.screen==='ai'||S.screen==='aq')&&!S.alf)S.screen='home';
 const same=shown===S.screen+(cur()?JSON.stringify([S.q?.n,S.q?.k,S.alf?.i,S.alf?.r]):''),y=$('.cats')?.scrollTop||0;
 app.innerHTML=V[S.screen]();if(same){document.querySelectorAll('.qc,.bc,.lt').forEach(e=>e.style.animation='none');const c=$('.cats');if(c)c.scrollTop=y}
 shown=S.screen+(cur()?JSON.stringify([S.q?.n,S.q?.k,S.alf?.i,S.alf?.r]):'');
 const g=['board','q','ai','aq'].includes(S.screen);let t=g?who():-1;if(S.screen==='cats'){const p=S.picks;t=p[0].length+p[1].length>=6?-1:p[0].length<=p[1].length?0:1}
 document.body.classList.toggle('turn',t>=0);document.documentElement.style.setProperty('--tc',t<0?'var(--gold)':col(t));
 showPic();fit();drawTime();if(cur()?.run){if(!tk)run()}else stop();
 if(['board','q','ai','aq'].includes(S.screen))S.resume=S.screen;snap();
}
function go(s){S.screen=s;render()}
function finish(){S.resume='';S.screen='end';render();
 const m=Math.max(...S.score);setTimeout(()=>document.querySelectorAll('.pod div').forEach((e,i)=>{e.style.height=e.dataset.h+'%';const t0=performance.now(),f=t=>{const p=Math.min(1,(t-t0)/1500);e.querySelector('b').textContent=Math.round(S.score[i]*p);if(p<1)requestAnimationFrame(f)};requestAnimationFrame(f)}),150);
 for(let i=0;i<9;i++)setTimeout(()=>S.screen==='end'&&burst(70,PARTY,.12+Math.random()*.76,.15+Math.random()*.4,1.1),2100+i*420)}
function closeQ(w,p){stop();const next=()=>{S.turn=other(S.turn);
  if(S.game==='alf'){const A=S.alf;A.res[A.i]=w;if(A.i<11){A.i++;ask(A);go('aq');turnScene()}else if(A.r<2){A.r++;A.res=[];A.i=0;A.qs=round(A.r);ask(A);A.run=false;go('ai')}else finish();return}
  S.board[S.q.k][S.q.n]=w;delete S.qs[S.q.k+S.q.n];S.q=null;if(Object.values(S.board).some(b=>b.includes(-1))){go('board');turnScene()}else finish()};
 const q=cur();if(q)q.run=false;
 if(w<2){S.score[w]+=p;winScene(w,p,next)}else noneScene(next)}
const worth=()=>S.game==='alf'?(S.alf.r===1&&S.alf.faz?100:PT[S.alf.r]):VALS[S.q.n%3];
function ask(A){Object.assign(A,{left:S.secs.alf,max:S.secs.alf,run:true,show:false,faz:false,steal:false})}

const act={
 tm(){dlg(`بوسترات الأفلام والمسلسلات<ol class="tms"><li>سوّ حساب مجاني بموقع themoviedb.org</li><li>من Settings ثم API انسخ API Key</li><li>الصقه هني، ويثبت بهالجهاز بس</li></ol><input id="tk" type="password" autocomplete="off" placeholder="API Key" value="${esc(tmdb)}"><small>This product uses the TMDB API but is not endorsed or certified by TMDB.</small>`,[['حفظ','tmSave'],['إلغاء','x']])},
 async tmSave(d){const v=d.v.trim();if(!v){tmdb='';save('tmdb-key','');render();return}const o=tmdb;tmdb=v;let m='البوسترات اشتغلت، بتلقى 4 فئات جديدة أول القائمة';try{await tm('configuration');save('tmdb-key',v)}catch(e){tmdb=o;m=e===401?'المفتاح غلط، انسخه مرة ثانية':'ما قدرنا نتأكد، شيّك على النت'}render();dlg(m,[['تم','x']])},
 color(d){const i=+d.i,o='الفريق '+COL[S.cols[i]][1];if(S.teams[i]===o)S.teams[i]='الفريق '+COL[d.n][1];S.cols[i]=+d.n;render()},
 checkUpd(){upMsg='قاعد أشيّك...';render();native?native.check():webCheck(true)},
 update(){if(upd.kind==='site'){location.reload();return}if(upd.kind==='apk'){upMsg='قاعد أنزّل...';render()}native.apply(upd.kind)},
 home(){stop();const q=cur();if(q)q.run=false;pin='';go('home')},
 game(d){S.game=d.g;go('setup')},setup(){go('setup')},actor(){pin='';go('actor')},
 resume(){S.screen=S.resume==='q'&&!S.q?'board':S.resume||'home';render()},
 go(){S.picks=[[],[]];if(S.game==='alf')newAlf();else go('cats')},
 cat(d){for(const i of[0,1]){const j=S.picks[i].indexOf(d.k);if(j>=0){S.picks[i].splice(j,1);return render()}}const p=S.picks;p[p[0].length<=p[1].length?0:1].push(d.k);render()},
 rand(){const K=shuffle((S.game==='sj'?sjKeys():WK).filter(k=>!S.picks.flat().includes(k)));for(const i of[0,1])while(S.picks[i].length<3)S.picks[i].push(K.pop());render()},
 begin(){S.score=[0,0];S.turn=Math.random()<.5?0:1;S.board={};S.alf=null;S.fm=null;S.picks.flat().forEach(k=>S.board[k]=[-1,-1,-1,-1,-1,-1]);S.qs={};S.life=[0,1].map(()=>({let:2,mc:2,swap:1,time:1,duo:1}));go('board');startScene(turnScene)},
 open(d){const n=+d.i,v=VALS[n%3],id=d.k+n,w=isW(d.k),s=S.secs[w?'wlk':S.game];let q=S.qs[id]; // السؤال يثبت على خانته لين ينتهي
  if(!q){q={k:d.k,n,left:s,max:s,show:false,steal:false,bad:[]};if(w)q.code=pickWord(d.k,v);else Object.assign(q,pickQ(d.k,v))}
  ps=[];if(q.left<=0)q.left=q.max;q.run=!w&&!q.show;S.q=S.qs[id]=q;preload(w?picWlk(q.k,decode(q.code).w):isP(qOf(q))?'':picOf(q.k,qOf(q)));const ph=!w&&isP(qOf(q))&&!q.show;if(ph)q.run=false;go('q');if(ph)startPhoto(q)},
 time(){const q=cur();if(q.show&&!qW()||q.fail||$('.md.wait'))return;if(q.left<=0)q.left=q.max;q.run=!q.run;q.run?run():stop();drawTime();snap()},
 show(){const q=cur();if(qW()){q.show=!q.show}else{q.show=true;q.run=false}render()},
 other(){const q=S.q;Object.assign(q,{opts:null},pickQ(q.k,VALS[q.n%3]),{fail:false,let:false,bad:[]});render();if(isP(qOf(q)))startPhoto(q)},
 cancel(){stop();S.q.run=false;S.q=null;go('board')},
 help(d){const q=S.q,L=S.life[S.turn];if(!(L[d.j]>0))return;L[d.j]--;if(d.j==='let')q.let=true;if(d.j==='mc')q.opts=options(q);if(d.j==='swap'){q.code=pickWord(q.k,VALS[q.n%3],q.code);q.show=false}if(d.j==='time'){q.left+=30;q.max=Math.max(q.max,q.left)}if(d.j==='duo')q.duo=true;render()},
 opt(d){const q=S.q,x=qOf(q),i=+d.i;if(q.show)return;if(q.opts[i]===x[1]){q.show=true;q.run=false;const w=who();render();setTimeout(()=>closeQ(w,worth()),700)}else{q.bad.push(i);if(q.steal||q.opts.length<3){q.show=true;q.run=false;render()}else steal()}},
 award(d){const w=+d.w;if(busy)return;busy=true;setTimeout(()=>busy=false,600);closeQ(w,worth())},
 round(){ask(S.alf);startRound()},faz(){S.alf.faz=true;render()},
 leave(){const q=cur();held=!!q?.run;if(q){q.run=false;stop();drawTime()}const [a,b]=S.score,w=a>b?0:1;
  dlg(`تطلعون من اللعبة؟<div class="sc2">${[0,1].map(i=>`<div class="b${i}"><b>${S.score[i]}</b>${esc(S.teams[i])}</div>`).join('')}</div><p>${a===b?'تعادل لي الحين':`${esc(S.teams[w])} متقدم بفرق ${Math.abs(a-b)}`}</p>`,[['لا، نكمل','stay'],['إيه، اطلع والنتيجة','fin2'],['نكملها بعدين','home']]);$('.dlg button').focus({preventScroll:true})},
 stay(){const q=cur();if(held&&q&&!q.show&&!q.run){q.run=true;run();drawTime()}held=false},
 finish(){dlg('تنهون اللعبة الحين؟',[['إيه، النتيجة','fin2'],['لا، نكمل','x']])},fin2(){finish()},x(){},
 edit(d){eI=+d.i;dlg(`نقاط ${esc(S.teams[eI])}: ${S.score[eI]}`,[['+100','p'],['−100','m'],['تم','x']])},
 p(){S.score[eI]+=100;render();act.edit({i:eI})},m(){S.score[eI]=Math.max(0,S.score[eI]-100);render();act.edit({i:eI})},
 again(){S.board={};S.alf=null;S.picks=[[],[]];if(S.game==='alf')newAlf();else go('cats')},
 full(){try{document.fullscreenElement?document.exitFullscreen():document.documentElement.requestFullscreen().catch(()=>{})}catch(e){}},
 pin(d){pin=d.x==='مسح'?'':d.x==='حذف'?pin.slice(0,-1):(pin+d.x).slice(0,4);render()}
};
let busy=false,eI=0,held=false;
function startRound(){go('aq');turnScene()}
function newAlf(){S.score=[0,0];S.turn=Math.random()<.5?0:1;S.board={};S.q=null;S.alf={r:0,i:0,res:[],qs:round(0)};ask(S.alf);S.alf.run=false;go('ai');startScene()}
function dlg(t,b){$('.dlg')?.remove();const e=document.createElement('div');e.className='dlg';e.innerHTML=`<div role="dialog" aria-modal="true"><h2>${t}</h2><div class="row">${b.map(([n,a],i)=>`<button class="${i?'line':'gold'}" data-a="${a}" data-d="1">${n}</button>`).join('')}</div></div>`;document.body.append(e)}
document.addEventListener('click',e=>{const b=e.target.closest('[data-a]');if(!b||b.disabled)return;const d={...b.dataset,v:$('#tk')?.value||''};if(b.dataset.d)$('.dlg')?.remove();act[b.dataset.a](d)});
document.addEventListener('input',e=>{const t=e.target;if(t.id==='t0'||t.id==='t1'){const i=+t.id[1];S.teams[i]=t.value.trim()||'الفريق '+COL[S.cols[i]][1];snap()}if(t.id==='secs'){S.secs[S.game]=+t.value;snap()}});
// أسهم الريموت والكيبورد
document.addEventListener('keydown',e=>{if(sc.className&&['Enter',' ','Escape'].includes(e.key)){e.preventDefault();endScene();return}
 if(S.screen==='actor'&&/^\d$/.test(e.key)){act.pin({x:e.key});return}
 const D={ArrowLeft:[-1,0],ArrowRight:[1,0],ArrowUp:[0,-1],ArrowDown:[0,1]}[e.key];if(!D||/INPUT|SELECT/.test(document.activeElement.tagName)&&D[0])return;
 const all=[...document.querySelectorAll($('.dlg')?'.dlg button,.dlg input':'#app button:not(:disabled),#app input,#app select')],c=document.activeElement,r=all.includes(c)?c.getBoundingClientRect():null;e.preventDefault();if(!r){all[0]?.focus();return}
 let best,bs=1e9;for(const x of all){if(x===c)continue;const q=x.getBoundingClientRect(),dx=q.x+q.width/2-r.x-r.width/2,dy=q.y+q.height/2-r.y-r.height/2,m=dx*D[0]+dy*D[1],o=Math.abs(dx*D[1])+Math.abs(dy*D[0]);if(m>4&&m+o*2.5<bs){bs=m+o*2.5;best=x}}best?.focus()});
let rz;addEventListener('resize',()=>{clearTimeout(rz);rz=setTimeout(()=>{fit();drawPhoto()},80)});document.fonts?.ready.then(()=>fit());
// الرجوع (إيماءة التلفون، زر الأندرويد، الريموت): ما يطلع من اللعبة إلا بتأكيد
const playing=()=>['board','q','ai','aq'].includes(S.screen);
let backAt=0;
function toast(t){$('.toast')?.remove();const e=document.createElement('div');e.className='toast';e.setAttribute('role','status');e.textContent=t;document.body.append(e);setTimeout(()=>e.remove(),2500)}
window.onBack=()=>{
 if($('.dlg')){const st=$('.dlg [data-a=stay]');$('.dlg').remove();if(st)act.stay();return true}
 if(sc.className){endScene();return true}
 if(S.screen==='home'){if(Date.now()-backAt<2500)return false;backAt=Date.now();toast('ارجع مرة ثانية عشان تطلع');return true}
 if(S.screen==='q')act.cancel();else if(playing())act.leave();else if(S.screen==='cats')go('setup');else act.home();return true};
if(onWeb){ // بالمتصفح نحط خطوة وهمية بالسجل عشان الرجوع يوصلنا بدل ما يطلع من الموقع
 const arm=()=>{try{if(history.state!=='ymh')history.pushState('ymh','')}catch(e){}};
 addEventListener('popstate',()=>{if(history.state==='ymh')return;const home=S.screen==='home'&&!$('.dlg')&&!sc.className;if(!onBack())history.back();else if(home)setTimeout(arm,2500);else arm()});
 for(const e of['pointerup','keyup'])addEventListener(e,()=>{if(Date.now()-backAt>=2500)arm()})}
function boot(d){const o=d&&d.screen&&d.secs?d:load('ymh-state',null);S=Object.assign(fresh(),o&&o.secs&&o.picks?o:{});if(S.cols?.length!==2)S.cols=[0,1];if(!S.qs)S.qs={};if(S.q){S.q.run=false;S.qs[S.q.k+S.q.n]=S.q}if(S.ver!==VER.v){S.ver=VER.v;S.qs={};S.q=null}if(S.life&&S.life[0].let===undefined)S.board={};if(Object.keys(S.board).some(k=>S.game==='sj'&&!sjKeys().includes(k)||S.game==='wlk'&&!WK.includes(k)))S.board={},S.q=null;for(const [id,q] of Object.entries(S.qs))if(!isW(q.k)&&!SJ[q.k]?.q[q.l]?.[q.i])delete S.qs[id];if(S.alf)S.alf.run=false;if(!(d&&d.screen))S.screen='home';render()}
hot?.ready?hot.ready(boot):boot(hot?.data);
if(native)native.ready();else if(onWeb)webCheck();
}
