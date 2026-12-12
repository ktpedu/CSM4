// --- AUTHENTICATION & SESSION MANAGEMENT ---
function updateAuthUI() {
  const profileContainer = document.getElementById('user-profile-container');
  const loginBtn = document.getElementById('btn-header-login');
  const nameEl = document.getElementById('user-fullname');
  const avatarEl = document.getElementById('user-avatar');
  const roleBadge = document.getElementById('user-role-badge');
  const dropdownAvatar = document.getElementById('dropdown-avatar');
  const dropdownName = document.getElementById('dropdown-fullname');
  const dropdownRole = document.getElementById('dropdown-role-text');
  const teacherLinks = document.getElementById('dropdown-teacher-links');
  const adminLinks = document.getElementById('dropdown-admin-links');
  const btnAnnounce = document.getElementById('btn-add-announcement');
  const adminSheetIndicator = document.getElementById('admin-sheet-indicator');
  const adminSheetCheckerLink = document.getElementById('admin-sheet-checker-link');

  if (currentUser && currentToken) {
    // Apply saved custom avatar if exists
    const savedCustomAvatar = localStorage.getItem('csm4_avatar_' + currentUser.username);
    if (savedCustomAvatar) {
      currentUser.avatar = savedCustomAvatar;
    }

    if (profileContainer) profileContainer.style.display = 'block';
    if (loginBtn) loginBtn.style.display = 'none';

    const rawAvatar = (typeof currentUser.avatar === 'string') ? currentUser.avatar.trim() : '';
    const resolvedAvatar = (rawAvatar && rawAvatar !== 'null' && rawAvatar !== 'undefined')
      ? rawAvatar
      : (currentUser.role === 'teacher'
          ? 'img/teacher_panittha.jpg'
          : `https://api.dicebear.com/7.x/avataaars/svg?seed=${encodeURIComponent(currentUser.username || 'student')}`);

    if (nameEl) nameEl.innerText = currentUser.full_name;
    if (avatarEl) avatarEl.src = resolvedAvatar;

    const roleName = currentUser.role === 'admin' ? 'ผู้ดูแลระบบ' : currentUser.role === 'teacher' ? 'ครูผู้สอน' : (currentUser.class_room ? `นักเรียน ${currentUser.class_room}` : 'นักเรียน');
    const badgeClass = currentUser.role === 'admin' ? 'badge-admin' : currentUser.role === 'teacher' ? 'badge-teacher' : 'badge-student';

    if (roleBadge) {
      roleBadge.innerText = roleName;
      roleBadge.className = badgeClass;
    }

    if (dropdownAvatar) dropdownAvatar.src = resolvedAvatar;
    if (dropdownName) dropdownName.innerText = currentUser.full_name;
    if (dropdownRole) dropdownRole.innerText = currentUser.role === 'student' ? `นักเรียน: รหัส ${currentUser.username} • ${currentUser.class_room || 'ม.4'}` : `สถานะ: ${roleName} (${currentUser.username})`;

    if (teacherLinks) {
      teacherLinks.style.display = (currentUser.role === 'teacher' || currentUser.role === 'admin') ? 'block' : 'none';
    }
    if (adminLinks) {
      adminLinks.style.display = (currentUser.role === 'admin') ? 'block' : 'none';
    }

    const toggleAnswerBtn = document.getElementById('btn-toggle-answer');
    if (toggleAnswerBtn) {
      toggleAnswerBtn.style.display = (currentUser.role === 'teacher' || currentUser.role === 'admin') ? 'inline-flex' : 'none';
    }

    // Supabase & Sheet ID: Visible ONLY to Admin
    const isAdmin = currentUser.role === 'admin';
    if (adminSheetIndicator) {
      adminSheetIndicator.style.display = isAdmin ? 'inline-flex' : 'none';
    }
    if (adminSheetCheckerLink) {
      adminSheetCheckerLink.style.display = isAdmin ? 'inline-flex' : 'none';
    }

    if (btnAnnounce) {
      if (currentUser.role === 'teacher' || currentUser.role === 'admin') {
        btnAnnounce.style.display = 'inline-flex';
        btnAnnounce.classList.remove('hidden');
      } else {
        btnAnnounce.style.display = 'none';
        btnAnnounce.classList.add('hidden');
      }
    }

    // Toggle teacher / admin tabs in top navigation
    const navTeacherLi = document.getElementById('nav-teacher-li');
    if (navTeacherLi) {
      navTeacherLi.style.display = (currentUser.role === 'teacher' || currentUser.role === 'admin') ? 'inline-block' : 'none';
    }
    const navAdminLi = document.getElementById('nav-admin-li');
    if (navAdminLi) {
      navAdminLi.style.display = (currentUser.role === 'admin') ? 'inline-block' : 'none';
    }

    // Update Personalized Hub Banner (Logged In — real profile photo, zero emoji!)
    const bannerIcon = document.getElementById('student-banner-icon');
    const bannerAvatarImg = document.getElementById('student-banner-avatar-img');
    const bannerBadge = document.getElementById('student-banner-badge');
    const bannerTitle = document.getElementById('student-banner-title');
    const bannerSub = document.getElementById('student-banner-sub');
    const bannerActions = document.getElementById('student-banner-actions');
    const mNavProfileText = document.getElementById('m-nav-profile-text');

    if (bannerAvatarImg && resolvedAvatar) {
      bannerAvatarImg.src = resolvedAvatar;
      bannerAvatarImg.style.display = 'block';
      if (bannerIcon) bannerIcon.style.display = 'none';
    } else if (bannerIcon) {
      bannerIcon.style.display = 'inline-block';
      if (bannerAvatarImg) bannerAvatarImg.style.display = 'none';
    }
    if (bannerBadge) {
      bannerBadge.innerText = currentUser.role === 'student' 
        ? `นักเรียนห้อง ${currentUser.class_room || 'ม.4'} · รหัส ${currentUser.username}`
        : `บัญชี${currentUser.role === 'teacher' ? 'ครูผู้สอน' : 'ผู้ดูแลระบบ'} · COMPUTING SCIENCE M.4`;
      bannerBadge.removeAttribute('style');
    }
    if (bannerTitle) {
      bannerTitle.innerHTML = currentUser.role === 'student'
        ? `สวัสดี, ${escapeHtml(currentUser.full_name)}<br /><span>พร้อมเรียนรู้และส่งงานวันนี้แล้วหรือยัง</span>`
        : `สวัสดี, ${escapeHtml(currentUser.full_name)}<br /><span>จัดการบทเรียนและตรวจงานนักเรียน ม.4</span>`;
      bannerTitle.removeAttribute('style');
    }
    if (bannerSub) {
      bannerSub.innerText = currentUser.role === 'student'
        ? 'ตรวจสอบงานที่ยังไม่ส่ง ส่งการบ้านออนไลน์ และติดตามผลคะแนนของคุณได้ทันทีจากหน้านี้'
        : 'ติดตามคิวงานรอตรวจ ให้คะแนนใบงานทฤษฎี/ปฏิบัติ และดูแลความคืบหน้านักเรียน ม.4 ทุกห้อง';
      bannerSub.removeAttribute('style');
    }
    if (bannerActions) {
      if (currentUser.role === 'student') {
        bannerActions.innerHTML = `
          <button type="button" onclick="switchTab('assignments')" class="kru-btn-primary">
            <span>ส่งการบ้านออนไลน์</span>
            <i class="fa-solid fa-arrow-right"></i>
          </button>
          <button type="button" onclick="switchTab('worksheets')" class="kru-btn-outline">
            <span>ดูใบงาน &amp; Lab (10 ชุด)</span>
            <i class="fa-solid fa-file-pen" style="font-size: 0.78rem;"></i>
          </button>
          <button type="button" onclick="switchTab('analytics')" class="kru-btn-outline">
            <span>ดูพัฒนาการ &amp; คะแนน</span>
            <i class="fa-solid fa-chart-line" style="font-size: 0.78rem;"></i>
          </button>
        `;
      } else {
        bannerActions.innerHTML = `
          <button type="button" onclick="switchTab('teacher')" class="kru-btn-primary">
            <span>เปิดแดชบอร์ดตรวจงาน</span>
            <i class="fa-solid fa-arrow-right"></i>
          </button>
          <button type="button" onclick="openAnnouncementModal()" class="kru-btn-outline">
            <span>สร้างประกาศใหม่</span>
            <i class="fa-solid fa-plus" style="font-size: 0.78rem;"></i>
          </button>
        `;
      }
    }
    if (mNavProfileText) {
      mNavProfileText.innerText = currentUser.class_room ? currentUser.class_room : (currentUser.role === 'student' ? 'นักเรียน' : 'ครู');
    }

    if (typeof renderHomeLiveDashboard === 'function') {
      renderHomeLiveDashboard();
    }

  } else {
    // Guest State
    if (profileContainer) profileContainer.style.display = 'none';
    if (loginBtn) loginBtn.style.display = 'inline-flex';
    const guestToggleAnswerBtn = document.getElementById('btn-toggle-answer');
    if (guestToggleAnswerBtn) guestToggleAnswerBtn.style.display = 'none';
    if (adminSheetIndicator) adminSheetIndicator.style.display = 'none';
    if (adminSheetCheckerLink) adminSheetCheckerLink.style.display = 'none';
    if (btnAnnounce) {
      btnAnnounce.style.display = 'none';
      btnAnnounce.classList.add('hidden');
    }

    const navTeacherLi = document.getElementById('nav-teacher-li');
    if (navTeacherLi) navTeacherLi.style.display = 'none';
    const navAdminLi = document.getElementById('nav-admin-li');
    if (navAdminLi) navAdminLi.style.display = 'none';

    // Reset Personalized Hub Banner (Guest)
    const bannerIcon = document.getElementById('student-banner-icon');
    const bannerAvatarImg = document.getElementById('student-banner-avatar-img');
    const bannerBadge = document.getElementById('student-banner-badge');
    const bannerTitle = document.getElementById('student-banner-title');
    const bannerSub = document.getElementById('student-banner-sub');
    const bannerActions = document.getElementById('student-banner-actions');
    const mNavProfileText = document.getElementById('m-nav-profile-text');

    if (bannerIcon) bannerIcon.style.display = 'inline-block';
    if (bannerAvatarImg) bannerAvatarImg.style.display = 'none';
    if (bannerBadge) {
      bannerBadge.innerText = 'COMPUTING SCIENCE M.4 · WANGNAMYENWITTAYAKOM';
      bannerBadge.removeAttribute('style');
    }
    if (bannerTitle) {
      bannerTitle.innerHTML = 'เรียนวิทยาการคำนวณ ม.4<br /><span>ฝึกคิด ออกแบบ และลงมือทำจริง</span>';
      bannerTitle.removeAttribute('style');
    }
    if (bannerSub) {
      bannerSub.innerText = 'ศูนย์รวมบทเรียนออนไลน์ ใบงานทฤษฎี ห้องฝึกเขียนผังงานและภาษา Python พร้อมระบบส่งการบ้านและตรวจคะแนนออนไลน์ครบในที่เดียว';
      bannerSub.removeAttribute('style');
    }
    if (bannerActions) {
      bannerActions.innerHTML = `
        <button type="button" onclick="openLoginModal()" id="btn-banner-login" class="kru-btn-primary">
          <span>เข้าสู่ระบบนักเรียน</span>
          <i class="fa-solid fa-arrow-right"></i>
        </button>
        <button type="button" onclick="switchTab('lessons')" class="kru-btn-outline">
          <span>ภาพรวมบทเรียน ม.4</span>
          <i class="fa-solid fa-book-open" style="font-size: 0.78rem;"></i>
        </button>
        <button type="button" onclick="switchTab('worksheets')" class="kru-btn-outline">
          <span>ดูใบงาน &amp; Lab (10 ชุด)</span>
          <i class="fa-solid fa-file-pen" style="font-size: 0.78rem;"></i>
        </button>
      `;
    }
    if (mNavProfileText) {
      mNavProfileText.innerText = 'เข้าสู่ระบบ';
    }

    if (typeof renderHomeLiveDashboard === 'function') {
      renderHomeLiveDashboard();
    }
  }

  // Hide Management Menu from Students and Guests to keep Top Nav clean & professional
  const mgmtNav = document.getElementById('nav-group-management-li');
  if (mgmtNav) {
    mgmtNav.style.display = (currentUser && (currentUser.role === 'teacher' || currentUser.role === 'admin')) ? 'block' : 'none';
  }
}

