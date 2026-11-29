# Minimal Profile & Portfolio

เว็บโปรไฟล์และแฟ้มสะสมผลงานแบบเรียบง่าย สร้างด้วย HTML, CSS และ JavaScript ล้วน พร้อมใช้งานบน **GitHub Pages**

## วิธีแก้ไขข้อมูลเป็นของคุณเอง

1. เปิดไฟล์ `index.html` แล้วแก้ไขข้อความในจุดที่ต้องการ:
   - ชื่อ, บทบาท, และคำแนะนำตัวในส่วน `<section class="hero">`
   - รายการผลงานในการ์ด `<article class="work-card">` (แก้ `data-title`, `data-category`, `data-description`, `data-tags`, `data-link`)
   - ทักษะในส่วน `<ul class="skills-list">`
   - อีเมลและลิงก์โซเชียลในส่วน `<section id="contact">`
2. นำรูปโปรไฟล์และภาพผลงานของคุณไปวางในโฟลเดอร์ `assets/` แล้วเปลี่ยนชื่อไฟล์ใน `index.html` ให้ตรงกัน

## วิธีนำไปโฮสต์บน GitHub Pages (ฟรี)

1. สร้าง Repository ใหม่บน GitHub (เช่น `profile` หรือ `username.github.io`)
2. อัปโหลดไฟล์ทั้งหมดในโฟลเดอร์นี้ขึ้นไปที่ Branch `main`
3. เข้าไปที่ **Settings** ของ Repository > เมนูด้านซ้ายเลือก **Pages**
4. ในหัวข้อ **Build and deployment**:
   - **Source**: เลือก `Deploy from a branch`
   - **Branch**: เลือก `main` และโฟลเดอร์ `/ (root)` แล้วกด **Save**
5. รอประมาณ 1–2 นาที เว็บไซต์ของคุณจะออนไลน์ที่ URL ที่ GitHub แสดงให้ด้านบน
