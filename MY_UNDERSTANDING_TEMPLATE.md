# My Understanding

## Submission Links

**Loom Video (must be set to public — anyone with the link):**
[paste your Loom video URL here]
https://www.loom.com/share/5e4f6ef502cd40898d20997be97d86c2

---

## Questions

Answer each question in your own words. There are no trick questions.

The goal is not a perfect answer — it is an honest one. Write as if you are explaining to a friend who has never used Express. Completing this will prepare you for your video walkthrough.

Do not copy from documentation, your code comments, or AI output. If you are unsure about something, write what you do understand and note where the gap is.

---

**1. What does each HTTP method in your API mean — GET, POST, PUT or PATCH, and DELETE? Why do we use different methods instead of just using POST for everything?**

_Your answer:_
แต่ละ HTTP Method ทำหน้าที่และมีความหมายที่แตกต่างกันตามมาตรฐานสากลค่ะ
GET: ใช้สำหรับขอเรียกดูข้อมูลจาก Server โดยจะไม่มีการเปลี่ยนแปลงข้อมูลใดๆ หลังบ้าน
POST: ใช้สำหรับส่งข้อมูลชิ้นใหม่ไป Server ทำการบันทึกหรือสร้างขึ้นมา
PUT / PATCH: ใช้สำหรับสั่งอัปเดตหรือแก้ไขข้อมูลเดิมที่มีอยู่แล้วบน Server
DELETE: ใช้สำหรับส่งคำสั่งไปลบข้อมูลชิ้นนั้นออกจากระบบ
เหตุผลที่เราไม่ใช้ POST กับทุกอย่าง : เพราะการแยก HTTP Method ชัดเจนช่วยสร้างความเป็นระเบียบและเป็นระบบ มันทำให้โค้ดหลังบ้านของเราและผู้ร่วมงาน เช่น ทีม Frontend หรือทีม QA เข้าใจตรงกันทันทีว่า URL นี้ทำหน้าที่อะไรโดยดูจาก Method

---

**2. What is `express.json()` and what would happen if you left it out?**

_Your answer:_
เป็น Built-in Middleware ประจำตัวของ Express.js ค่ะ หน้าที่ของมันคือทำตัวเป็น แปลภาษากลาง คอยแกะข้อความยาวๆ ในรูปแบบ JSON String ที่ถูกแนบมากับ Request Body จากหน้าบ้าน แปลงมันให้กลายเป็น JavaScript Object เพื่อให้โค้ดหลังบ้านของเราสามารถดึงไปใช้งานต่อได้ง่ายๆ ผ่าน req.body ค่ะ
หากเราลืมใส่หรือเอาฟังก์ชันนี้ออก: ตอนที่หน้าบ้านส่งข้อมูลแบบ POST หรือ PUT มาให้ ตัวเซิร์ฟเวอร์ Express จะอ่านข้อมูลก้อนนั้นไม่ไม่ออก ทำให้ค่าของตัวแปร req.body กลายเป็น undefined

---

**3. What is the difference between `req.body`, `req.params`, and `req.query`? Give a real example from your API for each one.**

_Your answer:_
ทั้ง 3 ตัวนี้คือช่องทางที่หลังบ้านใช้รับข้อมูลจากหน้าบ้าน แต่การใช้งานต่างกัน

req.body: คือข้อมูลที่เป็นก้อนขนาดใหญ่ที่ส่งซ่อนมากับคำขอค่ะ

ตัวอย่าง API: ใช้ใน POST /products สำหรับแกะค่าวัตถุสินค้าชิ้นใหม่ เช่น ดึงค่า { "name": "Donut Oreo", "price": 15 } ออกมาบันทึกค่ะ

req.params: คือข้อมูลตัวแปรที่ฝังมาเป็นส่วนหนึ่งของเส้นทาง URL Path ตรงๆ ค่ะ มักใช้เจาะจงข้อมูลชิ้นใดชิ้นหนึ่ง

ตัวอย่าง API: ใช้ใน GET /products/:id หรือ DELETE /products/:id เพื่อดึงรหัส ID ออกมาเทียบค่า เช่น ดึงเลขไอดีจาก URL /products/12345

req.query: คือพารามิเตอร์เสริมที่อยู่ท้ายสุดของ URL หลังเครื่องหมายคำถาม ? ค่ะ มักใช้ในการคัดกรอง ค้นหา หรือจัดลำดับข้อมูล

ตัวอย่างใน API: เช่น หากต้องการค้นหาสินค้าตามหมวดหมู่ เราจะส่ง URL มาเป็น /name=matcha หลังบ้านจะดึงคำว่า matcha ออกมาใช้งานผ่าน req.query.name ค่ะ

---

**4. What are HTTP status codes? List every status code you used in your API and explain why you chose it for that situation.**

