const { dishes } = require('../../data/dishes');
const { KEYS, getStorageList, clearList } = require('../../utils/storage');
Page({
  data:{ favoriteDishes:[], blacklistDishes:[], historyList:[], customDishes:[], totalDecisions:0 },
  onShow(){ this.loadData(); },
  loadData(){ const custom=getStorageList(KEYS.CUSTOM_DISHES); const all=dishes.concat(custom); const fav=getStorageList(KEYS.FAVORITES); const black=getStorageList(KEYS.BLACKLIST); const history=getStorageList(KEYS.HISTORY); this.setData({favoriteDishes:all.filter(i=>fav.indexOf(i.id)>=0), blacklistDishes:all.filter(i=>black.indexOf(i.id)>=0), historyList:history, customDishes:custom, totalDecisions:history.length}); },
  goAdd(){ wx.navigateTo({url:'/pages/add/add'}); },
  goDetail(e){ wx.navigateTo({url:'/pages/detail/detail?id='+e.currentTarget.dataset.id}); },
  clearHistory(){ wx.showModal({title:'确认清空？',content:'清空后最近吃过记录无法恢复。',success:res=>{ if(res.confirm){ clearList(KEYS.HISTORY); this.loadData(); wx.showToast({title:'已清空',icon:'success'}); } }}); },
  clearBlacklist(){ wx.showModal({title:'确认清空？',content:'清空后这些菜品会重新参与推荐。',success:res=>{ if(res.confirm){ clearList(KEYS.BLACKLIST); this.loadData(); wx.showToast({title:'已清空',icon:'success'}); } }}); }
});
