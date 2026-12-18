/* KMIT 5 shared mission player, scoped to approved topics. */
(()=>{
'use strict';
const data=grade5Core;
const e=(p,t,v,c)=>{const a=document.createElement(t);if(v!==undefined)a.textContent=v;if(c)a.className=c;p.append(a);return a};
const b=(p,t,fn,c='choice')=>{const a=e(p,'button',t,c);a.type='button';a.onclick=fn;return a};
const p=(parent,text)=>e(parent,'p',text);
const mix=(values,seed=1)=>{const out=values.slice();for(let i=out.length-1;i>0;i--){const j=(seed*31+i*17)%(i+1);[out[i],out[j]]=[out[j],out[i]]}return out};
const norm=x=>String(x).trim().toLocaleLowerCase('bg').replace(/\s+/g,' ');
const css=document.createElement('style');css.textContent=`
.g5-core{max-width:1380px;margin:auto}.g5-core .quest-hero{margin:0 0 16px}.g5-core .quest-panel{min-width:0}.g5-core .quest-layout{align-items:start}.g5-core .g5-tools{display:flex;gap:8px;flex-wrap:wrap;margin:0 0 16px;align-items:center}.g5-tools a{color:inherit;text-decoration:none}.g5-core fieldset{margin:12px 0;padding:14px;border:1px solid #536985;border-radius:12px;min-width:0}.g5-core legend{font-weight:700;padding:0 8px;max-width:100%}.g5-core label{display:flex;align-items:center;gap:9px;margin:6px 0;flex-wrap:wrap}.g5-core input[type=radio]{accent-color:#72dacd;width:18px;height:18px}.g5-core input[type=text],.g5-core select{background:#101827;color:#eef3ff;border:1px solid #7586a0;padding:10px;border-radius:8px;font:inherit;width:100%;max-width:100%;box-sizing:border-box}.g5-core .g5-work{display:grid;grid-template-columns:repeat(auto-fit,minmax(min(100%,210px),1fr));gap:12px;margin:12px 0}.g5-core .g5-view{background:#16243b;border:1px solid #536985;border-radius:12px;padding:14px;min-width:0}.g5-core .g5-view h4{margin:0 0 10px;color:#72dacd}.g5-core .g5-preview-row{margin:8px 0;padding:9px;border-radius:8px;background:#233751;overflow-wrap:anywhere}.g5-core .g5-file{display:flex;align-items:center;gap:8px;flex-wrap:wrap;margin:6px 0}.g5-core .g5-file button{flex:1;text-align:left}.g5-core .g5-file button[aria-pressed=true]{border:2px solid #72dacd}.g5-core .g5-active{border-color:#72dacd!important}.g5-core .g5-order{display:grid;gap:7px;padding-left:22px}.g5-core .g5-order li{display:flex;align-items:center;gap:7px;flex-wrap:wrap;padding:6px;background:#1a293e;border-radius:8px}.g5-core .g5-order li span{flex:1;min-width:120px}.g5-core .g5-feedback{font-weight:700;min-height:26px}.g5-core .g5-wrong{border-color:#f59e0b!important}.g5-core progress{width:100%;accent-color:#72dacd;height:14px}.g5-core .g5-steps{display:grid;gap:7px}.g5-core .g5-steps button{text-align:left;white-space:normal}.g5-core .g5-steps button[aria-current=step]{border:2px solid #72dacd}.g5-core .g5-sim-window{background:#eef1fa;color:#192137;border:2px solid #7586a0;border-radius:10px;overflow:hidden;margin:12px auto;width:75%;transition:width .25s}.g5-core .g5-sim-window.max{width:100%}.g5-core .g5-sim-window h4{margin:0;background:#33476c;color:#fff;padding:12px}.g5-core .g5-sim-window p{padding:10px;color:#192137}.g5-core .g5-sim-window.min p{display:none}.g5-core .g5-layout-preview{position:relative;min-height:90px;padding:10px;display:grid;gap:8px}.g5-core .g5-confirm{display:flex;flex-wrap:wrap;gap:8px;margin:10px 0}.g5-core .g5-note{margin-top:20px}.g5-core .g5-note summary{font-weight:700;cursor:pointer}.g5-core .g5-note .lesson{margin:12px 0}.g5-core .g5-done{color:#86efac}.g5-core .g5-finish{font-size:clamp(24px,4vw,36px)}.g5-core .g5-panel-button{margin-top:14px}.g5-core .g5-status{min-height:24px}.g5-core .g5-internet{margin-top:12px}.g5-internet .g5-internet-page{background:#101827;border:1px solid #536985;border-radius:12px;padding:12px;margin:12px 0;overflow-wrap:anywhere}.g5-internet .g5-internet-page:empty{display:none}.g5-internet textarea{width:100%;box-sizing:border-box;resize:vertical;background:#101827;color:#eef3ff;border:1px solid #7586a0;border-radius:8px;padding:10px;font:inherit}.g5-internet .g5-warning{background:#503b27;border:1px solid #f59e0b;border-radius:10px;padding:12px}.g5-internet .g5-preview-row .choice{white-space:normal;text-align:left}.g5-core .g5-tools .choice{min-height:44px}.g5-core .g5-work .choice{white-space:normal}.g5-media .g5-pixel-grid{display:grid;gap:2px;max-width:320px;margin:auto}.g5-media .g5-pixel{aspect-ratio:1;border:1px solid #6b7891;border-radius:4px;padding:0;min-width:0;min-height:0;cursor:pointer;width:100%;box-sizing:border-box}.g5-media .g5-pixel:focus-visible{outline:3px solid #fff;outline-offset:1px;z-index:1}.g5-media .g5-confirm .choice[aria-pressed=true]{outline:2px solid #72dacd}.g5-media .g5-poster{display:flex;flex-direction:column;justify-content:space-around;align-items:center;min-height:200px;border-radius:12px;position:relative;text-align:center;padding:12px;overflow-wrap:anywhere;gap:12px}.g5-media .g5-poster-art{font-size:clamp(28px,6vw,48px)}.g5-media audio,.g5-media video{display:block;margin:10px auto}.g5-media [hidden]{display:none!important}.g5-media input[type=range]{width:100%;accent-color:#72dacd}.g5-scratch .g5-block-card{margin:12px 0}.g5-scratch .g5-block-scene{position:relative;width:100%;max-width:560px;aspect-ratio:340/210;background:linear-gradient(90deg,rgba(255,255,255,.06) 1px,transparent 1px),linear-gradient(rgba(255,255,255,.06) 1px,transparent 1px),#101a2d;background-size:10% 16.19%;border:1px solid #536985;border-radius:12px;overflow:hidden;margin:12px auto}.g5-scratch .g5-block-line{position:absolute;height:3px;transform-origin:left center;border-radius:4px;box-shadow:0 0 3px #ffffff40}.g5-scratch .g5-block-dot{position:absolute;transform:translate(-50%,-50%);color:white;font-size:12px}.g5-scratch .g5-stage-label{display:block;color:white}.g5-scratch .g5-code-block,.g5-scratch .g5-add-block{background:#39335d;border:1px solid #a69bf2;color:#fff;border-radius:9px;padding:8px;white-space:normal}.g5-scratch .g5-stack{padding-left:12px}.g5-scratch .g5-stack li{flex-wrap:wrap}.g5-scratch .g5-stack li span{flex:1;min-width:100px}.g5-scratch .g5-robot{display:grid;place-items:center;min-height:110px}.g5-scratch .g5-robot-body{display:grid;place-items:center;width:98px;height:80px;background:#67d3cc;color:#102031;font-weight:bold;font-size:22px;border:4px solid #a6f2e9}.g5-scratch .g5-signal{display:grid;place-items:center;width:88px;height:88px;border-radius:50%;background:#405066;font-size:32px;margin:12px auto;color:white;border:3px solid #9db1cd}.g5-scratch .g5-play-scene{background:#104944;border:1px solid #69bca4;border-radius:12px;padding:18px;text-align:center;min-height:100px;display:grid;gap:12px;align-content:center}.g5-scratch .g5-trace{background:#0d1526;border-radius:10px;padding:10px;overflow-wrap:anywhere}.g5-scratch .g5-trace:empty{display:none}.g5-scratch .g5-trace p{margin:6px 0;padding:7px;border-bottom:1px solid #32425e}.g5-scratch .g5-confirm .choice{white-space:normal}@media(max-width:780px){.g5-core .quest-layout{grid-template-columns:1fr}.g5-core .quest-journal{order:-1}.g5-core .g5-steps{grid-template-columns:repeat(2,minmax(0,1fr))}.g5-core .quest-hero{align-items:flex-start}.g5-core .quest-visual{font-size:44px}.g5-core .g5-sim-window{width:100%}}
`;document.head.append(css);
function task(parent,t,seed){
 const field=e(parent,'fieldset'), legend=e(field,'legend',t.prompt);
 let check;
 if(t.type==='select'){
   const name='g5-'+seed;
   mix(t.options,seed).forEach(v=>{const l=e(field,'label'),x=e(l,'input');x.type='radio';x.name=name;x.value=v;e(l,'span',v)});
   check=()=>field.querySelector('input:checked')?.value===t.correct;
 }else if(t.type==='text'){
   const x=e(field,'input');x.type='text';x.autocomplete='off';x.spellcheck=false;x.setAttribute('aria-label',t.prompt);
   const d=e(field,'details');e(d,'summary','💡 Подсказка');p(d,t.hint);
   check=()=>norm(x.value)===norm(t.correct);
 }else if(t.type==='order'){
   let order=mix(t.steps,seed);if(order.every((x,i)=>x===t.steps[i]))order.reverse();
   const ol=e(field,'ol',undefined,'g5-order');
   function draw(){ol.replaceChildren();order.forEach((v,i)=>{const li=e(ol,'li');e(li,'span',v);const up=b(li,'↑',()=>{[order[i-1],order[i]]=[order[i],order[i-1]];draw()});up.disabled=i===0;up.setAttribute('aria-label','Премести нагоре: '+v);const down=b(li,'↓',()=>{[order[i+1],order[i]]=[order[i],order[i+1]];draw()});down.disabled=i===order.length-1;down.setAttribute('aria-label','Премести надолу: '+v)})}draw();
   check=()=>order.every((x,i)=>x===t.steps[i]);
 }else if(t.type==='workbench'){
   const grid=e(field,'div',undefined,'g5-work'),controls=e(grid,'div'),view=e(grid,'section',undefined,'g5-view');
   e(view,'h4',t.scene);const rows=e(view,'div');
   const inputs=t.fields.map((f,i)=>{const l=e(controls,'label',f.label),x=e(l,'select');e(x,'option','— избери —').value='';mix(f.options.filter(Boolean),seed+i).forEach(v=>e(x,'option',v).value=v);return x});
   function draw(){rows.replaceChildren();t.fields.forEach((f,i)=>{const r=e(rows,'div',undefined,'g5-preview-row');e(r,'strong',f.label+': ');e(r,'span',inputs[i].value||'—')})}
   inputs.forEach(x=>x.onchange=draw);draw();
   check=()=>t.fields.every((f,i)=>inputs[i].value===f.correct);
 }
 return {field,check};
}
function simulation(parent,id){
 const field=e(parent,'fieldset'), title=e(field,'legend','Практическа лаборатория'),status=e(field,'p','','g5-status');
 if(id>=42&&id<=51)return grade5OfficeSimulation(field,id,{e,b,p,norm,status,mix});
 if(id>=37&&id<=41)return grade5TextSimulation(field,id,{e,b,p,norm,status,mix});
 if(id>=24&&id<=35)return grade5ScratchSimulation(field,id,{e,b,p,norm,status,mix});
 if(id>=14&&id<=22)return grade5MediaSimulation(field,id,{e,b,p,norm,status,mix});
 if(id>=9&&id<=13)return grade5InternetSimulation(field,id,{e,b,p,norm,status,mix});
 if(id===5){
   p(field,'Натисни последователно Максимизирай, Възстанови, Минимизирай, Върни и запази новото копие. Наблюдавай прозореца.');
   const view=e(field,'div',undefined,'g5-sim-window');e(view,'h4','🖼️ Табела – редактор');p(view,'Училищна изложба');
   const controls=e(field,'div',undefined,'g5-confirm'),seq=['Максимизирай','Възстанови','Минимизирай','Върни','Записване като'];let pos=0, saved=false;
   const fname=e(field,'input');fname.type='text';fname.placeholder='tabela.png';fname.setAttribute('aria-label','Име на новото копие');fname.hidden=true;
   const save=b(field,'Запази',()=>{if(norm(fname.value)==='tabela.png'){saved=true;status.textContent='✓ Копието е запазено.'}else{saved=false;status.textContent='Въведи tabela.png.'}});save.hidden=true;fname.oninput=()=>saved=false;
   seq.forEach((name,i)=>b(controls,name,()=>{if(i!==pos){status.textContent='Провери последователността.';return}pos++;view.classList.toggle('max',i===0);view.classList.toggle('min',i===2);if(i===4){fname.hidden=false;save.hidden=false}status.textContent='Изпълнени действия: '+pos+' от '+seq.length}));
   b(field,'Нулирай лабораторията',()=>{pos=0;saved=false;view.classList.remove('max','min');fname.value='';fname.hidden=save.hidden=true;status.textContent=''});
   return {field,check:()=>pos===seq.length&&saved};
 }
 if(id===6){
   p(field,'Избери носител и добави всички три файла. Носителят трябва да има достатъчно място. След това провери записа.');
   const sel=e(field,'select');['— избери —','12 MB','20 MB','8 MB'].forEach((v,i)=>e(sel,'option',v).value=i?parseInt(v):'');sel.setAttribute('aria-label','Капацитет на носителя');
   const files=[['karta.png',5],['razkaz.mp3',7],['plan.txt',3]], chosen=new Set();
   const area=e(field,'div',undefined,'g5-confirm'),meter=e(field,'progress');meter.max=20;let saved=false;
   const btns=files.map(([n,v],i)=>b(area,'+ '+n+' ('+v+' MB)',()=>{if(chosen.has(i))chosen.delete(i);else chosen.add(i);saved=false;draw()}));
   function draw(){let sum=[...chosen].reduce((a,i)=>a+files[i][1],0),cap=Number(sel.value);meter.max=cap||20;meter.value=Math.min(sum,meter.max);status.textContent='Избрани: '+sum+' MB · '+(cap?(cap>=sum?'Свободни: '+(cap-sum)+' MB':'Недостиг: '+(sum-cap)+' MB'):'избери носител');btns.forEach((x,i)=>{x.setAttribute('aria-pressed',String(chosen.has(i)));x.classList.toggle('g5-active',chosen.has(i))})}
   sel.onchange=()=>{saved=false;draw()};b(field,'Запиши архива',()=>{saved=chosen.size===3&&Number(sel.value)>=15;status.textContent+=saved?' · ✓ записът е успешен':' · Провери файловете и капацитета.'});draw();
   return {field,check:()=>saved&&chosen.size===3&&Number(sel.value)>=15};
 }
 if(id===7||id===8){
   const initial=id===7?{'Projekt':['plan.txt','foto.png','pesen.mp3']}:{'Projekt':['afish.png','chernova.txt'],'Учител':[],'Архив':[]};
   let folders,active,selected,clip;const nav=e(field,'div',undefined,'g5-confirm'),list=e(field,'div',undefined,'g5-view'),ops=e(field,'div',undefined,'g5-confirm');
   p(field,id===7?'Създай три папки Tekstove, Snimki и Zvuk. Премести plan.txt, foto.png и pesen.mp3 в съответните папки.':'Копирай afish.png от Projekt в Учител. Преименувай копието на afish_gotov.png. Премести chernova.txt в Архив. Оригиналният афиш трябва да остане.');
   const name=e(field,'input');name.type='text';name.placeholder=id===7?'Име на папка':'Ново име на файла';name.setAttribute('aria-label',name.placeholder);
   function reset(){folders=JSON.parse(JSON.stringify(initial));active='Projekt';selected='';clip=null;name.value='';draw('')}
   function draw(msg){nav.replaceChildren();list.replaceChildren();Object.keys(folders).forEach(f=>{const x=b(nav,'📁 '+f,()=>{active=f;selected='';draw('')});x.classList.toggle('g5-active',f===active)});e(list,'h4','D: / '+active);if(!folders[active].length)p(list,'Празна папка');folders[active].forEach(f=>{const r=e(list,'div',undefined,'g5-file'),x=b(r,'📄 '+f,()=>{selected=f;draw('Избран файл: '+f)});x.setAttribute('aria-pressed',String(selected===f))});status.textContent=msg|| (clip?'Подготвен файл: '+clip.file+' · '+(clip.cut?'преместване':'копиране'):'Избери папка или файл.')}
   const valid=n=>n.length>0&&n.length<=36&&!/[\\/:*?"<>|]/.test(n);
   if(id===7)b(ops,'Създай папка',()=>{const n=name.value.trim();if(!valid(n)||Object.hasOwn(folders,n)){draw('Провери името на папката.');return}folders[n]=[];name.value='';draw('Създадена папка: '+n)});
   const setClip=cut=>{if(!selected){draw('Първо избери файл.');return}clip={from:active,file:selected,cut};draw('Подготвен за '+(cut?'преместване':'копиране')+': '+selected)};
   b(ops,'Копирай',()=>setClip(false));b(ops,'Изрежи',()=>setClip(true));b(ops,'Постави',()=>{if(!clip){draw('Първо копирай или изрежи файл.');return}if(!folders[clip.from].includes(clip.file)||folders[active].includes(clip.file)){draw('Не може да се постави тук.');return}folders[active].push(clip.file);if(clip.cut){folders[clip.from]=folders[clip.from].filter(f=>f!==clip.file);clip=null}draw('Файлът е поставен.')});
   if(id===8)b(ops,'Преименувай',()=>{const n=name.value.trim();if(!selected||!valid(n)||folders[active].includes(n)){draw('Избери файл и въведи подходящо ново име.');return}folders[active]=folders[active].map(f=>f===selected?n:f);if(clip?.from===active&&clip.file===selected)clip.file=n;selected=n;name.value='';draw('Файлът е преименуван.')});
   b(ops,'Нулирай лабораторията',reset);reset();
   const eq=(f,files)=>!!folders[f]&&folders[f].length===files.length&&files.every(x=>folders[f].includes(x));
   return {field,check:()=>id===7?Object.keys(folders).length===4&&eq('Projekt',[])&&eq('Tekstove',['plan.txt'])&&eq('Snimki',['foto.png'])&&eq('Zvuk',['pesen.mp3']):eq('Projekt',['afish.png'])&&eq('Учител',['afish_gotov.png'])&&eq('Архив',['chernova.txt'])};
 }
 if(id===4){
   p(field,'Изгради работеща система за записване на глас. Щракни по едно устройство за всяка роля, после натисни Тествай.');
   const choices=[['Вход','Микрофон','Клавиатура','Говорители'],['Обработка','Процесор','Монитор','Принтер'],['Съхранение','SSD','RAM','Клавиатура'],['Изход','Говорители','Микрофон','Скенер']];
   const view=e(field,'div',undefined,'g5-work'),selected=[],cards=[];let passed=false;
   choices.forEach(([label,...opts],i)=>{const c=e(view,'div',undefined,'g5-view');e(c,'h4',label);const val=p(c,'—');const buttons=mix(opts,i+4).map(v=>b(c,v,()=>{selected[i]=v;val.textContent=v;passed=false;status.textContent='';buttons.forEach(x=>x.classList.toggle('g5-active',x.textContent===v))}));cards.push(val)});
   b(field,'▶ Тествай системата',()=>{passed=choices.every((r,i)=>selected[i]===r[1]);status.textContent=passed?'✓ Микрофон → процесор → запис на SSD → говорители':'Провери дали всеки компонент изпълнява правилната роля.'});return {field,check:()=>passed};
 }
 // Intro and safety: an interactive scene where learners identify and repair rules.
 const hazards=id===2?[['🥤 Чаша до клавиатурата','Премести далеч'],['🔌 Повреден кабел','Съобщи на учителя'],['📁 Незапазена работа','Запази файла'],['🖥️ Отворен чужд профил','Уведоми учителя']]:[['🎨 Рисунка без заглавие','Добави ясно заглавие'],['📄 Грешка в поканата','Поправи текста'],['📂 Файл без ясно име','Преименувай'],['💾 Незапазена работа','Запази файла']];
 p(field,id===2?'Огледай четирите места в кабинета и избери правилното действие за всяко.':'Провери четирите детайла на проекта и поправи всеки проблем.');
 const grid=e(field,'div',undefined,'g5-work'),fixed=new Set();
 hazards.forEach(([label,answer],i)=>{const card=e(grid,'div',undefined,'g5-view');e(card,'h4',label);const feedback=p(card,'Непроверено');mix([answer,'Игнорирай','Изтрий всичко'],i+3).forEach(v=>b(card,v,()=>{if(v===answer){fixed.add(i);feedback.textContent='✓ '+answer;feedback.className='g5-done'}else{fixed.delete(i);feedback.textContent='Опитай отново: избери безопасно и подходящо действие.';feedback.className=''}status.textContent='Проверени: '+fixed.size+' / '+hazards.length}))});
 return {field,check:()=>fixed.size===hazards.length};
}
function renderMission(main,m,old,options={}){
 const topic=options.topic||curriculum5.find(t=>t?.id===m.id);if(!topic)return;
 const backRoute=options.backRoute||'#5',backLabel=options.backLabel||'← Към 5. клас',course=options.course||'КМИТ · 5. клас';
 const key=(options.keyPrefix||'klasna-staya/grade5/core/v1/')+m.id;let done=0;
 try{const x=Number(localStorage.getItem(key));if(Number.isInteger(x)&&x>=0&&x<=m.stages.length)done=x}catch{}
 let at=done;
 main.replaceChildren();document.body.classList.add('lesson-focus');
 const root=e(main,'section',undefined,'quest4 g5-core'),tools=e(root,'div',undefined,'g5-tools');
 const back=e(tools,'a',backLabel,'choice');back.href=backRoute;
 const fs=b(tools,'⛶ Цял екран',async()=>{try{if(document.fullscreenElement)await document.exitFullscreen();else await root.requestFullscreen();fs.textContent=document.fullscreenElement?'Изход от цял екран':'⛶ Цял екран'}catch{main.classList.toggle('quest-expanded');fs.textContent=main.classList.contains('quest-expanded')?'Изход от цял екран':'⛶ Цял екран'}});
 root.addEventListener('fullscreenchange',()=>{fs.textContent=document.fullscreenElement?'Изход от цял екран':'⛶ Цял екран'});
 const hero=e(root,'header',undefined,'quest-hero');e(hero,'span',m.icon,'quest-visual');const head=e(hero,'div');p(head,course+' · '+topic.title);e(head,'h1',m.title||m.mission);p(head,m.story||('Практическа мисия по темата „'+topic.title+'“.'));p(head,'Цел: '+m.goal);
 const layout=e(root,'div',undefined,'quest-layout'),panel=e(layout,'section',undefined,'quest-panel'),journal=e(layout,'aside',undefined,'quest-journal');
 function save(){try{localStorage.setItem(key,String(done))}catch{}}
 function restart(){const ask=root.querySelector('.g5-reset-confirm');if(ask){ask.remove();return}const row=e(tools,'div',undefined,'g5-confirm g5-reset-confirm');e(row,'span','Да започнем ли отначало? Напредъкът само за този урок ще бъде изчистен.');b(row,'Да, започни',()=>{done=at=0;save();row.remove();draw();panel.scrollIntoView({block:'start'})},'action');b(row,'Отказ',()=>row.remove())}
 b(tools,'↻ Започни отначало',restart);
 function draw(){
  journal.replaceChildren();e(journal,'h2','Дневник на мисията');p(journal,done+' от '+m.stages.length+' етапа');const prog=e(journal,'progress');prog.max=m.stages.length;prog.value=done;prog.setAttribute('aria-label','Напредък');const steps=e(journal,'div',undefined,'g5-steps');
  m.stages.forEach((s,i)=>{const x=b(steps,(i<done?'✓ ':i>done?'🔒 ':'')+(i+1)+'. '+s.title,()=>{at=i;draw();panel.scrollIntoView({block:'start'})});x.disabled=i>done;x.setAttribute('aria-current',i===at?'step':'false')});
  panel.replaceChildren();
  if(at===m.stages.length){e(panel,'h2','⭐ Мисията е успешна!','g5-finish');p(panel,m.goal);p(panel,'Завърши всички шест етапа. Можеш да повториш мисията или да се върнеш към темите.');b(panel,'Започни отначало',restart);const a=e(panel,'a','Върни се към темите','action');a.href=backRoute;return}
  const stage=m.stages[at];e(panel,'h2','Етап '+(at+1)+': '+stage.title);p(panel,stage.theory).className='quest-theory';const hint=e(panel,'details');e(hint,'summary','💡 Подсказка');p(hint,stage.hint);
  if(at<done){p(panel,'✓ Етапът е успешно проверен.');b(panel,'Продължи',()=>{at++;draw();panel.scrollIntoView({block:'start'})},'action');return}
  const form=e(panel,'form'), checks=stage.tasks.map((t,i)=>task(form,t,m.id*101+at*11+i+1));
  if(at===4)checks.push(simulation(form,m.simId||m.id));
  const submit=e(form,'button','Провери решението','action g5-panel-button');submit.type='submit';const feedback=e(panel,'p','','g5-feedback');feedback.setAttribute('role','status');
  form.onsubmit=evt=>{evt.preventDefault();if(at!==done)return;let wrong=-1;checks.forEach(({field,check},i)=>{const ok=check();field.classList.toggle('g5-wrong',!ok);if(!ok&&wrong===-1)wrong=i});if(wrong!==-1){feedback.textContent='Провери задача '+(wrong+1)+'. '+stage.hint;return}done++;save();feedback.textContent='✓ Всички решения са верни!';feedback.classList.add('g5-done');form.querySelectorAll('input,button,select,textarea').forEach(x=>x.disabled=true);submit.hidden=true;const next=b(panel,'Продължи към '+(done===m.stages.length?'финала':'следващия етап'),()=>{at=done;draw();panel.scrollIntoView({block:'start'})},'action');next.focus();journal.querySelector('progress').value=done;journal.querySelector('p').textContent=done+' от '+m.stages.length+' етапа';steps.children[at].textContent='✓ '+(at+1)+'. '+stage.title;};
 }
 if(m.id>=15&&m.id<=22){const paint=e(root,'p',undefined,'g5-note');const a=e(paint,'a','🎨 Практически файлове за Paint →','action');a.href='#paint-5'}
 if(old){const extra=e(root,'details',undefined,'topic-content g5-note');e(extra,'summary','Допълнителни материали и задачи за работа с учителя');old.open=true;extra.append(old)}
 draw();
}
const prior=render;
function renderElectiveCatalog(main){
 main.replaceChildren();document.body.classList.remove('lesson-focus');
 const root=e(main,'section',undefined,'curriculum-browser g5-elective-catalog'),hero=e(root,'header',undefined,'hero');e(hero,'p','КМИТ – ИУЧ · 5. клас');e(hero,'h1','Интерактивни уроци по избираема подготовка');p(hero,'50 учебни часа по тематичното разпределение. Началният инструктаж не е включен, защото е административна тема за електронния дневник.');
 const tools=e(root,'div',undefined,'g5-tools'),back=e(tools,'a','← Начало','choice');back.href='#home';const search=e(tools,'input');search.type='search';search.placeholder='Търси тема…';search.setAttribute('aria-label','Търси тема в ИУЧ');
 const list=e(root,'div',undefined,'curriculum-list'),groups={};Object.values(grade5Elective).forEach(m=>(groups[m.sectionTitle]??=[]).push(m));
 for(const [name,items] of Object.entries(groups)){const section=e(list,'section',undefined,'curriculum-section');e(section,'h2',name);for(const m of items){const card=e(section,'article',undefined,'topic-card');card.dataset.search=(m.id+' '+m.title+' '+m.mission+' '+name).toLocaleLowerCase('bg');const h=e(card,'div',undefined,'topic-card-heading');e(h,'span',String(m.id),'topic-number');const titles=e(h,'div');e(titles,'h3',m.title);p(titles,m.mission);const a=e(card,'a','▶ Стартирай урока','action');a.href='#iuch-5-lesson-'+m.id}}
 const filter=()=>{const q=norm(search.value);list.querySelectorAll('.topic-card').forEach(x=>x.hidden=!!q&&!x.dataset.search.includes(q));list.querySelectorAll('.curriculum-section').forEach(x=>x.hidden=![...x.querySelectorAll('.topic-card')].some(c=>!c.hidden))};search.oninput=filter;
}
render=function(){
 const route=location.hash;prior();const main=document.getElementById('main');
 const elective=route.match(/^#iuch-5-lesson-(\d+)$/);if(elective&&grade5Elective?.[Number(elective[1])]){const m=grade5Elective[Number(elective[1])];renderMission(main,m,null,{topic:{id:m.id,title:m.title},backRoute:'#iuch-5',backLabel:'← Към КМИТ – ИУЧ',course:'КМИТ – ИУЧ · 5. клас',keyPrefix:'klasna-staya/grade5/elective/v1/'});return}
 if(route==='#iuch-5-search'){const m=grade5Elective[12];renderMission(main,m,null,{topic:{id:m.id,title:m.title},backRoute:'#iuch-5',backLabel:'← Към КМИТ – ИУЧ',course:'КМИТ – ИУЧ · 5. клас',keyPrefix:'klasna-staya/grade5/elective/v1/'});return}
 if(route==='#iuch-5'){renderElectiveCatalog(main);return}
 const direct=route.match(/^#5-lesson-(\d+)$/);
 if(direct&&data[Number(direct[1])]){
   const old=main.querySelector('[data-curriculum-topic="'+direct[1]+'"]');renderMission(main,data[Number(direct[1])],old);return;
 }
 if(route==='#5'||route==='#curriculum-5'){
   const decorate=()=>{for(const [id,m] of Object.entries(data)){
      const detail=main.querySelector('[data-curriculum-topic="'+id+'"]');if(!detail)continue;const content=detail.querySelector('.content');if(!content||content.querySelector('.g5-launch'))continue;
      const link=document.createElement('a');link.className='action g5-launch';link.href='#5-lesson-'+id;link.textContent='▶ Стартирай интерактивния урок';content.prepend(link);
      const label=detail.querySelector('summary small');if(label&&!label.textContent.includes('интерактивна мисия'))label.textContent+=' · интерактивна мисия';
   }};decorate();
   main.querySelector('#curriculum-search')?.addEventListener('input',decorate);
 }
};render();
})();
