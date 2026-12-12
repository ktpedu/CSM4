// --- 7. ASSIGNMENTS & SUBMISSIONS ---
const OFFLINE_ASSIGNMENTS = [
  {
    id: 'asg-1',
    ws_id: 'ws-1-1',
    category: 'theory',
    unit: 'mod-1',
    title: 'ใบงานที่ 1.1: เรื่อง การประยุกต์ใช้แนวคิดเชิงคำนวณในการแก้ปัญหาบริบทจริง',
    description: 'การประยุกต์ใช้ 4 องค์ประกอบของแนวคิดเชิงคำนวณเพื่อแก้ปัญหาในชีวิตประจำวัน',
    due_date: '2026-10-15',
    total_points: 10
  },
  {
    id: 'asg-2',
    ws_id: 'ws-1-2',
    category: 'theory',
    unit: 'mod-1',
    title: 'ใบงานที่ 1.2: เรื่อง การพัฒนาระบบด้วยวงจร SDLC (กรณีศึกษาร้านเบเกอรี)',
    description: 'การประยุกต์ใช้วงจรการพัฒนาระบบ 5 ขั้นตอนเพื่อแก้ปัญหาธุรกิจจริง',
    due_date: '2026-10-30',
    total_points: 10
  },
  {
    id: 'asg-3',
    ws_id: 'ws-1-3',
    category: 'theory',
    unit: 'mod-1',
    title: 'ใบงานที่ 1.3: เรื่อง การจัดทำเค้าโครงรายงานโครงงาน 5 บท',
    description: 'จัดทำเค้าโครงโครงงาน (Project Proposal) และโครงสร้างรายงาน 5 บทมาตรฐานวิชาการ',
    due_date: '2026-11-15',
    total_points: 10
  },
  {
    id: 'asg-4',
    ws_id: 'ws-2-1',
    category: 'theory',
    unit: 'mod-2',
    title: 'ใบงานที่ 2.1: เรื่อง การวางแผนและการวิเคราะห์ความต้องการในการพัฒนาโครงงาน',
    description: 'การกำหนดวัตถุประสงค์ ขอบเขต และแผนภูมิแกนต์ (กรณีศึกษา StyleHub)',
    due_date: '2026-11-30',
    total_points: 10
  },
  {
    id: 'asg-5',
    ws_id: 'ws-2-2',
    category: 'theory',
    unit: 'mod-2',
    title: 'ใบงานที่ 2.2: เรื่อง การวิเคราะห์ข้อมูลและออกแบบระบบ (Context Diagram & UI)',
    description: 'การวิเคราะห์ข้อกำหนดเชิงหน้าที่และการออกแบบแผนภาพบริบทระบบพาณิชย์อิเล็กทรอนิกส์',
    due_date: '2026-12-15',
    total_points: 10
  },
  {
    id: 'asg-6',
    ws_id: 'ws-2-3',
    category: 'theory',
    unit: 'mod-2',
    title: 'ใบงานที่ 2.3: เรื่อง การพัฒนาโครงงานเพื่อแก้ปัญหาตามกระบวนการ SDLC ในบริบทจริง',
    description: 'การบูรณาการแนวคิดเชิงคำนวณและวงจร SDLC ครบวงจรในการแก้ปัญหาของสถานศึกษาหรือชุมชน',
    due_date: '2026-12-30',
    total_points: 10
  }
,
  {
    id: 'asg-flow-1',
    category: 'practical',
    unit: 'practical',
    ws_id: 'ws-flow-1',
    title: 'ใบงานปฏิบัติที่ 1.4: การออกแบบผังงานแบบลำดับ (Sequence Flowchart)',
    description: 'ฝึกออกแบบและเขียนผังงานแบบลำดับ 10 ข้อ ด้วยโปรแกรม Flowgorithm หรือวาดผังงาน (ส่งเป็นไฟล์ .fprg หรือภาพถ่ายผังงาน)',
    due_date: '2026-11-20',
    total_points: 10
  },
  {
    id: 'asg-flow-2',
    category: 'practical',
    unit: 'practical',
    ws_id: 'ws-flow-2',
    title: 'ใบงานปฏิบัติที่ 1.5: การออกแบบผังงานแบบมีเงื่อนไข (Selection Flowchart)',
    description: 'ฝึกออกแบบผังงานแบบมีเงื่อนไขตัดสินใจ True/False 10 ข้อ ด้วยโปรแกรม Flowgorithm หรือวาดผังงาน (ส่งเป็นไฟล์ .fprg หรือภาพถ่ายผังงาน)',
    due_date: '2026-11-25',
    total_points: 10
  },
  {
    id: 'asg-flow-3',
    category: 'practical',
    unit: 'practical',
    ws_id: 'ws-flow-3',
    title: 'ใบงานปฏิบัติที่ 1.6: การเขียนผังงานแบบหลายทางเลือก (Multiple Alternatives Flowchart)',
    description: 'ฝึกออกแบบผังงานเงื่อนไขซับซ้อนหลายทางเลือก 10 ข้อ ด้วยโปรแกรม Flowgorithm หรือวาดผังงาน (ส่งเป็นไฟล์ .fprg หรือภาพถ่ายผังงาน)',
    due_date: '2026-11-30',
    total_points: 10
  },
  {
    id: 'asg-1-7',
    category: 'practical',
    unit: 'practical',
    ws_id: 'ws-1-7',
    title: 'ใบงานปฏิบัติที่ 1.7: แบบฝึกหัดปฏิบัติการเขียนโปรแกรมภาษา Python พื้นฐาน',
    description: 'ชุดโจทย์ฝึกปฏิบัติเขียนโปรแกรมภาษา Python 10 ข้อ (รับข้อมูล คำนวณ ตรวจสอบเงื่อนไข ตัดเกรด และสูตรคูณ) ส่งเป็นไฟล์ .py, ภาพหน้าจอโค้ดและผลลัพธ์, PDF หรือลิงก์ Google Colab',
    due_date: '2026-12-15',
    total_points: 10
  }];

// Current category filter for Assignments tab: 'theory' | 'practical' | 'all'
let currentAssignmentCategory = 'theory';

function filterAssignmentsCategory(category) {
  currentAssignmentCategory = category || 'theory';
  if (typeof window !== 'undefined') {
    window.currentAssignmentCategory = currentAssignmentCategory;
  }
  ['theory', 'practical', 'all'].forEach(cat => {
    const btn = document.getElementById(`asg-filter-btn-${cat}`);
    if (btn) {
      if (cat === currentAssignmentCategory) {
        btn.classList.add('active');
      } else {
        btn.classList.remove('active');
      }
    }
  });
  loadAssignmentsData();
}

function loadSubmissionsData() {
  return loadAssignmentsData();
}

// Helper to check if a submission belongs strictly to the currently logged in student
function isMySubmission(sub, user) {
  if (!user || user.role !== 'student') return false;
  if (!sub) return false;
  
  const userIds = [user.id, user.username, user.student_id]
    .filter(Boolean)
    .map(x => String(x).toLowerCase().trim());

  const subStudentId = String(sub.student_id || '').toLowerCase().trim();
  const subId = String(sub.id || '').toLowerCase().trim();

  // 1. Direct ID match
  if (subStudentId && userIds.includes(subStudentId)) return true;

  // 2. subId contains user ID
  if (userIds.some(uid => uid && (subId.includes(`-${uid}-`) || subId.startsWith(`sub-${uid}`) || subId.endsWith(`-${uid}`) || subId === uid))) {
    return true;
  }

  // 3. Name match with cleaning (strip title prefix and room tags)
  const cleanName = (name) => String(name || '')
    .replace(/^(นาย|นางสาว|นาง|ด\.ช\.|ด\.ญ\.)\s*/, '')
    .replace(/\s*\([^)]*\)/g, '')
    .trim()
    .toLowerCase();

  const userClean = cleanName(user.real_name || user.full_name || user.username || '');
  const subClean = cleanName(sub.student_name || '');

  if (userClean && subClean && userClean.length >= 3 && subClean.length >= 3) {
    if (userClean === subClean || userClean.includes(subClean) || subClean.includes(userClean)) {
      return true;
    }
  }

  return false;
}

// Helper to render a single submission card
function renderSubmissionCardHtml(sub, assignments) {
  const matchedAsg = (assignments || []).find(a => a.id === sub.assignment_id);
  const asgTitle = sub.assignment_title || (matchedAsg ? matchedAsg.title : sub.assignment_id);
  const maxPts = sub.total_points || (matchedAsg ? (matchedAsg.total_points || matchedAsg.points || 10) : 10);

  const fileInfo = analyzeSubmissionFile(sub.file_url, sub.content);
  let fileLinkHtml = '';
  if (sub.file_url && sub.file_url.startsWith('http')) {
    fileLinkHtml = `
      <a href="${escapeHtml(sub.file_url)}" target="_blank" rel="noopener noreferrer" class="text-xs text-blue-600 font-bold hover:underline inline-flex items-center gap-1.5 bg-blue-50 hover:bg-blue-100 px-3 py-1.5 rounded-lg border border-blue-200">
        <i class="fa-solid fa-arrow-up-right-from-square"></i> เปิดลิงก์ ${fileInfo.label} ↗
      </a>
    `;
  } else {
    fileLinkHtml = `
      <div style="display: flex; gap: 6px; flex-wrap: wrap;">
        <button type="button" onclick="previewSubmissionWork('${escapeHtml(sub.id)}', '${escapeHtml(sub.student_name)}', '${escapeHtml(sub.assignment_id)}')" class="text-xs text-emerald-700 font-bold hover:bg-emerald-100 inline-flex items-center gap-1.5 bg-emerald-50 px-3 py-1.5 rounded-lg border border-emerald-300 cursor-pointer shadow-sm">
          <i class="fa-solid fa-eye text-emerald-600"></i> ${fileInfo.isMultiple ? `เปิดดูผลงาน (${fileInfo.filesCount} ไฟล์)` : `เปิดดูผลงาน (${fileInfo.ext.toUpperCase()})`}
        </button>
        <button type="button" onclick="downloadSubmissionFileById('${escapeHtml(sub.id)}', '${escapeHtml(sub.student_name)}', '${escapeHtml(sub.class_room)}', '${escapeHtml(sub.assignment_id)}')" class="text-xs text-slate-700 font-semibold hover:bg-slate-100 inline-flex items-center gap-1.5 bg-slate-50 px-2.5 py-1.5 rounded-lg border border-slate-200 cursor-pointer" title="ดาวน์โหลดเก็บลงเครื่อง">
          <i class="fa-solid fa-download text-slate-500"></i> ${fileInfo.isMultiple ? 'โหลดทั้งหมด (.zip)' : `โหลด .${fileInfo.ext}`}
        </button>
      </div>
    `;
  }

  const isTeacher = currentUser && (currentUser.role === 'teacher' || currentUser.role === 'admin');

  let cleanStudentName = sub.student_name || 'นักเรียน';
  if (sub.class_room && cleanStudentName.includes(`(${sub.class_room})`)) {
    cleanStudentName = cleanStudentName.replace(`(${sub.class_room})`, '').trim();
  }

  let formattedDate = '';
  if (sub.submitted_at) {
    try {
      formattedDate = new Date(sub.submitted_at).toLocaleString('th-TH', { dateStyle: 'short', timeStyle: 'short' });
    } catch (e) {}
  }

  return `
    <div class="p-4 rounded-2xl border space-y-2 mb-3 shadow-sm hover:shadow-md transition" style="background: var(--surface-color); border: 1px solid var(--border-color); color: var(--text-main);">
      <div class="flex items-center justify-between flex-wrap gap-2">
        <span class="font-bold text-xs" style="color: var(--text-main); font-size: 0.92rem;">
          ${escapeHtml(cleanStudentName)} ${sub.class_room ? `<span class="bg-emerald-100 text-emerald-800 text-[10px] font-bold px-2 py-0.5 rounded-full ml-1">${escapeHtml(sub.class_room)}</span>` : ''}
        </span>
        <span class="text-[10px] font-bold px-2.5 py-0.5 rounded-full ${sub.status === 'graded' ? 'bg-blue-100 text-blue-700' : (sub.status === 'returned' || sub.status === 'revision_requested') ? 'bg-rose-100 text-rose-800 border border-rose-300' : 'bg-amber-100 text-amber-700'}">
          ${sub.status === 'graded' ? `ตรวจแล้ว: ${sub.score}/${maxPts} คะแนน` : (sub.status === 'returned' || sub.status === 'revision_requested') ? '⚠️ ส่งกลับให้แก้ไข (ขอให้ส่งใหม่)' : 'รอครูตรวจคะแนน'}
        </span>
      </div>
      <p class="text-xs font-semibold" style="color: var(--thairath-green); font-size: 0.88rem;"><i class="fa-solid fa-file-lines mr-1.5"></i>${escapeHtml(asgTitle)}</p>
      <p class="text-xs p-2.5 rounded-xl border whitespace-pre-line" style="background: var(--surface-secondary); border-color: var(--border-color); color: var(--text-main); font-size: 0.84rem; line-height: 1.5;">${escapeHtml(sub.content || '')}</p>
      ${fileLinkHtml}
      ${formattedDate ? `<div style="font-size: 0.72rem; color: var(--text-subtle);"><i class="fa-regular fa-clock mr-1"></i>ส่งเมื่อ: ${formattedDate}</div>` : ''}
      ${sub.feedback ? `
        <div class="text-xs ${(sub.status === 'returned' || sub.status === 'revision_requested') ? 'bg-rose-50 text-rose-950 border-rose-300' : 'bg-amber-50 text-amber-900 border-amber-200'} p-3 rounded-xl border">
          <span class="font-bold block ${(sub.status === 'returned' || sub.status === 'revision_requested') ? 'text-rose-800' : 'text-amber-800'} mb-1">
            <i class="fa-solid ${(sub.status === 'returned' || sub.status === 'revision_requested') ? 'fa-triangle-exclamation' : 'fa-comment-dots'} mr-1"></i>
            ${(sub.status === 'returned' || sub.status === 'revision_requested') ? 'ข้อความแจ้งเตือนจากครู (กรุณาแก้ไขตามนี้):' : 'คำแนะนำจากครู:'}
          </span>
          <p class="whitespace-pre-line">${escapeHtml(sub.feedback)}</p>
        </div>
      ` : ''}
      ${(sub.status === 'returned' || sub.status === 'revision_requested') && currentUser && currentUser.role === 'student' ? `
        <div class="pt-1">
          <button type="button" onclick="openSubmitModal('${escapeHtml(sub.assignment_id)}', '${escapeHtml(asgTitle)}')" class="btn btn-primary" style="background: #f59e0b; border-color: #d97706; font-size: 0.78rem; padding: 7px 16px; border-radius: 10px; font-weight: 700; display: inline-flex; align-items: center; gap: 6px; cursor: pointer;">
            <i class="fa-solid fa-cloud-arrow-up"></i> แนบไฟล์ส่งงานใหม่ (แก้ไขตามครูแจ้ง)
          </button>
        </div>
      ` : ''}
      
      ${isTeacher ? `
        <div class="pt-2 text-right">
          <button onclick="openGradeModal('${escapeHtml(sub.id)}', '${escapeHtml(sub.student_name)}', ${(sub.score !== undefined && sub.score !== null) ? sub.score : 10})" class="bg-blue-600 hover:bg-blue-700 text-white font-bold text-xs px-3.5 py-2 rounded-xl transition shadow-md inline-flex items-center gap-1.5 cursor-pointer">
            <i class="fa-solid fa-check-double"></i> ตรวจและให้คะแนน
          </button>
        </div>
      ` : ''}
    </div>
  `;
}

// Global submissions in-memory cache & file on-demand cache
let allSubmissionsGlobalCache = [];
const submissionFileCache = {};

