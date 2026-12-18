/* KMIT 6, 3.1: digital bookshop, browser-based spreadsheet training model. */
(()=>{
'use strict';
const add=(p,t,v)=>{const x=document.createElement(t);if(v!==undefined)x.textContent=v;p.append(x);return x};
const button=(p,v,fn)=>{const x=add(p,'button',v);x.type='button';x.className='action';x.addEventListener('click',fn);return x};
const formats=['Общ','Текст','Число','Валута','Дата','Процент'];
const headers=['Код','Артикул','Количество','Цена','Дата на доставка','Отстъпка'];
const desired=['Текст','Текст','Число','Валута','Дата','Процент'];
const source=[['0007','Тетрадка','12','2,5','18.12.2026','0,1'],['0015','Химикал','8','1,2','19.12.2026','0,05'],['0030','Папка','6','3,4','21.12.2026','0,15']];
const letters='ABCDEF';
const decimal=new Intl.NumberFormat('bg-BG',{minimumFractionDigits:2,maximumFractionDigits:2,useGrouping:false});
const num=s=>{const t=String(s).trim();return /^[+-]?(?:\d+(?:[,.]\d+)?|[,.]\d+)$/.test(t)?Number(t.replace(',','.')):NaN};
function date(s){const m=String(s).trim().match(/^(\d{1,2})[./-](\d{1,2})[./-](\d{4})$/);if(!m)return null;const [,d,M,y]=m;const dt=new Date(Date.UTC(+y,+M-1,+d));return dt.getUTCDate()===+d&&dt.getUTCMonth()===+M-1&&dt.getUTCFullYear()===+y?String(d).padStart(2,'0')+'.'+String(M).padStart(2,'0')+'.'+y:null}
const fraction=s=>String(s).trim().endsWith('%')?num(String(s).trim().slice(0,-1))/100:num(s);
function display(s,f){if(!String(s).trim())return '—';const n=num(s);if(f==='Текст')return String(s);if(f==='Дата')return date(s)||'Невалидна дата';if(f==='Процент'){const a=fraction(s);return Number.isFinite(a)?new Intl.NumberFormat('bg-BG',{maximumFractionDigits:2}).format(a*100)+'%':'Невалиден процент'}if(f==='Валута')return Number.isFinite(n)?decimal.format(n)+' €':'Не е число';if(f==='Число')return Number.isFinite(n)?String(n).replace('.',','):'Не е число';return Number.isFinite(n)?String(n).replace('.',','):String(s)}
function equal(value,expected,c){if(c<2)return value.trim()===expected;if(c===4)return date(value)===date(expected);const n=c===5?fraction(value):num(value);return Number.isFinite(n)&&Math.abs(n-num(expected))<1e-8}
function select(p,label,defaultValue='Общ'){const l=add(p,'label',label);l.style.cssText='display:grid;gap:4px;min-width:0';const s=add(l,'select');formats.forEach(f=>{add(s,'option',f).value=f});s.value=defaultValue;return s}
function hint(p,t){const d=add(p,'details');add(d,'summary','💡 Подсказка');add(d,'p',t)}
function table(p,rows){const wrap=add(p,'div');wrap.style.cssText='overflow-x:auto;margin:10px 0';const t=add(wrap,'table');t.style.cssText='border-collapse:collapse;width:100%;font-size:.92rem;color:inherit';rows.forEach((row,i)=>{const tr=add(t,'tr');row.forEach((v,j)=>{const c=add(tr,i===0||j===0?'th':'td',v);c.style.cssText='border:1px solid #61748a;padding:8px;white-space:nowrap;'+(i===0||j===0?'background:#29415d;color:#eef6ff':'')})});return wrap}
function model(p,includeBonus=false){const rows=source.slice(0,includeBonus?3:2);return table(p,[['',...letters],['1',...headers],...rows.map((r,i)=>[String(i+2),...r.map((v,c)=>display(v,desired[c]))])])}
function demonstration(host){
 const specimens=[['Код на продукт','0012','Текст'],['Единична цена','2,5','Валута'],['Отстъпка','0,1','Процент'],['Дата','18.12.2026','Дата'],['Количество','15','Число']];
 add(host,'p','Избери формат за всяка първоначална стойност. Виж как се променя показването в клетката.');
 const controls=[];const cards=add(host,'div');cards.style.cssText='display:grid;grid-template-columns:repeat(auto-fit,minmax(min(100%,165px),1fr));gap:10px';
 specimens.forEach(([label,raw,expected])=>{const card=add(cards,'section');card.style.cssText='background:#18283d;border:1px solid #536985;border-radius:9px;padding:12px;min-width:0';add(card,'h4',label);add(card,'p','Въвеждаме: '+raw);const s=select(card,'Формат');const result=add(card,'p');result.style.cssText='font-size:1.15rem;font-weight:bold;color:#86efac;overflow-wrap:anywhere';const update=()=>{result.textContent='Клетка: '+display(raw,s.value)};s.addEventListener('change',update);update();controls.push(s)});
 hint(host,'Кодът с водещи нули се въвежда след избор на формат „Текст“. В Excel избери формат „Валута“ за цена, „Процент“ за 0,1, „Дата“ за дата и „Число“ за количество.');
 return ()=>controls.every((s,i)=>s.value===specimens[i][2]);
}
function grid(host){
 add(host,'h4','Готов модел за книжарницата');model(host);
 add(host,'p','Създай същата таблица. Първо избери форматите на колоните, после въведи двата записа. За отстъпка въведи 0,1 и 0,05 или 10% и 5%.');
 const settings=add(host,'div');settings.style.cssText='display:grid;grid-template-columns:repeat(auto-fit,minmax(min(100%,150px),1fr));gap:8px;margin:12px 0';
 const sels=headers.map((h,c)=>select(settings,letters[c]+' – '+h));
 const inputs=[];const records=add(host,'div');records.style.cssText='display:grid;gap:10px';
 source.slice(0,2).forEach((row,r)=>{const section=add(records,'section');section.style.cssText='padding:12px;border:1px solid #536985;border-radius:10px;background:#172439';add(section,'h4','Ред '+(r+2));const fields=add(section,'div');fields.style.cssText='display:grid;grid-template-columns:repeat(auto-fit,minmax(min(100%,155px),1fr));gap:8px';inputs[r]=row.map((raw,c)=>{const l=add(fields,'label',letters[c]+(r+2)+' – '+headers[c]);l.style.cssText='display:grid;gap:4px;min-width:0';const x=add(l,'input');x.type='text';x.autocomplete='off';x.spellcheck=false;x.maxLength=50;x.style.cssText='width:100%;box-sizing:border-box;min-width:0';if(c===2||c===3||c===5)x.inputMode='decimal';x.placeholder=c===4?'дд.мм.гггг':c===5?'Десетично число или %':'Въведи данни';return x})});
 add(host,'h4','Твоята таблица – преглед на живо');const preview=add(host,'div');const feedback=add(host,'p');feedback.setAttribute('role','status');
 function draw(){preview.replaceChildren();table(preview,[['',...letters],['1',...headers],...inputs.map((r,i)=>[String(i+2),...r.map((x,c)=>display(x.value,sels[c].value))])]);feedback.textContent=''}
 sels.forEach(s=>s.addEventListener('change',draw));inputs.flat().forEach(x=>x.addEventListener('input',draw));
 button(host,'Изчисти таблицата',()=>{sels.forEach(s=>s.value='Общ');inputs.flat().forEach(x=>x.value='');draw()});hint(host,'Сравни всяка колона с горния модел. Кодът трябва да запази нулите, цените да са с два знака и €, а отстъпките – в проценти. Използвай датите от модела.');draw();
 return ()=>{const badFormat=sels.findIndex((s,c)=>s.value!==desired[c]);if(badFormat>=0){feedback.textContent='Провери формата на колона '+letters[badFormat]+' – '+headers[badFormat]+'.';return false}for(let r=0;r<inputs.length;r++)for(let c=0;c<headers.length;c++)if(!equal(inputs[r][c].value,source[r][c],c)){feedback.textContent='Сравни клетка '+letters[c]+(r+2)+' с модела.';return false}feedback.textContent='✓ Таблицата съвпада с модела.';return true};
}
function independent(host){add(host,'p','Допълнителен ред за ученици, които приключат по-рано:');model(host,true);add(host,'p','В Excel създай празна работна книга, въведи заглавния ред и данните от модела. Настрой форматите чрез Home → Number (Начало → Число). За кодовете избери Text преди въвеждане. Запази като Книжарница.xlsx в учебната папка на диск D:.');const question=add(host,'label','Кой е адресът на клетката с отстъпката на папката?');const x=add(question,'input');x.type='text';x.placeholder='Адрес на клетка';return ()=>x.value.trim().toUpperCase()==='F4'}
const prior=grade6Lab.render;
grade6Lab.render=(host,id)=>id===701?demonstration(host):id===702?grid(host):id===703?independent(host):prior(host,id);
const priorStages=grade6Lab.stages;
grade6Lab.stages=id=>id!==7?priorStages(id):[...priorStages(id),
 ['Витрина на форматите','Една и съща числова стойност може да се представя по различен начин. Текстовият код не е число за смятане.',['grade6-lab','Промени форматите и наблюдавай клетките.',701]],
 ['Дигитална книжарница','Създай таблица по готов модел. Колоните описват характеристиките на артикула, а всеки ред е един запис.',['grade6-lab','Въведи данните и настрой шестте колони.',702]],
 ['Предай каталога','Ако имаш възможност, приложи наученото в Excel. Допълнителният ред е за ученици, които приключат по-рано.',['grade6-lab','Разчети таблицата с три артикула.',703]]
];
const m=grade6Adventures[7];m[0]='Дигитална книжарница – инвентар по модел';m[2]='Книжарницата очаква нова доставка. Създай електронен каталог с кодове, количества, цени, дати и отстъпки. Разграничи текст, число, дата и формат на показване.';m[3]='Каталогът е готов! Вече можеш да въведеш различни типове данни, да запазиш водещите нули, да покажеш цена, дата и процент и да свериш таблицата си с модел.';
})();
