const { dishes } = require('../../data/dishes');
const { recommendDish } = require('../../utils/recommend');
const { KEYS, getStorageList, addToList, addHistoryItem } = require('../../utils/storage');
Page({
  data: {
    filters: { budget: '不限', taste: '不限', scene: '不限', type: '不限' },
    budgetOptions: ['不限','20以内','20-40','40以上'],
    tasteOptions: ['不限','清淡','辣','甜','酸','重口','热乎','咸香','下饭'],
    sceneOptions: ['不限','一人食','和朋友','夜宵','减脂','赶时间','早餐','午餐','晚餐','聚餐'],
    typeOptions: ['不限','米饭','面食','粉类','小吃','饮品','聚餐','轻食','快餐'],
    currentDish: null, allDishes: [], loadingText: ''
  },
  onShow() { this.setData({ allDishes: dishes.concat(getStorageList(KEYS.CUSTOM_DISHES)) }); },
  onBudgetChange(e) { this.setData({ 'filters.budget': this.data.budgetOptions[e.detail.value] }); },
  onTasteChange(e) { this.setData({ 'filters.taste': this.data.tasteOptions[e.detail.value] }); },
  onSceneChange(e) { this.setData({ 'filters.scene': this.data.sceneOptions[e.detail.value] }); },
  onTypeChange(e) { this.setData({ 'filters.type': this.data.typeOptions[e.detail.value] }); },
  handleRecommend() {
    const texts = ['正在询问你的胃...','正在和钱包商量...','正在搜索今日快乐...','命运正在洗牌...'];
    this.setData({ loadingText: texts[Math.floor(Math.random()*texts.length)] });
    setTimeout(() => {
      const dish = recommendDish(this.data.allDishes, this.data.filters, getStorageList(KEYS.BLACKLIST), getStorageList(KEYS.HISTORY));
      if (!dish) { wx.showToast({ title:'没有可推荐的菜品', icon:'none' }); this.setData({ loadingText:'' }); return; }
      this.setData({ currentDish: dish, loadingText: '' });
    }, 400);
  },
  handleFavorite() { const dish=this.data.currentDish; if(!dish)return; addToList(KEYS.FAVORITES,dish.id); wx.showToast({title:'已收藏', icon:'success'}); },
  handleDislike() { const dish=this.data.currentDish; if(!dish)return; addToList(KEYS.BLACKLIST,dish.id); wx.showToast({title:'以后少推荐它', icon:'none'}); this.handleRecommend(); },
  handleEatThis() { const dish=this.data.currentDish; if(!dish)return; addHistoryItem({ id:dish.id, name:dish.name, emoji:dish.emoji, date:this.formatDate(new Date()), createdAt:Date.now() }); wx.showToast({title:'祝你吃得开心', icon:'success'}); },
  goDetail() { const dish=this.data.currentDish; if(!dish)return; wx.navigateTo({url:'/pages/detail/detail?id='+dish.id}); },
  formatDate(date) { const y=date.getFullYear(), m=String(date.getMonth()+1).padStart(2,'0'), d=String(date.getDate()).padStart(2,'0'); return `${y}-${m}-${d}`; }
});
