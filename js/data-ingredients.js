// Canonical ingredient catalog. Each entry provides a display name, category,
// default shelf life (days) by storage type, and common aliases for matching
// free-text user entries. The shelf-life numbers are conservative guidance
// for unopened product at typical home storage; they're starting points the
// user can override per item.

window.INGREDIENT_CATALOG = {
  "chicken-breast":     { name: "Chicken Breast", category: "protein", shelf: { fridge: 2, freezer: 270 }, aliases: ["chicken", "chicken breasts", "boneless chicken"] },
  "rotisserie-chicken": { name: "Rotisserie Chicken", category: "protein", shelf: { fridge: 4, freezer: 120 }, aliases: ["roast chicken", "cooked chicken", "leftover chicken"] },
  "ground-beef":        { name: "Ground Beef", category: "protein", shelf: { fridge: 2, freezer: 120 }, aliases: ["hamburger", "mince", "beef mince"] },
  "beef-chuck":         { name: "Beef Chuck", category: "protein", shelf: { fridge: 3, freezer: 270 }, aliases: ["stew meat", "chuck roast"] },
  "ground-pork":        { name: "Ground Pork", category: "protein", shelf: { fridge: 2, freezer: 120 }, aliases: ["pork mince"] },
  "pork-tenderloin":    { name: "Pork Tenderloin", category: "protein", shelf: { fridge: 3, freezer: 270 }, aliases: ["pork", "pork loin"] },
  "bacon":              { name: "Bacon", category: "protein", shelf: { fridge: 7, freezer: 90 }, aliases: [] },
  "salmon":             { name: "Salmon", category: "protein", shelf: { fridge: 2, freezer: 90 }, aliases: ["fish", "salmon fillet"] },
  "shrimp":             { name: "Shrimp", category: "protein", shelf: { fridge: 2, freezer: 180 }, aliases: ["prawns"] },
  "canned-tuna":        { name: "Canned Tuna", category: "pantry", shelf: { pantry: 1095 }, aliases: ["tuna"] },
  "egg":                { name: "Eggs", category: "dairy", shelf: { fridge: 28 }, aliases: ["eggs"] },

  "milk":               { name: "Milk", category: "dairy", shelf: { fridge: 7 }, aliases: [] },
  "heavy-cream":        { name: "Heavy Cream", category: "dairy", shelf: { fridge: 10 }, aliases: ["cream", "whipping cream"] },
  "butter":             { name: "Butter", category: "dairy", shelf: { fridge: 60, freezer: 270 }, aliases: [] },
  "cheese":             { name: "Cheese", category: "dairy", shelf: { fridge: 21 }, aliases: ["cheddar", "mozzarella", "shredded cheese"] },
  "parmesan":           { name: "Parmesan", category: "dairy", shelf: { fridge: 60 }, aliases: ["parm"] },
  "feta":               { name: "Feta", category: "dairy", shelf: { fridge: 14 }, aliases: [] },
  "coconut-milk":       { name: "Coconut Milk", category: "pantry", shelf: { pantry: 730, fridge: 7 }, aliases: [] },

  "onion":              { name: "Onion", category: "produce", shelf: { pantry: 30, fridge: 60 }, aliases: ["yellow onion", "white onion"] },
  "green-onion":        { name: "Green Onion", category: "produce", shelf: { fridge: 7 }, aliases: ["scallion", "scallions"] },
  "garlic":             { name: "Garlic", category: "produce", shelf: { pantry: 90 }, aliases: [] },
  "ginger":             { name: "Ginger", category: "produce", shelf: { fridge: 21 }, aliases: [] },
  "potato":             { name: "Potato", category: "produce", shelf: { pantry: 30 }, aliases: ["potatoes", "russet"] },
  "carrot":             { name: "Carrot", category: "produce", shelf: { fridge: 30 }, aliases: ["carrots"] },
  "celery":             { name: "Celery", category: "produce", shelf: { fridge: 14 }, aliases: [] },
  "bell-pepper":        { name: "Bell Pepper", category: "produce", shelf: { fridge: 10 }, aliases: ["pepper", "peppers", "capsicum"] },
  "tomato":             { name: "Tomato", category: "produce", shelf: { pantry: 5, fridge: 7 }, aliases: ["tomatoes"] },
  "lettuce":            { name: "Lettuce", category: "produce", shelf: { fridge: 7 }, aliases: ["romaine", "greens", "salad greens"] },
  "spinach":            { name: "Spinach", category: "produce", shelf: { fridge: 5 }, aliases: [] },
  "broccoli":           { name: "Broccoli", category: "produce", shelf: { fridge: 7 }, aliases: [] },
  "cucumber":           { name: "Cucumber", category: "produce", shelf: { fridge: 7 }, aliases: [] },
  "lemon":              { name: "Lemon", category: "produce", shelf: { fridge: 21 }, aliases: [] },
  "lime":               { name: "Lime", category: "produce", shelf: { fridge: 21 }, aliases: [] },
  "peas":               { name: "Peas", category: "freezer", shelf: { freezer: 240 }, aliases: [] },

  "cilantro":           { name: "Cilantro", category: "produce", shelf: { fridge: 7 }, aliases: ["coriander"] },
  "parsley":            { name: "Parsley", category: "produce", shelf: { fridge: 7 }, aliases: [] },
  "basil":              { name: "Basil", category: "produce", shelf: { fridge: 5 }, aliases: [] },
  "dill":               { name: "Dill", category: "produce", shelf: { fridge: 7 }, aliases: [] },

  "rice":               { name: "Rice", category: "pantry", shelf: { pantry: 730 }, aliases: [] },
  "pasta":              { name: "Pasta", category: "pantry", shelf: { pantry: 730 }, aliases: ["spaghetti", "penne", "noodles"] },
  "ramen-noodles":      { name: "Ramen Noodles", category: "pantry", shelf: { pantry: 365 }, aliases: ["ramen"] },
  "bread":              { name: "Bread", category: "pantry", shelf: { pantry: 5, fridge: 14, freezer: 90 }, aliases: [] },
  "tortilla":           { name: "Tortillas", category: "pantry", shelf: { pantry: 7, fridge: 21 }, aliases: ["tortillas", "flour tortillas"] },
  "flour":              { name: "Flour", category: "pantry", shelf: { pantry: 365 }, aliases: [] },
  "oats":               { name: "Oats", category: "pantry", shelf: { pantry: 730 }, aliases: ["rolled oats", "oatmeal"] },
  "canned-tomato":      { name: "Canned Tomatoes", category: "pantry", shelf: { pantry: 730 }, aliases: ["tomato sauce", "diced tomatoes", "crushed tomatoes"] },
  "canned-beans":       { name: "Canned Beans", category: "pantry", shelf: { pantry: 1095 }, aliases: ["beans", "black beans", "kidney beans"] },

  "olive-oil":          { name: "Olive Oil", category: "pantry", shelf: { pantry: 540 }, aliases: ["evoo"] },
  "sesame-oil":         { name: "Sesame Oil", category: "pantry", shelf: { pantry: 365 }, aliases: [] },
  "soy-sauce":          { name: "Soy Sauce", category: "pantry", shelf: { pantry: 1095 }, aliases: [] },
  "mayo":               { name: "Mayonnaise", category: "condiment", shelf: { fridge: 60 }, aliases: ["mayonnaise"] },
  "pesto":              { name: "Pesto", category: "condiment", shelf: { fridge: 14 }, aliases: [] },

  "salt":               { name: "Salt", category: "spice", shelf: { pantry: 3650 }, aliases: [] },
  "black-pepper":       { name: "Black Pepper", category: "spice", shelf: { pantry: 730 }, aliases: ["pepper"] },
  "cumin":              { name: "Cumin", category: "spice", shelf: { pantry: 730 }, aliases: [] },
  "chili-powder":       { name: "Chili Powder", category: "spice", shelf: { pantry: 730 }, aliases: [] },
  "paprika":            { name: "Paprika", category: "spice", shelf: { pantry: 730 }, aliases: [] },
  "curry-powder":       { name: "Curry Powder", category: "spice", shelf: { pantry: 730 }, aliases: [] },
  "red-pepper-flakes":  { name: "Red Pepper Flakes", category: "spice", shelf: { pantry: 730 }, aliases: [] },
  "bay-leaf":           { name: "Bay Leaf", category: "spice", shelf: { pantry: 730 }, aliases: [] },

  "chicken-broth":      { name: "Chicken Broth", category: "pantry", shelf: { pantry: 730, fridge: 5 }, aliases: ["chicken stock", "broth"] },
  "beef-broth":         { name: "Beef Broth", category: "pantry", shelf: { pantry: 730, fridge: 5 }, aliases: ["beef stock"] }
};

