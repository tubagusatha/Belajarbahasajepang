// ============================================
// NIHONGO KUISU - 15 TEMA CERITA LATIHAN PERCAKAPAN
// Percakapan & Opsi: 100% Bahasa Jepang Murni
// Narasi Kegiatan: Bahasa Indonesia (Teks Abu-abu)
// Total 15 Tema x 10 Soal = 150 Percakapan Interaktif
// ============================================

const storyThemes = [
    {
        "id": "home",
        "title": "Pulang ke Rumah",
        "themeBadge": "🏠 Tema 1: Pulang ke Rumah",
        "avatar": "🌸",
        "steps": [
            {
                "narration": "Abang sedang membuka pintu rumah setelah seharian lelah beraktivitas...",
                "characterName": "Ayang Laura",
                "characterSpeech": "おかえりなさい！つかれたでしょう？",
                "options": [
                    {
                        "jp": "ただいま！ちょっとつかれたよ。",
                        "correct": true
                    },
                    {
                        "jp": "おはようございます！",
                        "correct": false
                    },
                    {
                        "jp": "さようなら、またあした。",
                        "correct": false
                    },
                    {
                        "jp": "はじめまして、よろしく。",
                        "correct": false
                    }
                ]
            },
            {
                "narration": "Laura sedang membawakan sandal rumah berbulu halus ke dekat pintu...",
                "characterName": "Ayang Laura",
                "characterSpeech": "スリッパをどうぞ！あし、いたくない？",
                "options": [
                    {
                        "jp": "ありがとう！だいじょうぶだよ。",
                        "correct": true
                    },
                    {
                        "jp": "いいえ、たべません。",
                        "correct": false
                    },
                    {
                        "jp": "あめがふっています。",
                        "correct": false
                    },
                    {
                        "jp": "おやすみなさい。",
                        "correct": false
                    }
                ]
            },
            {
                "narration": "Laura sedang mengambil jaket Abang untuk digantung di lemari...",
                "characterName": "Ayang Laura",
                "characterSpeech": "うわぎをあずかるね。おふろにする？それともごはん？",
                "options": [
                    {
                        "jp": "まず、おふろにはいりたいな！",
                        "correct": true
                    },
                    {
                        "jp": "わたしはがくせいです。",
                        "correct": false
                    },
                    {
                        "jp": "きのうねました。",
                        "correct": false
                    },
                    {
                        "jp": "ここはえきです。",
                        "correct": false
                    }
                ]
            },
            {
                "narration": "Abang selesai mandi air hangat dan sedang duduk santai di sofa...",
                "characterName": "Ayang Laura",
                "characterSpeech": "おふろ、きもちよかった？おみずをのむ？",
                "options": [
                    {
                        "jp": "うん、すごくきもちよかった！おみずちょうだい。",
                        "correct": true
                    },
                    {
                        "jp": "さようなら、またね。",
                        "correct": false
                    },
                    {
                        "jp": "あたまがいたいです。",
                        "correct": false
                    },
                    {
                        "jp": "これは本です。",
                        "correct": false
                    }
                ]
            },
            {
                "narration": "Aroma lezat sedang tercium harum dari arah dapur...",
                "characterName": "Ayang Laura",
                "characterSpeech": "きょうはAbangのすきなカレーをつくったよ！たべる？",
                "options": [
                    {
                        "jp": "わあ、カレー！すごくたべたい！",
                        "correct": true
                    },
                    {
                        "jp": "いいえ、いきません。",
                        "correct": false
                    },
                    {
                        "jp": "いまねています。",
                        "correct": false
                    },
                    {
                        "jp": "おはようございます。",
                        "correct": false
                    }
                ]
            },
            {
                "narration": "Abang sedang duduk di depan piring nasi kari hangat...",
                "characterName": "Ayang Laura",
                "characterSpeech": "さあ、さめないうちにめしあがれ！",
                "options": [
                    {
                        "jp": "おいしそう！いただきます。",
                        "correct": true
                    },
                    {
                        "jp": "ごめんなさい、さようなら。",
                        "correct": false
                    },
                    {
                        "jp": "おやすみなさい。",
                        "correct": false
                    },
                    {
                        "jp": "はじめまして。",
                        "correct": false
                    }
                ]
            },
            {
                "narration": "Laura sedang menatap penasaran saat Abang mencicipi suapan pertama...",
                "characterName": "Ayang Laura",
                "characterSpeech": "どう？からくない？おいしい？",
                "options": [
                    {
                        "jp": "とてもおいしいよ！さいこうだね。",
                        "correct": true
                    },
                    {
                        "jp": "これはえんぴつです。",
                        "correct": false
                    },
                    {
                        "jp": "わたしはねこです。",
                        "correct": false
                    },
                    {
                        "jp": "きのうたべました。",
                        "correct": false
                    }
                ]
            },
            {
                "narration": "Abang sudah menandaskan semua makanan di atas piring...",
                "characterName": "Ayang Laura",
                "characterSpeech": "わあ、きれいにぜんぶたべてくれたね！うれしい！",
                "options": [
                    {
                        "jp": "おなかいっぱい！ごちそうさまでした。",
                        "correct": true
                    },
                    {
                        "jp": "ただいま。",
                        "correct": false
                    },
                    {
                        "jp": "いってらっしゃい。",
                        "correct": false
                    },
                    {
                        "jp": "こんにちは。",
                        "correct": false
                    }
                ]
            },
            {
                "narration": "Laura sedang menyalakan televisi untuk menonton anime santai...",
                "characterName": "Ayang Laura",
                "characterSpeech": "いっしょにアニメでもみながらゆっくりしよう？",
                "options": [
                    {
                        "jp": "いいね！いっしょにみよう。",
                        "correct": true
                    },
                    {
                        "jp": "いいえ、がっこうです。",
                        "correct": false
                    },
                    {
                        "jp": "くるまをうんてんします。",
                        "correct": false
                    },
                    {
                        "jp": "さようなら。",
                        "correct": false
                    }
                ]
            },
            {
                "narration": "Malam sudah larut dan lampu ruang tengah mulai dimatikan...",
                "characterName": "Ayang Laura",
                "characterSpeech": "きょうもいちにちありがとう。そろそろねようか？",
                "options": [
                    {
                        "jp": "うん、おやすみなさい。いいゆめみてね！",
                        "correct": true
                    },
                    {
                        "jp": "おはようございます。",
                        "correct": false
                    },
                    {
                        "jp": "いただきます。",
                        "correct": false
                    },
                    {
                        "jp": "はじめまして。",
                        "correct": false
                    }
                ]
            }
        ]
    },
    {
        "id": "car",
        "title": "Naik Mobil Jalan-Jalan",
        "themeBadge": "🚗 Tema 2: Naik Mobil & Drive-thru",
        "avatar": "🚘",
        "steps": [
            {
                "narration": "Abang sedang membuka pintu mobil dan mempersilakan Laura masuk...",
                "characterName": "Ayang Laura",
                "characterSpeech": "きょうはどこにドライブにつれていってくれるの？",
                "options": [
                    {
                        "jp": "うみまでドライブにいこう！",
                        "correct": true
                    },
                    {
                        "jp": "わたしはペンです。",
                        "correct": false
                    },
                    {
                        "jp": "きのうはおよぎました。",
                        "correct": false
                    },
                    {
                        "jp": "さようなら。",
                        "correct": false
                    }
                ]
            },
            {
                "narration": "Abang sedang menyalakan mesin mobil dan memasang sabuk pengaman...",
                "characterName": "Ayang Laura",
                "characterSpeech": "シートベルトをしめたよ！じゅんびオッケー？",
                "options": [
                    {
                        "jp": "うん、ばっちり！しゅっぱつしよう。",
                        "correct": true
                    },
                    {
                        "jp": "いいえ、たべません。",
                        "correct": false
                    },
                    {
                        "jp": "おやすみなさい。",
                        "correct": false
                    },
                    {
                        "jp": "こんにちは。",
                        "correct": false
                    }
                ]
            },
            {
                "narration": "Mobil sedang melaju di jalan tol dan suasana agak hening...",
                "characterName": "Ayang Laura",
                "characterSpeech": "ちょっとしずかだね。おんがくをかけてもいい？",
                "options": [
                    {
                        "jp": "もちろん！すきなきょくをかけて。",
                        "correct": true
                    },
                    {
                        "jp": "あめがふっています。",
                        "correct": false
                    },
                    {
                        "jp": "あたまがいたいです。",
                        "correct": false
                    },
                    {
                        "jp": "さようなら。",
                        "correct": false
                    }
                ]
            },
            {
                "narration": "Abang sedang menyetir dan tiba di lampu merah pertigaan jalan...",
                "characterName": "Ayang Laura",
                "characterSpeech": "つぎのしんごう、みぎにまがる？それともひだり？",
                "options": [
                    {
                        "jp": "みぎにまがってね！",
                        "correct": true
                    },
                    {
                        "jp": "わたしはがくせいです。",
                        "correct": false
                    },
                    {
                        "jp": "ごちそうさまでした。",
                        "correct": false
                    },
                    {
                        "jp": "はじめまして。",
                        "correct": false
                    }
                ]
            },
            {
                "narration": "Laura sedang melihat ke luar jendela sambil memegang perutnya...",
                "characterName": "Ayang Laura",
                "characterSpeech": "ちょっとおなかがすいてきちゃったな…",
                "options": [
                    {
                        "jp": "ドライブスルーでハンバーガーをかおうか？",
                        "correct": true
                    },
                    {
                        "jp": "さようなら、ともだち。",
                        "correct": false
                    },
                    {
                        "jp": "あしたはねます。",
                        "correct": false
                    },
                    {
                        "jp": "これはつくえです。",
                        "correct": false
                    }
                ]
            },
            {
                "narration": "Mobil sedang mengantre di depan speaker pemesanan drive-thru...",
                "characterName": "Ayang Laura",
                "characterSpeech": "なにをたのむ？ポテトもたべる？",
                "options": [
                    {
                        "jp": "チーズバーガーとポテトをおねがい！",
                        "correct": true
                    },
                    {
                        "jp": "いいえ、およぎます。",
                        "correct": false
                    },
                    {
                        "jp": "わたしはせんせいです。",
                        "correct": false
                    },
                    {
                        "jp": "おやすみなさい。",
                        "correct": false
                    }
                ]
            },
            {
                "narration": "Pelayan drive-thru menyerahkan kantong makanan cepat saji yang hangat...",
                "characterName": "Ayang Laura",
                "characterSpeech": "はい、どうぞ！ジュースはなににする？",
                "options": [
                    {
                        "jp": "つめたいコーラにしてね。",
                        "correct": true
                    },
                    {
                        "jp": "きのうはいきました。",
                        "correct": false
                    },
                    {
                        "jp": "さようなら。",
                        "correct": false
                    },
                    {
                        "jp": "これはくるまです。",
                        "correct": false
                    }
                ]
            },
            {
                "narration": "Mobil sedang menepi di tepi pantai dengan pemandangan matahari terbenam...",
                "characterName": "Ayang Laura",
                "characterSpeech": "みて！ゆうひがすごくきれいだよ！",
                "options": [
                    {
                        "jp": "うわあ、ほんとうにきれいだね！",
                        "correct": true
                    },
                    {
                        "jp": "あさごはんをたべます。",
                        "correct": false
                    },
                    {
                        "jp": "あたまがいたいです。",
                        "correct": false
                    },
                    {
                        "jp": "ただいま。",
                        "correct": false
                    }
                ]
            },
            {
                "narration": "Angin pantai bertiup sepoi-sepoi dan Laura merapatkan jaketnya...",
                "characterName": "Ayang Laura",
                "characterSpeech": "ちょっとかぜがつめたいね。さむくない？",
                "options": [
                    {
                        "jp": "だいじょうぶだよ。あたたかくしてね。",
                        "correct": true
                    },
                    {
                        "jp": "さようなら。",
                        "correct": false
                    },
                    {
                        "jp": "わたしはねこです。",
                        "correct": false
                    },
                    {
                        "jp": "いただきます。",
                        "correct": false
                    }
                ]
            },
            {
                "narration": "Langit mulai gelap bertabur bintang dan Abang bersiap pulang...",
                "characterName": "Ayang Laura",
                "characterSpeech": "きょうのドライブ、すごくたのしかった！またいこうね？",
                "options": [
                    {
                        "jp": "うん、またこんどいっしょにいこうね！",
                        "correct": true
                    },
                    {
                        "jp": "おはようございます。",
                        "correct": false
                    },
                    {
                        "jp": "いいえ、ちがいます。",
                        "correct": false
                    },
                    {
                        "jp": "おやすみ。",
                        "correct": false
                    }
                ]
            }
        ]
    },
    {
        "id": "konbini",
        "title": "Belanja di Konbini",
        "themeBadge": "🏪 Tema 3: Belanja di Konbini",
        "avatar": "🏪",
        "steps": [
            {
                "narration": "Ayang sedang berjalan santai masuk ke dalam pintu otomatis konbini...",
                "characterName": "Tenin (Kasir)",
                "characterSpeech": "いらっしゃいませ！こんばんは！",
                "options": [
                    {
                        "jp": "こんばんは！おじゃまします。",
                        "correct": true
                    },
                    {
                        "jp": "さようなら！",
                        "correct": false
                    },
                    {
                        "jp": "おやすみなさい。",
                        "correct": false
                    },
                    {
                        "jp": "いただきまーす！",
                        "correct": false
                    }
                ]
            },
            {
                "narration": "Ayang sedang mencari rak makanan di sudut toko...",
                "characterName": "Tenin (Kasir)",
                "characterSpeech": "なにかおさがしですか？おてつだいしましょうか？",
                "options": [
                    {
                        "jp": "しゃけのおにぎりはどこにありますか？",
                        "correct": true
                    },
                    {
                        "jp": "わたしはがくせいです。",
                        "correct": false
                    },
                    {
                        "jp": "あたまがいたいです。",
                        "correct": false
                    },
                    {
                        "jp": "きのうねました。",
                        "correct": false
                    }
                ]
            },
            {
                "narration": "Kasir sedang menunjukkan rak bagian tengah...",
                "characterName": "Tenin (Kasir)",
                "characterSpeech": "おにぎりコーナーはこちらのまんなかになります！",
                "options": [
                    {
                        "jp": "ありがとうございます！みてみます。",
                        "correct": true
                    },
                    {
                        "jp": "ごめんなさい、さようなら。",
                        "correct": false
                    },
                    {
                        "jp": "おやすみ。",
                        "correct": false
                    },
                    {
                        "jp": "ただいま。",
                        "correct": false
                    }
                ]
            },
            {
                "narration": "Ayang sedang memilih minuman di dalam kulkas kaca...",
                "characterName": "Ayang Laura",
                "characterSpeech": "おちゃとミルクティー、どっちがいいとおもう？",
                "options": [
                    {
                        "jp": "あまいミルクティーがいいとおもうな！",
                        "correct": true
                    },
                    {
                        "jp": "これはくるまです。",
                        "correct": false
                    },
                    {
                        "jp": "あめがふります。",
                        "correct": false
                    },
                    {
                        "jp": "はじめまして。",
                        "correct": false
                    }
                ]
            },
            {
                "narration": "Ayang sedang menaruh semua belanjaan di atas meja kasir...",
                "characterName": "Tenin (Kasir)",
                "characterSpeech": "おべんとうはあたためますか？",
                "options": [
                    {
                        "jp": "はい、おねがいします！",
                        "correct": true
                    },
                    {
                        "jp": "いいえ、がくせいです。",
                        "correct": false
                    },
                    {
                        "jp": "おやすみなさい。",
                        "correct": false
                    },
                    {
                        "jp": "さようなら。",
                        "correct": false
                    }
                ]
            },
            {
                "narration": "Kasir sedang mengambil kantong plastik belanjaan...",
                "characterName": "Tenin (Kasir)",
                "characterSpeech": "レジぶくろはいかがなさいますか？",
                "options": [
                    {
                        "jp": "エコバッグがあるので、けっこうです。",
                        "correct": true
                    },
                    {
                        "jp": "いただきます！",
                        "correct": false
                    },
                    {
                        "jp": "あしたはいきます。",
                        "correct": false
                    },
                    {
                        "jp": "とてもあついです。",
                        "correct": false
                    }
                ]
            },
            {
                "narration": "Kasir sedang menyiapkan peralatan makan di kantong...",
                "characterName": "Tenin (Kasir)",
                "characterSpeech": "おはしとスプーンはなんぼんおつけしますか？",
                "options": [
                    {
                        "jp": "おはしをにほんおねがいします。",
                        "correct": true
                    },
                    {
                        "jp": "わたしはねこです。",
                        "correct": false
                    },
                    {
                        "jp": "きのうはおよぎました。",
                        "correct": false
                    },
                    {
                        "jp": "さようなら。",
                        "correct": false
                    }
                ]
            },
            {
                "narration": "Kasir sedang menyebutkan total biaya belanja...",
                "characterName": "Tenin (Kasir)",
                "characterSpeech": "ぜんぶで８５０えんになります。おしはらいは？",
                "options": [
                    {
                        "jp": "スマホのQRコードでおねがいします。",
                        "correct": true
                    },
                    {
                        "jp": "ごめんなさい、ねます。",
                        "correct": false
                    },
                    {
                        "jp": "おはようございます。",
                        "correct": false
                    },
                    {
                        "jp": "これはペンです。",
                        "correct": false
                    }
                ]
            },
            {
                "narration": "Kasir menyerahkan struk pembayaran dan barang belanjaan...",
                "characterName": "Tenin (Kasir)",
                "characterSpeech": "ありがとうございました！またおこしくださいませ！",
                "options": [
                    {
                        "jp": "どうもありがとう！",
                        "correct": true
                    },
                    {
                        "jp": "いただきます。",
                        "correct": false
                    },
                    {
                        "jp": "はじめまして。",
                        "correct": false
                    },
                    {
                        "jp": "おやすみ。",
                        "correct": false
                    }
                ]
            },
            {
                "narration": "Ayang dan Abang sedang berjalan keluar sambil memegang cemilan...",
                "characterName": "Ayang Laura",
                "characterSpeech": "はやくおうちに帰ってたべよう！",
                "options": [
                    {
                        "jp": "うん！はやくかえろうね。",
                        "correct": true
                    },
                    {
                        "jp": "いいえ、いきません。",
                        "correct": false
                    },
                    {
                        "jp": "あたまがいたいです。",
                        "correct": false
                    },
                    {
                        "jp": "おはよう。",
                        "correct": false
                    }
                ]
            }
        ]
    },
    {
        "id": "ramen",
        "title": "Makan di Kedai Ramen",
        "themeBadge": "🍜 Tema 4: Restoran Ramen",
        "avatar": "👨‍🍳",
        "steps": [
            {
                "narration": "Abang sedang membuka tirai noren kedai ramen legendaris...",
                "characterName": "Tenin (Pelayan)",
                "characterSpeech": "いらっしゃい！なんめいさまでしょうか？",
                "options": [
                    {
                        "jp": "ふたりです！あいてますか？",
                        "correct": true
                    },
                    {
                        "jp": "さようなら！",
                        "correct": false
                    },
                    {
                        "jp": "ごちそうさまでした。",
                        "correct": false
                    },
                    {
                        "jp": "おやすみなさい。",
                        "correct": false
                    }
                ]
            },
            {
                "narration": "Pelayan mengantar Abang dan Laura ke kursi meja kayu...",
                "characterName": "Tenin (Pelayan)",
                "characterSpeech": "こちらのテーブルせきへどうぞ！",
                "options": [
                    {
                        "jp": "ありがとうございます！すわりますね。",
                        "correct": true
                    },
                    {
                        "jp": "あめがふります。",
                        "correct": false
                    },
                    {
                        "jp": "わたしはせんせいです。",
                        "correct": false
                    },
                    {
                        "jp": "はじめまして。",
                        "correct": false
                    }
                ]
            },
            {
                "narration": "Pelayan sedang meletakkan buku menu ramen di meja...",
                "characterName": "Tenin (Pelayan)",
                "characterSpeech": "ご注文はおきまりになりましたか？",
                "options": [
                    {
                        "jp": "しょうゆラーメンふたつとおねがいします！",
                        "correct": true
                    },
                    {
                        "jp": "さようなら、またね。",
                        "correct": false
                    },
                    {
                        "jp": "いまはおきています。",
                        "correct": false
                    },
                    {
                        "jp": "あたまがいたいです。",
                        "correct": false
                    }
                ]
            },
            {
                "narration": "Pelayan sedang mencatat preferensi kekenyalan mie...",
                "characterName": "Tenin (Pelayan)",
                "characterSpeech": "めんのかたさはどうなさいますか？",
                "options": [
                    {
                        "jp": "かためでおねがいします！",
                        "correct": true
                    },
                    {
                        "jp": "わたしはくるまです。",
                        "correct": false
                    },
                    {
                        "jp": "おやすみ。",
                        "correct": false
                    },
                    {
                        "jp": "きのうねました。",
                        "correct": false
                    }
                ]
            },
            {
                "narration": "Pelayan sedang menawarkan menu tambahan pendamping...",
                "characterName": "Tenin (Pelayan)",
                "characterSpeech": "ギョーザもいかがでしょうか？できたてですよ！",
                "options": [
                    {
                        "jp": "じゃあ、ギョーザもひとつください！",
                        "correct": true
                    },
                    {
                        "jp": "いいえ、およぎます。",
                        "correct": false
                    },
                    {
                        "jp": "さようなら。",
                        "correct": false
                    },
                    {
                        "jp": "これはえんぴつです。",
                        "correct": false
                    }
                ]
            },
            {
                "narration": "Mangkuk ramen berkuah harum baru saja diletakkan di hadapan Abang...",
                "characterName": "Tenin (Pelayan)",
                "characterSpeech": "おまたせしました！あついのでおきをつけてどうぞ！",
                "options": [
                    {
                        "jp": "わあ、すごくおいしそう！いただきます。",
                        "correct": true
                    },
                    {
                        "jp": "おやすみなさい。",
                        "correct": false
                    },
                    {
                        "jp": "はじめまして、ローラです。",
                        "correct": false
                    },
                    {
                        "jp": "わたしはせんせいです。",
                        "correct": false
                    }
                ]
            },
            {
                "narration": "Laura sedang meniup kuah ramen yang masih panas mengepul...",
                "characterName": "Ayang Laura",
                "characterSpeech": "スープがすごくおいしい！Abangのもおいしい？",
                "options": [
                    {
                        "jp": "うん！ダシがきいててすごくおいしいよ。",
                        "correct": true
                    },
                    {
                        "jp": "いいえ、たべません。",
                        "correct": false
                    },
                    {
                        "jp": "あしたはあめです。",
                        "correct": false
                    },
                    {
                        "jp": "さようなら。",
                        "correct": false
                    }
                ]
            },
            {
                "narration": "Abang sedang merasa haus setelah memakan kuah yang gurih...",
                "characterName": "Tenin (Pelayan)",
                "characterSpeech": "おひやのおかわりはいかがですか？",
                "options": [
                    {
                        "jp": "はい、おみずをおねがいします！",
                        "correct": true
                    },
                    {
                        "jp": "ただいま。",
                        "correct": false
                    },
                    {
                        "jp": "わたしは日本人です。",
                        "correct": false
                    },
                    {
                        "jp": "おやすみなさい。",
                        "correct": false
                    }
                ]
            },
            {
                "narration": "Mangkuk ramen dan piring gyōza sudah kosong bersih...",
                "characterName": "Ayang Laura",
                "characterSpeech": "おなかいっぱい！おいしかったね！",
                "options": [
                    {
                        "jp": "ごちそうさまでした！大満足だね。",
                        "correct": true
                    },
                    {
                        "jp": "おはようございます。",
                        "correct": false
                    },
                    {
                        "jp": "これは本です。",
                        "correct": false
                    },
                    {
                        "jp": "はじめまして。",
                        "correct": false
                    }
                ]
            },
            {
                "narration": "Abang sedang berjalan ke arah kasir di dekat pintu keluar...",
                "characterName": "Tenin (Pelayan)",
                "characterSpeech": "おかいけいは２０００えんです。毎度ありがとうございます！",
                "options": [
                    {
                        "jp": "ごちそうさまでした！またきますね。",
                        "correct": true
                    },
                    {
                        "jp": "おやすみなさい。",
                        "correct": false
                    },
                    {
                        "jp": "あたまがいたいです。",
                        "correct": false
                    },
                    {
                        "jp": "きのうたべました。",
                        "correct": false
                    }
                ]
            }
        ]
    },
    {
        "id": "school",
        "title": "Hari Pertama di Kelas",
        "themeBadge": "🏫 Tema 5: Kelas Bahasa Jepang",
        "avatar": "👩‍🏫",
        "steps": [
            {
                "narration": "Ayang sedang berdiri di depan kelas untuk perkenalan siswa baru...",
                "characterName": "Sensei (Guru)",
                "characterSpeech": "みなさん、あたらしいたいいんです。じこしょうかいをおねがいします！",
                "options": [
                    {
                        "jp": "はじめまして、ローラです！よろしくおねがいします。",
                        "correct": true
                    },
                    {
                        "jp": "さようなら、またこんど。",
                        "correct": false
                    },
                    {
                        "jp": "ばんごはんをたべます。",
                        "correct": false
                    },
                    {
                        "jp": "おやすみなさい。",
                        "correct": false
                    }
                ]
            },
            {
                "narration": "Guru sedang mempersilakan Ayang duduk di kursi kosong baris depan...",
                "characterName": "Sensei (Guru)",
                "characterSpeech": "あちらのまどがわのせきへどうぞ！",
                "options": [
                    {
                        "jp": "はい、ありがとうございます！",
                        "correct": true
                    },
                    {
                        "jp": "いいえ、ねます。",
                        "correct": false
                    },
                    {
                        "jp": "さようなら。",
                        "correct": false
                    },
                    {
                        "jp": "ただいま。",
                        "correct": false
                    }
                ]
            },
            {
                "narration": "Teman sekelas di sebelah sedang menyapa sambil tersenyum manis...",
                "characterName": "Teman Sekelas",
                "characterSpeech": "よろしくね！どこからきたの？",
                "options": [
                    {
                        "jp": "インドネシアからきました！よろしくね。",
                        "correct": true
                    },
                    {
                        "jp": "これはペンです。",
                        "correct": false
                    },
                    {
                        "jp": "あめがふっています。",
                        "correct": false
                    },
                    {
                        "jp": "おやすみなさい。",
                        "correct": false
                    }
                ]
            },
            {
                "narration": "Guru sedang menuliskan materi huruf di papan tulis putih...",
                "characterName": "Sensei (Guru)",
                "characterSpeech": "きょうはひらがなのべんきょうをします。きょうかしょをあけてください。",
                "options": [
                    {
                        "jp": "はい、なんページですか？",
                        "correct": true
                    },
                    {
                        "jp": "いただきます！",
                        "correct": false
                    },
                    {
                        "jp": "あしたねます。",
                        "correct": false
                    },
                    {
                        "jp": "ごちそうさまでした。",
                        "correct": false
                    }
                ]
            },
            {
                "narration": "Guru sedang membacakan contoh pelafalan huruf di papan tulis...",
                "characterName": "Sensei (Guru)",
                "characterSpeech": "わたしのあとにくりかえしていってくださいね。「あ、い、う、え、お」！",
                "options": [
                    {
                        "jp": "あ、い、う、え、お！",
                        "correct": true
                    },
                    {
                        "jp": "さようなら！",
                        "correct": false
                    },
                    {
                        "jp": "おはようございます！",
                        "correct": false
                    },
                    {
                        "jp": "ここはえきです。",
                        "correct": false
                    }
                ]
            },
            {
                "narration": "Guru sedang memberikan latihan menulis di lembar tugas...",
                "characterName": "Sensei (Guru)",
                "characterSpeech": "じかんは１０ぷんです。しつもんはありますか？",
                "options": [
                    {
                        "jp": "いいえ、ありません。がんばります！",
                        "correct": true
                    },
                    {
                        "jp": "はい、おやすみなさい。",
                        "correct": false
                    },
                    {
                        "jp": "わたしはくるまです。",
                        "correct": false
                    },
                    {
                        "jp": "ごちそうさまでした。",
                        "correct": false
                    }
                ]
            },
            {
                "narration": "Ayang sedang menulis dengan rapi di atas buku catatan...",
                "characterName": "Teman Sekelas",
                "characterSpeech": "字がすごくじょうずだね！きれい！",
                "options": [
                    {
                        "jp": "ありがとう！ほめてくれてうれしいな。",
                        "correct": true
                    },
                    {
                        "jp": "いいえ、たべません。",
                        "correct": false
                    },
                    {
                        "jp": "さようなら。",
                        "correct": false
                    },
                    {
                        "jp": "あたまがいたいです。",
                        "correct": false
                    }
                ]
            },
            {
                "narration": "Bel tanda istirahat siang berbunyi merdu di koridor sekolah...",
                "characterName": "Sensei (Guru)",
                "characterSpeech": "きょうのじゅぎょうはおわりです。おつかれさまでした！",
                "options": [
                    {
                        "jp": "せんせい、ありがとうございました！",
                        "correct": true
                    },
                    {
                        "jp": "いただきます。",
                        "correct": false
                    },
                    {
                        "jp": "おやすみ。",
                        "correct": false
                    },
                    {
                        "jp": "はじめまして。",
                        "correct": false
                    }
                ]
            },
            {
                "narration": "Teman sekelas sedang mengeluarkan kotak bekal makan siang...",
                "characterName": "Teman Sekelas",
                "characterSpeech": "いっしょにおひるごはんをたべない？",
                "options": [
                    {
                        "jp": "うん！いっしょにたべよう。",
                        "correct": true
                    },
                    {
                        "jp": "さようなら。",
                        "correct": false
                    },
                    {
                        "jp": "わたしはねこです。",
                        "correct": false
                    },
                    {
                        "jp": "きのうねました。",
                        "correct": false
                    }
                ]
            },
            {
                "narration": "Selesai makan bersama, teman sekelas mengajak ke perpustakaan...",
                "characterName": "Teman Sekelas",
                "characterSpeech": "ほうかごにとしょかんでべんきょうしようよ！いく？",
                "options": [
                    {
                        "jp": "いいね！いっしょにいこう！",
                        "correct": true
                    },
                    {
                        "jp": "おはようございます。",
                        "correct": false
                    },
                    {
                        "jp": "これはえんぴつです。",
                        "correct": false
                    },
                    {
                        "jp": "おやすみなさい。",
                        "correct": false
                    }
                ]
            }
        ]
    },
    {
        "id": "sakura_date",
        "title": "Kencan di Taman Sakura",
        "themeBadge": "🌸 Tema 6: Kencan di Taman",
        "avatar": "🌸",
        "steps": [
            {
                "narration": "Abang dan Ayang sedang tiba di gerbang taman sakura yang indah...",
                "characterName": "Ayang Laura",
                "characterSpeech": "やっとついたね！すごくいいおてんき！",
                "options": [
                    {
                        "jp": "ほんとうだね、あたたかくてきもちいいね！",
                        "correct": true
                    },
                    {
                        "jp": "さむすぎます。",
                        "correct": false
                    },
                    {
                        "jp": "あたまがいたいです。",
                        "correct": false
                    },
                    {
                        "jp": "さようなら。",
                        "correct": false
                    }
                ]
            },
            {
                "narration": "Abang dan Laura sedang berjalan santai menyusuri jalan setapak...",
                "characterName": "Ayang Laura",
                "characterSpeech": "みてみて！さくらの花がまんかいだよ！きれい？",
                "options": [
                    {
                        "jp": "うん、すごくきれいでかわいいね！",
                        "correct": true
                    },
                    {
                        "jp": "いいえ、たべません。",
                        "correct": false
                    },
                    {
                        "jp": "わたしはせんせいです。",
                        "correct": false
                    },
                    {
                        "jp": "おやすみなさい。",
                        "correct": false
                    }
                ]
            },
            {
                "narration": "Angin sejuk berhembus menerbangkan kelopak bunga sakura merah muda...",
                "characterName": "Ayang Laura",
                "characterSpeech": "かぜで花びらがまいちってきたよ！きれいだね！",
                "options": [
                    {
                        "jp": "まるでアニメのせかいみたいだね！",
                        "correct": true
                    },
                    {
                        "jp": "あめがふります。",
                        "correct": false
                    },
                    {
                        "jp": "これはペンです。",
                        "correct": false
                    },
                    {
                        "jp": "きのうねました。",
                        "correct": false
                    }
                ]
            },
            {
                "narration": "Abang sedang mengeluarkan kamera dari dalam tas...",
                "characterName": "Ayang Laura",
                "characterSpeech": "わあ、カメラ！いっしょにしゃしんをとろう？",
                "options": [
                    {
                        "jp": "うん！さくらのしたでとろう！",
                        "correct": true
                    },
                    {
                        "jp": "いいえ、ほんをよみます。",
                        "correct": false
                    },
                    {
                        "jp": "わたしはねこです。",
                        "correct": false
                    },
                    {
                        "jp": "ごめんなさい、たべます。",
                        "correct": false
                    }
                ]
            },
            {
                "narration": "Laura sedang berpose manis tersenyum di depan lensa kamera...",
                "characterName": "Ayang Laura",
                "characterSpeech": "ハイ、チーズ！うまく撮れた？みせて！",
                "options": [
                    {
                        "jp": "すごくかわいく撮れたよ！みてみて。",
                        "correct": true
                    },
                    {
                        "jp": "さようなら。",
                        "correct": false
                    },
                    {
                        "jp": "おやすみなさい。",
                        "correct": false
                    },
                    {
                        "jp": "ここはえきです。",
                        "correct": false
                    }
                ]
            },
            {
                "narration": "Laura sedang melihat pedagang dango manis di bawah pohon...",
                "characterName": "Ayang Laura",
                "characterSpeech": "あそこに花見だんごがうってる！たべたいな…",
                "options": [
                    {
                        "jp": "よし、ぼくがかってくるね！",
                        "correct": true
                    },
                    {
                        "jp": "わたしはがくせいです。",
                        "correct": false
                    },
                    {
                        "jp": "ねています。",
                        "correct": false
                    },
                    {
                        "jp": "おはようございます。",
                        "correct": false
                    }
                ]
            },
            {
                "narration": "Abang membawa tusukan dango tiga warna yang kenyal manis...",
                "characterName": "Ayang Laura",
                "characterSpeech": "わあ、ありがとう！ひとくちたべてみて？",
                "options": [
                    {
                        "jp": "いただきます！あまくておいしいね。",
                        "correct": true
                    },
                    {
                        "jp": "いいえ、ちがいます。",
                        "correct": false
                    },
                    {
                        "jp": "さようなら。",
                        "correct": false
                    },
                    {
                        "jp": "あたまがいたいです。",
                        "correct": false
                    }
                ]
            },
            {
                "narration": "Keduanya sedang duduk santai di bangku taman yang teduh...",
                "characterName": "Ayang Laura",
                "characterSpeech": "たくさんあるいて、ちょっとつかれたね。すこしやすむ？",
                "options": [
                    {
                        "jp": "うん、ここでゆっくりやすもう。",
                        "correct": true
                    },
                    {
                        "jp": "おやすみなさい。",
                        "correct": false
                    },
                    {
                        "jp": "おはよう。",
                        "correct": false
                    },
                    {
                        "jp": "これはくるまです。",
                        "correct": false
                    }
                ]
            },
            {
                "narration": "Matahari sore sedang menyorotkan cahaya keemasan di danau taman...",
                "characterName": "Ayang Laura",
                "characterSpeech": "きょうはAbangといっしょにこれて、すごくしあわせ！",
                "options": [
                    {
                        "jp": "ぼくもLauraといっしょですごくたのしいよ！",
                        "correct": true
                    },
                    {
                        "jp": "いいえ、たべません。",
                        "correct": false
                    },
                    {
                        "jp": "さようなら。",
                        "correct": false
                    },
                    {
                        "jp": "はじめまして。",
                        "correct": false
                    }
                ]
            },
            {
                "narration": "Lampu taman mulai menyala dan suasana semakin romantis...",
                "characterName": "Ayang Laura",
                "characterSpeech": "またらいねんも、ふたりでさくらをみにこようね？",
                "options": [
                    {
                        "jp": "うん、やくそくだよ！またこようね。",
                        "correct": true
                    },
                    {
                        "jp": "おはようございます。",
                        "correct": false
                    },
                    {
                        "jp": "きのうはいきました。",
                        "correct": false
                    },
                    {
                        "jp": "ただいま。",
                        "correct": false
                    }
                ]
            }
        ]
    },
    {
        "id": "shopping",
        "title": "Belanja Baju di Harajuku",
        "themeBadge": "🛍️ Tema 7: Belanja Pakaian di Mall",
        "avatar": "👗",
        "steps": [
            {
                "narration": "Ayang sedang melangkah masuk ke butik baju lucu di Harajuku...",
                "characterName": "Tenin (Pelayan Toko)",
                "characterSpeech": "いらっしゃいませ！ごゆっくりごらんください！",
                "options": [
                    {
                        "jp": "こんにちは！みせていただきますね。",
                        "correct": true
                    },
                    {
                        "jp": "さようなら！",
                        "correct": false
                    },
                    {
                        "jp": "おやすみなさい。",
                        "correct": false
                    },
                    {
                        "jp": "いただきます！",
                        "correct": false
                    }
                ]
            },
            {
                "narration": "Ayang sedang memegang gaun warna pastel yang sangat manis...",
                "characterName": "Tenin (Pelayan Toko)",
                "characterSpeech": "そのワンピース、とてもにんきがあるんですよ！",
                "options": [
                    {
                        "jp": "すごくかわいいですね！いろちがいはありますか？",
                        "correct": true
                    },
                    {
                        "jp": "わたしはくるまです。",
                        "correct": false
                    },
                    {
                        "jp": "あたまがいたいです。",
                        "correct": false
                    },
                    {
                        "jp": "きのうねました。",
                        "correct": false
                    }
                ]
            },
            {
                "narration": "Pelayan toko membawakan pilihan warna putih dan merah muda...",
                "characterName": "Tenin (Pelayan Toko)",
                "characterSpeech": "ピンクとホワイトがございます。あわせてみますか？",
                "options": [
                    {
                        "jp": "ピンクのほうをあわせてみたいです！",
                        "correct": true
                    },
                    {
                        "jp": "いいえ、たべません。",
                        "correct": false
                    },
                    {
                        "jp": "さようなら。",
                        "correct": false
                    },
                    {
                        "jp": "おやすみ。",
                        "correct": false
                    }
                ]
            },
            {
                "narration": "Pelayan toko sedang menunjukkan pintu kamar pas...",
                "characterName": "Tenin (Pelayan Toko)",
                "characterSpeech": "ごしちゃくしつはあちらになります。どうぞ！",
                "options": [
                    {
                        "jp": "ありがとうございます！きてみますね。",
                        "correct": true
                    },
                    {
                        "jp": "いただきます！",
                        "correct": false
                    },
                    {
                        "jp": "あしたはいきます。",
                        "correct": false
                    },
                    {
                        "jp": "ごちそうさまでした。",
                        "correct": false
                    }
                ]
            },
            {
                "narration": "Ayang sedang mencoba gaun di dalam kamar pas cermin besar...",
                "characterName": "Ayang Laura",
                "characterSpeech": "Abang、みて！どうかな？にあってる？",
                "options": [
                    {
                        "jp": "すごくにあってるよ！めちゃくちゃかわいい！",
                        "correct": true
                    },
                    {
                        "jp": "いいえ、がくせいです。",
                        "correct": false
                    },
                    {
                        "jp": "あめがふります。",
                        "correct": false
                    },
                    {
                        "jp": "おやすみなさい。",
                        "correct": false
                    }
                ]
            },
            {
                "narration": "Pelayan toko sedang mengecek kesesuaian ukuran gaun...",
                "characterName": "Tenin (Pelayan Toko)",
                "characterSpeech": "サイズはいかがでしょうか？きつくないですか？",
                "options": [
                    {
                        "jp": "ちょうどいいです！ピッタリでした。",
                        "correct": true
                    },
                    {
                        "jp": "これはえんぴつです。",
                        "correct": false
                    },
                    {
                        "jp": "わたしはねこです。",
                        "correct": false
                    },
                    {
                        "jp": "さようなら。",
                        "correct": false
                    }
                ]
            },
            {
                "narration": "Ayang sedang ingin menanyakan harga pakaian tersebut...",
                "characterName": "Ayang Laura",
                "characterSpeech": "これ、いくらくらいするのかな？",
                "options": [
                    {
                        "jp": "すみません、これはおいくらですか？",
                        "correct": true
                    },
                    {
                        "jp": "おやすみなさい。",
                        "correct": false
                    },
                    {
                        "jp": "いただきます。",
                        "correct": false
                    },
                    {
                        "jp": "きのういきました。",
                        "correct": false
                    }
                ]
            },
            {
                "narration": "Pelayan toko sedang menunjukkan label harga diskon...",
                "characterName": "Tenin (Pelayan Toko)",
                "characterSpeech": "セールちゅうなので、２５００えんになります！",
                "options": [
                    {
                        "jp": "やすいですね！これにします。",
                        "correct": true
                    },
                    {
                        "jp": "いいえ、ちがいます。",
                        "correct": false
                    },
                    {
                        "jp": "さようなら。",
                        "correct": false
                    },
                    {
                        "jp": "ただいま。",
                        "correct": false
                    }
                ]
            },
            {
                "narration": "Ayang sedang berjalan menuju kasir untuk membayar...",
                "characterName": "Tenin (Pelayan Toko)",
                "characterSpeech": "プレゼントようにおつつみしましょうか？",
                "options": [
                    {
                        "jp": "じぶんようですが、ふくろにいれてください。",
                        "correct": true
                    },
                    {
                        "jp": "あさごはんをたべます。",
                        "correct": false
                    },
                    {
                        "jp": "あたまがいたいです。",
                        "correct": false
                    },
                    {
                        "jp": "おやすみ。",
                        "correct": false
                    }
                ]
            },
            {
                "narration": "Ayang sedang menerima kantong belanjaan bermotif pita...",
                "characterName": "Tenin (Pelayan Toko)",
                "characterSpeech": "ありがとうございました！またおまちしております！",
                "options": [
                    {
                        "jp": "どうもありがとうございました！",
                        "correct": true
                    },
                    {
                        "jp": "はじめまして。",
                        "correct": false
                    },
                    {
                        "jp": "いただきます。",
                        "correct": false
                    },
                    {
                        "jp": "おはようございます。",
                        "correct": false
                    }
                ]
            }
        ]
    },
    {
        "id": "station",
        "title": "Stasiun Shibuya & Shinkansen",
        "themeBadge": "🚆 Tema 8: Stasiun Kereta & Shinkansen",
        "avatar": "🚄",
        "steps": [
            {
                "narration": "Abang dan Ayang sedang tiba di stasiun Shibuya yang sangat ramai...",
                "characterName": "Ayang Laura",
                "characterSpeech": "ひとがたくさんいるね！どこで切符をかうの？",
                "options": [
                    {
                        "jp": "あそこのきっぷうりばにいこう！",
                        "correct": true
                    },
                    {
                        "jp": "わたしはペンです。",
                        "correct": false
                    },
                    {
                        "jp": "おやすみなさい。",
                        "correct": false
                    },
                    {
                        "jp": "さようなら。",
                        "correct": false
                    }
                ]
            },
            {
                "narration": "Abang sedang berdiri di depan mesin tiket otomatis...",
                "characterName": "Ayang Laura",
                "characterSpeech": "きょうとはいくら？どうやってかうの？",
                "options": [
                    {
                        "jp": "がめんの「きょうと」をおしてね！",
                        "correct": true
                    },
                    {
                        "jp": "あめがふっています。",
                        "correct": false
                    },
                    {
                        "jp": "ごはんをたべません。",
                        "correct": false
                    },
                    {
                        "jp": "はじめまして。",
                        "correct": false
                    }
                ]
            },
            {
                "narration": "Abang sedang menanyakan jadwal keberangkatan kereta cepat...",
                "characterName": "Ekiin (Petugas)",
                "characterSpeech": "しんかんせんののぞみごうは、１４じはっしゃです。",
                "options": [
                    {
                        "jp": "していせきを２まいおねがいします！",
                        "correct": true
                    },
                    {
                        "jp": "さようなら！",
                        "correct": false
                    },
                    {
                        "jp": "あたまがいたいです。",
                        "correct": false
                    },
                    {
                        "jp": "これは本です。",
                        "correct": false
                    }
                ]
            },
            {
                "narration": "Petugas stasiun sedang menyerahkan tiket Shinkansen...",
                "characterName": "Ekiin (Petugas)",
                "characterSpeech": "はい、どうぞ。１４ばんホームへおすすみください。",
                "options": [
                    {
                        "jp": "ありがとうございます！いってきます。",
                        "correct": true
                    },
                    {
                        "jp": "いただきます！",
                        "correct": false
                    },
                    {
                        "jp": "おやすみ。",
                        "correct": false
                    },
                    {
                        "jp": "ただいま。",
                        "correct": false
                    }
                ]
            },
            {
                "narration": "Laura sedang melihat kios bento stasiun (ekiben) yang unik...",
                "characterName": "Ayang Laura",
                "characterSpeech": "でんしゃのなかでたべるエキベンをかわない？",
                "options": [
                    {
                        "jp": "いいね！すきなおべんとうをえらぼう。",
                        "correct": true
                    },
                    {
                        "jp": "いいえ、ねます。",
                        "correct": false
                    },
                    {
                        "jp": "わたしはくるまです。",
                        "correct": false
                    },
                    {
                        "jp": "さようなら。",
                        "correct": false
                    }
                ]
            },
            {
                "narration": "Abang dan Laura sedang menaiki eskalator menuju peron 14...",
                "characterName": "Ayang Laura",
                "characterSpeech": "しんかんせん、もうホームにきてるかな？",
                "options": [
                    {
                        "jp": "みて！白いしんかんせんがもうとまってるよ！",
                        "correct": true
                    },
                    {
                        "jp": "これはえんぴつです。",
                        "correct": false
                    },
                    {
                        "jp": "きのうねました。",
                        "correct": false
                    },
                    {
                        "jp": "おはようございます。",
                        "correct": false
                    }
                ]
            },
            {
                "narration": "Petugas peron sedang meniup peluit tanda bersiap...",
                "characterName": "Ekiin (Petugas)",
                "characterSpeech": "まもなくドアがしまります。ごちゅういください！",
                "options": [
                    {
                        "jp": "いそいでのりこもう！",
                        "correct": true
                    },
                    {
                        "jp": "おやすみなさい。",
                        "correct": false
                    },
                    {
                        "jp": "わたしはねこです。",
                        "correct": false
                    },
                    {
                        "jp": "さようなら。",
                        "correct": false
                    }
                ]
            },
            {
                "narration": "Keduanya sudah duduk nyaman di kursi empuk Shinkansen...",
                "characterName": "Ayang Laura",
                "characterSpeech": "シートがひろくて快適だね！窓からのけしきもきれい！",
                "options": [
                    {
                        "jp": "ほんとうだね、スピードもすごくはやい！",
                        "correct": true
                    },
                    {
                        "jp": "いいえ、たべません。",
                        "correct": false
                    },
                    {
                        "jp": "あたまがいたいです。",
                        "correct": false
                    },
                    {
                        "jp": "ただいま。",
                        "correct": false
                    }
                ]
            },
            {
                "narration": "Pramugari kereta sedang mendorong troli makanan ringan...",
                "characterName": "Pramugari Kereta",
                "characterSpeech": "つめたいお茶やアイスクリームはいかがですか？",
                "options": [
                    {
                        "jp": "バニラアイスをふたつおねがいします！",
                        "correct": true
                    },
                    {
                        "jp": "さようなら。",
                        "correct": false
                    },
                    {
                        "jp": "わたしはがくせいです。",
                        "correct": false
                    },
                    {
                        "jp": "きのうはおよぎました。",
                        "correct": false
                    }
                ]
            },
            {
                "narration": "Suara pengumuman stasiun tujuan terdengar lembut di speaker...",
                "characterName": "Ayang Laura",
                "characterSpeech": "もうすぐ京都につくよ！にもつをもとう！",
                "options": [
                    {
                        "jp": "よし、わすれものがないようにしようね！",
                        "correct": true
                    },
                    {
                        "jp": "おはようございます。",
                        "correct": false
                    },
                    {
                        "jp": "いただきます。",
                        "correct": false
                    },
                    {
                        "jp": "おやすみなさい。",
                        "correct": false
                    }
                ]
            }
        ]
    },
    {
        "id": "call",
        "title": "Teleponan & Video Call",
        "themeBadge": "📱 Tema 9: Teleponan Malam Hari",
        "avatar": "🌙",
        "steps": [
            {
                "narration": "Hp Ayang sedang berdering panggilan masuk dari Abang...",
                "characterName": "Abang Sayang",
                "characterSpeech": "もしもし！Laura、いまじかんある？",
                "options": [
                    {
                        "jp": "もしもし！うん、ちょうどベッドでひまだよ。",
                        "correct": true
                    },
                    {
                        "jp": "おはようございます！",
                        "correct": false
                    },
                    {
                        "jp": "さようなら！",
                        "correct": false
                    },
                    {
                        "jp": "いただきます！",
                        "correct": false
                    }
                ]
            },
            {
                "narration": "Abang sedang menyalakan fitur kamera video call...",
                "characterName": "Abang Sayang",
                "characterSpeech": "ビデオ通話にしてもいい？かおがみたいよ！",
                "options": [
                    {
                        "jp": "いいよ！カメラオンにするね。",
                        "correct": true
                    },
                    {
                        "jp": "これはくるまです。",
                        "correct": false
                    },
                    {
                        "jp": "あめがふります。",
                        "correct": false
                    },
                    {
                        "jp": "おやすみなさい。",
                        "correct": false
                    }
                ]
            },
            {
                "narration": "Wajah Abang muncul di layar hp dengan senyum hangat...",
                "characterName": "Abang Sayang",
                "characterSpeech": "わあ、Laura！きょうもすごくかわいいね！",
                "options": [
                    {
                        "jp": "もう、てれるよ！ありがとう。",
                        "correct": true
                    },
                    {
                        "jp": "わたしはがくせいです。",
                        "correct": false
                    },
                    {
                        "jp": "さようなら。",
                        "correct": false
                    },
                    {
                        "jp": "あたまがいたいです。",
                        "correct": false
                    }
                ]
            },
            {
                "narration": "Abang sedang menanyakan rutinitas harian yang baru selesai...",
                "characterName": "Abang Sayang",
                "characterSpeech": "きょうのごはんはもうたべた？なにたべたの？",
                "options": [
                    {
                        "jp": "たべたよ！おいしいチキンをたべたの。",
                        "correct": true
                    },
                    {
                        "jp": "いいえ、およぎません。",
                        "correct": false
                    },
                    {
                        "jp": "これはえんぴつです。",
                        "correct": false
                    },
                    {
                        "jp": "おやすみ。",
                        "correct": false
                    }
                ]
            },
            {
                "narration": "Abang sedang menceritakan kejadian lucu di tempat kerja...",
                "characterName": "Abang Sayang",
                "characterSpeech": "きょうね、ともだちがおもしろいしっぱいをしたんだよ！",
                "options": [
                    {
                        "jp": "ええ、なになに？おしえて！",
                        "correct": true
                    },
                    {
                        "jp": "さようなら。",
                        "correct": false
                    },
                    {
                        "jp": "わたしはねこです。",
                        "correct": false
                    },
                    {
                        "jp": "きのうねました。",
                        "correct": false
                    }
                ]
            },
            {
                "narration": "Keduanya sedang tertawa bersama mendengar cerita lucu...",
                "characterName": "Abang Sayang",
                "characterSpeech": "あはは、おもしろいでしょう？",
                "options": [
                    {
                        "jp": "うん！おもしろすぎておなかがいたいよ！",
                        "correct": true
                    },
                    {
                        "jp": "おはようございます。",
                        "correct": false
                    },
                    {
                        "jp": "これは本です。",
                        "correct": false
                    },
                    {
                        "jp": "はじめまして。",
                        "correct": false
                    }
                ]
            },
            {
                "narration": "Abang sedang menanyakan rencana jalan-jalan akhir pekan...",
                "characterName": "Abang Sayang",
                "characterSpeech": "こんどのしゅうまつ、なにかしたいことある？",
                "options": [
                    {
                        "jp": "いっしょにあたらしいカフェにいきたいな！",
                        "correct": true
                    },
                    {
                        "jp": "いいえ、がっこうです。",
                        "correct": false
                    },
                    {
                        "jp": "あめがふっています。",
                        "correct": false
                    },
                    {
                        "jp": "さようなら。",
                        "correct": false
                    }
                ]
            },
            {
                "narration": "Jam dinding sudah menunjukkan pukul 11 malam...",
                "characterName": "Abang Sayang",
                "characterSpeech": "もう２３じだね。あしたもはあさはやいの？",
                "options": [
                    {
                        "jp": "うん、あしたは７じにおきなきゃいけないの。",
                        "correct": true
                    },
                    {
                        "jp": "いただきます。",
                        "correct": false
                    },
                    {
                        "jp": "これはくるまです。",
                        "correct": false
                    },
                    {
                        "jp": "ただいま。",
                        "correct": false
                    }
                ]
            },
            {
                "narration": "Laura sedang menguap kecil sambil merapatkan selimut...",
                "characterName": "Abang Sayang",
                "characterSpeech": "ふぁ〜ってあくびしたね！ねむたくなってきた？",
                "options": [
                    {
                        "jp": "うん、ちょっとめがとろ〜んとしてきたかも。",
                        "correct": true
                    },
                    {
                        "jp": "さようなら。",
                        "correct": false
                    },
                    {
                        "jp": "わたしはせんせいです。",
                        "correct": false
                    },
                    {
                        "jp": "おはよう。",
                        "correct": false
                    }
                ]
            },
            {
                "narration": "Abang bersiap mematikan panggilan dengan nada penuh kasih...",
                "characterName": "Abang Sayang",
                "characterSpeech": "じゃあ、ゆっくり休んでね。おやすみ、だいすきだよ！",
                "options": [
                    {
                        "jp": "うん、Abangもおやすみなさい！いいゆめみてね。",
                        "correct": true
                    },
                    {
                        "jp": "はじめまして、よろしく。",
                        "correct": false
                    },
                    {
                        "jp": "ごちそうさまでした。",
                        "correct": false
                    },
                    {
                        "jp": "おはようございます。",
                        "correct": false
                    }
                ]
            }
        ]
    },
    {
        "id": "cat_cafe",
        "title": "Kafe Kucing Menggemaskan",
        "themeBadge": "☕ Tema 10: Santai di Kafe Kucing",
        "avatar": "🐱",
        "steps": [
            {
                "narration": "Abang dan Ayang sedang melangkah masuk ke pintu kafe kucing...",
                "characterName": "Tenin (Pelayan)",
                "characterSpeech": "いらっしゃいませ！ねこカフェへようこそ！",
                "options": [
                    {
                        "jp": "こんにちは！ふたりです。",
                        "correct": true
                    },
                    {
                        "jp": "さようなら！",
                        "correct": false
                    },
                    {
                        "jp": "おやすみなさい。",
                        "correct": false
                    },
                    {
                        "jp": "いただきます！",
                        "correct": false
                    }
                ]
            },
            {
                "narration": "Pelayan sedang meminta tamu mencuci tangan dengan antiseptik...",
                "characterName": "Tenin (Pelayan)",
                "characterSpeech": "まず、てをしょうどくしてくださいね！",
                "options": [
                    {
                        "jp": "はい、きれいにしょうどくしました！",
                        "correct": true
                    },
                    {
                        "jp": "あめがふります。",
                        "correct": false
                    },
                    {
                        "jp": "わたしはくるまです。",
                        "correct": false
                    },
                    {
                        "jp": "あたまがいたいです。",
                        "correct": false
                    }
                ]
            },
            {
                "narration": "Kucing putih berbulu lebat sedang mendekat dan mengeong...",
                "characterName": "Ayang Laura",
                "characterSpeech": "わあ！しろいねこちゃんがちかづいてきたよ！かわいい！",
                "options": [
                    {
                        "jp": "ほんとうだ！ふわふわしててすごくかわいいね。",
                        "correct": true
                    },
                    {
                        "jp": "これはえんぴつです。",
                        "correct": false
                    },
                    {
                        "jp": "きのうねました。",
                        "correct": false
                    },
                    {
                        "jp": "さようなら。",
                        "correct": false
                    }
                ]
            },
            {
                "narration": "Pelayan kafe datang membawa daftar menu minuman...",
                "characterName": "Tenin (Pelayan)",
                "characterSpeech": "おのみものはなにになさいますか？",
                "options": [
                    {
                        "jp": "アイスカフェラテをおねがいします！",
                        "correct": true
                    },
                    {
                        "jp": "いいえ、たべません。",
                        "correct": false
                    },
                    {
                        "jp": "おやすみ。",
                        "correct": false
                    },
                    {
                        "jp": "わたしはがくせいです。",
                        "correct": false
                    }
                ]
            },
            {
                "narration": "Pelayan sedang menawarkan mangkuk kecil camilan kucing...",
                "characterName": "Tenin (Pelayan)",
                "characterSpeech": "ねこちゃんのおやつもあげてみますか？",
                "options": [
                    {
                        "jp": "はい！おやつをあげてみたいです。",
                        "correct": true
                    },
                    {
                        "jp": "さようなら、またね。",
                        "correct": false
                    },
                    {
                        "jp": "これは本です。",
                        "correct": false
                    },
                    {
                        "jp": "ただいま。",
                        "correct": false
                    }
                ]
            },
            {
                "narration": "Tiga ekor anak kucing sedang berkumpul mengelilingi Laura...",
                "characterName": "Ayang Laura",
                "characterSpeech": "みんなあつまってきちゃった！どうやってあげるの？",
                "options": [
                    {
                        "jp": "スプーンにすこしのせてあげてみて！",
                        "correct": true
                    },
                    {
                        "jp": "いいえ、およぎます。",
                        "correct": false
                    },
                    {
                        "jp": "おはようございます。",
                        "correct": false
                    },
                    {
                        "jp": "きのうはいきました。",
                        "correct": false
                    }
                ]
            },
            {
                "narration": "Kucing oranye sedang makan dengan lahap dari sendok Laura...",
                "characterName": "Ayang Laura",
                "characterSpeech": "おいしそうにたべてる！Abangもやってみる？",
                "options": [
                    {
                        "jp": "うん、ぼくもあげてみるね！",
                        "correct": true
                    },
                    {
                        "jp": "あたまがいたいです。",
                        "correct": false
                    },
                    {
                        "jp": "さようなら。",
                        "correct": false
                    },
                    {
                        "jp": "わたしはねこです。",
                        "correct": false
                    }
                ]
            },
            {
                "narration": "Seekor kucing hitam sedang tidur nyenyak di pangkuan Abang...",
                "characterName": "Ayang Laura",
                "characterSpeech": "くろねこちゃん、Abangのひざでねちゃったよ！",
                "options": [
                    {
                        "jp": "あったかくて、すごくおとなしいね。",
                        "correct": true
                    },
                    {
                        "jp": "いただきます。",
                        "correct": false
                    },
                    {
                        "jp": "これはくるまです。",
                        "correct": false
                    },
                    {
                        "jp": "おはよう。",
                        "correct": false
                    }
                ]
            },
            {
                "narration": "Waktu 1 jam santai bermain bersama kucing hampir selesai...",
                "characterName": "Tenin (Pelayan)",
                "characterSpeech": "そろそろおじかんとなります！",
                "options": [
                    {
                        "jp": "あっというまだったね！すごく癒やされたよ。",
                        "correct": true
                    },
                    {
                        "jp": "いいえ、ちがいます。",
                        "correct": false
                    },
                    {
                        "jp": "さようなら。",
                        "correct": false
                    },
                    {
                        "jp": "あめです。",
                        "correct": false
                    }
                ]
            },
            {
                "narration": "Laura sedang mengelus kepala kucing sebelum berpamitan...",
                "characterName": "Ayang Laura",
                "characterSpeech": "またあいにくるからね！バイバイ！",
                "options": [
                    {
                        "jp": "またいっしょにこようね！",
                        "correct": true
                    },
                    {
                        "jp": "はじめまして。",
                        "correct": false
                    },
                    {
                        "jp": "おやすみなさい。",
                        "correct": false
                    },
                    {
                        "jp": "ごちそうさまでした。",
                        "correct": false
                    }
                ]
            }
        ]
    },
    {
        "id": "clinic",
        "title": "Pergi ke Apotek & Klinik",
        "themeBadge": "🏥 Tema 11: Klinik & Apotek",
        "avatar": "👩‍⚕️",
        "steps": [
            {
                "narration": "Laura sedang merasa tidak enak badan dan kepalanya pusing...",
                "characterName": "Abang Sayang",
                "characterSpeech": "かおいろがわるいよ。どこかいたいの？",
                "options": [
                    {
                        "jp": "ちょっとあたまがいたくて、のどもいたいの。",
                        "correct": true
                    },
                    {
                        "jp": "さようなら！",
                        "correct": false
                    },
                    {
                        "jp": "いただきます！",
                        "correct": false
                    },
                    {
                        "jp": "おやすみなさい。",
                        "correct": false
                    }
                ]
            },
            {
                "narration": "Abang sedang mengukur suhu kening Laura...",
                "characterName": "Abang Sayang",
                "characterSpeech": "ねつがありそうだね。びょういんにいこうか？",
                "options": [
                    {
                        "jp": "うん、びょういんでみてもらおうかな。",
                        "correct": true
                    },
                    {
                        "jp": "これはペンです。",
                        "correct": false
                    },
                    {
                        "jp": "わたしはくるまです。",
                        "correct": false
                    },
                    {
                        "jp": "あめがふります。",
                        "correct": false
                    }
                ]
            },
            {
                "narration": "Abang dan Laura sedang tiba di meja pendaftaran klinik...",
                "characterName": "Uketsuke (Resepsionis)",
                "characterSpeech": "こんにちは！ほけんしょうはおもちですか？",
                "options": [
                    {
                        "jp": "はい、ほけんしょうはこちらです。",
                        "correct": true
                    },
                    {
                        "jp": "ごちそうさまでした。",
                        "correct": false
                    },
                    {
                        "jp": "さようなら。",
                        "correct": false
                    },
                    {
                        "jp": "きのうねました。",
                        "correct": false
                    }
                ]
            },
            {
                "narration": "Nama Laura sedang dipanggil masuk ke dalam ruang dokter...",
                "characterName": "Isha (Dokter)",
                "characterSpeech": "ローラさん、どうぞ！きょうはどうされましたか？",
                "options": [
                    {
                        "jp": "きのうのよるから、ねつとせきがでます。",
                        "correct": true
                    },
                    {
                        "jp": "わたしはがくせいです。",
                        "correct": false
                    },
                    {
                        "jp": "おやすみ。",
                        "correct": false
                    },
                    {
                        "jp": "これは本です。",
                        "correct": false
                    }
                ]
            },
            {
                "narration": "Dokter sedang memeriksa detak dada dengan stetoskop...",
                "characterName": "Isha (Dokter)",
                "characterSpeech": "おおきくいきをすって、はいてください！",
                "options": [
                    {
                        "jp": "スーー…ハーー…（息をします）",
                        "correct": true
                    },
                    {
                        "jp": "いただきます！",
                        "correct": false
                    },
                    {
                        "jp": "さようなら！",
                        "correct": false
                    },
                    {
                        "jp": "おはようございます。",
                        "correct": false
                    }
                ]
            },
            {
                "narration": "Dokter sedang melihat ke dalam tenggorokan Laura...",
                "characterName": "Isha (Dokter)",
                "characterSpeech": "くちを大きくあけて、「あー」といってください。",
                "options": [
                    {
                        "jp": "あーーーー！",
                        "correct": true
                    },
                    {
                        "jp": "いいえ、いきません。",
                        "correct": false
                    },
                    {
                        "jp": "これはえんぴつです。",
                        "correct": false
                    },
                    {
                        "jp": "おやすみなさい。",
                        "correct": false
                    }
                ]
            },
            {
                "narration": "Dokter sedang menuliskan resep obat penurun panas...",
                "characterName": "Isha (Dokter)",
                "characterSpeech": "風邪ですね。くすりをだしておきますからね。",
                "options": [
                    {
                        "jp": "わかりました。ありがとうございます、せんせい。",
                        "correct": true
                    },
                    {
                        "jp": "ただいま。",
                        "correct": false
                    },
                    {
                        "jp": "わたしはねこです。",
                        "correct": false
                    },
                    {
                        "jp": "きのうはおよぎました。",
                        "correct": false
                    }
                ]
            },
            {
                "narration": "Abang sedang berjalan ke apotek sebelah untuk mengambil obat...",
                "characterName": "Yakuzaishi (Apoteker)",
                "characterSpeech": "ローラさんのおくすりですね。のみかたをせつめいします！",
                "options": [
                    {
                        "jp": "はい、おねがいします！",
                        "correct": true
                    },
                    {
                        "jp": "さようなら。",
                        "correct": false
                    },
                    {
                        "jp": "ごちそうさまでした。",
                        "correct": false
                    },
                    {
                        "jp": "おはようございます。",
                        "correct": false
                    }
                ]
            },
            {
                "narration": "Apoteker sedang menunjukkan bungkusan obat tablet...",
                "characterName": "Yakuzaishi (Apoteker)",
                "characterSpeech": "しょくごに１かい１じょうのんでくださいね。",
                "options": [
                    {
                        "jp": "ごはんのあとですね、わかりました！",
                        "correct": true
                    },
                    {
                        "jp": "いいえ、たべません。",
                        "correct": false
                    },
                    {
                        "jp": "これはくるまです。",
                        "correct": false
                    },
                    {
                        "jp": "おやすみ。",
                        "correct": false
                    }
                ]
            },
            {
                "narration": "Abang sedang menyelimuti Laura di tempat tidur rumah...",
                "characterName": "Abang Sayang",
                "characterSpeech": "くすりをのんで、ゆっくりねてね。そばにいるから。",
                "options": [
                    {
                        "jp": "ありがとうAbang、やさしくしてくれてうれしいよ。",
                        "correct": true
                    },
                    {
                        "jp": "さようなら、ともだち。",
                        "correct": false
                    },
                    {
                        "jp": "はじめまして。",
                        "correct": false
                    },
                    {
                        "jp": "おはようございます。",
                        "correct": false
                    }
                ]
            }
        ]
    },
    {
        "id": "disney",
        "title": "Liburan ke Disneyland",
        "themeBadge": "🎡 Tema 12: Liburan di Disneyland",
        "avatar": "🏰",
        "steps": [
            {
                "narration": "Abang dan Ayang sedang berdiri di depan istana megah Disneyland...",
                "characterName": "Ayang Laura",
                "characterSpeech": "ついにディズニーランドにきたよ！すごくワクワクする！",
                "options": [
                    {
                        "jp": "ほんとうだね！きょうはいっぱいあそぼうね！",
                        "correct": true
                    },
                    {
                        "jp": "さようなら！",
                        "correct": false
                    },
                    {
                        "jp": "あたまがいたいです。",
                        "correct": false
                    },
                    {
                        "jp": "おやすみなさい。",
                        "correct": false
                    }
                ]
            },
            {
                "narration": "Laura sedang melihat toko bando karakter telinga lucu...",
                "characterName": "Ayang Laura",
                "characterSpeech": "ミニーちゃんのカチューシャをつけたいな！どう？",
                "options": [
                    {
                        "jp": "すごく似合っててかわいいよ！かおう！",
                        "correct": true
                    },
                    {
                        "jp": "これはえんぴつです。",
                        "correct": false
                    },
                    {
                        "jp": "あめがふります。",
                        "correct": false
                    },
                    {
                        "jp": "ごはんをたべません。",
                        "correct": false
                    }
                ]
            },
            {
                "narration": "Abang dan Laura sedang melihat peta wahana atraksi...",
                "characterName": "Ayang Laura",
                "characterSpeech": "さいしょにどのアトラクションにのりたい？",
                "options": [
                    {
                        "jp": "スペースマウンテンにのってみたいな！",
                        "correct": true
                    },
                    {
                        "jp": "わたしはくるまです。",
                        "correct": false
                    },
                    {
                        "jp": "さようなら、またね。",
                        "correct": false
                    },
                    {
                        "jp": "きのうねました。",
                        "correct": false
                    }
                ]
            },
            {
                "narration": "Abang sedang mengantre tiket antrean kilat (fast pass)...",
                "characterName": "Cast Member",
                "characterSpeech": "こんにちは！なんめいさまでごりようですか？",
                "options": [
                    {
                        "jp": "ふたりでおねがいします！",
                        "correct": true
                    },
                    {
                        "jp": "いいえ、がくせいです。",
                        "correct": false
                    },
                    {
                        "jp": "おやすみなさい。",
                        "correct": false
                    },
                    {
                        "jp": "いただきます。",
                        "correct": false
                    }
                ]
            },
            {
                "narration": "Aroma popcorn karamel manis tercium harum di trotoar...",
                "characterName": "Ayang Laura",
                "characterSpeech": "いいにおい！ポップコーンをたべながらあるかない？",
                "options": [
                    {
                        "jp": "いいね！キャラメルあじをかおうか。",
                        "correct": true
                    },
                    {
                        "jp": "さようなら。",
                        "correct": false
                    },
                    {
                        "jp": "わたしはねこです。",
                        "correct": false
                    },
                    {
                        "jp": "これは本です。",
                        "correct": false
                    }
                ]
            },
            {
                "narration": "Wahana rollercoaster sedang melaju kencang di kegelapan...",
                "characterName": "Ayang Laura",
                "characterSpeech": "キャー！はやくてすごくスリルがあるね！",
                "options": [
                    {
                        "jp": "うわー！めっちゃたのしいね！",
                        "correct": true
                    },
                    {
                        "jp": "おやすみ。",
                        "correct": false
                    },
                    {
                        "jp": "きのうはいきました。",
                        "correct": false
                    },
                    {
                        "jp": "ただいま。",
                        "correct": false
                    }
                ]
            },
            {
                "narration": "Parade sore karakter Disney sedang mulai berjalan meriah...",
                "characterName": "Cast Member",
                "characterSpeech": "まもなくパレードがはじまります！てをふってくださいね！",
                "options": [
                    {
                        "jp": "わあ、ミッキー！こっちむいて！",
                        "correct": true
                    },
                    {
                        "jp": "これはペンです。",
                        "correct": false
                    },
                    {
                        "jp": "あたまがいたいです。",
                        "correct": false
                    },
                    {
                        "jp": "さようなら。",
                        "correct": false
                    }
                ]
            },
            {
                "narration": "Laura sedang memilih gantungan kunci souvenir di toko cenderamata...",
                "characterName": "Ayang Laura",
                "characterSpeech": "おともだちにおみやげをかいたいな。どれがいいとおもう？",
                "options": [
                    {
                        "jp": "このクッキーのかんがかわいくておすすめだよ！",
                        "correct": true
                    },
                    {
                        "jp": "いいえ、たべません。",
                        "correct": false
                    },
                    {
                        "jp": "あめがふっています。",
                        "correct": false
                    },
                    {
                        "jp": "おはようございます。",
                        "correct": false
                    }
                ]
            },
            {
                "narration": "Malam telah tiba dan kembang api spektakuler menyinari istana...",
                "characterName": "Ayang Laura",
                "characterSpeech": "みて、はなび！きらきらしてすごくきれい！",
                "options": [
                    {
                        "jp": "さいこうのおもいでになったね！",
                        "correct": true
                    },
                    {
                        "jp": "さようなら、ともだち。",
                        "correct": false
                    },
                    {
                        "jp": "わたしはがくせいです。",
                        "correct": false
                    },
                    {
                        "jp": "いただきます。",
                        "correct": false
                    }
                ]
            },
            {
                "narration": "Keduanya sedang berjalan menuju stasiun sambil bergandengan tangan...",
                "characterName": "Ayang Laura",
                "characterSpeech": "きょうはいちにち、ほんとうにありがとう！またいこうね？",
                "options": [
                    {
                        "jp": "うん！またぜったいにいっしょにいこうね！",
                        "correct": true
                    },
                    {
                        "jp": "はじめまして。",
                        "correct": false
                    },
                    {
                        "jp": "おはよう。",
                        "correct": false
                    },
                    {
                        "jp": "おやすみなさい。",
                        "correct": false
                    }
                ]
            }
        ]
    },
    {
        "id": "beach",
        "title": "Liburan ke Pantai Okinawa",
        "themeBadge": "🏖️ Tema 13: Liburan di Pantai Okinawa",
        "avatar": "🏖️",
        "steps": [
            {
                "narration": "Abang dan Ayang sedang tiba di tepi pantai pasir putih Okinawa...",
                "characterName": "Ayang Laura",
                "characterSpeech": "うわあ、海が青くてすきとおってるよ！",
                "options": [
                    {
                        "jp": "ほんとうだ！エメラルドグリーンですごくきれい！",
                        "correct": true
                    },
                    {
                        "jp": "さむすぎます。",
                        "correct": false
                    },
                    {
                        "jp": "さようなら！",
                        "correct": false
                    },
                    {
                        "jp": "おやすみなさい。",
                        "correct": false
                    }
                ]
            },
            {
                "narration": "Matahari tropis sedang bersinar cerah di langit biru...",
                "characterName": "Ayang Laura",
                "characterSpeech": "日差しがつよいね。日焼け止めをぬった？",
                "options": [
                    {
                        "jp": "ぬったよ！Lauraもぬってあげるね。",
                        "correct": true
                    },
                    {
                        "jp": "これはえんぴつです。",
                        "correct": false
                    },
                    {
                        "jp": "あたまがいたいです。",
                        "correct": false
                    },
                    {
                        "jp": "ごはんをたべます。",
                        "correct": false
                    }
                ]
            },
            {
                "narration": "Abang sedang membuka payung pantai dan merebahkan handuk...",
                "characterName": "Ayang Laura",
                "characterSpeech": "パラソルのした、すずしいね！うみでおよぐ？",
                "options": [
                    {
                        "jp": "うん！はやくうみにはいろう！",
                        "correct": true
                    },
                    {
                        "jp": "いいえ、がくせいです。",
                        "correct": false
                    },
                    {
                        "jp": "さようなら。",
                        "correct": false
                    },
                    {
                        "jp": "きのうねました。",
                        "correct": false
                    }
                ]
            },
            {
                "narration": "Air laut terasa segar saat menyentuh kaki Laura...",
                "characterName": "Ayang Laura",
                "characterSpeech": "つめたくてきもちいい！足元をみて、おさかながいるよ！",
                "options": [
                    {
                        "jp": "わあ、ちいさな魚がたくさんおよいでるね！",
                        "correct": true
                    },
                    {
                        "jp": "これは本です。",
                        "correct": false
                    },
                    {
                        "jp": "あめがふります。",
                        "correct": false
                    },
                    {
                        "jp": "ただいま。",
                        "correct": false
                    }
                ]
            },
            {
                "narration": "Penyewa perahu kano sedang menyapa di pinggir pantai...",
                "characterName": "Staff Pantai",
                "characterSpeech": "こんにちは！カヤックツアーはいかがですか？",
                "options": [
                    {
                        "jp": "ぜひやってみたいです！ふたりでおねがいします。",
                        "correct": true
                    },
                    {
                        "jp": "さようなら。",
                        "correct": false
                    },
                    {
                        "jp": "わたしはくるまです。",
                        "correct": false
                    },
                    {
                        "jp": "おやすみ。",
                        "correct": false
                    }
                ]
            },
            {
                "narration": "Keduanya sedang mengayuh dayung kano bersama-sama di atas laut tenang...",
                "characterName": "Ayang Laura",
                "characterSpeech": "いち、に！いち、に！息がピッタリだね！",
                "options": [
                    {
                        "jp": "上手だよ！おくにサンゴ礁がみえるよ！",
                        "correct": true
                    },
                    {
                        "jp": "きのうたべました。",
                        "correct": false
                    },
                    {
                        "jp": "これはペンです。",
                        "correct": false
                    },
                    {
                        "jp": "はじめまして。",
                        "correct": false
                    }
                ]
            },
            {
                "narration": "Selesai mendayung, keduanya berjalan ke kedai es serut buah...",
                "characterName": "Ayang Laura",
                "characterSpeech": "のどがかわいたね。かき氷をたべない？",
                "options": [
                    {
                        "jp": "マンゴーかき氷をシェアしようか！",
                        "correct": true
                    },
                    {
                        "jp": "いいえ、ねます。",
                        "correct": false
                    },
                    {
                        "jp": "さようなら。",
                        "correct": false
                    },
                    {
                        "jp": "あたまがいたいです。",
                        "correct": false
                    }
                ]
            },
            {
                "narration": "Es serut mangga dingin manis lumer di lidah...",
                "characterName": "Ayang Laura",
                "characterSpeech": "冷たくてあまくて、さいこうにおいしい！",
                "options": [
                    {
                        "jp": "あつい日のあとの氷はたまらないね！",
                        "correct": true
                    },
                    {
                        "jp": "わたしはねこです。",
                        "correct": false
                    },
                    {
                        "jp": "おはようございます。",
                        "correct": false
                    },
                    {
                        "jp": "これはえんぴつです。",
                        "correct": false
                    }
                ]
            },
            {
                "narration": "Laura sedang menemukan cangkang kerang berwarna merah muda...",
                "characterName": "Ayang Laura",
                "characterSpeech": "みて！きれいなピンクの貝殻をひろったよ！",
                "options": [
                    {
                        "jp": "すごくかわいい貝殻だね！おもいでに持って帰ろう。",
                        "correct": true
                    },
                    {
                        "jp": "さようなら。",
                        "correct": false
                    },
                    {
                        "jp": "いただきまーす。",
                        "correct": false
                    },
                    {
                        "jp": "ただいま。",
                        "correct": false
                    }
                ]
            },
            {
                "narration": "Langit senja memerah indah di atas cakrawala laut...",
                "characterName": "Ayang Laura",
                "characterSpeech": "沖縄の海、一生わすれないよ。つれてきてくれてありがとう！",
                "options": [
                    {
                        "jp": "ぼくもLauraとこれて最高にしあわせだよ！",
                        "correct": true
                    },
                    {
                        "jp": "はじめまして、よろしく。",
                        "correct": false
                    },
                    {
                        "jp": "おやすみなさい。",
                        "correct": false
                    },
                    {
                        "jp": "おはよう。",
                        "correct": false
                    }
                ]
            }
        ]
    },
    {
        "id": "sushi",
        "title": "Makan Sushi Putar",
        "themeBadge": "🍣 Tema 14: Restoran Sushi Putar",
        "avatar": "🍣",
        "steps": [
            {
                "narration": "Abang dan Laura sedang melangkah masuk ke restoran kaitenzushi...",
                "characterName": "Tenin (Pelayan)",
                "characterSpeech": "いらっしゃいませ！２めいさま、カウンター席へどうぞ！",
                "options": [
                    {
                        "jp": "ありがとうございます！すわりますね。",
                        "correct": true
                    },
                    {
                        "jp": "さようなら！",
                        "correct": false
                    },
                    {
                        "jp": "おやすみなさい。",
                        "correct": false
                    },
                    {
                        "jp": "いただきます！",
                        "correct": false
                    }
                ]
            },
            {
                "narration": "Piring-piring aneka sushi warna-warni sedang berputar di rel konveyor...",
                "characterName": "Ayang Laura",
                "characterSpeech": "おすしが目の前をくるくる回ってる！たのしい！",
                "options": [
                    {
                        "jp": "なにからたべる？すきなお皿をとっていいよ！",
                        "correct": true
                    },
                    {
                        "jp": "これはくるまです。",
                        "correct": false
                    },
                    {
                        "jp": "あめがふります。",
                        "correct": false
                    },
                    {
                        "jp": "きのうねました。",
                        "correct": false
                    }
                ]
            },
            {
                "narration": "Laura sedang menekan dispenser air panas di tepi meja...",
                "characterName": "Ayang Laura",
                "characterSpeech": "あたたかいお茶をいれるね。Abangのもいれようか？",
                "options": [
                    {
                        "jp": "ありがとう！おねがいするね。",
                        "correct": true
                    },
                    {
                        "jp": "いいえ、たべません。",
                        "correct": false
                    },
                    {
                        "jp": "さようなら。",
                        "correct": false
                    },
                    {
                        "jp": "あたまがいたいです。",
                        "correct": false
                    }
                ]
            },
            {
                "narration": "Laura sedang melihat layar sentuh pemesanan di dinding meja...",
                "characterName": "Ayang Laura",
                "characterSpeech": "タッチパネルでもちゅうもんできるんだね！サーモンたのもっかな？",
                "options": [
                    {
                        "jp": "サーモンとマグロをおしてちゅうもんしよう！",
                        "correct": true
                    },
                    {
                        "jp": "これは本です。",
                        "correct": false
                    },
                    {
                        "jp": "おやすみ。",
                        "correct": false
                    },
                    {
                        "jp": "わたしはがくせいです。",
                        "correct": false
                    }
                ]
            },
            {
                "narration": "Kereta mini shinkansen sedang meluncur mengantarkan pesanan sushi...",
                "characterName": "Ayang Laura",
                "characterSpeech": "わあ、ちいさな電車がすしをはこんできたよ！すごい！",
                "options": [
                    {
                        "jp": "お皿をとって、完了ボタンをおそうね！",
                        "correct": true
                    },
                    {
                        "jp": "いただきます！",
                        "correct": false
                    },
                    {
                        "jp": "さようなら。",
                        "correct": false
                    },
                    {
                        "jp": "わたしはねこです。",
                        "correct": false
                    }
                ]
            },
            {
                "narration": "Sepotong sushi salmon segar mengkilap siap disantap...",
                "characterName": "Ayang Laura",
                "characterSpeech": "しょうゆとワサビをつけて…いただきまーす！",
                "options": [
                    {
                        "jp": "いただきます！あぶらがのっててとろけるね！",
                        "correct": true
                    },
                    {
                        "jp": "あしたねます。",
                        "correct": false
                    },
                    {
                        "jp": "これはえんぴつです。",
                        "correct": false
                    },
                    {
                        "jp": "ただいま。",
                        "correct": false
                    }
                ]
            },
            {
                "narration": "Laura sedang menikmati rasa gurih sushi salmon...",
                "characterName": "Ayang Laura",
                "characterSpeech": "んん〜！すごくやわらかくておいしい！",
                "options": [
                    {
                        "jp": "おいしくてよかった！つぎはエビもたべる？",
                        "correct": true
                    },
                    {
                        "jp": "さようなら、またあした。",
                        "correct": false
                    },
                    {
                        "jp": "あたまがいたいです。",
                        "correct": false
                    },
                    {
                        "jp": "きのうはおよぎました。",
                        "correct": false
                    }
                ]
            },
            {
                "narration": "Tumpukan piring kosong di meja sudah mulai meninggi...",
                "characterName": "Ayang Laura",
                "characterSpeech": "お皿を５枚いれると、ガチャガチャができるんだって！",
                "options": [
                    {
                        "jp": "おもしろいね！お皿をいれてみよう！",
                        "correct": true
                    },
                    {
                        "jp": "いいえ、いきません。",
                        "correct": false
                    },
                    {
                        "jp": "おはようございます。",
                        "correct": false
                    },
                    {
                        "jp": "これはペンです。",
                        "correct": false
                    }
                ]
            },
            {
                "narration": "Layar menampilkan animasi permainan dan kapsul hadiah keluar...",
                "characterName": "Ayang Laura",
                "characterSpeech": "やったー！あたりが出たよ！すしのキーホルダーだ！",
                "options": [
                    {
                        "jp": "すごい！アタリがでてラッキーだったね！",
                        "correct": true
                    },
                    {
                        "jp": "おやすみなさい。",
                        "correct": false
                    },
                    {
                        "jp": "さようなら。",
                        "correct": false
                    },
                    {
                        "jp": "わたしはくるまです。",
                        "correct": false
                    }
                ]
            },
            {
                "narration": "Keduanya sudah merasa kenyang dan puas menyantap aneka sushi...",
                "characterName": "Tenin (Pelayan)",
                "characterSpeech": "おかいけいですね！お皿は全部で１５枚です！",
                "options": [
                    {
                        "jp": "ごちそうさまでした！とてもおいしかったです。",
                        "correct": true
                    },
                    {
                        "jp": "はじめまして。",
                        "correct": false
                    },
                    {
                        "jp": "おはよう。",
                        "correct": false
                    },
                    {
                        "jp": "おやすみ。",
                        "correct": false
                    }
                ]
            }
        ]
    },
    {
        "id": "birthday",
        "title": "Pesta Ulang Tahun Kejutan",
        "themeBadge": "🎂 Tema 15: Pesta Kejutan Ulang Tahun",
        "avatar": "🎉",
        "steps": [
            {
                "narration": "Abang sedang menutup mata Laura dengan kain lembut di depan pintu...",
                "characterName": "Ayang Laura",
                "characterSpeech": "目をかくされてドキドキするよ…どこにつれていくの？",
                "options": [
                    {
                        "jp": "もうすこしだよ。あしあし、きをつけてね！",
                        "correct": true
                    },
                    {
                        "jp": "さようなら！",
                        "correct": false
                    },
                    {
                        "jp": "いただきます！",
                        "correct": false
                    },
                    {
                        "jp": "あたまがいたいです。",
                        "correct": false
                    }
                ]
            },
            {
                "narration": "Lampu ruangan tiba-tiba dinyalakan dan balon warna-warni menghiasi ruangan...",
                "characterName": "Abang Sayang",
                "characterSpeech": "せーの、めをあけて！おたんじょうびおめでとう！",
                "options": [
                    {
                        "jp": "うわあ！びっくりした！ありがとう！！",
                        "correct": true
                    },
                    {
                        "jp": "これはペンです。",
                        "correct": false
                    },
                    {
                        "jp": "あめがふります。",
                        "correct": false
                    },
                    {
                        "jp": "おやすみなさい。",
                        "correct": false
                    }
                ]
            },
            {
                "narration": "Kue tart stroberi dengan lilin menyala sedang dibawa ke meja...",
                "characterName": "Abang Sayang",
                "characterSpeech": "Lauraのすきなイチゴのケーキだよ！ろうそくをふいて！",
                "options": [
                    {
                        "jp": "ふーーっ！（お願いごとをして火をけす）",
                        "correct": true
                    },
                    {
                        "jp": "わたしはくるまです。",
                        "correct": false
                    },
                    {
                        "jp": "さようなら。",
                        "correct": false
                    },
                    {
                        "jp": "きのうねました。",
                        "correct": false
                    }
                ]
            },
            {
                "narration": "Api lilin padam dan tepuk tangan meriah terdengar riang...",
                "characterName": "Abang Sayang",
                "characterSpeech": "なにをお願いしたの？ひみつ？",
                "options": [
                    {
                        "jp": "ずっとAbangといっしょにいられますように、っておねがいしたよ！",
                        "correct": true
                    },
                    {
                        "jp": "いいえ、たべません。",
                        "correct": false
                    },
                    {
                        "jp": "これは本です。",
                        "correct": false
                    },
                    {
                        "jp": "おやすみ。",
                        "correct": false
                    }
                ]
            },
            {
                "narration": "Abang sedang memotong sepotong kue kue lembut bertabur krim...",
                "characterName": "Abang Sayang",
                "characterSpeech": "はい、あーんして！さいしょのひとくちをどうぞ！",
                "options": [
                    {
                        "jp": "あーーん！んん〜、すごく甘くておいしい！",
                        "correct": true
                    },
                    {
                        "jp": "さようなら、ともだち。",
                        "correct": false
                    },
                    {
                        "jp": "わたしはがくせいです。",
                        "correct": false
                    },
                    {
                        "jp": "あたまがいたいです。",
                        "correct": false
                    }
                ]
            },
            {
                "narration": "Abang sedang mengambil kotak kado berpita merah dari lemari...",
                "characterName": "Abang Sayang",
                "characterSpeech": "これ、ぼくからのプレゼントだよ！あけてみて！",
                "options": [
                    {
                        "jp": "わあ、プレゼント！あけてもいい？",
                        "correct": true
                    },
                    {
                        "jp": "いいえ、およぎます。",
                        "correct": false
                    },
                    {
                        "jp": "ただいま。",
                        "correct": false
                    },
                    {
                        "jp": "おはようございます。",
                        "correct": false
                    }
                ]
            },
            {
                "narration": "Laura sedang membuka kotak dan menemukan kalung perak berbentuk bunga sakura...",
                "characterName": "Ayang Laura",
                "characterSpeech": "うわあ…！さくらのネックレス！すごくきれい…！",
                "options": [
                    {
                        "jp": "きにいってくれた？つけてあげるね。",
                        "correct": true
                    },
                    {
                        "jp": "これはえんぴつです。",
                        "correct": false
                    },
                    {
                        "jp": "さようなら。",
                        "correct": false
                    },
                    {
                        "jp": "きのうたべました。",
                        "correct": false
                    }
                ]
            },
            {
                "narration": "Kalung indah itu kini terpasang anggun di leher Laura...",
                "characterName": "Ayang Laura",
                "characterSpeech": "鏡でみたよ！ほんとうにすてき…ずっとたいせつにするね！",
                "options": [
                    {
                        "jp": "Lauraにとても似合ってるよ！うれしいな。",
                        "correct": true
                    },
                    {
                        "jp": "いいえ、ちがいます。",
                        "correct": false
                    },
                    {
                        "jp": "おやすみなさい。",
                        "correct": false
                    },
                    {
                        "jp": "いただきます。",
                        "correct": false
                    }
                ]
            },
            {
                "narration": "Abang sedang menyalakan musik romantis di speaker ruangan...",
                "characterName": "Abang Sayang",
                "characterSpeech": "きょうは特別な日だから、ふたりでダンスでもしようか？",
                "options": [
                    {
                        "jp": "うん！てをつないでいっしょにおどろう！",
                        "correct": true
                    },
                    {
                        "jp": "わたしはねこです。",
                        "correct": false
                    },
                    {
                        "jp": "さようなら。",
                        "correct": false
                    },
                    {
                        "jp": "おはよう。",
                        "correct": false
                    }
                ]
            },
            {
                "narration": "Pesta kejutan berjalan penuh tawa, kehangatan, dan pelukan...",
                "characterName": "Ayang Laura",
                "characterSpeech": "こんなすてきなサプライズ、うまれてはじめて！愛してるよ！",
                "options": [
                    {
                        "jp": "ぼくも世界でいちばん愛してるよ！おめでとう！",
                        "correct": true
                    },
                    {
                        "jp": "はじめまして、よろしく。",
                        "correct": false
                    },
                    {
                        "jp": "ごちそうさまでした。",
                        "correct": false
                    },
                    {
                        "jp": "おやすみなさい。",
                        "correct": false
                    }
                ]
            }
        ]
    }
];

