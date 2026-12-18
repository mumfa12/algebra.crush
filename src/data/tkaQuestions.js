// Bank Soal Latihan & Simulasi Orisinal TKA Matematika SMA/SMK — ALGEBRA CRUSH
// Catatan: Seluruh soal di bawah ini merupakan soal simulasi latihan orisinal yang disusun
// secara mandiri untuk penguatan kompetensi numerasi, konsep, dan penalaran matematika siswa.

export const tkaPackages = [
  {
    id: 'paket-1',
    nama: 'Simulasi TKA Paket 1 — Fondasi & Komprehensif',
    deskripsi: '20 soal latihan orisinal mencakup Numerasi, Aljabar, Fungsi, Geometri, serta Statistika & Peluang lintas kelas 10–12.',
    durasiMenit: 45,
    jumlahSoal: 20,
    filterIds: null
  },
  {
    id: 'paket-2',
    nama: 'Simulasi TKA Paket 2 — Penalaran Kontekstual & Lanjutan',
    deskripsi: '20 soal latihan orisinal berfokus pada penalaran matematika, pemodelan kehidupan sehari-hari, geometri ruang, dan kalkulus terapan.',
    durasiMenit: 50,
    jumlahSoal: 20,
    filterIds: null
  },
  {
    id: 'paket-full',
    nama: 'Tryout TKA Akbar — 40 Soal Lengkap',
    deskripsi: 'Simulasi penuh 40 soal mencakup seluruh domain dan tingkat kesulitan dengan analisis performa per kategori.',
    durasiMenit: 90,
    jumlahSoal: 40,
    filterIds: 'ALL'
  }
];

