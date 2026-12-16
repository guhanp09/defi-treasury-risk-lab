(() => {
  const evidence = EXECUTION_EVIDENCE;
  const chooser = get("execution-case");
  const position = get("execution-position");
  const dollars = new Intl.NumberFormat("en-US", { style: "currency", currency: "USD", maximumFractionDigits: 2 });
  const usdText = value => dollars.format(Number(value));
  const snippets = {
    settled: "A sampled lot cleared protocol, liquidity and cost checks.",
    margin_after_costs: "None of the sampled lots covered sell-side slippage, gas, funding and the required margin.",
    capital_budget: "The remaining aggregate principal budget could not support a lot.",
    protocol_or_route_constraints: "No sampled lot cleared the protocol constraints and available exit routes.",
    sequencer_grace_period: "The recovery grace period blocked execution despite mark-based eligibility.",
  };
  const closeRule = {
    "health_factor_at_or_below_0.95": "Health factor at or below 0.95",
    small_selected_reserve: "Small collateral or debt reserve",
    selected_debt_fits_portfolio_half: "Selected debt fits within half of total debt",
    half_of_whole_account_debt: "Capped to half of total account debt",
  };
  let active;

  function option(select, value, label) {
    const item = element("option", label);
    item.value = value;
    select.append(item);
  }

  function tableRow(values, header = false) {
    const row = element("tr");
    row.append(...values.map(value => {
      const cell = element(header ? "th" : "td", value);
      if (header) cell.scope = "col";
      return cell;
    }));
    return row;
  }

  function precise(units, asset) {
    const digits = evidence.settings.reserves[asset].decimals;
    const raw = String(units).padStart(digits + 1, "0");
    const tail = raw.slice(-digits).replace(/0+$/, "");
    return raw.slice(0, -digits) + (tail ? "." + tail : "") + " " + asset;
  }

  function positionDetail() {
    const row = active.attempts.find(item => item.account === position.value);
    get("execution-detail").textContent = row ? snippets[row.status] : "No account is eligible in this case.";
    const fields = get("execution-lot");
    fields.replaceChildren();
    if (!row) return;
    const details = [["Opening debt", usdText(row.initial_debt_usd)]];
    if (row.status === "settled") {
      details.push(["Health factor", (Number(row.health_before_wad) / 1e18).toFixed(5)],
                   ["Close-factor rule", closeRule[row.close_rule]],
                   ["Principal repaid", precise(row.repaid_units, row.debt_asset)],
                   ["Borrower collateral removed", precise(row.collateral_seized_units, row.collateral_asset)],
                   ["Protocol's fee on bonus", precise(row.protocol_fee_units, row.collateral_asset)],
                   ["Exit route", row.exit_route.join(" → ")],
                   ["Venue proceeds", precise(row.venue_proceeds_units, row.debt_asset)],
                   ["Gas + funding", precise(BigInt(row.gas_units) + BigInt(row.funding_units), row.debt_asset)],
                   ["Net margin", usdText(row.net_margin_usd)]);
      for (const [asset, units] of Object.entries(row.writeoff_units)) details.push(["Reserve deficit", precise(units, asset)]);
    } else if (row.evidence) {
      details.push(["Evaluated sized lots", row.evidence.sized || 0],
                   ["Rejected after costs", row.evidence.net_negative || 0],
                   ["Debt or collateral dust rejects", row.evidence.must_not_leave_dust || 0]);
    }
    for (const [label, value] of details) fields.append(element("dt", label), element("dd", value));
  }

  function renderCase() {
    active = evidence.cases.find(item => item.id === chooser.value);
    get("execution-title").textContent = active.title;
    get("execution-description").textContent = active.description;
    get("execution-eligible").textContent = active.eligible;
    get("execution-fills").textContent = active.closed_or_partially_filled;
    get("execution-deficit").textContent = usdText(active.deficit_usd);
    const total = Number(active.initial_eligible_debt_usd);
    const rows = [["Initially eligible debt", active.initial_eligible_debt_usd], ["Principal actually repaid", active.repaid_usd]];
    get("execution-measures").replaceChildren(...rows.map(([name, value]) => {
      const group = element("div", "", "execution-bar");
      const line = element("div", "", "bar-label");
      line.append(element("span", name), element("strong", usdText(value)));
      const track = element("div", "", "track");
      const fill = element("span");
      fill.style.width = (total ? Math.min(100, 100 * Number(value) / total) : 0) + "%";
      track.append(fill);
      group.append(line, track);
      return group;
    }));
    position.replaceChildren();
    for (const attempt of active.attempts) option(position, attempt.account, attempt.account + (attempt.status === "settled" ? " · filled" : ""));
    position.disabled = !active.attempts.length;
    position.value = active.attempts.find(row => row.status === "settled")?.account || active.attempts[0]?.account || "";
    positionDetail();
  }

  for (const item of evidence.cases) option(chooser, item.id, item.title);
  const requested = selection.get("case");
  chooser.value = evidence.cases.some(item => item.id === requested) ? requested : "thin";
  chooser.addEventListener("change", renderCase);
  position.addEventListener("change", positionDetail);
  renderCase();
  get("execution-results").replaceChildren(...evidence.cases.map(item =>
    tableRow([item.title, item.eligible, item.closed_or_partially_filled, usdText(item.repaid_usd),
              usdText(item.remaining_eligible_debt_usd), usdText(item.deficit_usd)])));

  const depths = [...new Set(evidence.sensitivity.map(item => item.venue_depth_per_side_usd))];
  const costs = [...new Set(evidence.sensitivity.map(item => item.gas_usd))];
  const max = Math.max(...evidence.sensitivity.map(item => Number(item.repaid_usd)));
  get("execution-grid-head").replaceChildren(tableRow(["Gas", ...depths.map(value => compact.format(value))], true));
  get("execution-grid").replaceChildren(...costs.map(cost => {
    const group = evidence.sensitivity.filter(item => item.gas_usd === cost);
    const row = tableRow([usdText(cost), ...group.map(item => usdText(item.repaid_usd))]);
    group.forEach((item, i) => {
      row.children[i + 1].style.backgroundColor = "rgba(116, 67, 189, " + (.04 + .27 * Number(item.repaid_usd) / max) + ")";
      row.children[i + 1].title = item.executed_positions + " positions with fills";
    });
    return row;
  }));
  get("execution-waves").replaceChildren(...evidence.three_waves.carry.map((item, index) =>
    tableRow([item.wave, usdText(item.repaid_usd), usdText(evidence.three_waves.reset[index].repaid_usd)])));
  if (evidence.sources.uniswap) {
    const reference = evidence.sources.uniswap;
    get("execution-witness").textContent = reference.verified_quotes +
      " local swap quotes matched the Uniswap V2 router in both directions at Ethereum block " +
      reference.height.toLocaleString("en-US") + ". The loan book, venues and liquidation outcomes above are synthetic.";
  }
  if (evidence.sources.aave_reserves) {
    const reserves = evidence.sources.aave_reserves;
    get("execution-witness").append(" The observed-settings case uses threshold, bonus and fee fields decoded from " +
      Object.keys(reserves.assets).length + " Aave reserve configuration words at the same block.");
  }
})();
