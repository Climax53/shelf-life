// Thin localStorage wrapper. All state is kept under a single namespaced root
// so the tool is easy to export or clear without tangling other apps.

(function () {
  const ROOT_KEY = "pantry-planner.v1";

  const defaults = {
    inventory: [],
    leftovers: [],
    plan: {},             // { "YYYY-MM-DD": { recipeId, note } }
    customIngredients: {},// { "custom-key": { name, category, shelf } }
    customRecipes: [],    // [{ id, name, ingredients: [{ key, displayName, qty, unit }], steps: [string], notes, tags }]
    preferences: {
      diet: "any",        // any | vegetarian
      avoid: [],          // array of ingredient keys to exclude
      defaultLocation: "fridge"
    },
    stats: {
      savedCount: 0,      // items marked used before expiration
      wastedCount: 0,     // items marked expired/discarded
      cookedCount: 0,     // meals logged as made
      lastUsed: null
    }
  };

  function load() {
    try {
      const raw = localStorage.getItem(ROOT_KEY);
      if (!raw) return structuredClone(defaults);
      const parsed = JSON.parse(raw);
      return Object.assign(structuredClone(defaults), parsed, {
        preferences: Object.assign({}, defaults.preferences, parsed.preferences || {}),
        stats:       Object.assign({}, defaults.stats,       parsed.stats       || {})
      });
    } catch (e) {
      console.warn("Pantry Planner: storage read failed, resetting.", e);
      return structuredClone(defaults);
    }
  }

  function save(state) {
    try {
      state.stats.lastUsed = new Date().toISOString();
      localStorage.setItem(ROOT_KEY, JSON.stringify(state));
      document.dispatchEvent(new CustomEvent("pantry:state-changed"));
    } catch (e) {
      console.error("Pantry Planner: storage write failed.", e);
    }
  }

  window.store = {
    get() { return load(); },
    set(next) { save(next); },
    update(fn) {
      const s = load();
      fn(s);
      save(s);
      return s;
    },
    reset() {
      localStorage.removeItem(ROOT_KEY);
      document.dispatchEvent(new CustomEvent("pantry:state-changed"));
    },
    exportJSON() {
      return JSON.stringify(load(), null, 2);
    },
    importJSON(text) {
      const parsed = JSON.parse(text);
      save(Object.assign(structuredClone(defaults), parsed));
    }
  };
})();
