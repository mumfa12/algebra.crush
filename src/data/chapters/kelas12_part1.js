const bab1 = {
  id: 'k12-bab1',
  grade: 12,
  gradeCategory: 'ADVANCED',
  chapterNumber: 1,
  title: 'Limit Fungsi',
  subtitle: 'Pendekatan nilai fungsi aljabar, penyelesaian bentuk tak tentu, ketakhinggaan, serta pengantar limit trigonometri',
  icon: '🎯',
  color: '#6366f1',
  difficulty: 'Lanjutan',
  estimatedMinutes: 60,
  isEnrichment: true,
  curriculumNote: 'Materi Kalkulus Dasar / Pengayaan TKA SMA & SMK Teknik (limit trigonometri merupakan cakupan Matematika Tingkat Lanjut).',
  relatedLevelRange: [81, 85],

  pengantar: {
    ringkasan: String.raw`Dalam kehidupan nyata maupun sains, kita sering ingin mengetahui perilaku suatu besaran ketika mendekati kondisi batas tertentu, meskipun pada titik batas tersebut rumusnya tampak tidak terdefinisi (seperti pembagian nol dengan nol). Konsep **limit fungsi** menjawab pertanyaan mendasar: *"Ke nilai manakah $f(x)$ bergerak mendekat ketika $x$ bergerak sangat dekat ke suatu titik $c$, tanpa harus tepat sama dengan $c$?"*

Limit merupakan batu penjuru (fondasi utama) dari seluruh bangunan **Kalkulus**. Pemahaman mendalam tentang teknik penyelesaian bentuk tak tentu (faktorisasi dan perkalian sekawan), perilaku fungsi di ketakhinggaan, serta limit trigonometri dasar akan mengantarkanmu langsung ke konsep **Turunan Fungsi** pada bab berikutnya dan sangat sering diujikan dalam Tes Kemampuan Akademik (TKA) jenjang lanjut.`,
    aplikasiNyata: [
      {
        judul: 'Kecepatan Sesaat pada Spidometer Kendaraan',
        deskripsi: String.raw`Kecepatan rata-rata dihitung dari perpindahan dibagi selang waktu $\frac{\Delta s}{\Delta t}$. Ketika selang waktu diperkecil mendekati nol ($\Delta t \to 0$), limit dari perbandingan tersebut menghasilkan kecepatan sesaat yang ditunjukkan oleh jarum spidometer.`
      },
      {
        judul: 'Konsentrasi Obat Tunak (Steady-State) dalam Medis',
        deskripsi: String.raw`Farmakolog menggunakan limit menuju tak hingga ($t \to \infty$) untuk memprediksi kadar stabil suatu obat di dalam aliran darah pasien setelah pemberian dosis berulang dalam jangka panjang agar tetap efektif namun tidak melampaui ambang toksik.`
      }
    ]
  },

  tujuanPembelajaran: [
    String.raw`Memahami konsep intuitif limit fungsi di suatu titik beserta syarat eksistensi limit melalui kesamaan limit kiri dan limit kanan.`,
    String.raw`Menerapkan sifat-sifat aljabar limit fungsi untuk menghitung nilai limit ekspresi gabungan.`,
    String.raw`Menyelesaikan limit fungsi aljabar bentuk tak tentu $\frac{0}{0}$ menggunakan substitusi langsung, metode faktorisasi, dan merasionalkan bentuk akar.`,
    String.raw`Menentukan nilai limit fungsi menuju tak hingga ($x \to \infty$) baik pada bentuk pecahan polinomial maupun selisih bentuk akar.`,
    String.raw`Menghitung nilai limit fungsi trigonometri dasar di sekitar $x = 0$ menggunakan teorema dasar sinus, tangen, dan identitas kosinus.`
  ],

  subbab: [
    {
      id: 'k12-bab1-s1',
      judul: '1. Pengertian Limit dan Syarat Eksistensi Limit',
      materi: String.raw`Secara intuitif, pernyataan $\lim_{x \to c} f(x) = L$ berarti bahwa nilai $f(x)$ dapat dibuat sedekat mungkin ke bilangan real $L$ dengan mengambil nilai $x$ yang cukup dekat ke $c$ dari arah kiri ($x < c$) maupun dari arah kanan ($x > c$), **dengan catatan $x \neq c$**.

Perhatikan bahwa nilai limit di $x = c$ **tidak bergantung** pada apakah $f(c)$ terdefinisi atau tidak. Sebagai contoh, fungsi $f(x) = \frac{x^2 - 1}{x - 1}$ tidak terdefinisi di $x = 1$ (karena menghasilkan $\frac{0}{0}$), tetapi untuk setiap $x \neq 1$ berlaku $f(x) = x + 1$. Saat $x$ mendekati $1$ (misal $0{,}999$ atau $1{,}001$), nilai $f(x)$ mendekati $2$, sehingga $\lim_{x \to 1} \frac{x^2 - 1}{x - 1} = 2$.

Suatu limit dua arah $\lim_{x \to c} f(x)$ dikatakan **ada** jika dan hanya jika pendekatan dari kiri (**limit kiri**) dan pendekatan dari kanan (**limit kanan**) keduanya ada serta bernilai sama.`,
      rumus: [
        {
          nama: 'Syarat Eksistensi Limit di Suatu Titik',
          formula: String.raw`\lim_{x \to c} f(x) = L \iff \lim_{x \to c^-} f(x) = \lim_{x \to c^+} f(x) = L`,
          keterangan: String.raw`Notasi $x \to c^-$ menyatakan pendekatan dari kiri ($x < c$), sedangkan $x \to c^+$ menyatakan pendekatan dari kanan ($x > c$).`
        }
      ],
      catatanPenting: String.raw`Pada fungsi sepotong-sepotong (*piecewise function*), selalu periksa titik batas pergantian aturan fungsi dengan menghitung limit kiri dan limit kanan secara terpisah. Jika hasil keduanya berbeda, maka limit di titik batas tersebut **tidak ada**.`
    },
    {
      id: 'k12-bab1-s2',
      judul: '2. Sifat-Sifat Limit Fungsi',
      materi: String.raw`Jika $k$ dan $c$ adalah bilangan real, $n$ bilangan bulat positif, serta $\lim_{x \to c} f(x) = L$ dan $\lim_{x \to c} g(x) = M$ keduanya ada (bernilai real hingga), maka operasi aljabar pada limit dapat dipecah langsung ke masing-masing fungsi:

1. **Limit Konstanta & Identitas**: $\lim_{x \to c} k = k$ dan $\lim_{x \to c} x = c$.
2. **Kelipatan Konstanta**: $\lim_{x \to c} [k \cdot f(x)] = k \cdot \lim_{x \to c} f(x) = kL$.
3. **Penjumlahan & Pengurangan**: $\lim_{x \to c} [f(x) \pm g(x)] = L \pm M$.
4. **Perkalian**: $\lim_{x \to c} [f(x) \cdot g(x)] = L \cdot M$.
5. **Pembagian**: $\lim_{x \to c} \frac{f(x)}{g(x)} = \frac{L}{M}$ dengan syarat $M \neq 0$.
6. **Perpangkatan & Akar**: $\lim_{x \to c} [f(x)]^n = L^n$ dan $\lim_{x \to c} \sqrt[n]{f(x)} = \sqrt[n]{L}$ (dengan syarat $L \ge 0$ untuk $n$ genap).`,
      rumus: [
        {
          nama: 'Teorema Linearitas & Hasil Bagi Limit',
          formula: String.raw`\lim_{x \to c} \left[ a f(x) \pm b g(x) \right] = a \lim_{x \to c} f(x) \pm b \lim_{x \to c} g(x)`,
          keterangan: String.raw`Berlaku selama masing-masing limit penyusunnya ada dan bernilai hingga.`
        },
        {
          nama: 'Sifat Limit Fungsi Pangkat dan Akar',
          formula: String.raw`\lim_{x \to c} \sqrt[n]{f(x)} = \sqrt[n]{\lim_{x \to c} f(x)}`,
          keterangan: String.raw`Untuk $n$ bilangan genap, nilai limit di dalam akar harus tak-negatif ($\lim_{x \to c} f(x) \ge 0$).`
        }
      ],
      catatanPenting: String.raw`Sifat pembagian $\lim \frac{f(x)}{g(x)} = \frac{\lim f(x)}{\lim g(x)}$ **tidak boleh langsung dipakai** apabila penyebut menghasilkan $\lim_{x \to c} g(x) = 0$. Kondisi itulah yang menuntut manipulasi aljabar terlebih dahulu.`
    },
    {
      id: 'k12-bab1-s3',
      judul: '3. Limit Fungsi Aljabar: Substitusi Langsung & Metode Faktorisasi',
      materi: String.raw`Langkah pertama yang **wajib** dilakukan dalam mengerjakan soal limit aljabar $\lim_{x \to c} f(x)$ adalah **substitusi langsung** nilai $x = c$:

- Jika hasilnya adalah bilangan real tentu (termasuk $\frac{0}{k} = 0$ dengan $k \neq 0$), maka itulah nilai limitnya!
- Jika hasilnya berbentuk $\frac{k}{0}$ ($k \neq 0$), maka nilai fungsi membesar tanpa batas (limit bernilai $\infty$, $-\infty$, atau tidak ada).
- Jika hasilnya merupakan **bentuk tak tentu** $\frac{0}{0}$, berarti pembilang dan penyebut sama-sama memuat faktor pembuat nol $(x - c)$.

Untuk menghilangkan bentuk tak tentu $\frac{0}{0}$ pada fungsi rasional polinomial, gunakan **metode faktorisasi**: faktorkan pembilang dan penyebut, coret faktor persekutuan $(x - c)$ (sah dilakukan karena dalam limit berlaku $x \neq c$), lalu substitusikan kembali $x = c$.`,
      rumus: [
        {
          nama: 'Identitas Pemfaktoran Penting untuk Limit',
          formula: String.raw`a^2 - b^2 = (a - b)(a + b) \quad \text{dan} \quad a^3 - b^3 = (a - b)(a^2 + ab + b^2)`,
          keterangan: String.raw`Untuk jumlah pangkat tiga berlaku pula $a^3 + b^3 = (a + b)(a^2 - ab + b^2)$.`
        },
        {
          nama: 'Penyederhanaan Faktor Pembuat Nol',
          formula: String.raw`\lim_{x \to c} \frac{(x - c) \cdot P(x)}{(x - c) \cdot Q(x)} = \lim_{x \to c} \frac{P(x)}{Q(x)} = \frac{P(c)}{Q(c)}, \quad Q(c) \neq 0`,
          keterangan: String.raw`Pencoretan $(x - c)$ valid karena $x$ hanya mendekati $c$ sehingga $x - c \neq 0$.`
        }
      ],
      catatanPenting: String.raw`Jangan langsung memfaktorkan sebelum menguji substitusi langsung! Banyak soal jebakan TKA yang terlihat rumit tetapi sebenarnya bukan bentuk $\frac{0}{0}$, sehingga cukup disubstitusi langsung dalam hitungan detik.`
    },
    {
      id: 'k12-bab1-s4',
      judul: '4. Merasionalkan Bentuk Akar (Perkalian Sekawan)',
      materi: String.raw`Apabila substitusi langsung menghasilkan bentuk tak tentu $\frac{0}{0}$ dan ekspresi fungsi memuat bentuk akar kuadrat seperti $\sqrt{u} - \sqrt{v}$ atau $\sqrt{u} - a$, metode pemfaktoran biasa sering kali sulit diterapkan. Solusinya adalah **mengalikan pembilang dan penyebut dengan bentuk sekawan** (*conjugate*):

- Sekawan dari $\sqrt{A} - \sqrt{B}$ adalah $\sqrt{A} + \sqrt{B}$, sehingga hasil kalinya menjadi $(\sqrt{A})^2 - (\sqrt{B})^2 = A - B$.
- Sekawan dari $\sqrt{A} + b$ adalah $\sqrt{A} - b$, sehingga hasil kalinya menjadi $A - b^2$.

Setelah tanda akar pada bagian yang dikalikan sekawan hilang, faktor pembuat nol $(x - c)$ akan muncul secara eksplisit dan dapat dicoret dengan faktor yang sama pada sisi lawannya.`,
      rumus: [
        {
          nama: 'Prinsip Perkalian Sekawan Bentuk Akar',
          formula: String.raw`\frac{\sqrt{f(x)} - \sqrt{g(x)}}{h(x)} \cdot \frac{\sqrt{f(x)} + \sqrt{g(x)}}{\sqrt{f(x)} + \sqrt{g(x)}} = \frac{f(x) - g(x)}{h(x)\left(\sqrt{f(x)} + \sqrt{g(x)}\right)}`,
          keterangan: String.raw`Biarkan bagian yang tidak dirasionalkan dalam bentuk terfaktor agar faktor $(x - c)$ mudah dicoret.`
        }
      ],
      catatanPenting: String.raw`Jangan mengalikan masuk (menguraikan) bagian yang **tidak** sejenis dengan sekawannya! Misalnya pada penyebut $(x - 4)(\sqrt{2x + 1} + 3)$, biarkan $(x - 4)$ tetap terpisah supaya langsung siap dicoret dengan pembilang.`
    },
    {
      id: 'k12-bab1-s5',
      judul: '5. Limit Fungsi Menuju Tak Hingga',
      materi: String.raw`Limit menuju tak hingga ($\lim_{x \to \infty} f(x)$) mengamati kecenderungan nilai fungsi ketika $x$ membesar tanpa batas. Kunci utamanya adalah sifat dasar $\lim_{x \to \infty} \frac{k}{x^n} = 0$ untuk setiap konstanta $k$ dan $n > 0$.

Terdapat dua bentuk baku yang sangat sering muncul dalam TKA:
1. **Bentuk Pecahan Polinomial** ($\frac{\infty}{\infty}$): Bagi pembilang dan penyebut dengan variabel berpangkat tertinggi. Hasilnya ditentukan sepenuhnya oleh perbandingan derajat pembilang ($m$) dan derajat penyebut ($n$).
2. **Bentuk Selisih Akar Kuadrat** ($\infty - \infty$): Untuk $\lim_{x \to \infty} \left(\sqrt{ax^2 + bx + c} - \sqrt{px^2 + qx + r}\right)$ dengan $a, p > 0$, kalikan dengan sekawan. Jika koefisien $x^2$ sama ($a = p$), nilainya konvergen ke bilangan real $\frac{b - q}{2\sqrt{a}}$. Jika $a > p$ hasilnya $+\infty$, dan jika $a < p$ hasilnya $-\infty$.`,
      rumus: [
        {
          nama: 'Limit Tak Hingga Pecahan Polinomial',
          formula: String.raw`\lim_{x \to \infty} \frac{a_m x^m + \dots + a_0}{b_n x^n + \dots + b_0} = \begin{cases} 0, & \text{jika } m < n \\ \dfrac{a_m}{b_n}, & \text{jika } m = n \\ \pm\infty, & \text{jika } m > n \end{cases}`,
          keterangan: String.raw`$a_m$ dan $b_n$ masing-masing adalah koefisien suku berpangkat tertinggi pada pembilang dan penyebut.`
        },
        {
          nama: 'Limit Tak Hingga Selisih Akar Kuadrat (Kasus a = p)',
          formula: String.raw`\lim_{x \to \infty} \left( \sqrt{ax^2 + bx + c} - \sqrt{ax^2 + qx + r} \right) = \frac{b - q}{2\sqrt{a}}`,
          keterangan: String.raw`Jika bagian pengurang berbentuk linear $-(kx + d)$ dengan $k > 0$, ubah dulu menjadi $-\sqrt{(kx + d)^2} = -\sqrt{k^2 x^2 + 2kd x + d^2}$.`
        }
      ],
      catatanPenting: String.raw`Waspadai jebakan tanda kurung pada bentuk $\lim_{x \to \infty} \left(\sqrt{4x^2 + 6x} - 2x + 3\right)$! Kelompokkan dulu menjadi $\sqrt{4x^2 + 6x} - (2x - 3) = \sqrt{4x^2 + 6x} - \sqrt{(2x - 3)^2}$ sebelum menerapkan rumus $\frac{b - q}{2\sqrt{a}}$.`
    },
    {
      id: 'k12-bab1-s6',
      judul: '6. Limit Fungsi Trigonometri Dasar',
      materi: String.raw`Dalam ukuran sudut **radian**, ketika nilai sudut $x$ mendekati $0$, panjang busur lingkaran, nilai $\sin x$, dan nilai $\tan x$ menjadi hampir identik. Secara geometris (melalui Teorema Apit pada juring lingkaran satuan), diperoleh identitas fundamental $\lim_{x \to 0} \frac{\sin x}{x} = 1$ dan $\lim_{x \to 0} \frac{\tan x}{x} = 1$.

Bagaimana jika muncul fungsi kosinus seperti $1 - \cos ax$ yang menghasilkan $0$ saat $x = 0$? Fungsi kosinus **tidak** memiliki sifat pencoretan koefisien langsung seperti sinus dan tangen. Kita harus mengubahnya terlebih dahulu menjadi bentuk sinus menggunakan identitas sudut rangkap trigonometri:
$$1 - \cos ax = 2\sin^2\left(\frac{a}{2}x\right) \quad \text{atau} \quad \cos ax - 1 = -2\sin^2\left(\frac{a}{2}x\right)$$`,
      rumus: [
        {
          nama: 'Rumus Dasar Limit Trigonometri Sinus dan Tangen',
          formula: String.raw`\lim_{x \to 0} \frac{\sin ax}{bx} = \lim_{x \to 0} \frac{ax}{\sin bx} = \frac{a}{b} \quad \text{dan} \quad \lim_{x \to 0} \frac{\tan ax}{bx} = \lim_{x \to 0} \frac{\sin ax}{\tan bx} = \frac{a}{b}`,
          keterangan: String.raw`Sudut $x$ wajib dinyatakan dalam satuan radian dan berlaku saat argumen fungsi mendekati $0$.`
        },
        {
          nama: 'Limit Bentuk Kosinus (1 - cos ax)',
          formula: String.raw`\lim_{x \to 0} \frac{1 - \cos ax}{x^2} = \lim_{x \to 0} \frac{2\sin^2\left(\frac{a}{2}x\right)}{x^2} = 2 \cdot \left(\frac{a}{2}\right)^2 = \frac{1}{2}a^2`,
          keterangan: String.raw`Karena menghasilkan $\sin^2$, bentuk $1 - \cos ax$ harus dipasangkan dengan penyebut berderajat dua (seperti $x^2$, $x \sin x$, atau $x \tan x$).`
        }
      ],
      catatanPenting: String.raw`Ingat baik-baik: $\lim_{x \to 0} \frac{\cos ax}{bx}$ **BUKAN** $\frac{a}{b}$, karena saat $x = 0$ nilai $\cos 0 = 1$ (bukan bentuk $\frac{0}{0}$!). Rumus perbandingan koefisien $\frac{a}{b}$ hanya berlaku untuk pasangan $x$, $\sin$, dan $\tan$ ketika argumennya menuju nol.`
    }
  ],

  contohSoal: [
    {
      id: 'k12-bab1-cs1',
      tingkat: 'Mudah',
      judul: 'Menyelesaikan Limit Bentuk Tak Tentu 0/0 dengan Faktorisasi',
      soal: String.raw`Tentukan nilai dari $\lim_{x \to 3} \frac{2x^2 - 5x - 3}{x^2 - 9}$.`,
      langkahPembahasan: [
        String.raw`Uji substitusi langsung $x = 3$: pembilang bernilai $2(3)^2 - 5(3) - 3 = 18 - 15 - 3 = 0$ dan penyebut bernilai $3^2 - 9 = 0$. Karena berbentuk tak tentu $\frac{0}{0}$, kita faktorkan pembilang dan penyebut.`,
        String.raw`Faktorkan pembilang kuadrat: $2x^2 - 5x - 3 = (2x + 1)(x - 3)$. Faktorkan pula penyebut menggunakan selisih dua kuadrat: $x^2 - 9 = (x - 3)(x + 3)$.`,
        String.raw`Coret faktor pembuat nol $(x - 3)$ untuk $x \neq 3$: $\lim_{x \to 3} \frac{(2x + 1)(x - 3)}{(x - 3)(x + 3)} = \lim_{x \to 3} \frac{2x + 1}{x + 3}$.`,
        String.raw`Substitusikan $x = 3$ ke bentuk sederhana: $\frac{2(3) + 1}{3 + 3} = \frac{7}{6}$.`
      ],
      jawabanAkhir: String.raw`$\frac{7}{6}$`
    },
    {
      id: 'k12-bab1-cs2',
      tingkat: 'Sedang',
      judul: 'Limit Bentuk Akar dengan Perkalian Sekawan',
      soal: String.raw`Hitunglah nilai dari $\lim_{x \to 4} \frac{x - 4}{\sqrt{2x + 1} - 3}$.`,
      langkahPembahasan: [
        String.raw`Substitusi langsung $x = 4$ menghasilkan $\frac{4 - 4}{\sqrt{9} - 3} = \frac{0}{0}$ (bentuk tak tentu).`,
        String.raw`Kalikan pembilang dan penyebut dengan sekawan dari penyebut, yaitu $\sqrt{2x + 1} + 3$: $$\lim_{x \to 4} \frac{x - 4}{\sqrt{2x + 1} - 3} \cdot \frac{\sqrt{2x + 1} + 3}{\sqrt{2x + 1} + 3}$$`,
        String.raw`Sederhanakan hasil kali sekawan pada penyebut: $(\sqrt{2x + 1})^2 - 3^2 = (2x + 1) - 9 = 2x - 8 = 2(x - 4)$.`,
        String.raw`Coret faktor $(x - 4)$ pada pembilang dan penyebut, lalu substitusikan $x = 4$: $$\lim_{x \to 4} \frac{(x - 4)\left(\sqrt{2x + 1} + 3\right)}{2(x - 4)} = \lim_{x \to 4} \frac{\sqrt{2x + 1} + 3}{2} = \frac{\sqrt{9} + 3}{2} = \frac{6}{2} = 3$$`
      ],
      jawabanAkhir: String.raw`$3$`
    },
    {
      id: 'k12-bab1-cs3',
      tingkat: 'Sulit',
      judul: 'Limit Trigonometri Gabungan Identitas Kosinus',
      soal: String.raw`Tentukan nilai dari $\lim_{x \to 0} \frac{1 - \cos 4x}{x \tan 2x}$.`,
      langkahPembahasan: [
        String.raw`Substitusi $x = 0$ menghasilkan $\frac{1 - \cos 0}{0 \cdot \tan 0} = \frac{1 - 1}{0} = \frac{0}{0}$ (bentuk tak tentu).`,
        String.raw`Ubah bentuk $1 - \cos 4x$ menggunakan identitas sudut rangkap $1 - \cos 2A = 2\sin^2 A$ dengan $2A = 4x \implies A = 2x$, sehingga $1 - \cos 4x = 2\sin^2 2x$.`,
        String.raw`Pecah ekspresi limit menjadi perkalian faktor-faktor dasar sinus dan tangen: $$\lim_{x \to 0} \frac{2\sin^2 2x}{x \tan 2x} = 2 \cdot \left(\lim_{x \to 0} \frac{\sin 2x}{x}\right) \cdot \left(\lim_{x \to 0} \frac{\sin 2x}{\tan 2x}\right)$$`,
        String.raw`Gunakan teorema dasar limit trigonometri: $\lim_{x \to 0} \frac{\sin 2x}{x} = \frac{2}{1} = 2$ dan $\lim_{x \to 0} \frac{\sin 2x}{\tan 2x} = \frac{2}{2} = 1$. Maka nilai akhirnya adalah $2 \cdot 2 \cdot 1 = 4$.`
      ],
      jawabanAkhir: String.raw`$4$`
    }
  ],

  latihanSoal: [
    {
      id: 'k12-bab1-q1',
      tipe: 'Konseptual',
      tingkat: 'Mudah',
      pertanyaan: String.raw`Diketahui fungsi sepotong-sepotong $f(x) = \begin{cases} 3x - 1, & \text{untuk } x < 2 \\ x^2 + k, & \text{untuk } x \ge 2 \end{cases}$. Agar $\lim_{x \to 2} f(x)$ memiliki nilai (ada), maka nilai konstanta $k$ haruslah ...`,
      pilihan: [
        String.raw`$1$`,
        String.raw`$2$`,
        String.raw`$3$`,
        String.raw`$4$`,
        String.raw`$5$`
      ],
      kunciIndex: 0,
      pembahasan: String.raw`Agar $\lim_{x \to 2} f(x)$ ada, limit kiri harus sama dengan limit kanan di $x = 2$:
Limit kiri ($x \to 2^-$): $\lim_{x \to 2^-} (3x - 1) = 3(2) - 1 = 5$.
Limit kanan ($x \to 2^+$): $\lim_{x \to 2^+} (x^2 + k) = 2^2 + k = 4 + k$.
Samakan keduanya: $4 + k = 5 \implies k = 1$.`
    },
    {
      id: 'k12-bab1-q2',
      tipe: 'Prosedural',
      tingkat: 'Mudah',
      pertanyaan: String.raw`Nilai dari $\lim_{x \to -2} \frac{x^2 + 5x + 6}{x + 2}$ adalah ...`,
      pilihan: [
        String.raw`$-5$`,
        String.raw`$-1$`,
        String.raw`$0$`,
        String.raw`$1$`,
        String.raw`$5$`
      ],
      kunciIndex: 3,
      pembahasan: String.raw`Substitusi $x = -2$ menghasilkan $\frac{4 - 10 + 6}{-2 + 2} = \frac{0}{0}$.
Faktorkan pembilang: $x^2 + 5x + 6 = (x + 2)(x + 3)$.
Maka $\lim_{x \to -2} \frac{(x + 2)(x + 3)}{x + 2} = \lim_{x \to -2} (x + 3) = -2 + 3 = 1$.`
    },
    {
      id: 'k12-bab1-q3',
      tipe: 'Konseptual',
      tingkat: 'Mudah',
      pertanyaan: String.raw`Diketahui $\lim_{x \to c} f(x) = 4$ dan $\lim_{x \to c} g(x) = -3$. Berdasarkan sifat-sifat limit fungsi, nilai dari $\lim_{x \to c} \frac{[f(x)]^2 - 2g(x)}{f(x) + g(x)}$ adalah ...`,
      pilihan: [
        String.raw`$10$`,
        String.raw`$14$`,
        String.raw`$18$`,
        String.raw`$22$`,
        String.raw`$26$`
      ],
      kunciIndex: 3,
      pembahasan: String.raw`Periksa limit penyebut terlebih dahulu: $\lim_{x \to c} [f(x) + g(x)] = 4 + (-3) = 1 \neq 0$.
Karena limit penyebut tidak nol, kita terapkan sifat-sifat aljabar limit secara langsung:
$$\frac{(\lim_{x \to c} f(x))^2 - 2(\lim_{x \to c} g(x))}{\lim_{x \to c} f(x) + \lim_{x \to c} g(x)} = \frac{4^2 - 2(-3)}{4 + (-3)} = \frac{16 + 6}{1} = 22$$`
    },
    {
      id: 'k12-bab1-q4',
      tipe: 'Prosedural',
      tingkat: 'Sedang',
      pertanyaan: String.raw`Nilai dari $\lim_{x \to 2} \frac{x^3 - 8}{x^2 - x - 2}$ adalah ...`,
      pilihan: [
        String.raw`$2$`,
        String.raw`$4$`,
        String.raw`$6$`,
        String.raw`$8$`,
        String.raw`$12$`
      ],
      kunciIndex: 1,
      pembahasan: String.raw`Gunakan pemfaktoran selisih pangkat tiga $a^3 - b^3 = (a - b)(a^2 + ab + b^2)$ pada pembilang:
$x^3 - 8 = (x - 2)(x^2 + 2x + 4)$.
Faktorkan pula penyebut: $x^2 - x - 2 = (x - 2)(x + 1)$.
Coret $(x - 2)$ lalu substitusikan $x = 2$:
$$\lim_{x \to 2} \frac{x^2 + 2x + 4}{x + 1} = \frac{2^2 + 2(2) + 4}{2 + 1} = \frac{12}{3} = 4$$`
    },
    {
      id: 'k12-bab1-q5',
      tipe: 'Prosedural',
      tingkat: 'Sedang',
      pertanyaan: String.raw`Nilai dari $\lim_{x \to 5} \frac{\sqrt{3x + 1} - 4}{x - 5}$ adalah ...`,
      pilihan: [
        String.raw`$\frac{1}{8}$`,
        String.raw`$\frac{3}{8}$`,
        String.raw`$\frac{1}{4}$`,
        String.raw`$\frac{5}{8}$`,
        String.raw`$\frac{3}{4}$`
      ],
      kunciIndex: 1,
      pembahasan: String.raw`Kalikan pembilang dan penyebut dengan sekawan $\sqrt{3x + 1} + 4$:
$$\lim_{x \to 5} \frac{(3x + 1) - 16}{(x - 5)\left(\sqrt{3x + 1} + 4\right)} = \lim_{x \to 5} \frac{3(x - 5)}{(x - 5)\left(\sqrt{3x + 1} + 4\right)}$$
Coret $(x - 5)$ kemudian substitusikan $x = 5$:
$$\frac{3}{\sqrt{3(5) + 1} + 4} = \frac{3}{\sqrt{16} + 4} = \frac{3}{4 + 4} = \frac{3}{8}$$`
    },
    {
      id: 'k12-bab1-q6',
      tipe: 'Prosedural',
      tingkat: 'Mudah',
      pertanyaan: String.raw`Nilai dari $\lim_{x \to \infty} \frac{(2x - 1)(3x + 4)}{3x^2 - 5x + 7}$ adalah ...`,
      pilihan: [
        String.raw`$0$`,
        String.raw`$\frac{2}{3}$`,
        String.raw`$2$`,
        String.raw`$3$`,
        String.raw`$\infty$`
      ],
      kunciIndex: 2,
      pembahasan: String.raw`Uraikan pembilang untuk melihat suku berpangkat tertinggi: $(2x - 1)(3x + 4) = 6x^2 + 5x - 4$.
Karena derajat pembilang dan penyebut sama-sama $2$ ($m = n = 2$), nilai limit menuju tak hingga sama dengan perbandingan koefisien $x^2$, yaitu $\frac{6}{3} = 2$.`
    },
    {
      id: 'k12-bab1-q7',
      tipe: 'Penalaran',
      tingkat: 'Sedang',
      pertanyaan: String.raw`Nilai dari $\lim_{x \to \infty} \left(\sqrt{4x^2 + 6x - 5} - 2x + 1\right)$ adalah ...`,
      pilihan: [
        String.raw`$\frac{1}{2}$`,
        String.raw`$1$`,
        String.raw`$\frac{3}{2}$`,
        String.raw`$2$`,
        String.raw`$\frac{5}{2}$`
      ],
      kunciIndex: 4,
      pembahasan: String.raw`Kelompokkan suku linear terlebih dahulu dengan hati-hati: $-2x + 1 = -(2x - 1)$.
Untuk $x \to \infty$ (positif besar), berlaku $2x - 1 = \sqrt{(2x - 1)^2} = \sqrt{4x^2 - 4x + 1}$.
Bentuk limit menjadi $\lim_{x \to \infty} \left(\sqrt{4x^2 + 6x - 5} - \sqrt{4x^2 - 4x + 1}\right)$.
Karena $a = p = 4$, gunakan rumus $\frac{b - q}{2\sqrt{a}}$ dengan $b = 6$ dan $q = -4$:
$$\frac{6 - (-4)}{2\sqrt{4}} = \frac{10}{2 \cdot 2} = \frac{10}{4} = \frac{5}{2}$$`
    },
    {
      id: 'k12-bab1-q8',
      tipe: 'Prosedural',
      tingkat: 'Sedang',
      pertanyaan: String.raw`Nilai dari $\lim_{x \to 0} \frac{\sin 6x + \tan 2x}{4x}$ adalah ...`,
      pilihan: [
        String.raw`$2$`,
        String.raw`$\frac{3}{2}$`,
        String.raw`$1$`,
        String.raw`$\frac{1}{2}$`,
        String.raw`$0$`
      ],
      kunciIndex: 0,
      pembahasan: String.raw`Pisahkan pecahan menjadi penjumlahan dua suku limit trigonometri dasar:
$$\lim_{x \to 0} \frac{\sin 6x}{4x} + \lim_{x \to 0} \frac{\tan 2x}{4x} = \frac{6}{4} + \frac{2}{4} = \frac{8}{4} = 2$$`
    },
    {
      id: 'k12-bab1-q9',
      tipe: 'Penalaran',
      tingkat: 'Sulit',
      pertanyaan: String.raw`Diketahui $\lim_{x \to 1} \frac{ax + b - \sqrt{x + 3}}{x - 1} = \frac{3}{4}$ untuk suatu konstanta real $a$ dan $b$. Nilai dari $a + 2b$ adalah ...`,
      pilihan: [
        String.raw`$1$`,
        String.raw`$2$`,
        String.raw`$3$`,
        String.raw`$4$`,
        String.raw`$5$`
      ],
      kunciIndex: 2,
      pembahasan: String.raw`Karena penyebut $(x - 1) \to 0$ saat $x \to 1$ sedangkan nilai limitnya hingga ($\frac{3}{4}$), maka pembilang di $x = 1$ wajib bernilai $0$:
$a(1) + b - \sqrt{1 + 3} = 0 \implies a + b - 2 = 0 \implies b = 2 - a$.
Substitusikan $b = 2 - a$ ke dalam pembilang:
$ax + (2 - a) - \sqrt{x + 3} = a(x - 1) + \left(2 - \sqrt{x + 3}\right)$.
Bagi dengan $(x - 1)$ dan hitung limitnya:
$$\lim_{x \to 1} \left(a + \frac{2 - \sqrt{x + 3}}{x - 1}\right) = a + \lim_{x \to 1} \frac{4 - (x + 3)}{(x - 1)\left(2 + \sqrt{x + 3}\right)} = a + \lim_{x \to 1} \frac{-(x - 1)}{(x - 1)\left(2 + \sqrt{x + 3}\right)}$$
$$= a - \frac{1}{2 + \sqrt{4}} = a - \frac{1}{4}$$
Diketahui nilai limitnya $\frac{3}{4}$, sehingga $a - \frac{1}{4} = \frac{3}{4} \implies a = 1$, dan $b = 2 - 1 = 1$.
Maka $a + 2b = 1 + 2(1) = 3$.`
    },
    {
      id: 'k12-bab1-q10',
      tipe: 'Kontekstual',
      tingkat: 'Sedang',
      pertanyaan: String.raw`Konsentrasi suatu obat terapi di dalam aliran darah pasien setelah $t$ jam pemberian infus kontinu dimodelkan oleh fungsi $C(t) = \frac{12t^2 + 5t}{3t^2 + 2t + 4}$ (dalam satuan mg/L). Dalam jangka waktu terapi yang sangat panjang ($t \to \infty$), konsentrasi obat di dalam darah pasien akan stabil mendekati nilai ...`,
      pilihan: [
        String.raw`$1{,}25\text{ mg/L}$`,
        String.raw`$2\text{ mg/L}$`,
        String.raw`$2{,}5\text{ mg/L}$`,
        String.raw`$3\text{ mg/L}$`,
        String.raw`$4\text{ mg/L}$`
      ],
      kunciIndex: 4,
      pembahasan: String.raw`Kondisi jangka sangat panjang dinyatakan oleh limit menuju tak hingga $\lim_{t \to \infty} C(t)$:
$$\lim_{t \to \infty} \frac{12t^2 + 5t}{3t^2 + 2t + 4} = \lim_{t \to \infty} \frac{12 + \frac{5}{t}}{3 + \frac{2}{t} + \frac{4}{t^2}} = \frac{12 + 0}{3 + 0 + 0} = 4\text{ mg/L}$$`
    }
  ],

  rangkuman: [
    {
      judul: 'Eksistensi Limit Fungsi',
      poin: String.raw`Limit dua arah di $x = c$ ada jika dan hanya jika nilai limit kiri sama dengan nilai limit kanan.`,
      rumusKunci: String.raw`\lim_{x \to c^-} f(x) = \lim_{x \to c^+} f(x) = L`
    },
    {
      judul: 'Strategi Penyelesaian Bentuk Tak Tentu 0/0',
      poin: String.raw`Uji substitusi langsung terlebih dahulu. Jika diperoleh $\frac{0}{0}$, eliminasi faktor pembuat nol $(x - c)$ dengan pemfaktoran polinomial atau perkalian sekawan bentuk akar.`,
      rumusKunci: String.raw`(\sqrt{A} - \sqrt{B})(\sqrt{A} + \sqrt{B}) = A - B`
    },
    {
      judul: 'Limit Menuju Tak Hingga',
      poin: String.raw`Pada pecahan polinomial berderajat sama, hasil limitnya adalah rasio koefisien pangkat tertinggi. Pada selisih akar kuadrat dengan koefisien $x^2$ sama ($a = p$), gunakan rumus cepat selisih koefisien $x$.`,
      rumusKunci: String.raw`\lim_{x \to \infty} \left(\sqrt{ax^2 + bx + c} - \sqrt{ax^2 + qx + r}\right) = \frac{b - q}{2\sqrt{a}}`
    },
    {
      judul: 'Limit Trigonometri Dasar',
      poin: String.raw`Perbandingan koefisien langsung berlaku pada fungsi $\sin$ dan $\tan$ saat sudut (dalam radian) menuju $0$. Bentuk $1 - \cos kx$ harus diubah menjadi $2\sin^2\left(\frac{k}{2}x\right)$.`,
      rumusKunci: String.raw`\lim_{x \to 0} \frac{\sin ax}{bx} = \lim_{x \to 0} \frac{\tan ax}{bx} = \frac{a}{b}`
    }
  ]
};

