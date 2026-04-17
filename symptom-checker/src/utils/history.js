const HISTORY_KEY = "sc_history";

export function getHistory() {
  const h = localStorage.getItem(HISTORY_KEY);
  return h ? JSON.parse(h) : [];
}

export function saveHistoryEntry(entry) {
  const history = getHistory();
  history.unshift({ ...entry, id: Date.now(), date: new Date().toISOString() });
  localStorage.setItem(HISTORY_KEY, JSON.stringify(history.slice(0, 50)));
}

export function clearHistory() {
  localStorage.removeItem(HISTORY_KEY);
}
