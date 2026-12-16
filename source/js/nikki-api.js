(function(global) {
  'use strict';

  const storageKey = 'blog-admin-session';
  global.localStorage.removeItem(storageKey);
  const base = String(global.BLOG_API_BASE || 'https://blog-api-mu-drab.vercel.app').replace(/\/$/, '');

  async function request(path, options) {
    const init = Object.assign({ headers: {} }, options || {});
    const privatePath = path.startsWith('/admin/') || path === '/users/me' || path === '/logout';
    const token = privatePath && sessionStorage.getItem(storageKey);
    if (token) init.headers.Authorization = `Bearer ${token}`;
    if (init.body && typeof init.body !== 'string') {
      init.headers['Content-Type'] = 'application/json';
      init.body = JSON.stringify(init.body);
    }
    const response = await fetch(`${base}/api${path}`, init);
    if (response.status === 401 && token && token === sessionStorage.getItem(storageKey)) {
      sessionStorage.removeItem(storageKey);
    }
    const payload = await response.json().catch(() => ({}));
    if (!response.ok) throw new Error(payload.error || `请求失败（${response.status}）`);
    return payload;
  }

  function query(params) {
    const search = new URLSearchParams();
    Object.entries(params || {}).forEach(([key, value]) => {
      if (Array.isArray(value) && value.length) search.set(key, value.join(','));
      else if (value !== undefined && value !== null && value !== '') search.set(key, String(value));
    });
    const text = search.toString();
    return text ? `?${text}` : '';
  }

  global.NikkiApi = {
    base,
    publicItems(params) { return request(`/nikki/items${query(params)}`); },
    randomItem() { return request('/nikki/items/random'); },
    facets() { return request('/nikki/facets'); },
    adminItems(params) { return request(`/admin/nikki/items${query(params)}`); },
    createItem(item) { return request('/admin/nikki/items', { method: 'POST', body: item }); },
    updateItem(id, item) { return request(`/admin/nikki/items/${encodeURIComponent(id)}`, { method: 'PUT', body: item }); },
    deleteItem(id) { return request(`/admin/nikki/items/${encodeURIComponent(id)}`, { method: 'DELETE' }); },
    restoreItem(id) { return request(`/admin/nikki/items/${encodeURIComponent(id)}/restore`, { method: 'POST' }); },
    history(id) { return request(`/admin/nikki/items/${encodeURIComponent(id)}/history`); },
    async login(username, password) {
      const user = await request('/login', { method: 'POST', body: { username, password } });
      sessionStorage.setItem(storageKey, user.sessionToken);
      return user;
    },
    async logout() {
      try { await request('/logout', { method: 'POST' }); } finally { sessionStorage.removeItem(storageKey); }
    },
    me() { return request('/users/me'); },
    hasSession() { return Boolean(sessionStorage.getItem(storageKey)); }
  };
})(window);
