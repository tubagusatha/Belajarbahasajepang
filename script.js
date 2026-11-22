// DATABASE LENGKAP 400 SOAL DENGAN 6 KATEGORI
const questionBank = {
    hiragana_basic: [
        { q: "あ", correct: "A", wrong: "I" }, { q: "い", correct: "I", wrong: "U" },
        { q: "う", correct: "U", wrong: "E" }, { q: "え", correct: "E", wrong: "O" },
        { q: "お", correct: "O", wrong: "A" }, { q: "か", correct: "Ka", wrong: "Ki" },
        { q: "き", correct: "Ki", wrong: "Ku" }, { q: "く", correct: "Ku", wrong: "Ke" },
        { q: "け", correct: "Ke", wrong: "Ko" }, { q: "こ", correct: "Ko", wrong: "Sa" },
        { q: "さ", correct: "Sa", wrong: "Shi" }, { q: "し", correct: "Shi", wrong: "Su" },
        { q: "す", correct: "Su", wrong: "Se" }, { q: "せ", correct: "Se", wrong: "So" },
        { q: "そ", correct: "So", wrong: "Ta" }, { q: "た", correct: "Ta", wrong: "Chi" },
        { q: "ち", correct: "Chi", wrong: "Tsu" }, { q: "つ", correct: "Tsu", wrong: "Te" },
        { q: "て", correct: "Te", wrong: "To" }, { q: "と", correct: "To", wrong: "Na" },
        { q: "な", correct: "Na", wrong: "Ni" }, { q: "に", correct: "Ni", wrong: "Nu" },
        { q: "ぬ", correct: "Nu", wrong: "Ne" }, { q: "ね", correct: "Ne", wrong: "No" },
        { q: "の", correct: "No", wrong: "Ha" }, { q: "は", correct: "Ha", wrong: "Hi" },
        { q: "ひ", correct: "Hi", wrong: "Fu" }, { q: "ふ", correct: "Fu", wrong: "He" },
        { q: "へ", correct: "He", wrong: "Ho" }, { q: "ほ", correct: "Ho", wrong: "Ma" },
        { q: "ま", correct: "Ma", wrong: "Mi" }, { q: "み", correct: "Mi", wrong: "Mu" },
        { q: "む", correct: "Mu", wrong: "Me" }, { q: "め", correct: "Me", wrong: "Mo" },
        { q: "も", correct: "Mo", wrong: "Ya" }, { q: "や", correct: "Ya", wrong: "Yu" },
        { q: "ゆ", correct: "Yu", wrong: "Yo" }, { q: "よ", correct: "Yo", wrong: "Ra" },
        { q: "ら", correct: "Ra", wrong: "Ri" }, { q: "り", correct: "Ri", wrong: "Ru" },
        { q: "る", correct: "Ru", wrong: "Re" }, { q: "れ", correct: "Re", wrong: "Ro" },
        { q: "ろ", correct: "Ro", wrong: "Wa" }, { q: "わ", correct: "Wa", wrong: "Wo" },
        { q: "を", correct: "Wo", wrong: "N" }, { q: "ん", correct: "N", wrong: "Wa" }
    ],
    hiragana_adv: [
        { q: "が", correct: "Ga", wrong: "Gi" }, { q: "ぎ", correct: "Gi", wrong: "Gu" },
        { q: "ぐ", correct: "Gu", wrong: "Ge" }, { q: "げ", correct: "Ge", wrong: "Go" },
        { q: "ご", correct: "Go", wrong: "Za" }, { q: "ざ", correct: "Za", wrong: "Ji" },
        { q: "じ", correct: "Ji", wrong: "Zu" }, { q: "ず", correct: "Zu", wrong: "Ze" },
        { q: "ぜ", correct: "Ze", wrong: "Zo" }, { q: "ぞ", correct: "Zo", wrong: "Da" },
        { q: "だ", correct: "Da", wrong: "Ji" }, { q: "ぢ", correct: "Ji", wrong: "Zu" },
        { q: "づ", correct: "Zu", wrong: "De" }, { q: "で", correct: "De", wrong: "Do" },
        { q: "ど", correct: "Do", wrong: "Ba" }, { q: "ば", correct: "Ba", wrong: "Bi" },
        { q: "び", correct: "Bi", wrong: "Bu" }, { q: "ぶ", correct: "Bu", wrong: "Be" },
        { q: "べ", correct: "Be", wrong: "Bo" }, { q: "ぼ", correct: "Bo", wrong: "Pa" },
        { q: "ぱ", correct: "Pa", wrong: "Pi" }, { q: "ぴ", correct: "Pi", wrong: "Pu" },
        { q: "ぷ", correct: "Pu", wrong: "Pe" }, { q: "ぺ", correct: "Pe", wrong: "Po" },
        { q: "ぽ", correct: "Po", wrong: "Kya" }, { q: "きゃ", correct: "Kya", wrong: "Kyu" },
        { q: "きゅ", correct: "Kyu", wrong: "Kyo" }, { q: "きょ", correct: "Kyo", wrong: "Sha" },
        { q: "しゃ", correct: "Sha", wrong: "Shu" }, { q: "しゅ", correct: "Shu", wrong: "Sho" },
        { q: "しょ", correct: "Sho", wrong: "Cha" }, { q: "ちゃ", correct: "Cha", wrong: "Chu" },
        { q: "ちゅ", correct: "Chu", wrong: "Cho" }, { q: "ちょ", correct: "Cho", wrong: "Nya" },
        { q: "にゃ", correct: "Nya", wrong: "Nyu" }, { q: "にゅ", correct: "Nyu", wrong: "Nyo" },
        { q: "にょ", correct: "Nyo", wrong: "Hya" }, { q: "ひゃ", correct: "Hya", wrong: "Hyu" },
        { q: "ひゅ", correct: "Hyu", wrong: "Hyo" }, { q: "ひょ", correct: "Hyo", wrong: "Mya" },
        { q: "みゃ", correct: "Mya", wrong: "Myu" }, { q: "みゅ", correct: "Myu", wrong: "Myo" },
        { q: "みょ", correct: "Myo", wrong: "Rya" }, { q: "りゃ", correct: "Rya", wrong: "Ryu" },
        { q: "りゅ", correct: "Ryu", wrong: "Ryo" }, { q: "りょ", correct: "Ryo", wrong: "Gya" },
        { q: "ぎゃ", correct: "Gya", wrong: "Gyu" }, { q: "ぎゅ", correct: "Gyu", wrong: "Gyo" },
        { q: "ぎょ", correct: "Gyo", wrong: "Ja" }, { q: "じゃ", correct: "Ja", wrong: "Ju" },
        { q: "じゅ", correct: "Ju", wrong: "Jo" }, { q: "じょ", correct: "Jo", wrong: "Bya" },
        { q: "びゃ", correct: "Bya", wrong: "Byu" }, { q: "びゅ", correct: "Byu", wrong: "Byo" },
        { q: "ぴゃ", correct: "Pya", wrong: "Pyu" }, { q: "ぴゅ", correct: "Pyu", wrong: "Pyo" },
        { q: "ぴょ", correct: "Pyo", wrong: "Pya" }
    ],
    katakana_basic: [
        { q: "ア", correct: "A", wrong: "O" }, { q: "イ", correct: "I", wrong: "E" },
        { q: "ウ", correct: "U", wrong: "A" }, { q: "エ", correct: "E", wrong: "I" },
        { q: "オ", correct: "O", wrong: "U" }, { q: "カ", correct: "Ka", wrong: "Ke" },
        { q: "キ", correct: "Ki", wrong: "Ko" }, { q: "ク", correct: "Ku", wrong: "Ka" },
        { q: "ケ", correct: "Ke", wrong: "Ki" }, { q: "コ", correct: "Ko", wrong: "Ku" },
        { q: "サ", correct: "Sa", wrong: "Su" }, { q: "シ", correct: "Shi", wrong: "So" },
        { q: "ス", correct: "Su", wrong: "Se" }, { q: "セ", correct: "Se", wrong: "Sa" },
        { q: "ソ", correct: "So", wrong: "Shi" }, { q: "タ", correct: "Ta", wrong: "Te" },
        { q: "チ", correct: "Chi", wrong: "To" }, { q: "ツ", correct: "Tsu", wrong: "Ta" },
        { q: "テ", correct: "Te", wrong: "Tu" }, { q: "ト", correct: "To", wrong: "Ti" },
        { q: "ナ", correct: "Na", wrong: "Ni" }, { q: "ニ", correct: "Ni", wrong: "Nu" },
        { q: "ヌ", correct: "Nu", wrong: "Ne" }, { q: "ネ", correct: "Ne", wrong: "No" },
        { q: "ノ", correct: "No", wrong: "Ha" }, { q: "ハ", correct: "Ha", wrong: "Hi" },
        { q: "ヒ", correct: "Hi", wrong: "Fu" }, { q: "フ", correct: "Fu", wrong: "He" },
        { q: "ヘ", correct: "He", wrong: "Ho" }, { q: "ホ", correct: "Ho", wrong: "Ma" },
        { q: "マ", correct: "Ma", wrong: "Mi" }, { q: "ミ", correct: "Mi", wrong: "Mu" },
        { q: "ム", correct: "Mu", wrong: "Me" }, { q: "メ", correct: "Me", wrong: "Mo" },
        { q: "モ", correct: "Mo", wrong: "Ya" }, { q: "ヤ", correct: "Ya", wrong: "Yu" },
        { q: "ユ", correct: "Yu", wrong: "Yo" }, { q: "ヨ", correct: "Yo", wrong: "Ra" },
        { q: "ラ", correct: "Ra", wrong: "Ri" }, { q: "リ", correct: "Ri", wrong: "Ru" },
        { q: "ル", correct: "Ru", wrong: "Re" }, { q: "レ", correct: "Re", wrong: "Ro" },
        { q: "ロ", correct: "Ro", wrong: "Wa" }, { q: "ワ", correct: "Wa", wrong: "Wo" },
        { q: "ヲ", correct: "Wo", wrong: "N" }, { q: "ン", correct: "N", wrong: "Wa" }
    ],
    katakana_adv: [
        { q: "ガ", correct: "Ga", wrong: "Gi" }, { q: "ギ", correct: "Gi", wrong: "Gu" },
        { q: "グ", correct: "Gu", wrong: "Ge" }, { q: "ゲ", correct: "Ge", wrong: "Go" },
        { q: "ゴ", correct: "Go", wrong: "Za" }, { q: "ザ", correct: "Za", wrong: "Ji" },
        { q: "ジ", correct: "Ji", wrong: "Zu" }, { q: "ズ", correct: "Zu", wrong: "Ze" },
        { q: "ゼ", correct: "Ze", wrong: "Zo" }, { q: "ゾ", correct: "Zo", wrong: "Da" },
        { q: "ダ", correct: "Da", wrong: "Ji" }, { q: "ヂ", correct: "Ji", wrong: "Zu" },
        { q: "ヅ", correct: "Zu", wrong: "De" }, { q: "デ", correct: "De", wrong: "Do" },
        { q: "ド", correct: "Do", wrong: "Ba" }, { q: "バ", correct: "Ba", wrong: "Bi" },
        { q: "ビ", correct: "Bi", wrong: "Bu" }, { q: "ブ", correct: "Bu", wrong: "Be" },
        { q: "ベ", correct: "Be", wrong: "Bo" }, { q: "ボ", correct: "Bo", wrong: "Pa" },
        { q: "パ", correct: "Pa", wrong: "Pi" }, { q: "ピ", correct: "Pi", wrong: "Pu" },
        { q: "プ", correct: "Pu", wrong: "Pe" }, { q: "ペ", correct: "Pe", wrong: "Po" },
        { q: "ポ", correct: "Po", wrong: "Kya" }, { q: "キャ", correct: "Kya", wrong: "Kyu" },
        { q: "キュ", correct: "Kyu", wrong: "Kyo" }, { q: "キョ", correct: "Kyo", wrong: "Sha" },
        { q: "シャ", correct: "Sha", wrong: "Shu" }, { q: "シュ", correct: "Shu", wrong: "Sho" },
        { q: "ショ", correct: "Sho", wrong: "Cha" }, { q: "チャ", correct: "Cha", wrong: "Chu" },
        { q: "チュ", correct: "Chu", wrong: "Cho" }, { q: "チョ", correct: "Cho", wrong: "Nya" },
        { q: "ニャ", correct: "Nya", wrong: "Nyu" }, { q: "ニュ", correct: "Nyu", wrong: "Nyo" },
        { q: "ニョ", correct: "Nyo", wrong: "Hya" }, { q: "ヒャ", correct: "Hya", wrong: "Hyu" },
        { q: "ヒュ", correct: "Hyu", wrong: "Hyo" }, { q: "ヒョ", correct: "Hyo", wrong: "Mya" },
        { q: "ミャ", correct: "Mya", wrong: "Myu" }, { q: "ミュ", correct: "Myu", wrong: "Myo" },
        { q: "ミョ", correct: "Myo", wrong: "Rya" }, { q: "リャ", correct: "Rya", wrong: "Ryu" },
        { q: "リュ", correct: "Ryu", wrong: "Ryo" }, { q: "リョ", correct: "Ryo", wrong: "Gya" },
        { q: "ギャ", correct: "Gya", wrong: "Gyu" }, { q: "ギュ", correct: "Gyu", wrong: "Gyo" },
        { q: "ギョ", correct: "Gyo", wrong: "Ja" }, { q: "ジャ", correct: "Ja", wrong: "Ju" },
        { q: "ジュ", correct: "Ju", wrong: "Jo" }, { q: "ジョ", correct: "Jo", wrong: "Bya" },
        { q: "ビャ", correct: "Bya", wrong: "Byu" }, { q: "ビュ", correct: "Byu", wrong: "Byo" },
        { q: "ピャ", correct: "Pya", wrong: "Pyu" }, { q: "ピュ", correct: "Pyu", wrong: "Pyo" },
        { q: "ピョ", correct: "Pyo", wrong: "Pya" }
    ],
    hiragana_sent: [
        { q: "おはよう", correct: "Selamat Pagi", wrong: "Selamat Malam" },
        { q: "ありがとう", correct: "Terima Kasih", wrong: "Sama-sama" },
        { q: "さようなら", correct: "Selamat Tinggal", wrong: "Halo" },
        { q: "こんにちは", correct: "Selamat Siang", wrong: "Selamat Tidur" },
        { q: "おやすみ", correct: "Selamat Tidur", wrong: "Selamat Datang" },
        { q: "はじめまして", correct: "Salam Kenal", wrong: "Maaf" },
        { q: "すみません", correct: "Permisi / Maaf", wrong: "Silakan" },
        { q: "ごめんなさい", correct: "Mohon Maaf", wrong: "Terima Kasih" },
        { q: "いただきます", correct: "Selamat Makan", wrong: "Sampai Jumpa" },
        { q: "ただいま", correct: "Saya Pulang", wrong: "Hati-hati" },
        { q: "おかえり", correct: "Selamat Datang Kembali", wrong: "Pergi Dulu" },
        { q: "いってらっしゃい", correct: "Hati-hati di Jalan", wrong: "Saya Kembali" },
        { q: "おめでとう", correct: "Selamat!", wrong: "Semoga Sukses" },
        { q: "がんばって", correct: "Semangat", wrong: "Menyerah" },
        { q: "ようこそ", correct: "Selamat Datang", wrong: "Sampai Nanti" },
        { q: "ひさしぶり", correct: "Lama Tidak Berjumpa", wrong: "Baru Saja" },
        { q: "もしもし", correct: "Halo (Ditelepon)", wrong: "Tunggu Sebentar" },
        { q: "どうぞ", correct: "Silakan", wrong: "Terima Kasih" },
        { q: "よろしく", correct: "Mohon Bantuan", wrong: "Sama-sama" },
        { q: "だいがく", correct: "Universitas", wrong: "Sekolah Dasar" },
        { q: "しゅくだい", correct: "Tugas / PR", wrong: "Ujian" },
        { q: "せんせい", correct: "Guru / Dosen", wrong: "Murid" },
        { q: "ともだち", correct: "Teman", wrong: "Keluarga" },
        { q: "くらす", correct: "Kelas", wrong: "Rumah" },
        { q: "いそがしい", correct: "Sibuk", wrong: "Santai" },
        { q: "べんきょう", correct: "Belajar", wrong: "Bermain" },
        { q: "じゅぎょう", correct: "Pelajaran", wrong: "Libur" },
        { q: "としょかん", correct: "Perpustakaan", wrong: "Kantin" },
        { q: "がくせい", correct: "Mahasiswa/Pelajar", wrong: "Pekerja" },
        { q: "てすと", correct: "Ujian", wrong: "Tugas" },
        { q: "やすみ", correct: "Libur / Istirahat", wrong: "Masuk Kerja" },
        { q: "きゅうけい", correct: "Istirahat", wrong: "Rapat" },
        { q: "こたえ", correct: "Jawaban", wrong: "Pertanyaan" },
        { q: "しつもん", correct: "Pertanyaan", wrong: "Jawaban" },
        { q: "じしょ", correct: "Kamus", wrong: "Buku Tulis" },
        { q: "ほん", correct: "Buku", wrong: "Pensil" },
        { q: "えんぴつ", correct: "Pensil", wrong: "Penghapus" },
        { q: "つくえ", correct: "Meja", wrong: "Kursi" },
        { q: "いす", correct: "Kursi", wrong: "Papan Tulis" },
        { q: "かのじょ", correct: "Pacar Perempuan / Dia (Pr)", wrong: "Dia (Lk)" },
        { q: "こいびと", correct: "Kekasih", wrong: "Teman" },
        { q: "すき", correct: "Suka", wrong: "Benci" },
        { q: "きれい", correct: "Cantik / Bersih", wrong: "Kotor" },
        { q: "あいたい", correct: "Ingin Bertemu", wrong: "Ingin Pergi" },
        { q: "たいせつ", correct: "Penting / Berharga", wrong: "Biasa Saja" },
        { q: "やくそく", correct: "Janji", wrong: "Bohong" },
        { q: "いっしょ", correct: "Bersama-sama", wrong: "Sendiri" },
        { q: "はなし", correct: "Cerita / Bicara", wrong: "Diam" },
        { q: "こころ", correct: "Hati", wrong: "Pikiran" },
        { q: "くるま", correct: "Mobil", wrong: "Motor" },
        { q: "みぎ", correct: "Kanan", wrong: "Kiri" },
        { q: "ひだり", correct: "Kiri", wrong: "Kanan" },
        { q: "うんてんしゅ", correct: "Sopir", wrong: "Penumpang" },
        { q: "せき", correct: "Kursi / Tempat Duduk", wrong: "Pintu" },
        { q: "おかね", correct: "Uang", wrong: "Barang" },
        { q: "かいもの", correct: "Belanja", wrong: "Menjual" },
        { q: "ねだん", correct: "Harga", wrong: "Kualitas" },
        { q: "うりば", correct: "Tempat Penjualan", wrong: "Gudang" },
        { q: "なまえ", correct: "Nama", wrong: "Umur" },
        { q: "とし", correct: "Tahun / Umur", wrong: "Bulan" },
        { q: "あさ", correct: "Pagi", wrong: "Malam" },
        { q: "ひる", correct: "Siang", wrong: "Sore" },
        { q: "よる", correct: "Malam", wrong: "Pagi" },
        { q: "きょう", correct: "Hari Ini", wrong: "Besok" },
        { q: "あした", correct: "Besok", wrong: "Kemarin" },
        { q: "きのう", correct: "Kemarin", wrong: "Lusa" },
        { q: "いま", correct: "Sekarang", wrong: "Nanti" },
        { q: "じかん", correct: "Waktu", wrong: "Tempat" },
        { q: "とけい", correct: "Jam", wrong: "Kalender" },
        { q: "はる", correct: "Musim Semi", wrong: "Musim Panas" },
        { q: "なつ", correct: "Musim Panas", wrong: "Musim Dingin" },
        { q: "あき", correct: "Musim Gugur", wrong: "Musim Semi" },
        { q: "ふゆ", correct: "Musim Dingin", wrong: "Musim Panas" },
        { q: "あめ", correct: "Hujan", wrong: "Cerah" },
        { q: "ゆき", correct: "Salju", wrong: "Angin" },
        { q: "そら", correct: "Langit", wrong: "Bumi" },
        { q: "うみ", correct: "Laut", wrong: "Gunung" },
        { q: "やま", correct: "Gunung", wrong: "Sungai" },
        { q: "かわ", correct: "Sungai", wrong: "Danau" },
        { q: "はな", correct: "Bunga", wrong: "Pohon" },
        { q: "め", correct: "Mata", wrong: "Hidung" },
        { q: "みみ", correct: "Telinga", wrong: "Mata" },
        { q: "くち", correct: "Mulut", wrong: "Telinga" },
        { q: "て", correct: "Tangan", wrong: "Kaki" },
        { q: "あし", correct: "Kaki", wrong: "Tangan" },
        { q: "あたま", correct: "Kepala", wrong: "Perut" },
        { q: "からだ", correct: "Tubuh", wrong: "Rambut" },
        { q: "あか", correct: "Merah", wrong: "Biru" },
        { q: "あお", correct: "Biru", wrong: "Hijau" },
        { q: "くろ", correct: "Hitam", wrong: "Putih" },
        { q: "しろ", correct: "Putih", wrong: "Hitam" },
        { q: "みどり", correct: "Hijau", wrong: "Kuning" },
        { q: "きいろ", correct: "Kuning", wrong: "Merah" },
        { q: "ちゃいろ", correct: "Cokelat", wrong: "Biru" },
        { q: "ねこ", correct: "Kucing", wrong: "Anjing" },
        { q: "いぬ", correct: "Anjing", wrong: "Kucing" },
        { q: "とり", correct: "Burung", wrong: "Ikan" },
        { q: "さかな", correct: "Ikan", wrong: "Burung" },
        { q: "むし", correct: "Serangga", wrong: "Tanaman" },
        // Keluarga
        { q: "おかあさん", correct: "Ibu", wrong: "Ayah" },
        { q: "おとうさん", correct: "Ayah", wrong: "Ibu" },
        { q: "おねえさん", correct: "Kakak Perempuan", wrong: "Adik Perempuan" },
        { q: "おにいさん", correct: "Kakak Laki-laki", wrong: "Adik Laki-laki" },
        { q: "いもうと", correct: "Adik Perempuan", wrong: "Kakak Perempuan" },
        { q: "おとうと", correct: "Adik Laki-laki", wrong: "Kakak Laki-laki" },
        { q: "おばあさん", correct: "Nenek", wrong: "Kakek" },
        { q: "おじいさん", correct: "Kakek", wrong: "Nenek" },
        { q: "かぞく", correct: "Keluarga", wrong: "Tetangga" },
        // Perasaan
        { q: "うれしい", correct: "Senang", wrong: "Sedih" },
        { q: "かなしい", correct: "Sedih", wrong: "Senang" },
        { q: "たのしい", correct: "Menyenangkan", wrong: "Membosankan" },
        { q: "こわい", correct: "Takut / Seram", wrong: "Berani" },
        { q: "さびしい", correct: "Kesepian", wrong: "Ramai" },
        { q: "つかれた", correct: "Capek / Lelah", wrong: "Segar" },
        { q: "おこる", correct: "Marah", wrong: "Tertawa" },
        { q: "わらう", correct: "Tertawa", wrong: "Menangis" },
        { q: "なく", correct: "Menangis", wrong: "Tertawa" },
        // Makanan
        { q: "ごはん", correct: "Nasi", wrong: "Roti" },
        { q: "みず", correct: "Air", wrong: "Susu" },
        { q: "おちゃ", correct: "Teh", wrong: "Kopi" },
        { q: "たまご", correct: "Telur", wrong: "Daging" },
        { q: "にく", correct: "Daging", wrong: "Sayur" },
        { q: "やさい", correct: "Sayuran", wrong: "Buah" },
        { q: "くだもの", correct: "Buah-buahan", wrong: "Sayuran" },
        { q: "りんご", correct: "Apel", wrong: "Jeruk" },
        { q: "しお", correct: "Garam", wrong: "Gula" },
        { q: "さとう", correct: "Gula", wrong: "Garam" },
        // Kegiatan Sehari-hari
        { q: "たべる", correct: "Makan", wrong: "Minum" },
        { q: "のむ", correct: "Minum", wrong: "Makan" },
        { q: "みる", correct: "Melihat", wrong: "Mendengar" },
        { q: "きく", correct: "Mendengar", wrong: "Melihat" },
        { q: "はなす", correct: "Berbicara", wrong: "Menulis" },
        { q: "かく", correct: "Menulis / Menggambar", wrong: "Membaca" },
        { q: "よむ", correct: "Membaca", wrong: "Menulis" },
        { q: "ねる", correct: "Tidur", wrong: "Bangun" },
        { q: "おきる", correct: "Bangun", wrong: "Tidur" },
        { q: "あるく", correct: "Berjalan", wrong: "Berlari" },
        { q: "はしる", correct: "Berlari", wrong: "Berjalan" },
        { q: "およぐ", correct: "Berenang", wrong: "Terbang" },
        { q: "うたう", correct: "Menyanyi", wrong: "Menari" },
        { q: "おどる", correct: "Menari", wrong: "Menyanyi" },
        { q: "あそぶ", correct: "Bermain", wrong: "Bekerja" },
        { q: "はたらく", correct: "Bekerja", wrong: "Bermain" },
        // Tempat
        { q: "えき", correct: "Stasiun", wrong: "Bandara" },
        { q: "びょういん", correct: "Rumah Sakit", wrong: "Sekolah" },
        { q: "こうえん", correct: "Taman", wrong: "Gedung" },
        { q: "みせ", correct: "Toko", wrong: "Rumah" },
        { q: "いえ", correct: "Rumah", wrong: "Kantor" },
        { q: "くうこう", correct: "Bandara", wrong: "Stasiun" },
        { q: "じんじゃ", correct: "Kuil Shinto", wrong: "Gereja" },
        { q: "おてら", correct: "Kuil Buddha", wrong: "Masjid" },
        // Sifat
        { q: "おおきい", correct: "Besar", wrong: "Kecil" },
        { q: "ちいさい", correct: "Kecil", wrong: "Besar" },
        { q: "あたらしい", correct: "Baru", wrong: "Lama" },
        { q: "ふるい", correct: "Lama / Tua", wrong: "Baru" },
        { q: "はやい", correct: "Cepat", wrong: "Lambat" },
        { q: "おそい", correct: "Lambat", wrong: "Cepat" },
        { q: "あつい", correct: "Panas", wrong: "Dingin" },
        { q: "さむい", correct: "Dingin", wrong: "Panas" },
        { q: "おいしい", correct: "Enak / Lezat", wrong: "Tidak Enak" },
        { q: "むずかしい", correct: "Sulit", wrong: "Mudah" },
        { q: "やさしい", correct: "Mudah / Baik Hati", wrong: "Sulit" },
        { q: "ながい", correct: "Panjang", wrong: "Pendek" },
        { q: "みじかい", correct: "Pendek", wrong: "Panjang" },
        { q: "たかい", correct: "Tinggi / Mahal", wrong: "Rendah / Murah" },
        { q: "やすい", correct: "Murah", wrong: "Mahal" },
        // Alam & Musim
        { q: "はる", correct: "Musim Semi", wrong: "Musim Dingin" },
        { q: "なつ", correct: "Musim Panas", wrong: "Musim Gugur" },
        { q: "あき", correct: "Musim Gugur", wrong: "Musim Semi" },
        { q: "ふゆ", correct: "Musim Dingin", wrong: "Musim Panas" },
        { q: "ゆき", correct: "Salju", wrong: "Hujan" },
        { q: "あめ", correct: "Hujan", wrong: "Salju" },
        { q: "そら", correct: "Langit", wrong: "Bumi" },
        { q: "ほし", correct: "Bintang", wrong: "Bulan" },
        { q: "つき", correct: "Bulan", wrong: "Matahari" },
        { q: "うみ", correct: "Laut", wrong: "Gunung" },
        { q: "やま", correct: "Gunung", wrong: "Laut" },
        { q: "かわ", correct: "Sungai", wrong: "Danau" },
        { q: "はな", correct: "Bunga", wrong: "Pohon" },
        { q: "き", correct: "Pohon / Kayu", wrong: "Bunga" },
        // Waktu
        { q: "いま", correct: "Sekarang", wrong: "Nanti" },
        { q: "きょう", correct: "Hari Ini", wrong: "Besok" },
        { q: "あした", correct: "Besok", wrong: "Kemarin" },
        { q: "きのう", correct: "Kemarin", wrong: "Hari Ini" },
        { q: "あさ", correct: "Pagi", wrong: "Malam" },
        { q: "ひる", correct: "Siang", wrong: "Pagi" },
        { q: "よる", correct: "Malam", wrong: "Siang" },
        { q: "まいにち", correct: "Setiap Hari", wrong: "Sekali-sekali" },
        { q: "じかん", correct: "Waktu", wrong: "Tempat" },
        // Benda Sehari-hari
        { q: "ほん", correct: "Buku", wrong: "Pensil" },
        { q: "かみ", correct: "Kertas / Rambut", wrong: "Batu" },
        { q: "てがみ", correct: "Surat", wrong: "Email" },
        { q: "とけい", correct: "Jam", wrong: "Kalender" },
        { q: "かさ", correct: "Payung", wrong: "Jas Hujan" },
        { q: "くつ", correct: "Sepatu", wrong: "Kaus Kaki" },
        { q: "かばん", correct: "Tas", wrong: "Dompet" },
        { q: "おかね", correct: "Uang", wrong: "Kartu" },
        { q: "しゃしん", correct: "Foto", wrong: "Video" },
        // Baju & Pakaian
        { q: "ふく", correct: "Pakaian / Baju", wrong: "Celana" },
        { q: "ぼうし", correct: "Topi", wrong: "Kacamata" },
        { q: "めがね", correct: "Kacamata", wrong: "Topi" },
        // Transportasi
        { q: "くるま", correct: "Mobil", wrong: "Motor" },
        { q: "でんしゃ", correct: "Kereta", wrong: "Bus" },
        { q: "ひこうき", correct: "Pesawat", wrong: "Kapal" },
        { q: "ふね", correct: "Kapal", wrong: "Pesawat" },
        { q: "じてんしゃ", correct: "Sepeda", wrong: "Mobil" },
        // Pekerjaan & Orang
        { q: "ひと", correct: "Orang", wrong: "Hewan" },
        { q: "おとこ", correct: "Laki-laki", wrong: "Perempuan" },
        { q: "おんな", correct: "Perempuan", wrong: "Laki-laki" },
        { q: "こども", correct: "Anak-anak", wrong: "Dewasa" },
        { q: "せんせい", correct: "Guru", wrong: "Murid" },
        { q: "がくせい", correct: "Murid / Mahasiswa", wrong: "Guru" },
        { q: "いしゃ", correct: "Dokter", wrong: "Perawat" },
        // Sifat (Lanjutan)
        { q: "かわいい", correct: "Imut / Lucu", wrong: "Jelek" },
        { q: "かっこいい", correct: "Keren / Tampan", wrong: "Biasa" },
        { q: "きれい", correct: "Cantik / Bersih", wrong: "Kotor" },
        { q: "きたない", correct: "Kotor", wrong: "Bersih" },
        { q: "おもしろい", correct: "Menarik / Lucu", wrong: "Membosankan" },
        { q: "つまらない", correct: "Membosankan", wrong: "Menarik" },
        { q: "いそがしい", correct: "Sibuk", wrong: "Santai" },
        { q: "ひま", correct: "Senggang / Santai", wrong: "Sibuk" }
    ],
    katakana_sent: [
        { q: "デザイン", correct: "Desain", wrong: "Tulisan" },
        { q: "システム", correct: "Sistem", wrong: "Mesin" },
        { q: "ユーザー", correct: "Pengguna (User)", wrong: "Pembuat" },
        { q: "ダッシュボード", correct: "Dashboard", wrong: "Keyboard" },
        { q: "アプリ", correct: "Aplikasi", wrong: "Internet" },
        { q: "ネット", correct: "Internet / Jaringan", wrong: "Listrik" },
        { q: "パソコン", correct: "PC / Laptop", wrong: "Ponsel" },
        { q: "スマホ", correct: "Smartphone", wrong: "Tablet" },
        { q: "コード", correct: "Kode", wrong: "Pesan" },
        { q: "ボタン", correct: "Tombol", wrong: "Layar" },
        { q: "アイコン", correct: "Ikon", wrong: "Teks" },
        { q: "メッセージ", correct: "Pesan", wrong: "Panggilan" },
        { q: "データ", correct: "Data", wrong: "Warna" },
        { q: "ファイル", correct: "File / Berkas", wrong: "Buku" },
        { q: "プロジェクト", correct: "Proyek", wrong: "Tugas Biasa" },
        { q: "ログイン", correct: "Login", wrong: "Logout" },
        { q: "パスワード", correct: "Kata Sandi", wrong: "Nama Pengguna" },
        { q: "リンク", correct: "Tautan", wrong: "Gambar" },
        { q: "オンライン", correct: "Online", wrong: "Offline" },
        { q: "オフライン", correct: "Offline", wrong: "Online" },
        { q: "クリプト", correct: "Kripto / Crypto", wrong: "Uang Kertas" },
        { q: "コイン", correct: "Koin", wrong: "Kertas" },
        { q: "トレード", correct: "Trading", wrong: "Menabung" },
        { q: "ロス", correct: "Loss / Kerugian", wrong: "Keuntungan" },
        { q: "バランス", correct: "Saldo", wrong: "Hutang" },
        { q: "チャート", correct: "Grafik / Chart", wrong: "Tabel" },
        { q: "インベスト", correct: "Investasi", wrong: "Pengeluaran" },
        { q: "マーケット", correct: "Pasar", wrong: "Pabrik" },
        { q: "イーコマース", correct: "E-Commerce", wrong: "Toko Fisik" },
        { q: "ショッピング", correct: "Belanja", wrong: "Bekerja" },
        { q: "カート", correct: "Keranjang Belanja", wrong: "Kasir" },
        { q: "セール", correct: "Diskon / Sale", wrong: "Harga Normal" },
        { q: "クーポン", correct: "Kupon", wrong: "Struk" },
        { q: "ブランド", correct: "Merek / Brand", wrong: "Barang Bekas" },
        { q: "プレゼント", correct: "Hadiah", wrong: "Sanksi" },
        { q: "ストア", correct: "Toko", wrong: "Gudang" },
        { q: "クレジット", correct: "Kredit", wrong: "Tunai" },
        { q: "カード", correct: "Kartu", wrong: "Buku Buku" },
        { q: "キャッシュ", correct: "Uang Tunai", wrong: "Kartu" },
        { q: "ポルシェ", correct: "Porsche (Mobil)", wrong: "Motor" },
        { q: "ハンドル", correct: "Setir", wrong: "Rem" },
        { q: "タイヤ", correct: "Ban", wrong: "Kaca" },
        { q: "ドア", correct: "Pintu", wrong: "Atap" },
        { q: "エンジン", correct: "Mesin", wrong: "Bagasi" },
        { q: "シート", correct: "Tempat Duduk", wrong: "Jendela" },
        { q: "スピード", correct: "Kecepatan", wrong: "Lambat" },
        { q: "ドライブ", correct: "Menyetir", wrong: "Berjalan" },
        { q: "ガソリン", correct: "Bensin", wrong: "Air" },
        { q: "メーター", correct: "Meteran", wrong: "Kunci" },
        { q: "ラジオ", correct: "Radio", wrong: "Televisi" },
        { q: "カメラ", correct: "Kamera", wrong: "Lampu" },
        { q: "マイク", correct: "Mikrofon", wrong: "Speaker" },
        { q: "スピーカー", correct: "Speaker", wrong: "Layar" },
        { q: "ルーター", correct: "Router", wrong: "Kabel" },
        { q: "ネットワーク", correct: "Jaringan", wrong: "Listrik" },
        { q: "グループ", correct: "Grup / Kelompok", wrong: "Individu" },
        { q: "メンバー", correct: "Anggota", wrong: "Ketua" },
        { q: "リーダー", correct: "Pemimpin", wrong: "Anggota" },
        { q: "コーヒー", correct: "Kopi", wrong: "Teh" },
        { q: "タクシー", correct: "Taksi", wrong: "Bus" },
        { q: "ホテル", correct: "Hotel", wrong: "Rumah Sakit" },
        { q: "レストラン", correct: "Restoran", wrong: "Sekolah" },
        { q: "パン", correct: "Roti", wrong: "Nasi" },
        { q: "アイス", correct: "Es", wrong: "Api" },
        { q: "チョコ", correct: "Cokelat", wrong: "Permen" },
        { q: "ケーキ", correct: "Kue", wrong: "Biskuit" },
        { q: "ピザ", correct: "Pizza", wrong: "Salad" },
        { q: "パスタ", correct: "Pasta", wrong: "Sup" },
        { q: "サラダ", correct: "Salad", wrong: "Daging" },
        { q: "ビール", correct: "Bir", wrong: "Susu" },
        { q: "ワイン", correct: "Anggur (Wine)", wrong: "Jus" },
        { q: "ジュース", correct: "Jus", wrong: "Kopi" },
        { q: "スープ", correct: "Sup", wrong: "Roti" },
        { q: "クッキー", correct: "Kue Kering", wrong: "Es Krim" },
        { q: "チキン", correct: "Ayam Goreng", wrong: "Sapi" },
        { q: "メニュー", correct: "Menu", wrong: "Tagihan" },
        { q: "アニメ", correct: "Animasi / Anime", wrong: "Koran" },
        { q: "マンガ", correct: "Komik", wrong: "Novel" },
        { q: "テレビ", correct: "Televisi", wrong: "Radio" },
        { q: "ニュース", correct: "Berita", wrong: "Iklan" },
        { q: "ノート", correct: "Buku Catatan", wrong: "Kertas Lipat" },
        { q: "シャツ", correct: "Kemeja", wrong: "Celana" },
        { q: "スーパー", correct: "Supermarket", wrong: "Pasar Tradisional" },
        { q: "パスポート", correct: "Paspor", wrong: "KTP" },
        { q: "エアコン", correct: "AC", wrong: "Kipas Angin" },
        { q: "ベッド", correct: "Kasur", wrong: "Meja" },
        { q: "トイレ", correct: "Toilet", wrong: "Dapur" },
        { q: "バイク", correct: "Sepeda Motor", wrong: "Sepeda" },
        { q: "バス", correct: "Bus", wrong: "Kereta" },
        { q: "トラック", correct: "Truk", wrong: "Mobil Sedan" },
        { q: "ドレス", correct: "Gaun", wrong: "Kaos" },
        { q: "ペン", correct: "Pena", wrong: "Pensil" },
        { q: "カレンダー", correct: "Kalender", wrong: "Jam Dinding" },
        { q: "テスト", correct: "Ujian / Tes", wrong: "Latihan" },
        { q: "レポート", correct: "Laporan", wrong: "Surat" },
        { q: "イベント", correct: "Acara", wrong: "Rapat" },
        { q: "パーティー", correct: "Pesta", wrong: "Sekolah" },
        { q: "スポーツ", correct: "Olahraga", wrong: "Seni" },
        { q: "テニス", correct: "Tenis", wrong: "Sepak Bola" },
        { q: "サッカー", correct: "Sepak Bola", wrong: "Berenang" },
        // Olahraga
        { q: "バスケ", correct: "Basket", wrong: "Voli" },
        { q: "バレー", correct: "Voli", wrong: "Basket" },
        { q: "ゴルフ", correct: "Golf", wrong: "Tenis" },
        { q: "マラソン", correct: "Maraton", wrong: "Sprint" },
        { q: "サーフィン", correct: "Selancar", wrong: "Menyelam" },
        { q: "ダンス", correct: "Tarian / Dance", wrong: "Nyanyian" },
        { q: "ヨガ", correct: "Yoga", wrong: "Pilates" },
        { q: "ボクシング", correct: "Tinju", wrong: "Gulat" },
        // Musik & Hiburan
        { q: "ギター", correct: "Gitar", wrong: "Piano" },
        { q: "ピアノ", correct: "Piano", wrong: "Gitar" },
        { q: "コンサート", correct: "Konser", wrong: "Bioskop" },
        { q: "ドラマ", correct: "Drama", wrong: "Komedi" },
        { q: "ゲーム", correct: "Game / Permainan", wrong: "Buku" },
        { q: "ライブ", correct: "Pertunjukan Live", wrong: "Rekaman" },
        // Fashion
        { q: "ジーンズ", correct: "Celana Jeans", wrong: "Rok" },
        { q: "スカート", correct: "Rok", wrong: "Celana" },
        { q: "ジャケット", correct: "Jaket", wrong: "Kaos" },
        { q: "サンダル", correct: "Sandal", wrong: "Sepatu" },
        { q: "アクセサリー", correct: "Aksesoris", wrong: "Pakaian" },
        { q: "バッグ", correct: "Tas", wrong: "Dompet" },
        { q: "ネックレス", correct: "Kalung", wrong: "Gelang" },
        { q: "リング", correct: "Cincin", wrong: "Kalung" },
        { q: "ブーツ", correct: "Sepatu Bot", wrong: "Sandal" },
        // Perjalanan
        { q: "チケット", correct: "Tiket", wrong: "Paspor" },
        { q: "フライト", correct: "Penerbangan", wrong: "Pelayaran" },
        { q: "ツアー", correct: "Tur / Wisata", wrong: "Kerja" },
        { q: "ビーチ", correct: "Pantai", wrong: "Gunung" },
        { q: "リゾート", correct: "Resor", wrong: "Apartemen" },
        { q: "ガイド", correct: "Pemandu", wrong: "Penumpang" },
        // Makanan Loanword
        { q: "ハンバーガー", correct: "Hamburger", wrong: "Hotdog" },
        { q: "サンドイッチ", correct: "Sandwich", wrong: "Pizza" },
        { q: "ドーナツ", correct: "Donat", wrong: "Kue" },
        { q: "チーズ", correct: "Keju", wrong: "Mentega" },
        { q: "ソース", correct: "Saus", wrong: "Garam" },
        { q: "ヨーグルト", correct: "Yogurt", wrong: "Susu" },
        { q: "フルーツ", correct: "Buah", wrong: "Sayur" },
        { q: "ステーキ", correct: "Steak", wrong: "Sate" },
        { q: "チョコレート", correct: "Cokelat", wrong: "Permen" },
        { q: "ポテト", correct: "Kentang", wrong: "Wortel" },
        // Teknologi & Modern
        { q: "ブログ", correct: "Blog", wrong: "Vlog" },
        { q: "チャンネル", correct: "Channel / Saluran", wrong: "Acara" },
        { q: "プリンター", correct: "Printer", wrong: "Scanner" },
        { q: "バッテリー", correct: "Baterai", wrong: "Charger" },
        { q: "キーボード", correct: "Keyboard", wrong: "Mouse" },
        { q: "マウス", correct: "Mouse", wrong: "Keyboard" },
        { q: "ウェブサイト", correct: "Website", wrong: "Aplikasi" },
        { q: "ソフトウェア", correct: "Software", wrong: "Hardware" },
        { q: "モニター", correct: "Monitor / Layar", wrong: "Speaker" },
        { q: "ヘッドホン", correct: "Headphone", wrong: "Speaker" },
        // Makanan & Minuman
        { q: "コーヒー", correct: "Kopi", wrong: "Teh" },
        { q: "ジュース", correct: "Jus", wrong: "Air" },
        { q: "ミルク", correct: "Susu", wrong: "Kopi" },
        { q: "コーラ", correct: "Cola", wrong: "Sprite" },
        { q: "ビール", correct: "Bir", wrong: "Anggur" },
        { q: "ワイン", correct: "Anggur (Wine)", wrong: "Bir" },
        { q: "アイス", correct: "Es Krim", wrong: "Kue" },
        { q: "ケーキ", correct: "Kue", wrong: "Puding" },
        { q: "サラダ", correct: "Salad", wrong: "Sup" },
        { q: "スープ", correct: "Sup", wrong: "Salad" },
        { q: "カレー", correct: "Kari (Curry)", wrong: "Ramen" },
        { q: "パスタ", correct: "Pasta", wrong: "Nasi" },
        // Benda di Rumah
        { q: "テレビ", correct: "Televisi", wrong: "Radio" },
        { q: "ラジオ", correct: "Radio", wrong: "Televisi" },
        { q: "カメラ", correct: "Kamera", wrong: "Lensa" },
        { q: "ベッド", correct: "Tempat Tidur (Bed)", wrong: "Sofa" },
        { q: "ソファ", correct: "Sofa", wrong: "Kursi" },
        { q: "テーブル", correct: "Meja (Table)", wrong: "Kursi" },
        { q: "ドア", correct: "Pintu (Door)", wrong: "Jendela" },
        { q: "シャワー", correct: "Pancuran (Shower)", wrong: "Bathub" },
        { q: "トイレ", correct: "Toilet", wrong: "Dapur" },
        { q: "エアコン", correct: "AC / Pendingin Ruangan", wrong: "Kipas" },
        { q: "ガラス", correct: "Kaca (Glass)", wrong: "Plastik" },
        { q: "プラスチック", correct: "Plastik", wrong: "Kaca" },
        // Tempat & Fasilitas
        { q: "ホテル", correct: "Hotel", wrong: "Rumah" },
        { q: "アパート", correct: "Apartemen", wrong: "Hotel" },
        { q: "レストラン", correct: "Restoran", wrong: "Kafe" },
        { q: "カフェ", correct: "Kafe", wrong: "Restoran" },
        { q: "スーパー", correct: "Supermarket", wrong: "Pasar" },
        { q: "コンビニ", correct: "Minimarket (Convenience Store)", wrong: "Supermarket" },
        { q: "トイレ", correct: "Toilet", wrong: "Kamar" },
        { q: "プール", correct: "Kolam Renang (Pool)", wrong: "Pantai" },
        { q: "ジム", correct: "Gym / Tempat Fitness", wrong: "Taman" },
        // Lain-lain / Pekerjaan / Konsep
        { q: "リーダー", correct: "Pemimpin (Leader)", wrong: "Anggota" },
        { q: "マネージャー", correct: "Manajer", wrong: "Staf" },
        { q: "スタッフ", correct: "Staf", wrong: "Manajer" },
        { q: "チーム", correct: "Tim (Team)", wrong: "Individu" },
        { q: "アイデア", correct: "Ide", wrong: "Rencana" },
        { q: "プラン", correct: "Rencana (Plan)", wrong: "Ide" },
        { q: "メモ", correct: "Catatan (Memo)", wrong: "Surat" },
        { q: "ルール", correct: "Aturan (Rule)", wrong: "Bebas" },
        { q: "チャンス", correct: "Kesempatan (Chance)", wrong: "Masalah" },
        { q: "トラブル", correct: "Masalah (Trouble)", wrong: "Kesempatan" },
        { q: "ニュース", correct: "Berita (News)", wrong: "Cerita" },
        { q: "メッセージ", correct: "Pesan (Message)", wrong: "Telepon" },
        { q: "プレゼント", correct: "Hadiah (Present)", wrong: "Barang" }
    ]
};

