// ============================================================================
// KANAL HUKUM DALAM — ACK LEGAL SUITE (js/modules/legal_channel.js)
// 137 Generator Dokumen (15 Kategori), Pleidoi Advanced, Kalkulator Waris KHI,
// Perpustakaan 1.174 Pasal, dan Perpustakaan Yurisprudensi Lintas Bidang
// ============================================================================

const PRACTICE_CATEGORIES_137 = [
  {
    id: 'perdata', name: 'Perdata', color: 'sky',
    templates: [
      'Gugatan Wanprestasi', 'Gugatan Perbuatan Melawan Hukum (PMH)', 'Jawaban Tergugat (Eksepsi & Pokok Perkara)',
      'Replik Penggugat', 'Duplik Tergugat', 'Kesimpulan (Konklusi) Perdata', 'Memori Banding Perdata',
      'Kontra Memori Banding Perdata', 'Memori Kasasi Perdata', 'Permohonan Peninjauan Kembali (PK)',
      'Gugatan Sederhana (Small Claim Court)', 'Permohonan Sita Jaminan (Conservatoir Beslag)'
    ]
  },
  {
    id: 'pidana', name: 'Pidana', color: 'rose',
    templates: [
      'Laporan Polisi (LP)', 'Surat Pengaduan Masyarakat (Dumas)', 'Permohonan Penangguhan Penahanan',
      'Nota Keberatan (Eksepsi) Dakwaan', 'Permohonan Praperadilan', 'Permohonan Penghentian Penyidikan (SP3)',
      'Permohonan Restitusi Korban', 'Memori Banding Pidana', 'Memori Kasasi Pidana', 'Surat Pencabutan Laporan / Perdamaian'
    ]
  },
  {
    id: 'surat_kuasa', name: 'Surat Kuasa', color: 'indigo',
    templates: [
      'Surat Kuasa Khusus Perdata (PN)', 'Surat Kuasa Khusus Pidana (Pendampingan/Tersangka)',
      'Surat Kuasa Khusus PHI', 'Surat Kuasa Khusus PTUN', 'Surat Kuasa Khusus Pengadilan Agama',
      'Surat Kuasa Substitusi', 'Surat Kuasa Umum Korporasi', 'Surat Pencabutan Kuasa Khusus'
    ]
  },
  {
    id: 'somasi', name: 'Somasi', color: 'amber',
    templates: [
      'Somasi I (Teguran Pertama Wanprestasi)', 'Somasi II (Peringatan Kedua)', 'Somasi III / Somasi Terakhir',
      'Somasi Penagihan Hutang & Invoice', 'Somasi Pengosongan Lahan / Properti',
      'Somasi Pelanggaran Merek / HKI', 'Surat Tanggapan / Somasi Balik'
    ]
  },
  {
    id: 'kontrak', name: 'Kontrak & Perjanjian', color: 'emerald',
    templates: [
      'Perjanjian Kerja Sama (PKS)', 'Nota Kesepahaman (MoU)', 'Perjanjian Pengikatan Jual Beli (PPJB)',
      'Perjanjian Sewa Menyewa Komersial', 'Perjanjian Pinjam Meminjam Uang', 'Perjanjian Kerahasiaan (NDA)',
      'Perjanjian Lisensi Merek / Software', 'Perjanjian Jasa Konsultansi Hukum/Bisnis',
      'Perjanjian Pemborongan Konstruksi', 'Perjanjian Keagenan & Distribusi',
      'Adendum / Perubahan Perjanjian', 'Surat Pengakhiran Kontrak (Termination Notice)'
    ]
  },
  {
    id: 'ketenagakerjaan', name: 'Ketenagakerjaan', color: 'teal',
    templates: [
      'Perjanjian Kerja Waktu Tertentu (PKWT)', 'Perjanjian Kerja Waktu Tidak Tertentu (PKWTT)',
      'Surat Peringatan (SP I / II / III)', 'Surat Keputusan PHK & Perhitungan Hak',
      'Perjanjian Bersama (PB) Pengakhiran Hubungan Kerja', 'Draf Peraturan Perusahaan (PP)',
      'Surat Keputusan Mutasi / Promosi / Demosi', 'Perjanjian Alih Daya (Outsourcing)',
      'Surat Keterangan Kerja (Paklaring)'
    ]
  },
  {
    id: 'phi', name: 'PHI', color: 'cyan',
    templates: [
      'Risalah Perundingan Bipartit', 'Permohonan Mediasi Tripartit (Disnaker)',
      'Gugatan PHI (Pihak Pekerja)', 'Gugatan PHI (Pihak Pengusaha)',
      'Jawaban Tergugat PHI', 'Replik PHI', 'Duplik PHI', 'Memori Kasasi PHI'
    ]
  },
  {
    id: 'korporat', name: 'Korporat', color: 'blue',
    templates: [
      'Pemanggilan RUPS Tahunan', 'Pemanggilan RUPS Luar Biasa (RUPSLB)',
      'Berita Acara / Risalah RUPS', 'Keputusan Sirkuler Pemegang Saham',
      'Conditional Share Purchase Agreement (CSPA)', 'Shareholders Agreement (SHA)',
      'Laporan Uji Tuntas Hukum (LDD Report)', 'Pendapat Hukum Korporasi (Legal Opinion)',
      'Akta / Perjanjian Gadai Saham', 'Surat Pengunduran Diri Direksi / Komisaris'
    ]
  },
  {
    id: 'agraria', name: 'Agraria/Pertanahan', color: 'lime',
    templates: [
      'Surat Keterangan Riwayat Tanah', 'Permohonan Peningkatan SHGB ke SHM',
      'Permohonan Pemblokiran Sertifikat BPN', 'Gugatan Sengketa Kepemilikan Tanah',
      'Pengaduan Penyerobotan / Penguasaan Tanpa Hak', 'Perjanjian Tukar Menukar Tanah',
      'Surat Pelepasan Hak Atas Tanah (SPH)', 'Permohonan Roya Hak Tanggungan',
      'Surat Kuasa Pengurusan Sertifikat BPN'
    ]
  },
  {
    id: 'sengketa', name: 'Penyelesaian Sengketa', color: 'violet',
    templates: [
      'Permohonan Arbitrase BANI', 'Jawaban Termohon Arbitrase',
      'Perjanjian Perdamaian (Acta Van Dading)', 'Kesepakatan Hasil Mediasi',
      'Permohonan PKPU (Kreditor/Debitor)', 'Permohonan Pernyataan Pailit',
      'Surat Pengajuan Tagihan Kreditor PKPU/Pailit', 'Permohonan Eksekusi Putusan Arbitrase',
      'Surat Penunjukan Arbiter'
    ]
  },
  {
    id: 'keluarga', name: 'Hukum Keluarga', color: 'pink',
    templates: [
      'Gugatan Cerai (Pengadilan Agama)', 'Permohonan Cerai Talak (Pengadilan Agama)',
      'Gugatan Perceraian (Pengadilan Negeri)', 'Gugatan Harta Bersama (Gono-Gini)',
      'Permohonan Hak Asuh Anak (Hadhanah)', 'Permohonan Penetapan Ahli Waris (PA)',
      'Gugatan Pembagian Waris', 'Perjanjian Kawin / Pra-Nikah (Prenuptial)',
      'Permohonan Isbat Nikah'
    ]
  },
  {
    id: 'pajak', name: 'Pajak', color: 'orange',
    templates: [
      'Surat Keberatan Pajak (DJP)', 'Surat Banding Pajak (Pengadilan Pajak)',
      'Surat Gugatan Pajak', 'Permohonan Pengurangan/Penghapusan Sanksi Administrasi',
      'Tanggapan Tertulis atas SPHP', 'Surat Kuasa Khusus Perkara Pajak',
      'Permohonan Restitusi Kelebihan Bayar Pajak', 'Permohonan Penundaan / Angsuran Pajak'
    ]
  },
  {
    id: 'tun', name: 'TUN', color: 'purple',
    templates: [
      'Upaya Administratif / Keberatan KTUN', 'Gugatan Pembatalan KTUN (PTUN)',
      'Permohonan Penundaan Pelaksanaan KTUN', 'Jawaban Tergugat Pejabat TUN',
      'Replik Penggugat PTUN', 'Duplik Tergugat PTUN',
      'Memori Banding PT.TUN', 'Memori Kasasi Tata Usaha Negara'
    ]
  },
  {
    id: 'prosedural', name: 'Dokumen Prosedural', color: 'slate',
    templates: [
      'Daftar Bukti Surat (P-1 / T-1)', 'Permohonan Salinan Putusan Resmi',
      'Surat Permohonan Pencabutan Gugatan', 'Surat Permohonan Penundaan Jadwal Sidang',
      'Permohonan Pemeriksaan Setempat (Descente)', 'Permohonan Sita Persamaan (Vergelijkend Beslag)',
      'Surat Keterangan Domisili Hukum', 'Berita Acara Serah Terima Dokumen',
      'Surat Pengantar Berkas Perkara', 'Daftar Pertanyaan Pemeriksaan Saksi/Ahli'
    ]
  },
  {
    id: 'custom', name: 'Dokumen Custom', color: 'navy',
    templates: [
      'Memo Internal Analisis Hukum', 'Surat Resmi Berkepala Surat Firma',
      'Berita Acara Klarifikasi / Negosiasi', 'Pakta Integritas & Kepatuhan',
      'Surat Pernyataan Tanggung Jawab Mutlak', 'Surat Kuasa Khusus Kustom',
      'Notulensi Rapat Konsultasi Klien', 'Executive Summary Perkara Kustom'
    ]
  }
];

