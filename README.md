# Narathiwat Stay

เว็บไซต์ทดลองค้นหาและจองที่พักในจังหวัดนราธิวาส พัฒนาด้วย React + TypeScript + Vite

## เทคโนโลยี
- React + TypeScript + Vite
- HTML, CSS และ Bootstrap 5 (Responsive)
- Supabase Auth สำหรับสมัครสมาชิก เข้าสู่ระบบ และยืนยัน OTP
- LocalStorage สำหรับข้อมูลการจองเวอร์ชันทดลอง
- Vitest สำหรับทดสอบ logic

## เริ่มต้นใช้งาน

ต้องติดตั้ง Node.js LTS ก่อน จากนั้นเปิด Terminal ในโฟลเดอร์โปรเจกต์:

```bash
npm install
npm run dev
```

เปิด URL ที่ Vite แสดง เช่น `http://localhost:5173`

คำสั่งอื่น:
```bash
npm run build
npm run test:run
```

## ตั้งค่า Supabase

1. สร้าง/เปิดโปรเจกต์ Supabase ของเว็บไซต์
2. คัดลอก URL และ Publishable key จาก Project Settings > API
3. ใส่ค่าลงในไฟล์ `.env.local` ตามตัวอย่าง (ไฟล์นี้ถูก ignore โดย Git):

```env
VITE_SUPABASE_URL=https://YOUR_PROJECT_ID.supabase.co
VITE_SUPABASE_PUBLISHABLE_KEY=YOUR_SUPABASE_PUBLISHABLE_KEY
```

4. ใน Supabase Dashboard ไปที่ Authentication > Providers > Email และเปิดใช้งาน Email provider พร้อม Email confirmations
5. ไปที่ Authentication > URL Configuration เพิ่ม URL ที่ใช้จริงใน Site URL และ Redirect URLs เช่น:
   - `http://localhost:5173/` สำหรับทดสอบบนเครื่อง
   - `https://your-domain.example/` สำหรับเว็บไซต์ที่เผยแพร่จริง
6. ตั้งค่า Email Templates:
   - Confirm signup: ใช้รหัส OTP ด้วย `{{ .Token }}` ในเนื้อหาอีเมล
   - Reset Password: ใช้รหัส OTP ด้วย `{{ .Token }}` ในเนื้อหาอีเมล
   - ระบุให้ผู้ใช้กรอกรหัส OTP 6 หลักในหน้าเว็บไซต์

ระบบสมัครสมาชิกใช้ `signUp` และ `verifyOtp` ประเภท `signup`; ระบบลืมรหัสผ่านใช้ `resetPasswordForEmail`, `verifyOtp` ประเภท `recovery` และ `updateUser` เพื่อบันทึกรหัสผ่านใหม่

## ความปลอดภัยและ HTTPS

- ใช้เฉพาะ Supabase Publishable key ใน Front-end เท่านั้น
- ห้ามใส่ `service_role` / Secret key ในไฟล์ที่ขึ้นต้นด้วย `VITE_` หรือในโค้ดฝั่งเบราว์เซอร์
- `.env.local` ถูกเพิ่มใน `.gitignore` ไม่ควร commit ขึ้น GitHub
- เมื่อ Deploy บน Vercel หรือ Netlify ให้ใช้โดเมน HTTPS ของ Hosting และเพิ่มโดเมนนั้นใน Supabase Redirect URLs
- HTTPS สำหรับเว็บไซต์จริงจะถูกจัดการโดย Hosting/SSL; การทดสอบ `localhost` ในเครื่องยังอาจแสดงเป็น HTTP ได้ตามปกติ

## โครงสร้างสำคัญ

```text
src/
  components/
    AuthModal.tsx       สมัครสมาชิก / เข้าสู่ระบบ / OTP / เปลี่ยนรหัสผ่าน
    Header.tsx          เมนูและสถานะสมาชิก
    ...
  lib/
    supabase.ts         Supabase client
  data/
  domain/
  services/
  App.tsx
  main.tsx
  styles.css
.env.example
.env.local               ค่าตั้งค่าเฉพาะเครื่อง (ไม่ commit)
```

## ขอบเขตปัจจุบัน
- ระบบสมาชิกเชื่อม Supabase Auth จริง และใช้ Supabase จัดการ session
- ชื่อสมาชิกเก็บใน user metadata ของ Supabase Auth
- ข้อมูลการจองเดิมยังเก็บใน LocalStorage ของเบราว์เซอร์ ไม่ได้ซิงก์ข้ามอุปกรณ์หรือผูกกับบัญชีสมาชิกในเวอร์ชันนี้
- ไม่มีระบบชำระเงินจริง
- รายชื่อและราคาที่พักเป็นข้อมูลสมมติสำหรับสาธิต

## OOP ที่นำมาใช้
- Encapsulation: `Room` ซ่อนสถานะห้องด้วย `private isOccupied`
- Inheritance: `StandardRoom`, `DeluxeRoom`, `SuiteRoom` สืบทอดจาก `Room`
- Polymorphism: แต่ละประเภท override `calculateNightlyRate`
- Interface: `ICancellable` กำหนดสัญญาการยกเลิก
- Generics: `DataStore<T>`
- Custom Exception: `RoomUnavailableError`
