// ============================================
// NIHONGO KUISU - MODE PERCAKAPAN
// Mode Santai: 15 Tema Cerita x 10 Soal (150 Soal)
// Mode Susah Banget: 5 Tema Misteri/Bingung x 10 Soal (50 Soal)
// Total: 200 Percakapan Interaktif
// ============================================

const storyThemes = [
  {
    "id": "home",
    "title": "Pulang ke Rumah",
    "themeBadge": "🏠 Tema 1: Pulang ke Rumah",
    "avatar": "🌸",
    "steps": [
      {
        "narration": "Kamu sedang membuka pintu rumah setelah seharian lelah beraktivitas...",
        "characterName": "Adikmu",
        "characterSpeech": "おかえりなさい！つかれたでしょう。",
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
        "narration": "Adikmu sedang membawakan sandal rumah berbulu halus ke dekat pintu...",
        "characterName": "Adikmu",
        "characterSpeech": "スリッパをどうぞ！あし、いたくない。",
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
        "narration": "Adikmu sedang mengambil jaketmu untuk digantung di lemari...",
        "characterName": "Adikmu",
        "characterSpeech": "うわぎをあずかるね。おふろにする。それともごはん。",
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
        "narration": "Kamu selesai mandi air hangat dan sedang duduk santai di sofa...",
        "characterName": "Adikmu",
        "characterSpeech": "おふろ、きもちよかった。おみずをのむ。",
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
        "characterName": "Adikmu",
        "characterSpeech": "きょうはすきなカレーをつくったよ！たべる。",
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
        "narration": "Kamu sedang duduk di depan piring nasi kari hangat...",
        "characterName": "Adikmu",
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
        "narration": "Adikmu sedang menatap penasaran saat kamu mencicipi suapan pertama...",
        "characterName": "Adikmu",
        "characterSpeech": "どう。からくない。おいしい。",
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
        "narration": "Kamu sudah menandaskan semua makanan di atas piring...",
        "characterName": "Adikmu",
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
        "narration": "Adikmu sedang menyalakan televisi untuk menonton anime santai...",
        "characterName": "Adikmu",
        "characterSpeech": "いっしょにアニメでもみながらゆっくりしよう。",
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
        "characterName": "Adikmu",
        "characterSpeech": "きょうもいちにちありがとう。そろそろねようか。",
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
        "narration": "Kamu sedang membuka pintu mobil dan mempersilakan temanmu masuk...",
        "characterName": "Temanmu",
        "characterSpeech": "きょうはどこにドライブにつれていってくれるの。",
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
        "narration": "Kamu sedang menyalakan mesin mobil dan memasang sabuk pengaman...",
        "characterName": "Temanmu",
        "characterSpeech": "シートベルトをしめたよ！じゅんびオッケー。",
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
        "characterName": "Temanmu",
        "characterSpeech": "ちょっとしずかだね。おんがくをかけてもいい。",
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
        "narration": "Kamu sedang menyetir dan tiba di lampu merah pertigaan jalan...",
        "characterName": "Temanmu",
        "characterSpeech": "つぎのしんごう、みぎにまがる。それともひだり。",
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
        "narration": "Temanmu sedang melihat ke luar jendela sambil memegang perutnya...",
        "characterName": "Temanmu",
        "characterSpeech": "ちょっとおなかがすいてきちゃったな…",
        "options": [
          {
            "jp": "ドライブスルーでハンバーガーをかおうか。",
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
        "characterName": "Temanmu",
        "characterSpeech": "なにをたのむ。ポテトもたべる。",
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
        "characterName": "Temanmu",
        "characterSpeech": "はい、どうぞ！ジュースはなににする。",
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
        "characterName": "Temanmu",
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
        "narration": "Angin pantai bertiup sepoi-sepoi dan temanmu merapatkan jaketnya...",
        "characterName": "Temanmu",
        "characterSpeech": "ちょっとかぜがつめたいね。さむくない。",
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
        "narration": "Langit mulai gelap bertabur bintang dan kamu bersiap pulang...",
        "characterName": "Temanmu",
        "characterSpeech": "きょうのドライブ、すごくたのしかった！またいこうね！",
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
        "narration": "Kamu sedang berjalan santai masuk ke dalam pintu otomatis konbini...",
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
        "narration": "Kamu sedang mencari rak makanan di sudut toko...",
        "characterName": "Tenin (Kasir)",
        "characterSpeech": "なにかおさがしですか。おてつだいしましょうか。",
        "options": [
          {
            "jp": "しゃけのおにぎりはどこにありますか。",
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
        "narration": "Kamu sedang memilih minuman di dalam kulkas kaca...",
        "characterName": "Temanmu",
        "characterSpeech": "おちゃとミルクティー、どっちがいいとおもう。",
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
        "narration": "Kamu sedang menaruh semua belanjaan di atas meja kasir...",
        "characterName": "Tenin (Kasir)",
        "characterSpeech": "おべんとうはあたためますか。",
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
        "characterSpeech": "レジぶくろはいかがなさいますか。",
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
        "characterSpeech": "おはしとスプーンはなんぼんおつけしますか。",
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
        "characterSpeech": "ぜんぶで８５０えんになります。おしはらいは。",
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
        "narration": "Kamu dan temanmu sedang berjalan keluar sambil memegang cemilan...",
        "characterName": "Temanmu",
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
        "narration": "Kamu sedang membuka tirai noren kedai ramen legendaris...",
        "characterName": "Tenin (Pelayan)",
        "characterSpeech": "いらっしゃい！なんめいさまでしょうか。",
        "options": [
          {
            "jp": "ふたりです！あいてますか。",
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
        "narration": "Pelayan mengantar kalian ke kursi meja kayu...",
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
        "characterSpeech": "ご注文はおきまりになりましたか。",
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
        "characterSpeech": "めんのかたさはどうなさいますか。",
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
        "characterSpeech": "ギョーザもいかがでしょうか。できたてですよ！",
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
        "narration": "Mangkuk ramen berkuah harum baru saja diletakkan di hadapanmu...",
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
        "narration": "Temanmu sedang meniup kuah ramen yang masih panas mengepul...",
        "characterName": "Temanmu",
        "characterSpeech": "スープがすごくおいしい！そっちのもおいしい。",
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
        "narration": "Kamu sedang merasa haus setelah memakan kuah yang gurih...",
        "characterName": "Tenin (Pelayan)",
        "characterSpeech": "おひやのおかわりはいかがですか。",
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
        "characterName": "Temanmu",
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
        "narration": "Kamu sedang berjalan ke arah kasir di dekat pintu keluar...",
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
        "narration": "Kamu sedang berdiri di depan kelas untuk perkenalan siswa baru...",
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
        "narration": "Guru sedang mempersilakanmu duduk di kursi kosong baris depan...",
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
        "characterSpeech": "よろしくね！どこからきたの。",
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
            "jp": "はい、なんページですか。",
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
        "characterSpeech": "じかんは１０ぷんです。しつもんはありますか。",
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
        "narration": "Kamu sedang menulis dengan rapi di atas buku catatan...",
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
        "characterSpeech": "いっしょにおひるごはんをたべない。",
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
        "characterSpeech": "ほうかごにとしょかんでべんきょうしようよ！いく。",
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
        "narration": "Kamu dan temanmu sedang tiba di gerbang taman sakura yang indah...",
        "characterName": "Temanmu",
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
        "narration": "Kalian sedang berjalan santai menyusuri jalan setapak...",
        "characterName": "Temanmu",
        "characterSpeech": "みてみて！さくらの花がまんかいだよ！きれい。",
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
        "characterName": "Temanmu",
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
        "narration": "Kamu sedang mengeluarkan kamera dari dalam tas...",
        "characterName": "Temanmu",
        "characterSpeech": "わあ、カメラ！いっしょにしゃしんをとろう。",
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
        "narration": "Temanmu sedang berpose tersenyum manis di depan lensa kamera...",
        "characterName": "Temanmu",
        "characterSpeech": "ハイ、チーズ！うまく撮れた。みせて！",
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
        "narration": "Temanmu sedang melihat pedagang dango manis di bawah pohon...",
        "characterName": "Temanmu",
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
        "narration": "Kamu membawa tusukan dango tiga warna yang kenyal manis...",
        "characterName": "Temanmu",
        "characterSpeech": "わあ、ありがとう！ひとくちたべてみて。",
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
        "characterName": "Temanmu",
        "characterSpeech": "たくさんあるいて、ちょっとつかれたね。すこしやすむ。",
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
        "characterName": "Temanmu",
        "characterSpeech": "きょうはいっしょにこれて、すごくうれしい！",
        "options": [
          {
            "jp": "ぼくもいっしょですごくたのしいよ！",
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
        "characterName": "Temanmu",
        "characterSpeech": "またらいねんも、ふたりでさくらをみにこようね！",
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
        "narration": "Kamu sedang melangkah masuk ke butik baju lucu di Harajuku...",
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
        "narration": "Kamu sedang memegang gaun warna pastel yang sangat manis...",
        "characterName": "Tenin (Pelayan Toko)",
        "characterSpeech": "そのワンピース、とてもにんきがあるんですよ！",
        "options": [
          {
            "jp": "すごくかわいいですね！いろちがいはありますか。",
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
        "characterSpeech": "ピンクとホワイトがございます。あわせてみますか。",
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
        "narration": "Kamu sedang mencoba gaun di dalam kamar pas cermin besar...",
        "characterName": "Temanmu",
        "characterSpeech": "みてみて！どうかな、にあってる。",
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
        "characterSpeech": "サイズはいかがでしょうか。きつくないですか。",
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
        "narration": "Kamu sedang ingin menanyakan harga pakaian tersebut...",
        "characterName": "Temanmu",
        "characterSpeech": "これ、いくらくらいするのかな。",
        "options": [
          {
            "jp": "すみません、これはおいくらですか。",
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
        "narration": "Kamu sedang berjalan menuju kasir untuk membayar...",
        "characterName": "Tenin (Pelayan Toko)",
        "characterSpeech": "プレゼントようにおつつみしましょうか。",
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
        "narration": "Kamu sedang menerima kantong belanjaan bermotif pita...",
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
        "narration": "Kamu dan temanmu sedang tiba di stasiun Shibuya yang sangat ramai...",
        "characterName": "Temanmu",
        "characterSpeech": "ひとがたくさんいるね！どこで切符をかうの。",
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
        "narration": "Kamu sedang berdiri di depan mesin tiket otomatis...",
        "characterName": "Temanmu",
        "characterSpeech": "きょうとはいくら。どうやってかうの。",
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
        "narration": "Kamu sedang menanyakan jadwal keberangkatan kereta cepat...",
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
        "narration": "Temanmu sedang melihat kios bento stasiun (ekiben) yang unik...",
        "characterName": "Temanmu",
        "characterSpeech": "でんしゃのなかでたべるエキベンをかわない。",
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
        "narration": "Kalian sedang menaiki eskalator menuju peron 14...",
        "characterName": "Temanmu",
        "characterSpeech": "しんかんせん、もうホームにきてるかな。",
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
        "characterName": "Temanmu",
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
        "characterSpeech": "つめたいお茶やアイスクリームはいかがですか。",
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
        "characterName": "Temanmu",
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
        "narration": "Ponselmu sedang berdering panggilan masuk dari kakakmu...",
        "characterName": "Kakakmu",
        "characterSpeech": "もしもし！いまじかんある。",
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
        "narration": "Kakakmu sedang menyalakan fitur kamera video call...",
        "characterName": "Kakakmu",
        "characterSpeech": "ビデオ通話にしてもいい。かおがみたいよ！",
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
        "narration": "Wajah kakakmu muncul di layar ponsel dengan senyum ramah...",
        "characterName": "Kakakmu",
        "characterSpeech": "わあ！きょうもげんきそうだね！",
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
        "narration": "Kakakmu sedang menanyakan rutinitas harianmu...",
        "characterName": "Kakakmu",
        "characterSpeech": "きょうのごはんはもうたべた。なにたべたの。",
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
        "narration": "Kakakmu sedang menceritakan kejadian lucu di tempat kerja...",
        "characterName": "Kakakmu",
        "characterSpeech": "きょうね、ともだちがおもしろいしっぱいをしたんだよ！",
        "options": [
          {
            "jp": "ええ、なになに。おしえて！",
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
        "characterName": "Kakakmu",
        "characterSpeech": "あはは、おもしろいでしょう。",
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
        "narration": "Kakakmu sedang menanyakan rencana jalan-jalan akhir pekan...",
        "characterName": "Kakakmu",
        "characterSpeech": "こんどのしゅうまつ、なにかしたいことある。",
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
        "characterName": "Kakakmu",
        "characterSpeech": "もう２３じだね。あしたもはあさはやいの。",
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
        "narration": "Kamu sedang menguap kecil sambil merapatkan selimut...",
        "characterName": "Kakakmu",
        "characterSpeech": "ふぁ〜ってあくびしたね！ねむたくなってきた。",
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
        "narration": "Kakakmu bersiap mengakhiri panggilan dengan hangat...",
        "characterName": "Kakakmu",
        "characterSpeech": "じゃあ、ゆっくり休んでね。おやすみ、だいすきだよ！",
        "options": [
          {
            "jp": "うん、おやすみなさい！いいゆめみてね。",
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
        "narration": "Kamu dan temanmu sedang melangkah masuk ke pintu kafe kucing...",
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
        "characterName": "Temanmu",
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
        "characterSpeech": "おのみものはなにになさいますか。",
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
        "characterSpeech": "ねこちゃんのおやつもあげてみますか。",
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
        "narration": "Tiga ekor anak kucing sedang berkumpul mengelilingi temanmu...",
        "characterName": "Temanmu",
        "characterSpeech": "みんなあつまってきちゃった！どうやってあげるの。",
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
        "narration": "Kucing oranye sedang makan dengan lahap dari sendok temanmu...",
        "characterName": "Temanmu",
        "characterSpeech": "おいしそうにたべてる！やってみる。",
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
        "narration": "Seekor kucing hitam sedang tidur nyenyak di pangkuanmu...",
        "characterName": "Temanmu",
        "characterSpeech": "くろねこちゃん、ひざのうえでねちゃったよ！",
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
        "narration": "Temanmu sedang mengelus kepala kucing sebelum berpamitan...",
        "characterName": "Temanmu",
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
        "narration": "Kamu sedang merasa tidak enak badan dan kepalamu pusing...",
        "characterName": "Kakakmu",
        "characterSpeech": "かおいろがわるいよ。どこかいたいの。",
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
        "narration": "Kakakmu sedang mengukur suhu keningmu...",
        "characterName": "Kakakmu",
        "characterSpeech": "ねつがありそうだね。びょういんにいこうか。",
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
        "narration": "Kalian sedang tiba di meja pendaftaran klinik...",
        "characterName": "Uketsuke (Resepsionis)",
        "characterSpeech": "こんにちは！ほけんしょうはおもちですか。",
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
        "narration": "Namamu sedang dipanggil masuk ke dalam ruang dokter...",
        "characterName": "Isha (Dokter)",
        "characterSpeech": "ローラさん、どうぞ！きょうはどうされましたか。",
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
        "narration": "Dokter sedang memeriksa tenggorokanmu...",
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
        "narration": "Kakakmu sedang berjalan ke apotek sebelah untuk mengambil obat...",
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
        "narration": "Kakakmu sedang menyelimutimu di tempat tidur rumah...",
        "characterName": "Kakakmu",
        "characterSpeech": "くすりをのんで、ゆっくりねてね。そばにいるから。",
        "options": [
          {
            "jp": "ありがとう、やさしくしてくれてうれしいよ。",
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
        "narration": "Kamu dan temanmu sedang berdiri di depan istana megah Disneyland...",
        "characterName": "Temanmu",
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
        "narration": "Temanmu sedang melihat toko bando karakter telinga lucu...",
        "characterName": "Temanmu",
        "characterSpeech": "ミニーちゃんのカチューシャをつけたいな！どう。",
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
        "narration": "Kalian sedang melihat peta wahana atraksi...",
        "characterName": "Temanmu",
        "characterSpeech": "さいしょにどのアトラクションにのりたい。",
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
        "narration": "Kamu sedang mengantre tiket antrean kilat (fast pass)...",
        "characterName": "Cast Member",
        "characterSpeech": "こんにちは！なんめいさまでごりようですか。",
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
        "characterName": "Temanmu",
        "characterSpeech": "いいにおい！ポップコーンをたべながらあるかない。",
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
        "characterName": "Temanmu",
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
        "narration": "Temanmu sedang memilih gantungan kunci souvenir di toko cenderamata...",
        "characterName": "Temanmu",
        "characterSpeech": "おともだちにおみやげをかいたいな。どれがいいとおもう。",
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
        "characterName": "Temanmu",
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
        "characterName": "Temanmu",
        "characterSpeech": "きょうはいちにち、ほんとうにありがとう！またいこうね！",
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
        "narration": "Kamu dan temanmu sedang tiba di tepi pantai pasir putih Okinawa...",
        "characterName": "Temanmu",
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
        "characterName": "Temanmu",
        "characterSpeech": "日差しがつよいね。日焼け止めをぬった。",
        "options": [
          {
            "jp": "ぬったよ！そっちもぬってあげるね。",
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
        "narration": "Kamu sedang membuka payung pantai dan merebahkan handuk...",
        "characterName": "Temanmu",
        "characterSpeech": "パラソルのした、すずしいね！うみでおよぐ。",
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
        "narration": "Air laut terasa segar saat menyentuh kakimu...",
        "characterName": "Temanmu",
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
        "characterSpeech": "こんにちは！カヤックツアーはいかがですか。",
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
        "characterName": "Temanmu",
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
        "characterName": "Temanmu",
        "characterSpeech": "のどがかわいたね。かき氷をたべない。",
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
        "characterName": "Temanmu",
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
        "narration": "Temanmu sedang menemukan cangkang kerang berwarna merah muda...",
        "characterName": "Temanmu",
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
        "characterName": "Temanmu",
        "characterSpeech": "沖縄の海、一生わすれないよ。つれてきてくれてありがとう！",
        "options": [
          {
            "jp": "ぼくもこれて最高にしあわせだよ！",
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
        "narration": "Kamu dan temanmu sedang melangkah masuk ke restoran kaitenzushi...",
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
        "characterName": "Temanmu",
        "characterSpeech": "おすしが目の前をくるくる回ってる！たのしい！",
        "options": [
          {
            "jp": "なにからたべる。すきなお皿をとっていいよ！",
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
        "narration": "Temanmu sedang menekan dispenser air panas di tepi meja...",
        "characterName": "Temanmu",
        "characterSpeech": "あたたかいお茶をいれるね。そっちのもいれようか。",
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
        "narration": "Temanmu sedang melihat layar sentuh pemesanan di dinding meja...",
        "characterName": "Temanmu",
        "characterSpeech": "タッチパネルでもちゅうもんできるんだね！サーモンたのもっかな。",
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
        "characterName": "Temanmu",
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
        "characterName": "Temanmu",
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
        "narration": "Temanmu sedang menikmati rasa gurih sushi salmon...",
        "characterName": "Temanmu",
        "characterSpeech": "んん〜！すごくやわらかくておいしい！",
        "options": [
          {
            "jp": "おいしくてよかった！つぎはエビもたべる。",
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
        "characterName": "Temanmu",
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
        "characterName": "Temanmu",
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
        "narration": "Kakakmu sedang menutup matamu dengan kain lembut di depan pintu...",
        "characterName": "Temanmu",
        "characterSpeech": "目をかくされてドキドキするよ…どこにつれていくの。",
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
        "characterName": "Kakakmu",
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
        "characterName": "Kakakmu",
        "characterSpeech": "イチゴのケーキだよ！ろうそくをふいて！",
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
        "characterName": "Kakakmu",
        "characterSpeech": "なにをお願いしたの。ひみつ。",
        "options": [
          {
            "jp": "ずっとみんなで仲良くいられますように、っておねがいしたよ！",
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
        "narration": "Kakakmu sedang memotong sepotong kue lembut bertabur krim...",
        "characterName": "Kakakmu",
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
        "narration": "Kakakmu sedang mengambil kotak kado berpita merah dari lemari...",
        "characterName": "Kakakmu",
        "characterSpeech": "これ、ぼくからのプレゼントだよ！あけてみて！",
        "options": [
          {
            "jp": "わあ、プレゼント！あけてもいい。",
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
        "narration": "Kamu sedang membuka kotak dan menemukan kalung perak berbentuk bunga sakura...",
        "characterName": "Temanmu",
        "characterSpeech": "うわあ…！さくらのネックレス！すごくきれい…！",
        "options": [
          {
            "jp": "きにいってくれた。つけてあげるね。",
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
        "narration": "Kalung indah itu kini terpasang anggun di lehermu...",
        "characterName": "Temanmu",
        "characterSpeech": "鏡でみたよ！ほんとうにすてき…ずっとたいせつにするね！",
        "options": [
          {
            "jp": "とても似合ってるよ！うれしいな。",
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
        "narration": "Kakakmu sedang menyalakan musik santai di speaker ruangan...",
        "characterName": "Kakakmu",
        "characterSpeech": "きょうは特別な日だから、ふたりでダンスでもしようか。",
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
        "characterName": "Temanmu",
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

const hardStoryThemes = [
  {
    "id": "mansion_mystery",
    "title": "Misteri Kamar Terkunci Mansion Salju",
    "themeBadge": "🕵️‍♂️ MODE SUSAH: Kamar Terkunci",
    "avatar": "🕵️‍♂️",
    "difficulty": "hard",
    "steps": [
      {
        "narration": "Lampu mansion mendadak padam dan jam kuno berdentang 13 kali. Detektif Kogure menatap tajam ke arahmu...",
        "characterName": "Detektif Kogure",
        "characterSpeech": "停電の最中、あなたがたが現場の離れにいなかったとは、到底言い切れないはずですが。",
        "options": [
          {
            "jp": "いえ、私たちはその時間、ずっと本館の食堂で執事とお茶を飲んでおりました。",
            "correct": true
          },
          {
            "jp": "はい、その通りで部屋にいなかったと言い切ることはできません。",
            "correct": false
          },
          {
            "jp": "外部から怪しい人物が侵入した形跡があるのではないでしょうか。",
            "correct": false
          },
          {
            "jp": "掛け時計が壊れていたため、正確な時刻は誰にも分かりません。",
            "correct": false
          }
        ]
      },
      {
        "narration": "Detektif menunjukkan kunci pintu yang patah dua di dalam lubang kunci bagian dalam...",
        "characterName": "Detektif Kogure",
        "characterSpeech": "内側から施錠された痕跡がある以上、密室殺人を実行した犯人はまだ屋敷の中に潜んでいる！",
        "options": [
          {
            "jp": "隙間からピアノ線を用いれば、外側から内鍵を操作する偽装工作が可能です。",
            "correct": true
          },
          {
            "jp": "鍵が折れている以上、誰も部屋に出入りできなかったのは明白です。",
            "correct": false
          },
          {
            "jp": "被害者が発狂して自ら内側から鍵をへし折ったに違いありません。",
            "correct": false
          },
          {
            "jp": "通気口から小鳥や小動物が入り込んで鍵を回した可能性もあります。",
            "correct": false
          }
        ]
      },
      {
        "narration": "Pelayan mansion gemetar sambil bersaksi melihat sosok bayangan hitam di tangga jam 21.00...",
        "characterName": "Pelayan Mansion",
        "characterSpeech": "午後９時ちょうど、２階の廊下を黒いマントの影が駆け抜けるのを見ました！本当です！",
        "options": [
          {
            "jp": "停電が起きたのは９時半ですから、その時刻にわざわざ走る理由と矛盾します。",
            "correct": true
          },
          {
            "jp": "幽霊の目撃情報なら、事件の捜査には何ら信憑性がありません。",
            "correct": false
          },
          {
            "jp": "私も９時に同じ怪しい人影を目撃しましたので間違いありません。",
            "correct": false
          },
          {
            "jp": "時計の針が５分狂っていたため、証言の時刻は信用に値します。",
            "correct": false
          }
        ]
      },
      {
        "narration": "Secangkir kopi di samping korban mengeluarkan aroma manis yang mirip kacang almond pahit...",
        "characterName": "Dokter Forensik",
        "characterSpeech": "カップから青酸系毒物の反応が出た。しかし被害者が毒を飲む必然性が見当たらない。",
        "options": [
          {
            "jp": "角砂糖ではなく、あらかじめスプーンの裏側に毒物が塗布されていたのです。",
            "correct": true
          },
          {
            "jp": "良い香りが漂っているので、単なる上質な砂糖の匂いでしょう。",
            "correct": false
          },
          {
            "jp": "被害者は喉が渇いていたため、毒と知りつつ自ら飲み干したのです。",
            "correct": false
          },
          {
            "jp": "私がスプーンを舐めて毒の種類を確かめて差し上げましょうか。",
            "correct": false
          }
        ]
      },
      {
        "narration": "Di luar jendela kamar lantai dua yang bersalju, hanya ada jejak kaki mengarah ke DALAM kamar...",
        "characterName": "Detektif Kogure",
        "characterSpeech": "雪の上に残された足跡は窓へ向かう一方向のみ。犯人は空へ飛び去ったとでも言うのか。",
        "options": [
          {
            "jp": "靴を逆向きに履いて後退しながら侵入すれば、偽の逃走経路を偽造できます。",
            "correct": true
          },
          {
            "jp": "犯人は翼の生えた怪盗で、屋根の上から飛び降りて逃走しました。",
            "correct": false
          },
          {
            "jp": "屋敷の熱気で途中の雪が解け、片方の足跡だけが消失したのです。",
            "correct": false
          },
          {
            "jp": "窓から傘を開いてパラシュートのように雪原へ着地したのです。",
            "correct": false
          }
        ]
      },
      {
        "narration": "Sepotong robekan jas wol abu-abu mahal ditemukan tersangkut di kait teralis jendela...",
        "characterName": "Detektif Kogure",
        "characterSpeech": "この屋敷内で高級な灰色スーツを所持している者を直ちに拘束すべきだ！",
        "options": [
          {
            "jp": "現場にあった被害者自身の古い予備スーツの切れ端か、まず繊維鑑定すべきです。",
            "correct": true
          },
          {
            "jp": "今夜灰色の服を着ている宿泊者を全員、共犯として牢屋へ入れましょう。",
            "correct": false
          },
          {
            "jp": "カーテンの布地が強風で裂けて鍵に引っかかっただけにすぎません。",
            "correct": false
          },
          {
            "jp": "私の持っているスーツと同じ色合いですが、決して私のではありません。",
            "correct": false
          }
        ]
      },
      {
        "narration": "Tuan muda pewaris rumah mendadak histeris dan menunjuk ke arahmu...",
        "characterName": "Tuan Muda Pewaris",
        "characterSpeech": "お前たちだ！遺産相続の話を立ち聞きして、叔父さんを亡き者にしたんだろう！",
        "options": [
          {
            "jp": "遺言書の変更内容を知り得たのは、金庫の暗証番号を持つあなただけです。",
            "correct": true
          },
          {
            "jp": "そうです、私たちがお金を独り占めするためにすべて仕組んだ罠です。",
            "correct": false
          },
          {
            "jp": "遺産なんて欲しくありませんから、私には全く関係のないことです。",
            "correct": false
          },
          {
            "jp": "遺産の話は後回しにして、冷めないうちに夕飯を食べに行きましょう。",
            "correct": false
          }
        ]
      },
      {
        "narration": "Detektif menemukan perangkat perekam kaset mini tersembunyi di dalam cerobong perapian...",
        "characterName": "Detektif Kogure",
        "characterSpeech": "なぜ犯人は暖炉の中にタイマー付きの録音機などを仕掛けていたのだ。",
        "options": [
          {
            "jp": "悲鳴の音声を時間差で再生し、死亡推定時刻の偽のアリバイを成立させるためです。",
            "correct": true
          },
          {
            "jp": "暖炉の煙の温度を測るための最新式の測定器だったのではないでしょうか。",
            "correct": false
          },
          {
            "jp": "サンタクロースへの伝言を残すために子供が隠した悪戯でしょう。",
            "correct": false
          },
          {
            "jp": "単なる目覚まし時計の代わりにラジオをセットしていただけです。",
            "correct": false
          }
        ]
      },
      {
        "narration": "Tuan muda terpojok dan panik hendak melemparkan botol kaca kecil ke dalam bara api...",
        "characterName": "Tuan Muda Pewaris",
        "characterSpeech": "くそっ…！余計な推理をしやがって！証拠の薬瓶さえ灰になればお終いだ！",
        "options": [
          {
            "jp": "その瓶の注ぎ口に付着した指紋と購入履歴が、あなたの犯行を証明しています！",
            "correct": true
          },
          {
            "jp": "火の中に投げ込むと有毒ガスが発生するので、トイレに流してください。",
            "correct": false
          },
          {
            "jp": "私にはもう何も分かりませんので、警察が来るまで待機します。",
            "correct": false
          },
          {
            "jp": "綺麗なガラス瓶なので、捨てるくらいなら私に譲っていただけますか。",
            "correct": false
          }
        ]
      },
      {
        "narration": "Polisi mendobrak pintu salju dan memborgol pelaku. Detektif Kogure memberi hormat takzim...",
        "characterName": "Detektif Kogure",
        "characterSpeech": "難解を極めた密室の謎を暴くとは…君の洞察力には脱帽したよ。見事だった。",
        "options": [
          {
            "jp": "複雑な嘘も、丹念に矛盾を解きほぐせば真実に辿り着くものです。",
            "correct": true
          },
          {
            "jp": "最初から勘で怪しいと思った人を適当に指名しただけですよ。",
            "correct": false
          },
          {
            "jp": "事件が解決した報酬金は、銀行振込ではなく現金で受け取れますか。",
            "correct": false
          },
          {
            "jp": "もう雪山の館には懲り懲りですので、朝一番の汽車で帰ります。",
            "correct": false
          }
        ]
      }
    ]
  },
  {
    "id": "time_loop",
    "title": "Stasiun Kisaragi & Loop Waktu",
    "themeBadge": "⏳ MODE SUSAH: Loop Stasiun Kisaragi",
    "avatar": "⌛",
    "difficulty": "hard",
    "steps": [
      {
        "narration": "Kereta terakhir mendadak mengerem di terowongan gelap gulita. Jarum jam tanganmu berputar mundur liar...",
        "characterName": "Masinis Bayangan",
        "characterSpeech": "当列車は無限循環線『きさらぎ駅』に到着。下車なさらぬ限り、記憶は消滅します。",
        "options": [
          {
            "jp": "路線図に存在しない駅に下車することは、時空の特異点に囚われる罠ではありませんか。",
            "correct": true
          },
          {
            "jp": "終点なら早く降りたいので、ドアを開けて外の空気を吸いに出ます。",
            "correct": false
          },
          {
            "jp": "乗車券を紛失してしまったので、改札を出ずに車内で寝て過ごします。",
            "correct": false
          },
          {
            "jp": "終電を逃すと困るので、このまま始発列車として折り返してください。",
            "correct": false
          }
        ]
      },
      {
        "narration": "Di peron berkabut tebal, sebuah cermin stasiun menampilkan bayanganmu yang bergerak 3 detik lebih cepat...",
        "characterName": "Bayangan Cermin",
        "characterSpeech": "過去の自分よ…この駅の改札を通るな！警告を無視すれば二度と明日へ進めない！",
        "options": [
          {
            "jp": "未来の自分が警告しているなら、線路に沿って逆走し光の歪みを探すべきです。",
            "correct": true
          },
          {
            "jp": "不気味な鏡をハンマーで粉々に割ってしまえば、呪いは解けるはずです。",
            "correct": false
          },
          {
            "jp": "鏡の中の自分とじゃんけんをして勝った方の指示に従いましょう。",
            "correct": false
          },
          {
            "jp": "疲れたのでホームの木製ベンチに座って、朝の始発を待ちます。",
            "correct": false
          }
        ]
      },
      {
        "narration": "Telepon umum koin tua berdering nyaring di peron. Suara rekaman aneh berbisik di gagang telepon...",
        "characterName": "Suara Misterius Telepon",
        "characterSpeech": "太鼓の音が響く森へ進め…さすれば貴方様の元の肉体へ案内して差し上げよう…",
        "options": [
          {
            "jp": "都市伝説における太鼓の誘いは陽動工作です。音とは真逆の坑道を目指します。",
            "correct": true
          },
          {
            "jp": "お祭りの太鼓の音なら楽しそうですから、森へ急いで向かいましょう。",
            "correct": false
          },
          {
            "jp": "受話器のボタンを１１０番でプッシュして警察の救援を要請します。",
            "correct": false
          },
          {
            "jp": "電話ボックスのドアを閉めて、外の音が止むまで耳を塞ぎます。",
            "correct": false
          }
        ]
      },
      {
        "narration": "Sosok pria tua berseragam masinis tahun 1970-an menghalangi jalan rel dengan lentera hijau...",
        "characterName": "Masinis 1970",
        "characterSpeech": "私はここで５０年間ループを繰り返している。抜け出そうとする意志こそが無駄なのだ。",
        "options": [
          {
            "jp": "５０年間生存できている事実こそ、外界と物質・酸素が循環している決定的証拠です！",
            "correct": true
          },
          {
            "jp": "それでは私も脱出を諦めて、あなたと一緒にここで余生を過ごします。",
            "correct": false
          },
          {
            "jp": "５０年前の東京オリンピックの思い出話を詳しく聞かせてください。",
            "correct": false
          },
          {
            "jp": "持っている古いランタンを燃料ごと私に譲っていただけませんか。",
            "correct": false
          }
        ]
      },
      {
        "narration": "Jarum jam di menara stasiun mendadak berputar kencang, menandakan siklus loop akan me-reset seluruh memori...",
        "characterName": "Kakakmu",
        "characterSpeech": "記憶のリセットが始まる！次の周回に僕たちの記憶を継承する手立てはあるのか！",
        "options": [
          {
            "jp": "肉体に強い痛覚のアンカーと意味ある傷跡を刻み、無意識の違和感を残すのです！",
            "correct": true
          },
          {
            "jp": "目を閉じて１から１０００まで声に出して数え続ければ記憶は消えません。",
            "correct": false
          },
          {
            "jp": "スマートフォンのメモ帳に文章を残せば、電子データは維持されます。",
            "correct": false
          },
          {
            "jp": "お互いの服の裾を強く結び合えば、精神も肉体も離れ離れになりません。",
            "correct": false
          }
        ]
      },
      {
        "narration": "Di dinding terowongan muncul tulisan kanji bercahaya: 『初めが終わりであり、終わりが初めなり』...",
        "characterName": "Entitas Stasiun",
        "characterSpeech": "答えを間違えれば、この虚無の空間で永久に同じ秒数を数え続けることになる。",
        "options": [
          {
            "jp": "始点と終点が一致するウロボロスの輪…ゼロの地点で時間を停止させるのが正解です。",
            "correct": true
          },
          {
            "jp": "言葉遊びに過ぎないので、無視して前へ走り抜けるのが一番です。",
            "correct": false
          },
          {
            "jp": "人生は始まりと終わりがあるから美しいという道徳的な教えですね。",
            "correct": false
          },
          {
            "jp": "壁の文字を黒ペンで塗りつぶしてしまえば、試練は無効化されます。",
            "correct": false
          }
        ]
      },
      {
        "narration": "Dua pintu terowongan terbuka: Pintu Merah menuju masa lalu, Pintu Biru menuju masa depan yang tak pasti...",
        "characterName": "Masinis Bayangan",
        "characterSpeech": "過去を選べば失った日々をやり直せる。未来を選べば存在が崩壊するリスクがあるぞ。",
        "options": [
          {
            "jp": "既知の過去へ逃避すればループは完結してしまう。不確実な未来のドアを開きます！",
            "correct": true
          },
          {
            "jp": "後悔がたくさんあるので、赤い扉を通って小学生の頃からやり直します。",
            "correct": false
          },
          {
            "jp": "どちらも危険ですから、扉の間にある壁を壊して道を作りましょう。",
            "correct": false
          },
          {
            "jp": "コイントスをして表が出たら赤、裏が出たら青にする運任せにします。",
            "correct": false
          }
        ]
      },
      {
        "narration": "Ruang terowongan mulai runtuh seperti pecahan kaca cermin raksasa...",
        "characterName": "Kakakmu",
        "characterSpeech": "足元が崩れていく！僕の手を絶対に離さないでくれ！",
        "options": [
          {
            "jp": "絶対に離さない！ふたりの意識を同期させて特異点の中心へ跳ぼう！",
            "correct": true
          },
          {
            "jp": "重いから私の手を離して、先だけでも助かって！",
            "correct": false
          },
          {
            "jp": "落ちたら痛そうだから、下に向かって毛布を投げてください！",
            "correct": false
          },
          {
            "jp": "神様仏様、どうか私たちを元の布団の上へ戻してください！",
            "correct": false
          }
        ]
      },
      {
        "narration": "Di dalam pusaran waktu putih, bisikan entitas gaib mencoba membujuk pikiranmu...",
        "characterName": "Suara Bisikan Waktu",
        "characterSpeech": "現実に戻れば、待っているのは退屈な日常と辛い現実だけですよ…ここが楽でしょう。",
        "options": [
          {
            "jp": "不完全で不条理な日常だからこそ、自分の足で切り拓く価値があるのです！",
            "correct": true
          },
          {
            "jp": "確かに学校や仕事に行くのは面倒なので、ここに残るのも悪くありません。",
            "correct": false
          },
          {
            "jp": "退屈な日常をアニメの世界に変えてくれるなら残ってもいいですよ。",
            "correct": false
          },
          {
            "jp": "私は誰で、ここはどこで、何の話をしているのか分からなくなりました。",
            "correct": false
          }
        ]
      },
      {
        "narration": "Matahari pagi menyilaukan mata. Suara pengumuman stasiun Shinjuku terdengar jernih di telinga...",
        "characterName": "Temanmu",
        "characterSpeech": "…はっ！電車のアナウンス…私たち、本当に現実の朝に戻ってこれたの…",
        "options": [
          {
            "jp": "ええ、時計の針も正しく進んでいる。悪夢のループを打ち破ったんだよ！",
            "correct": true
          },
          {
            "jp": "夢オチだったみたいだから、もう一回寝て異世界に行ってみよう。",
            "correct": false
          },
          {
            "jp": "まだここも偽物の現実かもしれないので、周囲の人に噛み付いてみます。",
            "correct": false
          },
          {
            "jp": "駅弁を買い忘れたので、もう一度きさらぎ駅へ戻る電車に乗りましょう。",
            "correct": false
          }
        ]
      }
    ]
  },
  {
    "id": "spy_interrogation",
    "title": "Interogasi Agen Ganda di Bunker",
    "themeBadge": "🕶️ MODE SUSAH: Interogasi Agen Ganda",
    "avatar": "🕶️",
    "difficulty": "hard",
    "steps": [
      {
        "narration": "Kamu diikat di kursi besi bunker bawah tanah. Komandan Kuroda menghembuskan asap cerutu dengan sorot mata dingin...",
        "characterName": "Komandan Kuroda",
        "characterSpeech": "極秘データが漏洩した時刻、貴官の端末からアクセス記録が検出された。弁明を伺おう。",
        "options": [
          {
            "jp": "ログのIP偽装痕跡と踏み台サーバーの逆探知データを精査いただければ、冤罪は明白です。",
            "correct": true
          },
          {
            "jp": "申し訳ございません、出来心で国家機密ファイルを閲覧してしまいました。",
            "correct": false
          },
          {
            "jp": "パソコンが壊れていたので、私はキーボードに一切触れておりません。",
            "correct": false
          },
          {
            "jp": "誰かが私の机に忍び寄ってコーヒーをこぼしたせいで誤作動したのです。",
            "correct": false
          }
        ]
      },
      {
        "narration": "Kuroda melempar selembar foto rahasia ke atas meja besi: foto pertemuan di kafe diplomatik...",
        "characterName": "Komandan Kuroda",
        "characterSpeech": "敵国諜報員との密会現場だ。これでも身の潔白を主張されるおつもりか。",
        "options": [
          {
            "jp": "それは二重スパイをあぶり出すため、本部の上長から直接下命された接触任務です。",
            "correct": true
          },
          {
            "jp": "たまたまカフェで相席になっただけで、世間話をしていたにすぎません。",
            "correct": false
          },
          {
            "jp": "写真に写っている人物は私によく似たドッペルゲンガーに違いありません。",
            "correct": false
          },
          {
            "jp": "敵国のスパイの顔がタイプだったため、個人的にお茶に誘っただけです。",
            "correct": false
          }
        ]
      },
      {
        "narration": "Kuroda menyalakan alat pendeteksi kebohongan (polygraph) dan memasang sensor di jarimu...",
        "characterName": "Komandan Kuroda",
        "characterSpeech": "質問に『はい』か『いいえ』のみで答えよ。組織を裏切る意志を一度でも抱いたか。",
        "options": [
          {
            "jp": "いいえ。組織への忠誠と任務完遂こそが、私の行動原理のすべてであります。",
            "correct": true
          },
          {
            "jp": "はい。給料が安いので何度も転職したいと考えておりました。",
            "correct": false
          },
          {
            "jp": "質問の意味が哲学的すぎて、二者択一では返答に窮してしまいます。",
            "correct": false
          },
          {
            "jp": "ポリグラフの針が壊れているので、私の脈拍を測るのは不可能です。",
            "correct": false
          }
        ]
      },
      {
        "narration": "Sebuah amplop cokelat tebal diletakkan di hadapanmu berisi tiket pesawat satu arah ke luar negeri...",
        "characterName": "Komandan Kuroda",
        "characterSpeech": "自白書に署名すれば、このパスポートと裏金で国外へ逃がしてやってもよいのだが。",
        "options": [
          {
            "jp": "身に覚えのない罪を認めて逃亡すれば、真の裏切り者を利するだけの罠です。",
            "correct": true
          },
          {
            "jp": "助けていただけるなら喜んでサインして、南の島へ高跳びいたします。",
            "correct": false
          },
          {
            "jp": "パスポートの写真の写りが悪いので、取り直してから署名させてください。",
            "correct": false
          },
          {
            "jp": "お金の金額が少なすぎるので、倍額にしてくだされば考えましょう。",
            "correct": false
          }
        ]
      },
      {
        "narration": "Lampu bunker mendadak berkedip dan alarm penyusup berbunyi nyaring di luar lorong...",
        "characterName": "Komandan Kuroda",
        "characterSpeech": "何者かが貴官を救出するために突入してきたようだ。やはり内通者の仕業か！",
        "options": [
          {
            "jp": "私を口封じするために消そうとしている敵部隊の暗殺班です！銃をお貸しください！",
            "correct": true
          },
          {
            "jp": "私の頼もしい仲間が助けに来てくれました！降伏なさい、司令官！",
            "correct": false
          },
          {
            "jp": "火事の避難訓練だと思いますので、煙を吸わないよう姿勢を低くしましょう。",
            "correct": false
          },
          {
            "jp": "手錠を外してくれたら、一人で地下通路からこっそり逃走します。",
            "correct": false
          }
        ]
      },
      {
        "narration": "Seorang agen bertopeng mendobrak pintu bunker dan mengarahkan senapan ke kepala Kuroda...",
        "characterName": "Agen Bertopeng",
        "characterSpeech": "司令官、そこまでだ。暗号コードを渡せば命だけは助けてやる。",
        "options": [
          {
            "jp": "その男の足元を払え！司令官、防弾机の陰へ退避してください！",
            "correct": true
          },
          {
            "jp": "そうです、さっさと暗号コードを渡して命乞いをした方が身のためですよ。",
            "correct": false
          },
          {
            "jp": "私の手錠の鍵を先に開けてくれたら、どちらの味方をするか決めます。",
            "correct": false
          },
          {
            "jp": "銃撃戦はうるさいので、耳栓をして部屋の隅で丸くなっています。",
            "correct": false
          }
        ]
      },
      {
        "narration": "Kamu berhasil melumpuhkan agen bertopeng dan merebut kartu aksesnya...",
        "characterName": "Komandan Kuroda",
        "characterSpeech": "見事な身のこなしだ…だが、なぜ私を助けた。私が誤認尋問していたにも関わらず。",
        "options": [
          {
            "jp": "私怨よりも国家の安全保障と真の黒幕の特定を最優先すべきだからです。",
            "correct": true
          },
          {
            "jp": "あなたに恩を売っておけば、後で昇進させてくれると思ったからです。",
            "correct": false
          },
          {
            "jp": "手が滑って敵を倒してしまっただけで、助けるつもりはありませんでした。",
            "correct": false
          },
          {
            "jp": "映画の主人公のようなカッコいいアクションシーンを演じたかったからです。",
            "correct": false
          }
        ]
      },
      {
        "narration": "Di layar monitor pengawas terungkap wajah asli dalang pengkhianat: wakil direktur sendiri!...",
        "characterName": "Komandan Kuroda",
        "characterSpeech": "本部の副長官自らが機密を売買していたのか…！貴官を疑った非礼を詫びる。",
        "options": [
          {
            "jp": "謝罪は不要です。直ちに副長官の通信回線を遮断し、身柄を確保しましょう！",
            "correct": true
          },
          {
            "jp": "無実の人間を拷問した罪は重いですよ。損害賠償を請求させていただきます。",
            "correct": false
          },
          {
            "jp": "最初から副長官が怪しいと分かっていたのに、教えなかった私が悪いのです。",
            "correct": false
          },
          {
            "jp": "もう疲れたので、今回の事件の手柄は全て司令官に差し上げます。",
            "correct": false
          }
        ]
      },
      {
        "narration": "Wakil direktur menyandera server utama dan mengancam meledakkan seluruh pangkalan...",
        "characterName": "Wakil Direktur Berkhianat",
        "characterSpeech": "ここまで辿り着くとはな…だが起爆コードは私の網膜データと連動している！",
        "options": [
          {
            "jp": "外部EMPパルスを照射して起爆装置のみを無力化すれば、起爆は防げます！",
            "correct": true
          },
          {
            "jp": "一緒に爆破されて天国へ行きましょう！さようなら、皆さん！",
            "correct": false
          },
          {
            "jp": "網膜スキャナーに私の目を押し当てて、システムを混乱させてみます。",
            "correct": false
          },
          {
            "jp": "あと５分待ってください、遺書をスマートフォンで送信したいです。",
            "correct": false
          }
        ]
      },
      {
        "narration": "Sistem berhasil dilumpuhkan tepat waktu. Kuroda menyodorkan lencana agen khusus kelas satu kepadamu...",
        "characterName": "Komandan Kuroda",
        "characterSpeech": "危機を救ったのは君の鋼の忠誠心と冷徹な知性だ。特務課のチーフとして任命したい。",
        "options": [
          {
            "jp": "謹んで拝命いたします。祖国の平和と正義のために全霊を捧げる所存です。",
            "correct": true
          },
          {
            "jp": "給料が３倍になって有給休暇が取れるなら、引き受けても構いません。",
            "correct": false
          },
          {
            "jp": "スパイ活動には飽きたので、明日からカフェの店員として働きます。",
            "correct": false
          },
          {
            "jp": "このバッジは純金製ですか。換金できるか質屋で査定してきますね。",
            "correct": false
          }
        ]
      }
    ]
  },
  {
    "id": "black_company_interview",
    "title": "Wawancara Direksi Gedung Lantai 50",
    "themeBadge": "🏢 MODE SUSAH: Wawancara Eksekutif",
    "avatar": "💼",
    "difficulty": "hard",
    "steps": [
      {
        "narration": "Pintu ruang wawancara lantai 50 terbuka. Tiga direktur berwajah dingin menatapmu tanpa ekspresi...",
        "characterName": "Presiden Direktur",
        "characterSpeech": "失礼ですが、志望動機が『自己成長のため』とある。弊社は慈善事業ではないのだが。",
        "options": [
          {
            "jp": "自己の能力伸長を梃子とし、御社の利益最大化と市場開拓に貢献する所存でございます。",
            "correct": true
          },
          {
            "jp": "はい、早く一人前になって給料をたくさん稼ぎたいからでございます。",
            "correct": false
          },
          {
            "jp": "慈善事業だと思い込んで応募してしまった私の調査不足をお詫びします。",
            "correct": false
          },
          {
            "jp": "自己成長できない会社などこちらから願い下げですので辞退いたします。",
            "correct": false
          }
        ]
      },
      {
        "narration": "Direktur SDM membuka dokumen tes psikologimu yang bertuliskan skor kepatuhan 99%...",
        "characterName": "Direktur SDM",
        "characterSpeech": "上司の指示が法律に抵触する恐れがある場合、貴殿は組織の利益と法令順守のどちらを優先するか。",
        "options": [
          {
            "jp": "コンプライアンス遵守が長期的な組織防衛に資するため、適法な是正案を進言いたします。",
            "correct": true
          },
          {
            "jp": "会社に雇われている以上、違法行為であっても上司の命令には絶対服従します。",
            "correct": false
          },
          {
            "jp": "即座に週刊誌と労働基準監督署に証拠を告発して上司を失脚させます。",
            "correct": false
          },
          {
            "jp": "難しい法律のことは分かりかねますので、知らなかったことにして働きます。",
            "correct": false
          }
        ]
      },
      {
        "narration": "Direktur Keuangan meletakkan secangkir teh panas yang meluap ke atas berkas resumemu...",
        "characterName": "Direktur Keuangan",
        "characterSpeech": "おや、お茶をこぼしてしまった。履歴書が汚れて読めなくなってしまったが、どうする。",
        "options": [
          {
            "jp": "予備の職務経歴書を持参しております。机をお拭きしますので、こちらをお納めください。",
            "correct": true
          },
          {
            "jp": "大事な私の書類を汚すなんて失礼極まりない役員の方々ですね！",
            "correct": false
          },
          {
            "jp": "読めないなら仕方ありませんので、口頭で最初から全て暗唱いたします。",
            "correct": false
          },
          {
            "jp": "濡れた紙をドライヤーでお乾かししますので、コンセントをお借りできますか。",
            "correct": false
          }
        ]
      },
      {
        "narration": "Presiden Direktur mendadak memberikan tes studi kasus di papan tulis digital...",
        "characterName": "Presiden Direktur",
        "characterSpeech": "弊社の主力製品に重大な欠陥が発覚した。隠蔽すれば莫大な利益、公表すれば倒産危機だ。",
        "options": [
          {
            "jp": "即時公表と自主回収を行い、誠実な情報開示でブランド価値の致命的失墜を未然に防ぎます。",
            "correct": true
          },
          {
            "jp": "株主と世間に知られる前に隠蔽し、事故が起きたら現場の責任にすり替えます。",
            "correct": false
          },
          {
            "jp": "倒産したら失業してしまいますので、他社へ転職するまで黙秘を貫きます。",
            "correct": false
          },
          {
            "jp": "欠陥を逆手にとって『スリル満点の新機能』として売り出せば売れるはずです。",
            "correct": false
          }
        ]
      },
      {
        "narration": "Direktur SDM menatap jam tangan emasnya dan menghela napas panjang seolah bosan...",
        "characterName": "Direktur SDM",
        "characterSpeech": "貴殿の回答は教科書通りで独創性に欠ける。君でなければならない理由がまるで見出せない。",
        "options": [
          {
            "jp": "基礎の徹底こそが不測の危機における再現性を生み、独自の粘り強さで成果を担保いたします。",
            "correct": true
          },
          {
            "jp": "教科書が一番正しいのですから、オリジナリティなど不要ではないでしょうか。",
            "correct": false
          },
          {
            "jp": "それでは今ここで歌って踊って、私のユニークさをアピールしてみせましょう！",
            "correct": false
          },
          {
            "jp": "そんなことを仰る役員の方こそ、独創的な質問ができていないのでは。",
            "correct": false
          }
        ]
      },
      {
        "narration": "Tiba-tiba lampu padam dan para direktur tetap duduk membeku seperti patung lilin...",
        "characterName": "Presiden Direktur",
        "characterSpeech": "これはAIによるストレス耐性シミュレーション面接だ。異常事態下での貴殿の決断力を見る。",
        "options": [
          {
            "jp": "冷静に電源状況を確認し、非常誘導灯に従って避難経路と通信回線の確保を試みます。",
            "correct": true
          },
          {
            "jp": "キャー！お化け屋敷みたいな面接ですね！早くお家に帰らせてください！",
            "correct": false
          },
          {
            "jp": "AI相手の面接なら時間の無駄でしたので、椅子を蹴っ飛ばして退室します。",
            "correct": false
          },
          {
            "jp": "暗闇に目が慣れるまで、面接官の皆さんと瞑想をして心を落ち着かせます。",
            "correct": false
          }
        ]
      },
      {
        "narration": "Di layar dinding muncul penawaran kontrak kerja dengan klausul rahasia yang mencurigakan...",
        "characterName": "Direktur SDM",
        "characterSpeech": "年収２０００万円を提示しよう。ただし、プライベートの通信履歴を常時監視することに同意せよ。",
        "options": [
          {
            "jp": "業務外の基本的人権を侵害する契約条項には、いかなる対価があろうとも同意いたしかねます。",
            "correct": true
          },
          {
            "jp": "２０００万円も貰えるなら、私の部屋に隠しカメラを設置しても構いません！",
            "correct": false
          },
          {
            "jp": "監視するのは構いませんが、休日に愚痴を書いたメールは見逃してください。",
            "correct": false
          },
          {
            "jp": "２５００万円に引き上げてくだされば、喜んでプライバシーを売り渡します。",
            "correct": false
          }
        ]
      },
      {
        "narration": "Ketiga pewawancara saling berbisik dan tersenyum tipis untuk pertama kalinya...",
        "characterName": "Presiden Direktur",
        "characterSpeech": "金銭の誘惑に屈せず、高い倫理観を維持できた者は君が初めてだ。試すような真似をしてすまなかった。",
        "options": [
          {
            "jp": "企業の真の健全性を試す選考プロセスの一環であったと、深く納得いたしました。",
            "correct": true
          },
          {
            "jp": "本当に人を試すような悪趣味な会社ですね。採用されても辞退したいです。",
            "correct": false
          },
          {
            "jp": "合格したのなら早速、前払いで初任給を頂戴してもよろしいでしょうか。",
            "correct": false
          },
          {
            "jp": "私を褒めても何も出ませんよ、さあ早く合格通知書をプリントしてください。",
            "correct": false
          }
        ]
      },
      {
        "narration": "Presiden Direktur menyodorkan pena berlapis emas dan kontrak kerja divisi strategi global...",
        "characterName": "Presiden Direktur",
        "characterSpeech": "君のような気骨ある人材を求めていた。弊社の命運を左右する特命プロジェクトを任せたい。",
        "options": [
          {
            "jp": "身に余る光栄でございます。御社の期待を遥かに超える成果をお約束申し上げます。",
            "correct": true
          },
          {
            "jp": "大役すぎて責任が重いので、普通の平社員として気楽に働かせてください。",
            "correct": false
          },
          {
            "jp": "この万年筆は高そうですね、記念品として持って帰ってもいいですか。",
            "correct": false
          },
          {
            "jp": "明日から遅刻してもクビにならない保証があるなら、サインいたします。",
            "correct": false
          }
        ]
      },
      {
        "narration": "Ketiga dewan direksi bangkit berdiri dan membungkuk memberikan jabat tangan hangat...",
        "characterName": "Presiden Direktur",
        "characterSpeech": "ようこそ、我が社へ！来月から一緒に世界を変えるビジネスを創造しよう！",
        "options": [
          {
            "jp": "全力を尽くして社業の発展に邁進いたします。どうぞ宜しくご指導お願い申し上げます！",
            "correct": true
          },
          {
            "jp": "世界を変える前に、まずは私の銀行口座の残高を増やしましょう！",
            "correct": false
          },
          {
            "jp": "面接が長すぎて疲れ果てたので、明日の朝までぐっすり眠ります。",
            "correct": false
          },
          {
            "jp": "今日から私がこの会社のリーダーですので、皆さん私の指示に従ってください。",
            "correct": false
          }
        ]
      }
    ]
  },
  {
    "id": "doppelganger_ball",
    "title": "Pesta Topeng & Kembaran Bayangan",
    "themeBadge": "🎭 MODE SUSAH: Kembaran Doppelgänger",
    "avatar": "🦊",
    "difficulty": "hard",
    "steps": [
      {
        "narration": "Di pesta topeng megah Kyoto, rekanmu mendadak menghilang. Dua pria bertopeng rubah yang persis sama muncul serentak...",
        "characterName": "Topeng Rubah Kanan",
        "characterSpeech": "そいつは偽物だ！本物の僕を信じてくれ！",
        "options": [
          {
            "jp": "ふたりとも動かないで！私たちが初めて出逢った場所と食べた物を答えなさい！",
            "correct": true
          },
          {
            "jp": "右側の人が本物に見えるので、右のほうを本物に認定します！",
            "correct": false
          },
          {
            "jp": "ふたりとも本物ということで、今日から彼氏がふたりに増えて嬉しいな！",
            "correct": false
          },
          {
            "jp": "怖いので警察を呼んでふたりまとめて逮捕してもらいます！",
            "correct": false
          }
        ]
      },
      {
        "narration": "Kedua sosok itu menjawab dengan jawaban yang sangat mirip namun berbeda di satu rincian kanji...",
        "characterName": "Topeng Rubah Kiri",
        "characterSpeech": "浅草の雷門前で抹茶パフェを食べただろう。僕の手を握ってくれた温もりを忘れたのか。",
        "options": [
          {
            "jp": "私たちが食べたのは抹茶パフェではなく、温かいほうじ茶団子でした！左は偽物ね！",
            "correct": true
          },
          {
            "jp": "そうそう！抹茶パフェ美味しかったよね、左の人が本物だわ！",
            "correct": false
          },
          {
            "jp": "抹茶もほうじ茶も両方好きだから、どっちでも構いません！",
            "correct": false
          },
          {
            "jp": "雷門じゃなくて富士山の山頂で食べたと思い込んでいました。",
            "correct": false
          }
        ]
      },
      {
        "narration": "Topeng Rubah Kiri mendadak mengeluarkan liontin perak berbentuk sakura yang identik dengan milikmu...",
        "characterName": "Topeng Rubah Kiri",
        "characterSpeech": "このペンダントを覚えているね！誕生日に僕が君に贈った世界に一つの宝物だ！",
        "options": [
          {
            "jp": "本物のペンダントの裏には、ふたりの記念日の数字が刻印されているはずです！",
            "correct": true
          },
          {
            "jp": "わあ、お揃いのペンダント！やっぱり左のあなたが本物だったのね！",
            "correct": false
          },
          {
            "jp": "ペンダントを質屋に持っていって、どちらが高値で売れるか査定しましょう。",
            "correct": false
          },
          {
            "jp": "無くしてしまったと思っていたので、見つけてくれてありがとう！",
            "correct": false
          }
        ]
      },
      {
        "narration": "Topeng Rubah Kanan menepis tangan si kembaran dengan tatapan cemas yang terasa sangat tulus...",
        "characterName": "Topeng Rubah Kanan",
        "characterSpeech": "そいつは妖狐の化身だ！僕の影から生まれたドッペルゲンガーに騙されないで！",
        "options": [
          {
            "jp": "鏡に姿を映せば、妖狐の化身なら尻尾の影が壁に投影されるはずよ！",
            "correct": true
          },
          {
            "jp": "キツネさんなら可愛いので、ペットとして飼ってあげてもいいですよ。",
            "correct": false
          },
          {
            "jp": "ドッペルゲンガーに出逢うと死ぬそうなので、遺言を書いておきます。",
            "correct": false
          },
          {
            "jp": "ふたりで腕相撲をして、勝った方を本物の彼氏として認めます！",
            "correct": false
          }
        ]
      },
      {
        "narration": "Lampu gantung kristal bergoyang kencang dan bayangan di lantai menunjukkan salah satu sosok tak memiliki bayangan...",
        "characterName": "Topeng Rubah Kiri",
        "characterSpeech": "影の有無など光の屈折のイリュージョンだ！私の目を見てくれ、真実が映っている！",
        "options": [
          {
            "jp": "肉体を持たない幻影には瞳の虹彩の反射がない…光を浴びて消滅しなさい！",
            "correct": true
          },
          {
            "jp": "綺麗な瞳を見つめていると吸い込まれそう…あなたが本物ね！",
            "correct": false
          },
          {
            "jp": "部屋が暗すぎるので、懐中電灯を１０個買ってきて照らしましょう。",
            "correct": false
          },
          {
            "jp": "イリュージョンなら手品師としてテレビ番組に出演できますね！",
            "correct": false
          }
        ]
      },
      {
        "narration": "Sosok rubah palsu mendesis dan menyebarkan kabut ilusi ke seluruh ruangan pesta...",
        "characterName": "Siluet Rubah Menyamar",
        "characterSpeech": "フハハ…見破られたか！だがお前の一番大切な記憶を喰らい尽くしてやる！",
        "options": [
          {
            "jp": "ふたりの絆と愛の記憶は、妖術ごときで消し去ることなど絶対にできない！",
            "correct": true
          },
          {
            "jp": "一番大切な記憶を差し上げますから、私の命だけはお助けください！",
            "correct": false
          },
          {
            "jp": "昨日の晩御飯の記憶なら忘れてもいいので、どうぞお食べください。",
            "correct": false
          },
          {
            "jp": "記憶を食べるなんて栄養バランスが偏るので、お米を食べた方がいいですよ。",
            "correct": false
          }
        ]
      },
      {
        "narration": "Rekanmu yang asli melompat melindungimu sambil memegang cermin pusaka kuil...",
        "characterName": "Kakak Asli",
        "characterSpeech": "この破魔鏡に祈りを込めて！妖気を祓う祝詞を唱えるんだ！",
        "options": [
          {
            "jp": "『悪霊退散、真実顕現！』鏡よ、邪悪なる幻惑の霧を照らし払え！",
            "correct": true
          },
          {
            "jp": "鏡よ鏡、世界で一番美しいのはだあれ、と唱えてみます！",
            "correct": false
          },
          {
            "jp": "お祓いの呪文を知らないので、童謡のチューリップを歌います！",
            "correct": false
          },
          {
            "jp": "鏡をフリスビーのように敵の顔面めがけて投げつけます！",
            "correct": false
          }
        ]
      },
      {
        "narration": "Cahaya keemasan menyembur dari cermin dan membakar topeng rubah palsu menjadi abu...",
        "characterName": "Siluet Rubah Menyamar",
        "characterSpeech": "ぐあああ…！人間の小娘の思念の力が、これほど強固だったとは…！",
        "options": [
          {
            "jp": "愛する人を想う心の強さは、どんな幻影よりも眩しく揺るぎないものよ！",
            "correct": true
          },
          {
            "jp": "小娘ではなく大人のレディと呼びなさい！失礼なキツネね！",
            "correct": false
          },
          {
            "jp": "灰になってお掃除が大変なので、掃除機を持ってきて吸い込みます。",
            "correct": false
          },
          {
            "jp": "焼けたキツネの毛皮でマフラーを作ったら暖かそうですね。",
            "correct": false
          }
        ]
      },
      {
        "narration": "Kabut sihir memudar. Rekanmu membuka topengnya dan tersenyum lega...",
        "characterName": "Kakakmu",
        "characterSpeech": "無事でよかった…！僕を信じて正解を見つけ出してくれて、本当にありがとう！",
        "options": [
          {
            "jp": "その声と温もりは世界に一つだけだから、絶対に間違えないよ！",
            "correct": true
          },
          {
            "jp": "実は最後の最後までどっちが本物か自信がなくて勘で選びました！",
            "correct": false
          },
          {
            "jp": "もう一人の方も少し惜しかったな。",
            "correct": false
          },
          {
            "jp": "人前で抱きつくと恥ずかしいので、３歩下がって礼をしてください。",
            "correct": false
          }
        ]
      },
      {
        "narration": "Kembang api malam menyala di atas atap kuil Kyoto mengakhiri pesta topeng yang menegangkan...",
        "characterName": "Kakakmu",
        "characterSpeech": "どんな困難や試練が訪れても、僕たちはふたりで乗り越えていけるね！愛してるよ。",
        "options": [
          {
            "jp": "うん！ふたりならどんな謎も解き明かせるよ。ずっと一緒にいようね！",
            "correct": true
          },
          {
            "jp": "お化け屋敷の謎解きゲームはもうお腹いっぱいなので結構です！",
            "correct": false
          },
          {
            "jp": "明日の朝ごはんを誰が作るかの謎だけは、まだ未解決のままですよ。",
            "correct": false
          },
          {
            "jp": "仮面舞踏会のチケット代が高かったので、半分割り勘にしてくださいね。",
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
let currentDifficulty = 'normal'; // 'normal' | 'hard'
let userChatHistory = [];

// Buka Story Quiz (bisa mode normal atau hard)
function openStoryQuiz(difficulty = 'normal') {
    currentDifficulty = difficulty;
    const pool = difficulty === 'hard' ? hardStoryThemes : storyThemes;
    const randomIndex = Math.floor(Math.random() * pool.length);
    currentTheme = pool[randomIndex];
    currentStepIndex = 0;
    storyScore = 0;
    userChatHistory = [];

    switchView('story-view');
    renderCurrentStoryStep();
}

// Alias untuk tombol langsung mode susah
function openHardStoryQuiz() {
    openStoryQuiz('hard');
}

// Buka tema tertentu jika ingin dipilih
function openSpecificStory(themeId, difficulty = 'normal') {
    currentDifficulty = difficulty;
    const pool = difficulty === 'hard' ? hardStoryThemes : storyThemes;
    const found = pool.find(t => t.id === themeId);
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

    const badgeEl = document.getElementById('story-theme-badge');
    badgeEl.innerText = currentTheme.themeBadge;
    
    // Style badge jika mode susah
    if (currentDifficulty === 'hard') {
        badgeEl.classList.add('hard-badge');
    } else {
        badgeEl.classList.remove('hard-badge');
    }

    document.getElementById('story-counter').innerText = `Soal ${currentStepIndex + 1} / ${totalSteps}`;

    // Progress Bar
    const progressPercent = (currentStepIndex / totalSteps) * 100;
    document.getElementById('story-progress-fill').style.width = `${progressPercent}%`;

    // Reset feedback & next button
    document.getElementById('story-feedback-box').classList.add('hidden');
    document.getElementById('story-next-btn').classList.add('hidden');

    const chatContainer = document.getElementById('story-chat');
    
    // Set class mode di chat container
    if (currentDifficulty === 'hard') {
        chatContainer.classList.add('hard-mode');
    } else {
        chatContainer.classList.remove('hard-mode');
    }

    // Jika soal pertama (index 0), bersihkan chat room
    // Jika soal lanjutan (index > 0), pertahankan chat sebelumnya dan jadikan abu-abu (chat-past)
    if (currentStepIndex === 0) {
        chatContainer.innerHTML = '';
    } else {
        const previousElements = chatContainer.querySelectorAll('.chat-row-character, .chat-row-user, .chat-narration');
        previousElements.forEach(el => el.classList.add('chat-past'));
    }

    // 1. Narasi Kegiatan Baru (Bahasa Indonesia, warna abu-abu aktif)
    const narrationEl = document.createElement('div');
    narrationEl.className = 'chat-narration' + (currentDifficulty === 'hard' ? ' hard-narration' : '');
    narrationEl.innerHTML = `<i class="fa-solid fa-location-dot"></i> <span>${step.narration}</span>`;
    chatContainer.appendChild(narrationEl);
    chatContainer.scrollTo({ top: chatContainer.scrollHeight, behavior: 'smooth' });

    // 2. Balon Ucapan Karakter Baru (Bahasa Jepang Murni, warna cerah & aktif)
    setTimeout(() => {
        const charRow = document.createElement('div');
        charRow.className = 'chat-row-character';
        charRow.innerHTML = `
            <div class="chat-avatar">${currentTheme.avatar}</div>
            <div class="chat-bubble-character${currentDifficulty === 'hard' ? ' hard-bubble' : ''}">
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
        btn.className = 'story-option-btn' + (currentDifficulty === 'hard' ? ' hard-opt-btn' : '');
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
        <div class="chat-bubble-user${currentDifficulty === 'hard' ? ' hard-user-bubble' : ''}">
            <span class="user-name">Kamu</span>
            ${chosenOpt.jp}
        </div>
        <div class="chat-avatar" style="background: ${currentDifficulty === 'hard' ? 'linear-gradient(135deg, #d63031, #6c5ce7)' : 'linear-gradient(135deg, var(--violet), var(--sakura))'};">
            ${currentDifficulty === 'hard' ? '🧠' : '🌸'}
        </div>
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
        if (currentDifficulty === 'hard') {
            feedbackText.innerHTML = `🧠 <strong>DAHSYAT! (正解!)</strong> Logika dan analisismu sempurna, berhasil lolos dari jebakan ini! ✨`;
        } else {
            feedbackText.innerHTML = `🎉 <strong>せいかい！ (Benar!)</strong> Responmu sangat pas dan tepat! ✨`;
        }
    } else {
        selectedBtn.classList.add('wrong');
        const correctOpt = allOptions.find(o => o.correct);
        document.querySelectorAll('.story-option-btn').forEach(b => {
            const text = b.querySelector('.opt-text').textContent;
            if (correctOpt && text === correctOpt.jp) {
                b.classList.add('correct');
            }
        });
        feedbackBox.className = 'feedback-box alert-danger';
        if (currentDifficulty === 'hard') {
            feedbackText.innerHTML = `💀 <strong>JEBAKAN!</strong> Pilihanmu terbaca oleh lawan! Jawaban yang logis: <strong>${correctOpt ? correctOpt.jp : ''}</strong>`;
        } else {
            feedbackText.innerHTML = `😅 Belum tepat. Yang benar: <strong>${correctOpt ? correctOpt.jp : ''}</strong>`;
        }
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
    if (currentDifficulty === 'hard') {
        if (finalScore >= 90) {
            msg.innerHTML = `GILA DETEKTIF SEJATI! 🕵️‍♂️ Skor sempurna di kasus <strong>${currentTheme.title}</strong>! Kamu super jenius! 💖🔥`;
        } else if (finalScore >= 60) {
            msg.innerHTML = `Hebat banget! Berhasil lolos dari kasus sulit <strong>${currentTheme.title}</strong>! Teka-tekinya rumit dan menegangkan! 🧠✨`;
        } else {
            msg.innerHTML = `Kasus ini memang rumit & membingungkan banget! Coba ulangi lagi, kamu pasti bisa pecahkan! 💀💪`;
        }
    } else {
        if (finalScore >= 90) {
            msg.innerHTML = `Luar biasa! Percakapan <strong>${currentTheme.title}</strong> kamu lancar banget! 🌸✨`;
        } else if (finalScore >= 60) {
            msg.innerHTML = `Keren! Percakapan <strong>${currentTheme.title}</strong> udah lumayan paham nih! ✨`;
        } else {
            msg.innerHTML = `Gak apa-apa, yuk coba cerita seru lainnya lagi! Semangat terus ya! 🤗`;
        }
    }

    // Tombol restart sesuai mode
    const restartBtn = document.querySelector('.result-actions .btn-restart');
    if (restartBtn) {
        if (currentDifficulty === 'hard') {
            restartBtn.innerHTML = `<i class="fa-solid fa-skull-crossbones"></i> Kasus Sulit Lain`;
            restartBtn.onclick = () => openStoryQuiz('hard');
        } else {
            restartBtn.innerHTML = `<i class="fa-solid fa-dice"></i> Tema Cerita Lain`;
            restartBtn.onclick = () => openStoryQuiz('normal');
        }
    }
}
