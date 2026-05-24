const GRADES = [
  { l: 'A+', gp: 4.00 }, { l: 'A',  gp: 4.00 }, { l: 'A-', gp: 3.70 },
  { l: 'B+', gp: 3.30 }, { l: 'B',  gp: 3.00 }, { l: 'B-', gp: 2.70 },
  { l: 'C+', gp: 2.30 }, { l: 'C',  gp: 2.00 }, { l: 'C-', gp: 1.70 },
  { l: 'D+', gp: 1.30 }, { l: 'D',  gp: 1.00 }, { l: 'E/F', gp: 0.00 },
];

const TECH_ELECTIVES = [
  { code: 'CO5010', name: 'Advanced Embedded Systems',                    cr: 3 },
  { code: 'CO5020', name: 'Advanced Computer Architecture',               cr: 3 },
  { code: 'CO5030', name: 'Advanced Operating Systems',                   cr: 3 },
  { code: 'CO5040', name: 'Compilers',                                    cr: 3 },
  { code: 'CO5050', name: 'Programming Language',                         cr: 3 },
  { code: 'CO5060', name: 'Theory of Computation',                        cr: 3 },
  { code: 'CO5070', name: 'Parallel Computation and Algorithms',          cr: 3 },
  { code: 'CO5080', name: 'Cyber Physical Systems',                       cr: 3 },
  { code: 'CO5090', name: 'Advanced Algorithms',                          cr: 2 },
  { code: 'CO5210', name: 'Advanced Computer Communication Networks',     cr: 3 },
  { code: 'CO5220', name: 'Optical Communication Networks',               cr: 3 },
  { code: 'CO5230', name: 'Network Virtualization',                       cr: 3 },
  { code: 'CO5240', name: 'Cybersecurity',                                cr: 3 },
  { code: 'CO5310', name: 'Applied Software Architecture',                cr: 3 },
  { code: 'CO5320', name: 'Advanced Database Systems',                    cr: 3 },
  { code: 'CO5410', name: 'Applied Data Science',                         cr: 3 },
  { code: 'CO5420', name: 'Artificial Neural Networks and Deep Learning', cr: 3 },
  { code: 'CO5430', name: 'Image Processing',                             cr: 3 },
  { code: 'CO5440', name: 'Data Engineering',                             cr: 3 },
  { code: 'CO5450', name: 'Game Theory and Markov Decision Processes',    cr: 3 },
  { code: 'CO5460', name: 'Computer Vision',                              cr: 3 },
  { code: 'CO5470', name: 'Natural Language Processing',                  cr: 2 },
  { code: 'CO5480', name: 'Data Warehousing & Big Data Analytics',        cr: 3 },
  { code: 'CO5510', name: 'Formal Verification Tools and Techniques',     cr: 3 },
  { code: 'CO5520', name: 'Mathematics of Cryptography',                  cr: 3 },
  { code: 'CO5530', name: 'Computational Bioengineering',                 cr: 3 },
  { code: 'CO5540', name: 'Trends in Internet of Things',                 cr: 3 },
];

const ELECTIVE_SLOTS = {
  sem4: [{ slotId: 'sem4_el1', label: 'Technical Elective 1', maxCr: 3 }],
  sem5: [{ slotId: 'sem5_el1', label: 'Technical Elective 1', maxCr: 3 },
         { slotId: 'sem5_el2', label: 'Technical Elective 2', maxCr: 3 }],
  sem6: [{ slotId: 'sem6_el1', label: 'Technical Elective 1', maxCr: 3 },
         { slotId: 'sem6_el2', label: 'Technical Elective 2', maxCr: 3 }],
  sem7: [{ slotId: 'sem7_el1', label: 'Technical Elective 1', maxCr: 3 },
         { slotId: 'sem7_el2', label: 'Technical Elective 2', maxCr: 3 },
         { slotId: 'sem7_el3', label: 'Technical Elective 3', maxCr: 3 },
         { slotId: 'sem7_el4', label: 'Technical Elective 4', maxCr: 1 }],
};

