// --- 10. TEACHER DASHBOARD DATA ---
let currentTeacherSubmissionsFilter = 'all';
let currentTeacherSubmissionsStatus = 'submitted'; // 'submitted' (รอตรวจ) | 'returned' (ส่งกลับแก้ไข) | 'graded' (ตรวจแล้ว)
let currentTeacherSubmissionsCategory = 'theory'; // 'theory' (ทฤษฎี & โครงงาน) | 'practical' (ผังงาน Lab) | 'all' (ทั้งหมด)
let currentTeacherAssignmentFilter = 'all'; // filter by specific assignment ID / Title

function isPracticalSubmission(s) {
  if (!s) return false;
  const aid = String(s.assignment_id || '').toLowerCase().trim();
  const title = String(s.assignment_title || '').toLowerCase();
  const file = String(s.file_url || '').toLowerCase();
  const content = String(s.content || '').toLowerCase();

  if (aid.startsWith('asg-flow-') || aid.startsWith('ws-flow-') || aid === 'asg-1-7' || aid === 'ws-1-7' || aid.includes('flowchart') || aid.includes('flow-')) {
    return true;
  }
  if (title.includes('ปฏิบัติ') || title.includes('flowchart') || title.includes('ผังงาน') || title.includes('flowgorithm') || title.includes('python') || title.includes('โปรแกรม') || title.includes('lab')) {
    return true;
  }
  if (file.includes('.fprg') || content.includes('.fprg') || file.includes('.py') || content.includes('.py')) {
    return true;
  }
  return false;
}

function filterTeacherSubmissions(room) {
  currentTeacherSubmissionsFilter = room;
  renderTeacherPendingSubmissions();
}

function setTeacherSubmissionsStatus(status) {
  currentTeacherSubmissionsStatus = status;
  currentTeacherSubmissionsFilter = 'all';
  currentTeacherAssignmentFilter = 'all';
  renderTeacherPendingSubmissions();
}

function filterTeacherByAssignment(asgVal) {
  currentTeacherAssignmentFilter = asgVal || 'all';
  currentTeacherSubmissionsFilter = 'all';
  renderTeacherPendingSubmissions();
}

function filterTeacherSubmissionsCategory(category) {
  currentTeacherSubmissionsCategory = category || 'all';
  currentTeacherSubmissionsFilter = 'all';
  currentTeacherAssignmentFilter = 'all';
  if (typeof window !== 'undefined') {
    window.currentTeacherSubmissionsCategory = currentTeacherSubmissionsCategory;
  }
  updateTeacherCategoryTabsUI();
  renderTeacherPendingSubmissions();
}

function updateTeacherCategoryTabsUI() {
  const btnTheory = document.getElementById('btn-t-subs-cat-theory');
  const btnPractical = document.getElementById('btn-t-subs-cat-practical');
  const btnAll = document.getElementById('btn-t-subs-cat-all');

  if (btnTheory) {
    if (currentTeacherSubmissionsCategory === 'theory') {
      btnTheory.className = 'teacher-cat-card active-theory';
      btnTheory.style.borderColor = '#107548';
      btnTheory.style.background = '#f0fdf4';
    } else {
      btnTheory.className = 'teacher-cat-card';
      btnTheory.style.borderColor = '#e2e8f0';
      btnTheory.style.background = '#ffffff';
    }
  }

  if (btnPractical) {
    if (currentTeacherSubmissionsCategory === 'practical') {
      btnPractical.className = 'teacher-cat-card active-practical';
      btnPractical.style.borderColor = '#059669';
      btnPractical.style.background = '#ecfdf5';
    } else {
      btnPractical.className = 'teacher-cat-card';
      btnPractical.style.borderColor = '#e2e8f0';
      btnPractical.style.background = '#ffffff';
    }
  }

  if (btnAll) {
    if (currentTeacherSubmissionsCategory === 'all') {
      btnAll.className = 'teacher-cat-card active-all';
      btnAll.style.borderColor = 'var(--thairath-green)';
      btnAll.style.background = '#f0fdf4';
    } else {
      btnAll.className = 'teacher-cat-card';
      btnAll.style.borderColor = '#e2e8f0';
      btnAll.style.background = '#ffffff';
    }
  }

  // Update Category Indicator Icon
  const iconInd = document.getElementById('teacher-category-icon-indicator');
  if (iconInd) {
    if (currentTeacherSubmissionsCategory === 'practical') {
      iconInd.innerHTML = '<i class="fa-solid fa-laptop-code"></i>';
      iconInd.style.background = '#ecfdf5';
      iconInd.style.color = '#059669';
    } else if (currentTeacherSubmissionsCategory === 'theory') {
      iconInd.innerHTML = '<i class="fa-solid fa-file-lines"></i>';
      iconInd.style.background = '#f0fdf4';
      iconInd.style.color = '#107548';
    } else {
      iconInd.innerHTML = '<i class="fa-solid fa-layer-group"></i>';
      iconInd.style.background = '#f8fafc';
      iconInd.style.color = '#64748b';
    }
  }
}

