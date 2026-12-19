const featured = document.querySelector('#featured');
const list = document.querySelector('#app-list');
const template = document.querySelector('#project');

for (const app of apps) {
  const card = template.content.firstElementChild.cloneNode(true);
  if (app.banner) {
    const banner = new Image(1024, 500);
    banner.className = 'app-banner';
    banner.alt = '';
    banner.src = app.banner;
    card.prepend(banner);
  }
  card.querySelector('.app-icon').src = app.icon || 'images/' + app.id + '.webp';
  const heading = document.createElement(app.banner ? 'h2' : 'h3');
  heading.textContent = app.name;
  const summary = card.querySelector('p');
  summary.before(heading);
  summary.textContent = app.description;
  const play = card.querySelector('.play-link');
  play.href = 'https://play.google.com/store/apps/details?id=com.myniprojects.' + app.id;
  play.setAttribute('aria-label', app.name + ' on Google Play');
  const policy = card.querySelector('.policy-link');
  policy.href = app.policy || app.id + '.html';
  policy.setAttribute('aria-label', 'Privacy & Terms for ' + app.name);
  (app.banner ? featured : list).append(card);
}

document.querySelector('.section-title').hidden = !list.childElementCount;
