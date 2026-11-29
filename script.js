// DATA JADWAL, KISI-KISI & MATERI (Senin - Jumat, masing-masing 3 pelajaran)
const jadwalUlangan = {
  senin: {
    label: "Senin",
    judul: "Jadwal Hari Senin",
    pelajaran: [
      {
        id: "bindo",
        jam: "06.45 - 08.15",
        mapel: "📖 Bahasa Indonesia (B.Indo)",
        kisi: [
          "PG No. 1: Mengidentifikasi definisi teks (argumentasi, berita, cerita, resensi).",
          "PG No. 2 & 6: Menentukan fakta dan opini.",
          "PG No. 3–4, 22: Pernyataan sesuai atau tidak sesuai dari sebuah teks.",
          "PG No. 5: Mengidentifikasi ciri-ciri teks argumentasi.",
          "PG No. 7: Mengidentifikasi struktur teks argumentasi.",
          "PG No. 8–9: Menentukan kalimat utama & ide pokok.",
          "PG No. 10: Menentukan kata yang tepat dalam kalimat yang rumpang(konjungsi).",
          "PG No. 11, 21, 37: Menentukan makna kata atau kata baku.",
          "PG No. 12–14: Menentukan jenis poster.",
          "PG No. 15–16: Mengidentifikasi ciri-ciri teks berita.",
          "PG No. 17–19, 23–26: Menganalisis unsur ADIKSIMBA.",
          "PG No. 20: Menentukan konjungsi yang terdapat dalam kalimat.",
          "PG No. 27: Mengidentifikasi ciri-ciri cerpen.",
          "PG No. 22 (di urutan bawah): Menganalisis unsur intrinsik cerpen.",
          "PG No. 33: Menganalisis unsur ekstrinsik cerpen (nilai kehidupan).",
          "PG No. 34–35: Menganalisis struktur resensi.",
          "PG No. 38–40: Mengidentifikasi majas (hiperbola, personifikasi, metafora, simile, pleonasme).",
          "Essai No. 1: Menganalisis kalimat fakta & opini dalam teks yang tersedia.",
          "Essai No. 2: Menentukan informasi sesuai poster yang tersedia.",
          "Essai No. 3: Menganalisis unsur ADIKSIMBA.",
          "Essai No. 4: Menganalisis unsur intrinsik dalam teks.",
          "Essai No. 5: Memaparkan salah satu struktur resensi cerpen."
        ],
        materi: [
          {
            topik: "Jenis-Jenis Teks (Argumentasi, Berita, Cerita, Resensi)",
            poin: [
            "1. Teks Argumentasi: Teks yang berisi pendapat penulis disertai alasan, fakta, dan bukti untuk meyakinkan pembaca.",
            "2. Teks Berita: Teks yang menyampaikan informasi tentang suatu peristiwa nyata, aktual, dan faktual.",
            "3. Teks Cerita: Teks yang menceritakan rangkaian peristiwa yang melibatkan tokoh, alur, dan latar.",
            "4. Teks Resensi: Teks yang berisi ulasan atau penilaian terhadap suatu karya, seperti buku, novel, atau film."
            ]
          },
          {
            topik: "Fakta dan Opini",
            poin: [
            "1. Fakta",
            "Fakta adalah pernyataan yang berisi sesuatu yang benar-benar terjadi dan dapat dibuktikan kebenarannya.",
            "Ciri-ciri fakta:",
            "- Dapat dibuktikan kebenarannya.",
            "- Bersifat objektif.",
            "- Berdasarkan data atau kenyataan.",
            "- Tidak dipengaruhi pendapat pribadi.",
            "2. Opini",
            "Opini adalah pernyataan yang berisi pendapat, pandangan, atau pemikiran seseorang terhadap suatu hal dan belum tentu benar bagi semua orang.",
            "Ciri-ciri opini:",
            "- Bersifat subjektif.",
            "- Mengandung pendapat atau penilaian.",
            "- Belum tentu dapat dibuktikan kebenarannya.",
            "- Biasanya menggunakan kata seperti menurut saya, sebaiknya, mungkin, paling bagus, dan sepertinya."
            ]
          },
          {
            topik: "3. Cara Menentukan Pernyataan Sesuai atau Tidak Sesuai",
            poin: [
            "- Baca teks dengan teliti.",
            "- Pahami informasi penting dalam teks.",
            "- Baca setiap pernyataan yang diberikan.",
            "- Cocokkan pernyataan dengan isi teks.",
            "- Tentukan apakah pernyataan tersebut sesuai atau tidak sesuai."
            ]
          },
          {
            topik: "Kalimat Utama dan Ide Pokok",
            poin: [
            "1. Kalimat Utama",
            "Kalimat utama adalah kalimat yang berisi inti pembahasan atau gagasan utama dalam sebuah paragraf. Kalimat utama menjadi dasar pengembangan kalimat-kalimat lainnya.",
            "Ciri-ciri kalimat utama:",
            "- Mengandung inti pembahasan paragraf.",
            "- Bersifat umum.",
            "- Dapat terletak di awal, akhir, atau awal dan akhir paragraf.",
            "- Dijelaskan oleh kalimat penjelas.",
            "2. Ide Pokok",
            "Ide pokok adalah gagasan utama atau inti permasalahan yang dibahas dalam sebuah paragraf. Ide pokok menjadi dasar pengembangan seluruh isi paragraf.",
            "Ciri-ciri ide pokok:",
            "- Berisi inti pembahasan.",
            "- Bersifat umum.",
            "- Dapat ditemukan dengan memahami keseluruhan paragraf.",
            "- Biasanya dinyatakan dalam bentuk singkat dan jelas."
            ]
          },
          {
            topik: "Konjungsi dalam Kalimat Rumpang",
            poin: [
            "Untuk menentukan konjungsi dalam kalimat rumpang, kita harus memahami hubungan antara bagian kalimat sebelum dan sesudah bagian yang kosong.",
            "- Konjungsi Penambahan: dan, serta, lagi pula.",
            "- Konjungsi Pertentangan: tetapi, namun, sedangkan, melainkan.",
            "- Konjungsi Pilihan: atau, maupun.",
            "- Konjungsi Sebab: karena, sebab.",
            "- Konjungsi Akibat: sehingga, maka, akibatnya.",
            "- Konjungsi Tujuan: agar, supaya, untuk.",
            "- Konjungsi Waktu: ketika, saat, sebelum, sesudah, setelah.",
            "- Konjungsi Syarat: jika, apabila, asalkan.",
            "- Konjungsi Konsesif: meskipun, walaupun, biarpun.",
            "- Konjungsi Perbandingan: seperti, daripada, sebagaimana.",
            "- Konjungsi Urutan: kemudian, lalu, selanjutnya.",
            "- Konjungsi Penegasan: bahkan, apalagi, yaitu, yakni.",
            "- Konjungsi Simpulan: jadi, dengan demikian, oleh karena itu.",
            "- Konjungsi Penjelasan: bahwa, yakni, yaitu."
            ]
          },
          {
            topik: "Makna Kata dan Kata Baku",
            poin: [
            "1. Makna Kata",
            "Makna Kata adalah arti atau maksud dari suatu kata.",
            "Contoh:",
            "- Abadi: kekal.",
            "- Cermat: teliti.",
            "- Kendala: hambatan.",
            "- Dampak: pengaruh.",
            "- Produktif: menghasilkan sesuatu.",
            "- Prioritas: hal yang diutamakan.",
            "- Inovasi: pembaruan.",
            "- Kontribusi: sumbangan.",
            "2. Kata Baku",
            "Kata Baku adalah kata yang penulisannya sesuai dengan aturan bahasa Indonesia dan KBBI.",
            "Contoh kata baku dan tidak baku:",
            "- Aktivitas (baku) – Aktifitas (tidak baku).",
            "- Apotek (baku) – Apotik (tidak baku).",
            "- Risiko (baku) – Resiko (tidak baku).",
            "- Nasihat (baku) – Nasehat (tidak baku).",
            "- Ijazah (baku) – Ijasah (tidak baku).",
            "- Praktik (baku) – Praktek (tidak baku).",
            "- Izin (baku) – Ijin (tidak baku).",
            "- Sekadar (baku) – Sekedar (tidak baku).",
            "- Analisis (baku) – Analisa (tidak baku).",
            "- Zaman (baku) – Jaman (tidak baku)."
            ]
          },
          {
            topik: "Poster dan Jenis-Jenisnya",
            poin: [
            "Poster adalah media publikasi yang berisi gambar dan tulisan untuk menyampaikan informasi, ajakan, atau pesan kepada masyarakat.",
            "Jenis-Jenis Poster:",
            "1. Poster Niaga: Poster yang bertujuan menawarkan atau mempromosikan barang dan jasa.",
            "2. Poster Pendidikan: Poster yang berisi informasi atau ajakan dalam bidang pendidikan.",
            "3. Poster Layanan Masyarakat: Poster yang berisi imbauan atau ajakan untuk kepentingan masyarakat.",
            "4. Poster Kegiatan: Poster yang memberikan informasi tentang suatu kegiatan atau acara.",
            "5. Poster Propaganda: Poster yang bertujuan memengaruhi pendapat atau pandangan seseorang.",
            "6. Poster Kampanye: Poster yang bertujuan mengajak masyarakat mendukung suatu pihak atau program.",
            "7. Poster Lingkungan: Poster yang berisi ajakan untuk menjaga dan melestarikan lingkungan.",
            "8. Poster Kesehatan: Poster yang berisi informasi dan ajakan untuk menjaga kesehatan."
            ]
          },
          {
            topik: "Ciri-Ciri Teks Berita",
            poin: [
            "- Faktual: Berdasarkan kenyataan atau fakta.",
            "- Aktual: Berisi informasi terbaru atau sedang terjadi.",
            "- Objektif: Tidak memihak atau berdasarkan pendapat pribadi.",
            "- Sistematis: Disusun secara teratur dan jelas.",
            "- Informatif: Memberikan informasi kepada pembaca.",
            "- Menggunakan bahasa baku: Menggunakan bahasa yang sesuai dengan kaidah bahasa Indonesia.",
            "- Menarik: Informasi disampaikan agar menarik perhatian pembaca."
            ]
          },
          {
            topik: "Unsur ADIKSIMBA",
            poin: [
            "A (Apa): Menjelaskan peristiwa yang terjadi.",
            "DI (Di mana): Menjelaskan tempat terjadinya peristiwa.",
            "K (Kapan): Menjelaskan waktu terjadinya peristiwa.",
            "SI (Siapa): Menjelaskan orang yang terlibat dalam peristiwa.",
            "M (Mengapa): Menjelaskan alasan atau penyebab terjadinya peristiwa.",
            "BA (Bagaimana): Menjelaskan proses atau kronologi terjadinya peristiwa."
            ]
          },
          {
            topik: "Ciri-Ciri Cerpen",
            poin: [
            "- Ceritanya fiktif.",
            "- Berfokus pada satu aspek cerita sehingga menimbulkan kesan tunggal.",
            "- Mengungkapkan masalah yang terbatas pada hal-hal penting saja.",
            "- Penokohannya sederhana.",
            "- Tidak menggambarkan seluruh kisah semula tokoh.",
            "- Jumlah katanya pendek atau singkat (500–10.000 kata)."
            ]
          },
          {
            topik: "Unsur Intrinsik Cerpen",
            poin: [
            "- Tema: ide pokok yang mendasari suatu cerita.",
            "- Alur: susunan peristiwa atau kejadian yang membentuk sebuah cerita (alur maju, mundur, atau campuran). Tahapan peristiwa: (1) Pendahuluan/orientasi, (2) Komplikasi/munculnya masalah, (3) Klimaks/puncaknya masalah, (4) Resolusi/penyelesaian masalah.",
            "- Tokoh: pelaku dalam cerita, terdapat pada tokoh utama dan tokoh tambahan.",
            "- Penokohan: cara pengarang menggambarkan dan mengembangkan karakter/sifat tokoh.",
            "- Latar / Setting: tempat (di rumah, di sekolah, di hutan), waktu (pagi, tahun, tanggal), dan suasana (mencekam, kecewa, sedih) berlangsungnya kejadian dalam cerita.",
            "- Sudut Pandang: posisi pengarang dalam membawakan cerita. Terdiri atas sudut pandang orang pertama (aku, saya, kita -> pelaku utama atau pelaku sampingan) dan orang ketiga (dia, ia, mereka, nama tokoh -> serba tahu atau pengamat).",
            "- Gaya Bahasa: penggunaan pilihan kata untuk mengungkapkan perasaan atau pikiran dengan tujuan memberikan efek pada para pembaca.",
            "- Amanat: pesan yang ingin disampaikan pengarang kepada pembacanya."
            ]
          },
          {
            topik: "Struktur Resensi",
            poin: [
            "- Identitas: Berisi judul, penulis, penerbit, tahun terbit, dan jumlah halaman.",
            "- Orientasi: Berisi pengenalan atau gambaran umum karya.",
            "- Sinopsis: Berisi ringkasan isi cerita.",
            "- Analisis: Berisi pembahasan kelebihan dan kekurangan karya.",
            "- Evaluasi: Berisi penilaian terhadap karya.",
            "- Kesimpulan: Berisi pendapat akhir atau rekomendasi terhadap karya."
            ]
          },
          {
            topik: "Majas dan Contohnya",
            poin: [
            "Majas adalah gaya bahasa yang digunakan untuk membuat kalimat lebih menarik.",
            "1. Hiperbola: Gaya bahasa yang melebih-lebihkan sesuatu. Contoh: Tangisannya membanjiri seluruh rumah.",
            "2. Personifikasi: Gaya bahasa yang menggambarkan benda mati seolah-olah hidup seperti manusia. Contoh: Angin berbisik di telingaku.",
            "3. Metafora: Gaya bahasa yang membandingkan dua hal secara langsung. Contoh: Dia adalah bintang kelas.",
            "4. Simile: Gaya bahasa yang membandingkan dua hal menggunakan kata seperti, bagai, atau laksana. Contoh: Wajahnya cantik seperti bunga.",
            "5. Pleonasme: Gaya bahasa yang menggunakan kata berlebihan. Contoh: Dia naik ke atas tangga."
            ]
          }
        ]
      },
      {
        id: "pai",
        jam: "08.15 - 09.45",
        mapel: "🕌 PAI",
        kisi: [
          "BAB 1 (1–4): Pengertian & ciri ulul albab, melengkapi & mengartikan penggalan QS. Ali Imran 190–191, serta makna hadits berpikir kritis & mencintai IPTEK.",
          "BAB 2 (5–8): Balasan syukur dalam QS. Ibrahim: 7, hukum mengingkari janji maksiat & janji kepada Allah, hadits menjaga lisan, serta macam-macam aib, hadits menutup aib, & tujuan bolehnya membuka aib.",
          "BAB 3 (8–12): Mengartikan & memaknai QS. Al-Maidah 90–91, macam-macam bullying, macam-macam tawuran, serta alasan Islam melarang judi.",
          "BAB 4 (13–17): Pengertian dakwah, khutbah, & tabligh, ayat perintah berdakwah, contoh khutbah, rukun khutbah, serta perintah diam saat khutbah Jumat.",
          "BAB 5 (18–20): Ulama pewaris para nabi, ulama pencetus Resolusi Jihad, & hikmah mempelajari ulama Indonesia.",
          "Tajwid: Hukum nun mati/tanwin, qalqalah, ghunnah, mad thabi'i, mad wajib muttashil, & mad 'aridh lissukun."
        ],
        materi: [
          {
            topik: "BAB 1: Ulul Albab, QS. Ali Imran 190–191 & IPTEK",
            poin: [
              "- Ulul albab: Cendekiawan berakal sehat & berhati bersih yang merenungi ciptaan Allah, berdzikir, berpikir kritis, & mengamalkan ilmu.",
              {
                teks: "- QS. Ali Imran 190–191: Penciptaan langit & bumi serta pergantian malam & siang jadi tanda kebesaran Allah bagi orang berakal yang mengingat-Nya sambil berdiri, duduk, atau berbaring, sadar semua tak sia-sia, & memohon perlindungan dari azab neraka.",
                gambar: "img/al-imran.png"
              },
              "- Makna hadits berpikir kritis & IPTEK: Menggali ilmu & teknologi secara kritis untuk kemaslahatan dan mendekatkan diri kepada Allah."
            ]
          },
          {
            topik: "BAB 2: Syukur, Janji, Menjaga Lisan & Aib",
            poin: [
              {
                teks: "- QS. Ibrahim: 7: Bersyukur membuat nikmat ditambah; kufur nikmat mendatangkan azab pedih.",
                gambar: "img/ibrahim.png"
              },
              "- Janji: Janji kepada Allah wajib ditepati; janji maksiat wajib dibatalkan karena tak ada ketaatan dalam maksiat.",
              {
                teks: "- Hadits menjaga lisan: Beriman kepada Allah & hari akhir berarti berkata baik atau diam; hindari ghibah, dusta, & menyakiti.",
                gambar: "img/hadist_lisan.png"
              },
              "- Aib: Aib lahir & batin; hadits menganjurkan menutup aib sesama muslim, kecuali ada tujuan syar'i (kesaksian hukum, melapor kejahatan, atau peringatan bahaya)."
            ]
          },
          {
            topik: "BAB 3: QS. Al-Maidah 90–91, Bullying, Tawuran & Judi",
            poin: [
              {
                teks: "- QS. Al-Maidah 90–91: Khamr, judi, berkorban untuk berhala, & mengundi nasib adalah perbuatan keji/setan; jauhilah agar beruntung karena memicu permusuhan, kebencian, serta menghalangi dzikir & shalat.",
                gambar: "img/al-maidah.png"
              },
              "- Bullying: Fisik, verbal, sosial/relasional, & cyberbullying.",
              "- Tawuran: Antar-pelajar, antar-warga, atau bentrokan kelompok yang merugikan.",
              "- Alasan larangan judi: Unsur spekulasi merugikan (maisir), memicu permusuhan/kecanduan, & memakan harta secara batil."
            ]
          },
          {
            topik: "BAB 4: Dakwah, Khutbah, Tabligh & Khutbah Jumat",
            poin: [
              "- Pengertian: Dakwah = mengajak ke jalan Islam; Khutbah = ceramah berukun (seperti khutbah Jumat); Tabligh = menyampaikan ajaran Islam.",
              "- Ayat perintah dakwah: Antara lain QS. An-Nahl: 125 (hikmah, mau'izhah hasanah, & berdiskusi baik) dan QS. Ali Imran: 104.",
              "- Rukun khutbah Jumat: Hamdalah, shalawat, wasiat takwa, ayat Al-Qur'an, & doa untuk kaum mukminin.",
              "- Diam saat khutbah: Wajib mendengarkan dengan khidmat dan tidak berbicara/bermain saat khatib berkhutbah."
            ]
          },
          {
            topik: "BAB 5: Ulama & Resolusi Jihad",
            poin: [
              "- Ulama pewaris nabi: Penerus keilmuan, bimbingan umat, & dakwah para nabi.",
              "- Resolusi Jihad: Seruan KH. Hasyim Asy'ari & ulama NU (22 Oktober 1945) untuk mempertahankan kemerdekaan Indonesia melawan penjajah.",
              "- Hikmah mempelajari ulama Indonesia: Meneladani keikhlasan, cinta tanah air, moderasi, & peran perjuangannya."
            ]
          },
          {
            topik: "Tajwid: Hukum Bacaan Dasar",
            poin: [
              "- Nun mati/tanwin: Idzhar halqi, idgham bighunnah, idgham bilaghunnah, iqlab, & ikhfa haqiqi.",
              "- Qalqalah: Pantulan huruf ب ج د ط ق sukun (sughra di tengah, kubra di waqaf).",
              "- Ghunnah: Dengung pada mim/nun bertasydid (مّ / نّ) selama 2 harakat.",
              "- Mad thabi'i (2 harakat), mad wajib muttashil (4–5 harakat dalam 1 kata), & mad 'aridh lissukun (2, 4, atau 6 harakat saat waqaf)."
            ]
          }
        ]
      },
      {
        id: "ppj",
        jam: "10.00 - 11.30",
        mapel: "🌐 Perencanaan & Pengalamatan Jaringan (PPJ)",
        kisi: [
          "Topologi jaringan, arsitektur jaringan (Two-tier, Three-tier, P2P, Client/Server, SDN), dan perhitungan kebutuhan kabel/port.",
          "Kebutuhan teknis jaringan dan aspek pertimbangan pengguna.",
          "Model OSI (7 Layer) vs TCP/IP (4 Layer) beserta protokol di tiap layernya.",
          "Header IPv4, Konsep pengalamatan IPv4, Kelas IP (A, B, C, D, E), Net ID & Host ID.",
          "Subnetting IPv4 (CIDR / Netmask, Network Address, Broadcast Address, Range IP).",
          "Konfigurasi perangkat dasar (CLI, Console, VLAN, Telnet, dan SSH)."
        ],
        materi: [
          {
            topik: "1. Desain & Topologi Jaringan",
            isi: "Topologi jaringan adalah rancangan tata letak/logis jaringan. Jenisnya: Point-to-Point, Bus, Ring, Star, Mesh, Tree, dan Hybrid. Perhitungan jumlah kabel pada Topologi Mesh menggunakan rumus: n(n-1)/2. Selain itu, terdapat perhitungan port I/O atau interface card yang dibutuhkan pada perangkat."
          },
          {
            topik: "2. Arsitektur Jaringan",
            isi: "Komponen arsitektur mencakup topologi, perangkat jaringan, protokol acuan, dan media transmisi. Tipe arsitektur meliputi Peer-to-Peer (P2P), Client/Server, Hybrid, Cloud-based, dan Software-Defined Networking (SDN). Desain arsitektur jaringan terbagi menjadi dua jenis utama: Flat/Two-tier network architecture (Access Layer & Distribution/Collapse Core Layer) dan Three-tier network architecture (Access Layer, Distribution Layer, dan Core Layer/Backbone)."
          },
          {
            topik: "3. Kebutuhan Teknis Jaringan",
            isi: "Aspek kebutuhan pengguna meliputi: identifikasi profil pengguna, analisis beban kerja, pertimbangan bandwidth, tingkat keamanan (security), reabilitas (keandalan), kebutuhan mobilitas (jarak jauh), skalabilitas (kemudahan pengembangan), dan kesesuaian dengan infrastruktur terkini."
          },
          {
            topik: "4. Protokol, Model OSI & TCP/IP",
            isi: "Protokol adalah aturan komunikasi data. Model OSI terdiri dari 7 layer (Application, Presentation, Session, Transport, Network, Data Link, Physical) yang diringkas menjadi 4 layer pada TCP/IP (Application Layer, Transport Layer, Internet/Network Layer, Network Access Layer). Masing-masing layer memiliki protokol spesifik seperti HTTP, FTP, TCP, UDP, IPv4, IPv6, Ethernet, dll."
          },
          {
            topik: "5. Header IPv4",
            isi: "Header IPv4 adalah struktur data di awal paket data IP yang mencakup field seperti Version, IHL, ToS, Total Length, Identification, Flags, Fragment Offset, TTL, Protocol, Header Checksum, Source & Destination Address, IP Option, dan Padding."
          },
          {
            topik: "6. Kelas IP, Net ID & Host ID",
            isi: "Pembagian kelas IPv4: Kelas A (0-127), Kelas B (128-191), Kelas C (192-223), Kelas D (224-239), dan Kelas E (240-255). Net ID dan Host ID dibedakan berdasarkan format oktet (misal Kelas C: N.N.N.H dengan netmask 255.255.255.0)."
          },
          {
            topik: "7. Subnetting & Perhitungan IP",
            isi: "Subnetting menggunakan notasi CIDR (prefix) untuk memecah network. Perhitungan mencakup penentuan netmask, Total IP (2^(32-CIDR)), jumlah host usable, Network Address (bit host = 0), Broadcast Address (bit host = 255), serta range IP."
          },
          {
            topik: "8. Konfigurasi Perangkat (CLI / Terminal)",
            isi: "Konfigurasi dasar perangkat jaringan meliputi pengaturan Line Console, pembuatan Password, konfigurasi IP Address pada VLAN (misal VLAN 1), pengaturan VTY (Telnet/SSH), pembuatan banner motd, serta konfigurasi SSH (ip domain-name, crypto key generate rsa, transport input ssh)."
          }
        ]
      }
    ]
  },
  selasa: {
    label: "Selasa",
    judul: "Jadwal Hari Selasa",
    pelajaran: [
      {
        id: "mtk",
        jam: "06.45 - 08.15",
        mapel: "📐 Matematika (MTK)",
        kisi: [
          "1. Nilai ulangan harian matematika dari 12 orang siswa adalah 6, 8, 7, 9, 6, 7, 8, 5, 7, 9, 6, dan 8. Tentukan nilai rata-rata dari data tersebut.",
          "2. Tentukan median dari data berikut: 6, 9, 7, 8, 5, 7, 6, 8, 9, 7, 6, 8, 7, 5.",
          "3. Dari data 4, 7, 8, 7, 6, 9, 7, 5, 8, 7 dapat disimpulkan hubungan antara mean, median, dan modus. Tentukan mean, median, serta modusnya, kemudian bandingkan ketiganya.",
          {
            teks: "4. Nilai rata-rata dari data berkelompok pada tabel berikut adalah:",
            gambar: "img/mtk-soal4.png"
          },
          {
            teks: "5. Tentukan median dari data berkelompok pada tabel berikut:",
            gambar: "img/mtk-soal5.png"
          },
          {
            teks: "6. Perhatikan data histogram berikut. Batas kelas dan frekuensinya disajikan dalam tabel. Tentukan kuartil atas (Q₃).",
            gambar: "img/mtk-soal6.png"
          },
          "7. Berdasarkan data histogram pada soal nomor 6, tentukan kuartil bawah (Q₁).",
          "8. Berdasarkan data histogram pada soal nomor 6, tentukan desil ke-4 (D₄).",
          {
            teks: "9. Perhatikan tabel berikut. Tentukan persentil ke-75 (P₇₅) dari data berkelompok tersebut:",
            gambar: "img/mtk-soal9.png"
          },
          {
            teks: "10. Tentukan jangkauan data dari tabel distribusi frekuensi berikut:",
            gambar: "img/mtk-soal10.png"
          },
          "11. Hitung nilai dari ₈P₂.",
          "12. Hitung nilai dari ₈C₃.",
          "13. Rani memiliki 4 baju tangan panjang, 3 dress, dan 5 baju tangan pendek. Berapa banyak pilihan baju yang dapat dipilih Rani jika ia hanya memilih satu baju?",
          "14. Dari angka 2, 3, 4, 5, 6, 7, dan 8 akan dibentuk bilangan ratusan ganjil tanpa pengulangan angka. Berapa banyak bilangan yang dapat dibentuk?",
          "15. Tentukan banyak susunan huruf berbeda yang dapat dibentuk dari seluruh huruf pada kata MATEMATIKA.",
          "16. Seorang siswa diminta mengerjakan 8 soal dari 13 soal yang tersedia. Jika soal nomor 1 dan 2 wajib dikerjakan, berapa banyak pilihan soal yang dapat diambil?",
          "17. Sebanyak 7 orang anggota organisasi akan duduk mengelilingi sebuah meja bundar. Berapa banyak susunan tempat duduk yang berbeda?",
          "18. Tiga keping uang logam dilempar secara bersamaan. Tentukan peluang muncul paling sedikit dua sisi gambar.",
          "19. Dua buah dadu dilempar bersama-sama. Tentukan peluang hasil kali kedua mata dadu sama dengan 18.",
          "20. Dari satu set kartu bridge (52 kartu) diambil satu kartu secara acak. Tentukan peluang terambil kartu bergambar (J, Q, atau K) berwarna hitam.",
          "21. Diketahui f(x) = 2x² + 3x − 4 dan g(x) = x² − 5x + 6. Tentukan (f + g)(x).",
          "22. Diketahui f(x) = x² − 4x + 2 dan g(x) = 2x + 3. Tentukan nilai (f × g)(2).",
          "23. Diketahui f(x) = 3x² − 2x + 5 dan g(x) = x − 2. Tentukan nilai (fg)(3).",
          "24. Diketahui f(x) = 5x − 4 dan g(x) = 3x + 2. Tentukan (g ∘ f)(x).",
          "25. Diketahui f(x) = 2x − 1, g(x) = x + 3, dan h(x) = x² − 2x + 4. Tentukan (g ∘ h ∘ f)(x).",
          "26. Diketahui f(x) = x² + 2x − 3 dan g(x) = 2x + 5. Tentukan nilai (g ∘ f)(−2).",
          "27. Diketahui f(x) = x² − 3x + 1, g(x) = 3x + 7, dan h(x) = 2x + 3.",
          "28. Diketahui f(x) = 2x + 6 dan g(x) = 3x − 9. Tentukan (g ∘ f)⁻¹(x).",
          "29. Diketahui f(x) = 4x + 1 dan g(x) = 2x − 5. Tentukan (f ∘ g)⁻¹(x).",
          "30. Diketahui f(x) = (3x + 2) / (2x − 3) dan g(x) = 2x + 6. Tentukan nilai (f ∘ g)⁻¹(x).",
          {
            teks: "31. Perhatikan data pengukuran berat badan sekumpulan kambing berikut. Sajikan data tersebut dalam bentuk tabel distribusi frekuensi, kemudian hitung rata-rata berat badan kambing.",
            gambar: "img/mtk-soal31.png"
          },
          "32. Kelas XI akan mengirimkan perwakilan untuk mengikuti lomba cerdas cermat. Tim yang dibentuk terdiri atas 2 siswa perempuan dan 3 siswa laki-laki. Jika terdapat 8 siswa perempuan dan 7 siswa laki-laki yang dapat dipilih, tentukan banyak cara membentuk tim tersebut.",
          "33. Dua buah koin dan 1 buah dadu dilempar secara bersamaan. Tentukan peluang muncul minimal 1 gambar pada koin dan bilangan ganjil pada dadu!",
          "34. Diketahui f(x) = 3x + 5, g(x) = x² − 3x + 6, dan h(x) = 2x + 4. Tentukan (h ∘ g ∘ f)(x)!",
          "35. Diketahui f(x) = 3x − 6 dan g(x) = (2x + 5) / (x − 1). Tentukan (g ∘ f)⁻¹(x)."
        ],
        materi: []
      },
      {
        id: "ppkn",
        jam: "08.15 - 09.45",
        mapel: "⚖️ PPKn",
        kisi: [
          "Essai",
          "1. Urutan pemberlakuan konstitusi (1945–sekarang) beserta rentang waktunya.",
          "2. Pengertian nilai dasar, instrumental, dan praksis beserta contoh penerapannya.",
          "3. Perubahan atau hasil penting amandemen UUD NRI Tahun 1945 (1, 2, 3, 4).",
          "4. Perbedaan sistem pemerintahan presidensial dan parlementer.",
          "5. Keterkaitan sila ke-4 dan ke-5 dalam pengambilan keputusan beserta contoh penerapannya."
        ],
        materi: [
          {
            topik: "1. Urutan Pemberlakuan Konstitusi (1945–Sekarang)",
            poin: [
              "- UUD NRI 1945 (awal/Orde Lama): 18 Agt 1945 – 27 Des 1949.",
              "- Konstitusi RIS (negara serikat): 27 Des 1949 – 17 Agt 1950.",
              "- UUDS 1950 (demokrasi liberal): 17 Agt 1950 – 5 Jul 1959.",
              "- UUD NRI 1945 (Dekrit 5 Jul 1959–sekarang): Berlaku kembali sejak 5 Jul 1959 hingga kini (melewati Orde Lama, Orde Baru, & Reformasi/amandemen)."
            ]
          },
          {
            topik: "2. Nilai Dasar, Instrumental & Praksis",
            poin: [
              "- Nilai dasar: Hakikat nilai Pancasila yang tetap/abstrak (contoh: pengakuan martabat manusia & kebebasan beragama).",
              "- Nilai instrumental: Penjabaran nilai dasar dalam aturan/kebijakan (contoh: UU Perlindungan Anak atau peraturan perundang-undangan).",
              "- Nilai praksis: Pelaksanaan nyata sehari-hari (contoh: adil membagi tugas kelompok, menghormati teman beda agama, & musyawarah kelas)."
            ]
          },
          {
            topik: "3. Hasil Penting Amandemen UUD 1945 (1–4)",
            poin: [
              "- Amandemen 1 (1999): Batas masa jabatan presiden (maks. 2 periode) & penguatan fungsi legislasi DPR.",
              "- Amandemen 2 (2000): Penegasan otonomi daerah, penguatan DPR, & bab khusus HAM.",
              "- Amandemen 3 (2001): Penegasan NKRI, perubahan lembaga negara (DPD & MK), serta pemilu presiden/wakil presiden langsung.",
              "- Amandemen 4 (2002): Aturan pemilu putaran kedua, penghapusan DPA, serta penegasan anggaran pendidikan & ekonomi kerakyatan."
            ]
          },
          {
            topik: "4. Sistem Presidensial vs Parlementer",
            poin: [
              "- Kepala negara & pemerintahan: Presidensial menyatu di presiden; Parlementer terpisah (kepala negara vs perdana menteri).",
              "- Hubungan eksekutif & legislatif: Presidensial terpisah & masa jabatan relatif tetap; Parlementer kabinet bertanggung jawab ke parlemen & bisa jatuh lewat mosi tidak percaya."
            ]
          },
          {
            topik: "5. Keterkaitan Sila ke-4 & ke-5",
            poin: [
              "- Keterkaitan: Musyawarah mufakat (sila ke-4) memberi ruang suara setara agar keputusan adil & mendukung kesejahteraan bersama (sila ke-5).",
              "- Contoh: Rapat kelas/OSIS menentukan kas atau kegiatan dengan mendengarkan semua pendapat lalu diputuskan secara adil bagi seluruh anggota."
            ]
          }
        ]
      },
      {
        "id": "pkpj",
        "jam": "10.00 - 11.30",
        "mapel": "🖧 Pemasangan & Konfigurasi Perangkat Jaringan (PKPJ)",
        "kisi": [
          "Jenis dan slot kartu jaringan (NIC) serta standar kecepatan Ethernet.",
          "Model, fungsi, dan spesifikasi hardware server.",
          "Perbedaan dan cara kerja Hub, Switch, dan Router.",
          "Infrastruktur NOC, rak server, manajemen kabel, dan pemasangan server ke rak.",
          "Konsep VLAN, cara kerja switch (MAC address table & ARP), Cisco Catalyst, VLAN ID, dan tipe VLAN.",
          "VTP, trunking & VLAN tagging, inter-VLAN routing (SVI & router subinterface), serta Access Control List (ACL)."
        ],
        "materi": [
          {
            "topik": "Kartu Jaringan (Network Interface Card / NIC)",
            "isi": "NIC menghubungkan komputer ke jaringan pada physical layer (OSI). Jenisnya meliputi NIC internal (slot ISA, EISA, PCI, dan PCIe dengan prefix x1 hingga x32), NIC terintegrasi di motherboard, dan NIC eksternal (USB/port lain). Standar Ethernet mencakup Ethernet (10 Mbps), Fast Ethernet (10/100 Mbps), Gigabit Ethernet (10/100/1000 Mbps), hingga Terabit Ethernet."
          },
          {
            "topik": "Model Server & Hardware",
            "isi": "Server melayani permintaan komputer klien dalam jaringan (seperti web, file, database, atau firewall) dengan spesifikasi tinggi. Model fisiknya terbagi menjadi model menara (tower) dan rak (rack). Kinerja server dipengaruhi oleh hardware seperti motherboard, prosesor, memori/RAM, storage, dan NIC/LAN card."
          },
          {
            "topik": "Hub, Switch, dan Router",
            "isi": "Hub bekerja di physical layer dengan metode broadcast sehingga rawan collision dan membagi bandwidth ke port aktif. Switch bekerja di data link layer menggunakan MAC address dan switching table agar pengiriman data lebih terarah dan minim collision. Router menghubungkan dua atau lebih jaringan berbeda (gateway) menggunakan alamat IP serta memiliki fitur routing dan firewall."
          },
          {
            "topik": "Infrastruktur NOC, Rak Server & Manajemen Kabel",
            "isi": "NOC (Network Operating Center) adalah ruang pusat pemantauan, pengaturan, dan keamanan jaringan yang dilengkapi pendingin, catu daya stabil, dan kontrol akses. Rak server (terbuka/open-frame, tertutup/enclosure, dan rak tembok/wall-mount) merapikan perangkat dengan satuan tinggi rackmount (1U = 1,75 inci). Manajemen kabel menggunakan duct kabel (cable trunking/industrial trunking/floor duct), baki kabel (solid bottom, perforated tray, ladder tray, wiremesh tray), dan klem kabel untuk kerapian, keamanan, serta K3LH. Pemasangan server ke rak dilakukan bertahap mulai dari desain/kesiapan NOC & rak, pengecekan kompatibilitas/rel, pemasangan rel dan anti-tip, pemasangan bodi server, hingga penguncian, pengaturan kabel, dan uji jalur rel."
          },
          {
            "topik": "Konsep VLAN, Cara Kerja Switch & Tipe VLAN",
            "isi": "VLAN (Virtual Local Area Network) membagi jaringan fisik menjadi segmen-segmen jaringan virtual sehingga broadcast lebih terkelola, keamanan meningkat, dan manajemen lebih rapi. Transmisi data dapat berupa unicast, anycast, broadcast, dan multicast, sedangkan broadcast storm dapat memicu jaringan down. Switch mempelajari dan menyimpan pasangan port serta MAC address (MAC learning) dengan batas waktu tertentu (aging) serta memakai ARP. Perangkat seperti Cisco Catalyst memiliki berbagai lini sesuai kebutuhan, dengan VLAN ID terbagi menjadi Normal Range (1–1005) dan Extended Range (1006–4094). Tipe VLAN mencakup VLAN Default, VLAN Data, VLAN Voice (prioritas trafik suara/VoIP), VLAN Native (penentu trafik untagged pada trunk, umumnya VLAN default/ID 1), dan VLAN Management (jalur akses manajemen seperti telnet/SSH)."
          },
          {
            "topik": "VTP, Trunking & VLAN Tagging",
            "isi": "VTP (Virtual Trunking Protocol) mengatur dan mendistribusikan konfigurasi VLAN antar switch dengan parameter VTP Mode (server, client, transparent), VTP Domain, dan VTP Pruning (menyaring/menghemat trafik broadcast & multicast untuk VLAN yang tidak terdaftar di switch tujuan). Trunking menyediakan jalur komunikasi berkecepatan tinggi untuk banyak VLAN pada satu link, dan VLAN Tagging menyisipkan tag VLAN ID pada header frame agar port/interface tujuan dapat dikenali (termasuk mode seperti access dan trunk)."
          },
          {
            "topik": "Inter-VLAN Routing & Access Control List (ACL)",
            "isi": "Inter-VLAN routing memungkinkan komunikasi antar-VLAN yang berbeda menggunakan perangkat routing/layer 3, baik melalui router (misalnya metode subinterface) maupun switch layer 3 menggunakan Switch Virtual Interface (SVI). Access Control List (ACL) merupakan aturan penyaringan dan manajemen trafik data pada router/switch dengan kondisi allow (diizinkan) dan deny (ditolak), serta dapat diterapkan berdasarkan arah interface seperti inbound (paket yang masuk ke interface)."
          }
        ]
      }
    ]
  },
  rabu: {
    label: "Rabu",
    judul: "Jadwal Hari Rabu",
    pelajaran: [
      {
        id: "bahasa-inggris",
        jam: "06.45 - 08.15",
        mapel: "🇬🇧 Bahasa Inggris",
        kisi: [
          "Purpose of Social Media Posts serta pembedaan informasi Explicit dan Implicit.",
          "English Idioms (Ungkapan khusus dan maknanya).",
          "Adjective, Adjective Phrase, dan Adjective Clause beserta struktur dan contohnya.",
          "Vocabulary seputar Taste (Rasa, tekstur, dan kualitas makanan)."
        ],
        materi: [
          {
            topik: "1. Purpose of Social Media Posts & Information Types",
            isi: "Tujuan postingan media sosial meliputi: berbagi informasi, berbagi ide, berkomunikasi & terhubung dengan orang lain, berbagi pengetahuan, memberikan inspirasi & motivasi, promosi/jualan, ekspresi diri (hobi/aktivitas), serta hiburan. Selain itu, informasi dalam postingan dibagi menjadi dua: Explicit Information (informasi yang tertulis jelas dan langsung dinyatakan dalam teks/caption tanpa perlu berasumsi) dan Implicit Information (informasi yang tidak tertulis secara langsung, melainkan harus dipahami maknanya melalui kesimpulan sederhana)."
          },
          {
            topik: "2. English Idioms (Ungkapan Khusus)",
            isi: "Idiom adalah ungkapan dalam Bahasa Inggris yang memiliki arti khusus dan tidak bisa diterjemahkan secara harfiah kata per kata agar percakapan terdengar lebih alami dan ekspresif. Contoh idiom meliputi: 'A blessing in disguise' (hal baik yang awalnya terlihat buruk), 'Beat around the bush' (menghindari pembahasan karena tidak nyaman), 'Break a leg' (semoga beruntung), 'Hit the sack' (tidur), 'Under the weather' (sakit), hingga 'Time flies when you're having fun' (waktu berlalu sangat cepat saat bersenang-senang)."
          },
          {
            topik: "3. Adjective, Adjective Phrase, dan Adjective Clause",
            isi: "Ketiganya berfungsi untuk memodifikasi noun (kata benda) atau pronoun (kata ganti), tetapi dengan struktur berbeda: (1) Adjective adalah kata sifat tunggal (contoh: 'a beautiful dress'), (2) Adjective Phrase adalah kelompok kata yang bertindak sebagai kata sifat tanpa subjek dan predikat finite (contoh: 'a dress full of colors'), dan (3) Adjective Clause adalah kelompok kata yang mengandung subjek serta verb/predikat, biasanya diawali dengan who, whom, whose, which, that, where, atau when (contoh: 'a dress that is full of colors')."
          },
          {
            topik: "4. Vocabulary: Taste (Rasa & Kualitas Makanan)",
            isi: "Kosakata untuk mendeskripsikan rasa dan makanan mencakup: Appetizing (mengugah selera), Bitter (pahit), Bland (hambar/lunak), Creamy (mengandung banyak susu), Delicious / Delectable / Yummy (lezat/enak), Flavorful (kaya rasa), Nauseating (memuakkan), Palatable (enak), Peppery / Spicy (pedas), Refreshing (menyegarkan), Ripe (matang), Rotten / Spoiled / Stale (busuk/basi), Savory (sedap), Sour (asam), Sugary (mengandung gula), Sweet (manis), Tanggy (rasa tajam), dan Tasteless (hambar/tawar)."
          }
        ]
      },
      {
        id: "pjok",
        jam: "08.15 - 09.45",
        mapel: "🏃 Pendidikan Jasmani, Olahraga, dan Kesehatan (PJOK)",
        kisi: [
          "Perkembangan keterampilan gerak: observasi/penguasaan gerak dan 4 level keterampilan gerak (pre-control, control, utilization, proficiency).",
          "Mengoptimalkan keterampilan gerak, jurnal refleksi latihan, analisis evaluasi/umpan balik, perbaikan gerak, dan siklus pengembangan latihan.",
          "Menyempurnakan pengambilan keputusan: memahami situasi permainan, mengantisipasi/memprediksi aksi lawan, merencanakan counter-move, menyesuaikan strategi real-time, dan skill execution.",
          "Menyempurnakan pemahaman taktis (menyerang & bertahan), game sense & transfer keterampilan, serta penerapan konsep gerak dalam pendidikan jasmani.",
          "Peningkatan kemampuan penguasaan gerak (proses, strategi, dan manfaat) serta penyempurnaan kemampuan gerak (aspek fisik, kognitif, dan afektif)."
        ],
        materi: [
          {
            topik: "Perkembangan, Evaluasi & Perbaikan Keterampilan Gerak",
            isi: "Observasi penguasaan gerak menilai teknik, koordinasi, keseimbangan, dan kecepatan melalui 4 level (pre-control, control, utilization, dan proficiency). Peningkatan gerak didukung jurnal refleksi latihan (tujuan, deskripsi aktivitas, hasil observasi, analisis, dan rencana perbaikan), analisis evaluasi serta umpan balik, rencana jangka pendek/panjang, dan siklus pengembangan latihan (amati, rencanakan, laksanakan, evaluasi kemajuan)."
          },
          {
            topik: "Pengambilan Keputusan, Taktik & Skill Execution",
            isi: "Pengambilan keputusan cepat dan tepat dilatih dengan menilai kondisi saat itu (rekan satu tim, lawan, bola), mengidentifikasi momen taktis kunci, memprediksi aksi lawan (postur, arah gerak, pola permainan), merencanakan counter-move (seperti counter-attack dan blokade defensif), serta menyesuaikan strategi secara real-time. Pelaksanaannya diperkuat oleh skill execution (eksekusi gerak terkoordinasi, terkontrol, dan adaptif di bawah tekanan), pemahaman taktis menyerang dan bertahan, serta game sense dan transfer keterampilan antar-aktivitas."
          },
          {
            topik: "Penerapan Konsep Gerak dalam Pendidikan Jasmani",
            isi: "Konsep gerak (tubuh, ruang, waktu, hubungan, dan biomekanika) diterapkan saat bermain di bawah tekanan waktu, menyesuaikan teknik pada lingkungan/permukaan berbeda, menghadapi lawan yang lebih kuat, memaksimalkan kinerja fisik, meningkatkan koordinasi dan kesadaran tubuh, mendukung kebugaran jasmani, mengurangi risiko cedera, membantu pemecahan masalah taktis, serta membangun gaya hidup aktif dan motivasi berkelanjutan."
          },
          {
            topik: "Peningkatan & Penyempurnaan Kemampuan Gerak",
            isi: "Peningkatan penguasaan gerak berfokus pada elemen gerak fundamental melalui pemahaman konseptual, adaptasi pada situasi berbeda, latihan berulang (repetition), serta strategi seperti demonstrasi/model, latihan progresif, umpan balik konstruktif, variasi latihan, dan simulasi/permainan—memberi manfaat pada performa fisik, kebugaran jasmani, kepercayaan diri, pengurangan risiko cedera, kemampuan sosial, dan pemecahan masalah. Penyempurnaan kemampuan gerak mencakup keseimbangan aspek fisik (kekuatan, daya tahan otot, kelincahan, fleksibilitas, keseimbangan), aspek kognitif (memahami tujuan/urutan/prinsip gerak, membaca situasi, dan mengambil keputusan), serta aspek afektif (motivasi, percaya diri, disiplin, tanggung jawab, kontrol emosi, dan kerja sama)."
          }
        ]
      },
      {
        id: "asj",
        jam: "10.00 - 11.30",
        mapel: "🖥️ ASJ",
        kisi: [
          "1. Pengertian NOS, layanan utama, manajemen pengguna/sumber daya, monitoring & kontrol, serta perbedaan server, client, dan P2P.",
          "2. Karakteristik NOS, jenis berdasarkan lisensi (open source vs proprietary), antarmuka (CLI vs GUI), & keunggulan Linux Server.",
          "3. Tahapan instalasi Debian 11 di VirtualBox, opsi menu instalasi, serta perbedaan root dan non-root.",
          "4. Konsep IP address, kelas IP (A, B, C) & netmask, pengisian IP manual (statis) vs otomatis (DHCP), serta 4 komponen utama IP.",
          "5. Pengertian host & guest (VM), serta jenis dan fungsi network modes di VirtualBox.",
          "6. Konsep DHCP server & client, fungsi utama DHCP (scope, lease, options), serta 4 cara kerja DHCP (Discover, Offer, Request, Acknowledge).",
          "7. Langkah clone machine di VirtualBox, konfigurasi IP statis, serta instalasi & konfigurasi DHCP server dan DHCP client.",
          "8. Pengertian FTP server, port (TCP port 20 & 21), mode aktif/pasif, syarat, mode akses, cara kerja, serta instalasi & pengujian FTP."
        ],
        materi: [
          {
            topik: "1. Sistem Operasi Jaringan (NOS), Layanan & Arsitektur",
            poin: [
              "- Pengertian NOS: Perangkat lunak sistem khusus untuk mengelola sumber daya jaringan & pusat kendali komunikasi antar-perangkat, fokus pada penyediaan layanan serta keamanan data bagi banyak pengguna secara simultan.",
              "- Penyedia layanan: DHCP server (IP otomatis), DNS server (nama domain), web server (halaman web), dan FTP server (file transfer).",
              "- Manajemen pengguna & berbagi sumber daya: Login & hak akses (user, admin), kontrol keamanan jaringan, berbagi file (file sharing), berbagi printer (printer sharing), & penyimpanan terpusat.",
              "- Monitoring & kontrol: Monitoring trafik dan konfigurasi perangkat jaringan.",
              "- Server vs Client: Server menerima request & menyediakan layanan (OS kernel, RAM, ROM, CPU); Client meminta request (laptop, komputer, smartphone).",
              "- P2P (Peer-to-Peer): Perangkat dapat berperan sekaligus sebagai client dan server."
            ]
          },
          {
            topik: "2. Karakteristik NOS, Lisensi, Antarmuka & Linux Server",
            poin: [
              "- Karakteristik NOS: Multi user (melayani banyak pengguna bersamaan), keamanan terpusat, & layanan server (DNS, web, file sharing).",
              "- Lisensi: Open source (kode sumber terbuka & bebas dimodifikasi, misal Debian, Ubuntu, CentOS) dan Proprietary (berbayar dengan hak cipta eksklusif, misal Windows Server 2019 & 2022).",
              "- Antarmuka: CLI (berbasis teks, ringan, efisien untuk administrasi jarak jauh) dan GUI (berbasis grafis/ikon/jendela, memudahkan pemula).",
              "- Keunggulan Linux Server: Stabilitas tinggi (jarang reboot), keamanan ketat (izin file ketat), tanpa biaya (gratis pada mayoritas distribusi), & performa efisien (hemat RAM & CPU)."
            ]
          },
          {
            topik: "3. Instalasi Debian 11 di VirtualBox & Hak Akses Root",
            poin: [
              "- Persiapan & pembuatan VM: Siapkan ISO Debian 11, buka VirtualBox -> New, isi nama VM (folder default, sesuaikan ISO/Type/Version, centang Skip Unattended Installation bila perlu), klik Next/Finish, lalu Start.",
              "- Opsi menu instalasi: Graphical install (mouse & keyboard), Install (keyboard saja), Advance option (mahir), Accessible dark contrast (mode gelap), Help, & Install with speech synthesis (difabel).",
              "- Konfigurasi awal: Pilih Graphical install -> Enter -> bahasa English -> zona wilayah (Other -> Asia -> Indonesia) -> locale (United States) -> layout keyboard (American English) -> domain (misal 'debian') -> password root & verifikasi.",
              "- Konfigurasi user: Isi full name for new user, username, lalu password user & verifikasi.",
              "- Root vs Non-root: Root adalah super user/admin dengan akses penuh tanpa batas; non-root adalah user biasa dengan hak akses terbatas."
            ]
          },
          {
            topik: "4. Konsep IP Address, Kelas IP, Mode Pengisian & Komponen IP",
            poin: [
              "- Konsep IP address: Nomor identitas unik setiap perangkat dalam jaringan (ibarat alamat rumah agar data sampai ke tujuan tepat).",
              "- Kelas IP & netmask: Kelas A (0–127, 255.0.0.0), Kelas B (128–191, 255.255.0.0), dan Kelas C (192–223, 255.255.255.0).",
              "- Contoh alamat jaringan: IP 192.168.17.10 (client), network 192.168.17.0, broadcast 192.168.17.255, netmask 255.255.255.0, & gateway 192.168.17.1 (server).",
              "- Manual (Statis): Isi seluruh parameter IP mandiri; IP tetap (cocok untuk server/printer jaringan), rawan IP conflict jika kurang teliti.",
              "- Otomatis (DHCP/Dinamis): Server membagikan IP otomatis saat terhubung; praktis untuk laptop/ponsel, namun IP bisa berubah saat terhubung ulang.",
              "- 4 komponen utama IP: Alamat IP (identitas unik perangkat, misal 192.168.1.10), Subnet mask (batas wilayah jaringan lokal, misal 255.255.255.0), Gateway utama (pintu keluar ke jaringan luar/internet, misal 192.168.1.1), & Server DNS (penerjemah nama domain ke IP, misal 8.8.8.8)."
            ]
          },
          {
            topik: "5. Host, Guest (VM) & Network Modes di VirtualBox",
            poin: [
              "- Host & Guest: Host = komputer yang menjalankan VirtualBox; Guest (VM) = sistem operasi/komputer virtual di dalam VirtualBox.",
              "- Not-Attached: Kartu jaringan terpasang tetapi tidak memiliki akses jaringan/internet.",
              "- NAT: Menyediakan akses internet dari ISP ke client.",
              "- NAT Network: Menghubungkan antar-VM, namun host tidak dapat mengakses guest.",
              "- Bridge Adapter: VM mendapat akses jaringan dari satu adapter host secara penuh.",
              "- Internal Network: VM memiliki jaringan virtual agar saling terhubung antar-VM.",
              "- Host-Only: Mirip internal network, namun host dapat mengakses guest."
            ]
          },
          {
            topik: "6. Konsep DHCP, Fungsi Utama & Cara Kerja DHCP",
            poin: [
              "- Pengertian DHCP: Dynamic Host Configuration Protocol, protokol yang meminjamkan/membagikan alamat IP secara otomatis kepada host dalam jaringan.",
              "- DHCP server & client: DHCP server melayani & menyewakan IP, DNS, default gateway, serta informasi TCP/IP; DHCP client menjalankan software client yang tersinkronisasi untuk menerima IP otomatis.",
              "- Fungsi utama DHCP: DHCP scope (kumpulan IP yang dapat disewakan ke client), DHCP lease (periode waktu penyewaan IP), & DHCP options (parameter tambahan seperti IP address & subnet jaringan).",
              "- Cara kerja DHCP: (1) IP Lease Discover — client mengirim broadcast mencari IP; (2) IP Lease Offer — server menawarkan IP kosong; (3) IP Lease Request — client membalas menyetujui/meminta IP yang ditawarkan; (4) IP Lease Acknowledge — server mengirim konfirmasi IP final & durasi sewa."
            ]
          },
          {
            topik: "7. Clone Machine, Konfigurasi IP & Instalasi DHCP Server/Client",
            poin: [
              "- Clone machine: Buka VirtualBox -> pilih mesin Debian -> New/Clone -> ganti nama mesin -> pilih Full clone -> Finish -> tunggu selesai.",
              "- Masuk super user & IP statis: Start VM -> login -> buka Terminal -> ketik 'su' & masukkan password root (tidak tampil) -> cek interface dengan 'ip a' -> edit 'nano /etc/network/interfaces' (auto/iface static: address, netmask, network, broadcast, gateway) -> simpan (Ctrl+X, Y, Enter) -> 'systemctl restart networking' -> cek 'ip a'.",
              "- Instalasi DHCP server: Setelah clone & IP statis jalan, lakukan 'apt-get update' -> 'apt-get install isc-dhcp-server' (pilih 'y', masukkan ISO Debian 11 lewat Device -> Optical drive bila diminta) -> 'cd /etc/dhcp' -> 'ls' -> 'nano dhcpd.conf' (hapus tanda pagar pada blok # A slightly... / # subnet sampai '}' lalu atur subnet, netmask, range, option routers, & option broadcast-address) -> simpan -> cek status 'systemctl status isc-dhcp-server'.",
              "- Atur interface DHCP server: 'cd /etc/default' -> 'ls' -> 'nano isc-dhcp-server' -> isi INTERFACESv4=\"enp0s3\" (sesuaikan nama interface) -> simpan -> 'systemctl restart isc-dhcp-server' -> ubah VM ke Internal Network (Machine -> Settings -> Network -> Attached to: Internal Network).",
              "- Konfigurasi DHCP client (Windows 10): Set VM ke Internal Network -> jalankan Windows 10 -> buka Control Panel -> Network and Sharing Center -> Change adapter settings -> Ethernet -> Properties -> cek IP Address -> uji koneksi ke server lewat CMD."
            ]
          },
          {
            topik: "8. FTP Server: Pengertian, Port 20/21, Syarat, Mode, Cara Kerja & Instalasi",
            poin: [
              "- Pengertian FTP server: File Transfer Protocol, protokol internet untuk mengirim/pertukaran data dalam jaringan komputer (upload & download file) antara FTP client dan FTP server; dapat diatur menjadi FTP public (semua orang) atau privat (perorangan).",
              "- Port & mode koneksi: Menggunakan TCP port 21 (mengirim command/perintah) dan port 20 (transfer data). Active mode: client membuka port & server mengirim koneksi data dari port 20. Passive mode: server membuka port & client mengirim koneksi untuk melewati firewall.",
              "- Syarat FTP server: (1) Alamat FTP server mirip domain website diawali 'ftp' (misal ftp.domain.com atau ftp://ftp.domain.com); (2) Sebagian server mengizinkan akses anonim, sebagian mewajibkan username & password yang diketahui client.",
              "- Mode akses FTP: (1) User Authentication Login (memasukkan username & password) dan (2) Anonymous Login (akses publik tanpa akun khusus).",
              "- Cara kerja FTP: FTP client meminta koneksi ke FTP server; setelah terhubung, client melakukan upload/download data dalam mode aktif atau pasif dengan membuat koneksi TCP dari port N menuju port 21 FTP server.",
              "- Instalasi & pengujian FTP: Masuk root ('su') -> set IP server (misal 192.168.20.1/24) & cek 'ip address' -> 'apt-get install proftpd' (ketik 'y') -> 'cd /etc/proftpd' -> 'nano proftpd.conf' (atur Include /etc/proftpd/conf.d/ dan blok <Anonymous /home/tkj> / user tkj) -> simpan & 'systemctl restart proftpd'.",
              "- Folder, user & uji coba: 'cd /home' -> 'mkdir tkj' -> 'chmod 777 tkj' -> 'adduser admin' (isi password) -> buat folder & file latihan.txt -> atur IP client satu jaringan (misal 192.168.20.7/24) -> tes 'ping <ip-server>' di CMD -> buka 'ftp://192.168.20.1' di File Explorer, login, lalu cek folder/file."
            ]
          }
        ]
      },
    ]
  },
  kamis: {
    label: "Kamis",
    judul: "Jadwal Hari Kamis",
    pelajaran: [
      {
        id: "sejarah",
        jam: "06.45 - 08.15",
        mapel: "🏛️ Sejarah",
        kisi: [
          "1. Nusantara dalam Perdagangan Internasional: Bukti awal keterlibatan Nusantara, catatan bangsa India, Tiongkok, Arab, Persia, serta catatan perjalanan Tome Pires (Suma Oriental).",
          "2. Kedatangan Bangsa Eropa ke Nusantara: Jatuhnya Konstantinopel, Sultan Mehmed II (Al-Fatih), penjelajah Portugis, faktor pendorong Belanda, persaingan Portugis-Spanyol di Maluku, Cornelis de Houtman & Jan Huygen van Linschoten, serta Perjanjian Tordesillas & Saragosa.",
          "3. VOC dan Kolonialisme Belanda: Kebijakan monopoli VOC, Gubernur Jenderal pertama VOC, pengaruh Revolusi Prancis, runtuhnya VOC & masa Daendels (Jalan Raya Pos Anyer-Panarukan), serta strategi benteng stelsel.",
          "4. Perlawanan Daerah terhadap Kolonialisme: Latar belakang (divide et impera & monopoli), perbedaan karakteristik perlawanan tiap daerah, perlawanan Aceh, Perang Diponegoro, perlawanan Makassar (Sultan Hasanuddin), perlawanan Mataram (Sultan Agung 1628 & 1629), Hukum Tawan Karang di Bali, Snouck Hurgronje dalam Perang Aceh, serta ciri perlawanan sebelum abad ke-19.",
          "5. Cultuurstelsel / Tanam Paksa dan Politik Etis: Pengertian, alasan pelaksanaan, dampak positif & negatif, alasan penghapusan & sistem usaha swasta, akhir Politik Etis, serta STOVIA.",
          "6. Lahirnya Pergerakan Nasional: Faktor internal & eksternal, kemenangan Jepang atas Rusia 1905, munculnya golongan terpelajar & bahasa Melayu, serta Perhimpunan Indonesia (PI) dan tuntutan kemerdekaan.",
          "7. Organisasi Pergerakan Nasional: SDI & SI, perpecahan internal SI (pengaruh komunis), Indische Partij & Tiga Serangkai (nama lain & tulisan Als ik eens Nederlander was), PNI (self-help, non-kooperatif, marhaenisme), serta Hari Kebangkitan Nasional 20 Mei."
        ],
        materi: [
          {
            topik: "1. Nusantara dalam Perdagangan Internasional",
            poin: [
              "- Bukti Awal Keterlibatan Nusantara: Ditemukannya nekara perunggu tipe Heger (asal Dongson, Vietnam) di berbagai wilayah Nusantara, manik-manik kaca dari India/Romawi, serta komoditas cengkih asal Maluku yang sudah tercatat di Tiongkok dan Romawi sejak awal Masehi.",
              "- Catatan India: Kitab Ramayana dan Mahaniddesa menyebut nama Yawadwipa (Pulau Jawa yang kaya padi dan emas) serta Suwarnadwipa (Pulau Sumatra yang kaya emas).",
              "- Catatan Tiongkok: Catatan Dinasti Han hingga Dinasti Tang menyebut hubungan dagang dengan Kerajaan Kantoli, Sriwijaya, dan Ho-ling (Kalingga) serta pelayaran biksu I-Tsing.",
              "- Catatan Arab dan Persia: Pedagang Arab/Persia (seperti Sulaiman dan Ibnu Khurdadzbih) mencatat adanya kerajaan Zabag (Sriwijaya) sebagai pusat perdagangan rempah-rempah, kapur barus, dan gading.",
              "- Catatan Tome Pires (Suma Oriental): Ditulis tahun 1512–1515 oleh penjelajah Portugis Tome Pires. Berisi gambaran lengkap jaringan perdagangan, pelabuhan-pelabuhan ramai (seperti Malaka, Samudera Pasai, Banten, Demak, Makassar), dan kekayaan rempah Nusantara."
            ]
          },
          {
            topik: "2. Kedatangan Bangsa Eropa ke Nusantara",
            poin: [
              "- Jatuhnya Konstantinopel (1453): Konstantinopel direbut Kesultanan Turki Utsmani sehingga jalur perdagangan darat Asia–Eropa terputus dan harga rempah-rempah di Eropa melambung tinggi. Dampaknya, bangsa Eropa terdorong mencari jalur laut langsung ke sumber rempah (semboyan Gold, Glory, Gospel).",
              "- Sultan Mehmed II (Al-Fatih): Sultan Turki Utsmani yang menaklukkan Konstantinopel pada tahun 1453 sehingga mendapat gelar Al-Fatih (Sang Penakluk).",
              "- Tokoh Penjelajah Portugis:",
              "  1) Diogo Cao: Menjelajahi pantai barat Afrika hingga muara Sungai Kongo (1482).",
              "  2) Bartholomeus Diaz: Berhasil mencapai ujung selatan Afrika yang dinamai Tanjung Harapan/Cape of Good Hope (1488).",
              "  3) Vasco da Gama: Berhasil berlayar melewati Tanjung Harapan dan mendarat di Calicut, India (1498).",
              "  4) Alfonso de Albuquerque: Berhasil menaklukkan Malaka (1511) dan membuka jalan Portugis menuju Maluku (1512).",
              "- Faktor Pendorong Belanda Datang ke Indonesia: Ditutupnya pelabuhan Lisabon (Portugis) bagi pedagang Belanda setelah Spanyol menguasai Portugis (1580), serta keinginan mencari langsung sumber rempah-rempah.",
              "- Cornelis de Houtman & Jan Huygen van Linschoten: Van Linschoten menulis buku Itinerario (1596) yang memuat peta jalur pelayaran rahasia Portugis ke Asia. Berbekal buku tersebut, Cornelis de Houtman memimpin ekspedisi pertama Belanda dan mendarat di Banten pada Juni 1596.",
              "- Kedatangan Spanyol ke Maluku & Persaingan: Spanyol tiba di Maluku (Tidore) tahun 1521 melalui ekspedisi Magellan–Sebastian del Cano. Portugis yang sudah bersekutu dengan Ternate merasa tersaingi sehingga memicu konflik.",
              "- Perjanjian Tordesillas (1494) & Perjanjian Saragosa (1529):",
              "  • Tordesillas: Membagi dunia di luar Eropa menjadi dua wilayah pengaruh (Portugis ke timur, Spanyol ke barat).",
              "  • Saragosa: Menyelesaikan konflik di Maluku; Spanyol harus meninggalkan Maluku dan memusatkan kekuasaan di Filipina, sedangkan Portugis tetap berkuasa di Maluku."
            ]
          },
          {
            topik: "3. VOC dan Kolonialisme Belanda",
            poin: [
              "- Kebijakan Monopoli Perdagangan VOC (berdiri 1602): Memaksa rakyat menjual hasil rempah hanya kepada VOC dengan harga murah, Pelayaran Hongi (patroli laut untuk memberantas penyelundupan rempah), Ekstirpasi (penebangan pohon rempah berlebih agar harga stabil), Verplichte Leverantie (penyerahan wajib hasil bumi), dan Contingenten (pajak hasil bumi).",
              "- Gubernur Jenderal Pertama VOC: Pieter Both (menjabat 1610–1614), yang awalnya mendirikan pos perdagangan di Ambon sebelum memindahkannya ke Jayakarta.",
              "- Pengaruh Revolusi Prancis (1789): Semboyan Liberte, Egalite, Fraternite menyebarkan paham liberalisme dan nasionalisme. Prancis menguasai Belanda dan membentuk Republik Bataaf, sehingga pemerintahan kolonial di Hindia Belanda ikut berubah di bawah kendali Prancis.",
              "- Runtuhnya VOC & Masa Pemerintahan Daendels: VOC dibubarkan pada 31 Desember 1799 karena korupsi, biaya perang yang besar, dan utang menumpuk. Tahun 1808, Raja Louis Napoleon (adik Napoleon Bonaparte) mengangkat Herman Willem Daendels sebagai Gubernur Jenderal Hindia Belanda.",
              "- Tugas Utama Daendels & Jalan Raya Pos: Tugas utamanya mempertahankan Pulau Jawa dari serangan Inggris. Kebijakan paling terkenalnya adalah membangun Jalan Raya Pos (De Grote Postweg) sepanjang ±1.000 km dari Anyer (Banten) hingga Panarukan (Jawa Timur) dengan sistem kerja rodi.",
              "- Strategi Benteng Stelsel: Strategi perang Belanda yang dicetuskan Jenderal De Kock (dipakai saat Perang Diponegoro) dengan mendirikan benteng-benteng pertahanan di setiap wilayah yang berhasil dikuasai untuk mempersempit ruang gerak dan memutus logistik pasukan perlawanan."
            ]
          },
          {
            topik: "4. Perlawanan Daerah terhadap Kolonialisme",
            poin: [
              "- Latar Belakang Perlawanan: Praktik monopoli perdagangan yang merugikan rakyat dan politik adu domba (divide et impera) untuk memecah belah kerajaan-kerajaan lokal.",
              "- Faktor Perbedaan Karakteristik Perlawanan Tiap Daerah: Perbedaan kondisi geografis (kepulauan vs daratan), kekuatan ekonomi/militer kerajaan setempat, serta kepemimpinan tokoh daerah (raja atau ulama).",
              "- Perlawanan Kesultanan Aceh terhadap Portugis: Dipimpin Sultan Ali Mughayat Syah dan mencapai puncak pada masa Sultan Iskandar Muda yang menyerang Portugis di Malaka (1629) karena Portugis memonopoli perdagangan di Selat Malaka.",
              "- Perang Diponegoro (1825–1830): Dipimpin Pangeran Diponegoro melawan Belanda. Sebab khususnya adalah Belanda memasang patok-patok pembuatan jalan yang melintasi tanah makam leluhur Pangeran Diponegoro di Tegalrejo tanpa izin.",
              "- Perlawanan Makassar (Sultan Hasanuddin): Dijuluki 'Ayam Jantan dari Timur'. Melawan monopoli VOC yang ingin menguasai Pelabuhan Somba Opu. Perang berakhir dengan Perjanjian Bongaya (1667).",
              "- Perlawanan Mataram (Sultan Agung): Menyerang markas VOC di Batavia dua kali, yaitu tahun 1628 dan 1629. Serangan gagal karena jarak yang terlalu jauh, kekurangan bahan makanan (lumbung padi Mataram dibakar VOC), dan wabah penyakit.",
              "- Hukum Tawan Karang di Bali: Hak raja-raja Bali untuk merampas kapal beserta seluruh muatannya yang terdampar di perairan/pantai Bali. Belanda menuntut hukum ini dihapus sehingga memicu Perang Puputan di Bali.",
              "- Tokoh Snouck Hurgronje dalam Perang Aceh: Ilmuwan Belanda yang menyamar dengan nama Abdul Ghaffar untuk meneliti budaya dan masyarakat Aceh (hasilnya ditulis dalam buku De Atjehers). Ia menyarankan Belanda memecah belah kaum ulama dan kaum bangsawan (uleebalang).",
              "- Ciri-Ciri Perlawanan Sebelum Abad ke-19: Bersifat kedaerahan (lokal), sangat bergantung pada pemimpin kharismatik (raja/ulama), mengandalkan perlawanan fisik/senjata tradisional, dan mudah diadu domba (divide et impera)."
            ]
          },
          {
            topik: "5. Cultuurstelsel (Tanam Paksa) dan Politik Etis",
            poin: [
              "- Pengertian Cultuurstelsel: Sistem Tanam Paksa yang diterapkan Gubernur Jenderal Johannes van den Bosch mulai tahun 1830, yang mewajibkan rakyat menanam tanaman ekspor laku di pasar Eropa (kopi, tebu, nila/tarum).",
              "- Alasan Pelaksanaan: Kas negara Belanda kosong akibat biaya Perang Diponegoro (1825–1830) dan perang kemerdekaan Belgia (1830).",
              "- Dampak Positif & Negatif Tanam Paksa:",
              "  • Positif: Rakyat Indonesia mengenal jenis tanaman ekspor baru serta teknik bertani dan irigasi yang lebih maju.",
              "  • Negatif: Kemiskinan, kelaparan, dan kematian massal (seperti di Cirebon, Demak, dan Grobogan) karena sawah rakyat terbengkalai dan penyimpangan aturan tanam paksa.",
              "- Alasan Dihapusnya Tanam Paksa & Sistem Usaha Swasta: Kecaman kaum humanis Belanda (seperti Douwes Dekker/Multatuli lewat buku Max Havelaar dan Baron van Hoevell). Tahun 1870 dikeluarkan Undang-Undang Agraria yang menandai masuknya modal dan sistem usaha swasta (politik pintu terbuka).",
              "- Akhir Politik Etis: Politik Etis (edukasi, irigasi, emigrasi) gagasan Van Deventer berakhir/gagal mencapai tujuan kemakmuran rakyat karena dalam praktiknya diselewengkan untuk kepentingan modal swasta Belanda (misalnya irigasi hanya untuk perkebunan Belanda dan pendidikan hanya untuk mencetak pegawai rendahan).",
              "- STOVIA: School tot Opleiding van Inlandsche Artsen, sekolah pendidikan dokter pribumi di Batavia yang menjadi tempat lahirnya golongan terpelajar dan berdirinya organisasi Budi Utomo (1908)."
            ]
          },
          {
            topik: "6. Lahirnya Pergerakan Nasional",
            poin: [
              "- Faktor Internal: Penderitaan rakyat akibat penjajahan, kenangan kejayaan masa lampau (Sriwijaya & Majapahit), munculnya golongan terpelajar hasil Politik Etis, dan berkembangnya media massa/pers.",
              "- Faktor Eksternal: Kemenangan Jepang atas Rusia (1905), kebangkitan nasionalisme di Asia-Afrika (India, Filipina, Tiongkok, Turki), serta masuknya paham-paham baru (nasionalisme, demokrasi, liberalisme).",
              "- Kemenangan Jepang atas Rusia (1905): Membuktikan bahwa bangsa Asia mampu mengalahkan bangsa kulit putih (Eropa), sehingga membangkitkan rasa percaya diri dan semangat perlawanan bangsa Indonesia.",
              "- Munculnya Golongan Terpelajar & Bahasa Melayu: Golongan terpelajar menjadi pelopor kesadaran nasional melalui organisasi modern, sementara Bahasa Melayu (yang kemudian diikrarkan sebagai Bahasa Indonesia) menjadi bahasa pemersatu antardaerah.",
              "- Perhimpunan Indonesia (PI): Organisasi mahasiswa Indonesia di Belanda (dipimpin Mohammad Hatta dkk.) yang secara tegas menggunakan nama 'Indonesia' dan menuntut 'Indonesia Merdeka Sekarang Juga' melalui majalah Indonesia Merdeka."
            ]
          },
          {
            topik: "7. Organisasi Pergerakan Nasional",
            poin: [
              "- Sarekat Dagang Islam (SDI) & Sarekat Islam (SI): SDI didirikan oleh Haji Samanhudi di Solo (1911) untuk melindungi pedagang pribumi dari persaingan pedagang asing. Tahun 1912 diubah oleh H.O.S. Tjokroaminoto menjadi Sarekat Islam (SI) agar keanggotaannya lebih luas.",
              "- Perpecahan Internal SI: Dipicu oleh masuknya paham komunis melalui Semaun dan Darsono (ISDV), sehingga SI terpecah menjadi SI Putih (berhaluan Islam nasionalis pimpinan Tjokroaminoto) dan SI Merah (berhaluan komunis pimpinan Semaun).",
              "- Indische Partij (IP) & Tiga Serangkai: Didirikan di Bandung tahun 1912 sebagai partai politik pertama yang secara terang-terangan menuntut kemerdekaan Hindia (Indonesia). Dipimpin oleh Tiga Serangkai:",
              "  1) E.F.E. Douwes Dekker (nama lain: Danudirdja Setiabudi).",
              "  2) dr. Tjipto Mangunkusumo.",
              "  3) R.M. Suwardi Suryaningrat (nama lain: Ki Hajar Dewantara).",
              "- Tulisan 'Als ik eens Nederlander was' (Seandainya Aku Seorang Belanda): Artikel kritik tajam karya Suwardi Suryaningrat tahun 1913 yang memprotes rencana Belanda merayakan 100 tahun kemerdekaannya dari Prancis dengan memungut biaya dari rakyat Hindia Belanda yang masih dijajah.",
              "- Partai Nasional Indonesia (PNI): Didirikan Ir. Soekarno tahun 1927 dengan asas:",
              "  • Self-help: Berdiri di atas kaki sendiri (mengandalkan kemampuan bangsa sendiri).",
              "  • Non-kooperatif: Menolak bekerja sama dengan pemerintah kolonial Belanda.",
              "  • Marhaenisme: Paham yang memperjuangkan nasib rakyat kecil (kaum marhaen) yang melarat akibat sistem kolonialisme dan kapitalisme.",
              "- Hari Kebangkitan Nasional (20 Mei): Diperingati setiap 20 Mei merujuk pada tanggal berdirinya organisasi modern pertama di Indonesia, Budi Utomo, pada 20 Mei 1908 oleh dr. Sutomo dan para mahasiswa STOVIA."
            ]
          }
        ]
      },
      {
        id: "kwu",
        jam: "08.15 - 09.45",
        mapel: "💼 Kewirausahaan (KWU)",
        kisi: [
          "Definisi wirausaha dan kewirausahaan.",
          "Hak Kekayaan Intelektual (HaKI): hak cipta, hak kekayaan industri, manfaat, tujuan, prinsip, dan pentingnya bagi wirausaha.",
          "Desain produk: pengertian, tujuan, fungsi, faktor yang memengaruhi, aspek/jenis, prinsip, dan metode.",
          "Menganalisis peluang usaha dengan analisis SWOT (faktor internal & eksternal).",
          "Perencanaan produk/prototype: pengertian, tujuan, dan tahapan perencanaan produk.",
          "Kemasan produk: pengertian, persyaratan/faktor, fungsi, elemen wajib, manfaat/tujuan, dan jenis kemasan."
        ],
        materi: [
          {
            topik: "Definisi Kewirausahaan",
            isi: "Wirausaha berasal dari kata wira (pejuang/pahlawan yang tangguh dan gagah berani) dan usaha (perbuatan untuk mencapai sebuah tujuan), sehingga wirausaha dapat diartikan sebagai pejuang/pahlawan yang melakukan perbuatan untuk mencapai suatu tujuan."
          },
          {
            topik: "Hak Kekayaan Intelektual (HaKI)",
            isi: "HaKI (Intellectual Property Rights / IPR) adalah hak atas kekayaan tidak terwujud dari hasil olah pikir, kreativitas, dan kemampuan intelektual manusia. Terdiri dari Hak Cipta (UU No. 20 Tahun 2019, timbul otomatis saat karya diwujudkan secara nyata di bidang ilmu pengetahuan, seni, dan sastra) dan Hak Kekayaan Industri (paten, merek dagang/jasa/kolektif, desain industri, indikasi geografis, rahasia dagang, dan desain tata letak sirkuit terpadu). HaKI memberi kepastian hukum, perlindungan, izin/lisensi, mencegah peniruan/pelanggaran, memiliki prinsip ekonomi/keadilan/kebudayaan/sosial, serta menjadi aset dan peningkat daya saing wirausaha."
          },
          {
            topik: "Desain Produk",
            isi: "Desain produk adalah proses merencanakan, menciptakan, dan mengembangkan produk agar memiliki fungsi, nilai estetika, serta daya tarik bagi konsumen. Tujuannya mencakup utility, appearance, easy to maintenance, low cost, dan communication, dengan fungsi meningkatkan kepuasan konsumen, penjualan, kualitas, kesuksesan produk, dan perkembangan bisnis. Dipengaruhi kebutuhan/keinginan, bahan/teknologi, biaya produksi, tren/estetika, serta keamanan/kenyamanan; memiliki prinsip seperti inovatif, berguna, estetis, mudah dimengerti, jujur, tahan lama, teliti, ramah lingkungan, dan sederhana; serta metode seperti exploding, redefining, managing, prototyping, dan transplotting."
          },
          {
            topik: "Analisis Peluang Usaha (SWOT)",
            isi: "Analisis SWOT mengevaluasi kekuatan (strengths), kelemahan (weaknesses), peluang (opportunities), dan ancaman (threats) untuk merumuskan rekomendasi strategi. Terdiri dari faktor internal (dapat dikendalikan, seperti strengths dan weaknesses) serta faktor eksternal (opportunities dan threats) yang dipadukan dalam matriks strategi SO, WO, ST, dan WT."
          },
          {
            topik: "Perencanaan Produk & Prototype",
            isi: "Perencanaan produk adalah proses merancang dan menentukan produk sebelum produksi dimulai agar sesuai kebutuhan konsumen, berkualitas, dan dapat dipasarkan—bertujuan memenuhi kebutuhan/keinginan, menentukan kualitas/fungsi, menghemat biaya dan waktu, mengurangi risiko kegagalan, memilih bahan/teknologi, meningkatkan daya saing, serta memperkirakan harga jual dan keuntungan. Tahapannya meliputi identifikasi kebutuhan pasar, pengembangan ide produk, pembuatan desain produk, pembuatan prototype, pengujian/evaluasi, hingga penyempurnaan dan produksi. Prototype adalah model/contoh awal produk untuk menguji bentuk, fungsi, desain, dan kinerja sebelum produksi massal guna menguji fungsi, menemukan kekurangan, menguji desain, mendapat masukan, dan mengurangi risiko."
          },
          {
            topik: "Kemasan Produk",
            isi: "Kemasan adalah desain kreatif yang mengaitkan bentuk, struktur, material, warna, citra, tipografi, dan elemen desain dengan informasi produk untuk membungkus, melindungi, mengirim, mengeluarkan, menyimpan, mengidentifikasi, dan membedakan produk. Faktor/persyaratan pentingnya meliputi menarik calon pembeli, menampilkan produk siap jual, informatif/komunikatif, dan menciptakan rasa butuh. Fungsinya mencakup fungsi protektif, promotional, self service, consumer affluence, company and brand image, serta innovational opportunity, dengan elemen penting seperti brand/logo/merek dagang, nama/jenis produk, logo halal, berat netto, PIRT, penjelasan produk, expired date, barcode, komposisi, kandungan gizi, dan alamat/keterangan. Manfaat/tujuannya antara lain physical protection, barrier protection, containment/agglomeration, information transmission, reducing theft, convenience, dan marketing. Jenisnya dibedakan berdasarkan struktur (primer, sekunder, tersier) dan frekuensi pemakaian (disposable, multi trip, semi-disposable)."
          }
        ]
      },
      {
        id: "tjkn",
        jam: "10.00 - 11.30",
        mapel: "📡 Teknologi Jaringan Kabel dan Nirkabel (TJKN)",
        kisi: [
          "Instalasi, perawatan, dan perbaikan jaringan kabel & nirkabel.",
          "Konsep dasar jaringan, manfaat, jenis berdasarkan fungsi & jangkauan geografis.",
          "Media transmisi, Topologi jaringan, dan koneksi WAN.",
          "Komponen jaringan kabel & nirkabel (NIC, Twisted Pair, Coaxial, Fiber Optic, Hub, Switch, Access Point, dll).",
          "Sistem Transmisi Data & Komunikasi (Simplex, Half-Duplex, Full-Duplex).",
          "Jaringan Telepon Analog, Hierarki, PSTN, dan Jaringan Akses Lokal (Jarlokat).",
          "Teknologi Subscriber Internet (xDSL) serta konfigurasi perangkat jaringan dan dial-up."
        ],
        materi: [
          {
            topik: "1. Konsep Dasar & Manfaat Jaringan",
            isi: "Jaringan komputer adalah koneksi antara dua perangkat atau lebih yang terhubung secara fisik maupun logika untuk saling bertukar informasi dan berbagi sumber daya."
          },
          {
            topik: "2. Jenis Jaringan (Fungsi & Geografis)",
            isi: "Berdasarkan fungsi (Client-Server & Peer-to-Peer) dan berdasarkan jangkauan geografis (PAN, LAN, MAN, WAN)."
          },
          {
            topik: "3. Topologi Jaringan & Koneksi WAN",
            isi: "Meliputi topologi Bus, Ring, Star, Tree, Mesh, serta jenis koneksi WAN seperti Leased Line, Circuit Switched, dan Packet Switched."
          },
          {
            topik: "4. Komponen Jaringan Kabel & Nirkabel",
            isi: "Mencakup perangkat keras seperti NIC, Ethernet Card, media kabel, perangkat penghubung (Hub, Switch, Repeater, Bridge), serta komponen nirkabel (Access Point, WLAN Interface)."
          },
          {
            topik: "5. Sistem Komunikasi Data",
            isi: "Pembagian komunikasi berdasarkan arah aliran data: Simplex (satu arah), Half-Duplex (dua arah bergantian), dan Full-Duplex (dua arah simultan)."
          },
          {
            topik: "6. Jaringan Telepon & PSTN",
            isi: "Mencakup hierarki jaringan telepon analog (IGE, TC, SC, PC, STO), Public Switched Telephone Network (PSTN), serta Jaringan Akses Lokal (Jarlokat) seperti MDF, RK, DP, KTB, Roset, dan standarisasi kabel pair."
          },
          {
            topik: "7. Teknologi Subscriber Internet (xDSL)",
            isi: "xDSL adalah teknologi komunikasi data dengan transfer rate tinggi di atas kabel tembaga. Dibagi menjadi mode Simetris (upstream = downstream, cth: SDSL, HDSL) dan Asimetris (upstream != downstream, cth: ADSL, VDSL). Perbedaannya dengan modem analog: modem analog memerlukan proses dial-up manual dengan bantuan splitter, sementara xDSL bersifat always-on tanpa perlu dial-up konvensional."
          },
          {
            topik: "8. Konfigurasi Perangkat & Dial-up",
            isi: "Panduan praktis konfigurasi CLI pada router dan modem untuk dial-up: pemasangan modul interface (WIC-2AM, NM-1AM), pengaturan interface IP, pembuatan DHCP pool, konfigurasi username/password, pengaturan IP pada DNS server dan Web server, serta pengujian koneksi menggunakan perintah ping dan browser."
          },
          {
            topik: "9. Isolasi Masalah & Troubleshooting Jaringan",
            isi: "Identifikasi kerusakan perangkat, kesalahan konfigurasi, virus, gangguan kabel/konektor, serta masalah koneksi lambat atau putus-putus."
          }
        ]
      }
    ]
  },
  jumat: {
    label: "Jumat",
    judul: "Jadwal Hari Jumat",
    pelajaran: [
      {
        id: "ml-web",
        jam: "06.45 - 08.15",
        mapel: "💻 Pemrograman Web / CSS & JavaScript",
        kisi: [
          "Anatomi dan cara kerja CSS, struktur penulisan, selector, property, dan value.",
          "Penerapan CSS (Inline, Internal, dan External CSS).",
          "6 Jenis Selector di CSS (Tag, Class, ID, Atribut, Universal, dan Pseudo Selector).",
          "Pengukuran Unit dan Format Warna CSS.",
          "Pengaturan Teks, Background, Box Model, Layout, serta struktur HTML layout.",
          "Pengantar JavaScript: Method, Event Handler, Kotak Pesan (Alert, Confirm, Prompt), dan Pernyataan Bersyarat (Conditional Statements)."
        ],
        materi: [
          {
            topik: "1. Pengertian & Manfaat CSS",
            isi: "CSS (Cascading Style Sheets) bukan bahasa pemrograman, melainkan aturan untuk mengendalikan gaya tampilan website agar lebih teratur, terstruktur, seragam, dan mudah diatur."
          },
          {
            topik: "2. Perkembangan & Versi CSS",
            isi: "Direkomendasikan oleh W3C tahun 1996. Terdiri dari CSS1, CSS2, dan CSS3 yang mendukung animasi, tampilan smartphone, dan multimedia."
          },
          {
            topik: "3. Anatomi & Penempatan CSS",
            isi: "Struktur penulisan terdiri dari Selector, Property, dan Value. Penempatannya terbagi menjadi Inline CSS, Internal CSS, dan External CSS."
          },
          {
            topik: "4. Enam Jenis Selector di CSS",
            isi: "Terdiri dari Selector Tag, Class (diawali '.'), ID (diawali '#'), Atribut, Universal ('*'), dan Pseudo Selector (Pseudo-class ':' serta Pseudo-element '::')."
          },
          {
            topik: "5. Unit Pengukuran, Format Warna, & Layout",
            isi: "Unit ukuran (Mutlak dan Relatif), format warna (Name, Hex, RGB, HSL), serta konsep layout Block vs Inline."
          },
          {
            topik: "6. Pengantar JavaScript: Method, Event Handler, & Kotak Pesan",
            isi: "JavaScript menambahkan interaktivitas web melalui method dokumen dan event handler built-in. Selain itu, terdapat kotak pesan interaktif seperti Alert Box (untuk menyampaikan informasi dengan tombol OK), Confirm Box (untuk verifikasi data yang mengembalikan nilai true jika OK dan false jika Cancel), serta Prompt Box (untuk menginput nilai dari user sebelum mengakses halaman)[cite: 61]."
          },
          {
            topik: "7. Pernyataan Bersyarat (Conditional Statements)",
            isi: "Pernyataan bersyarat memungkinkan eksekusi kode yang berbeda tergantung pada kondisi true atau false. Jenis-jenisnya meliputi: 'if' (mengeksekusi blok kode jika kondisi terpenuhi), 'else' (jika kondisi salah), 'else if' (menguji kondisi alternatif jika kondisi pertama false), 'switch' (menentukan banyak blok kode alternatif), serta operator ternary '(?:)' sebagai bentuk singkat dari if...else[cite: 62]."
          }
        ]
      },
      {
        id: "jepang",
        jam: "08.15 - 09.45",
        mapel: "🇯🇵 Bahasa Jepang",
        kisi: [
          "1. Aisatsu (Salam): Ohayou gozaimasu, Konnichiwa, Konbanwa.",
          "2. Angka 1–20, belasan (10 + angka), puluhan (angka + 10 + angka), dan 100 (Hyaku).",
          "3. KK (kata kerja) (Bab 2).",
          "4. Kalimat permohonan izin (Bab 2).",
          "5. Nama hari Senin–Minggu.",
          "6. Pola kalimat ulang tahun: Tanjyoubi wa itsu desu ka.",
          "7. Nama tanggal & bulan (penyebutan khusus tanggal 1–10, 4, 8, 20 & bulan 4, 7).",
          "8. KB Profesi (Bab 3 Hal. 36).",
          "9. KB Keluarga (Bab 4 Hal. 44).",
          "10. KS / Kata Sifat (Bab 4 Hal. 45).",
          "11. KB Tanya (itsu, dare, dore, nan/nani, donna, doko, doushite, douyatte).",
          "12. Urutan teks perkenalan diri (Bab 1).",
          "13. Pola kalimat kesukaan: Watashi wa nihongo ga suki desu.",
          "14. Renshuu Mondai (Soal latihan Bab 3 Hal. 42)."
        ],
        materi: [
          {
            topik: "1. Perkenalan Diri & Kesukaan (Bab 1 & 3)",
            poin: [
              "- Urutan Perkenalan Diri: Salam pembuka (Hajimemashite) → Kalimat isi (Watashi wa [nama] desu / [kelas] desu) → Penutup (Douzo yoroshiku onegai shimasu).",
              "- Menyatakan Kesukaan: Watashi wa nihongo ga suki desu (わたしは にほんご が すき です = Saya suka bahasa Jepang).",
              "- Menanyakan Cita-Cita: Yume wa nan desu ka (ゆめは なんですか) → [Profesi] desu."
            ]
          },
          {
            topik: "2. Salam, Instruksi Kelas & Izin (Bab 2)",
            poin: [
              "- Aisatsu (Salam): Ohayou gozaimasu (pagi), Konnichiwa (siang), Konbanwa (malam), Sayounara / Ja mata (sampai jumpa), Arigatou gozaimasu (terima kasih), Sumimasen (maaf/permisi).",
              "- Instruksi Kelas (~kudasai): Kiite kudasai (dengarkan), Itte kudasai (ucapkan), Mite kudasai (lihat), Kaite kudasai (tulis), Yonde kudasai (baca), 5 peeji o akete kudasai (buka hal. 5).",
              "- Permohonan Izin: Sumimasen (Permisi) → Ii desu yo. Douzo (Boleh, silakan)."
            ]
          },
          {
            topik: "3. Angka, Hari, Tanggal & Bulan",
            poin: [
              "- Angka Dasar: 1 (ichi), 2 (ni), 3 (san), 4 (yon/shi), 5 (go), 6 (roku), 7 (nana/shichi), 8 (hachi), 9 (kyuu/ku), 10 (juu). Belasan = juu + angka (11 = juu-ichi); Puluhan = angka + juu + angka (25 = ni-juu-go); 100 = Hyaku.",
              "- Hari (Senin–Minggu): Getsuyoubi (Senin), Kayoubi (Selasa), Suiyoubi (Rabu), Mokuyoubi (Kamis), Kinyoubi (Jumat), Doyoubi (Sabtu), Nichiyoubi (Minggu).",
              "- Bulan Khusus: Bulan 4 = Shigatsu (しがつ), Bulan 7 = Shichigatsu (しちがつ), Bulan 9 = Kugatsu (くがつ); bulan lain = angka + gatsu.",
              "- Tanggal Khusus: 1 (tsuitachi), 2 (futsuka), 3 (mikka), 4 (yokka), 5 (itsuka), 6 (muika), 7 (nanoka), 8 (youka), 9 (kokonoka), 10 (tooka), 14 (juuyokka), 20 (hatsuka), 24 (nijuuyokka); tanggal lain = angka + nichi.",
              "- Ulang Tahun: Tanjyoubi wa itsu desu ka (Kapan ulang tahunmu?) → [Bulan] [Tanggal] desu."
            ]
          },
          {
            topik: "4. Kosakata Profesi (Bab 3 Hal. 36)",
            poin: [
              "- isha (いしゃ) = dokter | kangoshi (かんごし) = perawat | kyoushi (きょうし) = guru.",
              "- kashu (かしゅ) = penyanyi | koumuin (こうむいん) = PNS | keisatsukan (けいさつかん) = polisi.",
              "- enjinia (エンジニア) = insinyur | puroguramaa (プログラマー) = programmer | supootsu-senshu (スポーツせんしゅ) = atlet."
            ]
          },
          {
            topik: "5. Kosakata Keluarga & Kata Sifat (Bab 4 Hal. 44–45)",
            poin: [
              "- Keluarga Sendiri: chichi (ayah), haha (ibu), sofu (kakek), sobo (nenek), ani (kakak lk), ane (kakak pr), otouto (adik lk), imouto (adik pr), tomodachi (teman).",
              "- Kata Sifat (KS): kirei (cantik/rapi), kakkoii (keren), kibishii (tegas), yasashii (baik hati), akarui (ceria), kawaii (lucu/manis), shizuka (pendiam).",
              "- Pola Kalimat: Kore wa chichi desu (Ini ayah saya) | Donna hito desu ka (Orang yang bagaimana?) → Yasashii desu."
            ]
          },
          {
            topik: "6. Kata Tanya (KB Tanya)",
            poin: [
              "- itsu (いつ) = kapan | dare (だれ) = siapa | doko (どこ) = di mana.",
              "- nan / nani (なん / なに) = apa | dore (どれ) = yang mana (pilihan).",
              "- donna (どんな) = yang bagaimana | doushite (どうして) = kenapa | douyatte (どうやって) = bagaimana cara."
            ]
          }
        ]
      },
      {
        id: "kj",
        jam: "10.00 - 11.30",
        mapel: "🛡️ Keamanan Jaringan (KJ)",
        kisi: [
          "Data dan informasi serta empat disiplin keamanan dalam sistem informasi.",
          "Ancaman, pentingnya keamanan informasi, aturan/UU (termasuk UU No. 27 Tahun 2022), peran keamanan digital, dan sanksi pelanggaran etika.",
          "Alat penyerangan & uji keamanan (John, Hydra, Nmap, Wireshark, Aircrack, Metasploit, SQLmap/SQL Injection), mitigasi ancaman, serta pengamanan perangkat jaringan.",
          "Pengelolaan dan pemantauan peralatan jaringan, manajemen/pelaporan, AAA, serta ACL dan firewall."
        ],
        materi: [
          {
            topik: "Data, Informasi & Disiplin Keamanan Sistem Informasi",
            isi: "Data adalah kumpulan fakta/angka mentah yang belum diolah dan belum bermakna langsung (contoh: nama, tanggal lahir, alamat, grafik), sedangkan informasi adalah data yang telah diolah/diorganisasi sehingga bermakna (contoh: informasi pada rekening bank). Keamanan sistem informasi mencakup keamanan komputer (antivirus, personal firewall), keamanan data (enkripsi, backup terjadwal, izin akses), keamanan informasi (tanda tangan digital), dan keamanan jaringan (network firewall, IDPS)."
          },
          {
            topik: "Ancaman, Kebijakan, Peran Keamanan Digital & Etika",
            isi: "Ancaman dapat berupa unauthorized access, disclosure, modification, disruption, inspection, recording, hingga destruction. Keamanan informasi penting untuk melindungi data sensitif, meminimalkan risiko siber, menjaga reputasi & keberlangsungan bisnis, serta mematuhi hukum (seperti UU No. 27 Tahun 2022 tentang Perlindungan Data Pribadi). Perannya mencakup confidentiality, integrity, availability, compliance, manajemen risiko, disaster recovery, authentication, enkripsi, network security, physical security, efisiensi, cost saving, dan respons insiden. Pelanggaran etika komputer dapat dikenai sanksi sosial (skala kecil/teguran) maupun sanksi hukum."
          },
          {
            topik: "Tools Uji & Analisis Keamanan (John, Hydra, Nmap, Wireshark, Aircrack, Metasploit, SQLmap)",
            isi: "Dalam keamanan jaringan dan pengujian celah, John (John the Ripper) dipakai untuk menguji/memecahkan hash atau file sandi secara offline, sedangkan Hydra dipakai untuk menguji autentikasi layanan jaringan (seperti SSH, FTP, HTTP, Telnet) secara online. Nmap digunakan untuk memindai jaringan, host aktif, port terbuka, dan layanan; Wireshark digunakan untuk menangkap dan menganalisis paket data di jaringan; Aircrack digunakan untuk menguji keamanan jaringan Wi-Fi (WEP/WPA/WPA2); Metasploit digunakan sebagai framework pengujian/eksploitasi kerentanan sistem; dan SQLmap digunakan untuk mendeteksi serta menguji celah SQL Injection pada aplikasi web/database."
          },
          {
            topik: "Mitigasi Ancaman, Pengamanan Perangkat & Pengelolaan Jaringan",
            isi: "Mencakup bentuk dan penyebab ancaman jaringan, mitigasi ancaman, serta pengamanan perangkat jaringan. Pada pengelolaan jaringan meliputi penerapan administrative roles, pemantauan dan manajemen perangkat, manajemen serta pelaporan jaringan, sistem AAA (Authentication, Authorization, and Accounting), serta penerapan ACL (Access Control List) dan firewall."
          }
        ]
      }
    ]
  }
};

