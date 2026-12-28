(() => {
  const freshState = () => ({tokens:0,server:{online:false,level:0},agents:{count:0,assignments:{}},database:{stored:0,capacity:100,level:0},research:{core:0,data:0,routing:0},story:{boot:false,g01:false,trace:false,puzzleSolved:false,watcherAccessAttempted:false,watcherAwake:false,watcherWakeLogged:false,watcherSessionLogged:false,watcherForwarded:false},incident:{introduced:false,status:"idle",startedAt:null,phase:"ready",diagnosticStartedAt:null,cause:null,recovery:null,verificationStep:0,wrongAttempts:0}});
  const loaded = window.Save.load();
  const state = loaded ? {...freshState(), ...loaded, server:{...freshState().server,...loaded.server}, agents:{...freshState().agents,...loaded.agents,assignments:{...(loaded.agents?.assignments || {})}},database:{...freshState().database,...loaded.database},research:{...freshState().research,...loaded.research},story:{...freshState().story,...loaded.story},incident:{...freshState().incident,...loaded.incident}} : freshState();
  // Offline progress: legacy saves receive a timestamp without retroactive rewards.
  const offlineNow = Date.now();
  const previousOfflineAt = loaded?.offline?.lastSeenAt;
  const validOfflineTimestamp = typeof previousOfflineAt === "number" &&
    Number.isFinite(previousOfflineAt) && previousOfflineAt > 0 && previousOfflineAt <= offlineNow;
  state.offline = {lastSeenAt:offlineNow};
  let offlineReport = null;
  if (validOfflineTimestamp && state.server.online) {
    const elapsed = Math.min((offlineNow - previousOfflineAt) / 1000, 8 * 60 * 60);
    const rate = window.Economy.getRate(state);
    const reward = Number.isFinite(rate) && rate > 0 ? rate * elapsed : 0;
    if (Number.isFinite(reward) && reward > 0 && Number.isFinite(state.tokens + reward)) {
      state.tokens += reward;
      offlineReport = {reward,seconds:elapsed};
    }
  }
  // Migrate existing saves without resetting progress: infer chapter unlocks from current game state.
  if (state.server.online) {
    state.story.boot = true;
    state.story.g01 = true;
  }
  if (state.agents.count > 0) state.story.trace = true;
  // Upgrade old incident saves without resetting progress or replaying completed incidents.
  if (loaded && !loaded.incident?.phase) {
    state.incident.phase = state.incident.status === "resolved" ? "resolved"
      : state.incident.status === "diagnosed" ? "identify" : "ready";
    state.incident.diagnosticStartedAt = null;
    state.incident.cause = null;
    state.incident.recovery = null;
    state.incident.verificationStep = 0;
    state.incident.wrongAttempts = 0;
  }
  window.Watcher.sweepRetention(state);
  let lastTick = Date.now();
  let lastSave = 0;
  let renderedAgentCount = -1;
  let renderedAgentLanguage = null;
  let renderedArchiveSignature = "";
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
  const renderOfflineReport = () => {
    const panel = $("offline-report");
    if (!panel || !offlineReport) return;
    const hours = Math.floor(offlineReport.seconds / 3600);
    const minutes = Math.floor((offlineReport.seconds % 3600) / 60);
    const duration = hours > 0
      ? window.I18n.t("offline.duration.hours",{hours,minutes})
      : window.I18n.t("offline.duration.minutes",{minutes:Math.max(1,minutes)});
    $("offline-reward").textContent = number(offlineReport.reward) + " GTK";
    $("offline-duration").textContent = duration;
    panel.hidden = false;
    log("log.offline.received",{amount:number(offlineReport.reward),duration});
  };
  const startFirstIncident = () => {
    if (!state.server.online || state.agents.count < 1 || state.incident.introduced) return;
    state.incident.introduced = true;
    state.incident.status = "active";
    state.incident.phase = "ready";
    state.incident.startedAt = Date.now();
    log("log.incident.started");
    window.Save.store(state);
  };
  const renderArchive = () => {
    const story = state.story;
    const signature = JSON.stringify(story) + "|" + window.I18n.language;
    if (signature === renderedArchiveSignature) return;
    renderedArchiveSignature = signature;
    const entries = [
      {id:"01",title:"Протокол восстановления",body:"GERYON-01 / BOOT SEQUENCE\nПитание: стабильно.\nОсновной контур: отвечает.\nЛокальная учётная запись оператора: принята.\nПримечание: конфигурация узла восстановлена не полностью.",unlocked:story.boot},
      {id:"02",title:"Карточка вспомогательного модуля",body:"G-01 / COMPANION UNIT\nНазначение: сопровождение штатного оператора и помощь при обслуживании узла.\nСостояние: готов к активации.\nПримечание: модуль распознал текущую учётную запись как штатную. Основание распознавания в доступной конфигурации отсутствует.",unlocked:story.g01},
      {id:"03",title:"Фрагмент журнала запуска",body:"Локальный журнал / восстановленный фрагмент\n03:14:02 — GERYON-01: основной контур запущен.\n03:14:08 — G-01: вспомогательный модуль активен.\n03:14:11 — FIELD PROCESS: первый агент зарегистрирован.\n03:14:12 — [процесс без имени]: фоновая активность обнаружена.",unlocked:story.trace}
    ];
    const count = entries.filter(entry=>entry.unlocked).length + (story.puzzleSolved ? 1 : 0);
    $("archive-count").textContent = String(count).padStart(2,"0") + " / 04";
    $("archive-intro").textContent = story.boot ? "Обнаружены фрагменты локального архива. Часть данных повреждена." : window.I18n.t("archive.locked");
    $("archive-entries").innerHTML = entries.map(entry => entry.unlocked
      ? `<article class="archive-entry"><div class="archive-entry-head"><span>${entry.id} / ${entry.title}</span><b>${window.I18n.t("archive.entry.unlocked")}</b></div><pre>${entry.body}</pre></article>`
      : `<article class="archive-entry is-locked"><div class="archive-entry-head"><span>${entry.id} / ${entry.title}</span><b>${window.I18n.t("archive.entry.locked")}</b></div><p>${entry.id==="03" ? "Требуется регистрация первого полевого агента." : "Требуется восстановление основного узла."}</p>${entry.id==="03" && story.boot && !story.watcherAccessAttempted ? `<button type="button" class="archive-request-button" data-watcher-action="restricted_archive_access">${window.I18n.t("archive.request")}</button>` : entry.id==="03" && story.watcherAccessAttempted ? `<p class="archive-request-status">${window.I18n.t("archive.requested")}</p>` : ""}</article>`).join("");
    const puzzle = $("archive-puzzle");
    if (!story.trace) {
      puzzle.hidden = true;
      puzzle.innerHTML = "";
    } else if (!story.puzzleSolved) {
      puzzle.hidden = false;
      puzzle.innerHTML = `<p class="eyebrow">${window.I18n.t("archive.puzzle.title")}</p><h3>${window.I18n.t("archive.puzzle.question")}</h3><div class="puzzle-options"><button type="button" data-archive-answer="g01">${window.I18n.t("archive.puzzle.answer1")}</button><button type="button" data-archive-answer="agent">${window.I18n.t("archive.puzzle.answer2")}</button><button type="button" data-archive-answer="unknown">${window.I18n.t("archive.puzzle.answer3")}</button></div><p class="puzzle-feedback" id="puzzle-feedback" aria-live="polite"></p>`;
    } else {
      puzzle.hidden = false;
      puzzle.innerHTML = `<article class="archive-entry archive-message"><div class="archive-entry-head"><span>${window.I18n.t("archive.message.title")}</span><b>UNKNOWN</b></div><p class="unknown-message">${window.I18n.t("archive.message.body")}</p></article><p class="puzzle-feedback is-correct">${window.I18n.t("archive.puzzle.correct")}</p>`;
    }
  };
  const scheduledObserverEvents = new Set();
  const startBackgroundObserver = () => {
    if (!state.server.online || !state.story.g01) return;
    if (!state.story.watcherAwake) {
      state.story.watcherAwake = true;
      window.Save.store(state);
    }
    // The observer stays unnamed in the player's interface during Chapter 1.
    const schedule = (flag, key, delay) => {
      if (state.story[flag] || scheduledObserverEvents.has(flag)) return;
      scheduledObserverEvents.add(flag);
      window.setTimeout(() => {
        scheduledObserverEvents.delete(flag);
        if (state.story[flag]) return;
        state.story[flag] = true;
        log(key);
        window.Save.store(state);
      }, delay);
    };
    schedule("watcherWakeLogged","log.background.wake",450);
    schedule("watcherSessionLogged","log.background.session",1350);
    schedule("watcherForwarded","log.background.forwarded",2600);
  };
  const renderIncidentWorkflow = () => {
    const incident = state.incident;
    const host = $("incident-workflow");
    if (!host) return;
    if (!incident.introduced || incident.status === "resolved") {
      host.innerHTML = incident.status === "resolved"
        ? `<div class="incident-report"><strong>${window.I18n.t("incident.report.title")}</strong><p>${window.I18n.t("incident.report.body")}</p></div>`
        : "";
      return;
    }
    if (incident.phase === "diagnosing") {
      const elapsed = Math.max(0,(Date.now() - incident.diagnosticStartedAt) / 1000);
      const remaining = Math.max(0,Math.ceil(60 - elapsed));
      const progress = Math.min(100,(elapsed / 60) * 100);
      if (remaining === 0) {
        incident.phase = "identify";
        incident.diagnosisCompletedAt = Date.now();
        log("log.incident.diagnosed");
        window.Save.store(state);
        renderIncidentWorkflow();
        return;
      }
      host.innerHTML = `
        <div class="diagnostic-progress">
          <div class="diagnostic-progress-head"><strong>${window.I18n.t("incident.diagnostic.running")}</strong><span>${remaining}s</span></div>
          <div class="diagnostic-track"><span style="width:${progress.toFixed(1)}%"></span></div>
          <p>${window.I18n.t("incident.diagnostic.detail")}</p>
          <ul class="diagnostic-feed">
            <li>${window.I18n.t("incident.diagnostic.step1")}</li>
            <li>${window.I18n.t("incident.diagnostic.step2")}</li>
            <li>${window.I18n.t("incident.diagnostic.step3")}</li>
          </ul>
        </div>`;
      return;
    }
    if (incident.phase === "identify") {
      host.innerHTML = `
        <div class="incident-evidence">
          <p class="eyebrow">${window.I18n.t("incident.evidence.eyebrow")}</p>
          <div class="evidence-grid">
            <article><span>${window.I18n.t("incident.evidence.input")}</span><strong>100%</strong><small>${window.I18n.t("incident.evidence.inputNote")}</small></article>
            <article><span>${window.I18n.t("incident.evidence.output")}</span><strong class="is-warning">37%</strong><small>${window.I18n.t("incident.evidence.outputNote")}</small></article>
            <article><span>${window.I18n.t("incident.evidence.integrity")}</span><strong class="is-warning">18.4%</strong><small>${window.I18n.t("incident.evidence.integrityNote")}</small></article>
            <article><span>${window.I18n.t("incident.evidence.storage")}</span><strong class="is-good">96%</strong><small>${window.I18n.t("incident.evidence.storageNote")}</small></article>
          </div>
          <p class="incident-clue">${window.I18n.t("incident.evidence.clue")}</p>
          <p class="incident-question">${window.I18n.t("incident.cause.question")}</p>
          <div class="incident-choice-list">
            <button type="button" data-incident-cause="relay_sync">${window.I18n.t("incident.cause.relay")}</button>
            <button type="button" data-incident-cause="storage_controller">${window.I18n.t("incident.cause.storage")}</button>
            <button type="button" data-incident-cause="power_core">${window.I18n.t("incident.cause.power")}</button>
          </div>
          <p class="incident-feedback" id="incident-feedback" aria-live="polite"></p>
        </div>`;
      return;
    }
    if (incident.phase === "recovery") {
      host.innerHTML = `
        <div class="incident-recovery">
          <p class="eyebrow">${window.I18n.t("incident.recovery.eyebrow")}</p>
          <p>${window.I18n.t("incident.recovery.prompt")}</p>
          <div class="incident-choice-list">
            <button type="button" data-incident-recovery="isolate_restore">${window.I18n.t("incident.recovery.correct")}</button>
            <button type="button" data-incident-recovery="restart_node">${window.I18n.t("incident.recovery.restart")}</button>
            <button type="button" data-incident-recovery="clear_buffer">${window.I18n.t("incident.recovery.clear")}</button>
          </div>
          <p class="incident-feedback" id="incident-feedback" aria-live="polite"></p>
        </div>`;
      return;
    }
    if (incident.phase === "verify") {
      const checks = ["incident.verify.check1","incident.verify.check2","incident.verify.check3"];
      host.innerHTML = `
        <div class="incident-verification">
          <p class="eyebrow">${window.I18n.t("incident.verify.eyebrow")}</p>
          <p>${window.I18n.t("incident.verify.prompt")}</p>
          <ol class="verification-list">${checks.map((key,index)=>`<li class="${index < incident.verificationStep ? "is-complete" : ""}">${window.I18n.t(key)}</li>`).join("")}</ol>
          <button type="button" class="button button-primary" data-incident-verify>${window.I18n.t(incident.verificationStep >= 3 ? "incident.verify.finish" : "incident.verify.next")}</button>
        </div>`;
    }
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
    const databaseCost = window.Database.upgradeCost(state);
    const databaseRate = window.Database.getRate(state);
    const databasePercent = state.database.capacity > 0 ? Math.min(100,(state.database.stored/state.database.capacity)*100) : 0;
    $("database-used").textContent = number(state.database.stored) + " GB";
    $("database-capacity").textContent = number(state.database.capacity) + " GB";
    $("database-level").textContent = window.I18n.t("database.level",{level:state.database.level});
    $("database-rate").textContent = number(databaseRate) + " GB/s";
    $("database-cost").textContent = window.I18n.t("database.cost",{cost:databaseCost});
    $("database-fill").style.width = databasePercent + "%";
    $("database-progress").setAttribute("aria-valuenow",databasePercent.toFixed(1));
    $("database-upgrade-button").disabled = !online || state.tokens < databaseCost;
    $("database-upgrade-button").textContent = window.I18n.t("database.upgrade.button");
    renderResearch();
    const upgradeCost = window.Economy.upgradeCost(state);
    $("upgrade-level").textContent = window.I18n.t("upgrade.meta",{level:state.server.level,cost:upgradeCost});
    $("upgrade-button").disabled = !online || state.tokens < upgradeCost;
    const agentList = window.Agents.list(state);
    const incidentActive = state.incident.status === "active" || state.incident.status === "diagnosed";
    const g01State = !online ? "dormant" : incidentActive ? "warning" : agentList.length ? "working" : "online";
    $("g01-panel").dataset.state = g01State;
    $("g01-status").textContent = window.I18n.t("g01.status."+g01State);
    $("g01-message").textContent = window.I18n.t("g01.message."+g01State);
    const incidentPanel = $("incident-panel");
    incidentPanel.hidden = !state.incident.introduced;
    $("incident-status").textContent = window.I18n.t("incident.status."+state.incident.status);
    $("incident-description").textContent = window.I18n.t("incident.description."+state.incident.status);
    $("incident-diagnose").hidden = state.incident.status !== "active" || state.incident.phase !== "ready";
    renderIncidentWorkflow();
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
    renderArchive();
    window.Story.render(state);
    const agentCost = window.Economy.agentCost(state);
    $("agent-count").textContent = window.I18n.t("agent.meta",{count:state.agents.count,cost:agentCost});
    $("agent-button").disabled = !online || state.tokens < agentCost;
  };
  let renderedResearchSignature = "";
  const renderResearch = () => {
    const grid = $("research-grid");
    if (!grid) return;
    const items = window.Research.list(state).map(item => ({
      ...item,
      affordable: state.server.online && state.tokens >= item.tokenCost && state.database.stored >= item.dataCost && item.level < item.maxLevel
    }));
    const signature = window.I18n.language + "|" + items.map(item =>
      [item.id,item.level,item.maxLevel,item.tokenCost,item.dataCost,item.affordable].join(":")
    ).join("|");
    if (signature === renderedResearchSignature) return;
    renderedResearchSignature = signature;
    grid.innerHTML = items.map(item => {
      return `<article class="research-card">
        <div class="research-card-head"><h3>${window.I18n.t("research."+item.id+".name")}</h3><span>${window.I18n.t("research.level",{level:item.level,max:item.maxLevel})}</span></div>
        <p>${window.I18n.t("research."+item.id+".desc")}</p>
        <div class="research-effect">${window.I18n.t("research.effect",{value:item.effect})}</div>
        <div class="research-cost"><span>${window.I18n.t("research.cost",{tokens:item.tokenCost})}</span><span>${window.I18n.t("research.dataCost",{data:item.dataCost})}</span></div>
        <button type="button" class="button button-secondary" data-research="${item.id}" ${!item.affordable ? "disabled" : ""}>${window.I18n.t(item.level >= item.maxLevel ? "research.max" : "research.acquire")}</button>
      </article>`;
    }).join("");
  };
  const renderBonuses = agents => {
    const counts = {
      recon:agents.filter(agent=>agent.type==="recon").length,
      infrastructure:agents.filter(agent=>agent.type==="infrastructure").length,
      data:agents.filter(agent=>agent.type==="data").length
    };
    const entries = [];
    if (counts.recon) entries.push({type:"recon",count:counts.recon,effect:window.I18n.t("bonuses.recon.effect",{value:Math.min(counts.recon*2.5,25).toFixed(1)})});
    if (counts.infrastructure) entries.push({type:"infrastructure",count:counts.infrastructure,effect:window.I18n.t("bonuses.infrastructure.effect",{value:Math.min(counts.infrastructure*4,40)})});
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
    if (window.Servers.restore(state)) { state.story.boot=true; state.story.g01=true; log("log.restored"); render(); window.Save.store(state); startBackgroundObserver(); }
  });
  $("upgrade-button").addEventListener("click",() => {
    if (window.Servers.upgrade(state)) { log("log.upgraded",{level:state.server.level}); render(); window.Save.store(state); }
  });
  $("agent-button").addEventListener("click",() => {
    if (window.Agents.deploy(state)) { const deployed = window.Agents.list(state).at(-1); if (!state.story.trace) state.story.trace=true; log("log.deployed",{id:deployed.id}); startFirstIncident(); render(); window.Save.store(state); }
  });
  $("incident-diagnose").addEventListener("click",() => {
    if (state.incident.status !== "active" || state.incident.phase !== "ready") return;
    state.incident.phase = "diagnosing";
    state.incident.diagnosticStartedAt = Date.now();
    log("log.incident.diagnosticStarted");
    render();
    window.Save.store(state);
  });
  $("incident-workflow").addEventListener("click",event => {
    const cause = event.target.closest("[data-incident-cause]");
    if (cause && state.incident.phase === "identify") {
      if (cause.dataset.incidentCause === "relay_sync") {
        state.incident.cause = cause.dataset.incidentCause;
        state.incident.phase = "recovery";
        log("log.incident.causeFound");
        render();
        window.Save.store(state);
      } else {
        state.incident.wrongAttempts += 1;
        const feedback = $("incident-feedback");
        if (feedback) feedback.textContent = window.I18n.t(state.incident.wrongAttempts > 1 ? "incident.cause.hint2" : "incident.cause.hint1");
        window.Save.store(state);
      }
      return;
    }
    const recovery = event.target.closest("[data-incident-recovery]");
    if (recovery && state.incident.phase === "recovery") {
      if (recovery.dataset.incidentRecovery === "isolate_restore") {
        state.incident.recovery = recovery.dataset.incidentRecovery;
        state.incident.phase = "verify";
        log("log.incident.recoveryStarted");
        render();
        window.Save.store(state);
      } else {
        state.incident.wrongAttempts += 1;
        const feedback = $("incident-feedback");
        if (feedback) feedback.textContent = window.I18n.t("incident.recovery.hint");
        window.Save.store(state);
      }
      return;
    }
    if (event.target.closest("[data-incident-verify]") && state.incident.phase === "verify") {
      if (state.incident.verificationStep < 3) {
        state.incident.verificationStep += 1;
        log("log.incident.verify" + state.incident.verificationStep);
      }
      if (state.incident.verificationStep >= 3) {
        state.incident.status = "resolved";
        state.incident.phase = "resolved";
        state.incident.completedAt = Date.now();
        log("log.incident.resolved");
      }
      render();
      window.Save.store(state);
    }
  });
  $("research-grid").addEventListener("click",event => {
    const button = event.target.closest("[data-research]");
    if (!button) return;
    if (window.Research.purchase(state,button.dataset.research)) {
      log("log.research.completed",{name:window.I18n.t("research."+button.dataset.research+".name")});
      render();
      window.Save.store(state);
    }
  });
  $("database-upgrade-button").addEventListener("click",() => {
    if (window.Database.upgrade(state)) { log("log.database.upgraded",{level:state.database.level}); render(); window.Save.store(state); }
  });
  $("archive-entries").addEventListener("click",event => {
    const request = event.target.closest("[data-watcher-action]");
    if (!request || state.story.watcherAccessAttempted) return;
    const result = window.Watcher.observe(state,{
      type:request.dataset.watcherAction,
      actor:"operator",
      target:"archive.fragment.03",
      note:"Оператор запросил закрытый архивный фрагмент до выполнения условия доступа."
    });
    state.story.watcherAccessAttempted = true;
    log("log.archive.denied");
    if (result.reported) {
      // The report is routed internally to the digital Nyx queue.
      state.story.lastWatcherIncident = result.incidentId;
    }
    render();
    window.Save.store(state);
  });
  $("archive-puzzle").addEventListener("click",event => {
    const answer = event.target.closest("[data-archive-answer]");
    if (!answer || state.story.puzzleSolved) return;
    if (answer.dataset.archiveAnswer === "g01") {
      state.story.puzzleSolved = true;
      log("archive.puzzle.correct");
      render();
      window.Save.store(state);
    } else {
      const feedback = $("puzzle-feedback");
      if (feedback) feedback.textContent = window.I18n.t("archive.puzzle.wrong");
    }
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
  $("save-export").addEventListener("click",() => {
    if (!window.Save.exportFile()) log("log.save.exportFailed");
  });
  $("save-import").addEventListener("click",() => $("save-import-file").click());
  $("save-import-file").addEventListener("change",async event => {
    const file = event.target.files?.[0];
    if (!file) return;
    try {
      await window.Save.importFile(file);
      window.location.reload();
    } catch (error) {
      log(error.message === "invalid-save" ? "log.save.importInvalid" : "log.save.importFailed");
    }
    event.target.value = "";
  });
  renderOfflineReport();
  window.Save.store(state);
  if (window.Save.status === "recovered") log("log.save.recovered");
  else if (window.Save.status === "unrecoverable") log("log.save.unrecoverable");
  else if (loaded) log("log.loaded");
  startBackgroundObserver();
  startFirstIncident();
  window.setInterval(() => {
    const now = Date.now();
    const elapsed = Math.min((now-lastTick)/1000,10);
    lastTick = now;
    window.Economy.tick(state,elapsed);
    window.Database.tick(state,elapsed);
    render();
    if (now-lastSave > 3000) { state.offline.lastSeenAt = now; window.Watcher.sweepRetention(state); window.Save.store(state); lastSave = now; }
  },250);
  render();
  window.addEventListener("pagehide",() => { state.offline.lastSeenAt = Date.now(); window.Save.store(state); });
  window.addEventListener("horizon-language-change",render);
  window.Game = {state, reset() { Object.assign(state,freshState()); window.Save.clear(); log("log.cleared"); render(); }};
})();