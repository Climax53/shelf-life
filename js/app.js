// Hash-based router and top-level initialization.

(function () {
  const ROUTES = [
    { id: "dashboard",   hash: "",              label: "Dashboard",    view: () => window.dashboardView.render() },
    { id: "inventory",   hash: "inventory",     label: "Inventory",    view: () => window.inventoryView.render() },
    { id: "suggestions", hash: "suggestions",   label: "Suggestions",  view: () => window.suggestionsView.render() },
    { id: "recipes",     hash: "recipes",       label: "Recipes",      view: () => window.recipesView.render() },
    { id: "leftovers",   hash: "leftovers",     label: "Leftovers",    view: () => window.leftoversView.render() },
    { id: "planner",     hash: "planner",       label: "Plan",         view: () => window.plannerView.render() }
  ];

  function currentRoute() {
    const h = (location.hash || "").replace(/^#/, "");
    return ROUTES.find(r => r.hash === h) || ROUTES[0];
  }

  function showView(route) {
    for (const r of ROUTES) {
      const el = document.getElementById("view-" + r.id);
      if (el) el.hidden = r.id !== route.id;
    }
    document.querySelectorAll(".nav-link").forEach(link => {
      link.classList.toggle("active", link.dataset.route === route.id);
    });
    route.view();
    // Scroll back to top on route change to avoid mid-page jumps.
    window.scrollTo(0, 0);
  }

  function renderAll() {
    const route = currentRoute();
    showView(route);
  }

  function bindGlobal() {
    window.addEventListener("hashchange", renderAll);
    document.addEventListener("pantry:state-changed", () => {
      // Re-render only the current view to keep badges/counters in sync.
      const r = currentRoute();
      r.view();
      updateNavBadges();
    });

    document.getElementById("nav-settings-btn")?.addEventListener("click", openSettings);
  }

  function updateNavBadges() {
    const state = store.get();
    const urgent = state.inventory.filter(i => {
      const lv = util.freshnessStatus(i.expirationDate).level;
      return lv === "urgent" || lv === "expired";
    }).length;
    const invBadge = document.getElementById("badge-inventory");
    if (invBadge) {
      if (urgent > 0) { invBadge.hidden = false; invBadge.textContent = String(urgent); }
      else invBadge.hidden = true;
    }

    const lo = state.leftovers.length;
    const loBadge = document.getElementById("badge-leftovers");
    if (loBadge) {
      if (lo > 0) { loBadge.hidden = false; loBadge.textContent = String(lo); }
      else loBadge.hidden = true;
    }
  }

  function openSettings() {
    const state = store.get();
    const existing = document.getElementById("settings-modal");
    if (existing) existing.remove();
    const modal = document.createElement("div");
    modal.id = "settings-modal";
    modal.className = "modal-backdrop";
    modal.innerHTML = `
      <div class="modal" role="dialog" aria-label="Settings">
        <header class="modal-header">
          <h2>Settings</h2>
          <button class="btn-icon" data-role="modal-close" aria-label="Close">×</button>
        </header>
        <div class="modal-body">
          <label class="field">
            <span>Diet</span>
            <select name="diet">
              <option value="any" ${state.preferences.diet === "any" ? "selected" : ""}>No restriction</option>
              <option value="vegetarian" ${state.preferences.diet === "vegetarian" ? "selected" : ""}>Vegetarian</option>
            </select>
          </label>

          <section class="field">
            <span>Your data</span>
            <div class="settings-data-row">
              <button class="btn btn-ghost btn-small" data-action="export">Download backup</button>
              <label class="btn btn-ghost btn-small" style="cursor:pointer">
                Import backup
                <input type="file" accept="application/json" hidden data-role="import-file" />
              </label>
              <button class="btn btn-danger-ghost btn-small" data-action="reset">Clear everything</button>
            </div>
            <p class="muted small">All data lives locally in your browser. Nothing leaves your machine.</p>
          </section>

          <section class="stats-block">
            <h3>Your kitchen stats</h3>
            <ul class="stats-list">
              <li><span>Meals cooked</span><strong>${state.stats.cookedCount}</strong></li>
              <li><span>Items used before expiration</span><strong>${state.stats.savedCount}</strong></li>
              <li><span>Items that went past date</span><strong>${state.stats.wastedCount}</strong></li>
            </ul>
          </section>
        </div>
        <footer class="modal-footer">
          <button type="button" class="btn btn-primary" data-role="modal-close">Done</button>
        </footer>
      </div>
    `;
    document.body.appendChild(modal);

    modal.querySelector('select[name="diet"]').addEventListener("change", e => {
      store.update(s => { s.preferences.diet = e.target.value; });
    });

    modal.querySelector('[data-action="export"]').addEventListener("click", () => {
      const blob = new Blob([store.exportJSON()], { type: "application/json" });
      const url = URL.createObjectURL(blob);
      const a = document.createElement("a");
      a.href = url;
      a.download = `pantry-planner-${util.todayISO()}.json`;
      a.click();
      URL.revokeObjectURL(url);
    });

    modal.querySelector('[data-role="import-file"]').addEventListener("change", async e => {
      const f = e.target.files[0];
      if (!f) return;
      try {
        const text = await f.text();
        store.importJSON(text);
        modal.remove();
      } catch (err) {
        alert("That file didn't look like a Pantry Planner backup.");
      }
    });

    modal.querySelector('[data-action="reset"]').addEventListener("click", () => {
      if (confirm("Clear every inventory item, plan, and leftover? This can't be undone.")) {
        store.reset();
        modal.remove();
      }
    });

    modal.querySelectorAll('[data-role="modal-close"]').forEach(el => {
      el.addEventListener("click", ev => {
        if (ev.target === el) modal.remove();
      });
    });
  }

  function init() {
    bindGlobal();
    renderAll();
    updateNavBadges();
  }

  if (document.readyState === "loading") {
    document.addEventListener("DOMContentLoaded", init);
  } else {
    init();
  }
})();
