(function () {
  const wantsInstall = new URLSearchParams(window.location.search).get('install') === '1';
  if (!wantsInstall) return;

  const isIOS = /iphone|ipad|ipod/i.test(navigator.userAgent);
  const isStandalone =
    window.matchMedia('(display-mode: standalone)').matches ||
    window.navigator.standalone === true;
  if (isStandalone) return;

  const banner = document.createElement('div');
  banner.style.cssText =
    'position:fixed;left:16px;right:16px;bottom:16px;z-index:9999;max-width:420px;margin:0 auto;' +
    'background:#0f172a;color:#fff;padding:16px 18px;border-radius:14px;' +
    'box-shadow:0 12px 30px rgba(0,0,0,0.35);font-family:system-ui,sans-serif;text-align:center;';

  banner.innerHTML = isIOS
    ? '<div style="font-weight:700;font-size:16px;margin-bottom:6px;">Install Piano Sheets</div>' +
      '<div style="font-size:13px;line-height:1.45;opacity:.92;margin-bottom:10px;">Tap the <b>Share</b> icon below, then choose <b>Add to Home Screen</b>.</div>' +
      '<button id="pwaCloseBtn" style="background:transparent;color:#cbd5e1;border:1px solid #475569;padding:6px 14px;border-radius:8px;cursor:pointer;">Got it</button>'
    : '<div style="font-weight:700;font-size:16px;margin-bottom:6px;">Install Piano Sheets</div>' +
      '<div style="font-size:13px;line-height:1.45;opacity:.92;margin-bottom:12px;">Add the free app to your home screen or desktop for one-tap access.</div>' +
      '<button id="pwaQuickInstallBtn" style="background:#3b82f6;color:#fff;border:none;padding:9px 18px;border-radius:8px;font-weight:600;cursor:pointer;margin-right:8px;">Install Now</button>' +
      '<button id="pwaCloseBtn" style="background:transparent;color:#cbd5e1;border:1px solid #475569;padding:8px 14px;border-radius:8px;cursor:pointer;">Not now</button>';

  document.body.appendChild(banner);
  banner.querySelector('#pwaCloseBtn').onclick = () => banner.remove();

  let deferredPrompt = null;
  window.addEventListener('beforeinstallprompt', (e) => {
    e.preventDefault();
    deferredPrompt = e;
  });

  const installBtn = banner.querySelector('#pwaQuickInstallBtn');
  if (installBtn) {
    installBtn.onclick = async () => {
      if (deferredPrompt) {
        deferredPrompt.prompt();
        await deferredPrompt.userChoice;
        deferredPrompt = null;
        banner.remove();
      } else {
        alert('Tap your browser menu (⋮) and choose "Install app" or "Add to Home screen".');
      }
    };
  }
})();
