# Collage

เว็บแอปทำคอลลาจรูปสำหรับมือถือ เลือกรูปหลายรูป เลือกเลย์เอาต์ (68 แบบ) ปรับสัดส่วน
ระยะห่าง ขอบ และมุมโค้งด้วยตัวเลข ลากและซูมรูปในแต่ละช่อง ใส่ข้อความพร้อมปรับฟอนต์
สีตัวอักษร สีพื้นหลังข้อความ แล้วบันทึกเป็น PNG รองรับการจำแม่แบบและสไตล์ข้อความไว้ใช้กับภาพถัดไป

เป็นหน้าเว็บไฟล์เดียว (`index.html`) ใช้ได้ทั้งบน **GitHub Pages** และ **Google Apps Script**

## โครงสร้าง

```
.
├── index.html        # ตัวแอปทั้งหมด (HTML + CSS + JavaScript ในไฟล์เดียว)
├── manifest.webmanifest, apple-touch-icon.png, icon-192.png, icon-512.png, favicon.png
│                     # ไอคอนแอปและไฟล์ติดตั้งลงหน้าจอโฮม (ใช้บน GitHub Pages)
├── Code.gs           # Apps Script: doGet() ส่งหน้า index.html ออกเป็นเว็บแอป
├── appsscript.json   # Apps Script manifest (เขตเวลา, runtime V8, สิทธิ์เข้าถึง)
├── .clasp.json       # ผูกกับโปรเจกต์ Apps Script (scriptId)
├── .claspignore      # ให้ clasp อัปโหลดเฉพาะ 3 ไฟล์ข้างบน
└── .nojekyll         # ให้ GitHub Pages เสิร์ฟไฟล์ตามที่เป็น ไม่ผ่าน Jekyll
```

## เปิดใช้งานบน GitHub Pages

1. เปิด repo → **Settings → Pages**
2. ที่ **Build and deployment** เลือก Source = **Deploy from a branch**
3. เลือก Branch = **main** และโฟลเดอร์ = **/ (root)** แล้วกด Save
4. รอ 1–2 นาที ลิงก์จะเป็น `https://<ชื่อผู้ใช้>.github.io/Collage-Project/`
   (ดูสถานะที่แท็บ Actions → "pages build and deployment")
5. บน iPhone เปิดลิงก์ใน Safari แล้วกด แชร์ → "เพิ่มไปยังหน้าจอโฮม" จะได้ไอคอน Collage และเปิดแบบเต็มจอ

บน GitHub Pages แม่แบบและสไตล์ที่บันทึกไว้จะเก็บใน `localStorage` ของเบราว์เซอร์เครื่องนั้น

## นำขึ้น Google Apps Script

### วิธีที่ 1: วางในตัวแก้ไข

1. เปิดโปรเจกต์ใน [Apps Script](https://script.google.com/home/projects/1pyatEiVLOz-VoM9CcRM2Gs6jZ94Pkknj4oS1PsrI-Pj3BngT5HK__Ust/edit)
2. แทนที่เนื้อหาของ `Code.gs` ด้วย `Code.gs` ใน repo นี้
3. กด ＋ → HTML ตั้งชื่อ `index` แล้ววางเนื้อหาจาก `index.html`
4. เปิด "Project Settings" → ติ๊ก "Show appsscript.json manifest file" แล้ววางเนื้อหาจาก `appsscript.json`
5. กด **Deploy → New deployment → Web app** แล้วกด Deploy (ครั้งแรกต้องอนุญาตสิทธิ์)
6. เปิดลิงก์ที่ลงท้าย `/exec`

### วิธีที่ 2: ใช้ clasp

```bash
npm install -g @google/clasp
clasp login                 # ครั้งแรก
# เปิด Apps Script API ที่ https://script.google.com/home/usersettings
clasp push                  # อัปโหลด Code.gs, index.html, appsscript.json
clasp deploy                # สร้าง deployment ใหม่ (หรือ clasp deploy -i <deploymentId> เพื่ออัปเดตลิงก์เดิม)
```

> เมื่อแก้โค้ดแล้ว Web app ไม่อัปเดตเองจนกว่าจะ deploy เวอร์ชันใหม่
> (Deploy → Manage deployments → ไอคอนดินสอ → Version: New version)

## ข้อควรรู้

- **สิทธิ์เข้าถึง Apps Script:** `appsscript.json` ตั้งเป็น `ANYONE_ANONYMOUS` (ใครมีลิงก์ก็เปิดได้โดยไม่ต้องล็อกอิน) ถ้าต้องการจำกัด ให้เปลี่ยนเป็น `ANYONE` หรือ `MYSELF`
- **การบันทึกรูป:** ปุ่ม "บันทึกลงเครื่อง" จะลองเปิดชีตแชร์ของ iOS ก่อน แล้วค่อยลองดาวน์โหลดไฟล์ ถ้าไม่ได้ผล ให้กดค้างที่รูปตัวอย่างแล้วเลือก "เพิ่มลงในรูปภาพ"
- **การสั่น:** ทำงานตลอดเวลา (ไม่มีปุ่มปิด) Android ใช้ `navigator.vibrate` ส่วน iPhone ใช้สวิตช์ซ่อนของ Safari ซึ่ง Apple ปิดช่องทางนี้ใน iOS รุ่นใหม่ ๆ จึงอาจไม่สั่นบน iPhone
- **การซูม:** ปิดการซูมด้วยสองนิ้วและแตะสองครั้งทั้งหน้า (ใช้ `touch-action` และดักเหตุการณ์ `gesturestart` เพราะ iOS ไม่สนใจ `user-scalable=no`) การซูมรูปในช่องยังใช้สองนิ้วหนีบได้ตามปกติ
- **ฟอนต์:** โหลดจาก Google Fonts ต้องมีอินเทอร์เน็ตตอนเปิดหน้า

## เวอร์ชันที่รันบน Claude

ซอร์สชุดเดียวกันนี้ถูกเผยแพร่เป็นอาร์ติแฟกต์บน claude.ai ด้วย ซึ่งจะใช้ที่เก็บข้อมูลของบัญชีและปุ่มดาวน์โหลดของ Claude แทน `localStorage`
- **แถบเลื่อน:** แตะสองทีที่แถบเลื่อนเพื่อกลับค่าเริ่มต้น
- **ข้อความ:** ที่มุมบนขวามีปุ่ม ✕ ลบข้อความ ที่มุมล่างขวามีปุ่มลูกศรลากเพื่อหมุน (ล็อกที่ 0°/90°/180°) และมีช่องแสดงองศาหลังแถบหมุน
- **สลับตำแหน่งรูป:** กดรูปค้างแล้วลากไปวางบนอีกรูป
- **ปุ่มบนจอ:** แถวใต้ชื่อ Collage มี “ภาพถัดไป (เก็บรูปแบบ)” ทางซ้าย และ “บันทึกรูป” ทางขวา ที่มุมบนขวาของแต่ละรูปมีปุ่ม ✕ ลบรูปนั้น
- **สัดส่วนภาพ:** 1:1, 4:5, 3:4, 9:16, 16:9, 4:3, 3:2, 2:3 ปุ่ม “ภาพถัดไป” และ “บันทึกรูป” อยู่ติดขอบบนของรูปเสมอ
- **ที่เก็บรูปแบบ:** เก็บแยกเครื่อง (localStorage ของเบราว์เซอร์ในเครื่องนั้น) ไม่ผูกกับบัญชี คนละเครื่อง คนละลิงก์ หรือไอคอนหน้าจอโฮมคนละอัน จะมีรูปแบบของตัวเอง
