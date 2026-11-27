// Frontend: gets all text and links from the Java backend, then draws the page.
const API_URL = (location.hostname === "localhost" || location.hostname === "127.0.0.1")
  ? "http://localhost:8080/api/data"
  : "data.json";
let UI, DOCS, STATES;
let lang = "en", current = null, stateIdx = 0;
try { const s = localStorage.getItem("lang"); if (s === "kn" || s === "en") lang = s; } catch (e) {}

const S = 'fill="none" stroke="currentColor" stroke-width="1.8" stroke-linecap="round" stroke-linejoin="round"';
const ICONS = {
  aadhaar: `<svg width="28" height="28" viewBox="0 0 24 24" ${S}><path d="M12 3a7 7 0 0 0-7 7v2"/><path d="M19 12v-2a7 7 0 0 0-7-7"/><path d="M8 20c.6-2 .9-4 .9-6.5a3.1 3.1 0 0 1 6.2 0c0 2.5-.3 4.5-.9 6.5"/><path d="M12 14c0 2-.2 3.6-.6 5"/><path d="M5 15c0 2-.3 3.5-.8 5M19 15c0 2 .2 3.5.6 5"/></svg>`,
  pan: `<svg width="28" height="28" viewBox="0 0 24 24" ${S}><rect x="3" y="5" width="18" height="14" rx="2"/><circle cx="8.5" cy="11" r="2"/><path d="M5.5 16c.6-1.6 1.7-2.2 3-2.2s2.4.6 3 2.2M14 10h4M14 13.5h3"/></svg>`,
  voter: `<svg width="28" height="28" viewBox="0 0 24 24" ${S}><path d="M4 14h16v5H4z"/><path d="M7 14l-1-4h12l-1 4"/><path d="M10.5 8.5l1.2 1.3 2.6-3"/></svg>`,
  ration: `<svg width="28" height="28" viewBox="0 0 24 24" ${S}><path d="M3 9h18l-1.6 9a2 2 0 0 1-2 1.6H6.6a2 2 0 0 1-2-1.6z"/><path d="M8 9l3-5M16 9l-3-5"/><path d="M9 13v3M12 13v3M15 13v3"/></svg>`
};
const TICK = `<svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="var(--green)" stroke-width="2.6" stroke-linecap="round" stroke-linejoin="round"><path d="M5 12.5l4.5 4.5L19 7.5"/></svg>`;
const SHIELD = `<svg width="16" height="16" viewBox="0 0 24 24" ${S}><path d="M12 3l7 3v5c0 5-3 8-7 10-4-2-7-5-7-10V6z"/><path d="M9 12l2 2 4-4"/></svg>`;

const $ = id => document.getElementById(id);
const cards = $("cards"), panel = $("panel");

function renderStatic(){
  const u = UI[lang];
  document.documentElement.lang = lang;
  $("t-brand").textContent = u.brand; $("t-tag").textContent = u.tag;
  $("t-title").textContent = u.title; $("t-lead").textContent = u.lead; $("t-note").textContent = u.note;
  $("t-trust").innerHTML = u.trust.map(t => "<li>" + TICK + t + "</li>").join("");
  cards.setAttribute("aria-label", u.choose);
  document.querySelectorAll(".lang button").forEach(b => b.setAttribute("aria-pressed", String(b.dataset.l === lang)));
  cards.innerHTML = "";
  Object.keys(DOCS).forEach(key => {
    const d = DOCS[key][lang], b = document.createElement("button");
    b.className = "card"; b.dataset.key = key; b.setAttribute("aria-pressed", String(key === current));
    b.innerHTML = '<div class="ic">' + ICONS[key] + "</div><div><b>" + d.name + "</b><span>" + d.short + "</span></div>";
    b.onclick = () => { current = key; renderStatic(); panel.scrollIntoView({behavior:"smooth", block:"nearest"}); };
    cards.appendChild(b);
  });
  renderPanel();
}

function renderPanel(){
  if (!current){ panel.hidden = true; return; }
  const u = UI[lang], doc = DOCS[current], d = doc[lang];
  let side = '<div class="need"><small>' + u.need + "</small>" + d.need + "</div>";
  if (doc.states){
    side += '<div><label for="st">' + u.state + '</label><select id="st">' +
      STATES.map((s,i) => '<option value="' + i + '"' + (i === stateIdx ? " selected" : "") + ">" + (lang === "kn" ? s[1] : s[0]) + "</option>").join("") + "</select></div>" +
      '<a class="go" id="stGo" target="_blank" rel="noopener noreferrer" href="' + STATES[stateIdx][2] + '">' + d.cta + "</a>";
  } else {
    side += '<a class="go" target="_blank" rel="noopener noreferrer" href="' + doc.url + '">' + d.cta + "</a>";
  }
  side += '<div class="official">' + SHIELD + "<span>" + u.official + "</span></div>";
  panel.innerHTML =
    '<div class="p-head"><div class="ic">' + ICONS[current] + "</div><h2>" + d.name + "</h2></div>" +
    '<div class="p-body"><div class="steps"><h3>' + u.follow + "</h3><ol>" + d.steps.map(s => "<li>" + s + "</li>").join("") + "</ol></div>" +
    '<aside class="side">' + side + "</aside></div>";
  panel.hidden = false;
  const sel = $("st");
  if (sel) sel.onchange = () => { stateIdx = +sel.value; $("stGo").href = STATES[stateIdx][2]; };
}

document.querySelectorAll(".lang button").forEach(b => b.onclick = () => {
  lang = b.dataset.l;
  try { localStorage.setItem("lang", lang); } catch (e) {}
  if (UI) renderStatic();
});

async function init(){
  try {
    const res = await fetch(API_URL);
    if (!res.ok) throw new Error("HTTP " + res.status);
    const data = await res.json();
    UI = data.ui; DOCS = data.docs; STATES = data.states;
    renderStatic();
  } catch (e) {
    $("t-title").textContent = "Cannot reach the backend";
    $("t-lead").textContent = "Start the Java server first (see README), then refresh this page.";
  }
}
init();
