(() => {
  window.Agents = {
    deploy(state) {
      const cost = window.Economy.agentCost(state);
      if (!state.server.online || state.tokens < cost) return false;
      state.tokens -= cost;
      state.agents.count += 1;
      return true;
    }
  };
})();