_Your answer:_
HTTP Status Codes คือ รหัสสถานะมาตรฐานสากล ที่ Server หลังบ้านส่งตอบกลับไปหาหน้าบ้าน เพื่อบอกให้ Browser รู้ว่าคำขอที่ส่งมานั้นทำงานสำเร็จ หรือว่า ติดขัดเกิดข้อผิดพลาดตรงไหนค่ะ

ใน API ของเอมมีการเลือกใช้งานตามสถานการณ์ดังนี้ค่ะ:

200 OK: ใช้สำหรับคำขอทั่วไปที่ประมวลผลสำเร็จเรียบร้อยดี (เอมใช้ตอบกลับในรูท GET /products, PUT, และ DELETE ค่ะ)

201 Created: ใช้เมื่อคำขอ POST ทำการสร้างข้อมูลสินค้าชิ้นใหม่เข้าสู่ระบบได้สำเร็จอย่างสมบูรณ์

400 Bad Request: ใช้ดักจับเมื่อหน้าบ้านส่งข้อมูลมาไม่ครบถ้วนหรือไม่ถูกต้องตามสเปก เช่น ลืมใส่ชื่อสินค้าหรือลืมใส่ราคา

404 Not Found: ใช้ตอบกลับเมื่อหน้าบ้านระบุรหัสสินค้า ID เพื่อขอเรียกดู, แก้ไข หรือลบ แต่ระบบค้นหาใน Array แล้วไม่พบสินค้าชิ้นนั้นค่ะ

500 Internal Server Error: ใช้ในด่านตรวจ Error Middleware ตัวสุดท้าย เพื่อดักจับกรณีที่ระบบเกิดปัญหาบั๊กภายในที่ไม่คาดคิดค่ะ

**5. What is middleware? Describe what it does in your own words and give one example from your code.**

_Your answer:_
ในความคิดของเอม Middleware คือ "ด่านตรวจคั่นกลาง" หรือพนักงานต้อนรับที่คอยยืนเช็คคัดกรองข้อมูลก่อนที่ Request ของหน้าบ้านจะวิ่งไปถึงฟังก์ชันเป้าหมายหลัก ค่ะ มันสามารถสั่งหยุดคำขอถ้าระบบไม่ถูกต้อง หรือจะช่วยแปลงข้อมูลให้พร้อมใช้งานก่อนส่งต่อไปยังด่านถัดไปด้วยคำสั่ง next() ค่ะ

ตัวอย่างในโค้ดของเอม: เอมเขียนฟังก์ชัน Request Logger Middleware ไว้ที่ส่วนบนสุดของระบบ เพื่อคอยพิมพ์บันทึกสถิติ (Log) ลงบนหน้าจอ Terminal ทุกครั้งที่มีคนยิงเข้ามา ว่ายิงมาด้วย Method อะไร และ URL ไหน เพื่อเอาไว้ใช้ตรวจสอบประวัติกหารทำงานของเซิร์ฟเวอร์ค่ะ

**6. Why does the order of middleware matter in Express? What could go wrong if it were in the wrong order?**

_Your answer:_
หากเอมเอาคำสั่ง app.use(express.json()) ไปวางไว้ด้านล่างรูท POST /products ผลลัพธ์คือตัวรูท POST จะทำงานก่อนด่านแกะกล่องข้อมูล ส่งผลให้เก็บค่าสินค้าไม่ได้และขึ้น undefined ค่ะ
หรือหากเราวางรูทที่มีพารามิเตอร์ยืดหยุ่นอย่าง /:id ไว้ด้านบนสุดของไฟล์ มันจะทำตัวเป็นหลุมดำ คอยดักกลืนทุก Request ที่ยิงเข้ามา ทำให้รูทที่เป็นข้อความเฉพาะตัว (Static Routes) ด้านล่างไม่ถูกเปิดใช้งานเลยค่ะ

---

**7. Walk through what happens on the server, step by step, when a POST request is sent to `/products`.**

_Your answer:_
เมื่อหน้าบ้านส่งคำขอ POST พร้อมข้อมูลสินค้าใหม่มาที่ /products หลังบ้านจะทำงานตามลำดับ Step ดังนี้ค่ะ:

คำขอวิ่งเข้ามาเจอเซิร์ฟเวอร์ และจะวิ่งผ่านด่านตรวจ Logger Middleware เพื่อบันทึกประวัติคำขอก่อน

วิ่งผ่านด่าน express.json() เพื่อแปลงข้อมูลดิบที่เป็นข้อความ JSON String ในกล่อง Request ให้แตกออกมากลายเป็น JavaScript Object เก็บไว้ใน req.body

ระบบวิ่งเข้ามาถึง Function เป้าหมายหลักของรูท POST /products