// Helper to fetch all submissions from Supabase Cloud / local API (Optimized to avoid statement timeout)
async function fetchAllSubmissions(forceFresh = false) {
  let list = [];
  if (!isStaticOrServerlessHost()) {
    try {
      list = await apiFetch('/submissions');
      if (Array.isArray(list) && list.length > 0) {
        allSubmissionsGlobalCache = list;
        return list;
      }
    } catch (e) {}
  }

  // Direct fetch metadata from Supabase Cloud (Excludes massive base64 file_url to prevent 57014 statement timeout)
  try {
    const sbRes = await fetch(`${SUPABASE_REST_URL}/submissions?select=id,assignment_id,student_id,student_name,class_room,content,score,feedback,status,submitted_at,graded_at&order=submitted_at.desc`, {
      headers: {
        'apikey': SUPABASE_ANON_KEY,
        'Authorization': `Bearer ${typeof getAuthBearerToken === 'function' ? getAuthBearerToken() : SUPABASE_ANON_KEY}`
      }
    });
    if (sbRes.ok) {
      list = await sbRes.json();
    } else {
      console.warn('Supabase submissions metadata fetch status:', sbRes.status);
    }
  } catch (sbErr) {
    console.warn('Supabase submissions fetch error:', sbErr);
  }

  // Fetch short HTTP links in parallel (only URLs, e.g. Google Drive / GoodNotes / Canva)
  try {
    const linksRes = await fetch(`${SUPABASE_REST_URL}/submissions?file_url=like.http*&select=id,file_url`, {
      headers: {
        'apikey': SUPABASE_ANON_KEY,
        'Authorization': `Bearer ${typeof getAuthBearerToken === 'function' ? getAuthBearerToken() : SUPABASE_ANON_KEY}`
      }
    });
    if (linksRes.ok) {
      const linksData = await linksRes.json();
      if (Array.isArray(linksData)) {
        const linkMap = {};
        linksData.forEach(item => {
          linkMap[item.id] = item.file_url;
        });
        list.forEach(s => {
          if (linkMap[s.id]) {
            s.file_url = linkMap[s.id];
            s.has_file = true;
          } else if (s.content && (s.content.includes('[ไฟล์แนบ') || s.content.includes('ส่งงานผ่านระบบออนไลน์'))) {
            s.has_file = true;
          }
        });
      }
    }
  } catch (e) {}

  // Fill in assignment titles from OFFLINE_ASSIGNMENTS if missing
  list.forEach(s => {
    if (!s.assignment_title && typeof OFFLINE_ASSIGNMENTS !== 'undefined') {
      const match = OFFLINE_ASSIGNMENTS.find(a => a.id === s.assignment_id);
      if (match) {
        s.assignment_title = match.title;
      }
    }
    // Also attach cached file_url if loaded previously
    if (submissionFileCache[s.id]) {
      s.file_url = submissionFileCache[s.id];
    }
  });

  // Merge with localStorage cached submissions
  try {
    const localSubs = JSON.parse(localStorage.getItem('csm4_submissions') || '[]');
    if (localSubs.length > 0) {
      localSubs.forEach(ls => {
        const existIdx = list.findIndex(s => s.id === ls.id);
        if (existIdx >= 0) {
          if (ls.file_url && !list[existIdx].file_url) {
            list[existIdx].file_url = ls.file_url;
          }
        } else {
          list.unshift(ls);
        }
      });
    }
  } catch (e) {}

  // Sort newest submissions first
  list.sort((a, b) => new Date(b.submitted_at || 0) - new Date(a.submitted_at || 0));

  allSubmissionsGlobalCache = list;
  return list;
}

// --- UNIVERSAL FILE DETECTOR & VIEWER SUITE ---
function analyzeSubmissionFile(fileUrl, contentText) {
  if (!fileUrl) {
    if (contentText) {
      const multiMatch = contentText.match(/\[ไฟล์แนบทั้งหมด\s*(\d+)\s*ไฟล์\]/i);
      if (multiMatch) {
        const count = parseInt(multiMatch[1], 10);
        return {
          isMultiple: true,
          filesCount: count,
          files: [],
          isImage: false,
          isPdf: false,
          isHttpLink: false,
          mime: 'application/json',
          ext: 'zip',
          label: `📁 แนบ ${count} ไฟล์`
        };
      }
      const singleMatch = contentText.match(/\[ไฟล์แนบ:\s*([^\s\]]+)/i);
      if (singleMatch) {
        const fname = singleMatch[1];
        const ext = (fname.split('.').pop() || '').toLowerCase();
        const isFprg = ext === 'fprg';
        const isPdf = ext === 'pdf';
        const isImg = ['png', 'jpg', 'jpeg', 'webp', 'gif'].includes(ext);
        return {
          isMultiple: false,
          filesCount: 1,
          files: [],
          isImage: isImg,
          isPdf: isPdf,
          isFprg: isFprg,
          isHttpLink: false,
          mime: isPdf ? 'application/pdf' : isImg ? `image/${ext}` : isFprg ? 'application/xml' : 'application/octet-stream',
          ext: ext || 'bin',
          label: isFprg ? '📊 Flowgorithm (.fprg)' : isImg ? `🖼️ รูปภาพ (${ext.toUpperCase()})` : isPdf ? '📄 เอกสาร (PDF)' : `📁 ไฟล์ ${ext.toUpperCase()}`
        };
      }
    }
    return { isImage: false, isPdf: false, isHttpLink: false, isMultiple: false, mime: '', ext: 'bin', label: 'ไม่มีไฟล์แนบ', files: [] };
  }

  // Detect Multi-file JSON payload array
  if (typeof fileUrl === 'string' && fileUrl.trim().startsWith('[') && fileUrl.trim().endsWith(']')) {
    try {
      const parsed = JSON.parse(fileUrl);
      if (Array.isArray(parsed) && parsed.length > 0) {
        const types = [...new Set(parsed.map(f => (f.ext || '').toUpperCase()).filter(Boolean))];
        const typesStr = types.length > 0 ? ` (${types.join(', ')})` : '';
        return {
          isMultiple: true,
          filesCount: parsed.length,
          files: parsed,
          isImage: false,
          isPdf: false,
          isHttpLink: false,
          mime: 'application/json',
          ext: 'zip',
          label: `📁 แนบ ${parsed.length} ไฟล์${typesStr}`
        };
      }
    } catch (e) {}
  }
  
  if (fileUrl.startsWith('http://') || fileUrl.startsWith('https://')) {
    let label = 'ลิงก์ภายนอก';
    if (fileUrl.includes('drive.google.com')) label = 'Google Drive';
    else if (fileUrl.includes('goodnotes.com')) label = 'GoodNotes';
    else if (fileUrl.includes('canva.')) label = 'Canva';
    else if (fileUrl.includes('colab.research.google.com')) label = 'Google Colab';
    else if (fileUrl.includes('replit.com')) label = 'Replit';
    else if (fileUrl.includes('github.com')) label = 'GitHub';
    return { isImage: false, isPdf: false, isHttpLink: true, mime: 'text/html', ext: 'url', label };
  }

  // Data URL parsing
  const mimeMatch = fileUrl.match(/^data:([^;]+);base64,/i);
  const mime = mimeMatch ? mimeMatch[1].toLowerCase() : '';

  // Check from contentText filename if mime is generic
  const filenameMatch = (contentText || '').match(/\[ไฟล์แนบ:\s*([^\s\]]+)/i);
  const originalFilename = filenameMatch ? filenameMatch[1] : '';

  // Detect Flowgorithm (.fprg) file
  if (originalFilename.match(/\.fprg$/i) || (fileUrl && fileUrl.toLowerCase().includes('.fprg')) || (contentText && contentText.toLowerCase().includes('.fprg'))) {
    return { isImage: false, isPdf: false, isFprg: true, isHttpLink: false, mime: 'application/xml', ext: 'fprg', label: '📊 Flowgorithm (.fprg)' };
  }

  // Detect Python / Text source code (.py, .ipynb, .txt)
  if (originalFilename.match(/\.(py|ipynb|txt)$/i) || mime.includes('text/x-python') || mime === 'text/plain') {
    const codeExt = (originalFilename.split('.').pop() || 'py').toLowerCase();
    const labelMap = { py: '🐍 Python (.py)', ipynb: '📓 Notebook (.ipynb)', txt: '📝 ข้อความ (.txt)' };
    return { isImage: false, isPdf: false, isFprg: false, isCode: true, isHttpLink: false, mime: 'text/plain', ext: codeExt, label: labelMap[codeExt] || '🐍 โค้ด Python' };
  }

  if (mime.includes('image/jpeg') || mime.includes('image/jpg') || originalFilename.match(/\.(jpe?g)$/i)) {
    return { isImage: true, isPdf: false, isHttpLink: false, mime: 'image/jpeg', ext: 'jpg', label: '🖼️ รูปภาพ (JPG)' };
  }
  if (mime.includes('image/png') || originalFilename.match(/\.png$/i)) {
    return { isImage: true, isPdf: false, isHttpLink: false, mime: 'image/png', ext: 'png', label: '🖼️ รูปภาพ (PNG)' };
  }
  if (mime.includes('pdf') || originalFilename.match(/\.pdf$/i)) {
    return { isImage: false, isPdf: true, isHttpLink: false, mime: 'application/pdf', ext: 'pdf', label: '📄 เอกสาร (PDF)' };
  }
  if (mime.includes('image/')) {
    return { isImage: true, isPdf: false, isHttpLink: false, mime, ext: 'jpg', label: '🖼️ รูปภาพ' };
  }

  return { isImage: false, isPdf: false, isHttpLink: false, mime, ext: 'bin', label: '📁 ไฟล์แนบ' };
}

function dataUrlToBlob(dataUrl, expectedMime) {
  const parts = dataUrl.split(',');
  const mimeMatch = parts[0].match(/:(.*?);/);
  const mime = expectedMime || (mimeMatch ? mimeMatch[1] : 'application/octet-stream');
  const bstr = atob(parts[1]);
  let n = bstr.length;
  const u8arr = new Uint8Array(n);
  while (n--) {
    u8arr[n] = bstr.charCodeAt(n);
  }
  return new Blob([u8arr], { type: mime });
}


// Download a single record from multi-file array
function downloadSingleFileRecord(file, studentName, classRoom, asgId, index) {
  if (!file || !file.url) return;
  try {
    const ext = file.ext || (file.name.split('.').pop() || 'bin').toLowerCase();
    const mime = file.type || (ext === 'pdf' ? 'application/pdf' : ext === 'fprg' ? 'application/xml' : ['png','jpg','jpeg'].includes(ext) ? `image/${ext}` : 'application/octet-stream');
    const blob = dataUrlToBlob(file.url, mime);
    const blobUrl = URL.createObjectURL(blob);

    const filename = file.name || `file_${index || 1}.${ext}`;
    const a = document.createElement('a');
    a.href = blobUrl;
    a.download = filename;
    document.body.appendChild(a);
    a.click();
    document.body.removeChild(a);
    setTimeout(() => URL.revokeObjectURL(blobUrl), 30000);
    showToast(`ดาวน์โหลด ${filename} สำเร็จ!`, 'success');
  } catch (err) {
    console.error('Download error:', err);
    showToast('เกิดข้อผิดพลาดในการดาวน์โหลด: ' + err.message, 'error');
  }
}

// Download all files in a multi-file submission (ZIP or batch)
async function downloadAllSubmissionFiles(files, studentName, classRoom, asgId) {
  if (!Array.isArray(files) || files.length === 0) return;

  const cleanName = (studentName || 'student').replace(/[^\u0E00-\u0E7Fa-zA-Z0-9_-]/g, '_');
  const cleanRoom = (classRoom || 'm4').replace(/[^\u0E00-\u0E7Fa-zA-Z0-9_-]/g, '_');
  const basePrefix = `${cleanName}_${cleanRoom}_${asgId || 'worksheet'}`;

  // If JSZip is available, package into a single ZIP file!
  if (typeof JSZip !== 'undefined') {
    showToast('กำลังบีบอัดไฟล์ ZIP สำหรับดาวน์โหลด...', 'info');
    try {
      const zip = new JSZip();
      for (let i = 0; i < files.length; i++) {
        const f = files[i];
        const fname = f.name || `file_${i+1}.${f.ext || 'bin'}`;
        if (f.url && f.url.startsWith('data:')) {
          const b64Data = f.url.split(',')[1];
          zip.file(fname, b64Data, { base64: true });
        }
      }
      const zipBlob = await zip.generateAsync({ type: 'blob' });
      const zipUrl = URL.createObjectURL(zipBlob);
      const a = document.createElement('a');
      a.href = zipUrl;
      a.download = `${basePrefix}_all_files.zip`;
      document.body.appendChild(a);
      a.click();
      document.body.removeChild(a);
      setTimeout(() => URL.revokeObjectURL(zipUrl), 30000);
      showToast(`ดาวน์โหลด ${basePrefix}_all_files.zip สำเร็จ!`, 'success');
      return;
    } catch (zipErr) {
      console.warn('Zip creation failed, fallback to sequential download:', zipErr);
    }
  }

  // Fallback: download each file
  for (let i = 0; i < files.length; i++) {
    const f = files[i];
    setTimeout(() => {
      downloadSingleFileRecord(f, studentName, classRoom, asgId, i + 1);
    }, i * 300);
  }
}

// --- VIEWER IMAGE ZOOM CONTROLLER ---
let currentViewerZoom = 100;

function setViewerZoomPercent(pct) {
  currentViewerZoom = Math.max(40, Math.min(300, pct));
  const img = document.getElementById('viewer-active-image');
  const label = document.getElementById('viewer-zoom-label');
  if (img) {
    if (currentViewerZoom === 100) {
      img.style.maxWidth = '100%';
      img.style.maxHeight = 'calc(85vh - 300px)';
      img.style.width = 'auto';
      img.style.height = 'auto';
    } else {
      img.style.maxWidth = 'none';
      img.style.maxHeight = 'none';
      img.style.width = `${currentViewerZoom}%`;
      img.style.height = 'auto';
    }
  }
  if (label) {
    label.innerText = `${currentViewerZoom}%`;
  }
}

function adjustViewerZoom(delta) {
  setViewerZoomPercent(currentViewerZoom + delta);
}

function resetViewerZoom() {
  setViewerZoomPercent(100);
}

function fitViewerImageWidth() {
  const img = document.getElementById('viewer-active-image');
  const container = document.getElementById('viewer-image-scroll-wrap');
  if (img && container) {
    const containerWidth = container.clientWidth - 40;
    const naturalWidth = img.naturalWidth || 800;
    const ratio = Math.round((containerWidth / naturalWidth) * 100);
    setViewerZoomPercent(Math.max(60, ratio));
  } else {
    setViewerZoomPercent(140);
  }
}

function toggleViewerImageClickZoom() {
  if (currentViewerZoom === 100) {
    setViewerZoomPercent(150);
  } else {
    setViewerZoomPercent(100);
  }
}

function toggleViewerFullscreen() {
  const card = document.getElementById('modal-view-submission-card');
  const btn = document.getElementById('btn-viewer-fullscreen');
  if (!card) return;
  const isFull = card.classList.toggle('viewer-card-fullscreen');
  if (btn) {
    btn.innerHTML = isFull ? '<i class="fa-solid fa-compress"></i>' : '<i class="fa-solid fa-expand"></i>';
    btn.title = isFull ? 'ย่อขนาดหน้าต่าง' : 'ขยายเต็มหน้าจอ';
  }
}

