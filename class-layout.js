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
  function renderSubjects(grade) {
    document.getElementById('main').innerHTML = `
      <section class="hero"><h1>Предмети за ${grade}. клас</h1></section>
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
      for (const link of document.querySelectorAll('a.class-card[href="#9"], a.class-card[href="#10"]')) {
        link.href = '#extra-' + link.hash.slice(1);
      }
    }
    const subjectGrade = route.match(/^extra-(9|10)$/)?.[1];
    if (subjectGrade) {
      renderSubjects(subjectGrade);
      return;
    }
    const grade = route === 'curriculum-5' ? '5' : route;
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
    const section = document.createElement('section');
    section.className = 'topic-section';
    section.id = 'class-extras';
    const title = document.createElement('h2');
    title.textContent = 'Допълнителни упражнения и материали';
    section.append(title, ...extras);
    if (electiveGrade) {
      const row = document.createElement('div');
      row.className = 'quick-links';
      const link = document.createElement('a');
      link.href = '#iuch-' + grade;
      link.textContent = 'Към ИУЧ за ' + grade + '. клас →';
      row.append(link);
      section.append(row);
    }
    results.after(section);
  };
  render();
})();
