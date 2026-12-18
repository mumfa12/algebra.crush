const bab3 = {
  id: 'k12-bab3',
  grade: 12,
  gradeCategory: 'ADVANCED',
  chapterNumber: 3,
  title: 'Integral',
  subtitle: 'Antiturunan, integral tak tentu dan tentu, metode substitusi, luas daerah kurva, serta penerapannya',
  icon: '∫',
  color: '#8b5cf6',
  difficulty: 'Lanjutan',
  estimatedMinutes: 65,
  isEnrichment: true,
  curriculumNote: 'Materi Kalkulus Integral / Pengayaan TKA SMA & SMK.',
  relatedLevelRange: [91, 95],

  pengantar: {
    ringkasan: String.raw`Jika pada bab sebelumnya **turunan** memecah suatu fungsi untuk mencari laju perubahan sesaatnya, maka **integral** melakukan proses kebalikannya: menghimpun dan mengakumulasi laju perubahan tersebut untuk merekonstruksi fungsi asalnya maupun menghitung luasan totalnya. Hubungan timbal-balik yang harmonis antara turunan dan integral dikenal sebagai **Teorema Dasar Kalkulus**.

Penguasaan integral tak tentu, metode substitusi, dan integral tentu tidak hanya penting untuk menghitung luas daerah yang dibatasi oleh lengkungan kurva, tetapi juga sangat ampuh dalam menyelesaikan soal-soal fisika gerak, debit akumulasi fluida, serta ekonomi marjinal pada Tes Kemampuan Akademik (TKA).`,
    aplikasiNyata: [
      {
        judul: 'Pengukuran Luas Lahan & Penampang Sungai Tak Beraturan',
        deskripsi: String.raw`Dalam teknik sipil dan pemetaan hidrologi, batas lahan atau penampang melintang sungai yang melengkung dimodelkan dengan fungsi polinomial, lalu luasnya dihitung secara presisi menggunakan integral tentu.`
      },
      {
        judul: 'Akumulasi Energi Listrik & Volume Fluida',
        deskripsi: String.raw`Meteran listrik pintar mengintegralkan daya sesaat $P(t)$ terhadap waktu untuk menghitung total konsumsi energi $E = \int_{t_1}^{t_2} P(t)\,dt$, sama halnya dengan menghitung total volume air dari fungsi laju debit aliran.`
      }
    ]
  },

  tujuanPembelajaran: [
    String.raw`Memahami konsep integral sebagai antiturunan (kebalikan diferensiasi) serta peran penting konstanta integrasi $C$.`,
    String.raw`Menentukan hasil integral tak tentu fungsi aljabar menggunakan aturan pangkat dan sifat-sifat kelinearan integral.`,
    String.raw`Menyelesaikan integral fungsi komposisi aljabar menggunakan metode substitusi sederhana.`,
    String.raw`Menghitung nilai integral tentu menggunakan Teorema Dasar Kalkulus beserta sifat-sifat batas integrasi.`,
    String.raw`Menerapkan integral untuk menghitung luas daerah di bawah/antara kurva serta memecahkan masalah gerak dan akumulasi laju.`
  ],

  subbab: [
    {
      id: 'k12-bab3-s1',
      judul: '1. Pengertian Integral dan Hubungan Turunan dengan Integral',
      materi: String.raw`Suatu fungsi $F(x)$ disebut sebagai **antiturunan** (*antiderivative*) dari fungsi $f(x)$ pada suatu interval apabila berlaku $F'(x) = f(x)$ untuk setiap $x$ dalam interval tersebut.

Perhatikan bahwa turunan dari $x^2$, $x^2 + 5$, maupun $x^2 - 100$ semuanya sama, yaitu $2x$, sebab turunan dari konstanta sembarang adalah nol! Oleh karena itu, keluarga seluruh antiturunan dari $f(x)$ dinyatakan dengan **integral tak tentu** $\int f(x)\,dx = F(x) + C$, di mana $C$ disebut **konstanta integrasi**.

Nilai spesifik konstanta $C$ baru dapat ditentukan secara tunggal apabila diketahui satu **syarat awal** (misalnya kurva $y = F(x)$ melalui suatu titik $(x_0, y_0)$ sehingga $F(x_0) = y_0$).`,
      rumus: [
        {
          nama: 'Definisi Integral Tak Tentu (Hubungan dengan Turunan)',
          formula: String.raw`\int f(x)\,dx = F(x) + C \iff F'(x) = f(x)`,
          keterangan: String.raw`Simbol $f(x)$ disebut integran, $dx$ menandakan pengintegralan terhadap variabel $x$, dan $C \in \mathbb{R}$ adalah konstanta integrasi.`
        }
      ],
      catatanPenting: String.raw`Cara paling jitu untuk memeriksa kebenaran hasil integral tak tentumu adalah dengan **menurunkannya kembali**! Jika turunan hasil jawabanmu persis sama dengan integran pada soal, maka jawabanmu dijamin benar.`
    },
    {
      id: 'k12-bab3-s2',
      judul: '2. Integral Tak Tentu Fungsi Aljabar dan Sifat-Sifatnya',
      materi: String.raw`Kebalikan dari aturan pangkat pada turunan (di mana pangkat dikali ke depan lalu dikurangi satu) adalah **aturan pangkat pada integral**: pangkat variabel **ditambah satu** terlebih dahulu, lalu koefisiennya **dibagi dengan pangkat baru tersebut** (berlaku untuk setiap $n \neq -1$).

Sebelum menerapkan rumus pangkat, perhatikan dua aturan persiapan aljabar berikut:
1. Bentuk akar atau pecahan berpangkat di penyebut harus diubah menjadi eksponen: $\sqrt[m]{x^k} = x^{k/m}$ dan $\frac{1}{x^k} = x^{-k}$.
2. Bentuk perkalian sederhana seperti $(2x - 1)(x + 3)$ atau kuadrat $(x + 2)^2$ harus **diuraikan terlebih dahulu** menjadi penjumlahan/pengurangan suku-suku, karena integral **tidak** dapat dipecah langsung terhadap perkalian ($\int (u \cdot v)\,dx \neq \int u\,dx \cdot \int v\,dx$).`,
      rumus: [
        {
          nama: 'Rumus Dasar Integral Fungsi Aljabar',
          formula: String.raw`\int k\,dx = kx + C \qquad \text{dan} \qquad \int a x^n\,dx = \frac{a}{n + 1}x^{n + 1} + C, \quad n \neq -1`,
          keterangan: String.raw`Untuk kasus khusus $n = -1$, yaitu $\int \frac{1}{x}\,dx$, hasilnya adalah fungsi logaritma natural $\ln|x| + C$.`
        },
        {
          nama: 'Sifat Kelinearan Integral Tak Tentu',
          formula: String.raw`\int \left[ k \cdot f(x) \pm m \cdot g(x) \right] dx = k \int f(x)\,dx \pm m \int g(x)\,dx`,
          keterangan: String.raw`Konstanta pengali dapat dikeluarkan ke depan tanda integral, dan penjumlahan/pengurangan dapat diintegralkan suku demi suku.`
        }
      ],
      catatanPenting: String.raw`Hati-hati saat menambah $1$ pada pangkat negatif! Sebagai contoh, $\int x^{-3}\,dx = \frac{1}{-3 + 1}x^{-3 + 1} + C = -\frac{1}{2}x^{-2} + C$ (pangkatnya naik menjadi $-2$, **bukan** $-4$).`
    },
    {
      id: 'k12-bab3-s3',
      judul: '3. Metode Substitusi Sederhana',
      materi: String.raw`Apabila integran memuat fungsi komposisi berpangkat tinggi atau di dalam akar seperti $\int 6x(x^2 + 4)^7\,dx$, menguraikan pangkat tujuh jelas tidak efisien. Perhatikan bahwa di luar kurung terdapat faktor $6x$, yang merupakan kelipatan dari turunan isi kurung $(x^2 + 4)' = 2x$!

Kondisi inilah ciri khas penggunaan **metode substitusi** (kebalikan dari aturan rantai pada turunan):
1. Misalkan fungsi di dalam kurung/akar sebagai variabel baru $u = g(x)$.
2. Turunkan untuk memperoleh diferensial $du = g'(x)\,dx$, lalu nyatakan sisa faktor dalam $du$.
3. Integralkan bentuk sederhana terhadap $u$, kemudian kembalikan $u$ ke fungsi semula $g(x)$.`,
      rumus: [
        {
          nama: 'Rumus Umum Integral Substitusi',
          formula: String.raw`\int f\left(g(x)\right) \cdot g'(x)\,dx = \int f(u)\,du \quad \text{dengan } u = g(x)`,
          keterangan: String.raw`Khusus bentuk pangkat: $\int [u(x)]^n \cdot u'(x)\,dx = \frac{1}{n + 1}[u(x)]^{n + 1} + C$ untuk $n \neq -1$.`
        },
        {
          nama: 'Rumus Cepat Substitusi Linear',
          formula: String.raw`\int (ax + b)^n\,dx = \frac{1}{a(n + 1)}(ax + b)^{n + 1} + C, \quad a \neq 0,\; n \neq -1`,
          keterangan: String.raw`Jangan lupa membagi hasilnya dengan koefisien $a$ dari bentuk linear $(ax + b)$.`
        }
      ],
      catatanPenting: String.raw`Pada perhitungan **integral tentu** dengan metode substitusi, kamu sangat disarankan untuk **sekalian mengubah batas bawah dan batas atas** dari nilai $x$ menjadi nilai $u = g(x)$, sehingga tidak perlu lagi mengembalikan $u$ ke dalam $x$!`
    },
    {
      id: 'k12-bab3-s4',
      judul: '4. Integral Tentu dan Sifat-Sifat Batas Integrasi',
      materi: String.raw`**Integral tentu** dari fungsi kontinu $f(x)$ pada interval tertutup $[a, b]$, ditulis $\int_a^b f(x)\,dx$, menghasilkan sebuah **nilai bilangan real tertentu** (tanpa konstanta $+ C$, karena $C$ saling menghilangkan saat dikurangkan). Berdasarkan **Teorema Dasar Kalkulus**, nilai tersebut dihitung dari selisih antiturunan $F(x)$ di batas atas $b$ dengan batas bawah $a$.

Selain sifat kelinearan yang sama seperti integral tak tentu, integral tentu memiliki sifat-sifat khusus terkait batas integrasinya:
- **Batas Bawah Sama dengan Batas Atas**: $\int_a^a f(x)\,dx = 0$.
- **Pembalikan Batas**: Menukar batas atas dan batas bawah mengubah tanda hasil integral menjadi lawannya.
- **Sifat Aditif Selang**: Pengintegralan dari $a$ ke $c$ lalu dilanjut dari $c$ ke $b$ sama dengan pengintegralan langsung dari $a$ ke $b$.`,
      rumus: [
        {
          nama: 'Teorema Dasar Kalkulus (Integral Tentu)',
          formula: String.raw`\int_a^b f(x)\,dx = \left[ F(x) \right]_a^b = F(b) - F(a)`,
          keterangan: String.raw`$F(x)$ adalah sembarang antiturunan dari $f(x)$ (yakni $F'(x) = f(x)$), dengan $a$ batas bawah dan $b$ batas atas.`
        },
        {
          nama: 'Sifat Pembalikan Batas & Penjumlahan Selang',
          formula: String.raw`\int_b^a f(x)\,dx = -\int_a^b f(x)\,dx \qquad \text{dan} \qquad \int_a^c f(x)\,dx + \int_c^b f(x)\,dx = \int_a^b f(x)\,dx`,
          keterangan: String.raw`Sifat aditif tetap berlaku meskipun titik $c$ berada di luar interval $[a, b]$, asalkan $f$ terintegralkan.`
        }
      ],
      catatanPenting: String.raw`Selalu gunakan tanda kurung saat mengurangi $F(b) - \left(F(a)\right)$, terutama ketika $F(a)$ memuat beberapa suku bertanda negatif, agar tidak terjadi kesalahan tanda minus!`
    },
    {
      id: 'k12-bab3-s5',
      judul: '5. Luas Daerah di Bawah Kurva dan di Antara Dua Kurva',
      materi: String.raw`Dalam geometri, **luas daerah** selalu bernilai tak-negatif ($L \ge 0$), sedangkan nilai integral tentu dapat bernilai negatif apabila kurva berada di bawah sumbu-$x$. Oleh sebab itu, perhatikan posisi grafik terhadap sumbu-$x$:
1. **Di atas sumbu-$x$** ($f(x) \ge 0$ pada $[a, b]$): $L = \int_a^b f(x)\,dx$.
2. **Di bawah sumbu-$x$** ($f(x) \le 0$ pada $[a, b]$): $L = -\int_a^b f(x)\,dx = \left|\int_a^b f(x)\,dx\right|$.
3. **Memotong sumbu-$x$ di $c \in (a, b)$**: Daerah **wajib dipecah** di titik potong $c$ menjadi $L = \int_a^c |f(x)|\,dx + \int_c^b |f(x)|\,dx$.

Untuk daerah tertutup yang dibatasi oleh **dua kurva** $y_1 = f(x)$ (kurva batas atas) dan $y_2 = g(x)$ (kurva batas bawah) dari $x = a$ sampai $x = b$, luasnya adalah integral dari selisih **(kurva atas dikurangi kurva bawah)**, tanpa peduli apakah daerah tersebut berada di atas atau di bawah sumbu-$x$!`,
      rumus: [
        {
          nama: 'Luas Daerah di Antara Dua Kurva',
          formula: String.raw`L = \int_a^b \left[ f_{\text{atas}}(x) - g_{\text{bawah}}(x) \right] dx`,
          keterangan: String.raw`Batas $a$ dan $b$ diperoleh dari absis titik potong kedua kurva melalui persamaan $f(x) = g(x)$.`
        },
        {
          nama: 'Rumus Cepat Luas Daerah Parabola-Garis / Dua Parabola',
          formula: String.raw`L = \frac{D\sqrt{D}}{6a^2} \quad \text{dengan } D = b^2 - 4ac`,
          keterangan: String.raw`Hanya berlaku untuk daerah tertutup penuh di antara dua titik potong persamaan gabungan $ax^2 + bx + c = 0$ ($D > 0$) tanpa dipotong garis batas vertikal lain.`
        }
      ],
      catatanPenting: String.raw`Rumus cepat $\frac{D\sqrt{D}}{6a^2}$ sangat ampuh untuk mengecek atau menjawab cepat soal PG TKA, tetapi **jangan dipakai** jika daerahnya dibatasi tambahan oleh garis vertikal $x = k$ yang bukan titik potong kedua kurva!`
    },
    {
      id: 'k12-bab3-s6',
      judul: '6. Penerapan Integral dalam Geometri, Kinematika, dan Akumulasi',
      materi: String.raw`Karena integral adalah balikan dari laju perubahan, setiap besaran yang diketahui fungsi lajunya dapat dikembalikan ke besaran totalnya menggunakan integral:

1. **Menentukan Persamaan Kurva dari Gradien**: Jika diketahui rumus gradien garis singgung $m = \frac{dy}{dx} = f'(x)$ dan satu titik $(x_1, y_1)$ pada kurva, maka persamaan kurvanya diperoleh dari $y = \int f'(x)\,dx$.
2. **Kinematika Gerak Lurus**: Kecepatan merupakan integral dari percepatan $v(t) = v(t_0) + \int_{t_0}^t a(\tau)\,d\tau$, dan posisi benda merupakan integral dari kecepatan $s(t) = s(t_0) + \int_{t_0}^t v(\tau)\,d\tau$.
3. **Akumulasi Laju Perubahan**: Jika $R(t)$ adalah laju perubahan suatu kuantitas (seperti debit pengisian air dalam liter/menit atau biaya marjinal produksi), maka $\int_{t_1}^{t_2} R(t)\,dt$ menyatakan pertambahan bersih kuantitas tersebut dari waktu $t_1$ hingga $t_2$.`,
      rumus: [
        {
          nama: 'Hubungan Posisi, Kecepatan, dan Percepatan',
          formula: String.raw`v(t) = \int a(t)\,dt \qquad \text{dan} \qquad s(t) = s(0) + \int_0^t v(\tau)\,d\tau`,
          keterangan: String.raw`Perpindahan bersih pada selang $[t_1, t_2]$ adalah $\Delta s = \int_{t_1}^{t_2} v(t)\,dt$, sedangkan jarak tempuh total adalah $\int_{t_1}^{t_2} |v(t)|\,dt$.`
        }
      ],
      catatanPenting: String.raw`Dalam soal akumulasi (seperti volume air di dalam tangki), jangan lupa menambahkan **nilai awal** $V(0)$ ke hasil integral pertambahan volumenya: $V(T) = V(0) + \int_0^T R(t)\,dt$.`
    }
  ],

  contohSoal: [
    {
      id: 'k12-bab3-cs1',
      tingkat: 'Mudah',
      judul: 'Menentukan Persamaan Kurva dari Gradien Garis Singgung',
      soal: String.raw`Gradien garis singgung suatu kurva di setiap titik $(x, y)$ dinyatakan oleh $\frac{dy}{dx} = 6x^2 - 4x + 3$. Jika kurva tersebut melalui titik $(1, 5)$, tentukan persamaan kurva tersebut!`,
      langkahPembahasan: [
        String.raw`Integralkan fungsi gradien $\frac{dy}{dx}$ terhadap $x$ untuk memperoleh persamaan umum kurva $y$: $$y = \int (6x^2 - 4x + 3)\,dx = \frac{6}{3}x^3 - \frac{4}{2}x^2 + 3x + C = 2x^3 - 2x^2 + 3x + C$$`,
        String.raw`Gunakan syarat bahwa kurva melalui titik $(1, 5)$ dengan menyubstitusikan $x = 1$ dan $y = 5$: $$5 = 2(1)^3 - 2(1)^2 + 3(1) + C \implies 5 = 2 - 2 + 3 + C \implies C = 2$$`,
        String.raw`Substitusikan nilai $C = 2$ kembali ke persamaan kurva sehingga diperoleh hasil akhir.`
      ],
      jawabanAkhir: String.raw`$y = 2x^3 - 2x^2 + 3x + 2$`
    },
    {
      id: 'k12-bab3-cs2',
      tingkat: 'Sedang',
      judul: 'Integral Tentu Bentuk Akar dengan Metode Substitusi',
      soal: String.raw`Hitunglah nilai dari $\int_0^2 6x\sqrt{2x^2 + 1}\,dx$.`,
      langkahPembahasan: [
        String.raw`Misalkan ekspresi di dalam akar sebagai $u = 2x^2 + 1$. Turunkan kedua ruas: $du = 4x\,dx \implies x\,dx = \frac{1}{4}\,du$, sehingga $6x\,dx = \frac{6}{4}\,du = \frac{3}{2}\,du$.`,
        String.raw`Ubah batas-batas integrasi dari variabel $x$ ke variabel $u$: untuk $x = 0 \implies u = 2(0)^2 + 1 = 1$, dan untuk $x = 2 \implies u = 2(2)^2 + 1 = 9$.`,
        String.raw`Tulis ulang dan hitung integral tentu dalam variabel $u$: $$\int_1^9 \frac{3}{2} u^{1/2}\,du = \left[ \frac{3}{2} \cdot \frac{2}{3} u^{3/2} \right]_1^9 = \left[ u^{3/2} \right]_1^9$$`,
        String.raw`Evaluasi pada batas atas dan batas bawah: $9^{3/2} - 1^{3/2} = (\sqrt{9})^3 - 1^3 = 3^3 - 1 = 27 - 1 = 26$.`
      ],
      jawabanAkhir: String.raw`$26$`
    },
    {
      id: 'k12-bab3-cs3',
      tingkat: 'Sulit',
      judul: 'Menghitung Luas Daerah Tertutup di Antara Parabola dan Garis',
      soal: String.raw`Tentukan luas daerah tertutup yang dibatasi oleh parabola $y = 6x - x^2$ dan garis lurus $y = x + 4$.`,
      langkahPembahasan: [
        String.raw`Tentukan absis titik-titik potong kedua kurva dengan menyamakan kedua persamaan $y$: $$6x - x^2 = x + 4 \implies x^2 - 5x + 4 = 0 \implies (x - 1)(x - 4) = 0$$ Diperoleh batas integrasi $x = 1$ sampai $x = 4$.`,
        String.raw`Uji satu titik di dalam $(1, 4)$, misalnya $x = 2$: pada parabola $y = 6(2) - 4 = 8$, sedangkan pada garis $y = 2 + 4 = 6$. Berarti parabola berada di atas garis.`,
        String.raw`Susun dan hitung integral luas daerah $L = \int_1^4 \left[(6x - x^2) - (x + 4)\right] dx$: $$L = \int_1^4 (-x^2 + 5x - 4)\,dx = \left[ -\frac{1}{3}x^3 + \frac{5}{2}x^2 - 4x \right]_1^4$$`,
        String.raw`Substitusikan batas-batasnya: untuk $x = 4$ diperoleh $-\frac{64}{3} + 40 - 16 = \frac{8}{3}$; untuk $x = 1$ diperoleh $-\frac{1}{3} + \frac{5}{2} - 4 = -\frac{11}{6}$. Maka $L = \frac{8}{3} - \left(-\frac{11}{6}\right) = \frac{16 + 11}{6} = \frac{27}{6} = \frac{9}{2}$ satuan luas. (Verifikasi rumus cepat: $D = (-5)^2 - 4(1)(4) = 9 \implies L = \frac{9\sqrt{9}}{6(1)^2} = \frac{27}{6} = \frac{9}{2}$).`
      ],
      jawabanAkhir: String.raw`$\frac{9}{2}\text{ satuan luas}$`
    }
  ],

  latihanSoal: [
    {
      id: 'k12-bab3-q1',
      tipe: 'Konseptual',
      tingkat: 'Mudah',
      pertanyaan: String.raw`Diketahui $F(x)$ adalah suatu antiturunan dari fungsi kontinu $f(x)$ pada interval $[a, b]$ dengan $F(a) = -3$ dan $F(b) = 7$. Nilai dari $\int_a^b 2f(x)\,dx + \int_b^a f(x)\,dx$ adalah ...`,
      pilihan: [
        String.raw`$4$`,
        String.raw`$10$`,
        String.raw`$14$`,
        String.raw`$20$`,
        String.raw`$30$`
      ],
      kunciIndex: 1,
      pembahasan: String.raw`Gunakan sifat pembalikan batas $\int_b^a f(x)\,dx = -\int_a^b f(x)\,dx$:
$$\int_a^b 2f(x)\,dx + \int_b^a f(x)\,dx = 2\int_a^b f(x)\,dx - \int_a^b f(x)\,dx = \int_a^b f(x)\,dx$$
Berdasarkan Teorema Dasar Kalkulus, $\int_a^b f(x)\,dx = F(b) - F(a) = 7 - (-3) = 10$.`
    },
    {
      id: 'k12-bab3-q2',
      tipe: 'Prosedural',
      tingkat: 'Mudah',
      pertanyaan: String.raw`Hasil dari integral tak tentu $\int \left(4x^3 - 6x^2 + \frac{2}{x^2}\right) dx$ untuk $x \neq 0$ adalah ...`,
      pilihan: [
        String.raw`$x^4 - 2x^3 - \frac{2}{x} + C$`,
        String.raw`$x^4 - 2x^3 + \frac{2}{x} + C$`,
        String.raw`$x^4 - 3x^3 - \frac{2}{x} + C$`,
        String.raw`$x^4 - 2x^3 - \frac{1}{x^3} + C$`,
        String.raw`$12x^2 - 12x - \frac{4}{x^3} + C$`
      ],
      kunciIndex: 0,
      pembahasan: String.raw`Ubah suku pecahan menjadi pangkat negatif: $\frac{2}{x^2} = 2x^{-2}$.
Integralkan suku demi suku dengan aturan pangkat:
$$\int (4x^3 - 6x^2 + 2x^{-2})\,dx = \frac{4}{4}x^4 - \frac{6}{3}x^3 + \frac{2}{-1}x^{-1} + C = x^4 - 2x^3 - \frac{2}{x} + C$$`
    },
    {
      id: 'k12-bab3-q3',
      tipe: 'Prosedural',
      tingkat: 'Mudah',
      pertanyaan: String.raw`Nilai dari $\int_1^3 (3x^2 - 4x + 2)\,dx$ adalah ...`,
      pilihan: [
        String.raw`$10$`,
        String.raw`$12$`,
        String.raw`$14$`,
        String.raw`$15$`,
        String.raw`$16$`
      ],
      kunciIndex: 2,
      pembahasan: String.raw`Cari antiturunannya lalu evaluasi dari batas bawah $1$ ke batas atas $3$:
$$\left[ x^3 - 2x^2 + 2x \right]_1^3 = \left(3^3 - 2(3)^2 + 2(3)\right) - \left(1^3 - 2(1)^2 + 2(1)\right) = (27 - 18 + 6) - (1 - 2 + 2) = 15 - 1 = 14$$`
    },
    {
      id: 'k12-bab3-q4',
      tipe: 'Prosedural',
      tingkat: 'Sedang',
      pertanyaan: String.raw`Hasil dari $\int (2x - 3)(x^2 - 3x + 5)^4\,dx$ adalah ...`,
      pilihan: [
        String.raw`$\frac{1}{4}(x^2 - 3x + 5)^4 + C$`,
        String.raw`$\frac{1}{5}(2x - 3)(x^2 - 3x + 5)^5 + C$`,
        String.raw`$\frac{1}{10}(x^2 - 3x + 5)^5 + C$`,
        String.raw`$\frac{1}{5}(x^2 - 3x + 5)^5 + C$`,
        String.raw`$(x^2 - 3x + 5)^5 + C$`
      ],
      kunciIndex: 3,
      pembahasan: String.raw`Gunakan metode substitusi: misalkan $u = x^2 - 3x + 5$, maka $du = (2x - 3)\,dx$.
Integral berubah langsung menjadi:
$$\int u^4\,du = \frac{1}{5}u^5 + C = \frac{1}{5}(x^2 - 3x + 5)^5 + C$$`
    },
    {
      id: 'k12-bab3-q5',
      tipe: 'Penalaran',
      tingkat: 'Sedang',
      pertanyaan: String.raw`Diketahui $\int_1^4 f(x)\,dx = 6$ dan $\int_2^4 f(x)\,dx = -2$. Nilai dari $\int_1^2 \left(3f(x) - 2x\right) dx$ adalah ...`,
      pilihan: [
        String.raw`$9$`,
        String.raw`$12$`,
        String.raw`$15$`,
        String.raw`$18$`,
        String.raw`$21$`
      ],
      kunciIndex: 4,
      pembahasan: String.raw`Berdasarkan sifat aditif selang integral tentu:
$$\int_1^4 f(x)\,dx = \int_1^2 f(x)\,dx + \int_2^4 f(x)\,dx \implies 6 = \int_1^2 f(x)\,dx + (-2) \implies \int_1^2 f(x)\,dx = 8$$
Selanjutnya gunakan sifat kelinearan integral:
$$\int_1^2 (3f(x) - 2x)\,dx = 3\int_1^2 f(x)\,dx - \left[x^2\right]_1^2 = 3(8) - (2^2 - 1^2) = 24 - 3 = 21$$`
    },
    {
      id: 'k12-bab3-q6',
      tipe: 'Penalaran',
      tingkat: 'Sedang',
      pertanyaan: String.raw`Jika $\int_1^p (2x - 3)\,dx = 12$ dengan syarat $p > 1$, maka nilai konstanta $p$ adalah ...`,
      pilihan: [
        String.raw`$3$`,
        String.raw`$4$`,
        String.raw`$5$`,
        String.raw`$6$`,
        String.raw`$7$`
      ],
      kunciIndex: 2,
      pembahasan: String.raw`Hitung integral tentu dalam $p$:
$$\left[x^2 - 3x\right]_1^p = 12 \implies (p^2 - 3p) - (1^2 - 3 \cdot 1) = 12$$
$$p^2 - 3p - (-2) = 12 \implies p^2 - 3p - 10 = 0 \implies (p - 5)(p + 2) = 0$$
Karena disyaratkan $p > 1$, maka nilai yang memenuhi adalah $p = 5$.`
    },
    {
      id: 'k12-bab3-q7',
      tipe: 'Prosedural',
      tingkat: 'Sedang',
      pertanyaan: String.raw`Luas daerah yang dibatasi oleh kurva $y = x^2 - 4$, sumbu-$x$, garis $x = 0$, dan garis $x = 3$ adalah ... satuan luas.`,
      pilihan: [
        String.raw`$3$`,
        String.raw`$\frac{16}{3}$`,
        String.raw`$6$`,
        String.raw`$\frac{23}{3}$`,
        String.raw`$9$`
      ],
      kunciIndex: 3,
      pembahasan: String.raw`Waspada! Kurva $y = x^2 - 4$ memotong sumbu-$x$ di $x = 2$ yang berada di dalam interval $[0, 3]$:
- Pada $[0, 2]$, kurva berada **di bawah** sumbu-$x$ ($y \le 0$):
  $L_1 = -\int_0^2 (x^2 - 4)\,dx = -\left[\frac{1}{3}x^3 - 4x\right]_0^2 = -\left(\frac{8}{3} - 8\right) = \frac{16}{3}$.
- Pada $[2, 3]$, kurva berada **di atas** sumbu-$x$ ($y \ge 0$):
  $L_2 = \int_2^3 (x^2 - 4)\,dx = \left[\frac{1}{3}x^3 - 4x\right]_2^3 = (9 - 12) - \left(-\frac{16}{3}\right) = -3 + \frac{16}{3} = \frac{7}{3}$.
Maka luas totalnya adalah $L = L_1 + L_2 = \frac{16}{3} + \frac{7}{3} = \frac{23}{3}$ satuan luas.`
    },
    {
      id: 'k12-bab3-q8',
      tipe: 'Prosedural',
      tingkat: 'Sulit',
      pertanyaan: String.raw`Luas daerah tertutup yang dibatasi oleh dua parabola $y = x^2 - 2x$ dan $y = 4 - x^2$ adalah ... satuan luas.`,
      pilihan: [
        String.raw`$9$`,
        String.raw`$\frac{20}{3}$`,
        String.raw`$8$`,
        String.raw`$\frac{27}{2}$`,
        String.raw`$12$`
      ],
      kunciIndex: 0,
      pembahasan: String.raw`Cari titik potong kedua parabola:
$x^2 - 2x = 4 - x^2 \implies 2x^2 - 2x - 4 = 0 \implies x^2 - x - 2 = 0 \implies (x - 2)(x + 1) = 0$.
Batas integrasi adalah $x = -1$ sampai $x = 2$, dengan parabola $y = 4 - x^2$ di bagian atas (uji $x = 0$: $4 > 0$).
$$L = \int_{-1}^2 \left[(4 - x^2) - (x^2 - 2x)\right] dx = \int_{-1}^2 (-2x^2 + 2x + 4)\,dx = \left[-\frac{2}{3}x^3 + x^2 + 4x\right]_{-1}^2$$
$$L = \left(-\frac{16}{3} + 4 + 8\right) - \left(\frac{2}{3} + 1 - 4\right) = \frac{20}{3} - \left(-\frac{7}{3}\right) = \frac{27}{3} = 9$$
(Atau dengan rumus cepat pada $2x^2 - 2x - 4 = 0$: $D = (-2)^2 - 4(2)(-4) = 36 \implies L = \frac{36\sqrt{36}}{6 \cdot 2^2} = \frac{216}{24} = 9$).`
    },
    {
      id: 'k12-bab3-q9',
      tipe: 'Kontekstual',
      tingkat: 'Sedang',
      pertanyaan: String.raw`Sebuah drone pengujian bergerak sepanjang lintasan lurus dengan posisi awal $s(0) = 4\text{ meter}$ dan fungsi kecepatan $v(t) = 3t^2 - 8t + 5$ (dalam m/s). Posisi drone pada saat $t = 3\text{ detik}$ adalah ...`,
      pilihan: [
        String.raw`$6\text{ m}$`,
        String.raw`$10\text{ m}$`,
        String.raw`$12\text{ m}$`,
        String.raw`$14\text{ m}$`,
        String.raw`$16\text{ m}$`
      ],
      kunciIndex: 1,
      pembahasan: String.raw`Posisi benda pada saat $t = 3$ merupakan penjumlahan posisi awal dengan integral tentu fungsi kecepatan dari $t = 0$ sampai $t = 3$:
$$s(3) = s(0) + \int_0^3 (3t^2 - 8t + 5)\,dt = 4 + \left[t^3 - 4t^2 + 5t\right]_0^3$$
$$s(3) = 4 + (27 - 36 + 15) = 4 + 6 = 10\text{ m}$$`
    },
    {
      id: 'k12-bab3-q10',
      tipe: 'Kontekstual',
      tingkat: 'Sulit',
      pertanyaan: String.raw`Sebuah tangki penyimpanan air mula-mula berisi $150\text{ liter}$ air. Kemudian air dialirkan masuk ke dalam tangki dengan laju debit $R(t) = \frac{60}{\sqrt{2t + 1}}$ liter/menit ($t$ menyatakan waktu dalam menit). Total volume air di dalam tangki setelah pengisian berlangsung selama $12\text{ menit}$ adalah ...`,
      pilihan: [
        String.raw`$240\text{ liter}$`,
        String.raw`$300\text{ liter}$`,
        String.raw`$330\text{ liter}$`,
        String.raw`$360\text{ liter}$`,
        String.raw`$390\text{ liter}$`
      ],
      kunciIndex: 4,
      pembahasan: String.raw`Hitung pertambahan volume air selama $12$ menit dengan integral substitusi:
Misalkan $u = 2t + 1 \implies du = 2\,dt \implies dt = \frac{1}{2}\,du$.
Ubah batas: saat $t = 0 \implies u = 1$; saat $t = 12 \implies u = 25$.
$$\Delta V = \int_0^{12} 60(2t + 1)^{-1/2}\,dt = \int_1^{25} 30 u^{-1/2}\,du = \left[30 \cdot 2 u^{1/2}\right]_1^{25} = 60(\sqrt{25} - \sqrt{1}) = 60(5 - 1) = 240\text{ liter}$$
Total volume air di dalam tangki pada $t = 12$ adalah $V(12) = V(0) + \Delta V = 150 + 240 = 390\text{ liter}$.`
    }
  ],

  rangkuman: [
    {
      judul: 'Integral Tak Tentu (Antiturunan)',
      poin: String.raw`Pengintegralan fungsi aljabar menaikkan pangkat sebesar satu lalu membagi koefisien dengan pangkat baru tersebut, disertai konstanta integrasi $C$.`,
      rumusKunci: String.raw`\int a x^n\,dx = \frac{a}{n + 1}x^{n + 1} + C, \quad n \neq -1`
    },
    {
      judul: 'Metode Substitusi Sederhana',
      poin: String.raw`Digunakan ketika integran memuat fungsi komposisi $f(g(x))$ yang dikalikan dengan turunan fungsi dalamnya $g'(x)$.`,
      rumusKunci: String.raw`\int \left[u(x)\right]^n u'(x)\,dx = \frac{1}{n + 1}\left[u(x)\right]^{n + 1} + C`
    },
    {
      judul: 'Teorema Dasar Kalkulus (Integral Tentu)',
      poin: String.raw`Nilai integral tentu dari batas bawah $a$ hingga batas atas $b$ sama dengan selisih nilai antiturunan $F(b) - F(a)$.`,
      rumusKunci: String.raw`\int_a^b f(x)\,dx = F(b) - F(a)`
    },
    {
      judul: 'Luas Daerah di Antara Dua Kurva',
      poin: String.raw`Luas daerah tertutup di antara kurva atas $f(x)$ dan kurva bawah $g(x)$ pada selang $[a, b]$ selalu tak-negatif.`,
      rumusKunci: String.raw`L = \int_a^b \left[f_{\text{atas}}(x) - g_{\text{bawah}}(x)\right] dx \quad \left(\text{Kuadratik: } L = \frac{D\sqrt{D}}{6a^2}\right)`
    }
  ]
};

