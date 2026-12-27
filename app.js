const TEXT = {
  en: { name: 'Naor Barazani', tagline: 'AI Full Stack Developer', cv: 'Online CV', heading: 'My Projects' },
  he: { name: 'נאור ברזני', tagline: 'AI Full Stack Developer', cv: 'קורות חיים', heading: 'הפרויקטים שלי' },
};

function show(lang) {
  document.documentElement.lang = lang;
  document.documentElement.dir = lang === 'he' ? 'rtl' : 'ltr';
  for (const id in TEXT[lang]) document.getElementById(id).textContent = TEXT[lang][id];
  document.querySelectorAll('[data-lang]').forEach((b) => b.setAttribute('aria-pressed', b.dataset.lang === lang));

  document.getElementById('projects').replaceChildren(...PROJECTS.map((p) => {
    const card = document.createElement('a');
    card.href = p.url;
    const title = document.createElement('h3');
    title.textContent = p.name;
    title.dir = 'ltr';
    const text = document.createElement('p');
    text.textContent = p[lang];
    const tech = document.createElement('ul');
    tech.append(...p.tech.map((t) => Object.assign(document.createElement('li'), { textContent: t })));
    card.append(title, text, tech);
    return card;
  }));
}

// Same key as the online CV, so the chosen language carries over between the two sites.
document.querySelectorAll('[data-lang]').forEach((b) => b.addEventListener('click', () => {
  localStorage.setItem('user_lang', b.dataset.lang);
  show(b.dataset.lang);
}));
show(localStorage.getItem('user_lang') === 'he' ? 'he' : 'en');
