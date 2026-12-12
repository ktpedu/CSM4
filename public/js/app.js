// ====================================================================
// COMPUTING SCIENCE M.4 (CS-M4) - CORE APPLICATION ORCHESTRATOR
// School: Wangnamyenwittayakom School
// Version: 5.7 (Modular Architecture)
// ====================================================================

// Fallback auto-loader: Ensure all modules are loaded if app.js is referenced standalone
(function ensureModulesLoaded() {
  if (typeof isStaticOrServerlessHost === 'undefined') {
    const modules = [
      'js/config.js',
      'js/modules/auth.js',
      'js/modules/lessons.js',
      'js/modules/worksheets.js',
      'js/modules/assignments.js',
      'js/modules/quizzes.js',
      'js/modules/teacher.js',
      'js/modules/pwa.js'
    ];
    modules.forEach(src => {
      if (!document.querySelector(`script[src*="${src}"]`)) {
        const s = document.createElement('script');
        s.src = src + '?v=5.7';
        s.async = false;
        document.head.appendChild(s);
      }
    });
  }
})();

// Tab Switcher Router
function switchTab(tabId) {
  // Role Protection
  if (tabId === 'teacher' && (!currentUser || (currentUser.role !== 'teacher' && currentUser.role !== 'admin'))) {
    showToast('หน้านี้สำหรับครูผู้สอน กรุณาเข้าสู่ระบบด้วยบัญชีครู', 'error');
    openLoginModal();
    return;
  }
  if (tabId === 'admin' && (!currentUser || currentUser.role !== 'admin')) {
    showToast('หน้านี้สำหรับผู้ดูแลระบบ กรุณาเข้าสู่ระบบด้วยบัญชี Admin', 'error');
    openLoginModal();
    return;
  }


  activeTab = tabId;

  // Update Main Nav items (including Thairath categories and dropdown items)
  document.querySelectorAll('.nav-item, .thairath-cat-item, .thairath-cat-dropbtn, .thairath-drop-link').forEach(btn => {
    btn.classList.remove('active');
  });

  const activeNav = document.getElementById(`nav-${tabId}`);
  if (activeNav) activeNav.classList.add('active');

  // Activate parent category dropdown button if this tab belongs to a category group
  const categoryGroupMap = {
    'lessons': 'nav-group-learning',
    'ebook': 'nav-group-learning',
    'media': 'nav-group-learning',
    'ct-tools': 'nav-group-learning',
    'worksheets': 'nav-group-tasks',
    'assignments': 'nav-group-tasks',
    'quizzes': 'nav-group-eval',
    'analytics': 'nav-group-eval',
    'teacher': 'nav-group-management',
    'admin': 'nav-group-management'
  };

  const parentGroupId = categoryGroupMap[tabId];
  if (parentGroupId) {
    const parentBtn = document.getElementById(parentGroupId);
    if (parentBtn) parentBtn.classList.add('active');
  }

  // Close all open dropdowns and submenus
  document.querySelectorAll('.thairath-cat-dropdown, .thairath-has-submenu').forEach(d => {
    d.classList.remove('is-open');
  });

  // Update Subnav items
  document.querySelectorAll('.sub-item').forEach(btn => {
    btn.classList.remove('active');
  });
  const activeSub = document.getElementById(`sub-${tabId}`);
  if (activeSub) activeSub.classList.add('active');

  // Hide all tabs & show active
  document.querySelectorAll('.tab-content').forEach(tab => {
    tab.classList.add('hidden');
    tab.style.display = 'none';
  });
  const activeContent = document.getElementById(`tab-${tabId}`);
  if (activeContent) {
    activeContent.classList.remove('hidden');
    activeContent.style.display = 'block';
  }

  // Close mobile menu if open
  const navLinks = document.getElementById('nav-links');
  if (navLinks && navLinks.classList.contains('mobile-open')) {
    navLinks.classList.remove('mobile-open');
  }

  // Sync Mobile Bottom Navigation buttons active state
  document.querySelectorAll('.mobile-bottom-btn').forEach(btn => {
    btn.classList.remove('active');
  });
  const activeMobileBtn = document.getElementById(`m-nav-${tabId}`);
  if (activeMobileBtn) {
    activeMobileBtn.classList.add('active');
  }

  // Load Tab Specific Data
  if (tabId === 'home') {
    loadHomeData();
    initHeroSlider();
    initBillboardSlider();
  } else {
    pauseHeroSlider();
    pauseBillboardSlider();
  }
  if (tabId === 'lessons') loadLessonsData();
  else if (tabId === 'media') loadMediaData();
  else if (tabId === 'ebook') loadEbookData();
  else if (tabId === 'worksheets') setWorksheetCategory(currentWorksheetCategory || 'theory');
  else if (tabId === 'assignments') loadAssignmentsData();
  else if (tabId === 'quizzes') {
    studentQuizAttemptsCache = null;
    loadQuizzesData();
  }
  else if (tabId === 'ct-tools') loadLessonsData();
  else if (tabId === 'teacher') loadTeacherData();
  else if (tabId === 'analytics') loadAnalyticsData();
  else if (tabId === 'admin') loadAdminData();
  else if (tabId === 'contact') loadContactData();

  window.scrollTo({ top: 0, behavior: 'smooth' });
}