const SEMESTERS = [
  { id: 'sem1', label: 'SEM 1', courses: [
    { code: 'CE1010',  name: 'Engineering Mechanics',           cr: 3, type: 'core',    cgpa: true },
    { code: 'CO1010',  name: 'Programming for Engineers I',     cr: 3, type: 'core',    cgpa: true },
    { code: 'EE1010',  name: 'Electricity',                     cr: 3, type: 'core',    cgpa: true },
    { code: 'EF1010',  name: 'English for Communication I',     cr: 3, type: 'core',    cgpa: true },
    { code: 'EM1010',  name: 'Calculus I',                      cr: 4, type: 'core',    cgpa: true },
    { code: 'MA1100',  name: 'Ethics and Sustainability',       cr: 2, type: 'core',    cgpa: true },
  ]},
  { id: 'sem2', label: 'SEM 2', courses: [
    { code: 'CO1020',  name: 'Computer Systems Programming',    cr: 5, type: 'core',    cgpa: true },
    { code: 'CO1030',  name: 'Data Structures & Algorithms I',  cr: 2, type: 'core',    cgpa: true },
    { code: 'EE1810',  name: 'Electronics',                     cr: 3, type: 'core',    cgpa: true },
    { code: 'EM1020',  name: 'Linear Algebra',                  cr: 3, type: 'core',    cgpa: true },
    { code: 'EM1030',  name: 'Differential Equations',          cr: 2, type: 'core',    cgpa: true },
    { code: 'EM1050',  name: 'Discrete Mathematics',            cr: 3, type: 'core',    cgpa: true },
  ]},
  { id: 'short1', label: 'SHORT 1', courses: [
    { code: 'EFXX',    name: 'General Electives',               cr: 9, type: 'elective',cgpa: false },
  ]},
  { id: 'sem3', label: 'SEM 3', courses: [
    { code: 'CO2010',  name: 'Digital Circuits Design',         cr: 4, type: 'core',    cgpa: true },
    { code: 'CO2020',  name: 'Computer Networking',             cr: 3, type: 'core',    cgpa: true },
    { code: 'CO2030',  name: 'Data Structures & Algorithms II', cr: 3, type: 'core',    cgpa: true },
    { code: 'CO2040',  name: 'Software Design and Development', cr: 2, type: 'core',    cgpa: true },
    { code: 'CO2060a', name: 'Software Systems Design Project', cr: 1, type: 'project', cgpa: true, note: '½ of 2cr project' },
    { code: 'EM2020',  name: 'Probability and Statistics',      cr: 2, type: 'core',    cgpa: true },
    { code: 'EM2060',  name: 'Numerical Methods',               cr: 3, type: 'core',    cgpa: true },
  ]},
  { id: 'sem4', label: 'SEM 4', courses: [
    { code: 'CO2050',  name: 'Database Systems',                cr: 2, type: 'core',    cgpa: true },
    { code: 'CO2060b', name: 'Software Systems Design Project', cr: 1, type: 'project', cgpa: true, note: '½ of 2cr project' },
    { code: 'CO2070',  name: 'Computer Architecture',           cr: 4, type: 'core',    cgpa: true },
    { code: 'CO2080',  name: 'Network Design Principles',       cr: 3, type: 'core',    cgpa: true },
    { code: 'EE2820',  name: 'Applied Electronics',             cr: 3, type: 'core',    cgpa: true },
    { code: 'EM2010',  name: 'Calculus II',                     cr: 2, type: 'core',    cgpa: true },
  ]},
  { id: 'sem5', label: 'SEM 5', courses: [
    { code: 'CO3010',  name: 'Embedded Systems',                cr: 4, type: 'core',    cgpa: true },
    { code: 'CO3040',  name: 'Cloud Computing Systems',         cr: 3, type: 'core',    cgpa: true },
    { code: 'CO3060a', name: 'Computer Systems Design Project', cr: 3, type: 'project', cgpa: true, note: '½ of 6cr project' },
    { code: 'EF1020',  name: 'English for Communication II',    cr: 2, type: 'core',    cgpa: true },
  ]},
  { id: 'sem6', label: 'SEM 6', courses: [
    { code: 'CO3020',  name: 'Operating Systems',               cr: 3, type: 'core',    cgpa: true },
    { code: 'CO3030',  name: 'Computer Systems Security',       cr: 2, type: 'core',    cgpa: true },
    { code: 'CO3050',  name: 'Signal Processing',               cr: 3, type: 'core',    cgpa: true },
    { code: 'CO3060b', name: 'Computer Systems Design Project', cr: 3, type: 'project', cgpa: true, note: '½ of 6cr project' },
    { code: 'CO3090',  name: 'Machine Learning Theory',         cr: 2, type: 'core',    cgpa: true },
    { code: 'CO3100',  name: 'Research Methodology',            cr: 1, type: 'core',    cgpa: true },
  ]},
  { id: 'short2', label: 'SHORT 2', courses: [
    { code: 'CO4010',  name: 'Professional Practices',          cr: 2, type: 'core',    cgpa: true },
    { code: 'CO4020',  name: 'Software Project Management',     cr: 2, type: 'core',    cgpa: true },
    { code: 'CO4030',  name: 'Information Systems Management',  cr: 2, type: 'core',    cgpa: true },
    { code: 'CO4060a', name: 'CE Research Project',             cr: 3, type: 'project', cgpa: true, note: '½ of 6cr project' },
  ]},
  { id: 'sem7', label: 'SEM 7', courses: [
    { code: 'CO3070',  name: 'Fundamentals of Artificial Intel.', cr: 3, type: 'core',    cgpa: true },
    { code: 'CO3080',  name: 'Applied Operating Systems',          cr: 2, type: 'core',    cgpa: true },
    { code: 'CO4060b', name: 'CE Research Project',               cr: 3, type: 'project', cgpa: true, note: '½ of 6cr project' },
  ]},
  { id: 'indus', label: 'INDUS', courses: [
    { code: 'EF4010',  name: 'Industrial Training',             cr: 6, type: 'core',    cgpa: false },
  ]},
];

