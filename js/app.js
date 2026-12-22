{
document.documentElement.classList.add('js');
const $=s=>document.querySelector(s);
const reduce=matchMedia('(prefers-reduced-motion: reduce)').matches;

/* ===== configuração: todos os dados vêm de js/config.js ===== */
const C=window.SITE,T=C.textos,ES=C.estudio,SI=C.site,WA=C.contato.whatsapp;
const esc=v=>String(v).replace(/&/g,'&amp;').replace(/</g,'&lt;').replace(/>/g,'&gt;').replace(/"/g,'&quot;');
document.documentElement.style.setProperty('--luz',SI.corDestaque);

/* textos simples: qualquer elemento com data-c="caminho.na.config" recebe o texto da configuração */
const get=(o,p)=>p.split('.').reduce((a,k)=>a?.[k],o);
document.querySelectorAll('[data-c]').forEach(el=>{const v=get(C,el.dataset.c);if(v!=null)el.textContent=v});

/* projetos: converte a configuração para o formato usado no restante do código */
const PR=C.projetos.map(p=>({id:p.id,w:p.palavra,n:p.nome,c:p.tipologia,loc:p.local,y:p.ano,a:p.area,d:p.resumo,d2:p.descricao,m:p.materiais,g:p.imagens}));
const CATS=['Todos',...C.categorias];
const byId=id=>PR.find(x=>x.id===id);

/* fotos: "arquivo" sem extensão usa as versões em várias larguras; com extensão usa o arquivo como está */
const isFile=a=>/\.[a-z0-9]{3,5}$/i.test(a);
const fileOf=(im,w)=>SI.pastaImagens+(isFile(im.arquivo)?im.arquivo:`${im.arquivo}-${w}.avif`);
const srcsetOf=im=>isFile(im.arquivo)?'':SI.largurasImagem.map(w=>`${fileOf(im,w)} ${w}w`).join(', ');
const midW=SI.largurasImagem.includes(1024)?1024:SI.largurasImagem[SI.largurasImagem.length>>1];
const imgTag=(im,o={})=>{
  const ss=!o.small&&srcsetOf(im);
  return `<img src="${esc(fileOf(im,o.small?SI.largurasImagem[0]:midW))}"${ss?` srcset="${esc(ss)}" sizes="${o.sizes||'100vw'}"`:''} alt="${o.alt===''?'':esc(im.alt||'')}" width="${im.largura||1600}" height="${im.altura||1067}"${o.eager?'':' loading="lazy"'}${o.hi?' fetchpriority="high"':''} decoding="async">`;
};
const img=(pr,i,o)=>imgTag(pr.g[i],o);
const creditOf=im=>im.unsplash?`<a href="https://unsplash.com/photos/${esc(im.unsplash)}" target="_blank" rel="noopener">${esc(T.creditoFoto)}</a>`:im.credito?(im.credito.url?`<a href="${esc(im.credito.url)}" target="_blank" rel="noopener">${esc(im.credito.texto)}</a>`:esc(im.credito.texto)):'';
const credit=(pr,i)=>creditOf(pr.g[i]);
const capOf=(im,sep=' ')=>[im.legenda?esc(im.legenda):'',creditOf(im)].filter(Boolean).join(sep);

/* identidade, fotos principais e rodapé */
document.title=ES.nomeCompleto;
$('#logo').setAttribute('aria-label',`${ES.nomeCompleto}, início`);
$('#logo b').textContent=ES.nome.toUpperCase();$('#logo span').textContent=ES.subtitulo;
$('#fmark').textContent=ES.nome;
const F=C.fotos;
$('.hstage').insertAdjacentHTML('afterbegin',imgTag(F.topo,{eager:1,hi:1,sizes:'(max-width:900px) 155vw, 100vw'}));
$('#hw').textContent=F.topo.palavra;$('.porta span').textContent=F.topo.palavra;
$('#hgo').setAttribute('href','#'+F.topo.projeto);
$('.est .ph').insertAdjacentHTML('afterbegin',imgTag(F.estudio,{sizes:'(max-width:900px) 150vw, 90vw'}));
$('#cap-estudio').innerHTML=capOf(F.estudio);
$('.team .band').insertAdjacentHTML('afterbegin',imgTag(F.equipe,{sizes:'(max-width:900px) 190vw, 100vw'}));
$('#cap-equipe').innerHTML=capOf(F.equipe);
$('.fil .ph').insertAdjacentHTML('afterbegin',imgTag(F.filosofia,{sizes:'(max-width:900px) 260vw, 130vw'}));
$('#cap-filosofia').innerHTML=capOf(F.filosofia,'<br>');
$('#filh').innerHTML=`${esc(C.filosofia.titulo)} <span>${esc(C.filosofia.continuacao)}</span>`;
const PSZ=['(max-width:900px) 170vw, 70vw','(max-width:900px) 170vw, 50vw','(max-width:900px) 100vw, 40vw'];
$('#pr').innerHTML=C.filosofia.principios.map((p,i)=>`<li>${imgTag(p.foto,{sizes:PSZ[i]||PSZ[2]})}<h3>${esc(p.titulo)}</h3><p>${esc(p.texto)}</p></li>`).join('');
$('.ct .inv').insertAdjacentHTML('afterbegin',imgTag(F.contato,{sizes:'(max-width:900px) 200vw, 90vw'}));
$('#cap-contato').innerHTML=creditOf(F.contato);

/* rodapé */
(()=>{
  const K=C.contato,li=(h,l)=>`<div><h3>${h}</h3>${l.filter(Boolean).join('')}</div>`;
  const p=t=>`<p>${esc(t)}</p>`,a=(t,h)=>`<a href="${esc(h)}">${esc(t)}</a>`;
  $('#fc').innerHTML=[
    li('Ateliê',[...K.endereco.map(p),K.horarios&&p(K.horarios)]),
    li('Contato',[K.email&&a(K.email,'mailto:'+K.email),K.telefone&&`<a class="num" href="tel:${esc(K.telefone.replace(/[^\d+]/g,''))}">${esc(K.telefone)}</a>`,K.emailImprensa&&a('Imprensa: '+K.emailImprensa,'mailto:'+K.emailImprensa),`<a href="${esc(waUrl(WA.mensagem))}" target="_blank" rel="noopener">WhatsApp</a>`]),
    li('Navegação',['estudio:Estúdio','projetos:Projetos','servicos:Serviços','processo:Processo','equipe:Equipe'].map(x=>{const [h,t]=x.split(':');return a(t,'#'+h)})),
    li('Acompanhe',K.redes.map(r=>r.url?`<a href="${esc(r.url)}" target="_blank" rel="noopener">${esc(r.nome)}: ${esc(r.usuario)}</a>`:p(`${r.nome}: ${r.usuario}`)))
  ].join('');
  $('#fb').innerHTML=`<span>© ${new Date().getFullYear()} ${esc(ES.nomeCompleto)}</span><p>${C.aviso?`<span class="aviso">${esc(C.aviso)}</span> `:''}Fotografias do <a href="https://unsplash.com" target="_blank" rel="noopener">Unsplash</a>, com crédito em cada imagem.</p><a href="#topo">Voltar ao topo</a>`;
})();

/* WhatsApp: botão flutuante, botão da seção de contato e mensagem do formulário */
function waUrl(txt){return `https://wa.me/55${String(WA.numero).replace(/\D/g,'')}?text=${encodeURIComponent(txt)}`}


/* fit a display word to the room it is given, measured at its widest setting */
const fitWord=(el,maxW,maxH)=>{
  const s=el.style;s.transition='none';s.fontSize='100px';const old=s.fontStretch;s.fontStretch='125%';
  const w=el.scrollWidth||1;s.fontStretch=old;el.offsetWidth;s.transition='';
  s.fontSize=Math.max(14,Math.min(maxW/w*100,maxH/.8))+'px';
};

/* ===== hero ===== */
const hero=$('#topo'),hw=$('#hw'),stage=$('.hstage');
const sizeHero=()=>fitWord(hw,(stage.clientWidth-hw.offsetLeft*2)*.98,stage.clientHeight*(innerWidth>900?.34:.3));
hw.innerHTML=[...hw.textContent].map((c,i)=>`<span style="--i:${i}">${c}</span>`).join('');
sizeHero();
requestAnimationFrame(()=>requestAnimationFrame(()=>hero.classList.add('open')));
document.fonts?.ready.then(sizeHero);

/* ===== team ===== */
const TM=C.equipe.map(t=>[t.nome,t.funcao,t.texto]);
$('#tm').innerHTML=TM.map(([n,r,t])=>`<li><h3>${esc(n)}</h3><span class="meta">${esc(r)}</span><p>${esc(t)}</p></li>`).join('');

/* ===== arrival: photos open, schedule bars draw ===== */
const io=new IntersectionObserver(es=>es.forEach(en=>{if(en.isIntersecting){en.target.classList.remove('pre');io.unobserve(en.target)}}),{rootMargin:'0px 0px -12% 0px'});
const watch=els=>{if(reduce)return;els.forEach(el=>{if(el.getBoundingClientRect().top>innerHeight*.88){el.classList.add('pre');io.observe(el)}})};

/* ===== portfolio ===== */
/* editorial placement: column span and photo ratio, by position */
const LAY=[['1/9','16/10'],['9/13','4/5'],['2/7','4/5'],['7/13','3/2'],['1/13','21/9'],['1/6','4/5'],['6/12','16/10'],['4/11','16/9']];
let cat='Todos';
const flt=$('#flt');
flt.innerHTML=CATS.map(c=>`<button type="button" data-c="${c}" aria-pressed="${c===cat}">${c}<sup class="num">${c==='Todos'?PR.length:PR.filter(x=>x.c===c).length}</sup></button>`).join('');
const drawGrid=()=>{
  const list=PR.filter(x=>cat==='Todos'||x.c===cat);
  $('#grid').innerHTML=list.map((pr,i)=>{const [c,ar]=LAY[i%LAY.length];const big=c==='1/13'||c==='1/9';return `<button class="card" type="button" data-id="${pr.id}" aria-label="${pr.n}, ${pr.c}, ${pr.loc}" style="--c:${c};--ar:${ar};--n:${Math.max(4,pr.w.length)};view-transition-name:c-${pr.id}"><span class="pw"><span class="ph rv">${img(pr,0,{sizes:`(max-width:760px) 105vw, ${c==='1/9'?'64vw':big?'95vw':'60vw'}`})}</span><span class="cn disp" aria-hidden="true">${pr.w}</span></span><span class="cm"><span>${pr.n}<br>${pr.c}</span><span>${pr.loc}<br><span class="num">${pr.y}</span></span></span></button>`}).join('');
  watch($('#grid').querySelectorAll('.rv'));
};
drawGrid();
flt.addEventListener('click',e=>{
  const b=e.target.closest('button');if(!b||b.dataset.c===cat)return;
  cat=b.dataset.c;
  flt.querySelectorAll('button').forEach(x=>x.setAttribute('aria-pressed',x.dataset.c===cat));
  if(document.startViewTransition&&!reduce)document.startViewTransition(drawGrid);else drawGrid();
});
$('#grid').addEventListener('click',e=>{const c=e.target.closest('.card');if(c)openFrom(c.dataset.id,c.querySelector('img'))});


/* ===== services ===== */
const SV=C.servicos.map(x=>[x.titulo,x.descricao,x.itens,[x.foto.projeto,x.foto.indice]]);
const wall=$('#wall'),svd=$('#svd');
wall.insertAdjacentHTML('afterbegin',SV.map(([t,d,l,[id,i]],k)=>`<button class="vao" type="button" data-k="${k}" aria-pressed="false"><span class="op">${img(byId(id),i,{sizes:'(max-width:900px) 110vw, 45vw'})}</span><span class="nm">${t}</span><span class="md">${d}${l.map(x=>`<span>${x}</span>`).join('')}</span></button>`).join(''));
const vaos=[...wall.querySelectorAll('.vao')];
let svk=-1;
const setSv=k=>{
  if(k===svk)return;svk=k;
  vaos.forEach((b,j)=>b.setAttribute('aria-pressed',j===k));
  const [t,d,l,[id,i]]=SV[k],pr=byId(id);
  svd.innerHTML=`<h3>${t}</h3><p>${d}</p><ul>${l.map(x=>`<li>${x}</li>`).join('')}</ul>`;
  $('#svc').innerHTML=`${pr.n}: ${pr.g[i].legenda.toLowerCase()}. ${credit(pr,i)}`;
};
setSv(0);
wall.addEventListener('click',e=>{const b=e.target.closest('.vao');if(b)setSv(+b.dataset.k)});
wall.addEventListener('focusin',e=>{const b=e.target.closest('.vao');if(b)setSv(+b.dataset.k)});
wall.addEventListener('pointerover',e=>{const b=e.target.closest('.vao');if(b&&e.pointerType==='mouse')setSv(+b.dataset.k)});

/* ===== process: schedule in weeks, scale 0 to 34; the plan gains a layer at each stage ===== */
const ET=C.processo.etapas,ST=ET.map(e=>[e.titulo,e.duracao,0,0,e.texto]);
/* narrow screens frame the house more tightly */
if(matchMedia('(max-width:900px)').matches)$('#plan').setAttribute('viewBox','100 56 820 480');
const car=$('#carimbo'),stx=$('#stx'),proc=$('#proc'),nxst=$('#nxst'),play=$('#play'),lys=[...document.querySelectorAll('#plan .ly')];
document.querySelectorAll('#plan .ly>:not(text)').forEach(e=>e.setAttribute('pathLength','1'));
const NOVO=ET.map(e=>e.entraNoDesenho);
car.innerHTML=ST.map(([t,d],k)=>`<button type="button" data-k="${k}" aria-pressed="false"><span class="n">${k+1}</span><span class="nm">${t}</span><span class="d">${ET[k].duracaoCurta||d}</span></button>`).join('');
let sk2=0,pt;
const setSt=k=>{
  sk2=k;const n=k+1;
  car.querySelectorAll('button').forEach((b,j)=>{b.setAttribute('aria-pressed',j===k);b.classList.toggle('done',j<k)});
  const [t,d,,,x]=ST[k];
  stx.innerHTML=`<h3>${t}</h3><b>${d}</b><p>${x}</p><p class="novo">Entra no desenho: ${NOVO[k]}</p>`;
  lys.forEach(l=>{const from=+l.dataset.from,only=l.dataset.only,on=only?n===+only:n>=from;
    l.classList.toggle('on',on);
    l.classList.toggle('now',on&&from===n);
    l.classList.toggle('faded',from===1&&n>2)});
  nxst.innerHTML=k<4?'Próxima etapa':'Ver do começo';
};
const playing=o=>{
  clearInterval(pt);proc.classList.toggle('play',o);stx.setAttribute('aria-live',o?'off':'polite');
  play.textContent=o?'Pausar':'Assistir às etapas';
  if(o)pt=setInterval(()=>{if(sk2<4){setSt(sk2+1);if(sk2===4)playing(false)}},5000);
};
car.addEventListener('click',e=>{const b=e.target.closest('button');if(b){playing(false);setSt(+b.dataset.k)}});
nxst.addEventListener('click',()=>{playing(false);setSt(sk2<4?sk2+1:0)});
play.addEventListener('click',()=>{if(proc.classList.contains('play'))return playing(false);if(sk2===4)setSt(0);playing(true)});
setSt(0);playing(false);
if(!reduce){
  lys[0].classList.remove('on');
  let started=false,held=false,seen=false;
  const sync=()=>{
    const vis=seen&&!document.hidden;
    if(vis&&!started){started=true;setSt(sk2);if(sk2===0)playing(true)}
    else if(vis&&held){held=false;playing(true)}
    else if(!vis&&proc.classList.contains('play')){held=true;playing(false)}
  };
  new IntersectionObserver(([en])=>{seen=en.intersectionRatio>=.25;sync()},{threshold:[0,.25]}).observe(proc);
  document.addEventListener('visibilitychange',sync);
  proc.addEventListener('click',e=>{if(e.target.closest('button'))held=false});
}else play.hidden=true;

/* the doorway is the stem of the L */
const porta=$('.porta');
if(porta){
  const sp=porta.firstElementChild,aim=()=>{const r=document.createRange();r.setStart(sp.firstChild,2);r.setEnd(sp.firstChild,3);
    const c=r.getBoundingClientRect(),b=sp.getBoundingClientRect();if(b.width)sp.style.transformOrigin=`${(c.left-b.left+c.width*.2)/b.width*100}% 50%`};
  aim();document.fonts.ready.then(aim);
  porta.addEventListener('animationend',e=>{if(e.target===porta)porta.remove()});
  if(reduce||scrollY>40)porta.remove();
}
if(!reduce){
  const hero=$('#topo'),est=$('#estudio');let tick=0;
  let done=false,H=hero.offsetHeight;
  const passo=()=>{tick=0;
    const past=scrollY>H+innerHeight;
    if(past&&done)return;done=past;
    const y=Math.min(Math.max(scrollY,0),H),p=(y/H).toFixed(3);
    const q=Math.min(1,Math.max(0,(innerHeight-est.getBoundingClientRect().top)/(innerHeight*.85))).toFixed(3);
    hero.style.setProperty('--y',y);hero.style.setProperty('--p',p);
    est.style.setProperty('--p',p);est.style.setProperty('--q',q);
  };
  const req=()=>{if(!tick)tick=requestAnimationFrame(passo)};
  addEventListener('scroll',req,{passive:true});addEventListener('resize',()=>{H=hero.offsetHeight;done=false;req()});passo();
}

/* ===== text: headings rise word by word out of their line; body copy just settles ===== */
const split=(node,c)=>{[...node.childNodes].forEach(ch=>{
  if(ch.nodeType===3){const f=document.createDocumentFragment();ch.textContent.split(/(\s+)/).forEach(t=>{
    if(!t)return;if(/^\s+$/.test(t)){f.append(' ');return}
    const w=document.createElement('span'),i=document.createElement('i');w.className='w';i.textContent=t;i.style.setProperty('--i',c.n++);w.append(i);f.append(w)});
    ch.replaceWith(f)}
  else if(ch.nodeType===1)split(ch,c)})};
const ttls=document.querySelectorAll('main section h2');
ttls.forEach(h=>{h.classList.add('ttl');split(h,{n:0})});
const small=document.querySelectorAll('.est .lead,.est .side p,#tm li,.pf .top p,.pc .hd p,.pr li p,.team>.fict');
small.forEach(e=>e.classList.add('sm'));
watch(ttls);watch(small);
watch(document.querySelectorAll('.est .rv,.fil .rv'));

/* ===== nav: the light sits on the section you are in ===== */
const links=[...document.querySelectorAll('#nav a')];
const navIo=new IntersectionObserver(es=>es.forEach(en=>{if(en.isIntersecting){const id=en.target.id;links.forEach(a=>a.classList.toggle('cur',a.getAttribute('href')==='#'+id))}}),{rootMargin:'-40% 0px -55% 0px'});
['topo','estudio','equipe','projetos','servicos','processo','filosofia','contato'].forEach(id=>navIo.observe(document.getElementById(id)));

/* ===== project view ===== */
const pv=$('#pv'),gal=$('#gal'),lb=$('#lb');
let cur=null,gi=0;
const upd=k=>{gi=k;$('#gc').textContent=`${k+1} de ${cur.g.length}`;$('#th').querySelectorAll('button').forEach((b,j)=>b.classList.toggle('on',j===k))};
const go=k=>{k=Math.max(0,Math.min(cur.g.length-1,k));gal.children[k].scrollIntoView({behavior:reduce?'auto':'smooth',block:'nearest',inline:'center'});upd(k)};
const sizePv=()=>{fitWord($('#pvw'),innerWidth*.86,innerHeight*.2);fitWord($('#nxn'),innerWidth*.72,innerWidth<760?64:128)};
function openP(id){
  const pr=byId(id);if(!pr)return;cur=pr;
  pv.classList.remove('op');
  $('#pvc').textContent=`Projeto ${PR.indexOf(pr)+1} de ${PR.length}`;
  $('#pvn').textContent=pr.n;
  const pi=$('#pvi');const i0=pr.g[0];if(srcsetOf(i0)){pi.srcset=srcsetOf(i0);pi.sizes='(max-width:760px) 230vw, 100vw'}else pi.removeAttribute('srcset');pi.src=fileOf(i0,midW);pi.alt=i0.alt||'';pi.width=i0.largura||1600;pi.height=i0.altura||1067;
  $('#pvw').textContent=pr.w;
  $('#pvd').textContent=pr.d;$('#pvd2').textContent=pr.d2;
  $('#pvf').innerHTML=[['Tipologia',pr.c],['Local',pr.loc],['Área',`<span class="num">${pr.a}</span>`],['Ano',`<span class="num">${pr.y}</span>`],['Materiais',pr.m],['Imagens','Referências do Unsplash']].map(([k,v])=>`<dt>${k}</dt><dd>${v}</dd>`).join('');
  gal.innerHTML=pr.g.map((g,i)=>`<figure><button type="button" data-i="${i}" aria-label="Ampliar: ${esc(g.legenda)}">${img(pr,i,{eager:i<2,sizes:'(max-width:760px) 130vw, 1100px'})}</button><figcaption><span>${esc(g.legenda)}</span>${credit(pr,i)}</figcaption></figure>`).join('');
  $('#th').innerHTML=pr.g.map((g,i)=>`<button type="button" data-i="${i}" aria-label="${esc(g.legenda)}">${img(pr,i,{small:1,alt:''})}</button>`).join('');
  const nx=PR[(PR.indexOf(pr)+1)%PR.length];$('#nxn').textContent=nx.w;$('#nx').dataset.id=nx.id;$('#nx').setAttribute('aria-label','Próximo projeto: '+nx.n);
  if(!pv.open)pv.showModal();
  pv.scrollTop=0;gal.scrollLeft=0;upd(0);sizePv();
  requestAnimationFrame(()=>requestAnimationFrame(()=>pv.classList.add('op')));
  try{if(location.hash.slice(1)!==id)history.replaceState(null,'','#'+id)}catch(_){}
}
pv.addEventListener('close',()=>{try{if(byId(location.hash.slice(1)))history.replaceState(null,'',location.pathname+location.search)}catch(_){}});
$('#pvx').addEventListener('click',()=>pv.close());
function openFrom(id,shot){
  if(!shot||!document.startViewTransition||reduce)return openP(id);
  const cards=[...document.querySelectorAll('.card')],names=cards.map(c=>c.style.viewTransitionName),pi=$('#pvi');
  cards.forEach(c=>c.style.viewTransitionName='none');
  shot.style.viewTransitionName='vao';
  const vt=document.startViewTransition(async()=>{
    shot.style.viewTransitionName='';
    pv.classList.add('morph');openP(id);
    pi.style.viewTransitionName='vao';
    await Promise.race([pi.decode().catch(()=>{}),new Promise(r=>setTimeout(r,400))]);
  });
  vt.finished.finally(()=>{pi.style.viewTransitionName='';cards.forEach((c,i)=>c.style.viewTransitionName=names[i]);pv.classList.remove('morph')});
}
$('#gp').addEventListener('click',()=>go(gi-1));
$('#gn').addEventListener('click',()=>go(gi+1));
$('#th').addEventListener('click',e=>{const b=e.target.closest('button');if(b)go(+b.dataset.i)});
$('#nx').addEventListener('click',e=>openP(e.currentTarget.dataset.id));
let gs;
gal.addEventListener('scroll',()=>{clearTimeout(gs);gs=setTimeout(()=>{const c=gal.scrollLeft+gal.clientWidth/2;let best=0,bd=1e9;[...gal.children].forEach((f,j)=>{const m=f.offsetLeft+f.offsetWidth/2,dd=Math.abs(m-c);if(dd<bd){bd=dd;best=j}});upd(best)},80)});
gal.addEventListener('click',e=>{const b=e.target.closest('button');if(b)openL(+b.dataset.i)});
pv.addEventListener('keydown',e=>{if(e.key==='ArrowRight'){e.preventDefault();go(gi+1)}if(e.key==='ArrowLeft'){e.preventDefault();go(gi-1)}});

/* lightbox */
let li=0;
const showL=k=>{li=(k+cur.g.length)%cur.g.length;$('#lbi').innerHTML=img(cur,li,{eager:1});$('#lbt').textContent=cur.n;$('#lbc').innerHTML=`${esc(cur.g[li].legenda)}. ${credit(cur,li)}`;$('#lbn').textContent=`${li+1} de ${cur.g.length}`};
function openL(k){showL(k);lb.showModal()}
/* the next image enters from the side you are heading to */
const turn=d=>{showL(li+d);if(!reduce)$('#lbi').animate([{opacity:0,translate:`${d*48}px 0`},{opacity:1,translate:'0 0'}],{duration:380,easing:'cubic-bezier(.16,1,.3,1)'})};
lb.addEventListener('close',()=>go(li));
$('#lbx').addEventListener('click',()=>lb.close());
$('#lbp').addEventListener('click',()=>turn(-1));
$('#lbnx').addEventListener('click',()=>turn(1));
lb.addEventListener('keydown',e=>{if(e.key==='ArrowRight'){e.preventDefault();turn(1)}if(e.key==='ArrowLeft'){e.preventDefault();turn(-1)}});
$('#lbi').addEventListener('click',e=>{if(e.target===e.currentTarget)lb.close()});

let rs;addEventListener('resize',()=>{clearTimeout(rs);rs=setTimeout(()=>{sizeHero();if(pv.open)sizePv()},120)});

/* routing: #project-id opens its view */
$('#hgo').addEventListener('click',e=>{const a=e.target.closest('a');if(a){e.preventDefault();openFrom(a.getAttribute('href').slice(1),document.querySelector('.hero img[fetchpriority]'))}});
const route=()=>{const id=location.hash.slice(1);if(byId(id))openP(id)};
addEventListener('hashchange',route);route();

/* mobile menu */
const nav=$('#nav'),mb=$('#mb');
const menu=o=>{nav.classList.toggle('op',o);mb.setAttribute('aria-expanded',o);mb.setAttribute('aria-label',o?'Fechar menu de navegação':'Abrir menu de navegação');mb.textContent=o?'Fechar':'Menu'};
mb.addEventListener('click',()=>menu(!nav.classList.contains('op')));
nav.addEventListener('click',e=>{if(e.target.closest('a'))menu(false)});
addEventListener('keydown',e=>{if(e.key==='Escape'&&nav.classList.contains('op')){menu(false);mb.focus()}});

/* WhatsApp */
const waOk=!!String(WA.numero||'').replace(/\D/g,'');
const wa=$('#wa'),waCt=$('#wa-ct');
if(waOk){wa.href=waCt.href=waUrl(WA.mensagem);setTimeout(()=>wa.classList.add('on'),reduce?0:2600)}
else{wa.hidden=waCt.hidden=true;console.warn('config.js: preencha contato.whatsapp.numero')}

/* formulário: monta a mensagem e abre a conversa no WhatsApp; nada é enviado ou guardado por este site */
const fm=$('#fm');
const err=(id,m)=>{$('#e-'+id).textContent=m;return !m};
fm.addEventListener('submit',e=>{
  e.preventDefault();
  const v=id=>$('#'+id).value.trim();
  const n=v('nome'),em=v('email'),ms=v('msg');
  const ok=[err('nome',n?'':'Informe seu nome.'),err('email',!em||/^[^@\s]+@[^@\s]+\.[^@\s]+$/.test(em)?'':'Informe um e-mail válido, como nome@dominio.com, ou deixe em branco.'),err('msg',ms.length>9?'':'Conte um pouco mais sobre o projeto, em pelo menos uma frase.')].every(Boolean);
  if(!ok){fm.querySelector('.err:not(:empty)')?.previousElementSibling?.focus();return}
  const t=fm.querySelector('input[name=tipo]:checked').value;
  const linhas=[WA.aberturaFormulario.replace('{estudio}',ES.nome),'',`Nome: ${n}`,`Tipo de projeto: ${t}`,v('local')?`Cidade ou região: ${v('local')}`:null,v('area')?`Área aproximada: ${v('area')}`:null,em?`E-mail: ${em}`:null,'',`Mensagem: ${ms}`].filter(x=>x!==null);
  const url=waUrl(linhas.join('\n'));
  window.open(url,'_blank','noopener');
  $('#okm').textContent=`Pronto, ${n.split(' ')[0]}. Abrimos o WhatsApp com a sua mensagem; é só tocar em enviar por lá. Se a janela não abriu, use o link abaixo.`;
  $('#ok-wa').href=url;
  $('#ok').classList.add('on');
  fm.reset();
});
}