const bab2 = {
  id: 'k12-bab2',
  grade: 12,
  gradeCategory: 'ADVANCED',
  chapterNumber: 2,
  title: 'Turunan Fungsi',
  subtitle: 'Laju perubahan sesaat, aturan diferensiasi aljabar & trigonometri, persamaan garis singgung, serta masalah optimasi',
  icon: '🚀',
  color: '#ec4899',
  difficulty: 'Lanjutan',
  estimatedMinutes: 70,
  isEnrichment: true,
  curriculumNote: 'Materi Kalkulus Diferensial untuk persiapan TKA (turunan trigonometri termasuk pengayaan Matematika Tingkat Lanjut).',
  relatedLevelRange: [86, 90],

  pengantar: {
    ringkasan: String.raw`Alam semesta selalu bergerak dan berubah: posisi roket berubah terhadap waktu, biaya produksi berubah terhadap jumlah barang, dan kemiringan lintasan roller coaster berubah di setiap titik. **Turunan fungsi** (diferensial) adalah alat matematika yang mengukur **laju perubahan sesaat** suatu fungsi sekaligus menyatakan **gradien garis singgung** kurva di titik mana pun.

Dengan menguasai aturan-aturan turunan (pangkat, perkalian, pembagian, aturan rantai, hingga trigonometri), kamu memperoleh kemampuan analitis luar biasa untuk mencari titik puncak keuntungan maksimum, bahan baku minimum, selang kemonotonan fungsi, serta kinematika gerak benda—topik favorit bernilai tinggi dalam soal penalaran TKA!`,
    aplikasiNyata: [
      {
        judul: 'Optimasi Desain Kemasan & Efisiensi Biaya Industri',
        deskripsi: String.raw`Insinyur manufaktur menggunakan syarat titik stasioner $f'(x) = 0$ untuk menentukan ukuran kaleng atau kotak kemasan yang mampu menampung volume maksimum dengan luas bahan baku seminimum mungkin.`
      },
      {
        judul: 'Kinematika Gerak Kendaraan & Dirgantara',
        deskripsi: String.raw`Dalam fisika rekayasa, turunan pertama dari fungsi posisi $s(t)$ menghasilkan kecepatan sesaat $v(t) = s'(t)$, sedangkan turunan keduanya menghasilkan percepatan sesaat $a(t) = v'(t) = s''(t)$.`
      }
    ]
  },

  tujuanPembelajaran: [
    String.raw`Memahami definisi turunan sebagai limit laju perubahan rata-rata serta mengenal berbagai notasi turunan (Lagrange dan Leibniz).`,
    String.raw`Menerapkan aturan pangkat, penjumlahan, pengurangan, perkalian, pembagian, dan aturan rantai pada fungsi aljabar.`,
    String.raw`Menentukan turunan pertama dari fungsi trigonometri dasar beserta komposisinya.`,
    String.raw`Menyusun persamaan garis singgung pada kurva di suatu titik atau dengan gradien tertentu (sejajar/tegak lurus garis lain).`,
    String.raw`Menganalisis interval fungsi naik/turun, titik stasioner, serta menyelesaikan masalah nilai maksimum dan minimum kontekstual.`
  ],

  subbab: [
    {
      id: 'k12-bab2-s1',
      judul: '1. Pengertian dan Notasi Turunan',
      materi: String.raw`Misalkan sebuah kurva $y = f(x)$ dilalui oleh tali busur yang menghubungkan titik $P(x, f(x))$ dan titik $Q(x + h, f(x + h))$. Gradien tali busur $PQ$ (atau laju perubahan rata-rata $f$ pada selang $[x, x + h]$) adalah $\frac{f(x + h) - f(x)}{h}$.

Ketika jarak horizontal $h$ diperkecil mendekati nol ($h \to 0$), titik $Q$ bergerak merapat ke $P$ sehingga tali busur berubah menjadi **garis singgung** di titik $P$. Nilai limit dari gradien tersebut—apabila limitnya ada—disebut **turunan pertama** (*derivative*) fungsi $f$ terhadap $x$.

Dalam literatur matematika dan TKA, terdapat beberapa **notasi turunan** yang setara untuk menyatakan turunan dari $y = f(x)$:
- **Notasi Lagrange**: $f'(x)$ atau $y'$ (ringkas dan praktis untuk evaluasi nilai di suatu titik seperti $f'(2)$).
- **Notasi Leibniz**: $\frac{dy}{dx}$ atau $\frac{df}{dx}$ (sangat jelas menunjukkan variabel mana yang diturunkan terhadap variabel apa, terutama pada aturan rantai).`,
      rumus: [
        {
          nama: 'Definisi Limit Turunan Pertama',
          formula: String.raw`f'(x) = \frac{dy}{dx} = \lim_{h \to 0} \frac{f(x + h) - f(x)}{h}`,
          keterangan: String.raw`Nilai $f'(c)$ secara geometris adalah gradien garis singgung kurva $y = f(x)$ di titik $(c, f(c))$.`
        }
      ],
      catatanPenting: String.raw`Jika dalam soal TKA kamu menjumpai bentuk $\lim_{h \to 0} \frac{f(a + h) - f(a)}{h}$, kamu tidak perlu menghitung limitnya dari awal—bentuk itu tidak lain adalah nilai turunan pertama di $x = a$, yakni $f'(a)$!`
    },
    {
      id: 'k12-bab2-s2',
      judul: '2. Turunan Fungsi Aljabar: Aturan Pangkat, Penjumlahan, dan Pengurangan',
      materi: String.raw`Menghitung turunan menggunakan definisi limit setiap saat tentu memakan waktu. Dari definisi limit tersebut, diturunkan aturan dasar diferensiasi fungsi aljabar yang berlaku untuk sembarang pangkat bilangan rasional maupun real $n$:

1. **Aturan Konstanta**: Jika $f(x) = c$ (konstanta), maka $f'(x) = 0$ (grafik garis mendatar memiliki kemiringan nol).
2. **Aturan Pangkat**: Jika $f(x) = a x^n$, maka pangkat $n$ turun ke depan mengalikan koefisien $a$, lalu pangkat variabel berkurang satu menjadi $n - 1$.
3. **Aturan Penjumlahan dan Pengurangan**: Turunan dari jumlah atau selisih beberapa suku sama dengan jumlah atau selisih dari turunan masing-masing suku.

Untuk fungsi yang memuat bentuk akar atau variabel di penyebut, ubahlah terlebih dahulu ke **bentuk pangkat eksponen**: $\sqrt[m]{x^k} = x^{k/m}$ dan $\frac{1}{x^n} = x^{-n}$. Contoh: $f(x) = \sqrt{x} = x^{1/2} \implies f'(x) = \frac{1}{2}x^{-1/2} = \frac{1}{2\sqrt{x}}$.`,
      rumus: [
        {
          nama: 'Aturan Pangkat Umum (Power Rule)',
          formula: String.raw`f(x) = a x^n \implies f'(x) = n \cdot a x^{n - 1}`,
          keterangan: String.raw`Berlaku untuk $n$ bilangan bulat positif, negatif, maupun pecahan ($a, n \in \mathbb{R}$).`
        },
        {
          nama: 'Aturan Penjumlahan dan Pengurangan',
          formula: String.raw`y = u(x) \pm v(x) \implies y' = u'(x) \pm v'(x)`,
          keterangan: String.raw`Diferensiasi bersifat linear terhadap penjumlahan, pengurangan, dan perkalian konstanta.`
        }
      ],
      catatanPenting: String.raw`Hati-hati saat mengurangi pangkat negatif atau pecahan dengan $1$! Turunan dari $x^{-2}$ adalah $-2x^{-3}$ (pangkatnya menjadi $-2 - 1 = -3$, **bukan** $-1$).`
    },
    {
      id: 'k12-bab2-s3',
      judul: '3. Aturan Perkalian dan Aturan Pembagian',
      materi: String.raw`Berbeda dengan penjumlahan, turunan dari hasil kali dua fungsi **TIDAK SAMA** dengan hasil kali masing-masing turunannya ($(u \cdot v)' \neq u' \cdot v'$). Begitu pula pada pembagian dua fungsi.

Misalkan $u = u(x)$ dan $v = v(x)$ adalah dua fungsi yang mempunyai turunan $u'$ dan $v'$:
- Pada **aturan perkalian**, turunkan fungsi pertama dikali fungsi kedua tetap, lalu **ditambah** fungsi pertama tetap dikali turunan fungsi kedua.
- Pada **aturan pembagian**, turunkan pembilang dikali penyebut tetap, lalu **dikurangi** pembilang tetap dikali turunan penyebut, kemudian seluruhnya dibagi dengan kuadrat penyebut.`,
      rumus: [
        {
          nama: 'Aturan Perkalian (Product Rule)',
          formula: String.raw`y = u \cdot v \implies y' = u'v + uv'`,
          keterangan: String.raw`Urutan penjumlahan bersifat komutatif, namun membiasakan pola $u'v + uv'$ memudahkan konsistensi.`
        },
        {
          nama: 'Aturan Pembagian (Quotient Rule)',
          formula: String.raw`y = \frac{u}{v} \implies y' = \frac{u'v - uv'}{v^2}, \quad v \neq 0`,
          keterangan: String.raw`Urutan pada pembilang **tidak boleh terbalik** karena operasi pengurangan tidak komutatif ($u'v$ wajib di depan!).`
        }
      ],
      catatanPenting: String.raw`Trik cepat TKA untuk fungsi pecahan linear $f(x) = \frac{ax + b}{cx + d}$: menggunakan aturan pembagian diperoleh rumus kilat $f'(x) = \frac{ad - bc}{(cx + d)^2}$. Sangat menghemat waktu ujian!`
    },
    {
      id: 'k12-bab2-s4',
      judul: '4. Aturan Rantai (Turunan Fungsi Komposisi)',
      materi: String.raw`Bagaimana cara menurunkan fungsi bersusun (komposisi) seperti $y = (3x^2 - 5x + 1)^{10}$ tanpa harus menjabarkannya sampai sepuluh faktor? Kita menggunakan **Aturan Rantai** (*Chain Rule*).

Bayangkan fungsi komposisi $y = f(g(x))$ terdiri atas lapisan luar $f$ dan lapisan dalam $u = g(x)$. Menurut aturan rantai, kita menurunkan lapisan luar terhadap $u$, lalu **mengalikannya dengan turunan lapisan dalam** terhadap $x$. Dalam notasi Leibniz, hubungan ini tampak sangat intuitif layaknya perkalian pecahan laju perubahan.`,
      rumus: [
        {
          nama: 'Aturan Rantai (Notasi Leibniz & Komposisi)',
          formula: String.raw`\frac{dy}{dx} = \frac{dy}{du} \cdot \frac{du}{dx} \quad \text{atau} \quad (f \circ g)'(x) = f'\left(g(x)\right) \cdot g'(x)`,
          keterangan: String.raw`Turunkan fungsi luar (biarkan isi dalamnya tetap), lalu kalikan dengan turunan isi dalamnya.`
        },
        {
          nama: 'Aturan Rantai Bentuk Pangkat Fungsi',
          formula: String.raw`y = \left[u(x)\right]^n \implies y' = n \cdot \left[u(x)\right]^{n - 1} \cdot u'(x)`,
          keterangan: String.raw`Kasus paling populer dari aturan rantai pada fungsi aljabar maupun trigonometri berpangkat.`
        }
      ],
      catatanPenting: String.raw`Kesalahan paling sering pada aturan rantai adalah **lupa mengalikan $u'(x)$** di bagian akhir. Misalnya turunan dari $(2x + 1)^5$ bukanlah $5(2x + 1)^4$, melainkan $5(2x + 1)^4 \cdot 2 = 10(2x + 1)^4$.`
    },
    {
      id: 'k12-bab2-s5',
      judul: '5. Turunan Fungsi Trigonometri Dasar',
      materi: String.raw`Untuk sudut $x$ dalam satuan radian, tiga fungsi trigonometri utama memiliki rumus turunan dasar yang elegan:
- Turunan dari $\sin x$ adalah $\cos x$.
- Turunan dari $\cos x$ adalah $-\sin x$.
- Turunan dari $\tan x$ adalah $\sec^2 x = \frac{1}{\cos^2 x}$ (dapat dibuktikan dengan aturan pembagian pada $\tan x = \frac{\sin x}{\cos x}$).

Apabila sudutnya berupa fungsi $u(x)$ (misal $\sin(3x - 1)$) atau fungsi trigonometrinya berpangkat (misal $\sin^2(3x)$), padukan rumus dasar tersebut dengan **aturan rantai** secara berurutan: **pangkat $\to$ trigonometri $\to$ sudut**.`,
      rumus: [
        {
          nama: 'Turunan Dasar Fungsi Trigonometri',
          formula: String.raw`\frac{d}{dx}(\sin x) = \cos x, \quad \frac{d}{dx}(\cos x) = -\sin x, \quad \frac{d}{dx}(\tan x) = \sec^2 x`,
          keterangan: String.raw`Perhatikan bahwa fungsi trigonometri yang diawali huruf "c" (*cos*, *cot*, *csc*) selalu menghasilkan tanda **negatif** saat diturunkan.`
        },
        {
          nama: 'Aturan Rantai pada Fungsi Trigonometri',
          formula: String.raw`y = \sin\left(u(x)\right) \implies y' = u'(x)\cos\left(u(x)\right) \quad \text{dan} \quad y = \cos\left(u(x)\right) \implies y' = -u'(x)\sin\left(u(x)\right)`,
          keterangan: String.raw`Untuk bentuk berpangkat $y = \sin^n(ax)$, turunannya adalah $y' = n \cdot \sin^{n-1}(ax) \cdot \cos(ax) \cdot a$.`
        }
      ],
      catatanPenting: String.raw`Setelah menurunkan fungsi trigonometri, hasil akhirnya sering kali disederhanakan pada opsi pilihan ganda TKA menggunakan identitas sudut rangkap $2\sin A \cos A = \sin 2A$.`
    },
    {
      id: 'k12-bab2-s6',
      judul: '6. Persamaan Garis Singgung Kurva',
      materi: String.raw`Secara geometris, nilai turunan pertama $f'(x_1)$ menyatakan **gradien (kemiringan) garis singgung** kurva $y = f(x)$ tepat di titik singgung $P(x_1, y_1)$ dengan $y_1 = f(x_1)$.

Setelah gradien $m = f'(x_1)$ dan koordinat titik singgung $(x_1, y_1)$ diketahui, persamaan garis singgung disusun memakai rumus garis lurus $y - y_1 = m(x - x_1)$. Ingat pula dua hubungan gradien antargaris yang kerap dikombinasikan dalam soal:
- **Sejajar** dengan garis bergradien $m_g$: maka gradien garis singgung $m = m_g$.
- **Tegak lurus** dengan garis bergradien $m_g$ ($m_g \neq 0$): maka $m \cdot m_g = -1$ atau $m = -\frac{1}{m_g}$.`,
      rumus: [
        {
          nama: 'Gradien dan Persamaan Garis Singgung Kurva',
          formula: String.raw`m = f'(x_1) \quad \Longrightarrow \quad y - y_1 = m(x - x_1)`,
          keterangan: String.raw`Titik $(x_1, y_1)$ harus terletak pada kurva, sehingga selalu berlaku $y_1 = f(x_1)$.`
        }
      ],
      catatanPenting: String.raw`Pastikan titik yang diberikan benar-benar merupakan **titik singgung pada kurva** dengan menguji $y_1 = f(x_1)$. Jika soal hanya memberikan gradien, selesaikan persamaan $f'(x_1) = m$ terlebih dahulu untuk menemukan absis titik singgung $x_1$.`
    },
    {
      id: 'k12-bab2-s7',
      judul: '7. Interval Naik/Turun, Nilai Maksimum-Minimum, dan Aplikasi Turunan',
      materi: String.raw`Tanda positif atau negatif dari turunan pertama $f'(x)$ mengungkapkan perilaku grafik fungsi $f(x)$:
- **Fungsi Naik**: pada selang di mana $f'(x) > 0$ (gradien garis singgung menanjak ke kanan).
- **Fungsi Turun**: pada selang di mana $f'(x) < 0$ (gradien garis singgung menurun ke kanan).
- **Titik Stasioner**: terjadi saat $f'(x) = 0$ (garis singgung mendatar).

Untuk menentukan jenis nilai ekstrem lokal di titik stasioner $x = c$ (dengan $f'(c) = 0$):
1. **Uji Turunan Pertama**: Jika tanda $f'(x)$ berubah dari $+$ ke $-$ melewati $c$, maka $f(c)$ adalah **nilai balik maksimum lokal**. Jika berubah dari $-$ ke $+$, maka $f(c)$ adalah **nilai balik minimum lokal**. Jika tanda tidak berubah ($+$ ke $+$ atau $-$ ke $-$), $(c, f(c))$ adalah titik belok stasioner.
2. **Uji Turunan Kedua**: Jika $f''(c) < 0$ (kurva cekung ke bawah), $f(c)$ adalah **maksimum lokal**. Jika $f''(c) > 0$ (kurva cekung ke atas), $f(c)$ adalah **minimum lokal**.

Untuk mencari **nilai maksimum/minimum mutlak (global)** fungsi kontinu pada selang tertutup $[a, b]$, bandingkan nilai $f(x)$ di **semua titik stasioner dalam $(a, b)$** beserta nilai di **kedua ujung batas selang $f(a)$ dan $f(b)$**!`,
      rumus: [
        {
          nama: 'Syarat Kemonotonan Fungsi (Naik & Turun)',
          formula: String.raw`\text{Fungsi Naik: } f'(x) > 0 \qquad \text{dan} \qquad \text{Fungsi Turun: } f'(x) < 0`,
          keterangan: String.raw`Selesaikan pertidaksamaan menggunakan garis bilangan tanda $f'(x)$ di sekitar pembuat nolnya.`
        },
        {
          nama: 'Syarat Stasioner & Uji Turunan Kedua',
          formula: String.raw`f'(c) = 0 \text{ dan } f''(c) < 0 \implies \text{Maksimum Lokal}; \qquad f'(c) = 0 \text{ dan } f''(c) > 0 \implies \text{Minimum Lokal}`,
          keterangan: String.raw`Jika $f''(c) = 0$, uji turunan kedua tidak memberi kesimpulan; kembalilah menggunakan garis bilangan tanda $f'(x)$.`
        }
      ],
      catatanPenting: String.raw`Dalam soal cerita optimasi kontekstual: (1) Buat fungsi sasaran satu variabel $F(x)$ menggunakan persamaan kendala yang diketahui, (2) Perhatikan domain fisik variabel ($x > 0$), lalu (3) Cari pembuat nol $F'(x) = 0$ untuk memperoleh ukuran optimum.`
    }
  ],

  contohSoal: [
    {
      id: 'k12-bab2-cs1',
      tingkat: 'Mudah',
      judul: 'Menghitung Nilai Turunan dengan Aturan Rantai',
      soal: String.raw`Diketahui fungsi $f(x) = (2x^2 - 5)^3$. Tentukan nilai dari $f'(2)$.`,
      langkahPembahasan: [
        String.raw`Identifikasi fungsi komposisi berbentuk $f(x) = [u(x)]^3$ dengan lapisan dalam $u(x) = 2x^2 - 5$ sehingga $u'(x) = 4x$.`,
        String.raw`Terapkan aturan rantai $f'(x) = 3[u(x)]^2 \cdot u'(x)$: $$f'(x) = 3(2x^2 - 5)^2 \cdot (4x) = 12x(2x^2 - 5)^2$$`,
        String.raw`Substitusikan $x = 2$ ke dalam $f'(x)$: $$f'(2) = 12(2)\left(2(2)^2 - 5\right)^2 = 24(8 - 5)^2 = 24 \cdot 3^2 = 24 \cdot 9 = 216$$`
      ],
      jawabanAkhir: String.raw`$216$`
    },
    {
      id: 'k12-bab2-cs2',
      tingkat: 'Sedang',
      judul: 'Persamaan Garis Singgung Kurva yang Sejajar Garis Lain',
      soal: String.raw`Tentukan persamaan garis singgung pada kurva $y = x^3 - 3x^2 + 4$ di titik dengan absis positif yang sejajar dengan garis $9x - y + 5 = 0$.`,
      langkahPembahasan: [
        String.raw`Ubah persamaan garis acuan $9x - y + 5 = 0$ menjadi $y = 9x + 5$, sehingga gradiennya $m_g = 9$. Karena garis singgung sejajar dengannya, gradien garis singgung adalah $m = 9$.`,
        String.raw`Turunkan persamaan kurva untuk mencari absis titik singgung dari syarat $y' = m$: $$y' = 3x^2 - 6x = 9 \implies 3x^2 - 6x - 9 = 0 \implies x^2 - 2x - 3 = 0 \implies (x - 3)(x + 1) = 0$$`,
        String.raw`Karena diminta titik dengan absis positif, pilih $x_1 = 3$. Substitusikan ke persamaan kurva untuk memperoleh ordinat $y_1$: $y_1 = 3^3 - 3(3)^2 + 4 = 27 - 27 + 4 = 4$. Jadi titik singgungnya adalah $(3, 4)$.`,
        String.raw`Susun persamaan garis singgung bergradien $m = 9$ melalui $(3, 4)$: $$y - 4 = 9(x - 3) \implies y - 4 = 9x - 27 \implies y = 9x - 23$$`
      ],
      jawabanAkhir: String.raw`$y = 9x - 23$`
    },
    {
      id: 'k12-bab2-cs3',
      tingkat: 'Sulit',
      judul: 'Aplikasi Optimasi Volume Kotak Tanpa Tutup',
      soal: String.raw`Selembar karton berbentuk persegi berukuran $24\text{ cm} \times 24\text{ cm}$ akan dibuat menjadi kotak tanpa tutup dengan cara memotong persegi kecil identik berukuran $x\text{ cm} \times x\text{ cm}$ di keempat pojoknya, kemudian melipat keempat sisinya tegak lurus ke atas. Tentukan volume maksimum kotak yang dapat dibuat!`,
      langkahPembahasan: [
        String.raw`Nyatakan dimensi kotak dalam $x$: setelah kedua ujung tiap sisi dipotong sepanjang $x$, panjang alas dan lebar alas kotak masing-masing menjadi $(24 - 2x)\text{ cm}$, sedangkan tingginya adalah $x\text{ cm}$, dengan batas fisik $0 < x < 12$.`,
        String.raw`Susun fungsi volume kotak $V(x)$: $$V(x) = x(24 - 2x)^2 = x(576 - 96x + 4x^2) = 4x^3 - 96x^2 + 576x$$`,
        String.raw`Cari titik stasioner dengan menurunkan $V(x)$ terhadap $x$ dan menyamakannya dengan nol: $$V'(x) = 12x^2 - 192x + 576 = 12(x^2 - 16x + 48) = 12(x - 4)(x - 12) = 0$$`,
        String.raw`Pada domain $0 < x < 12$, diperoleh $x = 4$. Uji turunan kedua: $V''(x) = 24x - 192 \implies V''(4) = 96 - 192 = -96 < 0$ (terbukti menghasilkan maksimum).`,
        String.raw`Hitung volume maksimum untuk $x = 4\text{ cm}$: $$V(4) = 4(24 - 2 \cdot 4)^2 = 4 \cdot 16^2 = 4 \cdot 256 = 1024\text{ cm}^3$$`
      ],
      jawabanAkhir: String.raw`$1024\text{ cm}^3$`
    }
  ],

  latihanSoal: [
    {
      id: 'k12-bab2-q1',
      tipe: 'Konseptual',
      tingkat: 'Mudah',
      pertanyaan: String.raw`Berdasarkan definisi turunan fungsi, bentuk limit $\lim_{h \to 0} \frac{f(3 + h) - f(3)}{h}$ memiliki tafsiran geometris sebagai ...`,
      pilihan: [
        String.raw`Nilai ordinat kurva $y = f(x)$ di titik $x = 3$`,
        String.raw`Gradien garis singgung kurva $y = f(x)$ di titik berabsis $x = 3$`,
        String.raw`Rata-rata kemiringan tali busur kurva $y = f(x)$ pada interval $[0, 3]$`,
        String.raw`Titik potong garis singgung kurva terhadap sumbu-$y$`,
        String.raw`Luas daerah di bawah kurva $y = f(x)$ dari $x = 0$ sampai $x = 3$`
      ],
      kunciIndex: 1,
      pembahasan: String.raw`Sesuai definisi turunan di suatu titik, $\lim_{h \to 0} \frac{f(c + h) - f(c)}{h} = f'(c)$. Untuk $c = 3$, nilai $f'(3)$ menyatakan gradien (kemiringan) garis singgung kurva $y = f(x)$ tepat di titik berabsis $x = 3$.`
    },
    {
      id: 'k12-bab2-q2',
      tipe: 'Prosedural',
      tingkat: 'Mudah',
      pertanyaan: String.raw`Diketahui fungsi $f(x) = 2x^3 - 5x^2 + 4\sqrt{x} - 7$ untuk $x > 0$. Nilai dari $f'(4)$ adalah ...`,
      pilihan: [
        String.raw`$55$`,
        String.raw`$56$`,
        String.raw`$57$`,
        String.raw`$58$`,
        String.raw`$60$`
      ],
      kunciIndex: 2,
      pembahasan: String.raw`Tulis bentuk akar sebagai pangkat pecahan: $f(x) = 2x^3 - 5x^2 + 4x^{1/2} - 7$.
Turunkan tiap suku dengan aturan pangkat:
$$f'(x) = 6x^2 - 10x + 4 \cdot \frac{1}{2}x^{-1/2} - 0 = 6x^2 - 10x + \frac{2}{\sqrt{x}}$$
Substitusikan $x = 4$:
$$f'(4) = 6(4)^2 - 10(4) + \frac{2}{\sqrt{4}} = 96 - 40 + 1 = 57$$`
    },
    {
      id: 'k12-bab2-q3',
      tipe: 'Prosedural',
      tingkat: 'Sedang',
      pertanyaan: String.raw`Jika $f(x) = \frac{3x - 2}{x + 4}$ dengan $x \neq -4$, maka nilai dari $f'(1)$ adalah ...`,
      pilihan: [
        String.raw`$\frac{10}{25}$`,
        String.raw`$\frac{12}{25}$`,
        String.raw`$\frac{13}{25}$`,
        String.raw`$\frac{14}{25}$`,
        String.raw`$\frac{16}{25}$`
      ],
      kunciIndex: 3,
      pembahasan: String.raw`Misalkan $u = 3x - 2 \implies u' = 3$ dan $v = x + 4 \implies v' = 1$.
Gunakan aturan pembagian:
$$f'(x) = \frac{u'v - uv'}{v^2} = \frac{3(x + 4) - (3x - 2)(1)}{(x + 4)^2} = \frac{3x + 12 - 3x + 2}{(x + 4)^2} = \frac{14}{(x + 4)^2}$$
Untuk $x = 1$, diperoleh $f'(1) = \frac{14}{(1 + 4)^2} = \frac{14}{25}$.`
    },
    {
      id: 'k12-bab2-q4',
      tipe: 'Prosedural',
      tingkat: 'Sedang',
      pertanyaan: String.raw`Diketahui $f(x) = (3x - 1)^4(2x + 1)$. Nilai turunan pertama fungsi tersebut di $x = 0$, yaitu $f'(0)$, adalah ...`,
      pilihan: [
        String.raw`$-10$`,
        String.raw`$-14$`,
        String.raw`$-2$`,
        String.raw`$10$`,
        String.raw`$14$`
      ],
      kunciIndex: 0,
      pembahasan: String.raw`Gunakan aturan perkalian $(u \cdot v)' = u'v + uv'$ yang dipadukan dengan aturan rantai:
Misalkan $u = (3x - 1)^4 \implies u' = 4(3x - 1)^3 \cdot 3 = 12(3x - 1)^3$, dan $v = 2x + 1 \implies v' = 2$.
Maka $f'(x) = 12(3x - 1)^3(2x + 1) + (3x - 1)^4(2)$.
Substitusikan $x = 0$:
$$f'(0) = 12(-1)^3(1) + (-1)^4(2) = -12 + 2 = -10$$`
    },
    {
      id: 'k12-bab2-q5',
      tipe: 'Prosedural',
      tingkat: 'Sedang',
      pertanyaan: String.raw`Turunan pertama dari fungsi trigonometri $f(x) = \sin^2(3x) - \cos(2x)$ adalah $f'(x) = \dots$`,
      pilihan: [
        String.raw`$\sin(6x) + 2\sin(2x)$`,
        String.raw`$3\sin(6x) - 2\sin(2x)$`,
        String.raw`$3\sin(6x) + 2\sin(2x)$`,
        String.raw`$6\sin(6x) + 2\sin(2x)$`,
        String.raw`$3\cos(6x) + 2\sin(2x)$`
      ],
      kunciIndex: 2,
      pembahasan: String.raw`Turunkan suku pertama dengan aturan rantai berjenjang (pangkat $\to$ sinus $\to$ sudut):
$$\frac{d}{dx}\left[\sin(3x)\right]^2 = 2\sin(3x) \cdot \cos(3x) \cdot 3 = 3 \cdot \left[2\sin(3x)\cos(3x)\right] = 3\sin(6x)$$
Turunkan suku kedua: $\frac{d}{dx}\left[-\cos(2x)\right] = -\left(-2\sin(2x)\right) = 2\sin(2x)$.
Jadi, $f'(x) = 3\sin(6x) + 2\sin(2x)$.`
    },
    {
      id: 'k12-bab2-q6',
      tipe: 'Prosedural',
      tingkat: 'Sedang',
      pertanyaan: String.raw`Persamaan garis singgung pada kurva $y = x^2 - 4x + 7$ yang tegak lurus dengan garis $x + 2y - 6 = 0$ adalah ...`,
      pilihan: [
        String.raw`$2x - y - 2 = 0$`,
        String.raw`$2x - y + 2 = 0$`,
        String.raw`$2x + y - 10 = 0$`,
        String.raw`$x - 2y + 5 = 0$`,
        String.raw`$2x - y - 6 = 0$`
      ],
      kunciIndex: 0,
      pembahasan: String.raw`Garis $x + 2y - 6 = 0 \iff y = -\frac{1}{2}x + 3$ mempunyai gradien $m_1 = -\frac{1}{2}$.
Karena tegak lurus, gradien garis singgung adalah $m_2 = -\frac{1}{m_1} = 2$.
Cari absis titik singgung dari syarat $y' = m_2$:
$2x - 4 = 2 \implies 2x = 6 \implies x_1 = 3$.
Ordinat titik singgung: $y_1 = 3^2 - 4(3) + 7 = 9 - 12 + 7 = 4$.
Persamaan garis singgung melalui $(3, 4)$ dengan gradien $2$:
$y - 4 = 2(x - 3) \implies y - 4 = 2x - 6 \implies 2x - y - 2 = 0$.`
    },
    {
      id: 'k12-bab2-q7',
      tipe: 'Prosedural',
      tingkat: 'Mudah',
      pertanyaan: String.raw`Grafik fungsi $f(x) = x^3 - 6x^2 - 15x + 8$ turun pada interval ...`,
      pilihan: [
        String.raw`$x < -1\text{ atau }x > 5$`,
        String.raw`$-5 < x < 1$`,
        String.raw`$1 < x < 5$`,
        String.raw`$-1 < x < 5$`,
        String.raw`$x < -5\text{ atau }x > 1$`
      ],
      kunciIndex: 3,
      pembahasan: String.raw`Syarat fungsi turun adalah $f'(x) < 0$:
$$f'(x) = 3x^2 - 12x - 15 < 0$$
Bagi kedua ruas dengan $3$: $x^2 - 4x - 5 < 0 \implies (x - 5)(x + 1) < 0$.
Melalui uji tanda pada garis bilangan dengan pembuat nol $x = -1$ dan $x = 5$, pertidaksamaan bernilai negatif pada interval $-1 < x < 5$.`
    },
    {
      id: 'k12-bab2-q8',
      tipe: 'Penalaran',
      tingkat: 'Sedang',
      pertanyaan: String.raw`Nilai maksimum mutlak dari fungsi $f(x) = x^3 - 3x^2 + 5$ pada interval tertutup $[-1, 4]$ adalah ...`,
      pilihan: [
        String.raw`$1$`,
        String.raw`$5$`,
        String.raw`$13$`,
        String.raw`$17$`,
        String.raw`$21$`
      ],
      kunciIndex: 4,
      pembahasan: String.raw`Cari titik stasioner di dalam interval $[-1, 4]$:
$f'(x) = 3x^2 - 6x = 3x(x - 2) = 0 \implies x = 0$ atau $x = 2$ (keduanya termuat di $[-1, 4]$).
Uji nilai fungsi di titik-titik stasioner **dan** di kedua ujung batas interval:
- $f(-1) = (-1)^3 - 3(-1)^2 + 5 = -1 - 3 + 5 = 1$
- $f(0) = 0 - 0 + 5 = 5$
- $f(2) = 8 - 12 + 5 = 1$
- $f(4) = 4^3 - 3(4)^2 + 5 = 64 - 48 + 5 = 21$
Jadi, nilai maksimum mutlaknya pada $[-1, 4]$ adalah $21$ (tercapai di ujung batas $x = 4$).`
    },
    {
      id: 'k12-bab2-q9',
      tipe: 'Kontekstual',
      tingkat: 'Sedang',
      pertanyaan: String.raw`Sebuah proyek pengaspalan jalan yang diselesaikan dalam $x$ hari memerlukan biaya operasional **per hari** sebesar $\left(2x + \frac{600}{x} - 40\right)$ juta rupiah. Agar **total biaya keseluruhan** proyek tersebut minimum, maka proyek harus diselesaikan dalam waktu ...`,
      pilihan: [
        String.raw`$8\text{ hari}$`,
        String.raw`$10\text{ hari}$`,
        String.raw`$12\text{ hari}$`,
        String.raw`$15\text{ hari}$`,
        String.raw`$20\text{ hari}$`
      ],
      kunciIndex: 1,
      pembahasan: String.raw`Perhatikan bahwa rumus pada soal menyatakan biaya **per hari**. Maka fungsi **biaya total** selama $x$ hari adalah hasil kalinya dengan $x$:
$$B(x) = x \cdot \left(2x + \frac{600}{x} - 40\right) = 2x^2 - 40x + 600\text{ (juta rupiah)}$$
Syarat biaya total minimum adalah $B'(x) = 0$:
$$B'(x) = 4x - 40 = 0 \implies x = 10\text{ hari}$$
(Karena $B''(x) = 4 > 0$, nilai $x = 10$ benar-benar memberikan biaya minimum).`
    },
    {
      id: 'k12-bab2-q10',
      tipe: 'Penalaran',
      tingkat: 'Sulit',
      pertanyaan: String.raw`Diketahui fungsi kubik $f(x) = ax^3 + bx^2 + 9x - 2$ mencapai nilai stasioner tepat di $x = 1$ dan $x = 3$. Selisih antara nilai balik maksimum lokal dan nilai balik minimum lokal fungsi $f(x)$ tersebut adalah ...`,
      pilihan: [
        String.raw`$1$`,
        String.raw`$2$`,
        String.raw`$3$`,
        String.raw`$3{,}5$`,
        String.raw`$4$`
      ],
      kunciIndex: 4,
      pembahasan: String.raw`Turunan pertama fungsi adalah $f'(x) = 3ax^2 + 2bx + 9$.
Karena titik stasioner terjadi di $x = 1$ dan $x = 3$, keduanya merupakan akar-akar persamaan kuadrat $3ax^2 + 2bx + 9 = 0$:
- Hasil kali akar: $x_1 \cdot x_2 = \frac{9}{3a} \implies 1 \cdot 3 = \frac{3}{a} \implies a = 1$.
- Jumlah akar: $x_1 + x_2 = -\frac{2b}{3a} \implies 1 + 3 = -\frac{2b}{3(1)} \implies 4 = -\frac{2b}{3} \implies b = -6$.
Diperoleh $f(x) = x^3 - 6x^2 + 9x - 2$.
Hitung nilai stasionernya:
- Di $x = 1$: $f(1) = 1^3 - 6(1)^2 + 9(1) - 2 = 2$ (maksimum lokal).
- Di $x = 3$: $f(3) = 3^3 - 6(3)^2 + 9(3) - 2 = 27 - 54 + 27 - 2 = -2$ (minimum lokal).
Selisih nilai maksimum lokal dan minimum lokal adalah $2 - (-2) = 4$.`
    }
  ],

  rangkuman: [
    {
      judul: 'Definisi Limit & Aturan Pangkat Turunan',
      poin: String.raw`Turunan pertama $f'(x)$ mengukur laju perubahan sesaat dan gradien garis singgung kurva. Untuk fungsi pangkat, pangkat dikalikan ke depan lalu dikurangi satu.`,
      rumusKunci: String.raw`f(x) = a x^n \implies f'(x) = n a x^{n - 1}`
    },
    {
      judul: 'Aturan Perkalian, Pembagian, dan Rantai',
      poin: String.raw`Gunakan aturan perkalian pada $u \cdot v$, aturan pembagian pada $\frac{u}{v}$, serta aturan rantai untuk menurunkan fungsi komposisi berlapis.`,
      rumusKunci: String.raw`(uv)' = u'v + uv', \quad \left(\frac{u}{v}\right)' = \frac{u'v - uv'}{v^2}, \quad \frac{dy}{dx} = \frac{dy}{du} \cdot \frac{du}{dx}`
    },
    {
      judul: 'Turunan Trigonometri & Garis Singgung',
      poin: String.raw`Turunan $\sin x$ adalah $\cos x$, $\cos x$ adalah $-\sin x$, dan $\tan x$ adalah $\sec^2 x$. Gradien garis singgung di $(x_1, y_1)$ adalah $m = f'(x_1)$.`,
      rumusKunci: String.raw`y - y_1 = f'(x_1)(x - x_1)`
    },
    {
      judul: 'Kemonotonan & Nilai Ekstrem (Optimasi)',
      poin: String.raw`Fungsi naik saat $f'(x) > 0$, turun saat $f'(x) < 0$, dan stasioner saat $f'(x) = 0$. Pada selang tertutup $[a, b]$, uji pula nilai fungsi di ujung-ujung selang.`,
      rumusKunci: String.raw`f'(c) = 0 \text{ dan } f''(c) < 0 \implies \text{Maksimum}; \quad f''(c) > 0 \implies \text{Minimum}`
    }
  ]
};

export const kelas12Part1 = [bab1, bab2];