// User Profile Dropdown
function toggleUserDropdown(e) {
  if (e) e.stopPropagation();
  const menu = document.getElementById('user-dropdown-menu');
  const btn = document.getElementById('user-profile-btn');
  if (menu) {
    const isNowHidden = menu.classList.toggle('hidden');
    if (btn) btn.setAttribute('aria-expanded', String(!isNowHidden));
  }
}

function closeUserDropdown() {
  const menu = document.getElementById('user-dropdown-menu');
  const btn = document.getElementById('user-profile-btn');
  if (menu) {
    menu.classList.add('hidden');
  }
  if (btn) btn.setAttribute('aria-expanded', 'false');
}

// Close dropdown on outside click
document.addEventListener('click', (e) => {
  const wrapper = document.getElementById('user-profile-container');
  if (wrapper && !wrapper.contains(e.target)) {
    closeUserDropdown();
  }
});

// Login Modal
function openLoginModal() {
  const errMsg = document.getElementById('login-error-msg');
  if (errMsg) errMsg.style.display = 'none';
  const uInput = document.getElementById('login-username');
  const pInput = document.getElementById('login-password');
  if (uInput) uInput.value = '';
  if (pInput) pInput.value = '';
  openModal('modal-login');
}

function togglePasswordVisibility(inputId, iconId) {
  const input = document.getElementById(inputId);
  const icon = document.getElementById(iconId);
  if (input && icon) {
    if (input.type === 'password') {
      input.type = 'text';
      icon.className = 'fa-solid fa-eye-slash';
    } else {
      input.type = 'password';
      icon.className = 'fa-solid fa-eye';
    }
  }
}

