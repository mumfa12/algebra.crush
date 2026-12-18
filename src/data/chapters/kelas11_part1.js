const bab1 = {
  id: 'k11-bab1',
  grade: 11,
  gradeCategory: 'INTERMEDIATE',
  chapterNumber: 1,
  title: 'Komposisi Fungsi dan Fungsi Invers',
  subtitle: 'Penggabungan berantai dua atau lebih fungsi serta pembalikan pemetaan fungsi bijektif',
  icon: '🔄',
  color: '#6366f1',
  difficulty: 'Menengah',
  estimatedMinutes: 55,
  isEnrichment: false,
  curriculumNote: 'Materi inti Matematika Umum Fase F (Kelas 11 SMA/SMK) yang sangat sering diujikan pada soal aljabar dan pemodelan TKA.',
  relatedLevelRange: [41, 44],

  pengantar: {
    ringkasan: String.raw`Dalam banyak proses sains, teknologi, maupun ekonomi, suatu keluaran (output) tidak dihasilkan hanya dari satu tahap pemrosesan, melainkan melalui rangkaian beberapa mesin atau aturan pemetaan secara berurutan. Konsep penggabungan berantai dua fungsi atau lebih inilah yang disebut sebagai **komposisi fungsi**. Sebaliknya, ketika kita ingin menelusuri kembali nilai masukan (input) awal dari suatu hasil akhir yang sudah diketahui, kita memerlukan aturan pembalik yang disebut **fungsi invers**.

Penguasaan komposisi dan invers fungsi menjadi jembatan penting menuju fungsi eksponen-logaritma, transformasi geometri, hingga aturan rantai pada kalkulus (turunan fungsi komposisi) di Kelas 12. Dalam Tes Kemampuan Akademik (TKA), topik ini kerap hadir baik dalam bentuk manipulasi aljabar murni maupun pemodelan masalah berantai di kehidupan sehari-hari.`,
    aplikasiNyata: [
      {
        judul: 'Konversi Mata Uang & Biaya Transaksi Berlapis',
        deskripsi: String.raw`Saat membeli barang dari luar negeri, harga dalam Dolar AS dikonversi terlebih dahulu ke Rupiah oleh fungsi kurs $f(x)$, kemudian dikenai pajak impor dan biaya layanan oleh fungsi $g(u)$, sehingga total tagihan langsung dimodelkan oleh fungsi komposisi $(g \circ f)(x)$.`
      },
      {
        judul: 'Enkripsi-Dekripsi Data & Konversi Suhu',
        deskripsi: String.raw`Dalam keamanan siber, pesan asli disandikan menjadi teks terenkripsi menggunakan fungsi bijektif $E(x)$, dan penerima mengembalikannya ke pesan semula memakai fungsi invers $E^{-1}(x)$. Prinsip serupa digunakan saat membalik rumus konversi suhu Celsius ke Fahrenheit dan sebaliknya.`
      }
    ]
  },

  tujuanPembelajaran: [
    String.raw`Memahami pengertian, syarat terdefinisi, dan notasi komposisi dua atau lebih fungsi.`,
    String.raw`Menentukan rumus komposisi fungsi, nilai komposisi pada titik tertentu, serta salah satu fungsi penyusun jika fungsi komposisinya diketahui.`,
    String.raw`Menganalisis sifat-sifat operasi komposisi fungsi (tidak komutatif, asosiatif, dan memiliki fungsi identitas).`,
    String.raw`Menjelaskan syarat fungsi memiliki invers (fungsi bijektif) dan menentukan rumus fungsi invers dari fungsi linear, pecahan linear, maupun kuadrat dengan domain terbatas.`,
    String.raw`Memahami hubungan simetri grafik fungsi dan fungsi inversnya terhadap garis $y = x$ serta menerapkan sifat invers dari komposisi fungsi $(f \circ g)^{-1}(x) = (g^{-1} \circ f^{-1})(x)$.`
  ],

  subbab: [
    {
      id: 'k11-bab1-s1',
      judul: '1. Pengertian, Syarat, dan Notasi Komposisi Fungsi',
      materi: String.raw`Misalkan terdapat dua fungsi $f: A \to B$ dan $g: B \to C$. Jika suatu elemen $x \in A$ dipetakan oleh fungsi $f$ menjadi $f(x) \in B$, kemudian hasilnya langsung dipetakan lagi oleh fungsi $g$ menjadi $g(f(x)) \in C$, maka pemetaan langsung dari $A$ ke $C$ tersebut dinamakan **komposisi fungsi** dan dinotasikan dengan $(g \circ f)(x)$ (dibaca: "$g$ bundaran $f$ dari $x$").

Secara umum, jika $f$ memiliki daerah asal $D_f$ dan daerah hasil $R_f$, sedangkan $g$ memiliki daerah asal $D_g$ dan daerah hasil $R_g$, maka komposisi $(g \circ f)(x) = g(f(x))$ **hanya terdefinisi** apabila irisan antara daerah hasil fungsi pertama ($f$) dan daerah asal fungsi kedua ($g$) tidak kosong, yakni $R_f \cap D_g \neq \emptyset$. Perhatikan urutan pengerjaannya: pada $(g \circ f)(x)$, fungsi yang berada di **sebelah kanan ($f$) dikerjakan terlebih dahulu**, baru hasilnya dimasukkan ke fungsi sebelah kiri ($g$).`,
      rumus: [
        {
          nama: 'Definisi Notasi Komposisi Fungsi',
          formula: String.raw`(f \circ g)(x) = f(g(x)) \quad \text{dan} \quad (g \circ f)(x) = g(f(x))`,
          keterangan: String.raw`Pada $(f \circ g)(x)$, substitusikan seluruh ekspresi $g(x)$ menggantikan variabel $x$ pada fungsi $f$.`
        },
        {
          nama: 'Syarat Terdefinisi Komposisi (g o f)',
          formula: String.raw`R_f \cap D_g \neq \emptyset`,
          keterangan: String.raw`Daerah hasil fungsi dalam ($R_f$) harus memuat minimal satu anggota yang berada di daerah asal fungsi luar ($D_g$).`
        }
      ],
      catatanPenting: String.raw`Jangan tertukar urutan! Pada $(f \circ g)(x)$, fungsi yang bekerja pertama kali pada $x$ adalah $g$, bukan $f$. Ingat jembatan keledai: kerjakan dari **dalam ke luar** pada penulisan $f(g(x))$.`
    },
    {
      id: 'k11-bab1-s2',
      judul: '2. Menentukan Nilai dan Komponen Komposisi Fungsi',
      materi: String.raw`Untuk mencari nilai komposisi pada suatu angka seperti $(f \circ g)(a)$, kita tidak wajib mencari rumus aljabar $(f \circ g)(x)$ terlebih dahulu. Cara tercepat adalah menghitung nilai fungsi dalam $b = g(a)$, lalu mensubstitusikan angka $b$ tersebut ke fungsi luar sehingga diperoleh $f(b)$.

Dalam soal tingkat menengah, sering kali rumus komposisi $(f \circ g)(x)$ sudah diketahui beserta salah satu fungsi penyusunnya, lalu kita diminta mencari fungsi penyusun yang lain:
1. **Jika diketahui $(f \circ g)(x)$ dan fungsi luar $f(x)$**, substitusikan langsung $g(x)$ sebagai variabel input ke dalam rumus $f$, lalu selesaikan persamaan untuk mendapatkan $g(x)$.
2. **Jika diketahui $(f \circ g)(x)$ dan fungsi dalam $g(x)$**, gunakan **metode pemisalan**: misalkan $u = g(x)$, nyatakan $x$ dalam $u$, lalu substitusikan ke $(f \circ g)(x)$ sehingga diperoleh $f(u)$. Terakhir, ganti variabel $u$ kembali menjadi $x$.`,
      rumus: [
        {
          nama: 'Mencari Fungsi Luar dengan Pemisalan',
          formula: String.raw`u = g(x) \implies x = g^{-1}(u) \implies f(u) = (f \circ g)\left(g^{-1}(u)\right)`,
          keterangan: String.raw`Teknik pemisalan variabel perantara $u$ untuk mengekstrak rumus $f(x)$ ketika $(f \circ g)(x)$ dan $g(x)$ diketahui.`
        }
      ],
      catatanPenting: String.raw`Jika soal hanya menanyakan nilai di satu titik seperti $f(5)$ padahal yang diketahui adalah $f(2x + 1) = 6x - 4$, cukup cari pembuat $2x + 1 = 5$ yaitu $x = 2$, sehingga $f(5) = 6(2) - 4 = 8$ tanpa perlu mencari rumus $f(x)$!`
    },
    {
      id: 'k11-bab1-s3',
      judul: '3. Sifat-Sifat Komposisi Fungsi',
      materi: String.raw`Operasi komposisi pada fungsi memiliki kemiripan maupun perbedaan mendasar dibandingkan operasi perkalian bilangan real:
1. **Tidak bersifat komutatif**: Secara umum, $(f \circ g)(x) \neq (g \circ f)(x)$. Contohnya, jika $f(x) = 2x$ dan $g(x) = x + 3$, maka $(f \circ g)(x) = 2(x + 3) = 2x + 6$, sedangkan $(g \circ f)(x) = 2x + 3$.
2. **Bersifat asosiatif**: Untuk tiga fungsi $f, g,$ dan $h$ yang komposisinya terdefinisi, urutan pengelompokan tidak mengubah hasil akhir, yakni $((f \circ g) \circ h)(x) = (f \circ (g \circ h))(x) = f(g(h(x)))$.
3. **Memiliki fungsi identitas**: Terdapat fungsi identitas $I(x) = x$ sedemikian sehingga komposisi fungsi apa pun dengan $I(x)$ akan menghasilkan fungsi itu sendiri.`,
      rumus: [
        {
          nama: 'Sifat Asosiatif Komposisi Tiga Fungsi',
          formula: String.raw`(f \circ (g \circ h))(x) = ((f \circ g) \circ h)(x) = f(g(h(x)))`,
          keterangan: String.raw`Komposisi tiga fungsi dievaluasi berurutan dari kanan ke kiri: hitung $h(x)$, masukkan ke $g$, lalu masukkan ke $f$.`
        },
        {
          nama: 'Sifat Fungsi Identitas I(x) = x',
          formula: String.raw`(f \circ I)(x) = (I \circ f)(x) = f(x)`,
          keterangan: String.raw`Fungsi identitas $I(x) = x$ berperan layaknya angka $1$ pada perkalian.`
        }
      ],
      catatanPenting: String.raw`Meskipun secara umum tidak komutatif, pada kasus khusus tertentu bisa saja $(f \circ g)(x) = (g \circ f)(x)$ terjadi (misalnya ketika $g = f^{-1}$ atau salah satunya adalah fungsi identitas).`
    },
    {
      id: 'k11-bab1-s4',
      judul: '4. Pengertian Fungsi Invers dan Syarat Bijektif',
      materi: String.raw`Jika fungsi $f: A \to B$ memetakan setiap $x \in A$ ke $y \in B$ (ditulis $y = f(x)$), maka relasi pembalik yang memetakan kembali $y \in B$ ke $x \in A$ dinamakan **invers** dari $f$. Namun, tidak semua fungsi memiliki invers yang juga merupakan sebuah fungsi!

Agar relasi invers $f^{-1}: B \to A$ merupakan **fungsi** (disebut **fungsi invers**), fungsi asal $f: A \to B$ wajib memenuhi dua syarat sekaligus:
1. **Injektif (satu-satu)**: Tidak ada dua anggota domain berbeda yang memiliki peta sama ($x_1 \neq x_2 \implies f(x_1) \neq f(x_2)$). Secara grafik, lolos *Uji Garis Horizontal* (garis mendatar memotong grafik paling banyak di satu titik).
2. **Surjektif (onto/pada)**: Setiap anggota kodomain $B$ memiliki pasangan di domain $A$ ($R_f = B$).

Fungsi yang sekaligus injektif dan surjektif disebut **fungsi bijektif (korespondensi satu-satu)**. Ketika fungsi invers $f^{-1}$ ada, daerah asal dan daerah hasilnya saling bertukar: $D_{f^{-1}} = R_f$ dan $R_{f^{-1}} = D_f$.`,
      rumus: [
        {
          nama: 'Ekuivalensi Fungsi dan Fungsi Invers',
          formula: String.raw`y = f(x) \iff x = f^{-1}(y)`,
          keterangan: String.raw`Untuk setiap pasangan terurut: $(a, b) \in f \iff (b, a) \in f^{-1}$.`
        }
      ],
      catatanPenting: String.raw`Notasi $f^{-1}(x)$ dibaca "invers fungsi $f$ dari $x$", **bukan** pangkat negatif atau kebalikan pecahan! Ingat bahwa $f^{-1}(x) \neq \frac{1}{f(x)}$.`
    },
    {
      id: 'k11-bab1-s5',
      judul: '5. Menentukan Rumus Invers Fungsi',
      materi: String.raw`Prosedur baku menentukan rumus fungsi invers $f^{-1}(x)$ dari suatu fungsi bijektif $f(x)$ terdiri atas tiga langkah:
1. Tulis persamaan fungsi sebagai $y = f(x)$.
2. Ubah bentuk aljabar persamaan tersebut sehingga variabel $x$ berdiri sendiri di satu ruas (nyatakan $x$ sebagai fungsi dari $y$, yaitu $x = f^{-1}(y)$).
3. Ganti variabel $x$ menjadi $f^{-1}(x)$ dan variabel $y$ menjadi $x$.

Untuk fungsi kuadrat $f(x) = ax^2 + bx + c$, pada domain seluruh bilangan real fungsi ini tidak injektif karena berbentuk parabola. Agar memiliki fungsi invers, domainnya harus dibatasi pada salah satu cabang monoton saja (di kiri atau di kanan sumbu simetri $x_p = -\frac{b}{2a}$), lalu selesaikan dengan melengkapkan kuadrat sempurna.`,
      rumus: [
        {
          nama: 'Invers Fungsi Linear',
          formula: String.raw`f(x) = ax + b \implies f^{-1}(x) = \frac{x - b}{a}, \quad a \neq 0`,
          keterangan: String.raw`Operasi pengali $a$ dan penambah $b$ dibalik menjadi pengurang $b$ lalu pembagi $a$.`
        },
        {
          nama: 'Invers Fungsi Pecahan Linear (Rasional)',
          formula: String.raw`f(x) = \frac{ax + b}{cx + d} \implies f^{-1}(x) = \frac{-dx + b}{cx - a}, \quad x \neq \frac{a}{c}`,
          keterangan: String.raw`Dengan syarat $ad - bc \neq 0$: posisi $a$ dan $d$ ditukar sekaligus dikalikan tanda negatif, sedangkan $b$ dan $c$ tetap.`
        }
      ],
      catatanPenting: String.raw`Sebelum memakai rumus cepat pecahan linear $f(x) = \frac{ax + b}{cx + d}$, pastikan suku yang memuat $x$ pada pembilang dan penyebut sudah berada di **depan**! Misalnya $\frac{5 - 2x}{3x + 1}$ harus ditulis $\frac{-2x + 5}{3x + 1}$ terlebih dahulu ($a = -2, b = 5, c = 3, d = 1$).`
    },
    {
      id: 'k11-bab1-s6',
      judul: '6. Grafik Fungsi Invers dan Invers dari Komposisi Fungsi',
      materi: String.raw`Secara geometris pada bidang Kartesius, karena setiap titik $(a, b)$ pada grafik $y = f(x)$ berpadanan dengan titik $(b, a)$ pada grafik $y = f^{-1}(x)$, maka **grafik $y = f^{-1}(x)$ merupakan hasil pencerminan (refleksi) grafik $y = f(x)$ terhadap garis lurus $y = x$**. Jika kedua grafik berpotongan pada interval fungsi yang monoton naik, titik potongnya terletak tepat pada garis $y = x$.

Ketika konsep komposisi dan invers digabungkan, berlaku dua sifat fundamental:
1. Komposisi suatu fungsi dengan inversnya sendiri menghasilkan fungsi identitas: $(f \circ f^{-1})(x) = x$ dan $(f^{-1} \circ f)(x) = x$.
2. Invers dari komposisi dua fungsi sama dengan komposisi dari masing-masing inversnya dalam **urutan terbalik** (analog dengan memakai kaus kaki lalu sepatu: saat melepasnya, sepatu harus dilepas lebih dulu baru kaus kaki).`,
      rumus: [
        {
          nama: 'Komposisi Fungsi dengan Inversnya',
          formula: String.raw`(f \circ f^{-1})(x) = (f^{-1} \circ f)(x) = I(x) = x`,
          keterangan: String.raw`Berlaku untuk setiap $x$ pada domain masing-masing fungsi.`
        },
        {
          nama: 'Sifat Invers dari Komposisi Fungsi',
          formula: String.raw`(f \circ g)^{-1}(x) = (g^{-1} \circ f^{-1})(x)`,
          keterangan: String.raw`Perhatikan pembalikan urutan: $(f \circ g)^{-1}$ menjadi $g^{-1} \circ f^{-1}$, dan untuk tiga fungsi $(f \circ g \circ h)^{-1} = h^{-1} \circ g^{-1} \circ f^{-1}$.`
        }
      ],
      catatanPenting: String.raw`Gunakan sifat asosiatif dan identitas untuk menyederhanakan komposisi panjang! Contohnya, $((f \circ g) \circ g^{-1})(x) = (f \circ (g \circ g^{-1}))(x) = (f \circ I)(x) = f(x)$ tanpa perlu menghitung $g^{-1}(x)$ sama sekali.`
    }
  ],

  contohSoal: [
    {
      id: 'k11-bab1-cs1',
      tingkat: 'Mudah',
      judul: 'Menentukan Rumus dan Nilai Komposisi Dua Fungsi',
      soal: String.raw`Diketahui fungsi $f: \mathbb{R} \to \mathbb{R}$ dan $g: \mathbb{R} \to \mathbb{R}$ dengan $f(x) = 3x - 5$ dan $g(x) = x^2 + 2x$. Tentukan rumus $(f \circ g)(x)$ serta nilai dari $(f \circ g)(-2)$.`,
      langkahPembahasan: [
        String.raw`Identifikasi aturan komposisi: $(f \circ g)(x) = f(g(x))$, artinya ekspresi $g(x) = x^2 + 2x$ disubstitusikan ke variabel $x$ pada fungsi $f(x) = 3x - 5$.`,
        String.raw`Hitung rumus aljabarnya: $(f \circ g)(x) = 3(x^2 + 2x) - 5 = 3x^2 + 6x - 5$.`,
        String.raw`Substitusikan $x = -2$ untuk memperoleh nilai fungsi: $(f \circ g)(-2) = 3(-2)^2 + 6(-2) - 5 = 3(4) - 12 - 5 = -5$.`,
        String.raw`Verifikasi menggunakan evaluasi bertahap: $g(-2) = (-2)^2 + 2(-2) = 0$, lalu $f(0) = 3(0) - 5 = -5$ (hasil konsisten).`
      ],
      jawabanAkhir: String.raw`$(f \circ g)(x) = 3x^2 + 6x - 5$ dan $(f \circ g)(-2) = -5$`
    },
    {
      id: 'k11-bab1-cs2',
      tingkat: 'Sedang',
      judul: 'Menentukan Fungsi Penyusun dan Inversnya dari Fungsi Rasional',
      soal: String.raw`Diketahui $(f \circ g)(x) = \frac{6x + 5}{2x - 3}$ untuk $x \neq \frac{3}{2}$ dan $g(x) = 2x + 1$. Tentukan rumus fungsi $f(x)$ dan inversnya $f^{-1}(x)$!`,
      langkahPembahasan: [
        String.raw`Karena diketahui fungsi komposisi $f(g(x))$ dan fungsi dalam $g(x) = 2x + 1$, misalkan $u = 2x + 1$, sehingga diperoleh $2x = u - 1$.`,
        String.raw`Ubah bentuk $(f \circ g)(x)$ agar memuat suku $2x$: $f(2x + 1) = \frac{3(2x) + 5}{(2x) - 3}$.`,
        String.raw`Substitusikan $2x = u - 1$: $f(u) = \frac{3(u - 1) + 5}{(u - 1) - 3} = \frac{3u - 3 + 5}{u - 4} = \frac{3u + 2}{u - 4}$. Ganti $u$ menjadi $x$, diperoleh $f(x) = \frac{3x + 2}{x - 4}$ dengan $x \neq 4$.`,
        String.raw`Cari invers dari $f(x) = \frac{3x + 2}{1x - 4}$ menggunakan rumus invers pecahan linear ($a = 3, b = 2, c = 1, d = -4$): $f^{-1}(x) = \frac{-(-4)x + 2}{1x - 3} = \frac{4x + 2}{x - 3}$ untuk $x \neq 3$.`
      ],
      jawabanAkhir: String.raw`$f(x) = \frac{3x + 2}{x - 4}, x \neq 4$ dan $f^{-1}(x) = \frac{4x + 2}{x - 3}, x \neq 3$`
    },
    {
      id: 'k11-bab1-cs3',
      tingkat: 'Sulit',
      judul: 'Menghitung Nilai Invers dari Komposisi Fungsi',
      soal: String.raw`Diketahui fungsi $f(x) = 2x - 4$ dan $g(x) = \frac{x + 3}{2x - 1}$ dengan $x \neq \frac{1}{2}$. Tentukan nilai dari $(f \circ g)^{-1}(2)$!`,
      langkahPembahasan: [
        String.raw`Gunakan ekuivalensi definisi fungsi invers agar tidak perlu menyusun rumus komposisi yang panjang: misalkan $(f \circ g)^{-1}(2) = k$, maka berlaku $(f \circ g)(k) = 2$ atau $f(g(k)) = 2$.`,
        String.raw`Karena $f(u) = 2u - 4$, persamaan $f(g(k)) = 2$ memberikan $2 \cdot g(k) - 4 = 2 \implies 2 \cdot g(k) = 6 \implies g(k) = 3$.`,
        String.raw`Substitusikan rumus $g(k)$: $\frac{k + 3}{2k - 1} = 3$.`,
        String.raw`Kalikan kedua ruas dengan $(2k - 1)$: $k + 3 = 3(2k - 1) \implies k + 3 = 6k - 3 \implies 5k = 6 \implies k = \frac{6}{5}$.`
      ],
      jawabanAkhir: String.raw`$(f \circ g)^{-1}(2) = \frac{6}{5}$`
    }
  ],

  latihanSoal: [
    {
      id: 'k11-bab1-q1',
      tipe: 'Konseptual',
      tingkat: 'Mudah',
      pertanyaan: String.raw`Diberikan dua fungsi $f: A \to B$ dengan daerah asal $D_f$ serta daerah hasil $R_f$, dan $g: C \to D$ dengan daerah asal $D_g$ serta daerah hasil $R_g$. Syarat perlu dan cukup agar fungsi komposisi $(g \circ f)(x)$ terdefinisi adalah ...`,
      pilihan: [
        String.raw`$D_f \cap R_g \neq \emptyset$`,
        String.raw`$R_f \cap D_g \neq \emptyset$`,
        String.raw`$D_f = D_g$`,
        String.raw`$R_g \subseteq D_f$`,
        String.raw`$R_f \cap R_g = \emptyset$`
      ],
      kunciIndex: 1,
      pembahasan: String.raw`Pada komposisi $(g \circ f)(x) = g(f(x))$, fungsi $f$ bekerja terlebih dahulu menghasilkan nilai di $R_f$, lalu nilai tersebut menjadi masukan bagi fungsi $g$ yang memiliki domain $D_g$. Oleh sebab itu, $(g \circ f)$ terdefinisi jika dan hanya jika irisan daerah hasil $f$ dengan daerah asal $g$ tidak kosong ($R_f \cap D_g \neq \emptyset$).`
    },
    {
      id: 'k11-bab1-q2',
      tipe: 'Prosedural',
      tingkat: 'Mudah',
      pertanyaan: String.raw`Diketahui fungsi $f(x) = 2x + 5$ dan $g(x) = x^2 - 3x + 1$. Nilai dari $(g \circ f)(-1)$ adalah ...`,
      pilihan: [
        String.raw`$-1$`,
        String.raw`$0$`,
        String.raw`$1$`,
        String.raw`$3$`,
        String.raw`$5$`
      ],
      kunciIndex: 2,
      pembahasan: String.raw`Hitung terlebih dahulu nilai fungsi dalam: $f(-1) = 2(-1) + 5 = 3$. Selanjutnya substitusikan hasilnya ke fungsi $g$: $(g \circ f)(-1) = g(f(-1)) = g(3) = 3^2 - 3(3) + 1 = 9 - 9 + 1 = 1$.`
    },
    {
      id: 'k11-bab1-q3',
      tipe: 'Prosedural',
      tingkat: 'Mudah',
      pertanyaan: String.raw`Invers dari fungsi rasional $f(x) = \frac{5x - 3}{2x + 4}$ untuk $x \neq -2$ adalah $f^{-1}(x) = \dots$`,
      pilihan: [
        String.raw`$\frac{4x + 3}{5 - 2x}, \quad x \neq \frac{5}{2}$`,
        String.raw`$\frac{4x - 3}{2x - 5}, \quad x \neq \frac{5}{2}$`,
        String.raw`$\frac{-4x + 3}{2x - 5}, \quad x \neq \frac{5}{2}$`,
        String.raw`$\frac{5x + 3}{4 - 2x}, \quad x \neq 2$`,
        String.raw`$\frac{2x + 4}{5x - 3}, \quad x \neq \frac{3}{5}$`
      ],
      kunciIndex: 0,
      pembahasan: String.raw`Dari $f(x) = \frac{ax + b}{cx + d} = \frac{5x - 3}{2x + 4}$, diketahui $a = 5, b = -3, c = 2, d = 4$. Maka $f^{-1}(x) = \frac{-dx + b}{cx - a} = \frac{-4x - 3}{2x - 5}$. Kalikan pembilang dan penyebut dengan $-1$, diperoleh $f^{-1}(x) = \frac{4x + 3}{5 - 2x}$ dengan syarat penyebut $5 - 2x \neq 0 \iff x \neq \frac{5}{2}$.`
    },
    {
      id: 'k11-bab1-q4',
      tipe: 'Konseptual',
      tingkat: 'Mudah',
      pertanyaan: String.raw`Jika titik $P(3, -7)$ terletak pada grafik suatu fungsi bijektif $y = f(x)$, maka grafik fungsi inversnya $y = f^{-1}(x)$ pasti melalui titik ...`,
      pilihan: [
        String.raw`$(-3, 7)$`,
        String.raw`$(3, 7)$`,
        String.raw`$(7, -3)$`,
        String.raw`$(-7, 3)$`,
        String.raw`$\left(\frac{1}{3}, -\frac{1}{7}\right)$`
      ],
      kunciIndex: 3,
      pembahasan: String.raw`Grafik $y = f^{-1}(x)$ adalah hasil pencerminan grafik $y = f(x)$ terhadap garis $y = x$. Karena titik $(3, -7)$ memenuhi $f(3) = -7$, berdasarkan definisi fungsi invers berlaku $f^{-1}(-7) = 3$, sehingga grafiknya melalui titik $(-7, 3)$.`
    },
    {
      id: 'k11-bab1-q5',
      tipe: 'Prosedural',
      tingkat: 'Sedang',
      pertanyaan: String.raw`Diketahui $f(x) = 3x - 2$ dan $(f \circ g)(x) = 6x^2 - 9x + 7$. Rumus fungsi $g(x)$ adalah ...`,
      pilihan: [
        String.raw`$2x^2 - 3x + 1$`,
        String.raw`$2x^2 - 3x + \frac{5}{3}$`,
        String.raw`$2x^2 - 9x + 9$`,
        String.raw`$3x^2 - 3x + 3$`,
        String.raw`$2x^2 - 3x + 3$`
      ],
      kunciIndex: 4,
      pembahasan: String.raw`Dari definisi komposisi, $(f \circ g)(x) = f(g(x)) = 3 \cdot g(x) - 2$. Samakan dengan ruas kanan: $3 \cdot g(x) - 2 = 6x^2 - 9x + 7 \implies 3 \cdot g(x) = 6x^2 - 9x + 9$. Bagi kedua ruas dengan $3$, diperoleh $g(x) = 2x^2 - 3x + 3$.`
    },
    {
      id: 'k11-bab1-q6',
      tipe: 'Prosedural',
      tingkat: 'Sedang',
      pertanyaan: String.raw`Diketahui $(g \circ f)(x) = 4x^2 + 4x - 5$ dan $f(x) = 2x + 3$. Nilai dari $g(5)$ adalah ...`,
      pilihan: [
        String.raw`$-1$`,
        String.raw`$3$`,
        String.raw`$7$`,
        String.raw`$15$`,
        String.raw`$115$`
      ],
      kunciIndex: 1,
      pembahasan: String.raw`Karena $(g \circ f)(x) = g(f(x)) = g(2x + 3)$, untuk memperoleh $g(5)$ kita cari nilai $x$ yang membuat $2x + 3 = 5 \implies 2x = 2 \implies x = 1$. Substitusikan $x = 1$ ke persamaan komposisi: $g(5) = 4(1)^2 + 4(1) - 5 = 4 + 4 - 5 = 3$.`
    },
    {
      id: 'k11-bab1-q7',
      tipe: 'Kontekstual',
      tingkat: 'Sedang',
      pertanyaan: String.raw`Sebuah pabrik kertas mengolah $x$ ton kayu gelondongan menjadi bubur kertas (pulp) pada Mesin I mengikuti fungsi $p(x) = 0{,}8x - 0{,}5$ (dalam ton). Selanjutnya, Mesin II mengolah $p$ ton pulp menjadi kertas siap kemas mengikuti fungsi $k(p) = 400p - 100$ (dalam rim). Jika pabrik mengolah $10$ ton kayu gelondongan, banyak kertas siap kemas yang dihasilkan adalah ...`,
      pilihan: [
        String.raw`$2.700\text{ rim}$`,
        String.raw`$2.800\text{ rim}$`,
        String.raw`$2.900\text{ rim}$`,
        String.raw`$3.000\text{ rim}$`,
        String.raw`$3.100\text{ rim}$`
      ],
      kunciIndex: 2,
      pembahasan: String.raw`Proses produksi berurutan dimodelkan oleh komposisi $(k \circ p)(x) = k(p(x))$. Untuk $x = 10$ ton kayu, Mesin I menghasilkan pulp sebanyak $p(10) = 0{,}8(10) - 0{,}5 = 8 - 0{,}5 = 7{,}5\text{ ton}$. Kemudian Mesin II menghasilkan kertas sebanyak $k(7{,}5) = 400(7{,}5) - 100 = 3.000 - 100 = 2.900\text{ rim}$.`
    },
    {
      id: 'k11-bab1-q8',
      tipe: 'Penalaran',
      tingkat: 'Sedang',
      pertanyaan: String.raw`Fungsi kuadrat $f(x) = x^2 - 6x + 11$ didefinisikan pada domain terbatas $D_f = \{x \in \mathbb{R} \mid x \ge 3\}$ agar bersifat bijektif pada daerah hasilnya. Rumus fungsi invers $f^{-1}(x)$ beserta domainnya adalah ...`,
      pilihan: [
        String.raw`$f^{-1}(x) = 3 + \sqrt{x - 2}$ dengan domain $x \ge 2$`,
        String.raw`$f^{-1}(x) = 3 - \sqrt{x - 2}$ dengan domain $x \ge 2$`,
        String.raw`$f^{-1}(x) = 3 + \sqrt{x + 2}$ dengan domain $x \ge -2$`,
        String.raw`$f^{-1}(x) = -3 + \sqrt{x - 2}$ dengan domain $x \ge 2$`,
        String.raw`$f^{-1}(x) = 3 + \sqrt{x - 11}$ dengan domain $x \ge 11$`
      ],
      kunciIndex: 0,
      pembahasan: String.raw`Ubah ke bentuk kuadrat sempurna: $y = x^2 - 6x + 11 = (x - 3)^2 + 2$. Karena $x \ge 3$, maka $(x - 3) \ge 0$ dan $y \ge 2$, sehingga daerah hasil $f$ (yang menjadi domain $f^{-1}$) adalah $x \ge 2$. Selesaikan untuk $x$: $(x - 3)^2 = y - 2 \implies x - 3 = +\sqrt{y - 2}$ (diambil akar positif karena $x - 3 \ge 0$), sehingga $x = 3 + \sqrt{y - 2}$. Jadi $f^{-1}(x) = 3 + \sqrt{x - 2}$ untuk $x \ge 2$.`
    },
    {
      id: 'k11-bab1-q9',
      tipe: 'Penalaran',
      tingkat: 'Sulit',
      pertanyaan: String.raw`Diketahui $f^{-1}(x - 1) = \frac{2x + 1}{x - 3}$ untuk $x \neq 3$ dan $g(x) = 3x - 2$. Nilai dari $(f \circ g)(2)$ adalah ...`,
      pilihan: [
        String.raw`$\frac{7}{2}$`,
        String.raw`$4$`,
        String.raw`$\frac{9}{2}$`,
        String.raw`$\frac{11}{2}$`,
        String.raw`$\frac{13}{2}$`
      ],
      kunciIndex: 3,
      pembahasan: String.raw`Pertama, hitung $g(2) = 3(2) - 2 = 4$, sehingga $(f \circ g)(2) = f(4)$. Misalkan $f(4) = m$, maka menurut sifat invers berlaku $f^{-1}(m) = 4$. Dari persamaan $f^{-1}(x - 1) = \frac{2x + 1}{x - 3}$, kita cari nilai $x$ yang membuat ruas kanan bernilai $4$: $\frac{2x + 1}{x - 3} = 4 \implies 2x + 1 = 4x - 12 \implies 2x = 13 \implies x = \frac{13}{2}$. Substitusikan $x = \frac{13}{2}$ ke argumen $f^{-1}(x - 1)$: diperoleh $m = x - 1 = \frac{13}{2} - 1 = \frac{11}{2}$.`
    },
    {
      id: 'k11-bab1-q10',
      tipe: 'Kontekstual',
      tingkat: 'Sulit',
      pertanyaan: String.raw`Sebuah toko elektronik menawarkan dua promo yang dapat digabung untuk pembelian laptop seharga $\text{Rp}8.000.000$: voucher potongan langsung $\text{Rp}200.000$ dengan fungsi $v(x) = x - 200.000$ dan diskon $15\%$ dengan fungsi $d(x) = 0{,}85x$. Pernyataan yang benar mengenai urutan penerapan promo adalah ...`,
      pilihan: [
        String.raw`Urutan promo tidak berpengaruh karena komposisi fungsi bersifat komutatif, harga akhir keduanya $\text{Rp}6.600.000$.`,
        String.raw`Potongan voucher dulu baru diskon $15\%$ yaitu $(d \circ v)(x)$ lebih murah $\text{Rp}30.000$, dengan harga akhir $\text{Rp}6.600.000$.`,
        String.raw`Potongan voucher dulu baru diskon $15\%$ yaitu $(d \circ v)(x)$ lebih murah $\text{Rp}200.000$, dengan harga akhir $\text{Rp}6.630.000$.`,
        String.raw`Diskon $15\%$ dulu baru potongan voucher yaitu $(v \circ d)(x)$ lebih mahal $\text{Rp}30.000$, dengan harga akhir $\text{Rp}6.630.000$.`,
        String.raw`Diskon $15\%$ dulu baru potongan voucher yaitu $(v \circ d)(x)$ lebih menguntungkan pembeli karena harga akhirnya $\text{Rp}6.600.000$ (lebih hemat $\text{Rp}30.000$).`
      ],
      kunciIndex: 4,
      pembahasan: String.raw`Bandingkan kedua urutan komposisi untuk $x = 8.000.000$:
1) Diskon $15\%$ dulu, baru potong voucher: $(v \circ d)(8.000.000) = 0{,}85(8.000.000) - 200.000 = 6.800.000 - 200.000 = \text{Rp}6.600.000$.
2) Potong voucher dulu, baru diskon $15\%$: $(d \circ v)(8.000.000) = 0{,}85(8.000.000 - 200.000) = 0{,}85(7.800.000) = \text{Rp}6.630.000$.
Terlihat bahwa $(v \circ d)(x)$ lebih menguntungkan pembeli dengan harga akhir $\text{Rp}6.600.000$ (selisih hemat $\text{Rp}30.000$).`
    }
  ],

  rangkuman: [
    {
      judul: 'Komposisi Fungsi & Syaratnya',
      poin: String.raw`Komposisi $(f \circ g)(x)$ menggabungkan pemetaan $g$ dilanjutkan oleh $f$, terdefinisi jika $R_g \cap D_f \neq \emptyset$. Operasi ini bersifat asosiatif tetapi tidak komutatif.`,
      rumusKunci: String.raw`(f \circ g)(x) = f(g(x)) \neq (g \circ f)(x)`
    },
    {
      judul: 'Syarat & Rumus Cepat Fungsi Invers',
      poin: String.raw`Fungsi $f$ memiliki fungsi invers $f^{-1}$ jika dan hanya jika $f$ bijektif (satu-satu dan pada). Grafiknya simetris terhadap garis $y = x$.`,
      rumusKunci: String.raw`f(x) = \frac{ax + b}{cx + d} \implies f^{-1}(x) = \frac{-dx + b}{cx - a}`
    },
    {
      judul: 'Invers dari Komposisi Fungsi',
      poin: String.raw`Invers dari suatu komposisi fungsi membalik urutan komposisi masing-masing fungsi invers penyusunnya.`,
      rumusKunci: String.raw`(f \circ g)^{-1}(x) = (g^{-1} \circ f^{-1})(x)`
    }
  ]
};

