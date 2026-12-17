/* Grade 6: browser-only practical workbenches. No external services. */
const grade6Lab = (()=>{
'use strict';
const S=(label,choices,initial)=>({label,choices,initial:initial??choices[0]});
const N=(label,initial,min=0,max=100,step=1)=>({label,initial,min,max,step});
const T=(label,initial='',placeholder='')=>({label,initial,placeholder});
const eq=(a,b)=>a.length===b.length&&a.every((x,i)=>String(x).trim().toLowerCase()===String(b[i]).trim().toLowerCase());
const html=(value)=>String(value??'');
const lines=(...v)=>v.join('\n');
const entries={};
function add(id,task,hint,fields,preview,correct,challenge){entries[id]={task,hint,fields,preview,correct,challenge};}
const same=(...v)=>a=>eq(a,v);
const amount=(n,u)=>n+' '+u;
const format=(v)=>Number.isFinite(v)?String(Math.round(v*100)/100):'—';
const doc=(title,body)=>lines('▰ '+title,'────────────────────',body);
const choose=(label,choices)=>S(label,choices,'— избери —');
const sel=(label,...choices)=>choose(label,['— избери —',...choices]);
const q=(p,correct,...wrong)=>[p,correct,...wrong];
add(1,'На станцията има място за 40 B. Избери 3 файла: 8 B, 16 B и 64 бита. Въведи общия размер и оставащото място.','Първо раздели битовете на 8, после събери байтовете.',[N('Общ размер (B)',0,0,80),N('Свободно място (B)',0,0,80)],a=>lines('Капацитет: 40 B','Товар: '+a[0]+' B  '+ '▰'.repeat(Math.min(20,Math.round(a[0]/2))), 'Свободни: '+a[1]+' B',a[0]+a[1]===40?'Сборът е равен на капацитета.':'Провери дали сборът е 40 B.'),same(32,8),[q('96 бита са колко байта?','12 B','8 B','96 B'),q('1 KiB е…','1024 B','1000 B','8 B')]);
add(2,'Подготви резервно копие на поканата и изведи документ за четене. Избери къде да запазиш копието и формата за читатели.','RAM е временна памет. PDF е удобен за четене, DOCX е за редакция.',[sel('Резервно копие','RAM','Флаш памет','Монитор'),sel('Работен файл','DOCX','MP3','JPG'),sel('Файл за четене','PDF','EXE','WAV')],a=>lines('Архив за училището','📁 Оригинал: pokana.'+a[1].toLowerCase(),'💾 Копие: '+a[0],'📄 За читатели: pokana.'+a[2].toLowerCase()),same('Флаш памет','DOCX','PDF'),[q('След изключване на компютъра кое пази данни?','SSD','RAM','Екран'),q('Преименуване на .docx на .pdf преобразува ли файла?','Не','Да')]);
add(3,'Поправи афиш: температура 25 градуса, цена 5 евро и авторско право. Въведи само трите липсващи символа.','Можеш да ги копираш оттук: °  €  ©  §. Постави ги на правилните места.',[T('След 25'),T('След 5'),T('Преди името на автора')],a=>doc('Летен празник',`Температура: 25${a[0]}C\nВход: 5 ${a[1]}\n${a[2]} Ученически клуб`),same('°','€','©'),[q('Кой знак е за параграф?','§','°','©'),q('Кои кавички са правилни?','„Празник“','„Празник„','“Празник“')]);
add(4,'Оформи афиш: снимката от файл трябва да е до текста, да не го закрива и да запази пропорциите си при размер 50%.','Избери обтичане Квадрат и мащаб 50% за ширина и височина.',[sel('Източник','От файл','От клавиатурата'),sel('Обтичане','Пред текста','Квадрат','Зад текста'),N('Ширина (%)',100,25,100,25),N('Височина (%)',100,25,100,25)],a=>lines('АФИШ ЗА ИЗЛОЖБА','Източник: '+a[0],'Текст: '+(a[1]==='Пред текста'?'[закрит от снимката]':'Добре дошли!'),`Изображение ${a[2]}% × ${a[3]}%`,a[2]===a[3]?'✔ Запазени пропорции':'⚠ Разтеглено изображение'),same('От файл','Квадрат',50,50),[q('Какво премахва излишни краища на изображението?','Изрязване','Разтягане','Подчертаване'),q('Какво показва как текстът заобикаля снимката?','Обтичане','Шрифт','Полета')]);
add(5,'В текста замени само цялата дума „зала“ с „салон“. Думата „залата“ не трябва да се промени.','Избери „Цяла дума“, а не всяко срещане на буквите.',[T('Търси','зала'),T('Замени с',''),S('Режим',['Всички срещания','Цяла дума'])],a=>{const src='Срещата е в зала 2. Залата е голяма. Избираме зала 3.';let find=a[0].trim();if(!find)return src;let pattern=find.replace(/[.*+?^${}()|[\]\\]/g,'\\$&');if(a[2]==='Цяла дума')pattern='(?<![\\p{L}\\p{N}])'+pattern+'(?![\\p{L}\\p{N}])';return doc('Предварителен преглед',src.replace(new RegExp(pattern,'giu'),()=>a[1]));},same('зала','салон','Цяла дума'),[q('Коя команда показва срещания без редакция?','Търсене','Замени всички','Печат'),q('Какво да направиш след замяна?','Прегледай текста','Изтрий файла','Изключи компютъра')]);
add(6,'Настрой поканата за печат: A4, хоризонтално, нормални полета, само страница 2, две копия.','Ориентацията е пейзажна. Избери точния номер на страницата и броя копия.',[sel('Размер','A4','A5'),sel('Ориентация','Портретна','Пейзажна'),sel('Полета','Тесни','Нормални','Широки'),sel('Страници','Всички','2','1–2'),N('Копия',1,1,5)],a=>lines('ПРЕГЛЕД НА ПЕЧАТА',`Лист ${a[0]} · ${a[1]} · ${a[2]} полета`,`Печат: ${a[3]} · ${a[4]} копия`, 'Листове: '+(a[3]==='Всички'?4*a[4]:a[3]==='1–2'?2*a[4]:a[4])),same('A4','Пейзажна','Нормални','2',2),[q('Коя ориентация е по-висока, отколкото широка?','Портретна','Пейзажна'),q('Кога проверяваш дали текстът се побира?','В прегледа преди печат','След отпечатването','Само при запис')]);
add(7,'Попълни складов запис: код 007, 6 тетрадки за 2,50 евро и дата 12.12.2026. Избери формат за всяко поле.','Кодът с водеща нула е текст, цената е валута, броят е число, а датата е дата.',[sel('A2 – код 007','Число','Текст','Дата'),sel('B2 – брой 6','Число','Валута','Текст'),sel('C2 – цена 2,50','Число','Валута','Дата'),sel('D2 – дата','Дата','Валута','Число')],a=>lines('A Код   | B Брой | C Цена | D Дата',`${a[0]==='Число'?'7':'007'}      | 6      | ${a[2]==='Валута'?'2,50 €':'2,5'}    | 12.12.2026`,'Формати: '+a.join(' | ')),same('Текст','Число','Валута','Дата'),[q('Коя клетка е в колона B, ред 3?','B3','3B','C2'),q('Кой формат е за цена?','Валута','Дата','Текст')]);
const normalFormula=x=>String(x).replace(/\s/g,'').toUpperCase();
add(8,'Въведи формулите в D2 и D3 за количество × цена, а в D4 – сбор на двете стойности. Промени количеството на първия ред на 5.','Всяка формула започва с =. Използвай B2*C2, B3*C3 и D2+D3.',[N('B2: количество',4,0,20),T('D2: стойност','','=...'),T('D3: стойност','','=...'),T('D4: общо','','=...')],a=>{const x=normalFormula(a[1])==='=B2*C2'?a[0]*7:null,y=normalFormula(a[2])==='=B3*C3'?15:null,z=['=D2+D3','=SUM(D2:D3)'].includes(normalFormula(a[3]))&&x!==null&&y!==null?x+y:null;return lines('A Артикул | B Брой | C Цена | D Стойност',`Картички | ${a[0]} | 7 | ${x??'?'}`,`Панделки | 3 | 5 | ${y??'?'}`,`Общо: ${z??'?'}`)},a=>a[0]===5&&normalFormula(a[1])==='=B2*C2'&&normalFormula(a[2])==='=B3*C3'&&['=D2+D3','=SUM(D2:D3)'].includes(normalFormula(a[3])),[q('Каква е формулата за разлика между E4 и F4?','=E4-F4','=E4*F4','E4-F4'),q('Какъв е резултатът на =2+3*4?','14','20','24')]);
add(9,'Попълни четирите формули за резултатите в B2:B5: 6, 8, 10 и 12. Какво се случва, ако смениш първия резултат с 2?','SUM събира, AVERAGE намира средното, MIN и MAX намират краищата. Диапазон: B2:B5.',[N('B2',6,0,20),T('Сбор'),T('Средно'),T('Минимум'),T('Максимум')],a=>{let v=[a[0],8,10,12],sum=v.reduce((x,y)=>x+y,0);return lines('B2:B5 · '+v.join(' | '),...['SUM','AVERAGE','MIN','MAX'].map((fn,i)=>fn+': '+(normalFormula(a[i+1])===`=${fn}(B2:B5)`?format([sum,sum/4,Math.min(...v),Math.max(...v)][i]):'—')))},a=>a[0]===2&&['SUM','AVERAGE','MIN','MAX'].every((f,i)=>normalFormula(a[i+1])===`=${f}(B2:B5)`),[q('MIN от 9, 3, 5 е…','3','9','5'),q('AVERAGE от 2, 4, 6, 8 е…','5','20','4')]);
add(10,'Отчетът е в A1:D8, извън него има бележки. Избери само отчета, пейзажна ориентация и побиране на една страница.','Областта за печат не включва бележките. Използвай точно A1:D8.',[sel('Област','A1:F12','A1:D8','A2:D8'),sel('Ориентация','Портретна','Пейзажна'),sel('Мащаб','100%','Побери на една страница')],a=>lines('ПРЕГЛЕД: '+a[1],a[0]==='A1:D8'?'✔ Отчет и заглавия':'⚠ Включени или пропуснати клетки',a[2]==='Побери на една страница'?'1 страница':'2 страници (учебен модел)'),same('A1:D8','Пейзажна','Побери на една страница'),[q('Защо задаваме област за печат?','За да печатаме само нужните клетки','За да изтрием клетки','За да преименуваме лист'),q('Какво проверяваме след мащабиране?','Четливост','Парола','Формат на звука')]);
add(11,'Подготви три изображения: снимка за сайт с малък размер, прозрачно лого и мащабируема емблема.', 'JPEG е подходящ за снимки, PNG за прозрачност, SVG за векторни форми.',[sel('Снимка','JPEG','PNG','SVG'),sel('Прозрачно лого','JPEG','PNG','MP3'),sel('Мащабируема емблема','SVG','JPEG','DOCX')],a=>lines('Галерия за сайта','📷 photo.'+a[0].toLowerCase(),'◈ logo.'+a[1].toLowerCase(), '★ emblem.'+a[2].toLowerCase(),a[1]==='PNG'?'Логото може да запази прозрачен фон.':'Провери възможността за прозрачност.'),same('JPEG','PNG','SVG'),[q('Какво изгражда растерното изображение?','Пиксели','Страници','Звукови вълни'),q('Кой формат е векторен?','SVG','JPEG','MP3')]);
add(12,'Обработи дигитализирана картичка: тя е завъртяна на 90° и има празни краища. Завърти я обратно, изрежи по 10 px от всеки край и запази копие като PNG.','Завъртане −90° поправя +90°. Изрязване с 10 px от всяка страна намалява ширина и височина с 20.',[N('Завъртане (°)',0,-180,180,90),N('Изрязване на всеки край (px)',0,0,50,5),sel('Формат за копието','PNG','MP3','TXT')],a=>lines('Картичка: '+(a[0]===-90?'изправена':'наклонена'), 'Видима област: '+(320-2*a[1])+' × '+(240-2*a[1])+' px','Копие: kartichka.'+a[2].toLowerCase()),same(-90,10,'PNG'),[q('Как превръщаме хартиената рисунка в цифрова?','Със скенер или камера','С микрофон','С принтер'),q('Какво пазим преди редакция?','Оригинал','Само името','Празен файл')]);
add(13,'Снимката е тъмна и завъртяна на +90°. Върни ориентацията, увеличи яркостта до 125% и контраста до 120%. Запази 600 × 400 px.','Яркостта и контрастът са различни настройки. Не увеличавай пикселите без нужда.',[N('Завъртане (°)',0,-90,90,90),N('Яркост (%)',80,50,150,5),N('Контраст (%)',80,50,150,5),sel('Размер','300 × 200','600 × 400','1200 × 800')],a=>lines(a[0]===-90?'Пейзажна ориентация':'Завъртяна снимка','Яркост '+a[1]+'% · Контраст '+a[2]+'%', 'Размер: '+a[3]+' px'),same(-90,125,120,'600 × 400'),[q('Пиксели в 200 × 100 изображение?','20 000','300','2000'),q('Коя настройка променя разликата между светли и тъмни области?','Контраст','Завъртане','Изрязване')]);
add(14,'Настрой презентация: заглавие се появява при щракване за 2 s, снимката след него за 3 s, а фонът да бъде тих (20%), за да не заглушава гласа.','За последователни ефекти използвай „След предишния“. Намали фоновия звук до 20%.',[sel('Заглавие','При щракване','Едновременно'),N('Заглавие (s)',1,1,6),sel('Снимка','След предишния','Едновременно'),N('Снимка (s)',1,1,6),N('Звук (%)',100,0,100,10)],a=>lines('Времева линия','Заглавие: '+'▰'.repeat(a[1])+' '+a[1]+' s','Снимка: '+(a[2]==='След предишния'?' '.repeat(a[1]):'')+'▰'.repeat(a[3])+' '+a[3]+' s','Общо: '+(a[2]==='След предишния'?a[1]+a[3]:Math.max(a[1],a[3]))+' s · звук '+a[4]+'%'),same('При щракване',2,'След предишния',3,20),[q('Появяване на заглавие е…','Анимация','Преход','Файлов формат'),q('Общото време на 4 s и 2 s последователно е…','6 s','4 s','2 s')]);
add(15,'Предай презентацията в три версии: утре ще я редактираш, родителите ще четат слайдовете, а екранът ще показва автоматично видео.', 'PPTX е работният файл, PDF е за четене, MP4 е видео.',[sel('За редакция','PPTX','PDF','MP4'),sel('За четене','PDF','MP4','WAV'),sel('За екран','MP4','TXT','DOCX')],a=>lines('Папка Презентация','✎ prezentacia.'+a[0].toLowerCase(),'▤ za_chetene.'+a[1].toLowerCase(),'▷ ekran.'+a[2].toLowerCase()),same('PPTX','PDF','MP4'),[q('Кой формат пази редактирането на слайдовете?','PPTX','PDF','JPEG'),q('Кой формат е подходящ за видео?','MP4','TXT','PNG')]);
add(16,'В клуба има три места. Свържи компютъра в кабинета с кабел, лаптопа в библиотеката през Wi-Fi с интернет и телефона навън с мобилни данни.', 'Wi-Fi може да няма достъп до интернет. Избери връзката, която е налична за всяко устройство.',[sel('Кабинет','Кабел','Wi-Fi без интернет','Няма връзка'),sel('Библиотека','Wi-Fi с интернет','Wi-Fi без интернет','USB принтер'),sel('Навън','Мобилни данни','Кабел','Bluetooth клавиатура')],a=>lines('Мрежов маршрут',...a.map((v,i)=>['Кабинет','Библиотека','Навън'][i]+': '+v+( ['Кабел','Wi-Fi с интернет','Мобилни данни'].includes(v)?' → Интернет':' → няма достъп'))),same('Кабел','Wi-Fi с интернет','Мобилни данни'),[q('С коя програма се отваря уеб страница?','Браузър','Текстов редактор','Калкулатор'),q('Wi-Fi връзката винаги ли означава интернет?','Не','Да')]);
add(17,'За учебен плакат намери подходящ източник и снимка с ясен лиценз. В избрания учебен пример посочи автора и линка, вместо да копираш сляпо.', 'Източник с автор, дата и проверими данни е по-надежден. Провери лиценза.',[sel('Търсене','Белоградчишки скали геология','нещо','интересно'),sel('Източник','Музей – автор и дата','Анонимен пост без автор'),sel('Изображение','Снимка с разрешена употреба','Случайна снимка без информация'),sel('Цитат','Автор, заглавие и адрес','Само снимка')],a=>lines('Карта на източниците','Заявка: '+a[0], 'Сведения: '+a[1], 'Медия: '+a[2], 'Кредит: '+a[3]),same('Белоградчишки скали геология','Музей – автор и дата','Снимка с разрешена употреба','Автор, заглавие и адрес'),[q('Първоизточникът помага да…','Проверим фактите','Премахнем автора','Скрием датата'),q('Намерена снимка автоматично ли е свободна за употреба?','Не','Да')]);
add(18,'Създай модел на програма: започни с points = 3, добави 2 три пъти и покажи резултата. Настрой параметрите и напиши командата за извеждане.', 'Използвай print(points). Три добавяния по 2 дават 9.',[N('Начална стойност',0,0,10),N('Добавяй',1,1,5),N('Повторения',1,1,6),T('Команда за извеждане','','print(...)')],a=>lines('points = '+a[0],'for i in range('+a[2]+'):','    points += '+a[1],a[3]||'# команда за извеждане','Конзола: '+(a[3].replace(/\s/g,'')==='print(points)'?a[0]+a[1]*a[2]:'—')),a=>eq(a.slice(0,3),[3,2,3])&&a[3].replace(/\s/g,'')==='print(points)',[q('Коя команда извежда стойност?','print(x)','x = 5','for i in range(3)'),q('range(4) започва от…','0','1','4')]);
add(19,'Настрой условие за „Свети“ при най-малко 5 точки и изпълни цикъл 4 пъти с натрупване по 2. Провери граничния вход 5.', '„Най-малко“ означава >=. При четири добавяния по 2 сборът е 8.',[N('Праг',0,0,10),sel('Оператор','>','>=','<'),N('Вход',4,0,10),N('Повторения',1,1,8),N('Добавяй',1,1,5)],a=>{const ok=a[1]==='>='?a[2]>=a[0]:a[1]==='>'?a[2]>a[0]:a[1]==='<'?a[2]<a[0]:false;return lines('if x '+a[1]+' '+a[0]+':','    Свети','else: Изключено','Сигнал: '+(ok?'🟢 Свети':'⚫ Изключено'),'total = '+a[3]*a[4])},same(5,'>=',5,4,2),[q('7 > 7 е…','Лъжа','Истина'),q('Три повторения по 4 дават…','12','7','4')]);
add(20,'Настрой робот да начертае квадрат от четири прави страни и завои от 90°. Настрой randint да допуска числата от 1 до 6.', 'Квадратът има четири страни и общ завой 360°. randint включва и двете граници.',[N('Брой страни',3,3,8),N('Завой (°)',60,30,120,15),N('Долна граница',0,0,6),N('Горна граница',3,1,10)],a=>lines('for i in range('+a[0]+'):', '    forward(60)','    left('+a[1]+')','Общ завой: '+a[0]*a[1]+'°','randint('+a[2]+', '+a[3]+') → '+(a[2]<=a[3]?Array.from({length:a[3]-a[2]+1},(_,i)=>i+a[2]).join(', '):'невалиден диапазон')),same(4,90,1,6),[q('За триъгълник външният завой е…','120°','90°','60°'),q('randint(2,4) може да върне…','2, 3 или 4','Само 3','1, 2, 3 или 4')]);
add(21,'Създай анимация на падаща звезда: започва от y=12, мести се с −3, изпълнява 4 стъпки. Проследи траекторията до земята.', 'След всяка стъпка използвай y = y + промяна. При 4 стъпки звездата стига y=0.',[N('Начална позиция y',6,0,20),N('Промяна',-1,-5,5),N('Брой стъпки',2,1,8)],a=>lines('Кадри: '+Array.from({length:a[2]+1},(_,i)=>a[0]+i*a[1]).join(' → '),'Крайна позиция y = '+(a[0]+a[1]*a[2])),same(12,-3,4),[q('Коя част задава откъде тръгва звездата?','Начална позиция','Краен цвят','Име на файл'),q('x=2 и три стъпки по +4 дават…','14','12','6')]);
add(22,'Направи три версии на един текст: DOCX за редакция, PDF за четене и TXT за чист текст без оформление.', 'Преименуване на разширението не е преобразуване. Използвай Запиши като или Експорт.',[sel('Редактируем документ','DOCX','PDF','TXT'),sel('За четене','PDF','MP3','PNG'),sel('Само текст','TXT','JPG','PPTX')],a=>lines('📁 Документи','Учебен текст.'+a[0].toLowerCase(),'За четене.'+a[1].toLowerCase(),'Чист текст.'+a[2].toLowerCase(),a[2]==='TXT'?'TXT: без оформление.':'Провери дали форматът пази само текст.'),same('DOCX','PDF','TXT'),[q('Кой формат не пази получер шрифт и изображения?','TXT','DOCX','PDF'),q('Как правим PDF от Word документ?','Експорт/Запиши като PDF','Сменяме само разширението','Изтриваме текста')]);
add(23,'Репетирай триминутно представяне: 30 s начало, 120 s основна част, 30 s заключение. Използвай слайдове с кратки опорни точки.', 'Три минути = 180 секунди. Сборът на частите трябва да е 180.',[N('Въведение (s)',15,0,180,15),N('Основна част (s)',60,0,180,15),N('Заключение (s)',15,0,180,15),sel('Слайдове','Кратки опорни точки','Дълги абзаци с дребен шрифт')],a=>lines('Репетиция','Въведение: '+a[0]+' s','Основна част: '+a[1]+' s','Заключение: '+a[2]+' s','Общо: '+(a[0]+a[1]+a[2])+' / 180 s',a[3]),same(30,120,30,'Кратки опорни точки'),[q('Какво правиш, ако се объркаш?','Поглеждаш опорните точки и продължаваш','Започваш винаги отначало','Затваряш презентацията'),q('Какво проверяваш преди представяне?','Време и четливост','Само фона','Само името на файла')]);
add(24,'Подготви онлайн среща на клуба: достъп за поканените, микрофон изключен при слушане и споделяне само на слайда.', 'Не допускай непознати и не споделяй целия екран, ако има лични данни.',[sel('Достъп','Само поканени','Всеки непознат'),sel('Микрофон при слушане','Изключен','Включен'),sel('Споделяне','Само прозорец на презентацията','Целия екран с лични данни')],a=>lines('Учебна видеосреща','🔒 '+a[0],'🎙 '+a[1],'Екран: '+a[2]),same('Само поканени','Изключен','Само прозорец на презентацията'),[q('Непознат изпраща линк към среща. Какво правиш?','Проверявам с учител','Отварям веднага','Пращам парола'),q('Как да не прекъсваме говорещия?','Изключваме микрофона при слушане','Говорим едновременно','Пускаме музика')]);
add(25,'Направи двуезичен етикет: използвай английска заявка за орбитата на Земята, избери превода на orbit и запази оригиналния източник.', 'В контекст за планета orbit означава орбита. Не превеждай механично без проверка.',[sel('Заявка','Earth orbit','Earth book','random'),sel('Превод на orbit','орбита','книга','телефон'),sel('Източник','Оригинален адрес и автор','Само българският превод')],a=>doc('Музеен етикет','Earth '+a[1]+' · '+a[0]+'\nИзточник: '+a[2]),same('Earth orbit','орбита','Оригинален адрес и автор'),[q('Как проверяваме непозната дума?','В речник и контекст','Избираме случайно значение','Изтриваме я'),q('При разминаване на число в превода?','Сверяваме оригинала','Оставяме грешното','Измисляме число')]);
add(26,'Учебен чат: получаваш „Спечели награда – въведи паролата си!“. Настрой отговора си, защити профила и докладвай.', 'Не отваряй линка и не давай парола. Потърси помощ от доверен възрастен.',[sel('Линк','Не отварям','Отварям'),sel('Парола','Не споделям','Изпращам'),sel('Действие','Докладвам и казвам на учител','Препращам на приятели'),sel('Защита','Уникална парола и втори фактор','Една парола навсякъде')],a=>lines('Симулация на чат','⚠ Съобщение за награда','Линк: '+a[0],'Парола: '+a[1],'Реакция: '+a[2],'Профил: '+a[3]),same('Не отварям','Не споделям','Докладвам и казвам на учител','Уникална парола и втори фактор'),[q('Кое не се споделя в чат?','Парола','Име на учебен предмет','Любим цвят'),q('При подозрителен файл?','Не отварям и докладвам','Отварям за проба','Препращам')]);
add(27,'Подреди три файла в учебната папка на диск D:. Копирай поканата в Документи, снимката в Изображения, а отчета в Таблици.', 'Разширенията на файловете подсказват типа им. Копирането запазва оригинала.',[sel('pokana.docx','Документи','Изображения','Таблици'),sel('klas.png','Документи','Изображения','Таблици'),sel('otchet.xlsx','Документи','Изображения','Таблици'),sel('Операция','Копиране','Изтриване')],a=>lines('D:／КМИТ',...['Документи','Изображения','Таблици'].map(f=>'📁 '+f+' → '+['pokana.docx','klas.png','otchet.xlsx'].filter((_,i)=>a[i]===f).join(', ')),a[3]==='Копиране'?'Оригиналите остават.':'Оригиналите са застрашени.'),same('Документи','Изображения','Таблици','Копиране'),[q('Команда за копиране?','Ctrl+C','Ctrl+X','Ctrl+Z'),q('Пътят D:/КМИТ/Снимки сочи…','Местоположение на папка','Формат на изображение','Парола')]);
const files=['foto1.png','foto2.png','foto12.png','foto1.jpg','pokana.docx','otchet.xlsx'];
function wildcard(pattern){let regex='^'+pattern.split('').map(c=>c==='*'?'.*':c==='?'?'.':c.replace(/[.*+?^${}()|[\]\\]/g,'\\$&')).join('')+'$';return files.filter(f=>new RegExp(regex,'i').test(f));}
add(28,'Намери само PNG файлове, чието име е foto и точно един знак след него. После запиши броя на намерените файлове.', 'Използвай ? за точно един знак и .png за разширението.',[T('Шаблон','*.*'),N('Брой съвпадения',0,0,6)],a=>lines('Намерени файлове:',...wildcard(a[0]),'Съвпадения: '+wildcard(a[0]).length),a=>eq(a,['foto?.png',2]),[q('Кой шаблон намира всички DOCX файлове?','*.docx','?.docx','*.png'),q('Какво замества ? в учебния модел?','Точно един знак','Произволен брой знаци','Само цифри')]);
add(29,'Създай схема за компютъра: клавиатурата въвежда информация, процесорът я обработва, мониторът показва резултата. Свържи с правилни стрелки.', 'Редът е вход → обработка → изход.',[sel('Вход','Клавиатура','Монитор','Процесор'),sel('Обработка','Монитор','Процесор','Клавиатура'),sel('Изход','Процесор','Монитор','Клавиатура'),sel('Посока','От вход към изход','От изход към вход')],a=>lines('┌ '+a[0]+' ┐',a[3]==='От вход към изход'?'       ↓':'       ↑','┌ '+a[1]+' ┐',a[3]==='От вход към изход'?'       ↓':'       ↑','┌ '+a[2]+' ┐'),same('Клавиатура','Процесор','Монитор','От вход към изход'),[q('Какво обозначава стрелката в схема?','Посоката на връзката','Цвят на фона','Размер на файла'),q('Кое устройство извежда информация?','Монитор','Клавиатура','Микрофон')]);
function make(parent,tag,text,cls){const node=document.createElement(tag);if(text!=null)node.textContent=text;if(cls)node.className=cls;parent.append(node);return node}
function button(parent,label,fn){const b=make(parent,'button',label,'choice');b.type='button';b.addEventListener('click',fn);return b}
/* Topic 1.1: visual models, exact conversions and a capacity planner. */
function renderUnits(host,values){
  const [mode,payload]=values;
  const css=make(host,'style');css.textContent=`
    .g6u{display:grid;gap:12px;min-width:0}
    .g6u p{margin:4px 0;color:#dce7f7}
    .g6u .bit-grid{display:grid;grid-template-columns:repeat(8,minmax(0,1fr));gap:4px}
    .g6u .bit-grid button{min-width:0;padding:4px;text-align:center;font:bold clamp(1rem,3vw,1.5rem) monospace;min-height:44px;background:#0e192c;color:#b1c5db;border:1px solid #7893ab;border-radius:8px}
    .g6u .bit-grid button[aria-pressed=true]{background:#244b4a;color:#c5fff1;outline:2px solid #72dacd}
    .g6u .bit-target{font:700 clamp(1rem,3vw,1.4rem) monospace;letter-spacing:.15em;color:#a6f4d8}
    .g6u .num-card{padding:10px 12px;border:1px solid #415471;border-radius:10px;background:#18263c}
    .g6u .num-card label{display:flex;justify-content:space-between;align-items:center;gap:8px}
    .g6u .num-card input{width:min(100%,160px);flex:0 1 160px}
    .g6u .hint-field{font-size:.9rem;min-height:1.4em}
    .g6u .issue{color:#ffd49a}.g6u .valid{color:#a6f4d8}
    .g6u .reference{display:grid;grid-template-columns:1fr 1fr;gap:8px}
    .g6u .reference section{background:#18263c;border:1px solid #415471;border-radius:10px;padding:12px;min-width:0}
    .g6u .reference ul{padding-left:1rem;margin:6px 0;overflow-wrap:anywhere}
    .g6u .reference strong{color:#a6f4d8}
    .g6u .convert-controls{display:grid;grid-template-columns:repeat(3,minmax(0,1fr));gap:8px}
    .g6u .convert-controls label{display:grid;gap:5px}
    .g6u input[type=number]{font:inherit;color:inherit;background:#0e192c;border:1px solid #7893ab;border-radius:7px;min-height:44px;padding:6px 10px;width:100%;min-width:0}
    .g6u .readout{padding:14px;background:#0e192c;border:1px solid #415471;border-radius:10px;font-weight:700;color:#a6f4d8;overflow-wrap:anywhere}
    .g6u .cargo-file{display:grid;grid-template-columns:auto minmax(0,1fr) auto;gap:10px;align-items:center;padding:11px 12px;border:1px solid #415471;background:#18263c;border-radius:10px;cursor:pointer}
    .g6u .cargo-file:has(input:checked){border-color:#72dacd;background:#1f3a43}
    .g6u .cargo-name{display:grid;gap:3px;overflow-wrap:anywhere}
    .g6u .cargo-name small{font-size:.8rem;color:#c0d0e3}
    .g6u .cargo-size{font-weight:700;white-space:nowrap;color:#a6f4d8}
    .g6u .capacity-track{height:20px;overflow:hidden;background:#31465f;border-radius:20px;border:1px solid #7893ab}
    .g6u .capacity-fill{height:100%;background:linear-gradient(90deg,#2cbaa6,#72dacd);transition:width .25s ease}
    .g6u .capacity-fill.over{background:#df9259}
    @media(max-width:480px){.g6u .convert-controls{grid-template-columns:1fr}.g6u .reference{grid-template-columns:1fr}.g6u .num-card label{align-items:flex-start;flex-direction:column}.g6u .num-card input{flex:0 0 auto}.g6u .cargo-file{grid-template-columns:auto minmax(0,1fr)}.g6u .cargo-size{grid-column:2}}
    @media(prefers-reduced-motion:reduce){.g6u .capacity-fill{transition:none}}
  `;
  const root=make(host,'div',null,'g6u');
  const status=(parent)=>{const p=make(parent,'p');p.setAttribute('role','status');return p};
  const num=n=>new Intl.NumberFormat('bg-BG',{maximumFractionDigits:8}).format(n);
  if(mode==='bits'){
    make(root,'p','Получен сигнал (8 бита):');
    make(root,'div',payload,'bit-target');
    make(root,'p','Натисни всяка клетка, за да превключиш между 0 и 1. Подреди осемте бита отляво надясно.');
    const grid=make(root,'div',null,'bit-grid');
    const bits=Array(8).fill(0);
    const feedback=status(root);
    const controls=bits.map((_,i)=>button(grid,'0',()=>{bits[i]=1-bits[i];draw();feedback.textContent='';}));
    const draw=()=>controls.forEach((b,i)=>{b.textContent=String(bits[i]);b.setAttribute('aria-pressed',String(bits[i]===1));b.setAttribute('aria-label','Бит '+(i+1)+': '+bits[i]);});
    button(root,'Нулирай сигнала',()=>{bits.fill(0);draw();feedback.textContent='';});
    draw();
    return ()=>{const ok=bits.join('')===payload;feedback.textContent=ok?'✓ Възстановен е точно един байт.':'Сравни сигнала клетка по клетка отляво надясно.';feedback.className=ok?'valid':'issue';return ok;};
  }
  if(mode==='numbers'){
    const fields=payload.map(([label,answer,hint])=>{
      const card=make(root,'div',null,'num-card');
      const row=make(card,'label',label);
      const input=make(row,'input');input.type='text';input.inputMode='numeric';input.autocomplete='off';input.placeholder='Число';input.maxLength=24;
      const feedback=make(card,'p',null,'hint-field');feedback.setAttribute('aria-live','polite');
      input.addEventListener('input',()=>{feedback.textContent='';feedback.className='hint-field';input.removeAttribute('aria-invalid');});
      return {input,answer,hint,feedback};
    });
    return ()=>fields.map(({input,answer,hint,feedback})=>{
      const value=input.value.trim().replace(/[\s\u00a0\u202f]/g,'');
      const ok=/^\d+$/.test(value)&&Number(value)===answer;
      input.setAttribute('aria-invalid',String(!ok));
      feedback.textContent=ok?'✓ Вярно':input.value.trim()?hint:'Въведи число. '+hint;
      feedback.className='hint-field '+(ok?'valid':'issue');return ok;
    }).every(Boolean);
  }
  if(mode==='converter'){
    const units={B:1,kB:1000,MB:1000**2,GB:1000**3,TB:1000**4,KiB:1024,MiB:1024**2,GiB:1024**3,TiB:1024**4};
    const ref=make(root,'div',null,'reference');
    for(const [name,rows] of [['Десетични · × 1000',['1 kB = 1000 B','1 MB = 1000 kB','1 GB = 1000 MB','1 TB = 1000 GB']],['Двоични · × 1024',['1 KiB = 1024 B','1 MiB = 1024 KiB','1 GiB = 1024 MiB','1 TiB = 1024 GiB']]]){
      const section=make(ref,'section');make(section,'strong',name);const list=make(section,'ul');rows.forEach(x=>make(list,'li',x));
    }
    make(root,'p','Изпробвай 2 kB → B и 2 KiB → B. Сравни резултатите. Накрая преобразувай 3 MiB → KiB и остави тази настройка.');
    const group=make(root,'div',null,'convert-controls');
    const amount=make(make(group,'label','Количество'),'input');amount.type='number';amount.min='1';amount.max='1000';amount.step='1';amount.value='2';
    const selects=['От','Към'].map(label=>{const el=make(make(group,'label',label),'select');Object.keys(units).forEach(u=>make(el,'option',u).value=u);return el;});
    const [from,to]=selects;from.value='kB';to.value='B';
    const result=make(root,'output',null,'readout');result.setAttribute('aria-live','polite');
    const feedback=status(root);
    const valid=()=>amount.value!==''&&amount.checkValidity();
    const draw=()=>{feedback.textContent='';if(!valid()){result.textContent='Въведи цяло число от 1 до 1000.';return;}const n=Number(amount.value)*units[from.value]/units[to.value];result.textContent=num(Number(amount.value))+' '+from.value+' = '+(n>0&&n<1e-8?n.toExponential(3):num(n))+' '+to.value;};
    [amount,from,to].forEach(el=>{el.addEventListener('input',draw);el.addEventListener('change',draw);});draw();
    return ()=>{const ok=valid()&&Number(amount.value)===3&&from.value==='MiB'&&to.value==='KiB';feedback.textContent=ok?'✓ Правилна настройка на преобразувателя.':'Последната настройка трябва да преобразува 3 MiB в KiB.';feedback.className=ok?'valid':'issue';return ok;};
  }
  if(mode==='cargo'){
    const capacity=6*1024;
    const files=[
      ['Телеметрия от датчиците','768 KiB',768,true],
      ['Снимки на станцията','2 MiB',2048,true],
      ['Карта на орбитата','1536 KiB',1536,true],
      ['Дневник на екипажа','1 MiB',1024,false],
      ['Кратък звуков запис','512 KiB',512,false],
      ['Видеозапис','2 MiB',2048,false]
    ];
    make(root,'p','Капацитет на капсулата: 6 MiB (6144 KiB). Избери трите задължителни файла и възможно най-голям общ размер от допълнителните файлове, без да надвишаваш капацитета.');
    const controls=files.map(([name,size,kib,required])=>{
      const row=make(root,'label',null,'cargo-file');
      const box=make(row,'input');box.type='checkbox';
      const text=make(row,'span',null,'cargo-name');make(text,'strong',name);make(text,'small',required?'Задължителен':'Допълнителен');
      make(row,'span',size,'cargo-size');return box;
    });
    const track=make(root,'div',null,'capacity-track');track.setAttribute('role','meter');track.setAttribute('aria-label','Използван капацитет в KiB');track.setAttribute('aria-valuemin','0');track.setAttribute('aria-valuemax',String(capacity));
    const fill=make(track,'div',null,'capacity-fill');
    const output=make(root,'output',null,'readout');output.setAttribute('aria-live','polite');
    const feedback=status(root);
    const total=()=>files.reduce((sum,f,i)=>sum+(controls[i].checked?f[2]:0),0);
    const draw=()=>{const t=total(),free=capacity-t;fill.style.width=Math.min(100,t/capacity*100)+'%';fill.classList.toggle('over',free<0);track.setAttribute('aria-valuenow',String(Math.min(t,capacity)));track.setAttribute('aria-valuetext',num(t)+' KiB от '+num(capacity)+' KiB');output.textContent='Избрано: '+num(t)+' KiB · '+(free>=0?'Свободно: '+num(free)+' KiB':'Над лимита: '+num(-free)+' KiB');feedback.textContent='';};
    controls.forEach(c=>c.addEventListener('change',draw));
    button(root,'Изчисти товара',()=>{controls.forEach(c=>c.checked=false);draw();});
    draw();
    // Require the maximum feasible optional total, in addition to the three required files.
    return ()=>{const required=files.every((f,i)=>!f[3]||controls[i].checked);const t=total();const ok=required&&t===5888;if(ok){feedback.textContent='✓ Товарът е оптимално подбран. Остават 256 KiB свободни.';feedback.className='valid';}else{feedback.className='issue';feedback.textContent=!required?'Включи всички задължителни файлове.':t>capacity?'Товарът е прекалено голям. Преобразувай размерите и отстрани неподходящ допълнителен файл.':'Има място за по-голям общ размер от допълнителните файлове. Изпробвай други комбинации.';}return ok;};
  }
  return ()=>false;
}
/* Topic 1.2: interactive simulations of a school archive. All files are fictional. */
function renderArchive(host,values){
  const [mode,payload,choices]=values;
  const css=make(host,'style');css.textContent=
    '.g6a{display:grid;gap:12px;min-width:0}.g6a p{margin:4px 0;color:#dce7f7}.g6a .archive-card{padding:10px 12px;border:1px solid #536985;border-radius:10px;background:#18263c;min-width:0;overflow-wrap:anywhere}.g6a .archive-row{display:flex;gap:8px;align-items:center;justify-content:space-between;flex-wrap:wrap}.g6a .archive-row select{max-width:100%;min-width:0;flex:0 1 235px}.g6a .archive-tools{display:flex;gap:8px;flex-wrap:wrap;align-items:center}.g6a .archive-tools button{max-width:100%;white-space:normal}.g6a .archive-view{display:grid;grid-template-columns:repeat(auto-fit,minmax(min(100%,145px),1fr));gap:8px}.g6a .archive-view.details{grid-template-columns:1fr}.g6a .archive-file{display:grid;gap:5px;text-align:left;overflow-wrap:anywhere;white-space:normal;min-height:54px}.g6a .archive-file[aria-pressed=true]{border:2px solid #72dacd;background:#244b4a;color:#c5fff1}.g6a .archive-file small{font-weight:400;color:#dce7f7}.g6a .archive-output{padding:12px;background:#0e192c;border:1px solid #536985;border-radius:10px;overflow-wrap:anywhere;color:#dce7f7}.g6a .archive-valid{color:#a6f4d8}.g6a .archive-issue{color:#ffd49a}.g6a .archive-check{padding:9px 12px;border:1px solid #536985;background:#18263c;border-radius:9px;display:flex;gap:9px;align-items:center;min-height:44px}.g6a .archive-check:has(input:checked){border-color:#72dacd;background:#1f3a43}.g6a .archive-track{height:16px;background:#31465f;border-radius:12px;border:1px solid #7893ab;overflow:hidden}.g6a .archive-fill{height:100%;background:#53cbb5;transition:width .25s}.g6a .archive-fill.over{background:#e8a36f}@media(max-width:480px){.g6a .archive-row{align-items:flex-start;flex-direction:column}.g6a .archive-row select{flex:auto;width:100%}}@media(prefers-reduced-motion:reduce){.g6a .archive-fill{transition:none}}';
  const root=make(host,'div',null,'g6a');
  const status=(parent)=>{const p=make(parent,'p');p.setAttribute('role','status');return p};
  const say=(node,msg,ok)=>{node.textContent=msg;node.className=ok?'archive-valid':'archive-issue'};
  const select=(parent,label,options)=>{const row=make(parent,'label',label,'archive-row');const el=make(row,'select');make(el,'option','Избери').value='';options.forEach(v=>make(el,'option',v).value=v);return el};
  const files=[
    ['📄','pokana.docx','Текстов документ','120 KiB'],
    ['📷','galeria.jpg','Изображение','2 MiB'],
    ['🎧','intervyu.mp3','Звук','4 MiB'],
    ['🎬','izlozhba.mp4','Видео','28 MiB'],
    ['▤','programa.pptx','Презентация','3 MiB']
  ];
  if(mode==='classify'){
    const cards=payload.map(([icon,name,answer,hint])=>{
      const card=make(root,'div',null,'archive-card');
      const el=select(card,icon+' '+name,choices);
      const feedback=status(card);
      el.addEventListener('change',()=>feedback.textContent='');
      return {el,answer,hint,feedback};
    });
    return ()=>cards.map(({el,answer,hint,feedback})=>{const ok=el.value===answer;say(feedback,ok?'✓ Вярно':(el.value?'Провери: ':'Избери категория. ')+hint,ok);return ok;}).every(Boolean);
  }
  if(mode==='explorer'){
    make(root,'p','Учебен файлов мениджър. Покажи разширенията на файловете. Превключи на изглед „Подробности“ и отвори свойствата на звуковия запис и на презентацията.');
    make(root,'div','📁 D:\\Изложба','archive-output');
    const tools=make(root,'div',null,'archive-tools');
    const extLabel=make(tools,'label','Показване на файловите разширения','archive-check');const ext=make(extLabel,'input');ext.type='checkbox';
    const view=select(tools,'Изглед',['Големи икони','Подробности']);view.value='Големи икони';
    const grid=make(root,'div',null,'archive-view');
    const properties=make(root,'div','Избери файл, за да провериш свойствата му.','archive-output');properties.setAttribute('aria-live','polite');
    let chosen=-1;const inspected=new Set();
    const props=button(root,'Свойства (Properties)',()=>{
      if(chosen<0)return;
      const [icon,name,type,size]=files[chosen];
      properties.replaceChildren();make(properties,'strong',icon+' '+name);make(properties,'p','Тип: '+type);make(properties,'p','Размер: '+size);make(properties,'p','Местоположение: D:\\Изложба');
      inspected.add(chosen);
    });
    const check=status(root);
    const draw=()=>{
      grid.replaceChildren();grid.className='archive-view'+(view.value==='Подробности'?' details':'');
      files.forEach(([icon,name,type,size],i)=>{
        const displayed=ext.checked?name:name.slice(0,name.lastIndexOf('.'));
        const control=button(grid,icon+' '+displayed,()=>{chosen=i;properties.textContent='Избрано: '+displayed+'. Отвори „Свойства“. ';draw();});
        control.classList.add('archive-file');control.setAttribute('aria-pressed',String(i===chosen));if(view.value==='Подробности')make(control,'small',type+' · '+size);
      });
      props.disabled=chosen<0;check.textContent='';
    };
    ext.addEventListener('change',draw);view.addEventListener('change',draw);draw();
    return ()=>{const ok=ext.checked&&view.value==='Подробности'&&inspected.has(2)&&inspected.has(4);say(check,ok?'✓ Прегледани са нужните файлове.':!ext.checked?'Покажи файловите разширения.':view.value!=='Подробности'?'Избери изглед „Подробности“.':'Отвори „Свойства“ на intervyu.mp3 и programa.pptx.',ok);return ok;};
  }
  if(mode==='export'){
    make(root,'p','Оригиналът е pokana.docx. Нужно е отделно копие във формат PDF, което читателите действително могат да отворят. Изпробвай преименуване и експортиране. След създаване на копие го отвори.');
    make(root,'div','📄 Оригинал: pokana.docx · формат DOCX (запазен)','archive-output');
    const choice=select(root,'Действие',['Преименуване на копие','Експортиране като PDF','Копиране без преобразуване']);
    const preview=make(root,'div','Още няма копие.','archive-output');preview.setAttribute('aria-live','polite');
    const result=status(root);let generated='',verified=false;
    const generate=button(root,'Създай копие',()=>{
      verified=false;generated=choice.value;
      if(!generated){say(result,'Избери действие.',false);open.disabled=true;return;}
      preview.textContent=generated==='Експортиране като PDF'?'📄 pokana.pdf · действителен формат PDF':generated==='Преименуване на копие'?'📄 pokana.pdf · действителен формат DOCX (не съответства на името)':'📄 pokana_kopie.docx · действителен формат DOCX';
      result.textContent='';open.disabled=false;
    });
    const open=button(root,'Отвори копието като PDF',()=>{
      verified=generated==='Експортиране като PDF';
      say(result,verified?'✓ PDF преглед: ДОБРЕ ДОШЛИ НА ИЗЛОЖБАТА! Оригиналът е запазен.':'Копието не е във формат PDF. Промени действието и опитай отново.',verified);
    });
    open.disabled=true;
    choice.addEventListener('change',()=>{generated='';verified=false;open.disabled=true;preview.textContent='Изпълни новото действие, за да създадеш копие.';result.textContent='';});
    return ()=>{const ok=generated==='Експортиране като PDF'&&verified;say(result,ok?'✓ PDF копието се отваря.':generated==='Експортиране като PDF'?'Отвори създаденото копие за проверка.':'Избери експортиране като PDF. Самото преименуване не сменя формата.',ok);return ok;};
  }
  if(mode==='backup'){
    const archiveFiles=[['📄','pokana.pdf',1,true],['📷','galeria.jpg',2,true],['🎬','izlozhba.mp4',28,true],['📝','stara_chernova.txt',1,false]];
    make(root,'p','На D: има три окончателни файла и стара чернова. Архивирай само окончателните (31 MiB) на отделен носител. Избери устройство, копирай и провери отварянето на всяко копие. Оригиналите остават на D:.');
    const boxes=archiveFiles.map(([icon,name,size,required])=>{const label=make(root,'label',null,'archive-check');const input=make(label,'input');input.type='checkbox';make(label,'span',icon+' '+name+' · '+size+' MiB · '+(required?'окончателен':'стара чернова'));return input});
    const options=['Друг дял C: (същия физически SSD) · 500 MiB','USB флаш памет · 16 MiB','Външен SSD · 64 MiB'];
    const target=select(root,'Цел за копиране',options);
    const capacity=[500,16,64],output=make(root,'div',null,'archive-output');output.setAttribute('aria-live','polite');
    const track=make(root,'div',null,'archive-track');const fill=make(track,'div',null,'archive-fill');track.setAttribute('aria-hidden','true');
    const copies=make(root,'div',null,'archive-output');copies.textContent='Няма създадени копия.';
    const result=status(root);let copied=[],verified=new Set(),destination=-1;
    const total=()=>archiveFiles.reduce((s,f,i)=>s+(boxes[i].checked?f[2]:0),0);
    const draw=()=>{const t=total(),d=options.indexOf(target.value),c=capacity[d];output.textContent='Избрани: '+t+' MiB'+(d<0?' · избери носител': ' · свободни преди копиране: '+c+' MiB · '+(t<=c?'побира се':'не се побира'));fill.style.width=d<0?'0%':Math.min(100,t/c*100)+'%';fill.classList.toggle('over',d>=0&&t>c);};
    const clear=()=>{copied=[];verified.clear();destination=-1;copies.textContent='Няма създадени копия.';result.textContent='';draw()};
    boxes.forEach(b=>b.addEventListener('change',clear));target.addEventListener('change',clear);
    button(root,'Копирай избраните файлове',()=>{
      verified.clear();copied=[];destination=options.indexOf(target.value);copies.replaceChildren();
      if(destination<0||!total()||total()>capacity[destination]){copies.textContent='Копиране не е извършено.';say(result,'Избери файлове и носител с достатъчно място.',false);return;}
      copied=archiveFiles.map((_,i)=>i).filter(i=>boxes[i].checked);
      make(copies,'p','Копия в избраната цел (оригиналите са запазени):');
      for(const i of copied){const control=button(copies,'Отвори '+archiveFiles[i][1],()=>{verified.add(i);control.textContent='✓ Проверен: '+archiveFiles[i][1];control.disabled=true;say(result,'Проверени копия: '+verified.size+' от '+copied.length,true);});control.classList.add('archive-file');}
      say(result,'Копирани файлове: '+copied.length+'. Провери всяко копие.',true);
    });
    draw();
    return ()=>{const right=destination===2&&copied.length===3&&[0,1,2].every(i=>copied.includes(i));const ok=right&&verified.size===3;say(result,ok?'✓ Трите окончателни файла са копирани на отделен носител и проверени.':destination!==2?'Нужен е отделен носител с достатъчно свободно място.':!right?'Копирай точно трите окончателни файла.':'Отвори за проверка всяко от трите копия.',ok);return ok;};
  }
  return ()=>false;
}

/* Topic 2.1: original teaching keyboard, symbol library and editable text. */
function renderSymbols(host,values){
  const [mode,payload,rows]=values;
  const css=make(host,'style');css.textContent=
    '.g6s{display:grid;gap:12px;min-width:0}.g6s p{margin:4px 0;color:#dce7f7}.g6s .symbols-panel{padding:12px;background:#18263c;border:1px solid #536985;border-radius:12px;min-width:0}.g6s .symbols-panel p{overflow-wrap:anywhere}.g6s .symbol-actions{display:flex;flex-wrap:wrap;gap:8px;align-items:center}.g6s .symbol-filter{display:flex;flex-wrap:wrap;gap:6px;margin:10px 0}.g6s .symbol-filter button[aria-pressed=true],.g6s .symbol-shift[aria-pressed=true]{background:#244b4a;color:#c5fff1;border:2px solid #72dacd}.g6s .symbol-grid{display:grid;grid-template-columns:repeat(auto-fit,minmax(min(100%,84px),1fr));gap:7px}.g6s .symbol-key{display:grid;place-items:center;gap:3px;white-space:normal;min-width:0;min-height:58px;padding:7px;text-align:center}.g6s .symbol-key strong{font:700 1.4rem system-ui;line-height:1.3}.g6s .symbol-key small{font:400 .78rem system-ui;color:#dce7f7;overflow-wrap:anywhere}.g6s .symbol-target{font:700 clamp(1.7rem,5vw,2.4rem) system-ui;color:#a6f4d8;text-align:center;padding:12px;background:#0e192c;border-radius:10px}.g6s .symbol-keyboard{display:grid;grid-template-columns:repeat(5,minmax(0,1fr));gap:6px}.g6s .symbol-keyboard button{min-width:0;min-height:56px;padding:4px;text-align:center;font:700 1rem system-ui;display:grid;place-items:center;gap:3px}.g6s .symbol-keyboard button small{color:#dce7f7;font-size:.8rem}.g6s .symbol-field{display:grid;grid-template-columns:minmax(0,1fr) minmax(70px,100px);gap:8px;align-items:center}.g6s .symbol-field input{width:100%;min-width:0;text-align:center;font-size:1.25rem}.g6s .symbol-field input:focus,.g6s textarea:focus{outline:2px solid #72dacd;outline-offset:2px}.g6s .symbol-editor{display:grid;gap:6px}.g6s textarea{width:100%;min-height:150px;resize:vertical;box-sizing:border-box;font:400 1rem/1.7 system-ui;background:#0e192c;color:#eef6ff;border:1px solid #7893ab;border-radius:8px;padding:10px;overflow-wrap:normal}.g6s .symbol-preview{white-space:pre-wrap;overflow-wrap:anywhere;font:400 1rem/1.7 system-ui;min-height:60px;background:#e8f0f7;color:#19283b;border-radius:8px;padding:14px}.g6s .symbol-line-results{display:grid;gap:6px;padding-left:1.5rem;margin:4px 0}.g6s .symbol-valid{color:#a6f4d8}.g6s .symbol-issue{color:#ffd49a}.g6s [aria-invalid=true]{border:2px solid #e8a36f}.g6s details>summary{cursor:pointer;min-height:44px;display:flex;align-items:center;font-weight:650}@media(max-width:480px){.g6s .symbol-grid{grid-template-columns:repeat(auto-fit,minmax(min(100%,74px),1fr))}.g6s .symbol-field{grid-template-columns:1fr}.g6s .symbol-field input{width:100px}}';
  const root=make(host,'div',null,'g6s');
  const status=(parent)=>{const p=make(parent,'p');p.setAttribute('role','status');return p};
  const say=(node,msg,valid)=>{node.textContent=msg;node.className=valid?'symbol-valid':'symbol-issue'};
  const categories=[
    ['Кавички и тирета', [['„','отварящи кавички'],['“','затварящи кавички'],['–','тире'],['—','дълго тире'],['-','дефис'],['…','многоточие']]],
    ['Математика и мерни единици',[['×','умножение'],['÷','деление'],['−','минус'],['±','плюс-минус'],['°','градус'],['½','една втора'],['²','на квадрат'],['%','процент']]],
    ['Други символи',[['€','евро'],['©','авторско право'],['®','регистрирана марка'],['№','номер'],['§','параграф'],['@','знак в имейл'],['#','решетка']]]
  ];
  function library(insert){
    const panel=make(root,'details',null,'symbols-panel');
    make(panel,'summary','Вмъкване на символ');
    make(panel,'p','Избери категория и натисни точния символ.');
    const filter=make(panel,'div',null,'symbol-filter'),grid=make(panel,'div',null,'symbol-grid');
    const groups=['Всички',...categories.map(c=>c[0])];let category='Всички';
    const filters=groups.map(name=>button(filter,name,()=>{category=name;draw()}));
    function draw(){
      filters.forEach((b,i)=>b.setAttribute('aria-pressed',String(groups[i]===category)));
      grid.replaceChildren();
      for(const [,symbols] of categories.filter(c=>category==='Всички'||c[0]===category)){
        for(const [glyph,name] of symbols){const key=button(grid,'',()=>insert(glyph));key.classList.add('symbol-key');make(key,'strong',glyph);make(key,'small',name);key.setAttribute('aria-label',glyph+' — '+name);}
      }
    }
    draw();return panel;
  }
  if(mode==='keyboard'){
    const keys=[['1','!'],['2','@'],['3','#'],['4','$'],['5','%'],['6','^'],['7','&'],['8','*'],['9','('],['0',')']];
    const rounds=[['Имейл адрес','@'],['Промоция в проценти','%'],['Номер на тема с решетка','#'],['Амперсанд (знак за „и“)','&'],['Удивителен знак','!'],['Затваряща скоба',')']];
    let round=0,shift=false;
    make(root,'p','В учебния модел изпробвай Shift и клавиша от горния ред. Написаното се проверява веднага; при грешка опитай пак. Моделът е по английска US подредба.');
    const panel=make(root,'div',null,'symbols-panel'),prompt=make(panel,'p'),target=make(panel,'div',null,'symbol-target');target.setAttribute('aria-live','polite');
    const toggle=button(panel,'Shift: изключен',()=>{shift=!shift;draw()});toggle.classList.add('symbol-shift');
    const keyboard=make(panel,'div',null,'symbol-keyboard'),feedback=status(panel);
    const controls=keys.map(([normal,upper])=>{
      const key=button(keyboard,'',()=>{
        if(round>=rounds.length)return;const entered=shift?upper:normal,expected=rounds[round][1];shift=false;
        if(entered===expected){round++;say(feedback,'✓ Въведено: '+entered,true);}
        else say(feedback,'Въведе '+entered+'. Потърси '+expected+' на горния ред и включи Shift.',false);
        draw();
      });
      make(key,'strong',upper);make(key,'small',normal);return key;
    });
    function draw(){const finished=round===rounds.length;prompt.textContent=finished?'Всички 6 знака са въведени.':'Знак '+(round+1)+' от '+rounds.length+' · '+rounds[round][0];target.textContent=finished?'✓':rounds[round][1];toggle.textContent=shift?'Shift: включен':'Shift: изключен';toggle.setAttribute('aria-pressed',String(shift));toggle.disabled=finished;controls.forEach((b,i)=>{b.setAttribute('aria-label','Клавиш '+keys[i][0]+', въвежда '+(shift?keys[i][1]:keys[i][0]));b.disabled=finished;});}
    draw();
    return ()=>{const ok=round===rounds.length;if(!ok)say(feedback,'Въведи всички знаци, преди да продължиш.',false);return ok;};
  }
  if(mode==='fields'){
    make(root,'p','Докосни или щракни в поле, после въведи само един знак. Можеш да използваш библиотеката под задачата.');
    let active=0;const controls=payload.map(([label,answer,hint],i)=>{
      const card=make(root,'div',null,'symbols-panel');
      const row=make(card,'label',label,'symbol-field'),input=make(row,'input');input.type='text';input.autocomplete='off';input.spellcheck=false;input.maxLength=8;input.placeholder='Знак';
      const msg=status(card);input.addEventListener('focus',()=>{active=i;activeLabel.textContent='Избрано поле: '+label;});
      input.addEventListener('input',()=>{msg.textContent='';input.removeAttribute('aria-invalid')});
      return {input,answer,hint,msg,label};
    });
    const activeLabel=make(root,'p','Избрано поле: '+payload[0][0]);activeLabel.setAttribute('aria-live','polite');
    library(glyph=>{const control=controls[active];control.input.value=glyph;control.input.focus();control.msg.textContent='';control.input.removeAttribute('aria-invalid');});
    return ()=>controls.map(({input,answer,hint,msg})=>{const ok=input.value.normalize('NFC').trim()===answer;input.setAttribute('aria-invalid',String(!ok));say(msg,ok?'✓ Вярно':hint,ok);return ok}).every(Boolean);
  }
  if(mode==='editor'){
    const initial=payload;
    make(root,'p','Редактирай черновата ред по ред. Постави курсора или маркирай грешния знак, след което напиши или вмъкни правилния. Пази редовете, думите и числата. Няма достъп до истинските файлове на устройството.');
    const label=make(root,'label','Редактор на черновата','symbol-editor');
    const editor=make(label,'textarea');editor.value=initial;editor.rows=Math.max(4,rows.length+1);editor.maxLength=2400;editor.spellcheck=false;
    library(glyph=>{const start=editor.selectionStart,end=editor.selectionEnd;editor.focus();editor.setRangeText(glyph,start,end,'end');refresh()});
    const preview=make(root,'div',null,'symbols-panel');make(preview,'strong','Предварителен преглед');
    const paper=make(preview,'div',null,'symbol-preview');
    const results=make(root,'ol',null,'symbol-line-results');results.setAttribute('aria-live','polite');
    const message=status(root);
    function refresh(){paper.textContent=editor.value;results.replaceChildren();message.textContent='';editor.removeAttribute('aria-invalid');}
    editor.addEventListener('input',refresh);
    button(root,'Върни черновата',()=>{editor.value=initial;refresh();});
    refresh();
    return ()=>{
      const actual=editor.value.normalize('NFC').replace(/[\u00a0\u202f]/g,' ').replace(/\r\n?/g,'\n').split('\n');
      results.replaceChildren();
      const okRows=rows.map(([expected,hint],i)=>{
        const ok=actual[i]===expected;const item=make(results,'li');say(item,'Ред '+(i+1)+': '+(ok?'✓ Вярно':hint),ok);return ok;
      }).every(Boolean);
      const ok=okRows&&actual.length===rows.length;
      editor.setAttribute('aria-invalid',String(!ok));say(message,ok?'✓ Текстът е коригиран.':actual.length!==rows.length?'Запази точно '+rows.length+' реда, без допълнителни празни редове.':'Поправи отбелязаните редове и провери отново.',ok);return ok;
    };
  }
  return ()=>false;
}

function render(host,id){
  const m=entries[id];if(!m)throw Error('Missing workbench: '+id);
  make(host,'p',m.task);
  const css=document.createElement('style');css.textContent='.g6-lab{display:grid;grid-template-columns:minmax(0,1fr) minmax(0,1fr);gap:16px;margin:12px 0}.g6-lab-controls{display:grid;gap:12px;align-content:start}.g6-lab-controls label{display:grid;gap:4px}.g6-lab-preview{background:#121c2c;color:#eaf1ff;border:1px solid #536985;border-radius:12px;padding:14px;min-width:0}.g6-lab-preview pre{white-space:pre-wrap;overflow-wrap:anywhere;line-height:1.75;color:inherit;background:transparent;padding:0;margin:0;font:inherit}.g6-lab-visual{margin:12px 0;display:grid;place-items:center;min-height:110px;overflow:hidden}.g6-lab-visual[hidden]{display:none!important}.g6-lab-visual canvas{max-width:100%;height:auto;background:#182638;border-radius:8px}.g6-lab-visual .paper{background:#fff;color:#203047;border-radius:3px;padding:14px;text-align:center;max-width:100%;box-shadow:0 4px 10px #0006}.g6-lab-visual table{border-collapse:collapse;font-size:.88rem;width:100%}.g6-lab-visual td,.g6-lab-visual th{padding:7px;border:1px solid #64748b;text-align:center}.g6-lab-visual th{background:#253851}.g6-lab-visual .scene{display:grid;place-items:center;transition:transform .25s,filter .25s;width:160px;height:110px;background:linear-gradient(170deg,#79b6e8 0 42%,#98c57d 43% 72%,#42664d 73%);color:#fff;font-size:40px;border:4px solid white}.g6-lab-visual .bar{height:13px;border-radius:4px;background:#51cfab;margin:5px 0}.g6-lab-visual .diagram{display:grid;gap:6px;justify-items:center}.g6-lab-visual .shape{background:#274e75;border:1px solid #87c4fc;border-radius:7px;padding:8px 18px}.g6-lab-visual .file{padding:7px 12px;border:1px solid #536985;border-radius:7px;margin:4px;display:inline-block}.g6-lab-visual .strike{text-decoration:line-through;opacity:.5}.g6-lab-hint{margin:10px 0}@media(max-width:720px){.g6-lab{grid-template-columns:1fr}}';host.append(css);
  const layout=make(host,'div',null,'g6-lab');
  const controls=make(layout,'div',null,'g6-lab-controls');
  const preview=make(layout,'section',null,'g6-lab-preview');make(preview,'h3','Работен преглед');
  const visual=make(preview,'div',null,'g6-lab-visual');const output=make(preview,'pre');
  const inputs=m.fields.map(f=>{const row=make(controls,'label',f.label);const el=make(row,f.choices?'select':'input');if(f.choices){f.choices.forEach(v=>{make(el,'option',v).value=v})}else if(typeof f.initial==='number'){el.type='number';el.min=f.min;el.max=f.max;el.step=f.step;}else{el.type='text';el.placeholder=f.placeholder||'';el.autocomplete='off';el.spellcheck=false;el.maxLength=80;}el.value=f.initial;return el});
  const get=()=>inputs.map((el,i)=>typeof m.fields[i].initial==='number'?Number(el.value):el.value);
  const valid=()=>inputs.every((el,i)=>typeof m.fields[i].initial!=='number'||(el.value!==''&&el.checkValidity()));
  function bar(parent,width,label){const row=make(parent,'div',label);row.style.width='100%';const b=make(row,'div',null,'bar');b.style.width=Math.max(0,Math.min(100,width))+'%';}
  function drawVisual(a){visual.replaceChildren();
    if(id===1){bar(visual,a[0]/40*100,'Товар');bar(visual,a[1]/40*100,'Свободно');return}
    if(id===4||id===12||id===13){const frame=make(visual,'div',null,'scene');make(frame,'span','⛰️');if(id===4){frame.style.width=(160*a[2]/100)+'px';frame.style.height=(110*a[3]/100)+'px';}else if(id===12){frame.style.transform='rotate('+(90+a[0])+'deg)';frame.style.clipPath='inset('+Math.min(a[1]/3,20)+'%)'}else{frame.style.transform='rotate('+(90+a[0])+'deg)';frame.style.filter='brightness('+a[1]+'%) contrast('+a[2]+'%)'}return}
    if(id===6||id===10){const paper=make(visual,'div',null,'paper');const landscape=a[id===6?1:1]==='Пейзажна';paper.style.width=landscape?'235px':'135px';paper.style.minHeight=landscape?'115px':'170px';make(paper,'strong',id===6?'ПОКАНА':'ОТЧЕТ');make(paper,'hr');make(paper,'p',id===6?'Клуб по шах':'A1:D8 · данни');make(paper,'p',id===6?'Страници: '+a[3]:'Област: '+a[0]);return}
    if(id===7||id===8||id===9){const table=make(visual,'table');const rows=id===7?[['A','B','C','D'],[a[0]==='Число'?'7':'007','6',a[2]==='Валута'?'2,50 €':'2,5','12.12.26']]:id===8?[['A','B','C','D'],['Картички',a[0],7,normalFormula(a[1])==='=B2*C2'?a[0]*7:'?'],['Панделки',3,5,normalFormula(a[2])==='=B3*C3'?15:'?']]:[['B','Точки'],['B2',a[0]],['B3',8],['B4',10],['B5',12]];rows.forEach((r,i)=>{const tr=make(table,'tr');r.forEach(v=>make(tr,i===0?'th':'td',String(v)))});return}
    if(id===14){bar(visual,a[1]/8*100,'Заглавие · '+a[1]+' s');bar(visual,a[3]/8*100,'Снимка · '+a[3]+' s');bar(visual,a[4],'Фонов звук');return}
    if(id===19){const light=make(visual,'div',null);let ok=a[1]==='>='?a[2]>=a[0]:a[1]==='>'?a[2]>a[0]:a[1]==='<'&&a[2]<a[0];light.style.cssText='width:65px;height:65px;border-radius:50%;border:5px solid #61748a;background:'+(ok?'#36d399':'#394454');light.setAttribute('aria-label',ok?'Свети':'Изключено');return}
    if(id===20||id===21){const canvas=make(visual,'canvas');canvas.width=260;canvas.height=170;canvas.setAttribute('aria-label',id===20?'Траектория на робота':'Позиции на звездата');const ctx=canvas.getContext('2d');if(!ctx)return;ctx.strokeStyle='#7dd3fc';ctx.fillStyle='#fcd34d';ctx.lineWidth=3;ctx.beginPath();if(id===20){let x=100,y=100,angle=0;ctx.moveTo(x,y);for(let i=0;i<a[0];i++){x+=40*Math.cos(angle);y-=40*Math.sin(angle);ctx.lineTo(x,y);angle+=a[1]*Math.PI/180;}ctx.stroke();ctx.beginPath();ctx.arc(x,y,5,0,Math.PI*2);ctx.fill()}else{const pts=Array.from({length:a[2]+1},(_,i)=>a[0]+i*a[1]);pts.forEach((y,i)=>{const x=20+i*25,py=145-y*5;if(i===0)ctx.moveTo(x,py);else ctx.lineTo(x,py);ctx.fillText('★',x-4,py-5)});ctx.stroke();ctx.strokeStyle='#94a3b8';ctx.beginPath();ctx.moveTo(0,145);ctx.lineTo(260,145);ctx.stroke()}return}
    if(id===23){bar(visual,a[0]/180*100,'Начало');bar(visual,a[1]/180*100,'Основна част');bar(visual,a[2]/180*100,'Финал');return}
    if(id===28){let matches=wildcard(a[0]);files.forEach(f=>make(visual,'span',f,'file'+(matches.includes(f)?'':' strike')));return}
    if(id===29){let diagram=make(visual,'div',null,'diagram');for(let i=0;i<3;i++){make(diagram,'div',a[i],'shape');if(i<2)make(diagram,'span',a[3]==='От вход към изход'?'↓':'↑')}return}
    visual.hidden=true;
  }
  function draw(){if(!valid()){output.textContent='Въведи допустими стойности във всички числови полета.';visual.replaceChildren();return;}const a=get();output.textContent=m.preview(a);drawVisual(a);}
  inputs.forEach(el=>{el.addEventListener('input',draw);el.addEventListener('change',draw)});
  button(controls,'Върни началните настройки',()=>{inputs.forEach((el,i)=>el.value=m.fields[i].initial);draw()});
  const hint=make(host,'details',null,'g6-lab-hint');make(hint,'summary','💡 Подсказка');make(hint,'p',m.hint);
  draw();
  return ()=>valid()&&m.correct(get());
}

const extraCases=[[6,"Печат на програма","От шест страници отпечатай 2–4 в два екземпляра, A4, портретно, с полета 2 cm. Изчисли листовете при едностранен печат.",[["Размер",["A4","A5"],"A4"],["Ориентация",["Портретна","Пейзажна"],"Портретна"],["Полета (cm)",2],["Обхват","2–4"],["Копия",2],["Листове",6]]],[7,"Въведи складов запис","Въведи код 0042 като текст, количество 12, цена 3,50 и дата 18.12.2026.",[["A2 – код","0042"],["B2 – количество",12],["C2 – цена",3.5],["D2 – дата","18.12.2026"],["Формат на A2",["Число","Текст"],"Текст"]]],[8,"Бюджет на работилницата","B2=6, C2=4, B3=3, C3=8. Напиши формули за двата реда и общата стойност. После промени B2 на 7.",[["B2",7],["D2","=B2*C2"],["D3","=B3*C3"],["D4","=D2+D3"]]],[9,"Спортна статистика","Резултатите в B2:B5 са 5, 9, 7, 11. Напиши SUM, AVERAGE, MIN и MAX за диапазона. Промени B2 на 1.",[["B2",1],["Сбор","=SUM(B2:B5)"],["Средно","=AVERAGE(B2:B5)"],["Минимум","=MIN(B2:B5)"],["Максимум","=MAX(B2:B5)"]]],[10,"Отчет без черновите","Отпечатай A2:E9, пейзажно, на една страница по ширина и повтори заглавния ред 2.",[["Област","A2:E9"],["Ориентация",["Портретна","Пейзажна"],"Пейзажна"],["Ширина (страници)",1],["Повтарящ се ред",2]]],[11,"Лого за три приложения","Избери формат за прозрачно растерно лого, мащабируема емблема и снимка за уеб. Запази оригинала.",[["Лого",["JPEG","PNG","BMP"],"PNG"],["Емблема",["JPEG","SVG","WAV"],"SVG"],["Снимка",["JPEG","TXT","MP3"],"JPEG"],["Оригинал",["Запазвам","Изтривам"],"Запазвам"]]],[12,"Сканирана рисунка","Изправи рисунка, завъртяна на +90°, изрежи по 15 px от четирите края на изправения кадър 360×240 и запази PNG копие.",[["Завъртане",-90],["Изрязване (px)",15],["Формат",["PNG","MP3"],"PNG"],["Ширина след изрязване",330],["Височина след изрязване",210]]],[13,"Възстанови снимката","Изправи кадър на +90°, настрой яркост 110%, контраст 135% и размер 400×300.",[["Завъртане",-90],["Яркост (%)",110],["Контраст (%)",135],["Размер",["400×300","800×600"],"400×300"]]],[14,"Репетиция на два ефекта","Заглавие за 1 s, снимка след него за 4 s, фон 10%. Изчисли общото време.",[["Заглавие (s)",1],["Снимка (s)",4],["Начало",["Едновременно","След предишния"],"След предишния"],["Звук (%)",10],["Общо (s)",5]]],[15,"Архив за изложбата","Именувай работната версия expo.pptx, версията за печат expo.pdf и видеото expo.mp4.",[["Работен файл","expo.pptx"],["Печат","expo.pdf"],["Видео","expo.mp4"],["Действие",["Експорт","Само преименуване"],"Експорт"]]],[16,"Диагностика на връзката","Лаптопът е свързан с Wi-Fi, но никой сайт не се отваря. Избери последователните проверки.",[["Първа проверка",["Друг сайт","Смяна на тапета"],"Друг сайт"],["Втора проверка",["Друго устройство","Изтриване на файлове"],"Друго устройство"],["Всички устройства са без интернет",["Проверявам връзката към доставчика","Сайтът със сигурност е виновен"],"Проверявам връзката към доставчика"]]],[17,"Карта на източниците","Избери конкретна заявка за водния цикъл, надежден учебен източник и изображение с разрешение.",[["Заявка",["воден цикъл изпарение кондензация","нещо за вода"],"воден цикъл изпарение кондензация"],["Източник",["Учебен ресурс с автор","Анонимен коментар"],"Учебен ресурс с автор"],["Изображение",["С разрешение","Без данни за права"],"С разрешение"],["Кредит",["Автор, заглавие, адрес","Само име на файла"],"Автор, заглавие, адрес"]]],[18,"Редактор на Python: брояч","Започни с 4, добави 3 пет пъти и изведи points. Попълни редовете на програмата, включително отстъпа.",[["Начален ред","points = 4"],["Цикъл","for i in range(5):"],["Тяло (с 4 интервала)","    points += 3"],["Извеждане","print(points)"]]],[19,"Светофар на точки","Напиши условие за поне 8 точки и провери вход 8. При 5 повторения по 3 изчисли total.",[["Условие","if x >= 8:"],["Вход",8],["Повторения",5],["Добавяне",3],["total",15]]],[20,"Робот рисува триъгълник","Напиши цикъл за три страни, forward(60), left(120) и диапазон randint(2,5). Използвай 4 интервала за тялото.",[["Цикъл","for i in range(3):"],["Движение","    forward(60)"],["Завой","    left(120)"],["Случайно число","randint(2,5)"]]],[21,"Движещ се герой","Звездата започва от y=15, слиза с 3 за пет стъпки. Въведи командата за промяна и крайната позиция.",[["Начало",15],["Промяна",-3],["Стъпки",5],["Команда","y = y - 3"],["Крайна позиция",0]]],[22,"Предай документа","Създай три имена за един отчет: otchet.docx за редакция, otchet.pdf за печат и otchet.txt за чист текст.",[["Редакция","otchet.docx"],["Печат","otchet.pdf"],["Чист текст","otchet.txt"],["Операция",["Запиши като","Преименувай разширението"],"Запиши като"]]],[23,"Репетиция пред публика","Разпредели 120 s: 20 за начало, 80 за основна част, 20 за финал. Избери опорни точки.",[["Начало",20],["Основна част",80],["Финал",20],["Слайд",["Опорни точки","Дълъг абзац"],"Опорни точки"]]],[24,"Покана за видеосреща","В учебния модел непознат иска достъп и лични данни. Избери безопасна реакция.",[["Достъп",["Само поканени","Всеки"],"Само поканени"],["Непознат",["Проверявам с учител","Допускам веднага"],"Проверявам с учител"],["Екран",["Само учебен прозорец","Всички лични прозорци"],"Само учебен прозорец"]]],[25,"Двуезична табела","Намери английската заявка за водния цикъл, преведи evaporation и запази източника.",[["Заявка",["water cycle evaporation","water book"],"water cycle evaporation"],["Превод",["изпарение","замръзване"],"изпарение"],["Източник",["Автор и адрес","Без източник"],"Автор и адрес"]]],[26,"Защити учебния профил","Получаваш съмнително съобщение за награда. Не отваряй линка, докладвай и избери допълнителна защита.",[["Линк",["Не отварям","Отварям"],"Не отварям"],["Съобщение",["Докладвам на учител","Препращам"],"Докладвам на учител"],["Защита",["Уникална парола и втори фактор","Една парола навсякъде"],"Уникална парола и втори фактор"]]],[27,"Подреди диск D:","Копирай report.xlsx в Таблици, logo.png в Изображения и plan.docx в Документи.",[["report.xlsx",["Таблици","Документи"],"Таблици"],["logo.png",["Изображения","Таблици"],"Изображения"],["plan.docx",["Документи","Изображения"],"Документи"],["Команда",["Ctrl+C и Ctrl+V","Delete"],"Ctrl+C и Ctrl+V"]]],[28,"Търсач на файлове","Намери всички .docx файлове в списъка plan.docx, foto1.png, otchet.docx, plan.pdf. Въведи шаблон и брой.",[["Шаблон","*.docx"],["Брой",2]]],[29,"Схема на сканиране","Подреди скенер → компютър → монитор и избери посоката на стрелките.",[["Вход",["Скенер","Монитор"],"Скенер"],["Обработка",["Компютър","Скенер"],"Компютър"],["Изход",["Монитор","Скенер"],"Монитор"],["Посока",["От вход към изход","Обратно"],"От вход към изход"]]]];
function renderExtra(host,id){
 const [_,title,task,fields]=extraCases.find(r=>r[0]===id);
 const el=(p,t,v)=>{const x=document.createElement(t);if(v!==undefined)x.textContent=v;p.append(x);return x;};
 el(host,'h3',title);el(host,'p',task);
 const controls=el(host,'div');controls.style.cssText='display:grid;gap:8px;grid-template-columns:repeat(auto-fit,minmax(150px,1fr))';
 const inputs=fields.map(f=>{const l=el(controls,'label',f[0]);l.style.cssText='display:grid;gap:4px;min-width:0';let x;if(Array.isArray(f[1])){x=el(l,'select');el(x,'option','— избери —').value='';f[1].forEach(v=>el(x,'option',v).value=v);}else{x=el(l,'input');x.style.minWidth='0';x.type=typeof f[1]==='number'?'number':'text';x.step='any';x.autocomplete='off';x.spellcheck=false;}return x;});
 const panel=el(host,'div');panel.style.cssText='margin:12px 0;padding:12px;border:1px solid #536985;border-radius:10px;overflow:auto';
 const out=el(panel,'pre');out.style.cssText='white-space:pre-wrap;overflow-wrap:anywhere;margin:0';
 const visual=el(panel,'div');visual.style.cssText='margin-top:10px;display:grid;justify-items:center;gap:8px';
 const get=()=>inputs.map((x,i)=>typeof fields[i][1]==='number'?Number(x.value):x.value);
 const target=fields.map(f=>f[f.length-1]);
 const norm=(x)=>[18,19,20,21].includes(id)?String(x).trimEnd():String(x).trim().toUpperCase();
 const valid=()=>inputs.every(x=>x.value!==''&&x.checkValidity());
 function draw(){const a=get();visual.replaceChildren();out.textContent=inputs.map((v,i)=>fields[i][0]+': '+(v.value||'—')).join('\n');
 if(id===6||id===10){const paper=el(visual,'div');paper.style.cssText='background:white;color:#203047;padding:14px;border-radius:4px;width:'+(a[1]==='Пейзажна'?'220px':'130px')+';max-width:90%;min-height:110px;text-align:center';el(paper,'strong',id===6?'ПРОГРАМА':'ОТЧЕТ');el(paper,'hr');el(paper,'p',id===6?'Страници '+a[3]:'Област '+a[0]);}
 if(id>=7&&id<=9){const table=el(visual,'table');table.style.cssText='border-collapse:collapse;width:100%;text-align:center';const addrow=values=>{const tr=el(table,'tr');values.forEach(v=>{const td=el(tr,'td',String(v));td.style.cssText='border:1px solid #64748b;padding:6px';});};if(id===7){addrow(['Код','Брой','Цена','Дата']);addrow([a[4]==='Число'?Number(a[0]):a[0],a[1],a[2],a[3]]);}if(id===8){const x=normalFormula(a[1])==='=B2*C2'?a[0]*4:null,y=normalFormula(a[2])==='=B3*C3'?24:null;addrow(['Ред','Брой','Цена','Стойност']);addrow([2,a[0],4,x??'—']);addrow([3,3,8,y??'—']);addrow(['Общо','','',x!==null&&y!==null&&normalFormula(a[3])==='=D2+D3'?x+y:'—']);}if(id===9){const v=[a[0],9,7,11],sum=v.reduce((x,y)=>x+y,0);addrow(v);['SUM','AVERAGE','MIN','MAX'].forEach((fn,i)=>addrow([fn,normalFormula(a[i+1])==='='+fn+'(B2:B5)'?[sum,sum/4,Math.min(...v),Math.max(...v)][i]:'—']));}}
 if(id===12||id===13){const frame=el(visual,'div','⛰');frame.style.cssText='display:grid;place-items:center;width:160px;height:110px;font-size:70px;color:#e5f4e0;background:linear-gradient(#83c5ed 50%,#52885b 50%);border:4px solid white;margin:30px;transform:rotate('+(90+a[0])+'deg);'+(id===12?'clip-path:inset('+Math.min(40,Math.max(0,a[1]/3))+'%)':'filter:brightness('+Math.max(0,a[1])+'%) contrast('+Math.max(0,a[2])+'%)');}
 if(id===14)out.textContent+='\nВреметраене: '+(a[2]==='След предишния'?a[0]+a[1]:Math.max(a[0],a[1]))+' s';
 if(id===18){const p=a[0].match(/^points\s*=\s*(\d+)$/),loop=a[1].match(/^for i in range\((\d+)\):$/),inc=a[2].match(/^ {4}points\s*\+=\s*(\d+)$/);out.textContent=a.join('\n')+'\n\nУчебен изход: '+(p&&loop&&inc&&a[3]==='print(points)'?Number(p[1])+Number(loop[1])*Number(inc[1]):'Провери синтаксиса и отстъпа.');}
 if(id===19)out.textContent+='\nИзчислен total: '+a[2]*a[3];
 if(id===21)out.textContent+='\nКрайна позиция: '+(a[0]+a[1]*a[2]);
 if(id===23)out.textContent+='\nОбщо: '+(a[0]+a[1]+a[2])+' s';
 if(id===29){a.slice(0,3).forEach((v,i)=>{el(visual,'div',v||'—');if(i<2)el(visual,'span',a[3]==='Обратно'?'↑':'↓');});}
 }
 inputs.forEach(x=>{x.addEventListener('input',draw);x.addEventListener('change',draw);});
 const details=el(host,'details');el(details,'summary','Подсказка');el(details,'p',entries[id].hint);draw();
 return ()=>valid()&&get().every((v,i)=>norm(v)===norm(target[i]));
}

function stages(id){
if(id===1)return [
  ['Лаборатория: зареди капсулата','Последната задача на инженера е да опакова всички важни файлове и да използва възможно най-добре наличната памет. Преобразувай MiB в KiB, преди да вземеш решение.', ['g6-units','Избери товара на капсулата.',['cargo']]],
  ['Финално предизвикателство','Няма нужда от преобразувателя. Използвай правилото 8 бита = 1 B и множителите 1000 и 1024 според означенията. Провери отговорите, за да изпратиш товара.',
    ['g6-units','Казус 1: подготви съобщението.',['numbers',[
      ['120 бита = ? B',15,'Раздели на 8.'],
      ['2 MB = ? kB',2000,'Десетична система: × 1000.'],
      ['2 MiB = ? KiB',2048,'Двоична система: × 1024.']]]],
    ['g6-units','Казус 2: носител с 3 MiB свободни; файлове 1 MiB и 768 KiB.',['numbers',[
      ['Капацитет в KiB',3072,'Преобразувай трите MiB в KiB.'],
      ['Общо за файловете в KiB',1792,'Прибави 768 към 1024.'],
      ['Оставащо място в KiB',1280,'Извади общия размер от капацитета.']]]],
    ['select','Последна проверка.',[
      ['Кое количество е по-голямо?','1 GiB','1 GB'],
      ['Как сравняваме два файла с различни единици?','Преобразуваме в една и съща единица','Сравняваме само числата','Сравняваме имената']]]]
];
if(id===2)return [
  ['Лаборатория: възстанови архива','Резервното копие предпазва от загуба на оригинала, ако е на отделен физически носител. Копирането не изтрива оригинала. Провереното копие трябва действително да се отваря. Използвай учебния модел, без достъп до истинските файлове на устройството.', ['g6-archive','Подготви резервния архив.',['backup']]],
  ['Финално предизвикателство','Архивът е готов. Приложи знанията си в две нови ситуации: училищен лаптоп и домашна задача. Прочети внимателно условията.',
    ['select','Казус 1: подготвяш мултимедийна презентация за училище.',[
      ['На лаптопа е инсталиран Linux. Какво е Linux?','Операционна система','Файлов формат','Носител'],
      ['Искаш да редактираш слайдовете. Кой файл избираш?','report.pptx','report.mp3','report.jpg'],
      ['На флашката има 40 MiB свободни, видеото е 32 MiB, презентацията е 12 MiB.','Двата файла не се побират','И двата файла се побират'],
      ['Изключваш лаптопа. Къде остава записаното?','На SSD','В RAM','На монитора']]] ,
    ['select','Казус 2: предаваш домашна работа.',[
      ['Искаш учителят да прегледа документа с оформлението му.','Експортирам копие в PDF','Променям само името от .docx на .pdf','Променям разширението на .mp3'],
      ['Къде гледаш размера и типа на файл?','В свойствата му','В настройките на звука','В кошчето'],
      ['Кое копие е по-подходящо срещу повреда на вътрешния SSD?','Проверено копие върху отделен външен носител','Копие на друг дял на същия SSD','Копие в RAM']]] ,
    ['order','Разпредели действията за предаване на домашната работа.',['Запазвам редактируемия оригинал','Експортирам PDF копие','Проверявам дали PDF се отваря','Копирам проверения файл на отделния носител']]]
];
if(id===3)return [
  ['Лаборатория: възстанови поканата','Сега си главен редактор. Черновата е получена от клуба, но в нея има грешни символи, кавички, дефиси и интервали. Поправи всичките шест реда. В библиотеката има всички необходими символи. Предварителният преглед се обновява при всяка промяна.',
    ['g6-symbols','Възстанови поканата за „Ден на откритията“. Използвай българските кавички, тире – в заглавието, дефис в по-бързо, знаците °, №, ×, € и ©. Добави правилните интервали.',['editor',
      'Покана-"Ден на откритията"\nЗала N 4 ,етаж 2.\nТемпература:22oC.\nЕла по - бързо! Задача: 4 x 6 = 24.\nВход:2€ .\n(C) Клуб "Открития"',
      [
        ['Покана – „Ден на откритията“','Заглавие: тире с по един интервал от двете му страни и български кавички.'],
        ['Зала № 4, етаж 2.','Замени N с №. Без интервал пред запетаята, с интервал след нея.'],
        ['Температура: 22 °C.','Интервал след двоеточието и между числото и °C.'],
        ['Ела по-бързо! Задача: 4 × 6 = 24.','Дефис без интервали и математически знак × вместо x.'],
        ['Вход: 2 €.','Интервал след двоеточието и пред €. Без интервал пред точката.'],
        ['© Клуб „Открития“','Един символ © вместо (C) и правилните български кавички.']
      ]]]],
  ['Финално предизвикателство','Редактирай нови кратки примерни текстове от ученическия вестник. Провери символа и смисъла му, като използваш наученото в мисията.',
    ['g6-symbols','Финална редакция: замени неточните знаци и оправи интервалите.',['editor',
      '"Наука за всички"\nОпит N7: 9 x 3 = 27.\nТемпература:30oC. Вход:4€.',
      [
        ['„Наука за всички“','Нужни са български кавички.'],
        ['Опит № 7: 9 × 3 = 27.','Избери знаците за номер и умножение. Остави интервал след №.'],
        ['Температура: 30 °C. Вход: 4 €.','Провери градуса, еврото и интервалите.']
      ]]],
    ['select','Последна проверка.',[
      ['Как въвеждаш знак, който липсва на клавиатурата?','Чрез библиотеката със символи','Изтривам целия текст','Променям формата на файла'],
      ['При смяна на клавиатурната подредба символът от даден клавиш може да е различен.','Вярно','Невярно'],
      ['Какво правиш, ако избраният шрифт не показва символ?','Избирам подходящ шрифт и проверявам знака','Поставям сходна произволна буква','Запазвам празното място']]]]
];
if(id===4)return [
 ['Лаборатория: завърши афиша','Използвай едновременно размер и обтичане. Наблюдавай как текстът се пренарежда.', ['g6-pictures','Намали снимката до 50% по двете измерения и постави вдясно с обтичане Квадрат.',['final']]],
 ['Финално предизвикателство','Приложи знанията в два нови документа.',
 ['select','Казус 1: училищен вестник.',[['Снимка от D:','Вмъкване от файл','Вмъкване на таблица'],['Текстът трябва да обикаля снимката','Квадрат','Пред текста'],['Ширина 12 cm, височина 8 cm, мащаб 50%','6 cm × 4 cm','6 cm × 8 cm']]],
 ['select','Казус 2: покана за концерт.',[['Илюстрация от готова колекция','Библиотека','Клавиатура'],['Празен край на снимката','Изрязване','Разтягане'],['Описание за екранен четец','Алтернативен текст','Име на шрифта']]]]
];
if(id===5)return [
 ['Лаборатория: последна редакция','Поправи всички точни срещания на името на клуба. Запази другите думи непроменени.',
 ['g6-find','Замени само цели думи Шах с Роботика, като различаваш главни и малки букви.',['replace','Клуб Шах. Шах е в зала 3. Играем шах. Шахматистите тренират.','Шах','Роботика',true,true,'Клуб Роботика. Роботика е в зала 3. Играем шах. Шахматистите тренират.']]],
 ['Финално предизвикателство','Използвай наученото в нова ситуация.',
 ['g6-find','Промени само датата на концерта на 19.12.',['replace','Изложба: 18.12. Концерт: 18.12. Състезание: 18.12.','18.12','19.12',false,false,'Изложба: 18.12. Концерт: 19.12. Състезание: 18.12.']],
 ['select','Последна проверка.',[['Търсиш команда, която не познаваш','Използваш помощта с конкретен термин','Изтриваш документа'],['Искаш да замениш всички точни срещания','Проверяваш настройките и използваш Замени всички','Използваш Печат'],['Грешна замяна','Ctrl+Z','Ctrl+F']]]]
];
const m=entries[id];return m?[
  ['Практическа лаборатория','Приложи наученото в учебен модел. Променяй настройките и наблюдавай работния преглед. Можеш да опитваш отново.', ['grade6-lab','Изпълни заданието',id]],
  ['Финално предизвикателство','Реши тези два нови казуса самостоятелно. Ако се затрудниш, върни се към вече завършените етапи.', ['select','Избери точния отговор.',m.challenge]],
  ...(extraCases.some(r=>r[0]===id)?[['Самостоятелна практика','Приложи наученото в нова ситуация.',['g6-extra','Изпълни новата задача.',id]]]:[])
]:[]}

function renderPictures(host,values){
  const [mode,target,position]=values;
  const make=(p,t,v)=>{const e=document.createElement(t);if(v!==undefined)e.textContent=v;p.append(e);return e;};
  const select=(label,opts)=>{const l=make(host,'label',label);const e=make(l,'select');opts.forEach(v=>{make(e,'option',v).value=v;});return e;};
  const range=(label,min,max,initial)=>{const l=make(host,'label',label);const e=make(l,'input');e.type='range';e.min=min;e.max=max;e.step=5;e.value=initial;const out=make(l,'output',initial+'%');e.addEventListener('input',()=>out.textContent=e.value+'%');return e;};
  const controls=[];
  let source,image,width,height,wrap,pos,crop,lock;
  if(mode==='source'){source=select('Източник',['Избери','От файл','Библиотека']);image=select('Изображение',['Избери']);controls.push(source,image);source.addEventListener('change',()=>{image.replaceChildren();(['Избери',...(source.value==='От файл'?['Пейзаж','Сграда']:source.value==='Библиотека'?['Листо','Звезда']:[])]).forEach(v=>make(image,'option',v).value=v);});}
  if(mode==='size'||mode==='final'){width=range('Ширина',25,100,100);height=range('Височина',25,100,100);const l=make(host,'label');lock=make(l,'input');lock.type='checkbox';lock.checked=true;l.append(' Запази пропорциите');controls.push(width,height,lock);for(const [a,b] of [[width,height],[height,width]])a.addEventListener('input',()=>{if(lock.checked){b.value=a.value;b.parentElement.querySelector('output').textContent=b.value+'%';}});}
  if(mode==='wrap'||mode==='final'){wrap=select('Обтичане',['В ред с текста','Квадрат','Пред текста','Зад текста']);pos=select('Позиция',['Вляво','Вдясно']);controls.push(wrap,pos);}
  if(mode==='crop'){crop=range('Изрязване отляво',0,40,0);controls.push(crop);}
  const paper=make(host,'section');paper.style.cssText='background:#fff;color:#203047;padding:16px;border-radius:8px;max-width:440px;margin:12px auto;min-height:180px;position:relative;overflow:hidden';
  const status=make(host,'p');status.setAttribute('role','status');
  const draw=()=>{paper.replaceChildren();make(paper,'h3','Музей на природата');const kind=image?image.value:'Пейзаж';const w=Number(width?.value||100),h=Number(height?.value||100),c=Number(crop?.value||0);const figure=make(paper,'div');figure.style.cssText='width:'+Math.round(160*w/100*(1-c/100))+'px;height:'+Math.round(100*h/100)+'px;max-width:100%;overflow:hidden;margin:6px;border-radius:4px;';if(kind!=='Избери'){const svg=document.createElementNS('http://www.w3.org/2000/svg','svg');svg.setAttribute('viewBox',c*1.6+' 0 '+(160-c*1.6)+' 100');svg.setAttribute('preserveAspectRatio','none');svg.setAttribute('width','100%');svg.setAttribute('height','100%');svg.setAttribute('role','img');svg.setAttribute('aria-label',kind);const shape=(tag,attrs)=>{const el=document.createElementNS(svg.namespaceURI,tag);Object.entries(attrs).forEach(([k,v])=>el.setAttribute(k,v));svg.append(el);};shape('rect',{width:160,height:100,fill:'#b9e2f5'});if(kind==='Пейзаж'){shape('circle',{cx:125,cy:22,r:12,fill:'#f8c64d'});shape('path',{d:'M0 85 L48 20 L86 75 L112 42 L160 85 V100 H0Z',fill:'#43866b'});shape('path',{d:'M0 82 Q80 60 160 85 V100 H0Z',fill:'#87b65c'});}else if(kind==='Листо'){shape('path',{d:'M25 75 Q25 10 135 15 Q140 90 25 75Z',fill:'#31834c'});shape('path',{d:'M15 88 L115 30',stroke:'#e1f3b6','stroke-width':4});}else if(kind==='Сграда'){shape('rect',{x:40,y:30,width:80,height:70,fill:'#b77755'});shape('rect',{x:70,y:60,width:20,height:40,fill:'#654735'});}else{shape('path',{d:'M80 10 L94 40 L130 40 L102 63 L112 95 L80 75 L48 95 L58 63 L30 40 L66 40Z',fill:'#f8c64d'});}figure.append(svg);}else figure.hidden=true;
  const wrapping=wrap?.value||'В ред с текста';if(wrapping==='Квадрат')figure.style.float=pos.value==='Вдясно'?'right':'left';if(wrapping==='Пред текста'||wrapping==='Зад текста'){figure.style.position='absolute';figure.style.top='65px';figure.style[pos.value==='Вдясно'?'right':'left']='12px';figure.style.opacity=wrapping==='Зад текста'?'.23':'1';if(wrapping==='Пред текста')figure.style.zIndex='2';}
  const p=make(paper,'p','Добре дошли на изложбата! Ще откриете планини, гори и удивителни растения. Разгледайте нашата колекция.');p.style.position='relative';make(paper,'p','Очакваме ви в събота.');status.textContent=kind==='Избери'?'Избери изображение.':('Изображение: '+kind+' · '+w+'% × '+h+'%'+(w===h?' · запазени пропорции':' · нарушени пропорции')+(crop?' · изрязване '+c+'%':''));};
  controls.forEach(e=>{e.addEventListener('input',draw);e.addEventListener('change',draw);});draw();
  const hint=make(host,'details');make(hint,'summary','Подсказка');make(hint,'p',mode==='source'?'Избери първо източника, после изображението.':mode==='size'?'Остави пропорциите заключени и промени ширината.':mode==='crop'?'Плъзгачът скрива част от левия край.':'Избери обтичане и позиция според условието.');
  return ()=>mode==='source'?source.value===target&&image.value===position:mode==='size'?Number(width.value)===target&&Number(height.value)===target:mode==='wrap'?wrap.value===target&&pos.value===position:mode==='crop'?Number(crop.value)===target: Number(width.value)===50&&Number(height.value)===50&&wrap.value==='Квадрат'&&pos.value==='Вдясно';
}

function renderFind(host,data){
 const [mode,original,needle,a,b,c,expected]=data;
 const make=(p,t,v)=>{const e=document.createElement(t);if(v!==undefined)e.textContent=v;p.append(e);return e;};
 const input=(label)=>{const l=make(host,'label',label);l.style.display='block';const e=make(l,'input');e.type='text';e.autocomplete='off';e.style.maxWidth='100%';return e;};
 const check=(label)=>{const l=make(host,'label');l.style.display='block';const e=make(l,'input');e.type='checkbox';l.append(' '+label);return e;};
 const btn=(p,label,fn)=>{const e=make(p,'button',label);e.type='button';e.addEventListener('click',fn);return e;};
 const query=input(mode==='help'?'Търсене в учебната помощ':'Намери');
 const status=make(host,'p');status.setAttribute('role','status');
 if(mode==='help'){
 const articles=[['Само цели думи','При Замяна отвори допълнителните настройки и включи Само цели думи.'],['Съвпадение на регистъра','Включи настройката за главни и малки букви.'],['Печат','Използвай Файл → Печат.']];
 const results=make(host,'div');let chosen='';
 function search(){chosen='';results.replaceChildren();const q=query.value.trim().toLocaleLowerCase('bg');const found=q?articles.filter(x=>(x[0]+' '+x[1]).toLocaleLowerCase('bg').includes(q)):[];status.textContent=found.length+' резултата';found.forEach(x=>btn(results,x[0],()=>{chosen=x[0];status.textContent=x[1];}));}
 query.addEventListener('input',search);btn(host,'Търси',search);const hint=make(host,'details');make(hint,'summary','Подсказка');make(hint,'p','Потърси „цели думи“ и отвори намерената статия.');return ()=>chosen==='Само цели думи';
 }
 const replacement=mode==='replace'?input('Замени с'):null;
 const whole=check('Само цели думи'),matchCase=check('Съвпадение на регистъра');
 let value=original,index=0;const history=[];
 const paper=make(host,'div');paper.style.cssText='background:#fff;color:#203047;padding:16px;border-radius:6px;white-space:pre-wrap;overflow-wrap:anywhere;line-height:1.8;margin:12px 0';
 const word=ch=>!!ch&&/[\p{L}\p{N}_]/u.test(ch);
 function matches(){const q=query.value;if(!q)return [];const src=matchCase.checked?value:value.toLocaleLowerCase('bg');const term=matchCase.checked?q:q.toLocaleLowerCase('bg');const hits=[];let i=0;while((i=src.indexOf(term,i))!==-1){const end=i+term.length;if(!whole.checked||(!word(value[i-1])&&!word(value[end])))hits.push([i,end]);i=end;}return hits;}
 function draw(){const hits=matches();if(index>=hits.length)index=0;paper.replaceChildren();let last=0;hits.forEach(([start,end],i)=>{paper.append(document.createTextNode(value.slice(last,start)));const mark=make(paper,'mark',value.slice(start,end));mark.style.background=i===index?'#fb923c':'#fde68a';mark.style.color='#172033';last=end;});paper.append(document.createTextNode(value.slice(last)));status.textContent='Намерени: '+hits.length+(hits.length?' · текущо: '+(index+1):'');}
 const resetIndex=()=>{index=0;draw();};[query,whole,matchCase].forEach(e=>{e.addEventListener('input',resetIndex);e.addEventListener('change',resetIndex);});
 const bar=make(host,'div');bar.style.cssText='display:flex;flex-wrap:wrap;gap:8px';
 btn(bar,'Следващо',()=>{const h=matches();if(h.length)index=(index+1)%h.length;draw();});
 if(replacement){btn(bar,'Замени',()=>{const h=matches()[index];if(!h)return;history.push(value);value=value.slice(0,h[0])+replacement.value+value.slice(h[1]);draw();});btn(bar,'Замени всички',()=>{const h=matches();if(!h.length)return;history.push(value);for(const [start,end] of h.reverse())value=value.slice(0,start)+replacement.value+value.slice(end);resetIndex();});btn(bar,'Отмени',()=>{if(history.length)value=history.pop();resetIndex();});}
 btn(bar,'Начало',()=>{value=original;history.length=0;query.value='';if(replacement)replacement.value='';whole.checked=false;matchCase.checked=false;resetIndex();});
 const hint=make(host,'details');make(hint,'summary','Подсказка');make(hint,'p',mode==='find'?'Въведи точния текст и настрой търсенето според условието.':'Провери маркираните места преди замяна. При грешка използвай Отмени.');
 draw();return ()=>mode==='find'?query.value===needle&&whole.checked===a&&matchCase.checked===b&&matches().length===c:query.value===needle&&replacement.value===a&&whole.checked===b&&matchCase.checked===c&&value===expected;
}
return {render,renderUnits,renderArchive,renderSymbols,renderPictures,renderFind,renderExtra,stages,entries};
})();
