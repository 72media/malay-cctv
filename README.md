# Selangor-CCTV (มีแท็บสลับรัฐ: สลังงอร์ / เคดาห์ · ลิงก์ตรงเคดาห์ใช้ท้าย #kedah)

แผนที่กล้อง CCTV ภาพนิ่งสถานการณ์น้ำ รัฐสลังงอร์ (มาเลเซีย)
ข้อมูลจาก InfoBanjir JPS Selangor (https://infobanjirjps.selangor.gov.my)

## โครงสร้าง

```
index.html                  หน้าเว็บทั้งหมด (HTML + CSS + JS)
functions/api/jps/[id].js   Cloudflare Pages Function ตัวกลางดึงข้อมูลรายเขต (แก้ CORS)
functions/api/kedah.js         ตัวกลางดึงรายชื่อกล้องเคดาห์สด (แก้ CORS)
functions/api/jps/all.js    ดึงทั้ง 9 เขตในคำขอเดียว
data/kedah-cameras.json    ไฟล์สำรองรายชื่อกล้องเคดาห์ (ใช้เมื่อดึงสดไม่ได้)
data/kedah-boundary.json    ขอบรัฐเคดาห์ + 36 เขต DUN (จาก Kedah_DUN_2015 ของ TindakMalaysia/Kedah-Maps)
data/selangor-boundary.json ขอบเขตรัฐ + 9 อำเภอ (จาก sempadan_daerah_2021 ของ JPS Selangor)
```

## ขึ้นเว็บด้วย GitHub + Cloudflare Pages

1. สร้างรีโปบน GitHub แล้วอัปโหลดไฟล์ทั้งสองข้างต้น (รักษาโฟลเดอร์ `functions/` ไว้)
2. เข้า Cloudflare Dashboard → Workers & Pages → Create → Pages → Connect to Git
3. เลือกรีโปนี้ แล้วตั้งค่า
   - Framework preset: None
   - Build command: เว้นว่าง
   - Build output directory: `/` (ราก)
4. กด Save and Deploy ได้ลิงก์รูปแบบ `https://ชื่อโปรเจกต์.pages.dev`

ทุกครั้งที่ push เข้า GitHub Cloudflare จะ deploy ใหม่ให้อัตโนมัติ

## ทดสอบ

- เปิด `https://ชื่อโปรเจกต์.pages.dev/api/jps/1` ต้องเห็น JSON รายการกล้อง
- รันในเครื่องด้วย Live Server จะยังไม่มี `/api/jps/` เว็บจะเรียก API ต้นทางตรง
  (ต้องเปิดส่วนขยาย Allow CORS) ถ้าต้องการลองฟังก์ชันในเครื่อง ใช้ `npx wrangler pages dev .`

## หมายเหตุ

- รูปกล้องโหลดตรงจากเซิร์ฟเวอร์ JPS (ลิงก์ http 
