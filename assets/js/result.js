/* What U Wear ? — Result Page Controller */
document.addEventListener('DOMContentLoaded', () => {
  const { storage, auth, ui } = window.WUW;
  const params = new URLSearchParams(window.location.search);
  const last = storage.readJSON(storage.KEYS.LAST_RESULT, null);

  const rawInput = {
    gender: params.get('gender') || (last && last.gender) || 'w',
    shape: params.get('shape') || (last && last.shape) || '',
    style: params.get('style') || (last && last.style) || 'Minimal',
    occasion: params.get('occasion') || (last && last.occasion) || 'Work',
    formality: params.get('formality') || (last && last.formality) || 'Casual'
  };

  const outfit = storage.sanitizeOutfitParams(rawInput);

  const genderLabel = storage.LABELS.gender[outfit.gender] || outfit.gender;
  const styleLabel = storage.LABELS.style[outfit.style] || outfit.style;
  const occasionLabel = storage.LABELS.occasion[outfit.occasion] || outfit.occasion;
  const formalityLabel = storage.LABELS.formality[outfit.formality] || outfit.formality;

  const imgEl = document.getElementById('resultImage');
  const titleEl = document.getElementById('resultTitle');
  const summaryEl = document.getElementById('resultSummary');
  const chipsEl = document.getElementById('resultChips');
  const tipsEl = document.getElementById('resultTips');
  const saveBtn = document.getElementById('saveOutfitBtn');

  if (imgEl) {
    imgEl.src = outfit.imagePath;
    imgEl.alt = styleLabel + ' outfit for ' + occasionLabel;
  }

  if (titleEl) {
    titleEl.textContent = styleLabel + ' Look for ' + occasionLabel;
  }

  if (summaryEl) {
    summaryEl.textContent =
      'แนะนำชุดสำหรับ ' +
      genderLabel +
      ' ในสไตล์ ' +
      styleLabel +
      ' ที่เหมาะกับโอกาส ' +
      occasionLabel +
      (outfit.shape ? ' และรับกับรูปร่างแบบ ' + outfit.shape : '') +
      ' (' +
      formalityLabel +
      ')';
  }

  if (chipsEl) {
    const chips = [
      { icon: 'fa-user', label: genderLabel },
      { icon: 'fa-wand-magic-sparkles', label: styleLabel },
      { icon: 'fa-calendar-check', label: occasionLabel },
      { icon: 'fa-sliders', label: formalityLabel }
    ];
    if (outfit.shape) {
      chips.splice(1, 0, { icon: 'fa-person', label: outfit.shape });
    }
    chipsEl.innerHTML = '';
    chips.forEach((c) => {
      const span = document.createElement('span');
      span.className = 'badge' + (c.icon === 'fa-wand-magic-sparkles' ? ' badge-accent' : '');
      const i = document.createElement('i');
      i.className = 'fas ' + c.icon;
      span.appendChild(i);
      span.appendChild(document.createTextNode(' ' + c.label));
      chipsEl.appendChild(span);
    });
  }

  if (tipsEl) {
    const tips = (storage.STYLE_TIPS[outfit.style] || []).slice();
    if (outfit.shape && storage.SHAPE_TIPS[outfit.shape]) {
      tips.unshift('รูปร่าง ' + outfit.shape + ': ' + storage.SHAPE_TIPS[outfit.shape]);
    }
    tipsEl.innerHTML = '';
    tips.forEach((tip) => {
      const li = document.createElement('li');
      li.textContent = tip;
      tipsEl.appendChild(li);
    });
  }

  if (saveBtn) {
    saveBtn.addEventListener('click', async () => {
      const user = auth.getCurrentUser();
      if (!user) {
        ui.toast('กรุณาเข้าสู่ระบบเพื่อบันทึกชุดลงตู้เสื้อผ้าของคุณ', 'info');
        setTimeout(() => {
          window.location.href = '../form-login.html?next=' + encodeURIComponent(window.location.href);
        }, 700);
        return;
      }

      try {
        await storage.saveImageRecord({
          id: storage.uid('outfit'),
          userId: user.id,
          title: styleLabel + ' • ' + occasionLabel,
          style: outfit.style,
          occasion: outfit.occasion,
          src: '../front-end/' + outfit.imagePath,
          isStaticRef: true,
          createdAt: new Date().toISOString()
        });
        ui.toast('บันทึกชุดลง My Wardrobe เรียบร้อยแล้ว', 'success');
        saveBtn.disabled = true;
        saveBtn.innerHTML = '<i class="fas fa-check"></i> Saved to Wardrobe';
      } catch (_err) {
        ui.toast('ไม่สามารถบันทึกชุดในเบราว์เซอร์นี้ได้', 'error');
      }
    });
  }

  // Render Recent History
  const historySection = document.getElementById('historySection');
  const historyGrid = document.getElementById('historyGrid');
  if (historySection && historyGrid) {
    const user = auth.getCurrentUser();
    const ownerKey = user ? user.id : 'guest';
    const history = storage.getUserScopedMap(storage.KEYS.QUIZ_HISTORY, ownerKey).slice(0, 6);

    if (history.length > 0) {
      historySection.hidden = false;
      historyGrid.innerHTML = '';
      history.forEach((h) => {
        const clean = storage.sanitizeOutfitParams(h);
        const a = document.createElement('a');
        const q = new URLSearchParams({
          gender: clean.gender,
          shape: clean.shape,
          style: clean.style,
          occasion: clean.occasion,
          formality: clean.formality
        });
        a.href = 'result.html?' + q.toString();
        a.className = 'card history-item';

        const img = document.createElement('img');
        img.src = clean.imagePath;
        img.alt = clean.style;
        img.loading = 'lazy';

        const body = document.createElement('div');
        body.className = 'history-item-body';
        const strong = document.createElement('strong');
        strong.textContent = clean.style + ' • ' + (storage.LABELS.occasion[clean.occasion] || clean.occasion);
        const span = document.createElement('span');
        span.textContent = (storage.LABELS.gender[clean.gender] || clean.gender) + ' · ' + storage.formatDate(h.createdAt);

        body.appendChild(strong);
        body.appendChild(span);
        a.appendChild(img);
        a.appendChild(body);
        historyGrid.appendChild(a);
      });
    }
  }
});