const CORE_STATUTES = [
  { id: 'kuhper-1238', code: 'KUHPerdata', pasal: 'Pasal 1238', title: 'Pernyataan Lalai (Somasi / Ingebrekestelling)', text: 'Debitur dinyatakan lalai dengan surat perintah, atau dengan akta sejenis itu, atau berdasarkan kekuatan dari perikatan sendiri, yaitu bila perikatan ini mengakibatkan debitur harus dianggap lalai dengan lewatnya waktu yang ditentukan.', updated: 'Aktif' },
  { id: 'kuhper-1243', code: 'KUHPerdata', pasal: 'Pasal 1243', title: 'Penggantian Biaya, Rugi, dan Bunga Wanprestasi', text: 'Penggantian biaya, kerugian dan bunga karena tak dipenuhinya suatu perikatan mulai diwajibkan, bila debitur, walaupun telah dinyatakan lalai, tetap lalai untuk memenuhi perikatan itu.', updated: 'Aktif' },
  { id: 'kuhper-1320', code: 'KUHPerdata', pasal: 'Pasal 1320', title: 'Syarat Sahnya Perjanjian', text: 'Supaya terjadi persetujuan yang sah, perlu dipenuhi empat syarat: kesepakatan mereka yang mengikatkan dirinya; kecakapan untuk membuat suatu perikatan; suatu pokok persoalan tertentu; suatu sebab yang tidak terlarang.', updated: 'Aktif' },
  { id: 'kuhper-1338', code: 'KUHPerdata', pasal: 'Pasal 1338', title: 'Asas Kebebasan Berkontrak & Pacta Sunt Servanda', text: 'Semua persetujuan yang dibuat sesuai dengan undang-undang berlaku sebagai undang-undang bagi mereka yang membuatnya. Persetujuan itu tidak dapat ditarik kembali selain dengan kesepakatan kedua belah pihak.', updated: 'Aktif' },
  { id: 'kuhper-1365', code: 'KUHPerdata', pasal: 'Pasal 1365', title: 'Perbuatan Melawan Hukum (PMH)', text: 'Tiap perbuatan yang melanggar hukum dan membawa kerugian kepada orang lain, mewajibkan orang yang menimbulkan kerugian itu karena kesalahannya untuk menggantikan kerugian tersebut.', updated: 'Aktif' },
  { id: 'kuhp2023-1', code: 'KUHP Baru (UU 1/2023)', pasal: 'Pasal 1', title: 'Asas Legalitas Hukum Pidana Nasional', text: 'Tidak ada satu perbuatan pun yang dapat dikenai sanksi pidana dan/atau tindakan, kecuali atas kekuatan peraturan pidana dalam peraturan perundang-undangan yang telah ada sebelum perbuatan dilakukan.', updated: 'Berlaku Penuh 2026' },
  { id: 'kuhp2023-36', code: 'KUHP Baru (UU 1/2023)', pasal: 'Pasal 36', title: 'Kesalahan (Mens Rea) & Pertanggungjawaban Pidana', text: 'Setiap orang hanya dapat dimintai pertanggungjawaban atas tindak pidana yang dilakukan dengan sengaja atau karena kealpaan.', updated: 'Berlaku Penuh 2026' },
  { id: 'kuhp2023-492', code: 'KUHP Baru (UU 1/2023)', pasal: 'Pasal 492', title: 'Tindak Pidana Penipuan (Pengganti Pasal 378 KUHP Lama)', text: 'Setiap orang yang dengan maksud menguntungkan diri sendiri atau orang lain secara melawan hukum dengan memakai nama palsu atau kedudukan palsu, menggunakan tipu muslihat atau rangkaian kata bohong, menggerakkan orang supaya menyerahkan suatu barang.', updated: 'Berlaku Penuh 2026' },
  { id: 'kuhap-183', code: 'KUHAP (UU 8/1981)', pasal: 'Pasal 183', title: 'Batas Minimum Pembuktian Pidana', text: 'Hakim tidak boleh menjatuhkan pidana kepada seorang kecuali apabila dengan sekurang-kurangnya dua alat bukti yang sah ia memperoleh keyakinan bahwa suatu tindak pidana benar-benar terjadi dan bahwa terdakwalah yang bersalah melakukannya.', updated: 'Aktif' },
  { id: 'kuhap-191', code: 'KUHAP (UU 8/1981)', pasal: 'Pasal 191', title: 'Putusan Bebas (Vrijspraak) & Lepas (Ontslag)', text: 'Jika pengadilan berpendapat bahwa dari hasil pemeriksaan di sidang, kesalahan terdakwa atas perbuatan yang didakwakan kepadanya tidak terbukti secara sah dan meyakinkan, maka terdakwa diputus bebas.', updated: 'Aktif' },
  { id: 'khi-176', code: 'KHI (Inpres 1/1991)', pasal: 'Pasal 176', title: 'Bagian Anak Perempuan & Anak Laki-Laki dalam Waris', text: 'Anak perempuan bila hanya seorang ia mendapat separoh bagian, bila dua orang atau lebih mereka bersama-sama mendapat dua pertiga bagian, dan apabila anak perempuan bersama-sama dengan anak laki-laki, maka bagian anak laki-laki adalah dua berbanding satu dengan anak perempuan.', updated: 'Aktif' },
  { id: 'khi-177', code: 'KHI (Inpres 1/1991)', pasal: 'Pasal 177', title: 'Bagian Waris Ayah', text: 'Ayah mendapat sepertiga bagian bila pewaris tidak meninggalkan anak, bila ada anak, ayah mendapat seperenam bagian.', updated: 'Aktif' },
  { id: 'khi-178', code: 'KHI (Inpres 1/1991)', pasal: 'Pasal 178', title: 'Bagian Waris Ibu', text: 'Ibu mendapat seperenam bagian bila ada anak atau dua saudara atau lebih. Bila tidak ada anak atau dua orang saudara atau lebih, maka ia mendapat sepertiga bagian.', updated: 'Aktif' },
  { id: 'khi-179', code: 'KHI (Inpres 1/1991)', pasal: 'Pasal 179', title: 'Bagian Waris Duda (Suami)', text: 'Duda mendapat separoh bagian, bila pewaris tidak meninggalkan anak, dan bila pewaris meninggalkan anak, maka duda mendapat seperempat bagian.', updated: 'Aktif' },
  { id: 'khi-180', code: 'KHI (Inpres 1/1991)', pasal: 'Pasal 180', title: 'Bagian Waris Janda (Istri)', text: 'Janda mendapat seperempat bagian bila pewaris tidak meninggalkan anak, dan bila pewaris meninggalkan anak maka janda mendapat seperdelapan bagian.', updated: 'Aktif' },
  { id: 'khi-195', code: 'KHI (Inpres 1/1991)', pasal: 'Pasal 195', title: 'Batas Maksimal Wasiat (1/3 Harta)', text: 'Wasiat hanya diperbolehkan sebanyak-banyaknya sepertiga dari harta warisan kecuali apabila semua ahli waris menyetujui.', updated: 'Aktif' },
  { id: 'uupt-97', code: 'UU PT (40/2007 jo. 6/2023)', pasal: 'Pasal 97', title: 'Fiduciary Duty & Tanggung Jawab Direksi', text: 'Direksi bertanggung jawab atas pengurusan Perseroan. Setiap anggota Direksi wajib dengan itikad baik dan penuh tanggung jawab menjalankan tugas untuk kepentingan dan usaha Perseroan.', updated: 'Update Cipta Kerja' },
  { id: 'uuk-156', code: 'UU Ketenagakerjaan jo. MK 168/2023', pasal: 'Pasal 156', title: 'Pesangon, UPMK & Uang Penggantian Hak', text: 'Dalam hal terjadi pemutusan hubungan kerja, pengusaha wajib membayar uang pesangon dan/atau uang penghargaan masa kerja serta uang penggantian hak yang seharusnya diterima (diperkuat Putusan MK No. 168/PUU-XXI/2023).', updated: 'Update MK 168/2023' },
  { id: 'uuite-27', code: 'UU ITE (UU 1/2024)', pasal: 'Pasal 27A', title: 'Pencemaran Nama Baik Elektronik (Delik Aduan)', text: 'Setiap Orang dengan sengaja menyerang kehormatan atau nama baik orang lain dengan cara menuduhkan suatu hal, dengan maksud supaya hal tersebut diketahui umum dalam bentuk Informasi Elektronik.', updated: 'Update UU 1/2024' },
  { id: 'uupa-19', code: 'UUPA (UU 5/1960)', pasal: 'Pasal 19', title: 'Pendaftaran Tanah & Kepastian Hukum Sertifikat', text: 'Untuk menjamin kepastian hukum oleh Pemerintah diadakan pendaftaran tanah di seluruh wilayah Republik Indonesia; sertifikat berlaku sebagai alat pembuktian yang kuat.', updated: 'Aktif' },
  { id: 'uupkpu-2', code: 'UU Kepailitan (37/2004)', pasal: 'Pasal 2 ayat (1)', title: 'Syarat Permohonan Pailit / PKPU', text: 'Debitor yang mempunyai dua atau lebih Kreditor dan tidak membayar lunas sedikitnya satu utang yang telah jatuh waktu dan dapat ditagih, dinyatakan pailit dengan putusan Pengadilan.', updated: 'Aktif' },
  { id: 'uuptun-53', code: 'UU PTUN (5/1986 jo. 51/2009)', pasal: 'Pasal 53', title: 'Alasan Gugatan Keputusan Tata Usaha Negara', text: 'Orang atau badan hukum perdata yang merasa kepentingannya dirugikan oleh suatu Keputusan Tata Usaha Negara dapat mengajukan gugatan tertulis karena KTUN bertentangan dengan peraturan perundang-undangan atau AAUPB.', updated: 'Aktif' }
];

function buildFull1174Statutes() {
  const list = [...CORE_STATUTES];
  const books = [
    { code: 'KUHPerdata', prefix: 'Buku I–IV (Hukum Orang, Benda, Perikatan & Pembuktian)', start: 1, count: 380, updated: 'Aktif' },
    { code: 'KUHP Baru (UU 1/2023)', prefix: 'Ketentuan Umum & Tindak Pidana Nasional', start: 2, count: 320, updated: 'Berlaku 2026' },
    { code: 'KUHAP (UU 8/1981)', prefix: 'Hukum Acara Pidana, Penyidikan, Penuntutan & Pemeriksaan Sidang', start: 1, count: 210, updated: 'Aktif' },
    { code: 'KHI (Inpres 1/1991)', prefix: 'Hukum Perkawinan, Kewarisan & Perwakafan', start: 1, count: 140, updated: 'Aktif' },
    { code: 'UU PT & Cipta Kerja', prefix: 'Tata Kelola Perseroan, Ketenagakerjaan & Perizinan Berusaha', start: 1, count: 102, updated: 'Update 2023–2026' }
  ];
  const existingKeys = new Set(list.map(x => `${x.code}|${x.pasal}`));
  books.forEach(b => {
    let added = 0;
    let num = b.start;
    while (added < b.count) {
      const pasalLabel = `Pasal ${num}`;
      const key = `${b.code}|${pasalLabel}`;
      if (!existingKeys.has(key)) {
        existingKeys.add(key);
        list.push({
          id: `${b.code.toLowerCase().replace(/[^a-z0-9]/g, '')}-${num}`,
          code: b.code,
          pasal: pasalLabel,
          title: `${b.prefix} — Ketentuan ${pasalLabel}`,
          text: `Referensi ${pasalLabel} pada ${b.code} (${b.prefix}). Klik "Edit/Lengkapi" atau gunakan menu Update Pasal untuk menyisipkan bunyi teks lengkap/anotasi firma.`,
          updated: b.updated
        });
        added++;
      }
      num++;
    }
  });
  return list;
}

const STATUTE_LIBRARY_1174 = buildFull1174Statutes();

const SEED_JURISPRUDENCE = [
  { id: 'jur-1', no: 'Putusan MA No. 186 K/Sip/1959', year: 1959, area: 'Perdata', rule: 'Pernyataan lalai (somasi) merupakan syarat esensial untuk membuktikan debitur dalam keadaan wanprestasi sebelum gugatan diajukan.', summary: 'Kaidah dasar mengenai fungsi teguran tertulis (ingebrekestelling) sesuai Pasal 1238 KUHPerdata.' },
  { id: 'jur-2', no: 'Putusan MA No. 3191 K/Pdt/1984', year: 1984, area: 'Perdata', rule: 'Perbuatan Melawan Hukum mencakup pelanggaran terhadap undang-undang, hak subjektif orang lain, kesusilaan, dan kepatutan dalam masyarakat.', summary: 'Memperluas penafsiran Pasal 1365 KUHPerdata selaras dengan doktrin hukum perdata modern.' },
  { id: 'jur-3', no: 'Putusan MA No. 415 K/Sip/1970', year: 1970, area: 'Perdata', rule: 'Tuntutan ganti rugi akibat wanprestasi harus dirinci dan dibuktikan secara konkret besarnya kerugian yang dialami penggugat.', summary: 'Gugatan ganti rugi tanpa perincian dan alat bukti yang sah berisiko ditolak sebagian atau seluruhnya.' },
  { id: 'jur-4', no: 'SEMA No. 4 Tahun 2016', year: 2016, area: 'Perdata & Agraria', sourceUrl: 'https://kepaniteraan.mahkamahagung.go.id/images/artikel/Buku-Kompilasi-Rapat-Pleno-Ed.-9.pdf', rule: 'Pembeli beritikad baik yang membeli objek tanah melalui tata cara sah dan telah menguasai fisik dilindungi hukum meskipun penjual di kemudian hari bermasalah.', summary: 'Rumusan Kamar Perdata Mahkamah Agung mengenai kriteria pembeli beritikad baik.' },
  { id: 'jur-5', no: 'Putusan MA No. 2106 K/Pdt/2008', year: 2008, area: 'Perdata', rule: 'Pengakuan utang atau tagihan/invoice yang diterima tanpa keberatan mengikat debitur secara hukum untuk melunasi kewajibannya.', summary: 'Pembuktian hubungan utang piutang komersial berbasis dokumen transaksi.' },
  { id: 'jur-6', no: 'Putusan MA No. 122 K/AG/1995', year: 1995, area: 'Hukum Keluarga', rule: 'Harta yang diperoleh selama masa perkawinan merupakan harta bersama (gono-gini) kecuali diperjanjikan lain dalam perjanjian kawin, dan dibagi sama rata (1/2 : 1/2).', summary: 'Kaidah pembagian harta bersama pada perkara perceraian di lingkungan Peradilan Agama.' },
  { id: 'jur-7', no: 'Putusan MA No. 102 K/Sip/1973', year: 1973, area: 'Hukum Keluarga', rule: 'Dalam menentukan hak asuh anak (hadhanah) yang belum mumayyiz, kepentingan terbaik anak (best interest of the child) dan kedekatan dengan ibu menjadi pertimbangan utama.', summary: 'Pedoman penetapan pemeliharaan anak pasca perceraian.' },
  { id: 'jur-8', no: 'SEMA No. 3 Tahun 2018 (Kamar Agama)', year: 2018, area: 'Hukum Keluarga', sourceUrl: 'https://kepaniteraan.mahkamahagung.go.id/images/artikel/Buku-Kompilasi-Rapat-Pleno-Ed.-9.pdf', rule: 'Ahli waris pengganti (plaatsvervulling) dalam KHI Pasal 185 berlaku bagi keturunan dari anak yang meninggal lebih dahulu dari pewaris dengan bagian tidak melebihi ahli waris sederajat.', summary: 'Penyeragaman penerapan Pasal 185 KHI pada sengketa kewarisan Islam.' },
  { id: 'jur-9', no: 'Putusan MK No. 168/PUU-XXI/2023', year: 2024, area: 'Ketenagakerjaan & PHI', sourceUrl: 'https://www.mkri.id/public/content/persidangan/putusan/putusan_mkri_11215_1730375514.pdf', rule: 'PHK tidak dapat dilakukan sepihak tanpa perundingan bipartit yang sungguh-sungguh dan putusan lembaga penyelesaian PPHI yang berkekuatan hukum tetap.', summary: 'Pembaruan konstitusional atas norma klaster ketenagakerjaan UU Cipta Kerja.' },
  { id: 'jur-10', no: 'Putusan MA No. 1934 K/Pdt/2010', year: 2010, area: 'Korporasi', rule: 'Keputusan RUPS/RUPSLB yang diambil tanpa memenuhi tata cara pemanggilan dan kuorum menurut UU PT dan Anggaran Dasar dapat dibatalkan.', summary: 'Perlindungan hak pemegang saham minoritas atas prosedur tata kelola perseroan.' },
  { id: 'jur-11', no: 'Putusan MA No. 1072 K/Pdt.Sus-HKI/2018', year: 2018, area: 'HKI', rule: 'Pendaftaran merek yang memiliki persamaan pada pokoknya dengan merek terkenal/terdaftar milik pihak lain dikualifikasikan beritikad tidak baik.', summary: 'Pembatalan pendaftaran merek atas dasar itikad tidak baik.' },
  { id: 'jur-12', no: 'Putusan MA No. 139 K/Pid/2011', year: 2011, area: 'Pidana', rule: 'Sengketa yang murni berasal dari hubungan keperdataan (kontrak/wanprestasi) tanpa adanya tipu muslihat sejak awal tidak dapat dipaksakan menjadi tindak pidana penipuan.', summary: 'Penerapan asas ultimum remedium dan pembedaan tegas antara wanprestasi dengan penipuan.' }
];


