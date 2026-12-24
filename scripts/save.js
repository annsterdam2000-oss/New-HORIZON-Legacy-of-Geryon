(() => {
  const KEY = "new-horizon-save-v1";
  window.Save = {
    load() {
      try {
        const raw = localStorage.getItem(KEY);
        if (!raw) return null;
        const data = JSON.parse(raw);
        if (typeof data.tokens !== "number" || !data.server || !data.agents) return null;
        return data;
      } catch { return null; }
    },
    store(state) {
      try { localStorage.setItem(KEY, JSON.stringify(state)); } catch (error) {
        console.warn("Save failed:", error);
      }
    },
    clear() { localStorage.removeItem(KEY); }
  };
})();