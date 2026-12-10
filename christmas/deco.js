// Falling snow and a string of fairy lights across the top
(function(){
  const big = innerWidth > 900, n = big ? 28 : 16;
  const snow = document.createElement("div"); snow.className = "snow"; snow.setAttribute("aria-hidden", "true");
  for (let i = 0; i < n; i++){ const s = document.createElement("i"); s.textContent = "❄"; s.style.left = Math.random() * 100 + "vw";
    s.style.fontSize = (big ? 1 + Math.random() * 1.8 + "vh" : 8 + Math.random() * 12 + "px"); s.style.animationDuration = 9 + Math.random() * 12 + "s"; s.style.animationDelay = -Math.random() * 20 + "s"; snow.append(s); }
  const cols = ["#E8C26A", "#C8202F", "#8DD41A", "#2A8FD6", "#F1E7D2"], W = Math.max(320, innerWidth), k = Math.max(6, Math.round(W / 55));
  let path = "M0 6", bulbs = "";
  for (let i = 0; i <= k; i++){ const x = i * W / k, y = 6 + (i % 2 ? 22 : 6); path += ` Q${x - W / k / 2} ${i % 2 ? 30 : 18} ${x} ${y}`;
    if (i) bulbs += `<g class="b" style="animation-delay:${(i % 5) * .45}s"><rect x="${x - 3}" y="${y}" width="6" height="5" rx="1" fill="#2b2b2b"/><ellipse cx="${x}" cy="${y + 13}" rx="6" ry="9" fill="${cols[i % cols.length]}"/></g>`; }
  const lights = document.createElement("div"); lights.className = "lights"; lights.setAttribute("aria-hidden", "true");
  lights.innerHTML = `<svg viewBox="0 0 ${W} 46"><path d="${path}" stroke="#3b0a10" stroke-width="2" fill="none"/>${bulbs}</svg>`;
  const cane = document.createElement("div"); cane.className = "cane"; cane.setAttribute("aria-hidden", "true");
  document.addEventListener("DOMContentLoaded", () => { document.body.prepend(lights); document.body.prepend(snow); document.body.append(cane); });
})();
