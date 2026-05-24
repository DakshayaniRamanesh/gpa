// ============================================================
//  auth.js — Firebase Authentication + Firestore Integration
// ============================================================

let firebaseApp, auth, db;
let currentUser = null;
let isFirebaseConfigured = false;
let saveTimer = null;

/* ── Check if user filled in the config ── */
function checkFirebaseConfigured() {
  return (
    typeof firebaseConfig !== 'undefined' &&
    firebaseConfig.apiKey &&
    firebaseConfig.apiKey !== 'PASTE_YOUR_API_KEY_HERE'
  );
}

/* ── Bootstrap ── */
function initFirebase() {
  isFirebaseConfigured = checkFirebaseConfigured();

  if (!isFirebaseConfigured) {
    showConfigWarning();
    initLocalMode();
    return;
  }

  try {
    firebaseApp = firebase.initializeApp(firebaseConfig);
    auth = firebase.auth();
    db   = firebase.firestore();

    auth.onAuthStateChanged(async (user) => {
      if (user) {
        currentUser = user;
        await onUserLoggedIn(user);
      } else {
        currentUser = null;
        onUserLoggedOut();
      }
    });
  } catch (e) {
    console.error('Firebase init failed:', e);
    showConfigWarning();
    initLocalMode();
  }
}

function showConfigWarning() {
  const b = document.getElementById('config-warning');
  if (b) b.style.display = 'flex';
}

/* ── Local mode (no Firebase config) ── */
function initLocalMode() {
  document.getElementById('auth-overlay').style.display      = 'none';
  document.getElementById('container').style.display         = 'grid';
  document.getElementById('local-mode-banner').style.display = 'flex';
  loadDataLocal();
  renderAll();
}

/* ── Auth state callbacks ── */
async function onUserLoggedIn(user) {
  document.getElementById('auth-overlay').style.display      = 'none';
  document.getElementById('container').style.display         = 'grid';
  document.getElementById('local-mode-banner').style.display = 'none';
  await loadDataFromFirestore(user.uid);
  renderAll();
}

function onUserLoggedOut() {
  grades    = {};
  electives = {};
  document.getElementById('auth-overlay').style.display = 'flex';
  document.getElementById('container').style.display    = 'none';
  clearAuthErrors();
  showAuthPanel('login');
}

/* ── Login ── */
async function handleLogin() {
  const email    = document.getElementById('login-email').value.trim();
  const password = document.getElementById('login-password').value;
  const btn      = document.getElementById('login-btn');
  const errEl    = document.getElementById('login-error');

  if (!email || !password) { errEl.textContent = 'Please enter your email and password.'; return; }

  btn.disabled    = true;
  btn.textContent = 'Signing in…';
  errEl.textContent = '';

  try {
    await auth.signInWithEmailAndPassword(email, password);
  } catch (e) {
    errEl.textContent = friendlyAuthError(e.code);
    btn.disabled    = false;
    btn.textContent = 'SIGN IN';
  }
}

/* ── Signup ── */
async function handleSignup() {
  const name      = document.getElementById('signup-name').value.trim();
  const studentId = document.getElementById('signup-student-id').value.trim();
  const email     = document.getElementById('signup-email').value.trim();
  const password  = document.getElementById('signup-password').value;
  const confirm   = document.getElementById('signup-confirm').value;
  const btn       = document.getElementById('signup-btn');
  const errEl     = document.getElementById('signup-error');

  if (!name || !studentId || !email || !password || !confirm) {
    errEl.textContent = 'Please fill in all fields.'; return;
  }
  if (password.length < 6) {
    errEl.textContent = 'Password must be at least 6 characters.'; return;
  }
  if (password !== confirm) {
    errEl.textContent = 'Passwords do not match.'; return;
  }

  btn.disabled    = true;
  btn.textContent = 'Creating account…';
  errEl.textContent = '';

  try {
    const cred = await auth.createUserWithEmailAndPassword(email, password);
    const uid  = cred.user.uid;

    // Save profile
    await db.collection('users').doc(uid).set({
      name:      name,
      studentId: studentId,
      email:     email,
      createdAt: firebase.firestore.FieldValue.serverTimestamp()
    });

    // Initialise empty grade document
    await db.collection('users').doc(uid)
              .collection('data').doc('grades')
              .set({ grades: {}, electives: {} });

  } catch (e) {
    console.error('Signup error code:', e.code);
    console.error('Signup error message:', e.message);
    errEl.textContent = friendlyAuthError(e.code) + ' [' + e.code + ']';
    btn.disabled    = false;
    btn.textContent = 'CREATE ACCOUNT';
  }
}

/* ── Logout ── */
async function handleLogout() {
  if (!confirm('Are you sure you want to sign out?')) return;
  await auth.signOut();
}