export const tkaQuestions = [
  // ===================== PAKET 1 (tka-01 s/d tka-20) =====================
  {
    id: 'tka-01',
    paket: 'paket-1',
    kategori: 'Numerasi',
    konteks: true,
    kelas: 10,
    tingkat: 'Mudah',
    topik: 'Eksponen & Notasi Ilmiah',
    pertanyaan: String.raw`Sebuah pusat komputasi awan mengarsipkan data sebesar $6{,}4 \times 10^{14}\text{ byte}$. Jika seluruh arsip tersebut didistribusikan secara merata ke dalam $1{,}6 \times 10^{5}$ blok penyimpanan berkapasitas identik, banyak data pada setiap blok penyimpanan adalah ...`,
    pilihan: [
      String.raw`$4 \times 10^{8}\text{ byte}$`,
      String.raw`$4 \times 10^{9}\text{ byte}$`,
      String.raw`$4 \times 10^{10}\text{ byte}$`,
      String.raw`$4{,}8 \times 10^{9}\text{ byte}$`,
      String.raw`$8 \times 10^{9}\text{ byte}$`
    ],
    kunciIndex: 1,
    pembahasan: String.raw`Bagi total ukuran data dengan banyaknya blok penyimpanan menggunakan sifat pembagian eksponen $\frac{a^m}{a^n} = a^{m-n}$:
$$\frac{6{,}4 \times 10^{14}}{1{,}6 \times 10^{5}} = \left(\frac{6{,}4}{1{,}6}\right) \times 10^{14 - 5} = 4 \times 10^{9}\text{ byte}$$`
  },
  {
    id: 'tka-02',
    paket: 'paket-1',
    kategori: 'Numerasi',
    konteks: true,
    kelas: 10,
    tingkat: 'Sedang',
    topik: 'Persentase, Diskon, & Pajak',
    pertanyaan: String.raw`Tagihan makan malam keluarga Pak Anton di sebuah restoran tercatat sebesar $\text{Rp}400.000\text{,00}$ sebelum diskon dan pajak. Restoran memberikan diskon anggota sebesar $15\%$, kemudian mengenakan pajak restoran sebesar $10\%$ yang dihitung dari harga setelah diskon. Total uang yang harus dibayar Pak Anton adalah ...`,
    pilihan: [
      String.raw`$\text{Rp}360.000\text{,00}$`,
      String.raw`$\text{Rp}370.000\text{,00}$`,
      String.raw`$\text{Rp}374.000\text{,00}$`,
      String.raw`$\text{Rp}380.000\text{,00}$`,
      String.raw`$\text{Rp}384.000\text{,00}$`
    ],
    kunciIndex: 2,
    pembahasan: String.raw`Harga setelah diskon $15\%$ adalah $400.000 \times (1 - 0{,}15) = 400.000 \times 0{,}85 = \text{Rp}340.000\text{,00}$.
Tambahkan pajak $10\%$ dari harga setelah diskon:
$$\text{Total Bayar} = 340.000 \times (1 + 0{,}10) = 340.000 \times 1{,}10 = \text{Rp}374.000\text{,00}$$`
  },
  {
    id: 'tka-03',
    paket: 'paket-1',
    kategori: 'Numerasi',
    konteks: false,
    kelas: 10,
    tingkat: 'Mudah',
    topik: 'Sifat Operasi Logaritma',
    pertanyaan: String.raw`Nilai dari $\;^2\log 24 + \;^2\log 3 - \;^2\log 9$ adalah ...`,
    pilihan: [
      String.raw`$2$`,
      String.raw`$3$`,
      String.raw`$4$`,
      String.raw`$6$`,
      String.raw`$8$`
    ],
    kunciIndex: 1,
    pembahasan: String.raw`Gunakan sifat logaritma $^a\log b + \;^a\log c - \;^a\log d = \;^a\log\left(\frac{b \cdot c}{d}\right)$:
$$^2\log 24 + \;^2\log 3 - \;^2\log 9 = \;^2\log\left(\frac{24 \times 3}{9}\right) = \;^2\log\left(\frac{72}{9}\right) = \;^2\log 8 = \;^2\log(2^3) = 3$$`
  },
  {
    id: 'tka-04',
    paket: 'paket-1',
    kategori: 'Numerasi',
    konteks: true,
    kelas: 12,
    tingkat: 'Sedang',
    topik: 'Bunga Majemuk',
    pertanyaan: String.raw`Dina mendepositokan uang sebesar $\text{Rp}8.000.000\text{,00}$ di sebuah bank yang memberikan bunga majemuk $5\%$ per tahun. Tanpa adanya penarikan maupun potongan biaya, besar saldo deposito Dina pada akhir tahun ke-$2$ adalah ...`,
    pilihan: [
      String.raw`$\text{Rp}8.400.000\text{,00}$`,
      String.raw`$\text{Rp}8.800.000\text{,00}$`,
      String.raw`$\text{Rp}8.810.000\text{,00}$`,
      String.raw`$\text{Rp}8.820.000\text{,00}$`,
      String.raw`$\text{Rp}8.850.000\text{,00}$`
    ],
    kunciIndex: 3,
    pembahasan: String.raw`Gunakan rumus modal akhir bunga majemuk $M_n = M_0(1 + i)^n$ untuk $M_0 = 8.000.000$, $i = 0{,}05$, dan $n = 2$:
$$M_2 = 8.000.000 \times (1{,}05)^2 = 8.000.000 \times 1{,}1025 = \text{Rp}8.820.000\text{,00}$$`
  },
  {
    id: 'tka-05',
    paket: 'paket-1',
    kategori: 'Aljabar',
    konteks: true,
    kelas: 10,
    tingkat: 'Mudah',
    topik: 'Sistem Persamaan Linear',
    pertanyaan: String.raw`Di koperasi sekolah, harga $2$ buku tulis dan $3$ pulpen adalah $\text{Rp}19.000\text{,00}$, sedangkan harga $3$ buku tulis dan $1$ pulpen sejenis adalah $\text{Rp}18.000\text{,00}$. Jika Fajar membeli $1$ buku tulis dan $2$ pulpen tersebut, uang yang harus ia bayarkan adalah ...`,
    pilihan: [
      String.raw`$\text{Rp}11.000\text{,00}$`,
      String.raw`$\text{Rp}11.500\text{,00}$`,
      String.raw`$\text{Rp}12.000\text{,00}$`,
      String.raw`$\text{Rp}13.000\text{,00}$`,
      String.raw`$\text{Rp}14.000\text{,00}$`
    ],
    kunciIndex: 0,
    pembahasan: String.raw`Misalkan harga $1$ buku tulis $= b$ dan $1$ pulpen $= p$. Dari persamaan kedua diperoleh $p = 18.000 - 3b$. Substitusikan ke persamaan pertama:
$$2b + 3(18.000 - 3b) = 19.000 \implies 54.000 - 7b = 19.000 \implies 7b = 35.000 \implies b = 5.000$$
Maka $p = 18.000 - 3(5.000) = 3.000$. Harga $1$ buku tulis dan $2$ pulpen adalah $5.000 + 2(3.000) = \text{Rp}11.000\text{,00}$.`
  },
  {
    id: 'tka-06',
    paket: 'paket-1',
    kategori: 'Aljabar',
    konteks: false,
    kelas: 10,
    tingkat: 'Sedang',
    topik: 'Akar-Akar Persamaan Kuadrat',
    pertanyaan: String.raw`Jika $x_1$ dan $x_2$ merupakan akar-akar dari persamaan kuadrat $x^2 - 5x + 3 = 0$, maka nilai dari $x_1^2 + x_2^2$ adalah ...`,
    pilihan: [
      String.raw`$16$`,
      String.raw`$19$`,
      String.raw`$22$`,
      String.raw`$25$`,
      String.raw`$31$`
    ],
    kunciIndex: 1,
    pembahasan: String.raw`Berdasarkan Teorema Vieta pada $x^2 - 5x + 3 = 0$, diketahui $x_1 + x_2 = -\frac{-5}{1} = 5$ dan $x_1 x_2 = \frac{3}{1} = 3$. Maka:
$$x_1^2 + x_2^2 = (x_1 + x_2)^2 - 2x_1 x_2 = 5^2 - 2(3) = 25 - 6 = 19$$`
  },
  {
    id: 'tka-07',
    paket: 'paket-1',
    kategori: 'Aljabar',
    konteks: false,
    kelas: 11,
    tingkat: 'Sedang',
    topik: 'Operasi & Determinan Matriks',
    pertanyaan: String.raw`Diketahui matriks $A = \begin{pmatrix} 3 & 2 \\ 1 & 4 \end{pmatrix}$ dan $B = \begin{pmatrix} 1 & -1 \\ 2 & 3 \end{pmatrix}$. Nilai determinan dari matriks hasil kali $A \cdot B$ adalah ...`,
    pilihan: [
      String.raw`$15$`,
      String.raw`$25$`,
      String.raw`$45$`,
      String.raw`$50$`,
      String.raw`$55$`
    ],
    kunciIndex: 3,
    pembahasan: String.raw`Gunakan sifat determinan perkalian matriks $\det(A \cdot B) = \det(A) \cdot \det(B)$:
$$\det(A) = (3)(4) - (2)(1) = 12 - 2 = 10$$
$$\det(B) = (1)(3) - (-1)(2) = 3 + 2 = 5$$
Maka $\det(A \cdot B) = 10 \times 5 = 50$.`
  },
  {
    id: 'tka-08',
    paket: 'paket-1',
    kategori: 'Aljabar',
    konteks: true,
    kelas: 10,
    tingkat: 'Sedang',
    topik: 'Deret Aritmetika',
    pertanyaan: String.raw`Sebuah ruang auditorium memiliki $15$ baris kursi. Baris terdepan memuat $20$ kursi, baris kedua $24$ kursi, baris ketiga $28$ kursi, dan seterusnya selalu bertambah $4$ kursi pada setiap baris berikutnya. Kapasitas total seluruh kursi di auditorium tersebut adalah ...`,
    pilihan: [
      String.raw`$660\text{ kursi}$`,
      String.raw`$680\text{ kursi}$`,
      String.raw`$700\text{ kursi}$`,
      String.raw`$720\text{ kursi}$`,
      String.raw`$760\text{ kursi}$`
    ],
    kunciIndex: 3,
    pembahasan: String.raw`Banyak kursi tiap baris membentuk deret aritmetika dengan suku pertama $a = 20$, beda $b = 4$, dan banyak baris $n = 15$. Jumlah total kursi adalah:
$$S_{15} = \frac{15}{2}\big(2(20) + (15 - 1)(4)\big) = \frac{15}{2}(40 + 56) = \frac{15}{2}(96) = 15 \times 48 = 720\text{ kursi}$$`
  },
  {
    id: 'tka-09',
    paket: 'paket-1',
    kategori: 'Fungsi',
    konteks: false,
    kelas: 11,
    tingkat: 'Mudah',
    topik: 'Komposisi Fungsi',
    pertanyaan: String.raw`Diketahui fungsi $f : \mathbb{R} \to \mathbb{R}$ dan $g : \mathbb{R} \to \mathbb{R}$ dengan $f(x) = 2x - 3$ serta $g(x) = x^2 + 1$. Nilai dari $(g \circ f)(3)$ adalah ...`,
    pilihan: [
      String.raw`$7$`,
      String.raw`$10$`,
      String.raw`$15$`,
      String.raw`$17$`,
      String.raw`$19$`
    ],
    kunciIndex: 1,
    pembahasan: String.raw`Hitung terlebih dahulu nilai fungsi bagian dalam $f(3)$:
$$f(3) = 2(3) - 3 = 3$$
Selanjutnya substitusikan hasilnya ke fungsi $g$:
$$(g \circ f)(3) = g(f(3)) = g(3) = 3^2 + 1 = 10$$`
  },
  {
    id: 'tka-10',
    paket: 'paket-1',
    kategori: 'Fungsi',
    konteks: true,
    kelas: 10,
    tingkat: 'Sedang',
    topik: 'Fungsi Kuadrat & Nilai Maksimum',
    pertanyaan: String.raw`Sebuah bola dilontarkan vertikal ke atas sehingga ketinggiannya setelah $t$ detik dinyatakan oleh fungsi $h(t) = 24t - 3t^2$ (dalam satuan meter). Ketinggian maksimum yang dicapai bola tersebut adalah ...`,
    pilihan: [
      String.raw`$36\text{ m}$`,
      String.raw`$42\text{ m}$`,
      String.raw`$45\text{ m}$`,
      String.raw`$48\text{ m}$`,
      String.raw`$54\text{ m}$`
    ],
    kunciIndex: 3,
    pembahasan: String.raw`Fungsi kuadrat $h(t) = -3t^2 + 24t$ memiliki koefisien $a = -3 < 0$ dan $b = 24$. Waktu saat bola mencapai titik tertinggi (sumbu simetri) adalah:
$$t_p = -\frac{b}{2a} = -\frac{24}{2(-3)} = 4\text{ detik}$$
Ketinggian maksimumnya adalah $h(4) = 24(4) - 3(4^2) = 96 - 48 = 48\text{ m}$.`
  },
  {
    id: 'tka-11',
    paket: 'paket-1',
    kategori: 'Fungsi',
    konteks: false,
    kelas: 12,
    tingkat: 'Sedang',
    topik: 'Limit Fungsi Aljabar',
    pertanyaan: String.raw`Nilai dari $\lim_{x \to 3} \frac{x^2 - x - 6}{x^2 - 9}$ adalah ...`,
    pilihan: [
      String.raw`$0$`,
      String.raw`$\frac{1}{2}$`,
      String.raw`$\frac{2}{3}$`,
      String.raw`$\frac{5}{6}$`,
      String.raw`$1$`
    ],
    kunciIndex: 3,
    pembahasan: String.raw`Substitusi langsung $x = 3$ menghasilkan bentuk tak tentu $\frac{0}{0}$. Faktorkan pembilang dan penyebut lalu sederhanakan faktor $(x - 3)$:
$$\lim_{x \to 3} \frac{(x - 3)(x + 2)}{(x - 3)(x + 3)} = \lim_{x \to 3} \frac{x + 2}{x + 3} = \frac{3 + 2}{3 + 3} = \frac{5}{6}$$`
  },
  {
    id: 'tka-12',
    paket: 'paket-1',
    kategori: 'Geometri',
    konteks: true,
    kelas: 10,
    tingkat: 'Mudah',
    topik: 'Perbandingan Trigonometri & Sudut Elevasi',
    pertanyaan: String.raw`Seorang siswa berdiri di tanah datar sejauh $30\text{ m}$ dari kaki sebuah menara. Jika tinggi mata siswa dari permukaan tanah adalah $1{,}6\text{ m}$ dan sudut elevasi pandangan ke puncak menara adalah $30^\circ$, maka tinggi menara seluruhnya adalah ...`,
    pilihan: [
      String.raw`$(10\sqrt{3} + 1{,}6)\text{ m}$`,
      String.raw`$(15\sqrt{3} + 1{,}6)\text{ m}$`,
      String.raw`$(30\sqrt{3} + 1{,}6)\text{ m}$`,
      String.raw`$10\sqrt{3}\text{ m}$`,
      String.raw`$(10\sqrt{2} + 1{,}6)\text{ m}$`
    ],
    kunciIndex: 0,
    pembahasan: String.raw`Selisih tinggi puncak menara dari garis pandang mendatar mata siswa adalah $\Delta h$:
$$\tan 30^\circ = \frac{\Delta h}{30} \implies \Delta h = 30 \times \frac{1}{3}\sqrt{3} = 10\sqrt{3}\text{ m}$$
Tambahkan tinggi mata siswa dari tanah: $h_{\text{menara}} = (10\sqrt{3} + 1{,}6)\text{ m}$.`
  },
  {
    id: 'tka-13',
    paket: 'paket-1',
    kategori: 'Geometri',
    konteks: false,
    kelas: 11,
    tingkat: 'Sedang',
    topik: 'Komposisi Transformasi Geometri',
    pertanyaan: String.raw`Titik $P(4, -2)$ dicerminkan terhadap garis $y = x$, kemudian dilanjutkan dengan translasi oleh $T = \begin{pmatrix} 3 \\ -5 \end{pmatrix}$. Koordinat bayangan akhir titik $P$ adalah ...`,
    pilihan: [
      String.raw`$(7, -7)$`,
      String.raw`$(1, -1)$`,
      String.raw`$(-1, 1)$`,
      String.raw`$(1, -7)$`,
      String.raw`$(-7, 3)$`
    ],
    kunciIndex: 1,
    pembahasan: String.raw`Pencerminan titik $(x, y)$ terhadap garis $y = x$ menukar absis dan ordinat menjadi $(y, x)$, sehingga $P(4, -2) \xrightarrow{M_{y=x}} P'(-2, 4)$.
Selanjutnya ditranslasikan oleh $\begin{pmatrix} 3 \\ -5 \end{pmatrix}$:
$$P'' = (-2 + 3,\; 4 + (-5)) = (1, -1)$$`
  },
  {
    id: 'tka-14',
    paket: 'paket-1',
    kategori: 'Geometri',
    konteks: false,
    kelas: 12,
    tingkat: 'Sedang',
    topik: 'Dimensi Tiga — Jarak Titik ke Garis',
    pertanyaan: String.raw`Diketahui kubus $ABCD.EFGH$ dengan panjang rusuk $6\text{ cm}$. Jarak titik $B$ ke diagonal ruang $AG$ adalah ...`,
    pilihan: [
      String.raw`$2\sqrt{2}\text{ cm}$`,
      String.raw`$2\sqrt{3}\text{ cm}$`,
      String.raw`$3\sqrt{2}\text{ cm}$`,
      String.raw`$2\sqrt{6}\text{ cm}$`,
      String.raw`$3\sqrt{3}\text{ cm}$`
    ],
    kunciIndex: 3,
    pembahasan: String.raw`Perhatikan $\triangle ABG$. Karena rusuk $AB \perp \text{bidang } BCGF$, maka $AB \perp BG$ sehingga $\triangle ABG$ siku-siku di $B$ dengan $AB = 6\text{ cm}$, $BG = 6\sqrt{2}\text{ cm}$, dan $AG = 6\sqrt{3}\text{ cm}$. Dengan kesamaan luas segitiga siku-siku:
$$d(B, AG) = \frac{AB \cdot BG}{AG} = \frac{6 \times 6\sqrt{2}}{6\sqrt{3}} = \frac{6\sqrt{2}}{\sqrt{3}} \cdot \frac{\sqrt{3}}{\sqrt{3}} = 2\sqrt{6}\text{ cm}$$`
  },
  {
    id: 'tka-15',
    paket: 'paket-1',
    kategori: 'Statistika & Peluang',
    konteks: true,
    kelas: 10,
    tingkat: 'Mudah',
    topik: 'Rata-Rata Gabungan',
    pertanyaan: String.raw`Rata-rata nilai ujian matematika dari $28$ siswa di suatu kelas adalah $75$. Setelah nilai dari $2$ siswa yang mengikuti ujian susulan digabungkan, rata-rata seluruh kelas naik menjadi $76$. Rata-rata nilai kedua siswa yang mengikuti ujian susulan tersebut adalah ...`,
    pilihan: [
      String.raw`$80$`,
      String.raw`$84$`,
      String.raw`$86$`,
      String.raw`$88$`,
      String.raw`$90$`
    ],
    kunciIndex: 4,
    pembahasan: String.raw`Jumlah nilai $28$ siswa awal $= 28 \times 75 = 2.100$.
Jumlah nilai seluruh $30$ siswa setelah digabung $= 30 \times 76 = 2.280$.
Jumlah nilai kedua siswa susulan adalah $2.280 - 2.100 = 180$, sehingga rata-rata nilai keduanya adalah $\frac{180}{2} = 90$.`
  },
  {
    id: 'tka-16',
    paket: 'paket-1',
    kategori: 'Statistika & Peluang',
    konteks: true,
    kelas: 12,
    tingkat: 'Sedang',
    topik: 'Kombinasi Bersyarat',
    pertanyaan: String.raw`Dari $7$ kandidat pengurus OSIS yang terdiri atas $4$ siswa putra dan $3$ siswa putri, akan dipilih sebuah tim delegasi beranggotakan $3$ orang. Jika tim tersebut disyaratkan memuat **paling sedikit $2$ siswa putri**, banyaknya susunan tim berbeda yang dapat dibentuk adalah ...`,
    pilihan: [
      String.raw`$12\text{ susunan}$`,
      String.raw`$13\text{ susunan}$`,
      String.raw`$18\text{ susunan}$`,
      String.raw`$22\text{ susunan}$`,
      String.raw`$35\text{ susunan}$`
    ],
    kunciIndex: 1,
    pembahasan: String.raw`Terdapat dua kemungkinan komposisi yang saling lepas:
1. $2$ putri dan $1$ putra: $\binom{3}{2} \times \binom{4}{1} = 3 \times 4 = 12$ susunan.
2. $3$ putri dan $0$ putra: $\binom{3}{3} \times \binom{4}{0} = 1 \times 1 = 1$ susunan.
Total banyaknya tim yang mungkin terbentuk adalah $12 + 1 = 13$ susunan.`
  },
  {
    id: 'tka-17',
    paket: 'paket-1',
    kategori: 'Statistika & Peluang',
    konteks: true,
    kelas: 10,
    tingkat: 'Sedang',
    topik: 'Peluang Pengambilan Sekaligus',
    pertanyaan: String.raw`Sebuah kantong berisi $5$ kelereng merah dan $3$ kelereng biru yang berukuran sama. Apabila diambil $2$ kelereng sekaligus secara acak dari dalam kantong, peluang terambilnya kedua kelereng berwarna **berbeda** adalah ...`,
    pilihan: [
      String.raw`$\frac{15}{56}$`,
      String.raw`$\frac{13}{28}$`,
      String.raw`$\frac{15}{28}$`,
      String.raw`$\frac{5}{8}$`,
      String.raw`$\frac{3}{4}$`
    ],
    kunciIndex: 2,
    pembahasan: String.raw`Banyak seluruh cara mengambil $2$ dari $8$ kelereng adalah $n(S) = \binom{8}{2} = \frac{8 \times 7}{2} = 28$.
Banyak cara terambil $1$ kelereng merah dan $1$ kelereng biru adalah $n(A) = \binom{5}{1} \times \binom{3}{1} = 5 \times 3 = 15$.
Maka peluangnya adalah $P(A) = \frac{15}{28}$.`
  },
  {
    id: 'tka-18',
    paket: 'paket-1',
    kategori: 'Penalaran Matematika',
    konteks: true,
    kelas: 11,
    tingkat: 'Sedang',
    topik: 'Optimasi Program Linear',
    pertanyaan: String.raw`Seorang pembuat roti memiliki persediaan harian $2{,}4\text{ kg}$ tepung terigu dan $1\text{ kg}$ mentega. Satu loyang roti tipe $A$ membutuhkan $150\text{ g}$ tepung dan $50\text{ g}$ mentega, sedangkan satu loyang roti tipe $B$ membutuhkan $100\text{ g}$ tepung dan $50\text{ g}$ mentega. Laba bersih penjualan roti $A$ adalah $\text{Rp}25.000\text{,00}$/loyang dan roti $B$ adalah $\text{Rp}20.000\text{,00}$/loyang. Laba maksimum yang dapat diraih pembuat roti tersebut adalah ...`,
    pilihan: [
      String.raw`$\text{Rp}400.000\text{,00}$`,
      String.raw`$\text{Rp}420.000\text{,00}$`,
      String.raw`$\text{Rp}440.000\text{,00}$`,
      String.raw`$\text{Rp}460.000\text{,00}$`,
      String.raw`$\text{Rp}480.000\text{,00}$`
    ],
    kunciIndex: 2,
    pembahasan: String.raw`Misalkan dibuat $x$ loyang roti $A$ dan $y$ loyang roti $B$ ($x, y \ge 0$). Kendala bahan dalam gram:
- Tepung: $150x + 100y \le 2.400 \iff 3x + 2y \le 48$
- Mentega: $50x + 50y \le 1.000 \iff x + y \le 20$
Titik potong kedua garis batas: substitusikan $y = 20 - x$ ke $3x + 2(20 - x) = 48 \implies x = 8$ dan $y = 12$.
Uji fungsi laba $Z(x, y) = 25.000x + 20.000y$ pada titik-titik pojok:
- $(16, 0) \to 16 \times 25.000 = \text{Rp}400.000\text{,00}$
- $(0, 20) \to 20 \times 20.000 = \text{Rp}400.000\text{,00}$
- $(8, 12) \to 8(25.000) + 12(20.000) = 200.000 + 240.000 = \text{Rp}440.000\text{,00}$ (Maksimum).`
  },
  {
    id: 'tka-19',
    paket: 'paket-1',
    kategori: 'Penalaran Matematika',
    konteks: true,
    kelas: 10,
    tingkat: 'Sulit',
    topik: 'Pemodelan Deret Geometri Tak Hingga',
    pertanyaan: String.raw`Sebuah bola elastis dijatuhkan bebas secara vertikal dari ketinggian $12\text{ m}$ di atas lantai keras. Setiap kali memantul dari lantai, bola mencapai ketinggian $\frac{3}{5}$ dari ketinggian sebelumnya. Panjang seluruh lintasan vertikal yang ditempuh bola sejak dijatuhkan hingga benar-benar berhenti adalah ...`,
    pilihan: [
      String.raw`$30\text{ m}$`,
      String.raw`$36\text{ m}$`,
      String.raw`$42\text{ m}$`,
      String.raw`$45\text{ m}$`,
      String.raw`$48\text{ m}$`
    ],
    kunciIndex: 4,
    pembahasan: String.raw`Lintasan turun membentuk deret geometri tak hingga dengan $a_{\text{turun}} = 12$ dan $r = \frac{3}{5}$:
$$S_{\text{turun}} = \frac{12}{1 - \frac{3}{5}} = \frac{12}{\frac{2}{5}} = 30\text{ m}$$
Lintasan naik dimulai dari pantulan pertama $a_{\text{naik}} = 12 \times \frac{3}{5} = \frac{36}{5}$ dengan $r = \frac{3}{5}$:
$$S_{\text{naik}} = \frac{\frac{36}{5}}{1 - \frac{3}{5}} = \frac{36}{2} = 18\text{ m}$$
Total panjang lintasan adalah $30 + 18 = 48\text{ m}$ (atau langsung $H_0 \frac{1+r}{1-r} = 12 \times \frac{8/5}{2/5} = 48\text{ m}$).`
  },
  {
    id: 'tka-20',
    paket: 'paket-1',
    kategori: 'Penalaran Matematika',
    konteks: true,
    kelas: 12,
    tingkat: 'Sulit',
    topik: 'Optimasi Volume dengan Turunan',
    pertanyaan: String.raw`Selembar karton berbentuk persegi berukuran $24\text{ cm} \times 24\text{ cm}$ akan dibuat menjadi kotak kemasan tanpa tutup dengan cara memotong persegi kecil berukuran $x\text{ cm} \times x\text{ cm}$ di keempat sudutnya, kemudian melipat keempat sisi tegaknya ke atas. Volume maksimum kotak yang dapat dihasilkan adalah ...`,
    pilihan: [
      String.raw`$1.024\text{ cm}^3$`,
      String.raw`$1.000\text{ cm}^3$`,
      String.raw`$960\text{ cm}^3$`,
      String.raw`$864\text{ cm}^3$`,
      String.raw`$768\text{ cm}^3$`
    ],
    kunciIndex: 0,
    pembahasan: String.raw`Setelah keempat pojok dipotong sebesar $x\text{ cm}$ ($0 < x < 12$), panjang dan lebar alas kotak menjadi $(24 - 2x)\text{ cm}$ dengan tinggi $x\text{ cm}$. Fungsi volumenya adalah:
$$V(x) = x(24 - 2x)^2 = 4x(12 - x)^2 = 4x^3 - 96x^2 + 576x$$
Syarat stasioner $V'(x) = 0$:
$$12x^2 - 192x + 576 = 0 \iff 12(x - 4)(x - 12) = 0$$
Untuk $0 < x < 12$, nilai maksimum dicapai pada $x = 4\text{ cm}$, sehingga volume maksimumnya adalah:
$$V(4) = 4 \times (24 - 8)^2 = 4 \times 16^2 = 4 \times 256 = 1.024\text{ cm}^3$$`
  },

  // ===================== PAKET 2 (tka-21 s/d tka-40) =====================
  {
    id: 'tka-21',
    paket: 'paket-2',
    kategori: 'Numerasi',
    konteks: true,
    kelas: 12,
    tingkat: 'Mudah',
    topik: 'Laju Kerja Gabungan',
    pertanyaan: String.raw`Pompa $A$ sendirian mampu mengisi penuh sebuah tandon air kosong dalam waktu $6\text{ jam}$, sedangkan pompa $B$ sendirian memerlukan waktu $12\text{ jam}$ untuk mengisi penuh tandon yang sama. Jika kedua pompa dinyalakan bersama-sama saat tandon kosong, waktu yang diperlukan hingga tandon terisi penuh adalah ...`,
    pilihan: [
      String.raw`$3\text{ jam}$`,
      String.raw`$3{,}5\text{ jam}$`,
      String.raw`$4\text{ jam}$`,
      String.raw`$4{,}5\text{ jam}$`,
      String.raw`$9\text{ jam}$`
    ],
    kunciIndex: 2,
    pembahasan: String.raw`Dalam $1\text{ jam}$, pompa $A$ mengisi $\frac{1}{6}$ bagian tandon dan pompa $B$ mengisi $\frac{1}{12}$ bagian tandon. Laju pengisian gabungan per jam adalah:
$$\frac{1}{t} = \frac{1}{6} + \frac{1}{12} = \frac{2 + 1}{12} = \frac{3}{12} = \frac{1}{4} \implies t = 4\text{ jam}$$`
  },
  {
    id: 'tka-22',
    paket: 'paket-2',
    kategori: 'Numerasi',
    konteks: true,
    kelas: 10,
    tingkat: 'Sedang',
    topik: 'Aplikasi Logaritma (Taraf Intensitas Bunyi)',
    pertanyaan: String.raw`Taraf intensitas bunyi $TI$ (dalam desibel, $\text{dB}$) didefinisikan oleh rumus $TI = 10 \cdot \log\left(\frac{I}{I_0}\right)$ dengan ambang pendengaran $I_0 = 10^{-12}\text{ W/m}^2$. Jika satu unit mesin bubut menghasilkan intensitas bunyi $I = 10^{-5}\text{ W/m}^2$, maka taraf intensitas bunyi di ruang pabrik saat **$100$ unit mesin bubut identik** beroperasi bersamaan adalah ...`,
    pilihan: [
      String.raw`$80\text{ dB}$`,
      String.raw`$90\text{ dB}$`,
      String.raw`$100\text{ dB}$`,
      String.raw`$140\text{ dB}$`,
      String.raw`$170\text{ dB}$`
    ],
    kunciIndex: 1,
    pembahasan: String.raw`Intensitas bunyi gabungan dari $100$ mesin identik adalah $I_{\text{total}} = 100 \times 10^{-5} = 10^2 \times 10^{-5} = 10^{-3}\text{ W/m}^2$.
Substitusikan ke rumus taraf intensitas:
$$TI = 10 \cdot \log\left(\frac{10^{-3}}{10^{-12}}\right) = 10 \cdot \log(10^{9}) = 10 \times 9 = 90\text{ dB}$$`
  },
  {
    id: 'tka-23',
    paket: 'paket-2',
    kategori: 'Numerasi',
    konteks: true,
    kelas: 12,
    tingkat: 'Sulit',
    topik: 'Peluruhan / Penyusutan Harga Aset',
    pertanyaan: String.raw`Nilai jual sebuah kendaraan operasional menyusut sebesar $10\%$ setiap tahun dari nilai pada awal tahun berjalan. Apabila setelah tepat $2$ tahun pemakaian nilai jual kendaraan tersebut menjadi $\text{Rp}202.500.000\text{,00}$, maka harga beli kendaraan tersebut saat masih baru adalah ...`,
    pilihan: [
      String.raw`$\text{Rp}240.000.000\text{,00}$`,
      String.raw`$\text{Rp}243.000.000\text{,00}$`,
      String.raw`$\text{Rp}245.000.000\text{,00}$`,
      String.raw`$\text{Rp}250.000.000\text{,00}$`,
      String.raw`$\text{Rp}255.000.000\text{,00}$`
    ],
    kunciIndex: 3,
    pembahasan: String.raw`Model penyusutan eksponensial: $N_2 = N_0(1 - 0{,}10)^2 = N_0(0{,}9)^2 = 0{,}81\,N_0$.
Substitusikan $N_2 = 202.500.000$:
$$N_0 = \frac{202.500.000}{0{,}81} = \frac{20.250.000.000}{81} = \text{Rp}250.000.000\text{,00}$$`
  },
  {
    id: 'tka-24',
    paket: 'paket-2',
    kategori: 'Aljabar',
    konteks: false,
    kelas: 11,
    tingkat: 'Sedang',
    topik: 'Teorema Sisa Suku Banyak (Polinomial)',
    pertanyaan: String.raw`Diketahui suku banyak $P(x) = 2x^3 - ax^2 + 5x + 6$ habis dibagi oleh $(x - 2)$. Sisa pembagian $P(x)$ oleh $(x + 1)$ adalah ...`,
    pilihan: [
      String.raw`$-9$`,
      String.raw`$-5$`,
      String.raw`$-1$`,
      String.raw`$3$`,
      String.raw`$7$`
    ],
    kunciIndex: 0,
    pembahasan: String.raw`Karena $P(x)$ habis dibagi $(x - 2)$, menurut Teorema Faktor berlaku $P(2) = 0$:
$$2(2)^3 - a(2)^2 + 5(2) + 6 = 0 \implies 16 - 4a + 10 + 6 = 0 \implies 4a = 32 \implies a = 8$$
Dengan demikian $P(x) = 2x^3 - 8x^2 + 5x + 6$. Sisa pembagian $P(x)$ oleh $(x + 1)$ adalah:
$$P(-1) = 2(-1)^3 - 8(-1)^2 + 5(-1) + 6 = -2 - 8 - 5 + 6 = -9$$`
  },
  {
    id: 'tka-25',
    paket: 'paket-2',
    kategori: 'Aljabar',
    konteks: true,
    kelas: 10,
    tingkat: 'Sedang',
    topik: 'Pertidaksamaan Kuadrat Kontekstual',
    pertanyaan: String.raw`Pendapatan harian (dalam ribuan rupiah) seorang perajin keramik saat memproduksi dan menjual habis $x$ unit suvenir dinyatakan oleh $R(x) = 50x - x^2$, sedangkan biaya produksinya adalah $C(x) = 10x + 300$. Agar perajin memperoleh keuntungan bersih positif ($R(x) > C(x)$), banyaknya unit $x$ yang diproduksi harus memenuhi ...`,
    pilihan: [
      String.raw`$x < 10$ atau $x > 30$`,
      String.raw`$10 < x < 30$`,
      String.raw`$15 < x < 25$`,
      String.raw`$5 < x < 60$`,
      String.raw`$10 \le x \le 30$`
    ],
    kunciIndex: 1,
    pembahasan: String.raw`Susun pertidaksamaan keuntungan positif $R(x) > C(x)$:
$$50x - x^2 > 10x + 300 \iff -x^2 + 40x - 300 > 0 \iff x^2 - 40x + 300 < 0$$
Faktorkan bentuk kuadrat tersebut:
$$(x - 10)(x - 30) < 0 \implies 10 < x < 30$$`
  },
  {
    id: 'tka-26',
    paket: 'paket-2',
    kategori: 'Aljabar',
    konteks: true,
    kelas: 11,
    tingkat: 'Sulit',
    topik: 'Pemodelan Matriks & Sistem Linear',
    pertanyaan: String.raw`Dua gerai kue membeli bahan baku dari distributor yang sama. Gerai pertama membeli $4\text{ karung}$ terigu dan $3\text{ ember}$ pasta cokelat seharga $\text{Rp}1.600.000\text{,00}$. Gerai kedua membeli $2\text{ karung}$ terigu dan $5\text{ ember}$ pasta cokelat seharga $\text{Rp}1.500.000\text{,00}$. Selisih harga antara $1\text{ karung}$ terigu dan $1\text{ ember}$ pasta cokelat adalah ...`,
    pilihan: [
      String.raw`$\text{Rp}25.000\text{,00}$`,
      String.raw`$\text{Rp}40.000\text{,00}$`,
      String.raw`$\text{Rp}50.000\text{,00}$`,
      String.raw`$\text{Rp}75.000\text{,00}$`,
      String.raw`$\text{Rp}100.000\text{,00}$`
    ],
    kunciIndex: 2,
    pembahasan: String.raw`Misalkan harga $1$ karung terigu $= t$ dan $1$ ember cokelat $= c$. Sistem persamaannya:
1) $4t + 3c = 1.600.000$
2) $2t + 5c = 1.500.000 \xrightarrow{\times 2} 4t + 10c = 3.000.000$
Kurangkan persamaan (1) dari hasil kali persamaan (2):
$$7c = 1.400.000 \implies c = 200.000$$
Substitusikan ke $2t + 5(200.000) = 1.500.000 \implies 2t = 500.000 \implies t = 250.000$.
Selisih harganya adalah $|250.000 - 200.000| = \text{Rp}50.000\text{,00}$.`
  },
  {
    id: 'tka-27',
    paket: 'paket-2',
    kategori: 'Fungsi',
    konteks: true,
    kelas: 10,
    tingkat: 'Mudah',
    topik: 'Fungsi Eksponensial Pertumbuhan',
    pertanyaan: String.raw`Populasi koloni serangga pada sebidang lahan pengamatan dimodelkan oleh fungsi $P(t) = 400 \cdot (1{,}5)^t$, dengan $t$ menyatakan waktu dalam bulan sejak awal pengamatan. **Pertambahan** jumlah serangga dari awal pengamatan ($t = 0$) hingga akhir bulan ke-$2$ ($t = 2$) adalah ...`,
    pilihan: [
      String.raw`$200\text{ ekor}$`,
      String.raw`$400\text{ ekor}$`,
      String.raw`$450\text{ ekor}$`,
      String.raw`$500\text{ ekor}$`,
      String.raw`$900\text{ ekor}$`
    ],
    kunciIndex: 3,
    pembahasan: String.raw`Populasi awal saat $t = 0$ adalah $P(0) = 400 \cdot (1{,}5)^0 = 400\text{ ekor}$.
Populasi pada akhir bulan ke-$2$ adalah $P(2) = 400 \cdot (1{,}5)^2 = 400 \times 2{,}25 = 900\text{ ekor}$.
Maka pertambahan populasinya adalah $\Delta P = P(2) - P(0) = 900 - 400 = 500\text{ ekor}$.`
  },
  {
    id: 'tka-28',
    paket: 'paket-2',
    kategori: 'Fungsi',
    konteks: false,
    kelas: 12,
    tingkat: 'Sedang',
    topik: 'Turunan & Persamaan Garis Singgung',
    pertanyaan: String.raw`Persamaan garis singgung pada grafik fungsi $f(x) = x^3 - 3x^2 + 4$ di titik yang berabsis $x = 3$ adalah ...`,
    pilihan: [
      String.raw`$y = 9x - 23$`,
      String.raw`$y = 9x - 31$`,
      String.raw`$y = 6x - 14$`,
      String.raw`$y = 9x + 23$`,
      String.raw`$y = 3x - 5$`
    ],
    kunciIndex: 0,
    pembahasan: String.raw`Tentukan ordinat titik singgung saat $x_1 = 3$: $y_1 = f(3) = 3^3 - 3(3^2) + 4 = 27 - 27 + 4 = 4$, sehingga titik singgungnya $(3, 4)$.
Gradien garis singgung diperoleh dari turunan pertama $f'(x) = 3x^2 - 6x$:
$$m = f'(3) = 3(9) - 6(3) = 27 - 18 = 9$$
Persamaan garis singgungnya adalah $y - 4 = 9(x - 3) \iff y = 9x - 23$.`
  },
  {
    id: 'tka-29',
    paket: 'paket-2',
    kategori: 'Fungsi',
    konteks: true,
    kelas: 12,
    tingkat: 'Sulit',
    topik: 'Integral Tentu pada Kinematika',
    pertanyaan: String.raw`Sebuah kereta komuter bergerak lurus meninggalkan stasiun dengan fungsi kecepatan $v(t) = 3t^2 + 2t$ (dalam $\text{m/detik}$) untuk $0 \le t \le 5$. Jarak yang ditempuh kereta tersebut dari $t = 1\text{ detik}$ hingga $t = 4\text{ detik}$ adalah ...`,
    pilihan: [
      String.raw`$63\text{ m}$`,
      String.raw`$75\text{ m}$`,
      String.raw`$78\text{ m}$`,
      String.raw`$80\text{ m}$`,
      String.raw`$82\text{ m}$`
    ],
    kunciIndex: 2,
    pembahasan: String.raw`Karena $v(t) \ge 0$ pada $[1, 4]$, jarak tempuh kereta sama dengan integral tentu fungsi kecepatan:
$$s = \int_{1}^{4} (3t^2 + 2t)\,dt = \left[ t^3 + t^2 \right]_{1}^{4} = (4^3 + 4^2) - (1^3 + 1^2) = (64 + 16) - 2 = 78\text{ m}$$`
  },
  {
    id: 'tka-30',
    paket: 'paket-2',
    kategori: 'Geometri',
    konteks: true,
    kelas: 11,
    tingkat: 'Sedang',
    topik: 'Aturan Cosinus pada Navigasi',
    pertanyaan: String.raw`Dua kapal patroli berangkat pada waktu yang bersamaan dari dermaga $O$. Kapal pertama berlayar lurus dengan kecepatan tetap $10\text{ km/jam}$, sedangkan kapal kedua berlayar lurus dengan kecepatan tetap $16\text{ km/jam}$. Jika lintasan kedua kapal membentuk sudut $60^\circ$, jarak antara kedua kapal setelah berlayar selama $1\text{ jam}$ adalah ...`,
    pilihan: [
      String.raw`$12\text{ km}$`,
      String.raw`$14\text{ km}$`,
      String.raw`$15\text{ km}$`,
      String.raw`$18\text{ km}$`,
      String.raw`$2\sqrt{129}\text{ km}$`
    ],
    kunciIndex: 1,
    pembahasan: String.raw`Setelah $1\text{ jam}$, jarak kedua kapal dari dermaga $O$ masing-masing adalah $a = 10\text{ km}$ dan $b = 16\text{ km}$ dengan sudut apit $\theta = 60^\circ$. Gunakan Aturan Cosinus:
$$c^2 = 10^2 + 16^2 - 2(10)(16)\cos 60^\circ = 100 + 256 - 320\left(\frac{1}{2}\right) = 356 - 160 = 196$$
Maka jarak kedua kapal adalah $c = \sqrt{196} = 14\text{ km}$.`
  },
  {
    id: 'tka-31',
    paket: 'paket-2',
    kategori: 'Geometri',
    konteks: false,
    kelas: 11,
    tingkat: 'Sedang',
    topik: 'Persamaan Lingkaran & Garis Singgung',
    pertanyaan: String.raw`Persamaan lingkaran yang berpusat di titik $P(-2, 3)$ dan menyinggung garis lurus $3x - 4y + 8 = 0$ adalah ...`,
    pilihan: [
      String.raw`$x^2 + y^2 + 4x - 6y + 9 = 0$`,
      String.raw`$x^2 + y^2 - 4x + 6y + 9 = 0$`,
      String.raw`$x^2 + y^2 + 4x - 6y + 11 = 0$`,
      String.raw`$x^2 + y^2 + 4x - 6y - 3 = 0$`,
      String.raw`$x^2 + y^2 - 4x + 6y + 4 = 0$`
    ],
    kunciIndex: 0,
    pembahasan: String.raw`Jari-jari lingkaran $r$ sama dengan jarak tegak lurus pusat $P(-2, 3)$ ke garis singgung $3x - 4y + 8 = 0$:
$$r = \frac{|3(-2) - 4(3) + 8|}{\sqrt{3^2 + (-4)^2}} = \frac{|-6 - 12 + 8|}{5} = \frac{10}{5} = 2$$
Susun persamaan lingkaran berpusat $(-2, 3)$ dengan $r = 2$:
$$(x + 2)^2 + (y - 3)^2 = 2^2 \iff x^2 + 4x + 4 + y^2 - 6y + 9 = 4 \iff x^2 + y^2 + 4x - 6y + 9 = 0$$`
  },
  {
    id: 'tka-32',
    paket: 'paket-2',
    kategori: 'Geometri',
    konteks: false,
    kelas: 11,
    tingkat: 'Sedang',
    topik: 'Hasil Kali Titik & Sudut Antar Vektor',
    pertanyaan: String.raw`Diketahui vektor di ruang $\vec{u} = (2, -1, 2)$ dan $\vec{v} = (4, 2, 4)$. Jika $\theta$ menyatakan sudut antara vektor $\vec{u}$ dan $\vec{v}$, maka nilai $\cos \theta$ adalah ...`,
    pilihan: [
      String.raw`$\frac{1}{3}$`,
      String.raw`$\frac{4}{9}$`,
      String.raw`$\frac{5}{9}$`,
      String.raw`$\frac{2}{3}$`,
      String.raw`$\frac{7}{9}$`
    ],
    kunciIndex: 4,
    pembahasan: String.raw`Hitung panjang masing-masing vektor dan hasil kali titiknya (*dot product*):
$$|\vec{u}| = \sqrt{2^2 + (-1)^2 + 2^2} = \sqrt{9} = 3, \qquad |\vec{v}| = \sqrt{4^2 + 2^2 + 4^2} = \sqrt{36} = 6$$
$$\vec{u} \cdot \vec{v} = (2)(4) + (-1)(2) + (2)(4) = 8 - 2 + 8 = 14$$
Maka $\cos \theta = \frac{\vec{u} \cdot \vec{v}}{|\vec{u}|\,|\vec{v}|} = \frac{14}{3 \times 6} = \frac{14}{18} = \frac{7}{9}$.`
  },
  {
    id: 'tka-33',
    paket: 'paket-2',
    kategori: 'Geometri',
    konteks: true,
    kelas: 12,
    tingkat: 'Sulit',
    topik: 'Dimensi Tiga — Sudut Garis dan Bidang',
    pertanyaan: String.raw`Sebuah instalasi kubah kaca berbentuk limas segiempat beraturan $T.ABCD$ memiliki alas persegi dengan panjang sisi $6\text{ m}$ dan panjang rusuk miring $6\sqrt{2}\text{ m}$. Besar sudut kemiringan antara rusuk miring $TA$ terhadap bidang alas $ABCD$ adalah ...`,
    pilihan: [
      String.raw`$30^\circ$`,
      String.raw`$45^\circ$`,
      String.raw`$60^\circ$`,
      String.raw`$75^\circ$`,
      String.raw`$90^\circ$`
    ],
    kunciIndex: 2,
    pembahasan: String.raw`Misalkan $O$ adalah titik pusat persegi $ABCD$. Proyeksi puncak $T$ pada bidang alas adalah $O$, sehingga sudut antara rusuk $TA$ dan bidang alas $ABCD$ adalah $\alpha = \angle TAO$ pada $\triangle TAO$ yang siku-siku di $O$.
Panjang diagonal alas $AC = 6\sqrt{2}\text{ m}$, sehingga $OA = \frac{1}{2}AC = 3\sqrt{2}\text{ m}$. Dengan $TA = 6\sqrt{2}\text{ m}$:
$$\cos \alpha = \frac{OA}{TA} = \frac{3\sqrt{2}}{6\sqrt{2}} = \frac{1}{2} \implies \alpha = 60^\circ$$`
  },
  {
    id: 'tka-34',
    paket: 'paket-2',
    kategori: 'Statistika & Peluang',
    konteks: true,
    kelas: 10,
    tingkat: 'Sedang',
    topik: 'Simpangan Baku Data Tunggal',
    pertanyaan: String.raw`Hasil pengukuran suhu akhir (dalam $^\circ\text{C}$) dari $5$ tabung uji di laboratorium adalah $22, 24, 25, 26,$ dan $28$. Simpangan baku populasi dari kelima data pengukuran tersebut adalah ...`,
    pilihan: [
      String.raw`$\sqrt{2}^\circ\text{C}$`,
      String.raw`$2^\circ\text{C}$`,
      String.raw`$\sqrt{5}^\circ\text{C}$`,
      String.raw`$2{,}5^\circ\text{C}$`,
      String.raw`$4^\circ\text{C}$`
    ],
    kunciIndex: 1,
    pembahasan: String.raw`Hitung rata-rata data: $\bar{x} = \frac{22 + 24 + 25 + 26 + 28}{5} = \frac{125}{5} = 25^\circ\text{C}$.
Hitung varians populasi ($\sigma^2$):
$$\sigma^2 = \frac{(22 - 25)^2 + (24 - 25)^2 + (25 - 25)^2 + (26 - 25)^2 + (28 - 25)^2}{5} = \frac{9 + 1 + 0 + 1 + 9}{5} = \frac{20}{5} = 4$$
Maka simpangan bakunya adalah $\sigma = \sqrt{4} = 2^\circ\text{C}$.`
  },
  {
    id: 'tka-35',
    paket: 'paket-2',
    kategori: 'Statistika & Peluang',
    konteks: true,
    kelas: 12,
    tingkat: 'Sedang',
    topik: 'Peluang Total & Bersyarat',
    pertanyaan: String.raw`Sebuah pabrik kemasan mengoperasikan dua mesin. Mesin $I$ menghasilkan $60\%$ dari total produksi botol dengan tingkat cacat $2\%$, sedangkan Mesin $II$ menghasilkan $40\%$ sisanya dengan tingkat cacat $5\%$. Jika diambil satu botol secara acak dari gudang penyimpanan gabungan, peluang terpilihnya botol yang **cacat** adalah ...`,
    pilihan: [
      String.raw`$2{,}8\%$`,
      String.raw`$3{,}0\%$`,
      String.raw`$3{,}2\%$`,
      String.raw`$3{,}5\%$`,
      String.raw`$7{,}0\%$`
    ],
    kunciIndex: 2,
    pembahasan: String.raw`Gunakan aturan peluang total untuk kejadian botol cacat ($C$) dari Mesin $I$ ($M_1$) dan Mesin $II$ ($M_2$):
$$P(C) = P(M_1) \cdot P(C \mid M_1) + P(M_2) \cdot P(C \mid M_2)$$
$$P(C) = (0{,}60)(0{,}02) + (0{,}40)(0{,}05) = 0{,}012 + 0{,}020 = 0{,}032 = 3{,}2\%$$`
  },
  {
    id: 'tka-36',
    paket: 'paket-2',
    kategori: 'Statistika & Peluang',
    konteks: true,
    kelas: 12,
    tingkat: 'Sulit',
    topik: 'Distribusi Binomial',
    pertanyaan: String.raw`Dalam latihan lemparan bebas bola basket, peluang seorang pemain berhasil memasukkan bola pada setiap lemparan adalah $\frac{2}{3}$ secara independen. Jika ia melakukan $4$ kali lemparan, peluang ia berhasil memasukkan bola tepat $3$ kali adalah ...`,
    pilihan: [
      String.raw`$\frac{8}{81}$`,
      String.raw`$\frac{16}{81}$`,
      String.raw`$\frac{24}{81}$`,
      String.raw`$\frac{32}{81}$`,
      String.raw`$\frac{48}{81}$`
    ],
    kunciIndex: 3,
    pembahasan: String.raw`Gunakan rumus distribusi binomial dengan $n = 4$, $k = 3$, $p = \frac{2}{3}$, dan $q = 1 - \frac{2}{3} = \frac{1}{3}$:
$$P(X = 3) = \binom{4}{3} \left(\frac{2}{3}\right)^3 \left(\frac{1}{3}\right)^1 = 4 \cdot \frac{8}{27} \cdot \frac{1}{3} = \frac{32}{81}$$`
  },
  {
    id: 'tka-37',
    paket: 'paket-2',
    kategori: 'Penalaran Matematika',
    konteks: true,
    kelas: 10,
    tingkat: 'Sedang',
    topik: 'Fungsi Sepotong-Sepotong (Tarif Bertingkat)',
    pertanyaan: String.raw`Perusahaan daerah air minum menerapkan tarif progresif bulanan: pemakaian $10\text{ m}^3$ pertama dikenai tarif $\text{Rp}4.000\text{,00}/\text{m}^3$, pemakaian $10\text{ m}^3$ berikutnya ($11\text{–}20\text{ m}^3$) dikenai tarif $\text{Rp}6.000\text{,00}/\text{m}^3$, dan pemakaian di atas $20\text{ m}^3$ dikenai tarif $\text{Rp}9.000\text{,00}/\text{m}^3$, ditambah biaya abonemen tetap $\text{Rp}15.000\text{,00}$ per bulan. Jika tagihan keluarga Bu Sari bulan ini tercatat $\text{Rp}178.000\text{,00}$, volume air yang digunakan keluarga Bu Sari adalah ...`,
    pilihan: [
      String.raw`$25\text{ m}^3$`,
      String.raw`$26\text{ m}^3$`,
      String.raw`$27\text{ m}^3$`,
      String.raw`$28\text{ m}^3$`,
      String.raw`$29\text{ m}^3$`
    ],
    kunciIndex: 2,
    pembahasan: String.raw`Kurangi tagihan dengan biaya tetap abonemen: $178.000 - 15.000 = \text{Rp}163.000\text{,00}$.
- Biaya penuh blok I ($10\text{ m}^3$ pertama): $10 \times 4.000 = \text{Rp}40.000\text{,00}$.
- Biaya penuh blok II ($10\text{ m}^3$ kedua): $10 \times 6.000 = \text{Rp}60.000\text{,00}$.
Total biaya untuk $20\text{ m}^3$ pertama adalah $\text{Rp}100.000\text{,00}$. Sisa biaya $\text{Rp}163.000\text{,00} - \text{Rp}100.000\text{,00} = \text{Rp}63.000\text{,00}$ berada di blok III ($\text{Rp}9.000\text{,00}/\text{m}^3$), yakni sebanyak $\frac{63.000}{9.000} = 7\text{ m}^3$.
Jadi, total volume pemakaian air adalah $10 + 10 + 7 = 27\text{ m}^3$.`
  },
  {
    id: 'tka-38',
    paket: 'paket-2',
    kategori: 'Penalaran Matematika',
    konteks: true,
    kelas: 11,
    tingkat: 'Sedang',
    topik: 'Pemodelan Fungsi Trigonometri (Pasang Surut)',
    pertanyaan: String.raw`Kedalaman air laut (dalam meter) di sebuah dermaga dimodelkan oleh fungsi $d(t) = 5 + 2\cos\left(\frac{\pi}{6}t\right)$, dengan $t$ adalah waktu dalam jam sejak pukul $00.00$. Sebuah kapal kargo hanya diizinkan merapat apabila kedalaman air **minimal $6\text{ m}$**. Pada selang waktu pengamatan pukul $00.00$ hingga $06.00$ ($0 \le t \le 6$), lama waktu dermaga aman untuk kapal tersebut merapat adalah ...`,
    pilihan: [
      String.raw`$1\text{ jam}$`,
      String.raw`$2\text{ jam}$`,
      String.raw`$3\text{ jam}$`,
      String.raw`$4\text{ jam}$`,
      String.raw`$5\text{ jam}$`
    ],
    kunciIndex: 1,
    pembahasan: String.raw`Syarat kedalaman aman adalah $d(t) \ge 6$:
$$5 + 2\cos\left(\frac{\pi}{6}t\right) \ge 6 \iff \cos\left(\frac{\pi}{6}t\right) \ge \frac{1}{2}$$
Untuk $0 \le t \le 6$, sudut $\frac{\pi}{6}t$ berada pada selang $[0, \pi]$. Pada selang tersebut, nilai $\cos \alpha \ge \frac{1}{2}$ dipenuhi saat $0 \le \alpha \le \frac{\pi}{3}$:
$$0 \le \frac{\pi}{6}t \le \frac{\pi}{3} \implies 0 \le t \le 2$$
Artinya dermaga aman dari pukul $00.00$ hingga $02.00$, yaitu selama $2\text{ jam}$.`
  },
  {
    id: 'tka-39',
    paket: 'paket-2',
    kategori: 'Penalaran Matematika',
    konteks: true,
    kelas: 12,
    tingkat: 'Sulit',
    topik: 'Luas Daerah Integral & Estimasi Biaya',
    pertanyaan: String.raw`Sebuah taman bunga dirancang pada bidang koordinat (satuan sumbu dalam dekameter, $1\text{ dam} = 10\text{ m}$) yang dibatasi oleh lengkungan jalan setapak $y = 4 - x^2$ dan tepi lurus $y = 0$. Apabila biaya penanaman rumput hias di taman tersebut adalah $\text{Rp}300.000\text{,00}$ per $\text{dam}^2$, total biaya penanaman rumput untuk seluruh area taman adalah ...`,
    pilihan: [
      String.raw`$\text{Rp}1.600.000\text{,00}$`,
      String.raw`$\text{Rp}2.400.000\text{,00}$`,
      String.raw`$\text{Rp}2.800.000\text{,00}$`,
      String.raw`$\text{Rp}3.200.000\text{,00}$`,
      String.raw`$\text{Rp}4.800.000\text{,00}$`
    ],
    kunciIndex: 3,
    pembahasan: String.raw`Cari batas absis perpotongan $y = 4 - x^2$ dengan $y = 0$: $4 - x^2 = 0 \implies x = -2$ dan $x = 2$.
Hitung luas daerah taman menggunakan integral tentu:
$$L = \int_{-2}^{2} (4 - x^2)\,dx = 2\int_{0}^{2} (4 - x^2)\,dx = 2\left[4x - \frac{1}{3}x^3\right]_{0}^{2} = 2\left(8 - \frac{8}{3}\right) = \frac{32}{3}\text{ dam}^2$$
Total biaya penanaman rumput adalah $\frac{32}{3} \times \text{Rp}300.000\text{,00} = \text{Rp}3.200.000\text{,00}$.`
  },
  {
    id: 'tka-40',
    paket: 'paket-2',
    kategori: 'Penalaran Matematika',
    konteks: true,
    kelas: 12,
    tingkat: 'Sulit',
    topik: 'Nilai Harapan & Pengambilan Keputusan',
    pertanyaan: String.raw`Panitia bazar amal sekolah mengadakan permainan roda putar yang terbagi menjadi $10$ juring identik bernomor $1$ sampai $10$ dengan harga tiket $\text{Rp}10.000\text{,00}$ per putaran. Jika panah berhenti di nomor bilangan prima, peserta menerima voucer belanja $\text{Rp}15.000\text{,00}$; jika berhenti di nomor kelipatan $4$, peserta menerima voucer $\text{Rp}10.000\text{,00}$; sedangkan nomor lainnya tidak mendapat voucer. Jika tercatat $200$ putaran tiket terjual, nilai harapan dana bersih yang terkumpul untuk kas amal adalah ...`,
    pilihan: [
      String.raw`$\text{Rp}150.000\text{,00}$`,
      String.raw`$\text{Rp}200.000\text{,00}$`,
      String.raw`$\text{Rp}300.000\text{,00}$`,
      String.raw`$\text{Rp}350.000\text{,00}$`,
      String.raw`$\text{Rp}400.000\text{,00}$`
    ],
    kunciIndex: 4,
    pembahasan: String.raw`Dari nomor $1$ s/d $10$:
- Himpunan nomor prima $= \{2, 3, 5, 7\}$ ($4$ juring, peluang $0{,}4$) $\to$ hadiah $\text{Rp}15.000\text{,00}$.
- Himpunan nomor kelipatan $4 = \{4, 8\}$ ($2$ juring, tidak beririsan dengan prima, peluang $0{,}2$) $\to$ hadiah $\text{Rp}10.000\text{,00}$.
- Nomor lainnya $= \{1, 6, 9, 10\}$ ($4$ juring, peluang $0{,}4$) $\to$ hadiah $\text{Rp}0\text{,00}$.
Nilai harapan hadiah yang dikeluarkan panitia per putaran:
$$E(\text{Hadiah}) = (0{,}4 \times 15.000) + (0{,}2 \times 10.000) + (0{,}4 \times 0) = 6.000 + 2.000 = \text{Rp}8.000\text{,00}$$
Nilai harapan surplus amal per tiket adalah $10.000 - 8.000 = \text{Rp}2.000\text{,00}$, sehingga untuk $200$ putaran nilai harapan dana bersihnya adalah $200 \times \text{Rp}2.000\text{,00} = \text{Rp}400.000\text{,00}$.`
  },
  // ===================== PAKET PENGAYAAN LINTAS 10 TOPIK TKA (tka-41 s/d tka-50) =====================
  {
    id: 'tka-41',
    paket: 'paket-1',
    kategori: 'Persamaan dan Pertidaksamaan',
    konteks: false,
    kelas: 10,
    tingkat: 'Mudah',
    topik: 'Pertidaksamaan Linear Satu Variabel',
    pertanyaan: String.raw`Himpunan penyelesaian dari pertidaksamaan $3(2x - 1) - 8x \ge 5$ untuk $x \in \mathbb{R}$ adalah ...`,
    pilihan: [
      String.raw`$\{x \mid x \le -4\}$`,
      String.raw`$\{x \mid x \ge -4\}$`,
      String.raw`$\{x \mid x \le -1\}$`,
      String.raw`$\{x \mid x \ge 4\}$`,
      String.raw`$\{x \mid x \le 4\}$`
    ],
    kunciIndex: 0,
    pembahasan: String.raw`Jabarkan ruas kiri: $6x - 3 - 8x \ge 5 \implies -2x - 3 \ge 5 \implies -2x \ge 8$.
Bagi kedua ruas dengan $-2$ (tanda pertidaksamaan wajib dibalik): $x \le -4$.`
  },
  {
    id: 'tka-42',
    paket: 'paket-1',
    kategori: 'Barisan dan Deret',
    konteks: true,
    kelas: 10,
    tingkat: 'Sedang',
    topik: 'Deret Aritmetika Kontekstual',
    pertanyaan: String.raw`Gedung pertunjukan seni memiliki $12$ baris kursi. Baris paling depan memuat $18$ kursi, baris kedua memuat $22$ kursi, baris ketiga memuat $26$ kursi, dan seterusnya mengikuti pola barisan aritmetika. Kapasitas total seluruh kursi di gedung tersebut adalah ...`,
    pilihan: [
      String.raw`$440\text{ kursi}$`,
      String.raw`$460\text{ kursi}$`,
      String.raw`$480\text{ kursi}$`,
      String.raw`$504\text{ kursi}$`,
      String.raw`$520\text{ kursi}$`
    ],
    kunciIndex: 2,
    pembahasan: String.raw`Diketahui barisan aritmetika dengan suku pertama $a = 18$, beda $b = 22 - 18 = 4$, dan banyak baris $n = 12$.
Gunakan rumus jumlah $n$ suku pertama deret aritmetika:
$$S_{12} = \frac{12}{2}(2(18) + (12 - 1) \cdot 4) = 6(36 + 44) = 6 \times 80 = 480\text{ kursi}$$`
  },
  {
    id: 'tka-43',
    paket: 'paket-1',
    kategori: 'Barisan dan Deret',
    konteks: true,
    kelas: 10,
    tingkat: 'Sedang',
    topik: 'Deret Geometri Tak Hingga',
    pertanyaan: String.raw`Sebuah bola elastis dijatuhkan tegak lurus dari ketinggian $10\text{ m}$. Setiap kali memantul dari lantai, bola mencapai ketinggian $\frac{3}{5}$ dari ketinggian sebelumnya. Panjang seluruh lintasan vertikal bola hingga berhenti memantul adalah ...`,
    pilihan: [
      String.raw`$25\text{ m}$`,
      String.raw`$30\text{ m}$`,
      String.raw`$35\text{ m}$`,
      String.raw`$40\text{ m}$`,
      String.raw`$45\text{ m}$`
    ],
    kunciIndex: 3,
    pembahasan: String.raw`Untuk bola jatuh bebas dari ketinggian $h_0 = 10\text{ m}$ dengan rasio pantulan $r = \frac{3}{5}$, total lintasan naik dan turun adalah:
$$L_{\text{total}} = h_0 \cdot \frac{1 + r}{1 - r} = 10 \cdot \frac{1 + \frac{3}{5}}{1 - \frac{3}{5}} = 10 \cdot \frac{\frac{8}{5}}{\frac{2}{5}} = 10 \times 4 = 40\text{ m}$$`
  },
  {
    id: 'tka-44',
    paket: 'paket-1',
    kategori: 'Eksponen dan Logaritma',
    konteks: false,
    kelas: 10,
    tingkat: 'Sedang',
    topik: 'Persamaan Eksponen',
    pertanyaan: String.raw`Nilai $x$ yang memenuhi persamaan eksponen $9^{x - 1} = 27^{2 - x}$ adalah ...`,
    pilihan: [
      String.raw`$\frac{6}{5}$`,
      String.raw`$\frac{8}{5}$`,
      String.raw`$2$`,
      String.raw`$\frac{12}{5}$`,
      String.raw`$3$`
    ],
    kunciIndex: 1,
    pembahasan: String.raw`Samakan basis kedua ruas menjadi $3$:
$$(3^2)^{x - 1} = (3^3)^{2 - x} \implies 3^{2x - 2} = 3^{6 - 3x}$$
Samakan pangkatnya: $2x - 2 = 6 - 3x \implies 5x = 8 \implies x = \frac{8}{5}$.`
  },
  {
    id: 'tka-45',
    paket: 'paket-1',
    kategori: 'Trigonometri',
    konteks: true,
    kelas: 10,
    tingkat: 'Mudah',
    topik: 'Perbandingan Trigonometri & Sudut Elevasi',
    pertanyaan: String.raw`Rafi berdiri sejauh $24\text{ m}$ di tanah mendatar dari kaki sebuah menara komunikasi. Ia mengamati puncak menara dengan sudut elevasi $30^\circ$. Jika tinggi mata Rafi dari tanah adalah $1{,}6\text{ m}$, tinggi menara tersebut adalah ...`,
    pilihan: [
      String.raw`$(8\sqrt{3} + 1{,}6)\text{ m}$`,
      String.raw`$(12\sqrt{3} + 1{,}6)\text{ m}$`,
      String.raw`$(16\sqrt{3} + 1{,}6)\text{ m}$`,
      String.raw`$(24\sqrt{3} + 1{,}6)\text{ m}$`,
      String.raw`$(12\sqrt{2} + 1{,}6)\text{ m}$`
    ],
    kunciIndex: 0,
    pembahasan: String.raw`Selisih tinggi puncak menara dari mata Rafi memenuhi $\tan 30^\circ = \frac{\Delta h}{24} \implies \Delta h = 24 \cdot \frac{1}{3}\sqrt{3} = 8\sqrt{3}\text{ m}$.
Maka tinggi total menara dari permukaan tanah adalah $(8\sqrt{3} + 1{,}6)\text{ m}$.`
  },
  {
    id: 'tka-46',
    paket: 'paket-2',
    kategori: 'Trigonometri',
    konteks: false,
    kelas: 11,
    tingkat: 'Sedang',
    topik: 'Aturan Cosinus pada Segitiga',
    pertanyaan: String.raw`Pada $\triangle ABC$, diketahui panjang sisi $AB = 5\text{ cm}$, $AC = 8\text{ cm}$, dan besar $\angle BAC = 60^\circ$. Panjang sisi $BC$ adalah ...`,
    pilihan: [
      String.raw`$6\text{ cm}$`,
      String.raw`$7\text{ cm}$`,
      String.raw`$\sqrt{69}\text{ cm}$`,
      String.raw`$8\text{ cm}$`,
      String.raw`$\sqrt{89}\text{ cm}$`
    ],
    kunciIndex: 1,
    pembahasan: String.raw`Gunakan aturan cosinus:
$$BC^2 = AB^2 + AC^2 - 2 \cdot AB \cdot AC \cdot \cos 60^\circ = 5^2 + 8^2 - 2(5)(8)\left(\frac{1}{2}\right) = 25 + 64 - 40 = 49$$
Diperoleh $BC = \sqrt{49} = 7\text{ cm}$.`
  },
  {
    id: 'tka-47',
    paket: 'paket-2',
    kategori: 'Statistika',
    konteks: true,
    kelas: 11,
    tingkat: 'Sedang',
    topik: 'Rata-Rata Gabungan',
    pertanyaan: String.raw`Rata-rata nilai ujian matematika $28$ siswa di kelas XI-A adalah $78$. Setelah nilai $2$ siswa susulan digabungkan, rata-rata kelas meningkat menjadi $78{,}8$. Rata-rata nilai kedua siswa yang mengikuti ujian susulan tersebut adalah ...`,
    pilihan: [
      String.raw`$86$`,
      String.raw`$88$`,
      String.raw`$90$`,
      String.raw`$92$`,
      String.raw`$94$`
    ],
    kunciIndex: 2,
    pembahasan: String.raw`Jumlah nilai $28$ siswa awal $= 28 \times 78 = 2.184$.
Jumlah nilai $30$ siswa setelah susulan $= 30 \times 78{,}8 = 2.364$.
Jumlah nilai kedua siswa susulan $= 2.364 - 2.184 = 180$, sehingga rata-rata keduanya adalah $\frac{180}{2} = 90$.`
  },
  {
    id: 'tka-48',
    paket: 'paket-2',
    kategori: 'Peluang',
    konteks: true,
    kelas: 11,
    tingkat: 'Sedang',
    topik: 'Kombinasi & Peluang Kejadian',
    pertanyaan: String.raw`Sebuah kotak berisi $5$ bola biru dan $4$ bola kuning. Jika diambil $3$ bola sekaligus secara acak, peluang terambilnya tepat $2$ bola biru dan $1$ bola kuning adalah ...`,
    pilihan: [
      String.raw`$\frac{5}{21}$`,
      String.raw`$\frac{10}{21}$`,
      String.raw`$\frac{11}{21}$`,
      String.raw`$\frac{4}{9}$`,
      String.raw`$\frac{5}{9}$`
    ],
    kunciIndex: 1,
    pembahasan: String.raw`Banyak ruang sampel pengambilan $3$ dari $9$ bola: $n(S) = \binom{9}{3} = \frac{9 \cdot 8 \cdot 7}{3 \cdot 2 \cdot 1} = 84$.
Banyak cara memilih $2$ biru dari $5$ dan $1$ kuning dari $4$: $n(A) = \binom{5}{2} \cdot \binom{4}{1} = 10 \times 4 = 40$.
Maka peluangnya $P(A) = \frac{40}{84} = \frac{10}{21}$.`
  },
  {
    id: 'tka-49',
    paket: 'paket-2',
    kategori: 'Kalkulus',
    konteks: false,
    kelas: 12,
    tingkat: 'Mudah',
    topik: 'Limit Fungsi Aljabar',
    pertanyaan: String.raw`Nilai dari $\lim_{x \to 4} \frac{x^2 - 2x - 8}{x - 4}$ adalah ...`,
    pilihan: [
      String.raw`$2$`,
      String.raw`$4$`,
      String.raw`$6$`,
      String.raw`$8$`,
      String.raw`$10$`
    ],
    kunciIndex: 2,
    pembahasan: String.raw`Faktorkan pembilang: $x^2 - 2x - 8 = (x - 4)(x + 2)$.
$$\lim_{x \to 4} \frac{(x - 4)(x + 2)}{x - 4} = \lim_{x \to 4} (x + 2) = 4 + 2 = 6$$`
  },
  {
    id: 'tka-50',
    paket: 'paket-2',
    kategori: 'Kalkulus',
    konteks: true,
    kelas: 12,
    tingkat: 'Sulit',
    topik: 'Optimasi Turunan Kontekstual',
    pertanyaan: String.raw`Selembar karton persegi panjang memiliki keliling pagar pembatas sebuah kebun mini sepanjang $60\text{ m}$ yang akan dipasang mengelilingi tiga sisi kebun persegi panjang (satu sisi panjang menempel pada tembok bata sehingga tidak memerlukan pagar). Luas maksimum kebun mini yang dapat dipagari adalah ...`,
    pilihan: [
      String.raw`$225\text{ m}^2$`,
      String.raw`$300\text{ m}^2$`,
      String.raw`$400\text{ m}^2$`,
      String.raw`$450\text{ m}^2$`,
      String.raw`$600\text{ m}^2$`
    ],
    kunciIndex: 3,
    pembahasan: String.raw`Misalkan lebar kebun $= x$ (dua sisi tegak lurus tembok) dan panjang sejajar tembok $= y$. Panjang pagar adalah $2x + y = 60 \implies y = 60 - 2x$.
Fungsi luas kebun: $L(x) = x(60 - 2x) = 60x - 2x^2$.
Syarat stasioner $L'(x) = 0 \implies 60 - 4x = 0 \implies x = 15\text{ m}$ dan $y = 60 - 30 = 30\text{ m}$.
Luas maksimum kebun adalah $L(15) = 15 \times 30 = 450\text{ m}^2$.`
  }
];

