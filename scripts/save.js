(() => {
  "use strict";
  const KEY = "new-horizon-save-v1";
  const BACKUP_KEY = KEY + "-backup";
  const RECOVERY_KEY = KEY + "-recovery";
  let blocked = false;
  let loadedFromBackup = false;
  const parseValid = raw => {
    if (!raw) return null;
    try {
      const data = JSON.parse(raw);
      if (!data || typeof data !== "object" || Array.isArray(data)) return null;
      if (typeof data.tokens !== "number" || !Number.isFinite(data.tokens)) return null;
      if (!data.server || typeof data.server !== "object") return null;
      if (!data.agents || typeof data.agents !== "object") return null;
      return data;
    } catch { return null; }
  };
  const safeSet = (key,value) => {
    try { localStorage.setItem(key,value); return true; }
    catch (error) { console.warn("Save storage failed:",error); return false; }
  };
  const download = (data,filename) => {
    const blob = new Blob([JSON.stringify(data,null,2)],{type:"application/json"});
    const url = URL.createObjectURL(blob);
    const link = document.createElement("a");
    link.href = url;
    link.download = filename;
    document.body.appendChild(link);
    link.click();
    link.remove();
    URL.revokeObjectURL(url);
  };
  window.Save = {
    status:"empty",
    load() {
      let raw = null;
      try { raw = localStorage.getItem(KEY); }
      catch (error) { this.status="unavailable"; blocked=true; console.warn("Save read failed:",error); return null; }
      if (!raw) {
        let backupRaw = null;
        try { backupRaw = localStorage.getItem(BACKUP_KEY); } catch {}
        const backup = parseValid(backupRaw);
        if (backup) {
          this.status="recovered";
          loadedFromBackup=true;
          return backup;
        }
        this.status="empty";
        return null;
      }
      const current = parseValid(raw);
      if (current) {
        this.status="primary";
        try { if (!localStorage.getItem(BACKUP_KEY)) safeSet(BACKUP_KEY,raw); } catch {}
        return current;
      }
      safeSet(RECOVERY_KEY,raw);
      let backupRaw = null;
      try { backupRaw = localStorage.getItem(BACKUP_KEY); } catch {}
      const backup = parseValid(backupRaw);
      if (backup) {
        this.status="recovered";
        loadedFromBackup=true;
        return backup;
      }
      this.status="unrecoverable";
      blocked=true;
      return null;
    },
    store(state) {
      if (blocked) {
        console.warn("Save blocked: existing data could not be recovered. The original payload was preserved.");
        return false;
      }
      try {
        const serialized = JSON.stringify(state);
        if (!parseValid(serialized)) return false;
        let currentRaw = null;
        try { currentRaw = localStorage.getItem(KEY); } catch {}
        const current = parseValid(currentRaw);
        if (current && !loadedFromBackup) safeSet(BACKUP_KEY,currentRaw);
        else if (!currentRaw) {
          let existingBackup = null;
          try { existingBackup = localStorage.getItem(BACKUP_KEY); } catch {}
          if (!existingBackup) safeSet(BACKUP_KEY,serialized);
        }
        if (!safeSet(KEY,serialized)) return false;
        this.status="primary";
        loadedFromBackup=false;
        return true;
      } catch (error) {
        console.warn("Save failed:",error);
        return false;
      }
    },
    exportFile() {
      let raw = null;
      try { raw = localStorage.getItem(KEY); } catch {}
      let data = parseValid(raw);
      if (!data) {
        try { data = parseValid(localStorage.getItem(BACKUP_KEY)); } catch {}
      }
      if (!data) return false;
      download(data,"new-horizon-save-backup.json");
      return true;
    },
    importFile(file) {
      return new Promise((resolve,reject) => {
        if (!file) return resolve(false);
        const reader = new FileReader();
        reader.onload = () => {
          const imported = parseValid(String(reader.result || ""));
          if (!imported) return reject(new Error("invalid-save"));
          try {
            const currentRaw = localStorage.getItem(KEY);
            if (parseValid(currentRaw)) safeSet(BACKUP_KEY,currentRaw);
          } catch {}
          if (!safeSet(KEY,JSON.stringify(imported))) return reject(new Error("storage-failed"));
          safeSet(RECOVERY_KEY,"");
          blocked=false;
          loadedFromBackup=false;
          resolve(true);
        };
        reader.onerror = () => reject(new Error("file-read-failed"));
        reader.readAsText(file);
      });
    },
    clear() {
      try {
        localStorage.removeItem(KEY);
        localStorage.removeItem(BACKUP_KEY);
        localStorage.removeItem(RECOVERY_KEY);
        blocked=false;
        loadedFromBackup=false;
        this.status="empty";
      } catch (error) { console.warn("Save clear failed:",error); }
    }
  };
})();