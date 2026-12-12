
// ====================================================================
// PROGRESSIVE WEB APP (PWA) & SERVICE WORKER SYSTEM
// ====================================================================
let deferredInstallPrompt = null;

function initPwaServiceWorker() {
  // 1. Register Service Worker cleanly after window load on supported HTTPS / localhost origins
  const isSwSupportedOrigin = window.location.protocol === 'https:' ||
    window.location.hostname === 'localhost' ||
    window.location.hostname === '127.0.0.1';

  if ('serviceWorker' in navigator && isSwSupportedOrigin) {
    const registerSw = () => {
      const basePath = window.location.pathname.endsWith('/')
        ? window.location.pathname
        : (window.location.pathname.endsWith('.html')
            ? window.location.pathname.replace(/[^/]+$/, '')
            : window.location.pathname + '/');
      const swUrl = basePath + 'sw.js';

      navigator.serviceWorker.register(swUrl, { scope: basePath })
        .then((registration) => {
          registration.addEventListener('updatefound', () => {
            const newWorker = registration.installing;
            if (newWorker) {
              newWorker.addEventListener('statechange', () => {
                if (newWorker.state === 'installed' && navigator.serviceWorker.controller) {
                  showToast('มีเนื้อหาเวอร์ชันใหม่พร้อมใช้งาน รีเฟรชเพื่ออัปเดต', 'info', 5000);
                }
              });
            }
          });
        })
        .catch(() => {
          // Ignore SW registration rejection in restricted embedded webviews
        });
    };

    if (document.readyState === 'complete') {
      registerSw();
    } else {
      window.addEventListener('load', registerSw, { once: true });
    }

    // Auto-reload on controller change (smooth update activation)
    let isReloading = false;
    navigator.serviceWorker.addEventListener('controllerchange', () => {
      if (!isReloading) {
        isReloading = true;
        window.location.reload();
      }
    });
  }

  // 2. Network connectivity listeners (Online / Offline detection)
  window.addEventListener('online', handleOnlineState);
  window.addEventListener('offline', handleOfflineState);

  // Initial check on load
  if (!navigator.onLine) {
    handleOfflineState();
  }

  // 3. Listen for browser install prompt (Add to Home Screen - Android / Chrome / Edge)
  window.addEventListener('beforeinstallprompt', (e) => {
    e.preventDefault();
    deferredInstallPrompt = e;

    // Show header install button only (no floating notification popup)
    const headerInstallBtn = document.getElementById('btn-header-install-pwa');
    if (headerInstallBtn) headerInstallBtn.style.display = 'inline-flex';
  });

  // 4. Handle successful installation
  window.addEventListener('appinstalled', () => {
    console.log('[PWA] App successfully installed to Home Screen');
    deferredInstallPrompt = null;
    hidePwaInstallBanner();

    const headerInstallBtn = document.getElementById('btn-header-install-pwa');
    if (headerInstallBtn) headerInstallBtn.style.display = 'none';

    showToast('ติดตั้งแอป CS-M4 เรียบร้อยแล้ว! สามารถเปิดใช้งานได้จากหน้าจอโฮม', 'success', 6000);
  });
}

function handleOnlineState() {
  const banner = document.getElementById('pwa-offline-banner');
  if (banner) banner.style.display = 'none';
  showToast('เชื่อมต่ออินเทอร์เน็ตแล้ว ข้อมูลพร้อมเชื่อมต่อ Supabase', 'success', 3500);
}

function handleOfflineState() {
  const banner = document.getElementById('pwa-offline-banner');
  if (banner) banner.style.display = 'flex';
  showToast('อยู่ในโหมดออฟไลน์: คุณสามารถเปิดอ่านบทเรียน สไลด์ และใบงานที่แคชไว้ได้ตามปกติ', 'warning', 5000);
}

function showPwaInstallBanner() {
  // Disabled: floating PWA install popup removed by request
}

function hidePwaInstallBanner() {
  const banner = document.getElementById('pwa-install-banner');
  if (banner) banner.style.display = 'none';
}

function dismissPwaInstallBanner() {
  hidePwaInstallBanner();
  localStorage.setItem('csm4_pwa_dismissed_at', Date.now().toString());
}

async function triggerPwaInstall() {
  if (deferredInstallPrompt) {
    deferredInstallPrompt.prompt();
    const choice = await deferredInstallPrompt.userChoice;
    console.log('[PWA] User response to install prompt:', choice.outcome);
    if (choice.outcome === 'accepted') {
      deferredInstallPrompt = null;
    }
    hidePwaInstallBanner();
  } else {
    // Check if iOS device
    const isIos = /iPhone|iPad|iPod/.test(navigator.userAgent) && !window.MSStream;
    if (isIos) {
      hidePwaInstallBanner();
      openModal('modal-pwa-ios');
    } else {
      showToast('สามารถติดตั้งแอปได้โดยเลือก "เพิ่มไปยังหน้าจอหลัก" (Add to Home screen) ในเมนูของเบราว์เซอร์', 'info', 5000);
    }
  }
}

function promptPwaInstall() {
  triggerPwaInstall();
}
