/* KMIT 5 offline internet simulations. No navigation to real sites, network requests or email delivery. */
'use strict';
function grade5InternetSimulation(field,id,{e,b,p,norm,status,mix}){
 const top=e(field,'div',undefined,'g5-view g5-internet');
 field.append(status);
 p(top,'Учебна симулация: адресите, писмата и резултатите са измислени. Не въвеждай истински лични данни.');
 const input=(host,label,placeholder='')=>{const l=e(host,'label',label),x=e(l,'input');x.type='text';x.autocomplete='off';x.spellcheck=false;x.placeholder=placeholder;x.setAttribute('aria-label',label);return x};
 const select=(host,label,opts)=>{const l=e(host,'label',label),x=e(l,'select');e(x,'option','— избери —').value='';opts.forEach(o=>e(x,'option',o).value=o);x.setAttribute('aria-label',label);return x};
 const actions=host=>e(host,'div',undefined,'g5-confirm');
 const feedback=(message,ok=false)=>{status.textContent=message;status.classList.toggle('g5-done',ok)};
 const heading=(host,title)=>e(host,'h4',title);
 const exact=(value,target)=>norm(value).replace(/[.!?]+$/,'')===norm(target).replace(/[.!?]+$/,'');
 const text=(h,label,placeholder)=>{const l=e(h,'label',label),x=e(l,'textarea');x.rows=3;x.placeholder=placeholder;x.setAttribute('aria-label',label);x.autocomplete='off';return x};

 if(id===9){
  p(top,'Отвори учебния адрес https://biblioteka.example/, избери „Каталог“, върни се назад, после напред. Обнови каталога и откажи подозрителната реклама.');
  const browser=e(top,'section',undefined,'g5-browser-sim'),bar=actions(browser);
  const address=input(browser,'Адресна лента','https://biblioteka.example/');
  const page=e(browser,'div',undefined,'g5-internet-page');
  const pages={
   'https://biblioteka.example/':{title:'📚 Библиотека',body:'Добре дошли в библиотеката на дигиталния град! Разгледай каталога с учебни книги.'},
   'https://biblioteka.example/catalog':{title:'📖 Каталог на библиотеката',body:'Нови книги: „Природата около нас“ и „Откриватели“.'}
  };
  let history=[],idx=-1,visited=false,followed=false,wentBack=false,wentForward=false,refreshed=false,declined=false;
  const start='https://biblioteka.example/',cat=start+'catalog';
  function draw(){
   page.replaceChildren();const here=history[idx];address.value=here||'';
   back.disabled=idx<=0;forward.disabled=idx<0||idx===history.length-1;refresh.disabled=idx<0;
   if(!here){heading(page,'Нова страница');p(page,'Въведи известен учебен адрес.');return}
   heading(page,pages[here].title);p(page,pages[here].body);
   if(here===start)b(page,'🔗 Каталог',()=>{followed=true;open(cat)});
   if(here===cat){
    if(declined)p(page,'✓ Подозрителната реклама е докладвана и затворена.');
    else{const ad=e(page,'div',undefined,'g5-warning');heading(ad,'⚠️ Реклама: „Спечели награда!“');p(ad,'Неочаквано искане за парола.');b(ad,'Откажи и докладвай',()=>{declined=true;draw();feedback('✓ Правилно — отказа искането за парола.',true)});b(ad,'Въведи парола',()=>{feedback('Не въвеждай парола в подозрителна реклама. Избери безопасно действие.')})}
   }
  }
  function open(url){if(!Object.hasOwn(pages,url)){feedback('Този адрес не е част от учебния браузър. Провери изписването.');return}history=history.slice(0,idx+1);history.push(url);idx=history.length-1;if(url===start)visited=true;draw();feedback('Страницата е отворена.') }
  const back=b(bar,'← Назад',()=>{if(idx>0){idx--;if(followed&&history[idx]===start)wentBack=true;draw();feedback('Върна се назад.')}}),
  forward=b(bar,'Напред →',()=>{if(idx<history.length-1){idx++;if(wentBack&&history[idx]===cat)wentForward=true;draw();feedback('Продължи напред.')}}),
  refresh=b(bar,'↻ Обнови',()=>{if(idx>=0){if(wentForward&&history[idx]===cat)refreshed=true;draw();feedback('Страницата е обновена.')}});
  b(bar,'Отвори адреса',()=>{let url=address.value.trim().toLowerCase();if(url==='biblioteka.example'||url==='https://biblioteka.example')url=start;open(url)});
  b(top,'Нулирай лабораторията',()=>{history=[];idx=-1;visited=followed=wentBack=wentForward=refreshed=declined=false;draw();feedback('')});draw();
  return {field,check:()=>visited&&followed&&wentBack&&wentForward&&refreshed&&declined};
 }

 if(id===10){
  p(top,'Отбележи четирите съобщения в правилните папки. Прегледай съмнителното писмо, докладвай го като спам, после състави адреса на клуба.');
  const messages=[
   {title:'Приветствие от учителя',from:'teacher@klas.example',state:'Получено',folder:'Входящи',body:'Добре дошли в учебната поща!'},
   {title:'Покана за изложба',from:'club@klas.example',state:'Изпратено',folder:'Изпратени',body:'Изпратих поканата до клуба.'},
   {title:'Недовършен доклад',from:'club@klas.example',state:'Незавършено писмо',folder:'Чернови',body:'Докладът предстои да бъде довършен.'},
   {title:'Награда срещу парола',from:'prize@unknown.example',state:'Получено от непознат',folder:'Спам',body:'„Дай паролата си, за да получиш подарък.“ — учебна измама.'}
  ];
  const choices=['Входящи','Изпратени','Чернови','Спам','Кошче'];
  const nav=actions(top),view=e(top,'div',undefined,'g5-internet-page'),detail=e(top,'div',undefined,'g5-internet-page');
  const placed={};let active='За подреждане',opened=-1,reported=false;
  function showMessage(i){opened=i;const m=messages[i];detail.replaceChildren();heading(detail,m.title);p(detail,'От: '+m.from);p(detail,'Състояние: '+m.state);p(detail,m.body);
   if(i===3){b(detail,'Докладвай като спам',()=>{placed[i]='Спам';reported=true;opened=-1;detail.replaceChildren();p(detail,'✓ Съобщението е докладвано.');draw();feedback('Съмнителното писмо е преместено в Спам.',true)});b(detail,'Сподели паролата',()=>feedback('Не споделяй парола. Използвай докладване.'))}
   else{const sel=select(detail,'Премести в папка',choices);b(detail,'Премести писмото',()=>{if(!sel.value){feedback('Избери папка.');return}placed[i]=sel.value;detail.replaceChildren();p(detail,'Писмото е преместено в '+sel.value+'.');opened=-1;draw();feedback('Провери дали папката отговаря на състоянието му.')})}
  }
  function draw(){nav.replaceChildren();view.replaceChildren();['За подреждане',...choices].forEach(f=>{let count=messages.filter((_,i)=>(placed[i]||'За подреждане')===f).length;const x=b(nav,f+' ('+count+')',()=>{active=f;detail.replaceChildren();draw()});x.classList.toggle('g5-active',active===f)});heading(view,active);messages.forEach((m,i)=>{if((placed[i]||'За подреждане')!==active)return;const row=e(view,'div',undefined,'g5-preview-row');b(row,'✉ '+m.title,()=>showMessage(i));p(row,m.from+' · '+m.state)});if(!messages.some((_,i)=>(placed[i]||'За подреждане')===active))p(view,'Няма писма в тази папка.')}
  heading(top,'Състави адрес на клуба');
  const user=input(top,'Локална част','club'),domain=input(top,'Домейн','klas.example'),preview=p(top,'Адрес: —');
  function update(){preview.textContent='Адрес: '+(user.value.trim()||'…')+'@'+(domain.value.trim()||'…')}
  user.oninput=domain.oninput=update;draw();
  b(top,'Нулирай лабораторията',()=>{Object.keys(placed).forEach(k=>delete placed[k]);active='За подреждане';opened=-1;reported=false;user.value=domain.value='';update();detail.replaceChildren();draw();feedback('')});
  return {field,check:()=>reported&&messages.every((m,i)=>placed[i]===m.folder)&&norm(user.value)==='club'&&norm(domain.value)==='klas.example'};
 }

 if(id===11){
  p(top,'1. Изпрати покана до club@klas.example с тема „Изложба“, текст „Здравейте, каним Ви на изложба в петък. Поздрави!“ и файл pokana.png. 2. Отговори на писмото на учителя с „Да, ще участваме.“ 3. Препрати графика до organizer@klas.example.');
  const mail=e(top,'div',undefined,'g5-internet-page'),nav=actions(mail),body=e(mail,'div'),sent=[];let task1=false,task2=false,task3=false,mode='inbox';
  const inbox=[
   {title:'Участие в изложбата',from:'teacher@klas.example',body:'Ще участвате ли в изложбата в петък?'},
   {title:'График на изложбата',from:'club@klas.example',body:'Начало в 10:00 ч. Моля, предайте на организатора.'}
  ];
  function renderSent(){mode='sent';body.replaceChildren();heading(body,'Изпратени ('+sent.length+')');sent.forEach(m=>{const c=e(body,'div',undefined,'g5-preview-row');heading(c,m.subject);p(c,'До: '+m.to);p(c,m.message);if(m.attach)p(c,'📎 '+m.attach)});if(!sent.length)p(body,'Все още няма изпратени учебни писма.')}
  function renderInbox(){mode='inbox';body.replaceChildren();heading(body,'Входящи');inbox.forEach((m,i)=>{const c=e(body,'div',undefined,'g5-preview-row');b(c,'✉ '+m.title,()=>read(i));p(c,'От: '+m.from)})}
  function read(i){mode='read';const m=inbox[i];body.replaceChildren();heading(body,m.title);p(body,'От: '+m.from);p(body,m.body);
   b(body,'Отговор',()=>compose('reply',i));b(body,'Препрати',()=>compose('forward',i));
  }
  function compose(kind='new',i=-1){
   mode='compose';body.replaceChildren();heading(body,kind==='new'?'Ново писмо':kind==='reply'?'Отговор':'Препращане');const m=inbox[i];
   const to=input(body,'До','club@klas.example'),subject=input(body,'Тема','Изложба'),msg=text(body,'Текст на писмото','Напиши учтив текст…'),files=select(body,'Прикачен файл',['pokana.png','plan.pdf','snimka.jpg']);
   if(kind==='reply'){to.value=m.from;subject.value='Re: '+m.title}
   if(kind==='forward'){subject.value='Fwd: '+m.title;msg.value='Препращам графика.\n\n'+m.body}
   b(body,'Изпрати учебното писмо',()=>{
    const dest=norm(to.value),sub=norm(subject.value),content=msg.value.trim(),attachment=files.value;
    let ok=false;
    if(kind==='new')ok=dest==='club@klas.example'&&sub==='изложба'&&exact(content,'Здравейте, каним Ви на изложба в петък. Поздрави!')&&attachment==='pokana.png';
    if(kind==='reply')ok=i===0&&dest===m.from&&sub===norm('Re: '+m.title)&&exact(content,'Да, ще участваме.')&&!attachment;
    if(kind==='forward')ok=i===1&&dest==='organizer@klas.example'&&sub===norm('Fwd: '+m.title)&&content.includes(m.body)&&!attachment;
    if(!ok){feedback('Провери задачата: правилен получател, тема, текст, файл и команда. Нищо не е изпратено.');return}
    if(kind==='new')task1=true;if(kind==='reply')task2=true;if(kind==='forward')task3=true;
    sent.push({to:to.value,subject:subject.value,message:content,attach:attachment});
    renderSent();feedback('✓ Учебно писмо е изпратено. Изпълнени действия: '+[task1,task2,task3].filter(Boolean).length+' от 3.',true);
   });
  }
  b(nav,'+ Ново писмо',()=>compose());b(nav,'Входящи',renderInbox);b(nav,'Изпратени',renderSent);renderInbox();
  b(top,'Нулирай лабораторията',()=>{sent.length=0;task1=task2=task3=false;renderInbox();feedback('')});
  return {field,check:()=>task1&&task2&&task3};
 }

 // Two distinct research scenarios use a closed, deterministic collection of results.
 if(id===12||id===13){
  const delta=id===12;
  const scenario=delta?{
    query:['делфини','дишане'], prompt:'Намери отговор на въпроса „Как дишат делфините?“. Въведи ключовите думи делфини дишане, отвори два надеждни източника, избери ги и запиши потвърден факт.',
    results:[
     {title:'Научен музей: Делфините',domain:'muzei.example',desc:'Автор: учебен научен екип. Делфините са бозайници и дишат въздух с бели дробове.',kind:'reference',fact:'Делфините дишат въздух с бели дробове.'},
     {title:'Делфин – играчка за басейн',domain:'shop.example',desc:'Реклама: купи синя надуваема играчка.',kind:'ad',fact:'Няма научна информация за дишането.'},
     {title:'Енциклопедия: Морски бозайници',domain:'encyclopedia.example',desc:'Редакционен екип. Делфините изплуват на повърхността, за да поемат въздух през дихателния отвор.',kind:'reference',fact:'Делфините дишат въздух с бели дробове.'},
     {title:'Анонимен форум: странни факти',domain:'forum.example',desc:'Липсват автор и източници. Някой твърди, че делфинът диша с хриле.',kind:'unverified',fact:'Непотвърдено твърдение.'}
    ],answers:['Делфините дишат въздух с бели дробове.','Делфините дишат с хриле.','Делфините не се нуждаят от въздух.']
  }:{
    query:['пирин','вихрен'], prompt:'Подготви кратка справка за Вихрен. Използвай ключовите думи Пирин Вихрен, сравни два независими учебни източника и избери потвърдения факт. След това изпрати отчета.',
    results:[
     {title:'Учебен парк: Върхове в Пирин',domain:'park.example',desc:'Автор: учебен екип. Вихрен е най-високият връх на Пирин.',kind:'reference',fact:'Вихрен е най-високият връх в Пирин.'},
     {title:'Промоция на туристически обувки',domain:'shop.example',desc:'Реклама за пешеходен туризъм.',kind:'ad',fact:'Няма данни за височината на върховете.'},
     {title:'Географска енциклопедия: Пирин',domain:'geography.example',desc:'Редакционен екип. Вихрен е първенец на Пирин, висок 2914 m.',kind:'reference',fact:'Вихрен е най-високият връх в Пирин.'},
     {title:'Коментар без автор: Най-високият връх',domain:'forum.example',desc:'Непроверено твърдение, че връх Мусала се намира в Пирин.',kind:'unverified',fact:'Непотвърдено твърдение.'}
    ],answers:['Вихрен е най-високият връх в Пирин.','Мусала е най-високият връх в Пирин.','Пирин няма върхове.']
  };
  p(top,scenario.prompt);
  const search=input(top,'Ключови думи',scenario.query.join(' '));
  b(top,'Търси в учебния набор',()=>doSearch());
  const results=e(top,'div',undefined,'g5-internet-page'),detail=e(top,'div',undefined,'g5-internet-page');
  let goodQuery=false,opened=new Set(),chosen=new Set(),verified=false,submitted=false;
  const proof=e(top,'div',undefined,'g5-internet-page');heading(proof,'Справка от два източника');const fact=select(proof,'Потвърден факт',mix(scenario.answers,id)),sources=p(proof,'Избрани източници: няма.');
  fact.onchange=()=>{verified=submitted=false;feedback('Провери отново справката.')};
  function showSources(){sources.textContent='Избрани източници: '+([...chosen].map(i=>scenario.results[i].title+' · '+scenario.results[i].domain).join(' | ')||'няма.')}
  function showResult(i){opened.add(i);const r=scenario.results[i];detail.replaceChildren();heading(detail,r.title);p(detail,'https://'+r.domain+'/');p(detail,r.desc);p(detail,r.fact);b(detail,chosen.has(i)?'Премахни източника':'Добави като източник',()=>{if(chosen.has(i))chosen.delete(i);else chosen.add(i);verified=submitted=false;showSources();showResult(i);feedback('Сравни избраните източници.')})}
  function doSearch(){
   const terms=norm(search.value).split(/\s+/).filter(Boolean);
   goodQuery=scenario.query.every(t=>terms.includes(t));opened=new Set();chosen=new Set();verified=submitted=false;showSources();detail.replaceChildren();results.replaceChildren();heading(results,'Резултати за: '+search.value.trim());
   if(!goodQuery){p(results,'Резултатите са твърде общи или липсват. Добави точните ключови думи от задачата.');feedback('Уточни заявката.');return}
   scenario.results.forEach((r,i)=>{const card=e(results,'article',undefined,'g5-preview-row');if(r.kind==='ad')e(card,'strong','Реклама');b(card,r.title,()=>showResult(i));p(card,'https://'+r.domain+'/');p(card,r.desc)});
   feedback('Отвори резултатите, сравни ги и избери два източника.');
  }
  function confirm(){verified=goodQuery&&opened.has(0)&&opened.has(2)&&chosen.size===2&&chosen.has(0)&&chosen.has(2)&&fact.value===scenario.answers[0];submitted=false;feedback(verified?'✓ Фактът е подкрепен от два независими източника.':'Провери ключовите думи, двата независими източника и факта.',verified)}
  b(proof,'Провери справката',confirm);
  if(!delta){
   const mail=e(top,'section',undefined,'g5-internet-page');heading(mail,'Изпрати учебния отчет');p(mail,'До: teacher@klas.example · Тема: Отчет за изложба · Прикачен файл: otchet.txt');
   const to=input(mail,'До','teacher@klas.example'),sub=input(mail,'Тема','Отчет за изложба'),attachment=select(mail,'Прикачен файл',['otchet.txt','pokana.png','nepoznat.exe']);
   [to,sub].forEach(x=>x.oninput=()=>submitted=false);attachment.onchange=()=>submitted=false;
   b(mail,'Изпрати отчета',()=>{submitted=verified&&norm(to.value)==='teacher@klas.example'&&norm(sub.value)==='отчет за изложба'&&attachment.value==='otchet.txt';feedback(submitted?'✓ Учебният отчет е изпратен с проверен факт и посочени източници.':'Първо провери справката, после попълни точния адрес, тема и файл.',submitted)});
  }
  search.oninput=()=>{goodQuery=verified=submitted=false;results.replaceChildren();detail.replaceChildren();opened.clear();chosen.clear();showSources()};
  b(top,'Нулирай проучването',()=>{search.value='';search.oninput();fact.value='';feedback('')});
  return {field,check:()=>verified&&(delta||submitted)};
 }
 return null;
}