// Category Navigation Dropdown Toggle & Helpers
function closeAllNavDropdowns() {
  document.querySelectorAll('.thairath-cat-dropdown, .thairath-has-submenu').forEach(d => d.classList.remove('is-open'));
  const navLinks = document.getElementById('nav-links');
  if (navLinks) navLinks.classList.remove('mobile-open');
}

function openWorksheetsMenu(category) {
  closeAllNavDropdowns();
  switchTab('worksheets');
  setTimeout(() => {
    if (typeof setWorksheetCategory === 'function') {
      setWorksheetCategory(category || 'theory');
    }
  }, 60);
}

function openQuickSubmitPython17() {
  closeAllNavDropdowns();
  switchTab('assignments');
  setTimeout(() => {
    if (typeof openSubmitModal === 'function') {
      openSubmitModal('asg-1-7', 'ใบงานปฏิบัติที่ 1.7: แบบฝึกหัดเขียนโปรแกรมภาษา Python พื้นฐาน (10 ข้อ)');
    }
  }, 120);
}

function toggleNavDropdown(btn, event) {
  if (event) {
    event.stopPropagation();
    event.preventDefault();
  }
  const parent = btn.closest('.thairath-cat-dropdown');
  if (!parent) return;

  const isOpen = parent.classList.contains('is-open');
  // Close all other dropdowns & submenus
  document.querySelectorAll('.thairath-cat-dropdown, .thairath-has-submenu').forEach(d => d.classList.remove('is-open'));
  
  if (!isOpen) {
    parent.classList.add('is-open');
  }
}

// Submenu Navigation Toggle
function toggleNavSubmenu(trigger, event) {
  if (event) {
    event.stopPropagation();
  }
  const parent = trigger.closest('.thairath-has-submenu');
  if (!parent) return;

  const isOpen = parent.classList.contains('is-open');
  // Close any other open submenus
  document.querySelectorAll('.thairath-has-submenu').forEach(s => {
    if (s !== parent) s.classList.remove('is-open');
  });

  if (isOpen) {
    parent.classList.remove('is-open');
  } else {
    parent.classList.add('is-open');
  }
}

// Global click listener to close category dropdowns, submenus, and mobile drawer when clicking outside
document.addEventListener('click', (e) => {
  if (!e.target.closest('.thairath-cat-dropdown')) {
    document.querySelectorAll('.thairath-cat-dropdown, .thairath-has-submenu').forEach(d => d.classList.remove('is-open'));
  } else if (!e.target.closest('.thairath-has-submenu')) {
    document.querySelectorAll('.thairath-has-submenu').forEach(s => s.classList.remove('is-open'));
  }
  const navLinks = document.getElementById('nav-links');
  const toggleBtn = document.getElementById('mobile-toggle');
  if (navLinks && navLinks.classList.contains('mobile-open')) {
    if (!navLinks.contains(e.target) && (!toggleBtn || !toggleBtn.contains(e.target))) {
      navLinks.classList.remove('mobile-open');
    }
  }
});


// ============================================================================
// SUPABASE REAL-TIME ANNOUNCEMENTS ENGINE
// ============================================================================
const SUPABASE_PROJECT_URL = 'https://fsvlkoqsfmyaxaqxsoiy.supabase.co';
const SUPABASE_PUBLISHABLE_KEY = 'sb_publishable_2FpUqt7BY0Xk3gNH2Rx95Q_DZ2bOVgM';

let globalSupabaseClient = null;
let realtimeAnnouncementChannel = null;
let announcementPollInterval = null;
let latestAnnouncementsCache = [];

function getBrowserSupabaseClient() {
  if (globalSupabaseClient) return globalSupabaseClient;
  if (typeof window !== 'undefined' && window.supabase && typeof window.supabase.createClient === 'function') {
    try {
      globalSupabaseClient = window.supabase.createClient(SUPABASE_PROJECT_URL, SUPABASE_PUBLISHABLE_KEY);
      console.log('⚡ [Supabase Client] Initialized in browser!');
    } catch (e) {
      console.warn('⚠️ [Supabase Client Init Warning]:', e.message);
    }
  }
  return globalSupabaseClient;
}

