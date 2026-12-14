/* World Plumbing Atlas: drawings for entries with no free picture. */
(function () {
  "use strict";
  const esc = s => String(s == null ? "" : s).replace(/[&<>"]/g, c => ({ "&": "&amp;", "<": "&lt;", ">": "&gt;", '"': "&quot;" }[c]));
  const hueOf = s => { let h = 0; for (const ch of String(s)) h = (h * 31 + ch.charCodeAt(0)) % 360; return h; };
  const E = {
    tap: h => `<path d="M60 52h70v18H82v26H60z" fill="#cbd5e1" stroke="#031522" stroke-width="3" stroke-linejoin="round"/><rect x="118" y="38" width="22" height="34" rx="4" fill="hsl(${h} 70% 55%)" stroke="#031522" stroke-width="3"/><path d="M71 100q-8 12 0 18q8-6 0-18z" fill="#7dd3fc" stroke="#031522" stroke-width="2.5"/>`,
    toilet: h => `<rect x="120" y="34" width="34" height="48" rx="5" fill="#f0f7ff" stroke="#031522" stroke-width="3"/><path d="M64 78h92q0 30-34 36v10H92v-12q-28-8-28-34z" fill="#f0f7ff" stroke="#031522" stroke-width="3" stroke-linejoin="round"/><ellipse cx="104" cy="78" rx="40" ry="6" fill="hsl(${h} 60% 70%)" stroke="#031522" stroke-width="2.5"/>`,
    pipe: h => `<path d="M48 60h70a20 20 0 0 1 20 20v44" fill="none" stroke="hsl(${h} 15% 70%)" stroke-width="22"/><path d="M48 60h70a20 20 0 0 1 20 20v44" fill="none" stroke="#031522" stroke-width="2" stroke-dasharray="0"/><rect x="40" y="46" width="14" height="28" rx="3" fill="hsl(${h} 60% 50%)" stroke="#031522" stroke-width="3"/><rect x="124" y="118" width="28" height="12" rx="3" fill="hsl(${h} 60% 50%)" stroke="#031522" stroke-width="3"/>`,
    valve: h => `<rect x="44" y="70" width="132" height="24" fill="#cbd5e1" stroke="#031522" stroke-width="3"/><path d="M90 60h40l8 10v24l-8 10H90l-8-10V70z" fill="#facc15" stroke="#031522" stroke-width="3"/><path d="M110 60V40" stroke="#031522" stroke-width="5"/><ellipse cx="110" cy="38" rx="26" ry="6" fill="hsl(${h} 70% 50%)" stroke="#031522" stroke-width="3"/>`,
    pump: h => `<circle cx="104" cy="82" r="34" fill="hsl(${h} 50% 45%)" stroke="#031522" stroke-width="3"/><path d="M104 48h56v20h-30" fill="#cbd5e1" stroke="#031522" stroke-width="3"/><path d="M104 82l18-14M104 82l-6 22M104 82l-20-8" stroke="#f0f7ff" stroke-width="5" stroke-linecap="round"/><circle cx="104" cy="82" r="6" fill="#f0f7ff"/>`
  };
  function pick(k) { return ({ fixture: "tap", toilet: "toilet", pipe: "pipe", valve: "valve", pump: "pump" })[k] || "tap"; }
  function draw(k, x) {
    const name = String(x[0] || ""), h = hueOf(name);
    return `<svg class="cardsvg" viewBox="0 0 220 160" preserveAspectRatio="xMidYMid meet" role="img"><circle cx="110" cy="74" r="62" fill="hsl(${h} 50% 35%)" opacity=".28"/>${E[pick(k)](h)}<text x="110" y="148" text-anchor="middle" font-size="${name.length > 28 ? 7.5 : 9}" font-weight="700" fill="#f0f7ff" font-family="Inter, sans-serif">${esc(name.length > 40 ? name.slice(0, 39) + "…" : name)}</text></svg>`;
  }
  window.PlumbArt = { draw, E };
})();