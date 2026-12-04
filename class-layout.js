(() => {
  const previous = render;
  render = function () {
    previous();
    const route = location.hash.slice(1);
    const grade = route === 'curriculum-5' ? '5' : route;
    if (!/^(3|4|5|6|7|8|9|10)$/.test(grade)) return;

    const main = document.getElementById('main');
    const hero = main.querySelector(':scope > .hero');
    const results = main.querySelector('#topic-results, #curriculum-results');
    if (!hero || !results) return;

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
