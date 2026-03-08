
# Ruang Kreasi Digital - Personal Portfolio

Website portofolio personal profesional dengan nuansa santai kreatif. Dibangun menggunakan Next.js, Tailwind CSS, dan diintegrasikan dengan GenAI untuk asisten personal branding.

## 🚀 Cara Memulai (Local Development)

1. **Clone & Install Dependencies**
   ```bash
   npm install
   ```

2. **Setup Environment Variables**
   Buat file `.env` di root direktori (gunakan `.env.example` sebagai referensi jika ada). Pastikan API key Google AI sudah terkonfigurasi untuk fitur GenAI.

3. **Jalankan Project**
   ```bash
   npm run dev
   ```
   Buka [http://localhost:3000](http://localhost:3000) di browser Anda.

## 🛠 Struktur Proyek

- `src/app`: Konfigurasi routing (App Router).
- `src/components`: Komponen UI modular (Navbar, Sections, dll).
- `src/data`: File data terstruktur (JSON/TS) untuk update konten tanpa menyentuh kode.
- `src/ai`: Integrasi GenAI flows untuk asisten branding.
- `src/lib`: Konfigurasi utilitas dan placeholder images.

## 📦 Cara Deploy (Vercel/Netlify)

Project ini siap di-deploy secara instan:
1. Hubungkan repository GitHub Anda ke **Vercel** atau **Netlify**.
2. Framework preset akan otomatis terdeteksi sebagai **Next.js**.
3. Tambahkan environment variables yang diperlukan di dashboard hosting.
4. Klik **Deploy**.

## 📝 Cara Update Konten

1. **Update Nama/Identitas**: Edit di `src/app/layout.tsx` (Metadata).
2. **Update Project/Skill/Experience**: Edit data di `src/data/portfolio.ts`.
3. **Ganti Gambar**: Upload gambar ke `public/` dan update link-nya di `src/lib/placeholder-images.json` atau langsung di data file.
4. **Logo Kampus**: Gunakan SVG ukuran 120x120px untuk hasil terbaik.

## ♿ Accessibility & SEO
- Semantic HTML tags.
- ARIA attributes untuk interaksi dinamis.
- Keyboard navigation friendly.
- Optimized Meta & Open Graph tags.

## 🏆 Checklist Kesiapan (10 Poin)
1. [ ] Cek semua link navigasi berfungsi.
2. [ ] Validasi form kontak mengirim data (simulasi).
3. [ ] Cek responsivitas di mobile (320px+).
4. [ ] Verifikasi dark mode kontras warna.
5. [ ] Pastikan CV link menuju file yang benar.
6. [ ] Cek loading speed (Lighthouse > 90).
7. [ ] Verifikasi semua alt-text gambar.
8. [ ] Test fitur AI Branding Assistant.
9. [ ] Pastikan favicon dan metadata sudah sesuai.
10. [ ] Cek broken images/placeholder.

---
Dibuat dengan ❤️ oleh Ruang Kreasi Digital
