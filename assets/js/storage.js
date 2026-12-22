/* What U Wear ? — Storage, Constants & Safe Helpers */
(function () {
  window.WUW = window.WUW || {};

  const KEYS = {
    USERS: 'wuw_users_v1',
    SESSION: 'wuw_session_v1',
    ADDRESSES: 'wuw_addresses_v1',
    QUIZ_HISTORY: 'wuw_quiz_history_v1',
    LAST_RESULT: 'wuw_last_result_v1',
    REPORTS: 'wuw_reports_v1',
    COSTUME_META: 'wuw_costume_meta_v1',
    DEMO_SEEDED: 'wuw_demo_seeded_v1'
  };

  const DB_NAME = 'wuw_media_db';
  const DB_VERSION = 1;
  const IMG_STORE = 'costume_images';

  const ALLOWED_GENDERS = ['w', 'm'];
  const ALLOWED_STYLES = ['Minimal', 'Vintage', 'Street', 'Classic'];
  const ALLOWED_OCCASIONS = ['Work', 'TravelVacation', 'SocialParty', 'WorkoutStayinghome'];
  const ALLOWED_FORMALITY = ['HighFormal', 'SemiFormal', 'Casual'];

  const LABELS = {
    gender: {
      w: 'Women',
      m: 'Men'
    },
    style: {
      Minimal: 'Minimal',
      Vintage: 'Vintage',
      Street: 'Street',
      Classic: 'Classic'
    },
    occasion: {
      Work: 'Go to Work',
      TravelVacation: 'Travel / Vacation',
      SocialParty: 'Social / Party',
      WorkoutStayinghome: 'Workout / Home'
    },
    formality: {
      HighFormal: 'Formal',
      SemiFormal: 'Smart Casual',
      Casual: 'Casual'
    }
  };

  const BODY_SHAPES = {
    w: [
      { value: 'Hourglass', label: 'Hourglass', desc: 'สมดุล อก-เอว-สะโพกชัด', img: 'image/w_shape_hourglass.jpg' },
      { value: 'Pear', label: 'Pear', desc: 'สะโพกกว้างกว่าช่วงไหล่', img: 'image/w_shape_pear.jpg' },
      { value: 'Apple', label: 'Apple', desc: 'ช่วงบนเด่น เอวไม่เว้ามาก', img: 'image/w_shape_apple.jpg' },
      { value: 'Rectangle', label: 'Rectangle', desc: 'ช่วงบน-ล่างเท่ากัน เพรียวตรง', img: 'image/w_shape_rectangle.jpg' }
    ],
    m: [
      { value: 'InvertedTriangle', label: 'Inverted Triangle', desc: 'ไหล่กว้างกว่าเอวและสะโพก', img: 'image/m_shape_invertedtriangle.jpg' },
      { value: 'Rectangle', label: 'Rectangle', desc: 'ไหล่และสะโพกสมส่วนแนวตรง', img: 'image/m_shape_rectangle.jpg' },
      { value: 'Ellipse', label: 'Ellipse', desc: 'ช่วงกลางลำตัวโค้งมน', img: 'image/m_shape_ellipse.jpg' }
    ]
  };

  const STYLE_TIPS = {
    Minimal: [
      'เน้นโทนสีพื้น 2–3 สี เช่น ขาว ดำ เบจ หรือเทา เพื่อให้ลุคดูสะอาดและแพง',
      'เลือกทรงเสื้อผ้าที่คัตติ้งเนี้ยบ พอดีตัว ไม่หลวมหรือรัดจนเกินไป',
      'ลดเครื่องประดับชิ้นใหญ่ เลือกนาฬิกาหรือต่างหูเรียบๆ เพียง 1–2 ชิ้น'
    ],
    Vintage: [
      'จับคู่ไอเทมคลาสสิก เช่น เชิ้ตคอปก กางเกงเอวสูง หรือแจ็กเก็ตยีนส์สีฟอก',
      'โทนสีอุ่นอย่างน้ำตาล ครีม เขียวมะกอก หรือเบอร์กันดีช่วยขับกลิ่นอายเรโทร',
      'เพิ่มมิติด้วยแอ็กเซสซอรีหนัง กระเป๋าคาดหรือแว่นกันแดดทรงคลาสสิก'
    ],
    Street: [
      'เล่นกับสัดส่วน Oversize คู่กับรองเท้าผ้าใบคู่เด่นเพื่อสร้างโฟกัสให้ลุค',
      'ซ้อนเลเยอร์ด้วยเสื้อคลุม ฮู้ดดี้ หรือหมวกแก๊ปให้ดูมีมิติและคล่องตัว',
      'เติมสีตัดเล็กน้อย (Pop of Color) เช่น ถุงเท้า กระเป๋า หรือลายกราฟิก'
    ],
    Classic: [
      'เลือกผ้าคุณภาพดีที่อยู่ทรง เช่น คอตตอนหนา ลินิน หรือทวีด เพื่อลุคที่ยั่งยืน',
      'สัดส่วนมาตรฐานอย่างเบลเซอร์ เชิ้ต และกางเกงสแล็คช่วยเสริมความมั่นใจทุกโอกาส',
      'คุมโทนสีรองเท้าและเข็มขัดให้เข้าชุดกันเพื่อความเรียบร้อยระดับมือโปร'
    ]
  };

  const SHAPE_TIPS = {
    Hourglass: 'เน้นช่วงเอวด้วยเข็มขัดหรือเสื้อเข้ารูปเพื่อรักษาสมดุลสัดส่วนธรรมชาติ',
    Pear: 'เพิ่มดีเทลหรือสีสว่างช่วงบน เพื่อดึงสายตาและบาลานซ์กับช่วงสะโพก',
    Apple: 'เลือกเสื้อคอวีหรือทรงเปิดช่วงคอ จับคู่กางเกง/กระโปรงทรงตรงที่ช่วยยืดช่วงขา',
    Rectangle: 'สร้างมิติด้วยเลเยอร์ การจับจีบ หรือเข็มขัดคาดเอวเพื่อให้รูปร่างมีส่วนโค้งชัดขึ้น',
    InvertedTriangle: 'เลือกเสื้อช่วงบนเรียบพอดีตัว และเติมวอลลุ่มเล็กน้อยที่กางเกงทรงตรงหรือกระบอก',
    Ellipse: 'ใช้เลเยอร์เสื้อคลุมเปิดหน้าและกางเกงโทนเข้มเพื่อสร้างเส้นสายแนวตั้งที่ดูเพรียวขึ้น'
  };

  // Seeded demo files that already exist in dashboard/uploads/
  const LEGACY_UPLOADS = [
    {
      id: 'legacy_1',
      title: 'Classic Travel Look',
      style: 'Classic',
      occasion: 'TravelVacation',
      src: 'uploads/1764077096_m_Classic_TravelVacation.png',
      createdAt: '2025-11-25T10:00:00.000Z',
      isLegacy: true
    },
    {
      id: 'legacy_2',
      title: 'Casual Essential #03',
      style: 'Minimal',
      occasion: 'Work',
      src: 'uploads/1764405574_product-03.jpg',
      createdAt: '2025-11-29T08:30:00.000Z',
      isLegacy: true
    },
    {
      id: 'legacy_3',
      title: 'Editorial Jacket #04',
      style: 'Vintage',
      occasion: 'SocialParty',
      src: 'uploads/1764405581_product-04.jpg',
      createdAt: '2025-11-29T08:35:00.000Z',
      isLegacy: true
    }
  ];

  function readJSON(key, fallback) {
    try {
      const raw = localStorage.getItem(key);
      if (!raw) return fallback;
      return JSON.parse(raw);
    } catch (_err) {
      return fallback;
    }
  }

  function writeJSON(key, value) {
    try {
      localStorage.setItem(key, JSON.stringify(value));
      return true;
    } catch (_err) {
      return false;
    }
  }

  function escapeHtml(str) {
    return String(str == null ? '' : str)
      .replace(/&/g, '&amp;')
      .replace(/</g, '&lt;')
      .replace(/>/g, '&gt;')
      .replace(/"/g, '&quot;')
      .replace(/'/g, '&#39;');
  }

  function uid(prefix) {
    const rand = Math.random().toString(36).slice(2, 9);
    return (prefix || 'id') + '_' + Date.now().toString(36) + '_' + rand;
  }

  function formatDate(iso) {
    try {
      const d = new Date(iso);
      return d.toLocaleString('th-TH', {
        year: 'numeric',
        month: 'short',
        day: 'numeric',
        hour: '2-digit',
        minute: '2-digit'
      });
    } catch (_err) {
      return iso || '-';
    }
  }

  // IndexedDB helpers for storing uploaded costume images safely
  function openMediaDB() {
    return new Promise((resolve, reject) => {
      if (!window.indexedDB) {
        reject(new Error('IndexedDB not supported'));
        return;
      }
      const req = indexedDB.open(DB_NAME, DB_VERSION);
      req.onupgradeneeded = function (e) {
        const db = e.target.result;
        if (!db.objectStoreNames.contains(IMG_STORE)) {
          db.createObjectStore(IMG_STORE, { keyPath: 'id' });
        }
      };
      req.onsuccess = () => resolve(req.result);
      req.onerror = () => reject(req.error || new Error('IndexedDB open error'));
    });
  }

  async function saveImageRecord(record) {
    const db = await openMediaDB();
    return new Promise((resolve, reject) => {
      const tx = db.transaction(IMG_STORE, 'readwrite');
      tx.objectStore(IMG_STORE).put(record);
      tx.oncomplete = () => {
        db.close();
        resolve(record);
      };
      tx.onerror = () => {
        db.close();
        reject(tx.error || new Error('Failed to save image'));
      };
    });
  }

  async function getAllImagesByUser(userId) {
    const db = await openMediaDB();
    return new Promise((resolve, reject) => {
      const tx = db.transaction(IMG_STORE, 'readonly');
      const req = tx.objectStore(IMG_STORE).getAll();
      req.onsuccess = () => {
        db.close();
        const rows = (req.result || []).filter((item) => item.userId === userId);
        rows.sort((a, b) => (b.createdAt || '').localeCompare(a.createdAt || ''));
        resolve(rows);
      };
      req.onerror = () => {
        db.close();
        reject(req.error || new Error('Failed to load images'));
      };
    });
  }

  async function deleteImageRecord(id) {
    const db = await openMediaDB();
    return new Promise((resolve, reject) => {
      const tx = db.transaction(IMG_STORE, 'readwrite');
      tx.objectStore(IMG_STORE).delete(id);
      tx.oncomplete = () => {
        db.close();
        resolve(true);
      };
      tx.onerror = () => {
        db.close();
        reject(tx.error || new Error('Failed to delete image'));
      };
    });
  }

  function sanitizeOutfitParams(input) {
    const gender = ALLOWED_GENDERS.includes(input.gender) ? input.gender : 'w';
    const style = ALLOWED_STYLES.includes(input.style) ? input.style : 'Minimal';
    const occasion = ALLOWED_OCCASIONS.includes(input.occasion) ? input.occasion : 'Work';
    const validShapes = (BODY_SHAPES[gender] || []).map((s) => s.value);
    const shape = validShapes.includes(input.shape) ? input.shape : '';
    const formality = ALLOWED_FORMALITY.includes(input.formality) ? input.formality : 'Casual';
    return {
      gender,
      style,
      occasion,
      shape,
      formality,
      imageKey: gender + '_' + style + '_' + occasion,
      imagePath: 'costume/' + gender + '_' + style + '_' + occasion + '.png'
    };
  }

  function getUserScopedMap(key, userId) {
    const all = readJSON(key, {});
    return Array.isArray(all[userId]) ? all[userId] : [];
  }

  function setUserScopedList(key, userId, list) {
    const all = readJSON(key, {});
    all[userId] = list;
    return writeJSON(key, all);
  }

  window.WUW.storage = {
    KEYS,
    ALLOWED_GENDERS,
    ALLOWED_STYLES,
    ALLOWED_OCCASIONS,
    ALLOWED_FORMALITY,
    LABELS,
    BODY_SHAPES,
    STYLE_TIPS,
    SHAPE_TIPS,
    LEGACY_UPLOADS,
    readJSON,
    writeJSON,
    escapeHtml,
    uid,
    formatDate,
    sanitizeOutfitParams,
    getUserScopedMap,
    setUserScopedList,
    saveImageRecord,
    getAllImagesByUser,
    deleteImageRecord
  };
})();
