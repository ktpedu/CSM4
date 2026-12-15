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
  loadAssignmentsData(true);
}

function loadSubmissionsData() {
  return loadAssignmentsData(false);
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

// Helper to escape strings safely inside inline JS single-quoted onclick attributes
function escapeJsAttr(str) {
  return escapeHtml(String(str || '').replace(/\\/g, '\\\\').replace(/'/g, "\\'"));
}

// Helper: Check if a student is allowed to edit/update this submission
// Allowed when NOT submitted yet OR submitted and teacher has NOT graded it yet
function isSubmissionEditableByStudent(sub) {
  if (!sub) return true;
  const isGraded = sub.status === 'graded' || (sub.score !== null && sub.score !== undefined && sub.score !== '');
  return !isGraded;
}

// Helper: Detect friendly platform label for an external HTTP(S) link
function detectLinkPlatformLabel(url) {
  const lower = String(url || '').toLowerCase();
  if (lower.includes('drive.google.com')) return 'Google Drive';
  if (lower.includes('docs.google.com/presentation')) return 'Google Slides';
  if (lower.includes('docs.google.com/spreadsheets')) return 'Google Sheets';
  if (lower.includes('docs.google.com')) return 'Google Docs';
  if (lower.includes('goodnotes.com')) return 'GoodNotes';
  if (lower.includes('canva.')) return 'Canva';
  if (lower.includes('colab.research.google.com')) return 'Google Colab';
  if (lower.includes('replit.com')) return 'Replit';
  if (lower.includes('github.com')) return 'GitHub';
  if (lower.includes('youtube.com') || lower.includes('youtu.be')) return 'YouTube';
  if (lower.includes('figma.com')) return 'Figma';
  if (lower.includes('scratch.mit.edu')) return 'Scratch';
  if (lower.includes('onedrive.') || lower.includes('1drv.ms')) return 'OneDrive';
  if (lower.includes('notion.')) return 'Notion';
  if (lower.includes('padlet.com')) return 'Padlet';
  try {
    const parsed = new URL(url);
    if (parsed.hostname) return parsed.hostname.replace(/^www\./i, '');
  } catch (e) {}
  return 'ลิงก์ภายนอก';
}

// Helper: Normalize & validate HTTP(S) URL pasted by student
function normalizeSubmissionUrl(rawUrl) {
  let trimmed = String(rawUrl || '').trim();
  if (!trimmed) return '';
  if (!/^https?:\/\//i.test(trimmed)) {
    if (/^[a-z0-9.-]+\.[a-z]{2,}(\/|$)/i.test(trimmed)) {
      trimmed = 'https://' + trimmed;
    } else {
      return '';
    }
  }
  try {
    const u = new URL(trimmed);
    if (u.protocol !== 'http:' && u.protocol !== 'https:') return '';
    return u.href;
  } catch (e) {
    return '';
  }
}

// Helper: Strip auto-generated attachment summary blocks so student editing shows only their own text
function stripAutoAttachmentSummary(contentText) {
  let text = String(contentText || '');
  if (!text) return '';
  // Remove multi-link summary block
  text = text.replace(/\n*\[ลิงก์แนบทั้งหมด\s*\d+\s*ลิงก์\]:[\s\S]*?(?=\n\n\[|$)/gi, '');
  // Remove single link summary tag
  text = text.replace(/\n*\[ลิงก์แนบ:[^\]]*\]/gi, '');
  // Remove multi-file summary block
  text = text.replace(/\n*\[ไฟล์แนบทั้งหมด\s*\d+\s*ไฟล์\]:[\s\S]*?(?=\n\n\[|$)/gi, '');
  // Remove single file summary tag (including auto prefix "ส่งไฟล์ผลงาน ")
  text = text.replace(/(?:^|\n)ส่งไฟล์ผลงาน\s*\[ไฟล์แนบ:[^\]]*\]/gi, '');
  text = text.replace(/\n*\[ไฟล์แนบ:[^\]]*\]/gi, '');
  text = text.trim();
  if (text === 'ส่งงานผ่านระบบออนไลน์') return '';
  return text;
}

// Helper: Build clean content string combining user description + file/link summary metadata
function buildSubmissionContent(userText, fileRecords, linkRecords) {
  const cleanUser = stripAutoAttachmentSummary(userText);
  const parts = [];
  if (cleanUser) parts.push(cleanUser);

  if (Array.isArray(fileRecords) && fileRecords.length === 1) {
    const f = fileRecords[0];
    const kb = ((Number(f.size) || 0) / 1024).toFixed(1);
    parts.push(cleanUser ? `[ไฟล์แนบ: ${f.name} (${kb} KB)]` : `ส่งไฟล์ผลงาน [ไฟล์แนบ: ${f.name} (${kb} KB)]`);
  } else if (Array.isArray(fileRecords) && fileRecords.length > 1) {
    const fileLines = fileRecords.map((f, i) => `${i + 1}) ${f.name} (${((Number(f.size) || 0) / 1024).toFixed(1)} KB)`).join('\n');
    parts.push(`[ไฟล์แนบทั้งหมด ${fileRecords.length} ไฟล์]:\n${fileLines}`);
  }

  if (Array.isArray(linkRecords) && linkRecords.length === 1) {
    const l = linkRecords[0];
    const defaultLabel = detectLinkPlatformLabel(l.url);
    const labelPrefix = (l.name && l.name !== defaultLabel) ? `${l.name} | ` : '';
    parts.push(`[ลิงก์แนบ: ${labelPrefix}${l.url}]`);
  } else if (Array.isArray(linkRecords) && linkRecords.length > 1) {
    const linkLines = linkRecords.map((l, i) => {
      const label = l.name || detectLinkPlatformLabel(l.url);
      return `${i + 1}) ${label}: ${l.url}`;
    }).join('\n');
    parts.push(`[ลิงก์แนบทั้งหมด ${linkRecords.length} ลิงก์]:\n${linkLines}`);
  }

  return parts.length > 0 ? parts.join('\n\n') : 'ส่งงานผ่านระบบออนไลน์';
}

// Helper: Extract files[] and links[] from file_url (or fallback content metadata when file_url isn't fetched yet)
function extractAttachmentsFromSubmission(fileUrl, contentText) {
  const files = [];
  const links = [];
  let hasUnloadedFiles = false;
  const contentStr = String(contentText || '');

  // Helper to parse links from content summary text (used when fileUrl is not yet loaded)
  const parseLinksFromContent = (txt) => {
    const found = [];
    const seen = new Set();
    const addFound = (url, name) => {
      const norm = normalizeSubmissionUrl(url);
      if (!norm || seen.has(norm)) return;
      seen.add(norm);
      found.push({
        kind: 'link',
        name: (name || '').trim() || detectLinkPlatformLabel(norm),
        url: norm,
        ext: 'url',
        type: 'text/uri-list',
        size: 0,
        isExisting: true
      });
    };

    // Multi-link block
    const multiLinkBlock = txt.match(/\[ลิงก์แนบทั้งหมด\s*\d+\s*ลิงก์\]:\s*([\s\S]*?)(?=\n\n\[|$)/i);
    if (multiLinkBlock && multiLinkBlock[1]) {
      const lines = multiLinkBlock[1].split('\n').map(l => l.trim()).filter(Boolean);
      lines.forEach(line => {
        const m = line.match(/^\d+\)\s*(?:(.+?):\s*)?(https?:\/\/\S+)/i);
        if (m) {
          addFound(m[2], m[1]);
        } else {
          const urlOnly = line.match(/(https?:\/\/\S+)/i);
          if (urlOnly) addFound(urlOnly[1], '');
        }
      });
    }

    // Single or pipe-separated link tag(s): e.g. [ลิงก์แนบ: Label | https://...] OR [ลิงก์แนบ: https://url1 | https://url2]
    const singleLinkTagMatches = txt.match(/\[ลิงก์แนบ:[^\]]+\]/gi);
    if (singleLinkTagMatches) {
      singleLinkTagMatches.forEach(tag => {
        const inner = tag.replace(/^\[ลิงก์แนบ:\s*/i, '').replace(/\]$/, '').trim();
        if (!inner) return;
        const segments = inner.split(/\s*\|\s*/).map(s => s.trim()).filter(Boolean);
        let pendingLabel = '';
        segments.forEach(seg => {
          if (/^https?:\/\//i.test(seg)) {
            addFound(seg, pendingLabel);
            pendingLabel = '';
          } else {
            const urlInSeg = seg.match(/(https?:\/\/\S+)/i);
            if (urlInSeg) {
              const beforeUrl = seg.slice(0, urlInSeg.index).replace(/[:\-–—]\s*$/, '').trim();
              addFound(urlInSeg[1], beforeUrl || pendingLabel);
              pendingLabel = '';
            } else {
              pendingLabel = seg;
            }
          }
        });
      });
    }
    return found;
  };

  if (fileUrl && typeof fileUrl === 'string') {
    const trimmed = fileUrl.trim();
    if (trimmed.startsWith('[') && trimmed.endsWith(']')) {
      try {
        const parsed = JSON.parse(trimmed);
        if (Array.isArray(parsed)) {
          parsed.forEach((item, idx) => {
            if (!item || typeof item !== 'object') return;
            const itemUrl = String(item.url || '').trim();
            if (!itemUrl) return;
            const isLinkItem = item.kind === 'link' || item.ext === 'url' || /^https?:\/\//i.test(itemUrl);
            if (isLinkItem) {
              links.push({
                kind: 'link',
                name: item.name || detectLinkPlatformLabel(itemUrl),
                url: itemUrl,
                ext: 'url',
                type: 'text/uri-list',
                size: 0,
                isExisting: true
              });
            } else {
              const fname = item.name || `file_${idx + 1}.${item.ext || 'bin'}`;
              const ext = (item.ext || (fname.split('.').pop() || 'bin')).toLowerCase();
              files.push({
                kind: 'file',
                name: fname,
                size: Number(item.size) || Math.round((itemUrl.length * 3) / 4),
                type: item.type || '',
                ext,
                url: itemUrl,
                isExisting: true
              });
            }
          });
          return { files, links, hasUnloadedFiles: false };
        }
      } catch (e) {}
    }

    if (/^https?:\/\//i.test(trimmed)) {
      // Support legacy pipe/newline-separated multiple HTTP links in file_url
      const rawUrlParts = trimmed.split(/\s*(?:\||\n)+\s*/).map(s => s.trim()).filter(s => /^https?:\/\//i.test(s));
      if (rawUrlParts.length > 1) {
        const seenUrls = new Set();
        rawUrlParts.forEach(u => {
          const norm = normalizeSubmissionUrl(u);
          if (!norm || seenUrls.has(norm)) return;
          seenUrls.add(norm);
          links.push({
            kind: 'link',
            name: detectLinkPlatformLabel(norm),
            url: norm,
            ext: 'url',
            type: 'text/uri-list',
            size: 0,
            isExisting: true
          });
        });
        return { files, links, hasUnloadedFiles: false };
      }

      let customName = detectLinkPlatformLabel(trimmed);
      const singleLinkTag = contentStr.match(/\[ลิงก์แนบ:\s*([^\]|]+?)\s*\|\s*https?:\/\//i);
      if (singleLinkTag && singleLinkTag[1] && !/^https?:\/\//i.test(singleLinkTag[1].trim())) {
        customName = singleLinkTag[1].trim();
      }
      links.push({
        kind: 'link',
        name: customName,
        url: trimmed,
        ext: 'url',
        type: 'text/uri-list',
        size: 0,
        isExisting: true
      });
      // Also include any extra legacy links mentioned in [ลิงก์แนบ: url1 | url2] if present
      const extraFromContent = parseLinksFromContent(contentStr);
      extraFromContent.forEach(el => {
        if (!links.some(existing => existing.url.toLowerCase() === el.url.toLowerCase())) {
          links.push(el);
        }
      });
      return { files, links, hasUnloadedFiles: false };
    }

    // Single Data URL or local /uploads/ path
    const mimeMatch = trimmed.match(/^data:([^;]+);base64,/i);
    const mime = mimeMatch ? mimeMatch[1].toLowerCase() : '';
    const fnameMatch = contentStr.match(/\[ไฟล์แนบ:\s*([^\]]+?)(?:\s*\([\d.]+\s*(?:KB|MB)\))?\]/i);
    let fname = fnameMatch ? fnameMatch[1].trim() : '';
    let ext = (fname.includes('.') ? fname.split('.').pop() : '').toLowerCase();
    if (!ext) {
      if (mime.includes('pdf')) ext = 'pdf';
      else if (mime.includes('png')) ext = 'png';
      else if (mime.includes('jpeg') || mime.includes('jpg')) ext = 'jpg';
      else if (mime.includes('webp')) ext = 'webp';
      else if (mime.includes('xml')) ext = 'fprg';
      else if (mime.includes('python')) ext = 'py';
      else if (mime.includes('text/plain')) ext = 'txt';
      else if (trimmed.includes('.')) ext = (trimmed.split('.').pop().split('?')[0] || 'bin').toLowerCase();
      else ext = 'bin';
    }
    if (!fname) fname = `งานที่ส่ง.${ext}`;
    files.push({
      kind: 'file',
      name: fname,
      size: trimmed.startsWith('data:') ? Math.round((trimmed.length * 3) / 4) : 0,
      type: mime || (ext === 'pdf' ? 'application/pdf' : ['png', 'jpg', 'jpeg', 'webp'].includes(ext) ? `image/${ext === 'jpg' ? 'jpeg' : ext}` : 'application/octet-stream'),
      ext,
      url: trimmed,
      isExisting: true
    });
    return { files, links, hasUnloadedFiles: false };
  }

  // Fallback when fileUrl is not yet fetched from Supabase: parse metadata from contentText
  if (contentStr) {
    const contentLinks = parseLinksFromContent(contentStr);
    contentLinks.forEach(l => links.push(l));

    const multiFileMatch = contentStr.match(/\[ไฟล์แนบทั้งหมด\s*(\d+)\s*ไฟล์\]/i);
    if (multiFileMatch) {
      const count = parseInt(multiFileMatch[1], 10);
      hasUnloadedFiles = true;
      const multiBlock = contentStr.match(/\[ไฟล์แนบทั้งหมด\s*\d+\s*ไฟล์\]:\s*([\s\S]*?)(?=\n\n\[|$)/i);
      const parsedLines = multiBlock && multiBlock[1]
        ? multiBlock[1].split('\n').map(l => l.trim()).filter(l => /^\d+\)/.test(l))
        : [];
      for (let i = 0; i < count; i++) {
        const line = parsedLines[i] || '';
        const lm = line.match(/^\d+\)\s*(.+?)(?:\s*\(([\d.]+)\s*KB\))?$/i);
        const fname = lm ? lm[1].trim() : `file_${i + 1}`;
        const ext = (fname.includes('.') ? fname.split('.').pop() : 'bin').toLowerCase();
        files.push({
          kind: 'file',
          name: fname,
          size: lm && lm[2] ? Math.round(parseFloat(lm[2]) * 1024) : 0,
          type: '',
          ext,
          url: '',
          isExisting: true
        });
      }
    } else {
      const singleFileMatch = contentStr.match(/\[ไฟล์แนบ:\s*([^\]]+?)(?:\s*\(([\d.]+)\s*KB\))?\]/i);
      if (singleFileMatch) {
        hasUnloadedFiles = true;
        const fname = singleFileMatch[1].trim();
        const ext = (fname.includes('.') ? fname.split('.').pop() : 'bin').toLowerCase();
        files.push({
          kind: 'file',
          name: fname,
          size: singleFileMatch[2] ? Math.round(parseFloat(singleFileMatch[2]) * 1024) : 0,
          type: '',
          ext,
          url: '',
          isExisting: true
        });
      }
    }
  }

  return { files, links, hasUnloadedFiles };
}

