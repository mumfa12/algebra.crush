// Kelas 11 — INTERMEDIATE (Part 4: Bab 9 Statistika Lanjutan, Bab 10 Peluang Lanjutan)

const bab9 = {
  id: 'k11-bab9',
  grade: 11,
  gradeCategory: 'INTERMEDIATE',
  chapterNumber: 9,
  title: 'Statistika Lanjutan',
  subtitle: 'Penyajian data berkelompok, ukuran pemusatan, ukuran letak (kuartil, desil, persentil), ukuran penyebaran, dan interpretasi data',
  icon: '📉',
  color: '#10b981',
  difficulty: 'Menengah',
  estimatedMinutes: 65,
  isEnrichment: false,
  curriculumNote: 'Materi inti Statistika Data Berkelompok SMA/SMK yang selalu muncul dengan porsi besar pada soal numerasi dan penalaran data TKA.',
  relatedLevelRange: [73, 76],

  pengantar: {
    ringkasan: String.raw`Bayangkan kamu seorang analis data yang harus melaporkan hasil survei pendapatan dari $50.000$ rumah tangga atau skor ujian nasional dari ratusan ribu siswa. Menyajikan puluhan ribu angka tunggal satu per satu tentu mustahil dibaca! Di sinilah **Statistika Data Berkelompok** berperan: meringkas data berukuran besar ke dalam kelas-kelas interval yang rapi tanpa kehilangan informasi krusial mengenai pusat, letak, maupun keragaman datanya.

Di Kelas 10 kamu telah mempelajari ukuran statistik untuk data tunggal. Pada bab ini, kita meningkatkan analisis ke **data berkelompok** yang disajikan dalam tabel distribusi frekuensi, histogram, poligon, dan ogive. Kamu akan menguasai cara menghitung rata-rata (*mean*) dengan trik *coding* super cepat, median, modus, kuartil, desil, persentil, hingga simpangan rata-rata, varians, dan simpangan baku untuk mengambil keputusan berbasis data secara tajam.`,
    aplikasiNyata: [
      {
        judul: 'Pengendalian Mutu Industri (Quality Control)',
        deskripsi: String.raw`Pabrik farmasi dan makanan memantau rata-rata serta simpangan baku berat produk per kemasan agar tetap konsisten berada di dalam batas toleransi standar mutu.`
      },
      {
        judul: 'Penentuan Ambang Skor Seleksi & Persentil Nasional',
        deskripsi: String.raw`Lembaga tes nasional menggunakan persentil (misal $P_{90}$ atau $P_{95}$) pada distribusi skor peserta untuk menentukan posisi relatif seorang kandidat dibandingkan seluruh populasi peserta ujian.`
      },
      {
        judul: 'Ekonomi, Demografi, & Analisis Risiko Keuangan',
        deskripsi: String.raw`Analis investasi mengukur risiko fluktuasi harga saham menggunakan varians dan simpangan baku imbal hasil (*return*), sementara ekonom memakai median pendapatan untuk menghindari distorsi nilai ekstrem.`
      }
    ]
  },

  tujuanPembelajaran: [
    String.raw`Membaca dan menyusun penyajian data berkelompok dalam bentuk tabel distribusi frekuensi, histogram, poligon frekuensi, serta ogive positif dan negatif.`,
    String.raw`Menghitung ukuran pemusatan data berkelompok (mean, median, dan modus) secara akurat termasuk menggunakan metode rataan sementara dan pengkodean (*coding*).`,
    String.raw`Menentukan ukuran letak data berkelompok yang meliputi kuartil ($Q_1, Q_2, Q_3$), desil ($D_i$), dan persentil ($P_i$).`,
    String.raw`Menghitung ukuran penyebaran data berkelompok yang mencakup simpangan kuartil, simpangan rata-rata, varians (ragam), dan simpangan baku.`,
    String.raw`Menginterpretasikan karakteristik, tingkat konsistensi, serta pengaruh transformasi linear terhadap ukuran pemusatan dan penyebaran dua atau lebih kelompok data.`
  ],

  subbab: [
    {
      id: 'k11-bab9-s1',
      judul: '1. Penyajian Data Berkelompok (Tabel, Histogram, Poligon, dan Ogive)',
      materi: String.raw`Ketika ukuran data $n$ cukup besar, data dikelompokkan ke dalam beberapa **kelas interval** (banyaknya kelas dapat diperkirakan dengan Aturan Sturges: $k \approx 1 + 3{,}3 \log n$). Pada sebuah kelas interval bulat, misalnya **$51 - 55$** (untuk ketelitian satuan bulat):
- **Batas Bawah ($\text{BB}$)** $= 51$ dan **Batas Atas ($\text{BA}$)** $= 55$.
- **Tepi Bawah ($L$ atau $\text{TB}$)** $= \text{BB} - 0{,}5 = 50{,}5$ dan **Tepi Atas ($\text{TA}$)** $= \text{BA} + 0{,}5 = 55{,}5$.
- **Panjang Kelas ($p$)** $= \text{TA} - \text{TB} = 55{,}5 - 50{,}5 = 5$ (atau $\text{BA} - \text{BB} + 1 = 55 - 51 + 1 = 5$, **bukan** $55 - 51 = 4$!).
- **Titik Tengah Kelas ($x_i$)** $= \frac{\text{BB} + \text{BA}}{2} = \frac{51 + 55}{2} = 53$.

Bentuk visualisasi grafik data berkelompok:
1. **Histogram**: Diagram batang yang batang-batangnya **saling berimpit tanpa celah**, dengan sumbu mendatar menyatakan tepi-tepi kelas (atau titik tengah kelas) dan sumbu tegak menyatakan frekuensi $f_i$.
2. **Poligon Frekuensi**: Grafik garis patah yang menghubungkan titik-titik tengah puncak setiap batang histogram.
3. **Ogive**: Grafik kurva mulus dari **frekuensi kumulatif**. **Ogive positif** (naik) menggunakan frekuensi kumulatif "kurang dari sama dengan" ($f_{k \le}$) yang dipasangkan dengan tepi atas kelas, sedangkan **ogive negatif** (turun) menggunakan frekuensi kumulatif "lebih dari sama dengan" ($f_{k \ge}$) yang dipasangkan dengan tepi bawah kelas.`,
      rumus: [
        {
          nama: 'Tepi Kelas, Panjang Kelas, dan Titik Tengah',
          formula: String.raw`L = \text{BB} - 0{,}5, \qquad \text{TA} = \text{BA} + 0{,}5, \qquad p = \text{TA} - L, \qquad x_i = \frac{\text{BB} + \text{BA}}{2}`,
          keterangan: String.raw`Berlaku untuk data yang dicatat dalam bilangan bulat. Jika data dicatat hingga satu angka desimal (misal $5{,}1 - 5{,}5$), koreksi tepi kelasnya adalah $\pm 0{,}05$.`
        }
      ],
      catatanPenting: String.raw`Kesalahan fatal yang paling sering menjebak siswa di TKA: menghitung panjang kelas $51 - 55$ dengan $55 - 51 = 4$, padahal anggota bulatnya ada lima ($51, 52, 53, 54, 55$), sehingga $p = 5$! Cara paling aman menentukan $p$ adalah mengurangi **batas bawah kelas kedua dengan batas bawah kelas pertama**.`
    },
    {
      id: 'k11-bab9-s2',
      judul: '2. Mean (Rata-Rata Hitung) Data Berkelompok',
      materi: String.raw`Karena nilai asli tiap individu di dalam suatu kelas interval tidak lagi diketahui, setiap data pada kelas ke-$i$ diwakili oleh **titik tengah kelasnya ($x_i$)**. Terdapat tiga metode yang menghasilkan nilai rata-rata ($\bar{x}$) **persis sama**:
1. **Metode Langsung (Titik Tengah)**: Kalikan setiap frekuensi $f_i$ dengan titik tengah $x_i$, jumlahkan seluruhnya, lalu bagi dengan total frekuensi $n = \sum f_i$.
2. **Metode Rataan Sementara ($\bar{x}_s$)**: Pilih satu titik tengah (biasanya pada kelas dengan frekuensi terbesar atau kelas paling tengah) sebagai rataan sementara $\bar{x}_s$, lalu hitung simpangan $d_i = x_i - \bar{x}_s$.
3. **Metode Pengkodean (*Coding*)**: Cara tercepat tanpa kalkulator di ujian TKA! Beri kode bilangan bulat $c_i = 0$ pada kelas $\bar{x}_s$, lalu kode $-1, -2, \dots$ ke kelas-kelas yang lebih kecil dan $+1, +2, \dots$ ke kelas-kelas yang lebih besar.`,
      rumus: [
        {
          nama: 'Rumus Mean Data Berkelompok (Langsung & Metode Coding)',
          formula: String.raw`\bar{x} = \frac{\sum_{i=1}^{k} f_i x_i}{\sum_{i=1}^{k} f_i} \qquad \text{atau} \qquad \bar{x} = \bar{x}_s + \left(\frac{\sum_{i=1}^{k} f_i c_i}{\sum_{i=1}^{k} f_i}\right) \cdot p`,
          keterangan: String.raw`$\bar{x}_s$ adalah titik tengah kelas yang diberi kode $c_i = 0$, $p$ adalah panjang kelas yang seragam, dan $c_i = \frac{x_i - \bar{x}_s}{p}$.`
        }
      ],
      catatanPenting: String.raw`Metode *coding* hanya boleh dipakai apabila **seluruh kelas memiliki panjang kelas $p$ yang sama**. Jika ada kelas yang lebar intervalnya berbeda, gunakan metode titik tengah langsung.`
    },
    {
      id: 'k11-bab9-s3',
      judul: '3. Median dan Modus Data Berkelompok',
      materi: String.raw`**Median ($Me$)** adalah nilai tengah yang membagi kumpulan data terurut tepat menjadi dua bagian sama banyak ($50\%$ di kiri dan $50\%$ di kanan). Untuk mencarinya pada data berkelompok: tentukan terlebih dahulu nomor urut tengah $\frac{1}{2}n$, lalu cari kelas pertama yang frekuensi kumulatifnya ($f_k$) mencapai atau melebihi $\frac{1}{2}n$. Kelas tersebut adalah **kelas median**.

**Modus ($Mo$)** adalah nilai yang paling sering muncul. Pada data berkelompok, **kelas modus** adalah kelas interval yang memiliki **frekuensi tertinggi**. Letak modus di dalam kelas tersebut ditentukan secara proporsional oleh selisih frekuensi kelas modus terhadap kelas tepat sebelumnya ($d_1$) dan kelas tepat sesudahnya ($d_2$).`,
      rumus: [
        {
          nama: 'Median Data Berkelompok',
          formula: String.raw`Me = L_{Me} + \left(\frac{\frac{1}{2}n - f_k}{f_{Me}}\right) \cdot p`,
          keterangan: String.raw`$L_{Me}$ = tepi bawah kelas median, $n$ = total frekuensi, $f_k$ = frekuensi kumulatif **sebelum** kelas median, $f_{Me}$ = frekuensi kelas median, $p$ = panjang kelas.`
        },
        {
          nama: 'Modus Data Berkelompok',
          formula: String.raw`Mo = L_{Mo} + \left(\frac{d_1}{d_1 + d_2}\right) \cdot p`,
          keterangan: String.raw`$L_{Mo}$ = tepi bawah kelas modus, $d_1 = f_{Mo} - f_{\text{sebelum}}$, dan $d_2 = f_{Mo} - f_{\text{sesudah}}$.`
        }
      ],
      catatanPenting: String.raw`Bedakan $f_k$ dan $f_{Me}$ pada rumus median! $f_k$ adalah jumlah seluruh frekuensi **di atas/sebelum** kelas median, sedangkan pembagi $f_{Me}$ adalah frekuensi milik kelas median itu sendiri. Jika soal disajikan dalam bentuk **histogram** yang menampilkan tepi kelas di sumbu-$X$, angka di batas kiri batang sudah merupakan tepi bawah $L$ (jangan dikurangi $0{,}5$ lagi!).`
    },
    {
      id: 'k11-bab9-s4',
      judul: '4. Ukuran Letak: Kuartil, Desil, dan Persentil',
      materi: String.raw`Rumus median sejatinya adalah bentuk khusus dari keluarga **ukuran letak** (interpolasi linear di dalam kelas interval):
- **Kuartil ($Q_1, Q_2, Q_3$)**: Membagi data terurut menjadi **4 bagian** sama banyak. $Q_1$ (kuartil bawah, posisi $\frac{1}{4}n$), $Q_2$ (kuartil tengah = median, posisi $\frac{2}{4}n$), dan $Q_3$ (kuartil atas, posisi $\frac{3}{4}n$). Dari kuartil diperoleh **Jangkauan Antarkuartil (Hamparan)** $H = Q_3 - Q_1$ dan **Simpangan Kuartil** $Q_d = \frac{1}{2}(Q_3 - Q_1)$.
- **Desil ($D_1, D_2, \dots, D_9$)**: Membagi data terurut menjadi **10 bagian** sama banyak (posisi $\frac{i}{10}n$).
- **Persentil ($P_1, P_2, \dots, P_{99}$)**: Membagi data terurut menjadi **100 bagian** sama banyak (posisi $\frac{i}{100}n$). Sebagai contoh, jika batas lulus ada pada $20\%$ peserta terbaik, maka skor batas lulus tersebut adalah persentil ke-$80$ ($P_{80}$), karena $80\%$ peserta berada di bawahnya!`,
      rumus: [
        {
          nama: 'Kuartil (Qi), Desil (Di), dan Persentil (Pi) Data Berkelompok',
          formula: String.raw`Q_i = L_i + \left(\frac{\frac{i}{4}n - f_k}{f_{Q_i}}\right)p, \qquad D_i = L_i + \left(\frac{\frac{i}{10}n - f_k}{f_{D_i}}\right)p, \qquad P_i = L_i + \left(\frac{\frac{i}{100}n - f_k}{f_{P_i}}\right)p`,
          keterangan: String.raw`Ketiga rumus memiliki struktur identik: Tepi bawah kelas letak $+$ $\frac{\text{Posisi Letak} - \text{Frek. Kumulatif Sebelum}}{\text{Frekuensi Kelas Letak}} \times p$.`
        },
        {
          nama: 'Hamparan (H) dan Simpangan Kuartil (Qd)',
          formula: String.raw`H = Q_3 - Q_1, \qquad Q_d = \frac{1}{2}(Q_3 - Q_1)`,
          keterangan: String.raw`Mengukur penyebaran $50\%$ data bagian tengah sehingga tahan (kebal) terhadap pencilan (*outlier*).`
        }
      ],
      catatanPenting: String.raw`Hubungan ekuivalensi ukuran letak: $Me = Q_2 = D_5 = P_{50}$, $Q_1 = P_{25}$, $Q_3 = P_{75}$, dan setiap desil $D_k = P_{10k}$.`
    },
    {
      id: 'k11-bab9-s5',
      judul: '5. Ukuran Penyebaran: Simpangan Rata-Rata, Varians, dan Simpangan Baku',
      materi: String.raw`Dua kelompok kelas bisa saja memiliki rata-rata nilai yang sama-sama $75$, tetapi Kelas A nilainya berkumpul di $73 - 77$, sedangkan Kelas B menyebar ekstrem dari $30$ sampai $100$. Untuk mengukur **seberapa jauh data menyebar dari rata-ratanya**, digunakan tiga ukuran penyebaran utama berbasis rata-rata:
1. **Simpangan Rata-Rata ($SR$)**: Rata-rata dari jarak mutlak setiap titik tengah kelas terhadap mean $|x_i - \bar{x}|$ dikalikan frekuensinya.
2. **Varians / Ragam ($S^2$)**: Rata-rata dari kuadrat selisih setiap titik tengah kelas terhadap mean $(x_i - \bar{x})^2$. Pengkuadratan menghilangkan tanda negatif tanpa nilai mutlak, tetapi membuat satuannya menjadi kuadrat satuan data.
3. **Simpangan Baku / Standar Deviasi ($S$)**: Akar kuadrat positif dari varians ($S = \sqrt{S^2}$), sehingga satuannya kembali sama dengan satuan data asli.`,
      rumus: [
        {
          nama: 'Simpangan Rata-Rata (SR) Data Berkelompok',
          formula: String.raw`SR = \frac{1}{n}\sum_{i=1}^{k} f_i |x_i - \bar{x}|`,
          keterangan: String.raw`$n = \sum f_i$ adalah jumlah seluruh data dan $x_i$ adalah titik tengah kelas ke-$i$.`
        },
        {
          nama: 'Varians (S^2) dan Simpangan Baku (S) Data Berkelompok',
          formula: String.raw`S^2 = \frac{1}{n}\sum_{i=1}^{k} f_i (x_i - \bar{x})^2, \qquad S = \sqrt{S^2} = \sqrt{\frac{1}{n}\sum_{i=1}^{k} f_i (x_i - \bar{x})^2}`,
          keterangan: String.raw`Dalam kurikulum standar SMA/TKA untuk deskripsi kumpulan data utuh, pembagi yang digunakan adalah $n$ (pada statistika inferensial untuk penduga sampel tak-bias, digunakan pembagi $n - 1$).`
        }
      ],
      catatanPenting: String.raw`Nilai $SR$, $S^2$, dan $S$ tidak pernah negatif ($\ge 0$). Ketiganya bernilai $0$ jika dan hanya jika seluruh data bernilai seragam (identik sama).`
    },
    {
      id: 'k11-bab9-s6',
      judul: '6. Interpretasi Data dan Efek Perubahan Skala Data',
      materi: String.raw`Pada soal penalaran TKA, kamu sering diminta menarik kesimpulan tanpa sekadar menghitung angka:
- **Konsistensi & Homogenitas**: Kelompok data dengan **simpangan baku $S$ lebih kecil** berarti datanya lebih **homogen, merata, stabil, dan konsisten**. Jika rata-rata kedua kelompok sangat berbeda jauh (misal membandingkan variasi berat gajah vs berat kelinci), gunakan **Koefisien Variasi** $KV = \frac{S}{\bar{x}} \times 100\%$; nilai $KV$ yang lebih kecil menunjukkan data lebih konsisten secara relatif.
- **Kemencengan Distribusi (*Skewness*)**: Distribusi simetris memiliki $\text{Mean} = \text{Median} = \text{Modus}$. Jika menceng ke kanan (ekor panjang di nilai tinggi, misal data gaji), maka $\text{Modus} < \text{Median} < \text{Mean}$ sehingga **Median** lebih representatif daripada Mean.
- **Efek Transformasi Linear Data**: Jika setiap data $x$ diubah menjadi $y = ax + b$ (dikali $a$, lalu ditambah/dikurangi $b$):
  1. Semua **ukuran pemusatan & letak** (Mean, Median, Modus, $Q_i, D_i, P_i$) ikut **dikali $a$ DAN ditambah $b$**: $\bar{y} = a\bar{x} + b$.
  2. Semua **ukuran penyebaran berdimensi satu** (Jangkauan, $H$, $Q_d$, $SR$, Simpangan Baku $S$) **HANYA dikali $|a|$** (penambahan/pengurangan konstanta $b$ hanya menggeser seluruh data secara serentak tanpa mengubah jarak sebarannya!): $S_y = |a| \cdot S_x$.
  3. **Varians ($S^2$)** berubah menjadi **dikali $a^2$**: $S_y^2 = a^2 \cdot S_x^2$.`,
      rumus: [
        {
          nama: 'Aturan Perubahan Ukuran Statistik Akibat Transformasi y = ax + b',
          formula: String.raw`\bar{y} = a\bar{x} + b, \qquad S_y = |a|\,S_x, \qquad S_y^2 = a^2\,S_x^2`,
          keterangan: String.raw`Penambahan konstanta $+b$ menggeser pusat data, tetapi sama sekali tidak mengubah simpangan baku maupun varians.`
        }
      ],
      catatanPenting: String.raw`Trik emas menyelesaikan soal "semua nilai siswa dinaikkan 10 poin": rata-rata naik 10, median naik 10, modus naik 10, tetapi **jangkauan, simpangan rata-rata, simpangan baku, dan varians TETAP (tidak berubah sama sekali)**!`
    }
  ],

  contohSoal: [
    {
      id: 'k11-bab9-cs1',
      tingkat: 'Mudah',
      judul: 'Menghitung Mean (Metode Coding) dan Modus Data Berkelompok',
      soal: String.raw`Tabel distribusi frekuensi berikut mencatat hasil pengukuran tinggi tanaman (dalam cm) dari $40$ sampel:
- Kelas $51 - 55$: frekuensi $1$
- Kelas $56 - 60$: frekuensi $11$
- Kelas $61 - 65$: frekuensi $15$
- Kelas $66 - 70$: frekuensi $9$
- Kelas $71 - 75$: frekuensi $4$

Tentukan nilai rata-rata (*mean*) menggunakan metode *coding* dan nilai modus dari data tersebut!`,
      langkahPembahasan: [
        String.raw`Tentukan panjang kelas $p = 56 - 51 = 5$ dan total data $n = 1 + 11 + 15 + 9 + 4 = 40$. Pilih kelas ketiga ($61 - 65$) sebagai kelas rataan sementara: $\bar{x}_s = \frac{61 + 65}{2} = 63$ dengan kode $c_3 = 0$.`,
        String.raw`Beri kode berurutan $c_1 = -2, c_2 = -1, c_3 = 0, c_4 = 1, c_5 = 2$, lalu hitung $\sum f_i c_i$:
$$\sum f_i c_i = 1(-2) + 11(-1) + 15(0) + 9(1) + 4(2) = -2 - 11 + 0 + 9 + 8 = 4$$
Substitusikan ke rumus mean *coding*:
$$\bar{x} = \bar{x}_s + \left(\frac{\sum f_i c_i}{n}\right)p = 63 + \left(\frac{4}{40}\right)\cdot 5 = 63 + 0{,}5 = 63{,}5\text{ cm}$$`,
        String.raw`Untuk mencari modus, kelas dengan frekuensi tertinggi adalah $61 - 65$ ($f_{Mo} = 15$), sehingga tepi bawahnya $L_{Mo} = 61 - 0{,}5 = 60{,}5$, $d_1 = 15 - 11 = 4$, dan $d_2 = 15 - 9 = 6$:
$$Mo = L_{Mo} + \left(\frac{d_1}{d_1 + d_2}\right)p = 60{,}5 + \left(\frac{4}{4 + 6}\right)\cdot 5 = 60{,}5 + 2 = 62{,}5\text{ cm}$$`
      ],
      jawabanAkhir: String.raw`Mean $\bar{x} = 63{,}5\text{ cm}$ dan Modus $Mo = 62{,}5\text{ cm}$`
    },
    {
      id: 'k11-bab9-cs2',
      tingkat: 'Sedang',
      judul: 'Menentukan Kuartil Bawah, Median, Kuartil Atas, dan Simpangan Kuartil',
      soal: String.raw`Waktu tempuh perjalanan (dalam menit) dari $60$ pekerja komuter disajikan sebagai berikut:
- $10 - 19$: frekuensi $6$
- $20 - 29$: frekuensi $10$
- $30 - 39$: frekuensi $20$
- $40 - 49$: frekuensi $15$
- $50 - 59$: frekuensi $9$

Tentukan nilai Kuartil Bawah ($Q_1$), Median ($Q_2$), Kuartil Atas ($Q_3$), dan Simpangan Kuartil ($Q_d$)!`,
      langkahPembahasan: [
        String.raw`Susun frekuensi kumulatif ($f_k$) tiap kelas: $6,\; 16,\; 36,\; 51,\; 60$ dengan total $n = 60$ dan panjang kelas $p = 20 - 10 = 10$.`,
        String.raw`Letak $Q_1$ pada data ke-$\frac{1}{4}(60) = 15$, jatuh di kelas $20 - 29$ ($L_1 = 19{,}5$, $f_k = 6$, $f_{Q_1} = 10$):
$$Q_1 = 19{,}5 + \left(\frac{15 - 6}{10}\right)\cdot 10 = 19{,}5 + 9 = 28{,}5\text{ menit}$$`,
        String.raw`Letak Median ($Q_2$) pada data ke-$\frac{2}{4}(60) = 30$, jatuh di kelas $30 - 39$ ($L_2 = 29{,}5$, $f_k = 16$, $f_{Q_2} = 20$):
$$Q_2 = 29{,}5 + \left(\frac{30 - 16}{20}\right)\cdot 10 = 29{,}5 + 7 = 36{,}5\text{ menit}$$`,
        String.raw`Letak $Q_3$ pada data ke-$\frac{3}{4}(60) = 45$, jatuh di kelas $40 - 49$ ($L_3 = 39{,}5$, $f_k = 36$, $f_{Q_3} = 15$):
$$Q_3 = 39{,}5 + \left(\frac{45 - 36}{15}\right)\cdot 10 = 39{,}5 + 6 = 45{,}5\text{ menit}$$
Maka Simpangan Kuartil $Q_d = \frac{1}{2}(Q_3 - Q_1) = \frac{1}{2}(45{,}5 - 28{,}5) = \frac{1}{2}(17) = 8{,}5\text{ menit}$.`
      ],
      jawabanAkhir: String.raw`$Q_1 = 28{,}5$, $Q_2 = 36{,}5$, $Q_3 = 45{,}5$, dan $Q_d = 8{,}5$ (dalam menit)`
    },
    {
      id: 'k11-bab9-cs3',
      tingkat: 'Sulit',
      judul: 'Simpangan Rata-Rata, Varians, dan Simpangan Baku Data Berkelompok',
      soal: String.raw`Diketahui distribusi hasil pengukuran dari $20$ sampel sebagai berikut:
- $8 - 12$: frekuensi $1$
- $13 - 17$: frekuensi $5$
- $18 - 22$: frekuensi $9$
- $23 - 27$: frekuensi $3$
- $28 - 32$: frekuensi $2$

Hitunglah Simpangan Rata-Rata ($SR$), Varians ($S^2$), dan Simpangan Baku ($S$) dari data berkelompok tersebut!`,
      langkahPembahasan: [
        String.raw`Tentukan titik tengah masing-masing kelas: $x_1 = 10$, $x_2 = 15$, $x_3 = 20$, $x_4 = 25$, dan $x_5 = 30$, lalu hitung mean ($\bar{x}$) untuk $n = 20$:
$$\bar{x} = \frac{1(10) + 5(15) + 9(20) + 3(25) + 2(30)}{20} = \frac{10 + 75 + 180 + 75 + 60}{20} = \frac{400}{20} = 20$$`,
        String.raw`Hitung jarak mutlak $|x_i - 20|$ untuk kelima kelas (yaitu $10, 5, 0, 5, 10$), lalu hitung Simpangan Rata-Rata ($SR$):
$$\sum f_i |x_i - \bar{x}| = 1(10) + 5(5) + 9(0) + 3(5) + 2(10) = 10 + 25 + 0 + 15 + 20 = 70$$
$$SR = \frac{70}{20} = 3{,}5$$`,
        String.raw`Hitung kuadrat simpangan $(x_i - 20)^2$ untuk kelima kelas (yaitu $100, 25, 0, 25, 100$), lalu tentukan Varians ($S^2$) dan Simpangan Baku ($S$):
$$\sum f_i (x_i - \bar{x})^2 = 1(100) + 5(25) + 9(0) + 3(25) + 2(100) = 100 + 125 + 0 + 75 + 200 = 500$$
$$S^2 = \frac{500}{20} = 25 \qquad \Longrightarrow \qquad S = \sqrt{25} = 5$$`
      ],
      jawabanAkhir: String.raw`$SR = 3{,}5$, Varians $S^2 = 25$, dan Simpangan Baku $S = 5$`
    }
  ],

  latihanSoal: [
    {
      id: 'k11-bab9-q1',
      tipe: 'Konseptual',
      tingkat: 'Mudah',
      pertanyaan: String.raw`Suatu tabel distribusi frekuensi data bilangan bulat memiliki urutan kelas interval $40 - 46$, $47 - 53$, $54 - 60$, dan seterusnya. Nilai **tepi bawah kelas ketiga** dan **panjang kelas ($p$)** distribusi tersebut berturut-turut adalah...`,
      pilihan: [
        String.raw`$54{,}0\text{ dan }6$`,
        String.raw`$53{,}5\text{ dan }6$`,
        String.raw`$53{,}5\text{ dan }7$`,
        String.raw`$54{,}5\text{ dan }7$`,
        String.raw`$46{,}5\text{ dan }7$`
      ],
      kunciIndex: 2,
      pembahasan: String.raw`Kelas ketiga adalah $54 - 60$, sehingga tepi bawahnya adalah $L = 54 - 0{,}5 = 53{,}5$ dan tepi atasnya $\text{TA} = 60 + 0{,}5 = 60{,}5$. Panjang kelasnya adalah $p = 60{,}5 - 53{,}5 = 7$ (atau selisih batas bawah antarkelas: $47 - 40 = 7$).`
    },
    {
      id: 'k11-bab9-q2',
      tipe: 'Prosedural',
      tingkat: 'Mudah',
      pertanyaan: String.raw`Diketahui tabel distribusi frekuensi dari $25$ data: kelas $11 - 15$ ($f = 4$), kelas $16 - 20$ ($f = 8$), kelas $21 - 25$ ($f = 10$), dan kelas $26 - 30$ ($f = 3$). Rata-rata (*mean*) data tersebut adalah...`,
      pilihan: [
        String.raw`$19{,}8$`,
        String.raw`$20{,}4$`,
        String.raw`$20{,}8$`,
        String.raw`$21{,}2$`,
        String.raw`$21{,}5$`
      ],
      kunciIndex: 1,
      pembahasan: String.raw`Titik tengah keempat kelas berturut-turut adalah $13, 18, 23, 28$.
$$\bar{x} = \frac{4(13) + 8(18) + 10(23) + 3(28)}{4 + 8 + 10 + 3} = \frac{52 + 144 + 230 + 84}{25} = \frac{510}{25} = 20{,}4$$`
    },
    {
      id: 'k11-bab9-q3',
      tipe: 'Prosedural',
      tingkat: 'Sedang',
      pertanyaan: String.raw`Perhatikan distribusi frekuensi $50$ data berikut: $40 - 44$ ($f = 5$), $45 - 49$ ($f = 11$), $50 - 54$ ($f = 18$), $55 - 59$ ($f = 10$), dan $60 - 64$ ($f = 6$). Nilai median dari data tersebut adalah...`,
      pilihan: [
        String.raw`$51{,}0$`,
        String.raw`$51{,}5$`,
        String.raw`$51{,}8$`,
        String.raw`$52{,}0$`,
        String.raw`$52{,}5$`
      ],
      kunciIndex: 3,
      pembahasan: String.raw`Letak median berada pada data ke-$\frac{1}{2}(50) = 25$. Frekuensi kumulatif sebelum kelas ketiga adalah $5 + 11 = 16$, dan pada akhir kelas ketiga mencapai $16 + 18 = 34$, sehingga kelas median adalah $50 - 54$ ($L_{Me} = 49{,}5$, $f_k = 16$, $f_{Me} = 18$, $p = 5$).
$$Me = 49{,}5 + \left(\frac{25 - 16}{18}\right)\cdot 5 = 49{,}5 + \frac{9}{18}\cdot 5 = 49{,}5 + 2{,}5 = 52{,}0$$`
    },
    {
      id: 'k11-bab9-q4',
      tipe: 'Prosedural',
      tingkat: 'Sedang',
      pertanyaan: String.raw`Diketahui distribusi data berkelompok: $21 - 26$ ($f = 3$), $27 - 32$ ($f = 9$), $33 - 38$ ($f = 15$), $39 - 44$ ($f = 12$), dan $45 - 50$ ($f = 5$). Nilai modus dari distribusi tersebut adalah...`,
      pilihan: [
        String.raw`$36{,}5$`,
        String.raw`$35{,}5$`,
        String.raw`$36{,}0$`,
        String.raw`$37{,}0$`,
        String.raw`$34{,}5$`
      ],
      kunciIndex: 0,
      pembahasan: String.raw`Frekuensi terbesar adalah $15$ pada kelas $33 - 38$, sehingga $L_{Mo} = 32{,}5$ dan panjang kelas $p = 27 - 21 = 6$.
Selisih dengan kelas sebelumnya $d_1 = 15 - 9 = 6$, dan selisih dengan kelas sesudahnya $d_2 = 15 - 12 = 3$.
$$Mo = 32{,}5 + \left(\frac{6}{6 + 3}\right)\cdot 6 = 32{,}5 + \frac{36}{9} = 32{,}5 + 4 = 36{,}5$$`
    },
    {
      id: 'k11-bab9-q5',
      tipe: 'Prosedural',
      tingkat: 'Sedang',
      pertanyaan: String.raw`Distribusi skor uji kompetensi dari $80$ peserta tercatat sebagai berikut: $51 - 60$ ($f = 8$), $61 - 70$ ($f = 16$), $71 - 80$ ($f = 28$), $81 - 90$ ($f = 20$), dan $91 - 100$ ($f = 8$). Nilai Desil ke-8 ($D_8$) dari data tersebut adalah...`,
      pilihan: [
        String.raw`$84{,}5$`,
        String.raw`$85{,}0$`,
        String.raw`$85{,}5$`,
        String.raw`$86{,}0$`,
        String.raw`$86{,}5$`
      ],
      kunciIndex: 4,
      pembahasan: String.raw`Letak $D_8$ berada pada data ke-$\frac{8}{10}(80) = 64$.
Frekuensi kumulatif berturut-turut: $8,\; 24,\; 52,\; 72,\; 80$. Data ke-$64$ berada pada kelas keempat ($81 - 90$) dengan $L = 80{,}5$, $f_k = 52$, $f_{D_8} = 20$, dan $p = 10$:
$$D_8 = 80{,}5 + \left(\frac{64 - 52}{20}\right)\cdot 10 = 80{,}5 + 6 = 86{,}5$$`
    },
    {
      id: 'k11-bab9-q6',
      tipe: 'Kontekstual',
      tingkat: 'Sedang',
      pertanyaan: String.raw`Panitia seleksi beasiswa nasional menetapkan bahwa hanya **15% peserta dengan skor tertinggi** yang dinyatakan lolos ke tahap wawancara. Berdasarkan distribusi skor $80$ peserta: $51 - 60$ ($f = 8$), $61 - 70$ ($f = 16$), $71 - 80$ ($f = 28$), $81 - 90$ ($f = 20$), dan $91 - 100$ ($f = 8$), batas skor minimum agar peserta lolos ke tahap wawancara adalah...`,
      pilihan: [
        String.raw`$86{,}5$`,
        String.raw`$87{,}5$`,
        String.raw`$88{,}5$`,
        String.raw`$89{,}0$`,
        String.raw`$90{,}5$`
      ],
      kunciIndex: 2,
      pembahasan: String.raw`Sebanyak $15\%$ peserta teratas berarti $85\%$ peserta lainnya berada di bawah batas kelulusan, sehingga batas skor minimumnya adalah Persentil ke-85 ($P_{85}$).
Letak $P_{85}$: $\frac{85}{100}(80) = 68$, berada di kelas $81 - 90$ ($L = 80{,}5$, $f_k = 52$, $f = 20$, $p = 10$):
$$P_{85} = 80{,}5 + \left(\frac{68 - 52}{20}\right)\cdot 10 = 80{,}5 + 8 = 88{,}5$$`
    },
    {
      id: 'k11-bab9-q7',
      tipe: 'Prosedural',
      tingkat: 'Sedang',
      pertanyaan: String.raw`Simpangan rata-rata ($SR$) dari tabel distribusi frekuensi: kelas $4 - 6$ ($f = 3$), kelas $7 - 9$ ($f = 4$), dan kelas $10 - 12$ ($f = 3$) adalah...`,
      pilihan: [
        String.raw`$1{,}5$`,
        String.raw`$1{,}8$`,
        String.raw`$2{,}0$`,
        String.raw`$2{,}4$`,
        String.raw`$3{,}0$`
      ],
      kunciIndex: 1,
      pembahasan: String.raw`Titik tengah ketiga kelas adalah $5, 8, 11$ dengan total frekuensi $n = 10$.
Rata-rata $\bar{x} = \frac{3(5) + 4(8) + 3(11)}{10} = \frac{15 + 32 + 33}{10} = 8$.
$$\sum f_i |x_i - 8| = 3|5 - 8| + 4|8 - 8| + 3|11 - 8| = 9 + 0 + 9 = 18$$
Maka simpangan rata-rata $SR = \frac{18}{10} = 1{,}8$.`
    },
    {
      id: 'k11-bab9-q8',
      tipe: 'Prosedural',
      tingkat: 'Sulit',
      pertanyaan: String.raw`Nilai varians (ragam $S^2$) dari distribusi frekuensi berkelompok: $10 - 14$ ($f = 2$), $15 - 19$ ($f = 5$), $20 - 24$ ($f = 2$), dan $25 - 29$ ($f = 1$) adalah...`,
      pilihan: [
        String.raw`$\sqrt{19}$`,
        String.raw`$15$`,
        String.raw`$17{,}5$`,
        String.raw`$19$`,
        String.raw`$21$`
      ],
      kunciIndex: 3,
      pembahasan: String.raw`Titik tengah keempat kelas adalah $12, 17, 22, 27$ dengan $n = 2 + 5 + 2 + 1 = 10$.
$$\bar{x} = \frac{2(12) + 5(17) + 2(22) + 1(27)}{10} = \frac{24 + 85 + 44 + 27}{10} = \frac{180}{10} = 18$$
$$\sum f_i (x_i - 18)^2 = 2(-6)^2 + 5(-1)^2 + 2(4)^2 + 1(9)^2 = 72 + 5 + 32 + 81 = 190$$
Maka varians $S^2 = \frac{190}{10} = 19$.`
    },
    {
      id: 'k11-bab9-q9',
      tipe: 'Kontekstual',
      tingkat: 'Sedang',
      pertanyaan: String.raw`Lima mesin pengemas kopi otomatis disetel untuk mengisi bubuk kopi dengan target berat bersih $250\text{ gram}$. Hasil pengujian sampel dari kelima mesin menunjukkan:
- Mesin A: $\bar{x} = 250\text{ g}$, simpangan baku $S = 4{,}2\text{ g}$
- Mesin B: $\bar{x} = 248\text{ g}$, simpangan baku $S = 1{,}5\text{ g}$
- Mesin C: $\bar{x} = 250\text{ g}$, simpangan baku $S = 0{,}8\text{ g}$
- Mesin D: $\bar{x} = 252\text{ g}$, simpangan baku $S = 3{,}1\text{ g}$
- Mesin E: $\bar{x} = 250\text{ g}$, simpangan baku $S = 2{,}5\text{ g}$

Kesimpulan manakah yang paling tepat bagi manajer pengendalian mutu?`,
      pilihan: [
        String.raw`Mesin A paling unggul karena memiliki simpangan baku terbesar sehingga kapasitasnya paling fleksibel`,
        String.raw`Mesin B paling akurat karena simpangan bakunya rendah meskipun rata-ratanya di bawah target`,
        String.raw`Mesin C paling akurat sekaligus paling konsisten karena rata-ratanya tepat di target $250\text{ g}$ dengan simpangan baku terkecil`,
        String.raw`Mesin A, C, dan E memiliki tingkat keseragaman kemasan yang persis sama karena rata-ratanya sama-sama $250\text{ g}$`,
        String.raw`Mesin D paling menguntungkan perusahaan karena rata-rata isinya melebihi target standar`
      ],
      kunciIndex: 2,
      pembahasan: String.raw`Akurasi terhadap target dilihat dari rata-rata ($\bar{x} = 250\text{ g}$), sedangkan konsistensi/keseragaman dilihat dari simpangan baku ($S$) terkecil. Mesin C memenuhi keduanya secara optimal ($\bar{x} = 250\text{ g}$ dan $S = 0{,}8\text{ g}$ paling kecil).`
    },
    {
      id: 'k11-bab9-q10',
      tipe: 'Penalaran',
      tingkat: 'Sulit',
      pertanyaan: String.raw`Data nilai ujian matematika suatu kelas memiliki rata-rata awal $65$ dan simpangan baku $8$. Untuk menyesuaikan standar kelulusan, guru mentransformasikan nilai setiap siswa menggunakan rumus $y = 1{,}25x - 5$ (setiap nilai dikali $1{,}25$ lalu dikurangi $5$). Nilai **rata-rata baru** dan **varians ($S^2$) baru** setelah penyesuaian tersebut berturut-turut adalah...`,
      pilihan: [
        String.raw`$76{,}25\text{ dan }100$`,
        String.raw`$76{,}25\text{ dan }10$`,
        String.raw`$81{,}25\text{ dan }95$`,
        String.raw`$76{,}25\text{ dan }75$`,
        String.raw`$76{,}25\text{ dan }95$`
      ],
      kunciIndex: 0,
      pembahasan: String.raw`Pada transformasi linear $y = ax + b$ dengan $a = 1{,}25$ dan $b = -5$:
- Rata-rata baru mengikuti kedua operasi: $\bar{y} = 1{,}25(65) - 5 = 81{,}25 - 5 = 76{,}25$.
- Simpangan baku hanya dipengaruhi perkalian $|a|$ (tidak terpengaruh pengurangan $5$): $S_y = |1{,}25| \times 8 = 10$.
- Varians baru adalah kuadrat simpangan baku baru: $S_y^2 = 10^2 = 100$.`
    }
  ],

  rangkuman: [
    {
      judul: 'Mean Data Berkelompok & Metode Coding',
      poin: String.raw`Titik tengah kelas mewakili nilai tiap kelas; metode coding mempercepat hitungan saat panjang kelas $p$ seragam.`,
      rumusKunci: String.raw`\bar{x} = \frac{\sum f_i x_i}{\sum f_i} = \bar{x}_s + \left(\frac{\sum f_i c_i}{\sum f_i}\right)p`
    },
    {
      judul: 'Median & Modus Data Berkelompok',
      poin: String.raw`Median menginterpolasi posisi $\frac{1}{2}n$ dari frekuensi kumulatif, sedangkan modus bergantung pada selisih frekuensi $d_1$ dan $d_2$ di kelas tertinggi.`,
      rumusKunci: String.raw`Me = L_{Me} + \left(\frac{\frac{1}{2}n - f_k}{f_{Me}}\right)p, \qquad Mo = L_{Mo} + \left(\frac{d_1}{d_1 + d_2}\right)p`
    },
    {
      judul: 'Ukuran Letak (Kuartil, Desil, Persentil)',
      poin: String.raw`Membagi data terurut menjadi 4, 10, atau 100 bagian sama besar dengan pola interpolasi tepi bawah yang seragam.`,
      rumusKunci: String.raw`Q_i = L_i + \left(\frac{\frac{i}{4}n - f_k}{f_{Q_i}}\right)p, \qquad P_i = L_i + \left(\frac{\frac{i}{100}n - f_k}{f_{P_i}}\right)p`
    },
    {
      judul: 'Ukuran Penyebaran & Efek Transformasi',
      poin: String.raw`Semakin kecil simpangan baku $S$, semakin konsisten/homogen data. Pada $y = ax + b$, pusat menjadi $a\bar{x} + b$ sedangkan simpangan baku menjadi $|a|S_x$.`,
      rumusKunci: String.raw`SR = \frac{\sum f_i |x_i - \bar{x}|}{n}, \qquad S = \sqrt{\frac{\sum f_i (x_i - \bar{x})^2}{n}}`
    }
  ]
};

