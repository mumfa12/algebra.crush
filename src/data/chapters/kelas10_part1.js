const bab1 = {
  id: 'k10-bab1',
  grade: 10,
  gradeCategory: 'FOUNDATION',
  chapterNumber: 1,
  title: 'Bilangan Real dan Bentuk Aljabar',
  subtitle: 'Pondasi sistem bilangan real, sifat operasi hitung, dan manipulasi ekspresi aljabar',
  icon: '🔢',
  color: '#6366f1',
  difficulty: 'Dasar',
  estimatedMinutes: 50,
  isEnrichment: false,
  curriculumNote: 'Materi inti Matematika Umum Fase E (Kelas 10 SMA/SMK) sebagai pondasi numerasi dan manipulasi aljabar TKA.',
  relatedLevelRange: [1, 5],

  pengantar: {
    ringkasan: String.raw`Hampir seluruh konsep matematika tingkat lanjut—mulai dari fungsi, kalkulus, hingga statistika—berdiri di atas dua pilar utama: sistem bilangan real ($\mathbb{R}$) dan bahasa aljabar. Memahami perbedaan bilangan rasional dan irasional serta menguasai sifat-sifat operasi hitung akan menghindarkanmu dari kesalahan fatal saat menyederhanakan perhitungan kompleks.

Di sisi lain, bentuk aljabar memungkinkan kita memodelkan besaran yang belum diketahui menggunakan variabel. Kemampuan mengenali suku sejenis, mengoperasikan polinomial sederhana, memfaktorkan, hingga menyederhanakan pecahan aljabar adalah keterampilan wajib yang selalu diuji secara langsung maupun tersirat di setiap butir soal Tes Kemampuan Akademik (TKA).`,
    aplikasiNyata: [
      {
        judul: 'Perhitungan Finansial dan Diskon Bertingkat',
        deskripsi: String.raw`Operasi bilangan real dan substitusi variabel digunakan pada rumus perhitungan harga akhir setelah diskon dan pajak, misalnya $H_{\text{akhir}} = 1{,}11 \times (1 - d) \cdot H_0$, sehingga sistem kasir dapat menghitung tagihan secara instan untuk nilai harga awal $H_0$ berapa pun.`
      },
      {
        judul: 'Estimasi Material Konstruksi dan Arsitektur',
        deskripsi: String.raw`Insinyur sipil menyatakan luas permukaan dinding, kebutuhan keramik, atau volume beton menggunakan bentuk aljabar dalam variabel dimensi ruang $(p, l, t)$, sementara bilangan irasional seperti $\pi$ dan $\sqrt{2}$ muncul pada perhitungan lengkungan atap serta panjang diagonal rangka baja.`
      }
    ]
  },

  tujuanPembelajaran: [
    String.raw`Mengklasifikasikan himpunan bilangan real ke dalam bilangan rasional dan bilangan irasional beserta representasi desimalnya.`,
    String.raw`Menerapkan operasi hitung bilangan real dan sifat-sifatnya (komutatif, asosiatif, distributif, identitas, dan invers) secara akurat.`,
    String.raw`Mengidentifikasi unsur-unsur bentuk aljabar (variabel, koefisien, konstanta, suku) serta membedakan suku sejenis dan tidak sejenis.`,
    String.raw`Melakukan operasi penjumlahan, pengurangan, perkalian, dan pembagian pada bentuk aljabar serta pecahan aljabar.`,
    String.raw`Menghitung nilai bentuk aljabar melalui substitusi nilai variabel dan menyederhanakan ekspresi aljabar menggunakan pemfaktoran.`
  ],

  subbab: [
    {
      id: 'k10-bab1-s1',
      judul: '1. Sistem Bilangan Real: Bilangan Rasional dan Irasional',
      materi: String.raw`**Bilangan real** ($\mathbb{R}$) adalah himpunan seluruh bilangan yang dapat direpresentasikan sebagai titik pada garis bilangan kontinu. Himpunan bilangan real terbagi menjadi dua subhimpunan yang saling lepas, yaitu **bilangan rasional** ($\mathbb{Q}$) dan **bilangan irasional** ($\mathbb{R} \setminus \mathbb{Q}$).

1. **Bilangan Rasional ($\mathbb{Q}$)**: Bilangan yang dapat dinyatakan dalam bentuk pecahan $\frac{p}{q}$ dengan $p, q \in \mathbb{Z}$ (bilangan bulat) dan $q \neq 0$. Dalam bentuk desimal, bilangan rasional selalu memiliki desimal **berhenti (terbatas)** seperti $\frac{3}{8} = 0{,}375$ atau desimal **berulang tak hingga dengan pola tetap** seperti $\frac{4}{11} = 0{,}363636\dots$. Himpunan bilangan rasional mencakup bilangan bulat ($\mathbb{Z} = \{\dots, -2, -1, 0, 1, 2, \dots\}$), bilangan cacah ($\mathbb{W} = \{0, 1, 2, \dots\}$), dan bilangan asli ($\mathbb{N} = \{1, 2, 3, \dots\}$).
2. **Bilangan Irasional**: Bilangan real yang **tidak dapat** dinyatakan sebagai hasil bagi dua bilangan bulat $\frac{p}{q}$. Representasi desimalnya tak hingga dan **tidak berulang**, contohnya $\sqrt{2} \approx 1{,}4142135\dots$, $\sqrt{18} = 3\sqrt{2}$, bilangan Euler $e \approx 2{,}71828\dots$, dan $\pi \approx 3{,}1415926\dots$.`,
      rumus: [
        {
          nama: 'Definisi Himpunan Bilangan Rasional',
          formula: String.raw`\mathbb{Q} = \left\{ \frac{p}{q} \;\middle|\; p, q \in \mathbb{Z},\; q \neq 0 \right\}`,
          keterangan: String.raw`Setiap bilangan bulat $n$ juga rasional karena dapat ditulis sebagai $\frac{n}{1}$.`
        },
        {
          nama: 'Konversi Desimal Berulang ke Pecahan',
          formula: String.raw`0{,}\overline{ab} = \frac{ab}{99}, \qquad 0{,}\overline{abc} = \frac{abc}{999}`,
          keterangan: String.raw`Diperoleh dengan memisalkan $x$ sebagai desimal berulang, mengalikan dengan $10^k$ ($k$ = panjang periode berulang), lalu mengurangkannya.`
        }
      ],
      catatanPenting: String.raw`Nilai $\frac{22}{7}$ dan $3{,}14$ adalah bilangan **rasional** yang hanya merupakan pendekatan dari $\pi$. Bilangan $\pi$ yang sesungguhnya adalah bilangan **irasional**!`
    },
    {
      id: 'k10-bab1-s2',
      judul: '2. Operasi Bilangan Real dan Sifat-Sifat Operasi Hitung',
      materi: String.raw`Pada himpunan bilangan real $\mathbb{R}$, berlaku empat operasi aritmetika dasar: penjumlahan ($+$), pengurangan ($-$), perkalian ($\times$ atau $\cdot$), dan pembagian ($\div$ atau $/$). Urutan prioritas pengerjaan operasi campuran adalah: **(1) Tanda kurung**, **(2) Perpangkatan/akar**, **(3) Perkalian dan pembagian** (dari kiri ke kanan), serta **(4) Penjumlahan dan pengurangan** (dari kiri ke kanan).

Untuk setiap $a, b, c \in \mathbb{R}$, operasi penjumlahan dan perkalian memenuhi sifat-sifat aljabar fundamental berikut:
- **Komutatif (Pertukaran)**: $a + b = b + a$ dan $a \cdot b = b \cdot a$. (Tidak berlaku pada pengurangan dan pembagian!)
- **Asosiatif (Pengelompokan)**: $(a + b) + c = a + (b + c)$ dan $(a \cdot b) \cdot c = a \cdot (b \cdot c)$.
- **Distributif (Penyebaran)**: Perkalian bersifat distributif terhadap penjumlahan dan pengurangan: $a \cdot (b \pm c) = a \cdot b \pm a \cdot c$.
- **Unsur Identitas**: Identitas penjumlahan adalah $0$ (sebab $a + 0 = 0 + a = a$), sedangkan identitas perkalian adalah $1$ (sebab $a \cdot 1 = 1 \cdot a = a$).
- **Elemen Invers (Kebalikan)**: Invers penjumlahan (invers aditif) dari $a$ adalah $-a$ karena $a + (-a) = 0$. Invers perkalian (invers multiplikatif) dari $a \neq 0$ adalah $a^{-1} = \frac{1}{a}$ karena $a \cdot \frac{1}{a} = 1$.`,
      rumus: [
        {
          nama: 'Sifat Distributif Perkalian',
          formula: String.raw`a(b + c) = ab + ac \quad \text{dan} \quad a(b - c) = ab - ac`,
          keterangan: String.raw`Dasar utama untuk menjabarkan kurung maupun memfaktorkan suku-suku aljabar.`
        },
        {
          nama: 'Operasi Pecahan Bilangan Real',
          formula: String.raw`\frac{a}{b} \pm \frac{c}{d} = \frac{ad \pm bc}{bd}, \qquad \frac{a}{b} \div \frac{c}{d} = \frac{a}{b} \cdot \frac{d}{c} \quad (b, c, d \neq 0)`,
          keterangan: String.raw`Penjumlahan/pengurangan pecahan wajib menyamakan penyebut terlebih dahulu, sedangkan pembagian pecahan diubah menjadi perkalian dengan kebalikan pembagi.`
        }
      ],
      catatanPenting: String.raw`Bilangan $0$ tidak memiliki invers perkalian karena pembagian dengan nol ($\frac{a}{0}$) **tidak terdefinisi** dalam sistem bilangan real.`
    },
    {
      id: 'k10-bab1-s3',
      judul: '3. Pengertian Bentuk Aljabar, Unsur-Unsur, dan Suku Sejenis',
      materi: String.raw`**Bentuk aljabar** adalah ekspresi matematika yang memuat kombinasi bilangan, huruf (simbol), dan operasi hitung. Setiap bentuk aljabar tersusun atas unsur-unsur berikut:
- **Variabel (Peubah)**: Lambang (biasanya huruf kecil seperti $x, y, a, p$) yang mewakili suatu bilangan yang belum diketahui nilainya.
- **Koefisien**: Faktor bilangan di depan variabel pada suatu suku. Misalnya pada ekspresi $4x^2 - 7xy + y - 9$, koefisien dari $x^2$ adalah $4$, koefisien dari $xy$ adalah $-7$, dan koefisien dari $y$ adalah $1$.
- **Konstanta**: Suku berupa bilangan tetap yang tidak memuat variabel. Pada contoh di atas, konstantanya adalah $-9$ (tanda negatif ikut disertakan!).
- **Suku**: Bagian dari bentuk aljabar yang dipisahkan oleh operasi penjumlahan atau pengurangan. Berdasarkan jumlah sukunya dikenal *monomial* (suku satu, misal $5x^3$), *binomial* (suku dua, misal $2x - 7$), *trinomial* (suku tiga, misal $x^2 + 3x - 4$), dan *polinomial* (suku banyak).

Dua suku dikatakan **suku sejenis** apabila memiliki **variabel yang persis sama beserta pangkat yang bersesuaian sama**, contohnya $5x^2y$ dan $-3x^2y$. Sebaliknya, $5x^2y$ dan $5xy^2$ adalah **suku tidak sejenis** karena pangkat pada masing-masing variabel berbeda.`,
      rumus: [
        {
          nama: 'Syarat Penggabungan Suku Sejenis',
          formula: String.raw`px^m y^n \pm qx^m y^n = (p \pm q)x^m y^n`,
          keterangan: String.raw`Hanya suku-suku sejenis yang koefisiennya dapat dijumlahkan atau dikurangkan secara langsung.`
        }
      ],
      catatanPenting: String.raw`Jangan lupa menyertakan tanda operasi di depan bilangan saat menentukan koefisien atau konstanta! Pada $3x - 8y - 5$, koefisien $y$ adalah $-8$ (bukan $8$) dan konstantanya adalah $-5$ (bukan $5$).`
    },
    {
      id: 'k10-bab1-s4',
      judul: '4. Operasi Penjumlahan, Pengurangan, Perkalian, dan Pembagian Aljabar',
      materi: String.raw`Operasi pada bentuk aljabar mengikuti seluruh sifat operasi bilangan real:
1. **Penjumlahan dan Pengurangan**: Buka tanda kurung dengan memperhatikan tanda di depannya (ingat $-(a - b) = -a + b$), kelompokkan suku-suku sejenis, lalu operasikan koefisiennya.
2. **Perkalian Bentuk Aljabar**: Gunakan sifat distributif secara berulang dan aturan pangkat $x^m \cdot x^n = x^{m+n}$. Untuk perkalian dua binomial $(ax + b)(cx + d)$, kalikan setiap suku pada kurung pertama dengan setiap suku pada kurung kedua: $(ax)(cx) + (ax)(d) + b(cx) + bd$.
3. **Pembagian Bentuk Aljabar**: Untuk pembagian oleh monomial, bagilah setiap suku pembilang dengan monomial penyebut menggunakan sifat $\frac{x^m}{x^n} = x^{m-n}$ ($x \neq 0$). Untuk pembagian oleh bentuk bersuku dua atau lebih, faktorkan pembilang dan penyebut terlebih dahulu lalu coret faktor persekutuan yang tak nol.`,
      rumus: [
        {
          nama: 'Identitas Kuadrat Binomial',
          formula: String.raw`(a + b)^2 = a^2 + 2ab + b^2, \qquad (a - b)^2 = a^2 - 2ab + b^2`,
          keterangan: String.raw`Kuadrat jumlah atau selisih selalu menghasilkan tiga suku (ada suku tengah $\pm 2ab$).`
        },
        {
          nama: 'Identitas Selisih Dua Kuadrat',
          formula: String.raw`(a + b)(a - b) = a^2 - b^2`,
          keterangan: String.raw`Sangat sering digunakan untuk menjabarkan perkalian sekawan maupun memfaktorkan bentuk kuadrat.`
        }
      ],
      catatanPenting: String.raw`Kesalahan paling klasik adalah menulis $(a + b)^2 = a^2 + b^2$ atau $(a - b)^2 = a^2 - b^2$. Ingat selalu adanya suku tengah $+2ab$ atau $-2ab$!`
    },
    {
      id: 'k10-bab1-s5',
      judul: '5. Substitusi Nilai Variabel dan Penyederhanaan Bentuk Aljabar',
      materi: String.raw`**Substitusi nilai variabel** adalah proses mengganti setiap variabel pada suatu bentuk aljabar dengan bilangan real tertentu untuk memperoleh nilai numerik ekspresi tersebut. Saat mensubstitusi bilangan negatif atau pecahan, **wajib membungkusnya dengan tanda kurung** agar tanda pangkat dan perkalian tidak keliru—misalnya jika $x = -3$, maka $x^2 = (-3)^2 = 9$ (berbeda dengan $-3^2 = -9$).

**Penyederhanaan bentuk aljabar** bertujuan mengubah ekspresi yang rumit menjadi bentuk ekuivalen yang paling ringkas. Strategi utamanya meliputi:
- Mengeluarkan faktor persekutuan terbesar (FPB): $6x^2y - 9xy^2 = 3xy(2x - 3y)$.
- Memfaktorkan bentuk kuadrat $ax^2 + bx + c$ dan selisih dua kuadrat $a^2 - b^2 = (a - b)(a + b)$.
- Menyamakan penyebut pada penjumlahan/pengurangan pecahan aljabar, lalu membagi faktor yang sama antara pembilang dan penyebut dengan syarat faktor pembagi tidak bernilai nol.`,
      rumus: [
        {
          nama: 'Pemfaktoran Bentuk Kuadrat Dasar',
          formula: String.raw`x^2 + (p + q)x + pq = (x + p)(x + q)`,
          keterangan: String.raw`Cari dua bilangan $p$ dan $q$ yang hasil jumlahnya sama dengan koefisien $x$ dan hasil kalinya sama dengan konstanta.`
        },
        {
          nama: 'Identitas Jumlah Kuadrat untuk Soal Penalaran',
          formula: String.raw`a^2 + b^2 = (a + b)^2 - 2ab`,
          keterangan: String.raw`Memungkinkan kita menghitung $a^2 + b^2$ cukup dari nilai $a + b$ dan $ab$ tanpa harus mencari $a$ dan $b$ satu per satu.`
        }
      ],
      catatanPenting: String.raw`Pada pecahan aljabar, kamu HANYA boleh mencoret faktor perkalian, BUKAN suku penjumlahan! Contoh: $\frac{x + 4}{x} \neq 4$, tetapi $\frac{x(x + 4)}{x} = x + 4$ untuk $x \neq 0$.`
    }
  ],

  contohSoal: [
    {
      id: 'k10-bab1-cs1',
      tingkat: 'Mudah',
      judul: 'Menyederhanakan Bentuk Aljabar dan Substitusi Nilai Variabel',
      soal: String.raw`Sederhanakan bentuk aljabar $3(2x - y) - 2(x - 4y) + 5$, kemudian tentukan nilai dari bentuk aljabar tersebut untuk $x = -2$ dan $y = 3$.`,
      langkahPembahasan: [
        String.raw`Jabarkan tanda kurung menggunakan sifat distributif (perhatikan perkalian $-2$ dengan $-4y$ menghasilkan $+8y$): $$3(2x - y) - 2(x - 4y) + 5 = 6x - 3y - 2x + 8y + 5$$`,
        String.raw`Kelompokkan dan operasikan suku-suku sejenis: $$(6x - 2x) + (-3y + 8y) + 5 = 4x + 5y + 5$$`,
        String.raw`Substitusikan nilai $x = -2$ dan $y = 3$ ke bentuk paling sederhana: $$4(-2) + 5(3) + 5 = -8 + 15 + 5 = 12$$`
      ],
      jawabanAkhir: String.raw`Bentuk sederhananya $4x + 5y + 5$ dengan nilai $12$.`
    },
    {
      id: 'k10-bab1-cs2',
      tingkat: 'Sedang',
      judul: 'Mengubah Bilangan Rasional Desimal Berulang ke Pecahan',
      soal: String.raw`Ubahlah bilangan desimal berulang $0{,}363636\dots$ menjadi pecahan biasa paling sederhana $\frac{p}{q}$ dengan $p, q$ bilangan asli yang saling prima, lalu tentukan nilai dari $2p + q$.`,
      langkahPembahasan: [
        String.raw`Misalkan $x = 0{,}363636\dots$. Karena pola angka yang berulang terdiri dari $2$ digit (yaitu $36$), kalikan kedua ruas dengan $10^2 = 100$ sehingga diperoleh $100x = 36{,}363636\dots$.`,
        String.raw`Kurangkan kedua persamaan untuk menghilangkan ekor desimal tak hingga: $$100x - x = 36{,}363636\dots - 0{,}363636\dots \implies 99x = 36$$`,
        String.raw`Sederhanakan pecahan dengan membagi pembilang dan penyebut oleh FPB dari $36$ dan $99$, yaitu $9$: $$x = \frac{36}{99} = \frac{4}{11}$$`,
        String.raw`Diperoleh $p = 4$ dan $q = 11$ (keduanya saling prima). Maka nilai $2p + q = 2(4) + 11 = 19$.`
      ],
      jawabanAkhir: String.raw`$19$`
    },
    {
      id: 'k10-bab1-cs3',
      tingkat: 'Sulit',
      judul: 'Penyederhanaan Perkalian Pecahan Bentuk Aljabar',
      soal: String.raw`Sederhanakan ekspresi pecahan aljabar berikut untuk $x \neq 2$, $x \neq -2$, dan $x \neq -\frac{1}{2}$: $$\frac{2x^2 - 3x - 2}{x^2 - 4} \cdot \frac{x^2 + 5x + 6}{2x + 1}$$`,
      langkahPembahasan: [
        String.raw`Faktorkan pembilang pecahan pertama $2x^2 - 3x - 2$: cari dua bilangan yang hasil kalinya $2 \times (-2) = -4$ dan jumlahnya $-3$, yaitu $-4$ dan $+1$. Maka: $$2x^2 - 4x + x - 2 = 2x(x - 2) + 1(x - 2) = (2x + 1)(x - 2)$$`,
        String.raw`Faktorkan penyebut pecahan pertama menggunakan identitas selisih dua kuadrat: $$x^2 - 4 = (x - 2)(x + 2)$$`,
        String.raw`Faktorkan pembilang pecahan kedua $x^2 + 5x + 6$ menjadi $(x + 2)(x + 3)$.`,
        String.raw`Susun kembali seluruh faktor ke dalam perkalian pecahan dan bagi faktor persekutuan yang sama (valid karena $x \neq \pm 2$ dan $x \neq -\frac{1}{2}$): $$\frac{(2x + 1)(x - 2)}{(x - 2)(x + 2)} \cdot \frac{(x + 2)(x + 3)}{2x + 1} = x + 3$$`
      ],
      jawabanAkhir: String.raw`$x + 3$`
    }
  ],

  latihanSoal: [
    {
      id: 'k10-bab1-q1',
      tipe: 'Konseptual',
      tingkat: 'Mudah',
      pertanyaan: String.raw`Di antara bilangan real berikut, manakah yang termasuk bilangan irasional?`,
      pilihan: [
        String.raw`$-3{,}75$`,
        String.raw`$\sqrt{49}$`,
        String.raw`$0{,}272727\dots$`,
        String.raw`$\sqrt{18}$`,
        String.raw`$\frac{22}{7}$`
      ],
      kunciIndex: 3,
      pembahasan: String.raw`Mari periksa setiap pilihan:
- $-3{,}75 = -\frac{15}{4}$ (rasional).
- $\sqrt{49} = 7 = \frac{7}{1}$ (rasional).
- $0{,}272727\dots = \frac{27}{99} = \frac{3}{11}$ (desimal berulang adalah rasional).
- $\sqrt{18} = \sqrt{9 \times 2} = 3\sqrt{2}$; karena $\sqrt{2}$ tidak dapat dinyatakan sebagai pecahan bulat $\frac{p}{q}$, maka $\sqrt{18}$ merupakan **bilangan irasional**.
- $\frac{22}{7}$ sudah berbentuk hasil bagi dua bilangan bulat (rasional).`
    },
    {
      id: 'k10-bab1-q2',
      tipe: 'Konseptual',
      tingkat: 'Mudah',
      pertanyaan: String.raw`Untuk setiap bilangan real $a, b,$ dan $c$, kesamaan $(a + b) \cdot c = a \cdot c + b \cdot c$ menunjukkan berlakunya sifat...`,
      pilihan: [
        String.raw`Komutatif perkalian`,
        String.raw`Asosiatif penjumlahan`,
        String.raw`Distributif perkalian terhadap penjumlahan`,
        String.raw`Unsur identitas perkalian`,
        String.raw`Invers penjumlahan`
      ],
      kunciIndex: 2,
      pembahasan: String.raw`Bentuk $(a + b) \cdot c = a \cdot c + b \cdot c$ menyebarkan (mendistribusikan) operasi perkalian dengan $c$ ke masing-masing suku di dalam penjumlahan $(a + b)$. Sifat ini disebut **sifat distributif perkalian terhadap penjumlahan**.`
    },
    {
      id: 'k10-bab1-q3',
      tipe: 'Konseptual',
      tingkat: 'Mudah',
      pertanyaan: String.raw`Pada bentuk aljabar $5x^3 - 7x^2y + x - 9$, koefisien dari suku $x^2y$ dan konstanta berturut-turut adalah...`,
      pilihan: [
        String.raw`$7$ dan $9$`,
        String.raw`$-7$ dan $-9$`,
        String.raw`$-7$ dan $9$`,
        String.raw`$5$ dan $-9$`,
        String.raw`$7$ dan $-9$`
      ],
      kunciIndex: 1,
      pembahasan: String.raw`Tulis bentuk aljabar sebagai penjumlahan suku-suku: $5x^3 + (-7)x^2y + 1x + (-9)$.
- Koefisien dari $x^2y$ adalah faktor angka di depannya beserta tandanya, yaitu $-7$.
- Konstanta adalah suku tanpa variabel beserta tandanya, yaitu $-9$.`
    },
    {
      id: 'k10-bab1-q4',
      tipe: 'Prosedural',
      tingkat: 'Mudah',
      pertanyaan: String.raw`Hasil penyederhanaan dari $4(3a - 2b + 1) - 3(2a - 5b - 2)$ adalah...`,
      pilihan: [
        String.raw`$6a + 7b + 10$`,
        String.raw`$6a - 23b - 2$`,
        String.raw`$6a + 7b - 2$`,
        String.raw`$18a + 7b + 10$`,
        String.raw`$6a - 7b + 10$`
      ],
      kunciIndex: 0,
      pembahasan: String.raw`Jabarkan masing-masing tanda kurung dengan sifat distributif:
$$4(3a - 2b + 1) - 3(2a - 5b - 2) = 12a - 8b + 4 - 6a + 15b + 6$$
Kelompokkan suku-suku sejenis:
$$(12a - 6a) + (-8b + 15b) + (4 + 6) = 6a + 7b + 10$$`
    },
    {
      id: 'k10-bab1-q5',
      tipe: 'Prosedural',
      tingkat: 'Sedang',
      pertanyaan: String.raw`Hasil dari operasi bilangan pecahan bersusun $\dfrac{\frac{3}{4} - \frac{2}{3}}{\frac{1}{2} + \frac{1}{6}}$ adalah...`,
      pilihan: [
        String.raw`$\frac{1}{18}$`,
        String.raw`$\frac{1}{16}$`,
        String.raw`$\frac{1}{6}$`,
        String.raw`$\frac{3}{8}$`,
        String.raw`$\frac{1}{8}$`
      ],
      kunciIndex: 4,
      pembahasan: String.raw`Hitung pembilang dan penyebut secara terpisah:
- Pembilang: $\frac{3}{4} - \frac{2}{3} = \frac{9 - 8}{12} = \frac{1}{12}$.
- Penyebut: $\frac{1}{2} + \frac{1}{6} = \frac{3 + 1}{6} = \frac{4}{6} = \frac{2}{3}$.

Bagi pembilang dengan penyebut (kalikan dengan kebalikan penyebut):
$$\frac{1}{12} \div \frac{2}{3} = \frac{1}{12} \cdot \frac{3}{2} = \frac{1}{8}$$`
    },
    {
      id: 'k10-bab1-q6',
      tipe: 'Prosedural',
      tingkat: 'Sedang',
      pertanyaan: String.raw`Jika diketahui $p = -3$, $q = 2$, dan $r = -2$, maka nilai dari $\dfrac{2p^2 - 3qr}{q - p}$ adalah...`,
      pilihan: [
        String.raw`$-6$`,
        String.raw`$2$`,
        String.raw`$6$`,
        String.raw`$10$`,
        String.raw`$30$`
      ],
      kunciIndex: 2,
      pembahasan: String.raw`Substitusikan $p = -3$, $q = 2$, dan $r = -2$ dengan menggunakan tanda kurung:
- Pembilang: $2(-3)^2 - 3(2)(-2) = 2(9) - (-12) = 18 + 12 = 30$.
- Penyebut: $q - p = 2 - (-3) = 2 + 3 = 5$.

Maka nilai ekspresi tersebut adalah $\frac{30}{5} = 6$.`
    },
    {
      id: 'k10-bab1-q7',
      tipe: 'Prosedural',
      tingkat: 'Sedang',
      pertanyaan: String.raw`Hasil penjabaran dan penyederhanaan dari $(3x - 2y)^2 - (2x + y)(2x - y)$ adalah...`,
      pilihan: [
        String.raw`$5x^2 - 12xy + 3y^2$`,
        String.raw`$5x^2 - 12xy + 5y^2$`,
        String.raw`$5x^2 + 3y^2$`,
        String.raw`$5x^2 - 6xy + 5y^2$`,
        String.raw`$13x^2 - 12xy + 3y^2$`
      ],
      kunciIndex: 1,
      pembahasan: String.raw`Gunakan identitas kuadrat binomial dan selisih dua kuadrat:
- $(3x - 2y)^2 = (3x)^2 - 2(3x)(2y) + (2y)^2 = 9x^2 - 12xy + 4y^2$.
- $(2x + y)(2x - y) = (2x)^2 - y^2 = 4x^2 - y^2$.

Kurangkan hasil pertama dengan hasil kedua (hati-hati tanda kurung pada pengurang!):
$$(9x^2 - 12xy + 4y^2) - (4x^2 - y^2) = 9x^2 - 12xy + 4y^2 - 4x^2 + y^2 = 5x^2 - 12xy + 5y^2$$`
    },
    {
      id: 'k10-bab1-q8',
      tipe: 'Prosedural',
      tingkat: 'Sulit',
      pertanyaan: String.raw`Bentuk paling sederhana dari pecahan aljabar $\dfrac{3x^2 - 10x - 8}{x^2 - 16}$ untuk $x \neq \pm 4$ adalah...`,
      pilihan: [
        String.raw`$\dfrac{3x - 2}{x - 4}$`,
        String.raw`$\dfrac{3x - 2}{x + 4}$`,
        String.raw`$\dfrac{3x + 2}{x - 4}$`,
        String.raw`$\dfrac{3x + 2}{x + 4}$`,
        String.raw`$\dfrac{3x + 4}{x + 4}$`
      ],
      kunciIndex: 3,
      pembahasan: String.raw`Faktorkan pembilang dan penyebut:
- Pembilang $3x^2 - 10x - 8$: dua bilangan yang hasil kalinya $3 \times (-8) = -24$ dan jumlahnya $-10$ adalah $-12$ dan $+2$.
  $$3x^2 - 12x + 2x - 8 = 3x(x - 4) + 2(x - 4) = (3x + 2)(x - 4)$$
- Penyebut $x^2 - 16 = (x - 4)(x + 4)$.

Karena $x \neq 4$, faktor $(x - 4)$ bernilai tak nol sehingga dapat disederhanakan:
$$\frac{(3x + 2)(x - 4)}{(x - 4)(x + 4)} = \frac{3x + 2}{x + 4}$$`
    },
    {
      id: 'k10-bab1-q9',
      tipe: 'Kontekstual',
      tingkat: 'Sedang',
      pertanyaan: String.raw`Sebuah taman berbentuk persegi panjang memiliki ukuran panjang $(3x + 4)$ meter dan lebar $(2x - 1)$ meter. Di tengah taman dibuat kolam berbentuk persegi dengan panjang sisi $(x + 1)$ meter, sedangkan seluruh sisa lahan taman ditanami rumput. Luas lahan taman yang ditanami rumput dinyatakan dalam $x$ adalah...`,
      pilihan: [
        String.raw`$(5x^2 + 3x - 5)\text{ m}^2$`,
        String.raw`$(5x^2 + 7x - 3)\text{ m}^2$`,
        String.raw`$(5x^2 + 3x - 3)\text{ m}^2$`,
        String.raw`$(6x^2 + 4x - 5)\text{ m}^2$`,
        String.raw`$(5x^2 + 5x - 5)\text{ m}^2$`
      ],
      kunciIndex: 0,
      pembahasan: String.raw`Hitung luas total taman dan luas kolam:
- $L_{\text{taman}} = (3x + 4)(2x - 1) = 6x^2 - 3x + 8x - 4 = 6x^2 + 5x - 4$.
- $L_{\text{kolam}} = (x + 1)^2 = x^2 + 2x + 1$.

Luas area rumput adalah selisih keduanya:
$$L_{\text{rumput}} = (6x^2 + 5x - 4) - (x^2 + 2x + 1) = 6x^2 + 5x - 4 - x^2 - 2x - 1 = (5x^2 + 3x - 5)\text{ m}^2$$`
    },
    {
      id: 'k10-bab1-q10',
      tipe: 'Penalaran',
      tingkat: 'Sulit',
      pertanyaan: String.raw`Diketahui $a$ dan $b$ adalah bilangan real tak nol yang memenuhi $a + b = 5$ dan $ab = 3$. Nilai dari $\dfrac{1}{a^2} + \dfrac{1}{b^2}$ adalah...`,
      pilihan: [
        String.raw`$\frac{25}{9}$`,
        String.raw`$\frac{22}{9}$`,
        String.raw`$\frac{5}{3}$`,
        String.raw`$\frac{31}{9}$`,
        String.raw`$\frac{19}{9}$`
      ],
      kunciIndex: 4,
      pembahasan: String.raw`Samakan penyebut ekspresi pecahan aljabar yang ditanyakan:
$$\frac{1}{a^2} + \frac{1}{b^2} = \frac{a^2 + b^2}{a^2 b^2} = \frac{a^2 + b^2}{(ab)^2}$$
Gunakan identitas aljabar $a^2 + b^2 = (a + b)^2 - 2ab$:
$$a^2 + b^2 = 5^2 - 2(3) = 25 - 6 = 19$$
Substitusikan $a^2 + b^2 = 19$ dan $ab = 3$:
$$\frac{a^2 + b^2}{(ab)^2} = \frac{19}{3^2} = \frac{19}{9}$$`
    }
  ],

  rangkuman: [
    {
      judul: 'Klasifikasi Bilangan Real',
      poin: String.raw`Bilangan real ($\mathbb{R}$) terdiri atas bilangan rasional (dapat ditulis $\frac{p}{q}$ dengan $p, q \in \mathbb{Z}, q \neq 0$, desimal berhenti atau berulang) dan bilangan irasional (desimal tak hingga tak berulang seperti $\sqrt{2}$ dan $\pi$).`,
      rumusKunci: String.raw`\mathbb{R} = \mathbb{Q} \cup (\mathbb{R} \setminus \mathbb{Q}), \qquad \mathbb{N} \subset \mathbb{W} \subset \mathbb{Z} \subset \mathbb{Q} \subset \mathbb{R}`
    },
    {
      judul: 'Sifat Fundamental Operasi Hitung',
      poin: String.raw`Penjumlahan dan perkalian pada $\mathbb{R}$ bersifat komutatif, asosiatif, memiliki identitas ($0$ dan $1$), memiliki invers ($-a$ dan $\frac{1}{a}$ untuk $a \neq 0$), serta dihubungkan oleh sifat distributif.`,
      rumusKunci: String.raw`a(b \pm c) = ab \pm ac, \qquad a + (-a) = 0, \qquad a \cdot \frac{1}{a} = 1 \;(a \neq 0)`
    },
    {
      judul: 'Operasi dan Identitas Bentuk Aljabar',
      poin: String.raw`Penjumlahan dan pengurangan aljabar hanya dapat menggabungkan suku-suku sejenis, sedangkan perkalian dan pemfaktoran memanfaatkan sifat distributif serta identitas kuadrat.`,
      rumusKunci: String.raw`(a \pm b)^2 = a^2 \pm 2ab + b^2, \qquad a^2 - b^2 = (a - b)(a + b)`
    }
  ]
};