function renderTeacherPendingSubmissions() {
  const container = document.getElementById('teacher-pending-submissions');
  if (!container) return;

  const allItems = Array.isArray(allSubmissionsGlobalCache) ? allSubmissionsGlobalCache : [];

  // 1. Overall counts by status
  const totalSubmitted = allItems.filter(s => s.status === 'submitted' || (!s.status && (s.score === null || s.score === undefined))).length;
  const totalReturned = allItems.filter(s => s.status === 'returned' || s.status === 'revision_requested').length;
  const totalGraded = allItems.filter(s => s.status === 'graded').length;

  // 2. Update status toggle buttons
  const btnSubmitted = document.getElementById('btn-subs-status-submitted');
  const btnReturned = document.getElementById('btn-subs-status-returned');
  const btnGraded = document.getElementById('btn-subs-status-graded');

  if (btnSubmitted) {
    btnSubmitted.className = currentTeacherSubmissionsStatus === 'submitted' ? 'btn-status-toggle active-submitted' : 'btn-status-toggle';
    btnSubmitted.innerHTML = `<i class="fa-solid fa-clock-rotate-left mr-1"></i> รอตรวจ (${totalSubmitted})`;
  }
  if (btnReturned) {
    btnReturned.className = currentTeacherSubmissionsStatus === 'returned' ? 'btn-status-toggle active-returned' : 'btn-status-toggle';
    btnReturned.innerHTML = `<i class="fa-solid fa-rotate-left mr-1"></i> ส่งกลับแก้ไข (${totalReturned})`;
  }
  if (btnGraded) {
    btnGraded.className = currentTeacherSubmissionsStatus === 'graded' ? 'btn-status-toggle active-graded' : 'btn-status-toggle';
    btnGraded.innerHTML = `<i class="fa-solid fa-circle-check mr-1"></i> ตรวจแล้ว (${totalGraded})`;
  }

  // 3. Filter items by active status first
  const statusItems = allItems.filter(s => {
    if (currentTeacherSubmissionsStatus === 'graded') return s.status === 'graded';
    if (currentTeacherSubmissionsStatus === 'returned') return s.status === 'returned' || s.status === 'revision_requested';
    return s.status === 'submitted' || (!s.status && (s.score === null || s.score === undefined));
  });

  // 4. Calculate Category Counts for current status
  const theoryItems = statusItems.filter(s => !isPracticalSubmission(s));
  const practicalItems = statusItems.filter(s => isPracticalSubmission(s));

  const badgeTheory = document.getElementById('badge-cat-theory-count');
  const badgePractical = document.getElementById('badge-cat-practical-count');
  const badgeAll = document.getElementById('badge-cat-all-count');

  if (badgeTheory) {
    badgeTheory.innerText = `${theoryItems.length} รายการ`;
    if (currentTeacherSubmissionsCategory === 'theory') {
      badgeTheory.style.background = '#dcfce7';
      badgeTheory.style.color = '#107548';
      badgeTheory.style.border = '1px solid #bbf7d0';
    } else {
      badgeTheory.style.background = '#f1f5f9';
      badgeTheory.style.color = '#64748b';
      badgeTheory.style.border = 'none';
    }
  }
  if (badgePractical) {
    badgePractical.innerText = `${practicalItems.length} รายการ`;
    if (currentTeacherSubmissionsCategory === 'practical') {
      badgePractical.style.background = '#ccfbf1';
      badgePractical.style.color = '#047857';
      badgePractical.style.border = '1px solid #99f6e4';
    } else {
      badgePractical.style.background = '#f1f5f9';
      badgePractical.style.color = '#64748b';
      badgePractical.style.border = 'none';
    }
  }
  if (badgeAll) {
    badgeAll.innerText = `${statusItems.length} รายการ`;
  }

  updateTeacherCategoryTabsUI();

  // 5. Filter items by category
  let catItems = statusItems;
  if (currentTeacherSubmissionsCategory === 'theory') {
    catItems = theoryItems;
  } else if (currentTeacherSubmissionsCategory === 'practical') {
    catItems = practicalItems;
  }

  // 6. Update Assignment Dropdown Options
  const asgSelect = document.getElementById('teacher-asg-filter');
  if (asgSelect) {
    const asgMap = new Map();
    catItems.forEach(s => {
      const key = s.assignment_id || s.assignment_title || 'other';
      const title = s.assignment_title || s.assignment_id || 'ใบงาน';
      if (!asgMap.has(key)) {
        asgMap.set(key, { key, title, count: 0 });
      }
      asgMap.get(key).count++;
    });

    const currentVal = currentTeacherAssignmentFilter;
    let optionsHtml = `<option value="all">ทุกใบงานในหมวดนี้ (${catItems.length} รายการ)</option>`;
    asgMap.forEach(asg => {
      const isSelected = currentVal === asg.key ? 'selected' : '';
      optionsHtml += `<option value="${escapeHtml(asg.key)}" ${isSelected}>${escapeHtml(asg.title)} (${asg.count} รายการ)</option>`;
    });
    asgSelect.innerHTML = optionsHtml;
  }

  // 7. Filter items by specific assignment
  let asgItems = catItems;
  if (currentTeacherAssignmentFilter && currentTeacherAssignmentFilter !== 'all') {
    asgItems = catItems.filter(s => (s.assignment_id === currentTeacherAssignmentFilter || s.assignment_title === currentTeacherAssignmentFilter));
  }

  // 8. Render classroom filter pills
  const filterContainer = document.getElementById('teacher-submissions-filter-container');
  if (filterContainer) {
    const roomCounts = {};
    asgItems.forEach(s => {
      const r = s.class_room || 'อื่นๆ';
      roomCounts[r] = (roomCounts[r] || 0) + 1;
    });

    const rooms = Object.keys(roomCounts).sort();
    filterContainer.innerHTML = `
      <button type="button" onclick="filterTeacherSubmissions('all')" class="teacher-room-pill ${currentTeacherSubmissionsFilter === 'all' ? 'active' : ''}">
        ทั้งหมด (${asgItems.length})
      </button>
      ${rooms.map(r => `
        <button type="button" onclick="filterTeacherSubmissions('${r}')" class="teacher-room-pill ${currentTeacherSubmissionsFilter === r ? 'active' : ''}">
          ${r} (${roomCounts[r]})
        </button>
      `).join('')}
    `;
  }

  // 9. Filter items by classroom
  const filtered = currentTeacherSubmissionsFilter === 'all'
    ? asgItems
    : asgItems.filter(s => (s.class_room || 'อื่นๆ') === currentTeacherSubmissionsFilter);

  // Update modal navigation cache
  window.__teacherCurrentFilteredSubmissions = filtered;

  // 10. Update Title & Status Badge
  const badge = document.getElementById('teacher-pending-badge');
  const titleEl = document.getElementById('teacher-submissions-title');
  const catLabel = currentTeacherSubmissionsCategory === 'theory' 
    ? 'งานทฤษฎี & โครงงาน' 
    : currentTeacherSubmissionsCategory === 'practical' 
      ? 'งานปฏิบัติการ Flowchart Lab' 
      : 'งานทั้งหมด';

  const statusLabel = currentTeacherSubmissionsStatus === 'graded' 
    ? 'ที่ตรวจแล้ว' 
    : currentTeacherSubmissionsStatus === 'returned' 
      ? 'ที่ส่งกลับให้นักเรียนแก้ไข' 
      : 'ที่รอครูตรวจ';

  if (titleEl) {
    titleEl.innerText = `${catLabel} (${statusLabel})`;
  }

  if (badge) {
    badge.innerText = `${filtered.length} รายการ`;
    if (currentTeacherSubmissionsStatus === 'graded') {
      badge.style.background = 'rgba(16, 185, 129, 0.15)';
      badge.style.color = '#059669';
    } else if (currentTeacherSubmissionsStatus === 'returned') {
      badge.style.background = 'rgba(249, 115, 22, 0.15)';
      badge.style.color = '#ea580c';
    } else {
      badge.style.background = 'rgba(245, 158, 11, 0.15)';
      badge.style.color = '#d97706';
    }
  }

  // 11. Empty state
  if (filtered.length === 0) {
    container.innerHTML = `
      <div style="text-align: center; padding: 48px 20px; background: #f8fafc; border: 1px dashed #cbd5e1; border-radius: 16px;">
        <div style="width: 48px; height: 48px; border-radius: 50%; background: #e2e8f0; display: inline-flex; align-items: center; justify-content: center; font-size: 1.3rem; color: #64748b; margin-bottom: 12px;">
          <i class="fa-solid ${currentTeacherSubmissionsStatus === 'graded' ? 'fa-clipboard-check' : currentTeacherSubmissionsStatus === 'returned' ? 'fa-rotate-left' : 'fa-circle-check'}"></i>
        </div>
        <h4 style="font-family: 'Kanit', sans-serif; font-size: 1rem; font-weight: 700; color: #334155; margin-bottom: 6px;">
          ${currentTeacherSubmissionsStatus === 'graded' ? 'ยังไม่มีรายการที่ตรวจแล้วในตัวกรองนี้' : currentTeacherSubmissionsStatus === 'returned' ? 'ไม่มีงานที่ส่งกลับให้แก้ไขในตัวกรองนี้' : 'ไม่มีงานค้างตรวจในหมวดหมู่นี้'}
        </h4>
        <p style="font-size: 0.8rem; color: #64748b; margin-bottom: 16px;">
          หมวด: <strong>${catLabel}</strong> • สถานะ: <strong>${statusLabel.replace('ที่', '')}</strong> • ห้อง: <strong>${currentTeacherSubmissionsFilter === 'all' ? 'ทุกห้อง' : currentTeacherSubmissionsFilter}</strong>
        </p>
        <button type="button" onclick="filterTeacherSubmissionsCategory('all'); setTeacherSubmissionsStatus('submitted'); filterTeacherSubmissions('all');" class="btn btn-outline" style="font-size: 0.8rem; padding: 6px 16px; border-radius: 999px;">
          <i class="fa-solid fa-arrows-rotate mr-1"></i> รีเซ็ตตัวกรองเป็นงานรอตรวจทั้งหมด
        </button>
      </div>
    `;
    return;
  }

  // 12. Render Cards
  container.innerHTML = filtered.map(sub => {
    const formattedDate = sub.submitted_at 
      ? new Date(sub.submitted_at).toLocaleString('th-TH', { dateStyle: 'short', timeStyle: 'short' })
      : '';

    const isGraded = sub.status === 'graded';
    const isReturned = sub.status === 'returned' || sub.status === 'revision_requested';
    const scoreVal = (sub.score !== undefined && sub.score !== null) ? sub.score : 10;
    const fileInfo = analyzeSubmissionFile(sub.file_url, sub.content);
    const isPractical = isPracticalSubmission(sub);

    let fileBtnHtml = '';
    if (sub.file_url && sub.file_url.startsWith('http')) {
      fileBtnHtml = `
        <a href="${escapeHtml(sub.file_url)}" target="_blank" rel="noopener noreferrer" style="font-size: 0.78rem; font-weight: 700; text-decoration: none; display: inline-flex; align-items: center; gap: 6px; background: #eff6ff; color: #1d4ed8; padding: 6px 12px; border-radius: 8px; border: 1px solid #bfdbfe; transition: all 0.2s;">
          <i class="fa-solid fa-arrow-up-right-from-square"></i> เปิดลิงก์ ${fileInfo.label} ↗
        </a>
      `;
    } else {
      fileBtnHtml = `
        <div style="display: flex; gap: 8px; flex-wrap: wrap; align-items: center;">
          <button type="button" onclick="previewSubmissionWork('${escapeHtml(sub.id)}', '${escapeHtml(sub.student_name)}', '${escapeHtml(sub.assignment_id)}')" style="font-size: 0.78rem; font-weight: 700; background: #ecfdf5; color: #047857; padding: 6px 12px; border-radius: 8px; border: 1px solid #a7f3d0; cursor: pointer; display: inline-flex; align-items: center; gap: 6px; transition: all 0.2s;">
            <i class="fa-solid fa-eye" style="color: #059669;"></i>
            <span>${fileInfo.isMultiple ? `เปิดดูผลงาน (${fileInfo.filesCount} ไฟล์)` : `เปิดดูผลงาน (${fileInfo.ext.toUpperCase()})`}</span>
          </button>
          <button type="button" onclick="downloadSubmissionFileById('${escapeHtml(sub.id)}', '${escapeHtml(sub.student_name)}', '${escapeHtml(sub.class_room)}', '${escapeHtml(sub.assignment_id)}')" style="font-size: 0.76rem; font-weight: 600; background: #f8fafc; color: #475569; padding: 6px 10px; border-radius: 8px; border: 1px solid #cbd5e1; cursor: pointer; display: inline-flex; align-items: center; gap: 5px; transition: all 0.2s;" title="ดาวน์โหลดเก็บลงเครื่อง">
            <i class="fa-solid fa-download" style="color: #64748b;"></i>
            <span>${fileInfo.isMultiple ? 'โหลดทั้งหมด (.zip)' : `โหลด .${fileInfo.ext}`}</span>
          </button>
        </div>
      `;
    }

    let statusBadgeHtml = '';
    if (isGraded) {
      statusBadgeHtml = `<span style="font-family: 'Kanit', sans-serif; font-size: 0.74rem; font-weight: 700; padding: 3px 10px; border-radius: 999px; background: #dcfce7; color: #15803d; border: 1px solid #bbf7d0; display: inline-flex; align-items: center; gap: 4px;"><i class="fa-solid fa-circle-check"></i> ตรวจแล้ว: ${sub.score}/10 คะแนน</span>`;
    } else if (isReturned) {
      statusBadgeHtml = `<span style="font-family: 'Kanit', sans-serif; font-size: 0.74rem; font-weight: 700; padding: 3px 10px; border-radius: 999px; background: #ffedd5; color: #c2410c; border: 1px solid #fed7aa; display: inline-flex; align-items: center; gap: 4px;"><i class="fa-solid fa-rotate-left"></i> ส่งกลับแก้ไข</span>`;
    } else {
      statusBadgeHtml = `<span style="font-family: 'Kanit', sans-serif; font-size: 0.74rem; font-weight: 700; padding: 3px 10px; border-radius: 999px; background: #fef3c7; color: #b45309; border: 1px solid #fde68a; display: inline-flex; align-items: center; gap: 4px;"><i class="fa-solid fa-clock-rotate-left"></i> รอตรวจ</span>`;
    }

    return `
      <div class="teacher-sub-card ${isPractical ? 'is-practical' : 'is-theory'}" style="
        padding: 16px 18px; 
        border-radius: 16px; 
        border: 1px solid #e2e8f0; 
        border-left: 6px solid ${isPractical ? '#059669' : '#107548'}; 
        background: #ffffff; 
        box-shadow: 0 1px 3px rgba(0,0,0,0.04); 
        margin-bottom: 4px;
      ">
        <!-- Top row: Category tag + Classroom + Student name + Date & Status -->
        <div style="display: flex; justify-content: space-between; align-items: center; flex-wrap: wrap; gap: 8px; margin-bottom: 10px;">
          <div style="display: flex; align-items: center; gap: 8px; flex-wrap: wrap;">
            <span style="font-size: 0.72rem; font-weight: 700; padding: 2px 8px; border-radius: 6px; display: inline-flex; align-items: center; gap: 4px; ${isPractical ? 'background: #ecfdf5; color: #047857; border: 1px solid #a7f3d0;' : 'background: #f0fdf4; color: #15803d; border: 1px solid #bbf7d0;'}">
              <i class="fa-solid ${isPractical ? 'fa-laptop-code' : 'fa-file-lines'}"></i>
              ${isPractical ? 'งานปฏิบัติ Flowchart' : 'งานทฤษฎี & โครงงาน'}
            </span>
            ${sub.class_room ? `
              <span style="font-size: 0.74rem; font-weight: 800; background: #eff6ff; color: #1d4ed8; padding: 2px 8px; border-radius: 6px; border: 1px solid #bfdbfe;">
                ${escapeHtml(sub.class_room)}
              </span>
            ` : ''}
            <span style="font-family: 'Kanit', sans-serif; font-weight: 700; font-size: 0.95rem; color: #0f172a;">
              ${escapeHtml(sub.student_name)}
            </span>
          </div>

          <div style="display: flex; align-items: center; gap: 8px;">
            <span style="font-size: 0.75rem; color: #64748b; display: inline-flex; align-items: center; gap: 4px;">
              <i class="fa-regular fa-clock"></i> ${formattedDate}
            </span>
            ${statusBadgeHtml}
          </div>
        </div>

        <!-- Assignment Title -->
        <div style="margin-bottom: 8px;">
          <div style="font-family: 'Kanit', sans-serif; font-size: 0.92rem; font-weight: 700; color: ${isPractical ? '#047857' : '#107548'}; display: flex; align-items: center; gap: 6px;">
            <i class="fa-solid ${isPractical ? 'fa-code-branch' : 'fa-book-open'}"></i>
            <span>${escapeHtml(sub.assignment_title || sub.assignment_id)}</span>
          </div>
        </div>

        <!-- Content details if available -->
        ${sub.content && sub.content !== '(ไม่มีรายละเอียดเพิ่มเติม)' ? `
          <div style="font-size: 0.78rem; color: #334155; background: #f8fafc; border: 1px solid #e2e8f0; border-radius: 10px; padding: 8px 12px; margin-bottom: 10px; line-height: 1.5; white-space: pre-line;">
            ${escapeHtml(sub.content)}
          </div>
        ` : ''}

        <!-- Feedback notes if returned or graded -->
        ${isReturned && sub.feedback ? `
          <div style="font-size: 0.8rem; background: #fff7ed; color: #9a3412; border: 1px solid #fed7aa; border-radius: 10px; padding: 8px 12px; margin-bottom: 10px;">
            <strong><i class="fa-solid fa-triangle-exclamation mr-1 text-orange-600"></i>คำแนะนำให้แก้ไข:</strong> ${escapeHtml(sub.feedback)}
          </div>
        ` : ''}

        ${isGraded && sub.feedback ? `
          <div style="font-size: 0.8rem; background: #f0fdf4; color: #166534; border: 1px solid #bbf7d0; border-radius: 10px; padding: 8px 12px; margin-bottom: 10px;">
            <strong><i class="fa-solid fa-circle-check mr-1 text-emerald-600"></i>ข้อเสนอแนะครู:</strong> ${escapeHtml(sub.feedback)}
          </div>
        ` : ''}

        <!-- Bottom row: File previews & Grade button -->
        <div style="display: flex; justify-content: space-between; align-items: center; flex-wrap: wrap; gap: 10px; padding-top: 10px; border-top: 1px dashed #e2e8f0;">
          <div>${fileBtnHtml}</div>
          <button type="button" onclick="openGradeModal('${escapeHtml(sub.id)}', '${escapeHtml(sub.student_name)}', ${isGraded ? scoreVal : 'null'})" style="
            background: ${isGraded ? '#334155' : isReturned ? '#ea580c' : '#107548'};
            color: #ffffff;
            font-family: 'Kanit', sans-serif;
            font-weight: 600;
            font-size: 0.82rem;
            padding: 7px 16px;
            border-radius: 10px;
            border: none;
            cursor: pointer;
            display: inline-flex;
            align-items: center;
            gap: 6px;
            box-shadow: 0 2px 4px rgba(0,0,0,0.1);
            transition: all 0.2s;
          ">
            <i class="fa-solid ${isGraded ? 'fa-pen-to-square' : isReturned ? 'fa-pen' : 'fa-check-double'}"></i>
            <span>${isGraded ? 'แก้ไขคะแนน' : isReturned ? 'จัดการผล/ส่งใหม่' : 'ตรวจและให้คะแนน'}</span>
          </button>
        </div>
      </div>
    `;
  }).join('');
}

