(() => {
  const Economy = {
    baseRate: 0.5,
    getRate(state) {
      if (!state.server.online) return 0;
      const agents = window.Agents.list(state);
      const agentRate = agents.reduce((total,agent)=>total+agent.rate,0);
      const reconCount = agents.filter(agent=>agent.type==="recon").length;
      const baseOutput = this.baseRate * (1 + state.server.level * 0.5) + agentRate;
      return baseOutput * (1 + reconCount * 0.05);
    },
    upgradeCost(state) {
      const baseCost = Math.floor(25 * Math.pow(1.8, state.server.level));
      const infrastructureCount = window.Agents.list(state).filter(agent=>agent.type==="infrastructure").length;
      const discount = Math.min(infrastructureCount * 0.05, 0.5);
      return Math.max(1,Math.floor(baseCost * (1-discount)));
    },
    agentCost(state) { return Math.floor(100 * Math.pow(1.65, state.agents.count)); },
    tick(state, seconds) {
      state.tokens += this.getRate(state) * seconds;
    }
  };
  window.Economy = Economy;
})();