// Reverse-lookup helpers. Given free text, try to find a canonical id.
window.lookupIngredient = function(input) {
  if (!input) return null;
  const q = String(input).trim().toLowerCase();
  if (window.INGREDIENT_CATALOG[q]) return q;
  for (const key of Object.keys(window.INGREDIENT_CATALOG)) {
    const item = window.INGREDIENT_CATALOG[key];
    if (item.name.toLowerCase() === q) return key;
    if (item.aliases && item.aliases.some(a => a.toLowerCase() === q)) return key;
  }
  // Loose match: replace spaces with hyphens
  const slug = q.replace(/\s+/g, "-");
  if (window.INGREDIENT_CATALOG[slug]) return slug;
  return null;
};

// Reuse pairings: when an ingredient is leftover, which other recipes
// prominently use it? Auto-derived from RECIPE_LIBRARY, but we also seed
// a small set of idea pairings that surface even without recipes loaded.
window.REUSE_HINTS = {
  "onion":        ["Pasta sauce", "Stir fry", "Soup", "Omelet"],
  "cilantro":     ["Rice bowl", "Tacos", "Curry garnish", "Salsa"],
  "heavy-cream":  ["Creamy pasta", "Tomato soup", "Mashed potatoes", "Quick curry"],
  "rotisserie-chicken": ["Wraps", "Salad", "Quesadilla", "Chicken soup"],
  "tortilla":     ["Quesadilla", "Flatbread pizza", "Breakfast burrito"],
  "basil":        ["Pesto pasta", "Tomato soup", "Caprese salad"],
  "spinach":      ["Omelet", "Frittata", "Creamy pasta", "Salad"],
  "bell-pepper":  ["Fajitas", "Stir fry", "Stuffed peppers", "Frittata"],
  "bacon":        ["Carbonara", "Breakfast plate", "Salad topping"],
  "coconut-milk": ["Coconut curry", "Smoothie", "Rice cooked in coconut"],
  "cheese":       ["Quesadilla", "Mac and cheese", "Omelet", "Grilled cheese"]
};