async function loadTeacherData() {
  try {
    const submissions = await fetchAllSubmissions(true);
    renderTeacherPendingSubmissions();

    // Load questions for teacher from Supabase Cloud directly
    let questions = [];
    try {
      const qRes = await fetch(`${SUPABASE_REST_URL}/questions?select=*&order=created_at.desc`, {
        headers: {
          'apikey': SUPABASE_ANON_KEY,
          'Authorization': `Bearer ${typeof getAuthBearerToken === 'function' ? getAuthBearerToken() : SUPABASE_ANON_KEY}`
        }
      });
      if (qRes.ok) questions = await qRes.json();
    } catch (e) {}

    const qContainer = document.getElementById('teacher-questions-list');
    if (qContainer) {
      if (questions.length === 0) {
        qContainer.innerHTML = `<p class="text-xs text-slate-400 py-6 text-center">ไม่มีคำถามจากนักเรียนในขณะนี้</p>`;
      } else {
        qContainer.innerHTML = questions.map(q => `
          <div class="p-4 rounded-2xl border border-slate-200 bg-white space-y-2">
            <div class="flex justify-between items-center">
              <span class="font-bold text-xs text-slate-800">${escapeHtml(q.student_name)}</span>
              <span class="text-[10px] font-bold px-2 py-0.5 rounded ${q.status === 'replied' ? 'bg-emerald-100 text-emerald-800' : 'bg-rose-100 text-rose-800'}">
                ${q.status === 'replied' ? 'ตอบแล้ว' : 'รอคำตอบ'}
              </span>
            </div>
            <p class="font-bold text-xs text-slate-800">${escapeHtml(q.subject)}</p>
            <p class="text-xs text-slate-600 bg-slate-50 p-2 rounded-xl">${escapeHtml(q.question)}</p>
            ${q.reply ? `<p class="text-xs text-emerald-800 bg-emerald-50 p-2 rounded-xl"><strong>คำตอบของครู:</strong> ${escapeHtml(q.reply)}</p>` : `
              <button onclick="replyQuestionPrompt('${q.id}')" class="bg-amber-500 hover:bg-amber-600 text-white font-bold text-xs px-3 py-1.5 rounded-xl transition">
                <i class="fa-solid fa-reply mr-1"></i> ตอบคำถามนี้
              </button>
            `}
          </div>
        `).join('');
      }
    }

  } catch (err) {
    console.error('Teacher load error:', err);
  }

  // Load Quiz Attempts for Teacher Management (Always fetch fresh data)
  loadTeacherQuizAttempts(true);
}