// --- USER AVATAR MANAGEMENT (เปลี่ยนรูปโปรไฟล์) ---
let tempSelectedAvatar = '';

// Preset Avatar collections
const PRESET_AVATARS_BASE = [
  // Students (Boys)
  'https://api.dicebear.com/7.x/avataaars/svg?seed=Nattawut&gender=male',
  'https://api.dicebear.com/7.x/avataaars/svg?seed=Somchai&gender=male',
  'https://api.dicebear.com/7.x/avataaars/svg?seed=Kittisak&gender=male',
  'https://api.dicebear.com/7.x/avataaars/svg?seed=Thanaphat&gender=male',
  'https://api.dicebear.com/7.x/avataaars/svg?seed=Phachara&gender=male',
  'https://api.dicebear.com/7.x/avataaars/svg?seed=Preeti&gender=male',
  // Students (Girls)
  'https://api.dicebear.com/7.x/avataaars/svg?seed=Kanya&gender=female',
  'https://api.dicebear.com/7.x/avataaars/svg?seed=Ploy&gender=female',
  'https://api.dicebear.com/7.x/avataaars/svg?seed=Chutima&gender=female',
  'https://api.dicebear.com/7.x/avataaars/svg?seed=Pornpimol&gender=female',
  'https://api.dicebear.com/7.x/avataaars/svg?seed=Chanatda&gender=female',
  'https://api.dicebear.com/7.x/avataaars/svg?seed=Warada&gender=female',
  // Kru / Academic / Tech / Robots
  'img/teacher_panittha.jpg',
  'https://api.dicebear.com/7.x/avataaars/svg?seed=SmartTeacher',
  'https://api.dicebear.com/7.x/bottts/svg?seed=RoboCoder',
  'https://api.dicebear.com/7.x/bottts/svg?seed=CyberAI',
  'https://api.dicebear.com/7.x/bottts/svg?seed=CompSciM4',
  'https://api.dicebear.com/7.x/lorelei/svg?seed=HappyStudent'
];

