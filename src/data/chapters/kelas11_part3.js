// Kelas 11 — INTERMEDIATE (Part 3: Bab 6 Vektor, Bab 7 Transformasi Geometri, Bab 8 Lingkaran)

const bab6 = {
  id: 'k11-bab6',
  grade: 11,
  gradeCategory: 'INTERMEDIATE',
  chapterNumber: 6,
  title: 'Vektor',
  subtitle: 'Representasi besaran berarah, operasi aljabar vektor, dot product, dan proyeksi ortogonal di R2 serta R3',
  icon: '🧭',
  color: '#f59e0b',
  difficulty: 'Menengah',
  estimatedMinutes: 60,
  isEnrichment: true,
  curriculumNote: 'Materi Pengayaan / Matematika Tingkat Lanjut SMA untuk persiapan geometri vektor TKA.',
  relatedLevelRange: [61, 64],

  pengantar: {
    ringkasan: String.raw`Dalam kehidupan sehari-hari, tidak semua ukuran cukup dinyatakan dengan angka saja. Ketika seorang pilot menerbangkan pesawat dengan kelajuan $800\text{ km/jam}$, informasi itu belum cukup tanpa menyebutkan ke arah mana pesawat bergerak. Besaran yang memiliki **nilai (besar)** sekaligus **arah** inilah yang disebut **vektor**, berbeda dengan besaran **skalar** (seperti massa, suhu, atau waktu) yang hanya memiliki nilai.

Pada bab pengayaan ini, kamu akan mempelajari cara merepresentasikan vektor secara geometris maupun aljabar menggunakan sistem koordinat Kartesius $\mathbb{R}^2$ dan $\mathbb{R}^3$. Penguasaan operasi vektor, perkalian titik (*dot product*), sudut antarvektor, hingga proyeksi ortogonal sangat krusial untuk menyelesaikan soal-soal geometri analitik di TKA serta menjadi jembatan langsung menuju fisika mekanika dan grafika komputer.`,
    aplikasiNyata: [
      {
        judul: 'Navigasi Penerbangan & Pelayaran',
        deskripsi: String.raw`Pilot menggunakan penjumlahan vektor untuk menghitung resultan kecepatan pesawat terhadap tanah akibat pengaruh vektor kecepatan angin silang (*crosswind*), sehingga pesawat tetap tiba tepat di landasan tujuan.`
      },
      {
        judul: 'Grafika Komputer & Game Engine 3D',
        deskripsi: String.raw`Mesin pencahayaan (*shader*) pada gim 3D menggunakan *dot product* antara vektor normal permukaan objek dan vektor arah datangnya cahaya untuk menentukan terang-gelap bayangan secara *real-time*.`
      },
      {
        judul: 'Mekanika Teknik & Robotika',
        deskripsi: String.raw`Insinyur struktur menghitung resultan vektor gaya pada kabel jembatan gantung agar berada dalam kesetimbangan ($\sum \vec{F} = \vec{0}$), sementara lengan robot industri bergerak mengikuti vektor posisi target di ruang 3 dimensi.`
      }
    ]
  },

  tujuanPembelajaran: [
    String.raw`Membedakan besaran skalar dan vektor serta menyatakan vektor posisi dan vektor antara dua titik dalam bentuk komponen di $\mathbb{R}^2$ dan $\mathbb{R}^3$.`,
    String.raw`Menghitung panjang (modulus) vektor, jarak antara dua titik, serta menentukan vektor satuan yang searah dengan suatu vektor.`,
    String.raw`Melakukan operasi penjumlahan, pengurangan, dan perkalian skalar pada vektor, termasuk memeriksa kolinearitas titik dan perbandingan ruas garis.`,
    String.raw`Menghitung hasil kali titik (*dot product*) dua vektor untuk menentukan besar sudut antarvektor dan menguji syarat ketegaklurusan (ortogonalitas).`,
    String.raw`Menerapkan konsep proyeksi skalar dan proyeksi vektor ortogonal serta menyelesaikan masalah kontekstual fisika dan navigasi menggunakan vektor.`
  ],

  subbab: [
    {
      id: 'k11-bab6-s1',
      judul: '1. Pengertian Vektor dan Vektor Posisi',
      materi: String.raw`**Vektor** adalah besaran yang memiliki besar (panjang/modulus) dan arah. Secara geometris, vektor digambarkan sebagai ruas garis berarah (anak panah), misalnya $\overrightarrow{AB}$ dengan titik pangkal $A$ dan titik ujung $B$, atau ditulis dengan huruf kecil berpanah seperti $\vec{u}$, $\vec{v}$, $\vec{a}$.

Dua vektor dikatakan **sama** ($\vec{u} = \vec{v}$) apabila keduanya memiliki **panjang yang sama** dan **arah yang sama**, meskipun titik pangkalnya berada di lokasi yang berbeda. Jika sebuah vektor memiliki panjang sama dengan $\vec{u}$ tetapi arahnya berlawanan, vektor tersebut ditulis $-\vec{u}$ (vektor negatif/lawan). Vektor yang titik pangkal dan ujungnya berimpit disebut **vektor nol** ($\vec{0}$), memiliki panjang $0$ dan arah tak tentu.

**Vektor posisi** dari suatu titik $A$ adalah vektor yang berpangkal di titik asal koordinat $O(0,0)$ (atau $O(0,0,0)$ di ruang) dan berujung di titik $A$, dinotasikan $\vec{a} = \overrightarrow{OA}$. Dengan konsep vektor posisi, setiap vektor $\overrightarrow{AB}$ yang menghubungkan titik $A$ ke titik $B$ dapat dinyatakan sebagai selisih vektor posisi ujung dikurangi pangkal: $\overrightarrow{AB} = \vec{b} - \vec{a}$.`,
      rumus: [
        {
          nama: 'Vektor Posisi Titik',
          formula: String.raw`\vec{a} = \overrightarrow{OA} = \begin{pmatrix} x_A \\ y_A \\ z_A \end{pmatrix}`,
          keterangan: String.raw`Vektor posisi titik $A(x_A, y_A, z_A)$ terhadap titik asal $O(0,0,0)$.`
        },
        {
          nama: 'Vektor Antara Dua Titik',
          formula: String.raw`\overrightarrow{AB} = \vec{b} - \vec{a} = \begin{pmatrix} x_B - x_A \\ y_B - y_A \\ z_B - z_A \end{pmatrix}`,
          keterangan: String.raw`Komponen vektor dari titik pangkal $A$ menuju titik ujung $B$ selalu dihitung dengan aturan **Ujung dikurangi Pangkal**.`
        }
      ],
      catatanPenting: String.raw`Kesalahan paling sering terjadi adalah terbalik mengurangi pangkal dengan ujung! Ingat selalu: untuk $\overrightarrow{AB}$, hitung koordinat $B$ dikurangi $A$ ($\vec{b} - \vec{a}$), bukan $\vec{a} - \vec{b}$.`
    },
    {
      id: 'k11-bab6-s2',
      judul: '2. Komponen Vektor, Panjang Vektor, dan Vektor Satuan',
      materi: String.raw`Dalam sistem koordinat Kartesius, sebuah vektor dapat disajikan dalam tiga bentuk yang ekuivalen:
1. **Vektor kolom**: $\vec{u} = \begin{pmatrix} u_1 \\ u_2 \\ u_3 \end{pmatrix}$
2. **Vektor baris / pasangan terurut**: $\vec{u} = (u_1, u_2, u_3)$
3. **Kombinasi linear vektor basis satuan**: $\vec{u} = u_1\hat{i} + u_2\hat{j} + u_3\hat{k}$, di mana $\hat{i} = (1, 0, 0)$, $\hat{j} = (0, 1, 0)$, dan $\hat{k} = (0, 0, 1)$ masing-masing adalah vektor satuan searah sumbu-$X$, sumbu-$Y$, dan sumbu-$Z$ positif. (Di bidang $\mathbb{R}^2$, hanya digunakan komponen $\hat{i}$ dan $\hat{j}$).

**Panjang (modulus/besar) vektor** $|\vec{u}|$ diturunkan langsung dari Teorema Pythagoras. Adapun **vektor satuan** dari $\vec{u}$ (ditulis $\hat{e}_u$ atau $\hat{u}$) adalah vektor yang searah dengan $\vec{u}$ namun memiliki panjang tepat sama dengan $1$, diperoleh dengan membagi vektor $\vec{u}$ dengan panjangnya sendiri.`,
      rumus: [
        {
          nama: 'Panjang Vektor di R2 dan R3',
          formula: String.raw`|\vec{u}| = \sqrt{u_1^2 + u_2^2} \quad (\text{di }\mathbb{R}^2) \qquad \text{dan} \qquad |\vec{u}| = \sqrt{u_1^2 + u_2^2 + u_3^2} \quad (\text{di }\mathbb{R}^3)`,
          keterangan: String.raw`Panjang vektor selalu bernilai non-negatif ($|\vec{u}| \ge 0$), dan $|\vec{u}| = 0$ jika dan hanya jika $\vec{u} = \vec{0}$.`
        },
        {
          nama: 'Jarak Antara Dua Titik (Panjang Vektor AB)',
          formula: String.raw`|\overrightarrow{AB}| = \sqrt{(x_B - x_A)^2 + (y_B - y_A)^2 + (z_B - z_A)^2}`,
          keterangan: String.raw`Menyatakan jarak lurus antara titik $A$ dan titik $B$ di ruang dimensi tiga.`
        },
        {
          nama: 'Vektor Satuan',
          formula: String.raw`\hat{u} = \frac{\vec{u}}{|\vec{u}|} = \frac{1}{|\vec{u}|}\begin{pmatrix} u_1 \\ u_2 \\ u_3 \end{pmatrix}, \quad \vec{u} \neq \vec{0}`,
          keterangan: String.raw`Vektor yang searah dengan $\vec{u}$ dan memiliki panjang $|\hat{u}| = 1$.`
        }
      ],
      catatanPenting: String.raw`Saat mengkuadratkan komponen negatif di dalam akar panjang vektor, wajib gunakan tanda kurung: $(-4)^2 = +16$, jangan ditulis $-4^2 = -16$ karena hasil jumlah kuadrat di dalam akar panjang vektor tidak pernah negatif.`
    },
    {
      id: 'k11-bab6-s3',
      judul: '3. Operasi Penjumlahan, Pengurangan, dan Perkalian Skalar',
      materi: String.raw`Secara geometris, penjumlahan dua vektor $\vec{u} + \vec{v}$ dapat dilukis dengan dua metode:
- **Aturan Segitiga**: Tempatkan pangkal $\vec{v}$ di ujung $\vec{u}$; resultannya ditarik dari pangkal $\vec{u}$ ke ujung $\vec{v}$ (contoh: $\overrightarrow{AB} + \overrightarrow{BC} = \overrightarrow{AC}$).
- **Aturan Jajargenjang**: Satukan pangkal $\vec{u}$ dan $\vec{v}$ di satu titik; resultannya adalah diagonal jajargenjang yang dibentuk keduanya. Sedangkan selisih $\vec{u} - \vec{v}$ sama artinya dengan $\vec{u} + (-\vec{v})$.

Secara aljabar, penjumlahan dan pengurangan dilakukan per komponen yang seletak. Jika vektor $\vec{u}$ dikalikan dengan bilangan real (skalar) $k$, maka panjangnya menjadi $|k|\cdot|\vec{u}|$, dengan arah tetap jika $k > 0$ dan berbalik arah $180^\circ$ jika $k < 0$.

Dua sifat geometri sangat penting dari perkalian skalar:
1. **Kolinearitas (Tiga titik segaris)**: Titik $A, B, C$ segaris jika dan hanya jika terdapat skalar tak nol $k$ sehingga $\overrightarrow{AB} = k\overrightarrow{BC}$ (atau $\overrightarrow{AB} = m\overrightarrow{AC}$).
2. **Rumus Perbandingan Ruas Garis**: Jika titik $P$ terletak pada garis $AB$ dengan perbandingan berarah $AP : PB = m : n$, maka vektor posisi $\vec{p}$ ditentukan oleh rata-rata tertimbang silang antara $\vec{a}$ dan $\vec{b}$.`,
      rumus: [
        {
          nama: 'Penjumlahan, Pengurangan, dan Perkalian Skalar',
          formula: String.raw`\vec{u} \pm \vec{v} = \begin{pmatrix} u_1 \pm v_1 \\ u_2 \pm v_2 \\ u_3 \pm v_3 \end{pmatrix}, \qquad k\vec{u} = \begin{pmatrix} ku_1 \\ ku_2 \\ ku_3 \end{pmatrix}`,
          keterangan: String.raw`Operasi berlaku komponen demi komponen untuk $\vec{u}, \vec{v} \in \mathbb{R}^3$ dan skalar $k \in \mathbb{R}$.`
        },
        {
          nama: 'Rumus Perbandingan Vektor Posisi',
          formula: String.raw`\vec{p} = \frac{n\vec{a} + m\vec{b}}{m + n}`,
          keterangan: String.raw`Vektor posisi titik $P$ yang membagi ruas garis $AB$ dengan perbandingan $AP : PB = m : n$. Jika $P$ di tengah-tengah $AB$ ($m = n = 1$), maka $\vec{p} = \frac{\vec{a} + \vec{b}}{2}$.`
        }
      ],
      catatanPenting: String.raw`Pada perbandingan di luar ruas garis, misal $P$ berada pada perpanjangan $AB$ sehingga $AP : PB = 3 : (-1)$, tanda negatif pada $n$ menunjukkan arah vektor $\overrightarrow{AP}$ dan $\overrightarrow{PB}$ berlawanan. Gunakan arah panah $\overrightarrow{AP} : \overrightarrow{PB} = m : n$ agar tidak pernah keliru tanda!`
    },
    {
      id: 'k11-bab6-s4',
      judul: '4. Perkalian Titik (Dot Product) dan Sudut Antarvektor',
      materi: String.raw`**Perkalian titik** (*dot product* atau hasil kali skalar) dari dua vektor $\vec{u}$ dan $\vec{v}$ adalah operasi yang mengalikan dua vektor dan menghasilkan sebuah **bilangan skalar** (bukan vektor!). Terdapat dua definisi yang saling terhubung: definisi aljabar melalui jumlah hasil kali komponen seletak, dan definisi geometris melalui kosinus sudut apit $\theta$ ($0^\circ \le \theta \le 180^\circ$) ketika kedua pangkal vektor dihimpitkan.

Sifat-sifat utama *dot product*:
- Komutatif: $\vec{u} \cdot \vec{v} = \vec{v} \cdot \vec{u}$
- Distributif: $\vec{u} \cdot (\vec{v} \pm \vec{w}) = \vec{u} \cdot \vec{v} \pm \vec{u} \cdot \vec{w}$
- Perkalian dengan dirinya sendiri: $\vec{u} \cdot \vec{u} = |\vec{u}|^2$
- Identitas kuadrat panjang: $|\vec{u} \pm \vec{v}|^2 = |\vec{u}|^2 + |\vec{v}|^2 \pm 2(\vec{u} \cdot \vec{v})$
- Tanda *dot product* menentukan jenis sudut: jika $\vec{u} \cdot \vec{v} > 0$ maka $\theta$ lancip; jika $\vec{u} \cdot \vec{v} = 0$ maka kedua vektor **saling tegak lurus (ortogonal)** ($\theta = 90^\circ$); jika $\vec{u} \cdot \vec{v} < 0$ maka $\theta$ tumpul.`,
      rumus: [
        {
          nama: 'Rumus Dot Product (Aljabar & Geometris)',
          formula: String.raw`\vec{u} \cdot \vec{v} = u_1v_1 + u_2v_2 + u_3v_3 = |\vec{u}|\,|\vec{v}|\cos\theta`,
          keterangan: String.raw`$\theta$ adalah sudut terkecil antara vektor $\vec{u}$ dan $\vec{v}$ ketika kedua pangkalnya disatukan ($0^\circ \le \theta \le 180^\circ$).`
        },
        {
          nama: 'Kosinus Sudut Antara Dua Vektor',
          formula: String.raw`\cos\theta = \frac{\vec{u} \cdot \vec{v}}{|\vec{u}|\,|\vec{v}|}`,
          keterangan: String.raw`Berlaku untuk dua vektor tak nol $\vec{u} \neq \vec{0}$ dan $\vec{v} \neq \vec{0}$. Khusus jika $\vec{u} \perp \vec{v}$, maka $\vec{u} \cdot \vec{v} = 0$.`
        }
      ],
      catatanPenting: String.raw`Jika soal hanya memberikan $|\vec{u}|$, $|\vec{v}|$, dan $|\vec{u} + \vec{v}|$ tanpa komponen koordinat, kuadratkan $|\vec{u} + \vec{v}|^2 = |\vec{u}|^2 + |\vec{v}|^2 + 2(\vec{u} \cdot \vec{v})$ untuk memperoleh nilai $\vec{u} \cdot \vec{v}$ secara instan!`
    },
    {
      id: 'k11-bab6-s5',
      judul: '5. Proyeksi Ortogonal dan Penerapan Vektor',
      materi: String.raw`Bayangkan cahaya senter disorotkan tegak lurus ke arah vektor $\vec{b}$. Bayangan tegak lurus dari vektor $\vec{a}$ yang jatuh pada garis kerja vektor $\vec{b}$ disebut **proyeksi ortogonal $\vec{a}$ pada $\vec{b}$**. Ada tiga istilah yang wajib dibedakan dengan cermat di ujian TKA:
1. **Proyeksi skalar ortogonal** $\vec{a}$ pada $\vec{b}$ (sering ditulis $c$): berupa bilangan real yang bisa bernilai positif (jika sudut $\theta$ lancip/searah $\vec{b}$), nol ($\theta = 90^\circ$), atau negatif (jika $\theta$ tumpul/berlawanan arah $\vec{b}$).
2. **Panjang proyeksi vektor** $\vec{a}$ pada $\vec{b}$: karena menyatakan ukuran panjang geometris, nilainya selalu mutlak/non-negatif $|c| = \frac{|\vec{a} \cdot \vec{b}|}{|\vec{b}|}$.
3. **Proyeksi vektor ortogonal** $\vec{a}$ pada $\vec{b}$ (ditulis $\vec{c}$): berupa sebuah **vektor** yang sejajar dengan $\vec{b}$, diperoleh dengan mengalikan proyeksi skalar $c$ terhadap vektor satuan $\hat{b} = \frac{\vec{b}}{|\vec{b}|}$.

Dalam aplikasi fisika dan teknik:
- **Usaha mekanik ($W$)** oleh gaya konstan $\vec{F}$ yang menyebabkan perpindahan $\vec{s} = \overrightarrow{PQ}$ dirumuskan sebagai *dot product* $W = \vec{F} \cdot \vec{s}$ (dalam satuan Joule).
- **Navigasi**: Kecepatan sesungguhnya perahu/pesawat terhadap bumi adalah penjumlahan vektor $\vec{v}_{\text{total}} = \vec{v}_{\text{mesin}} + \vec{v}_{\text{arus/angin}}$.`,
      rumus: [
        {
          nama: 'Proyeksi Skalar Ortogonal a pada b',
          formula: String.raw`c = \frac{\vec{a} \cdot \vec{b}}{|\vec{b}|}`,
          keterangan: String.raw`Untuk **panjang proyeksi**, ambil nilai mutlaknya: $|\vec{c}| = \frac{|\vec{a} \cdot \vec{b}|}{|\vec{b}|}$. Perhatikan bahwa penyebut selalu panjang vektor **tempat tujuan proyeksi** ($|\vec{b}|$).`
        },
        {
          nama: 'Proyeksi Vektor Ortogonal a pada b',
          formula: String.raw`\vec{c} = \left(\frac{\vec{a} \cdot \vec{b}}{|\vec{b}|^2}\right)\vec{b}`,
          keterangan: String.raw`Perhatikan penyebutnya menggunakan kuadrat panjang $|\vec{b}|^2$ (tanpa tanda akar!) lalu dikalikan dengan vektor $\vec{b}$.`
        }
      ],
      catatanPenting: String.raw`Hafalkan pola kalimat "proyeksi $\vec{a}$ **pada** $\vec{b}$": vektor yang disebut sesudah kata **pada** ($\vec{b}$) adalah "alas/lantai" proyeksi, sehingga selalu menjadi penyebut dan pengali arah!`
    }
  ],

  contohSoal: [
    {
      id: 'k11-bab6-cs1',
      tingkat: 'Mudah',
      judul: 'Komponen, Panjang, dan Vektor Satuan di Ruang R3',
      soal: String.raw`Diketahui titik $A(2, -1, 4)$ dan titik $B(5, 3, -8)$. Tentukan komponen vektor $\overrightarrow{AB}$, panjang $|\overrightarrow{AB}|$, serta vektor satuan yang searah dengan $\overrightarrow{AB}$!`,
      langkahPembahasan: [
        String.raw`Hitung komponen vektor $\overrightarrow{AB}$ dengan mengurangkan koordinat ujung $B$ terhadap pangkal $A$:
$$\overrightarrow{AB} = \vec{b} - \vec{a} = \begin{pmatrix} 5 - 2 \\ 3 - (-1) \\ -8 - 4 \end{pmatrix} = \begin{pmatrix} 3 \\ 4 \\ -12 \end{pmatrix}$$`,
        String.raw`Hitung panjang (modulus) vektor $\overrightarrow{AB}$:
$$|\overrightarrow{AB}| = \sqrt{3^2 + 4^2 + (-12)^2} = \sqrt{9 + 16 + 144} = \sqrt{169} = 13$$`,
        String.raw`Tentukan vektor satuan $\hat{u}$ dengan membagi vektor $\overrightarrow{AB}$ oleh panjangnya:
$$\hat{u} = \frac{\overrightarrow{AB}}{|\overrightarrow{AB}|} = \frac{1}{13}(3\hat{i} + 4\hat{j} - 12\hat{k}) = \frac{3}{13}\hat{i} + \frac{4}{13}\hat{j} - \frac{12}{13}\hat{k}$$`
      ],
      jawabanAkhir: String.raw`$\overrightarrow{AB} = (3, 4, -12)$, panjang $|\overrightarrow{AB}| = 13$, dan vektor satuan $\hat{u} = \frac{3}{13}\hat{i} + \frac{4}{13}\hat{j} - \frac{12}{13}\hat{k}$`
    },
    {
      id: 'k11-bab6-cs2',
      tingkat: 'Sedang',
      judul: 'Syarat Tegak Lurus dan Proyeksi Vektor Ortogonal',
      soal: String.raw`Diketahui vektor $\vec{a} = 2\hat{i} + p\hat{j} + 3\hat{k}$ saling tegak lurus dengan vektor $\vec{b} = 3\hat{i} + 2\hat{j} - 4\hat{k}$. Jika diketahui vektor $\vec{c} = \hat{i} + 2\hat{j} + 2\hat{k}$, tentukan proyeksi vektor ortogonal $\vec{a}$ pada $\vec{c}$!`,
      langkahPembahasan: [
        String.raw`Gunakan syarat dua vektor saling tegak lurus ($\vec{a} \cdot \vec{b} = 0$) untuk mencari nilai $p$:
$$2(3) + p(2) + 3(-4) = 0 \implies 6 + 2p - 12 = 0 \implies 2p = 6 \implies p = 3$$
Dengan demikian, $\vec{a} = 2\hat{i} + 3\hat{j} + 3\hat{k}$.`,
        String.raw`Hitung nilai *dot product* $\vec{a} \cdot \vec{c}$ dan kuadrat panjang $|\vec{c}|^2$ (karena proyeksi jatuh **pada** $\vec{c}$):
$$\vec{a} \cdot \vec{c} = 2(1) + 3(2) + 3(2) = 2 + 6 + 6 = 14$$
$$|\vec{c}|^2 = 1^2 + 2^2 + 2^2 = 1 + 4 + 4 = 9$$`,
        String.raw`Substitusikan ke dalam rumus proyeksi vektor ortogonal $\vec{a}$ pada $\vec{c}$:
$$\vec{p} = \left(\frac{\vec{a} \cdot \vec{c}}{|\vec{c}|^2}\right)\vec{c} = \frac{14}{9}(\hat{i} + 2\hat{j} + 2\hat{k}) = \frac{14}{9}\hat{i} + \frac{28}{9}\hat{j} + \frac{28}{9}\hat{k}$$`
      ],
      jawabanAkhir: String.raw`$\frac{14}{9}\hat{i} + \frac{28}{9}\hat{j} + \frac{28}{9}\hat{k}$`
    },
    {
      id: 'k11-bab6-cs3',
      tingkat: 'Sulit',
      judul: 'Panjang Resultan dan Selisih Vektor dari Sudut Apit',
      soal: String.raw`Diketahui dua buah vektor $\vec{u}$ dan $\vec{v}$ memiliki panjang $|\vec{u}| = 4$ dan $|\vec{v}| = 6$. Jika sudut yang dibentuk antara vektor $\vec{u}$ dan $\vec{v}$ adalah $60^\circ$, tentukan nilai dari $|\vec{u} + \vec{v}|$ dan $|2\vec{u} - \vec{v}|$!`,
      langkahPembahasan: [
        String.raw`Terlebih dahulu hitung nilai hasil kali titik $\vec{u} \cdot \vec{v}$:
$$\vec{u} \cdot \vec{v} = |\vec{u}|\,|\vec{v}|\cos 60^\circ = 4 \cdot 6 \cdot \frac{1}{2} = 12$$`,
        String.raw`Gunakan sifat kuadrat panjang $|\vec{w}|^2 = \vec{w} \cdot \vec{w}$ untuk menghitung $|\vec{u} + \vec{v}|$:
$$|\vec{u} + \vec{v}|^2 = (\vec{u} + \vec{v}) \cdot (\vec{u} + \vec{v}) = |\vec{u}|^2 + |\vec{v}|^2 + 2(\vec{u} \cdot \vec{v})$$
$$|\vec{u} + \vec{v}|^2 = 4^2 + 6^2 + 2(12) = 16 + 36 + 24 = 76$$
$$|\vec{u} + \vec{v}| = \sqrt{76} = 2\sqrt{19}$$`,
        String.raw`Dengan cara serupa, jabarkan kuadrat panjang $|2\vec{u} - \vec{v}|^2$:
$$|2\vec{u} - \vec{v}|^2 = (2\vec{u} - \vec{v}) \cdot (2\vec{u} - \vec{v}) = 4|\vec{u}|^2 + |\vec{v}|^2 - 4(\vec{u} \cdot \vec{v})$$
$$|2\vec{u} - \vec{v}|^2 = 4(16) + 36 - 4(12) = 64 + 36 - 48 = 52$$
$$|2\vec{u} - \vec{v}| = \sqrt{52} = 2\sqrt{13}$$`
      ],
      jawabanAkhir: String.raw`$|\vec{u} + \vec{v}| = 2\sqrt{19}$ dan $|2\vec{u} - \vec{v}| = 2\sqrt{13}$`
    }
  ],

  latihanSoal: [
    {
      id: 'k11-bab6-q1',
      tipe: 'Konseptual',
      tingkat: 'Mudah',
      pertanyaan: String.raw`Jika $\vec{a}$ dan $\vec{b}$ berturut-turut adalah vektor posisi dari titik $A$ dan titik $B$ terhadap titik asal $O$, manakah pernyataan berikut yang **pasti benar**?`,
      pilihan: [
        String.raw`Vektor $\overrightarrow{AB}$ dirumuskan sebagai $\vec{a} - \vec{b}$`,
        String.raw`Vektor $\overrightarrow{AB}$ dirumuskan sebagai $\vec{b} - \vec{a}$ dan berlawanan arah dengan $\overrightarrow{BA}$`,
        String.raw`Panjang vektor $\overrightarrow{AB}$ selalu sama dengan $|\vec{a}| + |\vec{b}|$`,
        String.raw`Hasil perkalian titik $\vec{a} \cdot \vec{b}$ berupa sebuah vektor baru di ruang yang sama`,
        String.raw`Dua vektor dikatakan sama meskipun arahnya berlawanan asalkan panjangnya sama`
      ],
      kunciIndex: 1,
      pembahasan: String.raw`Berdasarkan aturan segitiga pada vektor posisi, $\overrightarrow{OA} + \overrightarrow{AB} = \overrightarrow{OB} \implies \vec{a} + \overrightarrow{AB} = \vec{b}$, sehingga $\overrightarrow{AB} = \vec{b} - \vec{a}$. Adapun $\overrightarrow{BA} = \vec{a} - \vec{b} = -\overrightarrow{AB}$, yang berarti sama panjang tetapi berlawanan arah.`
    },
    {
      id: 'k11-bab6-q2',
      tipe: 'Prosedural',
      tingkat: 'Mudah',
      pertanyaan: String.raw`Diketahui titik $P(-3, 2, 5)$ dan titik $Q(1, -2, 7)$. Jika $\vec{r} = 2\overrightarrow{PQ}$, maka komponen vektor $\vec{r}$ adalah...`,
      pilihan: [
        String.raw`$(-8, 8, -4)$`,
        String.raw`$(-4, 0, 24)$`,
        String.raw`$(8, -8, 4)$`,
        String.raw`$(4, -4, 2)$`,
        String.raw`$(-2, 0, 12)$`
      ],
      kunciIndex: 2,
      pembahasan: String.raw`Komponen $\overrightarrow{PQ} = \vec{q} - \vec{p} = (1 - (-3), -2 - 2, 7 - 5) = (4, -4, 2)$. Maka $\vec{r} = 2\overrightarrow{PQ} = 2(4, -4, 2) = (8, -8, 4)$.`
    },
    {
      id: 'k11-bab6-q3',
      tipe: 'Prosedural',
      tingkat: 'Mudah',
      pertanyaan: String.raw`Panjang (modulus) dari vektor $\vec{u} = 6\hat{i} - 3\hat{j} + 2\hat{k}$ adalah...`,
      pilihan: [
        String.raw`$5$`,
        String.raw`$\sqrt{35}$`,
        String.raw`$\sqrt{41}$`,
        String.raw`$7$`,
        String.raw`$11$`
      ],
      kunciIndex: 3,
      pembahasan: String.raw`Panjang vektor $|\vec{u}| = \sqrt{6^2 + (-3)^2 + 2^2} = \sqrt{36 + 9 + 4} = \sqrt{49} = 7$.`
    },
    {
      id: 'k11-bab6-q4',
      tipe: 'Prosedural',
      tingkat: 'Sedang',
      pertanyaan: String.raw`Diketahui koordinat titik $A(1, -2, 3)$ dan titik $B(6, 8, -2)$. Jika titik $P$ membagi ruas garis $AB$ di dalam dengan perbandingan $AP : PB = 2 : 3$, maka koordinat titik $P$ adalah...`,
      pilihan: [
        String.raw`$(3, 2, 1)$`,
        String.raw`$(4, 4, 0)$`,
        String.raw`$(2, 1, 2)$`,
        String.raw`$(3, 3, 1)$`,
        String.raw`$(5, 6, -1)$`
      ],
      kunciIndex: 0,
      pembahasan: String.raw`Dengan rumus perbandingan ruas garis ($m = 2, n = 3$):
$$\vec{p} = \frac{3\vec{a} + 2\vec{b}}{2 + 3} = \frac{3(1, -2, 3) + 2(6, 8, -2)}{5} = \frac{(3 + 12, -6 + 16, 9 - 4)}{5} = \frac{(15, 10, 5)}{5} = (3, 2, 1)$$
Jadi koordinat titik $P$ adalah $(3, 2, 1)$.`
    },
    {
      id: 'k11-bab6-q5',
      tipe: 'Penalaran',
      tingkat: 'Sedang',
      pertanyaan: String.raw`Titik-titik $K(1, 2, -1)$, $L(3, 5, 1)$, dan $M(7, a, b)$ terletak pada satu garis lurus (kolinear). Nilai dari $a + b$ adalah...`,
      pilihan: [
        String.raw`$10$`,
        String.raw`$12$`,
        String.raw`$14$`,
        String.raw`$15$`,
        String.raw`$16$`
      ],
      kunciIndex: 4,
      pembahasan: String.raw`Karena $K, L, M$ kolinear, maka $\overrightarrow{KM} = k\overrightarrow{KL}$.
$$\overrightarrow{KL} = (3 - 1, 5 - 2, 1 - (-1)) = (2, 3, 2)$$
$$\overrightarrow{KM} = (7 - 1, a - 2, b - (-1)) = (6, a - 2, b + 1)$$
Dari komponen pertama: $6 = 2k \implies k = 3$.
Substitusi $k = 3$ ke komponen kedua dan ketiga:
- $a - 2 = 3(3) = 9 \implies a = 11$
- $b + 1 = 3(2) = 6 \implies b = 5$
Maka nilai $a + b = 11 + 5 = 16$.`
    },
    {
      id: 'k11-bab6-q6',
      tipe: 'Prosedural',
      tingkat: 'Sedang',
      pertanyaan: String.raw`Diketahui vektor $\vec{a} = (1, 2, -2)$ dan $\vec{b} = (2, 1, 2)$. Besar sudut antara vektor $\vec{a}$ dan vektor $\vec{b}$ adalah...`,
      pilihan: [
        String.raw`$30^\circ$`,
        String.raw`$60^\circ$`,
        String.raw`$90^\circ$`,
        String.raw`$120^\circ$`,
        String.raw`$180^\circ$`
      ],
      kunciIndex: 2,
      pembahasan: String.raw`Hitung hasil kali titik (*dot product*) kedua vektor:
$$\vec{a} \cdot \vec{b} = 1(2) + 2(1) + (-2)(2) = 2 + 2 - 4 = 0$$
Karena $\vec{a} \cdot \vec{b} = 0$ dan kedua vektor tak nol, maka $\cos\theta = 0 \implies \theta = 90^\circ$ (kedua vektor saling tegak lurus).`
    },
    {
      id: 'k11-bab6-q7',
      tipe: 'Kontekstual',
      tingkat: 'Sedang',
      pertanyaan: String.raw`Sebuah *drone* pemetaan terbang dari pos komando $O(0, 0, 0)$ menuju titik pantau pertama dengan vektor perpindahan $\vec{d}_1 = (4, 3, 0)$, kemudian melanjutkan penerbangan dengan vektor perpindahan kedua $\vec{d}_2 = (-1, 1, 12)$ (dalam satuan meter). Jarak lurus posisi akhir *drone* terhadap pos komando $O$ adalah...`,
      pilihan: [
        String.raw`$12\text{ meter}$`,
        String.raw`$13\text{ meter}$`,
        String.raw`$15\text{ meter}$`,
        String.raw`$17\text{ meter}$`,
        String.raw`$18\text{ meter}$`
      ],
      kunciIndex: 1,
      pembahasan: String.raw`Vektor posisi akhir *drone* adalah resultan kedua perpindahan:
$$\vec{r} = \vec{d}_1 + \vec{d}_2 = (4 + (-1), 3 + 1, 0 + 12) = (3, 4, 12)$$
Jarak lurus dari pos komando $O(0,0,0)$ adalah panjang vektor $\vec{r}$:
$$|\vec{r}| = \sqrt{3^2 + 4^2 + 12^2} = \sqrt{9 + 16 + 144} = \sqrt{169} = 13\text{ meter}$$`
    },
    {
      id: 'k11-bab6-q8',
      tipe: 'Prosedural',
      tingkat: 'Sulit',
      pertanyaan: String.raw`Diketahui vektor $\vec{a} = 3\hat{i} - 2\hat{j} + m\hat{k}$ dan $\vec{b} = 2\hat{i} + 2\hat{j} + \hat{k}$. Jika proyeksi skalar ortogonal vektor $\vec{a}$ pada vektor $\vec{b}$ bernilai $2$, maka nilai $m$ adalah...`,
      pilihan: [
        String.raw`$-4$`,
        String.raw`$1$`,
        String.raw`$2$`,
        String.raw`$4$`,
        String.raw`$8$`
      ],
      kunciIndex: 3,
      pembahasan: String.raw`Hitung panjang vektor tujuan proyeksi $\vec{b}$:
$$|\vec{b}| = \sqrt{2^2 + 2^2 + 1^2} = \sqrt{9} = 3$$
Rumus proyeksi skalar ortogonal $\vec{a}$ pada $\vec{b}$ adalah $c = \frac{\vec{a} \cdot \vec{b}}{|\vec{b}|}$:
$$2 = \frac{3(2) + (-2)(2) + m(1)}{3} \implies 6 = 6 - 4 + m \implies 6 = 2 + m \implies m = 4$$`
    },
    {
      id: 'k11-bab6-q9',
      tipe: 'Kontekstual',
      tingkat: 'Sedang',
      pertanyaan: String.raw`Sebuah gaya konstan $\vec{F} = (5\hat{i} + 4\hat{j} - 2\hat{k})\text{ Newton}$ menarik sebuah peti dari koordinat $P(1, -1, 3)$ ke koordinat $Q(4, 3, 1)$ (satuan koordinat dalam meter). Besar usaha mekanik ($W = \vec{F} \cdot \vec{s}$) yang dilakukan gaya tersebut adalah...`,
      pilihan: [
        String.raw`$35\text{ Joule}$`,
        String.raw`$27\text{ Joule}$`,
        String.raw`$31\text{ Joule}$`,
        String.raw`$23\text{ Joule}$`,
        String.raw`$39\text{ Joule}$`
      ],
      kunciIndex: 0,
      pembahasan: String.raw`Vektor perpindahan peti adalah $\vec{s} = \overrightarrow{PQ} = (4 - 1, 3 - (-1), 1 - 3) = (3, 4, -2)\text{ m}$.
Usaha mekanik merupakan hasil kali titik gaya dan perpindahan:
$$W = \vec{F} \cdot \vec{s} = 5(3) + 4(4) + (-2)(-2) = 15 + 16 + 4 = 35\text{ Joule}$$`
    },
    {
      id: 'k11-bab6-q10',
      tipe: 'Penalaran',
      tingkat: 'Sulit',
      pertanyaan: String.raw`Diketahui dua buah vektor $\vec{p}$ dan $\vec{q}$ memenuhi $|\vec{p}| = 3$, $|\vec{q}| = 5$, serta panjang resultannya $|\vec{p} + \vec{q}| = 7$. Besar sudut yang dibentuk antara vektor $\vec{p}$ dan $\vec{q}$ adalah...`,
      pilihan: [
        String.raw`$30^\circ$`,
        String.raw`$60^\circ$`,
        String.raw`$90^\circ$`,
        String.raw`$120^\circ$`,
        String.raw`$150^\circ$`
      ],
      kunciIndex: 1,
      pembahasan: String.raw`Gunakan identitas kuadrat panjang penjumlahan vektor:
$$|\vec{p} + \vec{q}|^2 = |\vec{p}|^2 + |\vec{q}|^2 + 2|\vec{p}|\,|\vec{q}|\cos\theta$$
$$7^2 = 3^2 + 5^2 + 2(3)(5)\cos\theta$$
$$49 = 9 + 25 + 30\cos\theta \implies 15 = 30\cos\theta \implies \cos\theta = \frac{1}{2}$$
Karena $0^\circ \le \theta \le 180^\circ$, maka $\theta = 60^\circ$.`
    }
  ],

  rangkuman: [
    {
      judul: 'Vektor Antara Dua Titik & Modulus',
      poin: String.raw`Komponen vektor dari $A$ ke $B$ diperoleh dari pengurangan koordinat ujung oleh pangkal, dan panjangnya mengikuti Teorema Pythagoras.`,
      rumusKunci: String.raw`\overrightarrow{AB} = \vec{b} - \vec{a}, \qquad |\vec{u}| = \sqrt{u_1^2 + u_2^2 + u_3^2}`
    },
    {
      judul: 'Perbandingan Ruas Garis',
      poin: String.raw`Titik $P$ yang membagi ruas garis $AB$ dengan rasio $AP : PB = m : n$ memiliki vektor posisi rata-rata tertimbang silang.`,
      rumusKunci: String.raw`\vec{p} = \frac{n\vec{a} + m\vec{b}}{m + n}`
    },
    {
      judul: 'Dot Product & Ortogonalitas',
      poin: String.raw`Hasil kali titik menghubungkan perkalian komponen dengan kosinus sudut apit. Dua vektor tak nol saling tegak lurus jika dan hanya jika dot product-nya nol.`,
      rumusKunci: String.raw`\vec{u} \cdot \vec{v} = u_1v_1 + u_2v_2 + u_3v_3 = |\vec{u}|\,|\vec{v}|\cos\theta`
    },
    {
      judul: 'Proyeksi Skalar & Vektor Ortogonal',
      poin: String.raw`Pada proyeksi $\vec{a}$ pada $\vec{b}$, vektor tujuan $\vec{b}$ selalu berada di bagian penyebut dan menjadi arah vektor hasil proyeksi.`,
      rumusKunci: String.raw`c = \frac{\vec{a} \cdot \vec{b}}{|\vec{b}|}, \qquad \vec{c} = \left(\frac{\vec{a} \cdot \vec{b}}{|\vec{b}|^2}\right)\vec{b}`
    }
  ]
};