async function replyQuestionPrompt(questionId) {
  const reply = prompt('พิมพ์คำตอบเพื่อส่งให้นักเรียน:');
  if (!reply) return;

  try {
    const res = await fetch(`${SUPABASE_REST_URL}/questions?id=eq.${encodeURIComponent(questionId)}`, {
      method: 'PATCH',
      headers: {
        'apikey': SUPABASE_ANON_KEY,
        'Authorization': `Bearer ${typeof getAuthBearerToken === 'function' ? getAuthBearerToken() : SUPABASE_ANON_KEY}`,
        'Content-Type': 'application/json'
      },
      body: JSON.stringify({
        reply: reply,
        replied_by: (currentUser && currentUser.full_name) || 'ครูปณิฏฐา บุญยงค์',
        status: 'replied',
        updated_at: new Date().toISOString()
      })
    });
    if (!res.ok) throw new Error('เกิดข้อผิดพลาดในการบันทึกคำตอบ');
    showToast('บันทึกคำตอบเข้าระบบสำเร็จ!', 'success');
    loadTeacherData();
  } catch (err) {
    console.error('Reply question error:', err);
    showToast('เกิดข้อผิดพลาด: ' + err.message, 'error');
  }
}


// --- 11. ANALYTICS DATA & CHART ---
let chartInstance = null;

function renderPrePostAnalyticsPanel(classPrePost, myPrePost) {
  const grid = document.getElementById('prepost-metrics-grid');
  const badge = document.getElementById('prepost-gain-badge');
  const rec = document.getElementById('prepost-recommendation');
  if (!grid || !badge || !rec) return;

  const isStaff = currentUser && (currentUser.role === 'teacher' || currentUser.role === 'admin');

  if (!currentUser) {
    badge.textContent = 'เข้าสู่ระบบเพื่อดูพัฒนาการ';
    grid.innerHTML = '';
    rec.textContent = 'เข้าสู่ระบบด้วยบัญชีนักเรียนหรือครู เพื่อดูรายงานเปรียบเทียบผลคะแนนก่อนเรียน (Pre-test) และหลังเรียน (Post-test)';
    return;
  }

  if (isStaff && classPrePost) {
    const pre = Number(classPrePost.pretestAvg) || 0;
    const post = Number(classPrePost.postAvg) || 0;
    const gain = Math.round((post - pre) * 10) / 10;
    const gainSign = gain > 0 ? '+' : '';
    badge.textContent = `พัฒนาการเฉลี่ยทั้งชั้น: ${gainSign}${gain}%`;
    badge.style.background = gain >= 0 ? '#dcfce7' : '#fef2f2';
    badge.style.color = gain >= 0 ? '#15803d' : '#b91c1c';

    grid.innerHTML = `
      <div style="background:#f8fafc;border:1px solid #e2e8f0;border-radius:12px;padding:12px 14px;">
        <div style="font-size:0.74rem;color:#64748b;font-weight:600;">เฉลี่ยก่อนเรียน (Pre-test)</div>
        <div style="font-size:1.35rem;font-weight:800;color:#334155;">${pre}%</div>
        <div style="font-size:0.72rem;color:#64748b;">เข้าสอบ ${classPrePost.pretestCount || 0} คน</div>
      </div>
      <div style="background:#f0fdf4;border:1px solid #bbf7d0;border-radius:12px;padding:12px 14px;">
        <div style="font-size:0.74rem;color:#15803d;font-weight:600;">เฉลี่ยหลังเรียนรวม (Post)</div>
        <div style="font-size:1.35rem;font-weight:800;color:#15803d;">${post}%</div>
        <div style="font-size:0.72rem;color:#166534;">ท้ายหน่วย / กลางภาค / ปลายภาค</div>
      </div>
      <div style="background:#f8fafc;border:1px solid #e2e8f0;border-radius:12px;padding:12px 14px;">
        <div style="font-size:0.74rem;color:#64748b;font-weight:600;">หน่วยที่ 1 / หน่วยที่ 2</div>
        <div style="font-size:1.15rem;font-weight:800;color:#0f172a;">${classPrePost.unit1Avg || 0}% / ${classPrePost.unit2Avg || 0}%</div>
        <div style="font-size:0.72rem;color:#64748b;">กลางภาค ${classPrePost.midtermAvg || 0}% · ปลายภาค ${classPrePost.finalAvg || 0}%</div>
      </div>
    `;
    rec.innerHTML = gain > 0
      ? `<i class="fa-solid fa-circle-check" style="color:#15803d;margin-right:6px;"></i> <strong>สรุปผลภาพรวมชั้นเรียน:</strong> คะแนนเฉลี่ยหลังเรียนสูงกว่าก่อนเรียน <strong>+${gain}%</strong> แสดงถึงพัฒนาการเรียนรู้เชิงบวกของนักเรียน`
      : `<i class="fa-solid fa-circle-info" style="color:#0284c7;margin-right:6px;"></i> <strong>สรุปผลภาพรวมชั้นเรียน:</strong> กำลังสะสมข้อมูลเปรียบเทียบ Pre-test และ Post-test (แนะนำให้นักเรียนทำ Pre-test ก่อนเริ่มหน่วยที่ 1)`;
    return;
  }

  // Student personal view
  const prePct = myPrePost && myPrePost.pretestPct !== null && myPrePost.pretestPct !== undefined ? Number(myPrePost.pretestPct) : null;
  const postPct = myPrePost && myPrePost.postAvgPct !== null && myPrePost.postAvgPct !== undefined ? Number(myPrePost.postAvgPct) : null;
  const gain = (prePct !== null && postPct !== null) ? Math.round((postPct - prePct) * 10) / 10 : null;

  if (gain !== null) {
    const sign = gain > 0 ? '+' : '';
    badge.textContent = `พัฒนาการของคุณ: ${sign}${gain}%`;
    badge.style.background = gain >= 0 ? '#dcfce7' : '#fff7ed';
    badge.style.color = gain >= 0 ? '#15803d' : '#c2410c';
  } else {
    badge.textContent = 'รอข้อมูลเปรียบเทียบ';
  }

  grid.innerHTML = `
    <div style="background:#f8fafc;border:1px solid #e2e8f0;border-radius:12px;padding:12px 14px;">
      <div style="font-size:0.74rem;color:#64748b;font-weight:600;">คะแนนก่อนเรียน (Pre-test)</div>
      <div style="font-size:1.35rem;font-weight:800;color:#334155;">${prePct !== null ? prePct + '%' : 'ยังไม่สอบ'}</div>
    </div>
    <div style="background:#f0fdf4;border:1px solid #bbf7d0;border-radius:12px;padding:12px 14px;">
      <div style="font-size:0.74rem;color:#15803d;font-weight:600;">คะแนนเฉลี่ยหลังเรียน</div>
      <div style="font-size:1.35rem;font-weight:800;color:#15803d;">${postPct !== null ? postPct + '%' : 'ยังไม่สอบ'}</div>
    </div>
    <div style="background:#f8fafc;border:1px solid #e2e8f0;border-radius:12px;padding:12px 14px;">
      <div style="font-size:0.74rem;color:#64748b;font-weight:600;">ทำแบบทดสอบแล้ว</div>
      <div style="font-size:1.35rem;font-weight:800;color:#0f172a;">${(myPrePost && myPrePost.attemptsCount) || 0} <span style="font-size:0.8rem;font-weight:500;color:#64748b;">ชุด</span></div>
    </div>
  `;

  if (prePct === null) {
    rec.innerHTML = `<i class="fa-solid fa-lightbulb" style="color:#d97706;margin-right:6px;"></i> แนะนำให้เข้าทำ <strong>แบบทดสอบก่อนเรียน (Pre-test)</strong> ในแท็บ "แบบทดสอบ" เพื่อให้ระบบวัดพัฒนาการก่อนและหลังเรียนของคุณได้แม่นยำ`;
  } else if (postPct === null) {
    rec.innerHTML = `<i class="fa-solid fa-book-open" style="color:#15803d;margin-right:6px;"></i> คุณทำ Pre-test ได้ <strong>${prePct}%</strong> แล้ว ลองศึกษาบทเรียนหน่วยที่ 1–2 และทำแบบทดสอบท้ายหน่วยเพื่อดูพัฒนาการที่เพิ่มขึ้น`;
  } else if (gain >= 0) {
    rec.innerHTML = `<i class="fa-solid fa-award" style="color:#15803d;margin-right:6px;"></i> ยอดเยี่ยม! คะแนนเฉลี่ยหลังเรียนของคุณเพิ่มขึ้น <strong>+${gain}%</strong> จากก่อนเรียน (${prePct}% → ${postPct}%)`;
  } else {
    rec.innerHTML = `<i class="fa-solid fa-rotate" style="color:#c2410c;margin-right:6px;"></i> คะแนนเฉลี่ยหลังเรียน (${postPct}%) ยังต่ำกว่าก่อนเรียน (${prePct}%) แนะนำให้ทบทวนหัวข้อ 1.1–1.2 และลองทำเช็กความเข้าใจท้ายหัวข้อในบทเรียนอีกครั้ง`;
  }
}

