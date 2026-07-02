const STORAGE_KEY = "svp_stats_v1";

// Fixed conjugation order: Yo, Tú, Él/Ella/Ud., Nosotros, Ellos/Ellas/Uds.
const DISPLAY_ORDER = [0, 1, 2, 3, 4]; // indices into PERSONS / tense answer arrays

const homeViewEl = document.getElementById("homeView");
const quizViewEl = document.getElementById("quizView");
const practiceViewEl = document.getElementById("practiceView");
const gameTiles = document.querySelectorAll(".game-tile");
const backBtnEl = document.getElementById("backBtn");
const ruleListEl = document.getElementById("ruleList");
const tenseTabsEl = document.getElementById("tenseTabs");
const verbCardEl = document.getElementById("verbCard");
const tenseLabelEl = document.getElementById("tenseLabel");
const verbNameEl = document.getElementById("verbName");
const verbTranslationEl = document.getElementById("verbTranslation");
const verbMetaEl = document.getElementById("verbMeta");
const chartEl = document.getElementById("chart");
const quizForm = document.getElementById("quizForm");
const newVerbBtn = document.getElementById("newVerbBtn");
const checkBtn = document.getElementById("checkBtn");
const scoreEl = document.getElementById("score");
const hintBtn = document.getElementById("hintBtn");
const hintPanelEl = document.getElementById("hintPanel");

let currentTense = "presente";
let currentVerbKey = null;
let checked = false;
let session = { correct: 0, total: 0 };

function loadStats() {
  try {
    return JSON.parse(localStorage.getItem(STORAGE_KEY)) || {};
  } catch {
    return {};
  }
}

function saveStats(stats) {
  localStorage.setItem(STORAGE_KEY, JSON.stringify(stats));
}

function statKey(verbKey, tense) {
  return `${verbKey}:${tense}`;
}

function stripAccents(str) {
  return str.normalize("NFD").replace(/[̀-ͯ]/g, "");
}

function normalize(str) {
  return stripAccents(str.trim().toLowerCase());
}

function getTense(key) {
  return TENSES.find((t) => t.key === key);
}

function renderTenseTabs() {
  tenseTabsEl.innerHTML = "";
  TENSES.forEach((t) => {
    const btn = document.createElement("button");
    btn.type = "button";
    btn.className = `tense-tab color-${t.color}`;
    btn.textContent = t.enabled ? t.shortLabel : `${t.shortLabel} · soon`;
    btn.disabled = !t.enabled;
    if (t.key === currentTense) btn.classList.add("active");
    btn.addEventListener("click", () => {
      currentTense = t.key;
      renderTenseTabs();
      renderVerb();
    });
    tenseTabsEl.appendChild(btn);
  });
}

function pickVerb(tense) {
  const stats = loadStats();
  const keys = Object.keys(VERBS);
  const weights = keys.map((k) => {
    const s = stats[statKey(k, tense)];
    if (!s) return 3; // unseen verbs get a boost
    return 1 + s.misses * 2; // missed verbs come up more often
  });
  const total = weights.reduce((a, b) => a + b, 0);
  let r = Math.random() * total;
  for (let i = 0; i < keys.length; i++) {
    r -= weights[i];
    if (r <= 0) return keys[i];
  }
  return keys[keys.length - 1];
}

function renderVerb() {
  checked = false;
  currentVerbKey = pickVerb(currentTense);
  const verb = VERBS[currentVerbKey];
  const tense = getTense(currentTense);

  verbCardEl.className = "verb-card";
  tenseLabelEl.className = `tense-label color-${tense.color}`;
  tenseLabelEl.textContent = tense.label;
  verbNameEl.textContent = currentVerbKey;
  verbTranslationEl.textContent = verb.translation;
  verbMetaEl.textContent = `${verb.participioPresente} · ${verb.participioPasado}`;

  chartEl.innerHTML = "";
  hintPanelEl.hidden = true;
  hintPanelEl.textContent = "";
  hintBtn.classList.remove("active");

  const tbody = document.createElement("tbody");
  DISPLAY_ORDER.forEach((personIndex) => {
    const row = document.createElement("tr");
    row.className = "cell";
    row.dataset.personIndex = personIndex;

    const rowHead = document.createElement("th");
    rowHead.scope = "row";
    rowHead.textContent = PERSONS[personIndex];
    row.appendChild(rowHead);

    const td = document.createElement("td");
    const input = document.createElement("input");
    input.type = "text";
    input.autocapitalize = "off";
    input.spellcheck = false;
    td.appendChild(input);
    row.appendChild(td);

    tbody.appendChild(row);
  });
  chartEl.appendChild(tbody);

  checkBtn.textContent = "Check";
  checkBtn.disabled = false;
  const firstInput = chartEl.querySelector("input");
  if (firstInput) firstInput.focus();
}

