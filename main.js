import { recipes } from './recipes/index.js';

document.querySelectorAll('button[data-recipe]').forEach(btn => {
  btn.addEventListener('click', () => {
    const recipe = recipes[btn.dataset.recipe];
    renderRecipe(recipe);
  });
});

function renderRecipe(recipe) {
  const container = document.getElementById('recipe-details');
  container.innerHTML = `
    <h2>${recipe.title}</h2>
    <p>${recipe.description}</p>
    <h3>Ingredients</h3>
    <ul>${recipe.ingredients.map(i => `<li>${i}</li>`).join('')}</ul>
    <h3>Steps</h3>
    <ol>${recipe.steps.map(s => `<li>${s}</li>`).join('')}</ol>
  `;
  container.scrollIntoView({ behavior: 'smooth' });
}