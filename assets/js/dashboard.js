/* What U Wear ? — Unified Dashboard Controller */
document.addEventListener('DOMContentLoaded', () => {
  const { auth, storage, ui } = window.WUW;

  // Auth Guard: every dashboard page requires login
  const user = auth.requireAuth('../form-login.html');
  if (!user) return;

  const page = document.body.getAttribute('data-page') || 'profile';

  // Populate sidebar user badge & drawer
  const avatarEl = document.getElementById('sidebarAvatar');
  const nameMiniEl = document.getElementById('sidebarUserName');
  const emailMiniEl = document.getElementById('sidebarUserEmail');
  if (avatarEl) avatarEl.textContent = (user.name || 'U').trim().charAt(0).toUpperCase();
  if (nameMiniEl) nameMiniEl.textContent = user.name;
  if (emailMiniEl) emailMiniEl.textContent = user.email;

  const logoutBtn = document.getElementById('logoutBtn');
  if (logoutBtn) {
    logoutBtn.addEventListener('click', () => {
      auth.logout('../form-login.html');
    });
  }

  // Mobile sidebar drawer
  const sidebar = document.getElementById('dashSidebar');
  const backdrop = document.getElementById('dashBackdrop');
  const openBtn = document.getElementById('dashBurger');
  const closeBtn = document.getElementById('dashClose');

  function toggleSidebar(open) {
    if (!sidebar || !backdrop) return;
    sidebar.classList.toggle('open', open);
    backdrop.classList.toggle('open', open);
  }
  if (openBtn) openBtn.addEventListener('click', () => toggleSidebar(true));
  if (closeBtn) closeBtn.addEventListener('click', () => toggleSidebar(false));
  if (backdrop) backdrop.addEventListener('click', () => toggleSidebar(false));

  // ---------- PAGE: PROFILE & ADDRESS ----------
  if (page === 'profile') {
    const kpiName = document.getElementById('kpiName');
    const kpiEmail = document.getElementById('kpiEmail');
    const kpiOutfits = document.getElementById('kpiOutfits');
    const addressForm = document.getElementById('addressForm');
    const savedBox = document.getElementById('savedAddressBox');
    const historyBody = document.getElementById('profileHistoryBody');

    if (kpiName) kpiName.textContent = user.name;
    if (kpiEmail) kpiEmail.textContent = user.email;

    // Count saved outfits (user uploads + legacy demo items)
    storage
      .getAllImagesByUser(user.id)
      .then((rows) => {
        if (kpiOutfits) kpiOutfits.textContent = rows.length + ' รายการ';
      })
      .catch(() => {
        if (kpiOutfits) kpiOutfits.textContent = '0 รายการ';
      });

    function loadAddress() {
      const all = storage.readJSON(storage.KEYS.ADDRESSES, {});
      return all[user.id] || null;
    }

    function renderAddress(addr) {
      if (!savedBox) return;
      if (!addr) {
        savedBox.innerHTML = '<i class="fas fa-circle-info"></i> ยังไม่ได้บันทึกที่อยู่จัดส่ง';
        return;
      }
      const parts = [
        addr.homeNumber && 'บ้านเลขที่ ' + addr.homeNumber,
        addr.village && 'หมู่บ้าน ' + addr.village,
        addr.moo && 'หมู่ ' + addr.moo,
        addr.soi && 'ซอย ' + addr.soi,
        addr.road && 'ถนน ' + addr.road,
        addr.subDistrict && 'ต.' + addr.subDistrict,
        addr.district && 'อ.' + addr.district,
        addr.province && 'จ.' + addr.province
      ].filter(Boolean);

      savedBox.innerHTML = '';
      const strong = document.createElement('strong');
      strong.innerHTML = '<i class="fas fa-location-dot" style="color:var(--accent)"></i> ที่อยู่ที่บันทึกไว้: ';
      const text = document.createElement('span');
      text.textContent = parts.join(' ');
      const meta = document.createElement('div');
      meta.style.marginTop = '6px';
      meta.style.fontSize = '12px';
      meta.style.color = 'var(--text-muted)';
      meta.textContent = 'อัปเดตล่าสุด: ' + storage.formatDate(addr.updatedAt);

      savedBox.appendChild(strong);
      savedBox.appendChild(text);
      savedBox.appendChild(meta);
    }

    const existingAddr = loadAddress();
    renderAddress(existingAddr);
    if (existingAddr && addressForm) {
      ['homeNumber', 'village', 'moo', 'soi', 'road', 'subDistrict', 'district', 'province'].forEach((k) => {
        if (addressForm.elements[k]) addressForm.elements[k].value = existingAddr[k] || '';
      });
    }

    if (addressForm) {
      addressForm.addEventListener('submit', (e) => {
        e.preventDefault();
        const addr = {
          homeNumber: addressForm.elements.homeNumber.value.trim(),
          village: addressForm.elements.village.value.trim(),
          moo: addressForm.elements.moo.value.trim(),
          soi: addressForm.elements.soi.value.trim(),
          road: addressForm.elements.road.value.trim(),
          subDistrict: addressForm.elements.subDistrict.value.trim(),
          district: addressForm.elements.district.value.trim(),
          province: addressForm.elements.province.value.trim(),
          updatedAt: new Date().toISOString()
        };

        const hasAny = Object.keys(addr).some((k) => k !== 'updatedAt' && addr[k]);
        if (!hasAny) {
          ui.toast('กรุณากรอกข้อมูลที่อยู่อย่างน้อย 1 ช่อง', 'error');
          return;
        }

        const all = storage.readJSON(storage.KEYS.ADDRESSES, {});
        all[user.id] = addr;
        storage.writeJSON(storage.KEYS.ADDRESSES, all);
        renderAddress(addr);
        ui.toast('บันทึกที่อยู่เรียบร้อยแล้ว', 'success');
      });
    }

    if (historyBody) {
      const history = storage.getUserScopedMap(storage.KEYS.QUIZ_HISTORY, user.id).slice(0, 6);
      if (history.length === 0) {
        historyBody.innerHTML =
          '<tr><td colspan="4" style="text-align:center;color:var(--text-muted);padding:24px;">ยังไม่มีประวัติการทำแบบสอบถาม — <a href="../front-end/pro.html" style="color:var(--accent);font-weight:600;text-decoration:underline;">เริ่มค้นหาชุดเลย</a></td></tr>';
      } else {
        historyBody.innerHTML = '';
        history.forEach((h) => {
          const clean = storage.sanitizeOutfitParams(h);
          const tr = document.createElement('tr');
          const q = new URLSearchParams({
            gender: clean.gender,
            shape: clean.shape,
            style: clean.style,
            occasion: clean.occasion,
            formality: clean.formality
          });

          const tdDate = document.createElement('td');
          tdDate.textContent = storage.formatDate(h.createdAt);

          const tdStyle = document.createElement('td');
          const badge = document.createElement('span');
          badge.className = 'badge badge-accent';
          badge.textContent = clean.style;
          tdStyle.appendChild(badge);

          const tdOcc = document.createElement('td');
          tdOcc.textContent =
            (storage.LABELS.gender[clean.gender] || clean.gender) +
            ' • ' +
            (storage.LABELS.occasion[clean.occasion] || clean.occasion);

          const tdAction = document.createElement('td');
          const link = document.createElement('a');
          link.href = '../front-end/result.html?' + q.toString();
          link.className = 'btn btn-secondary btn-sm';
          link.textContent = 'ดูชุด';
          tdAction.appendChild(link);

          tr.appendChild(tdDate);
          tr.appendChild(tdStyle);
          tr.appendChild(tdOcc);
          tr.appendChild(tdAction);
          historyBody.appendChild(tr);
        });
      }
    }
  }

  // ---------- PAGE: VIEW WARDROBE ----------
  if (page === 'costume') {
    const grid = document.getElementById('wardrobeGrid');
    const searchInput = document.getElementById('filterSearch');
    const styleFilter = document.getElementById('filterStyle');
    const occasionFilter = document.getElementById('filterOccasion');
    const countEl = document.getElementById('wardrobeCount');

    let items = [];

    async function loadWardrobe() {
      let userItems = [];
      try {
        userItems = await storage.getAllImagesByUser(user.id);
      } catch (_err) {
        userItems = [];
      }
      const hiddenLegacy = storage.getUserScopedMap('wuw_hidden_legacy_v1', user.id);
      const legacy = storage.LEGACY_UPLOADS.filter((x) => !hiddenLegacy.includes(x.id));
      items = userItems.concat(legacy);
      render();
    }

    function openLightbox(item) {
      const wrap = document.createElement('div');
      const img = document.createElement('img');
      img.src = item.dataUrl || item.src;
      img.alt = item.title || 'Outfit';
      img.style.width = '100%';
      img.style.maxHeight = '65vh';
      img.style.objectFit = 'contain';
      img.style.borderRadius = '12px';
      img.style.background = 'var(--bg-canvas)';
      wrap.appendChild(img);

      const meta = document.createElement('div');
      meta.style.marginTop = '14px';
      meta.style.display = 'flex';
      meta.style.flexWrap = 'wrap';
      meta.style.gap = '8px';
      if (item.style) {
        const b1 = document.createElement('span');
        b1.className = 'badge badge-accent';
        b1.textContent = item.style;
        meta.appendChild(b1);
      }
      if (item.occasion) {
        const b2 = document.createElement('span');
        b2.className = 'badge';
        b2.textContent = storage.LABELS.occasion[item.occasion] || item.occasion;
        meta.appendChild(b2);
      }
      wrap.appendChild(meta);

      ui.openModal({ title: item.title || 'Custom Outfit', bodyEl: wrap });
    }

    function render() {
      if (!grid) return;
      const q = (searchInput ? searchInput.value : '').trim().toLowerCase();
      const s = styleFilter ? styleFilter.value : '';
      const o = occasionFilter ? occasionFilter.value : '';

      const filtered = items.filter((item) => {
        if (s && item.style !== s) return false;
        if (o && item.occasion !== o) return false;
        if (q && !(item.title || '').toLowerCase().includes(q)) return false;
        return true;
      });

      if (countEl) countEl.textContent = filtered.length + ' ชุด';

      if (filtered.length === 0) {
        grid.innerHTML =
          '<div class="card empty-state" style="grid-column:1/-1;"><div class="empty-icon"><i class="fas fa-shirt"></i></div><h3>ไม่พบชุดในตู้เสื้อผ้า</h3><p>ลองล้างตัวกรองหรือเพิ่มรูปชุดใหม่ของคุณ</p><a class="btn btn-primary btn-sm" href="addcostume.html"><i class="fas fa-plus"></i> Add Costume</a></div>';
        return;
      }

      grid.innerHTML = '';
      filtered.forEach((item) => {
        const card = document.createElement('article');
        card.className = 'card wardrobe-card';

        const media = document.createElement('div');
        media.className = 'wardrobe-media';
        const img = document.createElement('img');
        img.src = item.dataUrl || item.src;
        img.alt = item.title || 'Outfit';
        img.loading = 'lazy';
        media.appendChild(img);
        media.addEventListener('click', () => openLightbox(item));

        const body = document.createElement('div');
        body.className = 'wardrobe-body';

        const title = document.createElement('div');
        title.className = 'wardrobe-title';
        title.textContent = item.title || 'Untitled Outfit';

        const tags = document.createElement('div');
        tags.className = 'wardrobe-tags';
        if (item.style) {
          const b1 = document.createElement('span');
          b1.className = 'badge badge-accent';
          b1.textContent = item.style;
          tags.appendChild(b1);
        }
        if (item.occasion) {
          const b2 = document.createElement('span');
          b2.className = 'badge';
          b2.textContent = storage.LABELS.occasion[item.occasion] || item.occasion;
          tags.appendChild(b2);
        }

        const foot = document.createElement('div');
        foot.className = 'wardrobe-foot';
        const date = document.createElement('span');
        date.textContent = item.isLegacy ? 'Sample' : storage.formatDate(item.createdAt);

        const delBtn = document.createElement('button');
        delBtn.type = 'button';
        delBtn.className = 'btn btn-danger btn-sm';
        delBtn.setAttribute('aria-label', 'ลบชุด');
        delBtn.innerHTML = '<i class="fas fa-trash"></i>';
        delBtn.addEventListener('click', async () => {
          const ok = await ui.confirmDialog('ลบชุดนี้?', 'ต้องการลบ "' + (item.title || 'ชุดนี้') + '" ออกจากตู้เสื้อผ้าใช่หรือไม่', 'ลบ');
          if (!ok) return;
          if (item.isLegacy) {
            const hidden = storage.getUserScopedMap('wuw_hidden_legacy_v1', user.id);
            hidden.push(item.id);
            storage.setUserScopedList('wuw_hidden_legacy_v1', user.id, hidden);
          } else {
            await storage.deleteImageRecord(item.id);
          }
          items = items.filter((x) => x.id !== item.id);
          render();
          ui.toast('ลบชุดเรียบร้อยแล้ว', 'success');
        });

        foot.appendChild(date);
        foot.appendChild(delBtn);

        body.appendChild(title);
        body.appendChild(tags);
        body.appendChild(foot);
        card.appendChild(media);
        card.appendChild(body);
        grid.appendChild(card);
      });
    }

    if (searchInput) searchInput.addEventListener('input', render);
    if (styleFilter) styleFilter.addEventListener('change', render);
    if (occasionFilter) occasionFilter.addEventListener('change', render);

    loadWardrobe();
  }

  // ---------- PAGE: ADD COSTUME ----------
  if (page === 'addcostume') {
    const form = document.getElementById('uploadForm');
    const fileInput = document.getElementById('costumeFile');
    const dropzone = document.getElementById('dropzone');
    const placeholder = document.getElementById('dropzonePlaceholder');
    const previewImg = document.getElementById('uploadPreview');
    const fileMeta = document.getElementById('uploadFileMeta');
    const recentGrid = document.getElementById('recentUploadsGrid');

    const MAX_BYTES = 5 * 1024 * 1024;
    const ALLOWED_MIME = ['image/png', 'image/jpeg', 'image/webp'];
    const ALLOWED_EXT = ['png', 'jpg', 'jpeg', 'webp'];
    let selectedDataUrl = null;

    function validateImageFile(file) {
      if (!file) return 'กรุณาเลือกไฟล์รูปภาพ';
      const ext = (file.name.split('.').pop() || '').toLowerCase();
      if (!ALLOWED_EXT.includes(ext) || !ALLOWED_MIME.includes(file.type)) {
        return 'รองรับเฉพาะไฟล์รูปภาพ PNG, JPG หรือ WEBP เท่านั้น';
      }
      if (file.size > MAX_BYTES) {
        return 'ไฟล์มีขนาดใหญ่เกินไป (สูงสุด 5 MB)';
      }
      return null;
    }

    function handleFile(file) {
      const err = validateImageFile(file);
      if (err) {
        selectedDataUrl = null;
        if (previewImg) previewImg.hidden = true;
        if (placeholder) placeholder.hidden = false;
        if (fileMeta) fileMeta.textContent = '';
        ui.toast(err, 'error');
        return;
      }

      const reader = new FileReader();
      reader.onload = () => {
        selectedDataUrl = reader.result;
        if (previewImg) {
          previewImg.src = selectedDataUrl;
          previewImg.hidden = false;
        }
        if (placeholder) placeholder.hidden = true;
        if (fileMeta) {
          fileMeta.textContent = file.name + ' (' + Math.round(file.size / 1024) + ' KB)';
        }
      };
      reader.readAsDataURL(file);
    }

    if (fileInput) {
      fileInput.addEventListener('change', (e) => {
        if (e.target.files && e.target.files[0]) handleFile(e.target.files[0]);
      });
    }

    if (dropzone) {
      ['dragenter', 'dragover'].forEach((evt) => {
        dropzone.addEventListener(evt, (e) => {
          e.preventDefault();
          dropzone.classList.add('dragover');
        });
      });
      ['dragleave', 'drop'].forEach((evt) => {
        dropzone.addEventListener(evt, (e) => {
          e.preventDefault();
          dropzone.classList.remove('dragover');
        });
      });
      dropzone.addEventListener('drop', (e) => {
        const files = e.dataTransfer && e.dataTransfer.files;
        if (files && files[0]) handleFile(files[0]);
      });
    }

    async function renderRecent() {
      if (!recentGrid) return;
      try {
        const rows = (await storage.getAllImagesByUser(user.id)).slice(0, 4);
        if (rows.length === 0) {
          recentGrid.innerHTML =
            '<p style="color:var(--text-muted);font-size:14px;">ยังไม่มีรูปที่อัปโหลดล่าสุด</p>';
          return;
        }
        recentGrid.innerHTML = '';
        rows.forEach((item) => {
          const card = document.createElement('div');
          card.className = 'card wardrobe-card';
          const media = document.createElement('div');
          media.className = 'wardrobe-media';
          media.style.aspectRatio = '1/1';
          const img = document.createElement('img');
          img.src = item.dataUrl || item.src;
          img.alt = item.title;
          media.appendChild(img);

          const body = document.createElement('div');
          body.className = 'wardrobe-body';
          const t = document.createElement('div');
          t.className = 'wardrobe-title';
          t.textContent = item.title;
          const b = document.createElement('span');
          b.className = 'badge badge-accent';
          b.style.width = 'fit-content';
          b.textContent = item.style;
          body.appendChild(t);
          body.appendChild(b);

          card.appendChild(media);
          card.appendChild(body);
          recentGrid.appendChild(card);
        });
      } catch (_err) {
        recentGrid.innerHTML = '';
      }
    }

    if (form) {
      form.addEventListener('submit', async (e) => {
        e.preventDefault();
        if (!selectedDataUrl) {
          ui.toast('กรุณาเลือกรูปภาพก่อนบันทึก', 'error');
          return;
        }
        const title = form.elements.title.value.trim() || 'My Outfit';
        const style = form.elements.style.value;
        const occasion = form.elements.occasion.value;

        try {
          await storage.saveImageRecord({
            id: storage.uid('cus'),
            userId: user.id,
            title,
            style,
            occasion,
            dataUrl: selectedDataUrl,
            createdAt: new Date().toISOString()
          });
          ui.toast('อัปโหลดชุดเรียบร้อยแล้ว!', 'success');
          form.reset();
          selectedDataUrl = null;
          if (previewImg) previewImg.hidden = true;
          if (placeholder) placeholder.hidden = false;
          if (fileMeta) fileMeta.textContent = '';
          renderRecent();
        } catch (_err) {
          ui.toast('บันทึกรูปภาพไม่สำเร็จ (พื้นที่จัดเก็บอาจไม่เพียงพอ)', 'error');
        }
      });
    }

    renderRecent();
  }

  // ---------- PAGE: REPORT ----------
  if (page === 'report') {
    const form = document.getElementById('reportForm');
    const tableBody = document.getElementById('reportTableBody');

    function renderReports() {
      if (!tableBody) return;
      const list = storage.getUserScopedMap(storage.KEYS.REPORTS, user.id);
      if (list.length === 0) {
        tableBody.innerHTML =
          '<tr><td colspan="4" style="text-align:center;color:var(--text-muted);padding:28px;">ยังไม่มีรายงานปัญหาที่คุณส่ง</td></tr>';
        return;
      }

      tableBody.innerHTML = '';
      list.forEach((rep) => {
        const tr = document.createElement('tr');

        const tdDate = document.createElement('td');
        tdDate.textContent = storage.formatDate(rep.createdAt);

        const tdCat = document.createElement('td');
        const b = document.createElement('span');
        b.className = 'badge';
        b.textContent = rep.category || 'General';
        tdCat.appendChild(b);

        const tdMsg = document.createElement('td');
        tdMsg.textContent = rep.message;

        const tdAct = document.createElement('td');
        const del = document.createElement('button');
        del.type = 'button';
        del.className = 'btn btn-danger btn-sm';
        del.innerHTML = '<i class="fas fa-trash"></i>';
        del.addEventListener('click', () => {
          const updated = list.filter((x) => x.id !== rep.id);
          storage.setUserScopedList(storage.KEYS.REPORTS, user.id, updated);
          renderReports();
          ui.toast('ลบรายงานเรียบร้อยแล้ว', 'success');
        });
        tdAct.appendChild(del);

        tr.appendChild(tdDate);
        tr.appendChild(tdCat);
        tr.appendChild(tdMsg);
        tr.appendChild(tdAct);
        tableBody.appendChild(tr);
      });
    }

    if (form) {
      form.addEventListener('submit', (e) => {
        e.preventDefault();
        const category = form.elements.category.value;
        const message = form.elements.message.value.trim();
        if (message.length < 4) {
          ui.toast('กรุณากรอกรายละเอียดอย่างน้อย 4 ตัวอักษร', 'error');
          return;
        }
        const list = storage.getUserScopedMap(storage.KEYS.REPORTS, user.id);
        list.unshift({
          id: storage.uid('rep'),
          category,
          message,
          status: 'received',
          createdAt: new Date().toISOString()
        });
        storage.setUserScopedList(storage.KEYS.REPORTS, user.id, list);
        form.reset();
        renderReports();
        ui.toast('ส่งรายงานเรียบร้อยแล้ว ขอบคุณสำหรับข้อมูล', 'success');
      });
    }

    renderReports();
  }
});
