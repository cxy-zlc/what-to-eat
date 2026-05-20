const { dishes } = require('../../data/dishes');
const { KEYS, getStorageList, addToList, addHistoryItem, removeFromList } = require('../../utils/storage');
Page({
  data:{ dish:null, isFavorite:false, isBlacklisted:false },
  onLoad(options){ this.loadDish(options.id); },
  loadDish(id){ const all=dishes.concat(getStorageList(KEYS.CUSTOM_DISHES)); const dish=all.find(i=>i.id===id); if(!dish){wx.showToast({title:'菜品不存在',icon:'none'}); setTimeout(()=>wx.navigateBack(),800); return;} const fav=getStorageList(KEYS.FAVORITES), black=getStorageList(KEYS.BLACKLIST); this.setData({dish,isFavorite:fav.indexOf(id)>=0,isBlacklisted:black.indexOf(id)>=0}); },
  handleFavorite(){ const dish=this.data.dish; if(!dish)return; if(this.data.isFavorite){removeFromList(KEYS.FAVORITES,dish.id); wx.showToast({title:'已取消收藏',icon:'none'});} else {addToList(KEYS.FAVORITES,dish.id); wx.showToast({title:'已收藏',icon:'success'});} this.setData({isFavorite:!this.data.isFavorite}); },
  handleBlacklist(){ const dish=this.data.dish; if(!dish)return; if(this.data.isBlacklisted){removeFromList(KEYS.BLACKLIST,dish.id); wx.showToast({title:'已移出不想吃',icon:'none'});} else {addToList(KEYS.BLACKLIST,dish.id); wx.showToast({title:'以后少推荐它',icon:'none'});} this.setData({isBlacklisted:!this.data.isBlacklisted}); },
  handleEatThis(){ const dish=this.data.dish; if(!dish)return; addHistoryItem({id:dish.id,name:dish.name,emoji:dish.emoji,date:this.formatDate(new Date()),createdAt:Date.now()}); wx.showToast({title:'祝你吃得开心',icon:'success'}); },
  formatDate(date){ const y=date.getFullYear(), m=String(date.getMonth()+1).padStart(2,'0'), d=String(date.getDate()).padStart(2,'0'); return `${y}-${m}-${d}`; }
});
