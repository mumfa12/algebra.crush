# Spesifikasi Data Kurikulum ALGEBRA CRUSH (Kelas 10, 11, 12 SMA/SMK)

Setiap file data bab mengekspor array berisi objek bab matematika dengan skema yang seragam dan tervalidasi.

## Aturan Penulisan Sangat Penting (WAJIB DIIKUTI)
1. **Gunakan `String.raw` untuk SEMUA string yang mengandung rumus LaTeX** (misal `` String.raw`Nilai $x = \frac{-b \pm \sqrt{b^2 - 4ac}}{2a}$` ``). Jangan pernah menggunakan tanda kutip biasa `'...'` atau `"..."` untuk string yang memiliki backslash `\` karena `\t`, `\f`, `\b`, `\n` akan rusak di JavaScript!
2. Di dalam teks (`ringkasan`, `materi`, `soal`, `pertanyaan`, `pilihan`, `pembahasan`, `langkahPembahasan`, `keterangan`, `poin`):
   - Gunakan `$...$` untuk rumus matematika inline (contoh: `` String.raw`Jika $f(x) = 2x + 3$, maka $f(4) = 11$` ``).
   - Gunakan `$$...$$` jika ingin menampilkan blok rumus di tengah teks.
   - Di dalam field `formula` (pada `subbab[].rumus[]`) dan `rumusKunci` (pada `rangkuman[]`), tulis ekspresi LaTeX **tanpa** pembungkus `$` (contoh: `` String.raw`x_{1,2} = \frac{-b \pm \sqrt{b^2 - 4ac}}{2a}` ``), karena komponen UI otomatis merendernya sebagai display math KaTeX.
3. **Kualitas & Kebenaran Matematika 100%**:
   - Hitung ulang setiap contoh soal dan setiap soal latihan secara cermat.
   - Pastikan `pilihan[kunciIndex]` **persis sama** dengan hasil akhir pada `pembahasan`!
   - Setiap bab WAJIB memiliki **minimal 10 soal pilihan ganda (`latihanSoal`)** dengan **5 pilihan (index 0..4 untuk A, B, C, D, E)**.
   - Variasikan `tipe` soal: `'Konseptual'`, `'Prosedural'`, `'Penalaran'`, dan `'Kontekstual'` (kehidupan sehari-hari), serta `tingkat`: `'Mudah'`, `'Sedang'`, `'Sulit'`. Jangan membuat soal berulang hanya dengan mengganti angka!
   - Setiap bab WAJIB memiliki **minimal 3 `contohSoal`** (masing-masing tingkat `'Mudah'`, `'Sedang'`, dan `'Sulit'`) dengan `langkahPembahasan` minimal 3-5 langkah terperinci.
   - Seluruh poin subbab yang diminta pada prompt untuk bab tersebut WAJIB dibahas lengkap di dalam `subbab` (bukan sekadar judul!).
   - Jika bab termasuk cakupan Matematika Tingkat Lanjut / berbeda antar fase kurikulum SMA & SMK (seperti Polinomial, Vektor, Trigonometri Lanjutan, Lingkaran/Transformasi Matriks, Limit Trigonometri/Turunan Trigonometri/Integral, Distribusi Binomial), set `isEnrichment: true` dan berikan penjelasan jujur di `curriculumNote` bahwa topik tersebut merupakan **Materi Pengayaan / Matematika Tingkat Lanjut** untuk persiapan optimal TKA (tidak mengklaim wajib diajarkan seragam di semua sekolah/jurusan).

## Skema Objek Bab JavaScript

```js
export const contohBab = {
  id: 'k10-bab1',
  grade: 10, // 10 | 11 | 12
  gradeCategory: 'FOUNDATION', // 'FOUNDATION' (10) | 'INTERMEDIATE' (11) | 'ADVANCED' (12)
  chapterNumber: 1,
  title: 'Judul Bab',
  subtitle: 'Subjudul ringkas yang menjelaskan inti bab',
  icon: '🧮',
  color: '#6366f1',
  difficulty: 'Dasar', // 'Dasar' | 'Menengah' | 'Lanjutan'
  estimatedMinutes: 45,
  isEnrichment: false,
  curriculumNote: 'Materi inti Matematika Umum Fase E (Kelas 10 SMA/SMK) sebagai pondasi numerasi & aljabar TKA.',
  relatedLevelRange: [1, 5],

  pengantar: {
    ringkasan: String.raw`Paragraf 1 pengantar ramah siswa...

Paragraf 2 hubungan konsep dengan bab berikutnya dan manfaatnya dalam TKA...`,
    aplikasiNyata: [
      {
        judul: 'Judul Aplikasi 1',
        deskripsi: String.raw`Penjelasan konkret penerapan di dunia nyata...`
      },
      {
        judul: 'Judul Aplikasi 2',
        deskripsi: String.raw`Penjelasan konkret penerapan di dunia nyata...`
      }
    ]
  },

  tujuanPembelajaran: [
    String.raw`Tujuan 1...`,
    String.raw`Tujuan 2...`,
    String.raw`Tujuan 3...`,
    String.raw`Tujuan 4...`,
    String.raw`Tujuan 5...`
  ],

  subbab: [
    {
      id: 'k10-bab1-s1',
      judul: '1. Judul Subbab',
      materi: String.raw`Penjelasan konsep lengkap, definisi, sifat-sifat, contoh kecil inline...`,
      rumus: [
        {
          nama: 'Nama Rumus / Sifat',
          formula: String.raw`a \cdot (b + c) = a \cdot b + a \cdot c`,
          keterangan: String.raw`Sifat distributif perkalian terhadap penjumlahan untuk setiap $a, b, c \in \mathbb{R}$.`
        }
      ],
      catatanPenting: String.raw`Tips penting atau kesalahan umum yang wajib dihindari siswa...`
    }
  ],

  contohSoal: [
    {
      id: 'k10-bab1-cs1',
      tingkat: 'Mudah',
      judul: 'Judul Contoh Soal Mudah',
      soal: String.raw`Teks soal lengkap...`,
      langkahPembahasan: [
        String.raw`Identifikasi informasi yang diketahui: ...`,
        String.raw`Terapkan konsep/rumus: ...`,
        String.raw`Sederhanakan hingga diperoleh hasil akhir: ...`
      ],
      jawabanAkhir: String.raw`Hasil akhir yang jelas`
    },
    // Sedang, Sulit
  ],

  latihanSoal: [
    {
      id: 'k10-bab1-q1',
      tipe: 'Konseptual', // 'Konseptual' | 'Prosedural' | 'Penalaran' | 'Kontekstual'
      tingkat: 'Mudah', // 'Mudah' | 'Sedang' | 'Sulit'
      pertanyaan: String.raw`Teks pertanyaan...`,
      pilihan: [
        String.raw`Pilihan A`,
        String.raw`Pilihan B`,
        String.raw`Pilihan C`,
        String.raw`Pilihan D`,
        String.raw`Pilihan E`
      ],
      kunciIndex: 2, // 0..4 (di sini C)
      pembahasan: String.raw`Pembahasan bertahap dan jelas mengapa jawaban C benar...`
    }
    // Minimal 10 soal (q1 s/d q10)
  ],

  rangkuman: [
    {
      judul: 'Poin Rangkuman 1',
      poin: String.raw`Ringkasan padat konsep penting...`,
      rumusKunci: String.raw`a^2 - b^2 = (a - b)(a + b)`
    }
  ]
};
```
