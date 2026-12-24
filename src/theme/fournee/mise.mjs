/* Fournée delivery bundle: frosting colours + fontdant type + kitchen recipe/Sprinkles + MiseApply.
   Built by delivery/scripts/build.mjs from: frosting/dist/tokens.js, frosting/src/readability.js, frosting/src/fills.js, fontdant/dist/type-tokens.js, fontdant/dist/library.js, fontdant/src/fontface.js, fontdant/src/typecheck.js, fontdant/src/emit.js, kitchen/src/recipe.js, kitchen/src/sprinkles.js, delivery/src/apply.js, delivery/src/dtcg.js. Do not edit; edit the sources. */
/* eslint-disable */
const module = undefined;
/* ── frosting/dist/tokens.js ── */
/* frosting tokens v1.3.0 — generated from tokens.json; do not edit. Plain script: window.FrostingTokens, or require()-able. */
(function (root) {
  var api = {
  "version": "1.3.0",
  "prefix": "fr",
  "groups": {
    "core": "Always present. Every frosted page uses these.",
    "status": "Optional. Dashboards and monitors: dots, meters, badges.",
    "series": "Optional. Chart lines and bars, in order of use.",
    "tag": "Optional. Telling projects or categories apart: a strip, an underline, a dot. Shapes, not text."
  },
  "roles": [
    {
      "name": "bg",
      "group": "core",
      "label": "Background",
      "use": "The page or window background.",
      "light": "#FFFFFF",
      "dark": "#0F1115"
    },
    {
      "name": "surface",
      "group": "core",
      "label": "Surface",
      "use": "Cards, panels, soft surfaces that sit on the background.",
      "light": "#F5F3EF",
      "dark": "#171A21"
    },
    {
      "name": "border",
      "group": "core",
      "label": "Border",
      "use": "Lines, dividers, card edges.",
      "light": "#E3DED6",
      "dark": "#262B36"
    },
    {
      "name": "text",
      "group": "core",
      "label": "Text",
      "use": "Main reading text.",
      "light": "#1C1B19",
      "dark": "#E6E8EE"
    },
    {
      "name": "muted",
      "group": "core",
      "label": "Quiet text",
      "use": "Secondary text, labels, captions. Still has to be readable.",
      "light": "#5E5A53",
      "dark": "#8A92A6"
    },
    {
      "name": "accent",
      "group": "core",
      "label": "Accent",
      "use": "Shapes, icons, highlights, the logo. Not for body text.",
      "light": "#2E7D4F",
      "dark": "#9D7BFF"
    },
    {
      "name": "accent-text",
      "group": "core",
      "label": "Accent text",
      "use": "Accent-coloured text and links. A readable cousin of accent.",
      "light": "#22603C",
      "dark": "#B9A3FF"
    },
    {
      "name": "button",
      "group": "core",
      "label": "Button",
      "use": "Primary action fill.",
      "light": "#2E7D4F",
      "dark": "#9D7BFF"
    },
    {
      "name": "button-text",
      "group": "core",
      "label": "Button text",
      "use": "Text on the primary button.",
      "light": "#FFFFFF",
      "dark": "#0F1115"
    },
    {
      "name": "progress-fill",
      "group": "core",
      "label": "Progress fill",
      "use": "The filled part of meters and progress bars.",
      "light": "#2E7D4F",
      "dark": "#9D7BFF"
    },
    {
      "name": "progress-track",
      "group": "core",
      "label": "Progress track",
      "use": "The empty part of meters and progress bars.",
      "light": "#E7E3DC",
      "dark": "#262B36"
    },
    {
      "name": "ok",
      "group": "status",
      "label": "OK",
      "use": "Healthy, up, done. Dots, meters, badge fills.",
      "light": "#2E7D4F",
      "dark": "#3DDC84"
    },
    {
      "name": "warn",
      "group": "status",
      "label": "Warning",
      "use": "Needs attention soon.",
      "light": "#B45309",
      "dark": "#FFCC4D"
    },
    {
      "name": "bad",
      "group": "status",
      "label": "Bad",
      "use": "Down, failed, over the line.",
      "light": "#C8402F",
      "dark": "#FF5C6C"
    },
    {
      "name": "series-1",
      "group": "series",
      "label": "Series 1",
      "use": "First chart line or bar.",
      "light": "#1F5F8B",
      "dark": "#4FB3FF"
    },
    {
      "name": "series-2",
      "group": "series",
      "label": "Series 2",
      "use": "Second chart line or bar.",
      "light": "#D9622B",
      "dark": "#FFB454"
    },
    {
      "name": "series-3",
      "group": "series",
      "label": "Series 3",
      "use": "Third chart line or bar.",
      "light": "#6B2D5C",
      "dark": "#C084FC"
    },
    {
      "name": "series-4",
      "group": "series",
      "label": "Series 4",
      "use": "Fourth chart line or bar.",
      "light": "#5C6B3A",
      "dark": "#5FE0A8"
    },
    {
      "name": "tag-1",
      "group": "tag",
      "label": "Tag 1",
      "use": "Project or category tag 1 (blue). Strips, underlines, dots.",
      "light": "#1D4ED8",
      "dark": "#60A5FA"
    },
    {
      "name": "tag-2",
      "group": "tag",
      "label": "Tag 2",
      "use": "Project or category tag 2 (orange). Strips, underlines, dots.",
      "light": "#C2410C",
      "dark": "#FB923C"
    },
    {
      "name": "tag-3",
      "group": "tag",
      "label": "Tag 3",
      "use": "Project or category tag 3 (violet). Strips, underlines, dots.",
      "light": "#7C3AED",
      "dark": "#A78BFA"
    },
    {
      "name": "tag-4",
      "group": "tag",
      "label": "Tag 4",
      "use": "Project or category tag 4 (green). Strips, underlines, dots.",
      "light": "#047857",
      "dark": "#34D399"
    },
    {
      "name": "tag-5",
      "group": "tag",
      "label": "Tag 5",
      "use": "Project or category tag 5 (magenta). Strips, underlines, dots.",
      "light": "#A21CAF",
      "dark": "#E879F9"
    },
    {
      "name": "tag-6",
      "group": "tag",
      "label": "Tag 6",
      "use": "Project or category tag 6 (cyan). Strips, underlines, dots.",
      "light": "#0E7490",
      "dark": "#22D3EE"
    },
    {
      "name": "tag-7",
      "group": "tag",
      "label": "Tag 7",
      "use": "Project or category tag 7 (amber). Strips, underlines, dots.",
      "light": "#A16207",
      "dark": "#FACC15"
    },
    {
      "name": "tag-8",
      "group": "tag",
      "label": "Tag 8",
      "use": "Project or category tag 8 (lime). Strips, underlines, dots.",
      "light": "#4D7C0F",
      "dark": "#A3E635"
    },
    {
      "name": "text-secondary",
      "group": "core",
      "label": "Secondary text",
      "use": "Text between main and quiet text: descriptions, sub-headings. Calculated from text and muted unless a look sets it.",
      "light": "#3D3B36",
      "dark": "#B8BDCA",
      "calc": {
        "from": "text",
        "to": "muted",
        "weight": 50,
        "rules": [
          [
            "bg",
            7
          ],
          [
            "surface",
            7
          ]
        ]
      }
    },
    {
      "name": "accent-text-hover",
      "group": "core",
      "label": "Accent text hover",
      "use": "Accent-coloured text and links while hovered. Calculated from accent-text unless a look sets it.",
      "light": "#214F33",
      "dark": "#C4B4FB",
      "calc": {
        "from": "accent-text",
        "to": "text",
        "weight": 25,
        "rules": [
          [
            "bg",
            4.5
          ],
          [
            "surface",
            4.5
          ]
        ]
      }
    },
    {
      "name": "button-hover",
      "group": "core",
      "label": "Button hover",
      "use": "Primary button fill while hovered. Calculated from button unless a look sets it.",
      "light": "#2C7149",
      "dark": "#A688FD",
      "calc": {
        "from": "button",
        "to": "text",
        "weight": 12,
        "rules": [
          [
            "bg",
            3
          ],
          [
            "button-text",
            4.5
          ]
        ],
        "alt": "bg",
        "minWeight": 4
      }
    },
    {
      "name": "border-strong",
      "group": "core",
      "label": "Strong border",
      "use": "An emphasised divider or outline that reads as a boundary, such as an input edge. Calculated unless a look sets it.",
      "light": "#8D8881",
      "dark": "#676E7F",
      "calc": {
        "from": "border",
        "to": "muted",
        "weight": 65,
        "rules": [
          [
            "bg",
            3
          ],
          [
            "surface",
            3
          ]
        ]
      }
    },
    {
      "name": "ok-soft",
      "group": "status",
      "label": "OK tint",
      "use": "Tinted ground for an OK message or badge. Main text stays readable on it.",
      "light": "#E6EFEA",
      "dark": "#152922",
      "calc": {
        "from": "bg",
        "to": "ok",
        "weight": 12,
        "rules": [
          [
            "text",
            7
          ]
        ]
      }
    },
    {
      "name": "ok-text",
      "group": "status",
      "label": "OK text",
      "use": "Text in the OK hue, readable on the OK tint and on the background.",
      "light": "#254C34",
      "dark": "#92E2B9",
      "calc": {
        "from": "ok",
        "to": "text",
        "weight": 50,
        "rules": [
          [
            "bg",
            4.5
          ],
          [
            "surface",
            4.5
          ],
          [
            "ok-soft",
            4.5
          ]
        ]
      }
    },
    {
      "name": "ok-border",
      "group": "status",
      "label": "OK border",
      "use": "Edge of an OK message or badge.",
      "light": "#589772",
      "dark": "#34B36E",
      "calc": {
        "from": "bg",
        "to": "ok",
        "weight": 80,
        "rules": [
          [
            "bg",
            3
          ]
        ]
      }
    },
    {
      "name": "warn-soft",
      "group": "status",
      "label": "Warning tint",
      "use": "Tinted ground for a warning message or badge. Main text stays readable on it.",
      "light": "#F6EAE1",
      "dark": "#2C271C",
      "calc": {
        "from": "bg",
        "to": "warn",
        "weight": 12,
        "rules": [
          [
            "text",
            7
          ]
        ]
      }
    },
    {
      "name": "warn-text",
      "group": "status",
      "label": "Warning text",
      "use": "Text in the warning hue, readable on the warning tint and on the background.",
      "light": "#683711",
      "dark": "#F3DA9E",
      "calc": {
        "from": "warn",
        "to": "text",
        "weight": 50,
        "rules": [
          [
            "bg",
            4.5
          ],
          [
            "surface",
            4.5
          ],
          [
            "warn-soft",
            4.5
          ]
        ]
      }
    },
    {
      "name": "warn-border",
      "group": "status",
      "label": "Warning border",
      "use": "Edge of a warning message or badge.",
      "light": "#C3753A",
      "dark": "#CFA742",
      "calc": {
        "from": "bg",
        "to": "warn",
        "weight": 80,
        "rules": [
          [
            "bg",
            3
          ]
        ]
      }
    },
    {
      "name": "bad-soft",
      "group": "status",
      "label": "Bad tint",
      "use": "Tinted ground for an error message or badge. Main text stays readable on it.",
      "light": "#F8E8E6",
      "dark": "#2C1A1F",
      "calc": {
        "from": "bg",
        "to": "bad",
        "weight": 12,
        "rules": [
          [
            "text",
            7
          ]
        ]
      }
    },
    {
      "name": "bad-text",
      "group": "status",
      "label": "Bad text",
      "use": "Text in the bad hue (error headings and bodies), readable on the bad tint and on the background.",
      "light": "#722E24",
      "dark": "#F3A2AD",
      "calc": {
        "from": "bad",
        "to": "text",
        "weight": 50,
        "rules": [
          [
            "bg",
            4.5
          ],
          [
            "surface",
            4.5
          ],
          [
            "bad-soft",
            4.5
          ]
        ]
      }
    },
    {
      "name": "bad-border",
      "group": "status",
      "label": "Bad border",
      "use": "Edge of an error message or badge.",
      "light": "#D36659",
      "dark": "#CF4D5B",
      "calc": {
        "from": "bg",
        "to": "bad",
        "weight": 80,
        "rules": [
          [
            "bg",
            3
          ]
        ]
      }
    },
    {
      "name": "accent-hover",
      "group": "core",
      "label": "Accent hover tint",
      "use": "Hover on a faint or soft row, or a ghost control. Calculated from bg and accent; text stays readable on it.",
      "light": "#DEEAE3",
      "dark": "#26223A",
      "calc": {
        "from": "bg",
        "to": "accent",
        "weight": 16,
        "rules": [
          [
            "text",
            4.5
          ]
        ],
        "after": "accent-soft",
        "afterWeight": 12
      }
    },
    {
      "name": "accent-selected",
      "group": "core",
      "label": "Accent selected tint",
      "use": "Selected row, current nav item, selected pill. Calculated from bg and accent; text stays readable on it.",
      "light": "#D1E2D8",
      "dark": "#2E2848",
      "calc": {
        "from": "bg",
        "to": "accent",
        "weight": 22,
        "rules": [
          [
            "text",
            4.5
          ]
        ],
        "after": "accent-hover"
      }
    },
    {
      "name": "accent-pressed",
      "group": "core",
      "label": "Accent pressed tint",
      "use": "Pressed or active fill. Calculated from bg and accent; text stays readable on it.",
      "light": "#C4DBCE",
      "dark": "#372F57",
      "calc": {
        "from": "bg",
        "to": "accent",
        "weight": 28,
        "rules": [
          [
            "text",
            4.5
          ]
        ],
        "after": "accent-selected"
      }
    },
    {
      "name": "accent-tint-text",
      "group": "core",
      "label": "Accent tint text",
      "use": "Accent-coloured text sitting on any accent tint, faint to pressed. Calculated from accent-text unless a look sets it.",
      "light": "#22603C",
      "dark": "#B9A3FF",
      "calc": {
        "from": "accent-text",
        "to": "text",
        "weight": 0,
        "rules": [
          [
            "bg",
            4.5
          ],
          [
            "surface",
            4.5
          ],
          [
            "accent-faint",
            4.5
          ],
          [
            "accent-soft",
            4.5
          ],
          [
            "accent-hover",
            4.5
          ],
          [
            "accent-selected",
            4.5
          ],
          [
            "accent-pressed",
            4.5
          ]
        ]
      }
    }
  ],
  "contracts": [
    {
      "label": "Text on background",
      "role": "text",
      "against": "bg",
      "min": 7
    },
    {
      "label": "Text on surfaces",
      "role": "text",
      "against": "surface",
      "min": 7
    },
    {
      "label": "Quiet text",
      "role": "muted",
      "against": "bg",
      "min": 4.5
    },
    {
      "label": "Quiet text on surfaces",
      "role": "muted",
      "against": "surface",
      "min": 4.5
    },
    {
      "label": "Accent text",
      "role": "accent-text",
      "against": "bg",
      "min": 4.5
    },
    {
      "label": "Accent text on surfaces",
      "role": "accent-text",
      "against": "surface",
      "min": 4.5
    },
    {
      "label": "Accent shapes",
      "role": "accent",
      "against": "bg",
      "min": 3
    },
    {
      "label": "Button shape",
      "role": "button",
      "against": "bg",
      "min": 3
    },
    {
      "label": "Button text",
      "role": "button-text",
      "against": "button",
      "min": 4.5
    },
    {
      "label": "Progress bar",
      "role": "progress-fill",
      "against": "progress-track",
      "min": 3
    },
    {
      "label": "Progress on background",
      "role": "progress-fill",
      "against": "bg",
      "min": 3
    },
    {
      "label": "OK dot",
      "role": "ok",
      "against": "bg",
      "min": 3
    },
    {
      "label": "OK dot on surfaces",
      "role": "ok",
      "against": "surface",
      "min": 3
    },
    {
      "label": "Warning dot",
      "role": "warn",
      "against": "bg",
      "min": 3
    },
    {
      "label": "Warning dot on surfaces",
      "role": "warn",
      "against": "surface",
      "min": 3
    },
    {
      "label": "Bad dot",
      "role": "bad",
      "against": "bg",
      "min": 3
    },
    {
      "label": "Bad dot on surfaces",
      "role": "bad",
      "against": "surface",
      "min": 3
    },
    {
      "label": "Series 1",
      "role": "series-1",
      "against": "bg",
      "min": 3
    },
    {
      "label": "Series 2",
      "role": "series-2",
      "against": "bg",
      "min": 3
    },
    {
      "label": "Series 3",
      "role": "series-3",
      "against": "bg",
      "min": 3
    },
    {
      "label": "Series 4",
      "role": "series-4",
      "against": "bg",
      "min": 3
    },
    {
      "label": "Tag 1",
      "role": "tag-1",
      "against": "bg",
      "min": 3
    },
    {
      "label": "Tag 1 on surfaces",
      "role": "tag-1",
      "against": "surface",
      "min": 3
    },
    {
      "label": "Tag 2",
      "role": "tag-2",
      "against": "bg",
      "min": 3
    },
    {
      "label": "Tag 2 on surfaces",
      "role": "tag-2",
      "against": "surface",
      "min": 3
    },
    {
      "label": "Tag 3",
      "role": "tag-3",
      "against": "bg",
      "min": 3
    },
    {
      "label": "Tag 3 on surfaces",
      "role": "tag-3",
      "against": "surface",
      "min": 3
    },
    {
      "label": "Tag 4",
      "role": "tag-4",
      "against": "bg",
      "min": 3
    },
    {
      "label": "Tag 4 on surfaces",
      "role": "tag-4",
      "against": "surface",
      "min": 3
    },
    {
      "label": "Tag 5",
      "role": "tag-5",
      "against": "bg",
      "min": 3
    },
    {
      "label": "Tag 5 on surfaces",
      "role": "tag-5",
      "against": "surface",
      "min": 3
    },
    {
      "label": "Tag 6",
      "role": "tag-6",
      "against": "bg",
      "min": 3
    },
    {
      "label": "Tag 6 on surfaces",
      "role": "tag-6",
      "against": "surface",
      "min": 3
    },
    {
      "label": "Tag 7",
      "role": "tag-7",
      "against": "bg",
      "min": 3
    },
    {
      "label": "Tag 7 on surfaces",
      "role": "tag-7",
      "against": "surface",
      "min": 3
    },
    {
      "label": "Tag 8",
      "role": "tag-8",
      "against": "bg",
      "min": 3
    },
    {
      "label": "Tag 8 on surfaces",
      "role": "tag-8",
      "against": "surface",
      "min": 3
    },
    {
      "label": "Secondary text",
      "role": "text-secondary",
      "against": "bg",
      "min": 7
    },
    {
      "label": "Secondary text on surfaces",
      "role": "text-secondary",
      "against": "surface",
      "min": 7
    },
    {
      "label": "Accent text hover",
      "role": "accent-text-hover",
      "against": "bg",
      "min": 4.5
    },
    {
      "label": "Accent text hover on surfaces",
      "role": "accent-text-hover",
      "against": "surface",
      "min": 4.5
    },
    {
      "label": "Button hover shape",
      "role": "button-hover",
      "against": "bg",
      "min": 3
    },
    {
      "label": "Button hover text",
      "role": "button-text",
      "against": "button-hover",
      "min": 4.5
    },
    {
      "label": "Strong border",
      "role": "border-strong",
      "against": "bg",
      "min": 3
    },
    {
      "label": "Strong border on surfaces",
      "role": "border-strong",
      "against": "surface",
      "min": 3
    },
    {
      "label": "OK text",
      "role": "ok-text",
      "against": "bg",
      "min": 4.5
    },
    {
      "label": "OK text on surfaces",
      "role": "ok-text",
      "against": "surface",
      "min": 4.5
    },
    {
      "label": "OK text on tint",
      "role": "ok-text",
      "against": "ok-soft",
      "min": 4.5
    },
    {
      "label": "Text on OK tint",
      "role": "ok-soft",
      "against": "text",
      "min": 7
    },
    {
      "label": "OK border",
      "role": "ok-border",
      "against": "bg",
      "min": 3
    },
    {
      "label": "Warning text",
      "role": "warn-text",
      "against": "bg",
      "min": 4.5
    },
    {
      "label": "Warning text on surfaces",
      "role": "warn-text",
      "against": "surface",
      "min": 4.5
    },
    {
      "label": "Warning text on tint",
      "role": "warn-text",
      "against": "warn-soft",
      "min": 4.5
    },
    {
      "label": "Text on warning tint",
      "role": "warn-soft",
      "against": "text",
      "min": 7
    },
    {
      "label": "Warning border",
      "role": "warn-border",
      "against": "bg",
      "min": 3
    },
    {
      "label": "Bad text",
      "role": "bad-text",
      "against": "bg",
      "min": 4.5
    },
    {
      "label": "Bad text on surfaces",
      "role": "bad-text",
      "against": "surface",
      "min": 4.5
    },
    {
      "label": "Bad text on tint",
      "role": "bad-text",
      "against": "bad-soft",
      "min": 4.5
    },
    {
      "label": "Text on bad tint",
      "role": "bad-soft",
      "against": "text",
      "min": 7
    },
    {
      "label": "Bad border",
      "role": "bad-border",
      "against": "bg",
      "min": 3
    },
    {
      "label": "Text on hover tint",
      "role": "accent-hover",
      "against": "text",
      "min": 4.5
    },
    {
      "label": "Text on selected tint",
      "role": "accent-selected",
      "against": "text",
      "min": 4.5
    },
    {
      "label": "Text on pressed tint",
      "role": "accent-pressed",
      "against": "text",
      "min": 4.5
    },
    {
      "label": "Tint text",
      "role": "accent-tint-text",
      "against": "bg",
      "min": 4.5
    },
    {
      "label": "Tint text on surfaces",
      "role": "accent-tint-text",
      "against": "surface",
      "min": 4.5
    },
    {
      "label": "Tint text on faint tint",
      "role": "accent-tint-text",
      "against": "accent-faint",
      "min": 4.5
    },
    {
      "label": "Tint text on soft tint",
      "role": "accent-tint-text",
      "against": "accent-soft",
      "min": 4.5
    },
    {
      "label": "Tint text on hover tint",
      "role": "accent-tint-text",
      "against": "accent-hover",
      "min": 4.5
    },
    {
      "label": "Tint text on selected tint",
      "role": "accent-tint-text",
      "against": "accent-selected",
      "min": 4.5
    },
    {
      "label": "Tint text on pressed tint",
      "role": "accent-tint-text",
      "against": "accent-pressed",
      "min": 4.5
    }
  ],
  "channels": {
    "accent-h": {
      "from": "accent",
      "channel": "h",
      "unit": "",
      "light": "145.1",
      "dark": "255.5"
    },
    "accent-s": {
      "from": "accent",
      "channel": "s",
      "unit": "%",
      "light": "46.2",
      "dark": "100"
    },
    "accent-l": {
      "from": "accent",
      "channel": "l",
      "unit": "%",
      "light": "33.5",
      "dark": "74.1"
    }
  },
  "light": {
    "bg": "#FFFFFF",
    "surface": "#F5F3EF",
    "border": "#E3DED6",
    "text": "#1C1B19",
    "muted": "#5E5A53",
    "accent": "#2E7D4F",
    "accent-text": "#22603C",
    "button": "#2E7D4F",
    "button-text": "#FFFFFF",
    "progress-fill": "#2E7D4F",
    "progress-track": "#E7E3DC",
    "ok": "#2E7D4F",
    "warn": "#B45309",
    "bad": "#C8402F",
    "series-1": "#1F5F8B",
    "series-2": "#D9622B",
    "series-3": "#6B2D5C",
    "series-4": "#5C6B3A",
    "tag-1": "#1D4ED8",
    "tag-2": "#C2410C",
    "tag-3": "#7C3AED",
    "tag-4": "#047857",
    "tag-5": "#A21CAF",
    "tag-6": "#0E7490",
    "tag-7": "#A16207",
    "tag-8": "#4D7C0F",
    "text-secondary": "#3D3B36",
    "accent-text-hover": "#214F33",
    "button-hover": "#2C7149",
    "border-strong": "#8D8881",
    "ok-soft": "#E6EFEA",
    "ok-text": "#254C34",
    "ok-border": "#589772",
    "warn-soft": "#F6EAE1",
    "warn-text": "#683711",
    "warn-border": "#C3753A",
    "bad-soft": "#F8E8E6",
    "bad-text": "#722E24",
    "bad-border": "#D36659",
    "accent-hover": "#DEEAE3",
    "accent-selected": "#D1E2D8",
    "accent-pressed": "#C4DBCE",
    "accent-tint-text": "#22603C"
  },
  "dark": {
    "bg": "#0F1115",
    "surface": "#171A21",
    "border": "#262B36",
    "text": "#E6E8EE",
    "muted": "#8A92A6",
    "accent": "#9D7BFF",
    "accent-text": "#B9A3FF",
    "button": "#9D7BFF",
    "button-text": "#0F1115",
    "progress-fill": "#9D7BFF",
    "progress-track": "#262B36",
    "ok": "#3DDC84",
    "warn": "#FFCC4D",
    "bad": "#FF5C6C",
    "series-1": "#4FB3FF",
    "series-2": "#FFB454",
    "series-3": "#C084FC",
    "series-4": "#5FE0A8",
    "tag-1": "#60A5FA",
    "tag-2": "#FB923C",
    "tag-3": "#A78BFA",
    "tag-4": "#34D399",
    "tag-5": "#E879F9",
    "tag-6": "#22D3EE",
    "tag-7": "#FACC15",
    "tag-8": "#A3E635",
    "text-secondary": "#B8BDCA",
    "accent-text-hover": "#C4B4FB",
    "button-hover": "#A688FD",
    "border-strong": "#676E7F",
    "ok-soft": "#152922",
    "ok-text": "#92E2B9",
    "ok-border": "#34B36E",
    "warn-soft": "#2C271C",
    "warn-text": "#F3DA9E",
    "warn-border": "#CFA742",
    "bad-soft": "#2C1A1F",
    "bad-text": "#F3A2AD",
    "bad-border": "#CF4D5B",
    "accent-hover": "#26223A",
    "accent-selected": "#2E2848",
    "accent-pressed": "#372F57",
    "accent-tint-text": "#B9A3FF"
  }
};
  root.FrostingTokens = api;
  if (typeof module !== 'undefined' && module.exports) module.exports = api;
})(typeof window !== 'undefined' ? window : globalThis);

/* ── frosting/src/readability.js ── */
/* frosting · Part B · readability
   Colour math and the contrast contracts. Pure logic, no DOM. Loaded as a plain script
   (window.FrostingColor) or require()-able from Node. */
(function (root) {
  'use strict';

  /* ── colour math ── */
  function hexToRgb(h) { h = h.replace('#', ''); return [0, 2, 4].map(function (i) { return parseInt(h.substr(i, 2), 16); }); }
  function rgbToHex(c) { return '#' + c.map(function (v) { v = Math.max(0, Math.min(255, Math.round(v))); return (v < 16 ? '0' : '') + v.toString(16); }).join('').toUpperCase(); }
  function rgbToHsl(c) {
    var r = c[0] / 255, g = c[1] / 255, b = c[2] / 255, mx = Math.max(r, g, b), mn = Math.min(r, g, b), l = (mx + mn) / 2, h = 0, s = 0, d = mx - mn;
    if (d) {
      s = l > 0.5 ? d / (2 - mx - mn) : d / (mx + mn);
      h = mx === r ? (g - b) / d + (g < b ? 6 : 0) : mx === g ? (b - r) / d + 2 : (r - g) / d + 4;
      h *= 60;
    }
    return { h: h, s: s * 100, l: l * 100 };
  }
  function hslToRgb(o) {
    var h = ((o.h % 360) + 360) % 360 / 360, s = Math.max(0, Math.min(100, o.s)) / 100, l = Math.max(0, Math.min(100, o.l)) / 100;
    if (!s) return [l * 255, l * 255, l * 255];
    var q = l < 0.5 ? l * (1 + s) : l + s - l * s, p = 2 * l - q;
    function f(t) { t = (t + 1) % 1; return t < 1 / 6 ? p + (q - p) * 6 * t : t < 1 / 2 ? q : t < 2 / 3 ? p + (q - p) * (2 / 3 - t) * 6 : p; }
    return [f(h + 1 / 3) * 255, f(h) * 255, f(h - 1 / 3) * 255];
  }
  var hsl = function (hex) { return rgbToHsl(hexToRgb(hex)); };
  var hex = function (o) { return rgbToHex(hslToRgb(o)); };
  function lum(h) {
    return hexToRgb(h).map(function (v) { v /= 255; return v <= 0.03928 ? v / 12.92 : Math.pow((v + 0.055) / 1.055, 2.4); })
      .reduce(function (a, v, i) { return a + v * [0.2126, 0.7152, 0.0722][i]; }, 0);
  }
  /* WCAG contrast ratio, 1..21 */
  function contrast(a, b) { var x = lum(a), y = lum(b); return (Math.max(x, y) + 0.05) / (Math.min(x, y) + 0.05); }
  function mix(a, b, t) { var x = hexToRgb(a), y = hexToRgb(b); return rgbToHex(x.map(function (v, i) { return v + (y[i] - v) * t; })); }
  function isDark(bg) { return contrast(bg, '#FFFFFF') > contrast(bg, '#000000'); }
  var HEX = /^#[0-9a-fA-F]{6}$/;

  /* Keep the hue and saturation, move only the lightness: the closest lightness that passes every rule.
     rules: [[againstHex, minRatio], …]. Falls back to less saturation, then to plain black or white. */
  function fit(color, rules) {
    var o = hsl(color);
    function passes(h) { return rules.every(function (r) { return contrast(h, r[0]) >= r[1]; }); }
    if (passes(color)) return color;
    var sats = [o.s, o.s * 0.6, o.s * 0.3, 0];
    for (var si = 0; si < sats.length; si++) {
      var best = null, bestD = 1e9;
      for (var L = 0; L <= 100; L += 0.5) {
        var c = hex({ h: o.h, s: sats[si], l: L });
        if (passes(c) && Math.abs(L - o.l) < bestD) { best = c; bestD = Math.abs(L - o.l); }
      }
      if (best) return best;
    }
    return ['#000000', '#FFFFFF'].filter(passes)[0] || '#000000';
  }
  /* The dark or light ink that reads best on a colour, gently tinted with a hue (default: the colour's own). */
  function ink(on, hue) {
    if (hue == null) hue = hsl(on).h;
    var dark = hex({ h: hue, s: 18, l: 10 }), light = hex({ h: hue, s: 20, l: 97 });
    return contrast(on, dark) >= contrast(on, light) ? dark : light;
  }
  /* Can any text colour reach 7:1 on this background? (Mid-tones can't.) */
  function bgHeadroom(bg) { return Math.max(contrast(bg, '#FFFFFF'), contrast(bg, '#000000')); }

  /* The numeric parts of a colour for CSS that builds its own hsl(): { h, s, l }, h in degrees (0 to 359.9), s and l in
     percent, one decimal each. A grey has no hue: when s rounds to 0, h is 0. A hue that rounds to 360 is 0. */
  function accentParts(hexColor) {
    var o = hsl(hexColor), r1 = function (n) { return Math.round(n * 10) / 10; }, s = r1(o.s);
    return { h: s ? r1(o.h) % 360 : 0, s: s, l: r1(o.l) };
  }
  /* --<prefix>-accent-h / -s / -l for colors.accent, as CSS values (h unitless, s and l with %); {} when there is no valid accent. */
  function channelVars(colors, prefix) {
    var a = colors && colors.accent, out = {};
    if (!HEX.test(a || '')) return out;
    var p = accentParts(a), pre = '--' + (prefix || 'fr') + '-accent-';
    out[pre + 'h'] = String(p.h); out[pre + 's'] = p.s + '%'; out[pre + 'l'] = p.l + '%';
    return out;
  }

  /* ── calculated roles (v1.3.0) ──
     A role with a `calc` block in tokens.json ({ from, to, weight, rules, alt?, minWeight? }) lies on the sRGB line from
     one role (weight 0) to another (weight 100). complete(colors, opts) returns a copy of colors with every calculated
     role filled, in role order: an override (#RRGGBB in opts.overrides, default colors.overrides) wins; otherwise the
     nominal weight, or the nearest integer weight that passes the role's rules (ties go to the lower weight).
     opts.roles: the role list (default FrostingTokens.roles); opts.contracts: contracts (e.g. a standards profile's) that
     raise a calculated role's rule minimums where they name it;
     opts.fills (default colors.fills): gradients on roles, so a rule against a filled ground holds at its worst point. Never throws; a missing input gives the static default. */
  function calcRoles(list) { return (list || (root.FrostingTokens && root.FrostingTokens.roles) || []).filter(function (r) { return r && r.calc; }); }
  function cleanOverrides(ov, list) {
    var out = {};
    if (!ov || typeof ov !== 'object') return out;
    calcRoles(list).forEach(function (r) { var v = ov[r.name]; if (typeof v === 'string' && HEX.test(v)) out[r.name] = v.toUpperCase(); });
    return out;
  }
  function calcRules(r, contracts, later) {
    var rules = r.calc.rules.map(function (x) { return [x[0], x[1], true]; });
    function raise(g, min) { for (var i = 0; i < rules.length; i++) if (rules[i][0] === g) { rules[i][1] = Math.max(rules[i][1], min); return; } rules.push([g, min, false]); }
    (contracts || []).forEach(function (c) {
      if (!c || c.level === 'warn') return;
      var other = c.role === r.name ? c.against : c.role;
      if (later[other]) return;   // a calculated role still to come fits itself to this one, not the other way round
      if (c.role === r.name) raise(c.against, c.min); else if (c.against === r.name) raise(c.role, c.min);
    });
    return rules;
  }
  function resolve(r, col, contracts, later, fills, W) {
    var c = r.calc, rules = calcRules(r, contracts, later);
    var needed = [c.from, c.to].concat(c.alt ? [c.alt] : [], c.after ? [c.after] : [], rules.filter(function (x) { return x[2]; }).map(function (x) { return x[0]; }));
    if (!needed.every(function (k) { return HEX.test(col[k] || ''); })) { W[r.name] = c.weight; return HEX.test(col.bg || '') && isDark(col.bg) ? r.dark : r.light; }
    // a ground painted with a gradient (FrostingFills) is judged at every sampled point, as the pass judges it
    var Fl = root.FrostingFills;
    rules = rules.filter(function (x) { return HEX.test(col[x[0]] || ''); }).map(function (x) {
      var pts = Fl && fills && fills[x[0]] ? Fl.sample(fills[x[0]], col) : [];
      return { min: x[1], at: pts.length ? pts : [col[x[0]]] };
    });
    function worstOf(h, x) { return Math.min.apply(null, x.at.map(function (g) { return contrast(h, g); })); }
    function score(h) { return Math.min.apply(null, rules.map(function (x) { return worstOf(h, x) / x.min; })); }
    function passes(h) { return rules.every(function (x) { return worstOf(h, x) >= x.min; }); }
    function line(a, b, w) { return mix(col[a], col[b], w / 100); }
    function order(w0, lo) {   // w0, w0-1, w0+1, w0-2, w0+2 … within [lo, 100]
      var ws = [];
      for (var d = 0; d <= 100; d++) { if (w0 - d >= lo) ws.push(w0 - d); if (d && w0 + d <= 100) ws.push(w0 + d); }
      return ws;
    }
    function search(a, b, lo) { var ws = order(c.weight, lo); for (var i = 0; i < ws.length; i++) { var h = line(a, b, ws[i]); if (passes(h)) return h; } return null; }
    if (c.after) {   // a tint-ladder rung: searches down from its nominal weight, never at or below the rung below plus 2; else it equals that rung
      var pw = W[c.after] != null ? W[c.after] : (c.afterWeight || 0);
      for (var w = c.weight; w >= pw + 3; w--) { var t = line(c.from, c.to, w); if (passes(t)) { W[r.name] = w; return t; } }
      W[r.name] = pw;
      return col[c.after].toUpperCase();
    }
    W[r.name] = c.weight;
    if (!c.alt) {
      var h = search(c.from, c.to, 0);
      if (h) return h;
      var best = null, bestS = -1;   // best effort: the weight whose worst rule comes closest
      order(c.weight, 0).forEach(function (w) { var x = line(c.from, c.to, w), s = score(x); if (s > bestS) { bestS = s; best = x; } });
      return best;
    }
    var lo = c.minWeight || 0, m = line(c.from, c.to, c.weight), a = line(c.from, c.alt, c.weight);
    if (passes(m)) return m;
    if (passes(a)) return a;
    return search(c.from, c.to, lo) || search(c.from, c.alt, lo) || col[c.from].toUpperCase();
  }
  /* the two derived tints (accent-faint 8%, accent-soft 12% of accent into bg; tokens.json "derived") added to a copy of colors when
     bg and accent are valid and the map has none of its own: contracts and fit rules may name them as grounds. The input is not changed. */
  function withDerived(colors) {
    var out = Object.assign({}, colors || {});
    if (HEX.test(out.bg || '') && HEX.test(out.accent || '')) {
      if (!out['accent-faint']) out['accent-faint'] = mix(out.bg, out.accent, 0.08);
      if (!out['accent-soft']) out['accent-soft'] = mix(out.bg, out.accent, 0.12);
    }
    return out;
  }
  function complete(colors, opts) {
    opts = opts || {};
    var out = Object.assign({}, colors || {}), list = calcRoles(opts.roles);
    var ov = cleanOverrides(opts.overrides !== undefined ? opts.overrides : out.overrides, list);
    var fills = opts.fills !== undefined ? opts.fills : out.fills;
    var later = {}; list.forEach(function (r) { later[r.name] = true; });
    var work = withDerived(out), W = {};   // work: out plus the derived tints rules may name; W: the weight each rung used
    list.forEach(function (r) {
      delete later[r.name];
      if (ov[r.name]) W[r.name] = r.calc.weight;
      out[r.name] = work[r.name] = ov[r.name] || resolve(r, work, opts.contracts, later, fills, W);
    });
    return out;
  }

  /* ── contracts ──
     check(theme, contracts): contracts default to tokens.json's list (via FrostingTokens) plus any
     registered by extensions. Returns [{label, ratio, min, ok}] in contract order; a missing role fails. */
  var extra = [];
  function contracts() { return ((root.FrostingTokens && root.FrostingTokens.contracts) || []).concat(extra); }
  function check(theme, list) {
    var t = withDerived(theme);
    return (list || contracts()).map(function (c) {
      var a = t[c.role], b = t[c.against], r = HEX.test(a || '') && HEX.test(b || '') ? contrast(a, b) : 0;
      return { label: c.label, role: c.role, against: c.against, ratio: Math.round(r * 10) / 10, min: c.min, ok: r >= c.min };
    });
  }
  function addContracts(list) { extra = extra.concat(list); }

  var api = {
    hexToRgb: hexToRgb, rgbToHex: rgbToHex, hsl: hsl, hex: hex, lum: lum, contrast: contrast, mix: mix, isDark: isDark,
    accentParts: accentParts, channelVars: channelVars, complete: complete, withDerived: withDerived, cleanOverrides: cleanOverrides, fit: fit, ink: ink, bgHeadroom: bgHeadroom, check: check, contracts: contracts, addContracts: addContracts, HEX: HEX,
  };
  root.FrostingColor = api;
  if (typeof module !== 'undefined' && module.exports) module.exports = api;
})(typeof window !== 'undefined' ? window : globalThis);

