# PearlClinic Dental Care — React + Vite

Frontend-only appointment booking website untuk portfolio. Project ini berasal dari konsep HTML PearlClinic, lalu di-convert menjadi React components dengan responsive layout untuk desktop, tablet/iPad, dan mobile.

## Tech Stack

- React.js JSX
- Vite.js
- Custom CSS
- Dummy data JS
- localStorage
- WhatsApp confirmation link

## Booking Flow

1. Pilih kategori layanan
2. Isi data diri
3. Pilih detail layanan
4. Pilih tanggal & jam
5. Pilih dokter
6. Validasi + summary appointment
7. Success screen + konfirmasi WhatsApp

## Cara Run di Local

```bash
npm install
npm run dev
```

Setelah itu buka URL yang muncul di terminal, biasanya:

```bash
http://localhost:5173
```

## Build Production

```bash
npm run build
```

Untuk preview hasil build:

```bash
npm run preview
```

## Deploy ke Netlify

- Build command: `npm run build`
- Publish directory: `dist`

## Catatan

Karena project ini frontend-only, appointment tidak masuk database. Data appointment disimpan di browser menggunakan `localStorage`, jadi cocok untuk demo portfolio dan deployment static hosting seperti Netlify.