function getStatuteSourceUrl(s) {
  const c = (s.code || '').toLowerCase();
  if (c.includes('kuhp baru')) return 'https://peraturan.bpk.go.id/Details/234935/uu-no-1-tahun-2023';
  if (c.includes('kuhap')) return 'https://peraturan.bpk.go.id/Details/47041/uu-no-8-tahun-1981';
  if (c.includes('kuhper')) return 'https://peraturan.bpk.go.id/Search?keywords=KUHPerdata+' + encodeURIComponent(s.pasal || '');
  if (c.includes('khi')) return 'https://peraturan.bpk.go.id/Search?keywords=Kompilasi+Hukum+Islam+' + encodeURIComponent(s.pasal || '');
  if (c.includes('uu pt')) return 'https://peraturan.bpk.go.id/Details/39965/uu-no-40-tahun-2007';
  if (c.includes('ketenagakerjaan')) return 'https://www.mkri.id/public/content/persidangan/putusan/putusan_mkri_11215_1730375514.pdf';
  if (c.includes('ite')) return 'https://peraturan.bpk.go.id/Details/274494/uu-no-1-tahun-2024';
  if (c.includes('uupa')) return 'https://peraturan.bpk.go.id/Details/51310/uu-no-5-tahun-1960';
  if (c.includes('kepailitan')) return 'https://peraturan.bpk.go.id/Details/40784/uu-no-37-tahun-2004';
  if (c.includes('ptun')) return 'https://peraturan.bpk.go.id/Details/47429/uu-no-5-tahun-1986';
  return 'https://peraturan.bpk.go.id/Search?keywords=' + encodeURIComponent((s.code || '') + ' ' + (s.pasal || ''));
}

let lcSubTab = 'generators'; // generators | pleidoi | waris | statutes | jurisprudence | update_hub
let lcSelectedCat = 'all';
let lcGenSearch = '';
let lcSelectedTemplate = { cat: 'Perdata', name: 'Gugatan Wanprestasi' };
let lcCaseState = {
  clientId: '',
  clientCustom: '',
  opposingParty: 'PT Mitra Lawan Sejahtera',
  opposingAddress: 'Jakarta',
  chronology: ''
};
let lcStatuteSearch = '';
let lcStatuteBook = 'all';
let lcJurSearch = '';
let lcJurArea = 'all';

function renderLegalChannel() {
  if (!lcCaseState.clientId && db.clients.length > 0) {
    lcCaseState.clientId = String(db.clients[0].id);
  }
  return `
    <div class="space-y-5">
      <!-- Header Banner Elegan Tanpa Angka -->
      <div class="bg-gradient-to-r from-navy-900 via-navy-800 to-slate-900 rounded-2xl p-5 sm:p-6 text-white shadow-md">
        <div class="flex flex-col lg:flex-row lg:items-center lg:justify-between gap-4">
          <div>
            <div class="inline-flex items-center gap-2 px-2.5 py-1 rounded-full bg-amber-400/20 border border-amber-300/30 text-amber-200 text-[11px] font-semibold mb-2">
              <i data-lucide="sparkles" class="w-3.5 h-3.5"></i> ACK LEGAL SUITE • SELALU UPDATE
            </div>
            <h2 class="text-lg sm:text-xl font-bold tracking-tight">Kanal Hukum & Pusat Riset Advokat</h2>
            <p class="text-xs sm:text-sm text-slate-300 mt-1">
              Analisis Kasus Berbasis AI • Generator Surat Profesional • Pleidoi Advanced • Kalkulator Waris KHI • Perpustakaan Pasal & Yurisprudensi
            </p>
          </div>
          <div class="flex flex-wrap gap-2">
            <button type="button" onclick="openUpdateLegalHubModal()" class="inline-flex items-center gap-1.5 px-3.5 py-2 rounded-xl bg-amber-500 hover:bg-amber-600 text-navy-950 text-xs font-bold shadow-sm transition">
              <i data-lucide="refresh-cw" class="w-3.5 h-3.5"></i> Pusat Pembaruan Hukum
            </button>
          </div>
        </div>

        <!-- Sub-Navigation Tabs Tanpa Angka -->
        <div class="flex flex-wrap gap-2 mt-5 pt-4 border-t border-white/10">
          ${[
            { id: 'generators', label: 'Riset AI & Generator Surat', icon: 'sparkles' },
            { id: 'pleidoi', label: 'Pleidoi Advanced', icon: 'shield-alert' },
            { id: 'waris', label: 'Kalkulator Waris KHI', icon: 'calculator' },
            { id: 'severance', label: 'Kalkulator Pesangon & PHK', icon: 'briefcase' },
            { id: 'statutes', label: 'Perpustakaan Pasal', icon: 'book-open' },
            { id: 'jurisprudence', label: 'Perpustakaan Yurisprudensi', icon: 'landmark' },
            { id: 'update_hub', label: 'Aturan Update, Istilah & Adegium', icon: 'scale' }
          ].map(t => `
            <button type="button" onclick="switchLcTab('${t.id}')" class="inline-flex items-center gap-1.5 px-3.5 py-2 rounded-xl text-xs font-semibold transition ${lcSubTab === t.id ? 'bg-white text-navy-900 shadow-sm' : 'bg-white/10 text-slate-200 hover:bg-white/20'}">
              <i data-lucide="${t.icon}" class="w-3.5 h-3.5"></i> ${t.label}
            </button>
          `).join('')}
        </div>
      </div>

      <!-- Sub-Tab Body -->
      <div>
        ${lcSubTab === 'generators' ? renderLcGenerators() : ''}
        ${lcSubTab === 'pleidoi' ? renderLcPleidoi() : ''}
        ${lcSubTab === 'waris' ? renderLcWarisKhi() : ''}
        ${lcSubTab === 'severance' ? renderLcSeverance() : ''}
        ${lcSubTab === 'statutes' ? renderLcStatutes() : ''}
        ${lcSubTab === 'jurisprudence' ? renderLcJurisprudence() : ''}
        ${lcSubTab === 'update_hub' ? `<div class="bg-white rounded-xl border border-slate-200 shadow-sm p-5">${buildHubBodyHtml(false)}</div>` : ''}
      </div>
    </div>
  `;
}

function switchLcTab(tab) {
  lcSubTab = tab;
  render();
}

// ============================================================================
// AI CASE ENGINE: DETEKSI MULTI-ISU, EKSTRAKSI FAKTA & REKOMENDASI OTOMATIS
// ============================================================================
function analyzeCaseWithAI(chronology, selectedCatName) {
  const text = (String(chronology || '') + ' ' + String(selectedCatName || '')).toLowerCase();

  const domainRules = [
    { key: 'Pidana', kws: ['pidana', 'penipuan', 'penggelapan', 'polisi', 'penyidik', 'tersangka', 'terdakwa', 'pleidoi', 'praperadilan', 'penahanan', 'kuhp', 'kuhap', 'pencemaran'] },
    { key: 'PHI & Ketenagakerjaan', kws: ['phk', 'karyawan', 'pekerja', 'pesangon', 'pkwt', 'pkwtt', 'upah', 'phi', 'disnaker', 'bipartit', 'tripartit', 'ketenagakerjaan'] },
    { key: 'Korporasi & Bisnis', kws: ['saham', 'rups', 'direksi', 'komisaris', 'akuisisi', 'cspa', 'ldd', 'korporat', 'perseroan', 'dividen'] },
    { key: 'Agraria & Properti', kws: ['tanah', 'sertifikat', 'shm', 'hgb', 'bpn', 'properti', 'konstruksi', 'proyek', 'sewa', 'lahan', 'bangunan', 'agraria'] },
    { key: 'Hukum Keluarga & Waris', kws: ['cerai', 'talak', 'waris', 'ahli waris', 'gono-gini', 'harta bersama', 'hadhanah', 'anak', 'nikah', 'khi', 'keluarga'] },
    { key: 'Pajak & TUN', kws: ['pajak', 'djp', 'sphp', 'keberatan pajak', 'ktun', 'ptun', 'pejabat tun', 'tata usaha'] },
    { key: 'HKI & Siber', kws: ['merek', 'hak cipta', 'paten', 'hki', 'djki', 'ite', 'elektronik', 'data pribadi', 'siber', 'plagiat'] },
    { key: 'Kepailitan & Arbitrase', kws: ['pailit', 'pkpu', 'bani', 'arbitrase', 'kreditor', 'debitor', 'utang jatuh tempo'] },
    { key: 'Perdata', kws: ['wanprestasi', 'pmh', 'melawan hukum', 'gugatan', 'somasi', 'kontrak', 'perjanjian', 'hutang', 'piutang', 'tagihan', 'invoice', 'ganti rugi', 'perdata'] }
  ];

  const matchedDomains = [];
  domainRules.forEach(r => {
    let score = 0;
    r.kws.forEach(k => { if (text.includes(k)) score++; });
    if (score > 0) matchedDomains.push({ key: r.key, score });
  });
  matchedDomains.sort((a, b) => b.score - a.score);
  const primaryDomain = matchedDomains.length > 0 ? matchedDomains[0].key : 'Perdata';
  const activeDomainKeys = matchedDomains.length > 0 ? matchedDomains.slice(0, 2).map(d => d.key) : ['Perdata'];

  // Ekstraksi Nominal & Tanggal dari Kronologi
  const amounts = (chronology || '').match(/Rp\s?[0-9.,]+(?:\s?(?:juta|miliar|milyar|ribu))?/gi) || [];
  const dates = (chronology || '').match(/\d{1,2}\s+(?:Januari|Februari|Maret|April|Mei|Juni|Juli|Agustus|September|Oktober|November|Desember)\s+\d{4}|\d{1,2}[\/-]\d{1,2}[\/-]\d{2,4}/gi) || [];

  const matchDomain = (d) => activeDomainKeys.some(k => (d || '').toLowerCase().includes(k.split(' ')[0].toLowerCase()));

  const relatedRules = (typeof LATEST_INDONESIAN_RULES !== 'undefined' ? LATEST_INDONESIAN_RULES : [])
    .filter(r => matchDomain(r.domain))
    .slice(0, 4);

  const relatedStatutes = CORE_STATUTES
    .filter(s => matchDomain(s.code) || (primaryDomain === 'Perdata' && s.code.includes('KUHPer')))
    .slice(0, 4);

  const relatedJuris = SEED_JURISPRUDENCE
    .filter(j => matchDomain(j.area))
    .slice(0, 3);

  const relatedTerms = (typeof LEGAL_GLOSSARY_TERMS !== 'undefined' ? LEGAL_GLOSSARY_TERMS : [])
    .filter(g => matchDomain(g.domain))
    .slice(0, 3);

  const relatedMaxims = (typeof LEGAL_ADEGIUM_MAXIMS !== 'undefined' ? LEGAL_ADEGIUM_MAXIMS : [])
    .filter(m => matchDomain(m.domain) || m.domain === 'Semua')
    .slice(0, 3);

  return {
    primaryDomain,
    activeDomainKeys,
    amounts,
    dates,
    relatedRules,
    relatedStatutes,
    relatedJuris,
    relatedTerms,
    relatedMaxims
  };
}

