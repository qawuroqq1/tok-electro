{
/* ================== НАСТРОЙКИ ================== */
const CFG = {
  phone: '+7 777 365 45 55',
  wa: '77773654555',
  insta: 'https://www.instagram.com/tok_electro/',
  address: { ru: 'Астана, Койтас 1А/1', kz: 'Астана, Қойтас 1А/1' },
  map: 'https://2gis.kz/astana/search/%D0%9A%D0%BE%D0%B9%D1%82%D0%B0%D1%81%201%D0%B0%2F1',
  // Реквизиты продавца — заполнить (ИП/ТОО и БИН/ИИН). Пока пусто — строка не показывается.
  seller: '',   // например: 'ИП Фамилия И.О.'
  bin: ''       // например: '123456789012'
};

const P = [
  {ral:'CHROME',ru:'Хром',kz:'Хром',fin:'chrome',price:3000,hex:'#C9CDD2',chrome:true},
  {ral:'1013',ru:'Жемчужно-белый',kz:'Інжу-ақ',fin:'texture',price:2200,hex:'#EAE6CA'},
  {ral:'1013',ru:'Жемчужно-белый',kz:'Інжу-ақ',fin:'matt',price:2200,hex:'#EAE6CA'},
  {ral:'1015',ru:'Светлая слоновая кость',kz:'Ашық піл сүйегі',fin:'texture',price:2200,hex:'#E6D690'},
  {ral:'1015',ru:'Светлая слоновая кость',kz:'Ашық піл сүйегі',fin:'gloss',g:'90%',price:2200,hex:'#E6D690'},
  {ral:'1018',ru:'Цинково-жёлтый',kz:'Мырыш-сары',fin:'texture',price:2250,hex:'#FACA30',isNew:true},
  {ral:'1019',ru:'Серо-бежевый',kz:'Сұр-беж',fin:'matt',g:'20%',price:2100,hex:'#A48F7A'},
  {ral:'1023',ru:'Транспортный жёлтый',kz:'Көлік сарысы',fin:'gloss',price:2350,hex:'#F7B500'},
  {ral:'2004',ru:'Чистый оранжевый',kz:'Таза қызғылт сары',fin:'gloss',price:2350,hex:'#E25303'},
  {ral:'2004',ru:'Чистый оранжевый',kz:'Таза қызғылт сары',fin:'matt',price:2350,hex:'#E25303'},
  {ral:'3020',ru:'Транспортный красный',kz:'Көлік қызылы',fin:'gloss',price:2250,hex:'#BB1E10'},
  {ral:'6005',ru:'Зелёный мох',kz:'Мүк жасылы',fin:'gloss',price:2100,hex:'#0F4336'},
  {ral:'7004',ru:'Сигнальный серый',kz:'Сигналдық сұр',fin:'texture',price:2200,hex:'#9C9C9C'},
  {ral:'7005',ru:'Мышино-серый',kz:'Тышқан сұр',fin:'texture',price:2250,hex:'#6B716F',isNew:true},
  {ral:'7016',ru:'Антрацитово-серый',kz:'Антрацит сұр',fin:'gloss',g:'90%',price:2050,hex:'#383E42'},
  {ral:'7016',ru:'Антрацитово-серый',kz:'Антрацит сұр',fin:'matt',g:'20%',price:2150,hex:'#383E42'}
];

/* ================== ТЕКСТЫ RU / KZ ================== */
const T = {
  ru:{
    'nav.home':'Главная','nav.cat':'Каталог','nav.del':'Доставка и оплата','nav.con':'Контакты','wa':'Написать в WhatsApp',
    'fin.all':'Все','fin.texture':'Шагрень','fin.matt':'Мат','fin.gloss':'Глянец','fin.chrome':'Хром',
    'perkg':'/ кг','order':'Заказать','new':'Новинка','search':'Поиск: RAL или цвет',
    'ft.about':'Порошковые краски KRON, стройхимия и товары для ремонта. Оптом и в розницу, Астана.',
    'ft.nav':'Разделы','ft.con':'Контакты','ft.hours':'График работы','ft.privacy':'Политика конфиденциальности',
    'ft.photo':'Фото: Unsplash, Pexels','mon':'Пн – Пт','sat':'Сб – Вс',
    'open.y':'Сейчас открыто','open.n':'Сейчас закрыто — напишите, ответим в рабочее время',
    'seller':'Продавец','bin':'БИН/ИИН','emptyRes':'Ничего не найдено. Напишите нам — подскажем похожий цвет.',
    'msg':'Здравствуйте! Хочу заказать порошковую краску','vol':'Объём: ___ кг','hello':'Здравствуйте! Интересует порошковая краска.'
  },
  kz:{
    'nav.home':'Басты бет','nav.cat':'Каталог','nav.del':'Жеткізу және төлем','nav.con':'Байланыс','wa':'WhatsApp-қа жазу',
    'fin.all':'Барлығы','fin.texture':'Шагрень','fin.matt':'Күңгірт','fin.gloss':'Жылтыр','fin.chrome':'Хром',
    'perkg':'/ кг','order':'Тапсырыс','new':'Жаңа','search':'Іздеу: RAL немесе түс',
    'ft.about':'KRON ұнтақ бояулары, құрылыс химиясы және жөндеуге арналған тауарлар. Көтерме және бөлшек сауда, Астана.',
    'ft.nav':'Бөлімдер','ft.con':'Байланыс','ft.hours':'Жұмыс кестесі','ft.privacy':'Құпиялылық саясаты',
    'ft.photo':'Фото: Unsplash, Pexels','mon':'Дс – Жм','sat':'Сб – Жс',
    'open.y':'Қазір ашық','open.n':'Қазір жабық — жазыңыз, жұмыс уақытында жауап береміз',
    'seller':'Сатушы','bin':'БСН/ЖСН','emptyRes':'Ештеңе табылмады. Бізге жазыңыз — ұқсас түсті ұсынамыз.',
    'msg':'Сәлеметсіз бе! Ұнтақ бояуға тапсырыс бергім келеді','vol':'Көлемі: ___ кг','hello':'Сәлеметсіз бе! Ұнтақ бояу қызықтырады.'
  }
};
let L = 'ru';
try { L = localStorage.getItem('lang') || 'ru'; } catch(e) {}
const t = k => (T[L] && T[L][k]) || T.ru[k] || k;

const esc = s => String(s).replace(/[&<>"']/g, c => ({'&':'&amp;','<':'&lt;','>':'&gt;','"':'&quot;',"'":'&#39;'}[c]));
const fmt = n => n.toLocaleString('ru-RU').replace(/ /g,' ');
const WA_SVG = '<svg viewBox="0 0 24 24" fill="currentColor" aria-hidden="true"><path d="M12 2a10 10 0 0 0-8.6 15.1L2 22l5-1.3A10 10 0 1 0 12 2zm4.5 12.1c-.2-.1-1.5-.7-1.7-.8s-.4-.1-.6.1-.7.8-.8 1-.3.2-.5.1a6.7 6.7 0 0 1-3.3-2.9c-.3-.4.3-.4.7-1.3a.5.5 0 0 0 0-.4l-.8-1.9c-.2-.5-.4-.4-.6-.4h-.5a1 1 0 0 0-.7.3 3 3 0 0 0-.9 2.2 5.2 5.2 0 0 0 1.1 2.7 11.8 11.8 0 0 0 4.5 4c1.7.7 2.3.8 3.2.6a2.7 2.7 0 0 0 1.7-1.2 2.2 2.2 0 0 0 .2-1.2c-.1-.1-.3-.2-.5-.3z"/></svg>';
const ARR = '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" aria-hidden="true"><path d="M5 12h14M13 6l6 6-6 6"/></svg>';
const LOGO = '<svg viewBox="0 0 64 40" fill="none" stroke="currentColor" stroke-width="1.6" aria-hidden="true"><path d="M2 4h26M2 8h26M12 8v30M16 8v30"/><path d="M34 4v34h28M38 4v30h24M38 20h16"/></svg>';

const name = p => p.chrome ? 'KRON CHROME' : 'KRON RAL ' + p.ral;
const finTxt = p => t('fin.' + p.fin) + (p.g ? ' ' + p.g : '');
const waUrl = text => 'https://wa.me/' + CFG.wa + '?text=' + encodeURIComponent(text);
const waP = p => waUrl(t('msg') + ' ' + name(p) + ', ' + finTxt(p).toLowerCase() + '. ' + t('vol'));
const lum = hex => { const n = parseInt(hex.slice(1),16); return .299*(n>>16) + .587*(n>>8&255) + .114*(n&255); };
const tex = p => p.chrome
  ? 'linear-gradient(115deg,#6d7278 0%,#f4f6f8 22%,#8a9097 40%,#e9ecef 58%,#5d6268 78%,#d7dbdf 100%)'
  : p.fin === 'texture'
    ? 'radial-gradient(circle at 30% 30%,rgba(255,255,255,.16) 0 1.4px,transparent 2px) 0 0/7px 7px,radial-gradient(circle at 70% 65%,rgba(0,0,0,.2) 0 1.5px,transparent 2px) 0 0/9px 9px'
    : 'none';

function card(p, i){
  const ink = (p.chrome || lum(p.hex) > 160) ? '#151515' : '#fff';
  const gl = p.fin === 'gloss' || p.chrome ? '.5' : p.fin === 'matt' ? '.06' : '.18';
  return `<article class="card rv" data-fin="${p.fin}" data-q="${esc((p.ral+' '+p.ru+' '+p.kz).toLowerCase())}">
    <div class="chip" style="--sw:${p.hex};--tex:${tex(p)};--gl:${gl};--t:${ink}">
      <div class="tags"><span class="tag">${esc(finTxt(p))}</span>${p.isNew?`<span class="tag new">${esc(t('new'))}</span>`:''}</div>
      <span class="ral">${p.chrome?'CHROME':'RAL '+p.ral}</span>
    </div>
    <div class="cb">
      <span class="br">KRON</span>
      <h3>${p.chrome?'Chrome':'RAL '+p.ral}</h3>
      <span class="nm">${esc(L==='kz'?p.kz:p.ru)}</span>
      <div class="bot">
        <span class="pr">${fmt(p.price)} ₸ <small>${esc(t('perkg'))}*</small></span>
        <a class="order" href="${waP(p)}" target="_blank" rel="noopener">${WA_SVG}${esc(t('order'))}</a>
      </div>
    </div>
  </article>`;
}

/* ================== ШАПКА И ПОДВАЛ ================== */
const page = document.body.dataset.page;
const links = [['index.html','nav.home','home'],['catalog.html','nav.cat','cat'],['delivery.html','nav.del','del'],['contacts.html','nav.con','con']];
function header(){
  return `<header class="hd${page!=='home'?' solid':''}" id="hd"><div class="wrap">
    <a href="index.html" class="logo" aria-label="TOK ELECTRO">${LOGO}<b>TOK ELECTRO</b></a>
    <nav class="menu" id="menu">${links.map(l=>`<a href="${l[0]}" class="${l[2]===page?'on':''}">${esc(t(l[1]))}</a>`).join('')}</nav>
    <div class="lang" role="group" aria-label="Язык / Тіл"><button data-l="ru" class="${L==='ru'?'on':''}">RU</button><button data-l="kz" class="${L==='kz'?'on':''}">KZ</button></div>
    <a class="btn btn-w" href="${waUrl(t('hello'))}" target="_blank" rel="noopener">${WA_SVG}${esc(t('wa'))}</a>
    <button class="burger" id="burger" aria-label="Меню"><i></i></button>
  </div></header>`;
}
function footer(){
  const req = CFG.seller ? `<span>${esc(t('seller'))}: ${esc(CFG.seller)}${CFG.bin?`, ${esc(t('bin'))} ${esc(CFG.bin)}`:''}</span>` : '';
  return `<footer class="ft"><div class="wrap">
    <div class="ft-top">
      <div><a href="index.html" class="logo">${LOGO}<b>TOK ELECTRO</b></a><p class="about">${esc(t('ft.about'))}</p></div>
      <div><h4>${esc(t('ft.nav'))}</h4><ul>${links.map(l=>`<li><a href="${l[0]}">${esc(t(l[1]))}</a></li>`).join('')}</ul></div>
      <div><h4>${esc(t('ft.con'))}</h4><ul>
        <li><a href="tel:+77773654555">${CFG.phone}</a></li>
        <li><a href="https://wa.me/${CFG.wa}" target="_blank" rel="noopener">WhatsApp</a></li>
        <li><a href="${CFG.insta}" target="_blank" rel="noopener">Instagram @tok_electro</a></li>
        <li><a href="${CFG.map}" target="_blank" rel="noopener">${esc(CFG.address[L])}</a></li></ul></div>
      <div><h4>${esc(t('ft.hours'))}</h4><ul><li>${esc(t('mon'))}: 8:00 – 18:30</li><li>${esc(t('sat'))}: 9:00 – 17:00</li></ul></div>
    </div>
    <div class="ft-bot">
      <span>© ${new Date().getFullYear()} TOK ELECTRO · ${esc(CFG.address[L])}</span>
      ${req}
      <a href="privacy.html">${esc(t('ft.privacy'))}</a>
      <span>${esc(t('ft.photo'))}</span>
    </div>
  </div></footer>
  <a class="fab" href="${waUrl(t('hello'))}" target="_blank" rel="noopener" aria-label="WhatsApp">${WA_SVG}</a>`;
}
document.body.insertAdjacentHTML('afterbegin', header());
document.body.insertAdjacentHTML('beforeend', footer());

/* static translations in page markup: <x data-ru="" data-kz=""> */
document.querySelectorAll('[data-kz]').forEach(el=>{
  if(!el.dataset.ru) el.dataset.ru = el.innerHTML;
  el.innerHTML = L==='kz' ? el.dataset.kz : el.dataset.ru;
});
document.documentElement.lang = L==='kz' ? 'kk' : 'ru';
document.querySelectorAll('.lang button').forEach(b=>b.addEventListener('click',()=>{
  try { localStorage.setItem('lang', b.dataset.l); } catch(e) {}
  location.reload();
}));
document.querySelectorAll('[data-wa]').forEach(a=>{a.href = waUrl(t('hello')); a.target='_blank'; a.rel='noopener';});
document.querySelectorAll('[data-addr]').forEach(el=>el.textContent = CFG.address[L]);

const hd = document.getElementById('hd');
if(page==='home'){ const f=()=>hd.classList.toggle('s', scrollY>40); addEventListener('scroll',f,{passive:true}); f(); }
const menu = document.getElementById('menu');
document.getElementById('burger').addEventListener('click',()=>menu.classList.toggle('open'));

/* ================== RAL-полоса ================== */
document.querySelectorAll('[data-fan]').forEach(el=>{
  const set = [8,10,5,11,14,7,1,3,12,13,6,0];
  el.innerHTML = set.map(i=>{const p=P[i];const ink=(p.chrome||lum(p.hex)>160)?'#151515':'#fff';
    return `<a href="catalog.html" style="--sw:${p.chrome?'linear-gradient(115deg,#6d7278,#f4f6f8 35%,#8a9097 60%,#e9ecef)':p.hex};--t:${ink}" aria-label="${name(p)}"><span>${p.chrome?'CHROME':p.ral}</span></a>`}).join('');
});

/* ================== Каталог ================== */
const grid = document.getElementById('grid');
if(grid){
  const limit = +grid.dataset.limit || 0;
  const items = limit ? [8,14,10,1].map(i=>[P[i],i]) : P.map((p,i)=>[p,i]);
  grid.innerHTML = items.map(([p,i])=>card(p,i)).join('');
  const fl = document.getElementById('filters'), q = document.getElementById('q'), empty = document.getElementById('empty');
  if(fl){
    fl.innerHTML = ['all','texture','matt','gloss','chrome'].map((f,k)=>`<button data-f="${f}" class="${k?'':'on'}">${esc(t('fin.'+f))}</button>`).join('');
    q.placeholder = t('search');
    let cur='all';
    const apply=()=>{const s=q.value.trim().toLowerCase();let n=0;
      grid.querySelectorAll('.card').forEach(c=>{const ok=(cur==='all'||c.dataset.fin===cur)&&(!s||c.dataset.q.includes(s));c.style.display=ok?'':'none';if(ok){n++;c.classList.add('in')}});
      empty.textContent=t('emptyRes');empty.style.display=n?'none':'block';};
    fl.addEventListener('click',e=>{const b=e.target.closest('button');if(!b)return;cur=b.dataset.f;fl.querySelectorAll('button').forEach(x=>x.classList.toggle('on',x===b));apply();});
    q.addEventListener('input',apply);
  }
}

/* ================== Сейчас открыто ================== */
document.querySelectorAll('[data-open]').forEach(el=>{
  try{
    const d = new Date(new Date().toLocaleString('en-US',{timeZone:'Asia/Almaty'}));
    const day=d.getDay(), m=d.getHours()*60+d.getMinutes();
    const [a,b] = (day===0||day===6)?[540,1020]:[480,1110];
    const yes = m>=a && m<b;
    el.className = 'open' + (yes?' yes':'');
    el.innerHTML = '<i></i>' + esc(t(yes?'open.y':'open.n'));
  }catch(e){ el.remove(); }
});

/* ================== Появление при прокрутке ================== */
const io = new IntersectionObserver(es=>es.forEach(e=>{ if(e.isIntersecting){ e.target.classList.add('in'); io.unobserve(e.target); } }),{threshold:.1,rootMargin:'0px 0px -30px 0px'});
document.querySelectorAll('.rv').forEach((el,i)=>{ if(el.classList.contains('card')) el.style.transitionDelay=(i%4)*.07+'s'; io.observe(el); });

/* ================== АНИМАЦИИ ================== */
const RM = matchMedia('(prefers-reduced-motion: reduce)').matches;

/* прелоадер — один раз за сессию */
let showPre = !RM;
try { if (sessionStorage.getItem('pre')) showPre = false; sessionStorage.setItem('pre','1'); } catch(e) {}
const START = showPre ? 1250 : 80;
if (showPre) {
  const cols = ['#E25303','#BB1E10','#FACA30','#0F4336','#383E42','#EAE6CA'];
  document.body.insertAdjacentHTML('beforeend', `<div id="pre"><div class="bars">${cols.map((c,k)=>`<i style="--b:${c};--k:${k}"></i>`).join('')}</div>
    <div class="pl"><svg viewBox="0 0 64 40" fill="none" stroke="#fff" stroke-width="1.4"><path d="M2 4h26M2 8h26M12 8v30M16 8v30"/><path d="M34 4v34h28M38 4v30h24M38 20h16"/></svg><b>TOK ELECTRO</b></div></div>`);
  const pre = document.getElementById('pre');
  setTimeout(()=>pre.classList.add('go'), 950);
  setTimeout(()=>pre.remove(), 2300);
} else document.body.classList.add('no-pre');

/* заголовок по словам */
document.querySelectorAll('h1').forEach(h=>{
  if (RM) return;
  const words = h.textContent.trim().split(/\s+/);
  h.innerHTML = words.map((w,i)=>`<span class="sw"><span style="transition-delay:${i*70}ms">${esc(w)}</span></span>`).join(' ');
  setTimeout(()=>h.classList.add('split-in'), START);
});

/* полоса RAL — по очереди */
document.querySelectorAll('.fan a').forEach((a,k)=>a.style.setProperty('--k',k));

/* бегущая строка на главной */
const heroEl = document.querySelector('.hero');
if (heroEl) {
  const words = [['RAL 2004','#E25303'],['KRON','#fff'],['RAL 7016','#383E42'],[L==='kz'?'Шагрень':'Шагрень','#9C9C9C'],['RAL 3020','#BB1E10'],[L==='kz'?'Жылтыр':'Глянец','#F7B500'],['RAL 6005','#0F4336'],[L==='kz'?'Күңгірт':'Мат','#A48F7A'],['CHROME','#C9CDD2'],['RAL 1013','#EAE6CA']];
  const one = words.map(([w,c])=>`<span>${esc(w)}<i style="--d:${c}"></i></span>`).join('');
  heroEl.insertAdjacentHTML('afterend', `<div class="ticker" aria-hidden="true"><div class="tr">${one}${one}</div></div>`);
}

/* порошковая пыль: герой и шапки страниц */
const DUST = {rgb:null};
function powder(host, N){
  const cv=document.createElement('canvas'); host.prepend(cv);
  const x=cv.getContext('2d'); let W=0,H=0,dpr=Math.min(devicePixelRatio||1,2),run=true;
  const cols=[[226,83,3],[255,140,60],[250,202,48],[255,255,255]];
  const rs=()=>{W=host.clientWidth;H=host.clientHeight;cv.width=W*dpr;cv.height=H*dpr;x.setTransform(dpr,0,0,dpr,0,0)};
  rs(); addEventListener('resize',rs);
  const parts=[]; for(let i=0;i<N;i++){const c=cols[Math.random()*4|0];parts.push({x:Math.random()*W,y:Math.random()*H,r:Math.random()*1.8+.3,vx:Math.random()*.35+.05,vy:-(Math.random()*.25+.03),a:Math.random()*.5+.1,c:c.slice(),base:c,p:Math.random()*6})}
  new IntersectionObserver(([e])=>{run=e.isIntersecting; if(run) loop();}).observe(host);
  function loop(){
    if(!run) return;
    x.clearRect(0,0,W,H);
    for(const p of parts){
      p.x+=p.vx; p.y+=p.vy; p.p+=.02;
      if(p.x>W+10) p.x=-10; if(p.y<-10){p.y=H+10;p.x=Math.random()*W}
      const tg = (DUST.rgb && p.base!==cols[3]) ? DUST.rgb : p.base;
      for(let k=0;k<3;k++) p.c[k]+=(tg[k]-p.c[k])*.04;
      const al=p.a*(.6+.4*Math.sin(p.p));
      x.beginPath(); x.fillStyle=`rgba(${p.c[0]|0},${p.c[1]|0},${p.c[2]|0},${al})`; x.arc(p.x,p.y,p.r,0,7); x.fill();
    }
    requestAnimationFrame(loop);
  }
}
if(!RM){
  if(heroEl) powder(heroEl, innerWidth<700?60:130);
  document.querySelectorAll('.ph-hd').forEach(h=>{ h.insertAdjacentHTML('afterbegin','<div class="glow"></div>'); powder(h, innerWidth<700?40:90); });
}
/* полоска RAL внизу шапок внутренних страниц */
document.querySelectorAll('.ph-hd').forEach(h=>{ if(document.body.dataset.page==='privacy') return;
  h.insertAdjacentHTML('beforeend','<div class="fan" data-fan2></div>');
  const set=[8,10,5,11,14,7,1,3,12,13,6,0];
  h.querySelector('[data-fan2]').innerHTML=set.map((i,k)=>{const p=P[i];return `<a href="catalog.html" style="--k:${k};--sw:${p.chrome?'linear-gradient(115deg,#6d7278,#f4f6f8 35%,#8a9097 60%,#e9ecef)':p.hex}" aria-label="${name(p)}"></a>`}).join('');
});

/* параллакс фото в шапках + полоса прогресса */
const pImgs = [...document.querySelectorAll('.hero>img,.ph-hd>img')];
const prog = document.createElement('div'); prog.className='prog'; document.body.appendChild(prog);
let ticking=false;
addEventListener('scroll',()=>{ if(ticking) return; ticking=true; requestAnimationFrame(()=>{
  const y=scrollY, max=document.documentElement.scrollHeight-innerHeight;
  prog.style.transform=`scaleX(${max>0?y/max:0})`;
  if(!RM) pImgs.forEach(im=>{ if(y<innerHeight*1.2){ im.style.animation='none'; im.style.transform=`translateY(${y*.3}px) scale(${1+y*.0002})`; } });
  ticking=false; }); },{passive:true});

/* счётчики */
const cio = new IntersectionObserver(es=>es.forEach(e=>{
  if(!e.isIntersecting) return; cio.unobserve(e.target);
  const el=e.target, m=el.textContent.match(/^(\d+)(.*)$/); if(!m || RM) return;
  const to=+m[1], tail=m[2], t0=performance.now(), d=1400;
  const step=n=>{const k=Math.min(1,(n-t0)/d), v=Math.round(to*(1-Math.pow(1-k,3))); el.textContent=v+tail; if(k<1) requestAnimationFrame(step)};
  requestAnimationFrame(step);
}),{threshold:.6});
document.querySelectorAll('.facts b').forEach(b=>cio.observe(b));

/* подсветка карточек за курсором */
document.addEventListener('pointermove',e=>{
  const c=e.target.closest&&e.target.closest('.card'); if(!c) return;
  const r=c.getBoundingClientRect(); c.style.setProperty('--mx',(e.clientX-r.left)+'px'); c.style.setProperty('--my',(e.clientY-r.top)+'px');
});

/* магнитные кнопки */
if(!RM && matchMedia('(hover:hover)').matches){
  document.querySelectorAll('.btn-c,.cta .btn-w,.fab').forEach(b=>{
    b.classList.add('mag');
    b.addEventListener('pointermove',e=>{const r=b.getBoundingClientRect();b.style.transform=`translate(${(e.clientX-r.left-r.width/2)*.18}px,${(e.clientY-r.top-r.height/2)*.25}px)`});
    b.addEventListener('pointerleave',()=>b.style.transform='');
  });
}

/* плавный переход между страницами */
document.addEventListener('click',e=>{
  const a=e.target.closest('a'); if(!a||e.ctrlKey||e.metaKey||e.shiftKey||a.target==='_blank') return;
  const h=a.getAttribute('href')||''; if(!/^[\w-]+\.html$/.test(h)) return;
  e.preventDefault(); document.body.classList.add('leave'); setTimeout(()=>location.href=h,300);
});
addEventListener('pageshow',()=>document.body.classList.remove('leave'));

/* 3D-наклон карточек + цвет пыли/свечения в шапке под цвет карточки */
const glow=document.querySelector('.ph-hd .glow');
const hexRgb=h=>{const n=parseInt(h.slice(1),16);return [n>>16,n>>8&255,n&255]};
if(!RM && matchMedia('(hover:hover)').matches){
  document.querySelectorAll('.card').forEach(c=>{
    c.addEventListener('pointerenter',()=>{
      c.classList.add('tilt');
      const sw=getComputedStyle(c.querySelector('.chip')).getPropertyValue('--sw').trim();
      if(/^#[0-9a-f]{6}$/i.test(sw)){ DUST.rgb=hexRgb(sw); if(glow){const [r,g,b]=DUST.rgb;glow.style.setProperty('--g',`rgba(${r},${g},${b},.5)`)} }
    });
    c.addEventListener('pointermove',e=>{const r=c.getBoundingClientRect(),px=(e.clientX-r.left)/r.width-.5,py=(e.clientY-r.top)/r.height-.5;
      c.style.transform=`perspective(900px) rotateY(${px*10}deg) rotateX(${-py*10}deg) translateY(-6px)`});
    c.addEventListener('pointerleave',()=>{c.classList.remove('tilt');c.style.transform='';});
  });
}

/* анимация карточек при смене фильтра / поиска */
const fl2=document.getElementById('filters'), q2=document.getElementById('q');
const repop=()=>{ if(RM) return; let k=0; document.querySelectorAll('#grid .card').forEach(c=>{ if(c.style.display==='none') return; c.classList.remove('pop'); void c.offsetWidth; c.style.setProperty('--d',(k++*0.04)+'s'); c.classList.add('pop'); }); };
if(fl2) fl2.addEventListener('click',e=>{ if(e.target.closest('button')) requestAnimationFrame(repop); });
if(q2) q2.addEventListener('input',()=>requestAnimationFrame(repop));

/* иконки рисуются линией */
document.querySelectorAll('.step .ic svg,.ibox h3 svg,.cline .ic svg,.eyebrow+svg').forEach(s=>{
  s.classList.add('draw'); s.querySelectorAll('path,circle,rect').forEach(el=>el.setAttribute('pathLength','1'));
  if(!s.closest('.rv')){ io.observe(s); s.classList.add('rv'); s.style.opacity=1; s.style.transform='none'; }
});

/* метка на карте */
document.querySelectorAll('.map').forEach(m=>m.insertAdjacentHTML('afterbegin','<div class="pin"><svg viewBox="0 0 24 24"><path d="M12 2a7 7 0 0 0-7 7c0 5.3 7 13 7 13s7-7.7 7-13a7 7 0 0 0-7-7zm0 9.5A2.5 2.5 0 1 1 12 6.5a2.5 2.5 0 0 1 0 5z"/></svg></div>'));
}