// GLOBAL STATES
let currentQuestions = [];
let currentIndex = 0;
let score = 0;
let userAnswers = [];

function switchView(viewId) {
    document.querySelectorAll('.view').forEach(view => view.classList.remove('active'));
    document.getElementById(viewId).classList.add('active');
}

function goHome() {
    const restartBtn = document.querySelector('.result-actions .btn-restart');
    if (restartBtn) {
        restartBtn.innerHTML = `<i class="fa-solid fa-house"></i> Balik ke Menu`;
        restartBtn.onclick = () => goHome();
    }
    switchView('home-view');
}

// FUNGSI SUARA (TEXT TO SPEECH)
function playJapaneseSound(text) {
    if ('speechSynthesis' in window) {
        window.speechSynthesis.cancel(); 
        
        let utterance = new SpeechSynthesisUtterance();
        utterance.text = text;
        utterance.lang = 'ja-JP';
        utterance.rate = 0.85; 

        let voices = window.speechSynthesis.getVoices();
        
        let selectedVoice = voices.find(voice => voice.lang === 'ja-JP' && voice.name.includes('Google')) 
                         || voices.find(voice => voice.lang === 'ja-JP' && voice.localService === true)
                         || voices.find(voice => voice.lang === 'ja-JP');

        if (selectedVoice) {
            utterance.voice = selectedVoice;
        }

        window.speechSynthesis.speak(utterance);
    }
}