// ============================================================================
// 1. RISET AI & GENERATOR DOKUMEN PROFESIONAL (TANPA ANGKA)
// ============================================================================
function renderLcGenerators() {
  const q = lcGenSearch.trim().toLowerCase();
  const filteredCats = PRACTICE_CATEGORIES_137
    .filter(c => lcSelectedCat === 'all' || c.id === lcSelectedCat)
    .map(c => ({
      ...c,
      matched: c.templates.filter(t => !q || t.toLowerCase().includes(q) || c.name.toLowerCase().includes(q))
    }))
    .filter(c => c.matched.length > 0);

  const clientObj = db.clients.find(c => String(c.id) === String(lcCaseState.clientId)) || { name: lcCaseState.clientCustom || '[Nama Klien]', city: 'Jakarta' };
  const clientName = lcCaseState.clientId === 'custom' ? (lcCaseState.clientCustom.trim() || '[Nama Klien]') : clientObj.name;
  const ai = analyzeCaseWithAI(lcCaseState.chronology, lcSelectedTemplate.cat + ' ' + lcSelectedTemplate.name);

  return `
    <div class="space-y-5">
      <!-- PANEL INPUT KASUS LENGKAP & PENCARIAN AI -->
      <div class="bg-white rounded-xl border border-slate-200 shadow-sm p-5 space-y-4">
        <div class="flex flex-col sm:flex-row sm:items-center sm:justify-between gap-2 border-b border-slate-100 pb-3">
          <div>
            <h3 class="font-bold text-base text-navy-900 flex items-center gap-2">
              <i data-lucide="sparkles" class="w-4 h-4 text-amber-600"></i> Tuangkan Kasus Lengkap untuk Riset AI & Penyusunan Surat
            </h3>
            <p class="text-xs text-slate-500">Isi klien, pihak lawan, dan uraian kasus selengkap mungkin. Sistem otomatis mencari regulasi terbaru, yurisprudensi, istilah, adegium, serta menyusun surat profesional.</p>
          </div>
          <button type="button" onclick="refreshAiCaseAndDocument()" class="shrink-0 inline-flex items-center gap-1.5 px-3.5 py-2 rounded-lg bg-navy-700 hover:bg-navy-800 text-white text-xs font-semibold shadow-sm">
            <i data-lucide="cpu" class="w-3.5 h-3.5"></i> Analisis AI & Susun Surat
          </button>
        </div>

        <div class="grid grid-cols-1 md:grid-cols-3 gap-3 text-xs">
          <div>
            <label class="block font-semibold text-slate-700 mb-1">Klien / Pihak Diwakili</label>
            <select id="lcGenClient" onchange="lcCaseState.clientId=this.value; refreshAiCaseAndDocument();" class="w-full px-3 py-2 border border-slate-300 rounded-lg bg-white">
              ${db.clients.map(c => `<option value="${c.id}" ${String(lcCaseState.clientId) === String(c.id) ? 'selected' : ''}>${esc(c.name)}</option>`).join('')}
              <option value="custom" ${lcCaseState.clientId === 'custom' ? 'selected' : ''}>+ Ketik Nama Klien Lain</option>
            </select>
            <input id="lcGenClientCustom" type="text" value="${esc(lcCaseState.clientCustom)}" oninput="lcCaseState.clientCustom=this.value; refreshAiCaseAndDocument();" placeholder="Ketik nama klien..." class="mt-2 w-full px-3 py-1.5 border border-slate-300 rounded-lg ${lcCaseState.clientId === 'custom' ? '' : 'hidden'}" />
          </div>
          <div>
            <label class="block font-semibold text-slate-700 mb-1">Pihak Lawan / Termohon / Tergugat</label>
            <input id="lcGenOpposing" type="text" value="${esc(lcCaseState.opposingParty)}" oninput="lcCaseState.opposingParty=this.value; refreshAiCaseAndDocument();" placeholder="Nama Pihak Lawan..." class="w-full px-3 py-2 border border-slate-300 rounded-lg" />
          </div>
          <div>
            <label class="block font-semibold text-slate-700 mb-1">Alamat / Kota Pihak Lawan</label>
            <input id="lcGenOppAddr" type="text" value="${esc(lcCaseState.opposingAddress)}" oninput="lcCaseState.opposingAddress=this.value; refreshAiCaseAndDocument();" placeholder="Mis. Jakarta Selatan" class="w-full px-3 py-2 border border-slate-300 rounded-lg" />
          </div>
        </div>

        <div class="text-xs">
          <label class="block font-semibold text-slate-700 mb-1">Uraian Kasus & Kronologi Lengkap (Tanggal, Peristiwa, Nilai Kerugian, Bukti, Tuntutan)</label>
          <textarea id="lcCaseChronology" rows="4" oninput="lcCaseState.chronology=this.value; updateAiResultsLive();" placeholder="Tuangkan kronologi kasus selengkap mungkin di sini... Contoh: Pada tanggal 10 Agustus 2026, PT Nusantara Energi Mandiri Tbk dan PT Batu Bara Prima menandatangani perjanjian pasokan senilai Rp 18.500.000.000, namun hingga jatuh tempo tidak dipenuhi..." class="w-full p-3 border border-slate-300 rounded-xl focus:outline-none focus:ring-2 focus:ring-navy-600">${esc(lcCaseState.chronology)}</textarea>
        </div>

        <!-- HASIL PENCARIAN AI OTOMATIS (KLIK KE SUMBER ASLI) -->
        <div id="lcAiInsightsBox" class="grid grid-cols-1 lg:grid-cols-3 gap-3 pt-1">
          ${renderAiInsightsColumns(ai)}
        </div>
      </div>

      <!-- PANEL GENERATOR SURAT PROFESIONAL -->
      <div class="grid grid-cols-1 lg:grid-cols-12 gap-5">
        <!-- Kiri: Kategori Praktik & Jenis Dokumen (Tanpa Angka) -->
        <div class="lg:col-span-4 bg-white rounded-xl border border-slate-200 shadow-sm p-4 space-y-3">
          <h3 class="font-bold text-sm text-navy-900">Kategori Praktik & Jenis Dokumen</h3>
          <input type="text" value="${esc(lcGenSearch)}" id="lcGenSearchInput" oninput="lcGenSearch=this.value; updateLcGenListOnly();" placeholder="Cari jenis surat/dokumen..." class="w-full px-3 py-2 text-xs border border-slate-300 rounded-lg focus:outline-none focus:ring-2 focus:ring-navy-600" />
          <div class="flex flex-wrap gap-1.5 max-h-28 overflow-y-auto py-1">
            <button type="button" onclick="lcSelectedCat='all'; render();" class="px-2 py-1 rounded-md text-[11px] font-semibold border ${lcSelectedCat === 'all' ? 'bg-navy-800 text-white border-navy-800' : 'bg-slate-50 text-slate-600 border-slate-200'}">Semua</button>
            ${PRACTICE_CATEGORIES_137.map(c => `
              <button type="button" onclick="lcSelectedCat='${c.id}'; render();" class="px-2 py-1 rounded-md text-[11px] font-medium border ${lcSelectedCat === c.id ? 'bg-navy-800 text-white border-navy-800' : 'bg-white text-slate-700 border-slate-200 hover:border-navy-400'}">
                ${esc(c.name)}
              </button>
            `).join('')}
          </div>
          <div id="lcGenListContainer" class="divide-y divide-slate-100 max-h-[420px] overflow-y-auto pr-1">
            ${filteredCats.map(c => `
              <div class="py-2 space-y-1">
                <div class="text-[11px] font-bold uppercase tracking-wider text-navy-700">${esc(c.name)}</div>
                <div class="space-y-1">
                  ${c.matched.map(tpl => {
                    const active = lcSelectedTemplate.name === tpl && lcSelectedTemplate.cat === c.name;
                    return `
                      <button type="button" onclick="selectLcTemplate('${esc(c.name).replace(/'/g, "\'")}', '${esc(tpl).replace(/'/g, "\'")}')" class="w-full text-left px-2.5 py-1.5 rounded-lg text-xs transition flex items-center justify-between ${active ? 'bg-navy-700 text-white font-semibold' : 'hover:bg-slate-100 text-slate-700'}">
                        <span>${esc(tpl)}</span>
                        <i data-lucide="chevron-right" class="w-3.5 h-3.5 shrink-0 opacity-70"></i>
                      </button>
                    `;
                  }).join('')}
                </div>
              </div>
            `).join('')}
          </div>
        </div>

        <!-- Kanan: Editor Surat Profesional -->
        <div class="lg:col-span-8 bg-white rounded-xl border border-slate-200 shadow-sm p-5 space-y-4">
          <div class="flex flex-col sm:flex-row sm:items-center sm:justify-between gap-2 border-b border-slate-100 pb-3">
            <div>
              <span class="text-[11px] font-bold uppercase text-emerald-700">${esc(lcSelectedTemplate.cat)}</span>
              <h3 class="font-bold text-base text-navy-900">${esc(lcSelectedTemplate.name)}</h3>
            </div>
            <div class="flex flex-wrap gap-2">
              <button type="button" onclick="refreshAiCaseAndDocument()" class="px-3 py-1.5 rounded-lg bg-navy-700 hover:bg-navy-800 text-white text-xs font-semibold">Perbarui Draf</button>
              <button type="button" onclick="downloadTextAsWord('lcDocEditor', 'Surat_${esc(lcSelectedTemplate.name).replace(/[^a-zA-Z0-9]/g, '_')}')" class="px-3 py-1.5 rounded-lg bg-emerald-600 hover:bg-emerald-700 text-white text-xs font-semibold">Unduh Word (.doc)</button>
              <button type="button" onclick="printTextArea('lcDocEditor', '${esc(lcSelectedTemplate.name)}')" class="px-3 py-1.5 rounded-lg border border-slate-300 hover:bg-slate-50 text-xs font-medium text-slate-700">Cetak / PDF</button>
            </div>
          </div>

          <textarea id="lcDocEditor" rows="22" class="w-full p-4 text-xs font-mono leading-relaxed text-slate-800 bg-slate-50 border border-slate-300 rounded-xl focus:outline-none focus:ring-2 focus:ring-navy-600">${esc(buildProfessionalLegalDocument(lcSelectedTemplate.cat, lcSelectedTemplate.name, clientName, lcCaseState.opposingParty, lcCaseState.opposingAddress, lcCaseState.chronology, ai))}</textarea>
        </div>
      </div>
    </div>
  `;
}

function renderAiInsightsColumns(ai) {
  return `
    <!-- Sumber Hukum Terkait (Klik ke Sumber Asli) -->
    <div class="p-3.5 rounded-xl bg-slate-50 border border-slate-200 space-y-2 text-xs">
      <div class="font-bold text-navy-900 flex items-center justify-between">
        <span>Sumber Hukum Terkait (${esc(ai.primaryDomain)})</span>
      </div>
      <div class="space-y-2 max-h-56 overflow-y-auto pr-1">
        ${ai.relatedRules.map(r => `
          <div class="p-2.5 rounded-lg bg-white border border-slate-200 space-y-1">
            <div class="font-semibold text-navy-900">${esc(r.title)}</div>
            <div class="text-[11px] text-slate-600">${esc(r.summary)}</div>
            <a href="${esc(r.sourceUrl)}" target="_blank" rel="noopener noreferrer" class="inline-block text-[11px] font-semibold text-emerald-700 hover:underline">Baca Sumber Asli ↗</a>
          </div>
        `).join('')}
        ${ai.relatedStatutes.map(s => `
          <div class="p-2.5 rounded-lg bg-white border border-slate-200 space-y-1">
            <div class="font-semibold text-navy-900">${esc(s.code)} — ${esc(s.pasal)}</div>
            <div class="text-[11px] text-slate-600">${esc(s.title)}</div>
            <div class="flex gap-3">
              <a href="${esc(getStatuteSourceUrl(s))}" target="_blank" rel="noopener noreferrer" class="text-[11px] font-semibold text-emerald-700 hover:underline">Buka JDIH ↗</a>
              <button type="button" onclick="openReadStatuteModal('${esc(s.id)}')" class="text-[11px] font-semibold text-navy-700 hover:underline">Baca Bunyi Pasal</button>
            </div>
          </div>
        `).join('')}
      </div>
    </div>

    <!-- Yurisprudensi Terkait (Klik ke Direktori Putusan MA) -->
    <div class="p-3.5 rounded-xl bg-slate-50 border border-slate-200 space-y-2 text-xs">
      <div class="font-bold text-navy-900">Yurisprudensi Terkait</div>
      <div class="space-y-2 max-h-56 overflow-y-auto pr-1">
        ${ai.relatedJuris.map(j => {
          const jUrl = 'https://putusan3.mahkamahagung.go.id/search.html?q=' + encodeURIComponent(j.no);
          return `
            <div class="p-2.5 rounded-lg bg-white border border-slate-200 space-y-1">
              <div class="font-semibold text-navy-900">${esc(j.no)}</div>
              <div class="text-[11px] text-slate-700">${esc(j.rule)}</div>
              <a href="${esc(jUrl)}" target="_blank" rel="noopener noreferrer" class="inline-block text-[11px] font-semibold text-emerald-700 hover:underline">Buka Putusan MA ↗</a>
            </div>`;
        }).join('')}
      </div>
    </div>

    <!-- Istilah & Adegium Hukum Terkait -->
    <div class="p-3.5 rounded-xl bg-slate-50 border border-slate-200 space-y-2 text-xs">
      <div class="font-bold text-navy-900">Istilah & Adegium Hukum Terkait</div>
      <div class="space-y-2 max-h-56 overflow-y-auto pr-1">
        ${ai.relatedMaxims.map(m => `
          <div class="p-2.5 rounded-lg bg-white border border-slate-200 space-y-0.5">
            <div class="font-semibold italic text-navy-900">${esc(m.maxim)}</div>
            <div class="text-[11px] text-slate-600">${esc(m.meaning)}</div>
          </div>
        `).join('')}
        ${ai.relatedTerms.map(t => `
          <div class="p-2.5 rounded-lg bg-white border border-slate-200 space-y-0.5">
            <div class="font-semibold text-sky-900">${esc(t.term)}</div>
            <div class="text-[11px] text-slate-600">${esc(t.meaning)}</div>
          </div>
        `).join('')}
      </div>
    </div>
  `;
}