/* ── Firestore read ── */
async function loadDataFromFirestore(uid) {
  try {
    // Load profile → populate sidebar header
    const profileDoc = await db.collection('users').doc(uid).get();
    if (profileDoc.exists) {
      const p  = profileDoc.data();
      const nm = p.name || 'Student';
      setUserHeader(nm, p.studentId || '—');
    }

    // Load grades document
    const dataDoc = await db.collection('users').doc(uid)
                              .collection('data').doc('grades').get();
    if (dataDoc.exists) {
      const d   = dataDoc.data();
      grades    = d.grades    || {};
      electives = d.electives || {};
    } else {
      grades = {}; electives = {};
    }
  } catch (e) {
    console.error('Firestore load failed:', e);
    grades = {}; electives = {};
  }
}

/* ── Firestore write (debounced 1.5 s) ── */
function saveDataToFirestore() {
  if (!currentUser || !db) return;
  clearTimeout(saveTimer);
  saveTimer = setTimeout(async () => {
    try {
      await db.collection('users').doc(currentUser.uid)
                .collection('data').doc('grades')
                .set({ grades, electives });
      flashSaved();
    } catch (e) { console.error('Firestore save failed:', e); }
  }, 1500);
}

/* ── Local-mode fallback ── */
function loadDataLocal() {
  try {
    const raw = localStorage.getItem('ce-grades-local');
    if (raw) {
      const p   = JSON.parse(raw);
      grades    = p.grades    || {};
      electives = p.electives || {};
      // Restore header from local profile if stored
      if (p.profile) setUserHeader(p.profile.name || 'Student', p.profile.studentId || '—');
    }
  } catch (e) {}
}

function saveDataLocal() {
  try {
    const profile = {
      name:      document.getElementById('header-student-name')?.textContent || 'Student',
      studentId: (document.getElementById('header-student-id')?.textContent || '').replace('ID: ', '')
    };
    localStorage.setItem('ce-grades-local', JSON.stringify({ grades, electives, profile }));
    flashSaved();
  } catch (e) {}
}

/* ── Shared helpers ── */
function setUserHeader(name, studentId) {
  const nameEl   = document.getElementById('header-student-name');
  const idEl     = document.getElementById('header-student-id');
  const avatarEl = document.getElementById('header-avatar');
  if (nameEl)   nameEl.textContent   = name;
  if (idEl)     idEl.textContent     = 'ID: ' + studentId;
  if (avatarEl) avatarEl.textContent = name.charAt(0).toUpperCase();
}

function flashSaved() {
  const f = document.getElementById('saved-flash');
  if (f) { f.classList.add('show'); setTimeout(() => f.classList.remove('show'), 1800); }
}

/* ── Personal export ── */
function exportPersonalData() {
  const str    = JSON.stringify({ grades, electives }, null, 2);
  const anchor = document.createElement('a');
  anchor.href  = 'data:text/json;charset=utf-8,' + encodeURIComponent(str);
  anchor.download = 'mmu-gpa-backup-' + new Date().toISOString().slice(0, 10) + '.json';
  document.body.appendChild(anchor);
  anchor.click();
  anchor.remove();
}

/* ── Personal import ── */
function openImportPersonalModal() {
  const area = document.getElementById('import-json');
  if (area) area.value = '';
  document.getElementById('import-modal').style.display = 'flex';
}

function confirmImportPersonal() {
  const jsonStr = document.getElementById('import-json')?.value.trim();
  if (!jsonStr) { alert('Please paste your backup data.'); return; }
  try {
    const parsed = JSON.parse(jsonStr);
    if (!parsed.grades || !parsed.electives) throw new Error('Invalid backup format.');
    if (confirm('This will overwrite your current grades. Continue?')) {
      grades    = parsed.grades;
      electives = parsed.electives;
      saveData();
      document.getElementById('import-modal').style.display = 'none';
      renderAll();
    }
  } catch (e) { alert('Import failed: ' + e.message); }
}

/* ── UI helpers ── */
function showAuthPanel(panel) {
  document.getElementById('auth-login').style.display  = panel === 'login'  ? 'block' : 'none';
  document.getElementById('auth-signup').style.display = panel === 'signup' ? 'block' : 'none';
}

function clearAuthErrors() {
  document.querySelectorAll('.auth-error').forEach(el => el.textContent = '');
  const lb = document.getElementById('login-btn');
  const sb = document.getElementById('signup-btn');
  if (lb) { lb.disabled = false; lb.textContent = 'SIGN IN'; }
  if (sb) { sb.disabled = false; sb.textContent = 'CREATE ACCOUNT'; }
}

function friendlyAuthError(code) {
  const map = {
    'auth/user-not-found':       'No account found with this email.',
    'auth/wrong-password':       'Incorrect password. Please try again.',
    'auth/email-already-in-use': 'This email is already registered. Please sign in.',
    'auth/invalid-email':        'Please enter a valid email address.',
    'auth/weak-password':        'Password must be at least 6 characters.',
    'auth/too-many-requests':    'Too many attempts. Please try again later.',
    'auth/invalid-credential':   'Invalid email or password.',
  };
  return map[code] || 'An error occurred. Please try again.';
}

function handleLoginKeydown(e)  { if (e.key === 'Enter') handleLogin(); }
function handleSignupKeydown(e) { if (e.key === 'Enter') handleSignup(); }

/* ── Bootstrap on DOM ready ── */
window.addEventListener('DOMContentLoaded', initFirebase);