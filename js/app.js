/**
 * ============================================================
 *  RECIPEBOX — recipe hub logic
 * ------------------------------------------------------------
 *  Renders recipes, search + category filters, a detail modal
 *  and localStorage-backed favorites.
 * ============================================================
 */
(function () {
  'use strict';

  var FAV_KEY = 'rb_favs_v1';
  var favs = JSON.parse(localStorage.getItem(FAV_KEY) || '[]');

  var RECIPES = [
    { name: 'Garlic Butter Pasta', cat: 'dinner', time: '15 min', diff: 'Easy', img: 'https://images.unsplash.com/photo-1621996346565-e3dbc646d9a9?auto=format&fit=crop&w=700&q=80', tags: ['Italian', 'Comfort'], desc: 'Silky pasta tossed in garlic butter with parmesan.', ingredients: ['200g spaghetti', '4 tbsp butter', '5 cloves garlic, sliced', '50g parmesan', 'Parsley & chili flakes'], steps: ['Boil pasta in salted water until al dente.', 'Melt butter, gently fry garlic until golden.', 'Toss pasta in garlic butter with a splash of pasta water.', 'Finish with parmesan, parsley and chili flakes.'] },
    { name: 'Chickpea Curry', cat: 'lunch', time: '30 min', diff: 'Easy', img: 'https://images.unsplash.com/photo-1546833999-b9f581a1996d?auto=format&fit=crop&w=700&q=80', tags: ['Vegan', 'Comfort'], desc: 'Coconut chickpea curry with warm spices.', ingredients: ['1 can chickpeas', '1 can coconut milk', '1 onion', '3 tbsp curry paste', 'Rice & cilantro'], steps: ['Saute onion until soft.', 'Add curry paste and cook 1 minute.', 'Pour in coconut milk and chickpeas; simmer 15 min.', 'Serve over rice with cilantro.'] },
    { name: 'Fluffy Pancakes', cat: 'breakfast', time: '20 min', diff: 'Easy', img: 'https://images.unsplash.com/photo-1567620905732-2d1ec7ab7445?auto=format&fit=crop&w=700&q=80', tags: ['Sweet', 'Brunch'], desc: 'Light, fluffy pancakes with maple syrup.', ingredients: ['1.5 cups flour', '2 tbsp sugar', '1 tbsp baking powder', '1 egg', '1.25 cups milk', 'Butter & syrup'], steps: ['Whisk dry ingredients together.', 'Beat in egg and milk until smooth.', 'Cook on a buttered griddle until bubbles form.', 'Flip and cook golden. Serve with syrup.'] },
    { name: 'Chocolate Lava Cake', cat: 'dessert', time: '25 min', diff: 'Medium', img: 'https://images.unsplash.com/photo-1606313564200-e75d5e30476c?auto=format&fit=crop&w=700&q=80', tags: ['Decadent', 'Sweet'], desc: 'Molten-center chocolate cakes.', ingredients: ['150g dark chocolate', '100g butter', '2 eggs', '2 egg yolks', '40g sugar', '40g flour'], steps: ['Melt chocolate and butter together.', 'Whisk eggs, yolks and sugar until pale.', 'Fold in the chocolate, then the flour.', 'Bake at 200C for 10 min until edges set but center is soft.'] },
    { name: 'Greek Salad', cat: 'lunch', time: '10 min', diff: 'Easy', img: 'https://images.unsplash.com/photo-1540420773420-3366772f4999?auto=format&fit=crop&w=700&q=80', tags: ['Healthy', 'Fresh'], desc: 'Crisp, fresh salad with feta and olives.', ingredients: ['Cucumber', 'Tomatoes', 'Red onion', 'Kalamata olives', 'Feta', 'Olive oil & oregano'], steps: ['Chop the vegetables into chunks.', 'Add olives and crumbled feta.', 'Dress with olive oil, oregano and a pinch of salt.', 'Toss gently and serve cold.'] },
    { name: 'Veggie Stir-fry', cat: 'dinner', time: '15 min', diff: 'Easy', img: 'https://images.unsplash.com/photo-1512058564366-18510be2db19?auto=format&fit=crop&w=700&q=80', tags: ['Vegan', 'Quick'], desc: 'Colorful vegetables in a soy-garlic sauce.', ingredients: ['Broccoli', 'Bell peppers', 'Carrots', '3 tbsp soy sauce', 'Garlic & ginger', 'Rice'], steps: ['Stir-fry garlic and ginger in oil.', 'Add hardest veg first, then soft veg.', 'Add soy sauce and toss 2 minutes.', 'Serve over steamed rice.'] },
    { name: 'Berry Smoothie Bowl', cat: 'breakfast', time: '10 min', diff: 'Easy', img: 'https://images.unsplash.com/photo-1511690743698-d9d85f2fbf38?auto=format&fit=crop&w=700&q=80', tags: ['Vegan', 'Healthy'], desc: 'Thick smoothie topped with granola.', ingredients: ['Frozen berries', '1 banana', 'Plant milk', 'Granola', 'Chia seeds'], steps: ['Blend berries, banana and milk until thick.', 'Pour into a bowl.', 'Top with granola and chia seeds.'] },
    { name: 'Avocado Toast', cat: 'breakfast', time: '10 min', diff: 'Easy', img: 'https://images.unsplash.com/photo-1541519227354-08fa5d50c44d?auto=format&fit=crop&w=700&q=80', tags: ['Vegan', 'Trendy'], desc: 'Creamy avocado on toasted sourdough.', ingredients: ['Sourdough', '1 avocado', 'Lemon juice', 'Chili flakes', 'Salt & pepper'], steps: ['Toast the bread.', 'Mash avocado with lemon and salt.', 'Spread generously on toast.', 'Top with chili flakes and pepper.'] },
    { name: 'Banana Bread', cat: 'dessert', time: '60 min', diff: 'Easy', img: 'https://images.unsplash.com/photo-1607958996333-41aef7caefaa?auto=format&fit=crop&w=700&q=80', tags: ['Baking', 'Sweet'], desc: 'Moist classic banana bread.', ingredients: ['3 ripe bananas', '1.75 cups flour', '1 cup sugar', '1 tsp baking soda', '2 eggs', '100g butter'], steps: ['Mash bananas with melted butter.', 'Beat in eggs and sugar.', 'Fold in flour and baking soda.', 'Bake at 175C for 50-55 min.'] },
    { name: 'Margherita Pizza', cat: 'dinner', time: '45 min', diff: 'Medium', img: 'https://images.unsplash.com/photo-1574071318508-1cdbab80d002?auto=format&fit=crop&w=700&q=80', tags: ['Italian', 'Family'], desc: 'Simple, authentic margherita.', ingredients: ['Pizza dough', 'Tomato sauce', 'Fresh mozzarella', 'Basil', 'Olive oil'], steps: ['Preheat oven as hot as it goes.', 'Stretch dough and sauce it.', 'Top with mozzarella.', 'Bake 8-10 min, finish with basil and oil.'] },
    { name: 'Creamy Mushroom Soup', cat: 'lunch', time: '35 min', diff: 'Easy', img: 'https://images.unsplash.com/photo-1547592166-23ac45744acd?auto=format&fit=crop&w=700&q=80', tags: ['Cozy', 'Vegetarian'], desc: 'Velvety mushroom soup with herbs.', ingredients: ['400g mushrooms', '1 onion', '2 tbsp butter', '3 cups stock', 'Cream & thyme'], steps: ['Saute onion and mushrooms until golden.', 'Add stock and thyme; simmer 15 min.', 'Blend until smooth.', 'Stir in cream and season.'] },
    { name: 'Shrimp Tacos', cat: 'dinner', time: '25 min', diff: 'Medium', img: 'https://images.unsplash.com/photo-1551504734-5ee1c4a1479b?auto=format&fit=crop&w=700&q=80', tags: ['Mexican', 'Fun'], desc: 'Charred shrimp with zesty slaw.', ingredients: ['Shrimp', 'Corn tortillas', 'Cabbage slaw', 'Lime & crema', 'Chipotle'], steps: ['Season and sear shrimp quickly.', 'Warm the tortillas.', 'Build tacos with slaw and shrimp.', 'Drizzle crema and lime.'] }
  ];

  var $ = function (id) { return document.getElementById(id); };
  var state = { filter: 'all', q: '' };

  function isFav(name) { return favs.indexOf(name) !== -1; }
  function saveFavs() { localStorage.setItem(FAV_KEY, JSON.stringify(favs)); $('favCount').textContent = favs.length; }

  function card(r) {
    var fav = isFav(r.name);
    return (
      '<article class="rec-card" data-reveal>' +
        '<div class="rec-thumb">' +
          '<img src="' + r.img + '" alt="' + r.name + '" loading="lazy">' +
          '<span class="rec-time"><i class="fa-regular fa-clock"></i> ' + r.time + '</span>' +
          '<button class="rec-fav' + (fav ? ' saved' : '') + '" data-fav="' + r.name + '" aria-label="Toggle favorite"><i class="fa-solid fa-heart"></i></button>' +
        '</div>' +
        '<div class="rec-body">' +
          '<span class="rec-cat">' + r.cat + '</span>' +
          '<h3>' + r.name + '</h3>' +
          '<p>' + r.desc + '</p>' +
          '<div class="rec-tags">' + r.tags.map(function (t) { return '<span>' + t + '</span>'; }).join('') + '</div>' +
        '</div>' +
      '</article>'
    );
  }

  function render() {
    var q = state.q.toLowerCase();
    var list = RECIPES.filter(function (r) {
      var okF = state.filter === 'all' || r.cat === state.filter;
      var okQ = !q || r.name.toLowerCase().indexOf(q) !== -1 || r.tags.join(' ').toLowerCase().indexOf(q) !== -1;
      return okF && okQ;
    });
    $('emptyMsg').hidden = list.length > 0;
    $('recGrid').innerHTML = list.map(card).join('');
  }

  function openModal(r) {
    $('mImg').src = r.img;
    $('mTitle').textContent = r.name;
    $('mMeta').innerHTML = '<span><i class="fa-regular fa-clock"></i>' + r.time + '</span><span><i class="fa-solid fa-signal"></i>' + r.diff + '</span><span><i class="fa-solid fa-tag"></i>' + r.cat + '</span>';
    $('mIng').innerHTML = r.ingredients.map(function (i) { return '<li>' + i + '</li>'; }).join('');
    $('mSteps').innerHTML = r.steps.map(function (s) { return '<li>' + s + '</li>'; }).join('');
    var favBtn = $('mFav');
    favBtn.classList.toggle('saved', isFav(r.name));
    favBtn.dataset.name = r.name;
    $('modal').classList.add('open');
    $('modal').setAttribute('aria-hidden', 'false');
  }

  function init() {
    render();
    saveFavs();

    $('searchForm').addEventListener('submit', function (e) { e.preventDefault(); state.q = $('searchInput').value.trim(); render(); });
    $('searchInput').addEventListener('input', function () { state.q = this.value.trim(); render(); });
    $('randomBtn').addEventListener('click', function () { openModal(RECIPES[Math.floor(Math.random() * RECIPES.length)]); });

    $('filters').addEventListener('click', function (e) {
      var btn = e.target.closest('.f-btn');
      if (!btn) return;
      document.querySelectorAll('.f-btn').forEach(function (b) { b.classList.remove('active'); });
      btn.classList.add('active');
      state.filter = btn.dataset.f;
      render();
    });

    $('recGrid').addEventListener('click', function (e) {
      var fav = e.target.closest('.rec-fav');
      if (fav) {
        var name = fav.dataset.fav;
        if (isFav(name)) favs = favs.filter(function (f) { return f !== name; });
        else favs.push(name);
        saveFavs();
        render();
        return;
      }
      var cardEl = e.target.closest('.rec-card');
      if (cardEl) {
        var r = RECIPES.find(function (x) { return x.name === cardEl.querySelector('h3').textContent; });
        if (r) openModal(r);
      }
    });

    $('mFav').addEventListener('click', function () {
      var name = this.dataset.name;
      if (isFav(name)) favs = favs.filter(function (f) { return f !== name; });
      else favs.push(name);
      saveFavs();
      this.classList.toggle('saved', isFav(name));
    });

    function close() { $('modal').classList.remove('open'); $('modal').setAttribute('aria-hidden', 'true'); }
    $('modalClose').addEventListener('click', close);
    $('modal').addEventListener('click', function (e) { if (e.target === this) close(); });
    document.addEventListener('keydown', function (e) { if (e.key === 'Escape') close(); });

    $('favBtn').addEventListener('click', function () {
      state.filter = 'all'; state.q = '';
      $('searchInput').value = '';
      document.querySelectorAll('.f-btn').forEach(function (b) { b.classList.toggle('active', b.dataset.f === 'all'); });
      var grid = $('recGrid');
      var favList = RECIPES.filter(function (r) { return isFav(r.name); });
      $('emptyMsg').hidden = favList.length > 0;
      grid.innerHTML = favList.map(card).join('');
    });
  }

  if (document.readyState === 'loading') document.addEventListener('DOMContentLoaded', init);
  else init();
})();