if ('speechSynthesis' in window) {
    window.speechSynthesis.onvoiceschanged = function() {
        window.speechSynthesis.getVoices();
    };
}

// LOGIKA KUIS
function startQuiz(category) {
    let allQuestions = questionBank[category];
    let shuffled = [...allQuestions].sort(() => 0.5 - Math.random());
    
    let questionLimit = 35;
    if (category === 'hiragana_sent' || category === 'katakana_sent') {
        questionLimit = 20; 
    }
    
    currentQuestions = shuffled.slice(0, questionLimit); 
    currentIndex = 0;
    score = 0;
    userAnswers = [];
    
    switchView('quiz-view');
    renderQuestion();
}

function renderQuestion() {
    const qData = currentQuestions[currentIndex];
    
    let progressPercent = (currentIndex / currentQuestions.length) * 100;
    document.getElementById('progress-fill').style.width = `${progressPercent}%`;

    document.getElementById('question-counter').innerText = `${currentIndex + 1} dari ${currentQuestions.length}`;
    document.getElementById('question-text').innerText = qData.q;
    
    const opt0 = document.getElementById('opt0');
    const opt1 = document.getElementById('opt1');
    const feedbackBox = document.getElementById('feedback-box');
    const nextBtn = document.getElementById('next-btn');
    
    opt0.className = "option-btn";
    opt1.className = "option-btn";
    opt0.disabled = false;
    opt1.disabled = false;
    
    feedbackBox.classList.add('hidden');
    feedbackBox.className = "feedback-box hidden";
    nextBtn.classList.add('hidden');

    let options = [qData.correct, qData.wrong].sort(() => 0.5 - Math.random());
    
    opt0.innerText = options[0];
    opt1.innerText = options[1];
    
    opt0.dataset.isCorrect = (options[0] === qData.correct);
    opt1.dataset.isCorrect = (options[1] === qData.correct);
}