function openAvatarModal() {
  if (!currentUser) {
    openLoginModal();
    showToast('กรุณาเข้าสู่ระบบก่อนเปลี่ยนรูปโปรไฟล์', 'info');
    return;
  }

  // Load custom avatar from localStorage if exists
  const savedAvatar = localStorage.getItem('csm4_avatar_' + currentUser.username);
  tempSelectedAvatar = savedAvatar || currentUser.avatar || `https://api.dicebear.com/7.x/avataaars/svg?seed=${currentUser.username}`;

  // Update preview
  const prevImg = document.getElementById('avatar-preview-img');
  const prevName = document.getElementById('avatar-preview-name');
  const prevRole = document.getElementById('avatar-preview-role');
  if (prevImg) prevImg.src = tempSelectedAvatar;
  if (prevName) prevName.innerText = currentUser.full_name;
  if (prevRole) {
    const roleText = currentUser.role === 'admin' ? 'ผู้ดูแลระบบ (Admin Center)' : currentUser.role === 'teacher' ? 'ครูผู้สอน' : (currentUser.class_room ? `นักเรียน ${currentUser.class_room}` : 'นักเรียน');
    prevRole.innerText = roleText;
  }

  // Reset tab to upload
  switchAvatarTab('upload');

  // Render presets
  renderPresetAvatars(PRESET_AVATARS_BASE);

  openModal('modal-avatar');
}

function switchAvatarTab(tab) {
  const tabs = ['upload', 'presets', 'url'];
  tabs.forEach(t => {
    const content = document.getElementById(`avatar-tab-${t}`);
    const btn = document.getElementById(`tab-btn-avatar-${t}`);
    if (content) content.style.display = (t === tab) ? 'block' : 'none';
    if (btn) {
      if (t === tab) btn.classList.add('active');
      else btn.classList.remove('active');
    }
  });
}

function renderPresetAvatars(list) {
  const grid = document.getElementById('preset-avatars-grid');
  if (!grid) return;
  grid.innerHTML = '';
  list.forEach(url => {
    const item = document.createElement('div');
    item.className = 'preset-avatar-item' + (tempSelectedAvatar === url ? ' selected' : '');
    item.innerHTML = `<img src="${url}" alt="Preset Avatar" loading="lazy" />`;
    item.onclick = () => selectPresetAvatar(url, item);
    grid.appendChild(item);
  });
}

function selectPresetAvatar(url, el) {
  tempSelectedAvatar = url;
  const prevImg = document.getElementById('avatar-preview-img');
  if (prevImg) prevImg.src = url;

  document.querySelectorAll('.preset-avatar-item').forEach(it => it.classList.remove('selected'));
  if (el) el.classList.add('selected');
}

function randomizeAvatars() {
  const randomSeeds = [];
  const styles = ['avataaars', 'avataaars', 'bottts', 'lorelei'];
  for (let i = 0; i < 18; i++) {
    const style = styles[Math.floor(Math.random() * styles.length)];
    const randSeed = 'CSM4_' + Math.random().toString(36).substring(2, 8);
    randomSeeds.push(`https://api.dicebear.com/7.x/${style}/svg?seed=${randSeed}`);
  }
  renderPresetAvatars(randomSeeds);
  showToast('สุ่มอวตารใหม่เรียบร้อยแล้ว', 'info');
}

function handleAvatarFileSelect(e) {
  const file = e.target.files && e.target.files[0];
  if (!file) return;
  if (!file.type.startsWith('image/')) {
    showToast('กรุณาเลือกไฟล์รูปภาพเท่านั้น (JPG, PNG, GIF, WebP)', 'error');
    return;
  }

  const reader = new FileReader();
  reader.onload = function(evt) {
    const img = new Image();
    img.onload = function() {
      // Create canvas and crop to square 256x256
      const canvas = document.createElement('canvas');
      canvas.width = 256;
      canvas.height = 256;
      const ctx = canvas.getContext('2d');
      const minSize = Math.min(img.width, img.height);
      const startX = (img.width - minSize) / 2;
      const startY = (img.height - minSize) / 2;
      ctx.drawImage(img, startX, startY, minSize, minSize, 0, 0, 256, 256);
      const compressedDataUrl = canvas.toDataURL('image/jpeg', 0.85);
      tempSelectedAvatar = compressedDataUrl;
      const prevImg = document.getElementById('avatar-preview-img');
      if (prevImg) prevImg.src = compressedDataUrl;
      showToast('เลือกรูปภาพสำเร็จ! กด "บันทึกรูปโปรไฟล์" เพื่อใช้งาน', 'success');
    };
    img.src = evt.target.result;
  };
  reader.readAsDataURL(file);
}

