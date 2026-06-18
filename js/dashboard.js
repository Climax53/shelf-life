// Dashboard view: a glanceable summary. Top: ingredients needing attention.
// Middle: top dinner suggestions for tonight. Bottom: small reuse card and
// quick-add hints.

(function () {
  function render() {
    const root = document.getElementById("view-dashboard");
    if (!root) return;
    const state = store.get();
    const inv = state.inventory;
    const recipes = window.RECIPE_LIBRARY;

    const attention = inv
      .map(it => ({ it, days: util.daysUntil(it.expirationDate) }))
      .filter(x => x.days != null && x.days <= 4)
      .sort((a, b) => a.days - b.days)
      .slice(0, 6);

    const ranked = window.suggestions.rank(recipes, inv, state.preferences, {}).slice(0, 3);

    const readyCount   = window.suggestions.rank(recipes, inv, state.preferences, { tier: "ready" }).length;
    const nearCount    = window.suggestions.rank(recipes, inv, state.preferences, { tier: "near" }).length;

    const isEmpty = inv.length === 0;

    root.innerHTML = `
      <header class="view-header dashboard-header">
        <div class="dashboard-greeting">
          <div class="sprig-mark">${window.illustrations.sprig}</div>
          <h1>${isEmpty ? "Welcome to Pantry Planner" : "What's for dinner?"}</h1>
          <p class="sub">${isEmpty
            ? "Track what you have, cook before it turns, waste less."
            : `${greeting()} — ${inv.length} ingredients tracked, ${readyCount} meal${readyCount === 1 ? "" : "s"} ready to cook.`}</p>
        </div>
      </header>

      ${isEmpty ? renderOnboarding() : ""}

      <section class="cards-grid stats-grid">
        ${statCard("Can cook now", readyCount, "recipes fully covered")}
        ${statCard("Nearly there", nearCount, "need 1 to 3 ingredients")}
        ${statCard("Needs attention", attention.length, "items expiring soon")}
        ${statCard("Meals logged", state.stats.cookedCount, "since you started")}
      </section>

      <section class="panel">
        <div class="panel-header">
          <h2>Use these soon</h2>
          <a href="#inventory" class="link">See all inventory</a>
        </div>
        ${attention.length === 0
          ? emptyAttention(inv.length === 0)
          : `<ul class="expiring-list">
               ${attention.map(renderExpiringRow).join("")}
             </ul>`}
      </section>

      <section class="panel">
        <div class="panel-header">
          <h2>Tonight's top picks</h2>
          <a href="#suggestions" class="link">Browse all suggestions</a>
        </div>
        ${ranked.length === 0
          ? `<p class="muted">Add a few more ingredients and real meal ideas will show up here.</p>`
          : `<div class="cards-grid recipe-grid">
               ${ranked.map(renderRecipePickCard).join("")}
             </div>`}
      </section>

      ${renderReuseStrip(attention, recipes, state)}

      ${renderPlanStrip(state)}
    `;

    bind(root);
  }

  function renderOnboarding() {
    return `
      <section class="onboarding">
        ${window.illustrations.emptyPantry}
        <div class="onboarding-body">
          <h2>Start with what's on your shelves</h2>
          <p>Add a handful of items from your fridge and pantry. Pantry Planner will rank dinners you can actually make tonight and flag things that won't last the week.</p>
          <div class="onboarding-steps">
            <div class="step"><span class="step-num">1</span><span>Add ingredients with rough expiration dates</span></div>
            <div class="step"><span class="step-num">2</span><span>See dinners ranked by what you own and what's going soft</span></div>
            <div class="step"><span class="step-num">3</span><span>Log leftovers to get paired follow-up meals</span></div>
          </div>
          <div class="onboarding-actions">
            <a href="#inventory" class="btn btn-primary">Go to inventory</a>
          </div>
        </div>
      </section>
    `;
  }

  function greeting() {
    const h = new Date().getHours();
    if (h < 11) return "Good morning";
    if (h < 17) return "Good afternoon";
    return "Good evening";
  }

  function statCard(label, value, sub) {
    return `
      <article class="stat-card">
        <div class="stat-value">${value}</div>
        <div class="stat-label">${util.escapeHtml(label)}</div>
        <div class="stat-sub">${util.escapeHtml(sub)}</div>
      </article>
    `;
  }

  function emptyAttention(isTrulyEmpty) {
    return `
      <div class="empty-state small">
        <p>${isTrulyEmpty
          ? "Nothing tracked yet. Add a few ingredients to start."
          : "Nothing urgent. Your fridge is in good shape."}</p>
        ${isTrulyEmpty ? `<a href="#inventory" class="btn btn-ghost btn-small">Go to inventory</a>` : ""}
      </div>
    `;
  }

  function renderExpiringRow({ it, days }) {
    const fs = util.freshnessStatus(it.expirationDate);
    const label = days < 0
      ? `Past date`
      : days === 0 ? "Today" : days === 1 ? "Tomorrow" : `${days} days`;
    return `
      <li class="expiring-row" data-id="${it.id}">
        <span class="freshness-dot freshness-${fs.level}"></span>
        <div class="er-main">
          <div class="er-name">${util.escapeHtml(it.displayName || util.ingredientDisplay(it.ingredientKey))}</div>
          <div class="er-sub">${it.quantity ? it.quantity + (it.unit ? " " + util.escapeHtml(it.unit) : "") + " · " : ""}${locLabel(it.location)}</div>
        </div>
        <div class="er-days freshness-text-${fs.level}">${label}</div>
      </li>
    `;
  }

  function locLabel(loc) {
    return ({
      "fridge": "Fridge", "pantry": "Pantry", "freezer": "Freezer",
      "spice-rack": "Spice rack", "condiments": "Condiments"
    })[loc] || loc;
  }

  function renderRecipePickCard(s) {
    const r = s.recipe;
    const tierLabel = s.tier === "ready" ? "Ready tonight" : s.tier === "near" ? "Near match" : "Stretch";
    return `
      <article class="recipe-card" data-id="${r.id}">
        <div class="recipe-card-header">
          <div class="pill pill-${s.tier}">${tierLabel}</div>
          <div class="recipe-time">${r.time} min</div>
        </div>
        <h3 class="recipe-name">${util.escapeHtml(r.name)}</h3>
        <p class="recipe-reason">${util.escapeHtml(s.reason)}</p>
        <div class="recipe-coverage">
          <div class="coverage-bar"><span style="width:${s.coverage}%"></span></div>
          <span class="coverage-label">${s.coverage}% covered</span>
        </div>
        <footer class="recipe-card-footer">
          <button class="btn btn-ghost btn-small" data-action="open-recipe" data-id="${r.id}">View details</button>
          <button class="btn btn-primary btn-small" data-action="cook" data-id="${r.id}">I'll make this</button>
        </footer>
      </article>
    `;
  }

  function renderReuseStrip(attention, recipes, state) {
    // If anything is close to expiring, find quick reuse recipes for it.
    if (!attention.length) return "";
    const first = attention[0].it;
    const key = first.ingredientKey;
    const hints = window.REUSE_HINTS[key];
    if (!hints || !hints.length) return "";

    return `
      <section class="panel reuse-panel">
        <div class="panel-header">
          <h2>Reuse ideas for your ${util.ingredientDisplay(key).toLowerCase()}</h2>
        </div>
        <ul class="reuse-list">
          ${hints.map(h => `<li class="reuse-chip">${util.escapeHtml(h)}</li>`).join("")}
        </ul>
      </section>
    `;
  }

  function renderPlanStrip(state) {
    const today = util.todayISO();
    const upcoming = [];
    for (let i = 0; i < 4; i++) {
      const d = util.addDays(today, i);
      upcoming.push({ date: d, entry: state.plan[d] });
    }
    return `
      <section class="panel plan-strip">
        <div class="panel-header">
          <h2>This week</h2>
          <a href="#planner" class="link">Open planner</a>
        </div>
        <div class="plan-days">
          ${upcoming.map(u => {
            const recipe = u.entry ? window.RECIPE_LIBRARY.find(r => r.id === u.entry.recipeId) : null;
            const label = u.date === today ? "Tonight" : new Date(u.date + "T00:00:00").toLocaleDateString(undefined, { weekday: "short" });
            return `
              <div class="plan-day">
                <div class="plan-day-label">${label}</div>
                <div class="plan-day-body">
                  ${recipe
                    ? `<div class="plan-day-name">${util.escapeHtml(recipe.name)}</div>
                       <div class="plan-day-sub">${recipe.time} min · ${util.escapeHtml(recipe.cuisine)}</div>`
                    : `<div class="plan-day-empty">Not planned</div>`}
                </div>
              </div>
            `;
          }).join("")}
        </div>
      </section>
    `;
  }

  function bind(root) {
    root.querySelectorAll('[data-action="open-recipe"]').forEach(el => {
      el.addEventListener("click", () => {
        location.hash = "suggestions";
        sessionStorage.setItem("pantry:openRecipe", el.dataset.id);
      });
    });
    root.querySelectorAll('[data-action="cook"]').forEach(el => {
      el.addEventListener("click", () => {
        const id = el.dataset.id;
        store.update(s => {
          s.plan[util.todayISO()] = { recipeId: id };
        });
        location.hash = "suggestions";
        sessionStorage.setItem("pantry:openRecipe", id);
      });
    });
  }

  window.dashboardView = { render };
})();
