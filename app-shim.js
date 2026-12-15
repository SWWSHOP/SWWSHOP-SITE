/* SWWAPP: оболочка вместо Telegram WebApp.
   Профиль берётся из того, что человек один раз подтвердил через Telegram (хранится на телефоне). */
(function () {
  var noop = function () {};
  var prof = null;
  try { prof = JSON.parse(localStorage.getItem('sww_app_profile') || 'null'); } catch (e) {}
  var user = prof && prof.id ? {
    id: prof.id, first_name: prof.first_name || '', last_name: prof.last_name || '',
    username: prof.username || '', photo_url: prof.photo_url || '', allows_write_to_pm: true
  } : undefined;
  function openUrl(u) {
    try {
      var A = window.Capacitor && window.Capacitor.Plugins && window.Capacitor.Plugins.App;
      if (A && A.openUrl) { A.openUrl({ url: u }); return; }
    } catch (e) {}
    window.location.href = u;
  }
  var wa = {
    initData: '', version: '8.0', platform: 'ios', colorScheme: 'dark',
    initDataUnsafe: { user: user },
    ready: noop, expand: noop, close: noop, enableClosingConfirmation: noop, disableVerticalSwipes: noop,
    setHeaderColor: noop, setBackgroundColor: noop, setBottomBarColor: noop, onEvent: noop, offEvent: noop,
    isVersionAtLeast: function () { return true; },
    requestWriteAccess: function (cb) { cb && cb(true); },
    openLink: function (u) { openUrl(u); },
    openTelegramLink: function (u) { openUrl(u.replace(/^https:\/\/t\.me\/([^?\/]+)\/?\??/, 'tg://resolve?domain=$1&')); },
    showAlert: function (m, cb) { alert(m); cb && cb(); },
    showConfirm: function (m, cb) { cb && cb(confirm(m)); },
    HapticFeedback: { impactOccurred: noop, notificationOccurred: noop, selectionChanged: noop },
    BackButton: { show: noop, hide: noop, onClick: noop, offClick: noop },
    MainButton: { show: noop, hide: noop, setText: noop, onClick: noop, offClick: noop },
    CloudStorage: { getItem: function (k, cb) { cb(null, localStorage.getItem('cs_' + k)); }, setItem: function (k, v, cb) { localStorage.setItem('cs_' + k, v); cb && cb(null, true); } }
  };
  window.Telegram = { WebApp: wa };
  window.SWW_APP = true;
  window.SWW_KIND = (location.hostname === 'localhost' || /[?&]app=1(&|$)/.test(location.search) || !!(window.Capacitor && window.Capacitor.isNativePlatform && window.Capacitor.isNativePlatform())) ? 'app' : 'pwa';   // app = APK/IPA, pwa = сайт на экране «Домой»
  document.documentElement.classList.add('sww-app');
  // разрешение на уведомления о заказах (нужно владельцу)
  document.addEventListener('DOMContentLoaded', function () {
    setTimeout(function () {
      try {
        var LN = window.Capacitor && window.Capacitor.Plugins && window.Capacitor.Plugins.LocalNotifications;
        if (prof && LN) LN.requestPermissions();
      } catch (e) {}
    }, 1500);
  });
})();