// ELEMEN DOM
const viewJadwal = document.getElementById("view-jadwal");
const viewDetail = document.getElementById("view-detail");
const dayTabs = document.getElementById("day-tabs");
const dayTitle = document.getElementById("day-title");
const subjectContainer = document.getElementById("subject-container");

const backBtn = document.getElementById("back-btn");
const detailHari = document.getElementById("detail-hari");
const detailJam = document.getElementById("detail-jam");
const detailMapel = document.getElementById("detail-mapel");
const detailKisi = document.getElementById("detail-kisi");
const detailMateri = document.getElementById("detail-materi");

let activeDay = "senin";

// RENDER KARTU PELAJARAN DI HALAMAN JADWAL
function renderJadwal(hari) {
  activeDay = hari;
  const dataHari = jadwalUlangan[hari];
  dayTitle.textContent = dataHari.judul;
  subjectContainer.innerHTML = "";

  dataHari.pelajaran.forEach((item, index) => {
    const card = document.createElement("div");
    card.className = "subject-card";

    card.innerHTML = `
      <div>
        <span class="time-badge">⏰ ${item.jam}</span>
        <div class="subject-name">${item.mapel}</div>
      </div>
      <button class="open-btn" data-index="${index}">Buka Kisi-Kisi & Materi</button>
    `;

    card.querySelector(".open-btn").addEventListener("click", () => {
      openDetail(hari, index);
    });

    subjectContainer.appendChild(card);
  });
}