โค้ดหลังบ้านตรวจสอบ (Validation) ว่าข้อมูลชื่อและราคามีอยู่จริงไหม ถ้าไม่ครบ จะส่งสถานะ 400 Bad Request ตีกลับไปทันทีค่ะ

หากข้อมูลผ่านการตรวจสอบ ระบบจะทำการ สร้างรหัส ID ขึ้นมาใหม่ (เช่นใช้ String(Date.now())) แล้วสั่งคำสั่ง .push() เพื่อนำสินค้าใหม่นี้เพิ่มต่อท้ายเข้าสู่ Array หลัก

สเต็ปสุดท้าย เซิร์ฟเวอร์จะทำการตอบกลับไปยังหน้าบ้านด้วยรูปแบบ JSON พร้อมให้รหัสสถานะ 201 Created เพื่อแจ้งข่าวดีว่าลงทะเบียนสินค้าสำเร็จแล้วค่ะ

**8. What is CRUD? Map each operation to the HTTP method and route you used in your API.**

_Your answer:_
CRUD คืออักษรย่อของ 4 Function พื้นฐานในการจัดการระบบฐานข้อมูลและข้อมูลทุกประเภทบนซอฟต์แวร์ค่ะ เอมมาจับคู่แผนผังร่วมกับเส้นทางเดินของ API ดังนี้ค่ะ:

C - Create (การสร้างเพิ่ม): ตรงกับ POST เส้นทาง /products

R - Read (การอ่านเรียกดู): ตรงกับ GET เส้นทาง /products (ดูทั้งหมด) และ /products/:id (ดูเฉพาะชิ้น)

U - Update (การแก้ไขปรับปรุง): ตรงกับ PUT เส้นทาง /products/:id

D - Delete (การลบทิ้ง): ตรงกับ DELETE เส้นทาง /products/:id

**9. How does your API respond when something goes wrong — for example, when a product with a given ID does not exist?**

_Your answer:_
เมื่อมีเหตุการณ์ทำงานผิดพลาดเกิดขึ้น (เช่น หน้าบ้านส่งรหัสไอดีที่ไม่มีอยู่จริงมาในรูทแก้ไขหรือลบ) โค้ดหลังบ้านของเอมจะมีระบบป้องกันการพัง โดยใช้คำสั่งกลั่นกรองค้นหาข้อมูลก่อนค่ะ

ถ้าค้นหารหัสสินค้าใน Array แล้วพบค่าเป็น undefined หรือหาไม่เจอ เอมจะใช้คำสั่งตัดจบการทำงานทันที (Return) พร้อมสั่งให้ส่ง HTTP Status Code 404 Not Found ตอบกลับไปหาหน้าบ้าน พร้อมแนบข้อความในรูปแบบ JSON Object ไปเลยค่ะ ว่า { "error": "Product not found" } ค่ะ วิธีนี้จะช่วยป้องกันไม่ให้โค้ดส่วนถัดไปรันต่อจนระบบล่ม (Crash) และช่วยให้ฝั่งหน้าบ้านนำข้อความเตือนนี้ไปบอกต่อให้ User ทราบได้อย่างถูกต้องค่ะ

**10. What was the hardest part of building this API and what did you do to get past it?**

_Your answer:_
ส่วนที่ยากและท้าทายที่สุดสำหรับเอมในการทำโปรเจกต์นี้ คือเรื่อง "ความตระหนักรู้เกี่ยวกับลำดับการจัดวางโค้ด (Route and Middleware Ordering)" และการจัดการเรื่อง "ความไม่ตรงกันของประเภทข้อมูล (Data Type Mismatch)" ค่ะ

ตอนแรกหนูเคยเจอปัญหาที่เขียนโค้ด Function ค้นหาเสร็จแล้ว พอลองยิงทดสอบระบบดู ระบบกลับเด้งขึ้น 404 แจ้งว่าไม่พบข้อมูลตลอดเวลา เอมผ่านมันมาได้โดยการตั้งสติ ใช้เครื่องมือ Console log ค่อยๆ พิมพ์ตรวจสอบค่าของตัวแปรในแต่ละชั้น จนพบว่าไอดีที่รับมาจาก req.params.id มีสถานะเป็นตัวหนังสือ (String) แต่ไอดีที่ใช้เทียบในข้อมูลจำลองเป็นตัวเลข (Number) ทำให้มันเทียบค่าไม่ผ่าน เอมจึงแก้ไขด้วยการปรับประเภทตัวแปรให้ตรงกัน และจัดระเบียบรูทตัวแปร Dynamic ย้ายไปอยู่ล่างสุดตามหลักการทำงานที่ถูกต้อง ประสบการณ์นี้ทำให้หนูเข้าใจระบบและโครงสร้างหลังบ้านของ Express.js ลึกซึ้งขึ้นมากค่ะ
