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
      "g01.message.dormant":"No active signal. G-01 is waiting for the network to return.","g01.message.online":"Welcome, registered operator. I am G-01. The primary node is stable; I can help you get started.","g01.message.working":"Field agents are online. I will keep the primary node running and help you restore the network.","g01.status.warning":"WARNING","g01.message.warning":"A data channel is unstable. Data intake has been paused. I recommend running diagnostics.","incident.eyebrow":"SYSTEM INCIDENT / 001","incident.title":"Data channel instability","incident.status.idle":"STANDBY","incident.status.active":"ACTIVE","incident.status.diagnosed":"DIAGNOSIS COMPLETE","incident.status.resolved":"RESOLVED","incident.description.idle":"No active incident.","incident.description.active":"Synchronization failure detected. Data intake is paused until diagnostics are complete.","incident.description.diagnosed":"The fault has been isolated. Confirm recovery to restore normal data intake.","incident.description.resolved":"The data channel is stable. Normal operation has resumed.","incident.diagnose":"START 60-SECOND DIAGNOSTIC",
      "incident.diagnostic.running":"FULL SYSTEM DIAGNOSTIC IN PROGRESS","incident.diagnostic.detail":"The diagnostic cannot be interrupted. The current state is saved if you leave the page.",
      "incident.diagnostic.step1":"Polling relay input and output channels…","incident.diagnostic.step2":"Comparing packet integrity and sequence markers…","incident.diagnostic.step3":"Checking storage and primary power stability…",
      "incident.evidence.eyebrow":"DIAGNOSTIC REPORT / INC-001","incident.evidence.input":"RELAY INPUT","incident.evidence.inputNote":"Nominal signal level","incident.evidence.output":"RELAY OUTPUT","incident.evidence.outputNote":"Unexpected throughput drop","incident.evidence.integrity":"DATA INTEGRITY","incident.evidence.integrityNote":"Sequence mismatch detected","incident.evidence.storage":"STORAGE ARRAY","incident.evidence.storageNote":"Controller responding normally","incident.evidence.clue":"The primary node and storage array are stable. The fault appears between the relay input and output. A recovered log entry also predates the current operator session.",
      "incident.cause.question":"Which subsystem is the source of the fault?","incident.cause.relay":"Relay synchronization module","incident.cause.storage":"Storage controller","incident.cause.power":"Primary power core","incident.cause.hint1":"Compare the input and output values. The storage controller is responding normally.","incident.cause.hint2":"The signal reaches the relay, but does not leave it intact.",
      "incident.recovery.eyebrow":"RECOVERY PLAN","incident.recovery.prompt":"Choose a recovery sequence. Avoid restarting healthy subsystems unnecessarily.","incident.recovery.correct":"Isolate the affected relay, restore its last valid sync profile, then reconnect in validation mode.","incident.recovery.restart":"Restart the entire primary node and all connected subsystems.","incident.recovery.clear":"Clear the storage buffer and rebuild the database index.","incident.recovery.hint":"The evidence points to the relay only. Preserve the healthy node and storage array.",
      "incident.verify.eyebrow":"POST-RECOVERY VALIDATION","incident.verify.prompt":"Run the three validation checks in sequence. Each check must pass before normal intake resumes.","incident.verify.check1":"Relay output matches the input signal","incident.verify.check2":"Data sequence integrity restored","incident.verify.check3":"Storage and primary node remain stable","incident.verify.next":"RUN NEXT CHECK","incident.verify.finish":"COMPLETE RECOVERY",
      "incident.report.title":"INC-001 / RECOVERY REPORT","incident.report.body":"The relay synchronization module was isolated and restored. All three validation checks passed. Data intake has resumed. One recovered record carries a timestamp earlier than the current operator session.",
      "log.incident.diagnosticStarted":"INC-001: 60-second full diagnostic started.","log.incident.diagnosed":"INC-001: diagnostic complete. Evidence package ready for operator review.","log.incident.causeFound":"INC-001: relay synchronization fault identified.","log.incident.recoveryStarted":"INC-001: recovery sequence accepted. Starting validation.","log.incident.verify1":"INC-001: relay output validation passed.","log.incident.verify2":"INC-001: data integrity validation passed.","log.incident.verify3":"INC-001: infrastructure stability validation passed.","log.incident.resolved":"INC-001: recovery complete. Normal data intake resumed.","log.incident.started":"Incident INC-001: data channel instability detected. Data intake paused.","log.incident.diagnosed":"INC-001: diagnostics complete. Fault isolated; awaiting operator confirmation.","log.incident.resolved":"INC-001: recovery confirmed. Data intake restored.","g01.caption":"LEGACY COMPANION INTERFACE",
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
      "upgrade.desc":"Increase primary node output with every core level.","upgrade.button":"UPGRADE",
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
      "log.loaded":"Local recovery state restored.","log.cleared":"Local recovery state cleared.","save.export":"EXPORT SAVE","save.import":"IMPORT SAVE","log.save.recovered":"Primary save was invalid. Progress restored from the local backup.","log.save.unrecoverable":"Save data could not be validated. Original data was preserved; automatic saving is paused.","log.save.exportFailed":"No valid save or backup is available to export.","log.save.importInvalid":"Import rejected: this file is not a valid New HORIZON save.","log.save.importFailed":"Could not import the selected save file.",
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
      "g01.message.dormant":"Активный сигнал отсутствует. G-01 ожидает восстановления сети.","g01.message.online":"Добро пожаловать, штатный оператор. Я G-01. Основной узел стабилен — помогу освоиться.","g01.message.working":"Полевые агенты в сети. Я прослежу за основным узлом и помогу восстановить сеть.","g01.status.warning":"ПРЕДУПРЕЖДЕНИЕ","g01.message.warning":"Канал передачи данных нестабилен. Поступление данных приостановлено. Рекомендую запустить диагностику.","incident.eyebrow":"СИСТЕМНЫЙ ИНЦИДЕНТ / 001","incident.title":"Нестабильность канала данных","incident.status.idle":"ОЖИДАНИЕ","incident.status.active":"АКТИВЕН","incident.status.diagnosed":"ДИАГНОСТИКА ЗАВЕРШЕНА","incident.status.resolved":"УСТРАНЁН","incident.description.idle":"Активных инцидентов нет.","incident.description.active":"Обнаружен сбой синхронизации. Поступление данных приостановлено до завершения диагностики.","incident.description.diagnosed":"Причина сбоя локализована. Подтвердите восстановление, чтобы возобновить поступление данных.","incident.description.resolved":"Канал данных стабилен. Штатная работа возобновлена.","incident.diagnose":"ЗАПУСТИТЬ ДИАГНОСТИКУ / 60 СЕК.",
      "incident.diagnostic.running":"ВЫПОЛНЯЕТСЯ ПОЛНАЯ ДИАГНОСТИКА","incident.diagnostic.detail":"Диагностику нельзя прервать. Текущее состояние сохранится, даже если вы покинете страницу.",
      "incident.diagnostic.step1":"Проверка входящего и исходящего каналов ретранслятора…","incident.diagnostic.step2":"Сверка целостности пакетов и маркеров последовательности…","incident.diagnostic.step3":"Проверка хранилища и стабильности основного питания…",
      "incident.evidence.eyebrow":"ОТЧЁТ ДИАГНОСТИКИ / INC-001","incident.evidence.input":"ВХОД РЕТРАНСЛЯТОРА","incident.evidence.inputNote":"Нормальный уровень сигнала","incident.evidence.output":"ВЫХОД РЕТРАНСЛЯТОРА","incident.evidence.outputNote":"Неожиданное падение пропускной способности","incident.evidence.integrity":"ЦЕЛОСТНОСТЬ ДАННЫХ","incident.evidence.integrityNote":"Обнаружено расхождение последовательности","incident.evidence.storage":"МАССИВ ХРАНЕНИЯ","incident.evidence.storageNote":"Контроллер отвечает штатно","incident.evidence.clue":"Основной узел и массив хранения работают стабильно. Сбой находится между входом и выходом ретранслятора. В восстановленном журнале также есть запись, датированная раньше текущей сессии оператора.",
      "incident.cause.question":"Какая подсистема является источником сбоя?","incident.cause.relay":"Модуль синхронизации ретранслятора","incident.cause.storage":"Контроллер хранилища","incident.cause.power":"Основное энергетическое ядро","incident.cause.hint1":"Сравните входящее и исходящее значения. Контроллер хранилища отвечает штатно.","incident.cause.hint2":"Сигнал доходит до ретранслятора, но выходит из него с нарушениями.",
      "incident.recovery.eyebrow":"ПЛАН ВОССТАНОВЛЕНИЯ","incident.recovery.prompt":"Выберите последовательность восстановления. Не перезапускайте исправные подсистемы без необходимости.","incident.recovery.correct":"Изолировать неисправный ретранслятор, восстановить последний корректный профиль синхронизации и подключить его в режиме проверки.","incident.recovery.restart":"Перезапустить весь основной узел и все подключённые подсистемы.","incident.recovery.clear":"Очистить буфер хранилища и пересобрать индекс базы данных.","incident.recovery.hint":"Данные указывают только на ретранслятор. Сохраните исправные основной узел и хранилище.",
      "incident.verify.eyebrow":"КОНТРОЛЬ ПОСЛЕ ВОССТАНОВЛЕНИЯ","incident.verify.prompt":"Выполните три последовательные проверки. Штатный приём данных возобновится после успешного завершения всех этапов.","incident.verify.check1":"Выход ретранслятора соответствует входящему сигналу","incident.verify.check2":"Целостность последовательности данных восстановлена","incident.verify.check3":"Хранилище и основной узел остаются стабильными","incident.verify.next":"СЛЕДУЮЩАЯ ПРОВЕРКА","incident.verify.finish":"ЗАВЕРШИТЬ ВОССТАНОВЛЕНИЕ",
      "incident.report.title":"INC-001 / ОТЧЁТ О ВОССТАНОВЛЕНИИ","incident.report.body":"Модуль синхронизации ретранслятора изолирован и восстановлен. Все три контрольные проверки пройдены. Приём данных возобновлён. Одна из восстановленных записей содержит отметку времени, предшествующую текущей сессии оператора.",
      "log.incident.diagnosticStarted":"INC-001: запущена полная диагностика длительностью 60 секунд.","log.incident.diagnosed":"INC-001: диагностика завершена. Пакет данных готов к анализу оператором.","log.incident.causeFound":"INC-001: определена неисправность модуля синхронизации ретранслятора.","log.incident.recoveryStarted":"INC-001: последовательность восстановления принята. Начата проверка.","log.incident.verify1":"INC-001: проверка выхода ретранслятора пройдена.","log.incident.verify2":"INC-001: проверка целостности данных пройдена.","log.incident.verify3":"INC-001: проверка стабильности инфраструктуры пройдена.","log.incident.resolved":"INC-001: восстановление завершено. Штатный приём данных возобновлён.","log.incident.started":"Инцидент INC-001: обнаружена нестабильность канала данных. Поступление данных приостановлено.","log.incident.diagnosed":"INC-001: диагностика завершена. Причина локализована; ожидается подтверждение оператора.","log.incident.resolved":"INC-001: восстановление подтверждено. Поступление данных возобновлено.","g01.caption":"ВСПОМОГАТЕЛЬНЫЙ ИНТЕРФЕЙС GERYON",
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
      "upgrade.desc":"Каждый уровень ядра увеличивает выработку основного узла.","upgrade.button":"УЛУЧШИТЬ",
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
      "log.loaded":"Локальное состояние восстановления загружено.","log.cleared":"Локальное состояние восстановления сброшено.","save.export":"ЭКСПОРТ СОХРАНЕНИЯ","save.import":"ИМПОРТ СОХРАНЕНИЯ","log.save.recovered":"Основное сохранение повреждено. Прогресс восстановлен из локальной резервной копии.","log.save.unrecoverable":"Не удалось проверить сохранение. Исходные данные сохранены; автосохранение приостановлено.","log.save.exportFailed":"Нет корректного сохранения или резервной копии для экспорта.","log.save.importInvalid":"Импорт отклонён: файл не является корректным сохранением New HORIZON.","log.save.importFailed":"Не удалось импортировать выбранное сохранение.",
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