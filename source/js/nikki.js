(function(global) {
  'use strict';

  const api = global.NikkiApi;
  const state = { config: {}, taxonomy: {}, loading: false };
  const typeKeys = {
    '发型'      : 'hairTypes', '连衣裙'     : 'dressTypes', '外套'      : 'coatTypes', '上装'      : 'upperTypes', '下装'      : 'pantsTypes',
    '袜子-袜套'   : 'legTypes', '袜子-袜子'   : 'socksTypes', '鞋子'      : 'shoesTypes', '妆容'      : 'makeupTypes',
    '萤光之灵'    : 'spiritTypes', '饰品-耳饰'   : 'earTypes', '饰品-腰饰'   : 'waistTypes', '饰品-皮肤'   : 'skinTypes',
    '饰品-特殊·面饰': 'maskTypes', '饰品-特殊·胸饰': 'chestTypes', '饰品-特殊·纹身': 'tattooTypes',
    '饰品-特殊·翅膀': 'wingsTypes', '饰品-特殊·尾巴': 'tailTypes'
  };

  function escapeHtml(value) {
    return String(value).replace(/[&<>"']/g, char => ({ '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;', '\'': '&#39;' })[char]);
  }

  function configured(values) {
    return (values || []).filter(value => value && !/^\d/.test(value));
  }

  function button(value, group, label) {
    return `<button type="button" class="btn ${group}" data-value="${escapeHtml(value)}">${escapeHtml(label || value)}</button>`;
  }

  function fill(id, values, group, label) {
    const node = document.getElementById(id);
    if (!node) return;
    node.insertAdjacentHTML('beforeend', configured(values).map(value => button(value, group, label && label(value))).join(''));
  }

  function categoryTypes(category) {
    if (category.startsWith('饰品-头饰')) return state.config.headTypes || [];
    if (category.startsWith('饰品-颈饰')) return state.config.neckTypes || [];
    if (category.startsWith('饰品-手饰')) return state.config.handTypes || [];
    if (category.startsWith('饰品-手持')) return state.config.takeTypes || [];
    if (category.startsWith('饰品-特殊·') && ['前景', '后景', '顶饰', '地面'].some(value => category.endsWith(value))) return state.config.spetialTypes || state.config.specialTypes || [];
    return state.config[typeKeys[category]] || [];
  }

  function selected(id) {
    return [...document.querySelectorAll(`#${id} .btn.active`)].map(node => node.dataset.value);
  }

  function syncTypes() {
    const categories = selected('categories');
    const node = document.getElementById('types');
    node.querySelectorAll('.nikki-dynamic-types').forEach(item => item.remove());
    categories.forEach(category => {
      const values = configured(categoryTypes(category));
      if (!values.length) return;
      const group = document.createElement('div');
      group.className = 'nikki-dynamic-types';
      group.innerHTML = `<h4 class="post-title tag-title">版型·${escapeHtml(category)}</h4>${values.map(value => button(value, 'type')).join('')}`;
      node.appendChild(group);
    });
  }

  function card(item) {
    const name = escapeHtml(item.name);
    const file = encodeURIComponent(`${item.name}.png`);
    const large = encodeURIComponent(`大·${item.name}.png`);
    const page = encodeURIComponent(item.name);
    return `<div class="card lozad" style="width:120px">
      <div class="ImageInCard" style="height:100px">
        <a data-fancybox="gallery" href="https://wiki.biligame.com/qjnn/Special:Redirect/file/${large}" title="${name}">
          <img class="lazyload" loading="lazy" style="height:80px;width:80px" src="https://wiki.biligame.com/qjnn/Special:Redirect/file/${file}" alt="${name}">
        </a>
      </div>
      <a class="widgetpage" href="https://wiki.biligame.com/qjnn/${page}">${name}</a>
    </div>`;
  }

  async function show(promise) {
    if (state.loading) return;
    state.loading = true;
    const count = document.querySelector('.resultCount');
    const grid = document.querySelector('.ImageGrid');
    count.textContent = '查询中…';
    try {
      const result = await promise;
      const items = result.results || (result.item ? [result.item] : []);
      if (result.total !== undefined) {
        count.textContent = `共 ${result.total} 条搜索结果，显示前 ${items.length} 条。`;
      } else {
        count.textContent = items.length ? '随机推荐' : '暂无结果';
      }
      grid.innerHTML = items.map(card).join('');
    } catch (error) {
      count.textContent = `查询失败：${error.message}`;
      grid.innerHTML = '';
    } finally { state.loading = false; }
  }

  const search = {
    cleanTags() {
      document.querySelectorAll('.nikki .tag .btn.active').forEach(node => node.classList.remove('active'));
      syncTypes();
    },
    getTagSearch() {
      const params = {
        name          : document.getElementById('nameSearch').value.trim(),
        category      : selected('categories'), type          : selected('types'), element       : selected('elements'), color         : selected('colors'),
        stylePrimary  : selected('styles'), styleSecondary: selected('substyles'), limit         : 50
      };
      const gestures = selected('gestures');
      if (gestures.length === 1) params.gesture = gestures[0] === '是';
      const hasFilter = Object.entries(params).some(([key, value]) => key !== 'limit' && (Array.isArray(value) ? value.length : value !== ''));
      if (!hasFilter) {
        document.querySelector('.resultCount').textContent = '请选择至少一个标签，或输入名称。';
        return;
      }
      show(api.publicItems(params));
    },
    getSuitSearch() { show(api.publicItems({ suit: document.getElementById('suitSearch').value.trim(), limit: 50 })); },
    getFullSearch() { show(api.publicItems({ q: document.getElementById('fullSearch').value.trim(), limit: 50 })); },
    getRandom() { show(api.randomItem()); }
  };
  global.search = search;

  async function init() {
    try {
      const [config, facets] = await Promise.all([fetch('/tools/wardrobe.json').then(response => response.json()), api.facets()]);
      state.config = config;
      state.taxonomy = facets.taxonomy || {};
      fill('categories', config.pureCategories, 'category', value => value.split('·').at(-1));
      fill('styles', config.styles, 'style');
      fill('substyles', config.subStyles, 'substyle', value => {
        if (value === '少民') return '少数民族';
        if (value === '欧洲') return '欧洲田园';
        return value;
      });
      fill('elements', config.elements, 'element');
      fill('colors', config.colors, 'color');
      fill('gestures', config.gestures, 'gesture');
      document.querySelector('.nikki').addEventListener('click', event => {
        const target = event.target.closest('.tag .btn');
        if (!target) return;
        target.classList.toggle('active');
        if (target.classList.contains('category')) syncTypes();
      });
    } catch (error) {
      document.querySelector('.resultCount').textContent = `初始化失败：${error.message}`;
    }
  }
  init();
})(window);