function previewAvatarFromUrl() {
  const urlInput = document.getElementById('avatar-url-input');
  if (!urlInput) return;
  const val = urlInput.value.trim();
  if (!val) {
    showToast('กรุณากรอก URL ของรูปภาพ', 'error');
    return;
  }
  tempSelectedAvatar = val;
  const prevImg = document.getElementById('avatar-preview-img');
  if (prevImg) prevImg.src = val;
  showToast('แสดงตัวอย่างรูปภาพจาก URL เรียบร้อย', 'info');
}

function resetDefaultAvatar() {
  if (!currentUser) return;
  let defaultUrl = `https://api.dicebear.com/7.x/avataaars/svg?seed=${currentUser.username}`;
  if (currentUser.role === 'teacher') defaultUrl = 'img/teacher_panittha.jpg';
  else if (currentUser.role === 'admin') defaultUrl = 'https://api.dicebear.com/7.x/avataaars/svg?seed=AdminCenter';
  
  tempSelectedAvatar = defaultUrl;
  const prevImg = document.getElementById('avatar-preview-img');
  if (prevImg) prevImg.src = defaultUrl;
  showToast('รีเซ็ตเป็นรูปประจำตัวเริ่มต้นแล้ว กดบันทึกเพื่อยืนยัน', 'info');
}

async function saveUserAvatar() {
  if (!currentUser) {
    showToast('กรุณาเข้าสู่ระบบก่อน', 'error');
    return;
  }
  if (!tempSelectedAvatar) {
    showToast('กรุณาเลือกหรืออัปโหลดรูปภาพก่อนบันทึก', 'error');
    return;
  }

  const saveBtn = document.getElementById('btn-save-avatar');
  if (saveBtn) {
    saveBtn.disabled = true;
    saveBtn.innerHTML = '<i class="fa-solid fa-spinner fa-spin mr-1"></i> กำลังบันทึก...';
  }

  try {
    currentUser.avatar = tempSelectedAvatar;

    // Save avatar preference locally (never persist mutable auth/role objects in localStorage)
    localStorage.setItem('csm4_avatar_' + currentUser.username, tempSelectedAvatar);

    // Update in-memory STUDENT_ACCOUNTS if student
    if (typeof STUDENT_ACCOUNTS !== 'undefined' && STUDENT_ACCOUNTS[currentUser.username]) {
      STUDENT_ACCOUNTS[currentUser.username].avatar = tempSelectedAvatar;
    }

    // Update UI elements immediately
    const userAvatarEl = document.getElementById('user-avatar');
    const dropdownAvatarEl = document.getElementById('dropdown-avatar');
    const bannerAvatarImg = document.getElementById('student-banner-avatar-img');
    const bannerIcon = document.getElementById('student-banner-icon');
    if (userAvatarEl) userAvatarEl.src = tempSelectedAvatar;
    if (dropdownAvatarEl) dropdownAvatarEl.src = tempSelectedAvatar;
    if (bannerAvatarImg) {
      bannerAvatarImg.src = tempSelectedAvatar;
      bannerAvatarImg.style.display = 'block';
      if (bannerIcon) bannerIcon.style.display = 'none';
    }

    // Try backend sync if running with server
    try {
      if (window.location.protocol.startsWith('http')) {
        await apiFetch('/user/avatar', 'POST', {
          avatar: tempSelectedAvatar,
          username: currentUser.username
        });
      }
    } catch (e) {
      console.log('Saved avatar locally (offline mode)');
    }

    closeModal('modal-avatar');
    showToast('เปลี่ยนรูปโปรไฟล์เรียบร้อยแล้ว!', 'success');
  } catch (err) {
    showToast('เกิดข้อผิดพลาดในการบันทึก: ' + err.message, 'error');
  } finally {
    if (saveBtn) {
      saveBtn.disabled = false;
      saveBtn.innerHTML = '<i class="fa-solid fa-floppy-disk mr-1"></i> บันทึกรูปโปรไฟล์';
    }
  }
}


// ============================================================================
// SECURE AUTHENTICATION ENGINE (Supabase Auth + Verified Server Sessions)
// Zero hardcoded student PII, zero client-side password hashes, zero mock tokens
// ============================================================================
const CSM4_AUTH_DOMAIN = 'csm4.wny.ac.th';

// Runtime-only map (populated ONLY when an authenticated teacher/admin loads roster)
const STUDENT_ACCOUNTS = {};

function toAuthEmail(username) {
  const clean = String(username || '').trim().toLowerCase();
  if (!clean) return '';
  return clean.includes('@') ? clean : `${clean}@${CSM4_AUTH_DOMAIN}`;
}

async function signInSupabaseWithCompat(sbClient, email, password) {
  let result = await sbClient.auth.signInWithPassword({ email, password });
  if ((!result || result.error || !result.data || !result.data.session) && password.length < 6) {
    result = await sbClient.auth.signInWithPassword({ email, password: `${password}@csm4` });
  }
  return result;
}

function getAuthBearerToken() {
  return currentToken || SUPABASE_ANON_KEY;
}

