/* English Path — Level B1 content (Phase 3a)
   Standard B1 (CEFR) everyday English: experiences, habits, travel, health, work, study, media, money, community, culture, news, plans.
   Same data format as levels/a1.js and levels/a2.js:
   Vocab word:  w = word, th = Thai meaning, en = short English meaning, e = emoji, ex = example sentence (contains the word), exTh = Thai translation
   brief[skill]: goal + key points shown before each lesson (en / th)
   Listening/Reading: text, textTh, gist, questions {t:'mc'|'tf', q, o, a, why}; Reading texts are about 200–260 words
   Question bank is about 2x what one attempt uses; every attempt draws a fresh set. */
window.LEVEL_DATA = window.LEVEL_DATA || {};
(function () {
  const W = (en, th) => ({ en, th });
  const WRITE_STD = [
    W('Link your ideas: and, but, because, so, however, then, finally.', 'เชื่อมความคิดด้วยคำเชื่อม: and, but, because, so, however, then, finally'),
    W('Before you finish, check: capital letters, spelling, verb forms, and punctuation.', 'ก่อนส่งงาน ตรวจ: ตัวพิมพ์ใหญ่ การสะกด รูปกริยา และเครื่องหมายวรรคตอน')
  ];

  window.LEVEL_DATA.B1 = {
    units: [
      /* ================= Unit 1 ================= */
      {
        id: 'b1u1', title: 'Life Experiences', grammar: 'present perfect vs past simple',
        brief: {
          vocab: {
            goal: W('Learn 12 words to talk about experiences, feelings and challenges.', 'เรียนคำศัพท์ 12 คำสำหรับพูดถึงประสบการณ์ ความรู้สึก และความท้าทาย'),
            points: [
              W('These words help you tell a story about your life: adventure, challenge, achievement.', 'คำเหล่านี้ช่วยให้เล่าเรื่องชีวิตได้: adventure (การผจญภัย), challenge (ความท้าทาย), achievement (ความสำเร็จ)'),
              W('Some words describe feelings: proud, nervous, brave.', 'บางคำบอกความรู้สึก: proud (ภูมิใจ), nervous (ประหม่า), brave (กล้าหาญ)'),
              W('Say each word, then use it in a sentence about your own life.', 'พูดแต่ละคำออกเสียง แล้วลองแต่งประโยคเกี่ยวกับชีวิตของคุณเอง')
            ]
          },
          listening: {
            goal: W('Understand a conversation about past experiences.', 'เข้าใจบทสนทนาเกี่ยวกับประสบการณ์ในอดีต'),
            points: [
              W('Listen for “Have you ever…?” and “I have never…”: they ask about or talk about your life experience.', 'ฟังประโยค “Have you ever…?” และ “I have never…” ซึ่งถามหรือพูดถึงประสบการณ์ชีวิต'),
              W('Listen for time words: “two years ago” means the past simple; “ever” and “since” mean the present perfect.', 'ฟังคำบอกเวลา: “two years ago” = past simple, “ever” และ “since” = present perfect')
            ]
          },
          reading: {
            goal: W('Read a text about a year studying abroad (about 200 words).', 'อ่านบทความเกี่ยวกับการไปเรียนต่างประเทศหนึ่งปี (ประมาณ 200 คำ)'),
            points: [
              W('Text structure: (1) the decision, (2) the first problems, (3) how things got better, (4) what she learned.', 'โครงสร้าง: (1) การตัดสินใจ (2) ปัญหาช่วงแรก (3) สิ่งที่ดีขึ้น (4) สิ่งที่ได้เรียนรู้'),
              W('Notice which sentences are about “now” (present perfect) and which are about a finished time (past simple).', 'สังเกตว่าประโยคไหนพูดถึง “ปัจจุบัน” (present perfect) และประโยคไหนพูดถึงเวลาที่จบไปแล้ว (past simple)')
            ]
          },
          writing: {
            goal: W('Write about your experiences with the present perfect and the past simple.', 'เขียนเล่าประสบการณ์ด้วย present perfect และ past simple'),
            points: [
              W('Present perfect = have/has + past participle. Use it for experience up to now: I have been to Japan.', 'present perfect = have/has + past participle ใช้กับประสบการณ์จนถึงปัจจุบัน: I have been to Japan.'),
              W('Past simple = a finished time: I went to Japan in 2019. Time words: yesterday, last year, two years ago.', 'past simple = เวลาที่จบไปแล้ว: I went to Japan in 2019. คำบอกเวลา: yesterday, last year, two years ago'),
              W('Use for + a period of time and since + a starting point: for five years, since 2020.', 'ใช้ for + ช่วงเวลา และ since + จุดเริ่มต้น: for five years, since 2020'),
              ...WRITE_STD
            ]
          },
          speaking: {
            goal: W('Talk about what you have done and what you did.', 'พูดเรื่องสิ่งที่คุณเคยทำและสิ่งที่ทำไปแล้ว'),
            points: [
              W('Stress the key word: I have NEVER travelled alone.', 'เน้นเสียงคำสำคัญ: I have NEVER travelled alone.'),
              W('“Have” is short in speech: I’ve been, she’s lived.', 'ในการพูด “have” ออกเสียงสั้น: I’ve been, she’s lived')
            ]
          }
        },
        vocab: [
          { w: 'adventure', th: 'การผจญภัย', en: 'an exciting or unusual experience', e: '🏔️', ex: 'Our trip to the mountains was a great adventure.', exTh: 'การเดินทางไปภูเขาของเราเป็นการผจญภัยที่ยอดเยี่ยม' },
          { w: 'memory', th: 'ความทรงจำ', en: 'something that you remember from the past', e: '🧠', ex: 'This photo brings back a happy memory.', exTh: 'รูปนี้ทำให้นึกถึงความทรงจำที่มีความสุข' },
          { w: 'challenge', th: 'ความท้าทาย', en: 'something difficult that tests you', e: '💪', ex: 'Learning a new language is a big challenge.', exTh: 'การเรียนภาษาใหม่เป็นความท้าทายใหญ่' },
          { w: 'opportunity', th: 'โอกาส', en: 'a chance to do something good', e: '🚪', ex: 'This job is a great opportunity for me.', exTh: 'งานนี้เป็นโอกาสที่ดีสำหรับฉัน' },
          { w: 'mistake', th: 'ความผิดพลาด', en: 'something that is not correct', e: '❌', ex: 'Everyone makes a mistake sometimes.', exTh: 'ทุกคนทำผิดพลาดได้บ้าง' },
          { w: 'proud', th: 'ภูมิใจ', en: 'very happy about something you or someone you know did', e: '🥇', ex: 'My parents are proud of me.', exTh: 'พ่อแม่ของฉันภูมิใจในตัวฉัน' },
          { w: 'nervous', th: 'ประหม่า กังวล', en: 'worried and a little afraid', e: '😬', ex: 'I always feel nervous before an exam.', exTh: 'ฉันรู้สึกประหม่าทุกครั้งก่อนสอบ' },
          { w: 'brave', th: 'กล้าหาญ', en: 'not afraid of danger or difficulty', e: '🦁', ex: 'It was brave of him to speak first.', exTh: 'การที่เขาพูดก่อนเป็นเรื่องที่กล้าหาญ' },
          { w: 'discover', th: 'ค้นพบ', en: 'to find or learn something for the first time', e: '🔍', ex: 'I want to discover new places.', exTh: 'ฉันอยากค้นพบสถานที่ใหม่ๆ' },
          { w: 'manage', th: 'ทำสำเร็จ จัดการได้', en: 'to succeed in doing something difficult', e: '🛠️', ex: 'How did you manage to learn so fast?', exTh: 'คุณเรียนได้เร็วขนาดนั้นได้อย่างไร' },
          { w: 'give up', th: 'ยอมแพ้ เลิกพยายาม', en: 'to stop trying', e: '🏳️', ex: 'Don’t give up. You are nearly there!', exTh: 'อย่ายอมแพ้ คุณใกล้ถึงแล้ว!' },
          { w: 'achievement', th: 'ความสำเร็จ', en: 'something good that you did with effort', e: '🏆', ex: 'Finishing the marathon was a real achievement.', exTh: 'การวิ่งมาราธอนจบเป็นความสำเร็จที่แท้จริง' }
        ],
        listening: {
          title: 'Have You Ever…?',
          text: 'Nina: Have you ever been to another country, Leo?\nLeo: Yes, I have. I went to Japan two years ago. It was a great adventure.\nNina: Wow! How long did you stay there?\nLeo: Three weeks. I have visited Spain too, but only once.\nNina: I have never travelled alone. I think I would feel nervous.\nLeo: At first I was nervous, too. But I managed to make friends on the first day, and I have kept in touch with them ever since.\nNina: That is a lovely memory. Maybe I will try it next summer!',
          textTh: 'นีน่า: ลีโอ คุณเคยไปต่างประเทศไหม\nลีโอ: เคยครับ ผมไปญี่ปุ่นเมื่อสองปีก่อน เป็นการผจญภัยที่ยอดเยี่ยม\nนีน่า: ว้าว! คุณอยู่ที่นั่นนานแค่ไหน\nลีโอ: สามสัปดาห์ ผมเคยไปสเปนด้วย แต่แค่ครั้งเดียว\nนีน่า: ฉันไม่เคยเดินทางคนเดียวเลย คิดว่าคงรู้สึกประหม่า\nลีโอ: ตอนแรกผมก็ประหม่าเหมือนกัน แต่ผมทำความรู้จักเพื่อนได้ตั้งแต่วันแรก และติดต่อกับพวกเขามาตลอดตั้งแต่นั้น\nนีน่า: เป็นความทรงจำที่น่ารักจัง บางทีฉันอาจลองดูในฤดูร้อนหน้า!',
          gist: 'Leo tells Nina about his trip to Japan. He was nervous at first, but made friends and kept in touch with them.',
          questions: [
            { t: 'mc', q: 'Where did Leo go two years ago?', o: ['Japan', 'Spain', 'Korea', 'Italy'], a: 0, why: W('“I went to Japan two years ago.”', '“I went to Japan two years ago.” (ผมไปญี่ปุ่นเมื่อสองปีก่อน)') },
            { t: 'mc', q: 'How long did Leo stay in Japan?', o: ['One week', 'Two weeks', 'Three weeks', 'One month'], a: 2, why: W('“Three weeks.”', '“Three weeks.” (สามสัปดาห์)') },
            { t: 'tf', q: 'Leo has been to Spain more than once.', a: false, why: W('“I have visited Spain too, but only once.”', '“I have visited Spain too, but only once.” (ไปสเปนแค่ครั้งเดียว)') },
            { t: 'tf', q: 'Nina has travelled alone.', a: false, why: W('Nina says “I have never travelled alone.”', 'นีน่าพูดว่า “I have never travelled alone.” (ไม่เคยเดินทางคนเดียว)') },
            { t: 'mc', q: 'How did Leo feel at first?', o: ['Nervous', 'Bored', 'Angry', 'Sleepy'], a: 0, why: W('“At first I was nervous, too.”', '“At first I was nervous, too.” (ตอนแรกก็ประหม่า)') },
            { t: 'mc', q: 'What did Leo manage to do on the first day?', o: ['Make friends', 'Find a hotel', 'Learn Japanese', 'Buy a ticket'], a: 0, why: W('“I managed to make friends on the first day.”', '“I managed to make friends on the first day.” (ทำความรู้จักเพื่อนได้ตั้งแต่วันแรก)') },
            { t: 'tf', q: 'Leo is still in touch with his friends from Japan.', a: true, why: W('“I have kept in touch with them ever since.”', '“I have kept in touch with them ever since.” (ติดต่อกันมาตลอด)') },
            { t: 'mc', q: 'Why does Nina think she would feel nervous?', o: ['She has never travelled alone.', 'She does not like Japan.', 'She has no money.', 'She is too old.'], a: 0, why: W('“I have never travelled alone. I think I would feel nervous.”', '“I have never travelled alone. I think I would feel nervous.” (ไม่เคยเดินทางคนเดียว เลยคิดว่าคงประหม่า)') },
            { t: 'mc', q: 'When might Nina try travelling?', o: ['Next summer', 'Next week', 'Tomorrow', 'Last year'], a: 0, why: W('“Maybe I will try it next summer!”', '“Maybe I will try it next summer!” (บางทีจะลองในฤดูร้อนหน้า)') },
            { t: 'mc', q: 'Which sentence is about a finished time in the past?', o: ['I went to Japan two years ago.', 'I have visited Spain.', 'I have never travelled alone.', 'I have kept in touch.'], a: 0, why: W('“Two years ago” is a finished time, so we use the past simple.', '“two years ago” เป็นเวลาที่จบไปแล้ว จึงใช้ past simple') }
          ],
          dictation: ['Have you ever been to another country?', 'I went to Japan two years ago.', 'I have never travelled alone.', 'I managed to make friends.']
        },
        reading: {
          title: 'A Year in Canada',
          text: 'When Sofia was nineteen, she decided to study abroad. She had never lived away from home, so she felt both excited and nervous. In September she moved to Toronto, and her first weeks were difficult. At first she thought that she would never feel at home, but she was wrong. She made some mistakes with her English, and she got lost twice on the underground. However, she did not give up. She joined a language club, and there she met students from many countries. Since then she has made more than twenty new friends. During the year she has also discovered a lot about herself. She has learned to cook, she has travelled to Montreal and Vancouver, and she has even taken part in a charity race. Last month she finished the race in two hours, which was a big achievement for her. Her parents have always been proud of her, and they visited her in March. She has also started to write a blog about her life in Canada, and many of her old friends read it every week. “I have changed a lot,” Sofia says. “A year ago I was afraid of every challenge. Now I look for opportunities. Studying abroad was the bravest thing I have ever done.”',
          textTh: 'ตอนที่โซเฟียอายุสิบเก้า เธอตัดสินใจไปเรียนต่างประเทศ เธอไม่เคยอยู่ห่างบ้านมาก่อน จึงรู้สึกทั้งตื่นเต้นและประหม่า ในเดือนกันยายนเธอย้ายไปโตรอนโต และสัปดาห์แรกๆ ก็ยากลำบาก ตอนแรกเธอคิดว่าจะไม่มีวันรู้สึกเหมือนอยู่บ้าน แต่เธอคิดผิด เธอพูดภาษาอังกฤษผิดหลายครั้ง และหลงทางบนรถไฟใต้ดินสองครั้ง แต่เธอไม่ยอมแพ้ เธอเข้าชมรมภาษา และได้พบนักเรียนจากหลายประเทศ ตั้งแต่นั้นมาเธอมีเพื่อนใหม่มากกว่ายี่สิบคน ตลอดปีเธอยังได้ค้นพบอะไรมากมายเกี่ยวกับตัวเอง เธอเรียนทำอาหาร เดินทางไปมอนทรีออลและแวนคูเวอร์ และเข้าร่วมการวิ่งการกุศลด้วย เดือนที่แล้วเธอวิ่งจบในสองชั่วโมง ซึ่งเป็นความสำเร็จใหญ่สำหรับเธอ พ่อแม่ภูมิใจในตัวเธอเสมอ และมาเยี่ยมเธอในเดือนมีนาคม เธอยังเริ่มเขียนบล็อกเกี่ยวกับชีวิตในแคนาดา และเพื่อนเก่าหลายคนอ่านทุกสัปดาห์ “ฉันเปลี่ยนไปมาก” โซเฟียพูด “เมื่อปีที่แล้วฉันกลัวทุกความท้าทาย ตอนนี้ฉันมองหาโอกาส การไปเรียนต่างประเทศเป็นสิ่งที่กล้าหาญที่สุดที่ฉันเคยทำ”',
          gist: 'Sofia studied in Canada for a year. It was hard at first, but she made friends, learned new things and became more confident.',
          tip: W('Present perfect (have/has + past participle) connects the past with now: She has made twenty friends. Past simple is for a finished time: She finished the race last month. Time words: ever, never, since, for → present perfect; yesterday, last month, ago → past simple.', 'present perfect (have/has + past participle) เชื่อมอดีตกับปัจจุบัน: She has made twenty friends. (เธอมีเพื่อนยี่สิบคนแล้ว) past simple ใช้กับเวลาที่จบไปแล้ว: She finished the race last month. คำบอกเวลา: ever, never, since, for → present perfect; yesterday, last month, ago → past simple'),
          questions: [
            { t: 'mc', q: 'How old was Sofia when she decided to study abroad?', o: ['Seventeen', 'Eighteen', 'Nineteen', 'Twenty'], a: 2, why: W('“When Sofia was nineteen, she decided to study abroad.”', '“When Sofia was nineteen, she decided to study abroad.” (ตอนอายุสิบเก้า)') },
            { t: 'mc', q: 'Where did she move in September?', o: ['Toronto', 'Montreal', 'Vancouver', 'London'], a: 0, why: W('“In September she moved to Toronto.”', '“In September she moved to Toronto.” (เดือนกันยายนย้ายไปโตรอนโต)') },
            { t: 'tf', q: 'Sofia had lived away from home before.', a: false, why: W('“She had never lived away from home.”', '“She had never lived away from home.” (ไม่เคยอยู่ห่างบ้านมาก่อน)') },
            { t: 'mc', q: 'What did Sofia do to meet people?', o: ['She joined a language club.', 'She went to a concert.', 'She got a job.', 'She called her parents.'], a: 0, why: W('“She joined a language club, and there she met students from many countries.”', '“She joined a language club, and there she met students from many countries.” (เข้าชมรมภาษาและพบนักเรียนจากหลายประเทศ)') },
            { t: 'mc', q: 'How many new friends has she made?', o: ['Five', 'Ten', 'More than twenty', 'More than fifty'], a: 2, why: W('“She has made more than twenty new friends.”', '“Since then she has made more than twenty new friends.” (มีเพื่อนใหม่มากกว่ายี่สิบคน)') },
            { t: 'tf', q: 'Sofia has only stayed in Toronto.', a: false, why: W('“She has travelled to Montreal and Vancouver.”', '“she has travelled to Montreal and Vancouver.” (เธอเดินทางไปมอนทรีออลและแวนคูเวอร์ด้วย)') },
            { t: 'mc', q: 'What did she finish last month?', o: ['A charity race', 'A university course', 'A cooking class', 'A language test'], a: 0, why: W('“Last month she finished the race in two hours.”', '“Last month she finished the race in two hours.” (เดือนที่แล้ววิ่งจบในสองชั่วโมง)') },
            { t: 'mc', q: 'When did her parents visit her?', o: ['In January', 'In March', 'In June', 'In September'], a: 1, why: W('“…they visited her in March.”', '“…they visited her in March.” (มาเยี่ยมในเดือนมีนาคม)') },
            { t: 'tf', q: 'Sofia is still afraid of every challenge.', a: false, why: W('“A year ago I was afraid of every challenge. Now I look for opportunities.”', '“A year ago I was afraid of every challenge. Now I look for opportunities.” (ตอนนี้มองหาโอกาส)') },
            { t: 'mc', q: 'Which sentence is about a finished time in the past?', o: ['She finished the race last month.', 'She has made friends.', 'She has learned to cook.', 'She has changed a lot.'], a: 0, why: W('“Last month” is a finished time: past simple.', '“last month” เป็นเวลาที่จบไปแล้ว: past simple') }
          ]
        },
        writing: {
          fills: [
            { q: 'I ___ to Italy three years ago. (go)', a: ['went'], why: W('“Three years ago” is a finished time: past simple, go → went.', '“three years ago” เป็นเวลาที่จบไปแล้ว: past simple, go → went') },
            { q: 'She has ___ in London since 2019. (live)', a: ['lived'], why: W('has + past participle: lived.', 'has + past participle: lived') },
            { q: 'Have you ___ eaten Thai food?', a: ['ever'], why: W('“Ever” is used in questions about experience.', '“ever” ใช้ในคำถามเรื่องประสบการณ์') },
            { q: 'We ___ the film yesterday. (see)', a: ['saw'], why: W('“Yesterday” is a finished time: saw.', '“yesterday” เป็นเวลาที่จบไปแล้ว: saw') },
            { q: 'I have never ___ a horse. (ride)', a: ['ridden'], why: W('Past participle of ride: ridden.', 'past participle ของ ride คือ ridden') },
            { q: 'He has worked here ___ five years.', a: ['for'], why: W('Use “for” with a period of time.', 'ใช้ “for” กับช่วงเวลา') },
            { q: 'She has been a teacher ___ 2015.', a: ['since'], why: W('Use “since” with a starting point.', 'ใช้ “since” กับจุดเริ่มต้นของเวลา') },
            { q: 'Last year they ___ a new house. (buy)', a: ['bought'], why: W('“Last year” is a finished time: buy → bought.', '“last year” เป็นเวลาที่จบไปแล้ว: buy → bought') }
          ],
          orders: [
            { s: 'I have never been to Japan.', th: 'ฉันไม่เคยไปญี่ปุ่น', why: W('Subject + have + never + past participle.', 'ประธาน + have + never + past participle') },
            { s: 'She moved to Canada last year.', th: 'เธอย้ายไปแคนาดาเมื่อปีที่แล้ว', why: W('Finished time (last year) → past simple.', 'เวลาที่จบไปแล้ว (last year) → past simple') },
            { s: 'Have you ever tried sushi?', th: 'คุณเคยลองซูชิไหม', why: W('Question: Have + you + ever + past participle?', 'คำถาม: Have + you + ever + past participle?') },
            { s: 'We have lived here for ten years.', th: 'เราอาศัยอยู่ที่นี่มาสิบปีแล้ว', why: W('Present perfect + for + period of time.', 'present perfect + for + ช่วงเวลา') }
          ],
          translate: [
            { th: 'ฉันเคยไปเกาหลีสองครั้ง', a: ['I have been to Korea twice', "I've been to Korea twice", 'I have visited Korea twice', "I've visited Korea twice"], why: W('เคยไป = have been to / have visited.', 'เคยไป = have been to / have visited') },
            { th: 'เขาย้ายไปลอนดอนเมื่อปีที่แล้ว', a: ['He moved to London last year'], why: W('เมื่อปีที่แล้ว = last year → past simple.', 'เมื่อปีที่แล้ว = last year → past simple') },
            { th: 'คุณเคยลองอาหารอินเดียไหม', a: ['Have you ever tried Indian food', 'Have you ever eaten Indian food'], why: W('คำถามประสบการณ์ = Have you ever + past participle?', 'คำถามประสบการณ์ = Have you ever + past participle?') },
            { th: 'ฉันอาศัยอยู่ที่นี่มาห้าปีแล้ว', a: ['I have lived here for five years', "I've lived here for five years"], why: W('มา…ปี = have lived + for + period.', 'มา…ปี = have lived + for + ช่วงเวลา') }
          ],
          free: {
            prompt: W('Write 4 sentences about your experiences: two with the present perfect and two with the past simple.', 'เขียน 4 ประโยคเกี่ยวกับประสบการณ์ของคุณ: สองประโยคใช้ present perfect และสองประโยคใช้ past simple'),
            sample: 'I have visited three countries. I have never tried skiing. Last year I went to the beach. I learned to swim when I was seven.',
            checklist: [
              W('I used the present perfect (have/has + past participle) at least twice.', 'ฉันใช้ present perfect (have/has + past participle) อย่างน้อยสองครั้ง'),
              W('I used the past simple with a finished time (last year, ago, in 2020).', 'ฉันใช้ past simple กับเวลาที่จบไปแล้ว (last year, ago, in 2020)'),
              W('I linked my ideas with and, but, because or so.', 'ฉันเชื่อมความคิดด้วย and, but, because หรือ so'),
              W('Every sentence starts with a capital letter and ends with a full stop.', 'ทุกประโยคขึ้นต้นด้วยตัวพิมพ์ใหญ่และจบด้วยจุด')
            ]
          }
        },
        speaking: {
          sentences: ['Have you ever been to another country?', 'I went to Japan two years ago.', 'I have never travelled alone.', 'She has lived here since 2019.', 'It was the bravest thing I have ever done.'],
          question: { q: 'What is the most interesting thing you have done?', sample: 'I have climbed a small mountain. It was hard, but I felt proud.' }
        }
      },

      /* ================= Unit 2 ================= */
      {
        id: 'b1u2', title: 'Habits & Routines', grammar: 'used to / be used to',
        brief: {
          vocab: {
            goal: W('Learn 12 words about habits, daily life and balance.', 'เรียนคำศัพท์ 12 คำเกี่ยวกับนิสัย ชีวิตประจำวัน และความสมดุล'),
            points: [
              W('Words for daily life: habit, routine, schedule, commute.', 'คำเกี่ยวกับชีวิตประจำวัน: habit (นิสัย), routine (กิจวัตร), schedule (ตารางเวลา), commute (การเดินทางไปทำงาน)'),
              W('Words for a healthy life: balance, relax, stress, regularly.', 'คำเกี่ยวกับชีวิตที่ดี: balance (ความสมดุล), relax (ผ่อนคลาย), stress (ความเครียด), regularly (สม่ำเสมอ)'),
              W('“get used to” is a phrase: learn the whole phrase.', '“get used to” เป็นวลี: ให้จำทั้งวลี')
            ]
          },
          listening: {
            goal: W('Understand a conversation about how life has changed.', 'เข้าใจบทสนทนาเกี่ยวกับชีวิตที่เปลี่ยนไป'),
            points: [
              W('Listen for “used to”: it tells you about the past, not now.', 'ฟังคำว่า “used to” ซึ่งบอกเรื่องในอดีตที่ไม่ใช่ตอนนี้'),
              W('Listen for “now” and “these days”: they show what is different today.', 'ฟังคำว่า “now” และ “these days” ซึ่งบอกว่าปัจจุบันแตกต่างอย่างไร')
            ]
          },
          reading: {
            goal: W('Read a text about moving from a village to a city (about 210 words).', 'อ่านบทความเกี่ยวกับการย้ายจากหมู่บ้านไปเมืองใหญ่ (ประมาณ 210 คำ)'),
            points: [
              W('Text structure: (1) life in the past, (2) the move, (3) the difficult start, (4) life now.', 'โครงสร้าง: (1) ชีวิตในอดีต (2) การย้ายที่อยู่ (3) ช่วงเริ่มต้นที่ยาก (4) ชีวิตปัจจุบัน'),
              W('Make two lists in your mind: “then” and “now”.', 'ลองแบ่งเป็นสองรายการในใจ: “สมัยก่อน” และ “ตอนนี้”')
            ]
          },
          writing: {
            goal: W('Write about past habits and new routines.', 'เขียนเกี่ยวกับนิสัยในอดีตและกิจวัตรใหม่'),
            points: [
              W('used to + base verb = a past habit that has stopped: I used to walk to school.', 'used to + กริยาช่องเดิม = นิสัยในอดีตที่หยุดไปแล้ว: I used to walk to school.'),
              W('Negative: didn’t use to. Question: Did you use to…?', 'ปฏิเสธ: didn’t use to คำถาม: Did you use to…?'),
              W('be/get used to + -ing = something normal for you now: I am used to getting up early.', 'be/get used to + -ing = สิ่งที่คุ้นเคยแล้วตอนนี้: I am used to getting up early.'),
              ...WRITE_STD
            ]
          },
          speaking: {
            goal: W('Talk about how your life used to be and how it is now.', 'พูดเรื่องชีวิตเมื่อก่อนและชีวิตตอนนี้'),
            points: [
              W('“Used to” sounds like “yoostə”: I used to live here.', '“used to” ออกเสียงประมาณ “ยูสทู”: I used to live here.'),
              W('Stress the contrast: I USED to walk, but NOW I drive.', 'เน้นความต่าง: I USED to walk, but NOW I drive.')
            ]
          }
        },
        vocab: [
          { w: 'habit', th: 'นิสัย สิ่งที่ทำเป็นประจำ', en: 'something that you do regularly', e: '🔁', ex: 'Drinking water in the morning is a good habit.', exTh: 'การดื่มน้ำตอนเช้าเป็นนิสัยที่ดี' },
          { w: 'routine', th: 'กิจวัตร', en: 'the things that you do every day in the same order', e: '📆', ex: 'My morning routine takes about an hour.', exTh: 'กิจวัตรตอนเช้าของฉันใช้เวลาประมาณหนึ่งชั่วโมง' },
          { w: 'schedule', th: 'ตารางเวลา', en: 'a plan of what you will do and when', e: '🗓️', ex: 'I have a busy schedule this week.', exTh: 'สัปดาห์นี้ตารางเวลาของฉันแน่นมาก' },
          { w: 'commute', th: 'เดินทางไปทำงาน/ไปเรียน', en: 'to travel to work or school every day', e: '🚆', ex: 'I commute to work by train.', exTh: 'ฉันเดินทางไปทำงานด้วยรถไฟ' },
          { w: 'balance', th: 'ความสมดุล', en: 'a good mix of different things', e: '⚖️', ex: 'It is important to find a balance between work and rest.', exTh: 'การหาสมดุลระหว่างการทำงานกับการพักผ่อนเป็นเรื่องสำคัญ' },
          { w: 'relax', th: 'ผ่อนคลาย', en: 'to rest and feel calm', e: '🛋️', ex: 'I like to relax with a book after dinner.', exTh: 'ฉันชอบผ่อนคลายกับหนังสือหลังมื้อเย็น' },
          { w: 'stress', th: 'ความเครียด', en: 'a feeling of worry because of problems or too much work', e: '😣', ex: 'Too much work can cause stress.', exTh: 'งานที่มากเกินไปอาจทำให้เครียด' },
          { w: 'regularly', th: 'อย่างสม่ำเสมอ', en: 'often and at the same times', e: '⏱️', ex: 'You should exercise regularly.', exTh: 'คุณควรออกกำลังกายอย่างสม่ำเสมอ' },
          { w: 'strict', th: 'เข้มงวด', en: 'making sure that people follow the rules', e: '📏', ex: 'Our teacher was very strict when I was young.', exTh: 'ตอนฉันเด็กๆ ครูของเราเข้มงวดมาก' },
          { w: 'tidy', th: 'เป็นระเบียบ เรียบร้อย', en: 'clean and in good order', e: '🧹', ex: 'Please keep your room tidy.', exTh: 'ช่วยทำให้ห้องของคุณเรียบร้อยอยู่เสมอนะ' },
          { w: 'spare time', th: 'เวลาว่าง', en: 'time when you are not working', e: '🎨', ex: 'In my spare time I like to cook.', exTh: 'ในเวลาว่างฉันชอบทำอาหาร' },
          { w: 'get used to', th: 'เริ่มคุ้นเคยกับ', en: 'to slowly become comfortable with something new', e: '🌱', ex: 'It takes time to get used to a new city.', exTh: 'ต้องใช้เวลาในการเริ่มคุ้นเคยกับเมืองใหม่' }
        ],
        listening: {
          title: 'Life Has Changed',
          text: 'Anna: Ben, you look much more relaxed these days.\nBen: I am! I used to commute for two hours every day, but now I work from home.\nAnna: I used to do that too, and I hated it. Do you miss the office?\nBen: A little. I am not used to working alone yet, but I am getting used to it.\nAnna: What do you do in your spare time now?\nBen: I used to watch TV every evening. Now I go running three times a week.\nAnna: That is a great habit. I should try it!',
          textTh: 'แอนนา: เบน ช่วงนี้คุณดูผ่อนคลายขึ้นมากเลย\nเบน: ใช่ครับ! เมื่อก่อนผมเดินทางไปทำงานวันละสองชั่วโมง แต่ตอนนี้ผมทำงานที่บ้าน\nแอนนา: ฉันเคยเดินทางแบบนั้นเหมือนกัน และเกลียดมาก คุณคิดถึงที่ออฟฟิศไหม\nเบน: นิดหน่อย ผมยังไม่คุ้นกับการทำงานคนเดียว แต่กำลังเริ่มคุ้นแล้ว\nแอนนา: ตอนนี้ยามว่างคุณทำอะไร\nเบน: เมื่อก่อนผมดูทีวีทุกเย็น ตอนนี้ผมไปวิ่งสัปดาห์ละสามครั้ง\nแอนนา: เป็นนิสัยที่ดีเลย ฉันน่าจะลองบ้าง!',
          gist: 'Ben talks about how his life has changed: he works from home and goes running instead of watching TV.',
          questions: [
            { t: 'mc', q: 'How long did Ben use to commute every day?', o: ['Two hours', 'One hour', 'Ten minutes', 'Thirty minutes'], a: 0, why: W('“I used to commute for two hours every day.”', '“I used to commute for two hours every day.” (เมื่อก่อนเดินทางวันละสองชั่วโมง)') },
            { t: 'mc', q: 'Where does Ben work now?', o: ['At home', 'In an office', 'In a café', 'On a train'], a: 0, why: W('“…now I work from home.”', '“…now I work from home.” (ตอนนี้ทำงานที่บ้าน)') },
            { t: 'tf', q: 'Ben misses the office a little.', a: true, why: W('“A little.”', '“A little.” (คิดถึงนิดหน่อย)') },
            { t: 'tf', q: 'Ben is already completely used to working alone.', a: false, why: W('“I am not used to working alone yet, but I am getting used to it.”', '“I am not used to working alone yet, but I am getting used to it.” (ยังไม่คุ้นเต็มที่ แต่กำลังเริ่มคุ้น)') },
            { t: 'mc', q: 'What did Ben use to do every evening?', o: ['Watch TV', 'Go running', 'Cook dinner', 'Read books'], a: 0, why: W('“I used to watch TV every evening.”', '“I used to watch TV every evening.” (เมื่อก่อนดูทีวีทุกเย็น)') },
            { t: 'mc', q: 'How often does Ben go running now?', o: ['Every day', 'Three times a week', 'Once a month', 'Never'], a: 1, why: W('“Now I go running three times a week.”', '“Now I go running three times a week.” (ตอนนี้วิ่งสัปดาห์ละสามครั้ง)') },
            { t: 'tf', q: 'Anna also used to work from home.', a: true, why: W('Anna says “I used to do that too.”', 'แอนนาพูดว่า “I used to do that too.” (ฉันเคยทำแบบนั้นเหมือนกัน)') },
            { t: 'mc', q: 'What does Anna think about running?', o: ['It is a great habit.', 'It is too tiring.', 'It is boring.', 'It is dangerous.'], a: 0, why: W('“That is a great habit.”', '“That is a great habit.” (เป็นนิสัยที่ดี)') },
            { t: 'mc', q: 'Which sentence means “it is becoming normal for me”?', o: ['I am getting used to it.', 'I used to do it.', 'I did not do it.', 'I will do it.'], a: 0, why: W('“Get used to” = slowly become comfortable with something.', '“get used to” = ค่อยๆ เริ่มคุ้นเคยกับสิ่งนั้น') },
            { t: 'mc', q: '“I used to commute for two hours” means…', o: ['I commuted in the past, but not now.', 'I commute now.', 'I will commute soon.', 'I never commute.'], a: 0, why: W('“Used to” talks about a past habit that has stopped.', '“used to” พูดถึงนิสัยในอดีตที่หยุดไปแล้ว') }
          ],
          dictation: ['I used to watch TV every evening.', 'I am not used to working alone.', 'She is getting used to the new job.', 'Did you use to play football?']
        },
        reading: {
          title: 'The Village and the City',
          text: 'Maria grew up in a small village by the sea. When she was a child, her life was very different from her life today. She used to get up at six o’clock to help her father with the boats, and she used to walk to school along the beach. There was no cinema, so in her spare time she used to play games with her friends outside. Her family did not use to have a car, and they did not use to eat out. Ten years ago Maria moved to a big city for her work. At first she was not used to the noise and the traffic, and her daily commute by train made her tired. She often felt stress, and she missed the quiet life. Her neighbours did not use to talk to her, and she felt very alone. Slowly, things changed. She found a balance between work and rest, and she began to relax by walking in the park every evening. Now she is used to living in the city, and she even enjoys it. She has made good friends at her yoga class, and they often have dinner together at weekends. She keeps a tidy flat and follows a regular routine. But every summer she goes back to the village, because some habits never change.',
          textTh: 'มาเรียเติบโตในหมู่บ้านเล็กๆ ริมทะเล ตอนเป็นเด็ก ชีวิตของเธอแตกต่างจากชีวิตทุกวันนี้มาก เมื่อก่อนเธอตื่นตอนหกโมงเพื่อช่วยพ่อทำงานกับเรือ และเดินไปโรงเรียนตามชายหาด ที่นั่นไม่มีโรงหนัง เธอจึงเล่นเกมกับเพื่อนข้างนอกในเวลาว่าง ครอบครัวเธอไม่เคยมีรถ และไม่เคยกินข้าวนอกบ้าน สิบปีก่อนมาเรียย้ายไปเมืองใหญ่เพราะงาน ตอนแรกเธอไม่คุ้นกับเสียงดังและการจราจร และการเดินทางไปทำงานด้วยรถไฟทุกวันทำให้เธอเหนื่อย เธอมักรู้สึกเครียดและคิดถึงชีวิตที่เงียบสงบ เพื่อนบ้านไม่ค่อยพูดคุยกับเธอ และเธอรู้สึกโดดเดี่ยวมาก ค่อยๆ ทุกอย่างก็เปลี่ยนไป เธอหาสมดุลระหว่างการทำงานกับการพักผ่อนได้ และเริ่มผ่อนคลายด้วยการเดินในสวนสาธารณะทุกเย็น ตอนนี้เธอคุ้นกับการอยู่ในเมืองแล้ว และยังชอบด้วย เธอมีเพื่อนสนิทที่คลาสโยคะ และพวกเขามักกินมื้อเย็นด้วยกันในวันหยุดสุดสัปดาห์ เธอรักษาห้องให้เป็นระเบียบและมีกิจวัตรสม่ำเสมอ แต่ทุกฤดูร้อนเธอกลับไปหมู่บ้าน เพราะนิสัยบางอย่างไม่เปลี่ยน',
          gist: 'Maria moved from a quiet village to a big city. She found it hard at first, but now she is used to city life.',
          tip: W('used to + base verb = a past habit or state that is finished: She used to walk to school. be/get used to + -ing = normal for you now: She is used to living in the city. Negative: didn’t use to. Question: Did you use to…?', 'used to + กริยาช่องเดิม = นิสัยหรือสภาพในอดีตที่จบแล้ว: She used to walk to school. (เมื่อก่อนเธอเดินไปโรงเรียน) be/get used to + -ing = ตอนนี้คุ้นเคยแล้ว: She is used to living in the city. ปฏิเสธ: didn’t use to คำถาม: Did you use to…?'),
          questions: [
            { t: 'mc', q: 'Where did Maria grow up?', o: ['In a small village by the sea', 'In a big city', 'In the mountains', 'On a boat'], a: 0, why: W('“Maria grew up in a small village by the sea.”', '“Maria grew up in a small village by the sea.” (เติบโตในหมู่บ้านเล็กๆ ริมทะเล)') },
            { t: 'mc', q: 'What time did she use to get up?', o: ['At five', 'At six', 'At seven', 'At eight'], a: 1, why: W('“She used to get up at six o’clock.”', '“She used to get up at six o’clock.” (ตื่นตอนหกโมง)') },
            { t: 'tf', q: 'There was a cinema in the village.', a: false, why: W('“There was no cinema.”', '“There was no cinema.” (ไม่มีโรงหนัง)') },
            { t: 'mc', q: 'How did Maria go to school?', o: ['She walked along the beach.', 'She took the bus.', 'She rode a bike.', 'Her father drove her.'], a: 0, why: W('“She used to walk to school along the beach.”', '“she used to walk to school along the beach.” (เดินไปโรงเรียนตามชายหาด)') },
            { t: 'tf', q: 'Her family often used to eat out.', a: false, why: W('“They did not use to eat out.”', '“they did not use to eat out.” (ไม่เคยกินข้าวนอกบ้าน)') },
            { t: 'mc', q: 'Why did Maria move to the city?', o: ['For her work', 'For her studies', 'Because of the weather', 'To live near friends'], a: 0, why: W('“Maria moved to a big city for her work.”', '“Maria moved to a big city for her work.” (ย้ายไปเมืองใหญ่เพราะงาน)') },
            { t: 'mc', q: 'What was difficult for her at first?', o: ['The noise and the traffic', 'The food', 'The language', 'The weather'], a: 0, why: W('“She was not used to the noise and the traffic.”', '“she was not used to the noise and the traffic.” (ไม่คุ้นกับเสียงดังและการจราจร)') },
            { t: 'mc', q: 'How does Maria relax now?', o: ['She walks in the park every evening.', 'She watches TV.', 'She goes to the gym.', 'She plays games.'], a: 0, why: W('“She began to relax by walking in the park every evening.”', '“she began to relax by walking in the park every evening.” (ผ่อนคลายด้วยการเดินในสวนทุกเย็น)') },
            { t: 'tf', q: 'Maria is still not used to city life.', a: false, why: W('“Now she is used to living in the city.”', '“Now she is used to living in the city.” (ตอนนี้คุ้นกับการอยู่ในเมืองแล้ว)') },
            { t: 'mc', q: 'Which sentence is correct?', o: ['She is used to living in the city.', 'She used to living in the city.', 'She is use to live in the city.', 'She is used to live in the city.'], a: 0, why: W('be used to + verb-ing: used to living.', 'be used to + กริยา-ing: used to living') }
          ]
        },
        writing: {
          fills: [
            { q: 'I ___ to play tennis when I was a child.', a: ['used'], why: W('Past habit: used to + base verb.', 'นิสัยในอดีต: used to + กริยาช่องเดิม') },
            { q: 'She didn’t ___ to like coffee.', a: ['use'], why: W('In negatives we use “use to” (not “used to”).', 'ในประโยคปฏิเสธใช้ “use to” (ไม่ใช่ “used to”)') },
            { q: 'Did you ___ to live in Spain?', a: ['use'], why: W('After “did” we use “use to”.', 'หลัง “did” ใช้ “use to”') },
            { q: 'He is used to ___ up early. (get)', a: ['getting'], why: W('be used to + verb-ing: getting.', 'be used to + กริยา-ing: getting') },
            { q: 'I am not used ___ the cold weather.', a: ['to'], why: W('The phrase is “be used to”.', 'วลีคือ “be used to”') },
            { q: 'We ___ to go to the beach every summer.', a: ['used'], why: W('Past habit: used to + base verb.', 'นิสัยในอดีต: used to + กริยาช่องเดิม') },
            { q: 'It took me a month to get used to ___ in a big city. (live)', a: ['living'], why: W('get used to + verb-ing: living.', 'get used to + กริยา-ing: living') },
            { q: 'They didn’t use to ___ meat. (eat)', a: ['eat'], why: W('After “use to” we use the base verb: eat.', 'หลัง “use to” ใช้กริยาช่องเดิม: eat') }
          ],
          orders: [
            { s: 'I used to live in a small village.', th: 'ฉันเคยอาศัยอยู่ในหมู่บ้านเล็กๆ', why: W('Subject + used to + base verb.', 'ประธาน + used to + กริยาช่องเดิม') },
            { s: 'She is not used to the noise.', th: 'เธอไม่คุ้นกับเสียงดัง', why: W('be + not + used to + noun.', 'be + not + used to + คำนาม') },
            { s: 'Did you use to play the piano?', th: 'เมื่อก่อนคุณเคยเล่นเปียโนไหม', why: W('Question: Did + subject + use to + base verb?', 'คำถาม: Did + ประธาน + use to + กริยาช่องเดิม?') },
            { s: 'He is getting used to his new job.', th: 'เขากำลังเริ่มคุ้นกับงานใหม่', why: W('get used to + noun or verb-ing.', 'get used to + คำนามหรือกริยา-ing') }
          ],
          translate: [
            { th: 'ฉันเคยเดินไปโรงเรียน', a: ['I used to walk to school'], why: W('เคย (นิสัยในอดีต) = used to + verb.', 'เคย (นิสัยในอดีต) = used to + กริยา') },
            { th: 'เขาไม่คุ้นกับอากาศร้อน', a: ['He is not used to the hot weather', 'He isn’t used to the hot weather', "He isn't used to the hot weather", 'He is not used to hot weather', 'He is not used to the heat', 'He isn’t used to the heat', "He isn't used to the heat"], why: W('ไม่คุ้นกับ = be not used to + noun.', 'ไม่คุ้นกับ = be not used to + คำนาม') },
            { th: 'เมื่อก่อนฉันไม่ชอบผัก', a: ['I didn’t use to like vegetables', "I didn't use to like vegetables", 'I did not use to like vegetables'], why: W('Negative past habit: didn’t use to + base verb.', 'ปฏิเสธนิสัยในอดีต: didn’t use to + กริยาช่องเดิม') },
            { th: 'ฉันกำลังเริ่มชินกับงานใหม่', a: ['I am getting used to my new job', "I'm getting used to my new job", 'I am getting used to the new job', "I'm getting used to the new job"], why: W('เริ่มชิน = get used to.', 'เริ่มชิน = get used to') }
          ],
          free: {
            prompt: W('Write 4 sentences about how your life was different in the past and how it is now.', 'เขียน 4 ประโยคว่าชีวิตของคุณในอดีตต่างจากตอนนี้อย่างไร'),
            sample: 'I used to live in a small town. I used to walk to school every day. Now I live in a city. I am getting used to the traffic.',
            checklist: [
              W('I used “used to” + a base verb at least twice.', 'ฉันใช้ “used to” + กริยาช่องเดิม อย่างน้อยสองครั้ง'),
              W('I wrote about the present with “now” or “these days”.', 'ฉันเขียนเรื่องปัจจุบันด้วย “now” หรือ “these days”'),
              W('I used “be/get used to” + -ing or a noun once.', 'ฉันใช้ “be/get used to” + -ing หรือคำนามหนึ่งครั้ง'),
              W('Every sentence starts with a capital letter and ends with a full stop.', 'ทุกประโยคขึ้นต้นด้วยตัวพิมพ์ใหญ่และจบด้วยจุด')
            ]
          }
        },
        speaking: {
          sentences: ['I used to commute for two hours.', 'She didn’t use to like vegetables.', 'I am not used to working alone.', 'He is getting used to the new city.', 'Did you use to play outside?'],
          question: { q: 'What did you use to do when you were a child?', sample: 'I used to play outside with my friends every day.' }
        }
      },

      /* ================= Unit 3 ================= */
      {
        id: 'b1u3', title: 'Travel Stories', grammar: 'past perfect',
        brief: {
          vocab: {
            goal: W('Learn 12 words for travelling and sightseeing.', 'เรียนคำศัพท์ 12 คำสำหรับการเดินทางและการท่องเที่ยว'),
            points: [
              W('Travel words: destination, passport, backpack, hostel.', 'คำเกี่ยวกับการเดินทาง: destination (จุดหมายปลายทาง), passport (หนังสือเดินทาง), backpack (เป้สะพายหลัง), hostel (หอพักนักเดินทาง)'),
              W('Things to do: sightseeing, explore, cancel, get lost.', 'สิ่งที่ทำ: sightseeing (เที่ยวชมสถานที่), explore (สำรวจ), cancel (ยกเลิก), get lost (หลงทาง)'),
              W('Say each word and picture a place you know.', 'พูดแต่ละคำออกเสียง แล้วนึกภาพสถานที่ที่คุณรู้จัก')
            ]
          },
          listening: {
            goal: W('Understand a story about a trip where something went wrong.', 'เข้าใจเรื่องเล่าเกี่ยวกับการเดินทางที่มีเหตุการณ์ผิดพลาด'),
            points: [
              W('Listen for “had” + a past participle: it shows what happened first.', 'ฟังคำว่า “had” + past participle ซึ่งบอกว่าอะไรเกิดก่อน'),
              W('Put the events in order: first… then… after that…', 'เรียงเหตุการณ์ตามลำดับ: อันดับแรก… จากนั้น… หลังจากนั้น…')
            ]
          },
          reading: {
            goal: W('Read a travel story (about 210 words).', 'อ่านเรื่องเล่าการเดินทาง (ประมาณ 210 คำ)'),
            points: [
              W('Text structure: (1) the plan, (2) the problem, (3) the help, (4) the lesson.', 'โครงสร้าง: (1) แผน (2) ปัญหา (3) ความช่วยเหลือ (4) บทเรียน'),
              W('Find the sentences with “had”: they explain what happened before.', 'หาประโยคที่มี “had” เพราะอธิบายสิ่งที่เกิดขึ้นก่อนหน้านั้น')
            ]
          },
          writing: {
            goal: W('Write about what happened before another past event.', 'เขียนเล่าเหตุการณ์ที่เกิดก่อนอีกเหตุการณ์หนึ่งในอดีต'),
            points: [
              W('Past perfect = had + past participle: I had left my passport at home.', 'past perfect = had + past participle: I had left my passport at home.'),
              W('Use it for the earlier action: When I arrived, the train had left. (The train left first.)', 'ใช้กับเหตุการณ์ที่เกิดก่อน: When I arrived, the train had left. (รถไฟออกก่อน)'),
              W('Useful words: already, never … before, by the time, after, before.', 'คำที่ใช้บ่อย: already, never … before, by the time, after, before'),
              ...WRITE_STD
            ]
          },
          speaking: {
            goal: W('Tell a short travel story in the right order.', 'เล่าเรื่องการเดินทางสั้นๆ ตามลำดับที่ถูกต้อง'),
            points: [
              W('“Had” is short in speech: I’d left, she’d gone.', 'ในการพูด “had” ออกเสียงสั้น: I’d left, she’d gone'),
              W('Pause between the two events: “When we arrived, / the plane had left.”', 'หยุดเล็กน้อยระหว่างสองเหตุการณ์: “When we arrived, / the plane had left.”')
            ]
          }
        },
        vocab: [
          { w: 'destination', th: 'จุดหมายปลายทาง', en: 'the place where you are going', e: '📍', ex: 'Paris is a popular destination for tourists.', exTh: 'ปารีสเป็นจุดหมายปลายทางยอดนิยมของนักท่องเที่ยว' },
          { w: 'passport', th: 'หนังสือเดินทาง', en: 'an official document that you need to travel to other countries', e: '🛂', ex: 'Don’t forget your passport at the airport.', exTh: 'อย่าลืมพาสปอร์ตที่สนามบิน' },
          { w: 'souvenir', th: 'ของที่ระลึก', en: 'something that you buy to remember a trip', e: '🎁', ex: 'I bought a small souvenir for my mother.', exTh: 'ฉันซื้อของที่ระลึกชิ้นเล็กๆ ให้แม่' },
          { w: 'sightseeing', th: 'การเที่ยวชมสถานที่', en: 'visiting interesting places as a tourist', e: '📸', ex: 'We went sightseeing all day.', exTh: 'เราเที่ยวชมสถานที่ทั้งวัน' },
          { w: 'backpack', th: 'เป้สะพายหลัง', en: 'a bag that you carry on your back', e: '🎒', ex: 'She carried everything in a small backpack.', exTh: 'เธอใส่ทุกอย่างในเป้ใบเล็ก' },
          { w: 'tourist', th: 'นักท่องเที่ยว', en: 'a person who visits a place on holiday', e: '🧑‍🤝‍🧑', ex: 'The tourist asked me for directions.', exTh: 'นักท่องเที่ยวถามทางฉัน' },
          { w: 'guide', th: 'มัคคุเทศก์ ผู้นำทาง', en: 'a person who shows tourists around a place', e: '🧭', ex: 'Our guide told us the history of the castle.', exTh: 'ไกด์ของเราเล่าประวัติของปราสาทให้ฟัง' },
          { w: 'cancel', th: 'ยกเลิก', en: 'to say that something will not happen', e: '🚫', ex: 'They had to cancel the flight because of the storm.', exTh: 'พวกเขาต้องยกเลิกเที่ยวบินเพราะพายุ' },
          { w: 'explore', th: 'สำรวจ', en: 'to travel around a new place to learn about it', e: '🗺️', ex: 'We want to explore the old town.', exTh: 'เราอยากสำรวจเมืองเก่า' },
          { w: 'view', th: 'วิว ทิวทัศน์', en: 'what you can see from a place', e: '🌄', ex: 'The view from the hotel was beautiful.', exTh: 'วิวจากโรงแรมสวยมาก' },
          { w: 'hostel', th: 'โฮสเทล ที่พักราคาประหยัด', en: 'a cheap place to stay, often with shared rooms', e: '🛏️', ex: 'We stayed in a cheap hostel near the station.', exTh: 'เราพักในโฮสเทลราคาถูกใกล้สถานี' },
          { w: 'get lost', th: 'หลงทาง', en: 'to not know where you are', e: '❓', ex: 'It is easy to get lost in a big city.', exTh: 'การหลงทางในเมืองใหญ่เป็นเรื่องง่าย' }
        ],
        listening: {
          title: 'The Trip Home',
          text: 'Tom: You look tired, Jane. How was your trip?\nJane: It was an adventure! When I arrived at the airport, I realised I had left my passport at home.\nTom: Oh no! What did you do?\nJane: My brother had already gone to work, so I took a taxi back. By the time I returned, the check-in desk had closed.\nTom: So did you miss the flight?\nJane: Yes, but the airline had kept a seat on the next plane. I had never been so happy to see a ticket!\nTom: What a story. Did you enjoy the holiday after that?\nJane: Very much. After I had slept for ten hours, I went sightseeing every day.',
          textTh: 'ทอม: เจน คุณดูเหนื่อยนะ ทริปเป็นอย่างไรบ้าง\nเจน: เป็นการผจญภัยเลย! ตอนฉันถึงสนามบิน ฉันเพิ่งรู้ว่าลืมพาสปอร์ตไว้ที่บ้าน\nทอม: ไม่นะ! แล้วคุณทำอย่างไร\nเจน: พี่ชายของฉันไปทำงานแล้ว ฉันเลยนั่งแท็กซี่กลับไปเอา พอฉันกลับมา เคาน์เตอร์เช็กอินก็ปิดไปแล้ว\nทอม: แล้วคุณตกเครื่องหรือเปล่า\nเจน: ใช่ แต่สายการบินเก็บที่นั่งบนเที่ยวบินถัดไปให้ ฉันไม่เคยดีใจที่เห็นตั๋วขนาดนี้มาก่อน!\nทอม: เรื่องเล่าสุดยอดเลย หลังจากนั้นคุณสนุกกับวันหยุดไหม\nเจน: สนุกมาก หลังจากฉันนอนสิบชั่วโมง ฉันก็ไปเที่ยวชมสถานที่ทุกวัน',
          gist: 'Jane forgot her passport and missed her flight, but the airline gave her a seat on the next plane and she enjoyed the holiday.',
          questions: [
            { t: 'mc', q: 'What had Jane left at home?', o: ['Her passport', 'Her ticket', 'Her phone', 'Her bag'], a: 0, why: W('“I had left my passport at home.”', '“I had left my passport at home.” (ลืมพาสปอร์ตไว้ที่บ้าน)') },
            { t: 'mc', q: 'Why could her brother not help her?', o: ['He had already gone to work.', 'He was asleep.', 'He had no car.', 'He was on holiday.'], a: 0, why: W('“My brother had already gone to work.”', '“My brother had already gone to work.” (พี่ชายไปทำงานแล้ว)') },
            { t: 'tf', q: 'Jane arrived back at the airport before the check-in desk closed.', a: false, why: W('“By the time I returned, the check-in desk had closed.”', '“By the time I returned, the check-in desk had closed.” (ตอนกลับมา เคาน์เตอร์ปิดไปแล้ว)') },
            { t: 'mc', q: 'What had closed when she returned?', o: ['The check-in desk', 'The airport', 'The taxi office', 'The shop'], a: 0, why: W('“…the check-in desk had closed.”', '“…the check-in desk had closed.” (เคาน์เตอร์เช็กอินปิดแล้ว)') },
            { t: 'tf', q: 'The airline had kept a seat on the next plane.', a: true, why: W('“…the airline had kept a seat on the next plane.”', '“…the airline had kept a seat on the next plane.” (สายการบินเก็บที่นั่งบนเที่ยวบินถัดไปไว้ให้)') },
            { t: 'mc', q: 'How did Jane feel about the new ticket?', o: ['Very happy', 'Angry', 'Bored', 'Worried'], a: 0, why: W('“I had never been so happy to see a ticket!”', '“I had never been so happy to see a ticket!” (ไม่เคยดีใจที่เห็นตั๋วขนาดนี้)') },
            { t: 'mc', q: 'How long did Jane sleep after the trip started?', o: ['Five hours', 'Eight hours', 'Ten hours', 'Twelve hours'], a: 2, why: W('“After I had slept for ten hours.”', '“After I had slept for ten hours.” (หลังจากนอนสิบชั่วโมง)') },
            { t: 'mc', q: 'What did she do every day after that?', o: ['She went sightseeing.', 'She stayed in the hostel.', 'She went shopping.', 'She worked.'], a: 0, why: W('“I went sightseeing every day.”', '“I went sightseeing every day.” (ไปเที่ยวชมสถานที่ทุกวัน)') },
            { t: 'tf', q: 'Jane enjoyed the holiday.', a: true, why: W('“Very much.”', '“Very much.” (สนุกมาก)') },
            { t: 'mc', q: 'Which thing happened first?', o: ['She left her passport at home.', 'She took a taxi.', 'The desk closed.', 'She went sightseeing.'], a: 0, why: W('She had left the passport before all the other events.', 'เธอลืมพาสปอร์ตก่อนเหตุการณ์อื่นทั้งหมด') }
          ],
          dictation: ['I had left my passport at home.', 'The check-in desk had already closed.', 'By the time we arrived, the plane had left.', 'She had never travelled alone before.']
        },
        reading: {
          title: 'A Journey to Remember',
          text: 'Last summer Daniel and his friend Chris decided to explore the south of Italy with only a backpack each. They had read a lot about the region, but neither of them had ever been there. When they arrived in Naples, they found that their hostel had cancelled their booking because they had not paid the deposit. They were tired and hungry, and it was already dark. They did not have a phone with internet, and nobody spoke much English. Fortunately, a friendly local, who had lived in the city for many years, recommended a small family hotel. The owner had prepared a hot meal for them, even though the kitchen had closed. The next morning, after they had eaten breakfast, they met a tour guide, and she showed them the old streets and the best views of the sea. Later, they got lost in the market, but a shop owner who had noticed them gave them a map and a souvenir for free. By the end of the week, they had visited three towns, tried six kinds of pasta and taken hundreds of photos. Daniel says that the problems at the beginning had made the trip more interesting. “When everything goes perfectly,” he laughs, “you have no stories to tell.”',
          textTh: 'ฤดูร้อนที่แล้วแดเนียลกับคริสเพื่อนของเขาตัดสินใจไปสำรวจทางใต้ของอิตาลี โดยมีเป้คนละใบเท่านั้น พวกเขาอ่านเรื่องภูมิภาคนี้มามาก แต่ทั้งคู่ไม่เคยไปที่นั่นมาก่อน เมื่อมาถึงเนเปิลส์ พวกเขาพบว่าโฮสเทลยกเลิกการจองเพราะพวกเขายังไม่ได้จ่ายมัดจำ พวกเขาเหนื่อยและหิว และตอนนั้นก็มืดแล้ว พวกเขาไม่มีโทรศัพท์ที่ใช้อินเทอร์เน็ต และแทบไม่มีใครพูดภาษาอังกฤษ โชคดีที่ชาวบ้านใจดีคนหนึ่งซึ่งอาศัยอยู่ในเมืองมาหลายปีแนะนำโรงแรมครอบครัวเล็กๆ เจ้าของโรงแรมเตรียมอาหารร้อนๆ ไว้ให้ ทั้งที่ครัวปิดไปแล้ว เช้าวันรุ่งขึ้น หลังจากกินอาหารเช้าเสร็จ พวกเขาได้พบมัคคุเทศก์ ซึ่งพาไปดูถนนเก่าและวิวทะเลที่สวยที่สุด ต่อมาพวกเขาหลงทางในตลาด แต่เจ้าของร้านที่สังเกตเห็นพวกเขาให้แผนที่และของที่ระลึกฟรี เมื่อถึงปลายสัปดาห์ พวกเขาได้ไปเที่ยวสามเมือง ลองพาสต้าหกแบบ และถ่ายรูปไปหลายร้อยรูป แดเนียลบอกว่าปัญหาตอนเริ่มต้นทำให้ทริปน่าสนใจขึ้น “เวลาทุกอย่างราบรื่นสมบูรณ์” เขาหัวเราะ “เราก็ไม่มีเรื่องเล่า”',
          gist: 'Two friends have problems with their hostel and get lost in Naples, but kind people help them and the trip becomes a good story.',
          tip: W('Past perfect = had + past participle. It shows the earlier of two past actions: When they arrived, the hostel had cancelled the booking. (The cancelling happened first.) Often used with already, never … before, by the time, after, before.', 'past perfect = had + past participle ใช้บอกเหตุการณ์ที่เกิดก่อนในอดีตสองเหตุการณ์: When they arrived, the hostel had cancelled the booking. (การยกเลิกเกิดขึ้นก่อน) มักใช้กับ already, never … before, by the time, after, before'),
          questions: [
            { t: 'mc', q: 'Where did the friends decide to go?', o: ['The south of Italy', 'The north of Spain', 'The coast of France', 'The mountains of Austria'], a: 0, why: W('“…explore the south of Italy.”', '“…explore the south of Italy.” (สำรวจทางใต้ของอิตาลี)') },
            { t: 'tf', q: 'They had been to the region before.', a: false, why: W('“Neither of them had ever been there.”', '“neither of them had ever been there.” (ทั้งคู่ไม่เคยไปที่นั่น)') },
            { t: 'mc', q: 'Why did the hostel cancel their booking?', o: ['They had not paid the deposit.', 'They arrived too early.', 'The hostel was full.', 'They were too noisy.'], a: 0, why: W('“…because they had not paid the deposit.”', '“…because they had not paid the deposit.” (เพราะยังไม่ได้จ่ายมัดจำ)') },
            { t: 'mc', q: 'Who recommended the small family hotel?', o: ['A local who had lived there for years', 'A tour guide', 'A shop owner', 'Their parents'], a: 0, why: W('“…a friendly local, who had lived in the city for many years, recommended a small family hotel.”', '“a friendly local, who had lived in the city for many years, recommended a small family hotel.” (ชาวบ้านที่อยู่มาหลายปีแนะนำโรงแรม)') },
            { t: 'tf', q: 'The next morning they met a tour guide.', a: true, why: W('“…they met a tour guide.”', '“…they met a tour guide.” (พวกเขาพบมัคคุเทศก์)') },
            { t: 'mc', q: 'What did the shop owner give them?', o: ['A map and a souvenir', 'Some food', 'A hotel room', 'A ticket'], a: 0, why: W('“…gave them a map and a souvenir for free.”', '“…gave them a map and a souvenir for free.” (ให้แผนที่และของที่ระลึกฟรี)') },
            { t: 'mc', q: 'How many towns had they visited by the end of the week?', o: ['One', 'Two', 'Three', 'Six'], a: 2, why: W('“…they had visited three towns.”', '“…they had visited three towns.” (ไปเที่ยวสามเมือง)') },
            { t: 'mc', q: 'How many kinds of pasta had they tried?', o: ['Two', 'Four', 'Six', 'Ten'], a: 2, why: W('“…tried six kinds of pasta.”', '“…tried six kinds of pasta.” (ลองพาสต้าหกแบบ)') },
            { t: 'tf', q: 'Daniel thinks the problems spoiled the trip.', a: false, why: W('“The problems at the beginning had made the trip more interesting.”', '“the problems at the beginning had made the trip more interesting.” (ปัญหาทำให้ทริปน่าสนใจขึ้น)') },
            { t: 'mc', q: 'Which sentence is correct?', o: ['When they arrived, the hostel had cancelled the booking.', 'When they arrived, the hostel has cancelled the booking.', 'When they arrived, the hostel cancel the booking.', 'When they arrived, the hostel had cancel the booking.'], a: 0, why: W('Past perfect = had + past participle (cancelled).', 'past perfect = had + past participle (cancelled)') }
          ]
        },
        writing: {
          fills: [
            { q: 'When I arrived, the film ___ already started.', a: ['had'], why: W('The film started first: had + started.', 'หนังเริ่มก่อน: had + started') },
            { q: 'She ___ never flown before the trip.', a: ['had'], why: W('Past perfect: had + never + past participle.', 'past perfect: had + never + past participle') },
            { q: 'By the time we got there, the shop had ___. (close)', a: ['closed'], why: W('had + past participle: closed.', 'had + past participle: closed') },
            { q: 'I realised I had ___ my keys at home. (leave)', a: ['left'], why: W('Past participle of leave: left.', 'past participle ของ leave คือ left') },
            { q: 'After they had ___ dinner, they went out. (eat)', a: ['eaten'], why: W('Past participle of eat: eaten.', 'past participle ของ eat คือ eaten') },
            { q: 'He was tired because he ___ not slept well.', a: ['had'], why: W('Negative past perfect: had not + past participle.', 'ปฏิเสธ past perfect: had not + past participle') },
            { q: 'We missed the bus because it ___ already left.', a: ['had'], why: W('The bus left first: had + left.', 'รถบัสออกก่อน: had + left') },
            { q: 'She told me she had ___ to Peru before. (be)', a: ['been'], why: W('Past participle of be: been.', 'past participle ของ be คือ been') }
          ],
          orders: [
            { s: 'I had never seen the sea before.', th: 'ฉันไม่เคยเห็นทะเลมาก่อน', why: W('Subject + had + never + past participle + before.', 'ประธาน + had + never + past participle + before') },
            { s: 'When we arrived, the train had left.', th: 'เมื่อเรามาถึง รถไฟออกไปแล้ว', why: W('Later event (arrived) + earlier event (had left).', 'เหตุการณ์ทีหลัง (arrived) + เหตุการณ์ก่อน (had left)') },
            { s: 'She had already packed her backpack.', th: 'เธอเก็บเป้เสร็จแล้ว', why: W('had + already + past participle.', 'had + already + past participle') },
            { s: 'Had you visited Rome before that trip?', th: 'คุณเคยไปโรมก่อนทริปนั้นไหม', why: W('Question: Had + subject + past participle?', 'คำถาม: Had + ประธาน + past participle?') }
          ],
          translate: [
            { th: 'เมื่อฉันมาถึง รถไฟออกไปแล้ว', a: ['When I arrived, the train had left', 'When I arrived, the train had already left', 'When I arrived the train had left', 'When I arrived the train had already left'], why: W('ออกไปแล้ว (ก่อนมาถึง) = had left.', 'ออกไปแล้ว (ก่อนมาถึง) = had left') },
            { th: 'เขาไม่เคยนั่งเครื่องบินมาก่อน', a: ['He had never flown before', 'He had never been on a plane before', 'He had never taken a plane before'], why: W('ไม่เคย…มาก่อน = had never + past participle + before.', 'ไม่เคย…มาก่อน = had never + past participle + before') },
            { th: 'ภาพยนตร์เริ่มไปแล้วเมื่อเรามาถึง', a: ['The film had started when we arrived', 'The film had already started when we arrived', 'When we arrived, the film had started', 'When we arrived, the film had already started'], why: W('เริ่มไปแล้ว (ก่อนมาถึง) = had started.', 'เริ่มไปแล้ว (ก่อนมาถึง) = had started') },
            { th: 'ฉันไม่เคยเห็นทะเลมาก่อนเลย', a: ['I had never seen the sea before'], why: W('ไม่เคยเห็น…มาก่อน = had never seen … before.', 'ไม่เคยเห็น…มาก่อน = had never seen … before') }
          ],
          free: {
            prompt: W('Write 4 sentences about a trip or a day when something went wrong. Use the past perfect at least twice.', 'เขียน 4 ประโยคเกี่ยวกับการเดินทางหรือวันที่มีเรื่องผิดพลาด ใช้ past perfect อย่างน้อยสองครั้ง'),
            sample: 'When I got to the station, the train had already left. I had forgotten my ticket. After I had waited an hour, I took a bus. I had never been so tired.',
            checklist: [
              W('I used the past perfect (had + past participle) at least twice.', 'ฉันใช้ past perfect (had + past participle) อย่างน้อยสองครั้ง'),
              W('The earlier event uses “had”; the later event uses the past simple.', 'เหตุการณ์ก่อนใช้ “had” เหตุการณ์ทีหลังใช้ past simple'),
              W('I used a time word: already, before, after or by the time.', 'ฉันใช้คำบอกเวลา: already, before, after หรือ by the time'),
              W('Every sentence starts with a capital letter and ends with a full stop.', 'ทุกประโยคขึ้นต้นด้วยตัวพิมพ์ใหญ่และจบด้วยจุด')
            ]
          }
        },
        speaking: {
          sentences: ['I had left my passport at home.', 'The train had already left.', 'She had never travelled alone.', 'By the time we arrived, the shop had closed.', 'Had you visited Rome before?'],
          question: { q: 'Tell me about a trip you remember.', sample: 'Last year I visited a new city. I had read about it, but it was more beautiful than I expected.' }
        }
      },

      /* ================= Unit 4 ================= */
      {
        id: 'b1u4', title: 'Health & Lifestyle', grammar: 'present perfect continuous',
        brief: {
          vocab: {
            goal: W('Learn 12 words about health, fitness and a balanced lifestyle.', 'เรียนคำศัพท์ 12 คำเกี่ยวกับสุขภาพ การออกกำลังกาย และไลฟ์สไตล์ที่สมดุล'),
            points: [
              W('Health words: diet, injury, pain, recover, weight.', 'คำเกี่ยวกับสุขภาพ: diet (อาหารที่กิน), injury (การบาดเจ็บ), pain (อาการปวด), recover (หายดี), weight (น้ำหนัก)'),
              W('Phrases: work out, cut down on, take care of.', 'วลี: work out (ออกกำลังกาย), cut down on (ลด), take care of (ดูแล)'),
              W('Say each word and think of one habit that goes with it.', 'พูดแต่ละคำออกเสียง แล้วนึกถึงนิสัยที่เกี่ยวข้องหนึ่งอย่าง')
            ]
          },
          listening: {
            goal: W('Understand a conversation about what someone has been doing to keep fit.', 'เข้าใจบทสนทนาเกี่ยวกับสิ่งที่ใครบางคนทำเพื่อให้สุขภาพดี'),
            points: [
              W('Listen for “have/has been + -ing”: an activity that started in the past and goes on until now.', 'ฟัง “have/has been + -ing” ซึ่งหมายถึงกิจกรรมที่เริ่มในอดีตและทำต่อเนื่องมาจนถึงตอนนี้'),
              W('Listen for “for” and “since”: they show how long.', 'ฟัง “for” และ “since” ซึ่งบอกว่านานเท่าไหร่')
            ]
          },
          reading: {
            goal: W('Read a text about making small healthy changes (about 220 words).', 'อ่านบทความเกี่ยวกับการเปลี่ยนแปลงเล็กๆ เพื่อสุขภาพ (ประมาณ 220 คำ)'),
            points: [
              W('Text structure: (1) the problem a year ago, (2) the changes she has been making, (3) a small setback, (4) the results.', 'โครงสร้าง: (1) ปัญหาเมื่อปีที่แล้ว (2) สิ่งที่เปลี่ยน (3) อุปสรรคเล็กๆ (4) ผลลัพธ์'),
              W('Make a list of the habits that Karen has been building.', 'ลองจดนิสัยทั้งหมดที่คาเรนกำลังสร้าง')
            ]
          },
          writing: {
            goal: W('Write about activities that started in the past and continue now.', 'เขียนเกี่ยวกับกิจกรรมที่เริ่มในอดีตและยังทำอยู่ตอนนี้'),
            points: [
              W('Present perfect continuous = have/has been + verb-ing: I have been working out.', 'present perfect continuous = have/has been + กริยา-ing: I have been working out.'),
              W('Use it with for (a period) and since (a starting point): for three months, since June.', 'ใช้กับ for (ช่วงเวลา) และ since (จุดเริ่มต้น): for three months, since June'),
              W('Ask: How long have you been + verb-ing?', 'ถามว่า: How long have you been + กริยา-ing?'),
              ...WRITE_STD
            ]
          },
          speaking: {
            goal: W('Talk about activities you have been doing recently.', 'พูดเรื่องกิจกรรมที่คุณทำมาช่วงนี้'),
            points: [
              W('“Have been” is short: I’ve been working, she’s been sleeping.', '“have been” ออกเสียงสั้น: I’ve been working, she’s been sleeping'),
              W('Stress the time words: FOR three months, SINCE June.', 'เน้นคำบอกเวลา: FOR three months, SINCE June')
            ]
          }
        },
        vocab: [
          { w: 'diet', th: 'อาหารที่กินเป็นประจำ การควบคุมอาหาร', en: 'the food that you usually eat', e: '🥗', ex: 'A healthy diet includes fruit and vegetables.', exTh: 'อาหารที่ดีต่อสุขภาพมีผักและผลไม้' },
          { w: 'fit', th: 'ร่างกายแข็งแรง ฟิต', en: 'healthy and strong because you exercise', e: '🏃', ex: 'He runs every day to keep fit.', exTh: 'เขาวิ่งทุกวันเพื่อให้ร่างกายแข็งแรง' },
          { w: 'injury', th: 'การบาดเจ็บ', en: 'damage to a part of your body', e: '🩹', ex: 'She stopped playing because of a knee injury.', exTh: 'เธอหยุดเล่นเพราะเข่าบาดเจ็บ' },
          { w: 'recover', th: 'หายดี ฟื้นตัว', en: 'to become well again after being ill or hurt', e: '💚', ex: 'It took me two weeks to recover from the flu.', exTh: 'ฉันใช้เวลาสองสัปดาห์เพื่อหายจากไข้หวัดใหญ่' },
          { w: 'pain', th: 'อาการเจ็บปวด', en: 'the feeling when a part of your body hurts', e: '😖', ex: 'I have a pain in my back.', exTh: 'ฉันปวดหลัง' },
          { w: 'weight', th: 'น้ำหนัก', en: 'how heavy a person or thing is', e: '⚖️', ex: 'He has lost some weight this year.', exTh: 'ปีนี้เขาน้ำหนักลดลงบ้าง' },
          { w: 'stretch', th: 'ยืดเส้นยืดสาย', en: 'to make your body long and straight', e: '🤸', ex: 'You should stretch before you exercise.', exTh: 'คุณควรยืดเส้นก่อนออกกำลังกาย' },
          { w: 'breathe', th: 'หายใจ', en: 'to take air into your body and send it out', e: '🌬️', ex: 'Breathe slowly and relax.', exTh: 'หายใจช้าๆ และผ่อนคลาย' },
          { w: 'work out', th: 'ออกกำลังกาย', en: 'to exercise to make your body strong', e: '🏋️', ex: 'I work out at the gym twice a week.', exTh: 'ฉันออกกำลังกายที่ยิมสัปดาห์ละสองครั้ง' },
          { w: 'cut down on', th: 'ลด (ปริมาณ)', en: 'to eat, drink or do less of something', e: '✂️', ex: 'I am trying to cut down on sugar.', exTh: 'ฉันพยายามลดน้ำตาล' },
          { w: 'take care of', th: 'ดูแล', en: 'to look after someone or something', e: '🤲', ex: 'You must take care of your health.', exTh: 'คุณต้องดูแลสุขภาพของตัวเอง' },
          { w: 'balanced', th: 'สมดุล ครบหมู่', en: 'with the right amount of each thing', e: '🍱', ex: 'Try to eat a balanced meal every day.', exTh: 'พยายามกินอาหารที่สมดุลทุกวัน' }
        ],
        listening: {
          title: 'At the Gym',
          text: 'Coach: You look better, Sam. How long have you been training here?\nSam: For about three months. I have been working out four times a week.\nCoach: And how have you been feeling?\nSam: Much better. I have been sleeping well, and I have been eating a balanced diet. I have also been cutting down on sugar.\nCoach: Excellent. Have you been stretching after each session?\nSam: Not always. I have been getting a little pain in my leg.\nCoach: That is why you should stretch. Let me show you how.',
          textTh: 'โค้ช: แซม คุณดูดีขึ้นนะ คุณฝึกที่นี่มานานแค่ไหนแล้ว\nแซม: ประมาณสามเดือนครับ ผมออกกำลังกายสัปดาห์ละสี่ครั้ง\nโค้ช: แล้วรู้สึกอย่างไรบ้าง\nแซม: ดีขึ้นมากครับ ผมนอนหลับสบาย กินอาหารที่สมดุล และลดน้ำตาลด้วย\nโค้ช: ดีเยี่ยม คุณยืดเส้นหลังฝึกทุกครั้งไหม\nแซม: ไม่ทุกครั้งครับ ช่วงนี้ผมมีอาการปวดขาเล็กน้อย\nโค้ช: นั่นแหละเหตุผลที่ควรยืดเส้น เดี๋ยวผมสอนให้',
          gist: 'Sam has been working out for three months and feels better, but he has a small pain in his leg because he does not always stretch.',
          questions: [
            { t: 'mc', q: 'How long has Sam been training at the gym?', o: ['About three months', 'About three weeks', 'About three years', 'About a year'], a: 0, why: W('“For about three months.”', '“For about three months.” (ประมาณสามเดือน)') },
            { t: 'mc', q: 'How often has he been working out?', o: ['Twice a week', 'Three times a week', 'Four times a week', 'Every day'], a: 2, why: W('“I have been working out four times a week.”', '“I have been working out four times a week.” (ออกกำลังกายสัปดาห์ละสี่ครั้ง)') },
            { t: 'tf', q: 'Sam has been sleeping badly.', a: false, why: W('“I have been sleeping well.”', '“I have been sleeping well.” (นอนหลับสบาย)') },
            { t: 'mc', q: 'What has Sam been cutting down on?', o: ['Sugar', 'Water', 'Fruit', 'Sleep'], a: 0, why: W('“I have also been cutting down on sugar.”', '“I have also been cutting down on sugar.” (ลดน้ำตาลด้วย)') },
            { t: 'tf', q: 'Sam always stretches after each session.', a: false, why: W('“Not always.”', '“Not always.” (ไม่ทุกครั้ง)') },
            { t: 'mc', q: 'What problem has Sam been getting?', o: ['A little pain in his leg', 'A headache', 'A cold', 'A sore throat'], a: 0, why: W('“I have been getting a little pain in my leg.”', '“I have been getting a little pain in my leg.” (มีอาการปวดขาเล็กน้อย)') },
            { t: 'mc', q: 'Who gives Sam advice?', o: ['The coach', 'A doctor', 'His friend', 'His teacher'], a: 0, why: W('The coach talks to Sam and says “you should stretch”.', 'โค้ชคุยกับแซมและพูดว่า “you should stretch”') },
            { t: 'mc', q: 'What will the coach do next?', o: ['Show Sam how to stretch', 'Give Sam a diet', 'Cancel the class', 'Call a doctor'], a: 0, why: W('“Let me show you how.”', '“Let me show you how.” (เดี๋ยวผมสอนให้)') },
            { t: 'tf', q: 'Sam feels worse than before.', a: false, why: W('“Much better.”', '“Much better.” (ดีขึ้นมาก)') },
            { t: 'mc', q: '“I have been working out” shows…', o: ['an activity that started in the past and continues now', 'a finished action in the past', 'a plan for the future', 'something that never happens'], a: 0, why: W('Present perfect continuous: the activity started in the past and goes on until now.', 'present perfect continuous: กิจกรรมเริ่มในอดีตและทำต่อเนื่องมาถึงตอนนี้') }
          ],
          dictation: ['How long have you been training?', 'I have been sleeping well.', 'She has been working out since June.', 'He has been cutting down on sugar.']
        },
        reading: {
          title: 'Small Changes, Big Results',
          text: 'Karen is thirty-five and works in an office. A year ago she was tired all the time. She had a poor diet, she never took exercise, and she often felt pain in her back. Her doctor told her to take better care of her health, so Karen decided to change her lifestyle. She did not want to start a strict diet or join an expensive club. For the past eight months she has been walking to work instead of taking the bus. She has been cutting down on sweet food, and she has been eating more vegetables. Three times a week she has been working out in a small local gym, and she always stretches before and after each session. At first it was difficult, and she had a minor injury in her knee. She stopped for two weeks to recover, and then she started again more slowly. Now she has lost some weight, but more importantly she feels full of energy. She has also been sleeping much better, and her back pain has almost disappeared. Her friends have noticed the change, and two of them have started walking with her. Karen says that you do not need to change everything at once. “I have been making small changes, one at a time,” she explains, “and they have made a big difference.”',
          textTh: 'คาเรนอายุสามสิบห้าปีและทำงานในออฟฟิศ เมื่อหนึ่งปีก่อนเธอเหนื่อยตลอดเวลา เธอกินอาหารไม่ดี ไม่เคยออกกำลังกาย และมักปวดหลัง หมอบอกให้เธอดูแลสุขภาพให้ดีขึ้น คาเรนจึงตัดสินใจเปลี่ยนไลฟ์สไตล์ เธอไม่อยากเริ่มควบคุมอาหารอย่างเข้มงวดหรือสมัครสมาชิกคลับราคาแพง ตลอดแปดเดือนที่ผ่านมาเธอเดินไปทำงานแทนการนั่งรถบัส เธอลดอาหารหวาน และกินผักมากขึ้น สัปดาห์ละสามครั้งเธอออกกำลังกายที่ยิมเล็กๆ ใกล้บ้าน และยืดเส้นก่อนและหลังทุกครั้ง ตอนแรกมันยาก และเธอบาดเจ็บที่เข่าเล็กน้อย เธอหยุดไปสองสัปดาห์เพื่อให้หายดี แล้วจึงเริ่มใหม่ช้าลง ตอนนี้เธอน้ำหนักลดลงบ้าง แต่ที่สำคัญกว่าคือเธอรู้สึกมีพลังเต็มเปี่ยม เธอนอนหลับดีขึ้นมาก และอาการปวดหลังแทบหายไป เพื่อนๆ สังเกตเห็นความเปลี่ยนแปลง และสองคนเริ่มเดินกับเธอด้วย คาเรนบอกว่าไม่จำเป็นต้องเปลี่ยนทุกอย่างพร้อมกัน “ฉันค่อยๆ เปลี่ยนทีละเล็กละน้อย” เธออธิบาย “และมันสร้างความแตกต่างอย่างมาก”',
          gist: 'Karen has been making small, steady changes to her lifestyle for eight months, and she now feels healthier and full of energy.',
          tip: W('Present perfect continuous = have/has been + verb-ing. Use it for an activity that started in the past and is still going on, with for and since: She has been walking to work for eight months. Compare: She has lost weight (the result) / She has been walking (the activity).', 'present perfect continuous = have/has been + กริยา-ing ใช้กับกิจกรรมที่เริ่มในอดีตและยังทำอยู่ มักมี for และ since: She has been walking to work for eight months. (เธอเดินไปทำงานมาแปดเดือนแล้ว) เปรียบเทียบ: She has lost weight (ผลลัพธ์) / She has been walking (กิจกรรม)'),
          questions: [
            { t: 'mc', q: 'How old is Karen?', o: ['Twenty-five', 'Thirty', 'Thirty-five', 'Forty'], a: 2, why: W('“Karen is thirty-five.”', '“Karen is thirty-five.” (คาเรนอายุสามสิบห้า)') },
            { t: 'mc', q: 'What was Karen’s problem a year ago?', o: ['She was tired all the time.', 'She had no job.', 'She was too busy.', 'She had no friends.'], a: 0, why: W('“A year ago she was tired all the time.”', '“A year ago she was tired all the time.” (เมื่อปีก่อนเหนื่อยตลอดเวลา)') },
            { t: 'tf', q: 'Karen has been taking the bus to work.', a: false, why: W('“She has been walking to work instead of taking the bus.”', '“she has been walking to work instead of taking the bus.” (เดินไปทำงานแทนการนั่งรถบัส)') },
            { t: 'mc', q: 'How long has she been walking to work?', o: ['For eight months', 'For eight weeks', 'For eight years', 'Since last week'], a: 0, why: W('“For the past eight months.”', '“For the past eight months.” (ตลอดแปดเดือนที่ผ่านมา)') },
            { t: 'mc', q: 'How often has she been working out?', o: ['Once a week', 'Twice a week', 'Three times a week', 'Every day'], a: 2, why: W('“Three times a week.”', '“Three times a week.” (สัปดาห์ละสามครั้ง)') },
            { t: 'tf', q: 'Karen had an injury in her knee.', a: true, why: W('“…she had a minor injury in her knee.”', '“…she had a minor injury in her knee.” (บาดเจ็บที่เข่าเล็กน้อย)') },
            { t: 'mc', q: 'What did she do to recover?', o: ['She stopped for two weeks.', 'She went to hospital.', 'She took medicine.', 'She moved house.'], a: 0, why: W('“She stopped for two weeks to recover.”', '“She stopped for two weeks to recover.” (หยุดไปสองสัปดาห์เพื่อให้หายดี)') },
            { t: 'mc', q: 'What has improved for Karen?', o: ['Her sleep and her back pain', 'Her job', 'Her salary', 'Her flat'], a: 0, why: W('“She has also been sleeping much better, and her back pain has almost disappeared.”', '“She has also been sleeping much better, and her back pain has almost disappeared.” (นอนหลับดีขึ้นและปวดหลังแทบหาย)') },
            { t: 'tf', q: 'Karen changed everything at once.', a: false, why: W('“I have been making small changes, one at a time.”', '“I have been making small changes, one at a time.” (ค่อยๆ เปลี่ยนทีละเล็กละน้อย)') },
            { t: 'mc', q: 'Which sentence is correct?', o: ['She has been walking to work for eight months.', 'She has been walk to work for eight months.', 'She is been walking to work since eight months.', 'She has walking to work for eight months.'], a: 0, why: W('have/has been + verb-ing, with “for” + a period of time.', 'have/has been + กริยา-ing และ “for” + ช่วงเวลา') }
          ]
        },
        writing: {
          fills: [
            { q: 'I have been ___ English for two years. (study)', a: ['studying'], why: W('have been + verb-ing: studying.', 'have been + กริยา-ing: studying') },
            { q: 'She has been working here ___ 2020.', a: ['since'], why: W('Use “since” with a starting point.', 'ใช้ “since” กับจุดเริ่มต้นของเวลา') },
            { q: 'How long have you been ___? (wait)', a: ['waiting'], why: W('have been + verb-ing: waiting.', 'have been + กริยา-ing: waiting') },
            { q: 'They have been playing football ___ two hours.', a: ['for'], why: W('Use “for” with a period of time.', 'ใช้ “for” กับช่วงเวลา') },
            { q: 'He ___ been sleeping badly this week.', a: ['has'], why: W('He → has been.', 'He → has been') },
            { q: 'We have ___ cutting down on sugar.', a: ['been'], why: W('have + been + verb-ing.', 'have + been + กริยา-ing') },
            { q: 'It has been ___ all day. (rain)', a: ['raining'], why: W('have/has been + verb-ing: raining.', 'have/has been + กริยา-ing: raining') },
            { q: 'My knee ___ been hurting since Monday.', a: ['has'], why: W('My knee (it) → has been.', 'My knee (it) → has been') }
          ],
          orders: [
            { s: 'I have been working out for three months.', th: 'ฉันออกกำลังกายมาสามเดือนแล้ว', why: W('Subject + have been + verb-ing + for + period.', 'ประธาน + have been + กริยา-ing + for + ช่วงเวลา') },
            { s: 'How long have you been learning English?', th: 'คุณเรียนภาษาอังกฤษมานานเท่าไหร่แล้ว', why: W('Question: How long + have + subject + been + verb-ing?', 'คำถาม: How long + have + ประธาน + been + กริยา-ing?') },
            { s: 'She has been sleeping much better.', th: 'เธอนอนหลับดีขึ้นมาก', why: W('Subject + has been + verb-ing.', 'ประธาน + has been + กริยา-ing') },
            { s: 'They have been walking since morning.', th: 'พวกเขาเดินมาตั้งแต่เช้า', why: W('Present perfect continuous + since + starting point.', 'present perfect continuous + since + จุดเริ่มต้น') }
          ],
          translate: [
            { th: 'ฉันออกกำลังกายมาสามเดือนแล้ว', a: ['I have been working out for three months', 'I have been exercising for three months', "I've been working out for three months", "I've been exercising for three months"], why: W('มา…แล้ว (ยังทำอยู่) = have been + verb-ing + for.', 'มา…แล้ว (ยังทำอยู่) = have been + กริยา-ing + for') },
            { th: 'คุณเรียนภาษาอังกฤษมานานเท่าไหร่แล้ว', a: ['How long have you been learning English', 'How long have you been studying English'], why: W('นานเท่าไหร่ = How long have you been + verb-ing?', 'นานเท่าไหร่ = How long have you been + กริยา-ing?') },
            { th: 'ฝนตกมาตั้งแต่เช้า', a: ['It has been raining since morning', "It's been raining since morning"], why: W('ตั้งแต่เช้า = since morning.', 'ตั้งแต่เช้า = since morning') },
            { th: 'พวกเขารอรถบัสมาครึ่งชั่วโมงแล้ว', a: ['They have been waiting for the bus for half an hour', "They've been waiting for the bus for half an hour", 'They have been waiting for the bus for thirty minutes', "They've been waiting for the bus for thirty minutes"], why: W('มา…แล้ว = have been waiting + for + period.', 'มา…แล้ว = have been waiting + for + ช่วงเวลา') }
          ],
          free: {
            prompt: W('Write 4 sentences about healthy changes you have been making. Use “have been” + -ing and for or since.', 'เขียน 4 ประโยคเกี่ยวกับการเปลี่ยนแปลงเพื่อสุขภาพที่คุณทำอยู่ ใช้ “have been” + -ing และ for หรือ since'),
            sample: 'I have been walking every morning for two months. I have been eating more fruit. I have been sleeping better since June. I have been drinking more water.',
            checklist: [
              W('I used “have/has been” + verb-ing at least three times.', 'ฉันใช้ “have/has been” + กริยา-ing อย่างน้อยสามครั้ง'),
              W('I used “for” or “since” correctly.', 'ฉันใช้ “for” หรือ “since” ถูกต้อง'),
              W('I wrote about real healthy habits.', 'ฉันเขียนเรื่องนิสัยเพื่อสุขภาพที่เกิดขึ้นจริง'),
              W('Every sentence starts with a capital letter and ends with a full stop.', 'ทุกประโยคขึ้นต้นด้วยตัวพิมพ์ใหญ่และจบด้วยจุด')
            ]
          }
        },
        speaking: {
          sentences: ['How long have you been learning English?', 'I have been working out for three months.', 'She has been sleeping much better.', 'It has been raining since morning.', 'They have been waiting for an hour.'],
          question: { q: 'What healthy habit have you been trying to build?', sample: 'I have been drinking more water every day.' }
        }
      },

      /* ================= Unit 5 ================= */
      {
        id: 'b1u5', title: 'Work & Careers', grammar: 'must / have to / allowed to',
        brief: {
          vocab: {
            goal: W('Learn 12 words about jobs, careers and workplace rules.', 'เรียนคำศัพท์ 12 คำเกี่ยวกับงาน อาชีพ และกฎในที่ทำงาน'),
            points: [
              W('People and jobs: employee, employer, career, promotion.', 'คนและงาน: employee (ลูกจ้าง), employer (นายจ้าง), career (เส้นทางอาชีพ), promotion (การเลื่อนตำแหน่ง)'),
              W('Work words: contract, deadline, overtime, full-time.', 'คำเกี่ยวกับการทำงาน: contract (สัญญาจ้าง), deadline (เส้นตาย), overtime (ทำงานล่วงเวลา), full-time (เต็มเวลา)'),
              W('Rule words: rule, permission, allowed.', 'คำเกี่ยวกับกฎ: rule (กฎ), permission (การอนุญาต), allowed (ได้รับอนุญาต)')
            ]
          },
          listening: {
            goal: W('Understand a manager explaining rules to a new employee.', 'เข้าใจผู้จัดการที่อธิบายกฎให้พนักงานใหม่'),
            points: [
              W('Listen for “have to / must” (necessary), “mustn’t” (forbidden) and “don’t have to” (not necessary).', 'ฟัง “have to / must” (จำเป็น) “mustn’t” (ห้าม) และ “don’t have to” (ไม่จำเป็น)'),
              W('Listen for “allowed to”: it means you have permission.', 'ฟัง “allowed to” ซึ่งหมายถึงได้รับอนุญาต')
            ]
          },
          reading: {
            goal: W('Read a text about working in a café (about 205 words).', 'อ่านบทความเกี่ยวกับการทำงานในร้านกาแฟ (ประมาณ 205 คำ)'),
            points: [
              W('Text structure: (1) the job, (2) the rules, (3) a busy time, (4) future plans.', 'โครงสร้าง: (1) งาน (2) กฎ (3) ช่วงที่งานยุ่ง (4) แผนในอนาคต'),
              W('Sort the rules into three groups: must, mustn’t, don’t have to.', 'ลองแยกกฎเป็นสามกลุ่ม: must, mustn’t, don’t have to')
            ]
          },
          writing: {
            goal: W('Write about rules, duties and permission.', 'เขียนเกี่ยวกับกฎ หน้าที่ และการอนุญาต'),
            points: [
              W('must / have to = necessary. mustn’t = forbidden. don’t have to = not necessary.', 'must / have to = จำเป็น mustn’t = ห้าม don’t have to = ไม่จำเป็น'),
              W('be allowed to = permission. Question: Am I allowed to…? Do I have to…?', 'be allowed to = ได้รับอนุญาต คำถาม: Am I allowed to…? Do I have to…?'),
              W('Past: must becomes had to: Yesterday I had to work late.', 'อดีต: must เปลี่ยนเป็น had to: Yesterday I had to work late.'),
              ...WRITE_STD
            ]
          },
          speaking: {
            goal: W('Explain rules clearly out loud.', 'พูดอธิบายกฎให้ชัดเจน'),
            points: [
              W('Stress the key word: You MUSTN’T use your phone.', 'เน้นคำสำคัญ: You MUSTN’T use your phone.'),
              W('“Have to” sounds like “hafta”: I have to go.', '“have to” ออกเสียงประมาณ “แฮฟทู”: I have to go.')
            ]
          }
        },
        vocab: [
          { w: 'career', th: 'เส้นทางอาชีพ', en: 'the jobs that a person does in their working life', e: '📈', ex: 'She wants a career in teaching.', exTh: 'เธออยากมีเส้นทางอาชีพเป็นครู' },
          { w: 'employee', th: 'ลูกจ้าง พนักงาน', en: 'a person who works for a company', e: '🧑‍💼', ex: 'Every employee gets a free lunch.', exTh: 'พนักงานทุกคนได้อาหารกลางวันฟรี' },
          { w: 'employer', th: 'นายจ้าง', en: 'a person or company that pays people to work', e: '🏢', ex: 'My employer is very kind to the staff.', exTh: 'นายจ้างของฉันใจดีกับพนักงานมาก' },
          { w: 'qualification', th: 'วุฒิการศึกษา คุณสมบัติ', en: 'a certificate or exam that shows you can do something', e: '📜', ex: 'You need a qualification to apply for this job.', exTh: 'คุณต้องมีวุฒิการศึกษาเพื่อสมัครงานนี้' },
          { w: 'deadline', th: 'กำหนดส่งงาน เส้นตาย', en: 'the last day or time to finish something', e: '⏳', ex: 'The deadline for the report is Friday.', exTh: 'กำหนดส่งรายงานคือวันศุกร์' },
          { w: 'promotion', th: 'การเลื่อนตำแหน่ง', en: 'a move to a better job in the same company', e: '🔝', ex: 'He got a promotion after two years.', exTh: 'เขาได้เลื่อนตำแหน่งหลังจากสองปี' },
          { w: 'contract', th: 'สัญญาจ้าง', en: 'a written agreement about work', e: '✍️', ex: 'I signed a contract for one year.', exTh: 'ฉันเซ็นสัญญาจ้างหนึ่งปี' },
          { w: 'overtime', th: 'การทำงานล่วงเวลา', en: 'extra hours that you work after your normal time', e: '🌙', ex: 'We often work overtime before holidays.', exTh: 'เรามักทำงานล่วงเวลาก่อนวันหยุด' },
          { w: 'full-time', th: 'เต็มเวลา', en: 'for the whole of the normal working week', e: '🕘', ex: 'She has a full-time job in a bank.', exTh: 'เธอทำงานประจำเต็มเวลาที่ธนาคาร' },
          { w: 'permission', th: 'การอนุญาต', en: 'when someone says that you can do something', e: '✅', ex: 'You need permission to leave early.', exTh: 'คุณต้องได้รับอนุญาตก่อนออกก่อนเวลา' },
          { w: 'rule', th: 'กฎ กติกา', en: 'an instruction about what you can or cannot do', e: '📏', ex: 'The first rule is to arrive on time.', exTh: 'กฎข้อแรกคือมาให้ตรงเวลา' },
          { w: 'allowed', th: 'ได้รับอนุญาต', en: 'if you are allowed to do something, you can do it', e: '🟢', ex: 'You are not allowed to park here.', exTh: 'ที่นี่ไม่อนุญาตให้จอดรถ' }
        ],
        listening: {
          title: 'Job Rules',
          text: 'Manager: Welcome, Kate. Let me explain the rules. You have to start at nine o’clock, and you must wear your name badge.\nKate: Am I allowed to use my phone at work?\nManager: Only during your break. You mustn’t use it in meetings. And you don’t have to wear a suit — smart clothes are fine.\nKate: Do I have to work overtime?\nManager: Not usually. But before a deadline you might have to stay late. You are allowed to leave early the next day.\nKate: That sounds fair. Thank you.',
          textTh: 'ผู้จัดการ: ยินดีต้อนรับค่ะ เคท ขออธิบายกฎนะคะ คุณต้องเริ่มงานตอนเก้าโมง และต้องติดป้ายชื่อ\nเคท: ฉันใช้โทรศัพท์ที่ทำงานได้ไหมคะ\nผู้จัดการ: ได้เฉพาะตอนพักค่ะ ห้ามใช้ในที่ประชุม และคุณไม่จำเป็นต้องใส่สูท ใส่เสื้อผ้าสุภาพก็พอค่ะ\nเคท: ฉันต้องทำงานล่วงเวลาไหมคะ\nผู้จัดการ: ปกติไม่ต้องค่ะ แต่ก่อนถึงกำหนดส่งงาน คุณอาจต้องอยู่ดึก และวันรุ่งขึ้นคุณออกก่อนได้\nเคท: ฟังดูยุติธรรมดีค่ะ ขอบคุณค่ะ',
          gist: 'A manager explains the rules to a new employee: start times, phone use, clothes and overtime.',
          questions: [
            { t: 'mc', q: 'What time does Kate have to start?', o: ['At nine o’clock', 'At eight o’clock', 'At ten o’clock', 'At noon'], a: 0, why: W('“You have to start at nine o’clock.”', '“You have to start at nine o’clock.” (ต้องเริ่มตอนเก้าโมง)') },
            { t: 'mc', q: 'What must Kate wear?', o: ['A suit', 'A name badge', 'A hat', 'A uniform'], a: 1, why: W('“…you must wear your name badge.”', '“…you must wear your name badge.” (ต้องติดป้ายชื่อ)') },
            { t: 'tf', q: 'Kate is allowed to use her phone in meetings.', a: false, why: W('“You mustn’t use it in meetings.”', '“You mustn’t use it in meetings.” (ห้ามใช้ในที่ประชุม)') },
            { t: 'mc', q: 'When can Kate use her phone?', o: ['During her break', 'All day', 'Never', 'Only at home'], a: 0, why: W('“Only during your break.”', '“Only during your break.” (เฉพาะตอนพัก)') },
            { t: 'tf', q: 'Kate has to wear a suit.', a: false, why: W('“You don’t have to wear a suit.”', '“You don’t have to wear a suit.” (ไม่จำเป็นต้องใส่สูท)') },
            { t: 'mc', q: 'Does Kate usually have to work overtime?', o: ['Yes, every day', 'No, not usually', 'Yes, at weekends', 'We do not know'], a: 1, why: W('“Not usually.”', '“Not usually.” (ปกติไม่ต้อง)') },
            { t: 'mc', q: 'When might Kate have to stay late?', o: ['Before a deadline', 'On Mondays', 'Every Friday', 'On her birthday'], a: 0, why: W('“…before a deadline you might have to stay late.”', '“…before a deadline you might have to stay late.” (ก่อนกำหนดส่งงานอาจต้องอยู่ดึก)') },
            { t: 'mc', q: 'What is Kate allowed to do the next day?', o: ['Leave early', 'Arrive late', 'Stay at home', 'Use her phone in meetings'], a: 0, why: W('“You are allowed to leave early the next day.”', '“You are allowed to leave early the next day.” (วันรุ่งขึ้นออกก่อนได้)') },
            { t: 'mc', q: 'Which sentence means “it is not necessary”?', o: ['You don’t have to wear a suit.', 'You mustn’t wear a suit.', 'You must wear a suit.', 'You are allowed to wear a suit.'], a: 0, why: W('“Don’t have to” = not necessary.', '“don’t have to” = ไม่จำเป็น') },
            { t: 'mc', q: 'Which sentence means “it is not allowed”?', o: ['You mustn’t use it in meetings.', 'You don’t have to use it.', 'You have to use it.', 'You can use it.'], a: 0, why: W('“Mustn’t” = forbidden.', '“mustn’t” = ห้าม') }
          ],
          dictation: ['You have to start at nine o’clock.', 'You mustn’t use your phone in meetings.', 'You don’t have to wear a suit.', 'Am I allowed to leave early?']
        },
        reading: {
          title: 'A Job in a Café',
          text: 'Tom has been working as a waiter in a busy café for six months. It is a full-time job, and he has a contract for one year. He likes the job because his colleagues are kind and the customers are often friendly. His employer, Mr Brown, is friendly, but there are some strict rules. Every employee has to arrive fifteen minutes before the café opens, and they must wash their hands before touching any food. Staff are not allowed to eat in front of customers, and they mustn’t use their phones when they are working. On the other hand, Tom does not have to wear a uniform on Sundays, and he is allowed to choose his own break time when the café is quiet. Last month there was a big deadline because a large group booked a party, so the staff had to work overtime. They did not like it, but Mr Brown thanked everyone and gave them a free day. Tom wants to build a career in the food industry, and he hopes to get a promotion next year. “To get a promotion, you have to be reliable,” says Mr Brown. “You also need a good qualification, so I allow Tom to study on Tuesday mornings.”',
          textTh: 'ทอมทำงานเป็นพนักงานเสิร์ฟในร้านกาแฟที่ยุ่งมานานหกเดือนแล้ว เป็นงานเต็มเวลา และเขามีสัญญาจ้างหนึ่งปี เขาชอบงานนี้เพราะเพื่อนร่วมงานใจดีและลูกค้ามักเป็นมิตร นายจ้างของเขา คุณบราวน์ เป็นมิตร แต่มีกฎเข้มงวดบางข้อ พนักงานทุกคนต้องมาถึงก่อนร้านเปิดสิบห้านาที และต้องล้างมือก่อนแตะต้องอาหาร พนักงานไม่ได้รับอนุญาตให้กินอาหารต่อหน้าลูกค้า และห้ามใช้โทรศัพท์ขณะทำงาน ในทางกลับกัน ทอมไม่จำเป็นต้องใส่ชุดยูนิฟอร์มในวันอาทิตย์ และเขาเลือกเวลาพักเองได้เมื่อร้านเงียบ เดือนที่แล้วมีกำหนดส่งงานใหญ่เพราะกลุ่มใหญ่จองงานเลี้ยง พนักงานจึงต้องทำงานล่วงเวลา พวกเขาไม่ชอบ แต่คุณบราวน์ขอบคุณทุกคนและให้หยุดหนึ่งวัน ทอมอยากสร้างเส้นทางอาชีพในธุรกิจอาหาร และหวังว่าจะได้เลื่อนตำแหน่งปีหน้า “ถ้าอยากได้เลื่อนตำแหน่ง คุณต้องเป็นคนที่ไว้ใจได้” คุณบราวน์กล่าว “คุณยังต้องมีวุฒิการศึกษาที่ดีด้วย ผมจึงอนุญาตให้ทอมเรียนในเช้าวันอังคาร”',
          gist: 'Tom works in a café with some strict rules. He had to work overtime last month, and he hopes to get a promotion.',
          tip: W('must / have to = necessary. mustn’t = forbidden. don’t have to = not necessary. be allowed to = you have permission. In the past, must becomes had to: Last month the staff had to work overtime.', 'must / have to = จำเป็น mustn’t = ห้าม don’t have to = ไม่จำเป็น be allowed to = ได้รับอนุญาต ในอดีต must เปลี่ยนเป็น had to: Last month the staff had to work overtime. (เดือนที่แล้วพนักงานต้องทำงานล่วงเวลา)'),
          questions: [
            { t: 'mc', q: 'How long has Tom been working in the café?', o: ['For six months', 'For six weeks', 'For six years', 'Since last Monday'], a: 0, why: W('“Tom has been working … for six months.”', '“Tom has been working … for six months.” (ทำงานมาหกเดือน)') },
            { t: 'mc', q: 'What kind of contract does Tom have?', o: ['A contract for one year', 'A contract for one week', 'A contract for ten years', 'He has no contract'], a: 0, why: W('“…he has a contract for one year.”', '“…he has a contract for one year.” (มีสัญญาหนึ่งปี)') },
            { t: 'tf', q: 'Staff are allowed to eat in front of customers.', a: false, why: W('“Staff are not allowed to eat in front of customers.”', '“Staff are not allowed to eat in front of customers.” (ไม่ได้รับอนุญาตให้กินต่อหน้าลูกค้า)') },
            { t: 'mc', q: 'When must employees arrive?', o: ['Fifteen minutes before the café opens', 'When the café opens', 'One hour before', 'Any time'], a: 0, why: W('“Every employee has to arrive fifteen minutes before the café opens.”', '“Every employee has to arrive fifteen minutes before the café opens.” (ต้องมาถึงก่อนร้านเปิดสิบห้านาที)') },
            { t: 'tf', q: 'Tom has to wear a uniform on Sundays.', a: false, why: W('“Tom does not have to wear a uniform on Sundays.”', '“Tom does not have to wear a uniform on Sundays.” (ไม่จำเป็นต้องใส่ยูนิฟอร์มวันอาทิตย์)') },
            { t: 'mc', q: 'Why did the staff have to work overtime last month?', o: ['A large group booked a party.', 'The café was closed.', 'A worker was ill.', 'It was a holiday.'], a: 0, why: W('“…a large group booked a party, so the staff had to work overtime.”', '“…a large group booked a party, so the staff had to work overtime.” (กลุ่มใหญ่จองงานเลี้ยง พนักงานจึงต้องทำงานล่วงเวลา)') },
            { t: 'mc', q: 'What did Mr Brown do after the busy day?', o: ['He thanked everyone and gave them a free day.', 'He paid them double.', 'He closed the café.', 'He gave them a promotion.'], a: 0, why: W('“Mr Brown thanked everyone and gave them a free day.”', '“Mr Brown thanked everyone and gave them a free day.” (ขอบคุณทุกคนและให้หยุดหนึ่งวัน)') },
            { t: 'mc', q: 'What does Tom hope to get next year?', o: ['A promotion', 'A new contract', 'A holiday', 'A uniform'], a: 0, why: W('“…he hopes to get a promotion next year.”', '“…he hopes to get a promotion next year.” (หวังว่าจะได้เลื่อนตำแหน่งปีหน้า)') },
            { t: 'mc', q: 'When is Tom allowed to study?', o: ['On Tuesday mornings', 'On Sundays', 'On Friday nights', 'During breaks'], a: 0, why: W('“I allow Tom to study on Tuesday mornings.”', '“I allow Tom to study on Tuesday mornings.” (อนุญาตให้ทอมเรียนเช้าวันอังคาร)') },
            { t: 'mc', q: 'Which sentence means “it is forbidden”?', o: ['Staff mustn’t use their phones.', 'Staff don’t have to use their phones.', 'Staff can use their phones.', 'Staff should use their phones.'], a: 0, why: W('“Mustn’t” = it is forbidden.', '“mustn’t” = ห้ามทำ') }
          ]
        },
        writing: {
          fills: [
            { q: 'You ___ wear a seat belt. It is the law.', a: ['must', 'have to'], why: W('“Must / have to” = necessary.', '“must / have to” = จำเป็น') },
            { q: 'You don’t ___ to pay. It is free.', a: ['have'], why: W('“Don’t have to” = not necessary.', '“don’t have to” = ไม่จำเป็น') },
            { q: 'Children are not ___ to enter the factory.', a: ['allowed'], why: W('“Not allowed to” = it is forbidden.', '“not allowed to” = ไม่ได้รับอนุญาต') },
            { q: 'Yesterday I ___ to work late. (have)', a: ['had'], why: W('Past of have to: had to.', 'อดีตของ have to คือ had to') },
            { q: 'You ___ smoke here. It is forbidden.', a: ['mustn’t', "mustn't", 'must not'], why: W('“Mustn’t” = forbidden.', '“mustn’t” = ห้าม') },
            { q: '___ I have to bring my passport?', a: ['Do'], why: W('Question: Do + I + have to + verb?', 'คำถาม: Do + I + have to + กริยา?') },
            { q: 'Are we ___ to take photos in the museum?', a: ['allowed'], why: W('Question about permission: Are we allowed to…?', 'คำถามขออนุญาต: Are we allowed to…?') },
            { q: 'She ___ to get up early because the train left at six. (have)', a: ['had'], why: W('Past of have to: had to.', 'อดีตของ have to คือ had to') }
          ],
          orders: [
            { s: 'You must wear a helmet.', th: 'คุณต้องสวมหมวกนิรภัย', why: W('Subject + must + base verb.', 'ประธาน + must + กริยาช่องเดิม') },
            { s: 'I don’t have to work on Sundays.', th: 'ฉันไม่จำเป็นต้องทำงานวันอาทิตย์', why: W('Subject + don’t have to + base verb.', 'ประธาน + don’t have to + กริยาช่องเดิม') },
            { s: 'Are we allowed to use phones here?', th: 'เราใช้โทรศัพท์ที่นี่ได้ไหม', why: W('Question: Are + we + allowed to + base verb?', 'คำถาม: Are + we + allowed to + กริยาช่องเดิม?') },
            { s: 'He had to stay late yesterday.', th: 'เมื่อวานเขาต้องอยู่ดึก', why: W('Past necessity: had to + base verb.', 'ความจำเป็นในอดีต: had to + กริยาช่องเดิม') }
          ],
          translate: [
            { th: 'คุณต้องมาถึงตรงเวลา', a: ['You have to arrive on time', 'You must arrive on time', 'You must be on time', 'You have to be on time'], why: W('ต้อง = have to / must.', 'ต้อง = have to / must') },
            { th: 'ที่นี่ห้ามสูบบุหรี่', a: ['You mustn’t smoke here', "You mustn't smoke here", 'Smoking is not allowed here', 'You are not allowed to smoke here', 'You’re not allowed to smoke here', "You're not allowed to smoke here"], why: W('ห้าม = mustn’t / not allowed to.', 'ห้าม = mustn’t / not allowed to') },
            { th: 'พรุ่งนี้ฉันไม่ต้องไปทำงาน', a: ['I don’t have to work tomorrow', "I don't have to work tomorrow", 'I do not have to work tomorrow', 'I don’t have to go to work tomorrow', "I don't have to go to work tomorrow", 'I do not have to go to work tomorrow'], why: W('ไม่ต้อง = don’t have to.', 'ไม่ต้อง = don’t have to') },
            { th: 'เมื่อวานเขาต้องทำงานล่วงเวลา', a: ['He had to work overtime yesterday', 'Yesterday he had to work overtime', 'He had to work late yesterday', 'Yesterday he had to work late'], why: W('ต้อง (อดีต) = had to.', 'ต้อง (อดีต) = had to') }
          ],
          free: {
            prompt: W('Write 4 sentences about the rules at a school, a workplace or a public place. Use must, mustn’t, have to or allowed to.', 'เขียน 4 ประโยคเกี่ยวกับกฎของโรงเรียน ที่ทำงาน หรือสถานที่สาธารณะ ใช้ must, mustn’t, have to หรือ allowed to'),
            sample: 'Students must wear a uniform. They mustn’t use phones in class. They are allowed to eat lunch outside. They don’t have to stay after four o’clock.',
            checklist: [
              W('I used must or have to for a rule.', 'ฉันใช้ must หรือ have to สำหรับกฎ'),
              W('I used mustn’t or not allowed to for something forbidden.', 'ฉันใช้ mustn’t หรือ not allowed to สำหรับสิ่งที่ห้าม'),
              W('I used don’t have to for something not necessary.', 'ฉันใช้ don’t have to สำหรับสิ่งที่ไม่จำเป็น'),
              W('Every sentence starts with a capital letter and ends with a full stop.', 'ทุกประโยคขึ้นต้นด้วยตัวพิมพ์ใหญ่และจบด้วยจุด')
            ]
          }
        },
        speaking: {
          sentences: ['You have to start at nine o’clock.', 'You mustn’t use your phone in meetings.', 'I don’t have to work on Sundays.', 'Are we allowed to take photos?', 'She had to stay late yesterday.'],
          question: { q: 'What are the rules at a place you know well?', sample: 'You must arrive on time, and you mustn’t use your phone in class.' }
        }
      },

      /* ================= Unit 6 ================= */
      {
        id: 'b1u6', title: 'Education & Learning', grammar: 'gerund vs infinitive',
        brief: {
          vocab: {
            goal: W('Learn 12 words about studying and exams.', 'เรียนคำศัพท์ 12 คำเกี่ยวกับการเรียนและการสอบ'),
            points: [
              W('School words: course, subject, degree, scholarship, assignment.', 'คำเกี่ยวกับการเรียน: course (หลักสูตร), subject (วิชา), degree (ปริญญา), scholarship (ทุนการศึกษา), assignment (งานที่ได้รับมอบหมาย)'),
              W('Action words: attend, improve, memorise, revise, graduate, pass, fail.', 'คำกริยา: attend (เข้าร่วม), improve (ทำให้ดีขึ้น), memorise (ท่องจำ), revise (ทบทวน), graduate (จบการศึกษา), pass (สอบผ่าน), fail (สอบตก)'),
              W('Say each word and use it about your own study.', 'พูดแต่ละคำออกเสียง แล้วใช้พูดเกี่ยวกับการเรียนของคุณเอง')
            ]
          },
          listening: {
            goal: W('Understand a conversation about choosing a course.', 'เข้าใจบทสนทนาเกี่ยวกับการเลือกคอร์สเรียน'),
            points: [
              W('Listen for verbs followed by -ing (enjoy, don’t mind) and by to (hope, would like).', 'ฟังกริยาที่ตามด้วย -ing (enjoy, don’t mind) และตามด้วย to (hope, would like)'),
              W('Notice the course details: how often and when.', 'สังเกตรายละเอียดของคอร์ส: บ่อยแค่ไหนและเมื่อไหร่')
            ]
          },
          reading: {
            goal: W('Read a text about going back to study at an older age (about 210 words).', 'อ่านบทความเกี่ยวกับการกลับไปเรียนตอนอายุมาก (ประมาณ 210 คำ)'),
            points: [
              W('Text structure: (1) the decision, (2) the fear, (3) the progress, (4) the future plan.', 'โครงสร้าง: (1) การตัดสินใจ (2) ความกลัว (3) ความก้าวหน้า (4) แผนในอนาคต'),
              W('Underline each verb + -ing and each verb + to.', 'ขีดเส้นใต้ทุกกริยา + -ing และกริยา + to')
            ]
          },
          writing: {
            goal: W('Write sentences with gerunds (-ing) and infinitives (to + verb).', 'เขียนประโยคด้วย gerund (-ing) และ infinitive (to + กริยา)'),
            points: [
              W('Verb + -ing: enjoy, finish, avoid, mind, keep, look forward to, be interested in.', 'กริยา + -ing: enjoy, finish, avoid, mind, keep, look forward to, be interested in'),
              W('Verb + to: want, hope, plan, decide, need, would like, refuse, learn.', 'กริยา + to: want, hope, plan, decide, need, would like, refuse, learn'),
              W('After a preposition we always use -ing: good at remembering, interested in learning.', 'หลัง preposition ใช้ -ing เสมอ: good at remembering, interested in learning'),
              ...WRITE_STD
            ]
          },
          speaking: {
            goal: W('Talk about what you enjoy, hope and plan to do.', 'พูดเรื่องสิ่งที่คุณชอบ หวัง และวางแผนจะทำ'),
            points: [
              W('Stress the main verb: I ENJOY learning, I HOPE to study.', 'เน้นกริยาหลัก: I ENJOY learning, I HOPE to study.'),
              W('“To” is weak: “hope to” sounds like “hope tə”.', '“to” ออกเสียงเบา: “hope to” ออกเสียงประมาณ “โฮปเทอะ”')
            ]
          }
        },
        vocab: [
          { w: 'course', th: 'หลักสูตร คอร์สเรียน', en: 'a series of lessons on one subject', e: '📘', ex: 'I am taking an English course this year.', exTh: 'ปีนี้ฉันเรียนคอร์สภาษาอังกฤษ' },
          { w: 'subject', th: 'วิชา', en: 'an area of study at school', e: '📖', ex: 'My favourite subject at school was history.', exTh: 'วิชาที่ฉันชอบที่สุดที่โรงเรียนคือประวัติศาสตร์' },
          { w: 'degree', th: 'ปริญญา', en: 'a qualification that you get from a university', e: '🎓', ex: 'She has a degree in languages.', exTh: 'เธอจบปริญญาด้านภาษา' },
          { w: 'scholarship', th: 'ทุนการศึกษา', en: 'money that helps you to study', e: '💰', ex: 'He won a scholarship to study abroad.', exTh: 'เขาได้ทุนไปเรียนต่างประเทศ' },
          { w: 'graduate', th: 'จบการศึกษา', en: 'to finish your studies at a university', e: '🧑‍🎓', ex: 'She will graduate from university in June.', exTh: 'เธอจะจบมหาวิทยาลัยในเดือนมิถุนายน' },
          { w: 'assignment', th: 'งานที่ได้รับมอบหมาย การบ้าน', en: 'a piece of work that a teacher gives to students', e: '📝', ex: 'The teacher gave us a difficult assignment.', exTh: 'ครูให้งานที่ยากกับพวกเรา' },
          { w: 'attend', th: 'เข้าร่วม เข้าเรียน', en: 'to go to a class or an event', e: '🏫', ex: 'Students must attend every lesson.', exTh: 'นักเรียนต้องเข้าเรียนทุกคาบ' },
          { w: 'improve', th: 'ทำให้ดีขึ้น พัฒนา', en: 'to become better or to make something better', e: '📈', ex: 'I want to improve my English.', exTh: 'ฉันอยากพัฒนาภาษาอังกฤษของฉัน' },
          { w: 'memorise', th: 'ท่องจำ', en: 'to learn something so that you remember it exactly', e: '🧠', ex: 'It is hard to memorise a long poem.', exTh: 'การท่องจำบทกวียาวๆ เป็นเรื่องยาก' },
          { w: 'revise', th: 'ทบทวนบทเรียน', en: 'to study again before an exam', e: '🔁', ex: 'I need to revise for my exam tonight.', exTh: 'ฉันต้องทบทวนบทเรียนสำหรับสอบคืนนี้' },
          { w: 'pass', th: 'สอบผ่าน', en: 'to succeed in an exam or test', e: '✅', ex: 'I hope to pass my driving test.', exTh: 'ฉันหวังว่าจะสอบใบขับขี่ผ่าน' },
          { w: 'fail', th: 'สอบตก ล้มเหลว', en: 'to not succeed in an exam or test', e: '🙁', ex: 'Many students fail if they do not study.', exTh: 'นักเรียนหลายคนสอบตกถ้าไม่ได้เรียน' }
        ],
        listening: {
          title: 'Choosing a Course',
          text: 'Advisor: What would you like to study, Maria?\nMaria: I enjoy learning languages, and I would like to improve my Spanish. I hope to study in Madrid one day.\nAdvisor: Good. Do you prefer studying alone or working in a group?\nMaria: I don’t mind working in a group, but I like to practise speaking with a partner. I’m also interested in learning about culture.\nAdvisor: Then this evening course is perfect. You will need to attend twice a week, and you can’t miss more than two lessons.\nMaria: That’s fine. I’m looking forward to starting!',
          textTh: 'ที่ปรึกษา: คุณอยากเรียนอะไรคะ มาเรีย\nมาเรีย: ฉันชอบเรียนภาษา และอยากพัฒนาภาษาสเปนของฉัน ฉันหวังว่าสักวันจะได้ไปเรียนที่มาดริด\nที่ปรึกษา: ดีค่ะ คุณชอบเรียนคนเดียวหรือทำงานเป็นกลุ่มมากกว่าคะ\nมาเรีย: ฉันไม่ว่าอะไรที่จะทำงานเป็นกลุ่ม แต่ชอบฝึกพูดกับคู่ฝึก และฉันสนใจเรียนรู้เรื่องวัฒนธรรมด้วย\nที่ปรึกษา: งั้นคอร์สตอนเย็นนี้เหมาะที่สุดเลยค่ะ คุณต้องเข้าเรียนสัปดาห์ละสองครั้ง และขาดเรียนได้ไม่เกินสองคาบ\nมาเรีย: ได้ค่ะ ฉันรอคอยที่จะเริ่มเรียนแล้ว!',
          gist: 'Maria wants to improve her Spanish. The advisor recommends an evening course that meets twice a week.',
          questions: [
            { t: 'mc', q: 'What does Maria want to improve?', o: ['Her Spanish', 'Her French', 'Her maths', 'Her writing'], a: 0, why: W('“I would like to improve my Spanish.”', '“I would like to improve my Spanish.” (อยากพัฒนาภาษาสเปน)') },
            { t: 'mc', q: 'Where does Maria hope to study one day?', o: ['In Madrid', 'In London', 'In Paris', 'In Rome'], a: 0, why: W('“I hope to study in Madrid one day.”', '“I hope to study in Madrid one day.” (หวังว่าจะได้เรียนที่มาดริดสักวัน)') },
            { t: 'tf', q: 'Maria dislikes working in a group.', a: false, why: W('“I don’t mind working in a group.”', '“I don’t mind working in a group.” (ไม่ว่าอะไรที่จะทำงานกลุ่ม)') },
            { t: 'mc', q: 'What does Maria like to practise with a partner?', o: ['Speaking', 'Writing', 'Reading', 'Cooking'], a: 0, why: W('“I like to practise speaking with a partner.”', '“I like to practise speaking with a partner.” (ชอบฝึกพูดกับคู่ฝึก)') },
            { t: 'mc', q: 'What else is she interested in learning about?', o: ['Culture', 'History', 'Music', 'Sport'], a: 0, why: W('“I’m also interested in learning about culture.”', '“I’m also interested in learning about culture.” (สนใจเรียนรู้เรื่องวัฒนธรรม)') },
            { t: 'mc', q: 'How often will Maria need to attend the course?', o: ['Once a week', 'Twice a week', 'Three times a week', 'Every day'], a: 1, why: W('“You will need to attend twice a week.”', '“You will need to attend twice a week.” (ต้องเข้าเรียนสัปดาห์ละสองครั้ง)') },
            { t: 'tf', q: 'Maria can miss as many lessons as she wants.', a: false, why: W('“You can’t miss more than two lessons.”', '“you can’t miss more than two lessons.” (ขาดเรียนได้ไม่เกินสองคาบ)') },
            { t: 'mc', q: 'When is the course?', o: ['In the evening', 'In the morning', 'At the weekend', 'At night only'], a: 0, why: W('“Then this evening course is perfect.”', '“this evening course is perfect.” (คอร์สตอนเย็นนี้เหมาะสม)') },
            { t: 'mc', q: 'Which verb form follows “enjoy”?', o: ['Verb + -ing', 'To + verb', 'Base verb', 'Past participle'], a: 0, why: W('“I enjoy learning languages.” Enjoy + -ing.', '“I enjoy learning languages.” enjoy + -ing') },
            { t: 'mc', q: 'In “I hope to study in Madrid”, what follows “hope”?', o: ['To + verb', 'Verb + -ing', 'Past simple', 'Nothing'], a: 0, why: W('Hope + to + verb.', 'hope + to + กริยา') }
          ],
          dictation: ['I enjoy learning languages.', 'I hope to study in Madrid one day.', 'She is interested in learning about culture.', 'I am looking forward to starting.']
        },
        reading: {
          title: 'Learning at Any Age',
          text: 'Last year Mr Harris decided to go back to school. He is seventy years old, and he had never been to university. He enjoys reading, and he has always wanted to learn about history, so he chose a course at his local college. At first he was afraid of failing, and he was worried about being the oldest student in the class. But the teacher was friendly, and the other students were happy to help him. He soon made two friends, and they often have coffee together after class. His classmates are mostly young, but they enjoy hearing his stories about the past. Now he attends every lesson, and he never forgets to do his assignments. He has stopped watching television in the evenings because he prefers studying. To remember new dates and names, he tries to memorise a few words every day, and he uses small cards to revise on the bus. Last month he passed his first test and got a mark of eighty-five percent. Some people ask him why he keeps studying at his age. He always answers, “I would like to improve my mind, and I refuse to give up learning!” He plans to apply for a degree next year, and he is looking forward to graduating.',
          textTh: 'ปีที่แล้วคุณแฮร์ริสตัดสินใจกลับไปเรียนหนังสือ เขาอายุเจ็ดสิบปีและไม่เคยเรียนมหาวิทยาลัยมาก่อน เขาชอบอ่านหนังสือ และอยากเรียนรู้เรื่องประวัติศาสตร์มาตลอด เขาจึงเลือกคอร์สที่วิทยาลัยใกล้บ้าน ตอนแรกเขากลัวสอบตก และกังวลว่าจะเป็นนักเรียนที่อายุมากที่สุดในห้อง แต่ครูเป็นมิตร และเพื่อนนักเรียนก็ยินดีช่วยเหลือเขา ไม่นานเขามีเพื่อนสองคน และพวกเขามักดื่มกาแฟด้วยกันหลังเลิกเรียน เพื่อนร่วมชั้นส่วนใหญ่ยังหนุ่มสาว แต่พวกเขาชอบฟังเรื่องเล่าในอดีตของเขา ตอนนี้เขาเข้าเรียนทุกคาบ และไม่เคยลืมทำงานที่ได้รับมอบหมาย เขาเลิกดูโทรทัศน์ตอนเย็นเพราะชอบเรียนมากกว่า เพื่อจำวันที่และชื่อใหม่ๆ เขาพยายามท่องจำไม่กี่คำทุกวัน และใช้การ์ดเล็กๆ ทบทวนบนรถบัส เดือนที่แล้วเขาสอบผ่านครั้งแรกด้วยคะแนนแปดสิบห้าเปอร์เซ็นต์ บางคนถามว่าทำไมเขาที่อายุขนาดนี้ยังเรียนอยู่ เขาตอบเสมอว่า “ผมอยากพัฒนาสมองของผม และผมปฏิเสธที่จะเลิกเรียนรู้!” เขาวางแผนจะสมัครเรียนปริญญาปีหน้า และกำลังรอคอยที่จะได้จบการศึกษา',
          gist: 'Mr Harris went back to school at seventy. He was afraid at first, but now he enjoys studying and plans to get a degree.',
          tip: W('Verb + -ing: enjoy, finish, avoid, prefer, keep, look forward to, be afraid of, after a preposition (afraid of failing). Verb + to: want, hope, plan, decide, need, would like, refuse, learn. He enjoys reading. He plans to apply.', 'กริยา + -ing: enjoy, finish, avoid, prefer, keep, look forward to, be afraid of และหลัง preposition (afraid of failing) กริยา + to: want, hope, plan, decide, need, would like, refuse, learn He enjoys reading. (เขาชอบอ่านหนังสือ) He plans to apply. (เขาวางแผนจะสมัคร)'),
          questions: [
            { t: 'mc', q: 'How old is Mr Harris?', o: ['Fifty', 'Sixty', 'Seventy', 'Eighty'], a: 2, why: W('“He is seventy years old.”', '“He is seventy years old.” (อายุเจ็ดสิบ)') },
            { t: 'tf', q: 'Mr Harris had been to university before.', a: false, why: W('“…he had never been to university.”', '“…he had never been to university.” (ไม่เคยเรียนมหาวิทยาลัย)') },
            { t: 'mc', q: 'What does he want to learn about?', o: ['History', 'Science', 'Cooking', 'Computers'], a: 0, why: W('“…he has always wanted to learn about history.”', '“…he has always wanted to learn about history.” (อยากเรียนรู้เรื่องประวัติศาสตร์มาตลอด)') },
            { t: 'mc', q: 'What was he afraid of at first?', o: ['Failing', 'The teacher', 'The bus', 'Reading'], a: 0, why: W('“At first he was afraid of failing.”', '“At first he was afraid of failing.” (ตอนแรกกลัวสอบตก)') },
            { t: 'mc', q: 'What does he prefer to do in the evenings now?', o: ['Studying', 'Watching television', 'Cooking', 'Walking'], a: 0, why: W('“He has stopped watching television … because he prefers studying.”', '“He has stopped watching television … because he prefers studying.” (เลิกดูทีวีเพราะชอบเรียนมากกว่า)') },
            { t: 'mc', q: 'How does he revise on the bus?', o: ['He uses small cards.', 'He reads a long book.', 'He listens to music.', 'He talks to the driver.'], a: 0, why: W('“…he uses small cards to revise on the bus.”', '“…he uses small cards to revise on the bus.” (ใช้การ์ดเล็กๆ ทบทวนบนรถบัส)') },
            { t: 'mc', q: 'What mark did he get in his first test?', o: ['Fifty-five percent', 'Seventy-five percent', 'Eighty-five percent', 'Ninety-five percent'], a: 2, why: W('“…a mark of eighty-five percent.”', '“…a mark of eighty-five percent.” (คะแนนแปดสิบห้าเปอร์เซ็นต์)') },
            { t: 'tf', q: 'Mr Harris wants to stop studying.', a: false, why: W('“I refuse to give up learning!”', '“I refuse to give up learning!” (ปฏิเสธที่จะเลิกเรียนรู้)') },
            { t: 'mc', q: 'What does Mr Harris plan to do next year?', o: ['Apply for a degree', 'Move house', 'Get a job', 'Travel abroad'], a: 0, why: W('“He plans to apply for a degree next year.”', '“He plans to apply for a degree next year.” (วางแผนจะสมัครเรียนปริญญาปีหน้า)') },
            { t: 'mc', q: 'Which sentence is correct?', o: ['He is looking forward to graduating.', 'He is looking forward to graduate.', 'He is looking forward graduating.', 'He looks forward for graduating.'], a: 0, why: W('“Look forward to” is followed by -ing, because “to” is a preposition here.', '“look forward to” ตามด้วย -ing เพราะ “to” ในที่นี้เป็น preposition') }
          ]
        },
        writing: {
          fills: [
            { q: 'I enjoy ___ English. (learn)', a: ['learning'], why: W('enjoy + verb-ing: learning.', 'enjoy + กริยา-ing: learning') },
            { q: 'She hopes ___ at a good university. (study)', a: ['to study'], why: W('hope + to + verb: to study.', 'hope + to + กริยา: to study') },
            { q: 'He finished ___ his homework at ten. (do)', a: ['doing'], why: W('finish + verb-ing: doing.', 'finish + กริยา-ing: doing') },
            { q: 'We decided ___ a course. (take)', a: ['to take'], why: W('decide + to + verb: to take.', 'decide + to + กริยา: to take') },
            { q: 'Are you interested ___ learning French?', a: ['in'], why: W('The phrase is “interested in”.', 'วลีคือ “interested in”') },
            { q: 'I am looking forward to ___ you. (meet)', a: ['meeting'], why: W('look forward to + verb-ing: meeting.', 'look forward to + กริยา-ing: meeting') },
            { q: 'They refused ___ up. (give)', a: ['to give'], why: W('refuse + to + verb: to give.', 'refuse + to + กริยา: to give') },
            { q: 'He is good at ___ numbers. (remember)', a: ['remembering'], why: W('After a preposition (at) we use -ing: remembering.', 'หลัง preposition (at) ใช้ -ing: remembering') }
          ],
          orders: [
            { s: 'I want to improve my English.', th: 'ฉันอยากพัฒนาภาษาอังกฤษของฉัน', why: W('want + to + base verb.', 'want + to + กริยาช่องเดิม') },
            { s: 'She enjoys studying with friends.', th: 'เธอชอบเรียนกับเพื่อน', why: W('enjoy + verb-ing.', 'enjoy + กริยา-ing') },
            { s: 'He is looking forward to graduating.', th: 'เขารอคอยที่จะจบการศึกษา', why: W('look forward to + verb-ing.', 'look forward to + กริยา-ing') },
            { s: 'We decided to take an evening course.', th: 'เราตัดสินใจเรียนคอร์สตอนเย็น', why: W('decide + to + base verb.', 'decide + to + กริยาช่องเดิม') }
          ],
          translate: [
            { th: 'ฉันชอบเรียนภาษา', a: ['I enjoy learning languages', 'I like learning languages', 'I like to learn languages', 'I enjoy studying languages', 'I like studying languages'], why: W('ชอบทำ = enjoy / like + verb-ing.', 'ชอบทำ = enjoy / like + กริยา-ing') },
            { th: 'เขาหวังว่าจะได้ทุนการศึกษา', a: ['He hopes to get a scholarship', 'He hopes to win a scholarship'], why: W('หวังว่าจะ = hope + to + verb.', 'หวังว่าจะ = hope + to + กริยา') },
            { th: 'เราตัดสินใจเรียนคอร์สตอนเย็น', a: ['We decided to take an evening course', 'We decided to do an evening course', 'We decided to join an evening course'], why: W('ตัดสินใจ = decide + to + verb.', 'ตัดสินใจ = decide + to + กริยา') },
            { th: 'เธอหลีกเลี่ยงการนอนดึก', a: ['She avoids staying up late', 'She avoids going to bed late', 'She avoids sleeping late'], why: W('หลีกเลี่ยง = avoid + verb-ing.', 'หลีกเลี่ยง = avoid + กริยา-ing') }
          ],
          free: {
            prompt: W('Write 4 sentences about what you enjoy, hope, plan and want to learn. Use -ing and to + verb.', 'เขียน 4 ประโยคเกี่ยวกับสิ่งที่คุณชอบ หวัง วางแผน และอยากเรียนรู้ ใช้ -ing และ to + กริยา'),
            sample: 'I enjoy learning new words. I hope to travel one day. I plan to take an English course. I want to improve my speaking.',
            checklist: [
              W('I used a verb + -ing (enjoy, finish, avoid…).', 'ฉันใช้กริยา + -ing (enjoy, finish, avoid…)'),
              W('I used a verb + to (hope, plan, want, decide…).', 'ฉันใช้กริยา + to (hope, plan, want, decide…)'),
              W('I used -ing after a preposition at least once.', 'ฉันใช้ -ing หลัง preposition อย่างน้อยหนึ่งครั้ง'),
              W('Every sentence starts with a capital letter and ends with a full stop.', 'ทุกประโยคขึ้นต้นด้วยตัวพิมพ์ใหญ่และจบด้วยจุด')
            ]
          }
        },
        speaking: {
          sentences: ['I enjoy learning languages.', 'I hope to study in Madrid.', 'She is interested in learning about culture.', 'We decided to take a course.', 'I am looking forward to starting.'],
          question: { q: 'What would you like to learn next?', sample: 'I would like to learn to cook. I enjoy trying new food.' }
        }
      },

      /* ================= Unit 7 ================= */
      {
        id: 'b1u7', title: 'Media & Technology', grammar: 'passive voice (present / past)',
        brief: {
          vocab: {
            goal: W('Learn 12 words about the news, media and the internet.', 'เรียนคำศัพท์ 12 คำเกี่ยวกับข่าว สื่อ และอินเทอร์เน็ต'),
            points: [
              W('News words: headline, article, journalist, channel, audience, publish.', 'คำเกี่ยวกับข่าว: headline (พาดหัวข่าว), article (บทความ), journalist (นักข่าว), channel (ช่อง), audience (ผู้ชม), publish (ตีพิมพ์)'),
              W('Online words: post, share, subscribe, search.', 'คำออนไลน์: post (โพสต์), share (แชร์), subscribe (สมัครรับข้อมูล), search (ค้นหา)'),
              W('Say each word and think of a news story you know.', 'พูดแต่ละคำออกเสียง แล้วนึกถึงข่าวที่คุณรู้จัก')
            ]
          },
          listening: {
            goal: W('Understand a guide explaining how news is made.', 'เข้าใจไกด์ที่อธิบายว่าข่าวถูกผลิตอย่างไร'),
            points: [
              W('Listen for passive sentences: “are written by”, “was printed”.', 'ฟังประโยค passive: “are written by”, “was printed”'),
              W('Notice who does each job: editor, journalists, photographers.', 'สังเกตว่าใครทำหน้าที่อะไร: editor, journalists, photographers')
            ]
          },
          reading: {
            goal: W('Read a text about sharing news online (about 205 words).', 'อ่านบทความเกี่ยวกับการแชร์ข่าวออนไลน์ (ประมาณ 205 คำ)'),
            points: [
              W('Text structure: (1) the problem, (2) an example, (3) a mistake, (4) advice.', 'โครงสร้าง: (1) ปัญหา (2) ตัวอย่าง (3) ข้อผิดพลาด (4) คำแนะนำ'),
              W('Find the passive sentences: be + past participle.', 'หาประโยค passive: be + past participle')
            ]
          },
          writing: {
            goal: W('Write passive sentences about the present and the past.', 'เขียนประโยค passive เกี่ยวกับปัจจุบันและอดีต'),
            points: [
              W('Passive = be + past participle. Present: is/are + p.p. Past: was/were + p.p.', 'passive = be + past participle ปัจจุบัน: is/are + p.p. อดีต: was/were + p.p.'),
              W('Use “by” + person only when it is important: The article was written by a journalist.', 'ใช้ “by” + คน เมื่อสำคัญเท่านั้น: The article was written by a journalist.'),
              W('Use the passive when the action or result is more important than the person.', 'ใช้ passive เมื่อการกระทำหรือผลลัพธ์สำคัญกว่าคนที่ทำ'),
              ...WRITE_STD
            ]
          },
          speaking: {
            goal: W('Describe how things are made, done or shared.', 'พูดอธิบายว่าสิ่งต่างๆ ถูกผลิต ทำ หรือแชร์อย่างไร'),
            points: [
              W('Stress the past participle: The photos were TAKEN.', 'เน้น past participle: The photos were TAKEN.'),
              W('“Was” and “were” are weak in speech.', '“was” และ “were” ออกเสียงเบาเวลาพูด')
            ]
          }
        },
        vocab: [
          { w: 'headline', th: 'พาดหัวข่าว', en: 'the title of a news story', e: '📰', ex: 'The headline on the front page was shocking.', exTh: 'พาดหัวข่าวหน้าแรกน่าตกใจมาก' },
          { w: 'article', th: 'บทความ', en: 'a piece of writing in a newspaper or on a website', e: '🗞️', ex: 'I read an interesting article about the sea.', exTh: 'ฉันอ่านบทความที่น่าสนใจเกี่ยวกับทะเล' },
          { w: 'journalist', th: 'นักข่าว', en: 'a person who writes news stories', e: '🖊️', ex: 'The journalist interviewed the mayor.', exTh: 'นักข่าวสัมภาษณ์นายกเทศมนตรี' },
          { w: 'channel', th: 'ช่อง (โทรทัศน์)', en: 'a TV station that shows programmes', e: '📺', ex: 'This TV channel shows the news all day.', exTh: 'ช่องโทรทัศน์นี้ฉายข่าวทั้งวัน' },
          { w: 'audience', th: 'ผู้ชม ผู้ฟัง', en: 'the people who watch or listen to something', e: '👏', ex: 'The audience clapped at the end of the show.', exTh: 'ผู้ชมปรบมือเมื่อการแสดงจบ' },
          { w: 'advertisement', th: 'โฆษณา', en: 'a message that tries to sell something', e: '📢', ex: 'I saw an advertisement for a new phone.', exTh: 'ฉันเห็นโฆษณาโทรศัพท์รุ่นใหม่' },
          { w: 'subscribe', th: 'สมัครรับ (ข่าวสาร/ช่อง)', en: 'to pay or sign up to receive something regularly', e: '🔔', ex: 'You can subscribe to the newsletter for free.', exTh: 'คุณสมัครรับจดหมายข่าวได้ฟรี' },
          { w: 'post', th: 'โพสต์ ลงข้อความ/รูป', en: 'to put a message or photo on the internet', e: '📮', ex: 'She likes to post photos online.', exTh: 'เธอชอบโพสต์รูปออนไลน์' },
          { w: 'share', th: 'แชร์ แบ่งปัน', en: 'to send something to other people', e: '🔗', ex: 'Please share this video with your friends.', exTh: 'ช่วยแชร์วิดีโอนี้ให้เพื่อนของคุณหน่อย' },
          { w: 'publish', th: 'ตีพิมพ์ เผยแพร่', en: 'to print or put something on the internet for people to read', e: '🖨️', ex: 'The magazine will publish the story on Monday.', exTh: 'นิตยสารจะตีพิมพ์เรื่องนี้ในวันจันทร์' },
          { w: 'invent', th: 'คิดค้น', en: 'to make or think of something new', e: '💡', ex: 'Many people try to invent new things.', exTh: 'หลายคนพยายามคิดค้นสิ่งใหม่ๆ' },
          { w: 'search', th: 'ค้นหา', en: 'to look for information or something', e: '🔎', ex: 'I will search online for a cheap flight.', exTh: 'ฉันจะค้นหาตั๋วเครื่องบินราคาถูกทางออนไลน์' }
        ],
        listening: {
          title: 'The Newsroom Tour',
          text: 'Guide: Welcome to our newsroom. Every day, hundreds of stories are sent to us. The best stories are chosen by the editor.\nVisitor: Who writes the articles?\nGuide: They are written by our journalists. Then they are checked by two other people before they are published.\nVisitor: And the photos?\nGuide: The photos were taken by our photographers this morning. The first newspaper was printed in this building in 1950.\nVisitor: Is the news still printed on paper?\nGuide: Yes, but most readers are reached online now. Our website is visited by millions of people every month.',
          textTh: 'ไกด์: ยินดีต้อนรับสู่ห้องข่าวของเราค่ะ ทุกวันมีเรื่องราวหลายร้อยเรื่องถูกส่งมาให้เรา เรื่องที่ดีที่สุดถูกเลือกโดยบรรณาธิการ\nผู้เยี่ยมชม: ใครเป็นคนเขียนบทความคะ\nไกด์: เขียนโดยนักข่าวของเรา จากนั้นมีคนอื่นสองคนตรวจสอบก่อนจะตีพิมพ์\nผู้เยี่ยมชม: แล้วรูปภาพล่ะคะ\nไกด์: รูปถูกถ่ายโดยช่างภาพของเราเมื่อเช้านี้ หนังสือพิมพ์ฉบับแรกถูกพิมพ์ที่อาคารนี้ในปี 1950\nผู้เยี่ยมชม: ตอนนี้ยังพิมพ์ข่าวลงกระดาษอยู่ไหมคะ\nไกด์: ยังพิมพ์ แต่ตอนนี้ผู้อ่านส่วนใหญ่เข้าถึงข่าวทางออนไลน์ เว็บไซต์ของเรามีคนเข้าชมหลายล้านคนทุกเดือน',
          gist: 'A guide explains how news stories are chosen, written, checked and published in a newsroom.',
          questions: [
            { t: 'mc', q: 'How many stories are sent to the newsroom every day?', o: ['Hundreds', 'Ten', 'A few', 'Millions'], a: 0, why: W('“…hundreds of stories are sent to us.”', '“…hundreds of stories are sent to us.” (หลายร้อยเรื่องถูกส่งมา)') },
            { t: 'mc', q: 'Who chooses the best stories?', o: ['The editor', 'The guide', 'The visitors', 'The photographers'], a: 0, why: W('“The best stories are chosen by the editor.”', '“The best stories are chosen by the editor.” (บรรณาธิการเป็นผู้เลือก)') },
            { t: 'mc', q: 'Who writes the articles?', o: ['The journalists', 'The editor', 'The readers', 'The guide'], a: 0, why: W('“They are written by our journalists.”', '“They are written by our journalists.” (เขียนโดยนักข่าว)') },
            { t: 'tf', q: 'Each article is checked by only one person.', a: false, why: W('“…they are checked by two other people.”', '“…they are checked by two other people.” (ตรวจโดยคนอื่นสองคน)') },
            { t: 'mc', q: 'When were the photos taken?', o: ['This morning', 'Last year', 'In 1950', 'Yesterday evening'], a: 0, why: W('“The photos were taken by our photographers this morning.”', '“The photos were taken by our photographers this morning.” (ถ่ายเมื่อเช้านี้)') },
            { t: 'mc', q: 'When was the first newspaper printed in the building?', o: ['In 1950', 'In 1900', 'In 2000', 'This year'], a: 0, why: W('“The first newspaper was printed in this building in 1950.”', '“The first newspaper was printed in this building in 1950.” (พิมพ์ครั้งแรกในปี 1950)') },
            { t: 'tf', q: 'The news is no longer printed on paper.', a: false, why: W('“Yes, but most readers are reached online now.” The news is still printed.', '“Yes, but most readers are reached online now.” ข่าวยังพิมพ์ลงกระดาษอยู่') },
            { t: 'mc', q: 'How are most readers reached now?', o: ['Online', 'By post', 'By radio', 'By telephone'], a: 0, why: W('“Most readers are reached online now.”', '“most readers are reached online now.” (ผู้อ่านส่วนใหญ่เข้าถึงทางออนไลน์)') },
            { t: 'mc', q: 'Which sentence is passive?', o: ['The articles are written by our journalists.', 'Our journalists write the articles.', 'Journalists are writing now.', 'We visit the newsroom.'], a: 0, why: W('Passive = be + past participle: are written.', 'passive = be + past participle: are written') },
            { t: 'mc', q: 'Why do we use the passive in “The photos were taken this morning”?', o: ['The photos are more important than the person.', 'The sentence is a question.', 'It is about the future.', 'It is negative.'], a: 0, why: W('We use the passive when the action or result is more important than who did it.', 'เราใช้ passive เมื่อการกระทำหรือผลลัพธ์สำคัญกว่าคนที่ทำ') }
          ],
          dictation: ['The articles are written by journalists.', 'The photos were taken this morning.', 'The news is read by millions of people.', 'The first newspaper was printed in 1950.']
        },
        reading: {
          title: 'Think Before You Share',
          text: 'Every day, a huge amount of information is shared on the internet. Some of it is useful, but a lot of it is not true, so we should think carefully before we believe a headline. News is no longer only produced by journalists. A short video can be filmed by anyone with a phone, and it can be posted online in seconds. For example, last year a storm was filmed by a student, and the video was watched by two million people in one day. It was shown on several TV channels, and the student was interviewed by a famous journalist. However, some details in the video were wrong, and an apology was published the next morning. Experts say that this kind of mistake is often made when people are in a hurry. Before you share an article, you should check who it was written by and when it was published. Reliable websites usually give the name of the writer and the date. You can also search for the same story on other websites. If the story is reported by more than one trusted channel, it is probably true. In this way, we can enjoy the benefits of modern media and avoid its dangers.',
          textTh: 'ทุกวันมีข้อมูลจำนวนมหาศาลถูกแชร์บนอินเทอร์เน็ต บางอย่างมีประโยชน์ แต่หลายอย่างไม่เป็นความจริง เราจึงควรคิดให้ดีก่อนเชื่อพาดหัวข่าว ข่าวไม่ได้ถูกผลิตโดยนักข่าวเท่านั้นอีกต่อไป ใครที่มีโทรศัพท์ก็ถ่ายวิดีโอสั้นๆ ได้ และโพสต์ออนไลน์ได้ในไม่กี่วินาที ตัวอย่างเช่น ปีที่แล้วนักเรียนคนหนึ่งถ่ายวิดีโอพายุ และวิดีโอนั้นถูกชมโดยคนสองล้านคนในวันเดียว วิดีโอถูกนำไปฉายในช่องโทรทัศน์หลายช่อง และนักเรียนคนนั้นถูกสัมภาษณ์โดยนักข่าวชื่อดัง อย่างไรก็ตาม รายละเอียดบางอย่างในวิดีโอไม่ถูกต้อง และมีการตีพิมพ์คำขอโทษในเช้าวันรุ่งขึ้น ผู้เชี่ยวชาญกล่าวว่าความผิดพลาดแบบนี้มักเกิดขึ้นเมื่อคนรีบร้อน ก่อนแชร์บทความ คุณควรตรวจดูว่าใครเป็นผู้เขียนและตีพิมพ์เมื่อไหร่ เว็บไซต์ที่เชื่อถือได้มักระบุชื่อผู้เขียนและวันที่ คุณยังค้นหาเรื่องเดียวกันบนเว็บไซต์อื่นได้ด้วย ถ้าเรื่องนั้นถูกรายงานโดยช่องที่น่าเชื่อถือมากกว่าหนึ่งช่อง ก็น่าจะเป็นเรื่องจริง วิธีนี้ทำให้เราได้ประโยชน์จากสื่อสมัยใหม่และหลีกเลี่ยงอันตรายของมัน',
          gist: 'A lot of information online is not true. Check who wrote a story, when it was published and whether other trusted channels report it.',
          tip: W('Passive = be + past participle. Present: is/are + p.p. (Information is shared every day.) Past: was/were + p.p. (The video was watched by two million people.) Use “by” + the doer only when it is important.', 'passive = be + past participle ปัจจุบัน: is/are + p.p. (Information is shared every day. = ข้อมูลถูกแชร์ทุกวัน) อดีต: was/were + p.p. (The video was watched by two million people. = วิดีโอถูกชมโดยคนสองล้านคน) ใช้ “by” + ผู้กระทำเมื่อสำคัญเท่านั้น'),
          questions: [
            { t: 'mc', q: 'What is shared on the internet every day?', o: ['A huge amount of information', 'Only photos', 'Only music', 'Only jokes'], a: 0, why: W('“A huge amount of information is shared on the internet.”', '“A huge amount of information is shared on the internet.” (ข้อมูลจำนวนมหาศาลถูกแชร์)') },
            { t: 'tf', q: 'All the information online is true.', a: false, why: W('“…a lot of it is not true.”', '“…a lot of it is not true.” (หลายอย่างไม่เป็นความจริง)') },
            { t: 'mc', q: 'Who filmed the storm?', o: ['A student', 'A journalist', 'A teacher', 'A pilot'], a: 0, why: W('“…a storm was filmed by a student.”', '“…a storm was filmed by a student.” (นักเรียนคนหนึ่งถ่ายพายุ)') },
            { t: 'mc', q: 'How many people watched the video in one day?', o: ['Two thousand', 'Two hundred thousand', 'Two million', 'Two billion'], a: 2, why: W('“…watched by two million people in one day.”', '“…watched by two million people in one day.” (ชมโดยคนสองล้านคนในวันเดียว)') },
            { t: 'mc', q: 'Who interviewed the student?', o: ['A famous journalist', 'The mayor', 'A teacher', 'A police officer'], a: 0, why: W('“…the student was interviewed by a famous journalist.”', '“…the student was interviewed by a famous journalist.” (ถูกสัมภาษณ์โดยนักข่าวชื่อดัง)') },
            { t: 'mc', q: 'What was published the next morning?', o: ['An apology', 'A new video', 'A photo', 'A poem'], a: 0, why: W('“…an apology was published the next morning.”', '“…an apology was published the next morning.” (ตีพิมพ์คำขอโทษเช้าวันรุ่งขึ้น)') },
            { t: 'tf', q: 'This kind of mistake is often made when people are in a hurry.', a: true, why: W('“…this kind of mistake is often made when people are in a hurry.”', '“…this kind of mistake is often made when people are in a hurry.” (ความผิดพลาดแบบนี้มักเกิดเมื่อรีบ)') },
            { t: 'mc', q: 'What do reliable websites usually give?', o: ['The name of the writer and the date', 'A free gift', 'A phone number', 'A map'], a: 0, why: W('“Reliable websites usually give the name of the writer and the date.”', '“Reliable websites usually give the name of the writer and the date.” (ระบุชื่อผู้เขียนและวันที่)') },
            { t: 'mc', q: 'What should you do before you share an article?', o: ['Check who wrote it and when it was published', 'Share it at once', 'Delete it', 'Change the headline'], a: 0, why: W('“Before you share an article, you should check who it was written by and when it was published.”', '“Before you share an article, you should check who it was written by and when it was published.” (ควรตรวจว่าใครเขียนและตีพิมพ์เมื่อไหร่)') },
            { t: 'mc', q: 'Which sentence is passive?', o: ['The video was watched by two million people.', 'Two million people watched the video.', 'Two million people are watching.', 'The video is long.'], a: 0, why: W('Passive = was + past participle (watched).', 'passive = was + past participle (watched)') }
          ]
        },
        writing: {
          fills: [
            { q: 'English ___ spoken in many countries.', a: ['is'], why: W('Present passive: is + past participle.', 'passive ปัจจุบัน: is + past participle') },
            { q: 'The photos ___ taken yesterday.', a: ['were'], why: W('Past passive, plural: were + past participle.', 'passive อดีต พหูพจน์: were + past participle') },
            { q: 'This book was ___ by a famous author. (write)', a: ['written'], why: W('Past participle of write: written.', 'past participle ของ write คือ written') },
            { q: 'Millions of emails ___ sent every day.', a: ['are'], why: W('Present passive, plural: are + past participle.', 'passive ปัจจุบัน พหูพจน์: are + past participle') },
            { q: 'The window ___ broken last night.', a: ['was'], why: W('Past passive, singular: was + past participle.', 'passive อดีต เอกพจน์: was + past participle') },
            { q: 'The news is ___ by many people. (read)', a: ['read'], why: W('Past participle of read: read (said “red”).', 'past participle ของ read คือ read (ออกเสียง “เรด”)') },
            { q: 'The first phone was ___ in 1876. (invent)', a: ['invented'], why: W('Past participle of invent: invented.', 'past participle ของ invent คือ invented') },
            { q: 'These cars ___ made in Japan.', a: ['are'], why: W('Present passive, plural: are + past participle.', 'passive ปัจจุบัน พหูพจน์: are + past participle') }
          ],
          orders: [
            { s: 'The article was written by a journalist.', th: 'บทความถูกเขียนโดยนักข่าว', why: W('Subject + was + past participle + by + doer.', 'ประธาน + was + past participle + by + ผู้กระทำ') },
            { s: 'Millions of photos are shared every day.', th: 'รูปถ่ายหลายล้านรูปถูกแชร์ทุกวัน', why: W('Present passive: are + past participle.', 'passive ปัจจุบัน: are + past participle') },
            { s: 'The video was watched by two million people.', th: 'วิดีโอถูกชมโดยคนสองล้านคน', why: W('Past passive: was + past participle.', 'passive อดีต: was + past participle') },
            { s: 'Was the story published yesterday?', th: 'เรื่องนั้นถูกตีพิมพ์เมื่อวานใช่ไหม', why: W('Question: Was + subject + past participle?', 'คำถาม: Was + ประธาน + past participle?') }
          ],
          translate: [
            { th: 'บทความนี้ถูกเขียนโดยนักข่าวเมื่อวานนี้', a: ['This article was written by a journalist yesterday', 'The article was written by a journalist yesterday', 'This article was written yesterday by a journalist', 'The article was written yesterday by a journalist'], why: W('ถูกเขียน (อดีต) = was written.', 'ถูกเขียน (อดีต) = was written') },
            { th: 'รูปถ่ายถูกถ่ายเมื่อเช้านี้', a: ['The photos were taken this morning', 'The pictures were taken this morning'], why: W('ถูกถ่าย (อดีต) = were taken.', 'ถูกถ่าย (อดีต) = were taken') },
            { th: 'ภาษาอังกฤษถูกพูดในหลายประเทศ', a: ['English is spoken in many countries'], why: W('ถูกพูด (ปัจจุบัน) = is spoken.', 'ถูกพูด (ปัจจุบัน) = is spoken') },
            { th: 'วิดีโอถูกแชร์หลายล้านครั้ง', a: ['The video was shared millions of times', 'The video is shared millions of times', 'The video was shared by millions of people', 'The video is shared by millions of people'], why: W('ถูกแชร์ = was/is shared.', 'ถูกแชร์ = was/is shared') }
          ],
          free: {
            prompt: W('Write 4 sentences about how something is made, or how news is shared. Use the passive at least three times.', 'เขียน 4 ประโยคเกี่ยวกับวิธีที่สิ่งหนึ่งถูกผลิต หรือข่าวถูกแชร์อย่างไร ใช้ passive อย่างน้อยสามครั้ง'),
            sample: 'Rice is grown in many countries. The news is read by millions of people. Photos are shared online every day. Yesterday a new video was posted.',
            checklist: [
              W('I used the passive (be + past participle) at least three times.', 'ฉันใช้ passive (be + past participle) อย่างน้อยสามครั้ง'),
              W('I used is/are for the present and was/were for the past.', 'ฉันใช้ is/are กับปัจจุบัน และ was/were กับอดีต'),
              W('I used “by” + a person at least once.', 'ฉันใช้ “by” + คน อย่างน้อยหนึ่งครั้ง'),
              W('Every sentence starts with a capital letter and ends with a full stop.', 'ทุกประโยคขึ้นต้นด้วยตัวพิมพ์ใหญ่และจบด้วยจุด')
            ]
          }
        },
        speaking: {
          sentences: ['The articles are written by journalists.', 'The photos were taken this morning.', 'English is spoken in many countries.', 'The news is read by millions of people.', 'The video was watched by two million people.'],
          question: { q: 'How do you usually get the news?', sample: 'I read the news online. Most stories are shared on social media.' }
        }
      },

      /* ================= Unit 8 ================= */
      {
        id: 'b1u8', title: 'Money & Shopping', grammar: 'second conditional',
        brief: {
          vocab: {
            goal: W('Learn 12 words about money, budgets and shopping.', 'เรียนคำศัพท์ 12 คำเกี่ยวกับเงิน งบประมาณ และการซื้อของ'),
            points: [
              W('Money verbs: save, spend, borrow, lend, afford, pay back.', 'กริยาเกี่ยวกับเงิน: save (เก็บออม), spend (ใช้จ่าย), borrow (ยืม), lend (ให้ยืม), afford (มีกำลังซื้อ), pay back (คืนเงิน)'),
              W('Shopping words: budget, refund, second-hand, worth.', 'คำเกี่ยวกับการซื้อของ: budget (งบประมาณ), refund (เงินคืน), second-hand (มือสอง), worth (มีมูลค่า)'),
              W('Remember: borrow = take, lend = give.', 'จำไว้: borrow = ยืมมา, lend = ให้ยืมไป')
            ]
          },
          listening: {
            goal: W('Understand two friends talking about imaginary situations.', 'เข้าใจเพื่อนสองคนที่คุยกันเรื่องสถานการณ์สมมติ'),
            points: [
              W('Listen for “If I had…, I would…”: it is imaginary, not real.', 'ฟัง “If I had…, I would…” ซึ่งเป็นสถานการณ์สมมติ ไม่ใช่เรื่องจริง'),
              W('Notice what each person would do.', 'สังเกตว่าแต่ละคนจะทำอะไร')
            ]
          },
          reading: {
            goal: W('Read a text about wishes and a small budget (about 210 words).', 'อ่านบทความเกี่ยวกับความฝันกับงบประมาณที่จำกัด (ประมาณ 210 คำ)'),
            points: [
              W('Text structure: (1) the situation, (2) the wishes, (3) the real plan, (4) the lesson.', 'โครงสร้าง: (1) สถานการณ์ (2) ความฝัน (3) แผนจริง (4) บทเรียน'),
              W('Separate imaginary ideas (would) from real facts (is, has).', 'แยกความคิดสมมติ (would) ออกจากข้อเท็จจริง (is, has)')
            ]
          },
          writing: {
            goal: W('Write about imaginary situations with the second conditional.', 'เขียนเกี่ยวกับสถานการณ์สมมติด้วย second conditional'),
            points: [
              W('Second conditional = If + past simple, would + base verb: If I had money, I would travel.', 'second conditional = If + past simple, would + กริยาช่องเดิม: If I had money, I would travel.'),
              W('With “be” we often say “were”: If I were rich, I would help you. If I were you, I would save.', 'กับ “be” มักใช้ “were”: If I were rich, I would help you. If I were you, I would save.'),
              W('Compare: first conditional is real (If it rains, I will stay), second is imaginary.', 'เปรียบเทียบ: first conditional เป็นเรื่องที่เป็นไปได้จริง (If it rains, I will stay) ส่วน second เป็นเรื่องสมมติ'),
              ...WRITE_STD
            ]
          },
          speaking: {
            goal: W('Talk about what you would do in imaginary situations.', 'พูดเรื่องสิ่งที่คุณจะทำในสถานการณ์สมมติ'),
            points: [
              W('“Would” is short: I’d buy, she’d travel.', '“would” ออกเสียงสั้น: I’d buy, she’d travel'),
              W('Raise your voice a little at the end of the “if” part, then pause.', 'ยกเสียงเล็กน้อยท้ายส่วน “if” แล้วหยุดเล็กน้อย')
            ]
          }
        },
        vocab: [
          { w: 'budget', th: 'งบประมาณ', en: 'the money that you have for a purpose', e: '📊', ex: 'We have a small budget for the party.', exTh: 'เรามีงบประมาณน้อยสำหรับงานเลี้ยง' },
          { w: 'save', th: 'เก็บออม ประหยัด', en: 'to keep money so that you can use it later', e: '🐷', ex: 'I want to save money for a holiday.', exTh: 'ฉันอยากเก็บเงินเพื่อไปเที่ยว' },
          { w: 'spend', th: 'ใช้จ่าย', en: 'to use money to buy things', e: '💸', ex: 'Don’t spend all your money on sweets.', exTh: 'อย่าใช้เงินทั้งหมดไปกับขนม' },
          { w: 'borrow', th: 'ยืม', en: 'to take something and give it back later', e: '🤲', ex: 'Can I borrow your pen, please?', exTh: 'ขอยืมปากกาของคุณได้ไหม' },
          { w: 'lend', th: 'ให้ยืม', en: 'to give something to someone for a short time', e: '🤝', ex: 'I can lend you ten dollars.', exTh: 'ฉันให้คุณยืมสิบดอลลาร์ได้' },
          { w: 'afford', th: 'มีกำลังซื้อ มีเงินพอจะซื้อ', en: 'to have enough money to buy something', e: '🏷️', ex: 'I can’t afford a new car.', exTh: 'ฉันไม่มีเงินพอซื้อรถใหม่' },
          { w: 'refund', th: 'เงินคืน การคืนเงิน', en: 'money that a shop gives back to you', e: '↩️', ex: 'The shop gave me a refund for the broken lamp.', exTh: 'ร้านคืนเงินให้ฉันสำหรับโคมไฟที่แตก' },
          { w: 'second-hand', th: 'มือสอง', en: 'not new; used before by someone else', e: '♻️', ex: 'I bought a second-hand bike.', exTh: 'ฉันซื้อจักรยานมือสอง' },
          { w: 'worth', th: 'มีมูลค่า คุ้มค่า', en: 'having a particular value', e: '💎', ex: 'This old book is worth a lot of money.', exTh: 'หนังสือเก่าเล่มนี้มีมูลค่ามาก' },
          { w: 'wealthy', th: 'ร่ำรวย', en: 'having a lot of money', e: '🤑', ex: 'A wealthy man gave money to the school.', exTh: 'ชายผู้ร่ำรวยคนหนึ่งบริจาคเงินให้โรงเรียน' },
          { w: 'pay back', th: 'คืนเงิน ชำระคืน', en: 'to give back money that you borrowed', e: '🔙', ex: 'I will pay back the money next week.', exTh: 'ฉันจะคืนเงินสัปดาห์หน้า' },
          { w: 'rent', th: 'ค่าเช่า', en: 'money that you pay regularly to live in a place', e: '🏠', ex: 'We pay a high rent for our flat.', exTh: 'เราจ่ายค่าเช่าห้องแพง' }
        ],
        listening: {
          title: 'If I Won a Million',
          text: 'Lisa: If I won a lot of money, I would buy a big house.\nMark: Really? If I had a million dollars, I wouldn’t buy anything big. I would save most of it.\nLisa: What would you do with the rest?\nMark: I would travel around the world, and I would lend some money to my family.\nLisa: That is generous. If I were wealthy, I would help children go to school.\nMark: Me too. But we can’t afford to dream too much. We have to stick to our budget!\nLisa: You are right. Let’s pay for the coffee and go home.',
          textTh: 'ลิซ่า: ถ้าฉันถูกรางวัลเงินก้อนใหญ่ ฉันจะซื้อบ้านหลังใหญ่\nมาร์ก: จริงเหรอ ถ้าผมมีเงินหนึ่งล้านดอลลาร์ ผมจะไม่ซื้อของใหญ่ๆ ผมจะเก็บออมส่วนใหญ่\nลิซ่า: แล้วส่วนที่เหลือคุณจะทำอะไร\nมาร์ก: ผมจะเดินทางรอบโลก และให้ครอบครัวยืมเงินบางส่วน\nลิซ่า: ใจดีจัง ถ้าฉันร่ำรวย ฉันจะช่วยให้เด็กๆ ได้ไปโรงเรียน\nมาร์ก: ผมก็เหมือนกัน แต่เราฝันมากเกินไปไม่ได้หรอก เราต้องยึดตามงบประมาณของเรา!\nลิซ่า: คุณพูดถูก จ่ายค่ากาแฟแล้วกลับบ้านกันเถอะ',
          gist: 'Lisa and Mark talk about what they would do with a lot of money, and then they remember their real budget.',
          questions: [
            { t: 'mc', q: 'What would Lisa buy if she won a lot of money?', o: ['A big house', 'A car', 'A boat', 'A shop'], a: 0, why: W('“If I won a lot of money, I would buy a big house.”', '“If I won a lot of money, I would buy a big house.” (ถ้าถูกรางวัล จะซื้อบ้านหลังใหญ่)') },
            { t: 'mc', q: 'What would Mark do with most of a million dollars?', o: ['Save it', 'Spend it', 'Give it away', 'Hide it'], a: 0, why: W('“I would save most of it.”', '“I would save most of it.” (จะเก็บออมส่วนใหญ่)') },
            { t: 'tf', q: 'Mark would buy something big.', a: false, why: W('“I wouldn’t buy anything big.”', '“I wouldn’t buy anything big.” (จะไม่ซื้อของใหญ่ๆ)') },
            { t: 'mc', q: 'What would Mark do with the rest of the money?', o: ['Travel and lend some to his family', 'Buy a house', 'Open a shop', 'Pay the rent'], a: 0, why: W('“I would travel around the world, and I would lend some money to my family.”', '“I would travel around the world, and I would lend some money to my family.” (เดินทางรอบโลกและให้ครอบครัวยืมเงิน)') },
            { t: 'mc', q: 'What would Lisa do if she were wealthy?', o: ['Help children go to school', 'Stop working', 'Buy a farm', 'Move abroad'], a: 0, why: W('“If I were wealthy, I would help children go to school.”', '“If I were wealthy, I would help children go to school.” (ถ้าร่ำรวยจะช่วยให้เด็กได้ไปโรงเรียน)') },
            { t: 'mc', q: 'Who says “That is generous”?', o: ['Lisa', 'Mark', 'The waiter', 'Nobody'], a: 0, why: W('Lisa says it about Mark’s idea.', 'ลิซ่าพูดถึงความคิดของมาร์ก') },
            { t: 'mc', q: 'What do they have to stick to?', o: ['Their budget', 'Their plan to travel', 'A diet', 'A schedule'], a: 0, why: W('“We have to stick to our budget!”', '“We have to stick to our budget!” (ต้องยึดตามงบประมาณ)') },
            { t: 'mc', q: 'What does Lisa suggest at the end?', o: ['Pay for the coffee and go home', 'Buy a lottery ticket', 'Order more food', 'Go shopping'], a: 0, why: W('“Let’s pay for the coffee and go home.”', '“Let’s pay for the coffee and go home.” (จ่ายค่ากาแฟแล้วกลับบ้าน)') },
            { t: 'mc', q: 'Which sentence is about an imaginary situation?', o: ['If I had a million dollars, I would save most of it.', 'I am saving some money.', 'I saved some money last year.', 'I will save some money tomorrow.'], a: 0, why: W('If + past simple, would + verb = imaginary.', 'If + past simple, would + กริยา = สถานการณ์สมมติ') },
            { t: 'mc', q: 'After “if” in the second conditional we use…', o: ['The past simple', 'Will + verb', 'The present simple', 'The past perfect'], a: 0, why: W('If + past simple, would + base verb.', 'If + past simple, would + กริยาช่องเดิม') }
          ],
          dictation: ['If I won a lot of money, I would buy a house.', 'If I had more time, I would travel.', 'I wouldn’t spend it all.', 'What would you do if you were rich?']
        },
        reading: {
          title: 'If I Had a Bigger Budget',
          text: 'Ben is twenty-two and works in a shop. His salary is not high, and after he pays the rent, there is not much money left. He often thinks about what he would do if he had more. If he had a bigger budget, he would buy a new laptop, because his old one is very slow. He would not buy a new one in a shop, though. He would look for a second-hand one, because it would be much cheaper, and it would still be worth the price. He also dreams of travelling. If he could afford it, he would visit Australia for a month. He would also lend a little money to his brother, who is a student. But Ben is realistic. He knows that he would have to save for years, so every month he puts fifty dollars into a savings account. Last week a friend asked him to lend her some money for a bike. Ben said, “If I had more money, I would lend it to you, but I can’t afford it now. I could help you look for a cheap bike instead.” She was happy with that, and they found a good one online. Ben thinks that being careful with money is more important than being wealthy.',
          textTh: 'เบนอายุยี่สิบสองปีและทำงานในร้านค้า เงินเดือนของเขาไม่สูง และหลังจ่ายค่าเช่าแล้วก็เหลือเงินไม่มาก เขามักคิดว่าจะทำอะไรถ้ามีเงินมากกว่านี้ ถ้าเขามีงบประมาณมากกว่านี้ เขาจะซื้อแล็ปท็อปเครื่องใหม่ เพราะเครื่องเก่าช้ามาก แต่เขาจะไม่ซื้อเครื่องใหม่จากร้าน เขาจะหาเครื่องมือสอง เพราะจะถูกกว่ามาก และยังคุ้มกับราคา เขายังฝันอยากเดินทาง ถ้าเขามีกำลังพอ เขาจะไปออสเตรเลียหนึ่งเดือน เขาจะให้น้องชายที่เป็นนักเรียนยืมเงินเล็กน้อยด้วย แต่เบนเป็นคนมองโลกตามจริง เขารู้ว่าเขาต้องเก็บเงินหลายปี เขาจึงใส่เงินห้าสิบดอลลาร์ลงบัญชีออมทรัพย์ทุกเดือน สัปดาห์ที่แล้วเพื่อนคนหนึ่งขอให้เขาให้ยืมเงินซื้อจักรยาน เบนพูดว่า “ถ้าฉันมีเงินมากกว่านี้ ฉันจะให้เธอยืม แต่ตอนนี้ฉันไม่มีเงินพอ ฉันช่วยเธอหาจักรยานราคาถูกแทนได้” เธอพอใจ และพวกเขาก็หาคันที่ดีได้ทางออนไลน์ เบนคิดว่าการรอบคอบเรื่องเงินสำคัญกว่าการร่ำรวย',
          gist: 'Ben has a small budget. He dreams of a new laptop and a trip, but he saves money carefully and helps a friend in a practical way.',
          tip: W('Second conditional = If + past simple, would + base verb. It talks about imaginary or unlikely situations: If he had more money, he would buy a laptop. With “be” we often use “were”: If I were you, I would save. Compare first conditional (real): If it rains, I will stay home.', 'second conditional = If + past simple, would + กริยาช่องเดิม ใช้กับสถานการณ์สมมติหรือเป็นไปได้ยาก: If he had more money, he would buy a laptop. (ถ้าเขามีเงินมากกว่านี้ เขาจะซื้อแล็ปท็อป) กับ “be” มักใช้ “were”: If I were you, I would save. เปรียบเทียบ first conditional (เป็นไปได้จริง): If it rains, I will stay home.'),
          questions: [
            { t: 'mc', q: 'How old is Ben?', o: ['Eighteen', 'Twenty-two', 'Thirty', 'Forty'], a: 1, why: W('“Ben is twenty-two.”', '“Ben is twenty-two.” (เบนอายุยี่สิบสอง)') },
            { t: 'tf', q: 'Ben has a very high salary.', a: false, why: W('“His salary is not high.”', '“His salary is not high.” (เงินเดือนไม่สูง)') },
            { t: 'mc', q: 'What would Ben buy with a bigger budget?', o: ['A new laptop', 'A car', 'A house', 'A bike'], a: 0, why: W('“If he had a bigger budget, he would buy a new laptop.”', '“If he had a bigger budget, he would buy a new laptop.” (ถ้ามีงบมากกว่านี้จะซื้อแล็ปท็อป)') },
            { t: 'mc', q: 'Why would he look for a second-hand laptop?', o: ['It would be much cheaper.', 'It would be newer.', 'It would be faster.', 'His friend sells them.'], a: 0, why: W('“…it would be much cheaper.”', '“…it would be much cheaper.” (จะถูกกว่ามาก)') },
            { t: 'mc', q: 'Where would Ben go if he could afford it?', o: ['Australia', 'Canada', 'Japan', 'Spain'], a: 0, why: W('“…he would visit Australia for a month.”', '“…he would visit Australia for a month.” (จะไปออสเตรเลียหนึ่งเดือน)') },
            { t: 'mc', q: 'How much does he put into his savings account every month?', o: ['Ten dollars', 'Twenty dollars', 'Fifty dollars', 'A hundred dollars'], a: 2, why: W('“…every month he puts fifty dollars into a savings account.”', '“…every month he puts fifty dollars into a savings account.” (ใส่ห้าสิบดอลลาร์ทุกเดือน)') },
            { t: 'mc', q: 'What did Ben’s friend ask him to lend?', o: ['Some money for a bike', 'His laptop', 'His bike', 'His phone'], a: 0, why: W('“…a friend asked him to lend her some money for a bike.”', '“…a friend asked him to lend her some money for a bike.” (ขอยืมเงินซื้อจักรยาน)') },
            { t: 'mc', q: 'How did Ben help his friend instead?', o: ['He helped her look for a cheap bike.', 'He gave her his bike.', 'He paid for the bike.', 'He did nothing.'], a: 0, why: W('“I could help you look for a cheap bike instead.”', '“I could help you look for a cheap bike instead.” (ช่วยหาจักรยานราคาถูกแทน)') },
            { t: 'tf', q: 'Ben thinks being wealthy is more important than being careful.', a: false, why: W('“…being careful with money is more important than being wealthy.”', '“…being careful with money is more important than being wealthy.” (การรอบคอบเรื่องเงินสำคัญกว่าการร่ำรวย)') },
            { t: 'mc', q: 'Which sentence is correct?', o: ['If he had more money, he would buy a laptop.', 'If he has more money, he would buy a laptop.', 'If he had more money, he will buy a laptop.', 'If he would have more money, he would buy a laptop.'], a: 0, why: W('Second conditional: If + past simple, would + base verb.', 'second conditional: If + past simple, would + กริยาช่องเดิม') }
          ]
        },
        writing: {
          fills: [
            { q: 'If I ___ rich, I would buy an island. (be)', a: ['were', 'was'], why: W('With “be” in the second conditional we use “were”.', 'กับ “be” ใน second conditional ใช้ “were”') },
            { q: 'If she had more time, she ___ travel.', a: ['would'], why: W('If + past simple, would + base verb.', 'If + past simple, would + กริยาช่องเดิม') },
            { q: 'What would you do if you ___ a million dollars? (win)', a: ['won'], why: W('After “if” use the past simple: won.', 'หลัง “if” ใช้ past simple: won') },
            { q: 'I would ___ a new phone if I had the money. (buy)', a: ['buy'], why: W('After “would” we use the base verb: buy.', 'หลัง “would” ใช้กริยาช่องเดิม: buy') },
            { q: 'If we ___ a car, we would drive to the beach. (have)', a: ['had'], why: W('After “if” use the past simple: had.', 'หลัง “if” ใช้ past simple: had') },
            { q: 'He ___ help you if he knew the answer.', a: ['would'], why: W('Result part: would + base verb.', 'ส่วนผลลัพธ์: would + กริยาช่องเดิม') },
            { q: 'If it ___ cheaper, I would buy it. (be)', a: ['were', 'was'], why: W('Second conditional with be: were (or was).', 'second conditional กับ be: were (หรือ was)') },
            { q: 'I wouldn’t ___ all the money. (spend)', a: ['spend'], why: W('After “wouldn’t” we use the base verb: spend.', 'หลัง “wouldn’t” ใช้กริยาช่องเดิม: spend') }
          ],
          orders: [
            { s: 'If I had a lot of money, I would travel.', th: 'ถ้าฉันมีเงินมาก ฉันจะเดินทาง', why: W('If + past simple, would + base verb.', 'If + past simple, would + กริยาช่องเดิม') },
            { s: 'What would you do if you were rich?', th: 'คุณจะทำอะไรถ้าคุณร่ำรวย', why: W('Question: What would you do if + past simple?', 'คำถาม: What would you do if + past simple?') },
            { s: 'She would buy a house if she won the lottery.', th: 'เธอจะซื้อบ้านถ้าเธอถูกลอตเตอรี่', why: W('would + base verb + if + past simple.', 'would + กริยาช่องเดิม + if + past simple') },
            { s: 'If we had time, we would visit you.', th: 'ถ้าเรามีเวลา เราจะไปเยี่ยมคุณ', why: W('If + past simple, would + base verb.', 'If + past simple, would + กริยาช่องเดิม') }
          ],
          translate: [
            { th: 'ถ้าฉันมีเงินมากกว่านี้ ฉันจะซื้อบ้านหลังใหม่', a: ['If I had more money, I would buy a new house'], why: W('ถ้า…(สมมติ) = If + past simple, would + verb.', 'ถ้า…(สมมติ) = If + past simple, would + กริยา') },
            { th: 'ถ้าคุณชนะรางวัลใหญ่ คุณจะทำอะไร', a: ['What would you do if you won a big prize', 'What would you do if you won the big prize', 'What would you do if you won the lottery'], why: W('คำถามสมมติ = What would you do if + past simple?', 'คำถามสมมติ = What would you do if + past simple?') },
            { th: 'ถ้าฉันเป็นคุณ ฉันจะประหยัดเงิน', a: ['If I were you, I would save money', 'If I were you, I’d save money', "If I were you, I'd save money", 'If I was you, I would save money'], why: W('ถ้าฉันเป็นคุณ = If I were you, I would…', 'ถ้าฉันเป็นคุณ = If I were you, I would…') },
            { th: 'ถ้าฉันมีเวลา ฉันจะไปเที่ยว', a: ['If I had time, I would travel', 'If I had time, I would go on holiday', 'If I had time, I would go travelling', 'If I had time, I would go on a trip'], why: W('ถ้าฉันมีเวลา = If I had time, I would…', 'ถ้าฉันมีเวลา = If I had time, I would…') }
          ],
          free: {
            prompt: W('Write 4 sentences about what you would do if you had a lot of money or a lot of free time. Use “If + past simple, would + verb”.', 'เขียน 4 ประโยคเกี่ยวกับสิ่งที่คุณจะทำถ้ามีเงินมากหรือเวลาว่างมาก ใช้ “If + past simple, would + กริยา”'),
            sample: 'If I had a lot of money, I would buy a small house. If I had more free time, I would learn to play the guitar. I would travel to many countries. I would also help my family.',
            checklist: [
              W('I used “If + past simple” at least twice.', 'ฉันใช้ “If + past simple” อย่างน้อยสองครั้ง'),
              W('I used “would + base verb” in the result part.', 'ฉันใช้ “would + กริยาช่องเดิม” ในส่วนผลลัพธ์'),
              W('I used “were” after “if” at least once, or “If I were you”.', 'ฉันใช้ “were” หลัง “if” อย่างน้อยหนึ่งครั้ง หรือ “If I were you”'),
              W('Every sentence starts with a capital letter and ends with a full stop.', 'ทุกประโยคขึ้นต้นด้วยตัวพิมพ์ใหญ่และจบด้วยจุด')
            ]
          }
        },
        speaking: {
          sentences: ['If I won a lot of money, I would buy a house.', 'What would you do if you were rich?', 'I can’t afford a new car.', 'If I were you, I would save money.', 'I would lend some money to my family.'],
          question: { q: 'What would you do if you had a free day tomorrow?', sample: 'If I had a free day, I would go to the park and read a book.' }
        }
      }
      /*__UNITS_END__*/
    ]
  };
})();
