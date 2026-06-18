// Weekly planner view. Shows the next 7 days, lets the user pick a recipe
// per day, and generates a small add-on grocery list for what's missing.

(function () {
  const DAYS = 7;

  function render() {
    const root = document.getElementById("view-planner");
    if (!root) return;
    const state = store.get();
    const today = util.todayISO();
    const days = [];
    for (let i = 0; i < DAYS; i++) days.push(util.addDays(today, i));

    const grocery = calculateGrocery(days, state);

    root.innerHTML = `
      <header class="view-header">
        <div>
          <h1>Weekly plan</h1>
          <p class="sub">Plan the next ${DAYS} dinners. The tool minimizes overlap and groups shopping.</p>
        </div>
        <div class="header-actions">
          <button class="btn btn-ghost" data-action="clear-plan">Clear plan</button>
        </div>
      </header>

      <div class="plan-grid">
        ${days.map(d => renderDay(d, state)).join("")}
      </div>

      ${grocery.length
        ? `<section class="panel grocery-panel">
             <div class="panel-header"><h2>Grocery add-ons</h2><span class="sub">${grocery.length} item${grocery.length === 1 ? "" : "s"}</span></div>
             <ul class="grocery-list">
               ${grocery.map(g => `
                 <li>
                   <span class="grocery-name">${util.escapeHtml(util.ingredientDisplay(g.key))}</span>
                   <span class="grocery-for muted">for ${util.escapeHtml(g.forRecipes.join(", "))}</span>
                 </li>
               `).join("")}
             </ul>
           </section>`
        : `<p class="muted">No grocery add-ons yet. Assign meals to days to see what's missing.</p>`}

      ${renderPickerModal(root.dataset.picking, state)}
    `;
    bind(root);
  }

  function renderDay(date, state) {
    const entry = state.plan[date];
    const recipe = entry ? window.RECIPE_LIBRARY.find(r => r.id === entry.recipeId) : null;
    const label = date === util.todayISO() ? "Tonight"
      : new Date(date + "T00:00:00").toLocaleDateString(undefined, { weekday: "long" });
    const dateLabel = new Date(date + "T00:00:00").toLocaleDateString(undefined, { month: "short", day: "numeric" });
    return `
      <article class="plan-card" data-date="${date}">
        <header class="plan-card-head">
          <div class="plan-card-day">${label}</div>
          <div class="plan-card-date">${dateLabel}</div>
        </header>
        <div class="plan-card-body">
          ${recipe
            ? `<h3 class="plan-card-name">${util.escapeHtml(recipe.name)}</h3>
               <p class="plan-card-sub">${recipe.time} min · ${util.escapeHtml(recipe.cuisine)}</p>`
            : `<div class="plan-card-empty">Nothing picked</div>`}
        </div>
        <footer class="plan-card-foot">
          <button class="btn btn-small btn-ghost" data-action="pick" data-date="${date}">${recipe ? "Change" : "Choose a meal"}</button>
          ${recipe ? `<button class="btn btn-small btn-danger-ghost" data-action="clear" data-date="${date}">Remove</button>` : ""}
        </footer>
      </article>
    `;
  }

  function renderPickerModal(date, state) {
    if (!date) return "";
    const ranked = window.suggestions.rank(window.RECIPE_LIBRARY, state.inventory, state.preferences, {}).slice(0, 12);
    return `
      <div class="modal-backdrop" data-role="modal-close">
        <div class="modal modal-wide" role="dialog" aria-label="Choose a meal">
          <header class="modal-header">
            <h2>Choose a meal for ${new Date(date + "T00:00:00").toLocaleDateString(undefined, { weekday: "long", month: "short", day: "numeric" })}</h2>
            <button class="btn-icon" data-role="modal-close" aria-label="Close">×</button>
          </header>
          <div class="modal-body">
            <div class="cards-grid recipe-grid compact">
              ${ranked.map(s => `
                <article class="recipe-card small" data-id="${s.recipe.id}">
                  <div class="recipe-card-header">
                    <div class="pill pill-${s.tier}">${s.tier === "ready" ? "Ready" : s.tier === "near" ? "Near match" : "Stretch"}</div>
                    <div class="recipe-time">${s.recipe.time} min</div>
                  </div>
                  <h4 class="recipe-name">${util.escapeHtml(s.recipe.name)}</h4>
                  <p class="recipe-reason small">${util.escapeHtml(s.reason)}</p>
                  <button class="btn btn-primary btn-small" data-action="assign" data-id="${s.recipe.id}" data-date="${date}">Put on this day</button>
                </article>
              `).join("")}
            </div>
          </div>
        </div>
      </div>
    `;
  }

  function calculateGrocery(days, state) {
    // Aggregate essentials that are missing across the week's plan.
    const need = {};
    const idx = window.suggestions.inventoryIndex(state.inventory);
    for (const d of days) {
      const entry = state.plan[d];
      if (!entry) continue;
      const recipe = window.RECIPE_LIBRARY.find(r => r.id === entry.recipeId);
      if (!recipe) continue;
      for (const ing of recipe.ingredients) {
        if (!ing.essential) continue;
        const have = idx[ing.key] && idx[ing.key].totalAmount > 0;
        if (have) continue;
        if (!need[ing.key]) need[ing.key] = { key: ing.key, forRecipes: [] };
        if (need[ing.key].forRecipes.indexOf(recipe.name) === -1) {
          need[ing.key].forRecipes.push(recipe.name);
        }
      }
    }
    return Object.values(need).sort((a, b) => util.ingredientDisplay(a.key).localeCompare(util.ingredientDisplay(b.key)));
  }

  function bind(root) {
    root.querySelectorAll('[data-action="pick"]').forEach(el => {
      el.addEventListener("click", () => {
        root.dataset.picking = el.dataset.date;
        render();
      });
    });
    root.querySelectorAll('[data-action="clear"]').forEach(el => {
      el.addEventListener("click", () => {
        const date = el.dataset.date;
        store.update(s => { delete s.plan[date]; });
        render();
      });
    });
    root.querySelectorAll('[data-action="assign"]').forEach(el => {
      el.addEventListener("click", () => {
        const date = el.dataset.date;
        const id = el.dataset.id;
        store.update(s => { s.plan[date] = { recipeId: id }; });
        delete root.dataset.picking;
        render();
      });
    });
    root.querySelector('[data-action="clear-plan"]')?.addEventListener("click", () => {
      if (confirm("Clear all planned meals?")) {
        store.update(s => { s.plan = {}; });
        render();
      }
    });
    root.querySelectorAll('[data-role="modal-close"]').forEach(el => {
      el.addEventListener("click", ev => {
        if (ev.target === el) {
          delete root.dataset.picking;
          render();
        }
      });
    });
  }

  window.plannerView = { render };
})();
