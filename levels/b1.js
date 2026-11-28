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
      }
      /*__UNITS_END__*/
    ]
  };
})();