// Helper: Serialize combined file records + link records into submissions.file_url column
function serializeSubmissionAttachments(fileRecords, linkRecords) {
  const fList = Array.isArray(fileRecords) ? fileRecords : [];
  const lList = Array.isArray(linkRecords) ? linkRecords : [];

  if (fList.length === 0 && lList.length === 0) return null;

  // 1 link only with default platform label -> store plain URL string (100% backward compatible)
  if (fList.length === 0 && lList.length === 1) {
    const onlyLink = lList[0];
    const defaultLabel = detectLinkPlatformLabel(onlyLink.url);
    if (!onlyLink.name || onlyLink.name === defaultLabel) {
      return onlyLink.url;
    }
  }

  // 1 file only and 0 links -> store plain data URL (100% backward compatible)
  if (fList.length === 1 && lList.length === 0) {
    return fList[0].url;
  }

  // Multiple files, multiple links, or mixed files + links -> JSON array
  const combined = [
    ...fList.map(f => ({
      kind: 'file',
      name: f.name,
      size: Number(f.size) || 0,
      type: f.type || 'application/octet-stream',
      ext: (f.ext || 'bin').toLowerCase(),
      url: f.url
    })),
    ...lList.map(l => ({
      kind: 'link',
      name: l.name || detectLinkPlatformLabel(l.url),
      size: 0,
      type: 'text/uri-list',
      ext: 'url',
      url: l.url
    }))
  ];
  return JSON.stringify(combined);
}

// Shared renderer for submission files & links across Student Cards, Teacher Cards, and Grade Modal
function renderSubmissionAttachmentsHtml(sub, variant = 'student') {
  const fileInfo = analyzeSubmissionFile(sub.file_url, sub.content);
  const parts = [];

  // 1. Uploaded Files buttons (Preview + Download)
  const shouldShowFileBtns = fileInfo.hasFiles || (!fileInfo.hasLinks && sub.has_file);
  if (shouldShowFileBtns) {
    const safeId = escapeJsAttr(sub.id);
    const safeName = escapeJsAttr(sub.student_name);
    const safeRoom = escapeJsAttr(sub.class_room);
    const safeAsgId = escapeJsAttr(sub.assignment_id);
    const viewLabel = fileInfo.filesCount > 1
      ? `เปิดดูผลงาน (${fileInfo.filesCount} ไฟล์)`
      : `เปิดดูผลงาน (${(fileInfo.ext || 'FILE').toUpperCase()})`;
    const dlLabel = fileInfo.filesCount > 1
      ? 'โหลดทั้งหมด (.zip)'
      : `โหลด .${fileInfo.ext || 'file'}`;

    if (variant === 'grade') {
      parts.push(`
        <div style="display: flex; gap: 8px; flex-wrap: wrap;">
          <button type="button" onclick="previewSubmissionWork('${safeId}', '${safeName}', '${safeAsgId}')" class="btn" style="background: #10b981; color: white; font-size: 0.8rem; padding: 7px 14px; display: inline-flex; align-items: center; gap: 6px; border-radius: 8px; border: none; cursor: pointer;">
            <i class="fa-solid fa-eye"></i> ${viewLabel}
          </button>
          <button type="button" onclick="downloadSubmissionFileById('${safeId}', '${safeName}', '${safeRoom}', '${safeAsgId}')" class="btn btn-outline" style="font-size: 0.8rem; padding: 7px 12px; display: inline-flex; align-items: center; gap: 6px; border-radius: 8px; cursor: pointer;">
            <i class="fa-solid fa-download"></i> ${dlLabel}
          </button>
        </div>
      `);
    } else if (variant === 'teacher') {
      parts.push(`
        <div style="display: flex; gap: 8px; flex-wrap: wrap; align-items: center;">
          <button type="button" onclick="previewSubmissionWork('${safeId}', '${safeName}', '${safeAsgId}')" style="font-size: 0.78rem; font-weight: 700; background: #ecfdf5; color: #047857; padding: 6px 12px; border-radius: 8px; border: 1px solid #a7f3d0; cursor: pointer; display: inline-flex; align-items: center; gap: 6px; transition: all 0.2s;">
            <i class="fa-solid fa-eye" style="color: #059669;"></i>
            <span>${viewLabel}</span>
          </button>
          <button type="button" onclick="downloadSubmissionFileById('${safeId}', '${safeName}', '${safeRoom}', '${safeAsgId}')" style="font-size: 0.76rem; font-weight: 600; background: #f8fafc; color: #475569; padding: 6px 10px; border-radius: 8px; border: 1px solid #cbd5e1; cursor: pointer; display: inline-flex; align-items: center; gap: 5px; transition: all 0.2s;" title="ดาวน์โหลดเก็บลงเครื่อง">
            <i class="fa-solid fa-download" style="color: #64748b;"></i>
            <span>${dlLabel}</span>
          </button>
        </div>
      `);
    } else {
      parts.push(`
        <div style="display: flex; gap: 6px; flex-wrap: wrap;">
          <button type="button" onclick="previewSubmissionWork('${safeId}', '${safeName}', '${safeAsgId}')" class="text-xs text-emerald-700 font-bold hover:bg-emerald-100 inline-flex items-center gap-1.5 bg-emerald-50 px-3 py-1.5 rounded-lg border border-emerald-300 cursor-pointer shadow-sm">
            <i class="fa-solid fa-eye text-emerald-600"></i> ${viewLabel}
          </button>
          <button type="button" onclick="downloadSubmissionFileById('${safeId}', '${safeName}', '${safeRoom}', '${safeAsgId}')" class="text-xs text-slate-700 font-semibold hover:bg-slate-100 inline-flex items-center gap-1.5 bg-slate-50 px-2.5 py-1.5 rounded-lg border border-slate-200 cursor-pointer" title="ดาวน์โหลดเก็บลงเครื่อง">
            <i class="fa-solid fa-download text-slate-500"></i> ${dlLabel}
          </button>
        </div>
      `);
    }
  }

  // 2. External Links (1 or multiple clickable pills)
  if (fileInfo.hasLinks && fileInfo.links.length > 0) {
    const linkButtons = fileInfo.links.map((lnk, idx) => {
      const label = lnk.name || detectLinkPlatformLabel(lnk.url);
      const prefix = fileInfo.links.length > 1 ? `${idx + 1}. ` : '';
      return `
        <a href="${escapeHtml(lnk.url)}" target="_blank" rel="noopener noreferrer" style="font-size: 0.76rem; font-weight: 700; text-decoration: none; display: inline-flex; align-items: center; gap: 5px; background: #eff6ff; color: #1d4ed8; padding: 5px 11px; border-radius: 8px; border: 1px solid #bfdbfe; transition: all 0.2s;" title="${escapeHtml(lnk.url)}">
          <i class="fa-solid fa-arrow-up-right-from-square" style="font-size: 0.7rem;"></i>
          <span>${escapeHtml(prefix + label)} ↗</span>
        </a>
      `;
    }).join('');
    parts.push(`<div style="display: flex; gap: 6px; flex-wrap: wrap; align-items: center;">${linkButtons}</div>`);
  }

  if (parts.length === 0) {
    return `<span style="font-size: 0.74rem; color: #64748b; font-style: italic;"><i class="fa-regular fa-comment-dots mr-1"></i>ส่งเฉพาะข้อความคำอธิบาย</span>`;
  }

  return `<div style="display: flex; flex-direction: column; gap: 6px;">${parts.join('')}</div>`;
}

