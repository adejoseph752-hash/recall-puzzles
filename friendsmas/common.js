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
