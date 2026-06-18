// Inventory view: list, add, edit, remove, filter. Entries live in
// store.inventory as { id, ingredientKey, displayName, quantity, unit,
// purchaseDate, expirationDate, location, opened, notes }.

(function () {
  const LOCATIONS = ["fridge", "pantry", "freezer", "spice-rack", "condiments"];

  function render() {
    const root = document.getElementById("view-inventory");
    if (!root) return;

    const state = store.get();
    const items = [...state.inventory];

    // Sort by expiration soonest first, nulls last
    items.sort((a, b) => {
      const da = util.daysUntil(a.expirationDate);
      const db = util.daysUntil(b.expirationDate);
      if (da == null && db == null) return 0;
      if (da == null) return 1;
      if (db == null) return -1;
      return da - db;
    });

    const filterLoc = root.dataset.filterLocation || "all";
    const filterFresh = root.dataset.filterFreshness || "all";
    const search = (root.dataset.search || "").toLowerCase();

    const filtered = items.filter(it => {
      if (filterLoc !== "all" && it.location !== filterLoc) return false;
      if (filterFresh !== "all") {
        const fs = util.freshnessStatus(it.expirationDate);
        if (filterFresh === "urgent" && fs.level !== "urgent" && fs.level !== "expired") return false;
        if (filterFresh === "fresh" && (fs.level === "urgent" || fs.level === "expired")) return false;
      }
      if (search && !(it.displayName || "").toLowerCase().includes(search)) return false;
      return true;
    });

    const counts = {
      total: items.length,
      urgent: items.filter(i => {
        const lv = util.freshnessStatus(i.expirationDate).level;
        return lv === "urgent" || lv === "expired";
      }).length
    };

    root.innerHTML = `
      <header class="view-header">
        <div>
          <h1>Inventory</h1>
          <p class="sub">${counts.total} items tracked · ${counts.urgent} need attention</p>
        </div>
        <div class="header-actions">
          <button class="btn btn-primary" data-action="add-open">Add ingredient</button>
        </div>
      </header>

      <div class="filters">
        <input class="input search" type="search" placeholder="Search ingredients" value="${util.escapeHtml(root.dataset.search || "")}" data-role="search" />
        <div class="chip-row">
          ${chip("filter-location", "all", "All locations", filterLoc)}
          ${LOCATIONS.map(loc => chip("filter-location", loc, locLabel(loc), filterLoc)).join("")}
        </div>
        <div class="chip-row">
          ${chip("filter-freshness", "all", "All freshness", filterFresh)}
          ${chip("filter-freshness", "urgent", "Needs attention", filterFresh)}
          ${chip("filter-freshness", "fresh", "Still fresh", filterFresh)}
        </div>
      </div>

      ${filtered.length === 0
        ? emptyState(items.length === 0)
        : `<ul class="inventory-list">
             ${filtered.map(renderRow).join("")}
           </ul>`}

      ${renderEditor(root.dataset.editing)}
    `;

    bind(root);
  }

  function locLabel(loc) {
    return ({
      "fridge": "Fridge", "pantry": "Pantry", "freezer": "Freezer",
      "spice-rack": "Spice rack", "condiments": "Condiments"
    })[loc] || loc;
  }

  function chip(group, value, label, current) {
    const active = current === value ? " active" : "";
    return `<button class="chip${active}" data-role="chip" data-group="${group}" data-value="${value}">${util.escapeHtml(label)}</button>`;
  }

  function renderRow(item) {
    const fs = util.freshnessStatus(item.expirationDate);
    const rel = util.formatRelative(item.expirationDate);
    const qty = item.quantity ? `${item.quantity}${item.unit ? " " + util.escapeHtml(item.unit) : ""}` : "";
    const category = util.categoryOf(item.ingredientKey);
    const catIcon = window.icons.forCategory(category);
    const lifePct = computeLifePercent(item);
    const lifeBar = lifePct == null ? "" : `
      <div class="life-bar freshness-bg-${fs.level}" title="Freshness" aria-hidden="true">
        <span style="width:${lifePct}%"></span>
      </div>`;
    return `
      <li class="inventory-row" data-id="${item.id}">
        <div class="row-left">
          <span class="cat-icon cat-${category}" aria-hidden="true">${catIcon}</span>
          <div class="row-main">
            <div class="row-title">
              <span class="freshness-dot freshness-${fs.level}" aria-hidden="true"></span>
              ${util.escapeHtml(item.displayName || util.ingredientDisplay(item.ingredientKey))}
            </div>
            <div class="row-meta">
              ${qty ? `<span>${qty}</span>` : ""}
              <span class="meta-sep">·</span>
              <span>${locLabel(item.location)}</span>
              ${item.opened ? `<span class="meta-sep">·</span><span>opened</span>` : ""}
            </div>
            ${lifeBar}
          </div>
        </div>
        <div class="row-right">
          <div class="row-exp">
            <div class="row-exp-date">${util.formatDate(item.expirationDate)}</div>
            <div class="row-exp-rel freshness-text-${fs.level}">${rel || fs.label}</div>
          </div>
          <div class="row-actions">
            <button class="btn-icon" data-action="edit"   data-id="${item.id}" aria-label="Edit">${window.icons.pencil}</button>
            <button class="btn-icon" data-action="use"    data-id="${item.id}" aria-label="Mark used">${window.icons.check}</button>
            <button class="btn-icon" data-action="delete" data-id="${item.id}" aria-label="Remove">${window.icons.trash}</button>
          </div>
        </div>
      </li>
    `;
  }

  function computeLifePercent(item) {
    const exp = util.daysUntil(item.expirationDate);
    if (exp == null) return null;
    // Prefer purchase-based lifespan when we have it; fall back to shelf-life estimate.
    let total = null;
    if (item.purchaseDate && item.expirationDate) {
      const purchased = util.daysUntil(item.purchaseDate);
      if (purchased != null) total = (exp - purchased);
    }
    if (!total || total <= 0) {
      total = util.defaultShelfDays(item.ingredientKey, item.location) || 14;
    }
    const remaining = Math.max(0, exp);
    const pct = Math.round((remaining / total) * 100);
    return Math.max(0, Math.min(100, pct));
  }

  function emptyState(isTrulyEmpty) {
    if (isTrulyEmpty) {
      return `
        <div class="empty-state hero">
          ${window.illustrations.emptyPantry}
          <h2>Let's stock the pantry</h2>
          <p>Add what's in your fridge, freezer, and pantry. The suggestions and expiration alerts start working as soon as you have a few items in.</p>
          <div class="empty-actions">
            <button class="btn btn-primary" data-action="add-open">Add your first ingredient</button>
            <button class="btn btn-ghost" data-action="seed">Load sample pantry</button>
          </div>
        </div>
      `;
    }
    return `<div class="empty-state small"><p>No items match these filters.</p></div>`;
  }

  function renderEditor(editingId) {
    if (editingId == null) return "";
    const state = store.get();
    const existing = editingId === "new" ? null : state.inventory.find(i => i.id === editingId);

    const item = existing || {
      id: "new",
      ingredientKey: "",
      displayName: "",
      quantity: 1,
      unit: "",
      purchaseDate: util.todayISO(),
      expirationDate: "",
      location: state.preferences.defaultLocation || "fridge",
      opened: false,
      notes: ""
    };

    const ingredientOptions = Object.keys(window.INGREDIENT_CATALOG)
      .sort((a, b) => window.INGREDIENT_CATALOG[a].name.localeCompare(window.INGREDIENT_CATALOG[b].name))
      .map(k => `<option value="${k}" ${item.ingredientKey === k ? "selected" : ""}>${util.escapeHtml(window.INGREDIENT_CATALOG[k].name)}</option>`)
      .join("");

    // A custom ingredient is one that the user added themselves — it has a
    // displayName but no matching key in the built-in catalog.
    const isCustom = !!item.ingredientKey && !window.INGREDIENT_CATALOG[item.ingredientKey];
    const isCustomSelected = isCustom || (existing && !item.ingredientKey);

    return `
      <div class="modal-backdrop" data-role="modal-close">
        <div class="modal" role="dialog" aria-label="Ingredient details">
          <header class="modal-header">
            <h2>${existing ? "Edit ingredient" : "Add ingredient"}</h2>
            <button class="btn-icon" data-role="modal-close" aria-label="Close">×</button>
          </header>
          <form class="modal-body" data-role="editor-form" data-id="${util.escapeHtml(item.id)}">
            <label class="field">
              <span>Ingredient</span>
              <select name="ingredientKey" data-role="ingredient-select">
                <option value="">Choose from list…</option>
                <option value="__custom__" ${isCustomSelected ? "selected" : ""}>+ Custom ingredient</option>
                ${ingredientOptions}
              </select>
            </label>
            <label class="field" data-role="custom-name-field" ${isCustomSelected ? "" : "hidden"}>
              <span>Custom ingredient name</span>
              <input type="text" name="customName" placeholder="e.g. Sourdough starter, Heirloom tomato" value="${util.escapeHtml(isCustom ? (item.displayName || "") : "")}" />
            </label>
            <label class="field" data-role="custom-category-field" ${isCustomSelected ? "" : "hidden"}>
              <span>Category</span>
              <select name="customCategory">
                <option value="other">Other</option>
                <option value="produce">Produce</option>
                <option value="protein">Protein</option>
                <option value="dairy">Dairy</option>
                <option value="pantry">Pantry</option>
                <option value="grain">Grain</option>
                <option value="condiment">Condiment</option>
                <option value="spice">Spice</option>
              </select>
            </label>
            <label class="field">
              <span>Display name</span>
              <input type="text" name="displayName" placeholder="Optional nickname" value="${util.escapeHtml(item.displayName || "")}" />
            </label>
            <div class="field-row">
              <label class="field">
                <span>Quantity</span>
                <input type="number" name="quantity" step="0.1" min="0" value="${item.quantity || 1}" />
              </label>
              <label class="field">
                <span>Unit</span>
                <input type="text" name="unit" placeholder="e.g. lb, can, bunch" value="${util.escapeHtml(item.unit || "")}" />
              </label>
            </div>
            <div class="field-row">
              <label class="field">
                <span>Storage</span>
                <select name="location">
                  ${LOCATIONS.map(l => `<option value="${l}" ${item.location === l ? "selected" : ""}>${locLabel(l)}</option>`).join("")}
                </select>
              </label>
              <label class="field field-check">
                <input type="checkbox" name="opened" ${item.opened ? "checked" : ""} />
                <span>Already opened</span>
              </label>
            </div>
            <div class="field-row">
              <label class="field">
                <span>Purchase date</span>
                <input type="date" name="purchaseDate" value="${util.escapeHtml(item.purchaseDate || "")}" />
              </label>
              <label class="field">
                <span>Expiration</span>
                <input type="date" name="expirationDate" value="${util.escapeHtml(item.expirationDate || "")}" />
              </label>
            </div>
            <button type="button" class="btn btn-ghost btn-small" data-action="estimate-exp">Estimate expiration</button>
            <label class="field">
              <span>Notes</span>
              <textarea name="notes" rows="2" placeholder="Optional">${util.escapeHtml(item.notes || "")}</textarea>
            </label>
            <footer class="modal-footer">
              ${existing ? `<button type="button" class="btn btn-danger-ghost" data-action="delete-from-editor">Remove</button>` : ""}
              <button type="button" class="btn btn-ghost" data-role="modal-close">Cancel</button>
              <button type="submit" class="btn btn-primary">${existing ? "Save changes" : "Add ingredient"}</button>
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
        const value = e.target.value;
        const selStart = e.target.selectionStart;
        const selEnd = e.target.selectionEnd;
        root.dataset.search = value;
        render();
        const restored = root.querySelector('[data-role="search"]');
        if (restored) {
          restored.focus();
          try { restored.setSelectionRange(selStart, selEnd); } catch (err) { /* non-text input */ }
        }
      }, 150));
    }

    root.querySelectorAll('[data-role="chip"]').forEach(el => {
      el.addEventListener("click", () => {
        const group = el.dataset.group;
        root.dataset[camel(group)] = el.dataset.value;
        render();
      });
    });

    root.querySelectorAll('[data-action="edit"]').forEach(el => {
      el.addEventListener("click", () => {
        root.dataset.editing = el.dataset.id;
        render();
      });
    });

    root.querySelectorAll('[data-action="delete"]').forEach(el => {
      el.addEventListener("click", () => removeItem(el.dataset.id));
    });

    root.querySelectorAll('[data-action="use"]').forEach(el => {
      el.addEventListener("click", () => markUsed(el.dataset.id));
    });

    root.querySelectorAll('[data-action="add-open"]').forEach(el => {
      el.addEventListener("click", () => {
        root.dataset.editing = "new";
        render();
      });
    });

    root.querySelector('[data-action="seed"]')?.addEventListener("click", seedSample);

    const form = root.querySelector('[data-role="editor-form"]');
    if (form) {
      // Show/hide the custom-name and category fields when "+ Custom ingredient" is chosen.
      const select = form.querySelector('[data-role="ingredient-select"]');
      const customNameField = form.querySelector('[data-role="custom-name-field"]');
      const customCatField = form.querySelector('[data-role="custom-category-field"]');
      if (select) {
        select.addEventListener("change", () => {
          const isCustom = select.value === "__custom__";
          if (customNameField) customNameField.hidden = !isCustom;
          if (customCatField) customCatField.hidden = !isCustom;
          if (isCustom) {
            const nameInput = customNameField?.querySelector('input[name="customName"]');
            if (nameInput) setTimeout(() => nameInput.focus(), 0);
          }
        });
      }
      form.addEventListener("submit", e => {
        e.preventDefault();
        saveFromForm(form);
        delete root.dataset.editing;
        render();
      });
      form.querySelector('[data-action="estimate-exp"]')?.addEventListener("click", () => {
        const key = form.elements.ingredientKey.value;
        const loc = form.elements.location.value;
        const days = util.defaultShelfDays(key, loc);
        const base = form.elements.purchaseDate.value || util.todayISO();
        if (days != null) {
          form.elements.expirationDate.value = util.addDays(base, days);
        }
      });
      form.querySelector('[data-action="delete-from-editor"]')?.addEventListener("click", () => {
        removeItem(form.dataset.id);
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

  function camel(dashed) {
    return dashed.replace(/-(\w)/g, (_, c) => c.toUpperCase());
  }

  function saveFromForm(form) {
    const data = new FormData(form);
    const id = form.dataset.id === "new" ? util.uid() : form.dataset.id;
    let ingredientKey = data.get("ingredientKey") || "";
    let displayName = data.get("displayName") || "";
    let customCategory = null;

    // Handle the "+ Custom ingredient" path: register the user's custom name
    // and category in the per-user custom ingredient registry so it behaves
    // like a regular ingredient elsewhere (suggestions, planner, etc.).
    if (ingredientKey === "__custom__") {
      const customName = (data.get("customName") || "").trim();
      if (!customName) {
        alert("Please enter a name for your custom ingredient.");
        return;
      }
      customCategory = data.get("customCategory") || "other";
      ingredientKey = "custom-" + customName.toLowerCase().replace(/[^a-z0-9]+/g, "-").replace(/^-+|-+$/g, "");
      if (!displayName) displayName = customName;
      // Register custom ingredient so utils.ingredientDisplay/categoryOf can find it.
      store.update(s => {
        if (!s.customIngredients) s.customIngredients = {};
        s.customIngredients[ingredientKey] = {
          name: customName,
          category: customCategory,
          shelf: { fridge: 14, pantry: 60, freezer: 180 }
        };
      });
      // Refresh in-memory cache used by util.ingredientDisplay
      window.CUSTOM_INGREDIENT_CATALOG = store.get().customIngredients || {};
    }

    const record = {
      id,
      ingredientKey,
      displayName,
      quantity:      parseFloat(data.get("quantity")) || 0,
      unit:          data.get("unit") || "",
      purchaseDate:  data.get("purchaseDate") || null,
      expirationDate: data.get("expirationDate") || null,
      location:      data.get("location") || "fridge",
      opened:        data.get("opened") === "on",
      notes:         data.get("notes") || ""
    };
    if (!record.displayName) record.displayName = util.ingredientDisplay(record.ingredientKey);

    store.update(s => {
      const idx = s.inventory.findIndex(i => i.id === id);
      if (idx >= 0) s.inventory[idx] = record;
      else s.inventory.push(record);
      if (record.location) s.preferences.defaultLocation = record.location;
    });
  }

  function removeItem(id) {
    store.update(s => {
      s.inventory = s.inventory.filter(i => i.id !== id);
    });
    render();
  }

  function markUsed(id) {
    store.update(s => {
      const item = s.inventory.find(i => i.id === id);
      if (!item) return;
      const fs = util.freshnessStatus(item.expirationDate);
      if (fs.level === "expired") s.stats.wastedCount += 1;
      else s.stats.savedCount += 1;
      s.inventory = s.inventory.filter(i => i.id !== id);
    });
    render();
  }

  function seedSample() {
    const today = util.todayISO();
    const sample = [
      { ingredientKey: "chicken-breast", quantity: 1, unit: "lb", location: "fridge", expirationDate: util.addDays(today, 2) },
      { ingredientKey: "onion",          quantity: 3, unit: "",   location: "pantry", expirationDate: util.addDays(today, 21) },
      { ingredientKey: "garlic",         quantity: 1, unit: "head", location: "pantry", expirationDate: util.addDays(today, 45) },
      { ingredientKey: "pasta",          quantity: 1, unit: "box", location: "pantry", expirationDate: util.addDays(today, 365) },
      { ingredientKey: "heavy-cream",    quantity: 1, unit: "pint", location: "fridge", expirationDate: util.addDays(today, 4) },
      { ingredientKey: "spinach",        quantity: 1, unit: "bag", location: "fridge", expirationDate: util.addDays(today, 3) },
      { ingredientKey: "parmesan",       quantity: 0.5, unit: "cup", location: "fridge", expirationDate: util.addDays(today, 30) },
      { ingredientKey: "olive-oil",      quantity: 1, unit: "bottle", location: "pantry", expirationDate: util.addDays(today, 180) },
      { ingredientKey: "egg",            quantity: 8, unit: "",  location: "fridge", expirationDate: util.addDays(today, 18) },
      { ingredientKey: "tortilla",       quantity: 6, unit: "",  location: "pantry", expirationDate: util.addDays(today, 10) },
      { ingredientKey: "rice",           quantity: 1, unit: "bag", location: "pantry", expirationDate: util.addDays(today, 400) },
      { ingredientKey: "bell-pepper",    quantity: 2, unit: "",  location: "fridge", expirationDate: util.addDays(today, 6) },
      { ingredientKey: "canned-tomato",  quantity: 2, unit: "can", location: "pantry", expirationDate: util.addDays(today, 500) },
      { ingredientKey: "cilantro",       quantity: 1, unit: "bunch", location: "fridge", expirationDate: util.addDays(today, 2) },
      { ingredientKey: "lime",           quantity: 2, unit: "",  location: "fridge", expirationDate: util.addDays(today, 18) },
      { ingredientKey: "salt",           quantity: 1, unit: "", location: "spice-rack", expirationDate: util.addDays(today, 1000) },
      { ingredientKey: "black-pepper",   quantity: 1, unit: "", location: "spice-rack", expirationDate: util.addDays(today, 365) },
      { ingredientKey: "cumin",          quantity: 1, unit: "", location: "spice-rack", expirationDate: util.addDays(today, 365) }
    ];
    store.update(s => {
      for (const seed of sample) {
        s.inventory.push(Object.assign({
          id: util.uid(),
          displayName: util.ingredientDisplay(seed.ingredientKey),
          purchaseDate: util.todayISO(),
          opened: false,
          notes: ""
        }, seed));
      }
    });
    render();
  }

  window.inventoryView = { render };
})();
