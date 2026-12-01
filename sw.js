/* 作业管理台 · 极简 Service Worker（v61）
 * 唯一目的：让安卓 Chrome 判定为「可安装 PWA」，从而使用 manifest 里的史蒂夫图标。
 * 刻意不做任何缓存：不拦截任何请求，页面/脚本始终走网络，
 * 保证永远拿到最新版本、且不影响云同步。
 */
self.addEventListener('install', () => self.skipWaiting());
self.addEventListener('activate', e => e.waitUntil(self.clients.claim()));
/* 只挂一个透传 handler（不 respondWith），满足可安装判定、不做任何缓存 */
self.addEventListener('fetch', () => {});
