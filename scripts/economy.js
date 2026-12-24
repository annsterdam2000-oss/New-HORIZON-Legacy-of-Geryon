(() => {
  const Economy = {
    baseRate: 0.5,
    getRate(state) {
      if (!state.server.online) return 0;
      return this.baseRate * (1 + state.server.level * 0.5) + state.agents.count * 0.5;
    },
    upgradeCost(state) { return Math.floor(25 * Math.pow(1.8, state.server.level)); },
    agentCost(state) { return Math.floor(100 * Math.pow(1.65, state.agents.count)); },
    tick(state, seconds) {
      state.tokens += this.getRate(state) * seconds;
    }
  };
  window.Economy = Economy;
})();