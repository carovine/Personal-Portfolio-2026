// ─── TAB SWITCHING ───
const navItems = document.querySelectorAll('.nav-item');
const sections = document.querySelectorAll('.section');
const topbarPage = document.getElementById('topbar-page');

const crumbs = {
  about: 'README.md',
  skills: 'skills.md',
  projects: 'projects/',
  experience: 'experience.md'
};

navItems.forEach(item => {
  item.addEventListener('click', () => {
    const tab = item.dataset.tab;
    navItems.forEach(n => n.classList.remove('active'));
    sections.forEach(s => s.classList.remove('active'));
    item.classList.add('active');
    document.getElementById('tab-' + tab).classList.add('active');
    topbarPage.textContent = crumbs[tab];
  });
});

// ─── TYPING ANIMATION ───
const designations = ['Software Engineer', 'Full-Stack Developer', 'Web Developer', 'Creative Coder'];
let dIdx = 0, cIdx = 0, deleting = false;
const desEl = document.querySelector('.designation');

function type() {
  const current = designations[dIdx];
  if (!deleting) {
    desEl.textContent = current.slice(0, cIdx + 1);
    cIdx++;
    if (cIdx === current.length) {
      deleting = true;
      setTimeout(type, 1600);
      return;
    }
  } else {
    desEl.textContent = current.slice(0, cIdx - 1);
    cIdx--;
    if (cIdx === 0) {
      deleting = false;
      dIdx = (dIdx + 1) % designations.length;
    }
  }
  setTimeout(type, deleting ? 50 : 100);
}
type();

// ─── CONTRIBUTION GRAPH ───
const grid = document.getElementById('contrib-grid');
const levels = [0, 0, 0, 1, 1, 2, 2, 3, 4];
let total = 0;

for (let w = 0; w < 52; w++) {
  const week = document.createElement('div');
  week.className = 'contrib-week';
  for (let d = 0; d < 7; d++) {
    const day = document.createElement('div');
    day.className = 'contrib-day';
    // More active recently
    const lvl = w > 40
      ? levels[Math.floor(Math.random() * levels.length)]
      : (w > 20
        ? (Math.random() > 0.5 ? levels[Math.floor(Math.random() * levels.length)] : 0)
        : (Math.random() > 0.7 ? 1 : 0));
    if (lvl > 0) {
      day.setAttribute('data-level', lvl);
      total += lvl * 3;
    }
    week.appendChild(day);
  }
  grid.appendChild(week);
}
document.getElementById('contrib-count').textContent = total;

// ─── PROJECT FILTER ───
const filterBtns = document.querySelectorAll('.filter-btn');
const projectCards = document.querySelectorAll('.project-card');
const noResults = document.getElementById('no-results');

filterBtns.forEach(btn => {
  btn.addEventListener('click', () => {
    filterBtns.forEach(b => b.classList.remove('active'));
    btn.classList.add('active');
    const filter = btn.dataset.filter;
    let visible = 0;
    projectCards.forEach(card => {
      const techs = card.dataset.techs || '';
      const show = filter === 'all' || techs.split(',').includes(filter);
      card.classList.toggle('hidden', !show);
      if (show) visible++;
    });
    noResults.style.display = visible === 0 ? 'block' : 'none';
  });
});
