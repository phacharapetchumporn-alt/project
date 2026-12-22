/* What U Wear ? — Auth Page Controller */
document.addEventListener('DOMContentLoaded', async () => {
  const { auth, ui } = window.WUW;
  await auth.ensureDemoAccount();

  const tabSignIn = document.getElementById('tabSignIn');
  const tabSignUp = document.getElementById('tabSignUp');
  const formSignIn = document.getElementById('signInForm');
  const formSignUp = document.getElementById('signUpForm');
  const authAlert = document.getElementById('authAlert');
  const demoFillBtn = document.getElementById('demoFillBtn');

  function showAlert(msg, type) {
    if (!authAlert) return;
    authAlert.hidden = false;
    authAlert.className = 'alert alert-' + (type || 'danger');
    authAlert.innerHTML = '';
    const icon = document.createElement('i');
    icon.className =
      'fas ' + (type === 'success' ? 'fa-check-circle' : type === 'info' ? 'fa-circle-info' : 'fa-circle-exclamation');
    const span = document.createElement('span');
    span.textContent = msg;
    authAlert.appendChild(icon);
    authAlert.appendChild(span);
  }

  function clearAlert() {
    if (!authAlert) return;
    authAlert.hidden = true;
    authAlert.textContent = '';
  }

  function switchTab(mode) {
    clearAlert();
    const isUp = mode === 'signup';
    tabSignIn.classList.toggle('active', !isUp);
    tabSignUp.classList.toggle('active', isUp);
    tabSignIn.setAttribute('aria-selected', String(!isUp));
    tabSignUp.setAttribute('aria-selected', String(isUp));
    formSignIn.classList.toggle('active', !isUp);
    formSignUp.classList.toggle('active', isUp);
  }

  const params = new URLSearchParams(window.location.search);
  if (params.get('auth') === 'required') {
    showAlert('กรุณาเข้าสู่ระบบก่อนเข้าใช้งานหน้า Dashboard', 'info');
  }
  if (params.get('mode') === 'signup') {
    switchTab('signup');
  }

  // If already logged in, offer quick button or redirect
  const existing = auth.getCurrentUser();
  if (existing && params.get('switch') !== '1') {
    window.location.replace('dashboard/dashboard.html');
    return;
  }

  tabSignIn.addEventListener('click', () => switchTab('signin'));
  tabSignUp.addEventListener('click', () => switchTab('signup'));

  if (demoFillBtn) {
    demoFillBtn.addEventListener('click', () => {
      switchTab('signin');
      document.getElementById('loginEmail').value = 'demo@whatuwear.app';
      document.getElementById('loginPassword').value = 'demo1234';
      ui.toast('กรอกบัญชีทดสอบให้แล้ว กด Sign In ได้เลย', 'info');
    });
  }

  function getSafeRedirect() {
    const next = params.get('next');
    if (next) {
      try {
        const decoded = decodeURIComponent(next);
        if (decoded.startsWith('http://') || decoded.startsWith('https://') || decoded.startsWith('file://')) {
          const curOrigin = window.location.origin;
          if (curOrigin === 'null' || decoded.startsWith(curOrigin)) {
            return decoded;
          }
        }
      } catch (_err) {
        /* ignore invalid redirect */
      }
    }
    return 'dashboard/dashboard.html';
  }

  formSignIn.addEventListener('submit', async (e) => {
    e.preventDefault();
    clearAlert();
    const email = document.getElementById('loginEmail').value;
    const password = document.getElementById('loginPassword').value;
    const btn = formSignIn.querySelector('button[type="submit"]');
    btn.disabled = true;

    const res = await auth.login(email, password);
    btn.disabled = false;

    if (!res.ok) {
      showAlert(res.error, 'danger');
      return;
    }

    ui.toast('เข้าสู่ระบบสำเร็จ ยินดีต้อนรับ ' + res.user.name, 'success');
    setTimeout(() => {
      window.location.href = getSafeRedirect();
    }, 350);
  });

  formSignUp.addEventListener('submit', async (e) => {
    e.preventDefault();
    clearAlert();
    const name = document.getElementById('regName').value;
    const email = document.getElementById('regEmail').value;
    const password = document.getElementById('regPassword').value;
    const confirm = document.getElementById('regConfirm').value;

    if (password !== confirm) {
      showAlert('รหัสผ่านและการยืนยันรหัสผ่านไม่ตรงกัน', 'danger');
      return;
    }

    const btn = formSignUp.querySelector('button[type="submit"]');
    btn.disabled = true;

    const res = await auth.register(name, email, password);
    btn.disabled = false;

    if (!res.ok) {
      showAlert(res.error, 'danger');
      return;
    }

    ui.toast('สมัครสมาชิกสำเร็จ กำลังพาไปหน้า Dashboard', 'success');
    setTimeout(() => {
      window.location.href = getSafeRedirect();
    }, 400);
  });
});
