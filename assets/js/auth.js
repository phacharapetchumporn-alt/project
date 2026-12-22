/* What U Wear ? — Client-side Auth (Salted SHA-256 + Session Guard) */
(function () {
  window.WUW = window.WUW || {};
  const S = window.WUW.storage;

  // Compact pure-JS SHA-256 fallback (for non-secure file:// contexts where crypto.subtle is unavailable)
  function sha256Fallback(ascii) {
    function rightRotate(value, amount) {
      return (value >>> amount) | (value << (32 - amount));
    }
    const maxWord = Math.pow(2, 32);
    const result = [];
    const words = [];
    const asciiBitLength = ascii.length * 8;
    const hash = (sha256Fallback.h = sha256Fallback.h || []);
    const k = (sha256Fallback.k = sha256Fallback.k || []);
    let primeCounter = k.length;
    const isComposite = {};

    for (let candidate = 2; primeCounter < 64; candidate++) {
      if (!isComposite[candidate]) {
        for (let i = 0; i < 313; i += candidate) isComposite[i] = candidate;
        hash[primeCounter] = (Math.pow(candidate, 0.5) * maxWord) | 0;
        k[primeCounter++] = (Math.pow(candidate, 1 / 3) * maxWord) | 0;
      }
    }

    ascii += '\x80';
    while ((ascii.length % 64) - 56) ascii += '\x00';
    for (let i = 0; i < ascii.length; i++) {
      const j = ascii.charCodeAt(i);
      if (j >> 8) return '';
      words[i >> 2] |= j << (((3 - i) % 4) * 8);
    }
    words[words.length] = (asciiBitLength / maxWord) | 0;
    words[words.length] = asciiBitLength;

    let h = hash.slice(0, 8);
    for (let j = 0; j < words.length; ) {
      const w = words.slice(j, (j += 16));
      const oldHash = h.slice(0);
      for (let i = 0; i < 64; i++) {
        const w15 = w[i - 15];
        const w2 = w[i - 2];
        const a = h[0];
        const e = h[4];
        const temp1 =
          h[7] +
          (rightRotate(e, 6) ^ rightRotate(e, 11) ^ rightRotate(e, 25)) +
          ((e & h[5]) ^ (~e & h[6])) +
          k[i] +
          (w[i] =
            i < 16
              ? w[i]
              : (w[i - 16] +
                  (rightRotate(w15, 7) ^ rightRotate(w15, 18) ^ (w15 >>> 3)) +
                  w[i - 7] +
                  (rightRotate(w2, 17) ^ rightRotate(w2, 19) ^ (w2 >>> 10))) |
                0);
        const temp2 =
          (rightRotate(a, 2) ^ rightRotate(a, 13) ^ rightRotate(a, 22)) +
          ((a & h[1]) ^ (a & h[2]) ^ (h[1] & h[2]));
        h = [(temp1 + temp2) | 0].concat(h);
        h[4] = (h[4] + temp1) | 0;
      }
      for (let i = 0; i < 8; i++) h[i] = (h[i] + oldHash[i]) | 0;
    }

    let out = '';
    for (let i = 0; i < 8; i++) {
      for (let j = 3; j + 1; j--) {
        const b = (h[i] >> (j * 8)) & 255;
        out += (b < 16 ? '0' : '') + b.toString(16);
      }
    }
    return out;
  }

  async function hashPassword(password, salt) {
    const payload = salt + ':' + password;
    if (window.crypto && window.crypto.subtle && window.TextEncoder) {
      const enc = new TextEncoder().encode(payload);
      const buf = await window.crypto.subtle.digest('SHA-256', enc);
      return Array.from(new Uint8Array(buf))
        .map((b) => b.toString(16).padStart(2, '0'))
        .join('');
    }
    const utf8 = unescape(encodeURIComponent(payload));
    return sha256Fallback(utf8);
  }

  function randomSalt() {
    if (window.crypto && window.crypto.getRandomValues) {
      const arr = new Uint8Array(16);
      window.crypto.getRandomValues(arr);
      return Array.from(arr)
        .map((b) => b.toString(16).padStart(2, '0'))
        .join('');
    }
    return S.uid('salt');
  }

  function getUsers() {
    return S.readJSON(S.KEYS.USERS, []);
  }

  function saveUsers(users) {
    return S.writeJSON(S.KEYS.USERS, users);
  }

  function normalizeEmail(email) {
    return String(email || '').trim().toLowerCase();
  }

  function isValidEmail(email) {
    return /^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(normalizeEmail(email));
  }

  function toPublicUser(user) {
    if (!user) return null;
    // Never expose passwordHash or salt to UI callers
    return {
      id: user.id,
      name: user.name,
      email: user.email,
      role: user.role || 'member',
      createdAt: user.createdAt
    };
  }

  function getSession() {
    return S.readJSON(S.KEYS.SESSION, null);
  }

  function getCurrentUser() {
    const session = getSession();
    if (!session || !session.userId) return null;
    const found = getUsers().find((u) => u.id === session.userId);
    if (!found) {
      localStorage.removeItem(S.KEYS.SESSION);
      return null;
    }
    return toPublicUser(found);
  }

  async function ensureDemoAccount() {
    if (S.readJSON(S.KEYS.DEMO_SEEDED, false)) return;
    const users = getUsers();
    const demoEmail = 'demo@whatuwear.app';
    if (!users.some((u) => u.email === demoEmail)) {
      const salt = randomSalt();
      const passwordHash = await hashPassword('demo1234', salt);
      users.push({
        id: 'user_demo',
        name: 'Demo Member',
        email: demoEmail,
        salt,
        passwordHash,
        role: 'member',
        createdAt: new Date().toISOString()
      });
      saveUsers(users);
    }
    S.writeJSON(S.KEYS.DEMO_SEEDED, true);
  }

  async function register(name, email, password) {
    await ensureDemoAccount();
    const cleanName = String(name || '').trim();
    const cleanEmail = normalizeEmail(email);
    const cleanPassword = String(password || '');

    if (cleanName.length < 2) {
      return { ok: false, error: 'กรุณากรอกชื่ออย่างน้อย 2 ตัวอักษร' };
    }
    if (!isValidEmail(cleanEmail)) {
      return { ok: false, error: 'รูปแบบอีเมลไม่ถูกต้อง' };
    }
    if (cleanPassword.length < 6) {
      return { ok: false, error: 'รหัสผ่านต้องมีอย่างน้อย 6 ตัวอักษร' };
    }

    const users = getUsers();
    if (users.some((u) => u.email === cleanEmail)) {
      return { ok: false, error: 'อีเมลนี้ถูกใช้งานแล้ว กรุณาเข้าสู่ระบบแทน' };
    }

    const salt = randomSalt();
    const passwordHash = await hashPassword(cleanPassword, salt);
    const newUser = {
      id: S.uid('user'),
      name: cleanName,
      email: cleanEmail,
      salt,
      passwordHash,
      role: 'member',
      createdAt: new Date().toISOString()
    };

    users.push(newUser);
    saveUsers(users);
    S.writeJSON(S.KEYS.SESSION, {
      userId: newUser.id,
      loginAt: new Date().toISOString()
    });

    return { ok: true, user: toPublicUser(newUser) };
  }

  async function login(email, password) {
    await ensureDemoAccount();
    const cleanEmail = normalizeEmail(email);
    const cleanPassword = String(password || '');

    if (!isValidEmail(cleanEmail)) {
      return { ok: false, error: 'กรุณากรอกอีเมลให้ถูกต้อง' };
    }
    if (!cleanPassword) {
      return { ok: false, error: 'กรุณากรอกรหัสผ่าน' };
    }

    const users = getUsers();
    const user = users.find((u) => u.email === cleanEmail);
    if (!user) {
      return { ok: false, error: 'ไม่พบบัญชีนี้ในระบบ' };
    }

    const attemptedHash = await hashPassword(cleanPassword, user.salt);
    if (attemptedHash !== user.passwordHash) {
      return { ok: false, error: 'รหัสผ่านไม่ถูกต้อง' };
    }

    S.writeJSON(S.KEYS.SESSION, {
      userId: user.id,
      loginAt: new Date().toISOString()
    });

    return { ok: true, user: toPublicUser(user) };
  }

  function logout(redirectUrl) {
    localStorage.removeItem(S.KEYS.SESSION);
    if (redirectUrl) {
      window.location.href = redirectUrl;
    }
  }

  function requireAuth(loginUrl) {
    const user = getCurrentUser();
    if (!user) {
      const target = loginUrl || '../form-login.html';
      const next = encodeURIComponent(window.location.href);
      window.location.replace(target + '?auth=required&next=' + next);
      return null;
    }
    return user;
  }

  window.WUW.auth = {
    ensureDemoAccount,
    register,
    login,
    logout,
    getCurrentUser,
    requireAuth,
    isValidEmail,
    hashPassword
  };
})();