// BUKA HALAMAN DETAIL PELAJARAN
function openDetail(hari, index) {
  const dataHari = jadwalUlangan[hari];
  const item = dataHari.pelajaran[index];

  detailHari.textContent = dataHari.label;
  detailJam.textContent = `⏰ ${item.jam}`;
  detailMapel.textContent = item.mapel;

  // Render Kisi-Kisi (mendukung string maupun objek { teks, gambar })
  if (item.kisi && item.kisi.length > 0) {
    const listHtml = item.kisi
      .map((poin) => {
        if (typeof poin === "string") {
          return `<li>${poin}</li>`;
        }
        const imgHtml = poin.gambar
          ? `<img src="${poin.gambar}" alt="${poin.teks}" class="kisi-img" />`
          : "";
        return `<li>${poin.teks}${imgHtml}</li>`;
      })
      .join("");

    detailKisi.innerHTML = `<ul class="kisi-list">${listHtml}</ul>`;
  } else {
    detailKisi.innerHTML = `<p class="empty-note">Kisi-kisi belum diisi.</p>`;
  }

  // Render Materi (mendukung isi paragraf, daftar poin string maupun objek { teks, gambar }, dan gambar topik opsional)
  if (item.materi && item.materi.length > 0) {
    detailMateri.innerHTML = item.materi
      .map((m) => {
        const imgHtml = m.gambar
          ? `<img src="${m.gambar}" alt="${m.topik}" class="materi-img" />`
          : "";

        const isiHtml = m.isi ? `<p>${m.isi}</p>` : "";

        const poinHtml =
          m.poin && m.poin.length > 0
            ? `<div class="materi-poin">${m.poin
                .map((p) => {
                  if (typeof p === "object" && p !== null) {
                    const pImg = p.gambar
                      ? `<img src="${p.gambar}" alt="${p.teks}" class="materi-img" />`
                      : "";
                    return `<div class="poin-block"><p>${p.teks}</p>${pImg}</div>`;
                  }
                  return `<p>${p}</p>`;
                })
                .join("")}</div>`
            : "";

        return `
          <div class="materi-item">
            <h4>${m.topik}</h4>
            ${isiHtml}
            ${poinHtml}
            ${imgHtml}
          </div>
        `;
      })
      .join("");
  } else {
    detailMateri.innerHTML = `<p class="empty-note">Materi belum diisi.</p>`;
  }

  // Ganti tampilan ke halaman detail
  viewJadwal.classList.add("hidden");
  viewDetail.classList.remove("hidden");
  window.scrollTo({ top: 0, behavior: "smooth" });
}

// KEMBALI KE HALAMAN JADWAL
backBtn.addEventListener("click", () => {
  viewDetail.classList.add("hidden");
  viewJadwal.classList.remove("hidden");
});

// GANTI HARI
dayTabs.addEventListener("click", (e) => {
  const btn = e.target.closest(".tab-btn");
  if (!btn) return;

  document.querySelectorAll(".tab-btn").forEach((b) => b.classList.remove("active"));
  btn.classList.add("active");

  renderJadwal(btn.dataset.day);
});

// INISIALISASI AWAL
renderJadwal("senin");