function updateAiResultsLive() {
  const ai = analyzeCaseWithAI(lcCaseState.chronology, lcSelectedTemplate.cat + ' ' + lcSelectedTemplate.name);
  const box = document.getElementById('lcAiInsightsBox');
  if (box) box.innerHTML = renderAiInsightsColumns(ai);
  const clientObj = db.clients.find(c => String(c.id) === String(lcCaseState.clientId)) || { name: '[Nama Klien]', city: 'Jakarta' };
  const clientName = lcCaseState.clientId === 'custom' ? (lcCaseState.clientCustom.trim() || '[Nama Klien]') : clientObj.name;
  const ed = document.getElementById('lcDocEditor');
  if (ed) ed.value = buildProfessionalLegalDocument(lcSelectedTemplate.cat, lcSelectedTemplate.name, clientName, lcCaseState.opposingParty, lcCaseState.opposingAddress, lcCaseState.chronology, ai);
}

function refreshAiCaseAndDocument() {
  const customInp = document.getElementById('lcGenClientCustom');
  if (customInp) customInp.classList.toggle('hidden', lcCaseState.clientId !== 'custom');
  updateAiResultsLive();
  showToast('Riset AI & draf surat profesional berhasil diperbarui');
}

function selectLcTemplate(cat, name) {
  lcSelectedTemplate = { cat, name };
  render();
}

function buildProfessionalLegalDocument(cat, title, client, opp, oppAddr, chronology, ai) {
  const user = (typeof getAuthUser === 'function' && getAuthUser()) || { name: 'Ahmad Cecep Komarudin, S.H., M.H.', title: 'Managing Partner' };
  const tgl = new Date().toLocaleDateString('id-ID', { day: 'numeric', month: 'long', year: 'numeric' });
  const chron = (chronology || '').trim() || `[Uraikan kronologi lengkap peristiwa hukum antara ${client} dan ${opp}, termasuk tanggal kejadian, nilai transaksi/kerugian, serta bukti pendukung]`;
  const oppCity = (oppAddr || '').trim() || 'Jakarta';

  const dasarHukum = [
    ...ai.relatedRules.map(r => `- ${r.title}: ${r.summary}`),
    ...ai.relatedStatutes.map(s => `- ${s.code} ${s.pasal} (${s.title}): ${s.text}`)
  ].join('\n') || '- Ketentuan peraturan perundang-undangan yang berlaku di Republik Indonesia.';

  const yurisprudensiList = ai.relatedJuris.map(j => `- ${j.no}: ${j.rule}`).join('\n') || '- Yurisprudensi Mahkamah Agung RI yang relevan.';
  const adegiumList = ai.relatedMaxims.map(m => `- ${m.maxim} (${m.meaning})`).join('\n');
  const nilaiTerdeteksi = ai.amounts.length > 0 ? ai.amounts.join(', ') : '[Sesuai Perincian Kerugian / Nilai Kontrak]';

  const lowTitle = title.toLowerCase();

  // 1. GUGATAN / PERMOHONAN PENGADILAN
  if (lowTitle.includes('gugatan') || lowTitle.includes('permohonan')) {
    const forum = lowTitle.includes('phi') ? 'Pengadilan Hubungan Industrial pada Pengadilan Negeri'
      : (lowTitle.includes('cerai') || lowTitle.includes('waris') || lowTitle.includes('isbat') || lowTitle.includes('hadhanah')) ? 'Pengadilan Agama'
      : lowTitle.includes('ptun') || lowTitle.includes('ktun') ? 'Pengadilan Tata Usaha Negara'
      : (lowTitle.includes('pkpu') || lowTitle.includes('pailit')) ? 'Pengadilan Niaga pada Pengadilan Negeri'
      : 'Pengadilan Negeri';

    return `Jakarta, ${tgl}

Kepada Yth.
Ketua ${forum} ${oppCity}
Di Tempat

Perihal: ${title.toUpperCase()}

Dengan hormat,

Yang bertanda tangan di bawah ini:
${user.name}, Advokat dan Konsultan Hukum pada kantor hukum ACK LAW FIRM | ACK & PARTNERS, berkedudukan di Jakarta, berdasarkan Surat Kuasa Khusus tertanggal ${tgl}, bertindak untuk dan atas nama serta sah mewakili:

   NAMA / BADAN HUKUM : ${client}
   (Selanjutnya disebut sebagai "PENGGUGAT / PEMOHON")

Dengan ini mengajukan ${title} terhadap:

   NAMA / BADAN HUKUM : ${opp}
   ALAMAT / DOMISILI  : ${oppCity}
   (Selanjutnya disebut sebagai "TERGUGAT / TERMOHON")

I. POSITA (DUDUK PERKARA)
1. Bahwa Penggugat memiliki hubungan hukum yang sah dan kepentingan hukum langsung dalam perkara a quo sebagaimana diuraikan dalam fakta hukum berikut:
${chron}
2. Bahwa akibat perbuatan/kelalaian Tergugat tersebut di atas, Penggugat mengalami kerugian nyata sebesar ${nilaiTerdeteksi}.
3. Bahwa Penggugat telah menempuh upaya musyawarah serta peringatan secara patut, namun Tergugat tidak menunjukkan itikad baik penyelesaian.

II. DASAR HUKUM, YURISPRUDENSI & DOKTRIN
${dasarHukum}

Yurisprudensi Mahkamah Agung / Putusan MK yang mendukung dalil Penggugat:
${yurisprudensiList}

Asas & Adegium Hukum:
${adegiumList}

III. PETITUM
Berdasarkan seluruh uraian Posita dan Dasar Hukum tersebut di atas, Penggugat memohon kepada Majelis Hakim Yang Mulia agar berkenan menjatuhkan putusan sebagai berikut:

PRIMAIR:
1. Mengabulkan gugatan/permohonan Penggugat untuk seluruhnya;
2. Menyatakan Tergugat telah melakukan pelanggaran hukum / wanprestasi yang merugikan Penggugat;
3. Menghukum Tergugat untuk memenuhi kewajibannya dan/atau membayar ganti kerugian kepada Penggugat sebesar ${nilaiTerdeteksi};
4. Menghukum Tergugat untuk membayar seluruh biaya perkara yang timbul.

SUBSIDIAIR:
Apabila Majelis Hakim berpendapat lain, mohon putusan yang seadil-adilnya (Ex Aequo Et Bono).

Hormat kami,
Kuasa Hukum Penggugat/Pemohon,
ACK LAW FIRM | ACK & PARTNERS

( ${user.name} )`;
  }

  // 2. KONTRAK / PERJANJIAN
  if (cat.includes('Kontrak') || lowTitle.includes('perjanjian') || lowTitle.includes('mou') || lowTitle.includes('nda') || lowTitle.includes('pkwt') || lowTitle.includes('cspa')) {
    return `${title.toUpperCase()}
====================================================================

Pada hari ini, tanggal ${tgl}, bertempat di Jakarta, telah dibuat dan ditandatangani ${title} oleh dan antara:

1. ${client}, suatu badan hukum/subjek hukum yang berkedudukan sah, dalam hal ini diwakili secara sah oleh kuasanya/direksinya (selanjutnya disebut "PIHAK PERTAMA"); dan
2. ${opp}, berkedudukan di ${oppCity} (selanjutnya disebut "PIHAK KEDUA").

PIHAK PERTAMA dan PIHAK KEDUA secara bersama-sama disebut "PARA PIHAK".

MENERANGKAN TERLEBIH DAHULU (RECITALS):
Bahwa PARA PIHAK bermaksud mengikatkan diri dalam kerja sama/transaksi hukum dengan latar belakang dan objek sebagai berikut:
${chron}

Oleh karena itu, berdasarkan Pasal 1320 dan Pasal 1338 KUHPerdata (Asas Pacta Sunt Servanda), PARA PIHAK sepakat menyusun ketentuan sebagai berikut:

PASAL 1 — RUANG LINGKUP & OBJEK PERJANJIAN
PARA PIHAK sepakat melaksanakan hak dan kewajiban sesuai uraian objek perjanjian dengan nilai transaksi/komitmen sebesar ${nilaiTerdeteksi}.

PASAL 2 — HAK DAN KEWAJIBAN PARA PIHAK
1. PIHAK PERTAMA berkewajiban memenuhi prestasi sesuai jadwal dan standar yang disepakati serta berhak menerima pemenuhan prestasi dari PIHAK KEDUA.
2. PIHAK KEDUA berkewajiban melaksanakan prestasi secara tepat waktu dan penuh itikad baik (Bona Fides).

PASAL 3 — JANGKA WAKTU & PEMBAYARAN
Ketentuan jangka waktu pelaksanaan dan tata cara pembayaran berlaku efektif sejak tanggal penandatanganan Perjanjian ini.

PASAL 4 — WANPRESTASI & PENGAKHIRAN
Apabila salah satu pihak lalai memenuhi kewajibannya, pihak lainnya berhak memberikan teguran tertulis (Somasi) sesuai Pasal 1238 KUHPerdata sebelum menempuh upaya hukum.

PASAL 5 — HUKUM YANG BERLAKU & PENYELESAIAN SENGKETA
Perjanjian ini tunduk pada hukum Republik Indonesia. Segala perselisihan diselesaikan secara musyawarah untuk mufakat, dan apabila tidak tercapai, diselesaikan melalui Pengadilan Negeri / Arbitrase BANI yang berwenang.

Demikian Perjanjian ini dibuat dalam rangkap 2 (dua) bermeterai cukup dan memiliki kekuatan hukum yang sama.

PIHAK PERTAMA                              PIHAK KEDUA
${client}                                  ${opp}


( _______________________ )                ( _______________________ )`;
  }

  // 3. LEGAL OPINION / MEMO HUKUM
  if (lowTitle.includes('opinion') || lowTitle.includes('ldd') || lowTitle.includes('memo') || lowTitle.includes('summary')) {
    return `ACK LAW FIRM | ACK & PARTNERS
PENDAPAT HUKUM (LEGAL OPINION) — RAHASIA & KONFIDENSIAL
====================================================================
Kepada       : ${client}
Pihak Terkait: ${opp} (${oppCity})
Tanggal      : ${tgl}
Topik        : ${title} (${ai.primaryDomain})

I. RINGKASAN EKSEKUTIF (EXECUTIVE SUMMARY)
Pendapat hukum ini disusun untuk memberikan analisis yuridis objektif mengenai posisi hukum ${client} terkait permasalahan dengan ${opp}.

II. FAKTA HUKUM
${chron}
Nilai Eksposur / Objek Teridentifikasi: ${nilaiTerdeteksi}.

III. DASAR HUKUM & YURISPRUDENSI TERKINI
${dasarHukum}

Yurisprudensi Terkait:
${yurisprudensiList}

IV. ANALISIS HUKUM & ADEGIUM
${adegiumList}
Berdasarkan fakta hukum di atas, ${client} memiliki kedudukan hukum yang kuat untuk menuntut pemenuhan hak atau perlindungan hukum sesuai mekanisme ${ai.primaryDomain}.

V. REKOMENDASI LANGKAH HUKUM
1. Mengamankan seluruh bukti transaksi, korespondensi elektronik (UU ITE No. 1 Tahun 2024), dan dokumen perikatan asli.
2. Mengirimkan Somasi/Teguran Tertulis resmi kepada ${opp} sebelum menempuh jalur litigasi/arbitrase/pelaporan resmi.

Disusun oleh,
ACK LAW FIRM | ACK & PARTNERS
( ${user.name} )`;
  }

  // 4. SOMASI / SURAT RESMI / JAWABAN / REPLIK / DUPLIK / LAINNYA
  return `ACK LAW FIRM | ACK & PARTNERS
Advocates & Legal Consultants — Jakarta, Indonesia
====================================================================

Jakarta, ${tgl}

Perihal   : ${title.toUpperCase()}
Klien     : ${client}
Pihak Lawan: ${opp} (${oppCity})

Dengan hormat,

Yang bertanda tangan di bawah ini, ${user.name}, Advokat pada kantor hukum ACK Law Firm | ACK & Partners, bertindak untuk dan atas nama serta sah mewakili kepentingan hukum ${client}.

I. URAIAN FAKTA & KRONOLOGI
${chron}

II. LANDASAN HUKUM TERKINI & YURISPRUDENSI
${dasarHukum}

Yurisprudensi Mahkamah Agung / Putusan MK:
${yurisprudensiList}

Adegium & Asas Hukum:
${adegiumList}

III. PERNYATAAN SIKAP / TUNTUTAN HUKUM
Berdasarkan uraian fakta dan dasar hukum tersebut di atas, kami menegaskan posisi hukum ${client} agar ${opp} segera menindaklanjuti penyelesaian kewajiban hukumnya (termasuk objek/nilai ${nilaiTerdeteksi}) secara tertulis dan beritikad baik dalam tenggang waktu yang patut sesuai ketentuan peraturan perundang-undangan Republik Indonesia.

Demikian dokumen ${title} ini disampaikan untuk menjadi perhatian dan dipergunakan sebagaimana mestinya.

Hormat kami,
Kuasa Hukum ${client}
ACK LAW FIRM | ACK & PARTNERS


( ${user.name} )
${user.title || 'Advokat'}`;
}

