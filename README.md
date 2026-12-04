# 33-maktab sayti

## Ishga tushirish
1. Kompyuterda Node.js 18+ o‘rnating.
2. Terminalda loyiha papkasiga kiring.
3. `npm install` buyrug‘ini bajaring.
4. `.env.example` faylidan `.env` nusxa yarating va `JWT_SECRET`, `ADMIN_USERNAME`, `ADMIN_PASSWORD` qiymatlarini o‘zgartiring.
5. `npm start` buyrug‘ini bajaring.
6. Brauzerda `http://localhost:3000` ni oching.

## Tizim qanday ishlaydi
- O‘quvchi va o‘qituvchi alohida bo‘limdan ro‘yxatdan o‘tadi.
- Ro‘yxatdan o‘tgan hisoblar darhol tizimga kira olmaydi: admin tasdiqlashi kerak.
- Admin login/paroli `.env` faylida saqlanadi.
- Admin panelida yangi hisoblarni tasdiqlash yoki o‘chirish mumkin.
- Parollar bcrypt bilan xeshlanadi; oddiy matn ko‘rinishida saqlanmaydi.

## Muhim
Bu boshlang‘ich ishlaydigan portal. Baholar, davomat, jadval va uy vazifalarining real ma’lumotlarini kiritish/saqlash modullari keyingi bosqichda ulanadi. Hozircha kabinetlarda bo‘limlar ko‘rinadi, lekin ularning ichki funksiyalari hali ishlab chiqilmagan.
Ishlab chiqarish serveriga joylashdan oldin HTTPS, doimiy ma’lumotlar bazasi, zaxira nusxa va kuchli maxfiy kalit sozlang.
