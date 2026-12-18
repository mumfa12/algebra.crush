const bab8 = {
  id: 'k10-bab8',
  grade: 10,
  gradeCategory: 'FOUNDATION',
  chapterNumber: 8,
  title: 'Trigonometri Dasar',
  subtitle: 'Pengukuran sudut derajat-radian, perbandingan trigonometri segitiga siku-siku, sudut istimewa, identitas dasar, dan aplikasinya',
  icon: '📐',
  color: '#3b82f6',
  difficulty: 'Menengah',
  estimatedMinutes: 60,
  isEnrichment: false,
  curriculumNote: 'Materi inti Matematika Umum Fase E (Kelas 10 SMA/SMK) yang menjadi dasar geometri terapan, fisika vektor, serta soal penalaran spasial TKA.',
  relatedLevelRange: [31, 35],

  pengantar: {
    ringkasan: String.raw`Bagaimana cara seorang surveyor mengukur tinggi puncak gunung atau jarak sebuah kapal di tengah laut tanpa harus memanjat atau berenang ke sana? Jawabannya terletak pada **trigonometri**—cabang matematika yang berasal dari bahasa Yunani *trigonon* (tiga sudut/segitiga) dan *metron* (mengukur). Prinsip utamanya sederhana namun sangat kuat: pada setiap segitiga siku-siku yang memiliki sudut lancip yang sama, perbandingan panjang sisi-sisinya selalu bernilai tetap, berapa pun ukuran segitiganya.

Di bab ini kamu akan menguasai pengukuran sudut dalam **derajat dan radian**, enam perbandingan trigonometri pada segitiga siku-siku ($\sin, \cos, \tan, \csc, \sec, \cot$), nilai eksak **sudut-sudut istimewa**, **identitas trigonometri dasar**, hingga penerapannya pada sudut elevasi dan sudut depresi yang kerap hadir dalam soal-soal TKA.`,
    aplikasiNyata: [
      {
        judul: 'Survei Pemetaan, Arsitektur, dan Konstruksi Sipil',
        deskripsi: String.raw`Insinyur sipil menggunakan alat teodolit untuk mengukur sudut elevasi, kemiringan atap, kemiringan jalan tanjakan, serta ketinggian gedung pencakar langit secara presisi.`
      },
      {
        judul: 'Navigasi Penerbangan, Maritim, dan Satelit GPS',
        deskripsi: String.raw`Pilot dan sistem navigasi menentukan jalur arah kompas (bearing), ketinggian jelajah pesawat, serta jarak pendaratan menggunakan perbandingan sinus, cosinus, dan tangen.`
      },
      {
        judul: 'Grafika Komputer 3D dan Pengembangan Gim',
        deskripsi: String.raw`Setiap perputaran kamera, arah pantulan cahaya, dan pergerakan karakter di dalam gim video dihitung puluhan kali per detik menggunakan fungsi trigonometri dalam satuan radian.`
      }
    ]
  },

  tujuanPembelajaran: [
    String.raw`Memahami konsep sudut berarah serta mengonversi satuan ukuran sudut antara derajat ($^\circ$) dan radian ($\text{rad}$).`,
    String.raw`Menentukan nilai perbandingan trigonometri ($\sin, \cos, \tan, \csc, \sec, \cot$) pada segitiga siku-siku.`,
    String.raw`Menguasai nilai perbandingan trigonometri sudut-sudut istimewa ($0^\circ, 30^\circ, 45^\circ, 60^\circ, 90^\circ$) beserta tanda fungsi di empat kuadran.`,
    String.raw`Membuktikan dan menyederhanakan ekspresi aljabar trigonometri menggunakan identitas trigonometri dasar.`,
    String.raw`Menyelesaikan masalah kontekstual yang melibatkan sudut elevasi, sudut depresi, dan pengukuran jarak/tinggi objek.`
  ],

  subbab: [
    {
      id: 'k10-bab8-s1',
      judul: '1. Pengertian Trigonometri, Sudut, Derajat, dan Radian',
      materi: String.raw`**Trigonometri** mempelajari hubungan kuantitatif antara besar sudut dan panjang sisi-sisi segitiga. Dalam geometri koordinat, suatu **sudut** terbentuk dari perputaran sinar garis dari sisi awal (*initial side*) menuju sisi akhir (*terminal side*) terhadap titik pangkal:
- Perputaran **berlawanan arah jarum jam** menghasilkan sudut bernilai **positif** ($+$).
- Perputaran **searah jarum jam** menghasilkan sudut bernilai **negatif** ($-$).

Terdapat dua satuan utama dalam pengukuran sudut:
1. **Derajat ($^\circ$):** Satu putaran penuh lingkaran dibagi menjadi $360^\circ$, sehingga $1^\circ = \frac{1}{360}$ putaran penuh (dengan pembagian lebih teliti $1^\circ = 60'$ menit dan $1' = 60''$ detik).
2. **Radian ($\text{rad}$):** Besar sudut pusat lingkaran yang menghadap busur lingkaran sepanjang jari-jarinya ($s = r$). Karena keliling lingkaran adalah $2\pi r$, maka satu putaran penuh bernilai $2\pi\text{ rad}$, yang memberikan kesetaraan kunci **$\pi\text{ rad} = 180^\circ$**.`,
      rumus: [
        {
          nama: 'Konversi Derajat dan Radian',
          formula: String.raw`x^\circ = x \cdot \frac{\pi}{180}\text{ rad} \quad \text{dan} \quad y\text{ rad} = y \cdot \frac{180^\circ}{\pi}`,
          keterangan: String.raw`Patokan utama: $180^\circ = \pi\text{ rad}$, $90^\circ = \frac{\pi}{2}\text{ rad}$, $60^\circ = \frac{\pi}{3}\text{ rad}$, $45^\circ = \frac{\pi}{4}\text{ rad}$, dan $30^\circ = \frac{\pi}{6}\text{ rad}$.`
        }
      ],
      catatanPenting: String.raw`Satuan radian ($\text{rad}$) adalah satuan bilangan real murni tanpa dimensi yang wajib digunakan dalam kalkulus dan fisika gerak melingkar. Ingat bahwa $1\text{ rad} \approx 57{,}3^\circ$, bukan $180^\circ$ (yang bernilai $180^\circ$ adalah $\pi\text{ rad}$)!`
    },
    {
      id: 'k10-bab8-s2',
      judul: '2. Perbandingan Trigonometri Segitiga Siku-Siku (Sinus, Cosinus, Tangen)',
      materi: String.raw`Perhatikan sebuah segitiga siku-siku dengan salah satu sudut lancipnya adalah $\theta$. Terhadap sudut $\theta$, ketiga sisi segitiga diberi nama berdasarkan posisinya:
- **Sisi Depan ($\text{de}$):** Sisi yang terletak tepat di hadapan sudut $\theta$.
- **Sisi Samping ($\text{sa}$):** Sisi siku-siku yang mengapit sudut $\theta$ (bukan sisi miring).
- **Sisi Miring / Hipotenusa ($\text{mi}$):** Sisi terpanjang yang berada di hadapan sudut siku-siku $90^\circ$, memenuhi Teorema Pythagoras $\text{mi}^2 = \text{de}^2 + \text{sa}^2$.

Dari ketiga sisi ini didefinisikan tiga perbandingan utama—**sinus** ($\sin$), **cosinus** ($\cos$), dan **tangen** ($\tan$)—yang mudah diingat dengan jembatan keledai **SinDeMi – CosSaMi – TanDeSa**, serta tiga kebalikannya: **cosecan** ($\csc$), **secan** ($\sec$), dan **cotangen** ($\cot$).`,
      rumus: [
        {
          nama: 'Sinus, Cosinus, dan Tangen',
          formula: String.raw`\sin \theta = \frac{\text{de}}{\text{mi}}, \quad \cos \theta = \frac{\text{sa}}{\text{mi}}, \quad \tan \theta = \frac{\text{de}}{\text{sa}}`,
          keterangan: String.raw`Perbandingan panjang sisi depan ($\text{de}$), samping ($\text{sa}$), dan miring ($\text{mi}$) terhadap sudut lancip $\theta$.`
        },
        {
          nama: 'Perbandingan Kebalikan (Cosecan, Secan, Cotangen)',
          formula: String.raw`\csc \theta = \frac{1}{\sin \theta} = \frac{\text{mi}}{\text{de}}, \quad \sec \theta = \frac{1}{\cos \theta} = \frac{\text{mi}}{\text{sa}}, \quad \cot \theta = \frac{1}{\tan \theta} = \frac{\text{sa}}{\text{de}}`,
          keterangan: String.raw`Perhatikan pasangan huruf awalnya berlawanan: kebalikan $\sin$ adalah $\csc$ (huruf $s \leftrightarrow c$), kebalikan $\cos$ adalah $\sec$ ($c \leftrightarrow s$).`
        }
      ],
      catatanPenting: String.raw`Label "depan" dan "samping" bergantung pada sudut mana yang sedang ditinjau! Pada segitiga $ABC$ siku-siku di $B$, sisi di depan sudut $A$ merupakan sisi di samping sudut $C$, sehingga selalu berlaku sifat sudut berpenyiku: $\sin A = \cos(90^\circ - A) = \cos C$.`
    },
    {
      id: 'k10-bab8-s3',
      judul: '3. Sudut Istimewa dan Tanda Perbandingan di Empat Kuadran',
      materi: String.raw`Lima sudut di Kuadran I disebut **sudut istimewa** karena nilai perbandingan trigonometrinya dapat ditentukan secara eksak dari geometri segitiga sama sisi yang dibelah dua ($30^\circ\text{-}60^\circ\text{-}90^\circ$ dengan rasio sisi $1 : \sqrt{3} : 2$) serta segitiga siku-siku sama kaki ($45^\circ\text{-}45^\circ\text{-}90^\circ$ dengan rasio sisi $1 : 1 : \sqrt{2}$):

| Sudut $\theta$ | $0^\circ$ ($0$) | $30^\circ$ ($\frac{\pi}{6}$) | $45^\circ$ ($\frac{\pi}{4}$) | $60^\circ$ ($\frac{\pi}{3}$) | $90^\circ$ ($\frac{\pi}{2}$) |
| :---: | :---: | :---: | :---: | :---: | :---: |
| $\sin \theta$ | $0$ | $\frac{1}{2}$ | $\frac{1}{2}\sqrt{2}$ | $\frac{1}{2}\sqrt{3}$ | $1$ |
| $\cos \theta$ | $1$ | $\frac{1}{2}\sqrt{3}$ | $\frac{1}{2}\sqrt{2}$ | $\frac{1}{2}$ | $0$ |
| $\tan \theta$ | $0$ | $\frac{1}{3}\sqrt{3}$ | $1$ | $\sqrt{3}$ | Tak terdefinisi |

Untuk sudut yang lebih dari $90^\circ$, bidang Kartesius dibagi menjadi **empat kuadran** dengan titik $(x, y)$ berjarak $r = \sqrt{x^2 + y^2} > 0$, di mana $\sin \theta = \frac{y}{r}$, $\cos \theta = \frac{x}{r}$, dan $\tan \theta = \frac{y}{x}$:
- **Kuadran I ($0^\circ < \theta < 90^\circ$):** **Semua** positif.
- **Kuadran II ($90^\circ < \theta < 180^\circ$):** Hanya **$\sin$** (dan $\csc$) positif; gunakan relasi $(180^\circ - \alpha)$.
- **Kuadran III ($180^\circ < \theta < 270^\circ$):** Hanya **$\tan$** (dan $\cot$) positif; gunakan relasi $(180^\circ + \alpha)$.
- **Kuadran IV ($270^\circ < \theta < 360^\circ$):** Hanya **$\cos$** (dan $\sec$) positif; gunakan relasi $(360^\circ - \alpha)$.`,
      rumus: [
        {
          nama: 'Pola Cepat Sinus Sudut Istimewa',
          formula: String.raw`\sin 0^\circ = \frac{1}{2}\sqrt{0}, \; \sin 30^\circ = \frac{1}{2}\sqrt{1}, \; \sin 45^\circ = \frac{1}{2}\sqrt{2}, \; \sin 60^\circ = \frac{1}{2}\sqrt{3}, \; \sin 90^\circ = \frac{1}{2}\sqrt{4}`,
          keterangan: String.raw`Nilai $\cos \theta$ tinggal membalik urutannya dari $\frac{1}{2}\sqrt{4}$ turun ke $\frac{1}{2}\sqrt{0}$, lalu $\tan \theta = \frac{\sin \theta}{\cos \theta}$.`
        },
        {
          nama: 'Relasi Sudut Kuadran II terhadap Sudut Lancip',
          formula: String.raw`\sin(180^\circ - \alpha) = \sin \alpha, \quad \cos(180^\circ - \alpha) = -\cos \alpha, \quad \tan(180^\circ - \alpha) = -\tan \alpha`,
          keterangan: String.raw`Contoh: $\cos 120^\circ = \cos(180^\circ - 60^\circ) = -\cos 60^\circ = -\frac{1}{2}$.`
        }
      ],
      catatanPenting: String.raw`Hafalkan tanda positif di empat kuadran dengan kalimat **"Semua Sindikat Tangan Kosong"**: Kuadran I (**Semua**), Kuadran II (**Sin**), Kuadran III (**Tan**), Kuadran IV (**Cos**)!`
    },
    {
      id: 'k10-bab8-s4',
      judul: '4. Identitas Trigonometri Dasar',
      materi: String.raw`**Identitas trigonometri** adalah kesamaan yang memuat fungsi trigonometri dan bernilai benar untuk setiap besar sudut yang terdefinisi. Semua identitas dasar bersumber langsung dari definisi perbandingan sisi dan Teorema Pythagoras $\text{de}^2 + \text{sa}^2 = \text{mi}^2$:

Jika kedua ruas persamaan $\text{de}^2 + \text{sa}^2 = \text{mi}^2$ dibagi dengan $\text{mi}^2$, kita memperoleh identitas paling terkenal dalam matematika:
$$\left(\frac{\text{de}}{\text{mi}}\right)^2 + \left(\frac{\text{sa}}{\text{mi}}\right)^2 = 1 \iff \sin^2 \theta + \cos^2 \theta = 1$$
Selanjutnya, jika identitas tersebut dibagi dengan $\cos^2 \theta$ diperoleh $1 + \tan^2 \theta = \sec^2 \theta$, dan jika dibagi dengan $\sin^2 \theta$ diperoleh $1 + \cot^2 \theta = \csc^2 \theta$.`,
      rumus: [
        {
          nama: 'Identitas Hasil Bagi',
          formula: String.raw`\tan \theta = \frac{\sin \theta}{\cos \theta} \quad \text{dan} \quad \cot \theta = \frac{\cos \theta}{\sin \theta}`,
          keterangan: String.raw`Strategi paling ampuh menyederhanakan bentuk trigonometri adalah mengubah semua bentuk ke dalam $\sin \theta$ dan $\cos \theta$.`
        },
        {
          nama: 'Tiga Identitas Pythagoras',
          formula: String.raw`\sin^2 \theta + \cos^2 \theta = 1, \quad 1 + \tan^2 \theta = \sec^2 \theta, \quad 1 + \cot^2 \theta = \csc^2 \theta`,
          keterangan: String.raw`Dapat ditulis ulang sebagai $1 - \cos^2 \theta = \sin^2 \theta$, $\sec^2 \theta - \tan^2 \theta = 1$, dan seterusnya.`
        }
      ],
      catatanPenting: String.raw`Notasi $\sin^2 \theta$ artinya $(\sin \theta)^2$, BUKAN $\sin(\theta^2)$. Manfaatkan pula pemfaktoran selisih kuadrat seperti $\sec^2 \theta - \tan^2 \theta = (\sec \theta - \tan \theta)(\sec \theta + \tan \theta) = 1$ untuk menyelesaikan soal penalaran cepat!`
    },
    {
      id: 'k10-bab8-s5',
      judul: '5. Penerapan Trigonometri: Sudut Elevasi dan Sudut Depresi',
      materi: String.raw`Dalam masalah pengukuran di lapangan, pengamat memandang suatu objek relatif terhadap **garis pandang mendatar (horizontal)**:
- **Sudut Elevasi:** Sudut yang dibentuk oleh garis pandang horizontal dengan garis pandang mata yang mengarah **ke atas** (misalnya melihat puncak menara atau pesawat terbang).
- **Sudut Depresi:** Sudut yang dibentuk oleh garis pandang horizontal dengan garis pandang mata yang mengarah **ke bawah** (misalnya dari puncak tebing melihat perahu di laut).

Karena garis horizontal di atas (tempat pengamat berdiri) sejajar dengan garis horizontal tanah/laut di bawah, maka berdasarkan sifat sudut dalam berseberangan, **besar sudut depresi dari atas ke bawah selalu sama dengan besar sudut elevasi dari bawah ke atas**.`,
      rumus: [
        {
          nama: 'Menghitung Tinggi Objek dengan Sudut Elevasi',
          formula: String.raw`T_{\text{objek}} = t_{\text{pengamat}} + x \cdot \tan \theta`,
          keterangan: String.raw`$x$ adalah jarak mendatar pengamat ke kaki objek, $\theta$ sudut elevasi, dan $t_{\text{pengamat}}$ tinggi mata pengamat dari tanah (jika disebutkan dalam soal).`
        }
      ],
      catatanPenting: String.raw`Kesalahan paling sering pada soal sudut depresi adalah meletakkan sudut depresi di antara garis pandang dan dinding vertikal menara! Ingat: baik sudut elevasi maupun sudut depresi SELALU diukur dari **garis mendatar (horizontal)**, bukan dari garis vertikal.`
    }
  ],

  contohSoal: [
    {
      id: 'k10-bab8-cs1',
      tingkat: 'Mudah',
      judul: 'Operasi Sudut Istimewa dan Konversi ke Radian',
      soal: String.raw`Tentukan nilai eksak dari $\frac{\sin 30^\circ + \cos 60^\circ}{\tan 45^\circ + \cos 0^\circ}$, kemudian nyatakan sudut $135^\circ$ ke dalam satuan radian!`,
      langkahPembahasan: [
        String.raw`Tuliskan nilai perbandingan trigonometri masing-masing sudut istimewa:
$\sin 30^\circ = \frac{1}{2}$, $\cos 60^\circ = \frac{1}{2}$, $\tan 45^\circ = 1$, dan $\cos 0^\circ = 1$.`,
        String.raw`Substitusikan ke dalam ekspresi pecahan:
$$\frac{\sin 30^\circ + \cos 60^\circ}{\tan 45^\circ + \cos 0^\circ} = \frac{\frac{1}{2} + \frac{1}{2}}{1 + 1} = \frac{1}{2}$$`,
        String.raw`Konversikan sudut $135^\circ$ ke satuan radian dengan mengalikan $\frac{\pi}{180^\circ}$ (sederhanakan pembilang dan penyebut dengan membagi $45^\circ$):
$$135^\circ = 135^\circ \times \frac{\pi}{180^\circ}\text{ rad} = \frac{3}{4}\pi\text{ rad}$$`
      ],
      jawabanAkhir: String.raw`Nilai ekspresi $= \frac{1}{2}$ dan $135^\circ = \frac{3}{4}\pi\text{ rad}$`
    },
    {
      id: 'k10-bab8-cs2',
      tingkat: 'Sedang',
      judul: 'Perbandingan Trigonometri pada Dua Sudut Lancip Segitiga Siku-Siku',
      soal: String.raw`Pada segitiga $ABC$ yang siku-siku di titik $B$, diketahui $\tan A = \frac{8}{15}$. Tentukan nilai dari $\sin A + \cos C$!`,
      langkahPembahasan: [
        String.raw`Pada segitiga $ABC$ siku-siku di $B$, sisi di depan sudut $A$ adalah $BC$, sisi di samping sudut $A$ adalah $AB$, dan sisi miringnya adalah $AC$.`,
        String.raw`Dari $\tan A = \frac{\text{de}}{\text{sa}} = \frac{BC}{AB} = \frac{8}{15}$, kita ambil perbandingan $BC = 8k$ dan $AB = 15k$ ($k > 0$), lalu hitung sisi miring $AC$ dengan Teorema Pythagoras:
$$AC = \sqrt{(8k)^2 + (15k)^2} = \sqrt{64k^2 + 225k^2} = \sqrt{289k^2} = 17k$$`,
        String.raw`Tentukan $\sin A$ dan $\cos C$:
- Terhadap sudut $A$: $\sin A = \frac{BC}{AC} = \frac{8k}{17k} = \frac{8}{17}$.
- Terhadap sudut $C$: sisi di samping sudut $C$ adalah $BC = 8k$ dan sisi miring tetap $AC = 17k$, sehingga $\cos C = \frac{BC}{AC} = \frac{8}{17}$.`,
        String.raw`Jumlahkan kedua nilai tersebut:
$$\sin A + \cos C = \frac{8}{17} + \frac{8}{17} = \frac{16}{17}$$`
      ],
      jawabanAkhir: String.raw`$\frac{16}{17}$`
    },
    {
      id: 'k10-bab8-cs3',
      tingkat: 'Sulit',
      judul: 'Menentukan Tinggi Menara dari Dua Sudut Elevasi',
      soal: String.raw`Seorang pengamat berdiri di tanah datar memandang puncak sebuah menara dengan sudut elevasi $30^\circ$. Setelah ia berjalan lurus sejauh $40\text{ m}$ mendekati kaki menara, sudut elevasi ke puncak menara berubah menjadi $60^\circ$. Jika tinggi mata pengamat dari permukaan tanah adalah $1{,}6\text{ m}$, tentukan tinggi total menara tersebut!`,
      langkahPembahasan: [
        String.raw`Misalkan $h$ adalah tinggi puncak menara diukur dari garis mendatar mata pengamat, dan $x$ adalah jarak mendatar posisi kedua pengamat ke menara (sehingga jarak posisi pertama ke menara adalah $x + 40$).`,
        String.raw`Gunakan perbandingan tangen pada posisi pengamatan kedua ($\theta_2 = 60^\circ$):
$$\tan 60^\circ = \frac{h}{x} \implies \sqrt{3} = \frac{h}{x} \implies x = \frac{h}{\sqrt{3}}$$`,
        String.raw`Gunakan perbandingan tangen pada posisi pengamatan pertama ($\theta_1 = 30^\circ$):
$$\tan 30^\circ = \frac{h}{x + 40} \implies \frac{1}{\sqrt{3}} = \frac{h}{x + 40} \implies x + 40 = h\sqrt{3}$$`,
        String.raw`Substitusikan $x = \frac{h}{\sqrt{3}}$ ke persamaan kedua:
$$\frac{h}{\sqrt{3}} + 40 = h\sqrt{3} \implies 40 = h\left(\sqrt{3} - \frac{1}{\sqrt{3}}\right) = h\left(\frac{2}{\sqrt{3}}\right) \implies h = 20\sqrt{3}\text{ m}$$`,
        String.raw`Tambahkan tinggi mata pengamat dari permukaan tanah:
$$T_{\text{menara}} = h + 1{,}6 = (20\sqrt{3} + 1{,}6)\text{ m}$$`
      ],
      jawabanAkhir: String.raw`$(20\sqrt{3} + 1{,}6)\text{ m}$`
    }
  ],

  latihanSoal: [
    {
      id: 'k10-bab8-q1',
      tipe: 'Konseptual',
      tingkat: 'Mudah',
      pertanyaan: String.raw`Besar sudut $\frac{5}{6}\pi$ radian jika dinyatakan dalam satuan derajat adalah...`,
      pilihan: [
        String.raw`$120^\circ$`,
        String.raw`$135^\circ$`,
        String.raw`$150^\circ$`,
        String.raw`$210^\circ$`,
        String.raw`$300^\circ$`
      ],
      kunciIndex: 2,
      pembahasan: String.raw`Gunakan hubungan $\pi\text{ rad} = 180^\circ$:
$$\frac{5}{6}\pi\text{ rad} = \frac{5}{6} \times 180^\circ = 5 \times 30^\circ = 150^\circ$$`
    },
    {
      id: 'k10-bab8-q2',
      tipe: 'Prosedural',
      tingkat: 'Mudah',
      pertanyaan: String.raw`Diketahui segitiga $PQR$ siku-siku di $Q$ dengan panjang sisi $PQ = 12\text{ cm}$ dan sisi miring $PR = 13\text{ cm}$. Nilai dari $\sin P \cdot \tan R$ adalah...`,
      pilihan: [
        String.raw`$\frac{5}{13}$`,
        String.raw`$\frac{5}{12}$`,
        String.raw`$\frac{10}{13}$`,
        String.raw`$\frac{12}{13}$`,
        String.raw`$\frac{13}{12}$`
      ],
      kunciIndex: 3,
      pembahasan: String.raw`Hitung panjang sisi siku-siku $QR$ dengan Teorema Pythagoras:
$$QR = \sqrt{PR^2 - PQ^2} = \sqrt{13^2 - 12^2} = \sqrt{169 - 144} = \sqrt{25} = 5\text{ cm}$$
- Terhadap sudut $P$: sisi depan $= QR = 5$ dan miring $= PR = 13$, sehingga $\sin P = \frac{5}{13}$.
- Terhadap sudut $R$: sisi depan $= PQ = 12$ dan samping $= QR = 5$, sehingga $\tan R = \frac{12}{5}$.

Maka $\sin P \cdot \tan R = \frac{5}{13} \times \frac{12}{5} = \frac{12}{13}$.`
    },
    {
      id: 'k10-bab8-q3',
      tipe: 'Prosedural',
      tingkat: 'Mudah',
      pertanyaan: String.raw`Nilai eksak dari $2\sin 60^\circ \cos 30^\circ - \tan^2 60^\circ$ adalah...`,
      pilihan: [
        String.raw`$-\frac{3}{2}$`,
        String.raw`$-\frac{1}{2}$`,
        String.raw`$0$`,
        String.raw`$\frac{1}{2}$`,
        String.raw`$\frac{3}{2}$`
      ],
      kunciIndex: 0,
      pembahasan: String.raw`Substitusikan nilai sudut istimewa $\sin 60^\circ = \frac{1}{2}\sqrt{3}$, $\cos 30^\circ = \frac{1}{2}\sqrt{3}$, dan $\tan 60^\circ = \sqrt{3}$:
$$2\left(\frac{1}{2}\sqrt{3}\right)\left(\frac{1}{2}\sqrt{3}\right) - (\sqrt{3})^2 = 2\left(\frac{3}{4}\right) - 3 = \frac{3}{2} - 3 = -\frac{3}{2}$$`
    },
    {
      id: 'k10-bab8-q4',
      tipe: 'Konseptual',
      tingkat: 'Mudah',
      pertanyaan: String.raw`Jika $\theta$ adalah sudut lancip yang memenuhi $\cos \theta = \frac{3}{5}$, maka nilai dari $\csc \theta + \cot \theta$ adalah...`,
      pilihan: [
        String.raw`$\frac{1}{2}$`,
        String.raw`$\frac{7}{5}$`,
        String.raw`$\frac{3}{2}$`,
        String.raw`$2$`,
        String.raw`$\frac{12}{5}$`
      ],
      kunciIndex: 3,
      pembahasan: String.raw`Dari $\cos \theta = \frac{\text{sa}}{\text{mi}} = \frac{3}{5}$, diperoleh sisi depan $= \sqrt{5^2 - 3^2} = 4$.
Maka:
- $\csc \theta = \frac{\text{mi}}{\text{de}} = \frac{5}{4}$
- $\cot \theta = \frac{\text{sa}}{\text{de}} = \frac{3}{4}$

Jumlahnya adalah $\csc \theta + \cot \theta = \frac{5}{4} + \frac{3}{4} = \frac{8}{4} = 2$.`
    },
    {
      id: 'k10-bab8-q5',
      tipe: 'Prosedural',
      tingkat: 'Sedang',
      pertanyaan: String.raw`Untuk setiap sudut $x$ dengan $\sin x \neq 0$ dan $\cos x \neq 0$, bentuk sederhana dari $\frac{1 - \cos^2 x}{\sin x \cdot \cos x}$ adalah...`,
      pilihan: [
        String.raw`$\sin x$`,
        String.raw`$\tan x$`,
        String.raw`$\cot x$`,
        String.raw`$\sec x$`,
        String.raw`$\csc x$`
      ],
      kunciIndex: 1,
      pembahasan: String.raw`Gunakan identitas Pythagoras $\sin^2 x + \cos^2 x = 1 \iff 1 - \cos^2 x = \sin^2 x$:
$$\frac{1 - \cos^2 x}{\sin x \cdot \cos x} = \frac{\sin^2 x}{\sin x \cdot \cos x} = \frac{\sin x}{\cos x} = \tan x$$`
    },
    {
      id: 'k10-bab8-q6',
      tipe: 'Penalaran',
      tingkat: 'Sedang',
      pertanyaan: String.raw`Jika diketahui $\sin \theta + \cos \theta = \frac{7}{5}$, maka nilai dari $\sin \theta \cdot \cos \theta$ adalah...`,
      pilihan: [
        String.raw`$\frac{6}{25}$`,
        String.raw`$\frac{7}{25}$`,
        String.raw`$\frac{12}{25}$`,
        String.raw`$\frac{24}{25}$`,
        String.raw`$\frac{24}{49}$`
      ],
      kunciIndex: 2,
      pembahasan: String.raw`Kuadratkan kedua ruas dari persamaan $\sin \theta + \cos \theta = \frac{7}{5}$:
$$(\sin \theta + \cos \theta)^2 = \left(\frac{7}{5}\right)^2$$
$$\sin^2 \theta + 2\sin \theta \cos \theta + \cos^2 \theta = \frac{49}{25}$$
Substitusikan identitas $\sin^2 \theta + \cos^2 \theta = 1$:
$$1 + 2\sin \theta \cos \theta = \frac{49}{25} \implies 2\sin \theta \cos \theta = \frac{24}{25} \implies \sin \theta \cos \theta = \frac{12}{25}$$`
    },
    {
      id: 'k10-bab8-q7',
      tipe: 'Prosedural',
      tingkat: 'Sedang',
      pertanyaan: String.raw`Diketahui $\sin \alpha = \frac{5}{13}$ dengan $\alpha$ merupakan sudut tumpul di Kuadran II ($90^\circ < \alpha < 180^\circ$). Nilai dari $\tan \alpha$ adalah...`,
      pilihan: [
        String.raw`$-\frac{12}{5}$`,
        String.raw`$-\frac{12}{13}$`,
        String.raw`$-\frac{5}{13}$`,
        String.raw`$\frac{5}{12}$`,
        String.raw`$-\frac{5}{12}$`
      ],
      kunciIndex: 4,
      pembahasan: String.raw`Dari $\sin \alpha = \frac{y}{r} = \frac{5}{13}$, kita hitung panjang $|x| = \sqrt{13^2 - 5^2} = \sqrt{169 - 25} = 12$.
Karena $\alpha$ berada di Kuadran II, absis $x$ bernilai negatif ($x = -12$) dan ordinat $y$ bernilai positif ($y = 5$), sehingga tangen bernilai negatif:
$$\tan \alpha = \frac{y}{x} = \frac{5}{-12} = -\frac{5}{12}$$`
    },
    {
      id: 'k10-bab8-q8',
      tipe: 'Kontekstual',
      tingkat: 'Mudah',
      pertanyaan: String.raw`Sebuah tangga sepanjang $8\text{ m}$ disandarkan pada dinding tembok yang tegak lurus lantai datar. Jika tangga membentuk sudut $45^\circ$ terhadap lantai, maka tinggi ujung atas tangga dari lantai adalah...`,
      pilihan: [
        String.raw`$4\text{ m}$`,
        String.raw`$4\sqrt{2}\text{ m}$`,
        String.raw`$4\sqrt{3}\text{ m}$`,
        String.raw`$6\sqrt{2}\text{ m}$`,
        String.raw`$8\sqrt{2}\text{ m}$`
      ],
      kunciIndex: 1,
      pembahasan: String.raw`Tangga berfungsi sebagai sisi miring ($\text{mi} = 8\text{ m}$), sedangkan tinggi dinding adalah sisi di depan sudut $45^\circ$ ($\text{de} = t$).
$$\sin 45^\circ = \frac{t}{8} \implies \frac{1}{2}\sqrt{2} = \frac{t}{8} \implies t = 8 \times \frac{1}{2}\sqrt{2} = 4\sqrt{2}\text{ m}$$`
    },
    {
      id: 'k10-bab8-q9',
      tipe: 'Kontekstual',
      tingkat: 'Sedang',
      pertanyaan: String.raw`Dari puncak sebuah mercusuar yang tingginya $45\text{ m}$ di atas permukaan laut, seorang penjaga mengamati sebuah perahu nelayan dengan sudut depresi $30^\circ$. Jarak mendatar perahu tersebut ke kaki mercusuar adalah...`,
      pilihan: [
        String.raw`$15\sqrt{3}\text{ m}$`,
        String.raw`$30\sqrt{3}\text{ m}$`,
        String.raw`$45\text{ m}$`,
        String.raw`$45\sqrt{2}\text{ m}$`,
        String.raw`$45\sqrt{3}\text{ m}$`
      ],
      kunciIndex: 4,
      pembahasan: String.raw`Besar sudut depresi dari puncak mercusuar ke perahu sama dengan sudut elevasi dari perahu ke puncak mercusuar, yaitu $\theta = 30^\circ$.
Misalkan jarak mendatar perahu ke kaki mercusuar adalah $x$, sedangkan tinggi mercusuar adalah sisi depan $= 45\text{ m}$:
$$\tan 30^\circ = \frac{45}{x} \implies \frac{1}{\sqrt{3}} = \frac{45}{x} \implies x = 45\sqrt{3}\text{ m}$$`
    },
    {
      id: 'k10-bab8-q10',
      tipe: 'Penalaran',
      tingkat: 'Sulit',
      pertanyaan: String.raw`Jika untuk suatu sudut $\theta$ diketahui $\sec \theta + \tan \theta = 3$, maka nilai dari $\sec \theta - \tan \theta$ dan $\cos \theta$ berturut-turut adalah...`,
      pilihan: [
        String.raw`$\frac{1}{3} \text{ dan } \frac{3}{5}$`,
        String.raw`$\frac{1}{3} \text{ dan } \frac{4}{5}$`,
        String.raw`$-\frac{1}{3} \text{ dan } \frac{3}{5}$`,
        String.raw`$3 \text{ dan } \frac{3}{5}$`,
        String.raw`$\frac{2}{3} \text{ dan } \frac{5}{3}$`
      ],
      kunciIndex: 0,
      pembahasan: String.raw`Gunakan identitas Pythagoras $1 + \tan^2 \theta = \sec^2 \theta$, yang dapat difaktorkan menjadi:
$$\sec^2 \theta - \tan^2 \theta = 1 \iff (\sec \theta + \tan \theta)(\sec \theta - \tan \theta) = 1$$
Karena $\sec \theta + \tan \theta = 3$, maka:
$$3(\sec \theta - \tan \theta) = 1 \implies \sec \theta - \tan \theta = \frac{1}{3}$$
Selanjutnya jumlahkan kedua persamaan $(\sec \theta + \tan \theta) + (\sec \theta - \tan \theta) = 3 + \frac{1}{3}$:
$$2\sec \theta = \frac{10}{3} \implies \sec \theta = \frac{5}{3}$$
Karena $\cos \theta = \frac{1}{\sec \theta}$, maka $\cos \theta = \frac{3}{5}$.`
    }
  ],

  rangkuman: [
    {
      judul: 'Konversi Sudut Derajat dan Radian',
      poin: String.raw`Satu putaran penuh adalah $360^\circ$ atau $2\pi\text{ rad}$, sehingga setengah putaran memberikan kesetaraan dasar $180^\circ = \pi\text{ rad}$.`,
      rumusKunci: String.raw`x^\circ = x \cdot \frac{\pi}{180}\text{ rad}, \quad y\text{ rad} = y \cdot \frac{180^\circ}{\pi}`
    },
    {
      judul: 'Perbandingan Trigonometri Segitiga Siku-Siku',
      poin: String.raw`Ingat perbandingan sisi terhadap sudut lancip $\theta$: SinDeMi, CosSaMi, TanDeSa, beserta kebalikannya $\csc = 1/\sin$, $\sec = 1/\cos$, $\cot = 1/\tan$.`,
      rumusKunci: String.raw`\sin \theta = \frac{\text{de}}{\text{mi}}, \quad \cos \theta = \frac{\text{sa}}{\text{mi}}, \quad \tan \theta = \frac{\text{de}}{\text{sa}}`
    },
    {
      judul: 'Identitas Trigonometri Dasar',
      poin: String.raw`Tangen merupakan hasil bagi sinus dengan cosinus, sedangkan penjumlahan kuadrat sinus dan cosinus dari sudut yang sama selalu bernilai $1$.`,
      rumusKunci: String.raw`\tan \theta = \frac{\sin \theta}{\cos \theta}, \quad \sin^2 \theta + \cos^2 \theta = 1, \quad 1 + \tan^2 \theta = \sec^2 \theta`
    },
    {
      judul: 'Sudut Elevasi dan Sudut Depresi',
      poin: String.raw`Sudut elevasi (pandangan ke atas) dan sudut depresi (pandangan ke bawah) keduanya selalu diukur terhadap garis pandang mendatar (horizontal).`,
      rumusKunci: String.raw`\theta_{\text{depresi}} = \theta_{\text{elevasi}}, \quad \tan \theta = \frac{\text{beda tinggi}}{\text{jarak mendatar}}`
    }
  ]
};

