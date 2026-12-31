const root = document.documentElement;
const theme = document.querySelector<HTMLButtonElement>('#theme')!;
theme.setAttribute('aria-pressed', String(root.dataset.theme === 'dark'));
theme.addEventListener('click', () => {
  const mode = root.dataset.theme === 'dark' ? 'light' : 'dark';
  root.dataset.theme = mode;
  theme.setAttribute('aria-pressed', String(mode === 'dark'));
  try {
    localStorage.setItem('pk-theme', mode);
  } catch {}
});

const menu = document.querySelector<HTMLButtonElement>('.menu')!;
const nav = document.querySelector('nav')!;
function toggleMenu(show: boolean) {
  nav.classList.toggle('open', show);
  menu.setAttribute('aria-expanded', String(show));
  if (show) nav.querySelector('a')?.focus();
}
menu.onclick = () => toggleMenu(!nav.classList.contains('open'));
document.addEventListener('click', (e) => {
  if (!menu.contains(e.target as Node)) toggleMenu(false);
});
document.addEventListener('keydown', (e) => {
  if (e.key === 'Escape' && nav.classList.contains('open')) {
    toggleMenu(false);
    menu.focus();
  }
});
document.addEventListener('focusin', (e) => {
  if (!(e.target as Element).closest('header')) toggleMenu(false);
});

const anchors = Array.from(nav.querySelectorAll('a'));
const sections = anchors.map((a) => document.querySelector(a.hash)!);
let active = -1;
const header = document.querySelector('header')!;
function highlight() {
  header.classList.toggle(
    'over-space',
    sections[0].getBoundingClientRect().bottom > header.offsetHeight,
  );
  let next = 0;
  sections.forEach((section, i) => {
    if (section.getBoundingClientRect().top <= innerHeight * 0.32) next = i;
  });
  if (scrollY + innerHeight >= root.scrollHeight - 4) next = sections.length - 1;
  if (active !== next) {
    anchors[active]?.removeAttribute('aria-current');
    anchors[next].setAttribute('aria-current', 'location');
    active = next;
  }
}
highlight();
window.addEventListener('scroll', highlight, { passive: true });
window.addEventListener('resize', highlight);

document.querySelectorAll<HTMLButtonElement>('.expansion').forEach((button) => {
  const list = document.getElementById(button.getAttribute('aria-controls')!)!;
  const section = button.closest('section')!;
  function expand(open: boolean) {
    list.classList.toggle('expanded', open);
    button.setAttribute('aria-expanded', String(open));
    const heading = section.querySelector('h2')!;
    if (section.id === 'projects')
      heading.firstChild!.textContent = open ? 'All projects' : 'Selected projects';
  }
  button.onclick = () => {
    const open = !list.classList.contains('expanded');
    expand(open);
    if (open) list.querySelector<HTMLElement>('[data-extra]')?.scrollIntoView({ block: 'nearest' });
    else section.scrollIntoView();
  };
  if (section.id === 'projects') {
    document.querySelector<HTMLButtonElement>('[data-show-projects]')!.onclick = () => {
      expand(true);
      location.hash = 'projects';
      section.scrollIntoView();
    };
  }
});

document.querySelectorAll<HTMLButtonElement>('.project-open').forEach((button) => {
  const modal = document.getElementById(button.getAttribute('aria-controls')!) as HTMLDialogElement;
  button.onclick = () => {
    modal.showModal();
    modal.scrollTop = 0;
  };
  modal.addEventListener('click', (event) => {
    if (event.target === modal) modal.close();
  });
});

const copy = document.querySelector<HTMLButtonElement>('#copy')!;
const message = document.querySelector<HTMLElement>('#status')!;
let timeout: number;
copy.onclick = async () => {
  const address = document.querySelector<HTMLAnchorElement>('.email-row a')!;
  try {
    await navigator.clipboard.writeText(address.textContent!.trim());
    message.textContent = 'Email copied';
  } catch {
    const selection = getSelection();
    selection?.selectAllChildren(address);
    message.textContent = 'Email selected. Copy to clipboard.';
  }
  clearTimeout(timeout);
  timeout = window.setTimeout(() => (message.textContent = ''), 2600);
};
import './motion';

const filters = document.querySelectorAll<HTMLButtonElement>('.skill-filters button');
filters.forEach((button) => {
  button.onclick = () => {
    filters.forEach((b) => b.setAttribute('aria-pressed', String(b === button)));
    const filter = button.dataset.group;
    document.querySelectorAll<HTMLElement>('[data-skill]').forEach((skill) => {
      skill.hidden = filter !== 'All' && skill.dataset.skill !== filter;
    });
  };
});
