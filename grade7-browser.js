(() => {
  const clean = value => String(value).trim().toLocaleLowerCase('bg').replace(/\s+/g, ' ');
  const link = id => '#lesson-7-' + id;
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
    filter.replaceChildren(new Option('Всички раздели', ''), ...grade7Units.map((unit, i) => new Option(unit, String(i))));
    function draw() {
      results.replaceChildren();
      const words = clean(search.value).split(' ');
      let total = 0;
      grade7Units.forEach((unit, index) => {
        if (filter.value !== '' && Number(filter.value) !== index) return;
        const rows = grade7Lessons.map((item, i) => [item, i + 1])
          .filter(([[group, title], id]) => group === index &&
            words.every(word => clean(id + ' ' + unit + ' ' + title).includes(word)));
        if (!rows.length) return;
        const section = el(results, 'section', '', 'topic-section');
        el(section, 'h2', unit);
        const list = el(section, 'div', '', 'topic-list');
        for (const [[, title], id] of rows) {
          const row = el(list, 'a', '', 'topic-row');
          row.href = link(id);
          el(row, 'span', String(id).padStart(2, '0'), 'topic-code');
          el(row, 'strong', title, 'topic-title');
          el(row, 'span', retrieve(id + '/passed', false) ? '✓' : '→').setAttribute('aria-hidden', 'true');
        }
        total += rows.length;
      });
      count.textContent = total ? 'Учебни часове: ' + total : 'Няма теми по тези критерии.';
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

  function runPython(host, id, lesson, complete) {
    const [,,,,task,expected,,config] = lesson;
    el(host, 'p', task);
    for (const [index, hint] of pythonHints[id].entries()) {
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
    const fields = questions.map(([question, answer, wrong],index)=>{
      const label=el(form,'label',question,'g7-field');
      const select=el(label,'select');select.required=true;
      select.append(new Option('Избери отговор',''));
      for(const value of (index%2?[answer,wrong]:[wrong,answer]))select.append(new Option(value,value));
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
  function lesson(main,id) {
    const item=grade7Lessons[id-1];
    if(!item){location.hash='7';return;}
    const [unit,title,type,theory,prompt,answer,wrong]=item;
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
    el(heading,'div','7. клас · Час '+id+' · '+grade7Units[unit],'eyebrow');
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
    const next= id<grade7Lessons.length?el(navigation,'a','Следващ час →'):null;
    if(next){next.href=link(id+1);next.hidden=true;}
    function complete(){
      save(id+'/passed',true);passed.hidden=false;
      if(next)next.hidden=false;
    }
    if(retrieve(id+'/passed',false))complete();
    if(type==='python'){
      runPython(work,id,item,complete);
    }else{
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

  vocationalSearchTopics.push(...grade7Lessons.map(([unit,title],i)=>
    ({grade:7,title,unit:grade7Units[unit],href:link(i+1)})));
  const previous=render;
  render=function(){
    previous();
    const main=document.getElementById('main');
    const route=location.hash;
    if(route==='#7')catalog(main);
    else {
      const match=route.match(/^#lesson-7-(\d+)$/);
      if(match)lesson(main,Number(match[1]));
    }
  };
  render();
})();
