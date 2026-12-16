"use strict";

const data = RISK_SNAPSHOT;
const get = id => document.getElementById(id);
const selection = new URLSearchParams(location.search);
const usd = new Intl.NumberFormat("en-US", { style: "currency", currency: "USD", maximumFractionDigits: 0 });
const quotePrice = new Intl.NumberFormat("en-US", { style: "currency", currency: "USD", minimumFractionDigits: 2, maximumFractionDigits: 6 });
const compact = new Intl.NumberFormat("en-US", {
  style: "currency", currency: "USD", notation: "compact", maximumFractionDigits: 2
});
let active = data.scenarios.find(item => item.id === selection.get("scenario"))
  ?? data.scenarios.find(item => item.id === "drawdown");

function element(tag, text = "", cls = "") {
  const node = document.createElement(tag);
  node.textContent = text;
  if (cls) node.className = cls;
  return node;
}

function stateTone(state) {
  if (["Liquidation eligible", "Stale mark", "Divergent mark"].includes(state)) return "danger";
  if (["Unpriced", "Watch"].includes(state)) return "warn";
  return "good";
}

function chip(text) {
  return element("span", text, "chip " + stateTone(text));
}

function measure(value, formatter = usd) {
  return value === null ? "Unknown" : formatter.format(Number(value));
}

function tab(name) {
  document.querySelectorAll("[data-view]").forEach(control => {
    const selected = control.dataset.view === name;
    control.setAttribute("aria-pressed", String(selected));
    get(control.dataset.view).hidden = !selected;
  });
  if (name === "history") renderHistory();
  if (name === "frontier") renderFrontier();
}

function scenario(report) {
  active = report;
  document.querySelectorAll("[data-scenario]").forEach(control => {
    control.setAttribute("aria-pressed", String(control.dataset.scenario === report.id));
  });
  get("scenario-name").textContent = report.name;
  get("scenario-rationale").textContent = report.rationale;
  get("quality-label").textContent = report.status;
  const unpricedDebt = report.unpriced > 0 && Number(report.known_debt_usd) === 0;
  get("m-eligible").textContent = unpricedDebt ? "Unknown" : report.eligible_count;
  get("m-population").textContent = report.valued_positions + " of " + report.positions + " positions priced";
  get("m-debt").textContent = unpricedDebt ? "Unknown" : measure(report.eligible_debt_usd, compact);
  get("m-share").textContent = Number(report.known_debt_usd) === 0 ? "No priced debt denominator"
    : report.eligible_debt_pct + "% of priced debt";
  get("m-capacity").textContent = report.unpriced ? "Incomplete" : measure(report.beyond_capacity_usd, compact);
  get("m-limit").textContent = measure(report.hypothetical_capacity_usd, compact) + " modelled capacity";
  get("m-unpriced").textContent = report.unpriced;

  get("cohort-bars").replaceChildren(...report.cohorts.map(item => {
    const block = element("div");
    const meta = element("div", "", "bar-label");
    meta.append(element("span", item.cohort),
                element("strong", item.unpriced ? item.unpriced + " unpriced" : item.eligible + " / " + item.positions));
    const track = element("div", "", "track");
    track.setAttribute("aria-hidden", "true");
    const fill = element("span");
    fill.style.width = 100 * item.eligible / item.positions + "%";
    track.append(fill);
    block.append(meta, track);
    return block;
  }));
  get("quote-rows").replaceChildren(...report.quotes.map(quote => {
    const row = element("div", "", "quote");
    row.append(element("strong", quote.asset + " · " + measure(quote.mark_usd, quotePrice)), chip(quote.status));
    return row;
  }));
  get("decision").textContent = report.unpriced ?
    "Exposure visibility is partial. Resolve untrusted marks before drawing a portfolio-wide conclusion." :
    Number(report.beyond_capacity_usd) > 0 ?
      "Modelled eligible debt exceeds exit capacity in this scenario." :
      "Modelled eligible debt is within the configured exit capacity.";
  get("position-detail").textContent = "Select a position to inspect its inputs and price coverage.";
  get("position-filter").value = "";
  renderPositions();
}

function renderPositions() {
  const filter = get("position-filter").value;
  const positions = active.position_details.filter(item => !filter || item.state === filter);
  const sorted = positions.slice().sort((a, b) => {
    if (a.state === "Unpriced" && b.state !== "Unpriced") return -1;
    if (b.state === "Unpriced" && a.state !== "Unpriced") return 1;
    return (a.health === null ? Infinity : Number(a.health)) - (b.health === null ? Infinity : Number(b.health));
  });
  get("position-rows").replaceChildren(...sorted.slice(0, 10).map(item => {
    const row = element("tr");
    const id = element("td");
    const control = element("button", item.position, "position");
    control.addEventListener("click", () => {
      get("position-detail").textContent = item.position + " · " + item.cohort + " · " +
        (item.price_warnings.length ? item.price_warnings.join(", ") :
          "Weighted collateral " + measure(item.weighted_usd) + " · Debt " + measure(item.debt_usd)
          + " · Health factor " + (item.health ?? "Unlevered"));
    });
    id.append(control);
    const state = element("td");
    state.append(chip(item.state));
    row.append(id, element("td", item.cohort), element("td", item.health ?? "—"),
               element("td", measure(item.debt_usd)), state);
    return row;
  }));
  get("position-count").textContent = "Showing " + Math.min(10, positions.length) + " of " + positions.length
    + " matching positions. The dataset contains all 240 positions.";
}

