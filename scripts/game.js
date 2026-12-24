(() => {
  const freshState = () => ({tokens:0,server:{online:false,level:0},agents:{count:0,assignments:{}}});
  const loaded = window.Save.load();
  const state = loaded ? {...freshState(), ...loaded, server:{...freshState().server,...loaded.server}, agents:{...freshState().agents,...loaded.agents,assignments:{...(loaded.agents?.assignments || {})}}} : freshState();
  let lastTick = Date.now();
  let lastSave = 0;
  let renderedAgentsSignature = "";
  const $ = id => document.getElementById(id);
  const number = value => value.toLocaleString(window.I18n.locale,{minimumFractionDigits:1,maximumFractionDigits:1});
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
    $("agents-total").textContent = String(agentList.length).padStart(2,"0");
    const agentsSignature = JSON.stringify(agentList.map(agent => [agent.id,agent.type]));
    if (agentsSignature !== renderedAgentsSignature) {
      renderedAgentsSignature = agentsSignature;
      $("agents-grid").innerHTML = agentList.length ? agentList.map(agent => {
      const options = window.Agents.specializations.map(type =>
        `<option value="${type}" ${agent.type === type ? "selected" : ""}>${window.I18n.t("agents.specialization."+type)}</option>`
      ).join("");
      return `
      <article class="agent-card">
        <div class="agent-card-top"><span class="agent-indicator"></span><span class="agent-state">${window.I18n.t("agents.status")}</span></div>
        <div class="agent-avatar" aria-hidden="true">G</div>
        <h3>${agent.id}</h3>
        <div class="agent-role"><label for="role-${agent.id}">${window.I18n.t("agents.type")}</label><select id="role-${agent.id}" class="agent-specialization" data-agent-id="${agent.id}">${options}</select></div>
        <div class="agent-stats">
          <div><span>${window.I18n.t("agents.id")}</span><strong>${agent.id}</strong></div>
          <div><span>${window.I18n.t("agents.output")}</span><strong>+${number(agent.rate)} GTK/s</strong></div>
        </div>
      </article>`;
      }).join("") : `<p class="agents-empty">${window.I18n.t("agents.empty")}</p>`;
    }
    const agentCost = window.Economy.agentCost(state);
    $("agent-count").textContent = window.I18n.t("agent.meta",{count:state.agents.count,cost:agentCost});
    $("agent-button").disabled = !online || state.tokens < agentCost;
  };
  $("restore-button").addEventListener("click",() => {
    if (window.Servers.restore(state)) { log("log.restored"); render(); window.Save.store(state); }
  });
  $("upgrade-button").addEventListener("click",() => {
    if (window.Servers.upgrade(state)) { log("log.upgraded",{level:state.server.level}); render(); window.Save.store(state); }
  });
  $("agent-button").addEventListener("click",() => {
    if (window.Agents.deploy(state)) { log("log.deployed"); render(); window.Save.store(state); }
  });
  $("agents-grid").addEventListener("change",event => {
    const select = event.target.closest("select[data-agent-id]");
    if (!select) return;
    const id = select.dataset.agentId;
    if (window.Agents.assign(state,id,select.value)) {
      log("log.specialized",{id,role:window.I18n.t("agents.specialization."+select.value)});
      window.Save.store(state);
      render();
    }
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