const bab6 = {
  id: 'k10-bab6',
  grade: 10,
  gradeCategory: 'FOUNDATION',
  chapterNumber: 6,
  title: 'Eksponen dan Logaritma',
  subtitle: 'Bilangan berpangkat, bentuk akar, sifat-sifat logaritma, persamaan-pertidaksamaan, dan model pertumbuhan',
  icon: '⚡',
  color: '#f59e0b',
  difficulty: 'Menengah',
  estimatedMinutes: 60,
  isEnrichment: false,
  curriculumNote: 'Materi inti Matematika Umum Fase E (Kelas 10 SMA/SMK) dengan pendalaman persamaan serta pertidaksamaan eksponen dan logaritma untuk kesiapan penuh menghadapi TKA.',
  relatedLevelRange: [21, 25],

  pengantar: {
    ringkasan: String.raw`Pernahkah kamu membayangkan seberapa cepat sebuah video menjadi viral ketika setiap penonton membagikannya kepada dua orang teman setiap jam, atau bagaimana ilmuwan mengukur kekuatan gempa bumi yang energinya berbeda jutaan kali lipat hanya dengan angka skala $1$ sampai $9$? Kedua fenomena tersebut bekerja berdasarkan konsep **eksponen** (bilangan berpangkat) dan kebalikannya, yaitu **logaritma**. Eksponen memungkinkan kita menuliskan perkalian berulang yang sangat besar atau sangat kecil secara ringkas, sedangkan logaritma membantu kita menemukan "berapa kali" pelipatan atau waktu yang dibutuhkan untuk mencapai nilai tertentu.

Dalam peta besar matematika SMA/SMK dan Tes Kemampuan Akademik (TKA), penguasaan sifat-sifat eksponen dan logaritma adalah pondasi utama untuk memanipulasi aljabar tingkat lanjut, fungsi pertumbuhan-peluruhan, barisan geometri, bunga majemuk di matematika finansial, hingga kalkulus di kelas selanjutnya.`,
    aplikasiNyata: [
      {
        judul: 'Pertumbuhan Populasi, Bakteri, dan Bunga Majemuk',
        deskripsi: String.raw`Pembelahan sel bakteri, penyebaran informasi digital, serta akumulasi investasi bunga majemuk di perbankan mengikuti model fungsi eksponensial $N(t) = N_0 \cdot r^t$.`
      },
      {
        judul: 'Skala Gempa Richter, pH Kimia, dan Desibel Bunyi',
        deskripsi: String.raw`Logaritma digunakan untuk memadatkan rentang angka ekstrem ke skala yang mudah dibaca, seperti derajat keasaman $\text{pH} = -\log_{10}[\text{H}^+]$ dan taraf intensitas bunyi $TI = 10 \log_{10}(I/I_0)$.`
      },
      {
        judul: 'Peluruhan Radioaktif & Penentuan Umur Fosil (Karbon-14)',
        deskripsi: String.raw`Arkeolog menghitung usia fosil purba menggunakan waktu paruh peluruhan isotop Karbon-14 melalui persamaan eksponen dan logaritma.`
      }
    ]
  },

  tujuanPembelajaran: [
    String.raw`Memahami definisi bilangan berpangkat serta mengoperasikan pangkat bulat positif, pangkat nol, pangkat bulat negatif, dan pangkat pecahan (bentuk akar).`,
    String.raw`Menerapkan sifat-sifat eksponen untuk menyederhanakan bentuk aljabar berpangkat secara efisien dan akurat.`,
    String.raw`Menyelesaikan berbagai bentuk persamaan eksponen dan pertidaksamaan eksponen dengan memperhatikan nilai basis ($a > 1$ atau $0 < a < 1$).`,
    String.raw`Memahami pengertian logaritma sebagai invers dari eksponen serta menguasai sifat-sifat dan operasi aljabar logaritma.`,
    String.raw`Menyelesaikan persamaan logaritma beserta syarat basis dan numerusnya, serta memodelkan masalah nyata yang berkaitan dengan pertumbuhan, peluruhan, dan skala logaritmik.`
  ],

  subbab: [
    {
      id: 'k10-bab6-s1',
      judul: '1. Pengertian Bilangan Berpangkat, Pangkat Positif, Nol, dan Negatif',
      materi: String.raw`**Eksponen** atau bilangan berpangkat adalah notasi ringkas untuk menyatakan perkalian berulang dari suatu bilangan yang sama. Jika $a$ adalah bilangan real (disebut **basis** atau bilangan pokok) dan $n$ adalah bilangan bulat positif (disebut **pangkat** atau eksponen), maka $a^n$ didefinisikan sebagai perkalian $a$ sebanyak $n$ faktor:
$$a^n = \underbrace{a \times a \times a \times \dots \times a}_{n \text{ faktor}}$$

Agar aturan perpangkatan tetap konsisten untuk seluruh bilangan bulat, definisi eksponen diperluas ke **pangkat nol** dan **pangkat bulat negatif** untuk setiap basis $a \neq 0$:
- **Pangkat Nol:** Setiap bilangan tak nol yang dipangkatkan $0$ bernilai $1$, yakni $a^0 = 1$ (contoh: $7^0 = 1$ dan $(-5)^0 = 1$, sedangkan $0^0$ tidak terdefinisi).
- **Pangkat Bulat Negatif:** Pangkat negatif menyatakan kebalikan (resiprokal) dari pangkat positifnya, yakni $a^{-n} = \frac{1}{a^n}$ (contoh: $2^{-3} = \frac{1}{2^3} = \frac{1}{8}$).`,
      rumus: [
        {
          nama: 'Definisi Pangkat Nol',
          formula: String.raw`a^0 = 1, \quad a \neq 0`,
          keterangan: String.raw`Berlaku untuk semua bilangan real $a$ selain nol.`
        },
        {
          nama: 'Definisi Pangkat Bulat Negatif',
          formula: String.raw`a^{-n} = \frac{1}{a^n} \quad \text{dan} \quad \left(\frac{a}{b}\right)^{-n} = \left(\frac{b}{a}\right)^n`,
          keterangan: String.raw`Untuk $a \neq 0$ dan $b \neq 0$; membalik pecahan akan mengubah tanda pangkatnya.`
        }
      ],
      catatanPenting: String.raw`Perhatikan letak tanda kurung pada basis negatif! Bentuk $(-2)^4 = (-2)\times(-2)\times(-2)\times(-2) = 16$, tetapi $-2^4 = -(2^4) = -16$ karena pangkat dikerjakan lebih dahulu daripada tanda minus di depannya.`
    },
    {
      id: 'k10-bab6-s2',
      judul: '2. Sifat-Sifat Eksponen dan Pangkat Pecahan (Bentuk Akar)',
      materi: String.raw`Operasi perkalian, pembagian, dan pemangkatan pada bilangan berpangkat mengikuti sifat-sifat eksponen yang berlaku untuk bilangan real $a, b > 0$ serta pangkat rasional/real $m, n$. Sifat-sifat ini menjadi kunci dalam menyederhanakan ekspresi aljabar yang rumit.

Selain pangkat bulat, kita mengenal **pangkat pecahan** yang terhubung langsung dengan **bentuk akar**. Untuk $a \ge 0$ dan bilangan bulat $m, n$ dengan $n \ge 2$, bentuk $a^{m/n}$ didefinisikan sebagai akar pangkat $n$ dari $a^m$:
$$a^{\frac{m}{n}} = \sqrt[n]{a^m} = \left(\sqrt[n]{a}\right)^m$$
Sebagai contoh, $8^{2/3} = (\sqrt[3]{8})^2 = 2^2 = 4$. Jika penyebut suatu pecahan memuat bentuk akar seperti $\frac{c}{\sqrt{a} + \sqrt{b}}$, kita dapat **merasionalkan penyebut** dengan mengalikan sekawannya, yaitu $\frac{\sqrt{a} - \sqrt{b}}{\sqrt{a} - \sqrt{b}}$, memanfaatkan identitas $(x+y)(x-y) = x^2 - y^2$.`,
      rumus: [
        {
          nama: 'Perkalian & Pembagian Basis Sama',
          formula: String.raw`a^m \cdot a^n = a^{m+n} \quad \text{dan} \quad \frac{a^m}{a^n} = a^{m-n}`,
          keterangan: String.raw`Jika basis sama dikalikan maka pangkat dijumlahkan; jika dibagi maka pangkat dikurangkan.`
        },
        {
          nama: 'Pangkat Dipangkatkan & Distribusi Pangkat',
          formula: String.raw`(a^m)^n = a^{m \cdot n}, \quad (a \cdot b)^n = a^n \cdot b^n, \quad \left(\frac{a}{b}\right)^n = \frac{a^n}{b^n}`,
          keterangan: String.raw`Pangkat hanya dapat didistribusikan pada operasi perkalian dan pembagian, BUKAN penjumlahan/pengurangan.`
        },
        {
          nama: 'Hubungan Pangkat Pecahan dan Bentuk Akar',
          formula: String.raw`a^{\frac{m}{n}} = \sqrt[n]{a^m}`,
          keterangan: String.raw`Pembilang $m$ menjadi pangkat bilangan, sedangkan penyebut $n$ menjadi indeks akar.`
        }
      ],
      catatanPenting: String.raw`Kesalahan paling fatal yang sering terjadi adalah menganggap $(a + b)^n = a^n + b^n$ atau $\sqrt{a^2 + b^2} = a + b$. Ingat: sifat distribusi pangkat TIDAK berlaku pada penjumlahan maupun pengurangan!`
    },
    {
      id: 'k10-bab6-s3',
      judul: '3. Persamaan Eksponen',
      materi: String.raw`**Persamaan eksponen** adalah persamaan yang variabelnya terletak pada bagian pangkat (eksponen), atau pada basis dan pangkat sekaligus. Strategi dasar menyelesaikan persamaan eksponen adalah menyamakan basis di ruas kiri dan ruas kanan, atau memisalkan bentuk eksponen dasar menjadi variabel baru sehingga terbentuk persamaan polinomial/kuadrat.

Beberapa bentuk standar persamaan eksponen (dengan $a > 0$ dan $a \neq 1$):
1. **Basis Sama dengan Konstanta:** Jika $a^{f(x)} = a^p$, maka $f(x) = p$.
2. **Basis Sama di Kedua Ruas:** Jika $a^{f(x)} = a^{g(x)}$, maka $f(x) = g(x)$.
3. **Basis Berbeda, Pangkat Sama:** Jika $a^{f(x)} = b^{f(x)}$ dengan $a, b > 0$, $a \neq b$, maka haruslah $f(x) = 0$ (sebab $a^0 = b^0 = 1$).
4. **Bentuk Kuadrat:** Persamaan berbentuk $A \cdot (a^x)^2 + B \cdot (a^x) + C = 0$ diselesaikan dengan substitusi $p = a^x$ (dengan syarat mutlak $p > 0$).`,
      rumus: [
        {
          nama: 'Persamaan Eksponen Basis Sama',
          formula: String.raw`a^{f(x)} = a^{g(x)} \iff f(x) = g(x) \quad (a > 0, \; a \neq 1)`,
          keterangan: String.raw`Setelah basis kedua ruas sama, kita cukup menyamakan kedua pangkatnya.`
        },
        {
          nama: 'Persamaan Eksponen Bentuk Kuadrat',
          formula: String.raw`A(a^x)^2 + B(a^x) + C = 0 \xrightarrow{p = a^x > 0} Ap^2 + Bp + C = 0`,
          keterangan: String.raw`Hanya nilai akar $p > 0$ yang dapat menghasilkan solusi real $x$ karena $a^x$ selalu bernilai positif.`
        }
      ],
      catatanPenting: String.raw`Saat menggunakan pemisalan $p = a^x$, selalu buang solusi $p \le 0$! Misalnya jika diperoleh $(p - 4)(p + 2) = 0$ untuk $p = 2^x$, maka $p = -2$ tidak memiliki penyelesaian real karena $2^x > 0$ untuk semua $x \in \mathbb{R}$.`
    },
    {
      id: 'k10-bab6-s4',
      judul: '4. Pertidaksamaan Eksponen',
      materi: String.raw`**Pertidaksamaan eksponen** adalah pertidaksamaan yang memuat variabel pada pangkatnya. Kunci utama dalam menyelesaikan pertidaksamaan eksponen terletak pada **sifat kemonotonan fungsi eksponen** berdasarkan nilai basis $a$:

- **Kasus 1: Basis $a > 1$ (Fungsi Naik).** Semakin besar pangkatnya, semakin besar pula nilai eksponennya. Akibatnya, **tanda pertidaksamaan TETAP** (searah). Contoh: $2^{2x-1} > 2^5 \iff 2x - 1 > 5$.
- **Kasus 2: Basis $0 < a < 1$ (Fungsi Turun).** Semakin besar pangkatnya, nilai pecahannya justru semakin kecil. Akibatnya, **tanda pertidaksamaan BERBALIK ARAH**. Contoh: $\left(\frac{1}{2}\right)^{x+1} \ge \left(\frac{1}{2}\right)^3 \iff x + 1 \le 3$.`,
      rumus: [
        {
          nama: 'Pertidaksamaan Eksponen untuk Basis a > 1',
          formula: String.raw`a^{f(x)} > a^{g(x)} \iff f(x) > g(x) \quad (\text{untuk } a > 1)`,
          keterangan: String.raw`Tanda pertidaksamaan ($>$, $\ge$, $<$, $\le$) dipertahankan tetap.`
        },
        {
          nama: 'Pertidaksamaan Eksponen untuk Basis 0 < a < 1',
          formula: String.raw`a^{f(x)} > a^{g(x)} \iff f(x) < g(x) \quad (\text{untuk } 0 < a < 1)`,
          keterangan: String.raw`Tanda pertidaksamaan WAJIB dibalik arahnya.`
        }
      ],
      catatanPenting: String.raw`Jika ragu dengan basis pecahan seperti $\left(\frac{1}{3}\right)^x$, kamu juga bisa mengubahnya menjadi basis lebih dari $1$, yaitu $3^{-x}$, sehingga tanda pertidaksamaan pada eksponen tidak tertukar saat dibandingkan.`
    },
    {
      id: 'k10-bab6-s5',
      judul: '5. Pengertian, Sifat-Sifat, dan Operasi Logaritma',
      materi: String.raw`**Logaritma** adalah operasi kebalikan (invers) dari perpangkatan yang bertujuan mencari nilai pangkat. Untuk basis $a > 0$, $a \neq 1$, dan **numerus** $b > 0$, logaritma didefinisikan oleh hubungan:
$$\log_a b = c \iff a^c = b$$
*(Catatan notasi: Di banyak buku teks Indonesia, $\log_a b$ juga sering ditulis sebagai $\phantom{}^a\log b$. Keduanya bermakna persis sama, yaitu logaritma dari $b$ dengan bilangan pokok $a$. Jika basis tidak ditulis, seperti $\log 100 = 2$, maka basisnya adalah $10$, sedangkan $\ln x$ adalah logaritma natural berbasis $e \approx 2{,}718$.)*

Dari definisi tersebut lahir identitas dasar: $\log_a a = 1$, $\log_a 1 = 0$, dan $\log_a (a^n) = n$. Operasi penjumlahan dan pengurangan logaritma dengan basis yang sama dapat digabung menggunakan sifat-sifat logaritma di bawah ini.`,
      rumus: [
        {
          nama: 'Definisi Dasar Logaritma',
          formula: String.raw`\log_a b = c \iff a^c = b \quad (a > 0, \; a \neq 1, \; b > 0)`,
          keterangan: String.raw`Syarat terdefinisi: basis harus positif dan tidak sama dengan $1$, sedangkan numerus $b$ harus positif.`
        },
        {
          nama: 'Operasi Perkalian, Pembagian, dan Pangkat Numerus',
          formula: String.raw`\log_a (x \cdot y) = \log_a x + \log_a y, \quad \log_a \left(\frac{x}{y}\right) = \log_a x - \log_a y, \quad \log_a (x^n) = n \cdot \log_a x`,
          keterangan: String.raw`Berlaku untuk $x > 0$ dan $y > 0$ dengan basis $a$ yang sama.`
        },
        {
          nama: 'Pangkat Basis, Penggantian Basis, dan Perkalian Berantai',
          formula: String.raw`\log_{a^m} (b^n) = \frac{n}{m}\log_a b, \quad \log_a b = \frac{\log_c b}{\log_c a} = \frac{1}{\log_b a}, \quad \log_a b \cdot \log_b d = \log_a d`,
          keterangan: String.raw`Sifat penggantian basis sangat ampuh untuk menyatakan suatu logaritma ke dalam variabel yang diketahui.`
        }
      ],
      catatanPenting: String.raw`Jangan tertukar antara $\log_a (x + y)$ dan $\log_a x + \log_a y$! Ingat: $\log_a x + \log_a y = \log_a (x \cdot y)$, sedangkan $\log_a (x + y)$ TIDAK dapat dipecah menjadi penjumlahan logaritma.`
    },
    {
      id: 'k10-bab6-s6',
      judul: '6. Persamaan Logaritma dan Penerapan Eksponen-Logaritma',
      materi: String.raw`**Persamaan logaritma** adalah persamaan yang memuat variabel di dalam numerus atau basis logaritma. Berbeda dengan persamaan eksponen, penyelesaian persamaan logaritma **wajib diuji terhadap syarat numerus dan syarat basis** agar logaritma terdefinisi pada bilangan real:
- Jika $\log_a f(x) = p$, maka $f(x) = a^p$ (otomatis memenuhi $f(x) > 0$ karena $a^p > 0$).
- Jika $\log_a f(x) = \log_a g(x)$, maka kita selesaikan $f(x) = g(x)$ **dengan syarat wajib** $f(x) > 0$ dan $g(x) > 0$.

Dalam kehidupan nyata, eksponen dan logaritma diterapkan secara luas pada:
1. **Pertumbuhan & Bunga Majemuk:** $M_t = M_0 (1 + i)^t$, dengan $M_0$ nilai awal, $i$ laju pertumbuhan per periode, dan $t$ banyak periode.
2. **Peluruhan & Waktu Paruh:** $N_t = N_0 \left(\frac{1}{2}\right)^{\frac{t}{T_{1/2}}}$, dengan $T_{1/2}$ adalah waktu paruh zat.
3. **Skala Logaritmik:** Taraf intensitas bunyi $TI = 10 \log_{10}\left(\frac{I}{I_0}\right)\text{ dB}$ dan derajat keasaman $\text{pH} = -\log_{10}[\text{H}^+]$.`,
      rumus: [
        {
          nama: 'Persamaan Logaritma Basis Sama',
          formula: String.raw`\log_a f(x) = \log_a g(x) \iff f(x) = g(x) \quad \text{dengan syarat } f(x) > 0, \; g(x) > 0`,
          keterangan: String.raw`Akar dari $f(x) = g(x)$ yang membuat numerus bernilai nol atau negatif harus ditolak.`
        },
        {
          nama: 'Model Pertumbuhan dan Peluruhan Eksponensial',
          formula: String.raw`y(t) = y_0 (1 \pm r)^t`,
          keterangan: String.raw`Tanda $(+)$ untuk pertumbuhan dengan laju $r$ per periode, tanda $(-)$ untuk peluruhan/penyusutan.`
        }
      ],
      catatanPenting: String.raw`Pada soal persamaan logaritma TKA berbentuk $\log_a f(x) + \log_a g(x) = c$, syarat numerus dicek pada bentuk ASLI soal ($f(x) > 0$ DAN $g(x) > 0$), bukan hanya pada hasil kalinya $f(x)\cdot g(x) > 0$! Sebab jika $f(x)$ dan $g(x)$ keduanya negatif, hasil kalinya memang positif tetapi masing-masing logaritma awalnya tidak terdefinisi.`
    }
  ],

  contohSoal: [
    {
      id: 'k10-bab6-cs1',
      tingkat: 'Mudah',
      judul: 'Menyederhanakan Bentuk Aljabar Berpangkat Negatif',
      soal: String.raw`Bentuk sederhana dari $\left(\frac{2a^3 b^{-2}}{4a^{-1} b}\right)^{-2}$ untuk $a \neq 0$ dan $b \neq 0$ adalah...`,
      langkahPembahasan: [
        String.raw`Sederhanakan terlebih dahulu bentuk pecahan di dalam tanda kurung menggunakan sifat pembagian eksponen $\frac{x^m}{x^n} = x^{m-n}$:
$$\frac{2a^3 b^{-2}}{4a^{-1} b} = \frac{1}{2} a^{3 - (-1)} b^{-2 - 1} = \frac{1}{2} a^4 b^{-3} = \frac{a^4}{2b^3}$$`,
        String.raw`Gunakan sifat pangkat negatif pada pecahan $\left(\frac{x}{y}\right)^{-n} = \left(\frac{y}{x}\right)^n$:
$$\left(\frac{a^4}{2b^3}\right)^{-2} = \left(\frac{2b^3}{a^4}\right)^2$$`,
        String.raw`Distribusikan pangkat $2$ ke setiap faktor pembilang dan penyebut:
$$\frac{2^2 \cdot (b^3)^2}{(a^4)^2} = \frac{4b^6}{a^8}$$`
      ],
      jawabanAkhir: String.raw`$\frac{4b^6}{a^8}$`
    },
    {
      id: 'k10-bab6-cs2',
      tingkat: 'Sedang',
      judul: 'Persamaan Eksponen Bentuk Kuadrat',
      soal: String.raw`Tentukan himpunan penyelesaian dari persamaan eksponen $9^x - 10 \cdot 3^x + 9 = 0$!`,
      langkahPembahasan: [
        String.raw`Ubah suku $9^x$ ke dalam basis $3$: karena $9 = 3^2$, maka $9^x = (3^2)^x = (3^x)^2$. Persamaan menjadi:
$$(3^x)^2 - 10(3^x) + 9 = 0$$`,
        String.raw`Misalkan $p = 3^x$ dengan syarat $p > 0$, sehingga diperoleh persamaan kuadrat:
$$p^2 - 10p + 9 = 0$$`,
        String.raw`Faktorkan persamaan kuadrat tersebut:
$$(p - 1)(p - 9) = 0 \implies p = 1 \text{ atau } p = 9$$
Keduanya bernilai positif sehingga memenuhi syarat $p > 0$.`,
        String.raw`Kembalikan ke variabel $x$:
- Untuk $p = 1 \implies 3^x = 1 = 3^0 \implies x = 0$.
- Untuk $p = 9 \implies 3^x = 9 = 3^2 \implies x = 2$.`
      ],
      jawabanAkhir: String.raw`$\{0, 2\}$`
    },
    {
      id: 'k10-bab6-cs3',
      tingkat: 'Sulit',
      judul: 'Mengubah Basis Logaritma ke dalam Variabel yang Diketahui',
      soal: String.raw`Diketahui $\log_2 3 = a$ dan $\log_3 5 = b$. Nyatakan nilai $\log_{18} 30$ dalam bentuk $a$ dan $b$!`,
      langkahPembahasan: [
        String.raw`Perhatikan angka yang muncul paling sering pada informasi yang diketahui: angka $3$ muncul di kedua persamaan ($\log_2 3 = a$ dan $\log_3 5 = b$). Oleh karena itu, ubah basis $\log_{18} 30$ menjadi basis $3$:
$$\log_{18} 30 = \frac{\log_3 30}{\log_3 18}$$`,
        String.raw`Faktorkan numerus $30 = 2 \times 3 \times 5$ dan $18 = 2 \times 3^2$, lalu uraikan dengan sifat perkalian dan pangkat logaritma:
$$\frac{\log_3 (2 \cdot 3 \cdot 5)}{\log_3 (2 \cdot 3^2)} = \frac{\log_3 2 + \log_3 3 + \log_3 5}{\log_3 2 + 2\log_3 3}$$`,
        String.raw`Karena $\log_2 3 = a$, maka berdasarkan sifat kebalikan basis diperoleh $\log_3 2 = \frac{1}{a}$. Selain itu $\log_3 3 = 1$ dan $\log_3 5 = b$. Substitusikan ketiganya:
$$\log_{18} 30 = \frac{\frac{1}{a} + 1 + b}{\frac{1}{a} + 2}$$`,
        String.raw`Kalikan pembilang dan penyebut dengan $a$ untuk menghilangkan pecahan bertingkat:
$$\log_{18} 30 = \frac{1 + a + ab}{1 + 2a} = \frac{ab + a + 1}{2a + 1}$$`
      ],
      jawabanAkhir: String.raw`$\frac{ab + a + 1}{2a + 1}$`
    }
  ],

  latihanSoal: [
    {
      id: 'k10-bab6-q1',
      tipe: 'Konseptual',
      tingkat: 'Mudah',
      pertanyaan: String.raw`Hasil dari $27^{\frac{2}{3}} + 16^{\frac{3}{4}} - 5^0$ adalah...`,
      pilihan: [
        String.raw`$14$`,
        String.raw`$15$`,
        String.raw`$16$`,
        String.raw`$17$`,
        String.raw`$18$`
      ],
      kunciIndex: 2,
      pembahasan: String.raw`Ubah masing-masing bilangan pokok menjadi bentuk pangkat prima:
- $27^{\frac{2}{3}} = (3^3)^{\frac{2}{3}} = 3^2 = 9$
- $16^{\frac{3}{4}} = (2^4)^{\frac{3}{4}} = 2^3 = 8$
- $5^0 = 1$

Maka hasil operasinya adalah $9 + 8 - 1 = 16$.`
    },
    {
      id: 'k10-bab6-q2',
      tipe: 'Prosedural',
      tingkat: 'Mudah',
      pertanyaan: String.raw`Bentuk sederhana dari $\frac{(x^2 y^{-3})^2}{x^{-1} y^{-4}}$ untuk $x \neq 0$ dan $y \neq 0$ adalah...`,
      pilihan: [
        String.raw`$\frac{x^3}{y^2}$`,
        String.raw`$\frac{x^5}{y^2}$`,
        String.raw`$x^5 y^2$`,
        String.raw`$\frac{x^5}{y^{10}}$`,
        String.raw`$\frac{x^3}{y^{10}}$`
      ],
      kunciIndex: 1,
      pembahasan: String.raw`Sederhanakan pembilang terlebih dahulu: $(x^2 y^{-3})^2 = x^4 y^{-6}$.
Selanjutnya bagi dengan penyebut:
$$\frac{x^4 y^{-6}}{x^{-1} y^{-4}} = x^{4 - (-1)} y^{-6 - (-4)} = x^5 y^{-2} = \frac{x^5}{y^2}$$`
    },
    {
      id: 'k10-bab6-q3',
      tipe: 'Prosedural',
      tingkat: 'Mudah',
      pertanyaan: String.raw`Dengan merasionalkan penyebutnya, bentuk sederhana dari $\frac{12}{3 - \sqrt{5}}$ adalah...`,
      pilihan: [
        String.raw`$9 - 3\sqrt{5}$`,
        String.raw`$6 + 3\sqrt{5}$`,
        String.raw`$9 + \sqrt{5}$`,
        String.raw`$9 + 3\sqrt{5}$`,
        String.raw`$12 + 3\sqrt{5}$`
      ],
      kunciIndex: 3,
      pembahasan: String.raw`Kalikan pembilang dan penyebut dengan sekawan dari $3 - \sqrt{5}$, yaitu $3 + \sqrt{5}$:
$$\frac{12}{3 - \sqrt{5}} \times \frac{3 + \sqrt{5}}{3 + \sqrt{5}} = \frac{12(3 + \sqrt{5})}{3^2 - (\sqrt{5})^2} = \frac{12(3 + \sqrt{5})}{9 - 5} = \frac{12(3 + \sqrt{5})}{4} = 3(3 + \sqrt{5}) = 9 + 3\sqrt{5}$$`
    },
    {
      id: 'k10-bab6-q4',
      tipe: 'Prosedural',
      tingkat: 'Sedang',
      pertanyaan: String.raw`Nilai $x$ yang memenuhi persamaan eksponen $4^{x+1} = \frac{1}{8^{x-2}}$ adalah...`,
      pilihan: [
        String.raw`$-\frac{4}{5}$`,
        String.raw`$\frac{2}{5}$`,
        String.raw`$\frac{4}{5}$`,
        String.raw`$\frac{6}{5}$`,
        String.raw`$\frac{8}{5}$`
      ],
      kunciIndex: 2,
      pembahasan: String.raw`Samakan kedua ruas ke dalam basis $2$:
- Ruas kiri: $4^{x+1} = (2^2)^{x+1} = 2^{2x + 2}$
- Ruas kanan: $\frac{1}{8^{x-2}} = (2^3)^{-(x-2)} = 2^{-3x + 6}$

Samakan eksponennya:
$$2x + 2 = -3x + 6 \implies 5x = 4 \implies x = \frac{4}{5}$$`
    },
    {
      id: 'k10-bab6-q5',
      tipe: 'Penalaran',
      tingkat: 'Sedang',
      pertanyaan: String.raw`Penyelesaian dari pertidaksamaan eksponen $\left(\frac{1}{3}\right)^{x^2 - 2x} \ge \left(\frac{1}{3}\right)^{x + 4}$ adalah...`,
      pilihan: [
        String.raw`$-1 \le x \le 4$`,
        String.raw`$-4 \le x \le 1$`,
        String.raw`$x \le -1 \text{ atau } x \ge 4$`,
        String.raw`$x \le -4 \text{ atau } x \ge 1$`,
        String.raw`$1 \le x \le 4$`
      ],
      kunciIndex: 0,
      pembahasan: String.raw`Karena basis $a = \frac{1}{3}$ berada pada interval $0 < a < 1$, maka tanda pertidaksamaan pada pangkatnya berbalik arah dari $\ge$ menjadi $\le$:
$$x^2 - 2x \le x + 4$$
$$x^2 - 3x - 4 \le 0$$
$$(x - 4)(x + 1) \le 0$$
Pembuat nolnya adalah $x = -1$ dan $x = 4$. Uji titik $x = 0$ menghasilkan $-4 \le 0$ (benar), sehingga himpunan penyelesaiannya adalah $-1 \le x \le 4$.`
    },
    {
      id: 'k10-bab6-q6',
      tipe: 'Konseptual',
      tingkat: 'Mudah',
      pertanyaan: String.raw`Nilai dari $\log_2 24 + \log_2 4 - \log_2 3$ adalah...`,
      pilihan: [
        String.raw`$3$`,
        String.raw`$4$`,
        String.raw`$5$`,
        String.raw`$6$`,
        String.raw`$8$`
      ],
      kunciIndex: 2,
      pembahasan: String.raw`Gunakan sifat penjumlahan dan pengurangan logaritma dengan basis yang sama ($a = 2$):
$$\log_2 24 + \log_2 4 - \log_2 3 = \log_2 \left(\frac{24 \times 4}{3}\right) = \log_2 (8 \times 4) = \log_2 32 = \log_2 (2^5) = 5$$`
    },
    {
      id: 'k10-bab6-q7',
      tipe: 'Prosedural',
      tingkat: 'Sedang',
      pertanyaan: String.raw`Nilai dari $\log_2 5 \cdot \log_5 9 \cdot \log_3 64$ adalah...`,
      pilihan: [
        String.raw`$6$`,
        String.raw`$8$`,
        String.raw`$9$`,
        String.raw`$10$`,
        String.raw`$12$`
      ],
      kunciIndex: 4,
      pembahasan: String.raw`Ubah $9 = 3^2$ dan $64 = 2^6$, lalu keluarkan pangkat numerusnya ke depan:
$$\log_2 5 \cdot \log_5 (3^2) \cdot \log_3 (2^6) = 2 \cdot 6 \cdot (\log_2 5 \cdot \log_5 3 \cdot \log_3 2)$$
Gunakan sifat perkalian berantai logaritma $\log_2 5 \cdot \log_5 3 \cdot \log_3 2 = \log_2 2 = 1$:
$$12 \times 1 = 12$$`
    },
    {
      id: 'k10-bab6-q8',
      tipe: 'Penalaran',
      tingkat: 'Sedang',
      pertanyaan: String.raw`Penyelesaian dari persamaan logaritma $\log_2 (x - 1) + \log_2 (x - 3) = 3$ adalah...`,
      pilihan: [
        String.raw`$x = -1 \text{ atau } x = 5$`,
        String.raw`$x = 5 \text{ saja}$`,
        String.raw`$x = -1 \text{ saja}$`,
        String.raw`$x = 4 \text{ saja}$`,
        String.raw`$x = 1 \text{ atau } x = 5$`
      ],
      kunciIndex: 1,
      pembahasan: String.raw`Tentukan syarat numerus terlebih dahulu pada bentuk awal:
$x - 1 > 0 \implies x > 1$ dan $x - 3 > 0 \implies x > 3$. Irisan syaratnya adalah $x > 3$.

Selanjutnya gabungkan logaritma di ruas kiri:
$$\log_2 [(x - 1)(x - 3)] = 3$$
$$(x - 1)(x - 3) = 2^3$$
$$x^2 - 4x + 3 = 8 \implies x^2 - 4x - 5 = 0 \implies (x - 5)(x + 1) = 0$$
Diperoleh $x = 5$ atau $x = -1$. Karena syarat wajib $x > 3$, nilai $x = -1$ ditolak. Jadi penyelesaiannya hanya $x = 5$ saja.`
    },
    {
      id: 'k10-bab6-q9',
      tipe: 'Kontekstual',
      tingkat: 'Sedang',
      pertanyaan: String.raw`Suatu kultur bakteri pada awal pengamatan berjumlah $500$ bakteri. Jika setiap $30$ menit setiap bakteri membelah diri menjadi dua, maka jumlah bakteri setelah $3$ jam adalah...`,
      pilihan: [
        String.raw`$16.000$ bakteri`,
        String.raw`$24.000$ bakteri`,
        String.raw`$32.000$ bakteri`,
        String.raw`$48.000$ bakteri`,
        String.raw`$64.000$ bakteri`
      ],
      kunciIndex: 2,
      pembahasan: String.raw`Waktu pengamatan $3$ jam $= 180$ menit. Banyaknya periode pembelahan setiap $30$ menit adalah:
$$n = \frac{180}{30} = 6 \text{ kali}$$
Jumlah bakteri setelah $6$ periode pembelahan:
$$N = N_0 \cdot 2^n = 500 \cdot 2^6 = 500 \times 64 = 32.000 \text{ bakteri}$$`
    },
    {
      id: 'k10-bab6-q10',
      tipe: 'Kontekstual',
      tingkat: 'Sulit',
      pertanyaan: String.raw`Taraf intensitas bunyi dirumuskan oleh $TI = 10 \log_{10} \left(\frac{I}{I_0}\right)\text{ dB}$, dengan $I$ menyatakan intensitas bunyi dan $I_0$ intensitas ambang pendengaran. Jika sebuah mesin cetak menghasilkan taraf intensitas bunyi sebesar $70\text{ dB}$, maka taraf intensitas bunyi ketika $100$ mesin cetak identik dinyalakan bersamaan di tempat yang sama adalah...`,
      pilihan: [
        String.raw`$72\text{ dB}$`,
        String.raw`$80\text{ dB}$`,
        String.raw`$85\text{ dB}$`,
        String.raw`$90\text{ dB}$`,
        String.raw`$170\text{ dB}$`
      ],
      kunciIndex: 3,
      pembahasan: String.raw`Misalkan intensitas $1$ mesin adalah $I_1$, maka diketahui $TI_1 = 10 \log_{10}\left(\frac{I_1}{I_0}\right) = 70\text{ dB}$.
Ketika $100$ mesin identik dinyalakan bersamaan, intensitas totalnya menjadi $I_{\text{total}} = 100 I_1$.
Gunakan sifat perkalian logaritma:
$$TI_{\text{total}} = 10 \log_{10}\left(\frac{100 I_1}{I_0}\right) = 10 \left[\log_{10} 100 + \log_{10}\left(\frac{I_1}{I_0}\right)\right]$$
$$TI_{\text{total}} = 10 \log_{10}(10^2) + 10 \log_{10}\left(\frac{I_1}{I_0}\right) = 10(2) + 70 = 20 + 70 = 90\text{ dB}$$`
    }
  ],

  rangkuman: [
    {
      judul: 'Sifat Inti Eksponen & Pangkat Pecahan',
      poin: String.raw`Perkalian basis sama menjumlahkan pangkat, pembagian mengurangkan pangkat, pangkat negatif membalik pecahan, dan pangkat pecahan setara dengan bentuk akar.`,
      rumusKunci: String.raw`a^m \cdot a^n = a^{m+n}, \quad a^{-n} = \frac{1}{a^n}, \quad a^{\frac{m}{n}} = \sqrt[n]{a^m}`
    },
    {
      judul: 'Aturan Tanda Pertidaksamaan Eksponen',
      poin: String.raw`Tanda pertidaksamaan pada pangkat tetap jika basis $a > 1$, namun wajib dibalik arahnya jika basis berada pada interval $0 < a < 1$.`,
      rumusKunci: String.raw`0 < a < 1: \quad a^{f(x)} \ge a^{g(x)} \iff f(x) \le g(x)`
    },
    {
      judul: 'Definisi & Operasi Aljabar Logaritma',
      poin: String.raw`Logaritma adalah invers dari eksponen dengan syarat basis $a > 0, a \neq 1$ dan numerus $b > 0$. Penjumlahan logaritma setara dengan logaritma perkalian numerusnya.`,
      rumusKunci: String.raw`\log_a b = c \iff a^c = b, \quad \log_a x + \log_a y = \log_a (xy)`
    },
    {
      judul: 'Penggantian Basis & Syarat Persamaan Logaritma',
      poin: String.raw`Basis logaritma dapat diganti ke basis baru $c$ sesuka kita ($c > 0, c \neq 1$), dan setiap solusi persamaan logaritma wajib memenuhi syarat numerus positif.`,
      rumusKunci: String.raw`\log_a b = \frac{\log_c b}{\log_c a}, \quad \log_a b \cdot \log_b d = \log_a d`
    }
  ]
};

