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
data/kedah-boundary.json    ขอบรัฐเคดาห์ + 12 อำเภอ (จาก malaysia.district-jakim.geojson)
lib/                        ไลบรารีแผนที่ (Leaflet 1.9.4 + MarkerCluster 1.5.3) เก็บในเว็บเอง ไม่พึ่ง CDN (ต้องอัปโหลดทั้งโฟลเดอร์ รวมโฟลเดอร์ images)
data/selangor-boundary.json ขอบรัฐสลังงอร์ + 9 อำเภอ (จาก malaysia.district-jakim.geojson)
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

- รูปกล้องโหลดตรงจากเซิร์ฟเวอร์ JPS (ลิงก์ http ถูกแปลงเป็น https อัตโนมัติ)
- ถ้ารูปไม่ขึ้นเมื่อเปิดจากโดเมนจริง ให้ตั้งค่า `IMG_PROXY` ใน `index.html`

## ใช้ร่วมกับ GitHub Pages

GitHub Pages รัน Pages Functions ไม่ได้ หน้าเว็บจึงเรียกตัวกลางบน Cloudflare Pages (`https://malay-cctv.pages.dev/api/...`) ข้ามโดเมนแทน
ตัวกลางอนุญาตเฉพาะโดเมนในตัวแปร `ALLOW` ของไฟล์ใน `functions/api/` (ตอนนี้: `https://72media.github.io`, `127.0.0.1:5500`, `localhost:5500`)
ถ้าเพิ่มโดเมนใหม่ ต้องเพิ่มใน `ALLOW` ทั้ง 3 ไฟล์ และถ้าเปลี่ยนชื่อโปรเจกต์ Cloudflare ให้แก้ `PROXY_ORIGIN` ใน `index.html`

## การโหลดสลังงอร์
หน้าเว็บดึงรายเขตทั้ง 9 พร้อมกัน ตัวกลางลองต้นทางซ้ำ 2 ครั้ง ถ้าเขตไหนยังไม่ได้ จะแสดงแถบเตือนและลองใหม่อัตโนมัติ (เขตที่ใช้ข้อมูลเก่าจากแคชจะถูกแจ้งไว้)

## แท็บ "ดูกล้องรวม"
ใต้แท็บสลังงอร์/เคดาห์ มีแท็บ "ดูกล้องรวม" แสดงกล้องทั้งสองรัฐบนแผนที่เดียว (ลิงก์ตรง `#all`) ขอบเขตเลือกเปิดได้ทั้งสองรัฐ · ปุ่มเว็บต้นทางและเช็คสภาพอากาศถูกลบออกแล้ว

## หน้าตา (UI)
ธีมน้ำ/ห้องควบคุม: หัวสีน้ำเงินเข้ม จุด "สด" กะพริบที่นาฬิกา, ตัวเลือกรัฐแบบแท็บ, การ์ดสถิติ (ทั้งหมด/ปกติ/ควรตรวจสอบ), ฟอนต์ IBM Plex Sans Thai