const bab2 = {
  id: 'k10-bab2',
  grade: 10,
  gradeCategory: 'FOUNDATION',
  chapterNumber: 2,
  title: 'Persamaan dan Pertidaksamaan Linear',
  subtitle: 'Penyelesaian PLSV, PtLSV, serta sistem persamaan linear dua variabel (SPLDV) dan aplikasinya',
  icon: '⚖️',
  color: '#0ea5e9',
  difficulty: 'Dasar',
  estimatedMinutes: 55,
  isEnrichment: false,
  curriculumNote: 'Materi inti Matematika Umum Fase E (Kelas 10 SMA/SMK) yang sangat dominan pada soal pemodelan dan penalaran TKA.',
  relatedLevelRange: [6, 12],

  pengantar: {
    ringkasan: String.raw`Konsep persamaan dapat dibayangkan seperti sebuah timbangan yang seimbang: setiap tindakan yang dilakukan pada ruas kiri harus dilakukan pula secara identik pada ruas kanan agar keseimbangan tetap terjaga. Sementara itu, pertidaksamaan memodelkan batasan atau rentang nilai—seperti anggaran maksimum, kapasitas minimum, atau batas aman kecepatan.

Ketika suatu permasalahan melibatkan dua besaran yang belum diketahui secara bersamaan, kita memodelkannya ke dalam Sistem Persamaan Linear Dua Variabel (SPLDV). Penguasaan metode eliminasi, substitusi, dan interpretasi grafik pada bab ini akan menjadi bekal langsung untuk mempelajari SPLTV di Bab 3, fungsi linear di Bab 4, hingga optimasi program linear di kelas selanjutnya.`,
    aplikasiNyata: [
      {
        judul: 'Analisis Titik Impas (Break-Even Point) Usaha',
        deskripsi: String.raw`Pelaku bisnis memodelkan fungsi biaya total $C = ax + b$ dan pendapatan $R = px$ sebagai dua persamaan linear dua variabel. Titik potong kedua garis tersebut menunjukkan jumlah unit penjualan minimum agar usaha tidak merugi.`
      },
      {
        judul: 'Perencanaan Anggaran dan Batas Kapasitas',
        deskripsi: String.raw`Pertidaksamaan linear satu variabel digunakan saat menentukan jumlah maksimal barang yang dapat diangkut kendaraan dengan batas beban tertentu, misalnya $45x + 80 \le 1.200$ kg.`
      }
    ]
  },

  tujuanPembelajaran: [
    String.raw`Menentukan penyelesaian persamaan linear satu variabel (PLSV), termasuk yang memuat bentuk pecahan.`,
    String.raw`Menentukan himpunan penyelesaian pertidaksamaan linear satu variabel (PtLSV) dan pertidaksamaan rangkap dengan menerapkan sifat pembalikan tanda secara tepat.`,
    String.raw`Memahami bentuk umum persamaan linear dua variabel (PLDV) dan konsep solusi sistem persamaan linear dua variabel (SPLDV).`,
    String.raw`Menyelesaikan SPLDV menggunakan metode eliminasi, metode substitusi, metode gabungan, dan metode grafik.`,
    String.raw`Memodelkan serta menyelesaikan masalah kontekstual sehari-hari yang berkaitan dengan SPLDV.`
  ],

  subbab: [
    {
      id: 'k10-bab2-s1',
      judul: '1. Persamaan Linear Satu Variabel (PLSV)',
      materi: String.raw`**Persamaan Linear Satu Variabel (PLSV)** adalah kalimat terbuka yang dihubungkan oleh tanda sama dengan ($=$) dan hanya memuat satu variabel berpangkat satu. Bentuk umumnya adalah $ax + b = 0$ dengan $a, b \in \mathbb{R}$ dan $a \neq 0$.

Dua persamaan dikatakan **ekuivalen** jika memiliki himpunan penyelesaian yang sama. Untuk menyelesaikan PLSV, kita menggunakan sifat ekuivalensi:
1. Menambah atau mengurangi kedua ruas dengan bilangan atau suku aljabar yang sama.
2. Mengalikan atau membagi kedua ruas dengan bilangan real **tak nol** yang sama.
Jika PLSV memuat pecahan, kalikan kedua ruas terlebih dahulu dengan **KPK dari seluruh penyebut** agar persamaan bebas dari pecahan.`,
      rumus: [
        {
          nama: 'Bentuk Umum dan Solusi Tunggal PLSV',
          formula: String.raw`ax + b = 0 \iff x = -\frac{b}{a} \quad (a \neq 0)`,
          keterangan: String.raw`Setiap PLSV dengan koefisien variabel $a \neq 0$ selalu memiliki tepat satu solusi real.`
        }
      ],
      catatanPenting: String.raw`Saat mengalikan persamaan pecahan dengan KPK penyebut, pastikan **setiap suku** di kedua ruas (termasuk suku bilangan bulat yang tidak berpenyebut!) ikut dikalikan dengan KPK tersebut.`
    },
    {
      id: 'k10-bab2-s2',
      judul: '2. Pertidaksamaan Linear Satu Variabel (PtLSV)',
      materi: String.raw`**Pertidaksamaan Linear Satu Variabel (PtLSV)** adalah kalimat terbuka yang memuat satu variabel berpangkat satu dan dihubungkan oleh tanda ketaksamaan: kurang dari ($<$), lebih dari ($>$), kurang dari atau sama dengan ($\le$), atau lebih dari atau sama dengan ($\ge$).

Aturan manipulasi aljabar pada PtLSV hampir sama dengan PLSV, dengan **satu perbedaan krusial**:
- Jika kedua ruas ditambah atau dikurangi bilangan apa pun, tanda ketaksamaan **tetap**.
- Jika kedua ruas dikali atau dibagi bilangan **positif** ($c > 0$), tanda ketaksamaan **tetap**.
- Jika kedua ruas dikali atau dibagi bilangan **negatif** ($c < 0$), tanda ketaksamaan **WAJIB DIBALIK** ($<$ menjadi $>$, $\le$ menjadi $\ge$, dan sebaliknya).

Untuk **pertidaksamaan rangkap** berbentuk $p \le ax + b < q$, lakukan operasi yang sama secara serentak pada ketiga ruas (kiri, tengah, dan kanan) hingga variabel $x$ terisolasi di tengah.`,
      rumus: [
        {
          nama: 'Sifat Perkalian dan Pembagian Ketaksamaan',
          formula: String.raw`a < b \;\text{ dan }\; c < 0 \implies ac > bc \;\text{ serta }\; \frac{a}{c} > \frac{b}{c}`,
          keterangan: String.raw`Mengalikan atau membagi dengan bilangan negatif mencerminkan posisi bilangan terhadap titik nol pada garis bilangan sehingga urutannya berbalik.`
        }
      ],
      catatanPenting: String.raw`Perhatikan perbedaan selang terbuka dan tertutup: tanda $<$ atau $>$ tidak menyertakan nilai batas (bulatan kosong pada garis bilangan), sedangkan $\le$ atau $\ge$ menyertakan nilai batas (bulatan penuh).`
    },
    {
      id: 'k10-bab2-s3',
      judul: '3. Persamaan Linear Dua Variabel (PLDV) dan Konsep SPLDV',
      materi: String.raw`**Persamaan Linear Dua Variabel (PLDV)** adalah persamaan berbentuk $ax + by = c$ dengan $a, b, c \in \mathbb{R}$ serta $a$ dan $b$ tidak keduanya nol. Sebuah PLDV tunggal memiliki tak hingga banyaknya penyelesaian berupa pasangan terurut $(x, y)$ yang jika digambarkan pada bidang Kartesius membentuk sebuah **garis lurus**.

**Sistem Persamaan Linear Dua Variabel (SPLDV)** terdiri atas dua PLDV yang bekerja secara simultan:
$$a_1 x + b_1 y = c_1 \quad \text{dan} \quad a_2 x + b_2 y = c_2$$
Penyelesaian SPLDV adalah pasangan terurut $(x_0, y_0)$ yang memenuhi **kedua persamaan sekaligus**. Berdasarkan perbandingan koefisiennya, SPLDV memiliki tiga kemungkinan solusi:
1. **Tepat satu solusi** (garis berpotongan di satu titik) jika $\frac{a_1}{a_2} \neq \frac{b_1}{b_2}$.
2. **Tidak punya solusi** (garis sejajar tidak berimpit) jika $\frac{a_1}{a_2} = \frac{b_1}{b_2} \neq \frac{c_1}{c_2}$.
3. **Tak hingga banyaknya solusi** (kedua garis berimpit) jika $\frac{a_1}{a_2} = \frac{b_1}{b_2} = \frac{c_1}{c_2}$.`,
      rumus: [
        {
          nama: 'Bentuk Umum SPLDV',
          formula: String.raw`\begin{cases} a_1 x + b_1 y = c_1 \\ a_2 x + b_2 y = c_2 \end{cases}`,
          keterangan: String.raw`Pasangan $(x_0, y_0)$ merupakan solusi SPLDV jika dan hanya jika terletak pada perpotongan kedua garis.`
        }
      ],
      catatanPenting: String.raw`Sistem persamaan berbentuk $\frac{p}{x} + \frac{q}{y} = r$ bukan linear dalam $x$ dan $y$, tetapi dapat diubah menjadi SPLDV dengan pemisalan variabel baru $u = \frac{1}{x}$ dan $v = \frac{1}{y}$ (untuk $x, y \neq 0$).`
    },
    {
      id: 'k10-bab2-s4',
      judul: '4. Metode Penyelesaian SPLDV: Eliminasi, Substitusi, dan Grafik',
      materi: String.raw`Terdapat empat pendekatan standar dalam mencari solusi SPLDV:
1. **Metode Eliminasi**: Menghilangkan salah satu variabel dengan cara menyamakan nilai mutlak koefisien variabel tersebut pada kedua persamaan (melalui perkalian konstanta), lalu menjumlahkan atau mengurangkan kedua persamaan.
   - Jika tanda koefisien yang sudah sama angkanya **sama** ($+$ dengan $+$, atau $-$ dengan $-$), maka **kurangkan** kedua persamaan.
   - Jika tanda koefisiennya **berlawanan** ($+$ dengan $-$), maka **jumlahkan** kedua persamaan.
2. **Metode Substitusi**: Menyatakan salah satu variabel dalam variabel lainnya dari satu persamaan (pilih variabel yang berkoefisien $1$ atau $-1$ bila ada, misal $y = c - ax$), kemudian menggantikannya (mensubstitusikan) ke persamaan yang lain.
3. **Metode Gabungan (Eliminasi–Substitusi)**: Mengeliminasi satu variabel untuk mendapatkan nilai variabel pertama secara cepat, lalu mensubstitusikan nilai tersebut ke salah satu persamaan awal untuk memperoleh variabel kedua. Ini adalah metode paling praktis di ujian!
4. **Metode Grafik**: Menggambar kedua garis lurus pada bidang koordinat Kartesius (dengan menentukan titik potong sumbu-$x$ saat $y = 0$ dan titik potong sumbu-$y$ saat $x = 0$), lalu membaca koordinat titik potong kedua garis.`,
      rumus: [
        {
          nama: 'Titik Potong Garis ax + by = c dengan Sumbu Koordinat',
          formula: String.raw`y = 0 \implies \left(\frac{c}{a}, 0\right), \qquad x = 0 \implies \left(0, \frac{c}{b}\right)`,
          keterangan: String.raw`Menghubungkan kedua titik potong sumbu ini sudah cukup untuk melukis grafik garis lurus $ax + by = c$ secara akurat.`
        }
      ],
      catatanPenting: String.raw`Setelah memperoleh pasangan $(x, y)$, biasakan melakukan uji substitusi kilat (5 detik) ke **kedua** persamaan awal untuk memastikan tidak ada kesalahan tanda positif/negatif.`
    },
    {
      id: 'k10-bab2-s5',
      judul: '5. Penerapan SPLDV dalam Soal Cerita',
      materi: String.raw`Untuk menyelesaikan soal cerita kontekstual menggunakan SPLDV, ikuti kerangka pemodelan 4 langkah:
1. **Definisikan Variabel dengan Satuan Jelas**: Misalkan besaran yang belum diketahui dengan dua huruf (misal $x =$ harga $1$ tiket VIP dalam rupiah, $y =$ harga $1$ tiket Reguler dalam rupiah). Jangan hanya menulis "$x =$ VIP"!
2. **Susun Model Matematika**: Terjemahkan dua kalimat informasi pada soal menjadi dua persamaan linear dalam $x$ dan $y$.
   - Masalah umur: Jika umur saat ini $x$ tahun, maka "$k$ tahun yang lalu" adalah $(x - k)$ dan "$m$ tahun yang akan datang" adalah $(x + m)$.
   - Masalah keliling persegi panjang: $2(p + l) = K \iff p + l = \frac{K}{2}$.
3. **Selesaikan SPLDV**: Gunakan metode gabungan eliminasi-substitusi, serta sederhanakan angka besar terlebih dahulu (misal membagi kedua ruas persamaan harga dengan $1.000$).
4. **Tafsirkan Kembali ke Konteks Soal**: Periksa apa yang benar-benar ditanyakan soal (apakah nilai $x$, selisih $x - y$, uang kembalian, atau harga paket baru $2x + 3y$).`,
      rumus: [
        {
          nama: 'Model Umum Masalah Harga Total',
          formula: String.raw`n_1 x + m_1 y = H_1 \quad \text{dan} \quad n_2 x + m_2 y = H_2`,
          keterangan: String.raw`Dengan $x, y$ harga satuan tiap jenis barang, $n_i, m_i$ kuantitas barang, dan $H_i$ total pembayaran.`
        }
      ],
      catatanPenting: String.raw`Pada soal umur, ketika waktu bergeser $k$ tahun, **semua tokoh** dalam soal bertambah atau berkurang umurnya sebesar $k$ tahun! Jangan lupa menambahkan atau mengurangkan $k$ pada kedua ruas.`
    }
  ],

  contohSoal: [
    {
      id: 'k10-bab2-cs1',
      tingkat: 'Mudah',
      judul: 'Menyelesaikan Pertidaksamaan Linear Satu Variabel Bentuk Pecahan',
      soal: String.raw`Tentukan himpunan penyelesaian dari pertidaksamaan $\dfrac{2x - 3}{4} - \dfrac{3x + 1}{2} \ge -2$ untuk $x \in \mathbb{R}$.`,
      langkahPembahasan: [
        String.raw`Kalikan kedua ruas dengan KPK dari penyebut $4$ dan $2$, yaitu $4$. Karena $4 > 0$, tanda ketaksamaan tetap: $$4 \cdot \left(\frac{2x - 3}{4} - \frac{3x + 1}{2}\right) \ge 4 \cdot (-2) \implies (2x - 3) - 2(3x + 1) \ge -8$$`,
        String.raw`Jabarkan tanda kurung dan gabungkan suku-suku sejenis di ruas kiri: $$2x - 3 - 6x - 2 \ge -8 \implies -4x - 5 \ge -8$$`,
        String.raw`Tambahkan $5$ pada kedua ruas: $$-4x \ge -3$$`,
        String.raw`Bagi kedua ruas dengan $-4$. Karena membagi dengan bilangan negatif, **tanda ketaksamaan wajib dibalik** dari $\ge$ menjadi $\le$: $$x \le \frac{-3}{-4} \iff x \le \frac{3}{4}$$`
      ],
      jawabanAkhir: String.raw`$\{x \in \mathbb{R} \mid x \le \frac{3}{4}\}$`
    },
    {
      id: 'k10-bab2-cs2',
      tingkat: 'Sedang',
      judul: 'Menyelesaikan SPLDV dengan Metode Gabungan',
      soal: String.raw`Diketahui pasangan $(x, y)$ memenuhi sistem persamaan linear $3x - 2y = 16$ dan $2x + 5y = -2$. Tentukan nilai dari $2x - 3y$.`,
      langkahPembahasan: [
        String.raw`Eliminasi variabel $y$ dengan mengalikan persamaan pertama dengan $5$ dan persamaan kedua dengan $2$: $$\begin{aligned} 15x - 10y &= 80 \\ 4x + 10y &= -4 \end{aligned}$$`,
        String.raw`Karena koefisien $y$ sudah berlawanan tanda ($-10$ dan $+10$), jumlahkan kedua persamaan: $$19x = 76 \implies x = \frac{76}{19} = 4$$`,
        String.raw`Substitusikan $x = 4$ ke persamaan pertama $3x - 2y = 16$: $$3(4) - 2y = 16 \implies 12 - 2y = 16 \implies -2y = 4 \implies y = -2$$`,
        String.raw`Hitung nilai ekspresi yang ditanyakan: $$2x - 3y = 2(4) - 3(-2) = 8 + 6 = 14$$`
      ],
      jawabanAkhir: String.raw`$14$`
    },
    {
      id: 'k10-bab2-cs3',
      tingkat: 'Sulit',
      judul: 'Pemodelan SPLDV pada Penjualan Tiket Pertunjukan',
      soal: String.raw`Sebuah gedung teater menjual tiket kelas VIP seharga Rp75.000,00 dan tiket kelas Reguler seharga Rp40.000,00. Pada suatu pertunjukan terjual habis $300$ lembar tiket dengan total pendapatan Rp15.500.000,00. Tentukan banyaknya masing-masing tiket kelas VIP dan kelas Reguler yang terjual!`,
      langkahPembahasan: [
        String.raw`Misalkan $x$ adalah banyaknya tiket kelas VIP yang terjual dan $y$ adalah banyaknya tiket kelas Reguler yang terjual.`,
        String.raw`Susun model matematika dari total tiket dan total pendapatan: $$\begin{cases} x + y = 300 \\ 75.000x + 40.000y = 15.500.000 \end{cases}$$`,
        String.raw`Sederhanakan persamaan kedua dengan membagi kedua ruas oleh $5.000$: $$15x + 8y = 3.100$$`,
        String.raw`Dari persamaan pertama diperoleh $8x + 8y = 2.400$ (setelah dikali $8$). Kurangkan dari $15x + 8y = 3.100$: $$(15x + 8y) - (8x + 8y) = 3.100 - 2.400 \implies 7x = 700 \implies x = 100$$`,
        String.raw`Substitusikan $x = 100$ ke $x + y = 300$ sehingga diperoleh $y = 300 - 100 = 200$.`
      ],
      jawabanAkhir: String.raw`$100$ tiket kelas VIP dan $200$ tiket kelas Reguler.`
    }
  ],

  latihanSoal: [
    {
      id: 'k10-bab2-q1',
      tipe: 'Prosedural',
      tingkat: 'Mudah',
      pertanyaan: String.raw`Nilai $x$ yang memenuhi persamaan linear $\dfrac{3x + 2}{5} - 1 = \dfrac{x - 1}{2}$ adalah...`,
      pilihan: [
        String.raw`$-3$`,
        String.raw`$-1$`,
        String.raw`$1$`,
        String.raw`$2$`,
        String.raw`$3$`
      ],
      kunciIndex: 2,
      pembahasan: String.raw`Kalikan kedua ruas persamaan dengan KPK dari $5$ dan $2$, yaitu $10$:
$$10 \cdot \frac{3x + 2}{5} - 10 \cdot 1 = 10 \cdot \frac{x - 1}{2}$$
$$2(3x + 2) - 10 = 5(x - 1)$$
$$6x + 4 - 10 = 5x - 5 \implies 6x - 6 = 5x - 5 \implies x = 1$$`
    },
    {
      id: 'k10-bab2-q2',
      tipe: 'Konseptual',
      tingkat: 'Mudah',
      pertanyaan: String.raw`Jika diketahui $a < b$ dan $c < 0$ untuk $a, b, c \in \mathbb{R}$, maka pernyataan di bawah ini yang PASTI benar adalah...`,
      pilihan: [
        String.raw`$ac < bc$`,
        String.raw`$ac > bc$`,
        String.raw`$a + c > b + c$`,
        String.raw`$a - c > b - c$`,
        String.raw`$\dfrac{a}{c} < \dfrac{b}{c}$`
      ],
      kunciIndex: 1,
      pembahasan: String.raw`Berdasarkan sifat urutan bilangan real, apabila kedua ruas pertidaksamaan $a < b$ dikalikan dengan bilangan negatif ($c < 0$), tanda ketaksamaan wajib berbalik arah menjadi $ac > bc$.`
    },
    {
      id: 'k10-bab2-q3',
      tipe: 'Prosedural',
      tingkat: 'Mudah',
      pertanyaan: String.raw`Himpunan penyelesaian dari pertidaksamaan $5 - 3x > 2x - 15$ untuk $x \in \mathbb{R}$ adalah...`,
      pilihan: [
        String.raw`$\{x \in \mathbb{R} \mid x < 4\}$`,
        String.raw`$\{x \in \mathbb{R} \mid x > 4\}$`,
        String.raw`$\{x \in \mathbb{R} \mid x < -4\}$`,
        String.raw`$\{x \in \mathbb{R} \mid x > -4\}$`,
        String.raw`$\{x \in \mathbb{R} \mid x < 2\}$`
      ],
      kunciIndex: 0,
      pembahasan: String.raw`Kumpulkan suku bervariabel $x$ di ruas kiri dan konstanta di ruas kanan:
$$-3x - 2x > -15 - 5 \implies -5x > -20$$
Bagi kedua ruas dengan $-5$ (tanda $>$ berbalik menjadi $<$):
$$x < \frac{-20}{-5} \iff x < 4$$`
    },
    {
      id: 'k10-bab2-q4',
      tipe: 'Prosedural',
      tingkat: 'Sedang',
      pertanyaan: String.raw`Penyelesaian dari pertidaksamaan rangkap $-5 \le 3 - 2x < 9$ adalah...`,
      pilihan: [
        String.raw`$-4 \le x < 3$`,
        String.raw`$-3 \le x < 4$`,
        String.raw`$3 < x \le 4$`,
        String.raw`$-3 < x \le 4$`,
        String.raw`$-4 < x \le 3$`
      ],
      kunciIndex: 3,
      pembahasan: String.raw`Kurangi ketiga ruas dengan $3$:
$$-5 - 3 \le -2x < 9 - 3 \iff -8 \le -2x < 6$$
Bagi ketiga ruas dengan $-2$ dan balik kedua tanda ketaksamaan:
$$\frac{-8}{-2} \ge x > \frac{6}{-2} \iff 4 \ge x > -3$$
Ditulis dari nilai terkecil ke terbesar menjadi $-3 < x \le 4$.`
    },
    {
      id: 'k10-bab2-q5',
      tipe: 'Konseptual',
      tingkat: 'Sedang',
      pertanyaan: String.raw`Pada penyelesaian SPLDV dengan metode grafik, apabila kedua garis lurus memiliki kemiringan yang sama (sejajar) tetapi memotong sumbu-$y$ di dua titik yang berbeda, maka SPLDV tersebut...`,
      pilihan: [
        String.raw`Memiliki tepat satu penyelesaian di titik asal $(0, 0)$`,
        String.raw`Memiliki tepat satu penyelesaian di kuadran pertama`,
        String.raw`Memiliki tepat dua penyelesaian real`,
        String.raw`Memiliki tak hingga banyaknya penyelesaian`,
        String.raw`Tidak memiliki penyelesaian`
      ],
      kunciIndex: 4,
      pembahasan: String.raw`Dua garis yang sejajar dan tidak berimpit (memotong sumbu-$y$ di titik berbeda) tidak pernah berpotongan di titik mana pun pada bidang Kartesius. Karena solusi SPLDV adalah titik perpotongan kedua garis, maka SPLDV tersebut **tidak memiliki penyelesaian**.`
    },
    {
      id: 'k10-bab2-q6',
      tipe: 'Prosedural',
      tingkat: 'Sedang',
      pertanyaan: String.raw`Jika $(x_0, y_0)$ merupakan penyelesaian dari sistem persamaan $4x + 3y = 11$ dan $3x - 2y = 4$, maka nilai dari $x_0 + 2y_0$ adalah...`,
      pilihan: [
        String.raw`$3$`,
        String.raw`$4$`,
        String.raw`$5$`,
        String.raw`$6$`,
        String.raw`$7$`
      ],
      kunciIndex: 1,
      pembahasan: String.raw`Eliminasi $y$ dengan mengalikan persamaan pertama oleh $2$ dan persamaan kedua oleh $3$:
$$\begin{aligned} 8x + 6y &= 22 \\ 9x - 6y &= 12 \end{aligned}$$
Jumlahkan keduanya: $17x = 34 \implies x_0 = 2$.
Substitusikan $x_0 = 2$ ke $4x + 3y = 11$:
$$4(2) + 3y_0 = 11 \implies 3y_0 = 3 \implies y_0 = 1$$
Maka $x_0 + 2y_0 = 2 + 2(1) = 4$.`
    },
    {
      id: 'k10-bab2-q7',
      tipe: 'Prosedural',
      tingkat: 'Sedang',
      pertanyaan: String.raw`Pasangan $(x, y)$ memenuhi sistem persamaan $\dfrac{2}{x} + \dfrac{3}{y} = 2$ dan $\dfrac{4}{x} - \dfrac{9}{y} = -1$ dengan $x, y \neq 0$. Nilai dari $x + y$ adalah...`,
      pilihan: [
        String.raw`$\frac{5}{6}$`,
        String.raw`$3$`,
        String.raw`$5$`,
        String.raw`$6$`,
        String.raw`$7$`
      ],
      kunciIndex: 2,
      pembahasan: String.raw`Misalkan $p = \frac{1}{x}$ dan $q = \frac{1}{y}$, sehingga diperoleh SPLDV:
$$2p + 3q = 2 \quad \text{dan} \quad 4p - 9q = -1$$
Kalikan persamaan pertama dengan $2$ menjadi $4p + 6q = 4$, lalu kurangkan dengan persamaan kedua:
$$(4p + 6q) - (4p - 9q) = 4 - (-1) \implies 15q = 5 \implies q = \frac{1}{3} \implies y = 3$$
Substitusikan $q = \frac{1}{3}$ ke $2p + 3q = 2$:
$$2p + 3\left(\frac{1}{3}\right) = 2 \implies 2p = 1 \implies p = \frac{1}{2} \implies x = 2$$
Jadi $x + y = 2 + 3 = 5$.`
    },
    {
      id: 'k10-bab2-q8',
      tipe: 'Kontekstual',
      tingkat: 'Sedang',
      pertanyaan: String.raw`Harga $3$ buku tulis dan $2$ pulpen di koperasi sekolah adalah Rp23.500,00, sedangkan harga $2$ buku tulis dan $5$ pulpen sejenis adalah Rp28.500,00. Jika Rina membeli $1$ buku tulis dan $3$ pulpen yang sama, jumlah uang yang harus dibayar Rina adalah...`,
      pilihan: [
        String.raw`Rp16.000,00`,
        String.raw`Rp15.500,00`,
        String.raw`Rp16.500,00`,
        String.raw`Rp17.500,00`,
        String.raw`Rp18.000,00`
      ],
      kunciIndex: 0,
      pembahasan: String.raw`Misalkan harga $1$ buku tulis $= b$ dan harga $1$ pulpen $= p$:
$$3b + 2p = 23.500 \quad \text{dan} \quad 2b + 5p = 28.500$$
Eliminasi $b$ dengan mengalikan persamaan pertama oleh $2$ dan persamaan kedua oleh $3$:
$$\begin{aligned} 6b + 4p &= 47.000 \\ 6b + 15p &= 85.500 \end{aligned}$$
Kurangkan persamaan kedua dengan pertama: $11p = 38.500 \implies p = 3.500$.
Substitusikan ke $3b + 2(3.500) = 23.500 \implies 3b = 16.500 \implies b = 5.500$.
Harga $1$ buku tulis dan $3$ pulpen adalah $b + 3p = 5.500 + 3(3.500) = 5.500 + 10.500 = \text{Rp}16.000,00$.`
    },
    {
      id: 'k10-bab2-q9',
      tipe: 'Kontekstual',
      tingkat: 'Sulit',
      pertanyaan: String.raw`Empat tahun yang lalu, umur seorang ayah sama dengan $5$ kali umur anaknya. Enam tahun yang akan datang, perbandingan umur ayah dan anaknya menjadi $5 : 2$. Selisih umur ayah dan anaknya saat ini adalah...`,
      pilihan: [
        String.raw`$20$ tahun`,
        String.raw`$22$ tahun`,
        String.raw`$23$ tahun`,
        String.raw`$24$ tahun`,
        String.raw`$26$ tahun`
      ],
      kunciIndex: 3,
      pembahasan: String.raw`Misalkan umur ayah saat ini $= A$ tahun dan umur anak saat ini $= B$ tahun.
- Empat tahun lalu: $A - 4 = 5(B - 4) \iff A - 5B = -16$ ... (1)
- Enam tahun mendatang: $\frac{A + 6}{B + 6} = \frac{5}{2} \iff 2(A + 6) = 5(B + 6) \iff 2A - 5B = 18$ ... (2)

Kurangkan persamaan (2) dengan persamaan (1) untuk mengeliminasi $B$:
$$(2A - 5B) - (A - 5B) = 18 - (-16) \implies A = 34$$
Substitusikan $A = 34$ ke persamaan (1): $34 - 5B = -16 \implies 5B = 50 \implies B = 10$.
Selisih umur ayah dan anaknya saat ini adalah $A - B = 34 - 10 = 24$ tahun.`
    },
    {
      id: 'k10-bab2-q10',
      tipe: 'Penalaran',
      tingkat: 'Sulit',
      pertanyaan: String.raw`Pada bidang koordinat Kartesius, garis $g_1: ax + by = 13$ dan garis $g_2: bx - ay = 0$ berpotongan di titik $(3, 2)$. Nilai dari $a + 2b$ adalah...`,
      pilihan: [
        String.raw`$4$`,
        String.raw`$5$`,
        String.raw`$6$`,
        String.raw`$8$`,
        String.raw`$7$`
      ],
      kunciIndex: 4,
      pembahasan: String.raw`Karena titik $(3, 2)$ merupakan titik potong kedua garis, maka $x = 3$ dan $y = 2$ memenuhi kedua persamaan garis:
- Pada $g_1$: $a(3) + b(2) = 13 \iff 3a + 2b = 13$ ... (1)
- Pada $g_2$: $b(3) - a(2) = 0 \iff -2a + 3b = 0 \iff b = \frac{2}{3}a$ ... (2)

Substitusikan (2) ke (1):
$$3a + 2\left(\frac{2}{3}a\right) = 13 \implies \frac{13}{3}a = 13 \implies a = 3$$
Maka $b = \frac{2}{3}(3) = 2$, sehingga nilai $a + 2b = 3 + 2(2) = 7$.`
    }
  ],

  rangkuman: [
    {
      judul: 'Persamaan dan Pertidaksamaan Linear Satu Variabel',
      poin: String.raw`PLSV diselesaikan dengan sifat ekuivalensi kedua ruas. Pada PtLSV, mengalikan atau membagi kedua ruas dengan bilangan negatif wajib membalik arah tanda ketaksamaan.`,
      rumusKunci: String.raw`ax + b = 0 \iff x = -\frac{b}{a}, \qquad (a < b,\; c < 0) \implies ac > bc`
    },
    {
      judul: 'Klasifikasi Solusi SPLDV',
      poin: String.raw`SPLDV dapat memiliki solusi tunggal (garis berpotongan), tak punya solusi (garis sejajar berbeda), atau tak hingga solusi (garis berimpit) bergantung pada rasio koefisiennya.`,
      rumusKunci: String.raw`\frac{a_1}{a_2} \neq \frac{b_1}{b_2} \;\text{(tunggal)}, \qquad \frac{a_1}{a_2} = \frac{b_1}{b_2} \neq \frac{c_1}{c_2} \;\text{(tak ada solusi)}`
    },
    {
      judul: 'Strategi Metode Gabungan SPLDV',
      poin: String.raw`Samakan koefisien satu variabel untuk mengeliminasinya, peroleh nilai variabel pertama, lalu substitusikan balik ke persamaan paling sederhana untuk memperoleh variabel kedua.`,
      rumusKunci: String.raw`\begin{cases} a_1 x + b_1 y = c_1 \\ a_2 x + b_2 y = c_2 \end{cases} \longrightarrow (x_0, y_0)`
    }
  ]
};

