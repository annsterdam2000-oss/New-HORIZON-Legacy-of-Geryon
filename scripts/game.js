(() => {
  const freshState = () => ({tokens:0,server:{online:false,level:0},agents:{count:0}});
  const loaded = window.Save.load();
  const state = loaded ? {...freshState(), ...loaded, server:{...freshState().server,...loaded.server}, agents:{...freshState().agents,...loaded.agents}} : freshState();
  let lastTick = Date.now();
  let lastSave = 0;
  const $ = id => document.getElementById(id);
  const number = value => value.toLocaleString("en-US",{minimumFractionDigits:1,maximumFractionDigits:1});
  const log = message => {
    const row = document.createElement("p");
    const time = document.createElement("time");
    const text = document.createElement("span");
    time.textContent = new Date().toLocaleTimeString("en-GB",{hour12:false});
    text.textContent = message;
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
    $("condition").textContent = online ? "Operational" : "Unresponsive";
    $("server-status").classList.toggle("online",online);
    $("server-status").innerHTML = "<i></i> " + (online ? "ONLINE" : "OFFLINE");
    document.querySelector(".server-visual").classList.toggle("active",online);
    $("restore-button").disabled = online;
    $("restore-button").textContent = online ? "NODE INITIALIZED" : "INITIALIZE RECOVERY";
    $("server-hint").textContent = online ? "Primary node restored. The network can grow again." : "A manual recovery sequence is required to bring this node online.";
    const upgradeCost = window.Economy.upgradeCost(state);
    $("upgrade-level").textContent = "LEVEL " + state.server.level + " · COST " + upgradeCost + " GTK";
    $("upgrade-button").disabled = !online || state.tokens < upgradeCost;
    const agentCost = window.Economy.agentCost(state);
    $("agent-count").textContent = state.agents.count + " DEPLOYED · COST " + agentCost + " GTK";
    $("agent-button").disabled = !online || state.tokens < agentCost;
  };
  $("restore-button").addEventListener("click",() => {
    if (window.Servers.restore(state)) { log("Geryon-01 is online. Power core stabilized."); render(); window.Save.store(state); }
  });
  $("upgrade-button").addEventListener("click",() => {
    if (window.Servers.upgrade(state)) { log("Primary power core upgraded to level " + state.server.level + "."); render(); window.Save.store(state); }
  });
  $("agent-button").addEventListener("click",() => {
    if (window.Agents.deploy(state)) { log("Agent G-01 deployed. Autonomous production increased."); render(); window.Save.store(state); }
  });
  if (loaded) log("Local recovery state restored.");
  window.setInterval(() => {
    const now = Date.now();
    const elapsed = Math.min((now-lastTick)/1000,10);
    lastTick = now;
    window.Economy.tick(state,elapsed);
    render();
    if (now-lastSave > 3000) { window.Save.store(state); lastSave = now; }
  },250);
  render();
  window.Game = {state, reset() { Object.assign(state,freshState()); window.Save.clear(); log("Local recovery state cleared."); render(); }};
})();