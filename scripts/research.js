(() => {
  const definitions = {
    core:{maxLevel:5,tokenBase:1200,tokenGrowth:1.9,dataBase:40,dataGrowth:1.8},
    data:{maxLevel:5,tokenBase:900,tokenGrowth:1.8,dataBase:30,dataGrowth:1.7},
    routing:{maxLevel:5,tokenBase:1800,tokenGrowth:2,dataBase:60,dataGrowth:1.8}
  };
  const Research = {
    effects(state) {
      const levels = state.research || {};
      return {
        core:1 + (levels.core || 0) * 0.05,
        data:1 + (levels.data || 0) * 0.12,
        routing:1 + (levels.routing || 0) * 0.02
      };
    },
    list(state) {
      const levels = state.research || {};
      return Object.entries(definitions).map(([id,def]) => {
        const level = Math.max(0,Math.min(def.maxLevel,Number(levels[id]) || 0));
        const tokenCost = Math.floor(def.tokenBase * Math.pow(def.tokenGrowth,level));
        const dataCost = Math.floor(def.dataBase * Math.pow(def.dataGrowth,level));
        const effect = id === "core" ? "+" + (level*5) + "%"
          : id === "data" ? "+" + (level*12) + "%"
          : "+" + (level*2) + "%";
        return {id,level,maxLevel:def.maxLevel,tokenCost,dataCost,effect};
      });
    },
    purchase(state,id) {
      if (!state.server.online || !definitions[id]) return false;
      const item = this.list(state).find(entry=>entry.id===id);
      if (!item || item.level >= item.maxLevel || state.tokens < item.tokenCost || state.database.stored < item.dataCost) return false;
      state.tokens -= item.tokenCost;
      state.database.stored = Math.max(0,state.database.stored-item.dataCost);
      if (!state.research) state.research = {core:0,data:0,routing:0};
      state.research[id] = item.level + 1;
      return true;
    }
  };
  window.Research = Research;
})();