function selectOption(selectedIndex) {
    const selectedBtn = document.getElementById(`opt${selectedIndex}`);
    const otherBtn = document.getElementById(`opt${selectedIndex === 0 ? 1 : 0}`);
    const isCorrect = selectedBtn.dataset.isCorrect === 'true';
    const qData = currentQuestions[currentIndex];
    
    playJapaneseSound(qData.q);

    document.getElementById('opt0').disabled = true;
    document.getElementById('opt1').disabled = true;

    userAnswers.push({
        question: qData.q, userAnswer: selectedBtn.innerText, correctAnswer: qData.correct, isCorrect: isCorrect
    });

    const feedbackBox = document.getElementById('feedback-box');
    const feedbackText = document.getElementById('feedback-text');

    if (isCorrect) {
        selectedBtn.classList.add('correct');
        const correctMsgs = [
            "Benerr! Pinterr kamu 🤩",
            "Yess betull! 💪",
            "Wihh jago dehh 🌸",
            "Keren sayangkuu! ✨",
            "Mantapp bener lagi! 🔥",
            "Nahhh gitu dong! 💖",
            "Slayyy! Bener bgt! 🌟"
        ];
        feedbackText.innerText = correctMsgs[Math.floor(Math.random() * correctMsgs.length)];
        feedbackBox.className = "feedback-box alert-success";
        score++;
    } else {
        selectedBtn.classList.add('wrong');
        if (otherBtn.dataset.isCorrect === 'true') otherBtn.classList.add('correct');
        const wrongMsgs = [
            `Yaahh salah 😢 Jawabannya: ${qData.correct}`,
            `Oops bukan itu sayang, yang bener: ${qData.correct} 😅`,
            `Hmm belum tepat, harusnya: ${qData.correct} 📝`,
            `Meleset dikit! Jawabannya ${qData.correct} ya 🫣`
        ];
        feedbackText.innerText = wrongMsgs[Math.floor(Math.random() * wrongMsgs.length)];
        feedbackBox.className = "feedback-box alert-danger";
    }

    feedbackBox.classList.remove('hidden');
    document.getElementById('next-btn').classList.remove('hidden');
}