/* ── State ── */
let grades    = {};   // semId_courseCode → letter grade
let electives = {};   // slotId → { code, grade }
let activeSem = 'sem1';

/* ── Persistence ── */
function saveData() {
  if (typeof isFirebaseConfigured !== 'undefined' && isFirebaseConfigured &&
      typeof saveDataToFirestore === 'function') {
    saveDataToFirestore();
  } else if (typeof saveDataLocal === 'function') {
    saveDataLocal();
  }
}

/* ── Calculations ── */
function gpFor(letter) {
  if (!letter) return null;
  const g = GRADES.find(x => x.l === letter);
  return g ? g.gp : null;
}

function getSemCreditsAndGP(semId) {
  const sem   = SEMESTERS.find(s => s.id === semId);
  const items = [];
  if (!sem) return items;

  for (const c of sem.courses) {
    const gp = gpFor(grades[semId + '_' + c.code]);
    items.push({ cr: c.cr, gp, cgpa: c.cgpa });
  }

  for (const slot of (ELECTIVE_SLOTS[semId] || [])) {
    const sel   = electives[slot.slotId];
    if (!sel?.code) continue;
    const elDef = TECH_ELECTIVES.find(e => e.code === sel.code);
    if (!elDef) continue;
    items.push({ cr: elDef.cr, gp: gpFor(sel.grade), cgpa: true });
  }
  return items;
}

function calcSGPA(semId) {
  let wsum = 0, csum = 0;
  for (const it of getSemCreditsAndGP(semId)) {
    if (it.gp === null) continue;
    wsum += it.gp * it.cr; csum += it.cr;
  }
  return csum > 0 ? wsum / csum : null;
}

function calcCGPA() {
  let wsum = 0, csum = 0;
  for (const sem of SEMESTERS) {
    for (const it of getSemCreditsAndGP(sem.id)) {
      if (!it.cgpa || it.gp === null) continue;
      wsum += it.gp * it.cr; csum += it.cr;
    }
  }
  return csum > 0 ? wsum / csum : null;
}

function creditsInfo() {
  let graded = 0, total = 0;
  for (const sem of SEMESTERS) {
    for (const c of sem.courses) {
      total += c.cr;
      if (grades[sem.id + '_' + c.code]) graded += c.cr;
    }
    for (const slot of (ELECTIVE_SLOTS[sem.id] || [])) {
      const sel   = electives[slot.slotId];
      const elDef = sel?.code ? TECH_ELECTIVES.find(e => e.code === sel.code) : null;
      total += elDef ? elDef.cr : slot.maxCr;
      if (sel?.grade) graded += elDef ? elDef.cr : slot.maxCr;
    }
  }
  return { graded, total };
}