export const TKA_TOPIC_OPTIONS = [
  { id: 'ALL', label: 'Semua Topik TKA' },
  { id: 'Aljabar', label: 'Aljabar' },
  { id: 'Persamaan dan Pertidaksamaan', label: 'Persamaan & Pertidaksamaan' },
  { id: 'Fungsi', label: 'Fungsi' },
  { id: 'Eksponen dan Logaritma', label: 'Eksponen & Logaritma' },
  { id: 'Barisan dan Deret', label: 'Barisan & Deret' },
  { id: 'Trigonometri', label: 'Trigonometri' },
  { id: 'Geometri', label: 'Geometri' },
  { id: 'Statistika', label: 'Statistika' },
  { id: 'Peluang', label: 'Peluang' },
  { id: 'Kalkulus', label: 'Kalkulus (Limit, Turunan, Integral)' },
  { id: 'Numerasi', label: 'Numerasi & Kontekstual' },
  { id: 'Penalaran Matematika', label: 'Penalaran Matematika' },
];

export function matchQuestionToTopic(q, topicFilter) {
  if (!topicFilter || topicFilter === 'ALL') return true;
  const hay = `${q.kategori || ''} ${q.topik || ''}`.toLowerCase();
  switch (topicFilter) {
    case 'Aljabar':
      return hay.includes('aljabar') || hay.includes('matriks') || hay.includes('polinomial');
    case 'Persamaan dan Pertidaksamaan':
      return hay.includes('persamaan') || hay.includes('pertidaksamaan') || hay.includes('spl');
    case 'Fungsi':
      return hay.includes('fungsi') || hay.includes('komposisi') || hay.includes('invers') || hay.includes('kuadrat');
    case 'Eksponen dan Logaritma':
      return hay.includes('eksponen') || hay.includes('logaritma') || hay.includes('pangkat') || hay.includes('bunga') || hay.includes('pertumbuhan');
    case 'Barisan dan Deret':
      return hay.includes('barisan') || hay.includes('deret') || hay.includes('aritmetika') || hay.includes('geometri tak hingga');
    case 'Trigonometri':
      return hay.includes('trigonometri') || hay.includes('sinus') || hay.includes('cosinus') || hay.includes('elevasi');
    case 'Geometri':
      return hay.includes('geometri') || hay.includes('lingkaran') || hay.includes('vektor') || hay.includes('dimensi') || hay.includes('ruang') || hay.includes('transformasi');
    case 'Statistika':
      return hay.includes('statistika') || hay.includes('rata-rata') || hay.includes('mean') || hay.includes('median') || hay.includes('kuartil') || hay.includes('simpangan');
    case 'Peluang':
      return hay.includes('peluang') || hay.includes('kombinasi') || hay.includes('permutasi') || hay.includes('binomial') || hay.includes('harapan');
    case 'Kalkulus':
      return hay.includes('kalkulus') || hay.includes('limit') || hay.includes('turunan') || hay.includes('integral') || hay.includes('optimasi');
    case 'Numerasi':
      return q.kategori === 'Numerasi' || Boolean(q.konteks);
    case 'Penalaran Matematika':
      return q.kategori === 'Penalaran Matematika' || q.tingkat === 'Sulit';
    default:
      return q.kategori === topicFilter;
  }
}
