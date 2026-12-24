(() => {
  const SPECIALIZATIONS = ["general","recon","infrastructure","data"];
  window.Agents = {
    deploy(state) {
      const cost = window.Economy.agentCost(state);
      if (!state.server.online || state.tokens < cost) return false;
      state.tokens -= cost;
      state.agents.count += 1;
      return true;
    },
    assign(state, id, specialization) {
      if (!SPECIALIZATIONS.includes(specialization)) return false;
      const index = Number(String(id).replace("G-",""));
      if (!Number.isInteger(index) || index < 1 || index > state.agents.count) return false;
      if (!state.agents.assignments) state.agents.assignments = {};
      state.agents.assignments[id] = specialization;
      return true;
    },
    list(state) {
      const assignments = state.agents.assignments || {};
      return Array.from({length:state.agents.count},(_,index)=>{
        const id = "G-"+String(index+1).padStart(2,"0");
        const type = SPECIALIZATIONS.includes(assignments[id]) ? assignments[id] : "general";
        const rate = type === "data" ? 0.55 : 0.5;
        return {id,status:"active",rate,type};
      });
    },
    specializations: SPECIALIZATIONS
  };
})();