const bab9 = {
  id: 'k10-bab9',
  grade: 10,
  gradeCategory: 'FOUNDATION',
  chapterNumber: 9,
  title: 'Statistika dan Peluang Dasar',
  subtitle: 'Penyajian data, tabel frekuensi, diagram, ukuran pemusatan & jangkauan, ruang sampel, peluang kejadian, serta frekuensi harapan',
  icon: '📊',
  color: '#ef4444',
  difficulty: 'Dasar',
  estimatedMinutes: 55,
  isEnrichment: false,
  curriculumNote: 'Materi inti Matematika Umum Fase E (Kelas 10 SMA/SMK) dan pilar utama literasi data serta ketidakpastian dalam soal-soal TKA.',
  relatedLevelRange: [36, 40],

  pengantar: {
    ringkasan: String.raw`Di era kecerdasan buatan dan mahadata (*big data*), kemampuan membaca grafik, meringkas ribuan angka menjadi informasi bermakna, serta menimbang risiko ketidakpastian adalah keterampilan hidup yang mutlak. **Statistika** memberikan perangkat ilmiah untuk mengumpulkan, menyajikan, dan menganalisis data masa lalu, sedangkan **Teori Peluang** memberikan kerangka matematis untuk mengukur seberapa mungkin suatu peristiwa terjadi di masa depan.

Di bab penutup fondasi Kelas 10 ini, kamu akan mempelajari cara membaca dan menyusun tabel distribusi frekuensi serta berbagai diagram, menghitung ukuran pemusatan (**mean, median, modus**) dan **jangkauan**, hingga menentukan **ruang sampel**, **titik sampel**, **peluang suatu kejadian**, dan **frekuensi harapan**. Topik ini selalu mendominasi porsi besar dalam soal penalaran data dan numerasi TKA!`,
    aplikasiNyata: [
      {
        judul: 'Analitik Bisnis, Survei Pasar, dan Jajak Pendapat',
        deskripsi: String.raw`Perusahaan teknologi menganalisis rata-rata waktu pakai aplikasi, median pengeluaran pelanggan, dan modus produk terlaris melalui dashboard diagram batang dan garis.`
      },
      {
        judul: 'Industri Asuransi, Cuaca BMKG, dan Manajemen Risiko',
        deskripsi: String.raw`Prakiraan peluang hujan $80\%$ dari BMKG maupun perhitungan premi asuransi kesehatan dan kendaraan didasarkan pada peluang empiris dan frekuensi harapan.`
      },
      {
        judul: 'Kendali Mutu (Quality Control) Pabrik Manufaktur',
        deskripsi: String.raw`Pabrik komponen elektronik mengambil sampel produksi untuk memeriksa jangkauan toleransi ukuran serta menghitung harapan jumlah barang cacat per seribu unit.`
      }
    ]
  },

  tujuanPembelajaran: [
    String.raw`Memahami metode pengumpulan data serta membaca dan menyajikan data dalam tabel distribusi frekuensi, diagram batang, diagram garis, dan diagram lingkaran.`,
    String.raw`Menghitung dan menafsirkan ukuran pemusatan data (mean/rata-rata, median, dan modus) serta rata-rata gabungan.`,
    String.raw`Menentukan jangkauan (*range*) data serta memahami pengaruh operasi aljabar linear terhadap ukuran pemusatan dan ukuran penyebaran.`,
    String.raw`Menentukan ruang sampel dan banyaknya titik sampel dari suatu percobaan acak (koin, dadu, kartu, pengambilan bola).`,
    String.raw`Menghitung peluang suatu kejadian, peluang komplemen kejadian, serta frekuensi harapan dari percobaan berulang.`
  ],

  subbab: [
    {
      id: 'k10-bab9-s1',
      judul: '1. Pengumpulan Data, Tabel Distribusi Frekuensi, dan Diagram',
      materi: String.raw`**Data** adalah kumpulan fakta atau angka hasil pengamatan. Pengumpulan data dapat dilakukan melalui **sensus** (meneliti seluruh anggota **populasi**) atau **sampling** (meneliti sebagian anggota yang mewakili populasi, disebut **sampel**), menggunakan metode observasi, wawancara, angket/kuesioner, atau eksperimen. Berdasarkan sifatnya, data dibedakan menjadi **data kualitatif** (kategori, misal warna atau hobi) dan **data kuantitatif** (angka, baik *diskrit* hasil membilang maupun *kontinu* hasil mengukur).

Agar mudah dipahami, data mentah disajikan dalam:
1. **Tabel Distribusi Frekuensi:** Memuat nilai data ($x_i$) atau kelas interval beserta banyaknya kemunculan (**frekuensi**, $f_i$).
2. **Diagram Batang:** Menyajikan perbandingan frekuensi antar kategori menggunakan persegi panjang yang tingginya sebanding dengan frekuensi.
3. **Diagram Garis:** Sangat tepat untuk menampilkan **tren atau perubahan data dari waktu ke waktu** (misal kurs rupiah atau suhu harian).
4. **Diagram Lingkaran:** Menampilkan proporsi/bagian tiap kategori terhadap keseluruhan data, dinyatakan dalam **persentase ($100\%$)** atau **derajat sudut pusat ($360^\circ$)**.`,
      rumus: [
        {
          nama: 'Proporsi Kategori pada Diagram Lingkaran',
          formula: String.raw`\text{Banyak Data Kategori } A = \frac{\alpha^\circ}{360^\circ} \times N = \frac{p\%}{100\%} \times N`,
          keterangan: String.raw`$N$ adalah jumlah seluruh data, $\alpha^\circ$ sudut juring kategori $A$, dan $p\%$ persentase kategori $A$.`
        }
      ],
      catatanPenting: String.raw`Perhatikan tanda siku-siku pada juring diagram lingkaran! Jika sebuah juring diberi lambang siku-siku tanpa angka, artinya sudut pusat juring tersebut adalah $90^\circ$ atau tepat $25\%$ ($\frac{1}{4}$ bagian) dari total seluruh data.`
    },
    {
      id: 'k10-bab9-s2',
      judul: '2. Ukuran Pemusatan Data (Mean, Median, Modus) dan Jangkauan',
      materi: String.raw`Ukuran pemusatan menunjukkan nilai tunggal yang mewakili pusat berkumpulnya sekumpulan data $x_1, x_2, \dots, x_n$:
- **Mean (Rata-Rata Hitung, $\bar{x}$):** Jumlah seluruh nilai data dibagi banyaknya data. Jika dua kelompok data dengan banyak data $n_1, n_2$ dan rata-rata $\bar{x}_1, \bar{x}_2$ digabungkan, rata-rata gabungannya adalah $\bar{x}_{\text{gab}} = \frac{n_1 \bar{x}_1 + n_2 \bar{x}_2}{n_1 + n_2}$.
- **Median ($Me$ atau $Q_2$):** Nilai tengah dari data yang **telah diurutkan dari terkecil ke terbesar**. Jika $n$ ganjil, median adalah data ke-$\frac{n+1}{2}$; jika $n$ genap, median adalah rata-rata dari data ke-$\frac{n}{2}$ dan data ke-$\left(\frac{n}{2} + 1\right)$. Median tahan terhadap nilai ekstrem (*outlier*).
- **Modus ($Mo$):** Nilai data yang paling sering muncul (memiliki frekuensi tertinggi). Suatu kumpulan data bisa tidak punya modus, bermodus tunggal (*unimodal*), atau memiliki lebih dari satu modus (*bimodal/multimodal*).

Untuk mengukur seberapa menyebar suatu data, ukuran penyebaran paling dasar adalah **Jangkauan (*Range*, $R$)**, yakni selisih antara nilai data terbesar ($x_{\text{maks}}$) dan nilai data terkecil ($x_{\text{min}}$).`,
      rumus: [
        {
          nama: 'Mean Data Tunggal & Tabel Frekuensi',
          formula: String.raw`\bar{x} = \frac{x_1 + x_2 + \dots + x_n}{n} = \frac{\sum f_i x_i}{\sum f_i}`,
          keterangan: String.raw`Untuk tabel frekuensi, kalikan setiap nilai $x_i$ dengan frekuensinya $f_i$ terlebih dahulu sebelum dibagi total frekuensi.`
        },
        {
          nama: 'Rata-Rata Gabungan',
          formula: String.raw`\bar{x}_{\text{gab}} = \frac{n_1 \bar{x}_1 + n_2 \bar{x}_2}{n_1 + n_2}`,
          keterangan: String.raw`Dapat diperluas untuk tiga kelompok atau lebih sesuai bobot jumlah anggota tiap kelompok.`
        },
        {
          nama: 'Jangkauan (Range)',
          formula: String.raw`R = x_{\text{maks}} - x_{\text{min}}`,
          keterangan: String.raw`Semakin besar jangkauan, semakin lebar rentang penyebaran data tersebut.`
        }
      ],
      catatanPenting: String.raw`**Trik Cepat TKA (Transformasi Data):** Jika setiap nilai pada suatu data dikali konstanta positif $p$ lalu ditambah/dikurangi $q$:
1. **Ukuran pemusatan** (mean, median, modus) ikut **dikali $p$ DAN ditambah/dikurangi $q$**.
2. **Ukuran penyebaran** (jangkauan) HANYA **dikali $p$** (penjumlahan/pengurangan $q$ hanya menggeser data tanpa mengubah lebar rentangnya)!`
    },
    {
      id: 'k10-bab9-s3',
      judul: '3. Ruang Sampel dan Titik Sampel',
      materi: String.raw`Dalam teori peluang, **percobaan acak** adalah kegiatan yang memberikan beberapa kemungkinan hasil yang dapat didaftar, tetapi hasil pastinya pada satu kali percobaan tidak dapat dipastikan sebelumnya (contoh: melempar koin, melempar dadu, mengambil bola secara acak).

- **Ruang Sampel ($S$):** Himpunan dari **semua hasil yang mungkin** muncul pada suatu percobaan.
- **Titik Sampel:** Setiap anggota tunggal di dalam ruang sampel $S$. Banyaknya seluruh titik sampel dilambangkan dengan $n(S)$.
- **Kejadian ($A$):** Himpunan bagian dari ruang sampel ($A \subseteq S$) yang memenuhi sifat tertentu yang kita amati.

Jika percobaan pertama memiliki $k_1$ kemungkinan hasil dan percobaan kedua memiliki $k_2$ kemungkinan hasil yang dilakukan bersamaan/berurutan, maka berdasarkan **aturan perkalian**, total titik sampelnya adalah $n(S) = k_1 \times k_2$.`,
      rumus: [
        {
          nama: 'Banyak Titik Sampel Percobaan Standar',
          formula: String.raw`n(S)_{\text{koin}} = 2^k, \quad n(S)_{\text{dadu}} = 6^m, \quad n(S)_{\text{gabungan}} = 2^k \times 6^m`,
          keterangan: String.raw`Untuk pelemparan $k$ keping uang logam setimbang dan $m$ buah dadu bersisi enam secara bersamaan.`
        }
      ],
      catatanPenting: String.raw`Pada pelemparan dua dadu ($n(S) = 36$), titik sampel $(2, 5)$ dan $(5, 2)$ adalah **dua titik sampel yang berbeda** (dadu pertama muncul $2$ dan dadu kedua muncul $5$, berbeda dengan sebaliknya), sedangkan titik sampel kembar seperti $(4, 4)$ hanya dihitung **satu kali**!`
    },
    {
      id: 'k10-bab9-s4',
      judul: '4. Peluang Suatu Kejadian dan Frekuensi Harapan',
      materi: String.raw`Jika setiap titik sampel dalam ruang sampel $S$ yang berhingga memiliki kesempatan muncul yang sama (*equally likely*), maka **peluang teoretis** terjadinya suatu kejadian $A$, ditulis $P(A)$, didefinisikan sebagai perbandingan banyaknya titik sampel kejadian $A$ terhadap banyaknya seluruh titik sampel ruang sampel $S$:
$$P(A) = \frac{n(A)}{n(S)}$$
Nilai peluang selalu berada pada rentang $0 \le P(A) \le 1$:
- $P(A) = 0$ menyatakan kejadian **mustahil** (contoh: muncul mata dadu $7$ pada dadu standar $1\text{–}6$).
- $P(A) = 1$ menyatakan kejadian **pasti**.

Jika $A^c$ (atau $A'$) menyatakan **komplemen kejadian $A$** (kejadian **tidak** terjadinya $A$), maka berlaku $P(A^c) = 1 - P(A)$. Selanjutnya, jika percobaan tersebut diulang sebanyak $N$ kali dalam kondisi identik, banyaknya kejadian $A$ yang diharapkan muncul disebut **Frekuensi Harapan**, yakni $F_h(A) = P(A) \times N$.`,
      rumus: [
        {
          nama: 'Peluang Kejadian dan Peluang Komplemen',
          formula: String.raw`P(A) = \frac{n(A)}{n(S)}, \quad 0 \le P(A) \le 1, \quad P(A^c) = 1 - P(A)`,
          keterangan: String.raw`Menghitung lewat komplemen $1 - P(A^c)$ sangat menghemat waktu untuk soal yang memuat kata "bukan" atau "paling sedikit satu".`
        },
        {
          nama: 'Frekuensi Harapan',
          formula: String.raw`F_h(A) = P(A) \times N`,
          keterangan: String.raw`$N$ adalah banyaknya pengulangan percobaan yang dilakukan.`
        }
      ],
      catatanPenting: String.raw`Ketika soal menanyakan peluang **"paling sedikit satu"** (misal dari $3$ koin muncul paling sedikit satu sisi Angka), jangan capek mendaftar satu per satu! Lawan (komplemen) dari "paling sedikit satu Angka" hanyalah "tidak ada Angka sama sekali" alias $\{(G, G, G)\}$ yang cuma $1$ titik sampel, sehingga peluangnya langsung $1 - \frac{1}{8} = \frac{7}{8}$.`
    }
  ],

  contohSoal: [
    {
      id: 'k10-bab9-cs1',
      tingkat: 'Mudah',
      judul: 'Menentukan Mean, Median, Modus, dan Jangkauan Data Tunggal',
      soal: String.raw`Diketahui data nilai kuis matematika dari $9$ siswa adalah: $7, 9, 6, 8, 7, 10, 5, 7, 13$. Tentukan nilai mean (rata-rata), median, modus, dan jangkauan dari data tersebut!`,
      langkahPembahasan: [
        String.raw`**Urutkan data** terlebih dahulu dari yang terkecil hingga terbesar ($n = 9$):
$$5, \; 6, \; 7, \; 7, \; 7, \; 8, \; 9, \; 10, \; 13$$`,
        String.raw`**Mean ($\bar{x}$):** Jumlahkan seluruh data lalu bagi dengan $9$:
$$\bar{x} = \frac{5 + 6 + 7 + 7 + 7 + 8 + 9 + 10 + 13}{9} = \frac{72}{9} = 8$$`,
        String.raw`**Median ($Me$):** Karena $n = 9$ (ganjil), median terletak pada data ke-$\frac{9 + 1}{2} = \text{data ke-}5$, yaitu $Me = 7$.`,
        String.raw`**Modus ($Mo$) dan Jangkauan ($R$):**
- Nilai yang paling sering muncul adalah $7$ (sebanyak $3$ kali), sehingga $Mo = 7$.
- Jangkauan $R = x_{\text{maks}} - x_{\text{min}} = 13 - 5 = 8$.`
      ],
      jawabanAkhir: String.raw`Mean $= 8$, Median $= 7$, Modus $= 7$, dan Jangkauan $= 8$`
    },
    {
      id: 'k10-bab9-cs2',
      tingkat: 'Sedang',
      judul: 'Masalah Rata-Rata Gabungan Ujian Susulan',
      soal: String.raw`Rata-rata nilai ujian matematika $28$ siswa di suatu kelas adalah $75$. Setelah $2$ orang siswa yang mengikuti ujian susulan digabungkan nilainya, rata-rata kelas naik menjadi $76$. Jika salah satu siswa susulan memperoleh nilai $86$, berapakah nilai siswa susulan yang lainnya?`,
      langkahPembahasan: [
        String.raw`Hitung jumlah total nilai dari $28$ siswa awal:
$$\text{Jumlah awal} = n_1 \cdot \bar{x}_1 = 28 \times 75 = 2.100$$`,
        String.raw`Setelah $2$ siswa susulan bergabung, total siswa menjadi $28 + 2 = 30$ orang dengan rata-rata baru $\bar{x}_{\text{gab}} = 76$. Hitung jumlah total nilai seluruh $30$ siswa:
$$\text{Jumlah gabungan} = 30 \times 76 = 2.280$$`,
        String.raw`Selisih kedua jumlah tersebut merupakan jumlah nilai dari kedua siswa ujian susulan:
$$x_{29} + x_{30} = 2.280 - 2.100 = 180$$`,
        String.raw`Karena salah satu siswa memperoleh nilai $86$, maka nilai siswa susulan lainnya adalah:
$$180 - 86 = 94$$`
      ],
      jawabanAkhir: String.raw`$94$`
    },
    {
      id: 'k10-bab9-cs3',
      tingkat: 'Sulit',
      judul: 'Peluang dan Frekuensi Harapan pada Pelemparan Dua Dadu',
      soal: String.raw`Dua buah dadu bersisi enam yang setimbang dilempar undi bersama-sama sebanyak $180$ kali. Tentukan peluang dan frekuensi harapan munculnya kedua mata dadu berjumlah $8$ atau berjumlah $11$!`,
      langkahPembahasan: [
        String.raw`Banyaknya seluruh titik sampel pada pelemparan dua buah dadu adalah $n(S) = 6 \times 6 = 36$.`,
        String.raw`Daftarkan titik sampel untuk masing-masing kejadian:
- Kejadian jumlah mata dadu $8$: $\{(2, 6), (3, 5), (4, 4), (5, 3), (6, 2)\} \implies 5$ titik sampel.
- Kejadian jumlah mata dadu $11$: $\{(5, 6), (6, 5)\} \implies 2$ titik sampel.`,
        String.raw`Kedua kejadian tidak memiliki irisan (saling lepas), sehingga banyaknya titik sampel kejadian gabungan $A$ adalah $n(A) = 5 + 2 = 7$. Peluangnya adalah:
$$P(A) = \frac{n(A)}{n(S)} = \frac{7}{36}$$`,
        String.raw`Hitung frekuensi harapan untuk $N = 180$ kali pelemparan:
$$F_h(A) = P(A) \times N = \frac{7}{36} \times 180 = 7 \times 5 = 35 \text{ kali}$$`
      ],
      jawabanAkhir: String.raw`Peluang $= \frac{7}{36}$ dan Frekuensi harapan $= 35$ kali`
    }
  ],

  latihanSoal: [
    {
      id: 'k10-bab9-q1',
      tipe: 'Kontekstual',
      tingkat: 'Mudah',
      pertanyaan: String.raw`Data kegiatan ekstrakurikuler yang diikuti oleh $360$ siswa kelas X disajikan dalam diagram lingkaran dengan rincian sudut pusat: Futsal $110^\circ$, Musik $70^\circ$, Pramuka $90^\circ$, Palang Merah $40^\circ$, dan sisanya mengikuti Klub Coding. Banyak siswa yang mengikuti Klub Coding adalah...`,
      pilihan: [
        String.raw`$40$ siswa`,
        String.raw`$45$ siswa`,
        String.raw`$50$ siswa`,
        String.raw`$55$ siswa`,
        String.raw`$60$ siswa`
      ],
      kunciIndex: 2,
      pembahasan: String.raw`Total sudut satu lingkaran penuh adalah $360^\circ$. Sudut pusat untuk Klub Coding adalah:
$$\alpha = 360^\circ - (110^\circ + 70^\circ + 90^\circ + 40^\circ) = 360^\circ - 310^\circ = 50^\circ$$
Banyak siswa yang mengikuti Klub Coding:
$$\frac{50^\circ}{360^\circ} \times 360 \text{ siswa} = 50 \text{ siswa}$$`
    },
    {
      id: 'k10-bab9-q2',
      tipe: 'Prosedural',
      tingkat: 'Mudah',
      pertanyaan: String.raw`Dalam suatu tabel distribusi frekuensi nilai kuis, tercatat nilai $6$ diperoleh $4$ siswa, nilai $7$ diperoleh $8$ siswa, nilai $8$ diperoleh $5$ siswa, dan nilai $9$ diperoleh $3$ siswa. Rata-rata (mean) nilai kuis tersebut adalah...`,
      pilihan: [
        String.raw`$7{,}25$`,
        String.raw`$7{,}35$`,
        String.raw`$7{,}45$`,
        String.raw`$7{,}50$`,
        String.raw`$7{,}65$`
      ],
      kunciIndex: 1,
      pembahasan: String.raw`Hitung total frekuensi dan jumlah hasil kali $\sum f_i x_i$:
- $\sum f_i = 4 + 8 + 5 + 3 = 20$ siswa
- $\sum f_i x_i = (6 \times 4) + (7 \times 8) + (8 \times 5) + (9 \times 3) = 24 + 56 + 40 + 27 = 147$

Maka rata-ratanya adalah $\bar{x} = \frac{147}{20} = 7{,}35$.`
    },
    {
      id: 'k10-bab9-q3',
      tipe: 'Prosedural',
      tingkat: 'Mudah',
      pertanyaan: String.raw`Diketahui sekumpulan data: $12, 18, 14, 21, 15, 19, 13, 24$. Median dan jangkauan dari data tersebut berturut-turut adalah...`,
      pilihan: [
        String.raw`$16{,}5 \text{ dan } 12$`,
        String.raw`$16{,}0 \text{ dan } 12$`,
        String.raw`$16{,}5 \text{ dan } 11$`,
        String.raw`$15{,}0 \text{ dan } 12$`,
        String.raw`$18{,}0 \text{ dan } 12$`
      ],
      kunciIndex: 0,
      pembahasan: String.raw`Urutkan kedelapan data ($n = 8$, genap) dari terkecil hingga terbesar:
$$12, \; 13, \; 14, \; 15, \; 18, \; 19, \; 21, \; 24$$
- Median adalah rata-rata data ke-$4$ dan data ke-$5$: $Me = \frac{15 + 18}{2} = 16{,}5$.
- Jangkauan adalah $x_{\text{maks}} - x_{\text{min}} = 24 - 12 = 12$.`
    },
    {
      id: 'k10-bab9-q4',
      tipe: 'Penalaran',
      tingkat: 'Sedang',
      pertanyaan: String.raw`Rata-rata tinggi badan siswa putra di suatu kelas adalah $170\text{ cm}$, sedangkan rata-rata tinggi badan siswa putri adalah $160\text{ cm}$. Jika rata-rata tinggi badan seluruh siswa di kelas tersebut adalah $166\text{ cm}$ dan total siswa ada $35$ orang, maka banyak siswa putra di kelas itu adalah...`,
      pilihan: [
        String.raw`$12$ orang`,
        String.raw`$14$ orang`,
        String.raw`$15$ orang`,
        String.raw`$20$ orang`,
        String.raw`$21$ orang`
      ],
      kunciIndex: 4,
      pembahasan: String.raw`Misalkan banyak siswa putra $= p$, maka banyak siswa putri $= 35 - p$.
Gunakan rumus rata-rata gabungan:
$$166 = \frac{170p + 160(35 - p)}{35}$$
$$5.810 = 170p + 5.600 - 160p$$
$$10p = 210 \implies p = 21 \text{ orang}$$`
    },
    {
      id: 'k10-bab9-q5',
      tipe: 'Penalaran',
      tingkat: 'Sulit',
      pertanyaan: String.raw`Sekumpulan data pengamatan memiliki rata-rata $45$ dan jangkauan $20$. Setiap nilai dalam data tersebut dikalikan dengan konstanta positif $p$, kemudian dikurangi dengan $q$, sehingga menghasilkan data baru dengan rata-rata $75$ dan jangkauan $40$. Nilai dari $2p + q$ adalah...`,
      pilihan: [
        String.raw`$13$`,
        String.raw`$15$`,
        String.raw`$17$`,
        String.raw`$19$`,
        String.raw`$21$`
      ],
      kunciIndex: 3,
      pembahasan: String.raw`Ingat sifat perubahan data linear $y_i = p x_i - q$ (untuk $p > 0$):
- **Jangkauan** hanya dipengaruhi oleh operasi perkalian:
$$R_{\text{baru}} = p \cdot R_{\text{lama}} \implies 40 = p \cdot 20 \implies p = 2$$
- **Rata-rata** dipengaruhi oleh perkalian sekaligus pengurangan:
$$\bar{x}_{\text{baru}} = p \cdot \bar{x}_{\text{lama}} - q \implies 75 = 2(45) - q \implies 75 = 90 - q \implies q = 15$$

Maka nilai $2p + q = 2(2) + 15 = 19$.`
    },
    {
      id: 'k10-bab9-q6',
      tipe: 'Konseptual',
      tingkat: 'Mudah',
      pertanyaan: String.raw`Tiga keping uang logam dan sebuah dadu bersisi enam dilempar undi bersama-sama sebanyak satu kali. Banyaknya seluruh titik sampel dalam ruang sampel percobaan tersebut adalah...`,
      pilihan: [
        String.raw`$12$`,
        String.raw`$18$`,
        String.raw`$24$`,
        String.raw`$36$`,
        String.raw`$48$`
      ],
      kunciIndex: 4,
      pembahasan: String.raw`Tiga keping uang logam memiliki $2^3 = 8$ kemungkinan hasil, sedangkan sebuah dadu bersisi enam memiliki $6$ kemungkinan hasil.
Berdasarkan aturan perkalian, banyaknya seluruh titik sampel adalah:
$$n(S) = 8 \times 6 = 48$$`
    },
    {
      id: 'k10-bab9-q7',
      tipe: 'Prosedural',
      tingkat: 'Mudah',
      pertanyaan: String.raw`Di dalam sebuah kotak terdapat $5$ bola merah, $4$ bola biru, dan $3$ bola hijau yang identik ukurannya. Jika diambil satu bola secara acak dari kotak tersebut, peluang terambilnya bola yang BUKAN berwarna biru adalah...`,
      pilihan: [
        String.raw`$\frac{1}{4}$`,
        String.raw`$\frac{1}{3}$`,
        String.raw`$\frac{5}{12}$`,
        String.raw`$\frac{2}{3}$`,
        String.raw`$\frac{3}{4}$`
      ],
      kunciIndex: 3,
      pembahasan: String.raw`Jumlah seluruh bola dalam kotak adalah $n(S) = 5 + 4 + 3 = 12$.
Peluang terambil bola biru adalah $P(B) = \frac{4}{12} = \frac{1}{3}$.
Maka peluang komplemennya (bukan bola biru) adalah:
$$P(B^c) = 1 - P(B) = 1 - \frac{1}{3} = \frac{2}{3}$$`
    },
    {
      id: 'k10-bab9-q8',
      tipe: 'Prosedural',
      tingkat: 'Sedang',
      pertanyaan: String.raw`Dua buah dadu bersisi enam yang setimbang dilempar bersama-sama satu kali. Peluang munculnya mata dadu pertama bilangan prima dan mata dadu kedua faktor dari $6$ adalah...`,
      pilihan: [
        String.raw`$\frac{1}{6}$`,
        String.raw`$\frac{1}{3}$`,
        String.raw`$\frac{5}{12}$`,
        String.raw`$\frac{1}{2}$`,
        String.raw`$\frac{2}{3}$`
      ],
      kunciIndex: 1,
      pembahasan: String.raw`Banyak seluruh titik sampel dua dadu adalah $n(S) = 6 \times 6 = 36$.
- Mata dadu pertama prima: $\{2, 3, 5\}$ ($3$ pilihan).
- Mata dadu kedua faktor dari $6$: $\{1, 2, 3, 6\}$ ($4$ pilihan).

Banyak pasangan titik sampel $(x, y)$ yang memenuhi kedua syarat tersebut adalah $n(A) = 3 \times 4 = 12$.
Peluangnya adalah:
$$P(A) = \frac{12}{36} = \frac{1}{3}$$`
    },
    {
      id: 'k10-bab9-q9',
      tipe: 'Kontekstual',
      tingkat: 'Sedang',
      pertanyaan: String.raw`Peluang seorang atlet panahan mengenai sasaran tepat di lingkaran pusat dalam sekali bidikan adalah $0{,}85$. Jika dalam sesi latihan ia melepaskan $80$ kali bidikan, frekuensi harapan bidikannya MELESET dari lingkaran pusat adalah...`,
      pilihan: [
        String.raw`$8$ kali`,
        String.raw`$10$ kali`,
        String.raw`$12$ kali`,
        String.raw`$15$ kali`,
        String.raw`$68$ kali`
      ],
      kunciIndex: 2,
      pembahasan: String.raw`Peluang mengenai pusat adalah $P(A) = 0{,}85$, sehingga peluang meleset adalah peluang komplemennya:
$$P(A^c) = 1 - 0{,}85 = 0{,}15$$
Untuk $N = 80$ kali bidikan, frekuensi harapan meleset adalah:
$$F_h(A^c) = 0{,}15 \times 80 = 12 \text{ kali}$$`
    },
    {
      id: 'k10-bab9-q10',
      tipe: 'Penalaran',
      tingkat: 'Sulit',
      pertanyaan: String.raw`Empat bilangan bulat positif telah diurutkan dari yang terkecil hingga terbesar: $a, b, c, d$. Diketahui rata-rata keempat bilangan tersebut adalah $8$, mediannya adalah $7{,}5$, dan modusnya tunggal yaitu $7$. Nilai bilangan terbesar ($d$) adalah...`,
      pilihan: [
        String.raw`$10$`,
        String.raw`$11$`,
        String.raw`$12$`,
        String.raw`$13$`,
        String.raw`$14$`
      ],
      kunciIndex: 0,
      pembahasan: String.raw`Terjemahkan ketiga informasi statistik pada data terurut $a \le b \le c \le d$:
1. Rata-rata $= 8 \implies a + b + c + d = 4 \times 8 = 32$.
2. Median $= 7{,}5 \implies \frac{b + c}{2} = 7{,}5 \implies b + c = 15$.
3. Modus tunggal $= 7$: artinya angka $7$ muncul paling sedikit $2$ kali dan lebih sering daripada angka lain.
   - Tidak mungkin $b = c = 7$ karena $b + c = 14 \neq 15$.
   - Tidak mungkin $c = d = 7$ karena $b \le c = 7$ akan membuat $b + c \le 14 < 15$.
   - Maka satu-satunya posisi yang memenuhi adalah $a = b = 7$.

Dari $b = 7$ dan $b + c = 15$, diperoleh $c = 8$.
Substitusikan ke jumlah total:
$$7 + 7 + 8 + d = 32 \implies 22 + d = 32 \implies d = 10$$`
    }
  ],

  rangkuman: [
    {
      judul: 'Ukuran Pemusatan & Rata-Rata Gabungan',
      poin: String.raw`Mean adalah jumlah nilai dibagi banyak data, median adalah nilai tengah data terurut, dan modus adalah nilai dengan frekuensi tertinggi.`,
      rumusKunci: String.raw`\bar{x} = \frac{\sum f_i x_i}{\sum f_i}, \quad \bar{x}_{\text{gab}} = \frac{n_1 \bar{x}_1 + n_2 \bar{x}_2}{n_1 + n_2}`
    },
    {
      judul: 'Jangkauan & Sifat Perubahan Data Linear',
      poin: String.raw`Jangkauan mengukur selisih nilai maksimum dan minimum. Jika setiap data dikali $p > 0$ lalu ditambah $q$, rata-rata ikut dikali $p$ dan ditambah $q$, tetapi jangkauan hanya dikali $p$.`,
      rumusKunci: String.raw`R = x_{\text{maks}} - x_{\text{min}}`
    },
    {
      judul: 'Ruang Sampel dan Peluang Kejadian',
      poin: String.raw`Peluang kejadian $A$ adalah rasio titik sampel $n(A)$ terhadap ruang sampel $n(S)$ dengan nilai berkisar dari $0$ (mustahil) sampai $1$ (pasti).`,
      rumusKunci: String.raw`P(A) = \frac{n(A)}{n(S)}, \quad P(A^c) = 1 - P(A)`
    },
    {
      judul: 'Frekuensi Harapan Percobaan Berulang',
      poin: String.raw`Banyaknya kemunculan kejadian $A$ yang diharapkan dalam $N$ kali percobaan berulang adalah hasil kali peluangnya dengan banyak percobaan.`,
      rumusKunci: String.raw`F_h(A) = P(A) \times N`
    }
  ]
};

export const kelas10Part4 = [bab8, bab9];
