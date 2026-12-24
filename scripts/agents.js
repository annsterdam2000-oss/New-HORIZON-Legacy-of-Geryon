(() => {
  window.Agents = {
    deploy(state) {
      const cost = window.Economy.agentCost(state);
      if (!state.server.online || state.tokens < cost) return false;
      state.tokens -= cost;
      state.agents.count += 1;
      return true;
    },
    list(state) {
      return Array.from({length:state.agents.count},(_,index)=>({
        id:"G-"+String(index+1).padStart(2,"0"),
        status:"active",
        rate:0.5,
        type:"general"
      }));
    }
  };
})();