// Multi-file Viewer renderer
function renderMultiFileViewer(areaEl, files, sub, asgId, btnDownload, btnNewTab) {
  let activeIdx = 0;
  currentViewerZoom = 100;

  function updateView(idx) {
    activeIdx = idx;
    currentViewerZoom = 100;
    const file = files[idx];
    if (!file) return;

    // Update tab styles - Crystal clear contrast for permanent Light Mode
    const tabs = document.querySelectorAll('.multi-file-tab-btn');
    tabs.forEach((tab, tIdx) => {
      if (tIdx === idx) {
        tab.className = 'multi-file-tab-btn active';
        tab.style.background = '#107548';
        tab.style.color = '#ffffff';
        tab.style.borderColor = '#107548';
        tab.style.boxShadow = '0 2px 8px rgba(16, 117, 72, 0.35)';
      } else {
        tab.className = 'multi-file-tab-btn';
        tab.style.background = '#ffffff';
        tab.style.color = '#1e293b';
        tab.style.borderColor = '#cbd5e1';
        tab.style.boxShadow = 'none';
      }
    });

    const fileContentEl = document.getElementById('multi-file-active-content');
    if (!fileContentEl) return;

    const ext = (file.ext || (file.name ? file.name.split('.').pop() : '')).toLowerCase();
    const isImg = ['png', 'jpg', 'jpeg', 'webp', 'gif'].includes(ext) || (file.url && file.url.startsWith('data:image/'));
    const isPdf = ext === 'pdf' || (file.url && file.url.startsWith('data:application/pdf'));
    const isFprg = ext === 'fprg' || (file.name && file.name.endsWith('.fprg'));
    const isCode = ['py', 'txt', 'ipynb'].includes(ext) || (file.name && /\.(py|txt|ipynb)$/i.test(file.name));

    if (isImg) {
      fileContentEl.innerHTML = `
        <div style="display: flex; flex-direction: column; width: 100%; height: 100%; gap: 10px;">
          <!-- Interactive Zoom Toolbar -->
          <div class="viewer-zoom-toolbar" style="display: flex; align-items: center; justify-content: space-between; flex-wrap: wrap; gap: 8px; background: #f8fafc; border: 1px solid #cbd5e1; border-radius: 10px; padding: 6px 12px;">
            <div style="display: flex; align-items: center; gap: 6px; flex-wrap: wrap;">
              <span style="font-size: 0.78rem; font-weight: 700; color: #475569; display: inline-flex; align-items: center; gap: 4px;">
                <i class="fa-solid fa-magnifying-glass"></i> ขนาดภาพ:
              </span>
              <button type="button" onclick="adjustViewerZoom(-20)" class="btn btn-outline" style="padding: 4px 9px; font-size: 0.76rem; border-radius: 6px; background: #ffffff;" title="ซูมออก (-20%)">
                <i class="fa-solid fa-minus"></i>
              </button>
              <button type="button" onclick="resetViewerZoom()" id="viewer-zoom-label" class="btn btn-outline" style="padding: 4px 10px; font-size: 0.76rem; font-weight: 800; border-radius: 6px; min-width: 58px; background: #ffffff; color: #107548;" title="คลิกเพื่อรีเซ็ตเป็น 100%">
                100%
              </button>
              <button type="button" onclick="adjustViewerZoom(20)" class="btn btn-outline" style="padding: 4px 9px; font-size: 0.76rem; border-radius: 6px; background: #ffffff;" title="ซูมเข้า (+20%)">
                <i class="fa-solid fa-plus"></i>
              </button>
              <button type="button" onclick="setViewerZoomPercent(150)" class="btn btn-outline" style="padding: 4px 10px; font-size: 0.76rem; font-weight: 700; border-radius: 6px; background: #ffffff;" title="ซูม 150% อ่านผังงานชัดเจน">
                150%
              </button>
              <button type="button" onclick="setViewerZoomPercent(200)" class="btn btn-outline" style="padding: 4px 10px; font-size: 0.76rem; font-weight: 700; border-radius: 6px; background: #ffffff;" title="ซูม 200% ชัดพิเศษ">
                200%
              </button>
              <button type="button" onclick="fitViewerImageWidth()" class="btn btn-outline" style="padding: 4px 10px; font-size: 0.76rem; font-weight: 700; border-radius: 6px; background: #ffffff;" title="พอดีความกว้างหน้าจอ">
                <i class="fa-solid fa-arrows-left-right mr-1"></i> พอดีกว้าง
              </button>
            </div>
            <div style="display: flex; align-items: center; gap: 8px;">
              <span style="font-size: 0.72rem; color: #64748b;"><i class="fa-regular fa-hand-pointer mr-1"></i>คลิกที่รูปเพื่อซูมเข้า/ออก</span>
              <button type="button" onclick="openInNewTab('${file.url}', { mime: '${file.type || 'image/png'}' })" class="btn" style="background: #ffffff; color: #0284c7; border: 1px solid #bfdbfe; font-size: 0.76rem; font-weight: 700; padding: 4px 12px; border-radius: 6px;" title="เปิดดูภาพความละเอียดต้นฉบับในแท็บใหม่">
                <i class="fa-solid fa-arrow-up-right-from-square mr-1"></i> ดูภาพต้นฉบับ ↗
              </button>
            </div>
          </div>

          <!-- Image Canvas Container -->
          <div id="viewer-image-scroll-wrap" style="width: 100%; flex: 1; max-height: calc(88vh - 300px); min-height: 460px; overflow: auto; display: flex; justify-content: center; align-items: flex-start; background: #f8fafc; border: 1px solid #cbd5e1; border-radius: 12px; padding: 16px; cursor: zoom-in;" onclick="if(event.target.tagName==='IMG')toggleViewerImageClickZoom();">
            <img id="viewer-active-image" src="${file.url}" alt="${escapeHtml(file.name)}" style="max-width: 100%; max-height: calc(85vh - 320px); object-fit: contain; border-radius: 8px; box-shadow: 0 4px 16px rgba(0,0,0,0.08); transition: width 0.15s ease, max-width 0.15s ease;" title="คลิกเพื่อซูมขยายขนาดรูป" />
          </div>

          <div style="display: flex; align-items: center; justify-content: space-between; gap: 8px; flex-wrap: wrap;">
            <span style="font-size: 0.8rem; color: #0284c7; font-weight: 700; background: #eff6ff; padding: 4px 12px; border-radius: 6px; border: 1px solid #bfdbfe;">
              <i class="fa-solid fa-image mr-1"></i> ${escapeHtml(file.name)} (${(file.size / 1024).toFixed(1)} KB)
            </span>
            <button type="button" onclick="downloadSingleFileRecord(window.__currentMultiFiles[${idx}], '${escapeHtml(sub?.student_name)}', '${escapeHtml(sub?.class_room)}', '${escapeHtml(asgId)}', ${idx})" class="btn btn-outline" style="padding: 4px 12px; font-size: 0.76rem; font-weight: 700; border-radius: 6px; background: #ffffff;">
              <i class="fa-solid fa-download mr-1"></i> ดาวน์โหลดเฉพาะไฟล์นี้
            </button>
          </div>
        </div>
      `;
    } else if (isPdf) {
      const pdfBlob = dataUrlToBlob(file.url, 'application/pdf');
      const pdfBlobUrl = URL.createObjectURL(pdfBlob);
      fileContentEl.innerHTML = `
        <object data="${pdfBlobUrl}" type="application/pdf" style="width: 100%; height: 60vh; border-radius: 8px; border: none;">
          <div style="color: #334155; padding: 30px 20px;">
            <i class="fa-solid fa-file-pdf text-4xl text-rose-500 mb-2 block"></i>
            <p style="font-weight: 700; margin-bottom: 8px;">${escapeHtml(file.name)}</p>
            <a href="${pdfBlobUrl}" target="_blank" rel="noopener noreferrer" class="btn btn-primary" style="padding: 8px 18px; display: inline-flex; align-items: center; gap: 6px;">
              <i class="fa-solid fa-arrow-up-right-from-square"></i> คลิกเปิดไฟล์ PDF ในแท็บใหม่
            </a>
          </div>
        </object>
      `;
    } else if (isFprg) {
      let previewCode = '';
      try {
        if (file.url && file.url.startsWith('data:')) {
          const b64 = file.url.split(',')[1];
          if (b64) {
            const decoded = atob(b64);
            if (decoded && (decoded.includes('<flowgorithm') || decoded.includes('<?xml'))) {
              previewCode = decoded.slice(0, 3000);
            }
          }
        }
      } catch (e) {}

      fileContentEl.innerHTML = `
        <div style="padding: 20px; color: #334155; max-width: 760px; margin: 0 auto; text-align: center;">
          <div style="width: 60px; height: 60px; border-radius: 16px; background: linear-gradient(135deg, #107548, #059669); color: white; display: inline-flex; align-items: center; justify-content: center; font-size: 1.8rem; margin-bottom: 12px; box-shadow: 0 4px 16px rgba(16, 117, 72, 0.3);">
            <i class="fa-solid fa-diagram-project"></i>
          </div>
          <h4 style="font-size: 1.2rem; font-weight: 800; color: #0f172a; margin-bottom: 4px;">${escapeHtml(file.name)}</h4>
          <p style="font-size: 0.82rem; color: #64748b; margin-bottom: 14px;">
            ไฟล์ผังงาน Flowgorithm • ${(file.size / 1024).toFixed(1)} KB
          </p>
          <div style="display: flex; justify-content: center; gap: 10px; flex-wrap: wrap; margin-bottom: 14px;">
            <button type="button" onclick="downloadSingleFileRecord(window.__currentMultiFiles[${idx}], '${escapeHtml(sub?.student_name)}', '${escapeHtml(sub?.class_room)}', '${escapeHtml(asgId)}', ${idx})" class="btn btn-primary" style="padding: 8px 18px; font-weight: 700; font-size: 0.84rem; display: inline-flex; align-items: center; gap: 6px; cursor: pointer;">
              <i class="fa-solid fa-download"></i> ดาวน์โหลด ${escapeHtml(file.name)}
            </button>
            <a href="flowgorithm-guide.html" target="_blank" class="btn btn-outline" style="padding: 8px 16px; font-weight: 700; font-size: 0.84rem; display: inline-flex; align-items: center; gap: 6px; text-decoration: none; border-radius: 8px;">
              <i class="fa-solid fa-book-open"></i> คู่มือ Flowgorithm ↗
            </a>
          </div>
          ${previewCode ? `
            <div style="text-align: left; background: #0f172a; border: 1px solid #334155; border-radius: 10px; padding: 12px 14px; font-family: monospace; font-size: 0.74rem; color: #a5f3fc; max-height: 220px; overflow: auto; white-space: pre-wrap; line-height: 1.45;">
              <div style="color: #38bdf8; font-weight: 700; margin-bottom: 6px; border-bottom: 1px solid #334155; padding-bottom: 4px;">โครงสร้างไฟล์ Flowgorithm XML (.fprg):</div>
              ${escapeHtml(previewCode)}
            </div>
          ` : ''}
        </div>
      `;
    } else if (isCode) {
      let decodedCode = '';
      try {
        if (file.url && file.url.startsWith('data:')) {
          const b64 = file.url.split(',')[1];
          if (b64) {
            const binStr = atob(b64);
            const bytes = Uint8Array.from(binStr, ch => ch.charCodeAt(0));
            decodedCode = new TextDecoder('utf-8').decode(bytes).slice(0, 12000);
          }
        }
      } catch (e) {}
      fileContentEl.innerHTML = `
        <div style="width: 100%; max-width: 820px; margin: 0 auto; text-align: left;">
          <div style="display: flex; align-items: center; justify-content: space-between; margin-bottom: 10px; gap: 8px; flex-wrap: wrap;">
            <span style="font-size: 0.85rem; font-weight: 800; color: #0f172a; display: inline-flex; align-items: center; gap: 6px;">
              <i class="fa-brands fa-python" style="color: #0284c7; font-size: 1.1rem;"></i> ${escapeHtml(file.name)} (${(file.size / 1024).toFixed(1)} KB)
            </span>
            <button type="button" onclick="downloadSingleFileRecord(window.__currentMultiFiles[${idx}], '${escapeHtml(sub?.student_name)}', '${escapeHtml(sub?.class_room)}', '${escapeHtml(asgId)}', ${idx})" class="btn btn-primary" style="padding: 6px 14px; font-size: 0.78rem;">
              <i class="fa-solid fa-download mr-1"></i> ดาวน์โหลดโค้ด
            </button>
          </div>
          <pre style="margin: 0; background: #0f172a; color: #e2e8f0; border: 1px solid #334155; border-radius: 12px; padding: 16px; font-family: 'Consolas', 'Courier New', monospace; font-size: 0.82rem; line-height: 1.55; max-height: 55vh; overflow: auto; white-space: pre-wrap;">${escapeHtml(decodedCode || '# ไม่สามารถแสดงตัวอย่างข้อความได้ กรุณากดปุ่มดาวน์โหลด')}</pre>
        </div>
      `;
    } else {
      fileContentEl.innerHTML = `
        <div style="padding: 30px; text-align: center; color: #334155;">
          <i class="fa-solid fa-file text-4xl text-blue-500 mb-2 block"></i>
          <h4 style="font-weight: 700; margin-bottom: 6px; color: #0f172a;">${escapeHtml(file.name)}</h4>
          <p style="font-size: 0.82rem; color: #64748b; margin-bottom: 14px;">ขนาด: ${(file.size / 1024).toFixed(1)} KB</p>
          <button type="button" onclick="downloadSingleFileRecord(window.__currentMultiFiles[${idx}], '${escapeHtml(sub?.student_name)}', '${escapeHtml(sub?.class_room)}', '${escapeHtml(asgId)}', ${idx})" class="btn btn-primary" style="padding: 8px 18px;">
            <i class="fa-solid fa-download mr-1"></i> ดาวน์โหลดไฟล์นี้
          </button>
        </div>
      `;
    }

    if (btnDownload) {
      btnDownload.innerHTML = `<i class="fa-solid fa-download"></i> โหลดไฟล์ที่เลือก (.${ext ? ext.toUpperCase() : 'FILE'})`;
      btnDownload.onclick = () => {
        downloadSingleFileRecord(file, sub?.student_name, sub?.class_room, asgId, idx);
      };
    }

    if (btnNewTab) {
      btnNewTab.innerHTML = '<i class="fa-solid fa-arrow-up-right-from-square"></i> เปิดไฟล์นี้ในแท็บใหม่';
      btnNewTab.onclick = () => {
        openInNewTab(file.url, { mime: file.type || (isImg ? 'image/png' : 'application/octet-stream') });
      };
    }
  }

  window.__currentMultiFiles = files;
  window.__currentMultiFileSwitcher = updateView;

  areaEl.innerHTML = `
    <div style="display: flex; flex-direction: column; width: 100%; height: 100%; gap: 10px;">
      
      <!-- Multi-file Tabs Bar -->
      <div style="display: flex; align-items: center; justify-content: space-between; border-bottom: 1px solid #e2e8f0; background: #f8fafc; border: 1px solid #e2e8f0; border-radius: 12px; padding: 8px 12px; flex-wrap: wrap; gap: 8px;">
        <div style="display: flex; align-items: center; gap: 8px; flex-wrap: wrap;">
          <span style="font-size: 0.8rem; font-weight: 800; color: #334155; display: inline-flex; align-items: center; gap: 5px;">
            <i class="fa-solid fa-folder-open" style="color: #107548;"></i> ไฟล์แนบ (${files.length} ไฟล์):
          </span>
          <div style="display: flex; gap: 6px; overflow-x: auto; max-width: 100%; padding-bottom: 2px;">
            ${files.map((f, i) => {
              const ext = (f.ext || '').toLowerCase();
              const icon = ext === 'fprg' ? 'fa-diagram-project' : ['png','jpg','jpeg','webp'].includes(ext) ? 'fa-image' : ext === 'pdf' ? 'fa-file-pdf' : 'fa-file';
              return `
                <button type="button" class="multi-file-tab-btn ${i === 0 ? 'active' : ''}" onclick="window.__currentMultiFileSwitcher(${i})" style="padding: 6px 14px; border-radius: 8px; font-size: 0.82rem; font-weight: 700; border: 1.5px solid ${i === 0 ? '#107548' : '#cbd5e1'}; background: ${i === 0 ? '#107548' : '#ffffff'}; color: ${i === 0 ? '#ffffff' : '#1e293b'}; cursor: pointer; display: inline-flex; align-items: center; gap: 6px; white-space: nowrap; transition: all 0.2s;">
                  <i class="fa-solid ${icon}"></i>
                  <span>${i + 1}. ${escapeHtml(f.name.length > 22 ? f.name.slice(0, 20) + '...' : f.name)}</span>
                </button>
              `;
            }).join('')}
          </div>
        </div>

        <button type="button" onclick="downloadAllSubmissionFiles(window.__currentMultiFiles, '${escapeHtml(sub?.student_name)}', '${escapeHtml(sub?.class_room)}', '${escapeHtml(asgId)}')" class="btn" style="background: linear-gradient(135deg, #107548, #059669); color: white; font-size: 0.8rem; font-weight: 800; padding: 6px 14px; border-radius: 8px; display: inline-flex; align-items: center; gap: 6px; border: none; cursor: pointer; box-shadow: 0 2px 8px rgba(16, 117, 72, 0.25);">
          <i class="fa-solid fa-file-zipper"></i> ดาวน์โหลดทั้งหมด (${files.length} ไฟล์ .zip)
        </button>
      </div>

      <!-- Active File Viewer Area -->
      <div id="multi-file-active-content" style="flex: 1; display: flex; align-items: center; justify-content: center; min-height: 440px;">
      </div>
    </div>
  `;

  updateView(0);
}

