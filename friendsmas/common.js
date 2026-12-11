// Shared database helpers for the Friendsmas quiz
const SB = {url: "https://oimxvojtenywbbaypehj.supabase.co", key: "sb_publishable_iV6TJoTYIR52kgDq55jWmg_Z2PJrl_F"};
try { const a = new URLSearchParams(location.search).get("api"); if (a) SB.url = a; } catch (e) {}
async function db(path, opts){
  opts = opts || {};
  const r = await fetch(SB.url + "/rest/v1/" + path, Object.assign({}, opts, {cache: "no-store",
    headers: Object.assign({apikey: SB.key, Authorization: "Bearer " + SB.key, "Content-Type": "application/json"}, opts.headers || {})}));
  if (!r.ok){ let m = r.status + ""; try { const j = await r.json(); m = j.message || m; } catch (e) {} throw new Error(m); }
  const t = await r.text(); return t ? JSON.parse(t) : null;
}
async function getState(){ return (await db("friendsmas_state?id=eq.1&select=*"))[0]; }
function getPlayers(){ return db("friendsmas_players?select=id,name,created_at&order=created_at"); }
function getAnswers(q){ return db("friendsmas_answers?select=player_id,q,choice,ms" + (q != null ? "&q=eq." + q : "") + "&limit=5000"); }
const rpc = (fn, body) => db("rpc/" + fn, {method: "POST", body: JSON.stringify(body)});
const esc = s => String(s).replace(/[&<>"']/g, c => ({"&": "&amp;", "<": "&lt;", ">": "&gt;", '"': "&quot;", "'": "&#39;"}[c]));
function rankList(players, answers, upto){
  const t = totals(answers, upto);
  return players.map(p => ({id: p.id, name: p.name, score: t[p.id] || 0, joined: p.created_at}))
    .sort((a, b) => b.score - a.score || (a.joined < b.joined ? -1 : 1));
}
function loadImg(el, urls){ let i = 0; const next = () => { if (i < urls.length){ el.src = urls[i++]; } else el.style.display = "none"; };
  el.onerror = next; next(); }

// Navigation shared by the big screen and the phone remote
function nextOf(S){ const N = QUESTIONS.length;
  if (S.phase === "lobby" || S.phase === "intro") return ["roster", -1];
  if (S.phase === "roster") return ["question", 0];
  if (S.phase === "question") return ["reveal", S.q];
  if (S.phase === "reveal") return ["board", S.q];
  if (S.phase === "board") return S.q + 1 < N ? ["question", S.q + 1] : ["end3", S.q];
  if (S.phase === "end3") return ["end2", S.q];
  if (S.phase === "end2") return ["end", S.q];
  if (S.phase === "end") return ["full", S.q];
  return null; }
function prevOf(S){
  if (S.phase === "question") return S.q > 0 ? ["board", S.q - 1] : ["roster", -1];
  if (S.phase === "roster") return ["lobby", -1];
  if (S.phase === "reveal") return ["question", S.q];
  if (S.phase === "board") return ["reveal", S.q];
  if (S.phase === "end3") return ["board", S.q];
  if (S.phase === "end2") return ["end3", S.q];
  if (S.phase === "end") return ["end2", S.q];
  if (S.phase === "full") return ["end", S.q];
  if (S.phase === "intro") return ["lobby", -1];
  return null; }
// Move from the screen we think we're on to a new one (ignored if someone else already moved it)
async function step(pin, S, to){
  try { return await rpc("friendsmas_step", {p_pin: pin, p_from_phase: S.phase, p_from_q: S.q, p_phase: to[0], p_q: to[1]}); }
  catch (e) { if (/friendsmas_step|function|schema cache/i.test(e.message)) { await rpc("friendsmas_set", {p_pin: pin, p_phase: to[0], p_q: to[1]}); return true; } throw e; }
}

// Selfies: fetched separately (only for the players we need), cached
const PHOTOS = {};
async function getPhotos(ids){
  const need = ids.filter(id => !(id in PHOTOS)); if (!need.length) return PHOTOS;
  try { const r = await db("friendsmas_players?select=id,photo&id=in.(" + need.join(",") + ")"); r.forEach(x => PHOTOS[x.id] = (typeof x.photo === "string" && /^data:image\/(jpeg|png|webp);base64,[A-Za-z0-9+/=]+$/.test(x.photo)) ? x.photo : null); }
  catch (e) { need.forEach(id => PHOTOS[id] = null); }
  return PHOTOS;
}
