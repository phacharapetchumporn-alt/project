# What U Wear ? — Personal Outfit Curator

เว็บแอปพลิเคชันช่วยจับคู่สไตล์การแต่งตัวตาม **เพศ รูปร่าง สไตล์ และโอกาส** พร้อมระบบจัดการตู้เสื้อผ้าส่วนตัว (My Wardrobe) พัฒนาเป็น **Static HTML / CSS / JavaScript 100%** เปิดใช้งานได้ทันทีในเบราว์เซอร์โดยไม่ต้องติดตั้ง PHP หรือ MySQL

---

## ฟีเจอร์หลัก

- **Outfit Quiz (3 ขั้นตอน)** — เลือกเพศ → เลือกรูปร่าง (รองรับรูปประกอบชาย/หญิง) → เลือกสไตล์ (`Minimal`, `Vintage`, `Street`, `Classic`), โอกาส (`Work`, `TravelVacation`, `SocialParty`, `WorkoutStayinghome`) และระดับความเป็นทางการ
- **Recommended Result** — จับคู่ลุคจากฐานภาพชุด 32 รูปแบบ พร้อม Styling Tips ตามรูปร่างและสไตล์ ปุ่มบันทึกลงตู้เสื้อผ้า และประวัติล่าสุด
- **Authentication** — สมัครสมาชิก / เข้าสู่ระบบ / ออกจากระบบ (เข้ารหัสรหัสผ่านแบบ Salted SHA-256 ฝั่งเบราว์เซอร์ พร้อม Auth Guard ป้องกันหน้า Dashboard)
- **Dashboard & My Wardrobe**
  - **Profile:** แสดงชื่อ/อีเมล (ไม่เปิดเผยรหัสผ่าน), บันทึกที่อยู่ และดูประวัติ Quiz
  - **My Wardrobe:** แสดงชุดที่บันทึก/อัปโหลด ค้นหา กรองตามสไตล์/โอกาส ดูรูปขยาย (Lightbox) และลบได้
  - **Add Costume:** อัปโหลดรูปแบบ Drag & Drop พร้อม Preview และตรวจชนิดไฟล์ (`PNG`, `JPG`, `WEBP` ไม่เกิน 5 MB)
  - **Report & Contact:** ส่งรายงานปัญหาหรือข้อความติดต่อ พร้อมตารางจัดการรายการที่ส่งไว้

---

## เทคโนโลยีที่ใช้

- **Frontend:** HTML5, CSS3 (Design Tokens, Responsive Grid/Flexbox), Vanilla JavaScript (`window.WUW.*`)
- **Typography & Icons:** Google Fonts (`Playfair Display`, `Plus Jakarta Sans`, `Noto Sans Thai`), Font Awesome 6.5.1
- **Client-side Storage:**
  - `localStorage` — บัญชีผู้ใช้, session, ที่อยู่, ประวัติ Quiz, และรายงาน
  - `IndexedDB` — รูปภาพชุดที่ผู้ใช้อัปโหลดใน My Wardrobe

---

## โครงสร้างโปรเจกต์

