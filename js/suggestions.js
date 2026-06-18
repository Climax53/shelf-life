// Matching engine: given current inventory and preferences, score recipes.
// Scoring balances how much of the recipe a user already owns, how urgently
// ingredients need to be used, and whether all essentials are covered.

(function () {

  function inventoryIndex(inventory) {
    // Returns { [ingredientKey]: { totalAmount, earliestExpDays, items: [] } }
    const idx = {};
    for (const item of inventory) {
      if (!item.ingredientKey) continue;
      const existing = idx[item.ingredientKey] || { totalAmount: 0, earliestExpDays: null, items: [] };
      const amt = Number(item.quantity) || 0;
      existing.totalAmount += amt;
      existing.items.push(item);
      const days = util.daysUntil(item.expirationDate);
      if (days != null) {
        if (existing.earliestExpDays == null || days < existing.earliestExpDays) {
          existing.earliestExpDays = days;
        }
      }
      idx[item.ingredientKey] = existing;
    }
    return idx;
  }

  function scoreRecipe(recipe, idx, prefs) {
    if (prefs.diet === "vegetarian" && (recipe.protein === "chicken" || recipe.protein === "beef" || recipe.protein === "pork" || recipe.protein === "fish" || recipe.protein === "shrimp")) {
      return null; // filtered out
    }
    if (prefs.avoid && prefs.avoid.length) {
      for (const ing of recipe.ingredients) {
        if (prefs.avoid.indexOf(ing.key) !== -1 && ing.essential) return null;
      }
    }

    let have = [], needed = [], usesUpSoon = [];
    let essentialTotal = 0, essentialHave = 0;
    let urgencyBonus = 0;
    let pantryCoverage = 0;

    for (const ing of recipe.ingredients) {
      const entry = idx[ing.key];
      if (ing.essential) essentialTotal += 1;
      if (entry && entry.totalAmount > 0) {
        have.push(ing);
        pantryCoverage += 1;
        if (ing.essential) essentialHave += 1;
        if (entry.earliestExpDays != null) {
          if (entry.earliestExpDays <= 2) {
            urgencyBonus += 14;
            usesUpSoon.push(ing.key);
          } else if (entry.earliestExpDays <= 5) {
            urgencyBonus += 6;
            usesUpSoon.push(ing.key);
          }
        }
      } else {
        needed.push(ing);
      }
    }

    const total = recipe.ingredients.length;
    const coverage = total ? pantryCoverage / total : 0;
    const essentialCoverage = essentialTotal ? essentialHave / essentialTotal : 1;
    const missingEssentials = essentialTotal - essentialHave;

    // Base score from coverage, weighted more heavily by essentials.
    let score = coverage * 40 + essentialCoverage * 40 + urgencyBonus;

    // Penalty if missing multiple essentials — it's not really a "can make"
    if (missingEssentials >= 2) score -= 20;
    if (missingEssentials >= 3) score -= 15;

    // Small bonus for quick meals on busy nights
    if (recipe.time <= 20) score += 3;

    // Leftover forecast: ingredients where the recipe only uses a fraction
    const leftoverForecast = [];
    for (const ing of have) {
      if (ing.amount < 0.9) {
        leftoverForecast.push({ key: ing.key, usedFraction: ing.amount });
      }
    }

    let tier;
    if (missingEssentials === 0) tier = "ready";
    else if (missingEssentials <= 2 && needed.length <= 3) tier = "near";
    else tier = "stretch";

    return {
      recipe,
      score: Math.round(score * 10) / 10,
      tier,
      coverage: Math.round(coverage * 100),
      essentialCoverage: Math.round(essentialCoverage * 100),
      have,
      needed,
      usesUpSoon,
      leftoverForecast,
      reason: buildReason(recipe, have, usesUpSoon, tier, needed)
    };
  }

  function buildReason(recipe, have, usesUpSoon, tier, needed) {
    const parts = [];
    if (usesUpSoon.length) {
      const names = usesUpSoon.map(k => util.ingredientDisplay(k)).slice(0, 2);
      parts.push(`Uses ${names.join(" and ")} before it turns`);
    }
    if (tier === "ready") {
      parts.push("Everything essential is on hand");
    } else if (tier === "near" && needed.length) {
      const firstMissing = needed.filter(n => n.essential).slice(0, 2).map(n => util.ingredientDisplay(n.key));
      if (firstMissing.length) parts.push(`Just needs ${firstMissing.join(" and ")}`);
    }
    if (!parts.length) {
      parts.push(`Uses ${have.length} of what you have`);
    }
    return parts.join(" • ");
  }

  function rank(recipes, inventory, prefs, filters) {
    const idx = inventoryIndex(inventory);
    let scored = [];
    for (const r of recipes) {
      const s = scoreRecipe(r, idx, prefs);
      if (!s) continue;
      scored.push(s);
    }

    if (filters) {
      if (filters.tier && filters.tier !== "all") {
        scored = scored.filter(s => s.tier === filters.tier);
      }
      if (filters.cuisine && filters.cuisine !== "any") {
        scored = scored.filter(s => s.recipe.cuisine === filters.cuisine);
      }
      if (filters.protein && filters.protein !== "any") {
        scored = scored.filter(s => s.recipe.protein === filters.protein);
      }
      if (filters.maxTime) {
        scored = scored.filter(s => s.recipe.time <= filters.maxTime);
      }
      if (filters.tag) {
        scored = scored.filter(s => s.recipe.tags && s.recipe.tags.indexOf(filters.tag) !== -1);
      }
    }

    scored.sort((a, b) => b.score - a.score);
    return scored;
  }

  // When the user picks a dinner, forecast what will remain of each
  // partial-use ingredient and suggest recipes that reuse that ingredient.
  function reuseSuggestions(scoredPick, allRecipes, inventory, prefs) {
    if (!scoredPick) return [];
    const leftoverKeys = scoredPick.leftoverForecast.map(l => l.key);
    if (!leftoverKeys.length) return [];

    // Score the whole library again, but boost recipes that use leftover keys
    // and hide the recipe that was just picked.
    const idx = inventoryIndex(inventory);
    const results = [];
    for (const r of allRecipes) {
      if (r.id === scoredPick.recipe.id) continue;
      const scored = scoreRecipe(r, idx, prefs);
      if (!scored) continue;
      const reused = r.ingredients.filter(i => leftoverKeys.indexOf(i.key) !== -1).map(i => i.key);
      if (!reused.length) continue;
      scored.reusedKeys = reused;
      scored.score += reused.length * 8;
      results.push(scored);
    }
    results.sort((a, b) => b.score - a.score);
    return results.slice(0, 4);
  }

  window.suggestions = { rank, reuseSuggestions, inventoryIndex, scoreRecipe };
})();