/* ── frosting/src/fills.js ── */
/* frosting · fills (gradients on roles)
   A role keeps its solid colour (text, borders and the contrast maths use it, and it is always painted under
   the fill) and may carry a gradient fill for the areas it paints:
     fills = { surface: { stops: ['#123456', 'role:accent'], angle: 135, space: 'oklab' }, … }
   - stops: 2–3, each a #RRGGBB or 'role:<name>' (follows that role when the look changes), evenly spaced
   - angle: degrees, 0–359 (no corner keywords: they change with the box's shape)
   - space: 'oklab' (default; never a grey midpoint) or 'oklch' (shorter hue; never with greys, Chromium shifts them)
   Emitted as --<p>-<role>-fill: linear-gradient(<angle>deg in <space>, …). A page paints
     background-color: var(--fr-surface); background-image: var(--fr-surface-fill, none);
   and frosting.css switches every fill off under forced colours, prefers-contrast: more and print.
   Contrast over a fill is the worst of 32 samples along it, in its own colour space (research, Nov 2026:
   the middle of a gradient can be worse than either end). fit() moves the stops' OKLCH lightness only.
   Pure logic plus apply(); plain script (window.FrostingFills) or require()-able. Needs FrostingColor. */
(function (root) {
  'use strict';
  var C = root.FrostingColor;   // load src/readability.js first (bundles do; no require here, so bundlers don't chase it)
  if (!C) throw new Error('frosting fills: FrostingColor is not loaded (load src/readability.js first)');
  var HEX = /^#[0-9a-fA-F]{6}$/, ROLE = /^role:([a-z0-9-]+)$/, SPACES = ['oklab', 'oklch'];
  var ANGLES = [0, 45, 90, 135, 180, 225, 270, 315], SAMPLES = 32, MAX_STOPS = 3;

  /* ── Oklab (Björn Ottosson's matrices, the ones CSS Color 4 uses) ── */
  function toLin(v) { v /= 255; return v <= 0.04045 ? v / 12.92 : Math.pow((v + 0.055) / 1.055, 2.4); }
  function fromLin(v) { v = v <= 0.0031308 ? 12.92 * v : 1.055 * Math.pow(v, 1 / 2.4) - 0.055; return Math.max(0, Math.min(255, v * 255)); }
  function oklab(hex) {
    var c = C.hexToRgb(hex).map(toLin), r = c[0], g = c[1], b = c[2];
    var l = Math.cbrt(0.4122214708 * r + 0.5363325363 * g + 0.0514459929 * b);
    var m = Math.cbrt(0.2119034982 * r + 0.6806995451 * g + 0.1073969566 * b);
    var s = Math.cbrt(0.0883024619 * r + 0.2817188376 * g + 0.6299787005 * b);
    return [0.2104542553 * l + 0.7936177850 * m - 0.0040720468 * s, 1.9779984951 * l - 2.4285922050 * m + 0.4505937099 * s, 0.0259040371 * l + 0.7827717662 * m - 0.8086757660 * s];
  }
  function fromOklab(o) {
    var l = Math.pow(o[0] + 0.3963377774 * o[1] + 0.2158037573 * o[2], 3);
    var m = Math.pow(o[0] - 0.1055613458 * o[1] - 0.0638541728 * o[2], 3);
    var s = Math.pow(o[0] - 0.0894841775 * o[1] - 1.2914855480 * o[2], 3);
    return C.rgbToHex([4.0767416621 * l - 3.3077115913 * m + 0.2309699292 * s, -1.2684380046 * l + 2.6097574011 * m - 0.3413193965 * s, -0.0041960863 * l - 0.7034186147 * m + 1.7076147010 * s].map(fromLin));
  }
  function oklch(hex) { var o = oklab(hex), c = Math.hypot(o[1], o[2]), h = Math.atan2(o[2], o[1]) * 180 / Math.PI; return [o[0], c, (h + 360) % 360]; }
  function fromOklch(o) { var h = o[2] * Math.PI / 180; return fromOklab([o[0], o[1] * Math.cos(h), o[1] * Math.sin(h)]); }
  /* into sRGB by lowering chroma only, so the hue and lightness stay put (clipping channels would shift the hue) */
  function inGamut(o) {
    var c = o[1];
    function ok(cc) {
      var h = o[2] * Math.PI / 180, a = cc * Math.cos(h), b = cc * Math.sin(h);
      var l = Math.pow(o[0] + 0.3963377774 * a + 0.2158037573 * b, 3), m = Math.pow(o[0] - 0.1055613458 * a - 0.0638541728 * b, 3), s = Math.pow(o[0] - 0.0894841775 * a - 1.2914855480 * b, 3);
      return [4.0767416621 * l - 3.3077115913 * m + 0.2309699292 * s, -1.2684380046 * l + 2.6097574011 * m - 0.3413193965 * s, -0.0041960863 * l - 0.7034186147 * m + 1.7076147010 * s]
        .every(function (v) { return v >= -1e-4 && v <= 1 + 1e-4; });
    }
    while (c > 0 && !ok(c)) c -= 0.002;
    return fromOklch([o[0], Math.max(0, c), o[2]]);
  }

  /* ── shape ── */
  function stopHex(stop, colors) { var m = ROLE.exec(stop); return m ? (colors && HEX.test(colors[m[1]] || '') ? colors[m[1]].toUpperCase() : null) : stop.toUpperCase(); }
  function validStop(s, roleNames) { if (typeof s !== 'string') return false; if (HEX.test(s)) return true; var m = ROLE.exec(s); return !!m && (!roleNames || roleNames.indexOf(m[1]) >= 0); }
  /* one fill, or null when it isn't one */
  function cleanFill(f, roleNames) {
    if (!f || typeof f !== 'object' || !Array.isArray(f.stops)) return null;
    var stops = f.stops.filter(function (s) { return validStop(s, roleNames); }).slice(0, MAX_STOPS).map(function (s) { return HEX.test(s) ? s.toUpperCase() : s; });
    if (stops.length < 2) return null;
    var angle = Math.round(Number(f.angle)); if (!isFinite(angle)) angle = 180; angle = ((angle % 360) + 360) % 360;
    return { stops: stops, angle: angle, space: SPACES.indexOf(f.space) >= 0 ? f.space : 'oklab' };
  }
  /* fills for a look: known roles only (roleNames), bad entries dropped */
  function clean(fills, roleNames) {
    var out = {};
    if (!fills || typeof fills !== 'object') return out;
    Object.keys(fills).forEach(function (k) { if (roleNames && roleNames.indexOf(k) < 0) return; var f = cleanFill(fills[k], roleNames); if (f) out[k] = f; });
    return out;
  }

  /* ── sampling: the colours a fill really shows, in its own space ── */
  function mixIn(a, b, t, space) {
    if (space === 'oklch') {
      var x = oklch(a), y = oklch(b), dh = y[2] - x[2];
      if (dh > 180) dh -= 360; else if (dh < -180) dh += 360;   // shorter hue
      if (x[1] < 0.02) x[2] = y[2]; if (y[1] < 0.02) { y[2] = x[2]; dh = 0; }   // powerless hue on greys
      return fromOklch([x[0] + (y[0] - x[0]) * t, x[1] + (y[1] - x[1]) * t, x[2] + dh * t]);
    }
    var p = oklab(a), q = oklab(b);
    return fromOklab([0, 1, 2].map(function (i) { return p[i] + (q[i] - p[i]) * t; }));
  }
  function sample(fill, colors, n) {
    n = n || SAMPLES;
    var hexes = fill.stops.map(function (s) { return stopHex(s, colors); });
    if (hexes.some(function (h) { return !h; })) return [];
    var out = [], seg = hexes.length - 1;
    for (var i = 0; i < n; i++) {
      var t = i / (n - 1), k = Math.min(seg - 1, Math.floor(t * seg)), u = t * seg - k;
      out.push(mixIn(hexes[k], hexes[k + 1], u, fill.space));
    }
    return out;
  }
  /* the worst WCAG ratio between two paints (a hex or a fill); a fill against a fill takes every pairing */
  function worst(a, b, colors) {
    var A = typeof a === 'string' ? [a] : sample(a, colors), B = typeof b === 'string' ? [b] : sample(b, colors);
    if (!A.length || !B.length) return 0;
    var min = 99, max = 0;
    A.forEach(function (x) { B.forEach(function (y) { var r = C.contrast(x, y); if (r < min) min = r; if (r > max) max = r; }); });
    return min;
  }
  function range(a, b, colors) {
    var A = typeof a === 'string' ? [a] : sample(a, colors), B = typeof b === 'string' ? [b] : sample(b, colors), lo = 99, hi = 0;
    A.forEach(function (x) { B.forEach(function (y) { var r = C.contrast(x, y); lo = Math.min(lo, r); hi = Math.max(hi, r); }); });
    return [Math.round(lo * 10) / 10, Math.round(hi * 10) / 10];
  }

  /* ── contracts over fills: every contract that touches a filled role, judged at its worst point ── */
  function check(colors, fills, list) {
    fills = fills || {};
    return (list || C.contracts()).filter(function (c) { return fills[c.role] || fills[c.against]; }).map(function (c) {
      var a = fills[c.role] || colors[c.role], b = fills[c.against] || colors[c.against];
      var r = worst(a, b, colors), rg = range(a, b, colors);
      return { label: c.label + ' (gradient)', role: c.role, against: c.against, ratio: Math.round(r * 10) / 10, range: rg, min: c.min, ok: r >= c.min, fill: true };
    });
  }

  /* ── fit: move the stops' OKLCH lightness (all together, smallest move first) until every rule passes at
     the fill's worst point. rules: [[againstHexOrFill, min], …]. Returns a fill with literal stops, or null when
     no lightness passes (the caller then falls back to the solid role). ── */
  function fit(fill, colors, rules) {
    var base = fill.stops.map(function (s) { return stopHex(s, colors); });
    if (base.some(function (h) { return !h; })) return null;
    var lch = base.map(oklch);
    function at(d) { return { stops: lch.map(function (o) { return inGamut([Math.max(0, Math.min(1, o[0] + d)), o[1], o[2]]); }), angle: fill.angle, space: fill.space }; }
    function passes(f) { return rules.every(function (r) { return worst(f, r[0], colors) >= r[1]; }); }
    if (passes(fill)) return fill;
    for (var step = 1; step <= 60; step++) {
      var d = step * 0.01;
      var up = at(d), down = at(-d);
      if (passes(up)) return up;
      if (passes(down)) return down;
    }
    return null;
  }

  /* ── 🎲 a tasteful gradient from one colour (seeded): OKLCH, the second stop 20–60° round the hue wheel with
     similar lightness and chroma, so the middle never goes grey; angle from the 8 chips. ── */
  function rng(seed) { var t = seed >>> 0; return function () { t += 0x6D2B79F5; var r = Math.imul(t ^ (t >>> 15), 1 | t); r ^= r + Math.imul(r ^ (r >>> 7), 61 | r); return ((r ^ (r >>> 14)) >>> 0) / 4294967296; }; }
  function lucky(baseHex, seed) {
    var r = rng(seed == null ? Math.floor(Math.random() * 4294967296) : seed), o = oklch(baseHex);
    var shift = (20 + r() * 40) * (r() < 0.5 ? -1 : 1), dl = (r() - 0.5) * 0.12, c = Math.max(o[1], 0.06);
    var other = inGamut([Math.max(0.05, Math.min(0.97, o[0] + dl)), c * (0.85 + r() * 0.3), (o[2] + shift + 360) % 360]);
    return { stops: [baseHex.toUpperCase(), other], angle: ANGLES[Math.floor(r() * ANGLES.length)], space: 'oklab' };
  }
  /* the editor's first gradient for a role: two stops from its current colour, a nudge apart in lightness */
  function seed(hex) {
    var o = oklch(hex), d = o[0] > 0.5 ? -0.08 : 0.08;
    return { stops: [hex.toUpperCase(), inGamut([o[0] + d, o[1], (o[2] + 18) % 360])], angle: 135, space: 'oklab' };
  }
  function flip(fill) { return { stops: fill.stops.slice().reverse(), angle: fill.angle, space: fill.space }; }

  /* ── CSS ── */
  function stopCss(s, prefix) { var m = ROLE.exec(s); return m ? 'var(--' + prefix + '-' + m[1] + ')' : s; }
  function css(fill, prefix) {
    prefix = prefix || (root.FrostingTokens && root.FrostingTokens.prefix) || 'fr';
    return 'linear-gradient(' + fill.angle + 'deg in ' + fill.space + ', ' + fill.stops.map(function (s) { return stopCss(s, prefix); }).join(', ') + ')';
  }
  function declarations(fills, prefix) {
    prefix = prefix || (root.FrostingTokens && root.FrostingTokens.prefix) || 'fr';
    var out = {};
    Object.keys(fills || {}).forEach(function (k) { out['--' + prefix + '-' + k + '-fill'] = css(fills[k], prefix); });
    return out;
  }
  /* write a look's fills onto an element; roles in `all` without a fill have theirs removed */
  function apply(target, fills, prefix, all) {
    prefix = prefix || (root.FrostingTokens && root.FrostingTokens.prefix) || 'fr';
    var d = declarations(fills, prefix);
    (all || Object.keys(fills || {})).forEach(function (k) { var p = '--' + prefix + '-' + k + '-fill'; if (d[p]) target.style.setProperty(p, d[p]); else target.style.removeProperty(p); });
  }

  var api = { clean: clean, cleanFill: cleanFill, sample: sample, worst: worst, range: range, check: check, fit: fit, lucky: lucky, seed: seed, flip: flip,
    css: css, declarations: declarations, apply: apply, oklab: oklab, fromOklab: fromOklab, oklch: oklch, fromOklch: fromOklch, inGamut: inGamut, stopHex: stopHex, mixIn: mixIn,
    ANGLES: ANGLES, SAMPLES: SAMPLES, MAX_STOPS: MAX_STOPS, SPACES: SPACES };
  root.FrostingFills = api;
  if (typeof module !== 'undefined' && module.exports) module.exports = api;
})(typeof window !== 'undefined' ? window : globalThis);

/* ── fontdant/dist/type-tokens.js ── */
/* fontdant type tokens v0.1.0 — generated from type-tokens.json; do not edit. Plain script: window.FontdantTokens, or require()-able. */
(function (root) {
  var api = {
  "version": "0.1.0",
  "prefix": "fd",
  "groups": {
    "core": "Always present. Every fontdant page uses these.",
    "data": "Optional. Big tabular numerals on dashboards, gauges and KPI tiles."
  },
  "faces": {
    "about": "The three standard face slots. Each carries the fit target its aliases are normalised to (proposal §5, regime B): the build emits one @font-face alias per font × slot with size-adjust = target ÷ (font metric ÷ UPM). Targets are Inter's own ratios (measured), so the default look renders at 100%. The default look itself lives in fonts/library-source.json.",
    "display": {
      "label": "Display face",
      "use": "Hero lines, wordmarks, the two large heading steps.",
      "generic": "system-ui, sans-serif",
      "fit": {
        "metric": "cap-height",
        "target": 0.7275
      },
      "loading": "swap"
    },
    "text": {
      "label": "Text face",
      "use": "Reading text, UI, captions, eyebrows, small headings.",
      "generic": "system-ui, -apple-system, 'Segoe UI', sans-serif",
      "fit": {
        "metric": "ex-height",
        "target": 0.5459
      },
      "loading": "swap"
    },
    "mono": {
      "label": "Mono face",
      "use": "Code, terminal output, identifiers, lowercase eyebrows.",
      "generic": "ui-monospace, 'Cascadia Code', Consolas, monospace",
      "fit": {
        "metric": "ex-height",
        "matchFace": "text"
      },
      "loading": "optional"
    }
  },
  "weights": {
    "regular": 400,
    "emph": 500,
    "title": 600,
    "bold": 700,
    "display": 800
  },
  "stepOrder": [
    "xs",
    "sm",
    "md",
    "lg",
    "h-sm",
    "h-md",
    "h-lg",
    "h-xl",
    "display"
  ],
  "defaultMode": "reading",
  "scalingRange": [
    1,
    1.25
  ],
  "modes": {
    "dense": {
      "label": "Dense",
      "use": "Tools, consoles, admin. a dense console's ladder 12/13/14/15/16; body holds at 14px (F1).",
      "steps": {
        "xs": "0.75rem",
        "sm": "0.8125rem",
        "md": "0.875rem",
        "lg": "0.9375rem",
        "h-sm": "1rem",
        "h-md": "1.125rem",
        "h-lg": "1.375rem",
        "h-xl": "1.75rem",
        "display": "2.25rem"
      },
      "floors": {
        "any": 12,
        "body": 14,
        "body-sm": 14,
        "ui": 12,
        "ui-sm": 12
      }
    },
    "reading": {
      "label": "Reading",
      "use": "Sites, docs, long form. Typical site ladders; fluid only for h-xl and display.",
      "steps": {
        "xs": "0.75rem",
        "sm": "0.8125rem",
        "md": "0.9375rem",
        "lg": "1.0625rem",
        "h-sm": "1.1875rem",
        "h-md": "1.375rem",
        "h-lg": "1.75rem",
        "h-xl": "clamp(2rem, 1.5rem + 1.5vw, 2.5rem)",
        "display": "clamp(2.5rem, 1.5rem + 4vw, 4.75rem)"
      },
      "floors": {
        "any": 12,
        "body": 16,
        "body-sm": 14,
        "ui": 14,
        "ui-sm": 13
      }
    }
  },
  "features": {
    "about": "Boolean flags any role, step or variant may set.",
    "tnum": "font-variant-numeric: tabular-nums",
    "case": "text-transform: upper | lower | capitalize (Each Word: the first letter of every word) | none",
    "italic": "font-style: italic",
    "strong": "one weight dial up"
  },
  "roles": [
    {
      "name": "display",
      "group": "core",
      "label": "Display",
      "use": "Hero lines, wordmarks, empty-state titles.",
      "face": "display",
      "size": "display",
      "weight": "display",
      "leading": 1.05,
      "tracking": "-0.02em",
      "loading": "swap"
    },
    {
      "name": "heading",
      "group": "core",
      "label": "Heading",
      "use": "Section, card and dialog headings. Steps xl lg md sm; the embedded scope compresses them inside messages and cards.",
      "face": "text",
      "weight": "title",
      "leading": 1.2,
      "tracking": "0",
      "defaultStep": "md",
      "loading": "swap",
      "steps": {
        "xl": {
          "size": "h-xl",
          "face": "display",
          "tracking": "-0.01em"
        },
        "lg": {
          "size": "h-lg",
          "face": "display",
          "tracking": "-0.01em"
        },
        "md": {
          "size": "h-md",
          "tracking": {
            "dense": "0",
            "reading": "-0.01em"
          }
        },
        "sm": {
          "size": "h-sm"
        }
      },
      "scopes": {
        "embedded": {
          "xl": {
            "size": "h-md"
          },
          "lg": {
            "size": "h-sm"
          },
          "md": {
            "size": "lg"
          },
          "sm": {
            "size": "lg"
          }
        }
      }
    },
    {
      "name": "body",
      "group": "core",
      "label": "Body",
      "use": "Reading text, chat messages, lists; table cells use body-sm with tnum. Never below 14px, even in dense (F1).",
      "face": "text",
      "size": {
        "dense": "md",
        "reading": "lg"
      },
      "weight": "regular",
      "leading": 1.5,
      "tracking": "0",
      "measure": "65ch",
      "align": "start",
      "loading": "optional",
      "steps": {
        "sm": {
          "size": {
            "dense": "md",
            "reading": "md"
          }
        }
      }
    },
    {
      "name": "ui",
      "group": "core",
      "label": "UI",
      "use": "Buttons, labels, inputs, nav, tabs, badges, the composer. One role; variants button, nav, input (F2).",
      "face": "text",
      "size": {
        "dense": "sm",
        "reading": "md"
      },
      "weight": "title",
      "leading": 1.3,
      "tracking": "0",
      "tnum": true,
      "loading": "optional",
      "steps": {
        "sm": {
          "size": {
            "dense": "xs",
            "reading": "sm"
          }
        }
      },
      "variants": {
        "button": {
          "weight": "title"
        },
        "nav": {
          "weight": "emph"
        },
        "input": {
          "weight": "regular",
          "coarseFloor": "1rem"
        }
      }
    },
    {
      "name": "caption",
      "group": "core",
      "label": "Caption",
      "use": "Meta, hints, timestamps, status lines, source chips, fine print. Usually in frosting's muted colour.",
      "face": "text",
      "size": {
        "dense": "xs",
        "reading": "sm"
      },
      "weight": "regular",
      "leading": 1.4,
      "tracking": "0",
      "tnum": true,
      "loading": "optional"
    },
    {
      "name": "eyebrow",
      "group": "core",
      "label": "Eyebrow",
      "use": "Kicker above a heading, table header, section label, chip text. Variants upper (default) and lower (mono, lowercase).",
      "face": "text",
      "size": "xs",
      "weight": "title",
      "leading": 1.2,
      "tracking": "0.08em",
      "case": "upper",
      "loading": "optional",
      "variants": {
        "upper": {},
        "lower": {
          "face": "mono",
          "case": "lower",
          "tracking": "0.02em"
        }
      }
    },
    {
      "name": "mono",
      "group": "core",
      "label": "Mono",
      "use": "Code inline and block, terminal output, diffs, identifiers. Steps block (default) and inline (em, relative to the surrounding text).",
      "face": "mono",
      "size": {
        "dense": "sm",
        "reading": "md"
      },
      "weight": "regular",
      "leading": 1.5,
      "tracking": "0",
      "defaultStep": "block",
      "loading": "optional",
      "steps": {
        "block": {},
        "inline": {
          "size": "0.9em"
        }
      }
    },
    {
      "name": "metric",
      "group": "data",
      "label": "Metric",
      "use": "Big tabular numerals: gauges, KPI tiles, progress amounts, deck numerals. Any step from lg to display.",
      "face": "text",
      "size": "h-lg",
      "weight": "title",
      "leading": 1,
      "tracking": "0",
      "tnum": true,
      "loading": "swap"
    }
  ],
  "contracts": [
    {
      "id": "T1",
      "label": "Relative units",
      "level": "hard",
      "source": "WCAG 1.4.4",
      "rule": "every size is rem or em, or clamp() containing a rem term"
    },
    {
      "id": "T2",
      "label": "Unitless leading, em spacing",
      "level": "hard",
      "source": "WCAG 1.4.12",
      "rule": "leading is a unitless number; tracking is in em"
    },
    {
      "id": "T3",
      "label": "Body leading",
      "level": "hard",
      "source": "WCAG 1.4.8 / 1.4.12",
      "role": "body",
      "property": "leading",
      "min": 1.5
    },
    {
      "id": "T4",
      "label": "Measure",
      "level": "hard",
      "source": "WCAG 1.4.8",
      "role": "body",
      "property": "measure",
      "max": 80,
      "warnBand": [
        45,
        75
      ]
    },
    {
      "id": "T5",
      "label": "Floors",
      "level": "hard",
      "source": "Q4, F1; Apple HIG 11pt; console floor (12)",
      "rule": "per-mode floors in modes.*.floors, checked at the minimum scaling"
    },
    {
      "id": "T6",
      "label": "Order",
      "level": "hard",
      "source": "console fit",
      "rule": "steps strictly increasing within a mode"
    },
    {
      "id": "T7",
      "label": "Weight floor",
      "level": "warn",
      "source": "Apple HIG; WCAG 1.4.3 note",
      "rule": "weight < 400 below 24px warns; weight < 300 below 24px is hard"
    },
    {
      "id": "T8",
      "label": "Uppercase tracking",
      "level": "warn",
      "source": "Butterick",
      "rule": "case upper implies tracking >= 0.05em"
    },
    {
      "id": "T9",
      "label": "Tracking sign",
      "level": "hard",
      "source": "Apple SF tracking table",
      "rule": "negative tracking only when size >= 20px"
    },
    {
      "id": "T10",
      "label": "Leading bands",
      "level": "warn",
      "source": "convention",
      "bands": {
        "heading": [
          1.15,
          1.35
        ],
        "display": [
          1,
          1.25
        ],
        "ui": [
          1.3,
          null
        ],
        "mono": [
          1.4,
          null
        ]
      }
    },
    {
      "id": "T11",
      "label": "Swap normalisation",
      "level": "warn",
      "source": "Beier 2012",
      "needs": "font-metrics",
      "rule": "face change with x-height ratio delta > 10% requires a fit target"
    },
    {
      "id": "T12",
      "label": "Mono matches body",
      "level": "warn",
      "source": "VS Code, chat kits",
      "needs": "font-metrics",
      "rule": "adjusted x-heights of mono and body within 5%"
    },
    {
      "id": "T13",
      "label": "Rendered survival",
      "level": "hard",
      "source": "WCAG 1.4.12, 1.4.10, 1.4.4",
      "needs": "render",
      "rule": "survives the 1.4.12 overrides and reflows at 320px; zoom never blocked"
    },
    {
      "id": "T14",
      "label": "Weight availability",
      "level": "hard",
      "source": "font mechanics",
      "needs": "font-metrics",
      "rule": "the role's weight exists in the face; never synthesised"
    },
    {
      "id": "T15",
      "label": "Composer floor",
      "level": "hard",
      "source": "iOS zoom; LibreChat",
      "role": "ui",
      "variant": "input",
      "property": "coarseFloor",
      "minPx": 16
    },
    {
      "id": "T16",
      "label": "Paragraph spacing",
      "level": "warn",
      "source": "WCAG 1.4.8",
      "rule": "body paragraph space >= 1.5 x leading (derived, always holds)"
    },
    {
      "id": "T17",
      "label": "Body styling",
      "level": "warn",
      "source": "WCAG 1.4.8; dyslexia guidance",
      "rule": "body is not justified, not italic, not uppercase by default"
    }
  ],
  "styles": [
    {
      "name": "display",
      "role": "display",
      "variant": false
    },
    {
      "name": "heading",
      "role": "heading",
      "variant": false
    },
    {
      "name": "heading-xl",
      "role": "heading",
      "variant": false
    },
    {
      "name": "heading-lg",
      "role": "heading",
      "variant": false
    },
    {
      "name": "heading-md",
      "role": "heading",
      "variant": false
    },
    {
      "name": "heading-sm",
      "role": "heading",
      "variant": false
    },
    {
      "name": "body",
      "role": "body",
      "variant": false
    },
    {
      "name": "body-sm",
      "role": "body",
      "variant": false
    },
    {
      "name": "ui",
      "role": "ui",
      "variant": false
    },
    {
      "name": "ui-sm",
      "role": "ui",
      "variant": false
    },
    {
      "name": "ui-button",
      "role": "ui",
      "variant": true
    },
    {
      "name": "ui-nav",
      "role": "ui",
      "variant": true
    },
    {
      "name": "ui-input",
      "role": "ui",
      "variant": true
    },
    {
      "name": "caption",
      "role": "caption",
      "variant": false
    },
    {
      "name": "eyebrow",
      "role": "eyebrow",
      "variant": false
    },
    {
      "name": "eyebrow-upper",
      "role": "eyebrow",
      "variant": true
    },
    {
      "name": "eyebrow-lower",
      "role": "eyebrow",
      "variant": true
    },
    {
      "name": "mono",
      "role": "mono",
      "variant": false
    },
    {
      "name": "mono-block",
      "role": "mono",
      "variant": false
    },
    {
      "name": "mono-inline",
      "role": "mono",
      "variant": false
    },
    {
      "name": "metric",
      "role": "metric",
      "variant": false
    }
  ]
};
  root.FontdantTokens = api;
  if (typeof module !== 'undefined' && module.exports) module.exports = api;
})(typeof window !== 'undefined' ? window : globalThis);

