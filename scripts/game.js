(() => {
  const freshState = () => ({tokens:0,server:{online:false,level:0},agents:{count:0}});
  const loaded = window.Save.load();
  const state = loaded ? {...freshState(), ...loaded, server:{...freshState().server,...loaded.server}, agents:{...freshState().agents,...loaded.agents}} : freshState();
  let lastTick = Date.now();
  let lastSave = 0;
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