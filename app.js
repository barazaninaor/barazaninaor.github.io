const TEXT = {
  en: { name: 'Naor Barazani', tagline: 'AI Full Stack Developer', home: 'Home', projects: 'Projects', courses: 'Courses', login: 'Login required' },
  he: { name: 'נאור ברזני', tagline: 'AI Full Stack Developer', home: 'דף הבית', projects: 'פרויקטים', courses: 'קורסים', login: 'נדרשת התחברות' },
};

function el(tag, text) {
  const e = document.createElement(tag);
  if (text) e.textContent = text;
  return e;
}

function show(lang) {
  const text = TEXT[lang];
  const page = document.body.dataset.page;
  document.documentElement.lang = lang;
  document.documentElement.dir = lang === 'he' ? 'rtl' : 'ltr';
  document.title = page === 'home' ? text.name : `${text[page]} | ${text.name}`;
  document.querySelectorAll('[data-text]').forEach((e) => { e.textContent = text[e.dataset.text]; });
  document.querySelectorAll('[data-lang]').forEach((b) => b.setAttribute('aria-pressed', b.dataset.lang === lang));

  if (page === 'home') return;
  document.getElementById('content').replaceChildren(...(page === 'courses' ? COURSES : PROJECTS).map((s) => {
    const section = el('section');
    if (s.title) section.append(el('h2', s.title[lang]));
    const list = el('div');
    list.append(...s.items.map((item) => {
      const card = el('a');
      card.href = item.url;
      const name = el(s.title ? 'h3' : 'h2', item.name);
      name.dir = 'ltr';
      card.append(name, el('p', item[lang]));
      if (item.login) card.append(el('small', text.login));
      return card;
    }));
    section.append(list);
    return section;
  }));
}

// Same key as the online CV, so the chosen language carries over between the two sites.
document.querySelectorAll('[data-lang]').forEach((b) => b.addEventListener('click', () => {
  localStorage.setItem('user_lang', b.dataset.lang);
  show(b.dataset.lang);
}));
show(localStorage.getItem('user_lang') === 'he' ? 'he' : 'en');
