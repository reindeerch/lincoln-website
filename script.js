// 林肯网站：时间线搜索 / 过滤、回到顶部，无外部依赖
document.addEventListener('DOMContentLoaded', function () {
  // 高亮当前导航
  var path = location.pathname.split('/').pop() || 'index.html';
  document.querySelectorAll('nav a').forEach(function (a) {
    if (a.getAttribute('href') === path) a.classList.add('active');
  });
  // 时间线搜索（timeline.html）
  var box = document.getElementById('timeline-search');
  if (box) {
    box.addEventListener('input', function () {
      var q = box.value.trim().toLowerCase();
      document.querySelectorAll('.timeline article').forEach(function (el) {
        el.style.display = (!q || el.textContent.toLowerCase().includes(q)) ? '' : 'none';
      });
    });
  }
  // 年份过滤按钮（timeline.html）
  document.querySelectorAll('[data-era]').forEach(function (btn) {
    btn.addEventListener('click', function () {
      var era = btn.getAttribute('data-era');
      document.querySelectorAll('.timeline article').forEach(function (el) {
        var y = parseInt((el.getAttribute('data-year') || '0'), 10);
        var show = era === 'all' ||
          (era === 'early' && y < 1854) ||
          (era === 'rise' && y >= 1854 && y < 1861) ||
          (era === 'war' && y >= 1861);
        el.style.display = show ? '' : 'none';
      });
    });
  });
  // 演说页：点击切换英文/中文（speech.html）
  document.querySelectorAll('[data-toggle-lang]').forEach(function (btn) {
    btn.addEventListener('click', function () {
      var card = btn.closest('.speech');
      if (!card) return;
      var en = card.querySelector('.en'), zh = card.querySelector('.zh');
      if (en && zh) {
        var showEn = en.style.display === 'none';
        en.style.display = showEn ? '' : 'none';
        zh.style.display = showEn ? 'none' : '';
        btn.textContent = showEn ? '只看中文译文' : '只看英文原文';
      }
    });
  });
});