// Fetch verified user profile from public.users for an authenticated Supabase Auth user
async function fetchVerifiedSupabaseProfile(sbClient, authUser) {
  if (!sbClient || !authUser) return null;
  // 1. Primary lookup by auth_id (strict RLS)
  const { data: byAuthId } = await sbClient
    .from('users')
    .select('id, username, full_name, real_name, role, student_id, class_room, avatar')
    .eq('auth_id', authUser.id)
    .maybeSingle();

  if (byAuthId) return byAuthId;

  // 2. Fallback lookup by username derived from email (during initial migration)
  const uname = (authUser.email || '').split('@')[0];
  if (uname) {
    const { data: byUname } = await sbClient
      .from('users')
      .select('id, username, full_name, real_name, role, student_id, class_room, avatar')
      .eq('username', uname)
      .maybeSingle();
    if (byUname) return byUname;
  }

  // 3. Fallback to signed JWT app_metadata (never editable by client)
  const meta = authUser.app_metadata || {};
  const umeta = authUser.user_metadata || {};
  const username = meta.username || (authUser.email || '').split('@')[0] || 'user';
  return {
    id: authUser.id,
    username,
    full_name: umeta.full_name || username,
    real_name: umeta.full_name || username,
    role: meta.role || 'student',
    student_id: username,
    class_room: umeta.class_room || 'ม.4',
    avatar: umeta.avatar || ''
  };
}

// Restore and cryptographically verify session on page load (NEVER trust raw localStorage role)
async function restoreVerifiedSession() {
  currentUser = null;
  currentToken = '';

  // 1. Check Supabase Auth session first (verified JWT)
  const sbClient = typeof getBrowserSupabaseClient === 'function' ? getBrowserSupabaseClient() : null;
  if (sbClient && sbClient.auth) {
    try {
      const { data } = await sbClient.auth.getSession();
      if (data && data.session && data.session.user) {
        const profile = await fetchVerifiedSupabaseProfile(sbClient, data.session.user);
        if (profile) {
          currentUser = profile;
          currentToken = data.session.access_token;
          updateAuthUI();
          return true;
        }
      }
    } catch (e) {
      console.warn('Supabase session verify note:', e.message);
    }
  }

  // 2. If running on local Express server, verify stored JWT against /api/auth/me
  if (!isStaticOrServerlessHost()) {
    const savedToken = sessionStorage.getItem('csm4_server_token') || localStorage.getItem('csm4_token');
    if (savedToken && !savedToken.startsWith('mock-token-')) {
      try {
        currentToken = savedToken;
        const me = await apiFetch('/auth/me', 'GET');
        if (me && me.id && me.role) {
          currentUser = me;
          updateAuthUI();
          return true;
        }
      } catch (e) {
        localStorage.removeItem('csm4_token');
        localStorage.removeItem('csm4_user');
        sessionStorage.removeItem('csm4_server_token');
        currentUser = null;
        currentToken = '';
      }
    }
  }

  // Clear any legacy untrusted localStorage session blobs
  localStorage.removeItem('csm4_user');
  localStorage.removeItem('csm4_student_accounts');
  updateAuthUI();
  return false;
}

// Staff-only roster sync (requires authenticated teacher/admin session — never exposed to guests/students)
async function syncStudentsFromGoogleSheetClient(silent = false) {
  if (!currentUser || (currentUser.role !== 'teacher' && currentUser.role !== 'admin')) {
    return { success: false, error: 'staff_only' };
  }

  const syncBtn = document.getElementById('btn-sync-students');
  if (syncBtn && !silent) {
    syncBtn.disabled = true;
    syncBtn.innerHTML = '<i class="fa-solid fa-spinner fa-spin mr-1"></i> กำลังซิงค์รายชื่อ...';
  }

  try {
    let studentsList = [];
    const sbClient = typeof getBrowserSupabaseClient === 'function' ? getBrowserSupabaseClient() : null;

    if (!isStaticOrServerlessHost()) {
      const apiUsers = await apiFetch('/admin/users');
      if (Array.isArray(apiUsers)) {
        studentsList = apiUsers.filter(u => u.role === 'student');
      }
    } else if (sbClient) {
      const { data, error } = await sbClient
        .from('users')
        .select('id, username, full_name, real_name, role, student_id, class_room, avatar')
        .eq('role', 'student')
        .order('class_room', { ascending: true });
      if (error) throw error;
      studentsList = data || [];
    }

    Object.keys(STUDENT_ACCOUNTS).forEach(k => delete STUDENT_ACCOUNTS[k]);
    const classesFound = {};
    studentsList.forEach(s => {
      const cleanId = String(s.username || s.student_id || '').trim();
      if (!cleanId) return;
      STUDENT_ACCOUNTS[cleanId] = s;
      const cls = s.class_room || 'ม.4';
      classesFound[cls] = (classesFound[cls] || 0) + 1;
    });

    updateStudentSyncUI();
    if (!silent) {
      showToast(`โหลดรายชื่อนักเรียนจากฐานข้อมูลสำเร็จ (${studentsList.length} คน)`, 'success');
      if (typeof loadAdminData === 'function') loadAdminData();
    }
    return { success: true, count: studentsList.length, classes: classesFound };
  } catch (err) {
    if (!silent) showToast('ไม่สามารถซิงค์รายชื่อนักเรียนได้: ' + err.message, 'error');
    return { success: false, error: err.message };
  } finally {
    if (syncBtn && !silent) {
      syncBtn.disabled = false;
      syncBtn.innerHTML = '<i class="fa-solid fa-arrows-rotate mr-1"></i> ซิงค์รายชื่อนักเรียนทันที (Sync Now)';
    }
  }
}