function downloadSubmissionFile(fileUrl, studentName, classRoom, asgId, fileInfo) {
  if (!fileUrl) return;

  if (fileUrl.startsWith('http')) {
    window.open(fileUrl, '_blank', 'noopener,noreferrer');
    return;
  }

  try {
    const info = fileInfo || analyzeSubmissionFile(fileUrl);
    const blob = dataUrlToBlob(fileUrl, info.mime);
    const blobUrl = URL.createObjectURL(blob);

    const cleanName = (studentName || 'student')
      .replace(/[^\u0E00-\u0E7Fa-zA-Z0-9_-]/g, '_')
      .replace(/_{2,}/g, '_');
    const cleanRoom = (classRoom || 'm4')
      .replace(/[^\u0E00-\u0E7Fa-zA-Z0-9_-]/g, '_');
    const filename = `${cleanName}_${cleanRoom}_${asgId || 'worksheet'}.${info.ext}`;

    const a = document.createElement('a');
    a.href = blobUrl;
    a.download = filename;
    document.body.appendChild(a);
    a.click();
    document.body.removeChild(a);

    setTimeout(() => URL.revokeObjectURL(blobUrl), 30000);
    showToast(`ดาวน์โหลด ${filename} สำเร็จ!`, 'success');
  } catch (err) {
    console.error('Download error:', err);
    showToast('เกิดข้อผิดพลาดในการดาวน์โหลด: ' + err.message, 'error');
  }
}

async function downloadSubmissionFileById(subId, studentName, classRoom, asgId) {
  let sub = Array.isArray(allSubmissionsGlobalCache) ? allSubmissionsGlobalCache.find(s => s.id === subId) : null;
  let fileUrl = sub?.file_url || submissionFileCache[subId];

  if (fileUrl) {
    const info = analyzeSubmissionFile(fileUrl, sub?.content);
    if (info.isMultiple) {
      downloadAllSubmissionFiles(info.files, studentName || sub?.student_name, classRoom || sub?.class_room, asgId);
    } else {
      downloadSubmissionFile(fileUrl, studentName || sub?.student_name, classRoom || sub?.class_room, asgId, info);
    }
    return;
  }

  showToast('กำลังเตรียมดาวน์โหลดไฟล์...', 'info');
  try {
    const res = await fetch(`${SUPABASE_REST_URL}/submissions?id=eq.${encodeURIComponent(subId)}&select=file_url`, {
      headers: { 'apikey': SUPABASE_ANON_KEY, 'Authorization': `Bearer ${typeof getAuthBearerToken === 'function' ? getAuthBearerToken() : SUPABASE_ANON_KEY}` }
    });
    if (!res.ok) throw new Error('ไม่สามารถดึงข้อมูลไฟล์ได้');
    const data = await res.json();
    fileUrl = data[0]?.file_url;
    if (!fileUrl) {
      showToast('ไม่พบไฟล์แนบสำหรับรายการนี้', 'warning');
      return;
    }
    submissionFileCache[subId] = fileUrl;
    if (sub) sub.file_url = fileUrl;
    const info = analyzeSubmissionFile(fileUrl, sub?.content);
    if (info.isMultiple) {
      downloadAllSubmissionFiles(info.files, studentName || sub?.student_name, classRoom || sub?.class_room, asgId);
    } else {
      downloadSubmissionFile(fileUrl, studentName || sub?.student_name, classRoom || sub?.class_room, asgId, info);
    }
  } catch (err) {
    showToast('เกิดข้อผิดพลาด: ' + err.message, 'error');
  }
}

function openInNewTab(fileUrl, fileInfo) {
  if (fileUrl.startsWith('http')) {
    window.open(fileUrl, '_blank', 'noopener,noreferrer');
    return;
  }
  try {
    const info = fileInfo || analyzeSubmissionFile(fileUrl);
    const blob = dataUrlToBlob(fileUrl, info.mime);
    const blobUrl = URL.createObjectURL(blob);
    window.open(blobUrl, '_blank', 'noopener,noreferrer');
  } catch (e) {
    window.open(fileUrl, '_blank');
  }
}