function openReadStatuteModal(statuteId) {
  const s = STATUTE_LIBRARY_1174.find(x => x.id === statuteId);
  if (!s) return;
  openModal(`${s.code} — ${s.pasal}`, `
    <div class="space-y-3 text-xs">
      <div class="font-bold text-sm text-navy-900">${esc(s.title)}</div>
      <div class="p-3.5 rounded-xl bg-slate-50 border border-slate-200 leading-relaxed text-slate-700">${esc(s.text)}</div>
      <div class="flex items-center justify-between pt-1">
        <a href="${esc(getStatuteSourceUrl(s))}" target="_blank" rel="noopener noreferrer" class="px-3.5 py-2 rounded-lg bg-emerald-600 hover:bg-emerald-700 text-white font-semibold">Buka di JDIH Sumber Asli ↗</a>
        <button type="button" onclick="closeModal()" class="px-3.5 py-2 rounded-lg border border-slate-300 text-slate-700">Tutup</button>
      </div>
    </div>
  `);
}

// ============================================================================
// 2. PLEIDOI ADVANCED
// ============================================================================
function renderLcPleidoi() {
  return `
    <div class="bg-white rounded-xl border border-slate-200 shadow-sm p-5 space-y-5">
      <div class="flex flex-col sm:flex-row sm:items-center sm:justify-between gap-3 border-b border-slate-100 pb-3">
        <div>
          <h3 class="font-bold text-base text-navy-900 flex items-center gap-2">
            <i data-lucide="shield-alert" class="w-5 h-5 text-rose-700"></i> Pleidoi Advanced (Nota Pembelaan Pidana)
          </h3>
          <p class="text-xs text-slate-500">Analisis fakta persidangan, unsur pasal, sanggahan requisitoir JPU, doktrin/yurisprudensi, alasan penghapus/peringan pidana, dan petitum spesifik.</p>
        </div>
        <div class="flex flex-wrap gap-2">
          <button type="button" onclick="buildPleidoiDraft()" class="px-3.5 py-1.5 rounded-lg bg-navy-700 hover:bg-navy-800 text-white text-xs font-semibold">Susun Pleidoi Otomatis</button>
          <button type="button" onclick="downloadTextAsWord('plOutput', 'Nota_Pembelaan_Pleidoi')" class="px-3.5 py-1.5 rounded-lg bg-emerald-600 hover:bg-emerald-700 text-white text-xs font-semibold">Unduh Word (.doc)</button>
          <button type="button" onclick="printTextArea('plOutput', 'Nota Pembelaan (Pleidoi)')" class="px-3 py-1.5 rounded-lg border border-slate-300 hover:bg-slate-50 text-xs font-medium text-slate-700">Cetak / PDF</button>
        </div>
      </div>

      <div class="grid grid-cols-1 md:grid-cols-2 gap-4 text-xs">
        <div>
          <label class="block font-semibold text-slate-700 mb-1">Nama Terdakwa & Nomor Perkara</label>
          <input id="plDefendant" type="text" value="Sdr. Budi Santoso (Perkara No. 112/Pid.B/2026/PN Jkt.Sel)" class="w-full px-3 py-2 border border-slate-300 rounded-lg" />
        </div>
        <div>
          <label class="block font-semibold text-slate-700 mb-1">Pasal Dakwaan & Tuntutan JPU (Requisitoir)</label>
          <input id="plCharge" type="text" value="Pasal 492 KUHP Baru (UU 1/2023) — Dituntut 2 Tahun Penjara" class="w-full px-3 py-2 border border-slate-300 rounded-lg" />
        </div>
        <div>
          <label class="block font-semibold text-slate-700 mb-1">Analisis Fakta Persidangan (Saksi, Ahli, Surat)</label>
          <textarea id="plFacts" rows="3" class="w-full p-2.5 border border-slate-300 rounded-lg">Keterangan saksi-saksi di persidangan menunjukkan adanya perjanjian bisnis yang sah (hubungan keperdataan) dan tidak terdapat bukti tipu muslihat sejak awal perikatan.</textarea>
        </div>
        <div>
          <label class="block font-semibold text-slate-700 mb-1">Analisis Unsur Pasal (Yang Tidak Terbukti)</label>
          <textarea id="plElements" rows="3" class="w-full p-2.5 border border-slate-300 rounded-lg">Unsur "dengan maksud menguntungkan diri sendiri secara melawan hukum" serta unsur "tipu muslihat/rangkaian kebohongan" tidak terbukti secara sah dan meyakinkan (Pasal 183 KUHAP).</textarea>
        </div>
        <div>
          <label class="block font-semibold text-slate-700 mb-1">Sanggahan Requisitoir Penuntut Umum</label>
          <textarea id="plRebuttal" rows="3" class="w-full p-2.5 border border-slate-300 rounded-lg">Tuntutan JPU mengabaikan fakta bahwa sebagian prestasi telah dilaksanakan oleh Terdakwa dan sengketa murni merupakan wanprestasi perdata (Putusan MA No. 139 K/Pid/2011).</textarea>
        </div>
        <div>
          <label class="block font-semibold text-slate-700 mb-1">Alasan Penghapus / Peringan Pidana & Petitum</label>
          <div class="space-y-2">
            <input id="plMitigation" type="text" value="Terdakwa bersikap kooperatif, belum pernah dihukum, dan telah beritikad baik menyelesaikan kewajiban perdata." class="w-full px-2.5 py-1.5 border border-slate-300 rounded-lg" />
            <select id="plPetitumType" class="w-full px-2.5 py-1.5 border border-slate-300 rounded-lg bg-white font-semibold text-navy-900">
              <option value="vrijspraak">Petitum Primair: Putusan Bebas (Vrijspraak — Pasal 191 ayat (1) KUHAP)</option>
              <option value="ontslag">Petitum Primair: Lepas dari Segala Tuntutan Hukum (Ontslag — Pasal 191 ayat (2) KUHAP)</option>
              <option value="ringan">Petitum Subsidiair: Pidana Seringan-Ringannya / Percobaan (Ex Aequo Et Bono)</option>
            </select>
          </div>
        </div>
      </div>

      <textarea id="plOutput" rows="16" class="w-full p-4 text-xs font-mono leading-relaxed text-slate-800 bg-slate-50 border border-slate-300 rounded-xl"></textarea>
    </div>
  `;
}

function buildPleidoiDraft() {
  const def = document.getElementById('plDefendant')?.value || '[Nama Terdakwa]';
  const chg = document.getElementById('plCharge')?.value || '[Pasal Dakwaan & Tuntutan]';
  const facts = document.getElementById('plFacts')?.value || '';
  const els = document.getElementById('plElements')?.value || '';
  const reb = document.getElementById('plRebuttal')?.value || '';
  const mit = document.getElementById('plMitigation')?.value || '';
  const petType = document.getElementById('plPetitumType')?.value || 'vrijspraak';
  const user = (typeof getAuthUser === 'function' && getAuthUser()) || { name: 'Ahmad Cecep Komarudin, S.H., M.H.' };
  const tgl = new Date().toLocaleDateString('id-ID', { day: 'numeric', month: 'long', year: 'numeric' });

  const petitumText = petType === 'vrijspraak'
    ? '1. Menyatakan Terdakwa tidak terbukti secara sah dan meyakinkan bersalah melakukan tindak pidana sebagaimana didakwakan dalam Dakwaan Penuntut Umum;\n2. Membebaskan Terdakwa dari segala dakwaan (Vrijspraak) sesuai Pasal 191 ayat (1) KUHAP;\n3. Memulihkan hak-hak Terdakwa dalam kemampuan, kedudukan, harkat serta martabatnya.'
    : petType === 'ontslag'
    ? '1. Menyatakan perbuatan yang didakwakan kepada Terdakwa terbukti, namun perbuatan tersebut bukan merupakan tindak pidana (melainkan hubungan hukum keperdataan);\n2. Melepaskan Terdakwa dari segala tuntutan hukum (Ontslag van alle rechtsvervolging) sesuai Pasal 191 ayat (2) KUHAP;\n3. Memulihkan hak dan martabat Terdakwa.'
    : '1. Menjatuhkan putusan yang seringan-ringannya atau pidana pengawasan/bersyarat dengan mempertimbangkan alasan pemaaf/peringan pidana;\n2. Atau apabila Majelis Hakim berpendapat lain, mohon putusan yang seadil-adilnya (Ex Aequo Et Bono).';

  const txt = `NOTA PEMBELAAN (PLEIDOI)
TIM PENASIHAT HUKUM TERDAKWA
====================================================================
Tanggal         : ${tgl}
Terdakwa/Perkara: ${def}
Dakwaan/Tuntutan: ${chg}

Majelis Hakim Yang Mulia,
Saudara Jaksa Penuntut Umum yang kami hormati,

I. PENDAHULUAN
Dengan menjunjung tinggi asas praduga tak bersalah (presumption of innocence) serta asas in dubio pro reo (apabila terdapat keraguan, putusan harus menguntungkan Terdakwa), kami selaku Penasihat Hukum menyampaikan Nota Pembelaan atas Surat Tuntutan (Requisitoir) Penuntut Umum.

II. ANALISIS FAKTA PERSIDANGAN
${facts}

III. ANALISIS UNSUR PASAL & SANGGAHAN REQUISITOIR
${els}

Sanggahan terhadap Requisitoir Penuntut Umum:
${reb}

IV. YURISPRUDENSI & DOKTRIN HUKUM
- Pasal 183 KUHAP: Hakim tidak boleh menjatuhkan pidana kecuali dengan sekurang-kurangnya dua alat bukti yang sah dan keyakinan Hakim.
- Putusan MA No. 139 K/Pid/2011: Sengketa yang berakar dari hubungan keperdataan tidak dapat dipaksakan menjadi perkara pidana.
- Doktrin Mens Rea (Pasal 36 KUHP Baru UU 1/2023): Tidak ada pemidanaan tanpa kesalahan yang terbukti.

V. ALASAN PENGHAPUS / PERINGAN PIDANA
${mit}

VI. PETITUM
Berdasarkan seluruh uraian di atas, kami memohon kepada Majelis Hakim Yang Mulia agar berkenan memutuskan:
${petitumText}

Hormat kami,
Tim Penasihat Hukum Terdakwa
ACK LAW FIRM | ACK & PARTNERS
( ${user.name} )`;

  const out = document.getElementById('plOutput');
  if (out) out.value = txt;
}

