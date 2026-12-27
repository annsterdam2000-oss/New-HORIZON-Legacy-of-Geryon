(() => {
  const Database = {
    baseRate:0.08,
    getRate(state) {
      if (!state.server.online || state.database.stored >= state.database.capacity || state.incident?.status === "active" || state.incident?.status === "diagnosed") return 0;
      const dataAgents = window.Agents.list(state).filter(agent=>agent.type === "data").length;
      const research = window.Research ? window.Research.effects(state) : {data:1};
      return (this.baseRate + dataAgents * 0.12) * research.data;
    },
    upgradeCost(state) { return Math.floor(50 * Math.pow(1.7,state.database.level)); },
    tick(state,seconds) {
      const rate = this.getRate(state);
      if (rate <= 0) return;
      state.database.stored = Math.min(state.database.capacity,state.database.stored + rate * seconds);
    },
    upgrade(state) {
      const cost = this.upgradeCost(state);
      if (!state.server.online || state.tokens < cost) return false;
      state.tokens -= cost;
      state.database.level += 1;
      state.database.capacity += 100;
      return true;
    }
  };
  window.Database = Database;
})();