const bab3 = {
  id: 'k10-bab3',
  grade: 10,
  gradeCategory: 'FOUNDATION',
  chapterNumber: 3,
  title: 'Sistem Persamaan Linear Tiga Variabel',
  subtitle: 'Strategi reduksi sistematis SPLTV dengan eliminasi, substitusi, metode gabungan, dan pemodelan nyata',
  icon: '🧩',
  color: '#10b981',
  difficulty: 'Menengah',
  estimatedMinutes: 55,
  isEnrichment: false,
  curriculumNote: 'Materi inti Matematika Umum Fase E (Kelas 10 SMA/SMK) untuk melatih ketelitian aljabar multi-langkah dan pemodelan TKA.',
  relatedLevelRange: [13, 15],

  pengantar: {
    ringkasan: String.raw`Banyak persoalan nyata tidak cukup dimodelkan hanya dengan dua variabel. Ketika kita mencampur tiga jenis pupuk dengan kandungan nutrisi berbeda, menghitung arus listrik pada tiga cabang rangkaian tertutup, atau menentukan kurva parabola yang melewati tiga titik pengamatan, kita berhadapan dengan Sistem Persamaan Linear Tiga Variabel (SPLTV).

Kunci utama menguasai SPLTV bukanlah menghafal rumus panjang, melainkan **disiplin mereduksi masalah**: mengubah sistem $3$ variabel menjadi sistem $2$ variabel (SPLDV) yang sudah kamu kuasai di Bab 2. Dengan pemilihan variabel eliminasi yang cerdas, soal SPLTV yang tampak rumit dapat diselesaikan secara ringkas dan bebas salah hitung.`,
    aplikasiNyata: [
      {
        judul: 'Analisis Arus Rangkaian Listrik (Hukum Kirchhoff)',
        deskripsi: String.raw`Dalam teknik elektro, kuat arus pada tiga cabang rangkaian listrik $(I_1, I_2, I_3)$ memenuhi hukum kekekalan muatan $I_1 = I_2 + I_3$ dan dua persamaan tegangan loop tertutup yang membentuk SPLTV.`
      },
      {
        judul: 'Formulasi Nutrisi Pangan dan Campuran Kimia',
        deskripsi: String.raw`Ahli gizi mencampur tiga bahan pangan $(x, y, z)$ agar memenuhi target tepat untuk tiga makronutrisi sekaligus—protein, karbohidrat, dan lemak—yang masing-masing dinyatakan sebagai satu persamaan linear tiga variabel.`
      }
    ]
  },

  tujuanPembelajaran: [
    String.raw`Menjelaskan konsep persamaan linear tiga variabel, bentuk umum SPLTV, dan makna solusi tripel terurut $(x, y, z)$.`,
    String.raw`Menyelesaikan SPLTV secara sistematis menggunakan metode eliminasi murni.`,
    String.raw`Menyelesaikan SPLTV menggunakan metode substitusi dan metode gabungan (eliminasi-substitusi), termasuk bentuk pecahan.`,
    String.raw`Mengenali struktur khusus SPLTV (seperti sistem simetris atau sistem tak konsisten/tak hingga solusi) untuk efisiensi pengerjaan.`,
    String.raw`Memodelkan dan memecahkan masalah kontekstual sehari-hari yang berkaitan dengan SPLTV.`
  ],

  subbab: [
    {
      id: 'k10-bab3-s1',
      judul: '1. Konsep dan Bentuk Umum SPLTV',
      materi: String.raw`**Persamaan Linear Tiga Variabel (PLTV)** adalah persamaan berbentuk $ax + by + cz = d$ dengan $a, b, c, d \in \mathbb{R}$ dan $a, b, c$ tidak ketiganya nol. Secara geometris dalam ruang dimensi tiga ($\mathbb{R}^3$), setiap PLTV merepresentasikan sebuah **bidang datar**.

**Sistem Persamaan Linear Tiga Variabel (SPLTV)** terdiri atas tiga PLTV yang saling terkait:
$$\begin{cases} a_1 x + b_1 y + c_1 z = d_1 \\ a_2 x + b_2 y + c_2 z = d_2 \\ a_3 x + b_3 y + c_3 z = d_3 \end{cases}$$
Penyelesaian SPLTV adalah **tripel terurut** $(x_0, y_0, z_0)$ yang memenuhi ketiga persamaan sekaligus. Secara geometris, solusi tunggal $(x_0, y_0, z_0)$ merupakan titik potong tunggal dari ketiga bidang datar tersebut. Apabila salah satu koefisien bernilai nol (misalnya $3x + y = 7$ di dalam sistem bervariabel $x, y, z$), persamaan tersebut tetap merupakan bagian sah dari SPLTV dan justru mempermudah proses penyelesaian!`,
      rumus: [
        {
          nama: 'Bentuk Umum SPLTV',
          formula: String.raw`a_i x + b_i y + c_i z = d_i \quad (i = 1, 2, 3)`,
          keterangan: String.raw`Himpunan penyelesaian ditulis dalam bentuk himpunan tripel terurut $\{(x_0, y_0, z_0)\}$.`
        }
      ],
      catatanPenting: String.raw`Urutan penulisan dalam tripel terurut $(x, y, z)$ tidak boleh tertukar! Pasangan $(1, 2, 3)$ berbeda maknanya dengan $(3, 2, 1)$.`
    },
    {
      id: 'k10-bab3-s2',
      judul: '2. Metode Eliminasi pada SPLTV',
      materi: String.raw`Prinsip metode eliminasi pada SPLTV adalah melakukan **eliminasi bertingkat**:
1. Pilih **satu variabel yang paling mudah dieliminasi** (cari variabel yang koefisiennya sudah sama, berlawanan tanda, atau bernilai $\pm 1$, bahkan $0$ pada salah satu persamaan).
2. Ambil pasangan persamaan pertama—misalnya Persamaan (1) dan (2)—lalu eliminasi variabel pilihan tersebut hingga diperoleh Persamaan (4) dalam dua variabel.
3. Ambil pasangan persamaan kedua yang berbeda—misalnya Persamaan (1) dan (3), atau (2) dan (3)—lalu **eliminasi variabel yang SAMA** hingga diperoleh Persamaan (5) dalam dua variabel yang sama dengan Persamaan (4).
4. Selesaikan SPLDV yang dibentuk oleh Persamaan (4) dan (5) menggunakan eliminasi seperti pada Bab 2.`,
      rumus: [
        {
          nama: 'Alur Reduksi SPLTV menjadi SPLDV',
          formula: String.raw`\text{SPLTV } (x, y, z) \xrightarrow{\text{eliminasi } z \text{ dari 2 pasang}} \text{SPLDV } (x, y) \xrightarrow{\text{eliminasi } y} x`,
          keterangan: String.raw`Konsistensi mengeliminasi variabel yang sama pada tahap pertama adalah kunci utama agar terbentuk SPLDV.`
        }
      ],
      catatanPenting: String.raw`Kesalahan paling sering terjadi saat siswa mengeliminasi $z$ dari pasangan (1) & (2), tetapi malah mengeliminasi $y$ dari pasangan (2) & (3). Akibatnya diperoleh dua persamaan dengan variabel berbeda yang belum membentuk SPLDV!`
    },
    {
      id: 'k10-bab3-s3',
      judul: '3. Metode Substitusi pada SPLTV',
      materi: String.raw`**Metode substitusi** sangat efektif apabila salah satu persamaan dalam SPLTV memiliki variabel berkoefisien $1$ atau $-1$, atau terdapat persamaan yang hanya memuat dua variabel. Langkah-langkahnya:
1. Pilih persamaan paling sederhana, lalu nyatakan satu variabel secara eksplisit dalam dua variabel lainnya, misalnya dari $x - 2y + z = 4$ diperoleh $x = 2y - z + 4$.
2. Substitusikan ekspresi $x$ tersebut ke **kedua persamaan lainnya** (jangan disubstitusikan kembali ke persamaan asalnya!), lalu sederhanakan masing-masing hingga diperoleh SPLDV dalam $(y, z)$.
3. Gunakan kembali substitusi pada SPLDV tersebut untuk memperoleh nilai $y$ dan $z$.
4. Substitusikan nilai $y$ dan $z$ ke ekspresi pada langkah 1 untuk memperoleh nilai $x$.`,
      rumus: [
        {
          nama: 'Substitusi Eksplisit Variabel Berkoefisien 1',
          formula: String.raw`x + b_1 y + c_1 z = d_1 \iff x = d_1 - b_1 y - c_1 z`,
          keterangan: String.raw`Menghindari munculnya pecahan di awal perhitungan sehingga risiko salah hitung jauh berkurang.`
        }
      ],
      catatanPenting: String.raw`Jangan pernah mensubstitusikan hasil perubahan Persamaan (1) kembali ke Persamaan (1) itu sendiri, karena kamu hanya akan mendapatkan identitas $0 = 0$ yang tidak memberi informasi baru.`
    },
    {
      id: 'k10-bab3-s4',
      judul: '4. Metode Gabungan dan Bentuk Khusus SPLTV',
      materi: String.raw`**Metode gabungan (eliminasi–substitusi)** menggabungkan kecepatan eliminasi di tahap awal dan kemudahan substitusi di tahap akhir:
- Gunakan eliminasi untuk mereduksi SPLTV menjadi SPLDV dan menemukan nilai variabel pertama.
- Gunakan substitusi berantai untuk menemukan nilai variabel kedua (dari salah satu persamaan SPLDV) dan variabel ketiga (dari salah satu persamaan awal SPLTV).

Selain itu, kenali dua bentuk khusus SPLTV yang sering muncul di soal TKA:
1. **SPLTV Pecahan** ($\frac{a}{x} + \frac{b}{y} + \frac{c}{z} = d$): Gunakan pemisalan $p = \frac{1}{x}, q = \frac{1}{y}, r = \frac{1}{z}$ terlebih dahulu, selesaikan untuk $(p, q, r)$, lalu balikkan $x = \frac{1}{p}, y = \frac{1}{q}, z = \frac{1}{r}$.
2. **SPLTV Simetris Siklik** (misal diketahui $x + y = k_1$, $y + z = k_2$, $x + z = k_3$): Jangan mengeliminasi satu per satu! **Jumlahkan langsung ketiga persamaan** menjadi $2(x + y + z) = k_1 + k_2 + k_3$, bagi $2$ untuk mendapatkan $x + y + z$, lalu kurangkan masing-masing persamaan awal.`,
      rumus: [
        {
          nama: 'Trik Penjumlahan Sistem Simetris Siklik',
          formula: String.raw`\begin{cases} x + y = k_1 \\ y + z = k_2 \\ x + z = k_3 \end{cases} \implies x + y + z = \frac{k_1 + k_2 + k_3}{2}`,
          keterangan: String.raw`Setelah nilai $S = x + y + z$ diketahui, langsung diperoleh $z = S - k_1$, $x = S - k_2$, dan $y = S - k_3$ dalam hitungan detik!`
        }
      ],
      catatanPenting: String.raw`Jika soal hanya menanyakan nilai ekspresi tertentu seperti $x + y + z$, periksa dulu apakah menjumlahkan atau mengurangkan ketiga persamaan secara langsung sudah menghasilkan kelipatan $(x + y + z)$ tanpa perlu mencari $x, y, z$ satu per satu!`
    },
    {
      id: 'k10-bab3-s5',
      judul: '5. Penerapan SPLTV dalam Masalah Sehari-hari',
      materi: String.raw`Permasalahan kontekstual yang dapat dimodelkan ke dalam SPLTV umumnya memiliki pola khas berikut:
1. **Transaksi Tiga Jenis Komoditas**: Tiga pembeli membeli kombinasi kuantitas berbeda dari tiga jenis barang.
2. **Masalah Bilangan Tiga Angka**: Sebuah bilangan ratusan dengan angka ratusan $x$, angka puluhan $y$, dan angka satuan $z$ memiliki **nilai bilangan** sebesar $100x + 10y + z$ (dengan $x \in \{1, 2, \dots, 9\}$ dan $y, z \in \{0, 1, \dots, 9\}$). Jika angka ratusan dan satuan ditukar, nilai bilangan barunya menjadi $100z + 10y + x$.
3. **Laju Kerja Bersama / Pipa Air**: Jika pekerja/pompa A, B, C masing-masing menyelesaikan $1$ pekerjaan penuh dalam waktu $t_A, t_B, t_C$, maka variabel linearnya adalah **laju kerja per satuan waktu** $a = \frac{1}{t_A}, b = \frac{1}{t_B}, c = \frac{1}{t_C}$ (bukan waktunya langsung!). Ketika bekerja bersama dalam waktu $T$, berlaku $a + b + c = \frac{1}{T}$.
4. **Geometri dan Kurva Parabola**: Menentukan panjang ketiga sisi segitiga dari informasi keliling dan hubungan antarsisi, atau menentukan koefisien fungsi kuadrat $y = ax^2 + bx + c$ yang melalui tiga titik koordinat diketahui.`,
      rumus: [
        {
          nama: 'Representasi Nilai Bilangan Tiga Angka (xyz)',
          formula: String.raw`N = 100x + 10y + z, \qquad \text{Jumlah angka} = x + y + z`,
          keterangan: String.raw`Bedakan antara "jumlah ketiga angkanya" ($x + y + z$) dan "nilai bilangannya" ($100x + 10y + z$).`
        },
        {
          nama: 'Model Laju Kerja Bersama Tiga Komponen',
          formula: String.raw`\frac{1}{t_A} + \frac{1}{t_B} + \frac{1}{t_C} = \frac{1}{t_{\text{total}}}`,
          keterangan: String.raw`Jumlah bagian pekerjaan yang diselesaikan per jam oleh masing-masing komponen sama dengan bagian pekerjaan gabungan per jam.`
        }
      ],
      catatanPenting: String.raw`Pada soal kerja bersama, ingat bahwa bekerja bersama-sama membuat waktu selesai **lebih singkat**, sehingga kamu tidak boleh menjumlahkan waktu $t_A + t_B$, melainkan harus menjumlahkan **laju** $\frac{1}{t_A} + \frac{1}{t_B}$!`
    }
  ],

  contohSoal: [
    {
      id: 'k10-bab3-cs1',
      tingkat: 'Mudah',
      judul: 'Menyelesaikan SPLTV dengan Metode Gabungan',
      soal: String.raw`Tentukan himpunan penyelesaian $(x, y, z)$ dari sistem persamaan linear tiga variabel berikut:
$$\begin{cases} x + y + z = 6 & \dots (1) \\ 2x - y + z = 3 & \dots (2) \\ x + 2y - z = 2 & \dots (3) \end{cases}$$`,
      langkahPembahasan: [
        String.raw`Perhatikan koefisien variabel $z$ pada ketiga persamaan adalah $+1, +1,$ dan $-1$, sehingga $z$ paling mudah dieliminasi terlebih dahulu.`,
        String.raw`Jumlahkan Persamaan (1) dan (3) untuk mengeliminasi $z$: $$(x + y + z) + (x + 2y - z) = 6 + 2 \implies 2x + 3y = 8 \quad \dots (4)$$`,
        String.raw`Jumlahkan Persamaan (2) dan (3) untuk mengeliminasi $z$: $$(2x - y + z) + (x + 2y - z) = 3 + 2 \implies 3x + y = 5 \quad \dots (5)$$`,
        String.raw`Dari Persamaan (5) diperoleh $y = 5 - 3x$. Substitusikan ke Persamaan (4): $$2x + 3(5 - 3x) = 8 \implies 2x + 15 - 9x = 8 \implies -7x = -7 \implies x = 1$$`,
        String.raw`Substitusikan balik $x = 1$ ke $y = 5 - 3(1) = 2$, lalu substitusikan $x = 1$ dan $y = 2$ ke Persamaan (1): $1 + 2 + z = 6 \implies z = 3$.`
      ],
      jawabanAkhir: String.raw`$\{(1, 2, 3)\}$`
    },
    {
      id: 'k10-bab3-cs2',
      tingkat: 'Sedang',
      judul: 'SPLTV Berbentuk Pecahan dengan Pemisalan Variabel',
      soal: String.raw`Tentukan nilai $x, y,$ dan $z$ yang memenuhi sistem persamaan berikut (dengan $x, y, z \neq 0$):
$$\begin{cases} \dfrac{1}{x} + \dfrac{2}{y} + \dfrac{4}{z} = 3 \\ \dfrac{2}{x} - \dfrac{2}{y} + \dfrac{4}{z} = 2 \\ \dfrac{3}{x} + \dfrac{4}{y} - \dfrac{4}{z} = 4 \end{cases}$$`,
      langkahPembahasan: [
        String.raw`Misalkan $p = \frac{1}{x}$, $q = \frac{1}{y}$, dan $r = \frac{1}{z}$ sehingga sistem berubah menjadi SPLTV linear: $$\begin{cases} p + 2q + 4r = 3 & \dots (1) \\ 2p - 2q + 4r = 2 & \dots (2) \\ 3p + 4q - 4r = 4 & \dots (3) \end{cases}$$`,
        String.raw`Eliminasi $r$ dengan menjumlahkan (1) + (3) serta menjumlahkan (2) + (3): $$\begin{aligned} (1) + (3) &\implies 4p + 6q = 7 \quad \dots (4) \\ (2) + (3) &\implies 5p + 2q = 6 \quad \dots (5) \end{aligned}$$`,
        String.raw`Kalikan Persamaan (5) dengan $3$ menjadi $15p + 6q = 18$, lalu kurangkan dengan Persamaan (4): $$(15p + 6q) - (4p + 6q) = 18 - 7 \implies 11p = 11 \implies p = 1$$`,
        String.raw`Substitusikan $p = 1$ ke (5): $5(1) + 2q = 6 \implies q = \frac{1}{2}$. Substitusikan $p = 1$ dan $q = \frac{1}{2}$ ke (1): $1 + 2(\frac{1}{2}) + 4r = 3 \implies 4r = 1 \implies r = \frac{1}{4}$.`,
        String.raw`Kembalikan ke variabel semula: $x = \frac{1}{p} = 1$, $y = \frac{1}{q} = 2$, dan $z = \frac{1}{r} = 4$.`
      ],
      jawabanAkhir: String.raw`$x = 1,\; y = 2,\; z = 4$`
    },
    {
      id: 'k10-bab3-cs3',
      tingkat: 'Sulit',
      judul: 'Pemodelan SPLTV pada Masalah Bilangan Tiga Angka',
      soal: String.raw`Sebuah bilangan terdiri atas tiga angka dengan jumlah ketiga angkanya sama dengan $12$. Angka puluhannya sama dengan jumlah angka ratusan dan angka satuannya. Apabila posisi angka ratusan dan angka satuan ditukar, bilangan baru yang terbentuk nilainya $198$ lebih besar daripada bilangan semula. Tentukan bilangan semula tersebut!`,
      langkahPembahasan: [
        String.raw`Misalkan bilangan semula memiliki angka ratusan $x$, angka puluhan $y$, dan angka satuan $z$, sehingga nilai bilangan semula adalah $100x + 10y + z$.`,
        String.raw`Terjemahkan ketiga informasi menjadi persamaan linear:
1) Jumlah ketiga angka: $x + y + z = 12$ ... (1)
2) Angka puluhan sama dengan jumlah ratusan dan satuan: $y = x + z \iff x - y + z = 0$ ... (2)
3) Selisih bilangan setelah ratusan dan satuan ditukar: $$(100z + 10y + x) - (100x + 10y + z) = 198 \iff 99z - 99x = 198 \iff -x + z = 2 \quad \dots (3)$$`,
        String.raw`Kurangkan Persamaan (1) dengan Persamaan (2): $$(x + y + z) - (x - y + z) = 12 - 0 \implies 2y = 12 \implies y = 6$$`,
        String.raw`Karena $y = 6$, maka $x + z = 6$. Jumlahkan dengan Persamaan (3) yaitu $-x + z = 2$: $$(x + z) + (-x + z) = 6 + 2 \implies 2z = 8 \implies z = 4$$`,
        String.raw`Substitusikan $z = 4$ ke $x + z = 6$ sehingga diperoleh $x = 2$. Jadi bilangan semula adalah $264$.`
      ],
      jawabanAkhir: String.raw`$264$`
    }
  ],

  latihanSoal: [
    {
      id: 'k10-bab3-q1',
      tipe: 'Konseptual',
      tingkat: 'Mudah',
      pertanyaan: String.raw`Di antara sistem persamaan berikut, manakah yang merupakan Sistem Persamaan Linear Tiga Variabel (SPLTV) dalam variabel $x, y,$ dan $z$?`,
      pilihan: [
        String.raw`$xy + z = 4,\quad x + y = 3,\quad y - z = 1$`,
        String.raw`$x + 2y - z = 5,\quad 2x - y + 3z = 9,\quad 3x + y = 7$`,
        String.raw`$x^2 + y + z = 6,\quad x - y + z = 2,\quad 2x + y - z = 1$`,
        String.raw`$x + y + z = 6,\quad 2x - y + w = 4,\quad y + z - t = 3$`,
        String.raw`$\sqrt{x} + y + z = 5,\quad x - y = 1,\quad y + z = 3$`
      ],
      kunciIndex: 1,
      pembahasan: String.raw`Setiap persamaan dalam SPLTV harus linear (semua variabel berpangkat tepat $1$, tidak ada perkalian antarvariabel seperti $xy$, pangkat dua $x^2$, atau bentuk akar $\sqrt{x}$) dan seluruh sistem hanya melibatkan tiga variabel $x, y, z$. Pada pilihan B, persamaan ketiga $3x + y = 7$ ekuivalen dengan $3x + y + 0z = 7$ sehingga seluruh sistem sah merupakan SPLTV.`
    },
    {
      id: 'k10-bab3-q2',
      tipe: 'Prosedural',
      tingkat: 'Mudah',
      pertanyaan: String.raw`Diketahui sistem persamaan $x + y + z = 10$, $x + y = 7$, dan $y - z = 1$. Nilai dari variabel $x$ adalah...`,
      pilihan: [
        String.raw`$1$`,
        String.raw`$2$`,
        String.raw`$3$`,
        String.raw`$4$`,
        String.raw`$5$`
      ],
      kunciIndex: 2,
      pembahasan: String.raw`Substitusikan $x + y = 7$ ke persamaan pertama $x + y + z = 10$:
$$7 + z = 10 \implies z = 3$$
Substitusikan $z = 3$ ke persamaan ketiga $y - z = 1$:
$$y - 3 = 1 \implies y = 4$$
Substitusikan $y = 4$ ke $x + y = 7$:
$$x + 4 = 7 \implies x = 3$$`
    },
    {
      id: 'k10-bab3-q3',
      tipe: 'Prosedural',
      tingkat: 'Mudah',
      pertanyaan: String.raw`Jika $(x, y, z)$ merupakan penyelesaian dari SPLTV:
$$\begin{cases} 2x + y - z = 6 \\ x - y + 2z = 1 \\ x + 2y + z = 9 \end{cases}$$
maka nilai dari $x + y + z$ adalah...`,
      pilihan: [
        String.raw`$3$`,
        String.raw`$4$`,
        String.raw`$5$`,
        String.raw`$6$`,
        String.raw`$7$`
      ],
      kunciIndex: 3,
      pembahasan: String.raw`Jumlahkan persamaan (1) dan (2) untuk mengeliminasi $y$:
$$(2x + y - z) + (x - y + 2z) = 6 + 1 \implies 3x + z = 7 \quad \dots (4)$$
Kalikan persamaan (2) dengan $2$ lalu jumlahkan dengan persamaan (3) untuk mengeliminasi $y$:
$$(2x - 2y + 4z) + (x + 2y + z) = 2 + 9 \implies 3x + 5z = 11 \quad \dots (5)$$
Kurangkan (5) dengan (4): $4z = 4 \implies z = 1$.
Dari (4): $3x + 1 = 7 \implies x = 2$.
Dari (1): $2(2) + y - 1 = 6 \implies y = 3$.
Jadi $x + y + z = 2 + 3 + 1 = 6$.`
    },
    {
      id: 'k10-bab3-q4',
      tipe: 'Prosedural',
      tingkat: 'Sedang',
      pertanyaan: String.raw`Diketahui $(x_0, y_0, z_0)$ memenuhi sistem persamaan:
$$\begin{cases} 3x - 2y + z = 11 \\ x + 3y - 2z = -7 \\ 2x - y + 3z = 14 \end{cases}$$
Nilai dari $2x_0 + y_0 - z_0$ adalah...`,
      pilihan: [
        String.raw`$0$`,
        String.raw`$1$`,
        String.raw`$2$`,
        String.raw`$-1$`,
        String.raw`$4$`
      ],
      kunciIndex: 0,
      pembahasan: String.raw`Eliminasi $z$ dari pasangan persamaan:
- $2 \times \text{Pers (1)} + \text{Pers (2)}$: $(6x - 4y + 2z) + (x + 3y - 2z) = 22 + (-7) \implies 7x - y = 15$ ... (4)
- $3 \times \text{Pers (1)} - \text{Pers (3)}$: $(9x - 6y + 3z) - (2x - y + 3z) = 33 - 14 \implies 7x - 5y = 19$ ... (5)

Kurangkan (4) dengan (5): $4y = -4 \implies y_0 = -1$.
Substitusikan ke (4): $7x_0 - (-1) = 15 \implies 7x_0 = 14 \implies x_0 = 2$.
Substitusikan ke Pers (1): $3(2) - 2(-1) + z_0 = 11 \implies 8 + z_0 = 11 \implies z_0 = 3$.
Maka $2x_0 + y_0 - z_0 = 2(2) + (-1) - 3 = 0$.`
    },
    {
      id: 'k10-bab3-q5',
      tipe: 'Konseptual',
      tingkat: 'Sedang',
      pertanyaan: String.raw`Perhatikan SPLTV berikut:
$$\begin{cases} x + 3y - 2z = 9 & \dots (1) \\ 2x - y + 2z = 5 & \dots (2) \\ 3x + 2y + 2z = 16 & \dots (3) \end{cases}$$
Langkah pertama yang paling efisien untuk mereduksi SPLTV tersebut menjadi SPLDV tanpa perlu mengalikan persamaan apa pun adalah...`,
      pilihan: [
        String.raw`Menjumlahkan persamaan (1) dan (2), lalu menjumlahkan persamaan (2) dan (3)`,
        String.raw`Mengurangkan persamaan (1) dengan (2), lalu mengurangkan persamaan (1) dengan (3)`,
        String.raw`Menjumlahkan persamaan (1) dan (2) untuk mengeliminasi $z$, lalu menjumlahkan persamaan (1) dan (3) untuk mengeliminasi $y$`,
        String.raw`Mengeliminasi variabel $x$ dari pasangan (1) & (2) serta pasangan (2) & (3)`,
        String.raw`Menjumlahkan persamaan (1) dan (2) serta menjumlahkan persamaan (1) dan (3) untuk sama-sama mengeliminasi variabel $z$`
      ],
      kunciIndex: 4,
      pembahasan: String.raw`Koefisien variabel $z$ pada persamaan (1) adalah $-2$, sedangkan pada persamaan (2) dan (3) keduanya adalah $+2$. Dengan menjumlahkan (1) + (2) diperoleh $3x + 2y = 14$, dan menjumlahkan (1) + (3) diperoleh $4x + 5y = 25$; variabel $z$ langsung tereliminasi dari kedua pasangan tanpa perkalian konstanta apa pun.`
    },
    {
      id: 'k10-bab3-q6',
      tipe: 'Prosedural',
      tingkat: 'Sedang',
      pertanyaan: String.raw`Jika bilangan real $x, y,$ dan $z$ memenuhi $x + y = 9$, $y + z = 11$, dan $x + z = 14$, maka nilai dari $xyz$ adalah...`,
      pilihan: [
        String.raw`$96$`,
        String.raw`$120$`,
        String.raw`$144$`,
        String.raw`$162$`,
        String.raw`$168$`
      ],
      kunciIndex: 2,
      pembahasan: String.raw`Gunakan sifat simetris dengan menjumlahkan ketiga persamaan secara langsung:
$$(x + y) + (y + z) + (x + z) = 9 + 11 + 14 \implies 2(x + y + z) = 34 \implies x + y + z = 17$$
Kurangkan masing-masing persamaan awal dari $x + y + z = 17$:
- $z = 17 - (x + y) = 17 - 9 = 8$
- $x = 17 - (y + z) = 17 - 11 = 6$
- $y = 17 - (x + z) = 17 - 14 = 3$

Maka hasil kali $xyz = 6 \times 3 \times 8 = 144$.`
    },
    {
      id: 'k10-bab3-q7',
      tipe: 'Kontekstual',
      tingkat: 'Sedang',
      pertanyaan: String.raw`Andi, Budi, dan Citra berbelanja buah di toko yang sama. Andi membeli $2\text{ kg}$ apel, $1\text{ kg}$ jeruk, dan $1\text{ kg}$ mangga seharga Rp105.000,00. Budi membeli $1\text{ kg}$ apel, $2\text{ kg}$ jeruk, dan $1\text{ kg}$ mangga seharga Rp95.000,00. Citra membeli $1\text{ kg}$ apel, $1\text{ kg}$ jeruk, dan $2\text{ kg}$ mangga seharga Rp80.000,00. Harga $1\text{ kg}$ apel di toko tersebut adalah...`,
      pilihan: [
        String.raw`Rp30.000,00`,
        String.raw`Rp35.000,00`,
        String.raw`Rp25.000,00`,
        String.raw`Rp40.000,00`,
        String.raw`Rp45.000,00`
      ],
      kunciIndex: 1,
      pembahasan: String.raw`Misalkan harga per kg apel, jeruk, dan mangga (dalam ribuan rupiah) berturut-turut adalah $A, J,$ dan $M$:
$$\begin{cases} 2A + J + M = 105 \\ A + 2J + M = 95 \\ A + J + 2M = 80 \end{cases}$$
Jumlahkan ketiga persamaan:
$$4A + 4J + 4M = 105 + 95 + 80 = 280 \implies A + J + M = 70$$
Kurangkan persamaan pertama dengan $A + J + M = 70$:
$$(2A + J + M) - (A + J + M) = 105 - 70 \implies A = 35$$
Jadi harga $1\text{ kg}$ apel adalah Rp35.000,00.`
    },
    {
      id: 'k10-bab3-q8',
      tipe: 'Kontekstual',
      tingkat: 'Sulit',
      pertanyaan: String.raw`Tiga buah pompa air A, B, dan C digunakan untuk mengisi sebuah tandon air kosong hingga penuh. Jika pompa A dan B dinyalakan bersama, tandon penuh dalam $12$ jam. Jika pompa B dan C dinyalakan bersama, tandon penuh dalam $15$ jam. Jika pompa A dan C dinyalakan bersama, tandon penuh dalam $20$ jam. Waktu yang diperlukan untuk mengisi tandon kosong hingga penuh apabila ketiga pompa dinyalakan bersama-sama adalah...`,
      pilihan: [
        String.raw`$6$ jam`,
        String.raw`$8$ jam`,
        String.raw`$9$ jam`,
        String.raw`$10$ jam`,
        String.raw`$11$ jam`
      ],
      kunciIndex: 3,
      pembahasan: String.raw`Misalkan laju pengisian tandon per jam oleh masing-masing pompa adalah $a = \frac{1}{t_A}$, $b = \frac{1}{t_B}$, dan $c = \frac{1}{t_C}$ bagian tandon/jam. Maka:
$$a + b = \frac{1}{12}, \qquad b + c = \frac{1}{15}, \qquad a + c = \frac{1}{20}$$
Jumlahkan ketiga persamaan (gunakan penyebut KPK $= 60$):
$$2(a + b + c) = \frac{5}{60} + \frac{4}{60} + \frac{3}{60} = \frac{12}{60} = \frac{1}{5}$$
Bagi kedua ruas dengan $2$:
$$a + b + c = \frac{1}{10}$$
Artinya, ketiga pompa bersama-sama mengisi $\frac{1}{10}$ bagian tandon setiap jam, sehingga waktu yang dibutuhkan hingga penuh adalah $10$ jam.`
    },
    {
      id: 'k10-bab3-q9',
      tipe: 'Kontekstual',
      tingkat: 'Sedang',
      pertanyaan: String.raw`Keliling sebuah segitiga adalah $42\text{ cm}$ dengan panjang sisi-sisinya $a, b,$ dan $c$ ($a < b < c$). Panjang sisi terpanjang $c$ adalah $2\text{ cm}$ kurangnya dari jumlah panjang dua sisi lainnya. Jika selisih panjang sisi $b$ dan sisi $a$ adalah $4\text{ cm}$, maka panjang sisi terpendek $a$ adalah...`,
      pilihan: [
        String.raw`$9\text{ cm}$`,
        String.raw`$10\text{ cm}$`,
        String.raw`$11\text{ cm}$`,
        String.raw`$12\text{ cm}$`,
        String.raw`$13\text{ cm}$`
      ],
      kunciIndex: 0,
      pembahasan: String.raw`Susun SPLTV dari ketiga informasi geometri segitiga:
1) Keliling: $a + b + c = 42$ ... (1)
2) Hubungan sisi terpanjang: $c = (a + b) - 2 \iff a + b - c = 2$ ... (2)
3) Selisih dua sisi lainnya: $b - a = 4 \iff -a + b = 4$ ... (3)

Jumlahkan (1) dan (2) untuk langsung memperoleh $a + b$:
$$(a + b + c) + (a + b - c) = 42 + 2 \implies 2(a + b) = 44 \implies a + b = 22$$
Kurangkan $a + b = 22$ dengan $-a + b = 4$:
$$(a + b) - (-a + b) = 22 - 4 \implies 2a = 18 \implies a = 9\text{ cm}$$`
    },
    {
      id: 'k10-bab3-q10',
      tipe: 'Penalaran',
      tingkat: 'Sulit',
      pertanyaan: String.raw`Perhatikan sistem persamaan linear tiga variabel dengan parameter $k$ berikut:
$$\begin{cases} x + 2y - z = 3 \\ 2x - y + 3z = 4 \\ 4x + 3y + z = k \end{cases}$$
Agar SPLTV tersebut memiliki tak hingga banyaknya penyelesaian, nilai konstanta $k$ haruslah...`,
      pilihan: [
        String.raw`$7$`,
        String.raw`$8$`,
        String.raw`$9$`,
        String.raw`$11$`,
        String.raw`$10$`
      ],
      kunciIndex: 4,
      pembahasan: String.raw`Periksa hubungan ruas kiri persamaan ketiga terhadap persamaan pertama dan kedua. Misalkan:
$$4x + 3y + z = m(x + 2y - z) + n(2x - y + 3z)$$
Samakan koefisien $x$ dan $y$:
- Koefisien $x$: $m + 2n = 4$
- Koefisien $y$: $2m - n = 3 \implies n = 2m - 3$

Substitusikan: $m + 2(2m - 3) = 4 \implies 5m = 10 \implies m = 2$ dan $n = 1$.
Cek koefisien $z$: $m(-1) + n(3) = 2(-1) + 1(3) = 1$ (cocok!).
Artinya ruas kiri persamaan ketiga persis merupakan $2 \times \text{Pers (1)} + 1 \times \text{Pers (2)}$. Agar sistem konsisten dan memiliki tak hingga banyaknya solusi (sepanjang garis potong bidang pertama dan kedua), ruas kanannya harus memenuhi kombinasi linear yang sama:
$$k = 2(3) + 1(4) = 6 + 4 = 10$$`
    }
  ],

  rangkuman: [
    {
      judul: 'Bentuk Umum dan Arti Geometris SPLTV',
      poin: String.raw`SPLTV memuat tiga persamaan linear $a_i x + b_i y + c_i z = d_i$ yang merepresentasikan tiga bidang datar di ruang $\mathbb{R}^3$, dengan solusi berupa tripel terurut $(x_0, y_0, z_0)$.`,
      rumusKunci: String.raw`\begin{cases} a_1 x + b_1 y + c_1 z = d_1 \\ a_2 x + b_2 y + c_2 z = d_2 \\ a_3 x + b_3 y + c_3 z = d_3 \end{cases} \longrightarrow (x_0, y_0, z_0)`
    },
    {
      judul: 'Prinsip Reduksi Konsisten',
      poin: String.raw`Eliminasi variabel yang SAMA dari dua pasang persamaan berbeda untuk menurunkan SPLTV menjadi SPLDV, selesaikan SPLDV tersebut, lalu lakukan substitusi balik.`,
      rumusKunci: String.raw`\text{3 Persamaan } (x, y, z) \longrightarrow \text{2 Persamaan } (x, y) \longrightarrow \text{1 Variabel } (x)`
    },
    {
      judul: 'Pemodelan Masalah Khusus SPLTV',
      poin: String.raw`Gunakan pemisalan resiprokal $p = \frac{1}{x}, q = \frac{1}{y}, r = \frac{1}{z}$ untuk SPLTV pecahan maupun soal laju kerja bersama, serta $100x + 10y + z$ untuk nilai bilangan tiga angka.`,
      rumusKunci: String.raw`N = 100x + 10y + z, \qquad \frac{1}{t_A} + \frac{1}{t_B} + \frac{1}{t_C} = \frac{1}{t_{\text{gabungan}}}`
    }
  ]
};

export const kelas10Part1 = [bab1, bab2, bab3];