function updateStudentSyncUI() {
  const statBadge = document.getElementById('admin-student-sync-stats');
  if (statBadge) {
    const total = Object.keys(STUDENT_ACCOUNTS).length;
    const classes = {};
    Object.values(STUDENT_ACCOUNTS).forEach(s => {
      const c = s.class_room || 'ม.4';
      classes[c] = (classes[c] || 0) + 1;
    });
    const classSummary = Object.entries(classes)
      .map(([c, n]) => `<span style="background: var(--surface-secondary); padding: 2px 8px; border-radius: 6px; font-weight: 600;">${escapeHtml(c)}: <strong>${n}</strong> คน</span>`)
      .join(' ');
    statBadge.innerHTML = `<div style="display: flex; align-items: center; gap: 8px; flex-wrap: wrap; margin-top: 6px;"><span style="font-weight: 700; color: var(--thairath-green);"><i class="fa-solid fa-circle-check mr-1"></i>พบในระบบ ${total} คน</span> ${classSummary}</div>`;
  }
}

// Perform Login (Supabase Auth on static host / Express JWT on local server)
async function handleLogin(username, password) {
  const errMsg = document.getElementById('login-error-msg');
  const errText = document.getElementById('login-error-text');
  const submitBtn = document.getElementById('btn-login-submit');

  try {
    if (errMsg) errMsg.style.display = 'none';
    if (submitBtn) {
      submitBtn.disabled = true;
      submitBtn.innerHTML = '<i class="fa-solid fa-circle-notch fa-spin mr-1"></i> กำลังเข้าสู่ระบบ...';
    }

    const cleanUser = String(username || '').trim();
    const cleanPass = String(password || '').trim();
    if (!cleanUser || !cleanPass) {
      throw new Error('กรุณากรอกชื่อผู้ใช้และรหัสผ่าน');
    }

    let authedUser = null;
    let authedToken = '';

    // 1. Try Supabase Auth first when on static/GitHub Pages host (or as primary auth)
    const sbClient = typeof getBrowserSupabaseClient === 'function' ? getBrowserSupabaseClient() : null;
    if (isStaticOrServerlessHost()) {
      if (!sbClient || !sbClient.auth) {
        throw new Error('ไม่สามารถเชื่อมต่อระบบยืนยันตัวตน Supabase Auth ได้ กรุณาตรวจสอบอินเทอร์เน็ต');
      }
      const { data, error } = await signInSupabaseWithCompat(sbClient, toAuthEmail(cleanUser), cleanPass);
      if (error || !data || !data.session) {
        throw new Error('ชื่อผู้ใช้หรือรหัสผ่านไม่ถูกต้อง');
      }
      authedUser = await fetchVerifiedSupabaseProfile(sbClient, data.session.user);
      authedToken = data.session.access_token;
    } else {
      // 2. Local Express Server mode: verify via server JWT endpoint (or Supabase Auth fallback)
      try {
        const res = await apiFetch('/auth/login', 'POST', { username: cleanUser, password: cleanPass });
        authedUser = res.user;
        authedToken = res.token;
        sessionStorage.setItem('csm4_server_token', authedToken);
        localStorage.setItem('csm4_token', authedToken);
      } catch (serverErr) {
        // If server rejected or offline, try Supabase Auth before failing
        if (sbClient && sbClient.auth) {
          const { data, error } = await signInSupabaseWithCompat(sbClient, toAuthEmail(cleanUser), cleanPass);
          if (!error && data && data.session) {
            authedUser = await fetchVerifiedSupabaseProfile(sbClient, data.session.user);
            authedToken = data.session.access_token;
          } else {
            throw serverErr;
          }
        } else {
          throw serverErr;
        }
      }
    }

    if (!authedUser || !authedToken) {
      throw new Error('ไม่สามารถยืนยันตัวตนได้ กรุณาลองใหม่อีกครั้ง');
    }

    currentUser = authedUser;
    currentToken = authedToken;

    const savedCustomAvatar = localStorage.getItem('csm4_avatar_' + currentUser.username);
    if (savedCustomAvatar) {
      currentUser.avatar = savedCustomAvatar;
    }

    studentQuizAttemptsCache = null;
    updateAuthUI();
    closeModal('modal-login');
    showToast(`เข้าสู่ระบบสำเร็จ ยินดีต้อนรับ ${currentUser.full_name}`, 'success');
    switchTab(activeTab);
  } catch (err) {
    if (errMsg && errText) {
      errText.innerText = err.message || 'ชื่อผู้ใช้หรือรหัสผ่านไม่ถูกต้อง';
      errMsg.style.display = 'flex';
    }
  } finally {
    if (submitBtn) {
      submitBtn.disabled = false;
      submitBtn.innerHTML = '<i class="fa-solid fa-right-to-bracket mr-1"></i> เข้าสู่ระบบ';
    }
  }
}