/* ── Render helpers ── */
function dotColor(type) {
  if (type === 'core')     return '#4a9eff';
  if (type === 'elective') return '#ff6b35';
  return '#c8ff00';
}

function gpClass(gp) {
  if (gp === null) return 'gp-null';
  if (gp >= 3.7)   return 'gp-high';
  if (gp >= 2.7)   return 'gp-mid';
  if (gp >= 1.7)   return 'gp-ok';
  return 'gp-low';
}

/* ── Status bar ── */
function updateStatus() {
  const cgpa = calcCGPA();
  const sgpa = calcSGPA(activeSem);
  const { graded, total } = creditsInfo();
  document.getElementById('s-cgpa').textContent    = cgpa !== null ? cgpa.toFixed(4) : '—';
  document.getElementById('s-sgpa').textContent    = sgpa !== null ? sgpa.toFixed(4) : '—';
  document.getElementById('s-credits').textContent = graded + '/' + total;
}

/* ── Sidebar CGPA bar ── */
function updateSidebarCGPA() {
  const cgpa  = calcCGPA();
  const valEl = document.getElementById('sidebar-cgpa-val');
  const barEl = document.getElementById('sidebar-cgpa-bar');
  if (valEl) valEl.textContent = cgpa !== null ? cgpa.toFixed(4) : '—';
  if (barEl) barEl.style.width = cgpa !== null ? ((cgpa / 4) * 100) + '%' : '0%';
}

/* ── Semester rail ── */
function renderSemRail() {
  const rail = document.getElementById('sem-rail');
  rail.innerHTML = '';
  for (const sem of SEMESTERS) {
    const sgpa = calcSGPA(sem.id);
    const chip = document.createElement('div');
    chip.className = 'sem-chip' + (sem.id === activeSem ? ' active' : '');
    chip.innerHTML = sem.label + (sgpa !== null
      ? ' <span style="color:var(--cyan)">' + sgpa.toFixed(2) + '</span>' : '');
    chip.onclick = () => { activeSem = sem.id; renderAll(); };
    rail.appendChild(chip);
  }
}

