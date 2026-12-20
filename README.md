# Cute Pastel Birthday Surprise

Website ulang tahun interaktif menggunakan HTML, CSS, dan Vanilla JavaScript.

## 1. Menjalankan website

1. Ekstrak folder `birthday-surprise`.
2. Buka folder menggunakan Visual Studio Code.
3. Jalankan `index.html` dengan ekstensi Live Server, atau klik dua kali `index.html` untuk membukanya di browser.
4. Koneksi internet diperlukan untuk memuat Google Fonts. Website tetap dapat berjalan dengan font fallback jika offline.

## 2. Personalisasi

Buka `script.js`, lalu edit objek `birthdayConfig` di bagian paling atas:

- `name`: nama penerima.
- `birthday`: tanggal target dalam format `YYYY-MM-DDTHH:mm:ss`.
- `heroSubtitle`: kalimat pembuka.
- `mainPhoto`: lokasi foto utama.
- `music`: lokasi file MP3.
- `letter`: isi surat digital.
- `secretMessage`: pesan rahasia.
- `gallery`: daftar foto dan caption.

Contoh:
```js
name: "Kia",
birthday: "2026-12-28T00:00:00",
mainPhoto: "assets/images/main-photo.jpg",
music: "assets/audio/birthday-music.mp3"
```

Gunakan tanggal sesuai zona waktu lokal perangkat yang membuka website. Untuk ulang tahun berikutnya, perbarui tahunnya.

## 3. Mengganti foto

Simpan foto milik sendiri di `assets/images/`. Anda dapat:
- Mengganti file SVG placeholder dengan foto JPG/PNG, lalu memperbarui path di `script.js`; atau
- Mempertahankan nama path di konfigurasi dan mengubah ekstensi sesuai file yang dipakai.

Contoh:
```js
mainPhoto: "assets/images/main-photo.jpg",
gallery: [
  { src: "assets/images/memory-1.jpg", caption: "A lovely day." }
]
```

Foto utama dan foto galeri sebaiknya berbentuk portrait atau square. Jika gambar tidak ditemukan, halaman menampilkan placeholder SVG.

## 4. Menambahkan musik

Letakkan file musik yang Anda miliki atau yang bebas lisensi di:
`assets/audio/birthday-music.mp3`

Musik hanya mulai setelah pengunjung menekan tombol **Open Your Surprise**, sesuai kebijakan autoplay browser. Tombol Music on/off tersedia di header. Jika MP3 belum ditambahkan, website tetap berjalan.

## 5. Mengunggah ke internet

### GitHub Pages
1. Buat repository baru di GitHub.
2. Upload seluruh isi folder project (index.html harus berada di root repository).
3. Buka **Settings → Pages**.
4. Pada Build and deployment, pilih **Deploy from a branch**.
5. Pilih branch `main` dan folder `/root`, lalu Save.
6. Tunggu proses publikasi. GitHub akan memberikan URL website.

### Netlify
1. Buka Netlify dan login.
2. Pilih **Add new site → Deploy manually**.
3. Drag-and-drop folder `birthday-surprise` ke area deploy.
4. Gunakan URL Netlify yang diberikan untuk membagikan website.

## 6. Catatan
- Jangan mengunggah foto pribadi orang lain tanpa izin.
- Gunakan musik yang Anda miliki atau memiliki lisensi untuk digunakan.
- Countdown akan menampilkan pesan hari spesial jika tanggal target telah tiba atau berlalu.
- Website tidak menggunakan backend, sehingga semua konten personalisasi tersimpan di file `script.js`.


## Foto Kia
Enam foto yang disediakan sudah dipasang pada galeri dan foto utama. Untuk menggantinya, ubah daftar `gallery` dan `mainPhoto` pada `script.js`. Musik opsional: tambahkan MP3 milik sendiri atau bebas lisensi ke `assets/audio/birthday-music.mp3`.


## Versi 2.0 — Musik

Pemutar musik sudah dilengkapi tombol play/pause, volume, dan visualizer. File musik tidak disertakan karena ZIP awal tidak memiliki file audio. Untuk mengaktifkannya:

1. Buat folder `assets/audio/` jika belum ada.
2. Masukkan file MP3 yang boleh digunakan ke folder tersebut.
3. Ubah namanya menjadi `birthday-music.mp3`.
4. Jalankan `index.html` melalui Live Server.
5. Tekan tombol Open Your Surprise atau tombol play. Browser memang memerlukan interaksi pengguna sebelum memutar audio.

Fitur V2: loading screen, envelope animation, scrapbook gallery, floating player, volume, visualizer, gift box, typewriter letter/secret message, cake interaction, confetti celebration, dan responsive mobile layout.