async function handleLoginSubmit(event) {
  event.preventDefault();
  const username = document.getElementById('login-username').value.trim();
  const password = document.getElementById('login-password').value.trim();
  if (!username || !password) {
    showToast('กรุณากรอกชื่อผู้ใช้และรหัสผ่าน', 'error');
    return;
  }
  await handleLogin(username, password);
}

async function handleLogout() {
  try {
    const sbClient = typeof getBrowserSupabaseClient === 'function' ? getBrowserSupabaseClient() : null;
    if (sbClient && sbClient.auth) {
      await sbClient.auth.signOut();
    }
  } catch (e) {}

  localStorage.removeItem('csm4_token');
  localStorage.removeItem('csm4_user');
  sessionStorage.removeItem('csm4_server_token');
  sessionStorage.removeItem('csm4_explicit_login');
  currentUser = null;
  currentToken = '';
  studentQuizAttemptsCache = null;
  Object.keys(STUDENT_ACCOUNTS).forEach(k => delete STUDENT_ACCOUNTS[k]);
  updateAuthUI();
  showToast('ออกจากระบบเรียบร้อยแล้ว', 'info');
  if (activeTab === 'teacher' || activeTab === 'admin') {
    switchTab('home');
  } else {
    switchTab(activeTab);
  }
}

function quickSwitchRole() {
  openLoginModal();
}

// ==========================================
// SERVER-VERIFIED PASSWORD MANAGEMENT (Supabase Auth)
// ==========================================
function openChangePasswordModal() {
  if (!currentUser) {
    showToast('กรุณาเข้าสู่ระบบก่อนเปลี่ยนรหัสผ่าน', 'error');
    return;
  }
  const form = document.getElementById('form-change-password');
  if (form) form.reset();
  const errMsg = document.getElementById('change-pwd-error-msg');
  if (errMsg) errMsg.style.display = 'none';
  openModal('modal-change-password');
  setTimeout(() => {
    const currInput = document.getElementById('input-curr-pwd');
    if (currInput) currInput.focus();
  }, 100);
}

async function handleChangePasswordSubmit(event) {
  if (event && event.preventDefault) event.preventDefault();
  if (!currentUser) {
    showToast('กรุณาเข้าสู่ระบบก่อนดำเนินการ', 'error');
    return;
  }

  const currInput = document.getElementById('input-curr-pwd');
  const newInput = document.getElementById('input-new-pwd');
  const confirmInput = document.getElementById('input-confirm-pwd');
  const errMsg = document.getElementById('change-pwd-error-msg');
  const errText = document.getElementById('change-pwd-error-text');
  const submitBtn = document.getElementById('btn-submit-change-pwd');

  const currPwd = (currInput ? currInput.value : '').trim();
  const newPwd = (newInput ? newInput.value : '').trim();
  const confirmPwd = (confirmInput ? confirmInput.value : '').trim();

  const showError = (msg) => {
    if (errText) errText.textContent = msg;
    if (errMsg) errMsg.style.display = 'flex';
  };

  if (errMsg) errMsg.style.display = 'none';
  if (!currPwd) { showError('กรุณากรอกรหัสผ่านปัจจุบัน'); return; }
  if (!newPwd || newPwd.length < 6) { showError('รหัสผ่านใหม่ต้องมีความยาวอย่างน้อย 6 ตัวอักษร'); return; }
  if (newPwd !== confirmPwd) { showError('รหัสผ่านใหม่และการยืนยันรหัสผ่านไม่ตรงกัน'); return; }

  try {
    if (submitBtn) {
      submitBtn.disabled = true;
      submitBtn.innerHTML = '<i class="fa-solid fa-circle-notch fa-spin mr-1"></i> กำลังบันทึก...';
    }

    const sbClient = typeof getBrowserSupabaseClient === 'function' ? getBrowserSupabaseClient() : null;
    if (!sbClient || !sbClient.auth) {
      throw new Error('ไม่สามารถเชื่อมต่อ Supabase Auth ได้');
    }

    // Re-authenticate with current password first
    const { error: reauthErr } = await signInSupabaseWithCompat(sbClient, toAuthEmail(currentUser.username), currPwd);
    if (reauthErr) {
      showError('รหัสผ่านปัจจุบันไม่ถูกต้อง');
      return;
    }

    const { error: updErr } = await sbClient.auth.updateUser({ password: newPwd });
    if (updErr) throw updErr;

    closeModal('modal-change-password');
    showToast('เปลี่ยนรหัสผ่านบนระบบสำเร็จเรียบร้อยแล้ว', 'success');
  } catch (err) {
    showError('เกิดข้อผิดพลาดในการเปลี่ยนรหัสผ่าน: ' + (err.message || ''));
  } finally {
    if (submitBtn) {
      submitBtn.disabled = false;
      submitBtn.innerHTML = '<i class="fa-solid fa-floppy-disk mr-1"></i> บันทึกรหัสผ่าน';
    }
  }
}

function handleResetDefaultPassword() {
  showToast('เพื่อความปลอดภัย กรุณารีเซ็ตรหัสผ่านผ่าน Supabase Auth Dashboard หรือติดต่อผู้ดูแลระบบ', 'info');
}
