export function getData(key, fallback = []) {
  try {
    const value = localStorage.getItem(key);
    return value ? JSON.parse(value) : fallback;
  } catch {
    return fallback;
  }
}
export function saveData(key, value) {
  localStorage.setItem(key, JSON.stringify(value));
}