// Fetch Announcements with multi-layer fallback (Supabase Cloud Direct -> Local Server API -> Fallback Cache)
async function fetchAnnouncementsData() {
  const client = getBrowserSupabaseClient();
  
  // 1. Try Direct Supabase Query first
  if (client) {
    try {
      const { data, error } = await client
        .from('announcements')
        .select('*')
        .order('created_at', { ascending: false });

      if (!error && Array.isArray(data) && data.length > 0) {
        latestAnnouncementsCache = data;
        return data;
      }
    } catch (e) {
      console.warn('Direct Supabase fetch fallback to API:', e.message);
    }
  }

  // 2. Try Local Server API
  if (!isStaticOrServerlessHost()) {
    try {
      const data = await apiFetch('/announcements');
      if (Array.isArray(data) && data.length > 0) {
        latestAnnouncementsCache = data;
        return data;
      }
    } catch (e) {
      console.warn('API fetch fallback to cache:', e.message);
    }
  }

  // 3. Fallback to cached announcements
  if (latestAnnouncementsCache.length > 0) {
    return latestAnnouncementsCache;
  }

  return [
    {
      id: 'anc-1',
      title: 'ยินดีต้อนรับสู่บทเรียนออนไลน์ รายวิชาวิทยาการคำนวณ ม.4',
      content: 'นักเรียนสามารถศึกษาบทเรียน ดาวน์โหลดใบงาน ส่งการบ้าน และทำแบบทดสอบออนไลน์ผ่านระบบนี้ได้ตลอดเวลา หากพบปัญหาการใช้งานสามารถสอบถามผ่านเมนูถามครูปณิฏฐาได้ทันที',
      author: 'ครูปณิฏฐา บุญยงค์',
      date: '2026-09-18'
    }
  ];
}

// Clean Thai Buddhist Era date formatter (e.g. "2026-09-18" -> "18 ก.ย. 2569")
function formatThaiAnnouncementDate(dateVal) {
  if (!dateVal) return '';
  const str = String(dateVal).trim();
  const isoMatch = str.match(/^(\d{4})-(\d{2})-(\d{2})/);
  if (isoMatch) {
    const yearNum = parseInt(isoMatch[1], 10);
    const monthIdx = parseInt(isoMatch[2], 10) - 1;
    const dayNum = parseInt(isoMatch[3], 10);
    const months = ['ม.ค.', 'ก.พ.', 'มี.ค.', 'เม.ย.', 'พ.ค.', 'มิ.ย.', 'ก.ค.', 'ส.ค.', 'ก.ย.', 'ต.ค.', 'พ.ย.', 'ธ.ค.'];
    if (monthIdx >= 0 && monthIdx < 12) {
      const beYear = yearNum < 2400 ? yearNum + 543 : yearNum;
      return `${dayNum} ${months[monthIdx]} ${beYear}`;
    }
  }
  try {
    const d = new Date(str);
    if (!isNaN(d.getTime())) {
      return d.toLocaleDateString('th-TH', { day: 'numeric', month: 'short', year: 'numeric' });
    }
  } catch (e) {}
  return str;
}

// Strip legacy developer jargon from announcement titles/content
function cleanAnnouncementText(str) {
  if (!str) return '';
  return String(str)
    .replace(/^[🚀⚡🔥✨🎯📢]+\s*/u, '')
    .replace(/\s*\(Full-Stack Next-Gen\)/gi, '')
    .replace(/พร้อมบันทึกผลลง\s*Supabase\s*เรียลไทม์!?/gi, 'พร้อมบันทึกผลคะแนนออนไลน์อัตโนมัติ')
    .trim();
}

