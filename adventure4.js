(() => {
  const previous = render;
  const make = (parent, tag, text, className) => {
    const node = document.createElement(tag);
    if (text) node.textContent = text;
    if (className) node.className = className;
    parent.append(node);
    return node;
  };
  function button(parent, text, action) {
    const node = make(parent, 'button', text, 'choice');
    node.type = 'button';
    node.addEventListener('click', action);
    return node;
  }

  function activity(host, task, index) {
    const [type, instruction, values] = task;
    make(host, 'h3', instruction);
    const answers = make(host, 'div', '', 'quest-answers');
    if (type === 'grade6-lab') return grade6Lab.render(answers, values);
    if (type === 'g6-units') return grade6Lab.renderUnits(answers, values);
    if (type === 'g6-archive') return grade6Lab.renderArchive(answers, values);
    if (type === 'g6-extra') return grade6Lab.renderExtra(answers, values);
    if (type === 'g6-find') return grade6Lab.renderFind(answers, values);
    if (type === 'g6-pictures') return grade6Lab.renderPictures(answers, values);
    if (type === 'g6-symbols') return grade6Lab.renderSymbols(answers, values);
    if (type === 'code') {
      const [source, exercise] = values;
      make(make(answers, 'pre'), 'code', source);
      return activity(answers, exercise, index);
    }
    if (type === 'chart') {
      const [unit, rows, questions] = values;
      const chart = make(answers, 'figure', '', 'quest-chart');
      const maximum = Math.max(...rows.map(([, value]) => value));
      rows.forEach(([label, value]) => {
        const row = make(chart, 'div', '', 'quest-chart-row');
        make(row, 'span', label);
        const bar = make(row, 'meter');
        bar.min = 0;
        bar.max = maximum;
        bar.value = value;
        bar.setAttribute('aria-hidden', 'true');
        make(row, 'span', value + ' ' + unit);
      });
      return activity(answers, questions, index);
    }
    if (type === 'trace') {
      const [variable, start, events, expected] = values;
      let position = 0;
      let value = start;
      const transcript = make(answers, 'ol');
      const status = make(answers, 'p');
      status.setAttribute('role', 'status');
      status.textContent = variable + ' = ' + value;
      const run = button(answers, 'Изпълни следващото събитие', () => {
        const [label, operation, amount] = events[position++];
        value = operation === 'set' ? amount : value + amount;
        make(transcript, 'li', label + ' · ' + variable + ' = ' + value);
        status.textContent = 'Изпълнени събития: ' + position + ' от ' + events.length;
        run.disabled = position === events.length;
        answer.disabled = !run.disabled;
      });
      const row = make(answers, 'label', 'Крайна стойност на „' + variable + '“');
      const answer = make(row, 'input');
      answer.type = 'text';
      answer.inputMode = 'numeric';
      answer.disabled = true;
      return () => position === events.length && answer.value.trim() !== '' && Number(answer.value) === expected;
    }
    if (type === 'switches') {
      const [labels, configurations, rule] = values;
      let round = 0;
      const scenario = make(answers, 'p');
      const controls = labels.map(label => {
        const row = make(answers, 'label');
        const input = make(row, 'input');
        input.type = 'checkbox';
        make(row, 'span', label);
        return input;
      });
      const status = make(answers, 'p');
      status.setAttribute('role', 'status');
      const run = button(answers, 'Изпробвай настройката', () => {
        const state = controls.map(input => input.checked);
        if (!configurations[round][1](state)) {
          status.textContent = 'Резултат: ' + rule(state) + '. Сравни с указанието и настрой отново.';
          return;
        }
        round++;
        status.textContent = 'Резултат: ' + rule(state) + ' · успешен опит ' + round + ' от ' + configurations.length;
        if (round === configurations.length) {
          scenario.textContent = 'Всички настройки са проверени.';
          controls.forEach(input => { input.disabled = true; });
          run.disabled = true;
        } else {
          scenario.textContent = configurations[round][0];
        }
      });
      scenario.textContent = configurations[0][0];
      return () => round === configurations.length;
    }
    if (type === 'roll') {
      const [minimum, maximum, rounds, asked] = values;
      const rolls = [];
      const record = make(answers, 'output', 'Дневникът е празен.', 'quest-roll-record');
      record.setAttribute('aria-live', 'polite');
      const roll = button(answers, 'Изтегли число', () => {
        rolls.push(minimum + Math.floor(Math.random() * (maximum - minimum + 1)));
        record.textContent = rolls.join(' · ');
        roll.disabled = rolls.length === rounds;
        fields.forEach(input => { input.disabled = rolls.length < rounds; });
      });
      const fields = asked.map(([label]) => {
        const row = make(answers, 'label', label);
        const input = make(row, 'input');
        input.type = 'text';
        input.inputMode = 'numeric';
        input.disabled = true;
        return input;
      });
      const statistics = {
        sum: () => rolls.reduce((total, number) => total + number, 0),
        min: () => Math.min(...rolls),
        max: () => Math.max(...rolls),
        width: () => Math.max(...rolls) - Math.min(...rolls),
        unique: () => new Set(rolls).size
      };
      return () => rolls.length === rounds && asked.every(([, operation], i) =>
        fields[i].value.trim() !== '' && Number(fields[i].value) === statistics[operation]());
    }
    if (type === 'total') {
      const [required, budget, items] = values;
      const status = make(answers, 'output', '0 избрани · сбор 0');
      status.setAttribute('aria-live', 'polite');
      const selected = new Set();
      items.forEach(([label], i) => {
        const control = button(answers, label, () => {
          if (selected.has(i)) selected.delete(i);
          else selected.add(i);
          control.setAttribute('aria-pressed', String(selected.has(i)));
          status.textContent = selected.size + ' избрани · сбор ' + total();
        });
        control.setAttribute('aria-pressed', 'false');
      });
      const total = () => [...selected].reduce((sum, i) => sum + items[i][1], 0);
      return () => selected.size === required && total() === budget;
    }
    if (type === 'branch') {
      const [conditions, actions, correct, tests] = values;
      const fields = [conditions, actions, actions].map((options, i) => {
        const row = make(answers, 'label', ['Условие', 'При истина', 'При лъжа'][i]);
        const select = make(row, 'select');
        make(select, 'option', 'Избери').value = '';
        options.forEach(([label], n) => { make(select, 'option', label).value = String(n); });
        return select;
      });
      const results = make(answers, 'ul');
      results.setAttribute('aria-live', 'polite');
      let tested = false;
      const selected = () => fields.map(field => field.value === '' ? -1 : Number(field.value));
      button(answers, 'Пусни тестовете', () => {
        results.replaceChildren();
        const [condition, yes, no] = selected();
        if ([condition, yes, no].includes(-1)) {
          make(results, 'li', 'Попълни и трите полета.');
          return;
        }
        tested = true;
        tests.forEach(([description, input, expected]) => {
          const [label, operator, boundary] = conditions[condition];
          const passes = operator === '>' ? input > boundary :
            operator === '<' ? input < boundary : input === boundary;
          const action = actions[passes ? yes : no][0];
          make(results, 'li', description + ' · вход ' + input + ' · ' + label + ' е ' +
            (passes ? 'истина' : 'лъжа') + ' · ' + action +
            (action === expected ? ' ✓' : ' · очакваме „' + expected + '“'));
        });
      });
      fields.forEach(field => field.addEventListener('change', () => {
        tested = false;
        results.replaceChildren();
      }));
      return () => tested && selected().every((value, i) => value === correct[i]);
    }
    if (type === 'grid') {
      const [icon, goal, obstacles, limit] = values;
      const directions = [
        ['↑', 'Нагоре', 0, -1], ['↓', 'Надолу', 0, 1],
        ['←', 'Наляво', -1, 0], ['→', 'Надясно', 1, 0]
      ];
      const board = make(answers, 'div', '', 'quest-grid');
      board.setAttribute('aria-hidden', 'true');
      const cells = Array.from({ length: 16 }, () => make(board, 'span'));
      const program = make(answers, 'output');
      program.setAttribute('aria-live', 'polite');
      const status = make(answers, 'p');
      status.setAttribute('role', 'status');
      const controls = make(answers, 'div', '', 'quest-grid-controls');
      const queue = [];
      const at = (point, x, y) => point[0] === x && point[1] === y;
      const blocked = (x, y) => obstacles.some(point => at(point, x, y));
      const position = (x, y) => 'колона ' + (x + 1) + ', ред ' + (y + 1);
      let passed = false;
      let running = false;
      const draw = (x, y) => cells.forEach((cell, index) => {
        const col = index % 4;
        const row = Math.floor(index / 4);
        cell.textContent = col === x && row === y ? icon :
          at(goal, col, row) ? '🏁' : blocked(col, row) ? '■' : '·';
      });
      const refresh = () => {
        program.textContent = 'Програма (' + queue.length + '/' + limit + '): ' +
          (queue.map(([arrow]) => arrow).join(' ') || 'празна');
        moves.forEach(control => { control.disabled = running || queue.length === limit; });
        undo.disabled = run.disabled = running || !queue.length;
      };
      const reset = () => {
        passed = false;
        draw(0, 0);
        status.textContent = 'Старт: колона 1, ред 1. Цел: ' + position(...goal) +
          '. Препятствия: ' + obstacles.map(point => position(...point)).join('; ') + '.';
        refresh();
      };
      const moves = directions.map(direction => button(controls, direction[0] + ' ' + direction[1], () => {
        queue.push(direction);
        reset();
      }));
      const undo = button(controls, 'Махни последната команда', () => {
        queue.pop();
        reset();
      });
      const run = button(controls, 'Изпълни маршрута', async () => {
        let x = 0;
        let y = 0;
        running = true;
        reset();
        for (const [i, [, label, dx, dy]] of queue.entries()) {
          await new Promise(resolve => setTimeout(resolve, 320));
          if (!board.isConnected) break;
          const nextX = x + dx;
          const nextY = y + dy;
          if (nextX < 0 || nextY < 0 || nextX > 3 || nextY > 3 || blocked(nextX, nextY)) {
            status.textContent = 'Стъпка ' + (i + 1) + ' („' + label + '“) е блокирана. Промени програмата.';
            break;
          }
          x = nextX;
          y = nextY;
          draw(x, y);
          status.textContent = 'Стъпка ' + (i + 1) + ': ' + position(x, y) + '.';
          if (i === queue.length - 1) {
            passed = at(goal, x, y);
            status.textContent += passed ? ' Целта е достигната!' : ' Сравни крайната позиция с целта.';
          }
        }
        running = false;
        refresh();
      });
      reset();
      return () => passed && !running;
    }
    if (type === 'route') {
      const [target, commands, moves, icon = '🚀'] = values;
      let position = 0;
      let used = 0;
      const track = make(answers, 'div', '', 'quest-track');
      const marker = make(track, 'span', icon);
      marker.setAttribute('aria-hidden', 'true');
      const status = make(answers, 'p');
      status.setAttribute('role', 'status');
      const draw = () => {
        marker.style.left = (position / 60 * 100) + '%';
        status.textContent = 'Позиция ' + position + ' · цел ' + target +
          ' · използвани команди ' + used + ' от ' + moves;
      };
      commands.forEach(command => button(answers, 'Премести с ' + command, () => {
        if (used >= moves || position + command < 0 || position + command > 60) return;
        position += command;
        used++;
        draw();
      }));
      button(answers, 'Върни куриера на старта', () => { position = used = 0; draw(); });
      draw();
      return () => position === target && used === moves;
    }
    if (type === 'order') {
      let queue = [];
      const draw = () => {
        answers.replaceChildren();
        const list = make(answers, 'ol');
        queue.forEach(i => make(list, 'li', values[i]));
        [...values.keys()].reverse().forEach(i => {
          if (!queue.includes(i)) button(answers, values[i], () => { queue.push(i); draw(); });
        });
        if (queue.length) button(answers, 'Върни последната стъпка', () => { queue.pop(); draw(); });
      };
      draw();
      return () => queue.length === values.length && queue.every((i, k) => i === k);
    }
    if (type === 'select') {
      const fields = values.map(([label, correct, ...others], i) => {
        const row = make(answers, 'label', label);
        const input = make(row, 'select');
        make(input, 'option', 'Избери отговор').value = '';
        const options = [correct, ...others];
        const offset = (index + i + 1) % options.length;
        [...options.slice(offset), ...options.slice(0, offset)].forEach(value => {
          make(input, 'option', value).value = value;
        });
        return [input, correct];
      });
      return () => fields.every(([input, correct]) => input.value === correct);
    }
    if (type === 'kit') {
      const fields = values.map(([label, correct]) => {
        const row = make(answers, 'label');
        const input = make(row, 'input');
        input.type = 'checkbox';
        make(row, 'span', label);
        return [input, correct];
      });
      return () => fields.every(([input, correct]) => input.checked === Boolean(correct));
    }
    if (type === 'symbols') {
      const symbols = [
        ['°', 'градус'], ['©', 'авторско право'], ['€', 'евро'], ['§', 'параграф']
      ];
      const fields = values.map(([label, correct]) => {
        const field = make(answers, 'div');
        const row = make(field, 'label', label);
        const input = make(row, 'input');
        input.type = 'text';
        input.autocomplete = 'off';
        const palette = make(field, 'details');
        make(palette, 'summary', 'Вмъкване на символ');
        const controls = make(palette, 'div', '', 'quest-grid-controls');
        for (const [symbol, name] of symbols) {
          const control = button(controls, symbol, () => {
            input.value = symbol;
            palette.open = false;
            input.focus();
          });
          control.setAttribute('aria-label', symbol + ' · ' + name);
        }
        return [input, correct];
      });
      return () => fields.every(([input, correct]) => input.value.trim() === correct);
    }
    const fields = values.map(([label, correct]) => {
      const row = make(answers, 'label', label);
      const input = make(row, 'input');
      input.type = 'text';
      input.inputMode = /^-?\d+$/.test(correct) ? 'numeric' : 'text';
      input.autocomplete = 'off';
      return [input, correct];
    });
    const normalize = value => String(value).trim().toLocaleLowerCase('bg').replace(/\s+/g, ' ');
    return () => fields.every(([input, correct]) => type === 'exact'
      ? input.value.trim() === correct
      : normalize(input.value) === normalize(correct));
  }

  document.addEventListener('keydown', event => {
    if (event.key === 'Escape') {
      document.querySelector('#main.quest-expanded .focus-tools button')?.click();
    }
  });

  render = function () {
    previous();
    const main = document.getElementById('main');
    main.classList.remove('quest-expanded');
    const route = location.hash.match(/^#resource-(3|4|5|6|7|8|9|10)-(\d+)$/);
    const software = location.hash.match(/^#software10-(\d+)$/);
    const csharp = location.hash.match(/^#csharp-topic-(\d+)$/);
    if (!route && !software && !csharp) return;
    const professional = software || csharp;
    const originalHero = main.querySelector('.hero');
    const grade = route?.[1] ?? (csharp ? originalHero?.dataset.grade || '9' : '10');
    const backLink = main.querySelector(':scope > a[href^="#"]');
    const id = Number(route?.[2] ?? professional[1]);
    const adventures = { 3: grade3Adventures, 4: grade4Adventures, 5: grade5Adventures, 6: grade6Adventures, 7: grade7Adventures, 8: grade8Adventures, 9: grade9Adventures, 10: grade10Adventures };
    const mission = (software ? software10Adventures : csharp ? csharpAdventures : adventures[grade])[id];
    if (!mission) return;
    const topicTitle = professional ? originalHero?.querySelector('h1')?.textContent : resourceBank[grade].find(t => t.id === id)?.title;
    const old = main.querySelector(professional ? '.adventure-shell' : '.resource-adventure,.castle');
    if (!topicTitle || !old) return;
    let optional = main.querySelector('.optional-practice');
    if (professional) {
      optional = document.createElement('details');
      optional.className = 'topic-content optional-practice';
      make(optional, 'summary', 'Материали и практика във Visual Studio (по желание)');
      const sections = [...main.querySelectorAll('.topic-content')].filter(section =>
        !section.parentElement.closest('.topic-content'));
      optional.append(...sections);
      originalHero.remove();
    }
    if (!optional) return;
    const [title, icon, intro, ending, missionStages] = mission;
    const consoleExample = csharp && optional.querySelector('#cs-download')?.closest('.topic-content');
    const consoleAnswer = csharp && optional.querySelector('#cs-answer')?.closest('.topic-content')
      ?.querySelector('.topic-solutions');
    const stages = [...missionStages];
    if (route && grade === '6') stages.push(...grade6Lab.stages(id));
    if (consoleExample && consoleAnswer) {
      stages.push([
        'Проверка с конзолен пример',
        consoleExample.querySelector('p').textContent,
        ['code', 'Проследи присвояванията и извикванията в реда на изпълнение.', [
          consoleExample.querySelector('code').textContent,
          ['text', 'Въведи очаквания изход. Раздели отделните редове с интервал.', [
            ['Изход', consoleAnswer.querySelector('pre').textContent]
          ]]
        ]]
      ]);
    }
    const finalCase = professional && professionalPractice(Boolean(software), id);
    if (finalCase) stages.push(finalCase);
    const root = document.createElement('section');
    root.className = 'quest4';
    old.replaceWith(root);
    const fullscreen = main.querySelector('.focus-tools button');
    if (fullscreen) {
      fullscreen.setAttribute('aria-pressed', 'false');
      fullscreen.onclick = () => {
        const expanded = main.classList.toggle('quest-expanded');
        fullscreen.textContent = expanded ? 'Изход от цял екран' : '⛶ Цял екран';
        fullscreen.setAttribute('aria-pressed', String(expanded));
        if (expanded) main.scrollTop = 0;
      };
    }
    const key = (software ? 'klasna-staya/software10/v1/' : csharp ? 'klasna-staya/csharp/v1/' :
      'klasna-staya/adventure' + grade + (route && grade === '4' ? '/v2/' :
        route && grade === '6' && id >= 1 && id <= 29 ? (id <= 5 ? '/v2/' : '/v3/') : '/v1/')) + id;
    let done = 0;
    try {
      const value = Number(localStorage.getItem(key));
      if (Number.isInteger(value) && value >= 0 && value <= stages.length) done = value;
    } catch {}
    const hero = make(root, 'header', '', 'quest-hero');
    const visual = make(hero, 'span', icon, 'quest-visual');
    visual.setAttribute('aria-hidden', 'true');
    if (grade === '3' && id >= 1 && id <= 16) {
      hero.classList.add('quest-hero-illustrated');
      const art = make(visual, 'img', '', 'quest-cover');
      art.src = 'adventure3-covers.webp';
      art.alt = '';
      art.decoding = 'async';
      art.style.left = -((id - 1) % 4) * 100 + '%';
      art.style.top = -Math.floor((id - 1) / 4) * 100 + '%';
      art.addEventListener('error', () => art.hidden = true, { once: true });
    }
    const heading = make(hero, 'div');
    make(heading, 'p', grade + '. клас · ' + topicTitle);
    make(heading, 'h1', title);
    make(heading, 'p', intro);
    if (route && grade === '6') {
      const guide = make(root, 'details', '', 'quest-guide');
      make(guide, 'summary', 'Как ще работим');
      guide.open = done === 0;
      make(guide, 'p', id>=30 ? 'Прочети теорията, реши казусите, подреди работния план и изпълни самостоятелното задание. При грешка опитай отново. Напредъкът се запазва в този браузър.' : 'Прочети краткото обяснение и реши задачите във всеки етап. При грешка опитай отново. След основните упражнения ще работиш с практическа симулация и ще решиш два нови казуса. Напредъкът се запазва в този браузър.');
      make(guide, 'p', 'Всичко в мисията работи в браузъра. Допълнителните задачи в истински програми са достъпни под урока.');
      if (id === 1) make(guide, 'p', 'Предвиди около 30–35 минути. Работи последователно: битове и байтове, преобразуване, сравняване, капацитет и избор на файлове.');
      else if (id === 2) make(guide, 'p', 'Предвиди около 30–35 минути. Разгледай операционните системи и носителите, изследвай файловете, експортирай покана и създай проверено резервно копие.');
      else if (id === 5) make(guide, 'p', 'Предвиди около 30–35 минути. Намери точните срещания, редактирай бюлетина и използвай учебната помощ.');
      else if (id === 4) make(guide, 'p', 'Предвиди около 30–35 минути. Вмъкни изображения, настрой размер, обтичане и изрязване, след което завърши афиша.');
      else if (id === 3) make(guide, 'p', 'Предвиди около 30–35 минути. Упражни клавиатурата, библиотеката със символи и редактирането на текст. Накрая възстанови цяла покана.');
    }
    if (route && grade === '4') {
      const guide = make(root, 'details', '', 'quest-guide quest-guide-junior');
      make(guide, 'summary', '🧭 Как се изпълнява мисията');
      guide.open = done === 0;
      make(guide, 'p', 'Премини през шест кратки етапа. Прочети обяснението, разгледай примера и реши задачите. Следващият етап се отключва само при верни отговори.');
      make(guide, 'p', 'При грешка можеш да опитваш отново и да отвориш подсказката. Напредъкът се пази в този браузър, а бутонът „Започни отначало“ е винаги достъпен.');
      make(guide, 'p', 'Ориентировъчно време: 25–30 минути. Всички задължителни задачи се изпълняват директно тук.');
    }
    if (professional) {
      const guide = make(root, 'details', '', 'quest-guide');
      make(guide, 'summary', 'Какво трябва да знаеш и как да започнеш');
      guide.open = done === 0;
      const body = make(guide, 'div');
      if (csharp && consoleExample) {
        make(body, 'h2', 'Основни понятия');
        make(body, 'p', consoleExample.querySelector('p').textContent);
        make(body, 'p', 'Записвай междинните стойности на променливите, когато се променят. При условие първо запиши true или false и проследи само избрания клон. Накрая запиши точно какво се отпечатва.');
        const example = make(body, 'details');
        make(example, 'summary', 'Код за проследяване');
        make(make(example, 'pre'), 'code', consoleExample.querySelector('code').textContent);
      }
      if (software) {
        const sections = [...optional.children];
        const sectionByHeading = title => sections.find(section =>
          section.querySelector('h2')?.textContent === title);
        const theory = sectionByHeading('Основни понятия');
        if (theory) {
          make(body, 'h2', 'Основни понятия');
          make(body, 'p', theory.querySelector('p').textContent);
          const explanation = theory.querySelector('.learn-note');
          if (explanation) body.append(explanation.cloneNode(true));
        }
        const demo = sectionByHeading('Практическа работа – стъпка по стъпка');
        if (demo) {
          const example = make(body, 'details');
          make(example, 'summary', 'Разгледай начален пример и очакван резултат');
          make(example, 'p', demo.querySelector('p').textContent);
          make(make(example, 'pre'), 'code', demo.querySelector('pre').textContent);
          const expected = [...demo.querySelectorAll('h3')].find(h => h.textContent === 'Очакван резултат');
          if (expected?.nextElementSibling) {
            make(example, 'h3', 'Очакван резултат');
            make(example, 'p', expected.nextElementSibling.textContent);
          }
        }
      }
      make(body, 'p', 'Във всеки етап реши задачите и натисни „Провери решението“. В края използвай решеното обяснение, за да провериш нов казус. Всички задължителни отговори се подават тук в браузъра.');
    }
    const layout = make(root, 'div', '', 'quest-layout');
    const panel = make(layout, 'section', '', 'quest-panel');
    const journal = make(layout, 'aside', '', 'quest-journal');
    make(journal, 'h2', 'Дневник на мисията');
    const progress = make(journal, 'progress');
    progress.max = stages.length;
    progress.setAttribute('aria-label', 'Завършени етапи');
    const count = make(journal, 'p');
    const list = make(journal, 'ol');
    make(journal, 'p', 'Дневникът се пази в този браузър.');
    function restartLesson() {
      if (!confirm('Да започнем ли урока отначало? Напредъкът само за този урок ще бъде изтрит.')) return;
      done = 0;
      try { localStorage.removeItem(key); } catch {}
      draw(0, true);
    }
    if (route && ['4','5','6'].includes(grade)) button(journal, '↻ Започни отначало', restartLesson);
    root.append(optional);

    const topicPrefix = software ? '#software10-' : csharp ? '#csharp-topic-' : '#resource-' + grade + '-';
    const nextTopic = [...main.querySelectorAll('.topic-next a')].find(link =>
      link.getAttribute('href').startsWith(topicPrefix) &&
      !link.textContent.trim().startsWith('←'));

    function drawJournal(index) {
      progress.value = done;
      if (nextTopic) nextTopic.hidden = done < stages.length;
      count.textContent = (grade === '4' ? '⭐ ' : '') + done + ' от ' + stages.length + ' етапа';
      list.replaceChildren();
      stages.forEach(([name], i) => {
        const entry = make(list, 'li');
        const tab = button(entry, (i < done ? '✓ ' : '') + name, () => draw(i, true));
        tab.disabled = i > done;
        if (index === i) tab.setAttribute('aria-current', 'step');
      });
      if (done === stages.length) button(list.appendChild(document.createElement('li')), 'Финал', () => draw(stages.length, true));
    }

    function draw(index, moveFocus = false) {
      drawJournal(index);
      panel.replaceChildren();
      if (route && ['4','5','6'].includes(grade)) button(panel, '↻ Започни отначало', restartLesson);
      const stage = stages[index];
      const label = make(panel, 'h2', stage ? stage[0] : 'Мисията е изпълнена!');
      label.tabIndex = -1;
      if (moveFocus) label.focus();
      if (!stage) {
        if (route && grade === '4') {
          make(panel, 'div', '🏆 ⭐ ⭐ ⭐ ⭐ ⭐ ⭐', 'quest-finish-stars');
          make(panel, 'p', 'Събра всички шест звезди и завърши мисията!');
        }
        make(panel, 'p', ending);
        if (route && ['4','6'].includes(grade)) {
          make(panel, 'p', grade === '4'
            ? '✓ Завърши всички шест етапа и провери всяка задача.'
            : '✓ Завърши всички ' + stages.length + ' етапа, включително лабораторията и финалната проверка.');
          if (nextTopic) { const next = make(panel, 'a', 'Следваща тема →', 'play-link'); next.href = nextTopic.getAttribute('href'); }
        }
        const link = make(panel, 'a', 'Към списъка с теми');
        link.href = backLink?.getAttribute('href') || (software ? '#software10' : csharp ? '#csharp' : '#' + grade);
        return;
      }
      const [, theory, ...tasks] = stage;
      if (stage === finalCase) make(panel, 'h3', 'Решен пример');
      make(panel, 'p', theory, 'quest-theory');
      if (route && grade === '4') {
        const scene = make(panel, 'div', '', 'quest-stage-visual');
        const typeIcons = { select: '🔎', kit: '🎒', order: '🧩', text: '✏️', exact: '⌨️',
          branch: '🔀', switches: '🎛️', route: '🗺️', grid: '🤖', trace: '🔢',
          roll: '🎲', total: '⭐', chart: '📊' };
        make(scene, 'span', icon, 'quest-stage-character').setAttribute('aria-hidden', 'true');
        tasks.forEach(task => make(scene, 'span', typeIcons[task[0]] || '💡', 'quest-stage-object')
          .setAttribute('aria-hidden', 'true'));
        const hint = make(panel, 'details', '', 'quest-hint');
        make(hint, 'summary', '💡 Подсказка');
        make(hint, 'p', 'Работи бавно и проверявай по една задача. При подреждане започни от първото действие, при избор сравни всички възможности, а при условие първо реши дали то е истина или лъжа.');
      }
      if (stage === finalCase && index >= done) make(panel, 'h3', 'Приложи самостоятелно');
      if (index < done) {
        make(panel, 'p', 'Етапът е успешно проверен.');
        button(panel, 'Продължи', () => draw(index + 1, true));
        return;
      }
      const form = make(panel, 'form');
      const checks = tasks.map((task, i) => activity(form, task, i + index));
      const submit = make(form, 'button', 'Провери решението', 'action');
      const feedback = make(panel, 'p');
      feedback.setAttribute('role', 'status');
      form.addEventListener('submit', event => {
        event.preventDefault();
        if (index !== done) return;
        const firstWrong = checks.findIndex(check => !check());
        if (firstWrong >= 0) {
          const taskType = tasks[firstWrong]?.[0];
          const juniorHints = {
            select: 'Сравни избрания отговор с всяка дума в условието.',
            kit: 'Провери поотделно всяка отметка — някои полета трябва да останат празни.',
            order: 'Намери първо началната стъпка, после подреди останалите една по една.',
            text: 'Прочети какво точно трябва да се въведе и провери правописа.',
            branch: 'Изпитай веднъж вярно и веднъж грешно условие.',
            switches: 'Изпробвай настройките в посочения ред.',
            route: 'Пресметни къде ще стигнеш след всяка команда.',
            grid: 'Проследи маршрута квадрат по квадрат.',
            trace: 'Записвай новата стойност след всяко събитие.'
          };
          const newCaseHint = stage === finalCase
            ? 'Сравни новите входни данни с решеното обяснение и проследи същите стъпки.'
            : route && grade === '4'
              ? (juniorHints[taskType] || 'Използвай обяснението и подсказката, след това опитай отново.')
              : 'Използвай обяснението над задачите и опитай отново.';
          feedback.textContent = 'Провери отговора на задача ' + (firstWrong + 1) + '. ' + newCaseHint;
          return;
        }
        done++;
        try { localStorage.setItem(key, String(done)); } catch {}
        drawJournal(index);
        form.querySelectorAll('button, input, select').forEach(control => { control.disabled = true; });
        submit.hidden = true;
        feedback.textContent = route && grade === '4'
          ? '⭐ Браво! Спечели звезда и отключи следващия етап.'
          : 'Етапът е успешно проверен.';
        button(panel, 'Продължи', () => draw(index + 1, true)).focus();
      });
      submit.type = 'submit';
    }

    draw(done);
  };
  render();
})();

