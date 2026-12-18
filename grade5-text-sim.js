/* Original browser document practice — no external office application or account. */
const grade5TextSimulation = (function(){
'use strict';
const css=document.createElement('style');css.textContent=`
.g5-textlab{margin:12px 0}.g5-textlab .g5-text-page{background:#fff;color:#152238;border:1px solid #9faabe;border-radius:4px;padding:clamp(12px,3vw,30px);margin:14px auto;min-height:180px;max-width:680px;overflow-wrap:anywhere;box-shadow:0 6px 24px #0003}.g5-textlab .g5-text-page p{color:inherit;margin:0;white-space:pre-wrap;overflow-wrap:anywhere}.g5-textlab textarea{width:100%;min-height:180px;box-sizing:border-box;padding:12px;font:18px/1.5 system-ui,sans-serif;background:#fff;color:#17233a;border:2px solid #8897ab;border-radius:4px;resize:vertical}.g5-textlab .choice{white-space:normal;min-height:42px}.g5-textlab .g5-text-selected{outline:2px solid #72dacd}.g5-textlab .g5-text-page .g5-mark{outline:2px solid #237cbe;outline-offset:3px;background:#d6eafa73}.g5-textlab .g5-text-targets{display:flex;flex-wrap:wrap;gap:8px}.g5-textlab .g5-text-save{display:grid;grid-template-columns:repeat(auto-fit,minmax(min(100%,150px),1fr));gap:8px}.g5-textlab .g5-text-save label{display:block}.g5-textlab .g5-checklist{padding-left:22px;display:grid;gap:7px}.g5-textlab .g5-checklist li{padding-left:4px}.g5-textlab .g5-text-hint{background:#27384f;padding:10px;border-radius:10px}.g5-textlab .g5-text-page h4{margin:0 0 8px;color:#294a69}.g5-textlab .g5-text-page [data-target]{cursor:pointer}.g5-textlab .g5-doc-control{max-width:100%}.g5-textlab .g5-doc-control label{display:block}.g5-textlab .g5-doc-control label input[type=checkbox]{accent-color:#72dacd;width:18px;height:18px}.g5-textlab .g5-text-page .g5-symbol{color:#2357a7;font-weight:normal}.g5-textlab .g5-text-instruction{margin:8px 0;padding:10px;border-left:3px solid #72dacd;background:#17283f}.g5-textlab button[aria-pressed=true]{border:2px solid #72dacd}.g5-textlab .g5-saved-list{margin:10px 0}.g5-textlab .g5-saved-list:empty{display:none}
`;document.head.append(css);
const fonts=['Arial','Georgia','Verdana'];
const colors={'Черен':'#172033','Тъмносин':'#184c94','Зелен':'#147547','Червен':'#a81d36'};
const setStyle=(el,style)=>Object.assign(el.style,style);
const rtText=s=>String(s).replace(/[\\{}\r\n\t]|[^\x20-\x7e]/g,c=>{
 if(c==='\\'||c==='{'||c==='}')return '\\'+c;
 if(c==='\n')return '\\par\n';if(c==='\r')return '';if(c==='\t')return '\\tab ';
 const n=c.charCodeAt(0);return '\\u'+(n>32767?n-65536:n)+'?';
});
function rtfDoc(pars){
 const fontTable=fonts.map((f,i)=>'{\\f'+i+'\\fcharset0 '+f+';}').join('');
 const colorTable=Object.values(colors).map(v=>'\\red'+parseInt(v.slice(1,3),16)+'\\green'+parseInt(v.slice(3,5),16)+'\\blue'+parseInt(v.slice(5,7),16)+';').join('');
 const cm=x=>Math.round(Number(x)*1440/2.54),align={left:'ql',center:'qc',right:'qr',justify:'qj'};
 return '{\\rtf1\\ansi\\deff0\\uc1{\\fonttbl'+fontTable+'}{\\colortbl;'+colorTable+'}'+pars.map(par=>{
  const a=par.format;return '\\pard\\'+align[a.align]+'\\li'+cm(a.left)+'\\ri'+cm(a.right)+'\\fi'+cm(a.first)+'\\sl'+Math.round(Number(a.line)*240)+'\\slmult1\\sb0\\sa'+Number(a.after)*20+' '+par.parts.map(part=>{
   const f=part.format;return '{\\f'+fonts.indexOf(f.font)+'\\fs'+Number(f.size)*2+'\\cf'+(Object.keys(colors).indexOf(f.color)+1)+(f.bold?'\\b':'\\b0')+(f.italic?'\\i':'\\i0')+(f.under?'\\ul':'\\ulnone')+' '+rtText(part.text)+'}';
  }).join('')+'\\par\n';
 }).join('')+'}';
}
const charDefault=()=>({font:'Arial',size:'14',color:'Черен',bold:false,italic:false,under:false});
const paraDefault=()=>({align:'left',left:'0',right:'0',first:'0',line:'1',after:'0'});
const plainPars=s=>s.split('\n').map(text=>({format:paraDefault(),parts:[{text,format:charDefault()}]}));
const clone=x=>JSON.parse(JSON.stringify(x));
return function(field,id,{e,b,p,norm,status,mix}){
 field.classList.add('g5-textlab');
 const report=t=>{status.textContent=t};
 const labelSelect=(parent,label,opts,val,fn)=>{const l=e(parent,'label',label),s=e(l,'select');s.setAttribute('aria-label',label);for(const opt of opts){const [v,t]=Array.isArray(opt)?opt:[opt,opt];e(s,'option',t).value=v}if(val!==undefined)s.value=val;s.onchange=()=>fn?.(s.value);return s};
 const textInput=(parent,label,val='')=>{const l=e(parent,'label',label),x=e(l,'input');x.type='text';x.value=val;x.setAttribute('aria-label',label);return x};
 const buttonGroup=(parent)=>e(parent,'div',undefined,'g5-confirm');
 function saver(parent,requiredName,serialize,allowTXT,onOpen,onChange){
  const area=e(parent,'section',undefined,'g5-view');e(area,'h4','Запази като');
  p(area,'Учебна папка в лабораторията. След записа можеш да изтеглиш истинския файл на устройството.');
  const row=e(area,'div',undefined,'g5-text-save');
  const folder=labelSelect(row,'Папка',['— избери —','Документи','D: / KMIT5','Изображения'],'— избери —');
  const file=textInput(row,'Име без разширение');
  const format=labelSelect(row,'Формат',allowTXT?['— избери —','RTF','TXT']:['— избери —','RTF'],'— избери —');
  const saved=new Map(),list=e(area,'div',undefined,'g5-saved-list');let opened='';
  function draw(){
   list.replaceChildren();if(!saved.size)return;e(list,'h4','Записани файлове');
   for(const [key,val] of saved){const r=e(list,'div',undefined,'g5-preview-row');e(r,'strong',key+' · '+val.folder);const controls=buttonGroup(r);
    b(controls,'Отвори '+key,()=>{opened=key;onOpen?.(clone(val.content));report('✓ Зареден е '+key+'.')});
    b(controls,'↓ Изтегли '+key,()=>{const blob=new Blob([val.bytes],{type:val.format==='RTF'?'application/rtf':'text/plain;charset=utf-8'});const url=URL.createObjectURL(blob);const a=document.createElement('a');a.href=url;a.download=key;document.body.append(a);a.click();a.remove();setTimeout(()=>URL.revokeObjectURL(url),1000)});
   }
  }
  b(area,'Запази копие',()=>{
   const base=file.value.trim(),ext=format.value;
   if(folder.value!=='D: / KMIT5'||base!==requiredName||!['RTF','TXT'].includes(ext)||(!allowTXT&&ext!=='RTF')){report('Провери папката, името и формата според условието.');return}
   const content=serialize(),pars=typeof content==='string'?plainPars(content):content;
   const bytes=ext==='RTF'?rtfDoc(pars):'\uFEFF'+(typeof content==='string'?content:pars.map(x=>x.parts.map(v=>v.text).join('')).join('\n'));
   const key=base+'.'+ext.toLowerCase();saved.set(key,{content:clone(content),bytes,folder:folder.value,format:ext});opened='';draw();onChange?.();report('✓ Копието '+key+' е запазено в учебната папка.');
  });
  return {has:(ext,expected)=>{const v=saved.get(requiredName+'.'+ext);return !!v&&JSON.stringify(v.content)===JSON.stringify(expected)},opened:()=>opened};
 }
 if(id===37||id===38){
  const is37=id===37;
  const source=is37?'Благодарим!\nДаряваме книги.\nКниги за всички\nЕла , ако можеш.\nЧЕРНОВА':'Добре  дошли!\nWelcom to our school!';
  const expected=is37?'Книги за всички\nДаряваме книги.\nЕла, ако можеш.\nБлагодарим!':'Добре дошли!\nWelcome to our school!';
  const base=is37?'Darenie':'Pokana';
  p(field,is37?'Изпълни редакторската поръчка. Можеш да маркираш текста с мишка/докосване или с помощните бутони за точно маркиране.':'Поправи поканата, така че да съвпада с образеца. Използвай българска, а след това английска клавиатурна подредба.');
  const model=e(field,'div',undefined,'g5-view');e(model,'h4','Образец на готовия текст');const sample=e(model,'div',expected,'g5-text-page');sample.style.whiteSpace='pre-wrap';
  const fileRow=buttonGroup(field);let loaded=false,clipboard='',cut=false,copied=false,pastedCut=false,pastedCopy=false,deleted=false,begin=null;
  const editBox=e(field,'section',undefined,'g5-view');e(editBox,'h4','Редактор');
  const ta=e(editBox,'textarea');ta.setAttribute('aria-label','Текст на документа');ta.spellcheck=false;ta.disabled=true;ta.placeholder='Отвори черновата, за да започнеш.';
  function openSource(){ta.disabled=false;ta.value=source;loaded=true;clipboard='';cut=copied=pastedCut=pastedCopy=deleted=false;begin=null;report('✓ Черновата е отворена.');markList()}
  b(fileRow,'Отвори черновата',openSource);
  const instr=e(field,'ol',undefined,'g5-checklist');
  if(is37){
   for(const t of ['Маркирай цялото заглавие „Книги за всички“ с края на реда. Изрежи, постави курсора в началото и постави.','Копирай „Благодарим!“ (без новия ред). Маркирай „ЧЕРНОВА“ и постави копираното.','Изтрий първия ред „Благодарим!“ (заедно с края на реда).','Поправи интервала пред запетаята в „Ела ,“ и сравни с образеца.','Запази като Darenie.rtf в D: / KMIT5. Отвори записания файл.'])e(instr,'li',t);
   const toolbox=e(editBox,'div',undefined,'g5-text-instruction');e(toolbox,'strong','Точно маркиране');
   const chooser=labelSelect(toolbox,'Маркирай откъс',[['','— избери —'],['Книги за всички\n','Книги за всички (с края на реда)'],['Благодарим!','Благодарим! (без края на реда)'],['ЧЕРНОВА','ЧЕРНОВА'],['Благодарим!\n','Благодарим! (първи срещнат цял ред)'],['Ела ,','Ела ,']],'');
   function range(){return [ta.selectionStart??0,ta.selectionEnd??0]}
   b(toolbox,'Маркирай избраното',()=>{if(!loaded)return;const s=chooser.value,i=ta.value.indexOf(s);if(!s||i<0){report('Този откъс не е в текущия текст.');return}ta.focus();ta.setSelectionRange(i,i+s.length);report('Маркирано: '+s.replace(/\n/g,' ¶'))});
   b(toolbox,'Курсор в началото',()=>{if(loaded){ta.focus();ta.setSelectionRange(0,0);report('Курсорът е в началото.')}});
   const tools=buttonGroup(editBox);
   function insert(value){const [a,z]=range();ta.setRangeText(value,a,z,'end');ta.focus()}
   const selected=()=>{const [a,z]=range();return ta.value.slice(a,z)};
   b(tools,'Изрежи',()=>{if(!loaded||!selected())return;clipboard=selected();cut=clipboard==='Книги за всички\n'||cut;begin='cut';insert('');report('Изрязано: '+clipboard.replace(/\n/g,' ¶'))});
   b(tools,'Копирай',()=>{if(!loaded||!selected())return;clipboard=selected();copied=clipboard==='Благодарим!'||copied;begin='copy';report('Копирано: '+clipboard)});
   b(tools,'Постави',()=>{if(!loaded||!clipboard)return;const [a]=range(),target=selected();if(begin==='cut'&&clipboard==='Книги за всички\n'&&a===0)pastedCut=true;if(begin==='copy'&&clipboard==='Благодарим!'&&target==='ЧЕРНОВА')pastedCopy=true;insert(clipboard);report('✓ Поставено.')});
   b(tools,'Изтрий маркираното',()=>{if(!loaded||!selected())return;if(selected()==='Благодарим!\n')deleted=true;insert('');report('✓ Маркираният текст е изтрит.')});
  }else{
   e(instr,'li','Отвори черновата. Избери BG и поправи първия ред. Избери EN и поправи втория.');
   e(instr,'li','Запази като Pokana.rtf, после Pokana.txt в D: / KMIT5.');
   e(instr,'li','Отвори записаното RTF или TXT копие и сравни с образеца.');
   const lg=buttonGroup(editBox);
   for(const lang of ['BG','EN'])b(lg,lang,()=>{if(!loaded)return;lg.children&&Array.from(lg.children).forEach(x=>x.setAttribute('aria-pressed',String(x.textContent===lang)));if(lang==='BG')cut=true;else copied=true;report('Избрана учебна подредба '+lang+'. Реалната подредба можеш да смениш от устройството.');ta.focus()});
   p(editBox,'На компютър използвай системния индикатор за език или Windows+Space; на телефон — клавиша за език. Бутоните BG/EN тук отбелязват избора ти в упражнението, но не променят системната клавиатура.');
   b(lg,'Избери първия ред',()=>{if(loaded){ta.focus();ta.setSelectionRange(0,ta.value.indexOf('\n')<0?ta.value.length:ta.value.indexOf('\n'))}});
   b(lg,'Избери втория ред',()=>{if(loaded){ta.focus();ta.setSelectionRange(Math.max(0,ta.value.indexOf('\n')+1),ta.value.length)}});
  }
  const checklist=e(field,'p','','g5-text-hint');
  function markList(){checklist.textContent=is37?'Изрязване и поставяне: '+(cut&&pastedCut?'✓':'…')+' · Копиране и поставяне: '+(copied&&pastedCopy?'✓':'…')+' · Изтриване: '+(deleted?'✓':'…'):'Избрани подредби: '+(cut?'BG ✓':'BG …')+' · '+(copied?'EN ✓':'EN …')}
  // Checklist updates after each interaction.
  field.addEventListener('click',()=>markList());ta.oninput=()=>{markList();};
  markList();
  const saved=saver(field,base,()=>ta.value,!is37,v=>{ta.disabled=false;ta.value=v;loaded=true},null);
  return {field,check:()=>loaded&&ta.value===expected&&cut&&copied&&(!is37||(pastedCut&&pastedCopy&&deleted))&&saved.has('rtf',expected)&&(is37||saved.has('txt',expected))&&!!saved.opened()};
 }

 // Text and paragraph formatting: choose an explicit region and apply real CSS properties.
 const charPart=(text,key)=>({text,key,format:charDefault()});
 const par=(key,...parts)=>({key,format:paraDefault(),parts});
 const doc=id===39?[
  par('title',charPart('Читателски клуб','title')),
  par('body',charPart('Всяка сряда четем ','body1'),charPart('книги','books'),charPart(' и споделяме ','body2'),charPart('истории','stories'),charPart('.','body3'))
 ]:id===40?[
  par('title',charPart('Съобщение от библиотеката','title')),
  par('p1',charPart('В библиотеката има нови приключенски книги. Всеки ученик може да избере книга и да я прочете спокойно в удобно за него време.','p1')),
  par('p2',charPart('Върнете книгите навреме, за да могат и други ученици да се насладят на историите. Пазете страниците чисти и не ги прегъвайте.','p2')),
  par('sign',charPart('Библиотекарят','sign'))
 ]:[
  par('title',charPart('Покана за изложба','title')),
  par('p1',charPart('Заповядаите на изложбата на ученически рисунки и модели.','p1')),
  par('p2',charPart('Кога: ','when'),charPart('Петък, 14:00 ч.','date')),
  par('p3',charPart('Къде: училищната библиотека.','p3')),
  par('sign',charPart('Клуб „Дигитални творци“','sign'))
 ];
 const charTargets=id===39?{
  title:{font:'Georgia',size:'24',color:'Тъмносин',bold:true},books:{color:'Зелен',bold:true},stories:{italic:true,under:true}
 }:id===41?{title:{font:'Georgia',size:'24',color:'Тъмносин',bold:true},date:{bold:true,color:'Зелен'}}:{};
 const paraTargets=id===40?{
  title:{align:'center',after:'12'}, p1:{align:'justify',first:'1',left:'0',right:'0',line:'1.5',after:'6'},p2:{align:'left',first:'1',left:'0.5',right:'0.5',line:'1.5',after:'6'},sign:{align:'right'}
 }:id===41?{title:{align:'center',after:'12'},p1:{align:'left',first:'1',line:'1.5',after:'6'},p2:{align:'left',after:'6'},p3:{align:'left',after:'6'},sign:{align:'right'}}:{};
 const partList=()=>doc.flatMap(v=>v.parts);
 const nameMap={title:'Заглавие',body:'Основен текст',body1:'Всяка сряда четем',books:'книги',body2:'и споделяме',stories:'истории',body3:'Точка',p1:'Първи абзац',p2:'Втори абзац',p3:'Трети абзац',sign:'Подпис',when:'Кога:',date:'Дата и час'};
 const targets=e(field,'section',undefined,'g5-view');e(targets,'h4','Поръчка за оформяне');
 const list=e(targets,'ul',undefined,'g5-checklist');
 if(id===39)for(const t of ['Заглавие: Georgia, 24 pt, тъмносиньо, получер.','„книги“: зелен цвят, получер.','„истории“: курсив и подчертаване.','Останалият текст трябва да остане Arial, 14 pt, черен, обикновен.'])e(list,'li',t);
 if(id===40)for(const t of ['Заглавие: център, разстояние след абзац 12 pt.','Първи абзац: двустранно, отстъп на първи ред 1 cm, междуредие 1,5, след абзаца 6 pt.','Втори абзац: ляво, първи ред 1 cm, ляв и десен отстъп по 0,5 cm, междуредие 1,5, след абзаца 6 pt.','Подпис: дясно. Покажи скритите знаци, след което ги скрий.'])e(list,'li',t);
 if(id===41)for(const t of ['Поправи „Заповядаите“ на „Заповядайте“ в първия абзац.','Заглавие: Georgia, 24 pt, тъмносиньо, получер; център, след абзаца 12 pt.','Първи абзац: ляво, първи ред 1 cm, междуредие 1,5, след 6 pt.','Дата и час: зелен цвят, получер. Втори и трети абзац: след 6 pt.','Подпис: вдясно. Запази поканата като Izlozhba.rtf в D: / KMIT5.'])e(list,'li',t);
 let partKey='title',parKey='title',hidden=false,seenHidden=false,view;
 const editor=e(field,'section',undefined,'g5-view');e(editor,'h4','Работен лист');
 const choose=e(editor,'div',undefined,'g5-text-targets');
 const buttons=[];
 const pick=(key,kind)=>{
  if(kind==='part'){partKey=key;parKey=doc.find(v=>v.parts.some(x=>x.key===key)).key}
  else {parKey=key;partKey=doc.find(v=>v.key===key).parts[0].key}
  sync();draw();
 };
 if(id!==40){e(editor,'p','Маркирай текстов участък:');for(const part of partList()){const x=b(choose,id===41?'Текст: '+nameMap[part.key]:nameMap[part.key],()=>pick(part.key,'part'));buttons.push([x,part.key,'part'])}}
 if(id!==39){e(editor,'p','Избери абзац:');const row=e(editor,'div',undefined,'g5-text-targets');for(const para of doc){const x=b(row,id===41?'Абзац: '+nameMap[para.key]:nameMap[para.key],()=>pick(para.key,'para'));buttons.push([x,para.key,'para'])}}
 const controls=e(editor,'div',undefined,'g5-work');let charInputs={},paraInputs={},editInput;
 const getPart=()=>partList().find(x=>x.key===partKey),getPar=()=>doc.find(x=>x.key===parKey);
 const valueChange=(kind,prop,value)=>{(kind==='part'?getPart():getPar()).format[prop]=value;draw()};
 if(id!==40){
  const pane=e(controls,'section',undefined,'g5-doc-control');e(pane,'h4','Форматиране на символи');
  charInputs={font:labelSelect(pane,'Шрифт',fonts,'Arial',v=>valueChange('part','font',v)),size:labelSelect(pane,'Размер (pt)',['12','14','18','20','24','28'],'14',v=>valueChange('part','size',v)),color:labelSelect(pane,'Цвят',Object.keys(colors),'Черен',v=>valueChange('part','color',v))};
  for(const [k,l] of [['bold','B · Получер'],['italic','I · Курсив'],['under','U · Подчертаване']]){
   const lab=e(pane,'label'),x=e(lab,'input');x.type='checkbox';x.setAttribute('aria-label',l);e(lab,'span',l);x.onchange=()=>valueChange('part',k,x.checked);charInputs[k]=x;
  }
  b(pane,'Изчисти формата на участъка',()=>{getPart().format=charDefault();sync();draw()});
  if(id===41){editInput=textInput(pane,'Редактирай маркирания текст','');editInput.oninput=()=>{getPart().text=editInput.value;draw()}}
 }
 if(id!==39){
  const pane=e(controls,'section',undefined,'g5-doc-control');e(pane,'h4','Форматиране на абзац');
  paraInputs.align=labelSelect(pane,'Подравняване',[['left','Ляво'],['center','Центрирано'],['right','Дясно'],['justify','Двустранно']],'left',v=>valueChange('para','align',v));
  for(const [k,l] of [['first','Първи ред (cm)'],['left','Ляв отстъп (cm)'],['right','Десен отстъп (cm)']])paraInputs[k]=labelSelect(pane,l,[['0','0'],['0.5','0,5'],['1','1'],['1.5','1,5']],'0',v=>valueChange('para',k,v));
  paraInputs.line=labelSelect(pane,'Междуредие',[['1','1,0'],['1.5','1,5'],['2','2,0']],'1',v=>valueChange('para','line',v));
  paraInputs.after=labelSelect(pane,'След абзац (pt)',['0','6','12','18'],'0',v=>valueChange('para','after',v));
  b(pane,'Изчисти формата на абзаца',()=>{getPar().format=paraDefault();sync();draw()});
 }
 const bar=buttonGroup(editor);
 const hiddenBtn=b(bar,'¶ Покажи скритите знаци',()=>{hidden=!hidden;if(hidden)seenHidden=true;hiddenBtn.textContent=hidden?'¶ Скрий скритите знаци':'¶ Покажи скритите знаци';draw()});
 view=e(editor,'div',undefined,'g5-text-page');view.setAttribute('aria-label','Преглед на документа');
 function sync(){
  const s=getPart().format,a=getPar().format;
  for(const [k,v] of Object.entries(charInputs))if(v.type==='checkbox')v.checked=s[k];else v.value=s[k];
  for(const [k,v] of Object.entries(paraInputs))v.value=a[k];
  if(editInput)editInput.value=getPart().text;
  buttons.forEach(([x,k,t])=>x.setAttribute('aria-pressed',String(t==='part'?k===partKey:k===parKey)));
 }
 function draw(){
  view.replaceChildren();
  for(const para of doc){
   const f=para.format,row=e(view,'p');
   // The page is intentionally responsive; indentation values are rendered in cm.
   setStyle(row,{textAlign:f.align,paddingLeft:f.left+'cm',paddingRight:f.right+'cm',textIndent:f.first+'cm',lineHeight:f.line,marginBottom:f.after+'pt'});
   if(id!==39&&para.key===parKey)row.classList.add('g5-mark');
   for(const part of para.parts){
    const c=part.format,span=e(row,'span',hidden?part.text.replace(/ /g,'·'):part.text);
    span.setAttribute('data-target',part.key);span.onclick=()=>pick(id===40?para.key:part.key,id===40?'para':'part');
    if(id!==40&&part.key===partKey)span.classList.add('g5-mark');
    setStyle(span,{fontFamily:c.font+', sans-serif',fontSize:c.size+'pt',fontWeight:c.bold?'700':'400',fontStyle:c.italic?'italic':'normal',textDecoration:c.under?'underline':'none',color:colors[c.color]});
   }
   if(hidden)e(row,'span','¶','g5-symbol');
  }
 }
 sync();draw();
 const initial=clone(doc);
 function correct(){
  const checkObj=(actual,defaults,expected)=>Object.entries({...defaults,...expected}).every(([k,v])=>actual[k]===v);
  return doc.every(para=>checkObj(para.format,paraDefault(),paraTargets[para.key])&&para.parts.every(part=>checkObj(part.format,charDefault(),charTargets[part.key])&&part.text===(id===41&&part.key==='p1'?'Заповядайте на изложбата на ученически рисунки и модели.':initial.flatMap(x=>x.parts).find(x=>x.key===part.key).text)))&&(id!==40||(seenHidden&&!hidden));
 }
 let saved;
 if(id===41)saved=saver(field,'Izlozhba',()=>clone(doc),false,v=>{doc.splice(0,doc.length,...v);sync();draw()},null);
 else b(bar,'↓ Изтегли документа (RTF)',()=>{const url=URL.createObjectURL(new Blob([rtfDoc(doc)],{type:'application/rtf'}));const a=document.createElement('a');a.href=url;a.download=id===39?'Klub.rtf':'Biblioteka.rtf';document.body.append(a);a.click();a.remove();setTimeout(()=>URL.revokeObjectURL(url),1000)});
 return {field,check:()=>correct()&&(id!==41||saved.has('rtf',doc))};
};
})();
