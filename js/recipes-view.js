// Recipes view: browse all recipes (built-in + user-created), open one to see steps,
// and add/edit/delete custom recipes. Custom recipes live in store.customRecipes.
(function () {
  function render() {
    const root = document.getElementById("view-recipes");
    if (!root) return;

    const state = store.get();
    const customRecipes = state.customRecipes || [];

    const builtIn = (window.RECIPE_LIBRARY || []).map(r => ({ ...r, _source: "builtin" }));
    const custom = customRecipes.map(r => ({ ...r, _source: "custom" }));
    const all = [...custom, ...builtIn];

    const search = (root.dataset.search || "").toLowerCase();
    const filterSrc = root.dataset.filterSource || "all";

    const filtered = all.filter(r => {
      if (filterSrc === "custom" && r._source !== "custom") return false;
      if (filterSrc === "builtin" && r._source !== "builtin") return false;
      if (search) {
        const hay = [r.name, ...(r.tags || []), ...(r.ingredients || []).map(i => i.displayName || util.ingredientDisplay(i.key))].join(" ").toLowerCase();
        if (!hay.includes(search)) return false;
      }
      return true;
    });

    root.innerHTML = `
      <header class="view-header">
        <div>
          <h1>Recipes</h1>
          <p class="sub">${all.length} recipe${all.length === 1 ? "" : "s"} · ${custom.length} of yours</p>
        </div>
        <div class="header-actions">
          <button class="btn btn-primary" data-action="add-open">Add recipe</button>
        </div>
      </header>

      <div class="filters">
        <input class="input search" type="search" placeholder="Search recipes" value="${util.escapeHtml(root.dataset.search || "")}" data-role="search" />
        <div class="chip-row">
          ${chip("filter-source", "all", "All", filterSrc)}
          ${chip("filter-source", "custom", "My recipes", filterSrc)}
          ${chip("filter-source", "builtin", "Library", filterSrc)}
        </div>
      </div>

      ${filtered.length === 0
        ? `<div class="empty-state small"><p>No recipes match.</p></div>`
        : `<ul class="inventory-list">${filtered.map(renderRow).join("")}</ul>`}

      ${renderEditor(root.dataset.editing)}
      ${renderViewer(root.dataset.viewing)}
    `;
    bind(root);
  }

  function chip(group, value, label, current) {
    const active = current === value ? " active" : "";
    return `<button class="chip${active}" data-role="chip" data-group="${group}" data-value="${value}">${util.escapeHtml(label)}</button>`;
  }

  function renderRow(r) {
    const ingCount = (r.ingredients || []).length;
    const stepCount = (r.steps || []).length;
    const minutes = r.time != null ? `${r.time} min` : "";
    const tags = (r.tags || []).slice(0, 3).map(t => `<span class="tag">${util.escapeHtml(t)}</span>`).join("");
    const sourceTag = r._source === "custom" ? `<span class="tag tag-custom">Yours</span>` : "";
    return `
      <li class="inventory-row" data-action="view" data-id="${util.escapeHtml(r.id)}" data-source="${r._source}" style="cursor:pointer">
        <div class="row-left">
          <div class="row-main">
            <div class="row-title">${util.escapeHtml(r.name)} ${sourceTag}</div>
            <div class="row-meta">
              ${minutes ? `<span>${minutes}</span><span class="meta-sep">·</span>` : ""}
              <span>${ingCount} ingredient${ingCount === 1 ? "" : "s"}</span>
              <span class="meta-sep">·</span>
              <span>${stepCount} step${stepCount === 1 ? "" : "s"}</span>
              ${tags ? `<span class="meta-sep">·</span>${tags}` : ""}
            </div>
          </div>
        </div>
        <div class="row-right">
          <div class="row-actions">
            ${r._source === "custom" ? `
              <button class="btn-icon" data-action="edit" data-id="${util.escapeHtml(r.id)}" aria-label="Edit">${window.icons.pencil}</button>
              <button class="btn-icon" data-action="delete" data-id="${util.escapeHtml(r.id)}" aria-label="Delete">${window.icons.trash}</button>
            ` : ""}
          </div>
        </div>
      </li>
    `;
  }

  function renderViewer(viewing) {
    if (!viewing) return "";
    const [source, id] = viewing.split(":");
    const r = source === "custom"
      ? (store.get().customRecipes || []).find(x => x.id === id)
      : (window.RECIPE_LIBRARY || []).find(x => x.id === id);
    if (!r) return "";
    const ings = (r.ingredients || []).map(i => {
      const name = i.displayName || util.ingredientDisplay(i.key);
      const qty = (i.qty || i.amount || "");
      const unit = i.unit || "";
      return `<li>${util.escapeHtml(String(qty))}${qty && unit ? " " : ""}${util.escapeHtml(unit)}${qty || unit ? " · " : ""}${util.escapeHtml(name)}</li>`;
    }).join("");
    const steps = (r.steps || []).map(s => `<li>${util.escapeHtml(s)}</li>`).join("");
    return `
      <div class="modal-backdrop" data-role="viewer-close">
        <div class="modal" role="dialog" aria-label="Recipe">
          <header class="modal-header">
            <h2>${util.escapeHtml(r.name)}</h2>
            <button class="btn-icon" data-role="viewer-close" aria-label="Close">×</button>
          </header>
          <div class="modal-body">
            ${r.time ? `<p class="muted small">${r.time} min · ${util.escapeHtml(r.effort || "")}</p>` : ""}
            <h3>Ingredients</h3>
            <ul>${ings || "<li>(none listed)</li>"}</ul>
            <h3>Steps</h3>
            ${steps ? `<ol>${steps}</ol>` : "<p class='muted small'>(no steps recorded)</p>"}
            ${r.notes ? `<h3>Notes</h3><p>${util.escapeHtml(r.notes)}</p>` : ""}
          </div>
          <footer class="modal-footer">
            <button type="button" class="btn btn-ghost" data-role="viewer-close">Close</button>
          </footer>
        </div>
      </div>
    `;
  }

  function renderEditor(editingId) {
    if (editingId == null) return "";
    const state = store.get();
    const existing = editingId === "new" ? null : (state.customRecipes || []).find(r => r.id === editingId);
    const r = existing || { id: "new", name: "", time: 30, effort: "easy", ingredients: [{ key: "", displayName: "", qty: "", unit: "" }], steps: [""], notes: "", tags: [] };

    const ingredientOptions = Object.keys(window.INGREDIENT_CATALOG)
      .sort((a, b) => window.INGREDIENT_CATALOG[a].name.localeCompare(window.INGREDIENT_CATALOG[b].name))
      .map(k => `<option value="${k}">${util.escapeHtml(window.INGREDIENT_CATALOG[k].name)}</option>`)
      .join("");

    const customOptions = Object.entries(state.customIngredients || {})
      .map(([k, v]) => `<option value="${k}">${util.escapeHtml(v.name)}</option>`)
      .join("");

    const ingRows = (r.ingredients || []).map((i, idx) => `
      <div class="recipe-ingredient-row" data-idx="${idx}">
        <select name="ing-key-${idx}" data-role="ing-key">
          <option value="">— pick or type below —</option>
          ${customOptions ? `<optgroup label="Your custom ingredients">${customOptions}</optgroup>` : ""}
          <optgroup label="Library">${ingredientOptions}</optgroup>
        </select>
        <input type="text" name="ing-name-${idx}" placeholder="Free-text name" value="${util.escapeHtml(i.displayName || "")}" />
        <input type="text" name="ing-qty-${idx}" placeholder="Qty" value="${util.escapeHtml(String(i.qty || ""))}" />
        <input type="text" name="ing-unit-${idx}" placeholder="Unit" value="${util.escapeHtml(i.unit || "")}" />
        <button type="button" class="btn-icon" data-action="remove-ing" data-idx="${idx}" aria-label="Remove">×</button>
      </div>
    `).join("");

    const stepRows = (r.steps && r.steps.length ? r.steps : [""]).map((s, idx) => `
      <div class="recipe-step-row" data-idx="${idx}">
        <span class="step-num">${idx + 1}</span>
        <textarea name="step-${idx}" rows="2" placeholder="Describe this step…">${util.escapeHtml(s || "")}</textarea>
        <button type="button" class="btn-icon" data-action="remove-step" data-idx="${idx}" aria-label="Remove">×</button>
      </div>
    `).join("");

    return `
      <div class="modal-backdrop" data-role="modal-close">
        <div class="modal modal-lg" role="dialog" aria-label="Recipe editor">
          <header class="modal-header">
            <h2>${existing ? "Edit recipe" : "Add a recipe"}</h2>
            <button class="btn-icon" data-role="modal-close" aria-label="Close">×</button>
          </header>
          <form class="modal-body" data-role="recipe-form" data-id="${util.escapeHtml(r.id)}">
            <label class="field">
              <span>Recipe name</span>
              <input type="text" name="name" required value="${util.escapeHtml(r.name || "")}" placeholder="e.g. Grandma's chili" />
            </label>
            <div class="field-row">
              <label class="field">
                <span>Total time (min)</span>
                <input type="number" name="time" min="0" value="${r.time != null ? r.time : ""}" />
              </label>
              <label class="field">
                <span>Effort</span>
                <select name="effort">
                  <option value="easy" ${r.effort === "easy" ? "selected" : ""}>Easy</option>
                  <option value="medium" ${r.effort === "medium" ? "selected" : ""}>Medium</option>
                  <option value="involved" ${r.effort === "involved" ? "selected" : ""}>Involved</option>
                </select>
              </label>
            </div>

            <div class="field">
              <span>Ingredients</span>
              <div data-role="ingredients">${ingRows}</div>
              <button type="button" class="btn btn-ghost btn-small" data-action="add-ing">+ Add ingredient</button>
            </div>

            <div class="field">
              <span>Steps</span>
              <div data-role="steps">${stepRows}</div>
              <button type="button" class="btn btn-ghost btn-small" data-action="add-step">+ Add step</button>
            </div>

            <label class="field">
              <span>Notes</span>
              <textarea name="notes" rows="2" placeholder="Optional">${util.escapeHtml(r.notes || "")}</textarea>
            </label>

            <footer class="modal-footer">
              ${existing ? `<button type="button" class="btn btn-danger-ghost" data-action="delete-from-editor">Remove</button>` : ""}
              <button type="button" class="btn btn-ghost" data-role="modal-close">Cancel</button>
              <button type="submit" class="btn btn-primary">${existing ? "Save changes" : "Add recipe"}</button>
            </footer>
          </form>
        </div>
      </div>
    `;
  }

  function bind(root) {
    const searchInput = root.querySelector('[data-role="search"]');
    if (searchInput) {
      searchInput.addEventListener("input", util.debounce(e => {
        root.dataset.search = e.target.value;
        render();
        const restored = root.querySelector('[data-role="search"]');
        if (restored) restored.focus();
      }, 150));
    }
    root.querySelectorAll('[data-role="chip"]').forEach(el => {
      el.addEventListener("click", () => {
        root.dataset[camel(el.dataset.group)] = el.dataset.value;
        render();
      });
    });

    root.querySelectorAll('[data-action="view"]').forEach(el => {
      el.addEventListener("click", (ev) => {
        if (ev.target.closest('[data-action="edit"]') || ev.target.closest('[data-action="delete"]')) return;
        root.dataset.viewing = el.dataset.source + ":" + el.dataset.id;
        render();
      });
    });
    root.querySelectorAll('[data-role="viewer-close"]').forEach(el => {
      el.addEventListener("click", e => {
        if (e.target === el) {
          delete root.dataset.viewing;
          render();
        }
      });
    });

    root.querySelectorAll('[data-action="add-open"]').forEach(el => {
      el.addEventListener("click", () => { root.dataset.editing = "new"; render(); });
    });
    root.querySelectorAll('[data-action="edit"]').forEach(el => {
      el.addEventListener("click", (ev) => {
        ev.stopPropagation();
        root.dataset.editing = el.dataset.id;
        render();
      });
    });
    root.querySelectorAll('[data-action="delete"]').forEach(el => {
      el.addEventListener("click", (ev) => {
        ev.stopPropagation();
        if (!confirm("Delete this recipe?")) return;
        store.update(s => { s.customRecipes = (s.customRecipes || []).filter(x => x.id !== el.dataset.id); });
        render();
      });
    });

    const form = root.querySelector('[data-role="recipe-form"]');
    if (form) {
      form.querySelector('[data-action="add-ing"]')?.addEventListener("click", () => {
        const wrap = form.querySelector('[data-role="ingredients"]');
        const idx = wrap.children.length;
        const div = document.createElement("div");
        div.className = "recipe-ingredient-row";
        div.dataset.idx = String(idx);
        div.innerHTML = `
          <select name="ing-key-${idx}" data-role="ing-key"><option value="">— pick or type —</option></select>
          <input type="text" name="ing-name-${idx}" placeholder="Free-text name" />
          <input type="text" name="ing-qty-${idx}" placeholder="Qty" />
          <input type="text" name="ing-unit-${idx}" placeholder="Unit" />
          <button type="button" class="btn-icon" data-action="remove-ing" data-idx="${idx}" aria-label="Remove">×</button>
        `;
        // Populate the new select with library options
        const select = div.querySelector("select");
        Object.keys(window.INGREDIENT_CATALOG).sort((a, b) => window.INGREDIENT_CATALOG[a].name.localeCompare(window.INGREDIENT_CATALOG[b].name)).forEach(k => {
          const opt = document.createElement("option");
          opt.value = k;
          opt.textContent = window.INGREDIENT_CATALOG[k].name;
          select.appendChild(opt);
        });
        wrap.appendChild(div);
        div.querySelector('[data-action="remove-ing"]').addEventListener("click", () => div.remove());
      });
      form.querySelectorAll('[data-action="remove-ing"]').forEach(b => {
        b.addEventListener("click", () => b.closest(".recipe-ingredient-row").remove());
      });
      form.querySelector('[data-action="add-step"]')?.addEventListener("click", () => {
        const wrap = form.querySelector('[data-role="steps"]');
        const idx = wrap.children.length;
        const div = document.createElement("div");
        div.className = "recipe-step-row";
        div.dataset.idx = String(idx);
        div.innerHTML = `
          <span class="step-num">${idx + 1}</span>
          <textarea name="step-${idx}" rows="2" placeholder="Describe this step…"></textarea>
          <button type="button" class="btn-icon" data-action="remove-step" data-idx="${idx}" aria-label="Remove">×</button>
        `;
        wrap.appendChild(div);
        div.querySelector('[data-action="remove-step"]').addEventListener("click", () => div.remove());
      });
      form.querySelectorAll('[data-action="remove-step"]').forEach(b => {
        b.addEventListener("click", () => b.closest(".recipe-step-row").remove());
      });
      form.querySelector('[data-action="delete-from-editor"]')?.addEventListener("click", () => {
        if (!confirm("Delete this recipe?")) return;
        store.update(s => { s.customRecipes = (s.customRecipes || []).filter(x => x.id !== form.dataset.id); });
        delete root.dataset.editing;
        render();
      });
      form.addEventListener("submit", e => {
        e.preventDefault();
        saveRecipe(form);
        delete root.dataset.editing;
        render();
      });
    }
    root.querySelectorAll('[data-role="modal-close"]').forEach(el => {
      el.addEventListener("click", e => {
        if (e.target === el) {
          delete root.dataset.editing;
          render();
        }
      });
    });
  }

  function saveRecipe(form) {
    const data = new FormData(form);
    const name = (data.get("name") || "").toString().trim();
    if (!name) { alert("Recipe needs a name."); return; }
    const id = form.dataset.id === "new" ? util.uid() : form.dataset.id;

    // Walk ingredient rows
    const ingredients = [];
    form.querySelectorAll('.recipe-ingredient-row').forEach(row => {
      const idx = row.dataset.idx;
      const key = (form.elements["ing-key-" + idx]?.value || "").trim();
      const dispName = (form.elements["ing-name-" + idx]?.value || "").trim();
      const qty = (form.elements["ing-qty-" + idx]?.value || "").trim();
      const unit = (form.elements["ing-unit-" + idx]?.value || "").trim();
      if (!key && !dispName) return;
      ingredients.push({ key, displayName: dispName, qty, unit });
    });

    const steps = [];
    form.querySelectorAll('.recipe-step-row').forEach(row => {
      const idx = row.dataset.idx;
      const txt = (form.elements["step-" + idx]?.value || "").trim();
      if (txt) steps.push(txt);
    });

    const record = {
      id, name,
      time: parseInt(data.get("time"), 10) || null,
      effort: data.get("effort") || "easy",
      ingredients, steps,
      notes: (data.get("notes") || "").toString().trim(),
      tags: []
    };

    store.update(s => {
      if (!s.customRecipes) s.customRecipes = [];
      const idx = s.customRecipes.findIndex(r => r.id === id);
      if (idx >= 0) s.customRecipes[idx] = record;
      else s.customRecipes.push(record);
    });
  }

  function camel(dashed) { return dashed.replace(/-(\w)/g, (_, c) => c.toUpperCase()); }

  window.recipesView = { render };
})();
