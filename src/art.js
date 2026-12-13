// Dibujos SVG estáticos (propios, no vienen de usuarios)
export const ENV = "\n    <path d=\"M30 120 150 20 270 120V216q0 14-14 14H44q-14 0-14-14z\" fill=\"#8a1f2b\"/>\n    <g fill=\"#f4c34f\"><path d=\"M150 40l5 10 10 5-10 5-5 10-5-10-10-5 10-5z\"/><circle cx=\"105\" cy=\"62\" r=\"2.5\"/><circle cx=\"195\" cy=\"62\" r=\"2.5\"/><circle cx=\"120\" cy=\"86\" r=\"2.5\"/><circle cx=\"182\" cy=\"90\" r=\"2.5\"/></g>\n    <g class=\"letter\"><rect x=\"48\" y=\"96\" width=\"204\" height=\"110\" rx=\"8\" fill=\"#fbf3e2\" stroke=\"#e5d3ae\"/></g>\n    <path d=\"M30 120 150 190 270 120V216q0 14-14 14H44q-14 0-14-14z\" fill=\"#f8e8cf\" stroke=\"#d9c39a\" stroke-width=\"2\"/>\n    <path d=\"M30 220 120 156M270 220 180 156\" stroke=\"#e2cda3\" stroke-width=\"2\" fill=\"none\"/>\n    <g fill=\"#2f5a3c\"><path d=\"M40 150q30-6 44 16-30 6-44-16zM38 190q28-14 48 4-28 14-48-4zM258 150q-30-6-44 16 30 6 44-16zM262 200q-28-14-48 4 28 12 48-4z\"/></g>\n    <g fill=\"#c4283a\"><circle cx=\"48\" cy=\"170\" r=\"6\"/><circle cx=\"60\" cy=\"176\" r=\"6\"/><circle cx=\"252\" cy=\"196\" r=\"6\"/><circle cx=\"240\" cy=\"204\" r=\"6\"/></g>\n    <circle cx=\"228\" cy=\"168\" r=\"30\" fill=\"#e0a23b\"/><circle cx=\"228\" cy=\"168\" r=\"23\" fill=\"#f0bb52\" stroke=\"#c98a26\" stroke-width=\"2\"/>\n    <path d=\"M228 168l-14-9q-4 8 0 14zM228 168l14-9q4 8 0 14zM228 168l-8 14M228 168l8 14\" fill=\"#e0a23b\" stroke=\"#a96c14\" stroke-width=\"2\" stroke-linejoin=\"round\"/>\n  "
export const SANTA = "\n      <defs><g id=\"rd\"><ellipse cx=\"40\" cy=\"70\" rx=\"26\" ry=\"14\" fill=\"#8b5a2b\"/><path d=\"M58 62 72 42\" stroke=\"#8b5a2b\" stroke-width=\"10\" stroke-linecap=\"round\"/><ellipse cx=\"80\" cy=\"40\" rx=\"11\" ry=\"8\" fill=\"#8b5a2b\"/><path d=\"M78 33l-4-16m4 8-9-4M84 33l5-16m-5 8 8-3\" stroke=\"#5a3a1a\" stroke-width=\"3\" fill=\"none\" stroke-linecap=\"round\"/><path d=\"M24 80 14 102M34 82l-2 22M46 82l10 20M56 78l16 16\" stroke=\"#6b431f\" stroke-width=\"5\" stroke-linecap=\"round\"/><circle cx=\"84\" cy=\"38\" r=\"2\" fill=\"#222\"/></g></defs>\n      <g fill=\"#f4c34f\" font-size=\"20\"><text class=\"st\" x=\"-30\" y=\"70\">✦</text><text class=\"st\" x=\"-62\" y=\"92\" style=\"animation-delay:.2s\">✧</text><text class=\"st\" x=\"-90\" y=\"64\" style=\"animation-delay:.35s\">✦</text><text class=\"st\" x=\"-118\" y=\"88\" style=\"animation-delay:.1s\">✧</text></g>\n      <path d=\"M150 76Q190 64 232 68M318 68q10-2 22-2\" stroke=\"#6b431f\" stroke-width=\"2\" fill=\"none\"/>\n      <use href=\"#rd\" x=\"232\"/><use href=\"#rd\" x=\"322\"/><circle cx=\"412\" cy=\"43\" r=\"5\" fill=\"#e02020\"/>\n      <path d=\"M20 70h130q-4 30-34 36H44q-26-6-24-36z\" fill=\"#b3202f\"/>\n      <path d=\"M10 114h140q16 0 16-18\" stroke=\"#e0a23b\" stroke-width=\"5\" fill=\"none\" stroke-linecap=\"round\"/>\n      <ellipse cx=\"46\" cy=\"62\" rx=\"20\" ry=\"16\" fill=\"#8b5a2b\"/><path d=\"M38 48q8-8 16 0\" stroke=\"#e0a23b\" stroke-width=\"4\" fill=\"none\"/>\n      <circle cx=\"100\" cy=\"58\" r=\"20\" fill=\"#d12b3a\"/><circle cx=\"100\" cy=\"34\" r=\"11\" fill=\"#f5d2b3\"/>\n      <path d=\"M89 36q11 20 22 0q-4 12-11 12t-11-12z\" fill=\"#fff\"/>\n      <path d=\"M88 30q2-20 20-16l-4 14z\" fill=\"#d12b3a\"/><circle cx=\"110\" cy=\"14\" r=\"5\" fill=\"#fff\"/><rect x=\"88\" y=\"27\" width=\"24\" height=\"5\" rx=\"2\" fill=\"#fff\"/>\n    "
export const WAVE = "<path d=\"M2 12q16-14 32 0t32 0 30 0q16 8 32-2\" fill=\"none\" stroke=\"#7a1f2b\" stroke-width=\"1.8\" stroke-linecap=\"round\"/><path d=\"M65 6l2 4-2 4-2-4z\" fill=\"#7a1f2b\"/>"
export const DOODLES = [
 {
  "style": {
   "left": "14px",
   "top": "calc(env(safe-area-inset-top,0px) + 22px)"
  },
  "inner": "<path d=\"M8 52 36 18M36 18l-10 2M36 18l-2 10M30 26l-14 2M24 34l-14 3M30 26l12-6M18 44l10-6\"/><circle cx=\"38\" cy=\"14\" r=\"6\"/>"
 },
 {
  "style": {
   "right": "14px",
   "top": "calc(env(safe-area-inset-top,0px) + 40px)"
  },
  "inner": "<path d=\"M18 20q0-10 12-10t12 10v10l6 4v14H12V34l6-4z\"/><path d=\"M30 26v14M24 33h12M25 28l10 10M35 28 25 38\"/>"
 },
 {
  "style": {
   "left": "20px",
   "bottom": "34px",
   "width": "70px",
   "height": "70px"
  },
  "inner": "<path d=\"M26 26h10v26H26zM31 26q-6-8 0-14 6 6 0 14M22 52h18\"/>"
 },
 {
  "style": {
   "right": "18px",
   "bottom": "50px"
  },
  "inner": "<path d=\"M22 10h18v18l8 20q0 8-17 8T14 48l8-20z\"/><path d=\"M22 18h18M30 30v8M26 34h8\"/>"
 }
]
