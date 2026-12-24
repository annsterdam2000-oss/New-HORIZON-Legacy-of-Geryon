(() => {
  "use strict";

  // Immutable prototype criteria. Expanding this list requires a deliberate
  // design change; neither runtime permits nor incident decisions can edit it.
  const CRITERIA = Object.freeze({
    restricted_archive_access: Object.freeze({
      code: "W-01",
      label: "Попытка доступа к закрытому архивному фрагменту",
      description: "Запрос объекта, который не входит в текущий уровень доступа оператора."
    })
  });

  const ensureState = state => {
    if (!state.watcher || typeof state.watcher !== "object") {
      state.watcher = {nextIncidentId:1,incidents:[],permits:[],retentionQueue:[]};
    }
    state.watcher.nextIncidentId = Number.isInteger(state.watcher.nextIncidentId) ? state.watcher.nextIncidentId : 1;
    if (!Array.isArray(state.watcher.incidents)) state.watcher.incidents = [];
    if (!Array.isArray(state.watcher.permits)) state.watcher.permits = [];
    if (!Array.isArray(state.watcher.retentionQueue)) state.watcher.retentionQueue = [];
    return state.watcher;
  };

  const findPermit = (store,event,at) => store.permits.find(permit =>
    permit.status === "active" &&
    permit.eventType === event.type &&
    (permit.subject === "*" || permit.subject === (event.actor || "operator")) &&
    permit.validFrom <= at &&
    (permit.expiresAt === null || permit.expiresAt > at) &&
    (permit.maxUses === null || permit.uses < permit.maxUses)
  );

  const observe = (state,event) => {
    const store = ensureState(state);
    const at = Number.isFinite(event.at) ? event.at : Date.now();
    const criterion = CRITERIA[event.type];
    if (!criterion) return {status:"ordinary",suspicious:false,authorized:true,reported:false};

    const permit = findPermit(store,event,at);
    if (permit) {
      permit.uses += 1;
      if (permit.maxUses !== null && permit.uses >= permit.maxUses) permit.status = "consumed";
      return {status:"permitted",suspicious:true,authorized:true,reported:false,permitId:permit.id};
    }

    const incident = {
      id:"INC-"+String(store.nextIncidentId++).padStart(4,"0"),
      criterion:criterion.code,
      category:event.type,
      subject:event.actor || "operator",
      target:event.target || "unspecified",
      summary:criterion.label,
      evidence:{
        description:criterion.description,
        eventNote:typeof event.note === "string" ? event.note.slice(0,240) : "",
        observedAt:at
      },
      createdAt:at,
      expiresAt:at + 7 * 24 * 60 * 60 * 1000,
      status:"reported",
      recipient:"digital-nyx",
      retentionStatus:"active"
    };
    store.incidents.push(incident);
    return {status:"reported",suspicious:true,authorized:false,reported:true,incidentId:incident.id};
  };

  const issuePermit = (state,request) => {
    if (request.issuer !== "digital-nyx") return {ok:false,reason:"issuer_not_authorized"};
    if (!Object.hasOwn(CRITERIA,request.eventType)) return {ok:false,reason:"unknown_criterion"};
    const store = ensureState(state);
    const permit = {
      id:"PER-"+String(store.permits.length+1).padStart(4,"0"),
      issuer:"digital-nyx",
      eventType:request.eventType,
      subject:request.subject || "operator",
      validFrom:Number.isFinite(request.validFrom) ? request.validFrom : Date.now(),
      expiresAt:Number.isFinite(request.expiresAt) ? request.expiresAt : null,
      maxUses:Number.isInteger(request.maxUses) && request.maxUses > 0 ? request.maxUses : null,
      uses:0,
      status:"active"
    };
    store.permits.push(permit);
    return {ok:true,permitId:permit.id};
  };

  const requestIncidentDetails = (state,incidentId,requester,at=Date.now()) => {
    if (requester !== "digital-nyx") return {ok:false,reason:"requester_not_authorized"};
    const store = ensureState(state);
    const incident = store.incidents.find(item=>item.id===incidentId);
    if (!incident) return {ok:false,reason:"incident_not_found"};
    if (at >= incident.expiresAt) return {ok:false,reason:"retention_window_expired"};
    // Return only this incident. No candidate activity history is exposed.
    return {ok:true,incident:JSON.parse(JSON.stringify(incident))};
  };

  const resolveIncident = (state,incidentId,decision,requester) => {
    if (requester !== "digital-nyx") return {ok:false,reason:"requester_not_authorized"};
    if (!["noted","no_action","follow_up"].includes(decision)) return {ok:false,reason:"invalid_decision"};
    const store = ensureState(state);
    const incident = store.incidents.find(item=>item.id===incidentId);
    if (!incident) return {ok:false,reason:"incident_not_found"};
    incident.status = decision;
    incident.reviewedAt = Date.now();
    return {ok:true};
  };

  const sweepRetention = (state,at=Date.now()) => {
    const store = ensureState(state);
    const queued = new Set(store.retentionQueue.map(item=>item.incidentId));
    for (const incident of store.incidents) {
      if (at >= incident.expiresAt && incident.retentionStatus === "active" && !queued.has(incident.id)) {
        incident.retentionStatus = "council_review";
        store.retentionQueue.push({incidentId:incident.id,status:"awaiting_council",queuedAt:at});
      }
    }
    return store.retentionQueue.filter(item=>item.status==="awaiting_council").length;
  };

  const reviewRetention = (state,incidentId,decision,reviewer) => {
    if (reviewer !== "secret-council") return {ok:false,reason:"reviewer_not_authorized"};
    if (!["archive","delete"].includes(decision)) return {ok:false,reason:"invalid_decision"};
    const store = ensureState(state);
    sweepRetention(state);
    const incident = store.incidents.find(item=>item.id===incidentId);
    const queueItem = store.retentionQueue.find(item=>item.incidentId===incidentId && item.status==="awaiting_council");
    if (!incident || !queueItem) return {ok:false,reason:"not_ready_for_review"};
    incident.retentionStatus = "awaiting_nyx";
    queueItem.status = "awaiting_nyx";
    queueItem.councilRecommendation = decision;
    queueItem.reviewedAt = Date.now();
    return {ok:true};
  };

  const finalizeRetention = (state,incidentId,decision,requester) => {
    if (requester !== "digital-nyx") return {ok:false,reason:"requester_not_authorized"};
    if (!["archive","delete"].includes(decision)) return {ok:false,reason:"invalid_decision"};
    const store = ensureState(state);
    const index = store.incidents.findIndex(item=>item.id===incidentId);
    if (index < 0) return {ok:false,reason:"incident_not_found"};
    const incident = store.incidents[index];
    const queueItem = store.retentionQueue.find(item=>item.incidentId===incidentId && item.status==="awaiting_nyx");
    if (!queueItem) return {ok:false,reason:"council_review_required"};
    if (Date.now() < incident.expiresAt) return {ok:false,reason:"retention_window_active"};
    if (decision === "archive") {
      incident.retentionStatus = "archived";
      incident.archivedAt = Date.now();
      incident.evidence = null;
      queueItem.status = "completed";
      queueItem.finalDecision = "archive";
    } else {
      store.incidents.splice(index,1);
      queueItem.status = "completed";
      queueItem.finalDecision = "delete";
    }
    return {ok:true};
  };

  window.Watcher = Object.freeze({
    criteria:CRITERIA,
    observe,
    issuePermit,
    requestIncidentDetails,
    resolveIncident,
    reviewRetention,
    sweepRetention,
    finalizeRetention
  });
})();