function nextQuestion() {
    currentIndex++;
    if (currentIndex < currentQuestions.length) {
        renderQuestion();
    } else {
        endQuiz();
    }
}

function endQuiz() {
    switchView('result-view');
    document.getElementById('review-container').classList.add('hidden');
    
    let finalScore = Math.round((score / currentQuestions.length) * 100);
    document.getElementById('final-score').innerText = finalScore;
    
    const msg = document.getElementById('score-message');
    if (finalScore >= 90) msg.innerText = "Gilaaa sempurna hampir! Kamu emang the best 🌸💖";
    else if (finalScore >= 70) msg.innerText = "Kerennn! Tinggal dikit lagi nih 🔥";
    else if (finalScore >= 50) msg.innerText = "Lumayan bangett! Coba lagi pasti lebih jago 💪";
    else msg.innerText = "Ga papa sayang, pelan-pelan aja ya 🤗✨";
}

function showReview() {
    const container = document.getElementById('review-container');
    const list = document.getElementById('review-list');
    container.classList.remove('hidden');
    list.innerHTML = ""; 

    userAnswers.forEach((ans, index) => {
        let li = document.createElement('li');
        li.classList.add('sr-left');
        li.style.setProperty('--sr-delay', `${index * 0.05}s`);
        if (ans.isCorrect) {
            li.className += ' rev-item-success';
            li.innerHTML = `<strong>${index+1}. ${ans.question}</strong><br>Kamu jawab: <span style="color:var(--teal); font-weight:700">${ans.userAnswer}</span> ✔️`;
        } else {
            li.className += ' rev-item-danger';
            li.innerHTML = `<strong>${index+1}. ${ans.question}</strong><br>Kamu jawab: <del style="color:var(--coral)">${ans.userAnswer}</del><br>Harusnya: <span style="color:var(--teal); font-weight:700">${ans.correctAnswer}</span>`;
        }
        list.appendChild(li);
    });
    initScrollReveal();
    container.scrollIntoView({ behavior: 'smooth' });
}

// LOGIKA KAMUS (6 TAB INTERAKTIF)
function openDictionary() {
    switchView('dictionary-view');
    renderDictionary('hiragana_basic'); 
}

function renderDictionary(type) {
    // Clear search input if manual tab switch
    const searchInput = document.getElementById('dict-search');
    if (searchInput) searchInput.value = '';

    document.querySelectorAll('.dict-tabs .tab-btn').forEach(btn => btn.classList.remove('active'));
    document.getElementById('tab-' + type).classList.add('active');

    const grid = document.getElementById('dict-grid');
    grid.innerHTML = ''; 
    
    const isSentence = type.includes('sent');
    if (isSentence) {
        grid.classList.add('sent-mode'); 
    } else {
        grid.classList.remove('sent-mode'); 
    }
    
    const data = questionBank[type];
    
    data.forEach((item, index) => {
        const btn = document.createElement('button');
        
        if (isSentence) {
            btn.className = 'dict-sent-btn sr-' + (index % 2 === 0 ? 'left' : 'right');
            btn.style.setProperty('--sr-delay', `${index * 0.04}s`);
            btn.onclick = () => playJapaneseSound(item.q);
            btn.innerHTML = `
                <span class="dict-sent-text">${item.q}</span>
                <span class="dict-sent-meaning">${item.correct}</span>
            `;
        } else {
            btn.className = 'dict-char-btn sr-pop';
            btn.style.setProperty('--sr-delay', `${(index % 20) * 0.03}s`);
            btn.onclick = () => playJapaneseSound(item.q);
            btn.innerHTML = `
                <span class="dict-char">${item.q}</span>
                <span class="dict-romaji">${item.correct}</span>
            `;
        }
        
        grid.appendChild(btn);
    });
    initScrollReveal();
}

