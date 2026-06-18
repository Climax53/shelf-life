// Recipe library. Each recipe lists ingredient keys (matched against inventory),
// typical quantities, effort tier, time in minutes, cuisine, tags, and notes.
// Quantities use 'portion' units: 1.0 = roughly one full ingredient item;
// 0.5 = half; "pinch" is 0.05. Inventory matching ignores units, it cares
// about whether the ingredient exists at all — quantities drive the leftover
// forecast, not the match score.

window.RECIPE_LIBRARY = [
  {
    id: "chicken-pasta-cream",
    name: "Creamy Chicken Pasta",
    time: 30,
    effort: "easy",
    cuisine: "italian",
    tags: ["comfort", "one-pan", "family"],
    protein: "chicken",
    ingredients: [
      { key: "chicken-breast", amount: 1.0, essential: true },
      { key: "pasta", amount: 0.5, essential: true },
      { key: "heavy-cream", amount: 0.5, essential: true },
      { key: "garlic", amount: 0.2, essential: true },
      { key: "parmesan", amount: 0.3, essential: false },
      { key: "spinach", amount: 0.5, essential: false },
      { key: "olive-oil", amount: 0.05, essential: true },
      { key: "salt", amount: 0.02, essential: true },
      { key: "black-pepper", amount: 0.02, essential: true }
    ],
    steps: [
      "Sear diced chicken in olive oil, season with salt and pepper.",
      "Add minced garlic, stir for a minute.",
      "Pour in cream, reduce slightly, add cooked pasta and spinach.",
      "Finish with parmesan and black pepper."
    ]
  },
  {
    id: "veggie-stir-fry",
    name: "Weeknight Veggie Stir Fry",
    time: 20,
    effort: "easy",
    cuisine: "asian",
    tags: ["fast", "healthy", "one-pan"],
    protein: "none",
    ingredients: [
      { key: "bell-pepper", amount: 1.0, essential: false },
      { key: "broccoli", amount: 0.5, essential: false },
      { key: "carrot", amount: 1.0, essential: false },
      { key: "onion", amount: 0.5, essential: true },
      { key: "garlic", amount: 0.2, essential: true },
      { key: "ginger", amount: 0.1, essential: false },
      { key: "soy-sauce", amount: 0.1, essential: true },
      { key: "rice", amount: 0.3, essential: false },
      { key: "sesame-oil", amount: 0.05, essential: false }
    ],
    steps: [
      "Slice vegetables into thin strips.",
      "Heat oil over high heat, add aromatics briefly.",
      "Stir fry the firmer vegetables first, then softer ones.",
      "Add soy sauce at the end and serve over rice."
    ]
  },
  {
    id: "chicken-tacos",
    name: "Seasoned Chicken Tacos",
    time: 25,
    effort: "easy",
    cuisine: "mexican",
    tags: ["family", "handheld"],
    protein: "chicken",
    ingredients: [
      { key: "chicken-breast", amount: 1.0, essential: true },
      { key: "tortilla", amount: 0.5, essential: true },
      { key: "onion", amount: 0.5, essential: false },
      { key: "cilantro", amount: 0.3, essential: false },
      { key: "lime", amount: 0.5, essential: false },
      { key: "cumin", amount: 0.02, essential: false },
      { key: "chili-powder", amount: 0.02, essential: false },
      { key: "cheese", amount: 0.3, essential: false },
      { key: "salt", amount: 0.02, essential: true }
    ],
    steps: [
      "Cube chicken, season with cumin, chili powder, salt.",
      "Sear until cooked through.",
      "Warm tortillas, fill with chicken, top with onion, cilantro, cheese, and lime."
    ]
  },
  {
    id: "pasta-tomato-basil",
    name: "Tomato Basil Pasta",
    time: 20,
    effort: "easy",
    cuisine: "italian",
    tags: ["vegetarian", "pantry"],
    protein: "none",
    ingredients: [
      { key: "pasta", amount: 0.5, essential: true },
      { key: "tomato", amount: 2.0, essential: false },
      { key: "canned-tomato", amount: 0.5, essential: false },
      { key: "garlic", amount: 0.2, essential: true },
      { key: "basil", amount: 0.3, essential: false },
      { key: "olive-oil", amount: 0.1, essential: true },
      { key: "parmesan", amount: 0.2, essential: false },
      { key: "salt", amount: 0.02, essential: true }
    ],
    steps: [
      "Simmer garlic in olive oil, add tomatoes and crush.",
      "Cook pasta to al dente, reserve a cup of pasta water.",
      "Toss pasta in sauce with a splash of pasta water.",
      "Finish with torn basil and parmesan."
    ]
  },
  {
    id: "fried-rice",
    name: "Leftover Fried Rice",
    time: 15,
    effort: "easy",
    cuisine: "asian",
    tags: ["fast", "leftover-friendly", "one-pan"],
    protein: "egg",
    ingredients: [
      { key: "rice", amount: 0.5, essential: true },
      { key: "egg", amount: 2.0, essential: true },
      { key: "onion", amount: 0.3, essential: false },
      { key: "carrot", amount: 0.5, essential: false },
      { key: "peas", amount: 0.3, essential: false },
      { key: "soy-sauce", amount: 0.05, essential: true },
      { key: "sesame-oil", amount: 0.05, essential: false },
      { key: "green-onion", amount: 0.3, essential: false },
      { key: "garlic", amount: 0.1, essential: false }
    ],
    steps: [
      "Scramble egg in hot pan, set aside.",
      "Fry aromatics and vegetables.",
      "Add cold rice, break it up, toss with soy sauce.",
      "Return egg, finish with sesame oil and green onion."
    ]
  },
  {
    id: "chicken-soup",
    name: "Quick Chicken and Vegetable Soup",
    time: 35,
    effort: "easy",
    cuisine: "american",
    tags: ["comfort", "leftover-friendly", "one-pot"],
    protein: "chicken",
    ingredients: [
      { key: "chicken-breast", amount: 1.0, essential: false },
      { key: "rotisserie-chicken", amount: 0.5, essential: false },
      { key: "carrot", amount: 1.0, essential: true },
      { key: "celery", amount: 1.0, essential: false },
      { key: "onion", amount: 0.5, essential: true },
      { key: "chicken-broth", amount: 1.0, essential: true },
      { key: "garlic", amount: 0.1, essential: false },
      { key: "bay-leaf", amount: 0.05, essential: false },
      { key: "pasta", amount: 0.2, essential: false }
    ],
    steps: [
      "Sweat onion, carrot, celery in oil.",
      "Add broth, garlic, bay leaf, simmer.",
      "Add cooked or raw chicken and pasta if using.",
      "Simmer until pasta is tender, season to taste."
    ]
  },
  {
    id: "omelet",
    name: "Clean-Out-the-Fridge Omelet",
    time: 10,
    effort: "easy",
    cuisine: "american",
    tags: ["fast", "leftover-friendly"],
    protein: "egg",
    ingredients: [
      { key: "egg", amount: 3.0, essential: true },
      { key: "cheese", amount: 0.2, essential: false },
      { key: "onion", amount: 0.2, essential: false },
      { key: "bell-pepper", amount: 0.3, essential: false },
      { key: "spinach", amount: 0.2, essential: false },
      { key: "butter", amount: 0.05, essential: true },
      { key: "salt", amount: 0.01, essential: true }
    ],
    steps: [
      "Sauté fillings briefly.",
      "Whisk eggs with salt, pour into buttered pan.",
      "Add fillings to one side, fold, serve."
    ]
  },
  {
    id: "rice-bowl-chicken",
    name: "Chicken Rice Bowl",
    time: 25,
    effort: "easy",
    cuisine: "asian",
    tags: ["healthy", "leftover-friendly"],
    protein: "chicken",
    ingredients: [
      { key: "rice", amount: 0.5, essential: true },
      { key: "chicken-breast", amount: 1.0, essential: false },
      { key: "rotisserie-chicken", amount: 0.5, essential: false },
      { key: "cucumber", amount: 0.5, essential: false },
      { key: "carrot", amount: 0.5, essential: false },
      { key: "soy-sauce", amount: 0.05, essential: false },
      { key: "sesame-oil", amount: 0.03, essential: false },
      { key: "green-onion", amount: 0.2, essential: false },
      { key: "cilantro", amount: 0.2, essential: false }
    ],
    steps: [
      "Cook rice and chicken if raw.",
      "Slice cucumber and carrot thin.",
      "Build the bowl: rice, protein, vegetables.",
      "Drizzle with soy sauce and sesame oil, top with herbs."
    ]
  },
  {
    id: "quesadilla",
    name: "Loaded Quesadilla",
    time: 15,
    effort: "easy",
    cuisine: "mexican",
    tags: ["fast", "leftover-friendly"],
    protein: "chicken",
    ingredients: [
      { key: "tortilla", amount: 0.4, essential: true },
      { key: "cheese", amount: 0.4, essential: true },
      { key: "rotisserie-chicken", amount: 0.3, essential: false },
      { key: "chicken-breast", amount: 0.5, essential: false },
      { key: "bell-pepper", amount: 0.3, essential: false },
      { key: "onion", amount: 0.2, essential: false },
      { key: "butter", amount: 0.05, essential: false }
    ],
    steps: [
      "Warm tortilla in a pan.",
      "Add cheese and fillings on one half, fold.",
      "Toast both sides until crisp, cheese melted.",
      "Cut into wedges."
    ]
  },
  {
    id: "salad-cobb",
    name: "Chopped Cobb-Style Salad",
    time: 15,
    effort: "easy",
    cuisine: "american",
    tags: ["healthy", "leftover-friendly", "no-cook"],
    protein: "chicken",
    ingredients: [
      { key: "lettuce", amount: 0.5, essential: true },
      { key: "rotisserie-chicken", amount: 0.4, essential: false },
      { key: "chicken-breast", amount: 0.5, essential: false },
      { key: "egg", amount: 1.0, essential: false },
      { key: "tomato", amount: 1.0, essential: false },
      { key: "cucumber", amount: 0.3, essential: false },
      { key: "cheese", amount: 0.2, essential: false },
      { key: "olive-oil", amount: 0.05, essential: false }
    ],
    steps: [
      "Chop all components into bite-sized pieces.",
      "Arrange on greens in rows.",
      "Dress with olive oil, vinegar, salt, pepper."
    ]
  },
  {
    id: "soup-tomato",
    name: "Simple Tomato Soup",
    time: 25,
    effort: "easy",
    cuisine: "american",
    tags: ["comfort", "vegetarian", "one-pot"],
    protein: "none",
    ingredients: [
      { key: "canned-tomato", amount: 0.8, essential: false },
      { key: "tomato", amount: 3.0, essential: false },
      { key: "onion", amount: 0.5, essential: true },
      { key: "garlic", amount: 0.1, essential: false },
      { key: "heavy-cream", amount: 0.2, essential: false },
      { key: "butter", amount: 0.05, essential: false },
      { key: "basil", amount: 0.2, essential: false },
      { key: "chicken-broth", amount: 0.5, essential: false }
    ],
    steps: [
      "Sweat onion and garlic in butter.",
      "Add tomatoes and broth, simmer 15 minutes.",
      "Blend smooth, stir in cream and basil, season."
    ]
  },
  {
    id: "curry-coconut",
    name: "Coconut Chicken Curry",
    time: 35,
    effort: "medium",
    cuisine: "indian",
    tags: ["comfort", "one-pot"],
    protein: "chicken",
    ingredients: [
      { key: "chicken-breast", amount: 1.0, essential: true },
      { key: "coconut-milk", amount: 0.8, essential: true },
      { key: "onion", amount: 0.5, essential: true },
      { key: "garlic", amount: 0.2, essential: true },
      { key: "ginger", amount: 0.15, essential: true },
      { key: "curry-powder", amount: 0.05, essential: true },
      { key: "tomato", amount: 1.0, essential: false },
      { key: "rice", amount: 0.5, essential: false },
      { key: "cilantro", amount: 0.2, essential: false }
    ],
    steps: [
      "Sauté onion, garlic, ginger.",
      "Add curry powder, bloom briefly.",
      "Add chicken and tomato, stir to coat.",
      "Pour in coconut milk, simmer until chicken is cooked.",
      "Finish with cilantro, serve over rice."
    ]
  },
  {
    id: "pasta-carbonara",
    name: "Pantry Carbonara",
    time: 25,
    effort: "medium",
    cuisine: "italian",
    tags: ["pantry", "comfort"],
    protein: "egg",
    ingredients: [
      { key: "pasta", amount: 0.5, essential: true },
      { key: "egg", amount: 2.0, essential: true },
      { key: "parmesan", amount: 0.3, essential: true },
      { key: "bacon", amount: 0.5, essential: false },
      { key: "garlic", amount: 0.1, essential: false },
      { key: "black-pepper", amount: 0.03, essential: true }
    ],
    steps: [
      "Crisp bacon, reserve fat.",
      "Whisk eggs with grated parmesan and pepper.",
      "Toss hot drained pasta off-heat with bacon and egg mixture.",
      "Add pasta water as needed for a silky sauce."
    ]
  },
  {
    id: "chili-bean",
    name: "Weeknight Bean Chili",
    time: 35,
    effort: "easy",
    cuisine: "american",
    tags: ["one-pot", "budget", "leftover-friendly"],
    protein: "beef",
    ingredients: [
      { key: "ground-beef", amount: 0.8, essential: false },
      { key: "canned-beans", amount: 1.0, essential: true },
      { key: "canned-tomato", amount: 0.8, essential: true },
      { key: "onion", amount: 0.5, essential: true },
      { key: "garlic", amount: 0.2, essential: true },
      { key: "bell-pepper", amount: 0.5, essential: false },
      { key: "chili-powder", amount: 0.05, essential: true },
      { key: "cumin", amount: 0.03, essential: false }
    ],
    steps: [
      "Brown beef with onion and pepper.",
      "Add garlic, chili powder, cumin.",
      "Stir in beans and tomato, simmer 20 minutes."
    ]
  },
  {
    id: "roasted-veggies-sheet",
    name: "Sheet Pan Roasted Vegetables",
    time: 35,
    effort: "easy",
    cuisine: "american",
    tags: ["one-pan", "healthy", "vegetarian"],
    protein: "none",
    ingredients: [
      { key: "potato", amount: 2.0, essential: false },
      { key: "carrot", amount: 2.0, essential: false },
      { key: "broccoli", amount: 1.0, essential: false },
      { key: "bell-pepper", amount: 1.0, essential: false },
      { key: "onion", amount: 0.5, essential: false },
      { key: "olive-oil", amount: 0.1, essential: true },
      { key: "garlic", amount: 0.2, essential: false },
      { key: "salt", amount: 0.02, essential: true }
    ],
    steps: [
      "Chop vegetables into similar-sized pieces.",
      "Toss with oil, garlic, salt, pepper.",
      "Roast 425F, 25-30 minutes, toss once."
    ]
  },
  {
    id: "salmon-lemon",
    name: "Lemon Garlic Salmon",
    time: 20,
    effort: "easy",
    cuisine: "american",
    tags: ["healthy", "fast"],
    protein: "fish",
    ingredients: [
      { key: "salmon", amount: 1.0, essential: true },
      { key: "lemon", amount: 0.5, essential: true },
      { key: "garlic", amount: 0.2, essential: true },
      { key: "butter", amount: 0.1, essential: false },
      { key: "olive-oil", amount: 0.05, essential: false },
      { key: "dill", amount: 0.1, essential: false }
    ],
    steps: [
      "Pat salmon dry, season.",
      "Sear skin side first in oil, flip, add butter, garlic, lemon.",
      "Baste until just cooked through. Finish with dill."
    ]
  },
  {
    id: "pizza-flatbread",
    name: "Tortilla Flatbread Pizza",
    time: 15,
    effort: "easy",
    cuisine: "italian",
    tags: ["fast", "family"],
    protein: "none",
    ingredients: [
      { key: "tortilla", amount: 0.3, essential: true },
      { key: "cheese", amount: 0.3, essential: true },
      { key: "canned-tomato", amount: 0.2, essential: false },
      { key: "tomato", amount: 1.0, essential: false },
      { key: "basil", amount: 0.1, essential: false },
      { key: "olive-oil", amount: 0.03, essential: false },
      { key: "garlic", amount: 0.05, essential: false }
    ],
    steps: [
      "Brush tortilla with oil.",
      "Spread sauce, top with cheese and toppings.",
      "Bake at 425F for 6-8 minutes."
    ]
  },
  {
    id: "beef-stew",
    name: "Simple Beef Stew",
    time: 90,
    effort: "medium",
    cuisine: "american",
    tags: ["comfort", "one-pot", "leftover-friendly"],
    protein: "beef",
    ingredients: [
      { key: "beef-chuck", amount: 1.0, essential: true },
      { key: "potato", amount: 2.0, essential: true },
      { key: "carrot", amount: 2.0, essential: true },
      { key: "onion", amount: 0.5, essential: true },
      { key: "beef-broth", amount: 1.0, essential: false },
      { key: "chicken-broth", amount: 1.0, essential: false },
      { key: "flour", amount: 0.05, essential: false },
      { key: "bay-leaf", amount: 0.02, essential: false }
    ],
    steps: [
      "Brown beef in batches.",
      "Sauté onion, add flour, then broth.",
      "Add vegetables and bay leaf, simmer covered ~75 minutes."
    ]
  },
  {
    id: "mashed-potato-side",
    name: "Creamy Mashed Potatoes",
    time: 25,
    effort: "easy",
    cuisine: "american",
    tags: ["side", "comfort"],
    protein: "none",
    ingredients: [
      { key: "potato", amount: 3.0, essential: true },
      { key: "butter", amount: 0.15, essential: true },
      { key: "heavy-cream", amount: 0.2, essential: false },
      { key: "milk", amount: 0.2, essential: false },
      { key: "garlic", amount: 0.1, essential: false },
      { key: "salt", amount: 0.02, essential: true }
    ],
    steps: [
      "Boil peeled potatoes in salted water until tender.",
      "Drain, mash with butter and warm cream or milk.",
      "Season, optional roasted garlic folded in."
    ]
  },
  {
    id: "breakfast-for-dinner",
    name: "Breakfast for Dinner Plate",
    time: 20,
    effort: "easy",
    cuisine: "american",
    tags: ["fast", "family", "comfort"],
    protein: "egg",
    ingredients: [
      { key: "egg", amount: 2.0, essential: true },
      { key: "bacon", amount: 0.3, essential: false },
      { key: "potato", amount: 1.0, essential: false },
      { key: "butter", amount: 0.05, essential: false },
      { key: "cheese", amount: 0.1, essential: false },
      { key: "green-onion", amount: 0.1, essential: false }
    ],
    steps: [
      "Crisp diced potatoes in a pan.",
      "Cook bacon until crisp.",
      "Fry or scramble eggs, plate everything, top with cheese and green onion."
    ]
  },
  {
    id: "pork-stir-fry",
    name: "Ginger Pork Stir Fry",
    time: 20,
    effort: "easy",
    cuisine: "asian",
    tags: ["fast", "one-pan"],
    protein: "pork",
    ingredients: [
      { key: "ground-pork", amount: 0.7, essential: false },
      { key: "pork-tenderloin", amount: 0.7, essential: false },
      { key: "ginger", amount: 0.15, essential: true },
      { key: "garlic", amount: 0.2, essential: true },
      { key: "soy-sauce", amount: 0.08, essential: true },
      { key: "bell-pepper", amount: 0.5, essential: false },
      { key: "green-onion", amount: 0.2, essential: false },
      { key: "rice", amount: 0.4, essential: false }
    ],
    steps: [
      "Brown pork with aromatics.",
      "Add vegetables, toss, season with soy sauce.",
      "Serve over rice, top with green onion."
    ]
  },
  {
    id: "shrimp-pasta",
    name: "Garlic Shrimp Pasta",
    time: 20,
    effort: "easy",
    cuisine: "italian",
    tags: ["fast", "seafood"],
    protein: "shrimp",
    ingredients: [
      { key: "shrimp", amount: 0.7, essential: true },
      { key: "pasta", amount: 0.5, essential: true },
      { key: "garlic", amount: 0.25, essential: true },
      { key: "butter", amount: 0.1, essential: false },
      { key: "olive-oil", amount: 0.05, essential: true },
      { key: "lemon", amount: 0.3, essential: false },
      { key: "parsley", amount: 0.2, essential: false },
      { key: "red-pepper-flakes", amount: 0.02, essential: false }
    ],
    steps: [
      "Cook pasta, reserve water.",
      "Sauté shrimp with garlic in butter and oil.",
      "Toss pasta in, add lemon, parsley, a splash of pasta water."
    ]
  },
  {
    id: "veggie-frittata",
    name: "Vegetable Frittata",
    time: 25,
    effort: "easy",
    cuisine: "italian",
    tags: ["vegetarian", "leftover-friendly"],
    protein: "egg",
    ingredients: [
      { key: "egg", amount: 6.0, essential: true },
      { key: "cheese", amount: 0.3, essential: false },
      { key: "spinach", amount: 0.5, essential: false },
      { key: "potato", amount: 1.0, essential: false },
      { key: "onion", amount: 0.3, essential: false },
      { key: "olive-oil", amount: 0.05, essential: true }
    ],
    steps: [
      "Sauté vegetables in an oven-safe pan.",
      "Pour in whisked eggs, top with cheese.",
      "Cook on stovetop until edges set, finish in a 375F oven until puffed."
    ]
  },
  {
    id: "burrito-bowl",
    name: "Burrito Bowl",
    time: 25,
    effort: "easy",
    cuisine: "mexican",
    tags: ["leftover-friendly", "family"],
    protein: "chicken",
    ingredients: [
      { key: "rice", amount: 0.5, essential: true },
      { key: "canned-beans", amount: 0.5, essential: true },
      { key: "chicken-breast", amount: 0.7, essential: false },
      { key: "rotisserie-chicken", amount: 0.4, essential: false },
      { key: "ground-beef", amount: 0.5, essential: false },
      { key: "cheese", amount: 0.2, essential: false },
      { key: "tomato", amount: 1.0, essential: false },
      { key: "lettuce", amount: 0.3, essential: false },
      { key: "lime", amount: 0.3, essential: false },
      { key: "cilantro", amount: 0.2, essential: false }
    ],
    steps: [
      "Build base with rice and beans.",
      "Add protein, top with vegetables and cheese.",
      "Finish with lime and cilantro."
    ]
  },
  {
    id: "mac-and-cheese",
    name: "Stovetop Mac and Cheese",
    time: 20,
    effort: "easy",
    cuisine: "american",
    tags: ["comfort", "family", "vegetarian"],
    protein: "none",
    ingredients: [
      { key: "pasta", amount: 0.5, essential: true },
      { key: "cheese", amount: 0.5, essential: true },
      { key: "butter", amount: 0.1, essential: true },
      { key: "flour", amount: 0.05, essential: true },
      { key: "milk", amount: 0.5, essential: true },
      { key: "salt", amount: 0.01, essential: true }
    ],
    steps: [
      "Cook pasta.",
      "Make a quick roux with butter and flour.",
      "Whisk in milk, simmer, melt cheese.",
      "Combine with pasta, season."
    ]
  },
  {
    id: "tuna-melt",
    name: "Open-Faced Tuna Melt",
    time: 15,
    effort: "easy",
    cuisine: "american",
    tags: ["fast", "pantry"],
    protein: "fish",
    ingredients: [
      { key: "canned-tuna", amount: 1.0, essential: true },
      { key: "bread", amount: 0.3, essential: true },
      { key: "cheese", amount: 0.2, essential: true },
      { key: "mayo", amount: 0.1, essential: false },
      { key: "onion", amount: 0.1, essential: false },
      { key: "celery", amount: 0.2, essential: false }
    ],
    steps: [
      "Mix tuna with mayo and minced onion and celery.",
      "Spread on toast, top with cheese, broil until bubbly."
    ]
  },
  {
    id: "pasta-pesto",
    name: "Pesto Pasta",
    time: 20,
    effort: "easy",
    cuisine: "italian",
    tags: ["fast", "vegetarian"],
    protein: "none",
    ingredients: [
      { key: "pasta", amount: 0.5, essential: true },
      { key: "basil", amount: 0.5, essential: false },
      { key: "pesto", amount: 0.3, essential: false },
      { key: "parmesan", amount: 0.2, essential: false },
      { key: "olive-oil", amount: 0.1, essential: false },
      { key: "garlic", amount: 0.1, essential: false }
    ],
    steps: [
      "Cook pasta, reserve water.",
      "Toss with pesto and a splash of pasta water.",
      "Finish with parmesan."
    ]
  },
  {
    id: "baked-ziti",
    name: "Baked Ziti",
    time: 50,
    effort: "medium",
    cuisine: "italian",
    tags: ["family", "comfort", "leftover-friendly"],
    protein: "beef",
    ingredients: [
      { key: "pasta", amount: 0.8, essential: true },
      { key: "canned-tomato", amount: 1.0, essential: true },
      { key: "cheese", amount: 0.5, essential: true },
      { key: "ground-beef", amount: 0.7, essential: false },
      { key: "onion", amount: 0.5, essential: false },
      { key: "garlic", amount: 0.2, essential: false },
      { key: "basil", amount: 0.1, essential: false }
    ],
    steps: [
      "Brown beef with onion.",
      "Add garlic and tomato, simmer.",
      "Mix with cooked pasta, top with cheese, bake 375F until bubbly."
    ]
  },
  {
    id: "veggie-soup",
    name: "Clean-Out-the-Fridge Soup",
    time: 40,
    effort: "easy",
    cuisine: "american",
    tags: ["one-pot", "leftover-friendly", "vegetarian"],
    protein: "none",
    ingredients: [
      { key: "onion", amount: 0.5, essential: true },
      { key: "carrot", amount: 1.0, essential: false },
      { key: "celery", amount: 1.0, essential: false },
      { key: "potato", amount: 1.0, essential: false },
      { key: "canned-tomato", amount: 0.5, essential: false },
      { key: "canned-beans", amount: 0.5, essential: false },
      { key: "chicken-broth", amount: 1.0, essential: true },
      { key: "spinach", amount: 0.3, essential: false },
      { key: "garlic", amount: 0.1, essential: false }
    ],
    steps: [
      "Sauté onion, carrot, celery.",
      "Add remaining vegetables and broth.",
      "Simmer until tender, season well."
    ]
  },
  {
    id: "chicken-fajitas",
    name: "Chicken Fajitas",
    time: 25,
    effort: "easy",
    cuisine: "mexican",
    tags: ["one-pan", "family"],
    protein: "chicken",
    ingredients: [
      { key: "chicken-breast", amount: 1.0, essential: true },
      { key: "bell-pepper", amount: 1.5, essential: true },
      { key: "onion", amount: 0.7, essential: true },
      { key: "tortilla", amount: 0.4, essential: false },
      { key: "lime", amount: 0.5, essential: false },
      { key: "cumin", amount: 0.03, essential: false },
      { key: "chili-powder", amount: 0.03, essential: false },
      { key: "cilantro", amount: 0.2, essential: false }
    ],
    steps: [
      "Slice chicken and vegetables.",
      "Sear chicken, set aside. Sear peppers and onion.",
      "Combine, season, finish with lime and cilantro."
    ]
  },
  {
    id: "savory-oats",
    name: "Savory Oats Bowl",
    time: 15,
    effort: "easy",
    cuisine: "american",
    tags: ["budget", "fast", "vegetarian"],
    protein: "egg",
    ingredients: [
      { key: "oats", amount: 0.3, essential: true },
      { key: "egg", amount: 1.0, essential: false },
      { key: "cheese", amount: 0.1, essential: false },
      { key: "spinach", amount: 0.2, essential: false },
      { key: "green-onion", amount: 0.1, essential: false },
      { key: "butter", amount: 0.03, essential: false }
    ],
    steps: [
      "Cook oats with water and salt.",
      "Stir in cheese and spinach.",
      "Top with a fried or jammy egg and herbs."
    ]
  },
  {
    id: "shakshuka",
    name: "Shakshuka",
    time: 30,
    effort: "easy",
    cuisine: "mediterranean",
    tags: ["vegetarian", "one-pan"],
    protein: "egg",
    ingredients: [
      { key: "canned-tomato", amount: 0.8, essential: true },
      { key: "egg", amount: 4.0, essential: true },
      { key: "onion", amount: 0.5, essential: true },
      { key: "bell-pepper", amount: 0.7, essential: false },
      { key: "garlic", amount: 0.2, essential: false },
      { key: "cumin", amount: 0.03, essential: false },
      { key: "paprika", amount: 0.03, essential: false },
      { key: "feta", amount: 0.2, essential: false }
    ],
    steps: [
      "Sauté onion and pepper, add spices.",
      "Add tomato, simmer 10 minutes.",
      "Make wells, crack in eggs, cover until whites set.",
      "Top with feta and herbs."
    ]
  },
  {
    id: "chicken-noodle-ramen-ish",
    name: "Pantry Ramen Bowl",
    time: 15,
    effort: "easy",
    cuisine: "asian",
    tags: ["fast", "comfort", "pantry"],
    protein: "egg",
    ingredients: [
      { key: "ramen-noodles", amount: 0.3, essential: false },
      { key: "pasta", amount: 0.3, essential: false },
      { key: "chicken-broth", amount: 1.0, essential: true },
      { key: "soy-sauce", amount: 0.05, essential: true },
      { key: "egg", amount: 1.0, essential: false },
      { key: "green-onion", amount: 0.2, essential: false },
      { key: "ginger", amount: 0.1, essential: false },
      { key: "garlic", amount: 0.1, essential: false },
      { key: "sesame-oil", amount: 0.03, essential: false }
    ],
    steps: [
      "Simmer broth with ginger, garlic, soy sauce.",
      "Cook noodles in broth.",
      "Top with soft-boiled egg and green onion."
    ]
  },
  {
    id: "stuffed-peppers",
    name: "Stuffed Peppers",
    time: 55,
    effort: "medium",
    cuisine: "american",
    tags: ["family"],
    protein: "beef",
    ingredients: [
      { key: "bell-pepper", amount: 2.0, essential: true },
      { key: "ground-beef", amount: 0.7, essential: false },
      { key: "ground-pork", amount: 0.7, essential: false },
      { key: "rice", amount: 0.3, essential: true },
      { key: "canned-tomato", amount: 0.4, essential: true },
      { key: "onion", amount: 0.4, essential: false },
      { key: "cheese", amount: 0.2, essential: false },
      { key: "garlic", amount: 0.1, essential: false }
    ],
    steps: [
      "Brown meat with onion and garlic.",
      "Mix with cooked rice and tomato.",
      "Stuff halved peppers, top with cheese, bake 375F for 30 minutes."
    ]
  }
];
