'use strict';
const DIRECTORY = [
 [
  "Главная",
  "index.html",
  "лаки бир лакибир lucky bear luckybear гид"
 ],
 [
  "Каталог игр",
  "games.html",
  "слоты live быстрые игры избранное казино"
 ],
 [
  "Калькулятор оборота",
  "bonus.html#calculator",
  "бонус вейджер расчёт проценты"
 ],
 [
  "Условия бонусов",
  "bonus.html#rules",
  "бонусы срок депозит вывод"
 ],
 [
  "Проверка промокода",
  "promo.html#check",
  "промокоды акция код купон"
 ],
 [
  "Приложение для телефона",
  "app.html",
  "андроид айфон скачать android iphone ios apk мобильный"
 ],
 [
  "Вход и проверка адреса",
  "mirror.html",
  "зеркало домен официальный сайт вход"
 ],
 [
  "Частые вопросы",
  "faq.html",
  "ответы faq"
 ],
 [
  "Отзывы",
  "reviews.html",
  "отзывы опыт"
 ],
 [
  "Шаблоны обращений",
  "contacts.html#help",
  "контакты поддержка помощь самоограничение"
 ],
 [
  "Настройки аналитики",
  "privacy.html#data",
  "метрика данные конфиденциальность"
 ],
 [
  "Mines",
  "games.html#mines",
  "100HP Gaming Быстрые Поле из закрытых клеток. Под частью из них скрыты мины. Безопасная клетка меняет коэффициент, а мина завершает раунд с потерей ставки. мины минёр сапёр майнс"
 ],
 [
  "Crazy Time",
  "games.html#crazy-time",
  "Evolution Live Ведущий вращает большое колесо с числами и четырьмя специальными секторами. В зависимости от результата основной раунд может смениться отдельной мини-игрой. крэйзи крейзи тайм колесо"
 ],
 [
  "Anubis Wrath",
  "games.html#anubis-wrath",
  "PG Soft Слот Слот с египетской тематикой. Сочетания символов оцениваются по таблице выплат. В игре есть особые символы и режим бесплатных вращений. анубис гнев анубиса"
 ],
 [
  "Tower Rush",
  "games.html#tower-rush",
  "Galaxsys Быстрые Игра с растущей башней. Каждый новый этаж меняет коэффициент. Если башня рушится до завершения раунда игроком, ставка теряется. башня башни тауэр раш"
 ],
 [
  "Wild Bounty Showdown",
  "games.html#wild-bounty-showdown",
  "PG Soft Слот Слот в стилистике вестерна. После выигрышного сочетания часть символов исчезает, а на их место выпадают новые. Такие последовательности называют каскадами. вайлд баунти шоудаун"
 ],
 [
  "Speed Roulette",
  "games.html#speed-roulette",
  "Evolution Live Рулетка с видеотрансляцией и коротким интервалом между раундами. Результат определяет ячейка, в которой останавливается шарик. рулетка спид"
 ],
 [
  "Это официальный сайт Lucky Bear?",
  "faq.html#site",
  "вопросы Это официальный сайт Lucky Bear?"
 ],
 [
  "Есть ли действующий промокод Лаки Бир?",
  "faq.html#code",
  "вопросы Есть ли действующий промокод Лаки Бир?"
 ],
 [
  "Что значит вейджер ×20?",
  "faq.html#wager",
  "вопросы Что значит вейджер ×20?"
 ],
 [
  "Почему при входе открывается другой адрес?",
  "faq.html#entry",
  "вопросы Почему при входе открывается другой адрес?"
 ],
 [
  "Можно ли запустить игру из каталога?",
  "faq.html#cover",
  "вопросы Можно ли запустить игру из каталога?"
 ],
 [
  "Где скачать приложение Lucky Bear?",
  "faq.html#app",
  "вопросы Где скачать приложение Lucky Bear?"
 ],
 [
  "Где хранится избранное?",
  "faq.html#save",
  "вопросы Где хранится избранное?"
 ],
 [
  "Как работают партнёрские ссылки?",
  "faq.html#partner-links",
  "вопросы Как работают партнёрские ссылки?"
 ],
 [
  "Куда обращаться при проблемах со счётом?",
  "faq.html#support",
  "вопросы Куда обращаться при проблемах со счётом?"
 ],
 [
  "Что делать, если сложно остановиться?",
  "faq.html#responsible",
  "вопросы Что делать, если сложно остановиться?"
 ]
];
(() => {
  const one = (query, root = document) => root.querySelector(query);
  const all = (query, root = document) => Array.from(root.querySelectorAll(query));
  const id = name => document.getElementById(name);
  const read = (key, fallback) => {
    try {return localStorage.getItem('lb.north.'+key) ?? fallback;} catch {return fallback;}
  };
  const save = (key, value) => {
    try {localStorage.setItem('lb.north.'+key,value); return true;} catch {return false;}
  };
  const clean = value => value.toLowerCase().replace(/ё/g,'е').replace(/[^a-zа-я0-9]+/gi,' ').trim();
  const matches = (query, content) => {
    const text = clean(content);
    return clean(query).split(' ').every(word => text.includes(word));
  };
  const menu = id('menu'), toggle=id('hamburger');
  function menuState(visible) {
    menu.classList.toggle('expanded',visible);
    toggle.setAttribute('aria-expanded',String(visible));
  }
  toggle.addEventListener('click',()=>menuState(!menu.classList.contains('expanded')));
  document.addEventListener('click',event=>{
    if(!toggle.contains(event.target)) menuState(false);
    const close=event.target.closest('[data-close]');
    if(close) close.closest('dialog').close();
  });
  document.addEventListener('keydown',e=>{
    if(e.key==='Escape' && menu.classList.contains('expanded')) {menuState(false);toggle.focus();}
  });
  document.addEventListener('focusin',e=>{
    if(!e.target.closest('header')) menuState(false);
  });
  for(const dialog of all('dialog')) {
    dialog.addEventListener('click',e=>{
      if(e.target!==dialog) return;
      const bounds=dialog.getBoundingClientRect();
      if(e.clientX<bounds.left||e.clientY<bounds.top||e.clientX>bounds.right||e.clientY>bounds.bottom) dialog.close();
    });
  }
  function openDialog(dialog) {
    menuState(false);
    for (const other of all('dialog[open]')) if(other!==dialog) other.close();
    if(!dialog.open) dialog.showModal();
    dialog.scrollTop=0;
  }

  const q=id('q'), result=id('results'), modal=id('search');
  // On the home page the shortcuts and the search box use the same answer index.
  const topics = new Map();
  for (const group of all('.related-queries')) {
    const links = JSON.parse(group.dataset.matches).map(([path,title]) => [title,path]);
    for (const a of all('.query-link',group)) {
      const term = one('span',a).textContent.trim();
      topics.set(clean(term),links);
      a.addEventListener('click',event=>{
        if(event.button!==0 || event.ctrlKey || event.altKey || event.metaKey || event.shiftKey)return;
        event.preventDefault();
        openSearch(term);
      });
    }
  }
  function showResults(){
    const words=clean(q.value);
    let entries;
    if(!words) entries=DIRECTORY.slice(1,7);
    else if(topics.has(words)) entries=topics.get(words);
    else {
      entries=DIRECTORY.filter(([title,path,keys])=>matches(words,title+' '+keys+' лаки бир lucky bear'));
      const seen=new Set(entries.map(([,url])=>url));
      for(const [term,links] of topics){
        if(!matches(words,term))continue;
        for(const item of links){
          if(!seen.has(item[1])){
            entries.push(item);
            seen.add(item[1]);
          }
        }
      }
    }
    result.replaceChildren();
    for(const [title,href] of entries){
      const a=document.createElement('a');
      a.href=href;a.textContent=title;
      a.addEventListener('click',()=>{
        modal.close();
        if(a.pathname===location.pathname && a.hash===location.hash) reveal();
      });
      result.append(a);
    }
    if(!entries.length) result.textContent='Совпадений нет. Попробуйте «вход», «бонус» или название игры.';
  }
  function openSearch(term=''){
    q.value=term;showResults();openDialog(modal);q.focus();
  }
  id('search-btn').addEventListener('click',()=>openSearch());
  document.addEventListener('keydown',e=>{
    if(e.key==='/'&&!e.ctrlKey&&!e.altKey&&!e.metaKey&&!one('dialog[open]')&&!e.target.closest('input,textarea,select')){
      e.preventDefault();id('search-btn').click();
    }
  });
  q.addEventListener('input',showResults);
  q.addEventListener('keydown',e=>{
    if(e.key==='Enter'){e.preventDefault();one('a',result)?.click();}
  });

  if(id('catalog')){
    const games=all('.game');
    const keys=games.map(card=>card.dataset.key);
    const favoriteSet=()=>{
      try {return new Set(JSON.parse(read('favorites','[]')).filter(key=>keys.includes(key)));}
      catch {return new Set();}
    };
    let favorites=favoriteSet(), group='all';
    function refresh(){
      all('[data-filter]').forEach(b=>b.setAttribute('aria-pressed', String(group===b.dataset.filter)));
      all('[data-fav]').forEach(b=>{
        const selected=favorites.has(b.dataset.fav);
        b.setAttribute('aria-pressed',String(selected));
        b.title=selected?'Убрать из избранного':'В избранное';
      });
      let count=0;
      games.forEach(card=>{
        const show=group==='all'||card.dataset.category===group||(group==='liked'&&favorites.has(card.dataset.key));
        card.hidden=!show;if(show)count++;
      });
      id('empty').hidden=count>0;
      id('filter-status').textContent='Игр в подборке — '+count;
    }
    all('[data-filter]').forEach(b=>b.addEventListener('click',()=>{group=b.dataset.filter;refresh();}));
    id('all').addEventListener('click',()=>{group='all';refresh();one('[data-filter="all"]').focus();});
    all('[data-fav]').forEach(b=>b.addEventListener('click',()=>{
      const key=b.dataset.fav;
      if(favorites.has(key)) favorites.delete(key);else favorites.add(key);
      save('favorites',JSON.stringify([...favorites]));refresh();
      if(group==='liked'&&b.closest('.game')?.hidden) one('[data-filter="liked"]').focus();
    }));
    window.addEventListener('storage',e=>{if(e.key==='lb.north.favorites'){favorites=favoriteSet();refresh();}});
    window.addEventListener('pageshow',e=>{if(e.persisted){favorites=favoriteSet();refresh();}});
    refresh();
  }

  const faq=id('faq-search');
  function filterFaq(){
    let count=0;
    all('.faq-group').forEach(group=>{
      const items=all('details',group);
      items.forEach(item=>{
        item.hidden=!matches(faq.value,item.textContent);
        if(!item.hidden)count++;
      });
      group.hidden=items.every(d=>d.hidden);
    });
    id('faq-msg').textContent=faq.value.trim()?(count?'Найдено ответов — '+count:'Ничего не найдено. Попробуйте другое слово.'):'';
  }
  if(faq) faq.addEventListener('input',filterFaq);
  function reveal(){
    if(!location.hash)return;
    const target=id(location.hash.slice(1));if(!target)return;
    if(target.matches('details')){
      if(faq){faq.value='';filterFaq();}
      target.open=true;target.scrollIntoView({block:'start'});
    }
  }
  window.addEventListener('hashchange',reveal);
  reveal();

  if(id('check')){
    const items=all('.point input');
    function tick(){
      let n=items.filter(p=>p.checked).length;
      id('meter-text').textContent='Проверено '+n+' из '+items.length;
      id('meter').value=n;
      id('clear').disabled=n===0;
      id('complete').hidden=n!==items.length;
    }
    items.forEach(el=>el.addEventListener('change',tick));
    id('clear').addEventListener('click',()=>{items.forEach(el=>el.checked=false);tick();items[0].focus();});
    window.addEventListener('pageshow',tick);tick();
  }
  if(id('android')){
    all('[data-system]').forEach(b=>b.addEventListener('click',()=>{
      all('[data-system]').forEach(tab=>{
        const active=b===tab;
        tab.setAttribute('aria-pressed',String(active));
        id(tab.dataset.system).hidden=!active;
      });
    }));
  }

  if(id('issue')){
    const letters={
      login:id('letter').value,
      promo:'Здравствуйте! Где найти полные правила акции? Подскажите срок действия, базу расчёта оборота и ограничения на вывод. Прошу прислать ссылку на актуальные условия.',
      balance:'Здравствуйте! Нужна помощь со статусом операции. Подскажите, как проверить его в личном кабинете и каким защищённым способом передать номер операции.',
      limit:'Здравствуйте! Прошу сообщить, как установить самоограничение на участие в азартных играх и отключить рекламные сообщения. Какие шаги для этого требуются?'
    };
    const letter=id('letter'), status=id('copy-status');
    const select=()=>{letter.value=letters[id('issue').value];status.textContent='';};
    id('issue').addEventListener('change',select);
    window.addEventListener('pageshow',select);
    id('copy').addEventListener('click',async()=>{
      try{await navigator.clipboard.writeText(letter.value);status.textContent='Текст скопирован.';}
      catch{
        letter.focus();letter.select();
        let ok=false;
        try{ok=document.execCommand('copy');}catch{}
        status.textContent=ok?'Текст скопирован.':'Текст выделен. Выберите «Копировать» в меню устройства.';
      }
    });
  }

  function toNumber(s,max) {
    const str=s.trim().replace(',','.');
    const value=/^\d{1,7}(?:\.\d{1,2})?$/.test(str)?Number(str):NaN;
    return value>0 && value<=max?value:NaN;
  }
  function turnover(bonus,deposit,factor,share){
    return (bonus+deposit)*factor*100/share;
  }
  if(id('math')){
    const form=id('math'), fields=form.elements;
    const readNumber=(f,max)=>{
      const n=toNumber(f.value,max);f.setAttribute('aria-invalid',String(!Number.isFinite(n)));return n;
    };
    const fmt=(n,places=4)=>n.toLocaleString('ru-RU',{maximumFractionDigits:places});
    function calculate(){
      const both=fields.base.value==='both';
      fields.deposit.disabled=!both;
      id('dep-field').hidden=!both;
      const b=readNumber(fields.bonus,1000000), d=both?readNumber(fields.deposit,1000000):0;
      const m=readNumber(fields.factor,1000), share=readNumber(fields.share,100);
      const amount=turnover(b,d,m,share);
      const ok=Number.isFinite(amount);
      id('invalid').hidden=ok;
      if(!ok){
        id('total').textContent='—';id('formula').textContent='';
        id('invalid').textContent=!Number.isFinite(share)?'Доля должна быть от 0,01 до 100%. При нулевом зачёте условие невыполнимо.':!Number.isFinite(m)?'Введите множитель от 0,01 до 1000.':'Введите сумму от 0,01 до 1 000 000 BYN. Допустимы два знака после запятой.';
        return;
      }
      const base=both?'('+fmt(b)+' + '+fmt(d)+')':fmt(b);
      const approximate=Math.abs(Math.round(amount*100)/100-amount)>1e-7;
      const value=fmt(amount,2)+' BYN';
      id('total').textContent=amount<0.01?'< 0,01 BYN':(approximate?'≈ ':'')+value;
      id('formula').textContent=base+' × '+fmt(m)+' ÷ '+fmt(share/100)+(amount<.01?' < 0,01 BYN':(approximate?' ≈ ':' = ')+value);
    }
    form.addEventListener('input',calculate);
    form.addEventListener('reset',()=>requestAnimationFrame(calculate));
    form.addEventListener('submit',e=>e.preventDefault());
    window.addEventListener('pageshow',calculate);calculate();
  }

  const analyticsId=window.LUCKY_BEAR_METRIKA;
  const production=Number.isSafeInteger(analyticsId) && analyticsId>0 && ['luckybearpro.tech','www.luckybearpro.tech'].includes(location.hostname) && location.protocol==='https:';
  let choice=read('analytics','');
  const prefs=id('prefs'), banner=id('consent');
  let enabled=false;
  function startAnalytics(){
    if(!production || choice!=='yes'||enabled)return;
    enabled=true;
    const ym=window.ym=window.ym||function(){(ym.a=ym.a||[]).push(arguments);};
    ym.l=Date.now();
    const s=document.createElement('script');
    s.async=true;s.src='https://mc.yandex.ru/metrika/tag.js?id='+analyticsId;document.head.appendChild(s);
    ym(analyticsId,'init',{webvisor:false,trackLinks:false,clickmap:false,accurateTrackBounce:true});
  }
  function external(e){
    if(!enabled||!e.isTrusted||e.defaultPrevented||e.altKey)return;
    if(e.button!==(e.type==='auxclick'?1:0))return;
    try{window.ym(analyticsId,'extLink',e.currentTarget.href);}catch{}
  }
  for(const link of all('a[data-partner]')){
    link.addEventListener('click',external);
    link.addEventListener('auxclick',external);
  }
  function consentState(){
    id('pref-state').textContent=!production?'На этом адресе счётчик не подключён.':choice==='yes'?'Вы разрешили аналитику.':'Сейчас аналитика отключена.';
    one('.actions',prefs).hidden=!production;
    banner.hidden=!production||!!choice;
  }
  all('[data-prefs]').forEach(b=>b.addEventListener('click',()=>{consentState();openDialog(prefs);}));
  all('[data-choice]').forEach(b=>b.addEventListener('click',()=>{
    choice=b.dataset.choice;save('analytics',choice);consentState();prefs.close();
    if(choice==='yes')startAnalytics();
    else if(enabled){enabled=false;try{window.ym(analyticsId,'destruct');}catch{} location.reload();}
  }));
  window.addEventListener('storage',e=>{if(e.key==='lb.north.analytics'&&production)location.reload();});
  consentState();startAnalytics();
})();
