# دليل النشر - منصة ذكاء المبيعات
## Deployment Guide - B2B Sales Intelligence Platform

---

## 📋 جدول المحتويات
### Table of Contents

1. [خيارات النشر](#خيارات-النشر)
2. [النشر على Vercel](#النشر-على-vercel)
3. [النشر على Netlify](#النشر-على-netlify)
4. [النشر على AWS](#النشر-على-aws)
5. [النشر على DigitalOcean](#النشر-على-digitalocean)
6. [النشر على خادم Linux](#النشر-على-خادم-linux)
7. [نصائح الأمان](#نصائح-الأمان)
8. [استكشاف الأخطاء](#استكشاف-الأخطاء)

---

## 🚀 خيارات النشر
### Deployment Options

| الخيار | الصعوبة | التكلفة | السرعة | الملاءمة |
|--------|--------|--------|--------|---------|
| **Vercel** | سهل جداً | مجاني+ | فوري | ⭐⭐⭐⭐⭐ |
| **Netlify** | سهل جداً | مجاني+ | فوري | ⭐⭐⭐⭐⭐ |
| **AWS** | متوسط | متغير | 5-10 دقائق | ⭐⭐⭐⭐ |
| **DigitalOcean** | متوسط | $5-20/شهر | 5-10 دقائق | ⭐⭐⭐⭐ |
| **خادم Linux** | متقدم | متغير | 10-30 دقيقة | ⭐⭐⭐ |

---

## 1️⃣ النشر على Vercel (الأسهل والأسرع)
### Deploy on Vercel - Easiest & Fastest

**المميزات:**
- ✅ نشر فوري من GitHub
- ✅ SSL مجاني
- ✅ CDN عالمي
- ✅ مجاني للمشاريع الصغيرة
- ✅ دعم React كامل

### الخطوات:

#### **الخطوة 1: إنشاء حساب Vercel**
1. اذهب إلى: https://vercel.com
2. اضغط "Sign Up"
3. اختر "Continue with GitHub"
4. وافق على الأذونات

#### **الخطوة 2: دفع المشروع إلى GitHub**
```bash
cd /home/ubuntu/sales_intel_executive

# إنشاء مستودع جديد
git init
git add .
git commit -m "Initial commit: Executive-Grade Sales Intelligence Platform"

# إضافة GitHub remote
git remote add origin https://github.com/YOUR_USERNAME/sales_intel_executive.git
git branch -M main
git push -u origin main
```

#### **الخطوة 3: ربط Vercel مع GitHub**
1. في لوحة تحكم Vercel، اضغط "New Project"
2. اختر مستودعك "sales_intel_executive"
3. اضغط "Import"

#### **الخطوة 4: إعدادات البناء**
```
Framework Preset: Vite
Build Command: npm run build
Output Directory: dist
```

#### **الخطوة 5: النشر**
اضغط "Deploy" وانتظر 2-3 دقائق

**رابطك المباشر:**
```
https://sales-intel-executive.vercel.app
```

---

## 2️⃣ النشر على Netlify
### Deploy on Netlify

**المميزات:**
- ✅ نشر سهل جداً
- ✅ معاينة فورية
- ✅ مجاني مع ميزات احترافية
- ✅ دعم النطاقات المخصصة

### الخطوات:

#### **الخطوة 1: إعداد المشروع**
```bash
cd /home/ubuntu/sales_intel_executive
npm run build
```

#### **الخطوة 2: نشر على Netlify**

**الطريقة 1: من GitHub (الأسهل)**
1. اذهب إلى: https://netlify.com
2. اضغط "New site from Git"
3. اختر GitHub
4. اختر المستودع "sales_intel_executive"
5. اضغط "Deploy"

**الطريقة 2: سحب وإفلات**
1. اذهب إلى: https://app.netlify.com/drop
2. اسحب مجلد `dist` هنا
3. انتظر الرفع

#### **الخطوة 3: إعدادات Netlify**
```
Build command: npm run build
Publish directory: dist
```

**رابطك المباشر:**
```
https://sales-intel-executive.netlify.app
```

---

## 3️⃣ النشر على AWS
### Deploy on AWS

**المميزات:**
- ✅ موثوق جداً
- ✅ قابل للتوسع
- ✅ خوادم متعددة
- ⚠️ أكثر تعقيداً

### الخطوات:

#### **الخطوة 1: إنشاء حساب AWS**
1. اذهب إلى: https://aws.amazon.com
2. اضغط "Create AWS Account"
3. أكمل التسجيل

#### **الخطوة 2: استخدام AWS Amplify (الأسهل)**
```bash
# تثبيت Amplify CLI
npm install -g @aws-amplify/cli

# تهيئة المشروع
amplify init

# إضافة الاستضافة
amplify add hosting

# النشر
amplify publish
```

#### **الخطوة 3: أو استخدام S3 + CloudFront**
```bash
# بناء المشروع
npm run build

# رفع إلى S3
aws s3 sync dist/ s3://your-bucket-name/

# تكوين CloudFront للـ CDN
# (من لوحة تحكم AWS)
```

**رابطك المباشر:**
```
https://your-domain.amplifyapp.com
```

---

## 4️⃣ النشر على DigitalOcean
### Deploy on DigitalOcean

**المميزات:**
- ✅ رخيص ($5-20/شهر)
- ✅ سهل الاستخدام
- ✅ دعم جيد
- ✅ خوادم موثوقة

### الخطوات:

#### **الخطوة 1: إنشاء حساب DigitalOcean**
1. اذهب إلى: https://digitalocean.com
2. اضغط "Sign Up"
3. أكمل التسجيل

#### **الخطوة 2: إنشاء App Platform**
1. اضغط "Create" → "Apps"
2. اختر GitHub
3. اختر مستودعك
4. اختر الفرع "main"

#### **الخطوة 3: إعدادات البناء**
```
Build Command: npm install && npm run build
Run Command: npm run preview
HTTP Port: 4173
```

#### **الخطوة 4: النشر**
اضغط "Create Resources" وانتظر 5-10 دقائق

**رابطك المباشر:**
```
https://sales-intel-executive-xxxxx.ondigitalocean.app
```

---

## 5️⃣ النشر على خادم Linux
### Deploy on Linux Server

**المميزات:**
- ✅ تحكم كامل
- ✅ رخيص جداً
- ⚠️ يتطلب معرفة تقنية

### الخطوات:

#### **الخطوة 1: الاتصال بالخادم**
```bash
ssh root@your_server_ip
```

#### **الخطوة 2: تثبيت Node.js**
```bash
curl -fsSL https://deb.nodesource.com/setup_18.x | sudo -E bash -
sudo apt-get install -y nodejs
```

#### **الخطوة 3: استنساخ المشروع**
```bash
cd /var/www
git clone https://github.com/YOUR_USERNAME/sales_intel_executive.git
cd sales_intel_executive
npm install
```

#### **الخطوة 4: بناء المشروع**
```bash
npm run build
```

#### **الخطوة 5: تثبيت Nginx**
```bash
sudo apt-get install -y nginx
```

#### **الخطوة 6: إعدادات Nginx**
```bash
sudo nano /etc/nginx/sites-available/default
```

أضف:
```nginx
server {
    listen 80;
    server_name your_domain.com;

    location / {
        root /var/www/sales_intel_executive/dist;
        try_files $uri $uri/ /index.html;
    }
}
```

#### **الخطوة 7: إعادة تشغيل Nginx**
```bash
sudo systemctl restart nginx
```

#### **الخطوة 8: تثبيت SSL (اختياري لكن مهم)**
```bash
sudo apt-get install -y certbot python3-certbot-nginx
sudo certbot --nginx -d your_domain.com
```

**رابطك المباشر:**
```
https://your_domain.com
```

---

## 🔐 نصائح الأمان
### Security Tips

### 1. **استخدم HTTPS دائماً**
```bash
# تفعيل SSL على Vercel/Netlify تلقائياً
# على خادم Linux:
sudo certbot --nginx -d your_domain.com
```

### 2. **أضف متغيرات البيئة**
```bash
# إنشاء ملف .env.production
VITE_API_URL=https://api.your_domain.com
VITE_APP_NAME=Sales Intelligence Platform
```

### 3. **حماية البيانات الحساسة**
```javascript
// لا تضع مفاتيح API في الكود
// استخدم متغيرات البيئة بدلاً من ذلك
const apiKey = import.meta.env.VITE_API_KEY
```

### 4. **تفعيل CORS**
```javascript
// إذا كان لديك backend
app.use(cors({
  origin: 'https://your_domain.com',
  credentials: true
}))
```

### 5. **نسخ احتياطية منتظمة**
```bash
# نسخ احتياطية يومية
0 2 * * * tar -czf /backups/sales-intel-$(date +\%Y\%m\%d).tar.gz /var/www/sales_intel_executive
```

---

## 🌐 ربط نطاق مخصص
### Connect Custom Domain

### على Vercel:
1. اذهب إلى Project Settings
2. اختر "Domains"
3. أضف نطاقك
4. حدّث DNS records

### على Netlify:
1. اذهب إلى Domain Settings
2. اختر "Add Custom Domain"
3. اتبع التعليمات

### على خادم Linux:
```bash
# تحديث DNS records عند مسجل النطاق
# أضف A record يشير إلى IP الخادم
A    @    your_server_ip
```

---

## 📊 مراقبة الأداء
### Performance Monitoring

### على Vercel:
- لوحة تحكم مدمجة
- تقارير الأداء
- تنبيهات الأخطاء

### على Netlify:
- Analytics مدمجة
- تقارير الزيارات
- تنبيهات الأداء

### على خادم Linux:
```bash
# تثبيت PM2 لإدارة العمليات
npm install -g pm2

# تشغيل التطبيق
pm2 start "npm run preview" --name "sales-intel"

# عرض السجلات
pm2 logs sales-intel
```

---

## 🔧 استكشاف الأخطاء
### Troubleshooting

### المشكلة: "Build failed"
**الحل:**
```bash
# تنظيف والبناء من جديد
rm -rf node_modules dist
npm install
npm run build
```

### المشكلة: "Port already in use"
**الحل:**
```bash
# البحث عن العملية
lsof -i :4173

# إيقاف العملية
kill -9 <PID>
```

### المشكلة: "CORS error"
**الحل:**
```javascript
// أضف CORS headers في backend
app.use(cors({
  origin: '*',
  methods: ['GET', 'POST', 'PUT', 'DELETE']
}))
```

### المشكلة: "Files not loading"
**الحل:**
```bash
# تحقق من مسار الملفات
npm run build
# تأكد من أن dist/ موجود
ls -la dist/
```

---

## 📈 خطوات ما بعد النشر
### Post-Deployment Steps

### 1. **اختبر المنصة**
- [ ] تحقق من جميع الصفحات
- [ ] اختبر CRUD operations
- [ ] اختبر البحث والتصفية
- [ ] اختبر على الهاتف الذكي

### 2. **راقب الأداء**
- [ ] تحقق من سرعة التحميل
- [ ] راقب استخدام الموارد
- [ ] تحقق من الأخطاء

### 3. **أضف Analytics**
```javascript
// أضف Google Analytics
<script async src="https://www.googletagmanager.com/gtag/js?id=GA_ID"></script>
<script>
  window.dataLayer = window.dataLayer || [];
  function gtag(){dataLayer.push(arguments);}
  gtag('js', new Date());
  gtag('config', 'GA_ID');
</script>
```

### 4. **أعد التوجيهات**
```bash
# إذا كان لديك موقع قديم
# أضف redirects من القديم إلى الجديد
```

---

## 🎯 الخلاصة
### Summary

| الخيار | الأمر |
|--------|------|
| **Vercel** | `git push origin main` |
| **Netlify** | اسحب وأفلت `dist/` |
| **AWS** | `amplify publish` |
| **DigitalOcean** | اربط مع GitHub |
| **Linux** | `npm run build && nginx` |

---

## 📞 الدعم والمساعدة
### Support

**للمساعدة:**
- Vercel Docs: https://vercel.com/docs
- Netlify Docs: https://docs.netlify.com
- AWS Docs: https://docs.aws.amazon.com
- DigitalOcean Docs: https://docs.digitalocean.com

---

**اختر الخيار الأنسب لك وابدأ النشر الآن! 🚀**

**Choose the best option for you and start deploying now! 🚀**
