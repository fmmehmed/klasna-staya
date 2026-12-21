(() => {
  const clean = value => String(value).trim().toLocaleLowerCase('bg').replace(/\s+/g, ' ');
  const link = id => '#lesson-7-' + id;
  const visible = id => !grade7ExcludedHours.has(id);
  const nextId = id => {do {id++;} while(!visible(id));return id<=grade7Lessons.length?id:null;};
  const el = (parent, tag, text, className) => {
    const node = document.createElement(tag);
    if (text) node.textContent = text;
    if (className) node.className = className;
    parent.append(node);
    return node;
  };
  function button(parent, text, onClick) {
    const node = el(parent, 'button', text, 'action');
    node.type = 'button';
    node.addEventListener('click', onClick);
    return node;
  }
  function field(parent, label, value = '', multiline = false) {
    const row = el(parent, 'label', label, 'g7-field');
    const control = el(row, multiline ? 'textarea' : 'input');
    control.value = value;
    return control;
  }
  const retrieve = (key, fallback) => {
    try { return JSON.parse(localStorage.getItem('class7/' + key)) ?? fallback; } catch { return fallback; }
  };
  const save = (key, value) => {
    try { localStorage.setItem('class7/' + key, JSON.stringify(value)); } catch {}
  };

  function catalog(main) {
    const results = document.getElementById('topic-results');
    const search = document.getElementById('topic-search');
    const filter = document.getElementById('unit-filter');
    const count = document.getElementById('topic-result-count');
    if (!results || !search || !filter) return;
    filter.replaceChildren(new Option('Всички раздели',''),...grade7BookUnits.map((unit,i)=>new Option(unit,String(i))));
    function draw() {
      results.replaceChildren();
      const words = clean(search.value).split(' ');
      let total = 0;
      grade7BookUnits.forEach((unit, index) => {
        if (filter.value !== '' && Number(filter.value) !== index) return;
        const rows = grade7BookCatalog.filter(([number, group, title]) => group === index &&
            words.every(word => clean(number + ' ' + unit + ' ' + title).includes(word)));
        if (!rows.length) return;
        const section = el(results, 'section', '', 'topic-section');
        el(section, 'h2', unit);
        const list = el(section, 'div', '', 'topic-list');
        for (const [number,,title,kind,id] of rows) {
          const row = el(list, 'a', '', 'topic-row');
          row.href = grade7BookLink(number);
          el(row, 'span', String(number).padStart(2, '0'), 'topic-code');
          const titleBox=el(row,'span','','topic-title');
          el(titleBox,'strong',title);
          el(titleBox,'small',kind).style.display='block';
          el(row, 'span', (foundations[id]?retrieve(missionKey(id),0)===6:retrieve(id+'/passed',false)) ? '✓' : '→').setAttribute('aria-hidden', 'true');
        }
        total += rows.length;
      });
      count.textContent = total ? 'Теми по учебника: ' + total : 'Няма теми по тези критерии.';
    }
    search.oninput = filter.onchange = draw;
    draw();
    const previousMaterials = document.createElement('details');
    previousMaterials.className = 'topic-section study-extras';
    el(previousMaterials, 'summary', 'Предишни мисии и допълнителни материали');
    const list = el(previousMaterials, 'div', '', 'quick-links');
    for (const item of resourceBank[7]) {
      const row = el(list, 'a', item.title);
      row.href = '#resource-7-' + item.id;
    }
    const files = el(list, 'a', 'Файлове за практическо упражнение (по желание)');
    files.href = '#practice-7-office';
    (main.querySelector('#class-extras') || main.querySelector('footer'))?.before(previousMaterials);
  }

  const pythonHints = {
    19: ["Погледни последния ред. В скобите на print() е записана сметката.","В Python знакът за умножение е *. Промени само знака между a и b."],
    20: ["Променливата name вече пази името. Напиши обръщението и удивителния знак като отделни текстове в кавички.","Свържи трите части със знак +. Остави интервал след запетаята."],
    21: ["За проверката ползвай 9 на първия ред и 6 на втория. Първото input() чете първия ред, второто чете втория.","В последния ред промени действието между a и b от изваждане на събиране."],
    22: ["При x > 10 числото 10 остава извън условието.","Добави равенство към сравнението. Знакът >= означава „по-голямо или равно“."],
    23: ["Първият print() вече извежда броя на целите часове.","Добави втори print(). В него използвай %, за да намериш остатъка при деление на 60."],
    24: ["Броенето на позициите в списъка започва от 0. Кой индекс има вторият елемент?","На нов ред използвай len(grades) в print(), за да изведеш броя на оценките."],
    25: ["Запази началната стойност 1 в range().","Последната граница на range() не се извежда. Избери граница с 1 по-голяма от последното търсено число."],
    26: ["Редът s += i вече прибавя всяко число към сбора.","Промени крайната граница на range(), за да участва и 6. Остави print(s) след цикъла."],
    27: ["Проследи стойностите на x. От 5 до 3 разликата е 2.","Промени с колко намалява x на последния ред. Запази проверката x > 0."],
    28: ["Условието if решава кои числа ще преброим.","Положителните числа са по-големи от 0. Нулата не участва."],
    29: ["Стъпката 2 вече дава четните числа.","Промени само крайната граница, така че да се стигне и до 10. Границата не участва."],
    30: ["Външният цикъл определя броя на редовете, а вътрешният определя броя на звездичките на ред.","Запази външния цикъл с две повторения и промени броя повторения на вътрешния."],
    31: ["Провери какво трябва да се случи, когато x е по-голямо от досегашното best.","Числото −3 е по-голямо от −8. Избери знака, който позволява best да се обнови в този случай."],
    32: ["sum(prices) дава общата цена. Първият print() вече я извежда.","За втория ред извади бюджета от общата цена."],
    33: ["Провери дали сегашното условие брои участник с точно 10 точки.","Изразът „най-малко 10“ включва и равенство."],
    36: ["sum(expenses) намира общия разход.","В print() извади общия разход от бюджета, за да остане само един ред с резултат."],
    37: ["При равни бюджет и разход покупките са в рамките на бюджета.","Промени сравнението така, че spent да може да е по-малко или равно на budget."],
    38: ["За проверката въведи 20, 4, 7 и 5 на отделни редове. Първото число е бюджетът.","Запази първия print() за общия разход. На втория ред изведи разликата между бюджета и сбора на трите разхода."],
  };

  function runPython(host, id, lesson, complete, hints=pythonHints[id]||[]) {
    const [,,,,task,expected,,config] = lesson;
    el(host, 'p', task);
    for (const [index, hint] of hints.entries()) {
      const details = el(host, 'details');
      el(details, 'summary', 'Подсказка ' + (index + 1));
      el(details, 'p', hint);
    }
    const code = field(host, 'Код на Python', retrieve(id + '/code', config.code), true);
    code.classList.add('g7-code');
    code.spellcheck = false;
    const input = field(host, 'Входни данни (по една стойност на ред)', retrieve(id + '/stdin', config.input), true);
    input.rows = 2;
    const inputHint = el(input.parentElement, 'small');
    inputHint.id = 'g7-input-hint';
    input.setAttribute('aria-describedby', inputHint.id);
    function updateInputHint() {
      inputHint.textContent = /\binput\s*\(/.test(code.value)
        ? 'Тук напиши стойностите, които програмата иска. За всяко въвеждане използвай нов ред.'
        : 'Остави полето празно. Тази програма не иска да въвеждаш стойности.';
    }
    updateInputHint();
    code.oninput = () => {
      save(id + '/code', code.value);
      updateInputHint();
    };
    input.oninput = () => save(id + '/stdin', input.value);
    const row = el(host, 'div', '', 'lab-actions');
    const output = el(host, 'pre', '', 'g7-output');
    output.setAttribute('role','status');
    let active;
    const stop = button(row, 'Спри', () => active?.('Изпълнението е спряно.'));
    stop.disabled = true;
    const run = button(row, 'Изпълни и провери', () => {
      if (active) return;
      output.textContent = 'Зареждане и изпълнение…';
      const worker = new Worker(new URL('grade7-python-worker.js', document.baseURI));
      const timeout = setTimeout(() => active?.('Изпълнението отне твърде много време. Провери цикъла или връзката с интернет.'), 12000);
      stop.disabled = false;
      active = message => {
        clearTimeout(timeout);
        worker.terminate();
        active = null;
        stop.disabled = true;
        run.disabled = false;
        output.textContent = message;
      };
      worker.onerror = () => active?.('Средата за Python не се зареди. Провери интернет връзката и опитай отново.');
      worker.onmessage = ({ data }) => {
        const normalize = text => text.replace(/\r/g,'').trimEnd();
        const correct = !data.error && normalize(data.output) === normalize(expected);
        active?.((data.output || '') + (data.error ? '\n' + data.error :
          correct ? '\nВерен резултат.' : '\nСравни изхода с условието и опитай отново.'));
        if (correct) complete();
      };
      run.disabled = true;
      worker.postMessage({code:code.value,input:input.value});
    });
    button(row,'Възстанови началния код',()=>{
      active?.('Изпълнението е спряно.');
      code.value=config.code;
      input.value=config.input;
      updateInputHint();
      save(id+'/code',code.value);
      save(id+'/stdin',input.value);
    });
    const details = el(host,'details');
    el(details,'summary','Очакван изход');
    el(details,'pre',expected);
  }

  const sheetStart = [
    ['Артикул','Количество','Цена','Стойност'],
    ['Тетрадка','2','3','=B2*C2'],
    ['Молив','4','1','=B3*C3'],
    ['Лист','1','5','=B4*C4'],
    ['Общо','','','=SUM(D2:D4)']
  ];
  const sheetTasks = {
    8:'Въведи „Гума“ на мястото на „Лист“ и запази цената 5. Провери кои колони са числа.',
    9:'Промени цената на тетрадката на 4. Въведи =B2*C2 в D2 и сравни резултата с 8.',
    10:'Прочети B2:B4. Въведи 3 в B4 и предвиди как се променя D4.',
    11:'Промени количеството на моливите на 7. Провери общия сбор в D5.',
    12:'Избери колона B и сортирай възходящо. Свери дали всеки артикул е останал със своята цена.',
    13:'Намери „Лист“ и го замени с „Картон“. Провери броя съвпадения.',
    14:'Покажи стойностите в диаграмата. Отвори я в отделен изглед и посочи най-голямата стойност.',
    15:'Замени „Молив“ с „Химикал“, сортирай по D и сравни стойностите в диаграмата.',
    17:'Направи оферта: въведи „Монитор“, количество 2 и цена 120 в първия ред с данни. Провери стойността в D2.'
  };
  function sheet(host,id) {
    el(host,'p',sheetTasks[id]);
    let cells = retrieve(id + '/sheet', structuredClone(sheetStart));
    const actions = el(host,'div','','lab-actions');
    const scroll = el(host,'div','','g7-scroll');
    const table = el(scroll,'table','','g7-table');
    const report = el(host,'p'); report.setAttribute('role','status');
    const chart = el(host,'details');
    el(chart,'summary','Диаграма · отделен изглед');
    const chartArea = el(chart,'div');
    const columns = 'ABCD';
    function value(r,c,depth=0) {
      if(depth>10)return NaN;
      const raw=cells[r]?.[c]?.trim() ?? '';
      if(!raw.startsWith('='))return raw===''?0:Number(raw.replace(',','.'));
      const read = ref => value(Number(ref.slice(1))-1,columns.indexOf(ref[0]),depth+1);
      const f=raw.toUpperCase().replace(/\s/g,'');
      const sum=f.match(/^=SUM\(([A-D])([1-5]):\1([1-5])\)$/);
      if(sum) {
        let n=0;
        for(let i=Number(sum[2]);i<=Number(sum[3]);i++) n+=read(sum[1]+i);
        return Number(sum[2])<=Number(sum[3])?n:NaN;
      }
      const m=f.match(/^=([A-D][1-5])([+*\-])([A-D][1-5])$/);
      if(!m)return NaN;
      const a=read(m[1]), b=read(m[3]);
      return m[2]==='+'?a+b:m[2]==='-'?a-b:a*b;
    }
    function refresh() {
      for (const output of table.querySelectorAll('output')) {
        const [r,c]=output.dataset.cell.split(',').map(Number);
        output.textContent=cells[r][c].startsWith('=') ?
          (Number.isFinite(value(r,c))?' = '+value(r,c):' Невалидна формула'):'';
      }
      chartArea.replaceChildren();
      const rows=[1,2,3].map(r=>[cells[r][0],value(r,3)]).filter(([,n])=>Number.isFinite(n));
      const max=Math.max(1,...rows.map(([,n])=>n));
      for(const [name,n] of rows) {
        const row=el(chartArea,'label',name+' · '+n,'g7-bar');
        const meter=el(row,'meter'); meter.max=max; meter.value=Math.max(0,n);
      }
    }
    function draw() {
      table.replaceChildren();
      const header=el(table,'tr');
      el(header,'th','№');
      for(const letter of columns)el(header,'th',letter);
      cells.forEach((row,r)=>{
        const tr=el(table,'tr');
        el(tr,'th',String(r+1));
        row.forEach((v,c)=>{
          const td=el(tr,'td');
          const input=el(td,'input');input.value=v;
          input.setAttribute('aria-label',columns[c]+(r+1));
          const output=el(td,'output');output.dataset.cell=[r,c].join(',');
          input.oninput=()=>{cells[r][c]=input.value;save(id+'/sheet',cells);refresh();};
        });
      });
      refresh();
    }
    const column=el(actions,'select');
    column.setAttribute('aria-label','Колона за сортиране');
    for(const c of columns)column.append(new Option('Колона '+c,c));
    button(actions,'Сортирай ↑',()=>{
      const i=columns.indexOf(column.value);
      const entries=cells.slice(1,4).map((row,r)=>({row,key:i===0?row[0]:value(r+1,i)}));
      entries.sort((a,b)=>typeof a.key==='string'?a.key.localeCompare(b.key,'bg'):a.key-b.key);
      entries.forEach(({row},r)=>{cells[r+1]=row.map((v,c)=>c===3&&/^=B[2-4]\*C[2-4]$/.test(v)?'=B'+(r+2)+'*C'+(r+2):v);});
      save(id+'/sheet',cells);draw();
    });
    const find=field(actions,'Търси');
    const replacement=field(actions,'Замени с');
    button(actions,'Намери',()=>{report.textContent='Съвпадения: '+(find.value.trim()?cells.flat().filter(x=>clean(x)===clean(find.value)).length:0);});
    button(actions,'Замени',()=>{
      if(!find.value.trim())return;
      let changes=0;
      cells=cells.map(row=>row.map(v=>{
        if(clean(v)!==clean(find.value))return v;
        changes++;return replacement.value;
      }));
      save(id+'/sheet',cells);draw();report.textContent='Променени клетки: '+changes;
    });
    draw();
  }
  const documentTasks = {
    3:'Попълни заглавния ред с „Дейност“ и „Час“. Добави два записа за училищно събитие.',
    4:'Попълни два реда. Включи рамки и избери подравняване на часа вдясно.',
    5:'Смени шаблона на „Редуващи се редове“. Свери дали думите и часовете са запазени.',
    6:'Вмъкни ред за нова дейност. Попълни го и премахни ненужния последен ред.',
    7:'В „Програма“ създай запис „Изложба — 10:00“. Отвори „Покана“ и въведи същия час в таблицата на поканата.',
    16:'Направи опис на техника. Заглавията да са „Устройство“ и „Параметър“. Въведи RAM и SSD като отделни записи.'
  };
  function documentLab(host,id) {
    el(host,'p',documentTasks[id]);
    let docs=retrieve(id+'/doc',[
      {title:'Програма',rows:[['Дейност','Час'],['',''],['','']],style:'plain',border:false,align:false},
      {title:'Покана',rows:[['Събитие','Начало'],['','']],style:'plain',border:false,align:false}
    ]);
    let current=0;
    const tools=el(host,'div','','lab-actions');
    const tabs=el(tools,'select');
    tabs.setAttribute('aria-label','Активен документ');
    docs.forEach((doc,i)=>tabs.append(new Option(doc.title,String(i))));
    tabs.onchange=()=>{current=Number(tabs.value);draw();};
    const style=el(tools,'select');
    style.setAttribute('aria-label','Шаблон за таблица');
    for(const [name,v] of [['Изчистен','plain'],['Цветно заглавие','head'],['Редуващи се редове','bands']])style.append(new Option(name,v));
    style.onchange=()=>{docs[current].style=style.value;update();};
    const border=field(tools,'Покажи рамки'); border.type='checkbox';
    border.onchange=()=>{docs[current].border=border.checked;update();};
    const align=field(tools,'Дясно подравняване във втората колона'); align.type='checkbox';
    align.onchange=()=>{docs[current].align=align.checked;update();};
    const scroller=el(host,'div','','g7-scroll');
    const table=el(scroller,'table','','g7-table');
    const status=el(host,'p'); status.setAttribute('role','status');
    button(tools,'Добави ред',()=>{if(docs[current].rows.length>=12){status.textContent='Допустими са до 12 реда.';return;}docs[current].rows.push(['','']);update();});
    button(tools,'Премахни последния ред',()=>{if(docs[current].rows.length<=2)return;docs[current].rows.pop();update();});
    function update(){save(id+'/doc',docs);draw();}
    function draw(){
      const doc=docs[current];
      style.value=doc.style;border.checked=doc.border;align.checked=doc.align;
      table.className='g7-table g7-document '+doc.style+(doc.border?' bordered':'')+(doc.align?' align':'');
      table.replaceChildren();
      el(table,'caption',doc.title);
      doc.rows.forEach((row,r)=>{
        const tr=el(table,'tr');
        row.forEach((v,c)=>{
          const td=el(tr,r===0?'th':'td');
          const input=el(td,'input');input.value=v;
          input.setAttribute('aria-label','Ред '+(r+1)+', колона '+(c+1));
          input.oninput=()=>{doc.rows[r][c]=input.value;save(id+'/doc',docs);};
        });
      });
    }
    draw();
  }

  const projectPrompts = {
    34:['Кой ще ползва проекта?','Какво трябва да прави?','Как ще докажеш, че работи?'],
    35:['Планиране и отговорник','Реализация и отговорник','Проверка и очакван резултат'],
    39:['Проблем и решение','Вход за демонстрация','Какъв резултат очакваш?'],
    40:['Какво показа екипът?','Кой тест потвърди резултата?','Какво конкретно би подобрил?'],
    52:['Избрана работа и цел','Какъв беше твоят принос?','Какво поправи или научи?']
  };
  function project(host,id) {
    el(host,'p','Попълни работния лист тук. Черновата се пази в този браузър.');
    const saved=retrieve(id+'/project',[]);
    (projectPrompts[id] || ['Обясни избора си','Дай втори пример']).forEach((prompt,i)=>{
      const input=field(host,prompt,saved[i]||'',true);
      input.oninput=()=>{saved[i]=input.value;save(id+'/project',saved);};
    });
  }

  const mediaTasks = {
    41:'Направи клип от три кадъра с кратък текст. Прегледай реда и продължителността.',
    42:'Удължи средния кадър за по-лесно четене и добави звуков сигнал при преход.',
    43:'Добави звуков сигнал към втория слайд. Пусни целия преглед и чуй кога започва сигналът.',
    44:'Включи анимирана минисцена на втория слайд и пробвай възпроизвеждането.',
    45:'Добави таблица с данни към втория слайд. Обясни пред съученик какво показва.',
    46:'Добави диаграма към втория слайд и допиши извод в третия.',
    47:'Подготви начало, основна идея и заключение в три слайда.',
    48:'Прегледай трите слайда. Съкрати дълъг надпис и пробвай смяната на цветовете.',
    50:'Направи клип с начало, показване на резултата и финал. Използвай учебните форми и звук.',
    51:'Подреди три слайда. Включи анимирана сцена и кратки надписи, които се разбират и без звук.'
  };
  function media(host,id,slides) {
    el(host,'p',mediaTasks[id]);
    const pages=retrieve(id+'/media', [
      {title:slides?'Нашият проект':'Начало',body:'Училищна изложба',seconds:3,color:'#245d7a',object:'shape',sound:false},
      {title:'Резултат',body:'Какво направихме',seconds:4,color:'#674c93',object:'shape',sound:false},
      {title:'Финал',body:'Какво научихме',seconds:3,color:'#2b695f',object:'shape',sound:false}
    ]);
    let current=0, frame;
    const tools=el(host,'div','','lab-actions');
    const picker=el(tools,'select');
    picker.setAttribute('aria-label',slides?'Слайд за редакция':'Кадър за редакция');
    pages.forEach((_,i)=>picker.append(new Option((slides?'Слайд ':'Кадър ')+(i+1),String(i))));
    const title=field(host,'Заглавие');
    const body=field(host,'Надпис');
    const seconds=field(tools,'Секунди');seconds.type='number';seconds.min=1;seconds.max=12;
    const color=field(tools,'Цвят на фона');color.type='color';
    const object=el(tools,'select');object.setAttribute('aria-label','Вграден обект');
    for(const [name,value] of [['Графична форма','shape'],['Анимирана сцена','animation'],['Таблица','table'],['Диаграма','chart']])object.append(new Option(name,value));
    const sound=field(tools,'Звуков сигнал');sound.type='checkbox';
    const canvas=el(host,'canvas','','g7-canvas');canvas.width=640;canvas.height=360;
    canvas.setAttribute('aria-label','Преглед на слайда или кадъра');
    const context=canvas.getContext('2d');
    const status=el(host,'p');status.setAttribute('role','status');
    let audio;
    function beep(){
      try {
        audio ??= new AudioContext();
        audio.resume();
        const oscillator=audio.createOscillator(), gain=audio.createGain();
        gain.gain.value=.065;
        oscillator.frequency.value=523;oscillator.connect(gain);gain.connect(audio.destination);
        oscillator.start();oscillator.stop(audio.currentTime+.18);
      } catch {}
    }
    function draw(page,phase=0){
      const ctx=context;
      ctx.fillStyle=page.color;ctx.fillRect(0,0,640,360);
      ctx.fillStyle='#101827';ctx.fillRect(0,0,640,130);
      ctx.fillStyle='white';ctx.font='bold 30px sans-serif';ctx.fillText(page.title,32,55,575);
      ctx.font='23px sans-serif';ctx.fillText(page.body,32,100,575);
      ctx.fillStyle='#a7f3d0';
      if(page.object==='chart'){
        [2,4,3].forEach((n,i)=>{
          ctx.fillStyle='#a7f3d0';ctx.fillRect(130+i*145,297-n*28,70,n*28);
          ctx.fillStyle='white';ctx.fillText(String(n),151+i*145,320);
        });
      }else if(page.object==='table'){
        ctx.font='20px sans-serif';
        ['Екип А · 2','Екип Б · 4','Екип В · 3'].forEach((v,i)=>{
          ctx.strokeStyle='#a7f3d0';ctx.strokeRect(130,152+i*52,370,50);
          ctx.fillText(v,162,183+i*52);
        });
      }else{
        const x=page.object==='animation'?120+phase*400:320;
        ctx.beginPath();ctx.arc(x,230,54,0,Math.PI*2);ctx.fill();
      }
    }
    function stop(){cancelAnimationFrame(frame);frame=0;}
    function loadPage(){
      stop();
      const p=pages[current];
      picker.value=String(current);
      title.value=p.title;body.value=p.body;seconds.value=p.seconds;color.value=p.color;object.value=p.object;sound.checked=p.sound;
      draw(p);
      status.textContent=(slides?'Слайд ':'Кадър ')+(current+1)+' от '+pages.length;
    }
    picker.onchange=()=>{current=Number(picker.value);loadPage();};
    const update=()=>{
      pages[current]={title:title.value,body:body.value,seconds:Math.max(1,Math.min(12,Number(seconds.value)||1)),color:color.value,object:object.value,sound:sound.checked};
      save(id+'/media',pages);draw(pages[current]);
    };
    [title,body,seconds,color,object,sound].forEach(control=>control.oninput=update);
    const controls=el(host,'div','','lab-actions');
    button(controls,'Размени с предишния',()=>{
      if(current===0)return;
      [pages[current-1],pages[current]]=[pages[current],pages[current-1]];
      current--;save(id+'/media',pages);loadPage();
    });
    button(controls,'Пусни отначало',()=>{
      stop();
      let previous=-1;
      const start=performance.now();
      function tick(now){
        if(!canvas.isConnected)return;
        let elapsed=(now-start)/1000, i=0;
        while(i<pages.length&&elapsed>=pages[i].seconds){elapsed-=pages[i].seconds;i++;}
        if(i===pages.length){frame=0;status.textContent='Край на прегледа.';return;}
        if(i!==previous){
          status.textContent=(slides?'Слайд ':'Кадър ')+(i+1)+' от '+pages.length;
          if(pages[i].sound)beep();previous=i;
        }
        draw(pages[i],elapsed/pages[i].seconds);
        frame=requestAnimationFrame(tick);
      }
      frame=requestAnimationFrame(tick);
    });
    button(controls,'Спри прегледа',()=>{stop();status.textContent='Прегледът е спрян.';});
    loadPage();
  }
  const exitQuestions = [
    ['Кое храни данните след изключване?', 'SSD', 'RAM'],
    ['Какво се запазва при смяна на шаблон на таблица?', 'Данните', 'Предишният цвят'],
    ['Какво извежда list(range(1, 4))?', '[1, 2, 3]', '[1, 2, 3, 4]'],
    ['Кое представя сравнение на броя проекти по екипи?', 'Стълбова диаграма', 'Произволна снимка'],
    ['Какво проверяваш преди публикуване на снимка на съученици?', 'Разрешението и аудиторията', 'Само името на файла'],
    ['Как доказваш, че проектът работи по заданието?', 'С тест с известен очакван резултат', 'Само с избор на заглавие']
  ];
  function check(host, questions, complete) {
    const form=el(host,'form');
    const fields = questions.map(([question, answer, ...wrong],index)=>{
      const label=el(form,'label',question,'g7-field');
      const select=el(label,'select');select.required=true;
      select.append(new Option('Избери отговор',''));
      const choices=[...wrong];choices.splice((index+1)%(wrong.length+1),0,answer);
      for(const value of choices)select.append(new Option(value,value));
      return [select,answer];
    });
    const checkButton=el(form,'button','Провери решението','action');
    checkButton.type='submit';
    const feedback=el(form,'p');feedback.setAttribute('role','status');
    form.onsubmit=event=>{
      event.preventDefault();
      const different=fields.findIndex(([select,answer])=>select.value!==answer);
      if(different!==-1) {
        feedback.textContent='Прегледай въпрос '+(different+1)+' и използвай обяснението над него.';
        fields[different][0].focus();return;
      }
      feedback.textContent='Вярно решение.';
      complete();
    };
  }

  // Първите две пълни мисии надграждат кратките казуси и пазят старите адреси.
  const foundations = {
    1:{name:'Компютър за училищното студио',story:'Подготви компютър за видео, звук и презентации. Разчети конфигурацията, избери компоненти и провери дали отговаря на нуждите.',stages:[
      ['Разпознай компонентите','Процесорът (CPU) изпълнява инструкции. Дънната платка свързва компонентите. Захранващият блок подава електрическа енергия.',
        [['Кой изпълнява инструкциите?','Процесор','Дънна платка'],['Кой свързва компонентите?','Дънна платка','SSD'],['Кой подава енергия?','Захранващ блок','Мрежова карта']]],
      ['Памет и съхранение','RAM пази текущите данни само при захранване. ROM е енергонезависима памет, а SSD и HDD са устройства за съхранение на файлове.',
        [['Къде се намират текущите данни на редактора?','RAM','SSD'],['Къде да запазиш видеото за утре?','SSD','RAM'],['Коя памет запазва съдържанието без захранване?','ROM','RAM']]],
      ['Разчети техническите параметри','Тактова честота се измерва в Hz (често GHz). RAM и дисков капацитет се означават с GB. Повече RAM улеснява едновременната работа с приложения.',
        [['3,2 GHz описва...','Тактова честота','Размер на файла'],['16 GB RAM означава...','Капацитет на оперативната памет','Скорост на интернет'],['512 GB SSD описва...','Капацитет за съхранение','Брой ядра']]],
      ['Избери подходяща конфигурация','За студиото са нужни поне 16 GB RAM и 512 GB SSD. Сравнявай всички изисквания, а не само един параметър.',
        [['Компютър А: 8 GB RAM, 1 TB SSD. Покрива ли условията?','Не, RAM е недостатъчна','Да, SSD е голям'],['Компютър Б: 16 GB RAM, 512 GB SSD. Покрива ли условията?','Да','Не'],['Компютър В: 32 GB RAM, 256 GB SSD. Какво липсва?','Достатъчен капацитет на SSD','Достатъчно RAM']]],
      ['Практическа конфигурация','Избери компоненти за система, която записва говор, показва видео и работи в училищната мрежа.',
        [['За запис на говор','Микрофон и звукова карта','Монитор и мрежова карта'],['За обработване и показване на графика','Видеокарта','Захранващ блок'],['За свързване към мрежа','Мрежова карта','Звукова карта'],['При 80 GB свободно място и проект от 25+35 GB остава...','20 GB','45 GB']]],
      ['Финален приемателен тест','Проверката е успешна, когато конфигурацията отговаря на задачата и работи с избрания софтуер.',
        [['Кой план е разумен?','Сравни изискванията и направи пробен монтаж','Купи само по цвят'],['Защо 3,8 GHz не гарантира по-бърз компютър от 3,2 GHz?','Архитектурата и другите параметри също влияят','GHz измерва капацитет на SSD'],['При недостиг на място за клиповете какво е подходящо?','Повече дисково пространство','По-голям монитор']]]
    ]},
    2:{name:'Киберщаб: защита на кабинета',story:'В учебен симулатор ще провериш файлове и ще реагираш на предупреждения. Не използваме реални пароли или истински подозрителни файлове.',stages:[
      ['Разпознай заплахата','Вирусът е вид зловреден софтуер, който може да заразява файлове. Троянският софтуер се представя за полезен, а ransomware може да блокира достъпа до данни.',
        [['Файл се представя за игра, но извършва вредни действия.','Троянски софтуер','Резервно копие'],['Софтуер блокира файловете и иска откуп.','Изнудващ софтуер','Текстов редактор'],['Неочакван прозорец доказва ли сам по себе си зараза?','Не, трябва проверка','Да, винаги']]],
      ['Изгради защитата','Актуализациите поправят слабости, антивирусната защита търси заплахи, а резервното копие помага при загуба на данни.',
        [['Кое помага при загуба на документи?','Отделно резервно копие','Смяна на тапета'],['Кое намалява риска от известни уязвимости?','Актуализации','Изключване на защитата'],['Откъде е разумно да се изтегля програма?','Проверен и разрешен източник','Случайна реклама']]],
      ['Настрой виртуална защита','Това е учебна симулация. На училищен компютър настройките се променят само с разрешение.',
        [['Защита в реално време','Включена','Изключена'],['Обновяване на определенията за заплахи','Автоматично','Никога'],['Проверка на изтеглени файлове','Включена','Изключена']]],
      ['Прочети предупрежденията','Карантината изолира подозрителния файл. Не го стартирай за проба. Съобщи на отговорника.',
        [['Заплаха в Изтегляния. Какво избираш?','Карантина и уведомяване','Отвори файла'],['Защитата е остаряла.','Уведоми учителя за актуализация','Игнорирай'],['Писмо иска паролата ти.','Не я споделяй и провери подателя','Изпрати паролата']]],
      ['Практически кабинет','Наблюдаваш три измислени инцидента. Избери действие, което запазва данните и не увеличава риска.',
        [['Непозната флаш памет е намерена на пода.','Предай я на учителя, без да я включваш','Провери какво има в нея'],['Реклама иска да изключиш антивирусната защита.','Откажи и затвори рекламата','Изключи защитата'],['Файл е изолиран, но ти трябва за проекта.','Поискай проверено копие от учителя','Възстанови го без проверка']]],
      ['Възстановяване и отчет','След проверка от отговорника използвай чисто резервно копие, тествай работата и опиши наблюдаваното без лични данни.',
        [['След инцидент кое възстановява документите?','Проверено резервно копие','Нова парола за игра'],['Какво съдържа точният сигнал?','Наблюдавано предупреждение и засегнат файл','Истинската ти парола'],['Кога приключва проверката?','След потвърждение от отговорника и контролен тест','Когато прозорецът изчезне']]]
    ]}
  };
  // Практически симулации в първите две мисии: без реални системни промени.
  const foundationLabs={
    '1/3':{kind:'computer'},
    '1/4':{kind:'equipment'},
    '2/2':{kind:'settings'},
    '2/3':{kind:'scan'},
    '2/4':{kind:'incident'}
  };
  function foundationPractice(host,id,stage,spec,complete){
    const key=id+'/foundation-lab/'+stage;
    const state=retrieve(key,{});
    const feedback=el(host,'p');feedback.setAttribute('role','status');
    const area=el(host,'div');
    function remember(k,v){state[k]=v;save(key,state);feedback.textContent='';}
    function select(label,values,k){
      const wrap=el(area,'label',label,'g7-field');
      const control=el(wrap,'select');control.append(new Option('Избери',''));
      values.forEach(([v,t])=>control.append(new Option(t,v)));control.value=state[k]||'';
      control.onchange=()=>remember(k,control.value);return control;
    }
    function numeric(label,k){const v=field(area,label,state[k]||'');v.type='number';v.oninput=()=>remember(k,v.value);return v;}
    function grid(head,rows){const sc=el(area,'div','','g7-scroll'),t=el(sc,'table','','g7-table bordered');const h=el(t,'tr');head.forEach(v=>el(h,'th',v));rows.forEach(row=>{const tr=el(t,'tr');row.forEach(v=>el(tr,'td',v));});return t;}
    let validate;
    if(spec.kind==='computer'){
      el(area,'p','Студиото разполага с бюджет 1100 условни единици. Нужни са поне 16 GB RAM, 512 GB SSD и най-малко 4 ядра. Сравни таблицата и избери работеща конфигурация.');
      grid(['Модел','Ядра','RAM','SSD','Цена'],[['А','4','8 GB','1024 GB','850'],['Б','6','16 GB','512 GB','1050'],['В','8','32 GB','256 GB','1100'],['Г','6','16 GB','1024 GB','1250']]);
      select('Избран компютър',[['a','А'],['b','Б'],['c','В'],['d','Г']],'machine');
      numeric('Колко единици остават от бюджета?','remaining');
      select('Защо модел Г не е подходящ?',[['ssd','SSD е малък'],['budget','Надвишава бюджета'],['ram','RAM е недостатъчна']],'reason');
      validate=()=>state.machine!=='b'?'Сравни и трите технически изисквания и цената.':Number(state.remaining)!==50||!state.remaining?'Извади цената на избрания модел от бюджета.':state.reason!=='budget'?'Сравни цената на Г с 1100.':'';
    }else if(spec.kind==='equipment'){
      el(area,'p','Комплектовай учебно студио. Сравни предназначението на компонентите. Всеки избор трябва да изпълни конкретна задача.');
      const opts=[['cpu','Процесор'],['mic','Микрофон'],['sound','Звукова карта'],['video','Видеокарта'],['net','Мрежова карта'],['power','Захранващ блок'],['disk','SSD']];
      select('Устройство за запис на говор',opts,'mic');
      select('Обработване на звуковия сигнал',opts,'sound');
      select('Обработване на графика',opts,'video');
      select('Свързване към локална мрежа',opts,'net');
      select('Запазване на видеото след изключване',opts,'disk');
      el(area,'p','На SSD има 80 GB свободно място. Двата клипа заемат 25 GB и 35 GB.');
      numeric('Колко GB ще останат свободни?','remaining');
      validate=()=>{for(const k of ['mic','sound','video','net','disk'])if(state[k]!==k)return 'Провери съответствието между избрания компонент и задачата.';return Number(state.remaining)===20&&state.remaining?'':'Събери размерите на клиповете и извади сбора от свободното място.';};
    }else if(spec.kind==='settings'){
      el(area,'p','Това е виртуален панел на антивирусна програма. Настрой защитата за училищния кабинет и избери колко често да има проверка.');
      const onoff=[['off','Изключена'],['on','Включена']];
      select('Защита в реално време',onoff,'realtime');
      select('Обновяване на определенията',[['manual','Никога'],['auto','Автоматично']],'update');
      select('Проверка на изтеглени файлове',onoff,'downloads');
      select('Планирана проверка',[['never','Никога'],['weekly','Веднъж седмично']],'schedule');
      validate=()=>state.realtime==='on'&&state.update==='auto'&&state.downloads==='on'&&state.schedule==='weekly'?'':'Провери всички настройки: активна защита, обновяване и планирана проверка.';
    }else if(spec.kind==='scan'){
      el(area,'p','Пусни учебно сканиране на три измислени файла. Нито един не е истински файл. След сканирането избери действие според съобщението.');
      const results=el(area,'div');
      function drawScan(){
        results.replaceChildren();
        if(!state.scanned)return;
        const t=el(results,'table','','g7-table bordered'),h=el(t,'tr');
        ['Файл','Съобщение'].forEach(v=>el(h,'th',v));
        [['урок.txt','Няма открита заплаха'],['непозната-игра.exe','Открита заплаха'],['архив.zip','Не е проверен']].forEach(row=>{const tr=el(t,'tr');row.forEach(v=>el(tr,'td',v));});
      }
      button(area,'Сканирай файловете',()=>{remember('scanned',true);drawScan();});
      drawScan();
      select('урок.txt',[['isolate','Постави под карантина'],['keep','Остави след проверката']],'clean');
      select('непозната-игра.exe',[['open','Отвори за проба'],['isolate','Карантина и уведомяване на учителя']],'danger');
      select('архив.zip',[['scan','Заяви допълнителна проверка'],['open','Отвори без проверка']],'unknown');
      validate=()=>!state.scanned?'Първо пусни сканиране.':state.clean!=='keep'||state.danger!=='isolate'||state.unknown!=='scan'?'Свери действията със съобщенията от сканирането.':'';
    }else{
      el(area,'p','Кабинетът има три измислени сигнала. Избери действие за всеки. Не извършваме действия с реални устройства или файлове.');
      select('Непозната флаш памет е намерена на пода.',[['use','Включи я'],['report','Предай я на учителя, без да я включваш']],'usb');
      select('Реклама иска изключване на антивирусната защита.',[['close','Затвори рекламата, без да изключваш защитата'],['disable','Изключи защитата']],'ad');
      select('Файл в карантината е нужен за проекта.',[['restore','Възстанови без проверка'],['copy','Поискай проверено копие от учителя']],'file');
      select('Какво ще запишеш в сигнала до учителя?',[['password','Парола и лични данни'],['detail','Наблюдавано предупреждение и име на файла']],'report');
      validate=()=>state.usb==='report'&&state.ad==='close'&&state.file==='copy'&&state.report==='detail'?'':'Прегледай безопасните действия и съдържанието на сигнала.';
    }
    button(host,'Провери задачата',()=>{
      const error=validate();feedback.textContent=error||'Вярно решение. Можеш да продължиш!';
      if(error)return;
      host.querySelectorAll('input,select,button').forEach(x=>x.disabled=true);
      complete();
    });
    host.append(feedback);
  }

  Object.assign(foundations,grade7DocumentMissions,grade7BookMissions,grade7SheetMissions,grade7AdvancedSheetMissions,grade7PythonMissions,grade7LoopMissions,grade7ProjectMissions,grade7VideoMissions,grade7PresentationMissions,grade7InternetMissions,grade7CoreMissions);
  const missionKey=id=>id+'/mission-v'+(foundations[id]?.version||1);
  const missionStorageKey=(id,kind,stage)=>id+'/'+kind+((foundations[id]?.version||1)>1?'-v'+foundations[id].version:'')+'/'+stage;
  foundationLabs['104/1']={kind:'settings'};
  foundationLabs['104/2']={kind:'scan'};
  // Учебен редактор на таблици. Всяка задача има независимо, локално състояние.
  function documentMissionLab(host,id,stage,spec,complete){
    const key=missionStorageKey(id,'doc-mission',stage);
    const cell=text=>({text,bg:'',bold:false,align:'left',border:false});
    const init=()=>spec.docs.map(d=>({title:d.title,rows:d.rows.map(row=>row.map(cell)),template:d.template||'plain',merged:d.merged||null,actions:[]}));
    let docs=retrieve(key,null) || init();
    let current=0,r=0,c=0,clipboard=null,scope='cell',locked=false;
    const op=kind=>spec.ops.includes(kind);
    el(host,'p',spec.instruction);
    const toolbar=el(host,'div','','lab-actions g7-mission-tools');
    const status=el(host,'p','','g7-lab-status');status.setAttribute('role','status');
    const scroll=el(host,'div','','g7-scroll');
    const table=el(scroll,'table','','g7-table g7-edit-table');
    const actions=el(host,'div','','lab-actions');
    const feedback=el(host,'p');feedback.setAttribute('role','status');
    const pickerLabel=el(toolbar,'label','Активен документ','g7-field g7-select-field');const picker=el(pickerLabel,'select');picker.setAttribute('aria-label','Активен документ');
    docs.forEach((d,i)=>picker.append(new Option(d.title,String(i))));
    picker.onchange=()=>{current=Number(picker.value);r=c=0;draw();};
    if(docs.length===1)pickerLabel.hidden=true;
    function control(label,cb){return button(toolbar,label,()=>{if(!locked)cb();});}
    function select(label,values){const wrap=el(toolbar,'label',label,'g7-field g7-select-field');const e=el(wrap,'select');e.setAttribute('aria-label',label);for(const [v,t] of values)e.append(new Option(t,v));return e;}
    function currentDoc(){return docs[current];}
    function note(msg){status.textContent=msg;}
    function persist(){save(key,docs);feedback.textContent='';}
    function update(msg){persist();draw();if(msg)note(msg);}
    function selected(){return currentDoc().rows[r]?.[c];}
    function record(action){currentDoc().actions.push(action);}
    function hasTable(){if(!selected()){note('Първо създай таблица и избери клетка.');return false;}return true;}
    function structural(){if(!hasTable())return false;if(currentDoc().merged){note('Първо раздели обединената клетка.');return false;}return true;}
    if(op('create')){
      const rowN=field(toolbar,'Редове','2');rowN.type='number';rowN.min=1;rowN.max=6;
      const colN=field(toolbar,'Колони','2');colN.type='number';colN.min=1;colN.max=5;
      control('Създай таблица',()=>{
        const n=Number(rowN.value),m=Number(colN.value);
        if(!Number.isInteger(n)||!Number.isInteger(m)||n<1||n>6||m<1||m>5){note('Избери от 1 до 6 реда и от 1 до 5 колони.');return;}
        if(currentDoc().rows.length&&!confirm('Да заменим ли таблицата в този документ?'))return;
        Object.assign(currentDoc(),{rows:Array.from({length:n},()=>Array.from({length:m},()=>cell(''))),merged:null,template:'plain',actions:[]});
        r=c=0;record('create');update('Таблицата е създадена. Попълни клетките.');
      });
    }
    let template;
    if(op('template')){
      template=select('Шаблон',[['plain','Изчистен'],['head','Цветно заглавие'],['bands','Редуващи се редове']]);
      template.onchange=()=>{if(!hasTable())return;currentDoc().template=template.value;update('Шаблонът е приложен. Данните са запазени.');};
    }
    function regionCells(d,kind,row,col){
      if(kind==='all')return d.rows.flat();
      if(kind==='row')return d.rows[row]||[];
      if(kind==='col')return d.rows.map(row=>row[col]).filter(Boolean);
      return [d.rows[row]?.[col]].filter(Boolean);
    }
    function format(prop,value){if(!hasTable())return;for(const x of regionCells(currentDoc(),scope,r,c))x[prop]=value;update('Форматирането е приложено.');}
    if(op('format')){
      const scopeSelect=select('Област за форматиране',[['cell','Клетка'],['row','Ред'],['col','Колона'],['all','Цяла таблица']]);
      scopeSelect.onchange=()=>{scope=scopeSelect.value;mark();};
      control('Рамка',()=>format('border',true));control('Без рамка',()=>format('border',false));
      control('Удебели',()=>format('bold',true));control('Нормален текст',()=>format('bold',false));
      const bg=select('Фон',[['','Без собствен фон'],['blue','Светлосин'],['yellow','Светложълт'],['green','Светлозелен']]);
      control('Приложи фон',()=>format('bg',bg.value));
      const align=select('Подравняване',[['left','Вляво'],['center','Център'],['right','Вдясно']]);
      control('Приложи подравняване',()=>format('align',align.value));
    }
    if(op('structure')){
      control('Вмъкни ред след',()=>{if(!structural()||currentDoc().rows.length>=6)return;currentDoc().rows.splice(r+1,0,currentDoc().rows[r].map(()=>cell('')));r++;record('insertRow');update();});
      control('Изтрий ред',()=>{if(!structural()||currentDoc().rows.length<=1)return;currentDoc().rows.splice(r,1);r=Math.min(r,currentDoc().rows.length-1);record('deleteRow');update();});
      control('Вмъкни колона след',()=>{if(!structural()||currentDoc().rows[0].length>=5)return;currentDoc().rows.forEach(row=>row.splice(c+1,0,cell('')));c++;record('insertCol');update();});
      control('Изтрий колона',()=>{if(!structural()||currentDoc().rows[0].length<=1)return;currentDoc().rows.forEach(row=>row.splice(c,1));c=Math.min(c,currentDoc().rows[0].length-1);record('deleteCol');update();});
      control('Обедини с дясната',()=>{
        if(!structural()||!currentDoc().rows[r][c+1]){note('Избери клетка, която има съседна клетка вдясно.');return;}
        const a=selected(),b=currentDoc().rows[r][c+1];
        if(b.text.trim())a.text=[a.text,b.text].filter(Boolean).join(' ');
        b.text='';currentDoc().merged=[r,c];record('merge');update('Двете клетки образуват една обща клетка.');
      });
      control('Раздели клетка',()=>{
        const m=currentDoc().merged;if(!m||m[0]!==r||m[1]!==c){note('Избери обединената клетка.');return;}
        currentDoc().merged=null;record('split');update('Общата клетка е разделена на две.');
      });
    }
    if(op('clipboard')){
      control('Копирай клетка',()=>{if(!hasTable())return;clipboard={text:selected().text,doc:current,r,c};note('Копирана клетка от '+currentDoc().title+'. Избери целевия документ и клетка.');});
      control('Постави',()=>{if(!hasTable()||!clipboard){note('Първо копирай клетка.');return;}selected().text=clipboard.text;record('paste:'+clipboard.doc+':'+clipboard.r+':'+clipboard.c+':'+r+':'+c);update('Копието е поставено.');});
    }
    function mark(){
      for(const td of table.querySelectorAll('td[data-r]')){
        const rr=Number(td.dataset.r),cc=Number(td.dataset.c);
        td.classList.toggle('g7-chosen',scope==='all'||(scope==='row'&&rr===r)||(scope==='col'&&cc===c)||(scope==='cell'&&rr===r&&cc===c));
      }
      note('Активен документ: '+currentDoc().title+(selected()?' · избрана клетка: ред '+(r+1)+', колона '+(c+1):' · няма таблица'));
    }
    function draw(){
      picker.value=String(current);
      const d=currentDoc();if(template)template.value=d.template;
      table.replaceChildren();
      el(table,'caption',d.title+' · '+d.rows.length+' × '+(d.rows[0]?.length||0));
      if(!d.rows.length){note('Все още няма таблица.');return;}
      const header=el(table,'tr');el(header,'th','№');
      d.rows[0].forEach((_,i)=>el(header,'th',String(i+1)));
      d.rows.forEach((row,rr)=>{
        const tr=el(table,'tr');el(tr,'th',String(rr+1));
        row.forEach((x,cc)=>{
          if(d.merged&&d.merged[0]===rr&&d.merged[1]+1===cc)return;
          const td=el(tr,'td');td.dataset.r=rr;td.dataset.c=cc;
          if(d.merged&&d.merged[0]===rr&&d.merged[1]===cc)td.colSpan=2;
          const background={blue:'#b9e2ff',yellow:'#fff0af',green:'#c6f0d7'}[x.bg] || (d.template!=='plain'&&rr===0?'#b9d8f6':d.template==='bands'&&rr%2===1?'#e1eff9':'');
          if(background)td.style.backgroundColor=background;
          if(x.border||d.template!=='plain')td.style.border='1px solid #7690a7';
          const input=el(td,'input');input.value=x.text;
          input.setAttribute('aria-label','Ред '+(rr+1)+', колона '+(cc+1));input.disabled=locked;
          input.style.fontWeight=x.bold||(d.template!=='plain'&&rr===0)?'700':'400';
          input.style.textAlign=x.align;
          if(background){input.style.background='transparent';input.style.color='#142c40';}
          input.onfocus=()=>{r=rr;c=cc;mark();};
          td.onclick=()=>{if(!locked)input.focus();};
          input.oninput=()=>{x.text=input.value;persist();};
        });
      });
      mark();
    }
    function validate(){
      for(let i=0;i<spec.expected.length;i++){
        const d=docs[i],t=spec.expected[i], prefix=d.title+': ';
        if(d.rows.length!==t.rows.length||d.rows.some((row,j)=>row.length!==t.rows[j].length))return prefix+'провери броя редове и колони.';
        if(t.template&&d.template!==t.template)return prefix+'избери посочения шаблон.';
        if('merged' in t&&JSON.stringify(d.merged)!==JSON.stringify(t.merged))return prefix+'провери обединяването или разделянето на клетката.';
        for(let rr=0;rr<t.rows.length;rr++)for(let cc=0;cc<t.rows[rr].length;cc++){
          if(clean(d.rows[rr][cc].text)!==clean(t.rows[rr][cc]))return prefix+'провери текста в ред '+(rr+1)+', колона '+(cc+1)+'.';
        }
        for(const s of t.styles||[]){
          const entries=regionCells(d,s.region||'cell',s.r||0,s.c||0);
          for(const [prop,v] of Object.entries(s)){
            if(['region','r','c'].includes(prop))continue;
            if(entries.some(x=>x[prop]!==v))return prefix+'провери форматирането: '+({border:'рамка',bg:'фон',bold:'удебеляване',align:'подравняване'}[prop])+'.';
          }
        }
        if((t.actions||[]).some(a=>!d.actions.includes(a)))return prefix+'използвай посочените команди на редактора, а не само промяна на текста.';
      }
      return '';
    }
    button(actions,'Възстанови задачата',()=>{if(locked||!confirm('Да възстановим ли началната таблица?'))return;docs=init();r=c=current=0;clipboard=null;update();});
    button(actions,'Провери задачата',()=>{
      if(locked)return;
      const error=validate();feedback.textContent=error||'Вярно решение. Можеш да продължиш!';
      if(error)return;
      locked=true;
      host.querySelectorAll('input,select,button').forEach(x=>x.disabled=true);
      complete();
    });
    draw();
  }

  // Малка учебна електронна таблица: само поддържаните в задачите операции.
  // Изразите се разчитат от ограничен анализатор; не се изпълнява произволен JS.
  function sheetMissionLab(host,id,stage,spec,complete){
    const key=missionStorageKey(id,'sheet-mission',stage), letters='ABCDEFGHIJKLMNOPQRSTUVWXYZ';
    const initial=()=>({rows:structuredClone(spec.rows),styles:{},merged:[],names:{},actions:[],chart:null});
    let model=retrieve(key,null)||initial(), clipboard=null, locked=false,chartReset=()=>{};
    const canonical=v=>String(v??'').trim().toUpperCase().replace(/\s/g,'');
    const parseRef=raw=>{const m=canonical(raw).match(/^\$?([A-Z])\$?([1-9]\d*)$/);return m?[Number(m[2])-1,letters.indexOf(m[1])]:null;};
    const addr=(r,c)=>letters[c]+(r+1);
    const exists=(r,c)=>model.rows[r]?.[c]!==undefined;
    function area(text){
      const parts=canonical(text).split(':');if(parts.length>2)return [];
      const a=parseRef(parts[0]),b=parseRef(parts[1]||parts[0]);if(!a||!b||!exists(...a)||!exists(...b)||a[0]>b[0]||a[1]>b[1])return [];
      const out=[];for(let r=a[0];r<=b[0];r++)for(let c=a[1];c<=b[1];c++)out.push(addr(r,c));return out;
    }
    function raw(address){const p=parseRef(address);return p&&exists(...p)?model.rows[p[0]][p[1]]:undefined;}
    function numeric(v){if(v===undefined)return NaN;if(v.trim()==='')return 0;return /^[-+]?\d+(?:[.,]\d+)?$/.test(v.trim())?Number(v.replace(',','.')):NaN;}
    function value(address,visited=new Set()){
      const p=parseRef(address);if(!p||!exists(...p))return NaN;address=addr(...p);
      if(visited.has(address)||visited.size>40)return NaN;const branch=new Set(visited).add(address);
      const v=raw(address);if(!v.startsWith('='))return numeric(v);
      const formula=canonical(v);
      const sum=formula.match(/^=SUM\(([^()]+)\)$/);
      if(sum){const range=area(model.names[sum[1]]||sum[1]);if(!range.length)return NaN;return range.reduce((n,cell)=>n+value(cell,branch),0);}
      const m=formula.match(/^=(\$?[A-Z]\$?[1-9]\d*)([+*\-/])(\$?[A-Z]\$?[1-9]\d*)$/);
      if(!m)return NaN;const a=value(m[1],branch),b=value(m[3],branch);
      return m[2]==='+'?a+b:m[2]==='-'?a-b:m[2]==='*'?a*b:b===0?NaN:a/b;
    }
    function translate(formula,from,to){
      if(!formula.startsWith('='))return formula;
      const a=parseRef(from),b=parseRef(to);
      return formula.replace(/(\$?)([A-Z])(\$?)([1-9]\d*)/gi,(whole,cf,col,rf,row)=>{
        const c=letters.indexOf(col.toUpperCase())+(cf?0:b[1]-a[1]),r=Number(row)+(rf?0:b[0]-a[0]);
        return c<0||c>=letters.length||r<1?'#REF!':cf+letters[c]+rf+r;
      });
    }
    const instruction=el(host,'p',spec.instruction);
    const toolbar=el(host,'div','','lab-actions g7-mission-tools');
    const selection=field(toolbar,'Клетка или област','A1');selection.setAttribute('aria-label','Клетка или област');selection.parentElement.style.maxWidth='11rem';
    const status=el(host,'p','','g7-lab-status');status.setAttribute('role','status');
    const scroll=el(host,'div','','g7-scroll');
    const table=el(scroll,'table','','g7-table bordered g7-edit-table');
    const feedback=el(host,'p');feedback.setAttribute('role','status');
    const tools=el(host,'div','','lab-actions g7-mission-tools');
    const actions=el(host,'div','','lab-actions');
    function persist(){save(key,model);}
    function selected(){const a=area(selection.value);if(!a.length)status.textContent='Избери валидна клетка или област, например B2:D4.';return a;}
    function mark(){
      const cells=area(selection.value);
      table.querySelectorAll('td[data-address]').forEach(td=>td.classList.toggle('g7-chosen',cells.includes(td.dataset.address)));
    }
    selection.oninput=mark;
    function draw(){
      table.replaceChildren();const head=el(table,'tr');el(head,'th','№');
      model.rows[0].forEach((_,c)=>el(head,'th',letters[c]));
      const merges=model.merged.map(s=>area(s));
      model.rows.forEach((row,r)=>{
        const tr=el(table,'tr');el(tr,'th',String(r+1));
        row.forEach((v,c)=>{
          const address=addr(r,c),group=merges.find(a=>a.includes(address));
          if(group&&group[0]!==address)return;
          const td=el(tr,'td');td.dataset.address=address;if(group)td.colSpan=group.length;
          const style=model.styles[address]||{};
          const input=el(td,style.wrap?'textarea':'input');input.value=v;input.setAttribute('aria-label',address);
          input.style.fontWeight=style.bold?'700':'400';input.style.width='100%';
          input.style.minWidth='5rem';if(style.wrap){input.rows=2;input.style.resize='vertical';input.style.cssText+=';padding:.6rem;border:1px solid var(--line);border-radius:.4rem;color:var(--text);background:var(--bg);font:inherit;font-weight:'+(style.bold?'700':'400');}
          const output=el(td,'output');output.dataset.address=address;
          input.onfocus=()=>{selection.value=address;mark();};
          input.oninput=()=>{model.rows[r][c]=input.value;persist();refresh();};
        });
      });mark();refresh();highlightMatches();
    }
    function refresh(){
      table.querySelectorAll('output').forEach(out=>{
        const a=out.dataset.address,v=raw(a),n=value(a),fmt=model.styles[a]?.format;
        const formatted=fmt==='decimal'&&Number.isFinite(n)?n.toFixed(2).replace('.',','):String(Math.round(n*1e8)/1e8);
        out.textContent=v.startsWith('=')?(Number.isFinite(n)?'= '+formatted:'Невалидна формула'):fmt==='decimal'&&v.trim()&&Number.isFinite(n)?formatted:'';
      });
      if(model.chart)renderChart();
    }
    function format(prop,val){const a=selected();if(!a.length)return;for(const cell of a){model.styles[cell]||={};model.styles[cell][prop]=val;}persist();draw();status.textContent='Приложено към '+canonical(selection.value)+'.';}
    if(spec.ops.includes('format')){
      button(tools,'Удебели',()=>format('bold',true));button(tools,'Пренасяне на текста',()=>format('wrap',true));button(tools,'Формат 0,00',()=>format('format','decimal'));
      button(tools,'Изчисти формата',()=>{for(const a of selected())delete model.styles[a];persist();draw();});
    }
    if(spec.ops.includes('merge')){
      button(tools,'Обедини клетки',()=>{
        const a=selected();if(a.length<2||new Set(a.map(x=>parseRef(x)[0])).size!==1||a.slice(1).some(x=>raw(x).trim())||model.merged.some(m=>area(m).some(x=>a.includes(x)))){status.textContent='Избери съседни клетки на един ред; само първата може да има текст.';return;}
        model.merged.push(a[0]+':'+a.at(-1));persist();draw();status.textContent='Клетките са обединени.';
      });
      button(tools,'Раздели клетки',()=>{const a=selected();model.merged=model.merged.filter(m=>!area(m).some(x=>a.includes(x)));persist();draw();});
    }
    if(spec.ops.includes('copy')){
      button(tools,'Копирай клетка',()=>{const a=selected();if(a.length!==1){status.textContent='Избери една клетка за копиране.';return;}clipboard={address:a[0],value:raw(a[0])};model.actions.push('copy:'+a[0]);persist();status.textContent='Копирана е '+a[0]+'.';});
      button(tools,'Постави',()=>{const a=selected();if(!clipboard||a.length!==1){status.textContent='Копирай клетка, после избери една целева клетка.';return;}const target=a[0],p=parseRef(target);model.rows[p[0]][p[1]]=translate(clipboard.value,clipboard.address,target);model.actions.push('paste:'+clipboard.address+':'+target);persist();draw();status.textContent='Поставено в '+target+'.';});
    }
    if(spec.ops.includes('name')){
      const name=field(tools,'Име на областта');name.setAttribute('aria-label','Име на областта');name.parentElement.style.maxWidth='11rem';
      button(tools,'Именувай областта',()=>{const a=selected(),n=canonical(name.value);if(!a.length||!/^[_A-Z][_A-Z0-9]*$/.test(n)||parseRef(n)){status.textContent='Избери област и валидно име без интервали, например Prihodi.';return;}model.names[n]=canonical(selection.value);persist();status.textContent='Създадено име '+n+' за '+model.names[n]+'.';});
    }
    // Сортиране на целите записи. Тук работим с области от обикновени данни,
    // без изчислителни формули, за да не скриваме начина на пренасочване на адреси.
    if(spec.ops.includes('sort')){
      const sortPanel=el(host,'section','','g7-extra-controls');
      el(sortPanel,'h4','Сортиране');
      const row=el(sortPanel,'div','','lab-actions g7-mission-tools');
      function choice(parent,label,options,initial){
        const l=el(parent,'label',label,'g7-field g7-select-field');const s=el(l,'select');s.setAttribute('aria-label',label);
        for(const [v,t] of options)s.append(new Option(t,v));s.value=initial;return s;
      }
      const cols=model.rows[0].map((x,i)=>[letters[i],letters[i]+' · '+x]);
      const first=choice(row,'Първи критерий',cols,cols[0][0]);
      const order=choice(row,'Посока',[['asc','Възходящо'],['desc','Низходящо']],'asc');
      const second=choice(row,'Втори критерий',[['-','Без втори критерий'],...cols],'-');
      const order2=choice(row,'Посока на втория',[['asc','Възходящо'],['desc','Низходящо']],'asc');
      function compare(a,b){
        if(a.trim()!==''&&b.trim()!==''&&Number.isFinite(numeric(a))&&Number.isFinite(numeric(b)))return numeric(a)-numeric(b);
        return a.localeCompare(b,'bg',{numeric:true,sensitivity:'base'});
      }
      button(row,'Сортирай записите',()=>{
        const a=selected();if(!a.length)return;const start=parseRef(a[0]),end=parseRef(a.at(-1));
        if(start[0]===0||start[1]!==0||end[1]!==model.rows[0].length-1||start[0]===end[0]){status.textContent='Избери цели редове с данни (всички колони), без заглавния ред.';return;}
        if(first.value===second.value){status.textContent='Вторият критерий трябва да е различен.';return;}
        const items=model.rows.slice(start[0],end[0]+1).map((cells,i)=>({cells:cells.slice(),styles:cells.map((_,c)=>model.styles[addr(start[0]+i,c)]||null)}));
        if(items.some(x=>x.cells.some(v=>v.startsWith('=')))){status.textContent='За тази тренировъчна подредба използвай само данни без формули.';return;}
        const c=letters.indexOf(first.value),d=letters.indexOf(second.value);
        items.sort((a,b)=>(order.value==='asc'?1:-1)*compare(a.cells[c],b.cells[c])||(d<0?0:(order2.value==='asc'?1:-1)*compare(a.cells[d],b.cells[d])));
        items.forEach((item,i)=>{const r=start[0]+i;model.rows[r]=item.cells;item.styles.forEach((st,c)=>{const address=addr(r,c);if(st)model.styles[address]=st;else delete model.styles[address];});});
        model.actions.push('sort:'+canonical(selection.value)+':'+first.value+':'+order.value+':'+second.value+(d<0?'':':'+order2.value));persist();draw();status.textContent='Подредени са '+items.length+' цели записа.';
      });
    }
    let findMatches=[],matchIndex=0,searchState=null;
    function highlightMatches(){
      table.querySelectorAll('td[data-address]').forEach(td=>{const i=findMatches.indexOf(td.dataset.address);td.style.boxShadow=i<0?'':i===matchIndex?'inset 0 0 0 3px #f59e0b':'inset 0 0 0 2px #34d399';});
    }
    if(spec.ops.includes('find')){
      const findPanel=el(host,'section','','g7-extra-controls');
      el(findPanel,'h4','Търсене и замяна');
      const row=el(findPanel,'div','','lab-actions g7-mission-tools');
      const query=field(row,'Търси текст');query.setAttribute('aria-label','Търси текст');query.parentElement.style.maxWidth='11rem';
      const replacement=field(row,'Замени с');replacement.setAttribute('aria-label','Замени с');replacement.parentElement.style.maxWidth='11rem';
      const modeLabel=el(row,'label','Съвпадение','g7-field g7-select-field');const mode=el(modeLabel,'select');mode.setAttribute('aria-label','Съвпадение');
      mode.append(new Option('Цяла клетка','exact'),new Option('Част от текст','contains'));
      const found=findPanel.appendChild(document.createElement('p'));found.setAttribute('role','status');
      const matches=(a,text,kind)=>a.filter(address=>{const v=raw(address);if(v.startsWith('='))return false;return kind==='exact'?clean(v)===clean(text):v.toLocaleLowerCase('bg').includes(text.toLocaleLowerCase('bg'));});
      function show(){highlightMatches();found.textContent=findMatches.length?'Намерени: '+findMatches.length+' · текущо: '+findMatches[matchIndex]:'Няма съвпадения.';}
      function replaceText(address){
        const p=parseRef(address),old=raw(address),text=searchState.text;
        if(searchState.kind==='exact'){model.rows[p[0]][p[1]]=replacement.value;return;}
        const re=new RegExp(text.replace(/[.*+?^${}()|[\]\\]/g,'\\$&'),'giu');
        model.rows[p[0]][p[1]]=old.replace(re,()=>replacement.value);
      }
      button(row,'Намери',()=>{
        const a=selected(),text=query.value.trim();if(!a.length||!text){found.textContent='Избери област и въведи текст.';return;}
        searchState={range:canonical(selection.value),cells:a,text,kind:mode.value};findMatches=matches(a,text,mode.value);matchIndex=0;
        model.actions.push('find:'+searchState.range+':'+clean(text)+':'+mode.value+':'+findMatches.length);persist();show();
      });
      button(row,'Следващо съвпадение',()=>{if(!findMatches.length)return;matchIndex=(matchIndex+1)%findMatches.length;model.actions.push('next-match:'+findMatches[matchIndex]);persist();show();});
      function replace(all){
        if(!searchState||!findMatches.length||canonical(selection.value)!==searchState.range||query.value.trim()!==searchState.text||mode.value!==searchState.kind){found.textContent='Първо намери съвпаденията в посочената област.';return;}
        const candidates=matches(searchState.cells,searchState.text,searchState.kind);
        const targets=all?candidates:[findMatches[matchIndex]].filter(a=>candidates.includes(a));
        if(!targets.length){found.textContent='Търси отново: данните са променени.';return;}
        for(const a of targets)replaceText(a);
        model.actions.push(all?'replace-all:'+searchState.range+':'+targets.length:'replace-one:'+targets[0]);
        findMatches=matches(searchState.cells,searchState.text,searchState.kind);matchIndex=0;persist();draw();show();found.textContent='Заменени клетки: '+targets.length+' · оставащи съвпадения: '+findMatches.length;
      }
      button(row,'Замени текущото',()=>replace(false));button(row,'Замени всички',()=>replace(true));
    }
    let chartPanel=null,canvas=null,chartSummary=null,chartTabs=null,chartView='data';
    const palette=['#38bdf8','#f59e0b','#4ade80','#c084fc','#fb7185','#5eead4','#a3e635','#60a5fa'];
    function chartData(c){
      const a=area(c.range);if(!a.length)return null;
      const start=parseRef(a[0]),end=parseRef(a.at(-1));
      if(end[0]-start[0]<1||end[1]-start[1]<1||end[0]-start[0]>8||end[1]-start[1]>4)return null;
      const headings=[],categories=[],series=[];
      for(let j=start[1]+1;j<=end[1];j++){headings.push(raw(addr(start[0],j)));series.push([]);}
      for(let i=start[0]+1;i<=end[0];i++){
        const label=raw(addr(i,start[1]));if(!label.trim())return null;categories.push(label);
        for(let j=start[1]+1;j<=end[1];j++){const v=value(addr(i,j));if(!raw(addr(i,j)).trim()||!Number.isFinite(v)||v<0)return null;series[j-start[1]-1].push(v);}
      }
      return headings.every(h=>h.trim())?{headings,categories,series}:null;
    }
    function renderChart(){
      if(!canvas||!model.chart)return;
      const c=model.chart,d=chartData(c);chartPanel.hidden=false;
      const width=Math.max(300,Math.min(680,Math.floor(chartPanel.clientWidth||680)));if(canvas.width!==width){canvas.width=width;canvas.height=width<500?310:390;}
      const ctx=canvas.getContext('2d');const W=canvas.width,H=canvas.height;
      ctx.fillStyle='#13233b';ctx.fillRect(0,0,W,H);ctx.fillStyle='#eaf0ff';ctx.font='600 '+(W<500?16:18)+'px system-ui';ctx.textAlign='center';ctx.textBaseline='middle';ctx.fillText(c.title||'Диаграма',W/2,24,W-30);
      if(!d){ctx.fillText('Провери данните в избрания диапазон.',W/2,H/2,W-30);chartSummary.textContent='Невалидни данни за диаграмата.';return;}
      const {headings,categories,series}=d;
      ctx.font='13px system-ui';
      if(c.type==='pie'){
        const total=series[0].reduce((a,b)=>a+b,0);if(!total||series.length!==1){chartSummary.textContent='Кръговата диаграма изисква една серия с положителна обща сума.';return;}
        let angle=-Math.PI/2;const cx=c.legend?W*.38:W*.5,cy=H*.51,R=H*.35;
        series[0].forEach((v,i)=>{const next=angle+v/total*Math.PI*2;ctx.beginPath();ctx.moveTo(cx,cy);ctx.arc(cx,cy,R,angle,next);ctx.closePath();ctx.fillStyle=palette[i%palette.length];ctx.fill();
          if(c.labels&&v>0){const mid=(angle+next)/2;ctx.fillStyle='#09162b';ctx.font='bold 14px system-ui';ctx.fillText((v*100/total).toFixed(0)+'%',cx+Math.cos(mid)*R*.65,cy+Math.sin(mid)*R*.65);}angle=next;});
        if(c.legend){ctx.font='14px system-ui';ctx.textAlign='left';categories.forEach((n,i)=>{const y=65+i*29;ctx.fillStyle=palette[i%palette.length];ctx.fillRect(W*.67,y-7,13,13);ctx.fillStyle='#eaf0ff';ctx.fillText(n,W*.67+20,y,W*.30-20);});}
      } else {
        const x=W<500?34:58,y=54,right=W-(W<500?10:24),bottom=H-78,w=right-x,h=bottom-y;
        const max=c.max;ctx.lineWidth=1;ctx.font='12px system-ui';
        for(let k=0;k<=4;k++){const yy=bottom-h*k/4;ctx.strokeStyle='#40516a';ctx.beginPath();ctx.moveTo(x,yy);ctx.lineTo(right,yy);ctx.stroke();ctx.fillStyle='#d5def2';ctx.textAlign='right';ctx.fillText(String(max*k/4),x-7,yy);}
        const spacing=w/categories.length;
        const yFor=v=>bottom-h*Math.min(v,max)/max;
        categories.forEach((n,i)=>{ctx.fillStyle='#eaf0ff';ctx.textAlign='center';ctx.fillText(n,x+spacing*(i+.5),bottom+16,spacing-6);});
        series.forEach((vals,j)=>{
          ctx.fillStyle=palette[j%palette.length];ctx.strokeStyle=palette[j%palette.length];
          if(c.type==='bar'){const bw=spacing*.72/series.length;vals.forEach((v,i)=>{const bx=x+spacing*(i+.5)-spacing*.36+j*bw;ctx.fillStyle=palette[j%palette.length];ctx.fillRect(bx,yFor(v),bw-2,bottom-yFor(v));if(c.labels){ctx.fillStyle='#eaf0ff';ctx.textAlign='center';ctx.fillText(String(v),bx+(bw-2)/2,yFor(v)-9);}});}
          else{ctx.lineWidth=3;ctx.beginPath();vals.forEach((v,i)=>{const px=x+spacing*(i+.5),py=yFor(v);i?ctx.lineTo(px,py):ctx.moveTo(px,py);});ctx.stroke();vals.forEach((v,i)=>{const px=x+spacing*(i+.5),py=yFor(v);ctx.fillStyle=palette[j%palette.length];ctx.beginPath();ctx.arc(px,py,4,0,Math.PI*2);ctx.fill();if(c.labels){ctx.fillStyle='#eaf0ff';ctx.textAlign='center';ctx.fillText(String(v),px,py-10);}});}
        });
        if(c.legend){const step=(W-50)/headings.length;ctx.textAlign='left';headings.forEach((n,i)=>{const xx=25+i*step;ctx.fillStyle=palette[i%palette.length];ctx.fillRect(xx,H-21,13,13);ctx.fillStyle='#eaf0ff';ctx.fillText(n,xx+19,H-15,step-22);});}
      }
      chartSummary.textContent='Данни в диаграмата: '+categories.map((n,i)=>n+' — '+headings.map((h,j)=>h+': '+series[j][i]).join(', ')).join('; ')+'.'+(c.type!=='pie'&&Math.max(...series.flat())>c.max?' Внимание: скалата не побира всички стойности.':'');
    }
    if(spec.ops.includes('chart')){
      const settings=el(host,'section','','g7-extra-controls');el(settings,'h4','Вмъкване и оформление на диаграма');
      const row=el(settings,'div','','lab-actions g7-mission-tools');
      const typeLabel=el(row,'label','Тип диаграма','g7-field g7-select-field'),type=el(typeLabel,'select');type.setAttribute('aria-label','Тип диаграма');
      type.append(new Option('Избери тип',''),new Option('Стълбова','bar'),new Option('Линейна','line'),new Option('Кръгова','pie'));
      const title=field(row,'Заглавие на диаграмата');title.setAttribute('aria-label','Заглавие на диаграмата');title.parentElement.style.maxWidth='20rem';
      const scaleLabel=el(row,'label','Скала до','g7-field g7-select-field');const scale=el(scaleLabel,'select');scale.setAttribute('aria-label','Скала до');for(const n of [10,20,40,50,100])scale.append(new Option(String(n),String(n)));scale.value='20';
      const cb=(label,checked)=>{const l=el(row,'label',label,'g7-field');const x=el(l,'input');x.type='checkbox';x.setAttribute('aria-label',label);x.checked=checked;return x;};
      const legend=cb('Легенда',true),labels=cb('Означения',false);
      chartTabs=el(settings,'div','','lab-actions');const dataTab=button(chartTabs,'Лист Данни',()=>switchSheet('data'));const graphTab=button(chartTabs,'Лист Диаграма',()=>switchSheet('chart'));
      chartPanel=el(host,'section');chartPanel.hidden=true;canvas=el(chartPanel,'canvas');canvas.width=680;canvas.height=390;canvas.className='g7-canvas';canvas.setAttribute('role','img');canvas.setAttribute('aria-label','Диаграма на избраните данни');chartSummary=el(chartPanel,'p');chartSummary.setAttribute('role','status');
      if(typeof ResizeObserver!=='undefined'){const resize=new ResizeObserver(()=>{if(!chartPanel.isConnected){resize.disconnect();return;}if(!chartPanel.hidden&&model.chart&&Math.max(300,Math.min(680,Math.floor(chartPanel.clientWidth||680)))!==canvas.width)renderChart();});resize.observe(chartPanel);}
      function switchSheet(to){
        if(to==='chart'&&!model.chart?.sheet){status.textContent='Първо копирай диаграмата в отделен лист.';return;}
        chartView=to;scroll.hidden=to==='chart';chartPanel.hidden=!model.chart;dataTab.setAttribute('aria-pressed',String(to==='data'));graphTab.setAttribute('aria-pressed',String(to==='chart'));
        if(to==='chart'){model.actions.push('chart-view');persist();renderChart();}
      }
      function restoreFields(){const c=model.chart;type.value=c?.type||'';title.value=c?.title||'';scale.value=String(c?.max||20);legend.checked=c?.legend??true;labels.checked=c?.labels??false;scale.disabled=type.value==='pie';}
      restoreFields();type.onchange=()=>{scale.disabled=type.value==='pie';};
      button(row,'Създай / обнови диаграмата',()=>{
        const c={type:type.value,range:canonical(selection.value),title:title.value.trim(),legend:legend.checked,labels:labels.checked,max:type.value==='pie'?20:Number(scale.value),sheet:false};
        const d=chartData(c);if(!c.type||!c.title||!d||(c.type==='pie'&&(d.series.length!==1||!d.series[0].some(v=>v>0)))){status.textContent='Избери тип, въведи заглавие и избери валиден диапазон с категории и числа.';return;}
        if(c.type!=='pie'&&Math.max(...d.series.flat())>c.max){status.textContent='Увеличи скалата, за да се виждат всички стойности.';return;}
        model.chart=c;model.actions.push('chart-create');persist();switchSheet('data');renderChart();status.textContent='Диаграмата е създадена от '+c.range+'.';
      });
      button(row,'Копирай в отделен лист',()=>{
        if(!model.chart){status.textContent='Първо създай диаграма.';return;}
        model.chart.sheet=true;model.actions.push('chart-sheet');persist();switchSheet('data');status.textContent='Създаден е лист Диаграма. Отвори го от бутона.';
      });
      if(model.chart){switchSheet(model.chart.sheet?'chart':'data');renderChart();}else switchSheet('data');
      // След възстановяване на задачата полетата и листът също се нулират.
      chartReset=()=>{restoreFields();switchSheet('data');chartPanel.hidden=true;};
    }

    function equivalent(actual,wanted){
      if(wanted.startsWith('='))return canonical(actual)===canonical(wanted);
      if(wanted.trim()!==''&&Number.isFinite(numeric(wanted)))return actual.trim()!==''&&numeric(actual)===numeric(wanted);
      return clean(actual)===clean(wanted);
    }
    function validate(){
      const t=spec.expected;
      for(let r=0;r<t.rows.length;r++)for(let c=0;c<t.rows[r].length;c++)if(!equivalent(model.rows[r][c],t.rows[r][c]))return 'Провери клетка '+addr(r,c)+'. '+(t.rows[r][c].startsWith('=')?'Трябва да съдържа правилна формула, а не само число.':'Сравни с модела.');
      for(const [range,prop,v] of t.styles||[])if(area(range).some(a=>model.styles[a]?.[prop]!==v))return 'Провери форматирането на '+range+'.';
      if(t.merged&&JSON.stringify(model.merged)!==JSON.stringify(t.merged))return 'Провери обединяването на клетките.';
      for(const [n,a] of Object.entries(t.names||{}))if(model.names[n]!==a)return 'Провери името и областта.';
      for(const [a,n] of Object.entries(t.values||{}))if(!Number.isFinite(value(a))||Math.abs(value(a)-n)>1e-8)return 'Провери резултата в '+a+'.';
      if(t.chart){
        const c=model.chart;if(!c)return 'Създай диаграма.';
        for(const [prop,v] of Object.entries(t.chart)){
          if(prop==='title'?clean(c[prop])!==clean(v):c[prop]!==v)return 'Провери '+({type:'типа на диаграмата',range:'диапазона на данните',title:'заглавието',legend:'легендата',max:'скалата',labels:'означенията',sheet:'отделния лист'}[prop]||prop)+'.';
        }
        if(!chartData(c))return 'Провери числата в диапазона.';
      }
      if((t.actions||[]).some(a=>!model.actions.includes(a)))return 'Използвай посочените команди, не само редакция на стойности.';
      return '';
    }
    host.append(actions,feedback);
    button(actions,'Възстанови задачата',()=>{if(!locked&&confirm('Да възстановим ли началната таблица?')){model=initial();clipboard=null;selection.value='A1';findMatches=[];matchIndex=0;searchState=null;chartReset();persist();feedback.textContent='';draw();}});
    button(actions,'Провери задачата',()=>{if(locked)return;const error=validate();feedback.textContent=error||'Вярно решение. Можеш да продължиш!';if(error)return;locked=true;host.querySelectorAll('button,input,textarea,select').forEach(x=>x.disabled=true);complete();});
    el(host,'small','Учебен симулатор за посочените операции. Не е пълна електронна таблица.');
    draw();
  }

  // Оригиналните Python задачи имат отделни прогноза, свободно изпълнение и
  // проверка на един и същ ученически код с няколко независими набора от входове.
  function pythonDrawing(host){
    const panel=el(host,'section');
    el(panel,'h4','Чертожник · изход от Python');
    el(panel,'p','F число = линия напред; L число = завой наляво; R число = завой надясно.','game-help');
    const canvas=el(panel,'canvas');canvas.width=640;canvas.height=360;
    canvas.style.cssText='display:block;width:100%;max-width:640px;height:auto;background:#fff;border-radius:12px;border:1px solid #aeb8c9';
    canvas.setAttribute('aria-label','Чертеж по изпълнения Python код');canvas.setAttribute('role','img');
    const status=el(panel,'p','Изпълни кода, за да видиш чертежа.');status.setAttribute('aria-live','polite');status.className='g7-drawing-status';
    const ctx=canvas.getContext('2d');
    function clear(){ctx.fillStyle='#fff';ctx.fillRect(0,0,canvas.width,canvas.height);status.textContent='Изпълни кода, за да видиш чертежа.';}
    function render(output,error){
      clear();if(error){status.textContent='Поправи грешката в Python, за да се начертае фигурата.';return;}
      let x=0,y=0,angle=0;const points=[[0,0]];
      const lines=String(output??'').trim().split(/\r?\n/);
      if(lines.length>250){status.textContent='Твърде много команди (до 250).';return;}
      for(const line of lines){
        const m=line.trim().match(/^([FLR])\s+(-?(?:\d+(?:\.\d*)?|\.\d+))$/);
        if(!m||!Number.isFinite(+m[2])||Math.abs(+m[2])>100000){status.textContent='Невалидна команда: '+line.slice(0,60)+'. Изведи F, L или R и число на всеки ред.';return;}
        const n=+m[2];if(m[1]==='F'){x+=n*Math.cos(angle*Math.PI/180);y+=n*Math.sin(angle*Math.PI/180);points.push([x,y]);}
        else angle=(angle+(m[1]==='L'?n:-n))%360;
      }
      if(points.length===1){status.textContent='Няма начертани отсечки.';return;}
      const xs=points.map(p=>p[0]),ys=points.map(p=>p[1]),minX=Math.min(...xs),maxX=Math.max(...xs),minY=Math.min(...ys),maxY=Math.max(...ys);
      const w=canvas.width,h=canvas.height,scale=Math.min((w-74)/Math.max(maxX-minX,1),(h-74)/Math.max(maxY-minY,1));
      const X=v=>w/2+(v-(minX+maxX)/2)*scale,Y=v=>h/2-(v-(minY+maxY)/2)*scale;
      ctx.strokeStyle='#e3eaf3';ctx.lineWidth=1;
      for(let i=20;i<w;i+=20){ctx.beginPath();ctx.moveTo(i,0);ctx.lineTo(i,h);ctx.stroke();}
      for(let i=20;i<h;i+=20){ctx.beginPath();ctx.moveTo(0,i);ctx.lineTo(w,i);ctx.stroke();}
      ctx.strokeStyle='#20539d';ctx.lineWidth=4;ctx.lineJoin='round';ctx.lineCap='round';ctx.beginPath();points.forEach(([a,b],i)=>i?ctx.lineTo(X(a),Y(b)):ctx.moveTo(X(a),Y(b)));ctx.stroke();
      ctx.fillStyle='#17834b';ctx.beginPath();ctx.arc(X(0),Y(0),7,0,Math.PI*2);ctx.fill();
      ctx.strokeStyle='#a32b35';ctx.lineWidth=3;ctx.beginPath();ctx.arc(X(x),Y(y),10,0,Math.PI*2);ctx.stroke();
      ctx.fillStyle='#26354c';ctx.font='14px sans-serif';ctx.fillText('● начало    ○ край',12,20);
      const closed=Math.hypot(x,y)<1e-6,segments=points.length-1;
      status.textContent='Отсечки: '+segments+' · '+(closed?'Затворен чертеж':'Отворен чертеж')+' · Размер: '+(maxX-minX).toFixed(1)+' × '+(maxY-minY).toFixed(1)+' единици.';
    }
    clear();return {clear,render};
  }
  function pythonMissionLab(host,id,stage,spec,complete){
    const key=missionStorageKey(id,'python-lab',stage),predict=spec.kind==='predict';
    const sample=spec.sample;
    const saved=retrieve(key,{});
    let locked=false,active=null;
    const chapter=el(host,'p',spec.task);
    el(host,'p',predict?'Първо прочети кода и запиши своята прогноза.':'Можеш да изпълняваш кода колкото пъти е нужно. За да продължиш, решението трябва да премине всички автоматични тестове.','game-help');
    const code=field(host,'Код на Python',predict?spec.code:saved.code??spec.code,true);
    code.classList.add('g7-code');code.spellcheck=false;code.readOnly=predict;code.setAttribute('aria-label','Код на Python');
    code.rows=Math.max(7,Math.min(14,spec.code.split('\n').length+2));
    const input=field(host,'Входни данни (по една стойност на ред)',predict?sample.input:saved.input??sample.input,true);
    input.setAttribute('aria-label','Входни данни (по една стойност на ред)');input.rows=Math.max(2,sample.input.split('\n').length);input.readOnly=predict;
    el(input.parentElement,'small',sample.input===''?'За този пример не се въвеждат данни.':'За всяко input() използвай нов ред. Реалните числа се записват с точка.');
    let prediction=null;
    if(predict){
      prediction=field(host,'Моята прогноза (точен изход, по един ред)',saved.prediction??'',true);
      prediction.rows=Math.max(3,sample.output.split('\n').length);prediction.setAttribute('aria-label','Моята прогноза (точен изход, по един ред)');
    }else{
      const example=el(host,'details');el(example,'summary','Примерен вход и очакван изход');
      el(example,'strong','Вход');el(example,'pre',sample.input||'(без вход)','g7-output');
      el(example,'strong','Изход');el(example,'pre',sample.output,'g7-output');
    }
    function persist(){save(key,{code:code.value,input:input.value,prediction:prediction?.value??''});}
    for(const f of [code,input,prediction].filter(Boolean))f.oninput=persist;
    const actions=el(host,'div','','lab-actions');
    const feedback=el(host,'p');feedback.setAttribute('role','status');feedback.setAttribute('aria-live','polite');feedback.className='g7-lab-status';
    const output=el(host,'pre','','g7-output');output.setAttribute('aria-label','Изход от програмата');
    const drawing=spec.drawing?pythonDrawing(host):null;
    const testReport=el(host,'section','','g7-python-tests');
    const normalize=s=>String(s??'').replace(/\r\n?/g,'\n').split('\n').map(x=>x.trimEnd()).join('\n').trimEnd();
    const matches=(a,b)=>normalize(a)===normalize(b);
    const stop=button(actions,'Спри изпълнението',()=>active?.('Изпълнението е спряно.'));
    let run=null,verify=null,reset=null;stop.disabled=true;
    function setBusy(busy){
      stop.disabled=!busy;
      for(const x of [run,verify,reset,code,input,prediction].filter(Boolean))x.disabled=busy||locked;
      if(locked)stop.disabled=true;
    }
    function pass(message){
      locked=true;setBusy(false);feedback.textContent=message;
      complete();
    }
    function execute(inputs,onResults){
      if(active||locked)return;
      output.textContent='';testReport.replaceChildren();drawing?.clear();feedback.textContent='Зареждане на Python и изпълнение…';setBusy(true);
      let worker;
      try{worker=new Worker(new URL('grade7-python-worker.js?v=20261221-multi',document.baseURI));}
      catch(e){setBusy(false);feedback.textContent='Python средата не се стартира. Опитай отново.';return;}
      let finished=false;let watchdog;
      const finish=(message,results)=>{
        if(finished)return;finished=true;clearTimeout(watchdog);worker.terminate();active=null;
        if(!host.isConnected)return;
        setBusy(false);
        if(message){feedback.textContent=message;return;}
        onResults(results);
      };
      active=message=>finish(message);
      watchdog=setTimeout(()=>finish('Изпълнението отне твърде много време. Провери кода си и връзката с интернет.'),30000);
      worker.onerror=()=>finish('Python средата не се зареди. Провери интернет връзката и опитай отново.');
      worker.onmessage=({data})=>{
        if(!Array.isArray(data.results)||data.results.length!==inputs.length){finish('Неочакван резултат от Python. Опитай отново.');return;}
        finish('',data.results);
      };
      worker.postMessage({code:code.value,inputs});
    }
    if(predict){
      verify=button(actions,'Провери прогнозата',()=>{
        if(!prediction.value.trim()){feedback.textContent='Първо запиши своята прогноза.';prediction.focus();return;}
        execute([sample.input],results=>{
          const result=results[0];output.textContent=result.output||'(няма изход)';drawing?.render(result.output,result.error);
          if(result.error||!matches(result.output,sample.output)){feedback.textContent='Учебният пример не се изпълни правилно. Опитай отново.';if(result.error)output.textContent+='\n'+result.error;return;}
          if(matches(prediction.value,result.output))pass('Вярна прогноза! Кодът изведе точно предвидения резултат.');
          else feedback.textContent='Прогнозата се различава. Проследи редовете, сравни с изхода и поправи прогнозата си.';
        });
      });
      reset=button(actions,'Изчисти прогнозата',()=>{prediction.value='';persist();feedback.textContent='';output.textContent='';drawing?.clear();});
    }else{
      run=button(actions,'Изпълни примера',()=>execute([input.value],results=>{
        const res=results[0];output.textContent=(res.output||'(няма изход)')+(res.error?'\n'+res.error:'');drawing?.render(res.output,res.error);
        feedback.textContent=res.error?'Има грешка в кода. Прочети съобщението, поправи и опитай отново.':'Изпълнението приключи. Сравни резултата с условието. За напредък натисни „Провери с различни входове“.';
      }));
      verify=button(actions,'Провери с различни входове',()=>{
        if(!code.value.trim()){feedback.textContent='Напиши програма, преди да я провериш.';code.focus();return;}
        execute(spec.tests.map(x=>x.input),results=>{
          let ok=0;
          el(testReport,'h4','Автоматични тестове');
          const list=el(testReport,'ol');
          results.forEach((res,i)=>{
            const t=spec.tests[i];const correct=!res.error&&matches(res.output,t.output);if(correct)ok++;
            const li=el(list,'li');el(li,'strong',(correct?'✓ Вярно':'✗ Опитай отново')+' · тест '+(i+1));
            const details=el(li,'details');el(details,'summary','Вход и резултат');details.open=!correct;
            el(details,'p','Вход');el(details,'pre',t.input||'(без вход)','g7-output');
            el(details,'p','Очакван изход');el(details,'pre',t.output,'g7-output');
            el(details,'p','Твоят изход');el(details,'pre',(res.output||'(няма изход)')+(res.error?'\n'+res.error:''),'g7-output');
          });
          output.textContent=results[0].output||'(няма изход)';drawing?.render(results[0].output,results[0].error);
          if(ok===results.length){if(spec.projectOutput)save(missionStorageKey(id,'project-output',stage),{input:spec.tests[0].input,output:normalize(results[0].output)});pass('Всички '+ok+' от '+results.length+' теста са верни. Можеш да продължиш!');}
          else feedback.textContent='Верни тестове: '+ok+' от '+results.length+'. Прегледай входа и очаквания изход на грешния тест. Поправи кода и опитай отново.';
        });
      });
      reset=button(actions,'Възстанови началния код',()=>{code.value=spec.code;input.value=sample.input;persist();feedback.textContent='Началният код е възстановен.';output.textContent='';testReport.replaceChildren();drawing?.clear();});
    }
    setBusy(false);
  }

  // Проектна лаборатория: работни табла, локална търсачка, пренос на реален
  // Python изход и редактор/репетиция на представяне.
  function projectMissionLab(host,id,stage,spec,complete){
    const key=missionStorageKey(id,'project-lab',stage),state=retrieve(key,{});
    const persist=()=>save(key,state);let locked=false;
    const panel=el(host,'div','','g7-project-panel');el(panel,'p',spec.task,'g7-project-task');
    const content=el(panel,'div');const actions=el(panel,'div','','lab-actions');
    const feedback=el(panel,'p','','g7-lab-status');feedback.setAttribute('role','status');
    const fail=msg=>{feedback.textContent=msg;};
    const pass=()=>{locked=true;persist();feedback.textContent='Готово! Работният артефакт отговаря на заданието.';panel.querySelectorAll('button,input,select,textarea').forEach(e=>e.disabled=true);complete();};
    const choice=(parent,label,options,value,index)=>{
      const s=el(parent,'select');s.setAttribute('aria-label',label);
      s.append(new Option('— Избери —',''));
      const a=[...options], n=a.length,shift=(index+1)%n;
      for(const v of [...a.slice(shift),...a.slice(0,shift)])s.append(new Option(v,v));
      s.value=value||'';return s;
    };
    let validate=()=>null;
    if(spec.kind==='matrix'){
      state.values||={};
      const scroll=el(content,'div','','g7-project-scroll'),table=el(scroll,'table');table.setAttribute('aria-label','Работно табло');
      const head=el(table,'thead'),hr=el(head,'tr');spec.columns.forEach(c=>el(hr,'th',c));
      const body=el(table,'tbody');
      spec.rows.forEach((row,r)=>{
        const tr=el(body,'tr');const th=el(tr,'th',row[0]);th.scope='row';
        row.slice(1).forEach((cell,j)=>{
          const td=el(tr,'td');td.dataset.label=spec.columns[j+1];if(!cell){td.textContent='—';return;}
          const coord=r+'/'+j,label=row[0]+' · '+spec.columns[j+1];let f;
          if(cell.choices)f=choice(td,label,cell.choices,state.values[coord],r+j);
          else{f=el(td,'input');f.setAttribute('aria-label',label);f.type=cell.number?'number':'text';if(cell.number){f.min=cell.min;f.max=cell.max;f.step='1';}f.value=state.values[coord]??'';}
          f.dataset.projectCell=coord;f.addEventListener('input',()=>{state.values[coord]=f.value;persist();feedback.textContent='';});
        });
      });
      validate=()=>{
        for(let r=0;r<spec.rows.length;r++)for(let j=0;j<spec.rows[r].length-1;j++){
          const cell=spec.rows[r][j+1],v=state.values[r+'/'+j]??'';if(!cell)continue;
          if(!v.trim()||(cell.number?(!Number.isInteger(Number(v))||Number(v)!==Number(cell.answer)):clean(v)!==clean(cell.answer))){
            content.querySelector('[data-project-cell="'+r+'/'+j+'"]')?.focus();return 'Провери „'+spec.rows[r][0]+'“ / '+spec.columns[j+1]+'.';
          }
        }return null;
      };
    }else if(spec.kind==='order'){
      state.order||=[...spec.items].reverse();const list=el(content,'ol','','g7-project-order');
      const draw=()=>{list.replaceChildren();state.order.forEach((item,i)=>{
        const li=el(list,'li');el(li,'span',item);const buttons=el(li,'div','','lab-actions');
        const move=d=>{[state.order[i],state.order[i+d]]=[state.order[i+d],state.order[i]];persist();draw();feedback.textContent='';};
        const up=button(buttons,'↑',()=>move(-1));up.setAttribute('aria-label','Нагоре: '+item);up.disabled=i===0||locked;
        const down=button(buttons,'↓',()=>move(1));down.setAttribute('aria-label','Надолу: '+item);down.disabled=i===state.order.length-1||locked;
      });};draw();validate=()=>state.order.every((x,i)=>x===spec.items[i])?null:'Подреди фазите според зависимостите. Първо е целта, а накрая представянето.';
    }else if(spec.kind==='search'||spec.kind==='sources'){
      state.selected||=[];state.decisions||={};
      el(content,'p','Учебна симулация: картите са измислени, не са действителни интернет източници.','game-help');
      let query,results;
      if(spec.kind==='search'){
        const bar=el(content,'div','','lab-actions');query=field(bar,'Ключови думи',state.query||'');query.setAttribute('aria-label','Ключови думи');
        button(bar,'Търси в архива',()=>{state.query=query.value;state.searched=true;persist();draw();});
        query.addEventListener('keydown',e=>{if(e.key==='Enter'){state.query=query.value;state.searched=true;persist();draw();}});
      }
      results=el(content,'div','','g7-source-grid');
      function draw(){
        results.replaceChildren();
        const words=clean(state.query||'').split(' ').filter(Boolean);
        if(spec.kind==='search'&&(!state.searched||!words.length)){el(results,'p','Въведи ключова дума и натисни Търси.');return;}
        const records=spec.kind==='search'?spec.cards.filter(c=>words.every(w=>clean(c.tags+' '+c.title+' '+c.desc).includes(w))):spec.cards;
        el(results,'p','Резултати: '+records.length);
        records.forEach((c,i)=>{
          const article=el(results,'article','','g7-source-card');article.dataset.source=c.id;
          el(article,'h4',c.title);el(article,'p',c.author+' · '+c.date,'game-help');el(article,'p',c.desc);el(article,'p','Права: '+c.license);el(article,'small','Архив ID: '+c.id);
          if(spec.kind==='search'){
            const l=el(article,'label',' Избирам за измервания');const f=el(l,'input');f.type='checkbox';f.checked=state.selected.includes(c.id);f.setAttribute('aria-label','Избери '+c.title);
            f.onchange=()=>{state.selected=f.checked?[...new Set([...state.selected,c.id])]:state.selected.filter(x=>x!==c.id);persist();feedback.textContent='';};
          }else{
            const f=choice(article,'Действие за '+c.title,['Използвай','Използвай с цитат','Не използвай','Поискай разрешение или замени'],state.decisions[c.id],i);f.dataset.projectSource=c.id;
            f.onchange=()=>{state.decisions[c.id]=f.value;persist();feedback.textContent='';};
          }
        });
        if(!records.length)el(results,'p','Няма съвпадения. Пробвай по-кратка ключова дума.');
      }
      draw();
      validate=()=>{
        if(spec.kind==='search'){
          if(!state.searched||!clean(state.query||'').includes(clean(spec.query)))return 'Първо потърси указаната ключова дума.';
          return state.selected.length===spec.expected.length&&spec.expected.every(x=>state.selected.includes(x))?null:'Селекцията трябва да съдържа точно двата ресурса с измервания и метод.';
        }
        const bad=spec.cards.find(c=>state.decisions[c.id]!==c.action);return bad?'Прегледай „'+bad.title+'“: относим ли е и разрешено ли е използването?':null;
      };
    }else if(spec.kind==='transfer'){
      const source=retrieve(missionStorageKey(id,'project-output',spec.from),null);
      el(content,'h4','Изход от програмата');const pre=el(content,'pre',source?.output??'Няма записан успешен тест. Върни се чрез рестарт и изпълни предходните етапи.','g7-output');pre.setAttribute('aria-label','Изход за пренасяне');
      if(source)el(content,'p','Вход на теста: '+source.input.replace(/\n/g,' · '),'game-help');
      let clipboard=null;
      const copy=button(content,'Копирай обекта',()=>{clipboard=source?.output??null;feedback.textContent=clipboard?'Обектът е в учебния клипборд.':'Няма готов изход.';});copy.disabled=!source;
      const report=el(content,'article','','g7-source-card');el(report,'h4','Документ: отчет');
      const title=field(report,'Заглавие на отчета',state.heading||'');title.dataset.projectTransfer='heading';
      const target=field(report,'Вмъкнат резултат',state.output||'',true);target.readOnly=true;
      button(report,'Вмъкни в отчета',()=>{if(clipboard===null){fail('Първо копирай изхода.');return;}state.output=clipboard;target.value=clipboard;persist();});
      const c=choice(report,'Извод',spec.options,state.conclusion,1);c.dataset.projectTransfer='conclusion';
      title.oninput=()=>{state.heading=title.value;persist();};c.onchange=()=>{state.conclusion=c.value;persist();};
      validate=()=>!source||state.output!==source.output?'Копирай и вмъкни действителния Python изход.':clean(state.heading)!==clean(spec.heading)?'Провери заглавието на отчета.':state.conclusion!==spec.conclusion?'Изводът не съвпада с числата.':null;
      el(report,'p','Заглавието по задание: '+spec.heading,'game-help');
    }else if(spec.kind==='slides'||spec.kind==='rehearse'){
      const isEditor=spec.kind==='slides',data=isEditor?spec.slides:retrieve(missionStorageKey(id,'project-lab',spec.from),{}).slides;
      state.slides||=isEditor?spec.slides.map(()=>({title:'',body:'',object:''})):data||[];
      let current=0;state.visited||=[];
      const tabs=el(content,'div','','lab-actions'),editor=el(content,'div'),screen=el(content,'div','','g7-project-slide');screen.setAttribute('aria-label','Преглед на слайда');
      const pageText=el(content,'p','','game-help'),nav=el(content,'div','','lab-actions');
      const render=()=>{
        screen.replaceChildren();const slide=state.slides[current]||{};
        el(screen,'h3',slide.title||'Без заглавие');el(screen,'p',slide.body||'Добави съдържание.');
        if(slide.object==='Диаграма'){
          const graph=el(screen,'div','','g7-project-bars');[4,6,5].forEach((n,i)=>{const row=el(graph,'div');el(row,'span','Ден '+(i+1));const bar=el(row,'i',n+' л');bar.style.width=(n/6*70)+'%';});
        }else if(slide.object==='Схема'){el(screen,'p','Измервания → Python → Отчет','g7-project-object');}
        else if(slide.object==='Таблица'){const t=el(screen,'table');[['Тест','Очаквано','Получено'],['Сбор','15 л','15 л'],['Остатък','5 л','5 л']].forEach(row=>{const tr=el(t,'tr');row.forEach(x=>el(tr,'td',x));});}
        else if(slide.object==='Заглавен слайд')el(screen,'p','Вода за градината','g7-project-object');
        pageText.textContent='Слайд '+(current+1)+' / '+state.slides.length+(isEditor?'':' · Прегледани: '+state.visited.length);
        if(!isEditor&&!state.visited.includes(current)){state.visited.push(current);persist();pageText.textContent='Слайд '+(current+1)+' / '+state.slides.length+' · Прегледани: '+state.visited.length;}
        tabs.querySelectorAll('button').forEach((b,i)=>b.setAttribute('aria-pressed',String(i===current)));
      };
      function selectSlide(i){current=i;editor.replaceChildren();if(isEditor){
        const slide=state.slides[current];
        [['title','Заглавие'],['body','Послание'],['object','Обект']].forEach(([prop,label],j)=>{
          const row=el(editor,'label',label,'g7-field');const values=[...new Set(spec.slides.map(s=>s[prop]))];
          const f=choice(row,label+' на слайд',values,slide[prop],i+j);f.dataset.projectSlide=prop;
          f.onchange=()=>{slide[prop]=f.value;persist();render();};
        });
      }render();}
      if(!state.slides.length){el(content,'p','Липсва готова презентация.');validate=()=> 'Няма презентация за репетиция.';}
      else{
        state.slides.forEach((_,i)=>button(tabs,'Слайд '+(i+1),()=>selectSlide(i)));
        button(nav,'Предишен слайд',()=>selectSlide(Math.max(0,current-1)));
        button(nav,'Следващ слайд',()=>selectSlide(Math.min(state.slides.length-1,current+1)));
        selectSlide(0);
        if(isEditor)validate=()=>{const bad=spec.slides.findIndex((s,i)=>Object.keys(s).some(k=>state.slides[i][k]!==s[k]));if(bad>=0){selectSlide(bad);return 'Провери съдържанието и обекта на слайд '+(bad+1)+'.';}return null;};
        else{
          const answer=field(content,spec.prompt,state.answer||'');answer.type='number';answer.dataset.projectRehearse='answer';answer.oninput=()=>{state.answer=answer.value;persist();};
          validate=()=>state.visited.length!==state.slides.length?'Прегледай всеки слайд.':state.answer!==spec.answer?'Свери изходните стойности.':null;
        }
      }
    }
    button(actions,'Провери артефакта',()=>{if(locked)return;const bad=validate();if(bad)fail(bad);else pass();});
  }

  // Оригинално учебно видео студио: действителен canvas монтаж, времева линия,
  // синтезиран звук, профил за компресия и локален MediaRecorder експорт.
  function videoMissionLab(host,id,stage,spec,complete){
    const key=missionStorageKey(id,'video-lab',stage),state=retrieve(key,{});
    const from=spec.from===undefined?null:retrieve(missionStorageKey(id,'video-lab',spec.from),null);
    const clone=x=>JSON.parse(JSON.stringify(x));
    if(!state.model&&(spec.seed||from?.model))state.model=clone(spec.seed||from.model);
    const model=state.model;
    const persist=()=>save(key,state);let locked=false,busy=false;
    const panel=el(host,'section','','g7-video-panel');el(panel,'p',spec.task,'g7-project-task');
    const body=el(panel,'div'),actions=el(panel,'div','','lab-actions'),feedback=el(panel,'p','','g7-lab-status');feedback.setAttribute('role','status');
    const fail=msg=>{feedback.textContent=msg;};
    const lock=()=>{locked=true;persist();feedback.textContent='Готово! Клипът или профилът отговаря на заданието.';panel.querySelectorAll('button,input,select,textarea').forEach(x=>x.disabled=true);complete();};
    const library=spec.library||[],names=new Map(library),assets=new Map();
    const length=c=>Number(c.end)-Number(c.start);
    const duration=()=>model?.clips.reduce((n,c)=>n+Math.max(0,length(c)),0)||0;
    const root='materials/7/textbook/';
    for(const [file] of library)if(file!=='motion'){
      const im=new Image();im.src=root+file;assets.set(file,im);im.onload=()=>{if(host.isConnected&&!busy&&drawPreview)drawPreview();};
    }
    const namesOr=asset=>names.get(asset)||asset;
    let drawPreview=null;
    const matching=(actual,target)=>Object.keys(target||{}).every(k=>actual?.[k]===target[k]);
    function modelError(target){
      if(!model||!model.clips.length)return 'Добави клипове във времевата линия.';
      const invalid=model.clips.findIndex(c=>!Number.isInteger(c.start)||!Number.isInteger(c.end)||c.start<0||c.end>8||c.end<=c.start);
      if(invalid>=0)return 'Клип '+(invalid+1)+': началото трябва да е преди края (0–8 s).';
      if(target?.clips){
        if(target.clips.length!==model.clips.length)return 'Провери броя и реда на клиповете.';
        for(let i=0;i<target.clips.length;i++)if(!matching(model.clips[i],target.clips[i]))return 'Провери настройките на клип '+(i+1)+' („'+namesOr(model.clips[i].asset)+'“).';
      }
      if(target?.audio&&!matching(model.audio,target.audio))return 'Провери звуковата пътека, сила и плавно начало/край.';
      return null;
    }
    function select(parent,label,options,value,change){
      const row=el(parent,'label',label,'g7-field'),s=el(row,'select');s.setAttribute('aria-label',label);
      for(const [v,t] of options)s.append(new Option(t,v));s.value=value;s.onchange=()=>change(s.value);return s;
    }
    function number(parent,label,value,min,max,change){
      const f=field(parent,label,String(value));f.type='number';f.min=min;f.max=max;f.step='1';f.setAttribute('aria-label',label);
      f.oninput=()=>change(f.value===''?NaN:Number(f.value));return f;
    }
    function canvas(parent,w=640,h=360){
      const c=el(parent,'canvas');c.width=w;c.height=h;c.className='g7-preview-canvas';c.setAttribute('aria-label','Видео преглед');c.setAttribute('role','img');return c;
    }
    function paint(c,second,forceIndex=null){
      const ctx=c.getContext('2d'),w=c.width,h=c.height;
      ctx.filter='none';ctx.globalAlpha=1;ctx.fillStyle='#141e31';ctx.fillRect(0,0,w,h);
      if(!model?.clips.length){ctx.fillStyle='#d5dfef';ctx.font=(w/30)+'px sans-serif';ctx.textAlign='center';ctx.fillText('Добави клип във времевата линия',w/2,h/2);ctx.textAlign='start';return;}
      let cursor=0,i=0;
      if(forceIndex!==null){i=forceIndex;cursor=model.clips.slice(0,i).reduce((a,c)=>a+Math.max(0,length(c)),0);}
      else{for(i=0;i<model.clips.length-1;i++){const d=Math.max(0,length(model.clips[i]));if(second<cursor+d)break;cursor+=d;}}
      const cl=model.clips[i],local=Math.max(0,second-cursor),t=cl.start+local;
      ctx.save();
      if(cl.effect==='bright')ctx.filter='brightness(1.3)';
      if(cl.effect==='gray')ctx.filter='grayscale(1)';
      if(cl.transition==='fade')ctx.globalAlpha=Math.min(1,local/.45);
      const im=assets.get(cl.asset);
      if(cl.asset==='motion'){
        ctx.fillStyle='#d8edf8';ctx.fillRect(0,0,w,h);
        ctx.fillStyle='#577c90';ctx.beginPath();ctx.moveTo(0,h*.72);ctx.lineTo(w*.22,h*.19);ctx.lineTo(w*.43,h*.62);ctx.lineTo(w*.68,h*.1);ctx.lineTo(w,h*.72);ctx.closePath();ctx.fill();
        ctx.fillStyle='#e2f0f3';ctx.beginPath();ctx.moveTo(w*.16,h*.35);ctx.lineTo(w*.22,h*.19);ctx.lineTo(w*.31,h*.40);ctx.closePath();ctx.fill();ctx.beginPath();ctx.moveTo(w*.58,h*.29);ctx.lineTo(w*.68,h*.1);ctx.lineTo(w*.78,h*.29);ctx.closePath();ctx.fill();
        ctx.fillStyle='#8ebb86';ctx.fillRect(0,h*.72,w,h*.28);ctx.strokeStyle='#c98540';ctx.lineWidth=w*.008;ctx.beginPath();ctx.moveTo(w*.1,h*.83);ctx.lineTo(w*.9,h*.83);ctx.stroke();
        const x=w*(.12+.76*((t%4)/4));ctx.fillStyle='#b23f2a';ctx.beginPath();ctx.arc(x,h*.83,w*.023,0,Math.PI*2);ctx.fill();
        ctx.fillStyle='#18354a';ctx.font='bold '+(w*.031)+'px sans-serif';ctx.fillText('Учебна карта · маршрут',w*.04,h*.12);
      }else if(im?.complete&&im.naturalWidth){
        const scale=Math.min(w/im.naturalWidth,h/im.naturalHeight),iw=im.naturalWidth*scale,ih=im.naturalHeight*scale;ctx.drawImage(im,(w-iw)/2,(h-ih)/2,iw,ih);
      }else{ctx.fillStyle='#9fb0c3';ctx.font=(w/30)+'px sans-serif';ctx.fillText('Зареждане на '+namesOr(cl.asset),w*.05,h*.5);}
      ctx.restore();
      if(cl.caption){ctx.fillStyle='rgba(0,0,0,.72)';ctx.fillRect(0,h*.79,w,h*.21);ctx.fillStyle='#fff';ctx.font='bold '+(w*.045)+'px sans-serif';ctx.textAlign='center';ctx.textBaseline='middle';ctx.fillText(cl.caption,w/2,h*.895,w*.93);ctx.textAlign='start';ctx.textBaseline='alphabetic';}
    }
    async function prepareAssets(){
      const required=[...new Set(model.clips.map(c=>c.asset))].filter(a=>a!=='motion');
      await Promise.all(required.map(async a=>{const im=assets.get(a);if(!im)throw Error('Липсва ресурс '+a);await im.decode();}));
    }
    // Оригинални сигнали в аудио пътека, същите при преглед и експорт.
    function scheduleSound(ac,dest){
      if(!model.audio||model.audio.track==='none'||model.audio.volume===0)return;
      const total=duration(),start=ac.currentTime+.035,gain=ac.createGain();gain.connect(dest);
      const v=model.audio.volume/100*.13;
      gain.gain.setValueAtTime(model.audio.fade?0:v,start);
      if(model.audio.fade){gain.gain.linearRampToValueAtTime(v,start+.25);gain.gain.setValueAtTime(v,start+Math.max(.26,total-.35));gain.gain.linearRampToValueAtTime(0,start+total);}
      const tone=(at,frequency,len)=>{const o=ac.createOscillator(),env=ac.createGain();o.type='sine';o.frequency.value=frequency;o.connect(env);env.connect(gain);env.gain.setValueAtTime(0,start+at);env.gain.linearRampToValueAtTime(.8,start+at+.03);env.gain.linearRampToValueAtTime(0,start+at+len);o.start(start+at);o.stop(start+at+len+.01);};
      if(model.audio.track==='signal'){let cursor=0;model.clips.forEach((c,i)=>{tone(cursor,480+i*100,.22);cursor+=length(c);});}
      else{const notes=[261.63,329.63,392,293.66];for(let t=0,j=0;t<total-.1;t+=.7,j++)tone(t,notes[j%notes.length],Math.min(.6,total-t));}
    }
    let validate=()=>null;
    if(spec.kind==='edit'){
      if(!model){fail('Липсва предходен монтаж. Започни мисията отначало.');return;}
      let current=0,playing=false,played=false,ac=null,raf=0,epoch=0;
      const totalText=el(body,'p','','g7-video-time'),screen=canvas(body);
      const controls=el(body,'div','','lab-actions');
      const seek=el(controls,'input');seek.type='range';seek.min=0;seek.step='.1';seek.value=0;seek.setAttribute('aria-label','Позиция във видеото');
      const time=el(controls,'span','0.0 s','game-help');
      const play=button(controls,'Пусни целия клип',async()=>{
        if(playing||locked)return;const bad=modelError();if(bad){fail(bad);return;}
        playing=true;busy=true;played=false;play.disabled=true;feedback.textContent='Зареждане на медията…';
        try{await prepareAssets();if(!host.isConnected)return;
          if(model.audio.track!=='none'){const Audio=window.AudioContext||window.webkitAudioContext;if(!Audio)throw Error('Аудио не се поддържа');ac=new Audio();await ac.resume();scheduleSound(ac,ac.destination);}
          const token=++epoch,start=performance.now();feedback.textContent='Прожекция…';
          const step=now=>{if(token!==epoch||!host.isConnected){finish(false);return;}const t=Math.min(duration(),(now-start)/1000);paint(screen,t);seek.value=t;time.textContent=t.toFixed(1)+' s';if(t>=duration()){played=true;finish(true);}else raf=requestAnimationFrame(step);};raf=requestAnimationFrame(step);
        }catch(e){finish(false);fail('Неуспешен преглед: '+e.message);}
      });
      const stop=button(controls,'Спри',()=>finish(false));stop.disabled=true;
      function finish(ok){if(!playing)return;playing=false;busy=false;++epoch;cancelAnimationFrame(raf);ac?.close().catch(()=>{});ac=null;play.disabled=locked;stop.disabled=true;if(host.isConnected)feedback.textContent=ok?'Прегледът завърши. Провери резултата.':'Прегледът е спрян.';}
      seek.oninput=()=>{if(playing)finish(false);paint(screen,+seek.value);time.textContent=(+seek.value).toFixed(1)+' s';};
      const editor=el(body,'div','','g7-video-editor');
      const ops=spec.ops||[];
      const timeline=el(editor,'div','','g7-timeline'),properties=el(editor,'section','','g7-video-properties');
      el(editor,'p','Звукова пътека','game-help');const trackDisplay=el(editor,'div','','g7-audio-track');
      const changed=()=>{if(playing)finish(false);played=false;persist();feedback.textContent='';};
      const nameMap={none:'Без звук',soft:'Меки тонове',signal:'Сигнали при кадър'};
      function paintTimeline(){
        totalText.textContent='Времева линия · '+model.clips.length+' клипа · '+duration()+' s';seek.max=Math.max(duration(),0.1);seek.value=0;
        timeline.replaceChildren();
        model.clips.forEach((c,i)=>{
          const card=el(timeline,'button');card.type='button';card.className='g7-timeline-clip';card.dataset.videoClip=i;card.setAttribute('aria-label','Клип '+(i+1)+' '+namesOr(c.asset));card.setAttribute('aria-pressed',String(i===current));card.style.flexGrow=String(Math.max(1,length(c)));
          if(c.asset==='motion')el(card,'span','▶','g7-clip-motion');else{const im=el(card,'img');im.src=root+c.asset;im.alt='';}
          el(card,'strong',String(i+1)+'. '+namesOr(c.asset));el(card,'small',c.start+'–'+c.end+' s · '+Math.max(0,length(c))+' s');
          card.onclick=()=>{if(playing)finish(false);current=i;redraw();};
        });
        if(!model.clips.length)el(timeline,'p','Времевата линия е празна. Добави кадър.');
        trackDisplay.textContent=nameMap[model.audio?.track]+' · '+(model.audio?.volume??0)+'%'+(model.audio?.fade?' · плавно начало/край':'');
        properties.replaceChildren();if(!model.clips.length)return;
        current=Math.min(current,model.clips.length-1);const c=model.clips[current];el(properties,'h4','Клип '+(current+1)+' · '+namesOr(c.asset));
        const row=el(properties,'div','','lab-actions');
        if(ops.includes('order')){
          const left=button(row,'← Премести наляво',()=>{[model.clips[current-1],model.clips[current]]=[model.clips[current],model.clips[current-1]];current--;changed();redraw();});left.disabled=current===0;
          const right=button(row,'Премести надясно →',()=>{[model.clips[current+1],model.clips[current]]=[model.clips[current],model.clips[current+1]];current++;changed();redraw();});right.disabled=current===model.clips.length-1;
        }
        if(ops.includes('remove'))button(row,'Премахни избрания клип',()=>{model.clips.splice(current,1);current=Math.max(0,Math.min(current,model.clips.length-1));changed();redraw();});
        if(ops.includes('trim')){
          number(properties,'Начало (s)',c.start,0,7,v=>{c.start=v;changed();refresh();});
          number(properties,'Край (s)',c.end,1,8,v=>{c.end=v;changed();refresh();});
        }
        if(ops.includes('caption')){const f=field(properties,'Надпис',c.caption);f.setAttribute('aria-label','Надпис');f.maxLength=80;f.oninput=()=>{c.caption=f.value;changed();refresh();};}
        if(ops.includes('effect'))select(properties,'Ефект',[['none','Нормален'],['bright','Изсветляване'],['gray','Черно-бял']],c.effect,v=>{c.effect=v;changed();refresh();});
        if(ops.includes('transition'))select(properties,'Преход',[['cut','Без преход'],['fade','Плавно появяване']],c.transition,v=>{c.transition=v;changed();refresh();});
      }
      function refresh(){totalText.textContent='Времева линия · '+model.clips.length+' клипа · '+duration()+' s';seek.max=Math.max(duration()||0,0.1);const card=timeline.querySelector('[data-video-clip="'+current+'"] small');if(card){const c=model.clips[current];card.textContent=c.start+'–'+c.end+' s · '+Math.max(0,length(c))+' s';}drawPreview();}
      function redraw(){paintTimeline();drawPreview();}
      drawPreview=()=>{const t=model.clips.slice(0,current).reduce((a,c)=>a+Math.max(0,length(c)),0);paint(screen,t+.55,current);};
      if(ops.includes('add')){
        const lib=el(body,'section','','g7-video-library');el(lib,'h4','Медийна библиотека');const grid=el(lib,'div','','g7-video-timeline-library');
        library.forEach(([a,label])=>{const card=el(grid,'article');if(a!=='motion'){const im=el(card,'img');im.src=root+a;im.alt=label;}else el(card,'span','▶ Анимация','g7-clip-motion');el(card,'p',label);const add=button(card,'Добави '+label,()=>{if(model.clips.length>=8){fail('До 8 клипа в учебния монтаж.');return;}model.clips.push({asset:a,start:0,end:3,caption:'',effect:'none',transition:'cut'});current=model.clips.length-1;changed();redraw();});add.dataset.addAsset=a;});
      }
      if(ops.includes('audio')){
        const p=el(body,'section','','g7-video-properties');el(p,'h4','Аудио настройки');
        select(p,'Звукова пътека',[['none','Без звук'],['soft','Меки тонове'],['signal','Сигнали при кадър']],model.audio.track,v=>{model.audio.track=v;changed();trackDisplay.textContent=nameMap[v]+' · '+model.audio.volume+'%'+(model.audio.fade?' · плавно начало/край':'');});
        number(p,'Сила на звука (%)',model.audio.volume,0,100,v=>{model.audio.volume=v;changed();trackDisplay.textContent=nameMap[model.audio.track]+' · '+v+'%'+(model.audio.fade?' · плавно начало/край':'');});
        const label=el(p,'label',' Плавно начало и край'),f=el(label,'input');f.type='checkbox';f.checked=model.audio.fade;f.setAttribute('aria-label','Плавно начало и край');f.onchange=()=>{model.audio.fade=f.checked;changed();trackDisplay.textContent=nameMap[model.audio.track]+' · '+model.audio.volume+'%'+(f.checked?' · плавно начало/край':'');};
      }
      let answer=null;if(spec.answer){answer=number(body,spec.answer.prompt,state.answer??'',0,120,v=>{state.answer=String(v);persist();});}
      // Stop any audio if the page/step is left.
      const watch=new MutationObserver(()=>{if(!host.isConnected){finish(false);watch.disconnect();}});watch.observe(document.body,{childList:true,subtree:true});
      redraw();
      // Stop button is available during a projection (including ongoing loading).
      play.addEventListener('click',()=>{if(playing)stop.disabled=false;});
      validate=()=>modelError(spec.target)||(!Number.isFinite(model.audio.volume)||model.audio.volume<0||model.audio.volume>100?'Силата на звука е от 0 до 100%.':null)||(spec.preview&&!played?'Пусни целия клип от начало до край.':null)||(spec.answer&&state.answer!==spec.answer.value?'Пресметни продължителността от времевата линия.':null);
    }else if(spec.kind==='inspect'){
      el(body,'h4','Технически паспорт · Triangle.mp4');
      const v=el(body,'video');v.src=root+'113.mp4';v.controls=true;v.preload='metadata';v.style.maxWidth='100%';v.setAttribute('aria-label','Учебно видео Triangle.mp4');
      el(body,'p','Данни от файла: MP4 · H.264 / AAC · 360×202 px · 29,1 s · 61 666 байта.','game-help');
      state.form||={};
      const values=[['Контейнер',[['','Избери'],['mp4','MP4'],['webm','WebM'],['jpg','JPG']],'mp4'],['Видео кодек',[['','Избери'],['aac','AAC'],['h264','H.264'],['vp8','VP8']],'h264'],['Аудио кодек',[['','Избери'],['aac','AAC'],['h264','H.264']],'aac']];
      values.forEach(([label,opts])=>select(body,label,opts,state.form[label]||'',v=>{state.form[label]=v;persist();}));
      number(body,'Ширина (px)',state.form.width??'',1,3840,v=>{state.form.width=v;persist();});number(body,'Височина (px)',state.form.height??'',1,2160,v=>{state.form.height=v;persist();});
      validate=()=>values.every(([k,,a])=>state.form[k]===a)&&state.form.width===360&&state.form.height===202?null:'Свери контейнера, кодеците и резолюцията с паспорта.';
    }else if(spec.kind==='profile'||spec.kind==='export'){
      state.profile||={format:'',res:'',rate:'',audioRate:''};const p=state.profile;
      const sizeText=el(body,'p','','g7-profile-size');
      const fields=[['format','Контейнер',[['','Избери'],['mp4','MP4 / H.264 (профил)'],['webm','WebM / VP8']]],['res','Резолюция',[['','Избери'],['360','640×360'],['720','1280×720'],['1080','1920×1080']]],['rate','Видео битрейт',[['','Избери'],['600','600 kbps'],['1600','1600 kbps'],['4000','4000 kbps']]],['audioRate','Аудио битрейт',[['','Избери'],['64','64 kbps'],['128','128 kbps']]]];
      const size=()=>((Number(p.rate)+Number(p.audioRate))*(spec.duration||duration())/8000);
      const refresh=()=>{sizeText.textContent=Object.values(p).every(Boolean)?'Оценка: '+size().toFixed(2)+' MB за '+(spec.duration||duration())+' s (приблизително).':'Настрой формат, резолюция и битрейти.';};
      let output=null,viewed=false,url=null;let rec=null,stream=null,ac=null,raf=0;
      function dispose(){cancelAnimationFrame(raf);if(rec?.state==='recording')try{rec.stop();}catch{}stream?.getTracks().forEach(t=>t.stop());ac?.close().catch(()=>{});ac=null;if(url){URL.revokeObjectURL(url);url=null;}}
      fields.forEach(([k,label,opts])=>select(body,label,opts,p[k],v=>{p[k]=v;persist();refresh();viewed=false;output=null;feedback.textContent='';}));refresh();
      const pError=()=>!matching(p,spec.expected)?'Провери контейнера, резолюцията и битрейтите по задание.':spec.limit&&size()>spec.limit?'Оценката надхвърля лимита.':null;
      if(spec.kind==='profile'){
        const f=field(body,'Изчислен размер (MB)',state.estimate??'');f.setAttribute('aria-label','Изчислен размер (MB)');f.oninput=()=>{state.estimate=f.value;persist();};
        validate=()=>pError()||(!state.estimate||Math.abs(Number(String(state.estimate).replace(',','.'))-size())>.011?'Въведи изчисления размер в MB с точност до две цифри.':null);
      }else{
        if(!model){fail('Няма монтаж за експорт.');return;}
        const screen=canvas(body);drawPreview=()=>paint(screen,0);drawPreview();
        const player=el(body,'video');player.controls=true;player.style.cssText='max-width:100%;width:640px;display:none';player.setAttribute('aria-label','Експортиран видеофайл');
        const info=el(body,'p','','g7-export-info');
        player.ontimeupdate=()=>{if(output&&player.currentTime>.1)viewed=true;};
        const exportButton=button(body,'Експортирай видео',async()=>{
          if(busy||locked)return;const bad=pError()||modelError();if(bad){fail(bad);return;}
          if(!window.MediaRecorder||!screen.captureStream){fail('Този браузър не поддържа запис. Използвай актуален Chrome/Edge.');return;}
          const mime=['video/webm;codecs=vp8,opus','video/webm'].find(x=>MediaRecorder.isTypeSupported(x));
          if(!mime){fail('Браузърът не поддържа WebM запис. Опитай Chrome/Edge.');return;}
          busy=true;viewed=false;output=null;player.removeAttribute('src');player.style.display='none';info.textContent='';exportButton.disabled=true;panel.querySelectorAll('select').forEach(x=>x.disabled=true);feedback.textContent='Зареждане и запис…';
          try{
            await prepareAssets();
            screen.width=640;screen.height=360;paint(screen,0);
            stream=screen.captureStream(24);
            const Audio=window.AudioContext||window.webkitAudioContext;
            ac=new Audio();await ac.resume();const dest=ac.createMediaStreamDestination();dest.stream.getAudioTracks().forEach(t=>stream.addTrack(t));
            const chunks=[];rec=new MediaRecorder(stream,{mimeType:mime,videoBitsPerSecond:Number(p.rate)*1000,audioBitsPerSecond:Number(p.audioRate)*1000});
            rec.ondataavailable=e=>{if(e.data.size)chunks.push(e.data);};
            rec.onerror=()=>{dispose();busy=false;exportButton.disabled=false;panel.querySelectorAll('select').forEach(x=>x.disabled=false);fail('Записът не успя. Опитай отново.');};
            rec.onstop=()=>{
              stream?.getTracks().forEach(t=>t.stop());ac?.close().catch(()=>{});ac=null;busy=false;exportButton.disabled=false;panel.querySelectorAll('select').forEach(x=>x.disabled=false);
              if(!host.isConnected)return;
              output=new Blob(chunks,{type:'video/webm'});if(!output.size){fail('Файлът е празен. Опитай отново.');return;}
              if(url)URL.revokeObjectURL(url);url=URL.createObjectURL(output);player.src=url;player.style.display='block';info.textContent='Готов WebM · 640×360 · '+(output.size/1024).toFixed(1)+' KB · '+duration()+' s. Пусни създадения файл.';
              feedback.textContent='Експортът завърши. Провери възпроизвеждането.';
            };
            rec.start();scheduleSound(ac,dest);const start=performance.now();
            const run=now=>{if(!host.isConnected){dispose();return;}const t=Math.min(duration(),(now-start)/1000);paint(screen,t);feedback.textContent='Запис: '+t.toFixed(1)+' / '+duration()+' s';if(t>=duration()){if(rec.state==='recording')rec.stop();}else raf=requestAnimationFrame(run);};raf=requestAnimationFrame(run);
          }catch(e){dispose();busy=false;exportButton.disabled=false;panel.querySelectorAll('select').forEach(x=>x.disabled=false);fail('Записът не успя: '+e.message);}
        });
        const watch=new MutationObserver(()=>{if(!host.isConnected){dispose();watch.disconnect();}});watch.observe(document.body,{childList:true,subtree:true});
        validate=()=>pError()||(busy?'Изчакай записа.':!output?'Първо експортирай действителния файл.':!viewed?'Пусни готовия видеофайл в плеъра.':null);
      }
    }
    button(actions,'Провери монтажа',()=>{if(locked||busy)return;const bad=validate();if(bad)fail(bad);else lock();});
  }

  // Presentation editor and renderer.
  function presentationMissionLab(host,id,stage,spec,complete){
    const key=missionStorageKey(id,'presentation-lab',stage),state=retrieve(key,{}),previous=spec.from===null||spec.from===undefined?null:retrieve(missionStorageKey(id,'presentation-lab',spec.from),null);
    const clone=x=>JSON.parse(JSON.stringify(x));if(!state.model)state.model=clone(previous?.model||{slides:[]});const model=state.model;let locked=false,played={slides:new Set(),audio:false,video:false};
    const saveState=()=>save(key,state),panel=el(host,'section','','g7-present-panel');el(panel,'p',spec.task,'g7-project-task');const body=el(panel,'div'),actions=el(panel,'div','','lab-actions'),feedback=el(panel,'p','','g7-lab-status');feedback.setAttribute('role','status');
    const fail=x=>feedback.textContent=x,pass=()=>{locked=true;saveState();feedback.textContent='Готово! Презентационният обект е проверен.';panel.querySelectorAll('button,input,select').forEach(x=>x.disabled=true);complete();};
    const same=(a,b)=>JSON.stringify(a)===JSON.stringify(b);const root='materials/7/textbook/';
    function select(parent,label,options,value,fn){const row=el(parent,'label',label,'g7-field'),s=el(row,'select');s.setAttribute('aria-label',label);s.append(new Option('— Избери —',''));options.forEach(([v,t])=>s.append(new Option(t,v)));s.value=value||'';s.onchange=()=>fn(s.value);return s;}
    function renderChart(host,chart,animate=false){const c=el(host,'canvas');c.width=520;c.height=340;c.className='g7-present-canvas';c.setAttribute('aria-label','Радарна диаграма');const x=c.getContext('2d'),cx=260,cy=170,R=125,n=chart.labels.length;let level=animate?0:1;const draw=()=>{x.clearRect(0,0,c.width,c.height);x.fillStyle='#f6f9fd';x.fillRect(0,0,c.width,c.height);x.strokeStyle='#9aabc0';x.fillStyle='#173653';x.font='15px sans-serif';for(let ring=1;ring<=5;ring++){x.beginPath();for(let i=0;i<n;i++){const a=-Math.PI/2+i*2*Math.PI/n,r=R*ring/5;(i?x.lineTo.bind(x):x.moveTo.bind(x))(cx+Math.cos(a)*r,cy+Math.sin(a)*r);}x.closePath();x.stroke();}for(let i=0;i<n;i++){const a=-Math.PI/2+i*2*Math.PI/n;x.beginPath();x.moveTo(cx,cy);x.lineTo(cx+Math.cos(a)*R,cy+Math.sin(a)*R);x.stroke();x.fillText(chart.labels[i],cx+Math.cos(a)*(R+25)-35,cy+Math.sin(a)*(R+25)+5);}x.fillStyle='rgba(40,108,177,.35)';x.strokeStyle='#286cb1';x.lineWidth=3;x.beginPath();chart.values.forEach((v,i)=>{const a=-Math.PI/2+i*2*Math.PI/n,r=R*(v/5)*level;(i?x.lineTo.bind(x):x.moveTo.bind(x))(cx+Math.cos(a)*r,cy+Math.sin(a)*r)});x.closePath();x.fill();x.stroke();if(level<1){level=Math.min(1,level+.05);requestAnimationFrame(draw);}};draw();return c;}
    function renderScheme(host,s,animated=false){const wrap=el(host,'div','','g7-scheme '+s.type);wrap.setAttribute('aria-label','Графична схема '+s.type);s.items.forEach((item,i)=>{const n=el(wrap,'div',item,'g7-scheme-node');if(animated){n.style.animationDelay=(i*.25)+'s';n.classList.add('animate');}});return wrap;}
    function renderSlide(host,slide,animate=false){host.replaceChildren();el(host,'h3',slide.title||'Без заглавие');el(host,'p',slide.body||'');if(slide.table){const t=el(host,'table');const tr=el(t,'tr');slide.table.forEach(v=>el(tr,'td',String(v)));}if(slide.chart)renderChart(host,slide.chart,animate&&['axes','fade'].includes(slide.animation));if(slide.scheme)renderScheme(host,slide.scheme,animate&&['steps','items'].includes(slide.animation));if(slide.video){const v=el(host,'video');v.src=root+slide.video.asset;v.controls=true;v.muted=true;v.style.maxWidth='100%';v.setAttribute('aria-label','Вградено видео');if(slide.video.display==='full')v.style.width='100%';}if(slide.audio)el(host,'p','🔊 '+slide.audio.asset+' · '+slide.audio.start+' · '+slide.audio.volume+'%','g7-media-chip');}
    let validate=()=>null;
    if(spec.kind==='slides'){
      if(!model.slides.length)model.slides=spec.target.slides.map(()=>({title:'',body:'',media:'none',audio:null,video:null,chart:null,scheme:null,animation:'none'}));let current=0;const tabs=el(body,'div','','lab-actions'),edit=el(body,'div'),preview=el(body,'div','','g7-present-slide');
      const draw=()=>{renderSlide(preview,model.slides[current]);tabs.querySelectorAll('button').forEach((b,i)=>b.setAttribute('aria-pressed',String(i===current)));edit.replaceChildren();const s=model.slides[current];[['Заглавие','title'],['Послание','body']].forEach(([l,k])=>select(edit,l,[...new Set(spec.target.slides.map(x=>[x[k],x[k]]))],s[k],v=>{s[k]=v;saveState();draw();}));};spec.target.slides.forEach((_,i)=>button(tabs,'Слайд '+(i+1),()=>{current=i;draw()}));draw();validate=()=>model.slides.every((x,i)=>x.title===spec.target.slides[i].title&&x.body===spec.target.slides[i].body)?null:'Провери заглавията и посланията на всички слайдове.';
    }else if(['audio','video','media'].includes(spec.kind)){
      const target=spec.target,current=target.slide??target.audioSlide??target.videoSlide??0,preview=el(body,'div','','g7-present-slide');renderSlide(preview,model.slides[current]);
      if(spec.kind==='audio'||spec.kind==='media'){const t=target.audio,slide=model.slides[target.audioSlide??target.slide];select(body,'Аудиофайл',[[t.asset,t.asset]],slide.audio?.asset,v=>{slide.audio??={};slide.audio.asset=v;saveState()});select(body,'Старт на звука',[['click','При щракване'],['auto','Автоматично']],slide.audio?.start,v=>{slide.audio??={};slide.audio.start=v;saveState()});const f=field(body,'Сила на звука (%)',slide.audio?.volume??'');f.type='number';f.setAttribute('aria-label','Сила на звука (%)');f.oninput=()=>{slide.audio??={};slide.audio.volume=+f.value;saveState()};}
      if(spec.kind==='video'||spec.kind==='media'){const t=target.video,slide=model.slides[target.videoSlide??target.slide];select(body,'Видеофайл',[[t.asset,t.asset]],slide.video?.asset,v=>{slide.video??={};slide.video.asset=v;saveState()});select(body,'Старт на видеото',[['click','При щракване'],['auto','Автоматично']],slide.video?.start,v=>{slide.video??={};slide.video.start=v;saveState()});select(body,'Режим на видеото',[['frame','В рамката'],['full','Цял слайд']],slide.video?.display,v=>{slide.video??={};slide.video.display=v;saveState()});}
      validate=()=>{if(target.audio&&!same(model.slides[target.audioSlide??target.slide].audio,target.audio))return 'Провери аудио настройките и слайда.';if(target.video&&!same(model.slides[target.videoSlide??target.slide].video,target.video))return 'Провери видео настройките и слайда.';return null};
    }else if(['chart','scheme','schemes','finalVisuals'].includes(spec.kind)){
      const t=spec.target,required=[];if(t.chart)required.push([t.slide??t.chartSlide,'chart',t.chart]);if(t.scheme)required.push([t.slide??t.schemeSlide,'scheme',t.scheme]);if(t.schemes)for(const [i,s] of Object.entries(t.schemes))required.push([+i,'scheme',s]);if(t.table)required.push([t.tableSlide,'table',t.table]);
      const options=[['radar','Радарна диаграма'],['process','Процесна схема'],['cycle','Циклична схема'],['hierarchy','Йерархична схема'],['pyramid','Пирамида'],['venn','Диаграма на Вен'],['table','Таблица']];
      required.forEach(([i,k,obj])=>{const expected=k==='table'?'table':obj.type;select(body,'Тип обект на слайд '+(+i+1),options,model.slides[i][k]?.type||(k==='table'&&model.slides[i].table?'table':''),v=>{if(v===expected)model.slides[i][k]=k==='table'?clone(obj):clone(obj);else model.slides[i][k]=null;saveState();drawGallery()});});
      const gallery=el(body,'div','','g7-present-gallery');function drawGallery(){gallery.replaceChildren();model.slides.forEach(s=>{const p=el(gallery,'div','','g7-present-slide');renderSlide(p,s)})}drawGallery();validate=()=>required.every(([i,k,obj])=>k==='table'?same(model.slides[i].table,obj):same(model.slides[i][k],obj))?null:'Избери подходящия тип за всеки слайд.';
    }else if(spec.kind==='animation'){
      for(const [i,a] of Object.entries(spec.target.animations)){model.slides[i].animation=model.slides[i].animation||'none';select(body,'Анимация на слайд '+(+i+1),[['none','Без'],['fade','Плавно'],['rise','Отдолу'],['axes','По оси'],['steps','По стъпки'],['items','По елементи']],model.slides[i].animation,v=>{model.slides[i].animation=v;saveState()});}validate=()=>Object.entries(spec.target.animations).every(([i,a])=>model.slides[i].animation===a)?null:'Провери анимацията на всеки посочен слайд.';
    }else if(spec.kind==='rehearse'){
      let current=0;const screen=el(body,'div','','g7-present-slide'),nav=el(body,'div','','lab-actions'),status=el(body,'p','','game-help');const show=()=>{renderSlide(screen,model.slides[current],true);played.slides.add(current);status.textContent='Слайд '+(current+1)+' / '+model.slides.length+' · посетени '+played.slides.size;if(model.slides[current].audio){const a=el(screen,'audio');a.src=root+model.slides[current].audio.asset;a.controls=true;a.volume=model.slides[current].audio.volume/100;a.setAttribute('aria-label','Вграден звук');a.onplay=()=>played.audio=true;}const v=screen.querySelector('video');if(v){v.onplay=()=>played.video=true;if(model.slides[current].video.start==='auto')v.play().catch(()=>{});}};button(nav,'Предишен слайд',()=>{current=Math.max(0,current-1);show()});button(nav,'Следващ слайд',()=>{current=Math.min(model.slides.length-1,current+1);show()});show();let answer=null;if(spec.target.question){answer=field(body,spec.target.question,state.answer||'');answer.setAttribute('aria-label',spec.target.question);answer.oninput=()=>{state.answer=answer.value;saveState()};}validate=()=>played.slides.size<spec.target.visit?'Посети всички слайдове.':spec.target.audioSlide!==undefined&&!played.audio?'Стартирай вградения звук.':spec.target.videoSlide!==undefined&&!played.video?'Стартирай вграденото видео.':spec.target.answer&&state.answer!==spec.target.answer?'Провери отговора по данните.':null;
    }else if(spec.kind==='export'){
      const slide=model.slides[spec.target.slide??0],preview=el(body,'div','','g7-present-slide');renderSlide(preview,slide);let made=false,opened=false;const out=el(body,'img');out.style.maxWidth='100%';out.style.display='none';out.setAttribute('aria-label','Експортиран графичен обект');button(body,spec.target.type==='png'?'Експортирай PNG':'Експортирай JSON',()=>{if(spec.target.type==='json'){const blob=new Blob([JSON.stringify(model,null,2)],{type:'application/json'});out.src=URL.createObjectURL(blob);out.style.display='none';made=true;opened=true;feedback.textContent='JSON проектът е създаден и проверен.';}else{const c=document.createElement('canvas');c.width=960;c.height=540;const x=c.getContext('2d');x.fillStyle='#eff5fc';x.fillRect(0,0,c.width,c.height);x.fillStyle='#173653';x.font='bold 54px sans-serif';x.fillText(slide.title,55,90);x.font='30px sans-serif';x.fillText(slide.body,55,145,850);if(slide.scheme){x.font='bold 25px sans-serif';slide.scheme.items.forEach((v,i)=>{x.fillStyle='#286cb1';x.fillRect(70+i%2*430,210+Math.floor(i/2)*100,360,65);x.fillStyle='white';x.fillText(v,90+i%2*430,252+Math.floor(i/2)*100)});}out.src=c.toDataURL('image/png');out.style.display='block';made=true;out.onload=()=>opened=true;}state.exported=true;saveState()});validate=()=>made&&opened?null:'Създай и отвори експортирания обект.';
    }
    button(actions,'Провери презентацията',()=>{if(locked)return;const bad=validate();bad?fail(bad):pass()});
  }

  // Safe, local simulations for privacy, publishing and the final integrated task.
  function internetMissionLab(host,id,stage,spec,complete){
    const key=missionStorageKey(id,'internet-lab',stage),state=retrieve(key,{}),expected=spec.expected||{};
    let locked=false,validate=()=>null;
    const panel=el(host,'section','','g7-internet-panel'),body=el(panel,'div'),actions=el(panel,'div','','lab-actions'),feedback=el(panel,'p','','g7-lab-status');
    feedback.setAttribute('role','status');el(panel,'p',spec.task,'g7-project-task');
    const persist=()=>save(key,state),same=(a,b)=>String(a)===String(b);
    function select(label,values,name){const row=el(body,'label',label,'g7-field'),s=el(row,'select');s.setAttribute('aria-label',label);s.append(new Option('— Избери —',''));values.forEach(([v,t])=>s.append(new Option(t,v)));s.value=state[name]??'';s.onchange=()=>{state[name]=s.value;persist();renderPreview()};return s;}
    function toggle(label,name){if(state[name]===undefined)state[name]=false;const row=el(body,'label','','g7-check-row'),c=el(row,'input');c.type='checkbox';c.checked=state[name]===true;c.setAttribute('aria-label',label);row.append(document.createTextNode(' '+label));c.onchange=()=>{state[name]=c.checked;persist();renderPreview()};return c;}
    const preview=el(body,'article','','g7-social-preview');
    function renderPreview(){if(!preview)return;preview.replaceChildren();if(spec.kind==='privacy'){el(preview,'h4','Учебен профил · Алекс');el(preview,'p',(state.profile==='private'?'🔒 Поверителен':'🌐 Публичен')+' · публикации: '+({friends:'приятели',public:'всички',only:'само аз'}[state.audience]||'не е избрано'));el(preview,'p','Тагове: '+(state.tags==='review'?'след одобрение':'без преглед')+' · местоположение: '+(state.location==='off'?'скрито':'видимо'));}else if(spec.kind==='post'){el(preview,'h4','Проект „Зелено училище“');el(preview,'p',(state.names?'Имена: Алекс, Мира':'Без имена')+' · '+({team:'само екипът',public:'всички',friends:'приятели'}[state.audience]||'аудитория не е избрана'));el(preview,'p',(state.location?'📍 Точно местоположение':'Без местоположение')+' · плакат: '+(state.poster?'разрешен':'без разрешение')+' · лица: '+(state.people?'включени':'скрити'));}else if(spec.kind==='publish'){el(preview,'h4','Финален проект');el(preview,'p','Аудитория: '+({school:'училищна група',public:'всички',private:'само аз'}[state.audience]||'не е избрана'));el(preview,'p',(state.faces?'Лицата са видими':'Без лица')+' · '+(state.location?'с местоположение':'без местоположение')+' · '+(state.credit?'посочени автор и CC BY':'липсва авторство')+' · '+(state.personal?'има лични данни':'без лични данни'));}}
    if(spec.kind==='privacy'){
      select('Видимост на профила',[['public','Публичен'],['private','Поверителен']],'profile');
      select('Аудитория на публикациите',[['public','Всички'],['friends','Приятели'],['only','Само аз']],'audience');
      select('Публикуване на тагове',[['auto','Автоматично'],['review','След мое одобрение']],'tags');
      select('Местоположение',[['on','Включено'],['off','Изключено']],'location');
      select('Двуфакторна защита',[['off','Изключена'],['on','Включена']],'twoFactor');
      validate=()=>Object.entries(expected).every(([k,v])=>same(state[k],v))?null:'Профилът още разкрива повече информация от необходимото. Провери петте настройки.';
    }else if(spec.kind==='post'){
      toggle('Покажи имената на учениците', 'names');
      select('Аудитория',[['public','Всички'],['friends','Приятели'],['team','Само екипът']],'audience');
      toggle('Добави точно местоположение','location');toggle('Имам разрешение за плаката','poster');toggle('Имам разрешение за снимки на хора','people');
      validate=()=>state.names===false&&state.audience===expected.audience&&state.location===false&&state.poster===true&&state.people===false?null:'Провери аудиторията, личните данни и за кои обекти има разрешение.';
    }else if(spec.kind==='audit'){
      el(body,'h4','Контролен списък за поверителност');
      expected.forEach(name=>toggle({apps:'Премахнах непознатото приложение',oldPost:'Ограничих старата публична публикация',loginAlerts:'Включих предупрежденията за вход',uniquePassword:'Избрах уникална парола без лични данни'}[name],name));
      validate=()=>expected.every(name=>state[name]===true)?null:'Изпълни и отбележи всички действия от одита.';
    }else if(spec.kind==='formula'){
      const sheet=el(body,'table','','g7-table bordered g7-mini-sheet'),head=el(sheet,'tr');['','A','B','C','F'].forEach(v=>el(head,'th',v));
      [['1','Продукт','Количество','Стойност','Цена: 2,50'],['2','Тетрадка','4','?','2,50'],['3','Молив','6','?','']].forEach(row=>{const tr=el(sheet,'tr');row.forEach(v=>el(tr,'td',v));});
      const f=field(body,'Формула в C2',state.formula||'');f.setAttribute('aria-label','Формула в C2');f.oninput=()=>{state.formula=f.value;persist()};
      select('Тип диаграма',[['column','Колонна'],['pie','Кръгова'],['line','Линейна']],'chart');
      const chart=el(body,'div','','g7-line-preview');chart.innerHTML='<span style="height:45%"></span><span style="height:72%"></span><span style="height:56%"></span><span style="height:88%"></span>';
      validate=()=>String(state.formula||'').replace(/\s/g,'').toUpperCase()===expected.formula&&state.chart===expected.chart?null:'Използвай относителен адрес за количеството, абсолютен за цената и подходяща диаграма за промяна по дни.';
    }else if(spec.kind==='publish'){
      select('Аудитория',[['public','Всички'],['school','Училищна група'],['private','Само аз']],'audience');
      toggle('Покажи лица на ученици','faces');toggle('Добави точно местоположение','location');toggle('Посочи автор и лиценз CC BY','credit');toggle('Добави лични данни','personal');
      validate=()=>state.audience===expected.audience&&state.faces===false&&state.location===false&&state.credit===true&&state.personal===false?null:'Публикацията трябва да пази хората и данните, да има подходяща аудитория и коректно авторство.';
    }
    renderPreview();
    button(actions,'Провери задачата',()=>{if(locked)return;const bad=validate();if(bad){feedback.textContent=bad;return;}locked=true;persist();feedback.textContent='Готово! Решението е проверено.';panel.querySelectorAll('button,input,select').forEach(x=>x.disabled=true);complete();});
  }

  // Antivirus training panel. It is a closed simulation and never accesses files or settings.
  function securityMissionLab(host,id,stage,spec,complete){
    const key=missionStorageKey(id,'security-lab',stage),state=retrieve(key,{}),expected=spec.expected||{};
    let locked=false,validate=()=>null;const panel=el(host,'section','','g7-security-panel'),body=el(panel,'div'),actions=el(panel,'div','','lab-actions'),feedback=el(panel,'p','','g7-lab-status');feedback.setAttribute('role','status');
    el(panel,'p',spec.task,'g7-project-task');const persist=()=>save(key,state);
    function select(label,values,name){const row=el(body,'label',label,'g7-field'),s=el(row,'select');s.setAttribute('aria-label',label);s.append(new Option('— Избери —',''));values.forEach(([v,t])=>s.append(new Option(t,v)));s.value=state[name]||'';s.onchange=()=>{state[name]=s.value;persist();preview()};return s;}
    function toggle(label,name){if(state[name]===undefined)state[name]=false;const row=el(body,'label','','g7-check-row'),c=el(row,'input');c.type='checkbox';c.checked=state[name];c.setAttribute('aria-label',label);row.append(document.createTextNode(' '+label));c.onchange=()=>{state[name]=c.checked;persist();preview()};return c;}
    const output=el(body,'article','','g7-security-screen');
    function preview(){output.replaceChildren();if(spec.kind==='settings'){el(output,'h4','Състояние на защитата');el(output,'p',(state.realtime==='on'?'🛡️ Активна':'⚠️ Неактивна')+' · обновяване: '+(state.update==='auto'?'автоматично':'не е настроено'));el(output,'p','Изтегляния: '+(state.downloads==='on'?'проверяват се':'не се проверяват')+' · план: '+(state.schedule==='weekly'?'всяка седмица':'не е зададен'));}else if(spec.kind==='recovery'){el(output,'h4','Възстановяване');el(output,'p','Копие: '+({weekly:'седмично проверено',quarantine:'файл от карантина',unknown:'неизвестен архив'}[state.backup]||'не е избрано'));el(output,'p','Източник: '+({clean:'чисто резервно копие',isolated:'карантина'}[state.source]||'не е избран'));}else if(spec.kind==='report'){el(output,'h4','Доклад на дежурния');el(output,'p','Сигнал: '+({detected:'открита заплаха',unknown:'непроверен файл'}[state.signal]||'—'));el(output,'p','Файл: '+(state.file||'—'));el(output,'p','Действие: '+({quarantine:'карантина и уведомяване',open:'отваряне'}[state.action]||'—'));el(output,'p','Резултат: '+({restored:'чистият документ е възстановен и проверен',deleted:'всички файлове са изтрити'}[state.result]||'—'));}}
    if(spec.kind==='settings'){
      select('Защита в реално време',[['off','Изключена'],['on','Включена']],'realtime');select('Обновяване на определенията',[['manual','Ръчно/никога'],['auto','Автоматично']],'update');select('Проверка на изтеглени файлове',[['off','Изключена'],['on','Включена']],'downloads');select('Планирана проверка',[['never','Няма'],['weekly','Веднъж седмично']],'schedule');
      validate=()=>Object.entries(expected).every(([k,v])=>state[k]===v)?null:'Провери четирите настройки за активна и актуална защита.';
    }else if(spec.kind==='scan'){
      const results=el(body,'div');function draw(){results.replaceChildren();if(!state.scanned)return;const t=el(results,'table','','g7-table bordered'),h=el(t,'tr');['Учебен файл','Съобщение'].forEach(v=>el(h,'th',v));[['урок.txt','Няма открита заплаха'],['непозната-игра.exe','Открита заплаха'],['архив.zip','Не е проверен']].forEach(row=>{const tr=el(t,'tr');row.forEach(v=>el(tr,'td',v))})}button(body,'Сканирай учебните файлове',()=>{state.scanned=true;persist();draw()});draw();
      select('Действие за урок.txt',[['isolate','Карантина'],['keep','Остави след проверката']],'clean');select('Действие за непозната-игра.exe',[['open','Отвори'],['isolate','Карантина и уведомяване']],'danger');select('Действие за архив.zip',[['open','Отвори без проверка'],['scan','Допълнителна проверка']],'unknown');
      validate=()=>!state.scanned?'Първо пусни учебното сканиране.':Object.entries(expected).every(([k,v])=>state[k]===v)?null:'Съобрази всяко действие с точното съобщение.';
    }else if(spec.kind==='recovery'){
      select('Кое копие използваш?',[['quarantine','Файл от карантина'],['unknown','Непознат архив'],['weekly','Проверено седмично копие']],'backup');select('Източник за възстановяване',[['isolated','Карантината'],['clean','Чистото резервно копие']],'source');toggle('Документът се отваря','open');toggle('Съдържанието е сверено','content');toggle('Антивирусната защита остава включена','protection');
      validate=()=>state.backup===expected.backup&&state.source===expected.source&&state.open&&state.content&&state.protection?null:'Използвай чистото копие и изпълни трите проверки.';
    }else if(spec.kind==='report'){
      select('Наблюдаван сигнал',[['unknown','Непроверен файл'],['detected','Открита заплаха']],'signal');const f=field(body,'Име на учебния файл',state.file||'');f.setAttribute('aria-label','Име на учебния файл');f.oninput=()=>{state.file=f.value.trim();persist();preview()};select('Предприето действие',[['open','Отваряне за проба'],['quarantine','Карантина и уведомяване на учителя']],'action');select('Проверен резултат',[['deleted','Изтрити са всички файлове'],['restored','Възстановен и проверен чист документ']],'result');
      validate=()=>state.signal===expected.signal&&state.file===expected.file&&state.action===expected.action&&state.result===expected.result?null:'Докладът трябва да е точен, без предположения и без рисково действие.';
    }
    preview();button(actions,'Провери симулацията',()=>{if(locked)return;const bad=validate();if(bad){feedback.textContent=bad;return;}locked=true;persist();feedback.textContent='Готово! Безопасното действие е проверено.';panel.querySelectorAll('button,input,select').forEach(x=>x.disabled=true);complete()});
  }

  function foundationMission(host,id,complete){
    const m=foundations[id], key=missionKey(id);
    let done=Number(retrieve(key,0));if(!Number.isInteger(done)||done<0||done>6)done=0;
    host.replaceChildren();
    el(host,'h2',m.name);el(host,'p',m.story);el(host,'p','6 етапа · 25–35 минути · работи внимателно и обяснявай решенията си.');
    const reset=button(host,'Започни отначало',()=>{if(confirm('Да изчистим ли напредъка за тази мисия?')){done=0;save(key,0);save(id+'/passed',false);for(let i=0;i<6;i++){save(missionStorageKey(id,'doc-mission',i),null);save(missionStorageKey(id,'sheet-mission',i),null);save(missionStorageKey(id,'python-lab',i),null);save(missionStorageKey(id,'project-lab',i),null);save(missionStorageKey(id,'project-output',i),null);save(missionStorageKey(id,'video-lab',i),null);save(missionStorageKey(id,'presentation-lab',i),null);save(missionStorageKey(id,'internet-lab',i),null);save(missionStorageKey(id,'security-lab',i),null);save(id+'/foundation-lab/'+i,null);save(id+'/mission-python/'+i+'/code',null);save(id+'/mission-python/'+i+'/stdin',null);}location.reload();}});
    const journal=el(host,'div','','lab-actions'), progress=el(host,'progress');progress.max=6;progress.style.width='100%';progress.setAttribute('aria-label','Напредък');
    const stageHost=el(host,'div');
    function draw(){
      progress.value=done;journal.replaceChildren();stageHost.replaceChildren();
      m.stages.forEach(([title],i)=>{const chip=el(journal,'span',(i<done?'✓ ':i===done?'▶ ':'🔒 ')+(i+1)+'. '+title,'pill');});
      if(done===6){el(stageHost,'h3','🏆 Мисията е изпълнена!');el(stageHost,'p','Обясни на съученик две от решенията си.');complete();return;}
      const [title,theory,questions,spec]=m.stages[done];
      el(stageHost,'h3','Етап '+(done+1)+': '+title);el(stageHost,'p',theory);
      const hint=el(stageHost,'details');el(hint,'summary','💡 Подсказка');el(hint,'p',spec?.hint||theory);
      const tasks=el(stageHost,'section');const advance=()=>{
        tasks.querySelectorAll('select,button').forEach(x=>x.disabled=true);
        const next=button(stageHost,'Продължи →',()=>{done++;save(key,done);draw();stageHost.scrollIntoView({block:'start'});});next.focus();
      };
      const practice=foundationLabs[id+'/'+done];
      if(spec?.securityLab)securityMissionLab(tasks,id,done,spec,advance);else if(spec?.internetLab)internetMissionLab(tasks,id,done,spec,advance);else if(spec?.presentationLab)presentationMissionLab(tasks,id,done,spec,advance);else if(spec?.videoLab)videoMissionLab(tasks,id,done,spec,advance);else if(spec?.projectLab)projectMissionLab(tasks,id,done,spec,advance);else if(spec?.pythonLab)pythonMissionLab(tasks,id,done,spec,advance);else if(spec?.python)runPython(tasks,id+'/mission-python/'+done,[0,title,'python',theory,spec.task,spec.expected,'',{code:spec.code,input:spec.input}],advance,[spec.hint]);else if(spec?.sheet)sheetMissionLab(tasks,id,done,spec,advance);else if(spec)documentMissionLab(tasks,id,done,spec,advance);else if(practice)foundationPractice(tasks,id,done,practice,advance);else check(tasks,questions,advance);
    }
    draw();
  }

  function lesson(main,id,book=null) {
    const item=grade7Lessons[id-1] || (book && foundations[id] ? [book[1],book[2],'case',foundations[id].story,'','',''] : null);
    if(!item||(!book&&!visible(id))){location.hash='7';return;}
    const [unit,legacyTitle,type,theory,prompt,answer,wrong]=item;
    const title=book?book[2]:legacyTitle;
    document.body.classList.remove('lesson-focus');
    main.replaceChildren();
    const tools=el(main,'div','','lab-actions');
    const back=el(tools,'a','← Всички уроци за 7. клас');back.href='#7';
    const fullscreen=button(tools,'Цял екран',()=>{
      const active=main.classList.toggle('quest-expanded');
      document.body.classList.toggle('lesson-focus',active);
      fullscreen.textContent=active?'Изход от цял екран':'Цял екран';
      fullscreen.setAttribute('aria-pressed',String(active));
    });
    fullscreen.setAttribute('aria-pressed','false');
    const heading=el(main,'section','','hero study-heading');
    el(heading,'div','КМИТ · 7. клас · '+(book?'Тема ':'Час ')+(book?book[0]:id)+' · '+(book?book[3]:grade7HourKind(id))+' · '+(book?grade7BookUnits[book[1]]:grade7Units[unit]),'eyebrow');
    el(heading,'h1',title);
    const learn=el(main,'section','','topic-content');
    el(learn,'h2','Разучи');
    el(learn,'p',theory);
    const work=el(main,'section','','topic-content');
    el(work,'h2',type==='review'?'Въпроси за проверка':'Работи в браузъра');
    const navigation=el(main,'div','','topic-next');
    const passed=el(navigation,'p','Часът е отбелязан като завършен.');
    passed.setAttribute('role','status');
    passed.hidden=true;
    const following=book?(grade7BookCatalog[grade7BookCatalog.indexOf(book)+1]?.[0]??null):nextId(id);
    const next= following!==null?el(navigation,'a','Следващ час →'):null;
    if(next){next.href=book?grade7BookLink(following):link(following);next.hidden=true;}
    function complete(){
      save(id+'/passed',true);passed.hidden=false;
      if(next)next.hidden=false;
    }
    if(foundations[id]){ foundationMission(work,id,complete); }
    else if(type==='python'){
      if(retrieve(id+'/passed',false))complete();
      runPython(work,id,item,complete);
    }else{
      if(retrieve(id+'/passed',false))complete();
      if(type==='doc')documentLab(work,id);
      if(type==='sheet')sheet(work,id);
      if(type==='slides'||type==='media')media(work,id,type==='slides');
      if(type==='project')project(work,id);
      if(type==='case'){
        const note=field(work,'Кратка обосновка',retrieve(id+'/note',''),true);
        note.oninput=()=>save(id+'/note',note.value);
      }
      if(type!=='review')el(work,'h3','Провери разбирането си');
      check(work,[[prompt,answer,wrong],...(type==='review'?exitQuestions:[])],complete);
    }
    main.insertAdjacentHTML('beforeend',footer());
  }

  vocationalSearchTopics.push(...grade7BookCatalog.map(([number,unit,title])=>
    ({grade:7,title,unit:grade7BookUnits[unit],href:grade7BookLink(number),id:number})));
  const previous=render;
  render=function(){
    previous();
    const main=document.getElementById('main');
    const route=location.hash;
    if(route==='#7')catalog(main);
    else {
      const match=route.match(/^#lesson-7-(\d+)$/);
      if(match)lesson(main,Number(match[1]));
      const bookMatch=route.match(/^#textbook-7-(\d+)$/);
      if(bookMatch){const entry=grade7BookByNumber.get(Number(bookMatch[1]));if(entry)lesson(main,entry[4],entry);else location.hash='7';}
    }
  };
  render();
})();