/* ── Course table ── */
function renderCourseTable() {
  const sem = SEMESTERS.find(s => s.id === activeSem);
  if (!sem) return;
  const tbody = document.getElementById('course-tbody');
  tbody.innerHTML = '';

  // Fixed courses
  for (const c of sem.courses) {
    const key    = activeSem + '_' + c.code;
    const letter = grades[key] || '';
    const gp     = gpFor(letter);
    const tr     = document.createElement('tr');
    tr.innerHTML = `
      <td><span style="display:inline-block;width:8px;height:8px;border-radius:50%;background:${dotColor(c.type)}"></span></td>
      <td style="color:var(--text2);font-size:10px">
        ${c.code.replace(/[ab]$/, '')}
        ${!c.cgpa ? '<span class="excl-label">∅cgpa</span>' : ''}
      </td>
      <td>${c.name}${c.note ? '<span class="proj-note">' + c.note + '</span>' : ''}</td>
      <td style="text-align:right">${c.cr}</td>
      <td style="text-align:right">
        <select class="grade-sel" data-key="${key}">
          <option value="">—</option>
          ${GRADES.map(g => `<option value="${g.l}"${letter === g.l ? ' selected' : ''}>${g.l}</option>`).join('')}
        </select>
      </td>
      <td class="gp-cell ${gpClass(gp)}">${gp !== null ? gp.toFixed(2) : '—'}</td>`;
    tbody.appendChild(tr);
  }

  // Elective slots
  const slots = ELECTIVE_SLOTS[activeSem] || [];
  for (const slot of slots) {
    const sel   = electives[slot.slotId] || {};
    const elDef = sel.code ? TECH_ELECTIVES.find(e => e.code === sel.code) : null;
    const cr    = elDef ? elDef.cr : '?';
    const gp    = gpFor(sel.grade);

    const usedCodes = slots
      .filter(s => s.slotId !== slot.slotId)
      .map(s => (electives[s.slotId] || {}).code)
      .filter(Boolean);

    const opts = TECH_ELECTIVES
      .filter(e => !usedCodes.includes(e.code))
      .map(e => `<option value="${e.code}"${sel.code === e.code ? ' selected' : ''}>${e.code} — ${e.name} (${e.cr}cr)</option>`)
      .join('');

    const tr = document.createElement('tr');
    tr.className = 'elective-row';
    tr.innerHTML = `
      <td><span style="display:inline-block;width:8px;height:8px;border-radius:50%;background:${dotColor('elective')}"></span></td>
      <td style="color:var(--orange);font-size:10px">ELEC</td>
      <td>
        <select class="course-sel" data-slot="${slot.slotId}"
          style="width:100%;max-width:340px;background:var(--bg3);border:1px solid var(--orange);
                 color:var(--text);font-family:inherit;font-size:10px;padding:3px 5px;cursor:pointer;outline:none;">
          <option value="">— pick ${slot.label} —</option>
          ${opts}
        </select>
      </td>
      <td style="text-align:right;color:var(--text2)">${cr}</td>
      <td style="text-align:right">
        <select class="grade-sel elec-grade-sel" data-slot="${slot.slotId}" ${!sel.code ? 'disabled' : ''}>
          <option value="">—</option>
          ${GRADES.map(g => `<option value="${g.l}"${sel.grade === g.l ? ' selected' : ''}>${g.l}</option>`).join('')}
        </select>
      </td>
      <td class="gp-cell ${gpClass(gp)}">${gp !== null ? gp.toFixed(2) : '—'}</td>`;
    tbody.appendChild(tr);
  }

  // Listeners — fixed courses
  tbody.querySelectorAll('.grade-sel:not(.elec-grade-sel)').forEach(sel => {
    sel.addEventListener('change', function () {
      const k = this.dataset.key;
      if (this.value) grades[k] = this.value; else delete grades[k];
      saveData(); renderAll();
    });
  });

  // Listeners — elective course picker
  tbody.querySelectorAll('.course-sel').forEach(sel => {
    sel.addEventListener('change', function () {
      const sid = this.dataset.slot;
      if (!electives[sid]) electives[sid] = {};
      electives[sid].code  = this.value || null;
      electives[sid].grade = null;
      saveData(); renderAll();
    });
  });

  // Listeners — elective grade
  tbody.querySelectorAll('.elec-grade-sel').forEach(sel => {
    sel.addEventListener('change', function () {
      const sid = this.dataset.slot;
      if (!electives[sid]) electives[sid] = {};
      electives[sid].grade = this.value || null;
      saveData(); renderAll();
    });
  });
}

/* ── Overview tab ── */
function renderOverview() {
  const cgpa = calcCGPA();
  document.getElementById('cgpa-bar').style.width = cgpa !== null ? ((cgpa / 4) * 100) + '%' : '0%';
  const tbody = document.getElementById('ov-tbody');
  tbody.innerHTML = '';
  for (const sem of SEMESTERS) {
    let semW = 0, semC = 0;
    for (const it of getSemCreditsAndGP(sem.id)) {
      if (!it.cgpa || it.gp === null) continue;
      semW += it.gp * it.cr; semC += it.cr;
    }
    const sgpa     = semC > 0 ? semW / semC : null;
    const weighted = sgpa !== null ? sgpa * semC : null;
    const tr = document.createElement('tr');
    tr.innerHTML = `
      <td>${sem.label}</td>
      <td>${semC > 0 ? semC : '—'}</td>
      <td style="color:${sgpa !== null ? 'var(--cyan)' : 'var(--dim)'}">${sgpa !== null ? sgpa.toFixed(4) : '—'}</td>
      <td style="color:${weighted !== null ? 'var(--green)' : 'var(--dim)'}">${weighted !== null ? weighted.toFixed(4) : '—'}</td>`;
    tbody.appendChild(tr);
  }
}