const bab10 = {
  id: 'k11-bab10',
  grade: 11,
  gradeCategory: 'INTERMEDIATE',
  chapterNumber: 10,
  title: 'Peluang Lanjutan',
  subtitle: 'Kaidah pencacahan, permutasi, kombinasi, peluang kejadian majemuk, saling lepas, saling bebas, dan peluang bersyarat',
  icon: '🎲',
  color: '#f43f5e',
  difficulty: 'Menengah',
  estimatedMinutes: 60,
  isEnrichment: false,
  curriculumNote: 'Materi inti Kombinatorika & Peluang Majemuk SMA/SMK yang sangat dominan pada soal penalaran kuantitatif dan pemecahan masalah TKA.',
  relatedLevelRange: [77, 80],

  pengantar: {
    ringkasan: String.raw`Berapa banyak kombinasi kode PIN yang harus dicoba peretas untuk membobol sebuah brankas digital? Jika hasil tes cepat medis seseorang menunjukkan positif pada penyakit langka, seberapa besar peluang orang tersebut benar-benar terinfeksi? Seluruh pertanyaan ini tidak bisa dijawab hanya dengan tebakan intuisi, melainkan membutuhkan logika tajam dari **Kombinatorika (Kaidah Pencacahan)** dan **Teori Peluang Majemuk**!

Pada bab penutup Kelas 11 ini, kamu akan menguasai seni menghitung banyaknya kemungkinan tanpa perlu mendaftarnya satu per satu menggunakan aturan perkalian, permutasi, dan kombinasi. Selanjutnya, kemampuan mencacah tersebut dipadukan untuk menganalisis peluang kejadian majemuk: membedakan secara jernih kejadian **saling lepas** terhadap kejadian **saling bebas**, memanfaatkan strategi peluang komplemen, hingga memecahkan **peluang bersyarat**.`,
    aplikasiNyata: [
      {
        judul: 'Keamanan Siber & Kriptografi Kata Sandi',
        deskripsi: String.raw`Kekuatan enkripsi dan kata sandi dihitung menggunakan aturan perkalian dan permutasi untuk memastikan jumlah ruang kemungkinan terlalu besar untuk ditembus serangan *brute-force*.`
      },
      {
        judul: 'Aktuaria Asuransi & Manajemen Risiko',
        deskripsi: String.raw`Aktuaris menggunakan peluang majemuk dan peluang bersyarat berdasarkan usia, riwayat kesehatan, serta lokasi geografis untuk menghitung premi asuransi yang adil dan berkelanjutan.`
      },
      {
        judul: 'Kecerdasan Buatan (AI) & Diagnosis Medis',
        deskripsi: String.raw`Filter email *spam* dan sistem pendukung diagnosis dokter menerapkan peluang bersyarat (Teorema Bayes) untuk memperbarui tingkat kepercayaan prediksi berdasarkan gejala atau kata kunci yang muncul.`
      }
    ]
  },

  tujuanPembelajaran: [
    String.raw`Menerapkan kaidah pencacahan (aturan penjumlahan, aturan perkalian / pengisian tempat, dan notasi faktorial) pada masalah penyusunan objek dengan syarat tertentu.`,
    String.raw`Membedakan situasi yang memperhatikan urutan (**Permutasi**, termasuk unsur sama dan siklis) dengan situasi yang tidak memperhatikan urutan (**Kombinasi**).`,
    String.raw`Menghitung peluang suatu kejadian, peluang komplemen, serta peluang gabungan dua kejadian sembarang maupun kejadian saling lepas.`,
    String.raw`Menganalisis peluang irisan dua kejadian saling bebas serta membedakannya secara konseptual dari kejadian saling lepas.`,
    String.raw`Menyelesaikan permasalahan peluang bersyarat pada pengambilan tanpa pengembalian maupun kasus informasi bersyarat berlapis.`
  ],

  subbab: [
    {
      id: 'k11-bab10-s1',
      judul: '1. Kaidah Pencacahan, Aturan Perkalian, dan Faktorial',
      materi: String.raw`**Kaidah pencacahan** adalah fondasi untuk menentukan banyaknya cara suatu peristiwa dapat terjadi tanpa mendaftar semua anggotanya. Terdapat dua aturan dasar yang dibedakan oleh kata hubung logikanya:
1. **Aturan Penjumlahan (Kata kunci: "ATAU" / Pilihan Alternatif Saling Lepas)**: Jika kegiatan pertama dapat dilakukan dalam $k_1$ cara dan kegiatan kedua dalam $k_2$ cara, serta kedua kegiatan **tidak mungkin dilakukan bersamaan** (hanya dipilih salah satu), maka total pilihannya adalah $k_1 + k_2$ cara. Contoh: memilih 1 kendaraan dari $3$ mobil atau $4$ motor memiliki $3 + 4 = 7$ cara.
2. **Aturan Perkalian / Pengisian Tempat (*Filling Slots*, Kata kunci: "DAN" / Tahapan Berurutan)**: Jika suatu proses terdiri atas beberapa tahap berurutan di mana tahap ke-1 ada $k_1$ cara, tahap ke-2 ada $k_2$ cara, hingga tahap ke-$m$ ada $k_m$ cara, maka keseluruhan proses dapat diselesaikan dalam $k_1 \times k_2 \times \dots \times k_m$ cara.

Untuk menyederhanakan perkalian bilangan asli berurutan menurun, digunakan notasi **faktorial ($n!$)**. Berdasarkan definisi kombinatorik (banyaknya cara menyusun $0$ objek adalah $1$ cara kosong), ditetapkan **$0! = 1$**.`,
      rumus: [
        {
          nama: 'Aturan Perkalian (Filling Slots) & Notasi Faktorial',
          formula: String.raw`N_{\text{total}} = k_1 \times k_2 \times \dots \times k_m, \qquad n! = n \times (n - 1) \times (n - 2) \times \dots \times 2 \times 1 \quad (0! = 1)`,
          keterangan: String.raw`Sifat reduksi faktorial yang sering dipakai untuk menyederhanakan pecahan: $n! = n \times (n - 1)!$.`
        }
      ],
      catatanPenting: String.raw`Saat mengisi kotak (*filling slots*) dengan syarat khusus—misalnya menyusun bilangan genap $3$ angka berbeda yang tidak boleh diawali angka $0$—**kerjakan kotak yang memiliki syarat paling ketat terlebih dahulu** (kotak satuan dulu, baru kotak ratusan, terakhir kotak puluhan)!`
    },
    {
      id: 'k11-bab10-s2',
      judul: '2. Permutasi (Urutan Diperhatikan)',
      materi: String.raw`**Permutasi** adalah penyusunan sejumlah objek dalam urutan tertentu di mana **urutan sangat diperhatikan** ($AB \neq BA$). Ciri khas soal permutasi: menyusun jabatan bertingkat (Ketua–Sekretaris–Bendahara), nomor PIN/kursi berlabel, peringkat juara 1–2–3, atau menyusun kata/angka.

Terdapat tiga jenis permutasi yang wajib dikuasai:
1. **Permutasi $r$ unsur dari $n$ unsur berbeda** ($r \le n$): menyusun $r$ posisi terurut dari $n$ pilihan berbeda tanpa pengulangan. Khusus jika semua unsur disusun ($r = n$), banyaknya cara adalah $n!$.
2. **Permutasi dengan Unsur yang Sama**: menyusun seluruh $n$ unsur ketika di dalamnya terdapat kelompok unsur yang identik (misal huruf-huruf pada kata ` + "`STATISTIKA`" + `), sehingga pertukaran antar-unsur kembar tidak menghasilkan susunan baru dan harus dibagi dengan faktorial masing-masing unsur kembar.
3. **Permutasi Siklis (Melingkar)**: menyusun $n$ objek berbeda mengelilingi meja bundar. Karena rotasi melingkar tidak mengubah posisi relatif, satu objek dikunci sebagai titik acuan dan $(n - 1)$ objek sisanya dipermutasikan.`,
      rumus: [
        {
          nama: 'Permutasi r dari n Unsur Berbeda',
          formula: String.raw`P(n, r) = {}_nP_r = \frac{n!}{(n - r)!}`,
          keterangan: String.raw`Berlaku untuk bilangan bulat $0 \le r \le n$. Sebagai contoh, $P(8, 3) = \frac{8!}{5!} = 8 \times 7 \times 6 = 336$.`
        },
        {
          nama: 'Permutasi Unsur Sama & Permutasi Siklis',
          formula: String.raw`P_{\text{unsur sama}} = \frac{n!}{n_1!\,n_2!\cdots n_k!}, \qquad P_{\text{siklis}} = (n - 1)!`,
          keterangan: String.raw`$n_1, n_2, \dots, n_k$ adalah banyaknya masing-masing unsur yang kembar/identik ($n_1 + n_2 + \dots + n_k \le n$).`
        }
      ],
      catatanPenting: String.raw`Trik soal "beberapa orang harus selalu duduk berdampingan": ikat orang-orang yang wajib berdampingan tersebut menjadi **1 blok kesatuan**, hitung permutasi blok-blok besarnya, lalu **jangan lupa kalikan dengan permutasi internal** ($m!$) di dalam blok ikatan tersebut!`
    },
    {
      id: 'k11-bab10-s3',
      judul: '3. Kombinasi (Urutan Tidak Diperhatikan)',
      materi: String.raw`**Kombinasi** adalah pemilihan sejumlah objek tanpa memperhatikan urutan ($\{A, B\} = \{B, A\}$). Ciri khas soal kombinasi: memilih anggota tim/delegasi tanpa jabatan, mengambil beberapa bola/kartu sekaligus dari kotak, memilih soal ujian untuk dikerjakan, atau menghitung banyaknya jabat tangan dan garis/segitiga dari titik-titik sudut.

Mengapa rumus kombinasi membagi rumus permutasi dengan $r!$? Karena setiap $1$ kelompok beranggotakan $r$ orang pada kombinasi dapat disusun ulang urutannya sebanyak $r!$ cara di dalam permutasi: $P(n, r) = C(n, r) \times r!$.`,
      rumus: [
        {
          nama: 'Kombinasi r dari n Unsur Berbeda',
          formula: String.raw`C(n, r) = {}_nC_r = \binom{n}{r} = \frac{n!}{r!\,(n - r)!}`,
          keterangan: String.raw`Memiliki sifat simetri penghemat hitungan: $C(n, r) = C(n, n - r)$, misalnya $C(10, 8) = C(10, 2) = \frac{10 \times 9}{2 \times 1} = 45$.`
        }
      ],
      catatanPenting: String.raw`Uji satu detik untuk membedakan Permutasi vs Kombinasi di soal cerita: tukar posisi dua objek yang terpilih ("Si Budi dan Si Ani" vs "Si Ani dan Si Budi"). Jika maknanya **berbeda** (misal Budi Ketua–Ani Wakil vs Ani Ketua–Budi Wakil) $\to$ **Permutasi**. Jika maknanya **sama saja** (sama-sama tim utusan Budi & Ani) $\to$ **Kombinasi**!`
    },
    {
      id: 'k11-bab10-s4',
      judul: '4. Peluang Komplemen, Kejadian Majemuk, dan Kejadian Saling Lepas',
      materi: String.raw`Pada percobaan acak dengan ruang sampel $S$ yang setiap titik sampelnya berkemungkinan sama, peluang kejadian $A$ adalah $P(A) = \frac{n(A)}{n(S)}$ dengan kisaran $0 \le P(A) \le 1$. Jika percobaan diulang $N$ kali, **frekuensi harapan** munculnya $A$ adalah $F_h(A) = P(A) \times N$.

**Peluang Komplemen ($A^c$ atau $A'$)**: Kejadian "tidak terjadinya $A$" memenuhi $P(A^c) = 1 - P(A)$. Konsep ini adalah senjata pamungkas untuk soal bertipe "**minimal satu**": daripada menjumlahkan banyak kasus ($1, 2, 3, \dots$), cukup hitung $1 - P(\text{tidak ada sama sekali})$!

**Peluang Gabungan Dua Kejadian ($A \cup B$, kata kunci "ATAU")**:
Untuk dua kejadian sembarang $A$ dan $B$, menjumlahkan $P(A) + P(B)$ akan menghitung daerah irisan $A \cap B$ sebanyak dua kali, sehingga wajib dikurangi satu kali $P(A \cap B)$.
Khusus apabila kejadian $A$ dan $B$ **tidak mungkin terjadi secara bersamaan** ($A \cap B = \emptyset$, sehingga $P(A \cap B) = 0$), keduanya disebut **Kejadian Saling Lepas** (*mutually exclusive*), contohnya muncul mata dadu berjumlah $7$ atau berjumlah $11$ pada satu kali lemparan.`,
      rumus: [
        {
          nama: 'Peluang Komplemen & Gabungan Dua Kejadian Sembarang',
          formula: String.raw`P(A^c) = 1 - P(A), \qquad P(A \cup B) = P(A) + P(B) - P(A \cap B)`,
          keterangan: String.raw`Jangan lupa memeriksa apakah ada anggota yang terhitung ganda di $A \cap B$ (misalnya kartu As yang sekaligus berwarna Merah!).`
        },
        {
          nama: 'Peluang Dua Kejadian Saling Lepas (A irisan B kosong)',
          formula: String.raw`P(A \cup B) = P(A) + P(B) \quad (\text{syarat: } A \cap B = \emptyset \implies P(A \cap B) = 0)`,
          keterangan: String.raw`Hanya berlaku apabila mustahil kejadian $A$ dan $B$ terjadi pada waktu yang bersamaan.`
        }
      ],
      catatanPenting: String.raw`Hati-hati: melempar sebuah dadu untuk kejadian $A =$ "muncul bilangan genap $\{2, 4, 6\}$" dan $B =$ "muncul bilangan prima $\{2, 3, 5\}$" adalah **TIDAK saling lepas**, karena angka $2$ merupakan irisan keduanya ($A \cap B = \{2\}$)!`
    },
    {
      id: 'k11-bab10-s5',
      judul: '5. Peluang Kejadian Saling Bebas dan Peluang Bersyarat',
      materi: String.raw`Sekarang kita meninjau peluang terjadinya kejadian $A$ **DAN** kejadian $B$ ($P(A \cap B)$):

1. **Kejadian Saling Bebas (*Independent Events*)**: Dua kejadian $A$ dan $B$ dikatakan saling bebas apabila terjadi atau tidak terjadinya kejadian $A$ **sama sekali tidak memengaruhi** peluang terjadinya kejadian $B$. Contoh: melempar koin dan melempar dadu, atau mengambil bola satu per satu **dengan pengembalian**. Pada kejadian saling bebas berlaku $P(A \cap B) = P(A) \times P(B)$.

2. **Peluang Bersyarat (*Conditional Probability*, $P(B \mid A)$)**: Peluang terjadinya kejadian $B$ dengan syarat (diketahui) bahwa kejadian $A$ **sudah terjadi**. Ketika diketahui $A$ sudah terjadi, ruang sampel efektif menyempit dari $S$ menjadi hanya $A$! Contoh paling nyata adalah pengambilan bola satu per satu **tanpa pengembalian**: setelah bola pertama diambil dan tidak dikembalikan, jumlah bola tersisa di kotak berkurang $1$, sehingga mengubah peluang pengambilan kedua.`,
      rumus: [
        {
          nama: 'Peluang Dua Kejadian Saling Bebas',
          formula: String.raw`P(A \cap B) = P(A) \cdot P(B)`,
          keterangan: String.raw`Jika tiga kejadian $A, B, C$ saling bebas bersama, maka $P(A \cap B \cap C) = P(A)\cdot P(B)\cdot P(C)$.`
        },
        {
          nama: 'Peluang Bersyarat & Aturan Perkalian Umum',
          formula: String.raw`P(B \mid A) = \frac{P(A \cap B)}{P(A)} = \frac{n(A \cap B)}{n(A)}, \qquad P(A \cap B) = P(A) \cdot P(B \mid A)`,
          keterangan: String.raw`Dibaca "peluang $B$ dengan syarat $A$" (berlaku untuk $P(A) > 0$). Kejadian yang menjadi syarat diketahui ($A$) selalu menjadi penyebut!`
        }
      ],
      catatanPenting: String.raw`**Jangan pernah mencampuradukkan Saling Lepas dengan Saling Bebas!** Jika $P(A) > 0$ dan $P(B) > 0$: kejadian yang **saling lepas** memiliki $P(A \cap B) = 0$ (mustahil terjadi bersama), sedangkan kejadian yang **saling bebas** memiliki $P(A \cap B) = P(A)P(B) > 0$ (bisa terjadi bersama tanpa saling memengaruhi). Jadi dua kejadian berpeluang positif yang saling lepas **pasti tidak saling bebas**!`
    }
  ],

  contohSoal: [
    {
      id: 'k11-bab10-cs1',
      tingkat: 'Mudah',
      judul: 'Aturan Pengisian Tempat (Filling Slots) dengan Syarat Khusus',
      soal: String.raw`Dari himpunan angka $\{1, 2, 3, 4, 5, 6\}$ akan disusun bilangan ratusan **genap** yang terdiri atas $3$ angka **berbeda** (tidak boleh ada angka yang berulang). Tentukan banyaknya bilangan yang dapat dibentuk!`,
      langkahPembahasan: [
        String.raw`Siapkan $3$ kotak posisi: **Ratusan**, **Puluhan**, dan **Satuan**. Karena ada syarat bilangan harus **genap**, isi kotak **Satuan** terlebih dahulu!`,
        String.raw`Agar genap, angka satuan harus dipilih dari $\{2, 4, 6\}$, sehingga kotak Satuan memiliki **$3$ pilihan**.`,
        String.raw`Karena tidak boleh ada angka berulang dan $1$ angka sudah terpakai di posisi satuan, tersisa $6 - 1 = 5$ pilihan angka untuk kotak **Ratusan**, kemudian tersisa $6 - 2 = 4$ pilihan angka untuk kotak **Puluhan**.`,
        String.raw`Kalikan banyak pilihan ketiga tahap: $\text{Total} = 5 \times 4 \times 3 = 60$ bilangan.`
      ],
      jawabanAkhir: String.raw`$60$ bilangan`
    },
    {
      id: 'k11-bab10-cs2',
      tingkat: 'Sedang',
      judul: 'Peluang Pengambilan Sekaligus dengan Kombinasi Berkasus',
      soal: String.raw`Sebuah kotak berisi $6$ bola merah dan $4$ bola biru yang berukuran identik. Dari dalam kotak diambil $3$ bola sekaligus secara acak. Tentukan peluang terambilnya **paling sedikit $2$ bola merah**!`,
      langkahPembahasan: [
        String.raw`Karena $3$ bola diambil sekaligus tanpa memperhatikan urutan dari total $6 + 4 = 10$ bola, gunakan kombinasi untuk menghitung ruang sampel:
$$n(S) = C(10, 3) = \frac{10!}{3!\,7!} = \frac{10 \times 9 \times 8}{3 \times 2 \times 1} = 120$$`,
        String.raw`Kejadian "paling sedikit $2$ bola merah" terdiri atas dua kasus yang saling lepas:
- **Kasus 1 ($2$ merah dan $1$ biru)**: $C(6, 2) \times C(4, 1) = \frac{6 \times 5}{2} \times 4 = 15 \times 4 = 60$ cara.
- **Kasus 2 ($3$ merah dan $0$ biru)**: $C(6, 3) \times C(4, 0) = \frac{6 \times 5 \times 4}{6} \times 1 = 20 \times 1 = 20$ cara.`,
        String.raw`Jumlahkan kedua kasus saling lepas: $n(A) = 60 + 20 = 80$, lalu hitung peluangnya:
$$P(A) = \frac{n(A)}{n(S)} = \frac{80}{120} = \frac{2}{3}$$`
      ],
      jawabanAkhir: String.raw`$\frac{2}{3}$`
    },
    {
      id: 'k11-bab10-cs3',
      tingkat: 'Sulit',
      judul: 'Peluang Bersyarat dan Peluang Total (Penalaran Bayes)',
      soal: String.raw`Sebuah pabrik perakitan laptop memasok komponen cip dari dua pemasok: Pemasok X menyuplai $60\%$ dari total stok dengan tingkat cacat produksi $2\%$, sedangkan Pemasok Y menyuplai $40\%$ sisanya dengan tingkat cacat produksi $5\%$. Jika seorang teknisi mengambil satu cip secara acak dari gudang dan **ternyata cip tersebut cacat**, berapakah peluang bahwa cip tersebut berasal dari Pemasok Y?`,
      langkahPembahasan: [
        String.raw`Tuliskan informasi peluang yang diketahui:
- $P(X) = 0{,}60$ dengan peluang bersyarat cacat $P(C \mid X) = 0{,}02$
- $P(Y) = 0{,}40$ dengan peluang bersyarat cacat $P(C \mid Y) = 0{,}05$`,
        String.raw`Hitung peluang irisan masing-masing pemasok menghasilkan cip cacat:
$$P(X \cap C) = P(X)\cdot P(C \mid X) = 0{,}60 \times 0{,}02 = 0{,}012$$
$$P(Y \cap C) = P(Y)\cdot P(C \mid Y) = 0{,}40 \times 0{,}05 = 0{,}020$$`,
        String.raw`Hitung peluang total terpilihnya sebuah cip cacat dari gudang:
$$P(C) = P(X \cap C) + P(Y \cap C) = 0{,}012 + 0{,}020 = 0{,}032$$`,
        String.raw`Gunakan definisi peluang bersyarat $P(Y \mid C)$ (diketahui syarat $C$ telah terjadi):
$$P(Y \mid C) = \frac{P(Y \cap C)}{P(C)} = \frac{0{,}020}{0{,}032} = \frac{20}{32} = \frac{5}{8} = 0{,}625$$`
      ],
      jawabanAkhir: String.raw`$\frac{5}{8}$ (atau $0{,}625$)`
    }
  ],

  latihanSoal: [
    {
      id: 'k11-bab10-q1',
      tipe: 'Konseptual',
      tingkat: 'Mudah',
      pertanyaan: String.raw`Diketahui $A$ dan $B$ adalah dua kejadian dalam ruang sampel $S$ dengan $P(A) > 0$ dan $P(B) > 0$. Manakah pernyataan berikut yang **pasti benar** mengenai perbedaan kejadian saling lepas dan kejadian saling bebas?`,
      pilihan: [
        String.raw`Kejadian saling lepas dan saling bebas memiliki syarat matematis yang sama, yaitu $P(A \cap B) = 0$`,
        String.raw`Pada kejadian saling lepas berlaku $P(A \cap B) = P(A) \cdot P(B)$, sedangkan pada kejadian saling bebas berlaku $P(A \cap B) = 0$`,
        String.raw`Pada kejadian saling lepas berlaku $P(A \cap B) = 0$, sedangkan pada kejadian saling bebas berlaku $P(A \cap B) = P(A) \cdot P(B)$`,
        String.raw`Setiap pasangan kejadian yang saling lepas otomatis juga merupakan kejadian yang saling bebas`,
        String.raw`Pada kejadian saling bebas selalu berlaku $P(A \cup B) = P(A) + P(B)$`
      ],
      kunciIndex: 2,
      pembahasan: String.raw`Dua kejadian saling lepas tidak memiliki irisan sehingga $P(A \cap B) = 0$. Sebaliknya, dua kejadian saling bebas tidak saling memengaruhi peluang satu sama lain sehingga peluang irisannya adalah hasil kali peluang masing-masing: $P(A \cap B) = P(A) \cdot P(B)$.`
    },
    {
      id: 'k11-bab10-q2',
      tipe: 'Prosedural',
      tingkat: 'Mudah',
      pertanyaan: String.raw`Banyaknya susunan huruf berbeda yang dapat dibentuk menggunakan seluruh huruf pada kata **MATEMATIKA** adalah...`,
      pilihan: [
        String.raw`$302.400$`,
        String.raw`$604.800$`,
        String.raw`$75.600$`,
        String.raw`$151.200$`,
        String.raw`$453.600$`
      ],
      kunciIndex: 3,
      pembahasan: String.raw`Kata MATEMATIKA terdiri atas $n = 10$ huruf dengan unsur yang sama: huruf M ada $2$, huruf A ada $3$, dan huruf T ada $2$ (huruf E, I, K masing-masing $1$).
$$P = \frac{10!}{2!\,3!\,2!} = \frac{3.628.800}{2 \times 6 \times 2} = \frac{3.628.800}{24} = 151.200\text{ susunan}$$`
    },
    {
      id: 'k11-bab10-q3',
      tipe: 'Prosedural',
      tingkat: 'Mudah',
      pertanyaan: String.raw`Dari $8$ kandidat pengurus ekstrakurikuler akan dipilih seorang Ketua, seorang Sekretaris, dan seorang Bendahara (tidak ada yang merangkap jabatan). Banyak susunan pengurus yang mungkin terbentuk adalah...`,
      pilihan: [
        String.raw`$56$`,
        String.raw`$336$`,
        String.raw`$512$`,
        String.raw`$168$`,
        String.raw`$24$`
      ],
      kunciIndex: 1,
      pembahasan: String.raw`Karena jabatan Ketua, Sekretaris, dan Bendahara berbeda (urutan diperhatikan), gunakan permutasi $3$ unsur dari $8$ unsur:
$$P(8, 3) = \frac{8!}{(8 - 3)!} = 8 \times 7 \times 6 = 336\text{ susunan}$$`
    },
    {
      id: 'k11-bab10-q4',
      tipe: 'Penalaran',
      tingkat: 'Sedang',
      pertanyaan: String.raw`Sebuah keluarga yang terdiri atas Ayah, Ibu, dan $4$ orang anak makan malam mengelilingi sebuah meja bundar. Jika Ayah dan Ibu **harus selalu duduk berdampingan**, banyak susunan posisi duduk berbeda yang dapat terjadi adalah...`,
      pilihan: [
        String.raw`$48$`,
        String.raw`$24$`,
        String.raw`$120$`,
        String.raw`$96$`,
        String.raw`$720$`
      ],
      kunciIndex: 0,
      pembahasan: String.raw`Ikat Ayah dan Ibu menjadi $1$ kesatuan blok, sehingga bersama $4$ orang anak terdapat $1 + 4 = 5$ objek yang disusun melingkar: $(5 - 1)! = 4! = 24$ cara.
Di dalam ikatan bloknya, Ayah dan Ibu dapat saling bertukar posisi kiri-kanan sebanyak $2! = 2$ cara.
Total susunan duduk adalah $24 \times 2 = 48$ cara.`
    },
    {
      id: 'k11-bab10-q5',
      tipe: 'Prosedural',
      tingkat: 'Sedang',
      pertanyaan: String.raw`Sebuah tim debat beranggotakan $4$ siswa akan dipilih dari $5$ siswa putra dan $4$ siswa putri. Jika disyaratkan tim tersebut harus memuat **minimal $2$ siswa putri**, banyak cara pemilihan tim debat tersebut adalah...`,
      pilihan: [
        String.raw`$60$`,
        String.raw`$65$`,
        String.raw`$75$`,
        String.raw`$80$`,
        String.raw`$81$`
      ],
      kunciIndex: 4,
      pembahasan: String.raw`Pemilihan anggota tim tanpa jabatan menggunakan kombinasi dengan tiga kasus saling lepas:
- $2$ putri dan $2$ putra: $C(4, 2) \times C(5, 2) = 6 \times 10 = 60$
- $3$ putri dan $1$ putra: $C(4, 3) \times C(5, 1) = 4 \times 5 = 20$
- $4$ putri dan $0$ putra: $C(4, 4) \times C(5, 0) = 1 \times 1 = 1$
Total banyak cara pemilihan adalah $60 + 20 + 1 = 81$ cara.`
    },
    {
      id: 'k11-bab10-q6',
      tipe: 'Prosedural',
      tingkat: 'Sedang',
      pertanyaan: String.raw`Dua buah dadu bersisi enam yang setimbang dilempar undi bersama-sama satu kali. Peluang munculnya jumlah kedua mata dadu sama dengan $8$ **atau** sama dengan $11$ adalah...`,
      pilihan: [
        String.raw`$\frac{1}{6}$`,
        String.raw`$\frac{7}{36}$`,
        String.raw`$\frac{2}{9}$`,
        String.raw`$\frac{5}{36}$`,
        String.raw`$\frac{1}{4}$`
      ],
      kunciIndex: 1,
      pembahasan: String.raw`Ruang sampel pelemparan dua dadu memiliki $n(S) = 6 \times 6 = 36$.
- Kejadian jumlah $8$: $A = \{(2,6), (3,5), (4,4), (5,3), (6,2)\} \implies n(A) = 5$.
- Kejadian jumlah $11$: $B = \{(5,6), (6,5)\} \implies n(B) = 2$.
Karena keduanya saling lepas ($A \cap B = \emptyset$), maka $P(A \cup B) = \frac{5}{36} + \frac{2}{36} = \frac{7}{36}$.`
    },
    {
      id: 'k11-bab10-q7',
      tipe: 'Prosedural',
      tingkat: 'Sedang',
      pertanyaan: String.raw`Dari satu set kartu *bridge* lengkap ($52$ kartu, tanpa *joker*), diambil satu kartu secara acak. Peluang terambilnya kartu **As** atau kartu berwarna **Merah** adalah...`,
      pilihan: [
        String.raw`$\frac{15}{26}$`,
        String.raw`$\frac{1}{2}$`,
        String.raw`$\frac{7}{13}$`,
        String.raw`$\frac{8}{13}$`,
        String.raw`$\frac{4}{13}$`
      ],
      kunciIndex: 2,
      pembahasan: String.raw`Misalkan $A$ = kejadian terambil kartu As ($n(A) = 4$) dan $B$ = kejadian terambil kartu Merah ($n(B) = 26$, terdiri dari $13$ Hati dan $13$ Wajik).
Kedua kejadian **tidak saling lepas** karena terdapat $2$ kartu As yang berwarna Merah (As Hati dan As Wajik), sehingga $n(A \cap B) = 2$.
$$P(A \cup B) = P(A) + P(B) - P(A \cap B) = \frac{4}{52} + \frac{26}{52} - \frac{2}{52} = \frac{28}{52} = \frac{7}{13}$$`
    },
    {
      id: 'k11-bab10-q8',
      tipe: 'Kontekstual',
      tingkat: 'Sedang',
      pertanyaan: String.raw`Peluang Rani lulus ujian sertifikasi bahasa asing adalah $0{,}80$, sedangkan peluang Dito lulus ujian yang sama adalah $0{,}75$. Jika kelulusan keduanya saling bebas, peluang **tepat salah satu** di antara mereka yang lulus adalah...`,
      pilihan: [
        String.raw`$0{,}60$`,
        String.raw`$0{,}95$`,
        String.raw`$0{,}25$`,
        String.raw`$0{,}35$`,
        String.raw`$0{,}45$`
      ],
      kunciIndex: 3,
      pembahasan: String.raw`Diketahui $P(R) = 0{,}80 \implies P(R^c) = 0{,}20$, dan $P(D) = 0{,}75 \implies P(D^c) = 0{,}25$.
Kejadian "tepat salah satu lulus" terdiri dari dua kondisi saling lepas:
1. Rani lulus DAN Dito tidak lulus: $P(R) \cdot P(D^c) = 0{,}80 \times 0{,}25 = 0{,}20$
2. Rani tidak lulus DAN Dito lulus: $P(R^c) \cdot P(D) = 0{,}20 \times 0{,}75 = 0{,}15$
Total peluang $= 0{,}20 + 0{,}15 = 0{,}35$.`
    },
    {
      id: 'k11-bab10-q9',
      tipe: 'Prosedural',
      tingkat: 'Sedang',
      pertanyaan: String.raw`Sebuah stoples berisi $5$ kelereng hijau dan $3$ kelereng kuning. Diambil dua kelereng secara berurutan **satu per satu tanpa pengembalian**. Peluang terambilnya kelereng pertama berwarna hijau dan kelereng kedua berwarna kuning adalah...`,
      pilihan: [
        String.raw`$\frac{15}{56}$`,
        String.raw`$\frac{15}{64}$`,
        String.raw`$\frac{5}{14}$`,
        String.raw`$\frac{3}{28}$`,
        String.raw`$\frac{15}{28}$`
      ],
      kunciIndex: 0,
      pembahasan: String.raw`Pada pengambilan pertama dari $8$ kelereng, peluang terambil hijau adalah $P(H_1) = \frac{5}{8}$.
Karena tidak dikembalikan, tersisa $7$ kelereng di stoples ($4$ hijau dan $3$ kuning). Peluang bersyarat pengambilan kedua berwarna kuning adalah $P(K_2 \mid H_1) = \frac{3}{7}$.
$$P(H_1 \cap K_2) = P(H_1) \cdot P(K_2 \mid H_1) = \frac{5}{8} \times \frac{3}{7} = \frac{15}{56}$$`
    },
    {
      id: 'k11-bab10-q10',
      tipe: 'Penalaran',
      tingkat: 'Sulit',
      pertanyaan: String.raw`Sebuah pusat data perbankan dilindungi oleh $3$ lapis sistem *firewall* independen dengan peluang berhasil menghadang serangan siber masing-masing sebesar $0{,}9$, $0{,}8$, dan $0{,}5$. Serangan siber berhasil digagalkan apabila **minimal satu** lapis *firewall* berhasil menghadangnya. Peluang suatu serangan siber berhasil digagalkan oleh sistem tersebut adalah...`,
      pilihan: [
        String.raw`$0{,}36$`,
        String.raw`$0{,}90$`,
        String.raw`$0{,}95$`,
        String.raw`$0{,}98$`,
        String.raw`$0{,}99$`
      ],
      kunciIndex: 4,
      pembahasan: String.raw`Gunakan strategi peluang komplemen! Komplemen dari "minimal satu *firewall* berhasil menghadang" adalah "**ketiga *firewall* semuanya gagal menghadang**".
Peluang gagal masing-masing lapis adalah $(1 - 0{,}9) = 0{,}1$, $(1 - 0{,}8) = 0{,}2$, dan $(1 - 0{,}5) = 0{,}5$.
Karena ketiga lapis saling bebas:
$$P(\text{semua gagal}) = 0{,}1 \times 0{,}2 \times 0{,}5 = 0{,}01$$
Maka peluang serangan berhasil digagalkan (minimal satu berhasil) adalah $1 - 0{,}01 = 0{,}99$.`
    }
  ],

  rangkuman: [
    {
      judul: 'Permutasi vs Kombinasi',
      poin: String.raw`Permutasi memperhatikan urutan ($AB \neq BA$), sedangkan kombinasi memilih kelompok tanpa memperhatikan urutan ($\{A, B\} = \{B, A\}$).`,
      rumusKunci: String.raw`P(n, r) = \frac{n!}{(n - r)!}, \qquad C(n, r) = \frac{n!}{r!\,(n - r)!}`
    },
    {
      judul: 'Permutasi Unsur Sama & Siklis',
      poin: String.raw`Bagi $n!$ dengan faktorial unsur-unsur kembar; untuk susunan melingkar kunci satu titik acuan sehingga tersisa $(n - 1)!$.`,
      rumusKunci: String.raw`P_{\text{sama}} = \frac{n!}{n_1!\,n_2!\cdots n_k!}, \qquad P_{\text{siklis}} = (n - 1)!`
    },
    {
      judul: 'Peluang Komplemen & Gabungan Kejadian',
      poin: String.raw`Gunakan komplemen untuk kasus "minimal satu", dan kurangi dengan $P(A \cap B)$ pada peluang gabungan kecuali kedua kejadian saling lepas ($P(A \cap B) = 0$).`,
      rumusKunci: String.raw`P(A^c) = 1 - P(A), \qquad P(A \cup B) = P(A) + P(B) - P(A \cap B)`
    },
    {
      judul: 'Saling Bebas & Peluang Bersyarat',
      poin: String.raw`Dua kejadian saling bebas memenuhi $P(A \cap B) = P(A)P(B)$; jika kejadian pertama mengubah ruang sampel kejadian kedua, gunakan peluang bersyarat.`,
      rumusKunci: String.raw`P(B \mid A) = \frac{P(A \cap B)}{P(A)} \iff P(A \cap B) = P(A)\cdot P(B \mid A)`
    }
  ]
};

export const kelas11Part4 = [bab9, bab10];
