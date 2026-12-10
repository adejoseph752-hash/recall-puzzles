// Recall: Christmas · shared helpers for the host screen, phones and the remote.
// Every game is a room with its own code; everything is read and written for that room only.
const SB = {url: "https://oimxvojtenywbbaypehj.supabase.co", key: "sb_publishable_iV6TJoTYIR52kgDq55jWmg_Z2PJrl_F"};
async function db(path, opts){
  opts = opts || {};
  const r = await fetch(SB.url + "/rest/v1/" + path, Object.assign({}, opts, {cache: "no-store",
    headers: Object.assign({apikey: SB.key, Authorization: "Bearer " + SB.key, "Content-Type": "application/json"}, opts.headers || {})}));
  if (!r.ok){ let m = r.status + ""; try { const j = await r.json(); m = j.message || m; } catch (e) {} throw new Error(m); }
  const t = await r.text(); return t ? JSON.parse(t) : null;
}
const rpc = (fn, body) => db("rpc/" + fn, {method: "POST", body: JSON.stringify(body)});
const esc = s => String(s).replace(/[&<>"']/g, c => ({"&": "&amp;", "<": "&lt;", ">": "&gt;", '"': "&quot;", "'": "&#39;"}[c]));
const cleanCode = s => String(s || "").toUpperCase().replace(/[^A-Z0-9]/g, "").slice(0, 6);

// Room state: {code, state, q_index, q_started_at, questions: [ids], require_photo}. Exposed as S.phase / S.q.
async function getRoom(code){
  const r = (await db("xq_rooms?code=eq." + encodeURIComponent(code) + "&select=code,state,q_index,q_started_at,questions,require_photo"))[0];
  if (!r) return null;
  return {code: r.code, phase: r.state, q: r.q_index, started_at: r.q_started_at, ids: r.questions || [], require_photo: !!r.require_photo};
}
const roomQs = R => (R && R.ids || []).map(id => QBYID[id]).filter(Boolean);
function getPlayers(code){ return db("xq_players?room=eq." + encodeURIComponent(code) + "&select=id,name,joined_at&order=joined_at"); }
async function getAnswers(code, q){
  const a = await db("xq_answers?room=eq." + encodeURIComponent(code) + "&select=player,q_index,choice,ms" + (q != null ? "&q_index=eq." + q : "") + "&limit=5000");
  return a.map(x => ({player_id: x.player, q: x.q_index, choice: x.choice, ms: x.ms}));
}

// Scoring: a correct answer scores 1,000 minus up to 500 for time taken. Wrong or no answer: 0.
function points(Q, choice, ms){ if (!Q || choice !== Q.c || ms == null || ms > (TIME_LIMIT + 2) * 1000) return 0;
  return Math.round(1000 - 500 * Math.min(1, Math.max(0, ms) / (TIME_LIMIT * 1000))); }
function totals(qs, answers, upto){ const t = {};
  for (const a of answers){ if (upto != null && a.q > upto) continue; t[a.player_id] = (t[a.player_id] || 0) + points(qs[a.q], a.choice, a.ms); }
  return t; }
function rankList(qs, players, answers, upto){
  const t = totals(qs, answers, upto);
  return players.map(p => ({id: p.id, name: p.name, score: t[p.id] || 0, joined: p.joined_at}))
    .sort((a, b) => b.score - a.score || (a.joined < b.joined ? -1 : 1));
}
function loadImg(el, urls){ let i = 0; const next = () => { if (i < urls.length){ el.src = urls[i++]; } else el.style.display = "none"; };
  el.onerror = next; next(); }

// Navigation shared by the big screen and the phone remote
function nextOf(S, N){
  if (S.phase === "lobby") return ["roster", -1];
  if (S.phase === "roster") return ["question", 0];
  if (S.phase === "question") return ["reveal", S.q];
  if (S.phase === "reveal") return ["board", S.q];
  if (S.phase === "board") return S.q + 1 < N ? ["question", S.q + 1] : ["end3", S.q];
  if (S.phase === "end3") return ["end2", S.q];
  if (S.phase === "end2") return ["end", S.q];
  return null; }
function prevOf(S){
  if (S.phase === "question") return S.q > 0 ? ["board", S.q - 1] : ["roster", -1];
  if (S.phase === "roster") return ["lobby", -1];
  if (S.phase === "reveal") return ["question", S.q];
  if (S.phase === "board") return ["reveal", S.q];
  if (S.phase === "end3") return ["board", S.q];
  if (S.phase === "end2") return ["end3", S.q];
  if (S.phase === "end") return ["end2", S.q];
  return null; }
// Move from the screen we think we're on to a new one (ignored if someone else already moved it)
function step(code, key, S, to){
  return rpc("xq_host_step", {p_code: code, p_key: key, p_from_state: S.phase, p_from_index: S.q, p_state: to[0], p_index: to[1]});
}

// Pick a fresh random set of question ids, mixing the topics
// Every game gets a set number of picture questions: 4 in a 20-question game, 2 in a 10.
const picQuota = n => Math.max(1, Math.round(n / 5));
function pickQuestions(n, avoid){
  const pool = QUESTIONS.filter(Q => !Q.off && !(avoid && avoid.has(Q.id)));
  const shuf = a => a.sort(() => Math.random() - .5);
  const out = shuf(pool.filter(Q => Q.pic)).slice(0, picQuota(n));
  const by = {}; pool.filter(Q => !Q.pic).forEach(Q => (by[Q.id[0]] = by[Q.id[0]] || []).push(Q));
  Object.values(by).forEach(shuf);
  const groups = shuf(Object.keys(by));
  while (out.length < n && groups.some(g => by[g].length)) for (const g of groups){ if (out.length < n && by[g].length) out.push(by[g].pop()); }
  return out.sort(() => Math.random() - .5).map(Q => Q.id);
}

// Selfies: fetched separately (only for the players we need), cached
const PHOTOS = {};
async function getPhotos(ids){
  const need = ids.filter(id => !(id in PHOTOS)); if (!need.length) return PHOTOS;
  try { const r = await db("xq_players?select=id,photo&id=in.(" + need.join(",") + ")"); r.forEach(x => PHOTOS[x.id] = (typeof x.photo === "string" && /^data:image\/(jpeg|png|webp);base64,[A-Za-z0-9+/=]+$/.test(x.photo)) ? x.photo : null);
    need.forEach(id => { if (!(id in PHOTOS)) PHOTOS[id] = null; }); }
  catch (e) { need.forEach(id => PHOTOS[id] = null); }
  return PHOTOS;
}
const ord = n => n + (["th","st","nd","rd"][(n % 100 - 20) % 10] || ["th","st","nd","rd"][n % 100] || "th");
