(() => {
  window.Servers = {
    restore(state) {
      if (state.server.online) return false;
      state.server.online = true;
      return true;
    },
    upgrade(state) {
      const cost = window.Economy.upgradeCost(state);
      if (!state.server.online || state.tokens < cost) return false;
      state.tokens -= cost;
      state.server.level += 1;
      return true;
    }
  };
})();