const bab2 = {
  id: 'k11-bab2',
  grade: 11,
  gradeCategory: 'INTERMEDIATE',
  chapterNumber: 2,
  title: 'Fungsi Kuadrat Lanjutan',
  subtitle: 'Analisis mendalam parabola, transformasi grafik, sifat akar, dan optimasi nilai ekstrem',
  icon: '🎢',
  color: '#ec4899',
  difficulty: 'Menengah',
  estimatedMinutes: 55,
  isEnrichment: false,
  curriculumNote: 'Materi pendalaman Aljabar & Fungsi Kelas 11 SMA/SMK yang krusial untuk soal penalaran grafik dan optimasi kontekstual TKA.',
  relatedLevelRange: [45, 48],

  pengantar: {
    ringkasan: String.raw`Setelah mengenal dasar persamaan dan fungsi kuadrat di Kelas 10, pada tingkat menengah ini kita memperdalam analisis analitik terhadap kurva **parabola** $f(x) = ax^2 + bx + c$. Kita tidak lagi sekadar menggambar grafik dari tabel titik, melainkan membaca seluruh perilaku kurva langsung dari tanda koefisiennya, menggeser dan mencerminkan parabola melalui transformasi fungsi, hingga merumuskan kondisi definit ketika kurva melayang sepenuhnya di atas atau di bawah sumbu-$X$.

Kemampuan memodelkan besaran nyata ke dalam bentuk kuadrat untuk menemukan **nilai maksimum atau minimum** (optimasi tanpa kalkulus) merupakan salah satu tipe soal cerita favorit dalam TKA. Konsep ini juga menjadi fondasi langsung dalam menganalisis fungsi turunan dari polinomial berderajat tiga di Kelas 12.`,
    aplikasiNyata: [
      {
        judul: 'Optimasi Harga & Pendapatan Maksimum Bisnis',
        deskripsi: String.raw`Ketika kenaikan harga tiket atau produk menurunkan jumlah pembeli secara linear, total pendapatan $R(x) = \text{Harga} \times \text{Kuantitas}$ membentuk fungsi kuadrat terbuka ke bawah yang titik puncaknya menunjukkan strategi harga paling menguntungkan.`
      },
      {
        judul: 'Desain Jembatan Gantung, Reflektor, dan Gerak Proyektil',
        deskripsi: String.raw`Kabel utama jembatan gantung, cermin lampu sorot atau antena parabola, serta lintasan bola basket atau roket air di bawah pengaruh gravitasi semuanya mengikuti geometri kurva fungsi kuadrat.`
      }
    ]
  },

  tujuanPembelajaran: [
    String.raw`Mengidentifikasi karakteristik grafik fungsi kuadrat berdasarkan tanda koefisien $a, b, c$ dan nilai diskriminan $D$.`,
    String.raw`Menentukan sumbu simetri, titik puncak, nilai maksimum/minimum, serta syarat definit positif dan definit negatif.`,
    String.raw`Menentukan persamaan parabola baru hasil transformasi geometri (translasi, refleksi, dan dilatasi).`,
    String.raw`Menyusun persamaan fungsi kuadrat dari berbagai informasi titik pada grafik serta menerapkan hubungan akar dan koefisien.`,
    String.raw`Menyelesaikan masalah optimasi kontekstual menggunakan konsep titik ekstrem fungsi kuadrat.`
  ],

  subbab: [
    {
      id: 'k11-bab2-s1',
      judul: '1. Karakteristik Grafik Fungsi Kuadrat',
      materi: String.raw`Bentuk umum fungsi kuadrat adalah $f(x) = ax^2 + bx + c$ dengan $a, b, c \in \mathbb{R}$ dan $a \neq 0$. Grafik fungsi kuadrat berupa kurva mulus simetris yang disebut **parabola**, di mana setiap koefisien mengendalikan ciri visual tertentu:
1. **Koefisien $a$ (arah bukaan & kelebaran)**: Jika $a > 0$, parabola terbuka ke atas (memiliki titik puncak minimum). Jika $a < 0$, parabola terbuka ke bawah (memiliki titik puncak maksimum). Semakin besar nilai $|a|$, bukaan parabola semakin sempit/curam.
2. **Koefisien $b$ (posisi sumbu simetri terhadap sumbu-$Y$)**: Bersama $a$ menentukan letak sumbu simetri $x_p = -\frac{b}{2a}$. Jika $a$ dan $b$ bertanda sama ($ab > 0$), puncak berada di **kiri** sumbu-$Y$ ($x_p < 0$). Jika $a$ dan $b$ berbeda tanda ($ab < 0$), puncak berada di **kanan** sumbu-$Y$ ($x_p > 0$). Jika $b = 0$, puncak tepat berada pada sumbu-$Y$.
3. **Konstanta $c$ (titik potong sumbu-$Y$)**: Karena $f(0) = c$, grafik memotong sumbu-$Y$ di titik $(0, c)$.`,
      rumus: [
        {
          nama: 'Bentuk Umum dan Bentuk Titik Puncak (Vertex Form)',
          formula: String.raw`f(x) = ax^2 + bx + c = a(x - x_p)^2 + y_p`,
          keterangan: String.raw`Dengan $(x_p, y_p)$ adalah koordinat titik puncak (titik balik) parabola.`
        }
      ],
      catatanPenting: String.raw`Ingat aturan cepat **"Sama Kiri, Beda Kanan"** untuk tanda $a$ dan $b$: jika tanda $a$ dan $b$ sama, puncak parabola berada di sebelah kiri sumbu-$Y$; jika tandanya berbeda, puncak berada di sebelah kanan sumbu-$Y$.`
    },
    {
      id: 'k11-bab2-s2',
      judul: '2. Diskriminan dan Kedudukan Parabola terhadap Sumbu-X',
      materi: String.raw`Besaran **diskriminan** $D = b^2 - 4ac$ menentukan banyaknya titik potong grafik $y = f(x)$ terhadap sumbu-$X$ (yakni banyaknya akar real persamaan $ax^2 + bx + c = 0$):
- **$D > 0$**: Parabola **memotong** sumbu-$X$ di dua titik berbeda.
- **$D = 0$**: Parabola **menyinggung** sumbu-$X$ tepat di satu titik (titik puncaknya menempel pada sumbu-$X$).
- **$D < 0$**: Parabola **tidak memotong maupun menyinggung** sumbu-$X$.

Kasus $D < 0$ melahirkan dua kondisi istimewa yang sangat sering diujikan:
1. **Definit Positif** ($f(x) > 0$ untuk setiap $x \in \mathbb{R}$): Seluruh kurva melayang di atas sumbu-$X$, syaratnya **$a > 0$ dan $D < 0$**.
2. **Definit Negatif** ($f(x) < 0$ untuk setiap $x \in \mathbb{R}$): Seluruh kurva berada di bawah sumbu-$X$, syaratnya **$a < 0$ dan $D < 0$**.`,
      rumus: [
        {
          nama: 'Rumus Diskriminan',
          formula: String.raw`D = b^2 - 4ac`,
          keterangan: String.raw`Pembeda sifat perpotongan parabola dengan garis $y = 0$ (sumbu-$X$).`
        },
        {
          nama: 'Syarat Definit Positif & Definit Negatif',
          formula: String.raw`\text{Definit Positif: } a > 0 \land D < 0 \qquad \text{Definit Negatif: } a < 0 \land D < 0`,
          keterangan: String.raw`Memastikan nilai fungsi selalu bertanda sama (selalu positif atau selalu negatif) untuk semua bilangan real $x$.`
        }
      ],
      catatanPenting: String.raw`Hati-hati membaca kalimat soal! Jika disebutkan "selalu berada di atas sumbu-$X$" maka gunakan $D < 0$, tetapi jika disebutkan "tidak pernah berada di bawah sumbu-$X$" ($f(x) \ge 0$), parabola masih boleh menyinggung sumbu-$X$ sehingga syaratnya $a > 0$ dan $D \le 0$.`
    },
    {
      id: 'k11-bab2-s3',
      judul: '3. Sumbu Simetri serta Nilai Maksimum dan Minimum',
      materi: String.raw`Garis vertikal $x = x_p$ yang membelah parabola menjadi dua bagian simetris disebut **sumbu simetri**. Nilai fungsi pada sumbu simetri, yakni $y_p = f(x_p)$, merupakan **nilai ekstrem** (nilai minimum jika $a > 0$, atau nilai maksimum jika $a < 0$).

Apabila fungsi kuadrat dibatasi pada suatu interval tertutup $p \le x \le q$, maka nilai maksimum dan minimumnya harus dicek tidak hanya di titik puncak $x_p$ (jika $x_p$ masuk ke dalam interval $[p, q]$), tetapi juga pada kedua ujung batas interval yaitu $f(p)$ dan $f(q)$.`,
      rumus: [
        {
          nama: 'Koordinat Titik Puncak / Titik Ekstrem',
          formula: String.raw`\left(x_p, y_p\right) = \left(-\frac{b}{2a}, -\frac{b^2 - 4ac}{4a}\right) = \left(-\frac{b}{2a}, -\frac{D}{4a}\right)`,
          keterangan: String.raw`$x_p$ adalah pembuat nilai ekstrem (sumbu simetri), sedangkan $y_p$ adalah besar nilai maksimum atau minimumnya.`
        }
      ],
      catatanPenting: String.raw`Dalam praktiknya, setelah menemukan angka $x_p = -\frac{b}{2a}$, jauh lebih cepat dan minim salah hitung jika kita langsung mensubstitusikan $y_p = f(x_p)$ daripada menghafal dan menghitung $-\frac{D}{4a}$!`
    },
    {
      id: 'k11-bab2-s4',
      judul: '4. Transformasi Grafik Fungsi Kuadrat',
      materi: String.raw`Sebuah parabola $y = f(x)$ dapat digeser, dicerminkan, maupun diregangkan untuk menghasilkan parabola baru $y = g(x)$:
1. **Translasi (Pergeseran)**: Menggeser grafik sejauh $h$ satuan secara horizontal ($h > 0$ ke kanan, $h < 0$ ke kiri) dan $k$ satuan secara vertikal ($k > 0$ ke atas, $k < 0$ ke bawah) mengubah persamaan menjadi $y = f(x - h) + k$, dan menggeser titik puncak dari $(x_p, y_p)$ ke $(x_p + h, y_p + k)$.
2. **Refleksi (Pencerminan)**:
   - Terhadap sumbu-$X$: $y = -f(x)$ (tanda seluruh suku $f(x)$ dikalikan $-1$).
   - Terhadap sumbu-$Y$: $y = f(-x)$ (ganti setiap $x$ dengan $-x$).
3. **Dilatasi Vertikal**: Peregangan/penyusutan searah sumbu-$Y$ dengan faktor skala $m > 0$ menghasilkan $y = m \cdot f(x)$.`,
      rumus: [
        {
          nama: 'Translasi Grafik Sejauh (h, k)',
          formula: String.raw`y = f(x) \xrightarrow{T(h, k)} y' = f(x - h) + k`,
          keterangan: String.raw`Pergeseran ke kanan sejauh $h > 0$ justru ditulis $(x - h)$, sedangkan ke kiri sejauh $h$ ditulis $(x + h)$.`
        },
        {
          nama: 'Refleksi terhadap Sumbu Koordinat',
          formula: String.raw`\text{Sb-}X: y = -f(x) \qquad \text{Sb-}Y: y = f(-x)`,
          keterangan: String.raw`Pada $f(x) = ax^2 + bx + c$, refleksi terhadap sumbu-$Y$ hanya mengubah tanda koefisien $b$ menjadi $ax^2 - bx + c$.`
        }
      ],
      catatanPenting: String.raw`Trik anti-keliru untuk translasi parabola: ubah dulu $f(x)$ ke bentuk puncak $a(x - x_p)^2 + y_p$, tambahkan pergeseran langsung ke koordinat puncaknya menjadi $(x_p + h, y_p + k)$, sedangkan nilai $a$ tetap tidak berubah!`
    },
    {
      id: 'k11-bab2-s5',
      judul: '5. Menentukan Persamaan Fungsi Kuadrat & Hubungan Akar-Koefisien',
      materi: String.raw`Pemilihan rumus penyusun persamaan fungsi kuadrat disesuaikan dengan informasi titik yang diberikan:
1. **Diketahui titik puncak $(x_p, y_p)$ dan 1 titik lain**: gunakan $f(x) = a(x - x_p)^2 + y_p$.
2. **Diketahui 2 titik potong sumbu-$X$ yakni $(x_1, 0), (x_2, 0)$ dan 1 titik lain**: gunakan $f(x) = a(x - x_1)(x - x_2)$.
3. **Diketahui 3 titik sembarang**: substitusikan ketiga titik ke $f(x) = ax^2 + bx + c$ lalu selesaikan SPLTV untuk mencari $a, b,$ dan $c$.

Selain itu, jika $x_1$ dan $x_2$ adalah pembuat nol (akar-akar) dari $f(x) = ax^2 + bx + c$, hubungan Vieta memungkinkan kita menghitung jumlah, hasil kali, maupun jarak kedua titik potong sumbu-$X$ tanpa perlu memfaktorkan persamaan.`,
      rumus: [
        {
          nama: 'Menyusun Fungsi Kuadrat dari Titik Potong Sumbu-X',
          formula: String.raw`f(x) = a(x - x_1)(x - x_2)`,
          keterangan: String.raw`Nilai $a$ diperoleh dengan mensubstitusikan satu titik tambahan $(x_0, y_0)$ yang dilalui kurva.`
        },
        {
          nama: 'Hubungan Akar dan Koefisien (Rumus Vieta & Jarak Akar)',
          formula: String.raw`x_1 + x_2 = -\frac{b}{a}, \qquad x_1 x_2 = \frac{c}{a}, \qquad |x_1 - x_2| = \frac{\sqrt{D}}{|a|}`,
          keterangan: String.raw`Besaran $|x_1 - x_2|$ secara geometris menyatakan jarak antara kedua titik potong parabola pada sumbu-$X$.`
        }
      ],
      catatanPenting: String.raw`Sumbu simetri selalu berada tepat di tengah-tengah kedua titik potong sumbu-$X$: $x_p = \frac{x_1 + x_2}{2}$. Fakta simetri ini sering mempercepat pengerjaan soal grafik secara drastis.`
    },
    {
      id: 'k11-bab2-s6',
      judul: '6. Penerapan Fungsi Kuadrat dalam Optimasi Kontekstual',
      materi: String.raw`Langkah sistematis menyelesaikan masalah maksimum/minimum kontekstual dengan fungsi kuadrat:
1. **Tetapkan variabel keputusan $x$** (misalnya lebar taman, banyaknya kenaikan harga, atau waktu tempuh $t$).
2. **Susun fungsi sasaran $f(x)$** yang ingin dimaksimumkan atau diminimumkan (luas, pendapatan, keuntungan, biaya, atau ketinggian) dengan mensubstitusikan kendala yang diketahui sehingga hanya bergantung pada satu variabel $x$ dalam bentuk kuadrat $ax^2 + bx + c$.
3. **Pastikan tanda $a$ sesuai** ($a < 0$ untuk masalah maksimum, $a > 0$ untuk masalah minimum), lalu hitung pembuat ekstrem $x_p = -\frac{b}{2a}$ dan nilai optimalnya $y_p = f(x_p)$.`,
      rumus: [
        {
          nama: 'Model Pendapatan dengan Perubahan Harga Linear',
          formula: String.raw`R(x) = (H_0 + p \cdot x)(Q_0 - q \cdot x)`,
          keterangan: String.raw`$H_0$ tarif awal, $Q_0$ jumlah pelanggan awal, dan setiap $x$ kali kenaikan harga sebesar $p$ mengurangi pelanggan sebanyak $q$.`
        }
      ],
      catatanPenting: String.raw`Selalu periksa kembali apa yang ditanyakan soal pada langkah terakhir: apakah soal menanyakan nilai $x_p$ (misalnya ukuran sisi atau tarif tiket optimal) ataukah nilai $y_p$ (besar luas maksimum atau total pendapatan maksimum)!`
    }
  ],

  contohSoal: [
    {
      id: 'k11-bab2-cs1',
      tingkat: 'Mudah',
      judul: 'Menyusun Fungsi Kuadrat dari Titik Puncak dan Menentukan Titik Potong Sumbu-X',
      soal: String.raw`Suatu parabola memiliki titik puncak di $P(2, -9)$ dan melalui titik $(0, -5)$. Tentukan persamaan fungsi kuadrat tersebut beserta koordinat titik-titik potongnya terhadap sumbu-$X$!`,
      langkahPembahasan: [
        String.raw`Gunakan rumus fungsi kuadrat yang diketahui titik puncaknya $(x_p, y_p) = (2, -9)$: $f(x) = a(x - 2)^2 - 9$.`,
        String.raw`Substitusikan titik $(0, -5)$ yang dilalui parabola untuk mencari $a$: $-5 = a(0 - 2)^2 - 9 \implies 4 = 4a \implies a = 1$.`,
        String.raw`Uraikan ke bentuk umum: $f(x) = 1(x - 2)^2 - 9 = (x^2 - 4x + 4) - 9 = x^2 - 4x - 5$.`,
        String.raw`Cari titik potong terhadap sumbu-$X$ dengan syarat $f(x) = 0$: $x^2 - 4x - 5 = 0 \implies (x - 5)(x + 1) = 0$, diperoleh $x = -1$ atau $x = 5$.`
      ],
      jawabanAkhir: String.raw`$f(x) = x^2 - 4x - 5$, memotong sumbu-$X$ di $(-1, 0)$ dan $(5, 0)$`
    },
    {
      id: 'k11-bab2-cs2',
      tingkat: 'Sedang',
      judul: 'Transformasi Translasi Parabola dan Analisis Diskriminan',
      soal: String.raw`Grafik fungsi kuadrat $f(x) = 2x^2 - 4x + 5$ digeser sejauh $3$ satuan ke kanan dan $4$ satuan ke bawah sehingga menghasilkan grafik $g(x)$. Tentukan rumus fungsi $g(x)$ dan selidiki kedudukannya terhadap sumbu-$X$!`,
      langkahPembahasan: [
        String.raw`Ubah $f(x)$ ke bentuk titik puncak dengan melengkapkan kuadrat: $f(x) = 2(x^2 - 2x) + 5 = 2\left((x - 1)^2 - 1\right) + 5 = 2(x - 1)^2 + 3$, sehingga puncak awalnya $(1, 3)$.`,
        String.raw`Translasi $3$ satuan ke kanan ($h = 3$) dan $4$ satuan ke bawah ($k = -4$) menggeser puncak ke $(1 + 3, 3 - 4) = (4, -1)$ dengan nilai $a = 2$ tetap.`,
        String.raw`Susun rumus $g(x)$: $g(x) = 2(x - 4)^2 - 1 = 2(x^2 - 8x + 16) - 1 = 2x^2 - 16x + 31$.`,
        String.raw`Hitung diskriminan $g(x)$: $D = (-16)^2 - 4(2)(31) = 256 - 248 = 8 > 0$. Karena $D > 0$, grafik $g(x)$ memotong sumbu-$X$ di dua titik berbeda.`
      ],
      jawabanAkhir: String.raw`$g(x) = 2x^2 - 16x + 31$ dan memotong sumbu-$X$ di dua titik berbeda ($D = 8 > 0$)`
    },
    {
      id: 'k11-bab2-cs3',
      tingkat: 'Sulit',
      judul: 'Optimasi Pendapatan Maksimum Bus Wisata',
      soal: String.raw`Pengelola bus wisata menetapkan tarif tiket awal $\text{Rp}100.000$ per orang dan rata-rata memperoleh $60$ penumpang setiap keberangkatan. Survei menunjukkan bahwa setiap kenaikan tarif sebesar $\text{Rp}5.000$ akan mengurangi jumlah penumpang sebanyak $2$ orang. Tentukan tarif tiket per orang agar total pendapatan per keberangkatan maksimum, serta hitung besar pendapatan maksimum tersebut!`,
      langkahPembahasan: [
        String.raw`Misalkan $x$ menyatakan banyaknya kenaikan tarif sebesar $\text{Rp}5.000$. Maka tarif baru dalam ribuan rupiah adalah $H(x) = 100 + 5x$, dan jumlah penumpang menjadi $Q(x) = 60 - 2x$.`,
        String.raw`Susun fungsi total pendapatan $R(x)$ (dalam ribuan rupiah): $R(x) = (100 + 5x)(60 - 2x) = 6.000 - 200x + 300x - 10x^2 = -10x^2 + 100x + 6.000$.`,
        String.raw`Karena koefisien $a = -10 < 0$, fungsi mencapai nilai maksimum pada sumbu simetri $x_p = -\frac{b}{2a} = -\frac{100}{2(-10)} = 5$.`,
        String.raw`Hitung tarif optimal untuk $x = 5$: $100.000 + 5(5.000) = \text{Rp}125.000$ per orang, dengan banyak penumpang $60 - 2(5) = 50$ orang.`,
        String.raw`Hitung pendapatan maksimum: $50 \times \text{Rp}125.000 = \text{Rp}6.250.000$ (cocok dengan $R(5) = -10(25) + 500 + 6.000 = 6.250$ ribu rupiah).`
      ],
      jawabanAkhir: String.raw`Tarif optimal $\text{Rp}125.000$/orang dengan pendapatan maksimum $\text{Rp}6.250.000$`
    }
  ],

  latihanSoal: [
    {
      id: 'k11-bab2-q1',
      tipe: 'Konseptual',
      tingkat: 'Mudah',
      pertanyaan: String.raw`Jika grafik fungsi kuadrat $f(x) = ax^2 + bx + c$ terbuka ke bawah serta seluruh kurvanya berada di bawah sumbu-$X$ tanpa memotong maupun menyinggung sumbu-$X$, maka syarat koefisien $a$ dan diskriminan $D$ yang harus dipenuhi adalah ...`,
      pilihan: [
        String.raw`$a > 0$ dan $D > 0$`,
        String.raw`$a > 0$ dan $D < 0$`,
        String.raw`$a < 0$ dan $D = 0$`,
        String.raw`$a < 0$ dan $D < 0$`,
        String.raw`$a < 0$ dan $D > 0$`
      ],
      kunciIndex: 3,
      pembahasan: String.raw`Parabola yang terbuka ke bawah memiliki koefisien $a < 0$. Karena seluruh kurva berada di bawah sumbu-$X$ (tidak memiliki titik potong maupun titik singgung dengan sumbu-$X$), maka diskriminannya harus negatif ($D < 0$). Kondisi ini disebut definit negatif.`
    },
    {
      id: 'k11-bab2-q2',
      tipe: 'Prosedural',
      tingkat: 'Mudah',
      pertanyaan: String.raw`Koordinat titik puncak (titik balik maksimum) dari grafik fungsi kuadrat $f(x) = -2x^2 + 12x - 13$ adalah ...`,
      pilihan: [
        String.raw`$(-3, 5)$`,
        String.raw`$(3, 5)$`,
        String.raw`$(3, -5)$`,
        String.raw`$(6, 5)$`,
        String.raw`$(3, 23)$`
      ],
      kunciIndex: 1,
      pembahasan: String.raw`Dari $f(x) = -2x^2 + 12x - 13$, diketahui $a = -2, b = 12, c = -13$. Sumbu simetrinya adalah $x_p = -\frac{b}{2a} = -\frac{12}{2(-2)} = 3$. Substitusikan $x = 3$ ke fungsi: $y_p = f(3) = -2(3)^2 + 12(3) - 13 = -18 + 36 - 13 = 5$. Jadi titik puncaknya $(3, 5)$.`
    },
    {
      id: 'k11-bab2-q3',
      tipe: 'Prosedural',
      tingkat: 'Mudah',
      pertanyaan: String.raw`Persamaan fungsi kuadrat yang grafiknya memotong sumbu-$X$ di titik $(-2, 0)$ dan $(4, 0)$ serta memotong sumbu-$Y$ di titik $(0, -16)$ adalah ...`,
      pilihan: [
        String.raw`$f(x) = 2x^2 - 4x - 16$`,
        String.raw`$f(x) = 2x^2 + 4x - 16$`,
        String.raw`$f(x) = x^2 - 2x - 16$`,
        String.raw`$f(x) = -2x^2 + 4x - 16$`,
        String.raw`$f(x) = 2x^2 - 8x - 16$`
      ],
      kunciIndex: 0,
      pembahasan: String.raw`Gunakan rumus $f(x) = a(x - x_1)(x - x_2) = a(x + 2)(x - 4)$. Karena melalui $(0, -16)$, substitusikan $x = 0$ dan $f(0) = -16$: $-16 = a(2)(-4) = -8a \implies a = 2$. Maka $f(x) = 2(x^2 - 2x - 8) = 2x^2 - 4x - 16$.`
    },
    {
      id: 'k11-bab2-q4',
      tipe: 'Prosedural',
      tingkat: 'Sedang',
      pertanyaan: String.raw`Grafik fungsi kuadrat $y = x^2 - 6x + 4$ dicerminkan terhadap sumbu-$X$, kemudian digeser sejauh $2$ satuan ke atas. Persamaan parabola hasil transformasi tersebut adalah ...`,
      pilihan: [
        String.raw`$y = -x^2 - 6x + 6$`,
        String.raw`$y = x^2 - 6x + 6$`,
        String.raw`$y = -x^2 + 6x - 2$`,
        String.raw`$y = -x^2 + 6x - 6$`,
        String.raw`$y = -x^2 + 6x + 2$`
      ],
      kunciIndex: 2,
      pembahasan: String.raw`Langkah 1 (refleksi terhadap sumbu-$X$): $y_1 = -f(x) = -(x^2 - 6x + 4) = -x^2 + 6x - 4$. Langkah 2 (translasi $2$ satuan ke atas): tambahkan $2$ pada hasil sebelumnya, sehingga diperoleh $y_2 = (-x^2 + 6x - 4) + 2 = -x^2 + 6x - 2$.`
    },
    {
      id: 'k11-bab2-q5',
      tipe: 'Prosedural',
      tingkat: 'Sedang',
      pertanyaan: String.raw`Jika $x_1$ dan $x_2$ merupakan pembuat nol dari fungsi kuadrat $f(x) = 2x^2 - 6x + 3$, maka nilai dari $x_1^2 + x_2^2$ adalah ...`,
      pilihan: [
        String.raw`$3$`,
        String.raw`$\frac{9}{2}$`,
        String.raw`$5$`,
        String.raw`$\frac{15}{2}$`,
        String.raw`$6$`
      ],
      kunciIndex: 4,
      pembahasan: String.raw`Berdasarkan hubungan akar dan koefisien pada $2x^2 - 6x + 3 = 0$: $x_1 + x_2 = -\frac{-6}{2} = 3$ dan $x_1 x_2 = \frac{3}{2}$. Gunakan identitas kuadrat: $x_1^2 + x_2^2 = (x_1 + x_2)^2 - 2x_1 x_2 = 3^2 - 2\left(\frac{3}{2}\right) = 9 - 3 = 6$.`
    },
    {
      id: 'k11-bab2-q6',
      tipe: 'Penalaran',
      tingkat: 'Sedang',
      pertanyaan: String.raw`Agar grafik fungsi kuadrat $f(x) = (m - 1)x^2 - 2mx + (m + 3)$ selalu berada di atas sumbu-$X$ untuk setiap $x \in \mathbb{R}$ (definit positif), batas nilai $m$ yang memenuhi adalah ...`,
      pilihan: [
        String.raw`$m > 1$`,
        String.raw`$m > \frac{3}{2}$`,
        String.raw`$1 < m < \frac{3}{2}$`,
        String.raw`$m < \frac{3}{2}$`,
        String.raw`$m > 3$`
      ],
      kunciIndex: 1,
      pembahasan: String.raw`Syarat definit positif adalah $a > 0$ dan $D < 0$:
1) $a > 0 \implies m - 1 > 0 \implies m > 1$.
2) $D < 0 \implies (-2m)^2 - 4(m - 1)(m + 3) < 0 \implies 4m^2 - 4(m^2 + 2m - 3) < 0 \implies -8m + 12 < 0 \implies 8m > 12 \implies m > \frac{3}{2}$.
Irisan dari $m > 1$ dan $m > \frac{3}{2}$ adalah $m > \frac{3}{2}$.`
    },
    {
      id: 'k11-bab2-q7',
      tipe: 'Konseptual',
      tingkat: 'Sedang',
      pertanyaan: String.raw`Suatu parabola $f(x) = ax^2 + bx + c$ terbuka ke atas, memiliki titik puncak di sebelah kanan sumbu-$Y$, dan memotong sumbu-$Y$ pada bagian negatif. Tanda dari $a, b,$ dan $c$ berturut-turut adalah ...`,
      pilihan: [
        String.raw`$a > 0, \quad b > 0, \quad c < 0$`,
        String.raw`$a > 0, \quad b < 0, \quad c > 0$`,
        String.raw`$a > 0, \quad b < 0, \quad c < 0$`,
        String.raw`$a < 0, \quad b > 0, \quad c < 0$`,
        String.raw`$a < 0, \quad b < 0, \quad c < 0$`
      ],
      kunciIndex: 2,
      pembahasan: String.raw`1) Terbuka ke atas berarti $a > 0$.
2) Puncak di sebelah kanan sumbu-$Y$ berarti $x_p = -\frac{b}{2a} > 0$; karena $a > 0$, maka haruslah $-b > 0 \iff b < 0$ (beda tanda).
3) Memotong sumbu-$Y$ di bagian negatif berarti $f(0) = c < 0$.
Jadi berlaku $a > 0, b < 0, c < 0$.`
    },
    {
      id: 'k11-bab2-q8',
      tipe: 'Kontekstual',
      tingkat: 'Sedang',
      pertanyaan: String.raw`Seorang peternak memiliki kawat pembatas sepanjang $80\text{ m}$ untuk memagari lahan kandang berbentuk persegi panjang yang salah satu sisi panjangnya menempel pada tembok gudang (sehingga sisi yang menempel tembok tidak membutuhkan kawat). Luas maksimum kandang yang dapat dibuat adalah ...`,
      pilihan: [
        String.raw`$400\text{ m}^2$`,
        String.raw`$600\text{ m}^2$`,
        String.raw`$750\text{ m}^2$`,
        String.raw`$800\text{ m}^2$`,
        String.raw`$1.600\text{ m}^2$`
      ],
      kunciIndex: 3,
      pembahasan: String.raw`Misalkan lebar kandang (tegak lurus tembok) adalah $x\text{ m}$, maka kawat sepanjang $80\text{ m}$ digunakan untuk dua sisi lebar dan satu sisi panjang $p$: $2x + p = 80 \implies p = 80 - 2x$. Fungsi luas kandang adalah $L(x) = p \cdot x = (80 - 2x)x = -2x^2 + 80x$. Luas maksimum tercapai saat $x_p = -\frac{80}{2(-2)} = 20\text{ m}$, sehingga $p = 80 - 2(20) = 40\text{ m}$ dan $L_{\text{maks}} = 40 \times 20 = 800\text{ m}^2$.`
    },
    {
      id: 'k11-bab2-q9',
      tipe: 'Penalaran',
      tingkat: 'Sulit',
      pertanyaan: String.raw`Grafik fungsi kuadrat $f(x) = ax^2 + bx + c$ mencapai nilai minimum $-8$ pada $x = 1$. Jika jarak antara kedua titik potong grafik tersebut pada sumbu-$X$ adalah $4$ satuan, maka nilai dari $f(4)$ adalah ...`,
      pilihan: [
        String.raw`$10$`,
        String.raw`$8$`,
        String.raw`$6$`,
        String.raw`$12$`,
        String.raw`$16$`
      ],
      kunciIndex: 0,
      pembahasan: String.raw`Titik puncak parabola adalah $(1, -8)$, sehingga $f(x) = a(x - 1)^2 - 8$. Karena parabola simetris terhadap garis $x = 1$ dan jarak kedua titik potong sumbu-$X$ adalah $4$ satuan, masing-masing titik potong berjarak $2$ satuan di kiri dan kanan $x = 1$, yaitu di $(-1, 0)$ dan $(3, 0)$. Substitusikan $(3, 0)$: $0 = a(3 - 1)^2 - 8 \implies 4a = 8 \implies a = 2$. Maka $f(x) = 2(x - 1)^2 - 8$, sehingga $f(4) = 2(4 - 1)^2 - 8 = 2(9) - 8 = 10$.`
    },
    {
      id: 'k11-bab2-q10',
      tipe: 'Kontekstual',
      tingkat: 'Sulit',
      pertanyaan: String.raw`Sebuah roket air diluncurkan vertikal dari atap gedung sehingga ketinggiannya $h$ (dalam meter di atas tanah) setelah $t$ detik dirumuskan oleh $h(t) = -5t^2 + 20t + 25$. Selang waktu ketika roket air berada pada ketinggian lebih dari $40\text{ meter}$ di atas tanah adalah ...`,
      pilihan: [
        String.raw`$0 < t < 2\text{ detik}$`,
        String.raw`$1 < t < 4\text{ detik}$`,
        String.raw`$2 < t < 4\text{ detik}$`,
        String.raw`$0 < t < 5\text{ detik}$`,
        String.raw`$1 < t < 3\text{ detik}$`
      ],
      kunciIndex: 4,
      pembahasan: String.raw`Syarat ketinggian lebih dari $40\text{ m}$ adalah $h(t) > 40 \implies -5t^2 + 20t + 25 > 40 \implies -5t^2 + 20t - 15 > 0$. Bagi kedua ruas dengan $-5$ (tanda pertidaksamaan berbalik arah): $t^2 - 4t + 3 < 0 \implies (t - 1)(t - 3) < 0$. Pembuat nolnya adalah $t = 1$ dan $t = 3$, sehingga penyelesaiannya adalah $1 < t < 3\text{ detik}$.`
    }
  ],

  rangkuman: [
    {
      judul: 'Titik Puncak & Bentuk Vertex',
      poin: String.raw`Sumbu simetri $x_p$ dan nilai ekstrem $y_p$ menentukan titik balik parabola; maksimum jika $a < 0$ dan minimum jika $a > 0$.`,
      rumusKunci: String.raw`f(x) = a(x - x_p)^2 + y_p, \quad x_p = -\frac{b}{2a}, \quad y_p = -\frac{D}{4a}`
    },
    {
      judul: 'Syarat Definit Kurva Kuadrat',
      poin: String.raw`Parabola tidak memotong sumbu-$X$ ketika $D = b^2 - 4ac < 0$, menghasilkan kurva definit positif atau definit negatif.`,
      rumusKunci: String.raw`f(x) > 0 \iff (a > 0 \land D < 0), \qquad f(x) < 0 \iff (a < 0 \land D < 0)`
    },
    {
      judul: 'Transformasi Translasi Parabola',
      poin: String.raw`Pergeseran horizontal sejauh $h$ dan vertikal sejauh $k$ memindahkan puncak $(x_p, y_p)$ ke $(x_p + h, y_p + k)$ tanpa mengubah nilai $a$.`,
      rumusKunci: String.raw`g(x) = f(x - h) + k`
    }
  ]
};

