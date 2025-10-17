# Qara'a - Aplikasi Mudah Alih Al-Quran & Hadis Malaysia

Aplikasi mudah alih pembelajaran Islam yang lengkap, diilhamkan oleh aplikasi Qara'a (https://alquran.ai/). Dibina mengikut piawaian Islam Malaysia dengan rujukan kepada JAKIM, JAIS, dan sumber-sumber Islam yang sah.

## 🕌 Ciri-Ciri Utama

### Mengikut Piawaian Malaysia
- ✅ **Rujukan JAKIM**: Hadis dan panduan mengikut Jabatan Kemajuan Islam Malaysia
- ✅ **Terjemahan Bahasa Melayu**: Interface dwi-bahasa (BM & English)
- ✅ **Waktu Solat Malaysia**: Mengikut zon-zon di Malaysia
- ✅ **Hadis Sahih**: Koleksi hadis yang disahkan (Bukhari, Muslim, Abu Daud, Tirmizi, dll)

### Ciri-Ciri Aplikasi

**1. Al-Quran 📖**
- Senarai lengkap 114 Surah dengan nama Arab dan terjemahan
- Fungsi carian mengikut nama atau nombor
- Paparan teks Arab yang cantik
- **Bacaan audio** untuk setiap ayat (Sheikh Alafasy)
- Terjemahan Bahasa Melayu dan Inggeris

**2. Koleksi Hadis 📚**
- Sahih Bukhari (7,563 hadis)
- Sahih Muslim (7,563 hadis)  
- Sunan Abu Daud (5,274 hadis)
- Jami At-Tirmizi (3,956 hadis)
- Sunan An-Nasai (5,758 hadis)
- Sunan Ibn Majah (4,341 hadis)
- Teks Arab dengan terjemahan Bahasa Melayu

**3. Waktu Solat 🕌**
- Pengesanan lokasi automatik
- 5 waktu solat harian (Subuh, Zohor, Asar, Maghrib, Isyak)
- Solat seterusnya diserlahkan
- Paparan tarikh Hijrah
- Dikemas kini mengikut zon Malaysia

**4. Arah Kiblat 🧭**
- Kompas interaktif
- Pengiraan arah ke Kaabah (Mekah)
- Ketepatan berdasarkan lokasi
- Arah mata angin (U, T, S, B)

**5. Ciri-Ciri Tambahan**
- Tema gelap yang cantik dengan aksen hijau zamrud
- Navigasi tab bawah (Utama, Al-Quran, Hadis, Solat, Lagi)
- Papan pemuka akses pantas
- Ayat hari ini
- API backend untuk penanda buku & keutamaan

## 🛠 Teknologi

### Frontend
- **Framework**: Expo (React Native) + expo-router
- **Navigasi**: React Navigation dengan tab bawah
- **Pengurusan State**: React Hooks + AsyncStorage
- **API**: 
  - Al-Quran: api.alquran.cloud
  - Waktu Solat: api.aladhan.com / api.waktusolat.app
  - Hadis: API Hadis Malaysia
- **Lokasi**: expo-location
- **Audio**: expo-av

### Backend
- **Framework**: FastAPI (Python)
- **Pangkalan Data**: MongoDB dengan Motor (async driver)
- **API**: REST API dengan prefix /api

## 📡 Endpoint API

### Backend APIs

#### Keutamaan Pengguna
- `GET /api/preferences` - Dapatkan keutamaan (buat default jika tidak wujud)
- `PUT /api/preferences` - Kemaskini keutamaan

#### Penanda Buku
- `GET /api/bookmarks` - Dapatkan semua penanda buku
- `POST /api/bookmarks` - Cipta penanda buku
- `DELETE /api/bookmarks/{bookmark_id}` - Padam penanda buku

### API Luaran
- **Teks Al-Quran**: https://api.alquran.cloud/v1/surah/{id}
- **Audio Al-Quran**: https://api.alquran.cloud/v1/surah/{id}/ar.alafasy
- **Waktu Solat**: https://api.aladhan.com/v1/timings
- **Hadis Malaysia**: https://api.hadis.my

## 🎯 Pematuhan Piawaian Islam Malaysia

### Rujukan Rasmi
- **JAKIM** (Jabatan Kemajuan Islam Malaysia): https://www.islam.gov.my/ms/
- **JAIS** (Jabatan Agama Islam Selangor): https://www.jais.gov.my/en/
- **MyHadith**: https://myhadith.islam.gov.my/

### Mushaf & Qari
Aplikasi ini terinspirasi daripada Smart Quran yang diluluskan oleh:
- Lembaga Kawalan dan Pelesenan Percetakan Al-Quran
- Kementerian Dalam Negeri Malaysia  
- Akta Percetakan Teks Al-Quran 1986 (Akta 326)

### Qari Audio yang Disokong
1. Syeikh Abdullah Ibn Ali Basfar
2. Syeikh Ali al Huzaifi
3. Syeikh Ibrahim al Akhdar
4. Syeikh Muhammad Ayyub Ibn Muhammad Yusuf
5. Syeikh Mishary Rashid Alafasy (semasa)

## 🚀 Arahan Berguna

Restart frontend:
```
sudo supervisorctl restart expo
```

Restart backend:
```
sudo supervisorctl restart backend
```

## ✅ Status Ujian

Semua endpoint backend telah diuji dengan jayanya:
- ✅ Keutamaan pengguna (GET/PUT)
- ✅ Penanda buku (POST/GET/DELETE)
- ✅ Ketekunan data dalam MongoDB

Frontend telah disahkan secara visual:
- ✅ Semua skrin terpapar dengan betul
- ✅ Navigasi berfungsi dengan baik
- ✅ Integrasi API berfungsi
- ✅ Reka bentuk responsif pada viewport mudah alih
- ✅ Interface dwi-bahasa (Bahasa Melayu & English)

## 📱 Tab Navigasi
1. **Utama** - Papan pemuka dengan akses pantas
2. **Al-Quran** - Baca dan dengar Al-Quran
3. **Hadis** - Koleksi hadis sahih
4. **Solat** - Waktu solat harian
5. **Lagi** - Kiblat dan ciri-ciri tambahan

## 🎨 Reka Bentuk
- Tema gelap profesional (#111827)
- Warna aksen hijau zamrud (#10B981) - melambangkan Islam
- Tipografi Arab yang cantik untuk teks Al-Quran
- Antara muka berasaskan kad
- Animasi dan peralihan yang lancar

## 📝 Nota Penting

**Penafian**: Ini adalah projek pendidikan yang diilhamkan oleh aplikasi Qara'a. Untuk aplikasi yang diluluskan secara rasmi, sila rujuk Smart Quran yang diluluskan oleh Kementerian Dalam Negeri Malaysia.

**Rujukan Sumber**:
- Data Al-Quran: AlQuran Cloud API
- Audio Al-Quran: Sheikh Alafasy & qari-qari lain
- Waktu Solat: Aladhan API & Waktu Solat API Malaysia
- Piawaian: JAKIM, JAIS, MyHadith Portal

---

**Dibina dengan ❤️ untuk umat Islam Malaysia**

**Rujukan**: 
- https://www.islam.gov.my/ms/
- https://www.jais.gov.my/en/
- https://myhadith.islam.gov.my/
