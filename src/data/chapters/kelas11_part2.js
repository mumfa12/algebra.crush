const bab4 = {
  id: 'k11-bab4',
  grade: 11,
  gradeCategory: 'INTERMEDIATE',
  chapterNumber: 4,
  title: 'Matriks',
  subtitle: 'Susunan bilangan persegi panjang, aljabar matriks, determinan, invers, dan penyelesaian SPL',
  icon: '🎛️',
  color: '#0ea5e9',
  difficulty: 'Menengah',
  estimatedMinutes: 60,
  isEnrichment: false,
  curriculumNote: 'Materi inti Aljabar Kelas 11 SMA/SMK yang sangat aplikatif dan selalu muncul pada soal komputasi terstruktur TKA.',
  relatedLevelRange: [53, 56],

  pengantar: {
    ringkasan: String.raw`Ketika data atau sistem persamaan melibatkan banyak variabel sekaligus, menuliskannya satu per satu menjadi tidak efisien. **Matriks** menyederhanakan sekumpulan bilangan ke dalam tabel baris dan kolom yang rapi sehingga seluruh tabel dapat dijumlahkan, dikalikan, hingga dicari kebalikannya layaknya satu objek aljabar tunggal.

Di era komputasi modern, matriks adalah bahasa dasar bagi pengolahan citra digital, grafika komputer 3D, jaringan saraf tiruan (*Artificial Intelligence*), hingga analisis input-output ekonomi. Dalam kurikulum SMA/SMK dan TKA, penguasaan operasi perkalian matriks, determinan, serta invers matriks sangat krusial untuk menyelesaikan Sistem Persamaan Linear (SPL) dan akan digunakan kembali secara intensif pada bab Transformasi Geometri.`,
    aplikasiNyata: [
      {
        judul: 'Pengolahan Citra Digital & Grafika Game 3D',
        deskripsi: String.raw`Layar ponsel atau monitor menyajikan foto sebagai matriks jutaan piksel berisi angka intensitas warna RGB, sementara pergerakan rotasi dan perspektif karakter pada game 3D dihitung jutaan kali per detik oleh GPU melalui perkalian matriks.`
      },
      {
        judul: 'Manajemen Inventaris & Perhitungan Biaya Produksi Multi-Cabang',
        deskripsi: String.raw`Perusahaan ritel mengalikan matriks kuantitas produksi dari berbagai pabrik dengan matriks harga satuan bahan baku dan upah kerja untuk memperoleh laporan biaya total setiap cabang secara serentak.`
      }
    ]
  },

  tujuanPembelajaran: [
    String.raw`Memahami konsep matriks, notasi elemen baris-kolom, ordo matriks, serta mengenali berbagai jenis matriks khusus.`,
    String.raw`Menentukan transpose suatu matriks dan menyelesaikan masalah menggunakan konsep kesamaan dua matriks.`,
    String.raw`Melakukan operasi penjumlahan, pengurangan, perkalian skalar, serta perkalian dua matriks beserta analisis sifat-sifatnya.`,
    String.raw`Menghitung determinan matriks berordo $2 \times 2$ dan $3 \times 3$, mengidentifikasi matriks singular, serta menentukan invers matriks $2 \times 2$.`,
    String.raw`Menyelesaikan persamaan matriks ($AX = B$ dan $XA = B$) serta menerapkan metode invers matriks dan aturan Cramer pada Sistem Persamaan Linear.`
  ],

  subbab: [
    {
      id: 'k11-bab4-s1',
      judul: '1. Pengertian, Ordo, dan Jenis-Jenis Matriks',
      materi: String.raw`**Matriks** adalah susunan bilangan berbentuk persegi panjang yang diatur menurut **baris** (mendatar) dan **kolom** (menurun) di dalam tanda kurung biasa $(\dots)$ atau kurung siku $[\dots]$. Ukuran matriks dinyatakan oleh **ordo** $m \times n$, dengan $m$ adalah banyaknya baris dan $n$ adalah banyaknya kolom. Elemen pada baris ke-$i$ dan kolom ke-$j$ dari matriks $A$ ditulis $a_{ij}$.

Beberapa **jenis matriks khusus** yang wajib dikenali:
- **Matriks Baris** ($1 \times n$) dan **Matriks Kolom** ($m \times 1$).
- **Matriks Persegi** ($n \times n$): banyak baris sama dengan banyak kolom; elemen-elemen $a_{11}, a_{22}, \dots, a_{nn}$ membentuk **diagonal utama**.
- **Matriks Nol ($O$)**: seluruh elemennya bernilai $0$.
- **Matriks Diagonal**: matriks persegi yang semua elemen di luar diagonal utamanya bernilai $0$.
- **Matriks Identitas ($I$)**: matriks diagonal yang seluruh elemen diagonal utamanya bernilai $1$, contohnya $I_2 = \begin{pmatrix} 1 & 0 \\ 0 & 1 \end{pmatrix}$.
- **Matriks Segitiga Atas / Bawah**: matriks persegi yang seluruh elemen di bawah (atau di atas) diagonal utamanya bernilai $0$.`,
      rumus: [
        {
          nama: 'Notasi Matriks Berordo m x n',
          formula: String.raw`A_{m \times n} = \left[a_{ij}\right] = \begin{pmatrix} a_{11} & a_{12} & \cdots & a_{1n} \\ a_{21} & a_{22} & \cdots & a_{2n} \\ \vdots & \vdots & \ddots & \vdots \\ a_{m1} & a_{m2} & \cdots & a_{mn} \end{pmatrix}`,
          keterangan: String.raw`Indeks pertama $i \in \{1, \dots, m\}$ selalu menunjuk **baris**, dan indeks kedua $j \in \{1, \dots, n\}$ selalu menunjuk **kolom**.`
        }
      ],
      catatanPenting: String.raw`Jangan pernah membalik urutan penyebutan ordo! Ingat singkatan **BA-KO** (**Ba**ris dulu, baru **Ko**lom): matriks dengan $3$ baris dan $2$ kolom berordo $3 \times 2$, bukan $2 \times 3$.`
    },
    {
      id: 'k11-bab4-s2',
      judul: '2. Kesamaan Matriks dan Transpose Matriks',
      materi: String.raw`Dua matriks $A$ dan $B$ dikatakan **sama ($A = B$)** apabila memenuhi dua syarat sekaligus: keduanya memiliki **ordo yang sama**, dan setiap elemen yang seletak bernilai sama ($a_{ij} = b_{ij}$ untuk semua $i, j$).

**Transpose matriks** $A$ (ditulis $A^T$ atau $A'$) adalah matriks baru yang diperoleh dengan menukarkan baris-baris matriks $A$ menjadi kolom-kolom yang bersesuaian. Jika $A$ berordo $m \times n$, maka $A^T$ berordo $n \times m$. Suatu matriks persegi yang memenuhi $A^T = A$ disebut **matriks simetris**.`,
      rumus: [
        {
          nama: 'Definisi & Sifat-Sifat Transpose Matriks',
          formula: String.raw`\left(A^T\right)^T = A, \qquad (A \pm B)^T = A^T \pm B^T, \qquad (A \cdot B)^T = B^T \cdot A^T`,
          keterangan: String.raw`Perhatikan bahwa transpose dari hasil kali dua matriks membalik urutan perkaliannya menjadi $B^T \cdot A^T$.`
        }
      ],
      catatanPenting: String.raw`Pada operasi kesamaan matriks $A = B$, periksa juga elemen-elemen konstan yang tidak memuat variabel untuk memastikan kesamaan matriks tersebut konsisten di seluruh posisi baris dan kolom.`
    },
    {
      id: 'k11-bab4-s3',
      judul: '3. Penjumlahan, Pengurangan, dan Perkalian Matriks',
      materi: String.raw`1. **Penjumlahan & Pengurangan ($A \pm B$)**: Hanya dapat dilakukan jika $A$ dan $B$ memiliki **ordo yang persis sama**, dengan cara menjumlahkan atau mengurangkan elemen-elemen yang seletak ($c_{ij} = a_{ij} \pm b_{ij}$).
2. **Perkalian Skalar ($k \cdot A$)**: Mengalikan bilangan real $k$ ke **seluruh** elemen di dalam matriks $A$.
3. **Perkalian Dua Matriks ($A \cdot B$)**: Matriks $A_{m \times p}$ dapat dikalikan dengan matriks $B_{q \times n}$ jika dan hanya jika **banyak kolom matriks kiri sama dengan banyak baris matriks kanan** ($p = q$), menghasilkan matriks baru berordo $m \times n$. Elemen baris ke-$i$ kolom ke-$j$ pada $A \cdot B$ diperoleh dengan mengalikan elemen-elemen baris ke-$i$ matriks $A$ dengan elemen-elemen kolom ke-$j$ matriks $B$ lalu menjumlahkannya.

Sifat penting perkalian matriks: **tidak komutatif** ($AB \neq BA$ secara umum), tetapi bersifat **asosiatif** ($A(BC) = (AB)C$), **distributif** ($A(B + C) = AB + AC$), dan memiliki elemen identitas ($AI = IA = A$).`,
      rumus: [
        {
          nama: 'Syarat Ordo Perkalian Matriks',
          formula: String.raw`A_{m \times p} \cdot B_{p \times n} = C_{m \times n}`,
          keterangan: String.raw`Ukuran tengah ($p$) harus kembar agar perkalian terdefinisi; ukuran luar ($m \times n$) menjadi ordo matriks hasil.`
        },
        {
          nama: ' Perkalian Matriks Ordo 2 x 2',
          formula: String.raw`\begin{pmatrix} a & b \\ c & d \end{pmatrix} \begin{pmatrix} e & f \\ g & h \end{pmatrix} = \begin{pmatrix} ae + bg & af + bh \\ ce + dg & cf + dh \end{pmatrix}`,
          keterangan: String.raw`Prinsip "Baris Kiri kali Kolom Kanan".`
        }
      ],
      catatanPenting: String.raw`Karena $AB \neq BA$, rumus aljabar biasa seperti $(A + B)^2 = A^2 + 2AB + B^2$ **TIDAK BERLAKU** pada matriks! Bentuk ekspansi yang benar adalah $(A + B)^2 = (A + B)(A + B) = A^2 + AB + BA + B^2$.`
    },
    {
      id: 'k11-bab4-s4',
      judul: '4. Determinan Matriks',
      materi: String.raw`**Determinan** adalah suatu nilai skalar khusus yang hanya dimiliki oleh **matriks persegi**, dinotasikan dengan $\det(A)$ atau $|A|$.
- Untuk matriks $2 \times 2$, determinan adalah selisih hasil kali diagonal utama dengan diagonal sekunder.
- Untuk matriks $3 \times 3$, determinan dapat dihitung menggunakan **Metode Sarrus** (menyalin dua kolom pertama ke sebelah kanan matriks lalu menjumlahkan tiga diagonal menurun dikurangi tiga diagonal menaik) atau menggunakan **ekspansi minor-kofaktor**.

Jika $\det(A) = 0$, matriks $A$ disebut **matriks singular** (tidak memiliki invers). Sebaliknya, jika $\det(A) \neq 0$, matriks $A$ disebut **matriks nonsingular** (memiliki invers).`,
      rumus: [
        {
          nama: 'Determinan Matriks 2 x 2',
          formula: String.raw`A = \begin{pmatrix} a & b \\ c & d \end{pmatrix} \implies \det(A) = |A| = ad - bc`,
          keterangan: String.raw`Matriks $A$ bersifat singular jika dan hanya jika $ad - bc = 0$.`
        },
        {
          nama: 'Determinan Matriks 3 x 3 (Kaidah Sarrus)',
          formula: String.raw`\begin{vmatrix} a & b & c \\ d & e & f \\ g & h & i \end{vmatrix} = (aei + bfg + cdh) - (ceg + afh + bdi)`,
          keterangan: String.raw`Jumlah hasil kali tiga diagonal utama dikurangi jumlah hasil kali tiga diagonal sekunder.`
        },
        {
          nama: 'Sifat-Sifat Determinan Matriks Ordo n x n',
          formula: String.raw`\det(A^T) = \det(A), \quad \det(AB) = \det(A)\det(B), \quad \det(kA) = k^n \det(A), \quad \det(A^{-1}) = \frac{1}{\det(A)}`,
          keterangan: String.raw`Perhatikan pangkat ordo $n$ pada perkalian skalar: untuk matriks $2 \times 2$, $\det(kA) = k^2 \det(A)$!`
        }
      ],
      catatanPenting: String.raw`Jika soal menanyakan determinan dari hasil kali atau invers matriks seperti $\det(A^3 B^{-1})$, jangan kalikan matriksnya! Hitung saja $\det(A)$ dan $\det(B)$ terlebih dahulu, lalu gunakan sifat $\det(A^3 B^{-1}) = \frac{(\det A)^3}{\det B}$.`
    },
    {
      id: 'k11-bab4-s5',
      judul: '5. Invers Matriks dan Persamaan Matriks',
      materi: String.raw`Untuk matriks persegi nonsingular $A$ ($\det(A) \neq 0$), terdapat matriks tunggal $A^{-1}$ yang disebut **invers matriks $A$** sedemikian sehingga $A \cdot A^{-1} = A^{-1} \cdot A = I$.

Karena perkalian matriks tidak komutatif, posisi pengalian invers saat menyelesaikan persamaan matriks **sangat menentukan hasil**:
- Jika $A \cdot X = B$ ($A$ di sebelah **kiri** $X$), kalikan kedua ruas dengan $A^{-1}$ dari **kiri**: $A^{-1}(AX) = A^{-1}B \implies X = A^{-1}B$.
- Jika $X \cdot A = B$ ($A$ di sebelah **kanan** $X$), kalikan kedua ruas dengan $A^{-1}$ dari **kanan**: $(XA)A^{-1} = BA^{-1} \implies X = BA^{-1}$.`,
      rumus: [
        {
          nama: 'Rumus Invers Matriks Ordo 2 x 2',
          formula: String.raw`A = \begin{pmatrix} a & b \\ c & d \end{pmatrix} \implies A^{-1} = \frac{1}{ad - bc} \begin{pmatrix} d & -b \\ -c & a \end{pmatrix}, \quad ad - bc \neq 0`,
          keterangan: String.raw`Elemen diagonal utama ($a, d$) ditukar tempatnya, sedangkan elemen diagonal sekunder ($b, c$) dikalikan $-1$.`
        },
        {
          nama: 'Penyelesaian Persamaan Matriks & Sifat Invers Perkalian',
          formula: String.raw`AX = B \implies X = A^{-1}B, \qquad XA = B \implies X = BA^{-1}, \qquad (AB)^{-1} = B^{-1}A^{-1}`,
          keterangan: String.raw`Berlaku untuk matriks persegi nonsingular $A$ dan $B$.`
        }
      ],
      catatanPenting: String.raw`Jangan pernah menuliskan pembagian matriks $\frac{B}{A}$! Pembagian matriks tidak terdefinisi dalam aljabar linear karena $A^{-1}B$ umumnya berbeda nilainya dengan $BA^{-1}$.`
    },
    {
      id: 'k11-bab4-s6',
      judul: '6. Penerapan Matriks dalam Sistem Persamaan Linear (SPL)',
      materi: String.raw`Sistem Persamaan Linear Dua Variabel (SPLDV) $ax + by = p$ dan $cx + dy = q$ dapat ditulis secara ringkas ke dalam bentuk persamaan matriks $A X = B$, yaitu $\begin{pmatrix} a & b \\ c & d \end{pmatrix} \begin{pmatrix} x \\ y \end{pmatrix} = \begin{pmatrix} p \\ q \end{pmatrix}$.

Terdapat dua metode matriks untuk mencari penyelesaian $(x, y)$ ketika $D = \det(A) \neq 0$:
1. **Metode Invers Matriks**: Hitung langsung $X = A^{-1}B$.
2. **Aturan Cramer (Metode Determinan)**: Hitung determinan utama $D$, determinan $D_x$ (kolom koefisien $x$ diganti dengan kolom konstanta $B$), dan determinan $D_y$ (kolom koefisien $y$ diganti dengan kolom konstanta $B$), lalu peroleh $x = \frac{D_x}{D}$ dan $y = \frac{D_y}{D}$. Metode Cramer juga berlaku serupa untuk SPLTV $3 \times 3$.`,
      rumus: [
        {
          nama: 'Aturan Cramer untuk SPLDV',
          formula: String.raw`x = \frac{D_x}{D} = \frac{\begin{vmatrix} p & b \\ q & d \end{vmatrix}}{\begin{vmatrix} a & b \\ c & d \end{vmatrix}}, \qquad y = \frac{D_y}{D} = \frac{\begin{vmatrix} a & p \\ c & q \end{vmatrix}}{\begin{vmatrix} a & b \\ c & d \end{vmatrix}}, \qquad D \neq 0`,
          keterangan: String.raw`Jika $D = 0$, maka SPL tidak memiliki solusi tunggal (bisa tak punya solusi atau punya tak hingga banyak solusi).`
        }
      ],
      catatanPenting: String.raw`Sebelum menyusun matriks koefisien $A$ dari suatu SPL, pastikan posisi variabel $x$ dan $y$ pada semua persamaan sudah sejajar urutannya di ruas kiri dan konstanta berada di ruas kanan!`
    }
  ],

  contohSoal: [
    {
      id: 'k11-bab4-cs1',
      tingkat: 'Mudah',
      judul: 'Operasi Penjumlahan, Transpose, dan Kesamaan Matriks',
      soal: String.raw`Diketahui matriks $A = \begin{pmatrix} 2x - 1 & 4 \\ 3 & y + 2 \end{pmatrix}$, $B = \begin{pmatrix} 5 & -2 \\ 1 & 3 \end{pmatrix}$, dan $C = \begin{pmatrix} 8 & 4 \\ 2 & -1 \end{pmatrix}$. Jika berlaku $A + B = C^T$, tentukan nilai dari $3x - 2y$!`,
      langkahPembahasan: [
        String.raw`Tentukan transpose dari matriks $C$ dengan mengubah baris menjadi kolom: $C^T = \begin{pmatrix} 8 & 2 \\ 4 & -1 \end{pmatrix}$.`,
        String.raw`Jumlahkan elemen-elemen seletak pada matriks $A$ dan $B$: $A + B = \begin{pmatrix} (2x - 1) + 5 & 4 + (-2) \\ 3 + 1 & (y + 2) + 3 \end{pmatrix} = \begin{pmatrix} 2x + 4 & 2 \\ 4 & y + 5 \end{pmatrix}$.`,
        String.raw`Berdasarkan kesamaan matriks $A + B = C^T$, samakan elemen yang bersesuaian:
- Baris $1$ kolom $1$: $2x + 4 = 8 \implies 2x = 4 \implies x = 2$.
- Baris $2$ kolom $2$: $y + 5 = -1 \implies y = -6$ (elemen lainnya $2 = 2$ dan $4 = 4$ sudah konsisten).`,
        String.raw`Hitung nilai yang diminta: $3x - 2y = 3(2) - 2(-6) = 6 + 12 = 18$.`
      ],
      jawabanAkhir: String.raw`$3x - 2y = 18$`
    },
    {
      id: 'k11-bab4-cs2',
      tingkat: 'Sedang',
      judul: 'Menyelesaikan Persamaan Matriks X . A = B',
      soal: String.raw`Diketahui matriks $A = \begin{pmatrix} 3 & 2 \\ 5 & 4 \end{pmatrix}$ dan $B = \begin{pmatrix} 7 & 6 \\ -1 & 2 \end{pmatrix}$. Tentukan matriks $X$ berordo $2 \times 2$ yang memenuhi persamaan $X \cdot A = B$!`,
      langkahPembahasan: [
        String.raw`Perhatikan posisi matriks $A$ yang berada di sebelah **kanan** $X$. Kalikan kedua ruas dengan $A^{-1}$ dari kanan, sehingga $X = B \cdot A^{-1}$.`,
        String.raw`Hitung determinan dan invers matriks $A$: $\det(A) = (3)(4) - (2)(5) = 12 - 10 = 2$, maka $A^{-1} = \frac{1}{2} \begin{pmatrix} 4 & -2 \\ -5 & 3 \end{pmatrix}$.`,
        String.raw`Kalikan $B$ dengan $A^{-1}$: $X = \begin{pmatrix} 7 & 6 \\ -1 & 2 \end{pmatrix} \cdot \frac{1}{2} \begin{pmatrix} 4 & -2 \\ -5 & 3 \end{pmatrix} = \frac{1}{2} \begin{pmatrix} 7(4) + 6(-5) & 7(-2) + 6(3) \\ (-1)(4) + 2(-5) & (-1)(-2) + 2(3) \end{pmatrix}$.`,
        String.raw`Sederhanakan hasil perkalian: $X = \frac{1}{2} \begin{pmatrix} 28 - 30 & -14 + 18 \\ -4 - 10 & 2 + 6 \end{pmatrix} = \frac{1}{2} \begin{pmatrix} -2 & 4 \\ -14 & 8 \end{pmatrix} = \begin{pmatrix} -1 & 2 \\ -7 & 4 \end{pmatrix}$.`
      ],
      jawabanAkhir: String.raw`$X = \begin{pmatrix} -1 & 2 \\ -7 & 4 \end{pmatrix}$`
    },
    {
      id: 'k11-bab4-cs3',
      tingkat: 'Sulit',
      judul: 'Penerapan Invers Matriks pada Masalah Kontekstual SPL',
      soal: String.raw`Di koperasi sekolah, Rina membeli $3$ buku tulis dan $2$ pulpen seharga $\text{Rp}21.000$, sedangkan Dodi membeli $4$ buku tulis dan $3$ pulpen sejenis seharga $\text{Rp}29.000$. Susunlah persamaan matriks dari permasalahan tersebut, lalu tentukan harga satuan buku tulis dan pulpen menggunakan metode invers matriks!`,
      langkahPembahasan: [
        String.raw`Misalkan harga $1$ buku tulis adalah $x$ dan harga $1$ pulpen adalah $y$. Sistem persamaan linearnya adalah $3x + 2y = 21.000$ dan $4x + 3y = 29.000$.`,
        String.raw`Tuliskan ke dalam bentuk matriks $A X = B$: $\begin{pmatrix} 3 & 2 \\ 4 & 3 \end{pmatrix} \begin{pmatrix} x \\ y \end{pmatrix} = \begin{pmatrix} 21.000 \\ 29.000 \end{pmatrix}$.`,
        String.raw`Hitung determinan dan invers matriks koefisien $A$: $\det(A) = (3)(3) - (2)(4) = 9 - 8 = 1$, sehingga $A^{-1} = \frac{1}{1} \begin{pmatrix} 3 & -2 \\ -4 & 3 \end{pmatrix} = \begin{pmatrix} 3 & -2 \\ -4 & 3 \end{pmatrix}$.`,
        String.raw`Hitung $X = A^{-1}B$: $\begin{pmatrix} x \\ y \end{pmatrix} = \begin{pmatrix} 3 & -2 \\ -4 & 3 \end{pmatrix} \begin{pmatrix} 21.000 \\ 29.000 \end{pmatrix} = \begin{pmatrix} 63.000 - 58.000 \\ -84.000 + 87.000 \end{pmatrix} = \begin{pmatrix} 5.000 \\ 3.000 \end{pmatrix}$.`
      ],
      jawabanAkhir: String.raw`Harga $1$ buku tulis $= \text{Rp}5.000$ dan harga $1$ pulpen $= \text{Rp}3.000$`
    }
  ],

  latihanSoal: [
    {
      id: 'k11-bab4-q1',
      tipe: 'Konseptual',
      tingkat: 'Mudah',
      pertanyaan: String.raw`Diketahui matriks $P$ berordo $3 \times 2$ dan matriks $Q$ berordo $4 \times 3$. Di antara operasi perkalian matriks berikut, yang terdefinisi beserta ordo matriks hasil kalinya yang benar adalah ...`,
      pilihan: [
        String.raw`$P \cdot Q$ dengan ordo hasil $3 \times 3$`,
        String.raw`$Q \cdot P$ dengan ordo hasil $4 \times 2$`,
        String.raw`$P^T \cdot Q$ dengan ordo hasil $2 \times 3$`,
        String.raw`$P \cdot Q^T$ dengan ordo hasil $3 \times 4$`,
        String.raw`$Q^T \cdot P^T$ dengan ordo hasil $3 \times 2$`
      ],
      kunciIndex: 1,
      pembahasan: String.raw`Perkalian dua matriks terdefinisi jika banyak kolom matriks kiri sama dengan banyak baris matriks kanan. Pada $Q_{4 \times 3} \cdot P_{3 \times 2}$, banyak kolom $Q$ adalah $3$ dan banyak baris $P$ adalah $3$ (sama!), sehingga terdefinisi dan menghasilkan matriks baru berordo $4 \times 2$. Keempat opsi lainnya memiliki ukuran tengah yang tidak sama.`
    },
    {
      id: 'k11-bab4-q2',
      tipe: 'Prosedural',
      tingkat: 'Mudah',
      pertanyaan: String.raw`Diketahui matriks $A = \begin{pmatrix} 4 & -1 \\ 2 & 3 \end{pmatrix}$ dan $B = \begin{pmatrix} -2 & 5 \\ 0 & -4 \end{pmatrix}$. Hasil dari $2A - B^T$ adalah ...`,
      pilihan: [
        String.raw`$\begin{pmatrix} 10 & -2 \\ -1 & 10 \end{pmatrix}$`,
        String.raw`$\begin{pmatrix} 10 & -7 \\ 4 & 10 \end{pmatrix}$`,
        String.raw`$\begin{pmatrix} 6 & -2 \\ 9 & 2 \end{pmatrix}$`,
        String.raw`$\begin{pmatrix} 10 & -2 \\ 4 & 2 \end{pmatrix}$`,
        String.raw`$\begin{pmatrix} 6 & -7 \\ -1 & 10 \end{pmatrix}$`
      ],
      kunciIndex: 0,
      pembahasan: String.raw`Hitung $2A = \begin{pmatrix} 8 & -2 \\ 4 & 6 \end{pmatrix}$ dan transpose $B^T = \begin{pmatrix} -2 & 0 \\ 5 & -4 \end{pmatrix}$. Maka $2A - B^T = \begin{pmatrix} 8 - (-2) & -2 - 0 \\ 4 - 5 & 6 - (-4) \end{pmatrix} = \begin{pmatrix} 10 & -2 \\ -1 & 10 \end{pmatrix}$.`
    },
    {
      id: 'k11-bab4-q3',
      tipe: 'Prosedural',
      tingkat: 'Mudah',
      pertanyaan: String.raw`Hasil perkalian matriks $\begin{pmatrix} 2 & -3 \\ 1 & 4 \end{pmatrix} \begin{pmatrix} 3 & 1 & -2 \\ -1 & 2 & 0 \end{pmatrix}$ adalah ...`,
      pilihan: [
        String.raw`$\begin{pmatrix} 3 & -4 & -4 \\ -1 & 9 & -2 \end{pmatrix}$`,
        String.raw`$\begin{pmatrix} 9 & 8 & -4 \\ -1 & 9 & -2 \end{pmatrix}$`,
        String.raw`$\begin{pmatrix} 9 & -4 & -4 \\ -1 & 9 & -2 \end{pmatrix}$`,
        String.raw`$\begin{pmatrix} 9 & -4 & -4 \\ 7 & 9 & -2 \end{pmatrix}$`,
        String.raw`$\begin{pmatrix} 9 & -4 \\ -1 & 9 \\ -4 & -2 \end{pmatrix}$`
      ],
      kunciIndex: 2,
      pembahasan: String.raw`Kalikan baris matriks kiri ($2 \times 2$) dengan kolom matriks kanan ($2 \times 3$):
- Baris 1: $\left(2(3) + (-3)(-1), \;\; 2(1) + (-3)(2), \;\; 2(-2) + (-3)(0)\right) = (9, \; -4, \; -4)$.
- Baris 2: $\left(1(3) + 4(-1), \;\; 1(1) + 4(2), \;\; 1(-2) + 4(0)\right) = (-1, \; 9, \; -2)$.
Diperoleh matriks $\begin{pmatrix} 9 & -4 & -4 \\ -1 & 9 & -2 \end{pmatrix}$.`
    },
    {
      id: 'k11-bab4-q4',
      tipe: 'Prosedural',
      tingkat: 'Sedang',
      pertanyaan: String.raw`Nilai determinan dari matriks berordo $3 \times 3$ berikut: $M = \begin{pmatrix} 2 & 1 & -1 \\ 0 & 3 & 2 \\ 1 & -2 & 4 \end{pmatrix}$ adalah ...`,
      pilihan: [
        String.raw`$15$`,
        String.raw`$21$`,
        String.raw`$27$`,
        String.raw`$37$`,
        String.raw`$41$`
      ],
      kunciIndex: 3,
      pembahasan: String.raw`Gunakan kaidah Sarrus:
- Jumlah hasil kali diagonal utama: $(2)(3)(4) + (1)(2)(1) + (-1)(0)(-2) = 24 + 2 + 0 = 26$.
- Jumlah hasil kali diagonal sekunder: $(-1)(3)(1) + (2)(2)(-2) + (1)(0)(4) = -3 - 8 + 0 = -11$.
Maka $\det(M) = 26 - (-11) = 37$.`
    },
    {
      id: 'k11-bab4-q5',
      tipe: 'Prosedural',
      tingkat: 'Sedang',
      pertanyaan: String.raw`Diketahui matriks $K = \begin{pmatrix} x + 1 & 3 \\ 4 & x - 3 \end{pmatrix}$. Jika matriks $K$ merupakan matriks singular dengan $x > 0$, maka nilai $x$ adalah ...`,
      pilihan: [
        String.raw`$1$`,
        String.raw`$2$`,
        String.raw`$3$`,
        String.raw`$4$`,
        String.raw`$5$`
      ],
      kunciIndex: 4,
      pembahasan: String.raw`Matriks singular adalah matriks yang determinannya bernilai nol: $\det(K) = 0 \implies (x + 1)(x - 3) - (3)(4) = 0 \implies x^2 - 2x - 3 - 12 = 0 \implies x^2 - 2x - 15 = 0 \implies (x - 5)(x + 3) = 0$. Diperoleh $x = 5$ atau $x = -3$; karena diminta $x > 0$, maka $x = 5$.`
    },
    {
      id: 'k11-bab4-q6',
      tipe: 'Prosedural',
      tingkat: 'Sedang',
      pertanyaan: String.raw`Jika matriks $A = \begin{pmatrix} 5 & -3 \\ -3 & 2 \end{pmatrix}$ dan $B = \begin{pmatrix} 2 & 1 \\ 4 & -1 \end{pmatrix}$, maka matriks $X$ yang memenuhi $A \cdot X = B$ adalah ...`,
      pilihan: [
        String.raw`$\begin{pmatrix} 7 & -9 \\ 13 & -14 \end{pmatrix}$`,
        String.raw`$\begin{pmatrix} 16 & -1 \\ 26 & -2 \end{pmatrix}$`,
        String.raw`$\begin{pmatrix} -8 & 5 \\ -14 & 8 \end{pmatrix}$`,
        String.raw`$\begin{pmatrix} 16 & 1 \\ 26 & 2 \end{pmatrix}$`,
        String.raw`$\begin{pmatrix} -2 & -5 \\ 6 & -7 \end{pmatrix}$`
      ],
      kunciIndex: 1,
      pembahasan: String.raw`Karena $A$ berada di sebelah kiri $X$, berlaku $X = A^{-1} \cdot B$. Determinan $A$ adalah $(5)(2) - (-3)(-3) = 10 - 9 = 1$, sehingga $A^{-1} = \begin{pmatrix} 2 & 3 \\ 3 & 5 \end{pmatrix}$. Kalikan $A^{-1}$ dengan $B$: $X = \begin{pmatrix} 2 & 3 \\ 3 & 5 \end{pmatrix} \begin{pmatrix} 2 & 1 \\ 4 & -1 \end{pmatrix} = \begin{pmatrix} 4 + 12 & 2 - 3 \\ 6 + 20 & 3 - 5 \end{pmatrix} = \begin{pmatrix} 16 & -1 \\ 26 & -2 \end{pmatrix}$.`
    },
    {
      id: 'k11-bab4-q7',
      tipe: 'Kontekstual',
      tingkat: 'Sedang',
      pertanyaan: String.raw`Sebuah perusahaan konveksi memiliki dua cabang (Cabang I pada baris 1, Cabang II pada baris 2) yang memproduksi kemeja (kolom 1) dan celana (kolom 2) dengan matriks produksi harian $P = \begin{pmatrix} 120 & 80 \\ 100 & 90 \end{pmatrix}$. Biaya bahan baku per potong disajikan dalam matriks $H = \begin{pmatrix} 50.000 \\ 75.000 \end{pmatrix}$. Operasi matriks yang tepat serta total biaya bahan baku harian Cabang I adalah ...`,
      pilihan: [
        String.raw`$H \cdot P$, dengan biaya Cabang I sebesar $\text{Rp}12.000.000$`,
        String.raw`$P^T \cdot H$, dengan biaya Cabang I sebesar $\text{Rp}13.500.000$`,
        String.raw`$P \cdot H$, dengan biaya Cabang I sebesar $\text{Rp}12.000.000$`,
        String.raw`$P \cdot H$, dengan biaya Cabang I sebesar $\text{Rp}11.750.000$`,
        String.raw`$H^T \cdot P$, dengan biaya Cabang I sebesar $\text{Rp}11.750.000$`
      ],
      kunciIndex: 2,
      pembahasan: String.raw`Kolom matriks $P_{2 \times 2}$ menyatakan jenis pakaian (kemeja, celana) yang bersesuaian dengan baris matriks harga $H_{2 \times 1}$, sehingga operasi yang sesuai adalah $P \cdot H = \begin{pmatrix} 120 & 80 \\ 100 & 90 \end{pmatrix} \begin{pmatrix} 50.000 \\ 75.000 \end{pmatrix} = \begin{pmatrix} 6.000.000 + 6.000.000 \\ 5.000.000 + 6.750.000 \end{pmatrix} = \begin{pmatrix} 12.000.000 \\ 11.750.000 \end{pmatrix}$. Jadi biaya bahan baku harian Cabang I adalah $\text{Rp}12.000.000$.`
    },
    {
      id: 'k11-bab4-q8',
      tipe: 'Penalaran',
      tingkat: 'Sedang',
      pertanyaan: String.raw`Diketahui $A$ dan $B$ adalah matriks persegi berordo $2 \times 2$ dengan $\det(A) = 3$ dan $\det(B) = -4$. Nilai dari $\det\left(2 A^T B^{-1}\right)$ adalah ...`,
      pilihan: [
        String.raw`$-3$`,
        String.raw`$-\frac{3}{2}$`,
        String.raw`$\frac{3}{2}$`,
        String.raw`$3$`,
        String.raw`$-48$`
      ],
      kunciIndex: 0,
      pembahasan: String.raw`Untuk matriks persegi berordo $n = 2$, berlaku sifat $\det(kM) = k^2 \det(M)$, $\det(A^T) = \det(A)$, dan $\det(B^{-1}) = \frac{1}{\det(B)}$. Dengan demikian: $\det\left(2 A^T B^{-1}\right) = 2^2 \cdot \det(A^T) \cdot \det(B^{-1}) = 4 \cdot 3 \cdot \left(\frac{1}{-4}\right) = -3$.`
    },
    {
      id: 'k11-bab4-q9',
      tipe: 'Prosedural',
      tingkat: 'Sulit',
      pertanyaan: String.raw`Dalam penyelesaian sistem persamaan linear $\begin{cases} 2x - 3y = 13 \\ 5x + 2y = 4 \end{cases}$ menggunakan aturan Cramer $y = \frac{D_y}{D}$, nilai determinan $D$ dan $D_y$ berturut-turut adalah ...`,
      pilihan: [
        String.raw`$D = -11$ dan $D_y = -57$`,
        String.raw`$D = 19$ dan $D_y = 38$`,
        String.raw`$D = 19$ dan $D_y = 57$`,
        String.raw`$D = 19$ dan $D_y = -57$`,
        String.raw`$D = -11$ dan $D_y = 33$`
      ],
      kunciIndex: 3,
      pembahasan: String.raw`Determinan matriks koefisien utama adalah $D = \begin{vmatrix} 2 & -3 \\ 5 & 2 \end{vmatrix} = (2)(2) - (-3)(5) = 4 + 15 = 19$. Determinan $D_y$ diperoleh dengan mengganti kolom koefisien $y$ oleh kolom konstanta: $D_y = \begin{vmatrix} 2 & 13 \\ 5 & 4 \end{vmatrix} = (2)(4) - (13)(5) = 8 - 65 = -57$ (menghasilkan $y = \frac{-57}{19} = -3$).`
    },
    {
      id: 'k11-bab4-q10',
      tipe: 'Penalaran',
      tingkat: 'Sulit',
      pertanyaan: String.raw`Diketahui matriks $A = \begin{pmatrix} 1 & 2 \\ 0 & 1 \end{pmatrix}$ dan $A^n$ menyatakan perkalian matriks $A$ sebanyak $n$ faktor. Invers dari matriks $A^{20}$, yakni $\left(A^{20}\right)^{-1}$, adalah ...`,
      pilihan: [
        String.raw`$\begin{pmatrix} 1 & 40 \\ 0 & 1 \end{pmatrix}$`,
        String.raw`$\begin{pmatrix} 1 & -2^{20} \\ 0 & 1 \end{pmatrix}$`,
        String.raw`$\begin{pmatrix} -1 & 40 \\ 0 & -1 \end{pmatrix}$`,
        String.raw`$\begin{pmatrix} 1 & -20 \\ 0 & 1 \end{pmatrix}$`,
        String.raw`$\begin{pmatrix} 1 & -40 \\ 0 & 1 \end{pmatrix}$`
      ],
      kunciIndex: 4,
      pembahasan: String.raw`Amati pola perpangkatan matriks $A$:
$A^2 = \begin{pmatrix} 1 & 2 \\ 0 & 1 \end{pmatrix}\begin{pmatrix} 1 & 2 \\ 0 & 1 \end{pmatrix} = \begin{pmatrix} 1 & 4 \\ 0 & 1 \end{pmatrix}$, dan $A^3 = \begin{pmatrix} 1 & 4 \\ 0 & 1 \end{pmatrix}\begin{pmatrix} 1 & 2 \\ 0 & 1 \end{pmatrix} = \begin{pmatrix} 1 & 6 \\ 0 & 1 \end{pmatrix}$.
Secara umum $A^n = \begin{pmatrix} 1 & 2n \\ 0 & 1 \end{pmatrix}$, sehingga $A^{20} = \begin{pmatrix} 1 & 40 \\ 0 & 1 \end{pmatrix}$. Karena $\det(A^{20}) = (1)(1) - (40)(0) = 1$, inversnya adalah $\left(A^{20}\right)^{-1} = \frac{1}{1}\begin{pmatrix} 1 & -40 \\ 0 & 1 \end{pmatrix} = \begin{pmatrix} 1 & -40 \\ 0 & 1 \end{pmatrix}$.`
    }
  ],

  rangkuman: [
    {
      judul: 'Syarat Perkalian & Sifat Transpose',
      poin: String.raw`Perkalian $A \cdot B$ mensyaratkan banyak kolom $A$ sama dengan banyak baris $B$, bersifat tidak komutatif, dan membalik urutan saat ditranspose.`,
      rumusKunci: String.raw`A_{m \times p} \cdot B_{p \times n} = C_{m \times n}, \qquad (AB)^T = B^T A^T`
    },
    {
      judul: 'Determinan & Invers Matriks 2 x 2',
      poin: String.raw`Matriks persegi memiliki invers jika dan hanya jika determinannya tak nol (nonsingular).`,
      rumusKunci: String.raw`A^{-1} = \frac{1}{ad - bc} \begin{pmatrix} d & -b \\ -c & a \end{pmatrix}, \quad \det(A) = ad - bc \neq 0`
    },
    {
      judul: 'Penyelesaian Persamaan Matriks & SPL',
      poin: String.raw`Kalikan invers dari sisi yang bersesuaian dengan posisi matriks koefisien terhadap matriks variabel $X$.`,
      rumusKunci: String.raw`AX = B \implies X = A^{-1}B \qquad \text{dan} \qquad XA = B \implies X = BA^{-1}`
    }
  ]
};