async function loadAnalyticsData() {
  try {
    let data = null;

    // 1. Try Express API when on local server
    if (!isStaticOrServerlessHost()) {
      try {
        data = await apiFetch('/analytics');
      } catch (e) {}
    }

    // 2. Try Supabase secure RPC (get_class_analytics) on static/GitHub Pages host
    if (!data) {
      const sbClient = typeof getBrowserSupabaseClient === 'function' ? getBrowserSupabaseClient() : null;
      if (sbClient && typeof sbClient.rpc === 'function' && currentUser) {
        const { data: rpcData, error: rpcErr } = await sbClient.rpc('get_class_analytics');
        if (!rpcErr && rpcData) {
          data = rpcData;
        }
      }
    }

    // Compute Pre/Post fallback from user's own quiz attempts if backend didn't attach myPrePost
    let classPrePost = data && data.classPrePost ? data.classPrePost : null;
    let myPrePost = data && data.myPrePost ? data.myPrePost : null;
    if (!myPrePost && currentUser && typeof fetchStudentQuizAttempts === 'function') {
      try {
        const attempts = await fetchStudentQuizAttempts(false);
        if (Array.isArray(attempts)) {
          const pre = attempts.find(a => a.quiz_id === 'quiz-pretest');
          const posts = attempts.filter(a => a.quiz_id !== 'quiz-pretest');
          const postAvg = posts.length > 0
            ? Math.round((posts.reduce((acc, a) => acc + (Number(a.percentage) || 0), 0) / posts.length) * 10) / 10
            : null;
          myPrePost = {
            pretestPct: pre ? Number(pre.percentage) : null,
            postAvgPct: postAvg,
            attemptsCount: attempts.length
          };
        }
      } catch (e) {}
    }

    renderPrePostAnalyticsPanel(classPrePost, myPrePost);

    if (!data || !Array.isArray(data.leaderboard)) return;

    const lbContainer = document.getElementById('leaderboard-list');
    lbContainer.innerHTML = data.leaderboard.map((item, idx) => `
      <div class="flex items-center justify-between p-3 rounded-2xl border border-slate-200 bg-white">
        <div class="flex items-center space-x-3">
          <span class="w-7 h-7 rounded-full ${idx === 0 ? 'bg-amber-400 text-white font-black shadow-md' : 'bg-slate-100 text-slate-700 font-bold'} flex items-center justify-center text-xs">
            ${idx + 1}
          </span>
          <span class="font-bold text-slate-800 text-xs">${escapeHtml(item.name)}</span>
        </div>
        <span class="font-extrabold text-blue-600 text-xs">${item.totalScore} คะแนน</span>
      </div>
    `).join('');

    const ctx = document.getElementById('analyticsChart').getContext('2d');
    if (chartInstance) chartInstance.destroy();

    const isNarrowScreen = window.innerWidth < 640;
    const chartItems = data.leaderboard.slice(0, isNarrowScreen ? 10 : 15);
    const fullNames = chartItems.map(i => i.name || '');
    const shortLabels = fullNames.map(name => {
      const cleaned = name.replace(/^(?:นางสาว|นาย|เด็กหญิง|เด็กชาย)\s*/, '').replace(/\s*\([^)]*\)\s*$/, '').trim();
      const firstPart = cleaned.split(/\s+/)[0] || cleaned;
      return firstPart.length > 12 ? firstPart.slice(0, 11) + '…' : firstPart;
    });

    chartInstance = new Chart(ctx, {
      type: 'bar',
      data: {
        labels: isNarrowScreen ? shortLabels : fullNames,
        datasets: [{
          label: 'คะแนนสะสมรวม',
          data: chartItems.map(i => i.totalScore),
          backgroundColor: '#107548',
          borderRadius: 8
        }]
      },
      options: {
        indexAxis: isNarrowScreen ? 'y' : 'x',
        responsive: true,
        maintainAspectRatio: false,
        plugins: {
          legend: { display: false },
          tooltip: {
            callbacks: {
              title: (items) => {
                const idx = items && items[0] ? items[0].dataIndex : 0;
                return fullNames[idx] || '';
              }
            }
          }
        },
        scales: {
          x: { beginAtZero: true, ticks: { color: '#334155', font: { size: isNarrowScreen ? 10 : 12 } }, grid: { color: '#e2e8f0' } },
          y: { beginAtZero: true, ticks: { color: '#334155', font: { size: isNarrowScreen ? 11 : 12 }, autoSkip: false }, grid: { color: '#e2e8f0' } }
        }
      }
    });

  } catch (err) {
    console.error('Analytics load error:', err);
  }
}


