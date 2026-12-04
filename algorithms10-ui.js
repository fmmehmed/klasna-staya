(() => {
  const subject = 'Увод в алгоритмите и структурите от данни';
  const base = '#algorithms-10-lesson-';
  const topics = algorithms10.flatMap(([unit, rows]) =>
    rows.map(([id, title, theory, example, prompt, answer, practice, alternatives]) =>
      ({ id, title, theory, example, prompt, answer, practice, alternatives, unit })));

  const extra = [
    { title: 'Дебъгване на цикъл', href: '#csharp-topic-22' },
    { title: 'Двумерни масиви', href: '#csharp-topic-23' },
    { title: 'Речници и хеш-таблици', href: '#csharp-topic-24' }
  ];

  vocationalSearchTopics.push(...topics.map(({ id, title, unit }) =>
    ({ grade: 10, title, unit, href: base + id })));

  function catalog(main) {
    main.querySelector('.lesson-visual')?.remove();
    const search = main.querySelector('#cs-search');
    const filter = main.querySelector('#cs-group');
    const status = main.querySelector('#cs-count');
    const results = main.querySelector('#cs-topics');
    if (!search || !filter || !status || !results) return;
    search.placeholder = 'Търси тема по алгоритми…';
    search.setAttribute('aria-label', 'Търси тема по алгоритми');
    filter.setAttribute('aria-label', 'Избери раздел');
    filter.replaceChildren(new Option('Всички раздели', ''), ...algorithms10.map(([unit]) => new Option(unit, unit)));
    function draw() {
      const words = search.value.toLocaleLowerCase('bg').trim().split(/\s+/);
      const matching = topics.filter(topic => (!filter.value || topic.unit === filter.value) &&
        words.every(word => (topic.title + ' ' + topic.unit + ' ' + topic.theory).toLocaleLowerCase('bg').includes(word)));
      status.textContent = matching.length ? 'Теми: ' + matching.length : 'Няма теми по тези критерии.';
      results.innerHTML = algorithms10.map(([unit], index) => {
        const rows = matching.filter(topic => topic.unit === unit);
        if (!rows.length) return '';
        return `<section class="topic-section"><h2>${index + 1}. ${unit}</h2><div class="topic-list">
          ${rows.map(topic => `<a class="topic-row study-search-result" href="${base + topic.id}">
            <span class="topic-title"><strong>${topic.title}</strong></span><span aria-hidden="true">→</span></a>`).join('')}
          </div></section>`;
      }).join('');
    }
    search.oninput = filter.onchange = draw;
    draw();
    main.querySelector(':scope > .topic-source')?.remove();
    const optional = document.createElement('details');
    optional.className = 'topic-section study-extras';
    optional.innerHTML = `<summary>Допълнителни теми по C#</summary><div class="quick-links">
      ${extra.map(topic => `<a href="${topic.href}">${topic.title}</a>`).join('')}</div>`;
    results.after(optional);
  }

  function lesson(main, topic) {
    document.body.classList.remove('lesson-focus');
    const following = topics[topics.indexOf(topic) + 1];
    const answers = topic.alternatives ? [...topic.alternatives, topic.answer].sort((a, b) => a.localeCompare(b, 'bg')) : null;
    main.innerHTML = `
      <a href="#algorithms-10">← Всички теми по алгоритми</a>
      <section class="hero study-heading" style="margin-top:16px">
        <div class="eyebrow">10. клас · ${topic.unit}</div><h1>${topic.title}</h1>
      </section>
      <section class="topic-content"><h2>Разучи</h2><p>${topic.theory}</p>
        <h3>Решен пример</h3><p>${topic.example}</p></section>
      <form class="topic-content"><h2>Провери разбирането си</h2>
        <label for="algorithm-answer">${topic.prompt}</label>
        <div class="topic-tools">${answers
          ? `<select id="algorithm-answer" required><option value="">Избери отговор</option>
            ${answers.map((answer, i) => `<option value="${i}">${answer}</option>`).join('')}</select>`
          : '<input class="search" id="algorithm-answer" type="text" inputmode="numeric" required>'}
        <button type="submit" class="action">Провери</button></div><p role="status"></p>
        ${following ? `<a href="${base + following.id}" hidden>Следваща тема →</a>` : ''}
      </form>
      ${topic.id === 'bubble-sort-lesson' ? '<p><a class="play-link" href="#bubble-sort">Отвори мисията за сортиране →</a></p>' : ''}
      <details class="topic-content study-extras"><summary>Практика в C# (по желание)</summary>
        <p>${topic.practice}</p></details>${footer()}`;
    const form = main.querySelector('form');
    const answer = form.querySelector('#algorithm-answer');
    const feedback = form.querySelector('[role="status"]');
    const next = form.querySelector('a');
    const key = 'klasna-staya/algorithms10/' + topic.id;
    function unlock() {
      if (next) next.hidden = false;
    }
    try { if (localStorage.getItem(key) === '1') unlock(); } catch {}
    form.addEventListener('submit', event => {
      event.preventDefault();
      const value = answers && answer.value !== '' ? answers[Number(answer.value)] : answer.value.trim();
      if (value !== topic.answer) {
        feedback.textContent = 'Опитай отново. Проследи стъпките от решеното обяснение с новите данни.';
        return;
      }
      feedback.textContent = 'Верен отговор.';
      unlock();
      try { localStorage.setItem(key, '1'); } catch {}
    });
  }

  const previous = render;
  render = function () {
    previous();
    const route = location.hash;
    const main = document.getElementById('main');
    if (route === '#algorithms-10') catalog(main);
    else if (route.startsWith(base)) {
      const topic = topics.find(entry => entry.id === route.slice(base.length));
      if (topic) lesson(main, topic);
    }
  };
  render();
})();
