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

  function attach(id) {
    const items = id ? datasets.filter(entry => entry.lessons.includes(id)) : datasets;
    if (!items.length) return;
    const main = document.getElementById('main');
    const section = document.createElement('details');
    section.className = 'topic-content study-extras g7-textbook-files';
    add(section, 'summary', 'Работни файлове към учебника · ' + items.length);
    add(section, 'p', 'Номерата на папките са по учебника на „Булвест“. Файловете са по желание. Основното упражнение се изпълнява в сайта.');
    const folders = [...new Set(items.map(entry => entry.folder))];
    folders.sort((a, b) => parseInt(a, 10) - parseInt(b, 10));
    for (const folder of folders) {
      const group = add(section, 'details');
      add(group, 'summary', 'Булвест · ' + (folder.includes('-') ? 'уроци ' : 'урок ') + folder.replace('-', '–'));
      fileList(group, items.filter(entry => entry.folder === folder));
    }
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
    if (location.hash === '#7') attach();
  };
  render();
})();
