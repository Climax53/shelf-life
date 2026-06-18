// Leftovers view: log remaining meal portions or partial ingredients and
// see what each can become next.

(function () {
  function render() {
    const root = document.getElementById("view-leftovers");
    if (!root) return;
    const state = store.get();
    const recipes = window.RECIPE_LIBRARY;

    root.innerHTML = `
      <header class="view-header">
        <div>
          <h1>Leftovers</h1>
          <p class="sub">Log what's left over and turn it into the next meal.</p>
        </div>
        <div class="header-actions">
          <button class="btn btn-primary" data-action="add-leftover">Log leftover</button>
        </div>
      </header>

      ${state.leftovers.length === 0
        ? `<div class="empty-state hero">
             ${window.illustrations.emptyLeftovers}
             <h2>No leftovers logged</h2>
             <p>When you mark a meal as cooked, partial ingredients land here automatically with follow-up recipe ideas. You can also add them yourself.</p>
             <button class="btn btn-primary" data-action="add-leftover">Log a leftover</button>
           </div>`
        : `<ul class="leftover-list">
             ${state.leftovers.map(l => renderRow(l, recipes, state)).join("")}
           </ul>`}

      ${renderAddModal(root.dataset.adding === "1")}
    `;

    bind(root);
  }

  function renderRow(l, recipes, state) {
    const ideas = ideasFor(l, recipes, state);
    const ageDays = util.daysUntil(util.addDays(l.loggedAt || util.todayISO(), 4));
    return `
      <li class="leftover-row" data-id="${l.id}">
        <div class="leftover-head">
          <div>
            <div class="leftover-name">${util.escapeHtml(util.ingredientDisplay(l.ingredientKey))}</div>
            <div class="leftover-sub">${util.escapeHtml(l.note || "")}${l.sourceRecipe ? ` · from ${util.escapeHtml(l.sourceRecipe)}` : ""}</div>
          </div>
          <button class="btn-icon" data-action="remove" data-id="${l.id}" aria-label="Remove">×</button>
        </div>
        ${ideas.length
          ? `<div class="leftover-ideas">
               ${ideas.map(r => `<button class="chip chip-link" data-action="idea" data-id="${r.id}">${util.escapeHtml(r.name)}</button>`).join("")}
             </div>`
          : ""}
      </li>
    `;
  }

  function ideasFor(leftover, recipes, state) {
    // Prefer recipes that use the leftover key AND the current pantry.
    const idx = window.suggestions.inventoryIndex(state.inventory);
    return recipes
      .filter(r => r.ingredients.some(i => i.key === leftover.ingredientKey))
      .map(r => ({ r, scored: window.suggestions.scoreRecipe(r, idx, state.preferences) }))
      .filter(x => x.scored)
      .sort((a, b) => b.scored.score - a.scored.score)
      .slice(0, 4)
      .map(x => x.r);
  }

  function renderAddModal(open) {
    if (!open) return "";
    const options = Object.keys(window.INGREDIENT_CATALOG)
      .sort((a, b) => window.INGREDIENT_CATALOG[a].name.localeCompare(window.INGREDIENT_CATALOG[b].name))
      .map(k => `<option value="${k}">${util.escapeHtml(window.INGREDIENT_CATALOG[k].name)}</option>`)
      .join("");
    return `
      <div class="modal-backdrop" data-role="modal-close">
        <div class="modal" role="dialog" aria-label="Log leftover">
          <header class="modal-header">
            <h2>Log a leftover</h2>
            <button class="btn-icon" data-role="modal-close" aria-label="Close">×</button>
          </header>
          <form class="modal-body" data-role="leftover-form">
            <label class="field">
              <span>Ingredient</span>
              <select name="ingredientKey" required>
                <option value="">Choose…</option>
                ${options}
              </select>
            </label>
            <label class="field">
              <span>Note</span>
              <input type="text" name="note" placeholder="e.g. half an onion, 1 cup cream" />
            </label>
            <label class="field">
              <span>From meal (optional)</span>
              <input type="text" name="sourceRecipe" placeholder="e.g. Taco night" />
            </label>
            <footer class="modal-footer">
              <button type="button" class="btn btn-ghost" data-role="modal-close">Cancel</button>
              <button type="submit" class="btn btn-primary">Save leftover</button>
            </footer>
          </form>
        </div>
      </div>
    `;
  }

  function bind(root) {
    root.querySelectorAll('[data-action="add-leftover"]').forEach(el => {
      el.addEventListener("click", () => {
        root.dataset.adding = "1";
        render();
      });
    });

    root.querySelectorAll('[data-action="remove"]').forEach(el => {
      el.addEventListener("click", () => {
        const id = el.dataset.id;
        store.update(s => { s.leftovers = s.leftovers.filter(l => l.id !== id); });
        render();
      });
    });

    root.querySelectorAll('[data-action="idea"]').forEach(el => {
      el.addEventListener("click", () => {
        sessionStorage.setItem("pantry:openRecipe", el.dataset.id);
        location.hash = "suggestions";
      });
    });

    const form = root.querySelector('[data-role="leftover-form"]');
    if (form) {
      form.addEventListener("submit", e => {
        e.preventDefault();
        const data = new FormData(form);
        const record = {
          id: util.uid(),
          ingredientKey: data.get("ingredientKey"),
          note: data.get("note") || "",
          sourceRecipe: data.get("sourceRecipe") || "",
          loggedAt: util.todayISO()
        };
        if (!record.ingredientKey) return;
        store.update(s => { s.leftovers.unshift(record); });
        delete root.dataset.adding;
        render();
      });
    }

    root.querySelectorAll('[data-role="modal-close"]').forEach(el => {
      el.addEventListener("click", ev => {
        if (ev.target === el) {
          delete root.dataset.adding;
          render();
        }
      });
    });
  }

  window.leftoversView = { render };
})();
