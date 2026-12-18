/* Original browser simulations for grade 5 office topics. */
const grade5OfficeSimulation=(function(){
'use strict';
const css=document.createElement('style');css.textContent=`
.g5-office .g5-sheet{overflow:auto;margin:12px 0}.g5-office table{border-collapse:collapse;min-width:520px;width:100%;background:#eef3f8;color:#142033}.g5-office th,.g5-office td{border:1px solid #718197;padding:8px;text-align:center}.g5-office th{background:#dce7f1}.g5-office td[contenteditable=true]{background:#fff;outline:none}.g5-office td.active{outline:3px solid #19a99d;outline-offset:-3px}.g5-office .g5-formula{font-family:ui-monospace,monospace}.g5-office .g5-chart{height:240px;display:flex;gap:12px;align-items:end;padding:18px;border:1px solid #536985;border-radius:12px;background:#101827;margin:12px 0}.g5-office .g5-bar{flex:1;min-width:42px;background:#67d3cc;color:#102031;display:flex;align-items:flex-start;justify-content:center;padding-top:5px;border-radius:7px 7px 0 0;transition:height .25s}.g5-office .g5-bar-labels{display:grid;grid-template-columns:repeat(4,1fr);gap:12px;text-align:center}.g5-office .g5-deck{display:grid;grid-template-columns:minmax(150px,240px) 1fr;gap:14px}.g5-office .g5-thumbs{display:grid;gap:8px;align-content:start}.g5-office .g5-thumb{white-space:normal;text-align:left}.g5-office .g5-thumb[aria-current=true]{outline:3px solid #72dacd}.g5-office .g5-slide{aspect-ratio:16/9;background:#f8fbff;color:#152238;border:2px solid #73829a;border-radius:8px;padding:clamp(12px,4vw,36px);display:grid;align-content:center;justify-items:center;text-align:center;overflow:hidden}.g5-office .g5-slide h4{font-size:clamp(22px,4vw,38px);color:inherit}.g5-office .g5-slide p{color:inherit}.g5-office .g5-slide .g5-picture{font-size:clamp(36px,7vw,72px)}.g5-office .g5-present{position:fixed;inset:0;z-index:9999;background:#06101e;display:grid;place-items:center;padding:5vw}.g5-office .g5-present .g5-slide{width:min(90vw,1100px)}.g5-office .g5-format-table th.good{background:#174f76;color:#fff;font-weight:700}.g5-office .g5-format-table.bordered td{border:2px solid #31516b}.g5-office .g5-format-table.centered td{text-align:center}.g5-office .g5-project-grid{display:grid;grid-template-columns:repeat(auto-fit,minmax(min(100%,180px),1fr));gap:10px}.g5-office .g5-project{padding:14px;border:1px solid #536985;border-radius:12px;background:#15243a}.g5-office .g5-project.done{border-color:#72dacd;background:#16443f}.g5-office input[type=number]{width:90px;background:#fff;color:#152238;border:1px solid #718197;border-radius:6px;padding:8px}.g5-office [hidden]{display:none!important}@media(max-width:720px){.g5-office .g5-deck{grid-template-columns:1fr}.g5-office .g5-thumbs{grid-template-columns:repeat(2,minmax(0,1fr))}.g5-office table{min-width:460px}}
`;document.head.append(css);
return function(field,id,{e,b,p,norm,status,mix}){
 field.classList.add('g5-office');const row=x=>e(x,'div',undefined,'g5-confirm');const say=x=>status.textContent=x;
 const choose=(parent,label,options)=>{const l=e(parent,'label',label),s=e(l,'select');s.setAttribute('aria-label',label);e(s,'option','— избери —').value='';for(const v of options)e(s,'option',v).value=v;return s};
 const input=(parent,label,type='text')=>{const l=e(parent,'label',label),x=e(l,'input');x.type=type;x.setAttribute('aria-label',label);return x};
 if(id>=42&&id<=45){
  if(id===42){
   p(field,'Щракни посочените адреси в правилния ред. После промени броя книги на Борис от 4 на 9 и провери автоматичния общ брой.');
   const data=[['Име','Книги','Клас'],['Ани','5','5.А'],['Борис','4','5.Б'],['Вики','6','5.А']],letters=['A','B','C'];let selected=[],changed=false,checked=false;
   const wrap=e(field,'div',undefined,'g5-sheet'),table=e(wrap,'table'),head=e(table,'thead'),hr=e(head,'tr');e(hr,'th','');letters.forEach(x=>e(hr,'th',x));const body=e(table,'tbody');
   data.forEach((vals,r)=>{const tr=e(body,'tr');e(tr,'th',String(r+1));vals.forEach((v,c)=>{const td=e(tr,'td',v);td.tabIndex=0;td.setAttribute('aria-label','Клетка '+letters[c]+(r+1)+': '+v);td.onclick=()=>{selected.push(letters[c]+(r+1));td.classList.add('active');say('Избрана клетка '+letters[c]+(r+1));};if(r===2&&c===1){td.contentEditable='true';td.oninput=()=>{changed=td.textContent.trim()==='9';checked=false}}})});
   const total=p(field,'Общо книги: 15');b(field,'Преизчисли модела',()=>{const n=[...body.querySelectorAll('tr')].slice(1).map(tr=>Number(tr.children[2].textContent));const sum=n.reduce((a,v)=>a+v,0);total.textContent='Общо книги: '+sum;checked=sum===20&&changed;say(checked?'✓ Моделът е преизчислен.':'Провери клетка B3. Очакван общ брой: 20.')});
   b(field,'Нулирай избора',()=>{selected=[];field.querySelectorAll('td').forEach(x=>x.classList.remove('active'));checked=false});
   return {field,check:()=>selected.join(',').includes('A1,B2,C3')&&changed&&checked};
  }
  if(id===43){
   p(field,'Въведи стойностите 5, 8, 6 и 9 за четирите екипа. Създай колонна диаграма със заглавие „Прочетени книги“ и посочи най-голямата стойност.');
   const pane=e(field,'div',undefined,'g5-work'),controls=e(pane,'section',undefined,'g5-view'),view=e(pane,'section',undefined,'g5-view');const names=['Ани','Борис','Вики','Галя'],values=[5,8,6,9],inputs=[];
   names.forEach((n,i)=>{const x=input(controls,n,'number');x.min=0;x.max=20;inputs.push(x)});const title=input(controls,'Заглавие на диаграмата');const max=choose(controls,'Най-голяма стойност',['5','6','8','9']);const h=e(view,'h4','Диаграма'),chart=e(view,'div',undefined,'g5-chart'),labels=e(view,'div',undefined,'g5-bar-labels');names.forEach(n=>e(labels,'span',n));let built=false;
   b(controls,'Създай диаграма',()=>{chart.replaceChildren();const nums=inputs.map(x=>Number(x.value));const top=Math.max(1,...nums);nums.forEach((v,i)=>{const bar=e(chart,'div',String(v),'g5-bar');bar.style.height=(v/top*90)+'%';bar.title=names[i]+': '+v});h.textContent=title.value||'Без заглавие';built=nums.every((v,i)=>v===values[i])&&title.value==='Прочетени книги';say(built?'✓ Диаграмата е свързана с данните.':'Провери стойностите и заглавието.')});
   return {field,check:()=>built&&max.value==='9'};
  }
  if(id===44){
   p(field,'Оформи заглавния ред с тъмносин фон, бял получер текст, добави всички граници и центрирай числата. Стойностите не трябва да се променят.');
   const wrap=e(field,'div',undefined,'g5-sheet'),table=e(wrap,'table',undefined,'g5-format-table');const vals=[['Материал','Брой','Цена'],['Картон','2','3.00'],['Хартия','4','2.00'],['Лепило','1','5.00']];vals.forEach((a,i)=>{const tr=e(table,'tr');a.forEach(v=>e(tr,i?'td':'th',v))});let head=false,borders=false,center=false,auto=false;const controls=row(field);
   const toggle=(label,fn)=>b(controls,label,()=>{fn();say('Оформлението е приложено. Стойностите остават същите.')});
   toggle('Стил на заглавния ред',()=>{head=true;table.querySelectorAll('th').forEach(x=>x.classList.add('good'))});toggle('Всички граници',()=>{borders=true;table.classList.add('bordered')});toggle('Центрирай числата',()=>{center=true;table.classList.add('centered')});toggle('Автоматичен стил „Училище“',()=>{auto=true;table.style.boxShadow='0 0 0 4px #72dacd55'});
   b(field,'Провери стойностите',()=>{const text=table.textContent;const ok=['Картон23.00','Хартия42.00','Лепило15.00'].every(x=>text.replace(/\s/g,'').includes(x));say(ok?'✓ Данните не са променени.':'Върни оригиналните данни.')});
   return {field,check:()=>head&&borders&&center&&auto};
  }
  if(id===45){
   p(field,'Въведи количества и цени, после формулите точно както са показани: D2 =B2*C2, D3 =B3*C3, D4 =B4*C4 и D5 =SUM(D2:D4). Промени цената на хартията от 2 на 3 и преизчисли.');
   const wrap=e(field,'div',undefined,'g5-sheet'),table=e(wrap,'table');const body=e(table,'tbody');const rows=[['Картон',2,3],['Хартия',4,2],['Лепило',1,5]],qty=[],price=[],formula=[],result=[];
   let tr=e(body,'tr');['Материал','Количество','Цена','Формула / резултат'].forEach(x=>e(tr,'th',x));rows.forEach((r,i)=>{tr=e(body,'tr');e(tr,'td',r[0]);let td=e(tr,'td'),q=e(td,'input');q.type='number';q.value=r[1];q.setAttribute('aria-label','Количество '+r[0]);qty.push(q);td=e(tr,'td');let c=e(td,'input');c.type='number';c.value=r[2];c.setAttribute('aria-label','Цена '+r[0]);price.push(c);td=e(tr,'td');let f=e(td,'input');f.type='text';f.className='g5-formula';f.setAttribute('aria-label','Формула D'+(i+2));formula.push(f);result.push(e(td,'strong',' → —'))});
   tr=e(body,'tr');e(tr,'td','Общо').colSpan=3;let td=e(tr,'td'),sum=input(td,'Формула D5');sum.className='g5-formula';const total=e(td,'strong',' → —');let calculated=false,changed=false;
   function calc(){const expected=['=B2*C2','=B3*C3','=B4*C4'];if(!expected.every((v,i)=>formula[i].value.toUpperCase()===v)||sum.value.toUpperCase()!=='=SUM(D2:D4)'){calculated=false;say('Провери формулите и адресите.');return}const out=qty.map((x,i)=>Number(x.value)*Number(price[i].value));out.forEach((v,i)=>result[i].textContent=' → '+v);total.textContent=' → '+out.reduce((a,v)=>a+v,0);changed=Number(price[1].value)===3;calculated=true;say('✓ Таблицата е преизчислена. Общо: '+out.reduce((a,v)=>a+v,0))}
   b(field,'Изчисли и провери',calc);price[1].oninput=()=>calculated=false;
   return {field,check:()=>calculated&&changed&&total.textContent.trim()==='→ 23'};
  }
 }
 if(id>=46&&id<=50){
  const specs={
   46:{slides:[['Музей на откритията','Добре дошли','🏛️'],['Какво ще видим','Три зали','🗺️'],['Купи награда сега!','Реклама','💰'],['Заключение','Благодарим','⭐'],['Експонати','Роботи и модели','🤖']],need:['Музей на откритията','Какво ще видим','Експонати','Заключение']},
   47:{slides:[['','', '🦉']],need:['Горската сова','Къде живее','Как я опазваме']},
   48:{slides:[['','', '🛡️']],need:['Дигитална безопасност','Силни пароли','Съмнителни съобщения','Потърси помощ']},
   49:{slides:[['','', '🖼️']],need:['Училищна изложба','Три експоната','Програма','Покана']},
   50:{slides:[['Ремонт на слайдове','Прегледай проблемите','🧰'],['Изкривена снимка','Дребен сив текст','🫠'],['Неравни обекти','     дума     дума','📦']],need:['Ремонт на слайдове','Изкривена снимка','Неравни обекти']}
  }[id];let slides=specs.slides.map(x=>({title:x[0],text:x[1],pic:x[2],fixed:id!==50})),active=0,presented=new Set(),saved=false,theme='',repairs=new Set();
  p(field,id===46?'Изтрий рекламния слайд, постави „Експонати“ преди заключението и демонстрирай всички слайдове.':id===50?'Поправи пропорциите, текста, контраста и подравняването, после демонстрирай трите слайда.':'Създай слайдовете според плана, добави кратък текст и изображение, избери единен дизайн и демонстрирай.');
  const deck=e(field,'div',undefined,'g5-deck'),thumbs=e(deck,'div',undefined,'g5-thumbs'),work=e(deck,'section',undefined,'g5-view'),slide=e(work,'div',undefined,'g5-slide');const h=e(slide,'h4'),pic=e(slide,'div','🖼️','g5-picture'),txt=e(slide,'p');const controls=row(work);
  const title=input(work,'Заглавие на активния слайд'),body=input(work,'Кратък текст');const image=choose(work,'Изображение',['🦉','🌲','🛡️','🔑','⚠️','🖼️','🎨','📅','🧰']);
  function draw(){thumbs.replaceChildren();slides.forEach((s,i)=>{const x=b(thumbs,(i+1)+'. '+(s.title||'Нов слайд'),()=>{saveFields();active=i;loadFields();draw()},'choice g5-thumb');x.setAttribute('aria-current',String(i===active))});const s=slides[active]||{title:'',text:'',pic:'🖼️'};h.textContent=s.title||'Нов слайд';txt.textContent=s.text||'Добави кратък текст';pic.textContent=s.pic||'🖼️';slide.style.background=theme==='Горска'?'#d8f3dc':theme==='Дигитална'?'#dce8ff':theme==='Изложба'?'#fff0d6':'#f8fbff'}
  function saveFields(){if(!slides[active])return;slides[active].title=title.value;slides[active].text=body.value;slides[active].pic=image.value||slides[active].pic}
  function loadFields(){const s=slides[active]||{title:'',text:'',pic:''};title.value=s.title;body.value=s.text;image.value=['🦉','🌲','🛡️','🔑','⚠️','🖼️','🎨','📅','🧰'].includes(s.pic)?s.pic:''}
  title.oninput=()=>{saveFields();draw()};body.oninput=()=>{saveFields();draw()};image.onchange=()=>{saveFields();draw()};
  b(controls,'+ Нов слайд',()=>{saveFields();slides.push({title:'',text:'',pic:'🖼️'});active=slides.length-1;loadFields();draw()});b(controls,'Изтрий слайд',()=>{if(slides.length<=1)return;slides.splice(active,1);active=Math.max(0,active-1);loadFields();draw()});b(controls,'Премести наляво',()=>{if(active<1)return;[slides[active-1],slides[active]]=[slides[active],slides[active-1]];active--;draw()});b(controls,'Премести надясно',()=>{if(active>=slides.length-1)return;[slides[active+1],slides[active]]=[slides[active],slides[active+1]];active++;draw()});
  if(id>=47&&id<=49){const themes=choose(work,'Дизайн',id===47?['Горска','Дигитална']:id===48?['Дигитална','Изложба']:['Изложба','Дигитална']);themes.onchange=()=>{theme=themes.value;draw()}}
  if(id===50){const repair=row(work);for(const n of ['Възстанови пропорциите','Увеличи текста','Подобри контраста','Подравни обектите'])b(repair,n,()=>{repairs.add(n);say('✓ '+n);if(n==='Подобри контраста')slide.style.color='#07172b';if(n==='Увеличи текста')txt.style.fontSize='20px'});}
  function openPresentation(){saveFields();const overlay=e(document.body,'div',undefined,'g5-present'),box=e(overlay,'div',undefined,'g5-slide'),ph=e(box,'h4'),pp=e(box,'div','','g5-picture'),pt=e(box,'p');let pos=0;function show(){const s=slides[pos];ph.textContent=s.title;pp.textContent=s.pic;pt.textContent=s.text;presented.add(s.title);say('Демонстрация: '+(pos+1)+' от '+slides.length)}show();const nav=row(overlay);b(nav,'← Предишен',()=>{pos=Math.max(0,pos-1);show()});b(nav,'Следващ →',()=>{pos=Math.min(slides.length-1,pos+1);show()});b(nav,'Esc · Изход',()=>{overlay.remove();say('✓ Демонстрацията приключи.')})}
  b(work,'▶ Демонстрация',openPresentation);b(work,'Запази копие',()=>{saveFields();saved=true;say('✓ Презентацията е запазена като копие.')});loadFields();draw();
  const exact=()=>{saveFields();return slides.length===specs.need.length&&slides.every((s,i)=>s.title===specs.need[i]&&s.text.trim().length>=3&&s.pic)};
  return {field,check:()=>exact()&&saved&&specs.need.every(x=>presented.has(x))&&(id<47||id>49||!!theme)&&(id!==50||repairs.size===4)};
 }
 if(id===51){
  p(field,'Завърши контролния панел на проекта „Еко ден“. За всяка част избери правилния инструмент, изпълни проверката и отбележи продукта като готов.');
  const products=[['Източници','Браузър'],['Графика','Графичен редактор'],['Програма','Scratch'],['Документ','Текстообработка'],['Таблица','Електронна таблица'],['Презентация','Програма за презентации']],done=new Set(),grid=e(field,'div',undefined,'g5-project-grid');
  products.forEach(([name,correct])=>{const card=e(grid,'section',undefined,'g5-project');e(card,'h4',name);const s=choose(card,'Инструмент за '+name,mix([correct,'Калкулатор','Аудиоплейър'],name.length));b(card,'Провери '+name,()=>{if(s.value===correct){done.add(name);card.classList.add('done');say('✓ '+name+' е готов.')}else say('Избери подходящ инструмент за '+name+'.')})});
  const structure=choose(field,'Основна папка',['Еко_ден','Нова папка','Изтегляния']);const sources=choose(field,'Надеждни източници',['2','0','1']);const sum=choose(field,'Бюджетът има',['Формули и обща сума','Само ръчно написани числа','Само цветове']);
  return {field,check:()=>done.size===6&&structure.value==='Еко_ден'&&sources.value==='2'&&sum.value==='Формули и обща сума'};
 }
};
})();