const bab7 = {
  id: 'k11-bab7',
  grade: 11,
  gradeCategory: 'INTERMEDIATE',
  chapterNumber: 7,
  title: 'Transformasi Geometri',
  subtitle: 'Translasi, refleksi, rotasi, dilatasi, representasi matriks transformasi, dan bayangan kurva pada bidang Kartesius',
  icon: '🪞',
  color: '#a855f7',
  difficulty: 'Menengah',
  estimatedMinutes: 60,
  isEnrichment: false,
  curriculumNote: 'Materi inti Geometri Kelas 11 SMA/SMK; representasi dan komposisi matriks transformasi disertakan penuh untuk kesiapan TKA.',
  relatedLevelRange: [65, 68],

  pengantar: {
    ringkasan: String.raw`Setiap kali kamu menggeser foto di layar ponsel, membalik efek kamera depan (*mirroring*), memutar orientasi gambar, atau mencubit layar (*pinch-to-zoom*) untuk memperbesar peta digital, perangkatmu sedang menjalankan perhitungan **Transformasi Geometri** ribuan kali per detik terhadap jutaan piksel koordinat!

Transformasi geometri adalah pemetaan satu-satu yang memindahkan setiap titik $P(x, y)$ pada bidang Kartesius ke titik bayangannya $P'(x', y')$. Tiga transformasi pertama—**translasi** (pergeseran), **refleksi** (pencerminan), dan **rotasi** (perputaran)—disebut **isometri** karena mempertahankan bentuk serta ukuran bangun. Sementara **dilatasi** mengubah ukuran bangun berdasarkan faktor skala. Di bab ini, kamu juga akan menyatukan keempatnya menggunakan aljabar matriks $2 \times 2$ dan teknik substitusi invers untuk mencari bayangan persamaan kurva.`,
    aplikasiNyata: [
      {
        judul: 'Animasi Digital & Desain UI/UX',
        deskripsi: String.raw`Mesin *rendering* CSS, SVG, dan WebGL memanipulasi posisi, rotasi, serta skala elemen antarmuka pengguna menggunakan perkalian matriks transformasi secara langsung di kartu grafis (GPU).`
      },
      {
        judul: 'Arsitektur, Batik, & Kristalografi',
        deskripsi: String.raw`Motif batik Nusantara dan pola ubin simetris (*tessellation*) dibangun melalui pengulangan komposisi refleksi dan translasi dari satu pola dasar geometris.`
      },
      {
        judul: 'Pemetaan Kartografi & Citra Satelit',
        deskripsi: String.raw`Sistem Informasi Geografis (SIG/GIS) menerapkan rotasi, translasi, dan dilatasi (registrasi citra) untuk menyelaraskan foto udara satelit dengan koordinat peta bumi yang akurat.`
      }
    ]
  },

  tujuanPembelajaran: [
    String.raw`Menentukan koordinat bayangan titik akibat translasi, refleksi terhadap berbagai sumbu/garis/titik, rotasi terhadap pusat $O(0,0)$ maupun $P(a,b)$, dan dilatasi.`,
    String.raw`Merepresentasikan transformasi linear pada bidang Kartesius ke dalam bentuk matriks transformasi berordo $2 \times 2$.`,
    String.raw`Menyelesaikan komposisi beberapa transformasi berurutan baik secara bertahap maupun menggunakan perkalian matriks komposisi.`,
    String.raw`Menghitung luas daerah bangun datar hasil transformasi matriks menggunakan nilai mutlak determinan matriks transformasi.`,
    String.raw`Menentukan persamaan bayangan garis, parabola, dan kurva lainnya melalui metode substitusi invers koordinat.`
  ],

  subbab: [
    {
      id: 'k11-bab7-s1',
      judul: '1. Translasi (Pergeseran)',
      materi: String.raw`**Translasi** adalah transformasi yang memindahkan setiap titik pada bidang dengan jarak dan arah yang tetap, yang diwakili oleh vektor geser $T = \begin{pmatrix} a \\ b \end{pmatrix}$. Komponen $a$ menyatakan pergeseran horizontal (positif ke kanan, negatif ke kiri), sedangkan komponen $b$ menyatakan pergeseran vertikal (positif ke atas, negatif ke bawah).

Translasi bersifat **isometri** (bentuk, ukuran, dan orientasi bangun tidak berubah). Jika suatu titik mengalami dua translasi berurutan $T_1 = \begin{pmatrix} a_1 \\ b_1 \end{pmatrix}$ dilanjutkan $T_2 = \begin{pmatrix} a_2 \\ b_2 \end{pmatrix}$, maka komposisinya cukup dijumlahkan: $T_2 \circ T_1 = \begin{pmatrix} a_1 + a_2 \\ b_1 + b_2 \end{pmatrix}$. Khusus translasi, sifat komutatif berlaku ($T_2 \circ T_1 = T_1 \circ T_2$).`,
      rumus: [
        {
          nama: 'Rumus Translasi Titik',
          formula: String.raw`P(x, y) \xrightarrow{T = \begin{pmatrix} a \\ b \end{pmatrix}} P'(x', y') \quad \text{dengan} \quad \begin{pmatrix} x' \\ y' \end{pmatrix} = \begin{pmatrix} x \\ y \end{pmatrix} + \begin{pmatrix} a \\ b \end{pmatrix} = \begin{pmatrix} x + a \\ y + b \end{pmatrix}`,
          keterangan: String.raw`Untuk mencari titik asal dari bayangan (invers translasi), gunakan $x = x' - a$ dan $y = y' - b$.`
        }
      ],
      catatanPenting: String.raw`Translasi **tidak dapat** dinyatakan sebagai perkalian matriks $2 \times 2$ biasa karena merupakan penjumlahan vektor, bukan perkalian matriks terhadap $\begin{pmatrix} x \\ y \end{pmatrix}$. Jangan pernah mengalikan $\begin{pmatrix} a \\ b \end{pmatrix}$ dengan matriks $2 \times 2$ komposisi!`
    },
    {
      id: 'k11-bab7-s2',
      judul: '2. Refleksi (Pencerminan)',
      materi: String.raw`**Refleksi** memindahkan setiap titik $P$ ke bayangan $P'$ sedemikian rupa sehingga garis cermin menjadi **sumbu simetri tegak lurus** yang membagi dua sama panjang ruas garis $PP'$. Jarak titik asal ke cermin selalu sama dengan jarak cermin ke bayangan.

Berikut rangkuman lengkap rumus koordinat bayangan $P'(x', y')$ dari titik $P(x, y)$ terhadap delapan jenis cermin standar di SMA/TKA:
1. Terhadap **sumbu-$X$** ($y = 0$): $(x, -y)$
2. Terhadap **sumbu-$Y$** ($x = 0$): $(-x, y)$
3. Terhadap **titik asal $O(0, 0)$**: $(-x, -y)$
4. Terhadap **garis $y = x$**: $(y, x)$
5. Terhadap **garis $y = -x$**: $(-y, -x)$
6. Terhadap **garis vertikal $x = h$**: $(2h - x, y)$
7. Terhadap **garis horizontal $y = k$**: $(x, 2k - y)$
8. Terhadap **titik $M(a, b)$**: $(2a - x, 2b - y)$`,
      rumus: [
        {
          nama: 'Refleksi Terhadap Garis Sejajar Sumbu Koordinat',
          formula: String.raw`M_{x=h}: (x', y') = (2h - x,\; y) \qquad \text{dan} \qquad M_{y=k}: (x', y') = (x,\; 2k - y)`,
          keterangan: String.raw`Pada pencerminan terhadap $x = h$, nilai ordinat $y$ tetap; pada pencerminan terhadap $y = k$, nilai absis $x$ tetap.`
        },
        {
          nama: 'Refleksi Terhadap Garis Diagonal y = x dan y = -x',
          formula: String.raw`M_{y=x}: (x', y') = (y, x) \qquad \text{dan} \qquad M_{y=-x}: (x', y') = (-y, -x)`,
          keterangan: String.raw`Posisi $x$ dan $y$ saling bertukar tempat; khusus untuk $y = -x$ tandanya juga ikut berlawanan.`
        }
      ],
      catatanPenting: String.raw`Dua refleksi berurutan terhadap dua garis sejajar $x = h_1$ lalu $x = h_2$ ekuivalen dengan **translasi** sejauh $2(h_2 - h_1)$ searah sumbu-$X$: $x'' = x + 2(h_2 - h_1)$!`
    },
    {
      id: 'k11-bab7-s3',
      judul: '3. Rotasi (Perputaran)',
      materi: String.raw`**Rotasi** ditentukan oleh dua unsur: **titik pusat rotasi** dan **besar sudut putar $\theta$** beserta arahnya. Kesepakatan tanda sudut dalam matematika:
- **Berlawanan arah jarum jam** (*counter-clockwise*): sudut bernilai **positif** ($\theta > 0$).
- **Searah jarum jam** (*clockwise*): sudut bernilai **negatif** ($\theta < 0$).

Untuk rotasi sudut istimewa berpusat di $O(0, 0)$ terhadap titik $(x, y)$, kamu dapat menghafal hasil cepatnya sekaligus memahami matriks rotasinya:
- Rotasi $+90^\circ$ (atau $-270^\circ$): $(-y, x)$
- Rotasi $-90^\circ$ (atau $+270^\circ$): $(y, -x)$
- Rotasi $\pm 180^\circ$: $(-x, -y)$ (identik dengan refleksi terhadap titik asal $O$).

Jika pusat rotasi bukan di titik asal, melainkan di $P(a, b)$, geser sistem koordinat ke pusat $(a, b)$ terlebih dahulu dengan mengurangi $(x - a, y - b)$, lakukan rotasi, lalu tambahkan kembali $(a, b)$.`,
      rumus: [
        {
          nama: 'Rotasi Pusat O(0, 0) Sebesar Sudut Theta',
          formula: String.raw`\begin{pmatrix} x' \\ y' \end{pmatrix} = \begin{pmatrix} \cos\theta & -\sin\theta \\ \sin\theta & \cos\theta \end{pmatrix} \begin{pmatrix} x \\ y \end{pmatrix}`,
          keterangan: String.raw`Menghasilkan $x' = x\cos\theta - y\sin\theta$ dan $y' = x\sin\theta + y\cos\theta$.`
        },
        {
          nama: 'Rotasi Pusat P(a, b) Sebesar Sudut Theta',
          formula: String.raw`\begin{pmatrix} x' - a \\ y' - b \end{pmatrix} = \begin{pmatrix} \cos\theta & -\sin\theta \\ \sin\theta & \cos\theta \end{pmatrix} \begin{pmatrix} x - a \\ y - b \end{pmatrix}`,
          keterangan: String.raw`Atau ditulis $\begin{pmatrix} x' \\ y' \end{pmatrix} = \begin{pmatrix} \cos\theta & -\sin\theta \\ \sin\theta & \cos\theta \end{pmatrix} \begin{pmatrix} x - a \\ y - b \end{pmatrix} + \begin{pmatrix} a \\ b \end{pmatrix}$.`
        }
      ],
      catatanPenting: String.raw`Perhatikan posisi tanda minus pada matriks rotasi berada di **baris pertama kolom kedua** ($-\sin\theta$). Jika soal menyebut "diputar $90^\circ$ searah jarum jam", masukkan $\theta = -90^\circ$ di mana $\cos(-90^\circ) = 0$ dan $\sin(-90^\circ) = -1$.`
    },
    {
      id: 'k11-bab7-s4',
      judul: '4. Dilatasi (Perkalian / Penskalaan)',
      materi: String.raw`**Dilatasi** adalah transformasi yang memperbesar atau memperkecil ukuran suatu bangun geometri dari sebuah **titik pusat dilatasi** dengan **faktor skala $k$** ($k \neq 0$). Berbeda dengan tiga transformasi sebelumnya, dilatasi **bukan isometri** (kecuali untuk $k = \pm 1$), melainkan menghasilkan bangun yang **sebangun** dengan bangun semula.

Makna geometri nilai faktor skala $k$:
- $|k| > 1$: bangun diperbesar.
- $0 < |k| < 1$: bangun diperkecil.
- $k > 0$: bayangan berada **sepihak** (searah) dengan benda terhadap pusat dilatasi.
- $k < 0$: bayangan berada **berlainan pihak** (terbalik $180^\circ$) terhadap pusat dilatasi.`,
      rumus: [
        {
          nama: 'Dilatasi Pusat O(0, 0) dengan Faktor Skala k',
          formula: String.raw`[O, k]: \begin{pmatrix} x' \\ y' \end{pmatrix} = \begin{pmatrix} k & 0 \\ 0 & k \end{pmatrix} \begin{pmatrix} x \\ y \end{pmatrix} = \begin{pmatrix} kx \\ ky \end{pmatrix}`,
          keterangan: String.raw`Setiap komponen koordinat langsung dikalikan dengan faktor skala $k$.`
        },
        {
          nama: 'Dilatasi Pusat P(a, b) dengan Faktor Skala k',
          formula: String.raw`[P(a, b), k]: \begin{pmatrix} x' \\ y' \end{pmatrix} = k\begin{pmatrix} x - a \\ y - b \end{pmatrix} + \begin{pmatrix} a \\ b \end{pmatrix} = \begin{pmatrix} a + k(x - a) \\ b + k(y - b) \end{pmatrix}`,
          keterangan: String.raw`Jarak vektor dari pusat $P(a, b)$ ke titik asal $(x, y)$ diperbesar/diperkecil menjadi $k$ kali lipat.`
        }
      ],
      catatanPenting: String.raw`Jika luas bangun awal adalah $L$, maka setelah didilatasi dengan faktor skala $k$, luas bayangannya menjadi $L' = k^2 \cdot L$ (karena baik dimensi panjang maupun lebar masing-masing dikalikan $|k|$!).`
    },
    {
      id: 'k11-bab7-s5',
      judul: '5. Matriks Transformasi dan Komposisi Transformasi',
      materi: String.raw`Setiap transformasi linear yang memetakan titik asal $O(0,0)$ ke $O(0,0)$ dapat diwakili oleh matriks $M = \begin{pmatrix} p & q \\ r & s \end{pmatrix}$. Trik cepat menemukan matriks transformasi apa pun tanpa menghafal buta: lihat ke mana vektor satuan $\hat{i} = \begin{pmatrix} 1 \\ 0 \end{pmatrix}$ dan $\hat{j} = \begin{pmatrix} 0 \\ 1 \end{pmatrix}$ dipetakan! Bayangan $\hat{i}$ menjadi **kolom pertama**, dan bayangan $\hat{j}$ menjadi **kolom kedua** matriks $M$:
- Refleksi sumbu-$X$: $\begin{pmatrix} 1 & 0 \\ 0 & -1 \end{pmatrix}$ | Refleksi sumbu-$Y$: $\begin{pmatrix} -1 & 0 \\ 0 & 1 \end{pmatrix}$
- Refleksi garis $y = x$: $\begin{pmatrix} 0 & 1 \\ 1 & 0 \end{pmatrix}$ | Refleksi garis $y = -x$: $\begin{pmatrix} 0 & -1 \\ -1 & 0 \end{pmatrix}$
- Dilatasi $[O, k]$: $\begin{pmatrix} k & 0 \\ 0 & k \end{pmatrix}$ | Rotasi $[O, \theta]$: $\begin{pmatrix} \cos\theta & -\sin\theta \\ \sin\theta & \cos\theta \end{pmatrix}$

**Komposisi Transformasi**: Jika suatu titik ditransformasikan oleh $T_1$ (matriks $M_1$) **kemudian dilanjutkan** oleh $T_2$ (matriks $M_2$), notasinya ditulis $(T_2 \circ T_1)(P) = T_2(T_1(P))$. Karena $\vec{p}' = M_2(M_1 \vec{p}) = (M_2 M_1)\vec{p}$, maka matriks tunggal komposisinya adalah **$M = M_2 \cdot M_1$** (matriks transformasi yang dikerjakan belakangan ditulis di sebelah **kiri**!).

Selain itu, jika sebuah bangun datar dengan luas $L$ ditransformasikan oleh matriks $M$, maka luas bayangannya berubah sebesar nilai mutlak determinan matriks $M$.`,
      rumus: [
        {
          nama: 'Matriks Komposisi Dua Transformasi (T1 dilanjutkan T2)',
          formula: String.raw`M_{T_2 \circ T_1} = M_2 \cdot M_1 \quad \Longrightarrow \quad \begin{pmatrix} x'' \\ y'' \end{pmatrix} = (M_2 \cdot M_1)\begin{pmatrix} x \\ y \end{pmatrix}`,
          keterangan: String.raw`Perkalian matriks **tidak komutatif** ($M_2 M_1 \neq M_1 M_2$), sehingga urutan penulisan dari kanan ke kiri wajib diperhatikan!`
        },
        {
          nama: 'Luas Bangun Hasil Transformasi Matriks',
          formula: String.raw`L' = |\det(M)| \cdot L = |ps - qr| \cdot L`,
          keterangan: String.raw`Untuk matriks $M = \begin{pmatrix} p & q \\ r & s \end{pmatrix}$. Tanda mutlak menjamin nilai luas selalu positif (tanda negatif determinan hanya berarti orientasi bangun terbalik seperti akibat pencerminan).`
        }
      ],
      catatanPenting: String.raw`Waspada jebakan urutan kata di soal TKA! Kalimat "**$T_1$ dilanjutkan oleh $T_2$**" berarti $M = M_2 \cdot M_1$. Sebaliknya jika soal menulis simbol komposisi "**$(T_1 \circ T_2)(P)$**", berarti $T_2$ dikerjakan lebih dulu baru $T_1$, sehingga matriksnya $M = M_1 \cdot M_2$.`
    },
    {
      id: 'k11-bab7-s6',
      judul: '6. Penerapan Transformasi pada Persamaan Garis dan Grafik Kurva',
      materi: String.raw`Bagaimana cara mencari persamaan bayangan dari sebuah garis $ax + by + c = 0$, parabola $y = ax^2 + bx + c$, atau lingkaran jika dikenai suatu transformasi? Gunakan **Metode Substitusi Balik (Invers)** dalam tiga langkah sistematis:
1. **Tulis hubungan bayangan**: Tentukan ekspresi $(x', y')$ dalam variabel titik asal $(x, y)$ sesuai rumus transformasinya.
2. **Balik (inverskan) persamaan**: Nyatakan variabel lama $x$ dan $y$ sebagai fungsi dari variabel baru $x'$ dan $y'$ (atau gunakan invers matriks $\begin{pmatrix} x \\ y \end{pmatrix} = M^{-1}\begin{pmatrix} x' \\ y' \end{pmatrix}$ jika $\det(M) \neq 0$).
3. **Substitusikan ke kurva awal**: Ganti setiap $x$ dan $y$ pada persamaan kurva awal dengan hasil langkah ke-2, sederhanakan, lalu hilangkan tanda aksen ($'$) pada jawaban akhir.`,
      rumus: [
        {
          nama: 'Hubungan Invers Matriks Transformasi untuk Kurva',
          formula: String.raw`\begin{pmatrix} x \\ y \end{pmatrix} = M^{-1}\begin{pmatrix} x' \\ y' \end{pmatrix} = \frac{1}{ps - qr}\begin{pmatrix} s & -q \\ -r & p \end{pmatrix}\begin{pmatrix} x' \\ y' \end{pmatrix}`,
          keterangan: String.raw`Khusus translasi $y = f(x)$ oleh $\begin{pmatrix} a \\ b \end{pmatrix}$: karena $x = x' - a$ dan $y = y' - b$, persamaan grafik bayangannya menjadi $y - b = f(x - a)$ atau $y = f(x - a) + b$.`
        }
      ],
      catatanPenting: String.raw`Mengapa menggeser grafik $y = x^2$ ke **kanan** sejauh $3$ satuan justru menghasilkan $y = (x - 3)^2$ (bertanda minus)? Karena dari $x' = x + 3$ diperoleh substitusi invers $x = x' - 3$! Konsep invers inilah kunci rahasia semua pergeseran grafik fungsi.`
    }
  ],

  contohSoal: [
    {
      id: 'k11-bab7-cs1',
      tingkat: 'Mudah',
      judul: 'Komposisi Translasi dan Refleksi Titik',
      soal: String.raw`Titik $A(4, -2)$ ditranslasikan oleh $T = \begin{pmatrix} -3 \\ 5 \end{pmatrix}$, kemudian bayangannya dicerminkan terhadap garis vertikal $x = 2$. Tentukan koordinat bayangan akhir titik $A$!`,
      langkahPembahasan: [
        String.raw`Kerjakan transformasi pertama (translasi oleh $T = \begin{pmatrix} -3 \\ 5 \end{pmatrix}$):
$$A'(x', y') = (4 + (-3),\; -2 + 5) = (1, 3)$$`,
        String.raw`Kerjakan transformasi kedua (pencerminan titik $A'(1, 3)$ terhadap garis $x = h$ dengan $h = 2$):
$$x'' = 2h - x' = 2(2) - 1 = 3$$
$$y'' = y' = 3$$`,
        String.raw`Dengan demikian diperoleh koordinat bayangan akhir $A''(3, 3)$.`
      ],
      jawabanAkhir: String.raw`$A''(3, 3)$`
    },
    {
      id: 'k11-bab7-cs2',
      tingkat: 'Sedang',
      judul: 'Rotasi dan Dilatasi Berpusat di Titik P(a, b)',
      soal: String.raw`Tentukan koordinat bayangan akhir dari titik $P(5, -1)$ yang dirotasikan sebesar $90^\circ$ berlawanan arah jarum jam terhadap pusat $M(2, 3)$, lalu dilanjutkan dengan dilatasi berpusat di $M(2, 3)$ dengan faktor skala $k = 2$!`,
      langkahPembahasan: [
        String.raw`Lakukan rotasi $[M(2, 3), +90^\circ]$ di mana $\cos 90^\circ = 0$ dan $\sin 90^\circ = 1$:
$$\begin{pmatrix} x' - 2 \\ y' - 3 \end{pmatrix} = \begin{pmatrix} 0 & -1 \\ 1 & 0 \end{pmatrix}\begin{pmatrix} 5 - 2 \\ -1 - 3 \end{pmatrix} = \begin{pmatrix} 0 & -1 \\ 1 & 0 \end{pmatrix}\begin{pmatrix} 3 \\ -4 \end{pmatrix} = \begin{pmatrix} 4 \\ 3 \end{pmatrix}$$
Maka $x' = 2 + 4 = 6$ dan $y' = 3 + 3 = 6$, sehingga diperoleh bayangan pertama $P'(6, 6)$.`,
        String.raw`Lanjutkan dengan dilatasi $[M(2, 3), 2]$ terhadap titik $P'(6, 6)$:
$$x'' = 2 + 2(6 - 2) = 2 + 8 = 10$$
$$y'' = 3 + 2(6 - 3) = 3 + 6 = 9$$`,
        String.raw`Jadi bayangan akhir titik $P$ adalah $P''(10, 9)$.`
      ],
      jawabanAkhir: String.raw`$P''(10, 9)$`
    },
    {
      id: 'k11-bab7-cs3',
      tingkat: 'Sulit',
      judul: 'Persamaan Bayangan Kurva Parabola oleh Komposisi Transformasi',
      soal: String.raw`Tentukan persamaan bayangan parabola $y = x^2 - 4x + 3$ setelah dicerminkan terhadap garis $y = -x$, kemudian dilanjutkan dengan translasi $T = \begin{pmatrix} 2 \\ -1 \end{pmatrix}$!`,
      langkahPembahasan: [
        String.raw`Misalkan titik $(x, y)$ terletak pada parabola awal. Pencerminan terhadap garis $y = -x$ memetakan $(x, y)$ ke $(x_1, y_1) = (-y, -x)$.`,
        String.raw`Lanjutkan translasi oleh $T = \begin{pmatrix} 2 \\ -1 \end{pmatrix}$ pada $(x_1, y_1)$:
$$x' = x_1 + 2 = -y + 2$$
$$y' = y_1 - 1 = -x - 1$$`,
        String.raw`Nyatakan variabel lama $x$ dan $y$ dalam $x'$ dan $y'$ (langkah invers):
$$y = 2 - x' \qquad \text{dan} \qquad x = -y' - 1$$`,
        String.raw`Substitusikan ekspresi $x$ dan $y$ tersebut ke dalam persamaan parabola awal $y = x^2 - 4x + 3$:
$$2 - x' = (-y' - 1)^2 - 4(-y' - 1) + 3$$
$$2 - x' = (y'^2 + 2y' + 1) + (4y' + 4) + 3$$
$$2 - x' = y'^2 + 6y' + 8 \implies x' = -y'^2 - 6y' - 6$$
Hilangkan tanda aksen sehingga diperoleh persamaan kurva bayangan $x = -y^2 - 6y - 6$.`
      ],
      jawabanAkhir: String.raw`$x = -y^2 - 6y - 6$`
    }
  ],

  latihanSoal: [
    {
      id: 'k11-bab7-q1',
      tipe: 'Konseptual',
      tingkat: 'Mudah',
      pertanyaan: String.raw`Transformasi isometri adalah transformasi yang mempertahankan jarak antara setiap pasang titik (bentuk dan ukuran bangun tetap kongruen). Manakah di antara transformasi berikut yang **bukan** merupakan isometri?`,
      pilihan: [
        String.raw`Translasi oleh vektor $T = \begin{pmatrix} -5 \\ 12 \end{pmatrix}$`,
        String.raw`Refleksi terhadap garis $y = -x$`,
        String.raw`Rotasi berpusat di $(2, -1)$ sebesar $135^\circ$`,
        String.raw`Dilatasi berpusat di $O(0, 0)$ dengan faktor skala $k = 2$`,
        String.raw`Dilatasi berpusat di $O(0, 0)$ dengan faktor skala $k = -1$`
      ],
      kunciIndex: 3,
      pembahasan: String.raw`Translasi, refleksi, dan rotasi selalu mempertahankan jarak (isometri). Dilatasi dengan $k = -1$ ekuivalen dengan rotasi $180^\circ$ sehingga ukuran tetap ($|k| = 1$). Namun dilatasi dengan faktor skala $k = 2$ memperbesar jarak menjadi $2$ kali lipat dan luas menjadi $4$ kali lipat, sehingga bukan isometri.`
    },
    {
      id: 'k11-bab7-q2',
      tipe: 'Prosedural',
      tingkat: 'Mudah',
      pertanyaan: String.raw`Bayangan titik $B(-3, 7)$ oleh translasi $T_1 = \begin{pmatrix} 5 \\ -2 \end{pmatrix}$ yang dilanjutkan dengan translasi $T_2 = \begin{pmatrix} -1 \\ -4 \end{pmatrix}$ adalah...`,
      pilihan: [
        String.raw`$(1, 1)$`,
        String.raw`$(1, 5)$`,
        String.raw`$(-7, 13)$`,
        String.raw`$(3, 1)$`,
        String.raw`$(1, -1)$`
      ],
      kunciIndex: 0,
      pembahasan: String.raw`Translasi gabungan $T = T_1 + T_2 = \begin{pmatrix} 5 + (-1) \\ -2 + (-4) \end{pmatrix} = \begin{pmatrix} 4 \\ -6 \end{pmatrix}$.
Bayangan titik $B$ adalah $B'(-3 + 4,\; 7 + (-6)) = (1, 1)$.`
    },
    {
      id: 'k11-bab7-q3',
      tipe: 'Prosedural',
      tingkat: 'Mudah',
      pertanyaan: String.raw`Titik $C(a, b)$ dicerminkan terhadap garis horizontal $y = 4$ menghasilkan bayangan $C'(-2, 10)$. Nilai dari $a + b$ adalah...`,
      pilihan: [
        String.raw`$-6$`,
        String.raw`$-4$`,
        String.raw`$0$`,
        String.raw`$2$`,
        String.raw`$8$`
      ],
      kunciIndex: 1,
      pembahasan: String.raw`Pencerminan terhadap garis $y = k$ ($k = 4$) memetakan $(a, b) \to (a,\; 2(4) - b) = (a,\; 8 - b)$.
Samakan dengan $C'(-2, 10)$:
- $a = -2$
- $8 - b = 10 \implies b = -2$
Maka nilai $a + b = (-2) + (-2) = -4$.`
    },
    {
      id: 'k11-bab7-q4',
      tipe: 'Prosedural',
      tingkat: 'Sedang',
      pertanyaan: String.raw`Koordinat bayangan titik $P(6, -2)$ jika dirotasikan sebesar $90^\circ$ **searah jarum jam** dengan pusat rotasi di titik $A(1, 2)$ adalah...`,
      pilihan: [
        String.raw`$(5, 7)$`,
        String.raw`$(-3, 7)$`,
        String.raw`$(-3, -3)$`,
        String.raw`$(5, -3)$`,
        String.raw`$(-4, -5)$`
      ],
      kunciIndex: 2,
      pembahasan: String.raw`Rotasi $90^\circ$ searah jarum jam berarti $\theta = -90^\circ$, sehingga $\cos(-90^\circ) = 0$ dan $\sin(-90^\circ) = -1$.
$$\begin{pmatrix} x' - 1 \\ y' - 2 \end{pmatrix} = \begin{pmatrix} 0 & 1 \\ -1 & 0 \end{pmatrix}\begin{pmatrix} 6 - 1 \\ -2 - 2 \end{pmatrix} = \begin{pmatrix} 0 & 1 \\ -1 & 0 \end{pmatrix}\begin{pmatrix} 5 \\ -4 \end{pmatrix} = \begin{pmatrix} -4 \\ -5 \end{pmatrix}$$
Maka $x' = 1 - 4 = -3$ dan $y' = 2 - 5 = -3$. Koordinat bayangannya adalah $(-3, -3)$.`
    },
    {
      id: 'k11-bab7-q5',
      tipe: 'Prosedural',
      tingkat: 'Sedang',
      pertanyaan: String.raw`Titik $Q(-2, 5)$ didilatasikan terhadap pusat $P(1, -1)$ dengan faktor skala $k = -2$. Koordinat bayangan $Q'$ adalah...`,
      pilihan: [
        String.raw`$(-5, 11)$`,
        String.raw`$(4, -10)$`,
        String.raw`$(7, -11)$`,
        String.raw`$(5, -13)$`,
        String.raw`$(7, -13)$`
      ],
      kunciIndex: 4,
      pembahasan: String.raw`Gunakan rumus dilatasi $[P(a, b), k]$ dengan $(a, b) = (1, -1)$ dan $k = -2$:
$$x' = 1 + (-2)(-2 - 1) = 1 + (-2)(-3) = 1 + 6 = 7$$
$$y' = -1 + (-2)(5 - (-1)) = -1 + (-2)(6) = -1 - 12 = -13$$
Jadi koordinat bayangannya adalah $Q'(7, -13)$.`
    },
    {
      id: 'k11-bab7-q6',
      tipe: 'Prosedural',
      tingkat: 'Sedang',
      pertanyaan: String.raw`Matriks tunggal berordo $2 \times 2$ yang mewakili komposisi **pencerminan terhadap sumbu-$X$** dilanjutkan dengan **rotasi $[O, 90^\circ]$ berlawanan arah jarum jam** adalah...`,
      pilihan: [
        String.raw`$\begin{pmatrix} 0 & -1 \\ -1 & 0 \end{pmatrix}$`,
        String.raw`$\begin{pmatrix} 0 & 1 \\ 1 & 0 \end{pmatrix}$`,
        String.raw`$\begin{pmatrix} 0 & -1 \\ 1 & 0 \end{pmatrix}$`,
        String.raw`$\begin{pmatrix} -1 & 0 \\ 0 & 1 \end{pmatrix}$`,
        String.raw`$\begin{pmatrix} 0 & 1 \\ -1 & 0 \end{pmatrix}$`
      ],
      kunciIndex: 1,
      pembahasan: String.raw`Matriks refleksi terhadap sumbu-$X$ adalah $M_1 = \begin{pmatrix} 1 & 0 \\ 0 & -1 \end{pmatrix}$ dan matriks rotasi $[O, +90^\circ]$ adalah $M_2 = \begin{pmatrix} 0 & -1 \\ 1 & 0 \end{pmatrix}$.
Karena $M_1$ dilanjutkan oleh $M_2$, matriks komposisinya adalah:
$$M = M_2 \cdot M_1 = \begin{pmatrix} 0 & -1 \\ 1 & 0 \end{pmatrix}\begin{pmatrix} 1 & 0 \\ 0 & -1 \end{pmatrix} = \begin{pmatrix} 0 & 1 \\ 1 & 0 \end{pmatrix}$$`
    },
    {
      id: 'k11-bab7-q7',
      tipe: 'Prosedural',
      tingkat: 'Sedang',
      pertanyaan: String.raw`Persamaan bayangan garis lurus $2x - 3y + 6 = 0$ oleh translasi $T = \begin{pmatrix} -2 \\ 3 \end{pmatrix}$ adalah...`,
      pilihan: [
        String.raw`$2x - 3y - 7 = 0$`,
        String.raw`$2x - 3y + 5 = 0$`,
        String.raw`$2x - 3y + 13 = 0$`,
        String.raw`$2x - 3y + 19 = 0$`,
        String.raw`$2x - 3y - 19 = 0$`
      ],
      kunciIndex: 3,
      pembahasan: String.raw`Dari hubungan translasi $x' = x - 2$ dan $y' = y + 3$, diperoleh bentuk invers $x = x' + 2$ dan $y = y' - 3$.
Substitusikan ke persamaan garis semula:
$$2(x' + 2) - 3(y' - 3) + 6 = 0 \implies 2x' + 4 - 3y' + 9 + 6 = 0 \implies 2x' - 3y' + 19 = 0$$
Jadi persamaan bayangan garisnya adalah $2x - 3y + 19 = 0$.`
    },
    {
      id: 'k11-bab7-q8',
      tipe: 'Penalaran',
      tingkat: 'Sulit',
      pertanyaan: String.raw`Segitiga $ABC$ dengan titik sudut $A(1, 1)$, $B(5, 1)$, dan $C(3, 4)$ ditransformasikan oleh matriks $M = \begin{pmatrix} 3 & 1 \\ 2 & 4 \end{pmatrix}$. Luas segitiga bayangan $A'B'C'$ adalah...`,
      pilihan: [
        String.raw`$30\text{ satuan luas}$`,
        String.raw`$48\text{ satuan luas}$`,
        String.raw`$60\text{ satuan luas}$`,
        String.raw`$72\text{ satuan luas}$`,
        String.raw`$120\text{ satuan luas}$`
      ],
      kunciIndex: 2,
      pembahasan: String.raw`Sisi alas $AB$ sejajar sumbu-$X$ dengan panjang $5 - 1 = 4$, dan tinggi dari titik $C(3, 4)$ ke garis $y = 1$ adalah $4 - 1 = 3$.
Luas awal $\triangle ABC$ adalah $L = \frac{1}{2} \times 4 \times 3 = 6$ satuan luas.
Determinan matriks transformasi: $\det(M) = 3(4) - 1(2) = 12 - 2 = 10$.
Luas bayangan adalah $L' = |\det(M)| \times L = |10| \times 6 = 60\text{ satuan luas}$.`
    },
    {
      id: 'k11-bab7-q9',
      tipe: 'Kontekstual',
      tingkat: 'Sedang',
      pertanyaan: String.raw`Pada aplikasi penyunting grafis vektor, sebuah titik sudut logo berada di koordinat piksel $(120, 80)$. Desainer memperbesar logo dengan titik jangkar (*anchor point*) di $(40, 20)$ menggunakan faktor skala $1{,}5$, lalu menggeser hasilnya dengan vektor translasi $(-30, 10)$. Koordinat piksel akhir titik sudut tersebut adalah...`,
      pilihan: [
        String.raw`$(130, 120)$`,
        String.raw`$(160, 110)$`,
        String.raw`$(150, 130)$`,
        String.raw`$(190, 100)$`,
        String.raw`$(110, 100)$`
      ],
      kunciIndex: 0,
      pembahasan: String.raw`Langkah 1 — Dilatasi berpusat di $(40, 20)$ dengan skala $k = 1{,}5$:
$$x_1 = 40 + 1{,}5(120 - 40) = 40 + 1{,}5(80) = 160$$
$$y_1 = 20 + 1{,}5(80 - 20) = 20 + 1{,}5(60) = 110$$
Langkah 2 — Translasi oleh $(-30, 10)$:
$$(x', y') = (160 - 30,\; 110 + 10) = (130, 120)$$
Koordinat akhirnya adalah $(130, 120)$.`
    },
    {
      id: 'k11-bab7-q10',
      tipe: 'Penalaran',
      tingkat: 'Sulit',
      pertanyaan: String.raw`Persamaan bayangan kurva $y = 2x^2 - 1$ setelah dicerminkan terhadap garis $y = x$, kemudian dilanjutkan dengan rotasi $[O, 180^\circ]$ adalah...`,
      pilihan: [
        String.raw`$y = 1 - 2x^2$`,
        String.raw`$x = 2y^2 - 1$`,
        String.raw`$x = 2y^2 + 1$`,
        String.raw`$x = -2y^2 - 1$`,
        String.raw`$x = 1 - 2y^2$`
      ],
      kunciIndex: 4,
      pembahasan: String.raw`Pencerminan terhadap $y = x$ memetakan $(x, y) \to (y, x)$.
Dilanjutkan rotasi $[O, 180^\circ]$ yang mengubah tanda kedua koordinat: $(y, x) \to (-y, -x)$.
Dengan demikian $x' = -y \implies y = -x'$ dan $y' = -x \implies x = -y'$.
Substitusikan ke kurva awal $y = 2x^2 - 1$:
$$-x' = 2(-y')^2 - 1 \implies -x' = 2y'^2 - 1 \implies x' = 1 - 2y'^2$$
Persamaan bayangan kurvanya adalah $x = 1 - 2y^2$.`
    }
  ],

  rangkuman: [
    {
      judul: 'Translasi & Refleksi Garis Sejajar Sumbu',
      poin: String.raw`Translasi menjumlahkan vektor geser, sedangkan refleksi terhadap $x = h$ atau $y = k$ menggunakan dua kali nilai garis cermin dikurangi koordinat semula.`,
      rumusKunci: String.raw`T_{(a,b)}: (x + a, y + b), \qquad M_{x=h}: (2h - x, y), \qquad M_{y=k}: (x, 2k - y)`
    },
    {
      judul: 'Rotasi & Dilatasi Pusat P(a, b)',
      poin: String.raw`Untuk pusat di luar titik asal, kurangkan pusat $(a, b)$ terlebih dahulu sebelum mengalikan matriks rotasi atau faktor skala $k$, lalu tambahkan kembali $(a, b)$.`,
      rumusKunci: String.raw`\begin{pmatrix} x' - a \\ y' - b \end{pmatrix} = \begin{pmatrix} \cos\theta & -\sin\theta \\ \sin\theta & \cos\theta \end{pmatrix}\begin{pmatrix} x - a \\ y - b \end{pmatrix}, \qquad D_{[P,k]}: a + k(x - a)`
    },
    {
      judul: 'Komposisi Matriks & Luas Bangun',
      poin: String.raw`Komposisi $T_1$ dilanjutkan $T_2$ memiliki matriks $M = M_2 \cdot M_1$ (tulis dari kanan ke kiri), dan luas bayangan sebanding dengan $|\det(M)|$.`,
      rumusKunci: String.raw`M_{T_2 \circ T_1} = M_2 \cdot M_1, \qquad L' = |\det(M)| \cdot L`
    },
    {
      judul: 'Bayangan Kurva (Metode Invers)',
      poin: String.raw`Nyatakan $(x, y)$ dalam $(x', y')$ menggunakan invers transformasi, lalu substitusikan ke dalam persamaan kurva awal $f(x, y) = 0$.`,
      rumusKunci: String.raw`\begin{pmatrix} x \\ y \end{pmatrix} = M^{-1}\begin{pmatrix} x' \\ y' \end{pmatrix}`
    }
  ]
};

