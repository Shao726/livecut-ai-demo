const stateKey = "livecut-workspace-state";
const historyKey = "livecut-history";
const materialsKey = "livecut-materials";

export const store = {
  loadState() {
    try {
      return JSON.parse(localStorage.getItem(stateKey) || "{}");
    } catch {
      return {};
    }
  },
  saveState(state) {
    localStorage.setItem(stateKey, JSON.stringify(state));
  },
  loadHistory() {
    try {
      return JSON.parse(localStorage.getItem(historyKey) || "[]");
    } catch {
      return [];
    }
  },
  saveHistory(items) {
    localStorage.setItem(historyKey, JSON.stringify(items));
  },
  loadMaterials() {
    try {
      return JSON.parse(localStorage.getItem(materialsKey) || "[]");
    } catch {
      return [];
    }
  },
  saveMaterials(items) {
    localStorage.setItem(materialsKey, JSON.stringify(items));
  }
};