// STATE MANAGEMENT
let currentTheme = null;
let currentStepIndex = 0;
let storyScore = 0;
let userChatHistory = [];

// Buka Story Quiz dengan tema acak dari 15 tema
function openStoryQuiz() {
    // Pilih tema secara acak dari 15 tema
    const randomIndex = Math.floor(Math.random() * storyThemes.length);
    currentTheme = storyThemes[randomIndex];
    currentStepIndex = 0;
    storyScore = 0;
    userChatHistory = [];

    switchView('story-view');
    renderCurrentStoryStep();
}

// Buka tema tertentu jika ingin dipilih
function openSpecificStory(themeId) {
    const found = storyThemes.find(t => t.id === themeId);
    if (found) {
        currentTheme = found;
        currentStepIndex = 0;
        storyScore = 0;
        userChatHistory = [];
        switchView('story-view');
        renderCurrentStoryStep();
    }
}

function renderCurrentStoryStep() {
    const totalSteps = currentTheme.steps.length;
    const step = currentTheme.steps[currentStepIndex];

    // Update Header
    document.getElementById('story-theme-badge').innerText = currentTheme.themeBadge;
    document.getElementById('story-counter').innerText = `Soal ${currentStepIndex + 1} / ${totalSteps}`;

    // Progress Bar
    const progressPercent = (currentStepIndex / totalSteps) * 100;
    document.getElementById('story-progress-fill').style.width = `${progressPercent}%`;

    // Reset feedback & next button
    document.getElementById('story-feedback-box').classList.add('hidden');
    document.getElementById('story-next-btn').classList.add('hidden');

    const chatContainer = document.getElementById('story-chat');
    
    // Jika soal pertama (index 0), bersihkan chat room
    // Jika soal lanjutan (index > 0), JANGAN hapus chat sebelumnya, tapi jadikan abu-abu (chat-past)
    if (currentStepIndex === 0) {
        chatContainer.innerHTML = '';
    } else {
        // Redupkan semua percakapan & narasi sebelumnya jadi abu-abu
        const previousElements = chatContainer.querySelectorAll('.chat-row-character, .chat-row-user, .chat-narration');
        previousElements.forEach(el => el.classList.add('chat-past'));
    }

    // 1. Narasi Kegiatan Baru (Bahasa Indonesia, warna abu-abu aktif)
    const narrationEl = document.createElement('div');
    narrationEl.className = 'chat-narration';
    narrationEl.innerHTML = `<i class="fa-solid fa-location-dot"></i> <span>${step.narration}</span>`;
    chatContainer.appendChild(narrationEl);
    chatContainer.scrollTo({ top: chatContainer.scrollHeight, behavior: 'smooth' });

    // 2. Balon Ucapan Karakter Baru (Bahasa Jepang Murni, warna cerah & aktif)
    setTimeout(() => {
        const charRow = document.createElement('div');
        charRow.className = 'chat-row-character';
        charRow.innerHTML = `
            <div class="chat-avatar">${currentTheme.avatar}</div>
            <div class="chat-bubble-character">
                <span class="char-name">${step.characterName}</span>
                ${step.characterSpeech}
            </div>
        `;
        chatContainer.appendChild(charRow);
        chatContainer.scrollTo({ top: chatContainer.scrollHeight, behavior: 'smooth' });

        // Auto play audio ucapan karakter
        playJapaneseSound(step.characterSpeech);
    }, 350);

    // 3. Render Pilihan Jawaban (Bahasa Jepang Murni, tanpa arti Indo)
    const optionsContainer = document.getElementById('story-options-container');
    optionsContainer.innerHTML = '';

    // Shuffle opsi jawaban
    const shuffledOptions = [...step.options].sort(() => 0.5 - Math.random());
    const labels = ['A', 'B', 'C', 'D'];

    shuffledOptions.forEach((opt, idx) => {
        const btn = document.createElement('button');
        btn.className = 'story-option-btn';
        btn.innerHTML = `
            <span class="opt-badge">${labels[idx] || '•'}</span>
            <span class="opt-text">${opt.jp}</span>
        `;
        btn.onclick = () => selectStoryAnswer(btn, opt, step, shuffledOptions);
        optionsContainer.appendChild(btn);
    });
}

