(() => {
  "use strict";
  const dictionaries = {
    en: {
      "archive.eyebrow":"RECOVERED DATA","archive.title":"Recovered archive","archive.locked":"Archive access is unavailable. Restore the primary node.",
      "archive.progress":"{count} / 04 RECORDS","archive.request":"REQUEST FRAGMENT","archive.requested":"REQUEST PROCESSED.","archive.entry.unlocked":"AVAILABLE","archive.entry.locked":"LOCKED",
      "archive.puzzle.title":"FIRST TRACE / SEQUENCE CHECK","archive.puzzle.question":"Which component activated immediately after the GERYON-01 core?",
      "archive.puzzle.answer1":"G-01","archive.puzzle.answer2":"First field agent","archive.puzzle.answer3":"Unnamed process",
      "archive.puzzle.submit":"CHECK ANSWER","archive.puzzle.correct":"Sequence confirmed. One hidden message has been recovered.",
      "archive.puzzle.wrong":"Sequence mismatch. Check the timestamps and try again.",
      "archive.message.title":"MESSAGE WITHOUT SOURCE","archive.message.body":"Welcome back, operator.",
      "g01.eyebrow":"COMPANION UNIT / 001","g01.status.dormant":"STANDBY","g01.status.online":"ONLINE","g01.status.working":"ACTIVE",
      "g01.message.dormant":"No active signal. G-01 is waiting for the network to return.","g01.message.online":"Welcome, registered operator. I am G-01. The primary node is stable; I can help you get started.","g01.message.working":"Field agents are online. I will keep the primary node running and help you restore the network.","g01.status.warning":"WARNING","g01.message.warning":"A data channel is unstable. Data intake has been paused. I recommend running diagnostics.","incident.eyebrow":"SYSTEM INCIDENT / 001","incident.title":"Data channel instability","incident.status.idle":"STANDBY","incident.status.active":"ACTIVE","incident.status.diagnosed":"DIAGNOSIS COMPLETE","incident.status.resolved":"RESOLVED","incident.description.idle":"No active incident.","incident.description.active":"Synchronization failure detected. Data intake is paused until diagnostics are complete.","incident.description.diagnosed":"The fault has been isolated. Confirm recovery to restore normal data intake.","incident.description.resolved":"The data channel is stable. Normal operation has resumed.","incident.diagnose":"RUN DIAGNOSTICS","incident.recover":"CONFIRM RECOVERY","log.incident.started":"Incident INC-001: data channel instability detected. Data intake paused.","log.incident.diagnosed":"INC-001: diagnostics complete. Fault isolated; awaiting operator confirmation.","log.incident.resolved":"INC-001: recovery confirmed. Data intake restored.","g01.caption":"LEGACY COMPANION INTERFACE",
      "connection":"LOCAL INSTANCE","intro.eyebrow":"GERYON RECOVERY INITIATIVE / 001",
      "intro.title":"Something is still <em>running.</em>",
      "intro.lead":"The network went dark. One server is responding to your signal. It is not much, but it is a beginning.",
      "node.eyebrow":"PRIMARY NODE","node.status.offline":"OFFLINE","node.status.online":"ONLINE",
      "node.condition":"NODE CONDITION","node.production":"PRODUCTION","node.condition.offline":"Unresponsive","node.condition.online":"Operational",
      "node.restore":"INITIALIZE RECOVERY","node.initialized":"NODE INITIALIZED",
      "node.hint.offline":"A manual recovery sequence is required to bring this node online.",
      "node.hint.online":"Primary node restored. The network can grow again.",
      "resource.eyebrow":"AVAILABLE RESOURCE","resource.name":"GERYON TOKENS","resource.output":"Network output",
      "infra.eyebrow":"INFRASTRUCTURE","infra.title":"Node upgrades","upgrade.name":"Reinforced power core",
      "upgrade.desc":"Increase primary node output by 50%.","upgrade.button":"UPGRADE",
      "agents.eyebrow":"AUTONOMOUS SYSTEMS","agents.title":"Field agents","agents.registry":"Agent registry","agents.empty":"No field agents deployed yet.",
      "agents.id":"AGENT ID","agents.status":"ACTIVE","agents.output":"OUTPUT","agents.type":"SPECIALIZATION",
      "agents.specialization.general":"General purpose","agents.specialization.recon":"Recon","agents.specialization.infrastructure":"Infrastructure","agents.specialization.data":"Data processing",
      "bonuses.eyebrow":"SYSTEM MODIFIERS","bonuses.title":"Active bonuses","bonuses.hide":"HIDE","bonuses.show":"SHOW","bonuses.empty":"No active bonuses. Assign specialists to activate system modifiers.","bonuses.agents":"{count} AGENTS","bonuses.recon.effect":"+{value}% network output","bonuses.infrastructure.effect":"-{value}% node upgrade cost","bonuses.data.effect":"+{value} GTK/s agent output",
      "database.eyebrow":"DATA INFRASTRUCTURE","database.title":"Data storage","database.rate.label":"DATA INTAKE","database.level":"LEVEL {level}","database.cost":"COST {cost} GTK","database.upgrade.name":"Expand storage array","database.upgrade.desc":"Increase available data capacity by 100 GB.","database.upgrade.button":"EXPAND","log.database.upgraded":"Storage array expanded to level {level}.",
      "agents.assign":"ROLE","agent.name":"Deploy agent G-01","agent.desc":"A basic process that supports token generation.","agent.button":"DEPLOY",
      "log.eyebrow":"SYSTEM OUTPUT","log.title":"Recovery log","log.live":"LIVE",
      "footer.left":"GERILS / NEW HORIZON INITIATIVE","footer.right":"ALL SYSTEMS ARE EXPERIMENTAL",
      "log.signal":"Signal detected. Awaiting operator input.","log.restored":"Geryon-01 is online. Power core stabilized.",
      "log.background.wake":"Background activity detected. Process identifier unavailable.","log.background.session":"New operator session recorded.","log.background.forwarded":"System event forwarded through a closed channel.","log.archive.denied":"Archive request denied. Required access level not met.",
      "log.upgraded":"Primary power core upgraded to level {level}.","log.deployed":"Agent {id} deployed. Autonomous production increased.",
      "log.specialized":"{id} specialization changed to {role}.",
      "log.loaded":"Local recovery state restored.","log.cleared":"Local recovery state cleared.",
      "upgrade.meta":"LEVEL {level} · COST {cost} GTK","agent.meta":"{count} DEPLOYED · COST {cost} GTK","log.time":"en-GB","locale":"en-US"
    },
    ru: {
      "archive.eyebrow":"ВОССТАНОВЛЕННЫЕ ДАННЫЕ","archive.title":"Архив","archive.locked":"Архивный раздел пока недоступен. Восстановите основной узел.",
      "archive.progress":"ЗАПИСЕЙ: {count} / 04","archive.request":"ЗАПРОСИТЬ ФРАГМЕНТ","archive.requested":"ЗАПРОС УЖЕ ОБРАБОТАН.","archive.entry.unlocked":"ДОСТУПНО","archive.entry.locked":"ЗАКРЫТО",
      "archive.puzzle.title":"ПЕРВЫЙ СЛЕД / ПРОВЕРКА ПОСЛЕДОВАТЕЛЬНОСТИ","archive.puzzle.question":"Какой компонент активировался сразу после основного контура GERYON-01?",
      "archive.puzzle.answer1":"G-01","archive.puzzle.answer2":"Первый полевой агент","archive.puzzle.answer3":"Процесс без имени",
      "archive.puzzle.submit":"ПРОВЕРИТЬ ОТВЕТ","archive.puzzle.correct":"Последовательность подтверждена. Восстановлено одно скрытое сообщение.",
      "archive.puzzle.wrong":"Последовательность не совпадает. Проверьте временные отметки и попробуйте снова.",
      "archive.message.title":"СООБЩЕНИЕ БЕЗ ИСТОЧНИКА","archive.message.body":"Welcome back, operator.",
      "g01.eyebrow":"ВСПОМОГАТЕЛЬНЫЙ МОДУЛЬ / 001","g01.status.dormant":"ОЖИДАНИЕ","g01.status.online":"В СЕТИ","g01.status.working":"АКТИВЕН",
      "g01.message.dormant":"Активный сигнал отсутствует. G-01 ожидает восстановления сети.","g01.message.online":"Добро пожаловать, штатный оператор. Я G-01. Основной узел стабилен — помогу освоиться.","g01.message.working":"Полевые агенты в сети. Я прослежу за основным узлом и помогу восстановить сеть.","g01.status.warning":"ПРЕДУПРЕЖДЕНИЕ","g01.message.warning":"Канал передачи данных нестабилен. Поступление данных приостановлено. Рекомендую запустить диагностику.","incident.eyebrow":"СИСТЕМНЫЙ ИНЦИДЕНТ / 001","incident.title":"Нестабильность канала данных","incident.status.idle":"ОЖИДАНИЕ","incident.status.active":"АКТИВЕН","incident.status.diagnosed":"ДИАГНОСТИКА ЗАВЕРШЕНА","incident.status.resolved":"УСТРАНЁН","incident.description.idle":"Активных инцидентов нет.","incident.description.active":"Обнаружен сбой синхронизации. Поступление данных приостановлено до завершения диагностики.","incident.description.diagnosed":"Причина сбоя локализована. Подтвердите восстановление, чтобы возобновить поступление данных.","incident.description.resolved":"Канал данных стабилен. Штатная работа возобновлена.","incident.diagnose":"ЗАПУСТИТЬ ДИАГНОСТИКУ","incident.recover":"ПОДТВЕРДИТЬ ВОССТАНОВЛЕНИЕ","log.incident.started":"Инцидент INC-001: обнаружена нестабильность канала данных. Поступление данных приостановлено.","log.incident.diagnosed":"INC-001: диагностика завершена. Причина локализована; ожидается подтверждение оператора.","log.incident.resolved":"INC-001: восстановление подтверждено. Поступление данных возобновлено.","g01.caption":"ВСПОМОГАТЕЛЬНЫЙ ИНТЕРФЕЙС GERYON",
      "connection":"ЛОКАЛЬНЫЙ УЗЕЛ","intro.eyebrow":"ИНИЦИАТИВА ВОССТАНОВЛЕНИЯ GERYON / 001",
      "intro.title":"Что-то всё ещё <em>работает.</em>",
      "intro.lead":"Сеть погрузилась во тьму. Один сервер ответил на твой сигнал. Немного, но это начало.",
      "node.eyebrow":"ОСНОВНОЙ УЗЕЛ","node.status.offline":"ОФЛАЙН","node.status.online":"В СЕТИ",
      "node.condition":"СОСТОЯНИЕ УЗЛА","node.production":"ПРОИЗВОДСТВО","node.condition.offline":"Не отвечает","node.condition.online":"Работает",
      "node.restore":"НАЧАТЬ ВОССТАНОВЛЕНИЕ","node.initialized":"УЗЕЛ ЗАПУЩЕН",
      "node.hint.offline":"Для запуска узла требуется ручная последовательность восстановления.",
      "node.hint.online":"Основной узел восстановлен. Сеть снова может расти.",
      "resource.eyebrow":"ДОСТУПНЫЙ РЕСУРС","resource.name":"ТОКЕНЫ GERYON","resource.output":"Выработка сети",
      "infra.eyebrow":"ИНФРАСТРУКТУРА","infra.title":"Улучшения узла","upgrade.name":"Усиленное энергетическое ядро",
      "upgrade.desc":"Увеличивает выработку основного узла на 50%.","upgrade.button":"УЛУЧШИТЬ",
      "agents.eyebrow":"АВТОНОМНЫЕ СИСТЕМЫ","agents.title":"Полевые агенты","agents.registry":"Реестр агентов","agents.empty":"Полевые агенты ещё не развёрнуты.",
      "agents.id":"ID АГЕНТА","agents.status":"АКТИВЕН","agents.output":"ВЫРАБОТКА","agents.type":"СПЕЦИАЛИЗАЦИЯ",
      "agents.specialization.general":"Общее назначение","agents.specialization.recon":"Разведка","agents.specialization.infrastructure":"Обслуживание инфраструктуры","agents.specialization.data":"Обработка данных",
      "bonuses.eyebrow":"МОДИФИКАТОРЫ СИСТЕМЫ","bonuses.title":"Активные бонусы","bonuses.hide":"СКРЫТЬ","bonuses.show":"ПОКАЗАТЬ","bonuses.empty":"Активных бонусов пока нет. Назначьте агентам специализации, чтобы включить модификаторы.","bonuses.agents":"АГЕНТОВ: {count}","bonuses.recon.effect":"+{value}% к выработке сети","bonuses.infrastructure.effect":"-{value}% к стоимости улучшений узла","bonuses.data.effect":"+{value} GTK/s к выработке агентов",
      "database.eyebrow":"ИНФРАСТРУКТУРА ДАННЫХ","database.title":"Хранилище данных","database.rate.label":"ПОСТУПЛЕНИЕ ДАННЫХ","database.level":"УРОВЕНЬ {level}","database.cost":"ЦЕНА {cost} GTK","database.upgrade.name":"Расширить массив хранения","database.upgrade.desc":"Увеличивает доступный объём хранилища на 100 ГБ.","database.upgrade.button":"РАСШИРИТЬ","log.database.upgraded":"Массив хранения расширен до уровня {level}.",
      "agents.assign":"РОЛЬ","agent.name":"Развернуть агента G-01","agent.desc":"Базовый процесс, поддерживающий генерацию токенов.","agent.button":"РАЗВЕРНУТЬ",
      "log.eyebrow":"СИСТЕМНЫЙ ВЫВОД","log.title":"Журнал восстановления","log.live":"В ЭФИРЕ",
      "footer.left":"GERILS / ИНИЦИАТИВА NEW HORIZON","footer.right":"ВСЕ СИСТЕМЫ ЭКСПЕРИМЕНТАЛЬНЫ",
      "log.signal":"Обнаружен сигнал. Ожидание команды оператора.","log.restored":"Geryon-01 в сети. Энергетическое ядро стабилизировано.",
      "log.background.wake":"Обнаружена фоновая активность. Идентификатор процесса отсутствует.","log.background.session":"Новая сессия оператора зафиксирована.","log.background.forwarded":"Служебное событие передано по закрытому каналу.","log.archive.denied":"Запрос отклонён. Недостаточный уровень доступа.",
      "log.upgraded":"Основное энергетическое ядро улучшено до уровня {level}.","log.deployed":"Агент {id} развёрнут. Автономная выработка увеличена.",
      "log.specialized":"Специализация {id} изменена: {role}.",
      "log.loaded":"Локальное состояние восстановления загружено.","log.cleared":"Локальное состояние восстановления сброшено.",
      "upgrade.meta":"УРОВЕНЬ {level} · ЦЕНА {cost} GTK","agent.meta":"РАЗВЁРНУТО: {count} · ЦЕНА {cost} GTK","log.time":"ru-RU","locale":"ru-RU"
    }
  };
  let language = localStorage.getItem("horizon-language") || "ru";
  if (!dictionaries[language]) language = "en";
  const t = (key, vars={}) => {
    let value = dictionaries[language][key] || dictionaries.en[key];
    if (!value) {
      // Never expose internal localization identifiers in the player-facing UI.
      value = language === "ru" ? "Данные интерфейса недоступны" : "Interface text unavailable";
    }
    for (const [name,replacement] of Object.entries(vars)) value=value.replaceAll("{"+name+"}",String(replacement));
    return value;
  };
  const apply = () => {
    document.documentElement.lang = language;
    document.querySelectorAll("[data-i18n]").forEach(el => { el.innerHTML=t(el.dataset.i18n); });
    document.querySelectorAll("[data-i18n-aria]").forEach(el => el.setAttribute("aria-label",t(el.dataset.i18nAria)));
    const select=document.getElementById("language-select");
    if(select) select.value=language;
    window.dispatchEvent(new CustomEvent("horizon-language-change",{detail:{language}}));
  };
  const setLanguage = next => {
    if (!dictionaries[next]) return;
    language=next; localStorage.setItem("horizon-language",language); apply();
  };
  window.I18n={t,setLanguage,get language(){return language;},get locale(){return t("locale");}};
  document.addEventListener("DOMContentLoaded",apply);
  apply();
})();