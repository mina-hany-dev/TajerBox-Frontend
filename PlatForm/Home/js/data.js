// بيانات المتجر في مكان واحد. لما الـ API يجهز بدّل الدالتين دول بـ fetch
const storeApi = {
  load() {
    const defaults = { name: '', slug: '', color: '#2743c4', design: 'grid', logo: '' };
    try { return { ...defaults, ...JSON.parse(localStorage.getItem('store')) }; } catch { return defaults; }
  },
  save(store) {
    try { localStorage.setItem('store', JSON.stringify(store)); return true; } catch { return false; }
  },
};
