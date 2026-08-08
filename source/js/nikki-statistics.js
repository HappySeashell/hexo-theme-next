(function(global) {
  'use strict';
  let chart;

  function draw(title, rows) {
    const node = document.getElementById('echart');
    chart = chart || global.echarts.init(node, 'dark');
    chart.setOption({
      backgroundColor: '#2c343c',
      title          : { text: title, left: 'center', top: 20, textStyle: { color: '#ccc' } },
      tooltip        : { trigger: 'item' },
      legend         : { type: 'scroll', orient: 'horizontal', left: 20, right: 20, bottom: 20, data: rows.map(row => row.name) },
      series         : [{
        name           : '数量', type           : 'pie', radius         : '55%', center         : ['50%', '50%'],
        data           : rows.map(row => ({ value: row.amount, name: row.name })).sort((a, b) => a.value - b.value),
        label          : { color: 'rgba(255,255,255,.55)' },
        labelLine      : { lineStyle: { color: 'rgba(255,255,255,.35)' }, smooth: .2, length: 5, length2: 20 },
        itemStyle      : { shadowBlur: 80, shadowColor: 'rgba(0,0,0,.35)' },
        animationType  : 'scale', animationEasing: 'elasticOut'
      }]
    }, true);
  }

  global.statistics = {
    async getCounts(kind) {
      const status = document.getElementById('statistics-status');
      status.textContent = '正在读取实时统计…';
      try {
        const result = await global.NikkiApi.facets();
        const rows = kind === 'colors' ? result.statistics.colors : result.statistics.categories;
        draw(kind === 'colors' ? '奇迹暖暖颜色统计' : '奇迹暖暖分类统计', rows);
        status.textContent = `共 ${rows.reduce((sum, row) => sum + row.amount, 0)} 次记录（实时计算）`;
      } catch (error) { status.textContent = `读取失败：${error.message}`; }
    }
  };
  global.addEventListener('resize', () => chart && chart.resize());
  global.statistics.getCounts('categories');
})(window);
