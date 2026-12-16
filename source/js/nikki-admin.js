(function(global) {
  'use strict';
  const api = global.NikkiApi;
  const state = { selected: null, taxonomy: {}, items: [] };
  const $ = id => document.getElementById(id);

  function message(text, error) {
    $('nikki-admin-status').textContent = text;
    $('nikki-admin-status').classList.toggle('error', Boolean(error));
  }

  function values(text) {
    return [...new Set(String(text || '').split(/[,，]/).map(value => value.trim()).filter(Boolean))];
  }

  function itemFromForm() {
    return {
      wardrobeItem: Number($('nikki-wardrobe-item').value), name        : $('nikki-name').value.trim(),
      category    : $('nikki-category').value.trim(), suit        : $('nikki-suit').value.trim(), source      : $('nikki-source').value.trim(),
      star        : Number($('nikki-star').value), gesture     : $('nikki-gesture').checked,
      types       : values($('nikki-types').value), styles      : values($('nikki-styles').value),
      elements    : values($('nikki-elements').value), colors      : values($('nikki-colors').value),
      remark      : $('nikki-remark').value.trim()
    };
  }

  function fillForm(item) {
    state.selected = item || null;
    $('nikki-item-number').value = item ? item.item : '自动生成';
    $('nikki-wardrobe-item').value = item ? item.wardrobeItem : '';
    $('nikki-name').value = item ? item.name : '';
    $('nikki-category').value = item ? item.category : '';
    $('nikki-suit').value = item ? item.suit : '';
    $('nikki-source').value = item ? item.source : '';
    $('nikki-star').value = item ? item.star : 5;
    $('nikki-gesture').checked = item ? item.gesture : false;
    $('nikki-types').value = item ? item.types.join(', ') : '';
    $('nikki-styles').value = item ? item.styles.join(', ') : '';
    $('nikki-elements').value = item ? item.elements.join(', ') : '';
    $('nikki-colors').value = item ? item.colors.join(', ') : '';
    $('nikki-remark').value = item ? item.remark : '';
    $('nikki-save').textContent = item ? '保存修改' : '新增服装';
    $('nikki-delete').hidden = !item;
    $('nikki-restore').hidden = !item || !item.deletedAt;
  }

  function escapeHtml(value) {
    return String(value).replace(/[&<>"']/g, char => ({ '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;', '\'': '&#39;' })[char]);
  }

  function renderList() {
    $('nikki-admin-results').innerHTML = state.items.map((item, index) => `<button type="button" class="nikki-admin-row${item.deletedAt ? ' deleted' : ''}" data-index="${index}">
      <span>#${item.item}</span><strong>${escapeHtml(item.name)}</strong><span>${escapeHtml(item.category)}</span><small>${item.deletedAt ? '已隐藏' : `衣柜 ${item.wardrobeItem}`}</small>
    </button>`).join('') || '<p>没有符合条件的记录。</p>';
  }

  async function loadItems() {
    message('正在读取服装…');
    try {
      const result = await api.adminItems({
        q             : $('nikki-admin-search').value.trim(), status        : $('nikki-admin-filter').value,
        includeDeleted: $('nikki-include-deleted').checked, limit         : 50
      });
      state.items = result.results;
      renderList();
      message(`共 ${result.total} 条，当前显示 ${result.results.length} 条。`);
    } catch (error) { message(error.message, true); }
  }

  function datalist(id, kind) {
    $(id).innerHTML = (state.taxonomy[kind] || []).map(entry => `<option value="${escapeHtml(entry.value)}">${entry.flagged ? '旧异常标签' : entry.source}</option>`).join('');
  }

  async function enterAdmin() {
    $('nikki-login-panel').hidden = true;
    $('nikki-editor').hidden = false;
    const facets = await api.facets();
    state.taxonomy = facets.taxonomy || {};
    datalist('nikki-category-list', 'category');
    datalist('nikki-type-list', 'type');
    datalist('nikki-style-list', 'style');
    datalist('nikki-element-list', 'element');
    datalist('nikki-color-list', 'color');
    fillForm(null);
    await loadItems();
  }

  $('nikki-login').addEventListener('submit', async event => {
    event.preventDefault();
    message('正在登录…');
    try {
      await api.login($('nikki-username').value.trim(), $('nikki-password').value);
      $('nikki-password').value = '';
      await enterAdmin();
    } catch (error) { message(error.message, true); }
  });
  $('nikki-logout').addEventListener('click', async () => {
    try {
      await api.logout();
    } catch {
      window.alert('本标签页已退出，但未能确认服务器已撤销会话。');
    }
    location.reload();
  });
  $('nikki-admin-query').addEventListener('click', loadItems);
  $('nikki-new').addEventListener('click', () => fillForm(null));
  $('nikki-admin-results').addEventListener('click', event => {
    const row = event.target.closest('[data-index]');
    if (row) fillForm(state.items[Number(row.dataset.index)]);
  });
  $('nikki-item-form').addEventListener('submit', async event => {
    event.preventDefault();
    message(state.selected ? '正在保存修改…' : '正在新增服装…');
    try {
      const body = itemFromForm();
      const result = state.selected
        ? await api.updateItem(state.selected.id, { ...body, expectedUpdatedAt: state.selected.updatedAt })
        : await api.createItem(body);
      fillForm(result.item);
      await loadItems();
      message('保存成功。自定义分类值也已自动加入选项。');
    } catch (error) { message(error.message, true); }
  });
  $('nikki-delete').addEventListener('click', async () => {
    if (!state.selected || !confirm(`隐藏“${state.selected.name}”？记录和审计历史仍会保留。`)) return;
    try { await api.deleteItem(state.selected.id); await loadItems(); fillForm(null); message('已隐藏，可勾选“包含已隐藏”后恢复。'); } catch (error) { message(error.message, true); }
  });
  $('nikki-restore').addEventListener('click', async () => {
    if (!state.selected) return;
    try { await api.restoreItem(state.selected.id); await loadItems(); fillForm(null); message('已恢复。'); } catch (error) { message(error.message, true); }
  });

  (async () => {
    if (!api.hasSession()) return;
    try { await api.me(); await enterAdmin(); } catch (error) { message(error.message, true); }
  })();
})(window);
