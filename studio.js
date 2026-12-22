const toggle = document.querySelector('.toggle');
const navigation = document.querySelector('#navigation');

function showMenu(open) {
  navigation.classList.toggle('open', open);
  toggle.setAttribute('aria-expanded', String(open));
  toggle.textContent = open ? 'Close' : 'Menu';
}

toggle.addEventListener('click', () => showMenu(!navigation.classList.contains('open')));
navigation.addEventListener('click', () => showMenu(false));
document.addEventListener('keydown', event => {
  if (event.key === 'Escape' && navigation.classList.contains('open')) {
    showMenu(false);
    toggle.focus();
  }
});
window.matchMedia('(max-width: 800px)').addEventListener('change', () => showMenu(false));
document.documentElement.classList.add('js');

const inquiry = document.querySelector('#contact form');
document.querySelector('[data-support]')?.addEventListener('click', () => {
  inquiry.elements.service.value = 'Virtual assistance';
});

const previewForm = document.querySelector('.neighbor-form');
function explainPreview(event) {
  event.preventDefault();
  document.querySelector('.neighbor-form-message').hidden = false;
}
previewForm?.addEventListener('submit', explainPreview);
document.querySelector('.neighbor-demo-button')?.addEventListener('click', explainPreview);

inquiry?.addEventListener('submit', () => {
  window.gtag?.('event', 'generate_lead', { form_name: 'start_a_project', page_path: location.pathname });
});

const trackedLinks = [
  ['mailto:', 'contact_email_click'],
  ['fiverr.com', 'fiverr_click'],
  ['pinterest.com', 'pinterest_click'],
  ['nextdoor.com', 'nextdoor_click'],
  ['rainy-resale-mockup', 'portfolio_site_click'],
  ['/concepts', 'concepts_click'],
  ['#contact', 'start_project_click'],
  ['#services', 'services_click']
];
document.addEventListener('click', event => {
  const link = event.target.closest('a[href]');
  if (!link) return;
  const href = link.getAttribute('href');
  const matched = trackedLinks.find(([target]) => href.includes(target));
  if (!matched) return;
  const section = link.closest('section,header,footer,main');
  window.gtag?.('event', matched[1], {
    link_url: href,
    link_text: link.textContent.trim().slice(0, 60),
    page_path: location.pathname,
    click_location: section?.id || section?.tagName.toLowerCase()
  });
});

const treat = document.querySelector('#treat');
document.querySelectorAll('.pup, .trail button').forEach(button => {
  button.addEventListener('click', () => treat.showModal());
});
treat?.addEventListener('click', () => treat.close());
