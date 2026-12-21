(() => {
  const gradeSubjects = {
    9: [
      ['9', 'Информационни технологии'],
      ['programming-9', 'Увод в програмирането'],
      ['programming-course-9', 'Програмиране'],
      ['oop-9', 'Увод в обектно-ориентираното програмиране']
    ],
    10: [
      ['10', 'Информационни технологии'],
      ['software10', 'Увод в разработка на софтуер'],
      ['algorithms-10', 'Увод в алгоритмите и структурите от данни']
    ]
  };
  function searchKey(value) {
    return value.normalize('NFKC').toLocaleLowerCase('bg').replace(/[^\p{L}\p{N}]+/gu, ' ').trim();
  }
  function bindHomeSearch() {
    const input = document.getElementById('home-topic-search');
    const filter = document.getElementById('home-grade-filter');
    const results = document.getElementById('home-topic-results');
    const status = document.getElementById('home-topic-status');
    if (!input || !filter || !results || !status) return;
    const entries = [
      ...Object.entries(resourceBank).filter(([grade]) => grade !== "5" && grade !== "7").flatMap(([grade, topics]) => topics.map(topic => ({
        grade: Number(grade), title: topic.title, unit: topic.unit,
        href: '#resource-' + grade + '-' + topic.id
      }))),
      ...curriculum5.filter(topic => topic && topic.kind !== "ПК" && topic.id !== 1 && topic.id !== 2).map(topic => ({
        grade: 5, title: topic.title, unit: sections5[topic.section],
        href: '#5-lesson-' + topic.id
      })),
      ...vocationalSearchTopics,
      { grade: 5, title: 'Търсене на информация по зададена тема', unit: 'КМИТ · ИУЧ', href: '#iuch-5-search' },
      { grade: 6, title: 'Операционна система и носители на информация. Компютърна текстообработка. Обобщение',
        unit: 'Интерактивно упражнение', href: 'materials/6/pregovor.html' }
    ].map(entry => ({
      ...entry,
      titleKey: searchKey(entry.title),
      search: searchKey(entry.title + ' ' + entry.unit + ' ' + entry.grade + ' клас')
    }));
    const limit = 20;
    function draw() {
      results.replaceChildren();
      const query = searchKey(input.value);
      if (!query) {
        status.textContent = '';
        return;
      }
      const words = query.split(' ');
      const grade = Number(filter.value);
      const matches = entries.filter(entry =>
        (!grade || entry.grade === grade) && words.every(word => entry.search.includes(word)));
      matches.sort((a, b) => Number(b.titleKey.includes(query)) - Number(a.titleKey.includes(query)) ||
        a.grade - b.grade);
      status.textContent = matches.length > limit ? 'Показани са 20 от ' + matches.length + ' теми. Уточни търсенето.' :
        matches.length ? 'Намерени теми: ' + matches.length : 'Няма намерени теми. Опитай с друга дума.';
      for (const entry of matches.slice(0, limit)) {
        const link = document.createElement('a');
        link.className = 'topic-row study-search-result';
        link.href = entry.href;
        const text = document.createElement('span');
        text.className = 'topic-title';
        const title = document.createElement('strong');
        title.textContent = entry.title;
        const context = document.createElement('small');
        context.textContent = entry.grade + '. клас · ' + entry.unit;
        const arrow = document.createElement('span');
        arrow.textContent = '→';
        arrow.setAttribute('aria-hidden', 'true');
        text.append(title, context);
        link.append(text, arrow);
        results.append(link);
      }
    }
    input.addEventListener('input', draw);
    filter.addEventListener('change', draw);
  }
  function renderSubjects(grade) {
    document.getElementById('main').innerHTML = `
      <section class="hero study-heading"><h1>Предмети за ${grade}. клас</h1></section>
      <section class="topic-section"><div class="topic-list">${gradeSubjects[grade].map(([route, label]) =>
        `<a class="topic-row" href="#${route}"><span class="topic-code" aria-hidden="true">↳</span>
        <span class="topic-title"><strong>${label}</strong></span><span aria-hidden="true">→</span></a>`).join('')}
      </div></section>${footer()}`;
  }
  const previous = render;
  render = function () {
    if (location.hash === '#programming-10') history.replaceState(null, '', '#programming-course-9');
    previous();
    const route = location.hash.slice(1);
    for (const grade of Object.keys(gradeSubjects)) {
      const shortcut = [...document.querySelectorAll('#nav button')].find(
        button => button.textContent.trim().startsWith(grade + '. клас'));
      if (shortcut) {
        shortcut.onclick = () => { location.hash = 'extra-' + grade; };
        shortcut.classList.toggle('active', route === grade || route === 'extra-' + grade);
      }
    }
    if (!route || ['home', 'resources'].includes(route)) {
      for (const link of document.querySelectorAll('a.class-card[href="#9"], a.class-card[href="#10"], a.study-grade-row[href="#9"], a.study-grade-row[href="#10"]')) {
        link.href = '#extra-' + link.hash.slice(1);
      }
    }
    if (!route || route === 'home') {
      document.querySelector('#main .quick-links > a[href="#resources"]')?.parentElement.remove();
      for (const button of document.querySelectorAll('#nav button')) {
        if (/^\d+\. клас/.test(button.textContent.trim()) || button.hasAttribute('data-resources')) {
          button.classList.add('home-secondary-nav');
        }
      }
      bindHomeSearch();
      return;
    }
    const subjectGrade = route.match(/^extra-(9|10)$/)?.[1];
    if (subjectGrade) {
      document.body.classList.remove('lesson-focus');
      renderSubjects(subjectGrade);
      return;
    }
    const grade = route === 'curriculum-5' || /^5-lesson-\d+$/.test(route) ? '5' : route;
    if (/^(3|4|5|6|7|8|9|10)$/.test(grade) ||
        /^(programming-9|programming-course-9|oop-9|algorithms-10|software10|iuch-5|iuch-6)$/.test(route)) {
      document.body.classList.remove('lesson-focus');
      document.querySelector('#main > .focus-tools')?.remove();
    }
    if (route === 'programming-9' || route === 'oop-9' || route === 'software10') {
      const footer = document.querySelector('#main > footer');
      const legacy = route === 'software10' ? [[10, 0], [10, 1]] :
        route === 'oop-9' ? [[9, 1]] : [[9, 0]];
      if (footer) footer.insertAdjacentHTML('beforebegin',
        '<section class="topic-content"><h2>Допълнителни задачи</h2>' +
        legacy.map(([classNumber, index]) =>
          lessonMarkup(lessons[classNumber][index], index, classNumber)).join('') + '</section>');
    }
    if (!/^(3|4|5|6|7|8|9|10)$/.test(grade)) return;

    const main = document.getElementById('main');
    const hero = main.querySelector(':scope > .hero');
    const results = main.querySelector('#topic-results, #curriculum-results');
    if (!hero || !results) return;
    if (gradeSubjects[grade]) {
      const heading = hero.querySelector('h1');
      heading.textContent = 'Информационни технологии · ' + grade + '. клас';
      const link = document.createElement('a');
      link.href = '#extra-' + grade;
      link.textContent = 'Всички предмети за ' + grade + '. клас →';
      hero.prepend(link);
    }

    const toolbar = main.querySelector(':scope > .topic-tools, :scope > .section-head');
    const footer = main.querySelector(':scope > footer');
    const extras = [...main.children].filter(element =>
      element !== hero && element !== footer &&
      element !== results && element !== toolbar &&
      !element.matches('#topic-result-count, .game-help'));

    const electiveGrade = grade === '5' || grade === '6';
    if (!extras.length && !electiveGrade) return;
    const section = document.createElement('details');
    section.className = 'topic-section study-extras';
    section.id = 'class-extras';
    const title = document.createElement('summary');
    title.textContent = 'Допълнителни упражнения и материали';
    section.append(title, ...extras);
    if (electiveGrade) {
      const row = document.createElement('div');
      row.className = 'quick-links study-elective';
      const link = document.createElement('a');
      link.href = '#iuch-' + grade;
      link.textContent = 'ИУЧ за ' + grade + '. клас →';
      row.append(link);
      results.before(row);
    }
    results.after(section);
  };
  render();
})();
