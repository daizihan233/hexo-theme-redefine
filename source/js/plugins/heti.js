// heti.js - 中文排版美化插件
export default function initHeti() {
  // 检查配置是否启用
  if (!theme.articles.heti) {
    return;
  }

  // 初始化heti，应用到markdown-body类
  if (typeof Heti !== 'undefined') {
    const heti = new Heti('.markdown-body');
    heti.autoSpacing();
    console.log('heti 中文排版美化已启用');
  }
}

// 页面加载时初始化
document.addEventListener('DOMContentLoaded', initHeti);

// 单页应用页面切换时重新初始化
try {
  swup.hooks.on('page:view', initHeti);
} catch (e) {
  // swup 未启用，忽略错误
}