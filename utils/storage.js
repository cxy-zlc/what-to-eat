const KEYS = {
  FAVORITES: 'favorites',
  BLACKLIST: 'blacklist',
  HISTORY: 'history',
  CUSTOM_DISHES: 'customDishes'
};
function getStorageList(key) { return wx.getStorageSync(key) || []; }
function setStorageList(key, list) { wx.setStorageSync(key, list); }
function addToList(key, item) {
  const list = getStorageList(key);
  const exists = list.some(value => typeof value === 'string' ? value === item : value.id === item.id);
  if (!exists) { list.unshift(item); setStorageList(key, list); }
}
function addHistoryItem(item) {
  const list = getStorageList(KEYS.HISTORY);
  list.unshift(item);
  setStorageList(KEYS.HISTORY, list.slice(0, 50));
}
function removeFromList(key, id) {
  const list = getStorageList(key);
  setStorageList(key, list.filter(value => typeof value === 'string' ? value !== id : value.id !== id));
}
function clearList(key) { wx.setStorageSync(key, []); }
module.exports = { KEYS, getStorageList, setStorageList, addToList, addHistoryItem, removeFromList, clearList };