const bab8 = {
  id: 'k11-bab8',
  grade: 11,
  gradeCategory: 'INTERMEDIATE',
  chapterNumber: 8,
  title: 'Lingkaran',
  subtitle: 'Persamaan analitik lingkaran, kedudukan titik dan garis, serta persamaan garis singgung lingkaran',
  icon: '⭕',
  color: '#06b6d4',
  difficulty: 'Menengah',
  estimatedMinutes: 60,
  isEnrichment: true,
  curriculumNote: 'Materi Geometri Analitik Lingkaran / Pengayaan TKA.',
  relatedLevelRange: [69, 72],

  pengantar: {
    ringkasan: String.raw`Sejak kelas dasar kamu telah mengenal lingkaran melalui rumus keliling $2\pi r$ dan luas $\pi r^2$. Namun bagaimana komputer radar pesawat terbang menentukan secara otomatis apakah jalur penerbangan sebuah pesawat akan menembus, menyinggung tepi, atau melewati aman di luar zona badai berbentuk lingkaran? Jawabannya terletak pada **Geometri Analitik Lingkaran**, yang menerjemahkan bentuk geometris lingkaran ke dalam persamaan aljabar dua variabel di bidang Kartesius!

Pada bab ini, kamu akan menelaah unsur-unsur lingkaran, menyusun persamaan lingkaran dalam bentuk baku maupun bentuk umum, menganalisis kedudukan titik dan garis menggunakan konsep kuasa titik serta diskriminan, hingga menurunkan rumus persamaan garis singgung lingkaran dari berbagai kondisi yang sering diujikan pada soal-soal TKA.`,
    aplikasiNyata: [
      {
        judul: 'Triangulasi & Trilaterasi GPS / Menara Seluler',
        deskripsi: String.raw`Posisi ponsel ditentukan dari titik potong tiga lingkaran yang masing-masing berpusat di menara BTS atau satelit dengan jari-jari sama dengan jarak tempuh gelombang radio.`
      },
      {
        judul: 'Radar Navigasi & Zona Keselamatan',
        deskripsi: String.raw`Sistem peringatan dini kapal laut dan menara pengawas bandara memodelkan area jangkauan radar serta radius bahaya sebagai pertidaksamaan lingkaran $(x - a)^2 + (y - b)^2 \le r^2$.`
      },
      {
        judul: 'Desain Roda Gigi & Sabuk Transmisi Mesin',
        deskripsi: String.raw`Perhitungan posisi sabuk (*belt*) dan rantai yang menghubungkan dua katrol atau roda gigi mesin merupakan penerapan langsung garis singgung persekutuan lingkaran.`
      }
    ]
  },

  tujuanPembelajaran: [
    String.raw`Mengidentifikasi unsur-unsur lingkaran beserta sifat-sifat ketegaklurusan jari-jari, apotema, tali busur, dan garis singgung.`,
    String.raw`Menyusun persamaan lingkaran yang berpusat di $O(0, 0)$ maupun $P(a, b)$ serta mengubahnya dari bentuk baku ke bentuk umum dan sebaliknya.`,
    String.raw`Menentukan kedudukan suatu titik terhadap lingkaran menggunakan nilai kuasa titik serta menghitung panjang garis singgung dari titik di luar lingkaran.`,
    String.raw`Menganalisis kedudukan garis lurus terhadap lingkaran menggunakan diskriminan persamaan kuadrat gabungan maupun rumus jarak titik pusat ke garis.`,
    String.raw`Menentukan persamaan garis singgung lingkaran yang melalui titik pada lingkaran, memiliki gradien tertentu, atau ditarik dari titik di luar lingkaran.`
  ],

  subbab: [
    {
      id: 'k11-bab8-s1',
      judul: '1. Pengertian dan Unsur-Unsur Lingkaran',
      materi: String.raw`Secara analitik, **lingkaran** didefinisikan sebagai tempat kedudukan (*locus*) semua titik $(x, y)$ pada bidang datar yang berjarak sama terhadap satu titik tetap. Titik tetap tersebut dinamakan **titik pusat** $P$, sedangkan jarak yang tetap itu dinamakan **jari-jari** ($r > 0$).

Unsur-unsur penting lingkaran beserta sifat geometrinya yang wajib dikuasai untuk menyelesaikan soal analitik:
- **Jari-jari ($r$)** dan **Diameter ($d = 2r$)**: Diameter adalah tali busur terpanjang yang selalu melewati titik pusat.
- **Tali busur**: Ruas garis yang menghubungkan dua titik pada keliling lingkaran.
- **Apotema**: Ruas garis terpendek yang ditarik tegak lurus dari titik pusat ke sebuah tali busur. Sifat kunci: **apotema selalu membagi tali busur menjadi dua bagian sama panjang**!
- **Busur, Juring, dan Tembereng**: Busur adalah bagian lengkung keliling; juring adalah daerah yang dibatasi dua jari-jari dan satu busur; tembereng adalah daerah yang dibatasi tali busur dan busurnya.
- **Garis Singgung**: Garis yang memotong lingkaran tepat di satu titik (titik singgung) dan **selalu tegak lurus dengan jari-jari** yang ditarik ke titik singgung tersebut.`,
      rumus: [
        {
          nama: 'Hubungan Pythagoras Jari-Jari, Apotema, dan Tali Busur',
          formula: String.raw`r^2 = d_{\text{apotema}}^2 + \left(\frac{1}{2}l_{\text{tali busur}}\right)^2`,
          keterangan: String.raw`Digunakan untuk menghitung panjang tali busur $l$ yang dipotong sebuah garis jika jarak pusat ke garis (apotema) dan jari-jari $r$ diketahui.`
        }
      ],
      catatanPenting: String.raw`Dua sifat geometri penyelamat waktu di ujian: (1) Jari-jari $\perp$ Garis singgung di titik singgung; (2) Sudut keliling yang menghadap diameter selalu siku-siku ($90^\circ$).`
    },
    {
      id: 'k11-bab8-s2',
      judul: '2. Persamaan Lingkaran (Pusat O, Pusat P(a, b), dan Bentuk Umum)',
      materi: String.raw`Rumus persamaan lingkaran diturunkan langsung dari rumus jarak Euclidean antara titik sembarang $(x, y)$ pada lingkaran dengan titik pusatnya:
1. **Lingkaran berpusat di titik asal $O(0, 0)$ berjari-jari $r$**: jarak dari $(0, 0)$ ke $(x, y)$ adalah $\sqrt{x^2 + y^2} = r$, sehingga dikuadratkan menjadi $x^2 + y^2 = r^2$.
2. **Lingkaran berpusat di titik $P(a, b)$ berjari-jari $r$ (Bentuk Baku)**: jarak dari $(a, b)$ ke $(x, y)$ adalah $\sqrt{(x - a)^2 + (y - b)^2} = r$, sehingga menjadi $(x - a)^2 + (y - b)^2 = r^2$.
3. **Bentuk Umum Persamaan Lingkaran**: Jika bentuk baku dijabarkan:
$$x^2 - 2ax + a^2 + y^2 - 2by + b^2 - r^2 = 0 \iff x^2 + y^2 + Ax + By + C = 0$$
dengan hubungan $A = -2a$, $B = -2b$, dan $C = a^2 + b^2 - r^2$. Dari sini kita dapat langsung menemukan pusat dan jari-jari tanpa harus melengkapkan kuadrat sempurna setiap saat!`,
      rumus: [
        {
          nama: 'Persamaan Baku Lingkaran (Pusat O dan Pusat P(a, b))',
          formula: String.raw`x^2 + y^2 = r^2 \quad (\text{Pusat } O(0,0)) \qquad \text{dan} \qquad (x - a)^2 + (y - b)^2 = r^2 \quad (\text{Pusat } P(a,b))`,
          keterangan: String.raw`Perhatikan tanda pengurangan di dalam kurung: untuk lingkaran $(x + 3)^2 + (y - 5)^2 = 16$, pusatnya adalah $(-3, 5)$ dan $r = 4$.`
        },
        {
          nama: 'Pusat dan Jari-Jari dari Bentuk Umum x^2 + y^2 + Ax + By + C = 0',
          formula: String.raw`P(a, b) = \left(-\frac{1}{2}A,\; -\frac{1}{2}B\right), \qquad r = \sqrt{a^2 + b^2 - C} = \sqrt{\frac{1}{4}A^2 + \frac{1}{4}B^2 - C}`,
          keterangan: String.raw`Agar persamaan merepresentasikan lingkaran nyata, syarat mutlaknya adalah bilangan di dalam akar harus positif: $\frac{1}{4}A^2 + \frac{1}{4}B^2 - C > 0$.`
        }
      ],
      catatanPenting: String.raw`Sebelum memakai rumus $P\left(-\frac{1}{2}A, -\frac{1}{2}B\right)$, pastikan koefisien $x^2$ dan $y^2$ **sama-sama bernilai $1$**! Jika persamaannya $2x^2 + 2y^2 - 8x + 12y - 6 = 0$, bagi seluruh suku dengan $2$ terlebih dahulu!`
    },
    {
      id: 'k11-bab8-s3',
      judul: '3. Kedudukan Titik terhadap Lingkaran dan Kuasa Titik',
      materi: String.raw`Diberikan sebuah titik $T(x_1, y_1)$ dan sebuah lingkaran $L$. Untuk mengetahui apakah titik $T$ berada di dalam, tepat pada keliling, atau di luar lingkaran, substitusikan koordinat $(x_1, y_1)$ ke ruas kiri persamaan lingkaran (dalam bentuk $= 0$). Nilai hasil substitusi ini disebut **Kuasa Titik ($K$)** terhadap lingkaran:
$$K = (x_1 - a)^2 + (y_1 - b)^2 - r^2 \quad \text{atau} \quad K = x_1^2 + y_1^2 + Ax_1 + By_1 + C$$

Terdapat tiga kemungkinan kedudukan titik $T(x_1, y_1)$:
- **$K < 0$**: Titik berada **di dalam** lingkaran (jarak ke pusat lebih kecil dari jari-jari). Tidak ada garis singgung lingkaran yang dapat dibuat melalui titik ini.
- **$K = 0$**: Titik berada **tepat pada** keliling lingkaran. Tepat **satu** garis singgung dapat dibuat melalui titik ini.
- **$K > 0$**: Titik berada **di luar** lingkaran. Tepat **dua** garis singgung dapat ditarik dari titik ini ke lingkaran, dan panjang ruas garis singgungnya dari $T$ ke titik singgung tepat sama dengan $\sqrt{K}$!`,
      rumus: [
        {
          nama: 'Kuasa Titik & Panjang Ruas Garis Singgung dari Titik Luar',
          formula: String.raw`K = x_1^2 + y_1^2 + Ax_1 + By_1 + C, \qquad l_{\text{singgung}} = \sqrt{K} = \sqrt{d_{PT}^2 - r^2}`,
          keterangan: String.raw`$K < 0$ (di dalam), $K = 0$ (pada lingkaran), $K > 0$ (di luar lingkaran; panjang ruas garis singgung $= \sqrt{K}$).`
        }
      ],
      catatanPenting: String.raw`Rumus panjang ruas garis singgung $l = \sqrt{K}$ hanya berlaku jika koefisien $x^2$ dan $y^2$ pada persamaan umum lingkaran sudah sama dengan $1$ dan titik benar-benar berada di luar lingkaran ($K > 0$).`
    },
    {
      id: 'k11-bab8-s4',
      judul: '4. Kedudukan Garis terhadap Lingkaran',
      materi: String.raw`Untuk menentukan kedudukan garis lurus $g: y = mx + n$ (atau $px + qy + s = 0$) terhadap lingkaran, tersedia dua metode ampuh yang memberikan kesimpulan identik:

**Metode 1 — Diskriminan ($D$)**: Substitusikan $y = mx + n$ ke dalam persamaan lingkaran sehingga diperoleh persamaan kuadrat satu variabel $ax^2 + bx + c = 0$, lalu hitung diskriminannya $D = b^2 - 4ac$:
- $D > 0$: Garis **memotong lingkaran di dua titik berbeda**.
- $D = 0$: Garis **menyinggung lingkaran** tepat di satu titik.
- $D < 0$: Garis **tidak memotong maupun menyinggung** lingkaran (berada seluruhnya di luar).

**Metode 2 — Jarak Titik Pusat ke Garis ($d$)**: Hitung jarak tegak lurus dari pusat lingkaran $P(x_P, y_P)$ ke garis $px + qy + s = 0$, lalu bandingkan dengan jari-jari $r$:
- $d < r$: Memotong di dua titik.
- $d = r$: Menyinggung di satu titik.
- $d > r$: Tidak memotong/menyinggung.`,
      rumus: [
        {
          nama: 'Jarak Titik Pusat P(x_P, y_P) ke Garis Lurus px + qy + s = 0',
          formula: String.raw`d = \frac{|p x_P + q y_P + s|}{\sqrt{p^2 + q^2}}`,
          keterangan: String.raw`Metode jarak $d$ dibandingkan $r$ jauh lebih cepat daripada menjabarkan diskriminan ketika persamaan garis disajikan dalam bentuk implisit seperti $3x + 4y - 10 = 0$.`
        }
      ],
      catatanPenting: String.raw`Saat menggunakan rumus jarak titik ke garis $px + qy + s = 0$, wajib pindahkan semua suku ke satu ruas terlebih dahulu sehingga ruas kanan bernilai $0$!`
    },
    {
      id: 'k11-bab8-s5',
      judul: '5. Persamaan Garis Singgung Lingkaran (PGSL)',
      materi: String.raw`Menyusun Persamaan Garis Singgung Lingkaran (PGSL) di TKA selalu terbagi ke dalam **tiga tipe soal** berdasarkan informasi yang diketahui. Wajib periksa dulu tipe soalnya sebelum memilih rumus!

**Tipe 1 — Diketahui titik singgung $(x_1, y_1)$ PADA lingkaran ($K = 0$)**:
Gunakan **Kaidah Bagi Adil** (*splitting rule*), yaitu mengganti:
- $x^2 \to x_1 x$ dan $y^2 \to y_1 y$
- $(x - a)^2 \to (x_1 - a)(x - a)$ dan $(y - b)^2 \to (y_1 - b)(y - b)$
- $x \to \frac{1}{2}(x + x_1)$ dan $y \to \frac{1}{2}(y + y_1)$

**Tipe 2 — Diketahui gradien garis singgung $m$** (misal sejajar atau tegak lurus garis lain):
Selalu menghasilkan **dua buah garis singgung** yang sejajar (tanda $\pm$):
$$y - b = m(x - a) \pm r\sqrt{1 + m^2}$$
(Ingat: dua garis sejajar memiliki $m_1 = m_2$; dua garis saling tegak lurus memenuhi $m_1 \cdot m_2 = -1$).

**Tipe 3 — Ditarik dari titik $(x_1, y_1)$ DI LUAR lingkaran ($K > 0$)**:
Kaidah bagi adil **tidak langsung** menghasilkan garis singgung, melainkan menghasilkan **garis kutub (garis polar)** yang menghubungkan kedua titik singgung $A$ dan $B$! Langkahnya: (1) Buat persamaan garis kutub dengan kaidah bagi adil; (2) Substitusikan garis kutub ke persamaan lingkaran untuk mendapatkan koordinat dua titik singgung $A$ dan $B$; (3) Terapkan Tipe 1 pada masing-masing titik singgung.`,
      rumus: [
        {
          nama: 'PGSL di Titik (x1, y1) Pada Lingkaran (Kaidah Bagi Adil)',
          formula: String.raw`\begin{aligned} x_1x + y_1y &= r^2 \\ (x_1 - a)(x - a) + (y_1 - b)(y - b) &= r^2 \\ x_1x + y_1y + \tfrac{1}{2}A(x + x_1) + \tfrac{1}{2}B(y + y_1) + C &= 0 \end{aligned}`,
          keterangan: String.raw`Hanya menghasilkan garis singgung secara langsung apabila $(x_1, y_1)$ sudah dipastikan terletak **pada** lingkaran ($K = 0$).`
        },
        {
          nama: 'PGSL Bergradien m pada Lingkaran Pusat P(a, b)',
          formula: String.raw`y - b = m(x - a) \pm r\sqrt{1 + m^2}`,
          keterangan: String.raw`Jika lingkaran berpusat di $O(0, 0)$, substitusi $a = 0, b = 0$ menghasilkan $y = mx \pm r\sqrt{1 + m^2}$.`
        }
      ],
      catatanPenting: String.raw`Jebakan klasik nomor 1 di soal TKA Lingkaran: diberi titik $(x_1, y_1)$ lalu siswa langsung memakai rumus bagi adil tanpa mengecek apakah titik itu terletak pada lingkaran atau di luar lingkaran! **Selalu uji nilai $K$ terlebih dahulu!**`
    }
  ],

  contohSoal: [
    {
      id: 'k11-bab8-cs1',
      tingkat: 'Mudah',
      judul: 'Menentukan Pusat, Jari-Jari, dan Kedudukan Titik',
      soal: String.raw`Diketahui persamaan lingkaran $L \equiv x^2 + y^2 - 6x + 8y - 11 = 0$. Tentukan koordinat titik pusat dan panjang jari-jari lingkaran $L$, kemudian tentukan kedudukan titik $Q(5, -1)$ terhadap lingkaran tersebut!`,
      langkahPembahasan: [
        String.raw`Identifikasi koefisien bentuk umum: $A = -6$, $B = 8$, dan $C = -11$.`,
        String.raw`Hitung koordinat titik pusat $P(a, b)$ dan jari-jari $r$:
$$P\left(-\frac{1}{2}(-6),\; -\frac{1}{2}(8)\right) = (3, -4)$$
$$r = \sqrt{3^2 + (-4)^2 - (-11)} = \sqrt{9 + 16 + 11} = \sqrt{36} = 6$$`,
        String.raw`Hitung kuasa titik $Q(5, -1)$ dengan mensubstitusikannya ke persamaan lingkaran:
$$K = 5^2 + (-1)^2 - 6(5) + 8(-1) - 11 = 25 + 1 - 30 - 8 - 11 = -23$$
Karena $K = -23 < 0$, maka titik $Q(5, -1)$ terletak **di dalam** lingkaran $L$.`
      ],
      jawabanAkhir: String.raw`Pusat $(3, -4)$, jari-jari $r = 6$, dan titik $Q(5, -1)$ terletak di dalam lingkaran`
    },
    {
      id: 'k11-bab8-cs2',
      tingkat: 'Sedang',
      judul: 'Persamaan Garis Singgung Lingkaran yang Sejajar Garis Lain',
      soal: String.raw`Tentukan persamaan garis singgung lingkaran $(x - 2)^2 + (y + 1)^2 = 20$ yang sejajar dengan garis $2x - y + 5 = 0$!`,
      langkahPembahasan: [
        String.raw`Dari persamaan baku lingkaran $(x - 2)^2 + (y + 1)^2 = 20$, diperoleh titik pusat $(a, b) = (2, -1)$ dan jari-jari $r = \sqrt{20} = 2\sqrt{5}$.`,
        String.raw`Ubah persamaan garis acuan $2x - y + 5 = 0$ menjadi $y = 2x + 5$, sehingga gradiennya $m_1 = 2$. Karena garis singgung sejajar garis tersebut, maka gradien garis singgung adalah $m = m_1 = 2$.`,
        String.raw`Substitusikan ke dalam rumus PGSL bergradien $m$:
$$y - b = m(x - a) \pm r\sqrt{1 + m^2}$$
$$y - (-1) = 2(x - 2) \pm 2\sqrt{5}\sqrt{1 + 2^2}$$
$$y + 1 = 2x - 4 \pm 2\sqrt{5}\cdot\sqrt{5}$$
$$y + 1 = 2x - 4 \pm 10 \implies y = 2x - 5 \pm 10$$`,
        String.raw`Diperoleh dua persamaan garis singgung, yaitu $y = 2x + 5$ dan $y = 2x - 15$.`
      ],
      jawabanAkhir: String.raw`$y = 2x + 5$ dan $y = 2x - 15$`
    },
    {
      id: 'k11-bab8-cs3',
      tingkat: 'Sulit',
      judul: 'Garis Singgung Lingkaran yang Ditarik dari Titik di Luar Lingkaran',
      soal: String.raw`Dari titik $T(7, 1)$ ditarik dua buah garis yang menyinggung lingkaran $x^2 + y^2 = 25$. Tentukan persamaan kedua garis singgung tersebut!`,
      langkahPembahasan: [
        String.raw`Periksa kedudukan titik $T(7, 1)$: $K = 7^2 + 1^2 - 25 = 50 - 25 = 25 > 0$, sehingga $T$ benar berada **di luar** lingkaran.`,
        String.raw`Tentukan persamaan **garis kutub (polar)** dari $T(7, 1)$ terhadap $x^2 + y^2 = 25$ dengan kaidah bagi adil:
$$7x + 1y = 25 \implies y = 25 - 7x$$`,
        String.raw`Substitusikan $y = 25 - 7x$ ke persamaan lingkaran $x^2 + y^2 = 25$ untuk menemukan kedua titik singgungnya:
$$x^2 + (25 - 7x)^2 = 25 \implies x^2 + 625 - 350x + 49x^2 - 25 = 0$$
$$50x^2 - 350x + 600 = 0 \quad (\text{bagi kedua ruas dengan } 50)$$
$$x^2 - 7x + 12 = 0 \implies (x - 3)(x - 4) = 0$$
- Untuk $x_1 = 3 \implies y_1 = 25 - 7(3) = 4 \implies$ titik singgung pertama $A(3, 4)$.
- Untuk $x_2 = 4 \implies y_2 = 25 - 7(4) = -3 \implies$ titik singgung kedua $B(4, -3)$.`,
        String.raw`Gunakan rumus PGSL pada masing-masing titik singgung ($x_1x + y_1y = 25$):
- Di titik $A(3, 4)$: $3x + 4y = 25$
- Di titik $B(4, -3)$: $4x - 3y = 25$`
      ],
      jawabanAkhir: String.raw`$3x + 4y = 25$ dan $4x - 3y = 25$`
    }
  ],

  latihanSoal: [
    {
      id: 'k11-bab8-q1',
      tipe: 'Konseptual',
      tingkat: 'Mudah',
      pertanyaan: String.raw`Ruas garis terpendek yang ditarik dari titik pusat lingkaran secara tegak lurus terhadap sebuah tali busur dan membagi tali busur tersebut menjadi dua bagian sama panjang dinamakan...`,
      pilihan: [
        String.raw`Juring`,
        String.raw`Tembereng`,
        String.raw`Apotema`,
        String.raw`Garis kutub`,
        String.raw`Busur minor`
      ],
      kunciIndex: 2,
      pembahasan: String.raw`Apotema adalah ruas garis tegak lurus dari pusat lingkaran ke sebuah tali busur. Sifat geometrinya selalu membagi dua tali busur tersebut sama panjang.`
    },
    {
      id: 'k11-bab8-q2',
      tipe: 'Prosedural',
      tingkat: 'Mudah',
      pertanyaan: String.raw`Persamaan lingkaran yang berpusat di titik asal $O(0, 0)$ dan melalui titik $(-5, 12)$ adalah...`,
      pilihan: [
        String.raw`$x^2 + y^2 = 13$`,
        String.raw`$x^2 + y^2 = 49$`,
        String.raw`$x^2 + y^2 = 119$`,
        String.raw`$x^2 + y^2 = 169$`,
        String.raw`$(x + 5)^2 + (y - 12)^2 = 169$`
      ],
      kunciIndex: 3,
      pembahasan: String.raw`Karena lingkaran berpusat di $O(0, 0)$ dan melalui $(-5, 12)$, kuadrat jari-jarinya adalah $r^2 = (-5)^2 + 12^2 = 25 + 144 = 169$. Jadi persamaan lingkarannya adalah $x^2 + y^2 = 169$.`
    },
    {
      id: 'k11-bab8-q3',
      tipe: 'Prosedural',
      tingkat: 'Mudah',
      pertanyaan: String.raw`Diketahui titik $A(-1, 5)$ dan titik $B(7, -1)$ merupakan ujung-ujung diameter sebuah lingkaran. Bentuk umum persamaan lingkaran tersebut adalah...`,
      pilihan: [
        String.raw`$x^2 + y^2 - 6x - 4y + 12 = 0$`,
        String.raw`$x^2 + y^2 - 6x - 4y - 12 = 0$`,
        String.raw`$x^2 + y^2 + 6x + 4y - 12 = 0$`,
        String.raw`$x^2 + y^2 - 3x - 2y - 25 = 0$`,
        String.raw`$x^2 + y^2 - 6x - 4y - 25 = 0$`
      ],
      kunciIndex: 1,
      pembahasan: String.raw`Pusat lingkaran adalah titik tengah diameter $AB$:
$$P = \left(\frac{-1 + 7}{2},\; \frac{5 + (-1)}{2}\right) = (3, 2)$$
Kuadrat jari-jari $r^2 = (7 - 3)^2 + (-1 - 2)^2 = 16 + 9 = 25$.
Persamaan baku: $(x - 3)^2 + (y - 2)^2 = 25 \implies x^2 - 6x + 9 + y^2 - 4y + 4 - 25 = 0 \implies x^2 + y^2 - 6x - 4y - 12 = 0$.`
    },
    {
      id: 'k11-bab8-q4',
      tipe: 'Prosedural',
      tingkat: 'Sedang',
      pertanyaan: String.raw`Lingkaran dengan persamaan $x^2 + y^2 + 4x - 10y + p = 0$ memiliki panjang jari-jari $6$. Nilai konstanta $p$ adalah...`,
      pilihan: [
        String.raw`$-7$`,
        String.raw`$-5$`,
        String.raw`$7$`,
        String.raw`$23$`,
        String.raw`$65$`
      ],
      kunciIndex: 0,
      pembahasan: String.raw`Dari persamaan $x^2 + y^2 + 4x - 10y + p = 0$, pusatnya adalah $P\left(-\frac{4}{2}, -\frac{-10}{2}\right) = (-2, 5)$.
Gunakan rumus kuadrat jari-jari $r^2 = a^2 + b^2 - C$:
$$6^2 = (-2)^2 + 5^2 - p \implies 36 = 4 + 25 - p \implies 36 = 29 - p \implies p = -7$$`
    },
    {
      id: 'k11-bab8-q5',
      tipe: 'Penalaran',
      tingkat: 'Sedang',
      pertanyaan: String.raw`Agar titik $M(2, k)$ terletak **di luar** lingkaran $x^2 + y^2 - 2x + 4y - 5 = 0$, maka batas nilai $k$ yang memenuhi adalah...`,
      pilihan: [
        String.raw`$-5 < k < 1$`,
        String.raw`$-1 < k < 5$`,
        String.raw`$k < -1\text{ atau }k > 5$`,
        String.raw`$k \le -5\text{ atau }k \ge 1$`,
        String.raw`$k < -5\text{ atau }k > 1$`
      ],
      kunciIndex: 4,
      pembahasan: String.raw`Titik $M(2, k)$ berada di luar lingkaran jika kuasa titiknya bernilai positif ($K > 0$):
$$2^2 + k^2 - 2(2) + 4k - 5 > 0 \implies 4 + k^2 - 4 + 4k - 5 > 0$$
$$k^2 + 4k - 5 > 0 \implies (k + 5)(k - 1) > 0$$
Pembuat nol adalah $k = -5$ dan $k = 1$. Karena tanda pertidaksamaan $> 0$, himpunan penyelesaiannya adalah $k < -5$ atau $k > 1$.`
    },
    {
      id: 'k11-bab8-q6',
      tipe: 'Prosedural',
      tingkat: 'Sedang',
      pertanyaan: String.raw`Persamaan garis singgung lingkaran $x^2 + y^2 - 4x + 6y - 12 = 0$ di titik $(5, 1)$ adalah...`,
      pilihan: [
        String.raw`$3x - 4y - 11 = 0$`,
        String.raw`$4x + 3y - 23 = 0$`,
        String.raw`$3x + 4y - 19 = 0$`,
        String.raw`$5x + y - 26 = 0$`,
        String.raw`$3x + 4y + 19 = 0$`
      ],
      kunciIndex: 2,
      pembahasan: String.raw`Uji apakah titik $(5, 1)$ terletak pada lingkaran: $K = 5^2 + 1^2 - 4(5) + 6(1) - 12 = 25 + 1 - 20 + 6 - 12 = 0$ (benar pada lingkaran).
Gunakan kaidah bagi adil:
$$5x + 1y - \frac{4}{2}(x + 5) + \frac{6}{2}(y + 1) - 12 = 0$$
$$5x + y - 2x - 10 + 3y + 3 - 12 = 0 \implies 3x + 4y - 19 = 0$$`
    },
    {
      id: 'k11-bab8-q7',
      tipe: 'Prosedural',
      tingkat: 'Sedang',
      pertanyaan: String.raw`Salah satu persamaan garis singgung lingkaran $(x + 1)^2 + (y - 3)^2 = 10$ yang **tegak lurus** terhadap garis $x + 3y - 6 = 0$ adalah...`,
      pilihan: [
        String.raw`$3x - y + 4 = 0$`,
        String.raw`$3x - y - 4 = 0$`,
        String.raw`$3x + y - 10 = 0$`,
        String.raw`$x - 3y + 10 = 0$`,
        String.raw`$3x - y - 16 = 0$`
      ],
      kunciIndex: 1,
      pembahasan: String.raw`Garis $x + 3y - 6 = 0 \implies y = -\frac{1}{3}x + 2$ memiliki gradien $m_1 = -\frac{1}{3}$. Karena tegak lurus ($m_1 \cdot m = -1$), gradien garis singgungnya adalah $m = 3$.
Lingkaran berpusat di $(a, b) = (-1, 3)$ dengan $r = \sqrt{10}$.
$$y - 3 = 3(x + 1) \pm \sqrt{10}\sqrt{1 + 3^2}$$
$$y - 3 = 3x + 3 \pm 10 \implies y = 3x + 6 \pm 10$$
Diperoleh $y = 3x + 16$ (atau $3x - y + 16 = 0$) dan $y = 3x - 4$ (atau $3x - y - 4 = 0$).`
    },
    {
      id: 'k11-bab8-q8',
      tipe: 'Penalaran',
      tingkat: 'Sulit',
      pertanyaan: String.raw`Agar garis lurus $y = x + c$ memotong lingkaran $x^2 + y^2 = 8$ di **dua titik yang berbeda**, maka nilai konstanta $c$ harus memenuhi...`,
      pilihan: [
        String.raw`$-2\sqrt{2} < c < 2\sqrt{2}$`,
        String.raw`$c < -4\text{ atau }c > 4$`,
        String.raw`$-8 < c < 8$`,
        String.raw`$-4 < c < 4$`,
        String.raw`$-2 < c < 2$`
      ],
      kunciIndex: 3,
      pembahasan: String.raw`Lingkaran $x^2 + y^2 = 8$ berpusat di $O(0, 0)$ dengan jari-jari $r = \sqrt{8} = 2\sqrt{2}$.
Garis $x - y + c = 0$ memotong lingkaran di dua titik berbeda jika jarak pusat ke garis lebih kecil dari jari-jari ($d < r$):
$$d = \frac{|0 - 0 + c|}{\sqrt{1^2 + (-1)^2}} < 2\sqrt{2} \implies \frac{|c|}{\sqrt{2}} < 2\sqrt{2} \implies |c| < 4$$
Pertidaksamaan $|c| < 4$ ekuivalen dengan $-4 < c < 4$.`
    },
    {
      id: 'k11-bab8-q9',
      tipe: 'Kontekstual',
      tingkat: 'Sedang',
      pertanyaan: String.raw`Sebuah menara pemancar sinyal Wi-Fi publik dibangun pada koordinat $(4, -3)$ (dalam satuan km) dengan radius jangkauan sinyal melingkar sejauh $5\text{ km}$. Sebuah jalan raya lurus menghubungkan dua desa dengan persamaan garis $3x + 4y - 25 = 0$. Bagaimanakah kedudukan jalan raya tersebut terhadap area jangkauan sinyal Wi-Fi?`,
      pilihan: [
        String.raw`Memotong area sinyal sepanjang tali busur $6\text{ km}$`,
        String.raw`Menyinggung tepat di batas tepi area jangkauan sinyal pada satu titik`,
        String.raw`Melewati tepat di titik pusat menara pemancar`,
        String.raw`Berada sepenuhnya di luar jangkauan sinyal dengan jarak terdekat $1\text{ km}$`,
        String.raw`Berada sepenuhnya di luar jangkauan sinyal dengan jarak terdekat $5\text{ km}$`
      ],
      kunciIndex: 1,
      pembahasan: String.raw`Pusat lingkaran sinyal adalah $P(4, -3)$ dengan jari-jari $r = 5\text{ km}$.
Hitung jarak tegak lurus dari pusat $P(4, -3)$ ke garis jalan $3x + 4y - 25 = 0$:
$$d = \frac{|3(4) + 4(-3) - 25|}{\sqrt{3^2 + 4^2}} = \frac{|12 - 12 - 25|}{5} = \frac{25}{5} = 5\text{ km}$$
Karena $d = r = 5\text{ km}$, jalan raya tersebut tepat **menyinggung** batas tepi area jangkauan sinyal di satu titik.`
    },
    {
      id: 'k11-bab8-q10',
      tipe: 'Penalaran',
      tingkat: 'Sulit',
      pertanyaan: String.raw`Dari titik $P(6, 2)$ ditarik garis singgung menuju lingkaran $x^2 + y^2 - 4x + 2y - 4 = 0$ yang menyentuh lingkaran di titik $S$. Panjang ruas garis singgung $PS$ adalah...`,
      pilihan: [
        String.raw`$4$`,
        String.raw`$3$`,
        String.raw`$5$`,
        String.raw`$2\sqrt{5}$`,
        String.raw`$16$`
      ],
      kunciIndex: 0,
      pembahasan: String.raw`Koefisien $x^2$ dan $y^2$ pada persamaan lingkaran sudah sama dengan $1$. Hitung kuasa titik $P(6, 2)$ terhadap lingkaran:
$$K = 6^2 + 2^2 - 4(6) + 2(2) - 4 = 36 + 4 - 24 + 4 - 4 = 16$$
Karena $K = 16 > 0$, titik $P$ berada di luar lingkaran dan panjang ruas garis singgung $PS$ adalah:
$$|PS| = \sqrt{K} = \sqrt{16} = 4$$`
    }
  ],

  rangkuman: [
    {
      judul: 'Persamaan Baku & Umum Lingkaran',
      poin: String.raw`Persamaan baku menampilkan pusat $(a, b)$ dan $r$ secara eksplisit, sedangkan bentuk umum memiliki pusat $\left(-\frac{1}{2}A, -\frac{1}{2}B\right)$.`,
      rumusKunci: String.raw`(x - a)^2 + (y - b)^2 = r^2 \iff x^2 + y^2 + Ax + By + C = 0`
    },
    {
      judul: 'Kuasa Titik & Kedudukan Titik',
      poin: String.raw`Substitusi titik $(x_1, y_1)$ ke persamaan lingkaran memberikan kuasa $K$: $K < 0$ di dalam, $K = 0$ pada lingkaran, $K > 0$ di luar lingkaran.`,
      rumusKunci: String.raw`K = x_1^2 + y_1^2 + Ax_1 + By_1 + C, \qquad l_{\text{singgung}} = \sqrt{K}`
    },
    {
      judul: 'Kedudukan Garis terhadap Lingkaran',
      poin: String.raw`Garis memotong di dua titik jika $D > 0$ ($d < r$), menyinggung jika $D = 0$ ($d = r$), dan tidak memotong jika $D < 0$ ($d > r$).`,
      rumusKunci: String.raw`d = \frac{|px_P + qy_P + s|}{\sqrt{p^2 + q^2}}`
    },
    {
      judul: 'Persamaan Garis Singgung Lingkaran (PGSL)',
      poin: String.raw`Gunakan kaidah bagi adil untuk titik singgung pada lingkaran, rumus $\pm r\sqrt{1+m^2}$ untuk gradien $m$, dan garis kutub untuk titik di luar lingkaran.`,
      rumusKunci: String.raw`(x_1 - a)(x - a) + (y_1 - b)(y - b) = r^2, \qquad y - b = m(x - a) \pm r\sqrt{1 + m^2}`
    }
  ]
};

export const kelas11Part3 = [bab6, bab7, bab8];