/* ── fontdant/dist/library.js ── */
/* fontdant font library v0.1.0 — generated from fonts/library.json; do not edit. Plain script: window.FontdantLibrary, or require()-able. */
(function (root) {
  var lib = {"version":"0.1.0","about":"Generated by scripts/build-library.mjs from fonts/library-source.json and the fetched files; do not edit. Metrics are font units unless named ratios.","defaultLook":{"display":"inter","text":"inter","mono":"jetbrains-mono"},"shelves":{"compact-sans":{"label":"Compact modern sans","slots":["text","display"]},"text":{"label":"Text faces","slots":["text","display"]},"display-classic":{"label":"Display · classic","slots":["display"]},"display-trendy":{"label":"Display · trendy","slots":["display"]},"mono":{"label":"Mono","slots":["mono","display"]},"decorative":{"label":"Decorative","slots":["display"]}},"tabs":{"sans":{"label":"Sans","slots":["text","display"]},"serif":{"label":"Serif","slots":["text","display"]},"decorative":{"label":"Decorative","slots":["display"]},"mono":{"label":"Mono","slots":["mono","display"]}},"fonts":{"inter":{"id":"inter","family":"Inter","shelf":"compact-sans","slots":["text","display"],"lucky":true,"category":"sans","fallback":"sans","provider":"google-fonts (self-hosted copy)","variable":true,"files":[{"style":"normal","file":"inter-latin-wght.woff2","weight":"100 900","unicodeRange":"U+0000-00FF, U+0131, U+0152-0153, U+02BB-02BC, U+02C6, U+02DA, U+02DC, U+0304, U+0308, U+0329, U+2000-206F, U+20AC, U+2122, U+2191, U+2193, U+2212, U+2215, U+FEFF, U+FFFD","bytes":72920},{"style":"italic","file":"inter-latin-wght-italic.woff2","weight":"100 900","unicodeRange":"U+0000-00FF, U+0131, U+0152-0153, U+02BB-02BC, U+02C6, U+02DA, U+02DC, U+0304, U+0308, U+0329, U+2000-206F, U+20AC, U+2122, U+2191, U+2193, U+2212, U+2215, U+FEFF, U+FFFD","bytes":79716,"metrics":{"hhea":{"ascent":1984,"descent":-494,"lineGap":0},"typo":{"ascent":1984,"descent":-494,"lineGap":0},"win":{"ascent":2269,"descent":660},"capHeight":1490,"xHeight":1118,"xWidthAvg":978}}],"weights":{"kind":"variable","min":100,"max":900,"available":[400,500,600,700,800]},"italics":{"kind":"variable","min":100,"max":900},"axes":{"opsz":[14,14,32],"wght":[100,400,900]},"metrics":{"names":{"family":"Inter","fullName":"Inter Regular","postscriptName":"Inter-Regular"},"unitsPerEm":2048,"hhea":{"ascent":1984,"descent":-494,"lineGap":0},"typo":{"ascent":1984,"descent":-494,"lineGap":0},"win":{"ascent":2269,"descent":660},"useTypoMetrics":true,"metricTablesDisagree":false,"capHeight":1490,"xHeight":1118,"xWidthAvg":972,"zeroAdvance":1292,"ratios":{"cap":0.7275,"x":0.5459,"xWidthAvg":0.4746,"ascent":0.9688,"descent":0.2412,"lineGap":0},"axes":{"opsz":[14,14,32],"wght":[100,400,900]},"weightClass":400,"italic":false,"glyphCount":518},"licence":{"id":"OFL-1.1","licensor":"Rasmus Andersson","licensee":"n/a (open)","uses":["web","desktop","app"],"domains":"any","cap":null,"self_host":"allowed","modify":{"subset":true,"convert":true,"metric_override_css":"allowed","rename_required":false},"reserved_font_name":null,"term":{"type":"perpetual"},"proof":"https://raw.githubusercontent.com/google/fonts/main/ofl/inter/","checked":"2026-11-08"},"tab":"sans"},"inter-tight":{"id":"inter-tight","family":"Inter Tight","shelf":"compact-sans","slots":["text","display"],"lucky":true,"category":"sans","fallback":"sans","provider":"google-fonts (self-hosted copy)","variable":true,"files":[{"style":"normal","file":"inter-tight-latin-wght.woff2","weight":"100 900","unicodeRange":"U+0000-00FF, U+0131, U+0152-0153, U+02BB-02BC, U+02C6, U+02DA, U+02DC, U+0304, U+0308, U+0329, U+2000-206F, U+20AC, U+2122, U+2191, U+2193, U+2212, U+2215, U+FEFF, U+FFFD","bytes":44872},{"style":"italic","file":"inter-tight-latin-wght-italic.woff2","weight":"100 900","unicodeRange":"U+0000-00FF, U+0131, U+0152-0153, U+02BB-02BC, U+02C6, U+02DA, U+02DC, U+0304, U+0308, U+0329, U+2000-206F, U+20AC, U+2122, U+2191, U+2193, U+2212, U+2215, U+FEFF, U+FFFD","bytes":47912,"metrics":{"hhea":{"ascent":1984,"descent":-494,"lineGap":0},"typo":{"ascent":1984,"descent":-494,"lineGap":0},"win":{"ascent":2263,"descent":654},"capHeight":1490,"xHeight":1118,"xWidthAvg":876}}],"weights":{"kind":"variable","min":100,"max":900,"available":[400,500,600,700,800]},"italics":{"kind":"variable","min":100,"max":900},"axes":{"wght":[100,400,900]},"metrics":{"names":{"family":"Inter Tight","fullName":"Inter Tight Regular","postscriptName":"InterTight-Regular"},"unitsPerEm":2048,"hhea":{"ascent":1984,"descent":-494,"lineGap":0},"typo":{"ascent":1984,"descent":-494,"lineGap":0},"win":{"ascent":2263,"descent":654},"useTypoMetrics":true,"metricTablesDisagree":false,"capHeight":1490,"xHeight":1118,"xWidthAvg":875,"zeroAdvance":1184,"ratios":{"cap":0.7275,"x":0.5459,"xWidthAvg":0.4272,"ascent":0.9688,"descent":0.2412,"lineGap":0},"axes":{"wght":[100,400,900]},"weightClass":400,"italic":false,"glyphCount":482},"licence":{"id":"OFL-1.1","licensor":"Rasmus Andersson","licensee":"n/a (open)","uses":["web","desktop","app"],"domains":"any","cap":null,"self_host":"allowed","modify":{"subset":true,"convert":true,"metric_override_css":"allowed","rename_required":false},"reserved_font_name":null,"term":{"type":"perpetual"},"proof":"https://raw.githubusercontent.com/google/fonts/main/ofl/intertight/","checked":"2026-11-08"},"tab":"sans"},"arimo":{"id":"arimo","family":"Arimo","shelf":"compact-sans","slots":["text","display"],"lucky":true,"category":"sans","fallback":"sans","provider":"google-fonts (self-hosted copy)","variable":true,"files":[{"style":"normal","file":"arimo-latin-wght.woff2","weight":"400 700","unicodeRange":"U+0000-00FF, U+0131, U+0152-0153, U+02BB-02BC, U+02C6, U+02DA, U+02DC, U+0304, U+0308, U+0329, U+2000-206F, U+20AC, U+2122, U+2191, U+2193, U+2212, U+2215, U+FEFF, U+FFFD","bytes":20132},{"style":"italic","file":"arimo-latin-wght-italic.woff2","weight":"400 700","unicodeRange":"U+0000-00FF, U+0131, U+0152-0153, U+02BB-02BC, U+02C6, U+02DA, U+02DC, U+0304, U+0308, U+0329, U+2000-206F, U+20AC, U+2122, U+2191, U+2193, U+2212, U+2215, U+FEFF, U+FFFD","bytes":22352,"metrics":{"hhea":{"ascent":1854,"descent":-434,"lineGap":67},"typo":{"ascent":1854,"descent":-434,"lineGap":67},"win":{"ascent":2136,"descent":797},"capHeight":1409,"xHeight":1082,"xWidthAvg":905}}],"weights":{"kind":"variable","min":400,"max":700,"available":[400,500,600,700]},"italics":{"kind":"variable","min":400,"max":700},"axes":{"wght":[400,400,700]},"metrics":{"names":{"family":"Arimo","fullName":"Arimo Regular","postscriptName":"Arimo-Regular"},"unitsPerEm":2048,"hhea":{"ascent":1854,"descent":-434,"lineGap":67},"typo":{"ascent":1854,"descent":-434,"lineGap":67},"win":{"ascent":2136,"descent":797},"useTypoMetrics":true,"metricTablesDisagree":false,"capHeight":1409,"xHeight":1082,"xWidthAvg":905,"zeroAdvance":1139,"ratios":{"cap":0.688,"x":0.5283,"xWidthAvg":0.4419,"ascent":0.9053,"descent":0.2119,"lineGap":0.0327},"axes":{"wght":[400,400,700]},"weightClass":400,"italic":false,"glyphCount":242},"licence":{"id":"OFL-1.1","licensor":"Steve Matteson","licensee":"n/a (open)","uses":["web","desktop","app"],"domains":"any","cap":null,"self_host":"allowed","modify":{"subset":true,"convert":true,"metric_override_css":"allowed","rename_required":false},"reserved_font_name":null,"term":{"type":"perpetual"},"proof":"https://raw.githubusercontent.com/google/fonts/main/ofl/arimo/","checked":"2026-11-08"},"tab":"sans"},"archivo":{"id":"archivo","family":"Archivo","shelf":"compact-sans","slots":["text","display"],"lucky":true,"category":"sans","fallback":"sans","provider":"google-fonts (self-hosted copy)","variable":true,"files":[{"style":"normal","file":"archivo-latin-wght.woff2","weight":"100 900","unicodeRange":"U+0000-00FF, U+0131, U+0152-0153, U+02BB-02BC, U+02C6, U+02DA, U+02DC, U+0304, U+0308, U+0329, U+2000-206F, U+20AC, U+2122, U+2191, U+2193, U+2212, U+2215, U+FEFF, U+FFFD","bytes":90104},{"style":"italic","file":"archivo-latin-wght-italic.woff2","weight":"100 900","unicodeRange":"U+0000-00FF, U+0131, U+0152-0153, U+02BB-02BC, U+02C6, U+02DA, U+02DC, U+0304, U+0308, U+0329, U+2000-206F, U+20AC, U+2122, U+2191, U+2193, U+2212, U+2215, U+FEFF, U+FFFD","bytes":101676,"metrics":{"hhea":{"ascent":878,"descent":-210,"lineGap":0},"typo":{"ascent":878,"descent":-210,"lineGap":0},"win":{"ascent":1100,"descent":410},"capHeight":686,"xHeight":526,"xWidthAvg":453}}],"weights":{"kind":"variable","min":100,"max":900,"available":[400,500,600,700,800]},"italics":{"kind":"variable","min":100,"max":900},"axes":{"wght":[100,600,900],"wdth":[62,100,125]},"metrics":{"names":{"family":"Archivo SemiBold","fullName":"Archivo SemiBold","postscriptName":"Archivo-SemiBold"},"unitsPerEm":1000,"hhea":{"ascent":878,"descent":-210,"lineGap":0},"typo":{"ascent":878,"descent":-210,"lineGap":0},"win":{"ascent":1100,"descent":410},"useTypoMetrics":true,"metricTablesDisagree":false,"capHeight":686,"xHeight":526,"xWidthAvg":451,"zeroAdvance":575,"ratios":{"cap":0.686,"x":0.526,"xWidthAvg":0.451,"ascent":0.878,"descent":0.21,"lineGap":0},"axes":{"wght":[100,600,900],"wdth":[62,100,125]},"weightClass":600,"italic":false,"glyphCount":302},"licence":{"id":"OFL-1.1","licensor":"Omnibus-Type","licensee":"n/a (open)","uses":["web","desktop","app"],"domains":"any","cap":null,"self_host":"allowed","modify":{"subset":true,"convert":true,"metric_override_css":"allowed","rename_required":false},"reserved_font_name":null,"term":{"type":"perpetual"},"proof":"https://raw.githubusercontent.com/google/fonts/main/ofl/archivo/","checked":"2026-11-08"},"tab":"sans"},"schibsted-grotesk":{"id":"schibsted-grotesk","family":"Schibsted Grotesk","shelf":"compact-sans","slots":["text","display"],"lucky":true,"category":"sans","fallback":"sans","provider":"google-fonts (self-hosted copy)","variable":true,"files":[{"style":"normal","file":"schibsted-grotesk-latin-wght.woff2","weight":"400 900","unicodeRange":"U+0000-00FF, U+0131, U+0152-0153, U+02BB-02BC, U+02C6, U+02DA, U+02DC, U+0304, U+0308, U+0329, U+2000-206F, U+20AC, U+2122, U+2191, U+2193, U+2212, U+2215, U+FEFF, U+FFFD","bytes":46752},{"style":"italic","file":"schibsted-grotesk-latin-wght-italic.woff2","weight":"400 900","unicodeRange":"U+0000-00FF, U+0131, U+0152-0153, U+02BB-02BC, U+02C6, U+02DA, U+02DC, U+0304, U+0308, U+0329, U+2000-206F, U+20AC, U+2122, U+2191, U+2193, U+2212, U+2215, U+FEFF, U+FFFD","bytes":50300,"metrics":{"hhea":{"ascent":2000,"descent":-528,"lineGap":0},"typo":{"ascent":2000,"descent":-528,"lineGap":0},"win":{"ascent":2502,"descent":568},"capHeight":1440,"xHeight":1080,"xWidthAvg":927}}],"weights":{"kind":"variable","min":400,"max":900,"available":[400,500,600,700,800]},"italics":{"kind":"variable","min":400,"max":900},"axes":{"wght":[400,400,900]},"metrics":{"names":{"family":"Schibsted Grotesk","fullName":"Schibsted Grotesk Regular","postscriptName":"SchibstedGrotesk-Regular"},"unitsPerEm":2048,"hhea":{"ascent":2000,"descent":-528,"lineGap":0},"typo":{"ascent":2000,"descent":-528,"lineGap":0},"win":{"ascent":2502,"descent":568},"useTypoMetrics":true,"metricTablesDisagree":false,"capHeight":1440,"xHeight":1080,"xWidthAvg":950,"zeroAdvance":1252,"ratios":{"cap":0.7031,"x":0.5273,"xWidthAvg":0.4639,"ascent":0.9766,"descent":0.2578,"lineGap":0},"axes":{"wght":[400,400,900]},"weightClass":400,"italic":false,"glyphCount":287},"licence":{"id":"OFL-1.1","licensor":"Bakken & Bæck, Henrik Kongsvoll","licensee":"n/a (open)","uses":["web","desktop","app"],"domains":"any","cap":null,"self_host":"allowed","modify":{"subset":true,"convert":true,"metric_override_css":"allowed","rename_required":false},"reserved_font_name":null,"term":{"type":"perpetual"},"proof":"https://raw.githubusercontent.com/google/fonts/main/ofl/schibstedgrotesk/","checked":"2026-11-08"},"tab":"sans"},"instrument-sans":{"id":"instrument-sans","family":"Instrument Sans","shelf":"compact-sans","slots":["text","display"],"lucky":true,"category":"sans","fallback":"sans","provider":"google-fonts (self-hosted copy)","variable":true,"files":[{"style":"normal","file":"instrument-sans-latin-wght.woff2","weight":"400 700","unicodeRange":"U+0000-00FF, U+0131, U+0152-0153, U+02BB-02BC, U+02C6, U+02DA, U+02DC, U+0304, U+0308, U+0329, U+2000-206F, U+20AC, U+2122, U+2191, U+2193, U+2212, U+2215, U+FEFF, U+FFFD","bytes":57332},{"style":"italic","file":"instrument-sans-latin-wght-italic.woff2","weight":"400 700","unicodeRange":"U+0000-00FF, U+0131, U+0152-0153, U+02BB-02BC, U+02C6, U+02DA, U+02DC, U+0304, U+0308, U+0329, U+2000-206F, U+20AC, U+2122, U+2191, U+2193, U+2212, U+2215, U+FEFF, U+FFFD","bytes":61636,"metrics":{"hhea":{"ascent":970,"descent":-250,"lineGap":0},"typo":{"ascent":970,"descent":-250,"lineGap":0},"win":{"ascent":986,"descent":350},"capHeight":720,"xHeight":510,"xWidthAvg":454}}],"weights":{"kind":"variable","min":400,"max":700,"available":[400,500,600,700]},"italics":{"kind":"variable","min":400,"max":700},"axes":{"wdth":[75,100,100],"wght":[400,400,700]},"metrics":{"names":{"family":"Instrument Sans","fullName":"Instrument Sans Regular","postscriptName":"InstrumentSans-Regular"},"unitsPerEm":1000,"hhea":{"ascent":970,"descent":-250,"lineGap":0},"typo":{"ascent":970,"descent":-250,"lineGap":0},"win":{"ascent":986,"descent":350},"useTypoMetrics":true,"metricTablesDisagree":false,"capHeight":720,"xHeight":510,"xWidthAvg":454,"zeroAdvance":666,"ratios":{"cap":0.72,"x":0.51,"xWidthAvg":0.454,"ascent":0.97,"descent":0.25,"lineGap":0},"axes":{"wdth":[75,100,100],"wght":[400,400,700]},"weightClass":400,"italic":false,"glyphCount":244},"licence":{"id":"OFL-1.1","licensor":"Rodrigo Fuenzalida, Jordan Egstad","licensee":"n/a (open)","uses":["web","desktop","app"],"domains":"any","cap":null,"self_host":"allowed","modify":{"subset":true,"convert":true,"metric_override_css":"allowed","rename_required":false},"reserved_font_name":null,"term":{"type":"perpetual"},"proof":"https://raw.githubusercontent.com/google/fonts/main/ofl/instrumentsans/","checked":"2026-11-08"},"tab":"sans"},"geist":{"id":"geist","family":"Geist","shelf":"compact-sans","slots":["text","display"],"lucky":true,"category":"sans","fallback":"sans","provider":"google-fonts (self-hosted copy)","variable":true,"files":[{"style":"normal","file":"geist-latin-wght.woff2","weight":"100 900","unicodeRange":"U+0000-00FF, U+0131, U+0152-0153, U+02BB-02BC, U+02C6, U+02DA, U+02DC, U+0304, U+0308, U+0329, U+2000-206F, U+20AC, U+2122, U+2191, U+2193, U+2212, U+2215, U+FEFF, U+FFFD","bytes":29400},{"style":"italic","file":"geist-latin-wght-italic.woff2","weight":"100 900","unicodeRange":"U+0000-00FF, U+0131, U+0152-0153, U+02BB-02BC, U+02C6, U+02DA, U+02DC, U+0304, U+0308, U+0329, U+2000-206F, U+20AC, U+2122, U+2191, U+2193, U+2212, U+2215, U+FEFF, U+FFFD","bytes":31008,"metrics":{"hhea":{"ascent":1005,"descent":-295,"lineGap":0},"typo":{"ascent":1005,"descent":-295,"lineGap":0},"win":{"ascent":1088,"descent":262},"capHeight":710,"xHeight":530,"xWidthAvg":459}}],"weights":{"kind":"variable","min":100,"max":900,"available":[400,500,600,700,800]},"italics":{"kind":"variable","min":100,"max":900},"axes":{"wght":[100,400,900]},"metrics":{"names":{"family":"Geist","fullName":"Geist Regular","postscriptName":"Geist-Regular"},"unitsPerEm":1000,"hhea":{"ascent":1005,"descent":-295,"lineGap":0},"typo":{"ascent":1005,"descent":-295,"lineGap":0},"win":{"ascent":1088,"descent":262},"useTypoMetrics":true,"metricTablesDisagree":false,"capHeight":710,"xHeight":530,"xWidthAvg":467,"zeroAdvance":663,"ratios":{"cap":0.71,"x":0.53,"xWidthAvg":0.467,"ascent":1.005,"descent":0.295,"lineGap":0},"axes":{"wght":[100,400,900]},"weightClass":400,"italic":false,"glyphCount":288},"licence":{"id":"OFL-1.1","licensor":"Andrés Briganti, Mateo Zaragoza, Guillermo Rauch, Evil Rabbit, José Rago, Facundo Santana","licensee":"n/a (open)","uses":["web","desktop","app"],"domains":"any","cap":null,"self_host":"allowed","modify":{"subset":true,"convert":true,"metric_override_css":"allowed","rename_required":false},"reserved_font_name":null,"term":{"type":"perpetual"},"proof":"https://raw.githubusercontent.com/google/fonts/main/ofl/geist/","checked":"2026-11-08"},"tab":"sans"},"mona-sans":{"id":"mona-sans","family":"Mona Sans","shelf":"compact-sans","slots":["text","display"],"lucky":true,"category":"sans","fallback":"sans","provider":"google-fonts (self-hosted copy)","variable":true,"files":[{"style":"normal","file":"mona-sans-latin-wght.woff2","weight":"200 900","unicodeRange":"U+0000-00FF, U+0131, U+0152-0153, U+02BB-02BC, U+02C6, U+02DA, U+02DC, U+0304, U+0308, U+0329, U+2000-206F, U+20AC, U+2122, U+2191, U+2193, U+2212, U+2215, U+FEFF, U+FFFD","bytes":98124},{"style":"italic","file":"mona-sans-latin-wght-italic.woff2","weight":"200 900","unicodeRange":"U+0000-00FF, U+0131, U+0152-0153, U+02BB-02BC, U+02C6, U+02DA, U+02DC, U+0304, U+0308, U+0329, U+2000-206F, U+20AC, U+2122, U+2191, U+2193, U+2212, U+2215, U+FEFF, U+FFFD","bytes":104780,"metrics":{"hhea":{"ascent":1090,"descent":-320,"lineGap":0},"typo":{"ascent":1090,"descent":-320,"lineGap":0},"win":{"ascent":1090,"descent":320},"capHeight":729,"xHeight":517,"xWidthAvg":446}}],"weights":{"kind":"variable","min":200,"max":900,"available":[400,500,600,700,800]},"italics":{"kind":"variable","min":200,"max":900},"axes":{"wdth":[75,100,125],"wght":[200,200,900]},"metrics":{"names":{"family":"Mona Sans ExtraLight","fullName":"Mona Sans ExtraLight","postscriptName":"MonaSans-ExtraLight"},"unitsPerEm":1000,"hhea":{"ascent":1090,"descent":-320,"lineGap":0},"typo":{"ascent":1090,"descent":-320,"lineGap":0},"win":{"ascent":1090,"descent":320},"useTypoMetrics":true,"metricTablesDisagree":false,"capHeight":729,"xHeight":517,"xWidthAvg":453,"zeroAdvance":612,"ratios":{"cap":0.729,"x":0.517,"xWidthAvg":0.453,"ascent":1.09,"descent":0.32,"lineGap":0},"axes":{"wdth":[75,100,125],"wght":[200,200,900]},"weightClass":200,"italic":false,"glyphCount":276},"licence":{"id":"OFL-1.1","licensor":"Tobias Bjerrome Ahlin, GitHub, Degarism Studio, Sebastian Carewe","licensee":"n/a (open)","uses":["web","desktop","app"],"domains":"any","cap":null,"self_host":"allowed","modify":{"subset":true,"convert":true,"metric_override_css":"allowed","rename_required":true},"reserved_font_name":"Mona Sans","term":{"type":"perpetual"},"proof":"https://raw.githubusercontent.com/google/fonts/main/ofl/monasans/","checked":"2026-11-08"},"tab":"sans"},"public-sans":{"id":"public-sans","family":"Public Sans","shelf":"text","slots":["text","display"],"lucky":true,"category":"sans","fallback":"sans","provider":"google-fonts (self-hosted copy)","variable":true,"files":[{"style":"normal","file":"public-sans-latin-wght.woff2","weight":"100 900","unicodeRange":"U+0000-00FF, U+0131, U+0152-0153, U+02BB-02BC, U+02C6, U+02DA, U+02DC, U+0304, U+0308, U+0329, U+2000-206F, U+20AC, U+2122, U+2191, U+2193, U+2212, U+2215, U+FEFF, U+FFFD","bytes":26832},{"style":"italic","file":"public-sans-latin-wght-italic.woff2","weight":"100 900","unicodeRange":"U+0000-00FF, U+0131, U+0152-0153, U+02BB-02BC, U+02C6, U+02DA, U+02DC, U+0304, U+0308, U+0329, U+2000-206F, U+20AC, U+2122, U+2191, U+2193, U+2212, U+2215, U+FEFF, U+FFFD","bytes":28292,"metrics":{"hhea":{"ascent":1900,"descent":-450,"lineGap":0},"typo":{"ascent":1900,"descent":-450,"lineGap":0},"win":{"ascent":2315,"descent":495},"capHeight":1446,"xHeight":1034,"xWidthAvg":866}}],"weights":{"kind":"variable","min":100,"max":900,"available":[400,500,600,700,800]},"italics":{"kind":"variable","min":100,"max":900},"axes":{"wght":[100,100,900]},"metrics":{"names":{"family":"Public Sans Thin","fullName":"Public Sans Thin","postscriptName":"PublicSans-Thin"},"unitsPerEm":2000,"hhea":{"ascent":1900,"descent":-450,"lineGap":0},"typo":{"ascent":1900,"descent":-450,"lineGap":0},"win":{"ascent":2315,"descent":495},"useTypoMetrics":true,"metricTablesDisagree":false,"capHeight":1446,"xHeight":1034,"xWidthAvg":910,"zeroAdvance":1158,"ratios":{"cap":0.723,"x":0.517,"xWidthAvg":0.455,"ascent":0.95,"descent":0.225,"lineGap":0},"axes":{"wght":[100,100,900]},"weightClass":100,"italic":false,"glyphCount":278},"licence":{"id":"OFL-1.1","licensor":"USWDS, Dan Williams, Pablo Impallari, Rodrigo Fuenzalida","licensee":"n/a (open)","uses":["web","desktop","app"],"domains":"any","cap":null,"self_host":"allowed","modify":{"subset":true,"convert":true,"metric_override_css":"allowed","rename_required":false},"reserved_font_name":null,"term":{"type":"perpetual"},"proof":"https://raw.githubusercontent.com/google/fonts/main/ofl/publicsans/","checked":"2026-11-08"},"tab":"sans"},"roboto":{"id":"roboto","family":"Roboto","shelf":"text","slots":["text","display"],"lucky":false,"category":"sans","fallback":"sans","note":"CERN web face (home.cern)","provider":"google-fonts (self-hosted copy)","variable":true,"files":[{"style":"normal","file":"roboto-latin-wght.woff2","weight":"100 900","unicodeRange":"U+0000-00FF, U+0131, U+0152-0153, U+02BB-02BC, U+02C6, U+02DA, U+02DC, U+0304, U+0308, U+0329, U+2000-206F, U+20AC, U+2122, U+2191, U+2193, U+2212, U+2215, U+FEFF, U+FFFD","bytes":66544},{"style":"italic","file":"roboto-latin-wght-italic.woff2","weight":"100 900","unicodeRange":"U+0000-00FF, U+0131, U+0152-0153, U+02BB-02BC, U+02C6, U+02DA, U+02DC, U+0304, U+0308, U+0329, U+2000-206F, U+20AC, U+2122, U+2191, U+2193, U+2212, U+2215, U+FEFF, U+FFFD","bytes":75236,"metrics":{"hhea":{"ascent":1900,"descent":-500,"lineGap":0},"typo":{"ascent":1536,"descent":-512,"lineGap":102},"win":{"ascent":1946,"descent":512},"capHeight":1456,"xHeight":1082,"xWidthAvg":883}}],"weights":{"kind":"variable","min":100,"max":900,"available":[400,500,600,700,800]},"italics":{"kind":"variable","min":100,"max":900},"axes":{"wght":[100,400,900],"wdth":[75,100,100]},"metrics":{"names":{"family":"Roboto","fullName":"Roboto Regular","postscriptName":"Roboto-Regular"},"unitsPerEm":2048,"hhea":{"ascent":1900,"descent":-500,"lineGap":0},"typo":{"ascent":1536,"descent":-512,"lineGap":102},"win":{"ascent":1946,"descent":512},"useTypoMetrics":false,"metricTablesDisagree":true,"capHeight":1456,"xHeight":1082,"xWidthAvg":908,"zeroAdvance":1151,"ratios":{"cap":0.7109,"x":0.5283,"xWidthAvg":0.4434,"ascent":0.9277,"descent":0.2441,"lineGap":0},"axes":{"wght":[100,400,900],"wdth":[75,100,100]},"weightClass":400,"italic":false,"glyphCount":363},"licence":{"id":"OFL-1.1","licensor":"Christian Robertson, ParaType, Font Bureau","licensee":"n/a (open)","uses":["web","desktop","app"],"domains":"any","cap":null,"self_host":"allowed","modify":{"subset":true,"convert":true,"metric_override_css":"allowed","rename_required":false},"reserved_font_name":null,"term":{"type":"perpetual"},"proof":"https://raw.githubusercontent.com/google/fonts/main/ofl/roboto/","checked":"2026-11-10"},"tab":"sans"},"source-sans-3":{"id":"source-sans-3","family":"Source Sans 3","shelf":"text","slots":["text","display"],"lucky":true,"category":"sans","fallback":"sans","provider":"google-fonts (self-hosted copy)","variable":true,"files":[{"style":"normal","file":"source-sans-3-latin-wght.woff2","weight":"200 900","unicodeRange":"U+0000-00FF, U+0131, U+0152-0153, U+02BB-02BC, U+02C6, U+02DA, U+02DC, U+0304, U+0308, U+0329, U+2000-206F, U+20AC, U+2122, U+2191, U+2193, U+2212, U+2215, U+FEFF, U+FFFD","bytes":28872},{"style":"italic","file":"source-sans-3-latin-wght-italic.woff2","weight":"200 900","unicodeRange":"U+0000-00FF, U+0131, U+0152-0153, U+02BB-02BC, U+02C6, U+02DA, U+02DC, U+0304, U+0308, U+0329, U+2000-206F, U+20AC, U+2122, U+2191, U+2193, U+2212, U+2215, U+FEFF, U+FFFD","bytes":28460,"metrics":{"hhea":{"ascent":1024,"descent":-400,"lineGap":0},"typo":{"ascent":1024,"descent":-400,"lineGap":0},"win":{"ascent":934,"descent":288},"capHeight":660,"xHeight":478,"xWidthAvg":390}}],"weights":{"kind":"variable","min":200,"max":900,"available":[400,500,600,700,800]},"italics":{"kind":"variable","min":200,"max":900},"axes":{"wght":[200,200,900]},"metrics":{"names":{"family":"Source Sans 3 ExtraLight","fullName":"Source Sans 3","postscriptName":"SourceSans3-Roman"},"unitsPerEm":1000,"hhea":{"ascent":1024,"descent":-400,"lineGap":0},"typo":{"ascent":1024,"descent":-400,"lineGap":0},"win":{"ascent":934,"descent":288},"useTypoMetrics":true,"metricTablesDisagree":false,"capHeight":660,"xHeight":478,"xWidthAvg":397,"zeroAdvance":472,"ratios":{"cap":0.66,"x":0.478,"xWidthAvg":0.397,"ascent":1.024,"descent":0.4,"lineGap":0},"axes":{"wght":[200,200,900]},"weightClass":200,"italic":false,"glyphCount":324},"licence":{"id":"OFL-1.1","licensor":"Paul D. Hunt","licensee":"n/a (open)","uses":["web","desktop","app"],"domains":"any","cap":null,"self_host":"allowed","modify":{"subset":true,"convert":true,"metric_override_css":"allowed","rename_required":true},"reserved_font_name":"Source Sans 3","term":{"type":"perpetual"},"proof":"https://raw.githubusercontent.com/google/fonts/main/ofl/sourcesans3/","checked":"2026-11-08"},"tab":"sans"},"libre-franklin":{"id":"libre-franklin","family":"Libre Franklin","shelf":"text","slots":["text","display"],"lucky":true,"category":"sans","fallback":"sans","provider":"google-fonts (self-hosted copy)","variable":true,"files":[{"style":"normal","file":"libre-franklin-latin-wght.woff2","weight":"100 900","unicodeRange":"U+0000-00FF, U+0131, U+0152-0153, U+02BB-02BC, U+02C6, U+02DA, U+02DC, U+0304, U+0308, U+0329, U+2000-206F, U+20AC, U+2122, U+2191, U+2193, U+2212, U+2215, U+FEFF, U+FFFD","bytes":29292},{"style":"italic","file":"libre-franklin-latin-wght-italic.woff2","weight":"100 900","unicodeRange":"U+0000-00FF, U+0131, U+0152-0153, U+02BB-02BC, U+02C6, U+02DA, U+02DC, U+0304, U+0308, U+0329, U+2000-206F, U+20AC, U+2122, U+2191, U+2193, U+2212, U+2215, U+FEFF, U+FFFD","bytes":32856,"metrics":{"hhea":{"ascent":966,"descent":-246,"lineGap":0},"typo":{"ascent":966,"descent":-246,"lineGap":0},"win":{"ascent":1177,"descent":246},"capHeight":742,"xHeight":530,"xWidthAvg":453}}],"weights":{"kind":"variable","min":100,"max":900,"available":[400,500,600,700,800]},"italics":{"kind":"variable","min":100,"max":900},"axes":{"wght":[100,100,900]},"metrics":{"names":{"family":"Libre Franklin Thin","fullName":"Libre Franklin Thin","postscriptName":"LibreFranklin-Thin"},"unitsPerEm":1000,"hhea":{"ascent":966,"descent":-246,"lineGap":0},"typo":{"ascent":966,"descent":-246,"lineGap":0},"win":{"ascent":1177,"descent":246},"useTypoMetrics":true,"metricTablesDisagree":false,"capHeight":742,"xHeight":530,"xWidthAvg":453,"zeroAdvance":675,"ratios":{"cap":0.742,"x":0.53,"xWidthAvg":0.453,"ascent":0.966,"descent":0.246,"lineGap":0},"axes":{"wght":[100,100,900]},"weightClass":100,"italic":false,"glyphCount":262},"licence":{"id":"OFL-1.1","licensor":"Impallari Type","licensee":"n/a (open)","uses":["web","desktop","app"],"domains":"any","cap":null,"self_host":"allowed","modify":{"subset":true,"convert":true,"metric_override_css":"allowed","rename_required":false},"reserved_font_name":null,"term":{"type":"perpetual"},"proof":"https://raw.githubusercontent.com/google/fonts/main/ofl/librefranklin/","checked":"2026-11-08"},"tab":"sans"},"manrope":{"id":"manrope","family":"Manrope","shelf":"text","slots":["text","display"],"lucky":true,"category":"sans","fallback":"sans","provider":"google-fonts (self-hosted copy)","variable":true,"files":[{"style":"normal","file":"manrope-latin-wght.woff2","weight":"200 800","unicodeRange":"U+0000-00FF, U+0131, U+0152-0153, U+02BB-02BC, U+02C6, U+02DA, U+02DC, U+0304, U+0308, U+0329, U+2000-206F, U+20AC, U+2122, U+2191, U+2193, U+2212, U+2215, U+FEFF, U+FFFD","bytes":24532}],"weights":{"kind":"variable","min":200,"max":800,"available":[400,500,600,700,800]},"italics":{"kind":"none","available":[]},"axes":{"wght":[200,200,800]},"metrics":{"names":{"family":"Manrope ExtraLight","fullName":"Manrope ExtraLight","postscriptName":"Manrope-ExtraLight"},"unitsPerEm":2000,"hhea":{"ascent":2132,"descent":-600,"lineGap":0},"typo":{"ascent":2132,"descent":-600,"lineGap":0},"win":{"ascent":2132,"descent":600},"useTypoMetrics":true,"metricTablesDisagree":false,"capHeight":1440,"xHeight":1080,"xWidthAvg":885,"zeroAdvance":1156,"ratios":{"cap":0.72,"x":0.54,"xWidthAvg":0.4425,"ascent":1.066,"descent":0.3,"lineGap":0},"axes":{"wght":[200,200,800]},"weightClass":200,"italic":false,"glyphCount":282},"licence":{"id":"OFL-1.1","licensor":"Mikhail Sharanda","licensee":"n/a (open)","uses":["web","desktop","app"],"domains":"any","cap":null,"self_host":"allowed","modify":{"subset":true,"convert":true,"metric_override_css":"allowed","rename_required":false},"reserved_font_name":null,"term":{"type":"perpetual"},"proof":"https://raw.githubusercontent.com/google/fonts/main/ofl/manrope/","checked":"2026-11-08"},"tab":"sans"},"atkinson-hyperlegible-next":{"id":"atkinson-hyperlegible-next","family":"Atkinson Hyperlegible Next","shelf":"text","slots":["text","display"],"lucky":true,"category":"sans","fallback":"sans","provider":"google-fonts (self-hosted copy)","variable":true,"files":[{"style":"normal","file":"atkinson-hyperlegible-next-latin-wght.woff2","weight":"200 800","unicodeRange":"U+0000-00FF, U+0131, U+0152-0153, U+02BB-02BC, U+02C6, U+02DA, U+02DC, U+0304, U+0308, U+0329, U+2000-206F, U+20AC, U+2122, U+2191, U+2193, U+2212, U+2215, U+FEFF, U+FFFD","bytes":33996},{"style":"italic","file":"atkinson-hyperlegible-next-latin-wght-italic.woff2","weight":"200 800","unicodeRange":"U+0000-00FF, U+0131, U+0152-0153, U+02BB-02BC, U+02C6, U+02DA, U+02DC, U+0304, U+0308, U+0329, U+2000-206F, U+20AC, U+2122, U+2191, U+2193, U+2212, U+2215, U+FEFF, U+FFFD","bytes":37644,"metrics":{"hhea":{"ascent":984,"descent":-316,"lineGap":0},"typo":{"ascent":984,"descent":-316,"lineGap":0},"win":{"ascent":996,"descent":411},"capHeight":668,"xHeight":496,"xWidthAvg":442}}],"weights":{"kind":"variable","min":200,"max":800,"available":[400,500,600,700,800]},"italics":{"kind":"variable","min":200,"max":800},"axes":{"wght":[200,400,800]},"metrics":{"names":{"family":"Atkinson Hyperlegible Next","fullName":"Atkinson Hyperlegible Next Regular","postscriptName":"AtkinsonHyperlegibleNext-Regular"},"unitsPerEm":1000,"hhea":{"ascent":984,"descent":-316,"lineGap":0},"typo":{"ascent":984,"descent":-316,"lineGap":0},"win":{"ascent":996,"descent":411},"useTypoMetrics":true,"metricTablesDisagree":false,"capHeight":668,"xHeight":496,"xWidthAvg":442,"zeroAdvance":648,"ratios":{"cap":0.668,"x":0.496,"xWidthAvg":0.442,"ascent":0.984,"descent":0.316,"lineGap":0},"axes":{"wght":[200,400,800]},"weightClass":400,"italic":false,"glyphCount":247},"licence":{"id":"OFL-1.1","licensor":"Braille Institute, Applied Design Works, Elliott Scott, Megan Eiswerth, Letters From Sweden","licensee":"n/a (open)","uses":["web","desktop","app"],"domains":"any","cap":null,"self_host":"allowed","modify":{"subset":true,"convert":true,"metric_override_css":"allowed","rename_required":false},"reserved_font_name":null,"term":{"type":"perpetual"},"proof":"https://raw.githubusercontent.com/google/fonts/main/ofl/atkinsonhyperlegiblenext/","checked":"2026-11-08"},"tab":"sans"},"source-serif-4":{"id":"source-serif-4","family":"Source Serif 4","shelf":"text","slots":["text","display"],"lucky":true,"category":"serif","fallback":"serif","provider":"google-fonts (self-hosted copy)","variable":true,"files":[{"style":"normal","file":"source-serif-4-latin-wght.woff2","weight":"200 900","unicodeRange":"U+0000-00FF, U+0131, U+0152-0153, U+02BB-02BC, U+02C6, U+02DA, U+02DC, U+0304, U+0308, U+0329, U+2000-206F, U+20AC, U+2122, U+2191, U+2193, U+2212, U+2215, U+FEFF, U+FFFD","bytes":122360},{"style":"italic","file":"source-serif-4-latin-wght-italic.woff2","weight":"200 900","unicodeRange":"U+0000-00FF, U+0131, U+0152-0153, U+02BB-02BC, U+02C6, U+02DA, U+02DC, U+0304, U+0308, U+0329, U+2000-206F, U+20AC, U+2122, U+2191, U+2193, U+2212, U+2215, U+FEFF, U+FFFD","bytes":130188,"metrics":{"hhea":{"ascent":1036,"descent":-335,"lineGap":0},"typo":{"ascent":1036,"descent":-335,"lineGap":0},"win":{"ascent":1009,"descent":324},"capHeight":670,"xHeight":475,"xWidthAvg":412}}],"weights":{"kind":"variable","min":200,"max":900,"available":[400,500,600,700,800]},"italics":{"kind":"variable","min":200,"max":900},"axes":{"wght":[200,400,900],"opsz":[8,20,60]},"metrics":{"names":{"family":"Source Serif 4","fullName":"Source Serif 4 Regular","postscriptName":"SourceSerif4Roman-Regular"},"unitsPerEm":1000,"hhea":{"ascent":1036,"descent":-335,"lineGap":0},"typo":{"ascent":1036,"descent":-335,"lineGap":0},"win":{"ascent":1009,"descent":324},"useTypoMetrics":true,"metricTablesDisagree":false,"capHeight":670,"xHeight":475,"xWidthAvg":447,"zeroAdvance":500,"ratios":{"cap":0.67,"x":0.475,"xWidthAvg":0.447,"ascent":1.036,"descent":0.335,"lineGap":0},"axes":{"wght":[200,400,900],"opsz":[8,20,60]},"weightClass":400,"italic":false,"glyphCount":331},"licence":{"id":"OFL-1.1","licensor":"Frank Grießhammer","licensee":"n/a (open)","uses":["web","desktop","app"],"domains":"any","cap":null,"self_host":"allowed","modify":{"subset":true,"convert":true,"metric_override_css":"allowed","rename_required":false},"reserved_font_name":null,"term":{"type":"perpetual"},"proof":"https://raw.githubusercontent.com/google/fonts/main/ofl/sourceserif4/","checked":"2026-11-08"},"tab":"serif"},"eb-garamond":{"id":"eb-garamond","family":"EB Garamond","shelf":"display-classic","slots":["display"],"lucky":true,"category":"serif","fallback":"serif","provider":"google-fonts (self-hosted copy)","variable":true,"files":[{"style":"normal","file":"eb-garamond-latin-wght.woff2","weight":"400 800","unicodeRange":"U+0000-00FF, U+0131, U+0152-0153, U+02BB-02BC, U+02C6, U+02DA, U+02DC, U+0304, U+0308, U+0329, U+2000-206F, U+20AC, U+2122, U+2191, U+2193, U+2212, U+2215, U+FEFF, U+FFFD","bytes":44336},{"style":"italic","file":"eb-garamond-latin-wght-italic.woff2","weight":"400 800","unicodeRange":"U+0000-00FF, U+0131, U+0152-0153, U+02BB-02BC, U+02C6, U+02DA, U+02DC, U+0304, U+0308, U+0329, U+2000-206F, U+20AC, U+2122, U+2191, U+2193, U+2212, U+2215, U+FEFF, U+FFFD","bytes":47940,"metrics":{"hhea":{"ascent":1007,"descent":-298,"lineGap":0},"typo":{"ascent":1007,"descent":-298,"lineGap":0},"win":{"ascent":1047,"descent":390},"capHeight":650,"xHeight":400,"xWidthAvg":366}}],"weights":{"kind":"variable","min":400,"max":800,"available":[400,500,600,700,800]},"italics":{"kind":"variable","min":400,"max":800},"axes":{"wght":[400,400,800]},"metrics":{"names":{"family":"EB Garamond","fullName":"EB Garamond Regular","postscriptName":"EBGaramond-Regular"},"unitsPerEm":1000,"hhea":{"ascent":1007,"descent":-298,"lineGap":0},"typo":{"ascent":1007,"descent":-298,"lineGap":0},"win":{"ascent":1047,"descent":390},"useTypoMetrics":true,"metricTablesDisagree":false,"capHeight":650,"xHeight":400,"xWidthAvg":378,"zeroAdvance":480,"ratios":{"cap":0.65,"x":0.4,"xWidthAvg":0.378,"ascent":1.007,"descent":0.298,"lineGap":0},"axes":{"wght":[400,400,800]},"weightClass":400,"italic":false,"glyphCount":336},"licence":{"id":"OFL-1.1","licensor":"Georg Duffner, Octavio Pardo","licensee":"n/a (open)","uses":["web","desktop","app"],"domains":"any","cap":null,"self_host":"allowed","modify":{"subset":true,"convert":true,"metric_override_css":"allowed","rename_required":false},"reserved_font_name":null,"term":{"type":"perpetual"},"proof":"https://raw.githubusercontent.com/google/fonts/main/ofl/ebgaramond/","checked":"2026-11-08"},"tab":"serif"},"cormorant-garamond":{"id":"cormorant-garamond","family":"Cormorant Garamond","shelf":"display-classic","slots":["display"],"lucky":true,"category":"serif","fallback":"serif","provider":"google-fonts (self-hosted copy)","variable":true,"files":[{"style":"normal","file":"cormorant-garamond-latin-wght.woff2","weight":"300 700","unicodeRange":"U+0000-00FF, U+0131, U+0152-0153, U+02BB-02BC, U+02C6, U+02DA, U+02DC, U+0304, U+0308, U+0329, U+2000-206F, U+20AC, U+2122, U+2191, U+2193, U+2212, U+2215, U+FEFF, U+FFFD","bytes":37640},{"style":"italic","file":"cormorant-garamond-latin-wght-italic.woff2","weight":"300 700","unicodeRange":"U+0000-00FF, U+0131, U+0152-0153, U+02BB-02BC, U+02C6, U+02DA, U+02DC, U+0304, U+0308, U+0329, U+2000-206F, U+20AC, U+2122, U+2191, U+2193, U+2212, U+2215, U+FEFF, U+FFFD","bytes":39260,"metrics":{"hhea":{"ascent":924,"descent":-287,"lineGap":0},"typo":{"ascent":924,"descent":-287,"lineGap":0},"win":{"ascent":1097,"descent":283},"capHeight":625,"xHeight":386,"xWidthAvg":351}}],"weights":{"kind":"variable","min":300,"max":700,"available":[400,500,600,700]},"italics":{"kind":"variable","min":300,"max":700},"axes":{"wght":[300,300,700]},"metrics":{"names":{"family":"Cormorant Garamond Light","fullName":"Cormorant Garamond Light","postscriptName":"CormorantGaramond-Light"},"unitsPerEm":1000,"hhea":{"ascent":924,"descent":-287,"lineGap":0},"typo":{"ascent":924,"descent":-287,"lineGap":0},"win":{"ascent":1097,"descent":283},"useTypoMetrics":true,"metricTablesDisagree":false,"capHeight":625,"xHeight":386,"xWidthAvg":388,"zeroAdvance":477,"ratios":{"cap":0.625,"x":0.386,"xWidthAvg":0.388,"ascent":0.924,"descent":0.287,"lineGap":0},"axes":{"wght":[300,300,700]},"weightClass":300,"italic":false,"glyphCount":373},"licence":{"id":"OFL-1.1","licensor":"Christian Thalmann","licensee":"n/a (open)","uses":["web","desktop","app"],"domains":"any","cap":null,"self_host":"allowed","modify":{"subset":true,"convert":true,"metric_override_css":"allowed","rename_required":false},"reserved_font_name":null,"term":{"type":"perpetual"},"proof":"https://raw.githubusercontent.com/google/fonts/main/ofl/cormorantgaramond/","checked":"2026-11-08"},"tab":"serif"},"libre-baskerville":{"id":"libre-baskerville","family":"Libre Baskerville","shelf":"display-classic","slots":["display"],"lucky":true,"category":"serif","fallback":"serif","provider":"google-fonts (self-hosted copy)","variable":true,"files":[{"style":"normal","file":"libre-baskerville-latin-wght.woff2","weight":"400 700","unicodeRange":"U+0000-00FF, U+0131, U+0152-0153, U+02BB-02BC, U+02C6, U+02DA, U+02DC, U+0304, U+0308, U+0329, U+2000-206F, U+20AC, U+2122, U+2191, U+2193, U+2212, U+2215, U+FEFF, U+FFFD","bytes":33872},{"style":"italic","file":"libre-baskerville-latin-wght-italic.woff2","weight":"400 700","unicodeRange":"U+0000-00FF, U+0131, U+0152-0153, U+02BB-02BC, U+02C6, U+02DA, U+02DC, U+0304, U+0308, U+0329, U+2000-206F, U+20AC, U+2122, U+2191, U+2193, U+2212, U+2215, U+FEFF, U+FFFD","bytes":31244,"metrics":{"hhea":{"ascent":970,"descent":-270,"lineGap":0},"typo":{"ascent":970,"descent":-270,"lineGap":0},"win":{"ascent":1182,"descent":270},"capHeight":770,"xHeight":530,"xWidthAvg":457}}],"weights":{"kind":"variable","min":400,"max":700,"available":[400,500,600,700]},"italics":{"kind":"variable","min":400,"max":700},"axes":{"wght":[400,400,700]},"metrics":{"names":{"family":"Libre Baskerville","fullName":"Libre Baskerville Regular","postscriptName":"LibreBaskerville-Regular"},"unitsPerEm":1000,"hhea":{"ascent":970,"descent":-270,"lineGap":0},"typo":{"ascent":970,"descent":-270,"lineGap":0},"win":{"ascent":1182,"descent":270},"useTypoMetrics":true,"metricTablesDisagree":false,"capHeight":770,"xHeight":530,"xWidthAvg":513,"zeroAdvance":714,"ratios":{"cap":0.77,"x":0.53,"xWidthAvg":0.513,"ascent":0.97,"descent":0.27,"lineGap":0},"axes":{"wght":[400,400,700]},"weightClass":400,"italic":false,"glyphCount":270},"licence":{"id":"OFL-1.1","licensor":"Impallari Type","licensee":"n/a (open)","uses":["web","desktop","app"],"domains":"any","cap":null,"self_host":"allowed","modify":{"subset":true,"convert":true,"metric_override_css":"allowed","rename_required":true},"reserved_font_name":"Libre Baskerville","term":{"type":"perpetual"},"proof":"https://raw.githubusercontent.com/google/fonts/main/ofl/librebaskerville/","checked":"2026-11-08"},"tab":"serif"},"jost":{"id":"jost","family":"Jost","shelf":"display-classic","slots":["display"],"lucky":true,"category":"sans","fallback":"sans","provider":"google-fonts (self-hosted copy)","variable":true,"files":[{"style":"normal","file":"jost-latin-wght.woff2","weight":"100 900","unicodeRange":"U+0000-00FF, U+0131, U+0152-0153, U+02BB-02BC, U+02C6, U+02DA, U+02DC, U+0304, U+0308, U+0329, U+2000-206F, U+20AC, U+2122, U+2191, U+2193, U+2212, U+2215, U+FEFF, U+FFFD","bytes":26576},{"style":"italic","file":"jost-latin-wght-italic.woff2","weight":"100 900","unicodeRange":"U+0000-00FF, U+0131, U+0152-0153, U+02BB-02BC, U+02C6, U+02DA, U+02DC, U+0304, U+0308, U+0329, U+2000-206F, U+20AC, U+2122, U+2191, U+2193, U+2212, U+2215, U+FEFF, U+FFFD","bytes":30700,"metrics":{"hhea":{"ascent":1070,"descent":-375,"lineGap":0},"typo":{"ascent":1070,"descent":-375,"lineGap":0},"win":{"ascent":1070,"descent":375},"capHeight":700,"xHeight":460,"xWidthAvg":419}}],"weights":{"kind":"variable","min":100,"max":900,"available":[400,500,600,700,800]},"italics":{"kind":"variable","min":100,"max":900},"axes":{"wght":[100,400,900]},"metrics":{"names":{"family":"Jost","fullName":"Jost Regular","postscriptName":"Jost-Regular"},"unitsPerEm":1000,"hhea":{"ascent":1070,"descent":-375,"lineGap":0},"typo":{"ascent":1070,"descent":-375,"lineGap":0},"win":{"ascent":1070,"descent":375},"useTypoMetrics":true,"metricTablesDisagree":false,"capHeight":700,"xHeight":460,"xWidthAvg":424,"zeroAdvance":600,"ratios":{"cap":0.7,"x":0.46,"xWidthAvg":0.424,"ascent":1.07,"descent":0.375,"lineGap":0},"axes":{"wght":[100,400,900]},"weightClass":400,"italic":false,"glyphCount":232},"licence":{"id":"OFL-1.1","licensor":"Owen Earl","licensee":"n/a (open)","uses":["web","desktop","app"],"domains":"any","cap":null,"self_host":"allowed","modify":{"subset":true,"convert":true,"metric_override_css":"allowed","rename_required":false},"reserved_font_name":null,"term":{"type":"perpetual"},"proof":"https://raw.githubusercontent.com/google/fonts/main/ofl/jost/","checked":"2026-11-08"},"tab":"sans"},"newsreader":{"id":"newsreader","family":"Newsreader","shelf":"display-classic","slots":["display"],"lucky":true,"category":"serif","fallback":"serif","provider":"google-fonts (self-hosted copy)","variable":true,"files":[{"style":"normal","file":"newsreader-latin-wght.woff2","weight":"200 800","unicodeRange":"U+0000-00FF, U+0131, U+0152-0153, U+02BB-02BC, U+02C6, U+02DA, U+02DC, U+0304, U+0308, U+0329, U+2000-206F, U+20AC, U+2122, U+2191, U+2193, U+2212, U+2215, U+FEFF, U+FFFD","bytes":132000},{"style":"italic","file":"newsreader-latin-wght-italic.woff2","weight":"200 800","unicodeRange":"U+0000-00FF, U+0131, U+0152-0153, U+02BB-02BC, U+02C6, U+02DA, U+02DC, U+0304, U+0308, U+0329, U+2000-206F, U+20AC, U+2122, U+2191, U+2193, U+2212, U+2215, U+FEFF, U+FFFD","bytes":146872,"metrics":{"hhea":{"ascent":1470,"descent":-530,"lineGap":0},"typo":{"ascent":1470,"descent":-530,"lineGap":0},"win":{"ascent":2326,"descent":531},"capHeight":1340,"xHeight":852,"xWidthAvg":740}}],"weights":{"kind":"variable","min":200,"max":800,"available":[400,500,600,700,800]},"italics":{"kind":"variable","min":200,"max":800},"axes":{"wght":[200,400,800],"opsz":[6,18,72]},"metrics":{"names":{"family":"Newsreader 16pt","fullName":"Newsreader 16pt Regular","postscriptName":"Newsreader16pt-Regular"},"unitsPerEm":2000,"hhea":{"ascent":1470,"descent":-530,"lineGap":0},"typo":{"ascent":1470,"descent":-530,"lineGap":0},"win":{"ascent":2326,"descent":531},"useTypoMetrics":true,"metricTablesDisagree":false,"capHeight":1340,"xHeight":852,"xWidthAvg":805,"zeroAdvance":1100,"ratios":{"cap":0.67,"x":0.426,"xWidthAvg":0.4025,"ascent":0.735,"descent":0.265,"lineGap":0},"axes":{"wght":[200,400,800],"opsz":[6,18,72]},"weightClass":400,"italic":false,"glyphCount":262},"licence":{"id":"OFL-1.1","licensor":"Production Type","licensee":"n/a (open)","uses":["web","desktop","app"],"domains":"any","cap":null,"self_host":"allowed","modify":{"subset":true,"convert":true,"metric_override_css":"allowed","rename_required":false},"reserved_font_name":null,"term":{"type":"perpetual"},"proof":"https://raw.githubusercontent.com/google/fonts/main/ofl/newsreader/","checked":"2026-11-08"},"tab":"serif"},"fraunces":{"id":"fraunces","family":"Fraunces","shelf":"display-trendy","slots":["display"],"lucky":true,"category":"serif","fallback":"serif","provider":"google-fonts (self-hosted copy)","variable":true,"files":[{"style":"normal","file":"fraunces-latin-wght.woff2","weight":"100 900","unicodeRange":"U+0000-00FF, U+0131, U+0152-0153, U+02BB-02BC, U+02C6, U+02DA, U+02DC, U+0304, U+0308, U+0329, U+2000-206F, U+20AC, U+2122, U+2191, U+2193, U+2212, U+2215, U+FEFF, U+FFFD","bytes":67304},{"style":"italic","file":"fraunces-latin-wght-italic.woff2","weight":"100 900","unicodeRange":"U+0000-00FF, U+0131, U+0152-0153, U+02BB-02BC, U+02C6, U+02DA, U+02DC, U+0304, U+0308, U+0329, U+2000-206F, U+20AC, U+2122, U+2191, U+2193, U+2212, U+2215, U+FEFF, U+FFFD","bytes":81520,"metrics":{"hhea":{"ascent":1956,"descent":-510,"lineGap":0},"typo":{"ascent":1956,"descent":-510,"lineGap":0},"win":{"ascent":2340,"descent":609},"capHeight":1400,"xHeight":940,"xWidthAvg":1012}}],"weights":{"kind":"variable","min":100,"max":900,"available":[400,500,600,700,800]},"italics":{"kind":"variable","min":100,"max":900},"axes":{"opsz":[9,9,144],"wght":[100,900,900]},"metrics":{"names":{"family":"Fraunces","fullName":"Fraunces Regular","postscriptName":"Fraunces-Regular"},"unitsPerEm":2000,"hhea":{"ascent":1956,"descent":-510,"lineGap":0},"typo":{"ascent":1956,"descent":-510,"lineGap":0},"win":{"ascent":2340,"descent":609},"useTypoMetrics":true,"metricTablesDisagree":false,"capHeight":1400,"xHeight":964,"xWidthAvg":1024,"zeroAdvance":1461,"ratios":{"cap":0.7,"x":0.482,"xWidthAvg":0.512,"ascent":0.978,"descent":0.255,"lineGap":0},"axes":{"opsz":[9,9,144],"wght":[100,900,900]},"weightClass":900,"italic":false,"glyphCount":245},"licence":{"id":"OFL-1.1","licensor":"Undercase Type, Phaedra Charles, Flavia Zimbardi","licensee":"n/a (open)","uses":["web","desktop","app"],"domains":"any","cap":null,"self_host":"allowed","modify":{"subset":true,"convert":true,"metric_override_css":"allowed","rename_required":false},"reserved_font_name":null,"term":{"type":"perpetual"},"proof":"https://raw.githubusercontent.com/google/fonts/main/ofl/fraunces/","checked":"2026-11-08"},"tab":"serif"},"bricolage-grotesque":{"id":"bricolage-grotesque","family":"Bricolage Grotesque","shelf":"display-trendy","slots":["display"],"lucky":true,"category":"sans","fallback":"sans","provider":"google-fonts (self-hosted copy)","variable":true,"files":[{"style":"normal","file":"bricolage-grotesque-latin-wght.woff2","weight":"200 800","unicodeRange":"U+0000-00FF, U+0131, U+0152-0153, U+02BB-02BC, U+02C6, U+02DA, U+02DC, U+0304, U+0308, U+0329, U+2000-206F, U+20AC, U+2122, U+2191, U+2193, U+2212, U+2215, U+FEFF, U+FFFD","bytes":131548}],"weights":{"kind":"variable","min":200,"max":800,"available":[400,500,600,700,800]},"italics":{"kind":"none","available":[]},"axes":{"opsz":[12,96,96],"wght":[200,800,800],"wdth":[75,100,100]},"metrics":{"names":{"family":"Bricolage Grotesque 96pt ExtraBold","fullName":"Bricolage Grotesque 96pt ExtraBold","postscriptName":"BricolageGrotesque-96ptExtraBold"},"unitsPerEm":1000,"hhea":{"ascent":930,"descent":-270,"lineGap":0},"typo":{"ascent":930,"descent":-270,"lineGap":0},"win":{"ascent":1160,"descent":400},"useTypoMetrics":true,"metricTablesDisagree":false,"capHeight":660,"xHeight":528,"xWidthAvg":446,"zeroAdvance":594,"ratios":{"cap":0.66,"x":0.528,"xWidthAvg":0.446,"ascent":0.93,"descent":0.27,"lineGap":0},"axes":{"opsz":[12,96,96],"wght":[200,800,800],"wdth":[75,100,100]},"weightClass":800,"italic":false,"glyphCount":268},"licence":{"id":"OFL-1.1","licensor":"Mathieu Triay","licensee":"n/a (open)","uses":["web","desktop","app"],"domains":"any","cap":null,"self_host":"allowed","modify":{"subset":true,"convert":true,"metric_override_css":"allowed","rename_required":false},"reserved_font_name":null,"term":{"type":"perpetual"},"proof":"https://raw.githubusercontent.com/google/fonts/main/ofl/bricolagegrotesque/","checked":"2026-11-08"},"tab":"sans"},"syne":{"id":"syne","family":"Syne","shelf":"display-trendy","slots":["display"],"lucky":true,"category":"sans","fallback":"sans","provider":"google-fonts (self-hosted copy)","variable":true,"files":[{"style":"normal","file":"syne-latin-wght.woff2","weight":"400 800","unicodeRange":"U+0000-00FF, U+0131, U+0152-0153, U+02BB-02BC, U+02C6, U+02DA, U+02DC, U+0304, U+0308, U+0329, U+2000-206F, U+20AC, U+2122, U+2191, U+2193, U+2212, U+2215, U+FEFF, U+FFFD","bytes":34608}],"weights":{"kind":"variable","min":400,"max":800,"available":[400,500,600,700,800]},"italics":{"kind":"none","available":[]},"axes":{"wght":[400,400,800]},"metrics":{"names":{"family":"Syne","fullName":"Syne Regular","postscriptName":"Syne-Regular"},"unitsPerEm":1000,"hhea":{"ascent":925,"descent":-275,"lineGap":0},"typo":{"ascent":925,"descent":-275,"lineGap":0},"win":{"ascent":955,"descent":495},"useTypoMetrics":true,"metricTablesDisagree":false,"capHeight":650,"xHeight":500,"xWidthAvg":438,"zeroAdvance":588,"ratios":{"cap":0.65,"x":0.5,"xWidthAvg":0.438,"ascent":0.925,"descent":0.275,"lineGap":0},"axes":{"wght":[400,400,800]},"weightClass":400,"italic":false,"glyphCount":298},"licence":{"id":"OFL-1.1","licensor":"Bonjour Monde, Lucas Descroix, George Triantafyllakos","licensee":"n/a (open)","uses":["web","desktop","app"],"domains":"any","cap":null,"self_host":"allowed","modify":{"subset":true,"convert":true,"metric_override_css":"allowed","rename_required":false},"reserved_font_name":null,"term":{"type":"perpetual"},"proof":"https://raw.githubusercontent.com/google/fonts/main/ofl/syne/","checked":"2026-11-08"},"tab":"decorative"},"unbounded":{"id":"unbounded","family":"Unbounded","shelf":"display-trendy","slots":["display"],"lucky":true,"category":"sans","fallback":"sans","provider":"google-fonts (self-hosted copy)","variable":true,"files":[{"style":"normal","file":"unbounded-latin-wght.woff2","weight":"200 900","unicodeRange":"U+0000-00FF, U+0131, U+0152-0153, U+02BB-02BC, U+02C6, U+02DA, U+02DC, U+0304, U+0308, U+0329, U+2000-206F, U+20AC, U+2122, U+2191, U+2193, U+2212, U+2215, U+FEFF, U+FFFD","bytes":50904}],"weights":{"kind":"variable","min":200,"max":900,"available":[400,500,600,700,800]},"italics":{"kind":"none","available":[]},"axes":{"wght":[200,400,900]},"metrics":{"names":{"family":"Unbounded","fullName":"Unbounded Regular","postscriptName":"Unbounded-Regular"},"unitsPerEm":1000,"hhea":{"ascent":995,"descent":-245,"lineGap":0},"typo":{"ascent":995,"descent":-245,"lineGap":0},"win":{"ascent":1262,"descent":286},"useTypoMetrics":true,"metricTablesDisagree":false,"capHeight":750,"xHeight":566,"xWidthAvg":599,"zeroAdvance":893,"ratios":{"cap":0.75,"x":0.566,"xWidthAvg":0.599,"ascent":0.995,"descent":0.245,"lineGap":0},"axes":{"wght":[200,400,900]},"weightClass":400,"italic":false,"glyphCount":297},"licence":{"id":"OFL-1.1","licensor":"NaN","licensee":"n/a (open)","uses":["web","desktop","app"],"domains":"any","cap":null,"self_host":"allowed","modify":{"subset":true,"convert":true,"metric_override_css":"allowed","rename_required":false},"reserved_font_name":null,"term":{"type":"perpetual"},"proof":"https://raw.githubusercontent.com/google/fonts/main/ofl/unbounded/","checked":"2026-11-08"},"tab":"decorative"},"space-grotesk":{"id":"space-grotesk","family":"Space Grotesk","shelf":"display-trendy","slots":["display"],"lucky":true,"category":"sans","fallback":"sans","provider":"google-fonts (self-hosted copy)","variable":true,"files":[{"style":"normal","file":"space-grotesk-latin-wght.woff2","weight":"300 700","unicodeRange":"U+0000-00FF, U+0131, U+0152-0153, U+02BB-02BC, U+02C6, U+02DA, U+02DC, U+0304, U+0308, U+0329, U+2000-206F, U+20AC, U+2122, U+2191, U+2193, U+2212, U+2215, U+FEFF, U+FFFD","bytes":22288}],"weights":{"kind":"variable","min":300,"max":700,"available":[400,500,600,700]},"italics":{"kind":"none","available":[]},"axes":{"wght":[300,300,700]},"metrics":{"names":{"family":"Space Grotesk Light","fullName":"Space Grotesk Light","postscriptName":"SpaceGrotesk-Light"},"unitsPerEm":1000,"hhea":{"ascent":984,"descent":-292,"lineGap":0},"typo":{"ascent":984,"descent":-292,"lineGap":0},"win":{"ascent":1150,"descent":292},"useTypoMetrics":true,"metricTablesDisagree":false,"capHeight":700,"xHeight":486,"xWidthAvg":491,"zeroAdvance":638,"ratios":{"cap":0.7,"x":0.486,"xWidthAvg":0.491,"ascent":0.984,"descent":0.292,"lineGap":0},"axes":{"wght":[300,300,700]},"weightClass":300,"italic":false,"glyphCount":291},"licence":{"id":"OFL-1.1","licensor":"Florian Karsten","licensee":"n/a (open)","uses":["web","desktop","app"],"domains":"any","cap":null,"self_host":"allowed","modify":{"subset":true,"convert":true,"metric_override_css":"allowed","rename_required":false},"reserved_font_name":null,"term":{"type":"perpetual"},"proof":"https://raw.githubusercontent.com/google/fonts/main/ofl/spacegrotesk/","checked":"2026-11-08"},"tab":"sans"},"big-shoulders":{"id":"big-shoulders","family":"Big Shoulders","shelf":"display-trendy","slots":["display"],"lucky":true,"category":"display","fallback":"sans","note":"Picked as 'Big Shoulders Display'; Google Fonts merged the Display and Text cuts into one 'Big Shoulders' family with an opsz axis.","provider":"google-fonts (self-hosted copy)","variable":true,"files":[{"style":"normal","file":"big-shoulders-latin-wght.woff2","weight":"100 900","unicodeRange":"U+0000-00FF, U+0131, U+0152-0153, U+02BB-02BC, U+02C6, U+02DA, U+02DC, U+0304, U+0308, U+0329, U+2000-206F, U+20AC, U+2122, U+2191, U+2193, U+2212, U+2215, U+FEFF, U+FFFD","bytes":58436}],"weights":{"kind":"variable","min":100,"max":900,"available":[400,500,600,700,800]},"italics":{"kind":"none","available":[]},"axes":{"wght":[100,100,900],"opsz":[10,72,72]},"metrics":{"names":{"family":"Big Shoulders Thin","fullName":"Big Shoulders Thin","postscriptName":"BigShoulders-Thin"},"unitsPerEm":2000,"hhea":{"ascent":1971,"descent":-429,"lineGap":0},"typo":{"ascent":1971,"descent":-429,"lineGap":0},"win":{"ascent":2614,"descent":730},"useTypoMetrics":true,"metricTablesDisagree":false,"capHeight":1600,"xHeight":1200,"xWidthAvg":485,"zeroAdvance":596,"ratios":{"cap":0.8,"x":0.6,"xWidthAvg":0.2425,"ascent":0.9855,"descent":0.2145,"lineGap":0},"axes":{"wght":[100,100,900],"opsz":[10,72,72]},"weightClass":100,"italic":false,"glyphCount":263},"licence":{"id":"OFL-1.1","licensor":"Patric King","licensee":"n/a (open)","uses":["web","desktop","app"],"domains":"any","cap":null,"self_host":"allowed","modify":{"subset":true,"convert":true,"metric_override_css":"allowed","rename_required":false},"reserved_font_name":null,"term":{"type":"perpetual"},"proof":"https://raw.githubusercontent.com/google/fonts/main/ofl/bigshoulders/","checked":"2026-11-08"},"tab":"decorative"},"young-serif":{"id":"young-serif","family":"Young Serif","shelf":"display-trendy","slots":["display"],"lucky":true,"category":"serif","fallback":"serif","provider":"google-fonts (self-hosted copy)","variable":false,"files":[{"style":"normal","file":"young-serif-latin-400.woff2","weight":"400","unicodeRange":"U+0000-00FF, U+0131, U+0152-0153, U+02BB-02BC, U+02C6, U+02DA, U+02DC, U+0304, U+0308, U+0329, U+2000-206F, U+20AC, U+2122, U+2191, U+2193, U+2212, U+2215, U+FEFF, U+FFFD","bytes":26992}],"weights":{"kind":"static","available":[400]},"italics":{"kind":"none","available":[]},"axes":{},"metrics":{"names":{"family":"Young Serif","fullName":"Young Serif Regular","postscriptName":"YoungSerif-Regular"},"unitsPerEm":1000,"hhea":{"ascent":1046,"descent":-366,"lineGap":0},"typo":{"ascent":1046,"descent":-366,"lineGap":0},"win":{"ascent":1302,"descent":366},"useTypoMetrics":true,"metricTablesDisagree":false,"capHeight":750,"xHeight":500,"xWidthAvg":504,"zeroAdvance":602,"ratios":{"cap":0.75,"x":0.5,"xWidthAvg":0.504,"ascent":1.046,"descent":0.366,"lineGap":0},"axes":{},"weightClass":400,"italic":false,"glyphCount":294},"licence":{"id":"OFL-1.1","licensor":"Bastien Sozeau","licensee":"n/a (open)","uses":["web","desktop","app"],"domains":"any","cap":null,"self_host":"allowed","modify":{"subset":true,"convert":true,"metric_override_css":"allowed","rename_required":false},"reserved_font_name":null,"term":{"type":"perpetual"},"proof":"https://raw.githubusercontent.com/google/fonts/main/ofl/youngserif/","checked":"2026-11-08"},"tab":"serif"},"anton":{"id":"anton","family":"Anton","shelf":"display-trendy","slots":["display"],"lucky":true,"category":"sans","fallback":"sans","provider":"google-fonts (self-hosted copy)","variable":false,"files":[{"style":"normal","file":"anton-latin-400.woff2","weight":"400","unicodeRange":"U+0000-00FF, U+0131, U+0152-0153, U+02BB-02BC, U+02C6, U+02DA, U+02DC, U+0304, U+0308, U+0329, U+2000-206F, U+20AC, U+2122, U+2191, U+2193, U+2212, U+2215, U+FEFF, U+FFFD","bytes":18612}],"weights":{"kind":"static","available":[400]},"italics":{"kind":"none","available":[]},"axes":{},"metrics":{"names":{"family":"Anton","fullName":"Anton Regular","postscriptName":"Anton-Regular"},"unitsPerEm":2048,"hhea":{"ascent":2409,"descent":-674,"lineGap":0},"typo":{"ascent":2409,"descent":-674,"lineGap":0},"win":{"ascent":2876,"descent":674},"useTypoMetrics":true,"metricTablesDisagree":false,"capHeight":1760,"xHeight":1500,"xWidthAvg":834,"zeroAdvance":1012,"ratios":{"cap":0.8594,"x":0.7324,"xWidthAvg":0.4072,"ascent":1.1763,"descent":0.3291,"lineGap":0},"axes":{},"weightClass":400,"italic":false,"glyphCount":283},"licence":{"id":"OFL-1.1","licensor":"Vernon Adams","licensee":"n/a (open)","uses":["web","desktop","app"],"domains":"any","cap":null,"self_host":"allowed","modify":{"subset":true,"convert":true,"metric_override_css":"allowed","rename_required":false},"reserved_font_name":null,"term":{"type":"perpetual"},"proof":"https://raw.githubusercontent.com/google/fonts/main/ofl/anton/","checked":"2026-11-08"},"tab":"decorative"},"bebas-neue":{"id":"bebas-neue","family":"Bebas Neue","shelf":"display-trendy","slots":["display"],"lucky":true,"category":"sans","fallback":"sans","provider":"google-fonts (self-hosted copy)","variable":false,"files":[{"style":"normal","file":"bebas-neue-latin-400.woff2","weight":"400","unicodeRange":"U+0000-00FF, U+0131, U+0152-0153, U+02BB-02BC, U+02C6, U+02DA, U+02DC, U+0304, U+0308, U+0329, U+2000-206F, U+20AC, U+2122, U+2191, U+2193, U+2212, U+2215, U+FEFF, U+FFFD","bytes":13768}],"weights":{"kind":"static","available":[400]},"italics":{"kind":"none","available":[]},"axes":{},"metrics":{"names":{"family":"Bebas Neue","fullName":"Bebas Neue Regular","postscriptName":"BebasNeue-Regular"},"unitsPerEm":1000,"hhea":{"ascent":900,"descent":-300,"lineGap":0},"typo":{"ascent":900,"descent":-300,"lineGap":0},"win":{"ascent":950,"descent":350},"useTypoMetrics":false,"metricTablesDisagree":false,"capHeight":700,"xHeight":700,"xWidthAvg":343,"zeroAdvance":400,"ratios":{"cap":0.7,"x":0.7,"xWidthAvg":0.343,"ascent":0.9,"descent":0.3,"lineGap":0},"axes":{},"weightClass":400,"italic":false,"glyphCount":269},"licence":{"id":"OFL-1.1","licensor":"Ryoichi Tsunekawa","licensee":"n/a (open)","uses":["web","desktop","app"],"domains":"any","cap":null,"self_host":"allowed","modify":{"subset":true,"convert":true,"metric_override_css":"allowed","rename_required":false},"reserved_font_name":null,"term":{"type":"perpetual"},"proof":"https://raw.githubusercontent.com/google/fonts/main/ofl/bebasneue/","checked":"2026-11-08"},"tab":"decorative"},"jetbrains-mono":{"id":"jetbrains-mono","family":"JetBrains Mono","shelf":"mono","slots":["mono","display"],"lucky":true,"category":"mono","fallback":"mono","provider":"google-fonts (self-hosted copy)","variable":true,"files":[{"style":"normal","file":"jetbrains-mono-latin-wght.woff2","weight":"100 800","unicodeRange":"U+0000-00FF, U+0131, U+0152-0153, U+02BB-02BC, U+02C6, U+02DA, U+02DC, U+0304, U+0308, U+0329, U+2000-206F, U+20AC, U+2122, U+2191, U+2193, U+2212, U+2215, U+FEFF, U+FFFD","bytes":40404},{"style":"italic","file":"jetbrains-mono-latin-wght-italic.woff2","weight":"100 800","unicodeRange":"U+0000-00FF, U+0131, U+0152-0153, U+02BB-02BC, U+02C6, U+02DA, U+02DC, U+0304, U+0308, U+0329, U+2000-206F, U+20AC, U+2122, U+2191, U+2193, U+2212, U+2215, U+FEFF, U+FFFD","bytes":42964,"metrics":{"hhea":{"ascent":1020,"descent":-300,"lineGap":0},"typo":{"ascent":1020,"descent":-300,"lineGap":0},"win":{"ascent":1020,"descent":300},"capHeight":730,"xHeight":550,"xWidthAvg":600}}],"weights":{"kind":"variable","min":100,"max":800,"available":[400,500,600,700,800]},"italics":{"kind":"variable","min":100,"max":800},"axes":{"wght":[100,400,800]},"metrics":{"names":{"family":"JetBrains Mono","fullName":"JetBrains Mono Regular","postscriptName":"JetBrainsMono-Regular"},"unitsPerEm":1000,"hhea":{"ascent":1020,"descent":-300,"lineGap":0},"typo":{"ascent":1020,"descent":-300,"lineGap":0},"win":{"ascent":1020,"descent":300},"useTypoMetrics":true,"metricTablesDisagree":false,"capHeight":730,"xHeight":550,"xWidthAvg":600,"zeroAdvance":600,"ratios":{"cap":0.73,"x":0.55,"xWidthAvg":0.6,"ascent":1.02,"descent":0.3,"lineGap":0},"axes":{"wght":[100,400,800]},"weightClass":400,"italic":false,"glyphCount":394},"licence":{"id":"OFL-1.1","licensor":"JetBrains, Philipp Nurullin, Konstantin Bulenkov","licensee":"n/a (open)","uses":["web","desktop","app"],"domains":"any","cap":null,"self_host":"allowed","modify":{"subset":true,"convert":true,"metric_override_css":"allowed","rename_required":false},"reserved_font_name":null,"term":{"type":"perpetual"},"proof":"https://raw.githubusercontent.com/google/fonts/main/ofl/jetbrainsmono/","checked":"2026-11-08"},"tab":"mono"},"ibm-plex-mono":{"id":"ibm-plex-mono","family":"IBM Plex Mono","shelf":"mono","slots":["mono","display"],"lucky":true,"category":"mono","fallback":"mono","provider":"google-fonts (self-hosted copy)","variable":false,"files":[{"style":"normal","file":"ibm-plex-mono-latin-400.woff2","weight":"400","unicodeRange":"U+0000-00FF, U+0131, U+0152-0153, U+02BB-02BC, U+02C6, U+02DA, U+02DC, U+0304, U+0308, U+0329, U+2000-206F, U+20AC, U+2122, U+2191, U+2193, U+2212, U+2215, U+FEFF, U+FFFD","bytes":14708},{"style":"normal","file":"ibm-plex-mono-latin-500.woff2","weight":"500","unicodeRange":"U+0000-00FF, U+0131, U+0152-0153, U+02BB-02BC, U+02C6, U+02DA, U+02DC, U+0304, U+0308, U+0329, U+2000-206F, U+20AC, U+2122, U+2191, U+2193, U+2212, U+2215, U+FEFF, U+FFFD","bytes":14888,"metrics":{"hhea":{"ascent":1025,"descent":-275,"lineGap":0},"typo":{"ascent":1025,"descent":-275,"lineGap":0},"win":{"ascent":1025,"descent":275},"capHeight":698,"xHeight":516,"xWidthAvg":600}},{"style":"normal","file":"ibm-plex-mono-latin-600.woff2","weight":"600","unicodeRange":"U+0000-00FF, U+0131, U+0152-0153, U+02BB-02BC, U+02C6, U+02DA, U+02DC, U+0304, U+0308, U+0329, U+2000-206F, U+20AC, U+2122, U+2191, U+2193, U+2212, U+2215, U+FEFF, U+FFFD","bytes":15620,"metrics":{"hhea":{"ascent":1025,"descent":-275,"lineGap":0},"typo":{"ascent":1025,"descent":-275,"lineGap":0},"win":{"ascent":1025,"descent":275},"capHeight":698,"xHeight":516,"xWidthAvg":600}},{"style":"normal","file":"ibm-plex-mono-latin-700.woff2","weight":"700","unicodeRange":"U+0000-00FF, U+0131, U+0152-0153, U+02BB-02BC, U+02C6, U+02DA, U+02DC, U+0304, U+0308, U+0329, U+2000-206F, U+20AC, U+2122, U+2191, U+2193, U+2212, U+2215, U+FEFF, U+FFFD","bytes":14908,"metrics":{"hhea":{"ascent":1025,"descent":-275,"lineGap":0},"typo":{"ascent":1025,"descent":-275,"lineGap":0},"win":{"ascent":1025,"descent":275},"capHeight":698,"xHeight":516,"xWidthAvg":600}},{"style":"italic","file":"ibm-plex-mono-latin-400-italic.woff2","weight":"400","unicodeRange":"U+0000-00FF, U+0131, U+0152-0153, U+02BB-02BC, U+02C6, U+02DA, U+02DC, U+0304, U+0308, U+0329, U+2000-206F, U+20AC, U+2122, U+2191, U+2193, U+2212, U+2215, U+FEFF, U+FFFD","bytes":16448,"metrics":{"hhea":{"ascent":1025,"descent":-275,"lineGap":0},"typo":{"ascent":1025,"descent":-275,"lineGap":0},"win":{"ascent":1025,"descent":275},"capHeight":698,"xHeight":516,"xWidthAvg":600}},{"style":"italic","file":"ibm-plex-mono-latin-500-italic.woff2","weight":"500","unicodeRange":"U+0000-00FF, U+0131, U+0152-0153, U+02BB-02BC, U+02C6, U+02DA, U+02DC, U+0304, U+0308, U+0329, U+2000-206F, U+20AC, U+2122, U+2191, U+2193, U+2212, U+2215, U+FEFF, U+FFFD","bytes":16484,"metrics":{"hhea":{"ascent":1025,"descent":-275,"lineGap":0},"typo":{"ascent":1025,"descent":-275,"lineGap":0},"win":{"ascent":1025,"descent":275},"capHeight":698,"xHeight":516,"xWidthAvg":600}},{"style":"italic","file":"ibm-plex-mono-latin-600-italic.woff2","weight":"600","unicodeRange":"U+0000-00FF, U+0131, U+0152-0153, U+02BB-02BC, U+02C6, U+02DA, U+02DC, U+0304, U+0308, U+0329, U+2000-206F, U+20AC, U+2122, U+2191, U+2193, U+2212, U+2215, U+FEFF, U+FFFD","bytes":17356,"metrics":{"hhea":{"ascent":1025,"descent":-275,"lineGap":0},"typo":{"ascent":1025,"descent":-275,"lineGap":0},"win":{"ascent":1025,"descent":275},"capHeight":698,"xHeight":516,"xWidthAvg":600}},{"style":"italic","file":"ibm-plex-mono-latin-700-italic.woff2","weight":"700","unicodeRange":"U+0000-00FF, U+0131, U+0152-0153, U+02BB-02BC, U+02C6, U+02DA, U+02DC, U+0304, U+0308, U+0329, U+2000-206F, U+20AC, U+2122, U+2191, U+2193, U+2212, U+2215, U+FEFF, U+FFFD","bytes":16540,"metrics":{"hhea":{"ascent":1025,"descent":-275,"lineGap":0},"typo":{"ascent":1025,"descent":-275,"lineGap":0},"win":{"ascent":1025,"descent":275},"capHeight":698,"xHeight":516,"xWidthAvg":600}}],"weights":{"kind":"static","available":[400,500,600,700]},"italics":{"kind":"static","available":[400,500,600,700]},"axes":{},"metrics":{"names":{"family":"IBM Plex Mono","fullName":"IBM Plex Mono Regular","postscriptName":"IBMPlexMono-Regular"},"unitsPerEm":1000,"hhea":{"ascent":1025,"descent":-275,"lineGap":0},"typo":{"ascent":1025,"descent":-275,"lineGap":0},"win":{"ascent":1025,"descent":275},"useTypoMetrics":true,"metricTablesDisagree":false,"capHeight":698,"xHeight":516,"xWidthAvg":600,"zeroAdvance":600,"ratios":{"cap":0.698,"x":0.516,"xWidthAvg":0.6,"ascent":1.025,"descent":0.275,"lineGap":0},"axes":{},"weightClass":400,"italic":false,"glyphCount":280},"licence":{"id":"OFL-1.1","licensor":"Mike Abbink, Bold Monday","licensee":"n/a (open)","uses":["web","desktop","app"],"domains":"any","cap":null,"self_host":"allowed","modify":{"subset":true,"convert":true,"metric_override_css":"allowed","rename_required":true},"reserved_font_name":"IBM Plex Mono","term":{"type":"perpetual"},"proof":"https://raw.githubusercontent.com/google/fonts/main/ofl/ibmplexmono/","checked":"2026-11-08"},"tab":"mono"},"dm-mono":{"id":"dm-mono","family":"DM Mono","shelf":"mono","slots":["mono","display"],"lucky":false,"category":"mono","fallback":"mono","note":"NASA brand: numbers and labels (Nov 2026)","provider":"google-fonts (self-hosted copy)","variable":false,"files":[{"style":"normal","file":"dm-mono-latin-400.woff2","weight":"400","unicodeRange":"U+0000-00FF, U+0131, U+0152-0153, U+02BB-02BC, U+02C6, U+02DA, U+02DC, U+0304, U+0308, U+0329, U+2000-206F, U+20AC, U+2122, U+2191, U+2193, U+2212, U+2215, U+FEFF, U+FFFD","bytes":14820},{"style":"normal","file":"dm-mono-latin-500.woff2","weight":"500","unicodeRange":"U+0000-00FF, U+0131, U+0152-0153, U+02BB-02BC, U+02C6, U+02DA, U+02DC, U+0304, U+0308, U+0329, U+2000-206F, U+20AC, U+2122, U+2191, U+2193, U+2212, U+2215, U+FEFF, U+FFFD","bytes":14988,"metrics":{"hhea":{"ascent":992,"descent":-310,"lineGap":0},"typo":{"ascent":992,"descent":-310,"lineGap":0},"win":{"ascent":992,"descent":310},"capHeight":700,"xHeight":496,"xWidthAvg":600}},{"style":"italic","file":"dm-mono-latin-400-italic.woff2","weight":"400","unicodeRange":"U+0000-00FF, U+0131, U+0152-0153, U+02BB-02BC, U+02C6, U+02DA, U+02DC, U+0304, U+0308, U+0329, U+2000-206F, U+20AC, U+2122, U+2191, U+2193, U+2212, U+2215, U+FEFF, U+FFFD","bytes":16012,"metrics":{"hhea":{"ascent":992,"descent":-310,"lineGap":0},"typo":{"ascent":992,"descent":-310,"lineGap":0},"win":{"ascent":992,"descent":310},"capHeight":700,"xHeight":496,"xWidthAvg":600}},{"style":"italic","file":"dm-mono-latin-500-italic.woff2","weight":"500","unicodeRange":"U+0000-00FF, U+0131, U+0152-0153, U+02BB-02BC, U+02C6, U+02DA, U+02DC, U+0304, U+0308, U+0329, U+2000-206F, U+20AC, U+2122, U+2191, U+2193, U+2212, U+2215, U+FEFF, U+FFFD","bytes":16136,"metrics":{"hhea":{"ascent":992,"descent":-310,"lineGap":0},"typo":{"ascent":992,"descent":-310,"lineGap":0},"win":{"ascent":992,"descent":310},"capHeight":700,"xHeight":496,"xWidthAvg":600}}],"weights":{"kind":"static","available":[400,500]},"italics":{"kind":"static","available":[400,500]},"axes":{},"metrics":{"names":{"family":"DM Mono","fullName":"DM Mono Regular","postscriptName":"DMMono-Regular"},"unitsPerEm":1000,"hhea":{"ascent":992,"descent":-310,"lineGap":0},"typo":{"ascent":992,"descent":-310,"lineGap":0},"win":{"ascent":992,"descent":310},"useTypoMetrics":false,"metricTablesDisagree":false,"capHeight":700,"xHeight":496,"xWidthAvg":600,"zeroAdvance":600,"ratios":{"cap":0.7,"x":0.496,"xWidthAvg":0.6,"ascent":0.992,"descent":0.31,"lineGap":0},"axes":{},"weightClass":400,"italic":false,"glyphCount":229},"licence":{"id":"OFL-1.1","licensor":"Colophon Foundry","licensee":"n/a (open)","uses":["web","desktop","app"],"domains":"any","cap":null,"self_host":"allowed","modify":{"subset":true,"convert":true,"metric_override_css":"allowed","rename_required":false},"reserved_font_name":null,"term":{"type":"perpetual"},"proof":"https://raw.githubusercontent.com/google/fonts/main/ofl/dmmono/","checked":"2026-11-10"},"tab":"mono"},"geist-mono":{"id":"geist-mono","family":"Geist Mono","shelf":"mono","slots":["mono","display"],"lucky":true,"category":"mono","fallback":"mono","provider":"google-fonts (self-hosted copy)","variable":true,"files":[{"style":"normal","file":"geist-mono-latin-wght.woff2","weight":"100 900","unicodeRange":"U+0000-00FF, U+0131, U+0152-0153, U+02BB-02BC, U+02C6, U+02DA, U+02DC, U+0304, U+0308, U+0329, U+2000-206F, U+20AC, U+2122, U+2191, U+2193, U+2212, U+2215, U+FEFF, U+FFFD","bytes":23128},{"style":"italic","file":"geist-mono-latin-wght-italic.woff2","weight":"100 900","unicodeRange":"U+0000-00FF, U+0131, U+0152-0153, U+02BB-02BC, U+02C6, U+02DA, U+02DC, U+0304, U+0308, U+0329, U+2000-206F, U+20AC, U+2122, U+2191, U+2193, U+2212, U+2215, U+FEFF, U+FFFD","bytes":25516,"metrics":{"hhea":{"ascent":1005,"descent":-295,"lineGap":0},"typo":{"ascent":1005,"descent":-295,"lineGap":0},"win":{"ascent":1088,"descent":394},"capHeight":710,"xHeight":530,"xWidthAvg":600}}],"weights":{"kind":"variable","min":100,"max":900,"available":[400,500,600,700,800]},"italics":{"kind":"variable","min":100,"max":900},"axes":{"wght":[100,400,900]},"metrics":{"names":{"family":"Geist Mono","fullName":"Geist Mono Regular","postscriptName":"GeistMono-Regular"},"unitsPerEm":1000,"hhea":{"ascent":1005,"descent":-295,"lineGap":0},"typo":{"ascent":1005,"descent":-295,"lineGap":0},"win":{"ascent":1088,"descent":394},"useTypoMetrics":true,"metricTablesDisagree":false,"capHeight":710,"xHeight":530,"xWidthAvg":600,"zeroAdvance":600,"ratios":{"cap":0.71,"x":0.53,"xWidthAvg":0.6,"ascent":1.005,"descent":0.295,"lineGap":0},"axes":{"wght":[100,400,900]},"weightClass":400,"italic":false,"glyphCount":264},"licence":{"id":"OFL-1.1","licensor":"Andrés Briganti, Mateo Zaragoza, Guillermo Rauch, Evil Rabbit, José Rago, Facundo Santana","licensee":"n/a (open)","uses":["web","desktop","app"],"domains":"any","cap":null,"self_host":"allowed","modify":{"subset":true,"convert":true,"metric_override_css":"allowed","rename_required":false},"reserved_font_name":null,"term":{"type":"perpetual"},"proof":"https://raw.githubusercontent.com/google/fonts/main/ofl/geistmono/","checked":"2026-11-08"},"tab":"mono"},"space-mono":{"id":"space-mono","family":"Space Mono","shelf":"mono","slots":["mono","display"],"lucky":true,"category":"mono","fallback":"mono","provider":"google-fonts (self-hosted copy)","variable":false,"files":[{"style":"normal","file":"space-mono-latin-400.woff2","weight":"400","unicodeRange":"U+0000-00FF, U+0131, U+0152-0153, U+02BB-02BC, U+02C6, U+02DA, U+02DC, U+0304, U+0308, U+0329, U+2000-206F, U+20AC, U+2122, U+2191, U+2193, U+2212, U+2215, U+FEFF, U+FFFD","bytes":16520},{"style":"normal","file":"space-mono-latin-700.woff2","weight":"700","unicodeRange":"U+0000-00FF, U+0131, U+0152-0153, U+02BB-02BC, U+02C6, U+02DA, U+02DC, U+0304, U+0308, U+0329, U+2000-206F, U+20AC, U+2122, U+2191, U+2193, U+2212, U+2215, U+FEFF, U+FFFD","bytes":16724,"metrics":{"hhea":{"ascent":1120,"descent":-361,"lineGap":0},"typo":{"ascent":1120,"descent":-361,"lineGap":0},"win":{"ascent":1120,"descent":361},"capHeight":700,"xHeight":496,"xWidthAvg":612}},{"style":"italic","file":"space-mono-latin-400-italic.woff2","weight":"400","unicodeRange":"U+0000-00FF, U+0131, U+0152-0153, U+02BB-02BC, U+02C6, U+02DA, U+02DC, U+0304, U+0308, U+0329, U+2000-206F, U+20AC, U+2122, U+2191, U+2193, U+2212, U+2215, U+FEFF, U+FFFD","bytes":18300,"metrics":{"hhea":{"ascent":1120,"descent":-361,"lineGap":0},"typo":{"ascent":1120,"descent":-361,"lineGap":0},"win":{"ascent":1120,"descent":361},"capHeight":700,"xHeight":496,"xWidthAvg":612}},{"style":"italic","file":"space-mono-latin-700-italic.woff2","weight":"700","unicodeRange":"U+0000-00FF, U+0131, U+0152-0153, U+02BB-02BC, U+02C6, U+02DA, U+02DC, U+0304, U+0308, U+0329, U+2000-206F, U+20AC, U+2122, U+2191, U+2193, U+2212, U+2215, U+FEFF, U+FFFD","bytes":18640,"metrics":{"hhea":{"ascent":1120,"descent":-361,"lineGap":0},"typo":{"ascent":1120,"descent":-361,"lineGap":0},"win":{"ascent":1120,"descent":361},"capHeight":700,"xHeight":496,"xWidthAvg":612}}],"weights":{"kind":"static","available":[400,700]},"italics":{"kind":"static","available":[400,700]},"axes":{},"metrics":{"names":{"family":"Space Mono","fullName":"Space Mono Regular","postscriptName":"SpaceMono-Regular"},"unitsPerEm":1000,"hhea":{"ascent":1120,"descent":-361,"lineGap":0},"typo":{"ascent":1120,"descent":-361,"lineGap":0},"win":{"ascent":1120,"descent":361},"useTypoMetrics":true,"metricTablesDisagree":false,"capHeight":700,"xHeight":496,"xWidthAvg":612,"zeroAdvance":612,"ratios":{"cap":0.7,"x":0.496,"xWidthAvg":0.612,"ascent":1.12,"descent":0.361,"lineGap":0},"axes":{},"weightClass":400,"italic":false,"glyphCount":259},"licence":{"id":"OFL-1.1","licensor":"Colophon Foundry","licensee":"n/a (open)","uses":["web","desktop","app"],"domains":"any","cap":null,"self_host":"allowed","modify":{"subset":true,"convert":true,"metric_override_css":"allowed","rename_required":false},"reserved_font_name":null,"term":{"type":"perpetual"},"proof":"https://raw.githubusercontent.com/google/fonts/main/ofl/spacemono/","checked":"2026-11-08"},"tab":"mono"},"hanken-grotesk":{"id":"hanken-grotesk","family":"Hanken Grotesk","shelf":"compact-sans","slots":["text","display"],"lucky":false,"category":"sans","fallback":"sans","provider":"google-fonts (self-hosted copy)","variable":true,"files":[{"style":"normal","file":"hanken-grotesk-latin-wght.woff2","weight":"100 900","unicodeRange":"U+0000-00FF, U+0131, U+0152-0153, U+02BB-02BC, U+02C6, U+02DA, U+02DC, U+0304, U+0308, U+0329, U+2000-206F, U+20AC, U+2122, U+2191, U+2193, U+2212, U+2215, U+FEFF, U+FFFD","bytes":34704},{"style":"italic","file":"hanken-grotesk-latin-wght-italic.woff2","weight":"100 900","unicodeRange":"U+0000-00FF, U+0131, U+0152-0153, U+02BB-02BC, U+02C6, U+02DA, U+02DC, U+0304, U+0308, U+0329, U+2000-206F, U+20AC, U+2122, U+2191, U+2193, U+2212, U+2215, U+FEFF, U+FFFD","bytes":35592,"metrics":{"hhea":{"ascent":1000,"descent":-303,"lineGap":0},"typo":{"ascent":1000,"descent":-303,"lineGap":0},"win":{"ascent":1000,"descent":303},"capHeight":697,"xHeight":493,"xWidthAvg":453}}],"weights":{"kind":"variable","min":100,"max":900,"available":[400,500,600,700,800]},"italics":{"kind":"variable","min":100,"max":900},"axes":{"wght":[100,400,900]},"metrics":{"names":{"family":"Hanken Grotesk","fullName":"Hanken Grotesk Regular","postscriptName":"HankenGrotesk-Regular"},"unitsPerEm":1000,"hhea":{"ascent":1000,"descent":-303,"lineGap":0},"typo":{"ascent":1000,"descent":-303,"lineGap":0},"win":{"ascent":1000,"descent":303},"useTypoMetrics":true,"metricTablesDisagree":false,"capHeight":697,"xHeight":493,"xWidthAvg":449,"zeroAdvance":560,"ratios":{"cap":0.697,"x":0.493,"xWidthAvg":0.449,"ascent":1,"descent":0.303,"lineGap":0},"axes":{"wght":[100,400,900]},"weightClass":400,"italic":false,"glyphCount":268},"licence":{"id":"OFL-1.1","licensor":"Alfredo Marco Pradil, Hanken Design Co.","licensee":"n/a (open)","uses":["web","desktop","app"],"domains":"any","cap":null,"self_host":"allowed","modify":{"subset":true,"convert":true,"metric_override_css":"allowed","rename_required":false},"reserved_font_name":null,"term":{"type":"perpetual"},"proof":"https://raw.githubusercontent.com/google/fonts/main/ofl/hankengrotesk/","checked":"2026-11-08"},"tab":"sans"},"plus-jakarta-sans":{"id":"plus-jakarta-sans","family":"Plus Jakarta Sans","shelf":"compact-sans","slots":["text","display"],"lucky":false,"category":"sans","fallback":"sans","provider":"google-fonts (self-hosted copy)","variable":true,"files":[{"style":"normal","file":"plus-jakarta-sans-latin-wght.woff2","weight":"200 800","unicodeRange":"U+0000-00FF, U+0131, U+0152-0153, U+02BB-02BC, U+02C6, U+02DA, U+02DC, U+0304, U+0308, U+0329, U+2000-206F, U+20AC, U+2122, U+2191, U+2193, U+2212, U+2215, U+FEFF, U+FFFD","bytes":27348},{"style":"italic","file":"plus-jakarta-sans-latin-wght-italic.woff2","weight":"200 800","unicodeRange":"U+0000-00FF, U+0131, U+0152-0153, U+02BB-02BC, U+02C6, U+02DA, U+02DC, U+0304, U+0308, U+0329, U+2000-206F, U+20AC, U+2122, U+2191, U+2193, U+2212, U+2215, U+FEFF, U+FFFD","bytes":29600,"metrics":{"hhea":{"ascent":1038,"descent":-222,"lineGap":0},"typo":{"ascent":1038,"descent":-222,"lineGap":0},"win":{"ascent":1296,"descent":356},"capHeight":745,"xHeight":536,"xWidthAvg":466}}],"weights":{"kind":"variable","min":200,"max":800,"available":[400,500,600,700,800]},"italics":{"kind":"variable","min":200,"max":800},"axes":{"wght":[200,400,800]},"metrics":{"names":{"family":"Plus Jakarta Sans","fullName":"Plus Jakarta Sans Regular","postscriptName":"PlusJakartaSans-Regular"},"unitsPerEm":1000,"hhea":{"ascent":1038,"descent":-222,"lineGap":0},"typo":{"ascent":1038,"descent":-222,"lineGap":0},"win":{"ascent":1296,"descent":356},"useTypoMetrics":true,"metricTablesDisagree":false,"capHeight":745,"xHeight":536,"xWidthAvg":465,"zeroAdvance":732,"ratios":{"cap":0.745,"x":0.536,"xWidthAvg":0.465,"ascent":1.038,"descent":0.222,"lineGap":0},"axes":{"wght":[200,400,800]},"weightClass":400,"italic":false,"glyphCount":285},"licence":{"id":"OFL-1.1","licensor":"Tokotype","licensee":"n/a (open)","uses":["web","desktop","app"],"domains":"any","cap":null,"self_host":"allowed","modify":{"subset":true,"convert":true,"metric_override_css":"allowed","rename_required":false},"reserved_font_name":null,"term":{"type":"perpetual"},"proof":"https://raw.githubusercontent.com/google/fonts/main/ofl/plusjakartasans/","checked":"2026-11-08"},"tab":"sans"},"playfair-display":{"id":"playfair-display","family":"Playfair Display","shelf":"display-classic","slots":["display"],"lucky":false,"category":"serif","fallback":"serif","provider":"google-fonts (self-hosted copy)","variable":true,"files":[{"style":"normal","file":"playfair-display-latin-wght.woff2","weight":"400 900","unicodeRange":"U+0000-00FF, U+0131, U+0152-0153, U+02BB-02BC, U+02C6, U+02DA, U+02DC, U+0304, U+0308, U+0329, U+2000-206F, U+20AC, U+2122, U+2191, U+2193, U+2212, U+2215, U+FEFF, U+FFFD","bytes":38404},{"style":"italic","file":"playfair-display-latin-wght-italic.woff2","weight":"400 900","unicodeRange":"U+0000-00FF, U+0131, U+0152-0153, U+02BB-02BC, U+02C6, U+02DA, U+02DC, U+0304, U+0308, U+0329, U+2000-206F, U+20AC, U+2122, U+2191, U+2193, U+2212, U+2215, U+FEFF, U+FFFD","bytes":38804,"metrics":{"hhea":{"ascent":1082,"descent":-251,"lineGap":0},"typo":{"ascent":1082,"descent":-251,"lineGap":0},"win":{"ascent":1159,"descent":251},"capHeight":708,"xHeight":514,"xWidthAvg":423}}],"weights":{"kind":"variable","min":400,"max":900,"available":[400,500,600,700,800]},"italics":{"kind":"variable","min":400,"max":900},"axes":{"wght":[400,400,900]},"metrics":{"names":{"family":"Playfair Display","fullName":"Playfair Display Regular","postscriptName":"PlayfairDisplay-Regular"},"unitsPerEm":1000,"hhea":{"ascent":1082,"descent":-251,"lineGap":0},"typo":{"ascent":1082,"descent":-251,"lineGap":0},"win":{"ascent":1159,"descent":251},"useTypoMetrics":true,"metricTablesDisagree":false,"capHeight":708,"xHeight":514,"xWidthAvg":450,"zeroAdvance":600,"ratios":{"cap":0.708,"x":0.514,"xWidthAvg":0.45,"ascent":1.082,"descent":0.251,"lineGap":0},"axes":{"wght":[400,400,900]},"weightClass":400,"italic":false,"glyphCount":318},"licence":{"id":"OFL-1.1","licensor":"Claus Eggers Sørensen","licensee":"n/a (open)","uses":["web","desktop","app"],"domains":"any","cap":null,"self_host":"allowed","modify":{"subset":true,"convert":true,"metric_override_css":"allowed","rename_required":true},"reserved_font_name":"Playfair Display","term":{"type":"perpetual"},"proof":"https://raw.githubusercontent.com/google/fonts/main/ofl/playfairdisplay/","checked":"2026-11-08"},"tab":"serif"},"cinzel":{"id":"cinzel","family":"Cinzel","shelf":"display-classic","slots":["display"],"lucky":false,"category":"serif","fallback":"serif","provider":"google-fonts (self-hosted copy)","variable":true,"files":[{"style":"normal","file":"cinzel-latin-wght.woff2","weight":"400 900","unicodeRange":"U+0000-00FF, U+0131, U+0152-0153, U+02BB-02BC, U+02C6, U+02DA, U+02DC, U+0304, U+0308, U+0329, U+2000-206F, U+20AC, U+2122, U+2191, U+2193, U+2212, U+2215, U+FEFF, U+FFFD","bytes":25904}],"weights":{"kind":"variable","min":400,"max":900,"available":[400,500,600,700,800]},"italics":{"kind":"none","available":[]},"axes":{"wght":[400,400,900]},"metrics":{"names":{"family":"Cinzel","fullName":"Cinzel Regular","postscriptName":"Cinzel-Regular"},"unitsPerEm":1000,"hhea":{"ascent":976,"descent":-372,"lineGap":0},"typo":{"ascent":976,"descent":-372,"lineGap":0},"win":{"ascent":976,"descent":372},"useTypoMetrics":true,"metricTablesDisagree":false,"capHeight":700,"xHeight":500,"xWidthAvg":562,"zeroAdvance":596,"ratios":{"cap":0.7,"x":0.5,"xWidthAvg":0.562,"ascent":0.976,"descent":0.372,"lineGap":0},"axes":{"wght":[400,400,900]},"weightClass":400,"italic":false,"glyphCount":228},"licence":{"id":"OFL-1.1","licensor":"Natanael Gama","licensee":"n/a (open)","uses":["web","desktop","app"],"domains":"any","cap":null,"self_host":"allowed","modify":{"subset":true,"convert":true,"metric_override_css":"allowed","rename_required":false},"reserved_font_name":null,"term":{"type":"perpetual"},"proof":"https://raw.githubusercontent.com/google/fonts/main/ofl/cinzel/","checked":"2026-11-08"},"tab":"decorative"},"instrument-serif":{"id":"instrument-serif","family":"Instrument Serif","shelf":"display-classic","slots":["display"],"lucky":false,"category":"serif","fallback":"serif","provider":"google-fonts (self-hosted copy)","variable":false,"files":[{"style":"normal","file":"instrument-serif-latin-400.woff2","weight":"400","unicodeRange":"U+0000-00FF, U+0131, U+0152-0153, U+02BB-02BC, U+02C6, U+02DA, U+02DC, U+0304, U+0308, U+0329, U+2000-206F, U+20AC, U+2122, U+2191, U+2193, U+2212, U+2215, U+FEFF, U+FFFD","bytes":21032},{"style":"italic","file":"instrument-serif-latin-400-italic.woff2","weight":"400","unicodeRange":"U+0000-00FF, U+0131, U+0152-0153, U+02BB-02BC, U+02C6, U+02DA, U+02DC, U+0304, U+0308, U+0329, U+2000-206F, U+20AC, U+2122, U+2191, U+2193, U+2212, U+2215, U+FEFF, U+FFFD","bytes":22128,"metrics":{"hhea":{"ascent":990,"descent":-310,"lineGap":0},"typo":{"ascent":990,"descent":-310,"lineGap":0},"win":{"ascent":990,"descent":310},"capHeight":720,"xHeight":510,"xWidthAvg":356}}],"weights":{"kind":"static","available":[400]},"italics":{"kind":"static","available":[400]},"axes":{},"metrics":{"names":{"family":"Instrument Serif","fullName":"Instrument Serif Regular","postscriptName":"InstrumentSerif-Regular"},"unitsPerEm":1000,"hhea":{"ascent":990,"descent":-310,"lineGap":0},"typo":{"ascent":990,"descent":-310,"lineGap":0},"win":{"ascent":990,"descent":310},"useTypoMetrics":true,"metricTablesDisagree":false,"capHeight":720,"xHeight":510,"xWidthAvg":338,"zeroAdvance":460,"ratios":{"cap":0.72,"x":0.51,"xWidthAvg":0.338,"ascent":0.99,"descent":0.31,"lineGap":0},"axes":{},"weightClass":400,"italic":false,"glyphCount":220},"licence":{"id":"OFL-1.1","licensor":"Rodrigo Fuenzalida, Jordan Egstad","licensee":"n/a (open)","uses":["web","desktop","app"],"domains":"any","cap":null,"self_host":"allowed","modify":{"subset":true,"convert":true,"metric_override_css":"allowed","rename_required":false},"reserved_font_name":null,"term":{"type":"perpetual"},"proof":"https://raw.githubusercontent.com/google/fonts/main/ofl/instrumentserif/","checked":"2026-11-08"},"tab":"serif"},"dm-sans":{"id":"dm-sans","family":"DM Sans","shelf":"text","slots":["text","display"],"lucky":true,"category":"sans","fallback":"sans","provider":"google-fonts (self-hosted copy)","variable":true,"files":[{"style":"normal","file":"dm-sans-latin-wght.woff2","weight":"100 1000","unicodeRange":"U+0000-00FF, U+0131, U+0152-0153, U+02BB-02BC, U+02C6, U+02DA, U+02DC, U+0304, U+0308, U+0329, U+2000-206F, U+20AC, U+2122, U+2191, U+2193, U+2212, U+2215, U+FEFF, U+FFFD","bytes":62724},{"style":"italic","file":"dm-sans-latin-wght-italic.woff2","weight":"100 1000","unicodeRange":"U+0000-00FF, U+0131, U+0152-0153, U+02BB-02BC, U+02C6, U+02DA, U+02DC, U+0304, U+0308, U+0329, U+2000-206F, U+20AC, U+2122, U+2191, U+2193, U+2212, U+2215, U+FEFF, U+FFFD","bytes":76248,"metrics":{"hhea":{"ascent":992,"descent":-310,"lineGap":0},"typo":{"ascent":992,"descent":-310,"lineGap":0},"win":{"ascent":1012,"descent":310},"capHeight":700,"xHeight":526,"xWidthAvg":472}}],"weights":{"kind":"variable","min":100,"max":1000,"available":[400,500,600,700,800]},"italics":{"kind":"variable","min":100,"max":1000},"axes":{"opsz":[9,9,40],"wght":[100,400,1000]},"metrics":{"names":{"family":"DM Sans 9pt","fullName":"DM Sans 9pt Regular","postscriptName":"DMSans-9ptRegular"},"unitsPerEm":1000,"hhea":{"ascent":992,"descent":-310,"lineGap":0},"typo":{"ascent":992,"descent":-310,"lineGap":0},"win":{"ascent":1012,"descent":310},"useTypoMetrics":true,"metricTablesDisagree":false,"capHeight":700,"xHeight":526,"xWidthAvg":472,"zeroAdvance":656,"ratios":{"cap":0.7,"x":0.526,"xWidthAvg":0.472,"ascent":0.992,"descent":0.31,"lineGap":0},"axes":{"opsz":[9,9,40],"wght":[100,400,1000]},"weightClass":400,"italic":false,"glyphCount":270},"licence":{"id":"OFL-1.1","licensor":"Colophon Foundry","licensee":"n/a (open)","uses":["web","desktop","app"],"domains":"any","cap":null,"self_host":"allowed","modify":{"subset":true,"convert":true,"metric_override_css":"allowed","rename_required":false},"reserved_font_name":null,"term":{"type":"perpetual"},"proof":"https://raw.githubusercontent.com/google/fonts/main/ofl/dmsans/","checked":"2026-11-14"},"tab":"sans"},"work-sans":{"id":"work-sans","family":"Work Sans","shelf":"text","slots":["text","display"],"lucky":true,"category":"sans","fallback":"sans","provider":"google-fonts (self-hosted copy)","variable":true,"files":[{"style":"normal","file":"work-sans-latin-wght.woff2","weight":"100 900","unicodeRange":"U+0000-00FF, U+0131, U+0152-0153, U+02BB-02BC, U+02C6, U+02DA, U+02DC, U+0304, U+0308, U+0329, U+2000-206F, U+20AC, U+2122, U+2191, U+2193, U+2212, U+2215, U+FEFF, U+FFFD","bytes":50316},{"style":"italic","file":"work-sans-latin-wght-italic.woff2","weight":"100 900","unicodeRange":"U+0000-00FF, U+0131, U+0152-0153, U+02BB-02BC, U+02C6, U+02DA, U+02DC, U+0304, U+0308, U+0329, U+2000-206F, U+20AC, U+2122, U+2191, U+2193, U+2212, U+2215, U+FEFF, U+FFFD","bytes":48180,"metrics":{"hhea":{"ascent":930,"descent":-243,"lineGap":0},"typo":{"ascent":930,"descent":-243,"lineGap":0},"win":{"ascent":1105,"descent":343},"capHeight":660,"xHeight":500,"xWidthAvg":495}}],"weights":{"kind":"variable","min":100,"max":900,"available":[400,500,600,700,800]},"italics":{"kind":"variable","min":100,"max":900},"axes":{"wght":[100,400,900]},"metrics":{"names":{"family":"Work Sans","fullName":"Work Sans Regular","postscriptName":"WorkSans-Regular"},"unitsPerEm":1000,"hhea":{"ascent":930,"descent":-243,"lineGap":0},"typo":{"ascent":930,"descent":-243,"lineGap":0},"win":{"ascent":1105,"descent":343},"useTypoMetrics":true,"metricTablesDisagree":false,"capHeight":660,"xHeight":500,"xWidthAvg":501,"zeroAdvance":622,"ratios":{"cap":0.66,"x":0.5,"xWidthAvg":0.501,"ascent":0.93,"descent":0.243,"lineGap":0},"axes":{"wght":[100,400,900]},"weightClass":400,"italic":false,"glyphCount":348},"licence":{"id":"OFL-1.1","licensor":"Wei Huang","licensee":"n/a (open)","uses":["web","desktop","app"],"domains":"any","cap":null,"self_host":"allowed","modify":{"subset":true,"convert":true,"metric_override_css":"allowed","rename_required":false},"reserved_font_name":null,"term":{"type":"perpetual"},"proof":"https://raw.githubusercontent.com/google/fonts/main/ofl/worksans/","checked":"2026-11-14"},"tab":"sans"},"figtree":{"id":"figtree","family":"Figtree","shelf":"text","slots":["text","display"],"lucky":true,"category":"sans","fallback":"sans","provider":"google-fonts (self-hosted copy)","variable":true,"files":[{"style":"normal","file":"figtree-latin-wght.woff2","weight":"300 900","unicodeRange":"U+0000-00FF, U+0131, U+0152-0153, U+02BB-02BC, U+02C6, U+02DA, U+02DC, U+0304, U+0308, U+0329, U+2000-206F, U+20AC, U+2122, U+2191, U+2193, U+2212, U+2215, U+FEFF, U+FFFD","bytes":20156},{"style":"italic","file":"figtree-latin-wght-italic.woff2","weight":"300 900","unicodeRange":"U+0000-00FF, U+0131, U+0152-0153, U+02BB-02BC, U+02C6, U+02DA, U+02DC, U+0304, U+0308, U+0329, U+2000-206F, U+20AC, U+2122, U+2191, U+2193, U+2212, U+2215, U+FEFF, U+FFFD","bytes":20928,"metrics":{"hhea":{"ascent":950,"descent":-250,"lineGap":0},"typo":{"ascent":950,"descent":-250,"lineGap":0},"win":{"ascent":979,"descent":222},"capHeight":700,"xHeight":500,"xWidthAvg":449}}],"weights":{"kind":"variable","min":300,"max":900,"available":[400,500,600,700,800]},"italics":{"kind":"variable","min":300,"max":900},"axes":{"wght":[300,300,900]},"metrics":{"names":{"family":"Figtree Light","fullName":"Figtree Light","postscriptName":"Figtree-Light"},"unitsPerEm":1000,"hhea":{"ascent":950,"descent":-250,"lineGap":0},"typo":{"ascent":950,"descent":-250,"lineGap":0},"win":{"ascent":979,"descent":222},"useTypoMetrics":true,"metricTablesDisagree":false,"capHeight":700,"xHeight":500,"xWidthAvg":442,"zeroAdvance":638,"ratios":{"cap":0.7,"x":0.5,"xWidthAvg":0.442,"ascent":0.95,"descent":0.25,"lineGap":0},"axes":{"wght":[300,300,900]},"weightClass":300,"italic":false,"glyphCount":265},"licence":{"id":"OFL-1.1","licensor":"Erik Kennedy","licensee":"n/a (open)","uses":["web","desktop","app"],"domains":"any","cap":null,"self_host":"allowed","modify":{"subset":true,"convert":true,"metric_override_css":"allowed","rename_required":false},"reserved_font_name":null,"term":{"type":"perpetual"},"proof":"https://raw.githubusercontent.com/google/fonts/main/ofl/figtree/","checked":"2026-11-14"},"tab":"sans"},"ibm-plex-sans":{"id":"ibm-plex-sans","family":"IBM Plex Sans","shelf":"text","slots":["text","display"],"lucky":true,"category":"sans","fallback":"sans","provider":"google-fonts (self-hosted copy)","variable":true,"files":[{"style":"normal","file":"ibm-plex-sans-latin-wght.woff2","weight":"100 700","unicodeRange":"U+0000-00FF, U+0131, U+0152-0153, U+02BB-02BC, U+02C6, U+02DA, U+02DC, U+0304, U+0308, U+0329, U+2000-206F, U+20AC, U+2122, U+2191, U+2193, U+2212, U+2215, U+FEFF, U+FFFD","bytes":65488},{"style":"italic","file":"ibm-plex-sans-latin-wght-italic.woff2","weight":"100 700","unicodeRange":"U+0000-00FF, U+0131, U+0152-0153, U+02BB-02BC, U+02C6, U+02DA, U+02DC, U+0304, U+0308, U+0329, U+2000-206F, U+20AC, U+2122, U+2191, U+2193, U+2212, U+2215, U+FEFF, U+FFFD","bytes":75808,"metrics":{"hhea":{"ascent":1025,"descent":-275,"lineGap":0},"typo":{"ascent":1025,"descent":-275,"lineGap":0},"win":{"ascent":1120,"descent":275},"capHeight":698,"xHeight":516,"xWidthAvg":440}}],"weights":{"kind":"variable","min":100,"max":700,"available":[400,500,600,700]},"italics":{"kind":"variable","min":100,"max":700},"axes":{"wght":[100,400,700],"wdth":[75,100,100]},"metrics":{"names":{"family":"IBM Plex Sans","fullName":"IBM Plex Sans Regular","postscriptName":"IBMPlexSans-Regular"},"unitsPerEm":1000,"hhea":{"ascent":1025,"descent":-275,"lineGap":0},"typo":{"ascent":1025,"descent":-275,"lineGap":0},"win":{"ascent":1120,"descent":275},"useTypoMetrics":true,"metricTablesDisagree":false,"capHeight":698,"xHeight":516,"xWidthAvg":448,"zeroAdvance":600,"ratios":{"cap":0.698,"x":0.516,"xWidthAvg":0.448,"ascent":1.025,"descent":0.275,"lineGap":0},"axes":{"wght":[100,400,700],"wdth":[75,100,100]},"weightClass":400,"italic":false,"glyphCount":271},"licence":{"id":"OFL-1.1","licensor":"Mike Abbink, Bold Monday","licensee":"n/a (open)","uses":["web","desktop","app"],"domains":"any","cap":null,"self_host":"allowed","modify":{"subset":true,"convert":true,"metric_override_css":"allowed","rename_required":true},"reserved_font_name":"IBM Plex Sans","term":{"type":"perpetual"},"proof":"https://raw.githubusercontent.com/google/fonts/main/ofl/ibmplexsans/","checked":"2026-11-14"},"tab":"sans"},"rubik":{"id":"rubik","family":"Rubik","shelf":"text","slots":["text","display"],"lucky":true,"category":"sans","fallback":"sans","provider":"google-fonts (self-hosted copy)","variable":true,"files":[{"style":"normal","file":"rubik-latin-wght.woff2","weight":"300 900","unicodeRange":"U+0000-00FF, U+0131, U+0152-0153, U+02BB-02BC, U+02C6, U+02DA, U+02DC, U+0304, U+0308, U+0329, U+2000-206F, U+20AC, U+2122, U+2191, U+2193, U+2212, U+2215, U+FEFF, U+FFFD","bytes":35348},{"style":"italic","file":"rubik-latin-wght-italic.woff2","weight":"300 900","unicodeRange":"U+0000-00FF, U+0131, U+0152-0153, U+02BB-02BC, U+02C6, U+02DA, U+02DC, U+0304, U+0308, U+0329, U+2000-206F, U+20AC, U+2122, U+2191, U+2193, U+2212, U+2215, U+FEFF, U+FFFD","bytes":36616,"metrics":{"hhea":{"ascent":935,"descent":-250,"lineGap":0},"typo":{"ascent":935,"descent":-250,"lineGap":0},"win":{"ascent":1066,"descent":466},"capHeight":700,"xHeight":520,"xWidthAvg":456}}],"weights":{"kind":"variable","min":300,"max":900,"available":[400,500,600,700,800]},"italics":{"kind":"variable","min":300,"max":900},"axes":{"wght":[300,300,900]},"metrics":{"names":{"family":"Rubik Light","fullName":"Rubik Light","postscriptName":"Rubik-Light"},"unitsPerEm":1000,"hhea":{"ascent":935,"descent":-250,"lineGap":0},"typo":{"ascent":935,"descent":-250,"lineGap":0},"win":{"ascent":1066,"descent":466},"useTypoMetrics":true,"metricTablesDisagree":false,"capHeight":700,"xHeight":520,"xWidthAvg":454,"zeroAdvance":616,"ratios":{"cap":0.7,"x":0.52,"xWidthAvg":0.454,"ascent":0.935,"descent":0.25,"lineGap":0},"axes":{"wght":[300,300,900]},"weightClass":300,"italic":false,"glyphCount":293},"licence":{"id":"OFL-1.1","licensor":"Hubert and Fischer, Meir Sadan, Cyreal, Daniel Grumer, Omaima Dajani","licensee":"n/a (open)","uses":["web","desktop","app"],"domains":"any","cap":null,"self_host":"allowed","modify":{"subset":true,"convert":true,"metric_override_css":"allowed","rename_required":false},"reserved_font_name":null,"term":{"type":"perpetual"},"proof":"https://raw.githubusercontent.com/google/fonts/main/ofl/rubik/","checked":"2026-11-14"},"tab":"sans"},"lexend":{"id":"lexend","family":"Lexend","shelf":"text","slots":["text","display"],"lucky":true,"category":"sans","fallback":"sans","provider":"google-fonts (self-hosted copy)","variable":true,"files":[{"style":"normal","file":"lexend-latin-wght.woff2","weight":"100 900","unicodeRange":"U+0000-00FF, U+0131, U+0152-0153, U+02BB-02BC, U+02C6, U+02DA, U+02DC, U+0304, U+0308, U+0329, U+2000-206F, U+20AC, U+2122, U+2191, U+2193, U+2212, U+2215, U+FEFF, U+FFFD","bytes":39680}],"weights":{"kind":"variable","min":100,"max":900,"available":[400,500,600,700,800]},"italics":{"kind":"none","available":[]},"axes":{"wght":[100,400,900]},"metrics":{"names":{"family":"Lexend","fullName":"Lexend Regular","postscriptName":"Lexend-Regular"},"unitsPerEm":1000,"hhea":{"ascent":1000,"descent":-250,"lineGap":0},"typo":{"ascent":1000,"descent":-250,"lineGap":0},"win":{"ascent":1200,"descent":390},"useTypoMetrics":true,"metricTablesDisagree":false,"capHeight":700,"xHeight":525,"xWidthAvg":489,"zeroAdvance":607,"ratios":{"cap":0.7,"x":0.525,"xWidthAvg":0.489,"ascent":1,"descent":0.25,"lineGap":0},"axes":{"wght":[100,400,900]},"weightClass":400,"italic":false,"glyphCount":290},"licence":{"id":"OFL-1.1","licensor":"Bonnie Shaver-Troup, Thomas Jockin, Santiago Orozco, Héctor Gómez, Superunion","licensee":"n/a (open)","uses":["web","desktop","app"],"domains":"any","cap":null,"self_host":"allowed","modify":{"subset":true,"convert":true,"metric_override_css":"allowed","rename_required":true},"reserved_font_name":"Lexend","term":{"type":"perpetual"},"proof":"https://raw.githubusercontent.com/google/fonts/main/ofl/lexend/","checked":"2026-11-14"},"tab":"sans"},"lora":{"id":"lora","family":"Lora","shelf":"text","slots":["text","display"],"lucky":true,"category":"serif","fallback":"serif","provider":"google-fonts (self-hosted copy)","variable":true,"files":[{"style":"normal","file":"lora-latin-wght.woff2","weight":"400 700","unicodeRange":"U+0000-00FF, U+0131, U+0152-0153, U+02BB-02BC, U+02C6, U+02DA, U+02DC, U+0304, U+0308, U+0329, U+2000-206F, U+20AC, U+2122, U+2191, U+2193, U+2212, U+2215, U+FEFF, U+FFFD","bytes":37788},{"style":"italic","file":"lora-latin-wght-italic.woff2","weight":"400 700","unicodeRange":"U+0000-00FF, U+0131, U+0152-0153, U+02BB-02BC, U+02C6, U+02DA, U+02DC, U+0304, U+0308, U+0329, U+2000-206F, U+20AC, U+2122, U+2191, U+2193, U+2212, U+2215, U+FEFF, U+FFFD","bytes":40772,"metrics":{"hhea":{"ascent":1006,"descent":-274,"lineGap":0},"typo":{"ascent":1006,"descent":-274,"lineGap":0},"win":{"ascent":1206,"descent":294},"capHeight":700,"xHeight":500,"xWidthAvg":452}}],"weights":{"kind":"variable","min":400,"max":700,"available":[400,500,600,700]},"italics":{"kind":"variable","min":400,"max":700},"axes":{"wght":[400,400,700]},"metrics":{"names":{"family":"Lora","fullName":"Lora Regular","postscriptName":"Lora-Regular"},"unitsPerEm":1000,"hhea":{"ascent":1006,"descent":-274,"lineGap":0},"typo":{"ascent":1006,"descent":-274,"lineGap":0},"win":{"ascent":1206,"descent":294},"useTypoMetrics":true,"metricTablesDisagree":false,"capHeight":700,"xHeight":500,"xWidthAvg":467,"zeroAdvance":621,"ratios":{"cap":0.7,"x":0.5,"xWidthAvg":0.467,"ascent":1.006,"descent":0.274,"lineGap":0},"axes":{"wght":[400,400,700]},"weightClass":400,"italic":false,"glyphCount":282},"licence":{"id":"OFL-1.1","licensor":"Cyreal","licensee":"n/a (open)","uses":["web","desktop","app"],"domains":"any","cap":null,"self_host":"allowed","modify":{"subset":true,"convert":true,"metric_override_css":"allowed","rename_required":true},"reserved_font_name":"Lora","term":{"type":"perpetual"},"proof":"https://raw.githubusercontent.com/google/fonts/main/ofl/lora/","checked":"2026-11-14"},"tab":"serif"},"merriweather":{"id":"merriweather","family":"Merriweather","shelf":"text","slots":["text","display"],"lucky":true,"category":"serif","fallback":"serif","provider":"google-fonts (self-hosted copy)","variable":true,"files":[{"style":"normal","file":"merriweather-latin-wght.woff2","weight":"300 900","unicodeRange":"U+0000-00FF, U+0131, U+0152-0153, U+02BB-02BC, U+02C6, U+02DA, U+02DC, U+0304, U+0308, U+0329, U+2000-206F, U+20AC, U+2122, U+2191, U+2193, U+2212, U+2215, U+FEFF, U+FFFD","bytes":368920},{"style":"italic","file":"merriweather-latin-wght-italic.woff2","weight":"300 900","unicodeRange":"U+0000-00FF, U+0131, U+0152-0153, U+02BB-02BC, U+02C6, U+02DA, U+02DC, U+0304, U+0308, U+0329, U+2000-206F, U+20AC, U+2122, U+2191, U+2193, U+2212, U+2215, U+FEFF, U+FFFD","bytes":372140,"metrics":{"hhea":{"ascent":1968,"descent":-546,"lineGap":0},"typo":{"ascent":1968,"descent":-546,"lineGap":0},"win":{"ascent":2476,"descent":988},"capHeight":1486,"xHeight":1110,"xWidthAvg":896}}],"weights":{"kind":"variable","min":300,"max":900,"available":[400,500,600,700,800]},"italics":{"kind":"variable","min":300,"max":900},"axes":{"wght":[300,300,900],"wdth":[87,100,112],"opsz":[18,18,144]},"metrics":{"names":{"family":"Merriweather Light","fullName":"Merriweather Light","postscriptName":"Merriweather-Light"},"unitsPerEm":2000,"hhea":{"ascent":1968,"descent":-546,"lineGap":0},"typo":{"ascent":1968,"descent":-546,"lineGap":0},"win":{"ascent":2476,"descent":988},"useTypoMetrics":true,"metricTablesDisagree":false,"capHeight":1486,"xHeight":1110,"xWidthAvg":945,"zeroAdvance":1270,"ratios":{"cap":0.743,"x":0.555,"xWidthAvg":0.4725,"ascent":0.984,"descent":0.273,"lineGap":0},"axes":{"wght":[300,300,900],"wdth":[87,100,112],"opsz":[18,18,144]},"weightClass":300,"italic":false,"glyphCount":290},"licence":{"id":"OFL-1.1","licensor":"Sorkin Type","licensee":"n/a (open)","uses":["web","desktop","app"],"domains":"any","cap":null,"self_host":"allowed","modify":{"subset":true,"convert":true,"metric_override_css":"allowed","rename_required":true},"reserved_font_name":"Merriweather","term":{"type":"perpetual"},"proof":"https://raw.githubusercontent.com/google/fonts/main/ofl/merriweather/","checked":"2026-11-14"},"tab":"serif"},"literata":{"id":"literata","family":"Literata","shelf":"text","slots":["text","display"],"lucky":true,"category":"serif","fallback":"serif","provider":"google-fonts (self-hosted copy)","variable":true,"files":[{"style":"normal","file":"literata-latin-wght.woff2","weight":"200 900","unicodeRange":"U+0000-00FF, U+0131, U+0152-0153, U+02BB-02BC, U+02C6, U+02DA, U+02DC, U+0304, U+0308, U+0329, U+2000-206F, U+20AC, U+2122, U+2191, U+2193, U+2212, U+2215, U+FEFF, U+FFFD","bytes":110080},{"style":"italic","file":"literata-latin-wght-italic.woff2","weight":"200 900","unicodeRange":"U+0000-00FF, U+0131, U+0152-0153, U+02BB-02BC, U+02C6, U+02DA, U+02DC, U+0304, U+0308, U+0329, U+2000-206F, U+20AC, U+2122, U+2191, U+2193, U+2212, U+2215, U+FEFF, U+FFFD","bytes":113180,"metrics":{"hhea":{"ascent":1177,"descent":-308,"lineGap":0},"typo":{"ascent":1177,"descent":-308,"lineGap":0},"win":{"ascent":1177,"descent":308},"capHeight":700,"xHeight":507,"xWidthAvg":448}}],"weights":{"kind":"variable","min":200,"max":900,"available":[400,500,600,700,800]},"italics":{"kind":"variable","min":200,"max":900},"axes":{"opsz":[7,12,72],"wght":[200,400,900]},"metrics":{"names":{"family":"Literata","fullName":"Literata Regular","postscriptName":"Literata-Regular"},"unitsPerEm":1000,"hhea":{"ascent":1177,"descent":-308,"lineGap":0},"typo":{"ascent":1177,"descent":-308,"lineGap":0},"win":{"ascent":1177,"descent":308},"useTypoMetrics":true,"metricTablesDisagree":false,"capHeight":700,"xHeight":507,"xWidthAvg":476,"zeroAdvance":578,"ratios":{"cap":0.7,"x":0.507,"xWidthAvg":0.476,"ascent":1.177,"descent":0.308,"lineGap":0},"axes":{"opsz":[7,12,72],"wght":[200,400,900]},"weightClass":400,"italic":false,"glyphCount":300},"licence":{"id":"OFL-1.1","licensor":"TypeTogether","licensee":"n/a (open)","uses":["web","desktop","app"],"domains":"any","cap":null,"self_host":"allowed","modify":{"subset":true,"convert":true,"metric_override_css":"allowed","rename_required":false},"reserved_font_name":null,"term":{"type":"perpetual"},"proof":"https://raw.githubusercontent.com/google/fonts/main/ofl/literata/","checked":"2026-11-14"},"tab":"serif"},"crimson-pro":{"id":"crimson-pro","family":"Crimson Pro","shelf":"text","slots":["text","display"],"lucky":true,"category":"serif","fallback":"serif","provider":"google-fonts (self-hosted copy)","variable":true,"files":[{"style":"normal","file":"crimson-pro-latin-wght.woff2","weight":"200 900","unicodeRange":"U+0000-00FF, U+0131, U+0152-0153, U+02BB-02BC, U+02C6, U+02DA, U+02DC, U+0304, U+0308, U+0329, U+2000-206F, U+20AC, U+2122, U+2191, U+2193, U+2212, U+2215, U+FEFF, U+FFFD","bytes":48200},{"style":"italic","file":"crimson-pro-latin-wght-italic.woff2","weight":"200 900","unicodeRange":"U+0000-00FF, U+0131, U+0152-0153, U+02BB-02BC, U+02C6, U+02DA, U+02DC, U+0304, U+0308, U+0329, U+2000-206F, U+20AC, U+2122, U+2191, U+2193, U+2212, U+2215, U+FEFF, U+FFFD","bytes":51432,"metrics":{"hhea":{"ascent":918,"descent":-220,"lineGap":0},"typo":{"ascent":918,"descent":-220,"lineGap":0},"win":{"ascent":1006,"descent":295},"capHeight":587,"xHeight":430,"xWidthAvg":373}}],"weights":{"kind":"variable","min":200,"max":900,"available":[400,500,600,700,800]},"italics":{"kind":"variable","min":200,"max":900},"axes":{"wght":[200,400,900]},"metrics":{"names":{"family":"Crimson Pro","fullName":"Crimson Pro Regular","postscriptName":"CrimsonPro-Regular"},"unitsPerEm":1024,"hhea":{"ascent":918,"descent":-220,"lineGap":0},"typo":{"ascent":918,"descent":-220,"lineGap":0},"win":{"ascent":1006,"descent":295},"useTypoMetrics":true,"metricTablesDisagree":false,"capHeight":587,"xHeight":430,"xWidthAvg":407,"zeroAdvance":579,"ratios":{"cap":0.5732,"x":0.4199,"xWidthAvg":0.3975,"ascent":0.8965,"descent":0.2148,"lineGap":0},"axes":{"wght":[200,400,900]},"weightClass":400,"italic":false,"glyphCount":308},"licence":{"id":"OFL-1.1","licensor":"Jacques Le Bailly","licensee":"n/a (open)","uses":["web","desktop","app"],"domains":"any","cap":null,"self_host":"allowed","modify":{"subset":true,"convert":true,"metric_override_css":"allowed","rename_required":false},"reserved_font_name":null,"term":{"type":"perpetual"},"proof":"https://raw.githubusercontent.com/google/fonts/main/ofl/crimsonpro/","checked":"2026-11-14"},"tab":"serif"},"ibm-plex-serif":{"id":"ibm-plex-serif","family":"IBM Plex Serif","shelf":"text","slots":["text","display"],"lucky":true,"category":"serif","fallback":"serif","provider":"google-fonts (self-hosted copy)","variable":false,"files":[{"style":"normal","file":"ibm-plex-serif-latin-400.woff2","weight":"400","unicodeRange":"U+0000-00FF, U+0131, U+0152-0153, U+02BB-02BC, U+02C6, U+02DA, U+02DC, U+0304, U+0308, U+0329, U+2000-206F, U+20AC, U+2122, U+2191, U+2193, U+2212, U+2215, U+FEFF, U+FFFD","bytes":19580},{"style":"normal","file":"ibm-plex-serif-latin-500.woff2","weight":"500","unicodeRange":"U+0000-00FF, U+0131, U+0152-0153, U+02BB-02BC, U+02C6, U+02DA, U+02DC, U+0304, U+0308, U+0329, U+2000-206F, U+20AC, U+2122, U+2191, U+2193, U+2212, U+2215, U+FEFF, U+FFFD","bytes":20308,"metrics":{"hhea":{"ascent":1025,"descent":-275,"lineGap":0},"typo":{"ascent":1025,"descent":-275,"lineGap":0},"win":{"ascent":1150,"descent":286},"capHeight":698,"xHeight":520,"xWidthAvg":478}},{"style":"normal","file":"ibm-plex-serif-latin-600.woff2","weight":"600","unicodeRange":"U+0000-00FF, U+0131, U+0152-0153, U+02BB-02BC, U+02C6, U+02DA, U+02DC, U+0304, U+0308, U+0329, U+2000-206F, U+20AC, U+2122, U+2191, U+2193, U+2212, U+2215, U+FEFF, U+FFFD","bytes":20516,"metrics":{"hhea":{"ascent":1025,"descent":-275,"lineGap":0},"typo":{"ascent":1025,"descent":-275,"lineGap":0},"win":{"ascent":1150,"descent":286},"capHeight":698,"xHeight":522,"xWidthAvg":484}},{"style":"normal","file":"ibm-plex-serif-latin-700.woff2","weight":"700","unicodeRange":"U+0000-00FF, U+0131, U+0152-0153, U+02BB-02BC, U+02C6, U+02DA, U+02DC, U+0304, U+0308, U+0329, U+2000-206F, U+20AC, U+2122, U+2191, U+2193, U+2212, U+2215, U+FEFF, U+FFFD","bytes":19904,"metrics":{"hhea":{"ascent":1025,"descent":-275,"lineGap":0},"typo":{"ascent":1025,"descent":-275,"lineGap":0},"win":{"ascent":1150,"descent":286},"capHeight":698,"xHeight":524,"xWidthAvg":492}},{"style":"italic","file":"ibm-plex-serif-latin-400-italic.woff2","weight":"400","unicodeRange":"U+0000-00FF, U+0131, U+0152-0153, U+02BB-02BC, U+02C6, U+02DA, U+02DC, U+0304, U+0308, U+0329, U+2000-206F, U+20AC, U+2122, U+2191, U+2193, U+2212, U+2215, U+FEFF, U+FFFD","bytes":20900,"metrics":{"hhea":{"ascent":1025,"descent":-275,"lineGap":0},"typo":{"ascent":1025,"descent":-275,"lineGap":0},"win":{"ascent":1150,"descent":286},"capHeight":698,"xHeight":516,"xWidthAvg":420}},{"style":"italic","file":"ibm-plex-serif-latin-500-italic.woff2","weight":"500","unicodeRange":"U+0000-00FF, U+0131, U+0152-0153, U+02BB-02BC, U+02C6, U+02DA, U+02DC, U+0304, U+0308, U+0329, U+2000-206F, U+20AC, U+2122, U+2191, U+2193, U+2212, U+2215, U+FEFF, U+FFFD","bytes":21696,"metrics":{"hhea":{"ascent":1025,"descent":-275,"lineGap":0},"typo":{"ascent":1025,"descent":-275,"lineGap":0},"win":{"ascent":1150,"descent":286},"capHeight":698,"xHeight":520,"xWidthAvg":436}},{"style":"italic","file":"ibm-plex-serif-latin-600-italic.woff2","weight":"600","unicodeRange":"U+0000-00FF, U+0131, U+0152-0153, U+02BB-02BC, U+02C6, U+02DA, U+02DC, U+0304, U+0308, U+0329, U+2000-206F, U+20AC, U+2122, U+2191, U+2193, U+2212, U+2215, U+FEFF, U+FFFD","bytes":22016,"metrics":{"hhea":{"ascent":1025,"descent":-275,"lineGap":0},"typo":{"ascent":1025,"descent":-275,"lineGap":0},"win":{"ascent":1150,"descent":286},"capHeight":698,"xHeight":522,"xWidthAvg":446}},{"style":"italic","file":"ibm-plex-serif-latin-700-italic.woff2","weight":"700","unicodeRange":"U+0000-00FF, U+0131, U+0152-0153, U+02BB-02BC, U+02C6, U+02DA, U+02DC, U+0304, U+0308, U+0329, U+2000-206F, U+20AC, U+2122, U+2191, U+2193, U+2212, U+2215, U+FEFF, U+FFFD","bytes":21336,"metrics":{"hhea":{"ascent":1025,"descent":-275,"lineGap":0},"typo":{"ascent":1025,"descent":-275,"lineGap":0},"win":{"ascent":1150,"descent":286},"capHeight":698,"xHeight":524,"xWidthAvg":456}}],"weights":{"kind":"static","available":[400,500,600,700]},"italics":{"kind":"static","available":[400,500,600,700]},"axes":{},"metrics":{"names":{"family":"IBM Plex Serif","fullName":"IBM Plex Serif Regular","postscriptName":"IBMPlexSerif-Regular"},"unitsPerEm":1000,"hhea":{"ascent":1025,"descent":-275,"lineGap":0},"typo":{"ascent":1025,"descent":-275,"lineGap":0},"win":{"ascent":1150,"descent":286},"useTypoMetrics":false,"metricTablesDisagree":false,"capHeight":698,"xHeight":516,"xWidthAvg":469,"zeroAdvance":600,"ratios":{"cap":0.698,"x":0.516,"xWidthAvg":0.469,"ascent":1.025,"descent":0.275,"lineGap":0},"axes":{},"weightClass":400,"italic":false,"glyphCount":263},"licence":{"id":"OFL-1.1","licensor":"Mike Abbink, Bold Monday","licensee":"n/a (open)","uses":["web","desktop","app"],"domains":"any","cap":null,"self_host":"allowed","modify":{"subset":true,"convert":true,"metric_override_css":"allowed","rename_required":true},"reserved_font_name":"IBM Plex Serif","term":{"type":"perpetual"},"proof":"https://raw.githubusercontent.com/google/fonts/main/ofl/ibmplexserif/","checked":"2026-11-14"},"tab":"serif"},"gelasio":{"id":"gelasio","family":"Gelasio","shelf":"text","slots":["text","display"],"lucky":true,"category":"serif","fallback":"serif","provider":"google-fonts (self-hosted copy)","variable":true,"files":[{"style":"normal","file":"gelasio-latin-wght.woff2","weight":"400 700","unicodeRange":"U+0000-00FF, U+0131, U+0152-0153, U+02BB-02BC, U+02C6, U+02DA, U+02DC, U+0304, U+0308, U+0329, U+2000-206F, U+20AC, U+2122, U+2191, U+2193, U+2212, U+2215, U+FEFF, U+FFFD","bytes":34832},{"style":"italic","file":"gelasio-latin-wght-italic.woff2","weight":"400 700","unicodeRange":"U+0000-00FF, U+0131, U+0152-0153, U+02BB-02BC, U+02C6, U+02DA, U+02DC, U+0304, U+0308, U+0329, U+2000-206F, U+20AC, U+2122, U+2191, U+2193, U+2212, U+2215, U+FEFF, U+FFFD","bytes":40068,"metrics":{"hhea":{"ascent":1900,"descent":-700,"lineGap":0},"typo":{"ascent":1900,"descent":-700,"lineGap":0},"win":{"ascent":2600,"descent":800},"capHeight":1419,"xHeight":986,"xWidthAvg":919}}],"weights":{"kind":"variable","min":400,"max":700,"available":[400,500,600,700]},"italics":{"kind":"variable","min":400,"max":700},"axes":{"wght":[400,400,700]},"metrics":{"names":{"family":"Gelasio","fullName":"Gelasio Regular","postscriptName":"Gelasio-Regular"},"unitsPerEm":2048,"hhea":{"ascent":1900,"descent":-700,"lineGap":0},"typo":{"ascent":1900,"descent":-700,"lineGap":0},"win":{"ascent":2600,"descent":800},"useTypoMetrics":true,"metricTablesDisagree":false,"capHeight":1419,"xHeight":986,"xWidthAvg":901,"zeroAdvance":1257,"ratios":{"cap":0.6929,"x":0.4814,"xWidthAvg":0.4399,"ascent":0.9277,"descent":0.3418,"lineGap":0},"axes":{"wght":[400,400,700]},"weightClass":400,"italic":false,"glyphCount":310},"licence":{"id":"OFL-1.1","licensor":"Eben Sorkin","licensee":"n/a (open)","uses":["web","desktop","app"],"domains":"any","cap":null,"self_host":"allowed","modify":{"subset":true,"convert":true,"metric_override_css":"allowed","rename_required":false},"reserved_font_name":null,"term":{"type":"perpetual"},"proof":"https://raw.githubusercontent.com/google/fonts/main/ofl/gelasio/","checked":"2026-11-14"},"tab":"serif"},"bodoni-moda":{"id":"bodoni-moda","family":"Bodoni Moda","shelf":"display-classic","slots":["display"],"lucky":true,"category":"serif","fallback":"serif","provider":"google-fonts (self-hosted copy)","variable":true,"files":[{"style":"normal","file":"bodoni-moda-latin-wght.woff2","weight":"400 900","unicodeRange":"U+0000-00FF, U+0131, U+0152-0153, U+02BB-02BC, U+02C6, U+02DA, U+02DC, U+0304, U+0308, U+0329, U+2000-206F, U+20AC, U+2122, U+2191, U+2193, U+2212, U+2215, U+FEFF, U+FFFD","bytes":46260},{"style":"italic","file":"bodoni-moda-latin-wght-italic.woff2","weight":"400 900","unicodeRange":"U+0000-00FF, U+0131, U+0152-0153, U+02BB-02BC, U+02C6, U+02DA, U+02DC, U+0304, U+0308, U+0329, U+2000-206F, U+20AC, U+2122, U+2191, U+2193, U+2212, U+2215, U+FEFF, U+FFFD","bytes":53756,"metrics":{"hhea":{"ascent":2250,"descent":-800,"lineGap":0},"typo":{"ascent":2250,"descent":-800,"lineGap":0},"win":{"ascent":2250,"descent":800},"capHeight":1500,"xHeight":920,"xWidthAvg":864}}],"weights":{"kind":"variable","min":400,"max":900,"available":[400,500,600,700,800]},"italics":{"kind":"variable","min":400,"max":900},"axes":{"wght":[400,400,900],"opsz":[6,11,96]},"metrics":{"names":{"family":"Bodoni Moda","fullName":"Bodoni Moda Regular","postscriptName":"BodoniModa-Regular"},"unitsPerEm":2000,"hhea":{"ascent":2250,"descent":-800,"lineGap":0},"typo":{"ascent":2250,"descent":-800,"lineGap":0},"win":{"ascent":2250,"descent":800},"useTypoMetrics":true,"metricTablesDisagree":false,"capHeight":1500,"xHeight":920,"xWidthAvg":923,"zeroAdvance":1239,"ratios":{"cap":0.75,"x":0.46,"xWidthAvg":0.4615,"ascent":1.125,"descent":0.4,"lineGap":0},"axes":{"wght":[400,400,900],"opsz":[6,11,96]},"weightClass":400,"italic":false,"glyphCount":250},"licence":{"id":"OFL-1.1","licensor":"Owen Earl","licensee":"n/a (open)","uses":["web","desktop","app"],"domains":"any","cap":null,"self_host":"allowed","modify":{"subset":true,"convert":true,"metric_override_css":"allowed","rename_required":false},"reserved_font_name":null,"term":{"type":"perpetual"},"proof":"https://raw.githubusercontent.com/google/fonts/main/ofl/bodonimoda/","checked":"2026-11-14"},"tab":"serif"},"dm-serif-display":{"id":"dm-serif-display","family":"DM Serif Display","shelf":"display-classic","slots":["display"],"lucky":true,"category":"serif","fallback":"serif","provider":"google-fonts (self-hosted copy)","variable":false,"files":[{"style":"normal","file":"dm-serif-display-latin-400.woff2","weight":"400","unicodeRange":"U+0000-00FF, U+0131, U+0152-0153, U+02BB-02BC, U+02C6, U+02DA, U+02DC, U+0304, U+0308, U+0329, U+2000-206F, U+20AC, U+2122, U+2191, U+2193, U+2212, U+2215, U+FEFF, U+FFFD","bytes":24744},{"style":"italic","file":"dm-serif-display-latin-400-italic.woff2","weight":"400","unicodeRange":"U+0000-00FF, U+0131, U+0152-0153, U+02BB-02BC, U+02C6, U+02DA, U+02DC, U+0304, U+0308, U+0329, U+2000-206F, U+20AC, U+2122, U+2191, U+2193, U+2212, U+2215, U+FEFF, U+FFFD","bytes":24572,"metrics":{"hhea":{"ascent":1036,"descent":-335,"lineGap":0},"typo":{"ascent":1036,"descent":-335,"lineGap":0},"win":{"ascent":1036,"descent":335},"capHeight":660,"xHeight":481,"xWidthAvg":428}}],"weights":{"kind":"static","available":[400]},"italics":{"kind":"static","available":[400]},"axes":{},"metrics":{"names":{"family":"DM Serif Display","fullName":"DM Serif Display Regular","postscriptName":"DMSerifDisplay-Regular"},"unitsPerEm":1000,"hhea":{"ascent":1036,"descent":-335,"lineGap":0},"typo":{"ascent":1036,"descent":-335,"lineGap":0},"win":{"ascent":1036,"descent":335},"useTypoMetrics":false,"metricTablesDisagree":false,"capHeight":660,"xHeight":481,"xWidthAvg":445,"zeroAdvance":502,"ratios":{"cap":0.66,"x":0.481,"xWidthAvg":0.445,"ascent":1.036,"descent":0.335,"lineGap":0},"axes":{},"weightClass":400,"italic":false,"glyphCount":241},"licence":{"id":"OFL-1.1","licensor":"Colophon Foundry","licensee":"n/a (open)","uses":["web","desktop","app"],"domains":"any","cap":null,"self_host":"allowed","modify":{"subset":true,"convert":true,"metric_override_css":"allowed","rename_required":true},"reserved_font_name":"DM Serif Display","term":{"type":"perpetual"},"proof":"https://raw.githubusercontent.com/google/fonts/main/ofl/dmserifdisplay/","checked":"2026-11-14"},"tab":"serif"},"oswald":{"id":"oswald","family":"Oswald","shelf":"decorative","slots":["display"],"lucky":false,"category":"sans","fallback":"sans","provider":"google-fonts (self-hosted copy)","variable":true,"files":[{"style":"normal","file":"oswald-latin-wght.woff2","weight":"200 700","unicodeRange":"U+0000-00FF, U+0131, U+0152-0153, U+02BB-02BC, U+02C6, U+02DA, U+02DC, U+0304, U+0308, U+0329, U+2000-206F, U+20AC, U+2122, U+2191, U+2193, U+2212, U+2215, U+FEFF, U+FFFD","bytes":28488}],"weights":{"kind":"variable","min":200,"max":700,"available":[400,500,600,700]},"italics":{"kind":"none","available":[]},"axes":{"wght":[200,400,700]},"metrics":{"names":{"family":"Oswald","fullName":"Oswald Regular","postscriptName":"Oswald-Regular"},"unitsPerEm":1000,"hhea":{"ascent":1193,"descent":-289,"lineGap":0},"typo":{"ascent":1193,"descent":-289,"lineGap":0},"win":{"ascent":1325,"descent":377},"useTypoMetrics":true,"metricTablesDisagree":false,"capHeight":810,"xHeight":578,"xWidthAvg":362,"zeroAdvance":517,"ratios":{"cap":0.81,"x":0.578,"xWidthAvg":0.362,"ascent":1.193,"descent":0.289,"lineGap":0},"axes":{"wght":[200,400,700]},"weightClass":400,"italic":false,"glyphCount":241},"licence":{"id":"OFL-1.1","licensor":"Vernon Adams, Kalapi Gajjar, Cyreal","licensee":"n/a (open)","uses":["web","desktop","app"],"domains":"any","cap":null,"self_host":"allowed","modify":{"subset":true,"convert":true,"metric_override_css":"allowed","rename_required":false},"reserved_font_name":null,"term":{"type":"perpetual"},"proof":"https://raw.githubusercontent.com/google/fonts/main/ofl/oswald/","checked":"2026-11-14"},"tab":"decorative"},"archivo-black":{"id":"archivo-black","family":"Archivo Black","shelf":"decorative","slots":["display"],"lucky":false,"category":"sans","fallback":"sans","provider":"google-fonts (self-hosted copy)","variable":false,"files":[{"style":"normal","file":"archivo-black-latin-400.woff2","weight":"400","unicodeRange":"U+0000-00FF, U+0131, U+0152-0153, U+02BB-02BC, U+02C6, U+02DA, U+02DC, U+0304, U+0308, U+0329, U+2000-206F, U+20AC, U+2122, U+2191, U+2193, U+2212, U+2215, U+FEFF, U+FFFD","bytes":18604}],"weights":{"kind":"static","available":[400]},"italics":{"kind":"none","available":[]},"axes":{},"metrics":{"names":{"family":"Archivo Black","fullName":"Archivo Black Regular","postscriptName":"ArchivoBlack-Regular"},"unitsPerEm":1000,"hhea":{"ascent":878,"descent":-210,"lineGap":0},"typo":{"ascent":878,"descent":-210,"lineGap":0},"win":{"ascent":1035,"descent":312},"useTypoMetrics":false,"metricTablesDisagree":false,"capHeight":688,"xHeight":528,"xWidthAvg":552,"zeroAdvance":667,"ratios":{"cap":0.688,"x":0.528,"xWidthAvg":0.552,"ascent":0.878,"descent":0.21,"lineGap":0},"axes":{},"weightClass":400,"italic":false,"glyphCount":231},"licence":{"id":"OFL-1.1","licensor":"Omnibus-Type","licensee":"n/a (open)","uses":["web","desktop","app"],"domains":"any","cap":null,"self_host":"allowed","modify":{"subset":true,"convert":true,"metric_override_css":"allowed","rename_required":false},"reserved_font_name":null,"term":{"type":"perpetual"},"proof":"https://raw.githubusercontent.com/google/fonts/main/ofl/archivoblack/","checked":"2026-11-14"},"tab":"decorative"},"abril-fatface":{"id":"abril-fatface","family":"Abril Fatface","shelf":"decorative","slots":["display"],"lucky":false,"category":"display","fallback":"sans","provider":"google-fonts (self-hosted copy)","variable":false,"files":[{"style":"normal","file":"abril-fatface-latin-400.woff2","weight":"400","unicodeRange":"U+0000-00FF, U+0131, U+0152-0153, U+02BB-02BC, U+02C6, U+02DA, U+02DC, U+0304, U+0308, U+0329, U+2000-206F, U+20AC, U+2122, U+2191, U+2193, U+2212, U+2215, U+FEFF, U+FFFD","bytes":13156}],"weights":{"kind":"static","available":[400]},"italics":{"kind":"none","available":[]},"axes":{},"metrics":{"names":{"family":"Abril Fatface","fullName":"Abril Fatface","postscriptName":"AbrilFatface-Regular"},"unitsPerEm":1000,"hhea":{"ascent":1058,"descent":-291,"lineGap":0},"typo":{"ascent":1058,"descent":-291,"lineGap":0},"win":{"ascent":1058,"descent":291},"useTypoMetrics":false,"metricTablesDisagree":false,"capHeight":700,"xHeight":476,"xWidthAvg":456,"zeroAdvance":664,"ratios":{"cap":0.7,"x":0.476,"xWidthAvg":0.456,"ascent":1.058,"descent":0.291,"lineGap":0},"axes":{},"weightClass":400,"italic":false,"glyphCount":229},"licence":{"id":"OFL-1.1","licensor":"TypeTogether","licensee":"n/a (open)","uses":["web","desktop","app"],"domains":"any","cap":null,"self_host":"allowed","modify":{"subset":true,"convert":true,"metric_override_css":"allowed","rename_required":true},"reserved_font_name":"Abril Fatface","term":{"type":"perpetual"},"proof":"https://raw.githubusercontent.com/google/fonts/main/ofl/abrilfatface/","checked":"2026-11-14"},"tab":"decorative"},"alfa-slab-one":{"id":"alfa-slab-one","family":"Alfa Slab One","shelf":"decorative","slots":["display"],"lucky":false,"category":"display","fallback":"sans","provider":"google-fonts (self-hosted copy)","variable":false,"files":[{"style":"normal","file":"alfa-slab-one-latin-400.woff2","weight":"400","unicodeRange":"U+0000-00FF, U+0131, U+0152-0153, U+02BB-02BC, U+02C6, U+02DA, U+02DC, U+0304, U+0308, U+0329, U+2000-206F, U+20AC, U+2122, U+2191, U+2193, U+2212, U+2215, U+FEFF, U+FFFD","bytes":19052}],"weights":{"kind":"static","available":[400]},"italics":{"kind":"none","available":[]},"axes":{},"metrics":{"names":{"family":"Alfa Slab One","fullName":"Alfa Slab One Regular","postscriptName":"AlfaSlabOne-Regular"},"unitsPerEm":1000,"hhea":{"ascent":1036,"descent":-333,"lineGap":0},"typo":{"ascent":1036,"descent":-333,"lineGap":0},"win":{"ascent":1238,"descent":327},"useTypoMetrics":true,"metricTablesDisagree":false,"capHeight":778,"xHeight":556,"xWidthAvg":536,"zeroAdvance":732,"ratios":{"cap":0.778,"x":0.556,"xWidthAvg":0.536,"ascent":1.036,"descent":0.333,"lineGap":0},"axes":{},"weightClass":400,"italic":false,"glyphCount":277},"licence":{"id":"OFL-1.1","licensor":"JM Solé","licensee":"n/a (open)","uses":["web","desktop","app"],"domains":"any","cap":null,"self_host":"allowed","modify":{"subset":true,"convert":true,"metric_override_css":"allowed","rename_required":true},"reserved_font_name":"Alfa Slab One","term":{"type":"perpetual"},"proof":"https://raw.githubusercontent.com/google/fonts/main/ofl/alfaslabone/","checked":"2026-11-14"},"tab":"decorative"},"pacifico":{"id":"pacifico","family":"Pacifico","shelf":"decorative","slots":["display"],"lucky":false,"category":"sans","fallback":"sans","provider":"google-fonts (self-hosted copy)","variable":false,"files":[{"style":"normal","file":"pacifico-latin-400.woff2","weight":"400","unicodeRange":"U+0000-00FF, U+0131, U+0152-0153, U+02BB-02BC, U+02C6, U+02DA, U+02DC, U+0304, U+0308, U+0329, U+2000-206F, U+20AC, U+2122, U+2191, U+2193, U+2212, U+2215, U+FEFF, U+FFFD","bytes":32280}],"weights":{"kind":"static","available":[400]},"italics":{"kind":"none","available":[]},"axes":{},"metrics":{"names":{"family":"Pacifico","fullName":"Pacifico Regular","postscriptName":"Pacifico-Regular"},"unitsPerEm":1000,"hhea":{"ascent":1303,"descent":-453,"lineGap":0},"typo":{"ascent":1303,"descent":-453,"lineGap":0},"win":{"ascent":1478,"descent":457},"useTypoMetrics":true,"metricTablesDisagree":false,"capHeight":840,"xHeight":460,"xWidthAvg":409,"zeroAdvance":543,"ratios":{"cap":0.84,"x":0.46,"xWidthAvg":0.409,"ascent":1.303,"descent":0.453,"lineGap":0},"axes":{},"weightClass":400,"italic":false,"glyphCount":323},"licence":{"id":"OFL-1.1","licensor":"Vernon Adams, Jacques Le Bailly, Botjo Nikoltchev, Ani Petrova","licensee":"n/a (open)","uses":["web","desktop","app"],"domains":"any","cap":null,"self_host":"allowed","modify":{"subset":true,"convert":true,"metric_override_css":"allowed","rename_required":false},"reserved_font_name":null,"term":{"type":"perpetual"},"proof":"https://raw.githubusercontent.com/google/fonts/main/ofl/pacifico/","checked":"2026-11-14"},"tab":"decorative"},"caveat":{"id":"caveat","family":"Caveat","shelf":"decorative","slots":["display"],"lucky":false,"category":"sans","fallback":"sans","provider":"google-fonts (self-hosted copy)","variable":true,"files":[{"style":"normal","file":"caveat-latin-wght.woff2","weight":"400 700","unicodeRange":"U+0000-00FF, U+0131, U+0152-0153, U+02BB-02BC, U+02C6, U+02DA, U+02DC, U+0304, U+0308, U+0329, U+2000-206F, U+20AC, U+2122, U+2191, U+2193, U+2212, U+2215, U+FEFF, U+FFFD","bytes":74932}],"weights":{"kind":"variable","min":400,"max":700,"available":[400,500,600,700]},"italics":{"kind":"none","available":[]},"axes":{"wght":[400,400,700]},"metrics":{"names":{"family":"Caveat","fullName":"Caveat Regular","postscriptName":"Caveat-Regular"},"unitsPerEm":1000,"hhea":{"ascent":960,"descent":-300,"lineGap":0},"typo":{"ascent":960,"descent":-300,"lineGap":0},"win":{"ascent":974,"descent":315},"useTypoMetrics":true,"metricTablesDisagree":false,"capHeight":610,"xHeight":400,"xWidthAvg":338,"zeroAdvance":450,"ratios":{"cap":0.61,"x":0.4,"xWidthAvg":0.338,"ascent":0.96,"descent":0.3,"lineGap":0},"axes":{"wght":[400,400,700]},"weightClass":400,"italic":false,"glyphCount":352},"licence":{"id":"OFL-1.1","licensor":"Impallari Type","licensee":"n/a (open)","uses":["web","desktop","app"],"domains":"any","cap":null,"self_host":"allowed","modify":{"subset":true,"convert":true,"metric_override_css":"allowed","rename_required":false},"reserved_font_name":null,"term":{"type":"perpetual"},"proof":"https://raw.githubusercontent.com/google/fonts/main/ofl/caveat/","checked":"2026-11-14"},"tab":"decorative"},"permanent-marker":{"id":"permanent-marker","family":"Permanent Marker","shelf":"decorative","slots":["display"],"lucky":false,"category":"sans","fallback":"sans","provider":"google-fonts (self-hosted copy)","variable":false,"files":[{"style":"normal","file":"permanent-marker-latin-400.woff2","weight":"400","unicodeRange":"U+0000-00FF, U+0131, U+0152-0153, U+02BB-02BC, U+02C6, U+02DA, U+02DC, U+0304, U+0308, U+0329, U+2000-206F, U+20AC, U+2122, U+2191, U+2193, U+2212, U+2215, U+FEFF, U+FFFD","bytes":29564}],"weights":{"kind":"static","available":[400]},"italics":{"kind":"none","available":[]},"axes":{},"metrics":{"names":{"family":"Permanent Marker","fullName":"Permanent Marker Regular","postscriptName":"PermanentMarker-Regular"},"unitsPerEm":1024,"hhea":{"ascent":1136,"descent":-325,"lineGap":31},"typo":{"ascent":622,"descent":-61,"lineGap":61},"win":{"ascent":1136,"descent":325},"useTypoMetrics":false,"metricTablesDisagree":true,"capHeight":758,"xHeight":625,"xWidthAvg":518,"zeroAdvance":703,"ratios":{"cap":0.7402,"x":0.6104,"xWidthAvg":0.5059,"ascent":1.1094,"descent":0.3174,"lineGap":0.0303},"axes":{},"weightClass":400,"italic":false,"glyphCount":215},"licence":{"id":"Apache-2.0","licensor":"Font Diner","licensee":"n/a (open)","uses":["web","desktop","app"],"domains":"any","cap":null,"self_host":"allowed","modify":{"subset":true,"convert":true,"metric_override_css":"allowed","rename_required":false},"reserved_font_name":null,"term":{"type":"perpetual"},"proof":"https://raw.githubusercontent.com/google/fonts/main/apache/permanentmarker/","checked":"2026-11-14"},"tab":"decorative"},"fredoka":{"id":"fredoka","family":"Fredoka","shelf":"decorative","slots":["display"],"lucky":false,"category":"sans","fallback":"sans","provider":"google-fonts (self-hosted copy)","variable":true,"files":[{"style":"normal","file":"fredoka-latin-wght.woff2","weight":"300 700","unicodeRange":"U+0000-00FF, U+0131, U+0152-0153, U+02BB-02BC, U+02C6, U+02DA, U+02DC, U+0304, U+0308, U+0329, U+2000-206F, U+20AC, U+2122, U+2191, U+2193, U+2212, U+2215, U+FEFF, U+FFFD","bytes":67820}],"weights":{"kind":"variable","min":300,"max":700,"available":[400,500,600,700]},"italics":{"kind":"none","available":[]},"axes":{"wght":[300,300,700],"wdth":[75,100,125]},"metrics":{"names":{"family":"Fredoka Light","fullName":"Fredoka Light","postscriptName":"Fredoka-Light"},"unitsPerEm":1000,"hhea":{"ascent":974,"descent":-236,"lineGap":0},"typo":{"ascent":974,"descent":-236,"lineGap":0},"win":{"ascent":999,"descent":252},"useTypoMetrics":true,"metricTablesDisagree":false,"capHeight":700,"xHeight":500,"xWidthAvg":451,"zeroAdvance":594,"ratios":{"cap":0.7,"x":0.5,"xWidthAvg":0.451,"ascent":0.974,"descent":0.236,"lineGap":0},"axes":{"wght":[300,300,700],"wdth":[75,100,125]},"weightClass":300,"italic":false,"glyphCount":230},"licence":{"id":"OFL-1.1","licensor":"Milena Brandão, Hafontia","licensee":"n/a (open)","uses":["web","desktop","app"],"domains":"any","cap":null,"self_host":"allowed","modify":{"subset":true,"convert":true,"metric_override_css":"allowed","rename_required":false},"reserved_font_name":null,"term":{"type":"perpetual"},"proof":"https://raw.githubusercontent.com/google/fonts/main/ofl/fredoka/","checked":"2026-11-14"},"tab":"decorative"},"lilita-one":{"id":"lilita-one","family":"Lilita One","shelf":"decorative","slots":["display"],"lucky":false,"category":"display","fallback":"sans","provider":"google-fonts (self-hosted copy)","variable":false,"files":[{"style":"normal","file":"lilita-one-latin-400.woff2","weight":"400","unicodeRange":"U+0000-00FF, U+0131, U+0152-0153, U+02BB-02BC, U+02C6, U+02DA, U+02DC, U+0304, U+0308, U+0329, U+2000-206F, U+20AC, U+2122, U+2191, U+2193, U+2212, U+2215, U+FEFF, U+FFFD","bytes":10672}],"weights":{"kind":"static","available":[400]},"italics":{"kind":"none","available":[]},"axes":{},"metrics":{"names":{"family":"Lilita One","fullName":"Lilita One","postscriptName":"LilitaOne"},"unitsPerEm":1000,"hhea":{"ascent":923,"descent":-220,"lineGap":0},"typo":{"ascent":922,"descent":-219,"lineGap":0},"win":{"ascent":923,"descent":220},"useTypoMetrics":false,"metricTablesDisagree":true,"capHeight":704,"xHeight":506,"xWidthAvg":422,"zeroAdvance":639,"ratios":{"cap":0.704,"x":0.506,"xWidthAvg":0.422,"ascent":0.923,"descent":0.22,"lineGap":0},"axes":{},"weightClass":400,"italic":false,"glyphCount":214},"licence":{"id":"OFL-1.1","licensor":"Juan Montoreano","licensee":"n/a (open)","uses":["web","desktop","app"],"domains":"any","cap":null,"self_host":"allowed","modify":{"subset":true,"convert":true,"metric_override_css":"allowed","rename_required":true},"reserved_font_name":"Lilita One","term":{"type":"perpetual"},"proof":"https://raw.githubusercontent.com/google/fonts/main/ofl/lilitaone/","checked":"2026-11-14"},"tab":"decorative"},"bungee":{"id":"bungee","family":"Bungee","shelf":"decorative","slots":["display"],"lucky":false,"category":"display","fallback":"sans","provider":"google-fonts (self-hosted copy)","variable":false,"files":[{"style":"normal","file":"bungee-latin-400.woff2","weight":"400","unicodeRange":"U+0000-00FF, U+0131, U+0152-0153, U+02BB-02BC, U+02C6, U+02DA, U+02DC, U+0304, U+0308, U+0329, U+2000-206F, U+20AC, U+2122, U+2191, U+2193, U+2212, U+2215, U+FEFF, U+FFFD","bytes":14344}],"weights":{"kind":"static","available":[400]},"italics":{"kind":"none","available":[]},"axes":{},"metrics":{"names":{"family":"Bungee","fullName":"Bungee Regular","postscriptName":"Bungee-Regular"},"unitsPerEm":1000,"hhea":{"ascent":1020,"descent":-300,"lineGap":0},"typo":{"ascent":1020,"descent":-300,"lineGap":0},"win":{"ascent":1647,"descent":927},"useTypoMetrics":true,"metricTablesDisagree":false,"capHeight":720,"xHeight":500,"xWidthAvg":618,"zeroAdvance":727,"ratios":{"cap":0.72,"x":0.5,"xWidthAvg":0.618,"ascent":1.02,"descent":0.3,"lineGap":0},"axes":{},"weightClass":400,"italic":false,"glyphCount":346},"licence":{"id":"OFL-1.1","licensor":"David Jonathan Ross","licensee":"n/a (open)","uses":["web","desktop","app"],"domains":"any","cap":null,"self_host":"allowed","modify":{"subset":true,"convert":true,"metric_override_css":"allowed","rename_required":false},"reserved_font_name":null,"term":{"type":"perpetual"},"proof":"https://raw.githubusercontent.com/google/fonts/main/ofl/bungee/","checked":"2026-11-14"},"tab":"decorative"}},"systemFallbacks":{"sans":{"family":"Arial","local":["Arial","ArialMT"],"localItalic":["Arial Italic","Arial-ItalicMT"],"metrics":{"names":{"family":"Arial","fullName":"Arial","postscriptName":"ArialMT"},"unitsPerEm":2048,"hhea":{"ascent":1854,"descent":-434,"lineGap":67},"typo":{"ascent":1491,"descent":-431,"lineGap":307},"win":{"ascent":1854,"descent":434},"useTypoMetrics":false,"metricTablesDisagree":true,"capHeight":1467,"xHeight":1062,"xWidthAvg":905,"zeroAdvance":1139,"ratios":{"cap":0.7163,"x":0.5186,"xWidthAvg":0.4419,"ascent":0.9053,"descent":0.2119,"lineGap":0.0327},"axes":{},"weightClass":400,"italic":false,"glyphCount":4652},"measuredOn":"this machine (Windows 11)"},"serif":{"family":"Times New Roman","local":["Times New Roman","TimesNewRomanPSMT"],"localItalic":["Times New Roman Italic","TimesNewRomanPS-ItalicMT"],"metrics":{"names":{"family":"Times New Roman","fullName":"Times New Roman","postscriptName":"TimesNewRomanPSMT"},"unitsPerEm":2048,"hhea":{"ascent":1825,"descent":-443,"lineGap":87},"typo":{"ascent":1420,"descent":-442,"lineGap":307},"win":{"ascent":1825,"descent":443},"useTypoMetrics":false,"metricTablesDisagree":true,"capHeight":1356,"xHeight":916,"xWidthAvg":820,"zeroAdvance":1024,"ratios":{"cap":0.6621,"x":0.4473,"xWidthAvg":0.4004,"ascent":0.8911,"descent":0.2163,"lineGap":0.0425},"axes":{},"weightClass":400,"italic":false,"glyphCount":4732},"measuredOn":"this machine (Windows 11)"},"mono":{"family":"Courier New","local":["Courier New","CourierNewPSMT"],"localItalic":["Courier New Italic","CourierNewPS-ItalicMT"],"metrics":{"names":{"family":"Courier New","fullName":"Courier New","postscriptName":"CourierNewPSMT"},"unitsPerEm":2048,"hhea":{"ascent":1705,"descent":-615,"lineGap":0},"typo":{"ascent":1255,"descent":-386,"lineGap":0},"win":{"ascent":1705,"descent":615},"useTypoMetrics":false,"metricTablesDisagree":true,"capHeight":1170,"xHeight":866,"xWidthAvg":1229,"zeroAdvance":1229,"ratios":{"cap":0.5713,"x":0.4229,"xWidthAvg":0.6001,"ascent":0.8325,"descent":0.3003,"lineGap":0},"axes":{},"weightClass":400,"italic":false,"glyphCount":3767},"measuredOn":"this machine (Windows 11)"}}};
  root.FontdantLibrary = lib;
  if (typeof module !== 'undefined' && module.exports) module.exports = lib;
})(typeof window !== 'undefined' ? window : globalThis);

