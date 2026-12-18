const bab5 = {
  id: 'k12-bab5',
  grade: 12,
  gradeCategory: 'ADVANCED',
  chapterNumber: 5,
  title: 'Dimensi Tiga',
  subtitle: 'Analisis Diagonal, Jarak, Proyeksi, dan Sudut pada Bangun Ruang',
  icon: '📐',
  color: '#14b8a6',
  difficulty: 'Lanjutan',
  estimatedMinutes: 60,
  isEnrichment: false,
  curriculumNote: 'Materi inti Geometri Ruang SMA/SMK untuk penguasaan penalaran spasial, jarak, dan sudut dalam bangun ruang pada TKA.',
  relatedLevelRange: [101, 105],

  pengantar: {
    ringkasan: String.raw`Dimensi Tiga membawa kemampuan geometri datarmu naik ke ruang nyata tiga dimensi $(x, y, z)$. Kunci utama menaklukkan geometri ruang bukanlah menghafal puluhan rumus jadi, melainkan kemampuan **mengiris bangun ruang menjadi segitiga datar** lalu menyelesaikannya menggunakan Teorema Pythagoras, perbandingan luas segitiga, atau aturan trigonometri.

Dalam Tes Kemampuan Akademik (TKA), soal dimensi tiga sering hadir baik dalam bentuk kubus, balok, prisma, maupun limas—termasuk pemodelan kontekstual seperti rangka atap bangunan, jarak sensor di ruangan, hingga kemiringan bidang struktur.`,
    aplikasiNyata: [
      {
        judul: 'Arsitektur & Konstruksi Rangka Atap',
        deskripsi: String.raw`Insinyur sipil menghitung panjang kuda-kuda baja pada atap berbentuk limas atau prisma, panjang batang penyangga terpendek (jarak titik ke garis), serta sudut kemiringan atap agar beban air hujan mengalir optimal.`
      },
      {
        judul: 'Tata Ruang, Kamera Pengawas, & Jaringan Sensor',
        deskripsi: String.raw`Penentuan panjang kabel terpendek, jangkauan pancaran proyektor atau CCTV dari sudut plafon ke lantai aula berbentuk balok memanfaatkan konsep diagonal ruang dan proyeksi ortogonal.`
      }
    ]
  },

  tujuanPembelajaran: [
    String.raw`Mengidentifikasi dan menghitung panjang diagonal bidang, diagonal ruang, serta luas bidang diagonal pada kubus dan balok.`,
    String.raw`Menerapkan Teorema Pythagoras, kesamaan luas segitiga siku-siku, dan aturan cosinus pada irisan bidang dalam bangun ruang.`,
    String.raw`Menentukan jarak titik ke titik, titik ke garis, dan titik ke bidang di dalam kubus serta balok.`,
    String.raw`Menghitung jarak antar unsur geometri pada bangun ruang prisma dan limas beraturan.`,
    String.raw`Menentukan besar atau nilai trigonometri sudut antara dua garis, garis dan bidang, serta dua bidang dalam bangun ruang.`
  ],

  subbab: [
    {
      id: 'k12-bab5-s1',
      judul: '1. Diagonal Bidang dan Diagonal Ruang',
      materi: String.raw`**Diagonal bidang (diagonal sisi)** adalah ruas garis yang menghubungkan dua titik sudut yang berhadapan pada satu bidang sisi yang sama. Sebuah kubus maupun balok masing-masing memiliki **$12$ diagonal bidang**.

**Diagonal ruang** adalah ruas garis yang menghubungkan dua titik sudut yang berhadapan dan tidak terletak pada satu bidang sisi (menembus bagian dalam ruang). Kubus dan balok masing-masing memiliki **$4$ diagonal ruang** yang saling berpotongan tepat di titik pusat ruang. Adapun **bidang diagonal** adalah bidang di dalam ruang yang dibatasi oleh dua rusuk sejajar dan dua diagonal bidang sejajar (terdapat $6$ bidang diagonal pada kubus/balok).`,
      rumus: [
        {
          nama: 'Diagonal Bidang dan Diagonal Ruang Kubus (Rusuk a)',
          formula: String.raw`d_b = a\sqrt{2}, \qquad d_r = a\sqrt{3}, \qquad L_{\text{bidang diagonal}} = a^2\sqrt{2}`,
          keterangan: String.raw`$a$ adalah panjang rusuk kubus, $d_b$ panjang diagonal bidang (misal $AC, BG, AF$), dan $d_r$ panjang diagonal ruang (misal $AG, BH, CE, DF$).`
        },
        {
          nama: 'Diagonal Ruang Balok (p × l × t)',
          formula: String.raw`d_r = \sqrt{p^2 + l^2 + t^2}`,
          keterangan: String.raw`$p, l, t$ berturut-turut adalah panjang, lebar, dan tinggi balok.`
        }
      ],
      catatanPenting: String.raw`Pada kubus $ABCD.EFGH$ berusuk $a$, segitiga yang dibentuk oleh tiga diagonal bidang seperti $\triangle ACH$, $\triangle BDG$, atau $\triangle AFH$ selalu merupakan **segitiga sama sisi** dengan panjang sisi $a\sqrt{2}$.`
    },
    {
      id: 'k12-bab5-s2',
      judul: '2. Penerapan Teorema Pythagoras pada Dimensi Tiga',
      materi: String.raw`Hampir seluruh perhitungan jarak pada dimensi tiga bermuara pada segitiga bantu. Langkah standarnya adalah: (1) gambar bangun ruang dan tandai titik-titik yang ditanyakan, (2) hubungkan ketiga titik hingga membentuk segitiga, (3) hitung ketiga panjang sisinya menggunakan Teorema Pythagoras pada bidang sisi yang memuatnya, lalu (4) keluarkan segitiga tersebut ke bidang datar!

Tiga teknik segitiga bantu yang paling ampuh:
1. **Segitiga Siku-Siku**: Jika $\triangle ABC$ siku-siku di $B$, maka jarak $B$ ke sisi miring $AC$ dapat dihitung lewat kesamaan luas segitiga: $\frac{1}{2} \cdot AB \cdot BC = \frac{1}{2} \cdot AC \cdot t$.
2. **Segitiga Sama Kaki / Sama Sisi**: Garis tinggi dari titik puncak ke sisi alas membagi alas tepat menjadi dua bagian sama panjang.
3. **Segitiga Sembarang**: Gunakan Aturan Cosinus untuk mencari nilai $\cos A$, ubah ke $\sin A = \sqrt{1 - \cos^2 A}$, lalu gunakan luas $L = \frac{1}{2} b c \sin A = \frac{1}{2} a \cdot t$.`,
      rumus: [
        {
          nama: 'Tinggi dari Sudut Siku-Siku ke Sisi Miring',
          formula: String.raw`t = \frac{a \cdot b}{c} \quad \text{dengan } c = \sqrt{a^2 + b^2}`,
          keterangan: String.raw`Jika suatu segitiga siku-siku memiliki sisi penyiku $a$ dan $b$ serta hipotenusa $c$, maka jarak titik sudut siku-siku ke hipotenusa adalah $\frac{a \cdot b}{c}$.`
        },
        {
          nama: 'Trik Cepat Bentuk Akar Kubus',
          formula: String.raw`\sqrt{(k\sqrt{m})^2 + (k\sqrt{n})^2} = k\sqrt{m + n}`,
          keterangan: String.raw`Faktorkan bilangan pengali yang sama! Contoh: jarak titik sudut kubus ke titik tengah rusuk seberang dengan sisi $a$ dan $\frac{1}{2}a$ ditulis $\frac{1}{2}a\sqrt{4}$ dan $\frac{1}{2}a\sqrt{1}$, sehingga sisi miringnya langsung $\frac{1}{2}a\sqrt{4 + 1} = \frac{1}{2}a\sqrt{5}$.`
        }
      ],
      catatanPenting: String.raw`Hati-hati menentukan sudut siku-siku dalam gambar perspektif 3D! Sudut yang tampak lancip atau tumpul pada gambar 2D bisa jadi sebenarnya adalah sudut siku-siku $90^\circ$ di ruang nyata (misalnya rusuk $AB$ selalu tegak lurus terhadap seluruh garis pada bidang $BCGF$, sehingga $AB \perp BG$ dan $AB \perp BF$).`
    },
    {
      id: 'k12-bab5-s3',
      judul: '3. Jarak dalam Kubus dan Balok',
      materi: String.raw`Definisi jarak antara dua objek geometri selalu merupakan **panjang ruas garis terpendek** yang menghubungkan keduanya:
- **Jarak titik ke titik** $P$ dan $Q$ adalah panjang ruas garis $PQ$.
- **Jarak titik $P$ ke garis $g$** adalah panjang ruas garis $PP'$ dengan $P'$ merupakan proyeksi tegak lurus $P$ pada garis $g$ ($PP' \perp g$).
- **Jarak titik $P$ ke bidang $\alpha$** adalah panjang ruas garis $PP'$ dengan $P'$ proyeksi tegak lurus $P$ pada bidang $\alpha$ ($PP'$ tegak lurus terhadap minimal dua garis berpotongan pada $\alpha$).

Pada kubus $ABCD.EFGH$ berusuk $a$, diagonal ruang $EC$ menembus tegak lurus bidang segitiga $\triangle AFH$ dan $\triangle BDG$ serta terbagi menjadi **tiga bagian sama panjang**, masing-masing sepanjang $\frac{1}{3}a\sqrt{3}$.`,
      rumus: [
        {
          nama: 'Pembagian Diagonal Ruang Kubus oleh Bidang AFH dan BDG',
          formula: String.raw`d(E, AFH) = \frac{1}{3}a\sqrt{3}, \qquad d(E, BDG) = \frac{2}{3}a\sqrt{3}`,
          keterangan: String.raw`Diagonal ruang $EC = a\sqrt{3}$ dibagi tiga sama panjang oleh bidang $AFH$ (dekat $E$) dan bidang $BDG$ (dekat $C$). Jarak antara bidang sejajar $AFH$ dan $BDG$ juga sebesar $\frac{1}{3}a\sqrt{3}$.`
        }
      ],
      catatanPenting: String.raw`Untuk mencari jarak titik ke bidang, temukan terlebih dahulu **bidang pengiris** yang melalui titik tersebut dan memotong bidang sasaran secara tegak lurus (biasanya melalui garis tinggi/sumbu simetri bidang sasaran), sehingga masalah menyusut menjadi jarak titik ke garis!`
    },
    {
      id: 'k12-bab5-s4',
      judul: '4. Jarak pada Prisma dan Limas',
      materi: String.raw`Pada **prisma tegak**, seluruh rusuk tegak berdiri tegak lurus terhadap bidang alas dan bidang atas, sehingga tinggi prisma sama dengan panjang rusuk tegaknya.

Pada **limas beraturan** $T.ABCD$ (alas berupa segi-$n$ beraturan dan semua rusuk tegak sama panjang), proyeksi puncak $T$ pada bidang alas jatuh tepat di **titik pusat simetri (titik berat) alas $O$**. Tiga segitiga siku-siku fundamental pada limas segiempat beraturan dengan sisi alas $s$, rusuk tegak $r$, dan tinggi $t = TO$:
1. $\triangle TOA$ (siku-siku di $O$): menghubungkan tinggi limas $TO$, setengah diagonal alas $OA = \frac{1}{2}s\sqrt{2}$, dan rusuk tegak $TA = r$.
2. $\triangle TOM$ (siku-siku di $O$, dengan $M$ titik tengah $BC$): menghubungkan tinggi limas $TO$, setengah rusuk alas $OM = \frac{1}{2}s$, dan garis tinggi sisi tegak (apotema) $TM$.
3. $\triangle TMB$ (siku-siku di $M$): menghubungkan apotema $TM$, setengah sisi alas $MB = \frac{1}{2}s$, dan rusuk tegak $TB = r$.`,
      rumus: [
        {
          nama: 'Tinggi dan Apotema Limas Segiempat Beraturan',
          formula: String.raw`t = \sqrt{r^2 - \frac{1}{2}s^2}, \qquad t_{\text{sisi tegak}} = \sqrt{t^2 + \frac{1}{4}s^2} = \sqrt{r^2 - \frac{1}{4}s^2}`,
          keterangan: String.raw`$s$ adalah panjang rusuk persegi alas, $r$ panjang rusuk tegak, dan $t = TO$ tinggi limas.`
        }
      ],
      catatanPenting: String.raw`Pada limas segitiga beraturan (bidang empat beraturan / tetrahedron dengan semua rusuk $a$), proyeksi puncak $T$ jatuh di **titik berat** alas $G$, yang membagi garis tinggi alas $CD = \frac{1}{2}a\sqrt{3}$ dengan perbandingan $CG : GD = 2 : 1$! Jangan keliru menganggap $G$ di tengah-tengah $CD$.`
    },
    {
      id: 'k12-bab5-s5',
      judul: '5. Sudut dalam Bangun Ruang',
      materi: String.raw`Terdapat tiga jenis sudut utama dalam dimensi tiga:
1. **Sudut antara dua garis ($g$ dan $h$)**: Jika kedua garis bersilangan (tidak berpotongan dan tidak sejajar), **geser secara sejajar** salah satu atau kedua garis hingga berpotongan di satu titik, lalu hitung sudut lancip/siku-siku di titik potongnya ($\theta \in [0^\circ, 90^\circ]$).
2. **Sudut antara garis $g$ dan bidang $\alpha$**: Adalah sudut lancip antara garis $g$ dengan **garis proyeksinya $g'$** pada bidang $\alpha$. Jika $A$ titik potong $g$ dengan $\alpha$ dan $P'$ proyeksi titik $P \in g$ pada $\alpha$, maka $\theta = \angle PAP'$ dengan $\sin \theta = \frac{PP'}{AP}$.
3. **Sudut antara dua bidang ($\alpha$ dan $\beta$)**: Tentukan terlebih dahulu **garis potong (garis tumpuan)** $(\alpha, \beta)$. Pilih satu titik $Q$ pada garis potong tersebut, lalu tarik garis $u \subset \alpha$ dan $v \subset \beta$ yang **keduanya tegak lurus terhadap garis potong** di titik $Q$. Sudut antara kedua bidang adalah sudut antara garis $u$ dan $v$!`,
      rumus: [
        {
          nama: 'Sinus Sudut Garis terhadap Bidang',
          formula: String.raw`\sin \theta = \frac{d(P, \alpha)}{AP}`,
          keterangan: String.raw`$A$ adalah titik tembus garis pada bidang $\alpha$, $P$ titik lain pada garis, dan $d(P, \alpha)$ jarak tegak lurus titik $P$ ke bidang $\alpha$.`
        },
        {
          nama: 'Aturan Cosinus untuk Sudut pada Segitiga Ruang',
          formula: String.raw`\cos \theta = \frac{b^2 + c^2 - a^2}{2bc}`,
          keterangan: String.raw`$a$ adalah panjang sisi di hadapan sudut $\theta$, sedangkan $b$ dan $c$ adalah kedua sisi pengapit sudut $\theta$.`
        }
      ],
      catatanPenting: String.raw`Kesalahan paling sering saat mencari sudut antara dua bidang adalah menarik dua garis pada masing-masing bidang yang **tidak tegak lurus** pada garis potong kedua bidang. Pastikan kedua garis wakil benar-benar membentuk sudut $90^\circ$ terhadap garis potong!`
    }
  ],

  contohSoal: [
    {
      id: 'k12-bab5-cs1',
      tingkat: 'Mudah',
      judul: 'Jarak Titik ke Titik pada Kubus',
      soal: String.raw`Diketahui kubus $ABCD.EFGH$ dengan panjang rusuk $12\text{ cm}$. Jika titik $P$ merupakan titik tengah rusuk $CG$, tentukan jarak titik $A$ ke titik $P$!`,
      langkahPembahasan: [
        String.raw`Hubungkan titik $A$, $C$, dan $P$ sehingga terbentuk segitiga $\triangle ACP$. Karena rusuk $CG \perp \text{bidang } ABCD$, maka $CP \perp AC$ (segitiga $\triangle ACP$ siku-siku di $C$).`,
        String.raw`Hitung panjang diagonal bidang alas $AC$: $AC = a\sqrt{2} = 12\sqrt{2}\text{ cm}$.`,
        String.raw`Karena $P$ titik tengah $CG$, maka $CP = \frac{1}{2} \times 12 = 6\text{ cm}$.`,
        String.raw`Terapkan Teorema Pythagoras pada $\triangle ACP$: $$AP = \sqrt{AC^2 + CP^2} = \sqrt{(12\sqrt{2})^2 + 6^2} = \sqrt{288 + 36} = \sqrt{324} = 18\text{ cm}$$`
      ],
      jawabanAkhir: String.raw`$18\text{ cm}$`
    },
    {
      id: 'k12-bab5-cs2',
      tingkat: 'Sedang',
      judul: 'Jarak Titik ke Garis pada Limas Segiempat Beraturan',
      soal: String.raw`Limas segiempat beraturan $T.ABCD$ memiliki panjang rusuk alas $AB = 8\text{ cm}$ dan panjang rusuk tegak $TA = 8\sqrt{2}\text{ cm}$. Tentukan jarak titik $A$ ke garis $TC$!`,
      langkahPembahasan: [
        String.raw`Perhatikan bidang diagonal tegak $\triangle TAC$ yang memuat titik $A$ dan garis $TC$.`,
        String.raw`Hitung ketiga sisi $\triangle TAC$: panjang diagonal persegi alas adalah $AC = AB\sqrt{2} = 8\sqrt{2}\text{ cm}$, sedangkan rusuk tegak $TA = TC = 8\sqrt{2}\text{ cm}$.`,
        String.raw`Karena $TA = TC = AC = 8\sqrt{2}\text{ cm}$, maka $\triangle TAC$ adalah **segitiga sama sisi** dengan panjang sisi $s = 8\sqrt{2}\text{ cm}$.`,
        String.raw`Jarak titik $A$ ke garis $TC$ adalah panjang garis tinggi segitiga sama sisi $\triangle TAC$, yaitu: $$d = \frac{1}{2} s \sqrt{3} = \frac{1}{2} (8\sqrt{2})\sqrt{3} = 4\sqrt{6}\text{ cm}$$`
      ],
      jawabanAkhir: String.raw`$4\sqrt{6}\text{ cm}$`
    },
    {
      id: 'k12-bab5-cs3',
      tingkat: 'Sulit',
      judul: 'Sudut Antara Dua Bidang pada Kubus',
      soal: String.raw`Kubus $ABCD.EFGH$ memiliki panjang rusuk $6\text{ cm}$. Jika $\theta$ menyatakan sudut lancip antara bidang $BDG$ dan bidang alas $ABCD$, tentukan nilai $\cos \theta$!`,
      langkahPembahasan: [
        String.raw`Tentukan garis potong antara bidang $BDG$ dan bidang $ABCD$, yaitu diagonal bidang $BD$.`,
        String.raw`Misalkan $O$ adalah titik potong diagonal $AC$ dan $BD$ (titik tengah $BD$). Pada bidang persegi $ABCD$, berlaku $CO \perp BD$ dengan $CO = \frac{1}{2}AC = \frac{1}{2}(6\sqrt{2}) = 3\sqrt{2}\text{ cm}$.`,
        String.raw`Pada bidang $\triangle BDG$, karena $GB = GD = 6\sqrt{2}\text{ cm}$ (segitiga sama kaki/sama sisi), garis berat $GO$ sekaligus tegak lurus terhadap alas $BD$ ($GO \perp BD$).`,
        String.raw`Dengan demikian, sudut antara bidang $BDG$ dan bidang $ABCD$ diwakili oleh $\theta = \angle COG$ pada segitiga siku-siku $\triangle OCG$ (siku-siku di $C$, dengan $CG = 6\text{ cm}$).`,
        String.raw`Hitung sisi miring $OG$: $OG = \sqrt{CO^2 + CG^2} = \sqrt{(3\sqrt{2})^2 + 6^2} = \sqrt{18 + 36} = \sqrt{54} = 3\sqrt{6}\text{ cm}$. Maka: $$\cos \theta = \frac{CO}{OG} = \frac{3\sqrt{2}}{3\sqrt{6}} = \frac{1}{\sqrt{3}} = \frac{1}{3}\sqrt{3}$$`
      ],
      jawabanAkhir: String.raw`$\frac{1}{3}\sqrt{3}$`
    }
  ],

  latihanSoal: [
    {
      id: 'k12-bab5-q1',
      tipe: 'Konseptual',
      tingkat: 'Mudah',
      pertanyaan: String.raw`Sebuah balok $ABCD.EFGH$ memiliki ukuran panjang $AB = 12\text{ cm}$, lebar $BC = 9\text{ cm}$, dan tinggi $AE = 8\text{ cm}$. Panjang diagonal ruang $AG$ adalah ...`,
      pilihan: [
        String.raw`$15\text{ cm}$`,
        String.raw`$16\text{ cm}$`,
        String.raw`$17\text{ cm}$`,
        String.raw`$19\text{ cm}$`,
        String.raw`$23\text{ cm}$`
      ],
      kunciIndex: 2,
      pembahasan: String.raw`Panjang diagonal ruang balok dirumuskan dengan $AG = \sqrt{p^2 + l^2 + t^2}$. Substitusikan nilai yang diketahui:
$$AG = \sqrt{12^2 + 9^2 + 8^2} = \sqrt{144 + 81 + 64} = \sqrt{289} = 17\text{ cm}$$`
    },
    {
      id: 'k12-bab5-q2',
      tipe: 'Prosedural',
      tingkat: 'Mudah',
      pertanyaan: String.raw`Pada kubus $ABCD.EFGH$ dengan panjang rusuk $10\text{ cm}$, jarak titik $F$ ke garis $AC$ adalah ...`,
      pilihan: [
        String.raw`$5\sqrt{2}\text{ cm}$`,
        String.raw`$5\sqrt{3}\text{ cm}$`,
        String.raw`$5\sqrt{5}\text{ cm}$`,
        String.raw`$5\sqrt{6}\text{ cm}$`,
        String.raw`$10\sqrt{2}\text{ cm}$`
      ],
      kunciIndex: 3,
      pembahasan: String.raw`Hubungkan titik $A, F,$ dan $C$. Ketiga sisinya merupakan diagonal bidang kubus berusuk $10\text{ cm}$, yaitu $AF = FC = AC = 10\sqrt{2}\text{ cm}$, sehingga $\triangle AFC$ sama sisi. Jarak $F$ ke $AC$ adalah tinggi $\triangle AFC$:
$$d = \sqrt{(10\sqrt{2})^2 - (5\sqrt{2})^2} = \sqrt{200 - 50} = \sqrt{150} = 5\sqrt{6}\text{ cm}$$`
    },
    {
      id: 'k12-bab5-q3',
      tipe: 'Konseptual',
      tingkat: 'Mudah',
      pertanyaan: String.raw`Pada kubus $ABCD.EFGH$, besar sudut antara garis bersilangan $AH$ dan $BD$ adalah ...`,
      pilihan: [
        String.raw`$30^\circ$`,
        String.raw`$45^\circ$`,
        String.raw`$60^\circ$`,
        String.raw`$75^\circ$`,
        String.raw`$90^\circ$`
      ],
      kunciIndex: 2,
      pembahasan: String.raw`Geser garis $AH$ secara sejajar ke bidang seberangnya menjadi garis $BG$ ($AH \parallel BG$). Sekarang garis $BG$ dan $BD$ berpotongan di titik $B$. Perhatikan $\triangle BDG$: ketiga sisinya merupakan diagonal bidang kubus ($BD = BG = DG = a\sqrt{2}$), sehingga $\triangle BDG$ adalah segitiga sama sisi dan $\angle DBG = 60^\circ$. Jadi sudut antara $AH$ dan $BD$ adalah $60^\circ$.`
    },
    {
      id: 'k12-bab5-q4',
      tipe: 'Prosedural',
      tingkat: 'Sedang',
      pertanyaan: String.raw`Diketahui kubus $ABCD.EFGH$ dengan panjang rusuk $9\text{ cm}$. Jarak titik $E$ ke bidang $AFH$ adalah ...`,
      pilihan: [
        String.raw`$3\sqrt{2}\text{ cm}$`,
        String.raw`$3\sqrt{3}\text{ cm}$`,
        String.raw`$4\sqrt{3}\text{ cm}$`,
        String.raw`$6\sqrt{2}\text{ cm}$`,
        String.raw`$6\sqrt{3}\text{ cm}$`
      ],
      kunciIndex: 1,
      pembahasan: String.raw`Diagonal ruang $EC = 9\sqrt{3}\text{ cm}$ menembus bidang $AFH$ secara tegak lurus. Karena titik $E$ berada dekat dengan bidang $AFH$, jarak titik $E$ ke bidang $AFH$ adalah sepertiga dari panjang diagonal ruang:
$$d(E, AFH) = \frac{1}{3} EC = \frac{1}{3}(9\sqrt{3}) = 3\sqrt{3}\text{ cm}$$`
    },
    {
      id: 'k12-bab5-q5',
      tipe: 'Kontekstual',
      tingkat: 'Sedang',
      pertanyaan: String.raw`Sebuah aula berbentuk balok berukuran panjang $16\text{ m}$, lebar $12\text{ m}$, dan tinggi $5\text{ m}$. Sebuah proyektor dipasang tepat di titik pusat langit-langit, sedangkan sebuah sensor penerima diletakkan di salah satu pojok lantai aula. Jarak lurus antara proyektor dan sensor tersebut adalah ...`,
      pilihan: [
        String.raw`$5\sqrt{3}\text{ m}$`,
        String.raw`$10\text{ m}$`,
        String.raw`$5\sqrt{5}\text{ m}$`,
        String.raw`$13\text{ m}$`,
        String.raw`$5\sqrt{17}\text{ m}$`
      ],
      kunciIndex: 2,
      pembahasan: String.raw`Panjang diagonal lantai aula adalah $d_{\text{lantai}} = \sqrt{16^2 + 12^2} = \sqrt{256 + 144} = \sqrt{400} = 20\text{ m}$. Proyeksi proyektor jatuh tepat di tengah lantai, sehingga jarak mendatar dari titik proyeksi ke pojok lantai adalah $\frac{1}{2} \times 20 = 10\text{ m}$. Dengan tinggi aula $t = 5\text{ m}$, jarak lurus proyektor ke sensor adalah:
$$r = \sqrt{10^2 + 5^2} = \sqrt{100 + 25} = \sqrt{125} = 5\sqrt{5}\text{ m}$$`
    },
    {
      id: 'k12-bab5-q6',
      tipe: 'Prosedural',
      tingkat: 'Sedang',
      pertanyaan: String.raw`Limas segiempat beraturan $T.ABCD$ memiliki panjang rusuk alas $10\text{ cm}$ dan tinggi limas $TO = 12\text{ cm}$ (dengan $O$ pusat alas). Jarak titik $O$ ke bidang sisi tegak $TBC$ adalah ...`,
      pilihan: [
        String.raw`$\frac{30}{13}\text{ cm}$`,
        String.raw`$\frac{60}{13}\text{ cm}$`,
        String.raw`$5\text{ cm}$`,
        String.raw`$\frac{65}{12}\text{ cm}$`,
        String.raw`$6\text{ cm}$`
      ],
      kunciIndex: 1,
      pembahasan: String.raw`Misalkan $M$ adalah titik tengah $BC$. Maka $OM = \frac{1}{2}(10) = 5\text{ cm}$ dan $\triangle TOM$ siku-siku di $O$. Panjang garis tinggi bidang tegak (apotema) $TM = \sqrt{TO^2 + OM^2} = \sqrt{12^2 + 5^2} = 13\text{ cm}$. Jarak titik $O$ ke bidang $TBC$ sama dengan jarak $O$ ke garis $TM$ pada $\triangle TOM$:
$$d = \frac{TO \cdot OM}{TM} = \frac{12 \times 5}{13} = \frac{60}{13}\text{ cm}$$`
    },
    {
      id: 'k12-bab5-q7',
      tipe: 'Prosedural',
      tingkat: 'Sedang',
      pertanyaan: String.raw`Prisma segitiga tegak $ABC.DEF$ memiliki alas $\triangle ABC$ siku-siku di $B$ dengan $AB = 6\text{ cm}$, $BC = 8\text{ cm}$, dan tinggi prisma $AD = 10\text{ cm}$. Jika $\alpha$ adalah sudut antara garis $CE$ dan bidang alas $ABC$, maka nilai $\tan \alpha$ adalah ...`,
      pilihan: [
        String.raw`$\frac{3}{5}$`,
        String.raw`$\frac{3}{4}$`,
        String.raw`$\frac{4}{5}$`,
        String.raw`$\frac{5}{4}$`,
        String.raw`$\frac{5}{3}$`
      ],
      kunciIndex: 3,
      pembahasan: String.raw`Karena prisma tegak, rusuk $EB \perp \text{bidang } ABC$, sehingga proyeksi titik $E$ pada bidang alas $ABC$ adalah titik $B$, dan proyeksi garis $CE$ pada bidang $ABC$ adalah garis $CB$. Maka $\alpha = \angle ECB$ pada $\triangle EBC$ yang siku-siku di $B$. Dengan $EB = AD = 10\text{ cm}$ dan $BC = 8\text{ cm}$, diperoleh:
$$\tan \alpha = \frac{EB}{BC} = \frac{10}{8} = \frac{5}{4}$$`
    },
    {
      id: 'k12-bab5-q8',
      tipe: 'Penalaran',
      tingkat: 'Sulit',
      pertanyaan: String.raw`Pada kubus $ABCD.EFGH$ dengan panjang rusuk $8\text{ cm}$, titik $M$ adalah titik tengah rusuk $EH$. Jarak titik $M$ ke diagonal ruang $AG$ adalah ...`,
      pilihan: [
        String.raw`$2\sqrt{6}\text{ cm}$`,
        String.raw`$4\sqrt{2}\text{ cm}$`,
        String.raw`$4\sqrt{3}\text{ cm}$`,
        String.raw`$4\sqrt{5}\text{ cm}$`,
        String.raw`$6\sqrt{2}\text{ cm}$`
      ],
      kunciIndex: 1,
      pembahasan: String.raw`Tinjau $\triangle MAG$:
1. $AG = 8\sqrt{3}\text{ cm}$ (diagonal ruang).
2. Pada bidang $ADHE$, $MA = \sqrt{AE^2 + EM^2} = \sqrt{8^2 + 4^2} = \sqrt{80} = 4\sqrt{5}\text{ cm}$.
3. Pada bidang $EFGH$, $MG = \sqrt{GH^2 + HM^2} = \sqrt{8^2 + 4^2} = \sqrt{80} = 4\sqrt{5}\text{ cm}$.
Karena $MA = MG$, maka $\triangle MAG$ sama kaki, sehingga proyeksi $M$ jatuh tepat di titik tengah $N$ pada $AG$, dengan $AN = \frac{1}{2}AG = 4\sqrt{3}\text{ cm}$. Jarak $M$ ke $AG$ adalah:
$$MN = \sqrt{MA^2 - AN^2} = \sqrt{80 - 48} = \sqrt{32} = 4\sqrt{2}\text{ cm}$$`
    },
    {
      id: 'k12-bab5-q9',
      tipe: 'Penalaran',
      tingkat: 'Sulit',
      pertanyaan: String.raw`Diketahui bidang empat beraturan (limas segitiga beraturan yang semua rusuknya sama panjang) $T.ABC$ dengan panjang rusuk $6\text{ cm}$. Jika $\theta$ adalah sudut antara bidang $TAB$ dan bidang alas $ABC$, maka nilai $\cos \theta$ adalah ...`,
      pilihan: [
        String.raw`$\frac{1}{3}$`,
        String.raw`$\frac{1}{2}$`,
        String.raw`$\frac{1}{3}\sqrt{3}$`,
        String.raw`$\frac{1}{2}\sqrt{2}$`,
        String.raw`$\frac{2}{3}$`
      ],
      kunciIndex: 0,
      pembahasan: String.raw`Garis potong bidang $TAB$ dan $ABC$ adalah $AB$. Misalkan $D$ titik tengah $AB$. Karena $\triangle TAB$ dan $\triangle CAB$ sama sisi berusuk $6\text{ cm}$, maka $TD \perp AB$ dan $CD \perp AB$ dengan $TD = CD = 3\sqrt{3}\text{ cm}$, sehingga $\theta = \angle TDC$. Pada $\triangle TDC$ diketahui $TD = 3\sqrt{3}$, $CD = 3\sqrt{3}$, dan $TC = 6$. Dengan Aturan Cosinus:
$$\cos \theta = \frac{TD^2 + CD^2 - TC^2}{2 \cdot TD \cdot CD} = \frac{27 + 27 - 36}{2 \cdot 27} = \frac{18}{54} = \frac{1}{3}$$`
    },
    {
      id: 'k12-bab5-q10',
      tipe: 'Kontekstual',
      tingkat: 'Sulit',
      pertanyaan: String.raw`Rangka atap sebuah gazebo berbentuk limas segiempat beraturan $T.ABCD$ dengan sisi persegi alas $AB = 6\text{ m}$ dan tinggi atap $TO = 4\text{ m}$. Seorang tukang ingin memasang batang penyangga lurus terpendek dari titik sudut $B$ tegak lurus ke rusuk miring $TD$. Panjang batang penyangga tersebut adalah ...`,
      pilihan: [
        String.raw`$\frac{12}{17}\sqrt{17}\text{ m}$`,
        String.raw`$\frac{18}{17}\sqrt{17}\text{ m}$`,
        String.raw`$\frac{24}{17}\sqrt{17}\text{ m}$`,
        String.raw`$\frac{12}{5}\sqrt{2}\text{ m}$`,
        String.raw`$3\sqrt{2}\text{ m}$`
      ],
      kunciIndex: 2,
      pembahasan: String.raw`Tinjau segitiga irisan diagonal $\triangle TBD$: panjang alas $BD = 6\sqrt{2}\text{ m}$ (sehingga $OD = 3\sqrt{2}\text{ m}$) dan tinggi $TO = 4\text{ m}$. Panjang rusuk miring $TD$ adalah:
$$TD = \sqrt{TO^2 + OD^2} = \sqrt{4^2 + (3\sqrt{2})^2} = \sqrt{16 + 18} = \sqrt{34}\text{ m}$$
Panjang penyangga terpendek $d$ dari $B$ ke $TD$ diperoleh dari kesamaan luas $\triangle TBD$:
$$\frac{1}{2} \cdot BD \cdot TO = \frac{1}{2} \cdot TD \cdot d \implies d = \frac{6\sqrt{2} \cdot 4}{\sqrt{34}} = \frac{24\sqrt{2}}{\sqrt{2}\sqrt{17}} = \frac{24}{\sqrt{17}} = \frac{24}{17}\sqrt{17}\text{ m}$$`
    }
  ],

  rangkuman: [
    {
      judul: 'Diagonal Kubus & Balok',
      poin: String.raw`Kubus berusuk $a$ memiliki $12$ diagonal bidang sepanjang $a\sqrt{2}$ dan $4$ diagonal ruang sepanjang $a\sqrt{3}$. Balok $p \times l \times t$ memiliki diagonal ruang $\sqrt{p^2 + l^2 + t^2}$.`,
      rumusKunci: String.raw`d_b = a\sqrt{2}, \quad d_r = a\sqrt{3}, \quad d_{r,\text{balok}} = \sqrt{p^2 + l^2 + t^2}`
    },
    {
      judul: 'Strategi Jarak Titik ke Garis / Bidang',
      poin: String.raw`Keluarkan segitiga bantu yang memuat titik dan garis/proyeksi bidang. Pada segitiga siku-siku dengan penyiku $a, b$ dan hipotenusa $c$, tinggi ke sisi miring memenuhi kesamaan luas segitiga.`,
      rumusKunci: String.raw`t = \frac{a \cdot b}{\sqrt{a^2 + b^2}}, \qquad d(E, AFH) = \frac{1}{3}a\sqrt{3}`
    },
    {
      judul: 'Sudut dalam Ruang',
      poin: String.raw`Sudut garis-bidang adalah sudut garis terhadap proyeksinya pada bidang. Sudut dua bidang diukur dari dua garis pada masing-masing bidang yang keduanya tegak lurus terhadap garis potong kedua bidang.`,
      rumusKunci: String.raw`\sin \theta_{\text{garis-bidang}} = \frac{d(P, \alpha)}{AP}, \qquad \cos \theta = \frac{b^2 + c^2 - a^2}{2bc}`
    }
  ]
};