// Render Announcements List & Update Ticker
function renderAnnouncementsUI(announcements) {
  const container = document.getElementById('announcements-list');
  if (!container) return;

  // Update Breaking News Ticker if present
  const tickerEl = document.getElementById('ticker-text');
  if (tickerEl && announcements && announcements.length > 0) {
    tickerEl.innerText = announcements.map(a => `【${cleanAnnouncementText(a.title)}】: ${cleanAnnouncementText(a.content)}`).join('   •   ');
    if (typeof updateTickerSpeed === 'function') setTimeout(updateTickerSpeed, 100);
  }

  if (!announcements || announcements.length === 0) {
    container.innerHTML = `
      <div style="text-align: center; padding: 36px 20px; color: #64748b; background: #f8fafc; border-radius: 12px; border: 1px dashed #cbd5e1;">
        <i class="fa-solid fa-bullhorn" style="font-size: 1.8rem; color: #107548; margin-bottom: 8px; opacity: 0.55;"></i>
        <div style="font-weight: 600; font-size: 0.96rem; color: #0f172a;">ยังไม่มีประกาศใหม่ในขณะนี้</div>
        <div style="font-size: 0.82rem; margin-top: 3px;">หากคุณครูมีประกาศหรือกำหนดส่งงานใหม่จะแสดงที่นี่</div>
      </div>
    `;
    return;
  }

  container.innerHTML = announcements.map(anc => {
    const cleanTitle = cleanAnnouncementText(anc.title);
    const cleanContent = cleanAnnouncementText(anc.content);
    const formattedDate = formatThaiAnnouncementDate(anc.date || anc.created_at);
    return `
      <article class="flagship-anc-item">
        ${formattedDate ? `
          <div class="anc-item-date">
            <i class="fa-regular fa-calendar"></i>
            <span>${escapeHtml(formattedDate)}</span>
          </div>
        ` : ''}
        <h4 class="anc-item-title">${escapeHtml(cleanTitle)}</h4>
        <p class="anc-item-body">${escapeHtml(cleanContent)}</p>
        <div class="anc-item-author">
          <img src="img/teacher_panittha.jpg" alt="${escapeHtml(anc.author || 'ครูปณิฏฐา')}">
          <span>${escapeHtml(anc.author || 'ครูปณิฏฐา บุญยงค์')}</span>
        </div>
      </article>
    `;
  }).join('');
}

// Helper: Jump to Teacher Dashboard with a specific status filter
function openTeacherDashboardWithStatus(status) {
  if (typeof setTeacherSubmissionsStatus === 'function') {
    currentTeacherSubmissionsStatus = status || 'submitted';
  }
  switchTab('teacher');
}

// Interactive Home Gallery Filter & Search (krusite.com style)
let currentHomeGalleryCat = 'all';

function setHomeGalleryCat(cat, btn) {
  currentHomeGalleryCat = cat || 'all';
  const pills = document.querySelectorAll('#home-gallery-pills .kru-pill');
  pills.forEach(p => p.classList.remove('active'));
  if (btn) btn.classList.add('active');
  filterHomeGallery();
}

function filterHomeGallery() {
  const input = document.getElementById('home-gallery-search');
  const query = (input ? input.value : '').trim().toLowerCase();
  const cards = document.querySelectorAll('#home-gallery-grid .kru-media-card');
  cards.forEach(card => {
    const cats = (card.getAttribute('data-cat') || '').split(/\s+/);
    const tags = (card.getAttribute('data-tags') || '').toLowerCase();
    const text = (card.innerText || '').toLowerCase();
    const matchCat = currentHomeGalleryCat === 'all' || cats.includes(currentHomeGalleryCat);
    const matchQuery = !query || tags.includes(query) || text.includes(query);
    card.style.display = (matchCat && matchQuery) ? '' : 'none';
  });
}

// Helper: Build krusite-style 3-thumbnail showcase card HTML for Hero right column
function buildKruShowcaseHtml(kicker, footText) {
  return `
    <div class="kru-showcase-kicker">${kicker}</div>
    <div class="kru-preview-stack">
      <a href="https://ktpedu.github.io/flowchart/" target="_blank" rel="noopener noreferrer" class="kru-preview-row">
        <img src="img/covers/hero-csm4-art.jpg" alt="ฝึกเขียนผังงานออนไลน์" class="kru-preview-thumb" />
        <div class="kru-preview-meta">
          <div class="kru-preview-title">ฝึกเขียนผังงานออนไลน์ (Flowchart Lab)</div>
          <div class="kru-preview-sub">หน่วยที่ 1 · ลากวางและทดสอบผังงานบนเว็บ</div>
        </div>
        <i class="fa-solid fa-arrow-right kru-preview-arrow"></i>
      </a>
      <a href="https://colab.research.google.com/" target="_blank" rel="noopener noreferrer" class="kru-preview-row">
        <img src="img/covers/hero-bg.jpg" alt="Google Colab เขียนโปรแกรม Python ออนไลน์" class="kru-preview-thumb" />
        <div class="kru-preview-meta">
          <div class="kru-preview-title">เขียนโปรแกรม Python ออนไลน์ (Google Colab)</div>
          <div class="kru-preview-sub">ฝึกเขียนและรันโค้ด Python บนเว็บทันที ไม่ต้องติดตั้ง</div>
        </div>
        <i class="fa-solid fa-arrow-right kru-preview-arrow"></i>
      </a>
      <button type="button" onclick="switchTab('ct-tools')" class="kru-preview-row">
        <img src="img/covers/unit2-cover.jpg" alt="CS Lab & เครื่องมือจำลอง Computational Thinking" class="kru-preview-thumb" />
        <div class="kru-preview-meta">
          <div class="kru-preview-title">CS Lab &amp; จำลอง Computational Thinking</div>
          <div class="kru-preview-sub">เครื่องมือแตกย่อยปัญหา · คำนวณวงจร SDLC 5 ขั้นตอน</div>
        </div>
        <i class="fa-solid fa-arrow-right kru-preview-arrow"></i>
      </button>
    </div>
    <div class="kru-showcase-foot">${footText}</div>
  `;
}

