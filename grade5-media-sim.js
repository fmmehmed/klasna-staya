/* Original browser laboratories: pixel editor, typography, media and exhibition. */
'use strict';
function grade5MediaSimulation(field,id,{e,b,p,norm,status,mix}){
 const top=e(field,'div',undefined,'g5-view g5-media');field.append(status);
 const say=(t,ok=false)=>{status.textContent=t;status.classList.toggle('g5-done',ok)};
 const actions=h=>e(h,'div',undefined,'g5-confirm');
 const sel=(h,label,opts)=>{const l=e(h,'label',label),x=e(l,'select');e(x,'option','— избери —').value='';opts.forEach(o=>e(x,'option',o).value=o);x.setAttribute('aria-label',label);return x};
 const input=(h,label,placeholder='')=>{const l=e(h,'label',label),x=e(l,'input');x.type='text';x.placeholder=placeholder;x.setAttribute('aria-label',label);return x};
 const title=(h,t)=>e(h,'h4',t);
 const palette={'.':['#f4f4ed','Бяло'],K:['#293344','Тъмно'],B:['#54b6df','Синьо'],G:['#42a566','Зелено'],Y:['#facc43','Жълто'],R:['#e76664','Червено']};
 const matrix=(rows)=>rows.map(r=>r.split(''));
 const equal=(a,c)=>JSON.stringify(a)===JSON.stringify(c);
 function grid(h,arr,name,click){
  h.replaceChildren();h.className='g5-pixel-grid';h.style.gridTemplateColumns='repeat('+arr[0].length+',minmax(0,1fr))';h.setAttribute('aria-label',name);
  arr.forEach((row,y)=>row.forEach((v,x)=>{const cell=click?b(h,'',()=>click(x,y),'g5-pixel'):e(h,'div',undefined,'g5-pixel');cell.style.background=palette[v][0];cell.title='Ред '+(y+1)+', колона '+(x+1)+': '+palette[v][1];if(click)cell.setAttribute('aria-label',cell.title);else cell.setAttribute('aria-label',cell.title)}));
 }
 function editor(start,target,opts={}){
  const pair=e(top,'div',undefined,'g5-work'),model=e(pair,'section',undefined,'g5-view'),work=e(pair,'section',undefined,'g5-view');title(model,'Образец');const ref=e(model,'div');grid(ref,target,'Образец');title(work,'Твоето платно');const canvas=e(work,'div');
  let art=start.map(r=>r.slice()),color='B',tool='Молив',anchor=null,saved=false,loaded=!opts.load,history=[],used=new Set();
  const bar=actions(top),tools=actions(top),swatches=actions(top),info=p(top,'');const fname=opts.save?input(top,'Име на копието',opts.save):null;
  const toolBtns=[],colorBtns=[];
  function render(){grid(canvas,art,'Работно платно',loaded?click:null);info.textContent=(loaded?'Инструмент: '+tool+' · Цвят: '+palette[color][1]+(anchor?' · Избрано начало: '+(anchor[1]+1)+','+(anchor[0]+1):''):'Първо отвори оригинала');toolBtns.forEach(([v,x])=>x.setAttribute('aria-pressed',String(v===tool)));colorBtns.forEach(([v,x])=>x.setAttribute('aria-pressed',String(v===color)))}
  const put=(x,y,v)=>{if(art[y]?.[x]!==undefined)art[y][x]=v};
  const snapshot=()=>{history.push(art.map(r=>r.slice()));saved=false;used.add(tool)};
  function click(x,y){
   if(tool==='Пипета'){color=art[y][x];anchor=null;render();return}
   if(tool==='Линия'||tool==='Правоъгълник'){
    if(!anchor){anchor=[x,y];render();return}
    const [a,c]=anchor;anchor=null;snapshot();
    if(tool==='Правоъгълник'){for(let j=Math.min(c,y);j<=Math.max(c,y);j++)for(let i=Math.min(a,x);i<=Math.max(a,x);i++)if(j===Math.min(c,y)||j===Math.max(c,y)||i===Math.min(a,x)||i===Math.max(a,x))put(i,j,color)}
    else{let i=a,j=c,dx=Math.abs(x-a),sx=a<x?1:-1,dy=-Math.abs(y-c),sy=c<y?1:-1,err=dx+dy;while(true){put(i,j,color);if(i===x&&j===y)break;const two=2*err;if(two>=dy){err+=dy;i+=sx}if(two<=dx){err+=dx;j+=sy}}}
   }else if(tool==='Кофичка'){
    snapshot();const old=art[y][x];if(old!==color){const queue=[[x,y]];while(queue.length){const [i,j]=queue.pop();if(art[j]?.[i]!==old)continue;put(i,j,color);queue.push([i+1,j],[i-1,j],[i,j+1],[i,j-1])}}
   }else{snapshot();put(x,y,tool==='Гумичка'?'.':color)}
   render();say(equal(art,target)?'✓ Платното съвпада с образеца.':'Сравни платното с образеца.',equal(art,target));
  }
  if(opts.load)b(bar,'Отвори оригинала',()=>{loaded=true;render();say('Оригиналът е зареден.')});
  for(const v of (opts.tools||['Молив','Кофичка','Гумичка','Пипета'])){const x=b(tools,v,()=>{anchor=null;tool=v;render()});toolBtns.push([v,x])}
  for(const [v,[hex,name]] of Object.entries(palette)){const x=b(swatches,name,()=>{anchor=null;color=v;render()},'choice g5-swatch');x.style.borderLeft='12px solid '+hex;colorBtns.push([v,x])}
  b(bar,'Отмени',()=>{if(history.length){art=history.pop();saved=false}anchor=null;render();say('Последното рисуване е отменено.')});
  b(bar,'Нулирай платното',()=>{art=start.map(r=>r.slice());history=[];used.clear();saved=false;anchor=null;if(fname)fname.value='';render();say('Платното е възстановено.')});
  if(fname){fname.oninput=()=>saved=false;b(bar,'Запиши като',()=>{saved=loaded&&equal(art,target)&&norm(fname.value)===norm(opts.save);say(saved?'✓ Копието е запазено в учебната лаборатория.':'Провери изображението и името на копието.',saved)})}
  render();
  return ()=>loaded&&equal(art,target)&&(!opts.save||saved)&&(!opts.required||opts.required.every(t=>used.has(t)));
 }
 if(id===14){
  p(top,'Пусни звуковия образец, направи пауза, избери Видео, пусни клипа, премести лентата към средата и намали звука. Пробите са кратки и оригинални.');
  const audio=e(top,'audio'),video=e(top,'video');audio.src='g5-sound.mp3';video.src='g5-video.webm';audio.preload=video.preload='metadata';audio.controls=true;video.controls=true;video.playsInline=true;video.style.width='100%';video.style.maxWidth='440px';audio.style.maxWidth='100%';audio.volume=0.25;video.volume=0.25;
  let mode='audio',heard=false,paused=false,watched=false,seek=false,quiet=false;
  const bar=actions(top),readout=p(top,'Избран: Звук');
  video.hidden=true;
  const play=()=>{const el=mode==='audio'?audio:video;el.play().catch(()=>say('Възпроизвеждането не се стартира. Провери браузъра и опитай отново.'))};
  b(bar,'Звук',()=>{video.pause();mode='audio';audio.hidden=false;video.hidden=true;readout.textContent='Избран: Звук'});
  b(bar,'Видео',()=>{audio.pause();mode='video';audio.hidden=true;video.hidden=false;readout.textContent='Избрано: Видео'});
  b(bar,'▶ Пусни',play);
  b(bar,'Ⅱ Пауза',()=>{if(mode==='audio'){if(heard&&!audio.ended)paused=true;audio.pause()}else video.pause();say('Пауза. Продължи със следващото действие.')});
  b(bar,'Към средата',()=>{if(mode!=='video'||!Number.isFinite(video.duration)){say('Първо отвори видеото.');return}video.currentTime=video.duration/2;seek=true;say('Позиция: средата на видеото.')});
  const l=e(top,'label','Сила на звука'),range=e(l,'input');range.type='range';range.min='0';range.max='100';range.value='25';range.setAttribute('aria-label','Сила на звука');range.oninput=()=>{audio.volume=video.volume=Number(range.value)/100;quiet=Number(range.value)<=20};
  audio.onplaying=()=>{heard=true;say('Звуковият образец се възпроизвежда.')};video.onplaying=()=>{watched=true;say('Клипът се възпроизвежда.')};audio.onpause=()=>{if(heard&&!audio.ended&&mode==='audio')paused=true};
  b(bar,'Провери пулта',()=>say(heard&&paused&&watched&&seek&&quiet?'✓ Студиото е готово.':'Пусни и паузирай звука, пусни видео, премести към средата и намали до 20%.',heard&&paused&&watched&&seek&&quiet));
  return {field,check:()=>{const ok=heard&&paused&&watched&&seek&&quiet;if(ok){audio.pause();video.pause()}return ok}};
 }
 if(id===15){
  p(top,'Отвори оригинала. Изтрий червеното петно (ред 2, колона 2) с гумичка. Запиши като sea_gotovo.png.');
  return {field,check:editor(matrix(['.......','.R.....','..YYY..','..YYY..','BBBBBBB','BBBBBBB','.......']),matrix(['.......','.......','..YYY..','..YYY..','BBBBBBB','BBBBBBB','.......']),{load:true,save:'sea_gotovo.png',required:['Гумичка']})};
 }
 if(id===16){
  p(top,'Затвори пролуката в тъмния контур (ред 2, колона 4) с молив. После запълни вътрешността в жълто и външната част в синьо. Ако цветът се разлее, отмени.');
  return {field,check:editor(matrix(['.......','.KK.KK.','.K...K.','.K...K.','.K...K.','.KKKKK.','.......']),matrix(['BBBBBBB','BKKKKKB','BKYYYKB','BKYYYKB','BKYYYKB','BKKKKKB','BBBBBBB']),{required:['Молив','Кофичка']})};
 }
 if(id===17){
  p(top,'Начертай тъмен правоъгълник от (ред 4, колона 2) до (6,6). С Линия начертай червен покрив от (4,2) до (2,4), после до (4,6). С молив добави зелени клетки на (7,2) и (7,6).');
  return {field,check:editor(matrix(Array(7).fill('.......')),matrix(['.......','...R...','..R.R..','.RKKKR.','.K...K.','.KKKKK.','.G...G.']),{tools:['Молив','Линия','Правоъгълник','Гумичка'],required:['Линия','Правоъгълник','Молив']})};
 }
 if(id===18){
  p(top,'Запълни фона в синьо. Запълни квадрата в жълто. С молив нарисувай червен кръст от пет клетки в квадрата.');
  return {field,check:editor(matrix(['.......','.KKKKK.','.K...K.','.K...K.','.K...K.','.KKKKK.','.......']),matrix(['BBBBBBB','BKKKKKB','BKYRYKB','BKRRRKB','BKYRYKB','BKKKKKB','BBBBBBB']),{required:['Молив','Кофичка']})};
 }
 const typography=(heading,background,needed)=>{const preview=e(top,'div',undefined,'g5-poster');preview.style.background=background;const txt=e(preview,'strong','');const visual=e(preview,'div',heading==='Клуб на читателите'?'📚  📖  📚':'🌿  🌱  🌿','g5-poster-art');const caption=input(top,'Заглавие');const color=sel(top,'Цвят на текста',['Бял','Черен','Син']);const font=sel(top,'Размер',['18','28','36']);const position=sel(top,'Положение',['Горе','В средата','Долу']);const style=sel(top,'Стил',['Обикновен','Удебелен']);let applied=false;function draw(){applied=false;txt.textContent=caption.value;txt.style.color={Бял:'#fff',Черен:'#141414',Син:'#183b75'}[color.value]||'#fff';txt.style.fontSize=(Number(font.value)||18)+'px';txt.style.fontWeight=style.value==='Удебелен'?'700':'400';preview.style.flexDirection=position.value==='Долу'?'column-reverse':'column';txt.style.position=position.value==='В средата'?'absolute':'relative';txt.style.top=position.value==='В средата'?'42%':'auto'}
   caption.oninput=draw;[color,font,position,style].forEach(x=>x.onchange=draw);const valid=()=>norm(caption.value)===norm(heading)&&color.value===needed&&font.value==='36'&&position.value==='Горе'&&style.value==='Удебелен';b(top,'Потвърди надписа',()=>{applied=valid();say(applied?'✓ Надписът е четлив и правилно оформен.':'Провери текста, размера, цвета, стила и положението.',applied)});draw();return ()=>applied&&valid()};
 if(id===19){p(top,'Напиши „Клуб на читателите“. Избери бял цвят, размер 36, удебелен стил и положение горе. Потвърди надписа.');return {field,check:typography('Клуб на читателите','#25486c','Бял')}}
 if(id===20){
  p(top,'Изрежи едноклетъчната бяла рамка. Завърти надясно, обърни хоризонтално, намали до 300 × 200 пиксела със запазени пропорции. Избери пейзажен печат и отвори прегледа.');
  const original=matrix(['....','.BB.','.BY.','.GR.','....']);
  const rotate=a=>a[0].map((_,i)=>a.map(r=>r[i]).reverse());const flip=a=>a.map(r=>r.slice().reverse());
  const cropped=original.slice(1,-1).map(r=>r.slice(1,-1)),correct=flip(rotate(cropped));
  let art=original.map(r=>r.slice()),cw=800,ch=1000,crop=false,viewed=false;
  const pair=e(top,'div',undefined,'g5-work'),one=e(pair,'section',undefined,'g5-view'),two=e(pair,'section',undefined,'g5-view');title(one,'Твоето изображение');const canvas=e(one,'div');title(two,'Образец след преобразуване');grid(e(two,'div'),correct,'Образец');const read=p(one,'');
  const bar=actions(top),size=sel(top,'Размер',['300 × 200','600 × 600','200 × 300']),ratio=sel(top,'Пропорции',['Запази','Не запазвай']),orientation=sel(top,'Ориентация',['Пейзажна','Портретна']);
  function draw(){grid(canvas,art,'Твое изображение');read.textContent=cw+' × '+ch+' пиксела';viewed=false}
  b(bar,'Изрежи рамката',()=>{if(crop){say('Рамката вече е изрязана.');return}art=art.slice(1,-1).map(r=>r.slice(1,-1));cw-=400;ch-=400;crop=true;draw()});
  b(bar,'Завърти надясно',()=>{art=rotate(art);[cw,ch]=[ch,cw];draw()});b(bar,'Обърни хоризонтално',()=>{art=flip(art);draw()});
  b(bar,'Преоразмери',()=>{if(!size.value||!ratio.value){say('Избери размер и пропорции.');return}const [w,h]=size.value.split(' × ').map(Number);if(ratio.value==='Запази'&&Math.abs(w/h-cw/ch)>0.01){say('Размерите не запазват текущите пропорции.');return}cw=w;ch=h;draw()});
  const valid=()=>crop&&equal(art,correct)&&cw===300&&ch===200&&ratio.value==='Запази'&&orientation.value==='Пейзажна';
  b(bar,'Преглед преди печат',()=>{viewed=valid();say(viewed?'✓ Пейзажен преглед: 300 × 200. Не се изпраща към истински принтер.':'Сравни картината, размера, пропорциите и ориентацията.',viewed)});
  b(bar,'Възстанови оригинала',()=>{art=original.map(r=>r.slice());cw=800;ch=1000;crop=false;size.value=ratio.value=orientation.value='';draw()});[size,ratio,orientation].forEach(x=>x.onchange=()=>viewed=false);draw();return {field,check:()=>viewed&&valid()};
 }
 if(id===21){
  p(top,'Начертай тъмна рамка от (2,2) до (6,6). Запълни я в зелено и с молив добави жълтата диагонална жилка по образец.');
  const graphic=editor(matrix(Array(7).fill('.......')),matrix(['.......','.KKKKK.','.KGGYK.','.KGYGK.','.KYGGK.','.KKKKK.','.......']),{tools:['Правоъгълник','Кофичка','Молив','Гумичка'],required:['Правоъгълник','Кофичка','Молив']});
  p(top,'Добави заглавие „Еко клуб“ с черни, удебелени букви, размер 36, горе.');const textCheck=typography('Еко клуб','#dce9b5','Черен');
  const name=input(top,'Име на готовия файл','eco.png');let saved=false;name.oninput=()=>saved=false;b(top,'Запази емблемата',()=>{saved=graphic()&&textCheck()&&norm(name.value)==='eco.png';say(saved?'✓ Емблемата е готова.':'Провери рисунка, надпис и име.',saved)});return {field,check:()=>saved&&graphic()&&textCheck()&&norm(name.value)==='eco.png'};
 }
 if(id===22){
  p(top,'Добави точно трите подходящи файла към изложбата, избери проверен източник, подготви писмо и провери комплекта.');
  const files=['poster.png','intro.mp3','clip.mp4','password.txt','game.exe'],chosen=new Set(),bar=actions(top);const preview=e(top,'div',undefined,'g5-preview-row');let approved=false;
  files.forEach(f=>{const btn=b(bar,f,()=>{if(chosen.has(f))chosen.delete(f);else chosen.add(f);btn.setAttribute('aria-pressed',String(chosen.has(f)));preview.textContent='Избрани: '+[...chosen].join(', ');approved=false});btn.setAttribute('aria-pressed','false')});
  const source=sel(top,'Източник',['Образователен музей — автор и дата','Анонимна реклама','Непознат коментар']);
  const address=input(top,'До','klub@uchilishte.example'),subject=input(top,'Относно','Изложба');const attach=sel(top,'Прикачен файл',['poster.png','password.txt','game.exe']);
  const valid=()=>chosen.size===3&&files.slice(0,3).every(f=>chosen.has(f))&&source.value==='Образователен музей — автор и дата'&&norm(address.value)==='klub@uchilishte.example'&&norm(subject.value)==='изложба'&&attach.value==='poster.png';
  b(top,'Провери изложбата',()=>{approved=valid();say(approved?'✓ Изложбата е готова. Писмото е само учебен пример.':'Провери файловете, източника, учебния адрес, темата и приложението.',approved)});
  return {field,check:()=>approved&&valid()};
 }
 return {field,check:()=>false};
}