const bab6 = {
  id: 'k12-bab6',
  grade: 12,
  gradeCategory: 'ADVANCED',
  chapterNumber: 6,
  title: 'Distribusi Peluang',
  subtitle: 'Variabel Acak, Distribusi Binomial, Nilai Harapan, dan Varians',
  icon: '🎰',
  color: '#f59e0b',
  difficulty: 'Lanjutan',
  estimatedMinutes: 55,
  isEnrichment: true,
  curriculumNote: 'Materi Pengayaan Statistika Inferensial / Matematika Tingkat Lanjut Kelas 12 untuk penguatan peluang TKA.',
  relatedLevelRange: [106, 110],

  pengantar: {
    ringkasan: String.raw`Jika pada teori peluang dasar kita menghitung peluang satu kejadian tunggal, maka **Distribusi Peluang** memetakan *seluruh kemungkinan hasil numerik* dari suatu eksperimen acak beserta peluangnya masing-masing. Konsep variabel acak inilah yang menjembatani teori peluang murni dengan statistika pengambilan keputusan modern.

Melalui distribusi peluang—khususnya distribusi binomial, nilai harapan (ekspektasi), dan varians—kita dapat memodelkan pengendalian mutu pabrik, menghitung premi asuransi yang adil, serta membandingkan imbal hasil dan risiko portofolio investasi pada soal-soal penalaran TKA.`,
    aplikasiNyata: [
      {
        judul: 'Pengendalian Mutu (Quality Control) Industri',
        deskripsi: String.raw`Insinyur industri menggunakan distribusi binomial untuk menentukan peluang ditemukannya sejumlah produk cacat dalam satu sampel inspeksi sehingga mesin dapat segera dikalibrasi jika melampaui ambang wajar.`
      },
      {
        judul: 'Aktuaria Asuransi & Analisis Risiko Investasi',
        deskripsi: String.raw`Aktuaris menetapkan premi polis asuransi berdasarkan nilai harapan klaim, sementara manajer investasi mengukur volatilitas risiko portofolio menggunakan varians dan simpangan baku distribusi imbal hasil.`
      }
    ]
  },

  tujuanPembelajaran: [
    String.raw`Membedakan konsep variabel acak diskrit dan variabel acak kontinu dari suatu ruang sampel percobaan.`,
    String.raw`Menyusun tabel/fungsi distribusi peluang diskrit serta menghitung peluang kumulatif $F(x) = P(X \le x)$.`,
    String.raw`Mengidentifikasi syarat percobaan Bernoulli dan menghitung peluang menggunakan rumus Distribusi Binomial.`,
    String.raw`Menghitung nilai harapan (rata-rata/ekspektasi), varians, dan simpangan baku dari suatu distribusi peluang maupun distribusi binomial.`,
    String.raw`Menginterpretasikan makna nilai harapan dan simpangan baku dalam pengambilan keputusan nyata (risiko, asuransi, dan uji mutu).`
  ],

  subbab: [
    {
      id: 'k12-bab6-s1',
      judul: '1. Variabel Acak Diskrit dan Kontinu',
      materi: String.raw`**Variabel acak** (*random variable*) adalah suatu fungsi yang memetakan setiap anggota ruang sampel $S$ ke bilangan real $\mathbb{R}$, dan biasanya dilambangkan dengan huruf kapital ($X, Y, Z$), sedangkan nilai spesifiknya dilambangkan dengan huruf kecil ($x, y, z$).

Berdasarkan himpunan nilainya, variabel acak terbagi menjadi dua:
1. **Variabel Acak Diskrit**: Nilainya diperoleh dari hasil **membilang/mencacah** (himpunan terhitung, umumnya bilangan bulat non-negatif), misalnya banyaknya sisi gambar pada pelemparan $4$ koin ($x \in \{0, 1, 2, 3, 4\}$) atau banyaknya pelanggan yang datang per jam.
2. **Variabel Acak Kontinu**: Nilainya diperoleh dari hasil **mengukur** dan dapat menempati sembarang bilangan real dalam suatu interval, misalnya tinggi badan siswa ($150 \le X \le 190\text{ cm}$), suhu ruangan, atau waktu tunggu server.`,
      rumus: [
        {
          nama: 'Pemetaan Variabel Acak',
          formula: String.raw`X : S \longrightarrow \mathbb{R}`,
          keterangan: String.raw`Setiap titik sampel $\omega \in S$ dipasangkan dengan tepat satu nilai numerik $X(\omega) = x \in \mathbb{R}$.`
        }
      ],
      catatanPenting: String.raw`Kata kunci pembeda cepat: jika pertanyaannya *"berapa banyak..."* (dicacah satu per satu), maka itu **diskrit**; jika pertanyaannya *"berapa ukuran/lama/berat..."* (diukur dengan alat ukur kontinu), maka itu **kontinu**.`
    },
    {
      id: 'k12-bab6-s2',
      judul: '2. Distribusi Peluang Diskrit dan Peluang Kumulatif',
      materi: String.raw`**Distribusi peluang variabel acak diskrit** $X$ menyajikan semua nilai $x$ yang mungkin beserta peluangnya $f(x) = P(X = x)$ dalam bentuk tabel, grafik batang, atau rumus fungsi massa peluang (*probability mass function*). Agar sah menjadi distribusi peluang, setiap nilai peluang harus tak-negatif dan jumlah total peluang untuk seluruh nilai $x$ yang mungkin wajib sama dengan $1$.

Selain peluang tepat di satu titik $P(X = x)$, kita sering membutuhkan **fungsi distribusi kumulatif** $F(x)$, yaitu peluang variabel acak $X$ bernilai kurang dari atau sama dengan $x$.`,
      rumus: [
        {
          nama: 'Syarat Sah Distribusi Peluang Diskrit',
          formula: String.raw`0 \le P(X = x_i) \le 1 \quad \text{dan} \quad \sum_{i=1}^{n} P(X = x_i) = 1`,
          keterangan: String.raw`Digunakan untuk mencari konstanta yang belum diketahui pada tabel atau rumus fungsi peluang.`
        },
        {
          nama: 'Fungsi Distribusi Kumulatif',
          formula: String.raw`F(k) = P(X \le k) = \sum_{x \le k} f(x)`,
          keterangan: String.raw`Berlaku pula sifat komplemen: $P(X \ge k) = 1 - P(X \le k - 1)$ untuk variabel acak bernilai bilangan bulat.`
        }
      ],
      catatanPenting: String.raw`Perhatikan tanda ketaksamaan pada variabel diskrit bilangan bulat! $P(X < 3)$ **tidak sama** dengan $P(X \le 3)$, melainkan $P(X < 3) = P(X \le 2) = f(0) + f(1) + f(2)$.`
    },
    {
      id: 'k12-bab6-s3',
      judul: '3. Distribusi Binomial',
      materi: String.raw`Suatu eksperimen acak disebut **percobaan Binomial** ($X \sim B(n, p)$) apabila memenuhi $4$ syarat percobaan Bernoulli berulang:
1. Percobaan diulang sebanyak $n$ kali secara tetap.
2. Setiap ulangan hanya memiliki **dua hasil** yang saling lepas: **Sukses ($S$)** dan **Gagal ($G$)**.
3. Peluang sukses $p = P(S)$ selalu **tetap (konstan)** di setiap ulangan, sedangkan peluang gagal adalah $q = 1 - p$.
4. Antar ulangan bersifat **saling bebas (independen)**—hasil ulangan sebelumnya tidak memengaruhi ulangan berikutnya (misalnya pengambilan sampel *dengan pengembalian*).`,
      rumus: [
        {
          nama: 'Rumus Peluang Binomial',
          formula: String.raw`P(X = k) = \binom{n}{k} p^k q^{n-k} = \frac{n!}{k!(n - k)!} p^k (1 - p)^{n-k}`,
          keterangan: String.raw`$n$ banyaknya percobaan, $k$ banyaknya sukses yang diharapkan ($k = 0, 1, 2, \dots, n$), $p$ peluang sukses per percobaan, dan $q = 1 - p$ peluang gagal.`
        }
      ],
      catatanPenting: String.raw`Jika soal menanyakan *"peluang paling sedikit $1$ sukses"* ($P(X \ge 1)$), jangan menjumlahkan dari $k = 1$ sampai $n$! Gunakan komplemen yang jauh lebih cepat: $P(X \ge 1) = 1 - P(X = 0) = 1 - q^n$.`
    },
    {
      id: 'k12-bab6-s4',
      judul: '4. Nilai Harapan (Ekspektasi) dan Varians Distribusi Peluang',
      materi: String.raw`**Nilai harapan** (*expected value*), dilambangkan $E(X)$ atau $\mu$, adalah rata-rata tertimbang jangka panjang dari nilai-nilai variabel acak $X$ dengan peluangnya sebagai bobot. Nilai harapan tidak harus berupa bilangan bulat yang mungkin muncul dalam satu percobaan tunggal, melainkan rata-rata per percobaan jika eksperimen diulang sangat banyak kali.

**Varians** ($\text{Var}(X)$ atau $\sigma^2$) dan **simpangan baku** ($\sigma = \sqrt{\text{Var}(X)}$) mengukur seberapa jauh penyebaran nilai-nilai $X$ di sekitar nilai harapannya $\mu$. Khusus untuk **Distribusi Binomial** $X \sim B(n, p)$, rumus nilai harapan dan varians menjadi sangat ringkas!`,
      rumus: [
        {
          nama: 'Nilai Harapan dan Varians Variabel Acak Diskrit Umum',
          formula: String.raw`\mu = E(X) = \sum x_i \cdot P(X = x_i), \qquad \sigma^2 = \text{Var}(X) = E(X^2) - [E(X)]^2`,
          keterangan: String.raw`Dengan $E(X^2) = \sum x_i^2 \cdot P(X = x_i)$ dan simpangan baku $\sigma = \sqrt{\text{Var}(X)}$.`
        },
        {
          nama: 'Sifat Linearitas Ekspektasi dan Varians',
          formula: String.raw`E(aX + b) = a\,E(X) + b, \qquad \text{Var}(aX + b) = a^2\,\text{Var}(X)`,
          keterangan: String.raw`Penambahan konstanta $b$ menggeser rata-rata tetapi **tidak mengubah sebaran (varians)**, sedangkan pengali $a$ dikuadratkan pada varians.`
        },
        {
          nama: 'Nilai Harapan dan Varians Distribusi Binomial',
          formula: String.raw`\mu = n \cdot p, \qquad \sigma^2 = n \cdot p \cdot q, \qquad \sigma = \sqrt{n \cdot p \cdot q}`,
          keterangan: String.raw`Berlaku khusus jika $X \sim B(n, p)$ dengan $q = 1 - p$.`
        }
      ],
      catatanPenting: String.raw`Jangan tertukar antara $[E(X)]^2$ (kuadratkan hasil rata-rata) dengan $E(X^2)$ (kuadratkan dulu tiap nilai $x_i$, kalikan peluangnya, lalu jumlahkan). Varians selalu bernilai $\ge 0$!`
    },
    {
      id: 'k12-bab6-s5',
      judul: '5. Interpretasi Distribusi Peluang dalam Pengambilan Keputusan',
      materi: String.raw`Angka-angka statistik dari distribusi peluang menjadi bermakna ketika diterjemahkan ke konteks keputusan:
- **Permainan / Kontrak Adil (*Fair Game*)**: Suatu skema taruhan atau undian dikatakan adil secara matematis jika nilai harapan keuntungan bersihnya $E(\text{Untung}) = 0$. Pada bisnis asuransi, premi wajib ditetapkan lebih besar daripada nilai harapan klaim ($E(\text{Untung Perusahaan}) > 0$) agar perusahaan mampu menanggung risiko dan biaya operasional.
- **Perbandingan Risiko & Konsistensi**: Jika dua pilihan investasi atau strategi bisnis memiliki nilai harapan imbal hasil $E(X)$ yang sama, pengambil keputusan yang rasional dan menghindari risiko (*risk-averse*) akan memilih opsi dengan **varians atau simpangan baku $\sigma$ yang lebih kecil**, karena hasilnya lebih stabil dan terprediksi.`,
      rumus: [
        {
          nama: 'Ekspektasi Keuntungan Bersih',
          formula: String.raw`E(\text{Bersih}) = \sum (\text{Hasil}_i - \text{Biaya}) \cdot p_i = E(\text{Hasil}) - \text{Biaya}`,
          keterangan: String.raw`Jika $E(\text{Bersih}) > 0$, keputusan menguntungkan dalam jangka panjang; jika $E(\text{Bersih}) < 0$, keputusan merugikan dalam jangka panjang.`
        }
      ],
      catatanPenting: String.raw`Dalam pengendalian mutu industri, hasil pengamatan yang melenceng jauh melebihi $\mu \pm 2\sigma$ atau $\mu \pm 3\sigma$ mengindikasikan adanya anomali proses (bukan lagi kebetulan acak biasa) sehingga mesin produksi harus segera diperiksa.`
    }
  ],

  contohSoal: [
    {
      id: 'k12-bab6-cs1',
      tingkat: 'Mudah',
      judul: 'Menentukan Konstanta dan Peluang pada Distribusi Diskrit',
      soal: String.raw`Variabel acak diskrit $X$ memiliki distribusi peluang sebagai berikut: $P(X = 1) = 0{,}2$, $P(X = 2) = k$, $P(X = 3) = 2k$, dan $P(X = 4) = 0{,}2$ (serta $0$ untuk nilai lainnya). Tentukan nilai konstanta $k$ dan peluang $P(X \ge 3)$!`,
      langkahPembahasan: [
        String.raw`Gunakan syarat jumlah seluruh peluang variabel acak diskrit sama dengan $1$: $$\sum_{x=1}^{4} P(X = x) = 1$$`,
        String.raw`Substitusikan nilai peluang yang diketahui: $0{,}2 + k + 2k + 0{,}2 = 1 \implies 3k + 0{,}4 = 1 \implies 3k = 0{,}6 \implies k = 0{,}2$.`,
        String.raw`Dengan $k = 0{,}2$, diperoleh $P(X = 3) = 2(0{,}2) = 0{,}4$ dan $P(X = 4) = 0{,}2$.`,
        String.raw`Hitung peluang $P(X \ge 3) = P(X = 3) + P(X = 4) = 0{,}4 + 0{,}2 = 0{,}6$.`
      ],
      jawabanAkhir: String.raw`$k = 0{,}2$ dan $P(X \ge 3) = 0{,}6$`
    },
    {
      id: 'k12-bab6-cs2',
      tingkat: 'Sedang',
      judul: 'Peluang Distribusi Binomial pada Olahraga Panahan',
      soal: String.raw`Seorang atlet panahan memiliki peluang mengenai pusat sasaran sebesar $\frac{3}{4}$ pada setiap anak panah yang dilepaskan secara saling bebas. Jika ia melepaskan $4$ anak panah, berapakah peluang ia mengenai pusat sasaran tepat $3$ kali?`,
      langkahPembahasan: [
        String.raw`Identifikasi parameter percobaan Binomial: banyaknya percobaan $n = 4$, banyaknya sukses yang ditanyakan $k = 3$, peluang sukses $p = \frac{3}{4}$, dan peluang gagal $q = 1 - \frac{3}{4} = \frac{1}{4}$.`,
        String.raw`Tuliskan rumus peluang binomial: $$P(X = 3) = \binom{4}{3} p^3 q^{4-3}$$`,
        String.raw`Hitung koefisien kombinasi $\binom{4}{3} = \frac{4!}{3!\,1!} = 4$.`,
        String.raw`Substitusikan dan sederhanakan: $$P(X = 3) = 4 \cdot \left(\frac{3}{4}\right)^3 \cdot \left(\frac{1}{4}\right)^1 = 4 \cdot \frac{27}{64} \cdot \frac{1}{4} = \frac{27}{64}$$`
      ],
      jawabanAkhir: String.raw`$\frac{27}{64}$`
    },
    {
      id: 'k12-bab6-cs3',
      tingkat: 'Sulit',
      judul: 'Nilai Harapan, Simpangan Baku, dan Interpretasi Uji Mutu',
      soal: String.raw`Sebuah lini perakitan otomatis memproduksi cip mikro dengan peluang sebuah cip mengalami cacat produksi sebesar $5\%$ secara independen. Dari sampel inspeksi acak sebanyak $200$ cip, tentukan nilai harapan dan varians banyaknya cip cacat, serta jelaskan maknanya jika ditemukan $22$ cip cacat dalam satu sampel!`,
      langkahPembahasan: [
        String.raw`Misalkan $X$ menyatakan banyaknya cip cacat dalam sampel $n = 200$ cip. Karena tiap cip independen dengan peluang cacat tetap $p = 0{,}05$ dan peluang baik $q = 1 - 0{,}05 = 0{,}95$, maka $X \sim B(200, 0{,}05)$.`,
        String.raw`Hitung nilai harapan (rata-rata cip cacat per sampel): $$\mu = E(X) = n \cdot p = 200 \times 0{,}05 = 10\text{ cip}$$`,
        String.raw`Hitung varians dan simpangan baku: $$\sigma^2 = n \cdot p \cdot q = 200 \times 0{,}05 \times 0{,}95 = 9{,}5 \implies \sigma = \sqrt{9{,}5} \approx 3{,}08\text{ cip}$$`,
        String.raw`Interpretasi: Rata-rata wajar cip cacat per $200$ unit adalah sekitar $10$ cip dengan rentang fluktuasi normal $\mu \pm 2\sigma \approx [3{,}84;\; 16{,}16]$. Temuan $22$ cip cacat berada hampir $4$ simpangan baku di atas rata-rata ($\frac{22 - 10}{3{,}08} \approx 3{,}9\sigma$), yang mengindikasikan gangguan serius pada mesin produksi sehingga lini harus segera dikalibrasi.`
      ],
      jawabanAkhir: String.raw`$E(X) = 10$, $\text{Var}(X) = 9{,}5$, dan temuan $22$ cacat menandakan anomali proses di luar batas kendali`
    }
  ],

  latihanSoal: [
    {
      id: 'k12-bab6-q1',
      tipe: 'Konseptual',
      tingkat: 'Mudah',
      pertanyaan: String.raw`Di antara variabel acak berikut, manakah yang merupakan contoh **variabel acak diskrit**?`,
      pilihan: [
        String.raw`Suhu udara maksimum harian di suatu bandara`,
        String.raw`Waktu tempuh pelari cepat $100\text{ meter}$ mencapai garis finis`,
        String.raw`Banyaknya panggilan darurat yang masuk ke pos pemadam dalam satu hari`,
        String.raw`Volume air bersih yang mengalir melalui pipa utama selama satu jam`,
        String.raw`Berat bersih minyak goreng dalam kemasan botol di pabrik`
      ],
      kunciIndex: 2,
      pembahasan: String.raw`Banyaknya panggilan darurat yang masuk merupakan hasil pencacahan/membilang ($0, 1, 2, 3, \dots$) sehingga merupakan variabel acak diskrit. Keempat pilihan lainnya (suhu, waktu, volume, berat) diperoleh dari pengukuran pada selang bilangan real sehingga merupakan variabel acak kontinu.`
    },
    {
      id: 'k12-bab6-q2',
      tipe: 'Prosedural',
      tingkat: 'Mudah',
      pertanyaan: String.raw`Suatu variabel acak diskrit $X$ memiliki fungsi massa peluang $f(x) = \frac{x + 1}{14}$ untuk $x \in \{1, 2, 3, 4\}$ dan $f(x) = 0$ untuk nilai $x$ lainnya. Nilai fungsi distribusi kumulatif $F(3) = P(X \le 3)$ adalah ...`,
      pilihan: [
        String.raw`$\frac{4}{14}$`,
        String.raw`$\frac{5}{14}$`,
        String.raw`$\frac{7}{14}$`,
        String.raw`$\frac{9}{14}$`,
        String.raw`$\frac{11}{14}$`
      ],
      kunciIndex: 3,
      pembahasan: String.raw`Nilai peluang kumulatif $F(3) = P(X \le 3) = f(1) + f(2) + f(3)$:
$$F(3) = \frac{1 + 1}{14} + \frac{2 + 1}{14} + \frac{3 + 1}{14} = \frac{2 + 3 + 4}{14} = \frac{9}{14}$$`
    },
    {
      id: 'k12-bab6-q3',
      tipe: 'Prosedural',
      tingkat: 'Mudah',
      pertanyaan: String.raw`Tiga keping uang logam setimbang dilempar undi bersama-sama satu kali. Jika variabel acak $X$ menyatakan banyaknya sisi angka yang muncul, maka nilai $P(X = 2)$ adalah ...`,
      pilihan: [
        String.raw`$\frac{1}{8}$`,
        String.raw`$\frac{1}{4}$`,
        String.raw`$\frac{3}{8}$`,
        String.raw`$\frac{1}{2}$`,
        String.raw`$\frac{5}{8}$`
      ],
      kunciIndex: 2,
      pembahasan: String.raw`$X$ berdistribusi binomial dengan $n = 3$ dan $p = q = \frac{1}{2}$:
$$P(X = 2) = \binom{3}{2} \left(\frac{1}{2}\right)^2 \left(\frac{1}{2}\right)^1 = 3 \cdot \frac{1}{8} = \frac{3}{8}$$`
    },
    {
      id: 'k12-bab6-q4',
      tipe: 'Prosedural',
      tingkat: 'Sedang',
      pertanyaan: String.raw`Diketahui distribusi peluang variabel acak $X$ memenuhi: $P(X = 0) = 0{,}1$, $P(X = 1) = 0{,}3$, $P(X = 2) = 0{,}4$, dan $P(X = 3) = 0{,}2$. Nilai harapan $E(X)$ dari variabel acak tersebut adalah ...`,
      pilihan: [
        String.raw`$1{,}4$`,
        String.raw`$1{,}5$`,
        String.raw`$1{,}7$`,
        String.raw`$1{,}9$`,
        String.raw`$2{,}1$`
      ],
      kunciIndex: 2,
      pembahasan: String.raw`Gunakan definisi nilai harapan $E(X) = \sum x \cdot P(X = x)$:
$$E(X) = 0(0{,}1) + 1(0{,}3) + 2(0{,}4) + 3(0{,}2) = 0 + 0{,}3 + 0{,}8 + 0{,}6 = 1{,}7$$`
    },
    {
      id: 'k12-bab6-q5',
      tipe: 'Prosedural',
      tingkat: 'Sedang',
      pertanyaan: String.raw`Variabel acak diskrit $X$ memiliki distribusi peluang $P(X = 0) = 0{,}1$, $P(X = 1) = 0{,}3$, $P(X = 2) = 0{,}4$, dan $P(X = 3) = 0{,}2$. Varians $\text{Var}(X)$ dari variabel acak tersebut adalah ...`,
      pilihan: [
        String.raw`$0{,}64$`,
        String.raw`$0{,}81$`,
        String.raw`$0{,}90$`,
        String.raw`$1{,}19$`,
        String.raw`$2{,}00$`
      ],
      kunciIndex: 1,
      pembahasan: String.raw`Dari perhitungan rata-rata diperoleh $E(X) = 0(0{,}1) + 1(0{,}3) + 2(0{,}4) + 3(0{,}2) = 1{,}7$. Selanjutnya hitung $E(X^2)$:
$$E(X^2) = 0^2(0{,}1) + 1^2(0{,}3) + 2^2(0{,}4) + 3^2(0{,}2) = 0 + 0{,}3 + 1{,}6 + 1{,}8 = 3{,}7$$
Maka variansnya adalah:
$$\text{Var}(X) = E(X^2) - [E(X)]^2 = 3{,}7 - (1{,}7)^2 = 3{,}7 - 2{,}89 = 0{,}81$$`
    },
    {
      id: 'k12-bab6-q6',
      tipe: 'Kontekstual',
      tingkat: 'Sedang',
      pertanyaan: String.raw`Berdasarkan uji klinis, peluang seorang pasien sembuh setelah mendapatkan terapi obat tertentu adalah $0{,}8$. Jika terapi diberikan kepada $5$ pasien yang kondisinya saling bebas, peluang **paling sedikit $4$ pasien** sembuh adalah ...`,
      pilihan: [
        String.raw`$0{,}32768$`,
        String.raw`$0{,}40960$`,
        String.raw`$0{,}67232$`,
        String.raw`$0{,}73728$`,
        String.raw`$0{,}94208$`
      ],
      kunciIndex: 3,
      pembahasan: String.raw`Misalkan $X \sim B(n = 5, p = 0{,}8)$ dengan $q = 0{,}2$. Peluang paling sedikit $4$ pasien sembuh adalah $P(X \ge 4) = P(X = 4) + P(X = 5)$:
$$P(X = 4) = \binom{5}{4}(0{,}8)^4(0{,}2)^1 = 5 \times 0{,}4096 \times 0{,}2 = 0{,}40960$$
$$P(X = 5) = \binom{5}{5}(0{,}8)^5(0{,}2)^0 = 1 \times 0{,}32768 \times 1 = 0{,}32768$$
Jumlahkan keduanya: $P(X \ge 4) = 0{,}40960 + 0{,}32768 = 0{,}73728$.`
    },
    {
      id: 'k12-bab6-q7',
      tipe: 'Prosedural',
      tingkat: 'Sedang',
      pertanyaan: String.raw`Suatu variabel acak binomial $X \sim B(n, p)$ memiliki nilai harapan $E(X) = 12$ dan varians $\text{Var}(X) = 3$. Nilai banyaknya percobaan $n$ dan peluang sukses $p$ berturut-turut adalah ...`,
      pilihan: [
        String.raw`$n = 15$ dan $p = 0{,}80$`,
        String.raw`$n = 16$ dan $p = 0{,}75$`,
        String.raw`$n = 20$ dan $p = 0{,}60$`,
        String.raw`$n = 24$ dan $p = 0{,}50$`,
        String.raw`$n = 48$ dan $p = 0{,}25$`
      ],
      kunciIndex: 1,
      pembahasan: String.raw`Pada distribusi binomial berlaku $E(X) = np = 12$ dan $\text{Var}(X) = npq = 3$. Bagi kedua persamaan:
$$q = \frac{npq}{np} = \frac{3}{12} = 0{,}25 \implies p = 1 - 0{,}25 = 0{,}75 = \frac{3}{4}$$
Substitusikan kembali untuk mencari $n$: $n = \frac{12}{3/4} = 16$.`
    },
    {
      id: 'k12-bab6-q8',
      tipe: 'Kontekstual',
      tingkat: 'Sulit',
      pertanyaan: String.raw`Sebuah perusahaan asuransi menawarkan polis proteksi layar ponsel dengan premi $\text{Rp}250.000\text{,00}$ per tahun. Berdasarkan data historis, peluang terjadi kerusakan total (santunan klaim $\text{Rp}4.000.000\text{,00}$) adalah $0{,}02$, peluang kerusakan ringan (santunan klaim $\text{Rp}1.000.000\text{,00}$) adalah $0{,}08$, dan selebihnya tidak terjadi klaim. Nilai harapan keuntungan kotor perusahaan per polis adalah ...`,
      pilihan: [
        String.raw`$\text{Rp}70.000\text{,00}$`,
        String.raw`$\text{Rp}80.000\text{,00}$`,
        String.raw`$\text{Rp}90.000\text{,00}$`,
        String.raw`$\text{Rp}110.000\text{,00}$`,
        String.raw`$\text{Rp}160.000\text{,00}$`
      ],
      kunciIndex: 2,
      pembahasan: String.raw`Hitung terlebih dahulu nilai harapan pembayaran klaim per polis:
$$E(\text{Klaim}) = (0{,}02 \times 4.000.000) + (0{,}08 \times 1.000.000) + (0{,}90 \times 0) = 80.000 + 80.000 = \text{Rp}160.000\text{,00}$$
Nilai harapan keuntungan perusahaan per polis adalah selisih premi terhadap ekspektasi klaim:
$$E(\text{Untung}) = 250.000 - 160.000 = \text{Rp}90.000\text{,00}$$`
    },
    {
      id: 'k12-bab6-q9',
      tipe: 'Penalaran',
      tingkat: 'Sulit',
      pertanyaan: String.raw`Seorang analis membandingkan distribusi peluang imbal hasil tahunan dua instrumen investasi: Instrumen $A$ memiliki nilai harapan $E(A) = 11\%$ dengan simpangan baku $\sigma_A = 2{,}5\%$, sedangkan Instrumen $B$ memiliki nilai harapan $E(B) = 11\%$ dengan simpangan baku $\sigma_B = 8{,}5\%$. Kesimpulan interpretasi statistik yang paling tepat bagi investor yang menghindari risiko (*risk-averse*) adalah ...`,
      pilihan: [
        String.raw`Instrumen $B$ pasti memberikan keuntungan lebih tinggi setiap tahun karena simpangan bakunya lebih besar.`,
        String.raw`Kedua instrumen memiliki tingkat risiko kerugian yang persis sama karena nilai harapannya sama.`,
        String.raw`Instrumen $A$ lebih direkomendasikan karena menawarkan rata-rata imbal hasil jangka panjang yang sama namun dengan fluktuasi risiko jauh lebih rendah.`,
        String.raw`Instrumen $A$ tidak mungkin mengalami hasil di bawah $11\%$ karena simpangan bakunya di bawah $3\%$.`,
        String.raw`Instrumen $B$ lebih stabil daripada Instrumen $A$ karena penyebaran datanya lebih lebar.`
      ],
      kunciIndex: 2,
      pembahasan: String.raw`Nilai harapan $E(X)$ mengukur rata-rata imbal hasil jangka panjang, sedangkan simpangan baku $\sigma$ mengukur sebaran fluktuasi (volatilitas/risiko). Karena $E(A) = E(B) = 11\%$ tetapi $\sigma_A < \sigma_B$, Instrumen $A$ memberikan ekspektasi hasil setara dengan kestabilan yang jauh lebih tinggi (risiko lebih rendah).`
    },
    {
      id: 'k12-bab6-q10',
      tipe: 'Penalaran',
      tingkat: 'Sulit',
      pertanyaan: String.raw`Pada sebuah kuis yang terdiri atas $6$ soal pilihan ganda (masing-masing memiliki $5$ pilihan A–E dengan tepat satu jawaban benar), seorang peserta menebak semua jawaban secara acak. Jika aturan skor menetapkan jawaban benar bernilai $+4$ dan jawaban salah bernilai $-1$, maka nilai harapan $E(S)$ dan varians $\text{Var}(S)$ dari total skor $S$ peserta tersebut adalah ...`,
      pilihan: [
        String.raw`$E(S) = 0$ dan $\text{Var}(S) = 4{,}8$`,
        String.raw`$E(S) = 0$ dan $\text{Var}(S) = 24$`,
        String.raw`$E(S) = 1{,}2$ dan $\text{Var}(S) = 0{,}96$`,
        String.raw`$E(S) = 1{,}2$ dan $\text{Var}(S) = 24$`,
        String.raw`$E(S) = 2{,}4$ dan $\text{Var}(S) = 18$`
      ],
      kunciIndex: 1,
      pembahasan: String.raw`Misalkan $X$ adalah banyaknya soal yang dijawab benar: $X \sim B(n = 6, p = 0{,}2)$ dan $q = 0{,}8$. Maka:
$$E(X) = 6 \times 0{,}2 = 1{,}2 \quad \text{dan} \quad \text{Var}(X) = 6 \times 0{,}2 \times 0{,}8 = 0{,}96$$
Hubungan total skor $S$ dengan $X$ (terdapat $X$ benar dan $6 - X$ salah) adalah:
$$S = 4X - 1(6 - X) = 5X - 6$$
Gunakan sifat linearitas ekspektasi dan varians:
$$E(S) = 5\,E(X) - 6 = 5(1{,}2) - 6 = 0$$
$$\text{Var}(S) = 5^2\,\text{Var}(X) = 25 \times 0{,}96 = 24$$`
    }
  ],

  rangkuman: [
    {
      judul: 'Syarat Distribusi Peluang Diskrit',
      poin: String.raw`Setiap nilai peluang berada pada rentang $[0, 1]$ dan jumlah total peluang untuk seluruh nilai variabel acak $X$ yang mungkin wajib sama dengan $1$.`,
      rumusKunci: String.raw`0 \le f(x) \le 1, \qquad \sum_{\text{semua } x} f(x) = 1, \qquad F(k) = P(X \le k)`
    },
    {
      judul: 'Distribusi Binomial',
      poin: String.raw`Memodelkan banyaknya sukses $k$ dari $n$ percobaan Bernoulli yang saling bebas dengan peluang sukses konstan $p$ dan gagal $q = 1 - p$.`,
      rumusKunci: String.raw`P(X = k) = \binom{n}{k} p^k q^{n-k}, \qquad \mu = np, \qquad \sigma^2 = npq`
    },
    {
      judul: 'Nilai Harapan & Varians Umum',
      poin: String.raw`Nilai harapan adalah rata-rata tertimbang jangka panjang, sedangkan varians dan simpangan baku mengukur besar fluktuasi risiko di sekitar nilai harapan.`,
      rumusKunci: String.raw`E(X) = \sum x_i f(x_i), \qquad \text{Var}(X) = E(X^2) - [E(X)]^2`
    }
  ]
};

