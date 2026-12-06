(() => {
    const OPTION_LABELS = ['A', 'B', 'C', 'D'];
    const TOTAL_POINTS = 250;
    const PASSING_POINTS = 200;

    // Verbatim exam structure and items from UJIAN AKHIR PELATIHAN DASAR (2) PDF.
    const EXAM_QUESTIONS = [
        // ごいのいみ (Pages 2-7)
        {
            id: 1,
            section: 'ごいのいみ',
            promptHtml: '<span class="exam-req-mark" aria-hidden="true">*</span>',
            image: {
                src: 'assets/exam/img/q01_p2.png',
                width: 400,
                height: 400,
                alt: 'Ilustrasi taman kecil dan sempit dengan bangku serta mainan kuda di antara pagar'
            },
            options: [
                'こうえんがひろいです。',
                'こうえんがせまいです。',
                'こうえんがみじかいです。'
            ],
            correctIndex: 1
        },
        {
            id: 2,
            section: 'ごいのいみ',
            promptHtml: '<span class="exam-req-mark" aria-hidden="true">*</span>',
            image: {
                src: 'assets/exam/img/q02_p3.png',
                width: 592,
                height: 592,
                alt: 'Ilustrasi orang-orang duduk di meja makan menangkupkan tangan sebelum makan'
            },
            options: [
                'いただきます',
                'ごちそうさまでした',
                'おじゃましました',
                'ありがとうございました。'
            ],
            correctIndex: 0
        },
        {
            id: 3,
            section: 'ごいのいみ',
            promptHtml: '<span class="exam-req-mark" aria-hidden="true">*</span>',
            image: {
                src: 'assets/exam/img/q03_p4.png',
                width: 740,
                height: 443,
                alt: 'Ilustrasi seseorang memegang kunci dengan panah merah mengarah ke orang lain di kejauhan'
            },
            options: [
                'もっていって',
                'もってかえって',
                'もってきて',
                'もってとって'
            ],
            correctIndex: 0
        },
        {
            id: 4,
            section: 'ごいのいみ',
            promptHtml: '<span class="exam-req-mark" aria-hidden="true">*</span>',
            image: {
                src: 'assets/exam/img/q04_p5.png',
                width: 356,
                height: 430,
                alt: 'Ilustrasi pakaian tradisional yukata berwarna ungu bermotif'
            },
            options: [
                'ふく',
                'ゆかた',
                'きもの',
                'かたな'
            ],
            correctIndex: 1
        },
        {
            id: 5,
            section: 'ごいのいみ',
            promptHtml: '<span class="exam-req-mark" aria-hidden="true">*</span>',
            image: {
                src: 'assets/exam/img/q05_p6.png',
                width: 474,
                height: 473,
                alt: 'Ilustrasi pedesaan dengan papan jadwal bus yang sangat jarang'
            },
            options: [
                'ふるさと',
                'ふべん',
                'しずか',
                'べんり'
            ],
            correctIndex: 1
        },
        {
            id: 6,
            section: 'ごいのいみ',
            promptHtml: '<span class="exam-req-mark" aria-hidden="true">*</span>',
            image: {
                src: 'assets/exam/img/q06_p7.png',
                width: 474,
                height: 474,
                alt: 'Ilustrasi denah persimpangan jalan dengan tanda merah di sudut-sudut jalan'
            },
            options: [
                'まがる',
                'わたる',
                'かど',
                'しんご'
            ],
            correctIndex: 2
        },

        // ごいのようほう (Pages 8-10)
        {
            id: 7,
            section: 'ごいのようほう',
            promptHtml: 'わたしの(　　)はごにんいます。 <span class="exam-req-mark" aria-hidden="true">*</span>',
            options: ['動物', '家族', '果物', '野菜'],
            correctIndex: 1
        },
        {
            id: 8,
            section: 'ごいのようほう',
            promptHtml: '(　　)なたべものはなんですか？ <span class="exam-req-mark" aria-hidden="true">*</span>',
            options: ['天気', '描き', '吐き', '好き'],
            correctIndex: 3
        },
        {
            id: 9,
            section: 'ごいのようほう',
            promptHtml: 'このへやは(　　)ですね。 <span class="exam-req-mark" aria-hidden="true">*</span>',
            options: ['広い', '近い', '多い', '遠い'],
            correctIndex: 0
        },
        {
            id: 10,
            section: 'ごいのようほう',
            promptHtml: '本を(　　)にいれてください。 <span class="exam-req-mark" aria-hidden="true">*</span>',
            options: ['引き出し', '素晴らし', '厳し', '仲良し'],
            correctIndex: 0
        },
        {
            id: 11,
            section: 'ごいのようほう',
            promptHtml: 'お姉さんの趣味は音楽を(　　)ことです。 <span class="exam-req-mark" aria-hidden="true">*</span>',
            options: ['門く', '聞く', '開く', '間く'],
            correctIndex: 1
        },
        {
            id: 12,
            section: 'ごいのようほう',
            promptHtml: 'このゴミは(　　)ください 。 <span class="exam-req-mark" aria-hidden="true">*</span>',
            options: ['捨てて', '書き手', '立ちて', '借りて'],
            correctIndex: 0
        },
        {
            id: 13,
            section: 'ごいのようほう',
            promptHtml: 'カルロスさん、(　　)　をみにいきませんか？ <span class="exam-req-mark" aria-hidden="true">*</span>',
            options: ['お茶', '英語', '喫茶店', '映画'],
            correctIndex: 3
        },

        // かんじのよみ (Pages 10-12)
        {
            id: 14,
            section: 'かんじのよみ',
            promptHtml: '孫は面白いですが、よく<u class="exam-underline">泣きます</u>。 <span class="exam-req-mark" aria-hidden="true">*</span>',
            options: ['もちます', 'まちます', 'たちます', 'なきます'],
            correctIndex: 3
        },
        {
            id: 15,
            section: 'かんじのよみ',
            promptHtml: 'アリフ先生はとても明るい人です。それから、歌が<u class="exam-underline">上手</u>です。 <span class="exam-req-mark" aria-hidden="true">*</span>',
            options: ['じょうず', 'じょずう', 'じょううずう', 'じょうずう'],
            correctIndex: 0
        },
        {
            id: 16,
            section: 'かんじのよみ',
            promptHtml: 'これは、だれの<u class="exam-underline">写真</u>ですか。 <span class="exam-req-mark" aria-hidden="true">*</span>',
            options: ['しゃしいん', 'しゃしん', 'しゃあしん', 'しゃっしん'],
            correctIndex: 1
        },
        {
            id: 17,
            section: 'かんじのよみ',
            promptHtml: '<u class="exam-underline">休みの日</u>は、たいてい家でアニメを見ます。 <span class="exam-req-mark" aria-hidden="true">*</span>',
            options: ['やすみのひ', 'にちようび', 'しゅみのひ', 'にちようひ'],
            correctIndex: 0
        },
        {
            id: 18,
            section: 'かんじのよみ',
            promptHtml: 'どうぐは、こちらで<u class="exam-underline">用意</u>します。 <span class="exam-req-mark" aria-hidden="true">*</span>',
            options: ['やって', 'ようい', 'ぜんぶ', 'はな'],
            correctIndex: 1
        },
        {
            id: 19,
            section: 'かんじのよみ',
            promptHtml: '<u class="exam-underline">お茶</u>を買ってきましたよ。 <span class="exam-req-mark" aria-hidden="true">*</span>',
            options: ['おかね', 'おみず', 'おさけ', 'おちゃ'],
            correctIndex: 3
        },
        {
            id: 20,
            section: 'かんじのよみ',
            promptHtml: 'おこのみやき、もう<u class="exam-underline">少し</u>食べる？ <span class="exam-req-mark" aria-hidden="true">*</span>',
            options: ['ほし', 'めいし', 'すこし', 'さびし'],
            correctIndex: 2
        },

        // かんじのいみとようほう (Pages 12-14)
        {
            id: 21,
            section: 'かんじのいみとようほう',
            promptHtml: '田中さんは、いつも黒い服を（　）います。 <span class="exam-req-mark" aria-hidden="true">*</span>',
            options: ['着いて', '着て', '着って', '着きて'],
            correctIndex: 1
        },
        {
            id: 22,
            section: 'かんじのいみとようほう',
            promptHtml: '今度の日曜日は何か（　）がありますか。 <span class="exam-req-mark" aria-hidden="true">*</span>',
            options: ['注文', '様', '会計', '予約'],
            correctIndex: 3
        },
        {
            id: 23,
            section: 'かんじのいみとようほう',
            promptHtml: '（　）スピーチは　あまり　よくないです。 <span class="exam-req-mark" aria-hidden="true">*</span>',
            options: ['長い', '忙しい', '遠い', '黒い'],
            correctIndex: 0
        },
        {
            id: 24,
            section: 'かんじのいみとようほう',
            promptHtml: '明日は銀行に行く（　）があります。 <span class="exam-req-mark" aria-hidden="true">*</span>',
            options: ['家事', '食事', '用事', '火事'],
            correctIndex: 2
        },
        {
            id: 25,
            section: 'かんじのいみとようほう',
            promptHtml: 'ご飯んの（　）は、どうなさいますか。 <span class="exam-req-mark" aria-hidden="true">*</span>',
            options: ['量', '料', '留', '両'],
            correctIndex: 0
        },
        {
            id: 26,
            section: 'かんじのいみとようほう',
            promptHtml: 'A: ご飯はどうですか。<br>B: （　）でだいじょうぶです。 <span class="exam-req-mark" aria-hidden="true">*</span>',
            options: ['量', '普通', '熱', '交通'],
            correctIndex: 1
        },
        {
            id: 27,
            section: 'かんじのいみとようほう',
            promptHtml: 'テーブルと（　）がございますが…。 <span class="exam-req-mark" aria-hidden="true">*</span>',
            options: ['座木', '数木', '座敷', '数敷'],
            correctIndex: 2
        },

        // ぶんぽう (Pages 15-16)
        {
            id: 28,
            section: 'ぶんぽう',
            promptHtml: '毎日、６時（　）起きます。 <span class="exam-req-mark" aria-hidden="true">*</span>',
            options: ['が', 'で', 'を', 'に'],
            correctIndex: 3
        },
        {
            id: 29,
            section: 'ぶんぽう',
            promptHtml: '友達と広場（　）テニスをします。 <span class="exam-req-mark" aria-hidden="true">*</span>',
            options: ['を', 'に', 'が', 'で'],
            correctIndex: 3
        },
        {
            id: 30,
            section: 'ぶんぽう',
            promptHtml: '今、学校の前（　）います。 <span class="exam-req-mark" aria-hidden="true">*</span>',
            options: ['が', 'で', 'に', 'を'],
            correctIndex: 2
        },
        {
            id: 31,
            section: 'ぶんぽう',
            promptHtml: 'バスセンターで、バス（　）降ります。 <span class="exam-req-mark" aria-hidden="true">*</span>',
            options: ['に', 'が', 'で', 'を'],
            correctIndex: 3
        },
        {
            id: 32,
            section: 'ぶんぽう',
            promptHtml: '日曜日は、家で（　）たいです。 <span class="exam-req-mark" aria-hidden="true">*</span>',
            options: ['ゆっくる', 'ゆっくりし', 'ゆっくり', 'ゆっくりして'],
            correctIndex: 1
        },
        {
            id: 33,
            section: 'ぶんぽう',
            promptHtml: '休みの日は、たいてい、アニメを （　） <span class="exam-req-mark" aria-hidden="true">*</span>',
            options: ['見', '見ます', '見ません', '見ない'],
            correctIndex: 1
        },

        // ひょうげん (Pages 17-18)
        {
            id: 34,
            section: 'ひょうげん',
            promptHtml: 'A:ラメン、(　　　)よ。どうですか？<br>B:すみません、ラメンは苦手なんです。 <span class="exam-req-mark" aria-hidden="true">*</span>',
            options: ['べんりです', 'あたらしいです', 'おいしいです', 'しずかです'],
            correctIndex: 2
        },
        {
            id: 35,
            section: 'ひょうげん',
            promptHtml: '店員: (　　　)。お客様、何名様ですか?<br>石井: 2人です。<br>店員: 2名様ですね。当店、全面禁煙ですが、よろしいですか?<br>石井:はい。 <span class="exam-req-mark" aria-hidden="true">*</span>',
            options: ['さようなら', 'いただきます', 'いらっしゃいませ', 'ありがとうございます'],
            correctIndex: 2
        },
        {
            id: 36,
            section: 'ひょうげん',
            promptHtml: 'A:日本から(　　　)かかりますか？<br>B:ひこうきで6時間半ぐらいです。 <span class="exam-req-mark" aria-hidden="true">*</span>',
            options: ['どちら', 'どんなところ', 'どのぐらい', 'どこ'],
            correctIndex: 2
        },
        {
            id: 37,
            section: 'ひょうげん',
            promptHtml: 'A: おはようございます。今日はいい天気ですね <span class="exam-req-mark" aria-hidden="true">*</span><br>B: (　　　)。いい天気ですね。',
            options: ['今日は', 'ありがとう', 'いただきます', 'そうですね'],
            correctIndex: 3
        },
        {
            id: 38,
            section: 'ひょうげん',
            promptHtml: 'A: アメルの家へもう行きましたか？ <span class="exam-req-mark" aria-hidden="true">*</span><br>B: (　　)。',
            options: ['いいえ、まだ', 'お久しぶりです', 'まあまあ', 'どうですか'],
            correctIndex: 0
        },

        // ちょうかい (Pages 18-21)
        {
            id: 39,
            section: 'ちょうかい',
            promptHtml: 'アルニさんはどこにすんでいますか？ (07-23)',
            audio: 'assets/exam/audio/q39_07-23.mp3',
            ttsDialogue: [
                'アルニさんは？',
                '私は、北町のアパートに住んでいます。',
                'きれいですか？',
                'はい、きれいです。でも、ちょっと古いです。'
            ],
            options: ['しずか', 'でぱと', 'がっこう', 'アパート'],
            correctIndex: 3
        },
        {
            id: 40,
            section: 'ちょうかい',
            promptHtml: 'ながいさんはどこですか？(08-09)',
            audio: 'assets/exam/audio/q40_08-09.mp3',
            ttsDialogue: [
                'あのう、すみません。ながいさんは、どこですか？',
                'ながいさん？ああ、会議室にいるよ。',
                'あ、どうも。'
            ],
            options: ['しょくどう', 'きょうとうしつ', 'こういしつ', 'かいぎしつ'],
            correctIndex: 3
        },
        {
            id: 41,
            section: 'ちょうかい',
            promptHtml: 'ごみばこはどこですか？(08-21)',
            audio: 'assets/exam/audio/q41_08-21.mp3',
            ttsDialogue: [
                'えーと、ごみばこは……',
                'ああ、そこそこ。机の下。',
                'あ、ありました。'
            ],
            options: ['つくえのうえ', 'つくえのした', 'あそこ', 'そこそこ'],
            correctIndex: 1
        },
        {
            id: 42,
            section: 'ちょうかい',
            promptHtml: '片付けは何時までですか？ (10-12)',
            audio: 'assets/exam/audio/q42_10-12.mp3',
            ttsDialogue: [
                '隣の部屋、十時までに片付けてください。',
                'はい、十時ですね。'
            ],
            options: [
                'じゅうにじまでです。',
                'じゅうじまでです。',
                'じゅういちじまでです。',
                'じゅうさんじまでです。'
            ],
            correctIndex: 1
        },
        {
            id: 43,
            section: 'ちょうかい',
            promptHtml: '彼女たちはいつ映画を見るの？　(09-15)',
            audio: 'assets/exam/audio/q43_09-15.mp3',
            ttsDialogue: [
                '映画、いつがいいですか？',
                '土曜日はちょっと。じゃあ、金曜日の夜は？',
                '大丈夫です。じゃあ、金曜日にしましょう。'
            ],
            options: ['にちようび', 'きんようび', 'げつようび', 'どようび'],
            correctIndex: 1
        },
        {
            id: 44,
            section: 'ちょうかい',
            promptHtml: 'パンダはどうですか？(08-16)',
            audio: 'assets/exam/audio/q44_08-16.mp3',
            ttsDialogue: [
                '動物園、どうでしたか？',
                '楽しかったです。パンダがかわいかったです。'
            ],
            options: ['たのしい', 'かわい', 'どうぶつえん', 'よかった'],
            correctIndex: 1
        },
        {
            id: 45,
            section: 'ちょうかい',
            promptHtml: 'どこで勉強しましたか？(09-04)',
            audio: null, // Original PDF Drive link for 09-04 returned 404; uses ja-JP speech dialogue.
            ttsDialogue: [
                'どこで勉強しましたか？',
                '自分で勉強しました。',
                '自分で？',
                'はい、本で勉強しました。'
            ],
            options: ['自分', '高校', '小学校', '中学校'],
            correctIndex: 0
        },
        {
            id: 46,
            section: 'ちょうかい',
            promptHtml: 'コンビニで何を買いましたか？(12-03)',
            audio: 'assets/exam/audio/q46_12-03.mp3',
            ttsDialogue: [
                'そのお弁当、おいしそうですね。',
                'ああ、これですか？駅前のコンビニで買いました。'
            ],
            options: ['えきまで', 'おいしい', 'おべんとう', 'こんど'],
            correctIndex: 2
        },
        {
            id: 47,
            section: 'ちょうかい',
            promptHtml: 'どのぐらいかかりそうですか？(13-09)',
            audio: 'assets/exam/audio/q47_13-09.mp3',
            ttsDialogue: [
                'もう終わりましたか？',
                'あ、まだです。',
                'どのぐらいかかりそうですか？',
                'あと十分ぐらいで終わりそうです。'
            ],
            options: [
                'あと１０分ぐらい',
                'あと２分ぐらい',
                'あと９分ぐらい',
                'あと５分ぐらい'
            ],
            correctIndex: 0
        },
        {
            id: 48,
            section: 'ちょうかい',
            promptHtml: 'エコさんは休みの日は何をしますか？(02-13)',
            audio: 'assets/exam/audio/q48_02-13.mp3',
            ttsDialogue: [
                'エコさんは？',
                '僕は休みの日はたいてい家でアニメを見ます。'
            ],
            options: [
                'ドラマを見る',
                'アニメを見る',
                'キャッチボール',
                'バドミントン'
            ],
            correctIndex: 1
        },

        // どっかい (Pages 22-24)
        {
            id: 49,
            section: 'どっかい',
            promptHtml: '石山さんは、何時に戻りますか? <span class="exam-req-mark" aria-hidden="true">*</span>',
            image: {
                src: 'assets/exam/img/q49_p22.jpg',
                width: 234,
                height: 210,
                alt: 'Papan jadwal kegiatan 行動予定表 5月16日水曜日 menunjukkan Ishiyama keluar ke bank 11:00-14:00'
            },
            options: ['13:00', '16:00', '11:00', '14:00'],
            correctIndex: 3
        },
        {
            id: 50,
            section: 'どっかい',
            promptHtml: 'チケットは、ぜんぶで いくらですか？ <span class="exam-req-mark" aria-hidden="true">*</span>',
            image: {
                src: 'assets/exam/img/q50_p23.png',
                width: 360,
                height: 360,
                alt: 'Teks bacaan dan ilustrasi kereta lokal 300 yen serta shinkansen 10000 yen untuk perjalanan bersama orang tua'
            },
            options: ['２０６００円です', '３０９００円です', '１３０００円です'],
            correctIndex: 1
        },
        {
            id: 51,
            section: 'どっかい',
            promptHtml: 'フェスティバルは、いつですか？ <span class="exam-req-mark" aria-hidden="true">*</span>',
            image: {
                src: 'assets/exam/img/q51_p24.png',
                width: 369,
                height: 489,
                alt: 'Poster acara barbeku bertuliskan tanggal 4月25日(土) 11:00~'
            },
            options: [
                'しがつ にじゅうごにち、どようびです',
                'しがつ にじゅうごにち、きんようび',
                'しがつ じゅうごにち、どようびです'
            ],
            correctIndex: 0
        }
    ];

    const state = {
        currentIndex: 0,
        answers: new Array(EXAM_QUESTIONS.length).fill(null),
        submitted: false,
        mapOpen: false,
        reviewFilter: 'all',
        audioPlayer: null,
        isPlayingAudio: false,
        activeAudioId: null
    };

    const $ = (id) => document.getElementById(id);

    function stopExamAudio() {
        if (state.audioPlayer) {
            state.audioPlayer.pause();
            state.audioPlayer.currentTime = 0;
            state.audioPlayer = null;
        }
        if ('speechSynthesis' in window) {
            window.speechSynthesis.cancel();
        }
        state.isPlayingAudio = false;
        state.activeAudioId = null;
        updatePlayButtonsUI();
    }

    function updatePlayButtonsUI() {
        const inlineBtn = $('exam-play-btn');
        if (inlineBtn) {
            const q = EXAM_QUESTIONS[state.currentIndex];
            const playingThis = state.isPlayingAudio && state.activeAudioId === q.id;
            inlineBtn.setAttribute('aria-pressed', String(playingThis));
            inlineBtn.innerHTML = playingThis
                ? '<i class="fa-solid fa-stop" aria-hidden="true"></i> STOP'
                : '<i class="fa-solid fa-play" aria-hidden="true"></i> PLAY';
        }

        const statusEl = $('exam-audio-status');
        if (statusEl) {
            const q = EXAM_QUESTIONS[state.currentIndex];
            if (state.isPlayingAudio && state.activeAudioId === q.id) {
                statusEl.textContent = 'Sedang memutar audio soal...';
                statusEl.className = 'exam-audio-status playing';
            } else if (statusEl.dataset.error === '1') {
                statusEl.className = 'exam-audio-status error';
            } else {
                statusEl.textContent = q.audio ? 'Klik PLAY untuk mendengarkan rekaman audio' : 'Klik PLAY untuk mendengarkan percakapan soal';
                statusEl.className = 'exam-audio-status';
            }
        }

        document.querySelectorAll('.exam-rev-play-btn').forEach((btn) => {
            const qid = Number(btn.dataset.qid);
            const playingThis = state.isPlayingAudio && state.activeAudioId === qid;
            btn.setAttribute('aria-pressed', String(playingThis));
            btn.innerHTML = playingThis
                ? '<i class="fa-solid fa-stop" aria-hidden="true"></i> STOP'
                : '<i class="fa-solid fa-play" aria-hidden="true"></i> PLAY';
        });
    }

    function playDialogueViaTTS(lines, qId, onStatus) {
        if (!('speechSynthesis' in window)) {
            if (onStatus) onStatus('Browser tidak mendukung pemutaran suara.', true);
            return;
        }

        window.speechSynthesis.cancel();
        state.isPlayingAudio = true;
        state.activeAudioId = qId;
        updatePlayButtonsUI();

        const voices = window.speechSynthesis.getVoices();
        const jpVoice = voices.find((v) => v.lang === 'ja-JP' && v.name.includes('Google'))
            || voices.find((v) => v.lang === 'ja-JP' && v.localService)
            || voices.find((v) => v.lang === 'ja-JP');

        let idx = 0;
        const speakNext = () => {
            if (!state.isPlayingAudio || state.activeAudioId !== qId || idx >= lines.length) {
                state.isPlayingAudio = false;
                state.activeAudioId = null;
                updatePlayButtonsUI();
                return;
            }
            const utt = new SpeechSynthesisUtterance(lines[idx]);
            utt.lang = 'ja-JP';
            utt.rate = 0.88;
            utt.pitch = idx % 2 === 0 ? 1.0 : 1.12;
            if (jpVoice) utt.voice = jpVoice;
            utt.onend = () => {
                idx += 1;
                speakNext();
            };
            utt.onerror = () => {
                state.isPlayingAudio = false;
                state.activeAudioId = null;
                updatePlayButtonsUI();
            };
            window.speechSynthesis.speak(utt);
        };

        speakNext();
    }

    function toggleQuestionAudio(question) {
        if (state.isPlayingAudio && state.activeAudioId === question.id) {
            stopExamAudio();
            return;
        }

        stopExamAudio();
        const statusEl = $('exam-audio-status');
        if (statusEl) delete statusEl.dataset.error;

        if (!question.audio) {
            playDialogueViaTTS(question.ttsDialogue || [], question.id, (msg, isErr) => {
                if (statusEl && isErr) {
                    statusEl.dataset.error = '1';
                    statusEl.textContent = msg;
                }
            });
            return;
        }

        const audio = new Audio(question.audio);
        state.audioPlayer = audio;
        state.isPlayingAudio = true;
        state.activeAudioId = question.id;
        updatePlayButtonsUI();

        audio.addEventListener('ended', () => {
            if (state.activeAudioId === question.id) {
                stopExamAudio();
            }
        });

        audio.addEventListener('error', () => {
            if (question.ttsDialogue && question.ttsDialogue.length > 0) {
                playDialogueViaTTS(question.ttsDialogue, question.id);
            } else if (statusEl) {
                statusEl.dataset.error = '1';
                statusEl.textContent = 'Gagal memuat file audio.';
                stopExamAudio();
            }
        });

        audio.play().catch(() => {
            if (question.ttsDialogue && question.ttsDialogue.length > 0) {
                playDialogueViaTTS(question.ttsDialogue, question.id);
            }
        });
    }

    function openFinalExam() {
        stopExamAudio();
        state.currentIndex = 0;
        state.answers = new Array(EXAM_QUESTIONS.length).fill(null);
        state.submitted = false;
        state.mapOpen = false;
        state.reviewFilter = 'all';

        showExamStep('quiz');
        renderExamQuestion();
        switchView('exam-view');
        window.scrollTo({ top: 0, behavior: 'auto' });
    }

    function showExamStep(step) {
        $('exam-quiz-panel').classList.toggle('hidden', step !== 'quiz');
        $('exam-result-panel').classList.toggle('hidden', step !== 'result');
    }

    function renderExamQuestion() {
        stopExamAudio();
        $('exam-submit-confirm')?.classList.add('hidden');

        const q = EXAM_QUESTIONS[state.currentIndex];
        const total = EXAM_QUESTIONS.length;
        const answeredCount = state.answers.filter((a) => a !== null).length;

        $('exam-section-badge').textContent = q.section;
        $('exam-counter').textContent = `Soal ${state.currentIndex + 1} / ${total}`;
        $('exam-answered-count').textContent = `Terjawab ${answeredCount}/${total}`;
        $('exam-progress-fill').style.width = `${((state.currentIndex + 1) / total) * 100}%`;

        // Prompt + optional inline PLAY button for listening questions
        const promptWrap = $('exam-question-prompt');
        promptWrap.innerHTML = '';

        const textSpan = document.createElement('span');
        textSpan.className = 'exam-prompt-text';
        textSpan.innerHTML = q.promptHtml;
        promptWrap.appendChild(textSpan);

        const audioArea = $('exam-audio-area');
        if (q.audio || q.ttsDialogue) {
            const playBtn = document.createElement('button');
            playBtn.type = 'button';
            playBtn.id = 'exam-play-btn';
            playBtn.className = 'exam-play-btn';
            playBtn.setAttribute('aria-pressed', 'false');
            playBtn.innerHTML = '<i class="fa-solid fa-play" aria-hidden="true"></i> PLAY';
            playBtn.onclick = () => toggleQuestionAudio(q);
            promptWrap.appendChild(playBtn);

            const req = document.createElement('span');
            req.className = 'exam-req-mark';
            req.setAttribute('aria-hidden', 'true');
            req.textContent = ' *';
            promptWrap.appendChild(req);

            audioArea.classList.remove('hidden');
            const statusEl = $('exam-audio-status');
            delete statusEl.dataset.error;
            statusEl.textContent = q.audio
                ? 'Klik PLAY untuk mendengarkan rekaman audio'
                : 'Klik PLAY untuk mendengarkan percakapan soal';
            statusEl.className = 'exam-audio-status';
        } else {
            audioArea.classList.add('hidden');
        }

        // Exact PDF image inside white paper frame so transparent art works in both modes
        const imgFrame = $('exam-image-frame');
        const imgEl = $('exam-question-img');
        if (q.image) {
            imgEl.src = q.image.src;
            imgEl.width = q.image.width;
            imgEl.height = q.image.height;
            imgEl.alt = q.image.alt;
            imgFrame.classList.remove('hidden');
        } else {
            imgFrame.classList.add('hidden');
            imgEl.removeAttribute('src');
        }

        // Multiple-choice A B C (D) options in exact PDF order
        const optsContainer = $('exam-options-container');
        optsContainer.innerHTML = '';
        const selectedIdx = state.answers[state.currentIndex];

        q.options.forEach((optText, idx) => {
            const btn = document.createElement('button');
            btn.type = 'button';
            btn.className = 'exam-option-btn' + (selectedIdx === idx ? ' selected' : '');
            btn.setAttribute('aria-pressed', String(selectedIdx === idx));

            const badge = document.createElement('span');
            badge.className = 'opt-badge';
            badge.textContent = OPTION_LABELS[idx] || String(idx + 1);

            const label = document.createElement('span');
            label.className = 'opt-text';
            label.textContent = optText;

            const check = document.createElement('span');
            check.className = 'exam-opt-check';
            check.setAttribute('aria-hidden', 'true');
            check.innerHTML = selectedIdx === idx ? '<i class="fa-solid fa-circle-check"></i>' : '';

            btn.append(badge, label, check);
            btn.onclick = () => selectExamOption(idx);
            optsContainer.appendChild(btn);
        });

        // Navigation buttons
        $('exam-prev-btn').disabled = state.currentIndex === 0;
        const isLast = state.currentIndex === total - 1;
        $('exam-next-btn').classList.toggle('hidden', isLast);
        $('exam-finish-btn').classList.toggle('hidden', !isLast);

        if (state.mapOpen) {
            renderQuestionMap();
        }
        window.scrollTo({ top: 0, behavior: 'auto' });
    }

    function selectExamOption(optIdx) {
        state.answers[state.currentIndex] = optIdx;
        const buttons = $('exam-options-container').querySelectorAll('.exam-option-btn');
        buttons.forEach((btn, idx) => {
            const isSelected = idx === optIdx;
            btn.classList.toggle('selected', isSelected);
            btn.setAttribute('aria-pressed', String(isSelected));
            const check = btn.querySelector('.exam-opt-check');
            if (check) {
                check.innerHTML = isSelected ? '<i class="fa-solid fa-circle-check"></i>' : '';
            }
        });

        const answeredCount = state.answers.filter((a) => a !== null).length;
        $('exam-answered-count').textContent = `Terjawab ${answeredCount}/${EXAM_QUESTIONS.length}`;

        if (state.mapOpen) {
            renderQuestionMap();
        }
        window.scrollTo({ top: 0, behavior: 'auto' });
    }

    function prevExamQuestion() {
        if (state.currentIndex > 0) {
            state.currentIndex -= 1;
            renderExamQuestion();
        }
    }

    function nextExamQuestion() {
        if (state.currentIndex < EXAM_QUESTIONS.length - 1) {
            state.currentIndex += 1;
            renderExamQuestion();
        }
    }

    function toggleExamMap(forceState) {
        state.mapOpen = typeof forceState === 'boolean' ? forceState : !state.mapOpen;
        const panel = $('exam-map-panel');
        const btn = $('exam-map-toggle-btn');
        panel.classList.toggle('hidden', !state.mapOpen);
        btn.setAttribute('aria-expanded', String(state.mapOpen));
        if (state.mapOpen) {
            renderQuestionMap();
        }
        window.scrollTo({ top: 0, behavior: 'auto' });
    }

    function renderQuestionMap() {
        const grid = $('exam-map-grid');
        grid.innerHTML = '';
        EXAM_QUESTIONS.forEach((q, idx) => {
            const btn = document.createElement('button');
            btn.type = 'button';
            btn.className = 'exam-map-item';
            if (idx === state.currentIndex) btn.classList.add('current');
            if (state.answers[idx] !== null) btn.classList.add('answered');
            btn.textContent = String(idx + 1);
            btn.setAttribute(
                'aria-label',
                `Soal ${idx + 1}, ${q.section}, ${state.answers[idx] !== null ? 'sudah dijawab' : 'belum dijawab'}`
            );
            btn.onclick = () => {
                state.currentIndex = idx;
                toggleExamMap(false);
                renderExamQuestion();
            };
            grid.appendChild(btn);
        });
    }

    function requestSubmitExam() {
        const unansweredCount = state.answers.filter((a) => a === null).length;
        if (unansweredCount > 0) {
            const box = $('exam-submit-confirm');
            $('exam-submit-confirm-text').textContent =
                `Masih ada ${unansweredCount} soal yang belum dijawab. Apakah kamu ingin melengkapi dulu atau langsung melihat nilai?`;
            box.classList.remove('hidden');
            box.scrollIntoView({ behavior: 'smooth', block: 'nearest' });
            return;
        }
        submitFinalExam();
    }

    function jumpToFirstUnanswered() {
        const firstEmpty = state.answers.findIndex((a) => a === null);
        $('exam-submit-confirm')?.classList.add('hidden');
        if (firstEmpty !== -1) {
            state.currentIndex = firstEmpty;
            renderExamQuestion();
        }
    }

    function submitFinalExam() {
        stopExamAudio();
        $('exam-submit-confirm')?.classList.add('hidden');
        state.submitted = true;

        let correctCount = 0;
        const sectionStats = new Map();

        EXAM_QUESTIONS.forEach((q, idx) => {
            if (!sectionStats.has(q.section)) {
                sectionStats.set(q.section, { correct: 0, total: 0 });
            }
            const stat = sectionStats.get(q.section);
            stat.total += 1;
            if (state.answers[idx] === q.correctIndex) {
                correctCount += 1;
                stat.correct += 1;
            }
        });

        const points = Math.round((correctCount / EXAM_QUESTIONS.length) * TOTAL_POINTS);
        const passed = points >= PASSING_POINTS;

        $('exam-res-points').textContent = String(points);
        $('exam-res-correct-count').textContent = `${correctCount} / ${EXAM_QUESTIONS.length} soal benar`;

        const statusBadge = $('exam-res-status');
        if (passed) {
            statusBadge.className = 'exam-status-badge passed';
            statusBadge.innerHTML = '<i class="fa-solid fa-circle-check" aria-hidden="true"></i> LULUS (Memenuhi syarat 200 poin)';
        } else {
            statusBadge.className = 'exam-status-badge failed';
            statusBadge.innerHTML = '<i class="fa-solid fa-circle-xmark" aria-hidden="true"></i> BELUM LULUS (Syarat lulus 200 poin)';
        }

        const breakdownEl = $('exam-section-breakdown');
        breakdownEl.innerHTML = '';
        sectionStats.forEach((stat, secName) => {
            const row = document.createElement('div');
            row.className = 'exam-breakdown-row';
            const nameSpan = document.createElement('span');
            nameSpan.className = 'exam-bd-name';
            nameSpan.textContent = secName;
            const scoreSpan = document.createElement('span');
            scoreSpan.className = 'exam-bd-score';
            scoreSpan.textContent = `${stat.correct} / ${stat.total}`;
            row.append(nameSpan, scoreSpan);
            breakdownEl.appendChild(row);
        });

        $('exam-review-panel').classList.add('hidden');
        showExamStep('result');
        window.scrollTo({ top: 0, behavior: 'smooth' });
    }

    function toggleExamReview() {
        const panel = $('exam-review-panel');
        const isOpening = panel.classList.contains('hidden');
        panel.classList.toggle('hidden');
        if (isOpening) {
            renderExamReviewList();
            panel.scrollIntoView({ behavior: 'smooth', block: 'start' });
        }
    }

    function setExamReviewFilter(filter) {
        state.reviewFilter = filter;
        $('exam-filter-all').classList.toggle('active', filter === 'all');
        $('exam-filter-wrong').classList.toggle('active', filter === 'wrong');
        renderExamReviewList();
    }

    function renderExamReviewList() {
        const list = $('exam-review-list');
        list.innerHTML = '';

        let shown = 0;
        EXAM_QUESTIONS.forEach((q, idx) => {
            const userIdx = state.answers[idx];
            const isCorrect = userIdx === q.correctIndex;
            if (state.reviewFilter === 'wrong' && isCorrect) return;
            shown += 1;

            const li = document.createElement('li');
            li.className = isCorrect ? 'exam-rev-item rev-item-success' : 'exam-rev-item rev-item-danger';

            const head = document.createElement('div');
            head.className = 'exam-rev-head';
            head.innerHTML = `<strong>Soal ${idx + 1} (${q.section})</strong>`;
            const tag = document.createElement('span');
            tag.className = isCorrect ? 'exam-rev-tag ok' : 'exam-rev-tag wrong';
            tag.textContent = isCorrect ? 'Benar' : (userIdx === null ? 'Kosong' : 'Salah');
            head.appendChild(tag);
            li.appendChild(head);

            const prompt = document.createElement('div');
            prompt.className = 'exam-rev-prompt';
            prompt.innerHTML = q.promptHtml;
            li.appendChild(prompt);

            if (q.image) {
                const thumbWrap = document.createElement('div');
                thumbWrap.className = 'exam-rev-image-frame';
                const img = document.createElement('img');
                img.src = q.image.src;
                img.width = q.image.width;
                img.height = q.image.height;
                img.alt = q.image.alt;
                img.loading = 'lazy';
                thumbWrap.appendChild(img);
                li.appendChild(thumbWrap);
            }

            if (q.audio || q.ttsDialogue) {
                const playBtn = document.createElement('button');
                playBtn.type = 'button';
                playBtn.className = 'exam-rev-play-btn';
                playBtn.dataset.qid = String(q.id);
                playBtn.setAttribute('aria-pressed', 'false');
                playBtn.innerHTML = '<i class="fa-solid fa-play" aria-hidden="true"></i> PLAY';
                playBtn.onclick = () => toggleQuestionAudio(q);
                li.appendChild(playBtn);
            }

            const ansBox = document.createElement('div');
            ansBox.className = 'exam-rev-answers';
            const userLabel = userIdx !== null
                ? `${OPTION_LABELS[userIdx]}. ${q.options[userIdx]}`
                : 'Tidak dijawab';
            const correctLabel = `${OPTION_LABELS[q.correctIndex]}. ${q.options[q.correctIndex]}`;

            if (isCorrect) {
                ansBox.innerHTML = `<p>Jawaban kamu: <strong class="ans-ok">${userLabel}</strong></p>`;
            } else {
                ansBox.innerHTML = `<p>Jawaban kamu: <span class="ans-wrong">${userLabel}</span></p><p>Jawaban benar: <strong class="ans-ok">${correctLabel}</strong></p>`;
            }
            li.appendChild(ansBox);
            list.appendChild(li);
        });

        if (shown === 0) {
            const emptyLi = document.createElement('li');
            emptyLi.className = 'exam-rev-empty';
            emptyLi.textContent = 'Semua jawaban sudah benar. Tidak ada soal yang salah atau kosong.';
            list.appendChild(emptyLi);
        }

        updatePlayButtonsUI();
    }

    function exitFinalExam() {
        stopExamAudio();
        toggleExamMap(false);
        goHome();
    }

    function wireExamEvents() {
        document.addEventListener('keydown', (e) => {
            if (e.key === 'Escape' && state.mapOpen) {
                toggleExamMap(false);
                $('exam-map-toggle-btn')?.focus();
            }
        });
    }

    document.addEventListener('DOMContentLoaded', wireExamEvents);

    window.openFinalExam = openFinalExam;
    window.prevExamQuestion = prevExamQuestion;
    window.nextExamQuestion = nextExamQuestion;
    window.toggleExamMap = toggleExamMap;
    window.requestSubmitExam = requestSubmitExam;
    window.jumpToFirstUnanswered = jumpToFirstUnanswered;
    window.submitFinalExam = submitFinalExam;
    window.toggleExamReview = toggleExamReview;
    window.setExamReviewFilter = setExamReviewFilter;
    window.exitFinalExam = exitFinalExam;
})();
