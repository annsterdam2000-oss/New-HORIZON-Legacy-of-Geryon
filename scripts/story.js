(() => {
  "use strict";

  const copy = {
    ru: {
      eyebrow: "СЮЖЕТНАЯ ЛИНИЯ / 001",
      title: "Глава I — Пробуждение",
      progress: "ПРОГРЕСС ГЛАВЫ",
      objectives: [
        "Восстановить основной узел GERYON-01",
        "Развернуть первого полевого агента",
        "Устранить инцидент INC-001",
        "Восстановить скрытый фрагмент архива"
      ],
      states: ["ОЖИДАЕТ", "ВЫПОЛНЕНО"],
      active: "ТЕКУЩАЯ ЗАДАЧА",
      complete: "ГЛАВА ЗАВЕРШЕНА",
      dialogue: {
        boot: "Оператор, основной узел не отвечает. Запустите последовательность восстановления. После запуска я помогу вам проверить остальные подсистемы.",
        agent: "Основной узел стабилен. Для восстановления сетевой инфраструктуры потребуется первый полевой агент. Я прослежу за его подключением.",
        incident: "Обнаружена нестабильность канала данных. Я приостановил приём, чтобы не допустить повреждения хранилища. Рекомендую провести диагностику INC-001.",
        archive: "Восстановление завершено. Я обнаружил запись, которую не создавал. Она адресована вашему идентификатору оператора. Временная отметка предшествует началу вашей сессии.",
        done: "Глава I завершена. Основной узел восстановлен, а первый архивный фрагмент получен. Я сохранил аномальную запись для дальнейшего анализа."
      }
    },
    en: {
      eyebrow: "STORYLINE / 001",
      title: "Chapter I — Awakening",
      progress: "CHAPTER PROGRESS",
      objectives: [
        "Restore the GERYON-01 primary node",
        "Deploy the first field agent",
        "Resolve incident INC-001",
        "Recover the hidden archive fragment"
      ],
      states: ["PENDING", "COMPLETE"],
      active: "CURRENT OBJECTIVE",
      complete: "CHAPTER COMPLETE",
      dialogue: {
        boot: "Operator, the primary node is unresponsive. Initialize the recovery sequence. Once it is online, I can help you inspect the remaining subsystems.",
        agent: "The primary node is stable. A field agent is required to restore the network infrastructure. I will monitor its deployment.",
        incident: "Data channel instability detected. I paused intake to prevent storage corruption. I recommend running the INC-001 diagnostic.",
        archive: "Recovery is complete. I found a record I did not create. It is addressed to your operator ID. Its timestamp predates the start of your session.",
        done: "Chapter I is complete. The primary node has been restored and the first archive fragment recovered. I have retained the anomalous record for further analysis."
      }
    }
  };

  let lastMarkup = "";
  const render = state => {
    const host = document.getElementById("story-content");
    if (!host) return;

    const language = window.I18n?.language === "en" ? "en" : "ru";
    const text = copy[language];
    const eyebrow = document.getElementById("story-eyebrow");
    const heading = document.getElementById("story-heading");
    if (eyebrow) eyebrow.textContent = text.eyebrow;
    if (heading) heading.textContent = text.title;
    const agentCount = Number(state.agents?.count) || 0;
    const checks = [
      Boolean(state.server?.online),
      agentCount > 0,
      state.incident?.status === "resolved",
      Boolean(state.story?.puzzleSolved)
    ];
    const completed = checks.filter(Boolean).length;
    const activeIndex = checks.findIndex(done => !done);
    const complete = activeIndex === -1;
    const dialogueKey = complete ? "done"
      : activeIndex === 0 ? "boot"
      : activeIndex === 1 ? "agent"
      : activeIndex === 2 ? "incident" : "archive";

    const markup = `
      <div class="story-progress-head">
        <span>${text.progress}</span>
        <strong>${completed} / 4</strong>
      </div>
      <div class="story-progress-track" role="progressbar" aria-valuemin="0" aria-valuemax="4" aria-valuenow="${completed}">
        <span style="width:${completed * 25}%"></span>
      </div>
      <ol class="story-objectives">
        ${text.objectives.map((objective,index) => `
          <li class="${checks[index] ? "is-complete" : index === activeIndex ? "is-active" : ""}">
            <span class="story-objective-index">0${index + 1}</span>
            <span class="story-objective-text">${objective}</span>
            <span class="story-objective-state">${checks[index] ? text.states[1] : text.states[0]}</span>
          </li>`).join("")}
      </ol>
      <div class="story-dialogue">
        <span class="eyebrow">G-01 / ${complete ? text.complete : text.active}</span>
        <p>${text.dialogue[dialogueKey]}</p>
      </div>`;

    if (markup !== lastMarkup) {
      host.innerHTML = markup;
      lastMarkup = markup;
    }
  };

  window.Story = Object.freeze({render});
})();