const bab7 = {
  id: 'k12-bab7',
  grade: 12,
  gradeCategory: 'ADVANCED',
  chapterNumber: 7,
  title: 'Matematika Keuangan dan Matematika Kontekstual',
  subtitle: 'Bunga Tunggal & Majemuk, Pertumbuhan, Peluruhan, dan Pemodelan Kehidupan Sehari-hari',
  icon: '💰',
  color: '#10b981',
  difficulty: 'Menengah',
  estimatedMinutes: 50,
  isEnrichment: false,
  curriculumNote: 'Materi inti Matematika Umum SMA/SMK serta literasi finansial & numerasi kontekstual yang sangat dominan pada TKA.',
  relatedLevelRange: [111, 115],

  pengantar: {
    ringkasan: String.raw`Matematika Keuangan dan Matematika Kontekstual adalah tempat bertemunya barisan aritmetika, barisan geometri, fungsi eksponensial, dan aljabar dalam keputusan nyata sehari-hari. Memahami perbedaan antara bunga tunggal (pertumbuhan linear) dan bunga majemuk (pertumbuhan eksponensial) bukan hanya kunci meraih skor tinggi di TKA, melainkan kecakapan hidup esensial dalam mengelola tabungan, kredit, investasi, hingga perencanaan usaha.

Selain keuangan, bab ini juga mengupas tuntas aritmetika sosial (persentase, diskon bertingkat, pajak, bruto-neto-tara), perbandingan senilai dan berbalik nilai pada manajemen proyek, pertumbuhan-peluruhan ilmiah, serta cara menerjemahkan masalah cerita menjadi model matematika yang presisi.`,
    aplikasiNyata: [
      {
        judul: 'Perencanaan Investasi, Deposito, & Pinjaman Perbankan',
        deskripsi: String.raw`Menghitung akumulasi dana pendidikan dengan bunga majemuk, membandingkan efek penggabungan bunga bulanan vs tahunan, serta menentukan nilai tunai (present value) modal yang harus disiapkan hari ini.`
      },
      {
        judul: 'Manajemen Usaha, Proyek, & Ilmu Alam',
        deskripsi: String.raw`Menentukan titik impas (break-even point) penjualan UMKM, menghitung tambahan tenaga kerja ketika proyek terhenti, memprediksi penyusutan harga kendaraan, hingga peluruhan zat radioaktif di bidang medis.`
      }
    ]
  },

  tujuanPembelajaran: [
    String.raw`Menyelesaikan masalah persentase, diskon bertingkat, pajak, bruto-neto-tara, serta perbandingan senilai dan berbalik nilai dalam aritmetika sosial.`,
    String.raw`Menghitung besar bunga dan modal akhir pada sistem bunga tunggal.`,
    String.raw`Menghitung modal akhir dan nilai tunai (present value) pada sistem bunga majemuk dengan berbagai periode penggabungan bunga.`,
    String.raw`Memodelkan dan menghitung masalah pertumbuhan eksponensial (populasi/bakteri) serta peluruhan eksponensial (penyusutan aset dan waktu paruh).`,
    String.raw`Merumuskan model matematika (persamaan, pertidaksamaan, atau fungsi biaya-pendapatan) dari masalah kontekstual kehidupan sehari-hari.`
  ],

  subbab: [
    {
      id: 'k12-bab7-s1',
      judul: '1. Persentase, Perbandingan, dan Aritmetika Sosial',
      materi: String.raw`Dalam aritmetika sosial, persentase untung atau rugi selalu dihitung relatif terhadap **harga pembelian (modal)** kecuali dinyatakan lain. Pada perdagangan kemasan dikenal hubungan **Bruto** (berat kotor), **Neto** (berat bersih isi), dan **Tara** (berat wadah/kemasan): $\text{Neto} = \text{Bruto} - \text{Tara}$.

Pada masalah **perbandingan**, bedakan dengan cermat:
- **Perbandingan Senilai**: Jika besaran pertama naik, besaran kedua ikut naik secara proporsional ($\frac{y_1}{y_2} = \frac{x_1}{x_2}$), misalnya jarak tempuh terhadap konsumsi bahan bakar.
- **Perbandingan Berbalik Nilai**: Jika besaran pertama naik, besaran kedua justru turun sehingga hasil kalinya konstan ($x_1 \cdot y_1 = x_2 \cdot y_2$), misalnya jumlah pekerja terhadap waktu penyelesaian suatu proyek dengan volume beban kerja tetap.`,
      rumus: [
        {
          nama: 'Harga Akhir Diskon Bertingkat (d₁ lalu d₂)',
          formula: String.raw`H_{\text{akhir}} = H_0 (1 - d_1)(1 - d_2)`,
          keterangan: String.raw`Diskon bertingkat $d_1 + d_2$ **tidak sama** dengan diskon tunggal $(d_1 + d_2)$, karena diskon kedua dihitung dari harga yang sudah terpotong diskon pertama.`
        },
        {
          nama: 'Konservasi Beban Kerja Proyek (Orang-Hari)',
          formula: String.raw`P_0 \cdot T_{\text{total}} = P_0 \cdot T_{\text{kerja}} + P_{\text{baru}} \cdot T_{\text{sisa}}, \qquad \Delta P = \frac{T_{\text{henti}}}{T_{\text{sisa}}} \cdot P_0`,
          keterangan: String.raw`$P_0$ jumlah pekerja awal, $T_{\text{henti}}$ lama proyek terhenti, $T_{\text{sisa}}$ sisa hari efektif yang tersedia, dan $\Delta P$ tambahan pekerja agar selesai tepat waktu.`
        }
      ],
      catatanPenting: String.raw`Jika sebuah barang naik harganya sebesar $25\%$ lalu diturunkan kembali sebesar $25\%$, harganya **tidak kembali ke harga semula**, melainkan menjadi $1{,}25 \times 0{,}75 = 0{,}9375$ ($93{,}75\%$ dari harga awal, atau turun $6{,}25\%$). Selalu perhatikan basis pengali persentase!`
    },
    {
      id: 'k12-bab7-s2',
      judul: '2. Bunga Tunggal',
      materi: String.raw`**Bunga tunggal** adalah sistem perhitungan bunga yang besarnya selalu dihitung dari **modal awal ($M_0$)** saja untuk setiap periode, sehingga bunga yang diperoleh tiap periode bernilai tetap. Akibatnya, pertumbuhan saldo pada bunga tunggal mengikuti pola **barisan aritmetika** dengan beda $b = M_0 \cdot i$.

Satuan suku bunga $i$ dan banyaknya periode $n$ **wajib disamakan** terlebih dahulu! Misalnya jika suku bunga diketahui $12\%$ per tahun sedangkan lama pinjaman $8$ bulan, maka gunakan $i = 1\%$ per bulan dengan $n = 8$ bulan (atau $i = 12\%$ per tahun dengan $n = \frac{8}{12}$ tahun).`,
      rumus: [
        {
          nama: 'Bunga dan Modal Akhir Bunga Tunggal',
          formula: String.raw`B = M_0 \cdot i \cdot n, \qquad M_n = M_0(1 + n \cdot i)`,
          keterangan: String.raw`$M_0$ modal awal, $i$ suku bunga tunggal per periode (dalam desimal/persen), $n$ banyaknya periode, $B$ total bunga, dan $M_n$ modal akhir.`
        }
      ],
      catatanPenting: String.raw`Bunga tunggal umumnya dijumpai pada obligasi kupon tetap, koperasi simpan pinjam sederhana, atau deposito jangka pendek yang bunganya langsung dicairkan ke rekening terpisah (tidak diinvestasikan kembali ke pokok).`
    },
    {
      id: 'k12-bab7-s3',
      judul: '3. Bunga Majemuk dan Nilai Tunai (Present Value)',
      materi: String.raw`**Bunga majemuk** (*compound interest*, sering disebut "bunga berbunga") adalah sistem di mana bunga pada akhir setiap periode ditambahkan ke modal pokok, lalu menjadi dasar perhitungan bunga pada periode berikutnya. Pertumbuhan modalnya mengikuti **barisan geometri** dengan rasio $(1 + i)$.

Apabila suku bunga tahunan $i$ digabungkan (dibungakan) sebanyak $m$ kali dalam setahun (misal per semester $m=2$, per triwulan $m=4$, atau per bulan $m=12$) selama $t$ tahun, maka suku bunga per periode konversi adalah $\frac{i}{m}$ dan total periodenya adalah $n = m \cdot t$. Sebaliknya, jika kita mengetahui nilai uang di masa depan $M_n$ dan ingin mencari nilai setaranya saat ini, konsep tersebut dinamakan **Nilai Tunai** (*Present Value* / $NT$).`,
      rumus: [
        {
          nama: 'Modal Akhir Bunga Majemuk',
          formula: String.raw`M_n = M_0(1 + i)^n \quad \text{atau} \quad M_{m \cdot t} = M_0\left(1 + \frac{i}{m}\right)^{m \cdot t}`,
          keterangan: String.raw`$M_0$ modal awal, $i$ suku bunga per periode (atau suku bunga nominal tahunan dibagi $m$), dan $n = m \cdot t$ total periode pembungaan.`
        },
        {
          nama: 'Nilai Tunai (Present Value)',
          formula: String.raw`NT = \frac{M_n}{(1 + i)^n} = M_n(1 + i)^{-n}`,
          keterangan: String.raw`Modal awal yang harus disetorkan saat ini agar berkembang menjadi $M_n$ setelah $n$ periode bunga majemuk.`
        }
      ],
      catatanPenting: String.raw`Untuk $n = 1$ periode, hasil bunga majemuk dan bunga tunggal persis sama. Namun untuk $n > 1$, modal akhir bunga majemuk selalu **lebih besar** daripada bunga tunggal pada suku bunga positif yang sama!`
    },
    {
      id: 'k12-bab7-s4',
      judul: '4. Pertumbuhan dan Peluruhan Eksponensial',
      materi: String.raw`Konsep bunga majemuk dapat diperluas untuk memodelkan fenomena alam dan ekonomi yang berubah dengan laju persentase tetap setiap selang waktu tertentu:
1. **Pertumbuhan Eksponensial**: Jumlah penduduk, pembelahan sel bakteri, atau kenaikan nilai properti yang tumbuh sebesar laju $r$ per periode, atau berlipat $k$ kali setiap selang waktu $T$.
2. **Peluruhan Eksponensial**: Penyusutan (depresiasi) harga jual kendaraan/mesin sebesar laju $r$ per tahun, eliminasi dosis obat dalam darah, atau peluruhan massa zat radioaktif dengan **waktu paruh** ($T_{1/2}$), yaitu waktu yang diperlukan hingga kuantitas zat menyusut menjadi setengah dari semula.`,
      rumus: [
        {
          nama: 'Model Pertumbuhan dan Peluruhan Laju Persentase r',
          formula: String.raw`\text{Pertumbuhan: } P_n = P_0(1 + r)^n, \qquad \text{Peluruhan: } N_n = N_0(1 - r)^n`,
          keterangan: String.raw`$P_0$ atau $N_0$ adalah nilai awal saat $n = 0$, dan $r$ adalah laju perubahan per periode ($0 < r < 1$ untuk peluruhan).`
        },
        {
          nama: 'Pembelahan Bakteri dan Waktu Paruh Radioaktif',
          formula: String.raw`P(t) = P_0 \cdot k^{\frac{t}{T}}, \qquad N(t) = N_0 \cdot \left(\frac{1}{2}\right)^{\frac{t}{T_{1/2}}}`,
          keterangan: String.raw`$t$ adalah total waktu yang berlalu, $T$ periode pelipatan sebanyak $k$ kali, dan $T_{1/2}$ waktu paruh peluruhan.`
        }
      ],
      catatanPenting: String.raw`Baca pertanyaan soal peluruhan dengan sangat teliti: apakah yang ditanyakan adalah jumlah zat yang **masih tersisa** ($N_t$), ataukah jumlah zat yang **sudah meluruh/menyusut** ($N_0 - N_t$)!`
    },
    {
      id: 'k12-bab7-s5',
      judul: '5. Model Matematika dalam Kehidupan Sehari-hari',
      materi: String.raw`Membuat **model matematika** berarti menyederhanakan situasi dunia nyata ke dalam simbol variabel, fungsi, persamaan, atau pertidaksamaan agar dapat dianalisis secara logis. Tahapan pemodelan untuk soal penalaran TKA meliputi:
1. **Definisi Variabel & Satuan**: Nyatakan besaran yang dicari secara spesifik beserta satuannya (misal $x =$ banyaknya produk terjual per bulan).
2. **Perumusan Hubungan**: Misalnya pada analisis bisnis, Total Biaya $TC(x) = \text{Biaya Tetap } (FC) + \text{Biaya Variabel per unit } (v) \cdot x$, dan Total Pendapatan $TR(x) = \text{Harga Jual } (p) \cdot x$. **Titik Impas (*Break-Even Point*)** tercapai saat $TR(x) = TC(x)$.
3. **Penyelesaian & Uji Kelayakan Konteks**: Misalnya jika diperoleh jumlah bus minimum $x = 6{,}2$, maka dalam konteks nyata harus dibulatkan ke atas menjadi $7$ bus (bukan $6$ bus!) agar seluruh penumpang terangkut.`,
      rumus: [
        {
          nama: 'Model Titik Impas (Break-Even Point) & Laba Usaha',
          formula: String.raw`L(x) = (p - v)x - FC, \qquad x_{\text{BEP}} = \frac{FC}{p - v}`,
          keterangan: String.raw`$FC$ biaya tetap (*fixed cost*), $v$ biaya variabel per unit, $p$ harga jual per unit, dan $(p - v)$ adalah margin kontribusi per unit.`
        },
        {
          nama: 'Model Konsentrasi Campuran Dua Larutan',
          formula: String.raw`C_{\text{campuran}} = \frac{V_1 C_1 + V_2 C_2}{V_1 + V_2}`,
          keterangan: String.raw`$V_1, V_2$ adalah volume/massa masing-masing komponen, dan $C_1, C_2$ kadar atau konsentrasinya.`
        }
      ],
      catatanPenting: String.raw`Selalu cek masuk akal atau tidaknya hasil akhir terhadap batasan fisik soal (tidak boleh negatif, pembulatan ke atas untuk kapasitas angkut, atau pembulatan ke bawah untuk daya beli anggaran maksimal).`
    }
  ],

  contohSoal: [
    {
      id: 'k12-bab7-cs1',
      tingkat: 'Mudah',
      judul: 'Diskon Bertingkat dan Pajak Pertambahan Nilai (PPN)',
      soal: String.raw`Sebuah pusat perbelanjaan memberikan diskon bertingkat $20\% + 10\%$ untuk sebuah jaket yang berlabel harga awal $\text{Rp}500.000\text{,00}$. Apabila pada kasir pembeli dikenakan PPN sebesar $11\%$ dari harga setelah diskon, berapakah total uang yang harus dibayarkan?`,
      langkahPembahasan: [
        String.raw`Hitung harga setelah diskon pertama ($20\%$): $H_1 = 500.000 \times (1 - 0{,}20) = 500.000 \times 0{,}80 = \text{Rp}400.000\text{,00}$.`,
        String.raw`Hitung harga setelah diskon tambahan kedua ($10\%$ dari $H_1$): $H_2 = 400.000 \times (1 - 0{,}10) = 400.000 \times 0{,}90 = \text{Rp}360.000\text{,00}$.`,
        String.raw`Hitung besaran PPN $11\%$ dari harga bersih setelah diskon: $\text{PPN} = 11\% \times 360.000 = \text{Rp}39.600\text{,00}$.`,
        String.raw`Total yang harus dibayar di kasir adalah $360.000 + 39.600 = \text{Rp}399.600\text{,00}$.`
      ],
      jawabanAkhir: String.raw`$\text{Rp}399.600\text{,00}$`
    },
    {
      id: 'k12-bab7-cs2',
      tingkat: 'Sedang',
      judul: 'Bunga Majemuk dengan Penggabungan Semesteran',
      soal: String.raw`Rina menabung dana sebesar $\text{Rp}10.000.000\text{,00}$ pada sebuah bank yang memberikan bunga majemuk $12\%$ per tahun dengan perhitungan bunga setiap semester ($6$ bulan). Berapakah saldo tabungan Rina setelah $1{,}5$ tahun (tanpa penarikan dan biaya administrasi)?`,
      langkahPembahasan: [
        String.raw`Konversikan suku bunga tahunan ke suku bunga per semester ($m = 2$ kali setahun): $$i_{\text{semester}} = \frac{12\%}{2} = 6\% = 0{,}06$$`,
        String.raw`Tentukan banyaknya periode semester selama $1{,}5$ tahun: $n = 1{,}5 \times 2 = 3$ periode semester.`,
        String.raw`Gunakan rumus modal akhir bunga majemuk: $$M_3 = M_0(1 + 0{,}06)^3 = 10.000.000 \times (1{,}06)^3$$`,
        String.raw`Hitung $(1{,}06)^3 = 1{,}1236 \times 1{,}06 = 1{,}191016$, sehingga $M_3 = 10.000.000 \times 1{,}191016 = \text{Rp}11.910.160\text{,00}$.`
      ],
      jawabanAkhir: String.raw`$\text{Rp}11.910.160\text{,00}$`
    },
    {
      id: 'k12-bab7-cs3',
      tingkat: 'Sulit',
      judul: 'Pemodelan Beban Kerja Proyek yang Terhenti',
      soal: String.raw`Suatu proyek renovasi jembatan dijadwalkan selesai dalam $40$ hari oleh $21$ orang pekerja. Setelah proyek berjalan selama $12$ hari, pekerjaan terpaksa dihentikan selama $7$ hari akibat cuaca ekstrem. Agar proyek tetap rampung tepat waktu sesuai jadwal semula, berapa banyak pekerja tambahan yang harus direkrut?`,
      langkahPembahasan: [
        String.raw`Hitung total beban kerja proyek keseluruhan dalam satuan orang-hari: $W_{\text{total}} = 40 \times 21 = 840$ orang-hari.`,
        String.raw`Hitung beban kerja yang sudah diselesaikan selama $12$ hari pertama: $W_{\text{selesai}} = 12 \times 21 = 252$ orang-hari, sehingga sisa pekerjaan adalah $W_{\text{sisa}} = 840 - 252 = 588$ orang-hari.`,
        String.raw`Hitung sisa waktu efektif yang tersedia setelah terhenti $7$ hari: $T_{\text{sisa}} = 40 - 12 - 7 = 21$ hari.`,
        String.raw`Jumlah total pekerja yang diperlukan untuk menuntaskan $588$ orang-hari dalam $21$ hari adalah $P_{\text{baru}} = \frac{588}{21} = 28$ pekerja.`,
        String.raw`Jadi, banyaknya pekerja tambahan yang harus direkrut adalah $28 - 21 = 7$ orang pekerja.`
      ],
      jawabanAkhir: String.raw`$7$ orang pekerja tambahan`
    }
  ],

  latihanSoal: [
    {
      id: 'k12-bab7-q1',
      tipe: 'Prosedural',
      tingkat: 'Mudah',
      pertanyaan: String.raw`Pak Budi meminjam modal usaha di koperasi sebesar $\text{Rp}15.000.000\text{,00}$ dengan sistem bunga tunggal $1{,}5\%$ per bulan. Jika pinjaman tersebut dilunasi seluruhnya sekaligus setelah $8$ bulan, total uang yang harus dikembalikan Pak Budi adalah ...`,
      pilihan: [
        String.raw`$\text{Rp}15.900.000\text{,00}$`,
        String.raw`$\text{Rp}16.200.000\text{,00}$`,
        String.raw`$\text{Rp}16.500.000\text{,00}$`,
        String.raw`$\text{Rp}16.800.000\text{,00}$`,
        String.raw`$\text{Rp}17.250.000\text{,00}$`
      ],
      kunciIndex: 3,
      pembahasan: String.raw`Total persentase bunga tunggal selama $8$ bulan adalah $n \cdot i = 8 \times 1{,}5\% = 12\%$. Maka modal akhir pengembaliannya adalah:
$$M_8 = 15.000.000 \times (1 + 0{,}12) = 15.000.000 \times 1{,}12 = \text{Rp}16.800.000\text{,00}$$`
    },
    {
      id: 'k12-bab7-q2',
      tipe: 'Konseptual',
      tingkat: 'Mudah',
      pertanyaan: String.raw`Sebuah toko sepatu memasang promo diskon bertingkat sebesar $50\% + 20\%$. Persentase diskon tunggal yang nilainya setara dengan promo diskon bertingkat tersebut adalah ...`,
      pilihan: [
        String.raw`$55\%$`,
        String.raw`$60\%$`,
        String.raw`$65\%$`,
        String.raw`$70\%$`,
        String.raw`$75\%$`
      ],
      kunciIndex: 1,
      pembahasan: String.raw`Fraksi harga yang harus dibayar setelah diskon $50\%$ dilanjutkan diskon $20\%$ adalah $(1 - 0{,}50)(1 - 0{,}20) = 0{,}50 \times 0{,}80 = 0{,}40 = 40\%$ dari harga semula. Dengan demikian, potongan total yang diterima setara dengan diskon tunggal $100\% - 40\% = 60\%$.`
    },
    {
      id: 'k12-bab7-q3',
      tipe: 'Prosedural',
      tingkat: 'Mudah',
      pertanyaan: String.raw`Seorang pedagang membeli $5$ karung beras dengan bruto masing-masing $50\text{ kg}$ dan tara $2\%$ dengan harga beli seluruhnya $\text{Rp}2.940.000\text{,00}$. Jika pedagang menginginkan keuntungan sebesar $20\%$, maka harga jual beras per kilogram neto adalah ...`,
      pilihan: [
        String.raw`$\text{Rp}13.800\text{,00}$`,
        String.raw`$\text{Rp}14.000\text{,00}$`,
        String.raw`$\text{Rp}14.400\text{,00}$`,
        String.raw`$\text{Rp}14.700\text{,00}$`,
        String.raw`$\text{Rp}15.000\text{,00}$`
      ],
      kunciIndex: 2,
      pembahasan: String.raw`Berat bersih (neto) per karung $= 50 \times (1 - 0{,}02) = 49\text{ kg}$, sehingga total neto $5$ karung adalah $5 \times 49 = 245\text{ kg}$. Harga beli per kg neto adalah $\frac{2.940.000}{245} = \text{Rp}12.000\text{,00}$. Agar memperoleh untung $20\%$, harga jual per kg adalah:
$$H_{\text{jual}} = 12.000 \times 1{,}20 = \text{Rp}14.400\text{,00}$$`
    },
    {
      id: 'k12-bab7-q4',
      tipe: 'Prosedural',
      tingkat: 'Sedang',
      pertanyaan: String.raw`Modal sebesar $\text{Rp}20.000.000\text{,00}$ diinvestasikan selama $3$ tahun. Selisih hasil bunga antara sistem **bunga majemuk** $10\%$ per tahun dengan sistem **bunga tunggal** $10\%$ per tahun pada akhir tahun ke-$3$ adalah ...`,
      pilihan: [
        String.raw`$\text{Rp}420.000\text{,00}$`,
        String.raw`$\text{Rp}600.000\text{,00}$`,
        String.raw`$\text{Rp}620.000\text{,00}$`,
        String.raw`$\text{Rp}662.000\text{,00}$`,
        String.raw`$\text{Rp}820.000\text{,00}$`
      ],
      kunciIndex: 2,
      pembahasan: String.raw`Modal akhir bunga majemuk: $M_3 = 20.000.000 \times (1{,}1)^3 = 20.000.000 \times 1{,}331 = \text{Rp}26.620.000\text{,00}$.
Modal akhir bunga tunggal: $M_3' = 20.000.000 \times (1 + 3 \times 0{,}1) = 20.000.000 \times 1{,}30 = \text{Rp}26.000.000\text{,00}$.
Selisih bunganya adalah $26.620.000 - 26.000.000 = \text{Rp}620.000\text{,00}$.`
    },
    {
      id: 'k12-bab7-q5',
      tipe: 'Kontekstual',
      tingkat: 'Sedang',
      pertanyaan: String.raw`Sebuah mesin cetak digital dibeli baru dengan harga $\text{Rp}125.000.000\text{,00}$. Setiap tahun nilai jual mesin tersebut menyusut sebesar $20\%$ dari nilai pada awal tahun berjalan. Nilai jual mesin tersebut setelah dipakai selama $3$ tahun adalah ...`,
      pilihan: [
        String.raw`$\text{Rp}50.000.000\text{,00}$`,
        String.raw`$\text{Rp}60.000.000\text{,00}$`,
        String.raw`$\text{Rp}64.000.000\text{,00}$`,
        String.raw`$\text{Rp}75.000.000\text{,00}$`,
        String.raw`$\text{Rp}80.000.000\text{,00}$`
      ],
      kunciIndex: 2,
      pembahasan: String.raw`Gunakan model peluruhan eksponensial dengan $N_0 = 125.000.000$, $r = 0{,}20$, dan $n = 3$:
$$N_3 = 125.000.000 \times (1 - 0{,}20)^3 = 125.000.000 \times \left(\frac{4}{5}\right)^3 = 125.000.000 \times \frac{64}{125} = \text{Rp}64.000.000\text{,00}$$`
    },
    {
      id: 'k12-bab7-q6',
      tipe: 'Prosedural',
      tingkat: 'Sedang',
      pertanyaan: String.raw`Suatu isotop radioaktif di laboratorium memiliki waktu paruh $15$ hari. Jika mula-mula tersimpan $320\text{ gram}$ isotop tersebut, maka massa isotop yang **telah meluruh** setelah $60$ hari adalah ...`,
      pilihan: [
        String.raw`$20\text{ gram}$`,
        String.raw`$40\text{ gram}$`,
        String.raw`$280\text{ gram}$`,
        String.raw`$300\text{ gram}$`,
        String.raw`$310\text{ gram}$`
      ],
      kunciIndex: 3,
      pembahasan: String.raw`Banyaknya periode waktu paruh adalah $\frac{60}{15} = 4$. Massa isotop yang masih tersisa setelah $60$ hari adalah:
$$N(60) = 320 \times \left(\frac{1}{2}\right)^4 = \frac{320}{16} = 20\text{ gram}$$
Karena yang ditanyakan adalah massa yang **telah meluruh**, maka besarnya adalah $320 - 20 = 300\text{ gram}$.`
    },
    {
      id: 'k12-bab7-q7',
      tipe: 'Kontekstual',
      tingkat: 'Sedang',
      pertanyaan: String.raw`Sebuah kedai minuman menanggung biaya tetap bulanan (sewa kios, listrik dasar, dan gaji pegawai) sebesar $\text{Rp}9.600.000\text{,00}$ serta biaya bahan baku sebesar $\text{Rp}13.000\text{,00}$ per gelas. Jika setiap gelas minuman dijual seharga $\text{Rp}29.000\text{,00}$, banyaknya gelas yang harus terjual dalam sebulan agar tepat mencapai titik impas (*break-even point*) adalah ...`,
      pilihan: [
        String.raw`$600\text{ gelas}$`,
        String.raw`$750\text{ gelas}$`,
        String.raw`$800\text{ gelas}$`,
        String.raw`$850\text{ gelas}$`,
        String.raw`$960\text{ gelas}$`
      ],
      kunciIndex: 0,
      pembahasan: String.raw`Misalkan $x$ banyaknya gelas terjual. Pada titik impas berlaku Total Pendapatan $=$ Total Biaya:
$$29.000x = 9.600.000 + 13.000x \implies 16.000x = 9.600.000 \implies x = \frac{9.600.000}{16.000} = 600\text{ gelas}$$`
    },
    {
      id: 'k12-bab7-q8',
      tipe: 'Prosedural',
      tingkat: 'Sedang',
      pertanyaan: String.raw`Dalam suatu medium biakan, populasi bakteri membelah menjadi dua kali lipat setiap $3$ jam. Jika pada pukul $07.00$ tercatat $1.500$ bakteri, maka jumlah bakteri pada pukul $19.00$ di hari yang sama adalah ...`,
      pilihan: [
        String.raw`$12.000\text{ bakteri}$`,
        String.raw`$16.000\text{ bakteri}$`,
        String.raw`$18.000\text{ bakteri}$`,
        String.raw`$24.000\text{ bakteri}$`,
        String.raw`$48.000\text{ bakteri}$`
      ],
      kunciIndex: 3,
      pembahasan: String.raw`Selang waktu dari pukul $07.00$ hingga $19.00$ adalah $12$ jam, sehingga terjadi $\frac{12}{3} = 4$ kali pembelahan. Jumlah bakteri pada pukul $19.00$ adalah:
$$P = 1.500 \times 2^4 = 1.500 \times 16 = 24.000\text{ bakteri}$$`
    },
    {
      id: 'k12-bab7-q9',
      tipe: 'Penalaran',
      tingkat: 'Sulit',
      pertanyaan: String.raw`Seorang ayah ingin menyiapkan dana kuliah anaknya yang dibutuhkan tepat $2$ tahun lagi sebesar $\text{Rp}36.300.000\text{,00}$. Jika bank memberikan bunga majemuk $10\%$ per tahun, maka besar modal awal (nilai tunai / *present value*) yang wajib disetorkan ayah hari ini adalah ...`,
      pilihan: [
        String.raw`$\text{Rp}28.500.000\text{,00}$`,
        String.raw`$\text{Rp}30.000.000\text{,00}$`,
        String.raw`$\text{Rp}30.250.000\text{,00}$`,
        String.raw`$\text{Rp}32.670.000\text{,00}$`,
        String.raw`$\text{Rp}33.000.000\text{,00}$`
      ],
      kunciIndex: 1,
      pembahasan: String.raw`Gunakan rumus Nilai Tunai ($NT$) untuk $M_2 = 36.300.000$, $i = 0{,}10$, dan $n = 2$:
$$NT = \frac{M_2}{(1 + 0{,}10)^2} = \frac{36.300.000}{1{,}21} = \text{Rp}30.000.000\text{,00}$$`
    },
    {
      id: 'k12-bab7-q10',
      tipe: 'Penalaran',
      tingkat: 'Sulit',
      pertanyaan: String.raw`Di sebuah klinik terdapat $40\text{ liter}$ larutan disinfektan dengan kadar alkohol $60\%$. Berapa liter alkohol murni ($100\%$) yang harus ditambahkan ke dalam wadah tersebut agar kadar alkohol campuran meningkat menjadi $75\%$?`,
      pilihan: [
        String.raw`$15\text{ liter}$`,
        String.raw`$16\text{ liter}$`,
        String.raw`$20\text{ liter}$`,
        String.raw`$22\text{ liter}$`,
        String.raw`$24\text{ liter}$`
      ],
      kunciIndex: 4,
      pembahasan: String.raw`Volume alkohol murni di awal adalah $60\% \times 40 = 24\text{ liter}$. Misalkan ditambahkan $x\text{ liter}$ alkohol murni ($100\%$), maka volume alkohol menjadi $(24 + x)\text{ liter}$ dan volume total larutan menjadi $(40 + x)\text{ liter}$. Susun model persamaannya:
$$\frac{24 + x}{40 + x} = 0{,}75 = \frac{3}{4} \implies 4(24 + x) = 3(40 + x) \implies 96 + 4x = 120 + 3x \implies x = 24\text{ liter}$$`
    }
  ],

  rangkuman: [
    {
      judul: 'Bunga Tunggal vs Bunga Majemuk',
      poin: String.raw`Bunga tunggal tumbuh secara linear (aritmetika) dari modal awal, sedangkan bunga majemuk tumbuh secara eksponensial (geometri) karena bunga diinvestasikan kembali ke pokok.`,
      rumusKunci: String.raw`M_{n,\text{tunggal}} = M_0(1 + ni), \qquad M_{n,\text{majemuk}} = M_0(1 + i)^n, \qquad NT = \frac{M_n}{(1 + i)^n}`
    },
    {
      judul: 'Pertumbuhan & Peluruhan Eksponensial',
      poin: String.raw`Pertumbuhan menggunakan faktor pengali $(1 + r)^n$ atau $k^{t/T}$, sedangkan penyusutan nilai dan waktu paruh radioaktif menggunakan $(1 - r)^n$ atau $(1/2)^{t/T_{1/2}}$.`,
      rumusKunci: String.raw`P_n = P_0(1 + r)^n, \qquad N_n = N_0(1 - r)^n, \qquad N(t) = N_0\left(\frac{1}{2}\right)^{\frac{t}{T_{1/2}}}`
    },
    {
      judul: 'Aritmetika Sosial & Pemodelan Bisnis',
      poin: String.raw`Diskon bertingkat dikalikan berurutan $(1-d_1)(1-d_2)$, beban kerja proyek dijaga konstan dalam orang-hari, dan titik impas usaha tercapai ketika pendapatan menyamai total biaya.`,
      rumusKunci: String.raw`H_{\text{akhir}} = H_0(1 - d_1)(1 - d_2), \qquad x_{\text{BEP}} = \frac{FC}{p - v}`
    }
  ]
};

export const kelas12Part3 = [bab5, bab6, bab7];
