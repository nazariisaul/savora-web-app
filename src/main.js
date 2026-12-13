// 1. Styles
import './css/main.css';

// 2. Markup
import sprite from './assets/icons.svg?raw';
import header from './partials/header.html?raw';
import recipesPage from './partials/pages/recipes.html?raw';
import mobileMenu from './partials/mobile-menu.html?raw';
import bottomNav from './partials/bottom-nav.html?raw';
import footer from './partials/footer.html?raw';

import { initMobileMenu } from './components/mobileMenu.js';
import { startRouter } from './router.js';

const app = document.querySelector('#app');
app.innerHTML = `
  ${sprite}
  ${header}
  <main id="view-root">${recipesPage}</main>
  ${footer}
  ${bottomNav}
  ${mobileMenu}
  <div id="modal-root"></div>
  <div id="toast-root"></div>
`;

initMobileMenu();
startRouter();