const bab7 = {
  id: 'k10-bab7',
  grade: 10,
  gradeCategory: 'FOUNDATION',
  chapterNumber: 7,
  title: 'Barisan dan Deret',
  subtitle: 'Pola bilangan, barisan & deret aritmetika, barisan & deret geometri, deret tak hingga, serta aplikasinya',
  icon: '🪜',
  color: '#14b8a6',
  difficulty: 'Dasar',
  estimatedMinutes: 55,
  isEnrichment: false,
  curriculumNote: 'Materi inti Matematika Umum Fase E (Kelas 10 SMA/SMK) yang sangat sering diujikan dalam penalaran kuantitatif dan numerasi TKA.',
  relatedLevelRange: [26, 30],

  pengantar: {
    ringkasan: String.raw`Keteraturan adalah bahasa alam semesta. Mulai dari susunan nomor rumah di sepanjang jalan, penambahan kursi bertingkat di gedung bioskop, pola kelopak bunga matahari, hingga pantulan bola basket yang lama-kelamaan berhenti—semuanya membentuk urutan bilangan dengan aturan tertentu yang disebut **barisan**, sedangkan penjumlahan suku-sukunya disebut **deret**.

Dalam Matematika SMA/SMK dan soal-soal TKA, topik Barisan dan Deret menjadi jembatan antara keterampilan berhitung pola dengan pemodelan dunia nyata. Kamu akan mempelajari dua keluarga besar pola yang paling fundamental: **Aritmetika** (pertambahan/pengurangan tetap) dan **Geometri** (perkalian/rasio tetap), lengkap dengan keajaiban menjumlahkan tak berhingga banyaknya suku pada **deret geometri tak hingga**.`,
    aplikasiNyata: [
      {
        judul: 'Perencanaan Keuangan: Bunga Tunggal & Bunga Majemuk',
        deskripsi: String.raw`Pertumbuhan tabungan dengan bunga tunggal mengikuti barisan aritmetika, sedangkan investasi deposito atau reksa dana berbunga majemuk mengikuti barisan geometri.`
      },
      {
        judul: 'Arsitektur Stadion & Produksi Industri Bertahap',
        deskripsi: String.raw`Arsitek menghitung total kapasitas ribuan kursi tribun melingkar yang bertambah tetap tiap baris menggunakan rumus deret aritmetika.`
      },
      {
        judul: 'Fisika Gerak Pantulan & Efek Pengganda Ekonomi',
        deskripsi: String.raw`Total jarak tempuh pegas atau bola yang memantul berulang kali serta efek perputaran uang di masyarakat (multiplier effect) dihitung secara eksak memakai deret geometri tak hingga.`
      }
    ]
  },

  tujuanPembelajaran: [
    String.raw`Mengenali berbagai aturan pola bilangan dan memprediksi suku-suku berikutnya dari suatu barisan.`,
    String.raw`Menentukan rumus suku ke-$n$ ($U_n$) serta jumlah $n$ suku pertama ($S_n$) pada barisan dan deret aritmetika.`,
    String.raw`Menentukan rumus suku ke-$n$ ($U_n$) serta jumlah $n$ suku pertama ($S_n$) pada barisan dan deret geometri.`,
    String.raw`Memahami syarat konvergensi ($|r| < 1$) dan menghitung jumlah deret geometri tak hingga beserta suku ganjil/genapnya.`,
    String.raw`Memecahkan masalah kontekstual seperti target produksi, kapasitas gedung, bunga tunggal/majemuk, dan panjang lintasan bola memantul.`
  ],

  subbab: [
    {
      id: 'k10-bab7-s1',
      judul: '1. Pola Bilangan',
      materi: String.raw`**Barisan bilangan** adalah urutan bilangan $U_1, U_2, U_3, \dots, U_n$ yang disusun berdasarkan aturan atau pola tertentu. Setiap bilangan dalam barisan disebut **suku** (suku pertama $U_1$, suku kedua $U_2$, hingga suku ke-$n$ yakni $U_n$).

Beberapa pola bilangan klasik yang sering muncul dalam soal penalaran pola:
- **Pola Bilangan Ganjil:** $1, 3, 5, 7, \dots$ dengan $U_n = 2n - 1$ (jumlah $n$ bilangan ganjil pertama adalah $n^2$).
- **Pola Bilangan Genap:** $2, 4, 6, 8, \dots$ dengan $U_n = 2n$.
- **Pola Bilangan Persegi:** $1, 4, 9, 16, \dots$ dengan $U_n = n^2$.
- **Pola Bilangan Segitiga:** $1, 3, 6, 10, 15, \dots$ dengan $U_n = \frac{n(n + 1)}{2}$.
- **Barisan Fibonacci:** $1, 1, 2, 3, 5, 8, 13, \dots$ dengan aturan setiap suku mulai suku ke-$3$ merupakan jumlah dua suku tepat di depannya ($U_n = U_{n-1} + U_{n-2}$).
- **Pola Bertingkat:** Barisan yang selisih antar sukunya baru menjadi konstan pada tingkat kedua, contohnya $2, 5, 10, 17, 26, \dots$ (selisihnya $+3, +5, +7, +9, \dots$).`,
      rumus: [
        {
          nama: 'Hubungan Suku ke-n dengan Jumlah n Suku Pertama',
          formula: String.raw`U_n = S_n - S_{n-1} \quad (\text{untuk } n \ge 2), \quad U_1 = S_1`,
          keterangan: String.raw`Rumus universal yang berlaku untuk SEMUA jenis deret (baik aritmetika, geometri, maupun pola lainnya).`
        }
      ],
      catatanPenting: String.raw`Ketika menghadapi soal pola bilangan TKA, langkah pertama yang paling efektif adalah memeriksa **selisih** antar suku berdekatan, lalu **rasio** (pembagian), baru kemudian memeriksa pola bertingkat atau pola lompat satu suku.`
    },
    {
      id: 'k10-bab7-s2',
      judul: '2. Barisan Aritmetika dan Rumus Suku ke-n',
      materi: String.raw`**Barisan aritmetika** adalah barisan bilangan yang selisih antara dua suku berurutan selalu tetap (konstan). Selisih tetap ini disebut **beda** ($b$), yang dirumuskan oleh:
$$b = U_2 - U_1 = U_3 - U_2 = \dots = U_n - U_{n-1}$$
- Jika $b > 0$, barisan aritmetika naik (contoh: $4, 9, 14, 19, \dots$ dengan $b = 5$).
- Jika $b < 0$, barisan aritmetika turun (contoh: $20, 17, 14, 11, \dots$ dengan $b = -3$).

Jika suku pertama dilambangkan dengan $a = U_1$, maka $U_2 = a + b$, $U_3 = a + 2b$, dan secara umum suku ke-$n$ adalah $U_n = a + (n - 1)b$. Jika tiga bilangan $x, y, z$ membentuk barisan aritmetika, berlaku syarat suku tengah $2y = x + z$.`,
      rumus: [
        {
          nama: 'Rumus Suku ke-n Barisan Aritmetika',
          formula: String.raw`U_n = a + (n - 1)b`,
          keterangan: String.raw`$a = U_1$ adalah suku pertama, $b$ adalah beda, dan $n$ adalah nomor urut suku.`
        },
        {
          nama: 'Mencari Beda dari Dua Suku Sembarang',
          formula: String.raw`b = \frac{U_p - U_q}{p - q}`,
          keterangan: String.raw`Memudahkan mencari nilai beda $b$ secara langsung jika diketahui dua suku $U_p$ dan $U_q$ tanpa eliminasi panjang.`
        }
      ],
      catatanPenting: String.raw`Perhatikan bahwa pada rumus $U_n = a + (n - 1)b$, koefisien dari $b$ selalu satu kurangnya dari nomor suku (misal $U_{10} = a + 9b$). Selain itu, kita juga bisa melompat langsung dari suku ke-$q$ ke suku ke-$p$ dengan $U_p = U_q + (p - q)b$.`
    },
    {
      id: 'k10-bab7-s3',
      judul: '3. Deret Aritmetika',
      materi: String.raw`**Deret aritmetika** adalah penjumlahan beruntun dari suku-suku suatu barisan aritmetika:
$$S_n = U_1 + U_2 + U_3 + \dots + U_n$$
Kisah klasik matematikawan Carl Friedrich Gauss sewaktu kecil menunjukkan cara cerdas menjumlahkan $1 + 2 + 3 + \dots + 100$: jika deret ditulis maju lalu dijumlahkan dengan deret yang sama yang ditulis mundur, setiap pasangan suku menghasilkan nilai tetap $a + U_n$ sebanyak $n$ pasang, sehingga $2S_n = n(a + U_n)$.

Dengan mensubstitusikan $U_n = a + (n - 1)b$, kita memperoleh dua bentuk rumus jumlah $n$ suku pertama deret aritmetika yang saling melengkapi.`,
      rumus: [
        {
          nama: 'Jumlah n Suku Pertama Deret Aritmetika',
          formula: String.raw`S_n = \frac{n}{2}(a + U_n) = \frac{n}{2}\left(2a + (n - 1)b\right)`,
          keterangan: String.raw`Gunakan bentuk pertama jika suku terakhir $U_n$ sudah diketahui; gunakan bentuk kedua jika diketahui $a$ dan $b$.`
        }
      ],
      catatanPenting: String.raw`Hati-hati membedakan kata **"pada bulan ke-$n$"** (berarti mencari $U_n$) dengan **"selama $n$ bulan pertama"** atau **"total hingga bulan ke-$n$"** (berarti mencari jumlah $S_n$)!`
    },
    {
      id: 'k10-bab7-s4',
      judul: '4. Barisan Geometri, Rumus Suku ke-n, dan Deret Geometri',
      materi: String.raw`**Barisan geometri** adalah barisan bilangan yang perbandingan (hasil bagi) antara dua suku berurutan selalu tetap. Perbandingan tetap ini disebut **rasio** ($r$), dengan $a \neq 0$ dan $r \neq 0$:
$$r = \frac{U_2}{U_1} = \frac{U_3}{U_2} = \dots = \frac{U_n}{U_{n-1}}$$
Karena setiap langkah dikalikan dengan $r$, maka $U_1 = a$, $U_2 = ar$, $U_3 = ar^2$, hingga diperoleh rumus suku ke-$n$ barisan geometri: $U_n = a \cdot r^{n-1}$. Jika tiga bilangan $x, y, z$ membentuk barisan geometri, berlaku sifat rata-rata geometris $y^2 = x \cdot z$.

Penjumlahan $n$ suku pertama barisan geometri disebut **deret geometri** ($S_n = a + ar + ar^2 + \dots + ar^{n-1}$). Dengan mengalikan $S_n$ terhadap $r$ lalu mengurangkannya, diperoleh rumus $S_n$ untuk $r \neq 1$. (Jika $r = 1$, semua sukunya bernilai $a$, sehingga $S_n = n \cdot a$.)`,
      rumus: [
        {
          nama: 'Rumus Suku ke-n Barisan Geometri',
          formula: String.raw`U_n = a \cdot r^{n-1}`,
          keterangan: String.raw`$a$ adalah suku pertama, $r$ adalah rasio pengali antar suku.`
        },
        {
          nama: 'Jumlah n Suku Pertama Deret Geometri (r ≠ 1)',
          formula: String.raw`S_n = \frac{a(r^n - 1)}{r - 1} \quad \text{atau} \quad S_n = \frac{a(1 - r^n)}{1 - r}`,
          keterangan: String.raw`Kedua rumus menghasilkan nilai yang sama persis; bentuk pertama praktis untuk $r > 1$, bentuk kedua praktis untuk $r < 1$.`
        }
      ],
      catatanPenting: String.raw`Jika dalam soal diketahui $r^2 = 9$ atau $r^4 = 81$ (pangkat genap), ingat bahwa secara aljabar terdapat dua kemungkinan tanda rasio, yaitu $r = 3$ atau $r = -3$. Periksa keterangan soal apakah "semua sukunya positif" atau "rasio positif" untuk memilih tanda yang tepat!`
    },
    {
      id: 'k10-bab7-s5',
      judul: '5. Deret Geometri Tak Hingga dan Penerapan Barisan-Deret',
      materi: String.raw`Apa yang terjadi jika suku-suku suatu deret geometri dijumlahkan terus-menerus tanpa batas ($n \to \infty$)?
- Jika $|r| < 1$ (artinya $-1 < r < 1$ dengan $r \neq 0$), nilai $r^n$ akan semakin mengecil mendekati $0$ saat $n \to \infty$. Deret semacam ini disebut **konvergen** (memusat) dan memiliki jumlah berhingga $S_\infty = \frac{a}{1 - r}$.
- Jika $|r| \ge 1$, nilai sukunya tidak mengecil menuju nol sehingga jumlahnya tidak terbatas; deret disebut **divergen**.

Pada deret geometri tak hingga konvergen, deret juga dapat dipisah menjadi deret suku-suku bernomor ganjil ($U_1 + U_3 + U_5 + \dots = \frac{a}{1 - r^2}$) dan suku-suku bernomor genap ($U_2 + U_4 + U_6 + \dots = \frac{ar}{1 - r^2}$), sehingga berlaku hubungan elegan $r = \frac{S_{\text{genap}}}{S_{\text{ganjil}}}$.

**Penerapan Utama Barisan dan Deret:**
1. **Bunga Tunggal (Aritmetika):** Modal akhir setelah $n$ periode dengan suku bunga tunggal $i$ adalah $M_n = M_0 (1 + n \cdot i)$.
2. **Bunga Majemuk / Pertumbuhan (Geometri):** Modal akhir setelah $n$ periode dengan bunga majemuk $i$ per periode adalah $M_n = M_0 (1 + i)^n$.
3. **Lintasan Bola Memantul (Deret Tak Hingga):** Bola yang dijatuhkan vertikal dari ketinggian $h_0$ dengan rasio pantulan $r$ ($0 < r < 1$) menempuh lintasan turun pertama $h_0$, lalu naik dan turun berulang kali, sehingga total panjang lintasannya sampai berhenti adalah $L = h_0 \cdot \frac{1 + r}{1 - r}$.`,
      rumus: [
        {
          nama: 'Jumlah Deret Geometri Tak Hingga Konvergen',
          formula: String.raw`S_\infty = \frac{a}{1 - r}, \quad \text{syarat: } -1 < r < 1`,
          keterangan: String.raw`Berlaku pula pemisahan $S_\infty = S_{\text{ganjil}} + S_{\text{genap}}$ dengan $r = \frac{S_{\text{genap}}}{S_{\text{ganjil}}}$.`
        },
        {
          nama: 'Bunga Tunggal vs Bunga Majemuk',
          formula: String.raw`M_n = M_0(1 + n \cdot i) \quad \text{dan} \quad M_n = M_0(1 + i)^n`,
          keterangan: String.raw`Bunga tunggal dihitung tetap dari modal awal $M_0$, sedangkan bunga majemuk dihitung dari saldo periode sebelumnya.`
        },
        {
          nama: 'Total Lintasan Bola Dijatuhkan dari Ketinggian Awal',
          formula: String.raw`L_{\text{total}} = S_{\text{turun}} + S_{\text{naik}} = h_0 \left(\frac{1 + r}{1 - r}\right)`,
          keterangan: String.raw`Khusus untuk bola yang DIJATUHKAN dari ketinggian $h_0$. Jika bola DILEMPAR vertikal ke atas dari lantai hingga tinggi $h_0$, lintasan naik pertama ikut terhitung sehingga $L_{\text{total}} = 2 \cdot \frac{h_0}{1 - r}$.`
        }
      ],
      catatanPenting: String.raw`Selalu cermati cara bola mulai bergerak pada soal fisika-matematika: jika **dijatuhkan** dari atas, lintasan awal $h_0$ hanya dilalui satu kali (saat turun). Jika **dilempar ke atas** dari tanah, lintasan awal $h_0$ dilalui dua kali (naik dan turun)!`
    }
  ],

  contohSoal: [
    {
      id: 'k10-bab7-cs1',
      tingkat: 'Mudah',
      judul: 'Menentukan Suku ke-n dan Jumlah Deret Aritmetika',
      soal: String.raw`Suatu barisan aritmetika memiliki suku ke-$3$ sama dengan $11$ dan suku ke-$7$ sama dengan $23$. Tentukan nilai suku ke-$15$ dan jumlah $10$ suku pertama deret tersebut!`,
      langkahPembahasan: [
        String.raw`Diketahui $U_3 = 11$ dan $U_7 = 23$. Hitung beda ($b$) menggunakan selisih kedua suku:
$$b = \frac{U_7 - U_3}{7 - 3} = \frac{23 - 11}{4} = \frac{12}{4} = 3$$`,
        String.raw`Substitusikan $b = 3$ ke persamaan $U_3 = a + 2b = 11$ untuk mencari suku pertama ($a$):
$$a + 2(3) = 11 \implies a = 11 - 6 = 5$$`,
        String.raw`Hitung nilai suku ke-$15$:
$$U_{15} = a + 14b = 5 + 14(3) = 5 + 42 = 47$$`,
        String.raw`Hitung jumlah $10$ suku pertama ($S_{10}$):
$$S_{10} = \frac{10}{2}\left(2a + (10 - 1)b\right) = 5\left(2(5) + 9(3)\right) = 5(10 + 27) = 5 \times 37 = 185$$`
      ],
      jawabanAkhir: String.raw`$U_{15} = 47$ dan $S_{10} = 185$`
    },
    {
      id: 'k10-bab7-cs2',
      tingkat: 'Sedang',
      judul: 'Menghitung Jumlah Deret Geometri dari Dua Suku',
      soal: String.raw`Suatu barisan geometri dengan rasio positif memiliki suku ke-$2$ sebesar $6$ dan suku ke-$4$ sebesar $54$. Tentukan jumlah $6$ suku pertama deret geometri tersebut!`,
      langkahPembahasan: [
        String.raw`Tuliskan suku yang diketahui dalam bentuk $U_n = a \cdot r^{n-1}$:
$$U_2 = ar = 6 \quad \text{dan} \quad U_4 = ar^3 = 54$$`,
        String.raw`Bagi $U_4$ dengan $U_2$ untuk memperoleh nilai rasio $r$:
$$\frac{ar^3}{ar} = \frac{54}{6} \implies r^2 = 9$$
Karena diketahui rasio bernilai positif ($r > 0$), maka $r = 3$.`,
        String.raw`Substitusikan $r = 3$ ke $ar = 6$ sehingga diperoleh suku pertama $a = \frac{6}{3} = 2$.`,
        String.raw`Hitung jumlah $6$ suku pertama ($S_6$) dengan rumus deret geometri untuk $r > 1$:
$$S_6 = \frac{a(r^6 - 1)}{r - 1} = \frac{2(3^6 - 1)}{3 - 1} = \frac{2(729 - 1)}{2} = 728$$`
      ],
      jawabanAkhir: String.raw`$728$`
    },
    {
      id: 'k10-bab7-cs3',
      tingkat: 'Sulit',
      judul: 'Panjang Total Lintasan Bola Memantul',
      soal: String.raw`Sebuah bola tenis dijatuhkan vertikal dari ketinggian $12\text{ m}$ di atas lantai datar. Setiap kali memantul, bola mencapai ketinggian $\frac{2}{3}$ dari ketinggian sebelumnya. Tentukan total panjang lintasan yang ditempuh bola tersebut sampai berhenti!`,
      langkahPembahasan: [
        String.raw`Pisahkan gerak bola menjadi dua deret geometri tak hingga yang terpisah, yaitu **lintasan turun** dan **lintasan naik**, agar tidak terjadi kesalahan perhitungan.`,
        String.raw`**Lintasan turun:** Tinggi jatuh pertama adalah $a_{\text{turun}} = 12\text{ m}$, disusul $12 \times \frac{2}{3} = 8\text{ m}$, dan seterusnya dengan rasio $r = \frac{2}{3}$.
$$S_{\text{turun}} = \frac{a_{\text{turun}}}{1 - r} = \frac{12}{1 - \frac{2}{3}} = \frac{12}{\frac{1}{3}} = 36\text{ m}$$`,
        String.raw`**Lintasan naik:** Pantulan naik pertama mencapai tinggi $a_{\text{naik}} = 12 \times \frac{2}{3} = 8\text{ m}$ dengan rasio yang sama $r = \frac{2}{3}$.
$$S_{\text{naik}} = \frac{a_{\text{naik}}}{1 - r} = \frac{8}{1 - \frac{2}{3}} = \frac{8}{\frac{1}{3}} = 24\text{ m}$$`,
        String.raw`Jumlahkan seluruh lintasan turun dan naik:
$$L_{\text{total}} = S_{\text{turun}} + S_{\text{naik}} = 36 + 24 = 60\text{ m}$$
*(Verifikasi rumus cepat: $L_{\text{total}} = 12 \cdot \frac{1 + 2/3}{1 - 2/3} = 12 \cdot \frac{5/3}{1/3} = 12 \times 5 = 60\text{ m}$.)*`
      ],
      jawabanAkhir: String.raw`$60\text{ m}$`
    }
  ],

  latihanSoal: [
    {
      id: 'k10-bab7-q1',
      tipe: 'Konseptual',
      tingkat: 'Mudah',
      pertanyaan: String.raw`Dua suku berikutnya dari pola bilangan $3, 7, 13, 21, 31, \dots$ adalah...`,
      pilihan: [
        String.raw`$41 \text{ dan } 53$`,
        String.raw`$43 \text{ dan } 55$`,
        String.raw`$43 \text{ dan } 57$`,
        String.raw`$45 \text{ dan } 59$`,
        String.raw`$43 \text{ dan } 59$`
      ],
      kunciIndex: 2,
      pembahasan: String.raw`Perhatikan selisih antar suku berdekatan:
$7 - 3 = 4$, $13 - 7 = 6$, $21 - 13 = 8$, $31 - 21 = 10$.
Selisihnya membentuk bilangan genap berurutan ($+4, +6, +8, +10$), sehingga dua selisih berikutnya adalah $+12$ dan $+14$:
- Suku ke-$6 = 31 + 12 = 43$
- Suku ke-$7 = 43 + 14 = 57$`
    },
    {
      id: 'k10-bab7-q2',
      tipe: 'Prosedural',
      tingkat: 'Mudah',
      pertanyaan: String.raw`Nilai suku ke-$25$ dari barisan aritmetika $17, 14, 11, 8, \dots$ adalah...`,
      pilihan: [
        String.raw`$-55$`,
        String.raw`$-52$`,
        String.raw`$-58$`,
        String.raw`$55$`,
        String.raw`$89$`
      ],
      kunciIndex: 0,
      pembahasan: String.raw`Dari barisan diketahui suku pertama $a = 17$ dan beda $b = 14 - 17 = -3$.
Substitusikan ke rumus $U_n = a + (n - 1)b$:
$$U_{25} = 17 + (25 - 1)(-3) = 17 + 24(-3) = 17 - 72 = -55$$`
    },
    {
      id: 'k10-bab7-q3',
      tipe: 'Prosedural',
      tingkat: 'Sedang',
      pertanyaan: String.raw`Jumlah semua bilangan asli kelipatan $4$ yang terletak di antara $10$ dan $99$ adalah...`,
      pilihan: [
        String.raw`$1.080$`,
        String.raw`$1.134$`,
        String.raw`$1.152$`,
        String.raw`$1.188$`,
        String.raw`$1.242$`
      ],
      kunciIndex: 3,
      pembahasan: String.raw`Bilangan asli kelipatan $4$ di antara $10$ dan $99$ adalah $12, 16, 20, \dots, 96$.
Ini adalah deret aritmetika dengan $a = 12$, $b = 4$, dan $U_n = 96$.
Cari banyaknya suku ($n$):
$$12 + (n - 1)4 = 96 \implies 4(n - 1) = 84 \implies n - 1 = 21 \implies n = 22$$
Hitung jumlahnya:
$$S_{22} = \frac{22}{2}(a + U_{22}) = 11(12 + 96) = 11 \times 108 = 1.188$$`
    },
    {
      id: 'k10-bab7-q4',
      tipe: 'Kontekstual',
      tingkat: 'Mudah',
      pertanyaan: String.raw`Di sebuah aula pertunjukan, baris paling depan terdiri atas $15$ kursi, baris kedua $19$ kursi, baris ketiga $23$ kursi, dan seterusnya selalu bertambah secara tetap. Jika terdapat $12$ baris kursi di dalam aula tersebut, kapasitas total kursi seluruhnya adalah...`,
      pilihan: [
        String.raw`$420$ kursi`,
        String.raw`$444$ kursi`,
        String.raw`$456$ kursi`,
        String.raw`$468$ kursi`,
        String.raw`$480$ kursi`
      ],
      kunciIndex: 1,
      pembahasan: String.raw`Susunan kursi membentuk deret aritmetika dengan $a = 15$, $b = 19 - 15 = 4$, dan banyak baris $n = 12$.
Kapasitas total gedung adalah $S_{12}$:
$$S_{12} = \frac{12}{2}\left(2(15) + (12 - 1)(4)\right) = 6(30 + 44) = 6 \times 74 = 444 \text{ kursi}$$`
    },
    {
      id: 'k10-bab7-q5',
      tipe: 'Prosedural',
      tingkat: 'Mudah',
      pertanyaan: String.raw`Diketahui barisan geometri $64, 32, 16, 8, \dots$. Nilai suku ke-$9$ dari barisan tersebut adalah...`,
      pilihan: [
        String.raw`$1$`,
        String.raw`$\frac{1}{2}$`,
        String.raw`$\frac{1}{4}$`,
        String.raw`$\frac{1}{8}$`,
        String.raw`$\frac{1}{16}$`
      ],
      kunciIndex: 2,
      pembahasan: String.raw`Diketahui suku pertama $a = 64 = 2^6$ dan rasio $r = \frac{32}{64} = \frac{1}{2} = 2^{-1}$.
Maka suku ke-$9$ adalah:
$$U_9 = a \cdot r^{9-1} = 2^6 \cdot (2^{-1})^8 = 2^6 \cdot 2^{-8} = 2^{-2} = \frac{1}{4}$$`
    },
    {
      id: 'k10-bab7-q6',
      tipe: 'Penalaran',
      tingkat: 'Sedang',
      pertanyaan: String.raw`Tiga bilangan $(x - 1)$, $(x + 2)$, dan $(2x + 4)$ secara berurutan membentuk barisan geometri. Jika ketiga bilangan tersebut bernilai positif, maka rasio barisan geometri itu adalah...`,
      pilihan: [
        String.raw`$\frac{1}{2}$`,
        String.raw`$1$`,
        String.raw`$\frac{3}{2}$`,
        String.raw`$2$`,
        String.raw`$3$`
      ],
      kunciIndex: 3,
      pembahasan: String.raw`Gunakan sifat suku tengah barisan geometri $U_2^2 = U_1 \cdot U_3$:
$$(x + 2)^2 = (x - 1)(2x + 4)$$
$$x^2 + 4x + 4 = 2x^2 + 2x - 4$$
$$x^2 - 2x - 8 = 0 \implies (x - 4)(x + 2) = 0$$
Diperoleh $x = 4$ atau $x = -2$.
- Jika $x = -2$, ketiga bilangan menjadi $-3, 0, 0$ (tidak memenuhi syarat positif).
- Jika $x = 4$, ketiga bilangan menjadi $3, 6, 12$ (semuanya positif).

Rasionya adalah $r = \frac{6}{3} = 2$.`
    },
    {
      id: 'k10-bab7-q7',
      tipe: 'Kontekstual',
      tingkat: 'Sedang',
      pertanyaan: String.raw`Seutas tali dipotong menjadi $5$ bagian dengan panjang masing-masing potongan membentuk barisan geometri. Jika potongan tali terpendek adalah $4\text{ cm}$ dan potongan terpanjang adalah $324\text{ cm}$, maka panjang tali mula-mula sebelum dipotong adalah...`,
      pilihan: [
        String.raw`$364\text{ cm}$`,
        String.raw`$440\text{ cm}$`,
        String.raw`$484\text{ cm}$`,
        String.raw`$524\text{ cm}$`,
        String.raw`$728\text{ cm}$`
      ],
      kunciIndex: 2,
      pembahasan: String.raw`Misalkan panjang potongan terurut naik dengan $U_1 = a = 4\text{ cm}$ dan $U_5 = ar^4 = 324\text{ cm}$ ($r > 0$).
$$4 \cdot r^4 = 324 \implies r^4 = 81 = 3^4 \implies r = 3$$
Panjang tali mula-mula adalah jumlah kelima potongan ($S_5$):
$$S_5 = \frac{a(r^5 - 1)}{r - 1} = \frac{4(3^5 - 1)}{3 - 1} = 2(243 - 1) = 2 \times 242 = 484\text{ cm}$$`
    },
    {
      id: 'k10-bab7-q8',
      tipe: 'Konseptual',
      tingkat: 'Mudah',
      pertanyaan: String.raw`Jumlah dari deret geometri tak hingga $18 - 6 + 2 - \frac{2}{3} + \dots$ adalah...`,
      pilihan: [
        String.raw`$12$`,
        String.raw`$13{,}5$`,
        String.raw`$15$`,
        String.raw`$24$`,
        String.raw`$27$`
      ],
      kunciIndex: 1,
      pembahasan: String.raw`Dari deret diketahui suku pertama $a = 18$ dan rasio $r = \frac{-6}{18} = -\frac{1}{3}$.
Karena $|r| = \frac{1}{3} < 1$, deret konvergen dengan jumlah:
$$S_\infty = \frac{a}{1 - r} = \frac{18}{1 - \left(-\frac{1}{3}\right)} = \frac{18}{\frac{4}{3}} = 18 \times \frac{3}{4} = \frac{27}{2} = 13{,}5$$`
    },
    {
      id: 'k10-bab7-q9',
      tipe: 'Penalaran',
      tingkat: 'Sulit',
      pertanyaan: String.raw`Suatu deret geometri tak hingga yang konvergen memiliki jumlah seluruh sukunya sama dengan $24$. Jika jumlah semua suku bernomor ganjil ($U_1 + U_3 + U_5 + \dots$) adalah $18$, maka nilai suku pertama ($a$) deret tersebut adalah...`,
      pilihan: [
        String.raw`$8$`,
        String.raw`$12$`,
        String.raw`$14$`,
        String.raw`$15$`,
        String.raw`$16$`
      ],
      kunciIndex: 4,
      pembahasan: String.raw`Diketahui $S_\infty = 24$ dan $S_{\text{ganjil}} = 18$.
Karena $S_\infty = S_{\text{ganjil}} + S_{\text{genap}}$, maka jumlah semua suku bernomor genap adalah:
$$S_{\text{genap}} = 24 - 18 = 6$$
Gunakan hubungan rasio antara deret suku genap dan deret suku ganjil:
$$r = \frac{S_{\text{genap}}}{S_{\text{ganjil}}} = \frac{6}{18} = \frac{1}{3}$$
Substitusikan $r = \frac{1}{3}$ ke rumus $S_\infty = \frac{a}{1 - r} = 24$:
$$\frac{a}{1 - \frac{1}{3}} = 24 \implies \frac{a}{\frac{2}{3}} = 24 \implies a = 24 \times \frac{2}{3} = 16$$`
    },
    {
      id: 'k10-bab7-q10',
      tipe: 'Kontekstual',
      tingkat: 'Sulit',
      pertanyaan: String.raw`Rina menabung uang sebesar $\text{Rp}5.000.000{,}00$ di sebuah bank dengan sistem bunga majemuk $10\%$ per tahun. Tanpa adanya penarikan dana maupun potongan biaya administrasi, saldo tabungan Rina pada akhir tahun ke-$3$ adalah...`,
      pilihan: [
        String.raw`$\text{Rp}6.500.000{,}00$`,
        String.raw`$\text{Rp}6.550.000{,}00$`,
        String.raw`$\text{Rp}6.605.000{,}00$`,
        String.raw`$\text{Rp}6.655.000{,}00$`,
        String.raw`$\text{Rp}6.755.000{,}00$`
      ],
      kunciIndex: 3,
      pembahasan: String.raw`Modal awal $M_0 = 5.000.000$, suku bunga majemuk $i = 10\% = 0{,}1$ per tahun, dan lama menabung $n = 3$ tahun.
Gunakan rumus pertumbuhan bunga majemuk:
$$M_3 = M_0 (1 + i)^3 = 5.000.000 \times (1 + 0{,}1)^3 = 5.000.000 \times (1{,}1)^3$$
Karena $(1{,}1)^3 = 1{,}331$, maka:
$$M_3 = 5.000.000 \times 1{,}331 = 6.655.000$$
Jadi saldo tabungan Rina pada akhir tahun ke-$3$ adalah $\text{Rp}6.655.000{,}00$.`
    }
  ],

  rangkuman: [
    {
      judul: 'Barisan dan Deret Aritmetika (Selisih Tetap)',
      poin: String.raw`Setiap suku bertambah sebesar beda konstan $b = U_n - U_{n-1}$. Jumlah $n$ suku pertamanya berbanding lurus dengan rata-rata suku awal dan suku akhir.`,
      rumusKunci: String.raw`U_n = a + (n - 1)b, \quad S_n = \frac{n}{2}\left(2a + (n - 1)b\right)`
    },
    {
      judul: 'Barisan dan Deret Geometri (Rasio Tetap)',
      poin: String.raw`Setiap suku dikalikan dengan rasio konstan $r = \frac{U_n}{U_{n-1}}$. Berlaku sifat suku tengah $U_2^2 = U_1 \cdot U_3$.`,
      rumusKunci: String.raw`U_n = a \cdot r^{n-1}, \quad S_n = \frac{a(r^n - 1)}{r - 1} \quad (r \neq 1)`
    },
    {
      judul: 'Deret Geometri Tak Hingga Konvergen',
      poin: String.raw`Jika $-1 < r < 1$, penjumlahan tak berhingga suku geometri menuju nilai berhingga $S_\infty$, dengan rasio $r = \frac{S_{\text{genap}}}{S_{\text{ganjil}}}$.`,
      rumusKunci: String.raw`S_\infty = \frac{a}{1 - r} \quad (-1 < r < 1)`
    },
    {
      judul: 'Hubungan Universal Suku & Jumlah Deret',
      poin: String.raw`Untuk sembarang deret apa pun, suku ke-$n$ dapat diperoleh dari selisih jumlah $n$ suku pertama dengan jumlah $(n - 1)$ suku pertama.`,
      rumusKunci: String.raw`U_n = S_n - S_{n-1} \quad (n \ge 2)`
    }
  ]
};

export const kelas10Part3 = [bab6, bab7];