// --- 12. ADMIN DATA ---
async function loadAdminData() {
  if (!currentUser || (currentUser.role !== 'admin' && currentUser.role !== 'teacher')) {
    showToast('สำหรับครูผู้สอนและผู้ดูแลระบบเท่านั้น', 'error');
    return;
  }

  updateStudentSyncUI();

  try {
    let users = [];
    if (isStaticOrServerlessHost()) {
      const staff = [
        { id: 'u-teacher', username: 'teacher', full_name: 'ครูปณิฏฐา บุญยงค์ (ผู้สอน ม.4)', role: 'teacher', avatar: 'img/teacher_panittha.jpg' },
        { id: 'u-admin', username: 'admin', full_name: 'ผู้ดูแลระบบ (Admin CS-M4)', role: 'admin', avatar: 'https://api.dicebear.com/7.x/bottts/svg?seed=admin' }
      ];
      users = [...staff, ...Object.values(STUDENT_ACCOUNTS)];
    } else {
      users = await apiFetch('/admin/users');
    }
    const tableBody = document.getElementById('admin-users-table');

    tableBody.innerHTML = users.map(u => `
      <tr class="border-b border-slate-100 hover:bg-slate-50">
        <td class="p-3"><img src="${u.avatar}" class="w-8 h-8 rounded-full bg-slate-100 border"></td>
        <td class="p-3 font-bold text-slate-800">${u.username}</td>
        <td class="p-3">${u.full_name}</td>
        <td class="p-3">
          <span class="${u.role === 'admin' ? 'badge-admin' : u.role === 'teacher' ? 'badge-teacher' : 'badge-student'} px-2.5 py-0.5 rounded-md font-bold text-[10px]">
            ${u.role}
          </span>
        </td>
        <td class="p-3 text-right">
          <button onclick="changeRolePrompt('${u.id}', '${u.username}')" class="text-blue-600 hover:underline font-bold">
            เปลี่ยนสิทธิ์
          </button>
        </td>
      </tr>
    `).join('');

    const syncLogs = await apiFetch('/admin/sync-logs');
    const logsContainer = document.getElementById('admin-sync-logs');

    logsContainer.innerHTML = syncLogs.slice(-10).reverse().map(log => `
      <div class="p-2.5 bg-slate-900 text-emerald-400 rounded-xl text-[11px] flex justify-between items-center">
        <span>[${escapeHtml(log.formatted_time)}] Action: ${escapeHtml(log.action)} - User: ${escapeHtml(log.payload ? log.payload.user : '-')}</span>
        <span class="text-xs font-bold ${log.status === 'SUCCESS' ? 'text-emerald-400' : 'text-rose-400'}">${escapeHtml(log.status)}</span>
      </div>
    `).join('');

    // Load Sync Queue Status
    try {
      const qStats = await apiFetch('/admin/sync-status');
      const statSuccess = document.getElementById('sync-stat-success');
      const statPending = document.getElementById('sync-stat-pending');
      const statLast = document.getElementById('sync-stat-last-time');
      if (statSuccess) statSuccess.innerText = `${qStats.successLogsCount} / ${qStats.totalLogsCount} ครั้ง`;
      if (statPending) statPending.innerText = `${qStats.pendingQueueCount} รายการ`;
      if (statLast) statLast.innerText = qStats.lastSyncTime || 'ยังไม่มีประวัติ';
    } catch (e) {
      console.warn('Sync status load warning:', e);
    }

  } catch (err) {
    console.error('Admin load error:', err);
  }
}

async function doRetryPendingSync() {
  const btn = document.getElementById('btn-sync-retry');
  try {
    if (btn) {
      btn.disabled = true;
      btn.innerHTML = '<i class="fa-solid fa-arrows-rotate fa-spin mr-1"></i> กำลังซิงค์...';
    }
    const res = await apiFetch('/admin/sync-retry', 'POST');
    showToast(res.message || 'ซิงค์ข้อมูลเรียบร้อย', 'success');
    loadAdminData();
  } catch (err) {
    showToast(err.message || 'ซิงค์ข้อมูลล้มเหลว', 'error');
  } finally {
    if (btn) {
      btn.disabled = false;
      btn.innerHTML = '<i class="fa-solid fa-arrows-rotate mr-1"></i> ซิงค์คิวที่ค้างทันที (Sync Now)';
    }
  }
}

async function changeRolePrompt(userId, username) {
  const newRole = prompt(`กรอกสิทธิ์ใหม่สำหรับ ${username} (student / teacher / admin):`);
  if (!newRole || !['student', 'teacher', 'admin'].includes(newRole)) return;

  try {
    await apiFetch('/admin/users/role', 'POST', { user_id: userId, role: newRole });
    showToast(`อัปเดตสิทธิ์ของ ${username} เป็น ${newRole} สำเร็จ`, 'success');
    loadAdminData();
  } catch (err) {
    console.error('Change role error:', err);
  }
}

async function testSyncTrigger() {
  try {
    await apiFetch('/sync/test', 'POST');
    showToast('ทดสอบเชื่อมต่อ Supabase สำเร็จ!', 'success');
    loadAdminData();
  } catch (err) {
    console.error('Test sync error:', err);
  }
}

function openAddUserModal() {
  const username = prompt('กรอกชื่อผู้ใช้ (Username):');
  if (!username) return;
  const fullName = prompt('กรอกชื่อ-นามสกุล:');
  if (!fullName) return;
  const role = prompt('กำหนดสิทธิ์ (student / teacher / admin):', 'student');
  
  apiFetch('/admin/users', 'POST', { username, password: 'password123', full_name: fullName, role })
    .then(() => {
      showToast(`สร้างผู้ใช้ ${username} สำเร็จ! รหัสผ่านเริ่มต้นคือ password123`, 'success');
      loadAdminData();
    });
}


// --- 13. CONTACT & Q&A DATA ---
async function loadContactData() {
  try {
    let questions = [];

    // 1. Fetch directly from Supabase Cloud REST
    try {
      const qRes = await fetch(`${SUPABASE_REST_URL}/questions?select=*&order=created_at.desc`, {
        headers: {
          'apikey': SUPABASE_ANON_KEY,
          'Authorization': `Bearer ${typeof getAuthBearerToken === 'function' ? getAuthBearerToken() : SUPABASE_ANON_KEY}`
        }
      });
      if (qRes.ok) {
        questions = await qRes.json();
      }
    } catch (sbErr) {
      console.warn('Supabase questions fetch error:', sbErr);
    }

    // 2. Fallback to API if not static
    if ((!questions || questions.length === 0) && !isStaticOrServerlessHost()) {
      try {
        questions = await apiFetch('/questions');
      } catch (e) {}
    }

    const container = document.getElementById('contact-public-questions');
    if (!container) return;

    if (!questions || questions.length === 0) {
      container.innerHTML = `<p class="text-xs text-slate-400 py-6 text-center"><i class="fa-solid fa-comments text-slate-300 text-lg block mb-1"></i>ยังไม่มีคำถามจากนักเรียนในขณะนี้</p>`;
      return;
    }

    container.innerHTML = questions.map(q => `
      <div class="p-4 rounded-2xl border border-slate-200 bg-white space-y-2 shadow-sm">
        <div class="flex justify-between items-center text-xs">
          <span class="font-bold text-slate-800">${escapeHtml(q.student_name || 'นักเรียน')}</span>
          <span class="text-slate-400">${q.created_at ? new Date(q.created_at).toLocaleDateString('th-TH') : ''}</span>
        </div>
        <p class="font-bold text-xs text-emerald-700">${escapeHtml(q.subject)}</p>
        <p class="text-xs text-slate-600 bg-slate-50 p-2.5 rounded-xl border border-slate-100">${escapeHtml(q.question)}</p>
        ${q.reply ? `
          <div class="text-xs bg-emerald-50 text-emerald-900 p-2.5 rounded-xl border border-emerald-200">
            <strong>คำตอบจากครู:</strong> ${escapeHtml(q.reply)}
          </div>
        ` : `<p class="text-[11px] text-amber-600 font-semibold italic">รอครูผู้สอนตอบกลับ...</p>`}
      </div>
    `).join('');

  } catch (err) {
    console.error('Contact load error:', err);
  }
}