/* ── What-if tab ── */
function renderWhatIf() {
  const target = parseFloat(document.getElementById('wi-num').value) || 3.50;
  let lockedW = 0, lockedC = 0, remainC = 0, totalCGPAcr = 0;

  for (const sem of SEMESTERS) {
    for (const it of getSemCreditsAndGP(sem.id)) {
      if (!it.cgpa) continue;
      totalCGPAcr += it.cr;
      if (it.gp !== null) { lockedW += it.gp * it.cr; lockedC += it.cr; }
      else                { remainC += it.cr; }
    }
    for (const slot of (ELECTIVE_SLOTS[sem.id] || [])) {
      const sel = electives[slot.slotId];
      if (!sel?.code) { totalCGPAcr += slot.maxCr; remainC += slot.maxCr; }
    }
  }

  const res  = document.getElementById('wi-result');
  const meta = document.getElementById('wi-meta');
  meta.innerHTML = `
    <div><span class="wi-meta-val">${lockedC}</span> locked cr</div>
    <div><span class="wi-meta-val">${remainC}</span> remaining cr</div>
    <div><span class="wi-meta-val">${totalCGPAcr}</span> total CGPA cr</div>`;

  if (remainC === 0) {
    const cur = calcCGPA();
    res.className = 'wi-result achievable';
    res.textContent = cur !== null ? 'Current CGPA: ' + cur.toFixed(4) : 'No grades entered yet.';
    return;
  }
  const needed = (target * totalCGPAcr - lockedW) / remainC;
  if (needed > 4.00) {
    res.className = 'wi-result not-achievable';
    res.innerHTML = `<span style="color:var(--orange)">NOT ACHIEVABLE</span> — required GP ${needed.toFixed(4)} exceeds 4.0000`;
    return;
  }
  if (needed <= 0) {
    res.className = 'wi-result achievable';
    res.innerHTML = `<span style="color:var(--green)">ALREADY SECURED</span> — target locked in regardless of remaining grades`;
    return;
  }
  const closest = GRADES.slice().sort((a, b) => Math.abs(a.gp - needed) - Math.abs(b.gp - needed))[0];
  res.className = 'wi-result achievable';
  res.innerHTML = `Need avg GP <span style="color:var(--green);font-size:15px">${needed.toFixed(4)}</span>
    in remaining ${remainC} credits &mdash; closest grade: <span style="color:var(--cyan)">${closest.l}</span>`;
}

/* ── Tab switching ── */
function switchTab(tab) {
  document.getElementById('grades-panel').style.display   = tab === 'grades'   ? 'block' : 'none';
  document.getElementById('overview-panel').style.display = tab === 'overview' ? 'block' : 'none';
  document.getElementById('whatif-panel').style.display   = tab === 'whatif'   ? 'block' : 'none';
  if (tab === 'overview') renderOverview();
  if (tab === 'whatif')   renderWhatIf();
}

/* ── Sidebar nav highlight ── */
function setSidebarNav(tab) {
  ['grades', 'overview', 'whatif'].forEach(t => {
    const el = document.getElementById('snav-' + t);
    if (el) el.classList.toggle('active', t === tab);
  });
}

/* ── What-if slider sync ── */
function syncWi(src) {
  const s = document.getElementById('wi-slider');
  const n = document.getElementById('wi-num');
  if (src === 'slider') n.value = parseFloat(s.value).toFixed(2);
  else s.value = n.value;
  renderWhatIf();
}

/* ── Auth tab helper (used in index.html) ── */
function setAuthTab(tab) {
  const loginBtn  = document.getElementById('tab-login-btn');
  const signupBtn = document.getElementById('tab-signup-btn');
  if (loginBtn)  loginBtn.classList.toggle('active',  tab === 'login');
  if (signupBtn) signupBtn.classList.toggle('active', tab === 'signup');
}

/* ── Sidebar toggle (mobile) ── */
function toggleSidebar() {
  const sidebar   = document.getElementById('sidebar');
  const backdrop  = document.getElementById('sidebar-backdrop');
  if (sidebar && backdrop) {
    sidebar.classList.toggle('open');
    backdrop.classList.toggle('open');
  }
}

/* ── Master render ── */
function renderAll() {
  updateStatus();
  renderSemRail();
  renderCourseTable();
  updateSidebarCGPA();
  // Overview & What-if render lazily when their tab is active
  const ovPanel = document.getElementById('overview-panel');
  const wiPanel = document.getElementById('whatif-panel');
  if (ovPanel && ovPanel.style.display !== 'none') renderOverview();
  if (wiPanel && wiPanel.style.display !== 'none') renderWhatIf();
}

// NOTE: renderAll() is called by auth.js after login/data-load, not on script load.