(() => {
  const freshState = () => ({tokens:0,server:{online:false,level:0},agents:{count:0,assignments:{}}});
  const loaded = window.Save.load();
  const state = loaded ? {...freshState(), ...loaded, server:{...freshState().server,...loaded.server}, agents:{...freshState().agents,...loaded.agents,assignments:{...(loaded.agents?.assignments || {})}}} : freshState();
  let lastTick = Date.now();
  let lastSave = 0;
  let renderedAgentCount = -1;
  let renderedAgentLanguage = null;
  const $ = id => document.getElementById(id);
  const number = value => value.toLocaleString(window.I18n.locale,{minimumFractionDigits:1,maximumFractionDigits:1});
  const precise = value => value.toLocaleString(window.I18n.locale,{minimumFractionDigits:2,maximumFractionDigits:2});
  const log = (key, vars={}) => {
    const row = document.createElement("p");
    const time = document.createElement("time");
    const text = document.createElement("span");
    time.textContent = new Date().toLocaleTimeString(window.I18n.locale,{hour12:false});
    text.textContent = window.I18n.t(key,vars);
    row.append(time,text);
    $("log").prepend(row);
    while ($("log").children.length > 12) $("log").lastElementChild.remove();
  };
  const render = () => {
    const online = state.server.online;
    const rate = window.Economy.getRate(state);
    const bonusesExpanded = $("bonuses-toggle").getAttribute("aria-expanded") === "true";
    $("bonuses-toggle").querySelector("[data-bonus-label]").textContent = window.I18n.t(bonusesExpanded ? "bonuses.hide" : "bonuses.show");
    $("tokens").textContent = number(state.tokens);
    $("output").textContent = number(rate) + " GTK/s";
    $("production").innerHTML = number(rate) + ' <small>GTK / SEC</small>';
    $("condition").textContent = window.I18n.t(online ? "node.condition.online" : "node.condition.offline");
    $("server-status").classList.toggle("online",online);
    $("server-status").innerHTML = "<i></i> " + window.I18n.t(online ? "node.status.online" : "node.status.offline");
    document.querySelector(".server-visual").classList.toggle("active",online);
    $("restore-button").disabled = online;
    $("restore-button").textContent = window.I18n.t(online ? "node.initialized" : "node.restore");
    $("server-hint").textContent = window.I18n.t(online ? "node.hint.online" : "node.hint.offline");
    const upgradeCost = window.Economy.upgradeCost(state);
    $("upgrade-level").textContent = window.I18n.t("upgrade.meta",{level:state.server.level,cost:upgradeCost});
    $("upgrade-button").disabled = !online || state.tokens < upgradeCost;
    const agentList = window.Agents.list(state);
    const g01State = !online ? "dormant" : agentList.length ? "working" : "online";
    $("g01-panel").dataset.state = g01State;
    $("g01-status").textContent = window.I18n.t("g01.status."+g01State);
    $("g01-message").textContent = window.I18n.t("g01.message."+g01State);
    $("g01-caption").textContent = window.I18n.language === "ru"
      ? "СТАРЫЙ СИГНАЛ. НОВОЕ НАЧАЛО."
      : "AN OLD SIGNAL. A NEW BEGINNING.";
    $("agents-total").textContent = String(agentList.length).padStart(2,"0");
    if (agentList.length !== renderedAgentCount || window.I18n.language !== renderedAgentLanguage) {
      renderedAgentCount = agentList.length;
      renderedAgentLanguage = window.I18n.language;
      $("agents-grid").innerHTML = agentList.length ? agentList.map(agent => {
      const options = window.Agents.specializations.map(type =>
        `<button type="button" class="agent-role-option ${agent.type === type ? "is-selected" : ""}" data-specialization="${type}">${window.I18n.t("agents.specialization."+type)}</button>`
      ).join("");
      return `
      <article class="agent-card">
        <div class="agent-card-top"><span class="agent-indicator"></span><span class="agent-state">${window.I18n.t("agents.status")}</span></div>
        <div class="agent-avatar" aria-hidden="true">G</div>
        <h3>${agent.id}</h3>
        <div class="agent-role">
          <label>${window.I18n.t("agents.type")}</label>
          <button type="button" class="agent-specialization" data-role-toggle aria-expanded="false">${window.I18n.t("agents.specialization."+agent.type)} <span aria-hidden="true">▾</span></button>
          <div class="agent-role-menu" data-role-menu hidden>${options}</div>
        </div>
        <div class="agent-stats">
          <div><span>${window.I18n.t("agents.id")}</span><strong>${agent.id}</strong></div>
          <div><span>${window.I18n.t("agents.output")}</span><strong>+${precise(agent.rate)} GTK/s</strong></div>
        </div>
      </article>`;
      }).join("") : `<p class="agents-empty">${window.I18n.t("agents.empty")}</p>`;
    }
    renderBonuses(agentList);
    const agentCost = window.Economy.agentCost(state);
    $("agent-count").textContent = window.I18n.t("agent.meta",{count:state.agents.count,cost:agentCost});
    $("agent-button").disabled = !online || state.tokens < agentCost;
  };
  const renderBonuses = agents => {
    const counts = {
      recon:agents.filter(agent=>agent.type==="recon").length,
      infrastructure:agents.filter(agent=>agent.type==="infrastructure").length,
      data:agents.filter(agent=>agent.type==="data").length
    };
    const entries = [];
    if (counts.recon) entries.push({type:"recon",count:counts.recon,effect:window.I18n.t("bonuses.recon.effect",{value:(counts.recon*5).toFixed(0)})});
    if (counts.infrastructure) entries.push({type:"infrastructure",count:counts.infrastructure,effect:window.I18n.t("bonuses.infrastructure.effect",{value:Math.min(counts.infrastructure*5,50)})});
    if (counts.data) entries.push({type:"data",count:counts.data,effect:window.I18n.t("bonuses.data.effect",{value:precise(counts.data*0.05)})});
    $("bonuses-list").innerHTML = entries.length ? entries.map(item => `
      <article class="bonus-card">
        <div class="bonus-card-top"><h3>${window.I18n.t("agents.specialization."+item.type)}</h3><span class="bonus-count">${window.I18n.t("bonuses.agents",{count:item.count})}</span></div>
        <p class="bonus-effect">${item.effect}</p>
      </article>`).join("") : `<p class="bonus-empty">${window.I18n.t("bonuses.empty")}</p>`;
  };
  $("bonuses-toggle").addEventListener("click",() => {
    const expanded = $("bonuses-toggle").getAttribute("aria-expanded")==="true";
    $("bonuses-toggle").setAttribute("aria-expanded",String(!expanded));
    $("bonuses-content").hidden = expanded;
    $("bonuses-toggle").querySelector("[data-bonus-label]").textContent = window.I18n.t(expanded ? "bonuses.show" : "bonuses.hide");
  });
  $("restore-button").addEventListener("click",() => {
    if (window.Servers.restore(state)) { log("log.restored"); render(); window.Save.store(state); }
  });
  $("upgrade-button").addEventListener("click",() => {
    if (window.Servers.upgrade(state)) { log("log.upgraded",{level:state.server.level}); render(); window.Save.store(state); }
  });
  $("agent-button").addEventListener("click",() => {
    if (window.Agents.deploy(state)) { const deployed = window.Agents.list(state).at(-1); log("log.deployed",{id:deployed.id}); render(); window.Save.store(state); }
  });
  $("agents-grid").addEventListener("click",event => {
    const toggle = event.target.closest("[data-role-toggle]");
    if (toggle) {
      const menu = toggle.parentElement.querySelector("[data-role-menu]");
      const opening = menu.hidden;
      $("agents-grid").querySelectorAll("[data-role-menu]").forEach(item => { item.hidden = true; });
      $("agents-grid").querySelectorAll("[data-role-toggle]").forEach(item => item.setAttribute("aria-expanded","false"));
      menu.hidden = !opening;
      toggle.setAttribute("aria-expanded",String(opening));
      return;
    }
    const option = event.target.closest("[data-specialization]");
    if (!option) return;
    const card = option.closest(".agent-card");
    const id = card.querySelector(".agent-role-menu").parentElement.querySelector("[data-role-toggle]").closest(".agent-card").querySelector("h3").textContent;
    const specialization = option.dataset.specialization;
    if (window.Agents.assign(state,id,specialization)) {
      const toggleButton = card.querySelector("[data-role-toggle]");
      toggleButton.innerHTML = window.I18n.t("agents.specialization."+specialization) + ' <span aria-hidden="true">▾</span>';
      const updatedAgent = window.Agents.list(state).find(item => item.id === id);
      card.querySelector(".agent-stats > div:last-child strong").textContent = "+" + precise(updatedAgent.rate) + " GTK/s";
      card.querySelectorAll(".agent-role-option").forEach(item => item.classList.toggle("is-selected",item === option));
      card.querySelector("[data-role-menu]").hidden = true;
      toggleButton.setAttribute("aria-expanded","false");
      log("log.specialized",{id,role:window.I18n.t("agents.specialization."+specialization)});
      window.Save.store(state);
    }
  });
  document.addEventListener("click",event => {
    if (event.target.closest(".agent-role")) return;
    $("agents-grid").querySelectorAll("[data-role-menu]").forEach(item => { item.hidden = true; });
    $("agents-grid").querySelectorAll("[data-role-toggle]").forEach(item => item.setAttribute("aria-expanded","false"));
  });
  document.addEventListener("keydown",event => {
    if (event.key !== "Escape") return;
    $("agents-grid").querySelectorAll("[data-role-menu]").forEach(item => { item.hidden = true; });
    $("agents-grid").querySelectorAll("[data-role-toggle]").forEach(item => item.setAttribute("aria-expanded","false"));
  });
  if (loaded) log("log.loaded");
  window.setInterval(() => {
    const now = Date.now();
    const elapsed = Math.min((now-lastTick)/1000,10);
    lastTick = now;
    window.Economy.tick(state,elapsed);
    render();
    if (now-lastSave > 3000) { window.Save.store(state); lastSave = now; }
  },250);
  render();
  window.addEventListener("horizon-language-change",render);
  window.Game = {state, reset() { Object.assign(state,freshState()); window.Save.clear(); log("log.cleared"); render(); }};
})();