function searchDictionary() {
    const query = document.getElementById('dict-search').value.toLowerCase().trim();
    const grid = document.getElementById('dict-grid');
    
    // If empty, revert to the currently active tab
    if (query === '') {
        const activeTabBtn = document.querySelector('.dict-tabs .tab-btn.active');
        if (activeTabBtn) {
            const typeId = activeTabBtn.id.replace('tab-', '');
            
            // Re-render without clearing the input (since it's already empty)
            grid.innerHTML = '';
            const isSentence = typeId.includes('sent');
            if (isSentence) grid.classList.add('sent-mode');
            else grid.classList.remove('sent-mode');
            
            const data = questionBank[typeId];
            data.forEach((item, index) => {
                const btn = document.createElement('button');
                if (isSentence) {
                    btn.className = 'dict-sent-btn sr-' + (index % 2 === 0 ? 'left' : 'right');
                    btn.style.setProperty('--sr-delay', `${index * 0.04}s`);
                    btn.onclick = () => playJapaneseSound(item.q);
                    btn.innerHTML = `<span class="dict-sent-text">${item.q}</span><span class="dict-sent-meaning">${item.correct}</span>`;
                } else {
                    btn.className = 'dict-char-btn sr-pop';
                    btn.style.setProperty('--sr-delay', `${(index % 20) * 0.03}s`);
                    btn.onclick = () => playJapaneseSound(item.q);
                    btn.innerHTML = `<span class="dict-char">${item.q}</span><span class="dict-romaji">${item.correct}</span>`;
                }
                grid.appendChild(btn);
            });
            initScrollReveal();
        }
        return;
    }
    
    // Deactivate all tabs visually since we are in global search mode
    document.querySelectorAll('.dict-tabs .tab-btn').forEach(btn => btn.classList.remove('active'));
    grid.innerHTML = '';
    
    // In global search, mixed types exist, so we force sent-mode layout for consistency
    grid.classList.add('sent-mode'); 
    
    let allMatches = [];
    
    const categoryNames = {
        'hiragana_basic': 'Hira Dasar',
        'hiragana_adv': 'Hira Lanjut',
        'katakana_basic': 'Kata Dasar',
        'katakana_adv': 'Kata Lanjut',
        'hiragana_sent': 'Kalimat Hira',
        'katakana_sent': 'Kalimat Kata'
    };
    // Fungsi untuk menghitung jarak Levenshtein (seberapa banyak typo)
    function getLevenshteinDistance(a, b) {
        if(a.length === 0) return b.length; 
        if(b.length === 0) return a.length; 

        var matrix = [];
        for(let i = 0; i <= b.length; i++){
            matrix[i] = [i];
        }
        for(let j = 0; j <= a.length; j++){
            matrix[0][j] = j;
        }

        for(let i = 1; i <= b.length; i++){
            for(let j = 1; j <= a.length; j++){
                if(b.charAt(i-1) == a.charAt(j-1)){
                    matrix[i][j] = matrix[i-1][j-1];
                } else {
                    matrix[i][j] = Math.min(matrix[i-1][j-1] + 1, Math.min(matrix[i][j-1] + 1, matrix[i-1][j] + 1));
                }
            }
        }
        return matrix[b.length][a.length];
    }
    
    Object.keys(questionBank).forEach(key => {
        const data = questionBank[key];
        data.forEach(item => {
            const qLower = item.q.toLowerCase();
            const correctLower = item.correct.toLowerCase();
            
            // 1. Exact or Substring match
            if (qLower.includes(query) || correctLower.includes(query)) {
                allMatches.push({ ...item, category: categoryNames[key] || 'Kamus' });
            } else if (query.length >= 3) {
                // 2. Fuzzy match (Typo tolerance)
                // Split meaning into words to allow partial fuzzy match (e.g. "air zputih" -> matches "air putih")
                let queryWords = query.split(' ').filter(w => w.length > 0);
                let targetWords = correctLower.split(' ').filter(w => w.length > 0);
                
                let isFuzzyMatch = false;
                
                // Compare word by word
                if(queryWords.length > 0 && targetWords.length > 0) {
                    let allQueryWordsMatched = queryWords.every(qw => {
                        return targetWords.some(tw => {
                            let limit = qw.length <= 4 ? 1 : 2; // toleransi 1 typo untuk kata pendek, 2 untuk kata panjang
                            return getLevenshteinDistance(qw, tw) <= limit;
                        });
                    });
                    
                    if(allQueryWordsMatched) {
                        isFuzzyMatch = true;
                    }
                }
                
                // Also check if the whole string is just a slight typo
                if(!isFuzzyMatch) {
                    if(getLevenshteinDistance(query, correctLower) <= 2 || getLevenshteinDistance(query, qLower) <= 2) {
                        isFuzzyMatch = true;
                    }
                }
                
                if (isFuzzyMatch) {
                    allMatches.push({ ...item, category: categoryNames[key] || 'Kamus', isFuzzy: true });
                }
            }
        });
    });
    
    // Remove duplicates (if any) but keep the category from the first match
    let uniqueMatches = Array.from(new Set(allMatches.map(a => a.q)))
        .map(q => allMatches.find(a => a.q === q));
        
    // Sort logic: Exact match > Starts with > Contains
    uniqueMatches.sort((a, b) => {
        const qA = a.q.toLowerCase();
        const cA = a.correct.toLowerCase();
        const qB = b.q.toLowerCase();
        const cB = b.correct.toLowerCase();

        const aExact = qA === query || cA === query;
        const bExact = qB === query || cB === query;
        if (aExact && !bExact) return -1;
        if (!aExact && bExact) return 1;

        const aStarts = qA.startsWith(query) || cA.startsWith(query);
        const bStarts = qB.startsWith(query) || cB.startsWith(query);
        if (aStarts && !bStarts) return -1;
        if (!aStarts && bStarts) return 1;

        return 0; // maintain original order for the rest
    });
    
    if (uniqueMatches.length === 0) {
        grid.innerHTML = `<div style="grid-column: 1/-1; text-align: center; color: var(--text-2); padding: 20px;">Ga ketemu hasilnya sayang... 😢</div>`;
        return;
    }
    
    uniqueMatches.forEach((item, index) => {
        const btn = document.createElement('button');
        btn.className = 'dict-sent-btn sr-up';
        btn.style.setProperty('--sr-delay', `${(index % 10) * 0.04}s`);
        btn.onclick = () => playJapaneseSound(item.q);
        
        let highlightedQ = item.q;
        let highlightedCorrect = item.correct;
        
        // Only do exact highlighting if it's not a fuzzy match, otherwise we might highlight randomly
        if (!item.isFuzzy) {
            const regex = new RegExp(`(${query})`, 'gi');
            highlightedQ = item.q.replace(regex, '<span class="highlight">$1</span>');
            highlightedCorrect = item.correct.replace(regex, '<span class="highlight">$1</span>');
        } else {
            // For fuzzy match, maybe just append a tiny emoji or keep it normal
            highlightedCorrect = item.correct + ' ✨'; // indicator for fuzzy correction
        }
        
        // Render with badge if it's a search result
        btn.innerHTML = `
            <span class="dict-sent-text">${highlightedQ}</span>
            <div style="display:flex; flex-direction:column; align-items:flex-end; gap:4px;">
                <span class="dict-sent-meaning">${highlightedCorrect}</span>
                <span class="search-category-badge">${item.category}</span>
            </div>
        `;
        grid.appendChild(btn);
    });
    
    initScrollReveal();
}

// ==================== FITUR CORAT-CORET (CANVAS + AI + UNDO) ====================
let drawMode = ''; 
const canvas = document.getElementById('drawing-board');
const ctx = canvas.getContext('2d');
let isDrawing = false;
let undoStack = []; // ARRAY BARU UNTUK SIMPAN HISTORY CORETAN

function openDrawMode(mode) {
    drawMode = mode;
    document.getElementById('draw-title').innerText = mode === 'hiragana' ? 'Coret Hiragana ✍️' : 'Coret Katakana 🖍️';
    document.getElementById('draw-result-box').classList.add('hidden');
    switchView('draw-view');
    clearCanvas();
}

function clearCanvas() {
    ctx.fillStyle = "white";
    ctx.fillRect(0, 0, canvas.width, canvas.height);
    document.getElementById('draw-result-box').classList.add('hidden');
    undoStack = []; // Kosongkan riwayat kalau dihapus semua
}

// FUNGSI UNDO BARU!
function undoDraw() {
    if (undoStack.length > 0) {
        let lastState = undoStack.pop();
        ctx.putImageData(lastState, 0, 0);
    } else {
        clearCanvas(); // Kalau habis, bersihkan aja
    }
}

// LOGIKA MENGGAMBAR
function getCanvasCoords(e) {
    const rect = canvas.getBoundingClientRect();
    let clientX, clientY;
    
    if (e.touches && e.touches.length > 0) {
        clientX = e.touches[0].clientX;
        clientY = e.touches[0].clientY;
    } else if (e.changedTouches && e.changedTouches.length > 0) {
        clientX = e.changedTouches[0].clientX;
        clientY = e.changedTouches[0].clientY;
    } else {
        clientX = e.clientX;
        clientY = e.clientY;
    }

    const scaleX = canvas.width / rect.width;
    const scaleY = canvas.height / rect.height;

    return {
        x: (clientX - rect.left) * scaleX,
        y: (clientY - rect.top) * scaleY
    };
}

function startPosition(e) {
    // SIMPAN KONDISI KANVAS SEBELUM CORETAN BARU DIMULAI UNTUK UNDO
    undoStack.push(ctx.getImageData(0, 0, canvas.width, canvas.height));

    isDrawing = true;
    ctx.beginPath(); 
    const { x, y } = getCanvasCoords(e);
    ctx.moveTo(x, y);
    if (e.cancelable) e.preventDefault(); 
}

function endPosition() {
    isDrawing = false;
    ctx.beginPath(); 
}

function draw(e) {
    if (!isDrawing) return;
    
    const { x, y } = getCanvasCoords(e);

    ctx.lineWidth = 10; 
    ctx.lineCap = "round";
    ctx.lineJoin = "round";
    ctx.strokeStyle = "black";

    ctx.lineTo(x, y);
    ctx.stroke();
    ctx.beginPath();
    ctx.moveTo(x, y);
    
    if (e.cancelable) e.preventDefault(); 
}

canvas.addEventListener('mousedown', startPosition);
canvas.addEventListener('mousemove', draw);
canvas.addEventListener('mouseup', endPosition);
window.addEventListener('mouseup', endPosition);

canvas.addEventListener('touchstart', startPosition, {passive: false});
canvas.addEventListener('touchmove', draw, {passive: false});
canvas.addEventListener('touchend', endPosition);
canvas.addEventListener('touchcancel', endPosition);

// ==================== PROSES AI TESSERACT SUPER AKURAT ====================
async function checkDrawing() {
    const btnCheck = document.getElementById('btn-check-draw');
    const resultBox = document.getElementById('draw-result-box');
    const charResult = document.getElementById('draw-char-result');
    const feedbackText = document.getElementById('draw-feedback-text');

    btnCheck.innerText = "⏳ Lagi dibaca nih...";
    btnCheck.disabled = true;
    resultBox.classList.add('hidden');

    try {
        const tempCanvas = document.createElement('canvas');
        tempCanvas.width = 250;
        tempCanvas.height = 250;
        const tCtx = tempCanvas.getContext('2d');
        
        tCtx.fillStyle = "white";
        tCtx.fillRect(0, 0, tempCanvas.width, tempCanvas.height);
        tCtx.drawImage(canvas, 0, 0, canvas.width, canvas.height, 45, 45, 60, 60);

        const result = await Tesseract.recognize(tempCanvas, 'jpn', {
            tessedit_pageseg_mode: 10
        });
        
        const rawText = result.data.text.replace(/\s/g, ''); 
        const detectedChar = rawText.charAt(0);

        let validCharacters = [];
        let wrongCharacters = []; 
        let modeName = "";
        let wrongModeName = "";

        if (drawMode === 'hiragana') {
            validCharacters = [...questionBank.hiragana_basic, ...questionBank.hiragana_adv];
            wrongCharacters = [...questionBank.katakana_basic, ...questionBank.katakana_adv];
            modeName = "Hiragana";
            wrongModeName = "Katakana";
        } else {
            validCharacters = [...questionBank.katakana_basic, ...questionBank.katakana_adv];
            wrongCharacters = [...questionBank.hiragana_basic, ...questionBank.hiragana_adv];
            modeName = "Katakana";
            wrongModeName = "Hiragana";
        }

        const foundCorrect = validCharacters.find(item => item.q === detectedChar);
        const foundWrongMode = wrongCharacters.find(item => item.q === detectedChar);

        resultBox.classList.remove('hidden');
        charResult.innerText = detectedChar || "?";

        if (foundCorrect) {
            resultBox.className = "feedback-box alert-success";
            charResult.innerText = foundCorrect.q; 
            feedbackText.innerHTML = `Wihh keren! Ini huruf <strong>${foundCorrect.q} (${foundCorrect.correct})</strong> 🎉`;
            playJapaneseSound(foundCorrect.q);

        } else if (foundWrongMode) {
            resultBox.className = "feedback-box alert-danger";
            charResult.innerText = foundWrongMode.q; 
            feedbackText.innerHTML = `Eits! Itu kan huruf ${wrongModeName} <strong>${foundWrongMode.q} (${foundWrongMode.correct})</strong>. Kita lagi latihan ${modeName} lohh! 😂`;

        } else if (/[a-zA-Z0-9]/.test(detectedChar)) {
            resultBox.className = "feedback-box alert-danger";
            feedbackText.innerHTML = `Hmm kebacanya jadi huruf biasa "<strong>${detectedChar}</strong>" nih. Coba tulis lebih luwes lagi ya!`;

        } else if (detectedChar) {
            resultBox.className = "feedback-box alert-danger";
            feedbackText.innerHTML = `Kebaca jadi <strong>${detectedChar}</strong>. Hampir! Coba lagi yaa!`;

        } else {
            resultBox.className = "feedback-box alert-danger";
            charResult.innerText = "✖️";
            feedbackText.innerHTML = "Aduh ga kebaca nih 😅 Coba tulis lebih gede dan jelas ya!";
        }

    } catch (error) {
        console.error(error);
        alert("Gagal memproses gambar. Pastikan internetmu menyala ya!");
    } finally {
        btnCheck.innerText = "🔍 Cek Huruf";
        btnCheck.disabled = false;
    }
}