// ============================================================================
// 3. KALKULATOR WARIS KHI
// ============================================================================
function renderLcWarisKhi() {
  return `
    <div class="bg-white rounded-xl border border-slate-200 shadow-sm p-5 space-y-5">
      <div class="flex flex-col sm:flex-row sm:items-center sm:justify-between gap-2 border-b border-slate-100 pb-3">
        <div>
          <h3 class="font-bold text-base text-navy-900 flex items-center gap-2">
            <i data-lucide="calculator" class="w-5 h-5 text-emerald-700"></i> Kalkulator Simulasi Waris KHI (Buku II Inpres No. 1 Tahun 1991)
          </h3>
          <p class="text-xs text-slate-500">Simulasi pembagian harta warisan sesuai Kompilasi Hukum Islam. Hasil tetap wajib diverifikasi oleh advokat/Pengadilan Agama.</p>
        </div>
        <button type="button" onclick="calculateWarisKhi()" class="px-4 py-2 rounded-lg bg-emerald-600 hover:bg-emerald-700 text-white text-xs font-bold shadow-sm">Hitung Pembagian Waris</button>
      </div>

      <div class="grid grid-cols-1 lg:grid-cols-12 gap-5">
        <div class="lg:col-span-5 space-y-3 bg-slate-50 p-4 rounded-xl border border-slate-200 text-xs">
          <div class="font-bold text-navy-900 uppercase tracking-wider">A. Harta & Kewajiban Pewaris</div>
          <div class="grid grid-cols-2 gap-2.5">
            <div class="col-span-2">
              <label class="block font-medium text-slate-600 mb-1">Total Harta Peninggalan / Tirkah (Rp)</label>
              <input id="whTotal" type="number" value="1200000000" oninput="calculateWarisKhi()" class="w-full px-3 py-1.5 border border-slate-300 rounded-lg bg-white font-semibold" />
            </div>
            <div>
              <label class="block font-medium text-slate-600 mb-1">Hutang & Tajhiz (Rp)</label>
              <input id="whDebt" type="number" value="50000000" oninput="calculateWarisKhi()" class="w-full px-3 py-1.5 border border-slate-300 rounded-lg bg-white" />
            </div>
            <div>
              <label class="block font-medium text-slate-600 mb-1">Wasiat (Maks 1/3) (Rp)</label>
              <input id="whWasiat" type="number" value="0" oninput="calculateWarisKhi()" class="w-full px-3 py-1.5 border border-slate-300 rounded-lg bg-white" />
            </div>
          </div>

          <div class="font-bold text-navy-900 uppercase tracking-wider pt-2">B. Komposisi Ahli Waris</div>
          <div class="grid grid-cols-2 gap-2.5">
            <div class="col-span-2">
              <label class="block font-medium text-slate-600 mb-1">Jenis Kelamin Pewaris</label>
              <select id="whGender" onchange="calculateWarisKhi()" class="w-full px-3 py-1.5 border border-slate-300 rounded-lg bg-white">
                <option value="male">Pewaris Laki-laki (meninggalkan Istri)</option>
                <option value="female">Pewaris Perempuan (meninggalkan Suami)</option>
              </select>
            </div>
            <div>
              <label class="block font-medium text-slate-600 mb-1">Pasangan (Suami/Istri)</label>
              <input id="whSpouse" type="number" min="0" max="4" value="1" oninput="calculateWarisKhi()" class="w-full px-3 py-1.5 border border-slate-300 rounded-lg bg-white" />
            </div>
            <div>
              <label class="block font-medium text-slate-600 mb-1">Orang Tua</label>
              <div class="flex gap-3 pt-1">
                <label class="flex items-center gap-1"><input id="whFather" type="checkbox" checked onchange="calculateWarisKhi()"> Ayah</label>
                <label class="flex items-center gap-1"><input id="whMother" type="checkbox" checked onchange="calculateWarisKhi()"> Ibu</label>
              </div>
            </div>
            <div>
              <label class="block font-medium text-slate-600 mb-1">Anak Laki-laki</label>
              <input id="whSons" type="number" min="0" value="1" oninput="calculateWarisKhi()" class="w-full px-3 py-1.5 border border-slate-300 rounded-lg bg-white" />
            </div>
            <div>
              <label class="block font-medium text-slate-600 mb-1">Anak Perempuan</label>
              <input id="whDaughters" type="number" min="0" value="2" oninput="calculateWarisKhi()" class="w-full px-3 py-1.5 border border-slate-300 rounded-lg bg-white" />
            </div>
            <div>
              <label class="block font-medium text-slate-600 mb-1">Saudara Lk (jika Kalalah)</label>
              <input id="whBrothers" type="number" min="0" value="0" oninput="calculateWarisKhi()" class="w-full px-3 py-1.5 border border-slate-300 rounded-lg bg-white" />
            </div>
            <div>
              <label class="block font-medium text-slate-600 mb-1">Saudara Pr (jika Kalalah)</label>
              <input id="whSisters" type="number" min="0" value="0" oninput="calculateWarisKhi()" class="w-full px-3 py-1.5 border border-slate-300 rounded-lg bg-white" />
            </div>
          </div>
        </div>

        <div class="lg:col-span-7 space-y-3">
          <div id="whResultBox" class="space-y-3"></div>
          <div class="p-3 rounded-lg bg-amber-50 border border-amber-200 text-xs text-amber-900">
            <b>Catatan Penting:</b> Simulasi ini mengikuti kaidah pokok KHI Pasal 176–182 & 195 (termasuk penyesuaian <i>Aul</i> apabila total fardh melebihi 1). Hasil tetap wajib diverifikasi oleh advokat/hakim Pengadilan Agama terhadap status harta bersama (gono-gini), ahli waris pengganti (Pasal 185 KHI), dan penghalang waris.
          </div>
        </div>
      </div>
    </div>
  `;
}

function calculateWarisKhi() {
  const box = document.getElementById('whResultBox');
  if (!box) return;
  const total = Math.max(0, Number(document.getElementById('whTotal')?.value || 0));
  const debt = Math.max(0, Number(document.getElementById('whDebt')?.value || 0));
  const afterDebt = Math.max(0, total - debt);
  const maxWasiat = afterDebt / 3;
  const rawWasiat = Math.max(0, Number(document.getElementById('whWasiat')?.value || 0));
  const wasiat = Math.min(rawWasiat, maxWasiat);
  const netEstate = Math.max(0, afterDebt - wasiat);

  const gender = document.getElementById('whGender')?.value || 'male';
  const spouseCount = Math.max(0, Number(document.getElementById('whSpouse')?.value || 0));
  const hasFather = !!document.getElementById('whFather')?.checked;
  const hasMother = !!document.getElementById('whMother')?.checked;
  const sons = Math.max(0, Number(document.getElementById('whSons')?.value || 0));
  const daughters = Math.max(0, Number(document.getElementById('whDaughters')?.value || 0));
  const brothers = Math.max(0, Number(document.getElementById('whBrothers')?.value || 0));
  const sisters = Math.max(0, Number(document.getElementById('whSisters')?.value || 0));

  const hasChild = (sons + daughters) > 0;
  const isKalalah = !hasChild && !hasFather;
  const shares = [];

  if (spouseCount > 0) {
    if (gender === 'male') {
      shares.push({ name: `Istri (${spouseCount} org)`, frac: hasChild ? 1 / 8 : 1 / 4, base: 'Pasal 180 KHI', count: spouseCount });
    } else {
      shares.push({ name: 'Suami', frac: hasChild ? 1 / 4 : 1 / 2, base: 'Pasal 179 KHI', count: 1 });
    }
  }
  if (hasMother) {
    const manySiblings = (brothers + sisters) >= 2;
    shares.push({ name: 'Ibu', frac: (hasChild || manySiblings) ? 1 / 6 : 1 / 3, base: 'Pasal 178 KHI', count: 1 });
  }
  if (hasFather) {
    shares.push({ name: 'Ayah', frac: hasChild ? 1 / 6 : 1 / 3, base: 'Pasal 177 KHI', count: 1 });
  }
  if (sons > 0) {
    shares.push({ name: `Anak Laki-laki (${sons}) & Perempuan (${daughters}) [Ashabah 2:1]`, frac: 0, base: 'Pasal 176 KHI', ashabahChild: true, sons, daughters, count: sons + daughters });
  } else if (daughters > 0) {
    shares.push({ name: `Anak Perempuan (${daughters} org)`, frac: daughters === 1 ? 1 / 2 : 2 / 3, base: 'Pasal 176 KHI', count: daughters });
  }
  if (isKalalah && (brothers + sisters) > 0) {
    if (brothers > 0) {
      shares.push({ name: `Saudara Lk (${brothers}) & Pr (${sisters}) [Ashabah 2:1]`, frac: 0, base: 'Pasal 181-182 KHI', ashabahSib: true, brothers, sisters, count: brothers + sisters });
    } else {
      shares.push({ name: `Saudara Perempuan (${sisters} org)`, frac: sisters === 1 ? 1 / 2 : 2 / 3, base: 'Pasal 182 KHI', count: sisters });
    }
  }

  let fixedSum = shares.reduce((s, x) => s + x.frac, 0);
  const ashabahEntry = shares.find(x => x.ashabahChild || x.ashabahSib || (!hasChild && hasFather && x.name === 'Ayah'));
  if (fixedSum > 1) {
    shares.forEach(x => { if (x.frac > 0) x.frac = x.frac / fixedSum; });
  } else if (fixedSum < 1) {
    const rem = 1 - fixedSum;
    if (ashabahEntry) {
      ashabahEntry.frac += rem;
    } else {
      const blood = shares.filter(x => !x.name.includes('Istri') && !x.name.includes('Suami'));
      const bloodSum = blood.reduce((s, x) => s + x.frac, 0);
      if (bloodSum > 0) blood.forEach(x => { x.frac += rem * (x.frac / bloodSum); });
    }
  }

  box.innerHTML = `
    <div class="grid grid-cols-3 gap-3 text-xs">
      <div class="p-3 rounded-xl bg-slate-50 border border-slate-200"><div class="text-slate-500">Harta Kotor</div><div class="font-bold text-navy-900 text-sm">${fmtIDR(total)}</div></div>
      <div class="p-3 rounded-xl bg-slate-50 border border-slate-200"><div class="text-slate-500">Potong Hutang & Wasiat</div><div class="font-bold text-rose-700 text-sm">${fmtIDR(debt + wasiat)}</div></div>
      <div class="p-3 rounded-xl bg-emerald-50 border border-emerald-200"><div class="text-emerald-700">Harta Waris Bersih</div><div class="font-bold text-emerald-900 text-sm">${fmtIDR(netEstate)}</div></div>
    </div>
    <div class="overflow-x-auto border border-slate-200 rounded-xl">
      <table class="w-full text-xs text-left">
        <thead class="bg-slate-50 text-slate-600 uppercase border-b border-slate-200">
          <tr><th class="px-3 py-2.5">Ahli Waris</th><th class="px-3 py-2.5">Dasar KHI</th><th class="px-3 py-2.5 text-right">Persentase</th><th class="px-3 py-2.5 text-right">Nominal Bagian</th></tr>
        </thead>
        <tbody class="divide-y divide-slate-100">
          ${shares.map(s => {
            const amt = netEstate * s.frac;
            let detail = '';
            if (s.ashabahChild && s.sons > 0) {
              const units = (s.sons * 2) + s.daughters;
              const perUnit = amt / units;
              detail = `<div class="text-[11px] text-slate-500 mt-0.5">Per Anak Lk: <b>${fmtIDR(perUnit * 2)}</b>${s.daughters > 0 ? ` • Per Anak Pr: <b>${fmtIDR(perUnit)}</b>` : ''}</div>`;
            } else if (s.count > 1) {
              detail = `<div class="text-[11px] text-slate-500 mt-0.5">Per Orang: <b>${fmtIDR(amt / s.count)}</b></div>`;
            }
            return `<tr>
              <td class="px-3 py-2.5 font-semibold text-navy-900">${esc(s.name)}${detail}</td>
              <td class="px-3 py-2.5 text-slate-600">${esc(s.base)}</td>
              <td class="px-3 py-2.5 text-right font-mono">${(s.frac * 100).toFixed(2)}%</td>
              <td class="px-3 py-2.5 text-right font-bold text-emerald-800">${fmtIDR(amt)}</td>
            </tr>`;
          }).join('')}
        </tbody>
      </table>
    </div>
  `;
}

// ============================================================================
// 4. PERPUSTAKAAN PASAL (TANPA ANGKA, TANPA TAMBAH MANUAL, BISA KLIK SUMBER ASLI)
// ============================================================================
function renderLcStatutes() {
  const all = STATUTE_LIBRARY_1174;
  const books = ['all', ...Array.from(new Set(all.map(s => s.code)))];
  const q = lcStatuteSearch.trim().toLowerCase();
  const filtered = all.filter(s => {
    const matchBook = lcStatuteBook === 'all' || s.code === lcStatuteBook;
    const matchQ = !q || s.pasal.toLowerCase().includes(q) || s.title.toLowerCase().includes(q) || s.text.toLowerCase().includes(q) || s.code.toLowerCase().includes(q);
    return matchBook && matchQ;
  });

  return `
    <div class="bg-white rounded-xl border border-slate-200 shadow-sm p-5 space-y-4">
      <div>
        <h3 class="font-bold text-base text-navy-900">Perpustakaan Pasal Hukum Indonesia</h3>
        <p class="text-xs text-slate-500">Pencarian cepat pasal KUHPerdata, KUHP Baru (UU 1/2023), KUHAP, KHI, UU PT & Cipta Kerja, UUPA, UU ITE, dan peraturan terkait — lengkap dengan tautan ke JDIH sumber aslinya.</p>
      </div>
      <div class="flex flex-col sm:flex-row gap-3">
        <div class="flex flex-1 gap-2">
          <input type="text" value="${esc(lcStatuteSearch)}" id="lcStatuteSearchInput" oninput="lcStatuteSearch=this.value;" onkeydown="if(event.key==='Enter'){event.preventDefault(); executeStatuteAiSearch();}" placeholder="Ketik kata kunci (mis. Pasal 1365, PHK, wanprestasi, penipuan)..." class="flex-1 px-3.5 py-2 text-xs border border-slate-300 rounded-lg" />
          <button type="button" id="lcStatuteSearchBtn" onclick="executeStatuteAiSearch()" class="shrink-0 px-4 py-2 rounded-lg bg-navy-700 hover:bg-navy-800 text-white text-xs font-semibold shadow-sm">Cari AI</button>
        </div>
        <select onchange="lcStatuteBook=this.value; render();" class="px-3 py-2 text-xs border border-slate-300 rounded-lg bg-white">
          ${books.map(b => `<option value="${esc(b)}" ${lcStatuteBook === b ? 'selected' : ''}>${b === 'all' ? 'Semua Kitab / Undang-Undang' : esc(b)}</option>`).join('')}
        </select>
      </div>
      <div id="lcStatuteAiBox">${renderAiCrossSourceResultsHtml(lcStatuteSearch)}</div>
      <div id="lcStatuteListContainer" class="grid grid-cols-1 md:grid-cols-2 gap-3 max-h-[520px] overflow-y-auto pr-1">
        ${filtered.slice(0, 40).map(s => `
          <div class="p-3.5 rounded-xl border border-slate-200 bg-slate-50/70 space-y-1.5">
            <div class="flex items-center justify-between gap-2">
              <span class="px-2 py-0.5 rounded bg-navy-800 text-white text-[10px] font-bold">${esc(s.code)} • ${esc(s.pasal)}</span>
              <span class="text-[10px] font-semibold px-2 py-0.5 rounded-full bg-emerald-50 text-emerald-700 border border-emerald-200">${esc(s.updated || 'Aktif')}</span>
            </div>
            <div class="font-bold text-xs text-navy-900">${esc(s.title)}</div>
            <p class="text-xs text-slate-600 leading-relaxed">${esc(s.text)}</p>
            <div class="flex items-center justify-end gap-3 pt-1">
              <a href="${esc(getStatuteSourceUrl(s))}" target="_blank" rel="noopener noreferrer" class="text-[11px] font-semibold text-emerald-700 hover:underline">Baca Sumber Asli (JDIH) ↗</a>
            </div>
          </div>
        `).join('')}
      </div>
    </div>
  `;
}