function chart(canvas, values, shortLabels, guide = null) {
  if (canvas.clientWidth === 0) return;
  const scale = Math.min(window.devicePixelRatio || 1, 2);
  const width = canvas.clientWidth;
  const height = canvas.clientHeight;
  canvas.width = width * scale;
  canvas.height = height * scale;
  const ctx = canvas.getContext("2d");
  ctx.scale(scale, scale);
  const left = 43, right = width - 13, top = 15, bottom = height - 26;
  const max = Math.max(20, Math.ceil(Math.max(...values, guide ?? 0) / 20) * 20);
  const x = i => left + i * (right - left) / Math.max(1, values.length - 1);
  const y = val => bottom - val * (bottom - top) / max;
  ctx.font = "11px system-ui";
  for (let i = 0; i <= 4; i++) {
    const value = max * i / 4;
    ctx.strokeStyle = "#e7dfed";
    ctx.beginPath();
    ctx.moveTo(left, y(value));
    ctx.lineTo(right, y(value));
    ctx.stroke();
    ctx.fillStyle = "#695b7a";
    ctx.fillText(value + "%", 3, y(value) + 3);
  }
  if (guide !== null) {
    ctx.setLineDash([5, 4]);
    ctx.strokeStyle = "#a64966";
    ctx.beginPath();
    ctx.moveTo(left, y(guide));
    ctx.lineTo(right, y(guide));
    ctx.stroke();
    ctx.setLineDash([]);
  }
  ctx.beginPath();
  values.forEach((value, i) => i === 0 ? ctx.moveTo(x(i), y(value)) : ctx.lineTo(x(i), y(value)));
  ctx.strokeStyle = "#7848c2";
  ctx.lineWidth = 2.5;
  ctx.stroke();
  ctx.fillStyle = "#695b7a";
  ctx.fillText(shortLabels[0], left, height - 5);
  const last = shortLabels.at(-1);
  ctx.fillText(last, right - ctx.measureText(last).width, height - 5);
}

function renderHistory() {
  const window = data.history[Number(get("window-picker").value)];
  get("history-peak").textContent = "Peak modelled eligible debt · " + measure(window.peak.eligible_debt_usd)
    + " on " + window.peak.date;
  get("history-rows").replaceChildren(...window.points.map(row => {
    const tr = element("tr");
    for (const value of [row.date, Number(row.weth_factor).toFixed(3), Number(row.wbtc_factor).toFixed(3),
                         row.eligible_count, row.eligible_debt_pct + "%"]) tr.append(element("td", String(value)));
    return tr;
  }));
  chart(get("history-chart"), window.points.map(item => Number(item.eligible_debt_pct)),
        window.points.map(item => item.date.slice(5)));
}

function renderFrontier() {
  const { points, watch_limit_pct: limit, first_grid_breach: first } = data.frontier;
  get("frontier-breach").textContent = first ?
    "First " + limit + "% watch-limit breach on the grid · WETH drawdown " + first.weth_drawdown_pct + "%" :
    "No breach on the configured grid";
  get("frontier-rows").replaceChildren(...points.filter((row, i) => i % 5 === 0 || row === first).map(row => {
    const tr = element("tr");
    for (const value of [row.weth_drawdown_pct + "%", row.eligible_count, row.eligible_debt_pct + "%",
                         row.limit_breached ? "Watch limit breached" : "Within limit"]) tr.append(element("td", String(value)));
    return tr;
  }));
  chart(get("frontier-chart"), points.map(item => Number(item.eligible_debt_pct)),
        points.map(item => item.weth_drawdown_pct + "% drawdown"), Number(limit));
}

for (const report of data.scenarios) {
  const button = element("button", report.name);
  button.dataset.scenario = report.id;
  button.addEventListener("click", () => scenario(report));
  get("scenario-options").append(button);
}
for (const status of ["Liquidation eligible", "Watch", "Healthy", "Unlevered", "Unpriced"]) {
  const option = element("option", status);
  option.value = status;
  get("position-filter").append(option);
}
for (const [index, window] of data.history.entries()) {
  const option = element("option", window.name);
  option.value = String(index);
  get("window-picker").append(option);
}
document.querySelectorAll("[data-view]").forEach(control => control.addEventListener("click", () => tab(control.dataset.view)));
get("position-filter").addEventListener("change", renderPositions);
get("window-picker").addEventListener("change", renderHistory);
window.addEventListener("resize", () => {
  if (!get("history").hidden) renderHistory();
  if (!get("frontier").hidden) renderFrontier();
});
scenario(active);
const initialView = selection.get("view");
if (["history", "frontier", "execution"].includes(initialView)) tab(initialView);