// ==================== FITUR SCRAMBLE (SUSUN KATA) ====================
let scrambleQuestions = [];
let currentScrambleIndex = 0;
let scrambleScore = 0;
let scrambleTargetObj = null;
let scrambleSelectedLetters = [];
let scrambleAvailableLetters = [];

function openScrambleMenu() {
    const allSentences = [...questionBank.hiragana_sent, ...questionBank.katakana_sent];
    scrambleQuestions = allSentences.sort(() => 0.5 - Math.random()).slice(0, 10);
    currentScrambleIndex = 0;
    scrambleScore = 0;
    userAnswers = []; // reuse for review
    switchView('scramble-view');
    renderScramble();
}

function renderScramble() {
    scrambleTargetObj = scrambleQuestions[currentScrambleIndex];
    scrambleSelectedLetters = [];
    
    // Some words might have spaces, we can remove them for the scramble or just treat them as chars.
    // Better to remove spaces to make it simpler, but for sentences it might be tricky.
    // Let's just use the raw characters (ignoring spaces if any, though Japanese usually has no spaces).
    const rawChars = scrambleTargetObj.q.replace(/\s/g, '').split('');
    scrambleAvailableLetters = [...rawChars].sort(() => 0.5 - Math.random());
    
    let progressPercent = (currentScrambleIndex / scrambleQuestions.length) * 100;
    document.getElementById('scramble-progress-fill').style.width = `${progressPercent}%`;
    document.getElementById('scramble-counter').innerText = `Soal ${currentScrambleIndex + 1} / ${scrambleQuestions.length}`;
    document.getElementById('scramble-hint-text').innerText = `💡 Arti: ${scrambleTargetObj.correct}`;
    
    const feedbackBox = document.getElementById('scramble-feedback-box');
    const nextBtn = document.getElementById('scramble-next-btn');
    feedbackBox.classList.add('hidden');
    feedbackBox.className = "feedback-box hidden";
    nextBtn.classList.add('hidden');

    updateScrambleBoard();
}

function updateScrambleBoard() {
    const ansArea = document.getElementById('scramble-answer-area');
    const letArea = document.getElementById('scramble-letters-area');
    
    ansArea.innerHTML = '';
    letArea.innerHTML = '';
    
    const rawChars = scrambleTargetObj.q.replace(/\s/g, '').split('');
    
    // Render Answer Slots
    for(let i=0; i<rawChars.length; i++) {
        const slot = document.createElement('div');
        slot.className = 'scramble-slot';
        if(scrambleSelectedLetters[i]) {
            slot.innerText = scrambleSelectedLetters[i].char;
            slot.style.borderBottomColor = 'var(--sakura)';
            slot.style.color = 'var(--sakura)';
        }
        ansArea.appendChild(slot);
    }
    
    // Render Available Letters
    scrambleAvailableLetters.forEach((item, index) => {
        const tile = document.createElement('div');
        tile.className = 'scramble-tile';
        tile.innerText = item;
        
        // If it's already selected, mark as used
        const isUsed = scrambleSelectedLetters.some(s => s.origIndex === index);
        if(isUsed) {
            tile.classList.add('used');
        } else {
            tile.onclick = () => selectScrambleLetter(item, index);
        }
        letArea.appendChild(tile);
    });
    
    // Auto check if fully filled
    if(scrambleSelectedLetters.length === rawChars.length) {
        checkScrambleAnswer();
    }
}

function selectScrambleLetter(char, index) {
    const rawChars = scrambleTargetObj.q.replace(/\s/g, '').split('');
    if(scrambleSelectedLetters.length < rawChars.length) {
        scrambleSelectedLetters.push({ char, origIndex: index });
        updateScrambleBoard();
    }
}

function undoScramble() {
    if(document.getElementById('scramble-next-btn').classList.contains('hidden') === false) return; // Prevent undo if already checked
    if(scrambleSelectedLetters.length > 0) {
        scrambleSelectedLetters.pop();
        updateScrambleBoard();
    }
}

function clearScramble() {
    if(document.getElementById('scramble-next-btn').classList.contains('hidden') === false) return;
    scrambleSelectedLetters = [];
    updateScrambleBoard();
}

function checkScrambleAnswer() {
    const userWord = scrambleSelectedLetters.map(s => s.char).join('');
    const correctWord = scrambleTargetObj.q.replace(/\s/g, '');
    const isCorrect = userWord === correctWord;
    
    const feedbackBox = document.getElementById('scramble-feedback-box');
    const feedbackText = document.getElementById('scramble-feedback-text');
    const ansArea = document.getElementById('scramble-answer-area');
    
    userAnswers.push({
        question: `Menyusun: ${scrambleTargetObj.correct}`, 
        userAnswer: userWord, 
        correctAnswer: correctWord, 
        isCorrect: isCorrect
    });
    
    playJapaneseSound(correctWord);

    if (isCorrect) {
        scrambleScore++;
        feedbackBox.className = "feedback-box alert-success";
        feedbackText.innerText = "Benar sekali! Keren! 🎉";
        ansArea.style.borderColor = "var(--teal)";
    } else {
        feedbackBox.className = "feedback-box alert-danger";
        feedbackText.innerText = `Kurang tepat sayang. Yang benar: ${correctWord}`;
        ansArea.style.borderColor = "var(--coral)";
        ansArea.style.animation = "wrongShake 0.5s ease";
    }
    
    feedbackBox.classList.remove('hidden');
    document.getElementById('scramble-next-btn').classList.remove('hidden');
}

function nextScramble() {
    document.getElementById('scramble-answer-area').style.borderColor = "var(--border)";
    document.getElementById('scramble-answer-area').style.animation = "none";
    currentScrambleIndex++;
    if (currentScrambleIndex < scrambleQuestions.length) {
        renderScramble();
    } else {
        endScramble();
    }
}

function endScramble() {
    switchView('result-view');
    document.getElementById('review-container').classList.add('hidden');
    let finalScore = Math.round((scrambleScore / scrambleQuestions.length) * 100);
    document.getElementById('final-score').innerText = finalScore;
    const msg = document.getElementById('score-message');
    if (finalScore >= 90) msg.innerText = "Wow! Susun katanya jago banget! 🧩💖";
    else if (finalScore >= 70) msg.innerText = "Wahh udah lumayan banget sayang! ✨";
    else msg.innerText = "Gak apa-apa, namanya juga belajar! Semangat terus ya! 💪";
}

// ==================== FITUR TEBAK SUARA (LISTENING) ====================
let listeningQuestions = [];
let currentListeningIndex = 0;
let listeningScore = 0;

function openListeningMenu() {
    const allBasic = [...questionBank.hiragana_basic, ...questionBank.katakana_basic];
    const allAdv = [...questionBank.hiragana_adv, ...questionBank.katakana_adv];
    const allSent = [...questionBank.hiragana_sent, ...questionBank.katakana_sent];
    const allPool = [...allBasic, ...allAdv, ...allSent];
    
    listeningQuestions = allPool.sort(() => 0.5 - Math.random()).slice(0, 15);
    currentListeningIndex = 0;
    listeningScore = 0;
    userAnswers = [];
    
    switchView('listening-view');
    renderListening();
}

function renderListening() {
    const qData = listeningQuestions[currentListeningIndex];
    
    let progressPercent = (currentListeningIndex / listeningQuestions.length) * 100;
    document.getElementById('listening-progress-fill').style.width = `${progressPercent}%`;
    document.getElementById('listening-counter').innerText = `Soal ${currentListeningIndex + 1} / ${listeningQuestions.length}`;
    
    const feedbackBox = document.getElementById('listening-feedback-box');
    const nextBtn = document.getElementById('listening-next-btn');
    const optionsContainer = document.querySelector('.listening-options');
    
    feedbackBox.classList.add('hidden');
    feedbackBox.className = "feedback-box hidden";
    nextBtn.classList.add('hidden');
    
    // Generate 4 options (1 correct, 3 random wrong)
    const allPool = [...questionBank.hiragana_basic, ...questionBank.katakana_basic, ...questionBank.hiragana_adv, ...questionBank.katakana_adv, ...questionBank.hiragana_sent, ...questionBank.katakana_sent];
    let wrongOptions = allPool.filter(item => item.q !== qData.q).sort(() => 0.5 - Math.random()).slice(0, 3);
    
    let options = [
        { text: qData.correct, q: qData.q, isCorrect: true },
        ...wrongOptions.map(item => ({ text: item.correct, q: item.q, isCorrect: false }))
    ].sort(() => 0.5 - Math.random());
    
    optionsContainer.innerHTML = '';
    options.forEach((opt, index) => {
        const btn = document.createElement('button');
        btn.className = "option-btn";
        btn.id = `listen-opt-${index}`;
        btn.innerText = opt.text;
        btn.onclick = () => selectListeningOption(index, opt);
        optionsContainer.appendChild(btn);
    });
    
    // Auto play sound when question appears
    setTimeout(() => {
        playCurrentListening();
    }, 500);
}

function playCurrentListening() {
    const qData = listeningQuestions[currentListeningIndex];
    playJapaneseSound(qData.q);
    const btn = document.getElementById('listen-replay-btn');
    btn.style.transform = 'scale(0.9)';
    setTimeout(() => { btn.style.transform = 'scale(1)'; }, 200);
}

function selectListeningOption(index, optObj) {
    const selectedBtn = document.getElementById(`listen-opt-${index}`);
    const qData = listeningQuestions[currentListeningIndex];
    const isCorrect = optObj.isCorrect;
    
    // Disable all options
    document.querySelectorAll('.listening-options .option-btn').forEach(btn => btn.disabled = true);
    
    userAnswers.push({
        question: `Suara: ${qData.q}`, 
        userAnswer: optObj.text, 
        correctAnswer: qData.correct, 
        isCorrect: isCorrect
    });
    
    const feedbackBox = document.getElementById('listening-feedback-box');
    const feedbackText = document.getElementById('listening-feedback-text');
    
    if (isCorrect) {
        selectedBtn.classList.add('correct');
        listeningScore++;
        feedbackBox.className = "feedback-box alert-success";
        feedbackText.innerText = `Hebat! Telingamu tajam banget sayang! 🎵`;
    } else {
        selectedBtn.classList.add('wrong');
        // Find correct button
        document.querySelectorAll('.listening-options .option-btn').forEach(btn => {
            if(btn.innerText === qData.correct) btn.classList.add('correct');
        });
        feedbackBox.className = "feedback-box alert-danger";
        feedbackText.innerText = `Salah tebak nih. Itu suara untuk: ${qData.correct} (${qData.q})`;
    }
    
    feedbackBox.classList.remove('hidden');
    document.getElementById('listening-next-btn').classList.remove('hidden');
}

function nextListening() {
    currentListeningIndex++;
    if (currentListeningIndex < listeningQuestions.length) {
        renderListening();
    } else {
        endListening();
    }
}

function endListening() {
    switchView('result-view');
    document.getElementById('review-container').classList.add('hidden');
    let finalScore = Math.round((listeningScore / listeningQuestions.length) * 100);
    document.getElementById('final-score').innerText = finalScore;
    const msg = document.getElementById('score-message');
    if (finalScore >= 90) msg.innerText = "Pendengaran super! Lulus ujian listening! 🎧💖";
    else if (finalScore >= 70) msg.innerText = "Not bad! Terus dengerin biar makin terbiasa! ✨";
    else msg.innerText = "Telinganya perlu dilatih lagi nih hihi. Semangat! 💪";
}

