# SpinUz 3D — boshlang‘ich loyiha

## Telefon orqali ishlash
1. GitHub hisob oching yoki kiring: https://github.com
2. Yangi repository yarating: `spinuz3d`
3. ZIP ichidagi fayllarni chiqarib, `package.json`, `server.js` va `public/index.html` fayllarini repository'ga yuklang.
4. Node.js qo‘llaydigan hostingga ulang. Build command kerak emas; start command: `npm start`.
5. Hosting bergan HTTPS manzilni saqlang.

## Telegram bilan ulash
1. BotFather'da `/mybots` → botingiz → Bot Settings → Menu Button → Configure menu button.
2. Hosting HTTPS manzilini kiriting.
3. To‘liq Mini App uchun bot menyusi yoki `web_app` tugmasi orqali ochiladi.

## Muhim
- Bu birinchi MVP prototipi: xona, o‘yinchilar, aylantirish va chat ishlaydi.
- Hozircha Telegram foydalanuvchi imzosi serverda tekshirilmaydi. Ommaga chiqarishdan oldin Telegram `initData` tekshiruvini, spam cheklovlarini va xavfsizlik sozlamalarini qo‘shish shart.
- Xonalar hozir server xotirasida saqlanadi; server qayta ishga tushsa o‘chadi. Keyingi bosqichda doimiy ma'lumotlar bazasi qo‘shiladi.
- Bot tokenini hech qachon frontendga yoki ochiq GitHub repository'ga joylamang.