async function submitStudentQuestion() {
  const subject = document.getElementById('contact-subject-input').value.trim();
  const question = document.getElementById('contact-question-input').value.trim();

  if (!subject || !question) {
    showToast('กรุณากรอกหัวข้อและรายละเอียดคำถาม', 'error');
    return;
  }

  const studentName = (currentUser && currentUser.full_name) || 'นักเรียน (ไม่ระบุชื่อ)';
  const studentId = (currentUser && (currentUser.student_id || currentUser.id || currentUser.username)) || 'guest';

  const newQ = {
    id: 'q-' + Date.now(),
    student_id: String(studentId),
    student_name: studentName,
    subject: subject,
    question: question,
    reply: null,
    replied_by: null,
    created_at: new Date().toISOString(),
    status: 'pending'
  };

  try {
    // 1. Direct insert to Supabase Cloud REST
    let savedToSupabase = false;
    try {
      const sbRes = await fetch(`${SUPABASE_REST_URL}/questions`, {
        method: 'POST',
        headers: {
          'apikey': SUPABASE_ANON_KEY,
          'Authorization': `Bearer ${typeof getAuthBearerToken === 'function' ? getAuthBearerToken() : SUPABASE_ANON_KEY}`,
          'Content-Type': 'application/json',
          'Prefer': 'return=minimal'
        },
        body: JSON.stringify(newQ)
      });
      if (sbRes.ok) savedToSupabase = true;
    } catch (sbErr) {
      console.warn('Supabase question post error:', sbErr);
    }

    // 2. Also try API if running on server host
    if (!isStaticOrServerlessHost()) {
      try {
        await apiFetch('/questions', 'POST', { subject, question });
      } catch (e) {}
    }

    document.getElementById('contact-subject-input').value = '';
    document.getElementById('contact-question-input').value = '';
    showToast('ส่งคำถามถึงคุณครูเรียบร้อยแล้ว!', 'success');
    loadContactData();
  } catch (err) {
    console.error('Submit question error:', err);
    showToast('เกิดข้อผิดพลาดในการส่งคำถาม: ' + err.message, 'error');
  }
}



// --- ANNOUNCEMENT MODAL ---
function openAnnouncementModal() {
  openModal('modal-add-announcement');
}

async function doCreateAnnouncement() {
  const title = document.getElementById('anc-title-input').value.trim();
  const content = document.getElementById('anc-content-input').value.trim();

  if (!title || !content) {
    showToast('กรุณากรอกหัวข้อและเนื้อหาประกาศ', 'error');
    return;
  }

  const authorName = (currentUser && currentUser.full_name) || 'ครูปณิฏฐา บุญยงค์';
  const newAnc = {
    id: 'anc-' + Date.now(),
    title: title,
    content: content,
    author: authorName,
    date: new Date().toISOString().split('T')[0],
    created_at: new Date().toISOString()
  };

  try {
    // 1. Save directly to Supabase Cloud REST
    try {
      await fetch(`${SUPABASE_REST_URL}/announcements`, {
        method: 'POST',
        headers: {
          'apikey': SUPABASE_ANON_KEY,
          'Authorization': `Bearer ${typeof getAuthBearerToken === 'function' ? getAuthBearerToken() : SUPABASE_ANON_KEY}`,
          'Content-Type': 'application/json',
          'Prefer': 'return=minimal'
        },
        body: JSON.stringify(newAnc)
      });
    } catch (e) {
      console.warn('Supabase announcement save error:', e);
    }

    // Immediately update in-memory cache and re-render UI
    if (typeof latestAnnouncementsCache !== 'undefined' && Array.isArray(latestAnnouncementsCache)) {
      latestAnnouncementsCache.unshift(newAnc);
      if (typeof renderAnnouncementsUI === 'function') {
        renderAnnouncementsUI(latestAnnouncementsCache);
      }
    }

    // 2. Try server API if not static
    if (!isStaticOrServerlessHost()) {
      try {
        await apiFetch('/announcements', 'POST', { title, content });
      } catch (e) {}
    }

    closeModal('modal-add-announcement');
    document.getElementById('anc-title-input').value = '';
    document.getElementById('anc-content-input').value = '';
    showToast('สร้างประกาศเรียบร้อยและบันทึกลง Supabase สำเร็จ!', 'success');
    if (typeof loadHomeData === 'function') loadHomeData();
  } catch (err) {
    console.error('Announcement create error:', err);
    showToast('เกิดข้อผิดพลาดในการสร้างประกาศ: ' + err.message, 'error');
  }
}






// ====================================================================
// SUPABASE CLIENT-SIDE ADMIN FUNCTIONS
// ====================================================================

async function checkSupabaseStatusUI() {
  const badge = document.getElementById('supabase-connection-badge');
  const msgBox = document.getElementById('supabase-status-msg');
  if (!badge) return;

  badge.innerHTML = '<i class="fa-solid fa-circle-notch fa-spin"></i> กำลังตรวจสอบการเชื่อมต่อ...';
  badge.style.color = '#d97706';

  try {
    if (isStaticOrServerlessHost()) {
      badge.innerHTML = '<i class="fa-solid fa-circle-exclamation text-amber-500"></i> เปิดไฟล์แบบ file:// (รันผ่าน http://localhost:3000 เพื่อเชื่อมต่อ)';
      badge.style.color = '#d97706';
      if (msgBox) msgBox.innerHTML = '<i class="fa-solid fa-circle-info mr-1"></i> กรุณารันคำสั่ง <code>npm start</code> เพื่อเปิดระบบเชื่อมต่อ Supabase';
      return;
    }

    const res = await apiFetch('/supabase/status');
    if (res.connected) {
      badge.innerHTML = '<i class="fa-solid fa-circle-check text-emerald-500"></i> เชื่อมต่อ Supabase สำเร็จ';
      badge.style.color = '#059669';
      if (msgBox) {
        msgBox.innerHTML = `<div style="display: flex; gap: 14px; flex-wrap: wrap;">
          <span><strong>Project URL:</strong> ${escapeHtml(res.url || '-')}</span>
          <span><strong>Users ในฐานข้อมูล:</strong> ${res.usersCount || 0} คน</span>
          <span><strong>Latency:</strong> ${res.latencyMs || 0} ms</span>
        </div>`;
      }
    } else {
      badge.innerHTML = '<i class="fa-solid fa-triangle-exclamation text-amber-500"></i> ยังไม่ได้เชื่อมต่อ Supabase';
      badge.style.color = '#d97706';
      if (msgBox) {
        msgBox.innerHTML = `<div style="color: #b45309;">
          <i class="fa-solid fa-circle-exclamation mr-1"></i> ${escapeHtml(res.message || 'กรุณากำหนดค่า SUPABASE_URL และ SUPABASE_KEY ในไฟล์ .env')}
        </div>`;
      }
    }
  } catch (err) {
    badge.innerHTML = '<i class="fa-solid fa-circle-xmark text-rose-500"></i> ข้อผิดพลาดการเชื่อมต่อ';
    badge.style.color = '#e11d48';
    if (msgBox) msgBox.innerHTML = `<span style="color: #e11d48;">${escapeHtml(err.message)}</span>`;
  }
}

async function syncStudentsFromSupabaseUI() {
  showToast('กำลังดึงข้อมูลนักเรียนจาก Supabase...', 'info');
  try {
    const res = await apiFetch('/supabase/sync-students', { method: 'POST' });
    if (res.success) {
      showToast(`ซิงค์นักเรียนจาก Supabase สำเร็จ! (พบ ${res.totalRemoteStudents || 0} คน)`, 'success');
      loadAdminData();
    } else {
      showToast(`เกิดข้อผิดพลาด: ${res.error || res.reason || 'ไม่สามารถซิงค์ได้'}`, 'error');
    }
  } catch (err) {
    showToast(`ซิงค์ล้มเหลว: ${err.message}`, 'error');
  }
}

async function migrateAllToSupabaseUI() {
  if (!confirm('ยืนยันการย้ายข้อมูลทั้งหมดจาก db.json ไปยัง Supabase?\n(หากข้อมูลมีอยู่แล้ว ระบบจะทำการอัปเดตข้อมูลให้ทันสมัย)')) {
    return;
  }

  showToast('กำลังส่งออกข้อมูลขึ้น Supabase Cloud...', 'info');
  try {
    const res = await apiFetch('/supabase/migrate', { method: 'POST' });
    if (res.success) {
      showToast('ย้ายข้อมูลขึ้น Supabase สำเร็จเรียบร้อย!', 'success');
      checkSupabaseStatusUI();
    } else {
      showToast(`ย้ายข้อมูลล้มเหลว: ${res.error}`, 'error');
    }
  } catch (err) {
    showToast(`ย้ายข้อมูลล้มเหลว: ${err.message}`, 'error');
  }
}





