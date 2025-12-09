# 🚀 Node.js + Express.js Backend Bootcamp

> **20 ta amaliy mashq orqali backend dasturlashni 0 dan o'rganing!**

Backend dasturlashni o'rganish uchun ketma-ket tuzilgan, real loyiha asosida qurilgan 20 ta mashq to'plami. Har bir mashq yangi konsepsiyani o'rgatadi va oldingi bilimlaringizga asoslanadi.

[![Node.js](https://img.shields.io/badge/Node.js-v18+-green.svg)](https://nodejs.org/)
[![Express](https://img.shields.io/badge/Express-v4.18+-blue.svg)](https://expressjs.com/)
[![License](https://img.shields.io/badge/License-MIT-yellow.svg)](LICENSE)
[![PRs Welcome](https://img.shields.io/badge/PRs-welcome-brightgreen.svg)](CONTRIBUTING.md)

---

## 📖 Mundarija

- [Loyiha Haqida](#-loyiha-haqida)
- [Mashqlar Ro'yxati](#-mashqlar-royxati)
- [Nimalarni O'rganasiz](#-nimalarni-organasiz)
- [Talablar](#-talablar)
- [O'rnatish](#-ornatish)
- [Qanday Boshlash](#-qanday-boshlash)
- [Loyiha Strukturasi](#-loyiha-strukturasi)
- [O'z Javobingizni Qo'shish](#-oz-javobingizni-qoshish)
- [Yordam](#-yordam)
- [Talabalar Natijalari](#-talabalar-natijalari)
- [FAQ](#-faq)
- [Resurslar](#-resurslar)
- [Hissa Qo'shish](#-hissa-qoshish)
- [Litsenziya](#-litsenziya)

---

## 🎯 Loyiha Haqida

Bu loyiha **online do'kon** website uchun backend tizimini qadamma-qadam qurish orqali Node.js va Express.js ni o'rganish uchun mo'ljallangan. Har bir mashqda yangi funksiya qo'shib borasiz va oxirida to'liq ishlaydigan backend tizimga ega bo'lasiz.

### Loyihaning O'ziga Xos Jihatlari:

- ✅ **Amaliy yondashuv** - Har bir mashq real loyiha qismi
- ✅ **Ketma-ket tuzilgan** - Oddiydan murakkabga
- ✅ **O'zbek tilida** - Barcha tushuntirishlar o'zbek tilida
- ✅ **Jamoaviy o'rganish** - Boshqa talabalar bilan bilim almashish
- ✅ **Code review** - Professional feedback olish
- ✅ **Portfolio** - GitHub da o'z ishlaringizni ko'rsatish

---

## 📚 Mashqlar Ro'yxati

| #   | Mavzu                                                 | Qiyinlik     | Status | O'rganish                        |
| --- | ----------------------------------------------------- | ------------ | ------ | -------------------------------- |
| 01  | [GET API - Mahsulotlar ro'yxati](./01-get-api/)       | ⭐ Oson      | ✅     | API, Express asoslari, JSON      |
| 02  | [POST API - Yangi mahsulot qo'shish](./02-post-api/)  | ⭐ Oson      | ✅     | POST so'rovi, Body parser        |
| 03  | [PUT API - Mahsulotni tahrirlash](./03-put-api/)      | ⭐⭐ O'rta   | ✅     | PUT so'rovi, URL parametrlar     |
| 04  | [DELETE API - Mahsulotni o'chirish](./04-delete-api/) | ⭐ Oson      | ✅     | DELETE so'rovi, Array filter     |
| 05  | [Query Parameters - Qidirish](./05-query-params/)     | ⭐⭐ O'rta   | ✅     | Query params, String metodlar    |
| 06  | [Middleware - Request logging](./06-middleware/)      | ⭐⭐ O'rta   | ✅     | Middleware, next()               |
| 07  | [Error Handling - Xatoliklar](./07-error-handling/)   | ⭐⭐ O'rta   | ✅     | Error handling, Status kodlar    |
| 08  | [Static Files - Fayllar](./08-static-files/)          | ⭐ Oson      | ✅     | Static middleware, Public folder |
| 09  | [Validation - Tekshirish](./09-validation/)           | ⭐⭐ O'rta   | ✅     | Input validation, Xatoliklar     |
| 10  | [Pagination - Sahifalash](./10-pagination/)           | ⭐⭐ O'rta   | ✅     | Pagination, Slice metodlar       |
| 11  | [Sorting - Saralash](./11-sorting/)                   | ⭐⭐ O'rta   | ✅     | Array sort, Query params         |
| 12  | [Filtering - Filterlash](./12-filtering/)             | ⭐⭐ O'rta   | ✅     | Multiple filters, Logic          |
| 13  | [Authentication - Login](./13-authentication/)        | ⭐⭐⭐ Qiyin | ✅     | Authentication asoslari          |
| 14  | [Registration - Ro'yxat](./14-registration/)          | ⭐⭐ O'rta   | ✅     | User creation, Validation        |
| 15  | [Comments - Izohlar](./15-comments/)                  | ⭐⭐ O'rta   | ✅     | Nested data, Relations           |
| 16  | [Rating - Baho berish](./16-rating/)                  | ⭐⭐ O'rta   | ✅     | Calculations, Average            |
| 17  | [Cart - Savatcha](./17-cart/)                         | ⭐⭐⭐ Qiyin | ✅     | Complex state, CRUD              |
| 18  | [Orders - Buyurtmalar](./18-orders/)                  | ⭐⭐⭐ Qiyin | ✅     | Order management, Status         |
| 19  | [Categories - Kategoriyalar](./19-categories/)        | ⭐⭐ O'rta   | ✅     | Relations, Foreign keys          |
| 20  | [Statistics - Statistika](./20-statistics/)           | ⭐⭐⭐ Qiyin | ✅     | Data analysis, Calculations      |

### Legend:

- ⭐ **Oson** - Yangi boshlovchilar uchun
- ⭐⭐ **O'rta** - Asosiy bilim kerak
- ⭐⭐⭐ **Qiyin** - Chuqur tushunish kerak

---

## 💡 Nimalarni O'rganasiz?

### 1-10 Mashqlar: Backend Asoslari

- ✅ Express server yaratish
- ✅ CRUD operatsiyalari (Create, Read, Update, Delete)
- ✅ REST API konsepsiyalari
- ✅ HTTP metodlari (GET, POST, PUT, DELETE)
- ✅ JSON bilan ishlash
- ✅ Middleware yaratish
- ✅ Error handling
- ✅ Ma'lumotlarni validatsiya qilish

### 11-15 Mashqlar: Ma'lumotlar Bilan Ishlash

- ✅ Sahifalash (Pagination)
- ✅ Saralash (Sorting)
- ✅ Filterlash (Filtering)
- ✅ Qidiruv (Search)
- ✅ Authentication asoslari
- ✅ User management
- ✅ Nested data structures

### 16-20 Mashqlar: Murakkab Funksiyalar

- ✅ Rating tizimi
- ✅ Shopping cart
- ✅ Order management
- ✅ Kategoriyalar
- ✅ Statistika va analytics
- ✅ Real-world business logic

### Qo'shimcha Ko'nikmalar:

- ✅ Git va GitHub
- ✅ Code versioning
- ✅ Pull Request yaratish
- ✅ Code review jarayoni
- ✅ Professional kod yozish
- ✅ Documentation

---

## 💻 Talablar

### Majburiy:

- **Node.js** (v18.0.0 yoki yuqori) - [Yuklab olish](https://nodejs.org/)
- **npm** (Node.js bilan birga keladi)
- **Git** - [Yuklab olish](https://git-scm.com/)
- **Code Editor** (VS Code tavsiya etiladi) - [Yuklab olish](https://code.visualstudio.com/)
- **GitHub akkaunti** - [Ro'yxatdan o'tish](https://github.com/join)

### Ixtiyoriy (lekin foydali):

- **Postman** yoki **Insomnia** (API test qilish uchun)
- **Git Bash** (Windows uchun)
- **VS Code Extensions:**
  - REST Client
  - ESLint
  - Prettier
  - GitLens

### Bilim Talablari:

- ✅ JavaScript asoslari
- ✅ HTML/CSS asoslari
- ✅ Terminal/Command line asoslari
- ✅ Git asoslari (o'rganish mumkin)

---

## 🔧 O'rnatish

### 1. Node.js ni o'rnatish

**Windows:**

1. [nodejs.org](https://nodejs.org/) ga kiring
2. LTS versiyasini yuklab oling
3. O'rnatuvchini ishga tushiring
4. Tekshirish: `node --version` va `npm --version`

**macOS:**

```bash
# Homebrew orqali
brew install node

# Yoki nodejs.org dan yuklab oling
```

**Linux (Ubuntu/Debian):**

```bash
curl -fsSL https://deb.nodesource.com/setup_18.x | sudo -E bash -
sudo apt-get install -y nodejs
```

### 2. Git ni o'rnatish

**Windows:**

- [git-scm.com](https://git-scm.com/) dan yuklab oling

**macOS:**

```bash
brew install git
```

**Linux:**

```bash
sudo apt-get install git
```

### 3. Git ni sozlash

```bash
git config --global user.name "Sizning Ismingiz"
git config --global user.email "sizning@email.com"
```

---

## 🚀 Qanday Boshlash?

### Variant 1: Repository ni Clone Qilish (Ko'rib o'rganish uchun)

```bash
# 1. Repository ni clone qiling
git clone https://github.com/USTOZ_USERNAME/nodejs-express-exercises.git

# 2. Papkaga kiring
cd nodejs-express-exercises

# 3. Dependencies ni o'rnating
npm install

# 4. Birinchi mashqqa o'ting
cd 01-get-api

# 5. Dependencies ni o'rnating (har mashq uchun)
npm install

# 6. Serverni ishga tushiring
node server.js

# 7. Browserda ochish
# http://localhost:3000
```

### Variant 2: Fork Qilish (O'z javoblaringizni qo'shish uchun)

```bash
# 1. GitHub da repository ni Fork qiling
# (yuqori o'ng burchakdagi "Fork" tugmasini bosing)

# 2. O'z fork qilingan repository ni clone qiling
git clone https://github.com/SIZNING_USERNAME/nodejs-express-exercises.git

# 3. Papkaga kiring
cd nodejs-express-exercises

# 4. Upstream ni qo'shing (asl repository)
git remote add upstream https://github.com/USTOZ_USERNAME/nodejs-express-exercises.git

# 5. Birinchi mashqdan boshlang
cd 01-get-api
npm install
```

---

## 📁 Loyiha Strukturasi

```
nodejs-express-exercises/
│
├── 📁 00-frontend-template/           # Barcha mashqlar uchun umumiy frontend
│   ├── index.html                     # Asosiy HTML shablon
│   ├── styles.css                     # CSS stillari
│   └── script.js                      # JavaScript funksiyalar
│
├── 📁 01-get-api/                     # Mashq 1
│   ├── README.md                      # Mashq haqida ma'lumot
│   ├── server.js                      # Namuna kod
│   ├── package.json                   # Dependencies
│   └── 📁 students/                   # Talabalar javoblari
│       ├── .gitkeep                   # Bo'sh papka marker
│       ├── README.md                  # Talabalar ro'yxati
│       └── 📁 ism-familiya/           # Har bir talaba papkasi
│           ├── server.js              # Talaba kodi
│           ├── package.json           # Dependencies
│           └── README.md              # Ishlatish yo'riqnomasi
│
├── 📁 02-post-api/                    # Mashq 2
│   ├── README.md
│   ├── server.js
│   └── 📁 students/
│
├── ... (03 dan 20 gacha xuddi shunday)
│
├── 📁 resources/                      # Qo'shimcha resurslar
│   ├── 📁 cheatsheets/                # Cheat sheet lar
│   ├── 📁 videos/                     # Video darslar havolalari
│   └── 📁 tools/                      # Foydali vositalar
│
├── 📄 README.md                       # Bu fayl
├── 📄 CONTRIBUTING.md                 # Qanday hissa qo'shish
├── 📄 FAQ.md                          # Tez-tez so'raladigan savollar
├── 📄 LEADERBOARD.md                  # Talabalar reytingi
├── 📄 package.json                    # Asosiy dependencies
├── 📄 .gitignore                      # Git ignore qoidalari
└── 📄 LICENSE                         # MIT License
```

---

## 📝 O'z Javobingizni Qo'shish

### Bosqichma-bosqich qo'llanma:

#### 1-Qadam: Repository ni Fork Qilish

```
1. Bu repository sahifasiga kiring
2. Yuqori o'ng burchakdagi "Fork" tugmasini bosing
3. O'z akkauntingizga fork yaratiladi
```

#### 2-Qadam: Fork ni Clone Qilish

```bash
git clone https://github.com/SIZNING_USERNAME/nodejs-express-exercises.git
cd nodejs-express-exercises
```

#### 3-Qadam: Yangi Branch Yaratish

```bash
# Format: ismingiz-mashqXX
git checkout -b alisher-mashq01
```

#### 4-Qadam: O'z Papkangizni Yaratish

```bash
cd 01-get-api/students
mkdir alisher-karimov
cd alisher-karimov
```

#### 5-Qadam: Kodingizni Yozish

```bash
# server.js faylini yarating
touch server.js

# package.json yarating
npm init -y

# Kerakli paketlarni o'rnating
npm install express cors

# Kodingizni yozing...
```

#### 6-Qadam: README.md Yozish

````markdown
# Alisher Karimov - Mashq 01

## Ishlatish

```bash
npm install
node server.js
```
````

## Funkslonallik

- GET /products endpoint
- 3 ta mahsulot qaytaradi
- CORS sozlangan

## Test

Browser: http://localhost:3000/products

````

#### 7-Qadam: Commit va Push
```bash
# O'zgarishlarni qo'shish
git add .

# Commit yaratish
git commit -m "Add: Alisher Karimov - Mashq 01 yechimi"

# Push qilish
git push origin alisher-mashq01
````

#### 8-Qadam: Pull Request Ochish

```
1. GitHub dagi o'z fork repository ingizga kiring
2. "Compare & pull request" tugmasini bosing
3. Title: "Alisher Karimov - Mashq 01"
4. Description yozing (template bo'yicha)
5. "Create pull request" tugmasini bosing
```

### Pull Request Template:

```markdown
## 📝 Mashq Ma'lumotlari

**Mashq raqami:** 01
**Talaba:** Alisher Karimov
**Telegram:** @alisher_dev

## ✅ Checklist

- [x] Kod ishlaydi
- [x] README.md qo'shdim
- [x] package.json bor
- [x] Boshqa kodlarni o'zgartirmadim
- [x] node_modules commit qilmadim

## 📋 Nima qildim?

- Express server yaratdim
- GET /products endpoint qo'shdim
- 3 ta mahsulot ma'lumotini qaytaradi
- CORS muammosini hal qildim

## 🎯 Qiyinchiliklar

- CORS sozlashda biroz qiynaldim, lekin cors paketini o'rnatib hal qildim

## 📸 Screenshot

[Screenshot qo'shish]

## 💡 Qo'shimcha

Frontend bilan test qildim, hammasi ishlayapti!
```

---

## 🆘 Yordam

### Yordam Olish Usullari:

#### 1. GitHub Issues

Muammo yoki savol bo'lsa, Issue oching:

```
1. Issues tab ga o'ting
2. "New Issue" ni bosing
3. Template tanlang (Bug yoki Question)
4. To'liq ma'lumot bering
```

#### 2. Telegram Guruh

```
Guruh: [Guruh havolasi]
- Savollar bering
- Bir-biringizga yordam bering
- Tajriba almashing
```

#### 3. Discussion

```
GitHub Discussions:
- Umumiy muhokamalar
- Fikr almashish
- Maslahat so'rash
```

#### 4. Documentation

```
- README.md fayllarni o'qing
- FAQ.md ga qarang
- resources/ papkasini ko'ring
```

### Yordam Berish:

Boshqa talabalarga yordam berishingiz mumkin:

- Issues ga javob bering
- Pull Request larga comment qoldiring
- Discussion da faol bo'ling
- O'z tajribangizni ulashing

---

## 👥 Talabalar Natijalari

### Statistika

- **Jami talabalar:** 20
- **Aktiv talabalar:** 18
- **Bajarilgan mashqlar:** 127
- **O'rtacha ball:** 7.8/10

### Top Talabalar

| O'rin | Ism   | Mashqlar | Ball   |
| ----- | ----- | -------- | ------ |
| 🥇    | [Ism] | 12/20    | 96/120 |
| 🥈    | [Ism] | 10/20    | 84/120 |
| 🥉    | [Ism] | 10/20    | 82/120 |

[To'liq reyting →](LEADERBOARD.md)

### Eng Yaxshi Yechimlar

- **Mashq 05:** [Talaba ismi](link) - Eng yaxshi qidiruv algoritmi
- **Mashq 10:** [Talaba ismi](link) - Optimal pagination
- **Mashq 17:** [Talaba ismi](link) - Clean cart logic

---

## ❓ FAQ

### Umumiy Savollar

**S: Men yangi boshlovchiman, qayerdan boshlashim kerak?**
J: 01-get-api mashqidan boshlang va ketma-ket bajaring. Har bir mashqda yangi konsepsiya bor.

**S: Mashqni bajarishga qancha vaqt kerak?**
J: Har bir mashq uchun 1-2 soat. Lekin o'z tezligingizda ishlang.

**S: JavaScript bilmasam bo'ladimi?**
J: Yo'q, JavaScript asoslarini bilish kerak. [Bepul JavaScript kursi](link).

**S: Nima uchun o'zbek tilida?**
J: O'zbek tilida backend o'rganish uchun yaxshi resurs yo'q edi. Biz yaratdik!

### Texnik Savollar

**S: Port 3000 band, nima qilaman?**
J: Boshqa port ishlatish: `app.listen(3001)` yoki ishlab turgan processni to'xtating.

**S: CORS xatosi chiqyapti?**
J: Server kodingizda `app.use(cors())` qo'shganingizni tekshiring.

**S: node_modules juda katta, nima qilaman?**
J: .gitignore da bor, commit qilmang. Har safar `npm install` qiling.

**S: Kod ishlamayapti, qanday debug qilaman?**
J:

1. Console log qo'ying
2. Browser DevTools dan foydalaning
3. Postman da test qiling
4. Error xabarlarini o'qing

### Git Savollar

**S: Merge conflict bo'lsa nima qilaman?**

```bash
# Asl repository dan yangilash
git fetch upstream
git merge upstream/main

# Conflict larni qo'lda hal qiling
# Keyin commit va push qiling
```

**S: Pull Request ni qanday yangilayman?**

```bash
# O'zgartirishlar kiriting
git add .
git commit -m "Fix: tuzatishlar qildim"
git push origin branch-name

# PR avtomatik yangilanadi
```

**S: Noto'g'ri branch ga commit qildim?**

```bash
# Commitni ko'chirish
git cherry-pick <commit-hash>
git checkout correct-branch
git cherry-pick <commit-hash>
```

[To'liq FAQ →](FAQ.md)

---

## 📚 Resurslar

### O'quv Materiallari

#### Node.js

- [Rasmiy Documentation](https://nodejs.org/docs/)
- [Node.js Tutorial (o'zbek)](link)
- [Node.js Best Practices](https://github.com/goldbergyoni/nodebestpractices)

#### Express.js

- [Rasmiy Documentation](https://expressjs.com/)
- [Express Tutorial](https://developer.mozilla.org/en-US/docs/Learn/Server-side/Express_Nodejs)
- [Express Security](https://expressjs.com/en/advanced/best-practice-security.html)

#### JavaScript

- [MDN Web Docs](https://developer.mozilla.org/en-US/docs/Web/JavaScript)
- [JavaScript.info](https://javascript.info/)
- [Eloquent JavaScript](https://eloquentjavascript.net/)

### Video Darslar

- [Node.js Crash Course](link)
- [Express.js Tutorial](link)
- [REST API Tutorial](link)

### Tools

- **API Test:** [Postman](https://www.postman.com/), [Insomnia](https://insomnia.rest/)
- **Database:** [MongoDB](https://www.mongodb.com/), [PostgreSQL](https://www.postgresql.org/)
- **Code Quality:** [ESLint](https://eslint.org/), [Prettier](https://prettier.io/)
- **Deployment:** [Heroku](https://heroku.com/), [Vercel](https://vercel.com/), [Railway](https://railway.app/)

### Kitoblar

1. **Node.js Design Patterns** - Mario Casciaro
2. **Express in Action** - Evan Hahn
3. **You Don't Know JS** - Kyle Simpson

[To'liq resurslar →](resources/)

---

## 🤝 Hissa Qo'shish

Biz community contributions ni qadrlаymiz! Siz quyidagilarni qilishingiz mumkin:

### Talabalar Uchun:

- ✅ Mashqlarni bajarish
- ✅ Boshqalarga yordam berish
- ✅ Bug topish va xabar berish
- ✅ Yaxshilashlar taklif qilish

### Hamma Uchun:

- ✅ Yangi mashq qo'shish
- ✅ Documentation yaxshilash
- ✅ Resources qo'shish
- ✅ Translation (boshqa tillarga)

[Batafsil qo'llanma →](CONTRIBUTING.md)

---

## 📊 Loyiha Statistikasi

![GitHub stars](https://img.shields.io/github/stars/username/repo)
![GitHub forks](https://img.shields.io/github/forks/username/repo)
![GitHub issues](https://img.shields.io/github/issues/username/repo)
![GitHub pull requests](https://img.shields.io/github/issues-pr/username/repo)

- **Yaratildi:** 2024
- **So'nggi yangilanish:** 2024-12-09
- **Jami commits:** 250+
- **Contributors:** 5
- **Talabalar:** 20+

---

## 🎓 Sertifikat

Barcha 20 ta mashqni muvaffaqiyatli bajargan talabalar **Certificate of Completion** olishadi!

### Talablar:

- ✅ 20 ta mashqning barchasini bajaring
- ✅ O'rtacha ball 7+ bo'lishi kerak
- ✅ Code review jarayonida faol ishtirok
- ✅ Boshqalarga kamida 5 marta yordam bergan bo'ling

---

## 📧 Aloqa

- **Telegram Guruh:** [Guruh havolasi]
- **Email:** your-email@example.com
- **GitHub Issues:** [Issues bo'limi](../../issues)
- **Discussions:** [Discussion bo'limi](../../discussions)

---

## 🙏 Minnatdorchilik

Bu loyiha quyidagi open-source loyihalar va resurslar asosida yaratildi:

- [Express.js](https://expressjs.com/)
- [Node.js](https://nodejs.org/)
- [MDN Web Docs](https://developer.mozilla.org/)
- Va barcha hissa qo'shgan odamlar!

---

## 📄 Litsenziya

Ushbu loyiha [MIT License](LICENSE) ostida tarqatiladi.

Bu degani:

- ✅ Bepul foydalanishingiz mumkin
- ✅ O'zgartirishingiz mumkin
- ✅ Tarqatishingiz mumkin
- ✅ Kommertsiya maqsadida ishlatishingiz mumkin

Faqat asl mualliflarni eslatib o'tishingiz kerak!

---

## ⭐ Loyihani Yoqtirsangiz

Agar bu loyiha sizga foydali bo'lsa:

1. ⭐ Star bosing
2. 🔄 Share qiling
3. 🐛 Bug topsangiz xabar bering
4. 💡 Yaxshilash takliflarini yuboring

---

<div align="center">

### 🚀 Backend Developer Bo'lish Yo'lida Omad! 🚀

Made with ❤️ in Uzbekistan

[Boshga qaytish ↑](#-nodejs--expressjs-backend-bootcamp)

</div>
