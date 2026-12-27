(() => {
  const Economy = {
    baseRate: 0.5,
    serverGrowth: 1.2,
    serverCostGrowth: 1.5,
    getRate(state) {
      if (!state.server.online) return 0;
      const agents = window.Agents.list(state);
      const agentRate = agents.reduce((total,agent)=>total+agent.rate,0);
      const reconCount = agents.filter(agent=>agent.type==="recon").length;
      // Server upgrades scale the node's own production multiplicatively.
      const serverOutput = this.baseRate * Math.pow(this.serverGrowth,state.server.level);
      const research = window.Research ? window.Research.effects(state) : {core:1,routing:1};
      const baseOutput = serverOutput * research.core + agentRate;
      return baseOutput * (1 + Math.min(reconCount * 0.025, 0.25));
    },
    upgradeCost(state) {
      const baseCost = Math.floor(25 * Math.pow(this.serverCostGrowth, state.server.level));
      const infrastructureCount = window.Agents.list(state).filter(agent=>agent.type==="infrastructure").length;
      const discount = Math.min(infrastructureCount * 0.04, 0.4);
      return Math.max(1,Math.floor(baseCost * (1-discount)));
    },
    agentCost(state) { return Math.floor(100 * Math.pow(1.6, state.agents.count)); },
    tick(state, seconds) {
      state.tokens += this.getRate(state) * seconds;
    }
  };
  window.Economy = Economy;
})();