// --- TEACHER SUBMISSION VIEWER NAVIGATION & IN-MODAL GRADING SUITE ---
function navigateViewerSubmission(delta) {
  if (!Array.isArray(window.currentViewerSubmissionList) || window.currentViewerSubmissionList.length === 0) return;
  const newIdx = (window.currentViewerSubIndex || 0) + delta;
  if (newIdx >= 0 && newIdx < window.currentViewerSubmissionList.length) {
    const nextSub = window.currentViewerSubmissionList[newIdx];
    window.currentViewerSubIndex = newIdx;
    previewSubmissionWork(nextSub.id, nextSub.student_name, nextSub.assignment_id);
  }
}

function setViewerQuickScore(score) {
  const scoreInput = document.getElementById('viewer-inline-score-input');
  if (scoreInput) scoreInput.value = score;
  document.querySelectorAll('.quick-score-btn').forEach(btn => {
    if (Number(btn.dataset.score) === score) {
      btn.style.background = 'rgba(16, 185, 129, 0.25)';
      btn.style.borderColor = '#10b981';
      btn.style.color = '#34d399';
    } else {
      btn.style.background = 'rgba(255, 255, 255, 0.06)';
      btn.style.borderColor = 'rgba(255, 255, 255, 0.15)';
      btn.style.color = '#cbd5e1';
    }
  });
}

function setViewerQuickFeedback(text) {
  const fbInput = document.getElementById('viewer-inline-feedback-input');
  if (fbInput) {
    fbInput.value = text;
    fbInput.focus();
  }
}

async function doViewerSaveGrade(andNext = false) {
  const subId = document.getElementById('viewer-sub-id').value;
  const scoreRaw = document.getElementById('viewer-inline-score-input').value.trim();
  const feedback = document.getElementById('viewer-inline-feedback-input').value.trim();

  if (!subId) return;
  if (scoreRaw === '' || isNaN(scoreRaw) || Number(scoreRaw) < 0 || Number(scoreRaw) > 20) {
    showToast('กรุณากรอกคะแนนประเมินที่ถูกต้อง (0 - 20 คะแนน)', 'error');
    return;
  }
  const score = Number(scoreRaw);

  try {
    showToast('กำลังบันทึกคะแนน...', 'info');

    // 1. Direct update to Supabase Cloud
    await fetch(`${SUPABASE_REST_URL}/submissions?id=eq.${encodeURIComponent(subId)}`, {
      method: 'PATCH',
      headers: {
        'apikey': SUPABASE_ANON_KEY,
        'Authorization': `Bearer ${typeof getAuthBearerToken === 'function' ? getAuthBearerToken() : SUPABASE_ANON_KEY}`,
        'Content-Type': 'application/json'
      },
      body: JSON.stringify({
        score: score,
        feedback: feedback || 'ตรวจเรียบร้อยแล้ว',
        status: 'graded',
        graded_at: new Date().toISOString()
      })
    }).catch(e => console.warn('Supabase PATCH error:', e));

    // 2. Server API fallback if not static
    if (!isStaticOrServerlessHost()) {
      try {
        await apiFetch('/submissions/grade', 'POST', { submission_id: subId, score, feedback });
      } catch (e) {}
    }

    // 3. Update global in-memory cache
    if (Array.isArray(allSubmissionsGlobalCache)) {
      const target = allSubmissionsGlobalCache.find(s => s.id === subId);
      if (target) {
        target.score = score;
        target.feedback = feedback || 'ตรวจเรียบร้อยแล้ว';
        target.status = 'graded';
        target.graded_at = new Date().toISOString();
      }
    }

    // 4. Update localStorage
    try {
      let localSubs = JSON.parse(localStorage.getItem('csm4_submissions') || '[]');
      const s = localSubs.find(item => item.id === subId);
      if (s) {
        s.score = score;
        s.feedback = feedback || 'ตรวจเรียบร้อยแล้ว';
        s.status = 'graded';
        s.graded_at = new Date().toISOString();
        localStorage.setItem('csm4_submissions', JSON.stringify(localSubs));
      }
    } catch (e) {}

    showToast(`บันทึกคะแนน ${score} คะแนนเรียบร้อย!`, 'success');

    // Refresh background tables
    if (typeof renderTeacherPendingSubmissions === 'function') renderTeacherPendingSubmissions();
    if (typeof loadAssignmentsData === 'function') loadAssignmentsData();

    // 5. Navigate to Next student if requested!
    if (andNext) {
      const nextIdx = (window.currentViewerSubIndex || 0) + 1;
      if (Array.isArray(window.currentViewerSubmissionList) && nextIdx < window.currentViewerSubmissionList.length) {
        navigateViewerSubmission(1);
      } else {
        showToast('🎉 ตรวจครบทุกผลงานในรายการแล้ว!', 'success');
        closeModal('modal-view-submission-work');
      }
    }
  } catch (err) {
    console.error('Viewer grade error:', err);
    showToast('เกิดข้อผิดพลาดในการบันทึกคะแนน', 'error');
  }
}

async function doViewerReturnRevision() {
  const subId = document.getElementById('viewer-sub-id').value;
  let feedback = document.getElementById('viewer-inline-feedback-input').value.trim();

  if (!subId) return;
  if (!feedback) {
    const promptFeedback = prompt('กรุณาระบุสิ่งที่นักเรียนต้องแก้ไข หรือเหตุผลที่ให้ส่งใหม่:\n(เช่น "แนบไฟล์ผิด กรุณาแนบไฟล์ผังงานที่สมบูรณ์"):');
    if (!promptFeedback || !promptFeedback.trim()) {
      showToast('กรุณาระบุข้อเสนอแนะเพื่อให้เด็กทราบจุดแก้ไข', 'error');
      return;
    }
    feedback = promptFeedback.trim();
    document.getElementById('viewer-inline-feedback-input').value = feedback;
  }

  try {
    showToast('กำลังส่งกลับให้นักเรียนแก้ไข...', 'info');

    await fetch(`${SUPABASE_REST_URL}/submissions?id=eq.${encodeURIComponent(subId)}`, {
      method: 'PATCH',
      headers: {
        'apikey': SUPABASE_ANON_KEY,
        'Authorization': `Bearer ${typeof getAuthBearerToken === 'function' ? getAuthBearerToken() : SUPABASE_ANON_KEY}`,
        'Content-Type': 'application/json'
      },
      body: JSON.stringify({
        score: null,
        feedback: feedback,
        status: 'revision_requested',
        graded_at: new Date().toISOString()
      })
    }).catch(e => console.warn('Supabase revision PATCH error:', e));

    if (Array.isArray(allSubmissionsGlobalCache)) {
      const target = allSubmissionsGlobalCache.find(s => s.id === subId);
      if (target) {
        target.score = null;
        target.feedback = feedback;
        target.status = 'revision_requested';
        target.graded_at = new Date().toISOString();
      }
    }

    showToast('ส่งกลับให้นักเรียนแก้ไขเรียบร้อย!', 'success');

    if (typeof renderTeacherPendingSubmissions === 'function') renderTeacherPendingSubmissions();
    if (typeof loadAssignmentsData === 'function') loadAssignmentsData();

    const nextIdx = (window.currentViewerSubIndex || 0) + 1;
    if (Array.isArray(window.currentViewerSubmissionList) && nextIdx < window.currentViewerSubmissionList.length) {
      navigateViewerSubmission(1);
    } else {
      closeModal('modal-view-submission-work');
    }
  } catch (err) {
    console.error('Viewer return revision error:', err);
    showToast('เกิดข้อผิดพลาดในการส่งกลับแก้ไข', 'error');
  }
}

if (typeof window !== 'undefined') {
  window.filterTeacherSubmissions = filterTeacherSubmissions;
  window.setTeacherSubmissionsStatus = setTeacherSubmissionsStatus;
  window.filterTeacherSubmissionsCategory = filterTeacherSubmissionsCategory;
  window.filterTeacherByAssignment = filterTeacherByAssignment;
  window.isPracticalSubmission = isPracticalSubmission;
  window.updateTeacherCategoryTabsUI = updateTeacherCategoryTabsUI;
  window.renderTeacherPendingSubmissions = renderTeacherPendingSubmissions;
}
