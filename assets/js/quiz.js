/* What U Wear ? — 3-Step Outfit Quiz Controller */
document.addEventListener('DOMContentLoaded', () => {
  const form = document.getElementById('quizForm');
  if (!form) return;

  const { storage, auth, ui } = window.WUW;
  const steps = Array.from(form.querySelectorAll('.quiz-step'));
  const prevBtn = document.getElementById('prevBtn');
  const nextBtn = document.getElementById('nextBtn');
  const submitBtn = document.getElementById('submitBtn');
  const progressBar = document.getElementById('progressBar');
  const stepPills = Array.from(document.querySelectorAll('.stepper .step-pill'));
  const genderGroup = document.getElementById('genderGroup');
  const bodyShapeGroup = document.getElementById('bodyShapeGroup');
  const quizError = document.getElementById('quizError');
  const quizErrorText = document.getElementById('quizErrorText');

  let currentStep = 0;
  let renderedGender = null;

  function showError(msg) {
    if (!quizError || !quizErrorText) {
      ui.toast(msg, 'error');
      return;
    }
    quizErrorText.textContent = msg;
    quizError.classList.add('show');
  }

  function clearError() {
    if (quizError) quizError.classList.remove('show');
  }

  function updateStepper() {
    const pct = ((currentStep + 1) / steps.length) * 100;
    if (progressBar) progressBar.style.width = pct + '%';

    stepPills.forEach((pill, idx) => {
      pill.classList.toggle('current', idx === currentStep);
      pill.classList.toggle('done', idx < currentStep);
    });
  }

  function showStep(idx) {
    clearError();
    currentStep = Math.max(0, Math.min(idx, steps.length - 1));
    steps.forEach((step, i) => step.classList.toggle('active', i === currentStep));
    prevBtn.style.display = currentStep === 0 ? 'none' : 'inline-flex';
    nextBtn.style.display = currentStep === steps.length - 1 ? 'none' : 'inline-flex';
    submitBtn.style.display = currentStep === steps.length - 1 ? 'inline-flex' : 'none';
    updateStepper();
    window.scrollTo({ top: 0, behavior: 'smooth' });
  }

  function renderBodyShapes(gender) {
    if (!bodyShapeGroup || renderedGender === gender) return;
    renderedGender = gender;
    bodyShapeGroup.innerHTML = '';

    const list = storage.BODY_SHAPES[gender] || [];
    list.forEach((shape, idx) => {
      const label = document.createElement('label');
      label.className = 'choice-card shape-card';
      label.setAttribute('for', 'shape_' + shape.value);

      const input = document.createElement('input');
      input.type = 'radio';
      input.id = 'shape_' + shape.value;
      input.name = 'bodyShape';
      input.value = shape.value;
      if (idx === 0) input.checked = true;

      const inner = document.createElement('div');
      inner.className = 'choice-card-inner';

      const media = document.createElement('div');
      media.className = 'choice-card-media';
      const img = document.createElement('img');
      img.src = shape.img;
      img.alt = shape.label;
      img.loading = 'lazy';
      media.appendChild(img);

      const body = document.createElement('div');
      body.className = 'choice-card-body';

      const copy = document.createElement('div');
      const strong = document.createElement('strong');
      strong.textContent = shape.label;
      const small = document.createElement('small');
      small.textContent = shape.desc;
      copy.appendChild(strong);
      copy.appendChild(small);

      const dot = document.createElement('span');
      dot.className = 'check-dot';
      dot.innerHTML = '<i class="fas fa-check"></i>';

      body.appendChild(copy);
      body.appendChild(dot);

      inner.appendChild(media);
      inner.appendChild(body);
      label.appendChild(input);
      label.appendChild(inner);
      bodyShapeGroup.appendChild(label);
    });
  }

  function validateStep(idx) {
    if (idx === 0) {
      const picked = form.querySelector('input[name="gender"]:checked');
      if (!picked) {
        showError('กรุณาเลือกเพศ (Women หรือ Men) ก่อนไปขั้นตอนถัดไป');
        return false;
      }
      renderBodyShapes(picked.value);
      return true;
    }

    if (idx === 1) {
      // Body shape is helpful and auto-defaults to first option, allow continuing
      return true;
    }

    if (idx === 2) {
      const style = form.querySelector('input[name="style"]:checked');
      const occasion = form.querySelector('input[name="occasion"]:checked');
      if (!style) {
        showError('กรุณาเลือกสไตล์การแต่งตัวที่ชอบ (Style)');
        return false;
      }
      if (!occasion) {
        showError('กรุณาเลือกโอกาสหรือสถานที่ (Occasion)');
        return false;
      }
      return true;
    }

    return true;
  }

  if (genderGroup) {
    genderGroup.addEventListener('change', (e) => {
      if (e.target.name === 'gender') {
        clearError();
        renderBodyShapes(e.target.value);
      }
    });
  }

  form.addEventListener('change', clearError);

  nextBtn.addEventListener('click', () => {
    if (validateStep(currentStep)) {
      showStep(currentStep + 1);
    }
  });

  prevBtn.addEventListener('click', () => {
    showStep(currentStep - 1);
  });

  form.addEventListener('submit', (e) => {
    e.preventDefault();
    if (!validateStep(0)) {
      showStep(0);
      return;
    }
    if (!validateStep(2)) return;

    const genderEl = form.querySelector('input[name="gender"]:checked');
    const shapeEl = form.querySelector('input[name="bodyShape"]:checked');
    const styleEl = form.querySelector('input[name="style"]:checked');
    const occasionEl = form.querySelector('input[name="occasion"]:checked');
    const formalityEl = form.querySelector('input[name="formality"]:checked');

    const clean = storage.sanitizeOutfitParams({
      gender: genderEl ? genderEl.value : 'w',
      shape: shapeEl ? shapeEl.value : '',
      style: styleEl ? styleEl.value : 'Minimal',
      occasion: occasionEl ? occasionEl.value : 'Work',
      formality: formalityEl ? formalityEl.value : 'Casual'
    });

    const record = Object.assign({}, clean, {
      id: storage.uid('quiz'),
      createdAt: new Date().toISOString()
    });

    storage.writeJSON(storage.KEYS.LAST_RESULT, record);

    const user = auth.getCurrentUser();
    const ownerKey = user ? user.id : 'guest';
    const history = storage.getUserScopedMap(storage.KEYS.QUIZ_HISTORY, ownerKey);
    history.unshift(record);
    storage.setUserScopedList(storage.KEYS.QUIZ_HISTORY, ownerKey, history.slice(0, 20));

    const query = new URLSearchParams({
      gender: clean.gender,
      shape: clean.shape,
      style: clean.style,
      occasion: clean.occasion,
      formality: clean.formality
    });
    window.location.href = 'result.html?' + query.toString();
  });

  showStep(0);
});