```text
Project_1/
├── index.html                  # หน้าแรก (Landing Page)
├── form-login.html             # หน้า Sign In / Sign Up
├── database.sql                # สคีมา MySQL อ้างอิง (สำหรับต่อยอด Backend ในอนาคต)
├── assets/
│   ├── css/
│   │   ├── tokens.css          # Design tokens (สี, ฟอนต์, ระยะห่าง, เงา)
│   │   ├── components.css      # คอมโพเนนต์กลาง (ปุ่ม, ฟอร์ม, Navbar, Toast, Modal)
│   │   ├── auth.css            # สไตล์หน้า Login / Register
│   │   ├── frontend.css        # สไตล์ Landing, Quiz, Result, About, Contact
│   │   └── dashboard.css       # สไตล์หน้า Dashboard และ Mobile Sidebar
│   └── js/
│       ├── storage.js          # localStorage, IndexedDB, constants, validation & XSS helpers
│       ├── auth.js             # Salted SHA-256 (Web Crypto + fallback), auth flow & guard
│       ├── ui.js               # Toast, Modal, Confirm dialog, nav & password toggles
│       ├── login.js            # ควบคุมฟอร์ม Sign In / Sign Up
│       ├── quiz.js             # ควบคุมแบบสอบถาม 3 ขั้นตอน
│       ├── result.js           # แสดงผลลัพธ์, Styling Tips, บันทึกชุด และประวัติ
│       └── dashboard.js        # ควบคุมหน้า Profile, Wardrobe, Upload และ Report
├── front-end/
│   ├── pro.html                # หน้าแบบสอบถาม Outfit Quiz
│   ├── result.html             # หน้าผลลัพธ์ชุดแนะนำ
│   ├── pro-about.html          # หน้าเกี่ยวกับโปรเจกต์
│   ├── pro-contact.html        # หน้าติดต่อเรา
│   ├── costume/                # รูปชุดแนะนำ 32 รูปแบบ ({w|m}_{style}_{occasion}.png)
│   └── image/                  # รูปแบนเนอร์และรูปร่าง (Body Shape)
└── dashboard/
    ├── dashboard.html          # หน้า Profile, ที่อยู่ และประวัติ Quiz
    ├── costume.html            # หน้า My Wardrobe
    ├── addcostume.html         # หน้าอัปโหลดชุดใหม่
    ├── report.html             # หน้าส่งรายงานและดูรายการ
    └── uploads/                # รูปตัวอย่างเดิมที่ติดมากับโปรเจกต์
```

---

## วิธีรันใช้งาน

### วิธีที่ 1: เปิดไฟล์โดยตรง
ดับเบิลคลิกไฟล์ `index.html` เพื่อเปิดในเบราว์เซอร์ได้ทันที (รองรับโปรโตคอล `file://`)

### วิธีที่ 2: รันผ่าน Local Server (แนะนำ)
```powershell
python -m http.server 8000
```
จากนั้นเปิดเบราว์เซอร์ไปที่ `http://localhost:8000`

### บัญชีสำหรับทดสอบ
- **Email:** `demo@whatuwear.app`
- **Password:** `demo1234`
*(สามารถกดปุ่มกรอกอัตโนมัติในหน้า `form-login.html` หรือสมัครบัญชีใหม่ได้ทันที)*

---

## เช็กลิสต์การทดสอบ

1. เปิด `index.html` และทดสอบเมนูบนหน้าจอ Desktop / Mobile
2. เปิด `dashboard/dashboard.html` ขณะยังไม่ล็อกอิน เพื่อตรวจว่า Auth Guard พากลับไป `form-login.html`
3. ล็อกอินด้วยบัญชีทดสอบหรือสมัครใหม่ ตรวจว่าเข้า Dashboard ได้และไม่แสดงรหัสผ่าน
4. ทำแบบสอบถามใน `front-end/pro.html` ให้ครบ 3 ขั้นตอน ตรวจว่า `result.html` แสดงรูปตรงตามตัวเลือกและกด **Save to Wardrobe** ได้
5. ทดสอบหน้า Dashboard: บันทึกที่อยู่แล้วรีเฟรช, อัปโหลดรูป PNG/JPG/WEBP (และลองไฟล์อื่นเพื่อเช็กระบบปฏิเสธ), ค้นหา/กรอง/ลบชุดใน My Wardrobe, ส่งรายงานใน Report
6. กด **Log Out** แล้วตรวจว่าไม่สามารถกลับเข้า Dashboard ได้โดยไม่ล็อกอินใหม่

---

## หมายเหตุสำคัญ

- **การเก็บข้อมูลฝั่งเบราว์เซอร์:** เนื่องจากเป็นเว็บ Static HTML ล้วน ข้อมูลทั้งหมดจะเก็บอยู่ในเบราว์เซอร์เครื่องที่ใช้งานเท่านั้น (ไม่แชร์ข้ามเครื่องหรือเบราว์เซอร์)
- **การนำไปใช้จริง (Production):** หากต้องการรองรับผู้ใช้หลายคนและเก็บบนฐานข้อมูลกลาง แนะนำให้ต่อยอดด้วย Backend API (เช่น Node.js, PHP หรือ Python) คู่กับสคีมาใน [`database.sql`](database.sql) พร้อมใช้ `bcrypt` / `argon2`, session cookie แบบ `HttpOnly` และจัดเก็บไฟล์อัปโหลดบน server หรือ object storage