const bab3 = {
  id: 'k11-bab3',
  grade: 11,
  gradeCategory: 'INTERMEDIATE',
  chapterNumber: 3,
  title: 'Polinomial dan Suku Banyak',
  subtitle: 'Operasi aljabar suku banyak, algoritma pembagian Horner, teorema sisa, dan akar polinomial',
  icon: '🧬',
  color: '#8b5cf6',
  difficulty: 'Lanjutan',
  estimatedMinutes: 65,
  isEnrichment: true,
  curriculumNote: 'Materi Pengayaan / Matematika Tingkat Lanjut SMA untuk penguatan aljabar TKA (cakupan dapat berbeda antar sekolah/jurusan).',
  relatedLevelRange: [49, 52],

  pengantar: {
    ringkasan: String.raw`Jika fungsi linear memiliki derajat satu dan fungsi kuadrat memiliki derajat dua, maka **polinomial (suku banyak)** memperluas konsep tersebut ke pangkat bilangan cacah berapa pun: derajat tiga (kubik), derajat empat (kuartik), dan seterusnya. Di dalam bab pengayaan aljabar tingkat lanjut ini, kita mempelajari cara mengoperasikan, membagi, memfaktorkan, hingga melacak akar-akar persamaan suku banyak berderajat tinggi secara sistematis.

Algoritma **Skema Horner**, **Teorema Sisa**, dan **Teorema Faktor** adalah senjata utama untuk memecahkan masalah suku banyak dalam hitungan detik tanpa perlu melakukan pembagian bersusun yang panjang. Kemampuan ini sangat bernilai dalam menghadapi soal aljabar tingkat lanjut TKA serta menjadi bekal penting dalam menyederhanakan fungsi rasional pada materi limit dan integral di Kelas 12.`,
    aplikasiNyata: [
      {
        judul: 'Kurva Spline pada Animasi 3D & Desain Otomotif',
        deskripsi: String.raw`Perangkat lunak desain grafis, CAD untuk bodi mobil/pesawat, serta animasi film menggunakan potongan polinomial berderajat tiga (*cubic spline* dan kurva Bézier) agar lengkungan permukaan terlihat sangat halus dan mudah dihitung komputer.`
      },
      {
        judul: 'Kode Koreksi Kesalahan (QR Code & Komunikasi Satelit)',
        deskripsi: String.raw`Algoritma Reed-Solomon pada QR Code bekerja menggunakan sisa pembagian polinomial sehingga kode tetap dapat dipindai dengan akurat meskipun sebagian gambarnya kotor atau tergores.`
      }
    ]
  },

  tujuanPembelajaran: [
    String.raw`Mengidentifikasi bentuk polinomial, derajat, koefisien setiap suku, suku tetap, serta menghitung nilai polinomial dengan substitusi maupun skema Horner.`,
    String.raw`Melakukan operasi penjumlahan, pengurangan, perkalian, serta menentukan koefisien tak diketahui dari kesamaan dua polinomial.`,
    String.raw`Menentukan hasil bagi dan sisa pembagian polinomial menggunakan metode pembagian bersusun dan metode Horner.`,
    String.raw`Menerapkan Teorema Sisa untuk pembagi linear $(x - k)$, $(ax - b)$, maupun pembagi berderajat dua yang dapat difaktorkan.`,
    String.raw`Menggunakan Teorema Faktor, uji akar rasional, dan Teorema Vieta untuk menentukan faktor-faktor serta akar-akar persamaan polinomial.`
  ],

  subbab: [
    {
      id: 'k11-bab3-s1',
      judul: '1. Pengertian, Derajat, Koefisien, dan Nilai Polinomial',
      materi: String.raw`**Polinomial (suku banyak)** dalam variabel $x$ berderajat $n$ adalah ekspresi aljabar berbentuk $P(x) = a_n x^n + a_{n-1}x^{n-1} + \dots + a_1 x + a_0$ dengan $a_n \neq 0$, di mana semua pangkat variabel $x$ wajib berupa **bilangan cacah** ($n \in \{0, 1, 2, 3, \dots\}$).
- **Derajat polinomial ($\deg P$)**: pangkat tertinggi dari variabel $x$ yang memiliki koefisien tak nol (yakni $n$).
- **Koefisien utama**: koefisien dari pangkat tertinggi ($a_n$), sedangkan **suku tetap (konstanta)** adalah suku tanpa variabel $x$ ($a_0 = P(0)$).
- Bentuk yang memuat variabel berpangkat negatif ($x^{-2}$), variabel di penyebut ($\frac{1}{x+1}$), variabel di dalam akar ($\sqrt{x} = x^{1/2}$), atau variabel di eksponen ($2^x$) **bukanlah polinomial** (namun koefisien seperti $\sqrt{3}x^2$ tetap sah sebagai polinomial!).`,
      rumus: [
        {
          nama: 'Bentuk Umum Polinomial Berderajat n',
          formula: String.raw`P(x) = a_n x^n + a_{n-1}x^{n-1} + \dots + a_1 x + a_0, \quad a_n \neq 0, \; n \in \{0, 1, 2, \dots\}`,
          keterangan: String.raw`Nilai polinomial di $x = k$ adalah $P(k)$, yang dapat dihitung melalui substitusi langsung atau skema Horner.`
        }
      ],
      catatanPenting: String.raw`Saat menyusun koefisien polinomial untuk skema Horner, urutkan pangkat dari tertinggi ke terendah dan **jangan lupa menuliskan angka $0$** untuk setiap suku pangkat yang absen! Misalnya $x^3 - 5x + 2$ memiliki barisan koefisien $1, \; 0, \; -5, \; 2$.`
    },
    {
      id: 'k11-bab3-s2',
      judul: '2. Operasi Aljabar dan Kesamaan Polinomial',
      materi: String.raw`Misalkan $P(x)$ berderajat $m$ dan $Q(x)$ berderajat $n$:
1. **Penjumlahan dan Pengurangan**: Jumlahkan atau kurangkan koefisien pada suku-suku yang memiliki pangkat $x$ sejenis. Derajat hasil operasi memenuhi $\deg(P \pm Q) \le \max(m, n)$ (bisa lebih kecil jika suku pangkat tertinggi saling menghabiskan saat $m = n$).
2. **Perkalian**: Kalikan setiap suku $P(x)$ dengan setiap suku $Q(x)$ menggunakan sifat distributif. Derajat hasil perkalian selalu merupakan jumlah derajat masing-masing: $\deg(P \cdot Q) = m + n$.
3. **Kesamaan Polinomial ($P(x) \equiv Q(x)$)**: Dua polinomial dikatakan identik (sama untuk setiap bilangan real $x$) jika dan hanya jika keduanya berderajat sama dan koefisien setiap suku yang bersesuaian pangkatnya bernilai persis sama.`,
      rumus: [
        {
          nama: 'Aturan Derajat Perkalian Polinomial',
          formula: String.raw`\deg\left(P(x) \cdot Q(x)\right) = \deg(P(x)) + \deg(Q(x))`,
          keterangan: String.raw`Berlaku untuk semua polinomial tak nol $P(x)$ dan $Q(x)$.`
        }
      ],
      catatanPenting: String.raw`Untuk mencari nilai konstanta pada kesamaan seperti $5x - 1 \equiv A(x + 1) + B(x - 2)$, selain menyamakan koefisien kiri-kanan, kamu bisa langsung memasukkan nilai pembuat nol seperti $x = 2$ dan $x = -1$ agar salah satu suku lenyap seketika!`
    },
    {
      id: 'k11-bab3-s3',
      judul: '3. Algoritma Pembagian Polinomial: Bersusun dan Metode Horner',
      materi: String.raw`Layaknya pembagian bilangan bulat (misal $17 = 5 \times 3 + 2$), pembagian suatu polinomial $P(x)$ oleh pembagi $B(x)$ menghasilkan **hasil bagi** $H(x)$ dan **sisa pembagian** $S(x)$ yang memenuhi identitas $P(x) = B(x) \cdot H(x) + S(x)$. Derajat sisa $S(x)$ selalu lebih kecil daripada derajat pembagi $B(x)$ (atau $S(x) = 0$ jika habis dibagi).

Terdapat dua metode utama pembagian:
1. **Metode Pembagian Bersusun (Porogapit Aljabar)**: Dapat digunakan untuk pembagi $B(x)$ berderajat berapa pun (linear, kuadrat, kubik, dst.).
2. **Metode Skema Horner**: Sangat cepat untuk pembagi berbentuk linear:
   - Untuk pembagi $(x - k)$, jalankan skema Horner dengan pengali $x = k$; angka paling kanan adalah sisa $S$, dan angka-angka di kirinya langsung merupakan koefisien $H(x)$.
   - Untuk pembagi $(ax - b)$, jalankan skema Horner dengan pengali $x = \frac{b}{a}$; angka paling kanan tetap merupakan sisa $S$, namun **koefisien hasil bagi dari tabel Horner wajib dibagi dengan $a$** untuk memperoleh $H(x)$ yang sebenarnya!`,
      rumus: [
        {
          nama: 'Algoritma Pembagian Polinomial',
          formula: String.raw`P(x) = B(x) \cdot H(x) + S(x), \quad \text{dengan } \deg(S) < \deg(B) \text{ atau } S(x) = 0`,
          keterangan: String.raw`Jika $\deg(P) = n$ dan $\deg(B) = m$ ($n \ge m$), maka derajat hasil bagi $\deg(H) = n - m$ dan derajat maksimum sisa adalah $m - 1$.`
        },
        {
          nama: 'Koreksi Hasil Bagi Horner untuk Pembagi (ax - b)',
          formula: String.raw`P(x) = \left(x - \frac{b}{a}\right) H_{\text{Horner}}(x) + S = (ax - b) \cdot \frac{H_{\text{Horner}}(x)}{a} + S`,
          keterangan: String.raw`Sisa $S$ tidak berubah, tetapi hasil bagi sesungguhnya adalah $H(x) = \frac{1}{a} H_{\text{Horner}}(x)$.`
        }
      ],
      catatanPenting: String.raw`Kesalahan paling klasik siswa pada metode Horner dengan pembagi $(2x - 1)$ atau $(3x + 4)$ adalah lupa membagi hasil bagi Horner dengan koefisien $a$ (yakni $2$ atau $3$). Selalu ingat: **Sisa tetap, Hasil Bagi dibagi $a$**!`
    },
    {
      id: 'k11-bab3-s4',
      judul: '4. Teorema Sisa',
      materi: String.raw`**Teorema Sisa** memungkinkan kita menemukan sisa pembagian tanpa harus mencari hasil baginya:
1. Jika $P(x)$ dibagi oleh $(x - k)$, maka sisanya adalah konstanta $S = P(k)$ (karena pada $P(x) = (x - k)H(x) + S$, substitusi $x = k$ membuat suku $(k - k)H(k) = 0$).
2. Jika $P(x)$ dibagi oleh $(ax - b)$, maka sisanya adalah konstanta $S = P\left(\frac{b}{a}\right)$.
3. Jika $P(x)$ dibagi oleh pembagi berderajat dua yang dapat difaktorkan menjadi $(x - k_1)(x - k_2)$ dengan $k_1 \neq k_2$, maka derajat pembaginya $2$ sehingga **sisanya berbentuk fungsi linear** $S(x) = px + q$. Nilai $p$ dan $q$ ditentukan dari sistem persamaan linear dua variabel $S(k_1) = P(k_1)$ dan $S(k_2) = P(k_2)$.`,
      rumus: [
        {
          nama: 'Teorema Sisa Pembagi Linear',
          formula: String.raw`B(x) = x - k \implies S = P(k) \qquad B(x) = ax - b \implies S = P\left(\frac{b}{a}\right)`,
          keterangan: String.raw`Sisa pembagian oleh faktor linear sama dengan nilai polinomial pada pembuat nol pembagi tersebut.`
        },
        {
          nama: 'Teorema Sisa Pembagi Kuadrat (x - k1)(x - k2)',
          formula: String.raw`S(x) = px + q \quad \text{dengan} \quad \begin{cases} p \cdot k_1 + q = P(k_1) \\ p \cdot k_2 + q = P(k_2) \end{cases}`,
          keterangan: String.raw`Eliminasi $q$ menghasilkan $p = \frac{P(k_1) - P(k_2)}{k_1 - k_2}$.`
        }
      ],
      catatanPenting: String.raw`Jika pembagi berderajat $2$, sisanya dimisalkan $px + q$ (derajat maksimal $1$); jika pembagi berderajat $3$, sisanya dimisalkan $px^2 + qx + r$ (derajat maksimal $2$).`
    },
    {
      id: 'k11-bab3-s5',
      judul: '5. Teorema Faktor, Akar Polinomial, dan Teorema Vieta',
      materi: String.raw`**Teorema Faktor** adalah kasus khusus dari Teorema Sisa ketika sisa pembagiannya bernilai nol: $(x - k)$ merupakan **faktor** dari polinomial $P(x)$ jika dan hanya jika $P(k) = 0$. Artinya, $x = k$ sekaligus merupakan **akar** (penyelesaian) dari persamaan polinomial $P(x) = 0$.

Untuk mencari akar rasional dari persamaan $a_n x^n + \dots + a_0 = 0$ berkoefisien bilangan bulat, gunakan **Teorema Akar Rasional**: setiap calon akar rasional berbentuk pecahan paling sederhana $\frac{p}{q}$, dengan $p$ adalah faktor bulat dari konstanta $a_0$ dan $q$ adalah faktor bulat dari koefisien utama $a_n$. Selain itu, untuk persamaan polinomial berderajat tiga $ax^3 + bx^2 + cx + d = 0$ dengan akar-akar $x_1, x_2, x_3$, berlaku rumus jumlah dan hasil kali akar (**Teorema Vieta**).`,
      rumus: [
        {
          nama: 'Teorema Faktor',
          formula: String.raw`(x - k) \text{ faktor dari } P(x) \iff P(k) = 0`,
          keterangan: String.raw`Setelah satu faktor $(x - k)$ ditemukan, bagi $P(x)$ dengan Horner untuk menurunkan derajat polinomial dan mencari faktor lainnya.`
        },
        {
          nama: 'Teorema Vieta Polinomial Berderajat Tiga',
          formula: String.raw`x_1 + x_2 + x_3 = -\frac{b}{a}, \quad x_1x_2 + x_1x_3 + x_2x_3 = \frac{c}{a}, \quad x_1 x_2 x_3 = -\frac{d}{a}`,
          keterangan: String.raw`Berlaku untuk akar-akar persamaan kubik $ax^3 + bx^2 + cx + d = 0$ ($a \neq 0$).`
        }
      ],
      catatanPenting: String.raw`Cek cepat dua calon akar paling mudah terlebih dahulu sebelum menguji angka lain:
1) Jika **jumlah seluruh koefisien sama dengan $0$** ($P(1) = 0$), maka $x = 1$ pasti akar dan $(x - 1)$ pasti faktor!
2) Jika jumlah koefisien pangkat genap sama dengan jumlah koefisien pangkat ganjil ($P(-1) = 0$), maka $x = -1$ pasti akar!`
    }
  ],

  contohSoal: [
    {
      id: 'k11-bab3-cs1',
      tingkat: 'Mudah',
      judul: 'Menentukan Hasil Bagi dan Sisa dengan Metode Horner',
      soal: String.raw`Tentukan hasil bagi $H(x)$ dan sisa pembagian $S$ apabila polinomial $P(x) = 2x^3 - 5x^2 + 4x + 3$ dibagi oleh $(2x - 1)$!`,
      langkahPembahasan: [
        String.raw`Cari pembuat nol pembagi: $2x - 1 = 0 \implies x = \frac{1}{2}$ (dengan koefisien pembagi $a = 2$).`,
        String.raw`Susun barisan koefisien $P(x)$ secara berurutan dari derajat $3$ hingga $0$: $2, \quad -5, \quad 4, \quad 3$.`,
        String.raw`Jalankan skema Horner untuk $x = \frac{1}{2}$:
- Turunkan koefisien pertama: $2$.
- Kalikan $\frac{1}{2}$: $2 \times \frac{1}{2} = 1$, jumlahkan dengan $-5$ diperoleh $-4$.
- Kalikan $\frac{1}{2}$: $-4 \times \frac{1}{2} = -2$, jumlahkan dengan $4$ diperoleh $2$.
- Kalikan $\frac{1}{2}$: $2 \times \frac{1}{2} = 1$, jumlahkan dengan $3$ diperoleh $4$ (sisa $S = 4$).`,
        String.raw`Karena pembaginya $(2x - 1)$ memiliki $a = 2$, bagi koefisien hasil Horner ($2x^2 - 4x + 2$) dengan $2$: $H(x) = \frac{2x^2 - 4x + 2}{2} = x^2 - 2x + 1$.`
      ],
      jawabanAkhir: String.raw`Hasil bagi $H(x) = x^2 - 2x + 1$ dan sisa $S = 4$`
    },
    {
      id: 'k11-bab3-cs2',
      tingkat: 'Sedang',
      judul: 'Teorema Sisa dengan Pembagi Berderajat Dua',
      soal: String.raw`Suatu suku banyak $P(x)$ jika dibagi $(x - 2)$ bersisa $5$, dan jika dibagi $(x + 3)$ bersisa $-10$. Tentukan sisa pembagian $P(x)$ apabila dibagi oleh $(x^2 + x - 6)$!`,
      langkahPembahasan: [
        String.raw`Faktorkan pembagi berderajat dua: $x^2 + x - 6 = (x + 3)(x - 2)$. Karena pembagi berderajat $2$, misalkan sisa pembagiannya berbentuk linear $S(x) = px + q$.`,
        String.raw`Terapkan Teorema Sisa dari informasi soal: $P(2) = 5$ dan $P(-3) = -10$.`,
        String.raw`Substitusikan $x = 2$ dan $x = -3$ ke $S(x) = px + q$:
- Untuk $x = 2$: $2p + q = 5$
- Untuk $x = -3$: $-3p + q = -10$`,
        String.raw`Kurangkan kedua persamaan untuk mengeliminasi $q$: $(2p - (-3p)) = 5 - (-10) \implies 5p = 15 \implies p = 3$. Substitusikan ke $2(3) + q = 5$, diperoleh $q = -1$.`
      ],
      jawabanAkhir: String.raw`$S(x) = 3x - 1$`
    },
    {
      id: 'k11-bab3-cs3',
      tingkat: 'Sulit',
      judul: 'Teorema Faktor dan Menentukan Seluruh Akar Polinomial',
      soal: String.raw`Diketahui $(x - 2)$ merupakan salah satu faktor dari polinomial $P(x) = x^3 - 4x^2 + kx + 6$. Tentukan nilai $k$, faktor-faktor linear lainnya, serta himpunan semua akar persamaan $P(x) = 0$!`,
      langkahPembahasan: [
        String.raw`Berdasarkan Teorema Faktor, karena $(x - 2)$ adalah faktor dari $P(x)$, maka $P(2) = 0$.`,
        String.raw`Substitusikan $x = 2$: $(2)^3 - 4(2)^2 + k(2) + 6 = 0 \implies 8 - 16 + 2k + 6 = 0 \implies 2k - 2 = 0 \implies k = 1$. Maka $P(x) = x^3 - 4x^2 + x + 6$.`,
        String.raw`Bagi $P(x)$ dengan $(x - 2)$ menggunakan skema Horner ($x = 2$) pada koefisien $1, \; -4, \; 1, \; 6$:
- Turunkan $1$.
- $1 \times 2 = 2 \implies -4 + 2 = -2$.
- $-2 \times 2 = -4 \implies 1 + (-4) = -3$.
- $-3 \times 2 = -6 \implies 6 + (-6) = 0$ (sisa nol).`,
        String.raw`Hasil baginya adalah $x^2 - 2x - 3$, yang dapat difaktorkan menjadi $(x - 3)(x + 1)$. Dengan demikian $P(x) = (x - 2)(x - 3)(x + 1)$, sehingga akar-akar persamaan $P(x) = 0$ adalah $-1, 2,$ dan $3$.`
      ],
      jawabanAkhir: String.raw`$k = 1$, faktor lainnya $(x - 3)$ dan $(x + 1)$, himpunan akar $\{-1, 2, 3\}$`
    }
  ],

  latihanSoal: [
    {
      id: 'k11-bab3-q1',
      tipe: 'Konseptual',
      tingkat: 'Mudah',
      pertanyaan: String.raw`Di antara bentuk aljabar berikut, yang merupakan polinomial (suku banyak) dalam variabel $x$ adalah ...`,
      pilihan: [
        String.raw`$3x^3 - 2x^2 + \frac{5}{x} - 1$`,
        String.raw`$2x^4 - \sqrt{3}x^2 + \frac{1}{2}x - 7$`,
        String.raw`$x^3 + 4x\sqrt{x} - 2x + 5$`,
        String.raw`$x^4 - 3x^{-2} + 6x - 8$`,
        String.raw`$\frac{x^3 + 2x - 1}{x + 2}$`
      ],
      kunciIndex: 1,
      pembahasan: String.raw`Pada polinomial, seluruh pangkat dari variabel $x$ harus berupa bilangan cacah ($0, 1, 2, \dots$). Pada $2x^4 - \sqrt{3}x^2 + \frac{1}{2}x - 7$, pangkat variabel $x$ adalah $4, 2, 1,$ dan $0$ (semuanya bilangan cacah; tanda akar hanya pada koefisien $\sqrt{3}$, bukan pada variabel $x$). Pilihan lain memuat $x^{-1}, x^{3/2}, x^{-2},$ dan pembagian oleh $(x+2)$.`
    },
    {
      id: 'k11-bab3-q2',
      tipe: 'Prosedural',
      tingkat: 'Mudah',
      pertanyaan: String.raw`Diketahui polinomial $P(x) = 3x^3 - 2x^2 + 5$ dan $Q(x) = 2x^2 - 4x + 1$. Derajat dan koefisien suku $x^3$ dari hasil perkalian $P(x) \cdot Q(x)$ berturut-turut adalah ...`,
      pilihan: [
        String.raw`Derajat $5$ dan koefisien $3$`,
        String.raw`Derajat $6$ dan koefisien $11$`,
        String.raw`Derajat $5$ dan koefisien $11$`,
        String.raw`Derajat $5$ dan koefisien $-5$`,
        String.raw`Derajat $6$ dan koefisien $3$`
      ],
      kunciIndex: 2,
      pembahasan: String.raw`Derajat perkalian $\deg(P \cdot Q) = \deg(P) + \deg(Q) = 3 + 2 = 5$. Suku yang menghasilkan $x^3$ pada $(3x^3 - 2x^2 + 5)(2x^2 - 4x + 1)$ berasal dari perkalian $(3x^3)(1) + (-2x^2)(-4x) = 3x^3 + 8x^3 = 11x^3$. Jadi derajatnya $5$ dan koefisien $x^3$ adalah $11$.`
    },
    {
      id: 'k11-bab3-q3',
      tipe: 'Prosedural',
      tingkat: 'Mudah',
      pertanyaan: String.raw`Sisa pembagian polinomial $P(x) = x^4 - 3x^3 + 2x^2 - 5x + 8$ oleh $(x - 2)$ adalah ...`,
      pilihan: [
        String.raw`$-2$`,
        String.raw`$0$`,
        String.raw`$2$`,
        String.raw`$4$`,
        String.raw`$6$`
      ],
      kunciIndex: 0,
      pembahasan: String.raw`Menurut Teorema Sisa, sisa pembagian $P(x)$ oleh $(x - 2)$ adalah $S = P(2) = (2)^4 - 3(2)^3 + 2(2)^2 - 5(2) + 8 = 16 - 24 + 8 - 10 + 8 = -2$.`
    },
    {
      id: 'k11-bab3-q4',
      tipe: 'Prosedural',
      tingkat: 'Sedang',
      pertanyaan: String.raw`Jika kesamaan $\frac{5x - 1}{x^2 - x - 2} \equiv \frac{A}{x - 2} + \frac{B}{x + 1}$ berlaku untuk setiap $x \neq 2$ dan $x \neq -1$, maka nilai dari $2A - B$ adalah ...`,
      pilihan: [
        String.raw`$1$`,
        String.raw`$2$`,
        String.raw`$3$`,
        String.raw`$4$`,
        String.raw`$5$`
      ],
      kunciIndex: 3,
      pembahasan: String.raw`Karena $x^2 - x - 2 = (x - 2)(x + 1)$, samakan penyebut ruas kanan sehingga diperoleh kesamaan pembilang: $5x - 1 \equiv A(x + 1) + B(x - 2)$.
- Substitusi $x = 2$: $5(2) - 1 = A(3) + 0 \implies 9 = 3A \implies A = 3$.
- Substitusi $x = -1$: $5(-1) - 1 = 0 + B(-3) \implies -6 = -3B \implies B = 2$.
Maka nilai $2A - B = 2(3) - 2 = 4$.`
    },
    {
      id: 'k11-bab3-q5',
      tipe: 'Prosedural',
      tingkat: 'Sedang',
      pertanyaan: String.raw`Hasil bagi dari pembagian polinomial $P(x) = 3x^3 + 7x^2 - 2x - 8$ oleh $(3x + 4)$ adalah ...`,
      pilihan: [
        String.raw`$3x^2 + 3x - 6$`,
        String.raw`$x^2 + x - 2$`,
        String.raw`$x^2 + 3x - 2$`,
        String.raw`$x^2 - x - 2$`,
        String.raw`$3x^2 + x - 2$`
      ],
      kunciIndex: 1,
      pembahasan: String.raw`Pembuat nol pembagi $3x + 4 = 0$ adalah $x = -\frac{4}{3}$. Jalankan skema Horner pada koefisien $3, \; 7, \; -2, \; -8$:
- Turunkan $3$.
- $3 \times \left(-\frac{4}{3}\right) = -4 \implies 7 + (-4) = 3$.
- $3 \times \left(-\frac{4}{3}\right) = -4 \implies -2 + (-4) = -6$.
- $-6 \times \left(-\frac{4}{3}\right) = 8 \implies -8 + 8 = 0$.
Bagi hasil Horner $(3x^2 + 3x - 6)$ dengan koefisien $a = 3$, diperoleh hasil bagi $H(x) = x^2 + x - 2$.`
    },
    {
      id: 'k11-bab3-q6',
      tipe: 'Prosedural',
      tingkat: 'Sedang',
      pertanyaan: String.raw`Polinomial $F(x)$ dibagi $(x - 1)$ bersisa $4$ dan dibagi $(x - 3)$ bersisa $10$. Polinomial $G(x)$ dibagi $(x - 1)$ bersisa $2$ dan dibagi $(x - 3)$ bersisa $-1$. Jika $H(x) = F(x) \cdot G(x)$, maka sisa pembagian $H(x)$ oleh $(x^2 - 4x + 3)$ adalah ...`,
      pilihan: [
        String.raw`$9x - 1$`,
        String.raw`$-9x - 1$`,
        String.raw`$3x + 5$`,
        String.raw`$-6x + 14$`,
        String.raw`$-9x + 17$`
      ],
      kunciIndex: 4,
      pembahasan: String.raw`Faktorkan pembagi: $x^2 - 4x + 3 = (x - 1)(x - 3)$. Misalkan sisa pembagian $H(x)$ adalah $S(x) = px + q$.
- Untuk $x = 1$: $S(1) = H(1) = F(1) \cdot G(1) = 4 \times 2 = 8 \implies p + q = 8$.
- Untuk $x = 3$: $S(3) = H(3) = F(3) \cdot G(3) = 10 \times (-1) = -10 \implies 3p + q = -10$.
Kurangkan persamaan kedua dengan pertama: $2p = -18 \implies p = -9$, sehingga $q = 8 - (-9) = 17$. Jadi sisanya adalah $-9x + 17$.`
    },
    {
      id: 'k11-bab3-q7',
      tipe: 'Penalaran',
      tingkat: 'Sedang',
      pertanyaan: String.raw`Jika $(x^2 - x - 2)$ merupakan faktor dari polinomial $P(x) = 2x^4 - 3x^3 + ax^2 + bx + 6$, maka nilai dari $a + b$ adalah ...`,
      pilihan: [
        String.raw`$-11$`,
        String.raw`$-5$`,
        String.raw`$-1$`,
        String.raw`$1$`,
        String.raw`$5$`
      ],
      kunciIndex: 2,
      pembahasan: String.raw`Karena $x^2 - x - 2 = (x - 2)(x + 1)$ adalah faktor $P(x)$, berlaku $P(-1) = 0$ dan $P(2) = 0$:
- $P(-1) = 2(1) - 3(-1) + a - b + 6 = 0 \implies a - b = -11$.
- $P(2) = 2(16) - 3(8) + 4a + 2b + 6 = 0 \implies 4a + 2b = -14 \implies 2a + b = -7$.
Jumlahkan kedua persamaan: $3a = -18 \implies a = -6$, lalu $-6 - b = -11 \implies b = 5$. Maka $a + b = -6 + 5 = -1$.`
    },
    {
      id: 'k11-bab3-q8',
      tipe: 'Penalaran',
      tingkat: 'Sulit',
      pertanyaan: String.raw`Diketahui $x_1, x_2,$ dan $x_3$ adalah akar-akar dari persamaan polinomial $2x^3 - 8x^2 + 6x - 5 = 0$. Nilai dari $x_1^2 + x_2^2 + x_3^2$ adalah ...`,
      pilihan: [
        String.raw`$10$`,
        String.raw`$12$`,
        String.raw`$13$`,
        String.raw`$16$`,
        String.raw`$22$`
      ],
      kunciIndex: 0,
      pembahasan: String.raw`Dari persamaan $2x^3 - 8x^2 + 6x - 5 = 0$ ($a = 2, b = -8, c = 6, d = -5$), menurut Teorema Vieta berlaku:
- $x_1 + x_2 + x_3 = -\frac{b}{a} = -\frac{-8}{2} = 4$
- $x_1 x_2 + x_1 x_3 + x_2 x_3 = \frac{c}{a} = \frac{6}{2} = 3$
Gunakan identitas aljabar tiga suku: $x_1^2 + x_2^2 + x_3^2 = (x_1 + x_2 + x_3)^2 - 2(x_1 x_2 + x_1 x_3 + x_2 x_3) = 4^2 - 2(3) = 16 - 6 = 10$.`
    },
    {
      id: 'k11-bab3-q9',
      tipe: 'Kontekstual',
      tingkat: 'Sulit',
      pertanyaan: String.raw`Sebuah kotak kemasan tanpa tutup dibuat dari selembar karton persegi panjang berukuran $12\text{ cm} \times 10\text{ cm}$ dengan memotong persegi identik berukuran $x\text{ cm} \times x\text{ cm}$ di keempat pojoknya lalu melipat sisi-sisinya ke atas. Jika volume kotak harus tepat $96\text{ cm}^3$ dan $x$ berupa bilangan bulat, maka tinggi kotak $x$ adalah ...`,
      pilihan: [
        String.raw`$1\text{ cm}$`,
        String.raw`$2\text{ cm}$`,
        String.raw`$3\text{ cm}$`,
        String.raw`$4\text{ cm}$`,
        String.raw`$5\text{ cm}$`
      ],
      kunciIndex: 1,
      pembahasan: String.raw`Ukuran kotak yang terbentuk adalah panjang $(12 - 2x)\text{ cm}$, lebar $(10 - 2x)\text{ cm}$, dan tinggi $x\text{ cm}$ dengan syarat fisik $0 < x < 5$. Persamaan volumenya: $x(12 - 2x)(10 - 2x) = 96$. Bagi kedua ruas dengan $4$: $x(6 - x)(5 - x) = 24 \iff x^3 - 11x^2 + 30x - 24 = 0$. Uji calon akar bulat positif di bawah $5$ yang membagi $24$: untuk $x = 2$, diperoleh $2(6 - 2)(5 - 2) = 2 \times 4 \times 3 = 24$ (memenuhi!). Hasil bagi $(x^2 - 9x + 12 = 0)$ memiliki akar irasional $\frac{9 \pm \sqrt{33}}{2}$, sehingga satu-satunya nilai bulat $x$ adalah $2\text{ cm}$.`
    },
    {
      id: 'k11-bab3-q10',
      tipe: 'Penalaran',
      tingkat: 'Sulit',
      pertanyaan: String.raw`Suatu polinomial $P(x)$ berderajat tiga memiliki koefisien pangkat tertinggi $2$. Jika diketahui $P(1) = 3$, $P(2) = 5$, dan $P(3) = 7$, maka nilai dari $P(4)$ adalah ...`,
      pilihan: [
        String.raw`$9$`,
        String.raw`$15$`,
        String.raw`$19$`,
        String.raw`$21$`,
        String.raw`$33$`
      ],
      kunciIndex: 3,
      pembahasan: String.raw`Perhatikan pola nilai $P(1) = 2(1) + 1 = 3$, $P(2) = 2(2) + 1 = 5$, dan $P(3) = 2(3) + 1 = 7$. Bentuk polinomial bantu $Q(x) = P(x) - (2x + 1)$. Karena $Q(1) = Q(2) = Q(3) = 0$ serta $Q(x)$ berderajat tiga dengan koefisien utama $2$, menurut Teorema Faktor berlaku $Q(x) = 2(x - 1)(x - 2)(x - 3)$. Dengan demikian $P(x) = 2(x - 1)(x - 2)(x - 3) + 2x + 1$. Substitusikan $x = 4$: $P(4) = 2(3)(2)(1) + 2(4) + 1 = 12 + 9 = 21$.`
    }
  ],

  rangkuman: [
    {
      judul: 'Algoritma Pembagian Polinomial',
      poin: String.raw`Polinomial $P(x)$ dibagi $B(x)$ menghasilkan hasil bagi $H(x)$ dan sisa $S(x)$ dengan derajat sisa selalu di bawah derajat pembagi.`,
      rumusKunci: String.raw`P(x) = B(x) \cdot H(x) + S(x), \quad \deg(S) < \deg(B)`
    },
    {
      judul: 'Teorema Sisa & Teorema Faktor',
      poin: String.raw`Sisa pembagian $P(x)$ oleh $(x - k)$ adalah $P(k)$, dan $(x - k)$ merupakan faktor dari $P(x)$ jika dan hanya jika $P(k) = 0$.`,
      rumusKunci: String.raw`S = P(k) \qquad \text{dan} \qquad (x - k) \mid P(x) \iff P(k) = 0`
    },
    {
      judul: 'Teorema Vieta Derajat Tiga',
      poin: String.raw`Jumlah dan hasil kali akar-akar persamaan kubik $ax^3 + bx^2 + cx + d = 0$ dapat ditentukan langsung dari rasio koefisiennya.`,
      rumusKunci: String.raw`x_1 + x_2 + x_3 = -\frac{b}{a}, \quad x_1x_2 + x_1x_3 + x_2x_3 = \frac{c}{a}, \quad x_1x_2x_3 = -\frac{d}{a}`
    }
  ]
};

export const kelas11Part1 = [bab1, bab2, bab3];
