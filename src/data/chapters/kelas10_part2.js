const bab4 = {
  id: 'k10-bab4',
  grade: 10,
  gradeCategory: 'FOUNDATION',
  chapterNumber: 4,
  title: 'Fungsi dan Relasi',
  subtitle: 'Pemetaan himpunan, domain-kodomain-range, fungsi linear, persamaan garis, dan interpretasi grafik',
  icon: '📈',
  color: '#8b5cf6',
  difficulty: 'Dasar',
  estimatedMinutes: 50,
  isEnrichment: false,
  curriculumNote: 'Materi inti Matematika Umum Fase E (Kelas 10 SMA/SMK) sebagai dasar analisis grafik dan fungsi pada TKA.',
  relatedLevelRange: [16, 17],

  pengantar: {
    ringkasan: String.raw`Dalam kehidupan modern maupun ilmu pengetahuan, kita selalu mengamati bagaimana satu besaran bergantung pada besaran lainnya: tagihan listrik bergantung pada pemakaian kWh, suhu udara bergantung pada ketinggian tempat, dan nilai investasi bergantung pada waktu. Konsep **relasi** dan **fungsi** adalah kerangka matematis untuk mendeskripsikan hubungan ketergantungan tersebut secara presisi.

Secara khusus, pada bab ini kamu akan mendalami **fungsi linear** beserta representasi grafiknya berupa garis lurus. Memahami kaitan antara gradien (laju perubahan), titik potong sumbu (nilai awal), rumus aljabar $f(x) = mx + c$, serta cara membaca grafik merupakan keterampilan literasi kuantitatif yang paling sering diuji dalam TKA.`,
    aplikasiNyata: [
      {
        judul: 'Struktur Tarif Transportasi dan Utilitas',
        deskripsi: String.raw`Biaya layanan taksi atau tagihan air bersih dimodelkan dengan fungsi linear $B(x) = mx + c$, di mana intersep $c$ menyatakan biaya abonemen/buka pintu tetap dan gradien $m$ menyatakan tarif per kilometer atau per meter kubik.`
      },
      {
        judul: 'Penyusutan Nilai Aset (Depresiasi Garis Lurus)',
        deskripsi: String.raw`Dalam akuntansi, nilai buku mesin atau kendaraan disusutkan secara linear terhadap waktu pemakaian $t$ melalui rumus $V(t) = V_0 - rt$, sehingga perusahaan dapat memprediksi kapan nilai aset mencapai nilai residu.`
      }
    ]
  },

  tujuanPembelajaran: [
    String.raw`Membedakan konsep relasi dan fungsi (pemetaan) melalui diagram panah, himpunan pasangan terurut, dan uji garis vertikal pada grafik.`,
    String.raw`Menentukan daerah asal (domain), daerah kawan (kodomain), dan daerah hasil (range) dari suatu fungsi, termasuk domain alami fungsi pecahan dan bentuk akar.`,
    String.raw`Menggunakan notasi fungsi untuk menghitung nilai fungsi, menentukan prapeta, dan menyusun rumus $f(x)$ dari ekspresi komposisi sederhana.`,
    String.raw`Menganalisis unsur-unsur fungsi linear (gradien dan titik potong sumbu koordinat) serta melukis grafiknya pada bidang Kartesius.`,
    String.raw`Menentukan persamaan fungsi linear dari berbagai kondisi geometris serta menginterpretasikan makna grafik fungsi linear dalam konteks nyata.`
  ],

  subbab: [
    {
      id: 'k10-bab4-s1',
      judul: '1. Pengertian Relasi dan Fungsi',
      materi: String.raw`**Relasi** dari himpunan $A$ ke himpunan $B$ adalah aturan yang memasangkan anggota-anggota himpunan $A$ dengan anggota-anggota himpunan $B$. Suatu relasi dapat disajikan dalam empat cara: **diagram panah**, **himpunan pasangan terurut** $\{(x, y) \mid x \in A, y \in B\}$, **tabel**, dan **grafik koordinat Kartesius**.

**Fungsi (pemetaan)** dari himpunan $A$ ke himpunan $B$ (ditulis $f: A \to B$) adalah relasi khusus yang memasangkan **setiap** anggota himpunan $A$ dengan **tepat satu** anggota himpunan $B$. Artinya, sebuah relasi dari $A$ ke $B$ merupakan fungsi apabila memenuhi dua syarat mutlak:
1. **Tidak ada anggota $A$ yang tertinggal** (semua anggota $A$ harus memiliki pasangan di $B$).
2. **Tidak ada anggota $A$ yang bercabang** (satu anggota $A$ tidak boleh memiliki dua atau lebih pasangan berbeda di $B$).

Catatan: Dua anggota berbeda di $A$ **boleh** memiliki pasangan yang sama di $B$ (misalnya fungsi konstan), dan boleh ada anggota $B$ yang tidak memiliki pasangan. Pada grafik Kartesius, kurva $y = f(x)$ merupakan fungsi terhadap $x$ jika dan hanya jika lulus **Uji Garis Vertikal** (*Vertical Line Test*): setiap garis vertikal $x = k$ memotong kurva paling banyak di satu titik.`,
      rumus: [
        {
          nama: 'Definisi Formal Ketunggalan Peta Fungsi',
          formula: String.raw`\forall x \in A,\; \exists! y \in B \;\text{ sehingga }\; y = f(x)`,
          keterangan: String.raw`Jika $(x_1, y_1) \in f$ dan $(x_1, y_2) \in f$, maka haruslah $y_1 = y_2$ (absis yang sama tidak boleh muncul dua kali dengan ordinat berbeda).`
        },
        {
          nama: 'Banyaknya Fungsi yang Mungkin dari A ke B',
          formula: String.raw`N(A \to B) = [n(B)]^{n(A)}`,
          keterangan: String.raw`Dengan $n(A)$ banyaknya anggota domain $A$ dan $n(B)$ banyaknya anggota kodomain $B$.`
        }
      ],
      catatanPenting: String.raw`Pada himpunan pasangan terurut dari $A$ ke $B$, cukup periksa **komponen pertama (absis)**: setiap anggota $A$ wajib muncul **tepat satu kali** sebagai komponen pertama!`
    },
    {
      id: 'k10-bab4-s2',
      judul: '2. Domain, Kodomain, dan Range',
      materi: String.raw`Pada fungsi $f: A \to B$ terdapat tiga himpunan penting:
- **Domain (Daerah Asal, $D_f$)**: Seluruh anggota himpunan asal $A$ ($D_f = A$).
- **Kodomain (Daerah Kawan, $K_f$)**: Seluruh anggota himpunan tujuan $B$ ($K_f = B$).
- **Range (Daerah Hasil / Jelajah, $R_f$)**: Himpunan semua anggota di $B$ yang benar-benar memiliki pasangan dari anggota $A$, yakni $R_f = \{f(x) \mid x \in D_f\} \subseteq K_f$.

Apabila suatu fungsi hanya diberikan melalui rumus aljabar $y = f(x)$ tanpa disebutkan domainnya secara eksplisit, maka domainnya adalah **domain alami** (*natural domain*), yaitu himpunan terbesar bilangan real $x \in \mathbb{R}$ yang membuat nilai $f(x)$ terdefinisi dan bernilai real:
1. **Fungsi Polinomial** (misal $f(x) = 3x - 5$ atau $f(x) = x^2 + 1$): terdefinisi untuk semua bilangan real, sehingga $D_f = \mathbb{R}$.
2. **Fungsi Pecahan** $f(x) = \frac{p(x)}{q(x)}$: penyebut tidak boleh nol, syaratnya $q(x) \neq 0$.
3. **Fungsi Akar Pangkat Genap** $f(x) = \sqrt{g(x)}$: bilangan di dalam tanda akar harus tak negatif, syaratnya $g(x) \ge 0$. Jika akar berada di penyebut seperti $\frac{1}{\sqrt{g(x)}}$, syaratnya menjadi ketat: $g(x) > 0$.`,
      rumus: [
        {
          nama: 'Syarat Domain Alami Fungsi Aljabar',
          formula: String.raw`f(x) = \frac{p(x)}{q(x)} \implies q(x) \neq 0, \qquad f(x) = \sqrt{g(x)} \implies g(x) \ge 0`,
          keterangan: String.raw`Jika fungsi memuat pecahan sekaligus bentuk akar, domain alaminya adalah irisan dari semua syarat yang berlaku.`
        }
      ],
      catatanPenting: String.raw`Saat mencari range fungsi linear $f(x) = mx + c$ pada domain terbatas $a \le x < b$ dengan gradien negatif ($m < 0$), urutan nilai batas akan **terbalik** beserta jenis tanda ketaksamaannya: $f(b) < y \le f(a)$!`
    },
    {
      id: 'k10-bab4-s3',
      judul: '3. Notasi Fungsi dan Nilai Fungsi',
      materi: String.raw`Notasi $f: x \mapsto ax + b$ dibaca "fungsi $f$ memetakan $x$ ke $ax + b$", yang dalam bentuk rumus ditulis $f(x) = ax + b$. Di sini $x$ berperan sebagai variabel bebas (*input*) dan $y = f(x)$ sebagai variabel terikat (*output*).

- **Menentukan Nilai Fungsi**: Untuk menghitung $f(k)$, substitusikan setiap kemunculan $x$ pada rumus $f(x)$ dengan $k$. Prinsip yang sama berlaku jika input berupa ekspresi aljabar, misalnya jika $f(x) = 4x - 7$, maka $f(2a + 1) = 4(2a + 1) - 7 = 8a - 3$.
- **Menentukan Rumus $f(x)$ dari $f(px + q)$**: Apabila diketahui $f(px + q) = g(x)$ dengan $p \neq 0$, lakukan pemisalan variabel baru $u = px + q$, nyatakan $x$ dalam $u$ yaitu $x = \frac{u - q}{p}$, lalu substitusikan ke ruas kanan $g(x)$ untuk mendapatkan $f(u)$ dan ganti kembali huruf $u$ menjadi $x$.`,
      rumus: [
        {
          nama: 'Teknik Inversi Input untuk Mencari Rumus f(x)',
          formula: String.raw`u = px + q \iff x = \frac{u - q}{p} \implies f(u) = g\left(\frac{u - q}{p}\right)`,
          keterangan: String.raw`Metode pemisalan ini berlaku umum untuk fungsi linear, kuadrat, maupun fungsi aljabar lainnya.`
        }
      ],
      catatanPenting: String.raw`Notasi $f(x)$ **bukan** berarti perkalian antara $f$ dengan $x$! Simbol $f$ adalah nama fungsi, sedangkan $(x)$ menunjukkan input yang dimasukkan ke dalam fungsi tersebut.`
    },
    {
      id: 'k10-bab4-s4',
      judul: '4. Fungsi Linear dan Grafik Fungsi Linear',
      materi: String.raw`**Fungsi linear** adalah fungsi bernilai real yang dirumuskan oleh $f(x) = mx + c$ dengan $m, c \in \mathbb{R}$ dan $m \neq 0$ (apabila $m = 0$, fungsi $f(x) = c$ disebut *fungsi konstan* yang grafiknya berupa garis mendatar). Grafik fungsi linear pada bidang Kartesius selalu berbentuk **garis lurus** dengan dua parameter kunci:
1. **Gradien / Kemiringan ($m$)**: Menyatakan perbandingan perubahan vertikal ($\Delta y$) terhadap perubahan horizontal ($\Delta x$).
   - Jika $m > 0$, grafik **condong ke kanan atas** (fungsi monoton naik: makin besar $x$, makin besar $f(x)$).
   - Jika $m < 0$, grafik **condong ke kanan bawah** (fungsi monoton turun: makin besar $x$, makin kecil $f(x)$).
2. **Konstanta / Intersep-$y$ ($c$)**: Menyatakan ordinat titik potong grafik dengan sumbu-$y$, yaitu di titik $(0, c)$ (saat $x = 0$).

Untuk menggambar grafik fungsi linear $y = mx + c$, cukup tentukan dua titik yang mudah—lazimnya titik potong sumbu-$y$ di $(0, c)$ dan titik potong sumbu-$x$ (pembuat nol fungsi, $y = 0$) di $\left(-\frac{c}{m}, 0\right)$—lalu tarik garis lurus yang melewati kedua titik tersebut.`,
      rumus: [
        {
          nama: 'Rumus Gradien Garis Melalui Dua Titik',
          formula: String.raw`m = \frac{\Delta y}{\Delta x} = \frac{y_2 - y_1}{x_2 - x_1} \quad (x_1 \neq x_2)`,
          keterangan: String.raw`Pada persamaan garis bentuk implisit $Ax + By + C = 0$ ($B \neq 0$), nilai gradiennya adalah $m = -\frac{A}{B}$.`
        }
      ],
      catatanPenting: String.raw`Garis vertikal $x = k$ memiliki $\Delta x = 0$ sehingga gradiennya **tidak terdefinisi**, dan garis vertikal **bukan** grafik suatu fungsi $y = f(x)$ karena satu nilai $x = k$ berpasangan dengan tak hingga banyak nilai $y$.`
    },
    {
      id: 'k10-bab4-s5',
      judul: '5. Menentukan Persamaan Fungsi Linear dan Interpretasi Grafik',
      materi: String.raw`Persamaan fungsi linear $y = f(x)$ dapat ditentukan berdasarkan informasi geometris yang diketahui:
- **Diketahui gradien $m$ dan melalui satu titik $(x_1, y_1)$**: Gunakan rumus $y - y_1 = m(x - x_1)$.
- **Melalui dua titik $(x_1, y_1)$ dan $(x_2, y_2)$**: Hitung dulu $m = \frac{y_2 - y_1}{x_2 - x_1}$, lalu gunakan $y - y_1 = m(x - x_1)$, atau langsung $\frac{y - y_1}{y_2 - y_1} = \frac{x - x_1}{x_2 - x_1}$.
- **Memotong sumbu-$x$ di $(a, 0)$ dan sumbu-$y$ di $(0, b)$**: Gunakan bentuk cepat $bx + ay = ab$.
- **Hubungan Dua Garis**: Dua garis dengan gradien $m_1$ dan $m_2$ saling **sejajar** jika $m_1 = m_2$, dan saling **tegak lurus** jika $m_1 \cdot m_2 = -1$.

**Interpretasi Grafik Fungsi Linear dalam Konteks Nyata**:
Saat membaca grafik $y = mx + c$ yang memodelkan fenomena fisik atau ekonomi (misalnya biaya terhadap jarak, volume air terhadap waktu, atau harga aset terhadap usia):
- **Intersep-$y$ $(0, c)$** bermakna **nilai awal** (kondisi pada saat variabel bebas $x = 0$).
- **Gradien $m$** bermakna **laju perubahan tetap** (*rate of change*) variabel $y$ untuk setiap kenaikan $1$ satuan variabel $x$ (bertanda positif berarti laju pertambahan, bertanda negatif berarti laju pengurangan/penyusutan).
- **Intersep-$x$ $(-\frac{c}{m}, 0)$** bermakna waktu atau nilai $x$ ketika besaran $y$ habis / mencapai nol.`,
      rumus: [
        {
          nama: 'Persamaan Garis dan Syarat Kedudukan Dua Garis',
          formula: String.raw`y - y_1 = m(x - x_1), \qquad m_1 = m_2 \;\text{(sejajar)}, \qquad m_1 \cdot m_2 = -1 \;\text{(tegak lurus)}`,
          keterangan: String.raw`Setelah memperoleh persamaan $y$ dalam $x$, tuliskan dalam notasi fungsi $f(x) = mx + c$.`
        }
      ],
      catatanPenting: String.raw`Saat membaca gradien langsung dari gambar grafik kontekstual, selalu perhatikan **skala dan satuan pada masing-masing sumbu**! Satu kotak pada sumbu-$y$ bisa mewakili $10.000$ rupiah sedangkan satu kotak pada sumbu-$x$ mewakili $2$ jam.`
    }
  ],

  contohSoal: [
    {
      id: 'k10-bab4-cs1',
      tingkat: 'Mudah',
      judul: 'Menentukan Domain Alami dan Menghitung Nilai Fungsi',
      soal: String.raw`Diketahui fungsi $f(x) = \dfrac{\sqrt{x + 2}}{x - 3}$. Tentukan daerah asal alami ($D_f$) dari fungsi $f$, kemudian hitunglah nilai dari $f(7)$.`,
      langkahPembahasan: [
        String.raw`Periksa syarat bentuk akar pada pembilang: ekspresi di dalam akar kuadrat harus tak negatif, sehingga $x + 2 \ge 0 \iff x \ge -2$.`,
        String.raw`Periksa syarat penyebut pecahan: penyebut tidak boleh bernilai nol, sehingga $x - 3 \neq 0 \iff x \neq 3$.`,
        String.raw`Irisan kedua syarat memberikan domain alami $D_f = \{x \in \mathbb{R} \mid x \ge -2,\; x \neq 3\}$.`,
        String.raw`Karena $x = 7$ termuat di dalam $D_f$, substitusikan $x = 7$ ke rumus fungsi: $$f(7) = \frac{\sqrt{7 + 2}}{7 - 3} = \frac{\sqrt{9}}{4} = \frac{3}{4}$$`
      ],
      jawabanAkhir: String.raw`$D_f = \{x \in \mathbb{R} \mid x \ge -2,\; x \neq 3\}$ dan $f(7) = \frac{3}{4}$.`
    },
    {
      id: 'k10-bab4-cs2',
      tingkat: 'Sedang',
      judul: 'Menentukan Rumus Fungsi Linear dan Titik Potong Sumbu Koordinat',
      soal: String.raw`Suatu fungsi linear $f$ memenuhi $f(2x - 1) = 6x - 7$ untuk setiap $x \in \mathbb{R}$. Tentukan rumus fungsi $f(x)$, gradien grafiknya, serta koordinat titik potong grafik $y = f(x)$ terhadap sumbu-$x$ dan sumbu-$y$!`,
      langkahPembahasan: [
        String.raw`Misalkan $u = 2x - 1$, maka $2x = u + 1 \iff x = \frac{u + 1}{2}$.`,
        String.raw`Substitusikan $x = \frac{u + 1}{2}$ ke persamaan $f(2x - 1) = 6x - 7$: $$f(u) = 6\left(\frac{u + 1}{2}\right) - 7 = 3(u + 1) - 7 = 3u - 4$$ Ganti variabel $u$ menjadi $x$ sehingga diperoleh $f(x) = 3x - 4$.`,
        String.raw`Dari bentuk $f(x) = mx + c = 3x - 4$, diperoleh gradien $m = 3$ dan titik potong sumbu-$y$ (saat $x = 0$) di $(0, -4)$.`,
        String.raw`Titik potong sumbu-$x$ diperoleh saat $y = f(x) = 0$: $$3x - 4 = 0 \implies x = \frac{4}{3}$$ sehingga koordinat titik potong sumbu-$x$ adalah $\left(\frac{4}{3}, 0\right)$.`
      ],
      jawabanAkhir: String.raw`$f(x) = 3x - 4$, gradien $m = 3$, titik potong sumbu-$y$ di $(0, -4)$, dan titik potong sumbu-$x$ di $\left(\frac{4}{3}, 0\right)$.`
    },
    {
      id: 'k10-bab4-cs3',
      tingkat: 'Sulit',
      judul: 'Menyusun Fungsi Linear dan Menginterpretasikan Grafik Penyusutan Mesin',
      soal: String.raw`Grafik nilai jual sebuah mesin produksi $V(t)$ (dalam juta rupiah) terhadap usia pemakaian $t$ (dalam tahun) berupa garis lurus. Saat mesin berusia $2$ tahun, nilai jualnya Rp$110$ juta, dan saat berusia $6$ tahun, nilai jualnya turun menjadi Rp$78$ juta. Tentukan rumus fungsi $V(t)$, jelaskan arti gradien dan intersep-$y$ dalam konteks masalah, serta tentukan usia mesin ketika nilai jualnya tersisa Rp$30$ juta!`,
      langkahPembahasan: [
        String.raw`Grafik garis lurus melalui dua titik $(t_1, V_1) = (2, 110)$ dan $(t_2, V_2) = (6, 78)$. Hitung gradien $m$: $$m = \frac{78 - 110}{6 - 2} = \frac{-32}{4} = -8$$`,
        String.raw`Susun persamaan fungsi linear melalui titik $(2, 110)$: $$V(t) - 110 = -8(t - 2) \implies V(t) = -8t + 16 + 110 = -8t + 126$$`,
        String.raw`Interpretasi grafik:
- Intersep-$y$ adalah $V(0) = 126$, yang menyatakan **harga beli awal mesin baru** (saat $t = 0$) adalah Rp$126$ juta.
- Gradien $m = -8$ menyatakan **laju penyusutan nilai mesin**, yaitu berkurang tetap sebesar Rp$8$ juta setiap tahun.`,
        String.raw`Tentukan nilai $t$ saat $V(t) = 30$: $$-8t + 126 = 30 \implies 8t = 96 \implies t = 12\text{ tahun}$$`
      ],
      jawabanAkhir: String.raw`$V(t) = -8t + 126$ (harga awal Rp$126$ juta, menyusut Rp$8$ juta/tahun), dan nilai jual tersisa Rp$30$ juta pada usia $12$ tahun.`
    }
  ],

  latihanSoal: [
    {
      id: 'k10-bab4-q1',
      tipe: 'Konseptual',
      tingkat: 'Mudah',
      pertanyaan: String.raw`Diketahui himpunan $A = \{1, 2, 3\}$ dan himpunan $B = \{p, q, r\}$. Di antara himpunan pasangan terurut berikut, manakah yang merupakan suatu **fungsi** dari $A$ ke $B$?`,
      pilihan: [
        String.raw`$\{(1, p), (2, q), (1, r)\}$`,
        String.raw`$\{(1, p), (2, p), (3, p)\}$`,
        String.raw`$\{(1, p), (2, q)\}$`,
        String.raw`$\{(1, p), (2, q), (2, r), (3, r)\}$`,
        String.raw`$\{(p, 1), (q, 2), (r, 3)\}$`
      ],
      kunciIndex: 1,
      pembahasan: String.raw`Syarat fungsi dari $A = \{1, 2, 3\}$ ke $B$ adalah setiap anggota $A$ ($1, 2,$ dan $3$) muncul tepat satu kali sebagai komponen pertama:
- Pada $\{(1, p), (2, p), (3, p)\}$, anggota $1, 2,$ dan $3$ masing-masing dipasangkan tepat satu kali (fungsi konstan adalah fungsi yang sah).
- Pilihan A dan D gagal karena ada anggota $A$ yang bercabang; pilihan C gagal karena $3 \in A$ tidak punya pasangan; pilihan E merupakan pemetaan dari $B$ ke $A$.`
    },
    {
      id: 'k10-bab4-q2',
      tipe: 'Prosedural',
      tingkat: 'Mudah',
      pertanyaan: String.raw`Diketahui fungsi linear $f(x) = 5 - 2x$ dengan daerah asal $D_f = \{x \in \mathbb{R} \mid -2 \le x < 4\}$. Daerah hasil (range) $R_f$ dari fungsi tersebut adalah...`,
      pilihan: [
        String.raw`$\{y \in \mathbb{R} \mid -3 \le y < 9\}$`,
        String.raw`$\{y \in \mathbb{R} \mid -3 < y < 9\}$`,
        String.raw`$\{y \in \mathbb{R} \mid -3 < y \le 9\}$`,
        String.raw`$\{y \in \mathbb{R} \mid 1 < y \le 9\}$`,
        String.raw`$\{y \in \mathbb{R} \mid -3 \le y \le 9\}$`
      ],
      kunciIndex: 2,
      pembahasan: String.raw`Bentuk ekspresi $y = 5 - 2x$ langsung dari batas domain $-2 \le x < 4$:
- Kalikan ketiga ruas dengan $-2$ (tanda ketaksamaan berbalik!):
  $$(-2)(-2) \ge -2x > (-2)(4) \iff 4 \ge -2x > -8$$
- Tambahkan $5$ pada ketiga ruas:
  $$4 + 5 \ge 5 - 2x > -8 + 5 \iff 9 \ge y > -3$$
Ditulis dari nilai terkecil ke terbesar diperoleh $R_f = \{y \in \mathbb{R} \mid -3 < y \le 9\}$.`
    },
    {
      id: 'k10-bab4-q3',
      tipe: 'Prosedural',
      tingkat: 'Mudah',
      pertanyaan: String.raw`Diketahui rumus fungsi $f(x) = 4x - 7$. Jika $f(2a + 1) = 13$, maka nilai $a$ adalah...`,
      pilihan: [
        String.raw`$2$`,
        String.raw`$1$`,
        String.raw`$\frac{3}{2}$`,
        String.raw`$3$`,
        String.raw`$4$`
      ],
      kunciIndex: 0,
      pembahasan: String.raw`Substitusikan input $(2a + 1)$ ke dalam rumus $f(x) = 4x - 7$:
$$f(2a + 1) = 4(2a + 1) - 7 = 8a + 4 - 7 = 8a - 3$$
Samakan dengan $13$:
$$8a - 3 = 13 \implies 8a = 16 \implies a = 2$$`
    },
    {
      id: 'k10-bab4-q4',
      tipe: 'Prosedural',
      tingkat: 'Sedang',
      pertanyaan: String.raw`Daerah asal alami ($D_f$) dari fungsi $f(x) = \dfrac{x + 4}{\sqrt{8 - 2x}}$ agar $f(x)$ terdefinisi pada bilangan real adalah...`,
      pilihan: [
        String.raw`$\{x \in \mathbb{R} \mid x \le 4\}$`,
        String.raw`$\{x \in \mathbb{R} \mid x > 4\}$`,
        String.raw`$\{x \in \mathbb{R} \mid x < 4,\; x \neq -4\}$`,
        String.raw`$\{x \in \mathbb{R} \mid x < 4\}$`,
        String.raw`$\{x \in \mathbb{R} \mid x \ge -4\}$`
      ],
      kunciIndex: 3,
      pembahasan: String.raw`Pada fungsi $f(x) = \frac{x + 4}{\sqrt{8 - 2x}}$, bentuk akar $\sqrt{8 - 2x}$ mensyaratkan $8 - 2x \ge 0$, dan karena posisinya berada di **penyebut**, nilainya tidak boleh sama dengan nol ($\sqrt{8 - 2x} \neq 0 \iff 8 - 2x \neq 0$).
Gabungan kedua syarat adalah $8 - 2x > 0$:
$$-2x > -8 \implies x < 4$$
(Pembilang $x + 4$ boleh bernilai nol, sehingga $x = -4$ tetap termasuk anggota domain).`
    },
    {
      id: 'k10-bab4-q5',
      tipe: 'Prosedural',
      tingkat: 'Sedang',
      pertanyaan: String.raw`Suatu fungsi linear $f(x) = ax + b$ memenuhi $f(-1) = 8$ dan $f(3) = -4$. Nilai dari $f(5)$ adalah...`,
      pilihan: [
        String.raw`$-16$`,
        String.raw`$-13$`,
        String.raw`$-8$`,
        String.raw`$-7$`,
        String.raw`$-10$`
      ],
      kunciIndex: 4,
      pembahasan: String.raw`Hitung gradien $a$ dari dua titik $(-1, 8)$ dan $(3, -4)$:
$$a = \frac{-4 - 8}{3 - (-1)} = \frac{-12}{4} = -3$$
Substitusikan $a = -3$ ke $f(-1) = 8$:
$$-3(-1) + b = 8 \implies 3 + b = 8 \implies b = 5$$
Diperoleh rumus fungsi $f(x) = -3x + 5$, sehingga $f(5) = -3(5) + 5 = -10$.`
    },
    {
      id: 'k10-bab4-q6',
      tipe: 'Prosedural',
      tingkat: 'Sedang',
      pertanyaan: String.raw`Grafik fungsi linear $y = g(x)$ melalui titik $(4, -1)$ dan tegak lurus terhadap garis $2x - 6y + 9 = 0$. Rumus fungsi $g(x)$ adalah...`,
      pilihan: [
        String.raw`$g(x) = -3x - 13$`,
        String.raw`$g(x) = -3x + 11$`,
        String.raw`$g(x) = 3x - 13$`,
        String.raw`$g(x) = \frac{1}{3}x - \frac{7}{3}$`,
        String.raw`$g(x) = -3x + 7$`
      ],
      kunciIndex: 1,
      pembahasan: String.raw`Ubah persamaan garis $2x - 6y + 9 = 0$ ke bentuk eksplisit:
$$6y = 2x + 9 \iff y = \frac{1}{3}x + \frac{3}{2}$$
sehingga gradien garis pertama adalah $m_1 = \frac{1}{3}$.
Karena tegak lurus, berlaku $m_1 \cdot m_2 = -1 \implies \frac{1}{3} \cdot m_2 = -1 \implies m_2 = -3$.
Persamaan garis bergradien $-3$ yang melalui $(4, -1)$:
$$y - (-1) = -3(x - 4) \implies y + 1 = -3x + 12 \implies y = -3x + 11$$
Jadi $g(x) = -3x + 11$.`
    },
    {
      id: 'k10-bab4-q7',
      tipe: 'Prosedural',
      tingkat: 'Sedang',
      pertanyaan: String.raw`Apabila suatu fungsi $f$ memenuhi $f(x - 2) = 5x + 1$ untuk setiap $x \in \mathbb{R}$, maka ekspresi untuk $f(x + 1)$ adalah...`,
      pilihan: [
        String.raw`$5x + 6$`,
        String.raw`$5x + 11$`,
        String.raw`$5x + 16$`,
        String.raw`$5x - 4$`,
        String.raw`$5x + 12$`
      ],
      kunciIndex: 2,
      pembahasan: String.raw`Misalkan $u = x - 2 \iff x = u + 2$. Substitusikan ke $f(x - 2) = 5x + 1$:
$$f(u) = 5(u + 2) + 1 = 5u + 11 \implies f(x) = 5x + 11$$
Selanjutnya substitusikan $(x + 1)$ ke dalam $f(x)$:
$$f(x + 1) = 5(x + 1) + 11 = 5x + 5 + 11 = 5x + 16$$`
    },
    {
      id: 'k10-bab4-q8',
      tipe: 'Konseptual',
      tingkat: 'Sedang',
      pertanyaan: String.raw`Grafik fungsi linear $y = mx + c$ pada bidang Kartesius melewati Kuadran I, Kuadran III, dan Kuadran IV, tetapi sama sekali TIDAK melewati Kuadran II. Syarat nilai $m$ dan $c$ yang memenuhi kondisi grafik tersebut adalah...`,
      pilihan: [
        String.raw`$m > 0$ dan $c < 0$`,
        String.raw`$m > 0$ dan $c > 0$`,
        String.raw`$m < 0$ dan $c > 0$`,
        String.raw`$m < 0$ dan $c < 0$`,
        String.raw`$m > 0$ dan $c = 0$`
      ],
      kunciIndex: 0,
      pembahasan: String.raw`Analisis posisi garis terhadap keempat kuadran:
- Agar garis melewati Kuadran III $(-, -)$ dan Kuadran I $(+, +)$, garis harus naik dari kiri bawah ke kanan atas, sehingga gradiennya harus positif ($m > 0$).
- Agar garis tidak masuk ke Kuadran II $(-, +)$ dan justru melewati Kuadran IV $(+, -)$, garis harus memotong sumbu-$y$ di bagian negatif, yakni $c < 0$ (dan memotong sumbu-$x$ positif di $-\frac{c}{m} > 0$).
Jadi syaratnya adalah $m > 0$ dan $c < 0$.`
    },
    {
      id: 'k10-bab4-q9',
      tipe: 'Kontekstual',
      tingkat: 'Sedang',
      pertanyaan: String.raw`Sebuah layanan kurir instan menetapkan tarif pengiriman paket dalam kota sebagai fungsi linear $B(s)$ terhadap jarak tempuh $s$ (dalam km), yang terdiri atas biaya dasar tetap ditambah tarif tetap per kilometer. Pengiriman sejauh $5\text{ km}$ dikenakan biaya Rp27.000,00, sedangkan pengiriman sejauh $12\text{ km}$ dikenakan biaya Rp48.000,00. Besar biaya dasar tetap dan total tarif untuk pengiriman sejauh $20\text{ km}$ berturut-turut adalah...`,
      pilihan: [
        String.raw`Rp10.000,00 dan Rp70.000,00`,
        String.raw`Rp12.000,00 dan Rp68.000,00`,
        String.raw`Rp15.000,00 dan Rp75.000,00`,
        String.raw`Rp12.000,00 dan Rp72.000,00`,
        String.raw`Rp9.000,00 dan Rp69.000,00`
      ],
      kunciIndex: 3,
      pembahasan: String.raw`Misalkan fungsi tarif adalah $B(s) = ms + c$ dengan $m =$ tarif per km dan $c =$ biaya dasar tetap ($s = 0$).
Dari $B(5) = 27.000$ dan $B(12) = 48.000$:
$$m = \frac{48.000 - 27.000}{12 - 5} = \frac{21.000}{7} = 3.000\text{ rupiah/km}$$
Substitusikan ke $B(5) = 27.000$:
$$3.000(5) + c = 27.000 \implies c = 12.000$$
Maka biaya dasar tetap adalah Rp12.000,00, dan untuk jarak $s = 20\text{ km}$ diperoleh:
$$B(20) = 3.000(20) + 12.000 = \text{Rp}72.000,00$$`
    },
    {
      id: 'k10-bab4-q10',
      tipe: 'Penalaran',
      tingkat: 'Sulit',
      pertanyaan: String.raw`Grafik fungsi linear $y = f(x)$ memotong sumbu-$x$ di titik $(6, 0)$ dan memotong sumbu-$y$ positif di titik $(0, b)$ dengan $b > 0$. Apabila luas daerah segitiga yang dibatasi oleh grafik $y = f(x)$, sumbu-$x$, dan sumbu-$y$ adalah $24$ satuan luas, maka nilai dari $f(-3)$ adalah...`,
      pilihan: [
        String.raw`$10$`,
        String.raw`$11$`,
        String.raw`$14$`,
        String.raw`$16$`,
        String.raw`$12$`
      ],
      kunciIndex: 4,
      pembahasan: String.raw`Daerah yang dibatasi garis, sumbu-$x$, dan sumbu-$y$ membentuk segitiga siku-siku di $(0, 0)$ dengan panjang alas $6$ dan tinggi $b$ ($b > 0$):
$$L = \frac{1}{2} \times 6 \times b = 24 \implies 3b = 24 \implies b = 8$$
Maka garis melalui $(6, 0)$ dan $(0, 8)$, sehingga gradiennya $m = \frac{0 - 8}{6 - 0} = -\frac{4}{3}$ dan intersep-$y$ adalah $8$.
Rumus fungsi linearnya adalah $f(x) = -\frac{4}{3}x + 8$.
Substitusikan $x = -3$:
$$f(-3) = -\frac{4}{3}(-3) + 8 = 4 + 8 = 12$$`
    }
  ],

  rangkuman: [
    {
      judul: 'Syarat Fungsi, Domain, dan Range',
      poin: String.raw`Fungsi $f: A \to B$ memasangkan setiap anggota domain $A$ dengan tepat satu anggota kodomain $B$. Domain alami fungsi aljabar mensyaratkan penyebut tak nol dan isi akar kuadrat tak negatif.`,
      rumusKunci: String.raw`f(x) = \frac{p(x)}{\sqrt{g(x)}} \implies D_f = \{x \in \mathbb{R} \mid g(x) > 0\}`
    },
    {
      judul: 'Gradien dan Persamaan Fungsi Linear',
      poin: String.raw`Fungsi linear $f(x) = mx + c$ memiliki grafik garis lurus bergradien $m$ dan memotong sumbu-$y$ di $(0, c)$. Dua garis sejajar memiliki $m_1 = m_2$, sedangkan tegak lurus memenuhi $m_1 \cdot m_2 = -1$.`,
      rumusKunci: String.raw`m = \frac{y_2 - y_1}{x_2 - x_1}, \qquad y - y_1 = m(x - x_1)`
    },
    {
      judul: 'Interpretasi Kontekstual Grafik Garis Lurus',
      poin: String.raw`Pada pemodelan linear $y = mx + c$, konstanta $c = f(0)$ menyatakan nilai awal, sedangkan gradien $m$ menyatakan laju perubahan tetap $y$ per satu satuan $x$.`,
      rumusKunci: String.raw`c = f(0) \;\text{(nilai awal)}, \qquad m = f(x + 1) - f(x) \;\text{(laju perubahan)}`
    }
  ]
};

