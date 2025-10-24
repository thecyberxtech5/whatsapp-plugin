const express = require('express');
const app = express();
const PORT = process.env.PORT || 8081;

// استقبال JSON
app.use(express.json());

// نقطة فحص جاهزية التطبيق
app.get('/', (req, res) => {
  res.send('🚀 WhatsApp Plugin App is running successfully!');
});

// صفحة الإعدادات التجريبية
app.get('/settings', (req, res) => {
  res.send(`
    <h2>إعدادات إضافة واتساب</h2>
    <form>
      <label>رقم الواتساب:</label>
      <input type="text" placeholder="+966..." />
      <button>حفظ</button>
    </form>
  `);
});

// تشغيل السيرفر
app.listen(PORT, () => {
  console.log(`✅ Server is running at http://localhost:${PORT}`);
});