function handleCheck(e) {
  e.preventDefault();
  if (checked) {
    renderVerb();
    return;
  }

  const verb = VERBS[currentVerbKey];
  const answers = verb.tenses[currentTense];
  const stats = loadStats();
  const key = statKey(currentVerbKey, currentTense);
  const prev = stats[key] || { misses: 0 };
  let allCorrect = true;

  chartEl.querySelectorAll(".cell").forEach((cell) => {
    const personIndex = Number(cell.dataset.personIndex);
    const input = cell.querySelector("input");
    const correctAnswer = answers[personIndex];
    const isCorrect = normalize(input.value) === normalize(correctAnswer);

    cell.classList.remove("correct", "incorrect");
    cell.classList.add(isCorrect ? "correct" : "incorrect");
    input.disabled = true;

    const oldAnswerNote = cell.querySelector(".answer");
    if (oldAnswerNote) oldAnswerNote.remove();

    if (!isCorrect) {
      allCorrect = false;
      const note = document.createElement("div");
      note.className = "answer";
      note.textContent = `→ ${correctAnswer}`;
      cell.querySelector("td").appendChild(note);
    }

    session.total++;
    if (isCorrect) session.correct++;
  });

  stats[key] = { misses: allCorrect ? Math.max(0, prev.misses - 1) : prev.misses + 1 };
  saveStats(stats);

  checked = true;
  checkBtn.textContent = "Next verb";
  updateScore();
}

function updateScore() {
  scoreEl.textContent = `Session: ${session.correct} / ${session.total} correct`;
}

function renderRules() {
  ruleListEl.innerHTML = "";
  TENSES.filter((t) => t.enabled && ENDING_RULES[t.key]).forEach((t) => {
    const rules = ENDING_RULES[t.key];

    const card = document.createElement("div");
    card.className = "rule-card";

    const header = document.createElement("div");
    header.className = `tense-label color-${t.color}`;
    header.textContent = t.label;
    card.appendChild(header);

    const table = document.createElement("table");
    table.className = "rule-table";

    const thead = document.createElement("thead");
    const headRow = document.createElement("tr");
    ["", "-AR", "-ER", "-IR"].forEach((text) => {
      const th = document.createElement("th");
      th.textContent = text;
      headRow.appendChild(th);
    });
    thead.appendChild(headRow);
    table.appendChild(thead);

    const tbody = document.createElement("tbody");
    SHORT_PERSONS.forEach((person, i) => {
      const row = document.createElement("tr");

      const rowHead = document.createElement("th");
      rowHead.scope = "row";
      rowHead.textContent = person;
      row.appendChild(rowHead);

      ["ar", "er", "ir"].forEach((group) => {
        const td = document.createElement("td");
        td.textContent = `-${rules[group][i]}`;
        row.appendChild(td);
      });

      tbody.appendChild(row);
    });
    table.appendChild(tbody);
    card.appendChild(table);

    ruleListEl.appendChild(card);
  });
}

function verbRoot(verbKey) {
  return verbKey.slice(0, -2);
}

function toggleHint() {
  const showing = !hintPanelEl.hidden;
  if (showing) {
    hintPanelEl.hidden = true;
    hintBtn.classList.remove("active");
    return;
  }

  hintPanelEl.textContent = `Root: ${verbRoot(currentVerbKey)}-`;
  hintPanelEl.hidden = false;
  hintBtn.classList.add("active");
}

function switchView(view) {
  homeViewEl.hidden = view !== "home";
  quizViewEl.hidden = view !== "quiz";
  practiceViewEl.hidden = view !== "practice";
  backBtnEl.hidden = view === "home";
  if (view === "practice" && !ruleListEl.childElementCount) renderRules();
}

gameTiles.forEach((tile) => {
  tile.addEventListener("click", () => switchView(tile.dataset.view));
});

backBtnEl.addEventListener("click", () => switchView("home"));

newVerbBtn.addEventListener("click", renderVerb);
quizForm.addEventListener("submit", handleCheck);
hintBtn.addEventListener("click", toggleHint);

renderTenseTabs();
renderVerb();
updateScore();
switchView("home");

if ("serviceWorker" in navigator) {
  window.addEventListener("load", () => {
    navigator.serviceWorker.register("service-worker.js").catch(() => {});
  });
}