// LIVE ACTIONABLE HOME DASHBOARD + HERO SHOWCASE PANEL
async function renderHomeLiveDashboard() {
  const container = document.getElementById('home-live-dashboard');
  const heroPanel = document.getElementById('home-hero-glass-panel');
  if (!container && !heroPanel) return;

  // CASE 1: GUEST
  if (!currentUser) {
    if (heroPanel) {
      heroPanel.innerHTML = buildKruShowcaseHtml(
        'จากห้องเรียน สู่สื่อที่ฝึกปฏิบัติได้จริง',
        '2 หน่วยการเรียนรู้ · 10 ใบงาน (ทฤษฎี 6 + ปฏิบัติ 4 ชุด รวม 40 โจทย์)'
      );
    }
    if (container) {
      container.innerHTML = '';
      container.style.display = 'none';
    }
    return;
  }

  const subs = (typeof fetchAllSubmissions === 'function') ? await fetchAllSubmissions() : [];
  const allAssignments = (typeof OFFLINE_ASSIGNMENTS !== 'undefined' && Array.isArray(OFFLINE_ASSIGNMENTS)) ? OFFLINE_ASSIGNMENTS : [];

  // CASE 2: TEACHER / ADMIN
  if (currentUser.role === 'teacher' || currentUser.role === 'admin') {
    const pendingCount = subs.filter(s => s.status === 'submitted' || (!s.status && (s.score === null || s.score === undefined))).length;
    const returnedCount = subs.filter(s => s.status === 'returned' || s.status === 'revision_requested').length;
    const gradedCount = subs.filter(s => s.status === 'graded').length;

    if (heroPanel) {
      heroPanel.innerHTML = buildKruShowcaseHtml(
        'ทางลัดสื่อการสอนและใบงานเด่น',
        `งานรอตรวจ <strong style="color:#15803d;">${pendingCount}</strong> รายการ · ส่งกลับแก้ ${returnedCount} · ตรวจแล้ว ${gradedCount}`
      );
    }

    if (container) {
      container.style.display = 'block';
      container.innerHTML = `
        <div class="kru-role-card">
          <div class="flagship-section-head" style="margin-bottom: 14px;">
            <div>
              <h2 class="flagship-section-title">คิวตรวจงานนักเรียนล่าสุด</h2>
              <p class="flagship-section-sub">คลิกที่สถานะเพื่อเปิดรายการส่งงานในแดชบอร์ดครูทันที</p>
            </div>
            <button type="button" onclick="switchTab('teacher')" class="flagship-link-btn">
              เปิดแดชบอร์ดเต็ม <i class="fa-solid fa-arrow-right"></i>
            </button>
          </div>
          <div class="home-kpi-grid">
            <button type="button" onclick="openTeacherDashboardWithStatus('submitted')" class="home-kpi-card ${pendingCount > 0 ? 'kpi-attention' : ''}">
              <div class="home-kpi-top">
                <span class="home-kpi-label">งานรอตรวจ</span>
                <i class="fa-solid fa-inbox"></i>
              </div>
              <div class="home-kpi-value">${pendingCount} <span class="home-kpi-unit">รายการ</span></div>
              <div class="home-kpi-hint">เข้าตรวจและให้คะแนน →</div>
            </button>

            <button type="button" onclick="openTeacherDashboardWithStatus('returned')" class="home-kpi-card">
              <div class="home-kpi-top">
                <span class="home-kpi-label">ส่งกลับแก้ไข</span>
                <i class="fa-solid fa-rotate-left"></i>
              </div>
              <div class="home-kpi-value">${returnedCount} <span class="home-kpi-unit">รายการ</span></div>
              <div class="home-kpi-hint">ติดตามงานที่แจ้งแก้ →</div>
            </button>

            <button type="button" onclick="openTeacherDashboardWithStatus('graded')" class="home-kpi-card kpi-emerald">
              <div class="home-kpi-top">
                <span class="home-kpi-label">ตรวจให้คะแนนแล้ว</span>
                <i class="fa-solid fa-circle-check"></i>
              </div>
              <div class="home-kpi-value">${gradedCount} <span class="home-kpi-unit">รายการ</span></div>
              <div class="home-kpi-hint">ดูสรุปคะแนนทั้งหมด →</div>
            </button>
          </div>
        </div>
      `;
    }
    return;
  }

  // CASE 3: STUDENT
  const mySubs = subs.filter(s => typeof isMySubmission === 'function' && isMySubmission(s, currentUser));
  const totalTasks = allAssignments.length || 10;
  const submittedIds = new Set(mySubs.map(s => s.assignment_id));
  const gradedCount = mySubs.filter(s => s.status === 'graded').length;
  const returnedSubs = mySubs.filter(s => s.status === 'returned' || s.status === 'revision_requested');
  const unsubmittedList = allAssignments.filter(a => !submittedIds.has(a.id));

  const todoItems = [];
  returnedSubs.forEach(sub => {
    const asg = allAssignments.find(a => a.id === sub.assignment_id);
    if (asg) todoItems.push({ asg, isRevision: true, feedback: sub.feedback });
  });
  [...unsubmittedList].reverse().forEach(asg => {
    todoItems.push({ asg, isRevision: false });
  });

  const topTodos = todoItems.slice(0, 3);
  const completedCount = mySubs.filter(s => s.status !== 'returned' && s.status !== 'revision_requested').length;
  const remainingCount = Math.max(0, totalTasks - completedCount);

  if (heroPanel) {
    heroPanel.innerHTML = buildKruShowcaseHtml(
      'สื่อฝึกปฏิบัติแนะนำสำหรับคุณ',
      `ส่งงานแล้ว <strong style="color:#15803d;">${completedCount}/${totalTasks}</strong> งาน · ตรวจแล้ว ${gradedCount} · ค้างส่ง ${remainingCount}`
    );
  }

  const todoHtml = topTodos.length === 0
    ? `
      <div class="flagship-todo-done">
        <i class="fa-solid fa-circle-check"></i>
        <span>เยี่ยมมาก! คุณส่งครบทุกใบงานแล้ว สามารถเข้าทำแบบทดสอบหรือเช็คคะแนนได้ทันที</span>
      </div>
    `
    : topTodos.map(item => {
        const asgToWsMap = {
          'asg-1': 'ws-1-1',
          'asg-2': 'ws-1-2',
          'asg-3': 'ws-1-3',
          'asg-4': 'ws-2-1',
          'asg-5': 'ws-2-2',
          'asg-6': 'ws-2-3',
          'asg-flow-1': 'ws-flow-1',
          'asg-flow-2': 'ws-flow-2',
          'asg-flow-3': 'ws-flow-3',
          'asg-1-7': 'ws-1-7'
        };
        const wsId = item.asg.ws_id || asgToWsMap[item.asg.id] || 'ws-1-1';
        const safeJsTitle = escapeHtml(String(item.asg.title || '').replace(/\\/g, '\\\\').replace(/'/g, "\\'"));
        return `
          <div class="home-todo-row">
            <div style="min-width: 0; flex: 1;">
              <div style="display: flex; align-items: center; gap: 8px; flex-wrap: wrap; margin-bottom: 3px;">
                ${item.isRevision
                  ? `<span class="todo-pill todo-pill-warn">ต้องแก้ไขส่งใหม่</span>`
                  : `<span class="todo-pill todo-pill-pending">ยังไม่ส่ง</span>`}
                <span style="font-size: 0.78rem; color: #64748b;">กำหนดส่ง ${escapeHtml(formatThaiAnnouncementDate(item.asg.due_date || ''))}</span>
              </div>
              <div class="todo-item-title">${escapeHtml(item.asg.title)}</div>
              ${item.isRevision && item.feedback ? `<div class="todo-item-feedback">หมายเหตุครู: ${escapeHtml(item.feedback)}</div>` : ''}
            </div>
            <div class="todo-item-actions">
              <button type="button" onclick="openWorksheetDetail('${wsId}')" class="flagship-btn-outline-sm">ดูโจทย์</button>
              <button type="button" onclick="openSubmitModal('${item.asg.id}', '${safeJsTitle}')" class="flagship-btn-primary-sm">
                <i class="fa-solid fa-cloud-arrow-up"></i> ส่งงาน
              </button>
            </div>
          </div>
        `;
      }).join('');

  if (container) {
    container.style.display = 'block';
    container.innerHTML = `
      <div class="kru-role-card">
        <div class="flagship-section-head" style="margin-bottom: 14px;">
          <div>
            <h2 class="flagship-section-title">งานที่ต้องทำตอนนี้ (ส่งแล้ว ${completedCount}/${totalTasks} งาน)</h2>
            <p class="flagship-section-sub">แสดงใบงานที่ยังไม่ส่งและงานที่ครูส่งกลับแก้ไข</p>
          </div>
          <button type="button" onclick="switchTab('assignments')" class="flagship-link-btn">
            ดูใบงานทั้งหมด (${totalTasks}) <i class="fa-solid fa-arrow-right"></i>
          </button>
        </div>
        <div style="display: flex; flex-direction: column; gap: 10px;">
          ${todoHtml}
        </div>
      </div>
    `;
  }
}

// Main function to load announcements
async function loadAnnouncementsRealtime(isManual = false) {
  const icon = document.getElementById('btn-refresh-anc-icon');
  if (icon && isManual) icon.classList.add('fa-spin');

  try {
    const data = await fetchAnnouncementsData();
    renderAnnouncementsUI(data);
    if (isManual) {
      showToast('อัปเดตประกาศล่าสุดเรียบร้อยแล้ว', 'success');
    }
  } catch (err) {
    console.error('Error loading real-time announcements:', err);
    if (isManual) showToast('ไม่สามารถดึงข้อมูลประกาศได้ กรุณาลองใหม่อีกครั้ง', 'error');
  } finally {
    if (icon && isManual) {
      setTimeout(() => icon.classList.remove('fa-spin'), 600);
    }
  }
}

// Initialize Realtime WebSocket Subscription
function initAnnouncementsRealtimeSubscription() {
  const client = getBrowserSupabaseClient();
  if (!client) {
    console.warn('⚠️ Supabase JS not available for Realtime subscription. Using polling fallback.');
    startAnnouncementsPolling();
    return;
  }

  try {
    if (realtimeAnnouncementChannel) {
      client.removeChannel(realtimeAnnouncementChannel);
    }

    realtimeAnnouncementChannel = client
      .channel('announcements-feed-realtime')
      .on(
        'postgres_changes',
        { event: '*', schema: 'public', table: 'announcements' },
        (payload) => {
          console.log('⚡ [Supabase Realtime] Event on announcements:', payload.eventType, payload);
          loadAnnouncementsRealtime(false);
        }
      )
      .subscribe((status) => {
        console.log('[Announcements] subscription status:', status);
      });
  } catch (e) {
    console.warn('Failed to start Realtime subscription:', e.message);
  }

  startAnnouncementsPolling();
}

function startAnnouncementsPolling() {
  if (announcementPollInterval) clearInterval(announcementPollInterval);
  // Auto-poll every 12 seconds
  announcementPollInterval = setInterval(() => {
    loadAnnouncementsRealtime(false);
  }, 12000);
}



// ============================================================================
// THAIRATH HERO SLIDER / CAROUSEL CONTROLLER
// ============================================================================
let heroSlideIndex = 0;
let heroSliderTimer = null;
let heroTouchStartX = 0;
let heroTouchEndX = 0;

function initHeroSlider() {
  const slides = document.querySelectorAll('.thairath-slide');
  if (!slides || slides.length === 0) return;
  goToHeroSlide(heroSlideIndex);
  startHeroSliderTimer();

  const container = document.getElementById('hero-slider');
  if (container && !container.dataset.swipeBound) {
    container.dataset.swipeBound = 'true';
    container.addEventListener('touchstart', (e) => {
      heroTouchStartX = e.changedTouches[0].screenX;
      pauseHeroSlider();
    }, { passive: true });

    container.addEventListener('touchend', (e) => {
      heroTouchEndX = e.changedTouches[0].screenX;
      handleHeroSwipe();
      resumeHeroSlider();
    }, { passive: true });
  }
}

function handleHeroSwipe() {
  const diff = heroTouchStartX - heroTouchEndX;
  if (Math.abs(diff) > 40) {
    if (diff > 0) {
      nextHeroSlide(); // swipe left -> next slide
    } else {
      prevHeroSlide(); // swipe right -> prev slide
    }
  }
}

function startHeroSliderTimer() {
  if (heroSliderTimer) clearInterval(heroSliderTimer);
  heroSliderTimer = setInterval(() => {
    nextHeroSlide();
  }, 5000);
}

function pauseHeroSlider() {
  if (heroSliderTimer) {
    clearInterval(heroSliderTimer);
    heroSliderTimer = null;
  }
}

function resumeHeroSlider() {
  startHeroSliderTimer();
}

function goToHeroSlide(index) {
  const slides = document.querySelectorAll('.thairath-slide');
  const dots = document.querySelectorAll('.slider-dot');
  if (!slides || slides.length === 0) return;

  if (index >= slides.length) index = 0;
  if (index < 0) index = slides.length - 1;
  heroSlideIndex = index;

  slides.forEach((slide, i) => {
    if (i === heroSlideIndex) {
      slide.classList.add('active');
    } else {
      slide.classList.remove('active');
    }
  });

  dots.forEach((dot, i) => {
    if (i === heroSlideIndex) {
      dot.classList.add('active');
    } else {
      dot.classList.remove('active');
    }
  });
}

function nextHeroSlide() {
  goToHeroSlide(heroSlideIndex + 1);
}

function prevHeroSlide() {
  goToHeroSlide(heroSlideIndex - 1);
}

// ============================================================================
// THAIRATH TOP PANORAMA BILLBOARD SLIDER CONTROLLER
// ============================================================================
let billboardSlideIndex = 0;
let billboardSliderTimer = null;
let billboardTouchStartX = 0;
let billboardTouchEndX = 0;

function initBillboardSlider() {
  const slides = document.querySelectorAll('.billboard-slide');
  if (!slides || slides.length === 0) return;
  goToBillboardSlide(billboardSlideIndex);
  startBillboardSliderTimer();

  const container = document.getElementById('billboard-slider-container');
  if (container && !container.dataset.swipeBound) {
    container.dataset.swipeBound = 'true';
    container.addEventListener('touchstart', (e) => {
      billboardTouchStartX = e.changedTouches[0].screenX;
      pauseBillboardSlider();
    }, { passive: true });

    container.addEventListener('touchend', (e) => {
      billboardTouchEndX = e.changedTouches[0].screenX;
      handleBillboardSwipe();
      resumeBillboardSlider();
    }, { passive: true });
  }
}

function handleBillboardSwipe() {
  const diff = billboardTouchStartX - billboardTouchEndX;
  if (Math.abs(diff) > 40) {
    if (diff > 0) {
      nextBillboardSlide();
    } else {
      prevBillboardSlide();
    }
  }
}

function startBillboardSliderTimer() {
  if (billboardSliderTimer) clearInterval(billboardSliderTimer);
  billboardSliderTimer = setInterval(() => {
    nextBillboardSlide();
  }, 6000);
}

function pauseBillboardSlider() {
  if (billboardSliderTimer) {
    clearInterval(billboardSliderTimer);
    billboardSliderTimer = null;
  }
}

function resumeBillboardSlider() {
  startBillboardSliderTimer();
}

function goToBillboardSlide(index) {
  const slides = document.querySelectorAll('.billboard-slide');
  const dots = document.querySelectorAll('.billboard-dot');
  if (!slides || slides.length === 0) return;

  if (index >= slides.length) index = 0;
  if (index < 0) index = slides.length - 1;
  billboardSlideIndex = index;

  slides.forEach((slide, i) => {
    if (i === billboardSlideIndex) {
      slide.classList.add('active');
    } else {
      slide.classList.remove('active');
    }
  });

  dots.forEach((dot, i) => {
    if (i === billboardSlideIndex) {
      dot.classList.add('active');
    } else {
      dot.classList.remove('active');
    }
  });
}

function nextBillboardSlide() {
  goToBillboardSlide(billboardSlideIndex + 1);
}

function prevBillboardSlide() {
  goToBillboardSlide(billboardSlideIndex - 1);
}

// Dynamic Ticker Speed Adjuster (อักษรเลื่อนความเร็วสบายตา)
function updateTickerSpeed() {
  const track = document.getElementById('ticker-track');
  const text = document.getElementById('ticker-text');
  if (track && text) {
    const textWidth = text.scrollWidth || text.offsetWidth;
    // Comfortable reading speed: ~70px per second, min 25s
    const duration = Math.max(25, Math.round((textWidth + window.innerWidth) / 70));
    track.style.animationDuration = `${duration}s`;
  }
}




function handleMobileProfileClick(event) {
  if (event) {
    event.stopPropagation();
    event.preventDefault();
  }
  closeAllNavDropdowns();
  if (currentUser) {
    toggleUserDropdown(event);
  } else {
    openLoginModal();
  }
}




// Initial setup on window load
window.addEventListener('DOMContentLoaded', async () => {
  initTheme();
  initThairathDate();
  initAnnouncementsRealtimeSubscription();
  initHeroSlider();
  initBillboardSlider();
  updateTickerSpeed();
  window.addEventListener('resize', updateTickerSpeed);

  // Cryptographically verify active session (Supabase Auth or Express JWT — never trust tampered localStorage role)
  if (typeof restoreVerifiedSession === 'function') {
    await restoreVerifiedSession();
  } else {
    currentUser = null;
    currentToken = '';
    updateAuthUI();
  }

  // Check URL parameters for direct navigation (e.g. ?quiz=quiz-unit1 or ?tab=quizzes)
  const urlParams = new URLSearchParams(window.location.search);
  const quizParam = urlParams.get('quiz');
  const tabParam = urlParams.get('tab');

  if (quizParam) {
    switchTab('quizzes');
    setTimeout(() => {
      openQuizModal(quizParam);
    }, 450);
  } else if (tabParam) {
    switchTab(tabParam);
  } else {
    switchTab('home');
  }

  // Initialize Progressive Web App (PWA) & Service Worker
  initPwaServiceWorker();
});
