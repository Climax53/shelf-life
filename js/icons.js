// Inline SVG library. Kept local to avoid any external icon font or CDN.
// All icons share a 24x24 viewBox, 1.6 stroke, currentColor for theming.

(function () {
  const stroke = (path) =>
    `<svg class="icon" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.6" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true">${path}</svg>`;

  window.icons = {
    // Category icons (left of inventory rows)
    produce:   stroke(`<path d="M12 4c4 0 6 3 6 6s-2 7-6 7-6-4-6-7 2-6 6-6z"/><path d="M12 4c-.5-1-.5-2 .5-3"/><path d="M10 9l2 3"/>`),
    protein:   stroke(`<path d="M6 13c0-3 2-5 5-5h2c3 0 5 2 5 5s-2 5-5 5H9l-3 3V13z"/><path d="M10 12h6"/>`),
    dairy:     stroke(`<path d="M9 3h6v3l1 3v9a2 2 0 01-2 2H10a2 2 0 01-2-2V9l1-3V3z"/><path d="M8 9h8"/>`),
    pantry:    stroke(`<path d="M7 5h10v14H7z"/><path d="M10 8v8M14 8v8"/><circle cx="10" cy="12" r=".6" fill="currentColor"/><circle cx="14" cy="12" r=".6" fill="currentColor"/>`),
    condiment: stroke(`<path d="M10 3h4v3l1 2v9a2 2 0 01-2 2h-2a2 2 0 01-2-2V8l1-2V3z"/><path d="M10 11h4"/>`),
    spice:     stroke(`<path d="M8 4h8l-1 3H9z"/><path d="M9 7h6v12a2 2 0 01-2 2h-2a2 2 0 01-2-2V7z"/><circle cx="11" cy="11" r=".5" fill="currentColor"/><circle cx="13" cy="13" r=".5" fill="currentColor"/><circle cx="11.5" cy="15" r=".5" fill="currentColor"/>`),
    freezer:   stroke(`<path d="M12 3v18M4 7l16 10M4 17l16-10"/>`),
    other:     stroke(`<circle cx="12" cy="12" r="8"/><path d="M12 8v4l3 2"/>`),

    // Storage location (could differ from category)
    fridge:    stroke(`<rect x="6" y="3" width="12" height="18" rx="2"/><path d="M6 11h12"/><path d="M9 7v1M9 15v1"/>`),

    // Action / helper icons
    plus:      stroke(`<path d="M12 5v14M5 12h14"/>`),
    check:     stroke(`<path d="M5 12l4 4 10-10"/>`),
    pencil:    stroke(`<path d="M4 20h4L20 8l-4-4L4 16v4z"/><path d="M14 6l4 4"/>`),
    trash:     stroke(`<path d="M5 7h14M10 11v6M14 11v6"/><path d="M6 7l1 13a2 2 0 002 2h6a2 2 0 002-2l1-13"/><path d="M9 7V4h6v3"/>`),
    close:     stroke(`<path d="M6 6l12 12M18 6L6 18"/>`),
    clock:     stroke(`<circle cx="12" cy="12" r="9"/><path d="M12 7v5l3 2"/>`),
    sparkle:   stroke(`<path d="M12 3l1.8 4.2L18 9l-4.2 1.8L12 15l-1.8-4.2L6 9l4.2-1.8z"/>`),

    // Category palette (used for tinting)
    categoryColor(category) {
      return ({
        produce:   "var(--sage)",
        protein:   "var(--accent)",
        dairy:     "#5B7FA0",
        pantry:    "#A97B3E",
        condiment: "#8B6544",
        spice:     "#A05C3C",
        freezer:   "#6E8FA6",
        other:     "var(--text-muted)"
      })[category] || "var(--text-muted)";
    },

    forCategory(category) {
      return this[category] || this.other;
    }
  };

  // ----------------------------------------------------------------------
  // Larger illustrations used for empty states and the dashboard hero.
  // Stroke-only, same warm palette, no raster assets.
  // ----------------------------------------------------------------------
  window.illustrations = {
    // A calm kitchen-counter scene: jars, a bowl, a sprig. Used on empty pantry.
    emptyPantry: `
      <svg class="illustration" viewBox="0 0 320 180" aria-hidden="true">
        <defs>
          <linearGradient id="cream" x1="0" y1="0" x2="0" y2="1">
            <stop offset="0%" stop-color="#FBF7EF"/>
            <stop offset="100%" stop-color="#F1E7D2"/>
          </linearGradient>
        </defs>
        <rect x="0" y="130" width="320" height="50" fill="url(#cream)"/>
        <line x1="0" y1="130" x2="320" y2="130" stroke="#CDC0A4" stroke-width="1.2"/>

        <!-- jar A -->
        <rect x="40" y="70" width="42" height="60" rx="4" fill="#FFFFFF" stroke="#8A7C6C" stroke-width="1.4"/>
        <rect x="38" y="64" width="46" height="10" rx="2" fill="#8A4B2F"/>
        <rect x="48" y="82" width="26" height="22" rx="2" fill="#DCE5D0"/>
        <circle cx="54" cy="90" r="1.4" fill="#5F7A4A"/>
        <circle cx="64" cy="96" r="1.4" fill="#5F7A4A"/>
        <circle cx="60" cy="100" r="1.4" fill="#5F7A4A"/>

        <!-- jar B (sauce) -->
        <rect x="96" y="80" width="36" height="50" rx="4" fill="#FFFFFF" stroke="#8A7C6C" stroke-width="1.4"/>
        <rect x="94" y="74" width="40" height="10" rx="2" fill="#6F3A22"/>
        <rect x="102" y="90" width="24" height="32" rx="2" fill="#F3D4CC"/>

        <!-- bowl with sprig -->
        <path d="M150 130 Q170 158 210 130 Z" fill="#FFFFFF" stroke="#8A7C6C" stroke-width="1.4"/>
        <path d="M176 120 Q178 106 186 100" fill="none" stroke="#5F7A4A" stroke-width="1.6" stroke-linecap="round"/>
        <ellipse cx="181" cy="106" rx="4" ry="2.2" fill="#DCE5D0" stroke="#5F7A4A" stroke-width="1"/>
        <ellipse cx="185" cy="101" rx="3.5" ry="2" fill="#DCE5D0" stroke="#5F7A4A" stroke-width="1"/>

        <!-- tall bottle (oil) -->
        <path d="M236 70 h14 v10 l4 6 v44 a4 4 0 01-4 4 h-14 a4 4 0 01-4 -4 v-44 l4 -6 z"
              fill="#FFFFFF" stroke="#8A7C6C" stroke-width="1.4"/>
        <rect x="238" y="100" width="16" height="24" rx="2" fill="#F5E3C4"/>
        <path d="M244 66 v4 M246 66 v4" stroke="#8A7C6C" stroke-width="1.2" stroke-linecap="round"/>

        <!-- steam lines -->
        <path d="M80 52 q4 -6 0 -12 M90 58 q4 -6 0 -12 M100 52 q4 -6 0 -12"
              fill="none" stroke="#CDC0A4" stroke-width="1.2" stroke-linecap="round"/>
      </svg>
    `,

    // A pot with a warm steam curl — used for empty suggestions.
    emptyPot: `
      <svg class="illustration" viewBox="0 0 240 160" aria-hidden="true">
        <path d="M40 86 h160 l-12 44 a8 8 0 01-8 6 H60 a8 8 0 01-8-6 z"
              fill="#FFFFFF" stroke="#8A7C6C" stroke-width="1.6"/>
        <rect x="36" y="80" width="168" height="8" rx="2" fill="#8A4B2F"/>
        <rect x="28" y="88" width="12" height="4" rx="2" fill="#6F3A22"/>
        <rect x="200" y="88" width="12" height="4" rx="2" fill="#6F3A22"/>

        <path d="M100 72 q-8 -12 0 -24 q 8 12 0 24" fill="none" stroke="#CDC0A4" stroke-width="1.6" stroke-linecap="round"/>
        <path d="M120 66 q-8 -14 0 -28 q 8 14 0 28" fill="none" stroke="#CDC0A4" stroke-width="1.6" stroke-linecap="round"/>
        <path d="M140 72 q-8 -12 0 -24 q 8 12 0 24" fill="none" stroke="#CDC0A4" stroke-width="1.6" stroke-linecap="round"/>

        <circle cx="70" cy="108" r="2.5" fill="#DCE5D0"/>
        <circle cx="165" cy="116" r="2.2" fill="#F5E3C4"/>
        <circle cx="110" cy="120" r="2.2" fill="#F3D4CC"/>
      </svg>
    `,

    // Small stacked container illustration used on the leftovers empty state.
    emptyLeftovers: `
      <svg class="illustration small" viewBox="0 0 200 140" aria-hidden="true">
        <rect x="50" y="68" width="100" height="44" rx="6" fill="#FFFFFF" stroke="#8A7C6C" stroke-width="1.4"/>
        <rect x="48" y="60" width="104" height="10" rx="3" fill="#DCE5D0" stroke="#5F7A4A" stroke-width="1"/>
        <rect x="60" y="36" width="80" height="30" rx="6" fill="#FFFFFF" stroke="#8A7C6C" stroke-width="1.4"/>
        <rect x="58" y="30" width="84" height="8" rx="3" fill="#F5E3C4" stroke="#A97B3E" stroke-width="1"/>
        <path d="M94 100 q4 -8 12 0" fill="none" stroke="#6F3A22" stroke-width="1.4" stroke-linecap="round"/>
      </svg>
    `,

    // A decorative sprig used as a small header flourish on the dashboard.
    sprig: `
      <svg class="sprig" viewBox="0 0 80 28" aria-hidden="true">
        <path d="M4 14 C 22 6, 40 6, 60 14 C 68 18, 74 16, 78 14"
              fill="none" stroke="#5F7A4A" stroke-width="1.4" stroke-linecap="round"/>
        <ellipse cx="18" cy="10" rx="5" ry="2.4" fill="#DCE5D0" stroke="#5F7A4A" stroke-width="1"/>
        <ellipse cx="32" cy="8"  rx="5" ry="2.4" fill="#DCE5D0" stroke="#5F7A4A" stroke-width="1"/>
        <ellipse cx="46" cy="8"  rx="5" ry="2.4" fill="#DCE5D0" stroke="#5F7A4A" stroke-width="1"/>
        <ellipse cx="60" cy="12" rx="5" ry="2.4" fill="#DCE5D0" stroke="#5F7A4A" stroke-width="1"/>
      </svg>
    `
  };
})();