const bab5 = {
  id: 'k11-bab5',
  grade: 11,
  gradeCategory: 'INTERMEDIATE',
  chapterNumber: 5,
  title: 'Trigonometri Lanjutan',
  subtitle: 'Identitas analitik, rumus sudut majemuk, persamaan & grafik fungsi periodik, serta geometri segitiga',
  icon: '🌊',
  color: '#14b8a6',
  difficulty: 'Lanjutan',
  estimatedMinutes: 70,
  isEnrichment: true,
  curriculumNote: 'Materi Pengayaan / Matematika Tingkat Lanjut untuk penguasaan trigonometri analitik TKA.',
  relatedLevelRange: [57, 60],

  pengantar: {
    ringkasan: String.raw`Di Kelas 10 kita telah mempelajari perbandingan trigonometri pada segitiga siku-siku dan sudut berelasi di empat kuadran. Pada bab **Trigonometri Lanjutan** ini, trigonometri berkembang dari sekadar alat ukur segitiga siku-siku menjadi cabang analisis fungsi periodik dan geometri segitiga sembarang. Kita akan membedah **identitas jumlah-selisih sudut**, **sudut ganda**, teknik menyelesaikan **persamaan trigonometri**, membaca parameter gelombang pada **grafik fungsi sinus, cosinus, dan tangen**, hingga menghitung unsur segitiga sembarang dengan **Aturan Sinus dan Cosinus**.

Topik pengayaan ini sangat strategis untuk persiapan TKA sains-teknik maupun penalaran matematika tingkat lanjut, sekaligus merupakan prasyarat mutlak sebelum mempelajari Limit, Turunan, dan Integral Fungsi Trigonometri di Kelas 12.`,
    aplikasiNyata: [
      {
        judul: 'Pemodelan Pasang Surut Air Laut, Gelombang Suara, dan Listrik AC',
        deskripsi: String.raw`Tegangan arus listrik bolak-balik (AC), sinyal audio musik, serta siklus pasang surut air laut di pelabuhan mengikuti fungsi sinusoidal $y = A\sin(kx + \varphi) + c$ dengan amplitudo dan periode yang presisi.`
      },
      {
        judul: 'Navigasi Kapal/Pesawat & Survei Pemetaan Geodesi',
        deskripsi: String.raw`Sistem navigasi maritim, penerbangan, dan triangulasi satelit menggunakan Aturan Sinus dan Aturan Cosinus untuk menghitung jarak serta haluan antar titik di permukaan bumi yang membentuk segitiga sembarang.`
      }
    ]
  },

  tujuanPembelajaran: [
    String.raw`Membuktikan dan menyederhanakan ekspresi aljabar-trigonometri menggunakan identitas dasar dan identitas Pythagoras.`,
    String.raw`Menerapkan rumus jumlah dan selisih dua sudut serta rumus sudut ganda untuk menghitung nilai eksak dan menyederhanakan bentuk trigonometri.`,
    String.raw`Menentukan himpunan penyelesaian persamaan trigonometri dasar maupun bentuk kuadrat pada suatu interval tertutup.`,
    String.raw`Menganalisis amplitudo, periode, pergeseran fase, nilai maksimum-minimum, dan asimtot dari grafik fungsi sinus, cosinus, serta tangen.`,
    String.raw`Menyelesaikan masalah geometri dan navigasi pada segitiga sembarang menggunakan Aturan Sinus, Aturan Cosinus, dan rumus luas segitiga trigonometri.`
  ],

  subbab: [
    {
      id: 'k11-bab5-s1',
      judul: '1. Identitas Trigonometri Dasar dan Pythagoras',
      materi: String.raw`**Identitas trigonometri** adalah kesamaan yang memuat fungsi-fungsi trigonometri dan bernilai benar untuk setiap nilai sudut dalam daerah asalnya. Fondasi seluruh manipulasi trigonometri analitik bertumpu pada tiga kelompok identitas dasar:
1. **Identitas Kebalikan**: $\csc\theta = \frac{1}{\sin\theta}$, $\sec\theta = \frac{1}{\cos\theta}$, dan $\cot\theta = \frac{1}{\tan\theta}$.
2. **Identitas Hasil Bagi**: $\tan\theta = \frac{\sin\theta}{\cos\theta}$ dan $\cot\theta = \frac{\cos\theta}{\sin\theta}$.
3. **Identitas Pythagoras**: Diturunkan langsung dari persamaan lingkaran satuan $x^2 + y^2 = 1$ dengan $x = \cos\theta$ dan $y = \sin\theta$.

Strategi efektif membuktikan atau menyederhanakan identitas adalah mengubah semua fungsi ($\tan, \sec, \csc, \cot$) ke dalam bentuk $\sin$ dan $\cos$, menyamakan penyebut pecahan, atau memanfaatkan pemfaktoran selisih dua kuadrat seperti $1 - \cos^2\theta = (1 - \cos\theta)(1 + \cos\theta) = \sin^2\theta$.`,
      rumus: [
        {
          nama: 'Tiga Identitas Pythagoras Trigonometri',
          formula: String.raw`\sin^2\theta + \cos^2\theta = 1, \qquad 1 + \tan^2\theta = \sec^2\theta, \qquad 1 + \cot^2\theta = \csc^2\theta`,
          keterangan: String.raw`Identitas kedua dan ketiga diperoleh dengan membagi $\sin^2\theta + \cos^2\theta = 1$ berturut-turut dengan $\cos^2\theta$ dan $\sin^2\theta$.`
        }
      ],
      catatanPenting: String.raw`Ingat bahwa penulisan $\sin^2\theta$ merupakan singkatan baku untuk $(\sin\theta)^2$, **bukan** $\sin(\theta^2)$! Selain itu, $\sin^2\theta + \cos^2\theta = 1$ hanya berlaku jika **sudut keduanya persis sama**.`
    },
    {
      id: 'k11-bab5-s2',
      judul: '2. Identitas Jumlah dan Selisih Dua Sudut',
      materi: String.raw`Fungsi trigonometri bukanlah operator linear, sehingga $\sin(\alpha + \beta) \neq \sin\alpha + \sin\beta$! Untuk menghitung nilai eksak sudut non-istimewa yang dapat dinyatakan sebagai jumlah atau selisih sudut istimewa (seperti $15^\circ = 45^\circ - 30^\circ$, $75^\circ = 45^\circ + 30^\circ$, atau $105^\circ = 60^\circ + 45^\circ$), kita menggunakan **rumus jumlah dan selisih dua sudut**.

Pola penghafalan cepat:
- Pada **sinus**: fungsinya bergantian ($\sin\cos \pm \cos\sin$) dan tanda operasinya **searah** ($+$ tetap $+$, $-$ tetap $-$).
- Pada **cosinus**: fungsinya mengelompok sejenis ($\cos\cos \mp \sin\sin$) dan tanda operasinya **berlawanan** ($+$ menjadi $-$, $-$ menjadi $+$).`,
      rumus: [
        {
          nama: 'Jumlah dan Selisih Sudut untuk Sinus & Cosinus',
          formula: String.raw`\sin(\alpha \pm \beta) = \sin\alpha\cos\beta \pm \cos\alpha\sin\beta, \qquad \cos(\alpha \pm \beta) = \cos\alpha\cos\beta \mp \sin\alpha\sin\beta`,
          keterangan: String.raw`Perhatikan tanda $\mp$ pada rumus cosinus: $\cos(\alpha + \beta) = \cos\alpha\cos\beta - \sin\alpha\sin\beta$ dan $\cos(\alpha - \beta) = \cos\alpha\cos\beta + \sin\alpha\sin\beta$.`
        },
        {
          nama: 'Jumlah dan Selisih Sudut untuk Tangen',
          formula: String.raw`\tan(\alpha + \beta) = \frac{\tan\alpha + \tan\beta}{1 - \tan\alpha\tan\beta}, \qquad \tan(\alpha - \beta) = \frac{\tan\alpha - \tan\beta}{1 + \tan\alpha\tan\beta}`,
          keterangan: String.raw`Tanda pada pembilang mengikuti tanda sudut, sedangkan tanda pada penyebut berlawanan.`
        }
      ],
      catatanPenting: String.raw`Sebelum memasukkan nilai $\sin\alpha$ atau $\cos\alpha$ yang dicari dari segitiga siku-siku bantu, **wajib periksa letak kuadran sudutnya** untuk menentukan tanda positif atau negatif (Kuadran I: Semua $+$; Kuadran II: $\sin +$; Kuadran III: $\tan +$; Kuadran IV: $\cos +$).`
    },
    {
      id: 'k11-bab5-s3',
      judul: '3. Rumus Sudut Ganda (Sudut Rangkap)',
      materi: String.raw`Dengan mensubstitusikan $\beta = \alpha$ ke dalam rumus jumlah dua sudut $\sin(\alpha + \beta)$, $\cos(\alpha + \beta)$, dan $\tan(\alpha + \beta)$, kita memperoleh **rumus sudut ganda** ($2\alpha$).

Khusus untuk $\cos 2\alpha$, terdapat **tiga bentuk ekuivalen** karena kita dapat mengganti $\sin^2\alpha = 1 - \cos^2\alpha$ atau $\cos^2\alpha = 1 - \sin^2\alpha$. Ketiga bentuk $\cos 2\alpha$ ini sangat sering dipakai untuk mengubah persamaan trigonometri sudut campuran menjadi persamaan kuadrat dalam satu fungsi saja, maupun untuk menurunkan pangkat kuadrat ($\sin^2\alpha = \frac{1 - \cos 2\alpha}{2}$ dan $\cos^2\alpha = \frac{1 + \cos 2\alpha}{2}$).`,
      rumus: [
        {
          nama: 'Rumus Sinus dan Tangen Sudut Ganda',
          formula: String.raw`\sin 2\alpha = 2\sin\alpha\cos\alpha, \qquad \tan 2\alpha = \frac{2\tan\alpha}{1 - \tan^2\alpha}`,
          keterangan: String.raw`Bentuk perkalian $\sin\alpha\cos\alpha$ juga dapat ditulis sebagai $\frac{1}{2}\sin 2\alpha$.`
        },
        {
          nama: 'Tiga Bentuk Rumus Cosinus Sudut Ganda',
          formula: String.raw`\cos 2\alpha = \cos^2\alpha - \sin^2\alpha = 2\cos^2\alpha - 1 = 1 - 2\sin^2\alpha`,
          keterangan: String.raw`Pilih $2\cos^2\alpha - 1$ jika ingin menyamakan fungsi ke $\cos\alpha$, atau pilih $1 - 2\sin^2\alpha$ jika ingin menyamakan fungsi ke $\sin\alpha$.`
        }
      ],
      catatanPenting: String.raw`Trik cepat soal TKA: jika diketahui nilai $(\sin x + \cos x) = p$ atau $(\sin x - \cos x) = p$, langsung **kuadratkan kedua ruas**! Karena $(\sin x \pm \cos x)^2 = \sin^2 x + \cos^2 x \pm 2\sin x \cos x = 1 \pm \sin 2x$, nilai $\sin 2x$ langsung ditemukan dalam satu langkah.`
    },
    {
      id: 'k11-bab5-s4',
      judul: '4. Persamaan Trigonometri',
      materi: String.raw`Karena fungsi trigonometri bersifat periodik (berulang setiap satu putaran $360^\circ = 2\pi\text{ rad}$ untuk $\sin$ dan $\cos$, serta setiap setengah putaran $180^\circ = \pi\text{ rad}$ untuk $\tan$), persamaan trigonometri umumnya memiliki banyak penyelesaian yang diindeks oleh bilangan bulat $k \in \mathbb{Z}$, lalu disaring sesuai batas interval yang diminta soal:
1. **Persamaan Sinus ($\sin x = \sin\alpha$)**: Memiliki dua cabang solusi (di Kuadran I & II bila $\sin\alpha > 0$).
2. **Persamaan Cosinus ($\cos x = \cos\alpha$)**: Memiliki dua cabang solusi simetris $\pm\alpha$ (di Kuadran I & IV bila $\cos\alpha > 0$).
3. **Persamaan Tangen ($\tan x = \tan\alpha$)**: Cukup satu cabang solusi dengan periode $180^\circ$ ($\pi$).
4. **Persamaan Kuadrat Trigonometri**: Samakan jenis fungsi trigonometrinya menggunakan identitas Pythagoras atau sudut ganda, misalkan $p = \sin x$ (dengan syarat $-1 \le p \le 1$), faktorkan, lalu selesaikan masing-masing persamaan dasar.`,
      rumus: [
        {
          nama: 'Rumus Penyelesaian Persamaan Trigonometri Dasar (Derajat)',
          formula: String.raw`\begin{aligned} \sin x = \sin\alpha &\iff x = \alpha + k \cdot 360^\circ \;\;\text{atau}\;\; x = (180^\circ - \alpha) + k \cdot 360^\circ \\ \cos x = \cos\alpha &\iff x = \alpha + k \cdot 360^\circ \;\;\text{atau}\;\; x = -\alpha + k \cdot 360^\circ \\ \tan x = \tan\alpha &\iff x = \alpha + k \cdot 180^\circ, \quad k \in \mathbb{Z} \end{aligned}`,
          keterangan: String.raw`Dalam satuan radian, ganti $180^\circ$ dengan $\pi$ dan ganti $360^\circ$ dengan $2\pi$.`
        }
      ],
      catatanPenting: String.raw`Apabila koefisien variabel $x$ bukan $1$, misalnya $\sin(2x - 30^\circ) = \sin 30^\circ$, **jangan membagi $360^\circ$ di awal sebelum memisahkan kedua cabang**! Tulis lengkap $2x - 30^\circ = 30^\circ + k \cdot 360^\circ \implies x = 30^\circ + k \cdot 180^\circ$ agar tidak ada akar yang terlewat.`
    },
    {
      id: 'k11-bab5-s5',
      judul: '5. Grafik Fungsi Sinus, Cosinus, dan Tangen',
      materi: String.raw`Perhatikan bentuk umum gelombang sinusoidal $y = A\sin(k(x - \alpha)) + c$ dan $y = A\cos(k(x - \alpha)) + c$:
- **Grafik Dasar $y = \sin x$**: Dimulai dari titik asal $(0, 0)$, naik mencapai puncak $(90^\circ, 1)$, memotong sumbu-$X$ di $(180^\circ, 0)$, turun ke lembah $(270^\circ, -1)$, dan kembali ke $(360^\circ, 0)$.
- **Grafik Dasar $y = \cos x$**: Dimulai dari titik puncak $(0, 1)$, turun memotong sumbu-$X$ di $(90^\circ, 0)$, mencapai lembah $(180^\circ, -1)$, kembali memotong di $(270^\circ, 0)$, dan kembali ke puncak $(360^\circ, 1)$ (identik dengan grafik $\sin x$ yang digeser $90^\circ$ ke kiri).
- **Amplitudo ($|A|$)**: Simpangan maksimum dari garis keseimbangan $y = c$ (selalu bernilai positif!). Nilai maksimum fungsi adalah $y_{\text{maks}} = |A| + c$ dan nilai minimumnya $y_{\text{min}} = -|A| + c$.
- **Periode ($T$)**: Panjang satu gelombang penuh. Untuk sinus dan cosinus $T = \frac{2\pi}{|k|} = \frac{360^\circ}{|k|}$.
- **Grafik Fungsi Tangen $y = A\tan(k(x - \alpha)) + c$**: Tidak memiliki amplitudo maupun nilai maksimum/minimum karena nilainya membentang dari $-\infty$ hingga $+\infty$. Periodenya adalah setengah dari sinus/cosinus, yaitu $T = \frac{\pi}{|k|} = \frac{180^\circ}{|k|}$, serta memiliki garis **asimtot tegak** setiap kali argumen tangen bernilai $\frac{\pi}{2} + n\pi$ ($n \in \mathbb{Z}$).`,
      rumus: [
        {
          nama: 'Amplitudo, Periode, dan Nilai Ekstrem Fungsi Sinus & Cosinus',
          formula: String.raw`\text{Amplitudo} = |A|, \quad T_{\sin,\cos} = \frac{2\pi}{|k|}, \quad y_{\text{maks}} = |A| + c, \quad y_{\text{min}} = -|A| + c`,
          keterangan: String.raw`Berlaku untuk $y = A\sin(kx + \varphi) + c$ dan $y = A\cos(kx + \varphi) + c$ dengan $k \neq 0$.`
        },
        {
          nama: 'Periode dan Asimtot Tegak Fungsi Tangen y = A tan(kx)',
          formula: String.raw`T_{\tan} = \frac{\pi}{|k|}, \qquad \text{Asimtot Tegak: } kx = \frac{\pi}{2} + n\pi, \; n \in \mathbb{Z}`,
          keterangan: String.raw`Pada asimtot tegak, nilai $\cos(kx) = 0$ sehingga $\tan(kx)$ tidak terdefinisi.`
        }
      ],
      catatanPenting: String.raw`Jika fungsi ditulis $y = -3\cos(2x) + 4$, amplitudonya adalah $|-3| = 3$ (**bukan** $-3$!), dan nilai maksimumnya tetap $|A| + c = 3 + 4 = 7$ (tercapai saat $\cos(2x) = -1$).`
    },
    {
      id: 'k11-bab5-s6',
      judul: '6. Aturan Sinus, Aturan Cosinus, dan Luas Segitiga',
      materi: String.raw`Pada segitiga sembarang $\triangle ABC$ dengan panjang sisi $a, b, c$ berturut-turut di hadapan sudut $A, B, C$:
1. **Aturan Sinus**: Digunakan apabila diketahui pasangan **sisi dan sudut yang saling berhadapan** (kasus Sudut-Sudut-Sisi / Sisi-Sudut-Sudut, atau Sisi-Sisi-Sudut). Perbandingan ini juga sama dengan diameter lingkaran luar segitiga ($2R$).
2. **Aturan Cosinus**: Perluasan Teorema Pythagoras untuk segitiga sembarang. Digunakan apabila diketahui **dua sisi dan satu sudut apit** (Sisi-Sudut-Sisi) untuk mencari sisi ketiga, atau diketahui **ketiga panjang sisi** (Sisi-Sisi-Sisi) untuk mencari besar salah satu sudut.
3. **Luas Segitiga Trigonometri**: Setengah dari hasil kali dua sisi dikalikan sinus sudut yang diapit oleh kedua sisi tersebut.`,
      rumus: [
        {
          nama: 'Aturan Sinus',
          formula: String.raw`\frac{a}{\sin A} = \frac{b}{\sin B} = \frac{c}{\sin C} = 2R`,
          keterangan: String.raw`Dengan $R$ adalah jari-jari lingkaran luar $\triangle ABC$.`
        },
        {
          nama: 'Aturan Cosinus',
          formula: String.raw`c^2 = a^2 + b^2 - 2ab\cos C \quad \iff \quad \cos C = \frac{a^2 + b^2 - c^2}{2ab}`,
          keterangan: String.raw`Rumus siklik serupa berlaku untuk $a^2 = b^2 + c^2 - 2bc\cos A$ dan $b^2 = a^2 + c^2 - 2ac\cos B$.`
        },
        {
          nama: 'Luas Segitiga dengan Dua Sisi dan Satu Sudut Apit',
          formula: String.raw`L = \frac{1}{2} ab \sin C = \frac{1}{2} bc \sin A = \frac{1}{2} ac \sin B`,
          keterangan: String.raw`Jika sudut apit $C = 90^\circ$, maka $\sin 90^\circ = 1$ sehingga kembali ke rumus klasik $\frac{1}{2} \cdot \text{alas} \cdot \text{tinggi}$.`
        }
      ],
      catatanPenting: String.raw`Pada soal navigasi dengan **jurusan tiga angka** (misal $040^\circ$ dan $100^\circ$), sudut diukur searah jarum jam dari arah Utara ($000^\circ$), sehingga sudut apit di antara kedua lintasan yang berangkat dari titik yang sama adalah selisih kedua jurusan tersebut ($100^\circ - 40^\circ = 60^\circ$).`
    }
  ],

  contohSoal: [
    {
      id: 'k11-bab5-cs1',
      tingkat: 'Mudah',
      judul: 'Menghitung Selisih Dua Sudut dan Sudut Ganda di Berbagai Kuadran',
      soal: String.raw`Diketahui $\sin\alpha = \frac{3}{5}$ dengan $\alpha$ sudut tumpul (Kuadran II), dan $\cos\beta = \frac{12}{13}$ dengan $\beta$ sudut lancip (Kuadran I). Tentukan nilai eksak dari $\cos(\alpha - \beta)$ dan $\sin 2\alpha$!`,
      langkahPembahasan: [
        String.raw`Cari $\cos\alpha$: dari tripel Pythagoras $3$-$4$-$5$ dan $\alpha$ di Kuadran II ($\cos < 0$), diperoleh $\cos\alpha = -\sqrt{1 - \left(\frac{3}{5}\right)^2} = -\frac{4}{5}$.`,
        String.raw`Cari $\sin\beta$: dari tripel Pythagoras $5$-$12$-$13$ dan $\beta$ di Kuadran I ($\sin > 0$), diperoleh $\sin\beta = +\sqrt{1 - \left(\frac{12}{13}\right)^2} = \frac{5}{13}$.`,
        String.raw`Gunakan rumus selisih cosinus: $\cos(\alpha - \beta) = \cos\alpha\cos\beta + \sin\alpha\sin\beta = \left(-\frac{4}{5}\right)\left(\frac{12}{13}\right) + \left(\frac{3}{5}\right)\left(\frac{5}{13}\right) = -\frac{48}{65} + \frac{15}{65} = -\frac{33}{65}$.`,
        String.raw`Gunakan rumus sinus sudut ganda: $\sin 2\alpha = 2\sin\alpha\cos\alpha = 2\left(\frac{3}{5}\right)\left(-\frac{4}{5}\right) = -\frac{24}{25}$.`
      ],
      jawabanAkhir: String.raw`$\cos(\alpha - \beta) = -\frac{33}{65}$ dan $\sin 2\alpha = -\frac{24}{25}$`
    },
    {
      id: 'k11-bab5-cs2',
      tingkat: 'Sedang',
      judul: 'Menyelesaikan Persamaan Trigonometri Bentuk Kuadrat',
      soal: String.raw`Tentukan himpunan penyelesaian dari persamaan $2\cos^2 x - \cos x - 1 = 0$ pada interval $0^\circ \le x \le 360^\circ$!`,
      langkahPembahasan: [
        String.raw`Misalkan $p = \cos x$, sehingga persamaan menjadi persamaan kuadrat $2p^2 - p - 1 = 0$.`,
        String.raw`Faktorkan persamaan kuadrat tersebut: $(2p + 1)(p - 1) = 0$, diperoleh $p = -\frac{1}{2}$ atau $p = 1$ (keduanya berada dalam rentang $[-1, 1]$).`,
        String.raw`Selesaikan cabang pertama $\cos x = -\frac{1}{2} = \cos 120^\circ$ pada $0^\circ \le x \le 360^\circ$:
- $x = 120^\circ + k \cdot 360^\circ \implies x = 120^\circ$ (untuk $k = 0$).
- $x = -120^\circ + k \cdot 360^\circ \implies x = 240^\circ$ (untuk $k = 1$).`,
        String.raw`Selesaikan cabang kedua $\cos x = 1 = \cos 0^\circ$ pada $0^\circ \le x \le 360^\circ$: diperoleh $x = 0^\circ$ (untuk $k = 0$) dan $x = 360^\circ$ (untuk $k = 1$).`
      ],
      jawabanAkhir: String.raw`$\text{HP} = \{0^\circ, 120^\circ, 240^\circ, 360^\circ\}$`
    },
    {
      id: 'k11-bab5-cs3',
      tingkat: 'Sulit',
      judul: 'Aplikasi Aturan Cosinus dan Luas Segitiga pada Navigasi Kapal',
      soal: String.raw`Dua kapal laut berangkat bersamaan dari pelabuhan $P$. Kapal A berlayar dengan jurusan tiga angka $040^\circ$ pada kecepatan tetap $10\text{ km/jam}$, sedangkan Kapal B berlayar dengan jurusan tiga angka $100^\circ$ pada kecepatan tetap $16\text{ km/jam}$. Hitunglah jarak antara kedua kapal setelah berlayar selama $1{,}5\text{ jam}$, serta luas daerah segitiga yang dibentuk oleh pelabuhan $P$ dan posisi kedua kapal saat itu!`,
      langkahPembahasan: [
        String.raw`Hitung jarak tempuh masing-masing kapal dari pelabuhan $P$ setelah $1{,}5\text{ jam}$: $PA = 10 \times 1{,}5 = 15\text{ km}$ dan $PB = 16 \times 1{,}5 = 24\text{ km}$.`,
        String.raw`Tentukan sudut apit di pelabuhan $P$: selisih jurusan kedua kapal adalah $\angle APB = 100^\circ - 40^\circ = 60^\circ$.`,
        String.raw`Terapkan Aturan Cosinus pada $\triangle PAB$ untuk menghitung jarak $AB$:
$AB^2 = PA^2 + PB^2 - 2 \cdot PA \cdot PB \cdot \cos 60^\circ = 15^2 + 24^2 - 2(15)(24)\left(\frac{1}{2}\right) = 225 + 576 - 360 = 441$.
Diperoleh $AB = \sqrt{441} = 21\text{ km}$.`,
        String.raw`Hitung luas segitiga $\triangle PAB$: $L = \frac{1}{2} \cdot PA \cdot PB \cdot \sin 60^\circ = \frac{1}{2} (15)(24)\left(\frac{1}{2}\sqrt{3}\right) = 90\sqrt{3}\text{ km}^2$.`
      ],
      jawabanAkhir: String.raw`Jarak kedua kapal $= 21\text{ km}$ dan luas segitiga $= 90\sqrt{3}\text{ km}^2$`
    }
  ],

  latihanSoal: [
    {
      id: 'k11-bab5-q1',
      tipe: 'Konseptual',
      tingkat: 'Mudah',
      pertanyaan: String.raw`Untuk $\sin x \neq 0$ dan $\cos x \neq 0$, bentuk paling sederhana dari ekspresi trigonometri $\frac{1 - \cos^2 x}{\sin x \cdot \cos x}$ adalah ...`,
      pilihan: [
        String.raw`$\sin x$`,
        String.raw`$\cos x$`,
        String.raw`$\tan x$`,
        String.raw`$\cot x$`,
        String.raw`$\sec x$`
      ],
      kunciIndex: 2,
      pembahasan: String.raw`Dari identitas Pythagoras $\sin^2 x + \cos^2 x = 1$, diperoleh $1 - \cos^2 x = \sin^2 x$. Substitusikan ke pembilang: $\frac{\sin^2 x}{\sin x \cdot \cos x} = \frac{\sin x}{\cos x} = \tan x$.`
    },
    {
      id: 'k11-bab5-q2',
      tipe: 'Prosedural',
      tingkat: 'Mudah',
      pertanyaan: String.raw`Nilai eksak dari $\sin 75^\circ$ adalah ...`,
      pilihan: [
        String.raw`$\frac{1}{4}(\sqrt{6} + \sqrt{2})$`,
        String.raw`$\frac{1}{4}(\sqrt{6} - \sqrt{2})$`,
        String.raw`$\frac{1}{2}(\sqrt{3} + \sqrt{2})$`,
        String.raw`$\frac{1}{4}(\sqrt{3} + 1)$`,
        String.raw`$2 - \sqrt{3}$`
      ],
      kunciIndex: 0,
      pembahasan: String.raw`Uraikan $75^\circ = 45^\circ + 30^\circ$: $\sin(45^\circ + 30^\circ) = \sin 45^\circ \cos 30^\circ + \cos 45^\circ \sin 30^\circ = \left(\frac{1}{2}\sqrt{2}\right)\left(\frac{1}{2}\sqrt{3}\right) + \left(\frac{1}{2}\sqrt{2}\right)\left(\frac{1}{2}\right) = \frac{1}{4}\sqrt{6} + \frac{1}{4}\sqrt{2} = \frac{1}{4}(\sqrt{6} + \sqrt{2})$.`
    },
    {
      id: 'k11-bab5-q3',
      tipe: 'Konseptual',
      tingkat: 'Mudah',
      pertanyaan: String.raw`Amplitudo, periode, dan nilai maksimum dari grafik fungsi trigonometri $f(x) = -3\cos\left(2x - \frac{\pi}{3}\right) + 4$ berturut-turut adalah ...`,
      pilihan: [
        String.raw`$-3, \;\; \pi, \;\; \text{dan } 7$`,
        String.raw`$3, \;\; 2\pi, \;\; \text{dan } 7$`,
        String.raw`$3, \;\; \pi, \;\; \text{dan } 1$`,
        String.raw`$3, \;\; \pi, \;\; \text{dan } 7$`,
        String.raw`$4, \;\; \frac{\pi}{2}, \;\; \text{dan } 7$`
      ],
      kunciIndex: 3,
      pembahasan: String.raw`Pada $f(x) = A\cos(kx + \varphi) + c$ dengan $A = -3, k = 2, c = 4$:
- Amplitudo selalu tak negatif: $|A| = |-3| = 3$.
- Periode fungsi cosinus: $T = \frac{2\pi}{|k|} = \frac{2\pi}{2} = \pi$.
- Nilai maksimum tercapai saat $\cos\left(2x - \frac{\pi}{3}\right) = -1$, yakni $y_{\text{maks}} = (-3)(-1) + 4 = 7$ (atau $|A| + c = 3 + 4 = 7$).`
    },
    {
      id: 'k11-bab5-q4',
      tipe: 'Konseptual',
      tingkat: 'Mudah',
      pertanyaan: String.raw`Periode dan persamaan salah satu garis asimtot tegak dari grafik fungsi $y = \tan(2x)$ adalah ...`,
      pilihan: [
        String.raw`Periode $\pi$ dan asimtot tegak $x = \frac{\pi}{2}$`,
        String.raw`Periode $\frac{\pi}{2}$ dan asimtot tegak $x = \frac{\pi}{4}$`,
        String.raw`Periode $\frac{\pi}{2}$ dan asimtot tegak $x = \frac{\pi}{2}$`,
        String.raw`Periode $2\pi$ dan asimtot tegak $x = \frac{\pi}{4}$`,
        String.raw`Periode $\pi$ dan asimtot tegak $x = \frac{\pi}{4}$`
      ],
      kunciIndex: 1,
      pembahasan: String.raw`Periode dasar fungsi tangen adalah $\pi$, sehingga periode $y = \tan(2x)$ adalah $T = \frac{\pi}{2}$. Asimtot tegak terjadi ketika $2x = \frac{\pi}{2} + n\pi \implies x = \frac{\pi}{4} + n\frac{\pi}{2}$ ($n \in \mathbb{Z}$). Untuk $n = 0$, diperoleh salah satu asimtot tegaknya $x = \frac{\pi}{4}$.`
    },
    {
      id: 'k11-bab5-q5',
      tipe: 'Prosedural',
      tingkat: 'Sedang',
      pertanyaan: String.raw`Diketahui $\alpha$ dan $\beta$ adalah dua sudut lancip yang memenuhi $\tan\alpha = \frac{1}{2}$ dan $\tan\beta = \frac{1}{3}$. Besar sudut $(\alpha + \beta)$ adalah ...`,
      pilihan: [
        String.raw`$30^\circ$`,
        String.raw`$45^\circ$`,
        String.raw`$60^\circ$`,
        String.raw`$75^\circ$`,
        String.raw`$135^\circ$`
      ],
      kunciIndex: 1,
      pembahasan: String.raw`Hitung $\tan(\alpha + \beta) = \frac{\tan\alpha + \tan\beta}{1 - \tan\alpha\tan\beta} = \frac{\frac{1}{2} + \frac{1}{3}}{1 - \left(\frac{1}{2}\right)\left(\frac{1}{3}\right)} = \frac{\frac{5}{6}}{1 - \frac{1}{6}} = \frac{\frac{5}{6}}{\frac{5}{6}} = 1$. Karena $\tan\alpha < 1$ dan $\tan\beta < 1$ pada sudut lancip, masing-masing kurang dari $45^\circ$ sehingga $0^\circ < \alpha + \beta < 90^\circ$. Maka $\alpha + \beta = 45^\circ$.`
    },
    {
      id: 'k11-bab5-q6',
      tipe: 'Prosedural',
      tingkat: 'Sedang',
      pertanyaan: String.raw`Jika diketahui $\sin x - \cos x = \frac{1}{3}$, maka nilai dari $\sin 2x$ adalah ...`,
      pilihan: [
        String.raw`$\frac{1}{9}$`,
        String.raw`$\frac{2}{3}$`,
        String.raw`$\frac{4}{9}$`,
        String.raw`$\frac{7}{9}$`,
        String.raw`$\frac{8}{9}$`
      ],
      kunciIndex: 4,
      pembahasan: String.raw`Kuadratkan kedua ruas persamaan $\sin x - \cos x = \frac{1}{3}$: $(\sin x - \cos x)^2 = \left(\frac{1}{3}\right)^2 \implies \sin^2 x - 2\sin x \cos x + \cos^2 x = \frac{1}{9}$. Gunakan identitas $\sin^2 x + \cos^2 x = 1$ dan $2\sin x \cos x = \sin 2x$: $1 - \sin 2x = \frac{1}{9} \implies \sin 2x = 1 - \frac{1}{9} = \frac{8}{9}$.`
    },
    {
      id: 'k11-bab5-q7',
      tipe: 'Prosedural',
      tingkat: 'Sedang',
      pertanyaan: String.raw`Banyak penyelesaian dari persamaan trigonometri $\sin(2x - 30^\circ) = \frac{1}{2}$ pada interval $0^\circ \le x \le 360^\circ$ adalah ...`,
      pilihan: [
        String.raw`$2$ penyelesaian`,
        String.raw`$3$ penyelesaian`,
        String.raw`$4$ penyelesaian`,
        String.raw`$5$ penyelesaian`,
        String.raw`$6$ penyelesaian`
      ],
      kunciIndex: 2,
      pembahasan: String.raw`Tulis $\sin(2x - 30^\circ) = \sin 30^\circ$:
1) Cabang I: $2x - 30^\circ = 30^\circ + k \cdot 360^\circ \implies x = 30^\circ + k \cdot 180^\circ$. Untuk $k = 0, 1$ diperoleh $x = 30^\circ$ dan $x = 210^\circ$.
2) Cabang II: $2x - 30^\circ = (180^\circ - 30^\circ) + k \cdot 360^\circ \implies 2x = 180^\circ + k \cdot 360^\circ \implies x = 90^\circ + k \cdot 180^\circ$. Untuk $k = 0, 1$ diperoleh $x = 90^\circ$ dan $x = 270^\circ$.
Seluruhnya terdapat $4$ penyelesaian berbeda: $\{30^\circ, 90^\circ, 210^\circ, 270^\circ\}$.`
    },
    {
      id: 'k11-bab5-q8',
      tipe: 'Prosedural',
      tingkat: 'Sedang',
      pertanyaan: String.raw`Pada segitiga $\triangle ABC$, diketahui panjang sisi $BC = 8\sqrt{2}\text{ cm}$, besar $\angle A = 45^\circ$, dan besar $\angle B = 60^\circ$. Panjang sisi $AC$ adalah ...`,
      pilihan: [
        String.raw`$8\sqrt{3}\text{ cm}$`,
        String.raw`$8\text{ cm}$`,
        String.raw`$4\sqrt{6}\text{ cm}$`,
        String.raw`$16\text{ cm}$`,
        String.raw`$16\sqrt{3}\text{ cm}$`
      ],
      kunciIndex: 0,
      pembahasan: String.raw`Berdasarkan Aturan Sinus: $\frac{BC}{\sin A} = \frac{AC}{\sin B} \implies \frac{8\sqrt{2}}{\sin 45^\circ} = \frac{AC}{\sin 60^\circ}$. Substitusikan $\sin 45^\circ = \frac{1}{2}\sqrt{2}$ dan $\sin 60^\circ = \frac{1}{2}\sqrt{3}$: $\frac{8\sqrt{2}}{\frac{1}{2}\sqrt{2}} = \frac{AC}{\frac{1}{2}\sqrt{3}} \implies 16 = \frac{AC}{\frac{1}{2}\sqrt{3}} \implies AC = 16 \cdot \frac{1}{2}\sqrt{3} = 8\sqrt{3}\text{ cm}$.`
    },
    {
      id: 'k11-bab5-q9',
      tipe: 'Penalaran',
      tingkat: 'Sulit',
      pertanyaan: String.raw`Diketahui segitiga $\triangle PQR$ memiliki panjang sisi $PQ = 5\text{ cm}$, $QR = 7\text{ cm}$, dan $PR = 8\text{ cm}$. Besar sudut $\angle QPR$ adalah ...`,
      pilihan: [
        String.raw`$30^\circ$`,
        String.raw`$45^\circ$`,
        String.raw`$53^\circ$`,
        String.raw`$60^\circ$`,
        String.raw`$120^\circ$`
      ],
      kunciIndex: 3,
      pembahasan: String.raw`Sudut $\angle QPR$ (sudut $P$) diapit oleh sisi $PQ = 5\text{ cm}$ dan $PR = 8\text{ cm}$ serta berhadapan dengan sisi $QR = 7\text{ cm}$. Terapkan Aturan Cosinus:
$\cos P = \frac{PQ^2 + PR^2 - QR^2}{2 \cdot PQ \cdot PR} = \frac{5^2 + 8^2 - 7^2}{2(5)(8)} = \frac{25 + 64 - 49}{80} = \frac{40}{80} = \frac{1}{2}$.
Karena $0^\circ < P < 180^\circ$, maka besar $\angle QPR = 60^\circ$.`
    },
    {
      id: 'k11-bab5-q10',
      tipe: 'Kontekstual',
      tingkat: 'Sulit',
      pertanyaan: String.raw`Kedalaman air laut $h$ (dalam meter) di sebuah dermaga pada waktu $t$ jam setelah pukul $00.00$ dimodelkan oleh fungsi $h(t) = 4 + 2\sin\left(\frac{\pi}{6}t\right)$ untuk $0 \le t \le 24$. Sebuah kapal kargo hanya diizinkan bersandar apabila kedalaman air minimal $5\text{ meter}$. Total durasi waktu dalam sehari ($24\text{ jam}$) kapal kargo tersebut aman bersandar adalah ...`,
      pilihan: [
        String.raw`$4\text{ jam}$`,
        String.raw`$5\text{ jam}$`,
        String.raw`$6\text{ jam}$`,
        String.raw`$7\text{ jam}$`,
        String.raw`$8\text{ jam}$`
      ],
      kunciIndex: 4,
      pembahasan: String.raw`Syarat kedalaman minimal $5\text{ m}$: $4 + 2\sin\left(\frac{\pi}{6}t\right) \ge 5 \implies \sin\left(\frac{\pi}{6}t\right) \ge \frac{1}{2}$. Periode fungsi ini adalah $T = \frac{2\pi}{\pi/6} = 12\text{ jam}$, sehingga dalam $24\text{ jam}$ terjadi $2$ siklus penuh yang identik. Pada siklus pertama ($0 \le t \le 12$), pertidaksamaan $\sin\left(\frac{\pi}{6}t\right) \ge \frac{1}{2}$ dipenuhi oleh $\frac{\pi}{6} \le \frac{\pi}{6}t \le \frac{5\pi}{6} \iff 1 \le t \le 5$, yang berlangsung selama $5 - 1 = 4\text{ jam}$ (serta siklus kedua pukul $13.00\text{--}17.00$ selama $4\text{ jam}$). Jadi total durasi aman dalam $24\text{ jam}$ adalah $2 \times 4 = 8\text{ jam}$.`
    }
  ],

  rangkuman: [
    {
      judul: 'Identitas Sudut Majemuk & Sudut Ganda',
      poin: String.raw`Rumus jumlah/selisih sudut dan sudut ganda menjadi kunci penyederhanaan ekspresi dan persamaan trigonometri analitik.`,
      rumusKunci: String.raw`\sin(\alpha \pm \beta) = \sin\alpha\cos\beta \pm \cos\alpha\sin\beta, \qquad \cos 2\alpha = 2\cos^2\alpha - 1 = 1 - 2\sin^2\alpha`
    },
    {
      judul: 'Parameter Gelombang Fungsi Periodik',
      poin: String.raw`Pada $y = A\sin(kx + \varphi) + c$, amplitudo ditentukan oleh $|A|$, garis tengah oleh $c$, dan panjang periode oleh $\frac{2\pi}{|k|}$ (atau $\frac{\pi}{|k|}$ untuk tangen).`,
      rumusKunci: String.raw`|A| = \frac{y_{\text{maks}} - y_{\text{min}}}{2}, \qquad T_{\sin,\cos} = \frac{2\pi}{|k|}, \qquad T_{\tan} = \frac{\pi}{|k|}`
    },
    {
      judul: 'Aturan Sinus, Cosinus, dan Luas Segitiga',
      poin: String.raw`Menghubungkan panjang sisi dan besar sudut pada segitiga sembarang dalam masalah geometri dan navigasi.`,
      rumusKunci: String.raw`\frac{a}{\sin A} = \frac{b}{\sin B} = \frac{c}{\sin C}, \qquad c^2 = a^2 + b^2 - 2ab\cos C, \qquad L = \frac{1}{2}ab\sin C`
    }
  ]
};

export const kelas11Part2 = [bab4, bab5];