function selectStoryAnswer(selectedBtn, chosenOpt, step, allOptions) {
    // Disable all options
    document.querySelectorAll('.story-option-btn').forEach(b => b.disabled = true);

    const chatContainer = document.getElementById('story-chat');

    // Ubah pertanyaan karakter yang baru saja dijawab menjadi warna abu-abu
    const activeCharRows = chatContainer.querySelectorAll('.chat-row-character:not(.chat-past)');
    activeCharRows.forEach(row => row.classList.add('chat-answered'));

    // Tampilkan balasan user di room chat (bubble sebelah kanan)
    const userRow = document.createElement('div');
    userRow.className = 'chat-row-user';
    userRow.innerHTML = `
        <div class="chat-bubble-user">
            <span class="user-name">Laura ❤️</span>
            ${chosenOpt.jp}
        </div>
        <div class="chat-avatar" style="background: linear-gradient(135deg, var(--violet), var(--sakura));">🌸</div>
    `;
    chatContainer.appendChild(userRow);
    chatContainer.scrollTo({ top: chatContainer.scrollHeight, behavior: 'smooth' });

    // Putar suara Jepang jawaban yang dipilih
    playJapaneseSound(chosenOpt.jp);

    const feedbackBox = document.getElementById('story-feedback-box');
    const feedbackText = document.getElementById('story-feedback-text');

    if (chosenOpt.correct) {
        selectedBtn.classList.add('correct');
        storyScore++;
        feedbackBox.className = 'feedback-box alert-success';
        feedbackText.innerHTML = `🎉 <strong>せいかい！ (Benar!)</strong> Responmu sangat pas dan tepat sayang! ✨`;
    } else {
        selectedBtn.classList.add('wrong');
        // Cari jawaban yang benar untuk dihighlight
        const correctOpt = allOptions.find(o => o.correct);
        document.querySelectorAll('.story-option-btn').forEach(b => {
            const text = b.querySelector('.opt-text').textContent;
            if (correctOpt && text === correctOpt.jp) {
                b.classList.add('correct');
            }
        });
        feedbackBox.className = 'feedback-box alert-danger';
        feedbackText.innerHTML = `😅 Belum tepat sayang. Yang benar: <strong>${correctOpt ? correctOpt.jp : ''}</strong>`;
    }

    feedbackBox.classList.remove('hidden');
    document.getElementById('story-next-btn').classList.remove('hidden');
}

