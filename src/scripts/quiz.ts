type Option = { value: string; label: string };
type Question = { id: string; label: string; options: Option[] };
type Route = { title: string; url: string; eu: string };
type QuizData = {
  routes: Record<string, Route>;
  notes: Record<string, string>;
  questions: Question[];
  text: Record<string, string>;
  channels: { telegram: string; whatsapp: string; email: string; emailSubject: string };
};

export type Answers = Record<string, string>;

export function recommend(a: Answers): { routes: string[]; notes: string[] } {
  const routes: string[] = [];
  const notes: string[] = [];

  if (a.roots === 'yes' || a.roots === 'maybe') routes.push('bulgarian-origin');
  if (a.roots === 'maybe') notes.push('maybe');

  switch (a.goal) {
    case 'employee':
      if (a.degree === 'yes') routes.push('blue-card');
      routes.push('single-permit');
      if (a.offer !== 'yes') notes.push('noOffer');
      break;
    case 'business':
      routes.push('company');
      break;
    case 'retire':
      routes.push('retirees');
      break;
    case 'family':
      routes.push('family');
      break;
    case 'study':
      notes.push('study');
      break;
  }

  if (a.citizenship === 'ua') notes.push('ua');
  if (a.citizenship === 'ru' || a.citizenship === 'by') notes.push('rubby');
  if (a.horizon === 'eu') {
    if (a.degree === 'yes' && a.goal !== 'employee') routes.push('blue-card');
    notes.push('eu');
  }
  if (a.horizon === 'citizen' && a.roots === 'no') notes.push('citizen');

  return { routes: [...new Set(routes)], notes: [...new Set(notes)] };
}

function el<T extends HTMLElement>(id: string): T {
  const node = document.getElementById(id);
  if (!node) throw new Error(`Missing #${id}`);
  return node as T;
}

export function initQuiz(): void {
  const form = document.getElementById('quiz') as HTMLFormElement | null;
  if (!form) return;
  const data = JSON.parse(el('quiz-data').textContent ?? '{}') as QuizData;
  const result = el<HTMLElement>('quiz-result');
  const error = el<HTMLElement>('quiz-error');
  const routesBox = el<HTMLElement>('quiz-routes');
  const notesWrap = el<HTMLElement>('quiz-notes-wrap');
  const notesList = el<HTMLUListElement>('quiz-notes');
  const wa = el<HTMLAnchorElement>('quiz-wa');
  const tg = el<HTMLAnchorElement>('quiz-tg');
  const mail = el<HTMLAnchorElement>('quiz-mail');
  const copy = el<HTMLButtonElement>('quiz-copy');
  let summary = '';

  form.addEventListener('submit', (event) => {
    event.preventDefault();
    const fd = new FormData(form);
    const answers: Answers = {};
    for (const q of data.questions) {
      const v = fd.get(q.id);
      if (typeof v === 'string') answers[q.id] = v;
    }
    if (Object.keys(answers).length < data.questions.length) {
      error.hidden = false;
      error.focus();
      return;
    }
    error.hidden = true;

    const { routes, notes } = recommend(answers);
    const known = routes.filter((k) => data.routes[k]);

    routesBox.replaceChildren();
    if (!known.length) {
      const p = document.createElement('p');
      p.className = 'card';
      p.textContent = data.text.noMatch;
      routesBox.append(p);
    }
    for (const key of known) {
      const r = data.routes[key];
      const a = document.createElement('a');
      a.className = 'card card--link route-card';
      a.href = r.url;
      const h = document.createElement('h3');
      h.textContent = r.title;
      const p = document.createElement('p');
      p.className = 'eu-tag';
      p.textContent = r.eu;
      const more = document.createElement('span');
      more.className = 'more';
      more.textContent = `${data.text.readMore} →`;
      a.append(h, p, more);
      routesBox.append(a);
    }

    notesList.replaceChildren();
    for (const n of notes) {
      const li = document.createElement('li');
      li.textContent = data.notes[n] ?? '';
      notesList.append(li);
    }
    notesWrap.hidden = notes.length === 0;

    const lines = data.questions.map((q) => {
      const opt = q.options.find((o) => o.value === answers[q.id]);
      return `${q.label}: ${opt?.label ?? ''}`;
    });
    const routeLine = known.map((k) => data.routes[k].title).join(', ');
    summary = [data.text.intro, '', ...lines, '', routeLine ? `${data.text.routes}: ${routeLine}` : '']
      .join('\n')
      .trim();

    const ch = data.channels;
    wa.hidden = !ch.whatsapp;
    if (ch.whatsapp) wa.href = `${ch.whatsapp}?text=${encodeURIComponent(summary)}`;
    tg.hidden = !ch.telegram;
    if (ch.telegram) tg.href = ch.telegram;
    mail.hidden = !ch.email;
    if (ch.email) {
      mail.href = `mailto:${ch.email}?subject=${encodeURIComponent(ch.emailSubject)}&body=${encodeURIComponent(summary).replace(/%0A/g, '%0D%0A')}`;
    }

    form.hidden = true;
    result.hidden = false;
    result.scrollIntoView({ behavior: 'smooth', block: 'start' });
  });

  copy.addEventListener('click', async () => {
    try {
      await navigator.clipboard.writeText(summary);
      copy.textContent = data.text.copied;
      setTimeout(() => (copy.textContent = data.text.copy), 2000);
    } catch {
      window.prompt('', summary);
    }
  });

  el<HTMLButtonElement>('quiz-restart').addEventListener('click', () => {
    form.reset();
    form.hidden = false;
    result.hidden = true;
    form.scrollIntoView({ behavior: 'smooth', block: 'start' });
  });
}
