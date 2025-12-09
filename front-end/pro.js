document.addEventListener('DOMContentLoaded', function() {
    
    const form = document.getElementById('quizForm');
    const steps = document.querySelectorAll('.step');
    const prevBtn = document.getElementById('prevBtn');
    const nextBtn = document.getElementById('nextBtn');
    const submitBtn = document.getElementById('submitBtn');
    const progressBar = document.getElementById('progressBar');
    const currentStepSpan = document.getElementById('currentStep');
    const genderGroup = document.getElementById('genderGroup');
    const bodyShapeGroup = document.getElementById('bodyShapeGroup');
    const bodyShapeValueInput = document.getElementById('bodyShapeValue');
    
    // ตัวแปรสำหรับ Style
    const styleGroup = document.getElementById('styleGroup');
    const styleValueInput = document.getElementById('styleValue');
    
    let currentStep = 0;
    

    
    // --- 2. ฟังก์ชันหลักสำหรับจัดการขั้นตอน ---
    function showStep(n) {
        steps.forEach((step, index) => {
            step.classList.toggle('active', index === n);
        });
        currentStep = n;
        updateButtons();
        updateProgress();
        window.scrollTo(0, 0); 
    }
    
    function updateProgress() {
        const progress = ((currentStep + 1) / steps.length) * 100;
        progressBar.style.width = progress + '%';
        currentStepSpan.textContent = currentStep + 1;
    }

    function updateButtons() {
        prevBtn.style.display = currentStep === 0 ? 'none' : 'inline-block';
        nextBtn.style.display = currentStep === steps.length - 1 ? 'none' : 'inline-block';
        submitBtn.style.display = currentStep === steps.length - 1 ? 'inline-block' : 'none';
    }

    function validateStep(stepIndex) {
        const currentStepEl = steps[stepIndex];
        const requiredInputs = currentStepEl.querySelectorAll('[required]');
        
        let isValid = true;
        requiredInputs.forEach(input => {
            if (input.type === 'radio' && input.name) {
                if (!form.querySelector(`input[name="${input.name}"]:checked`)) {
                    isValid = false;
                }
            } else if (!input.value.trim()) {
                isValid = false;
            }
        });

        if (!isValid) {
            alert("กรุณากรอก/เลือกข้อมูลที่จำเป็นให้ครบถ้วนก่อน");
        }
        
        return isValid;
    }
    
    // --- 3. การจัดการรูปร่าง (Body Shape Logic) ---
    function renderBodyShapes(gender) {
        bodyShapeGroup.innerHTML = ''; 
        bodyShapeValueInput.value = ''; 
        
        if (gender && shapes[gender]) {
            shapes[gender].forEach(shape => {
                const radio = document.createElement('input');
                radio.type = 'radio';
                radio.id = 'shape_' + shape.value;
                radio.name = 'bodyShapeSelection';
                radio.value = shape.value;
                
                const label = document.createElement('label');
                label.htmlFor = 'shape_' + shape.value;
                label.textContent = shape.label;
                label.style.backgroundImage = `url(${shape.img})`;

                radio.addEventListener('change', function() {
                    bodyShapeValueInput.value = shape.value; 
                });

                bodyShapeGroup.appendChild(radio);
                bodyShapeGroup.appendChild(label);
            });
        }
    }

    genderGroup.addEventListener('change', function(event) {
        if (event.target.name === 'gender') {
            const selectedGender = event.target.value;
            renderBodyShapes(selectedGender);
        }
    });

    // --- 4. การจัดการ Radio Button สำหรับ Style ---
    styleGroup.addEventListener('change', function(event) {
        if (event.target.name === 'styleSelection') {
            // เมื่อมีการเลือกสไตล์ ให้กำหนดค่าลงใน hidden input
            styleValueInput.value = event.target.value; 
        }
    });
    
    // --- 5. การจัดการปุ่ม Navigation ---
    nextBtn.addEventListener('click', function() {
        if (validateStep(currentStep)) {
            showStep(currentStep + 1);
        }
    });

    prevBtn.addEventListener('click', function() {
        showStep(currentStep - 1);
    });

    // --- 6. การส่งฟอร์ม (Submit) *** ถูกเปลี่ยนไปใช้ Form Submit ธรรมดา ***
    form.addEventListener('submit', function(event) {
        
        if (!validateStep(currentStep)) {
            // ถ้าข้อมูลไม่ครบ ต้องป้องกันการ Submit
            event.preventDefault();
            return;
        }

        // โค้ดจะยอมให้ฟอร์ม Submit ไปยัง result.php ตาม action attribute ใน HTML
        // และจะส่งข้อมูลทั้งหมดผ่าน POST method
    });

    // *** ลบส่วน AJAX, displayResults, createOutfitCard และ restartBtn ออกแล้ว ***

    // เริ่มต้น
    showStep(0); 
});