// ==================== FITUR TRANSLATOR ====================

let speechRec = null;
let isRecording = false;
let currentTransText = "";
let transDirection = 'id|ja';

function openTranslatorMenu() {
    switchView('translate-view');
    document.getElementById('trans-input').value = '';
    document.getElementById('trans-output-box').classList.add('hidden');
    
    // Init speech recognition if available
    if (!speechRec) {
        const SpeechRecognition = window.SpeechRecognition || window.webkitSpeechRecognition;
        if (SpeechRecognition) {
            speechRec = new SpeechRecognition();
            speechRec.lang = transDirection === 'id|ja' ? 'id-ID' : 'ja-JP';
            speechRec.interimResults = false;
            
            speechRec.onstart = () => {
                isRecording = true;
                document.getElementById('trans-mic-btn').classList.add('listening');
                document.getElementById('trans-input').placeholder = "Mendengarkan suaramu sayang... 💖";
            };
            
            speechRec.onresult = (event) => {
                const transcript = event.results[0][0].transcript;
                document.getElementById('trans-input').value = transcript;
                handleTranslate();
            };
            
            speechRec.onend = () => {
                isRecording = false;
                document.getElementById('trans-mic-btn').classList.remove('listening');
                document.getElementById('trans-input').placeholder = "Ketik kalimat atau pencet mic buat ngomong...";
            };
            
            speechRec.onerror = (event) => {
                console.error("Speech Rec Error: ", event.error);
                if(event.error === 'not-allowed') {
                    document.getElementById('mic-modal').classList.remove('hidden');
                }
            };
        }
    }
}

function toggleVoiceInput() {
    if (!speechRec) {
        alert("Yah sayang, browser kamu belum dukung fitur suara ini. Pake Google Chrome ya!");
        return;
    }
    
    if (isRecording) {
        speechRec.stop();
    } else {
        speechRec.start();
        
        if (!localStorage.getItem('mic_permission_seen')) {
            document.getElementById('mic-modal').classList.remove('hidden');
            localStorage.setItem('mic_permission_seen', 'true');
        }
    }
}

function closeMicModal() {
    document.getElementById('mic-modal').classList.add('hidden');
}

function swapLanguage() {
    const langFrom = document.getElementById('lang-from');
    const langTo = document.getElementById('lang-to');
    
    if (transDirection === 'id|ja') {
        transDirection = 'ja|id';
        langFrom.innerText = '🇯🇵 Jepang';
        langTo.innerText = '🇮🇩 Indo';
        if (speechRec) speechRec.lang = 'ja-JP';
    } else {
        transDirection = 'id|ja';
        langFrom.innerText = '🇮🇩 Indo';
        langTo.innerText = '🇯🇵 Jepang';
        if (speechRec) speechRec.lang = 'id-ID';
    }
    
    // Clear input/output when swapping
    document.getElementById('trans-input').value = '';
    document.getElementById('trans-output-box').classList.add('hidden');
}

async function handleTranslate() {
    const text = document.getElementById('trans-input').value.trim();
    if (!text) return;
    
    document.getElementById('trans-output-box').classList.add('hidden');
    document.getElementById('trans-loading').classList.remove('hidden');
    
    try {
        const response = await fetch(`https://api.mymemory.translated.net/get?q=${encodeURIComponent(text)}&langpair=${transDirection}`);
        const data = await response.json();
        
        if(data && data.responseData) {
            // MyMemory API kadangkala error nyumbang data jelek (karena disumbang publik).
            // Kalau terjemahannya persis sama dengan teks asli, kita cari alternatifnya.
            let rawText = data.responseData.translatedText || "";
            currentTransText = rawText.split('\n')[0].trim();
            
            const hasJapaneseChars = /[\u3040-\u309f\u30a0-\u30ff\u4e00-\u9faf]/;
            
            // Fallback logic
            if (transDirection === 'id|ja') {
                // If the translation doesn't have any Japanese characters (or is just echoing the Indonesian text)
                if (!hasJapaneseChars.test(currentTransText) || currentTransText.toLowerCase() === text.toLowerCase()) {
                    if (data.matches && data.matches.length > 0) {
                        for (let match of data.matches) {
                            let altText = (match.translation || "").split('\n')[0].trim();
                            if (hasJapaneseChars.test(altText)) {
                                currentTransText = altText;
                                break;
                            }
                        }
                    }
                }
            } else if (transDirection === 'ja|id') {
                // If translating to Indo, but the result still has Japanese characters
                if (hasJapaneseChars.test(currentTransText) || currentTransText === text) {
                    if (data.matches && data.matches.length > 0) {
                        for (let match of data.matches) {
                            let altText = (match.translation || "").split('\n')[0].trim();
                            if (!hasJapaneseChars.test(altText) && altText !== text) {
                                currentTransText = altText;
                                break;
                            }
                        }
                    }
                }
            }
            
            document.getElementById('trans-jp').innerText = currentTransText;
            
            if (transDirection === 'ja|id') {
                document.getElementById('trans-romaji').innerText = "Artinya kayak gitu sayang! ✨";
            } else {
                document.getElementById('trans-romaji').innerText = "Tinggal pencet tombol buat dengerin! 🔊";
            }
            
            document.getElementById('trans-loading').classList.add('hidden');
            document.getElementById('trans-output-box').classList.remove('hidden');
            
            initScrollReveal();
        }
    } catch (err) {
        console.error(err);
        alert("Duh koneksi internetnya putus nih sayang, gagal terjemahin.");
        document.getElementById('trans-loading').classList.add('hidden');
    }
}

function playTranslationSound() {
    if (currentTransText) {
        if (transDirection === 'ja|id') {
            // Play Indonesian voice
            let msg = new SpeechSynthesisUtterance(currentTransText);
            msg.lang = 'id-ID';
            msg.pitch = 1.2;
            msg.rate = 0.9;
            window.speechSynthesis.speak(msg);
        } else {
            // Play Japanese voice
            playJapaneseSound(currentTransText);
        }
    }
}

function copyTranslation() {
    if (currentTransText) {
        navigator.clipboard.writeText(currentTransText).then(() => {
            const copyBtn = document.querySelector('.btn-copy-trans');
            const originalHTML = copyBtn.innerHTML;
            copyBtn.innerHTML = "✅ Tersalin!";
            setTimeout(() => {
                copyBtn.innerHTML = originalHTML;
            }, 2000);
        });
    }
}

// ==================== FITUR MATCH GAME (MEMORY MATCH) ====================
let matchCards = [];
let hasFlippedCard = false;
let lockBoard = false;
let firstCard, secondCard;
let matchedPairs = 0;
const totalPairs = 6; // 12 cards total

function openMatchGame() {
    switchView('match-view');
    document.getElementById('match-win-box').classList.add('hidden');
    document.getElementById('match-counter').innerText = `Cocok: 0 / ${totalPairs}`;
    
    // Reset state
    hasFlippedCard = false;
    lockBoard = false;
    firstCard = null;
    secondCard = null;
    matchedPairs = 0;
    
    // Ambil 6 pasang acak dari hiragana_basic
    const bank = [...questionBank['hiragana_basic']];
    // Shuffle array
    bank.sort(() => 0.5 - Math.random());
    const selectedPairs = bank.slice(0, totalPairs);
    
    matchCards = [];
    selectedPairs.forEach(item => {
        // Buat 2 kartu: satu Jepang, satu Romaji
        matchCards.push({ id: item.q, type: 'jp', text: item.q, sub: 'Huruf', matchId: item.q });
        matchCards.push({ id: item.q + '_romaji', type: 'romaji', text: item.correct, sub: 'Romaji', matchId: item.q });
    });
    
    // Shuffle 12 kartu
    matchCards.sort(() => 0.5 - Math.random());
    
    renderMatchCards();
}

function renderMatchCards() {
    const grid = document.getElementById('memory-grid');
    grid.innerHTML = '';
    
    matchCards.forEach((card, index) => {
        const cardEl = document.createElement('div');
        cardEl.className = 'memory-card sr-up';
        cardEl.style.setProperty('--sr-delay', `${(index % 12) * 0.05}s`);
        cardEl.dataset.matchId = card.matchId;
        
        cardEl.innerHTML = `
            <div class="memory-card-inner">
                <div class="memory-card-front"></div>
                <div class="memory-card-back">
                    <span class="card-text">${card.text}</span>
                    <span class="card-sub">${card.sub}</span>
                </div>
            </div>
        `;
        
        cardEl.addEventListener('click', () => flipCard(cardEl));
        grid.appendChild(cardEl);
    });
    
    initScrollReveal();
}

function flipCard(cardEl) {
    if (lockBoard) return;
    if (cardEl === firstCard) return;
    if (cardEl.classList.contains('matched')) return;
    
    cardEl.classList.add('flipped');
    
    // Play flip sound (optional, we can just play tiny pop)
    let audio = new Audio('data:audio/wav;base64,UklGRigAAABXQVZFZm10IBIAAAABAAEARKwAAIhYAQACABAAAABkYXRhAgAAAAEA'); 
    audio.play().catch(e => {});
    
    if (!hasFlippedCard) {
        hasFlippedCard = true;
        firstCard = cardEl;
        return;
    }
    
    secondCard = cardEl;
    checkForMatch();
}

function checkForMatch() {
    let isMatch = firstCard.dataset.matchId === secondCard.dataset.matchId;
    
    if (isMatch) {
        disableCards();
        matchedPairs++;
        document.getElementById('match-counter').innerText = `Cocok: ${matchedPairs} / ${totalPairs}`;
        
        // Play correct sound (japanese TTS)
        playJapaneseSound(firstCard.dataset.matchId);
        
        if (matchedPairs === totalPairs) {
            setTimeout(() => {
                document.getElementById('match-win-box').classList.remove('hidden');
            }, 500);
        }
    } else {
        unflipCards();
    }
}

function disableCards() {
    firstCard.classList.add('matched');
    secondCard.classList.add('matched');
    resetBoard();
}

function unflipCards() {
    lockBoard = true;
    
    firstCard.classList.add('wrong');
    secondCard.classList.add('wrong');
    
    setTimeout(() => {
        firstCard.classList.remove('flipped', 'wrong');
        secondCard.classList.remove('flipped', 'wrong');
        resetBoard();
    }, 1000);
}

function resetBoard() {
    [hasFlippedCard, lockBoard] = [false, false];
    [firstCard, secondCard] = [null, null];
}

// ==================== FITUR DARK MODE ====================

function toggleTheme() {
    const body = document.body;
    const themeBtn = document.getElementById('theme-btn');
    body.classList.toggle('dark-mode');
    if (body.classList.contains('dark-mode')) {
        themeBtn.innerHTML = '<i class="fa-solid fa-sun"></i>';
    } else {
        themeBtn.innerHTML = '<i class="fa-solid fa-moon"></i>';
    }
}

// ==================== SCROLL REVEAL ANIMATIONS ====================
const scrollObserver = new IntersectionObserver((entries) => {
    entries.forEach(entry => {
        if (entry.isIntersecting) {
            entry.target.classList.add('visible');
            // Stop observing after reveal (one-time animation)
            scrollObserver.unobserve(entry.target);
        }
    });
}, {
    threshold: 0.08,
    rootMargin: '0px 0px -40px 0px'
});

function initScrollReveal() {
    document.querySelectorAll('[class*="sr-"]:not(.visible)').forEach(el => {
        scrollObserver.observe(el);
    });
}

// Run on page load for any static sr-* elements
document.addEventListener('DOMContentLoaded', initScrollReveal);