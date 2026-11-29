export const KEY = 'studystride-v1';
export const blankState = () => ({ sessions: [], goalMinutes: 300 });

export function normalize(raw) {
  const state = raw && typeof raw === 'object' ? raw : blankState();
  return {
    goalMinutes: Number.isInteger(state.goalMinutes) && state.goalMinutes > 0 ? state.goalMinutes : 300,
    sessions: Array.isArray(state.sessions) ? state.sessions.filter(validSession) : []
  };
}
function validSession(s) { return s && typeof s.id === 'string' && typeof s.subject === 'string' && Number.isInteger(s.minutes) && s.minutes > 0 && typeof s.day === 'string' && typeof s.done === 'boolean'; }
export function load(storage = localStorage) {
  try { return { state: normalize(JSON.parse(storage.getItem(KEY))), error: '' }; }
  catch { return { state: blankState(), error: 'Your saved plan could not be read. Start with a fresh plan or load the demo.' }; }
}
export function save(state, storage = localStorage) { storage.setItem(KEY, JSON.stringify(normalize(state))); }
export function totals(state) { const sessions = normalize(state).sessions; return { planned: sessions.reduce((sum, s) => sum + s.minutes, 0), completed: sessions.filter(s => s.done).reduce((sum, s) => sum + s.minutes, 0) }; }
export const demo = () => ({ goalMinutes: 360, sessions: [{ id:'demo-1', subject:'Biology review', minutes:60, day:'Monday', done:true }, { id:'demo-2', subject:'Math practice', minutes:75, day:'Wednesday', done:false }, { id:'demo-3', subject:'History notes', minutes:45, day:'Friday', done:false }] });
