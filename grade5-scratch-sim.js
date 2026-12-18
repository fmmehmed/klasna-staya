/* KMIT 5 — original educational block laboratories, no registration or external editor. */
'use strict';
function grade5ScratchSimulation(field,id,{e,b,p,norm,status,mix}){
 const top=e(field,'div',undefined,'g5-view g5-scratch');field.append(status);
 const say=(t,ok=false)=>{status.textContent=t;status.classList.toggle('g5-done',ok)};
 const bar=h=>e(h,'div',undefined,'g5-confirm');
 const title=(h,t)=>e(h,'h4',t);
 const card=(h,t)=>{const a=e(h,'section',undefined,'g5-view g5-block-card');title(a,t);return a};
 const select=(h,label,opts,change=()=>{})=>{const l=e(h,'label',label),x=e(l,'select');e(x,'option','— избери —').value='';opts.forEach(o=>e(x,'option',String(o)).value=String(o));x.setAttribute('aria-label',label);x.onchange=change;return x};
 const input=(h,label,placeholder,change=()=>{})=>{const l=e(h,'label',label),x=e(l,'input');x.type='text';x.placeholder=placeholder;x.setAttribute('aria-label',label);x.oninput=change;return x};
 const eq=(a,c)=>JSON.stringify(a)===JSON.stringify(c);
 const near=(a,b)=>Math.abs(a-b)<0.001;
 function poly(x,y,n,len,angle,dir=0){
  let a=[[x,y]],t=dir;for(let i=0;i<n;i++){x+=Math.cos(t*Math.PI/180)*len;y+=Math.sin(t*Math.PI/180)*len;a.push([x,y]);t+=angle}return a;
 }
 const closed=a=>a.length>2&&near(a[0][0],a.at(-1)[0])&&near(a[0][1],a.at(-1)[1]);
 function scene(h){const d=e(h,'div',undefined,'g5-block-scene');d.setAttribute('role','img');d.setAttribute('aria-label','Сцена на програмата');return d}
 function draw(d,paths=[],labels=[]){
  d.replaceChildren();let all=paths.flatMap(x=>x.points);if(!all.length)all=[[0,0],[1,1]];
  let xs=all.map(a=>a[0]),ys=all.map(a=>a[1]);let loX=Math.min(...xs),hiX=Math.max(...xs),loY=Math.min(...ys),hiY=Math.max(...ys);
  // fit uniformly in a 340 × 210 logical stage
  let scale=Math.min(300/Math.max(1,hiX-loX),170/Math.max(1,hiY-loY),2.6);
  let ox=(340-(hiX-loX)*scale)/2-loX*scale,oy=(210-(hiY-loY)*scale)/2-loY*scale;
  const X=x=>x*scale+ox,Y=y=>y*scale+oy;
  for(const path of paths){const color=path.color||'#68e5ca';for(let i=1;i<path.points.length;i++){const [x0,y0]=path.points[i-1],[x1,y1]=path.points[i],dx=X(x1)-X(x0),dy=Y(y1)-Y(y0);const line=e(d,'span',undefined,'g5-block-line');line.style.left=X(x0)/340*100+'%';line.style.top=Y(y0)/210*100+'%';line.style.width=(Math.hypot(dx,dy)/340*100)+'%';line.style.background=color;line.style.transform='rotate('+Math.atan2(dy,dx)+'rad)';}}
  labels.forEach(label=>e(d,'span',label,'g5-stage-label'));const last=paths.at(-1)?.points.at(-1);if(last){const dot=e(d,'span','●','g5-block-dot');dot.style.left=X(last[0])/340*100+'%';dot.style.top=Y(last[1])/210*100+'%'}
  d.setAttribute('aria-label',paths.length+' начертани линии или фигури'+(labels.length?'; '+labels.join(', '):''));
 }
 // Add and rearrange actual blocks, not just choose a multiple-choice answer.
 function stack(h,label,options,change=()=>{}){
  const area=card(h,label),palette=bar(area),list=e(area,'ol',undefined,'g5-order g5-stack');let seq=[];
  function render(){list.replaceChildren();if(!seq.length){e(list,'li','Празен код — добави блокове.');return}seq.forEach((v,i)=>{const li=e(list,'li');e(li,'span',v,'g5-code-block');const up=b(li,'↑',()=>{[seq[i-1],seq[i]]=[seq[i],seq[i-1]];render();change()});up.disabled=i===0;up.setAttribute('aria-label',label+': нагоре '+(i+1));const down=b(li,'↓',()=>{[seq[i+1],seq[i]]=[seq[i],seq[i+1]];render();change()});down.disabled=i===seq.length-1;down.setAttribute('aria-label',label+': надолу '+(i+1));const remove=b(li,'✕',()=>{seq.splice(i,1);render();change()});remove.setAttribute('aria-label',label+': премахни '+(i+1));})}
  options.forEach(v=>b(palette,'+ '+v,()=>{if(seq.length>=12){say('Кодът има твърде много блокове. Премахни ненужните.');return}seq.push(v);render();change()},'choice g5-add-block'));
  b(palette,'Изчисти '+label,()=>{seq=[];render();change()});render();
  return {get:()=>seq.slice(),is:(...v)=>eq(seq,v)};
 }
 function polygonConfig(h,label,change=()=>{},sizes=['40','60','80','100']){
  const c=card(h,label),n=select(c,label+' · повтори',['3','4','5','6'],change),len=select(c,label+' · стъпки',sizes,change),angle=select(c,label+' · завой',['60','90','120','180'],change);
  const read=(x,y,dir=0,passedLen=undefined)=>{
   let a=Number(n.value),l=passedLen??Number(len.value),g=Number(angle.value);
   return a>0&&l>0&&g>0?poly(x,y,a,l,g,dir):[];
  };
  return {read,n,len,angle,valid:(a,l,g)=>n.value===String(a)&&len.value===String(l)&&angle.value===String(g)};
 }
 function tests(h,sets,fn,valid,changed=()=>{}){
  const out=card(h,'Резултати от тестовете'),controls=bar(out),log=e(out,'div',undefined,'g5-trace'),passed=new Set();
  sets.forEach((set,i)=>b(controls,'Тест '+(i+1)+': '+set.join(', '),()=>{const r=fn(set);const ok=valid(set,r);if(ok)passed.add(i);else passed.delete(i);log.replaceChildren();r.rows.forEach(t=>p(log,t));say((ok?'✓ Тестът е успешен. ':'Провери кода. ')+'Успешни тестове: '+passed.size+' / '+sets.length,ok);changed()}));
  return {all:()=>passed.size===sets.length,reset:()=>{passed.clear();log.replaceChildren();say('Кодът е променен. Изпълни тестовете отново.')}};
 }
 if(id===24){
  p(top,'Създай костюм на Пико: избери тяло и очи. Сглоби кода с четирите команди за чертане и използвай цикъл 4, стъпки 60, завой 90°. Стартирай.');
  let passed=false,reset=()=>{passed=false};const hero=card(top,'Костюм на героя'),portrait=e(hero,'div',undefined,'g5-robot');const body=select(hero,'Тяло',['Кръг','Правоъгълник','Триъгълник'],()=>{reset();paint()}),eyes=select(hero,'Очи',['Две очи','Едно око'],()=>{reset();paint()});
  function paint(){portrait.replaceChildren();const a=e(portrait,'div',eyes.value==='Две очи'?'● ●':eyes.value==='Едно око'?'●':'?', 'g5-robot-body');a.style.borderRadius=body.value==='Кръг'?'50%':'12px';a.style.clipPath=body.value==='Триъгълник'?'polygon(50% 0,100% 100%,0 100%)':'none';portrait.setAttribute('aria-label','Тяло '+(body.value||'неизбрано')+', '+(eyes.value||'очи неизбрани'))}paint();
  const code=stack(top,'Програма',['Изтрий всичко','Молив долу','Молив горе','Повтори движение и завой','Кажи Здравей'],reset),cfg=polygonConfig(top,'Цикъл',reset);const preview=scene(top);
  b(top,'▶ Изпълни програмата',()=>{let pen=false,paths=[];for(const item of code.get()){if(item==='Изтрий всичко')paths=[];else if(item==='Молив долу')pen=true;else if(item==='Молив горе')pen=false;else if(item==='Повтори движение и завой'&&pen){let a=cfg.read(0,0);if(a.length)paths.push({points:a})}}draw(preview,paths);passed=!!body.value&&!!eyes.value&&code.is('Изтрий всичко','Молив долу','Повтори движение и завой','Молив горе')&&cfg.valid(4,60,90)&&paths.length===1&&closed(paths[0].points);say(passed?'✓ Героят начерта квадрат!':'Провери костюма, реда на командите, повторенията, стъпките и завоя.',passed)});
  return {field,check:()=>passed};
 }
 if(id===25){
  p(top,'Начертай квадрат със страна 60 и равностранен триъгълник със страна 60. Избери как да се премести героят между тях. Стартирай и сравни.');
  let passed=false;const reset=()=>passed=false,one=polygonConfig(top,'Квадрат',reset),two=polygonConfig(top,'Триъгълник',reset),pen=select(top,'При преместване между фигурите',['Молив горе','Молив долу'],reset),preview=scene(top);
  b(top,'▶ Начертай фигурите',()=>{const a=one.read(0,30),c=two.read(125,90,-60),paths=[];if(a.length)paths.push({points:a,color:'#66e3c4'});if(a.length&&c.length&&pen.value==='Молив долу')paths.push({points:[a.at(-1),c[0]],color:'#ef879b'});if(c.length)paths.push({points:c,color:'#f4cc60'});draw(preview,paths);passed=one.valid(4,60,90)&&two.valid(3,60,120)&&pen.value==='Молив горе';say(passed?'✓ Две затворени фигури без свързваща линия.':'Провери броя страни, външния завой, стъпките и молива.',passed)});
  return {field,check:()=>passed};
 }
 if(id===26){
  p(top,'Дефинирай блока квадрат със страна 40. В главната програма добави точно три извиквания отляво, в средата и отдясно.');
  let passed=false;const reset=()=>passed=false,def=polygonConfig(top,'Дефинирай квадрат',reset);
  const calls=stack(top,'Главна програма',['квадрат отляво','квадрат в средата','квадрат отдясно','повтори квадрат на същото място'],reset),preview=scene(top);
  b(top,'▶ Изпълни извикванията',()=>{const map={'квадрат отляво':0,'квадрат в средата':85,'квадрат отдясно':170,'повтори квадрат на същото място':170};const paths=calls.get().map(v=>({points:def.read(map[v],0)})).filter(a=>a.points.length);draw(preview,paths);passed=def.valid(4,40,90)&&calls.is('квадрат отляво','квадрат в средата','квадрат отдясно');say(passed?'✓ Една дефиниция, три квадрата.':'Провери дефиницията и трите извиквания.',passed)});
  return {field,check:()=>passed};
 }
 if(id===27){
  p(top,'Настрой входа страна в блока квадрат. Извикай го с 40, 70 и 100 стъпки. После използвай вход име в поздрав и тествай Али и Мира.');
  let geom=false,greet=false;const cfg=card(top,'Дефинирай квадрат (страна)'),n=select(cfg,'Повтори',['3','4','5'],()=>geom=false),v=select(cfg,'Движение',['страна','40 постоянно'],()=>geom=false),ang=select(cfg,'Завой',['90','120','60'],()=>geom=false);
  const call=card(top,'Извиквания'),sizes=[1,2,3].map(i=>select(call,'Извикване '+i,['40','70','100'],()=>geom=false));const preview=scene(top);
  b(top,'▶ Изпълни квадратите',()=>{const vals=sizes.map(x=>Number(x.value));const paths=vals.map((z,i)=>({points:poly(i*125,0,Number(n.value)||0,v.value==='страна'?z:40,Number(ang.value)||0),color:['#69e7cd','#facc55','#a9a0ff'][i]}));draw(preview,paths);geom=n.value==='4'&&v.value==='страна'&&ang.value==='90'&&eq(vals,[40,70,100]);say(geom?'✓ Три различни големини.':'Провери дали движението използва страна и извикванията са 40, 70, 100.',geom)});
  const g=card(top,'Дефинирай поздрав (име)'),rule=select(g,'Какво казва героят?',['съедини Здравей, и име','Здравей, Али постоянно','само име'],()=>{greet=false;seen.clear()}),result=e(g,'div',undefined,'g5-preview-row'),seen=new Set();['Али','Мира'].forEach(name=>b(g,'поздрав('+name+')',()=>{let msg=rule.value==='съедини Здравей, и име'?'Здравей, '+name:rule.value==='Здравей, Али постоянно'?'Здравей, Али':name;result.textContent=msg;if(msg==='Здравей, '+name)seen.add(name);else seen.delete(name);greet=rule.value==='съедини Здравей, и име'&&seen.size===2;say(greet?'✓ И двата поздрава работят.':'Тествай и двете имена.',greet)}));
  return {field,check:()=>geom&&greet};
 }
 if(id===28){
  p(top,'Създай заглавие „сигнал при“ с вход разрешено от тип да–не. Настрой двата клона. Провери 5 > 3 и 2 > 5.');
  const seen=new Set(),reset=()=>{seen.clear();say('Промени кода — тествай двата случая.')},c=card(top,'Дефинирай собствен блок');
  const label=input(c,'Етикет','сигнал при',reset),type=select(c,'Тип на вход разрешено',['Да–не','Число или текст','Етикет'],reset),yes=select(c,'Ако разрешено',['Покажи','Скрий'],reset),no=select(c,'Иначе',['Покажи','Скрий'],reset),signal=e(top,'div','●','g5-signal');const out=p(top,'Сигналът още не е проверен.');
  [[true,'5 > 3'],[false,'2 > 5']].forEach(([v,name])=>b(top,'сигнал при ('+name+')',()=>{let shown=(v?yes.value:no.value)==='Покажи';signal.style.background=shown?'#2bbd75':'#405066';signal.textContent=shown?'✓':'—';out.textContent=name+' е '+(v?'вярно':'невярно')+' → '+(shown?'Покажи':'Скрий');if(shown===v&&yes.value==='Покажи'&&no.value==='Скрий'&&type.value==='Да–не'&&norm(label.value)==='сигнал при')seen.add(v);else seen.delete(v);say(seen.size===2?'✓ И двете условия работят.':'Провери входа, етикета и разклоненията.',seen.size===2)}));
  return {field,check:()=>seen.size===2};
 }
 function houses(calls,wall,roof,pen=true){
  const pos={'къща отляво':0,'къща в средата':110,'къща отдясно':220},result=[];let last=null;for(const call of calls){const x=pos[call];if(x===undefined)continue;const a=wall(x,60),c=roof(x,60);if(!a.length||!c.length)continue;if(last&&!pen)result.push({points:[last,a[0]],color:'#ef879b'});result.push({points:a,color:'#68e5ca'});if(!pen)result.push({points:[a.at(-1),c[0]],color:'#ef879b'});result.push({points:c,color:'#facc55'});last=c.at(-1)}return result;
 }
 if(id===29||id===30){
  const expected=['къща отляво','къща в средата','къща отдясно'];let passed=false,reset=()=>passed=false;
  p(top,id===29?'Създай стени със страна 60 и покрив със страна 60. Подреди извикванията вътре в блока къща, после извикай къща на три места.':'Старият вариант рисува по три пъти стените и покрива. Извлечи общия код в блок къща, който се извиква три пъти. Сравни стария и новия резултат.');
  if(id===30){const old=card(top,'Стар вариант: три повторени последователности');for(const name of expected)p(old,name+' → стени → премести се → покрив');const v=scene(old);draw(v,houses(expected,(x,y)=>poly(x,y,4,60,90),(x,y)=>poly(x,y,3,60,120,-60)));p(old,'Старият код повтаря рисуването на къщата на три места.')}
  const wall=polygonConfig(top,'Стени',reset),roof=polygonConfig(top,'Покрив',reset),house=stack(top,'Дефинирай къща',['извикай стени','молив горе и премести до покрива','извикай покрив','изтрий всичко'],reset);
  const main=stack(top,'Главна програма',expected,reset),preview=scene(top);
  b(top,'▶ Изпълни проекта',()=>{const valid=house.is('извикай стени','молив горе и премести до покрива','извикай покрив'),paths=valid?houses(main.get(),(x,y)=>wall.read(x,y),(x,y)=>roof.read(x,y,-60)):[];draw(preview,paths);passed=valid&&wall.valid(4,60,90)&&roof.valid(3,60,120)&&main.is(...expected);say(passed?(id===29?'✓ Три къщи от две подпрограми.':'✓ Резултатът е запазен чрез една обща дефиниция и три извиквания.'):'Провери стените, покрива, дефиницията и главните извиквания.',passed)});
  return {field,check:()=>passed};
 }
 function eco(h){
  const c=card(h,'Дефинирай провери предмет (подходящ)'),seen=new Set();let score=0,started=false,passed=false;
  const reset=()=>{seen.clear();score=0;started=false;passed=false;show('Променен код. Стартирай отначало.')};
  const hero=select(c,'Герой',['Еко робот','Еко пчела','Еко котка'],reset),init=select(c,'Начална стойност точки',['0','5','10'],reset),yes=select(c,'При вярно',['Промени точки с 1','Задай точки на 0','Промени точки с -1'],reset),no=select(c,'При невярно',['Подсказка, без точка','Промени точки с 1','Задай точки на 0'],reset);
  const game=card(h,'Контейнер за хартия'),view=e(game,'div',undefined,'g5-play-scene'),msg=e(view,'div'),counter=e(view,'strong'),actions=bar(game);
  function show(t){msg.textContent=(hero.value==='Еко пчела'?'🐝':hero.value==='Еко котка'?'🐱':'🤖')+' '+t;counter.textContent='Точки: '+score}
  function start(){if(!hero.value||!init.value||!yes.value||!no.value){say('Попълни блоковете преди старта.');return}seen.clear();score=Number(init.value);started=true;passed=false;show('Избери предмет.')}
  b(actions,'▶ Зелен флаг',start);
  const items=[['📄 Чист лист',true],['🍾 Стъклена бутилка',false],['📦 Чист картон',true],['🥫 Метална кутия',false]];
  items.forEach(([label,good])=>b(actions,label,()=>{if(!started){say('Първо стартирай със зеления флаг.');return}if(seen.has(label)){show('Този предмет вече е проверен.');return}seen.add(label);if(good){if(yes.value==='Промени точки с 1')score++;else if(yes.value==='Задай точки на 0')score=0;else score--;show('Хартия или картон — подходящо!')}else{if(no.value==='Промени точки с 1')score++;else if(no.value==='Задай точки на 0')score=0;show('Потърси подходящ контейнер за този материал.')}passed=seen.size===items.length&&score===2&&init.value==='0'&&yes.value==='Промени точки с 1'&&no.value==='Подсказка, без точка';say(passed?'✓ Играта е проверена: 2 точки от 4 предмета.':'Проверени предмети: '+seen.size+' / 4.',passed)}));
  show('Подготви правилата и стартирай.');return ()=>passed;
 }
 if(id===31){p(top,'Избери герой, започни с 0 точки, при правилен предмет добави 1, при грешен дай подсказка без точка. Стартирай и провери всички четири предмета.');return {field,check:eco(top)}}
 if(id===32){
  p(top,'Построй брояч за числата над 5. После сглоби точния ред на присвояванията за размяна. Изпълни всички тестове.');
  let countTests,swapTests;const c=card(top,'Броене на елементи'),init=select(c,'Начална стойност брояч',['0','1','5'],()=>countTests?.reset()),cond=select(c,'Условие',['елемент > 5','елемент ≥ 5','елемент < 5'],()=>countTests?.reset()),inc=select(c,'При вярно',['промени брояч с 1','задай брояч на 1','промени брояч с 2'],()=>countTests?.reset());
  countTests=tests(c,[[8,5,3,9],[5,5,5],[6,7,8]],set=>{let v=Number(init.value),rows=['Начало: брояч = '+v];for(const x of set){let ok=cond.value==='елемент > 5'?x>5:cond.value==='елемент ≥ 5'?x>=5:cond.value==='елемент < 5'?x<5:false;if(ok){if(inc.value==='промени брояч с 1')v++;else if(inc.value==='задай брояч на 1')v=1;else if(inc.value==='промени брояч с 2')v+=2}rows.push(x+' → '+(ok?'вярно':'невярно')+' · брояч = '+v)}return {value:v,rows}},(set,r)=>init.value==='0'&&cond.value==='елемент > 5'&&inc.value==='промени брояч с 1'&&r.value===set.filter(x=>x>5).length);
  const code=stack(top,'Размяна',['temp = a','a = b','b = temp','b = a','temp = b'],()=>swapTests?.reset());
  swapTests=tests(top,[[3,8],[9,4],[2,2]],set=>{let [a,b]=set,temp=null,rows=['Начало: a='+a+', b='+b];for(const cmd of code.get()){if(cmd==='temp = a')temp=a;if(cmd==='temp = b')temp=b;if(cmd==='a = b')a=b;if(cmd==='b = a')b=a;if(cmd==='b = temp')b=temp;rows.push(cmd+' → a='+a+', b='+b+', temp='+temp)}return {value:[a,b],rows}},(set,r)=>code.is('temp = a','a = b','b = temp')&&eq(r.value,[set[1],set[0]]));
  return {field,check:()=>countTests.all()&&swapTests.all()};
 }
 if(id===33){
  p(top,'Сглоби двете подпрограми. Задай начални стойности от първото число, сравни b и c с текущия резултат и изпълни трите теста.');
  let results;const reset=()=>results?.reset(),c=card(top,'Максимум'),maxInit=select(c,'Начално max',['a','0','b'],reset),maxOp=select(c,'Сравнение за max',['>','<','='],reset),min=card(top,'Минимум'),minInit=select(min,'Начално min',['a','0','b'],reset),minOp=select(min,'Сравнение за min',['>','<','='],reset);
  const cmp=(v,w,op)=>op==='>'?v>w:op==='<'?v<w:op==='='?v===w:false;
  results=tests(top,[[4,9,2],[7,7,7],[-2,-5,-9]],set=>{const [a,b,c]=set,start=x=>x.value==='a'?a:x.value==='b'?b:0;let mx=start(maxInit),mn=start(minInit),rows=['Начало: max='+mx+', min='+mn];for(const [label,x] of [['b',b],['c',c]]){if(cmp(x,mx,maxOp.value))mx=x;if(cmp(x,mn,minOp.value))mn=x;rows.push(label+'='+x+' → max='+mx+', min='+mn)}return {value:[mn,mx],rows}},(set,r)=>maxInit.value==='a'&&minInit.value==='a'&&maxOp.value==='>'&&minOp.value==='<'&&eq(r.value,[Math.min(...set),Math.max(...set)]));
  return {field,check:()=>results.all()};
 }
 function sort(h){
  let result;const code=stack(h,'Сравнения',['ако a > b, размени','ако b > c, размени','ако a > c, размени','размени a и b без условие'],()=>result?.reset());
  const expected=['ако a > b, размени','ако b > c, размени','ако a > b, размени'];
  result=tests(h,[[9,2,5],[7,7,1],[1,2,3],[9,5,1]],set=>{let a=set.slice(),rows=['Начало: '+a.join(' | ')];for(const cmd of code.get()){const pair=cmd.includes('a > b')||cmd.includes('без условие')?[0,1]:cmd.includes('b > c')?[1,2]:[0,2];const [i,j]=pair,swap=cmd.includes('без условие')||a[i]>a[j];if(swap){const temp=a[i];a[i]=a[j];a[j]=temp}rows.push(cmd+' → '+a.join(' | ')+(swap?' (размяна)':' (без промяна)'))}return {value:a,rows}},(set,r)=>code.is(...expected)&&eq(r.value,set.slice().sort((x,y)=>x-y)));
  return ()=>result.all();
 }
 if(id===34){p(top,'Добави трите сравнения в ред a,b → b,c → a,b. Изпълни всички четири теста и наблюдавай размяната.');return {field,check:sort(top)}}
 if(id===35){
  p(top,'Провери трите модула на проекта: чертане на знак, еко игра и подреждане на резултатите.');
  let drawn=false;const symbol=polygonConfig(top,'Знак квадрат',()=>drawn=false),preview=scene(top);
  b(top,'▶ Начертай знака',()=>{let a=symbol.read(0,0);draw(preview,a.length?[{points:a}]:[]);drawn=symbol.valid(4,60,90);say(drawn?'✓ Знакът е готов.':'Квадратът трябва да е със страна 60, 4 повторения и завой 90°.',drawn)});
  p(top,'Направи еко играта с правилата за хартия.');const ec=eco(top);p(top,'Подреди тройките резултати във възходящ ред.');const sorted=sort(top);return {field,check:()=>drawn&&ec()&&sorted()};
 }
 return {field,check:()=>false};
}
