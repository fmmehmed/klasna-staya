(() => {
  const datasets = grade7TextbookFiles;
  const root = 'materials/7/textbook/';
  const sourceFormat = path => path.split('.').at(-1).toLowerCase();
  function add(parent, kind, value) {
    const child = document.createElement(kind);
    if(value)child.textContent=value;
    parent.append(child);
    return child;
  }

  function preview(host, entry) {
    const playerType = {jpg:'img',mp3:'audio',mp4:'video'}[sourceFormat(entry.file)];
    const href = root + entry.file;
    if (playerType) {
      const media = add(host,playerType);
      media.style.maxWidth='100%';
      if (playerType==='img')media.alt=entry.label;
      else {
        media.controls=true;
        media.preload='metadata';
        media.setAttribute('aria-label',entry.label);
      }
      media.src=href;
      media.addEventListener('error',()=>{
        add(host,'p','Прегледът не се зареди. Можеш да изтеглиш файла.');
      },{once:true});
    } else {
      const code=add(host,'pre','Зареждане…');
      code.className='g7-output';
      fetch(href).then(response=>{
        if(!response.ok)throw new Error('File unavailable');
        return response.text();
      }).then(source=>{code.textContent=source;}).catch(()=>{
        code.textContent='Прегледът не се зареди. Можеш да изтеглиш файла.';
      });
    }
  }

  // Номерата на папките от стария комплект не са номерата на новия учебник.
  // В раздела по електронни таблици свързваме по тема и съдържание; старите
  // адреси продължават да използват оригиналните вътрешни идентификатори.
  const sheetBookFiles={
    11:['54.xlsx','55.xlsx'],12:['56.xlsx','57.xlsx'],
    13:['60.xlsx','55.xlsx','61.xlsx'],14:['58.xlsx','59.xlsx','62.xlsx'],
    15:['58.xlsx','59.xlsx','62.xlsx'],16:['61.xlsx','62.xlsx','60.xlsx'],
    17:['65.xlsx','66.xlsx','67.xlsx'],18:['68.xlsx','69.xlsx'],
    19:['70.xlsx','71.xlsx'],20:['71.xlsx','72.docx','53.docx']
  };
  // Подбрани по действителното съдържание на програмите, а не по старите ID.
  const pythonBookFiles={
    22:['75.py','92.py'],23:['73.py','84.py'],24:['77.py','79.py','84.py'],
    25:['73.py','79.py'],26:['75.py','82.py'],27:['90.py','91.txt','94.docx'],
    28:['75.py','92.py','84.py'],
    30:['80.py','88.py'],31:['78.py','83.py','86.py','93.py'],
    32:['81.py','74.py'],33:['85.py','89.py','81.py'],34:['75.py','85.py','93.py']
  };
  const projectBookFiles={35:["95.pptx"],36:[],37:["95.pptx","96.xlsx","97.xlsx"],38:["96.xlsx","97.xlsx"],39:["98.py"],40:["95.pptx","98.py"]};
  const videoBookFiles={41:["99.jpg","100.jpg","101.jpg","102.jpg","103.jpg","104.jpg","105.jpg","106.mp3","113.mp4"],42:["113.mp4","114.jpg","115.jpg","116.jpg","117.jpg","118.jpg","119.jpg","120.jpg","121.jpg","122.jpg","123.jpg","124.docx","125.mp3"],43:["113.mp4"],44:["99.jpg","100.jpg","101.jpg","114.jpg","118.jpg","121.jpg","123.jpg","124.docx","125.mp3"]};
  const presentationBookFiles={
    46:["136.mp3","139.mp3","142.pptx"],47:["142.pptx","147.mp4"],
    48:["136.mp3","146.mp3","147.mp4","160.mp4","179.mp3"],
    49:["142.pptx","148.jpg","161.jpg"],
    50:["142.pptx","148.jpg","161.jpg","181.jpg"],
    51:["142.pptx","147.mp4","136.mp3","181.jpg","182.mp3","185.mp4"]
  };
  // Теми 52–53 са самостоятелни браузърни симулации. Старите папки с ID 49
  // съдържат несвързани файлове и не бива да се показват като учебни ресурси.
  const internetBookFiles={52:[],53:[]};
  function bookFiles(number,entry) {
    if(Object.hasOwn(internetBookFiles,number))return datasets.filter(x=>internetBookFiles[number].includes(x.file));
    if(Object.hasOwn(presentationBookFiles,number))return datasets.filter(x=>presentationBookFiles[number].includes(x.file));
    if(Object.hasOwn(videoBookFiles,number))return datasets.filter(x=>videoBookFiles[number].includes(x.file));
    if(Object.hasOwn(projectBookFiles,number))return datasets.filter(x=>projectBookFiles[number].includes(x.file));
    if(sheetBookFiles[number])return datasets.filter(x=>sheetBookFiles[number].includes(x.file));
    if(pythonBookFiles[number])return datasets.filter(x=>pythonBookFiles[number].includes(x.file));
    if(number===3||number===4)return datasets.filter(x=>x.folder==='42'||['107.jpg','108.jpg'].includes(x.file));
    if(number===10)return datasets.filter(x=>['9','10','11'].includes(x.folder)&&x.file.endsWith('.docx'));
    if(number===41)return datasets.filter(x=>x.folder==='43'||(x.folder==='41'&&!['107.jpg','108.jpg'].includes(x.file)));
    return entry[4]<100?datasets.filter(x=>x.lessons.includes(entry[4])):[];
  }
  function attach(id,bookNumber=null) {
    const entry=bookNumber?grade7BookByNumber.get(bookNumber):null;
    const items = entry?bookFiles(bookNumber,entry):id?datasets.filter(entry=>entry.lessons.includes(id)):datasets;
    if (!items.length) return;
    const main = document.getElementById('main');
    const section = document.createElement('details');
    section.className = 'topic-content study-extras g7-textbook-files';
    add(section, 'summary', 'Работни файлове (по желание) · ' + items.length);
    const folders = [...new Set(items.map(entry => entry.folder))];
    folders.sort((a, b) => parseInt(a, 10) - parseInt(b, 10));
    fileList(section, folders.flatMap(folder => items.filter(entry => entry.folder === folder)));
    const before = main.querySelector('#class-extras, footer');
    if (before) before.before(section);
    else main.append(section);
  }

  function fileList(section, items) {
    const list=add(section,'ul');
    for(const entry of items){
      const row=add(list,'li');
      const dl=add(row,'a',entry.label+' ↓');
      dl.href=root+entry.file;
      dl.download=entry.label.split(' / ').at(-1);
      const ext=sourceFormat(entry.file);
      if(!['jpg','mp3','mp4','py','txt'].includes(ext))continue;
      const view=add(row,'details');
      add(view,'summary','Преглед в браузъра');
      view.addEventListener('toggle',()=>{
        if(view.open&&view.children.length===1)preview(view,entry);
      });
    }
  }

  const previous=render;
  render=function(){
    previous();
    const match=location.hash.match(/^#lesson-7-(\d+)$/);
    if (match) attach(Number(match[1]));
    const bookMatch=location.hash.match(/^#textbook-7-(\d+)$/);
    if(bookMatch){const entry=grade7BookByNumber.get(Number(bookMatch[1]));if(entry)attach(entry[4],Number(bookMatch[1]));}
    if (location.hash === '#7') attach();
  };
  render();
})();