// In-Browser Instant Work Previewer (Opens modal without requiring download to disk)
async function previewSubmissionWork(subId, studentName, asgId) {
  let sub = Array.isArray(allSubmissionsGlobalCache) ? allSubmissionsGlobalCache.find(s => s.id === subId) : null;
  
  const nameEl = document.getElementById('viewer-student-name');
  const roomEl = document.getElementById('viewer-student-room');
  const badgeEl = document.getElementById('viewer-file-type-badge');
  const asgEl = document.getElementById('viewer-asg-title');
  const areaEl = document.getElementById('viewer-content-area');
  const noteEl = document.getElementById('viewer-student-note');
  const btnDownload = document.getElementById('btn-viewer-download');
  const btnNewTab = document.getElementById('btn-viewer-new-tab');
  const btnGrade = document.getElementById('btn-viewer-grade');

  if (nameEl) nameEl.innerText = studentName || sub?.student_name || 'งานนักเรียน';
  if (roomEl) roomEl.innerText = sub?.class_room || 'ม.4';
  if (asgEl) asgEl.innerText = sub?.assignment_title || asgId || 'ใบงาน';

  if (noteEl) {
    if (sub?.content && sub.content.trim()) {
      noteEl.style.display = 'block';
      noteEl.innerHTML = `<strong>ข้อความจากนักเรียน:</strong> ${escapeHtml(sub.content)}`;
    } else {
      noteEl.style.display = 'none';
    }
  }

  if (areaEl) {
    areaEl.innerHTML = '<div style="color: #94a3b8; font-size: 0.9rem;"><i class="fa-solid fa-circle-notch fa-spin text-2xl mb-2 block text-emerald-400"></i>กำลังโหลดไฟล์งานของนักเรียน...</div>';
  }

  // Handle Teacher Navigation & Integrated Grading Toolbar Setup
  const isTeacher = currentUser && (currentUser.role === 'teacher' || currentUser.role === 'admin');
  const navContainer = document.getElementById('viewer-nav-container');
  const gradingBar = document.getElementById('viewer-teacher-grading-bar');
  const navCounter = document.getElementById('viewer-nav-counter');
  const prevBtn = document.getElementById('btn-viewer-prev');
  const nextBtn = document.getElementById('btn-viewer-next');

  if (isTeacher) {
    // Resolve active navigation list
    if (Array.isArray(window.__teacherCurrentFilteredSubmissions) && window.__teacherCurrentFilteredSubmissions.some(s => s.id === subId)) {
      window.currentViewerSubmissionList = window.__teacherCurrentFilteredSubmissions;
    } else if (Array.isArray(allSubmissionsGlobalCache)) {
      window.currentViewerSubmissionList = allSubmissionsGlobalCache.filter(s => s.status === 'submitted');
      if (window.currentViewerSubmissionList.length === 0) window.currentViewerSubmissionList = [...allSubmissionsGlobalCache];
    } else {
      window.currentViewerSubmissionList = [];
    }

    let foundIdx = window.currentViewerSubmissionList.findIndex(s => s.id === subId);
    if (foundIdx === -1) {
      if (sub) {
        window.currentViewerSubmissionList.push(sub);
        foundIdx = window.currentViewerSubmissionList.length - 1;
      } else {
        foundIdx = 0;
      }
    }
    window.currentViewerSubIndex = foundIdx;

    if (navContainer) navContainer.style.display = 'flex';
    if (navCounter) navCounter.innerText = `${foundIdx + 1} / ${window.currentViewerSubmissionList.length}`;
    if (prevBtn) {
      prevBtn.disabled = foundIdx <= 0;
      prevBtn.style.opacity = foundIdx <= 0 ? '0.4' : '1';
    }
    if (nextBtn) {
      nextBtn.disabled = foundIdx >= window.currentViewerSubmissionList.length - 1;
      nextBtn.style.opacity = foundIdx >= window.currentViewerSubmissionList.length - 1 ? '0.4' : '1';
    }

    if (gradingBar) {
      gradingBar.style.display = 'block';
      const hiddenSubId = document.getElementById('viewer-sub-id');
      const scoreInput = document.getElementById('viewer-inline-score-input');
      const feedbackInput = document.getElementById('viewer-inline-feedback-input');

      if (hiddenSubId) hiddenSubId.value = subId;
      if (scoreInput) scoreInput.value = (sub?.score !== undefined && sub?.score !== null) ? sub.score : 10;
      if (feedbackInput) feedbackInput.value = sub?.feedback || '';

      const currentScore = Number(scoreInput ? scoreInput.value : 10);
      document.querySelectorAll('.quick-score-btn').forEach(btn => {
        if (Number(btn.dataset.score) === currentScore) {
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

    if (btnGrade) btnGrade.style.display = 'none';
  } else {
    if (navContainer) navContainer.style.display = 'none';
    if (gradingBar) gradingBar.style.display = 'none';
    if (btnGrade) btnGrade.style.display = 'none';
  }

  openModal('modal-view-submission-work');

  // Wire up grade button to open grade modal directly
  if (btnGrade) {
    btnGrade.onclick = () => {
      closeModal('modal-view-submission-work');
      openGradeModal(subId, studentName, sub?.score || 10);
    };
  }

  // Fetch file if not in cache
  let fileUrl = sub?.file_url || submissionFileCache[subId];
  if (!fileUrl) {
    try {
      const res = await fetch(`${SUPABASE_REST_URL}/submissions?id=eq.${encodeURIComponent(subId)}&select=file_url`, {
        headers: { 'apikey': SUPABASE_ANON_KEY, 'Authorization': `Bearer ${typeof getAuthBearerToken === 'function' ? getAuthBearerToken() : SUPABASE_ANON_KEY}` }
      });
      if (res.ok) {
        const data = await res.json();
        fileUrl = data[0]?.file_url;
        if (fileUrl) {
          submissionFileCache[subId] = fileUrl;
          if (sub) sub.file_url = fileUrl;
        }
      }
    } catch (e) {
      console.warn('Preview file fetch error:', e);
    }
  }

  if (!fileUrl) {
    if (areaEl) {
      areaEl.innerHTML = `
        <div style="padding: 30px; color: #cbd5e1;">
          <i class="fa-solid fa-file-circle-xmark text-4xl text-amber-400 mb-3 block"></i>
          <h4 style="font-weight: 700; margin-bottom: 6px;">ไม่พบไฟล์แนบ</h4>
          <p style="font-size: 0.85rem; color: #94a3b8;">นักเรียนอาจส่งเฉพาะข้อความคำตอบ หรือส่งงานผ่านลิงก์อื่น</p>
        </div>
      `;
    }
    if (btnDownload) btnDownload.style.display = 'none';
    if (btnNewTab) btnNewTab.style.display = 'none';
    return;
  }

  // Detect MIME & extension
  const fileInfo = analyzeSubmissionFile(fileUrl, sub?.content);

  if (badgeEl) {
    badgeEl.innerText = fileInfo.label;
    badgeEl.style.background = fileInfo.isImage ? 'rgba(16, 185, 129, 0.2)' : fileInfo.isPdf ? 'rgba(239, 68, 68, 0.2)' : 'rgba(2, 132, 199, 0.2)';
    badgeEl.style.color = fileInfo.isImage ? '#6ee7b7' : fileInfo.isPdf ? '#fca5a5' : '#7dd3fc';
  }

  // Setup download button
  if (btnDownload) {
    btnDownload.style.display = 'inline-flex';
    btnDownload.innerHTML = `<i class="fa-solid fa-download"></i> ${fileInfo.isMultiple ? 'โหลดทั้งหมด (.zip)' : `โหลด .${fileInfo.ext}`}`;
    btnDownload.onclick = () => {
      downloadSubmissionFile(fileUrl, studentName || sub?.student_name, sub?.class_room, asgId, fileInfo);
    };
  }

  // Setup new tab button
  if (btnNewTab) {
    btnNewTab.style.display = 'inline-flex';
    btnNewTab.onclick = () => {
      openInNewTab(fileUrl, fileInfo);
    };
  }

  
  // If multi-file, delegate to multi-file renderer!
  if (fileInfo.isMultiple) {
    if (badgeEl) {
      badgeEl.innerText = fileInfo.label;
      badgeEl.style.background = 'rgba(2, 132, 199, 0.2)';
      badgeEl.style.color = '#7dd3fc';
    }
    renderMultiFileViewer(areaEl, fileInfo.files, sub, asgId, btnDownload, btnNewTab);
    return;
  }
// Render preview inside areaEl
  if (areaEl) {
    if (fileInfo.isImage) {
      currentViewerZoom = 100;
      areaEl.innerHTML = `
        <div style="display: flex; flex-direction: column; width: 100%; height: 100%; gap: 10px;">
          <!-- Interactive Zoom Toolbar -->
          <div class="viewer-zoom-toolbar" style="display: flex; align-items: center; justify-content: space-between; flex-wrap: wrap; gap: 8px; background: #f8fafc; border: 1px solid #cbd5e1; border-radius: 10px; padding: 6px 12px;">
            <div style="display: flex; align-items: center; gap: 6px; flex-wrap: wrap;">
              <span style="font-size: 0.78rem; font-weight: 700; color: #475569; display: inline-flex; align-items: center; gap: 4px;">
                <i class="fa-solid fa-magnifying-glass"></i> ขนาดภาพ:
              </span>
              <button type="button" onclick="adjustViewerZoom(-20)" class="btn btn-outline" style="padding: 4px 9px; font-size: 0.76rem; border-radius: 6px; background: #ffffff;" title="ซูมออก (-20%)">
                <i class="fa-solid fa-minus"></i>
              </button>
              <button type="button" onclick="resetViewerZoom()" id="viewer-zoom-label" class="btn btn-outline" style="padding: 4px 10px; font-size: 0.76rem; font-weight: 800; border-radius: 6px; min-width: 58px; background: #ffffff; color: #107548;" title="คลิกเพื่อรีเซ็ตเป็น 100%">
                100%
              </button>
              <button type="button" onclick="adjustViewerZoom(20)" class="btn btn-outline" style="padding: 4px 9px; font-size: 0.76rem; border-radius: 6px; background: #ffffff;" title="ซูมเข้า (+20%)">
                <i class="fa-solid fa-plus"></i>
              </button>
              <button type="button" onclick="setViewerZoomPercent(150)" class="btn btn-outline" style="padding: 4px 10px; font-size: 0.76rem; font-weight: 700; border-radius: 6px; background: #ffffff;" title="ซูม 150% อ่านผังงานชัดเจน">
                150%
              </button>
              <button type="button" onclick="setViewerZoomPercent(200)" class="btn btn-outline" style="padding: 4px 10px; font-size: 0.76rem; font-weight: 700; border-radius: 6px; background: #ffffff;" title="ซูม 200% ชัดพิเศษ">
                200%
              </button>
              <button type="button" onclick="fitViewerImageWidth()" class="btn btn-outline" style="padding: 4px 10px; font-size: 0.76rem; font-weight: 700; border-radius: 6px; background: #ffffff;" title="พอดีความกว้างหน้าจอ">
                <i class="fa-solid fa-arrows-left-right mr-1"></i> พอดีกว้าง
              </button>
            </div>
            <div style="display: flex; align-items: center; gap: 8px;">
              <span style="font-size: 0.72rem; color: #64748b;"><i class="fa-regular fa-hand-pointer mr-1"></i>คลิกที่รูปเพื่อซูมเข้า/ออก</span>
              <button type="button" onclick="openInNewTab('${fileUrl}', { mime: 'image/png' })" class="btn" style="background: #ffffff; color: #0284c7; border: 1px solid #bfdbfe; font-size: 0.76rem; font-weight: 700; padding: 4px 12px; border-radius: 6px;" title="เปิดดูภาพความละเอียดต้นฉบับในแท็บใหม่">
                <i class="fa-solid fa-arrow-up-right-from-square mr-1"></i> ดูภาพต้นฉบับ ↗
              </button>
            </div>
          </div>

          <!-- Image Canvas Container -->
          <div id="viewer-image-scroll-wrap" style="width: 100%; flex: 1; max-height: calc(88vh - 280px); min-height: 480px; overflow: auto; display: flex; justify-content: center; align-items: flex-start; background: #f8fafc; border: 1px solid #cbd5e1; border-radius: 12px; padding: 16px; cursor: zoom-in;" onclick="if(event.target.tagName==='IMG')toggleViewerImageClickZoom();">
            <img id="viewer-active-image" src="${fileUrl}" alt="ผลงานของนักเรียน" style="max-width: 100%; max-height: calc(85vh - 300px); object-fit: contain; border-radius: 8px; box-shadow: 0 4px 16px rgba(0,0,0,0.08); transition: width 0.15s ease, max-width 0.15s ease;" title="คลิกเพื่อซูมขยายขนาดรูป" />
          </div>
        </div>
      `;
    } else if (fileInfo.isPdf) {
      const pdfBlob = dataUrlToBlob(fileUrl, 'application/pdf');
      const pdfBlobUrl = URL.createObjectURL(pdfBlob);
      areaEl.innerHTML = `
        <object data="${pdfBlobUrl}" type="application/pdf" style="width: 100%; height: 65vh; border-radius: 8px; border: none;">
          <div style="color: #cbd5e1; padding: 40px 20px;">
            <i class="fa-solid fa-file-pdf text-4xl text-rose-500 mb-3 block"></i>
            <p style="font-weight: 700; margin-bottom: 8px;">เบราว์เซอร์ไม่รองรับการแสดงตัวอย่าง PDF ในหน้าต่างนี้</p>
            <a href="${pdfBlobUrl}" target="_blank" rel="noopener noreferrer" class="btn btn-primary" style="padding: 8px 18px; display: inline-flex; align-items: center; gap: 6px;">
              <i class="fa-solid fa-arrow-up-right-from-square"></i> คลิกเปิดไฟล์ PDF ในแท็บใหม่
            </a>
          </div>
        </object>
      `;
    } else if (fileInfo.isFprg) {
      let previewCode = '';
      try {
        if (fileUrl.startsWith('data:')) {
          const b64 = fileUrl.split(',')[1];
          if (b64) {
            const decoded = atob(b64);
            if (decoded && (decoded.includes('<flowgorithm') || decoded.includes('<?xml'))) {
              previewCode = decoded.slice(0, 3500);
            }
          }
        }
      } catch (e) {}

      areaEl.innerHTML = `
        <div style="padding: 24px; color: #cbd5e1; max-width: 720px; margin: 0 auto; text-align: center;">
          <div style="width: 76px; height: 76px; border-radius: 20px; background: linear-gradient(135deg, #107548, #059669); color: white; display: inline-flex; align-items: center; justify-content: center; font-size: 2.2rem; margin-bottom: 16px; box-shadow: 0 8px 24px rgba(16, 117, 72, 0.4);">
            <i class="fa-solid fa-diagram-project"></i>
          </div>
          <h4 style="font-size: 1.25rem; font-weight: 800; color: #ffffff; margin-bottom: 6px;">ไฟล์ผังงาน Flowgorithm (.fprg)</h4>
          <p style="font-size: 0.85rem; color: #94a3b8; margin-bottom: 18px; line-height: 1.5;">
            ไฟล์โปรแกรมผังงานต้นฉบับ สามารถดาวน์โหลดไปเปิดรันและทดสอบขั้นตอนวิธี (Step-by-Step Interactive Simulation) ในโปรแกรม Flowgorithm ได้ทันที
          </p>
          <div style="display: flex; justify-content: center; gap: 10px; flex-wrap: wrap; margin-bottom: 20px;">
            <button type="button" onclick="downloadSubmissionFileById('${escapeHtml(sub.id)}', '${escapeHtml(studentName || sub?.student_name)}', '${escapeHtml(sub?.class_room)}', '${escapeHtml(asgId)}')" class="btn btn-primary" style="padding: 10px 24px; font-weight: 700; font-size: 0.9rem; display: inline-flex; align-items: center; gap: 8px; box-shadow: 0 4px 16px rgba(16, 185, 129, 0.35); cursor: pointer;">
              <i class="fa-solid fa-cloud-arrow-down"></i> ดาวน์โหลดไฟล์ .fprg
            </button>
            <a href="flowgorithm-guide.html" target="_blank" class="btn" style="background: rgba(2, 132, 199, 0.15); color: #38bdf8; border: 1.5px solid rgba(16, 117, 72, 0.4); padding: 10px 20px; font-weight: 700; font-size: 0.88rem; display: inline-flex; align-items: center; gap: 6px; text-decoration: none; border-radius: 8px;">
              <i class="fa-solid fa-book-open"></i> คู่มือ Flowgorithm ↗
            </a>
          </div>
          ${previewCode ? `
            <div style="text-align: left; background: #090d16; border: 1px solid #1e293b; border-radius: 12px; padding: 14px; margin-top: 14px;">
              <div style="font-size: 0.72rem; color: var(--text-muted); font-weight: 700; margin-bottom: 8px; display: flex; align-items: center; justify-content: space-between;">
                <span><i class="fa-solid fa-code text-sky-400 mr-1"></i> โครงสร้าง Flowgorithm XML Code:</span>
                <span>(ตัวอย่างเนื้อหาไฟล์ผังงาน)</span>
              </div>
              <pre style="margin: 0; font-family: 'Consolas', monospace; font-size: 0.75rem; color: #a5f3fc; overflow-x: auto; max-height: 240px; line-height: 1.45; white-space: pre-wrap;">${escapeHtml(previewCode)}</pre>
            </div>
          ` : ''}
        </div>
      `;
    } else if (fileInfo.isCode) {
      let decodedCode = '';
      try {
        if (fileUrl.startsWith('data:')) {
          const b64 = fileUrl.split(',')[1];
          if (b64) {
            const binStr = atob(b64);
            const bytes = Uint8Array.from(binStr, ch => ch.charCodeAt(0));
            decodedCode = new TextDecoder('utf-8').decode(bytes).slice(0, 12000);
          }
        }
      } catch (e) {}
      areaEl.innerHTML = `
        <div style="width: 100%; max-width: 820px; margin: 0 auto; text-align: left;">
          <div style="display: flex; align-items: center; justify-content: space-between; margin-bottom: 10px; gap: 8px; flex-wrap: wrap;">
            <span style="font-size: 0.9rem; font-weight: 800; color: #0f172a; display: inline-flex; align-items: center; gap: 6px;">
              <i class="fa-brands fa-python" style="color: #0284c7; font-size: 1.2rem;"></i> ${escapeHtml(fileInfo.label)}
            </span>
            <button type="button" onclick="downloadSubmissionFileById('${escapeHtml(sub.id)}', '${escapeHtml(studentName || sub?.student_name)}', '${escapeHtml(sub?.class_room)}', '${escapeHtml(asgId)}')" class="btn btn-primary" style="padding: 6px 16px; font-size: 0.8rem;">
              <i class="fa-solid fa-download mr-1"></i> ดาวน์โหลดไฟล์โค้ด
            </button>
          </div>
          <pre style="margin: 0; background: #0f172a; color: #e2e8f0; border: 1px solid #334155; border-radius: 12px; padding: 16px; font-family: 'Consolas', 'Courier New', monospace; font-size: 0.84rem; line-height: 1.55; max-height: 58vh; overflow: auto; white-space: pre-wrap;">${escapeHtml(decodedCode || '# ไม่สามารถแสดงตัวอย่างข้อความได้ กรุณากดปุ่มดาวน์โหลด')}</pre>
        </div>
      `;
    } else if (fileInfo.isHttpLink) {
      areaEl.innerHTML = `
        <div style="padding: 40px 20px; color: #cbd5e1;">
          <i class="fa-solid fa-link text-4xl text-sky-400 mb-3 block"></i>
          <h4 style="font-weight: 700; margin-bottom: 8px;">ลิงก์ผลงานภายนอก (${fileInfo.label})</h4>
          <p style="font-size: 0.85rem; color: #94a3b8; margin-bottom: 20px; word-break: break-all; max-width: 500px; margin-left: auto; margin-right: auto;">${escapeHtml(fileUrl)}</p>
          <a href="${escapeHtml(fileUrl)}" target="_blank" rel="noopener noreferrer" class="btn" style="background: #107548; color: white; font-weight: 700; padding: 10px 24px; border-radius: 12px; font-size: 0.9rem; text-decoration: none; display: inline-flex; align-items: center; gap: 8px; box-shadow: 0 4px 15px rgba(16, 117, 72, 0.4);">
            <i class="fa-solid fa-arrow-up-right-from-square"></i> เปิดดูงานใน ${fileInfo.label} (แท็บใหม่) ↗
          </a>
        </div>
      `;
    } else {
      areaEl.innerHTML = `
        <div style="padding: 36px 20px; color: #334155; text-align: center;">
          <i class="fa-solid fa-file-arrow-down text-4xl text-emerald-600 mb-3 block"></i>
          <h4 style="font-weight: 800; color: #0f172a; margin-bottom: 8px;">${escapeHtml(fileInfo.label || 'ไฟล์แนบผลงาน')}</h4>
          <p style="font-size: 0.84rem; color: #64748b; margin-bottom: 18px;">คลิกปุ่มด้านล่างเพื่อดาวน์โหลดไฟล์ผลงานลงเครื่อง</p>
          <button type="button" onclick="downloadSubmissionFileById('${escapeHtml(sub.id)}', '${escapeHtml(studentName || sub?.student_name)}', '${escapeHtml(sub?.class_room)}', '${escapeHtml(asgId)}')" class="btn btn-primary" style="padding: 10px 22px; font-weight: 700;">
            <i class="fa-solid fa-download mr-1"></i> ดาวน์โหลดไฟล์ผลงาน
          </button>
        </div>
      `;
    }
  }
}

// Backward compatibility alias
function openOrDownloadSubmissionFile(subId, studentName, asgId) {
  previewSubmissionWork(subId, studentName, asgId);
}

async function loadAssignmentsData() {
  try {
    let assignments = OFFLINE_ASSIGNMENTS;
    if (!isStaticOrServerlessHost()) {
      try {
        const fetched = await apiFetch('/assignments');
        if (Array.isArray(fetched) && fetched.length > 0) assignments = fetched;
      } catch (e) {}
    }

    const submissions = await fetchAllSubmissions();

    // 1. Render Left Column: Assignments list
    const asgContainer = document.getElementById('assignments-list');
    if (asgContainer) {
      let filteredAssignments = assignments;
      if (currentAssignmentCategory === 'theory') {
        filteredAssignments = assignments.filter(a => a.category === 'theory' || (!a.id.startsWith('asg-flow-') && a.unit !== 'practical'));
      } else if (currentAssignmentCategory === 'practical') {
        filteredAssignments = assignments.filter(a => a.category === 'practical' || a.id.startsWith('asg-flow-') || a.unit === 'practical');
      }

      asgContainer.innerHTML = filteredAssignments.map(asg => {
        const mySub = (currentUser && currentUser.role === 'student') ? submissions.find(s => s.assignment_id === asg.id && isMySubmission(s, currentUser)) : null;
        const wsId = asg.ws_id || (asg.id === 'asg-1' ? 'ws-1-1' : asg.id === 'asg-2' ? 'ws-1-2' : asg.id === 'asg-3' ? 'ws-1-3' : asg.id === 'asg-4' ? 'ws-2-1' : asg.id === 'asg-5' ? 'ws-2-2' : asg.id === 'asg-6' ? 'ws-2-3' : asg.id === 'asg-flow-1' ? 'ws-flow-1' : asg.id === 'asg-flow-2' ? 'ws-flow-2' : asg.id === 'asg-flow-3' ? 'ws-flow-3' : asg.id === 'asg-1-7' ? 'ws-1-7' : 'ws-1-1');

        // Clear status pill for students
        let statusBadgeHtml = '';
        if (currentUser && currentUser.role === 'student') {
          if (!mySub) {
            statusBadgeHtml = `<span style="background: #f1f5f9; color: #475569; border: 1px solid #cbd5e1; font-size: 0.74rem; font-weight: 700; padding: 3px 10px; border-radius: 999px; white-space: nowrap;"><i class="fa-regular fa-circle mr-1"></i>ยังไม่ส่ง</span>`;
          } else if (mySub.status === 'returned' || mySub.status === 'revision_requested') {
            statusBadgeHtml = `<span style="background: #fff7ed; color: #c2410c; border: 1px solid #fdba74; font-size: 0.74rem; font-weight: 700; padding: 3px 10px; border-radius: 999px; white-space: nowrap;"><i class="fa-solid fa-rotate-left mr-1"></i>ส่งกลับแก้ไข</span>`;
          } else if (mySub.status === 'graded') {
            statusBadgeHtml = `<span style="background: #dcfce7; color: #15803d; border: 1px solid #86efac; font-size: 0.74rem; font-weight: 800; padding: 3px 10px; border-radius: 999px; white-space: nowrap;"><i class="fa-solid fa-circle-check mr-1"></i>ตรวจแล้ว ${mySub.score}/${asg.total_points || 10}</span>`;
          } else {
            statusBadgeHtml = `<span style="background: #fefce8; color: #a16207; border: 1px solid #fde047; font-size: 0.74rem; font-weight: 700; padding: 3px 10px; border-radius: 999px; white-space: nowrap;"><i class="fa-solid fa-clock mr-1"></i>ส่งแล้ว • รอครูตรวจ</span>`;
          }
        }

        let actionBtnHtml = '';
        if (!currentUser) {
          actionBtnHtml = `
            <button type="button" onclick="openWorksheetDetail('${wsId}')" class="btn btn-outline" style="font-size: 0.82rem; padding: 8px 14px; font-weight: 700; border-radius: 10px;">
              <i class="fa-solid fa-book-open mr-1"></i> ดูโจทย์
            </button>
            <button type="button" onclick="openLoginModal()" class="btn btn-primary" style="font-size: 0.82rem; padding: 8px 16px; font-weight: 700; border-radius: 10px;">
              <i class="fa-solid fa-arrow-right-to-bracket mr-1"></i> เข้าสู่ระบบเพื่อส่งงาน
            </button>
          `;
        } else if (currentUser.role === 'student') {
          let btnText = 'ส่งงาน';
          let btnStyle = 'background: #107548; color: #ffffff;';
          let btnIcon = 'fa-cloud-arrow-up';

          if (mySub) {
            if (mySub.status === 'returned' || mySub.status === 'revision_requested') {
              btnText = 'ส่งงานใหม่ (แก้ไข)';
              btnStyle = 'background: #ea580c; color: #ffffff;';
              btnIcon = 'fa-rotate-left';
            } else if (mySub.status === 'graded') {
              btnText = 'ส่งงานเพิ่มเติม';
              btnStyle = 'background: #0284c7; color: #ffffff;';
              btnIcon = 'fa-check';
            } else {
              btnText = 'แก้ไข / ส่งใหม่';
              btnStyle = 'background: #059669; color: #ffffff;';
              btnIcon = 'fa-pen-to-square';
            }
          }

          actionBtnHtml = `
            <button type="button" onclick="openWorksheetDetail('${wsId}')" class="btn btn-outline" style="font-size: 0.82rem; padding: 8px 14px; font-weight: 700; border-radius: 10px;">
              <i class="fa-solid fa-book-open mr-1"></i> ดูโจทย์
            </button>
            <button type="button" onclick="openSubmitModal('${asg.id}', '${escapeHtml(asg.title)}')" class="btn" style="${btnStyle} font-size: 0.84rem; padding: 8px 16px; font-weight: 700; border-radius: 10px; box-shadow: 0 2px 8px rgba(0,0,0,0.12);">
              <i class="fa-solid ${btnIcon} mr-1"></i> ${btnText}
            </button>
          `;
        } else {
          // Teacher / Admin
          actionBtnHtml = `
            <button type="button" onclick="openWorksheetDetail('${wsId}')" class="btn btn-outline" style="font-size: 0.82rem; padding: 8px 14px; font-weight: 700; border-radius: 10px;">
              <i class="fa-solid fa-file-signature mr-1"></i> ดูใบงาน / เฉลยครู
            </button>
          `;
        }

        return `
          <div class="student-asg-card">
            <div style="display: flex; align-items: flex-start; justify-content: space-between; gap: 10px; flex-wrap: wrap;">
              <h4 style="color: #0f172a; font-size: 1rem; font-weight: 800; line-height: 1.4; margin: 0; font-family: 'Kanit', sans-serif; flex: 1; min-width: 200px;">${escapeHtml(asg.title)}</h4>
              <div style="display: flex; align-items: center; gap: 6px; flex-wrap: wrap;">
                ${statusBadgeHtml}
                <span style="font-size: 0.74rem; font-weight: 700; color: #107548; background: #ecfdf5; border: 1px solid #a7f3d0; padding: 3px 9px; border-radius: 999px; white-space: nowrap;">
                  เต็ม ${asg.total_points || asg.points || 10} คะแนน
                </span>
              </div>
            </div>
            <p style="color: #475569; font-size: 0.86rem; line-height: 1.55; margin: 8px 0 12px 0;">${escapeHtml(asg.description || asg.desc || '')}</p>
            <div style="display: flex; align-items: center; justify-content: space-between; gap: 10px; flex-wrap: wrap; padding-top: 10px; border-top: 1px solid #f1f5f9;">
              <span style="color: #64748b; font-size: 0.8rem; font-weight: 600;">
                <i class="fa-regular fa-calendar mr-1"></i> กำหนดส่ง: ${escapeHtml(asg.due_date || asg.due || '2026-10-15')}
              </span>
              <div style="display: flex; align-items: center; gap: 8px; flex-wrap: wrap;">
                ${actionBtnHtml}
              </div>
            </div>
          </div>
        `;
      }).join('');
    }

    // 2. Render Right Column: Submissions list (Strict Privacy Check)
    const subContainer = document.getElementById('submissions-list');
    if (!subContainer) return;

    // CASE A: User is NOT logged in (Guest) -> CANNOT view any submissions
    if (!currentUser) {
      subContainer.innerHTML = `
        <div style="text-align: center; padding: 38px 20px; background: var(--surface-color); border: 1.5px dashed var(--border-color); border-radius: 16px;">
          <div style="width: 54px; height: 54px; border-radius: 50%; background: rgba(0, 180, 0, 0.12); color: var(--thairath-green); display: inline-flex; align-items: center; justify-content: center; font-size: 1.45rem; margin-bottom: 12px;">
            <i class="fa-solid fa-lock"></i>
          </div>
          <h5 style="font-size: 0.95rem; font-weight: 800; color: var(--text-main); margin-bottom: 6px;">
            กรุณาเข้าสู่ระบบเพื่อดูประวัติการส่งงาน
          </h5>
          <p style="font-size: 0.8rem; color: var(--text-muted); line-height: 1.55; max-width: 320px; margin: 0 auto 16px;">
            เพื่อความปลอดภัยและความเป็นส่วนตัวของข้อมูล นักเรียนจะสามารถดูได้เฉพาะผลงานและคะแนนของตนเองเท่านั้น
          </p>
          <button onclick="openLoginModal()" class="btn btn-primary" style="font-size: 0.82rem; padding: 8px 18px; border-radius: 10px; font-weight: 700;">
            <i class="fa-solid fa-arrow-right-to-bracket mr-1"></i> เข้าสู่ระบบด้วยรหัสนักเรียน
          </button>
        </div>
      `;
      return;
    }

    // CASE B: User is logged in as Student -> ONLY view their own submissions
    if (currentUser.role === 'student') {
      const mySubmissions = submissions.filter(s => isMySubmission(s, currentUser));

      if (mySubmissions.length === 0) {
        subContainer.innerHTML = `
          <div style="font-size: 0.76rem; color: var(--thairath-green); font-weight: 700; margin-bottom: 12px; background: rgba(0, 180, 0, 0.08); padding: 8px 12px; border-radius: 8px; border: 1px solid var(--border-color);">
            <i class="fa-solid fa-user-check mr-1"></i> บัญชี: ${escapeHtml(currentUser.full_name)} (${currentUser.class_room || 'ม.4'})
          </div>
          <div style="text-align: center; padding: 32px 18px; background: var(--surface-color); border: 1px dashed var(--border-color); border-radius: 16px;">
            <div style="width: 48px; height: 48px; border-radius: 50%; background: rgba(16, 185, 129, 0.1); color: #10b981; display: inline-flex; align-items: center; justify-content: center; font-size: 1.3rem; margin-bottom: 10px;">
              <i class="fa-solid fa-file-circle-plus"></i>
            </div>
            <h6 style="font-size: 0.9rem; font-weight: 800; color: var(--text-main); margin-bottom: 4px;">คุณยังไม่มีประวัติการส่งงาน</h6>
            <p style="font-size: 0.78rem; color: var(--text-muted); margin: 0;">เลือกใบงานทางด้านซ้ายเพื่อแนบไฟล์หรือส่งลิงก์ผลงานของคุณ</p>
          </div>
        `;
        return;
      }

      subContainer.innerHTML = `
        <div style="font-size: 0.76rem; color: var(--thairath-green); font-weight: 700; margin-bottom: 12px; background: rgba(0, 180, 0, 0.08); padding: 8px 12px; border-radius: 8px; border: 1px solid var(--border-color); display: flex; justify-content: space-between; align-items: center;">
          <span><i class="fa-solid fa-user-check mr-1"></i> แสดงเฉพาะผลงานของคุณ: ${escapeHtml(currentUser.full_name)}</span>
          <span style="background: rgba(16, 185, 129, 0.18); padding: 2px 8px; border-radius: 6px;">${mySubmissions.length} รายการ</span>
        </div>
      ` + mySubmissions.map(sub => renderSubmissionCardHtml(sub, assignments)).join('');
      return;
    }

    // CASE C: User is Teacher / Admin -> Can view all submissions for grading
    if (submissions.length === 0) {
      subContainer.innerHTML = `<p class="text-xs text-slate-400 text-center py-6">ยังไม่มีรายการส่งงานในระบบ</p>`;
      return;
    }

    subContainer.innerHTML = `
      <div style="font-size: 0.76rem; color: #b45309; font-weight: 700; margin-bottom: 12px; background: rgba(245, 158, 11, 0.1); padding: 8px 12px; border-radius: 8px; border: 1px solid rgba(245, 158, 11, 0.3); display: flex; justify-content: space-between; align-items: center;">
        <span><i class="fa-solid fa-chalkboard-user mr-1"></i> สิทธิ์ครู/แอดมิน: แสดงผลงานนักเรียนทั้งหมด</span>
        <span style="background: rgba(245, 158, 11, 0.2); padding: 2px 8px; border-radius: 6px;">${submissions.length} รายการ</span>
      </div>
    ` + submissions.map(sub => renderSubmissionCardHtml(sub, assignments)).join('');

  } catch (err) {
    console.error('Assignments load error:', err);
  }
}

// --- PRO MULTI-FILE ASSIGNMENT SUBMISSION & UPLOAD SYSTEM ---
let currentSubmitMode = 'upload';
let currentSelectedFiles = [];
let currentSelectedFile = null; // backward compatibility

function switchSubmitMode(mode) {
  currentSubmitMode = mode;
  const tabUpload = document.getElementById('tab-mode-upload');
  const tabLink = document.getElementById('tab-mode-link');
  const secUpload = document.getElementById('section-submit-upload');
  const secLink = document.getElementById('section-submit-link');

  if (mode === 'upload') {
    if (tabUpload) tabUpload.classList.add('active');
    if (tabLink) tabLink.classList.remove('active');
    if (secUpload) secUpload.style.display = 'block';
    if (secLink) secLink.style.display = 'none';
  } else {
    if (tabLink) tabLink.classList.add('active');
    if (tabUpload) tabUpload.classList.remove('active');
    if (secLink) secLink.style.display = 'block';
    if (secUpload) secUpload.style.display = 'none';
  }
}

function handleFileSelect(event) {
  const files = event.target.files;
  if (files && files.length > 0) {
    addUploadFiles(Array.from(files));
  }
  event.target.value = '';
}

function handleDragOver(event) {
  event.preventDefault();
  const dz = document.getElementById('dropzone');
  if (dz) dz.classList.add('dragover');
}

function handleDragLeave(event) {
  event.preventDefault();
  const dz = document.getElementById('dropzone');
  if (dz) dz.classList.remove('dragover');
}

function handleDrop(event) {
  event.preventDefault();
  const dz = document.getElementById('dropzone');
  if (dz) dz.classList.remove('dragover');
  const files = event.dataTransfer && event.dataTransfer.files;
  if (files && files.length > 0) {
    addUploadFiles(Array.from(files));
  }
}

function addUploadFiles(newFiles) {
  let addedCount = 0;
  for (const file of newFiles) {
    if (file.size > 25 * 1024 * 1024) {
      showToast(`ไฟล์ "${file.name}" มีขนาดใหญ่เกิน 25MB`, 'error');
      continue;
    }
    const isDup = currentSelectedFiles.some(f => f.name === file.name && f.size === file.size);
    if (!isDup) {
      currentSelectedFiles.push(file);
      addedCount++;
    }
  }
  currentSelectedFile = currentSelectedFiles[0] || null;
  renderSelectedFilesList();
  if (addedCount > 0) {
    showToast(`แนบไฟล์สำเร็จ ${addedCount} ไฟล์ (รวมทั้งหมด ${currentSelectedFiles.length} ไฟล์)`, 'success');
  }
}

function removeSelectedFile(index) {
  if (index >= 0 && index < currentSelectedFiles.length) {
    const removed = currentSelectedFiles.splice(index, 1);
    currentSelectedFile = currentSelectedFiles[0] || null;
    renderSelectedFilesList();
    if (removed[0]) {
      showToast(`นำไฟล์ "${removed[0].name}" ออกแล้ว`, 'info');
    }
  }
}

function clearSelectedFiles() {
  currentSelectedFiles = [];
  currentSelectedFile = null;
  const input = document.getElementById('submit-file-input');
  if (input) input.value = '';
  renderSelectedFilesList();
}

function clearSelectedFile() {
  clearSelectedFiles();
}

function renderSelectedFilesList() {
  const container = document.getElementById('selected-files-container');
  const listEl = document.getElementById('selected-files-list');
  const countBadge = document.getElementById('selected-files-count-badge');

  if (!container || !listEl) return;

  if (currentSelectedFiles.length === 0) {
    container.style.display = 'none';
    listEl.innerHTML = '';
    return;
  }

  container.style.display = 'block';

  let totalBytes = 0;
  listEl.innerHTML = currentSelectedFiles.map((file, idx) => {
    totalBytes += file.size;
    const sizeStr = file.size < 1024 * 1024 
      ? (file.size / 1024).toFixed(1) + ' KB' 
      : (file.size / (1024 * 1024)).toFixed(2) + ' MB';

    const ext = (file.name.split('.').pop() || '').toLowerCase();
    let iconClass = 'fa-file-lines text-slate-400';
    let iconBg = 'rgba(100, 116, 139, 0.15)';
    if (ext === 'fprg') {
      iconClass = 'fa-diagram-project text-blue-500';
      iconBg = 'rgba(2, 132, 199, 0.15)';
    } else if (ext === 'py' || ext === 'ipynb') {
      iconClass = 'fa-code text-sky-600';
      iconBg = 'rgba(2, 132, 199, 0.15)';
    } else if (['png', 'jpg', 'jpeg', 'webp', 'gif'].includes(ext)) {
      iconClass = 'fa-file-image text-emerald-500';
      iconBg = 'rgba(16, 185, 129, 0.15)';
    } else if (ext === 'pdf') {
      iconClass = 'fa-file-pdf text-rose-500';
      iconBg = 'rgba(239, 68, 68, 0.15)';
    } else if (['zip', 'rar', '7z'].includes(ext)) {
      iconClass = 'fa-file-zipper text-amber-500';
      iconBg = 'rgba(245, 158, 11, 0.15)';
    }

    return `
      <div style="display: flex; align-items: center; justify-content: space-between; background: var(--surface-color); border: 1px solid var(--border-color); border-radius: 10px; padding: 8px 12px; gap: 10px;">
        <div style="display: flex; align-items: center; gap: 10px; overflow: hidden; flex: 1;">
          <div style="width: 32px; height: 32px; border-radius: 8px; background: ${iconBg}; display: flex; align-items: center; justify-content: center; flex-shrink: 0; font-size: 1rem;">
            <i class="fa-solid ${iconClass}"></i>
          </div>
          <div style="overflow: hidden; text-align: left; flex: 1;">
            <div style="font-weight: 700; font-size: 0.84rem; color: var(--text-main); white-space: nowrap; text-overflow: ellipsis; overflow: hidden;" title="${escapeHtml(file.name)}">
              ${escapeHtml(file.name)}
            </div>
            <div style="font-size: 0.72rem; color: var(--text-subtle);">
              ${sizeStr} • <span style="text-transform: uppercase; font-weight: 600;">${escapeHtml(ext)}</span>
            </div>
          </div>
        </div>
        <button type="button" onclick="removeSelectedFile(${idx})" style="background: none; border: none; cursor: pointer; padding: 6px; color: #ef4444; border-radius: 6px; transition: background 0.2s;" title="ลบไฟล์นี้">
          <i class="fa-solid fa-trash-can" style="font-size: 0.95rem;"></i>
        </button>
      </div>
    `;
  }).join('');

  const totalStr = totalBytes < 1024 * 1024 
    ? (totalBytes / 1024).toFixed(1) + ' KB' 
    : (totalBytes / (1024 * 1024)).toFixed(2) + ' MB';

  if (countBadge) {
    countBadge.innerHTML = `<i class="fa-solid fa-paperclip mr-1"></i> แนบแล้ว ${currentSelectedFiles.length} ไฟล์ (ขนาดรวม ${totalStr})`;
  }
}

// Helper: detect if a File is an image (handles iOS/iPadOS where file.type can be empty)
function isImageUploadFile(file) {
  if (!file) return false;
  if (file.type && file.type.toLowerCase().startsWith('image/')) return true;
  const name = (file.name || '').toLowerCase();
  return /\.(jpe?g|png|webp|gif|bmp|heic|heif)$/i.test(name);
}

// Helper: safely persist lightweight submission metadata to localStorage (never store huge base64 blobs -> prevents iOS QuotaExceededError!)
function safeSaveSubmissionToLocalStorage(record) {
  try {
    let localSubs = [];
    try {
      localSubs = JSON.parse(localStorage.getItem('csm4_submissions') || '[]');
      if (!Array.isArray(localSubs)) localSubs = [];
    } catch (e) {
      localSubs = [];
    }

    // Strip any previously bloated base64 blobs from older cache entries so mobile Safari quota stays clean
    const stripHeavyFileUrl = (item) => {
      if (!item || typeof item !== 'object') return item;
      const copy = { ...item };
      if (typeof copy.file_url === 'string' && copy.file_url.length > 4000 && !copy.file_url.startsWith('http')) {
        copy.file_url = null;
        copy.has_file = true;
      }
      return copy;
    };

    localSubs = localSubs.map(stripHeavyFileUrl);
    const lightRecord = stripHeavyFileUrl(record);

    const existIdx = localSubs.findIndex(s => s.id === lightRecord.id);
    if (existIdx >= 0) {
      localSubs[existIdx] = { ...localSubs[existIdx], ...lightRecord };
    } else {
      localSubs.unshift(lightRecord);
    }

    // Keep latest 60 metadata records max
    if (localSubs.length > 60) localSubs = localSubs.slice(0, 60);
    localStorage.setItem('csm4_submissions', JSON.stringify(localSubs));
  } catch (storageErr) {
    console.warn('localStorage metadata cache skipped (quota/private mode):', storageErr);
    try {
      // Attempt cleanup of bloated key if quota was exceeded
      localStorage.removeItem('csm4_submissions');
    } catch (e) {}
  }
}

// Mobile/iOS-safe Client-side image compressor (uses ObjectURL + frees canvas memory for iOS Safari)
async function compressImageFile(file, maxDimension = 1400, quality = 0.78) {
  return new Promise((resolve) => {
    let objectUrl = '';
    let settled = false;
    const finish = (val) => {
      if (settled) return;
      settled = true;
      if (objectUrl) {
        try { URL.revokeObjectURL(objectUrl); } catch (e) {}
      }
      resolve(val);
    };

    // Guard against stuck decoders on mobile
    const timer = setTimeout(() => {
      readFileAsDataUrl(file).then(finish).catch(() => finish(''));
    }, 15000);

    try {
      objectUrl = URL.createObjectURL(file);
      const img = new Image();
      img.onload = () => {
        clearTimeout(timer);
        let canvas = null;
        try {
          let width = img.naturalWidth || img.width;
          let height = img.naturalHeight || img.height;

          if (!width || !height) {
            readFileAsDataUrl(file).then(finish).catch(() => finish(''));
            return;
          }

          if (width > maxDimension || height > maxDimension) {
            if (width > height) {
              height = Math.round((height * maxDimension) / width);
              width = maxDimension;
            } else {
              width = Math.round((width * maxDimension) / height);
              height = maxDimension;
            }
          }

          canvas = document.createElement('canvas');
          canvas.width = width;
          canvas.height = height;
          const ctx = canvas.getContext('2d');
          // Fill white background (handles transparent PNGs converted to JPEG cleanly)
          ctx.fillStyle = '#ffffff';
          ctx.fillRect(0, 0, width, height);
          ctx.drawImage(img, 0, 0, width, height);

          const dataUrl = canvas.toDataURL('image/jpeg', quality);
          // Explicitly release iOS Safari canvas backing memory
          canvas.width = 0;
          canvas.height = 0;
          finish(dataUrl);
        } catch (canvasErr) {
          console.warn('Canvas compress fallback:', canvasErr);
          if (canvas) { try { canvas.width = 0; canvas.height = 0; } catch (e) {} }
          readFileAsDataUrl(file).then(finish).catch(() => finish(''));
        }
      };
      img.onerror = () => {
        clearTimeout(timer);
        // Fallback for non-canvas formats (e.g. raw HEIC on browsers without HEIC canvas decode)
        readFileAsDataUrl(file).then(finish).catch(() => finish(''));
      };
      img.src = objectUrl;
    } catch (err) {
      clearTimeout(timer);
      readFileAsDataUrl(file).then(finish).catch(() => finish(''));
    }
  });
}

function readFileAsDataUrl(file) {
  return new Promise((resolve, reject) => {
    const reader = new FileReader();
    reader.onload = () => resolve(reader.result);
    reader.onerror = () => reject(new Error('ไม่สามารถอ่านไฟล์จากอุปกรณ์ได้ กรุณาลองเลือกไฟล์ใหม่อีกครั้ง'));
    reader.readAsDataURL(file);
  });
}

// Helper: POST submission to Supabase with timeout + 1 auto-retry for mobile networks
async function postSubmissionToSupabase(submissionRecord, progressTextEl) {
  const payloadStr = JSON.stringify(submissionRecord);
  const maxAttempts = 2;
  let lastError = null;

  for (let attempt = 1; attempt <= maxAttempts; attempt++) {
    const controller = typeof AbortController !== 'undefined' ? new AbortController() : null;
    const timeoutId = controller ? setTimeout(() => controller.abort(), 45000) : null;
    try {
      if (progressTextEl && attempt > 1) {
        progressTextEl.innerText = 'กำลังลองเชื่อมต่อส่งงานอีกครั้ง...';
      }
      const sbRes = await fetch(`${SUPABASE_REST_URL}/submissions`, {
        method: 'POST',
        headers: {
          'apikey': SUPABASE_ANON_KEY,
          'Authorization': `Bearer ${typeof getAuthBearerToken === 'function' ? getAuthBearerToken() : SUPABASE_ANON_KEY}`,
          'Content-Type': 'application/json',
          'Prefer': 'return=minimal,resolution=merge-duplicates'
        },
        body: payloadStr,
        signal: controller ? controller.signal : undefined
      });
      if (timeoutId) clearTimeout(timeoutId);

      if (sbRes.ok) {
        return { ok: true, status: sbRes.status };
      }

      const errText = await sbRes.text().catch(() => '');
      let errMsg = '';
      try { errMsg = JSON.parse(errText).message || ''; } catch (e) { errMsg = errText.slice(0, 120); }
      lastError = { status: sbRes.status, message: errMsg };
      console.warn(`⚠️ Supabase REST API attempt ${attempt}:`, sbRes.status, errMsg);

      // Don't retry client payload errors (413 / 400)
      if (sbRes.status === 413 || sbRes.status === 400) {
        return { ok: false, status: sbRes.status, message: errMsg };
      }
    } catch (sbErr) {
      if (timeoutId) clearTimeout(timeoutId);
      lastError = { status: 0, message: sbErr.name === 'AbortError' ? 'TIMEOUT' : (sbErr.message || 'NETWORK_ERROR') };
      console.warn(`⚠️ Supabase fetch error attempt ${attempt}:`, lastError);
    }

    if (attempt < maxAttempts) {
      await new Promise(r => setTimeout(r, 1500));
    }
  }
  return { ok: false, status: lastError?.status || 0, message: lastError?.message || 'NETWORK_ERROR' };
}

function checkDriveUrl(url) {
  const alertBox = document.getElementById('drive-perm-alert');
  if (!alertBox) return;
  const isDrive = /drive\.google\.com|docs\.google\.com/i.test(url);
  alertBox.style.display = isDrive ? 'block' : 'none';
}

function openSubmitModal(asgId, title) {
  if (!currentUser) {
    showToast('กรุณาเข้าสู่ระบบด้วยบัญชีนักเรียนก่อนส่งงาน', 'warning');
    openLoginModal();
    return;
  }
  if (currentUser.role !== 'student') {
    showToast('บัญชีผู้สอน/แอดมินไม่สามารถส่งงานได้ กรุณาเข้าสู่ระบบด้วยบัญชีนักเรียน', 'info');
    return;
  }

  document.getElementById('submit-asg-id').value = asgId;
  const modalTitle = document.getElementById('modal-asg-title');
  if (modalTitle) modalTitle.innerText = `ยื่นส่งงาน: ${title}`;
  
  const userInfoText = document.getElementById('submit-user-info-text');
  if (userInfoText && currentUser) {
    const rawName = currentUser.full_name || currentUser.username || 'นักเรียน';
    const roomStr = currentUser.class_room ? `(${currentUser.class_room})` : '';
    const cleanDisplay = (roomStr && rawName.includes(roomStr)) ? rawName : `${rawName} ${roomStr}`.trim();
    userInfoText.innerText = `ผู้ส่งงาน: ${cleanDisplay}`;
  }

  // Reset form states
  clearSelectedFile();
  const urlInput = document.getElementById('submit-file-url');
  if (urlInput) urlInput.value = '';
  const contentInput = document.getElementById('submit-content');
  if (contentInput) contentInput.value = '';
  const driveAlert = document.getElementById('drive-perm-alert');
  if (driveAlert) driveAlert.style.display = 'none';
  const progressWrap = document.getElementById('upload-progress-wrap');
  if (progressWrap) progressWrap.style.display = 'none';

  switchSubmitMode('upload');
  openModal('modal-submit-assignment');
}

async function doSubmitAssignment() {
  const assignment_id = document.getElementById('submit-asg-id').value;
  const contentInput = document.getElementById('submit-content');
  let content = contentInput ? contentInput.value.trim() : '';
  const submitBtn = document.getElementById('btn-submit-work');
  const progressWrap = document.getElementById('upload-progress-wrap');
  const progressBar = document.getElementById('upload-progress-bar');
  const progressPct = document.getElementById('upload-progress-pct');
  const progressText = document.getElementById('upload-progress-text');

  let file_url = '';

  // 1. Process File Upload or Link Mode
  if (currentSubmitMode === 'upload') {
    if (currentSelectedFiles.length === 0 && !content) {
      showToast('กรุณาเลือกไฟล์ที่ต้องการส่ง หรือพิมพ์รายละเอียดงาน', 'error');
      return;
    }

    if (currentSelectedFiles.length > 0) {
      try {
        if (submitBtn) {
          submitBtn.disabled = true;
          submitBtn.innerHTML = '<i class="fa-solid fa-circle-notch fa-spin mr-1"></i> กำลังเตรียมไฟล์...';
        }
        if (progressWrap) progressWrap.style.display = 'block';

        const encodeSelectedFiles = async (maxDim, quality) => {
          const records = [];
          const total = currentSelectedFiles.length;
          for (let i = 0; i < total; i++) {
            const file = currentSelectedFiles[i];
            const pct = Math.round(((i + 0.5) / total) * 80);
            if (progressBar) progressBar.style.width = pct + '%';
            if (progressPct) progressPct.innerText = pct + '%';
            const isImg = isImageUploadFile(file);
            if (progressText) {
              progressText.innerText = isImg
                ? `กำลังย่อขนาดรูปภาพ (${i + 1}/${total}): ${file.name}`
                : `กำลังเตรียมไฟล์ (${i + 1}/${total}): ${file.name}`;
            }

            let fileDataUrl = '';
            // Compress any image > 300KB, or any image when submitting multiple files (crucial for iPhone/iPad!)
            const shouldCompress = isImg && (file.size > 300 * 1024 || total > 1 || maxDim < 1400);
            if (shouldCompress) {
              fileDataUrl = await compressImageFile(file, maxDim, quality);
            } else {
              fileDataUrl = await readFileAsDataUrl(file);
            }

            if (!fileDataUrl) {
              throw new Error(`ไม่สามารถอ่านไฟล์ "${file.name}" ได้ กรุณาลองเลือกไฟล์ใหม่อีกครั้ง`);
            }

            const finalExt = (shouldCompress && fileDataUrl.startsWith('data:image/jpeg'))
              ? 'jpg'
              : (file.name.split('.').pop() || '').toLowerCase();
            const finalType = (shouldCompress && fileDataUrl.startsWith('data:image/jpeg'))
              ? 'image/jpeg'
              : (file.type || 'application/octet-stream');

            records.push({
              name: file.name,
              size: Math.round((fileDataUrl.length * 3) / 4),
              type: finalType,
              ext: finalExt,
              url: fileDataUrl
            });
          }
          return records;
        };

        let fileRecords = await encodeSelectedFiles(1400, 0.78);
        let candidateUrl = fileRecords.length === 1 ? fileRecords[0].url : JSON.stringify(fileRecords);

        // If payload is still > 4.2MB and contains images, auto re-compress more tightly for mobile reliability
        const hasAnyImages = currentSelectedFiles.some(isImageUploadFile);
        if (candidateUrl.length > 4.2 * 1024 * 1024 && hasAnyImages) {
          if (progressText) progressText.innerText = 'ไฟล์ภาพมีขนาดใหญ่ กำลังบีบอัดเพิ่มเติมเพื่อให้ส่งผ่านมือถือได้เร็วขึ้น...';
          fileRecords = await encodeSelectedFiles(1024, 0.62);
          candidateUrl = fileRecords.length === 1 ? fileRecords[0].url : JSON.stringify(fileRecords);
        }

        // Guard against oversized non-image files (e.g., huge 10MB+ GoodNotes PDFs)
        if (candidateUrl.length > 8.5 * 1024 * 1024) {
          const mb = (candidateUrl.length / (1024 * 1024)).toFixed(1);
          throw new Error(`ขนาดไฟล์รวมใหญ่เกินไป (${mb} MB) แนะนำให้แยกส่ง หรืออัปโหลดลง Google Drive แล้วส่งผ่านแท็บ "2. แนบลิงก์"`);
        }

        if (progressBar) progressBar.style.width = '90%';
        if (progressPct) progressPct.innerText = '90%';
        if (progressText) progressText.innerText = 'เตรียมไฟล์เสร็จแล้ว กำลังส่งขึ้นระบบ...';

        file_url = candidateUrl;
        if (fileRecords.length === 1) {
          const fileNote = `[ไฟล์แนบ: ${fileRecords[0].name} (${(fileRecords[0].size / 1024).toFixed(1)} KB)]`;
          if (!content) content = `ส่งไฟล์ผลงาน ${fileNote}`;
          else if (!content.includes(fileRecords[0].name)) content = `${content}\n${fileNote}`;
        } else {
          const fileNotes = fileRecords.map((f, i) => `${i + 1}) ${f.name} (${(f.size / 1024).toFixed(1)} KB)`).join('\n');
          const summaryNote = `[ไฟล์แนบทั้งหมด ${fileRecords.length} ไฟล์]:\n${fileNotes}`;
          if (!content) content = summaryNote;
          else content = `${content}\n\n${summaryNote}`;
        }

      } catch (uploadErr) {
        console.error('File process error:', uploadErr);
        showToast(uploadErr.message || 'เกิดข้อผิดพลาดในการเตรียมไฟล์ กรุณาลองใหม่อีกครั้ง', 'error', 6500);
        if (submitBtn) {
          submitBtn.disabled = false;
          submitBtn.innerHTML = '<i class="fa-solid fa-paper-plane mr-1"></i> ยืนยันการส่งงาน';
        }
        if (progressWrap) progressWrap.style.display = 'none';
        return;
      }
    }
  } else {
    // Mode Link
    const urlInput = document.getElementById('submit-file-url');
    file_url = urlInput ? urlInput.value.trim() : '';
    if (!file_url && !content) {
      showToast('กรุณากรอกลิงก์ผลงาน หรือพิมพ์คำอธิบายงาน', 'error');
      return;
    }
  }

  // 2. Build Submission Record
  try {
    if (submitBtn) {
      submitBtn.disabled = true;
      submitBtn.innerHTML = '<i class="fa-solid fa-circle-notch fa-spin mr-1"></i> กำลังส่งงานเข้าระบบ...';
    }
    if (progressWrap && currentSelectedFiles.length > 0) {
      progressWrap.style.display = 'block';
      if (progressBar) progressBar.style.width = '95%';
      if (progressPct) progressPct.innerText = '95%';
      if (progressText) progressText.innerText = 'กำลังบันทึกผลงานลงฐานข้อมูลออนไลน์...';
    }

    const studentUser = currentUser || {};
    const studentId = studentUser.id || studentUser.student_id || studentUser.username || '10001';
    let studentName = studentUser.full_name || studentUser.real_name || 'นักเรียน';
    const classRoom = studentUser.class_room || 'ม.4/1';
    if (classRoom && studentName.includes(`(${classRoom})`)) {
      studentName = studentName.replace(`(${classRoom})`, '').trim();
    }
    const subId = `sub-${studentId}-${assignment_id}`;

    const submissionRecord = {
      id: subId,
      assignment_id: assignment_id,
      student_id: String(studentId),
      student_name: studentName,
      class_room: classRoom,
      content: content || 'ส่งงานผ่านระบบออนไลน์',
      file_url: file_url || null,
      status: 'submitted',
      submitted_at: new Date().toISOString()
    };

    // 3. Direct Upsert to Supabase Cloud REST API (return=minimal + timeout + auto-retry)
    const sbResult = await postSubmissionToSupabase(submissionRecord, progressText);
    let savedToServer = sbResult.ok;

    // 4. Also call local server endpoint if running on localhost/http
    if (!isStaticOrServerlessHost()) {
      try {
        await apiFetch('/submissions', 'POST', {
          assignment_id,
          content: submissionRecord.content,
          file_url: submissionRecord.file_url
        });
        savedToServer = true;
      } catch (e) {}
    }

    if (!savedToServer) {
      if (sbResult.status === 413) {
        throw new Error('ขนาดไฟล์ใหญ่เกินไป กรุณาลดขนาดไฟล์หรือส่งเป็นลิงก์ Google Drive ในแท็บ "2. แนบลิงก์"');
      } else if (sbResult.message === 'TIMEOUT') {
        throw new Error('การอัปโหลดใช้เวลานานเกินไป (อินเทอร์เน็ตช้าหรือไฟล์ใหญ่) กรุณาลองกดส่งอีกครั้ง');
      } else if (!navigator.onLine) {
        throw new Error('ไม่มีการเชื่อมต่ออินเทอร์เน็ต กรุณาเชื่อมต่อ Wi-Fi หรือ 4G/5G แล้วกดส่งงานอีกครั้ง');
      } else {
        throw new Error('ไม่สามารถเชื่อมต่อระบบบันทึกงานได้ชั่วคราว กรุณากดยืนยันส่งงานอีกครั้ง');
      }
    }

    if (progressBar) progressBar.style.width = '100%';
    if (progressPct) progressPct.innerText = '100%';
    if (progressText) progressText.innerText = 'ส่งงานสำเร็จ!';

    // 5. Persist full file in RAM cache and ONLY lightweight metadata in localStorage (prevents iOS QuotaExceededError!)
    submissionFileCache[subId] = file_url;
    safeSaveSubmissionToLocalStorage(submissionRecord);

    // Update global memory array
    if (Array.isArray(allSubmissionsGlobalCache)) {
      const gIdx = allSubmissionsGlobalCache.findIndex(s => s.id === subId);
      if (gIdx >= 0) {
        allSubmissionsGlobalCache[gIdx] = { ...allSubmissionsGlobalCache[gIdx], ...submissionRecord, has_file: Boolean(file_url) };
      } else {
        allSubmissionsGlobalCache.unshift({ ...submissionRecord, has_file: Boolean(file_url) });
      }
    }

    // UI feedback + Centered Proof Popup Modal (so students on phone/iPad clearly see confirmation!)
    const fileCount = currentSelectedFiles.length;
    const matchedAsgObj = OFFLINE_ASSIGNMENTS.find(a => a.id === assignment_id);
    const asgDisplayTitle = matchedAsgObj ? matchedAsgObj.title : (document.getElementById('modal-asg-title')?.innerText.replace(/^ยื่นส่งงาน:\s*/, '') || assignment_id);
    const filesSummary = currentSubmitMode === 'link'
      ? `แนบลิงก์ (${file_url ? file_url.slice(0, 42) + (file_url.length > 42 ? '...' : '') : 'ข้อความ'})`
      : (fileCount > 1
          ? `แนบไฟล์ทั้งหมด ${fileCount} ไฟล์`
          : (fileCount === 1 ? currentSelectedFiles[0].name : 'ส่งคำอธิบาย/ข้อความ'));

    closeModal('modal-submit-assignment');
    showSubmitSuccessModal({
      studentName: `${studentName} (${classRoom})`,
      asgTitle: asgDisplayTitle,
      filesSummary,
      submittedAt: submissionRecord.submitted_at
    });

    // Refresh assignments/submissions tab if active
    if (activeTab === 'assignments') {
      loadAssignmentsData();
      loadSubmissionsData();
    }
    if (currentUser && currentUser.role === 'teacher') {
      loadTeacherSubmissions();
    }

  } catch (err) {
    console.error('Submit error:', err);
    showToast('เกิดข้อผิดพลาดในการส่งงาน: ' + (err.message || 'กรุณาลองใหม่อีกครั้ง'), 'error', 6500);
  } finally {
    if (submitBtn) {
      submitBtn.disabled = false;
      submitBtn.innerHTML = '<i class="fa-solid fa-paper-plane mr-1"></i> ยืนยันการส่งงาน';
    }
    if (progressWrap) progressWrap.style.display = 'none';
  }
}

function showSubmitSuccessModal({ studentName, asgTitle, filesSummary, submittedAt }) {
  const modal = document.getElementById('modal-submit-success');
  if (!modal) {
    showToast('ส่งงานเรียบร้อยแล้ว! ผลงานถูกบันทึกลงระบบแล้ว', 'success');
    return;
  }
  const elStudent = document.getElementById('success-sub-student');
  const elTitle = document.getElementById('success-sub-title');
  const elFiles = document.getElementById('success-sub-files');
  const elTime = document.getElementById('success-sub-time');

  if (elStudent) elStudent.innerText = studentName || '-';
  if (elTitle) elTitle.innerText = asgTitle || '-';
  if (elFiles) elFiles.innerText = filesSummary || '-';
  if (elTime) {
    try {
      const d = new Date(submittedAt || Date.now());
      elTime.innerText = d.toLocaleString('th-TH', {
        year: 'numeric', month: 'short', day: 'numeric',
        hour: '2-digit', minute: '2-digit'
      }) + ' น.';
    } catch (e) {
      elTime.innerText = 'เมื่อสักครู่';
    }
  }
  openModal('modal-submit-success');
}

function closeSubmitSuccessModal() {
  closeModal('modal-submit-success');
  if (activeTab !== 'assignments') {
    switchTab('assignments');
  }
}

function openGradeModal(subId, studentName, currentScore) {
  document.getElementById('grade-sub-id').value = subId;
  document.getElementById('grade-student-name').innerText = studentName;
  document.getElementById('grade-score-input').value = (currentScore !== undefined && currentScore !== null && currentScore !== '') ? currentScore : 10;
  
  const sub = Array.isArray(allSubmissionsGlobalCache) ? allSubmissionsGlobalCache.find(s => s.id === subId) : null;
  const asgEl = document.getElementById('grade-assignment-title');
  const contentEl = document.getElementById('grade-student-content');
  const fileContainer = document.getElementById('grade-file-action-container');
  const feedbackInput = document.getElementById('grade-feedback-input');

  if (feedbackInput) {
    feedbackInput.value = sub?.feedback || '';
  }

  if (sub) {
    if (asgEl) asgEl.innerText = sub.assignment_title || sub.assignment_id || 'ใบงาน';
    if (contentEl) contentEl.innerText = sub.content || '(ไม่มีข้อความเพิ่มเติม)';
    if (fileContainer) {
      const fileInfo = analyzeSubmissionFile(sub?.file_url, sub?.content);
      if (sub.file_url && sub.file_url.startsWith('http')) {
        fileContainer.innerHTML = `
          <a href="${escapeHtml(sub.file_url)}" target="_blank" rel="noopener noreferrer" class="btn" style="background: #107548; color: white; font-size: 0.8rem; padding: 7px 14px; text-decoration: none; display: inline-flex; align-items: center; gap: 6px; border-radius: 8px;">
            <i class="fa-solid fa-arrow-up-right-from-square"></i> เปิดดูไฟล์งานใน ${fileInfo.label} ↗
          </a>
        `;
      } else {
        fileContainer.innerHTML = `
          <div style="display: flex; gap: 8px; flex-wrap: wrap;">
            <button type="button" onclick="previewSubmissionWork('${escapeHtml(sub.id)}', '${escapeHtml(sub.student_name)}', '${escapeHtml(sub.assignment_id)}')" class="btn" style="background: #10b981; color: white; font-size: 0.8rem; padding: 7px 14px; display: inline-flex; align-items: center; gap: 6px; border-radius: 8px; border: none; cursor: pointer;">
              <i class="fa-solid fa-eye"></i> ${fileInfo.isMultiple ? `เปิดดูผลงาน (${fileInfo.filesCount} ไฟล์)` : `เปิดดูผลงาน (${fileInfo.ext.toUpperCase()})`}
            </button>
            <button type="button" onclick="downloadSubmissionFileById('${escapeHtml(sub.id)}', '${escapeHtml(sub.student_name)}', '${escapeHtml(sub.class_room)}', '${escapeHtml(sub.assignment_id)}')" class="btn btn-outline" style="font-size: 0.8rem; padding: 7px 12px; display: inline-flex; align-items: center; gap: 6px; border-radius: 8px; cursor: pointer;">
              <i class="fa-solid fa-download"></i> โหลด .${fileInfo.ext}
            </button>
          </div>
        `;
      }
    }
  }

  openModal('modal-grade-submission');
}

async function doGradeSubmission() {
  const submission_id = document.getElementById('grade-sub-id').value;
  const scoreRaw = document.getElementById('grade-score-input').value.trim();
  const feedback = document.getElementById('grade-feedback-input').value.trim();

  if (!submission_id) return;

  if (scoreRaw === '' || isNaN(scoreRaw) || Number(scoreRaw) < 0 || Number(scoreRaw) > 20) {
    showToast('กรุณากรอกคะแนนประเมินที่ถูกต้อง (0 - 20 คะแนน)', 'error');
    return;
  }
  const score = Number(scoreRaw);

  try {
    showToast('กำลังบันทึกคะแนน...', 'info');

    // 1. Direct update to Supabase Cloud
    const sbRes = await fetch(`${SUPABASE_REST_URL}/submissions?id=eq.${encodeURIComponent(submission_id)}`, {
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
    });

    if (!sbRes.ok) {
      console.warn('Supabase PATCH returned:', sbRes.status);
    }

    // 2. Server API fallback if not static
    if (!isStaticOrServerlessHost()) {
      try {
        await apiFetch('/submissions/grade', 'POST', { submission_id, score, feedback });
      } catch (e) {}
    }

    // 3. Local and in-memory cache update
    if (Array.isArray(allSubmissionsGlobalCache)) {
      const target = allSubmissionsGlobalCache.find(s => s.id === submission_id);
      if (target) {
        target.score = Number(score);
        target.feedback = feedback || 'ตรวจเรียบร้อยแล้ว';
        target.status = 'graded';
        target.graded_at = new Date().toISOString();
      }
    }

    try {
      let localSubs = JSON.parse(localStorage.getItem('csm4_submissions') || '[]');
      const sub = localSubs.find(s => s.id === submission_id);
      if (sub) {
        sub.score = Number(score);
        sub.feedback = feedback || 'ตรวจเรียบร้อยแล้ว';
        sub.status = 'graded';
        sub.graded_at = new Date().toISOString();
        localStorage.setItem('csm4_submissions', JSON.stringify(localSubs));
      }
    } catch (e) {}

    closeModal('modal-grade-submission');
    showToast('บันทึกคะแนนเรียบร้อย! ข้อมูลอัปเดตลง Supabase ทันที', 'success');

    // Refresh views
    if (typeof renderTeacherPendingSubmissions === 'function') renderTeacherPendingSubmissions();
    if (typeof loadAssignmentsData === 'function') loadAssignmentsData();
  } catch (err) {
    console.error('Grade error:', err);
    showToast('เกิดข้อผิดพลาดในการบันทึกคะแนน: ' + err.message, 'error');
  }
}

async function doReturnSubmissionForRevision() {
  const submission_id = document.getElementById('grade-sub-id').value;
  let feedback = document.getElementById('grade-feedback-input').value.trim();

  if (!submission_id) return;

  if (!feedback) {
    const promptFeedback = prompt('กรุณาระบุสิ่งที่นักเรียนต้องแก้ไข หรือเหตุผลที่ให้ส่งใหม่:\n(เช่น "แนบไฟล์ผิด กรุณาแนบไฟล์ใบงานที่ทำเสร็จแล้วส่งใหม่"):');
    if (!promptFeedback || !promptFeedback.trim()) {
      showToast('กรุณาระบุข้อเสนอแนะเพื่อให้นักเรียนทราบจุดที่ต้องแก้ไข', 'error');
      return;
    }
    feedback = promptFeedback.trim();
    document.getElementById('grade-feedback-input').value = feedback;
  }

  try {
    showToast('กำลังส่งกลับให้นักเรียนแก้ไข...', 'info');

    // 1. Direct update to Supabase Cloud (Must use 'revision_requested' per database constraint)
    const sbRes = await fetch(`${SUPABASE_REST_URL}/submissions?id=eq.${encodeURIComponent(submission_id)}`, {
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
    });

    if (!sbRes.ok) {
      const errJson = await sbRes.json().catch(() => ({}));
      console.warn('Supabase PATCH returned:', sbRes.status, errJson);
      throw new Error(errJson.message || 'บันทึกสถานะไม่สำเร็จ (' + sbRes.status + ')');
    }

    // 2. Server API fallback if not static
    if (!isStaticOrServerlessHost()) {
      try {
        await apiFetch('/submissions/grade', 'POST', {
          submission_id,
          score: null,
          feedback,
          status: 'revision_requested'
        });
      } catch (e) {}
    }

    // 3. Local and in-memory cache update
    if (Array.isArray(allSubmissionsGlobalCache)) {
      const target = allSubmissionsGlobalCache.find(s => s.id === submission_id);
      if (target) {
        target.score = null;
        target.feedback = feedback;
        target.status = 'revision_requested';
        target.graded_at = new Date().toISOString();
      }
    }

    try {
      let localSubs = JSON.parse(localStorage.getItem('csm4_submissions') || '[]');
      const sub = localSubs.find(s => s.id === submission_id);
      if (sub) {
        sub.score = null;
        sub.feedback = feedback;
        sub.status = 'revision_requested';
        sub.graded_at = new Date().toISOString();
        localStorage.setItem('csm4_submissions', JSON.stringify(localSubs));
      }
    } catch (e) {}

    closeModal('modal-grade-submission');
    showToast('ส่งกลับให้นักเรียนแก้ไขเรียบร้อยแล้ว! สถานะอัปเดตบนระบบทันที', 'success');

    // Refresh views
    if (typeof renderTeacherPendingSubmissions === 'function') renderTeacherPendingSubmissions();
    if (typeof loadAssignmentsData === 'function') loadAssignmentsData();
  } catch (err) {
    console.error('Return submission error:', err);
    showToast('เกิดข้อผิดพลาดในการส่งกลับ: ' + err.message, 'error');
  }
}

async function doDeleteSubmissionPrompt() {
  const submission_id = document.getElementById('grade-sub-id').value;
  const studentName = document.getElementById('grade-student-name').innerText;

  if (!submission_id) return;

  const confirmed = confirm(`ยืนยันการลบรายการส่งงานของ "${studentName}" หรือไม่?\n\n- ข้อมูลการส่งงานจะถูกลบออกจากฐานข้อมูล Supabase\n- นักเรียนจะสามารถเข้ามากดส่งงานใหม่ได้ทันที`);
  if (!confirmed) return;

  try {
    showToast('กำลังลบข้อมูลส่งงาน...', 'info');

    // 1. Direct delete from Supabase Cloud
    const sbRes = await fetch(`${SUPABASE_REST_URL}/submissions?id=eq.${encodeURIComponent(submission_id)}`, {
      method: 'DELETE',
      headers: {
        'apikey': SUPABASE_ANON_KEY,
        'Authorization': `Bearer ${typeof getAuthBearerToken === 'function' ? getAuthBearerToken() : SUPABASE_ANON_KEY}`
      }
    });

    if (!sbRes.ok) {
      console.warn('Supabase DELETE returned:', sbRes.status);
    }

    // 2. Remove from global in-memory cache
    if (Array.isArray(allSubmissionsGlobalCache)) {
      allSubmissionsGlobalCache = allSubmissionsGlobalCache.filter(s => s.id !== submission_id);
    }

    // 3. Remove from localStorage
    try {
      let localSubs = JSON.parse(localStorage.getItem('csm4_submissions') || '[]');
      localSubs = localSubs.filter(s => s.id !== submission_id);
      localStorage.setItem('csm4_submissions', JSON.stringify(localSubs));
    } catch (e) {}

    closeModal('modal-grade-submission');
    showToast(`ลบข้อมูลส่งงานของ ${studentName} เรียบร้อย! นักเรียนสามารถส่งงานใหม่ได้ทันที`, 'success');

    // Refresh views
    if (typeof renderTeacherPendingSubmissions === 'function') renderTeacherPendingSubmissions();
    if (typeof loadAssignmentsData === 'function') loadAssignmentsData();
  } catch (err) {
    console.error('Delete submission error:', err);
    showToast('เกิดข้อผิดพลาดในการลบข้อมูล: ' + err.message, 'error');
  }
}

// Global Browser Window Exports
if (typeof window !== 'undefined') {
  window.currentAssignmentCategory = currentAssignmentCategory;
  window.filterAssignmentsCategory = filterAssignmentsCategory;
  window.loadAssignmentsData = loadAssignmentsData;
  window.loadSubmissionsData = loadSubmissionsData;
  window.openSubmitModal = openSubmitModal;
  window.previewSubmissionWork = previewSubmissionWork;
  window.downloadSubmissionFileById = downloadSubmissionFileById;
  window.openOrDownloadSubmissionFile = openOrDownloadSubmissionFile;
  window.doSubmitAssignment = doSubmitAssignment;
  window.isMySubmission = isMySubmission;
  window.setViewerZoomPercent = setViewerZoomPercent;
  window.adjustViewerZoom = adjustViewerZoom;
  window.resetViewerZoom = resetViewerZoom;
  window.fitViewerImageWidth = fitViewerImageWidth;
  window.toggleViewerImageClickZoom = toggleViewerImageClickZoom;
  window.toggleViewerFullscreen = toggleViewerFullscreen;
  window.showSubmitSuccessModal = showSubmitSuccessModal;
  window.closeSubmitSuccessModal = closeSubmitSuccessModal;

  // Startup cleanup: immediately strip any legacy bloated base64 blobs from localStorage to free iOS/iPadOS Safari quota
  try {
    const rawSubs = localStorage.getItem('csm4_submissions');
    if (rawSubs && rawSubs.length > 50000) {
      const parsed = JSON.parse(rawSubs);
      if (Array.isArray(parsed)) {
        const slim = parsed.slice(0, 60).map(item => {
          if (!item || typeof item !== 'object') return item;
          const copy = { ...item };
          if (typeof copy.file_url === 'string' && copy.file_url.length > 4000 && !copy.file_url.startsWith('http')) {
            copy.file_url = null;
            copy.has_file = true;
          }
          return copy;
        });
        localStorage.setItem('csm4_submissions', JSON.stringify(slim));
      }
    }
  } catch (e) {
    try { localStorage.removeItem('csm4_submissions'); } catch (e2) {}
  }
}


