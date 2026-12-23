{
const PHONE='992788880303';
const HUBS={"ru": [["/uslugi/mrt", "МРТ в Душанбе"], ["/uslugi/kt", "КТ в Душанбе"], ["/uslugi/uzi", "УЗИ в Душанбе"], ["/uslugi/analizy", "Анализы в Душанбе"]], "tg": [["/uslugi/mrt", "МРТ дар Душанбе"], ["/uslugi/kt", "КТ дар Душанбе"], ["/uslugi/uzi", "УЗИ дар Душанбе"], ["/uslugi/analizy", "Таҳлилҳо дар Душанбе"]]}; // ссылки на страницы обследований, подставляет build.py
const PAGE=window.PAGE||null; // на страницах /uslugi/ build.py подставляет сюда обследование
// Тексты на двух языках. Таджикский текст ждёт вычитки носителем языка.
const T={
tg:{h:'Нарх ва вақти холиро дар клиникаҳои Душанбе муайян мекунем',sub:'<span class="lead1">Нависед, ки кадом муоина лозим аст. </span>Клиникаро барои шумо ройгон меёбем. Маблағи муоинаро танҳо ба клиника месупоред.',wa:'Нархро пурсед',waS:'дар WhatsApp',add:'TIB.TJ дар экрани асосӣ',addDo:'Илова кардан',addX:'Пӯшидан',addIos:'Тугмаи «Поделиться»-ро (мураббаъ бо тирча) пахш кунед, баъд «На экран «Домой»»-ро интихоб намоед.',addIn:'Аввал менюи ⋯ ё ⋮-ро кушоед ва сомонаро дар браузер боз кунед. Он ҷо илова кардан мумкин аст.',addMenu:'Менюи браузерро кушоед ва «Добавить на главный экран»-ро интихоб кунед.',back:'Асосӣ',som:'сомонӣ',checked:'Санҷида шуд:',src:'Манбаъ: сомонаи клиника',
 kt:'КТ',mrt:'МРТ',uzi:'УЗИ',tests:'Таҳлилҳо',clinics:'Клиникаҳо',how:'Тарзи кор',faq:'Саволҳо',trust:'Эътимод',
 ktF:'Томографияи компютерӣ',mrtF:'Томографияи магнитӣ-резонансӣ',uziF:'Ташхиси ултрасадоӣ',
 none:'Барои шумо муайян мекунем',other:'Муоинаҳои дигар',zone:'Кадом қисми баданро муоина кардан лозим?',more:'Нархи клиникаҳои дигарро пурсед',
 note:'Нарх метавонад тағйир ёбад, пеш аз рафтан онро дар клиника аниқ кунед. Барои моддаи контрастӣ, хулосаи табиб ва сабти тасвирҳо дар диск шояд маблағи алоҳида гиранд.',
 testsL:'Номи таҳлилро нависед, мо нарх ва вақти қабулро муайян мекунем.',testsR:'Нархи таҳлилро пурсед',
 steps:['Шумо дар WhatsApp менависед, ки табиб кадом муоинаро таъин кардааст.','Мо ба клиникаҳо занг зада, нарх ва вақти холиро муайян мекунем.','Мо ба шумо ҷавоб менависем, клиникаро худатон интихоб мекунед.'],num:'Рақами WhatsApp',slogan:'нархи муоинаҳо',pick:'Муоинаро интихоб кунед',ready:'Нархҳои санҷидашуда',about:'Дар бораи хизмат',rel:'Инчунин бинед',det:'Муфассал дар бораи муоинаҳо',who:'TIB.TJ-ро QUMA пеш мебарад. Ба паёмҳо одам ҷавоб медиҳад, на бот.',earn:'Клиникаҳо метавонанд ба мо реклама фармоиш диҳанд. Он бо калимаи «Реклама» ишора мешавад ва ба нархҳо таъсир намерасонад.',call:'Занг задан',st:['Ҳозир ҷавоб медиҳем, то 19:00','Имрӯз аз соати 9:00 ҷавоб медиҳем','Фардо аз соати 9:00 ҷавоб медиҳем','Рӯзи душанбе аз соати 9:00 ҷавоб медиҳем'],hrs:'Аз душанбе то шанбе, 9:00–19:00',
 trustH:'Чаро ба мо бовар кардан мумкин аст',tr:['Дар назди ҳар нарх манбаъ ва санаи санҷиш нишон дода шудааст.','Клиника наметавонад дар ҷадвал ҷой харад ё нархро ба манфиати худ тағйир диҳад.','Клиникаҳо метавонанд дар TIB.TJ маводи рекламавӣ фармоиш диҳанд. Ҳар чунин мавод бо калимаи «Реклама» ишора карда мешавад.'],trF:'Нархҳо барои маълумот оварда шудаанд, нархи ниҳоиро клиника муайян мекунад.',
 qa:[['Оё шумо клиника ҳастед?','Не. TIB.TJ муоина намегузаронад ва ташхис намегузорад. Кадом муоина лозим буданашро табиб муайян мекунад.'],['Хизмати шумо чанд пул аст?','Клиникаро барои шумо ройгон меёбем. Маблағи муоинаро танҳо ба клиника месупоред.'],['Дар паём чӣ бояд навишт?','Номи муоина, қисми бадан, ноҳия ва вақти мувофиқро нависед. Навиштани ташхис ва фиристодани шиноснома ё тасвирҳо лозим нест.'],['Агар ҳолат якбора бад шавад, чӣ бояд кард?','Ҷавоби моро интизор нашавед, ба ёрии таъҷилӣ занг занед: 103.']],
 hi:c=>c=='friend'?'Салом! Ба ман TIB.TJ-ро тавсия карданд.':'Салом, TIB.TJ!'+(c?` Ман аз ${c} омадам.`:''),
 msg:(e,z)=>`${e==T.tg.tests?'Таҳлил: ':`Муоина: ${e||''}\nҚисми бадан: ${z||''}`}\nНоҳия: \nВақти мувофиқ: \nЛутфан, нарх ва вақти холиро муайян кунед.`},
ru:{h:'Узнаем цену и свободное время в клиниках Душанбе',sub:'<span class="lead1">Напишите, какое обследование нужно. </span>Подбор клиники для вас бесплатный. За обследование вы платите только клинике.',wa:'Узнать цену',waS:'в WhatsApp',add:'TIB.TJ на главном экране',addDo:'Добавить',addX:'Закрыть',addIos:'Нажмите «Поделиться» (квадрат со стрелкой), затем «На экран «Домой»».',addIn:'Сначала откройте меню ⋯ или ⋮ и выберите «Открыть в браузере». Там сайт можно добавить.',addMenu:'Откройте меню браузера и выберите «Добавить на главный экран».',back:'Главная',som:'сомони',checked:'Проверено:',src:'Источник: сайт клиники',
 kt:'КТ',mrt:'МРТ',uzi:'УЗИ',tests:'Анализы',clinics:'Клиники',how:'Как работает',faq:'Вопросы',trust:'Доверие',
 ktF:'Компьютерная томография',mrtF:'Магнитно-резонансная томография',uziF:'Ультразвуковое исследование',
 none:'Уточним для вас',other:'Другие обследования',zone:'Какую зону нужно обследовать?',more:'Узнать цену в других клиниках',
 note:'Цена может измениться, уточните её в клинике перед визитом. За контраст, заключение врача и запись снимков на диск могут взять отдельную плату.',
 testsL:'Напишите название анализа, мы узнаем цену и время приёма.',testsR:'Узнать цену анализа',
 steps:['Вы пишете в WhatsApp, какое обследование назначил врач.','Мы звоним в клиники и узнаём цену и свободное время.','Мы пишем вам ответ, а клинику вы выбираете сами.'],num:'Номер WhatsApp',slogan:'цены на обследования',pick:'Выберите обследование',ready:'Проверенные цены',about:'О сервисе',rel:'Смотрите также',det:'Подробнее об обследованиях',who:'TIB.TJ ведёт QUMA. На сообщения отвечает человек, а не бот.',earn:'Клиники могут заказать у нас рекламу. Она помечена словом «Реклама» и на цены не влияет.',call:'Позвонить',st:['Сейчас отвечаем, до 19:00','Ответим сегодня с 9:00','Ответим завтра с 9:00','Ответим в понедельник с 9:00'],hrs:'С понедельника по субботу, 9:00–19:00',
 trustH:'Почему нам можно доверять',tr:['У каждой цены указаны источник и дата проверки.','Клиника не может купить место в таблице или изменить цену в свою пользу.','Клиники могут заказать на TIB.TJ рекламный материал. Каждый такой материал помечен словом «Реклама».'],trF:'Цены справочные, окончательную цену называет клиника.',
 qa:[['Вы клиника?','Нет. TIB.TJ не проводит обследования и не ставит диагноз. Какое обследование нужно, решает врач.'],['Сколько стоит ваша помощь?','Подбор клиники для вас бесплатный. За обследование вы платите только клинике.'],['Что написать в сообщении?','Название обследования, зону, район и удобное время. Диагноз, паспорт и снимки присылать не нужно.'],['Что делать, если стало резко хуже?','Не ждите нашего ответа, звоните в скорую помощь: 103.']],
 hi:c=>c=='friend'?'Здравствуйте! Мне посоветовали TIB.TJ.':'Здравствуйте, TIB.TJ!'+(c?` Я из ${c}.`:''),
 msg:(e,z)=>`${e==T.ru.tests?'Анализ: ':`Обследование: ${e||''}\nЗона: ${z||''}`}\nРайон: \nУдобное время: \nУзнайте, пожалуйста, цену и свободное время.`}};

// Клиники, у которых есть проверенная цена: [ru, tg, адрес ru, адрес tg]
const C={gem:['Гемотест','Гемотест','ул. М. Турсунзаде 45','кӯчаи М. Турсунзода 45']};

// Цены: только проверенные. [клиника, цена, дата проверки, источник]
const G='https://gemotest.tj/dushanbe/mis/uzi/';
const E={mrt:[{ru:'Головной мозг',tg:'Майнаи сар',p:[]},{ru:'Шейный отдел позвоночника',tg:'Қисми гардани сутунмӯҳра',p:[]},{ru:'Поясничный отдел позвоночника',tg:'Қисми камари сутунмӯҳра',p:[]},{ru:'Коленный сустав',tg:'Буғуми зону',p:[]}],
kt:[{ru:'Головной мозг',tg:'Майнаи сар',p:[]},{ru:'Грудная клетка',tg:'Қафаси сина',p:[]},{ru:'Органы брюшной полости',tg:'Узвҳои ковокии шикам',p:[]}],
uzi:[{ru:'Щитовидная железа',tg:'Ғадуди сипаршакл',p:[['gem',60,'22.12.2026',G]]},{ru:'Органы брюшной полости',tg:'Узвҳои ковокии шикам',p:[['gem',110,'22.12.2026',G]]},{ru:'Почки',tg:'Гурдаҳо',p:[]}]};
const rest={ru:'Другая зона',tg:'Қисми дигар'};

const I={ // [цвета, рисунок]; c в рисунке это цвет плитки
kt:['#4db2ff,#0a63d8',c=>`<circle cx="22" cy="20" r="16"/><circle cx="22" cy="20" r="8.500" fill="${c}"/><rect x="3" y="26" width="38" height="6" rx="3"/><path d="M12 34h20l3 6H9z" opacity=".75"/>`],
mrt:['#2fdcd8,#008a92',c=>`<path d="M6 14v9a16 16 0 0 0 32 0v-9H28v9a6 6 0 0 1-12 0v-9z"/><path d="M6 5h10v7H6zM28 5h10v7H28z" opacity=".65"/>`],
uzi:['#ffb04a,#f06a12',c=>`<path d="M14 4h16a3 3 0 0 1 3 3v6c0 5-5 6-5 11H16c0-5-5-6-5-11V7a3 3 0 0 1 3-3z"/><path d="M14 29q8 5 16 0M9 35q13 8 26 0" fill="none" stroke="#fff" stroke-width="3.200" stroke-linecap="round"/><rect x="17" y="9" width="10" height="4" rx="2" fill="${c}"/>`],
tests:['#ff7a93,#dd1f4b',c=>`<rect x="11" y="3" width="22" height="6" rx="3"/><path d="M14 10h16v23a8 8 0 0 1-16 0z"/><path d="M17 21h10v12a5 5 0 0 1-10 0z" fill="${c}"/><circle cx="20.500" cy="28" r="1.700"/><circle cx="24" cy="32.500" r="1.300"/>`],
how:['#7f9dff,#2c4fd6',c=>`<rect x="7" y="4" width="30" height="36" rx="6"/><path d="M13 13.500l2.500 2.500 4-5M13 23l2.500 2.500 4-5M13 32.500l2.500 2.500 4-5M24 14h8M24 23.500h8M24 33h8" fill="none" stroke="${c}" stroke-width="2.800" stroke-linecap="round" stroke-linejoin="round"/>`],
faq:['#ffd24a,#ef9a00',c=>`<path d="M10 5h24a6 6 0 0 1 6 6v15a6 6 0 0 1-6 6H22l-9 8v-8h-3a6 6 0 0 1-6-6V11a6 6 0 0 1 6-6z"/><path d="M17.500 15a4.500 4.500 0 1 1 6.500 4c-1.500.8-2 1.600-2 3" fill="none" stroke="${c}" stroke-width="3.200" stroke-linecap="round"/><circle cx="22" cy="26.800" r="2" fill="${c}"/>`],
trust:['#5fe08d,#129a4d',c=>`<path d="M22 3 38 8.500V21c0 10-7 16-16 20C13 37 6 31 6 21V8.500z"/><path d="m14.500 21.500 5.500 5.500 10-11" fill="none" stroke="${c}" stroke-width="4" stroke-linecap="round" stroke-linejoin="round"/>`]};
const svg=k=>`<svg viewBox="0 0 44 44" aria-hidden="true">${I[k][1](I[k][0].split(',')[1])}</svg>`;
const bg=k=>{const [a,b]=I[k][0].split(',');return `style="background:linear-gradient(155deg,rgba(255,255,255,.38),rgba(255,255,255,0) 42%),linear-gradient(${a},${b})"`};
const go='<svg class="go" viewBox="0 0 9 15" aria-hidden="true"><path d="m1.500 1.500 6 6-6 6"/></svg>';
const bubble='<svg viewBox="0 0 32 32" aria-hidden="true"><path fill-rule="evenodd" d="M16 3a13 13 0 0 0-11.200 19.600L3 29l6.600-1.700A13 13 0 1 0 16 3zM10 12h12a1.400 1.400 0 0 1 0 2.800H10a1.400 1.400 0 0 1 0-2.800zm0 5.600h8a1.400 1.400 0 0 1 0 2.800h-8a1.400 1.400 0 0 1 0-2.800z"/></svg>';
const scanner=`<svg viewBox="0 0 180 170" aria-hidden="true"><defs><linearGradient id="g1" x2="1" y2="1"><stop stop-color="#fff"/><stop offset="1" stop-color="#b4cfdf"/></linearGradient><radialGradient id="g2"><stop stop-color="#0d6a9c"/><stop offset="1" stop-color="#04243f"/></radialGradient></defs><ellipse cx="92" cy="160" rx="84" ry="8" fill="#04243a" opacity=".6"/><rect x="26" y="8" width="138" height="150" rx="54" fill="#86abc1"/><rect x="16" y="6" width="138" height="150" rx="54" fill="url(#g1)"/><circle cx="85" cy="74" r="47" fill="#9dbccd"/><circle cx="87" cy="76" r="42" fill="url(#g2)"/><rect x="62" y="13" width="46" height="9" rx="4.500" fill="#8c3a2c"/><circle cx="138" cy="112" r="4" fill="#35c27a"/><circle cx="138" cy="125" r="4" fill="#8fb0c2"/></svg><i class="lamp"></i><i class="ring"></i><svg viewBox="0 0 180 170" aria-hidden="true"><defs><clipPath id="cp"><path d="M-90 0H87V34a42 42 0 0 1 0 84v52H-90z"/></clipPath></defs><path d="M22 122h46v36H22z" fill="#c5dae5"/><path d="M22 122h12v36H22z" fill="#93b4c6"/><g clip-path="url(#cp)"><g class="bed"><path d="M-36 104h152v7H-36z" fill="#f5fafc"/><path d="M-36 111h152v9H-36z" fill="#7da5bb"/><path d="M82 104c0-7 3-9 9-9h14c6 0 8 4 8 9z" fill="#fff"/><path d="M82 104c0-3 1-5 3-6 8 3 18 3 27 2l1 4z" fill="#cfe0ea"/><path d="M76 88c6-1 10 0 14 1v11H76z" fill="#e0a57e"/><ellipse cx="97" cy="87" rx="11" ry="9.500" fill="#efbd98"/><path d="M95 78c8-2 15 3 14.500 10-.4 6-5 9.500-11 9 3-3 4-6 3-9-1-4-4-6-6.500-10z" fill="#33231f"/><path d="M84 104V88c-6-5-16-6-24-4-6 2-8 8-8 20z" fill="#f2f7fa"/><path d="M-32 104c0-7 1-15 5-16 4 0 6 3 9 4 14 1 26-3 40-5 14-3 28-6 40-2 6 2 8 9 8 19z" fill="#2f7fe0"/><path d="M-30 96c1-5 2-8 4-8 3 0 5 3 8 4 14 1 26-3 40-5 14-3 28-6 40-2-20 3-34 9-52 11-16 2-28 2-40 0z" fill="#8fc2ff"/><path d="M40 93c8-3 20-4 30-2 4 1 4 5 0 5-10 0-20 1-29 2z" fill="#efbd98"/></g></g></svg>`;

const slice=(x,y,v)=>`<g transform="translate(${x} ${y})"><ellipse rx="10.500" ry="13" fill="#e4f2f6"/><ellipse rx="8.900" ry="11.300" fill="#567d8b"/><path d="M0-11v22M-8-3q4-1 5-5M8-3q-4-1-5-5M-8 4q4 0 5 4M8 4q-4 0-5 4" fill="none" stroke="#a9c9d3" stroke-width="1.300" stroke-linecap="round"/><path d="M-1-${v}q-4 ${v*.6}-1.500 ${v*1.8}zM1-${v}q4 ${v*.6} 1.500 ${v*1.8}z" fill="#05202a"/></g>`;
// Знак сайта: свой рисунок аппарата МРТ
const mark=`<svg viewBox="0 0 100 100" aria-hidden="true"><defs><linearGradient id="lg1" x2="1" y2="1"><stop stop-color="#5c6a6b"/><stop offset=".48" stop-color="#414e4f"/><stop offset="1" stop-color="#2a3536"/></linearGradient><linearGradient id="lg2" x2="0" y2="1"><stop stop-color="#fff"/><stop offset="1" stop-color="#e6ecec"/></linearGradient></defs><rect width="100" height="100" rx="24" fill="url(#lg1)"/><path d="M50 15c21 0 35 13 35 33v18a8 8 0 0 1-8 8H23a8 8 0 0 1-8-8V48c0-20 14-33 35-33z" fill="url(#lg2)"/><circle cx="50" cy="47" r="23" fill="#a9b7b7"/><circle cx="50" cy="47" r="18.500" fill="#1b2525"/><path d="M36 38a17 17 0 0 1 28 0" fill="none" stroke="#e6ecec" stroke-width="3" stroke-linecap="round"/><rect x="43" y="19.500" width="14" height="3.600" rx="1.800" fill="#5c6a6b"/><path d="M41 55h18l9 13H32z" fill="#fff"/><path d="M27 67h46a5 5 0 0 1 0 10H27a5 5 0 0 1 0-10z" fill="#fff" stroke="#2a3536" stroke-width="2.600"/><path d="M39 78.500h22V86a3 3 0 0 1-3 3H42a3 3 0 0 1-3-3z" fill="#d5dede"/></svg>`;
const $=i=>document.getElementById(i),q=new URLSearchParams(location.search);
const from={instagram:'Instagram',tiktok:'TikTok',facebook:'Facebook',friend:'friend'};
let src=q.get('from');try{if(src)localStorage.tibFrom=src;else src=localStorage.tibFrom}catch{}
const chan=from[src]||'';
let L=q.get('lang')=='ru'||PAGE&&q.get('lang')!='tg'?'ru':'tg';
try{if(!q.get('lang'))L=localStorage.tib||(PAGE?'ru':'tg')}catch{}
const main=()=>PAGE?link(PAGE[L].e,PAGE[L].z):link();
const link=(e,z)=>`https://wa.me/${PHONE}?text=${encodeURIComponent(T[L].hi(chan)+'\n'+T[L].msg(e,z))}`;
const ext='target="_blank" rel="noopener"';
const name=c=>C[c][L=='ru'?0:1],addr=c=>C[c][L=='ru'?2:3];

const exam=k=>{const t=T[L],low=e=>Math.min(...e.p.map(x=>x[1])),ready=E[k].filter(e=>e.p.length).sort((a,b)=>low(a)-low(b)),open=E[k].filter(e=>!e.p.length);
return `<h2>${t[k]}</h2><p class="lead">${t[k+'F']}</p>`+ready.map(e=>`<h3>${e[L]}</h3><ul class="list">`+
 [...e.p].sort((a,b)=>a[1]-b[1]).map(([c,p,d,s])=>`<li><div class="row"><div><b>${name(c)}</b><p>${addr(c)}</p><p>${t.checked} ${d}</p><a class="src" href="${s}" ${ext}>${t.src}</a></div><span class="price">${p} <small>${t.som}</small></span></div></li>`).join('')+
 `<li><a class="row" href="${link(t[k],e[L].toLowerCase())}" ${ext}><div class="ask">${t.more}</div>${go}</a></li></ul>`).join('')+
 `<h3>${t.zone}</h3><ul class="list">`+[...open,rest].map(e=>`<li><a class="row" href="${link(t[k],e==rest?'':e[L].toLowerCase())}" ${ext}><div><b>${e[L]}</b><p class="ask">${t.none}</p></div>${go}</a></li>`).join('')+`</ul><p class="foot" style="margin-top:18px">${t.note}</p>`};
const V={kt:()=>exam('kt'),mrt:()=>exam('mrt'),uzi:()=>exam('uzi'),
tests:()=>{const t=T[L];return `<h2>${t.tests}</h2><p class="lead">${t.testsL}</p><ul class="list"><li><a class="row" href="${link(t.tests)}" ${ext}><i class="sq" ${bg('tests')}>${svg('tests')}</i><div class="ask">${t.testsR}</div>${go}</a></li></ul>`},
how:()=>{const t=T[L];return `<h2>${t.how}</h2><ol class="list">${t.steps.map((s,i)=>`<li><div class="row"><i class="sq" style="font-style:normal">${i+1}</i><div>${s}</div></div></li>`).join('')}</ol><h3>${t.num}</h3><ul class="list"><li><a class="row" href="${link()}" ${ext}><div><b class="ask">+992 78 888 03 03</b><p>${t.hrs}</p></div>${go}</a></li></ul>`},
faq:()=>{const t=T[L];return `<h2>${t.faq}</h2><div class="list">${t.qa.map(([a,b],i)=>`<details${i?'':' open'}><summary>${a}${go}</summary><p>${b}</p></details>`).join('')}</div>`},
trust:()=>{const t=T[L];return `<h2>${t.trustH}</h2><ul class="list">${t.tr.map(s=>`<li><div class="row"><i class="sq" ${bg('trust')}><svg viewBox="0 0 36 36" aria-hidden="true"><path d="m8 19 7 7L29 10" fill="none" stroke="#fff" stroke-width="4" stroke-linecap="round" stroke-linejoin="round"/></svg></i><div>${s}</div></div></li>`).join('')}</ul><p class="foot">${t.trF}</p>`}};

const films=`<div class="films" aria-hidden="true"><svg viewBox="0 0 56 68"><defs><linearGradient id="fl" x2="1" y2="1"><stop stop-color="#12394a"/><stop offset=".5" stop-color="#051720"/></linearGradient></defs><rect x=".8" y=".8" width="54.400" height="66.400" rx="4" fill="url(#fl)" stroke="#86cdd3" stroke-width="1.400"/>${slice(16,19,3)}${slice(40,19,5)}${slice(16,49,6)}${slice(40,49,3.500)}<path d="M28 5v58M5 34h46" stroke="#1d4a5a"/></svg><svg viewBox="0 0 52 68"><path d="M4 0h33l15 15v49a4 4 0 0 1-4 4H4a4 4 0 0 1-4-4V4a4 4 0 0 1 4-4z" fill="#fff"/><path d="M37 0v11a4 4 0 0 0 4 4h11z" fill="#c3d8f5"/><path d="M11 8h5v5h5v5h-5v5h-5v-5H6v-5h5z" fill="#2f7fe0"/><path d="M7 31h38M7 38h38M7 45h30" stroke="#8aa9b0" stroke-width="3" stroke-linecap="round"/><rect x="7" y="52" width="25" height="9" rx="2.500" fill="#dbe9fd"/><path d="M11 56.500h17" stroke="#2f7fe0" stroke-width="2.600" stroke-linecap="round"/></svg><i class="disc"></i></div>`;
// Статус ответа по времени Душанбе (UTC+5): пн–сб, 9–19
const status=()=>{const d=new Date(Date.now()+18e6),w=d.getUTCDay(),h=d.getUTCHours(),o=$('open');
const n=w&&h>=9&&h<19?0:w&&h<9?1:w==6?3:2;o.textContent=T[L].st[n];o.classList.toggle('on',!n)};
const links=(h,a,c)=>a&&a.length?`<section class="${c}"><h2 class="sec">${h}</h2><ul class="list glass">${a.map(([u,n])=>`<li><a class="row" href="${u}"><div>${n}</div>${go}</a></li>`).join('')}</ul></section>`:'';
const key=d=>d.split('.').reverse().join(''); // самая свежая дата проверки
const N=Object.values(E).flat().flatMap(e=>e.p).length,DAY=Object.values(E).flat().flatMap(e=>e.p).map(x=>x[2]).sort((a,b)=>key(b).localeCompare(key(a)))[0];
const FACT={ru:[['4','вида обследований'],[N,'проверенные цены'],['9–19','отвечаем, пн⁠–⁠сб']],tg:[['4','намуди муоина'],[N,'нархи санҷидашуда'],['9–19','душанбе – шанбе']]};
const live=()=>{const h={ru:`Проверено цен: <b>${N}</b> · ${DAY}`,tg:`Нархҳои санҷидашуда: <b>${N}</b> · ${DAY}`}[L];document.querySelectorAll('.live').forEach(e=>e.innerHTML=h)};
$('home').addEventListener('scroll',e=>{const h=e.target,y=h.scrollTop;$('phone').classList.toggle('down',y>24);$('bar').style.transform=`scaleX(${y/Math.max(1,h.scrollHeight-h.clientHeight)})`},{passive:true});
const root=()=>L=='ru'?'/ru':'/',onRoot=!(PAGE&&PAGE[L].b); // адрес главной на выбранном языке; открыта ли сейчас главная
const home=()=>{const t=T[L];document.documentElement.lang=L;
$('home').innerHTML=`<div class="top"><a class="logo" href="${root()}">${mark}<span><b>TIB.TJ</b><small>${t.slogan}</small></span></a><div class="menu">${['mrt','kt','uzi','tests','how','faq'].map(k=>`<a href="#${k}">${t[k]}</a>`).join('')}</div><div class="seg" role="group" aria-label="Забон / Язык"><button id="tg" data-l="tg" lang="tg" aria-pressed="${L=='tg'}">Тоҷ</button><button id="ru" data-l="ru" lang="ru" aria-pressed="${L=='ru'}">Рус</button></div></div>
<section class="s-hero"><div class="hero"><a class="scan" href="#mrt" aria-label="${t.mrt}">${scanner}</a><h1>${PAGE&&PAGE[L].h||t.h}</h1><p>${PAGE&&PAGE[L].sub||t.sub}</p><div class="act"><a class="cta" href="${main()}" ${ext}>${t.wa} ${t.waS}<i><svg viewBox="0 0 20 20" aria-hidden="true"><path d="M3 10h13M11 5l5 5-5 5"/></svg></i></a>${films}</div><div class="facts">${FACT[L].map(([a,b])=>`<div><b>${a}</b>${b}</div>`).join('')}</div><div class="live"></div><span class="open" id="open"></span></div></section>${PAGE&&PAGE[L].b?`<div class="list glass more info s-info">${PAGE[L].b.map(([h,x])=>`<h2>${h}</h2><p>${x}</p>`).join('')}</div>`+links(t.rel,PAGE[L].rel,'s-rel'):''}
<section class="s-pick"><h2 class="sec">${t.pick}</h2><div class="grid">${['mrt','kt','uzi','tests'].map(k=>`<a class="ic" href="#${k}" data-k="${k}"><i ${bg(k)}>${svg(k)}</i>${t[k]}</a>`).join('')}</div></section>
<section class="s-ready"><h2 class="sec">${t.ready}</h2><div class="two">${E.uzi.flatMap(e=>e.p.map(x=>[e,...x])).sort((a,b)=>a[2]-b[2]).map(([e,c,p,d])=>`<a class="w" href="#uzi"><b>${t.uzi}: ${e[L].toLowerCase()}</b><strong>${p} <small>${t.som}</small></strong><span>${name(c)}</span><span>${t.checked} ${d}</span></a>`).join('')}</div>
<ul class="list glass more"><li><a class="row" href="${link()}" ${ext}><div><b>${t.other}</b><p class="ask">${t.none}</p></div>${go}</a></li></ul></section>
<aside id="add" hidden></aside>
${links(t.det,HUBS&&!(PAGE&&PAGE[L].b)&&HUBS[L],'s-det')}<section class="s-about"><h2 class="sec">${t.about}</h2><ul class="list glass">${['how','faq','trust'].map(k=>`<li><a class="row" href="#${k}" data-k="${k}"><i class="sq" ${bg(k)}>${svg(k)}</i><div>${t[k]}</div>${go}</a></li>`).join('')}</ul></section><section class="s-contact"><ul class="list glass more"><li><a class="row" href="tel:+${PHONE}"><div><b>${t.call}: +992 78 888 03 03</b><p>${t.hrs}</p></div>${go}</a></li></ul><p class="about">${t.who}</p><p class="about">${t.earn}</p></section>`;
live();$('home').classList.toggle('long',!!(PAGE&&PAGE[L].b));
$('dock').innerHTML=`<a class="call" href="tel:+${PHONE}" aria-label="${t.call}"><svg viewBox="0 0 32 32" aria-hidden="true"><path d="M9.500 3.500 13 10c.5 1 .2 2-.6 2.700l-2 1.800c1.500 3.200 4 5.700 7.100 7.100l1.800-2c.7-.8 1.700-1.100 2.700-.6l6.500 3.500c.8.4 1.200 1.300.9 2.200-.8 2.800-3 4.300-5.900 4.300C13 29 3 19 3 8.500c0-2.900 1.500-5.100 4.300-5.900.9-.3 1.800.1 2.200.9z"/></svg></a><a class="wa" href="${main()}" ${ext}>${bubble}<span>${t.wa}<small>${t.waS}</small></span></a>`;status()};

// Карточка «На главный экран»: кнопка на Android, подсказка на iPhone и внутри Instagram.
const ua=navigator.userAgent,ios=/iPhone|iPad|iPod/.test(ua),inapp=/Instagram|FBAN|FBAV|TikTok|musical_ly|BytedanceWebview/i.test(ua);
let ask=null,told=false,closed=matchMedia('(display-mode: standalone)').matches||navigator.standalone===true;
try{if(Date.now()-(+localStorage.tibAdd||0)<12096e5)closed=true}catch{}
const add=()=>{const t=T[L];$('add').hidden=closed;if(closed)return;
const hint=inapp?t.addIn:ios?t.addIos:t.addMenu;
$('add').innerHTML=`<svg viewBox="0 0 112 134" aria-hidden="true"><defs><linearGradient id="ph" x2="1" y2="1"><stop stop-color="#0f5a5c"/><stop offset="1" stop-color="#00a3a3"/></linearGradient></defs><path d="M2 140V20A18 18 0 0 1 20 2h72a18 18 0 0 1 18 18v120z" fill="url(#ph)" stroke="#f1f1f3" stroke-width="3"/><circle cx="56" cy="12" r="3" fill="#0b0b0d"/><g fill="#fff" opacity=".36"><rect x="13" y="28" width="18" height="18" rx="6"/><rect x="36" y="28" width="18" height="18" rx="6"/><rect x="59" y="28" width="18" height="18" rx="6"/><rect x="82" y="28" width="18" height="18" rx="6"/><rect x="13" y="58" width="18" height="18" rx="6"/></g><svg x="36" y="54" width="40" height="40" viewBox="0 0 100 100">${mark.slice(mark.indexOf('>')+1,-6)}</svg></svg><div role="status"><b>${t.add}</b>${told?`<p>${hint}</p>`:''}${told?'':`<button class="do" id="addgo">${t.addDo}</button>`}</div><button class="x" id="addx" aria-label="${t.addX}"><svg viewBox="0 0 16 16" aria-hidden="true"><path d="m2 2 12 12M14 2 2 14"/></svg></button>`};
const shut=()=>{closed=true;try{localStorage.tibAdd=Date.now()}catch{}add()};
addEventListener('beforeinstallprompt',e=>{e.preventDefault();ask=e;add()});
addEventListener('appinstalled',shut);

let cur='',origin=null;
const show=()=>{const k=location.hash.slice(1),on=k in V,ph=$('phone'),app=$('app');
 if(on){const b=ph.getBoundingClientRect(),s=origin||document.querySelector(`[data-k=${k}]`),r=s.getBoundingClientRect();
  if(!cur)app.style.transformOrigin=`${r.left+r.width/2-b.left}px ${r.top+r.height/2-b.top}px`;
  app.innerHTML=`<nav><button id="back"><svg viewBox="0 0 22 22" aria-hidden="true"><path d="m14 3-8 8 8 8"/></svg>${onRoot?T[L].back:{ru:'Назад',tg:'Бозгашт'}[L]}</button><b id="ttl" aria-hidden="true">${T[L][k]}</b><a class="logo" href="${root()}" aria-label="TIB.TJ: ${T[L].back}">${mark}</a></nav><div class="body">${V[k]()}</div>`;app.scrollTop=0;app.offsetWidth}
 ph.classList.toggle('away',on);app.inert=!on;$('home').inert=on;
 if(on)$('back').focus({preventScroll:true,focusVisible:false});else if(cur)document.querySelector(`[data-k=${cur}]`)?.focus({preventScroll:true,focusVisible:false});
 cur=on?k:'';origin=null};
$('app').addEventListener('scroll',e=>e.target.classList.toggle('rolled',e.target.scrollTop>44),{passive:true});
let inside=0;
document.addEventListener('click',e=>{const l=e.target.closest('[data-l]'),a=e.target.closest('a[href^="#"]');
 if(l){L=l.dataset.l;try{localStorage.tib=L}catch{}home();add();$(L).focus({focusVisible:false})}
 if(a){origin=a.querySelector('i:only-of-type')||a;inside=1}
 if(e.target.closest('#back'))leave();
 if(e.target.closest('.logo')&&!(e.ctrlKey||e.metaKey||e.shiftKey)){try{localStorage.tib=L}catch{}if(onRoot){e.preventDefault();if(cur)leave();$('home').scrollTo({top:0,behavior:cur||still.matches?'auto':'smooth'})}}
 if(e.target.closest('#addx'))shut();
 if(e.target.closest('#addgo')){if(ask){const a=ask;ask=null;a.prompt();a.userChoice.then(shut,shut)}else{told=true;add();$('addx').focus({focusVisible:false})}}});
const leave=()=>{if(inside){inside=0;history.back()}else location.hash='home'};
addEventListener('keydown',e=>{if(e.key=='Escape'&&cur)leave()});
addEventListener('hashchange',show);
home();add();show();setInterval(status,60000);

// Пациент и кнопка WhatsApp двигаются и там, где анимация CSS отключена (энергосбережение, «Удалить анимации»).
// Тогда включаем спокойную версию: медленный заезд стола и мягкое свечение кнопки, без вспышек и вращения.
const ph=$('phone'),still=matchMedia('(prefers-reduced-motion:reduce)');
let timer=0,t0=0;
const calm=on=>{if(on==!!timer)return;ph.classList.toggle('calm',on);
 if(!on){clearInterval(timer);timer=0;return}
 t0=performance.now();timer=setInterval(()=>{if(document.hidden)return;const t=(performance.now()-t0)/1000;
  const wave=s=>(1-Math.cos(2*Math.PI*t/s))/2; // плавно 0 → 1 → 0 за s секунд
  ph.style.setProperty('--p',wave(3).toFixed(3));if(!cur)ph.style.setProperty('--bed',(41*wave(12)-30).toFixed(2)+'px')},40)};
const turn=()=>getComputedStyle(document.querySelector('.ring')).transform;
const check=()=>{if(timer)return;if(still.matches)return calm(true);
 if(document.hidden||cur)return setTimeout(check,1500); // пауза, а не отключение
 const a=turn();setTimeout(()=>{if(!document.hidden&&!cur&&turn()==a)calm(true);else setTimeout(check,3000)},500)};
check();still.addEventListener('change',()=>{calm(false);check()});
}
