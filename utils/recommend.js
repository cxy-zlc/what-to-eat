function matchBudget(dish, budget) {
  if (!budget || budget === '不限') return true;
  if (budget === '20以内') return dish.priceMin <= 20;
  if (budget === '20-40') return dish.priceMax >= 20 && dish.priceMin <= 40;
  if (budget === '40以上') return dish.priceMax >= 40;
  return true;
}
function includesTag(tags, value) { if (!value || value === '不限') return true; return tags && tags.indexOf(value) >= 0; }
function filterDishes(dishes, filters, blacklistIds, recentIds) {
  return dishes.filter(dish => {
    if (blacklistIds.indexOf(dish.id) >= 0) return false;
    if (recentIds.indexOf(dish.id) >= 0) return false;
    if (!matchBudget(dish, filters.budget)) return false;
    if (!includesTag(dish.tasteTags, filters.taste)) return false;
    if (!includesTag(dish.sceneTags, filters.scene)) return false;
    if (!includesTag(dish.typeTags, filters.type)) return false;
    return true;
  });
}
function randomPick(list) { if (!list || list.length === 0) return null; return list[Math.floor(Math.random() * list.length)]; }
function recommendDish(dishes, filters, blacklistIds, historyList) {
  const recentIds = historyList.slice(0, 3).map(item => item.id);
  let candidates = filterDishes(dishes, filters, blacklistIds, recentIds);
  if (candidates.length === 0) candidates = dishes.filter(dish => blacklistIds.indexOf(dish.id) < 0);
  if (candidates.length === 0) return null;
  return randomPick(candidates);
}
module.exports = { recommendDish };
