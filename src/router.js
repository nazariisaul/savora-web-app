import recipes from './partials/pages/recipes.html?raw';
import planner from './partials/pages/planner.html?raw';
import shopping from './partials/pages/shopping.html?raw';
import favorites from './partials/pages/favorites.html?raw';

const routes = {
  '#recipes': recipes,
  '#planner': planner,
  '#list': shopping,
  '#favourites': favorites,
};

function render() {
  const root = document.querySelector('#view-root');
  root.innerHTML = routes[location.hash] ?? routes['#recipes'];
}

export function startRouter() {
  window.addEventListener('hashchange', render);
  render();
}