// Helper to render a single submission card
function renderSubmissionCardHtml(sub, assignments) {
  const matchedAsg = (assignments || []).find(a => a.id === sub.assignment_id);
  const asgTitle = sub.assignment_title || (matchedAsg ? matchedAsg.title : sub.assignment_id);
  const maxPts = sub.total_points || (matchedAsg ? (matchedAsg.total_points || matchedAsg.points || 10) : 10);

  const fileLinkHtml = renderSubmissionAttachmentsHtml(sub, 'student');
  const isTeacher = currentUser && (currentUser.role === 'teacher' || currentUser.role === 'admin');
  const isStudentOwner = currentUser && currentUser.role === 'student' && isMySubmission(sub, currentUser);
  const canStudentEdit = isStudentOwner && isSubmissionEditableByStudent(sub);
  const isReturned = sub.status === 'returned' || sub.status === 'revision_requested';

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

  const displayContent = stripAutoAttachmentSummary(sub.content || '') || (sub.content || '');

  return `
    <div class="p-4 rounded-2xl border space-y-2 mb-3 shadow-sm hover:shadow-md transition" style="background: var(--surface-color); border: 1px solid var(--border-color); color: var(--text-main);">
      <div class="flex items-center justify-between flex-wrap gap-2">
        <span class="font-bold text-xs" style="color: var(--text-main); font-size: 0.92rem;">
          ${escapeHtml(cleanStudentName)} ${sub.class_room ? `<span class="bg-emerald-100 text-emerald-800 text-[10px] font-bold px-2 py-0.5 rounded-full ml-1">${escapeHtml(sub.class_room)}</span>` : ''}
        </span>
        <span class="text-[10px] font-bold px-2.5 py-0.5 rounded-full ${sub.status === 'graded' ? 'bg-blue-100 text-blue-700' : isReturned ? 'bg-rose-100 text-rose-800 border border-rose-300' : 'bg-amber-100 text-amber-700'}">
          ${sub.status === 'graded' ? `ตรวจแล้ว: ${sub.score}/${maxPts} คะแนน` : isReturned ? '⚠️ ส่งกลับให้แก้ไข (ขอให้ส่งใหม่)' : 'รอครูตรวจคะแนน'}
        </span>
      </div>
      <p class="text-xs font-semibold" style="color: var(--portal-green); font-size: 0.88rem;"><i class="fa-solid fa-file-lines mr-1.5"></i>${escapeHtml(asgTitle)}</p>
      <p class="text-xs p-2.5 rounded-xl border whitespace-pre-line" style="background: var(--surface-secondary); border-color: var(--border-color); color: var(--text-main); font-size: 0.84rem; line-height: 1.5;">${escapeHtml(displayContent)}</p>
      ${fileLinkHtml}
      ${formattedDate ? `<div style="font-size: 0.72rem; color: var(--text-subtle);"><i class="fa-regular fa-clock mr-1"></i>ส่งเมื่อ: ${formattedDate}</div>` : ''}
      ${sub.feedback ? `
        <div class="text-xs ${isReturned ? 'bg-rose-50 text-rose-950 border-rose-300' : 'bg-amber-50 text-amber-900 border-amber-200'} p-3 rounded-xl border">
          <span class="font-bold block ${isReturned ? 'text-rose-800' : 'text-amber-800'} mb-1">
            <i class="fa-solid ${isReturned ? 'fa-triangle-exclamation' : 'fa-comment-dots'} mr-1"></i>
            ${isReturned ? 'ข้อความแจ้งเตือนจากครู (กรุณาแก้ไขตามนี้):' : 'คำแนะนำจากครู:'}
          </span>
          <p class="whitespace-pre-line">${escapeHtml(sub.feedback)}</p>
        </div>
      ` : ''}
      ${canStudentEdit ? `
        <div class="pt-1">
          <button type="button" onclick="openSubmitModal('${escapeJsAttr(sub.assignment_id)}', '${escapeJsAttr(asgTitle)}')" class="btn" style="background: ${isReturned ? '#f59e0b' : '#059669'}; color: #ffffff; border: none; font-size: 0.78rem; padding: 7px 14px; border-radius: 10px; font-weight: 700; display: inline-flex; align-items: center; gap: 6px; cursor: pointer; box-shadow: 0 2px 6px rgba(0,0,0,0.12);">
            <i class="fa-solid ${isReturned ? 'fa-cloud-arrow-up' : 'fa-pen-to-square'}"></i>
            ${isReturned ? 'แนบไฟล์/ลิงก์ส่งงานใหม่ (แก้ไขตามครูแจ้ง)' : 'แก้ไขงาน / เพิ่มไฟล์-ลิงก์'}
          </button>
        </div>
      ` : ''}
      
      ${isTeacher ? `
        <div class="pt-2 text-right">
          <button onclick="openGradeModal('${escapeJsAttr(sub.id)}', '${escapeJsAttr(sub.student_name)}', ${(sub.score !== undefined && sub.score !== null) ? sub.score : 10})" class="bg-blue-600 hover:bg-blue-700 text-white font-bold text-xs px-3.5 py-2 rounded-xl transition shadow-md inline-flex items-center gap-1.5 cursor-pointer">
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
          } else if (s.content && (s.content.includes('[ไฟล์แนบ') || s.content.includes('[ลิงก์แนบ') || s.content.includes('ส่งงานผ่านระบบออนไลน์'))) {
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

  // Merge with localStorage cached submissions (only backfill file_url if local cache is at least as fresh as remote)
  try {
    const localSubs = JSON.parse(localStorage.getItem('csm4_submissions') || '[]');
    if (localSubs.length > 0) {
      localSubs.forEach(ls => {
        const existIdx = list.findIndex(s => s.id === ls.id);
        if (existIdx >= 0) {
          const localTime = new Date(ls.submitted_at || 0).getTime();
          const remoteTime = new Date(list[existIdx].submitted_at || 0).getTime();
          if (ls.file_url && !list[existIdx].file_url && localTime >= remoteTime) {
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

// --- UNIVERSAL FILE & MULTI-LINK DETECTOR & VIEWER SUITE ---
function analyzeSubmissionFile(fileUrl, contentText) {
  const { files, links, hasUnloadedFiles } = extractAttachmentsFromSubmission(fileUrl, contentText);
  const filesCount = files.length;
  const linksCount = links.length;
  const totalCount = filesCount + linksCount;
  const hasFiles = filesCount > 0;
  const hasLinks = linksCount > 0;

  // Case 1: Nothing attached
  if (totalCount === 0) {
    return {
      isImage: false, isPdf: false, isFprg: false, isCode: false,
      isHttpLink: false, isMultiLinks: false, isMixed: false, isMultiple: false,
      hasFiles: false, hasLinks: false, hasUnloadedFiles: false,
      filesCount: 0, linksCount: 0, totalCount: 0,
      files: [], links: [],
      mime: '', ext: 'bin', label: 'ไม่มีไฟล์แนบ'
    };
  }

  // Case 2: Links only (1 or multiple)
  if (!hasFiles && hasLinks) {
    if (linksCount === 1) {
      const label = links[0].name || detectLinkPlatformLabel(links[0].url);
      return {
        isImage: false, isPdf: false, isFprg: false, isCode: false,
        isHttpLink: true, isMultiLinks: false, isMixed: false, isMultiple: false,
        hasFiles: false, hasLinks: true, hasUnloadedFiles: false,
        filesCount: 0, linksCount: 1, totalCount: 1,
        files: [], links,
        mime: 'text/html', ext: 'url', label
      };
    }
    return {
      isImage: false, isPdf: false, isFprg: false, isCode: false,
      isHttpLink: true, isMultiLinks: true, isMixed: false, isMultiple: false,
      hasFiles: false, hasLinks: true, hasUnloadedFiles: false,
      filesCount: 0, linksCount, totalCount: linksCount,
      files: [], links,
      mime: 'application/json', ext: 'url',
      label: `🔗 แนบ ${linksCount} ลิงก์`
    };
  }

  // Case 3: Mixed (Files + Links) OR Multiple Files
  if (filesCount > 1 || (hasFiles && hasLinks)) {
    const types = [...new Set(files.map(f => (f.ext || '').toUpperCase()).filter(Boolean))];
    const typesStr = types.length > 0 ? ` (${types.join(', ')})` : '';
    const labelParts = [];
    if (filesCount > 0) labelParts.push(`📁 ${filesCount} ไฟล์${typesStr}`);
    if (linksCount > 0) labelParts.push(`🔗 ${linksCount} ลิงก์`);
    return {
      isImage: false, isPdf: false, isFprg: false, isCode: false,
      isHttpLink: false, isMultiLinks: false, isMixed: hasFiles && hasLinks,
      isMultiple: true,
      hasFiles: true, hasLinks, hasUnloadedFiles,
      filesCount, linksCount, totalCount,
      files, links,
      mime: 'application/json',
      ext: filesCount === 1 ? (files[0].ext || 'bin') : 'zip',
      label: labelParts.join(' + ')
    };
  }

  // Case 4: Single uploaded file (0 links)
  const f = files[0];
  const ext = (f.ext || 'bin').toLowerCase();
  const mime = (f.type || '').toLowerCase();
  const isFprg = ext === 'fprg' || (contentText && contentText.toLowerCase().includes('.fprg'));
  const isCode = ['py', 'ipynb', 'txt'].includes(ext) || mime.includes('text/x-python') || mime === 'text/plain';
  const isPdf = ext === 'pdf' || mime.includes('pdf');
  const isImg = ['png', 'jpg', 'jpeg', 'webp', 'gif'].includes(ext) || mime.includes('image/');

  let label = `📁 ไฟล์ ${ext.toUpperCase()}`;
  let resolvedMime = mime || 'application/octet-stream';
  if (isFprg) {
    label = '📊 Flowgorithm (.fprg)';
    resolvedMime = 'application/xml';
  } else if (isCode) {
    const labelMap = { py: '🐍 Python (.py)', ipynb: '📓 Notebook (.ipynb)', txt: '📝 ข้อความ (.txt)' };
    label = labelMap[ext] || '🐍 โค้ด Python';
    resolvedMime = 'text/plain';
  } else if (isPdf) {
    label = '📄 เอกสาร (PDF)';
    resolvedMime = 'application/pdf';
  } else if (isImg) {
    label = `🖼️ รูปภาพ (${ext.toUpperCase()})`;
    resolvedMime = mime || (ext === 'png' ? 'image/png' : 'image/jpeg');
  }

  return {
    isImage: isImg, isPdf, isFprg, isCode,
    isHttpLink: false, isMultiLinks: false, isMixed: false, isMultiple: false,
    hasFiles: true, hasLinks: false, hasUnloadedFiles,
    filesCount: 1, linksCount: 0, totalCount: 1,
    files, links: [],
    mime: resolvedMime, ext, label
  };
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

// Download all files in a multi-file submission (ZIP or batch), plus links.txt if links exist
async function downloadAllSubmissionFiles(files, studentName, classRoom, asgId, links = []) {
  const realFiles = (Array.isArray(files) ? files : []).filter(f => f && f.url && f.url.startsWith('data:'));
  const realLinks = (Array.isArray(links) ? links : []).filter(l => l && l.url && /^https?:\/\//i.test(l.url));
  if (realFiles.length === 0) {
    if (realLinks.length > 0) {
      window.open(realLinks[0].url, '_blank', 'noopener,noreferrer');
    }
    return;
  }

  const cleanName = (studentName || 'student').replace(/[^\u0E00-\u0E7Fa-zA-Z0-9_-]/g, '_');
  const cleanRoom = (classRoom || 'm4').replace(/[^\u0E00-\u0E7Fa-zA-Z0-9_-]/g, '_');
  const basePrefix = `${cleanName}_${cleanRoom}_${asgId || 'worksheet'}`;

  // If JSZip is available, package into a single ZIP file!
  if (typeof JSZip !== 'undefined') {
    showToast('กำลังบีบอัดไฟล์ ZIP สำหรับดาวน์โหลด...', 'info');
    try {
      const zip = new JSZip();
      for (let i = 0; i < realFiles.length; i++) {
        const f = realFiles[i];
        const fname = f.name || `file_${i+1}.${f.ext || 'bin'}`;
        const b64Data = f.url.split(',')[1];
        if (b64Data) {
          zip.file(fname, b64Data, { base64: true });
        }
      }
      if (realLinks.length > 0) {
        const linksText = realLinks.map((l, i) => `${i + 1}. ${l.name || detectLinkPlatformLabel(l.url)}\n   ${l.url}`).join('\n\n');
        zip.file('attached_links.txt', linksText);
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
  for (let i = 0; i < realFiles.length; i++) {
    const f = realFiles[i];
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

// Multi-file & Multi-link Unified Viewer renderer
function renderMultiFileViewer(areaEl, files, sub, asgId, btnDownload, btnNewTab, links = []) {
  const safeFiles = Array.isArray(files) ? files : [];
  const safeLinks = Array.isArray(links) ? links : [];
  let activeIdx = 0;
  currentViewerZoom = 100;

  // Case A: Links-only viewer (2+ links or labeled link)
  if (safeFiles.length === 0 && safeLinks.length > 0) {
    if (btnDownload) btnDownload.style.display = 'none';
    if (btnNewTab) {
      btnNewTab.style.display = 'inline-flex';
      btnNewTab.innerHTML = '<i class="fa-solid fa-arrow-up-right-from-square"></i> เปิดลิงก์แรกในแท็บใหม่ ↗';
      btnNewTab.onclick = () => window.open(safeLinks[0].url, '_blank', 'noopener,noreferrer');
    }
    areaEl.innerHTML = `
      <div style="width: 100%; max-width: 720px; margin: 0 auto; text-align: left; padding: 16px;">
        <div style="display: flex; align-items: center; gap: 10px; margin-bottom: 14px;">
          <div style="width: 42px; height: 42px; border-radius: 12px; background: #eff6ff; color: #2563eb; display: flex; align-items: center; justify-content: center; font-size: 1.25rem; border: 1px solid #bfdbfe;">
            <i class="fa-solid fa-link"></i>
          </div>
          <div>
            <h4 style="font-size: 1.05rem; font-weight: 800; color: #0f172a; margin: 0;">ลิงก์ผลงานที่ส่งทั้งหมด (${safeLinks.length} ลิงก์)</h4>
            <p style="font-size: 0.8rem; color: #64748b; margin: 2px 0 0 0;">คลิกที่แต่ละลิงก์เพื่อเปิดตรวจผลงานในแท็บใหม่</p>
          </div>
        </div>
        <div style="display: flex; flex-direction: column; gap: 10px;">
          ${safeLinks.map((lnk, i) => `
            <div style="display: flex; align-items: center; justify-content: space-between; gap: 12px; flex-wrap: wrap; background: #f8fafc; border: 1.5px solid #cbd5e1; border-radius: 12px; padding: 12px 14px;">
              <div style="flex: 1; min-width: 200px; overflow: hidden;">
                <div style="font-weight: 800; font-size: 0.9rem; color: #0f172a; margin-bottom: 3px;">
                  ${i + 1}. ${escapeHtml(lnk.name || detectLinkPlatformLabel(lnk.url))}
                </div>
                <div style="font-size: 0.78rem; color: #2563eb; word-break: break-all;">${escapeHtml(lnk.url)}</div>
              </div>
              <a href="${escapeHtml(lnk.url)}" target="_blank" rel="noopener noreferrer" class="btn" style="background: #107548; color: #ffffff; font-weight: 700; font-size: 0.82rem; padding: 8px 16px; border-radius: 10px; text-decoration: none; display: inline-flex; align-items: center; gap: 6px; white-space: nowrap;">
                <i class="fa-solid fa-arrow-up-right-from-square"></i> เปิดลิงก์ ↗
              </a>
            </div>
          `).join('')}
        </div>
      </div>
    `;
    return;
  }

  function updateView(idx) {
    activeIdx = idx;
    currentViewerZoom = 100;
    const file = safeFiles[idx];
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

  window.__currentMultiFiles = safeFiles;
  window.__currentMultiLinks = safeLinks;
  window.__currentMultiFileSwitcher = updateView;

  const linksBarHtml = safeLinks.length > 0 ? `
      <!-- Attached External Links Bar -->
      <div style="display: flex; align-items: center; gap: 8px; flex-wrap: wrap; background: #eff6ff; border: 1px solid #bfdbfe; border-radius: 12px; padding: 8px 12px;">
        <span style="font-size: 0.8rem; font-weight: 800; color: #1d4ed8; display: inline-flex; align-items: center; gap: 5px;">
          <i class="fa-solid fa-link"></i> ลิงก์แนบเพิ่มเติม (${safeLinks.length} ลิงก์):
        </span>
        <div style="display: flex; gap: 6px; flex-wrap: wrap;">
          ${safeLinks.map((lnk, i) => `
            <a href="${escapeHtml(lnk.url)}" target="_blank" rel="noopener noreferrer" style="padding: 5px 12px; border-radius: 8px; font-size: 0.78rem; font-weight: 700; background: #ffffff; color: #1d4ed8; border: 1px solid #93c5fd; text-decoration: none; display: inline-flex; align-items: center; gap: 5px;" title="${escapeHtml(lnk.url)}">
              <i class="fa-solid fa-arrow-up-right-from-square" style="font-size: 0.7rem;"></i>
              <span>${safeLinks.length > 1 ? `${i + 1}. ` : ''}${escapeHtml(lnk.name || detectLinkPlatformLabel(lnk.url))} ↗</span>
            </a>
          `).join('')}
        </div>
      </div>
  ` : '';

  areaEl.innerHTML = `
    <div style="display: flex; flex-direction: column; width: 100%; height: 100%; gap: 10px;">
      ${linksBarHtml}
      <!-- Multi-file Tabs Bar -->
      <div style="display: flex; align-items: center; justify-content: space-between; border-bottom: 1px solid #e2e8f0; background: #f8fafc; border: 1px solid #e2e8f0; border-radius: 12px; padding: 8px 12px; flex-wrap: wrap; gap: 8px;">
        <div style="display: flex; align-items: center; gap: 8px; flex-wrap: wrap;">
          <span style="font-size: 0.8rem; font-weight: 800; color: #334155; display: inline-flex; align-items: center; gap: 5px;">
            <i class="fa-solid fa-folder-open" style="color: #107548;"></i> ไฟล์แนบ (${safeFiles.length} ไฟล์):
          </span>
          <div style="display: flex; gap: 6px; overflow-x: auto; max-width: 100%; padding-bottom: 2px;">
            ${safeFiles.map((f, i) => {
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

        <button type="button" onclick="downloadAllSubmissionFiles(window.__currentMultiFiles, '${escapeJsAttr(sub?.student_name)}', '${escapeJsAttr(sub?.class_room)}', '${escapeJsAttr(asgId)}', window.__currentMultiLinks)" class="btn" style="background: linear-gradient(135deg, #107548, #059669); color: white; font-size: 0.8rem; font-weight: 800; padding: 6px 14px; border-radius: 8px; display: inline-flex; align-items: center; gap: 6px; border: none; cursor: pointer; box-shadow: 0 2px 8px rgba(16, 117, 72, 0.25);">
          <i class="fa-solid fa-file-zipper"></i> ดาวน์โหลดทั้งหมด (${safeFiles.length} ไฟล์ .zip)
        </button>
      </div>

      <!-- Active File Viewer Area -->
      <div id="multi-file-active-content" style="flex: 1; display: flex; align-items: flex-start; justify-content: center; min-height: 200px; padding-top: 6px;">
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

  const handleDownloadFromFileUrl = (urlVal) => {
    const info = analyzeSubmissionFile(urlVal, sub?.content);
    if (info.filesCount > 1 || (info.filesCount >= 1 && info.linksCount > 0)) {
      downloadAllSubmissionFiles(info.files, studentName || sub?.student_name, classRoom || sub?.class_room, asgId, info.links);
    } else if (info.filesCount === 1 && info.files[0] && info.files[0].url) {
      if (urlVal.trim().startsWith('[')) {
        downloadSingleFileRecord(info.files[0], studentName || sub?.student_name, classRoom || sub?.class_room, asgId, 1);
      } else {
        downloadSubmissionFile(urlVal, studentName || sub?.student_name, classRoom || sub?.class_room, asgId, info);
      }
    } else if (info.linksCount > 0) {
      window.open(info.links[0].url, '_blank', 'noopener,noreferrer');
    } else {
      showToast('ไม่พบไฟล์แนบสำหรับรายการนี้', 'warning');
    }
  };

  if (fileUrl) {
    handleDownloadFromFileUrl(fileUrl);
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
    handleDownloadFromFileUrl(fileUrl);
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
    const cleanNote = stripAutoAttachmentSummary(sub?.content || '');
    if (cleanNote) {
      noteEl.style.display = 'block';
      noteEl.innerHTML = `<strong>ข้อความจากนักเรียน:</strong> ${escapeHtml(cleanNote)}`;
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

  
  // If multi-file, mixed files+links, multi-links, or JSON array payload -> delegate to unified multi-viewer!
  if (fileInfo.isMultiple || fileInfo.isMixed || fileInfo.isMultiLinks || (typeof fileUrl === 'string' && fileUrl.trim().startsWith('['))) {
    if (badgeEl) {
      badgeEl.innerText = fileInfo.label;
      badgeEl.style.background = 'rgba(2, 132, 199, 0.2)';
      badgeEl.style.color = '#0369a1';
    }
    renderMultiFileViewer(areaEl, fileInfo.files, sub, asgId, btnDownload, btnNewTab, fileInfo.links);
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

async function loadAssignmentsData(useCachedOnly = false) {
  try {
    let assignments = OFFLINE_ASSIGNMENTS;
    if (!useCachedOnly && !isStaticOrServerlessHost()) {
      try {
        const fetched = await apiFetch('/assignments');
        if (Array.isArray(fetched) && fetched.length > 0) assignments = fetched;
      } catch (e) {}
    }

    const submissions = (useCachedOnly && Array.isArray(allSubmissionsGlobalCache) && allSubmissionsGlobalCache.length > 0)
      ? allSubmissionsGlobalCache
      : await fetchAllSubmissions();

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
          const isGradedSub = mySub && !isSubmissionEditableByStudent(mySub);
          const safeAsgTitle = escapeJsAttr(asg.title);

          if (isGradedSub) {
            actionBtnHtml = `
              <button type="button" onclick="openWorksheetDetail('${wsId}')" class="btn btn-outline" style="font-size: 0.82rem; padding: 8px 14px; font-weight: 700; border-radius: 10px;">
                <i class="fa-solid fa-book-open mr-1"></i> ดูโจทย์
              </button>
              <button type="button" onclick="previewSubmissionWork('${escapeJsAttr(mySub.id)}', '${escapeJsAttr(mySub.student_name)}', '${escapeJsAttr(asg.id)}')" class="btn" style="background: #0284c7; color: #ffffff; font-size: 0.82rem; padding: 8px 15px; font-weight: 700; border-radius: 10px; box-shadow: 0 2px 8px rgba(0,0,0,0.12);">
                <i class="fa-solid fa-eye mr-1"></i> ดูผลงานที่ส่ง
              </button>
            `;
          } else {
            let btnText = 'ส่งงาน';
            let btnStyle = 'background: #107548; color: #ffffff;';
            let btnIcon = 'fa-cloud-arrow-up';

            if (mySub) {
              if (mySub.status === 'returned' || mySub.status === 'revision_requested') {
                btnText = 'ส่งงานใหม่ (แก้ไข)';
                btnStyle = 'background: #ea580c; color: #ffffff;';
                btnIcon = 'fa-rotate-left';
              } else {
                btnText = 'แก้ไข / เพิ่มไฟล์-ลิงก์';
                btnStyle = 'background: #059669; color: #ffffff;';
                btnIcon = 'fa-pen-to-square';
              }
            }

            actionBtnHtml = `
              <button type="button" onclick="openWorksheetDetail('${wsId}')" class="btn btn-outline" style="font-size: 0.82rem; padding: 8px 14px; font-weight: 700; border-radius: 10px;">
                <i class="fa-solid fa-book-open mr-1"></i> ดูโจทย์
              </button>
              <button type="button" onclick="openSubmitModal('${escapeJsAttr(asg.id)}', '${safeAsgTitle}')" class="btn" style="${btnStyle} font-size: 0.84rem; padding: 8px 16px; font-weight: 700; border-radius: 10px; box-shadow: 0 2px 8px rgba(0,0,0,0.12);">
                <i class="fa-solid ${btnIcon} mr-1"></i> ${btnText}
              </button>
            `;
          }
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
          <div style="width: 54px; height: 54px; border-radius: 50%; background: rgba(0, 180, 0, 0.12); color: var(--portal-green); display: inline-flex; align-items: center; justify-content: center; font-size: 1.45rem; margin-bottom: 12px;">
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
          <div style="font-size: 0.76rem; color: var(--portal-green); font-weight: 700; margin-bottom: 12px; background: rgba(0, 180, 0, 0.08); padding: 8px 12px; border-radius: 8px; border: 1px solid var(--border-color);">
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
        <div style="font-size: 0.76rem; color: var(--portal-green); font-weight: 700; margin-bottom: 12px; background: rgba(0, 180, 0, 0.08); padding: 8px 12px; border-radius: 8px; border: 1px solid var(--border-color); display: flex; justify-content: space-between; align-items: center;">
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

// --- PRO MULTI-FILE & MULTI-LINK ASSIGNMENT SUBMISSION & EDIT SYSTEM ---
let currentSubmitMode = 'upload';
let currentSelectedFiles = []; // Contains File instances (new) and/or { kind:'file', name, size, type, ext, url, isExisting:true }
let currentSelectedFile = null; // backward compatibility
let currentSelectedLinks = []; // Contains { kind:'link', name, url, isExisting?:true }
let currentEditingSubmission = null;
let isLoadingExistingSubmission = false;
let submitModalLoadSeq = 0;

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

// --- MULTI-LINK MANAGEMENT ---
function addSubmissionLink(silent = false) {
  const urlInput = document.getElementById('submit-file-url');
  const labelInput = document.getElementById('submit-link-label');
  const rawUrl = urlInput ? urlInput.value.trim() : '';
  const customLabel = labelInput ? labelInput.value.trim() : '';

  if (!rawUrl) {
    if (!silent) {
      showToast('กรุณาวางลิงก์ผลงานก่อนกดปุ่มเพิ่มลิงก์', 'warning');
      if (urlInput) urlInput.focus();
    }
    return false;
  }

  const normalizedUrl = normalizeSubmissionUrl(rawUrl);
  if (!normalizedUrl) {
    if (!silent) {
      showToast('รูปแบบลิงก์ไม่ถูกต้อง กรุณาวางลิงก์ที่ขึ้นต้นด้วย https:// หรือ http://', 'error');
      if (urlInput) urlInput.focus();
    }
    return false;
  }

  const isDup = currentSelectedLinks.some(l => l.url.toLowerCase() === normalizedUrl.toLowerCase());
  if (isDup) {
    if (!silent) showToast('ลิงก์นี้ถูกเพิ่มไว้ในรายการแล้ว', 'info');
    if (urlInput) urlInput.value = '';
    if (labelInput) labelInput.value = '';
    return true;
  }

  const linkName = customLabel || detectLinkPlatformLabel(normalizedUrl);
  currentSelectedLinks.push({
    kind: 'link',
    name: linkName,
    url: normalizedUrl,
    ext: 'url',
    type: 'text/uri-list',
    size: 0,
    isExisting: false
  });

  if (urlInput) urlInput.value = '';
  if (labelInput) labelInput.value = '';

  renderSelectedLinksList();
  if (!silent) {
    showToast(`เพิ่มลิงก์ "${linkName}" เรียบร้อย (รวม ${currentSelectedLinks.length} ลิงก์)`, 'success');
  }
  return true;
}

function removeSubmissionLink(index) {
  if (index >= 0 && index < currentSelectedLinks.length) {
    const removed = currentSelectedLinks.splice(index, 1);
    renderSelectedLinksList();
    if (removed[0]) {
      showToast(`นำลิงก์ "${removed[0].name}" ออกแล้ว`, 'info');
    }
  }
}

function clearSelectedLinks() {
  currentSelectedLinks = [];
  const urlInput = document.getElementById('submit-file-url');
  const labelInput = document.getElementById('submit-link-label');
  if (urlInput) urlInput.value = '';
  if (labelInput) labelInput.value = '';
  renderSelectedLinksList();
}

function renderSelectedLinksList() {
  const container = document.getElementById('selected-links-container');
  const listEl = document.getElementById('selected-links-list');
  const countBadge = document.getElementById('selected-links-count-badge');

  if (container && listEl) {
    if (currentSelectedLinks.length === 0) {
      container.style.display = 'none';
      listEl.innerHTML = '';
    } else {
      container.style.display = 'block';
      listEl.innerHTML = currentSelectedLinks.map((lnk, idx) => {
        const label = lnk.name || detectLinkPlatformLabel(lnk.url);
        const tagHtml = currentEditingSubmission
          ? (lnk.isExisting
              ? `<span style="font-size: 0.65rem; font-weight: 700; background: #e0f2fe; color: #0369a1; padding: 1px 6px; border-radius: 999px;">ลิงก์เดิม</span>`
              : `<span style="font-size: 0.65rem; font-weight: 700; background: #dcfce7; color: #15803d; padding: 1px 6px; border-radius: 999px;">เพิ่มใหม่</span>`)
          : '';
        return `
          <div style="display: flex; align-items: center; justify-content: space-between; background: #ffffff; border: 1px solid #bfdbfe; border-radius: 10px; padding: 7px 10px; gap: 8px;">
            <div style="display: flex; align-items: center; gap: 9px; overflow: hidden; flex: 1; min-width: 0;">
              <div style="width: 30px; height: 30px; border-radius: 8px; background: #eff6ff; color: #2563eb; display: flex; align-items: center; justify-content: center; flex-shrink: 0; font-size: 0.9rem;">
                <i class="fa-solid fa-link"></i>
              </div>
              <div style="overflow: hidden; text-align: left; flex: 1; min-width: 0;">
                <div style="display: flex; align-items: center; gap: 6px; flex-wrap: wrap;">
                  <span style="font-weight: 700; font-size: 0.82rem; color: #0f172a;">${idx + 1}. ${escapeHtml(label)}</span>
                  ${tagHtml}
                </div>
                <a href="${escapeHtml(lnk.url)}" target="_blank" rel="noopener noreferrer" style="display: block; font-size: 0.72rem; color: #2563eb; white-space: nowrap; text-overflow: ellipsis; overflow: hidden; text-decoration: none;" title="${escapeHtml(lnk.url)}">
                  ${escapeHtml(lnk.url)} ↗
                </a>
              </div>
            </div>
            <button type="button" onclick="removeSubmissionLink(${idx})" style="background: none; border: none; cursor: pointer; padding: 6px; color: #ef4444; border-radius: 6px; flex-shrink: 0;" title="ลบลิงก์นี้">
              <i class="fa-solid fa-trash-can" style="font-size: 0.9rem;"></i>
            </button>
          </div>
        `;
      }).join('');
    }
  }

  if (countBadge) {
    countBadge.innerHTML = `<i class="fa-solid fa-link mr-1"></i> ลิงก์ที่แนบแล้ว (${currentSelectedLinks.length} ลิงก์)`;
  }

  updateSubmitAttachmentsSummary();
}

function updateSubmitAttachmentsSummary() {
  const filesBadge = document.getElementById('tab-badge-files-count');
  const linksBadge = document.getElementById('tab-badge-links-count');
  const summaryEl = document.getElementById('submit-attachments-summary');

  const fCount = currentSelectedFiles.length;
  const lCount = currentSelectedLinks.length;

  if (filesBadge) {
    filesBadge.innerText = String(fCount);
    filesBadge.style.display = fCount > 0 ? 'inline-block' : 'none';
  }
  if (linksBadge) {
    linksBadge.innerText = String(lCount);
    linksBadge.style.display = lCount > 0 ? 'inline-block' : 'none';
  }

  if (summaryEl) {
    if (fCount === 0 && lCount === 0) {
      summaryEl.style.display = 'none';
    } else {
      summaryEl.style.display = 'flex';
      const chunks = [];
      if (fCount > 0) chunks.push(`<span><i class="fa-solid fa-paperclip text-emerald-700 mr-1"></i>${fCount} ไฟล์แนบ</span>`);
      if (lCount > 0) chunks.push(`<span><i class="fa-solid fa-link text-blue-600 mr-1"></i>${lCount} ลิงก์ผลงาน</span>`);
      summaryEl.innerHTML = `
        <span><i class="fa-solid fa-layer-group mr-1"></i> รายการที่จะส่งทั้งหมด:</span>
        <div style="display: flex; align-items: center; gap: 10px; flex-wrap: wrap;">${chunks.join(' <span style="color:#94a3b8;">+</span> ')}</div>
      `;
    }
  }

  // Re-evaluate Google Drive alert across typed URL and added links
  const urlInput = document.getElementById('submit-file-url');
  checkDriveUrl(urlInput ? urlInput.value : '');
}

function renderSelectedFilesList() {
  const container = document.getElementById('selected-files-container');
  const listEl = document.getElementById('selected-files-list');
  const countBadge = document.getElementById('selected-files-count-badge');

  if (!container || !listEl) return;

  if (currentSelectedFiles.length === 0) {
    container.style.display = 'none';
    listEl.innerHTML = '';
    updateSubmitAttachmentsSummary();
    return;
  }

  container.style.display = 'block';

  let totalBytes = 0;
  listEl.innerHTML = currentSelectedFiles.map((file, idx) => {
    const fSize = Number(file.size) || 0;
    totalBytes += fSize;
    const sizeStr = fSize < 1024 * 1024 
      ? (fSize / 1024).toFixed(1) + ' KB' 
      : (fSize / (1024 * 1024)).toFixed(2) + ' MB';

    const ext = (file.ext || (file.name && file.name.includes('.') ? file.name.split('.').pop() : 'bin') || 'bin').toLowerCase();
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

    const tagHtml = currentEditingSubmission
      ? (file.isExisting
          ? `<span style="font-size: 0.65rem; font-weight: 700; background: #e0f2fe; color: #0369a1; padding: 1px 6px; border-radius: 999px;">ไฟล์เดิม</span>`
          : `<span style="font-size: 0.65rem; font-weight: 700; background: #dcfce7; color: #15803d; padding: 1px 6px; border-radius: 999px;">เพิ่มใหม่</span>`)
      : '';

    return `
      <div style="display: flex; align-items: center; justify-content: space-between; background: var(--surface-color); border: 1px solid var(--border-color); border-radius: 10px; padding: 8px 12px; gap: 10px;">
        <div style="display: flex; align-items: center; gap: 10px; overflow: hidden; flex: 1;">
          <div style="width: 32px; height: 32px; border-radius: 8px; background: ${iconBg}; display: flex; align-items: center; justify-content: center; flex-shrink: 0; font-size: 1rem;">
            <i class="fa-solid ${iconClass}"></i>
          </div>
          <div style="overflow: hidden; text-align: left; flex: 1;">
            <div style="display: flex; align-items: center; gap: 6px; flex-wrap: nowrap;">
              <div style="font-weight: 700; font-size: 0.84rem; color: var(--text-main); white-space: nowrap; text-overflow: ellipsis; overflow: hidden;" title="${escapeHtml(file.name)}">
                ${escapeHtml(file.name)}
              </div>
              ${tagHtml}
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

  updateSubmitAttachmentsSummary();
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

// Helper: Save/Update submission to Supabase with timeout + 1 auto-retry for mobile networks
// When editing an existing ungraded submission, uses PATCH first (enforces RLS & detects concurrent grading!)
async function postSubmissionToSupabase(submissionRecord, progressTextEl, isEditMode = false) {
  const maxAttempts = 2;
  let lastError = null;

  for (let attempt = 1; attempt <= maxAttempts; attempt++) {
    const controller = typeof AbortController !== 'undefined' ? new AbortController() : null;
    const timeoutId = controller ? setTimeout(() => controller.abort(), 45000) : null;
    try {
      if (progressTextEl && attempt > 1) {
        progressTextEl.innerText = 'กำลังลองเชื่อมต่อส่งงานอีกครั้ง...';
      }

      if (isEditMode && submissionRecord.id) {
        const patchBody = JSON.stringify({
          content: submissionRecord.content,
          file_url: submissionRecord.file_url,
          score: null,
          status: 'submitted',
          submitted_at: submissionRecord.submitted_at
        });
        const patchRes = await fetch(`${SUPABASE_REST_URL}/submissions?id=eq.${encodeURIComponent(submissionRecord.id)}`, {
          method: 'PATCH',
          headers: {
            'apikey': SUPABASE_ANON_KEY,
            'Authorization': `Bearer ${typeof getAuthBearerToken === 'function' ? getAuthBearerToken() : SUPABASE_ANON_KEY}`,
            'Content-Type': 'application/json',
            'Prefer': 'return=representation'
          },
          body: patchBody,
          signal: controller ? controller.signal : undefined
        });
        if (timeoutId) clearTimeout(timeoutId);

        if (patchRes.ok) {
          const updatedRows = await patchRes.json().catch(() => null);
          if (Array.isArray(updatedRows) && updatedRows.length > 0) {
            return { ok: true, status: patchRes.status };
          }
          // 0 rows updated -> either already graded by teacher OR record only existed locally!
          // Check current remote status to distinguish cleanly
          try {
            const checkRes = await fetch(`${SUPABASE_REST_URL}/submissions?id=eq.${encodeURIComponent(submissionRecord.id)}&select=id,status,score`, {
              headers: {
                'apikey': SUPABASE_ANON_KEY,
                'Authorization': `Bearer ${typeof getAuthBearerToken === 'function' ? getAuthBearerToken() : SUPABASE_ANON_KEY}`
              }
            });
            if (checkRes.ok) {
              const rows = await checkRes.json();
              if (Array.isArray(rows) && rows.length > 0 && (rows[0].status === 'graded' || rows[0].score !== null)) {
                return { ok: false, status: 403, message: 'ALREADY_GRADED', gradedScore: rows[0].score };
              }
            }
          } catch (e) {}
          // Otherwise fall through to POST upsert below
        } else {
          const errText = await patchRes.text().catch(() => '');
          let errMsg = '';
          try { errMsg = JSON.parse(errText).message || ''; } catch (e) { errMsg = errText.slice(0, 120); }
          lastError = { status: patchRes.status, message: errMsg };
          if (patchRes.status === 413 || patchRes.status === 400) {
            return { ok: false, status: patchRes.status, message: errMsg };
          }
          if (attempt < maxAttempts) {
            await new Promise(r => setTimeout(r, 1500));
            continue;
          }
          return { ok: false, status: lastError.status, message: lastError.message };
        }
      }

      const payloadStr = JSON.stringify({ ...submissionRecord, score: null });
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

      // Don't retry client payload errors (413 / 400 / 403)
      if (sbRes.status === 413 || sbRes.status === 400 || sbRes.status === 403) {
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
  const driveRegex = /drive\.google\.com|docs\.google\.com/i;
  const hasDriveInInput = driveRegex.test(String(url || ''));
  const hasDriveInList = currentSelectedLinks.some(l => driveRegex.test(String(l.url || '')));
  alertBox.style.display = (hasDriveInInput || hasDriveInList) ? 'block' : 'none';
}

async function openSubmitModal(asgId, title) {
  if (!currentUser) {
    showToast('กรุณาเข้าสู่ระบบด้วยบัญชีนักเรียนก่อนส่งงาน', 'warning');
    openLoginModal();
    return;
  }
  if (currentUser.role !== 'student') {
    showToast('บัญชีผู้สอน/แอดมินไม่สามารถส่งงานได้ กรุณาเข้าสู่ระบบด้วยบัญชีนักเรียน', 'info');
    return;
  }

  // Ensure submissions cache is loaded so we accurately know if student already submitted
  if (!Array.isArray(allSubmissionsGlobalCache) || allSubmissionsGlobalCache.length === 0) {
    try {
      await fetchAllSubmissions();
    } catch (e) {}
  }

  const existingSub = (Array.isArray(allSubmissionsGlobalCache) ? allSubmissionsGlobalCache : [])
    .find(s => s.assignment_id === asgId && isMySubmission(s, currentUser)) || null;

  // Block editing if teacher has ALREADY graded this assignment
  if (existingSub && !isSubmissionEditableByStudent(existingSub)) {
    const matchedAsg = OFFLINE_ASSIGNMENTS.find(a => a.id === asgId);
    const maxPts = existingSub.total_points || matchedAsg?.total_points || 10;
    showToast(`งานนี้ครูตรวจให้คะแนนแล้ว (${existingSub.score}/${maxPts} คะแนน) ไม่สามารถแก้ไขได้ — เปิดดูผลงานที่ส่งไว้`, 'info');
    previewSubmissionWork(existingSub.id, existingSub.student_name, asgId);
    return;
  }

  const mySeq = ++submitModalLoadSeq;
  currentEditingSubmission = existingSub;
  isLoadingExistingSubmission = false;

  document.getElementById('submit-asg-id').value = asgId;
  const modalTitle = document.getElementById('modal-asg-title');
  const isReturned = existingSub && (existingSub.status === 'returned' || existingSub.status === 'revision_requested');
  if (modalTitle) {
    if (isReturned) modalTitle.innerText = `แก้ไขงานตามครูแจ้ง: ${title}`;
    else if (existingSub) modalTitle.innerText = `แก้ไขงานที่ส่งแล้ว: ${title}`;
    else modalTitle.innerText = `ยื่นส่งงาน: ${title}`;
  }

  const userInfoText = document.getElementById('submit-user-info-text');
  if (userInfoText && currentUser) {
    const rawName = currentUser.full_name || currentUser.username || 'นักเรียน';
    const roomStr = currentUser.class_room ? `(${currentUser.class_room})` : '';
    const cleanDisplay = (roomStr && rawName.includes(roomStr)) ? rawName : `${rawName} ${roomStr}`.trim();
    userInfoText.innerText = `ผู้ส่งงาน: ${cleanDisplay}`;
  }

  // Edit mode banner setup
  const editBanner = document.getElementById('submit-edit-mode-banner');
  const editBannerIcon = document.getElementById('submit-edit-banner-icon');
  const editBannerTitle = document.getElementById('submit-edit-banner-title');
  const editBannerDesc = document.getElementById('submit-edit-banner-desc');
  const loadingBox = document.getElementById('submit-loading-existing');
  const submitBtn = document.getElementById('btn-submit-work');

  if (editBanner) {
    if (existingSub) {
      editBanner.style.display = 'block';
      if (isReturned) {
        editBanner.style.background = '#fff7ed';
        editBanner.style.borderColor = '#fb923c';
        if (editBannerIcon) { editBannerIcon.className = 'fa-solid fa-rotate-left'; editBannerIcon.style.color = '#ea580c'; }
        if (editBannerTitle) { editBannerTitle.innerText = 'งานถูกส่งกลับให้แก้ไข (กรุณาแก้ไขและส่งใหม่)'; editBannerTitle.style.color = '#c2410c'; }
        if (editBannerDesc) {
          editBannerDesc.style.color = '#9a3412';
          editBannerDesc.innerText = existingSub.feedback
            ? `คำแนะนำจากครู: ${existingSub.feedback}`
            : 'คุณสามารถอัปโหลดไฟล์เพิ่ม เปลี่ยนไฟล์ หรือเพิ่มลิงก์ได้มากกว่า 1 ลิงก์';
        }
      } else {
        editBanner.style.background = '#eff6ff';
        editBanner.style.borderColor = '#93c5fd';
        if (editBannerIcon) { editBannerIcon.className = 'fa-solid fa-pen-to-square'; editBannerIcon.style.color = '#2563eb'; }
        if (editBannerTitle) { editBannerTitle.innerText = 'กำลังแก้ไขงานที่ส่งแล้ว (ครูยังไม่ตรวจ)'; editBannerTitle.style.color = '#1d4ed8'; }
        if (editBannerDesc) {
          editBannerDesc.style.color = '#1e40af';
          editBannerDesc.innerText = 'คุณสามารถแก้ไขข้อความ เพิ่ม/ลบไฟล์ และเพิ่มลิงก์ได้มากกว่า 1 ลิงก์ จนกว่าครูจะตรวจให้คะแนน';
        }
      }
    } else {
      editBanner.style.display = 'none';
    }
  }

  // Reset form states
  currentSelectedFiles = [];
  currentSelectedFile = null;
  currentSelectedLinks = [];
  const fileInput = document.getElementById('submit-file-input');
  if (fileInput) fileInput.value = '';
  const urlInput = document.getElementById('submit-file-url');
  if (urlInput) urlInput.value = '';
  const labelInput = document.getElementById('submit-link-label');
  if (labelInput) labelInput.value = '';
  const contentInput = document.getElementById('submit-content');
  if (contentInput) contentInput.value = existingSub ? stripAutoAttachmentSummary(existingSub.content || '') : '';
  const driveAlert = document.getElementById('drive-perm-alert');
  if (driveAlert) driveAlert.style.display = 'none';
  const progressWrap = document.getElementById('upload-progress-wrap');
  if (progressWrap) progressWrap.style.display = 'none';
  if (loadingBox) loadingBox.style.display = 'none';

  renderSelectedFilesList();
  renderSelectedLinksList();

  if (submitBtn) {
    submitBtn.disabled = false;
    submitBtn.innerHTML = existingSub
      ? '<i class="fa-solid fa-floppy-disk mr-1"></i> บันทึกการแก้ไขงาน'
      : '<i class="fa-solid fa-paper-plane mr-1"></i> ยืนยันการส่งงาน';
  }

  switchSubmitMode('upload');
  openModal('modal-submit-assignment');

  // If editing an existing ungraded submission, load its full attachments (files + links)
  if (existingSub) {
    let resolvedFileUrl = existingSub.file_url || submissionFileCache[existingSub.id] || '';
    let resolvedContent = existingSub.content || '';

    // Always fetch full file_url from Supabase if not cached (since list fetch omits large file_url!)
    const needsRemoteFetch = !resolvedFileUrl && (existingSub.has_file || /\[(ไฟล์แนบ|ลิงก์แนบ)/i.test(resolvedContent) || !submissionFileCache[existingSub.id]);
    if (needsRemoteFetch) {
      isLoadingExistingSubmission = true;
      if (loadingBox) loadingBox.style.display = 'block';
      if (submitBtn) {
        submitBtn.disabled = true;
        submitBtn.innerHTML = '<i class="fa-solid fa-circle-notch fa-spin mr-1"></i> กำลังโหลดงานเดิม...';
      }
      try {
        const res = await fetch(`${SUPABASE_REST_URL}/submissions?id=eq.${encodeURIComponent(existingSub.id)}&select=file_url,content,status,score`, {
          headers: {
            'apikey': SUPABASE_ANON_KEY,
            'Authorization': `Bearer ${typeof getAuthBearerToken === 'function' ? getAuthBearerToken() : SUPABASE_ANON_KEY}`
          }
        });
        if (mySeq !== submitModalLoadSeq) return; // User opened a different modal
        if (res.ok) {
          const rows = await res.json();
          if (Array.isArray(rows) && rows[0]) {
            // Re-check if teacher graded it in the meantime!
            if (rows[0].status === 'graded' || (rows[0].score !== null && rows[0].score !== undefined)) {
              existingSub.status = rows[0].status;
              existingSub.score = rows[0].score;
              isLoadingExistingSubmission = false;
              closeModal('modal-submit-assignment');
              showToast(`ครูเพิ่งตรวจให้คะแนนงานนี้แล้ว (${rows[0].score} คะแนน) ไม่สามารถแก้ไขได้`, 'warning');
              loadAssignmentsData();
              return;
            }
            if (rows[0].file_url) {
              resolvedFileUrl = rows[0].file_url;
              submissionFileCache[existingSub.id] = resolvedFileUrl;
              existingSub.file_url = resolvedFileUrl;
            }
            if (rows[0].content) {
              resolvedContent = rows[0].content;
              existingSub.content = resolvedContent;
              if (contentInput && !contentInput.value.trim()) {
                contentInput.value = stripAutoAttachmentSummary(resolvedContent);
              }
            }
          }
        }
      } catch (fetchErr) {
        console.warn('Could not load existing submission attachments:', fetchErr);
      } finally {
        if (mySeq === submitModalLoadSeq) {
          isLoadingExistingSubmission = false;
          if (loadingBox) loadingBox.style.display = 'none';
          if (submitBtn) {
            submitBtn.disabled = false;
            submitBtn.innerHTML = '<i class="fa-solid fa-floppy-disk mr-1"></i> บันทึกการแก้ไขงาน';
          }
        }
      }
    }

    if (mySeq !== submitModalLoadSeq) return;

    const extracted = extractAttachmentsFromSubmission(resolvedFileUrl, resolvedContent);
    // Only keep files that actually have data/url (or loaded successfully)
    currentSelectedFiles = extracted.files.filter(f => Boolean(f.url)).map(f => ({ ...f, isExisting: true }));
    currentSelectedFile = currentSelectedFiles[0] || null;
    currentSelectedLinks = extracted.links.map(l => ({ ...l, isExisting: true }));

    renderSelectedFilesList();
    renderSelectedLinksList();

    // Open Links tab automatically if existing submission has only links (0 files)
    if (currentSelectedFiles.length === 0 && currentSelectedLinks.length > 0) {
      switchSubmitMode('link');
    } else {
      switchSubmitMode('upload');
    }
  }
}

async function doSubmitAssignment() {
  if (isLoadingExistingSubmission) {
    showToast('กรุณารอสักครู่ ระบบกำลังโหลดข้อมูลไฟล์และลิงก์เดิมของคุณ...', 'info');
    return;
  }

  const assignment_id = document.getElementById('submit-asg-id').value;
  const contentInput = document.getElementById('submit-content');
  const userText = contentInput ? contentInput.value.trim() : '';
  const submitBtn = document.getElementById('btn-submit-work');
  const progressWrap = document.getElementById('upload-progress-wrap');
  const progressBar = document.getElementById('upload-progress-bar');
  const progressPct = document.getElementById('upload-progress-pct');
  const progressText = document.getElementById('upload-progress-text');

  const isEditMode = Boolean(currentEditingSubmission);
  const restoreBtnHtml = isEditMode
    ? '<i class="fa-solid fa-floppy-disk mr-1"></i> บันทึกการแก้ไขงาน'
    : '<i class="fa-solid fa-paper-plane mr-1"></i> ยืนยันการส่งงาน';

  if (currentEditingSubmission && !isSubmissionEditableByStudent(currentEditingSubmission)) {
    showToast('งานนี้ได้รับการตรวจให้คะแนนแล้ว ไม่สามารถแก้ไขได้', 'error');
    closeModal('modal-submit-assignment');
    return;
  }

  // Auto-capture any link typed in the URL input box even if student didn't click "+ เพิ่มลิงก์"
  const pendingUrlInput = document.getElementById('submit-file-url');
  if (pendingUrlInput && pendingUrlInput.value.trim()) {
    const okLink = addSubmissionLink(false);
    if (!okLink) return; // Invalid URL error already shown
  }

  const totalFiles = currentSelectedFiles.length;
  const totalLinks = currentSelectedLinks.length;

  if (totalFiles === 0 && totalLinks === 0 && !userText) {
    showToast('กรุณาอัปโหลดไฟล์ แนบลิงก์ หรือพิมพ์รายละเอียดงานอย่างน้อย 1 อย่าง', 'error');
    return;
  }

  let fileRecords = [];
  const linkRecords = currentSelectedLinks.map(l => ({
    kind: 'link',
    name: l.name || detectLinkPlatformLabel(l.url),
    url: l.url,
    ext: 'url',
    type: 'text/uri-list',
    size: 0
  }));

  // 1. Encode all selected files (preserving existing files directly + compressing/encoding new files)
  if (totalFiles > 0) {
    try {
      if (submitBtn) {
        submitBtn.disabled = true;
        submitBtn.innerHTML = '<i class="fa-solid fa-circle-notch fa-spin mr-1"></i> กำลังเตรียมไฟล์...';
      }
      if (progressWrap) progressWrap.style.display = 'block';

      const encodeSelectedFiles = async (maxDim, quality) => {
        const records = [];
        for (let i = 0; i < totalFiles; i++) {
          const item = currentSelectedFiles[i];
          const pct = Math.round(((i + 0.5) / totalFiles) * 80);
          if (progressBar) progressBar.style.width = pct + '%';
          if (progressPct) progressPct.innerText = pct + '%';

          // Existing already-encoded file -> preserve directly!
          if (item && item.isExisting && typeof item.url === 'string' && item.url) {
            if (progressText) {
              progressText.innerText = `คงไฟล์เดิม (${i + 1}/${totalFiles}): ${item.name}`;
            }
            records.push({
              kind: 'file',
              name: item.name,
              size: Number(item.size) || Math.round((item.url.length * 3) / 4),
              type: item.type || 'application/octet-stream',
              ext: (item.ext || (item.name.split('.').pop() || 'bin')).toLowerCase(),
              url: item.url
            });
            continue;
          }

          const isImg = isImageUploadFile(item);
          if (progressText) {
            progressText.innerText = isImg
              ? `กำลังย่อขนาดรูปภาพ (${i + 1}/${totalFiles}): ${item.name}`
              : `กำลังเตรียมไฟล์ (${i + 1}/${totalFiles}): ${item.name}`;
          }

          let fileDataUrl = '';
          const shouldCompress = isImg && (item.size > 300 * 1024 || totalFiles > 1 || maxDim < 1400);
          if (shouldCompress) {
            fileDataUrl = await compressImageFile(item, maxDim, quality);
          } else {
            fileDataUrl = await readFileAsDataUrl(item);
          }

          if (!fileDataUrl) {
            throw new Error(`ไม่สามารถอ่านไฟล์ "${item.name}" ได้ กรุณาลองเลือกไฟล์ใหม่อีกครั้ง`);
          }

          const finalExt = (shouldCompress && fileDataUrl.startsWith('data:image/jpeg'))
            ? 'jpg'
            : (item.name.split('.').pop() || 'bin').toLowerCase();
          const finalType = (shouldCompress && fileDataUrl.startsWith('data:image/jpeg'))
            ? 'image/jpeg'
            : (item.type || 'application/octet-stream');

          records.push({
            kind: 'file',
            name: item.name,
            size: Math.round((fileDataUrl.length * 3) / 4),
            type: finalType,
            ext: finalExt,
            url: fileDataUrl
          });
        }
        return records;
      };

      fileRecords = await encodeSelectedFiles(1400, 0.78);
      let candidateSerialized = serializeSubmissionAttachments(fileRecords, linkRecords) || '';

      // If payload is > 4.2MB and has new images, re-compress new images more tightly for mobile reliability
      const hasNewImages = currentSelectedFiles.some(f => !f.isExisting && isImageUploadFile(f));
      if (candidateSerialized.length > 4.2 * 1024 * 1024 && hasNewImages) {
        if (progressText) progressText.innerText = 'ไฟล์ภาพมีขนาดใหญ่ กำลังบีบอัดเพิ่มเติมเพื่อให้ส่งผ่านมือถือได้เร็วขึ้น...';
        fileRecords = await encodeSelectedFiles(1024, 0.62);
        candidateSerialized = serializeSubmissionAttachments(fileRecords, linkRecords) || '';
      }

      // Guard against oversized payloads (e.g. huge PDFs)
      if (candidateSerialized.length > 8.5 * 1024 * 1024) {
        const mb = (candidateSerialized.length / (1024 * 1024)).toFixed(1);
        throw new Error(`ขนาดไฟล์รวมใหญ่เกินไป (${mb} MB) แนะนำให้ลบไฟล์ขนาดใหญ่บางไฟล์ หรืออัปโหลดลง Google Drive แล้วส่งผ่านแท็บ "2. แนบลิงก์"`);
      }

      if (progressBar) progressBar.style.width = '90%';
      if (progressPct) progressPct.innerText = '90%';
      if (progressText) progressText.innerText = 'เตรียมไฟล์เสร็จแล้ว กำลังส่งขึ้นระบบ...';

    } catch (uploadErr) {
      console.error('File process error:', uploadErr);
      showToast(uploadErr.message || 'เกิดข้อผิดพลาดในการเตรียมไฟล์ กรุณาลองใหม่อีกครั้ง', 'error', 6500);
      if (submitBtn) {
        submitBtn.disabled = false;
        submitBtn.innerHTML = restoreBtnHtml;
      }
      if (progressWrap) progressWrap.style.display = 'none';
      return;
    }
  }

  const file_url = serializeSubmissionAttachments(fileRecords, linkRecords);
  const finalContent = buildSubmissionContent(userText, fileRecords, linkRecords);

  // 2. Build Submission Record
  try {
    if (submitBtn) {
      submitBtn.disabled = true;
      submitBtn.innerHTML = isEditMode
        ? '<i class="fa-solid fa-circle-notch fa-spin mr-1"></i> กำลังบันทึกการแก้ไข...'
        : '<i class="fa-solid fa-circle-notch fa-spin mr-1"></i> กำลังส่งงานเข้าระบบ...';
    }
    if (progressWrap && totalFiles > 0) {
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
    const subId = (currentEditingSubmission && currentEditingSubmission.id)
      ? currentEditingSubmission.id
      : `sub-${studentId}-${assignment_id}`;

    const submissionRecord = {
      id: subId,
      assignment_id: assignment_id,
      student_id: String(studentId),
      student_name: studentName,
      class_room: classRoom,
      content: finalContent,
      file_url: file_url || null,
      status: 'submitted',
      submitted_at: new Date().toISOString()
    };

    // 3. Direct Save/Update to Supabase Cloud REST API
    const sbResult = await postSubmissionToSupabase(submissionRecord, progressText, isEditMode);
    if (sbResult.message === 'ALREADY_GRADED') {
      closeModal('modal-submit-assignment');
      showToast(`ครูได้ตรวจและให้คะแนนงานนี้แล้ว (${sbResult.gradedScore ?? ''} คะแนน) จึงไม่สามารถแก้ไขได้`, 'warning');
      if (typeof loadAssignmentsData === 'function') loadAssignmentsData();
      return;
    }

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
      } else if (sbResult.status === 403) {
        throw new Error('ไม่สามารถแก้ไขงานได้ (อาจได้รับการตรวจคะแนนแล้ว หรือหมดสิทธิ์เข้าถึง กรุณารีเฟรชหน้าเว็บ)');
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
    if (progressText) progressText.innerText = isEditMode ? 'บันทึกการแก้ไขเรียบร้อย!' : 'ส่งงานสำเร็จ!';

    // 5. Persist full file in RAM cache and ONLY lightweight metadata in localStorage (prevents iOS QuotaExceededError!)
    if (file_url) {
      submissionFileCache[subId] = file_url;
    } else {
      delete submissionFileCache[subId];
    }
    safeSaveSubmissionToLocalStorage(submissionRecord);

    // Update global memory array
    if (Array.isArray(allSubmissionsGlobalCache)) {
      const gIdx = allSubmissionsGlobalCache.findIndex(s => s.id === subId);
      const updatedCacheEntry = {
        ...submissionRecord,
        score: null,
        has_file: Boolean(file_url)
      };
      if (gIdx >= 0) {
        allSubmissionsGlobalCache[gIdx] = { ...allSubmissionsGlobalCache[gIdx], ...updatedCacheEntry };
      } else {
        allSubmissionsGlobalCache.unshift(updatedCacheEntry);
      }
    }

    // UI feedback + Centered Proof Popup Modal
    const matchedAsgObj = OFFLINE_ASSIGNMENTS.find(a => a.id === assignment_id);
    const asgDisplayTitle = matchedAsgObj
      ? matchedAsgObj.title
      : (document.getElementById('modal-asg-title')?.innerText.replace(/^(ยื่นส่งงาน|แก้ไขงานที่ส่งแล้ว|แก้ไขงานตามครูแจ้ง):\s*/, '') || assignment_id);

    const summaryParts = [];
    if (fileRecords.length === 1) summaryParts.push(`ไฟล์ ${fileRecords[0].name}`);
    else if (fileRecords.length > 1) summaryParts.push(`${fileRecords.length} ไฟล์แนบ`);
    if (linkRecords.length === 1) summaryParts.push(`1 ลิงก์ (${linkRecords[0].name})`);
    else if (linkRecords.length > 1) summaryParts.push(`${linkRecords.length} ลิงก์ผลงาน`);
    const filesSummary = (isEditMode ? 'บันทึกการแก้ไข: ' : '') + (summaryParts.length > 0 ? summaryParts.join(' + ') : 'ส่งคำอธิบาย/ข้อความ');

    currentEditingSubmission = null;
    closeModal('modal-submit-assignment');
    showSubmitSuccessModal({
      studentName: `${studentName} (${classRoom})`,
      asgTitle: asgDisplayTitle,
      filesSummary,
      submittedAt: submissionRecord.submitted_at
    });

    // Refresh assignments, worksheets, home workspace, and teacher views
    if (activeTab === 'assignments') {
      loadAssignmentsData();
    }
    if (activeTab === 'worksheets' && typeof loadWorksheetsData === 'function') {
      loadWorksheetsData();
    }
    if (typeof renderHomeRoleWorkspace === 'function') {
      renderHomeRoleWorkspace();
    }
    if (currentUser && currentUser.role === 'teacher' && typeof renderTeacherPendingSubmissions === 'function') {
      renderTeacherPendingSubmissions();
    }

  } catch (err) {
    console.error('Submit error:', err);
    showToast('เกิดข้อผิดพลาดในการส่งงาน: ' + (err.message || 'กรุณาลองใหม่อีกครั้ง'), 'error', 6500);
  } finally {
    if (submitBtn) {
      submitBtn.disabled = false;
      submitBtn.innerHTML = restoreBtnHtml;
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
      fileContainer.innerHTML = renderSubmissionAttachmentsHtml(sub, 'grade');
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
  window.isSubmissionEditableByStudent = isSubmissionEditableByStudent;
  window.addSubmissionLink = addSubmissionLink;
  window.removeSubmissionLink = removeSubmissionLink;
  window.clearSelectedLinks = clearSelectedLinks;
  window.renderSubmissionAttachmentsHtml = renderSubmissionAttachmentsHtml;
  window.analyzeSubmissionFile = analyzeSubmissionFile;
  window.extractAttachmentsFromSubmission = extractAttachmentsFromSubmission;
  window.serializeSubmissionAttachments = serializeSubmissionAttachments;
  window.stripAutoAttachmentSummary = stripAutoAttachmentSummary;
  window.buildSubmissionContent = buildSubmissionContent;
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