function nextStory() {
    currentStepIndex++;
    if (currentStepIndex < currentTheme.steps.length) {
        renderCurrentStoryStep();
    } else {
        endStoryTheme();
    }
}

function endStoryTheme() {
    switchView('result-view');
    document.getElementById('review-container').classList.add('hidden');

    const totalSteps = currentTheme.steps.length;
    let finalScore = Math.round((storyScore / totalSteps) * 100);
    document.getElementById('final-score').innerText = finalScore;

    const msg = document.getElementById('score-message');
    if (finalScore >= 90) {
        msg.innerHTML = `Luar biasa! Percakapan <strong>${currentTheme.title}</strong> kamu lancar banget sayang! 💖🌸`;
    } else if (finalScore >= 60) {
        msg.innerHTML = `Keren! Percakapan <strong>${currentTheme.title}</strong> udah lumayan paham nih! ✨`;
    } else {
        msg.innerHTML = `Gak apa-apa sayang, yuk coba cerita seru lainnya lagi! Semangat ya! 🤗`;
    }

    // Ubah tombol restart jadi bisa coba tema acak baru
    const restartBtn = document.querySelector('.result-actions .btn-restart');
    if (restartBtn) {
        restartBtn.innerHTML = `<i class="fa-solid fa-dice"></i> Tema Cerita Lain`;
        restartBtn.onclick = () => openStoryQuiz();
    }
}