const bab5 = {
  id: 'k10-bab5',
  grade: 10,
  gradeCategory: 'FOUNDATION',
  chapterNumber: 5,
  title: 'Persamaan dan Fungsi Kuadrat',
  subtitle: 'Akar persamaan kuadrat, diskriminan, sifat Vieta, karakteristik parabola, dan optimasi nilai ekstrem',
  icon: '🏹',
  color: '#ec4899',
  difficulty: 'Menengah',
  estimatedMinutes: 60,
  isEnrichment: false,
  curriculumNote: 'Materi inti Matematika Umum Fase E (Kelas 10 SMA/SMK) dengan frekuensi kemunculan tertinggi pada soal aljabar dan optimasi TKA.',
  relatedLevelRange: [18, 20],

  pengantar: {
    ringkasan: String.raw`Ketika sebuah bola ditendang melambung ke udara, lintasannya tidak membentuk garis lurus melainkan kurva melengkung simetris yang disebut **parabola**. Demikian pula luas persegi panjang dengan keliling tetap atau pendapatan penjualan barang saat harga dinaikkan—semuanya dimodelkan oleh ekspresi berderajat dua yang kita kenal sebagai **persamaan dan fungsi kuadrat**.

Di bab penutup fondasi aljabar Kelas 10 ini, kamu akan menguasai tiga teknik penentuan akar persamaan kuadrat, menyelidiki sifat akar melalui diskriminan dan rumus Vieta tanpa harus menghitung akarnya, membedah anatomi grafik fungsi kuadrat, hingga menentukan nilai maksimum dan minimum untuk memecahkan persoalan optimasi nyata.`,
    aplikasiNyata: [
      {
        judul: 'Lintasan Gerak Parabola dan Desain Jembatan Lengkung',
        deskripsi: String.raw`Ketinggian proyektil atau bola terhadap waktu memenuhi fungsi kuadrat $h(t) = v_0 t - \frac{1}{2}gt^2 + h_0$, di mana titik puncak parabola menentukan tinggi maksimum yang dicapai benda dan pembuat nol fungsi menentukan waktu benda menyentuh tanah.`
      },
      {
        judul: 'Optimasi Pendapatan Bisnis dan Desain Lahan',
        deskripsi: String.raw`Saat harga jual produk dinaikkan, kuantitas permintaan turun secara linear sehingga fungsi pendapatan $R(x) = \text{Harga} \times \text{Kuantitas}$ berbentuk fungsi kuadrat terbuka ke bawah yang titik puncaknya memberikan harga paling menguntungkan.`
      }
    ]
  },

  tujuanPembelajaran: [
    String.raw`Memahami pengertian dan bentuk umum persamaan kuadrat $ax^2 + bx + c = 0$ ($a \neq 0$) serta menentukan akar-akarnya dengan faktorisasi, melengkapkan kuadrat sempurna, dan rumus ABC.`,
    String.raw`Menggunakan nilai diskriminan $D = b^2 - 4ac$ untuk menganalisis jenis dan banyaknya akar real suatu persamaan kuadrat.`,
    String.raw`Menerapkan rumus jumlah dan hasil kali akar (rumus Vieta) untuk menghitung ekspresi simetris akar serta menyusun persamaan kuadrat baru.`,
    String.raw`Menggambar dan menganalisis karakteristik grafik fungsi kuadrat $f(x) = ax^2 + bx + c$, termasuk arah bukaan, titik potong sumbu, sumbu simetri, titik puncak, serta sifat definit.`,
    String.raw`Menentukan nilai maksimum atau minimum fungsi kuadrat untuk menyelesaikan permasalahan optimasi kontekstual.`
  ],

  subbab: [
    {
      id: 'k10-bab5-s1',
      judul: '1. Pengertian dan Bentuk Umum Persamaan Kuadrat',
      materi: String.raw`**Persamaan kuadrat** satu variabel adalah persamaan polinomial yang pangkat tertinggi variabelnya sama dengan dua. **Bentuk umum (bentuk baku)** persamaan kuadrat dalam variabel $x$ adalah:
$$ax^2 + bx + c = 0$$
dengan $a, b, c \in \mathbb{R}$ dan syarat mutlak **$a \neq 0$** (jika $a = 0$, persamaan merosot menjadi persamaan linear). Di sini $a$ adalah koefisien $x^2$, $b$ adalah koefisien $x$, dan $c$ adalah konstanta.

Nilai-nilai $x$ yang membuat kalimat $ax^2 + bx + c = 0$ bernilai benar disebut **akar-akar** atau **penyelesaian** persamaan kuadrat (biasanya dilambangkan $x_1$ dan $x_2$, atau $\alpha$ dan $\beta$). Sebelum menyelesaikan persamaan kuadrat yang belum baku—misalnya $(x + 2)(x - 1) = 4$ atau $x + \frac{6}{x} = 5$ ($x \neq 0$)—jabarkan dan pindahkan seluruh suku ke ruas kiri terlebih dahulu hingga ruas kanan bernilai $0$.`,
      rumus: [
        {
          nama: 'Bentuk Umum Persamaan Kuadrat',
          formula: String.raw`ax^2 + bx + c = 0 \quad (a, b, c \in \mathbb{R},\; a \neq 0)`,
          keterangan: String.raw`Sebuah persamaan kuadrat memiliki paling banyak dua akar berbeda di dalam himpunan bilangan real.`
        }
      ],
      catatanPenting: String.raw`Jangan pernah membagi kedua ruas persamaan $x^2 = 5x$ langsung dengan $x$, karena kamu akan kehilangan akar $x = 0$! Selalu pindahkan ke satu ruas dan faktorkan: $x^2 - 5x = 0 \iff x(x - 5) = 0 \implies x = 0$ atau $x = 5$.`
    },
    {
      id: 'k10-bab5-s2',
      judul: '2. Menentukan Akar: Faktorisasi, Kuadrat Sempurna, dan Rumus ABC',
      materi: String.raw`Terdapat tiga metode utama untuk menentukan akar-akar persamaan kuadrat $ax^2 + bx + c = 0$:

1. **Metode Faktorisasi**: Memanfaatkan *sifat hasil kali nol* ($P \cdot Q = 0 \iff P = 0$ atau $Q = 0$).
   - Untuk $a = 1$ ($x^2 + bx + c = 0$): cari dua bilangan $p$ dan $q$ sehingga $p + q = b$ dan $p \cdot q = c$, lalu faktorkan menjadi $(x + p)(x + q) = 0$ sehingga $x_1 = -p$ dan $x_2 = -q$.
   - Untuk $a \neq 1$: cari dua bilangan $p$ dan $q$ sehingga $p + q = b$ dan $p \cdot q = a \cdot c$, pecah suku tengah $bx = px + qx$, lalu faktorkan per kelompok.
2. **Melengkapkan Kuadrat Sempurna**: Mengubah ruas kiri menjadi bentuk $(x + p)^2 = q$. Bagi kedua ruas dengan $a$ menjadi $x^2 + \frac{b}{a}x = -\frac{c}{a}$, lalu tambahkan kedua ruas dengan **kuadrat dari setengah koefisien $x$**, yaitu $\left(\frac{b}{2a}\right)^2$, sehingga diperoleh $\left(x + \frac{b}{2a}\right)^2 = \frac{b^2 - 4ac}{4a^2}$.
3. **Rumus Kuadratik (Rumus ABC)**: Diturunkan langsung dari metode melengkapkan kuadrat sempurna dan dapat digunakan untuk **semua** persamaan kuadrat, terutama ketika akarnya berupa bilangan irasional (bentuk akar).`,
      rumus: [
        {
          nama: ' Bentuk Kuadrat Sempurna',
          formula: String.raw`x^2 + bx + \left(\frac{b}{2}\right)^2 = \left(x + \frac{b}{2}\right)^2`,
          keterangan: String.raw`Prinsip dasar melengkapkan kuadrat sempurna ketika koefisien $x^2$ sudah bernilai $1$.`
        },
        {
          nama: 'Rumus Kuadratik (Rumus ABC)',
          formula: String.raw`x_{1,2} = \frac{-b \pm \sqrt{b^2 - 4ac}}{2a}`,
          keterangan: String.raw`Berlaku untuk setiap persamaan kuadrat $ax^2 + bx + c = 0$ dengan $a \neq 0$ dan $b^2 - 4ac \ge 0$.`
        }
      ],
      catatanPenting: String.raw`Sifat hasil kali nol **hanya berlaku jika ruas kanan sama dengan $0$**! Dari $(x - 1)(x - 4) = 4$ kamu TIDAK BOLEH menyimpulkan $x - 1 = 4$ atau $x - 4 = 4$; kamu harus menjabarkannya dulu menjadi $x^2 - 5x = 0$.`
    },
    {
      id: 'k10-bab5-s3',
      judul: '3. Diskriminan serta Jumlah dan Hasil Kali Akar (Rumus Vieta)',
      materi: String.raw`Besaran di bawah tanda akar pada rumus ABC disebut **diskriminan** (pembeda), dilambangkan dengan $D = b^2 - 4ac$. Tanpa mencari akarnya, nilai $D$ langsung menentukan jenis akar persamaan kuadrat:
- **$D > 0$**: Memiliki **dua akar real yang berbeda** ($x_1 \neq x_2$). Khusus untuk koefisien rasional, jika $D$ berupa bilangan kuadrat sempurna maka kedua akarnya rasional; jika bukan, akarnya irasional sekawan.
- **$D = 0$**: Memiliki **akar real kembar / sama** ($x_1 = x_2 = -\frac{b}{2a}$), artinya ruas kiri merupakan kuadrat sempurna.
- **$D < 0$**: **Tidak memiliki akar real** (akar-akarnya bilangan kompleks khayal).
- **$D \ge 0$**: Syarat umum agar persamaan kuadrat **memiliki akar real** (baik berbeda maupun kembar).

Jika $x_1$ dan $x_2$ adalah akar-akar dari $ax^2 + bx + c = 0$, maka berlaku **Rumus Vieta**:
$$x_1 + x_2 = -\frac{b}{a} \quad \text{dan} \quad x_1 \cdot x_2 = \frac{c}{a}$$
Dari dua nilai dasar ini, kita dapat menghitung berbagai bentuk simetris akar seperti $x_1^2 + x_2^2 = (x_1 + x_2)^2 - 2x_1 x_2$, $\frac{1}{x_1} + \frac{1}{x_2} = \frac{x_1 + x_2}{x_1 x_2}$, serta menyusun **persamaan kuadrat baru** yang akar-akarnya $p$ dan $q$ melalui rumus $x^2 - (p + q)x + p \cdot q = 0$.`,
      rumus: [
        {
          nama: 'Diskriminan Persamaan Kuadrat',
          formula: String.raw`D = b^2 - 4ac`,
          keterangan: String.raw`$D > 0$: dua akar real berbeda; $D = 0$: akar real kembar; $D < 0$: tidak punya akar real.`
        },
        {
          nama: 'Rumus Jumlah, Hasil Kali, Selisih Akar, dan PK Baru',
          formula: String.raw`x_1 + x_2 = -\frac{b}{a}, \quad x_1 x_2 = \frac{c}{a}, \quad |x_1 - x_2| = \frac{\sqrt{D}}{|a|}, \quad x^2 - (p + q)x + pq = 0`,
          keterangan: String.raw`Sangat ampuh untuk menjawab soal TKA tanpa perlu menghitung nilai $x_1$ dan $x_2$ secara eksplisit.`
        }
      ],
      catatanPenting: String.raw`Perhatikan perbedaan kata dalam soal: "**mempunyai dua akar real berbeda**" syaratnya $D > 0$ (ketat), sedangkan "**mempunyai akar real**" atau "**mempunyai dua akar real**" (tanpa kata berbeda) syaratnya $D \ge 0$.`
    },
    {
      id: 'k10-bab5-s4',
      judul: '4. Grafik Fungsi Kuadrat, Sumbu Simetri, dan Titik Puncak',
      materi: String.raw`**Fungsi kuadrat** memiliki bentuk umum $f(x) = ax^2 + bx + c$ dengan $a \neq 0$, dan grafiknya pada bidang Kartesius berupa kurva mulus berbentuk **parabola**. Karakteristik parabola ditentukan sepenuhnya oleh tanda $a, b, c,$ dan $D$:
1. **Koefisien $a$ (Arah Bukaan)**: Jika $a > 0$, parabola **terbuka ke atas** (memiliki titik balik minimum). Jika $a < 0$, parabola **terbuka ke bawah** (memiliki titik balik maksimum).
2. **Konstanta $c$ (Titik Potong Sumbu-$y$)**: Grafik memotong sumbu-$y$ di titik $(0, c)$.
3. **Diskriminan $D = b^2 - 4ac$ (Kedudukan terhadap Sumbu-$x$)**:
   - $D > 0$: memotong sumbu-$x$ di dua titik berbeda $(x_1, 0)$ dan $(x_2, 0)$.
   - $D = 0$: menyinggung sumbu-$x$ di satu titik $\left(-\frac{b}{2a}, 0\right)$.
   - $D < 0$: tidak memotong maupun menyinggung sumbu-$x$. Apabila $a > 0$ dan $D < 0$, seluruh parabola berada di atas sumbu-$x$ ($f(x) > 0$ untuk semua $x$, disebut **definit positif**). Apabila $a < 0$ dan $D < 0$, seluruh parabola berada di bawah sumbu-$x$ ($f(x) < 0$, disebut **definit negatif**).
4. **Sumbu Simetri dan Titik Puncak (Titik Balik)**: Garis vertikal yang membagi dua parabola sama besar adalah **sumbu simetri** $x = x_p = -\frac{b}{2a}$ (yang juga merupakan rata-rata kedua akar $\frac{x_1 + x_2}{2}$). Koordinat **titik puncak** adalah $P(x_p, y_p)$ dengan $y_p = f(x_p) = -\frac{D}{4a}$.`,
      rumus: [
        {
          nama: 'Sumbu Simetri dan Koordinat Titik Puncak Parabola',
          formula: String.raw`x_p = -\frac{b}{2a}, \qquad y_p = f(x_p) = -\frac{b^2 - 4ac}{4a} = -\frac{D}{4a}`,
          keterangan: String.raw`Cara tercepat dan paling aman menghitung $y_p$ setelah mendapatkan angka $x_p$ adalah langsung mensubstitusikan $y_p = f(x_p)$!`
        },
        {
          nama: 'Menyusun Fungsi Kuadrat dari Grafik',
          formula: String.raw`f(x) = a(x - x_p)^2 + y_p \quad \text{atau} \quad f(x) = a(x - x_1)(x - x_2)`,
          keterangan: String.raw`Gunakan rumus kiri jika diketahui titik puncak $(x_p, y_p)$ + $1$ titik lain; gunakan rumus kanan jika diketahui dua titik potong sumbu-$x$ $(x_1, 0), (x_2, 0)$ + $1$ titik lain.`
        }
      ],
      catatanPenting: String.raw`Untuk syarat **definit positif** ($f(x) > 0$ untuk setiap $x \in \mathbb{R}$), apabila koefisien $x^2$ memuat parameter (misal $a = k - 1$), jangan lupa mengiris **kedua** syarat sekaligus: $a > 0$ DAN $D < 0$!`
    },
    {
      id: 'k10-bab5-s5',
      judul: '5. Nilai Maksimum dan Minimum Fungsi Kuadrat',
      materi: String.raw`Ordinat titik puncak $y_p = f\left(-\frac{b}{2a}\right) = -\frac{D}{4a}$ disebut **nilai ekstrem** (nilai balik) dari fungsi kuadrat $f(x) = ax^2 + bx + c$ pada domain seluruh bilangan real:
- Jika **$a > 0$** (parabola terbuka ke atas), maka $y_p$ adalah **nilai minimum** fungsi ($f(x) \ge y_p$ untuk semua $x \in \mathbb{R}$), dicapai pada saat $x = x_p = -\frac{b}{2a}$.
- Jika **$a < 0$** (parabola terbuka ke bawah), maka $y_p$ adalah **nilai maksimum** fungsi ($f(x) \le y_p$ untuk semua $x \in \mathbb{R}$), dicapai pada saat $x = x_p = -\frac{b}{2a}$.

Dalam menyelesaikan **soal cerita optimasi** (memaksimumkan luas, memaksimumkan pendapatan, atau meminimumkan biaya):
1. Nyatakan besaran yang ingin dioptimumkan (misal Luas $L$) dalam dua variabel, lalu gunakan persamaan kendala (misal panjang kawat) untuk menyubstitusi salah satu variabel sehingga terbentuk fungsi kuadrat satu variabel $L(x) = ax^2 + bx + c$.
2. Hitung pembuat ekstrem $x_p = -\frac{b}{2a}$ terlebih dahulu.
3. Perhatikan apa yang ditanyakan soal: jika ditanyakan **ukuran/waktu/harga saat maksimum**, jawabannya berkaitan dengan $x_p$; jika ditanyakan **besar nilai maksimum/minimumnya**, jawabannya adalah $y_p = f(x_p)$.`,
      rumus: [
        {
          nama: 'Nilai Ekstrem (Maksimum / Minimum) Fungsi Kuadrat',
          formula: String.raw`y_{\text{ekstrem}} = f\left(-\frac{b}{2a}\right) = -\frac{D}{4a} \quad \begin{cases} \text{Minimum,} & \text{jika } a > 0 \\ \text{Maksimum,} & \text{jika } a < 0 \end{cases}`,
          keterangan: String.raw`Apabila domain dibatasi pada interval tertutup $[p, q]$, bandingkan nilai $f(p)$, $f(q)$, dan $f(x_p)$ (hanya jika $p \le x_p \le q$).`
        }
      ],
      catatanPenting: String.raw`Jangan tertukar antara **pembuat maksimum** ($x_p = -\frac{b}{2a}$) dan **nilai maksimum** ($y_p = f(x_p)$)! Pada gerak bola $h(t) = -5t^2 + 20t + 25$, nilai $t_p = 2$ detik adalah *waktu mencapai tinggi maksimum*, sedangkan $h(2) = 45$ meter adalah *tinggi maksimumnya*.`
    }
  ],

  contohSoal: [
    {
      id: 'k10-bab5-cs1',
      tingkat: 'Mudah',
      judul: 'Menentukan Akar Persamaan Kuadrat dengan Faktorisasi',
      soal: String.raw`Tentukan himpunan penyelesaian (akar-akar) dari persamaan kuadrat $2x^2 - 7x - 15 = 0$.`,
      langkahPembahasan: [
        String.raw`Identifikasi koefisien persamaan kuadrat: $a = 2$, $b = -7$, dan $c = -15$.`,
        String.raw`Cari dua bilangan bulat $p$ dan $q$ yang memenuhi $p \cdot q = a \cdot c = 2(-15) = -30$ dan $p + q = b = -7$. Pasangan bilangan yang tepat adalah $-10$ dan $+3$.`,
        String.raw`Pecah suku tengah $-7x$ menjadi $-10x + 3x$, lalu faktorkan per kelompok: $$2x^2 - 10x + 3x - 15 = 0 \implies 2x(x - 5) + 3(x - 5) = 0 \implies (2x + 3)(x - 5) = 0$$`,
        String.raw`Gunakan sifat hasil kali nol: $2x + 3 = 0 \implies x_1 = -\frac{3}{2}$, atau $x - 5 = 0 \implies x_2 = 5$.`
      ],
      jawabanAkhir: String.raw`$\left\{-\frac{3}{2},\; 5\right\}$`
    },
    {
      id: 'k10-bab5-cs2',
      tingkat: 'Sedang',
      judul: 'Aplikasi Rumus Vieta dan Menyusun Persamaan Kuadrat Baru',
      soal: String.raw`Diketahui $\alpha$ dan $\beta$ adalah akar-akar dari persamaan kuadrat $x^2 - 6x + 4 = 0$. Tanpa mencari nilai $\alpha$ dan $\beta$ satu per satu, hitunglah nilai $\alpha^2 + \beta^2$ dan susunlah persamaan kuadrat baru yang akar-akarnya $(\alpha + 2)$ dan $(\beta + 2)$!`,
      langkahPembahasan: [
        String.raw`Dari persamaan $x^2 - 6x + 4 = 0$ ($a = 1, b = -6, c = 4$), terapkan rumus Vieta: $$\alpha + \beta = -\frac{-6}{1} = 6 \quad \text{dan} \quad \alpha \beta = \frac{4}{1} = 4$$`,
        String.raw`Hitung nilai $\alpha^2 + \beta^2$ menggunakan identitas kuadrat jumlah: $$\alpha^2 + \beta^2 = (\alpha + \beta)^2 - 2\alpha\beta = 6^2 - 2(4) = 36 - 8 = 28$$`,
        String.raw`Misalkan akar-akar persamaan kuadrat baru adalah $p = \alpha + 2$ dan $q = \beta + 2$. Hitung jumlah dan hasil kali akar baru:
- $p + q = (\alpha + 2) + (\beta + 2) = (\alpha + \beta) + 4 = 6 + 4 = 10$
- $p \cdot q = (\alpha + 2)(\beta + 2) = \alpha\beta + 2(\alpha + \beta) + 4 = 4 + 2(6) + 4 = 20$`,
        String.raw`Susun persamaan kuadrat baru menggunakan rumus $x^2 - (p + q)x + pq = 0$: $$x^2 - 10x + 20 = 0$$`
      ],
      jawabanAkhir: String.raw`$\alpha^2 + \beta^2 = 28$ dan persamaan kuadrat barunya adalah $x^2 - 10x + 20 = 0$.`
    },
    {
      id: 'k10-bab5-cs3',
      tingkat: 'Sulit',
      judul: 'Optimasi Pendapatan Maksimum Penjualan Tiket Konser',
      soal: String.raw`Seorang penyelenggara konser menetapkan harga tiket Rp100.000,00 per orang dan rata-rata dihadiri oleh $400$ penonton. Berdasarkan survei pasar, setiap kenaikan harga tiket sebesar Rp5.000,00 akan menyebabkan jumlah penonton berkurang sebanyak $10$ orang. Tentukan harga tiket per orang yang harus ditetapkan agar total pendapatan mencapai maksimum, serta hitunglah pendapatan maksimum tersebut!`,
      langkahPembahasan: [
        String.raw`Misalkan $x$ menyatakan banyaknya kenaikan harga tiket sebesar Rp5.000,00. Maka:
- Harga per tiket (dalam ribuan rupiah): $H(x) = 100 + 5x$
- Banyak penonton: $N(x) = 400 - 10x$`,
        String.raw`Susun fungsi pendapatan total $R(x)$ (dalam ribuan rupiah) sebagai hasil kali harga tiket dengan jumlah penonton: $$R(x) = (100 + 5x)(400 - 10x) = 40.000 - 1.000x + 2.000x - 50x^2 = -50x^2 + 1.000x + 40.000$$`,
        String.raw`Karena koefisien $a = -50 < 0$, fungsi kuadrat $R(x)$ mencapai nilai maksimum di sumbu simetri $x_p$: $$x_p = -\frac{b}{2a} = -\frac{1.000}{2(-50)} = \frac{-1.000}{-100} = 10$$`,
        String.raw`Hitung harga tiket optimal dan total pendapatan maksimum untuk $x = 10$:
- Harga tiket optimal $= 100 + 5(10) = 150$ ribu rupiah $=$ Rp150.000,00.
- Jumlah penonton $= 400 - 10(10) = 300$ orang.
- Pendapatan maksimum $= \text{Rp}150.000,00 \times 300 = \text{Rp}45.000.000,00$.`
      ],
      jawabanAkhir: String.raw`Harga tiket optimal Rp150.000,00 dengan pendapatan maksimum Rp45.000.000,00.`
    }
  ],

  latihanSoal: [
    {
      id: 'k10-bab5-q1',
      tipe: 'Prosedural',
      tingkat: 'Mudah',
      pertanyaan: String.raw`Jika $x_1$ dan $x_2$ dengan $x_1 > x_2$ adalah akar-akar dari persamaan kuadrat $3x^2 + 5x - 12 = 0$, maka nilai dari $3x_1 - x_2$ adalah...`,
      pilihan: [
        String.raw`$1$`,
        String.raw`$5$`,
        String.raw`$7$`,
        String.raw`$-5$`,
        String.raw`$\frac{13}{3}$`
      ],
      kunciIndex: 2,
      pembahasan: String.raw`Faktorkan $3x^2 + 5x - 12 = 0$ (dua bilangan dengan hasil kali $3(-12) = -36$ dan jumlah $5$ adalah $+9$ dan $-4$):
$$3x^2 + 9x - 4x - 12 = 0 \implies 3x(x + 3) - 4(x + 3) = 0 \implies (3x - 4)(x + 3) = 0$$
Diperoleh akar-akar $x = \frac{4}{3}$ atau $x = -3$.
Karena $x_1 > x_2$, maka $x_1 = \frac{4}{3}$ dan $x_2 = -3$.
Jadi $3x_1 - x_2 = 3\left(\frac{4}{3}\right) - (-3) = 4 + 3 = 7$.`
    },
    {
      id: 'k10-bab5-q2',
      tipe: 'Prosedural',
      tingkat: 'Mudah',
      pertanyaan: String.raw`Apabila persamaan kuadrat $x^2 - 8x + 5 = 0$ diubah ke dalam bentuk kuadrat sempurna $(x - p)^2 = q$, maka nilai dari $p + q$ adalah...`,
      pilihan: [
        String.raw`$7$`,
        String.raw`$11$`,
        String.raw`$13$`,
        String.raw`$15$`,
        String.raw`$25$`
      ],
      kunciIndex: 3,
      pembahasan: String.raw`Pindahkan konstanta ke ruas kanan, lalu tambahkan kedua ruas dengan $\left(\frac{-8}{2}\right)^2 = 16$:
$$x^2 - 8x = -5 \implies x^2 - 8x + 16 = -5 + 16 \implies (x - 4)^2 = 11$$
Bandingkan dengan $(x - p)^2 = q$, diperoleh $p = 4$ dan $q = 11$, sehingga $p + q = 4 + 11 = 15$.`
    },
    {
      id: 'k10-bab5-q3',
      tipe: 'Konseptual',
      tingkat: 'Mudah',
      pertanyaan: String.raw`Persamaan kuadrat $x^2 - (m - 1)x + 9 = 0$ memiliki dua akar real yang kembar (sama). Nilai $m$ yang memenuhi adalah...`,
      pilihan: [
        String.raw`$m = -7$ atau $m = 5$`,
        String.raw`$m = -5$ atau $m = 7$`,
        String.raw`$m = -6$ atau $m = 6$`,
        String.raw`$m = 7$ saja`,
        String.raw`$m = -5$ saja`
      ],
      kunciIndex: 1,
      pembahasan: String.raw`Syarat persamaan kuadrat memiliki akar real kembar adalah diskriminan $D = b^2 - 4ac = 0$:
$$[-(m - 1)]^2 - 4(1)(9) = 0 \implies (m - 1)^2 = 36$$
Akarkan kedua ruas:
$$m - 1 = 6 \implies m = 7 \quad \text{atau} \quad m - 1 = -6 \implies m = -5$$`
    },
    {
      id: 'k10-bab5-q4',
      tipe: 'Prosedural',
      tingkat: 'Sedang',
      pertanyaan: String.raw`Akar-akar dari persamaan kuadrat $x^2 - 4x + 1 = 0$ adalah...`,
      pilihan: [
        String.raw`$2 + \sqrt{3}$ dan $2 - \sqrt{3}$`,
        String.raw`$-2 + \sqrt{3}$ dan $-2 - \sqrt{3}$`,
        String.raw`$2 + \sqrt{5}$ dan $2 - \sqrt{5}$`,
        String.raw`$4 + \sqrt{3}$ dan $4 - \sqrt{3}$`,
        String.raw`$2 + 2\sqrt{3}$ dan $2 - 2\sqrt{3}$`
      ],
      kunciIndex: 0,
      pembahasan: String.raw`Gunakan rumus kuadratik (rumus ABC) dengan $a = 1, b = -4,$ dan $c = 1$:
$$x_{1,2} = \frac{-(-4) \pm \sqrt{(-4)^2 - 4(1)(1)}}{2(1)} = \frac{4 \pm \sqrt{12}}{2} = \frac{4 \pm 2\sqrt{3}}{2} = 2 \pm \sqrt{3}$$
Jadi akar-akarnya adalah $2 + \sqrt{3}$ dan $2 - \sqrt{3}$.`
    },
    {
      id: 'k10-bab5-q5',
      tipe: 'Prosedural',
      tingkat: 'Sedang',
      pertanyaan: String.raw`Jika $x_1$ dan $x_2$ merupakan akar-akar dari persamaan kuadrat $2x^2 - 6x + 3 = 0$, maka nilai dari $\dfrac{x_1}{x_2} + \dfrac{x_2}{x_1}$ adalah...`,
      pilihan: [
        String.raw`$2$`,
        String.raw`$\frac{5}{2}$`,
        String.raw`$3$`,
        String.raw`$5$`,
        String.raw`$4$`
      ],
      kunciIndex: 4,
      pembahasan: String.raw`Berdasarkan rumus Vieta untuk $2x^2 - 6x + 3 = 0$:
$$x_1 + x_2 = -\frac{-6}{2} = 3 \quad \text{dan} \quad x_1 x_2 = \frac{3}{2}$$
Sederhanakan ekspresi yang ditanyakan:
$$\frac{x_1}{x_2} + \frac{x_2}{x_1} = \frac{x_1^2 + x_2^2}{x_1 x_2} = \frac{(x_1 + x_2)^2 - 2x_1 x_2}{x_1 x_2} = \frac{3^2 - 2\left(\frac{3}{2}\right)}{\frac{3}{2}} = \frac{9 - 3}{\frac{3}{2}} = 6 \times \frac{2}{3} = 4$$`
    },
    {
      id: 'k10-bab5-q6',
      tipe: 'Prosedural',
      tingkat: 'Sedang',
      pertanyaan: String.raw`Koordinat titik puncak (titik balik) dan persamaan sumbu simetri dari grafik fungsi kuadrat $f(x) = -2x^2 + 8x - 3$ berturut-turut adalah...`,
      pilihan: [
        String.raw`$(-2, -27)$ dan $x = -2$`,
        String.raw`$(2, -3)$ dan $x = 2$`,
        String.raw`$(2, 5)$ dan $x = 2$`,
        String.raw`$(4, -3)$ dan $x = 4$`,
        String.raw`$(2, 11)$ dan $x = 2$`
      ],
      kunciIndex: 2,
      pembahasan: String.raw`Dari $f(x) = -2x^2 + 8x - 3$ diperoleh $a = -2, b = 8, c = -3$.
- Persamaan sumbu simetri: $x = x_p = -\frac{b}{2a} = -\frac{8}{2(-2)} = 2$.
- Ordinat titik puncak: $y_p = f(2) = -2(2)^2 + 8(2) - 3 = -8 + 16 - 3 = 5$.

Jadi titik puncaknya adalah $(2, 5)$ dan persamaan sumbu simetrinya $x = 2$.`
    },
    {
      id: 'k10-bab5-q7',
      tipe: 'Prosedural',
      tingkat: 'Sedang',
      pertanyaan: String.raw`Grafik suatu fungsi kuadrat memiliki titik puncak di $(1, -8)$ serta melalui titik $(3, 4)$. Rumus fungsi kuadrat tersebut adalah...`,
      pilihan: [
        String.raw`$f(x) = 3x^2 - 6x - 8$`,
        String.raw`$f(x) = 3x^2 - 6x - 5$`,
        String.raw`$f(x) = 2x^2 - 4x - 6$`,
        String.raw`$f(x) = 3x^2 + 6x - 5$`,
        String.raw`$f(x) = -3x^2 + 6x - 11$`
      ],
      kunciIndex: 1,
      pembahasan: String.raw`Gunakan persamaan fungsi kuadrat yang diketahui titik puncaknya $(x_p, y_p) = (1, -8)$:
$$f(x) = a(x - 1)^2 - 8$$
Substitusikan titik $(3, 4)$ untuk mencari nilai $a$:
$$4 = a(3 - 1)^2 - 8 \implies 12 = 4a \implies a = 3$$
Jabarkan bentuk fungsi:
$$f(x) = 3(x^2 - 2x + 1) - 8 = 3x^2 - 6x + 3 - 8 = 3x^2 - 6x - 5$$`
    },
    {
      id: 'k10-bab5-q8',
      tipe: 'Penalaran',
      tingkat: 'Sulit',
      pertanyaan: String.raw`Agar grafik fungsi kuadrat $f(x) = (k - 1)x^2 - 2kx + (k + 3)$ seluruhnya berada di atas sumbu-$x$ (definit positif) untuk setiap $x \in \mathbb{R}$, batas nilai konstanta $k$ yang memenuhi adalah...`,
      pilihan: [
        String.raw`$k > 1$`,
        String.raw`$1 < k < \frac{3}{2}$`,
        String.raw`$k < \frac{3}{2}$`,
        String.raw`$k > \frac{3}{2}$`,
        String.raw`$k \ge \frac{3}{2}$`
      ],
      kunciIndex: 3,
      pembahasan: String.raw`Syarat agar fungsi kuadrat definit positif ($f(x) > 0$ untuk semua $x \in \mathbb{R}$) ada dua:
1) Parabola terbuka ke atas ($a > 0$):
   $$k - 1 > 0 \implies k > 1$$
2) Tidak memotong maupun menyinggung sumbu-$x$ ($D < 0$):
   $$(-2k)^2 - 4(k - 1)(k + 3) < 0$$
   $$4k^2 - 4(k^2 + 2k - 3) < 0 \implies -8k + 12 < 0 \implies -8k < -12 \implies k > \frac{3}{2}$$

Irisan dari $k > 1$ dan $k > \frac{3}{2}$ menghasilkan syarat akhir $k > \frac{3}{2}$.`
    },
    {
      id: 'k10-bab5-q9',
      tipe: 'Kontekstual',
      tingkat: 'Sedang',
      pertanyaan: String.raw`Sebuah bola dilempar vertikal ke atas dari atap gedung sehingga ketinggiannya $h$ (dalam meter) dari permukaan tanah setelah $t$ detik dinyatakan oleh fungsi $h(t) = -5t^2 + 20t + 25$. Tinggi maksimum yang dicapai bola tersebut dari permukaan tanah adalah...`,
      pilihan: [
        String.raw`$45\text{ meter}$`,
        String.raw`$20\text{ meter}$`,
        String.raw`$25\text{ meter}$`,
        String.raw`$40\text{ meter}$`,
        String.raw`$50\text{ meter}$`
      ],
      kunciIndex: 0,
      pembahasan: String.raw`Fungsi ketinggian $h(t) = -5t^2 + 20t + 25$ memiliki $a = -5 < 0$ dan $b = 20$, sehingga mencapai tinggi maksimum pada waktu:
$$t_p = -\frac{b}{2a} = -\frac{20}{2(-5)} = 2\text{ detik}$$
Substitusikan $t = 2$ ke rumus $h(t)$:
$$h_{\max} = h(2) = -5(2)^2 + 20(2) + 25 = -20 + 40 + 25 = 45\text{ meter}$$`
    },
    {
      id: 'k10-bab5-q10',
      tipe: 'Kontekstual',
      tingkat: 'Sulit',
      pertanyaan: String.raw`Seorang peternak memiliki kawat pembatas sepanjang $60\text{ meter}$ untuk memagari kandang berbentuk persegi panjang. Salah satu sisi memanjang kandang menempel pada tembok bata lurus yang sudah ada sehingga sisi tersebut tidak memerlukan kawat. Luas maksimum kandang yang dapat dibuat peternak tersebut adalah...`,
      pilihan: [
        String.raw`$225\text{ m}^2$`,
        String.raw`$300\text{ m}^2$`,
        String.raw`$400\text{ m}^2$`,
        String.raw`$600\text{ m}^2$`,
        String.raw`$450\text{ m}^2$`
      ],
      kunciIndex: 4,
      pembahasan: String.raw`Misalkan lebar kandang (dua sisi yang tegak lurus tembok) adalah $x\text{ meter}$ dan panjang kandang (satu sisi yang sejajar tembok) adalah $y\text{ meter}$.
Total panjang kawat untuk $3$ sisi adalah:
$$2x + y = 60 \implies y = 60 - 2x$$
Fungsi luas kandang dalam variabel $x$:
$$L(x) = x \cdot y = x(60 - 2x) = -2x^2 + 60x$$
Dengan $a = -2 < 0$ dan $b = 60$, luas maksimum tercapai saat:
$$x_p = -\frac{60}{2(-2)} = 15\text{ meter}$$
yang memberikan panjang $y = 60 - 2(15) = 30\text{ meter}$.
Maka luas maksimum kandang adalah $L_{\max} = 15 \times 30 = 450\text{ m}^2$.`
    }
  ],

  rangkuman: [
    {
      judul: 'Akar Persamaan Kuadrat dan Diskriminan',
      poin: String.raw`Akar persamaan $ax^2 + bx + c = 0$ ($a \neq 0$) ditentukan dengan faktorisasi, melengkapkan kuadrat sempurna, atau rumus ABC. Tanda diskriminan $D = b^2 - 4ac$ menentukan banyaknya akar real.`,
      rumusKunci: String.raw`x_{1,2} = \frac{-b \pm \sqrt{b^2 - 4ac}}{2a}, \qquad D = b^2 - 4ac`
    },
    {
      judul: 'Jumlah dan Hasil Kali Akar (Vieta)',
      poin: String.raw`Tanpa menghitung akar satu per satu, jumlah dan hasil kali akar dapat dihitung langsung dari koefisien persamaan kuadrat serta digunakan untuk menyusun persamaan kuadrat baru.`,
      rumusKunci: String.raw`x_1 + x_2 = -\frac{b}{a}, \qquad x_1 x_2 = \frac{c}{a}, \qquad x_1^2 + x_2^2 = (x_1 + x_2)^2 - 2x_1 x_2`
    },
    {
      judul: 'Sumbu Simetri, Titik Puncak, dan Nilai Ekstrem Parabola',
      poin: String.raw`Grafik $f(x) = ax^2 + bx + c$ terbuka ke atas (memiliki nilai minimum) jika $a > 0$ dan terbuka ke bawah (memiliki nilai maksimum) jika $a < 0$, dengan puncak di $(x_p, y_p)$.`,
      rumusKunci: String.raw`x_p = -\frac{b}{2a}, \qquad y_p = f(x_p) = -\frac{D}{4a}`
    }
  ]
};

export const kelas10Part2 = [bab4, bab5];