/* ── fontdant/src/fontface.js ── */
/* fontdant · font faces: the fit aliases and the metric-matched fallbacks
   For a look's three faces this emits the @font-face rules a page needs (proposal §5):
     1. one alias per font × slot, "<Family> fd-<slot>", with size-adjust = slot target ÷ (font metric ÷ UPM),
        so swapping the family keeps cap height (display slot) or x-height (text, mono) and, with the roles'
        explicit unitless leading, the line boxes;
     2. one metric-matched local() fallback per alias, "<Family> fd-<slot> fallback", the capsize / next/font
        method: size-adjust from average character width, then ascent/descent/line-gap overrides computed
        against the adjusted em, so the swap from fallback to web font does not jump (Chrome, Firefox; Safari
        ignores the three overrides until 27.4/28).
   A recipe's own fonts (Add a font: fontdant.fonts, scoped to that client) sit beside the library: use(fonts)
   registers them, and every function that takes a look registers look.fonts first. Their files carry a full
   `src` (a URL the project serves, or a data: URL) instead of a library path.
   Licence gate (proposal §5.8): a font whose licence forbids metric-override CSS gets no size-adjust (k = 1).
   A look may also turn the fit off for a slot (look.fit = { display: false }): that slot's face renders at its
   natural size (k = 1), for a project whose sizes were drawn for that face (a site whose headings were drawn for Alegreya).
   Pure logic, no DOM. Plain script (window.FontdantFonts) or require()-able. Needs FontdantTokens and
   FontdantLibrary (dist/library.js) on the same root. */
