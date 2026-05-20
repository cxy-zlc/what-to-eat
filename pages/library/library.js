const { dishes } = require('../../data/dishes');
const { KEYS, getStorageList, addToList, removeFromList } = require('../../utils/storage');
Page({
  data:{ allDishes:[], displayDishes:[], keyword:'', currentCategory:'全部', categories:['全部','米饭','面食','粉类','小吃','快餐','聚餐','轻食','饮品'], favoriteIds:[] },
  onShow(){ this.loadData(); },
  loadData(){ const custom=getStorageList(KEYS.CUSTOM_DISHES); const fav=getStorageList(KEYS.FAVORITES); this.setData({allDishes:dishes.concat(custom), favoriteIds:fav}); this.filterDishes(); },
  onSearchInput(e){ this.setData({keyword:e.detail.value}); this.filterDishes(); },
  onCategoryTap(e){ this.setData({currentCategory:e.currentTarget.dataset.category}); this.filterDishes(); },
  filterDishes(){ const d=this.data; let list=d.allDishes; if(d.currentCategory!=='全部') list=list.filter(i=>i.category===d.currentCategory); if(d.keyword.trim()) list=list.filter(i=>i.name.indexOf(d.keyword.trim())>=0); list=list.map(i=>Object.assign({}, i, {isFavorite:d.favoriteIds.indexOf(i.id)>=0})); this.setData({displayDishes:list}); },
  handleToggleFavorite(e){ const id=e.currentTarget.dataset.id; const fav=getStorageList(KEYS.FAVORITES); if(fav.indexOf(id)>=0){ removeFromList(KEYS.FAVORITES,id); wx.showToast({title:'已取消收藏', icon:'none'}); } else { addToList(KEYS.FAVORITES,id); wx.showToast({title:'已收藏', icon:'success'}); } this.setData({favoriteIds:getStorageList(KEYS.FAVORITES)}); this.filterDishes(); },
  goDetail(e){ wx.navigateTo({url:'/pages/detail/detail?id='+e.currentTarget.dataset.id}); },
  goAdd(){ wx.navigateTo({url:'/pages/add/add'}); }
});
