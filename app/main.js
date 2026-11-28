// The router: hash routes to pages. The overview loads with the first
// page; the section pages and the explorer load on demand, so the first
// load stays small.
//
//   #/                overview
//   #/population      population
//   #/economy         economy
//   #/prices-income   prices and income
//   #/trade-industry  trade and industry
//   #/explorer        data explorer
//
// window.__shotReady is false while a page renders and true once it is on
// screen, so a screenshot script knows when to capture.

import { render as renderOverview } from './views/overview.js';

const app = document.getElementById('app');
const navLinks = [...document.querySelectorAll('.site-nav a')];

const TITLES = {
  '': 'China in Numbers — National Statistics',
  population: 'Population | China in Numbers',
  economy: 'Economy | China in Numbers',
  'prices-income': 'Prices & Income | China in Numbers',
  'trade-industry': 'Trade & Industry | China in Numbers',
  explorer: 'Data Explorer | China in Numbers',
};

const VIEW_MODULES = {
  population: () => import('./views/population.js'),
  economy: () => import('./views/economy.js'),
  'prices-income': () => import('./views/prices.js'),
  'trade-industry': () => import('./views/trade.js'),
  explorer: () => import('./views/explorer.js'),
};

function notFound(route) {
  return `<h1>Page not found</h1>
<p class="lede">There is no page at “${route}” on this site.</p>
<p><a href="#/">Back to the overview</a> · <a href="#/explorer">Open the Data Explorer</a></p>`;
}

async function render() {
  window.__shotReady = false;
  const route = location.hash.replace(/^#\/?/, '').replace(/\/$/, '');
  for (const link of navLinks) {
    const href = link.getAttribute('href') || '';
    const target = href.replace(/^#\/?/, '').replace(/\/$/, '');
    if (target === route) link.setAttribute('aria-current', 'page');
    else link.removeAttribute('aria-current');
  }
  document.title = TITLES[route] || 'China in Numbers — National Statistics';
  try {
    if (route === '') {
      app.innerHTML = renderOverview();
    } else if (VIEW_MODULES[route]) {
      const mod = await VIEW_MODULES[route]();
      app.innerHTML = mod.render();
      if (typeof mod.mount === 'function') mod.mount(app);
    } else {
      app.innerHTML = notFound(`#/${route}`);
    }
  } catch (error) {
    app.innerHTML = `<h1>Something went wrong</h1>
<p class="lede">This page could not be drawn. <a href="#/">Back to the overview</a></p>`;
    console.error(error);
  }
  window.scrollTo(0, 0);
  window.__shotReady = true;
}

window.addEventListener('hashchange', render);
render();
