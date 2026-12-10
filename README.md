# คอลลาจรูป (Collage Project)

เว็บแอปทำคอลลาจรูปสำหรับมือถือ เลือกรูปหลายรูป เลือกเลย์เอาต์ (68 แบบ) ปรับสัดส่วน
ลากและซูมรูปในแต่ละช่อง ใส่ข้อความพร้อมปรับฟอนต์ สีตัวอักษร สีพื้นหลังข้อความ
แล้วบันทึกเป็น PNG รองรับการจำแม่แบบและสไตล์ข้อความไว้ใช้กับภาพถัดไป

โฮสต์บน **Google Apps Script** (Web app) และเก็บซอร์สไว้ใน GitHub นี้

## โครงสร้าง

```
.
├── .clasp.json          # ผูกโปรเจกต์กับ Apps Script (scriptId + rootDir)
├── src/
│   ├── Code.gs          # doGet() ส่งหน้า index.html ออกเป็นเว็บแอป
│   ├── index.html       # ตัวแอปทั้งหมด (HTML + CSS + JavaScript ในไฟล์เดียว)
│   └── appsscript.json  # manifest: เขตเวลา, runtime V8, สิทธิ์เข้าถึงเว็บแอป
└── README.md
```

## นำขึ้น Apps Script

### วิธีที่ 1: วางในตัวแก้ไข (ไม่ต้องติดตั้งอะไร)

1. เปิดโปรเจกต์ใน [Apps Script](https://script.google.com/home/projects/1pyatEiVLOz-VoM9CcRM2Gs6jZ94Pkknj4oS1PsrI-Pj3BngT5HK__Ust/edit)
2. แทนที่เนื้อหาของ `Code.gs` ด้วย `src/Code.gs`
3. กด ＋ → HTML ตั้งชื่อ `index` แล้ววางเนื้อหาจาก `src/index.html`
4. เปิด "Project Settings" → ติ๊ก "Show appsscript.json manifest file" แล้ววางเนื้อหาจาก `src/appsscript.json`
5. กด **Deploy → New deployment → Web app** แล้วกด Deploy (ครั้งแรกต้องอนุญาตสิทธิ์)
6. เปิดลิงก์ที่ลงท้าย `/exec` บน iPhone แล้วกด แชร์ → "เพิ่มไปยังหน้าจอโฮม" จะได้ไอคอนเหมือนแอปทั่วไป

### วิธีที่ 2: ใช้ clasp (ซิงก์จากเครื่อง)

```bash
npm install -g @google/clasp
clasp login                 # ครั้งแรก
# เปิด Apps Script API ที่ https://script.google.com/home/usersettings
clasp push                  # อัปโหลดโฟลเดอร์ src ไปยังโปรเจกต์
clasp deploy                # สร้าง deployment ใหม่ (หรือ clasp deploy -i <deploymentId> เพื่ออัปเดตลิงก์เดิม)
```

> เมื่อแก้โค้ดแล้ว Web app จะไม่อัปเดตเองจนกว่าจะ deploy เวอร์ชันใหม่
> (Deploy → Manage deployments → ไอคอนดินสอ → Version: New version)

## ข้อควรรู้เมื่อรันบน Apps Script

- **สิทธิ์เข้าถึง:** `appsscript.json` ตั้งเป็น `ANYONE_ANONYMOUS` (ใครมีลิงก์ก็เปิดได้โดยไม่ต้องล็อกอิน) ถ้าต้องการจำกัด ให้เปลี่ยนเป็น `ANYONE` หรือ `MYSELF`
- **การจำรูปแบบ:** แม่แบบและสไตล์ข้อความเก็บใน `localStorage` ของเบราว์เซอร์เครื่องนั้น (ไม่ซิงก์ข้ามเครื่อง) ถ้าเบราว์เซอร์ไม่ให้ใช้ `localStorage` ในกรอบของ Apps Script ข้อมูลจะอยู่เฉพาะตอนเปิดหน้าอยู่
- **การบันทึกรูป:** ปุ่ม "บันทึกลงเครื่อง" จะลองเปิดชีตแชร์ของ iOS ก่อน แล้วค่อยลองดาวน์โหลดไฟล์ ถ้าไม่ได้ผล ให้กดค้างที่รูปตัวอย่างแล้วเลือก "เพิ่มลงในรูปภาพ"
- **ฟอนต์:** โหลดจาก Google Fonts ต้องมีอินเทอร์เน็ตตอนเปิดหน้า

## เวอร์ชันที่รันบน Claude

ซอร์สชุดเดียวกันนี้ถูกเผยแพร่เป็นอาร์ติแฟกต์บน claude.ai ด้วย ซึ่งจะใช้ที่เก็บข้อมูลของบัญชีและปุ่มดาวน์โหลดของ Claude แทน `localStorage`
