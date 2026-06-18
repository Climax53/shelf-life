// Small utilities shared across modules. No external dependencies.

(function () {
  const DAY_MS = 86400000;

  window.util = {
    uid() {
      return "id-" + Math.random().toString(36).slice(2, 10) + Date.now().toString(36).slice(-4);
    },

    todayISO() {
      const d = new Date();
      d.setHours(0, 0, 0, 0);
      return d.toISOString().slice(0, 10);
    },

    parseDate(iso) {
      if (!iso) return null;
      const d = new Date(iso + "T00:00:00");
      return isNaN(d.getTime()) ? null : d;
    },

    daysUntil(iso) {
      const d = this.parseDate(iso);
      if (!d) return null;
      const today = new Date();
      today.setHours(0, 0, 0, 0);
      return Math.round((d.getTime() - today.getTime()) / DAY_MS);
    },

    addDays(iso, days) {
      const d = this.parseDate(iso) || new Date();
      d.setDate(d.getDate() + days);
      return d.toISOString().slice(0, 10);
    },

    formatDate(iso) {
      const d = this.parseDate(iso);
      if (!d) return "—";
      return d.toLocaleDateString(undefined, { month: "short", day: "numeric", year: "numeric" });
    },

    formatRelative(iso) {
      const days = this.daysUntil(iso);
      if (days === null) return "";
      if (days < 0) return `${Math.abs(days)} day${Math.abs(days) === 1 ? "" : "s"} overdue`;
      if (days === 0) return "expires today";
      if (days === 1) return "expires tomorrow";
      if (days < 7) return `expires in ${days} days`;
      if (days < 14) return `about a week left`;
      if (days < 30) return `about ${Math.round(days / 7)} weeks left`;
      return `${Math.round(days / 30)} months left`;
    },

    freshnessStatus(iso) {
      const days = this.daysUntil(iso);
      if (days === null) return { level: "unknown", label: "No date" };
      if (days < 0)   return { level: "expired",  label: "Past date" };
      if (days <= 2)  return { level: "urgent",   label: "Use soon" };
      if (days <= 5)  return { level: "soon",     label: "Use this week" };
      if (days <= 14) return { level: "fresh",    label: "Still good" };
      return { level: "long", label: "Plenty of time" };
    },

    debounce(fn, ms) {
      let t = null;
      return function () {
        clearTimeout(t);
        const args = arguments;
        t = setTimeout(() => fn.apply(null, args), ms);
      };
    },

    escapeHtml(str) {
      return String(str == null ? "" : str)
        .replace(/&/g, "&amp;")
        .replace(/</g, "&lt;")
        .replace(/>/g, "&gt;")
        .replace(/"/g, "&quot;")
        .replace(/'/g, "&#39;");
    },

    ingredientDisplay(key) {
      const item = window.INGREDIENT_CATALOG[key] || customCatalog()[key];
      return item ? item.name : this.toTitleCase(String(key || "").replace(/^custom-/, "").replace(/-/g, " "));
    },

    toTitleCase(s) {
      return String(s).replace(/\w\S*/g, w => w.charAt(0).toUpperCase() + w.slice(1));
    },

    defaultShelfDays(key, location) {
      const item = window.INGREDIENT_CATALOG[key] || customCatalog()[key];
      if (!item || !item.shelf) return null;
      if (item.shelf[location] != null) return item.shelf[location];
      // fall back to any known storage shelf
      const firstKey = Object.keys(item.shelf)[0];
      return firstKey ? item.shelf[firstKey] : null;
    },

    categoryOf(key) {
      const item = window.INGREDIENT_CATALOG[key] || customCatalog()[key];
      return item ? item.category : "other";
    }
  };

  function customCatalog() {
    if (window.CUSTOM_INGREDIENT_CATALOG) return window.CUSTOM_INGREDIENT_CATALOG;
    try {
      const s = window.store && window.store.get();
      window.CUSTOM_INGREDIENT_CATALOG = (s && s.customIngredients) || {};
    } catch { window.CUSTOM_INGREDIENT_CATALOG = {}; }
    return window.CUSTOM_INGREDIENT_CATALOG;
  }
  // Refresh custom catalog whenever state changes
  document.addEventListener("pantry:state-changed", () => {
    try {
      const s = window.store && window.store.get();
      window.CUSTOM_INGREDIENT_CATALOG = (s && s.customIngredients) || {};
    } catch {}
  });
})();
