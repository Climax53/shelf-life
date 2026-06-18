// Dinner Suggestions view. Lists ranked recipes with filters. Opening a
// recipe shows the ingredient breakdown, leftover forecast, and reuse ideas.

(function () {
  function render() {
    const root = document.getElementById("view-suggestions");
    if (!root) return;
    const state = store.get();
    const recipes = window.RECIPE_LIBRARY;

    const filters = JSON.parse(root.dataset.filters || "{}");
    const ranked = window.suggestions.rank(recipes, state.inventory, state.preferences, filters);

    const openRecipeId = sessionStorage.getItem("pantry:openRecipe");
    if (openRecipeId) {
      sessionStorage.removeItem("pantry:openRecipe");
      root.dataset.openRecipe = openRecipeId;
    }

    root.innerHTML = `
      <header class="view-header">
        <div>
          <h1>Dinner suggestions</h1>
          <p class="sub">${ranked.length} meal${ranked.length === 1 ? "" : "s"} match your pantry right now.</p>
        </div>
      </header>

      ${renderFilters(filters)}

      ${ranked.length === 0
        ? emptyState(state.inventory.length === 0)
        : `<div class="cards-grid recipe-grid">
             ${ranked.map(renderCard).join("")}
           </div>`}

      ${renderDetailModal(root.dataset.openRecipe, state, recipes)}
    `;

    bind(root);
  }

  function renderFilters(filters) {
    const f = filters;
    return `
      <div class="filters">
        <div class="chip-row">
          ${chipF("tier", "all", "Any match", f.tier)}
          ${chipF("tier", "ready", "Can cook now", f.tier)}
          ${chipF("tier", "near", "Nearly there", f.tier)}
          ${chipF("tier", "stretch", "Stretch", f.tier)}
        </div>
        <div class="chip-row">
          ${chipF("maxTime", null, "Any time", f.maxTime)}
          ${chipF("maxTime", 20, "Under 20 min", f.maxTime)}
          ${chipF("maxTime", 30, "Under 30 min", f.maxTime)}
        </div>
        <div class="chip-row">
          ${chipF("cuisine", "any", "Any cuisine", f.cuisine)}
          ${chipF("cuisine", "italian", "Italian", f.cuisine)}
          ${chipF("cuisine", "mexican", "Mexican", f.cuisine)}
          ${chipF("cuisine", "asian", "Asian", f.cuisine)}
          ${chipF("cuisine", "american", "American", f.cuisine)}
          ${chipF("cuisine", "indian", "Indian", f.cuisine)}
          ${chipF("cuisine", "mediterranean", "Mediterranean", f.cuisine)}
        </div>
        <div class="chip-row">
          ${chipF("protein", "any", "Any protein", f.protein)}
          ${chipF("protein", "chicken", "Chicken", f.protein)}
          ${chipF("protein", "beef", "Beef", f.protein)}
          ${chipF("protein", "pork", "Pork", f.protein)}
          ${chipF("protein", "fish", "Fish", f.protein)}
          ${chipF("protein", "egg", "Egg", f.protein)}
          ${chipF("protein", "none", "Vegetarian", f.protein)}
        </div>
      </div>
    `;
  }

  function chipF(key, value, label, current) {
    const active = (current === value) || (value === null && current == null) || (value === "any" && (current == null || current === "any")) ? " active" : "";
    return `<button class="chip${active}" data-role="filter-chip" data-key="${key}" data-value="${value == null ? "" : value}">${util.escapeHtml(label)}</button>`;
  }

  function renderCard(s) {
    const r = s.recipe;
    const tierLabel = s.tier === "ready" ? "Ready tonight" : s.tier === "near" ? "Near match" : "Stretch";
    const needed = s.needed.slice(0, 3).map(n => util.ingredientDisplay(n.key)).join(", ");
    return `
      <article class="recipe-card" data-id="${r.id}">
        <div class="recipe-card-header">
          <div class="pill pill-${s.tier}">${tierLabel}</div>
          <div class="recipe-time">${r.time} min · ${util.escapeHtml(r.cuisine)}</div>
        </div>
        <h3 class="recipe-name">${util.escapeHtml(r.name)}</h3>
        <p class="recipe-reason">${util.escapeHtml(s.reason)}</p>
        <div class="recipe-coverage">
          <div class="coverage-bar"><span style="width:${s.coverage}%"></span></div>
          <span class="coverage-label">${s.coverage}% covered</span>
        </div>
        ${s.needed.length ? `<p class="recipe-missing"><span class="muted">Need:</span> ${util.escapeHtml(needed)}${s.needed.length > 3 ? "…" : ""}</p>` : ""}
        <footer class="recipe-card-footer">
          <button class="btn btn-ghost btn-small" data-action="open-recipe" data-id="${r.id}">Details</button>
          <button class="btn btn-primary btn-small" data-action="cook" data-id="${r.id}">I'll make this</button>
        </footer>
      </article>
    `;
  }

  function emptyState(isTrulyEmpty) {
    if (isTrulyEmpty) {
      return `
        <div class="empty-state hero">
          ${window.illustrations.emptyPot}
          <h2>Nothing simmering yet</h2>
          <p>Add ingredients to your inventory and real meal ideas will show up here, ranked by what you have and what's close to expiring.</p>
          <a href="#inventory" class="btn btn-primary">Go to inventory</a>
        </div>
      `;
    }
    return `<div class="empty-state small"><p>No recipes match those filters. Try loosening the filters or adding more ingredients.</p></div>`;
  }

  function renderDetailModal(recipeId, state, recipes) {
    if (!recipeId) return "";
    const recipe = recipes.find(r => r.id === recipeId);
    if (!recipe) return "";
    const idx = window.suggestions.inventoryIndex(state.inventory);
    const scored = window.suggestions.scoreRecipe(recipe, idx, state.preferences) || {
      recipe, have: [], needed: recipe.ingredients, usesUpSoon: [], leftoverForecast: []
    };
    const reuse = window.suggestions.reuseSuggestions(scored, recipes, state.inventory, state.preferences);

    return `
      <div class="modal-backdrop" data-role="modal-close">
        <div class="modal modal-wide" role="dialog" aria-label="${util.escapeHtml(recipe.name)}">
          <header class="modal-header">
            <div>
              <h2>${util.escapeHtml(recipe.name)}</h2>
              <p class="sub">${recipe.time} min · ${util.escapeHtml(recipe.cuisine)} · ${util.escapeHtml(recipe.effort)} effort</p>
            </div>
            <button class="btn-icon" data-role="modal-close" aria-label="Close">×</button>
          </header>
          <div class="modal-body detail-body">
            <section class="detail-section">
              <h3>You already have</h3>
              ${scored.have.length
                ? `<ul class="ing-list">${scored.have.map(i => `<li><span class="dot ok"></span>${util.escapeHtml(util.ingredientDisplay(i.key))}</li>`).join("")}</ul>`
                : `<p class="muted">Nothing yet — this one's a stretch.</p>`}
            </section>
            <section class="detail-section">
              <h3>Still need</h3>
              ${scored.needed.length
                ? `<ul class="ing-list">${scored.needed.map(i => `<li><span class="dot ${i.essential ? "need" : "maybe"}"></span>${util.escapeHtml(util.ingredientDisplay(i.key))}${i.essential ? "" : ' <span class="muted small">(optional)</span>'}</li>`).join("")}</ul>`
                : `<p class="muted">Nothing missing.</p>`}
            </section>
            ${scored.leftoverForecast && scored.leftoverForecast.length ? `
              <section class="detail-section">
                <h3>Likely leftovers</h3>
                <p class="muted small">These ingredients will only be partly used.</p>
                <ul class="ing-list">
                  ${scored.leftoverForecast.map(l => `<li>${util.escapeHtml(util.ingredientDisplay(l.key))}</li>`).join("")}
                </ul>
              </section>
            ` : ""}
            <section class="detail-section">
              <h3>Steps</h3>
              <ol class="steps-list">
                ${recipe.steps.map(s => `<li>${util.escapeHtml(s)}</li>`).join("")}
              </ol>
            </section>
            ${reuse.length ? `
              <section class="detail-section">
                <h3>Next meals that reuse your leftovers</h3>
                <div class="cards-grid recipe-grid compact">
                  ${reuse.map(renderReuseCard).join("")}
                </div>
              </section>
            ` : ""}
          </div>
          <footer class="modal-footer">
            <button type="button" class="btn btn-ghost" data-role="modal-close">Close</button>
            <button type="button" class="btn btn-primary" data-action="plan-tonight" data-id="${recipe.id}">Plan for tonight</button>
            <button type="button" class="btn btn-primary" data-action="log-cooked" data-id="${recipe.id}">I cooked this</button>
          </footer>
        </div>
      </div>
    `;
  }

  function renderReuseCard(s) {
    const r = s.recipe;
    const tierLabel = s.tier === "ready" ? "Ready" : s.tier === "near" ? "Near match" : "Stretch";
    const reused = (s.reusedKeys || []).map(k => util.ingredientDisplay(k)).join(", ");
    return `
      <article class="recipe-card small">
        <div class="recipe-card-header">
          <div class="pill pill-${s.tier}">${tierLabel}</div>
          <div class="recipe-time">${r.time} min</div>
        </div>
        <h4 class="recipe-name">${util.escapeHtml(r.name)}</h4>
        <p class="recipe-reason small">Reuses: ${util.escapeHtml(reused)}</p>
      </article>
    `;
  }

  function bind(root) {
    const filters = JSON.parse(root.dataset.filters || "{}");
    root.querySelectorAll('[data-role="filter-chip"]').forEach(el => {
      el.addEventListener("click", () => {
        const key = el.dataset.key;
        const raw = el.dataset.value;
        let val = raw === "" ? null : raw;
        if (key === "maxTime") val = raw === "" ? null : Number(raw);
        if (filters[key] === val) delete filters[key];
        else filters[key] = val;
        root.dataset.filters = JSON.stringify(filters);
        render();
      });
    });

    root.querySelectorAll('[data-action="open-recipe"]').forEach(el => {
      el.addEventListener("click", () => {
        root.dataset.openRecipe = el.dataset.id;
        render();
      });
    });
    root.querySelectorAll('[data-action="cook"]').forEach(el => {
      el.addEventListener("click", () => {
        root.dataset.openRecipe = el.dataset.id;
        render();
      });
    });

    root.querySelector('[data-action="plan-tonight"]')?.addEventListener("click", e => {
      const id = e.currentTarget.dataset.id;
      store.update(s => { s.plan[util.todayISO()] = { recipeId: id }; });
      delete root.dataset.openRecipe;
      render();
    });

    root.querySelector('[data-action="log-cooked"]')?.addEventListener("click", e => {
      const id = e.currentTarget.dataset.id;
      logCooked(id);
      delete root.dataset.openRecipe;
      render();
    });

    root.querySelectorAll('[data-role="modal-close"]').forEach(el => {
      el.addEventListener("click", ev => {
        if (ev.target === el) {
          delete root.dataset.openRecipe;
          render();
        }
      });
    });
  }

  function logCooked(recipeId) {
    const recipe = window.RECIPE_LIBRARY.find(r => r.id === recipeId);
    if (!recipe) return;
    store.update(s => {
      // Consume inventory for essentials actually on hand (1 unit each).
      for (const ing of recipe.ingredients) {
        const invItem = s.inventory.find(i => i.ingredientKey === ing.key);
        if (!invItem) continue;
        invItem.quantity = Math.max(0, (Number(invItem.quantity) || 0) - ing.amount);
        if (invItem.quantity <= 0.05) {
          s.inventory = s.inventory.filter(i => i.id !== invItem.id);
          s.stats.savedCount += 1;
        } else if (ing.amount < 0.9) {
          // Partial use — log a leftover idea
          s.leftovers.push({
            id: util.uid(),
            ingredientKey: ing.key,
            sourceRecipe: recipe.name,
            note: `${Math.round((1 - ing.amount) * 100)}% remaining`,
            loggedAt: util.todayISO()
          });
        }
      }
      s.stats.cookedCount += 1;
    });
  }

  window.suggestionsView = { render };
})();