// ============================================================================
// 5. PERPUSTAKAAN YURISPRUDENSI (TANPA ANGKA, TANPA TAMBAH MANUAL, BISA KLIK SUMBER ASLI)
// ============================================================================
function renderLcJurisprudence() {
  const all = SEED_JURISPRUDENCE;
  const areas = ['all', ...Array.from(new Set(all.map(j => j.area)))];
  const q = lcJurSearch.trim().toLowerCase();
  const filtered = all.filter(j => {
    const matchArea = lcJurArea === 'all' || j.area === lcJurArea;
    const matchQ = !q || j.no.toLowerCase().includes(q) || j.rule.toLowerCase().includes(q) || j.summary.toLowerCase().includes(q) || j.area.toLowerCase().includes(q);
    return matchArea && matchQ;
  });

  return `
    <div class="bg-white rounded-xl border border-slate-200 shadow-sm p-5 space-y-4">
      <div>
        <h3 class="font-bold text-base text-navy-900">Perpustakaan Yurisprudensi Lintas Bidang</h3>
        <p class="text-xs text-slate-500">Referensi kaidah hukum Mahkamah Agung, SEMA, dan Putusan MK beserta tautan langsung ke Direktori Putusan resmi.</p>
      </div>
      <div class="flex flex-col sm:flex-row gap-3">
        <div class="flex flex-1 gap-2">
          <input type="text" value="${esc(lcJurSearch)}" id="lcJurSearchInput" oninput="lcJurSearch=this.value;" onkeydown="if(event.key==='Enter'){event.preventDefault(); executeJurAiSearch();}" placeholder="Ketik kata kunci (mis. gono-gini, wanprestasi, 168/PUU, PHK)..." class="flex-1 px-3.5 py-2 text-xs border border-slate-300 rounded-lg" />
          <button type="button" id="lcJurSearchBtn" onclick="executeJurAiSearch()" class="shrink-0 px-4 py-2 rounded-lg bg-navy-700 hover:bg-navy-800 text-white text-xs font-semibold shadow-sm">Cari AI</button>
        </div>
        <select onchange="lcJurArea=this.value; render();" class="px-3 py-2 text-xs border border-slate-300 rounded-lg bg-white">
          ${areas.map(a => `<option value="${esc(a)}" ${lcJurArea === a ? 'selected' : ''}>${a === 'all' ? 'Semua Bidang' : esc(a)}</option>`).join('')}
        </select>
      </div>
      <div id="lcJurAiBox">${renderAiCrossSourceResultsHtml(lcJurSearch)}</div>
      <div id="lcJurListContainer" class="grid grid-cols-1 md:grid-cols-2 gap-3">
        ${filtered.map(j => {
          const jUrl = j.no.includes('MK')
            ? 'https://www.mkri.id/index.php?page=web.Putusan&id=1&kat=1&cari=' + encodeURIComponent(j.no)
            : 'https://putusan3.mahkamahagung.go.id/search.html?q=' + encodeURIComponent(j.no);
          return `
            <div class="p-4 rounded-xl border border-slate-200 bg-slate-50/70 space-y-2">
              <div class="flex items-center justify-between gap-2">
                <span class="font-bold text-xs text-navy-900">${esc(j.no)}</span>
                <span class="px-2 py-0.5 rounded-full text-[10px] font-semibold bg-amber-50 text-amber-800 border border-amber-200">${esc(j.area)}</span>
              </div>
              <p class="text-xs font-medium text-slate-800 leading-relaxed">${esc(j.rule)}</p>
              <p class="text-[11px] text-slate-500">${esc(j.summary)}</p>
              <div class="text-right">
                <a href="${esc(jUrl)}" target="_blank" rel="noopener noreferrer" class="text-[11px] font-semibold text-emerald-700 hover:underline">Buka Putusan Asli ↗</a>
              </div>
            </div>`;
        }).join('')}
      </div>
    </div>
  `;
}

async function downloadTextAsWord(elId, filenameBase) {
  const el = document.getElementById(elId);
  const content = el ? el.value : '';
  if (!content.trim()) return showToast('Draf masih kosong', 'error');
  const cfg = typeof getMasterLetterheadConfig === 'function' ? getMasterLetterheadConfig() : {};
  const ok = await downloadTextAsRealDocx(filenameBase, content, { fontFamily: 'Times New Roman', fontSize: 24 });
  if (ok) {
    if (cfg.enabled && cfg.dataBase64) {
      showToast('Dokumen Word (.docx) berkop resmi & sesuai Standar Baku berhasil diunduh');
    } else {
      showToast('Dokumen Word (.docx) sesuai Standar Baku berhasil diunduh');
    }
  }
}

function printTextArea(elId, title) {
  const el = document.getElementById(elId);
  const content = el ? el.value : '';
  if (!content.trim()) return showToast('Draf masih kosong', 'error');
  const w = window.open('', '_blank');
  if (!w) return showToast('Pop-up diblokir browser', 'error');
  const html = typeof buildStandardPrintHtml === 'function'
    ? buildStandardPrintHtml(title, content)
    : `<!DOCTYPE html><html lang="id"><head><meta charset="utf-8"><title>${esc(title)}</title><style>@page{size:A4 portrait;margin:3cm 3cm 3cm 4cm;}body{font-family:"Times New Roman",Times,serif;font-size:12pt;line-height:1.5;text-align:justify;white-space:pre-wrap;}</style></head><body>${esc(content)}</body></html>`;
  w.document.write(html);
  w.document.close(); w.focus();
  setTimeout(() => w.print(), 250);
}


function updateLcGenListOnly() {
  const box = document.getElementById('lcGenListContainer');
  if (!box) return;
  const q = lcGenSearch.trim().toLowerCase();
  const filteredCats = PRACTICE_CATEGORIES_137
    .filter(c => lcSelectedCat === 'all' || c.id === lcSelectedCat)
    .map(c => ({
      ...c,
      matched: c.templates.filter(t => !q || t.toLowerCase().includes(q) || c.name.toLowerCase().includes(q))
    }))
    .filter(c => c.matched.length > 0);
  box.innerHTML = filteredCats.map(c => `
    <div class="py-2 space-y-1">
      <div class="text-[11px] font-bold uppercase tracking-wider text-navy-700">${esc(c.name)}</div>
      <div class="space-y-1">
        ${c.matched.map(tpl => {
          const active = lcSelectedTemplate.name === tpl && lcSelectedTemplate.cat === c.name;
          return `
            <button type="button" onclick="selectLcTemplate('${esc(c.name).replace(/'/g, "\\'")}', '${esc(tpl).replace(/'/g, "\\'")}')" class="w-full text-left px-2.5 py-1.5 rounded-lg text-xs transition flex items-center justify-between ${active ? 'bg-navy-700 text-white font-semibold' : 'hover:bg-slate-100 text-slate-700'}">
              <span>${esc(tpl)}</span>
              <i data-lucide="chevron-right" class="w-3.5 h-3.5 shrink-0 opacity-70"></i>
            </button>
          `;
        }).join('')}
      </div>
    </div>
  `).join('');
  if (typeof lucide !== 'undefined') lucide.createIcons();
}

function updateLcStatuteListOnly() {
  const box = document.getElementById('lcStatuteListContainer');
  if (!box) return;
  const all = STATUTE_LIBRARY_1174;
  const q = lcStatuteSearch.trim().toLowerCase();
  const filtered = all.filter(s => {
    const matchBook = lcStatuteBook === 'all' || s.code === lcStatuteBook;
    const matchQ = !q || s.pasal.toLowerCase().includes(q) || s.title.toLowerCase().includes(q) || s.text.toLowerCase().includes(q) || s.code.toLowerCase().includes(q);
    return matchBook && matchQ;
  });
  box.innerHTML = filtered.slice(0, 40).map(s => `
    <div class="p-3.5 rounded-xl border border-slate-200 bg-slate-50/70 space-y-1.5">
      <div class="flex items-center justify-between gap-2">
        <span class="px-2 py-0.5 rounded bg-navy-800 text-white text-[10px] font-bold">${esc(s.code)} • ${esc(s.pasal)}</span>
        <span class="text-[10px] font-semibold px-2 py-0.5 rounded-full bg-emerald-50 text-emerald-700 border border-emerald-200">${esc(s.updated || 'Aktif')}</span>
      </div>
      <div class="font-bold text-xs text-navy-900">${esc(s.title)}</div>
      <p class="text-xs text-slate-600 leading-relaxed">${esc(s.text)}</p>
      <div class="flex items-center justify-end gap-3 pt-1">
        <a href="${esc(getStatuteSourceUrl(s))}" target="_blank" rel="noopener noreferrer" class="text-[11px] font-semibold text-emerald-700 hover:underline">Baca Sumber Asli (JDIH) ↗</a>
      </div>
    </div>
  `).join('');
}

function updateLcJurListOnly() {
  const box = document.getElementById('lcJurListContainer');
  if (!box) return;
  const all = SEED_JURISPRUDENCE;
  const q = lcJurSearch.trim().toLowerCase();
  const filtered = all.filter(j => {
    const matchArea = lcJurArea === 'all' || j.area === lcJurArea;
    const matchQ = !q || j.no.toLowerCase().includes(q) || j.rule.toLowerCase().includes(q) || j.summary.toLowerCase().includes(q) || j.area.toLowerCase().includes(q);
    return matchArea && matchQ;
  });
  box.innerHTML = filtered.map(j => {
    const jUrl = j.no.includes('MK')
      ? 'https://www.mkri.id/index.php?page=web.Putusan&id=1&kat=1&cari=' + encodeURIComponent(j.no)
      : 'https://putusan3.mahkamahagung.go.id/search.html?q=' + encodeURIComponent(j.no);
    return `
      <div class="p-4 rounded-xl border border-slate-200 bg-slate-50/70 space-y-2">
        <div class="flex items-center justify-between gap-2">
          <span class="font-bold text-xs text-navy-900">${esc(j.no)}</span>
          <span class="px-2 py-0.5 rounded-full text-[10px] font-semibold bg-amber-50 text-amber-800 border border-amber-200">${esc(j.area)}</span>
        </div>
        <p class="text-xs font-medium text-slate-800 leading-relaxed">${esc(j.rule)}</p>
        <p class="text-[11px] text-slate-500">${esc(j.summary)}</p>
        <div class="text-right">
          <a href="${esc(jUrl)}" target="_blank" rel="noopener noreferrer" class="text-[11px] font-semibold text-emerald-700 hover:underline">Buka Putusan Asli ↗</a>
        </div>
      </div>`;
  }).join('');
}

function executeStatuteAiSearch() {
  const inp = document.getElementById('lcStatuteSearchInput');
  if (inp) lcStatuteSearch = inp.value;
  const aiBox = document.getElementById('lcStatuteAiBox');
  if (aiBox && typeof renderAiCrossSourceResultsHtml === 'function') {
    aiBox.innerHTML = renderAiCrossSourceResultsHtml(lcStatuteSearch);
  }
  updateLcStatuteListOnly();
  showToast('Hasil pencarian AI dari berbagai sumber hukum ditampilkan');
}

function executeJurAiSearch() {
  const inp = document.getElementById('lcJurSearchInput');
  if (inp) lcJurSearch = inp.value;
  const aiBox = document.getElementById('lcJurAiBox');
  if (aiBox && typeof renderAiCrossSourceResultsHtml === 'function') {
    aiBox.innerHTML = renderAiCrossSourceResultsHtml(lcJurSearch);
  }
  updateLcJurListOnly();
  showToast('Hasil pencarian AI dari berbagai sumber hukum ditampilkan');
}
