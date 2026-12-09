# GrowSync – Dashboard (React + TS + Redux + Tailwind / Node + Express)

## Running

Terminal 1
cd server && npm install && npm run dev

Terminal 2
cd client && npm install && npm run dev

## ملاحظات

- الباك إند يخزّن البيانات في server/db.json (للتجربة). غيّر JWT_SECRET عبر متغير بيئة قبل النشر.
- عند النشر: اضبط VITE_API_URL في الفرونت إند على عنوان الـ API.
- الترجمة (EN/DE) في client/src/i18n/translations.ts – أضف أي نص جديد في اللغتين.
- Import Data: ملف JSON بصيغة [{"title":"...","status":"pending|running|ended","due":"2026-12-31"}]