(function (root) {
  'use strict';
  function T() { return root.FontdantTokens; }
  function L() { return root.FontdantLibrary; }
  var SLOTS = ['display', 'text', 'mono'];
  function pct(x) { return (Math.round(x * 10000) / 100) + '%'; }
  function q(s) { return '"' + String(s).replace(/"/g, '\\"') + '"'; }

  /* The target a slot normalises to: {metric, target}; a slot with matchFace borrows another slot's target. */
  function slotTarget(slot) {
    var f = T().faces[slot] && T().faces[slot].fit; if (!f) return null;
    if (f.matchFace) { var o = slotTarget(f.matchFace); return o ? { metric: o.metric, target: o.target, matchFace: f.matchFace } : null; }
    return { metric: f.metric, target: f.target };
  }
  function ratioFor(entry, metric) { var r = entry.metrics.ratios; return metric === 'cap-height' ? r.cap : r.x; }
  /* k: the size-adjust factor that puts this font's metric on the slot's target (1 = untouched). */
  function fitAllowed(entry) { var m = entry.licence && entry.licence.modify; return !(m && m.metric_override_css === 'forbidden'); }
  var fitOff = {};
  /* A look's fit switches: { display|text|mono: false } = that slot keeps its face's natural size. Every function
     that takes a look sets them (as it registers look.fonts); useFit(null) turns every fit back on. */
  function useFit(fit) { fitOff = {}; if (fit && typeof fit === 'object') SLOTS.forEach(function (s) { if (fit[s] === false) fitOff[s] = true; }); return api; }
  function fitOn(slot) { var t = slotTarget(slot), m = t && t.matchFace; return !fitOff[slot] && !(m && fitOff[m]); }
  function fitFactor(entry, slot) { var t = slotTarget(slot); if (!t || !fitAllowed(entry) || !fitOn(slot)) return 1; var r = ratioFor(entry, t.metric); return r ? t.target / r : 1; }
  function aliasName(entry, slot) { return entry.family + ' fd-' + slot; }
  function facesOf(look) {
    var d = (L() && L().defaultLook) || {}, out = {};
    SLOTS.forEach(function (s) { out[s] = (look && look.faces && look.faces[s]) || d[s] || null; });
    return out;
  }
  var client = {};
  function use(fonts) { client = fonts && typeof fonts === 'object' ? fonts : {}; return api; }
  function clientFonts() { return client; }
  function entryOf(id) { return (L() && L().fonts && L().fonts[id]) || (id && client[id]) || null; }
  function isClient(id) { return !!(id && client[id] && !(L() && L().fonts && L().fonts[id])); }
  var FORMAT = { woff2: 'woff2', woff: 'woff', ttf: 'truetype', otf: 'opentype' };
  function format(file) { var m = /\.(\w+)(\?|$)/.exec(file || ''); return FORMAT[m && m[1].toLowerCase()] || 'woff2'; }

  /* The font-family stack for a slot: alias, its fallback, the real family, the slot's generic stack. */
  function faceStack(fontId, slot) {
    var e = entryOf(fontId), generic = (T().faces[slot] && T().faces[slot].generic) || 'sans-serif';
    if (!e) return fontId ? q(fontId) + ', ' + generic : generic;
    // a font with no files (an Adobe Fonts kit) is loaded by its own name; the fallback only covers the wait
    if (!e.files || !e.files.length) return [q(e.family), q(aliasName(e, slot) + ' fallback')].join(', ') + ', ' + generic;
    return [q(aliasName(e, slot)), q(aliasName(e, slot) + ' fallback'), q(e.family)].join(', ') + ', ' + generic;
  }

  /* @font-face blocks for one font in one slot. opts: { baseUrl ('fonts'), display ('swap'|'optional'|'block') } */
  function faceBlocks(fontId, slot, opts) {
    opts = opts || {};
    var e = entryOf(fontId); if (!e) return { css: '', preloads: [], k: 1, alias: null };
    var base = (opts.baseUrl == null ? 'fonts' : opts.baseUrl).replace(/\/$/, '');
    var k = fitFactor(e, slot), alias = aliasName(e, slot);
    var display = opts.display || (T().faces[slot] && T().faces[slot].loading) || 'swap';
    var m = e.metrics, lines = [], preloads = [], hasItalic = false;
    e.files.forEach(function (f) {
      var italic = f.style === 'italic'; if (italic) hasItalic = true;
      var weight = e.weights.kind === 'variable' ? e.weights.min + ' ' + e.weights.max : f.weight;
      var url = f.src || base + '/' + e.id + '/' + f.file;
      if (!italic && !/^data:/.test(url)) preloads.push(url);   // italics load on demand; only the upright files are preloaded
      lines.push('@font-face {\n  font-family: ' + q(alias) + ';\n  src: url(' + q(url) + ') format("' + format(f.file || f.src) + '");\n  font-weight: ' + weight + ';\n  font-style: ' + (italic ? 'italic' : 'normal') + ';\n  font-display: ' + display + ';\n  size-adjust: ' + pct(k) + ';' + (f.unicodeRange ? '\n  unicode-range: ' + f.unicodeRange + ';' : '') + '\n}');
    });
    var fb = L().systemFallbacks && L().systemFallbacks[e.fallback];
    if (fb) {
      var fr = fb.metrics.ratios, s = k * (m.ratios.xWidthAvg / fr.xWidthAvg);   // width match, then the fit factor on top
      var overrides = '\n  size-adjust: ' + pct(s) + ';\n  ascent-override: ' + pct(k * m.ratios.ascent / s) + ';\n  descent-override: ' + pct(k * m.ratios.descent / s) + ';\n  line-gap-override: ' + pct(k * m.ratios.lineGap / s) + ';';
      lines.push('@font-face {\n  font-family: ' + q(alias + ' fallback') + ';\n  src: ' + fb.local.map(function (n) { return 'local(' + q(n) + ')'; }).join(', ') + ';\n  font-style: normal;' + overrides + '\n}');
      if (hasItalic && fb.localItalic && fb.localItalic.length) lines.push('@font-face {\n  font-family: ' + q(alias + ' fallback') + ';\n  src: ' + fb.localItalic.map(function (n) { return 'local(' + q(n) + ')'; }).join(', ') + ';\n  font-style: italic;' + overrides + '\n}');
    }
    return { css: lines.join('\n'), preloads: preloads, k: k, alias: alias, fallbackFactor: fb ? k * (m.ratios.xWidthAvg / fb.metrics.ratios.xWidthAvg) : null };
  }

  /* Everything a page needs for a look's faces: the @font-face css, the preload urls, and the --fd-face-* values. */
  function faceCss(look, opts) {
    if (look && look.fonts) use(look.fonts);
    useFit(look && look.fit);
    var faces = facesOf(look), css = [], preloads = [], vars = {}, factors = {};
    SLOTS.forEach(function (slot) {
      var id = faces[slot]; if (!id) return;
      var b = faceBlocks(id, slot, opts);
      if (b.css) css.push('/* ' + slot + ': ' + id + ' (size-adjust ' + pct(b.k) + ') */\n' + b.css);
      preloads = preloads.concat(b.preloads); vars[slot] = faceStack(id, slot); factors[slot] = b.k;
    });
    // the same font in two slots gets two aliases with two factors; de-duplicate nothing, that is the point
    return { css: css.join('\n\n'), preloads: uniq(preloads), vars: vars, factors: factors };
  }
  function preloadTags(look, opts) {
    return faceCss(look, opts).preloads.map(function (u) { return '<link rel="preload" as="font" type="font/' + (format(u) === 'truetype' ? 'ttf' : format(u) === 'opentype' ? 'otf' : format(u)) + '" href="' + u + '" crossorigin>'; }).join('\n');
  }
  /* The adjusted metric ratio a font renders at in a slot (what T11/T12 compare). */
  function adjusted(fontId, slot) {
    var e = entryOf(fontId), t = slotTarget(slot); if (!e || !t) return null;
    var k = fitFactor(e, slot); return { cap: e.metrics.ratios.cap * k, x: e.metrics.ratios.x * k, k: k, metric: t.metric, target: t.target, raw: ratioFor(e, t.metric) };
  }
  function uniq(a) { return a.filter(function (v, i) { return a.indexOf(v) === i; }); }

  var api = { SLOTS: SLOTS, slotTarget: slotTarget, fitFactor: fitFactor, aliasName: aliasName, faceStack: faceStack, faceBlocks: faceBlocks, faceCss: faceCss, preloadTags: preloadTags, adjusted: adjusted, facesOf: facesOf, entryOf: entryOf, use: use, clientFonts: clientFonts, isClient: isClient, fitAllowed: fitAllowed, useFit: useFit, fitOn: fitOn, format: format };
  root.FontdantFonts = api;
  if (typeof module !== 'undefined' && module.exports) module.exports = api;
})(typeof window !== 'undefined' ? window : globalThis);

/* ── fontdant/src/typecheck.js ── */
/* fontdant · type checks and the dial fit
   Resolves a look (the fontdant half of a recipe) against the token defaults, checks the contracts
   that need no font data (T1–T10, T15–T17), and fits dials to their floors and order the way
   a dense console app's validateAndFix() did. Pure logic, no DOM. Plain script (window.FontdantCheck) or
   require()-able. Contracts that need font metrics (T11, T12, T14) or a rendered page (T13) are
   reported as pending here and land in later phases. */
(function (root) {
  'use strict';

  var REM = 16;
  function tokens() { return root.FontdantTokens; }
  function lib() { return root.FontdantLibrary || null; }
  function fonts() { return root.FontdantFonts || null; }
  function facesOf(look) {
    var d = (lib() && lib().defaultLook) || {}, out = {};
    ['display', 'text', 'mono'].forEach(function (s) { out[s] = (look && look.faces && look.faces[s]) || d[s] || null; });
    return out;
  }
  // library fonts, plus the look's own fonts (Add a font) once FontdantFonts.use() has registered them
  function entryOf(id) { if (!id) return null; if (fonts()) return fonts().entryOf(id); return lib() && lib().fonts ? lib().fonts[id] || null : null; }
  function useFonts(look) { if (fonts() && look) { fonts().use(look.fonts || {}); if (fonts().useFit) fonts().useFit(look.fit); } }
  function weightAvailable(entry, w) {
    if (!entry) return true;
    var a = entry.weights; return a.kind === 'variable' ? w >= a.min && w <= a.max : a.available.indexOf(w) >= 0;
  }
  function nearestWeight(entry, w) {
    var a = entry.weights; if (a.kind === 'variable') return Math.max(a.min, Math.min(a.max, w));
    return a.available.reduce(function (best, v) { return Math.abs(v - w) < Math.abs(best - w) ? v : best; }, a.available[0]);
  }
  function modes() { return Object.keys(tokens().modes); }
  function isModeMap(v) { return v && typeof v === 'object' && modes().some(function (m) { return m in v; }); }
  function forMode(v, mode) { return isModeMap(v) ? v[mode] : v; }
  function weightKeys() { return Object.keys(tokens().weights); }

  /* ── units ── */
  // px value of a size expression at a scaling factor. rem terms scale; clamp() resolves to its minimum
  // (the floors are checked where the text is smallest); vw terms are ignored inside clamp minima.
  function px(expr, scaling, basePx) {
    if (typeof expr === 'number') return expr;
    var s = String(expr).trim();
    var m;
    if ((m = /^clamp\(\s*([^,]+),/.exec(s))) return px(m[1], scaling, basePx);
    if ((m = /^calc\(\s*(\d*\.?\d+)rem\s*\*\s*var\(--[\w-]+-scaling\)\s*\)$/.exec(s))) return parseFloat(m[1]) * REM * scaling;
    if ((m = /^(\d*\.?\d+)rem$/.exec(s))) return parseFloat(m[1]) * REM * scaling;
    if ((m = /^(\d*\.?\d+)em$/.exec(s))) return parseFloat(m[1]) * (basePx || REM * scaling);
    if ((m = /^(\d*\.?\d+)px$/.exec(s))) return parseFloat(m[1]);
    return NaN;
  }
  function relativeUnit(expr) {
    var s = String(expr);
    if (/^\d*\.?\d+(rem|em)$/.test(s)) return true;
    if (/^clamp\(/.test(s)) return /\d*\.?\d+rem/.test(s);
    return false;
  }
  function emValue(tr) { var m = /^(-?\d*\.?\d+)em$/.exec(String(tr).trim()); return m ? parseFloat(m[1]) : (String(tr).trim() === '0' ? 0 : NaN); }
  function isEm(tr) { return String(tr).trim() === '0' || /^-?\d*\.?\d+em$/.test(String(tr).trim()); }

  /* ── resolve ──
     look: { mode, scaling, faces:{}, dials:{ steps:{}, weights:{} }, roles:{ name:{ field overrides } } }
     Returns every emitted style (role, role-step, role-variant) with px size, numeric weight, leading,
     tracking (em number), case, italic, plus the mode's step table in px. */
  function resolve(look) {
    var T = tokens(); look = look || {}; useFonts(look);
    var mode = look.mode || T.defaultMode, modeDef = T.modes[mode];
    if (!modeDef) throw new Error('unknown mode ' + mode);
    var scaling = look.scaling == null ? 1 : look.scaling;
    var steps = {}, dialSteps = (look.dials && look.dials.steps) || {};
    T.stepOrder.forEach(function (s) { steps[s] = dialSteps[s] != null ? dialSteps[s] : modeDef.steps[s]; });
    var weights = {}, dialW = (look.dials && look.dials.weights) || {};
    weightKeys().forEach(function (k) { weights[k] = dialW[k] != null ? dialW[k] : T.weights[k]; });
    var stepPx = {}; T.stepOrder.forEach(function (s) { stepPx[s] = px(steps[s], scaling); });
    var roleOver = look.roles || {};
    var bodyPx = null, styles = [];
    function one(role, over, name, kind) {
      var s = {}; Object.keys(role).forEach(function (k) { s[k] = role[k]; });
      Object.keys(over || {}).forEach(function (k) { s[k] = over[k]; });
      var o = roleOver[name] || (name === role.name ? null : null); if (o) Object.keys(o).forEach(function (k) { s[k] = o[k]; });
      var baseOver = roleOver[role.name]; if (baseOver && name !== role.name) Object.keys(baseOver).forEach(function (k) { if (!(k in (over || {})) && !(o && k in o)) s[k] = baseOver[k]; });
      var w = s.weight; if (over && over.strong) { var ks = weightKeys(); w = ks[Math.min(ks.indexOf(w) + 1, ks.length - 1)]; }
      var sizeExpr = forMode(s.size, mode), isStep = T.stepOrder.indexOf(sizeExpr) >= 0;
      var sizePx = isStep ? stepPx[sizeExpr] : px(sizeExpr, scaling, bodyPx || stepPx.md);
      var tr = forMode(s.tracking, mode);
      return { name: name, role: role.name, kind: kind, face: forMode(s.face, mode), step: isStep ? sizeExpr : null, sizeExpr: isStep ? steps[sizeExpr] : sizeExpr, sizePx: sizePx,
        weight: typeof w === 'number' ? w : weights[w], weightDial: typeof w === 'number' ? null : w, leading: forMode(s.leading, mode), tracking: tr, trackingEm: emValue(tr),
        tnum: !!s.tnum, case: s.case || 'none', italic: !!s.italic, measure: s.measure || null, align: s.align || null, coarseFloor: s.coarseFloor || null, fit: s.fit || null, loading: s.loading || null,
        color: s.color || null, against: s.against || null, extension: !!role.extension, base: role.base || null };
    }
    extensionRoles(look).forEach(function (role) { if (!T.roles.some(function (r) { return r.name === role.name; })) T = withRole(T, role); });
    T.roles.forEach(function (role) {
      var baseOver = (role.steps && role.defaultStep && role.steps[role.defaultStep]) || {}; // bare role = its default step
      var base = one(role, baseOver, role.name, 'role'); if (role.name === 'body') bodyPx = base.sizePx; styles.push(base);
      Object.keys(role.steps || {}).forEach(function (k) { styles.push(one(role, role.steps[k], role.name + '-' + k, 'step')); });
      Object.keys(role.variants || {}).forEach(function (k) { styles.push(one(role, role.variants[k], role.name + '-' + k, 'variant')); });
    });
    var faces = facesOf(look);
    styles.forEach(function (s) { s.faceId = faces[s.face] || null; });
    // look.floors: px floors that override the mode's (the standards dial sets them; kitchen/src/standards.js)
    return { mode: mode, scaling: scaling, steps: steps, stepPx: stepPx, weights: weights, styles: styles, floors: Object.assign({}, modeDef.floors, look.floors || {}), faces: faces };
  }

  /* ── extensions ── a project registers extra roles (proposal §8) in look.extensions.roles, with the
     standard role schema ({ name, base, face, size, weight, leading, tracking, case, tnum, color }); base names
     the core role whose job it does (the pass reads its colour rules from it). They are
     resolved, emitted and checked like core roles; other projects never see them. An extension cannot
     replace a core role. */
  function extensionRoles(look) {
    var ext = look && look.extensions && look.extensions.roles;
    return Array.isArray(ext) ? ext.filter(function (r) { return r && typeof r.name === 'string' && /^[a-z][a-z0-9-]*$/.test(r.name); })
      .map(function (r) { var o = {}; Object.keys(r).forEach(function (k) { o[k] = r[k]; }); o.extension = true; if (o.leading == null) o.leading = 1.3; if (o.tracking == null) o.tracking = '0'; if (o.face == null) o.face = 'text'; return o; }) : [];
  }
  function withRole(T, role) { var t = Object.create(T); t.roles = T.roles.concat([role]); return t; }

  /* ── check ── returns [{id, label, level, ok, pending, detail}] in contract order. */
  /* opts.rendered: the result of a rendered run (kitchen's KitchenRender.measure) — fills T13. */
  function check(look, opts) {
    opts = opts || {};
    var T = tokens(), R = resolve(look), out = [];
    var byName = {}; R.styles.forEach(function (s) { byName[s.name] = s; });
    function add(c, ok, detail, level) { out.push({ id: c.id, label: c.label, level: level || c.level, ok: !!ok, pending: false, detail: detail || '' }); }
    var haveFonts = !!(lib() && fonts());
    T.contracts.forEach(function (c) {
      if (c.needs === 'render' && opts.rendered) { var rr = opts.rendered; out.push({ id: c.id, label: c.label, level: c.level, ok: !!rr.ok, pending: false, detail: rr.detail || '' }); return; }
      if (c.needs && !(c.needs === 'font-metrics' && haveFonts)) { out.push({ id: c.id, label: c.label, level: c.level, ok: true, pending: true, detail: 'needs ' + c.needs + ' (later phase)' }); return; }
      var bad = [];
      switch (c.id) {
        case 'T11': {   // every face is measured and sits on its slot target after the fit
          ['display', 'text', 'mono'].forEach(function (slot) {
            var id = R.faces[slot], e = entryOf(id);
            if (!e) { bad.push(slot + ': ' + (id || 'no face') + ' is not in the library (unmeasured, no fit)'); return; }
            var a = fonts().adjusted(id, slot); if (!a) return;
            var delta = Math.abs(a.raw - a.target) / a.target;
            if (delta > 0.10 && Math.abs(a.k - 1) < 1e-9) bad.push(slot + ': ' + id + ' ' + a.metric + ' ' + round(a.raw) + ' vs target ' + a.target + (fonts().fitOn && !fonts().fitOn(slot) ? ' (fit off by choice: natural size)' : ' with no fit'));
          });
          add(c, !bad.length, bad.length ? bad.join('; ') : ['display', 'text', 'mono'].map(function (slot) { var a = fonts().adjusted(R.faces[slot], slot); return a ? slot + ' ' + R.faces[slot] + ' ×' + round(a.k) : ''; }).join(', ')); break;
        }
        case 'T12': {   // mono's adjusted x-height within 5% of body's
          var am = fonts().adjusted(R.faces.mono, 'mono'), at = fonts().adjusted(R.faces.text, 'text');
          if (!am || !at) { add(c, false, 'unmeasured face'); break; }
          var d12 = Math.abs(am.x - at.x) / at.x;
          add(c, d12 <= 0.05, 'mono x ' + round(am.x) + ' vs body x ' + round(at.x) + ' (' + round(d12 * 100) + '%)'); break;
        }
        case 'T14': {   // every style's weight exists in its face
          R.styles.forEach(function (s) { var e = entryOf(s.faceId); if (e && !weightAvailable(e, s.weight)) bad.push(s.name + ' ' + s.weight + ' not in ' + s.faceId + ' (' + (e.weights.kind === 'variable' ? e.weights.min + '–' + e.weights.max : e.weights.available.join('/')) + ')'); });
          add(c, !bad.length, bad.join('; ')); break;
        }
        case 'T1':
          T.stepOrder.forEach(function (s) { if (!relativeUnit(R.steps[s])) bad.push('step ' + s + ' = ' + R.steps[s]); });
          R.styles.forEach(function (s) { if (!s.step && !relativeUnit(s.sizeExpr)) bad.push(s.name + ' = ' + s.sizeExpr); });
          add(c, !bad.length, bad.join('; ')); break;
        case 'T2':
          R.styles.forEach(function (s) { if (typeof s.leading !== 'number') bad.push(s.name + ' leading ' + s.leading); if (!isEm(s.tracking)) bad.push(s.name + ' tracking ' + s.tracking); });
          add(c, !bad.length, bad.join('; ')); break;
        case 'T3': { var b = byName[c.role]; add(c, b && b.leading >= c.min, b ? c.role + ' leading ' + b.leading : 'no body'); break; }
        case 'T4': {
          var m = byName[c.role], ch = m && m.measure ? parseFloat(m.measure) : NaN;
          if (!(ch <= c.max)) add(c, false, 'measure ' + (m && m.measure) + ' > ' + c.max + 'ch');
          else if (ch < c.warnBand[0] || ch > c.warnBand[1]) add(c, false, 'measure ' + ch + 'ch outside ' + c.warnBand.join('–') + 'ch', 'warn');
          else add(c, true, 'measure ' + ch + 'ch'); break;
        }
        case 'T5': {
          var fl = R.floors, minScale = (T.scalingRange && T.scalingRange[0]) || 1, k = minScale / R.scaling;
          R.styles.forEach(function (s) {
            if (s.step === null && !/rem/.test(String(s.sizeExpr))) return; // em-relative steps (mono-inline) float with their parent
            var at = s.sizePx * k, floor = fl[s.name] != null ? fl[s.name] : fl.any;
            if (at < floor - 1e-9) bad.push(s.name + ' ' + round(at) + 'px < ' + floor + 'px' + (k !== 1 ? ' at scaling ' + minScale : ''));
          });
          add(c, !bad.length, bad.join('; ')); break;
        }
        case 'T6': {
          for (var i = 1; i < T.stepOrder.length; i++) { var a = R.stepPx[T.stepOrder[i - 1]], bb = R.stepPx[T.stepOrder[i]]; if (!(bb > a)) bad.push(T.stepOrder[i - 1] + ' ' + round(a) + ' !< ' + T.stepOrder[i] + ' ' + round(bb)); }
          add(c, !bad.length, bad.join('; ')); break;
        }
        case 'T7': {
          var hard = [];
          R.styles.forEach(function (s) { if (s.sizePx < 24) { if (s.weight < 300) hard.push(s.name + ' ' + s.weight + ' @ ' + round(s.sizePx) + 'px'); else if (s.weight < 400) bad.push(s.name + ' ' + s.weight + ' @ ' + round(s.sizePx) + 'px'); } });
          if (hard.length) add(c, false, hard.join('; '), 'hard'); else add(c, !bad.length, bad.join('; '), 'warn'); break;
        }
        case 'T8':
          R.styles.forEach(function (s) { if (s.case === 'upper' && !(s.trackingEm >= 0.05)) bad.push(s.name + ' tracking ' + s.tracking); });
          add(c, !bad.length, bad.join('; ')); break;
        case 'T9':
          R.styles.forEach(function (s) { if (s.trackingEm < 0 && s.sizePx < 20) bad.push(s.name + ' ' + s.tracking + ' @ ' + round(s.sizePx) + 'px'); });
          add(c, !bad.length, bad.join('; ')); break;
        case 'T10':
          Object.keys(c.bands).forEach(function (roleName) {
            var band = c.bands[roleName];
            R.styles.filter(function (s) { return s.role === roleName; }).forEach(function (s) {
              if ((band[0] != null && s.leading < band[0]) || (band[1] != null && s.leading > band[1])) bad.push(s.name + ' leading ' + s.leading + ' outside ' + band.join('–'));
            });
          });
          add(c, !bad.length, bad.join('; ')); break;
        case 'T15': {
          var v = byName[c.role + '-' + c.variant], fpx = v && v.coarseFloor ? px(v.coarseFloor, 1) : 0;
          add(c, fpx >= c.minPx, v ? c.role + '-' + c.variant + ' coarse floor ' + (v.coarseFloor || 'none') : 'no ' + c.role + '-' + c.variant); break;
        }
        case 'T16': { var bo = byName.body; add(c, !!bo, bo ? 'paragraph = ' + round(bo.leading * 1.5) + 'em, derived from leading ' + bo.leading : 'no body'); break; }
        case 'T17': { var bd = byName.body; var problems = []; if (bd && bd.align === 'justify') problems.push('justified'); if (bd && bd.italic) problems.push('italic'); if (bd && bd.case === 'upper') problems.push('uppercase'); add(c, !problems.length, problems.join(', ')); break; }
        default: add(c, true, 'no checker');
      }
    });
    return out;
  }
  function round(n) { return Math.round(n * 100) / 100; }
  function failures(look, opts) { return check(look, opts).filter(function (c) { return !c.ok && !c.pending; }); }

  /* ── fit ── the dial fit, after a console app's validateAndFix(): floors clamp, order bumps, scaling range clamps.
     Returns { look, notes } where notes are the badges to show. Never silently saves an undercut look. */
  function fit(look) {
    var T = tokens(); look = JSON.parse(JSON.stringify(look || {})); useFonts(look);
    var notes = [];
    var mode = look.mode || T.defaultMode, modeDef = T.modes[mode]; if (!modeDef) { look.mode = mode = T.defaultMode; modeDef = T.modes[mode]; notes.push('unknown mode; reset to ' + mode); }
    if (look.scaling != null && T.scalingRange) {
      var lo = T.scalingRange[0], hi = T.scalingRange[1];
      if (look.scaling < lo) { notes.push('scaling ' + look.scaling + ' raised to ' + lo); look.scaling = lo; }
      if (look.scaling > hi) { notes.push('scaling ' + look.scaling + ' lowered to ' + hi); look.scaling = hi; }
    }
    look.dials = look.dials || {}; look.dials.steps = look.dials.steps || {}; look.dials.weights = look.dials.weights || {};
    // weights: numeric, 100..900, in dial order
    var wk = weightKeys(), prevW = 0;
    wk.forEach(function (k) {
      var v = look.dials.weights[k] != null ? Number(look.dials.weights[k]) : T.weights[k];
      if (!(v >= 100 && v <= 900)) { notes.push('weight ' + k + ' ' + look.dials.weights[k] + ' reset to ' + T.weights[k]); v = T.weights[k]; }
      if (v < prevW) { notes.push('weight ' + k + ' raised to keep the order (' + prevW + ')'); v = prevW; }
      if (v !== T.weights[k]) look.dials.weights[k] = v; else delete look.dials.weights[k];
      prevW = v;
    });
    // steps: resolve to px, apply role floors, then order, then write back as rem (fluid defaults are left alone unless raised)
    var R = resolve(look), pxs = {}; T.stepOrder.forEach(function (s) { pxs[s] = R.stepPx[s]; });
    var needed = {}; // step -> highest floor any style on it demands
    R.styles.forEach(function (s) { if (!s.step) return; var f = R.floors[s.name] != null ? R.floors[s.name] : R.floors.any; if (needed[s.step] == null || f > needed[s.step]) needed[s.step] = f; });
    T.stepOrder.forEach(function (s) { var f = needed[s] != null ? needed[s] : R.floors.any; if (pxs[s] < f) { notes.push('step ' + s + ' raised to its floor (' + f + 'px)'); pxs[s] = f; } });
    for (var i = 1; i < T.stepOrder.length; i++) { var a = T.stepOrder[i - 1], b = T.stepOrder[i]; if (pxs[b] <= pxs[a]) { pxs[b] = pxs[a] + 1; notes.push('step ' + b + ' bumped to keep the order (' + pxs[b] + 'px)'); } }
    T.stepOrder.forEach(function (s) {
      var changed = Math.abs(pxs[s] - R.stepPx[s]) > 1e-9;
      if (changed) look.dials.steps[s] = (Math.round(pxs[s] / R.scaling / REM * 10000) / 10000) + 'rem';
      // an override that lands on the mode's default is no override
      if (look.dials.steps[s] != null && String(look.dials.steps[s]) === String(modeDef.steps[s])) delete look.dials.steps[s];
    });
    if (!Object.keys(look.dials.steps).length) delete look.dials.steps;
    if (!Object.keys(look.dials.weights).length) delete look.dials.weights;
    if (!Object.keys(look.dials).length) delete look.dials;
    // faces: unknown ids fall back to the default look; weights a face lacks snap to the nearest it has (badged);
    // a face whose hhea and typo tables disagree is flagged (F5)
    if (lib()) {
      var faces = facesOf(look), seen = {};
      ['display', 'text', 'mono'].forEach(function (slot) {
        var id = look.faces && look.faces[slot];
        if (id && !entryOf(id)) { notes.push(slot + ' face "' + id + '" is not in the library; using ' + (lib().defaultLook[slot] || 'the default')); delete look.faces[slot]; }
        var e = entryOf(faces[slot]);
        if (e && e.slots && e.slots.indexOf(slot) < 0) notes.push(faces[slot] + ' is not offered for the ' + slot + ' slot (' + e.slots.join('/') + ')');
        if (e && fonts() && !fonts().fitAllowed(e)) notes.push(e.id + ': its licence forbids metric-override CSS, so it is not fitted (size-adjust 100%)');
        if (e && e.metrics.metricTablesDisagree && !seen[e.id]) { seen[e.id] = 1; notes.push(e.id + ': hhea and typo metrics differ (' + e.metrics.hhea.ascent + '/' + e.metrics.typo.ascent + '); fit uses hhea'); }
      });
      if (look.faces && !Object.keys(look.faces).length) delete look.faces;
      var R2 = resolve(look);
      R2.styles.forEach(function (s) {
        var e = entryOf(s.faceId); if (!e || weightAvailable(e, s.weight)) return;
        var w = nearestWeight(e, s.weight);
        look.roles = look.roles || {}; look.roles[s.name] = look.roles[s.name] || {}; look.roles[s.name].weight = w;
        notes.push(s.name + ' weight ' + s.weight + ' snapped to ' + w + ' (' + e.id + ' has ' + (e.weights.kind === 'variable' ? e.weights.min + '–' + e.weights.max : e.weights.available.join('/')) + ')');
      });
    }
    return { look: look, notes: notes };
  }

  /* ── css ── the :root override block for a look, for before-first-paint injection or live preview. */
  function cssVars(look) {
    var T = tokens(), p = T.prefix, R = resolve(look), out = [];
    if (look && look.mode && look.mode !== T.defaultMode) out.push('/* mode: ' + look.mode + ' — set data-' + p + '-mode="' + look.mode + '" on <html> */');
    if (look && look.scaling != null && look.scaling !== 1) out.push('--' + p + '-scaling: ' + look.scaling + ';');
    Object.keys((look && look.faces) || {}).forEach(function (f) { out.push('--' + p + '-face-' + f + ': ' + (fonts() ? fonts().faceStack(look.faces[f], f) : look.faces[f]) + ';'); });
    Object.keys((look && look.dials && look.dials.steps) || {}).forEach(function (s) { out.push('--' + p + '-step-' + s + ': ' + String(R.steps[s]).replace(/(\d*\.?\d+)rem/g, 'calc($1rem * var(--' + p + '-scaling))') + ';'); });
    Object.keys((look && look.dials && look.dials.weights) || {}).forEach(function (w) { out.push('--' + p + '-weight-' + w + ': ' + R.weights[w] + ';'); });
    // per-role overrides (hand edits, and the weights fit snapped) → that style's longhand variables
    var mode = (look && look.mode) || T.defaultMode;
    function emitRole(name, o) {
      var v = function (k, val) { out.push('--' + p + '-' + name + '-' + k + ': ' + val + ';'); };
      var size = forMode(o.size, mode), tr = forMode(o.tracking, mode), lead = forMode(o.leading, mode);
      if (size != null) v('size', T.stepOrder.indexOf(size) >= 0 ? 'var(--' + p + '-step-' + size + ')' : String(size).replace(/(\d*\.?\d+)rem/g, 'calc($1rem * var(--' + p + '-scaling))'));
      if (o.weight != null) v('weight', typeof o.weight === 'number' ? o.weight : 'var(--' + p + '-weight-' + o.weight + ')');
      var face = forMode(o.face, mode);
      if (face != null) v('family', 'var(--' + p + '-face-' + face + ')');
      if (lead != null) v('leading', lead);
      if (tr != null) v('tracking', tr);
      if (o.case != null) v('transform', o.case === 'upper' ? 'uppercase' : o.case === 'lower' ? 'lowercase' : o.case === 'capitalize' ? 'capitalize' : 'none');
      if (o.italic != null) v('style', o.italic ? 'italic' : 'normal');
      if (o.tnum != null) v('numeric', o.tnum ? 'tabular-nums' : 'normal');
    }
    var roleOver = (look && look.roles) || {};
    Object.keys(roleOver).forEach(function (name) { emitRole(name, roleOver[name] || {}); });
    // a base role's override reaches its steps and variants in resolve() (unless they set that field
    // themselves), so write it to their longhands too, or the page keeps their defaults (#2)
    var defs = T.roles.concat(extensionRoles(look).filter(function (r) { return !T.roles.some(function (c) { return c.name === r.name; }); }));
    defs.forEach(function (role) {
      var baseOver = roleOver[role.name]; if (!baseOver) return;
      [role.steps || {}, role.variants || {}].forEach(function (group) {
        Object.keys(group).forEach(function (k) {
          var name = role.name + '-' + k, def = group[k] || {}, own = roleOver[name] || {}, inh = {};
          Object.keys(baseOver).forEach(function (f) { if (!(f in def) && !(f in own)) inh[f] = baseOver[f]; });
          emitRole(name, inh);
        });
      });
    });
    return out.join('\n');
  }

  var api = { resolve: resolve, check: check, failures: failures, fit: fit, cssVars: cssVars, px: px };
  root.FontdantCheck = api;
  if (typeof module !== 'undefined' && module.exports) module.exports = api;
})(typeof window !== 'undefined' ? window : globalThis);

/* ── fontdant/src/emit.js ── */
/* fontdant · before-first-paint emission
   What a page needs in its first HTML bytes so a look renders with no flash and no jump (proposal §5.5):
   one preload per upright face file, the @font-face aliases and metric-matched fallbacks, the :root variables
   (faces, dials, role overrides) and the mode attribute for <html>. A server (a Worker's HTMLRewriter, a
   build step, pywebview's served page) writes these; the panel uses the same output for live preview.
   head(look, { baseUrl, id }) → { preloads, style, css, htmlAttrs, html }
   Plain script (window.FontdantEmit) or require()-able. Needs FontdantTokens, FontdantLibrary, FontdantFonts,
   FontdantCheck. */
(function (root) {
  'use strict';
  function css(look, opts) {
    look = look || {}; opts = opts || {};
    var T = root.FontdantTokens, p = T.prefix, F = root.FontdantFonts, C = root.FontdantCheck;
    if (look.fonts) F.use(look.fonts);
    // opts.display overrides each slot's font-display (desktop apps whose fonts are local files: 'block')
    var fc = F.faceCss(look, { baseUrl: opts.baseUrl, display: opts.display });
    var vars = Object.keys(fc.vars).map(function (s) { return '--' + p + '-face-' + s + ': ' + fc.vars[s] + ';'; });
    var rest = C.cssVars(look).split('\n').filter(function (l) { return l && !/^\/\*/.test(l) && !/^--[\w-]+-face-/.test(l); });
    var ext = extensionCss(look);
    return { fonts: fc, text: fc.css + '\n:root {\n  ' + vars.concat(rest).join('\n  ') + '\n}' + (ext ? '\n' + ext : '') };
  }
  /* A project's extension roles (look.extensions.roles, proposal §8): the same longhand variables and class the
     build emits for a core role (.fd-<name>), so a project uses them like any role. Mode maps are honoured. */
  function extensionCss(look) {
    var T = root.FontdantTokens, p = T.prefix, ext = look && look.extensions && look.extensions.roles;
    if (!Array.isArray(ext) || !ext.length) return '';
    var modes = Object.keys(T.modes), core = {}; T.roles.forEach(function (r) { core[r.name] = 1; });
    var isMap = function (v) { return v && typeof v === 'object' && modes.some(function (m) { return m in v; }); };
    var at = function (v, m) { return isMap(v) ? v[m] : v; };
    var scaled = function (e) { return String(e).replace(/(\d*\.?\d+)rem/g, 'calc($1rem * var(--' + p + '-scaling))'); };
    var size = function (s) { return T.stepOrder.indexOf(s) >= 0 ? 'var(--' + p + '-step-' + s + ')' : scaled(s); };
    var weight = function (w) { return w in T.weights ? 'var(--' + p + '-weight-' + w + ')' : String(w); };
    var roots = {}, classes = [];
    ext.forEach(function (r) {
      if (!r || typeof r.name !== 'string' || !/^[a-z][a-z0-9-]*$/.test(r.name) || core[r.name]) return;
      var n = r.name, face = r.face || 'text';
      modes.forEach(function (m) {
        var lines = roots[m] = roots[m] || [];
        var push = function (k, v) { lines.push('--' + p + '-' + n + '-' + k + ': ' + v + ';'); };
        push('family', 'var(--' + p + '-face-' + at(face, m) + ')');
        push('size', size(at(r.size, m)));
        push('weight', weight(r.weight == null ? 'regular' : r.weight));
        push('leading', String(at(r.leading == null ? 1.3 : r.leading, m)));
        push('tracking', String(at(r.tracking == null ? '0' : r.tracking, m)));
        push('numeric', r.tnum ? 'tabular-nums' : 'normal');
        push('transform', r.case === 'upper' ? 'uppercase' : r.case === 'lower' ? 'lowercase' : r.case === 'capitalize' ? 'capitalize' : 'none');
        push('style', r.italic ? 'italic' : 'normal');
      });
      classes.push('.' + p + '-' + n + ' {\n  font-family: var(--' + p + '-' + n + '-family); font-size: var(--' + p + '-' + n + '-size); font-weight: var(--' + p + '-' + n + '-weight);\n  line-height: var(--' + p + '-' + n + '-leading); letter-spacing: var(--' + p + '-' + n + '-tracking); font-variant-numeric: var(--' + p + '-' + n + '-numeric);\n  text-transform: var(--' + p + '-' + n + '-transform); font-style: var(--' + p + '-' + n + '-style); font-synthesis: none;' + (at(face, T.defaultMode) === 'mono' ? ' overflow-wrap: anywhere;' : '') + '\n}');
    });
    if (!classes.length) return '';
    var out = ['/* extension roles: ' + ext.map(function (r) { return r && r.name; }).join(', ') + ' */', ':root {\n  ' + roots[T.defaultMode].join('\n  ') + '\n}'];
    modes.filter(function (m) { return m !== T.defaultMode; }).forEach(function (m) {
      var diff = roots[m].filter(function (l, i) { return l !== roots[T.defaultMode][i]; });
      if (diff.length) out.push(':root[data-' + p + '-mode="' + m + '"] {\n  ' + diff.join('\n  ') + '\n}');
    });
    return out.concat(classes).join('\n');
  }
  /* Adobe Fonts kits the look uses (provider adobe-kit): their stylesheet links, which may flash */
  function kits(look) {
    var F = root.FontdantFonts, out = []; if (look && look.fonts) F.use(look.fonts);
    var faces = F.facesOf(look || {}); Object.keys(faces).forEach(function (s) { var en = F.entryOf(faces[s]); if (en && en.kit) { var u = 'https://use.typekit.net/' + en.kit + '.css'; if (out.indexOf(u) < 0) out.push(u); } });
    return out;
  }
  function head(look, opts) {
    look = look || {}; opts = opts || {};
    var T = root.FontdantTokens, p = T.prefix, c = css(look, opts);
    var preloads = c.fonts.preloads.map(function (u) { return '<link rel="preload" as="font" type="font/' + (/\.woff2(\?|$)/.test(u) ? 'woff2' : /\.woff(\?|$)/.test(u) ? 'woff' : /\.otf(\?|$)/.test(u) ? 'otf' : 'ttf') + '" href="' + u + '" crossorigin>'; }).join('');
    preloads += kits(look).map(function (u) { return '<link rel="stylesheet" href="' + u + '">'; }).join('');
    var style = '<style id="' + (opts.id || 'fontdant') + '">' + c.text.replace(/<\/style/gi, '<\\/style') + '</style>';
    var attrs = {}; if (look.mode && look.mode !== T.defaultMode) attrs['data-' + p + '-mode'] = look.mode;
    return { preloads: preloads, style: style, css: c.text, htmlAttrs: attrs, html: preloads + style };
  }
  var api = { head: head, kits: kits, extensionCss: extensionCss, css: function (look, opts) { return css(look, opts).text; } };
  root.FontdantEmit = api;
  if (typeof module !== 'undefined' && module.exports) module.exports = api;
})(typeof window !== 'undefined' ? window : globalThis);

/* ── kitchen/src/recipe.js ── */
/* kitchen · recipe
   A recipe is a saved business profile: { name, scheme, client, frosting: { colors, overrides? }, fontdant: { … } }.
   frosting.overrides (v1.3.0) pins calculated roles ({ role: '#RRGGBB' }); every other calculated role is recomputed.
   frosting's half is a look's colours; fontdant's half is a type look (mode, scaling, faces, dials, roles,
   styles, fonts) and may be empty. Validation follows frosting's one rule: unknown keys are dropped,
   missing ones fall back to defaults. Plain script (window.KitchenRecipe) or require()-able.
   createRecipeStore() keeps published / draft / favorite recipes through any KitchenStore adapter, under
   their own keys, so a project can hold its old frosting look and its recipes side by side. */
(function (root) {
  'use strict';
  var HEX = /^#[0-9a-fA-F]{6}$/;
  var SCHEMES = ['Light', 'Dark'];
  var FONTDANT_KEYS = ['mode', 'scaling', 'faces', 'dials', 'roles', 'styles', 'fonts'];
  var FACE_SLOTS = ['display', 'text', 'mono'];

  function str(v, max) { return typeof v === 'string' ? v.replace(/[\u0000-\u001f<>]/g, ' ').trim().slice(0, max || 80) : ''; }
  function isObj(v) { return v && typeof v === 'object' && !Array.isArray(v); }

  /* frosting half: keep known roles with #RRGGBB (uppercased), fill the rest from defaults. */
  function cleanColors(colors, defaults) {
    var out = Object.assign({}, defaults || {});
    Object.keys(colors || {}).forEach(function (k) { if (k in out && HEX.test(String(colors[k]))) out[k] = String(colors[k]).toUpperCase(); });
    return out;
  }

  /* fontdant half: may be empty. Keeps only the known keys with the right shapes. Deeper validation
     (floors, weights a face has, fit) is fontdant's FontdantCheck.fit(), run by the pass, not here. */
  function cleanFontdant(fd) {
    var out = {};
    if (!isObj(fd)) return out;
    var T = root.FontdantTokens;
    if (typeof fd.mode === 'string' && (!T || (T.modes && fd.mode in T.modes))) out.mode = fd.mode;
    if (typeof fd.scaling === 'number' && isFinite(fd.scaling)) out.scaling = fd.scaling;
    if (isObj(fd.faces)) {
      var faces = {}; FACE_SLOTS.concat(Object.keys(fd.faces)).forEach(function (s) { if (typeof fd.faces[s] === 'string' && fd.faces[s]) faces[s] = str(fd.faces[s], 80); });
      if (Object.keys(faces).length) out.faces = faces;
    }
    if (isObj(fd.fit)) { var fit = {}; FACE_SLOTS.forEach(function (s) { if (fd.fit[s] === false) fit[s] = false; }); if (Object.keys(fit).length) out.fit = fit; }   // fit off per slot (natural size)
    ['dials', 'roles', 'styles', 'fonts', 'extensions'].forEach(function (k) { if (isObj(fd[k]) && Object.keys(fd[k]).length) out[k] = JSON.parse(JSON.stringify(fd[k])); });
    return out;
  }

  /* defaults: { colors } — frosting's defaults for the viewer's scheme. */
  function clean(recipe, defaults) {
    recipe = isObj(recipe) ? recipe : {};
    defaults = defaults || {};
    var fr = isObj(recipe.frosting) ? recipe.frosting : {};
    var out = {
      name: str(recipe.name, 40) || 'Untitled recipe',
      scheme: SCHEMES.indexOf(recipe.scheme) >= 0 ? recipe.scheme : (defaults.scheme || 'Light'),
      client: str(recipe.client, 80) || null,
      frosting: { colors: cleanColors(fr.colors, defaults.colors) },
      fontdant: cleanFontdant(recipe.fontdant),
      // the standards dial (kitchen/src/standards.js): which rules the pass judges against; null = Fournée's house rules
      standard: typeof recipe.standard === 'string' && /^[a-z0-9-]{2,40}$/.test(recipe.standard) ? recipe.standard : null,
      sprinkles: recipe.sprinkles !== false,   // Sprinkles (J1): on unless turned off; Plain greys are computed, never stored
    };
    // gradient fills on roles (frosting/src/fills.js); kept only when FrostingFills is loaded to validate them
    var F = root.FrostingFills, fills = F && fr.fills ? F.clean(fr.fills, Object.keys(out.frosting.colors)) : null;
    if (fills && Object.keys(fills).length) out.frosting.fills = fills;
    // calculated roles (v1.3.0): recomputed from the recipe's own roles on every clean (a stored value is only a cache),
    // except those named in frosting.overrides (or, for a look-shaped map, colors.overrides). Under a standards profile its
    // contracts raise the calculated roles' minimums. Needs FrostingColor, like fills need FrostingFills.
    var C = root.FrostingColor;
    if (C && C.complete) {
      var ov = C.cleanOverrides(isObj(fr.overrides) ? fr.overrides : fr.colors && fr.colors.overrides);
      var KS = root.KitchenStandards, list = KS && out.standard && KS.get(out.standard) ? KS.contracts(out.standard, C.contracts(), true) : null;
      out.frosting.colors = C.complete(out.frosting.colors, { overrides: ov, contracts: list, fills: out.frosting.fills || null });
      if (Object.keys(ov).length) out.frosting.overrides = ov;
    }
    return out;
  }
  function empty(defaults) { return clean({}, defaults); }

  /* Bridges to frosting's own shapes. */
  function fromLook(look, defaults) {   // frosting look on disk: { name, scheme, colors }
    look = isObj(look) ? look : {};
    return clean({ name: look.name, scheme: look.scheme, frosting: { colors: look.colors, fills: look.colors && look.colors.fills, overrides: look.colors && look.colors.overrides } }, defaults);
  }
  function toLook(recipe) {
    var colors = Object.assign({}, recipe.frosting.colors);
    if (recipe.frosting.fills) colors.fills = JSON.parse(JSON.stringify(recipe.frosting.fills));
    if (recipe.frosting.overrides && Object.keys(recipe.frosting.overrides).length) colors.overrides = Object.assign({}, recipe.frosting.overrides);
    return { name: recipe.name, scheme: recipe.scheme, colors: colors };
  }

  /* The recipe store. Keys default to recipe / recipe.draft / recipe.favorites. If no recipe is saved yet
     but the adapter holds a published frosting look under 'theme', load() starts from that look, so a
     project switching to recipes keeps its colours. */
  function createRecipeStore(adapter, defaults, opts) {
    var S = root.KitchenStore;
    opts = opts || {};
    var base = S.createStore(adapter, {
      defaults: empty(defaults), clean: function (r) { return clean(r, defaults); },
      favoriteName: 'Saved recipe', favoriteKey: 'recipe',
      keys: Object.assign({ theme: 'recipe', draft: 'recipe.draft', favorites: 'recipe.favorites' }, opts.keys),
    });
    var load = base.load;
    base.load = function () {
      return Promise.all([load(), adapter.get(base.keys.theme), adapter.get(opts.legacyKey || 'theme')]).then(function (r) {
        var loaded = r[0];
        if (!r[1] && r[2]) {   // no recipe yet; adopt the published frosting look
          var colors = S.parse(r[2], null);
          if (colors) { var adopted = clean({ name: 'Current look', frosting: { colors: colors } }, defaults); loaded.theme = adopted; loaded.draft = adopted; loaded.adoptedFrostingLook = true; }
        }
        return loaded;
      });
    };
    return base;
  }

  var api = { clean: clean, empty: empty, cleanColors: cleanColors, cleanFontdant: cleanFontdant, fromLook: fromLook, toLook: toLook, createRecipeStore: createRecipeStore, FONTDANT_KEYS: FONTDANT_KEYS, SCHEMES: SCHEMES };
  root.KitchenRecipe = api;
  if (typeof module !== 'undefined' && module.exports) module.exports = api;
})(typeof window !== 'undefined' ? window : globalThis);

/* ── kitchen/src/sprinkles.js ── */
/* kitchen · Sprinkles (decisions J1–J4)
   Sprinkles on (the default) shows a recipe's designed greys, which already pass AA 4.5:1. Sprinkles off,
   "Plain", darkens (on a dark scheme: lightens) each muted colour just enough to reach 7:1 on bg and surface,
   keeping its hue: frosting's lightness-only fit. Plain greys are always computed, never stored.
     1. the panel: toggle(el, …) puts the switch and a side-by-side compare on the shell's tab bar; the pass
        turns X4's 7:1 advice into an info note when a Plain version exists
     2. visitors with prefers-contrast: more get Plain automatically: css() emits the media block
     3. a project may add an on-page "High contrast" switch: contrastSwitch(el) + bootScript() (before paint)
   Plain script (window.KitchenSprinkles) or require()-able. Needs FrostingColor. */
(function (root) {
  'use strict';
  var TARGET = 7, GROUNDS = ['bg', 'surface'], ATTR = 'data-mise-contrast';
  function C() { return root.FrostingColor; }
  function hexOk(h) { return /^#[0-9a-fA-F]{6}$/.test(h || ''); }
  function mutedRoles(colors) { return Object.keys(colors || {}).filter(function (k) { return k === 'muted' || /(^|-)muted$/.test(k); }); }
  function worst(c, colors) { return Math.min.apply(null, GROUNDS.filter(function (g) { return hexOk(colors[g]); }).map(function (g) { return C().contrast(c, colors[g]); })); }

  /* plain(colors) → { colors, changes: { role: { from, to, before, after } }, available } */
  function plain(colors) {
    colors = colors || {};
    var out = Object.assign({}, colors), changes = {}, available = true;
    mutedRoles(colors).forEach(function (k) {
      var from = colors[k]; if (!hexOk(from)) return;
      var before = worst(from, colors);
      var rules = GROUNDS.filter(function (g) { return hexOk(colors[g]); }).map(function (g) { return [colors[g], TARGET]; });
      var to = before >= TARGET ? from : C().fit(from, rules);
      var after = worst(to, colors);
      if (after < TARGET - 1e-9) available = false;
      out[k] = to.toUpperCase();
      changes[k] = { from: from.toUpperCase(), to: to.toUpperCase(), before: Math.round(before * 100) / 100, after: Math.round(after * 100) / 100 };
    });
    return { colors: out, changes: changes, available: available && mutedRoles(colors).length > 0 };
  }
  /* the colours a recipe actually shows: Plain when sprinkles is off */
  function effective(recipe) {
    var colors = (recipe && recipe.frosting && recipe.frosting.colors) || {};
    return recipe && recipe.sprinkles === false ? plain(colors).colors : colors;
  }

  /* css(colors, { prefix }) → the Plain greys for prefers-contrast: more and for the on-page switch.
     [data-mise-contrast="normal"] on <html> opts a visitor back out of the media query. */
  function css(colors, opts) {
    opts = opts || {}; var p = opts.prefix || 'fr', P = plain(colors), decl = Object.keys(P.changes).filter(function (k) { return P.changes[k].to !== P.changes[k].from; })
      .map(function (k) { return '--' + p + '-' + k + ': ' + P.changes[k].to + ' !important;'; }).join(' ');   // !important: wins over a panel's inline preview
    if (!decl) return '';
    return '@media (prefers-contrast: more) { :root:not([' + ATTR + '="normal"]) { ' + decl + ' } }\n:root[' + ATTR + '="more"] { ' + decl + ' }';
  }

  /* ── the Sprinkles setting, with a draft (decision J5: it waits for Publish, like colours and type) ──
     store(adapter, { key }) → { load(), draft(), published(), set(bool), publish(), reset(), pending() }
     The switch writes the draft ('sprinkles.draft'); visitors see the published value ('sprinkles') once the
     project's Publish calls publish(). Both default to on. */
  function store(adapter, sopts) {
    var key = (sopts && sopts.key) || 'sprinkles', st = { draft: true, published: true };
    var parse = function (raw) { if (raw == null || raw === '') return null; try { return JSON.parse(raw) !== false; } catch (e) { return null; } };
    return {
      load: function () {
        return Promise.all([adapter.get(key), adapter.get(key + '.draft')]).then(function (r) {
          var pub = parse(r[0]), dr = parse(r[1]);
          st.published = pub !== false; st.draft = dr == null ? st.published : dr; return st.draft;
        });
      },
      draft: function () { return st.draft; },
      published: function () { return st.published; },
      pending: function () { return st.draft !== st.published; },
      set: function (on) { st.draft = on !== false; return adapter.set(key + '.draft', JSON.stringify(st.draft)); },
      publish: function () { var v = st.draft; return adapter.set(key, JSON.stringify(v)).then(function () { st.published = v; return v; }); },
      reset: function () { st.draft = st.published; return adapter.set(key + '.draft', JSON.stringify(st.draft)); },
    };
  }

  /* ── 1. the panel toggle ──
     toggle(el, { get() → bool, set(bool), colors() → designed colours, pending() → bool (optional: shows
     "Not published yet" while the switch differs from what visitors see) }) → { refresh() } */
  function toggle(el, opts) {
    var esc = function (s) { return String(s).replace(/[&<>"]/g, function (c) { return { '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;' }[c]; }); };
    el.innerHTML = '<div class="mise-spr"><label class="mise-spr__switch"><input type="checkbox" role="switch" data-sprinkles> <span>Sprinkles</span></label>' +
      '<span class="mise-spr__pending" data-sprinkles-pending hidden>Not published yet</span>' +
      '<button type="button" class="mise-spr__cmp" data-sprinkles-compare aria-expanded="false">Compare</button>' +
      '<div class="mise-spr__pop" data-sprinkles-pop hidden></div></div>';
    var box = el.querySelector('[data-sprinkles]'), btn = el.querySelector('[data-sprinkles-compare]'), pop = el.querySelector('[data-sprinkles-pop]'), pend = el.querySelector('[data-sprinkles-pending]');
    function mini(title, colors, note) {
      return '<div class="mise-spr__mini" style="background:' + colors.bg + ';color:' + colors.text + ';border-color:' + (colors.border || colors.muted) + '">' +
        '<strong>' + esc(title) + '</strong><span class="mise-spr__ratio" style="color:' + colors.muted + '">' + esc(note) + '</span>' +
        '<p style="color:' + colors.muted + '">Updated 8 Nov · 3 people helped</p>' +
        '<p style="color:' + colors.muted + ';background:' + colors.surface + '">On a card: prices include tax</p></div>';
    }
    function refresh() {
      var on = opts.get() !== false, d = opts.colors(), P = plain(d), m = P.changes.muted;
      box.checked = on;
      pend.hidden = !(opts.pending && opts.pending());
      pop.innerHTML = '<p class="mise-spr__lede">' + (P.available ? 'Plain darkens each grey just enough to reach 7:1. Visitors who ask their system for more contrast get Plain automatically.' : 'No Plain version: this background can’t carry 7:1 greys.') + '</p>' +
        '<div class="mise-spr__pair">' + mini('Sprinkles' + (on ? ' (on)' : ''), d, m ? 'muted ' + m.from + ' · ' + m.before + ':1' : '') + mini('Plain' + (on ? '' : ' (on)'), P.colors, m ? 'muted ' + m.to + ' · ' + m.after + ':1' : '') + '</div>';
    }
    box.addEventListener('change', function () { Promise.resolve(opts.set(box.checked)).then(refresh, refresh); refresh(); });
    btn.addEventListener('click', function () { pop.hidden = !pop.hidden; btn.setAttribute('aria-expanded', String(!pop.hidden)); if (!pop.hidden) refresh(); });
    refresh();
    return { refresh: refresh };
  }

  /* ── 3. the on-page High contrast switch ──
     contrastSwitch(el, { key, label }) → a button that sets data-mise-contrast on <html> and remembers it per
     visitor (localStorage, guarded). bootScript(key) is the inline snippet that restores it before paint. */
  function bootScript(key) {
    key = key || 'mise.contrast';
    return '<script>try{var c=localStorage.getItem(' + JSON.stringify(key) + ');if(c==="more"||c==="normal")document.documentElement.setAttribute("' + ATTR + '",c)}catch(e){}</script>';
  }
  function contrastSwitch(el, opts) {
    opts = opts || {}; var key = opts.key || 'mise.contrast', html = document.documentElement;
    var mq = root.matchMedia ? root.matchMedia('(prefers-contrast: more)') : null;
    if (!html.hasAttribute(ATTR)) { try { var saved = localStorage.getItem(key); if (saved === 'more' || saved === 'normal') html.setAttribute(ATTR, saved); } catch (e) { /* no storage */ } }
    var b = document.createElement('button'); b.type = 'button'; b.className = 'mise-contrast'; b.textContent = opts.label || 'High contrast';
    function active() { var a = html.getAttribute(ATTR); return a === 'more' || (a !== 'normal' && !!(mq && mq.matches)); }
    function sync() { b.setAttribute('aria-pressed', String(active())); }
    b.addEventListener('click', function () {
      var next = active() ? 'normal' : 'more'; html.setAttribute(ATTR, next);
      try { localStorage.setItem(key, next); } catch (e) { /* private mode: still works for this page */ }
      sync();
    });
    if (mq && mq.addEventListener) mq.addEventListener('change', sync);
    el.appendChild(b); sync();
    return { button: b, active: active };
  }

  var api = { plain: plain, effective: effective, css: css, store: store, toggle: toggle, contrastSwitch: contrastSwitch, bootScript: bootScript, mutedRoles: mutedRoles, TARGET: TARGET, ATTR: ATTR };
  root.KitchenSprinkles = api;
  if (typeof module !== 'undefined' && module.exports) module.exports = api;
})(typeof window !== 'undefined' ? window : globalThis);

/* ── delivery/src/apply.js ── */
/* delivery · MiseApply: one recipe → what any web view needs (build phase 6)
   The core every wrapper calls, so React, Svelte, Electron, pywebview and plain HTML render a recipe the same way.

   css(recipe, opts)      → the whole look as CSS text: frosting's colours (Plain greys when Sprinkles is off), the
                             prefers-contrast / High contrast block (J3), fontdant's @font-face aliases and :root vars
   head(recipe, opts)     → { html, preloads, style, css, htmlAttrs } for the first HTML bytes (a server, a build
                             step, a Python string): no flash, no jump
   apply(recipe, opts)    → writes the same into a live document: one <style id="mise">, the mode attribute on <html>.
                             Synchronous, so a <script> in <head> applies it before first paint; returns classes(recipe)
   classes(recipe)        → { styleName: 'fd-…' } for every role, step and variant (extension roles included)
   fontFiles(recipe, opts)→ the font files the look uses ({ id, file, url }) so a host can copy or serve them
   opts: { baseUrl ('fonts'), doc (document), id ('mise'), frostingPrefix ('fr') }

   Plain script (window.MiseApply) or require()-able. Needs FrostingTokens, FrostingColor, FontdantTokens,
   FontdantLibrary, FontdantFonts, FontdantCheck, FontdantEmit, KitchenRecipe, KitchenSprinkles (dist/mise.js
   bundles them all). */
(function (root) {
  'use strict';
  function need(name) { var v = root[name]; if (!v) throw new Error('MiseApply needs ' + name + ' (load dist/mise.js)'); return v; }

  /* a recipe as stored (any shape) → a clean one; colours default to frosting's for the recipe's scheme */
  function clean(recipe) {
    var FT = need('FrostingTokens'), R = need('KitchenRecipe');
    var scheme = recipe && recipe.scheme === 'Dark' ? 'Dark' : 'Light';
    return R.clean(recipe || {}, { scheme: scheme, colors: scheme === 'Dark' ? FT.dark : FT.light });
  }
  function colorCss(r, prefix) {
    var S = need('KitchenSprinkles'), colors = S.effective(r), p = prefix || need('FrostingTokens').prefix || 'fr';
    var decl = Object.keys(colors).filter(function (k) { return typeof colors[k] === 'string'; }).map(function (k) { return '--' + p + '-' + k + ': ' + colors[k] + ';'; }).join('\n  ');
    // gradient fills on roles: --<p>-<role>-fill (frosting/src/fills.js); frosting.css turns them off for forced colours, more contrast, print
    var F = root.FrostingFills, fd = F && r.frosting.fills ? F.declarations(r.frosting.fills, p) : {};
    Object.keys(fd).forEach(function (k) { decl += '\n  ' + k + ': ' + fd[k] + ';'; });
    // the accent's numeric parts (--fr-accent-h/-s/-l), so hsl(var(--hue), s, l) sites can follow the recipe
    var FC = root.FrostingColor, cv = FC && FC.channelVars ? FC.channelVars(colors, p) : {};
    Object.keys(cv).forEach(function (k) { decl += '\n  ' + k + ': ' + cv[k] + ';'; });
    var contrast = S.css(r.frosting.colors, { prefix: p });
    // :root:root:root (specificity 0,3,0) so the recipe beats frosting.css's own scheme defaults
    // (:root:not([data-theme="light"]) under prefers-color-scheme: dark, and :root[data-theme="dark"], both 0,2,0):
    // a recipe's colours hold on a dark-mode system too. Sprinkles' contrast block uses !important and still wins.
    return ':root:root:root {\n  ' + decl + '\n  color-scheme: ' + (r.scheme === 'Dark' ? 'dark' : 'light') + ';\n}' + (contrast ? '\n' + contrast : '');
  }
  function css(recipe, opts) {
    opts = opts || {}; var r = clean(recipe);
    return colorCss(r, opts.frostingPrefix) + '\n' + need('FontdantEmit').css(r.fontdant, { baseUrl: opts.baseUrl || 'fonts' });
  }
  function head(recipe, opts) {
    opts = opts || {}; var r = clean(recipe);
    var h = need('FontdantEmit').head(r.fontdant, { baseUrl: opts.baseUrl || 'fonts', id: opts.id || 'mise' });
    var text = colorCss(r, opts.frostingPrefix) + '\n' + h.css;
    var style = '<style id="' + (opts.id || 'mise') + '">' + text.replace(/<\/style/gi, '<\\/style') + '</style>';
    return { html: h.preloads + style, preloads: h.preloads, style: style, css: text, htmlAttrs: h.htmlAttrs };
  }
  function apply(recipe, opts) {
    opts = opts || {}; var doc = opts.doc || root.document, r = clean(recipe), id = opts.id || 'mise';
    var T = need('FontdantTokens'), attr = 'data-' + T.prefix + '-mode';
    var tag = doc.getElementById(id);
    if (!tag) { tag = doc.createElement('style'); tag.id = id; (doc.head || doc.documentElement).appendChild(tag); }
    tag.textContent = css(r, opts);
    var mode = r.fontdant.mode;
    if (mode && mode !== T.defaultMode) doc.documentElement.setAttribute(attr, mode); else doc.documentElement.removeAttribute(attr);
    return classes(r);
  }
  function classes(recipe) {
    var T = need('FontdantTokens'), C = need('FontdantCheck'), r = recipe && recipe.frosting ? recipe : clean(recipe), p = T.prefix, out = {};
    var variant = {}; (T.styles || []).forEach(function (s) { if (s.variant) variant[s.name] = s.role; });
    C.resolve(r.fontdant).styles.forEach(function (s) {
      out[s.name] = s.kind === 'variant' || variant[s.name] ? p + '-' + s.role + '--' + s.name.slice(s.role.length + 1) : p + '-' + s.name;
    });
    return out;
  }
  function fontFiles(recipe, opts) {
    opts = opts || {}; var r = clean(recipe), F = need('FontdantFonts'), base = (opts.baseUrl || 'fonts').replace(/\/$/, '');
    if (r.fontdant.fonts) F.use(r.fontdant.fonts);
    var faces = F.facesOf(r.fontdant), seen = {}, out = [];
    Object.keys(faces).forEach(function (slot) {
      var e = F.entryOf(faces[slot]); if (!e || seen[e.id]) return; seen[e.id] = 1;
      (e.files || []).forEach(function (f) {
        var file = typeof f === 'string' ? f : f.file || f.src; if (!file) return;
        var src = typeof f === 'object' && f.src ? f.src : null;
        out.push({ id: e.id, family: e.family, file: file, weight: typeof f === 'object' ? f.weight : null, style: (typeof f === 'object' && f.style) || 'normal', variable: !!(e.weights && e.weights.kind === 'variable'),
          url: src || base + '/' + e.id + '/' + file, inline: !!(src && /^data:/.test(src)), external: !!(src && /^(https?:)?\/\//.test(src)) });
      });
    });
    return out;
  }

  var api = { clean: clean, css: css, head: head, apply: apply, classes: classes, fontFiles: fontFiles };
  root.MiseApply = api;
  if (typeof module !== 'undefined' && module.exports) module.exports = api;
})(typeof window !== 'undefined' ? window : globalThis);

/* ── delivery/src/dtcg.js ── */
/* delivery · MiseDTCG: a recipe as W3C Design Tokens, Format Module 2025.10 (decision F3: export only;
   type-tokens.json and the recipe stay the source of truth).

   export(recipe, opts) → a .tokens.json object:
     color.*            $type color: frosting's roles as {colorSpace: "srgb", components, hex}; the colours visitors
                        see (Plain greys when Sprinkles is off; the designed ones are kept in $extensions)
     font.family.*      $type fontFamily: the three face slots (the real family, then the slot's generic stack)
     font.weight.*      $type fontWeight: the five weight dials
     font.size.*        $type dimension: the mode's size steps in rem (a fluid clamp() exports as its minimum)
     typography.*       $type typography: every role, step and variant: fontFamily, fontSize, fontWeight,
                        letterSpacing (em tracking → rem at that size), lineHeight, by reference where it can
   Anything DTCG has no field for (case, tabular numbers, italic, the class name, the fit factor) goes under
   $extensions["io.github.fournee"]. opts: { mode } to export another mode than the recipe's.
   Plain script (window.MiseDTCG) or require()-able. Needs what MiseApply needs. */
(function (root) {
  'use strict';
  var EXT = 'io.github.fournee';
  function r4(n) { return Math.round(n * 10000) / 10000; }
  function rem(px) { return { value: r4(px / 16), unit: 'rem' }; }
  function color(hex) {
    var h = String(hex).replace('#', ''); if (h.length === 3) h = h.split('').map(function (c) { return c + c; }).join('');
    var c = [0, 2, 4].map(function (i) { return r4(parseInt(h.slice(i, i + 2), 16) / 255); });
    return { colorSpace: 'srgb', components: c, hex: '#' + h.toLowerCase() };
  }
  function ext(o) { var e = {}; e[EXT] = o; return e; }

  function exportTokens(recipe, opts) {
    opts = opts || {};
    var A = root.MiseApply, T = root.FontdantTokens, C = root.FontdantCheck, F = root.FontdantFonts, S = root.KitchenSprinkles, FT = root.FrostingTokens;
    var r = A.clean(recipe), look = JSON.parse(JSON.stringify(r.fontdant)); if (opts.mode) look.mode = opts.mode;
    var R = C.resolve(look), faces = F.facesOf(look), seen = r.frosting.colors, shown = S.effective(r);
    var out = { $description: 'Fournée recipe "' + r.name + '" as W3C Design Tokens (Format Module 2025.10). Exported from Fournée; the recipe is the source of truth.',
      $extensions: ext({ recipe: r.name, client: r.client, scheme: r.scheme, mode: R.mode, sprinkles: r.sprinkles, format: '2025.10' }) };

    // colours
    var roleInfo = {}; (FT.roles || []).forEach(function (x) { roleInfo[x.name] = x; });
    out.color = { $type: 'color' };
    Object.keys(shown).forEach(function (k) {
      var t = { $value: color(shown[k]) }, info = roleInfo[k];
      if (info && info.use) t.$description = info.use;
      if (String(shown[k]).toUpperCase() !== String(seen[k]).toUpperCase()) t.$extensions = ext({ designed: color(seen[k]), plain: true });
      out.color[k] = t;
    });
    // gradient fills: DTCG 2025.10 `gradient` tokens beside the solid ones (accent → accent-fill). The stable
    // format has no angle, kind or colour space, so those ride in $extensions; a stop that follows a role is an alias.
    var fills = r.frosting.fills || {};
    if (Object.keys(fills).length) {
      out.gradient = { $type: 'gradient' };
      Object.keys(fills).forEach(function (k) {
        var f = fills[k], n = f.stops.length;
        out.gradient[k + '-fill'] = {
          $value: f.stops.map(function (s, i) { var m = /^role:(.+)$/.exec(s); return { color: m ? '{color.' + m[1] + '}' : color(s), position: n > 1 ? i / (n - 1) : 0 }; }),
          $description: 'Gradient fill painted over the ' + k + ' role (the solid ' + k + ' stays underneath).',
          $extensions: ext({ angle: f.angle, kind: 'linear', space: f.space }),
        };
      });
    }

    // faces
    out.font = { family: { $type: 'fontFamily' }, weight: { $type: 'fontWeight' }, size: { $type: 'dimension' } };
    ['display', 'text', 'mono'].forEach(function (slot) {
      var e = F.entryOf(faces[slot]), generic = (T.faces[slot] && T.faces[slot].generic) || 'sans-serif';
      var stack = [e ? e.family : faces[slot]].concat(generic.split(',').map(function (s) { return s.trim().replace(/^["']|["']$/g, ''); }));
      out.font.family[slot] = { $value: stack, $description: (T.faces[slot] && T.faces[slot].use) || slot,
        $extensions: ext(e ? { fontId: e.id, fit: r4(F.fitFactor(e, slot)), sizeAdjust: Math.round(F.fitFactor(e, slot) * 10000) / 100 + '%', licence: e.licence ? (e.licence.id || e.licence.spdx || null) : null } : {}) };
    });
    Object.keys(R.weights).forEach(function (k) { out.font.weight[k] = { $value: R.weights[k] }; });
    T.stepOrder.forEach(function (s) {
      var t = { $value: rem(R.stepPx[s]) };
      if (/clamp\(/.test(String(R.steps[s]))) t.$extensions = ext({ css: String(R.steps[s]), note: 'fluid: exported at its minimum' });
      out.font.size[s] = t;
    });

    // typography: one composite per emitted style
    var cls = A.classes(r);
    out.typography = { $type: 'typography' };
    R.styles.forEach(function (s) {
      var lead = typeof s.leading === 'number' ? s.leading : parseFloat(s.leading);
      var v = {
        fontFamily: '{font.family.' + s.face + '}',
        fontSize: s.step ? '{font.size.' + s.step + '}' : rem(s.sizePx),
        fontWeight: s.weightDial ? '{font.weight.' + s.weightDial + '}' : s.weight,
        letterSpacing: rem((isNaN(s.trackingEm) ? 0 : s.trackingEm) * s.sizePx),
        lineHeight: lead,
      };
      out.typography[s.name] = { $value: v, $extensions: ext({ class: cls[s.name], role: s.role, kind: s.kind, case: s.case, tnum: s.tnum, italic: s.italic, tracking: s.tracking, sizePx: s.sizePx, extension: s.extension || undefined }) };
    });
    return out;
  }

  var api = { export: exportTokens, color: color, EXT: EXT };
  root.MiseDTCG = api;
  if (typeof module !== 'undefined' && module.exports) module.exports = api;
})(typeof window !== 'undefined' ? window : globalThis);

export const MiseApply = globalThis.MiseApply;
export const MiseDTCG = globalThis.MiseDTCG;
export const FrostingTokens = globalThis.FrostingTokens;
export const FrostingColor = globalThis.FrostingColor;
export const FrostingFills = globalThis.FrostingFills;
export const FontdantTokens = globalThis.FontdantTokens;
export const FontdantLibrary = globalThis.FontdantLibrary;
export const FontdantFonts = globalThis.FontdantFonts;
export const FontdantCheck = globalThis.FontdantCheck;
export const FontdantEmit = globalThis.FontdantEmit;
export const KitchenRecipe = globalThis.KitchenRecipe;
export const KitchenSprinkles = globalThis.KitchenSprinkles;
export default MiseApply;
