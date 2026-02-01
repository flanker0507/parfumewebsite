# Men Parfume - Landing Page (React + Vite)

Landing page brand parfum pria "Men Parfume" dengan konsep AIDA, flat design bernuansa coklat, dan integrasi Contentful untuk daftar produk.

## Fitur
- AIDA flow (Attention, Interest, Desire, Action)
- Flat design dengan palet warna coklat
- Icon Font Awesome (tanpa emoji)
- Product list dari Contentful CMS
- Detail produk via modal
- CTA WhatsApp dengan teks prefill

## Struktur Section
1. Hero (Attention)
2. Why (Interest)
3. Specs (Desire)
4. Product List (Desire)
5. Social Proof (Desire)
6. CTA (Action)

## Teknologi
- React 18
- Vite 5
- Contentful JS SDK

## Setup
```bash
npm install
npm run dev
```



## Contentful Fields (Wajib)
Pastikan content type `parfumes` memiliki field berikut:
- `name` (Short text)
- `description` (Rich text / Short text)
- `price` (Integer)
- `category` (Short text)
- `image` (Short text / URL)
- `featured` (Short text: contoh `true` / `false`)

## Catatan
- Jika data tidak muncul, pastikan Vite di-restart setelah update `.env`.
- `image` diharapkan URL gambar lengkap (https://...).
- `featured` di-parse otomatis untuk nilai `true/1/yes/ya`.

## Script
- `npm run dev` - development
- `npm run build` - build production
- `npm run preview` - preview build