const bab4 = {
  id: 'k12-bab4',
  grade: 12,
  gradeCategory: 'ADVANCED',
  chapterNumber: 4,
  title: 'Geometri Ruang',
  subtitle: 'Kedudukan, jarak proyeksi ortogonal, dan besar sudut antara titik, garis, serta bidang pada dimensi tiga',
  icon: '🧊',
  color: '#0ea5e9',
  difficulty: 'Lanjutan',
  estimatedMinutes: 70,
  isEnrichment: false,
  curriculumNote: 'Materi inti Geometri Dimensi Tiga SMA/SMK yang menguji penalaran spasial tingkat tinggi pada TKA.',
  relatedLevelRange: [96, 100],

  pengantar: {
    ringkasan: String.raw`Kita hidup dan beraktivitas di dalam dunia berdimensi tiga. **Geometri Ruang** (Dimensi Tiga) melatih kemampuan visualisasi spasial untuk menganalisis hubungan posisi, jarak terpendek, dan kemiringan sudut antara titik, garis, serta bidang di dalam bangun ruang seperti kubus, balok, prisma, dan limas.

Kunci sukses menaklukkan soal-soal Geometri Ruang dalam TKA bukanlah menghafal puluhan rumus jadi, melainkan **kemampuan mengiris dan mengekstrak sebuah segitiga bidang datar (2D)** dari dalam bangun ruang (3D), lalu menyelesaikannya secara elegan menggunakan Teorema Pythagoras, perbandingan luas segitiga, atau Aturan Kosinus!`,
    aplikasiNyata: [
      {
        judul: 'Konstruksi Rangka Atap & Arsitektur Bangunan',
        deskripsi: String.raw`Arsitek dan insinyur sipil menghitung panjang kuda-kuda baja serta kemiringan sudut pertemuan antarbidang atap limas agar air hujan mengalir lancar dan beban angin terdistribusi aman.`
      },
      {
        judul: 'Penempatan Kamera CCTV, Sensor, & Tata Cahaya Ruangan',
        deskripsi: String.raw`Penentuan jarak jangkauan sorot serta sudut kemiringan (*tilt angle*) kamera pengawas di sudut plafon aula menuju titik objek di lantai memanfaatkan konsep jarak dan sudut garis terhadap bidang.`
      }
    ]
  },

  tujuanPembelajaran: [
    String.raw`Mengidentifikasi kedudukan antara titik, garis, dan bidang dalam ruang, khususnya membedakan garis berpotongan, sejajar, dan bersilangan.`,
    String.raw`Menghitung jarak antartitik pada kubus, balok, dan limas menggunakan konstruksi segitiga siku-siku di ruang.`,
    String.raw`Menentukan jarak titik ke garis menggunakan proyeksi tegak lurus, kesamaan luas segitiga, atau Aturan Kosinus.`,
    String.raw`Menentukan jarak titik ke bidang melalui bidang irisan tegak lurus dan sifat simetri bangun ruang.`,
    String.raw`Menghitung nilai perbandingan trigonometri maupun besar sudut antara garis dan bidang serta sudut antara dua bidang.`
  ],

  subbab: [
    {
      id: 'k12-bab4-s1',
      judul: '1. Kedudukan Titik, Garis, dan Bidang dalam Ruang',
      materi: String.raw`Pada penamaan standar kubus atau balok $ABCD.EFGH$, bidang alas dinamai $ABCD$ berlawanan arah jarum jam, sedangkan bidang tutup $EFGH$ ditempatkan tepat di atasnya sehingga rusuk-rusuk tegaknya adalah $AE$, $BF$, $CG$, dan $DH$.

Memahami kedudukan unsur-unsur ruang sangat krusial sebelum menghitung jarak dan sudut:
1. **Kedudukan Titik**: Titik dapat terletak *pada* garis/bidang (dilalui oleh garis/bidang) atau *di luar* garis/bidang.
2. **Kedudukan Dua Garis dalam Ruang**:
   - **Berimpit**: memiliki tak hingga titik persekutuan.
   - **Berpotongan**: terletak pada satu bidang yang sama (sebidang) dan bertemu tepat di satu titik (misal $AB$ dan $BC$ di titik $B$).
   - **Sejajar**: terletak pada satu bidang yang sama namun tidak pernah berpotongan (misal $AB \parallel HG$ pada bidang diagonal $ABGH$).
   - **Bersilangan (*Skew Lines*)**: **tidak sebidang**, sehingga tidak sejajar dan tidak pula berpotongan! Contoh klasik pada kubus adalah garis $AB$ dengan $CG$, atau diagonal $AC$ dengan rusuk $DH$.
3. **Garis terhadap Bidang & Dua Bidang**: Garis dapat terletak pada bidang, sejajar bidang, atau menembus (memotong) bidang di satu titik. Dua bidang yang berbeda dapat saling **sejajar** (misal $ABCD \parallel EFGH$ dan $AFH \parallel BDG$) atau **berpotongan** sepanjang tepat satu **garis potong**.`,
      rumus: [
        {
          nama: 'Syarat Garis Tegak Lurus Bidang',
          formula: String.raw`g \perp \alpha \iff \text{garis } g \text{ tegak lurus terhadap minimal dua garis berpotongan pada bidang } \alpha`,
          keterangan: String.raw`Jika $g \perp \alpha$, maka otomatis garis $g$ tegak lurus terhadap **setiap** garis yang terletak pada bidang $\alpha$!`
        }
      ],
      catatanPenting: String.raw`Jangan terkecoh oleh gambar perspektif 2D di kertas! Dua garis yang tampak menyilang pada gambar kubus (seperti $AC$ dan $BF$) sebenarnya **tidak berpotongan** di ruang nyata, melainkan saling **bersilangan**.`
    },
    {
      id: 'k12-bab4-s2',
      judul: '2. Jarak Antartitik pada Bangun Ruang',
      materi: String.raw`Jarak antara dua titik $P$ dan $Q$ di dalam ruang adalah panjang ruas garis lurus terpendek $PQ$. Strategi utamanya adalah mencari sebuah titik bantu $R$ sedemikian sehingga terbentuk **segitiga siku-siku** $\triangle PRQ$ (biasanya menggunakan fakta bahwa rusuk tegak kubus/balok tegak lurus terhadap seluruh garis pada bidang alas maupun tutup).

Pada kubus dengan panjang rusuk $a$, terdapat beberapa ukuran patokan dasar yang wajib dikuasai di luar kepala karena menjadi komponen penyusun hampir semua soal dimensi tiga:
- **Diagonal Bidang (Sisi)** seperti $AC$, $BG$, $AF$: panjangnya $a\sqrt{2}$.
- **Diagonal Ruang** seperti $AG$, $HB$, $EC$, $DF$: panjangnya $a\sqrt{3}$.
- **Jarak Titik Sudut ke Titik Tengah Rusuk Berhadapan**: pada sisi yang sama bernilai $\frac{1}{2}a\sqrt{5}$ (dari $\sqrt{a^2 + (\frac{1}{2}a)^2}$), sedangkan melintasi ruang (misal $A$ ke tengah $CG$) bernilai $\frac{3}{2}a$ (dari $\sqrt{(a\sqrt{2})^2 + (\frac{1}{2}a)^2} = \sqrt{\frac{9}{4}a^2}$).`,
      rumus: [
        {
          nama: 'Diagonal Bidang & Diagonal Ruang Kubus (Rusuk a)',
          formula: String.raw`d_{\text{bidang}} = a\sqrt{2} \qquad \text{dan} \qquad d_{\text{ruang}} = a\sqrt{3}`,
          keterangan: String.raw`Untuk balok berukuran panjang $p$, lebar $l$, dan tinggi $t$, panjang diagonal ruangnya adalah $d_{\text{ruang}} = \sqrt{p^2 + l^2 + t^2}$.`
        }
      ],
      catatanPenting: String.raw`Alternatif analitik: jika titik-titik berada pada kubus atau balok, kamu juga dapat meletakkan titik sudut $A(0,0,0)$ sebagai pusat koordinat Kartesius 3D, lalu menghitung jarak $P(x_1, y_1, z_1)$ ke $Q(x_2, y_2, z_2)$ dengan rumus $PQ = \sqrt{(x_2 - x_1)^2 + (y_2 - y_1)^2 + (z_2 - z_1)^2}$!`
    },
    {
      id: 'k12-bab4-s3',
      judul: '3. Jarak Titik ke Garis',
      materi: String.raw`Jarak dari titik $P$ ke garis $g$ adalah panjang ruas garis terpendek dari $P$ ke proyeksi tegak lurusnya $P'$ pada garis $g$ (yakni $PP' \perp g$).

Langkah sistematis menentukan jarak titik $P$ ke garis $AB$:
1. Hubungkan titik $P$ ke dua titik pada garis (misal $A$ dan $B$) sehingga terbentuk **segitiga bantu $\triangle PAB$**, lalu hitung ketiga panjang sisinya ($PA$, $PB$, $AB$).
2. Kenali jenis $\triangle PAB$ untuk memilih cara tercepat mencari tinggi $t = PP'$ terhadap alas $AB$:
   - **Segitiga Sama Kaki** ($PA = PB$): proyeksi $P'$ jatuh tepat di **titik tengah** $AB$, cukup gunakan Pythagoras satu kali!
   - **Segitiga Siku-Siku** (misal siku-siku di $P$): gunakan **perbandingan luas segitiga** $\frac{1}{2} \cdot PA \cdot PB = \frac{1}{2} \cdot AB \cdot t$.
   - **Segitiga Sembarang**: cari $\cos A$ dengan Aturan Kosinus, ubah ke $\sin A = \sqrt{1 - \cos^2 A}$, lalu hitung $t = PA \cdot \sin A$.`,
      rumus: [
        {
          nama: 'Metode Perbandingan Luas pada Segitiga Siku-Siku',
          formula: String.raw`\text{Jika } \triangle PAB \text{ siku-siku di } P, \text{ maka } d(P, AB) = \frac{PA \cdot PB}{AB}`,
          keterangan: String.raw`Diturunkan langsung dari kesamaan rumus luas $\frac{1}{2} \times \text{alas}_1 \times \text{tinggi}_1 = \frac{1}{2} \times \text{alas}_2 \times \text{tinggi}_2$.`
        },
        {
          nama: 'Tinggi Segitiga Sama Sisi Bersisi s',
          formula: String.raw`t = \frac{1}{2}s\sqrt{3}`,
          keterangan: String.raw`Sering muncul pada segitiga yang dibentuk oleh tiga diagonal bidang kubus seperti $\triangle AFH$ atau $\triangle BDG$ ($s = a\sqrt{2}$).`
        }
      ],
      catatanPenting: String.raw`Jangan langsung berasumsi bahwa garis tinggi dari $P$ ke $AB$ membagi dua sama panjang ruas $AB$! Garis tinggi hanya jatuh di titik tengah $AB$ apabila segitiga $\triangle PAB$ terbukti sama kaki ($PA = PB$) atau sama sisi.`
    },
    {
      id: 'k12-bab4-s4',
      judul: '4. Jarak Titik ke Bidang',
      materi: String.raw`Jarak dari titik $P$ ke bidang $\alpha$ adalah panjang ruas garis proyeksi ortogonal $PP'$ dengan $P' \in \alpha$ sedemikian sehingga $PP' \perp \alpha$.

Trik paling efektif dalam mencari jarak titik $P$ ke suatu bidang miring (seperti bidang $BDG$ pada kubus atau sisi tegak $TBC$ pada limas) adalah membuat **bidang irisan pembantu** yang melalui titik $P$ dan memotong bidang $\alpha$ secara tegak lurus di sepanjang sebuah garis perwakilan $g$. Dengan demikian, masalah "jarak titik $P$ ke bidang $\alpha$" tereduksi menjadi masalah sederhana **"jarak titik $P$ ke garis perwakilan $g$"**!

Khusus pada kubus $ABCD.EFGH$ berusuk $a$, diagonal ruang $EC$ menembus tegak lurus dua bidang segitiga sama sisi yang sejajar, yaitu bidang $AFH$ dan bidang $BDG$, serta **terbagi menjadi tiga bagian yang sama panjang** ($\frac{1}{3}a\sqrt{3}$)!`,
      rumus: [
        {
          nama: 'Pembagian Diagonal Ruang Kubus oleh Bidang AFH dan BDG',
          formula: String.raw`d(C, BDG) = d(E, AFH) = \frac{1}{3}a\sqrt{3} \qquad \text{dan} \qquad d(E, BDG) = d(C, AFH) = \frac{2}{3}a\sqrt{3}`,
          keterangan: String.raw`Jarak antara kedua bidang sejajar $AFH$ dan $BDG$ juga bernilai $\frac{1}{3}a\sqrt{3}$.`
        }
      ],
      catatanPenting: String.raw`Perhatikan titik mana yang ditanyakan terhadap bidang $BDG$! Titik sudut terdekat $C$ berjarak $\frac{1}{3}$ diagonal ruang, sedangkan titik sudut terjauh di seberangnya ($E$) berjarak $\frac{2}{3}$ diagonal ruang.`
    },
    {
      id: 'k12-bab4-s5',
      judul: '5. Sudut antara Garis dan Bidang',
      materi: String.raw`Misalkan sebuah garis $g$ menembus bidang $\alpha$ di titik $A$ (tidak tegak lurus bidang). Ambil satu titik lain $P$ pada garis $g$, lalu proyeksikan secara tegak lurus ke bidang $\alpha$ menghasilkan titik proyeksi $P'$. Garis $g'$ yang melalui $A$ dan $P'$ disebut **proyeksi garis $g$ pada bidang $\alpha$**.

**Sudut antara garis $g$ dan bidang $\alpha$** didefinisikan sebagai sudut lancip $\theta = \angle PAP'$ yang dibentuk oleh garis $g$ dengan garis proyeksinya $g'$, di mana $0^\circ \le \theta \le 90^\circ$ (jika $g \parallel \alpha$ maka $\theta = 0^\circ$; jika $g \perp \alpha$ maka $\theta = 90^\circ$).

Karena $\triangle PAP'$ selalu **siku-siku di $P'$**, kita bahkan tidak selalu harus mencari posisi titik $P'$ secara eksplisit jika jarak titik $P$ ke bidang $\alpha$ ($d = PP'$) sudah diketahui!`,
      rumus: [
        {
          nama: 'Hubungan Sinus Sudut Garis terhadap Bidang',
          formula: String.raw`\sin \theta = \frac{PP'}{AP} = \frac{d(P, \alpha)}{AP}`,
          keterangan: String.raw`$A$ adalah titik tembus garis pada bidang $\alpha$, $P$ titik ujung lain pada garis, dan $d(P, \alpha)$ adalah jarak titik $P$ ke bidang $\alpha$.`
        }
      ],
      catatanPenting: String.raw`Setelah memperoleh $\sin \theta$ dari perbandingan $\frac{\text{depan}}{\text{miring}}$, gambarlah segitiga siku-siku kecil pembantu untuk menentukan nilai $\cos \theta$ atau $\tan \theta$ secara cepat menggunakan Teorema Pythagoras.`
    },
    {
      id: 'k12-bab4-s6',
      judul: '6. Sudut antara Dua Bidang dan Penerapan Geometri Ruang',
      materi: String.raw`Dua bidang $\alpha$ dan $\beta$ yang tidak sejajar pasti berpotongan sepanjang sebuah **garis potong** yang biasa ditulis $(\alpha, \beta)$. Bagaimana cara mengukur besar sudut antara kedua bidang tersebut (disebut *sudut tumpuan* atau *dihedral angle*)?

Ikuti 3 langkah baku berikut:
1. Tentukan **garis potong** $l = (\alpha, \beta)$ tempat kedua bidang bertemu.
2. Pilih satu titik strategis $Q$ pada garis potong $l$, lalu tarik garis $u$ pada bidang $\alpha$ dan garis $v$ pada bidang $\beta$ yang **keduanya sama-sama tegak lurus terhadap garis potong $l$ tepat di titik $Q$** ($u \perp l$ dan $v \perp l$).
3. Sudut antara garis $u$ dan garis $v$ itulah sudut antara bidang $\alpha$ dan $\beta$! Hitung nilai trigonometrinya dari segitiga yang memuat $u$ dan $v$ menggunakan perbandingan siku-siku atau **Aturan Kosinus**.`,
      rumus: [
        {
          nama: 'Aturan Kosinus untuk Sudut Tumpuan Dua Bidang',
          formula: String.raw`\cos \theta = \frac{QA^2 + QB^2 - AB^2}{2 \cdot QA \cdot QB}`,
          keterangan: String.raw`Berlaku pada $\triangle QAB$ dengan $Q$ pada garis potong kedua bidang, $QA \subset \alpha$ ($QA \perp l$), dan $QB \subset \beta$ ($QB \perp l$).`
        }
      ],
      catatanPenting: String.raw`Syarat $QA \perp l$ dan $QB \perp l$ di titik $Q$ yang **sama** pada garis potong $l$ bersifat **mutlak**! Memilih sembarang garis pada masing-masing bidang yang tidak tegak lurus garis potong akan menghasilkan sudut yang salah.`
    }
  ],

  contohSoal: [
    {
      id: 'k12-bab4-cs1',
      tingkat: 'Mudah',
      judul: 'Menentukan Jarak Titik ke Diagonal Ruang Kubus',
      soal: String.raw`Diketahui kubus $ABCD.EFGH$ dengan panjang rusuk $6\text{ cm}$. Tentukan jarak dari titik sudut $B$ ke diagonal ruang $AG$!`,
      langkahPembahasan: [
        String.raw`Hubungkan titik $B$ ke ujung-ujung garis $AG$ sehingga terbentuk segitiga bantu $\triangle ABG$.`,
        String.raw`Perhatikan bahwa rusuk $AB$ tegak lurus terhadap bidang sisi $BCGF$, sehingga $AB \perp BG$. Dengan demikian, $\triangle ABG$ adalah **segitiga siku-siku di $B$** dengan panjang sisi $AB = 6\text{ cm}$, diagonal bidang $BG = 6\sqrt{2}\text{ cm}$, dan diagonal ruang $AG = 6\sqrt{3}\text{ cm}$.`,
        String.raw`Misalkan $t$ adalah jarak titik $B$ ke garis $AG$ (tinggi dari $B$ ke sisi miring $AG$). Gunakan kesamaan luas $\triangle ABG$: $$\frac{1}{2} \cdot AG \cdot t = \frac{1}{2} \cdot AB \cdot BG \implies t = \frac{AB \cdot BG}{AG} = \frac{6 \cdot 6\sqrt{2}}{6\sqrt{3}}$$`,
        String.raw`Sederhanakan dan rasionalkan penyebut: $t = \frac{6\sqrt{2}}{\sqrt{3}} \cdot \frac{\sqrt{3}}{\sqrt{3}} = \frac{6\sqrt{6}}{3} = 2\sqrt{6}\text{ cm}$.`
      ],
      jawabanAkhir: String.raw`$2\sqrt{6}\text{ cm}$`
    },
    {
      id: 'k12-bab4-cs2',
      tingkat: 'Sedang',
      judul: 'Jarak Titik Pusat Alas ke Bidang Sisi Tegak Limas',
      soal: String.raw`Diketahui limas segi empat beraturan $T.ABCD$ dengan panjang rusuk alas $AB = 8\text{ cm}$ dan tinggi limas $TO = 8\text{ cm}$ ($O$ adalah titik pusat persegi $ABCD$). Tentukan jarak titik $O$ ke bidang sisi tegak $TBC$!`,
      langkahPembahasan: [
        String.raw`Ambil titik $M$ sebagai titik tengah rusuk $BC$. Pada persegi alas $ABCD$, ruas $OM \perp BC$ dengan panjang $OM = \frac{1}{2}AB = 4\text{ cm}$. Pada segitiga sama kaki $\triangle TBC$, garis tinggi $TM$ juga tegak lurus terhadap $BC$.`,
        String.raw`Bidang irisan $TOM$ tegak lurus terhadap bidang $TBC$ di sepanjang garis perwakilan $TM$, sehingga jarak titik $O$ ke bidang $TBC$ sama dengan jarak titik $O$ ke garis $TM$ pada segitiga siku-siku $\triangle TOM$ (siku-siku di $O$).`,
        String.raw`Hitung panjang sisi miring $TM$ dengan Teorema Pythagoras: $$TM = \sqrt{TO^2 + OM^2} = \sqrt{8^2 + 4^2} = \sqrt{64 + 16} = \sqrt{80} = 4\sqrt{5}\text{ cm}$$`,
        String.raw`Gunakan perbandingan luas pada $\triangle TOM$: $$d(O, TBC) = \frac{TO \cdot OM}{TM} = \frac{8 \cdot 4}{4\sqrt{5}} = \frac{8}{\sqrt{5}} = \frac{8}{5}\sqrt{5}\text{ cm}$$`
      ],
      jawabanAkhir: String.raw`$\frac{8}{5}\sqrt{5}\text{ cm}$`
    },
    {
      id: 'k12-bab4-cs3',
      tingkat: 'Sulit',
      judul: 'Menentukan Nilai Kosinus Sudut antara Dua Bidang pada Kubus',
      soal: String.raw`Pada kubus $ABCD.EFGH$ dengan panjang rusuk $4\text{ cm}$, misalkan $\theta$ adalah sudut lancip antara bidang $BDG$ dan bidang alas $ABCD$. Tentukan nilai dari $\cos \theta$!`,
      langkahPembahasan: [
        String.raw`Identifikasi garis potong antara bidang $BDG$ dan bidang $ABCD$, yaitu diagonal bidang $BD$.`,
        String.raw`Pilih titik tengah $BD$, yaitu titik pusat alas $O$ (perpotongan $AC$ dan $BD$): pada bidang $ABCD$ berlaku $OC \perp BD$, sedangkan pada segitiga sama sisi $\triangle BDG$ berlaku $OG \perp BD$. Maka sudut antara kedua bidang diwakili secara tepat oleh $\theta = \angle COG$.`,
        String.raw`Tinjau segitiga siku-siku $\triangle OCG$ (siku-siku di $C$ karena rusuk tegak $CG \perp$ bidang $ABCD$): diketahui $CG = 4\text{ cm}$ dan $OC = \frac{1}{2}AC = \frac{1}{2}(4\sqrt{2}) = 2\sqrt{2}\text{ cm}$.`,
        String.raw`Hitung panjang sisi miring $OG$: $$OG = \sqrt{OC^2 + CG^2} = \sqrt{(2\sqrt{2})^2 + 4^2} = \sqrt{8 + 16} = \sqrt{24} = 2\sqrt{6}\text{ cm}$$`,
        String.raw`Hitung $\cos \theta$ pada $\triangle OCG$: $$\cos \theta = \frac{\text{samping}}{\text{miring}} = \frac{OC}{OG} = \frac{2\sqrt{2}}{2\sqrt{6}} = \frac{1}{\sqrt{3}} = \frac{1}{3}\sqrt{3}$$`
      ],
      jawabanAkhir: String.raw`$\frac{1}{3}\sqrt{3}$`
    }
  ],

  latihanSoal: [
    {
      id: 'k12-bab4-q1',
      tipe: 'Konseptual',
      tingkat: 'Mudah',
      pertanyaan: String.raw`Pada kubus $ABCD.EFGH$, pasangan garis di bawah ini yang saling **bersilangan** (tidak sejajar dan tidak berpotongan) adalah ...`,
      pilihan: [
        String.raw`Garis $AB$ dan garis $HG$`,
        String.raw`Garis $AC$ dan garis $BD$`,
        String.raw`Garis $AH$ dan garis $BG$`,
        String.raw`Garis $AE$ dan garis $CG$`,
        String.raw`Garis $AC$ dan garis $DH$`
      ],
      kunciIndex: 4,
      pembahasan: String.raw`Mari periksa kedudukan tiap pasangan garis:
- $AB$ dan $HG$: saling sejajar pada bidang diagonal $ABGH$.
- $AC$ dan $BD$: saling berpotongan di titik pusat bidang alas $ABCD$.
- $AH$ dan $BG$: saling sejajar (keduanya diagonal bidang berhadapan $ADHE$ dan $BCGF$).
- $AE$ dan $CG$: saling sejajar pada bidang diagonal $ACGE$.
- $AC$ dan $DH$: garis $AC$ terletak pada bidang $ABCD$ dan tidak melalui $D$, sedangkan $DH$ menembus bidang $ABCD$ di titik $D$. Keduanya tidak sebidang, sehingga saling **bersilangan**.`
    },
    {
      id: 'k12-bab4-q2',
      tipe: 'Prosedural',
      tingkat: 'Mudah',
      pertanyaan: String.raw`Diketahui kubus $ABCD.EFGH$ dengan panjang rusuk $8\text{ cm}$. Jika titik $P$ merupakan titik tengah rusuk $CG$, maka jarak antara titik $A$ dan titik $P$ adalah ...`,
      pilihan: [
        String.raw`$10\text{ cm}$`,
        String.raw`$12\text{ cm}$`,
        String.raw`$8\sqrt{2}\text{ cm}$`,
        String.raw`$8\sqrt{3}\text{ cm}$`,
        String.raw`$14\text{ cm}$`
      ],
      kunciIndex: 1,
      pembahasan: String.raw`Tinjau segitiga $\triangle ACP$ yang siku-siku di $C$ (sebab rusuk $CG \perp$ bidang alas $ABCD$).
Panjang diagonal bidang $AC = 8\sqrt{2}\text{ cm}$ dan $CP = \frac{1}{2}CG = 4\text{ cm}$.
Dengan Teorema Pythagoras:
$$AP = \sqrt{AC^2 + CP^2} = \sqrt{(8\sqrt{2})^2 + 4^2} = \sqrt{128 + 16} = \sqrt{144} = 12\text{ cm}$$`
    },
    {
      id: 'k12-bab4-q3',
      tipe: 'Prosedural',
      tingkat: 'Sedang',
      pertanyaan: String.raw`Diketahui balok $ABCD.EFGH$ dengan panjang $AB = 8\text{ cm}$, lebar $BC = 6\text{ cm}$, dan tinggi $AE = 12\text{ cm}$. Jarak dari titik sudut $E$ ke titik tengah diagonal bidang $AC$ adalah ...`,
      pilihan: [
        String.raw`$13\text{ cm}$`,
        String.raw`$14\text{ cm}$`,
        String.raw`$15\text{ cm}$`,
        String.raw`$16\text{ cm}$`,
        String.raw`$17\text{ cm}$`
      ],
      kunciIndex: 0,
      pembahasan: String.raw`Misalkan $O$ adalah titik tengah diagonal $AC$ pada persegi panjang alas $ABCD$.
Hitung panjang $AC$: $AC = \sqrt{AB^2 + BC^2} = \sqrt{8^2 + 6^2} = \sqrt{100} = 10\text{ cm}$, sehingga $AO = \frac{1}{2}(10) = 5\text{ cm}$.
Pada segitiga $\triangle EAO$ yang siku-siku di $A$ ($EA = 12\text{ cm}$ dan $AO = 5\text{ cm}$):
$$EO = \sqrt{EA^2 + AO^2} = \sqrt{12^2 + 5^2} = \sqrt{144 + 25} = \sqrt{169} = 13\text{ cm}$$`
    },
    {
      id: 'k12-bab4-q4',
      tipe: 'Prosedural',
      tingkat: 'Sedang',
      pertanyaan: String.raw`Pada kubus $ABCD.EFGH$ dengan panjang rusuk $6\text{ cm}$, jarak dari titik $A$ ke garis diagonal bidang $FH$ adalah ...`,
      pilihan: [
        String.raw`$2\sqrt{6}\text{ cm}$`,
        String.raw`$3\sqrt{2}\text{ cm}$`,
        String.raw`$3\sqrt{3}\text{ cm}$`,
        String.raw`$3\sqrt{6}\text{ cm}$`,
        String.raw`$6\sqrt{2}\text{ cm}$`
      ],
      kunciIndex: 3,
      pembahasan: String.raw`Hubungkan titik $A$ ke $F$ dan $H$ membentuk segitiga $\triangle AFH$.
Ketiga sisinya merupakan diagonal bidang kubus berusuk $6\text{ cm}$, yaitu $AF = AH = FH = 6\sqrt{2}\text{ cm}$.
Karena $\triangle AFH$ adalah **segitiga sama sisi** dengan sisi $s = 6\sqrt{2}\text{ cm}$, jarak titik $A$ ke garis $FH$ sama dengan tinggi segitiga sama sisi tersebut:
$$d(A, FH) = \frac{1}{2}s\sqrt{3} = \frac{1}{2}(6\sqrt{2})\sqrt{3} = 3\sqrt{6}\text{ cm}$$`
    },
    {
      id: 'k12-bab4-q5',
      tipe: 'Penalaran',
      tingkat: 'Sulit',
      pertanyaan: String.raw`Pada kubus $ABCD.EFGH$ dengan panjang rusuk $4\text{ cm}$, titik $M$ adalah titik tengah rusuk $EH$. Jarak dari titik $M$ ke diagonal ruang $AG$ adalah ...`,
      pilihan: [
        String.raw`$2\text{ cm}$`,
        String.raw`$2\sqrt{2}\text{ cm}$`,
        String.raw`$2\sqrt{3}\text{ cm}$`,
        String.raw`$\frac{4}{3}\sqrt{6}\text{ cm}$`,
        String.raw`$2\sqrt{5}\text{ cm}$`
      ],
      kunciIndex: 1,
      pembahasan: String.raw`Tinjau segitiga $\triangle AMG$:
- Pada $\triangle AEM$ (siku-siku di $E$): $AM = \sqrt{AE^2 + EM^2} = \sqrt{4^2 + 2^2} = \sqrt{20}\text{ cm}$.
- Pada $\triangle GHM$ (siku-siku di $H$): $GM = \sqrt{GH^2 + HM^2} = \sqrt{4^2 + 2^2} = \sqrt{20}\text{ cm}$.
Ternyata $AM = GM = \sqrt{20}\text{ cm}$, sehingga $\triangle AMG$ merupakan **segitiga sama kaki**!
Akibatnya, proyeksi tegak lurus titik $M$ pada alas $AG$ jatuh tepat di titik tengah $P$ dari diagonal ruang $AG = 4\sqrt{3}\text{ cm}$, sehingga $AP = 2\sqrt{3}\text{ cm}$.
Pada segitiga siku-siku $\triangle APM$ (siku-siku di $P$):
$$MP = \sqrt{AM^2 - AP^2} = \sqrt{20 - (2\sqrt{3})^2} = \sqrt{20 - 12} = \sqrt{8} = 2\sqrt{2}\text{ cm}$$`
    },
    {
      id: 'k12-bab4-q6',
      tipe: 'Prosedural',
      tingkat: 'Sedang',
      pertanyaan: String.raw`Diketahui kubus $ABCD.EFGH$ dengan panjang rusuk $12\text{ cm}$. Jarak dari titik sudut $E$ ke bidang $BDG$ adalah ...`,
      pilihan: [
        String.raw`$4\sqrt{3}\text{ cm}$`,
        String.raw`$6\sqrt{2}\text{ cm}$`,
        String.raw`$6\sqrt{3}\text{ cm}$`,
        String.raw`$8\sqrt{2}\text{ cm}$`,
        String.raw`$8\sqrt{3}\text{ cm}$`
      ],
      kunciIndex: 4,
      pembahasan: String.raw`Diagonal ruang $EC = 12\sqrt{3}\text{ cm}$ menembus bidang $AFH$ dan bidang $BDG$ secara tegak lurus serta terbagi menjadi tiga ruas yang sama panjang ($\frac{1}{3}EC = 4\sqrt{3}\text{ cm}$).
Karena urutan titik tembus dari $E$ menuju $C$ melewati bidang $AFH$ terlebih dahulu baru kemudian bidang $BDG$, maka jarak titik $E$ ke bidang $BDG$ adalah $\frac{2}{3}$ dari panjang diagonal ruang $EC$:
$$d(E, BDG) = \frac{2}{3} \cdot 12\sqrt{3} = 8\sqrt{3}\text{ cm}$$`
    },
    {
      id: 'k12-bab4-q7',
      tipe: 'Prosedural',
      tingkat: 'Sedang',
      pertanyaan: String.raw`Pada kubus $ABCD.EFGH$ dengan panjang rusuk $6\text{ cm}$, jika $\alpha$ menyatakan sudut antara diagonal ruang $HB$ dan bidang alas $ABCD$, maka nilai dari $\tan \alpha$ adalah ...`,
      pilihan: [
        String.raw`$\frac{1}{3}\sqrt{3}$`,
        String.raw`$\frac{1}{3}\sqrt{6}$`,
        String.raw`$\frac{1}{2}\sqrt{2}$`,
        String.raw`$\frac{1}{2}\sqrt{3}$`,
        String.raw`$\sqrt{2}$`
      ],
      kunciIndex: 2,
      pembahasan: String.raw`Garis $HB$ menembus bidang alas $ABCD$ di titik $B$. Proyeksi tegak lurus titik $H$ pada bidang $ABCD$ adalah titik $D$, sehingga proyeksi garis $HB$ pada bidang $ABCD$ adalah diagonal bidang $DB$.
Maka $\alpha = \angle HBD$ pada segitiga $\triangle HDB$ yang siku-siku di $D$, dengan $HD = 6\text{ cm}$ dan $DB = 6\sqrt{2}\text{ cm}$.
$$\tan \alpha = \frac{\text{depan}}{\text{samping}} = \frac{HD}{DB} = \frac{6}{6\sqrt{2}} = \frac{1}{\sqrt{2}} = \frac{1}{2}\sqrt{2}$$`
    },
    {
      id: 'k12-bab4-q8',
      tipe: 'Penalaran',
      tingkat: 'Sedang',
      pertanyaan: String.raw`Diketahui limas segi empat beraturan $T.ABCD$ dengan panjang rusuk alas $AB = 6\text{ cm}$ dan panjang rusuk tegak $TA = 6\sqrt{2}\text{ cm}$. Besar sudut antara garis rusuk tegak $TA$ dan bidang alas $ABCD$ adalah ...`,
      pilihan: [
        String.raw`$30^\circ$`,
        String.raw`$45^\circ$`,
        String.raw`$53^\circ$`,
        String.raw`$60^\circ$`,
        String.raw`$75^\circ$`
      ],
      kunciIndex: 3,
      pembahasan: String.raw`Misalkan $O$ adalah titik pusat persegi $ABCD$. Proyeksi puncak $T$ pada bidang alas adalah $O$, sehingga proyeksi rusuk $TA$ pada bidang $ABCD$ adalah ruas $AO$.
Panjang diagonal alas $AC = 6\sqrt{2}\text{ cm} \implies AO = \frac{1}{2}AC = 3\sqrt{2}\text{ cm}$.
Pada segitiga siku-siku $\triangle TAO$ (siku-siku di $O$), sudut antara $TA$ dan bidang alas adalah $\theta = \angle TAO$:
$$\cos \theta = \frac{AO}{TA} = \frac{3\sqrt{2}}{6\sqrt{2}} = \frac{1}{2}$$
Karena $\theta$ lancip dan $\cos \theta = \frac{1}{2}$, maka besar sudutnya adalah $\theta = 60^\circ$.`
    },
    {
      id: 'k12-bab4-q9',
      tipe: 'Penalaran',
      tingkat: 'Sulit',
      pertanyaan: String.raw`Diketahui bidang empat beraturan (tetrahedron beraturan) $T.ABC$ yang keempat sisinya berupa segitiga sama sisi kongruen dengan panjang rusuk $6\text{ cm}$. Jika $\beta$ adalah sudut antara bidang $TAB$ dan bidang alas $ABC$, maka nilai dari $\cos \beta$ adalah ...`,
      pilihan: [
        String.raw`$\frac{1}{3}$`,
        String.raw`$\frac{1}{2}$`,
        String.raw`$\frac{1}{3}\sqrt{3}$`,
        String.raw`$\frac{1}{2}\sqrt{2}$`,
        String.raw`$\frac{2}{3}$`
      ],
      kunciIndex: 0,
      pembahasan: String.raw`Garis potong bidang $TAB$ dan bidang $ABC$ adalah rusuk $AB$. Ambil titik tengah $AB$, yaitu $D$:
- Pada segitiga sama sisi $\triangle TAB$ bersisi $6\text{ cm}$: garis tinggi $TD \perp AB$ dengan $TD = 3\sqrt{3}\text{ cm}$.
- Pada segitiga sama sisi $\triangle ABC$ bersisi $6\text{ cm}$: garis tinggi $CD \perp AB$ dengan $CD = 3\sqrt{3}\text{ cm}$.
Sudut tumpuan kedua bidang adalah $\beta = \angle TDC$ pada $\triangle TDC$ yang memiliki sisi-sisi $TD = 3\sqrt{3}\text{ cm}$, $CD = 3\sqrt{3}\text{ cm}$, dan $TC = 6\text{ cm}$.
Terapkan Aturan Kosinus pada $\triangle TDC$:
$$\cos \beta = \frac{TD^2 + CD^2 - TC^2}{2 \cdot TD \cdot CD} = \frac{(3\sqrt{3})^2 + (3\sqrt{3})^2 - 6^2}{2(3\sqrt{3})(3\sqrt{3})} = \frac{27 + 27 - 36}{54} = \frac{18}{54} = \frac{1}{3}$$`
    },
    {
      id: 'k12-bab4-q10',
      tipe: 'Kontekstual',
      tingkat: 'Sedang',
      pertanyaan: String.raw`Sebuah aula pameran berbentuk balok berukuran panjang $16\text{ m}$, lebar $12\text{ m}$, dan tinggi $5\text{ m}$. Sebuah kamera pengawas dipasang tepat di salah satu pojok langit-langit aula, sedangkan sebuah patung utama dipajang tepat di titik tengah lantai aula. Jarak lurus dari lensa kamera pengawas ke titik dasar patung di tengah lantai tersebut adalah ...`,
      pilihan: [
        String.raw`$10\text{ m}$`,
        String.raw`$10\sqrt{2}\text{ m}$`,
        String.raw`$5\sqrt{5}\text{ m}$`,
        String.raw`$12\text{ m}$`,
        String.raw`$15\text{ m}$`
      ],
      kunciIndex: 2,
      pembahasan: String.raw`Panjang diagonal lantai aula adalah $d_{\text{lantai}} = \sqrt{16^2 + 12^2} = \sqrt{256 + 144} = \sqrt{400} = 20\text{ m}$.
Jarak mendatar dari titik pojok lantai (tepat di bawah kamera) ke pusat lantai adalah setengah diagonal lantai, yaitu $r = \frac{1}{2}(20) = 10\text{ m}$.
Dengan tinggi kamera dari lantai $t = 5\text{ m}$, terbentuk segitiga siku-siku vertikal sehingga jarak lurus kamera ke pusat lantai adalah:
$$s = \sqrt{r^2 + t^2} = \sqrt{10^2 + 5^2} = \sqrt{100 + 25} = \sqrt{125} = 5\sqrt{5}\text{ m}$$`
    }
  ],

  rangkuman: [
    {
      judul: 'Ukuran Dasar Kubus & Balok',
      poin: String.raw`Pada kubus berusuk $a$, diagonal bidang bernilai $a\sqrt{2}$ dan diagonal ruang bernilai $a\sqrt{3}$. Dua garis yang tidak sebidang disebut saling bersilangan.`,
      rumusKunci: String.raw`d_{\text{bidang}} = a\sqrt{2}, \quad d_{\text{ruang}} = a\sqrt{3}, \quad d_{\text{balok}} = \sqrt{p^2 + l^2 + t^2}`
    },
    {
      judul: 'Jarak Titik ke Garis',
      poin: String.raw`Bentuk segitiga bantu dari titik ke dua ujung garis. Gunakan Pythagoras jika segitiga sama kaki, atau kesamaan luas segitiga jika segitiga siku-siku.`,
      rumusKunci: String.raw`\triangle PAB \text{ siku-siku di } P \implies d(P, AB) = \frac{PA \cdot PB}{AB}`
    },
    {
      judul: 'Jarak Titik ke Bidang',
      poin: String.raw`Buat bidang irisan tegak lurus untuk mereduksi jarak titik-ke-bidang menjadi jarak titik-ke-garis. Pada kubus, diagonal ruang $EC$ dibagi tiga sama panjang oleh bidang $AFH$ dan $BDG$.`,
      rumusKunci: String.raw`d(C, BDG) = \frac{1}{3}a\sqrt{3} \qquad \text{dan} \qquad d(E, BDG) = \frac{2}{3}a\sqrt{3}`
    },
    {
      judul: 'Sudut Garis-Bidang & Sudut Dua Bidang',
      poin: String.raw`Sudut garis terhadap bidang adalah sudut garis dengan proyeksinya. Sudut dua bidang diukur antara dua garis yang masing-masing tegak lurus terhadap garis potong di titik yang sama.`,
      rumusKunci: String.raw`\sin \theta_{\text{garis-bidang}} = \frac{d(P, \alpha)}{AP} \qquad \text{dan} \qquad \cos \theta_{\text{dua bidang}} = \frac{u^2 + v^2 - w^2}{2uv}`
    }
  ]
};

export const kelas12Part2 = [bab3, bab4];
